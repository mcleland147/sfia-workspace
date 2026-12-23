/**
 * Finalisation — the nominal collector, the shared analysis owner,
 * source control, continuity rights, and the DEV startup hold.
 */
import { createHash } from "node:crypto";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
vi.mock("@/domains/identity/session", () => ({
  requireStudioSession: vi.fn(),
}));

function preparedObservedSources(): Array<Record<string, unknown>> {
  const raw = process.env.SFIA_REALIZATION_ANALYSIS_OBSERVED?.trim();
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as Array<Record<string, unknown>>) : [];
  } catch {
    return [];
  }
}

vi.mock("@/domains/conversation/run-nora-cognitive-turn", () => ({
  runNoraCognitiveTurn: vi.fn(async () => {
    const policy = { policyVersion: "test", profileType: "TEST_BOUNDARY", profile: "simple", modelRequested: "test", effortRequested: "low", toolAllowlist: [], budgets: {}, reasonCodes: [] };
    const scenario = process.env.SFIA_REALIZATION_ANALYSIS_SCENARIO?.trim();
    if (scenario === "suspended") {
      return {
        mode: "openai-agents-sdk-live",
        status: "COMPLETE",
        content: "{\"opinion\":\"reserved\"}",
        observedToolSources: [],
        policy,
        attempts: [{ attemptId: "nat_test", kind: "non_stream", outcome: "SUCCESS", providerContacted: "YES" }],
        toolCallsObserved: 0,
        d4CharsReturned: 0,
        qualification: { status: "QUALIFIED", goal: "test" },
        conductor: { workId: "wk_test", revision: 1, segmentsRun: 1, resumed: false, suspended: true, suspendReason: "PILOT", investigation: {}, production: { kind: "REPLY", status: "IN_PROGRESS", parts: [] } },
      };
    }
    if (scenario === "interrupted") {
      return {
        mode: "openai-agents-sdk-live",
        status: "INTERRUPTED",
        content: "partiel",
        observedToolSources: [],
        policy,
        attempts: [{ attemptId: "nat_test", kind: "non_stream", outcome: "INTERRUPTED", providerContacted: "YES" }],
        toolCallsObserved: 0,
        d4CharsReturned: 0,
        qualification: { status: "QUALIFIED", goal: "test" },
        conductor: { workId: "wk_test", revision: 1, segmentsRun: 1, resumed: false, suspended: false, suspendReason: null, investigation: {}, production: { kind: "REPLY", status: "PARTIAL", parts: [] } },
      };
    }
    const raw = process.env.SFIA_REALIZATION_ANALYSIS_REPLY?.trim();
    if (!raw) {
      return {
        mode: "provider-offline",
        status: "FAILED",
        content: "",
        observedToolSources: [],
        policy,
        attempts: [],
        toolCallsObserved: 0,
        d4CharsReturned: 0,
        qualification: { status: "UNAVAILABLE", goal: "" },
        conductor: { workId: "", revision: 0, segmentsRun: 0, resumed: false, suspended: false, suspendReason: null, investigation: {}, production: { kind: "REPLY", status: "FAILED", parts: [] } },
      };
    }
    try {
      JSON.parse(raw);
    } catch {
      return { mode: "provider-offline", status: "FAILED", content: "", observedToolSources: [], policy, attempts: [], toolCallsObserved: 0, d4CharsReturned: 0, qualification: { status: "UNAVAILABLE", goal: "" }, conductor: { workId: "", revision: 0, segmentsRun: 0, resumed: false, suspended: false, suspendReason: null, investigation: {}, production: { kind: "REPLY", status: "FAILED", parts: [] } } };
    }
    const observedToolSources = preparedObservedSources();
    return {
      mode: "openai-agents-sdk-live",
      status: "COMPLETE",
      content: raw,
      observedToolSources,
      policy,
      attempts: [{ attemptId: "nat_test", kind: "non_stream", outcome: "SUCCESS", providerContacted: "YES" }],
      toolCallsObserved: observedToolSources.length,
      d4CharsReturned: 0,
      qualification: { status: "QUALIFIED", goal: "test" },
      conductor: { workId: "wk_test", revision: 1, segmentsRun: 1, resumed: false, suspended: false, suspendReason: null, investigation: {}, production: { kind: "REPLY", status: "COMPLETE", parts: [] } },
    };
  }),
}));
import { config } from "dotenv";
config({ path: ".env.local" });

import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, realizationQualifications } from "@/db/schema";
import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
import {
  authorizeCursorExecution,
  dispatchCursorExecution,
  prepareCursorExecution,
  resumeAuthorizedAttemptsWithoutEffect,
} from "@/domains/execution/cursor-attempt-service";
import {
  __resetScriptedCursorRunsForTests,
  __setScriptedResultFactoryForTests,
} from "@/domains/execution/cursor-sdk-adapter";
import {
  devHistoricalStartupHeld,
  resumeIncompleteRestitutions,
  runAutonomousRestitutionAfterTerminal,
} from "@/domains/execution/cursor-autonomous-restitution";
import { ensureLiveSupervisorsResumedOnce } from "@/domains/execution/cursor-live-supervisor";
import { RESTITUTION_HANDOFF_HEADINGS } from "@/domains/execution/restitution-format";
import { getTechnicalContract } from "@/domains/execution/technical-contract";
import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
import type { CursorLiveProjection } from "@/domains/execution/types";
import {
  completeGitHubAuthorization,
  startGitHubAuthorization,
} from "@/domains/integrations/authorization-service";
import {
  attachRepositoryToProject,
  detachProjectLink,
} from "@/domains/integrations/project-link-service";
import { listGitRefs, readGitFile } from "@/domains/integrations/resource-service";
import { resetScriptedStore, scriptedPutTree } from "@/domains/integrations/scripted-github-provider";
import { POST } from "@/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route";
import { requireStudioSession } from "@/domains/identity/session";
import { runNoraCognitiveTurn } from "@/domains/conversation/run-nora-cognitive-turn";
import {
  analyzePersistedRealization,
  loadRealizationAnalysisForContinuity,
  parseRealizationAnalysis,
} from "@/domains/proofs/realization-analysis";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
import { newId } from "@/lib/ids";

function handoffMarkdown(identity: Record<string, string>): string {
  return RESTITUTION_HANDOFF_HEADINGS.map((heading) => {
    if (heading === "Identification") {
      return `## ${heading}\n\n${Object.entries(identity).map(([key, value]) => `${key}: ${value}`).join("\n")}`;
    }
    return `## ${heading}\n\nFait scripted.`;
  }).join("\n");
}

async function attachedProject() {
  resetScriptedStore();
  const seeded = await seedPilotProjectWithCognitiveFiliation("analysis-final");
  const sessionId = newId("sid");
  const started = await startGitHubAuthorization(seeded.pilotId, "/settings/integrations", sessionId);
  const status = await completeGitHubAuthorization({
    pilotId: seeded.pilotId,
    state: started.state,
    studioSessionId: sessionId,
  });
  const repo = status.repositories[0]!;
  const attached = await attachRepositoryToProject(seeded.pilotId, seeded.projectId, repo.id);
  const listed = await listGitRefs({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    repositoryId: repo.id,
    refPrefix: repo.defaultBranch ?? "main",
  });
  const base = listed.refs.find((ref) => ref.name === (repo.defaultBranch ?? "main"));
  if (!base?.sha) throw new Error("scripted base missing");
  return { seeded, repo, baseSha: base.sha.toLowerCase(), linkId: attached.linkId };
}

async function collectedProduction(fileText: string) {
  const attached = await attachedProject();
  const { seeded, repo } = attached;
  const produced = await bridgeNoraTurnToContractPreparation({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    preparationId: seeded.preparationId,
    conversationId: newId("conv"),
    turnCommandId: newId("tcmd"),
    userText: "Publier le traitement",
    workId: seeded.cognitiveWorkId,
    workRevision: seeded.cognitiveRevision,
    qualification: {
      status: "READY",
      intents: [
        {
          id: "d7-prepare",
          capabilityId: "d7.prepare_cursor_contract",
          mode: "PREPARE",
          parameters: {},
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
      goal: "Publier le traitement",
      desiredOutcome: "Fichier consultable",
      replyDraft: "",
    } as never,
    observedSources: [{ kind: "GIT", ref: `${repo.fullName}@main`, coverage: "CONSULTED" }],
    productionInstruction: "Publier le traitement dans le dépôt autorisé. Instruction technique assez longue.",
    acceptanceCriteria: ["le fichier contient processWidget"],
    expectedProofs: ["docs/widget.md"],
    mission: "Publier le traitement",
    willDo: "Publier le fichier",
    expectedResult: "Fichier consultable",
    attemptPrepare: true,
    realizationOperation: "first",
    gitNeed: "required",
    gitEffect: "mutate",
    repositoryFullName: repo.fullName,
    canonicalProduction: canonicalContractProduction({
      productionInstruction: "Publier le traitement dans le dépôt autorisé. Instruction technique assez longue.",
      acceptanceCriteria: ["le fichier contient processWidget"],
      desiredOutcome: "Fichier consultable",
      realizationOperation: "first",
      mission: "Publier le traitement",
      willDo: "Publier le fichier",
      expectedResult: "Fichier consultable",
      expectedProofs: ["docs/widget.md"],
      gitNeed: "required",
      gitEffect: "mutate",
      repositoryFullName: repo.fullName,
    }),
  });
  const contract = await getTechnicalContract({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    contractId: produced.prepared!.contractId,
  });
  await qualifyTechnicalContractReadyServerSide({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    contractId: contract.id,
    preparationId: seeded.preparationId,
  });
  const prepared = await prepareCursorExecution({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    contractId: contract.id,
    correlationKey: newId("corr"),
    workspaceKey: "default",
  });
  await authorizeCursorExecution({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    attemptId: prepared.attemptId,
    statement: "Oui",
    inspectedFingerprint: contract.fingerprint,
    confirmed: true,
  });
  const identity: Record<string, string> = {
    projectId: seeded.projectId,
    contractId: contract.id,
    contractVersion: String(contract.version),
    contractFingerprint: contract.fingerprint,
    attemptId: prepared.attemptId,
    sdkRunId: `scripted-run-${prepared.attemptId}`,
    repository: repo.fullName,
  };
  if (contract.interventionId) identity.interventionId = contract.interventionId;
  const fingerprint = createHash("sha256").update(fileText, "utf8").digest("hex");
  const workSha = scriptedPutTree(seeded.pilotId, repo.fullName, "qualif/final", {
    "docs/widget.md": fileText,
  });
  const handoffSha = scriptedPutTree(seeded.pilotId, repo.fullName, "qualif/final", {
    "docs/handoff.md": handoffMarkdown(identity),
    "docs/manifest.json": JSON.stringify({
      format: "sfia.cursor.collection-manifest",
      version: "v1",
      entries: [
        {
          kind: "file",
          role: "production",
          attemptId: prepared.attemptId,
          repository: repo.fullName,
          branch: "qualif/final",
          commit: workSha,
          path: "docs/widget.md",
          nativeRef: null,
          availability: "declared",
          contentFingerprint: fingerprint,
          absenceReason: null,
        },
      ],
    }),
  });
  __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
    JSON.stringify({
      format: "sfia.cursor.sdk-report",
      version: "v1",
      projectId: seeded.projectId,
      interventionId: contract.interventionId,
      contractId: contract.id,
      contractVersion: contract.version,
      contractFingerprint: contract.fingerprint,
      attemptId,
      summary: "Traitement publié.",
      done: ["docs/widget.md"],
      notDone: [],
      declaredVerdict: "terminé",
      expectedResult: "fichier",
      testsRun: [],
      testsFailed: [],
      testsNotRun: [],
      blockers: [],
      reserves: [],
      limits: [],
      repository: repo.fullName,
      branchUsed: "qualif/final",
      workSha,
      handoffCommitSha: handoffSha,
      handoffPath: "docs/handoff.md",
      manifestPath: "docs/manifest.json",
      absences: [],
      sdkRunId: runId,
      baseSha: attached.baseSha,
    }),
  );
  await dispatchCursorExecution({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    attemptId: prepared.attemptId,
  });
  return { attached, contract, attemptId: prepared.attemptId };
}

const defaultAnalysisReply = () =>
  JSON.stringify({
    opinion: "reserved",
    objective: "Publier",
    summary: "Pièces accessibles consultées. Cet avis ne certifie ni la conformité ni l'adoption.",
    works: ["Ajout du traitement"],
    appreciation: "Avis consultatif, non certifiant.",
    gaps: [],
    impacts: [],
    recommendations: [],
    consultedRefs: ["technical-contract:proof", "sdk-report:attempt", "handoff-report:handoff"],
  });

describe("realization analysis finalization", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
    process.env.STUDIO_LANE = "DEV";
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    process.env.STUDIO_ALLOW_SCRIPTED_GITHUB = "1";
    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
    process.env.SFIA_CURSOR_WORKSPACE_ROOT = mkdtempSync(join(tmpdir(), "sfia-analysis-final-"));
    delete process.env.OPENAI_API_KEY;
  });

  beforeEach(() => {
    process.env.SFIA_REALIZATION_ANALYSIS_REPLY = defaultAnalysisReply();
    process.env.SFIA_REALIZATION_ANALYSIS_OBSERVED = JSON.stringify([
      { ref: "technical-contract:proof", kind: "REPORT", coverage: "CONSULTED", executedOperation: "read_authorized_contract" },
      { ref: "sdk-report:attempt", kind: "REPORT", coverage: "CONSULTED", executedOperation: "read_sdk_original_report" },
      { ref: "handoff-report:handoff", kind: "REPORT", coverage: "CONSULTED", executedOperation: "read_realization_handoff_report" },
    ]);
    delete process.env.SFIA_REALIZATION_ANALYSIS_SCENARIO;
  });

  afterEach(() => {
    __resetScriptedCursorRunsForTests();
    delete process.env.SFIA_REALIZATION_ANALYSIS_REPLY;
    delete process.env.SFIA_REALIZATION_ANALYSIS_OBSERVED;
    delete process.env.SFIA_REALIZATION_ANALYSIS_SCENARIO;
    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
  });

  it("reads a collected production at its exact commit after the project link is detached", async () => {
    const fileText = "export function processWidget() { return 1 }\n";
    const { attached, attemptId } = await collectedProduction(fileText);
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1)
    )[0]!;
    const live = JSON.parse(row.resultJson) as CursorLiveProjection;
    const stored = live.tripleRestitution?.productionRefs?.find((item) => item.path === "docs/widget.md");
    expect(stored?.availability).toBe("accessible");
    expect(stored?.content ?? null).toBeNull();
    const read = await readGitFile({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      repositoryId: attached.repo.id,
      path: "docs/widget.md",
      ref: stored?.commitSha ?? "",
    });
    expect(read.content).toContain("processWidget");
    expect((read.provenance.commitSha ?? "").toLowerCase()).toBe((stored?.commitSha ?? "").toLowerCase());
    await detachProjectLink(attached.seeded.pilotId, attached.seeded.projectId, attached.linkId);
    // Decision 2026-12-16: project attachment is context, not an extra Git read restriction.
    // Former expectation: detach rejects the read.
    const afterDetach = await readGitFile({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      repositoryId: attached.repo.id,
      path: "docs/widget.md",
      ref: stored?.commitSha ?? "",
    });
    expect(afterDetach.content).toContain("processWidget");
    expect((afterDetach.provenance.commitSha ?? "").toLowerCase()).toBe((stored?.commitSha ?? "").toLowerCase());
  }, 60_000);

  it("uses the same analysis owner for the automatic path and the explicit call", async () => {
    const { attached, attemptId } = await collectedProduction("export function processWidget() { return 1 }\n");
    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "1";
    const automatic = await runAutonomousRestitutionAfterTerminal({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
      attachNoraCognitive: true,
    });
    expect(automatic.limits?.some((item) => item.includes("NORA_AVIS_SUBSTITUTE")) ?? false).toBe(false);
    const beforeOpinion = (
      await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1)
    )[0];
    expect(beforeOpinion).toBeUndefined();
    const firstOpinion = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(firstOpinion.attached).toBe(true);
    const turnCall = vi.mocked(runNoraCognitiveTurn).mock.calls.at(-1)?.[0];
    expect(turnCall?.userText ?? "").not.toMatch(/read_held_production|sans ordre imposé/);
    expect(String(turnCall?.toolScope?.operationId ?? "")).not.toMatch(/^d8-nora/);
    const stored = (
      await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1)
    )[0]!;
    const analysis = parseRealizationAnalysis(stored.limitsJson);
    expect(analysis?.provenance).toBe("NORA_COGNITIVE");
    expect(analysis?.qualificationId).toBe(stored.id);
    expect(analysis?.consultedRefs.some((ref) => ref.includes("read_authorized_contract") || ref.startsWith("technical-contract:"))).toBe(true);
    expect(analysis?.consultedRefs.some((ref) => ref.includes("read_held_production"))).toBe(false);
    const explicit = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(explicit.reason).toBe("NORA_OPINION_ALREADY_ATTACHED");
    expect(explicit.analysis?.provenance).toBe("NORA_COGNITIVE");
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId: attached.seeded.pilotId,
      sessionId: "analysis-final",
      authMode: "dev",
    } as never);
    const response = await POST(
      new Request("http://127.0.0.1/qualification", {
        method: "POST",
        body: JSON.stringify({
          attachNoraCognitive: true,
          requalify: true,
          requalifyMode: "judgment_correction",
          reason: "reprise explicite",
        }),
      }),
      { params: Promise.resolve({ projectId: attached.seeded.projectId, attemptId }) },
    );
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body.noraAnalysisMarkdown).toContain("Avis consultatif Nora");
    const afterRoute = parseRealizationAnalysis(
      (await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1))[0]!
        .limitsJson,
    );
    expect(afterRoute?.provenance).toBe("NORA_COGNITIVE");
    expect(afterRoute?.qualificationId).toBe(analysis?.qualificationId);
  }, 60_000);

  it("refuses an unsourced reply and keeps a valid opinion", async () => {
    const { attached, attemptId } = await collectedProduction("export function processWidget() { return 1 }\n");
    process.env.SFIA_REALIZATION_ANALYSIS_REPLY = JSON.stringify({
      opinion: "favorable",
      objective: "Publier",
      summary: "Rien n'a été consulté.",
      consultedRefs: [],
    });
    const empty = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(empty.attached).toBe(false);
    expect(empty.reason).toBe("NO_ESTABLISHED_CONSULTATION");
    process.env.SFIA_REALIZATION_ANALYSIS_REPLY = JSON.stringify({
      opinion: "favorable",
      objective: "Publier",
      summary: "Référence inventée.",
      consultedRefs: ["d8:read_authorized_contract:invented"],
    });
    const invented = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(invented.attached).toBe(false);
    process.env.SFIA_REALIZATION_ANALYSIS_REPLY = JSON.stringify({
      opinion: "favorable",
      objective: "Publier",
      summary: "Référence ambiguë.",
      consultedRefs: ["note"],
    });
    const ambiguous = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(ambiguous.attached).toBe(false);
    process.env.SFIA_REALIZATION_ANALYSIS_REPLY = JSON.stringify({
      opinion: "favorable",
      objective: "Publier",
      summary: "Autorité revendiquée.",
      consultedRefs: ["d8:read_authorized_contract:attempt"],
      conformityProven: true,
    });
    const claimed = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(claimed.attached).toBe(false);
    expect(claimed.reason).toBe("COGNITIVE_CLAIM_NOT_AUTHORITY");
    process.env.SFIA_REALIZATION_ANALYSIS_REPLY = defaultAnalysisReply();
    const valid = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(valid.attached).toBe(true);
    process.env.SFIA_REALIZATION_ANALYSIS_REPLY = JSON.stringify({
      opinion: "favorable",
      objective: "Publier",
      summary: "Réponse invalide.",
      consultedRefs: [],
    });
    const kept = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(kept.reason).toBe("NORA_OPINION_ALREADY_ATTACHED");
    const stamped = (
      await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1)
    )[0]!;
    const noted = JSON.parse(stamped.limitsJson) as string[];
    noted.push("PILOT_NOTE");
    const notedAt = new Date();
    await db
      .update(realizationQualifications)
      .set({ limitsJson: JSON.stringify(noted), updatedAt: notedAt })
      .where(eq(realizationQualifications.id, stamped.id));
    await runAutonomousRestitutionAfterTerminal({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    const preserved = (
      await db.select().from(realizationQualifications).where(eq(realizationQualifications.id, stamped.id)).limit(1)
    )[0]!;
    expect(preserved.limitsJson).toContain("PILOT_NOTE");
    expect(preserved.updatedAt.toISOString()).toBe(notedAt.toISOString());
    const still = parseRealizationAnalysis(
      (await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1))[0]!
        .limitsJson,
    );
    expect(still?.provenance).toBe("NORA_COGNITIVE");
    expect(still?.opinion).toBe("reserved");
  }, 60_000);

  it("does not attach an opinion when the conductor is suspended or interrupted", async () => {
    const { attached, attemptId } = await collectedProduction("export function processWidget() { return 1 }\n");
    process.env.SFIA_REALIZATION_ANALYSIS_SCENARIO = "suspended";
    const suspended = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(suspended.attached).toBe(false);
    expect(suspended.reason).toBe("COGNITIVE_WORK_SUSPENDED");
    process.env.SFIA_REALIZATION_ANALYSIS_SCENARIO = "interrupted";
    const interrupted = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(interrupted.reason).toBe("COGNITIVE_TURN_INTERRUPTED");
    delete process.env.SFIA_REALIZATION_ANALYSIS_SCENARIO;
    delete process.env.SFIA_REALIZATION_ANALYSIS_REPLY;
    const unavailable = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(unavailable.reason).toBe("COGNITIVE_PROVIDER_UNAVAILABLE");
    expect(unavailable.analysis).toBeNull();
    const stored = (
      await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1)
    )[0];
    expect(parseRealizationAnalysis(stored?.limitsJson)?.provenance ?? null).not.toBe("NORA_SUBSTITUTE");
  }, 60_000);

  it("keeps a stored opinion readable when the project link is detached", async () => {
    const { attached, attemptId } = await collectedProduction("export function processWidget() { return 1 }\n");
    const produced = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(produced.attached).toBe(true);
    await detachProjectLink(attached.seeded.pilotId, attached.seeded.projectId, attached.linkId);
    const continuity = await loadRealizationAnalysisForContinuity({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    // Former expectation: detach hides the opinion. The pilot repository remains authorized.
    expect(continuity?.contentAccess).toBe("authorized");
    expect(continuity?.analysis?.provenance).toBe("NORA_COGNITIVE");
    expect(continuity?.attemptId).toBe(attemptId);
    const reread = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(reread.reason).toBe("NORA_OPINION_ALREADY_ATTACHED");
    expect(reread.attached).toBe(false);
    const stored = (
      await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1)
    )[0]!;
    expect(stored.limitsJson).toContain("REALIZATION_ANALYSIS:");
  }, 60_000);

  it("does not reprocess a historical attempt while a new scripted realization still runs", async () => {
    const { attached, attemptId } = await collectedProduction("export function processWidget() { return 1 }\n");
    const before = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1)
    )[0]!;
    const live = JSON.parse(before.resultJson) as CursorLiveProjection;
    live.restitutionPipelineStatus = "PARTIAL";
    await db
      .update(effectAttempts)
      .set({ status: "AMBIGUOUS", resultJson: JSON.stringify(live), updatedAt: before.updatedAt })
      .where(eq(effectAttempts.id, attemptId));
    process.env.STUDIO_LANE = "DEV";
    delete process.env.SFIA_DEV_STARTUP_HOLD;
    expect(devHistoricalStartupHeld()).toBe(true);
    const resumed = await resumeIncompleteRestitutions();
    expect(resumed.attemptIds).not.toContain(attemptId);
    expect(resumed.deferredNora).not.toContain(attemptId);
    const authorized = await resumeAuthorizedAttemptsWithoutEffect();
    expect(authorized.resumed).toBe(0);
    delete (globalThis as { __sfiaCursorLiveSupervisorResumeOnce?: boolean }).__sfiaCursorLiveSupervisorResumeOnce;
    await ensureLiveSupervisorsResumedOnce();
    const after = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1)
    )[0]!;
    expect(after.resultJson).toBe(JSON.stringify(live));
    const fresh = await collectedProduction("export function processWidget() { return 2 }\n");
    const created = (
      await db
        .select()
        .from(effectAttempts)
        .where(and(eq(effectAttempts.id, fresh.attemptId), eq(effectAttempts.projectId, fresh.attached.seeded.projectId)))
        .limit(1)
    )[0]!;
    expect(created.status).not.toBe("AUTHORIZED");
    expect(created.id).not.toBe(attemptId);
  }, 60_000);
});
