/**
 * The qualification shape persisted on Equipéo DEV-03C, without humanAct.
 * Synthetic objects. Not the Equipéo database and not a live Nora call.
 * Database: sfia_next_e2e only.
 */
import { and, eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import {
  humanDecisions,
  knowledgeDecisionExplanationRevisions,
  messages,
  pilots,
  preparations,
  projectCycles,
  trajectoryRevisions,
} from "@/db/schema";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import type { NoraGenerateInput, NoraGenerateResult } from "@/domains/conversation/nora-adapter";
import { postUserMessageAndNora } from "@/domains/conversation/service";
import {
  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
  validateNoraTurnQualification,
} from "@/domains/conversation/semantic-qualification";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { executePilotageCommand } from "@/domains/pilotage/service";
import { newId } from "@/lib/ids";

const SCHEMA = SEMANTIC_QUALIFICATION_SCHEMA_VERSION;

async function seedProject() {
  const pilotId = newId("pilot");
  await db.insert(pilots).values({
    id: pilotId,
    displayName: "Canonical intent",
    githubUserId: `gh-${pilotId}`,
  });
  const prep = await openOrCreatePreparation(pilotId);
  const name = `Canonical ${newId("nm").slice(-6)}`;
  await updatePreview(pilotId, prep.id, name, "Projet fictif");
  const row = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: row.creationRevision,
    projectName: name,
    previewSummary: "Projet fictif",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED" || !("projectId" in created)) throw new Error(created.status);
  return { pilotId, preparationId: prep.id, projectId: created.projectId };
}

function dev03cQualification(trajectoryId: string) {
  const validated = validateNoraTurnQualification({
    schemaVersion: SCHEMA,
    status: "QUALIFIED",
    goal: "Retenir la trajectoire proposée et commencer la conception fonctionnelle.",
    replyDraft: "Je retiens la trajectoire désignée et j'ouvre la conception fonctionnelle.",
    cognitiveWorkRelation: "CONTINUE",
    workDisposition: "COMPLETE",
    intents: [
      {
        id: "retain_equipeo_trajectory",
        capabilityId: "d5.pilotage_command",
        mode: "REQUEST_EFFECT",
        summary: "Retenir la trajectoire désignée.",
        parameters: {
          pilotageOperation: "RETAIN_TRAJECTORY",
          objectRef: trajectoryId,
          notes: "Trajectoire proposée, sans figer les cycles futurs.",
        },
        constraints: [],
        dependsOn: [],
        sourceEvidence: [],
      },
      {
        id: "open_functional_design_cycle",
        capabilityId: "d5.pilotage_command",
        mode: "REQUEST_EFFECT",
        summary: "Ouvrir le cycle de conception fonctionnelle.",
        parameters: {
          pilotageOperation: "OPEN_CYCLE",
          cycleType: "CONCEPTION_FONCTIONNELLE",
        },
        constraints: [],
        dependsOn: ["retain_equipeo_trajectory"],
        sourceEvidence: [],
      },
    ],
  });
  if (!validated.ok) throw new Error(validated.reason);
  expect(JSON.stringify(validated.value)).not.toContain("humanAct");
  return validated.value;
}

describe("canonical intent without humanAct (PG)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("/sfia_next_e2e")) {
      throw new Error("refusing tests outside sfia_next_e2e");
    }
    expect(process.env.DATABASE_URL).not.toMatch(/sfia_next_recette/);
    expect(process.env.DATABASE_URL).not.toMatch(/\/sfia_next_dev(?:\?|$)/);
  });

  it("retains the designated trajectory and opens only the requested cycle", async () => {
    const seeded = await seedProject();
    const proposed = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceKind: "COGNITIVE_PROPOSAL",
      sourceRef: newId("cog"),
      actInstanceId: newId("act"),
      operation: "PROPOSE_TRAJECTORY",
      orientation: "Jusqu'au bilan du pilote",
      forecastJson: [
        { order: 1, cycleType: "CONCEPTION_FONCTIONNELLE", rationale: "Premier travail", certainty: "QUALIFIED" },
        { order: 2, cycleType: "ARCHITECTURE_FONCTIONNELLE", rationale: "Plus tard", certainty: "ENVISIONED" },
      ],
    });
    expect(proposed.status).toBe("APPLIED");
    const designated = proposed.effects.find((effect) => effect.effectKind === "PROPOSE")?.targetRef;
    if (!designated) throw new Error("trajectoire absente");
    const newer = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: proposed.revision ?? 1,
      sourceKind: "COGNITIVE_PROPOSAL",
      sourceRef: newId("cog"),
      actInstanceId: newId("act"),
      operation: "PROPOSE_TRAJECTORY",
      orientation: "Proposition plus récente, non désignée",
      forecastJson: [
        { order: 1, cycleType: "DELIVERY", rationale: "Autre", certainty: "ENVISIONED" },
      ],
    });
    expect(newer.status).toBe("APPLIED");
    const newest = newer.effects.find((effect) => effect.effectKind === "PROPOSE")?.targetRef;
    const qualification = dev03cQualification(designated);
    const clientTurnKey = newId("ctk");
    const turn = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, "Je retiens cette trajectoire et je commence la conception fonctionnelle.", {
      clientTurnKey,
      generateReply: async (input: NoraGenerateInput): Promise<NoraGenerateResult> => {
        const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
        return {
          content: qualification.replyDraft,
          status: "COMPLETE",
          generationId: newId("gen"),
          mode: "deterministic-fixture",
          policy,
          modelRequested: policy.modelRequested,
          modelApplied: null,
          effortRequested: policy.effortRequested,
          effortApplied: null,
          attempts: [],
          toolCallsObserved: 0,
          d4CharsReturned: 0,
          observedToolSources: [],
          qualification,
        };
      },
    });
    expect(turn.status).toBe("COMPLETE");
    const effects = turn.pilotageEffects ?? [];
    expect(effects.some((effect) => effect.reasonCode === "HUMAN_ACT_REQUIRED")).toBe(false);
    const designatedRow = (
      await db.select().from(trajectoryRevisions).where(eq(trajectoryRevisions.id, designated))
    )[0]!;
    expect(designatedRow.status).toBe("SUPERSEDED");
    const retainedRows = await db
      .select()
      .from(trajectoryRevisions)
      .where(
        and(eq(trajectoryRevisions.projectId, seeded.projectId), eq(trajectoryRevisions.status, "RETAINED")),
      );
    expect(retainedRows).toHaveLength(1);
    expect(retainedRows[0]?.orientation).toBe("Jusqu'au bilan du pilote");
    expect(JSON.stringify(retainedRows[0]?.forecastJson)).toContain("Premier travail");
    expect(JSON.stringify(retainedRows[0]?.forecastJson)).not.toContain("Autre");
    if (newest) {
      const other = (
        await db.select().from(trajectoryRevisions).where(eq(trajectoryRevisions.id, newest))
      )[0]!;
      expect(other.status).toBe("SUPERSEDED");
    }
    const decisions = await db
      .select()
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, seeded.projectId));
    const retainDecision = decisions.find((row) => row.kind === "RETAIN_TRAJECTORY");
    expect(retainDecision?.objectRef).toBe(designated);
    expect(retainDecision?.sourceKind).toBe("USER_MESSAGE");
    expect(retainDecision?.sourceRef).toBe(turn.userMessageId);
    const anchor = JSON.parse(retainDecision?.humanExpressionAnchor ?? "{}") as { referentId?: string };
    expect(anchor.referentId).toBe(designated);
    const cycles = await db
      .select()
      .from(projectCycles)
      .where(eq(projectCycles.projectId, seeded.projectId));
    expect(cycles).toHaveLength(1);
    expect(cycles[0]?.cycleType).toBe("CONCEPTION_FONCTIONNELLE");
    expect(cycles[0]?.status).toBe("ACTIVE");
    expect(cycles[0]?.objective).toBe("CYCLE_OBJECTIVE_ABSENT");

    const replay = await postUserMessageAndNora(
      seeded.pilotId,
      seeded.preparationId,
      "Je retiens cette trajectoire et je commence la conception fonctionnelle.",
      { clientTurnKey },
    );
    expect(replay.status).toBe("COMPLETE");
    const cyclesAfter = await db
      .select()
      .from(projectCycles)
      .where(and(eq(projectCycles.projectId, seeded.projectId), eq(projectCycles.status, "ACTIVE")));
    expect(cyclesAfter).toHaveLength(1);
  });

  it("does not open the cycle when the designated retention is missing", async () => {
    const seeded = await seedProject();
    const proposed = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceKind: "COGNITIVE_PROPOSAL",
      sourceRef: newId("cog"),
      actInstanceId: newId("act"),
      operation: "PROPOSE_TRAJECTORY",
      orientation: "Proposition non désignée",
      forecastJson: [
        { order: 1, cycleType: "CONCEPTION_FONCTIONNELLE", rationale: "Étape", certainty: "QUALIFIED" },
      ],
    });
    expect(proposed.status).toBe("APPLIED");
    const qualification = dev03cQualification("trj_absent");
    const turn = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, "Je retiens une trajectoire qui n'existe pas.", {
      clientTurnKey: newId("ctk"),
      generateReply: async (input: NoraGenerateInput): Promise<NoraGenerateResult> => {
        const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
        return {
          content: qualification.replyDraft,
          status: "COMPLETE",
          generationId: newId("gen"),
          mode: "deterministic-fixture",
          policy,
          modelRequested: policy.modelRequested,
          modelApplied: null,
          effortRequested: policy.effortRequested,
          effortApplied: null,
          attempts: [],
          toolCallsObserved: 0,
          d4CharsReturned: 0,
          observedToolSources: [],
          qualification,
        };
      },
    });
    expect(turn.pilotageEffects?.some((effect) => effect.reasonCode === "HUMAN_ACT_REQUIRED")).toBe(false);
    const cycles = await db
      .select()
      .from(projectCycles)
      .where(eq(projectCycles.projectId, seeded.projectId));
    expect(cycles).toHaveLength(0);
    const retained = await db
      .select()
      .from(trajectoryRevisions)
      .where(and(eq(trajectoryRevisions.projectId, seeded.projectId), eq(trajectoryRevisions.status, "RETAINED")));
    expect(retained).toHaveLength(0);
  });

  it("keeps the decision when the editorial reading is present and stores it beside the act", async () => {
    const seeded = await seedProject();
    const proposed = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceKind: "COGNITIVE_PROPOSAL",
      sourceRef: newId("cog"),
      actInstanceId: newId("act"),
      operation: "PROPOSE_TRAJECTORY",
      orientation: "Jusqu'au bilan du pilote",
      forecastJson: [
        { order: 1, cycleType: "CONCEPTION_FONCTIONNELLE", rationale: "Premier travail", certainty: "QUALIFIED" },
      ],
    });
    const designated = proposed.effects.find((effect) => effect.effectKind === "PROPOSE")?.targetRef;
    if (!designated) throw new Error("trajectoire absente");
    const validated = validateNoraTurnQualification({
      schemaVersion: SCHEMA,
      status: "QUALIFIED",
      goal: "Retenir et ouvrir",
      replyDraft: "Je retiens la trajectoire et j'ouvre la conception.",
      intents: [
        {
          id: "retain_extended_trajectory",
          capabilityId: "d5.pilotage_command",
          mode: "REQUEST_EFFECT",
          summary: "Retenir la trajectoire désignée.",
          parameters: {
            pilotageOperation: "RETAIN_TRAJECTORY",
            objectRef: designated,
            decisionPresentation: {
              title: "Validation de la trajectoire jusqu'au bilan du pilote",
              summary: "La trajectoire couvre le MVP et reste adaptable.",
              expressedMotivation:
                "Le Pilote veut une visibilité jusqu'à la mise en service et au bilan, tout en gardant les travaux adaptables.",
            },
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
        {
          id: "open_functional_design",
          capabilityId: "d5.pilotage_command",
          mode: "REQUEST_EFFECT",
          summary: "Ouvrir maintenant le cycle de conception fonctionnelle.",
          parameters: {
            pilotageOperation: "OPEN_CYCLE",
            cycleType: "CONCEPTION_FONCTIONNELLE",
            cycleObjective:
              "Définir les parcours, les règles et les critères de réussite du premier incrément.",
            decisionPresentation: {
              title: "Ouverture du cycle de conception fonctionnelle",
              summary: "Les travaux de conception commencent maintenant.",
              contextualAnalysis: "Le cycle ouvert est le premier de la trajectoire retenue.",
            },
          },
          constraints: [],
          dependsOn: ["retain_extended_trajectory"],
          sourceEvidence: [],
        },
      ],
    });
    if (!validated.ok) throw new Error(validated.reason);
    const turn = await postUserMessageAndNora(
      seeded.pilotId,
      seeded.preparationId,
      "Je retiens cette trajectoire, car je veux une visibilité jusqu'à la mise en service et au bilan, tout en gardant les travaux adaptables. Je commence la conception.",
      {
        clientTurnKey: newId("ctk"),
        generateReply: async (input: NoraGenerateInput): Promise<NoraGenerateResult> => {
          const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
          return {
            content: validated.value.replyDraft,
            status: "COMPLETE",
            generationId: newId("gen"),
            mode: "deterministic-fixture",
            policy,
            modelRequested: policy.modelRequested,
            modelApplied: null,
            effortRequested: policy.effortRequested,
            effortApplied: null,
            attempts: [],
            toolCallsObserved: 0,
            d4CharsReturned: 0,
            observedToolSources: [],
            qualification: validated.value,
          };
        },
      },
    );
    expect(turn.status).toBe("COMPLETE");
    const decisions = await db
      .select()
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, seeded.projectId));
    expect(decisions.map((row) => row.kind).sort()).toEqual(["OPEN_CYCLE", "RETAIN_TRAJECTORY"]);
    const retain = decisions.find((row) => row.kind === "RETAIN_TRAJECTORY")!;
    expect(retain.statement).not.toBe("Validation de la trajectoire jusqu'au bilan du pilote");
    const explanations = await db
      .select()
      .from(knowledgeDecisionExplanationRevisions)
      .where(eq(knowledgeDecisionExplanationRevisions.decisionId, retain.id));
    expect(explanations).toHaveLength(1);
    expect(explanations[0]?.explanationMarkdown).toContain("Motivation exprimée par le Pilote");
    expect(explanations[0]?.explanationMarkdown).toContain("visibilité jusqu'à la mise en service");
    const cycle = (
      await db.select().from(projectCycles).where(eq(projectCycles.projectId, seeded.projectId))
    )[0]!;
    expect(cycle.objective).toBe(
      "Définir les parcours, les règles et les critères de réussite du premier incrément.",
    );
    const opened = decisions.find((row) => row.kind === "OPEN_CYCLE")!;
    expect(opened.statement).toBe("Ouverture du cycle de conception fonctionnelle.");
    expect(opened.statement).not.toBe(cycle.objective);
  });

  it("keeps a retention when Nora produces no editorial presentation", async () => {
    const seeded = await seedProject();
    const proposed = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceKind: "COGNITIVE_PROPOSAL",
      sourceRef: newId("cog"),
      actInstanceId: newId("act"),
      operation: "PROPOSE_TRAJECTORY",
      orientation: "Livraison progressive du MVP, de la conception à la mise en service.",
      forecastJson: [
        { order: 1, cycleType: "CONCEPTION_FONCTIONNELLE", rationale: "Règles", certainty: "QUALIFIED" },
      ],
    });
    const designated = proposed.effects.find((effect) => effect.effectKind === "PROPOSE")?.targetRef;
    if (!designated) throw new Error("trajectoire absente");
    const validated = validateNoraTurnQualification({
      schemaVersion: SCHEMA,
      status: "QUALIFIED",
      goal: "Retenir",
      replyDraft: "Je retiens la trajectoire.",
      intents: [
        {
          id: "retain_without_editorial",
          capabilityId: "d5.pilotage_command",
          mode: "REQUEST_EFFECT",
          summary: "Retenir la trajectoire désignée.",
          parameters: { pilotageOperation: "RETAIN_TRAJECTORY", objectRef: designated },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
    });
    if (!validated.ok) throw new Error(validated.reason);
    const turn = await postUserMessageAndNora(
      seeded.pilotId,
      seeded.preparationId,
      "Je retiens cette trajectoire en huit étapes, parce qu'elle sécurise les règles métier.",
      {
        clientTurnKey: newId("ctk"),
        generateReply: async (input: NoraGenerateInput): Promise<NoraGenerateResult> => {
          const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
          return {
            content: validated.value.replyDraft,
            status: "COMPLETE",
            generationId: newId("gen"),
            mode: "deterministic-fixture",
            policy,
            modelRequested: policy.modelRequested,
            modelApplied: null,
            effortRequested: policy.effortRequested,
            effortApplied: null,
            attempts: [],
            toolCallsObserved: 0,
            d4CharsReturned: 0,
            observedToolSources: [],
            qualification: validated.value,
          };
        },
      },
    );
    expect(turn.status).toBe("COMPLETE");
    const assistant = turn.assistantMessageId
      ? (
          await db.select().from(messages).where(eq(messages.id, turn.assistantMessageId))
        )[0]
      : undefined;
    expect(assistant?.content ?? "").toMatch(/n'a pas pu être établie/);
    const decision = (
      await db.select().from(humanDecisions).where(eq(humanDecisions.projectId, seeded.projectId))
    ).find((row) => row.kind === "RETAIN_TRAJECTORY");
    expect(decision).toBeTruthy();
    const explanations = await db
      .select()
      .from(knowledgeDecisionExplanationRevisions)
      .where(eq(knowledgeDecisionExplanationRevisions.decisionId, decision!.id));
    expect(explanations).toHaveLength(0);
    const retained = (
      await db
        .select()
        .from(trajectoryRevisions)
        .where(and(eq(trajectoryRevisions.projectId, seeded.projectId), eq(trajectoryRevisions.status, "RETAINED")))
    )[0];
    expect(retained?.orientation).toBe(
      "Livraison progressive du MVP, de la conception à la mise en service.",
    );
  });

  it("stores Nora's trajectory orientation and not the request summary", async () => {
    const seeded = await seedProject();
    const summary = "Actualiser la proposition de trajectoire de Procura.";
    const orientation = "Livraison progressive du MVP, de la conception fonctionnelle à la mise en service.";
    const validated = validateNoraTurnQualification({
      schemaVersion: SCHEMA,
      status: "QUALIFIED",
      goal: "Actualiser",
      replyDraft: "Je mets la trajectoire à jour.",
      intents: [
        {
          id: "propose_orientation",
          capabilityId: "d5.pilotage_command",
          mode: "REQUEST_EFFECT",
          summary,
          parameters: {
            pilotageOperation: "PROPOSE_TRAJECTORY",
            trajectoryOrientation: orientation,
            forecastSteps: [
              { order: 1, cycleType: "CONCEPTION_FONCTIONNELLE", rationale: "Règles", certainty: "QUALIFIED" },
              { order: 2, cycleType: "UX_UI", rationale: "Parcours", certainty: "ENVISIONED" },
            ],
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
    });
    if (!validated.ok) throw new Error(validated.reason);
    const clientTurnKey = newId("ctk");
    const turn = await postUserMessageAndNora(
      seeded.pilotId,
      seeded.preparationId,
      "Actualise la trajectoire pour qu'elle aille jusqu'au MVP.",
      {
        clientTurnKey,
        generateReply: async (input: NoraGenerateInput): Promise<NoraGenerateResult> => {
          const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
          return {
            content: validated.value.replyDraft,
            status: "COMPLETE",
            generationId: newId("gen"),
            mode: "deterministic-fixture",
            policy,
            modelRequested: policy.modelRequested,
            modelApplied: null,
            effortRequested: policy.effortRequested,
            effortApplied: null,
            attempts: [],
            toolCallsObserved: 0,
            d4CharsReturned: 0,
            observedToolSources: [],
            qualification: validated.value,
          };
        },
      },
    );
    expect(turn.status).toBe("COMPLETE");
    const decisions = await db
      .select()
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, seeded.projectId));
    expect(decisions).toHaveLength(0);
    const proposed = (
      await db
        .select()
        .from(trajectoryRevisions)
        .where(and(eq(trajectoryRevisions.projectId, seeded.projectId), eq(trajectoryRevisions.status, "PROPOSED")))
    )[0];
    expect(proposed?.orientation).toBe(orientation);
    expect(proposed?.orientation).not.toBe(summary);
    expect(JSON.stringify(proposed?.forecastJson)).toContain("UX_UI");

    const replay = await postUserMessageAndNora(
      seeded.pilotId,
      seeded.preparationId,
      "Actualise la trajectoire pour qu'elle aille jusqu'au MVP.",
      {
        clientTurnKey,
        generateReply: async (input: NoraGenerateInput): Promise<NoraGenerateResult> => {
          const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
          return {
            content: validated.value.replyDraft,
            status: "COMPLETE",
            generationId: newId("gen"),
            mode: "deterministic-fixture",
            policy,
            modelRequested: policy.modelRequested,
            modelApplied: null,
            effortRequested: policy.effortRequested,
            effortApplied: null,
            attempts: [],
            toolCallsObserved: 0,
            d4CharsReturned: 0,
            observedToolSources: [],
            qualification: validated.value,
          };
        },
      },
    );
    expect(replay.status).toBe("COMPLETE");
    const rows = await db
      .select()
      .from(trajectoryRevisions)
      .where(eq(trajectoryRevisions.projectId, seeded.projectId));
    expect(rows.filter((row) => row.status === "PROPOSED")).toHaveLength(1);
    expect(rows[0]?.orientation).toBe(orientation);
  });

  it("refuses a new proposal that has no durable orientation and does not copy the summary", async () => {
    const seeded = await seedProject();
    const summary = "Actualiser la proposition de trajectoire.";
    const validated = validateNoraTurnQualification({
      schemaVersion: SCHEMA,
      status: "QUALIFIED",
      goal: "Actualiser",
      replyDraft: "Je ne peux pas enregistrer sans orientation.",
      intents: [
        {
          id: "propose_without_orientation",
          capabilityId: "d5.pilotage_command",
          mode: "REQUEST_EFFECT",
          summary,
          parameters: {
            pilotageOperation: "PROPOSE_TRAJECTORY",
            forecastSteps: [
              { order: 1, cycleType: "CONCEPTION_FONCTIONNELLE", rationale: "Règles", certainty: "QUALIFIED" },
            ],
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
    });
    if (!validated.ok) throw new Error(validated.reason);
    expect(validated.value.intents[0]?.parameters.trajectoryOrientation).toBeUndefined();
    const turn = await postUserMessageAndNora(
      seeded.pilotId,
      seeded.preparationId,
      "Actualise la trajectoire.",
      {
        clientTurnKey: newId("ctk"),
        generateReply: async (input: NoraGenerateInput): Promise<NoraGenerateResult> => {
          const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
          return {
            content: validated.value.replyDraft,
            status: "COMPLETE",
            generationId: newId("gen"),
            mode: "deterministic-fixture",
            policy,
            modelRequested: policy.modelRequested,
            modelApplied: null,
            effortRequested: policy.effortRequested,
            effortApplied: null,
            attempts: [],
            toolCallsObserved: 0,
            d4CharsReturned: 0,
            observedToolSources: [],
            qualification: validated.value,
          };
        },
      },
    );
    expect(turn.status).toBe("COMPLETE");
    const rows = await db
      .select()
      .from(trajectoryRevisions)
      .where(eq(trajectoryRevisions.projectId, seeded.projectId));
    expect(rows.some((row) => row.orientation === summary)).toBe(false);
    expect(rows.filter((row) => row.status === "PROPOSED")).toHaveLength(0);
  });
});
