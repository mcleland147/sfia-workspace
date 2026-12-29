import { createHash } from "crypto";
import { and, desc, eq, inArray, isNull, ne, or, sql } from "drizzle-orm";
import { db } from "@/db/client";
import { assertTurnFenceInTx, type TurnOwnershipFence } from "@/domains/conversation/turn-command";
import {
  conversations,
  documentRevisions,
  documents,
  documentPublicationRefs,
  governanceRestrictions,
  realizationQualifications,
  effectAttempts,
  humanDecisions,
  technicalContracts,
  knowledgeAcquis,
  knowledgeDecisionExplanationRevisions,
  knowledgeOpenPointEvents,
  knowledgeOpenPoints,
  knowledgeSubjectEvents,
  knowledgeSubjectSummaryRevisions,
  knowledgeSubjects,
  messages,
  preparationProjectLinks,
  preparations,
  projects,
} from "@/db/schema";
import type { Provenance } from "@/domains/knowledge/service";
import { filterAcquisForConsultation } from "@/domains/knowledge/derived-consultation";
import {
  assertHonestSynthesisInput,
  qualifyProvenanceSource,
  type ExtendedProvenance,
} from "@/domains/knowledge/journal-cognition";
import {
  decisionDisplayedTitle,
  decisionMatchesJournalSearch,
  linkExecutionContract,
} from "@/domains/knowledge/journal-editorial";
import { buildSupersededDecisionIds } from "@/domains/preparation/project-activity-projection";
import { StudioError } from "@/lib/http-errors";
import { newId } from "@/lib/ids";

function d6SourceKindToProvenanceKind(
  sourceKind: string,
): ExtendedProvenance["sourceKind"] | null {
  const k = sourceKind.trim().toUpperCase();
  if (k === "USER_MESSAGE" || k === "MESSAGE") return "message";
  if (k === "DOCUMENT" || k === "DOCUMENT_REVISION") return "document";
  if (k === "PILOT") return "pilot";
  if (k === "NORA" || k === "ASSISTANT_MESSAGE") return "nora";
  return null;
}

type Tx = {
  select: typeof db.select;
  insert: typeof db.insert;
  update: typeof db.update;
  execute: typeof db.execute;
};

function provenanceString(p: Provenance): string {
  return JSON.stringify({ ...p, notedAt: p.notedAt ?? new Date().toISOString() });
}

function decisionOfficialFingerprint(decision: {
  id: string;
  state: string;
  kind: string;
  statement: string;
  objectRef: string;
  scope: string;
  effectiveAt: Date;
}): string {
  return createHash("sha256")
    .update(
      JSON.stringify({
        id: decision.id,
        state: decision.state,
        kind: decision.kind,
        statement: decision.statement,
        objectRef: decision.objectRef,
        scope: decision.scope,
        effectiveAt: decision.effectiveAt.toISOString(),
      }),
    )
    .digest("hex");
}

async function assertOwnedProject(pilotId: string, projectId: string) {
  const project = (
    await db
      .select()
      .from(projects)
      .where(and(eq(projects.id, projectId), eq(projects.ownerPilotId, pilotId)))
      .limit(1)
  )[0];
  if (!project) throw new StudioError("NOT_FOUND", "Projet introuvable");
  return project;
}

async function linkedPreparationIds(pilotId: string, projectId: string): Promise<string[]> {
  await assertOwnedProject(pilotId, projectId);
  const rows = await db
    .select({ preparationId: preparationProjectLinks.preparationId })
    .from(preparationProjectLinks)
    .innerJoin(preparations, eq(preparations.id, preparationProjectLinks.preparationId))
    .where(
      and(eq(preparationProjectLinks.projectId, projectId), eq(preparations.ownerPilotId, pilotId)),
    );
  return rows.map((r) => r.preparationId);
}

export type JournalSummary = {
  id: string;
  revisionNumber: number;
  summaryMarkdown: string;
  createdAt: Date;
  provenanceJson: string;
} | null;

export async function listProjectKnowledge(pilotId: string, projectId: string) {
  const prepIds = await linkedPreparationIds(pilotId, projectId);
  if (prepIds.length === 0) {
    return {
      preparationIds: [] as string[],
      subjects: [] as typeof knowledgeSubjects.$inferSelect[],
      acquis: [] as typeof knowledgeAcquis.$inferSelect[],
      openPoints: [] as typeof knowledgeOpenPoints.$inferSelect[],
      summariesBySubjectId: {} as Record<string, JournalSummary>,
    };
  }

  const scope = and(
    eq(knowledgeSubjects.ownerPilotId, pilotId),
    inArray(knowledgeSubjects.preparationId, prepIds),
    or(isNull(knowledgeSubjects.projectId), eq(knowledgeSubjects.projectId, projectId)),
    ne(knowledgeSubjects.status, "ARCHIVED"),
  );

  const subjects = await db.select().from(knowledgeSubjects).where(scope).orderBy(desc(knowledgeSubjects.updatedAt));

  const acquis = await db
    .select()
    .from(knowledgeAcquis)
    .where(
      and(
        eq(knowledgeAcquis.ownerPilotId, pilotId),
        inArray(knowledgeAcquis.preparationId, prepIds),
        or(isNull(knowledgeAcquis.projectId), eq(knowledgeAcquis.projectId, projectId)),
      ),
    )
    .orderBy(desc(knowledgeAcquis.createdAt));
  const visibleAcquis = await withoutContradictedAbsenceLimits(
    pilotId,
    projectId,
    await filterAcquisForConsultation(pilotId, acquis),
  );

  const openPoints = await db
    .select()
    .from(knowledgeOpenPoints)
    .where(
      and(
        eq(knowledgeOpenPoints.ownerPilotId, pilotId),
        inArray(knowledgeOpenPoints.preparationId, prepIds),
        or(isNull(knowledgeOpenPoints.projectId), eq(knowledgeOpenPoints.projectId, projectId)),
      ),
    )
    .orderBy(desc(knowledgeOpenPoints.createdAt));

  const summariesBySubjectId: Record<string, JournalSummary> = {};
  const subjectIds = subjects.map((s) => s.id);
  if (subjectIds.length > 0) {
    const revRows = await db
      .select()
      .from(knowledgeSubjectSummaryRevisions)
      .where(
        and(
          eq(knowledgeSubjectSummaryRevisions.ownerPilotId, pilotId),
          inArray(knowledgeSubjectSummaryRevisions.subjectId, subjectIds),
        ),
      )
      .orderBy(desc(knowledgeSubjectSummaryRevisions.revisionNumber));
    for (const row of revRows) {
      if (summariesBySubjectId[row.subjectId]) continue;
      summariesBySubjectId[row.subjectId] = {
        id: row.id,
        revisionNumber: row.revisionNumber,
        summaryMarkdown: row.summaryMarkdown,
        createdAt: row.createdAt,
        provenanceJson: row.provenanceJson,
      };
    }
    for (const id of subjectIds) {
      if (!(id in summariesBySubjectId)) summariesBySubjectId[id] = null;
    }
  }

  return { preparationIds: prepIds, subjects, acquis: visibleAcquis, openPoints, summariesBySubjectId };
}

async function loadOwnedSubjectForProject(
  pilotId: string,
  projectId: string,
  subjectId: string,
  tx: Tx = db,
) {
  const prepIds = await linkedPreparationIds(pilotId, projectId);
  if (prepIds.length === 0) return null;
  return (
    await tx
      .select()
      .from(knowledgeSubjects)
      .where(
        and(
          eq(knowledgeSubjects.id, subjectId),
          eq(knowledgeSubjects.ownerPilotId, pilotId),
          inArray(knowledgeSubjects.preparationId, prepIds),
          or(isNull(knowledgeSubjects.projectId), eq(knowledgeSubjects.projectId, projectId)),
        ),
      )
      .limit(1)
  )[0];
}

export async function getCurrentSubjectSummary(pilotId: string, projectId: string, subjectId: string) {
  const subject = await loadOwnedSubjectForProject(pilotId, projectId, subjectId);
  if (!subject) return { status: "NOT_FOUND" as const };
  const row = (
    await db
      .select()
      .from(knowledgeSubjectSummaryRevisions)
      .where(
        and(
          eq(knowledgeSubjectSummaryRevisions.subjectId, subjectId),
          eq(knowledgeSubjectSummaryRevisions.ownerPilotId, pilotId),
        ),
      )
      .orderBy(desc(knowledgeSubjectSummaryRevisions.revisionNumber))
      .limit(1)
  )[0];
  if (!row) {
    return { status: "AVAILABLE" as const, summary: null };
  }
  return {
    status: "AVAILABLE" as const,
    summary: {
      id: row.id,
      revisionNumber: row.revisionNumber,
      summaryMarkdown: row.summaryMarkdown,
      createdAt: row.createdAt,
      provenanceJson: row.provenanceJson,
    },
  };
}

export async function appendSubjectSummaryRevision(
  pilotId: string,
  projectId: string,
  subjectId: string,
  input: {
    summaryMarkdown: string;
    provenance: Provenance;
    operationId?: string;
    idempotencyKey?: string;
    expectedRevision?: number;
    sourceFingerprint?: string;
    /** Optional qualified sources already evaluated by D3/D4 (J-C06). */
    qualifiedSources?: Awaited<ReturnType<typeof qualifyProvenanceSource>>[];
    /**
     * When true (default), refuse a synthesis that presents an uncertain source
     * or an admitted open contradiction as an established fact.
     * Lexical overlap is not a contradiction and does not veto the revision.
     */
    enforceHonesty?: boolean;
    /** Re-checked inside the summary transaction. A lost owner does not commit. */
    turnFence?: TurnOwnershipFence;
  },
) {
  const markdown = input.summaryMarkdown.trim();
  if (!markdown || markdown.length < 12) {
    return { status: "SKIPPED" as const, reason: "summary too thin for durable revision" };
  }

  const subject = await loadOwnedSubjectForProject(pilotId, projectId, subjectId);
  if (!subject) return { status: "FAILED" as const, reason: "NOT_FOUND" };
  if (subject.status !== "ACTIVE") return { status: "FAILED" as const, reason: "SUBJECT_NOT_ACTIVE" };

  // No-op when exchange brings no significant durable change vs current synthesis.
  const currentSummary = await getCurrentSubjectSummary(pilotId, projectId, subjectId);
  if (
    currentSummary.status === "AVAILABLE" &&
    currentSummary.summary?.summaryMarkdown &&
    currentSummary.summary.summaryMarkdown.replace(/\s+/g, " ").trim().toLowerCase() ===
      markdown.replace(/\s+/g, " ").trim().toLowerCase()
  ) {
    return {
      status: "SKIPPED" as const,
      reason: "NO_SIGNIFICANT_CHANGE",
      revisionId: currentSummary.summary.id,
      revisionNumber: currentSummary.summary.revisionNumber,
    };
  }

  if (input.enforceHonesty !== false) {
    const acquisRows = await db
      .select({
        id: knowledgeAcquis.id,
        subjectId: knowledgeAcquis.subjectId,
        statement: knowledgeAcquis.statement,
        status: knowledgeAcquis.status,
        kind: knowledgeAcquis.kind,
      })
      .from(knowledgeAcquis)
      .where(
        and(
          eq(knowledgeAcquis.ownerPilotId, pilotId),
          eq(knowledgeAcquis.subjectId, subjectId),
          eq(knowledgeAcquis.status, "CURRENT"),
        ),
      );
    const { loadAdmittedContradictionFindings } = await import(
      "@/domains/knowledge/knowledge-relations"
    );
    const contradictions = await loadAdmittedContradictionFindings(
      pilotId,
      [subject.preparationId],
      acquisRows,
    );
    const sources =
      input.qualifiedSources ??
      (await Promise.all([
        qualifyProvenanceSource(pilotId, input.provenance as ExtendedProvenance),
      ]));
    const honesty = assertHonestSynthesisInput({
      summaryMarkdown: markdown,
      contradictions,
      sources,
    });
    if (!honesty.ok) {
      return { status: "SKIPPED" as const, reason: honesty.reason };
    }
  }

  if (input.operationId) {
    const prior = (
      await db
        .select()
        .from(knowledgeSubjectSummaryRevisions)
        .where(
          and(
            eq(knowledgeSubjectSummaryRevisions.subjectId, subjectId),
            eq(knowledgeSubjectSummaryRevisions.operationId, input.operationId),
          ),
        )
        .limit(1)
    )[0];
    if (prior) {
      return {
        status: "AVAILABLE" as const,
        revisionId: prior.id,
        revisionNumber: prior.revisionNumber,
        idempotentReplay: true as const,
      };
    }
  }

  try {
    return await db.transaction(async (tx) => {
      if (input.turnFence) {
        const owned = await assertTurnFenceInTx(tx, input.turnFence);
        if (!owned) return { status: "FAILED" as const, reason: "TURN_OWNERSHIP_LOST" };
      }
      await tx.execute(
        sql`select id from knowledge_subjects where id = ${subjectId} and owner_pilot_id = ${pilotId} for update`,
      );
      const current = (
        await tx
          .select({ revisionNumber: knowledgeSubjectSummaryRevisions.revisionNumber })
          .from(knowledgeSubjectSummaryRevisions)
          .where(eq(knowledgeSubjectSummaryRevisions.subjectId, subjectId))
          .orderBy(desc(knowledgeSubjectSummaryRevisions.revisionNumber))
          .limit(1)
      )[0];
      const nextRev = (current?.revisionNumber ?? 0) + 1;
      if (input.expectedRevision != null && input.expectedRevision !== (current?.revisionNumber ?? 0)) {
        return { status: "CONFLICT" as const, reason: "EXPECTED_REVISION_MISMATCH" };
      }
      const id = newId("ksr");
      await tx.insert(knowledgeSubjectSummaryRevisions).values({
        id,
        subjectId,
        preparationId: subject.preparationId,
        projectId,
        ownerPilotId: pilotId,
        revisionNumber: nextRev,
        summaryMarkdown: markdown,
        provenanceJson: provenanceString(input.provenance),
        operationId: input.operationId ?? null,
        idempotencyKey: input.idempotencyKey ?? null,
        expectedRevision: input.expectedRevision ?? null,
        sourceFingerprint: input.sourceFingerprint ?? null,
      });
      return { status: "AVAILABLE" as const, revisionId: id, revisionNumber: nextRev };
    });
  } catch (e) {
    return {
      status: "FAILED" as const,
      reason: e instanceof Error ? e.message : "summary revision failed",
    };
  }
}

async function loadOwnedDecision(pilotId: string, projectId: string, decisionId: string) {
  await assertOwnedProject(pilotId, projectId);
  return (
    await db
      .select()
      .from(humanDecisions)
      .where(and(eq(humanDecisions.id, decisionId), eq(humanDecisions.projectId, projectId)))
      .limit(1)
  )[0];
}

export async function getCurrentDecisionExplanation(
  pilotId: string,
  projectId: string,
  decisionId: string,
) {
  const decision = await loadOwnedDecision(pilotId, projectId, decisionId);
  if (!decision) return { status: "NOT_FOUND" as const };
  const fingerprint = decisionOfficialFingerprint(decision);
  const row = (
    await db
      .select()
      .from(knowledgeDecisionExplanationRevisions)
      .where(
        and(
          eq(knowledgeDecisionExplanationRevisions.decisionId, decisionId),
          eq(knowledgeDecisionExplanationRevisions.ownerPilotId, pilotId),
        ),
      )
      .orderBy(desc(knowledgeDecisionExplanationRevisions.revisionNumber))
      .limit(1)
  )[0];
  if (!row) {
    return { status: "AVAILABLE" as const, explanation: null, decisionState: decision.state };
  }
  return {
    status: "AVAILABLE" as const,
    decisionState: decision.state,
    explanation: {
      revisionNumber: row.revisionNumber,
      explanationMarkdown: row.explanationMarkdown,
      officialDecisionFingerprint: row.officialDecisionFingerprint,
      createdAt: row.createdAt,
      provenanceJson: row.provenanceJson,
      potentiallyStale: row.officialDecisionFingerprint !== fingerprint,
    },
  };
}

export async function appendDecisionExplanationRevision(
  pilotId: string,
  projectId: string,
  decisionId: string,
  input: {
    explanationMarkdown: string;
    provenance: Provenance;
    preparationId?: string | null;
    operationId?: string;
    idempotencyKey?: string;
    expectedRevision?: number;
  },
) {
  const markdown = input.explanationMarkdown.trim();
  if (!markdown || markdown.length < 12) {
    return { status: "SKIPPED" as const, reason: "explanation too thin for durable revision" };
  }
  const decision = await loadOwnedDecision(pilotId, projectId, decisionId);
  if (!decision) return { status: "FAILED" as const, reason: "NOT_FOUND" };

  if (input.operationId) {
    const prior = (
      await db
        .select()
        .from(knowledgeDecisionExplanationRevisions)
        .where(
          and(
            eq(knowledgeDecisionExplanationRevisions.decisionId, decisionId),
            eq(knowledgeDecisionExplanationRevisions.operationId, input.operationId),
          ),
        )
        .limit(1)
    )[0];
    if (prior) {
      return {
        status: "AVAILABLE" as const,
        revisionId: prior.id,
        revisionNumber: prior.revisionNumber,
        idempotentReplay: true as const,
      };
    }
  }

  const fingerprint = decisionOfficialFingerprint(decision);

  try {
    return await db.transaction(async (tx) => {
      const current = (
        await tx
          .select({ revisionNumber: knowledgeDecisionExplanationRevisions.revisionNumber })
          .from(knowledgeDecisionExplanationRevisions)
          .where(eq(knowledgeDecisionExplanationRevisions.decisionId, decisionId))
          .orderBy(desc(knowledgeDecisionExplanationRevisions.revisionNumber))
          .limit(1)
      )[0];
      const nextRev = (current?.revisionNumber ?? 0) + 1;
      if (input.expectedRevision != null && input.expectedRevision !== (current?.revisionNumber ?? 0)) {
        return { status: "CONFLICT" as const, reason: "EXPECTED_REVISION_MISMATCH" };
      }
      const id = newId("der");
      await tx.insert(knowledgeDecisionExplanationRevisions).values({
        id,
        decisionId,
        preparationId: input.preparationId ?? null,
        projectId,
        ownerPilotId: pilotId,
        revisionNumber: nextRev,
        officialDecisionFingerprint: fingerprint,
        explanationMarkdown: markdown,
        provenanceJson: provenanceString(input.provenance),
        operationId: input.operationId ?? null,
        idempotencyKey: input.idempotencyKey ?? null,
        expectedRevision: input.expectedRevision ?? null,
      });
      return { status: "AVAILABLE" as const, revisionId: id, revisionNumber: nextRev };
    });
  } catch (e) {
    return {
      status: "FAILED" as const,
      reason: e instanceof Error ? e.message : "explanation revision failed",
    };
  }
}

/** E06-05 — open point must belong to a preparation linked to the requested project. */
export async function loadOwnedOpenPoint(
  pilotId: string,
  projectId: string,
  openPointId: string,
  tx: Tx = db,
) {
  const prepIds = await linkedPreparationIds(pilotId, projectId);
  if (prepIds.length === 0) return null;
  return (
    await tx
      .select()
      .from(knowledgeOpenPoints)
      .where(
        and(
          eq(knowledgeOpenPoints.id, openPointId),
          eq(knowledgeOpenPoints.ownerPilotId, pilotId),
          inArray(knowledgeOpenPoints.preparationId, prepIds),
        ),
      )
      .limit(1)
  )[0];
}

function provenanceSufficient(p: Provenance): boolean {
  if (p.sourceKind === "pilot" || p.sourceKind === "nora") return Boolean(p.sourceId || p.generationId);
  if (p.sourceKind === "document" || p.sourceKind === "revision" || p.sourceKind === "message") {
    return Boolean(p.sourceId);
  }
  return false;
}

/**
 * E06-06 — factual resolve requires a revalidated source, not an invented id string.
 * Document/revision/message must exist in the project scope for the Pilote.
 */
export async function provenanceFactuallyVerified(
  pilotId: string,
  projectId: string,
  p: Provenance,
): Promise<{ ok: true } | { ok: false; reason: string }> {
  if (!provenanceSufficient(p)) {
    return { ok: false, reason: "INSUFFICIENT_PROVENANCE" };
  }
  if (p.sourceKind === "pilot" || p.sourceKind === "nora") {
    return { ok: false, reason: "ACTOR_DECLARATION_NOT_FACTUAL_SOURCE" };
  }
  const prepIds = await linkedPreparationIds(pilotId, projectId);
  if (prepIds.length === 0) return { ok: false, reason: "NO_PROJECT_SCOPE" };

  if (p.sourceKind === "message" && p.sourceId) {
    const msg = (
      await db
        .select({ id: messages.id })
        .from(messages)
        .innerJoin(conversations, eq(conversations.id, messages.conversationId))
        .where(
          and(
            eq(messages.id, p.sourceId),
            eq(conversations.ownerPilotId, pilotId),
            inArray(conversations.preparationId, prepIds),
          ),
        )
        .limit(1)
    )[0];
    if (!msg) return { ok: false, reason: "MESSAGE_SOURCE_INACCESSIBLE" };
    return { ok: true };
  }

  if (p.sourceKind === "document" || p.sourceKind === "revision") {
    const sourceId = p.sourceId;
    if (!sourceId) return { ok: false, reason: "INSUFFICIENT_PROVENANCE" };
    const rev = (
      await db
        .select({
          id: documentRevisions.id,
          status: documentRevisions.status,
        })
        .from(documentRevisions)
        .innerJoin(documents, eq(documents.id, documentRevisions.documentId))
        .where(
          and(
            eq(documentRevisions.id, sourceId),
            eq(documents.ownerPilotId, pilotId),
            inArray(documents.preparationId, prepIds),
          ),
        )
        .limit(1)
    )[0];
    if (rev) {
      if (rev.status !== "AVAILABLE") {
        return { ok: false, reason: "DOCUMENT_REVISION_NOT_AVAILABLE" };
      }
      return { ok: true };
    }
    const doc = (
      await db
        .select({ id: documents.id })
        .from(documents)
        .where(
          and(
            eq(documents.id, sourceId),
            eq(documents.ownerPilotId, pilotId),
            inArray(documents.preparationId, prepIds),
          ),
        )
        .limit(1)
    )[0];
    if (!doc) return { ok: false, reason: "DOCUMENT_SOURCE_INACCESSIBLE" };
    return { ok: true };
  }

  return { ok: false, reason: "UNSUPPORTED_PROVENANCE_KIND" };
}

export async function resolveOpenPointFactually(
  pilotId: string,
  projectId: string,
  openPointId: string,
  input: { reason: string; provenance: Provenance; operationId?: string; actorKind?: string },
) {
  const verified = await provenanceFactuallyVerified(pilotId, projectId, input.provenance);
  if (!verified.ok) {
    return { status: "FAILED" as const, reason: verified.reason };
  }
  const point = await loadOwnedOpenPoint(pilotId, projectId, openPointId);
  if (!point) return { status: "FAILED" as const, reason: "NOT_FOUND" };
  if (point.status === "RESOLVED") {
    return { status: "AVAILABLE" as const, openPointId, alreadyResolved: true as const };
  }

  // J-C05 — factual D4 resolve never mutates D6 restrictions. Snapshot ACTIVE count for callers/tests.
  const activeRestrictionsBefore = await db
    .select({ id: governanceRestrictions.id })
    .from(governanceRestrictions)
    .where(
      and(
        eq(governanceRestrictions.projectId, projectId),
        eq(governanceRestrictions.status, "ACTIVE"),
      ),
    );

  if (input.operationId) {
    const prior = (
      await db
        .select()
        .from(knowledgeOpenPointEvents)
        .where(
          and(
            eq(knowledgeOpenPointEvents.openPointId, openPointId),
            eq(knowledgeOpenPointEvents.operationId, input.operationId),
          ),
        )
        .limit(1)
    )[0];
    if (prior) {
      return { status: "AVAILABLE" as const, openPointId, eventId: prior.id, idempotentReplay: true as const };
    }
  }

  try {
    return await db.transaction(async (tx) => {
      await tx.execute(
        sql`select id from knowledge_open_points where id = ${openPointId} and owner_pilot_id = ${pilotId} for update`,
      );
      const eventId = newId("ope");
      await tx
        .update(knowledgeOpenPoints)
        .set({ status: "RESOLVED", updatedAt: new Date() })
        .where(eq(knowledgeOpenPoints.id, openPointId));
      await tx.insert(knowledgeOpenPointEvents).values({
        id: eventId,
        openPointId,
        preparationId: point.preparationId,
        projectId,
        ownerPilotId: pilotId,
        eventType: "RESOLVED",
        reason: input.reason.trim().slice(0, 500),
        actorKind: input.actorKind ?? "pilot",
        provenanceJson: provenanceString(input.provenance),
        operationId: input.operationId ?? null,
      });
      const activeRestrictionsAfter = await tx
        .select({ id: governanceRestrictions.id })
        .from(governanceRestrictions)
        .where(
          and(
            eq(governanceRestrictions.projectId, projectId),
            eq(governanceRestrictions.status, "ACTIVE"),
          ),
        );
      if (activeRestrictionsAfter.length !== activeRestrictionsBefore.length) {
        throw new Error("D6_RESTRICTION_MUTATION_FORBIDDEN");
      }
      return {
        status: "AVAILABLE" as const,
        openPointId,
        eventId,
        activeRestrictionIds: activeRestrictionsAfter.map((r) => r.id),
      };
    });
  } catch (e) {
    return {
      status: "FAILED" as const,
      reason: e instanceof Error ? e.message : "resolve failed",
    };
  }
}

export async function reopenOpenPoint(
  pilotId: string,
  projectId: string,
  openPointId: string,
  input: { reason: string; provenance: Provenance; operationId?: string; actorKind?: string },
) {
  const point = await loadOwnedOpenPoint(pilotId, projectId, openPointId);
  if (!point) return { status: "FAILED" as const, reason: "NOT_FOUND" };

  if (input.operationId) {
    const prior = (
      await db
        .select()
        .from(knowledgeOpenPointEvents)
        .where(
          and(
            eq(knowledgeOpenPointEvents.openPointId, openPointId),
            eq(knowledgeOpenPointEvents.operationId, input.operationId),
          ),
        )
        .limit(1)
    )[0];
    if (prior) {
      return { status: "AVAILABLE" as const, openPointId, eventId: prior.id, idempotentReplay: true as const };
    }
  }

  try {
    return await db.transaction(async (tx) => {
      await tx.execute(
        sql`select id from knowledge_open_points where id = ${openPointId} and owner_pilot_id = ${pilotId} for update`,
      );
      const eventId = newId("ope");
      await tx
        .update(knowledgeOpenPoints)
        .set({ status: "OPEN", updatedAt: new Date() })
        .where(eq(knowledgeOpenPoints.id, openPointId));
      await tx.insert(knowledgeOpenPointEvents).values({
        id: eventId,
        openPointId,
        preparationId: point.preparationId,
        projectId,
        ownerPilotId: pilotId,
        eventType: "REOPENED",
        reason: input.reason.trim().slice(0, 500),
        actorKind: input.actorKind ?? "pilot",
        provenanceJson: provenanceString(input.provenance),
        operationId: input.operationId ?? null,
      });
      return { status: "AVAILABLE" as const, openPointId, eventId };
    });
  } catch (e) {
    return {
      status: "FAILED" as const,
      reason: e instanceof Error ? e.message : "reopen failed",
    };
  }
}

async function wouldCreateCycle(
  pilotId: string,
  projectId: string,
  subjectId: string,
  newParentId: string,
): Promise<boolean> {
  if (newParentId === subjectId) return true;
  let current: string | null = newParentId;
  const visited = new Set<string>();
  while (current) {
    if (current === subjectId) return true;
    if (visited.has(current)) return true;
    visited.add(current);
    const row = await loadOwnedSubjectForProject(pilotId, projectId, current);
    if (!row) return true;
    current = row.parentSubjectId;
  }
  return false;
}

export async function reparentSubject(
  pilotId: string,
  projectId: string,
  subjectId: string,
  newParentSubjectId: string | null,
  turnFence?: import("@/domains/conversation/turn-command").TurnOwnershipFence,
) {
  const subject = await loadOwnedSubjectForProject(pilotId, projectId, subjectId);
  if (!subject) return { status: "FAILED" as const, reason: "NOT_FOUND" };
  if (subject.status !== "ACTIVE") return { status: "FAILED" as const, reason: "SUBJECT_NOT_ACTIVE" };

  if (newParentSubjectId) {
    const parent = await loadOwnedSubjectForProject(pilotId, projectId, newParentSubjectId);
    if (!parent) return { status: "FAILED" as const, reason: "PARENT_NOT_FOUND" };
    if (parent.preparationId !== subject.preparationId) {
      return { status: "FAILED" as const, reason: "CROSS_PREPARATION_PARENT" };
    }
    if (parent.status !== "ACTIVE") return { status: "FAILED" as const, reason: "PARENT_NOT_ACTIVE" };
    if (await wouldCreateCycle(pilotId, projectId, subjectId, newParentSubjectId)) {
      return { status: "FAILED" as const, reason: "CYCLE_OR_INVALID_TREE" };
    }
  }

  try {
    return await db.transaction(async (tx) => {
      if (turnFence) {
        const { assertTurnFenceInTx } = await import("@/domains/conversation/turn-command");
        const owned = await assertTurnFenceInTx(tx as Tx, turnFence);
        if (!owned) return { status: "FAILED" as const, reason: "TURN_OWNERSHIP_LOST" };
      }
      await tx.execute(
        sql`select id from knowledge_subjects where id = ${subjectId} and owner_pilot_id = ${pilotId} for update`,
      );
      await tx
        .update(knowledgeSubjects)
        .set({ parentSubjectId: newParentSubjectId, updatedAt: new Date() })
        .where(eq(knowledgeSubjects.id, subjectId));
      await tx.insert(knowledgeSubjectEvents).values({
        id: newId("sev"),
        preparationId: subject.preparationId,
        ownerPilotId: pilotId,
        subjectId,
        eventType: "REPARENTED",
        payloadJson: JSON.stringify({
          from: subject.parentSubjectId,
          to: newParentSubjectId,
        }),
      });
      return { status: "AVAILABLE" as const, subjectId, parentSubjectId: newParentSubjectId };
    });
  } catch (e) {
    return {
      status: "FAILED" as const,
      reason: e instanceof Error ? e.message : "reparent failed",
    };
  }
}

function subjectPathTitles(
  subjectId: string,
  byId: Map<string, { id: string; title: string; parentSubjectId: string | null }>,
): string[] {
  const path: string[] = [];
  let current: string | null = subjectId;
  const guard = new Set<string>();
  while (current && !guard.has(current)) {
    guard.add(current);
    const row = byId.get(current);
    if (!row) break;
    path.unshift(row.title);
    current = row.parentSubjectId;
  }
  return path;
}

export async function searchJournalSubjects(
  pilotId: string,
  projectId: string,
  query: string,
  opts?: {
    openPointsOnly?: boolean;
    limit?: number;
    /** Optional query embedding for ML2 hybrid E (flag SFIA_DERIVED_EMBEDDING_SEARCH=1). */
    queryVector?: number[] | null;
  },
) {
  const q = query.trim().toLowerCase();
  const limit = opts?.limit ?? 24;
  const bundle = await listProjectKnowledge(pilotId, projectId);
  if (!q && !opts?.openPointsOnly) {
    return { status: "AVAILABLE" as const, results: [], coverage: "EMPTY_QUERY" as const };
  }

  const byId = new Map(
    bundle.subjects.map((s) => [
      s.id,
      { id: s.id, title: s.title, parentSubjectId: s.parentSubjectId },
    ]),
  );

  type Hit = {
    subjectId: string;
    title: string;
    path: string[];
    matchKind: "title" | "acquis" | "open_point" | "summary";
    snippet: string;
    openPointId?: string;
  };
  const hits: Hit[] = [];

  const seen = new Set<string>();

  const pushHit = (hit: Hit) => {
    const key = `${hit.subjectId}:${hit.matchKind}:${hit.openPointId ?? hit.snippet.slice(0, 40)}`;
    if (seen.has(key)) return;
    seen.add(key);
    hits.push(hit);
  };

  for (const s of bundle.subjects) {
    if (opts?.openPointsOnly) {
      const openForSubject = bundle.openPoints.filter(
        (o) => o.subjectId === s.id && o.status === "OPEN",
      );
      if (openForSubject.length === 0) continue;
      for (const o of openForSubject) {
        if (q && !o.statement.toLowerCase().includes(q) && !s.title.toLowerCase().includes(q)) continue;
        pushHit({
          subjectId: s.id,
          title: s.title,
          path: subjectPathTitles(s.id, byId),
          matchKind: "open_point",
          snippet: o.statement.slice(0, 280),
          openPointId: o.id,
        });
      }
      continue;
    }
    if (q && s.title.toLowerCase().includes(q)) {
      pushHit({
        subjectId: s.id,
        title: s.title,
        path: subjectPathTitles(s.id, byId),
        matchKind: "title",
        snippet: s.title,
      });
    }
    const summary = bundle.summariesBySubjectId[s.id];
    if (q && summary?.summaryMarkdown.toLowerCase().includes(q)) {
      pushHit({
        subjectId: s.id,
        title: s.title,
        path: subjectPathTitles(s.id, byId),
        matchKind: "summary",
        snippet: summary.summaryMarkdown.slice(0, 280),
      });
    }
    for (const a of bundle.acquis) {
      if (a.subjectId !== s.id || a.status !== "CURRENT") continue;
      if (!q || !a.statement.toLowerCase().includes(q)) continue;
      pushHit({
        subjectId: s.id,
        title: s.title,
        path: subjectPathTitles(s.id, byId),
        matchKind: "acquis",
        snippet: a.statement.slice(0, 280),
      });
    }
    for (const o of bundle.openPoints) {
      if (o.subjectId !== s.id || o.status !== "OPEN") continue;
      if (!q || !o.statement.toLowerCase().includes(q)) continue;
      pushHit({
        subjectId: s.id,
        title: s.title,
        path: subjectPathTitles(s.id, byId),
        matchKind: "open_point",
        snippet: o.statement.slice(0, 280),
        openPointId: o.id,
      });
    }
  }

  const lexicalResults = hits.slice(0, limit);

  // ML2 E: hybrid via product service. Reuse precomputed queryVector — no second
  // embed HTTP and no phantom FinOps (queryVector path skips emission).
  if (opts?.queryVector && opts.queryVector.length > 0) {
    const { hybridSearchProjectKnowledge } = await import(
      "@/domains/knowledge/derived-embedding-service"
    );
    const lexical = lexicalResults.map((h) => ({
      sourceId: h.subjectId,
      title: h.title,
      snippet: h.snippet,
      matchKind: h.matchKind,
      channel: "lexical" as const,
    }));
    const merged = await hybridSearchProjectKnowledge({
      pilotId,
      projectId,
      query,
      lexical,
      limit,
      openPointsOnly: opts.openPointsOnly,
      queryVector: opts.queryVector,
    });
    return {
      status: "AVAILABLE" as const,
      results: merged.hits.flatMap((h) => {
        const hitSubjectId =
          (h as { subjectId?: string | null }).subjectId ?? null;
        const sourceKind =
          (h as { sourceKind?: string | null }).sourceKind ?? null;
        const resolvedSubject =
          hitSubjectId ??
          (sourceKind === "subject" && byId.has(h.sourceId) ? h.sourceId : null);
        if (!resolvedSubject) return [];
        return [
          {
            subjectId: resolvedSubject,
            sourceId: h.sourceId,
            sourceKind,
            openPointId:
              (h as { openPointId?: string | null }).openPointId ?? undefined,
            title: h.title ?? byId.get(resolvedSubject)?.title ?? resolvedSubject,
            path: subjectPathTitles(resolvedSubject, byId),
            matchKind: (h.matchKind as Hit["matchKind"]) ?? "acquis",
            snippet: h.snippet,
            channel: h.channel,
            score: h.score,
            indexRef: h.indexRef,
            versionLabel: h.versionLabel ?? null,
          },
        ];
      }),
      coverage:
        merged.hits.length === 0 ? ("NONE" as const) : ("PARTIAL" as const),
      derivedUsed: merged.derivedUsed,
      derivedSkippedReason: merged.derivedSkippedReason,
      rightsRevalidated: merged.rightsRevalidated,
    };
  }

  return {
    status: "AVAILABLE" as const,
    results: lexicalResults,
    coverage: hits.length === 0 ? ("NONE" as const) : ("PARTIAL" as const),
  };
}

export async function searchJournalDecisions(
  pilotId: string,
  projectId: string,
  query: string,
  opts?: { limit?: number },
) {
  const q = query.trim();
  const limit = opts?.limit ?? 24;
  if (!q) {
    return { status: "AVAILABLE" as const, results: [], coverage: "EMPTY_QUERY" as const };
  }

  await assertOwnedProject(pilotId, projectId);
  const decisions = await db
    .select()
    .from(humanDecisions)
    .where(eq(humanDecisions.projectId, projectId))
    .orderBy(desc(humanDecisions.createdAt));

  const executionContext = await executionDecisionContext(pilotId, projectId, decisions);
  const publicationTitles = await publicationDocumentTitles(pilotId, projectId, decisions);

  type Row = {
    decisionId: string;
    kind: string;
    state: string;
    statement: string;
    matchKind: "statement" | "explanation";
    snippet: string;
    explanationStale?: boolean;
  };
  const results: Row[] = [];

  for (const d of decisions) {
    const expl = await getCurrentDecisionExplanation(pilotId, projectId, d.id);
    const explanationMarkdown =
      expl.status === "AVAILABLE" ? expl.explanation?.explanationMarkdown ?? null : null;
    const attemptId = (d.sourceRef || d.objectRef || "").trim();
    const matchInput = {
      kind: d.kind,
      statement: d.statement,
      objectRef: d.objectRef,
      contractTitle: executionContext.get(attemptId)?.contractTitle ?? null,
      publicationDocumentTitle: publicationTitles.get(attemptId) ?? null,
      explanationMarkdown,
    };
    if (!decisionMatchesJournalSearch(matchInput, q)) continue;
    const title = decisionDisplayedTitle(matchInput);
    const statementHit = decisionMatchesJournalSearch(
      { ...matchInput, explanationMarkdown: null, contractTitle: null, publicationDocumentTitle: null },
      q,
    );
    results.push({
      decisionId: d.id,
      kind: d.kind,
      state: d.state,
      statement: d.statement,
      matchKind: statementHit ? "statement" : "explanation",
      snippet: (title || d.statement).slice(0, 280),
      explanationStale: expl.status === "AVAILABLE" ? expl.explanation?.potentiallyStale : undefined,
    });
    if (results.length >= limit) break;
  }

  return {
    status: "AVAILABLE" as const,
    results: results.slice(0, limit),
    coverage: results.length === 0 ? ("NONE" as const) : ("PARTIAL" as const),
  };
}

type AcquisProvenance = {
  sourceKind?: string;
  sourceId?: string;
  contributionKind?: string;
  epistemic?: string;
};

function readAcquisProvenance(raw: string | null | undefined): AcquisProvenance {
  try {
    const parsed = JSON.parse(raw || "{}") as AcquisProvenance;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

/** Owner sentence written for this attempt. The label alone never hides a reserve. */
export function absenceLimitRecordedForAttempt(input: {
  kind: string;
  status: string;
  statement: string;
  provenanceJson?: string | null;
}): string | null {
  if (input.kind !== "LIMIT" || input.status !== "CURRENT") return null;
  const provenance = readAcquisProvenance(input.provenanceJson);
  const attemptId = provenance.sourceId?.trim() ?? "";
  if (
    provenance.sourceKind !== "nora" ||
    provenance.contributionKind !== "nora_analysis" ||
    provenance.epistemic !== "limited" ||
    !attemptId.startsWith("efx_")
  ) {
    return null;
  }
  if (input.statement.trim() !== `Analyse Nora absente pour la tentative ${attemptId}.`) return null;
  return attemptId;
}

/**
 * A CURRENT absence limit stays historical when the same attempt holds a canonical bilan.
 * The row is not deleted. Other reserves stay visible. Scope is this pilot and project.
 */
async function withoutContradictedAbsenceLimits<T extends {
  kind: string;
  status: string;
  statement: string;
  provenanceJson?: string | null;
}>(
  pilotId: string,
  projectId: string,
  acquis: T[],
): Promise<T[]> {
  const attemptIds = [...new Set(
    acquis.flatMap((row) => {
      const attemptId = absenceLimitRecordedForAttempt(row);
      return attemptId ? [attemptId] : [];
    }),
  )];
  if (attemptIds.length === 0) return acquis;
  const rows = await db
    .select({
      attemptId: realizationQualifications.attemptId,
      markdown: realizationQualifications.noraAnalysisMarkdown,
    })
    .from(realizationQualifications)
    .where(and(
      eq(realizationQualifications.projectId, projectId),
      eq(realizationQualifications.pilotId, pilotId),
      inArray(realizationQualifications.attemptId, attemptIds),
    ));
  const { parseBilan } = await import("@/domains/proofs/realization-bilan");
  const bilanAttempts = new Set(
    rows.filter((row) => parseBilan(row.markdown)).map((row) => row.attemptId),
  );
  if (bilanAttempts.size === 0) return acquis;
  return acquis.filter((row) => {
    const attemptId = absenceLimitRecordedForAttempt(row);
    return !(attemptId && bilanAttempts.has(attemptId));
  });
}

async function publicationDocumentTitles(
  pilotId: string,
  projectId: string,
  decisions: Array<{ kind: string; sourceRef: string | null; objectRef: string }>,
) {
  const attemptIds = [...new Set(
    decisions
      .filter((row) => row.kind === "GIT_PUBLICATION_MANDATE")
      .map((row) => (row.sourceRef || row.objectRef || "").trim())
      .filter((id) => id.startsWith("efx_")),
  )];
  const titles = new Map<string, string>();
  if (attemptIds.length === 0) return titles;
  const refs = await db
    .select({
      attemptId: documentPublicationRefs.effectAttemptId,
      title: documents.title,
    })
    .from(documentPublicationRefs)
    .innerJoin(documents, eq(documents.id, documentPublicationRefs.documentId))
    .where(and(
      eq(documentPublicationRefs.projectId, projectId),
      eq(documentPublicationRefs.pilotId, pilotId),
      inArray(documentPublicationRefs.effectAttemptId, attemptIds),
    ));
  for (const row of refs) {
    const title = row.title?.trim();
    if (row.attemptId && title && !titles.has(row.attemptId)) titles.set(row.attemptId, title);
  }
  return titles;
}

async function executionDecisionContext(
  pilotId: string,
  projectId: string,
  decisions: Array<{ kind: string; sourceRef: string | null; objectRef: string }>,
) {
  const attemptIds = [...new Set(
    decisions
      .filter((row) =>
        row.kind === "CURSOR_EXECUTION_MANDATE" ||
        row.kind === "CURSOR_EXECUTION_REFUSAL" ||
        row.kind === "GIT_PUBLICATION_MANDATE",
      )
      .map((row) => (row.sourceRef || row.objectRef || "").trim())
      .filter((id) => id.startsWith("efx_")),
  )];
  const empty = new Map<string, {
    attemptStatus: string;
    contractId: string | null;
    contractTitle: string | null;
    contractVersion: number | null;
  }>();
  if (attemptIds.length === 0) return empty;
  const attempts = await db
    .select({
      id: effectAttempts.id,
      status: effectAttempts.status,
      planJson: effectAttempts.planJson,
    })
    .from(effectAttempts)
    .where(and(
      eq(effectAttempts.projectId, projectId),
      eq(effectAttempts.pilotId, pilotId),
      inArray(effectAttempts.id, attemptIds),
    ));
  const plans = new Map<string, { status: string; contractId: string | null; contractVersion: number | null }>();
  const contractIds: string[] = [];
  for (const row of attempts) {
    let contractId: string | null = null;
    let contractVersion: number | null = null;
    try {
      const plan = JSON.parse(row.planJson || "{}") as { contractId?: string; contractVersion?: number };
      contractId = plan.contractId?.trim() || null;
      contractVersion = typeof plan.contractVersion === "number" ? plan.contractVersion : null;
    } catch {
      contractId = null;
    }
    plans.set(row.id, { status: row.status, contractId, contractVersion });
    if (contractId) contractIds.push(contractId);
  }
  const contracts = contractIds.length === 0 ? [] : await db
    .select({
      id: technicalContracts.id,
      title: technicalContracts.title,
      version: technicalContracts.version,
    })
    .from(technicalContracts)
    .where(and(
      eq(technicalContracts.projectId, projectId),
      eq(technicalContracts.pilotId, pilotId),
      inArray(technicalContracts.id, [...new Set(contractIds)]),
    ));
  const byContract = new Map(contracts.map((row) => [row.id, row]));
  for (const [attemptId, plan] of plans) {
    const linked = linkExecutionContract({
      contract: plan.contractId ? byContract.get(plan.contractId) ?? null : null,
      planVersion: plan.contractVersion,
    });
    empty.set(attemptId, {
      attemptStatus: plan.status,
      contractId: linked.contractId,
      contractTitle: linked.contractTitle,
      contractVersion: linked.contractVersion,
    });
  }
  return empty;
}

export async function getJournalProjection(pilotId: string, projectId: string) {
  const knowledge = await listProjectKnowledge(pilotId, projectId);
  const decisionRows = await db
    .select({
      id: humanDecisions.id,
      kind: humanDecisions.kind,
      state: humanDecisions.state,
      scope: humanDecisions.scope,
      statement: humanDecisions.statement,
      objectRef: humanDecisions.objectRef,
      sourceKind: humanDecisions.sourceKind,
      sourceRef: humanDecisions.sourceRef,
      supersedesDecisionId: humanDecisions.supersedesDecisionId,
      effectiveAt: humanDecisions.effectiveAt,
      createdAt: humanDecisions.createdAt,
    })
    .from(humanDecisions)
    .where(eq(humanDecisions.projectId, projectId))
    .orderBy(desc(humanDecisions.createdAt));

  const executionContext = await executionDecisionContext(pilotId, projectId, decisionRows);
  const publicationTitles = await publicationDocumentTitles(pilotId, projectId, decisionRows);
  const supersededDecisionIds = buildSupersededDecisionIds(decisionRows);
  const supersededBy = new Map<string, string>();
  for (const d of decisionRows) {
    if (d.state === "APPLICABLE" && d.supersedesDecisionId) {
      supersededBy.set(d.supersedesDecisionId, d.id);
    }
  }

  const decisions = [];
  for (const d of decisionRows) {
    const expl = await getCurrentDecisionExplanation(pilotId, projectId, d.id);
    const applicable = d.state === "APPLICABLE" && !supersededDecisionIds.has(d.id);
    const originSources: Array<{
      ownerKind: "decision";
      ownerId: string;
      subjectId: string | null;
      sourceKind: string;
      sourceId?: string;
      documentId?: string;
      revisionId?: string;
      currentness: string;
      detail: string;
      authorLabel?: string;
      occurredAt?: string;
      excerpt?: string;
      contributionKind?: string;
    }> = [];
    const provKind = d6SourceKindToProvenanceKind(d.sourceKind);
    if (provKind && d.sourceRef?.trim()) {
      const q = await qualifyProvenanceSource(pilotId, {
        sourceKind: provKind,
        sourceId: d.sourceRef.trim(),
        contributionKind: provKind === "nora" ? "nora_analysis" : "pilot_confirmation",
      });
      originSources.push({
        ownerKind: "decision",
        ownerId: d.id,
        subjectId: null,
        sourceKind: q.sourceKind,
        sourceId: q.sourceId,
        documentId: q.documentId,
        revisionId: q.revisionId,
        currentness: q.currentness,
        detail: q.detail,
        authorLabel: q.authorLabel,
        occurredAt: q.occurredAt,
        excerpt: q.excerpt,
        contributionKind: q.contributionKind,
      });
    }
    const attemptId = (d.sourceRef || d.objectRef || "").trim();
    const execution = executionContext.get(attemptId);
    decisions.push({
      ...d,
      contractId: execution?.contractId ?? null,
      contractTitle: execution?.contractTitle ?? null,
      contractVersion: execution?.contractVersion ?? null,
      attemptStatus: execution?.attemptStatus ?? null,
      publicationDocumentTitle: publicationTitles.get(attemptId) ?? null,
      applicable,
      supersededByDecisionId: supersededBy.get(d.id) ?? null,
      explanation:
        expl.status === "AVAILABLE" && expl.explanation
          ? {
              revisionNumber: expl.explanation.revisionNumber,
              explanationMarkdown: expl.explanation.explanationMarkdown,
              potentiallyStale: expl.explanation.potentiallyStale,
            }
          : null,
      originSources,
      sourcedMotivationExcerpt: null,
    });
  }

  const restrictions = await db
    .select({
      id: governanceRestrictions.id,
      targetKind: governanceRestrictions.targetKind,
      targetRef: governanceRestrictions.targetRef,
      status: governanceRestrictions.status,
      originDecisionId: governanceRestrictions.originDecisionId,
    })
    .from(governanceRestrictions)
    .where(eq(governanceRestrictions.projectId, projectId));

  const { loadAdmittedContradictionFindings } = await import(
    "@/domains/knowledge/knowledge-relations"
  );
  const contradictions = await loadAdmittedContradictionFindings(
    pilotId,
    knowledge.preparationIds,
    knowledge.acquis,
  );

  const sourceLinks: Array<{
    ownerKind: "acquis" | "open_point" | "summary";
    ownerId: string;
    subjectId: string | null;
    sourceKind: string;
    sourceId?: string;
    documentId?: string;
    revisionId?: string;
    currentness: string;
    detail: string;
    authorLabel?: string;
    occurredAt?: string;
    excerpt?: string;
    contributionKind?: string;
  }> = [];

  const seenSourceKeys = new Set<string>();
  const pushLink = (link: (typeof sourceLinks)[number]) => {
    const key = `${link.sourceKind}:${link.sourceId ?? link.documentId ?? link.revisionId ?? link.ownerId}`;
    if (seenSourceKeys.has(key)) return;
    seenSourceKeys.add(key);
    sourceLinks.push(link);
  };

  async function pushProvenanceLinks(
    ownerKind: "acquis" | "open_point" | "summary",
    ownerId: string,
    subjectId: string | null,
    provenanceJson: string,
  ) {
    try {
      const prov = JSON.parse(provenanceJson) as ExtendedProvenance;
      const q = await qualifyProvenanceSource(pilotId, prov);
      pushLink({
        ownerKind,
        ownerId,
        subjectId,
        sourceKind: q.sourceKind,
        sourceId: q.sourceId,
        documentId: q.documentId,
        revisionId: q.revisionId,
        currentness: q.currentness,
        detail: q.detail,
        authorLabel: q.authorLabel,
        occurredAt: q.occurredAt,
        excerpt: q.excerpt,
        contributionKind: q.contributionKind,
      });
      for (const relatedId of prov.relatedMessageIds ?? []) {
        if (!relatedId || relatedId === prov.sourceId) continue;
        const rq = await qualifyProvenanceSource(pilotId, {
          ...prov,
          sourceKind: "message",
          sourceId: relatedId,
          contributionKind: undefined,
        });
        pushLink({
          ownerKind,
          ownerId,
          subjectId,
          sourceKind: rq.sourceKind,
          sourceId: rq.sourceId,
          documentId: rq.documentId,
          revisionId: rq.revisionId,
          currentness: rq.currentness,
          detail: rq.detail,
          authorLabel: rq.authorLabel,
          occurredAt: rq.occurredAt,
          excerpt: rq.excerpt,
          contributionKind: rq.contributionKind,
        });
      }
    } catch {
      /* provenance JSON corrupt — omit rather than invent */
    }
  }

  for (const a of knowledge.acquis) {
    if (a.status !== "CURRENT") continue;
    await pushProvenanceLinks("acquis", a.id, a.subjectId, a.provenanceJson);
  }
  for (const o of knowledge.openPoints) {
    if (o.status !== "OPEN") continue;
    await pushProvenanceLinks("open_point", o.id, o.subjectId, o.provenanceJson);
  }
  for (const s of knowledge.subjects) {
    const summary = knowledge.summariesBySubjectId[s.id];
    if (!summary?.provenanceJson) continue;
    await pushProvenanceLinks("summary", summary.id, s.id, summary.provenanceJson);
  }

  return {
    knowledge: {
      ...knowledge,
      acquis: knowledge.acquis.map((a) => ({
        ...a,
        provenanceJson: a.provenanceJson,
      })),
      openPoints: knowledge.openPoints.map((o) => ({
        ...o,
        provenanceJson: o.provenanceJson,
      })),
    },
    decisions,
    restrictions,
    contradictions,
    sourceLinks,
  };
}