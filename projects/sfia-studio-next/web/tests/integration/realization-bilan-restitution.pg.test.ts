/**
 * Source-aware realization bilan restitution.
 * Isolated e2e database. Not RECETTE and not a live Nora call.
 */
import { createHash } from "node:crypto";
import { eq } from "drizzle-orm";
import { describe, expect, it } from "vitest";
import { db } from "@/db/client";
import {
  authorizedRepositories,
  conversationTurnCommands,
  conversations,
  effectAttempts,
  integrationAuthorizations,
  knowledgeAcquis,
  messages,
  pilots,
  preparations,
  projectGitLinks,
  realizationHandoffs,
  realizationInterventions,
  realizationQualifications,
  technicalContracts,
} from "@/db/schema";
import { listMessages, listMessagesForCognitiveContext } from "@/domains/conversation/service";
import { resolveRealizationContinuityContext } from "@/domains/conversation/realization-continuity-context";
import { getRealizationHandoff } from "@/domains/execution/cursor-handoff";
import { filterAcquisForConsultation } from "@/domains/knowledge/derived-consultation";
import {
  listRealizationEvidence,
  readAttemptWorkspaceFile,
  readRealizationHandoffReport,
  readSdkOriginalReport,
} from "@/domains/proofs/d8-evidence-read";
import {
  BILAN_MARKER,
  consultRealizationBilan,
  encodeBilan,
  readRealizationBilan,
  type RealizationBilan,
} from "@/domains/proofs/realization-bilan";
import { resolveStudioRestitutionAccess } from "@/domains/proofs/studio-qualification";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { newId } from "@/lib/ids";

const SDK_TEXT = "Rapport SDK original de la réalisation locale.";
const SDK_SHA = createHash("sha256").update(SDK_TEXT, "utf8").digest("hex");
const CONTRACT_FP = "c".repeat(64);

function liveResult(input: {
  sdkText?: string | null;
  sdkRestricted?: boolean;
  handoffAvailability?: "not_received" | "received";
  repository?: string | null;
}) {
  const sdkText = input.sdkText === undefined ? SDK_TEXT : input.sdkText;
  return JSON.stringify({
    terminalStatus: "finished",
    sdkOriginalReport: sdkText
      ? {
          originalText: sdkText,
          contentFingerprint: createHash("sha256").update(sdkText, "utf8").digest("hex"),
          receivedAt: "2027-01-01T11:28:38.000Z",
          provenance: "SDK",
          mode: "LIVE",
          attemptId: "pending",
          formatExpected: "sfia.cursor.sdk-report/v1",
          parseStatus: "valid",
          parseErrors: [],
          secretRestricted: input.sdkRestricted === true,
        }
      : null,
    tripleRestitution: {
      sdk: {
        availability: sdkText ? "received" : "not_received",
        provenance: "SDK",
        currentAccess: sdkText && !input.sdkRestricted ? "authorized" : "not_collected",
        contentFingerprint: sdkText
          ? createHash("sha256").update(sdkText, "utf8").digest("hex")
          : null,
      },
      handoff: {
        availability: input.handoffAvailability ?? "not_received",
        provenance: "GIT",
        repository: input.repository ?? null,
      },
      productions: { availability: "not_observed", provenance: "GIT" },
    },
  });
}

async function seedWorld() {
  const pilotId = newId("pilot");
  await db.insert(pilots).values({ id: pilotId, displayName: "Restitution", githubUserId: `gh-${pilotId}` });
  const prep = await openOrCreatePreparation(pilotId);
  const name = `Restitution ${newId("nm").slice(-6)}`;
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
  await db.insert(realizationInterventions).values({
    id: interventionId,
    projectId: created.projectId,
    ownerPilotId: pilotId,
    title: "Restitution",
    objective: "test",
  });
  await db.insert(technicalContracts).values({
    id: contractId,
    projectId: created.projectId,
    pilotId,
    interventionId,
    contractKey: `ck-${contractId.slice(-6)}`,
    version: 1,
    fingerprint: CONTRACT_FP,
    status: "READY",
    instructionText: "Instruction de test.",
  });
  const conversation = (
    await db.select().from(conversations).where(eq(conversations.preparationId, prep.id)).limit(1)
  )[0];
  if (!conversation) throw new Error("CONVERSATION_ABSENT");
  return {
    pilotId,
    projectId: created.projectId,
    contractId,
    conversationId: conversation.id,
    preparationId: prep.id,
  };
}

async function insertAttempt(
  world: Awaited<ReturnType<typeof seedWorld>>,
  input: {
    mode?: "LIVE" | "SCRIPTED";
    repository?: string | null;
    sdkText?: string | null;
    sdkRestricted?: boolean;
    handoffAvailability?: "not_received" | "received";
  } = {},
) {
  const attemptId = newId("efx");
  await db.insert(effectAttempts).values({
    id: attemptId,
    pilotId: world.pilotId,
    projectId: world.projectId,
    kind: "CURSOR_EXECUTION",
    status: "COMPLETED",
    correlationKey: newId("ck"),
    fingerprint: "f".repeat(16),
    planJson: JSON.stringify({
      kind: "CURSOR_EXECUTION",
      effectProviderMode: input.mode ?? "LIVE",
      contractId: world.contractId,
      contractVersion: 1,
      contractFingerprint: CONTRACT_FP,
      gitScope: { repositoryFullName: input.repository ?? null, required: false },
    }),
    resultJson: liveResult({
      sdkText: input.sdkText,
      sdkRestricted: input.sdkRestricted,
      handoffAvailability: input.handoffAvailability,
      repository: input.repository,
    }),
  });
  return attemptId;
}

function bilanOf(
  attemptId: string,
  contractId: string,
  consulted: RealizationBilan["consulted"],
): RealizationBilan {
  return {
    kind: "nora-realization-bilan",
    attemptId,
    contractId,
    contractVersion: 1,
    contractFingerprint: CONTRACT_FP,
    synthesis: "Synthèse fondée sur les sources autorisées.",
    analysis: "Analyse consultable.",
    gaps: "Review Handoff Git manquant.",
    impact: "Limité.",
    recommendation: "Poursuivre.",
    complements: [],
    rectifications: [],
    references: [],
    contentFingerprint: "b".repeat(64),
    stateFingerprint: "s".repeat(64),
    productionCommandId: null,
    sourceMessageId: null,
    producedAt: "2027-01-01T11:55:49.000Z",
    consulted,
  };
}

async function storeBilan(
  world: Awaited<ReturnType<typeof seedWorld>>,
  attemptId: string,
  consulted: RealizationBilan["consulted"],
  handoffId?: string | null,
) {
  await db.insert(realizationQualifications).values({
    id: newId("rqual"),
    attemptId,
    handoffId: handoffId ?? null,
    projectId: world.projectId,
    pilotId: world.pilotId,
    status: "RECORDED",
    rubricsJson: "[]",
    verdict: "INDETERMINATE",
    noraAnalysisMarkdown: encodeBilan(bilanOf(attemptId, world.contractId, consulted)),
    limitsJson: JSON.stringify([BILAN_MARKER, "EXPLICIT_ANALYSIS_HOLDER_NO_BUSINESS_VERDICT"]),
    historyJson: "[]",
  });
}

async function storeReply(
  world: Awaited<ReturnType<typeof seedWorld>>,
  attemptId: string,
  text: string,
) {
  const messageId = newId("msg");
  await db.insert(messages).values({
    id: messageId,
    conversationId: world.conversationId,
    role: "assistant",
    content: text,
    status: "COMPLETE",
    ordinal: 1,
  });
  await db.insert(conversationTurnCommands).values({
    id: newId("turn"),
    conversationId: world.conversationId,
    ownerPilotId: world.pilotId,
    clientTurnKey: newId("key"),
    requestFingerprint: newId("fp"),
    operationId: newId("op"),
    status: "COMPLETE",
    assistantMessageId: messageId,
    resultJson: JSON.stringify({
      realizationSelection: `dossier:${attemptId}:snap:qual`,
      mobilizedAttemptIds: [attemptId],
      realizationBilan: { result: "created", attemptId, contentFingerprint: "b".repeat(64), reason: null },
    }),
  });
  return messageId;
}

async function attachRepo(world: Awaited<ReturnType<typeof seedWorld>>, fullName: string) {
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
    owner: fullName.split("/")[0]!,
    name: fullName.split("/")[1]!,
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
  return repositoryId;
}

function scope(world: Awaited<ReturnType<typeof seedWorld>>, attemptId: string) {
  return {
    pilotId: world.pilotId,
    projectId: world.projectId,
    attemptId,
    budget: { remainingCalls: 8, remainingChars: 200000 },
  };
}

describe("realization bilan restitution", () => {
  it("S1 restitutes a local LIVE bilan when the Git handoff is absent and a runtime SDK copy exists", async () => {
    const world = await seedWorld();
    const attemptId = await insertAttempt(world);
    const handoffId = newId("rhf");
    await db.insert(realizationHandoffs).values({
      id: handoffId,
      attemptId,
      projectId: world.projectId,
      pilotId: world.pilotId,
      contractId: world.contractId,
      contractVersion: 1,
      contractFingerprint: CONTRACT_FP,
      status: "RECEIVED",
      reportMarkdown: SDK_TEXT,
      manifestJson: JSON.stringify({ _provenance: { acquisition: "RUNTIME_COLLECTED" } }),
      integrityHash: "hash-runtime-copy",
      sourceKind: "CURSOR",
    });
    await storeBilan(world, attemptId, [
      { ref: `technical-contract:${world.contractId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: CONTRACT_FP },
      { ref: `sdk-report:${attemptId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: SDK_SHA },
      { ref: `handoff-report:${handoffId}`, kind: "REPORT", coverage: "DENIED", versionOrSha: null },
      { ref: `workspace-file:${attemptId}:index.html`, kind: "REPORT", coverage: "DENIED", versionOrSha: null },
      { ref: `realization:${attemptId}:sdk`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: SDK_SHA },
    ], handoffId);
    const reply = "Le bilan s'appuie sur le contrat et le rapport SDK.";
    const messageId = await storeReply(world, attemptId, reply);
    await db.insert(knowledgeAcquis).values({
      id: newId("acq"),
      preparationId: world.preparationId,
      projectId: world.projectId,
      ownerPilotId: world.pilotId,
      kind: "FACT",
      statement: "Analyse Nora absente pour cette réalisation.",
      provenanceJson: JSON.stringify({
        sourceKind: "nora",
        contributionKind: "nora_analysis",
        sourceId: attemptId,
      }),
    });

    const access = await resolveStudioRestitutionAccess({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(access.sdkAuthorized).toBe(true);
    expect(access.contentAuthorized).toBe(false);
    expect(access.reason).toBe("SDK_ONLY");
    expect(access.handoff).toBeNull();

    const stored = (await db.select().from(realizationHandoffs).where(eq(realizationHandoffs.id, handoffId)))[0];
    expect(stored?.reportMarkdown).toBe(SDK_TEXT);
    const view = await getRealizationHandoff({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(view.handoff).toBeNull();
    expect(view.limits).toContain("RUNTIME_SDK_COPY_NOT_GIT_HANDOFF");

    const bilan = await readRealizationBilan({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(bilan.found && !bilan.restricted).toBe(true);
    const consult = await consultRealizationBilan({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(consult.restricted).toBe(false);
    expect(consult.sources.handoffDetained).toBe(false);
    expect(consult.analysis?.synthesis).toContain("sources autorisées");

    const listed = await listMessages(world.pilotId, world.preparationId);
    expect(listed.find((item) => item.id === messageId)?.content).toContain(reply);
    expect(listed.find((item) => item.id === messageId)?.content).not.toBe("");
    const cognitive = await listMessagesForCognitiveContext(world.pilotId, world.preparationId);
    expect(cognitive.find((item) => item.id === messageId)?.content).toContain(reply);

    const sdk = await readSdkOriginalReport(scope(world, attemptId));
    expect(sdk.coverage).toBe("CONSULTED");
    const handoff = await readRealizationHandoffReport(scope(world, attemptId));
    expect(handoff.coverage).toBe("NOT_FOUND");
    expect(handoff.content).toBeNull();
    const workspace = await readAttemptWorkspaceFile(scope(world, attemptId), "index.html");
    expect(workspace.coverage).toBe("DENIED");
    const inventory = await listRealizationEvidence(scope(world, attemptId));
    const handoffPiece = (inventory.pieces as Array<{ kind: string; coverage: string; status?: string }>).find(
      (item) => item.kind === "HANDOFF_REPORT",
    );
    expect(handoffPiece?.coverage).toBe("NOT_FOUND");

    const continuity = await resolveRealizationContinuityContext({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(continuity.bilanAvailable).toBe(true);
    const acquis = await filterAcquisForConsultation(world.pilotId, [
      {
        provenanceJson: JSON.stringify({
          sourceKind: "nora",
          contributionKind: "nora_analysis",
          sourceId: attemptId,
        }),
      },
    ]);
    expect(acquis).toHaveLength(1);
  });

  it("S2 restitutes SDK-only sources when no handoff row exists", async () => {
    const world = await seedWorld();
    const attemptId = await insertAttempt(world);
    await storeBilan(world, attemptId, [
      { ref: `sdk-report:${attemptId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: SDK_SHA },
    ]);
    const access = await resolveStudioRestitutionAccess({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(access.reason).toBe("SDK_ONLY");
    const bilan = await readRealizationBilan({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(bilan.found && !bilan.restricted).toBe(true);
    const handoff = await readRealizationHandoffReport(scope(world, attemptId));
    expect(handoff.coverage).toBe("NOT_FOUND");
  });

  it("S3 keeps the nominal Git path unchanged", async () => {
    const world = await seedWorld();
    const fullName = `studio/nominal-${newId("nm").slice(-6)}`;
    await attachRepo(world, fullName);
    const attemptId = await insertAttempt(world, {
      repository: fullName,
      handoffAvailability: "received",
    });
    const handoffId = newId("rhf");
    const handoffMarkdown = "Review Handoff Git distinct du rapport SDK.";
    await db.insert(realizationHandoffs).values({
      id: handoffId,
      attemptId,
      projectId: world.projectId,
      pilotId: world.pilotId,
      contractId: world.contractId,
      contractVersion: 1,
      contractFingerprint: CONTRACT_FP,
      status: "RECEIVED",
      reportMarkdown: handoffMarkdown,
      manifestJson: JSON.stringify({ _provenance: { acquisition: "RUNTIME_COLLECTED" } }),
      integrityHash: "hash-git",
    });
    await storeBilan(world, attemptId, [
      { ref: `sdk-report:${attemptId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: SDK_SHA },
      {
        ref: `handoff-report:${handoffId}`,
        kind: "REPORT",
        coverage: "CONSULTED",
        versionOrSha: createHash("sha256").update(handoffMarkdown, "utf8").digest("hex"),
      },
    ], handoffId);
    const access = await resolveStudioRestitutionAccess({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(access.contentAuthorized).toBe(true);
    expect(access.reason).toBe("AUTHORIZED");
    const handoff = await readRealizationHandoffReport(scope(world, attemptId));
    expect(handoff.coverage).toBe("CONSULTED");
    const bilan = await readRealizationBilan({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(bilan.found && !bilan.restricted).toBe(true);
  });

  it("S4 does not mask a reply because a discovered or refused source was not consulted", async () => {
    const world = await seedWorld();
    const attemptId = await insertAttempt(world);
    await storeBilan(world, attemptId, [
      { ref: `sdk-report:${attemptId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: SDK_SHA },
      { ref: `realization-inventory:${attemptId}`, kind: "REPORT", coverage: "DISCOVERED", versionOrSha: null },
      { ref: `handoff-report:${newId("rhf")}`, kind: "REPORT", coverage: "DENIED", versionOrSha: null },
      { ref: `workspace-file:${attemptId}:README.md`, kind: "REPORT", coverage: "NOT_FOUND", versionOrSha: null },
    ]);
    const reply = "Réponse fondée uniquement sur le rapport SDK.";
    const messageId = await storeReply(world, attemptId, reply);
    const listed = await listMessages(world.pilotId, world.preparationId);
    expect(listed.find((item) => item.id === messageId)?.content).toContain(reply);
    const bilan = await readRealizationBilan({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(bilan.found && !bilan.restricted).toBe(true);
  });

  it("S5 withholds derived content after a real Git revocation", async () => {
    const world = await seedWorld();
    const fullName = `studio/revoke-${newId("nm").slice(-6)}`;
    const repositoryId = await attachRepo(world, fullName);
    const attemptId = await insertAttempt(world, {
      repository: fullName,
      handoffAvailability: "received",
    });
    const handoffId = newId("rhf");
    const handoffMarkdown = "Contenu Git protégé du Review Handoff.";
    await db.insert(realizationHandoffs).values({
      id: handoffId,
      attemptId,
      projectId: world.projectId,
      pilotId: world.pilotId,
      contractId: world.contractId,
      contractVersion: 1,
      contractFingerprint: CONTRACT_FP,
      status: "RECEIVED",
      reportMarkdown: handoffMarkdown,
      manifestJson: JSON.stringify({ filesCreated: ["secret.ts"] }),
      integrityHash: "hash-revoke",
    });
    await storeBilan(world, attemptId, [
      { ref: `sdk-report:${attemptId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: SDK_SHA },
      {
        ref: `handoff-report:${handoffId}`,
        kind: "REPORT",
        coverage: "CONSULTED",
        versionOrSha: createHash("sha256").update(handoffMarkdown, "utf8").digest("hex"),
      },
    ], handoffId);
    const reply = "La réponse paraphrase le Review Handoff Git.";
    const messageId = await storeReply(world, attemptId, reply);
    expect((await listMessages(world.pilotId, world.preparationId)).find((item) => item.id === messageId)?.content).toContain(reply);

    await db.update(authorizedRepositories).set({ status: "REMOVED" }).where(eq(authorizedRepositories.id, repositoryId));
    await db.update(projectGitLinks).set({ status: "DETACHED" }).where(eq(projectGitLinks.repositoryId, repositoryId));
    const access = await resolveStudioRestitutionAccess({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(access.reason).toBe("ACCESS_NOT_CURRENT");
    expect(access.contentAuthorized).toBe(false);
    const bilan = await readRealizationBilan({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(bilan.found && bilan.restricted).toBe(true);
    const listed = await listMessages(world.pilotId, world.preparationId);
    expect(listed.find((item) => item.id === messageId)?.content).toBe("");
    const cognitive = await listMessagesForCognitiveContext(world.pilotId, world.preparationId);
    expect(cognitive.find((item) => item.id === messageId)?.content ?? "").not.toContain(reply);
    const continuity = await resolveRealizationContinuityContext({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(continuity.bilanAvailable).toBe(false);
    const handoff = await readRealizationHandoffReport(scope(world, attemptId));
    expect(handoff.coverage).toBe("DENIED");
    expect(handoff.content).toBeNull();
  });

  it("S6 keeps mixed SDK and revoked Git content restricted", async () => {
    const world = await seedWorld();
    const fullName = `studio/mixed-${newId("nm").slice(-6)}`;
    const repositoryId = await attachRepo(world, fullName);
    const attemptId = await insertAttempt(world, {
      repository: fullName,
      handoffAvailability: "received",
    });
    const handoffId = newId("rhf");
    await db.insert(realizationHandoffs).values({
      id: handoffId,
      attemptId,
      projectId: world.projectId,
      pilotId: world.pilotId,
      contractId: world.contractId,
      contractVersion: 1,
      contractFingerprint: CONTRACT_FP,
      status: "RECEIVED",
      reportMarkdown: "Handoff mixte.",
      manifestJson: "{}",
      integrityHash: "hash-mixed",
    });
    await storeBilan(world, attemptId, [
      { ref: `sdk-report:${attemptId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: SDK_SHA },
      { ref: `handoff-report:${handoffId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: null },
    ], handoffId);
    await db.update(authorizedRepositories).set({ status: "REMOVED" }).where(eq(authorizedRepositories.id, repositoryId));
    const bilan = await readRealizationBilan({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(bilan.found && bilan.restricted).toBe(true);
    const sdk = await readSdkOriginalReport(scope(world, attemptId));
    expect(sdk.coverage).toBe("CONSULTED");
    const handoff = await readRealizationHandoffReport(scope(world, attemptId));
    expect(handoff.content).toBeNull();
  });

  it("S7 does not invent or expose an unauthorized SDK report", async () => {
    const world = await seedWorld();
    const attemptId = await insertAttempt(world, { sdkRestricted: true });
    await storeBilan(world, attemptId, [
      { ref: `sdk-report:${attemptId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: SDK_SHA },
    ]);
    const access = await resolveStudioRestitutionAccess({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(access.sdkAuthorized).toBe(false);
    const sdk = await readSdkOriginalReport(scope(world, attemptId));
    expect(sdk.content).toBeNull();
    expect(sdk.coverage).not.toBe("CONSULTED");
    const bilan = await readRealizationBilan({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(bilan.found && bilan.restricted).toBe(true);
  });

  it("S8 refuses another pilot, another project and a mismatched fingerprint", async () => {
    const world = await seedWorld();
    const other = await seedWorld();
    const attemptId = await insertAttempt(world);
    await storeBilan(world, attemptId, [
      { ref: `sdk-report:${attemptId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: "e".repeat(64) },
    ]);
    const foreign = await readRealizationBilan({
      pilotId: other.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(foreign.found).toBe(false);
    const wrongProject = await resolveStudioRestitutionAccess({
      pilotId: world.pilotId,
      projectId: other.projectId,
      attemptId,
    });
    expect(wrongProject.contentAuthorized).toBe(false);
    expect(wrongProject.sdkAuthorized).toBe(false);
    const bilan = await readRealizationBilan({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(bilan.found && bilan.restricted).toBe(true);
  });

  it("S9 does not qualify a runtime SDK copy as a received Git Review Handoff", async () => {
    const world = await seedWorld();
    const attemptId = await insertAttempt(world);
    const handoffId = newId("rhf");
    await db.insert(realizationHandoffs).values({
      id: handoffId,
      attemptId,
      projectId: world.projectId,
      pilotId: world.pilotId,
      contractId: world.contractId,
      contractVersion: 1,
      contractFingerprint: CONTRACT_FP,
      status: "RECEIVED",
      reportMarkdown: SDK_TEXT,
      manifestJson: JSON.stringify({ _provenance: { acquisition: "RUNTIME_COLLECTED" } }),
      integrityHash: "hash-s9",
    });
    const rows = await db.select().from(realizationHandoffs).where(eq(realizationHandoffs.attemptId, attemptId));
    expect(rows).toHaveLength(1);
    const access = await resolveStudioRestitutionAccess({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(access.reason).toBe("SDK_ONLY");
    expect(access.handoff).toBeNull();
    const view = await getRealizationHandoff({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(view.status).toBe("MISSING");
    expect(rows[0]?.status).toBe("RECEIVED");
  });
});
