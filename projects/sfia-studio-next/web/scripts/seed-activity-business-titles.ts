/**
 * Seed one project with a real bilan, SDK report and handoff, plus a prior
 * untitled observation of those same sources. Prints ids only.
 */
import { config } from "dotenv";
import path from "node:path";
import { prepareVitestMutativeDatabaseUrl } from "../src/lib/e2e-pg-gate";

config({ path: path.resolve(__dirname, "../.env.local") });
process.env.DATABASE_URL = prepareVitestMutativeDatabaseUrl(process.env.DATABASE_URL);
process.env.STUDIO_LANE = "DEV";

const projectId = process.argv[2]?.trim();
if (!projectId) {
  console.error("project id required");
  process.exit(2);
}

const TITLE = "Investigation de la chaîne d'autorité";

async function main() {
  const { eq } = await import("drizzle-orm");
  const { db } = await import("../src/db/client");
  const {
    cognitiveWorks,
    conversations,
    effectAttempts,
    projects,
    realizationHandoffs,
    realizationInterventions,
    technicalContracts,
    conversationTurnCommands,
  } = await import("../src/db/schema");
  const { newId } = await import("../src/lib/ids");
  const { fingerprintBilanAdmission, writeRealizationBilan } = await import("../src/domains/proofs/realization-bilan");
  const { createEmptyInvestigation } = await import("../src/domains/conversation/investigation-state");
  const { createToolSourceJournal } = await import("../src/domains/conversation/tool-source-journal");
  const { listProjectRealizations, readRecordedRealization } = await import("../src/domains/conversation/realization-discovery-tools");
  const { readRealizationBilanPage } = await import("../src/domains/conversation/realization-bilan-tool");

  const project = (await db.select().from(projects).where(eq(projects.id, projectId)))[0];
  if (!project) throw new Error("project missing");
  const conversation = (await db.select().from(conversations).where(eq(conversations.projectId, projectId)))[0];
  if (!conversation) throw new Error("conversation missing");

  const interventionId = newId("rint");
  await db.insert(realizationInterventions).values({
    id: interventionId,
    projectId,
    ownerPilotId: project.ownerPilotId,
    title: "Intervention",
    objective: "Titre métier",
  });
  const contractId = newId("tctr");
  const fingerprint = "c".repeat(64);
  await db.insert(technicalContracts).values({
    id: contractId,
    projectId,
    pilotId: project.ownerPilotId,
    interventionId,
    contractKey: newId("rctr"),
    version: 1,
    fingerprint,
    status: "READY",
    title: TITLE,
    instructionText: "Lire le contrat.",
  });
  const attemptId = newId("efx");
  await db.insert(effectAttempts).values({
    id: attemptId,
    pilotId: project.ownerPilotId,
    projectId,
    kind: "CURSOR_EXECUTION",
    status: "COMPLETED",
    correlationKey: newId("corr"),
    fingerprint: "f".repeat(16),
    planJson: JSON.stringify({
      kind: "CURSOR_EXECUTION",
      effectProviderMode: "SCRIPTED",
      contractId,
      contractVersion: 1,
      contractFingerprint: fingerprint,
    }),
    resultJson: JSON.stringify({
      sdkOriginalReport: { originalText: "Rapport SDK de qualification.", parseStatus: "ok" },
    }),
  });
  await db.insert(realizationHandoffs).values({
    id: newId("rho"),
    attemptId,
    projectId,
    pilotId: project.ownerPilotId,
    contractId,
    contractVersion: 1,
    contractFingerprint: fingerprint,
    status: "RECEIVED",
    reportMarkdown: "Review Handoff de qualification.",
    manifestJson: JSON.stringify({ filesCreated: [] }),
    integrityHash: "hash-handoff",
  });

  const commandId = newId("tcmd");
  const ownerToken = newId("own");
  const write = {
    operation: "create" as const,
    synthesis: "Synthèse courte.",
    analysis: "Analyse détaillée.",
    gaps: "Une réserve.",
    impact: "Impact limité.",
    recommendation: "Poursuivre.",
  };
  await db.insert(conversationTurnCommands).values({
    id: commandId,
    conversationId: conversation.id,
    ownerPilotId: project.ownerPilotId,
    clientTurnKey: commandId,
    requestFingerprint: commandId,
    operationId: newId("op"),
    status: "RUNNING",
    ownerToken,
    resultJson: JSON.stringify({
      canonicalBilanOperation: {
        commandId,
        attemptId,
        operation: write.operation,
        write,
        fingerprint: fingerprintBilanAdmission({ attemptId, operation: write.operation, write }),
      },
    }),
  });
  const written = await writeRealizationBilan({
    pilotId: project.ownerPilotId,
    projectId,
    attemptId,
    write,
    turnFence: { commandId, ownerToken },
    operationAnchor: commandId,
  });
  if (written.result !== "created") {
    throw new Error(`bilan ${written.result}${"reason" in written ? ` ${written.reason}` : ""}`);
  }
  await db.update(conversationTurnCommands).set({ status: "COMPLETE" }).where(eq(conversationTurnCommands.id, commandId));

  const journal = createToolSourceJournal();
  const budget = { remainingCalls: 16, remainingChars: 40_000 };
  await listProjectRealizations({ pilotId: project.ownerPilotId, projectId, journal, budget });
  for (const section of ["index", "synthesis", "analysis", "gaps", "impact", "recommendation"] as const) {
    await readRealizationBilanPage({
      pilotId: project.ownerPilotId,
      projectId,
      attemptId,
      section,
      journal,
      budget,
    });
  }
  await readRecordedRealization({ pilotId: project.ownerPilotId, projectId, attemptId, part: "sdk", journal, budget });
  await readRecordedRealization({ pilotId: project.ownerPilotId, projectId, attemptId, part: "handoff", journal, budget });

  const state = createEmptyInvestigation("Consultation des pièces enregistrées");
  state.sources = journal.entries.map((entry) => ({ ...entry, title: undefined }));
  await db.insert(cognitiveWorks).values({
    id: newId("cgw"),
    ownerPilotId: project.ownerPilotId,
    preparationId: conversation.preparationId,
    projectId,
    conversationId: conversation.id,
    status: "OPEN",
    revision: 1,
    objective: "Consultation des pièces enregistrées",
    expectedOutcome: "",
    stateJson: JSON.stringify(state),
    resourcesJson: JSON.stringify({ segmentCalls: 0, webCalls: 0, durationMs: 0, limits: [] }),
    productionJson: JSON.stringify({ kind: "NONE", status: "IDLE", parts: [] }),
  });

  console.log(JSON.stringify({ projectId, attemptId, title: TITLE, priorSources: state.sources.length }));
}

main().then(() => process.exit(0)).catch((error) => {
  console.error(error instanceof Error ? error.message : "seed failed");
  process.exit(1);
});
