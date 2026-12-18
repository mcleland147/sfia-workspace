/**
 * Canonical bilan persistence on the isolated test database.
 * Not RECETTE and not a live Nora call.
 */
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { eq } from "drizzle-orm";
import { afterEach, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import {
  authorizedRepositories,
  conversationTurnCommands,
  conversations,
  documents,
  effectAttempts,
  messages,
  integrationAuthorizations,
  projectGitLinks,
  realizationHandoffs,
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
  consultRealizationBilan,
  fingerprintBilanAdmission,
  preloadRealizationReads,
  readRealizationBilan,
  readRealizationBilanAvailability,
  recoverPersistedBilan,
  writeRealizationBilan,
} from "@/domains/proofs/realization-bilan";
import { admitConsultationExtension } from "@/domains/conversation/consultation-budget";
import { readRecordedRealization } from "@/domains/conversation/realization-discovery-tools";
import { selectRecentMessagesForContext } from "@/domains/conversation/cognitive-policy";
import { listMessages, listMessagesForCognitiveContext, listTurnProjections, postUserMessageAndNora } from "@/domains/conversation/service";
import { registerScriptedRealizationBilan, clearScriptedRealizationBilans, readRealizationBilanPage } from "@/domains/conversation/realization-bilan-tool";
import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
import { resolutionStats, runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";
import {
  readAuthorizedContract,
  readRealizationHandoffReport,
  readSdkOriginalReport,
} from "@/domains/proofs/d8-evidence-read";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { stashTurnQualification, turnFingerprint, turnRaceHooks, type TurnOwnershipFence } from "@/domains/conversation/turn-command";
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

async function recordBilan(input: Parameters<typeof writeRealizationBilan>[0]) {
  const admission = {
    commandId: input.turnFence.commandId,
    attemptId: input.attemptId,
    operation: input.write.operation,
    write: input.write,
    fingerprint: fingerprintBilanAdmission({
      attemptId: input.attemptId,
      operation: input.write.operation,
      write: input.write,
    }),
  };
  const command = (await db.select().from(conversationTurnCommands).where(eq(conversationTurnCommands.id, input.turnFence.commandId)))[0];
  const previous = command?.resultJson ? JSON.parse(command.resultJson) as Record<string, unknown> : {};
  await db.update(conversationTurnCommands).set({
    resultJson: JSON.stringify({ ...previous, canonicalBilanOperation: admission }),
  }).where(eq(conversationTurnCommands.id, input.turnFence.commandId));
  return writeRealizationBilan(input);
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
    const created = await recordBilan({ ...world, write: { operation: "create", ...body }, turnFence: fence, operationAnchor: fence.commandId });
    expect(created.result).toBe("created");
    if (created.result !== "created") return;
    expect(created.bilan.contractId).toBe(world.contractId);
    expect(created.bilan.contractVersion).toBe(1);
    const view = interpretD8Row((await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, world.attemptId)))[0]);
    expect(view.studioJudgment).toBeNull();
    expect(view.analysisMarkdown).toBeNull();
    const replay = await recordBilan({ ...world, write: { operation: "create", ...body }, turnFence: fence, operationAnchor: fence.commandId });
    expect(replay.result).toBe("already_recorded");
    const complement = await recordBilan({
      ...world,
      write: { operation: "complement", title: "Précision", content: "Un fait utile." },
      turnFence: fence,
      operationAnchor: fence.commandId,
    });
    expect(complement.result).toBe("complemented");
    const readBefore = await readRealizationBilan(world);
    expect(readBefore.found && !readBefore.restricted).toBe(true);
    if (!readBefore.found || readBefore.restricted) return;
    const rectified = await recordBilan({
      ...world,
      write: { operation: "rectify", ...body, recommendation: "Corriger la recommandation.", expectedStateFingerprint: readBefore.bilan.stateFingerprint },
      turnFence: fence,
      operationAnchor: fence.commandId,
    });
    expect(rectified.result).toBe("rectified");
    if (rectified.result !== "rectified") return;
    expect(rectified.bilan.rectifications[0]?.previous.recommendation).toBe("Poursuivre.");
    const again = await recordBilan({
      ...world,
      write: { operation: "complement", title: "Précision", content: "Un fait utile." },
      turnFence: fence,
      operationAnchor: fence.commandId,
    });
    expect(again.result).toBe("already_recorded");
    const stale = await recordBilan({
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
    const created = await recordBilan({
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
    const refused = await recordBilan({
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
    const lost = await recordBilan({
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
      recordBilan({ ...world, write: { operation: "create", ...body }, turnFence: hooked(first), operationAnchor: first.commandId }),
      recordBilan({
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
    const created = await recordBilan({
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
    const created = await recordBilan({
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
    await recordBilan({
      ...world,
      write: { operation: "create", ...body, analysis: longAnalysis },
      turnFence: fence,
    });
    const budget = { remainingChars: 20_000, remainingCalls: 4, grantedChars: 0, grantKeys: [] as string[] };
    const journal = createToolSourceJournal();
    const index = await readRealizationBilanPage({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId: world.attemptId,
      budget,
      journal,
      section: "index",
    });
    expect(index.section).toBe("index");
    expect(journal.observedThisTurn.some((item) => item.coverage === "DISCOVERED")).toBe(true);
    expect(journal.observedThisTurn.some((item) => item.coverage === "CONSULTED")).toBe(false);
    const first = await readRealizationBilanPage({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId: world.attemptId,
      budget,
      journal,
      section: "analysis",
      maxChars: 4000,
    });
    expect(first.coverage).toBe("PARTIAL");
    expect(journal.observedThisTurn.some((item) => item.coverage === "PARTIAL")).toBe(true);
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
    expect(turn.realizationBilan?.notice).toBe("projection");
    expect(turn.realizationBilan?.label).toBe("Bilan enregistré.");
    expect(turn.status).toBe("COMPLETE");
    expect(turn.assistantMessageId).toBeTruthy();
    const spokenMessages = await listMessages(spoken.pilotId, spoken.preparationId);
    const spokenAssistant = spokenMessages.find((item) => item.id === turn.assistantMessageId);
    expect(spokenAssistant?.content ?? "").not.toContain("Bilan enregistré.");
    const spokenProjections = await listTurnProjections(spoken.pilotId, spoken.preparationId);
    expect(spokenProjections.find((item) => item.messageId === turn.assistantMessageId)?.bilanEffect?.label).toBe("Bilan enregistré.");
    expect(turn.turnProjection?.references?.some((reference) => reference.kind === "bilan" && reference.resourceId === spoken.attemptId)).toBe(true);
    const stored = await readRealizationBilan(spoken);
    expect(stored.found && !stored.restricted && stored.bilan.recommendation).toBe("Issue du tour.");
    const paraphrase = "Nora retient que le travail documentaire est publié et que les arbitrages restent ouverts.";
    await db.update(messages).set({ content: paraphrase }).where(eq(messages.id, turn.assistantMessageId!));
    await db.update(effectAttempts).set({
      planJson: JSON.stringify({
        kind: "CURSOR_EXECUTION",
        effectProviderMode: "LIVE",
        contractId: spoken.contractId,
        contractVersion: 1,
        contractFingerprint: "c".repeat(64),
        gitScope: { repositoryFullName: "example/not-linked", required: true },
      }),
    }).where(eq(effectAttempts.id, spoken.attemptId));
    const hidden = await listMessages(spoken.pilotId, spoken.preparationId);
    const assistant = hidden.find((item) => item.id === turn.assistantMessageId);
    expect(assistant?.content ?? "").not.toContain(paraphrase);
    expect(assistant?.content ?? "").not.toContain(body.synthesis);
    expect("withheld" in (assistant ?? {}) && (assistant as { withheld?: boolean }).withheld).toBe(true);
  });

  it("does not duplicate two concurrent complements or two rectifications of the same state", async () => {
    const world = await seed();
    const creator = await fenceFor(world);
    const created = await recordBilan({ ...world, write: { operation: "create", ...body }, turnFence: creator, operationAnchor: creator.commandId });
    expect(created.result).toBe("created");
    if (created.result !== "created") return;
    let entered = 0;
    let release: () => void = () => {};
    const gate = new Promise<void>((resolve) => { release = resolve; });
    turnRaceHooks.beforeBilanFence = async () => {
      entered += 1;
      if (entered >= 2) release();
      await gate;
    };
    const leftFence = await fenceFor(world);
    const rightFence = await fenceFor(world);
    const hooked = (fence: TurnOwnershipFence): TurnOwnershipFence => ({
      ...fence,
      beforeFenceCheck: async () => { await turnRaceHooks.beforeBilanFence?.(); },
    });
    const [left, right] = await Promise.all([
      recordBilan({ ...world, write: { operation: "complement", title: "Fait", content: "Le même fait." }, turnFence: hooked(leftFence), operationAnchor: creator.commandId }),
      recordBilan({ ...world, write: { operation: "complement", title: "Fait", content: "Le même fait." }, turnFence: hooked(rightFence), operationAnchor: creator.commandId }),
    ]);
    expect([left.result, right.result].sort()).toEqual(["already_recorded", "complemented"]);
    turnRaceHooks.beforeBilanFence = undefined;
    const current = await readRealizationBilan(world);
    if (!current.found || current.restricted) throw new Error("bilan unreadable");
    const state = current.bilan.stateFingerprint;
    const rectifyA = await fenceFor(world);
    const rectifyB = await fenceFor(world);
    entered = 0;
    const gate2 = new Promise<void>((resolve) => { release = resolve; });
    turnRaceHooks.beforeBilanFence = async () => {
      entered += 1;
      if (entered >= 2) release();
      await gate2;
    };
    const [firstRect, secondRect] = await Promise.all([
      recordBilan({
        ...world,
        write: { operation: "rectify", ...body, recommendation: "Autre lecture.", expectedStateFingerprint: state },
        turnFence: hooked(rectifyA),
        operationAnchor: rectifyA.commandId,
      }),
      recordBilan({
        ...world,
        write: { operation: "rectify", ...body, recommendation: "Autre lecture.", expectedStateFingerprint: state },
        turnFence: hooked(rectifyB),
        operationAnchor: rectifyB.commandId,
      }),
    ]);
    expect([firstRect.result, secondRect.result].sort()).toEqual(["conflict", "rectified"]);
    const finalRead = await readRealizationBilan(world);
    if (!finalRead.found || finalRead.restricted) throw new Error("bilan unreadable");
    expect(finalRead.bilan.complements).toHaveLength(1);
    expect(finalRead.bilan.rectifications).toHaveLength(1);
  });

  it("reads an old holder as no studio judgment and recovers an admitted bilan without writing again", async () => {
    const world = await seed();
    const fence = await fenceFor(world);
    const write = { operation: "create" as const, ...body };
    const admission = {
      commandId: fence.commandId,
      attemptId: world.attemptId,
      operation: write.operation,
      write,
      fingerprint: fingerprintBilanAdmission({ attemptId: world.attemptId, operation: write.operation, write }),
    };
    await recordBilan({ ...world, write, turnFence: fence, operationAnchor: fence.commandId });
    const row = (await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, world.attemptId)))[0]!;
    const legacyLimits = JSON.parse(row.limitsJson) as string[];
    const withoutNewMarker = legacyLimits.filter((item) => item !== "STUDIO_JUDGMENT:ABSENT");
    await db.update(realizationQualifications).set({ limitsJson: JSON.stringify(withoutNewMarker) }).where(eq(realizationQualifications.id, row.id));
    const legacy = interpretD8Row((await db.select().from(realizationQualifications).where(eq(realizationQualifications.id, row.id)))[0]);
    expect(legacy.studioJudgment).toBeNull();
    expect(legacy.canonicalBilan?.synthesis).toBe(body.synthesis);
    const convs = await db.select().from(conversations).where(eq(conversations.preparationId, world.preparationId));
    const conv = convs.find((item) => item.id !== world.conversationId) ?? convs[0]!;
    await db.update(conversationTurnCommands).set({
      conversationId: conv.id,
      status: "UNKNOWN",
      clientTurnKey: "replay-bilan",
      requestFingerprint: turnFingerprint("Reprendre le bilan"),
      resultJson: JSON.stringify({ canonicalBilanOperation: admission }),
    }).where(eq(conversationTurnCommands.id, fence.commandId));
    const replay = await postUserMessageAndNora(world.pilotId, world.preparationId, "Reprendre le bilan", {
      clientTurnKey: "replay-bilan",
    });
    expect(replay.idempotentReplay).toBe(true);
    expect(replay.realizationBilan?.result).toBe("already_recorded");
    const rows = await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, world.attemptId));
    expect(rows).toHaveLength(1);
  });

  it("reads a held handoff past the initial character ceiling by extending the same page", async () => {
    const world = await seed();
    const text = `Handoff ${"preuve ".repeat(70_000)}`;
    expect(text.length).toBeGreaterThan(300_000);
    await db.insert(realizationHandoffs).values({
      id: newId("rho"),
      attemptId: world.attemptId,
      projectId: world.projectId,
      pilotId: world.pilotId,
      contractId: world.contractId,
      contractVersion: 1,
      contractFingerprint: "c".repeat(64),
      status: "RECEIVED",
      reportMarkdown: text,
      manifestJson: JSON.stringify({ filesCreated: ["src/widget.ts"] }),
      integrityHash: "hash-handoff",
    });
    const budget = { remainingChars: 300_000, remainingCalls: 120, grantedChars: 0, grantKeys: [] as string[], readBoundaries: [] as Array<{ sourceRef: string; fingerprint: string; nextOffset: number }> };
    let offset = 0;
    let gathered = "";
    let sha = "";
    let extended = false;
    for (let step = 0; step < 80 && gathered.length < text.length; step += 1) {
      const page = await readRecordedRealization({
        pilotId: world.pilotId,
        projectId: world.projectId,
        attemptId: world.attemptId,
        part: "handoff",
        offset,
        maxChars: 8_000,
        expectedSha256: sha || undefined,
        budget,
      }) as { reading?: { content?: string | null; contentSha256?: string; nextCharOffset?: number | null; coverage?: string }; coverage?: string; reason?: string };
      const reading = page.reading;
      if (reading?.content) {
        if (reading.content !== text.slice(offset, offset + reading.content.length)) {
          throw new Error(`page diverges at ${offset} len ${reading.content.length}`);
        }
        gathered += reading.content;
        sha = reading.contentSha256 ?? sha;
        offset = typeof reading.nextCharOffset === "number" ? reading.nextCharOffset : offset + reading.content.length;
        if (reading.nextCharOffset == null) break;
        continue;
      }
      const boundary = budget.readBoundaries?.find((item) => item.nextOffset === offset);
      if (!boundary) {
        throw new Error(`no boundary at ${offset} held ${budget.readBoundaries?.map((item) => `${item.sourceRef}@${item.nextOffset}`).join("|") || "none"} reason ${page.reason ?? ""}`);
      }
      const grant = admitConsultationExtension(budget, {
        chars: 64_000,
        sourceRef: boundary.sourceRef,
        offset: boundary.nextOffset,
        fingerprint: boundary.fingerprint,
      });
      if (!grant.admitted) throw new Error(`extension refused ${grant.reason} at ${offset} remaining ${budget.remainingChars}`);
      extended = true;
    }
    expect(extended).toBe(true);
    let mismatch = -1;
    const limit = Math.min(gathered.length, text.length);
    for (let i = 0; i < limit; i += 1) {
      if (gathered[i] !== text[i]) {
        mismatch = i;
        break;
      }
    }
    if (mismatch >= 0 || gathered.length !== text.length) {
      throw new Error(`handoff replay mismatch at ${mismatch} gathered ${gathered.length} text ${text.length}`);
    }
    expect(300_000 + (budget.grantedChars ?? 0) - budget.remainingChars).toBeGreaterThan(300_000);
    expect(sha.length).toBe(64);
  });

  it("refuses a write that does not match the admission stored on the turn", async () => {
    const world = await seed();
    const fence = await fenceFor(world);
    const absent = await writeRealizationBilan({
      ...world,
      write: { operation: "create", ...body },
      turnFence: fence,
    });
    expect(absent.result).toBe("refused");
    if (absent.result === "refused") expect(absent.reason).toBe("ADMISSION_ABSENT");
    const admitted = { operation: "create" as const, ...body };
    await db.update(conversationTurnCommands).set({
      resultJson: JSON.stringify({
        canonicalBilanOperation: {
          commandId: fence.commandId,
          attemptId: world.attemptId,
          operation: "create",
          write: admitted,
          fingerprint: fingerprintBilanAdmission({ attemptId: world.attemptId, operation: "create", write: admitted }),
        },
      }),
    }).where(eq(conversationTurnCommands.id, fence.commandId));
    const divergent = await writeRealizationBilan({
      ...world,
      write: { operation: "create", ...body, recommendation: "Autre bilan." },
      turnFence: fence,
    });
    expect(divergent.result).toBe("refused");
    if (divergent.result === "refused") expect(divergent.reason).toBe("ADMISSION_DIVERGED");
    const rows = await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, world.attemptId));
    expect(rows).toHaveLength(0);
    const matched = await writeRealizationBilan({
      ...world,
      write: admitted,
      turnFence: fence,
    });
    expect(matched.result).toBe("created");
    const otherPilot = newId("pilot");
    const scoped = await writeRealizationBilan({
      ...world,
      pilotId: otherPilot,
      write: admitted,
      turnFence: fence,
    });
    expect(scoped.result).toBe("refused");
    if (scoped.result === "refused") expect(scoped.reason).toBe("ADMISSION_SCOPE");
  });

  it("keeps a recorded effect identifiable when its text is no longer readable", async () => {
    const world = await seed();
    const fence = await fenceFor(world);
    const write = { operation: "create" as const, ...body };
    const created = await recordBilan({ ...world, write, turnFence: fence });
    expect(created.result).toBe("created");
    const admission = {
      commandId: fence.commandId,
      attemptId: world.attemptId,
      operation: "create" as const,
      write,
      fingerprint: fingerprintBilanAdmission({ attemptId: world.attemptId, operation: "create", write }),
    };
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
    const recovered = await recoverPersistedBilan({ pilotId: world.pilotId, projectId: world.projectId, admission });
    expect(recovered.effectRecorded).toBe(true);
    expect(recovered.result).toBe("already_recorded");
    expect(recovered.contentRestricted).toBe(true);
    const read = await readRealizationBilan(world);
    expect(read.found && read.restricted).toBe(true);
    if (read.found) expect("bilan" in read).toBe(false);
  });

  it("restricts bilan text when a consulted complementary realization loses access", async () => {
    const target = await seed();
    const otherAttemptId = newId("efx");
    await db.insert(effectAttempts).values({
      id: otherAttemptId,
      pilotId: target.pilotId,
      projectId: target.projectId,
      kind: "CURSOR_EXECUTION",
      status: "COMPLETED",
      correlationKey: newId("ck"),
      fingerprint: "e".repeat(16),
      planJson: JSON.stringify({
        kind: "CURSOR_EXECUTION",
        effectProviderMode: "SCRIPTED",
        contractId: target.contractId,
        contractVersion: 1,
        contractFingerprint: "c".repeat(64),
      }),
      resultJson: "{}",
    });
    const fence = await fenceFor(target);
    const created = await recordBilan({
      ...target,
      write: { operation: "create", ...body, references: [{ label: "Déclaration Cursor", origin: "cursor_declaration", note: null }] },
      consulted: [{ ref: `realization:${otherAttemptId}:handoff`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: null }],
      turnFence: fence,
    });
    expect(created.result).toBe("created");
    const open = await readRealizationBilan(target);
    expect(open.found && !open.restricted).toBe(true);
    await db.update(effectAttempts).set({
      planJson: JSON.stringify({
        kind: "CURSOR_EXECUTION",
        effectProviderMode: "LIVE",
        contractId: target.contractId,
        contractVersion: 1,
        contractFingerprint: "c".repeat(64),
        gitScope: { repositoryFullName: "example/not-linked", required: true },
      }),
    }).where(eq(effectAttempts.id, otherAttemptId));
    await db.insert(realizationHandoffs).values({
      id: newId("rho"),
      attemptId: target.attemptId,
      projectId: target.projectId,
      pilotId: target.pilotId,
      contractId: target.contractId,
      contractVersion: 1,
      contractFingerprint: "c".repeat(64),
      status: "RECEIVED",
      reportMarkdown: "Pièce du dossier cible, indépendante de la source retirée.",
      manifestJson: JSON.stringify({ filesCreated: ["src/kept.ts"] }),
      integrityHash: "hash-kept",
    });
    const closed = await readRealizationBilan(target);
    expect(closed.found && closed.restricted).toBe(true);
    if (closed.found) {
      expect("bilan" in closed).toBe(false);
      expect(closed.reason).toBe("DERIVED_SOURCE_RESTRICTED");
    }
    const rows = await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, target.attemptId));
    expect(rows).toHaveLength(1);
    const view = await consultRealizationBilan(target);
    expect(view.analysis).toBeNull();
    expect(view.deliverables.filesCreated.items).toContain("src/kept.ts");
    const convs = await db.select().from(conversations).where(eq(conversations.preparationId, target.preparationId));
    const conv = convs.find((item) => item.id !== target.conversationId) ?? convs[0]!;
    const write = { operation: "create" as const, ...body, references: [{ label: "Déclaration Cursor", origin: "cursor_declaration" as const, note: null }] };
    await db.update(conversationTurnCommands).set({
      conversationId: conv.id,
      status: "UNKNOWN",
      clientTurnKey: "replay-derived",
      requestFingerprint: turnFingerprint("Reprendre après restriction"),
      resultJson: JSON.stringify({
        canonicalBilanOperation: {
          commandId: fence.commandId,
          attemptId: target.attemptId,
          operation: "create",
          write,
          fingerprint: fingerprintBilanAdmission({ attemptId: target.attemptId, operation: "create", write }),
        },
      }),
    }).where(eq(conversationTurnCommands.id, fence.commandId));
    const replay = await postUserMessageAndNora(target.pilotId, target.preparationId, "Reprendre après restriction", {
      clientTurnKey: "replay-derived",
    });
    expect(replay.status).not.toBe("COMPLETE");
    expect(replay.realizationBilan?.result).toBe("already_recorded");
    expect(replay.realizationBilan && "contentRestricted" in replay.realizationBilan && replay.realizationBilan.contentRestricted).toBe(true);
    expect(JSON.stringify(replay.realizationBilan)).not.toContain(body.synthesis);
    const after = await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, target.attemptId));
    expect(after).toHaveLength(1);
    await db.update(effectAttempts).set({
      planJson: JSON.stringify({
        kind: "CURSOR_EXECUTION",
        effectProviderMode: "SCRIPTED",
        contractId: target.contractId,
        contractVersion: 1,
        contractFingerprint: "c".repeat(64),
      }),
    }).where(eq(effectAttempts.id, otherAttemptId));
    const restored = await readRealizationBilan(target);
    expect(restored.found && !restored.restricted).toBe(true);
    if (restored.found && !restored.restricted) expect(restored.bilan.synthesis).toBe(body.synthesis);
  });

  it("composes deliverables from the held dossier without a caller-supplied fact list", async () => {
    const world = await seed();
    const fence = await fenceFor(world);
    await db.insert(realizationHandoffs).values({
      id: newId("rho"),
      attemptId: world.attemptId,
      projectId: world.projectId,
      pilotId: world.pilotId,
      contractId: world.contractId,
      contractVersion: 1,
      contractFingerprint: "c".repeat(64),
      status: "RECEIVED",
      reportMarkdown: "Compte rendu détenu, non lu par Nora.",
      manifestJson: JSON.stringify({
        filesCreated: ["src/widget.ts"],
        testsDeclared: ["widget renders"],
      }),
      integrityHash: "hash-dossier",
    });
    const created = await recordBilan({
      ...world,
      write: { operation: "create", ...body, references: [{ label: "Note non vérifiée", origin: "cursor_declaration", note: null }] },
      consulted: [{ ref: `realization:${world.attemptId}:sdk`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: "abc" }],
      turnFence: fence,
    });
    expect(created.result).toBe("created");
    const view = await consultRealizationBilan(world);
    expect(view.identity.contractId).toBe(world.contractId);
    expect(view.analysis?.synthesis).toBe(body.synthesis);
    expect(view.deliverables.filesCreated.state).toBe("listed");
    expect(view.deliverables.filesCreated.items).toContain("src/widget.ts");
    expect(view.deliverables.testsDeclared.items).toContain("widget renders");
    expect(view.sources.handoffDetained).toBe(true);
    expect(view.sources.handoffConsulted).toBe(false);
    expect(view.sources.declaredByNora?.[0]?.origin).toBe("cursor_declaration");
    expect(view.sources.consulted?.some((item) => item.coverage === "CONSULTED")).toBe(true);

    const plain = await seed();
    const plainFence = await fenceFor(plain);
    const plainCreated = await recordBilan({ ...plain, write: { operation: "create", ...body }, turnFence: plainFence });
    expect(plainCreated.result).toBe("created");
    const withoutManifest = await consultRealizationBilan(plain);
    expect(withoutManifest.analysis?.synthesis).toBe(body.synthesis);
    expect(withoutManifest.deliverables.filesCreated.state).toBe("unknown");
    expect(withoutManifest.deliverables.testsDeclared.state).toBe("unknown");
    expect(withoutManifest.identity.attemptId).toBe(plain.attemptId);
  });

  it("protects git, document and contract sources and keeps an established admission", async () => {
    const world = await seed();
    const authId = newId("iauth");
    const repositoryId = newId("arepo");
    await db.insert(integrationAuthorizations).values({
      id: authId,
      pilotId: world.pilotId,
      provider: "github",
      status: "CONNECTED",
      metadataJson: "{}",
    });
    await db.insert(authorizedRepositories).values({
      id: repositoryId,
      pilotId: world.pilotId,
      authorizationId: authId,
      owner: "studio",
      name: "widget",
      fullName: `studio/widget-${repositoryId.slice(-6)}`,
      status: "ACTIVE",
    });
    await db.insert(projectGitLinks).values({
      id: newId("glink"),
      projectId: world.projectId,
      pilotId: world.pilotId,
      repositoryId,
      status: "ATTACHED",
    });
    const documentId = newId("doc");
    await db.insert(documents).values({
      id: documentId,
      preparationId: world.preparationId,
      projectId: world.projectId,
      ownerPilotId: world.pilotId,
      title: "Note de cadrage",
    });
    const fence = await fenceFor(world);
    const created = await recordBilan({
      ...world,
      write: { operation: "create", ...body },
      consulted: [
        { ref: `git-file:${repositoryId}:src/widget.ts@main`, kind: "GIT", coverage: "CONSULTED", versionOrSha: "main" },
        { ref: `document:${documentId}`, kind: "D4", coverage: "CONSULTED", versionOrSha: null },
        { ref: `contract:${world.contractId}`, kind: "OTHER", coverage: "PARTIAL", versionOrSha: "1" },
      ],
      turnFence: fence,
    });
    expect(created.result).toBe("created");
    const open = await readRealizationBilan(world);
    expect(open.found && !open.restricted).toBe(true);
    await db.update(projectGitLinks).set({ status: "DETACHED" }).where(eq(projectGitLinks.repositoryId, repositoryId));
    const closed = await readRealizationBilan(world);
    expect(closed.found && !closed.restricted).toBe(true);
    await db.insert(realizationHandoffs).values({
      id: newId("rho"),
      attemptId: world.attemptId,
      projectId: world.projectId,
      pilotId: world.pilotId,
      contractId: world.contractId,
      contractVersion: 1,
      contractFingerprint: "c".repeat(64),
      status: "RECEIVED",
      reportMarkdown: "Pièce cible indépendante.",
      manifestJson: JSON.stringify({ filesCreated: ["src/kept.ts"] }),
      integrityHash: "hash-kept-git",
    });
    const view = await consultRealizationBilan(world);
    expect(view.deliverables.filesCreated.items).toContain("src/kept.ts");
    await db.update(projectGitLinks).set({ status: "ATTACHED" }).where(eq(projectGitLinks.repositoryId, repositoryId));
    const restored = await readRealizationBilan(world);
    expect(restored.found && !restored.restricted).toBe(true);
    const otherPilot = newId("pilot");
    await db.insert(pilots).values({ id: otherPilot, displayName: "Autre", githubUserId: `gh-${otherPilot}` });
    await db.update(documents).set({ ownerPilotId: otherPilot }).where(eq(documents.id, documentId));
    const documentClosed = await readRealizationBilan(world);
    expect(documentClosed.found && documentClosed.restricted).toBe(true);
    await db.update(documents).set({ ownerPilotId: world.pilotId }).where(eq(documents.id, documentId));
    const documentOpen = await readRealizationBilan(world);
    expect(documentOpen.found && !documentOpen.restricted).toBe(true);
    const nestedAttemptId = newId("efx");
    await db.insert(effectAttempts).values({
      id: nestedAttemptId,
      pilotId: world.pilotId,
      projectId: world.projectId,
      kind: "CURSOR_EXECUTION",
      status: "COMPLETED",
      correlationKey: newId("ck"),
      fingerprint: "n".repeat(16),
      planJson: JSON.stringify({
        kind: "CURSOR_EXECUTION",
        effectProviderMode: "SCRIPTED",
        contractId: world.contractId,
        contractVersion: 1,
        contractFingerprint: "c".repeat(64),
      }),
      resultJson: "{}",
    });
    const nestedFence = await fenceFor(world);
    const nested = await recordBilan({
      ...world,
      attemptId: nestedAttemptId,
      write: { operation: "create", ...body, synthesis: "Bilan antérieur." },
      consulted: [{ ref: `git-file:${repositoryId}:src/secret.ts@main`, kind: "GIT", coverage: "CONSULTED", versionOrSha: "main" }],
      turnFence: nestedFence,
    });
    expect(nested.result).toBe("created");
    const readerAttemptId = newId("efx");
    await db.insert(effectAttempts).values({
      id: readerAttemptId,
      pilotId: world.pilotId,
      projectId: world.projectId,
      kind: "CURSOR_EXECUTION",
      status: "COMPLETED",
      correlationKey: newId("ck"),
      fingerprint: "r".repeat(16),
      planJson: JSON.stringify({
        kind: "CURSOR_EXECUTION",
        effectProviderMode: "SCRIPTED",
        contractId: world.contractId,
        contractVersion: 1,
        contractFingerprint: "c".repeat(64),
      }),
      resultJson: "{}",
    });
    const readerFence = await fenceFor(world);
    const reader = await recordBilan({
      ...world,
      attemptId: readerAttemptId,
      write: { operation: "create", ...body, synthesis: "Lecture du bilan antérieur." },
      consulted: [{ ref: `realization:${nestedAttemptId}:handoff`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: null }],
      turnFence: readerFence,
    });
    expect(reader.result).toBe("created");
    const readerOpen = await readRealizationBilan({ ...world, attemptId: readerAttemptId });
    expect(readerOpen.found && !readerOpen.restricted).toBe(true);
    await db.update(projectGitLinks).set({ status: "DETACHED" }).where(eq(projectGitLinks.repositoryId, repositoryId));
    const readerClosed = await readRealizationBilan({ ...world, attemptId: readerAttemptId });
    expect(readerClosed.found && !readerClosed.restricted).toBe(true);
    await db.update(projectGitLinks).set({ status: "ATTACHED" }).where(eq(projectGitLinks.repositoryId, repositoryId));
    const stranger = await readRealizationBilan({ ...world, pilotId: otherPilot });
    expect(stranger.found).toBe(false);
    const complementFence = await fenceFor(world);
    const complemented = await recordBilan({
      ...world,
      write: { operation: "complement", title: "Source", content: "Document relu." },
      consulted: [{ ref: `git-file:${repositoryId}:src/widget.ts@main`, kind: "GIT", coverage: "CONSULTED", versionOrSha: "abc123" }],
      turnFence: complementFence,
    });
    expect(complemented.result).toBe("complemented");
    if (complemented.result !== "complemented") return;
    expect(complemented.bilan.consulted?.filter((item) => item.ref.includes("widget.ts"))).toHaveLength(2);
    const rectifyFence = await fenceFor(world);
    const rectified = await recordBilan({
      ...world,
      write: {
        operation: "rectify",
        ...body,
        recommendation: "Autre lecture.",
        expectedStateFingerprint: complemented.bilan.stateFingerprint,
      },
      consulted: [{ ref: `contract:${world.contractId}@1`, kind: "OTHER", coverage: "CONSULTED", versionOrSha: "1" }],
      turnFence: rectifyFence,
    });
    expect(rectified.result).toBe("rectified");
    if (rectified.result === "rectified") {
      expect(rectified.bilan.consulted?.some((item) => item.ref === `contract:${world.contractId}@1`)).toBe(true);
    }
    const substitute = await stashTurnQualification({
      commandId: fence.commandId,
      ownerToken: fence.ownerToken,
      qualificationJson: JSON.stringify({ status: "QUALIFIED" }),
      canonicalBilanOperation: {
        commandId: fence.commandId,
        fingerprint: "f".repeat(64),
        attemptId: world.attemptId,
        operation: "rectify",
        write: { operation: "rectify" },
      },
    });
    expect(substitute.applied).toBe(true);
    const stored = (await db.select().from(conversationTurnCommands).where(eq(conversationTurnCommands.id, fence.commandId)))[0];
    const admission = JSON.parse(stored?.resultJson || "{}") as { canonicalBilanOperation?: { operation?: string } };
    expect(admission.canonicalBilanOperation?.operation).toBe("create");
  });

  it("records a reference-only rectification and keeps consulted sources on a complement", async () => {
    const world = await seed();
    const fence = await fenceFor(world);
    const created = await recordBilan({
      ...world,
      write: { operation: "create", ...body },
      consulted: [{ ref: `realization:${world.attemptId}:handoff`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: null }],
      turnFence: fence,
    });
    expect(created.result).toBe("created");
    if (created.result !== "created") return;
    const complementFence = await fenceFor(world);
    const complemented = await recordBilan({
      ...world,
      write: { operation: "complement", title: "Suite", content: "Un fait ajouté." },
      consulted: [{ ref: `realization:${world.attemptId}:sdk`, kind: "REPORT", coverage: "PARTIAL", versionOrSha: "sdk" }],
      turnFence: complementFence,
    });
    expect(complemented.result).toBe("complemented");
    if (complemented.result !== "complemented") return;
    expect(complemented.bilan.consulted?.map((item) => item.ref)).toEqual([
      `realization:${world.attemptId}:handoff`,
      `realization:${world.attemptId}:sdk`,
    ]);
    const rectifyFence = await fenceFor(world);
    const rectified = await recordBilan({
      ...world,
      write: {
        operation: "rectify",
        ...body,
        references: [{ label: "Contrat exact", origin: "studio_observation", note: null }],
        expectedStateFingerprint: complemented.bilan.stateFingerprint,
      },
      turnFence: rectifyFence,
    });
    expect(rectified.result).toBe("rectified");
    if (rectified.result !== "rectified") return;
    expect(rectified.bilan.references?.[0]?.label).toBe("Contrat exact");
    expect(rectified.bilan.rectifications).toHaveLength(1);
    expect(rectified.bilan.recommendation).toBe(body.recommendation);
  });

  it("masks a paraphrased reply when a complementary git source is withdrawn", async () => {
    const world = await seed();
    const authId = newId("iauth");
    const repositoryId = newId("arepo");
    await db.insert(integrationAuthorizations).values({
      id: authId,
      pilotId: world.pilotId,
      provider: "github",
      status: "CONNECTED",
      metadataJson: "{}",
    });
    await db.insert(authorizedRepositories).values({
      id: repositoryId,
      pilotId: world.pilotId,
      authorizationId: authId,
      owner: "studio",
      name: "notes",
      fullName: `studio/notes-${repositoryId.slice(-6)}`,
      status: "ACTIVE",
    });
    await db.insert(projectGitLinks).values({
      id: newId("glink"),
      projectId: world.projectId,
      pilotId: world.pilotId,
      repositoryId,
      status: "ATTACHED",
    });
    const fence = await fenceFor(world);
    const created = await recordBilan({
      ...world,
      write: { operation: "create", ...body },
      consulted: [{ ref: `git-file:${repositoryId}:notes/cadrage.md@main`, kind: "GIT", coverage: "CONSULTED", versionOrSha: "main" }],
      turnFence: fence,
    });
    expect(created.result).toBe("created");
    const paraphrase = "Le document est en ligne et les choix métier restent ouverts.";
    const messageId = newId("msg");
    const convs = await db.select().from(conversations).where(eq(conversations.preparationId, world.preparationId));
    const conv = convs.find((item) => item.id !== world.conversationId) ?? convs[0]!;
    await db.insert(messages).values({
      id: messageId,
      conversationId: conv.id,
      role: "assistant",
      content: paraphrase,
      status: "COMPLETE",
      ordinal: 1,
    });
    const command = (await db.select().from(conversationTurnCommands).where(eq(conversationTurnCommands.id, fence.commandId)))[0]!;
    const previous = JSON.parse(command.resultJson || "{}") as Record<string, unknown>;
    await db.update(conversationTurnCommands).set({
      conversationId: conv.id,
      status: "COMPLETE",
      assistantMessageId: messageId,
      clientTurnKey: "replay-paraphrase",
      requestFingerprint: turnFingerprint("Reprendre la réponse"),
      resultJson: JSON.stringify({
        ...previous,
        realizationBilan: {
          result: "created",
          attemptId: world.attemptId,
          contentFingerprint: "a".repeat(64),
          reason: null,
        },
      }),
    }).where(eq(conversationTurnCommands.id, fence.commandId));
    const visible = await listMessages(world.pilotId, world.preparationId);
    expect(visible.find((item) => item.id === messageId)?.content).toContain(paraphrase);
    await db.update(projectGitLinks).set({ status: "DETACHED" }).where(eq(projectGitLinks.repositoryId, repositoryId));
    const stillReadable = await listMessages(world.pilotId, world.preparationId);
    expect(stillReadable.find((item) => item.id === messageId)?.content).toContain(paraphrase);
    const bilanAfterDetach = await readRealizationBilan(world);
    expect(bilanAfterDetach.found && !bilanAfterDetach.restricted).toBe(true);
    const replay = await postUserMessageAndNora(world.pilotId, world.preparationId, "Reprendre la réponse", {
      clientTurnKey: "replay-paraphrase",
    });
    expect(replay.idempotentReplay).toBe(true);
    const rows = await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, world.attemptId));
    expect(rows).toHaveLength(1);
    await db.update(projectGitLinks).set({ status: "ATTACHED" }).where(eq(projectGitLinks.repositoryId, repositoryId));
    const restored = await listMessages(world.pilotId, world.preparationId);
    expect(restored.find((item) => item.id === messageId)?.content).toContain(paraphrase);
    const readable = await readRealizationBilan(world);
    expect(readable.found && !readable.restricted).toBe(true);
  });

  it("keeps a historical d8 bilan readable and masks it when the production right is withdrawn", async () => {
    const world = await seed();
    const authId = newId("iauth");
    const repositoryId = newId("arepo");
    const fullName = `studio/procura-${repositoryId.slice(-6)}`;
    const commitSha = "900750a8175a703578b1013754236b80039f26ac";
    const sdkFingerprint = "d".repeat(64);
    const handoffId = newId("rhf");
    const handoffMarkdown = "Review handoff reçu, incomplet, mais consultable.";
    const handoffSha = createHash("sha256").update(handoffMarkdown, "utf8").digest("hex");
    await db.insert(integrationAuthorizations).values({
      id: authId,
      pilotId: world.pilotId,
      provider: "github",
      status: "CONNECTED",
      metadataJson: "{}",
    });
    await db.insert(authorizedRepositories).values({
      id: repositoryId,
      pilotId: world.pilotId,
      authorizationId: authId,
      owner: "studio",
      name: "procura",
      fullName,
      status: "ACTIVE",
    });
    await db.insert(projectGitLinks).values({
      id: newId("glink"),
      projectId: world.projectId,
      pilotId: world.pilotId,
      repositoryId,
      status: "ATTACHED",
    });
    await db.update(effectAttempts).set({
      planJson: JSON.stringify({
        kind: "CURSOR_EXECUTION",
        effectProviderMode: "SCRIPTED",
        contractId: world.contractId,
        contractVersion: 1,
        contractFingerprint: "c".repeat(64),
        gitScope: { repositoryFullName: fullName },
      }),
      resultJson: JSON.stringify({
        sdkOriginalReport: { originalText: "Rapport original de test.", contentFingerprint: sdkFingerprint },
        tripleRestitution: {
          sdk: { availability: "accessible", currentAccess: "authorized", contentFingerprint: sdkFingerprint },
          productions: {
            path: "procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md",
            repository: fullName,
            commitSha,
            availability: "accessible",
          },
        },
      }),
    }).where(eq(effectAttempts.id, world.attemptId));
    await db.insert(realizationHandoffs).values({
      id: handoffId,
      attemptId: world.attemptId,
      projectId: world.projectId,
      pilotId: world.pilotId,
      contractId: world.contractId,
      contractVersion: 1,
      contractFingerprint: "c".repeat(64),
      status: "INCOMPLETE",
      reportMarkdown: handoffMarkdown,
      integrityHash: "hash-incomplete",
    });
    const journal = createToolSourceJournal();
    const scope = {
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId: world.attemptId,
      budget: { remainingCalls: 8, remainingChars: 200000 },
      sourceJournal: journal,
    };
    const contractRead = await readAuthorizedContract(scope);
    const sdkRead = await readSdkOriginalReport(scope);
    const handoffRead = await readRealizationHandoffReport(scope);
    expect(contractRead.coverage).toBe("CONSULTED");
    expect(sdkRead.coverage).toBe("CONSULTED");
    expect(handoffRead.coverage).toBe("CONSULTED");
    const consultedRefs = journal.entries.filter((item) => item.coverage === "CONSULTED").map((item) => item.ref);
    expect(consultedRefs).toContain(`technical-contract:${world.contractId}`);
    expect(consultedRefs).toContain(`sdk-report:${world.attemptId}`);
    expect(consultedRefs).toContain(`handoff-report:${handoffId}`);
    expect(consultedRefs.some((ref) => ref.startsWith("d8:"))).toBe(false);
    const fence = await fenceFor(world);
    const created = await recordBilan({
      ...world,
      write: { operation: "create", ...body },
      consulted: [
        { ref: `d8:read_authorized_contract:${world.contractId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: "c".repeat(64) },
        { ref: `d8:read_sdk_original_report:${world.attemptId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: sdkFingerprint },
        { ref: `d8:read_realization_handoff_report:${handoffId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: handoffSha },
        { ref: "d8:read_held_production:procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md", kind: "REPORT", coverage: "CONSULTED", versionOrSha: commitSha },
        { ref: `git-file:${repositoryId}:docs/side.md@${commitSha}`, kind: "GIT", coverage: "DENIED", versionOrSha: commitSha },
      ],
      turnFence: fence,
    });
    expect(created.result).toBe("created");
    const open = await readRealizationBilan(world);
    expect(open.found && !open.restricted).toBe(true);
    if (open.found && !open.restricted) {
      expect(open.bilan.consulted?.some((item) => item.coverage === "DENIED" && item.ref.includes("docs/side.md"))).toBe(true);
      expect(open.bilan.consulted?.some((item) => item.coverage === "CONSULTED" && item.ref.includes("read_held_production"))).toBe(true);
    }
    const paraphrase = "Le bilan historique reste lisible tant que les pièces le sont.";
    const messageId = newId("msg");
    const convs = await db.select().from(conversations).where(eq(conversations.preparationId, world.preparationId));
    const conv = convs.find((item) => item.id !== world.conversationId) ?? convs[0]!;
    await db.insert(messages).values({
      id: messageId,
      conversationId: conv.id,
      role: "assistant",
      content: paraphrase,
      status: "COMPLETE",
      ordinal: 2,
    });
    const command = (await db.select().from(conversationTurnCommands).where(eq(conversationTurnCommands.id, fence.commandId)))[0]!;
    const previous = JSON.parse(command.resultJson || "{}") as Record<string, unknown>;
    await db.update(conversationTurnCommands).set({
      conversationId: conv.id,
      status: "COMPLETE",
      assistantMessageId: messageId,
      clientTurnKey: "replay-d8-bilan",
      requestFingerprint: turnFingerprint("Reprendre le bilan"),
      resultJson: JSON.stringify({
        ...previous,
        realizationBilan: { result: "created", attemptId: world.attemptId, contentFingerprint: "b".repeat(64), reason: null },
      }),
    }).where(eq(conversationTurnCommands.id, fence.commandId));
    const visible = await listMessages(world.pilotId, world.preparationId);
    expect(visible.find((item) => item.id === messageId)?.content).toContain(paraphrase);
    await db.update(projectGitLinks).set({ status: "DETACHED" }).where(eq(projectGitLinks.repositoryId, repositoryId));
    const withheldView = await consultRealizationBilan(world);
    expect(withheldView.restricted).toBe(false);
    const openBilan = await readRealizationBilan(world);
    expect(openBilan.found && !openBilan.restricted).toBe(true);
    const stillVisible = await listMessages(world.pilotId, world.preparationId);
    expect(stillVisible.find((item) => item.id === messageId)?.content).toContain(paraphrase);
    const replay = await postUserMessageAndNora(world.pilotId, world.preparationId, "Reprendre le bilan", {
      clientTurnKey: "replay-d8-bilan",
    });
    expect(replay.idempotentReplay).toBe(true);
    expect(JSON.stringify(replay)).not.toContain(paraphrase);
    await db.update(projectGitLinks).set({ status: "ATTACHED" }).where(eq(projectGitLinks.repositoryId, repositoryId));
    const restored = await listMessages(world.pilotId, world.preparationId);
    expect(restored.find((item) => item.id === messageId)?.content).toContain(paraphrase);
    const wrongFingerprint = await recordBilan({
      ...world,
      attemptId: world.attemptId,
      write: { operation: "complement", title: "Empreinte", content: "Ne doit pas ouvrir un contrat divergent." },
      consulted: [{ ref: `d8:read_authorized_contract:${world.contractId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: "e".repeat(64) }],
      turnFence: await fenceFor(world),
    });
    expect(wrongFingerprint.result).toBe("complemented");
    const closed = await readRealizationBilan(world);
    expect(closed.found && closed.restricted).toBe(true);
  });

  it("reuses the owner workspace controls and does not trust a path-only historical ref", async () => {
    const world = await seed();
    const dir = mkdtempSync(path.join(tmpdir(), "sfia-ws-"));
    try {
      writeFileSync(path.join(dir, "note.md"), "contenu historique");
      const sha = createHash("sha256").update(readFileSync(path.join(dir, "note.md"))).digest("hex");
      const plan = {
        kind: "CURSOR_EXECUTION",
        effectProviderMode: "SCRIPTED",
        contractId: world.contractId,
        contractVersion: 1,
        contractFingerprint: "c".repeat(64),
        workspaceCwd: dir,
      };
      await db.update(effectAttempts).set({ planJson: JSON.stringify(plan) }).where(eq(effectAttempts.id, world.attemptId));
      const otherId = newId("efx");
      await db.insert(effectAttempts).values({
        id: otherId,
        pilotId: world.pilotId,
        projectId: world.projectId,
        kind: "CURSOR_EXECUTION",
        status: "COMPLETED",
        correlationKey: newId("ck"),
        fingerprint: "w".repeat(16),
        planJson: JSON.stringify(plan),
        resultJson: "{}",
      });
      const created = await recordBilan({
        ...world,
        write: { operation: "create", ...body },
        consulted: [{ ref: `workspace-file:${otherId}:note.md`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: sha }],
        turnFence: await fenceFor(world),
      });
      expect(created.result).toBe("created");
      const open = await readRealizationBilan(world);
      expect(open.found && !open.restricted).toBe(true);
      const diverged = await recordBilan({
        ...world,
        write: { operation: "complement", title: "Empreinte fichier", content: "Ne doit pas passer." },
        consulted: [{ ref: `workspace-file:${world.attemptId}:note.md`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: "a".repeat(64) }],
        turnFence: await fenceFor(world),
      });
      expect(diverged.result).toBe("complemented");
      const closed = await readRealizationBilan(world);
      expect(closed.found && closed.restricted).toBe(true);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
    const historical = await seed();
    const historicalCreated = await recordBilan({
      ...historical,
      write: { operation: "create", ...body },
      consulted: [{ ref: "d8:read_attempt_workspace_file:note.md", kind: "REPORT", coverage: "CONSULTED", versionOrSha: "b".repeat(64) }],
      turnFence: await fenceFor(historical),
    });
    expect(historicalCreated.result).toBe("created");
    const historicalRead = await readRealizationBilan(historical);
    expect(historicalRead.found && historicalRead.restricted).toBe(true);
    const invalid = await seed();
    const invalidCreated = await recordBilan({
      ...invalid,
      write: { operation: "create", ...body },
      consulted: [{ ref: `workspace-file:${invalid.attemptId}:../secret.md`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: null }],
      turnFence: await fenceFor(invalid),
    });
    expect(invalidCreated.result).toBe("created");
    const invalidRead = await readRealizationBilan(invalid);
    expect(invalidRead.found && invalidRead.restricted).toBe(true);
  });

  it("shares one restitution resolution inside a single read", async () => {
    const world = await seed();
    const authId = newId("iauth");
    const repositoryId = newId("arepo");
    await db.insert(integrationAuthorizations).values({
      id: authId,
      pilotId: world.pilotId,
      provider: "github",
      status: "CONNECTED",
      metadataJson: "{}",
    });
    await db.insert(authorizedRepositories).values({
      id: repositoryId,
      pilotId: world.pilotId,
      authorizationId: authId,
      owner: "studio",
      name: "shared",
      fullName: `studio/shared-${repositoryId.slice(-6)}`,
      status: "ACTIVE",
    });
    await db.insert(projectGitLinks).values({
      id: newId("glink"),
      projectId: world.projectId,
      pilotId: world.pilotId,
      repositoryId,
      status: "ATTACHED",
    });
    const created = await recordBilan({
      ...world,
      write: { operation: "create", ...body },
      consulted: [
        { ref: `git-file:${repositoryId}:a.md@main`, kind: "GIT", coverage: "CONSULTED", versionOrSha: "main" },
        { ref: `git-file:${repositoryId}:b.md@main`, kind: "GIT", coverage: "CONSULTED", versionOrSha: "main" },
      ],
      turnFence: await fenceFor(world),
    });
    expect(created.result).toBe("created");
    const stats = await runWithRequestResolutionCache(async () => {
      const view = await readRealizationBilan(world);
      expect(view.found && !view.restricted).toBe(true);
      return resolutionStats();
    });
    expect(stats?.loads ?? 0).toBeGreaterThan(0);
    expect(stats?.reuses ?? 0).toBeGreaterThan(0);
    const again = await runWithRequestResolutionCache(async () => {
      await readRealizationBilan(world);
      return resolutionStats();
    });
    expect(again?.loads ?? 0).toBeGreaterThan(0);
  });

  it("reuses one canonical bilan assessment across repeated readers in the same boundary", async () => {
    const world = await seed();
    const created = await recordBilan({
      ...world,
      write: { operation: "create", ...body },
      turnFence: await fenceFor(world),
    });
    expect(created.result).toBe("created");
    const stats = await runWithRequestResolutionCache(async () => {
      for (let index = 0; index < 12; index += 1) {
        const view = await readRealizationBilan(world);
        expect(view.found && !view.restricted).toBe(true);
      }
      const availability = await readRealizationBilanAvailability(world);
      expect(availability.bilanAvailable).toBe(true);
      expect(availability.bilanStateFingerprint).toEqual(expect.any(String));
      expect(availability).not.toHaveProperty("synthesis");
      return resolutionStats();
    });
    expect(stats?.reuses ?? 0).toBeGreaterThanOrEqual(12);
    const fresh = await runWithRequestResolutionCache(async () => {
      await readRealizationBilan(world);
      return resolutionStats();
    });
    expect(fresh?.reuses ?? 0).toBe(0);
  });

  it("aligns cognitive context text with the display projection without activity clocks", async () => {
    const world = await seed();
    await db.insert(messages).values([
      {
        id: newId("msg"),
        conversationId: world.conversationId,
        role: "user",
        content: "Question de continuité.",
        status: "COMPLETE",
        ordinal: 1,
      },
      {
        id: newId("msg"),
        conversationId: world.conversationId,
        role: "assistant",
        content: "Réponse conservée.",
        status: "COMPLETE",
        ordinal: 2,
      },
    ]);
    const display = await listMessages(world.pilotId, world.preparationId);
    const cognitive = await listMessagesForCognitiveContext(world.pilotId, world.preparationId);
    expect(cognitive.map((message) => ({ id: message.id, content: message.content, status: message.status }))).toEqual(
      display.map((message) => ({ id: message.id, content: message.content, status: message.status })),
    );
    expect(cognitive.every((message) => message.activityClosedAt == null)).toBe(true);
    const currentId = newId("msg");
    const displayed = selectRecentMessagesForContext(display, currentId);
    const transmitted = selectRecentMessagesForContext(cognitive, currentId);
    expect(transmitted.included.map((message) => ({
      id: message.id,
      role: message.role,
      content: message.content,
      ordinal: message.ordinal,
      status: message.status,
    }))).toEqual(displayed.included.map((message) => ({
      id: message.id,
      role: message.role,
      content: message.content,
      ordinal: message.ordinal,
      status: message.status,
    })));
  });

  it("stops availability before access checks when no canonical bilan exists", async () => {
    const world = await seed();
    const stats = await runWithRequestResolutionCache(async () => {
      const availability = await readRealizationBilanAvailability(world);
      expect(availability).toEqual({
        bilanAvailable: false,
        bilanFingerprint: null,
        bilanStateFingerprint: null,
      });
      return resolutionStats();
    });
    expect(stats).toEqual({ loads: 1, reuses: 0 });
  });

  it("keeps an SDK piece restricted after a content piece on the same attempt", async () => {
    async function restricted(order: "content-first" | "sdk-first") {
      const world = await seed();
      const otherId = newId("efx");
      await db.insert(effectAttempts).values({
        id: otherId,
        pilotId: world.pilotId,
        projectId: world.projectId,
        kind: "CURSOR_EXECUTION",
        status: "COMPLETED",
        correlationKey: newId("ck"),
        fingerprint: "s".repeat(16),
        planJson: JSON.stringify({
          kind: "CURSOR_EXECUTION",
          effectProviderMode: "SCRIPTED",
          contractId: world.contractId,
          contractVersion: 1,
          contractFingerprint: "c".repeat(64),
        }),
        resultJson: "{}",
      });
      const content = { ref: `realization:${otherId}`, kind: "REALIZATION", coverage: "CONSULTED" as const, versionOrSha: null };
      const sdk = { ref: `realization:${otherId}:sdk`, kind: "REALIZATION", coverage: "CONSULTED" as const, versionOrSha: null };
      const created = await recordBilan({
        ...world,
        write: { operation: "create", ...body },
        consulted: order === "content-first" ? [content, sdk] : [sdk, content],
        turnFence: await fenceFor(world),
      });
      expect(created.result).toBe("created");
      const read = await readRealizationBilan(world);
      return read.found && read.restricted;
    }
    expect(await restricted("content-first")).toBe(true);
    expect(await restricted("sdk-first")).toBe(true);
  });

  it("keeps the same verdict when qualification rows are loaded together", async () => {
    const world = await seed();
    const created = await recordBilan({
      ...world,
      write: { operation: "create", ...body },
      turnFence: await fenceFor(world),
    });
    expect(created.result).toBe("created");
    const alone = await runWithRequestResolutionCache(() => readRealizationBilan(world));
    const grouped = await runWithRequestResolutionCache(async () => {
      await preloadRealizationReads({
        pilotId: world.pilotId,
        attemptIds: [world.attemptId, "efx_absent-not-owned"],
      });
      return readRealizationBilan(world);
    });
    expect(grouped.found).toBe(alone.found);
    expect(grouped.restricted).toBe(alone.restricted);
    const stranger = await seed();
    const hidden = await runWithRequestResolutionCache(async () => {
      await preloadRealizationReads({
        pilotId: stranger.pilotId,
        attemptIds: [world.attemptId],
      });
      return readRealizationBilan({
        pilotId: stranger.pilotId,
        projectId: stranger.projectId,
        attemptId: world.attemptId,
      });
    });
    expect(hidden.found).toBe(false);
  });
});
