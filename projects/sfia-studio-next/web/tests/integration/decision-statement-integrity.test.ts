/**
 * E1-D R01 — official D6 statement integrity on the real command service.
 * Isolated PG only. Fictional data.
 */
import { beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

process.env.STUDIO_LANE = "DEV";
process.env.STUDIO_E2E = "1";
process.env.STUDIO_FORCE_NORA_FIXTURE = "1";
process.env.SFIA_COG_PROFILE_TYPE = "TEST_BOUNDARY";

import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  conversations,
  humanDecisions,
  pilots,
  preparations,
} from "@/db/schema";
import { newId } from "@/lib/ids";
import {
  getPreparationContext,
  openOrCreatePreparation,
  updatePreview,
} from "@/domains/preparation/service";
import { createProjectCommand } from "@/domains/preparation/create-project";
import {
  reserveTurnCommand,
  stashTurnQualification,
} from "@/domains/conversation/turn-command";
import { SEMANTIC_QUALIFICATION_SCHEMA_VERSION } from "@/domains/conversation/semantic-qualification";
import { applyConversationalAuthority } from "@/domains/pilotage/conversation-authority";
import {
  executePilotageCommand,
  getPilotageProjection,
} from "@/domains/pilotage/service";
import { RECORD_DECISION_PERSIST_MAX } from "@/domains/decisions/service";

function statementOfLength(length: number, marker: string): string {
  const prefix = `${marker} `;
  if (prefix.length >= length) return prefix.slice(0, length);
  return `${prefix}${"x".repeat(length - prefix.length)}`;
}

async function seedOwnedProject(label: string) {
  const pilotId = newId("pilot");
  await db.insert(pilots).values({
    id: pilotId,
    displayName: label,
    githubUserId: `gh-${pilotId}`,
  });
  const prep = await openOrCreatePreparation(pilotId);
  await updatePreview(pilotId, prep.id, label, "e1d-r01");
  const refreshed = (
    await db.select().from(preparations).where(eq(preparations.id, prep.id))
  )[0];
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: refreshed!.creationRevision,
    projectName: label,
    previewSummary: "e1d-r01",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED" && created.status !== "ALREADY_CREATED") {
    throw new Error(`SETUP BLOCKED: createProject failed: ${created.status}`);
  }
  const ctx = await getPreparationContext(pilotId, prep.id);
  if (!ctx.project?.id || !ctx.conversation?.id) {
    throw new Error("SETUP BLOCKED: project/conversation missing after create");
  }
  return {
    pilotId,
    preparationId: prep.id,
    projectId: created.projectId!,
    conversationId: ctx.conversation.id,
  };
}

async function projectRevision(pilotId: string, projectId: string): Promise<number> {
  return (await getPilotageProjection(pilotId, projectId)).revision;
}

async function decisionsOf(projectId: string) {
  return db
    .select()
    .from(humanDecisions)
    .where(eq(humanDecisions.projectId, projectId));
}

async function seedQualifiedMessage(
  world: { pilotId: string; conversationId: string; projectId: string },
  content: string,
  qual: Record<string, unknown>,
) {
  const reserved = await reserveTurnCommand({
    conversationId: world.conversationId,
    ownerPilotId: world.pilotId,
    clientTurnKey: `e1d-r01-${newId("ctk")}`,
    content,
  });
  if (reserved.kind !== "fresh") {
    throw new Error(`SETUP BLOCKED: expected fresh turn, got ${reserved.kind}`);
  }
  const stashed = await stashTurnQualification({
    commandId: reserved.commandId,
    ownerToken: reserved.ownerToken,
    qualificationJson: JSON.stringify(qual),
  });
  if (!stashed.applied) {
    throw new Error("SETUP BLOCKED: durable qualification stash failed");
  }
  const conv = (
    await db
      .select()
      .from(conversations)
      .where(eq(conversations.id, world.conversationId))
      .limit(1)
  )[0];
  if (conv?.projectId !== world.projectId) {
    throw new Error("SETUP BLOCKED: conversation.projectId mismatch");
  }
  return {
    userMessageId: reserved.userMessageId,
    clientTurnKey: reserved.clientTurnKey,
  };
}

function recordQual(statement: string) {
  return {
    schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
    status: "QUALIFIED" as const,
    goal: "record decision",
    intents: [
      {
        id: "i-record",
        capabilityId: "d6.human_decision" as const,
        mode: "REQUEST_EFFECT" as const,
        summary: "RECORD_DECISION",
        parameters: {
          pilotageOperation: "RECORD_DECISION" as const,
          statement,
        },
        constraints: [] as string[],
        dependsOn: [] as string[],
        sourceEvidence: [] as string[],
      },
    ],
    clarifications: [] as string[],
    replyDraft: "Décision enregistrée.",
  };
}

describe("E1-D R01 decision statement integrity", () => {
  beforeAll(async () => {
    await db.select({ id: pilots.id }).from(pilots).limit(1);
  });

  it("persists an explicit RECORD_DECISION longer than 500 characters without truncation", async () => {
    const world = await seedOwnedProject(`r01-record-long-${Date.now()}`);
    const statement = statementOfLength(640, "Choix long explicite");
    const rev = await projectRevision(world.pilotId, world.projectId);
    const result = await executePilotageCommand(world.pilotId, world.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: rev,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      operation: "RECORD_DECISION",
      statement,
    });
    expect(result.status).toBe("APPLIED");
    const rows = await decisionsOf(world.projectId);
    expect(rows).toHaveLength(1);
    expect(rows[0]!.statement).toBe(statement);
    expect(rows[0]!.statement.length).toBe(640);
  });

  it("persists an explicit RECORD_DECISION of exactly 2000 characters", async () => {
    const world = await seedOwnedProject(`r01-record-max-${Date.now()}`);
    const statement = statementOfLength(RECORD_DECISION_PERSIST_MAX, "Choix limite");
    const rev = await projectRevision(world.pilotId, world.projectId);
    const result = await executePilotageCommand(world.pilotId, world.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: rev,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      operation: "RECORD_DECISION",
      statement,
    });
    expect(result.status).toBe("APPLIED");
    const rows = await decisionsOf(world.projectId);
    expect(rows[0]!.statement).toBe(statement);
    expect(rows[0]!.statement.length).toBe(2000);
  });

  it("refuses an explicit RECORD_DECISION of 2001 characters without creating a decision or bumping revision", async () => {
    const world = await seedOwnedProject(`r01-record-over-${Date.now()}`);
    const statement = statementOfLength(RECORD_DECISION_PERSIST_MAX + 1, "Choix trop long");
    const rev = await projectRevision(world.pilotId, world.projectId);
    const result = await executePilotageCommand(world.pilotId, world.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: rev,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      operation: "RECORD_DECISION",
      statement,
    });
    expect(result.status).toBe("REJECTED");
    expect(result.reason ?? "").toMatch(/sans le tronquer/);
    expect(await decisionsOf(world.projectId)).toHaveLength(0);
    expect(await projectRevision(world.pilotId, world.projectId)).toBe(rev);
  });

  it("revises a long decision and keeps the previous one if the revision is refused", async () => {
    const world = await seedOwnedProject(`r01-revise-${Date.now()}`);
    const original = statementOfLength(80, "Choix initial court");
    const rev0 = await projectRevision(world.pilotId, world.projectId);
    const created = await executePilotageCommand(world.pilotId, world.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: rev0,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      operation: "RECORD_DECISION",
      statement: original,
    });
    expect(created.status).toBe("APPLIED");
    const decisionId = created.decisionId!;

    const revised = statementOfLength(720, "Choix revise long");
    const rev1 = await projectRevision(world.pilotId, world.projectId);
    const revision = await executePilotageCommand(world.pilotId, world.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: rev1,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      operation: "REVISE_DECISION",
      decisionId,
      statement: revised,
    });
    expect(revision.status).toBe("APPLIED");
    const afterRevise = await decisionsOf(world.projectId);
    const applicable = afterRevise.filter((row) => row.state === "APPLICABLE");
    expect(applicable).toHaveLength(1);
    expect(applicable[0]!.statement).toBe(revised);

    const tooLong = statementOfLength(RECORD_DECISION_PERSIST_MAX + 1, "Revision trop longue");
    const rev2 = await projectRevision(world.pilotId, world.projectId);
    const refused = await executePilotageCommand(world.pilotId, world.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: rev2,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      operation: "REVISE_DECISION",
      decisionId: applicable[0]!.id,
      statement: tooLong,
    });
    expect(refused.status).toBe("REJECTED");
    expect(await projectRevision(world.pilotId, world.projectId)).toBe(rev2);
    const afterRefuse = await decisionsOf(world.projectId);
    expect(afterRefuse.filter((row) => row.state === "APPLICABLE")).toHaveLength(1);
    expect(afterRefuse.find((row) => row.state === "APPLICABLE")!.statement).toBe(revised);

    const atLimit = statementOfLength(RECORD_DECISION_PERSIST_MAX, "Revision limite");
    const rev3 = await projectRevision(world.pilotId, world.projectId);
    const maxRevise = await executePilotageCommand(world.pilotId, world.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: rev3,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      operation: "REVISE_DECISION",
      decisionId: applicable[0]!.id,
      statement: atLimit,
    });
    expect(maxRevise.status).toBe("APPLIED");
    const afterMax = (await decisionsOf(world.projectId)).filter((row) => row.state === "APPLICABLE");
    expect(afterMax).toHaveLength(1);
    expect(afterMax[0]!.statement).toBe(atLimit);
    expect(afterMax[0]!.statement.length).toBe(2000);
  });

  it("persists a conversational RECORD_DECISION longer than 500 characters and refuses 2001", async () => {
    const world = await seedOwnedProject(`r01-conv-${Date.now()}`);
    const statement = statementOfLength(610, "Choix conversationnel long");
    const msg = await seedQualifiedMessage(world, statement, recordQual(statement));
    const applied = await applyConversationalAuthority({
      pilotId: world.pilotId,
      projectId: world.projectId,
      userMessageId: msg.userMessageId,
      content: statement,
      clientTurnKey: msg.clientTurnKey,
      preQualified: {
        clarity: "CLEAR",
        operation: "RECORD_DECISION",
        statement,
        semanticIntentId: "i-record",
        semanticSchemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      },
    });
    expect(applied.humanDecisionCreated).toBe(true);
    const stored = (
      await db
        .select()
        .from(humanDecisions)
        .where(
          and(
            eq(humanDecisions.projectId, world.projectId),
            eq(humanDecisions.id, applied.decisionId!),
          ),
        )
    )[0];
    expect(stored?.statement).toBe(statement);

    const replay = await applyConversationalAuthority({
      pilotId: world.pilotId,
      projectId: world.projectId,
      userMessageId: msg.userMessageId,
      content: statement,
      clientTurnKey: msg.clientTurnKey,
      preQualified: {
        clarity: "CLEAR",
        operation: "RECORD_DECISION",
        statement,
        semanticIntentId: "i-record",
        semanticSchemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      },
    });
    expect(replay.decisionId).toBe(applied.decisionId);
    expect((await decisionsOf(world.projectId)).filter((row) => row.state === "APPLICABLE")).toHaveLength(1);
  });

  it("refuses a conversational RECORD_DECISION of 2001 characters without creating a decision", async () => {
    const world = await seedOwnedProject(`r01-conv-over-${Date.now()}`);
    const over = statementOfLength(RECORD_DECISION_PERSIST_MAX + 1, "Choix conversationnel trop long");
    const overMsg = await seedQualifiedMessage(world, over, recordQual(over));
    const refused = await applyConversationalAuthority({
      pilotId: world.pilotId,
      projectId: world.projectId,
      userMessageId: overMsg.userMessageId,
      content: over,
      clientTurnKey: overMsg.clientTurnKey,
      preQualified: {
        clarity: "CLEAR",
        operation: "RECORD_DECISION",
        statement: over,
        semanticIntentId: "i-record",
        semanticSchemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      },
    });
    expect(refused.humanDecisionCreated).toBe(false);
    expect(await decisionsOf(world.projectId)).toHaveLength(0);
  });

  it("keeps a short existing decision readable after reload of the projection", async () => {
    const world = await seedOwnedProject(`r01-short-${Date.now()}`);
    const statement = "Le site pilote reste a choisir ulterieurement.";
    const rev = await projectRevision(world.pilotId, world.projectId);
    const result = await executePilotageCommand(world.pilotId, world.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: rev,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      operation: "RECORD_DECISION",
      statement,
    });
    expect(result.status).toBe("APPLIED");
    const projection = await getPilotageProjection(world.pilotId, world.projectId);
    expect(projection.revision).toBe(rev + 1);
    const rows = await decisionsOf(world.projectId);
    expect(rows[0]!.statement).toBe(statement);
    expect(rows[0]!.pilotId).toBe(world.pilotId);
    expect(rows[0]!.projectId).toBe(world.projectId);
  });
});
