/**
 * C3 finalisation — the real message route, the by-key reader,
 * the selected snapshot, the conductor context and the capitalization owner.
 * The provider boundary is simulated. No Nora LIVE call.
 */
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

vi.mock("@/domains/identity/session", () => ({
  requireStudioSession: vi.fn(),
}));

import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  conversationTurnCommands,
  documents,
  effectAttempts,
  humanDecisions,
  knowledgeAcquis,
  messages,
  realizationHandoffs,
  realizationQualifications,
  technicalContracts,
} from "@/db/schema";
import { POST as postMessage } from "@/app/api/preparations/[preparationId]/messages/route";
import { GET as getKnowledge } from "@/app/api/preparations/[preparationId]/knowledge/route";
import { GET as getTurnByKey } from "@/app/api/preparations/[preparationId]/turns/by-key/[clientTurnKey]/route";
import { listMessages } from "@/domains/conversation/service";
import { requireStudioSession } from "@/domains/identity/session";
import { capitalizeAcquis, selectRelevantKnowledgeContext } from "@/domains/knowledge/service";
import { listProjectKnowledge } from "@/domains/knowledge/journal";
import { qualifyCursorRealization } from "@/domains/proofs/cursor-qualify";
import { readAuthorizedContract } from "@/domains/proofs/d8-evidence-read";
import { SIM_PROMPTS } from "@/domains/conversation/provider-simulated-qualification";
import {
  continuityConductorObservation,
  continuityMutationHook,
} from "@/domains/conversation/realization-continuity-context";
import { createTechnicalContract } from "@/domains/execution/technical-contract";
import { openOrCreatePreparation } from "@/domains/preparation/service";
import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
import type { TechnicalContractBody } from "@/domains/execution/types";
import { analysisStorageLine, type RealizationAnalysis } from "@/domains/proofs/realization-analysis";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
import { newId } from "@/lib/ids";

function contractBody(instruction: string): TechnicalContractBody {
  return withScriptedRestitution({
    title: "Réalisation",
    engagements: { willDo: "qualifier", willNotDo: "effet", expectedResult: "version", pilotControl: "D6" },
    volets: {
      mission: "continuité",
      perimeter: "sandbox",
      capabilitiesAuthority: "scripted",
      stopConditions: "STOP",
      proofsSources: "empreinte",
      integrity: "fingerprint",
    },
    instructionText: instruction,
    risks: [],
    exclusions: [],
    acceptance: { criteria: ["stable"], expectedProofs: ["empreinte"] },
    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
    stopConditions: ["STOP"],
    reversibilityLimits: ["pas de rollback automatique"],
    gitScope: null,
  });
}

async function executed(input: {
  pilotId: string;
  projectId: string;
  contractId: string;
  contractKey: string;
  version: number;
  fingerprint: string;
  snapshot?: string;
  analysis?: RealizationAnalysis | null;
  rubricsJson?: string;
}) {
  const id = newId("efx");
  const snapshot = input.snapshot ?? "snap-origin";
  await db.insert(effectAttempts).values({
    id,
    pilotId: input.pilotId,
    projectId: input.projectId,
    kind: "CURSOR_EXECUTION",
    status: "COMPLETED",
    correlationKey: newId("corr"),
    fingerprint: input.fingerprint,
    planJson: JSON.stringify({
      kind: "CURSOR_EXECUTION",
      effectProviderMode: "SCRIPTED",
      contractId: input.contractId,
      contractKey: input.contractKey,
      contractVersion: input.version,
      contractFingerprint: input.fingerprint,
    }),
    resultJson: JSON.stringify({
      sendRequestedAt: "2026-11-29T00:00:00.000Z",
      reportStatus: "DONE",
      restitutionDossierVersion: 1,
    }),
  });
  const qualificationId = newId("rqual");
  const limits = [`STUDIO_SNAPSHOT:${snapshot}`];
  if (input.analysis) limits.push(analysisStorageLine(input.analysis));
  await db.insert(realizationQualifications).values({
    id: qualificationId,
    attemptId: id,
    projectId: input.projectId,
    pilotId: input.pilotId,
    status: "RECORDED",
    rubricsJson: input.rubricsJson ?? "[]",
    verdict: "PARTIAL",
    limitsJson: JSON.stringify(limits),
    historyJson: "[]",
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  await db.insert(realizationHandoffs).values({
    id: newId("rho"),
    attemptId: id,
    projectId: input.projectId,
    pilotId: input.pilotId,
    contractId: input.contractId,
    contractVersion: input.version,
    contractFingerprint: input.fingerprint,
    status: "RECORDED",
    reportMarkdown: "Rapport scripté de la tentative.",
    manifestJson: "{}",
  });
  return { attemptId: id, qualificationId };
}

function analysisFor(input: {
  attemptId: string;
  qualificationId: string;
  fingerprint: string;
  snapshot?: string;
  works?: string[];
}): RealizationAnalysis {
  return {
    version: 1,
    snapshotRef: input.snapshot ?? "snap-origin",
    qualificationId: input.qualificationId,
    attemptId: input.attemptId,
    contractFingerprint: input.fingerprint,
    opinion: "reserved",
    objective: "Lire le bilan",
    summary: "Un écart est établi. Un déclaratif ne devient pas un acquis.",
    works: input.works ?? ["Le rapport Cursor affirme une couverture complète."],
    appreciation: "Avis consultatif.",
    criteriaLimits: [],
    gaps: [
      {
        title: "Écart observé",
        nature: "anomaly",
        criterion: null,
        finding: "Le comportement observé ne correspond pas au critère.",
        refs: ["proof:snap-origin"],
        impact: "La suite doit corriger cet écart.",
        severity: "significant",
        recommendation: "Préparer un contrat correctif.",
        status: "open",
      },
      {
        title: "Preuve insuffisante",
        nature: "insufficient_proof",
        criterion: null,
        finding: "La déclaration Cursor n'est pas une preuve suffisante.",
        refs: [],
        impact: "",
        severity: "minor",
        recommendation: "",
        status: "open",
      },
    ],
    impacts: [],
    recommendations: ["Préparer la correction sans réutiliser l'autorisation."],
    consultedRefs: [],
    accessLimits: [],
    provenance: "NORA_SUBSTITUTE",
    mode: "substitute",
  };
}

async function send(input: {
  pilotId: string;
  preparationId: string;
  key: string;
  attemptId?: string;
  snapshot?: string | null;
  qualificationId?: string | null;
  content?: string;
}) {
  vi.mocked(requireStudioSession).mockResolvedValue({
    pilotId: input.pilotId,
    sessionId: "c3-final",
    authMode: "dev",
  } as never);
  return postMessage(
    new Request("http://127.0.0.1/messages", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        content: input.content ?? SIM_PROMPTS.C3,
        clientTurnKey: input.key,
        realizationAttachment: input.attemptId
          ? {
              attemptId: input.attemptId,
              observedSnapshotRef: input.snapshot ?? null,
              observedQualificationId: input.qualificationId ?? null,
            }
          : null,
      }),
    }),
    { params: Promise.resolve({ preparationId: input.preparationId }) },
  );
}

async function lookup(pilotId: string, preparationId: string, key: string) {
  vi.mocked(requireStudioSession).mockResolvedValue({
    pilotId,
    sessionId: "c3-final",
    authMode: "dev",
  } as never);
  return getTurnByKey(new Request("http://127.0.0.1/turns"), {
    params: Promise.resolve({ preparationId, clientTurnKey: key }),
  });
}

describe("C3 finalisation on the product path", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
    process.env.STUDIO_LANE = "DEV";
    process.env.STUDIO_NORA_SIMULATED_PROVIDER = "1";
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    delete process.env.OPENAI_API_KEY;
    delete process.env.SFIA_REALIZATION_ANALYSIS_LIVE;
  });

  afterEach(() => {
    continuityMutationHook.beforeEffect = null;
    continuityMutationHook.beforeRead = null;
    continuityMutationHook.beforeProjection = null;
    continuityConductorObservation.lines = null;
  });

  it("T1 keeps the browser key through the message route and the by-key reader", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("c3-t1");
    const origin = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Origine durable"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const attempt = await executed({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
    });
    const key = `t1-${attempt.attemptId}`;
    const first = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key,
      attemptId: attempt.attemptId,
      snapshot: "snap-origin",
      qualificationId: attempt.qualificationId,
    });
    expect(first.status).toBe(200);
    const found = await lookup(seeded.pilotId, seeded.preparationId, key);
    const foundBody = (await found.json()) as { found: boolean; status: string };
    expect(found.status).toBe(200);
    expect(foundBody.found).toBe(true);
    expect(foundBody.status).toBe("COMPLETE");

    const replay = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key,
      attemptId: attempt.attemptId,
      snapshot: "snap-origin",
      qualificationId: attempt.qualificationId,
    });
    const replayBody = (await replay.json()) as { idempotentReplay?: boolean };
    expect(replay.status).toBe(200);
    expect(replayBody.idempotentReplay).toBe(true);
    const contracts = await db
      .select()
      .from(technicalContracts)
      .where(eq(technicalContracts.originAttemptId, attempt.attemptId));
    expect(contracts).toHaveLength(1);

    const divergent = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key,
      attemptId: attempt.attemptId,
      snapshot: "snap-other",
      qualificationId: attempt.qualificationId,
    });
    const divergentBody = (await divergent.json()) as { error?: string };
    expect(divergent.status).toBe(409);
    expect(divergentBody.error).toBe("PAYLOAD_MISMATCH");

    const second = await executed({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
      snapshot: "snap-second",
    });
    const secondKey = `t1-b-${second.attemptId}`;
    const other = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: secondKey,
      attemptId: second.attemptId,
      snapshot: "snap-second",
      qualificationId: second.qualificationId,
    });
    expect(other.status).toBe(200);
    const secondFound = await lookup(seeded.pilotId, seeded.preparationId, secondKey);
    expect(secondFound.status).toBe(200);
    const stillFirst = await lookup(seeded.pilotId, seeded.preparationId, key);
    expect(stillFirst.status).toBe(200);

    await db
      .update(realizationQualifications)
      .set({ limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:snap-v2"]) })
      .where(eq(realizationQualifications.id, attempt.qualificationId));
    const stored = (
      await db
        .select({ resultJson: conversationTurnCommands.resultJson, clientTurnKey: conversationTurnCommands.clientTurnKey })
        .from(conversationTurnCommands)
        .where(eq(conversationTurnCommands.clientTurnKey, key))
    )[0];
    expect(stored?.clientTurnKey).toBe(key);
    expect(stored?.resultJson ?? "").toContain("snap-origin");
    expect(stored?.resultJson ?? "").not.toContain("snap-v2");
    const resumed = await lookup(seeded.pilotId, seeded.preparationId, key);
    expect(resumed.status).toBe(200);
  }, 60_000);

  it("T2 keeps the selected snapshot and rechecks the right before a mutation", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("c3-t2");
    const origin = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Origine droits"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const attempt = await executed({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
      analysis: null,
    });
    await db
      .update(realizationQualifications)
      .set({
        limitsJson: JSON.stringify([
          "STUDIO_SNAPSHOT:snap-v2",
          analysisStorageLine({
            ...analysisFor({
              attemptId: attempt.attemptId,
              qualificationId: attempt.qualificationId,
              fingerprint: origin.fingerprint,
              snapshot: "snap-v2",
            }),
            summary: "SECRET_V2 ne doit pas remplacer la sélection.",
          }),
        ]),
      })
      .where(eq(realizationQualifications.id, attempt.qualificationId));
    const substituted = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: `t2-v1-${attempt.attemptId}`,
      attemptId: attempt.attemptId,
      snapshot: "snap-origin",
      qualificationId: attempt.qualificationId,
    });
    expect(substituted.status).toBe(200);
    expect(continuityConductorObservation.lines?.join("\n") ?? "").not.toContain("SECRET_V2");
    expect(continuityConductorObservation.lines?.join("\n") ?? "").toContain("snap-origin");
    const noContract = await db
      .select()
      .from(technicalContracts)
      .where(eq(technicalContracts.originAttemptId, attempt.attemptId));
    expect(noContract).toHaveLength(0);

    const live = await executed({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
      analysis: analysisFor({
        attemptId: "pending",
        qualificationId: "pending",
        fingerprint: origin.fingerprint,
      }),
    });
    const liveAnalysis = analysisFor({
      attemptId: live.attemptId,
      qualificationId: live.qualificationId,
      fingerprint: origin.fingerprint,
    });
    await db
      .update(realizationQualifications)
      .set({ limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:snap-origin", analysisStorageLine(liveAnalysis)]) })
      .where(eq(realizationQualifications.id, live.qualificationId));
    continuityMutationHook.beforeEffect = async () => {
      await db.delete(realizationHandoffs).where(eq(realizationHandoffs.attemptId, live.attemptId));
    };
    const revoked = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: `t2-revoke-${live.attemptId}`,
      attemptId: live.attemptId,
      snapshot: "snap-origin",
      qualificationId: live.qualificationId,
    });
    expect(revoked.status).toBe(200);
    const revokedContracts = await db
      .select()
      .from(technicalContracts)
      .where(eq(technicalContracts.originAttemptId, live.attemptId));
    expect(revokedContracts).toHaveLength(0);
    const revokedKnowledge = await db
      .select()
      .from(knowledgeAcquis)
      .where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
    expect(revokedKnowledge).toHaveLength(0);
    continuityMutationHook.beforeEffect = null;

    const falsified = await executed({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
    });
    const forged = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: `t2-fake-${falsified.attemptId}`,
      attemptId: falsified.attemptId,
      snapshot: "snap-origin",
      qualificationId: "rqual_falsifie",
    });
    expect(forged.status).toBe(200);
    const forgedContracts = await db
      .select()
      .from(technicalContracts)
      .where(eq(technicalContracts.originAttemptId, falsified.attemptId));
    expect(forgedContracts).toHaveLength(0);

    const other = await seedPilotProjectWithCognitiveFiliation("c3-t2-other");
    const foreign = await send({
      pilotId: other.pilotId,
      preparationId: other.preparationId,
      key: `t2-foreign-${attempt.attemptId}`,
      attemptId: attempt.attemptId,
      snapshot: "snap-origin",
    });
    expect(foreign.status).toBe(200);
    expect(continuityConductorObservation.lines?.join("\n") ?? "").toContain("refusée");
    const foreignContracts = await db
      .select()
      .from(technicalContracts)
      .where(eq(technicalContracts.projectId, other.projectId));
    expect(foreignContracts).toHaveLength(0);

    const bare = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: `t2-bare-${attempt.attemptId}`,
    });
    expect(bare.status).toBe(200);
    const stillOrigin = (
      await db.select().from(technicalContracts).where(eq(technicalContracts.id, origin.contractId)).limit(1)
    )[0];
    expect(stillOrigin?.fingerprint).toBe(origin.fingerprint);

    const missing = await executed({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
    });
    await db.delete(realizationHandoffs).where(eq(realizationHandoffs.attemptId, missing.attemptId));
    const unavailable = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: `t2-missing-${missing.attemptId}`,
      attemptId: missing.attemptId,
      snapshot: "snap-origin",
      qualificationId: missing.qualificationId,
    });
    expect(unavailable.status).toBe(200);
    const unavailableLines = continuityConductorObservation.lines?.join("\n") ?? "";
    expect(unavailableLines).toContain("n'est pas disponible");
    expect(unavailableLines).not.toContain("Instruction:");
    const unavailableContracts = await db
      .select()
      .from(technicalContracts)
      .where(eq(technicalContracts.originAttemptId, missing.attemptId));
    expect(unavailableContracts).toHaveLength(0);
  }, 90_000);

  it("T3 gives the conductor the consulted dossier and does not start a new analysis", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("c3-t3");
    const origin = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Instruction propre au contrat consulté"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const qualificationsBefore = await db
      .select({ id: realizationQualifications.id })
      .from(realizationQualifications)
      .where(eq(realizationQualifications.projectId, seeded.projectId));
    const attempt = await executed({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
    });
    const full = analysisFor({
      attemptId: attempt.attemptId,
      qualificationId: attempt.qualificationId,
      fingerprint: origin.fingerprint,
    });
    await db
      .update(realizationQualifications)
      .set({ limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:snap-origin", analysisStorageLine(full)]) })
      .where(eq(realizationQualifications.id, attempt.qualificationId));
    const sent = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: `t3-${attempt.attemptId}`,
      attemptId: attempt.attemptId,
      snapshot: "snap-origin",
      qualificationId: attempt.qualificationId,
    });
    expect(sent.status).toBe(200);
    const lines = continuityConductorObservation.lines?.join("\n") ?? "";
    expect(lines).toContain("Instruction: Instruction propre au contrat consulté");
    expect(lines).toContain("Qualification consultée : PARTIAL");
    expect(lines).toContain("Passation consultée.");
    expect(lines).toContain("Écart anomaly");
    expect(lines).not.toContain(SIM_PROMPTS.C3);
    const without = await executed({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
    });
    const noAnalysis = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: `t3-no-analysis-${without.attemptId}`,
      attemptId: without.attemptId,
      snapshot: "snap-origin",
      qualificationId: without.qualificationId,
    });
    expect(noAnalysis.status).toBe(200);
    const noAnalysisLines = continuityConductorObservation.lines?.join("\n") ?? "";
    expect(noAnalysisLines).toContain("Analyse Nora absente");
    expect(noAnalysisLines).toContain("Instruction: Instruction propre au contrat consulté");
    const partial = await executed({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
    });
    await db.delete(realizationHandoffs).where(eq(realizationHandoffs.attemptId, partial.attemptId));
    await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: `t3-partial-${partial.attemptId}`,
      attemptId: partial.attemptId,
      snapshot: "snap-origin",
    });
    expect(continuityConductorObservation.lines?.join("\n") ?? "").not.toContain("Instruction:");
    const qualificationsAfter = await db
      .select({ id: realizationQualifications.id })
      .from(realizationQualifications)
      .where(eq(realizationQualifications.projectId, seeded.projectId));
    expect(qualificationsAfter).toHaveLength(qualificationsBefore.length + 3);
    const dispatched = await db
      .select()
      .from(effectAttempts)
      .where(and(eq(effectAttempts.projectId, seeded.projectId), eq(effectAttempts.status, "DISPATCHED")));
    expect(dispatched).toHaveLength(0);
  }, 90_000);

  it("T4 capitalizes a corroborated acquisition and refuses a duplicate or a revoked source", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("c3-t4");
    const origin = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Origine acquis"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const decisionsBefore = await db.select().from(humanDecisions).where(eq(humanDecisions.projectId, seeded.projectId));
    const documentsBefore = await db.select().from(documents).where(eq(documents.preparationId, seeded.preparationId));
    const attempt = await executed({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
      rubricsJson: JSON.stringify([
        {
          key: "evaluation",
          content: "satisfied: le critère de reprise est atteint\nnot_satisfied: le périmètre annoncé n'est pas tenu",
          evaluations: [
            {
              criterion: "le critère de reprise est atteint",
              status: "satisfied",
              evidenceRefs: ["proof:reprise"],
              note: "Preuve indépendante vérifiée",
            },
            {
              criterion: "le périmètre annoncé n'est pas tenu",
              status: "not_satisfied",
              evidenceRefs: ["proof:perimetre"],
              note: "Preuve indépendante contraire",
            },
          ],
        },
      ]),
    });
    const reading = analysisFor({
      attemptId: attempt.attemptId,
      qualificationId: attempt.qualificationId,
      fingerprint: origin.fingerprint,
    });
    await db
      .update(realizationQualifications)
      .set({ limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:snap-origin", analysisStorageLine(reading)]) })
      .where(eq(realizationQualifications.id, attempt.qualificationId));
    const sent = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: `t4-${attempt.attemptId}`,
      attemptId: attempt.attemptId,
      snapshot: "snap-origin",
      qualificationId: attempt.qualificationId,
    });
    expect(sent.status).toBe(200);
    const knowledge = await db.select().from(knowledgeAcquis).where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
    const fact = knowledge.find((row) => row.kind === "FACT" && row.statement.includes("critère de reprise"));
    expect(fact?.statement).toContain(attempt.attemptId);
    expect(fact?.statement).toContain("proof:reprise");
    expect(fact?.provenanceJson ?? "").toContain(attempt.qualificationId);
    expect(fact?.provenanceJson ?? "").toContain("snap-origin");
    expect(knowledge.some((row) => row.kind === "HYPOTHESIS" && row.statement.includes("Déclaration non vérifiée"))).toBe(true);
    expect(knowledge.some((row) => row.kind === "FACT" && row.statement.includes("Écart établi"))).toBe(true);
    expect(knowledge.some((row) => row.kind === "FACT" && row.statement.includes("Écart observé"))).toBe(false);
    expect(knowledge.some((row) => row.kind === "HYPOTHESIS" && row.statement.includes("Écart observé"))).toBe(true);
    expect(knowledge.some((row) => row.kind === "LIMIT" && row.statement.includes("Preuve insuffisante"))).toBe(true);
    expect(knowledge.some((row) => row.kind === "RECOMMENDATION")).toBe(true);
    expect(knowledge.some((row) => row.kind === "FACT" && row.statement.includes("affirme une couverture"))).toBe(false);

    const replay = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: `t4-${attempt.attemptId}`,
      attemptId: attempt.attemptId,
      snapshot: "snap-origin",
      qualificationId: attempt.qualificationId,
    });
    expect((await replay.json() as { idempotentReplay?: boolean }).idempotentReplay).toBe(true);
    const again = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: `t4-again-${attempt.attemptId}`,
      attemptId: attempt.attemptId,
      snapshot: "snap-origin",
      qualificationId: attempt.qualificationId,
    });
    expect(again.status).toBe(200);
    const knowledgeAfter = await db.select().from(knowledgeAcquis).where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
    expect(knowledgeAfter).toHaveLength(knowledge.length);

    const revoked = await executed({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
      rubricsJson: JSON.stringify([{ key: "evaluation", content: "satisfied: acquis qui ne doit pas être écrit" }]),
    });
    continuityMutationHook.beforeEffect = async () => {
      await db.delete(realizationHandoffs).where(eq(realizationHandoffs.attemptId, revoked.attemptId));
    };
    await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: `t4-revoked-${revoked.attemptId}`,
      attemptId: revoked.attemptId,
      snapshot: "snap-origin",
      qualificationId: revoked.qualificationId,
    });
    const knowledgeRevoked = await db.select().from(knowledgeAcquis).where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
    expect(knowledgeRevoked.some((row) => row.statement.includes("ne doit pas être écrit"))).toBe(false);
    const decisionsAfter = await db.select().from(humanDecisions).where(eq(humanDecisions.projectId, seeded.projectId));
    expect(decisionsAfter).toHaveLength(decisionsBefore.length);
    const documentsAfter = await db.select().from(documents).where(eq(documents.preparationId, seeded.preparationId));
    expect(documentsAfter).toHaveLength(documentsBefore.length);
    const originAfter = (
      await db.select().from(technicalContracts).where(eq(technicalContracts.id, origin.contractId)).limit(1)
    )[0];
    expect(originAfter?.fingerprint).toBe(origin.fingerprint);
  }, 90_000);

  it("T5 keeps the full criterion and exact refs, then hides them after revocation", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("c3-t5");
    const criterion =
      "le critère de reprise intégral reste lisible au-delà de soixante caractères pour prouver l'absence de troncature";
    const consulted = "une référence seulement consultée ne corrobore pas cet écart de critère";
    const origin = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Instruction propre à la qualification réelle"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const qualified = qualifyCursorRealization({
      contractFingerprint: origin.fingerprint,
      acceptanceCriteria: [criterion, consulted],
      handoffStatus: "RECEIVED",
      reportMarkdown: "Rapport qui ne reprend pas les critères.",
      manifest: { filesCreated: ["src/reprise.ts"], testsDeclared: ["reprise"], testsCaptured: ["reprise"] },
      criterionEvidence: {
        [criterion]: { refs: ["proof:capture-exacte"], verified: true },
        [consulted]: { refs: ["proof:consulted-only"], verified: false },
      },
    });
    const evaluation = qualified.rubrics.find((rubric) => rubric.key === "evaluation");
    expect(evaluation?.evaluations?.find((item) => item.criterion === criterion)?.evidenceRefs).toEqual([
      "proof:capture-exacte",
    ]);
    expect(evaluation?.content ?? "").not.toContain("absence de troncature");
    const attempt = await executed({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
      rubricsJson: JSON.stringify(qualified.rubrics),
    });
    const reading = analysisFor({
      attemptId: attempt.attemptId,
      qualificationId: attempt.qualificationId,
      fingerprint: origin.fingerprint,
    });
    await db
      .update(realizationQualifications)
      .set({ limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:snap-origin", analysisStorageLine(reading)]) })
      .where(eq(realizationQualifications.id, attempt.qualificationId));
    await capitalizeAcquis(seeded.pilotId, seeded.preparationId, {
      statement: "Connaissance indépendante du pilote, hors dossier.",
      kind: "HYPOTHESIS",
      provenance: { sourceKind: "pilot", sourceId: seeded.pilotId, epistemic: "hypothesized" },
    });
    const sent = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: `t5-${attempt.attemptId}`,
      attemptId: attempt.attemptId,
      snapshot: "snap-origin",
      qualificationId: attempt.qualificationId,
    });
    expect(sent.status).toBe(200);
    const stored = await db
      .select()
      .from(knowledgeAcquis)
      .where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
    const fact = stored.find((row) => row.kind === "FACT" && row.statement.includes(criterion));
    expect(fact?.statement).toContain("proof:capture-exacte");
    expect(fact?.statement).toContain("absence de troncature");
    expect(stored.some((row) => row.kind === "FACT" && row.statement.includes(consulted))).toBe(false);
    expect(stored.some((row) => row.kind === "FACT" && row.statement.includes("proof:consulted-only"))).toBe(false);
    expect(stored.some((row) => row.kind === "FACT" && row.statement.includes("Écart observé"))).toBe(false);

    await db.delete(realizationHandoffs).where(eq(realizationHandoffs.attemptId, attempt.attemptId));
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId: seeded.pilotId,
      sessionId: "c3-final",
      authMode: "dev",
    } as never);
    const listed = await getKnowledge(new Request("http://127.0.0.1/knowledge"), {
      params: Promise.resolve({ preparationId: seeded.preparationId }),
    });
    const listedBody = await listed.json();
    expect(JSON.stringify(listedBody)).not.toContain(criterion);
    expect(JSON.stringify(listedBody)).not.toContain("proof:capture-exacte");
    expect(JSON.stringify(listedBody)).toContain("Connaissance indépendante du pilote");
    const context = await selectRelevantKnowledgeContext(
      seeded.pilotId,
      seeded.preparationId,
      "que retenir de cette réalisation",
      { projectId: seeded.projectId },
    );
    expect(context.snippets.join("\n")).not.toContain(criterion);
    const journal = await listProjectKnowledge(seeded.pilotId, seeded.projectId);
    expect(JSON.stringify(journal.acquis)).not.toContain(criterion);
    const replay = await lookup(seeded.pilotId, seeded.preparationId, `t5-${attempt.attemptId}`);
    expect(JSON.stringify(await replay.json())).not.toContain(criterion);
    const messages = await listMessages(seeded.pilotId, seeded.preparationId);
    expect(messages.map((message) => message.content).join("\n")).not.toContain(criterion);
    const stillStored = await db
      .select()
      .from(knowledgeAcquis)
      .where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
    expect(stillStored.some((row) => row.statement.includes(criterion))).toBe(true);
  }, 90_000);

  it("T6 refuses a superseded snapshot during the read and does not mix the two dossiers", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("c3-t6");
    const origin = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("INSTRUCTION_V1_SECRETE"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const attempt = await executed({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
      rubricsJson: JSON.stringify([
        {
          key: "evaluation",
          content: "satisfied: critère de la version un",
          evaluations: [
            {
              criterion: "critère de la version un qui ne doit pas être capitalisé après divergence",
              status: "satisfied",
              evidenceRefs: ["proof:version-un"],
              note: "Preuve indépendante vérifiée",
            },
          ],
        },
      ]),
    });
    continuityMutationHook.beforeRead = async () => {
      await db
        .update(realizationQualifications)
        .set({
          limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:snap-v2"]),
          rubricsJson: JSON.stringify([
            {
              key: "evaluation",
              evaluations: [
                {
                  criterion: "critère de la version deux qui ne doit pas remplacer la sélection",
                  status: "satisfied",
                  evidenceRefs: ["proof:version-deux"],
                  note: "Preuve indépendante vérifiée",
                },
              ],
            },
          ]),
        })
        .where(eq(realizationQualifications.id, attempt.qualificationId));
    };
    const sent = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: `t6-${attempt.attemptId}`,
      attemptId: attempt.attemptId,
      snapshot: "snap-origin",
      qualificationId: attempt.qualificationId,
    });
    expect(sent.status).toBe(200);
    const lines = continuityConductorObservation.lines?.join("\n") ?? "";
    expect(lines).not.toContain("INSTRUCTION_V1_SECRETE");
    expect(lines).not.toContain("version deux");
    expect(lines).toContain("n'est plus le snapshot courant");
    const refused = await readAuthorizedContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: attempt.attemptId,
      snapshotRef: "snap-origin",
      budget: { remainingCalls: 2, remainingChars: 4_000 },
    });
    expect(refused.coverage).toBe("DENIED");
    expect("reason" in refused ? refused.reason : "").toBe("SNAPSHOT_DIVERGED");
    expect(refused.content).toBeNull();
    const after = await db
      .select()
      .from(knowledgeAcquis)
      .where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
    expect(after.some((row) => row.statement.includes("version un") || row.statement.includes("version deux"))).toBe(false);
  }, 90_000);

  it("S1 hides a reformulated reply after the source is revoked", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("c4-s1");
    const criterion =
      "le critère source exact ne doit pas être recopié dans la reformulation du tour";
    const paraphrase =
      "Le constat du dossier joint se confirme par la pièce capturée, sans que je reprenne son libellé.";
    const origin = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Instruction de la source autorisée"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const qualified = qualifyCursorRealization({
      contractFingerprint: origin.fingerprint,
      acceptanceCriteria: [criterion],
      handoffStatus: "RECEIVED",
      reportMarkdown: "Rapport qui ne contient pas la reformulation.",
      manifest: { filesCreated: ["src/reprise.ts"], testsDeclared: ["reprise"], testsCaptured: ["reprise"] },
      criterionEvidence: { [criterion]: { refs: ["proof:capture-exacte"], verified: true } },
    });
    const attempt = await executed({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
      rubricsJson: JSON.stringify(qualified.rubrics),
    });
    await capitalizeAcquis(seeded.pilotId, seeded.preparationId, {
      statement: "Connaissance indépendante du pilote, hors dossier.",
      kind: "HYPOTHESIS",
      provenance: { sourceKind: "pilot", sourceId: seeded.pilotId, epistemic: "hypothesized" },
    });
    const contractsBefore = await db
      .select({ id: technicalContracts.id })
      .from(technicalContracts)
      .where(eq(technicalContracts.projectId, seeded.projectId));
    const sent = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: `s1-${attempt.attemptId}`,
      attemptId: attempt.attemptId,
      snapshot: "snap-origin",
      qualificationId: attempt.qualificationId,
      content: SIM_PROMPTS.C4S,
    });
    expect(sent.status).toBe(200);
    const independent = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: `s1-independent-${attempt.attemptId}`,
      content: SIM_PROMPTS.S1,
    });
    expect(independent.status).toBe(200);
    const before = await listMessages(seeded.pilotId, seeded.preparationId);
    expect(before.map((message) => message.content).join("\n")).toContain(paraphrase);
    await db.delete(realizationHandoffs).where(eq(realizationHandoffs.attemptId, attempt.attemptId));
    const listed = await listMessages(seeded.pilotId, seeded.preparationId);
    const visible = listed.map((message) => message.content).join("\n");
    expect(visible).not.toContain(paraphrase);
    expect(visible).not.toContain(criterion);
    expect(visible).toContain("déploiement progressif");
    expect(visible).not.toContain("vagues successives");
    const stored = await db.select({ content: messages.content }).from(messages);
    expect(stored.some((row) => row.content.includes(paraphrase))).toBe(true);
    const replay = await lookup(seeded.pilotId, seeded.preparationId, `s1-${attempt.attemptId}`);
    expect(JSON.stringify(await replay.json())).not.toContain(paraphrase);
    const context = await selectRelevantKnowledgeContext(
      seeded.pilotId,
      seeded.preparationId,
      "que retenir",
      { projectId: seeded.projectId },
    );
    expect(context.snippets.join("\n")).not.toContain(paraphrase);
    expect(context.snippets.join("\n")).not.toContain(criterion);
    expect(context.snippets.join("\n")).toContain("Connaissance indépendante du pilote");
    const contractsAfter = await db
      .select({ id: technicalContracts.id })
      .from(technicalContracts)
      .where(eq(technicalContracts.projectId, seeded.projectId));
    expect(contractsAfter).toHaveLength(contractsBefore.length);
  }, 90_000);

  it("T4 hides an indirect dependency and keeps an independent turn", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("c4-t4");
    const criterion = "critère source qui ne doit pas réapparaître après révocation";
    const direct =
      "Le constat du dossier joint se confirme par la pièce capturée, sans que je reprenne son libellé.";
    const indirect =
      "La suite s'appuie sur le constat déjà établi pour le dossier, sans nouvelle pièce jointe.";
    const fromKnowledge =
      "Cette reprise sélectionne l'acquis dérivé du dossier, sans pièce jointe nouvelle.";
    const independent =
      "Ce message traite d'un sujet indépendant et n'utilise aucun dossier de réalisation.";
    const origin = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Instruction de la source autorisée"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const qualified = qualifyCursorRealization({
      contractFingerprint: origin.fingerprint,
      acceptanceCriteria: [criterion],
      handoffStatus: "RECEIVED",
      reportMarkdown: "Rapport qui ne contient pas la reformulation.",
      manifest: { filesCreated: ["src/reprise.ts"], testsDeclared: ["reprise"], testsCaptured: ["reprise"] },
      criterionEvidence: { [criterion]: { refs: ["proof:capture-exacte"], verified: true } },
    });
    const attempt = await executed({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
      rubricsJson: JSON.stringify(qualified.rubrics),
    });
    await capitalizeAcquis(seeded.pilotId, seeded.preparationId, {
      statement: "Connaissance indépendante du pilote, hors dossier.",
      kind: "HYPOTHESIS",
      provenance: { sourceKind: "pilot", sourceId: seeded.pilotId, epistemic: "hypothesized" },
    });
    const attached = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: `t4-a-${attempt.attemptId}`,
      attemptId: attempt.attemptId,
      snapshot: "snap-origin",
      qualificationId: attempt.qualificationId,
      content: SIM_PROMPTS.C4S,
    });
    expect(attached.status).toBe(200);
    const continued = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: `t4-b-${attempt.attemptId}`,
      content: SIM_PROMPTS.C4I,
    });
    expect(continued.status).toBe(200);
    const other = await openOrCreatePreparation(seeded.pilotId);
    const separate = await send({
      pilotId: seeded.pilotId,
      preparationId: other.id,
      key: `t4-c-${attempt.attemptId}`,
      content: SIM_PROMPTS.C4N,
    });
    expect(separate.status).toBe(200);
    await capitalizeAcquis(seeded.pilotId, seeded.preparationId, {
      statement: "Acquis dérivé de la réalisation, distinct de la connaissance du pilote.",
      kind: "HYPOTHESIS",
      provenance: {
        sourceKind: "nora",
        sourceId: attempt.attemptId,
        contributionKind: "nora_analysis",
        epistemic: "limited",
      },
    });
    const throughKnowledge = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: `t4-k-${attempt.attemptId}`,
      content: SIM_PROMPTS.C4K,
    });
    expect(throughKnowledge.status).toBe(200);
    continuityMutationHook.beforeProjection = async () => {
      await db.delete(realizationHandoffs).where(eq(realizationHandoffs.attemptId, attempt.attemptId));
    };
    const during = await send({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      key: `t4-during-${attempt.attemptId}`,
      attemptId: attempt.attemptId,
      snapshot: "snap-origin",
      qualificationId: attempt.qualificationId,
      content: SIM_PROMPTS.C4S,
    });
    expect(during.status).toBe(200);
    expect(JSON.stringify(await during.json())).not.toContain(direct);
    const storedDuring = await db.select({ content: messages.content }).from(messages);
    expect(storedDuring.some((row) => row.content.includes(direct))).toBe(true);
    const listed = await listMessages(seeded.pilotId, seeded.preparationId);
    const visible = listed.map((message) => message.content).join("\n");
    expect(visible).not.toContain(direct);
    expect(visible).not.toContain(indirect);
    expect(visible).not.toContain(fromKnowledge);
    expect(visible).not.toContain(criterion);
    expect(visible).not.toContain(independent);
    const otherVisible = (await listMessages(seeded.pilotId, other.id))
      .map((message) => message.content)
      .join("\n");
    expect(otherVisible).toContain(independent);
    const replay = await lookup(seeded.pilotId, seeded.preparationId, `t4-b-${attempt.attemptId}`);
    expect(JSON.stringify(await replay.json())).not.toContain(indirect);
    const context = await selectRelevantKnowledgeContext(
      seeded.pilotId,
      seeded.preparationId,
      "que retenir",
      { projectId: seeded.projectId },
    );
    expect(context.snippets.join("\n")).not.toContain("Acquis dérivé de la réalisation");
    expect(context.snippets.join("\n")).toContain("Connaissance indépendante du pilote");
  }, 120_000);

  it("R02 keeps a transitive dependency after the source turn leaves the window", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("c4-r02");
    const direct =
      "Le constat du dossier joint se confirme par la pièce capturée, sans que je reprenne son libellé.";
    const derived =
      "La suite s'appuie sur le constat déjà établi pour le dossier, sans nouvelle pièce jointe.";
    const filler = "Étape intermédiaire qui s'appuie sur la réponse dérivée déjà présente.";
    const conclusion =
      "La conclusion reprend la réponse dérivée après la sortie du dossier d'origine.";
    const independent =
      "Ce message traite d'un sujet indépendant et n'utilise aucun dossier de réalisation.";
    const origin = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Instruction de la source transitive"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const qualified = qualifyCursorRealization({
      contractFingerprint: origin.fingerprint,
      acceptanceCriteria: ["critère de la chaîne transitive"],
      handoffStatus: "RECEIVED",
      reportMarkdown: "Rapport de la chaîne transitive.",
      manifest: { filesCreated: ["src/chaine.ts"], testsDeclared: ["chaine"], testsCaptured: ["chaine"] },
      criterionEvidence: { "critère de la chaîne transitive": { refs: ["proof:chaine"], verified: true } },
    });
    const attempt = await executed({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
      rubricsJson: JSON.stringify(qualified.rubrics),
    });
    const base = {
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
    };
    expect((await send({
      ...base,
      key: `r02-a-${attempt.attemptId}`,
      attemptId: attempt.attemptId,
      snapshot: "snap-origin",
      qualificationId: attempt.qualificationId,
      content: SIM_PROMPTS.C4S,
    })).status).toBe(200);
    expect((await send({ ...base, key: `r02-b-${attempt.attemptId}`, content: SIM_PROMPTS.C4I })).status).toBe(200);
    expect((await send({ ...base, key: `r02-f1-${attempt.attemptId}`, content: SIM_PROMPTS.C4F })).status).toBe(200);
    expect((await send({ ...base, key: `r02-f2-${attempt.attemptId}`, content: SIM_PROMPTS.C4F })).status).toBe(200);
    const acquired = await db
      .select({ id: knowledgeAcquis.id, provenanceJson: knowledgeAcquis.provenanceJson })
      .from(knowledgeAcquis)
      .where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
    for (const row of acquired) {
      if (row.provenanceJson.includes(attempt.attemptId)) {
        await db.delete(knowledgeAcquis).where(eq(knowledgeAcquis.id, row.id));
      }
    }
    const knowledge = await selectRelevantKnowledgeContext(
      seeded.pilotId,
      seeded.preparationId,
      SIM_PROMPTS.C4C,
      { projectId: seeded.projectId },
    );
    expect(knowledge.mobilizedRealizationAttemptIds).not.toContain(attempt.attemptId);
    expect((await send({ ...base, key: `r02-c-${attempt.attemptId}`, content: SIM_PROMPTS.C4C })).status).toBe(200);
    const transmitted = (continuityConductorObservation.lines ?? []).join("\n");
    expect(transmitted).not.toContain(direct);
    expect(transmitted).toContain(derived);
    const [stored] = await db
      .select({ resultJson: conversationTurnCommands.resultJson })
      .from(conversationTurnCommands)
      .where(eq(conversationTurnCommands.clientTurnKey, `r02-c-${attempt.attemptId}`));
    const parsed = JSON.parse(stored?.resultJson ?? "{}") as {
      mobilizedAttemptIds?: string[];
      realizationSelection?: string | null;
    };
    expect(parsed.mobilizedAttemptIds).toContain(attempt.attemptId);
    expect(parsed.realizationSelection ?? "").not.toContain(attempt.attemptId);
    const preserved = await db.select({ content: messages.content }).from(messages);
    expect(preserved.some((row) => row.content.includes(conclusion))).toBe(true);
    await db.delete(realizationHandoffs).where(eq(realizationHandoffs.attemptId, attempt.attemptId));
    const visible = (await listMessages(seeded.pilotId, seeded.preparationId)).map((message) => message.content).join("\n");
    expect(visible).not.toContain(direct);
    expect(visible).not.toContain(derived);
    expect(visible).not.toContain(filler);
    expect(visible).not.toContain(conclusion);
    const replay = await lookup(seeded.pilotId, seeded.preparationId, `r02-c-${attempt.attemptId}`);
    expect(JSON.stringify(await replay.json())).not.toContain(conclusion);
    const separate = await openOrCreatePreparation(seeded.pilotId);
    expect((await send({
      pilotId: seeded.pilotId,
      preparationId: separate.id,
      key: `r02-n-${attempt.attemptId}`,
      content: SIM_PROMPTS.C4N,
    })).status).toBe(200);
    const separateVisible = (await listMessages(seeded.pilotId, separate.id)).map((message) => message.content).join("\n");
    expect(separateVisible).toContain(independent);
    expect((continuityConductorObservation.lines ?? []).join("\n")).not.toContain(conclusion);
    expect((continuityConductorObservation.lines ?? []).join("\n")).not.toContain(direct);
  }, 180_000);
});
