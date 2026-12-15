/**
 * TRA-01 — versioned observation context stored on the FinOps ledger.
 * Bounded allowlist. Never prompts, audio, documents, or credentials.
 */

export const OBSERVATION_CONTEXT_VERSION = 1 as const;

const ACTORS = new Set(["NORA", "SPECIALIST", "STUDIO", "UNKNOWN"]);
const MODES = new Set(["LIVE", "SUBSTITUTED", "UNKNOWN"]);
const CONTACTS = new Set(["NONE", "CONFIRMED", "UNCERTAIN", "UNKNOWN"]);
const ATTRIBUTIONS = new Set(["EXACT", "PARTIAL", "UNATTRIBUTED", "CONFLICT"]);
const BASES = new Set([
  "NATIVE_REQUEST",
  "SDK_REQUEST_DETAIL",
  "SDK_RUN_AGGREGATE",
  "NATIVE_PARTIAL",
  "SERVICE_SESSION",
  "HOLD_RECONCILIATION",
  "CORRELATION",
  "UNKNOWN",
]);
const COVERAGES = new Set(["COMPLETE", "PARTIAL", "UNKNOWN"]);
const DETAIL_REASONS = new Set([
  "ATTEMPT_CORRELATION",
  "DURATION_ONLY",
  "CONTROL_AGGREGATE",
  "SUPERSEDED_REPRESENTATION",
  "SUBSTITUTED",
  "NO_CONTACT",
  "OVERLAP_UNRESOLVED",
]);

export type ObservationActor = "NORA" | "SPECIALIST" | "STUDIO" | "UNKNOWN";
export type AccountingRole = "CONTRIBUTION" | "DETAIL";

export type ObservationContextV1 = {
  version: typeof OBSERVATION_CONTEXT_VERSION;
  mode: "LIVE" | "SUBSTITUTED" | "UNKNOWN";
  actor: ObservationActor;
  operationId?: string;
  parentOperationId?: string;
  invocationId?: string;
  parentInvocationId?: string;
  branchId?: string;
  missionId?: string;
  sessionId?: string;
  providerRequestId?: string;
  startedAt?: string;
  endedAt?: string;
  runtime?: { sourceSha?: string; buildId?: string };
  contact: "NONE" | "CONFIRMED" | "UNCERTAIN" | "UNKNOWN";
  attribution: "EXACT" | "PARTIAL" | "UNATTRIBUTED" | "CONFLICT";
  basis:
    | "NATIVE_REQUEST"
    | "SDK_REQUEST_DETAIL"
    | "SDK_RUN_AGGREGATE"
    | "NATIVE_PARTIAL"
    | "SERVICE_SESSION"
    | "HOLD_RECONCILIATION"
    | "CORRELATION"
    | "UNKNOWN";
  coverage: "COMPLETE" | "PARTIAL" | "UNKNOWN";
  expectedEmissions?: number | null;
  observedEmissions?: number | null;
  measurementProvenance?: {
    tokens?: "PROVIDER" | "SDK" | "HOLD" | "UNAVAILABLE";
    modelApplied?: "PROVIDER_RESPONSE" | "PROVIDER_SESSION" | "UNAVAILABLE";
    effortApplied?: "PROVIDER_RESPONSE" | "UNAVAILABLE";
  };
  admitted?: { model?: string; effort?: string };
  serviceMeasures?: {
    audioBytes?: number | null;
    audioDurationMs?: number | null;
    audioBasis?: "PCM_ACCEPTED" | "PCM_SENT" | "PROVIDER_REPORTED";
    webSearchRequests?: number | null;
    webSearchBasis?: "PROVIDER_TOOL_USAGE" | "UNAVAILABLE";
    sessionOutcome?: "SUCCEEDED" | "PARTIAL" | "CANCELLED" | "FAILED" | "EXPIRED" | "UNKNOWN";
  };
  detailReason?:
    | "ATTEMPT_CORRELATION"
    | "DURATION_ONLY"
    | "CONTROL_AGGREGATE"
    | "SUPERSEDED_REPRESENTATION"
    | "SUBSTITUTED"
    | "NO_CONTACT"
    | "OVERLAP_UNRESOLVED";
  supersedesObservationId?: string;
};

const SECRET =
  /sk-[a-zA-Z0-9]{8,}|ghp_[A-Za-z0-9]{10,}|github_pat_|bearer\s+|api[_-]?key|password|cookie/i;

function boundId(value: unknown, max = 160): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > max || SECRET.test(trimmed)) return undefined;
  return trimmed;
}

function finiteNonNegative(value: unknown): number | null | undefined {
  if (value == null) return value === null ? null : undefined;
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) return undefined;
  return value;
}

function enumValue<T extends string>(value: unknown, allowed: Set<string>): T | undefined {
  if (typeof value !== "string" || !allowed.has(value)) return undefined;
  return value as T;
}

/** Returns a stored context, or null when the payload is not the v1 allowlist. */
export function parseObservationContext(input: unknown): ObservationContextV1 | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const raw = input as Record<string, unknown>;
  if (raw.version !== 1) return null;
  const mode = enumValue<ObservationContextV1["mode"]>(raw.mode, MODES);
  const actor = enumValue<ObservationActor>(raw.actor, ACTORS);
  const contact = enumValue<ObservationContextV1["contact"]>(raw.contact, CONTACTS);
  const attribution = enumValue<ObservationContextV1["attribution"]>(raw.attribution, ATTRIBUTIONS);
  const basis = enumValue<ObservationContextV1["basis"]>(raw.basis, BASES);
  const coverage = enumValue<ObservationContextV1["coverage"]>(raw.coverage, COVERAGES);
  if (!mode || !actor || !contact || !attribution || !basis || !coverage) return null;

  const context: ObservationContextV1 = {
    version: 1,
    mode,
    actor,
    contact,
    attribution,
    basis,
    coverage,
  };
  const operationId = boundId(raw.operationId);
  const parentOperationId = boundId(raw.parentOperationId);
  const invocationId = boundId(raw.invocationId);
  const parentInvocationId = boundId(raw.parentInvocationId);
  const branchId = boundId(raw.branchId);
  const missionId = boundId(raw.missionId);
  const sessionId = boundId(raw.sessionId);
  const providerRequestId = boundId(raw.providerRequestId);
  if (operationId) context.operationId = operationId;
  if (parentOperationId) context.parentOperationId = parentOperationId;
  if (invocationId) context.invocationId = invocationId;
  if (parentInvocationId) context.parentInvocationId = parentInvocationId;
  if (branchId) context.branchId = branchId;
  if (missionId) context.missionId = missionId;
  if (sessionId) context.sessionId = sessionId;
  if (providerRequestId) context.providerRequestId = providerRequestId;

  const startedAt = boundId(raw.startedAt, 40);
  const endedAt = boundId(raw.endedAt, 40);
  if (startedAt) context.startedAt = startedAt;
  if (endedAt) context.endedAt = endedAt;

  if (raw.runtime && typeof raw.runtime === "object") {
    const runtime = raw.runtime as Record<string, unknown>;
    const sourceSha = boundId(runtime.sourceSha, 80);
    const buildId = boundId(runtime.buildId, 80);
    if (sourceSha || buildId) {
      context.runtime = {};
      if (sourceSha) context.runtime.sourceSha = sourceSha;
      if (buildId) context.runtime.buildId = buildId;
    }
  }

  const expected = finiteNonNegative(raw.expectedEmissions);
  const observed = finiteNonNegative(raw.observedEmissions);
  if (expected !== undefined) context.expectedEmissions = expected;
  if (observed !== undefined) context.observedEmissions = observed;

  const detailReason = enumValue<NonNullable<ObservationContextV1["detailReason"]>>(
    raw.detailReason,
    DETAIL_REASONS,
  );
  if (detailReason) context.detailReason = detailReason;
  const supersedes = boundId(raw.supersedesObservationId);
  if (supersedes) context.supersedesObservationId = supersedes;

  if (raw.admitted && typeof raw.admitted === "object") {
    const admitted = raw.admitted as Record<string, unknown>;
    const model = boundId(admitted.model, 80);
    const effort = boundId(admitted.effort, 40);
    if (model || effort) {
      context.admitted = {};
      if (model) context.admitted.model = model;
      if (effort) context.admitted.effort = effort;
    }
  }

  if (raw.serviceMeasures && typeof raw.serviceMeasures === "object") {
    const measures = raw.serviceMeasures as Record<string, unknown>;
    const audioBytes = finiteNonNegative(measures.audioBytes);
    const audioDurationMs = finiteNonNegative(measures.audioDurationMs);
    const webSearchRequests = finiteNonNegative(measures.webSearchRequests);
    const audioBasis = enumValue<"PCM_ACCEPTED" | "PCM_SENT" | "PROVIDER_REPORTED">(
      measures.audioBasis,
      new Set(["PCM_ACCEPTED", "PCM_SENT", "PROVIDER_REPORTED"]),
    );
    const webSearchBasis = enumValue<"PROVIDER_TOOL_USAGE" | "UNAVAILABLE">(
      measures.webSearchBasis,
      new Set(["PROVIDER_TOOL_USAGE", "UNAVAILABLE"]),
    );
    const sessionOutcome = enumValue<
      NonNullable<NonNullable<ObservationContextV1["serviceMeasures"]>["sessionOutcome"]>
    >(
      measures.sessionOutcome,
      new Set(["SUCCEEDED", "PARTIAL", "CANCELLED", "FAILED", "EXPIRED", "UNKNOWN"]),
    );
    const serviceMeasures: NonNullable<ObservationContextV1["serviceMeasures"]> = {};
    if (audioBytes !== undefined) serviceMeasures.audioBytes = audioBytes;
    if (audioDurationMs !== undefined) serviceMeasures.audioDurationMs = audioDurationMs;
    if (audioBasis) serviceMeasures.audioBasis = audioBasis;
    if (webSearchRequests !== undefined) serviceMeasures.webSearchRequests = webSearchRequests;
    if (webSearchBasis) serviceMeasures.webSearchBasis = webSearchBasis;
    if (sessionOutcome) serviceMeasures.sessionOutcome = sessionOutcome;
    if (Object.keys(serviceMeasures).length > 0) context.serviceMeasures = serviceMeasures;
  }

  return context;
}

export function accountingScopeFromInvocation(invocationId: string | null | undefined): string | null {
  const id = invocationId?.trim();
  if (!id) return null;
  return `inv:${id}`;
}
