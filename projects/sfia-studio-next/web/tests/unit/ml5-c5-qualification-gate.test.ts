import { createHash } from "node:crypto";
import { afterEach, describe, expect, it } from "vitest";
import { evaluateRealQualificationGate } from "@/domains/execution/cursor-authority";
import {
  __resetScriptedCursorRunsForTests,
  __setLiveSdkBoundaryForTests,
  dispatchCursorRun,
} from "@/domains/execution/cursor-sdk-adapter";

const payload = "contrat intégral de qualification";
const fingerprint = createHash("sha256").update(payload, "utf8").digest("hex");
const previous = {
  mode: process.env.SFIA_CURSOR_EFFECT_MODE,
  sdk: process.env.SFIA_C5_QUALIFICATION_SDK,
};

afterEach(() => {
  __resetScriptedCursorRunsForTests();
  if (previous.mode === undefined) delete process.env.SFIA_CURSOR_EFFECT_MODE;
  else process.env.SFIA_CURSOR_EFFECT_MODE = previous.mode;
  if (previous.sdk === undefined) delete process.env.SFIA_C5_QUALIFICATION_SDK;
  else process.env.SFIA_C5_QUALIFICATION_SDK = previous.sdk;
});

describe("C5 qualification gate", () => {
  it("stays closed when only the provider mode is LIVE", () => {
    const decision = evaluateRealQualificationGate({
      env: { SFIA_CURSOR_EFFECT_MODE: "LIVE", STUDIO_LANE: "DEV" } as unknown as NodeJS.ProcessEnv,
      projectId: "prj_qual",
      repositoryFullName: "mcleland147/chantiers360",
      workspaceCwd: "/tmp/unused",
      restitutionFormatText: "format figé",
      contractId: "ctr_new",
      contractFingerprint: "fp",
      frozen: null,
      requireFrozen: false,
    });
    expect(decision.allowed).toBe(false);
    expect(decision.reasons).toContain("QUALIFICATION_GATE_CLOSED");
    expect(decision.reasons).toContain("CURSOR_IDENTITY_UNQUALIFIED");
  });

  it("refuses another repository, another project and a historical plan", () => {
    const env = {
      STUDIO_LANE: "DEV",
      SFIA_C5_QUALIFICATION_GATE: "mcleland147/chantiers360",
      SFIA_C5_QUALIFICATION_PROJECT_ID: "prj_qual",
      SFIA_C5_CURSOR_IDENTITY: "cursor-identity",
      SFIA_C5_QUALIFICATION_WORKSPACE: process.cwd(),
    } as unknown as NodeJS.ProcessEnv;
    const otherRepo = evaluateRealQualificationGate({
      env,
      projectId: "prj_qual",
      repositoryFullName: "acme/docs-projet",
      workspaceCwd: process.cwd(),
      restitutionFormatText: "format figé",
      contractId: "ctr_new",
      contractFingerprint: "fp",
      frozen: null,
      requireFrozen: false,
    });
    expect(otherRepo.reasons).toContain("REPOSITORY_NOT_SANDBOX");
    const otherProject = evaluateRealQualificationGate({
      env,
      projectId: "prj_other",
      repositoryFullName: "mcleland147/chantiers360",
      workspaceCwd: process.cwd(),
      restitutionFormatText: "format figé",
      contractId: "ctr_new",
      contractFingerprint: "fp",
      frozen: null,
      requireFrozen: false,
    });
    expect(otherProject.reasons).toContain("QUALIFICATION_PROJECT_MISMATCH");
    const historical = evaluateRealQualificationGate({
      env,
      projectId: "prj_qual",
      repositoryFullName: "mcleland147/chantiers360",
      workspaceCwd: process.cwd(),
      restitutionFormatText: null,
      contractId: "ctr_old",
      contractFingerprint: "fp",
      frozen: null,
      requireFrozen: true,
    });
    expect(historical.allowed).toBe(false);
    expect(historical.reasons).toContain("RESTITUTION_FORMAT_NOT_FROZEN");
    expect(historical.reasons).toContain("QUALIFICATION_GATE_NOT_FROZEN");
  });

  it("does not call the provider when the gate flag is absent", async () => {
    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
    let calls = 0;
    __setLiveSdkBoundaryForTests({
      send: async () => {
        calls += 1;
        return { agentId: "a", runId: "r", terminalStatus: null, resultText: null };
      },
    });
    await expect(
      dispatchCursorRun(
        {
          attemptId: "att_closed",
          instructionText: "instruction",
          transmissionText: payload,
          transmissionFingerprint: fingerprint,
          instructionFingerprint: "fp",
          workspaceCwd: "/tmp/unused",
          idempotencyKey: "att_closed",
        },
        "LIVE",
      ),
    ).rejects.toThrow(/CURSOR_LIVE_DISPATCH_FORBIDDEN/);
    expect(calls).toBe(0);
  });

  it("reaches the substituted provider once when the service has authorized the effect", async () => {
    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
    delete process.env.SFIA_C5_QUALIFICATION_SDK;
    let calls = 0;
    let seen = "";
    __setLiveSdkBoundaryForTests({
      send: async (input) => {
        calls += 1;
        seen = input.payload;
        return { agentId: "agent-qual", runId: "run-qual", terminalStatus: "finished", resultText: null };
      },
    });
    const sent = await dispatchCursorRun(
      {
        attemptId: "att_open",
        instructionText: "instruction seule",
        transmissionText: payload,
        transmissionFingerprint: fingerprint,
        instructionFingerprint: "fp",
        workspaceCwd: "/tmp/unused",
        idempotencyKey: "att_open",
        realEffectAuthorized: true,
      },
      "LIVE",
    );
    expect(calls).toBe(1);
    expect(seen).toBe(payload);
    expect(seen).not.toBe("instruction seule");
    expect(sent.provenance).toBe("SUBSTITUTE");
    expect(sent.limits).toContain("LIVE_PATH_SUBSTITUTED");
    expect(sent.limits).not.toContain("LIVE_SDK");
    expect(sent.runId).toBe("run-qual");
  });

  it("applies a stop recorded during the substituted send without calling it a confirmed stop", async () => {
    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
    let sends = 0;
    let cancels = 0;
    __setLiveSdkBoundaryForTests({
      send: async () => {
        sends += 1;
        return { agentId: "agent-stop", runId: "run-stop", terminalStatus: null, resultText: null };
      },
      cancel: async () => {
        cancels += 1;
        return { status: "running" };
      },
    });
    const sent = await dispatchCursorRun(
      {
        attemptId: "att_stop",
        instructionText: "instruction seule",
        transmissionText: payload,
        transmissionFingerprint: fingerprint,
        instructionFingerprint: "fp",
        workspaceCwd: "/tmp/unused",
        idempotencyKey: "att_stop",
        realEffectAuthorized: true,
        onRunIdentified: async () => "stop",
      },
      "LIVE",
    );
    expect(sends).toBe(1);
    expect(cancels).toBe(1);
    expect(sent.agentId).toBe("agent-stop");
    expect(sent.runId).toBe("run-stop");
    expect(sent.terminalStatus).toBeNull();
    expect(sent.limits).toContain("CANCEL_REQUESTED_NOT_CONFIRMED");
    expect(sent.provenance).toBe("SUBSTITUTE");
  });

  it("refuses an authorized live send when the SDK is not armed and no substitute is installed", async () => {
    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
    delete process.env.SFIA_C5_QUALIFICATION_SDK;
    __setLiveSdkBoundaryForTests(null);
    await expect(
      dispatchCursorRun(
        {
          attemptId: "att_unarmed",
          instructionText: "instruction",
          transmissionText: payload,
          transmissionFingerprint: fingerprint,
          instructionFingerprint: "fp",
          workspaceCwd: "/tmp/unused",
          idempotencyKey: "att_unarmed",
          realEffectAuthorized: true,
        },
        "LIVE",
      ),
    ).rejects.toThrow(/LIVE_SDK_NOT_ARMED/);
  });
});
