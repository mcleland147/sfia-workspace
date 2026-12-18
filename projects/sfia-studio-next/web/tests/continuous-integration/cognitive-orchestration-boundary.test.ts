/**
 * Provider boundary only. The conductor, D8 readers and Git provenance stay real.
 */
import { eq } from "drizzle-orm";
import { describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { authorizedRepositories, effectAttempts, integrationAuthorizations, realizationInterventions, realizationQualifications, technicalContracts } from "@/db/schema";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import { noteGitToolSource } from "@/domains/conversation/git-activity-note";
import type { NoraGenerateInput, NoraGenerateResult } from "@/domains/conversation/nora-adapter";
import { unavailableQualification } from "@/domains/conversation/semantic-qualification";
import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
import { readSdkOriginalReport } from "@/domains/proofs/d8-evidence-read";
import {
  analyzePersistedRealization,
  parseRealizationAnalysis,
} from "@/domains/proofs/realization-analysis";
import { attachRepositoryToProject } from "@/domains/integrations/project-link-service";
import { readGitCommit } from "@/domains/integrations/resource-service";
import { newId } from "@/lib/ids";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";

function shell(input: NoraGenerateInput, patch: Partial<NoraGenerateResult>): NoraGenerateResult {
  const policy = buildCognitivePolicy(input.userText || "avis");
  return {
    generationId: newId("gen"),
    mode: "openai-agents-sdk-live",
    status: "COMPLETE",
    content: "",
    policy,
    modelRequested: policy.modelRequested,
    modelApplied: null,
    effortRequested: policy.effortRequested,
    effortApplied: null,
    attempts: [{
      attemptId: newId("nat"),
      kind: "non_stream",
      outcome: "SUCCESS",
      providerContacted: "YES",
    }],
    toolCallsObserved: 0,
    d4CharsReturned: 0,
    observedToolSources: [],
    qualification: unavailableQualification("CI_BOUNDARY", "avis"),
    ...patch,
  };
}

describe("realization avis through the real conductor", () => {
  it("records executed tools, refuses a declared source, and does not substitute an outage", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("Avis conducteur");
    const attemptId = newId("efx");
    const contractId = newId("tctr");
    const interventionId = newId("riv");
    const now = new Date();
    await db.insert(realizationInterventions).values({
      id: interventionId,
      projectId: seeded.projectId,
      ownerPilotId: seeded.pilotId,
      title: "Avis",
      objective: "qualifier",
    });
    await db.insert(technicalContracts).values({
      id: contractId,
      projectId: seeded.projectId,
      pilotId: seeded.pilotId,
      interventionId,
      contractKey: "avis",
      version: 1,
      fingerprint: "fp-avis",
      status: "READY",
      title: "Avis",
      instructionText: "Exposer le traitement",
      acceptanceJson: JSON.stringify({ criteria: ["critere"], expectedProofs: ["fichier"] }),
      exclusionsJson: "[]",
      createdAt: now,
      updatedAt: now,
    });
    await db.insert(effectAttempts).values({
      id: attemptId,
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      kind: "CURSOR_EXECUTION",
      status: "COMPLETED",
      correlationKey: `avis-${attemptId}`,
      fingerprint: "fp-avis",
      planJson: JSON.stringify({
        kind: "CURSOR_EXECUTION",
        contractId,
        contractVersion: 1,
        contractFingerprint: "fp-avis",
        preparationId: seeded.preparationId,
        effectProviderMode: "SCRIPTED",
      }),
      resultJson: JSON.stringify({
        terminalStatus: "finished",
        sdkOriginalReport: { originalText: "Rapport SDK : traitement présent, test annoncé PASS." },
      }),
      createdAt: now,
      updatedAt: now,
    });
    const authorizationId = newId("auth");
    const repositoryId = newId("repo");
    await db.insert(integrationAuthorizations).values({
      id: authorizationId,
      pilotId: seeded.pilotId,
      status: "CONNECTED",
      accountLogin: "synthetic",
    });
    await db.insert(authorizedRepositories).values({
      id: repositoryId,
      pilotId: seeded.pilotId,
      authorizationId,
      owner: "synthetic",
      name: "studio",
      fullName: "synthetic/studio",
    });
    const link = await attachRepositoryToProject(seeded.pilotId, seeded.projectId, repositoryId);
    expect(link.status === "ATTACHED" || link.status === "ALREADY_ATTACHED").toBe(true);

    const unavailable = await analyzePersistedRealization({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId,
      generateReply: async (input) => shell(input, {
        mode: "deterministic-fixture",
        status: "FAILED",
        content: "",
        attempts: [],
      }),
    });
    expect(unavailable.attached).toBe(false);
    expect(unavailable.reason).toBe("COGNITIVE_PROVIDER_UNAVAILABLE");

    const interrupted = await analyzePersistedRealization({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId,
      generateReply: async (input) => shell(input, {
        status: "INTERRUPTED",
        content: "interrompu",
        attempts: [{ attemptId: newId("nat"), kind: "non_stream", outcome: "INTERRUPTED", providerContacted: "YES" }],
      }),
    });
    expect(interrupted.attached).toBe(false);
    expect(interrupted.reason).toBe("COGNITIVE_TURN_INTERRUPTED");

    let executed: string[] = [];
    const admitted = await analyzePersistedRealization({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId,
      generateReply: async (input) => {
        const journal = createToolSourceJournal();
        const sdk = await readSdkOriginalReport({
          pilotId: seeded.pilotId,
          projectId: seeded.projectId,
          attemptId,
          budget: { remainingCalls: 4, remainingChars: 8000 },
          sourceJournal: journal,
        });
        expect(String(sdk.content ?? "")).toContain("annoncé PASS");
        const commit = await readGitCommit({
          pilotId: seeded.pilotId,
          projectId: seeded.projectId,
          repositoryId,
          ref: "main",
        });
        noteGitToolSource({ sourceJournal: journal }, {
          operation: "read_git_commit",
          ref: `git-commit:${commit.sha}`,
          coverage: commit.status === "AVAILABLE" ? "CONSULTED" : "DENIED",
          sha: commit.sha,
          notes: "commit scripted",
        });
        noteGitToolSource({ sourceJournal: journal }, {
          operation: "read_git_file",
          ref: "git-file:synthetic/studio:absent.md@main",
          coverage: "DENIED",
          notes: "refus de lecture",
        });
        executed = journal.observedThisTurn.map((entry) => entry.executedOperation ?? "");
        const consulted = journal.observedThisTurn
          .filter((entry) => entry.coverage === "CONSULTED")
          .map((entry) => entry.ref);
        return shell(input, {
          content: JSON.stringify({
            opinion: "reserved",
            objective: "Qualifier",
            summary: "Le rapport SDK a été lu. Le fichier refusé n'est pas une source.",
            works: [],
            appreciation: "Avis consultatif.",
            gaps: [],
            impacts: [],
            recommendations: [],
            consultedRefs: consulted,
          }),
          observedToolSources: journal.observedThisTurn,
          toolCallsObserved: journal.observedThisTurn.length,
        });
      },
    });
    expect(executed).toContain("read_sdk_original_report");
    expect(executed).toContain("read_git_commit");
    expect(executed).toContain("read_git_file");
    expect(admitted.attached).toBe(true);
    expect(admitted.analysis?.provenance).toBe("NORA_COGNITIVE");
    expect(admitted.analysis?.consultedRefs.some((ref) => ref.startsWith("sdk-report:"))).toBe(true);
    expect(admitted.analysis?.consultedRefs.some((ref) => ref.includes("absent.md"))).toBe(false);

    const invented = await analyzePersistedRealization({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId,
      generateReply: async (input) => shell(input, {
        content: JSON.stringify({
          opinion: "favorable",
          objective: "Qualifier",
          summary: "Source seulement déclarée.",
          consultedRefs: ["git-file:synthetic/studio:invented.md@main"],
        }),
        observedToolSources: [],
      }),
    });
    expect(invented.attached).toBe(false);
    expect(invented.reason).toBe("NORA_OPINION_ALREADY_ATTACHED");
    const stored = (
      await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1)
    )[0]!;
    expect(parseRealizationAnalysis(stored.limitsJson)?.provenance).toBe("NORA_COGNITIVE");
  }, 60_000);
});
