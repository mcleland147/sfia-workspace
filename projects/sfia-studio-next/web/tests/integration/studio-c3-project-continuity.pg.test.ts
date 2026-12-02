/**
 * C3 — the message route resolves a realization and the existing
 * contract owner keeps the filiation. The provider boundary is simulated.
 */
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, humanDecisions, knowledgeAcquis, realizationHandoffs, realizationQualifications, technicalContracts } from "@/db/schema";
import { postUserMessageAndNora } from "@/domains/conversation/service";
import { SIM_PROMPTS } from "@/domains/conversation/provider-simulated-qualification";
import { closeRealizationIntervention } from "@/domains/execution/realization-continuity";
import { createTechnicalContract } from "@/domains/execution/technical-contract";
import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
import type { TechnicalContractBody } from "@/domains/execution/types";
import { resolveRealizationContinuityContext } from "@/domains/conversation/realization-continuity-context";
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
}) {
  const id = newId("efx");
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
  await db.insert(realizationQualifications).values({
    id: qualificationId,
    attemptId: id,
    projectId: input.projectId,
    pilotId: input.pilotId,
    status: "RECORDED",
    rubricsJson: "[]",
    verdict: "PARTIAL",
    limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:snap-origin"]),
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

describe("project continuity from a realization", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
    process.env.STUDIO_LANE = "DEV";
    process.env.STUDIO_NORA_SIMULATED_PROVIDER = "1";
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    delete process.env.OPENAI_API_KEY;
    delete process.env.SFIA_REALIZATION_ANALYSIS_LIVE;
  });

  afterEach(() => {
    delete process.env.SFIA_REALIZATION_ANALYSIS_REPLY;
  });

  it("resolves the selected dossier, capitalizes once, and files a corrective contract", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("c3-continuity");
    const origin = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Origine"),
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
    const attemptId = attempt.attemptId;
    const analysis: RealizationAnalysis = {
      version: 1,
      snapshotRef: "snap-origin",
      qualificationId: attempt.qualificationId,
      attemptId,
      contractFingerprint: origin.fingerprint,
      opinion: "reserved",
      objective: "Lire le bilan",
      summary: "Un écart est établi. Un déclaratif ne devient pas un acquis.",
      works: [],
      appreciation: "Avis consultatif.",
      criteriaLimits: [],
      gaps: [
        {
          title: "Écart établi",
          nature: "anomaly",
          criterion: null,
          finding: "Le comportement observé ne correspond pas au critère.",
          refs: [],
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
    await db
      .update(realizationQualifications)
      .set({
        limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:snap-origin", analysisStorageLine(analysis)]),
      })
      .where(eq(realizationQualifications.id, attempt.qualificationId));
    const otherProject = await seedPilotProjectWithCognitiveFiliation("c3-other");
    const denied = await resolveRealizationContinuityContext({
      pilotId: otherProject.pilotId,
      projectId: otherProject.projectId,
      attemptId,
    });
    expect(denied.status).toBe("denied");
    const stale = await resolveRealizationContinuityContext({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId,
      observedSnapshotRef: "snap-replaced",
    });
    expect(stale.status).toBe("requalified");
    expect(stale.summary).toBeNull();
    const selected = await resolveRealizationContinuityContext({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId,
      observedSnapshotRef: "snap-origin",
    });
    expect(selected.status).toBe("authorized");
    expect(selected.contractId).toBe(origin.contractId);
    expect(selected.contractVersion).toBe(origin.version);
    expect(selected.interventionId).toBe(origin.interventionId);
    expect(selected.analysisAvailable).toBe(true);
    expect(selected.summary).toContain("écart est établi");

    const decisionsBefore = await db.select().from(humanDecisions).where(eq(humanDecisions.projectId, seeded.projectId));
    const prompt = SIM_PROMPTS.C3;
    const turnKey = `c3-${attemptId}`;
    const first = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, prompt, {
      clientTurnKey: turnKey,
      realizationAttachment: { attemptId, observedSnapshotRef: "snap-origin" },
    });
    expect(first.status).toBe("COMPLETE");
    const corrective = (
      await db
        .select()
        .from(technicalContracts)
        .where(eq(technicalContracts.correctsContractId, origin.contractId))
    )[0];
    expect(corrective?.originAttemptId).toBe(attemptId);
    expect(corrective?.interventionId).toBe(origin.interventionId);
    expect(corrective?.status).toBe("DRAFT");
    const originAfter = (
      await db.select().from(technicalContracts).where(eq(technicalContracts.id, origin.contractId)).limit(1)
    )[0]!;
    expect(originAfter.fingerprint).toBe(origin.fingerprint);
    const dispatched = await db
      .select()
      .from(effectAttempts)
      .where(and(eq(effectAttempts.projectId, seeded.projectId), eq(effectAttempts.status, "DISPATCHED")));
    expect(dispatched).toHaveLength(0);
    const knowledge = await db
      .select()
      .from(knowledgeAcquis)
      .where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
    expect(knowledge.some((row) => row.kind === "HYPOTHESIS" && row.statement.includes("Écart établi"))).toBe(true);
    expect(knowledge.some((row) => row.kind === "LIMIT" && row.statement.includes("Preuve insuffisante"))).toBe(true);
    expect(knowledge.some((row) => row.kind === "RECOMMENDATION")).toBe(true);
    expect(knowledge.every((row) => row.kind !== "FACT")).toBe(true);

    const replay = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, prompt, {
      clientTurnKey: turnKey,
      realizationAttachment: { attemptId, observedSnapshotRef: "snap-origin" },
    });
    expect(replay.idempotentReplay).toBe(true);
    const knowledgeAfter = await db
      .select()
      .from(knowledgeAcquis)
      .where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
    expect(knowledgeAfter).toHaveLength(knowledge.length);
    const decisionsAfter = await db.select().from(humanDecisions).where(eq(humanDecisions.projectId, seeded.projectId));
    expect(decisionsAfter).toHaveLength(decisionsBefore.length);

    const second = await executed({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
    });
    const other = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, prompt, {
      clientTurnKey: `c3-other-${second.attemptId}`,
      realizationAttachment: { attemptId: second.attemptId, observedSnapshotRef: "snap-origin" },
    });
    expect(other.idempotentReplay).not.toBe(true);
    const secondContract = (
      await db
        .select()
        .from(technicalContracts)
        .where(eq(technicalContracts.originAttemptId, second.attemptId))
    )[0];
    expect(secondContract?.correctsContractId).toBe(origin.contractId);
    expect(secondContract?.id).not.toBe(corrective?.id);
  }, 60_000);

  it("does not prepare a corrective contract on a closed intervention", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("c3-closed");
    const origin = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Clos"),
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
    const attemptId = attempt.attemptId;
    const analysis: RealizationAnalysis = {
      version: 1,
      snapshotRef: "snap-origin",
      qualificationId: attempt.qualificationId,
      attemptId,
      contractFingerprint: origin.fingerprint,
      opinion: "reserved",
      objective: "Lire le bilan",
      summary: "Un écart est établi. Un déclaratif ne devient pas un acquis.",
      works: [],
      appreciation: "Avis consultatif.",
      criteriaLimits: [],
      gaps: [
        {
          title: "Écart établi",
          nature: "anomaly",
          criterion: null,
          finding: "Le comportement observé ne correspond pas au critère.",
          refs: [],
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
    await db
      .update(realizationQualifications)
      .set({
        limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:snap-origin", analysisStorageLine(analysis)]),
      })
      .where(eq(realizationQualifications.id, attempt.qualificationId));
    await closeRealizationIntervention({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      interventionId: origin.interventionId!,
      note: "Clôture du Pilote",
    });
    await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, SIM_PROMPTS.C3, {
      clientTurnKey: `c3-closed-${attemptId}`,
      realizationAttachment: { attemptId, observedSnapshotRef: "snap-origin" },
    });
    const created = await db
      .select()
      .from(technicalContracts)
      .where(eq(technicalContracts.correctsContractId, origin.contractId));
    expect(created).toHaveLength(0);
  }, 60_000);
});
