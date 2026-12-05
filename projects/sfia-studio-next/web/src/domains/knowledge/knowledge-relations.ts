/**
 * D4 admitted knowledge relations.
 *
 * A material contradiction is a qualified relation between two acquis, stored as
 * a versioned event on the existing knowledge_subject_events log. It is not a
 * second memory, not a lexical finding, and not a HumanDecision.
 *
 * Absence of a new proposal does not resolve or delete a prior relation.
 * Complement, independent knowledge and uncertainty stay ordinary acquis or
 * open points. Correction stays supersedesAcquisId.
 */
import { createHash } from "crypto";
import { and, eq, inArray, sql } from "drizzle-orm";
import { db } from "@/db/client";
import { assertTurnFenceInTx, type TurnOwnershipFence } from "@/domains/conversation/turn-command";
import type { ContradictionFinding } from "@/domains/knowledge/journal-cognition";
import { provenanceFactuallyVerified } from "@/domains/knowledge/journal";
import type { Provenance } from "@/domains/knowledge/service";
import {
  documentRevisions,
  documents,
  preparationProjectLinks,
  governanceRestrictions,
  humanDecisions,
  knowledgeAcquis,
  knowledgeSubjectEvents,
  knowledgeSubjects,
  messages,
  conversations,
} from "@/db/schema";

export const KNOWLEDGE_RELATION_ASSERTED = "KNOWLEDGE_RELATION_ASSERTED";
export const KNOWLEDGE_RELATION_RESOLVED = "KNOWLEDGE_RELATION_RESOLVED";

export type MaterialContradictionProposal = {
  leftRef: string;
  rightRef: string;
  reason: string;
  scope?: string;
  disposition: "OPEN" | "RESOLVED";
  resolutionProof?: string;
  /**
   * Nora's explicit qualification of a resolution.
   * FACTUAL admits a sourced close. NOT_RESOLUTIVE and AUTHORITY keep it open.
   * Absence is not treated as factual.
   */
  resolutionQualification?: "FACTUAL" | "NOT_RESOLUTIVE" | "AUTHORITY";
  /** Constitutive sources Nora actually mobilized. Never inferred from the turn message. */
  resolutionSourceIds?: string[];
};

export type RelationPayloadV1 = {
  v: 1;
  relationId: string;
  kind: "MATERIAL_CONTRADICTION";
  disposition: "OPEN" | "RESOLVED";
  leftAcquisId: string;
  rightAcquisId: string;
  subjectId: string;
  projectId: string;
  reason: string;
  scope: string | null;
  provenanceJson: string;
  operationId: string;
  generationId: string;
  resolutionProof: string | null;
  resolutionQualification?: "FACTUAL" | "NOT_RESOLUTIVE" | "AUTHORITY" | null;
  resolutionSourceIds?: string[] | null;
};

type RelationEventRow = {
  id?: string;
  eventType: string;
  payloadJson: string;
  createdAt: Date;
};

export function relationIdFor(leftAcquisId: string, rightAcquisId: string): string {
  const [a, b] = [leftAcquisId, rightAcquisId].sort();
  return `krel:${a}:${b}`;
}

export function parseRelationPayload(raw: string): RelationPayloadV1 | null {
  try {
    const value = JSON.parse(raw) as Partial<RelationPayloadV1>;
    if (value.v !== 1) return null;
    if (value.kind !== "MATERIAL_CONTRADICTION") return null;
    if (value.disposition !== "OPEN" && value.disposition !== "RESOLVED") return null;
    if (
      !value.relationId ||
      !value.leftAcquisId ||
      !value.rightAcquisId ||
      !value.subjectId ||
      !value.projectId ||
      !value.reason ||
      !value.operationId
    ) {
      return null;
    }
    if (value.relationId !== relationIdFor(value.leftAcquisId, value.rightAcquisId)) return null;
    return {
      v: 1,
      relationId: value.relationId,
      kind: "MATERIAL_CONTRADICTION",
      disposition: value.disposition,
      leftAcquisId: value.leftAcquisId,
      rightAcquisId: value.rightAcquisId,
      subjectId: value.subjectId,
      projectId: value.projectId,
      reason: value.reason,
      scope: value.scope ?? null,
      provenanceJson: value.provenanceJson ?? "{}",
      operationId: value.operationId,
      generationId: value.generationId ?? "",
      resolutionProof: value.resolutionProof ?? null,
      resolutionQualification: value.resolutionQualification ?? null,
      resolutionSourceIds: value.resolutionSourceIds ?? null,
    };
  } catch {
    return null;
  }
}

/** Last valid transition wins. Equal timestamps keep event-id order. A resolve without a prior OPEN is ignored. */
export function foldRelationEvents(events: RelationEventRow[]): Map<string, RelationPayloadV1> {
  const ordered = [...events].sort((a, b) => {
    const time = a.createdAt.getTime() - b.createdAt.getTime();
    if (time !== 0) return time;
    return (a.id ?? "").localeCompare(b.id ?? "");
  });
  const current = new Map<string, RelationPayloadV1>();
  for (const event of ordered) {
    if (
      event.eventType !== KNOWLEDGE_RELATION_ASSERTED &&
      event.eventType !== KNOWLEDGE_RELATION_RESOLVED
    ) {
      continue;
    }
    const payload = parseRelationPayload(event.payloadJson);
    if (!payload) continue;
    if (event.eventType === KNOWLEDGE_RELATION_ASSERTED && payload.disposition !== "OPEN") continue;
    if (event.eventType === KNOWLEDGE_RELATION_RESOLVED && payload.disposition !== "RESOLVED") {
      continue;
    }
    const prior = current.get(payload.relationId);
    if (event.eventType === KNOWLEDGE_RELATION_RESOLVED && prior?.disposition !== "OPEN") continue;
    current.set(payload.relationId, payload);
  }
  return current;
}

function eventIdFor(operationId: string): string {
  return `sev_${createHash("sha256").update(operationId).digest("hex").slice(0, 24)}`;
}

function resolveRef(ref: string, intentToAcquisId: ReadonlyMap<string, string>): string {
  const trimmed = ref.trim();
  return intentToAcquisId.get(trimmed) ?? trimmed;
}

export type KnowledgeRelationState = ContradictionFinding & {
  disposition: "OPEN" | "RESOLVED";
  /** CURRENT = both acquis still current. HISTORICAL = open or resolved, but no longer a live pair. */
  currency: "CURRENT" | "HISTORICAL";
  resolutionProof: string | null;
  resolutionQualification: "FACTUAL" | "NOT_RESOLUTIVE" | "AUTHORITY" | null;
  resolutionSourceIds: string[] | null;
  provenanceSourceKind: string | null;
  provenanceSourceId: string | null;
};

export async function loadKnowledgeRelationStates(
  pilotId: string,
  preparationIds: string[],
  acquis: Array<{
    id: string;
    subjectId: string | null;
    statement: string;
    status: string;
  }>,
): Promise<KnowledgeRelationState[]> {
  if (preparationIds.length === 0) return [];
  const events = await db
    .select({
      id: knowledgeSubjectEvents.id,
      eventType: knowledgeSubjectEvents.eventType,
      payloadJson: knowledgeSubjectEvents.payloadJson,
      createdAt: knowledgeSubjectEvents.createdAt,
    })
    .from(knowledgeSubjectEvents)
    .where(
      and(
        eq(knowledgeSubjectEvents.ownerPilotId, pilotId),
        inArray(knowledgeSubjectEvents.preparationId, preparationIds),
        inArray(knowledgeSubjectEvents.eventType, [
          KNOWLEDGE_RELATION_ASSERTED,
          KNOWLEDGE_RELATION_RESOLVED,
        ]),
      ),
    );
  const folded = foldRelationEvents(events);
  const byId = new Map(acquis.map((row) => [row.id, row]));
  const states: KnowledgeRelationState[] = [];
  for (const rel of folded.values()) {
    const left = byId.get(rel.leftAcquisId);
    const right = byId.get(rel.rightAcquisId);
    if (!left || !right) continue;
    const live =
      rel.disposition === "OPEN" &&
      left.status === "CURRENT" &&
      right.status === "CURRENT" &&
      Boolean(left.subjectId) &&
      left.subjectId === right.subjectId;
    let provenanceSourceKind: string | null = null;
    let provenanceSourceId: string | null = null;
    try {
      const provenance = JSON.parse(rel.provenanceJson) as {
        sourceKind?: string;
        sourceId?: string;
      };
      provenanceSourceKind = provenance.sourceKind ?? null;
      provenanceSourceId = provenance.sourceId ?? null;
    } catch {
      provenanceSourceKind = null;
    }
    states.push({
      leftAcquisId: left.id,
      rightAcquisId: right.id,
      subjectId: left.subjectId,
      status: "UNRESOLVED",
      leftStatement: left.statement,
      rightStatement: right.statement,
      reason: rel.reason,
      relationId: rel.relationId,
      scope: rel.scope,
      disposition: rel.disposition,
      currency: live ? "CURRENT" : "HISTORICAL",
      resolutionProof: rel.resolutionProof,
      resolutionQualification: rel.resolutionQualification ?? null,
      resolutionSourceIds: rel.resolutionSourceIds ?? null,
      provenanceSourceKind,
      provenanceSourceId,
    });
  }
  return states;
}

export async function loadAdmittedContradictionFindings(
  pilotId: string,
  preparationIds: string[],
  acquis: Array<{
    id: string;
    subjectId: string | null;
    statement: string;
    status: string;
  }>,
): Promise<ContradictionFinding[]> {
  const states = await loadKnowledgeRelationStates(pilotId, preparationIds, acquis);
  return states.filter((state) => state.currency === "CURRENT" && state.disposition === "OPEN");
}

/**
 * A stamped project id must match. A missing project id is not another project:
 * it is attached only when the same preparation is already linked to this project.
 * Anything else stays unattached. Null never grants access.
 */
export function knowledgeRelationAttachmentRefusal(
  row: { projectId: string | null; preparationId: string },
  projectId: string,
  preparationId: string,
  preparationLinkedToProject: boolean,
): "RELATION_FOREIGN_PROJECT" | "RELATION_PROJECT_UNATTACHED" | null {
  if (row.projectId === projectId) return null;
  if (row.projectId) return "RELATION_FOREIGN_PROJECT";
  if (row.preparationId === preparationId && preparationLinkedToProject) return null;
  return "RELATION_PROJECT_UNATTACHED";
}

function provenanceMarksNoraAnalysis(raw: string | null | undefined): boolean {
  if (!raw) return false;
  try {
    const parsed = JSON.parse(raw) as {
      contributionKind?: string;
      sourceKind?: string;
      source?: { kind?: string };
    };
    if (parsed.contributionKind === "nora_analysis" || parsed.sourceKind === "nora") return true;
    const sourceKind = parsed.source?.kind;
    return sourceKind === "ASSISTANT_MESSAGE" || sourceKind === "SAME_TURN_SNAPSHOT";
  } catch {
    return false;
  }
}

/** Positive provenance only. Absence, invalid JSON and unknown shapes do not become primary. */
function classifyRevisionProvenance(raw: string | null | undefined): {
  kind: "primary" | "derived" | "unknown";
  citedMessageId: string | null;
} {
  if (!raw || !raw.trim()) return { kind: "unknown", citedMessageId: null };
  let parsed: { contributionKind?: string; sourceKind?: string; sourceId?: string };
  try {
    parsed = JSON.parse(raw) as typeof parsed;
  } catch {
    return { kind: "unknown", citedMessageId: null };
  }
  if (provenanceMarksNoraAnalysis(raw)) return { kind: "derived", citedMessageId: null };
  if (parsed.contributionKind === "pilot_fact" || parsed.sourceKind === "pilot") {
    return { kind: "primary", citedMessageId: null };
  }
  if (parsed.sourceKind === "message" && typeof parsed.sourceId === "string" && parsed.sourceId.startsWith("msg_")) {
    return { kind: "primary", citedMessageId: parsed.sourceId };
  }
  return { kind: "unknown", citedMessageId: null };
}

/** A cited source must be a pilot message or an accessible primary document revision. */
async function admitConstitutiveResolutionSource(
  pilotId: string,
  projectId: string,
  sourceId: string,
  generationId: string,
): Promise<
  | { ok: true; source: { kind: "message" | "revision" | "document"; id: string } }
  | { ok: false; reason: string }
> {
  const message = (
    await db
      .select({ id: messages.id, role: messages.role })
      .from(messages)
      .innerJoin(conversations, eq(conversations.id, messages.conversationId))
      .where(and(eq(messages.id, sourceId), eq(conversations.ownerPilotId, pilotId)))
      .limit(1)
  )[0];
  if (message) {
    if (message.role !== "user") {
      return { ok: false, reason: "RELATION_RESOLUTION_SOURCE_NOT_INDEPENDENT" };
    }
    const verified = await provenanceFactuallyVerified(pilotId, projectId, {
      sourceKind: "message",
      sourceId,
      generationId,
      epistemic: "observed",
      contributionKind: "pilot_fact",
    });
    if (!verified.ok) return { ok: false, reason: "RELATION_RESOLUTION_SOURCE_UNVERIFIED" };
    return { ok: true, source: { kind: "message", id: sourceId } };
  }

  const revision = (
    await db
      .select({
        id: documentRevisions.id,
        provenanceJson: documentRevisions.provenanceJson,
      })
      .from(documentRevisions)
      .innerJoin(documents, eq(documents.id, documentRevisions.documentId))
      .where(and(eq(documentRevisions.id, sourceId), eq(documents.ownerPilotId, pilotId)))
      .limit(1)
  )[0];
  if (revision) {
    return admitClassifiedRevision(
      pilotId,
      projectId,
      revision.id,
      revision.provenanceJson,
      generationId,
    );
  }

  const documentRevisionsForId = await db
    .select({
      id: documentRevisions.id,
      status: documentRevisions.status,
      revisionNumber: documentRevisions.revisionNumber,
      provenanceJson: documentRevisions.provenanceJson,
    })
    .from(documentRevisions)
    .innerJoin(documents, eq(documents.id, documentRevisions.documentId))
    .where(and(eq(documents.id, sourceId), eq(documents.ownerPilotId, pilotId)));
  if (documentRevisionsForId.length > 0) {
    const available = documentRevisionsForId.filter((row) => row.status === "AVAILABLE");
    if (available.length === 0) {
      return { ok: false, reason: "RELATION_RESOLUTION_SOURCE_UNVERIFIED" };
    }
    const head = available.reduce((best, row) =>
      row.revisionNumber > best.revisionNumber ? row : best,
    );
    return admitClassifiedRevision(
      pilotId,
      projectId,
      head.id,
      head.provenanceJson,
      generationId,
    );
  }

  return { ok: false, reason: "RELATION_RESOLUTION_SOURCE_UNVERIFIED" };
}

async function admitClassifiedRevision(
  pilotId: string,
  projectId: string,
  revisionId: string,
  provenanceJson: string | null,
  generationId: string,
): Promise<
  | { ok: true; source: { kind: "revision"; id: string } }
  | { ok: false; reason: string }
> {
  const classified = classifyRevisionProvenance(provenanceJson);
  if (classified.kind === "derived") {
    return { ok: false, reason: "RELATION_RESOLUTION_SOURCE_DERIVED" };
  }
  if (classified.kind !== "primary") {
    return { ok: false, reason: "RELATION_RESOLUTION_SOURCE_UNKNOWN" };
  }
  if (classified.citedMessageId) {
    const cited = (
      await db
        .select({ id: messages.id, role: messages.role })
        .from(messages)
        .innerJoin(conversations, eq(conversations.id, messages.conversationId))
        .where(
          and(eq(messages.id, classified.citedMessageId), eq(conversations.ownerPilotId, pilotId)),
        )
        .limit(1)
    )[0];
    if (!cited || cited.role !== "user") {
      return { ok: false, reason: "RELATION_RESOLUTION_SOURCE_NOT_INDEPENDENT" };
    }
    const citedInProject = await provenanceFactuallyVerified(pilotId, projectId, {
      sourceKind: "message",
      sourceId: classified.citedMessageId,
      generationId,
      epistemic: "observed",
      contributionKind: "pilot_fact",
    });
    if (!citedInProject.ok) return { ok: false, reason: "RELATION_RESOLUTION_SOURCE_UNVERIFIED" };
  }
  const verified = await provenanceFactuallyVerified(pilotId, projectId, {
    sourceKind: "revision",
    sourceId: revisionId,
    generationId,
    epistemic: "observed",
  });
  if (!verified.ok) return { ok: false, reason: "RELATION_RESOLUTION_SOURCE_UNVERIFIED" };
  return { ok: true, source: { kind: "revision", id: revisionId } };
}

export async function admitMaterialContradiction(input: {
  pilotId: string;
  preparationId: string;
  projectId: string;
  generationId: string;
  proposal: MaterialContradictionProposal;
  provenance: Provenance;
  intentToAcquisId: ReadonlyMap<string, string>;
  turnFence?: TurnOwnershipFence;
}): Promise<
  | { status: "AVAILABLE"; relationId: string; idempotentReplay?: boolean }
  | { status: "FAILED"; reason: string }
> {
  const reason = input.proposal.reason.trim();
  if (reason.length < 12) return { status: "FAILED", reason: "RELATION_REASON_TOO_THIN" };
  const leftId = resolveRef(input.proposal.leftRef, input.intentToAcquisId);
  const rightId = resolveRef(input.proposal.rightRef, input.intentToAcquisId);
  if (!leftId || !rightId || leftId === rightId) {
    return { status: "FAILED", reason: "RELATION_REF_UNRESOLVED" };
  }

  const rows = await db
    .select()
    .from(knowledgeAcquis)
    .where(
      and(
        inArray(knowledgeAcquis.id, [leftId, rightId]),
        eq(knowledgeAcquis.ownerPilotId, input.pilotId),
        eq(knowledgeAcquis.preparationId, input.preparationId),
      ),
    );
  const left = rows.find((row) => row.id === leftId);
  const right = rows.find((row) => row.id === rightId);
  if (!left || !right) return { status: "FAILED", reason: "RELATION_REF_UNRESOLVED" };
  const preparationLinkedToProject = Boolean(
    (
      await db
        .select({ preparationId: preparationProjectLinks.preparationId })
        .from(preparationProjectLinks)
        .where(
          and(
            eq(preparationProjectLinks.preparationId, input.preparationId),
            eq(preparationProjectLinks.projectId, input.projectId),
          ),
        )
        .limit(1)
    )[0],
  );
  const attachmentRefusal =
    knowledgeRelationAttachmentRefusal(
      left,
      input.projectId,
      input.preparationId,
      preparationLinkedToProject,
    ) ??
    knowledgeRelationAttachmentRefusal(
      right,
      input.projectId,
      input.preparationId,
      preparationLinkedToProject,
    );
  if (attachmentRefusal) return { status: "FAILED", reason: attachmentRefusal };
  if (!left.subjectId || left.subjectId !== right.subjectId) {
    return { status: "FAILED", reason: "RELATION_SUBJECT_MISMATCH" };
  }
  if (input.proposal.disposition === "OPEN") {
    if (left.status !== "CURRENT" || right.status !== "CURRENT") {
      return { status: "FAILED", reason: "RELATION_ACQUIS_NOT_CURRENT" };
    }
  }

  const subject = (
    await db
      .select()
      .from(knowledgeSubjects)
      .where(
        and(
          eq(knowledgeSubjects.id, left.subjectId),
          eq(knowledgeSubjects.ownerPilotId, input.pilotId),
          eq(knowledgeSubjects.preparationId, input.preparationId),
        ),
      )
      .limit(1)
  )[0];
  if (!subject) return { status: "FAILED", reason: "RELATION_SUBJECT_MISMATCH" };

  const relationId = relationIdFor(left.id, right.id);
  const disposition = input.proposal.disposition;
  let resolutionProof: string | null = null;
  let resolutiveProvenance = input.provenance;
  if (disposition === "RESOLVED") {
    if (input.proposal.resolutionQualification === "AUTHORITY") {
      return { status: "FAILED", reason: "RELATION_AUTHORITY_REQUIRES_D6" };
    }
    if (input.proposal.resolutionQualification !== "FACTUAL") {
      return { status: "FAILED", reason: "RELATION_RESOLUTION_NOT_QUALIFIED" };
    }
    resolutionProof = input.proposal.resolutionProof?.trim() ?? "";
    if (resolutionProof.length < 12) {
      return { status: "FAILED", reason: "RELATION_RESOLUTION_UNPROVEN" };
    }
    const sourceIds = [...new Set((input.proposal.resolutionSourceIds ?? []).map((id) => id.trim()).filter(Boolean))];
    if (sourceIds.length === 0) {
      return { status: "FAILED", reason: "RELATION_RESOLUTION_SOURCE_REQUIRED" };
    }
    const admittedSources: Array<{ kind: "message" | "revision" | "document"; id: string }> = [];
    for (const sourceId of sourceIds) {
      const admitted = await admitConstitutiveResolutionSource(
        input.pilotId,
        input.projectId,
        sourceId,
        input.generationId,
      );
      if (!admitted.ok) return { status: "FAILED", reason: admitted.reason };
      admittedSources.push(admitted.source);
    }
    const primary = admittedSources[0]!;
    resolutiveProvenance = {
      sourceKind: primary.kind === "message" ? "message" : primary.kind === "revision" ? "revision" : "document",
      sourceId: primary.id,
      relatedMessageIds: admittedSources.slice(1).filter((s) => s.kind === "message").map((s) => s.id),
      generationId: input.generationId,
      epistemic: "observed",
      contributionKind: "pilot_fact",
      note: resolutionProof,
    };
  }

  const operationId = `${input.generationId}:${relationId}:${disposition}`;
  const eventId = eventIdFor(operationId);
  const payload: RelationPayloadV1 = {
    v: 1,
    relationId,
    kind: "MATERIAL_CONTRADICTION",
    disposition,
    leftAcquisId: left.id,
    rightAcquisId: right.id,
    subjectId: left.subjectId,
    projectId: input.projectId,
    reason: reason.slice(0, 4000),
    scope: input.proposal.scope?.trim() || null,
    provenanceJson: JSON.stringify({
      ...resolutiveProvenance,
      notedAt: resolutiveProvenance.notedAt ?? new Date().toISOString(),
    }),
    operationId,
    generationId: input.generationId,
    resolutionProof,
    resolutionQualification: input.proposal.resolutionQualification ?? null,
    resolutionSourceIds: input.proposal.resolutionSourceIds ?? null,
  };

  try {
    return await db.transaction(async (tx) => {
      if (input.turnFence) {
        const owned = await assertTurnFenceInTx(
          tx as Parameters<typeof assertTurnFenceInTx>[0],
          input.turnFence,
        );
        if (!owned) return { status: "FAILED" as const, reason: "TURN_OWNERSHIP_LOST" };
      }
      await tx.execute(
        sql`select id from knowledge_subjects where id = ${subject.id} and owner_pilot_id = ${input.pilotId} for update`,
      );
      await tx.execute(
        sql`select id from knowledge_acquis where owner_pilot_id = ${input.pilotId} and preparation_id = ${input.preparationId} and (id = ${left.id} or id = ${right.id}) order by id for update`,
      );
      const lockedAcquis = await tx
        .select()
        .from(knowledgeAcquis)
        .where(
          and(
            inArray(knowledgeAcquis.id, [left.id, right.id]),
            eq(knowledgeAcquis.ownerPilotId, input.pilotId),
            eq(knowledgeAcquis.preparationId, input.preparationId),
          ),
        );
      const lockedLeft = lockedAcquis.find((row) => row.id === left.id);
      const lockedRight = lockedAcquis.find((row) => row.id === right.id);
      if (!lockedLeft || !lockedRight) {
        return { status: "FAILED" as const, reason: "RELATION_REF_UNRESOLVED" };
      }
      if (lockedLeft.subjectId !== subject.id || lockedRight.subjectId !== subject.id) {
        return { status: "FAILED" as const, reason: "RELATION_SUBJECT_MISMATCH" };
      }
      const lockedAttachment =
        knowledgeRelationAttachmentRefusal(
          lockedLeft,
          input.projectId,
          input.preparationId,
          preparationLinkedToProject,
        ) ??
        knowledgeRelationAttachmentRefusal(
          lockedRight,
          input.projectId,
          input.preparationId,
          preparationLinkedToProject,
        );
      if (lockedAttachment) return { status: "FAILED" as const, reason: lockedAttachment };
      if (
        disposition === "OPEN" &&
        (lockedLeft.status !== "CURRENT" || lockedRight.status !== "CURRENT")
      ) {
        return { status: "FAILED" as const, reason: "RELATION_ACQUIS_NOT_CURRENT" };
      }
      const decisionsBefore = await tx
        .select({ id: humanDecisions.id })
        .from(humanDecisions)
        .where(eq(humanDecisions.projectId, input.projectId));
      const restrictionsBefore = await tx
        .select({ id: governanceRestrictions.id })
        .from(governanceRestrictions)
        .where(eq(governanceRestrictions.projectId, input.projectId));
      const priorEvents = await tx
        .select({
          id: knowledgeSubjectEvents.id,
          eventType: knowledgeSubjectEvents.eventType,
          payloadJson: knowledgeSubjectEvents.payloadJson,
          createdAt: knowledgeSubjectEvents.createdAt,
        })
        .from(knowledgeSubjectEvents)
        .where(
          and(
            eq(knowledgeSubjectEvents.ownerPilotId, input.pilotId),
            eq(knowledgeSubjectEvents.preparationId, input.preparationId),
            inArray(knowledgeSubjectEvents.eventType, [
              KNOWLEDGE_RELATION_ASSERTED,
              KNOWLEDGE_RELATION_RESOLVED,
            ]),
          ),
        );
      if (priorEvents.some((row) => row.id === eventId)) {
        return { status: "AVAILABLE" as const, relationId, idempotentReplay: true as const };
      }
      const current = foldRelationEvents(priorEvents).get(relationId);
      if (disposition === "OPEN" && current?.disposition === "OPEN") {
        return { status: "AVAILABLE" as const, relationId, idempotentReplay: true as const };
      }
      if (disposition === "RESOLVED" && current?.disposition === "RESOLVED") {
        return { status: "AVAILABLE" as const, relationId, idempotentReplay: true as const };
      }
      if (disposition === "RESOLVED" && current?.disposition !== "OPEN") {
        return { status: "FAILED" as const, reason: "RELATION_NOT_OPEN" };
      }
      await tx.insert(knowledgeSubjectEvents).values({
        id: eventId,
        preparationId: input.preparationId,
        ownerPilotId: input.pilotId,
        subjectId: subject.id,
        eventType:
          disposition === "OPEN" ? KNOWLEDGE_RELATION_ASSERTED : KNOWLEDGE_RELATION_RESOLVED,
        payloadJson: JSON.stringify(payload),
      });
      const decisionsAfter = await tx
        .select({ id: humanDecisions.id })
        .from(humanDecisions)
        .where(eq(humanDecisions.projectId, input.projectId));
      const restrictionsAfter = await tx
        .select({ id: governanceRestrictions.id })
        .from(governanceRestrictions)
        .where(eq(governanceRestrictions.projectId, input.projectId));
      if (
        decisionsAfter.length !== decisionsBefore.length ||
        restrictionsAfter.length !== restrictionsBefore.length
      ) {
        throw new Error("D6_AUTHORITY_MUTATION_FORBIDDEN");
      }
      return { status: "AVAILABLE" as const, relationId };
    });
  } catch (error) {
    return {
      status: "FAILED",
      reason: error instanceof Error ? error.message : "RELATION_ADMISSION_FAILED",
    };
  }
}
