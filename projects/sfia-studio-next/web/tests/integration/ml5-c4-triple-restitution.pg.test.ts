/**
 * C4 — three restitution objects, SCRIPTED Cursor and SCRIPTED Git.
 * Collection does not dispatch again and does not qualify D8 or call Nora.
 */
import { createHash } from "node:crypto";
import { mkdtempSync, writeFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

vi.mock("@/domains/identity/session", () => ({
  requireStudioSession: vi.fn(),
}));

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { authorizedRepositories, effectAttempts, realizationHandoffs, realizationQualifications } from "@/db/schema";
import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
import { continuityTestHooks } from "@/domains/execution/realization-continuity";
import {
  authorizeCursorExecution,
  dispatchCursorExecution,
  ensureTerminalRestitution,
  getCursorAttempt,
  prepareCursorExecution,
  requestStopCursorExecution,
} from "@/domains/execution/cursor-attempt-service";
import { persistCursorOwnedResult } from "@/domains/execution/cursor-claim";
import { mintClaim, writeClaimInto } from "@/domains/execution/claim-lease";
import { observationFacts } from "@/domains/execution/attempt-observation";
import { getRealizationHandoff } from "@/domains/execution/cursor-handoff";
import {
  __resetScriptedCursorRunsForTests,
  __setScriptedResultFactoryForTests,
  readScriptedTransmission,
} from "@/domains/execution/cursor-sdk-adapter";
import { RESTITUTION_HANDOFF_HEADINGS } from "@/domains/execution/restitution-format";
import {
  collectTripleRestitution,
  persistCollectionMerge,
  tripleRestitutionTestHooks,
} from "@/domains/execution/triple-restitution";
import { GET as getQualification } from "@/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route";
import { POST as postDispatch } from "@/app/api/projects/[projectId]/realization/attempts/[attemptId]/dispatch/route";
import { requireStudioSession } from "@/domains/identity/session";
import { getTechnicalContract } from "@/domains/execution/technical-contract";
import { contractRestitutionExpectations } from "@/domains/execution/git-mandate";
import { readAttemptWorkspaceFile, readSdkOriginalReport, readStudioQualification } from "@/domains/proofs/d8-evidence-read";
import { listProjectGitSources, readGitFile } from "@/domains/integrations/resource-service";
import {
  authorizedReaderLines,
  resolveRealizationContinuityContext,
} from "@/domains/conversation/realization-continuity-context";
import { projectRealizationFollowup } from "@/components/figma/realization-followup";
import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
import {
  completeGitHubAuthorization,
  startGitHubAuthorization,
} from "@/domains/integrations/authorization-service";
import {
  attachRepositoryToProject,
  detachProjectLink,
} from "@/domains/integrations/project-link-service";
import { listGitRefs } from "@/domains/integrations/resource-service";
import {
  getScriptedMutationCounts,
  resetScriptedStore,
  scriptedPutTree,
} from "@/domains/integrations/scripted-github-provider";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
import { newId } from "@/lib/ids";
import type { CursorLiveProjection } from "@/domains/execution/types";

function handoffIdentity(
  ready: { seeded: { projectId: string }; contract: { id: string; version: number; fingerprint: string; interventionId: string | null }; attemptId: string },
  repository: string,
): Record<string, string> {
  const identity: Record<string, string> = {
    projectId: ready.seeded.projectId,
    contractId: ready.contract.id,
    contractVersion: String(ready.contract.version),
    contractFingerprint: ready.contract.fingerprint,
    attemptId: ready.attemptId,
    sdkRunId: `scripted-run-${ready.attemptId}`,
    repository,
  };
  if (ready.contract.interventionId) identity.interventionId = ready.contract.interventionId;
  return identity;
}

function handoffMarkdown(identity?: Record<string, string>): string {
  return RESTITUTION_HANDOFF_HEADINGS.map((heading) => {
    if (heading === "Identification" && identity) {
      const lines = Object.entries(identity).map(([key, value]) => `${key}: ${value}`).join("\n");
      return `## ${heading}\n\n${lines}`;
    }
    return `## ${heading}\n\nFait scripted.`;
  }).join("\n");
}

async function attachedProject() {
  resetScriptedStore();
  const seeded = await seedPilotProjectWithCognitiveFiliation("c4-restitution");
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

async function readyContract(
  attached: Awaited<ReturnType<typeof attachedProject>>,
  stated: {
    gitNeed?: "required" | "not_required" | "unknown";
    gitEffect?: "read" | "mutate" | "none" | null;
    publicationOps?: Array<"create_branch" | "commit" | "push">;
    includeRepository?: boolean;
  } = {},
) {
  const { seeded, repo } = attached;
  const gitNeed = stated.gitNeed ?? "required";
  const gitEffect = stated.gitEffect ?? "mutate";
  const includeRepository = stated.includeRepository !== false;
  const publicationOps = stated.publicationOps;
  const produced = await bridgeNoraTurnToContractPreparation({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    preparationId: seeded.preparationId,
    conversationId: newId("conv"),
    turnCommandId: newId("tcmd"),
    userText: "Publier une note dans le dépôt autorisé",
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
      goal: "Publier une note",
      desiredOutcome: "Note consultable",
      replyDraft: "",
    } as never,
    observedSources: [{ kind: "GIT", ref: `${repo.fullName}@main`, coverage: "CONSULTED" }],
    productionInstruction: "Publier une note dans le dépôt autorisé. Instruction technique assez longue.",
    acceptanceCriteria: ["la note est publiée"],
    expectedProofs: ["docs/note.md"],
    mission: "Publier une note dans le dépôt autorisé",
    willDo: "Publier la note",
    expectedResult: "Note consultable",
    attemptPrepare: true,
    realizationOperation: "first",
    gitNeed,
    gitEffect,
    repositoryFullName: includeRepository ? repo.fullName : undefined,
    publicationOps,
    canonicalProduction: canonicalContractProduction({
      productionInstruction: "Publier une note dans le dépôt autorisé. Instruction technique assez longue.",
      acceptanceCriteria: ["la note est publiée"],
      desiredOutcome: "Note consultable",
      realizationOperation: "first",
      mission: "Publier une note dans le dépôt autorisé",
      willDo: "Publier la note",
      expectedResult: "Note consultable",
      expectedProofs: ["docs/note.md"],
      gitNeed,
      gitEffect,
      repositoryFullName: includeRepository ? repo.fullName : undefined,
      publicationOps,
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
  return { seeded, contract, attemptId: prepared.attemptId };
}

async function dispatchedNominal(attached: Awaited<ReturnType<typeof attachedProject>>) {
  const ready = await readyContract(attached);
  const workSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
    "docs/note.md": "note scripted",
  });
  const handoffSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
    "docs/handoff.md": handoffMarkdown(handoffIdentity(ready, attached.repo.fullName)),
    "docs/manifest.json": JSON.stringify({
      format: "sfia.cursor.collection-manifest",
      version: "v1",
      entries: [],
    }),
  });
  __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
    JSON.stringify({
      format: "sfia.cursor.sdk-report",
      version: "v1",
      projectId: ready.seeded.projectId,
      interventionId: ready.contract.interventionId,
      contractId: ready.contract.id,
      contractVersion: ready.contract.version,
      contractFingerprint: ready.contract.fingerprint,
      attemptId,
      summary: "Note publiée.",
      done: ["docs/note.md"],
      notDone: [],
      declaredVerdict: "terminé",
      expectedResult: "note",
      testsRun: [],
      testsFailed: [],
      testsNotRun: [],
      blockers: [],
      reserves: [],
      limits: [],
      repository: attached.repo.fullName,
      branchUsed: "qualif/c4",
      workSha,
      handoffCommitSha: handoffSha,
      handoffPath: "docs/handoff.md",
      manifestPath: "docs/manifest.json",
      absences: [],
      sdkRunId: runId,
      baseSha: attached.baseSha,
    }),
  );
  return { ready, workSha, handoffSha };
}

describe("C4 triple restitution", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
    process.env.STUDIO_LANE = "DEV";
    process.env.STUDIO_ALLOW_SCRIPTED_GITHUB = "1";
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
    process.env.SFIA_CURSOR_WORKSPACE_ROOT = mkdtempSync(join(tmpdir(), "sfia-c4-ws-"));
  });

  afterEach(() => {
    __resetScriptedCursorRunsForTests();
    tripleRestitutionTestHooks.beforeGitRead = null;
    delete process.env.SFIA_CURSOR_SCRIPTED_TERMINAL;
    delete process.env.SFIA_CURSOR_SCRIPTED_PHASED;
    continuityTestHooks.beforeProviderCall = null;
    continuityTestHooks.afterProviderEngagement = null;
    continuityTestHooks.duringProviderHandling = null;
    tripleRestitutionTestHooks.failPieceReads = 0;
  });

  it("applies a persisted STOP when the run identity appears", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    continuityTestHooks.afterProviderEngagement = async () => {
      await requestStopCursorExecution({
        pilotId: ready.seeded.pilotId,
        projectId: ready.seeded.projectId,
        attemptId: ready.attemptId,
      });
    };
    const dispatched = await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(dispatched.status).toBe("COMPLETED");
    expect(dispatched.live.terminalStatus).toBe("cancelled");
    expect(dispatched.live.stopObservedAt).toBeTruthy();
    const rows = await db.select().from(effectAttempts).where(eq(effectAttempts.projectId, ready.seeded.projectId));
    expect(rows.filter((row) => row.kind === "CURSOR_EXECUTION")).toHaveLength(1);
  });

  it("collects the governed scripted report without a test factory", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    const dispatched = await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(dispatched.status).toBe("COMPLETED");
    const live = JSON.parse(
      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!
        .resultJson,
    ) as CursorLiveProjection;
    expect(live.sdkOriginalReport?.parseStatus).toBe("valid");
    expect(live.tripleRestitution?.sdk.availability).toBe("received");
    expect(live.tripleRestitution?.handoff.availability).toBe("accessible");
    expect(live.tripleRestitution?.productions.availability).toBe("publication_observed");
    expect(live.tripleRestitution?.manifestAvailability).toBe("received");
  });

  it("collects the three objects after Oui without Nora LIVE or a second send", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    const workSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
      "docs/note.md": "note scripted",
    });
    const handoffSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
      "docs/handoff.md": handoffMarkdown(handoffIdentity(ready, attached.repo.fullName)),
      "docs/manifest.json": JSON.stringify({
        format: "sfia.cursor.collection-manifest",
        version: "v1",
        entries: [
          {
            kind: "production",
            role: "note",
            attemptId: ready.attemptId,
            repository: attached.repo.fullName,
            branch: "qualif/c4",
            commit: workSha,
            path: "docs/note.md",
            nativeRef: null,
            availability: "published",
            contentFingerprint: null,
            absenceReason: null,
          },
        ],
      }),
    });
    scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
      "docs/later.md": "branche avancée",
    });
    __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
      JSON.stringify({
        format: "sfia.cursor.sdk-report",
        version: "v1",
        projectId: ready.seeded.projectId,
        interventionId: ready.contract.interventionId,
        contractId: ready.contract.id,
        contractVersion: ready.contract.version,
        contractFingerprint: ready.contract.fingerprint,
        attemptId,
        summary: "Note publiée.",
        done: ["docs/note.md"],
        notDone: [],
        declaredVerdict: "terminé",
        expectedResult: "note",
        testsRun: [],
        testsFailed: [],
        testsNotRun: [],
        blockers: [],
        reserves: [],
        limits: [],
        repository: attached.repo.fullName,
        branchUsed: "qualif/c4",
        workSha,
        handoffCommitSha: handoffSha,
        handoffPath: "docs/handoff.md",
        manifestPath: "docs/manifest.json",
        absences: [],
        sdkRunId: runId,
        baseSha: attached.baseSha,
      }),
    );
    const before = getScriptedMutationCounts(ready.seeded.pilotId, attached.repo.fullName);
    const dispatched = await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(dispatched.status).toBe("COMPLETED");
    expect(readScriptedTransmission(ready.attemptId)).toContain(ready.contract.fingerprint);
    const after = getScriptedMutationCounts(ready.seeded.pilotId, attached.repo.fullName);
    expect(after.putFileContents).toBe(before.putFileContents);
    expect(after.createBranch).toBe(before.createBranch);
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
    )[0]!;
    const live = JSON.parse(row.resultJson) as CursorLiveProjection;
    expect(live.sdkOriginalReport?.originalText).toContain(ready.attemptId);
    expect(live.sdkOriginalReport?.contentFingerprint).toMatch(/^[0-9a-f]{64}$/);
    expect(live.tripleRestitution?.sdk.availability).toBe("received");
    expect(live.tripleRestitution?.handoff.availability).toBe("accessible");
    expect(live.tripleRestitution?.handoff.commitSha).toBe(handoffSha);
    expect(live.tripleRestitution?.productions.availability).toBe("publication_observed");
    expect(live.tripleRestitution?.productions.commitSha).toBe(workSha);
    expect(live.tripleRestitution?.productions.bounded).toBe(true);
    expect(live.tripleRestitution?.manifestAvailability).toBe("received");
    const qual = (
      await db
        .select()
        .from(realizationQualifications)
        .where(eq(realizationQualifications.attemptId, ready.attemptId))
        .limit(1)
    )[0];
    if (qual) {
      expect(qual.limitsJson).toMatch(/AUTONOMOUS_D8/);
    }
    const handoff = (
      await db.select().from(realizationHandoffs).where(eq(realizationHandoffs.attemptId, ready.attemptId)).limit(1)
    )[0];
    expect(handoff?.reportMarkdown).toContain("## Identification");
    const again = await collectTripleRestitution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(again.dispatchCalls).toBe(0);
    expect(again.noraCalled).toBe(false);
    expect(again.qualificationId).toBeNull();
    expect(readScriptedTransmission(ready.attemptId)).toBeTruthy();
  });

  it("keeps the SDK report when the handoff commit is not observed", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
      JSON.stringify({
        format: "sfia.cursor.sdk-report",
        version: "v1",
        projectId: ready.seeded.projectId,
        interventionId: ready.contract.interventionId,
        contractId: ready.contract.id,
        contractVersion: ready.contract.version,
        contractFingerprint: ready.contract.fingerprint,
        attemptId,
        summary: "Publication déclarée.",
        done: [],
        notDone: ["publication"],
        declaredVerdict: "partiel",
        expectedResult: "note",
        testsRun: [],
        testsFailed: [],
        testsNotRun: [],
        blockers: [],
        reserves: [],
        limits: [],
        repository: attached.repo.fullName,
        branchUsed: null,
        workSha: "d".repeat(40),
        handoffCommitSha: "e".repeat(40),
        handoffPath: "docs/handoff.md",
        manifestPath: "docs/manifest.json",
        absences: ["manifeste non publié"],
        sdkRunId: runId,
      }),
    );
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
    )[0]!;
    const live = JSON.parse(row.resultJson) as CursorLiveProjection;
    expect(live.tripleRestitution?.sdk.availability).toBe("received");
    expect(live.tripleRestitution?.handoff.availability).toBe("not_observed");
    expect(live.tripleRestitution?.productions.availability).toBe("publication_declared");
    expect(live.sdkOriginalReport?.originalText).toContain("Publication déclarée");
  });

  it("collects a markdown git piece on the mandate repository and rejects another repository", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    const sha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/piece", {
      "docs/missing.md": "absent-from-second-read",
      "docs/note.md": "guide",
    });
    const fence = (path: string, repository = attached.repo.fullName) =>
      ["```sfia-git-piece", `repository: ${repository}`, `commit: ${sha}`, `path: ${path}`, "```"].join("\n");
    __setScriptedResultFactoryForTests(
      () => `Rapport libre.\n\n${fence("docs/absent.md")}\n\n${fence("docs/note.md")}`,
    );
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
    )[0]!;
    const live = JSON.parse(row.resultJson) as CursorLiveProjection;
    expect(live.sdkOriginalReport?.originalText).toContain("Rapport libre");
    const refs = live.tripleRestitution?.productionRefs ?? [];
    expect(refs.find((item) => item.path === "docs/note.md")?.availability).toBe("accessible");
    expect(refs.find((item) => item.path === "docs/note.md")?.repository).toBe(attached.repo.fullName);
    expect(refs.find((item) => item.path === "docs/note.md")?.reason).toBe(
      "CONTENT_ACCESSIBLE_ATTRIBUTION_UNPROVEN",
    );
    expect(live.tripleRestitution?.productions.repository).toBe(attached.repo.fullName);
    expect(live.tripleRestitution?.productions.path).toBe("docs/note.md");

    const foreign = await readyContract(await attachedProject());
    __setScriptedResultFactoryForTests(
      () => `Rapport.\n\n${["```sfia-git-piece", "repository: other/repository", `commit: ${sha}`, "path: docs/note.md", "```"].join("\n")}`,
    );
    await dispatchCursorExecution({
      pilotId: foreign.seeded.pilotId,
      projectId: foreign.seeded.projectId,
      attemptId: foreign.attemptId,
    });
    const foreignRow = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, foreign.attemptId)).limit(1)
    )[0]!;
    const foreignLive = JSON.parse(foreignRow.resultJson) as CursorLiveProjection;
    expect(foreignLive.tripleRestitution?.productionRefs?.[0]?.reason).toBe("MANDATE_REPOSITORY_MISMATCH");
    expect(foreignLive.tripleRestitution?.productions.availability).not.toBe("publication_observed");
  });

  it("keeps an invalid declared piece unverified and still attests a valid sibling", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    const sha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/invalid-piece", {
      "docs/note.md": "guide",
    });
    const valid = ["```sfia-git-piece", `repository: ${attached.repo.fullName}`, `commit: ${sha}`, "path: docs/note.md", "```"].join("\n");
    const invalid = ["```sfia-git-piece", `repository: ${attached.repo.fullName}`, "commit: 928d4eedac33b9a48a9d2520374eec47a94d4e2", "path: docs/missing-sha.md", "```"].join("\n");
    __setScriptedResultFactoryForTests(() => `Rapport.\n\n${valid}\n\n${invalid}`);
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
    )[0]!;
    const refs = (JSON.parse(row.resultJson) as CursorLiveProjection).tripleRestitution?.productionRefs ?? [];
    expect(refs.find((item) => item.path === "docs/note.md")?.availability).toBe("accessible");
    expect(refs.find((item) => item.path === "docs/note.md")?.commitSha).toBe(sha);
    const unverified = refs.find((item) => item.path === "docs/missing-sha.md");
    expect(unverified?.commitSha).toBeNull();
    expect(unverified?.availability).toBe("rejected");
    expect(unverified?.reason).toBe("COMMIT_SHA_INCOMPLETE");

    const onlyAttached = await attachedProject();
    const onlyInvalid = await readyContract(onlyAttached);
    const onlyFence = ["```sfia-git-piece", `repository: ${onlyAttached.repo.fullName}`, "commit: 928d4eedac33b9a48a9d2520374eec47a94d4e2", "path: docs/missing-sha.md", "```"].join("\n");
    __setScriptedResultFactoryForTests(() => `Rapport.\n\n${onlyFence}`);
    await dispatchCursorExecution({
      pilotId: onlyInvalid.seeded.pilotId,
      projectId: onlyInvalid.seeded.projectId,
      attemptId: onlyInvalid.attemptId,
    });
    const onlyRow = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, onlyInvalid.attemptId)).limit(1)
    )[0]!;
    const onlyRefs = (JSON.parse(onlyRow.resultJson) as CursorLiveProjection).tripleRestitution?.productionRefs ?? [];
    expect(onlyRefs).toHaveLength(1);
    expect(onlyRefs[0]?.path).toBe("docs/missing-sha.md");
    expect(onlyRefs[0]?.commitSha).toBeNull();
    expect(onlyRefs[0]?.reason).toBe("COMMIT_SHA_INCOMPLETE");
    expect(onlyRefs[0]?.availability).toBe("rejected");
  });

  it("collects a review handoff fence separately from a project deliverable", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    const sha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/handoff", {
      "docs/handoff.md": "Dossier détaillé sans identité figée.",
      "docs/note.md": "livrable",
    });
    const fence = (path: string, role?: string) =>
      [
        "```sfia-git-piece",
        `repository: ${attached.repo.fullName}`,
        `commit: ${sha}`,
        `path: ${path}`,
        role ? `role: ${role}` : null,
        "```",
      ]
        .filter(Boolean)
        .join("\n");
    __setScriptedResultFactoryForTests(
      () => `Rapport.\n\n${fence("docs/handoff.md", "review-handoff")}\n\n${fence("docs/note.md")}`,
    );
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
    )[0]!;
    const live = JSON.parse(row.resultJson) as CursorLiveProjection;
    expect(live.tripleRestitution?.handoff.path).toBe("docs/handoff.md");
    expect(live.tripleRestitution?.handoffMarkdown).toContain("Dossier détaillé");
    const refs = live.tripleRestitution?.productionRefs ?? [];
    expect(refs.some((item) => item.path === "docs/handoff.md")).toBe(false);
    expect(refs.find((item) => item.path === "docs/note.md")?.availability).toBe("accessible");
  });

  it("does not read Git from a non-JSON or mismatched report", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    __setScriptedResultFactoryForTests(() => "Rapport libre, sans JSON.");
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const prose = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
    )[0]!;
    const proseLive = JSON.parse(prose.resultJson) as CursorLiveProjection;
    expect(proseLive.tripleRestitution?.sdk.availability).toBe("format_incomplete");
    expect(proseLive.tripleRestitution?.handoff.availability).not.toBe("accessible");

    const other = await readyContract(await attachedProject());
    __setScriptedResultFactoryForTests(({ runId }) =>
      JSON.stringify({
        format: "sfia.cursor.sdk-report",
        version: "v1",
        projectId: "prj_other",
        interventionId: ready.contract.interventionId,
        contractId: other.contract.id,
        contractVersion: other.contract.version,
        contractFingerprint: other.contract.fingerprint,
        attemptId: "att_other",
        summary: "autre tentative",
        done: [],
        notDone: [],
        declaredVerdict: "déclaré",
        expectedResult: "x",
        testsRun: [],
        testsFailed: [],
        testsNotRun: [],
        blockers: [],
        reserves: [],
        limits: [],
        repository: "other/repo",
        branchUsed: null,
        workSha: null,
        handoffCommitSha: null,
        handoffPath: "../etc/passwd",
        manifestPath: "https://example.invalid/manifest.json",
        absences: [],
        sdkRunId: runId,
      }),
    );
    await dispatchCursorExecution({
      pilotId: other.seeded.pilotId,
      projectId: other.seeded.projectId,
      attemptId: other.attemptId,
    });
    const mismatched = JSON.parse(
      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, other.attemptId)).limit(1))[0]!
        .resultJson,
    ) as CursorLiveProjection;
    expect(mismatched.tripleRestitution?.sdk.availability).toBe("incoherent");
    expect(mismatched.tripleRestitution?.handoffMarkdown ?? null).toBeNull();
  });

  it("refuses an expired owner and a real provider without a new send", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    __setScriptedResultFactoryForTests(() => "api_key=do-not-store-this-token");
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
    )[0]!;
    const live = JSON.parse(row.resultJson) as CursorLiveProjection & {
      restitutionOwnerToken?: string;
      restitutionVersion?: number;
    };
    expect(live.sdkOriginalReport?.originalText ?? null).toBeNull();
    expect(live.sdkOriginalReport?.secretRestricted).toBe(true);
    expect(JSON.stringify(live)).not.toContain("do-not-store-this-token");
    const refused = await persistCollectionMerge({
      attemptId: ready.attemptId,
      ownerToken: "rst_expired",
      expectedVersion: live.restitutionVersion ?? 1,
      patch: { lastActivitySummary: "écrasé" },
    });
    expect(refused).toBe(false);
    process.env.STUDIO_GITHUB_PROVIDER = "real";
    const blocked = await collectTripleRestitution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    expect(blocked.reason).toBe("CURSOR_OR_GITHUB_REAL_FORBIDDEN");
    expect(blocked.dispatchCalls).toBe(0);
  });

  it("keeps the acquired report when two collections overlap", async () => {
    const attached = await attachedProject();
    const { ready } = await dispatchedNominal(attached);
    let release!: () => void;
    let entered!: () => void;
    const enteredGate = new Promise<void>((resolve) => {
      entered = resolve;
    });
    const releaseGate = new Promise<void>((resolve) => {
      release = resolve;
    });
    tripleRestitutionTestHooks.beforeGitRead = () => {
      entered();
      return releaseGate;
    };
    const first = dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    await enteredGate;
    const second = await collectTripleRestitution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    release();
    const winner = await first;
    expect(winner.status).toBe("COMPLETED");
    expect(second.reason).toBe("COLLECTION_CLAIM_HELD");
    expect(second.dispatchCalls).toBe(0);
    expect(second.noraCalled).toBe(false);
    const live = JSON.parse(
      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!
        .resultJson,
    ) as CursorLiveProjection;
    expect(live.sdkOriginalReport?.originalText).toContain(ready.attemptId);
    expect(live.tripleRestitution?.handoff.availability).toBe("accessible");
    const handoffs = await db
      .select()
      .from(realizationHandoffs)
      .where(eq(realizationHandoffs.attemptId, ready.attemptId));
    expect(handoffs).toHaveLength(1);
    const quals = await db
      .select()
      .from(realizationQualifications)
      .where(eq(realizationQualifications.attemptId, ready.attemptId));
    expect(quals.length).toBeLessThanOrEqual(1);
  }, 20_000);

  it("keeps the SDK report when the repository is detached during collection", async () => {
    const attached = await attachedProject();
    const { ready } = await dispatchedNominal(attached);
    tripleRestitutionTestHooks.beforeGitRead = async () => {
      await detachProjectLink(ready.seeded.pilotId, ready.seeded.projectId, attached.linkId);
    };
    const dispatched = await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(dispatched.status).toBe("COMPLETED");
    const live = JSON.parse(
      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!
        .resultJson,
    ) as CursorLiveProjection;
    expect(live.sdkOriginalReport?.originalText).toContain(ready.attemptId);
    // 17/12: attachment is contextual. Detach is not a GitHub permission revocation.
    expect(live.tripleRestitution?.handoff.availability).toBe("accessible");
    const sources = await listProjectGitSources(ready.seeded.pilotId, ready.seeded.projectId);
    expect(sources.find((item) => item.fullName === attached.repo.fullName)?.projectAttachment).toBe("none");
    expect(sources.find((item) => item.fullName === attached.repo.fullName)?.access).toBe("current");
    const quals = await db
      .select()
      .from(realizationQualifications)
      .where(eq(realizationQualifications.attemptId, ready.attemptId));
    expect(quals.length).toBeLessThanOrEqual(1);
  });

  function manifestEntry(
    attemptId: string,
    repository: string,
    commit: string,
    path: string,
    contentFingerprint: string | null,
  ) {
    return {
      kind: "file",
      role: "production",
      attemptId,
      repository,
      branch: "qualif/c4",
      commit,
      path,
      nativeRef: null,
      availability: "declared",
      contentFingerprint,
      absenceReason: null,
    };
  }

  it("rejects a secret manifest without storing it", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    const handoffSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
      "docs/handoff.md": handoffMarkdown(handoffIdentity(ready, attached.repo.fullName)),
      "docs/manifest.json": "api_key=supersecretvalue",
    });
    __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
      JSON.stringify({
        format: "sfia.cursor.sdk-report",
        version: "v1",
        projectId: ready.seeded.projectId,
        interventionId: ready.contract.interventionId,
        contractId: ready.contract.id,
        contractVersion: ready.contract.version,
        contractFingerprint: ready.contract.fingerprint,
        attemptId,
        summary: "Note publiée.",
        done: [],
        notDone: [],
        declaredVerdict: "terminé",
        expectedResult: "note",
        testsRun: [],
        testsFailed: [],
        testsNotRun: [],
        blockers: [],
        reserves: [],
        limits: [],
        repository: attached.repo.fullName,
        branchUsed: "qualif/c4",
        workSha: handoffSha,
        handoffCommitSha: handoffSha,
        handoffPath: "docs/handoff.md",
        manifestPath: "docs/manifest.json",
        absences: [],
        sdkRunId: runId,
      }),
    );
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const live = JSON.parse(
      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!.resultJson,
    ) as CursorLiveProjection;
    expect(live.tripleRestitution?.manifestAvailability).toBe("rejected");
    expect(live.tripleRestitution?.manifestReason).toBe("SECRET_RESTRICTED");
    expect(live.tripleRestitution?.manifestText ?? null).toBeNull();
    expect(JSON.stringify(live)).not.toContain("supersecretvalue");
  });

  it("does not read a manifest entry from another repository", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    const note = "note du dépôt autorisé";
    const workSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
      "docs/note.md": note,
    });
    const handoffSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
      "docs/handoff.md": handoffMarkdown(handoffIdentity(ready, attached.repo.fullName)),
      "docs/manifest.json": JSON.stringify({
        format: "sfia.cursor.collection-manifest",
        version: "v1",
        entries: [manifestEntry(ready.attemptId, "autre/depot", workSha, "docs/note.md", null)],
      }),
    });
    __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
      JSON.stringify({
        format: "sfia.cursor.sdk-report",
        version: "v1",
        projectId: ready.seeded.projectId,
        interventionId: ready.contract.interventionId,
        contractId: ready.contract.id,
        contractVersion: ready.contract.version,
        contractFingerprint: ready.contract.fingerprint,
        attemptId,
        summary: "Note publiée.",
        done: ["docs/note.md"],
        notDone: [],
        declaredVerdict: "terminé",
        expectedResult: "note",
        testsRun: [],
        testsFailed: [],
        testsNotRun: [],
        blockers: [],
        reserves: [],
        limits: [],
        repository: attached.repo.fullName,
        branchUsed: "qualif/c4",
        workSha,
        handoffCommitSha: handoffSha,
        handoffPath: "docs/handoff.md",
        manifestPath: "docs/manifest.json",
        absences: [],
        sdkRunId: runId,
      }),
    );
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const live = JSON.parse(
      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!.resultJson,
    ) as CursorLiveProjection;
    expect(live.tripleRestitution?.productionRefs?.[0]?.reason).toBe("OTHER_REPOSITORY");
    expect(live.tripleRestitution?.productionRefs?.[0]?.availability).toBe("rejected");
  });

  it("rejects a piece whose fingerprint does not match the received bytes", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    const workSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
      "docs/note.md": "note scripted",
    });
    const handoffSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
      "docs/handoff.md": handoffMarkdown(handoffIdentity(ready, attached.repo.fullName)),
      "docs/manifest.json": JSON.stringify({
        format: "sfia.cursor.collection-manifest",
        version: "v1",
        entries: [manifestEntry(ready.attemptId, attached.repo.fullName, workSha, "docs/note.md", "0".repeat(64))],
      }),
    });
    __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
      JSON.stringify({
        format: "sfia.cursor.sdk-report",
        version: "v1",
        projectId: ready.seeded.projectId,
        interventionId: ready.contract.interventionId,
        contractId: ready.contract.id,
        contractVersion: ready.contract.version,
        contractFingerprint: ready.contract.fingerprint,
        attemptId,
        summary: "Note publiée.",
        done: ["docs/note.md"],
        notDone: [],
        declaredVerdict: "terminé",
        expectedResult: "note",
        testsRun: [],
        testsFailed: [],
        testsNotRun: [],
        blockers: [],
        reserves: [],
        limits: [],
        repository: attached.repo.fullName,
        branchUsed: "qualif/c4",
        workSha,
        handoffCommitSha: handoffSha,
        handoffPath: "docs/handoff.md",
        manifestPath: "docs/manifest.json",
        absences: [],
        sdkRunId: runId,
      }),
    );
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const live = JSON.parse(
      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!.resultJson,
    ) as CursorLiveProjection;
    expect(live.tripleRestitution?.productionRefs?.[0]?.reason).toBe("PIECE_FINGERPRINT_MISMATCH");
    expect(live.tripleRestitution?.productionRefs?.[0]?.availability).toBe("incoherent");
  });

  it("withholds the handoff after revocation and keeps the stored row", async () => {
    const attached = await attachedProject();
    const { ready } = await dispatchedNominal(attached);
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const before = await getRealizationHandoff({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(before.handoff?.reportMarkdown).toContain("Identification");
    await db
      .update(authorizedRepositories)
      .set({ status: "REMOVED" })
      .where(eq(authorizedRepositories.id, attached.repo.id));
    const after = await getRealizationHandoff({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(after.currentAccess).toBe("inaccessible");
    expect(after.handoff?.reportMarkdown).toBeNull();
    expect(after.handoff?.integrityHash).toBe(before.handoff?.integrityHash);
    const stored = (
      await db.select().from(realizationHandoffs).where(eq(realizationHandoffs.attemptId, ready.attemptId))
    )[0]!;
    expect(stored.reportMarkdown).toContain("Identification");
    const consulted = await getCursorAttempt({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(consulted.live.tripleRestitution?.handoffMarkdown ?? null).toBeNull();
    expect(consulted.live.sdkOriginalReport?.originalText).toContain(ready.attemptId);
  });

  it("keeps a markdown SDK report consultable when no git restitution was collected", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    const markdown = `# Analyse Procura\n\n${"Ligne de contenu métier. ".repeat(80)}`;
    __setScriptedResultFactoryForTests(() => markdown);
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const consulted = await getCursorAttempt({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(consulted.live.sdkOriginalReport?.originalText).toBe(markdown);
    expect(consulted.live.reportMarkdown).toBe(markdown);
    expect(consulted.live.tripleRestitution?.handoff.repository ?? "").toBe("");
    expect(consulted.live.tripleRestitution?.productions.repository ?? "").toBe("");
  });

  it("reads a previously inaccessible piece on the next collection", async () => {
    const attached = await attachedProject();
    const { ready, workSha } = await dispatchedNominal(attached);
    const noteFingerprint = createHash("sha256").update("note scripted", "utf8").digest("hex");
    const handoffSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
      "docs/handoff.md": handoffMarkdown(handoffIdentity(ready, attached.repo.fullName)),
      "docs/manifest.json": JSON.stringify({
        format: "sfia.cursor.collection-manifest",
        version: "v1",
        entries: [manifestEntry(ready.attemptId, attached.repo.fullName, workSha, "docs/note.md", noteFingerprint)],
      }),
    });
    __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
      JSON.stringify({
        format: "sfia.cursor.sdk-report",
        version: "v1",
        projectId: ready.seeded.projectId,
        interventionId: ready.contract.interventionId,
        contractId: ready.contract.id,
        contractVersion: ready.contract.version,
        contractFingerprint: ready.contract.fingerprint,
        attemptId,
        summary: "Note publiée.",
        done: ["docs/note.md"],
        notDone: [],
        declaredVerdict: "terminé",
        expectedResult: "note",
        testsRun: [],
        testsFailed: [],
        testsNotRun: [],
        blockers: [],
        reserves: [],
        limits: [],
        repository: attached.repo.fullName,
        branchUsed: "qualif/c4",
        workSha,
        handoffCommitSha: handoffSha,
        handoffPath: "docs/handoff.md",
        manifestPath: "docs/manifest.json",
        absences: [],
        sdkRunId: runId,
      }),
    );
    tripleRestitutionTestHooks.failPieceReads = 1;
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const first = JSON.parse(
      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!.resultJson,
    ) as CursorLiveProjection;
    expect(
      first.tripleRestitution?.productionRefs?.some(
        (item) => item.path === "docs/note.md" && item.availability === "inaccessible",
      ),
    ).toBe(true);
    const callsBefore = getScriptedMutationCounts();
    const second = await collectTripleRestitution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(second.ran).toBe(true);
    expect(second.dispatchCalls).toBe(0);
    expect(getScriptedMutationCounts()).toEqual(callsBefore);
    const live = JSON.parse(
      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!.resultJson,
    ) as CursorLiveProjection;
    expect(live.tripleRestitution?.productionRefs?.some((item) => item.path === "docs/note.md" && item.availability === "accessible")).toBe(true);
  });

  it("keeps an incomplete identity consultable and refuses a duplicated identity", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    const identity = handoffIdentity(ready, attached.repo.fullName);
    delete identity.projectId;
    const handoffSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
      "docs/handoff.md": handoffMarkdown(identity),
      "docs/manifest.json": JSON.stringify({ format: "sfia.cursor.collection-manifest", version: "v1", entries: [] }),
    });
    __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
      JSON.stringify({
        format: "sfia.cursor.sdk-report",
        version: "v1",
        projectId: ready.seeded.projectId,
        interventionId: ready.contract.interventionId,
        contractId: ready.contract.id,
        contractVersion: ready.contract.version,
        contractFingerprint: ready.contract.fingerprint,
        attemptId,
        summary: "Note publiée.",
        done: [],
        notDone: [],
        declaredVerdict: "terminé",
        expectedResult: "note",
        testsRun: [],
        testsFailed: [],
        testsNotRun: [],
        blockers: [],
        reserves: [],
        limits: [],
        repository: attached.repo.fullName,
        branchUsed: "qualif/c4",
        workSha: handoffSha,
        handoffCommitSha: handoffSha,
        handoffPath: "docs/handoff.md",
        manifestPath: "docs/manifest.json",
        absences: [],
        sdkRunId: runId,
      }),
    );
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const incomplete = JSON.parse(
      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!.resultJson,
    ) as CursorLiveProjection;
    expect(incomplete.tripleRestitution?.handoff.availability).toBe("format_incomplete");
    expect(incomplete.tripleRestitution?.handoff.reason).toBe("HANDOFF_IDENTITY_INCOMPLETE");
    expect(incomplete.tripleRestitution?.handoffMarkdown).toContain("contractId:");

    const otherAttached = await attachedProject();
    const other = await readyContract(otherAttached);
    const duplicated = handoffMarkdown(handoffIdentity(other, otherAttached.repo.fullName)).replace(
      `projectId: ${other.seeded.projectId}`,
      `projectId: autre-projet\nprojectId: ${other.seeded.projectId}`,
    );
    const duplicatedSha = scriptedPutTree(other.seeded.pilotId, otherAttached.repo.fullName, "qualif/c4", {
      "docs/handoff.md": duplicated,
      "docs/manifest.json": JSON.stringify({ format: "sfia.cursor.collection-manifest", version: "v1", entries: [] }),
    });
    __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
      JSON.stringify({
        format: "sfia.cursor.sdk-report",
        version: "v1",
        projectId: other.seeded.projectId,
        interventionId: other.contract.interventionId,
        contractId: other.contract.id,
        contractVersion: other.contract.version,
        contractFingerprint: other.contract.fingerprint,
        attemptId,
        summary: "Note publiée.",
        done: [],
        notDone: [],
        declaredVerdict: "terminé",
        expectedResult: "note",
        testsRun: [],
        testsFailed: [],
        testsNotRun: [],
        blockers: [],
        reserves: [],
        limits: [],
        repository: otherAttached.repo.fullName,
        branchUsed: "qualif/c4",
        workSha: duplicatedSha,
        handoffCommitSha: duplicatedSha,
        handoffPath: "docs/handoff.md",
        manifestPath: "docs/manifest.json",
        absences: [],
        sdkRunId: runId,
      }),
    );
    await dispatchCursorExecution({
      pilotId: other.seeded.pilotId,
      projectId: other.seeded.projectId,
      attemptId: other.attemptId,
    });
    const contradicted = JSON.parse(
      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, other.attemptId)).limit(1))[0]!.resultJson,
    ) as CursorLiveProjection;
    expect(contradicted.tripleRestitution?.handoff.availability).toBe("incoherent");
    expect(contradicted.tripleRestitution?.handoff.reason).toBe("HANDOFF_IDENTITY_DUPLICATED");
    expect(contradicted.tripleRestitution?.handoffMarkdown ?? null).toBeNull();
  });

  it("applies a STOP that arrives while the run identity is being handled", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    continuityTestHooks.duringProviderHandling = async () => {
      await requestStopCursorExecution({
        pilotId: ready.seeded.pilotId,
        projectId: ready.seeded.projectId,
        attemptId: ready.attemptId,
      });
    };
    const dispatched = await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(dispatched.live.terminalStatus).toBe("cancelled");
    expect(dispatched.live.stopObservedAt).toBeTruthy();
    const rows = await db.select().from(effectAttempts).where(eq(effectAttempts.projectId, ready.seeded.projectId));
    expect(rows.filter((row) => row.kind === "CURSOR_EXECUTION")).toHaveLength(1);
  });

  it("does not return a sensitive production to the pilot", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    const workSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
      "docs/note.md": "api_key=supersecretvalue",
    });
    const handoffSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
      "docs/handoff.md": handoffMarkdown(handoffIdentity(ready, attached.repo.fullName)),
      "docs/manifest.json": JSON.stringify({
        format: "sfia.cursor.collection-manifest",
        version: "v1",
        entries: [manifestEntry(ready.attemptId, attached.repo.fullName, workSha, "docs/note.md", createHash("sha256").update("api_key=supersecretvalue", "utf8").digest("hex"))],
      }),
    });
    __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
      JSON.stringify({
        format: "sfia.cursor.sdk-report",
        version: "v1",
        projectId: ready.seeded.projectId,
        interventionId: ready.contract.interventionId,
        contractId: ready.contract.id,
        contractVersion: ready.contract.version,
        contractFingerprint: ready.contract.fingerprint,
        attemptId,
        summary: "Note publiée.",
        done: ["docs/note.md"],
        notDone: [],
        declaredVerdict: "terminé",
        expectedResult: "note",
        testsRun: [],
        testsFailed: [],
        testsNotRun: [],
        blockers: [],
        reserves: [],
        limits: [],
        repository: attached.repo.fullName,
        branchUsed: "qualif/c4",
        workSha,
        handoffCommitSha: handoffSha,
        handoffPath: "docs/handoff.md",
        manifestPath: "docs/manifest.json",
        absences: [],
        sdkRunId: runId,
      }),
    );
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const consulted = await getCursorAttempt({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const piece = consulted.live.tripleRestitution?.productionRefs?.find((item) => item.path === "docs/note.md");
    expect(piece?.content ?? null).toBeNull();
    expect(piece?.reason).toBe("SECRET_RESTRICTED");
    expect(JSON.stringify(consulted)).not.toContain("supersecretvalue");
  });

  it("collects a terminal attempt without an active claim and does not collect twice", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
    )[0]!;
    const live = JSON.parse(row.resultJson) as CursorLiveProjection & { claim?: { releasedAt?: string | null } };
    if (live.claim) live.claim.releasedAt = "2026-12-11T10:00:00.000Z";
    live.terminalStatus = "finished";
    live.runId = `run-${ready.attemptId}`;
    live.agentId = `agent-${ready.attemptId}`;
    live.transmissionFingerprint = "fp-kept";
    live.transmissionText = "texte conservé";
    live.stopRequestedAt = "2026-12-11T10:00:00.000Z";
    await db.update(effectAttempts).set({
      status: "COMPLETED",
      resultJson: JSON.stringify(live),
      updatedAt: new Date(),
    }).where(eq(effectAttempts.id, ready.attemptId));
    await ensureTerminalRestitution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const collected = JSON.parse(
      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!.resultJson,
    ) as CursorLiveProjection;
    expect(collected.transmissionFingerprint).toBe("fp-kept");
    expect(collected.stopRequestedAt).toBe("2026-12-11T10:00:00.000Z");
    expect(collected.tripleRestitution?.collectedAt ?? collected.restitutionPipelineStatus).toBeTruthy();
    const stamp = collected.tripleRestitution?.collectedAt ?? null;
    const handoffs = await db.select().from(realizationHandoffs).where(eq(realizationHandoffs.attemptId, ready.attemptId));
    await ensureTerminalRestitution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const again = JSON.parse(
      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!.resultJson,
    ) as CursorLiveProjection;
    expect(again.tripleRestitution?.collectedAt ?? null).toBe(stamp);
    const handoffsAgain = await db.select().from(realizationHandoffs).where(eq(realizationHandoffs.attemptId, ready.attemptId));
    expect(handoffsAgain).toHaveLength(handoffs.length);
  });

  it("keeps a concurrent stop when a claimed observation writes only new facts", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
    )[0]!;
    const live = JSON.parse(row.resultJson) as CursorLiveProjection;
    const claim = mintClaim(null);
    live.runId = `run-${ready.attemptId}`;
    live.agentId = `agent-${ready.attemptId}`;
    live.transmissionFingerprint = "fp-kept";
    live.transmissionText = "texte conservé";
    live.stopRequestedAt = "2026-12-11T10:00:00.000Z";
    live.reportMarkdown = "rapport original";
    await db.update(effectAttempts).set({
      status: "DISPATCHED",
      resultJson: writeClaimInto(JSON.stringify(live), claim),
      updatedAt: new Date(),
    }).where(eq(effectAttempts.id, ready.attemptId));
    const stale = {
      ...live,
      stopRequestedAt: null,
      transmissionText: "remplacé",
      transmissionFingerprint: "autre",
      reportMarkdown: null,
      terminalStatus: "finished" as const,
      observations: [{ key: "natural-end:test", kind: "natural_end" as const, source: "SDK" as const, observedAt: "t", summary: "fin" }],
    };
    await persistCursorOwnedResult({
      attemptId: ready.attemptId,
      claimToken: claim.claimToken,
      resultJson: JSON.stringify(observationFacts(stale)),
      status: "COMPLETED",
      release: true,
    });
    const stored = JSON.parse(
      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!.resultJson,
    ) as CursorLiveProjection;
    expect(stored.terminalStatus).toBe("finished");
    expect(stored.stopRequestedAt).toBe("2026-12-11T10:00:00.000Z");
    expect(stored.transmissionFingerprint).toBe("fp-kept");
    expect(stored.transmissionText).toBe("texte conservé");
    expect(stored.reportMarkdown).toBe("rapport original");
    expect(stored.observations?.some((item) => item.key === "natural-end:test")).toBe(true);
    await ensureTerminalRestitution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const after = JSON.parse(
      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!.resultJson,
    ) as CursorLiveProjection;
    expect(after.transmissionFingerprint).toBe("fp-kept");
    expect(after.tripleRestitution?.collectedAt ?? after.restitutionPipelineStatus).toBeTruthy();
  });

  it("parcours A — a markdown report is consultable without a handoff, a manifest or a verdict", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached, {
      gitNeed: "not_required",
      gitEffect: "none",
      publicationOps: [],
      includeRepository: false,
    });
    expect(contractRestitutionExpectations(ready.contract.body)).toEqual({
      handoffExpectation: "expected",
      productionsExpectation: "unknown",
    });
    const markdown = "# Analyse\n\nRapport seul. Aucune publication Git.\n";
    __setScriptedResultFactoryForTests(() => markdown);
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const qualifications = await db
      .select()
      .from(realizationQualifications)
      .where(eq(realizationQualifications.attemptId, ready.attemptId));
    expect(qualifications).toHaveLength(0);
    const stored = await getCursorAttempt({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(stored.live.tripleRestitution?.handoff.availability).toBe("not_received");
    expect(stored.live.tripleRestitution?.handoff.commitSha ?? null).toBeNull();
    expect(stored.live.tripleRestitution?.productions.availability).not.toBe("publication_observed");
    await db.delete(realizationHandoffs).where(eq(realizationHandoffs.attemptId, ready.attemptId));
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId: ready.seeded.pilotId,
      sessionId: "parcours-a",
      authMode: "dev",
    } as never);
    const response = await getQualification(new Request("http://studio.local/qualification"), {
      params: Promise.resolve({
        projectId: ready.seeded.projectId,
        attemptId: ready.attemptId,
      }),
    });
    expect(response.status).toBe(200);
    const body = (await response.json()) as {
      status: string;
      qualification: { verdict?: string } | null;
      dossier: { availability: string; qualificationState: string; restitutions: { sdk: { usable: boolean } } };
    };
    expect(body.status).toBe("MISSING");
    expect(body.qualification).toBeNull();
    expect(body.dossier.availability).toBe("partial");
    expect(body.dossier.qualificationState).toBe("pending");
    expect(body.dossier.restitutions.sdk.usable).toBe(true);
    const followup = projectRealizationFollowup({
      status: "COMPLETED",
      terminalStatus: "finished",
      sdkAvailability: "format_incomplete",
      handoffAvailability: "not_received",
      productionsAvailability: "not_observed",
      ...contractRestitutionExpectations(ready.contract.body),
    });
    expect(followup.kind).toBe("finished_partial");
    const continuity = await resolveRealizationContinuityContext({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(continuity.status).toBe("authorized");
    expect(continuity.qualificationId).toBeNull();
    expect(continuity.contractId).toBe(ready.contract.id);
    expect(continuity.contractVersion).toBe(ready.contract.version);
    const lines = await authorizedReaderLines({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(lines.join("\n")).toContain("Rapport SDK : identifié");
    const sdk = await readSdkOriginalReport({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
      budget: { remainingCalls: 2, remainingChars: 4000 },
    });
    expect(sdk.coverage).toBe("CONSULTED");
    expect(sdk.content).toContain("Rapport seul");
    const outsider = await readSdkOriginalReport({
      pilotId: newId("pilot"),
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
      budget: { remainingCalls: 2, remainingChars: 4000 },
    });
    expect(outsider.coverage).toBe("DENIED");
    expect(outsider.content).toBeNull();
  });

  it("does not treat a read repository without publication as a missing Git production", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached, {
      gitNeed: "required",
      gitEffect: "read",
      publicationOps: [],
    });
    expect(contractRestitutionExpectations(ready.contract.body)).toEqual({
      handoffExpectation: "expected",
      productionsExpectation: "unknown",
    });
    __setScriptedResultFactoryForTests(() => "# Lecture\n\nLe dépôt est consulté. Aucune publication.\n");
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId: ready.seeded.pilotId,
      sessionId: "lecture",
      authMode: "dev",
    } as never);
    const response = await getQualification(new Request("http://studio.local/qualification"), {
      params: Promise.resolve({
        projectId: ready.seeded.projectId,
        attemptId: ready.attemptId,
      }),
    });
    const body = (await response.json()) as { dossier: { availability: string } };
    expect(body.dossier.availability).toBe("partial");
  });

  it("parcours B — a minimal git piece stays readable after revocation of the report path", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    const sha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/parcours-b", {
      "docs/note.md": "note parcours B",
    });
    const markdown = [
      "Rapport documentaire.",
      "",
      "```sfia-git-piece",
      `repository: ${attached.repo.fullName}`,
      `commit: ${sha}`,
      "path: docs/note.md",
      "```",
    ].join("\n");
    __setScriptedResultFactoryForTests(() => markdown);
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const qualifications = await db
      .select()
      .from(realizationQualifications)
      .where(eq(realizationQualifications.attemptId, ready.attemptId));
    expect(qualifications).toHaveLength(0);
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId: ready.seeded.pilotId,
      sessionId: "parcours-b",
      authMode: "dev",
    } as never);
    const response = await getQualification(new Request("http://studio.local/qualification"), {
      params: Promise.resolve({
        projectId: ready.seeded.projectId,
        attemptId: ready.attemptId,
      }),
    });
    const body = (await response.json()) as {
      qualification: unknown;
      dossier: {
        availability: string;
        limits: string[];
        restitutions: { productions: { usable: boolean }; sdk: { usable: boolean } };
      };
    };
    expect(body.qualification).toBeNull();
    expect(body.dossier.restitutions.sdk.usable).toBe(true);
    expect(body.dossier.restitutions.productions.usable).toBe(true);
    expect(body.dossier.limits).toContain("EXPECTED_RESTITUTION_ABSENT");
    expect(body.dossier.availability).toBe("partial");
    const scope = {
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
      budget: { remainingCalls: 4, remainingChars: 8000 },
    };
    const file = await readGitFile({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      repositoryId: attached.repo.id,
      path: "docs/note.md",
      ref: sha,
    });
    expect(file.content).toContain("note parcours B");
    const outsideSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/parcours-b-side", {
      "docs/side.md": "hors inventaire",
    });
    const outside = await readGitFile({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      repositoryId: attached.repo.id,
      path: "docs/side.md",
      ref: outsideSha,
    });
    expect(outside.content).toContain("hors inventaire");
    const storedAfter = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
    )[0]!;
    const refsAfter = (JSON.parse(storedAfter.resultJson) as CursorLiveProjection).tripleRestitution?.productionRefs ?? [];
    expect(refsAfter.some((item) => item.path === "docs/side.md")).toBe(false);
    const continuity = await resolveRealizationContinuityContext({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(continuity.status).toBe("authorized");
    expect(continuity.contractId).toBe(ready.contract.id);
    await detachProjectLink(ready.seeded.pilotId, ready.seeded.projectId, attached.linkId);
    const sdkAfter = await readSdkOriginalReport({
      ...scope,
      budget: { remainingCalls: 2, remainingChars: 4000 },
    });
    expect(sdkAfter.coverage).toBe("CONSULTED");
    expect(sdkAfter.content).toContain("Rapport documentaire");
    const afterDetach = await readGitFile({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      repositoryId: attached.repo.id,
      path: "docs/note.md",
      ref: sha,
    });
    expect(afterDetach.content).toContain("note parcours B");
    await db
      .update(authorizedRepositories)
      .set({ status: "REMOVED" })
      .where(eq(authorizedRepositories.id, attached.repo.id));
    await expect(readGitFile({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      repositoryId: attached.repo.id,
      path: "docs/note.md",
      ref: sha,
    })).rejects.toThrow();
    const again = await collectTripleRestitution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(again.dispatchCalls).toBe(0);
  });

  it("does not treat a withdrawn repository as a current read right", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached, {
      gitNeed: "not_required",
      gitEffect: "none",
      publicationOps: [],
      includeRepository: false,
    });
    const handoffMarker = "HANDOFF_MARKER_synthetic_only";
    const verdictMarker = "VERDICT_MARKER_synthetic_only";
    __setScriptedResultFactoryForTests(() => "# Rapport autorisé\n\nAucun secret.\n");
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const stored = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
    )[0]!;
    const live = JSON.parse(stored.resultJson) as CursorLiveProjection;
    live.tripleRestitution = {
      ...(live.tripleRestitution ?? {
        sdk: { availability: "format_incomplete", provenance: "SDK" },
        handoff: { availability: "accessible", provenance: "GIT" },
        productions: { availability: "not_observed", provenance: "GIT" },
      }),
      handoff: {
        ...(live.tripleRestitution?.handoff ?? { availability: "accessible", provenance: "GIT" }),
        availability: "accessible",
        repository: attached.repo.fullName,
      },
      handoffMarkdown: handoffMarker,
      productions: {
        ...(live.tripleRestitution?.productions ?? { availability: "accessible", provenance: "GIT" }),
        availability: "accessible",
        repository: attached.repo.fullName,
        commitSha: attached.baseSha,
      },
    };
    await db.update(effectAttempts).set({ resultJson: JSON.stringify(live) }).where(eq(effectAttempts.id, ready.attemptId));
    await db.insert(realizationQualifications).values({
      id: newId("rqual"),
      attemptId: ready.attemptId,
      projectId: ready.seeded.projectId,
      pilotId: ready.seeded.pilotId,
      status: "RECORDED",
      verdict: verdictMarker,
      rubricsJson: "[]",
      limitsJson: "[]",
      historyJson: "[]",
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    const currentSources = await listProjectGitSources(ready.seeded.pilotId, ready.seeded.projectId);
    expect(currentSources.find((item) => item.fullName === attached.repo.fullName)?.access).toBe("current");
    const open = await getCursorAttempt({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(open.live.sdkOriginalReport?.originalText).toContain("Rapport autorisé");
    expect(open.live.tripleRestitution?.handoffMarkdown).toContain(handoffMarker);
    const plan = JSON.parse(stored.planJson) as { workspaceCwd?: string };
    expect(plan.workspaceCwd).toBeTruthy();
    mkdirSync(plan.workspaceCwd!, { recursive: true });
    writeFileSync(join(plan.workspaceCwd!, "note.txt"), "api_key=syntheticmarker123\n");
    const workspace = await readAttemptWorkspaceFile(
      {
        pilotId: ready.seeded.pilotId,
        projectId: ready.seeded.projectId,
        attemptId: ready.attemptId,
        budget: { remainingCalls: 2, remainingChars: 4000 },
      },
      "note.txt",
    );
    expect(workspace.coverage).toBe("DENIED");
    expect(workspace.content).toBeNull();
    expect(JSON.stringify(workspace)).not.toContain("syntheticmarker123");
    await db
      .update(authorizedRepositories)
      .set({ status: "REMOVED" })
      .where(eq(authorizedRepositories.id, attached.repo.id));
    const withdrawn = await listProjectGitSources(ready.seeded.pilotId, ready.seeded.projectId);
    expect(withdrawn.find((item) => item.fullName === attached.repo.fullName)?.access).toBe("withdrawn");
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId: ready.seeded.pilotId,
      sessionId: "withdrawn",
      authMode: "dev",
    } as never);
    const dispatched = await postDispatch(new Request("http://studio.local/dispatch", { method: "POST" }), {
      params: Promise.resolve({ projectId: ready.seeded.projectId, attemptId: ready.attemptId }),
    });
    const dispatchedBody = await dispatched.json();
    const serialized = JSON.stringify(dispatchedBody);
    expect(serialized).not.toContain(handoffMarker);
    expect(serialized).toContain("Rapport autorisé");
    const closed = await getCursorAttempt({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(closed.live.sdkOriginalReport?.originalText).toContain("Rapport autorisé");
    expect(closed.live.tripleRestitution?.handoffMarkdown ?? null).toBeNull();
    expect(closed.live.tripleRestitution?.handoff.currentAccess).not.toBe("authorized");
    const qualification = await readStudioQualification({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
      budget: { remainingCalls: 2, remainingChars: 4000 },
    });
    expect(qualification.verdict ?? null).toBeNull();
    expect(JSON.stringify(qualification)).not.toContain(verdictMarker);
    const sdk = await readSdkOriginalReport({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
      budget: { remainingCalls: 2, remainingChars: 4000 },
    });
    expect(sdk.coverage).toBe("CONSULTED");
    expect(sdk.content).toContain("Rapport autorisé");
    const kept = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
    )[0]!;
    expect(kept.resultJson).toContain(handoffMarker);
  });
});
