import { describe, expect, it } from "vitest";
import {
  __resetScriptedCursorRunsForTests,
  dispatchCursorRun,
  resolveCursorAdapterMode,
  stopCursorRun,
} from "@/domains/execution/cursor-sdk-adapter";
import { handoffIntegrityHash } from "@/domains/execution/handoff-integrity";

describe("ML5 E — Cursor SDK adapter invariants (SCRIPTED)", () => {
  it("requires an explicit Cursor mode", () => {
    expect(() => resolveCursorAdapterMode({} as unknown as NodeJS.ProcessEnv)).toThrow(/absent/);
    expect(resolveCursorAdapterMode({ SFIA_CURSOR_EFFECT_MODE: "SCRIPTED" })).toBe("SCRIPTED");
    expect(
      resolveCursorAdapterMode(
        { SFIA_CURSOR_EFFECT_MODE: "LIVE" } as unknown as NodeJS.ProcessEnv,
      ),
    ).toBe("LIVE");
  });

  it("idempotent replay does not create a second scripted run identity", async () => {
    const previous = process.env.SFIA_CURSOR_EFFECT_MODE;
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    __resetScriptedCursorRunsForTests();
    const input = {
      attemptId: "efx_test_1",
      instructionText: "do thing",
      transmissionText: "contrat intégral de qualification",
      transmissionFingerprint: "86dfedd6751f4e49701710c206bfc609daf7b27255f49cfaf2be6f6b89c426d9",
      instructionFingerprint: "fp1",
      workspaceCwd: "/tmp",
      idempotencyKey: "efx_test_1",
    };
    const a = await dispatchCursorRun(input, "SCRIPTED");
    const b = await dispatchCursorRun(input, "SCRIPTED");
    expect(a.agentId).toBe(b.agentId);
    expect(a.runId).toBe(b.runId);
    expect(b.limits).toContain("IDEMPOTENT_REPLAY");
    process.env.SFIA_CURSOR_EFFECT_MODE = previous;
  });

  it("STOP requested documents cancel ≠ rollback", async () => {
    __resetScriptedCursorRunsForTests();
    const stop = await stopCursorRun({
      attemptId: "efx_x",
      agentId: null,
      runId: null,
      workspaceCwd: "/tmp",
      mode: "SCRIPTED",
    });
    expect(stop.limits).toContain("CANCEL_IS_NOT_ROLLBACK");
    expect(stop.stopRequestedAt).toBeTruthy();
  });

  it("handoff integrity changes when report changes", () => {
    const a = handoffIntegrityHash({
      attemptId: "a1",
      contractFingerprint: "c1",
      reportMarkdown: "one",
      manifest: { filesCreated: ["x"] },
    });
    const b = handoffIntegrityHash({
      attemptId: "a1",
      contractFingerprint: "c1",
      reportMarkdown: "two",
      manifest: { filesCreated: ["x"] },
    });
    expect(a).not.toBe(b);
  });
});
