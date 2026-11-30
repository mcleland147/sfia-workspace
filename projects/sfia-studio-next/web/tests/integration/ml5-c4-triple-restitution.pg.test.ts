/**
 * C4 — three restitution objects, SCRIPTED Cursor and SCRIPTED Git.
 * Collection does not dispatch again and does not qualify D8 or call Nora.
 */
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, realizationHandoffs, realizationQualifications } from "@/db/schema";
import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
import { continuityTestHooks } from "@/domains/execution/realization-continuity";
import {
  authorizeCursorExecution,
  dispatchCursorExecution,
  prepareCursorExecution,
  requestStopCursorExecution,
} from "@/domains/execution/cursor-attempt-service";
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
import { getTechnicalContract } from "@/domains/execution/technical-contract";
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

async function readyContract(attached: Awaited<ReturnType<typeof attachedProject>>) {
  const { seeded, repo } = attached;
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
      intents: [],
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
    gitNeed: "required",
    gitEffect: "mutate",
    repositoryFullName: repo.fullName,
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

  it("collects the three objects after Oui without D8, Nora or a second send", async () => {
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
    expect(qual).toBeFalsy();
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
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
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
    const first = collectTripleRestitution({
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
    expect(winner.ran).toBe(true);
    expect(winner.dispatchCalls).toBe(0);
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
    expect(quals).toHaveLength(0);
  });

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
    expect(live.tripleRestitution?.handoff.availability).toBe("inaccessible");
    expect(live.tripleRestitution?.handoffMarkdown ?? null).toBeNull();
    const quals = await db
      .select()
      .from(realizationQualifications)
      .where(eq(realizationQualifications.attemptId, ready.attemptId));
    expect(quals).toHaveLength(0);
  });
});
