import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

vi.mock("@/domains/identity/session", () => ({ requireStudioSession: vi.fn() }));

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { authorizedRepositories, effectAttempts } from "@/db/schema";
import { requireStudioSession } from "@/domains/identity/session";
import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
import {
  authorizeCursorExecution,
  dispatchCursorExecution,
  prepareCursorExecution,
  reconcileCursorExecution,
} from "@/domains/execution/cursor-attempt-service";
import {
  __resetScriptedCursorRunsForTests,
  __setCursorIdentityReaderForTests,
  __setLiveSdkBoundaryForTests,
} from "@/domains/execution/cursor-sdk-adapter";
import {
  getCursorLiveSupervisor,
  stopCursorLiveSupervisor,
} from "@/domains/execution/cursor-live-supervisor";
import { getTechnicalContract } from "@/domains/execution/technical-contract";
import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
import { resolveCursorWorkspace } from "@/domains/execution/workspace-resolver";
import {
  completeGitHubAuthorization,
  startGitHubAuthorization,
} from "@/domains/integrations/authorization-service";
import { attachRepositoryToProject } from "@/domains/integrations/project-link-service";
import { listGitRefs } from "@/domains/integrations/resource-service";
import { resetScriptedStore, scriptedRegisterInstallationRepo } from "@/domains/integrations/scripted-github-provider";
import { POST as stopRoute } from "@/app/api/projects/[projectId]/realization/attempts/[attemptId]/stop/route";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
import { newId } from "@/lib/ids";

const saved = {
  mode: process.env.SFIA_CURSOR_EFFECT_MODE,
  lane: process.env.STUDIO_LANE,
  gate: process.env.SFIA_C5_QUALIFICATION_GATE,
  project: process.env.SFIA_C5_QUALIFICATION_PROJECT_ID,
  identity: process.env.SFIA_C5_CURSOR_IDENTITY,
  workspace: process.env.SFIA_C5_QUALIFICATION_WORKSPACE,
  contract: process.env.SFIA_C5_QUALIFICATION_CONTRACT_ID,
  attempt: process.env.SFIA_C5_QUALIFICATION_ATTEMPT_ID,
  sdk: process.env.SFIA_C5_QUALIFICATION_SDK,
};

function restoreEnv() {
  const write = (key: string, value: string | undefined) => {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  };
  write("SFIA_CURSOR_EFFECT_MODE", saved.mode);
  write("STUDIO_LANE", saved.lane);
  write("SFIA_C5_QUALIFICATION_GATE", saved.gate);
  write("SFIA_C5_QUALIFICATION_PROJECT_ID", saved.project);
  write("SFIA_C5_CURSOR_IDENTITY", saved.identity);
  write("SFIA_C5_QUALIFICATION_WORKSPACE", saved.workspace);
  write("SFIA_C5_QUALIFICATION_CONTRACT_ID", saved.contract);
  write("SFIA_C5_QUALIFICATION_ATTEMPT_ID", saved.attempt);
  write("SFIA_C5_QUALIFICATION_SDK", saved.sdk);
}

describe("C5 qualification gate", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
    process.env.STUDIO_LANE = "DEV";
    process.env.SFIA_CURSOR_WORKSPACE_ROOT = mkdtempSync(join(tmpdir(), "sfia-c5-ws-"));
  });

  afterEach(() => {
    __resetScriptedCursorRunsForTests();
    restoreEnv();
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    process.env.STUDIO_LANE = "DEV";
  });

  async function qualificationProject() {
    resetScriptedStore();
    const seeded = await seedPilotProjectWithCognitiveFiliation("c5-gate");
    scriptedRegisterInstallationRepo(seeded.pilotId, {
      id: "repo_chantiers",
      owner: "mcleland147",
      name: "chantiers360",
      fullName: "mcleland147/chantiers360",
      defaultBranch: "main",
    });
    const sessionId = newId("sid");
    const started = await startGitHubAuthorization(seeded.pilotId, "/settings/integrations", sessionId);
    const status = await completeGitHubAuthorization({
      pilotId: seeded.pilotId,
      state: started.state,
      studioSessionId: sessionId,
    });
    const repo = status.repositories.find((item) => item.fullName === "mcleland147/chantiers360");
    if (!repo) throw new Error("sandbox repository missing from scripted catalog");
    const attached = await attachRepositoryToProject(seeded.pilotId, seeded.projectId, repo.id);
    const listed = await listGitRefs({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      repositoryId: repo.id,
      refPrefix: "main",
    });
    const base = listed.refs.find((ref) => ref.name === "main");
    if (!base?.sha) throw new Error("scripted base missing");
    const produced = await bridgeNoraTurnToContractPreparation({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      conversationId: newId("conv"),
      turnCommandId: newId("tcmd"),
      userText: "Produire une note technique de qualification",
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
        goal: "Note de qualification",
        desiredOutcome: "Note consultable",
        replyDraft: "",
      } as never,
      observedSources: [{ kind: "GIT", ref: `${repo.fullName}@main`, coverage: "CONSULTED" }],
      productionInstruction: "Produire une note technique de qualification. Instruction technique assez longue.",
      acceptanceCriteria: ["la note est publiée"],
      expectedProofs: ["docs/qualification-c5.md"],
      mission: "Produire une note technique de qualification",
      willDo: "Publier la note",
      expectedResult: "Note consultable",
      attemptPrepare: true,
      realizationOperation: "first",
      gitNeed: "required",
      gitEffect: "mutate",
      repositoryFullName: repo.fullName,
      canonicalProduction: canonicalContractProduction({
        productionInstruction: "Produire une note technique de qualification. Instruction technique assez longue.",
        acceptanceCriteria: ["la note est publiée"],
        desiredOutcome: "Note consultable",
        realizationOperation: "first",
        mission: "Produire une note technique de qualification",
        willDo: "Publier la note",
        expectedResult: "Note consultable",
        expectedProofs: ["docs/qualification-c5.md"],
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
    const workspace = resolveCursorWorkspace({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      workspaceKey: "default",
      ensureDir: true,
    });
    return { seeded, repo, contract, workspace, linkId: attached.linkId };
  }

  function openGate(projectId: string, workspaceCwd: string, contractId: string) {
    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
    process.env.STUDIO_LANE = "DEV";
    process.env.SFIA_C5_QUALIFICATION_GATE = "mcleland147/chantiers360";
    process.env.SFIA_C5_QUALIFICATION_PROJECT_ID = projectId;
    process.env.SFIA_C5_QUALIFICATION_CONTRACT_ID = contractId;
    process.env.SFIA_C5_CURSOR_IDENTITY = "cursor-qualification";
    process.env.SFIA_C5_QUALIFICATION_WORKSPACE = workspaceCwd;
    delete process.env.SFIA_C5_QUALIFICATION_ATTEMPT_ID;
    delete process.env.SFIA_C5_QUALIFICATION_SDK;
    __setCursorIdentityReaderForTests(() => "cursor-qualification");
  }

  it("prepares a live attempt without a campaign gate", async () => {
    const ready = await qualificationProject();
    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
    delete process.env.SFIA_C5_QUALIFICATION_GATE;
    delete process.env.SFIA_C5_QUALIFICATION_PROJECT_ID;
    delete process.env.SFIA_C5_QUALIFICATION_CONTRACT_ID;
    const prepared = await prepareCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      contractId: ready.contract.id,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    expect(prepared.status).toBe("PREPARED");
    expect(prepared.plan.qualificationGate).toBeUndefined();
  });

  it("sends the integral contract once through the substitute when the gate is open", async () => {
    const ready = await qualificationProject();
    openGate(ready.seeded.projectId, ready.workspace.workspaceCwd, ready.contract.id);
    const prepared = await prepareCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      contractId: ready.contract.id,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Oui",
      inspectedFingerprint: ready.contract.fingerprint,
      confirmed: true,
    });
    let calls = 0;
    let seen = "";
    __setLiveSdkBoundaryForTests({
      send: async (input) => {
        calls += 1;
        seen = input.payload;
        return { agentId: "agent-qual", runId: "run-qual", terminalStatus: "finished", resultText: null };
      },
    });
    const dispatched = await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: prepared.attemptId,
    });
    expect(calls).toBe(1);
    expect(seen).toContain(ready.contract.fingerprint);
    expect(seen.length).toBeGreaterThan(80);
    expect(dispatched.limits).toEqual(expect.arrayContaining(["LIVE_PATH_SUBSTITUTED"]));
    expect(dispatched.limits).not.toContain("LIVE_SDK");
    const again = await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: prepared.attemptId,
    });
    expect(again.idempotent).toBe(true);
    expect(calls).toBe(1);
  });

  it("does not revive a scripted attempt by switching the process mode", async () => {
    const ready = await qualificationProject();
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    const prepared = await prepareCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      contractId: ready.contract.id,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Oui",
      inspectedFingerprint: ready.contract.fingerprint,
      confirmed: true,
    });
    openGate(ready.seeded.projectId, ready.workspace.workspaceCwd, ready.contract.id);
    let calls = 0;
    __setLiveSdkBoundaryForTests({
      send: async () => {
        calls += 1;
        return { agentId: "a", runId: "r", terminalStatus: null, resultText: null };
      },
    });
    await expect(
      dispatchCursorExecution({
        pilotId: ready.seeded.pilotId,
        projectId: ready.seeded.projectId,
        attemptId: prepared.attemptId,
      }),
    ).rejects.toThrow(/Qualification réelle fermée|Mode divergent/);
    expect(calls).toBe(0);
  });

  it("supervises the same non-terminal attempt and collects after an observed stop", async () => {
    const ready = await qualificationProject();
    openGate(ready.seeded.projectId, ready.workspace.workspaceCwd, ready.contract.id);
    const prepared = await prepareCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      contractId: ready.contract.id,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Oui",
      inspectedFingerprint: ready.contract.fingerprint,
      confirmed: true,
    });
    let sends = 0;
    let observedRun = "";
    __setLiveSdkBoundaryForTests({
      send: async () => {
        sends += 1;
        const current = (
          await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
        )[0]!;
        const live = JSON.parse(current.resultJson || "{}");
        live.stopRequestedAt = new Date().toISOString();
        await db
          .update(effectAttempts)
          .set({ resultJson: JSON.stringify(live) })
          .where(eq(effectAttempts.id, prepared.attemptId));
        return { agentId: "agent-live", runId: "run-live", terminalStatus: null, resultText: null };
      },
      cancel: async () => ({ status: "running" }),
      observe: async (input) => {
        observedRun = input.runId;
        return { status: "cancelled", resultText: null };
      },
    });
    const dispatched = await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: prepared.attemptId,
    });
    expect(sends).toBe(1);
    expect(dispatched.live.runId).toBe("run-live");
    expect(dispatched.live.terminalStatus).not.toBe("cancelled");
    expect(dispatched.limits).toContain("CANCEL_REQUESTED_NOT_CONFIRMED");
    expect(dispatched.live.observations?.some((item) => item.mode === "SUBSTITUTE")).toBe(true);
    expect(dispatched.live.observations?.every((item) => item.mode !== "SCRIPTED")).toBe(true);
    expect(getCursorLiveSupervisor(prepared.attemptId)?.stopped).toBe(false);
    const reconciled = await reconcileCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: prepared.attemptId,
    });
    expect(observedRun).toBe("run-live");
    expect(reconciled.live.terminalStatus).toBe("cancelled");
    expect(sends).toBe(1);
    const stored = JSON.parse(
      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1))[0]!
        .resultJson,
    );
    expect(JSON.stringify(stored.limits ?? [])).not.toContain("CURSOR_OR_GITHUB_REAL_FORBIDDEN");
    expect(stored.tripleRestitution?.sdk?.mode).not.toBe("LIVE");
    stopCursorLiveSupervisor(prepared.attemptId, "TEST");
  });

  it("refuses a second preparatory attempt and allows another after release", async () => {
    const ready = await qualificationProject();
    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
    await prepareCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      contractId: ready.contract.id,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await expect(
      prepareCursorExecution({
        pilotId: ready.seeded.pilotId,
        projectId: ready.seeded.projectId,
        contractId: ready.contract.id,
        correlationKey: newId("corr"),
        workspaceKey: "default",
      }),
    ).rejects.toThrow(/préparatoire/);
    await db
      .update(effectAttempts)
      .set({ status: "CANCELLED" })
      .where(eq(effectAttempts.projectId, ready.seeded.projectId));
    const next = await prepareCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      contractId: ready.contract.id,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    expect(next.status).toBe("PREPARED");
  });

  it("hides a JSON secret from the stop response after revocation", async () => {
    const ready = await qualificationProject();
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    const prepared = await prepareCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      contractId: ready.contract.id,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Oui",
      inspectedFingerprint: ready.contract.fingerprint,
      confirmed: true,
    });
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: prepared.attemptId,
    });
    const row = (await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1))[0]!;
    const live = JSON.parse(row.resultJson);
    live.reportMarkdown = '{"api_key":"quoted-secret-value"}';
    live.terminalStatus = "finished";
    live.tripleRestitution = {
      handoff: { repository: "mcleland147/chantiers360", currentAccess: "authorized" },
      productions: { repository: "mcleland147/chantiers360" },
      handoffMarkdown: "handoff visible avant revocation",
      manifestText: null,
      productionRefs: [],
    };
    await db.update(effectAttempts).set({ resultJson: JSON.stringify(live), status: "COMPLETED" }).where(eq(effectAttempts.id, row.id));
    await db
      .update(authorizedRepositories)
      .set({ status: "REMOVED" })
      .where(eq(authorizedRepositories.id, ready.repo.id));
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId: ready.seeded.pilotId,
      displayName: "owner",
      sessionId: "sess",
      authMode: "dev-test-login",
    });
    const response = await stopRoute(new Request("http://127.0.0.1/stop", { method: "POST" }), {
      params: Promise.resolve({ projectId: ready.seeded.projectId, attemptId: prepared.attemptId }),
    });
    const body = await response.text();
    expect(response.status).toBe(200);
    expect(body).not.toContain("quoted-secret-value");
    expect(body).not.toContain("handoff visible avant revocation");
    expect(body).toContain("inaccessible");
  });
});
