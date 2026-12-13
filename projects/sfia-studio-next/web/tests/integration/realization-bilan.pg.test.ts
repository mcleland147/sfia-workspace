/**
 * Canonical bilan persistence on the isolated test database.
 * Not RECETTE and not a live Nora call.
 */
import { eq } from "drizzle-orm";
import { afterEach, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import {
  conversationTurnCommands,
  conversations,
  effectAttempts,
  pilots,
  preparations,
  realizationInterventions,
  realizationQualifications,
  technicalContracts,
} from "@/db/schema";
import { attachValidatedRealizationAnalysis } from "@/domains/proofs/realization-analysis";
import {
  commitStudioRequalification,
  observationFingerprint,
} from "@/domains/proofs/studio-qualification";
import {
  interpretD8Row,
  projectBilanSurfaces,
  readRealizationBilan,
  writeRealizationBilan,
} from "@/domains/proofs/realization-bilan";
import { postUserMessageAndNora } from "@/domains/conversation/service";
import { registerScriptedRealizationBilan, clearScriptedRealizationBilans, readRealizationBilanPage } from "@/domains/conversation/realization-bilan-tool";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { turnRaceHooks, type TurnOwnershipFence } from "@/domains/conversation/turn-command";
import { newId } from "@/lib/ids";

async function seed(status: "COMPLETED" | "PREPARED" | "FAILED" = "COMPLETED") {
  const pilotId = newId("pilot");
  await db.insert(pilots).values({ id: pilotId, displayName: "Bilan", githubUserId: `gh-${pilotId}` });
  const prep = await openOrCreatePreparation(pilotId);
  const name = `Bilan ${newId("nm").slice(-6)}`;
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
  const contractId = newId("tctr");
  const interventionId = newId("rint");
  const fingerprint = "c".repeat(64);
  await db.insert(realizationInterventions).values({
    id: interventionId,
    projectId: created.projectId,
    ownerPilotId: pilotId,
    title: "Bilan",
    objective: "test",
  });
  await db.insert(technicalContracts).values({
    id: contractId,
    projectId: created.projectId,
    pilotId,
    interventionId,
    contractKey: `ck-${contractId.slice(-6)}`,
    version: 1,
    fingerprint,
    status: "READY",
    instructionText: "Instruction de test.",
  });
  const attemptId = newId("efx");
  await db.insert(effectAttempts).values({
    id: attemptId,
    pilotId,
    projectId: created.projectId,
    kind: "CURSOR_EXECUTION",
    status,
    correlationKey: newId("ck"),
    fingerprint: "f".repeat(16),
    planJson: JSON.stringify({
      kind: "CURSOR_EXECUTION",
      effectProviderMode: "SCRIPTED",
      contractId,
      contractVersion: 1,
      contractFingerprint: fingerprint,
    }),
    resultJson: "{}",
  });
  const conversationId = newId("conv");
  await db.insert(conversations).values({
    id: conversationId,
    preparationId: prep.id,
    projectId: created.projectId,
    ownerPilotId: pilotId,
  });
  return { pilotId, projectId: created.projectId, attemptId, contractId, conversationId, preparationId: prep.id };
}

async function fenceFor(world: { pilotId: string; conversationId: string }): Promise<TurnOwnershipFence> {
  const commandId = newId("turn");
  const ownerToken = newId("own");
  await db.insert(conversationTurnCommands).values({
    id: commandId,
    conversationId: world.conversationId,
    ownerPilotId: world.pilotId,
    clientTurnKey: commandId,
    requestFingerprint: commandId,
    operationId: newId("op"),
    status: "RUNNING",
    ownerToken,
  });
  return { commandId, ownerToken };
}

const body = {
  synthesis: "Synthèse courte.",
  analysis: "Analyse détaillée.",
  gaps: "Une réserve.",
  impact: "Impact limité.",
  recommendation: "Poursuivre.",
};

afterEach(() => {
  turnRaceHooks.beforeBilanFence = undefined;
  clearScriptedRealizationBilans();
  delete process.env.STUDIO_NORA_SIMULATED_PROVIDER;
});

describe("canonical realization bilan", () => {
  it("records once, complements without a duplicate after rectification, and keeps the previous text", async () => {
    const world = await seed();
    const fence = await fenceFor(world);
    const created = await writeRealizationBilan({ ...world, write: { operation: "create", ...body }, turnFence: fence, operationAnchor: fence.commandId });
    expect(created.result).toBe("created");
    if (created.result !== "created") return;
    expect(created.bilan.contractId).toBe(world.contractId);
    expect(created.bilan.contractVersion).toBe(1);
    const view = interpretD8Row((await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, world.attemptId)))[0]);
    expect(view.studioJudgment).toBeNull();
    expect(view.analysisMarkdown).toBeNull();
    const replay = await writeRealizationBilan({ ...world, write: { operation: "create", ...body }, turnFence: fence, operationAnchor: fence.commandId });
    expect(replay.result).toBe("already_recorded");
    const complement = await writeRealizationBilan({
      ...world,
      write: { operation: "complement", title: "Précision", content: "Un fait utile." },
      turnFence: fence,
      operationAnchor: fence.commandId,
    });
    expect(complement.result).toBe("complemented");
    const readBefore = await readRealizationBilan(world);
    expect(readBefore.found && !readBefore.restricted).toBe(true);
    if (!readBefore.found || readBefore.restricted) return;
    const rectified = await writeRealizationBilan({
      ...world,
      write: { operation: "rectify", ...body, recommendation: "Corriger la recommandation.", expectedStateFingerprint: readBefore.bilan.stateFingerprint },
      turnFence: fence,
      operationAnchor: fence.commandId,
    });
    expect(rectified.result).toBe("rectified");
    if (rectified.result !== "rectified") return;
    expect(rectified.bilan.rectifications[0]?.previous.recommendation).toBe("Poursuivre.");
    const again = await writeRealizationBilan({
      ...world,
      write: { operation: "complement", title: "Précision", content: "Un fait utile." },
      turnFence: fence,
      operationAnchor: fence.commandId,
    });
    expect(again.result).toBe("already_recorded");
    const stale = await writeRealizationBilan({
      ...world,
      write: { operation: "rectify", ...body, recommendation: "Autre.", expectedStateFingerprint: readBefore.bilan.stateFingerprint },
      turnFence: await fenceFor(world),
      operationAnchor: newId("turn"),
    });
    expect(stale.result).toBe("conflict");
    const surfaces = projectBilanSurfaces({ bilan: rectified.bilan });
    expect(surfaces.analysis.recommendation).toBe("Corriger la recommandation.");
    expect(surfaces.deliverables.state).toBe("unknown");
    expect(surfaces.sources.consulted.state).toBe("unknown");
    expect(surfaces.analysis.complements).toHaveLength(1);
  });

  it("keeps a historical indeterminate judgment distinct from a bilan holder", async () => {
    const world = await seed();
    await db.insert(realizationQualifications).values({
      id: newId("rqual"),
      attemptId: world.attemptId,
      projectId: world.projectId,
      pilotId: world.pilotId,
      status: "RECORDED",
      verdict: "INDETERMINATE",
      noraAnalysisMarkdown: "Avis historique indéterminé.",
      limitsJson: "[]",
      historyJson: "[]",
      rubricsJson: "{}",
    });
    const created = await writeRealizationBilan({
      ...world,
      write: { operation: "create", ...body },
      turnFence: await fenceFor(world),
    });
    expect(created.result).toBe("created");
    const row = (await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, world.attemptId)))[0]!;
    expect(row.verdict).toBe("INDETERMINATE");
    expect(row.historyJson).toContain("Avis historique indéterminé.");
    const view = interpretD8Row(row);
    expect(view.studioJudgment?.verdict).toBe("INDETERMINATE");
    expect(view.canonicalBilan?.synthesis).toBe(body.synthesis);
    const read = await readRealizationBilan(world);
    expect(read.found && !read.restricted && read.studioVerdict).toBe("INDETERMINATE");
  });

  it("refuses a prepared attempt and a lost turn", async () => {
    const prepared = await seed("PREPARED");
    const refused = await writeRealizationBilan({
      ...prepared,
      write: { operation: "create", ...body },
      turnFence: await fenceFor(prepared),
    });
    expect(refused.result).toBe("refused");
    if (refused.result === "refused") expect(refused.reason).toBe("NOT_A_REALIZATION");
    const world = await seed("FAILED");
    const fence = await fenceFor(world);
    turnRaceHooks.beforeBilanFence = async () => {
      await db.update(conversationTurnCommands).set({ ownerToken: "lost" }).where(eq(conversationTurnCommands.id, fence.commandId));
    };
    const lost = await writeRealizationBilan({
      ...world,
      write: { operation: "create", ...body },
      turnFence: { ...fence, beforeFenceCheck: async () => { await turnRaceHooks.beforeBilanFence?.(); } },
    });
    expect(lost.result).toBe("not_written");
  });

  it("lets one of two concurrent creates win and reports a conflict for the other", async () => {
    const world = await seed();
    const first = await fenceFor(world);
    const second = await fenceFor(world);
    let entered = 0;
    let release: () => void = () => {};
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    turnRaceHooks.beforeBilanFence = async () => {
      entered += 1;
      if (entered >= 2) release();
      await gate;
    };
    const hooked = (fence: TurnOwnershipFence): TurnOwnershipFence => ({
      ...fence,
      beforeFenceCheck: async () => { await turnRaceHooks.beforeBilanFence?.(); },
    });
    const [left, right] = await Promise.all([
      writeRealizationBilan({ ...world, write: { operation: "create", ...body }, turnFence: hooked(first), operationAnchor: first.commandId }),
      writeRealizationBilan({
        ...world,
        write: { operation: "create", ...body, recommendation: "Autre recommandation concurrente." },
        turnFence: hooked(second),
        operationAnchor: second.commandId,
      }),
    ]);
    const results = [left.result, right.result].sort();
    expect(results).toEqual(["conflict", "created"]);
    const stored = await readRealizationBilan(world);
    expect(stored.found && !stored.restricted).toBe(true);
  });

  it("refuses to replace the canonical bilan with an attached analysis or a requalification", async () => {
    const world = await seed();
    const created = await writeRealizationBilan({
      ...world,
      write: { operation: "create", ...body },
      turnFence: await fenceFor(world),
    });
    expect(created.result).toBe("created");
    const row = (await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, world.attemptId)))[0]!;
    const attached = await attachValidatedRealizationAnalysis({
      qualificationId: row.id,
      observedUpdatedAt: row.updatedAt.toISOString(),
      snapshotRef: "snap-test",
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId: world.attemptId,
      analysis: {
        snapshotRef: "snap-test",
        qualificationId: row.id,
        attemptId: world.attemptId,
        provenance: "NORA_COGNITIVE",
      } as never,
    });
    expect(attached).toMatchObject({ attached: false, reason: "BILAN_CANONICAL_PROTECTED" });
    await commitStudioRequalification({
      qualificationId: row.id,
      observedUpdatedAt: row.updatedAt.toISOString(),
      inputFingerprint: observationFingerprint({ handoffIntegrityHash: null, observations: null }),
      reason: "preuve nouvelle",
      proofKind: "held_production",
      proofRef: "note",
      result: {
        rubrics: [],
        verdict: "PARTIAL",
        limits: ["REQUALIFY_TEST"],
        criteria: [],
        testsPass: false,
        conformityProven: false,
        morrisAcceptance: false,
        adopted: false,
      },
      handoffId: null,
      handoffIntegrityHash: null,
      snapshotRef: "snap-requalify",
      now: new Date(),
    });
    const after = (await db.select().from(realizationQualifications).where(eq(realizationQualifications.id, row.id)))[0]!;
    expect(after.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n")).toBe(true);
    expect(after.verdict).toBe("PARTIAL");
    expect(after.limitsJson.includes("STUDIO_JUDGMENT:ABSENT")).toBe(false);
    expect(after.limitsJson.includes("BILAN_CANONICAL_NO_STUDIO_VERDICT")).toBe(true);
    const view = interpretD8Row(after);
    expect(view.studioJudgment?.verdict).toBe("PARTIAL");
    expect(view.canonicalBilan?.synthesis).toBe(body.synthesis);
  });

  it("withholds the bilan text when the repository is no longer authorized", async () => {
    const world = await seed();
    const created = await writeRealizationBilan({
      ...world,
      write: { operation: "create", ...body },
      turnFence: await fenceFor(world),
    });
    expect(created.result).toBe("created");
    await db.update(effectAttempts).set({
      planJson: JSON.stringify({
        kind: "CURSOR_EXECUTION",
        effectProviderMode: "LIVE",
        contractId: world.contractId,
        contractVersion: 1,
        contractFingerprint: "c".repeat(64),
        gitScope: { repositoryFullName: "example/not-linked", required: true },
      }),
    }).where(eq(effectAttempts.id, world.attemptId));
    const read = await readRealizationBilan(world);
    expect(read.found).toBe(true);
    if (!read.found) return;
    expect(read.restricted).toBe(true);
    expect("bilan" in read).toBe(false);
  });

  it("pages a long analysis and records the bilan from a scripted conversation turn", async () => {
    const world = await seed();
    const fence = await fenceFor(world);
    const longAnalysis = "Analyse ".repeat(8000);
    await writeRealizationBilan({
      ...world,
      write: { operation: "create", ...body, analysis: longAnalysis },
      turnFence: fence,
    });
    const budget = { remainingChars: 20_000, remainingCalls: 4, grantedChars: 0, grantKeys: [] as string[] };
    const first = await readRealizationBilanPage({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId: world.attemptId,
      budget,
      section: "analysis",
      maxChars: 4000,
    });
    expect(first.coverage).toBe("PARTIAL");
    const second = await readRealizationBilanPage({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId: world.attemptId,
      budget,
      section: "analysis",
      offset: first.nextCharOffset as number,
      maxChars: 4000,
      expectedSha256: String(first.sectionFingerprint),
    });
    expect(String(first.excerpt) + String(second.excerpt ?? "")).toBe(longAnalysis.slice(0, String(first.excerpt).length + String(second.excerpt ?? "").length));
    expect(String(first.excerpt).length + String(second.excerpt ?? "").length).toBeGreaterThan(String(first.excerpt).length);

    const spoken = await seed();
    process.env.STUDIO_NORA_SIMULATED_PROVIDER = "1";
    process.env.STUDIO_LANE = "DEV";
    const ask = `Bilan de la tentative ${spoken.attemptId}`;
    registerScriptedRealizationBilan(ask, {
      attemptId: spoken.attemptId,
      operation: "create",
      ...body,
      recommendation: "Issue du tour.",
    });
    const turn = await postUserMessageAndNora(spoken.pilotId, spoken.preparationId, ask, {
      clientTurnKey: newId("ctk"),
    });
    expect(turn.realizationBilan?.result).toBe("created");
    expect(turn.status).toBe("COMPLETE");
    expect(turn.assistantMessageId).toBeTruthy();
    const stored = await readRealizationBilan(spoken);
    expect(stored.found && !stored.restricted && stored.bilan.recommendation).toBe("Issue du tour.");
  });
});
