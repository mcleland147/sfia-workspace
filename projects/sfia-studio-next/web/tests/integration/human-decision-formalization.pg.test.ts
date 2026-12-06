/**
 * RECORD_DECISION without an active cycle, distinct acts, and transition non-regression.
 * Mutative target is sfia_next_e2e via vitest-pg-target. Never RECETTE.
 */
import { config } from "dotenv";
config({ path: ".env.local" });

import { eq } from "drizzle-orm";
import { describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { humanDecisions, pilots, preparations, projectCycles } from "@/db/schema";
import { SEMANTIC_QUALIFICATION_SCHEMA_VERSION } from "@/domains/conversation/semantic-qualification";
import { reserveTurnCommand, stashTurnQualification } from "@/domains/conversation/turn-command";
import { createProjectCommand } from "@/domains/preparation/create-project";
import {
  getPreparationContext,
  openOrCreatePreparation,
  updatePreview,
} from "@/domains/preparation/service";
import { executePilotageCommand, getPilotageProjection } from "@/domains/pilotage/service";
import { newId } from "@/lib/ids";

async function seedProject(name: string) {
  const pilotId = newId("pilot");
  await db.insert(pilots).values({
    id: pilotId,
    displayName: name,
    githubUserId: `gh-${pilotId}`,
  });
  const prep = await openOrCreatePreparation(pilotId);
  await updatePreview(pilotId, prep.id, name, "Décision hors cycle");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0];
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: refreshed.creationRevision,
    projectName: name,
    previewSummary: "Décision hors cycle",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED" && created.status !== "ALREADY_CREATED") {
    throw new Error(created.status);
  }
  return { pilotId, projectId: created.projectId };
}

describe("RECORD_DECISION formalization (PG)", () => {
  it("records distinct project decisions without a cycle and replays one act", async () => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) {
      throw new Error("refusing decision tests outside sfia_next_e2e");
    }
    const { pilotId, projectId } = await seedProject(`d6-${Date.now()}`);
    let revision = (await getPilotageProjection(pilotId, projectId)).revision;
    const firstKey = newId("ck");
    const firstSource = newId("ui");
    const first = await executePilotageCommand(pilotId, projectId, {
      clientCommandKey: firstKey,
      expectedRevision: revision,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: firstSource,
      operation: "RECORD_DECISION",
      statement: "Tout achat informatique requiert une validation DSI, quel que soit le montant.",
      objectRef: "validation-dsi",
    });
    expect(first.status).toBe("APPLIED");
    const replay = await executePilotageCommand(pilotId, projectId, {
      clientCommandKey: firstKey,
      expectedRevision: revision,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: firstSource,
      operation: "RECORD_DECISION",
      statement: "Tout achat informatique requiert une validation DSI, quel que soit le montant.",
      objectRef: "validation-dsi",
    });
    expect(replay.status).toBe("ALREADY_APPLIED");
    revision = first.revision ?? revision + 1;
    const second = await executePilotageCommand(pilotId, projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: revision,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      operation: "RECORD_DECISION",
      statement: "Un demandeur ne peut pas approuver sa propre demande.",
      objectRef: "auto-approbation",
    });
    expect(second.status).toBe("APPLIED");
    expect(second.decisionId).not.toBe(first.decisionId);
    const refused = await executePilotageCommand(pilotId, projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: second.revision ?? revision + 1,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      operation: "RECORD_DECISION",
      statement: " ",
    });
    expect(refused.status).toBe("REJECTED");
    const rows = await db
      .select()
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, projectId));
    expect(rows).toHaveLength(2);
    expect(rows.every((row) => row.state === "APPLICABLE" && row.kind === "RECORD_DECISION")).toBe(
      true,
    );
    const cycles = await db
      .select()
      .from(projectCycles)
      .where(eq(projectCycles.projectId, projectId));
    expect(cycles).toHaveLength(0);
  });

  it("still applies a cycle transition and records its decision", async () => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) {
      throw new Error("refusing decision tests outside sfia_next_e2e");
    }
    const { pilotId, projectId } = await seedProject(`d5-${Date.now()}`);
    let revision = (await getPilotageProjection(pilotId, projectId)).revision;
    const opened = await executePilotageCommand(pilotId, projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: revision,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      operation: "OPEN_CYCLE",
      cycleType: "CADRAGE",
    });
    expect(opened.status).toBe("APPLIED");
    revision = opened.revision ?? revision + 1;
    const moved = await executePilotageCommand(pilotId, projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: revision,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      operation: "TRANSITION_CYCLE",
      cycleType: "CADRAGE",
      toCycleType: "CONCEPTION_FONCTIONNELLE",
      statement: "Le Pilote demande explicitement de passer à la conception fonctionnelle.",
    });
    expect(moved.status).toBe("APPLIED");
    const cycles = await db
      .select()
      .from(projectCycles)
      .where(eq(projectCycles.projectId, projectId));
    expect(cycles.find((row) => row.cycleType === "CADRAGE")?.status).toBe("CLOSED");
    expect(cycles.find((row) => row.cycleType === "CONCEPTION_FONCTIONNELLE")?.status).toBe(
      "ACTIVE",
    );
    const decisions = await db
      .select()
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, projectId));
    expect(decisions.some((row) => row.kind === "TRANSITION_CYCLE" && row.state === "APPLICABLE")).toBe(
      true,
    );
  });

  it("records two decisions from one durable human message without a cycle", async () => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) {
      throw new Error("refusing decision tests outside sfia_next_e2e");
    }
    const { pilotId, projectId } = await seedProject(`d6-msg-${Date.now()}`);
    const ctx = await getPreparationContext(pilotId, (
      await db.select().from(preparations).where(eq(preparations.ownerPilotId, pilotId))
    )[0]!.id);
    if (!ctx.conversation?.id) throw new Error("conversation missing");
    const content =
      "Je retiens une validation DSI pour tout achat informatique, et l'interdiction d'approuver sa propre demande.";
    const reserved = await reserveTurnCommand({
      conversationId: ctx.conversation.id,
      ownerPilotId: pilotId,
      clientTurnKey: `d6-${newId("ctk")}`,
      content,
    });
    if (reserved.kind !== "fresh" || !reserved.userMessageId) {
      throw new Error(`turn ${reserved.kind}`);
    }
    const stashed = await stashTurnQualification({
      commandId: reserved.commandId,
      ownerToken: reserved.ownerToken,
      qualificationJson: JSON.stringify({
        schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
        status: "QUALIFIED",
        goal: "deux arbitrages",
        replyDraft: "Je retiens les deux règles.",
        clarifications: [],
        intents: [
          {
            id: "dsi",
            capabilityId: "d6.human_decision",
            mode: "REQUEST_EFFECT",
            summary: "validation DSI",
            parameters: {
              pilotageOperation: "RECORD_DECISION",
              statement: "Tout achat informatique requiert une validation DSI, quel que soit le montant.",
              humanAct: {
                posture: "ESTABLISHED",
                fragments: [{ text: "Je retiens une validation DSI pour tout achat informatique" }],
              },
            },
            constraints: [],
            dependsOn: [],
            sourceEvidence: [],
          },
          {
            id: "auto",
            capabilityId: "d6.human_decision",
            mode: "REQUEST_EFFECT",
            summary: "auto-approbation",
            parameters: {
              pilotageOperation: "RECORD_DECISION",
              statement: "Un demandeur ne peut pas approuver sa propre demande.",
              humanAct: {
                posture: "ESTABLISHED",
                fragments: [{ text: "l'interdiction d'approuver sa propre demande" }],
              },
            },
            constraints: [],
            dependsOn: [],
            sourceEvidence: [],
          },
        ],
      }),
    });
    expect(stashed.applied).toBe(true);
    let revision = (await getPilotageProjection(pilotId, projectId)).revision;
    const first = await executePilotageCommand(pilotId, projectId, {
      clientCommandKey: `conv:${reserved.clientTurnKey}:dsi`,
      expectedRevision: revision,
      sourceKind: "USER_MESSAGE",
      sourceRef: reserved.userMessageId,
      utterance: content,
      operation: "RECORD_DECISION",
      semanticIntentId: "dsi",
      semanticSchemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
    });
    expect(first.status).toBe("APPLIED");
    const replay = await executePilotageCommand(pilotId, projectId, {
      clientCommandKey: `conv:${reserved.clientTurnKey}:dsi`,
      expectedRevision: revision,
      sourceKind: "USER_MESSAGE",
      sourceRef: reserved.userMessageId,
      utterance: content,
      operation: "RECORD_DECISION",
      semanticIntentId: "dsi",
      semanticSchemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
    });
    expect(replay.status).toBe("ALREADY_APPLIED");
    revision = first.revision ?? revision + 1;
    const second = await executePilotageCommand(pilotId, projectId, {
      clientCommandKey: `conv:${reserved.clientTurnKey}:auto`,
      expectedRevision: revision,
      sourceKind: "USER_MESSAGE",
      sourceRef: reserved.userMessageId,
      utterance: content,
      operation: "RECORD_DECISION",
      semanticIntentId: "auto",
      semanticSchemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
    });
    expect(second.status).toBe("APPLIED");
    const rows = await db.select().from(humanDecisions).where(eq(humanDecisions.projectId, projectId));
    expect(rows).toHaveLength(2);
    expect(new Set(rows.map((row) => row.sourceRef))).toEqual(new Set([reserved.userMessageId]));
    expect(rows.map((row) => row.statement).sort()).toEqual([
      "Tout achat informatique requiert une validation DSI, quel que soit le montant.",
      "Un demandeur ne peut pas approuver sa propre demande.",
    ]);
    const cycles = await db.select().from(projectCycles).where(eq(projectCycles.projectId, projectId));
    expect(cycles).toHaveLength(0);
  });
});
