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
  humanDecisions,
  knowledgeAcquis,
  knowledgeSubjectEvents,
  knowledgeSubjects,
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
};

type RelationEventRow = {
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
    };
  } catch {
    return null;
  }
}

/** Last valid transition wins. A resolve without a prior OPEN is ignored. */
export function foldRelationEvents(events: RelationEventRow[]): Map<string, RelationPayloadV1> {
  const ordered = [...events].sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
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
  if (preparationIds.length === 0 || acquis.length === 0) return [];
  const events = await db
    .select({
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
  const findings: ContradictionFinding[] = [];
  for (const rel of folded.values()) {
    if (rel.disposition !== "OPEN") continue;
    const left = byId.get(rel.leftAcquisId);
    const right = byId.get(rel.rightAcquisId);
    if (!left || !right) continue;
    if (left.status !== "CURRENT" || right.status !== "CURRENT") continue;
    if (!left.subjectId || left.subjectId !== right.subjectId) continue;
    findings.push({
      leftAcquisId: left.id,
      rightAcquisId: right.id,
      subjectId: left.subjectId,
      status: "UNRESOLVED",
      leftStatement: left.statement,
      rightStatement: right.statement,
      reason: rel.reason,
      relationId: rel.relationId,
      scope: rel.scope,
    });
  }
  return findings;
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
  if ((left.projectId ?? null) !== input.projectId || (right.projectId ?? null) !== input.projectId) {
    return { status: "FAILED", reason: "RELATION_FOREIGN_PROJECT" };
  }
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
  if (disposition === "RESOLVED") {
    resolutionProof = input.proposal.resolutionProof?.trim() ?? "";
    if (resolutionProof.length < 12) {
      return { status: "FAILED", reason: "RELATION_RESOLUTION_UNPROVEN" };
    }
    const verified = await provenanceFactuallyVerified(input.pilotId, input.projectId, input.provenance);
    if (!verified.ok) return { status: "FAILED", reason: verified.reason };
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
      ...input.provenance,
      notedAt: input.provenance.notedAt ?? new Date().toISOString(),
    }),
    operationId,
    generationId: input.generationId,
    resolutionProof,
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
      const decisionsBefore = await tx
        .select({ id: humanDecisions.id })
        .from(humanDecisions)
        .where(eq(humanDecisions.projectId, input.projectId));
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
      if (decisionsAfter.length !== decisionsBefore.length) {
        throw new Error("D6_DECISION_MUTATION_FORBIDDEN");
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
