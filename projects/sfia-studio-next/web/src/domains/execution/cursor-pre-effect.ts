/**
 * Pre-effect refusal versus a possible provider effect.
 * A message, a missing id, or an expired claim never qualifies a resume by itself.
 */

export type CursorDispatchPhase = "before_agent" | "send" | "after_send" | "indeterminate";

export type PreEffectRefusal = {
  phase: "before_agent";
  code: "AUTHENTICATION_REJECTED" | "CONFIGURATION_INVALID";
  source: "SDK_PHASE" | "HISTORICAL_STORE_CORRELATION";
  effectEstablished: false;
  resumeOpen: boolean;
  qualifiedAt: string;
  evidence: string[];
  resumeConsumedAt?: string | null;
};

export class CursorPhaseError extends Error {
  readonly phase: CursorDispatchPhase;
  readonly effectMayHaveStarted: boolean;
  readonly code: string;
  readonly agentId: string | null;
  readonly runId: string | null;

  constructor(input: {
    message: string;
    phase: CursorDispatchPhase;
    effectMayHaveStarted: boolean;
    code: string;
    agentId?: string | null;
    runId?: string | null;
  }) {
    super(input.message);
    this.name = "CursorPhaseError";
    this.phase = input.phase;
    this.effectMayHaveStarted = input.effectMayHaveStarted;
    this.code = input.code;
    this.agentId = input.agentId ?? null;
    this.runId = input.runId ?? null;
  }
}

/** Attested only when the SDK rejected the call before it returned an agent. */
export function attestedPreCreateRefusal(
  error: unknown,
): { code: PreEffectRefusal["code"] } | null {
  if (!error || typeof error !== "object") return null;
  const name = "name" in error && typeof error.name === "string" ? error.name : "";
  const message = error instanceof Error ? error.message : "";
  if (name === "AuthenticationError") return { code: "AUTHENTICATION_REJECTED" };
  if (name === "ConfigurationError") return { code: "CONFIGURATION_INVALID" };
  if (
    message.startsWith("CURSOR_SDK_UNAVAILABLE") ||
    message.startsWith("LIVE_SDK_NOT_ARMED")
  ) {
    return { code: "CONFIGURATION_INVALID" };
  }
  return null;
}

export function phaseErrorForDispatchFailure(input: {
  error: unknown;
  agentId: string | null;
  runId: string | null;
}): CursorPhaseError {
  const message = input.error instanceof Error ? input.error.message : "error";
  if (input.agentId || input.runId) {
    return new CursorPhaseError({
      message,
      phase: input.runId ? "after_send" : "send",
      effectMayHaveStarted: true,
      code: "SEND_UNQUALIFIED",
      agentId: input.agentId,
      runId: input.runId,
    });
  }
  const attested = attestedPreCreateRefusal(input.error);
  if (attested) {
    return new CursorPhaseError({
      message,
      phase: "before_agent",
      effectMayHaveStarted: false,
      code: attested.code,
      agentId: null,
      runId: null,
    });
  }
  return new CursorPhaseError({
    message,
    phase: "indeterminate",
    effectMayHaveStarted: true,
    code: "INDETERMINATE",
    agentId: null,
    runId: null,
  });
}

export function startupRefusalFromPhase(error: unknown): PreEffectRefusal | null {
  if (!(error instanceof CursorPhaseError)) return null;
  if (error.effectMayHaveStarted || error.phase !== "before_agent" || error.agentId || error.runId) {
    return null;
  }
  if (error.code !== "AUTHENTICATION_REJECTED" && error.code !== "CONFIGURATION_INVALID") return null;
  return {
    phase: "before_agent",
    code: error.code,
    source: "SDK_PHASE",
    effectEstablished: false,
    resumeOpen: true,
    qualifiedAt: new Date().toISOString(),
    evidence: ["SDK_PHASE", error.code, "NO_AGENT", "NO_SEND"],
    resumeConsumedAt: null,
  };
}

const HISTORICAL_AUTH_TEXT = "Invalid User API Key";

/**
 * Bounded correlation for an attempt recorded before phase qualification.
 * The authentication text is required and insufficient. The local store must
 * exist and contain no agent, run, or event, and the attempt must carry no
 * provider identity. Any missing proof returns null.
 */
export function historicalPreEffectCorrelation(input: {
  limits?: string[] | null;
  agentId?: string | null;
  runId?: string | null;
  ackReceivedAt?: string | null;
  runObservedAt?: string | null;
  stopRequestedAt?: string | null;
  store: { exists: boolean; agents: number; runs: number; events: number } | null;
}): PreEffectRefusal | null {
  if (input.stopRequestedAt || input.agentId || input.runId || input.ackReceivedAt || input.runObservedAt) {
    return null;
  }
  if (!input.store?.exists) return null;
  if (input.store.agents !== 0 || input.store.runs !== 0 || input.store.events !== 0) return null;
  const limits = input.limits ?? [];
  if (!limits.includes("DISPATCH_SEND_FAILED") || !limits.includes(HISTORICAL_AUTH_TEXT)) return null;
  return {
    phase: "before_agent",
    code: "AUTHENTICATION_REJECTED",
    source: "HISTORICAL_STORE_CORRELATION",
    effectEstablished: false,
    resumeOpen: true,
    qualifiedAt: new Date().toISOString(),
    evidence: [
      "NO_PROVIDER_IDENTITY",
      "LOCAL_STORE_PRESENT_EMPTY",
      "DISPATCH_SEND_FAILED",
      "AUTHENTICATION_TEXT_CORRELATED",
    ],
    resumeConsumedAt: null,
  };
}
