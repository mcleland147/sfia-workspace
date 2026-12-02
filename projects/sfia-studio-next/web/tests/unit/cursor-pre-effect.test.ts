import { describe, expect, it } from "vitest";
import { attemptSituation } from "@/domains/execution/attempt-observation";
import { preEffectResumeOpen } from "@/components/figma/realization-presentation";
import {
  CursorPhaseError,
  historicalPreEffectCorrelation,
  phaseErrorForDispatchFailure,
  startupRefusalFromPhase,
} from "@/domains/execution/cursor-pre-effect";

describe("pre-effect qualification", () => {
  it("qualifies an authentication error only before an agent exists", () => {
    const before = phaseErrorForDispatchFailure({
      error: Object.assign(new Error("Invalid User API Key"), { name: "AuthenticationError" }),
      agentId: null,
      runId: null,
    });
    expect(before.phase).toBe("before_agent");
    expect(before.effectMayHaveStarted).toBe(false);
    expect(startupRefusalFromPhase(before)?.resumeOpen).toBe(true);
    expect(startupRefusalFromPhase(before)?.source).toBe("SDK_PHASE");
  });

  it("does not qualify the same 401 once an agent or a send exists", () => {
    const duringSend = phaseErrorForDispatchFailure({
      error: Object.assign(new Error("Invalid User API Key"), { name: "AuthenticationError", status: 401 }),
      agentId: "agent-1",
      runId: null,
    });
    expect(duringSend.phase).toBe("send");
    expect(duringSend.effectMayHaveStarted).toBe(true);
    expect(startupRefusalFromPhase(duringSend)).toBeNull();
  });

  it("keeps an unclassified exception conservative", () => {
    const unknown = phaseErrorForDispatchFailure({
      error: new Error("socket hang up"),
      agentId: null,
      runId: null,
    });
    expect(unknown.code).toBe("INDETERMINATE");
    expect(unknown.effectMayHaveStarted).toBe(true);
    expect(startupRefusalFromPhase(unknown)).toBeNull();
  });

  it("does not qualify a historical attempt from the error text alone", () => {
    expect(
      historicalPreEffectCorrelation({
        limits: ["DISPATCH_SEND_FAILED", "Invalid User API Key"],
        store: null,
      }),
    ).toBeNull();
    expect(
      historicalPreEffectCorrelation({
        limits: ["Invalid User API Key"],
        store: { exists: true, agents: 0, runs: 0, events: 0 },
      }),
    ).toBeNull();
  });

  it("correlates the historical refusal only with an existing empty store and no provider identity", () => {
    const qualified = historicalPreEffectCorrelation({
      limits: ["DISPATCH_SEND_FAILED", "Invalid User API Key"],
      store: { exists: true, agents: 0, runs: 0, events: 0 },
    });
    expect(qualified?.source).toBe("HISTORICAL_STORE_CORRELATION");
    expect(qualified?.effectEstablished).toBe(false);
    expect(
      historicalPreEffectCorrelation({
        limits: ["DISPATCH_SEND_FAILED", "Invalid User API Key"],
        agentId: "agent-1",
        store: { exists: true, agents: 0, runs: 0, events: 0 },
      }),
    ).toBeNull();
    expect(
      historicalPreEffectCorrelation({
        limits: ["DISPATCH_SEND_FAILED", "Invalid User API Key"],
        store: { exists: true, agents: 1, runs: 0, events: 0 },
      }),
    ).toBeNull();
    expect(
      historicalPreEffectCorrelation({
        limits: ["DISPATCH_SEND_FAILED", "something else"],
        store: { exists: true, agents: 0, runs: 0, events: 0 },
      }),
    ).toBeNull();
  });

  it("does not treat a phase error thrown after send as a startup refusal", () => {
    const lost = new CursorPhaseError({
      message: "ACK perdu",
      phase: "after_send",
      effectMayHaveStarted: true,
      code: "SEND_UNQUALIFIED",
      agentId: "agent-1",
      runId: "run-1",
    });
    expect(startupRefusalFromPhase(lost)).toBeNull();
  });

  it("presents the startup refusal without announcing a takeover", () => {
    expect(
      attemptSituation({
        status: "AMBIGUOUS",
        terminalStatus: "unknown",
        preEffectRefusal: { resumeOpen: true, code: "AUTHENTICATION_REJECTED" },
      }),
    ).toBe(
      "La réalisation n'a pas démarré. L'authentification auprès de Cursor a été refusée. Votre autorisation reste enregistrée.",
    );
    expect(
      preEffectResumeOpen({
        status: "AMBIGUOUS",
        live: {
          preEffectRefusal: {
            effectEstablished: false,
            resumeOpen: true,
            phase: "before_agent",
            source: "HISTORICAL_STORE_CORRELATION",
          },
        },
      }),
    ).toBe(true);
    expect(
      preEffectResumeOpen({
        status: "AMBIGUOUS",
        live: {
          agentId: "agent-1",
          preEffectRefusal: {
            effectEstablished: false,
            resumeOpen: true,
            phase: "before_agent",
            source: "SDK_PHASE",
          },
        },
      }),
    ).toBe(false);
    expect(
      preEffectResumeOpen({
        status: "AMBIGUOUS",
        live: {
          preEffectRefusal: { effectEstablished: false, resumeOpen: true, phase: "before_agent" },
        },
      }),
    ).toBe(false);
  });
});
