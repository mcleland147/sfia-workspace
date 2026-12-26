/**
 * Common provider emission frontier — technical controls only.
 *
 * Distinguishes:
 * - SDK invocation (run()) — admission / lane precheck, not an HTTP attempt.
 * - HTTP attempt — each network contact (incl. SDK retries) via custom fetch.
 *
 * Campaign envelopes are explicit ALS contexts. Missing required campaign ⇒ fail-closed.
 * Not an orchestrator / not cognitive strategy / not D6 / not B1 admission owner.
 */

import { AsyncLocalStorage } from "node:async_hooks";
import { createHash, randomBytes } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { isAbsolute, join, resolve, sep } from "node:path";
import { assertOpenAiKeyForLane } from "@/lib/openai-lane-guard";
import {
  extractResponseNativeUsage,
  reconcileHostedSearchUsage,
} from "./provider-response-usage";
import {
  applyContinuityToResponsesBody,
  planProviderContinuity,
  resolveProviderContinuityMode,
  type ProviderChainRef,
  type StudioContinuitySnapshot,
} from "./provider-response-continuity";
import {
  admitModelEffort,
  conservativeAdmittedReservationUsd,
  getResourceCatalogEntry,
  type CognitiveEffort,
  type CognitiveModelId,
  type ResourceAdmissionMode,
} from "./cognitive-resources";
import { noteSubstitutedProviderTransport } from "./cognitive-policy";
import { cognitiveEnvelopeLimits } from "./cognitive-work";

function admissionModeFromEnv(
  env: NodeJS.ProcessEnv = process.env,
): ResourceAdmissionMode {
  const raw = (env.SFIA_COGNITIVE_ADMISSION_MODE || "").trim().toLowerCase();
  if (raw === "calibration") return "calibration";
  return "operational";
}

export type EmissionAttemptKind =
  | "nora.generate_reply"
  | "public_web.isolated_search"
  | "internal.qualification"
  | "campaign.probe"
  | "http.responses"
  | "http.input_tokens_count"
  | "http.decisions"
  | "http.embeddings"
  | "http.vector_stores"
  | "http.files"
  | "http.other"
  | "other";

/** Non-transferable HTTP sub-envelopes within one cumulative campaign. */
export type EmissionHttpFamily =
  | "responses"
  | "decisions"
  | "embeddings"
  | "vector_stores"
  | "files"
  | "other";

export type FamilyHttpBudget = {
  maxHttpAttempts: number;
  reserved: number;
  committed: number;
  released: number;
};

export type HttpAttemptState =
  | "RESERVED"
  | "COMMITTED"
  | "RELEASED"
  | "UNCERTAIN";

export type CampaignEnvelope = {
  campaignId: string;
  /** Require this ALS campaign for every HTTP emission (fail-closed if absent). */
  required: boolean;
  maxHttpAttempts: number;
  /** Distinct envelope for POST /v1/responses/input_tokens (not Responses generation). */
  maxInputTokenCountAttempts: number | null;
  maxInputTokens: number | null;
  maxOutputTokens: number | null;
  maxInputTokensPerRequest: number | null;
  maxOutputTokensPerRequest: number | null;
  maxHostedSearches: number | null;
  maxDirectOpens: number | null;
  /**
   * When true, campaign input limits require a provider-native input_tokens count
   * before Responses emission. Body-length estimates are never a strict guarantee.
   * Non-Responses families use payload/contact limits instead (see familyHttp).
   */
  requireNativeInputBound: boolean;
  /**
   * Optional per-family HTTP budgets. Null = global maxHttpAttempts only.
   * Families are not transferable without explicit arbitration.
   */
  familyHttp: Partial<Record<EmissionHttpFamily, FamilyHttpBudget>> | null;
  httpAttemptsReserved: number;
  httpAttemptsCommitted: number;
  httpAttemptsReleased: number;
  inputTokenCountAttemptsReserved: number;
  inputTokenCountAttemptsCommitted: number;
  inputTokenCountAttemptsReleased: number;
  inputTokensReserved: number;
  inputTokensCommitted: number;
  outputTokensReserved: number;
  outputTokensCommitted: number;
  hostedSearchesCommitted: number;
  /**
   * A-posteriori billable hosted searches from tool_usage.web_search.num_requests.
   * null when never measured (UNKNOWN — never ASSUMED_1).
   */
  hostedSearchesMeasured: number | null;
  hostedSearchMeasureStatus: "NONE" | "MEASURED" | "UNKNOWN" | "PARTIAL";
  hostedSearchMeasureLimits: string[];
  directOpensCommitted: number;
  suspended: boolean;
  suspendReason: string | null;
};

export type InputBoundKind = "native" | "demonstrable" | "estimate" | null;

export type HttpUsageState = "NOT_PARSED" | "MEASURED" | "ABSENT";

export type HttpAttemptRecord = {
  attemptId: string;
  campaignId: string | null;
  state: HttpAttemptState;
  kind: EmissionAttemptKind;
  reservedSlots: number;
  reservedInputTokens: number;
  reservedOutputTokens: number;
  inputBoundKind: InputBoundKind;
  urlHost: string;
  modelHint: string | null;
  createdAtMs: number;
  usageState: HttpUsageState;
  measuredInputTokens: number | null;
  measuredOutputTokens: number | null;
  measuredTotalTokens: number | null;
  measuredCachedInputTokens: number | null;
  measuredReasoningTokens: number | null;
  providerResponseId: string | null;
  branchId?: string;
  accountingScopeId?: string;
};

function unsetMeasuredUsage(): Pick<
  HttpAttemptRecord,
  | "usageState"
  | "measuredInputTokens"
  | "measuredOutputTokens"
  | "measuredTotalTokens"
  | "measuredCachedInputTokens"
  | "measuredReasoningTokens"
  | "providerResponseId"
> {
  return {
    usageState: "NOT_PARSED",
    measuredInputTokens: null,
    measuredOutputTokens: null,
    measuredTotalTokens: null,
    measuredCachedInputTokens: null,
    measuredReasoningTokens: null,
    providerResponseId: null,
  };
}

export type EmissionReservation =
  | {
      ok: true;
      attemptId: string;
      campaignId: string | null;
      reservedSlots: number;
      reservedInputTokens: number;
      reservedOutputTokens: number;
      keyFingerprint: string;
      lane: string;
      layer: "http" | "sdk_invocation";
    }
  | {
      ok: false;
      reasonCode:
        | "LANE_GUARD_FAILED"
        | "MODEL_EFFORT_NOT_ADMITTED"
        | "CAMPAIGN_REQUIRED_MISSING"
        | "CAMPAIGN_ENVELOPE_EXHAUSTED"
        | "CAMPAIGN_SUSPENDED"
        | "ATTEMPT_STATE_INVALID"
        | "INVALID_REQUEST"
        | "INPUT_UNBOUNDED"
        | "ALS_CONTEXT_REQUIRED";
      reason: string;
    };

type FrontierStore = {
  invocationId: string;
  invocationRole: "root" | "child";
  campaign: CampaignEnvelope | null;
  attempts: Map<string, HttpAttemptRecord>;
  /** Independent oracle: HTTP attempts that reached commit/uncertain. */
  httpEmissionsObserved: number;
  /** SDK run() prechecks that passed (not HTTP). */
  sdkInvocationsObserved: number;
  /**
   * Test-only oracle metadata (no prompt bodies in production).
   * captureBodies must be explicitly enabled for substituted-transport tests.
   */
  httpBodiesObserved: Array<{
    attemptId: string;
    url: string;
    method: string;
    model: string | null;
    effort: string | null;
    maxOutputTokens: number | null;
    maxToolCalls: number | null;
    kind: EmissionAttemptKind | null;
  }>;
  /** Effort admitted at SDK layer — reused for HTTP body admission (no silent medium). */
  effortHint: string | null;
  /** Model admitted at SDK layer — compared to final HTTP payload. */
  modelHint: string | null;
  /** When true, record non-body metadata for substituted-transport oracles. */
  captureHttpMeta: boolean;
  /**
   * Last native input_tokens count for the current ALS turn, keyed by payload fingerprint.
   * Used so Responses emission can reserve against a provider count without re-counting.
   */
  nativeInputCount: {
    fingerprint: string;
    inputTokens: number;
    countedAtMs: number;
  } | null;
  /** Test oracle: response-side tool_usage observations (no prompt bodies). */
  responseUsageObserved: Array<{
    attemptId: string;
    responseId: string | null;
    hostedNumRequests: number | null;
    hostedStatus: "MEASURED" | "UNKNOWN" | "RESERVED_ONLY";
    limits: string[];
  }>;
  /**
   * Optional native continuity binding for this ALS turn (D3-owned snapshot).
   * Mode remains off unless SFIA_PROVIDER_CONTINUITY_MODE=native.
   */
  continuity: {
    studio: StudioContinuitySnapshot | null;
    chain: ProviderChainRef | null;
  };
  durableEmission: {
    pilotId: string;
    workId: string;
    ownerToken: string;
  } | null;
  /**
   * Cumulative cognitive-work ceiling for the operational path (no campaign).
   * Shared by reference with child invocations. Not a second ledger.
   */
  cognitiveGuard: CognitiveResourceGuard | null;
  /** Financial scope of the operation that owns this invocation. Not the branch id. */
  accountingScopeId: string | null;
  /**
   * Last generation transport outcome for this ALS turn.
   * A later usage-unknown refusal must not erase an HTTP error or a timeout.
   */
  lastGenerationFailure: {
    interrupted: boolean;
    httpStatus: number | null;
  } | null;
};

/**
 * Two cognitive branches may hold a generation at once.
 * A third branch, or a second generation on the same branch, stays refused.
 */
export const MAX_CONCURRENT_COGNITIVE_BRANCHES = 2;

export type CognitiveEmissionHold = {
  attemptId: string;
  branchId: string;
  reservedInput: number;
  reservedOutput: number;
};

export type CognitiveResourceGuard = {
  committedTokens: number;
  measuredThisRun: number;
  /** Open generation holds. A token count is not a hold. */
  inFlight: number;
  activeHolds: CognitiveEmissionHold[];
  /** Attempts visible across branches before a child scope returns. */
  sharedAttempts: HttpAttemptRecord[];
  openChildScopes: number;
  /** Reservations kept after an unknown or one-sided contact. Not freed. */
  uncertainTokens: number;
  unknownUnreconciled: boolean;
  partialUnreconciled: boolean;
  restitutionSpent: boolean;
  finalizationOnly: boolean;
  /** Durable crash holds are applied once so a rebind cannot double them. */
  durableHoldsApplied: boolean;
  reevalNoted: boolean;
  maxTokens: number;
  reevalTokens: number;
  maxSegments: number;
  reserve: number;
  segmentCalls: number;
};

const als = new AsyncLocalStorage<FrontierStore>();

let clientInstallPromise: Promise<void> | null = null;
let installedClientKeyFp: string | null = null;

/**
 * Process-level latch: once a required campaign starts, OpenAI HTTP outside an
 * ALS store that still holds that campaign fails closed (ALS loss ≠ unlimited).
 * Cleared only by explicit suspend/end or test reset — not by ALS exit alone.
 */
let requiredCampaignLatch: {
  campaignId: string;
  active: boolean;
} | null = null;

/**
 * Process-level campaign registry — counters survive ALS request boundaries.
 * LIVE qualification (G-LIVE-API / G-WEB-PUBLIC) re-attaches the same envelope
 * on each request; lost ALS must never invent a fresh unlimited campaign.
 */
const processCampaignRegistry = new Map<string, CampaignEnvelope>();

type LiveCampaignStateEntry = {
  campaignId: string;
  pid: number;
  createdAtMs: number;
  /** Full cumulative envelope — never zeroed on process restart. */
  envelope?: CampaignEnvelope;
  /**
   * Generic protect latch — when true, test/qualify resets must not wipe this
   * cumulative envelope. Set via SFIA_LIVE_CAMPAIGN_ID match or
   * SFIA_PROTECT_CAMPAIGN_ENVELOPE=1 — never a hardcoded campaignId exception.
   */
  protectPersisted?: boolean;
};

function liveCampaignStatePath(): string {
  const override = (process.env.SFIA_CAMPAIGN_STATE_PATH ?? "").trim();
  if (override) return override;
  return join(process.cwd(), ".sfia-evidence", "live-campaign-state.json");
}

function campaignStatePathIsIsolated(): boolean {
  return (process.env.SFIA_CAMPAIGN_STATE_PATH ?? "").trim().length > 0;
}

function readLiveCampaignStateFile(): LiveCampaignStateEntry | null {
  const p = liveCampaignStatePath();
  if (!existsSync(p)) return null;
  try {
    const raw = readFileSync(p, "utf8");
    const parsed = JSON.parse(raw) as LiveCampaignStateEntry;
    if (
      typeof parsed?.campaignId === "string" &&
      typeof parsed?.pid === "number" &&
      typeof parsed?.createdAtMs === "number"
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function writeLiveCampaignStateEntry(entry: LiveCampaignStateEntry): void {
  const p = liveCampaignStatePath();
  mkdirSync(join(p, ".."), { recursive: true });
  writeFileSync(p, JSON.stringify(entry, null, 2), "utf8");
}

function campaignStateFileMayBeDeleted(): boolean {
  if (!campaignStatePathIsIsolated()) return false;
  const p = liveCampaignStatePath();
  if (!isAbsolute(p) || !existsSync(p)) return false;
  let resolved = "";
  let root = "";
  try {
    resolved = realpathSync(p);
    root = realpathSync(tmpdir());
  } catch {
    return false;
  }
  if (resolved !== root && !resolved.startsWith(root + sep)) return false;
  const entry = readLiveCampaignStateFile();
  if (!entry) return false;
  const protectedFile =
    entry.protectPersisted === true || shouldProtectCampaignId(entry.campaignId);
  if (protectedFile && entry.pid !== process.pid) return false;
  return true;
}

function deleteLiveCampaignStateFile(): void {
  if (!campaignStateFileMayBeDeleted()) return;
  try {
    unlinkSync(liveCampaignStatePath());
  } catch {
    /* best-effort */
  }
}

function shouldProtectCampaignId(campaignId: string): boolean {
  const id = campaignId.trim();
  if (!id) return false;
  const envId = (process.env.SFIA_LIVE_CAMPAIGN_ID || "").trim();
  if (envId !== "" && envId === id) return true;
  if ((process.env.SFIA_PROTECT_CAMPAIGN_ENVELOPE || "").trim() === "1") {
    // Protect env-declared LIVE id when set; otherwise any persisted required
    // envelope under the generic protect flag.
    return envId === "" || envId === id;
  }
  return false;
}

function persistCampaignEnvelope(campaign: CampaignEnvelope): void {
  const prev = readLiveCampaignStateFile();
  if (
    prev &&
    prev.campaignId !== campaign.campaignId &&
    (prev.protectPersisted === true || shouldProtectCampaignId(prev.campaignId))
  ) {
    throw new ProviderEmissionRefusedError(
      "CAMPAIGN_STATE_PROTECTED",
      "refusing to replace a protected campaign envelope with a different identity",
    );
  }
  const protect =
    (prev?.campaignId === campaign.campaignId &&
      prev.protectPersisted === true) ||
    shouldProtectCampaignId(campaign.campaignId);
  writeLiveCampaignStateEntry({
    campaignId: campaign.campaignId,
    pid: process.pid,
    createdAtMs:
      prev?.campaignId === campaign.campaignId
        ? prev.createdAtMs
        : Date.now(),
    envelope: { ...campaign },
    protectPersisted: protect,
  });
}

/**
 * Reload cumulative counters after process restart for the same campaignId.
 * Never invents a fresh zeroed envelope for a prior campaign identity.
 * Legacy pid-only files (no envelope) refuse — explicit new campaignId required.
 */
export function restoreCampaignEnvelopeAfterRestart(
  campaignId: string,
): CampaignEnvelope | null {
  const persisted = readLiveCampaignStateFile();
  if (!persisted || persisted.campaignId !== campaignId) return null;
  if (persisted.pid === process.pid) return null;
  if (!persisted.envelope || persisted.envelope.campaignId !== campaignId) {
    throw new ProviderEmissionRefusedError(
      "CAMPAIGN_INVALIDATED_RESTART",
      `campaign ${campaignId} was bound to pid ${persisted.pid} without restorable counters; current pid ${process.pid}`,
    );
  }
  const restored: CampaignEnvelope = {
    ...persisted.envelope,
    familyHttp: persisted.envelope.familyHttp ?? null,
  };
  processCampaignRegistry.set(campaignId, restored);
  persistCampaignEnvelope(restored);
  return restored;
}

/** @deprecated use restoreCampaignEnvelopeAfterRestart — kept name for call sites. */
export function invalidateCampaignOnProcessRestartCheck(
  campaignId: string,
): void {
  restoreCampaignEnvelopeAfterRestart(campaignId);
}

/** Scrubbed metrics for qualify scripts — not a second ledger. */
export function getCampaignEnvelopeMetrics(
  campaignId?: string,
): Record<string, unknown> | null {
  const c = campaignId
    ? processCampaignRegistry.get(campaignId) ?? null
    : getActiveCampaignEnvelope();
  if (!c) return null;
  // Deep-clone familyHttp — returning the live object aliased Gate B
  // envelopeBefore/After snapshots (primitives diverged; nested family did not).
  const familyHttp = c.familyHttp
    ? (JSON.parse(JSON.stringify(c.familyHttp)) as typeof c.familyHttp)
    : null;
  return {
    campaignId: c.campaignId,
    suspended: c.suspended,
    suspendReason: c.suspendReason,
    httpAttemptsReserved: c.httpAttemptsReserved,
    httpAttemptsCommitted: c.httpAttemptsCommitted,
    httpAttemptsReleased: c.httpAttemptsReleased,
    inputTokenCountAttemptsReserved: c.inputTokenCountAttemptsReserved,
    inputTokenCountAttemptsCommitted: c.inputTokenCountAttemptsCommitted,
    inputTokensReserved: c.inputTokensReserved,
    inputTokensCommitted: c.inputTokensCommitted,
    outputTokensReserved: c.outputTokensReserved,
    outputTokensCommitted: c.outputTokensCommitted,
    hostedSearchesCommitted: c.hostedSearchesCommitted,
    hostedSearchesMeasured: c.hostedSearchesMeasured,
    hostedSearchMeasureStatus: c.hostedSearchMeasureStatus,
    requireNativeInputBound: c.requireNativeInputBound,
    maxHttpAttempts: c.maxHttpAttempts,
    maxInputTokens: c.maxInputTokens,
    maxOutputTokens: c.maxOutputTokens,
    familyHttp,
  };
}

let invocationSeq = 0;

function nextInvocationId(role: "root" | "child"): string {
  invocationSeq += 1;
  return `${role}-${invocationSeq}`;
}

function emptyStore(): FrontierStore {
  return {
    invocationId: nextInvocationId("root"),
    invocationRole: "root",
    campaign: null,
    attempts: new Map(),
    httpEmissionsObserved: 0,
    sdkInvocationsObserved: 0,
    httpBodiesObserved: [],
    effortHint: null,
    modelHint: null,
    captureHttpMeta: false,
    nativeInputCount: null,
    responseUsageObserved: [],
    continuity: { studio: null, chain: null },
    durableEmission: null,
    cognitiveGuard: null,
    accountingScopeId: null,
    lastGenerationFailure: null,
  };
}

/**
 * Merge per-attempt hosted-search measure into campaign aggregate.
 * UNKNOWN then MEASURED (or MEASURED then UNKNOWN) ⇒ PARTIAL — never erase unknowns.
 */
export function mergeHostedSearchMeasureStatus(
  prev: "NONE" | "MEASURED" | "UNKNOWN" | "PARTIAL",
  next: "MEASURED" | "UNKNOWN",
): "NONE" | "MEASURED" | "UNKNOWN" | "PARTIAL" {
  if (prev === "NONE") return next;
  if (prev === "PARTIAL") return "PARTIAL";
  if (prev === next) return prev;
  return "PARTIAL";
}

/** Bind D3 continuity snapshot + optional provider chain for this ALS turn. */
export function bindProviderContinuityContext(input: {
  studio: StudioContinuitySnapshot | null;
  chain: ProviderChainRef | null;
}): void {
  const s = als.getStore();
  if (!s) return;
  s.continuity = {
    studio: input.studio,
    chain: input.chain,
  };
}

/** Active ALS store or null — never invent an ephemeral store for mutations. */
export function getFrontierAlsStore(): FrontierStore | null {
  return als.getStore() ?? null;
}

function store(): FrontierStore {
  const s = als.getStore();
  if (!s) {
    throw new ProviderEmissionRefusedError(
      "ALS_CONTEXT_REQUIRED",
      "Provider frontier mutations require runWithProviderEmissionStore* (ephemeral emptyStore is forbidden)",
    );
  }
  return s;
}

/** Clear the required-campaign latch (end of script / campaign close). */
export function endRequiredCampaignLatch(): void {
  requiredCampaignLatch = null;
}

export function enableHttpMetaCaptureForTests(): void {
  store().captureHttpMeta = true;
}

export function newAttemptId(): string {
  return `att_${randomBytes(8).toString("hex")}`;
}

export function beginCampaignEnvelope(input: {
  campaignId?: string;
  /** @deprecated use maxHttpAttempts */
  maxAttempts?: number;
  maxHttpAttempts?: number;
  maxInputTokenCountAttempts?: number | null;
  maxInputTokens?: number | null;
  maxOutputTokens?: number | null;
  maxInputTokensPerRequest?: number | null;
  maxOutputTokensPerRequest?: number | null;
  maxHostedSearches?: number | null;
  maxDirectOpens?: number | null;
  /** Default true when any input token campaign limit is set. */
  requireNativeInputBound?: boolean;
  /** Optional non-transferable per-family HTTP caps (ML2 document intelligence). */
  familyHttpLimits?: Partial<Record<EmissionHttpFamily, number>> | null;
  required?: boolean;
}): CampaignEnvelope {
  const cur = store();
  const campaignId =
    input.campaignId?.trim() || `camp_${randomBytes(6).toString("hex")}`;
  // Cumulative invariant: same campaignId reuses prior counters — including
  // suspended state. SFIA_QUALIFY_MODE / STUDIO_LANE must never zero envelope.
  const existing = processCampaignRegistry.get(campaignId);
  if (existing) {
    cur.campaign = existing;
    if (existing.required && !existing.suspended) {
      requiredCampaignLatch = { campaignId: existing.campaignId, active: true };
    } else if (existing.suspended && requiredCampaignLatch?.campaignId === campaignId) {
      requiredCampaignLatch.active = false;
    }
    persistCampaignEnvelope(existing);
    return existing;
  }
  // Process restart: restore full cumulative counters for this campaignId.
  const restored = restoreCampaignEnvelopeAfterRestart(campaignId);
  if (restored) {
    cur.campaign = restored;
    if (restored.required && !restored.suspended) {
      requiredCampaignLatch = { campaignId: restored.campaignId, active: true };
    } else if (restored.suspended) {
      requiredCampaignLatch = { campaignId: restored.campaignId, active: false };
    }
    return restored;
  }
  const maxHttp = Math.max(
    0,
    Math.floor(input.maxHttpAttempts ?? input.maxAttempts ?? 0),
  );
  const hasInputLimit =
    input.maxInputTokens != null || input.maxInputTokensPerRequest != null;
  const requireNative =
    input.requireNativeInputBound ?? hasInputLimit;
  const campaign: CampaignEnvelope = {
    campaignId,
    required: input.required !== false,
    maxHttpAttempts: maxHttp,
    maxInputTokenCountAttempts:
      input.maxInputTokenCountAttempts == null
        ? requireNative
          ? Math.max(1, maxHttp * 2)
          : null
        : Math.max(0, Math.floor(input.maxInputTokenCountAttempts)),
    maxInputTokens:
      input.maxInputTokens == null ? null : Math.max(0, Math.floor(input.maxInputTokens)),
    maxOutputTokens:
      input.maxOutputTokens == null
        ? null
        : Math.max(0, Math.floor(input.maxOutputTokens)),
    maxInputTokensPerRequest:
      input.maxInputTokensPerRequest == null
        ? null
        : Math.max(0, Math.floor(input.maxInputTokensPerRequest)),
    maxOutputTokensPerRequest:
      input.maxOutputTokensPerRequest == null
        ? null
        : Math.max(0, Math.floor(input.maxOutputTokensPerRequest)),
    maxHostedSearches:
      input.maxHostedSearches == null
        ? null
        : Math.max(0, Math.floor(input.maxHostedSearches)),
    maxDirectOpens:
      input.maxDirectOpens == null
        ? null
        : Math.max(0, Math.floor(input.maxDirectOpens)),
    requireNativeInputBound: requireNative,
    familyHttp: (() => {
      const raw = input.familyHttpLimits;
      if (!raw) return null;
      const out: Partial<Record<EmissionHttpFamily, FamilyHttpBudget>> = {};
      for (const [k, v] of Object.entries(raw)) {
        if (v == null) continue;
        out[k as EmissionHttpFamily] = {
          maxHttpAttempts: Math.max(0, Math.floor(v)),
          reserved: 0,
          committed: 0,
          released: 0,
        };
      }
      return Object.keys(out).length > 0 ? out : null;
    })(),
    httpAttemptsReserved: 0,
    httpAttemptsCommitted: 0,
    httpAttemptsReleased: 0,
    inputTokenCountAttemptsReserved: 0,
    inputTokenCountAttemptsCommitted: 0,
    inputTokenCountAttemptsReleased: 0,
    inputTokensReserved: 0,
    inputTokensCommitted: 0,
    outputTokensReserved: 0,
    outputTokensCommitted: 0,
    hostedSearchesCommitted: 0,
    hostedSearchesMeasured: null,
    hostedSearchMeasureStatus: "NONE",
    hostedSearchMeasureLimits: [],
    directOpensCommitted: 0,
    suspended: false,
    suspendReason: null,
  };
  persistCampaignEnvelope(campaign);
  processCampaignRegistry.set(campaignId, campaign);
  cur.campaign = campaign;
  if (campaign.required) {
    requiredCampaignLatch = { campaignId: campaign.campaignId, active: true };
  }
  return campaign;
}

/**
 * Attach G-LIVE-API / G-WEB-PUBLIC envelope from process env (qualify DEV only).
 * Operational Studio without these flags keeps unlimited-by-campaign behavior.
 * Returns null when no LIVE campaign is configured.
 */
export function attachConfiguredLiveCampaignFromEnv(
  env: NodeJS.ProcessEnv = process.env,
): CampaignEnvelope | null {
  const gate =
    (env.SFIA_G_LIVE_API || "").trim() === "1" ||
    (env.SFIA_G_WEB_PUBLIC || "").trim() === "1";
  if (!gate) return null;
  if ((env.STUDIO_LANE || "").trim().toUpperCase() !== "DEV") {
    throw new ProviderEmissionRefusedError(
      "CAMPAIGN_REQUIRED_MISSING",
      "LIVE campaign gates are DEV-only",
    );
  }
  const web = (env.SFIA_G_WEB_PUBLIC || "").trim() === "1";
  const campaignId =
    (env.SFIA_LIVE_CAMPAIGN_ID || "").trim() ||
    (web ? "g-web-public-20261126" : "g-live-api-20261126");
  const num = (k: string, fallback: number): number => {
    const raw = Number((env[k] || "").trim());
    return Number.isFinite(raw) && raw >= 0 ? Math.floor(raw) : fallback;
  };
  // LIVE attach always requires native input bound — env=0 is an inoperative escape.
  const nativeEnv = (env.SFIA_LIVE_REQUIRE_NATIVE_INPUT_BOUND || "1").trim();
  if (nativeEnv === "0") {
    throw new ProviderEmissionRefusedError(
      "NATIVE_INPUT_BOUND_REQUIRED",
      "SFIA_LIVE_REQUIRE_NATIVE_INPUT_BOUND=0 is refused for LIVE campaign attach",
    );
  }
  const maxHttp = num("SFIA_LIVE_MAX_HTTP_ATTEMPTS", web ? 12 : 12);
  return beginCampaignEnvelope({
    campaignId,
    required: true,
    requireNativeInputBound: true,
    maxHttpAttempts: maxHttp,
    maxInputTokenCountAttempts: num(
      "SFIA_LIVE_MAX_INPUT_TOKEN_COUNT_ATTEMPTS",
      // Tool-heavy Nora turns can count once per SDK attempt; keep headroom.
      Math.max(48, maxHttp * 4),
    ),
    maxInputTokens: num("SFIA_LIVE_MAX_INPUT_TOKENS", web ? 500_000 : 600_000),
    maxOutputTokens: num("SFIA_LIVE_MAX_OUTPUT_TOKENS", web ? 100_000 : 60_000),
    maxInputTokensPerRequest: num("SFIA_LIVE_MAX_INPUT_TOKENS_PER_REQ", 100_000),
    maxOutputTokensPerRequest: num("SFIA_LIVE_MAX_OUTPUT_TOKENS_PER_REQ", 10_000),
    maxHostedSearches:
      (env.SFIA_QUALIFICATION_MAX_USD || "").trim() !== ""
        ? num("SFIA_LIVE_MAX_HOSTED_SEARCHES", 0)
        : web
          ? num("SFIA_LIVE_MAX_HOSTED_SEARCHES", 5)
          : null,
    maxDirectOpens: web ? num("SFIA_LIVE_MAX_DIRECT_OPENS", 10) : null,
  });
}

/** Generic persisted-campaign protect — no hardcoded campaignId allowlist. */
function isProtectedPersistedCampaign(
  campaignId: string | null | undefined,
): boolean {
  const id = (campaignId ?? "").trim();
  if (!id) return false;
  if (shouldProtectCampaignId(id)) return true;
  const persisted = readLiveCampaignStateFile();
  return (
    persisted?.campaignId === id && persisted.protectPersisted === true
  );
}

/** End process-level LIVE campaign (qualify close / test reset). */
export function endProcessCampaign(campaignId?: string): void {
  if (campaignId) {
    processCampaignRegistry.delete(campaignId);
    const persisted = readLiveCampaignStateFile();
    // Never delete protected cumulative envelope from test/qualify teardown.
    if (
      persisted?.campaignId === campaignId &&
      !isProtectedPersistedCampaign(campaignId)
    ) {
      deleteLiveCampaignStateFile();
    }
    if (requiredCampaignLatch?.campaignId === campaignId) {
      requiredCampaignLatch = null;
    }
    const s = getFrontierAlsStore();
    if (s?.campaign?.campaignId === campaignId) s.campaign = null;
    return;
  }
  processCampaignRegistry.clear();
  const persisted = readLiveCampaignStateFile();
  if (!isProtectedPersistedCampaign(persisted?.campaignId)) {
    deleteLiveCampaignStateFile();
  }
  requiredCampaignLatch = null;
  const s = getFrontierAlsStore();
  if (s) s.campaign = null;
}

export function getActiveCampaignEnvelope(): CampaignEnvelope | null {
  return getFrontierAlsStore()?.campaign ?? null;
}

export function suspendCampaignEnvelope(reason: string): void {
  const c = store().campaign;
  if (!c) return;
  c.suspended = true;
  c.suspendReason = reason.slice(0, 200);
  if (requiredCampaignLatch?.campaignId === c.campaignId) {
    requiredCampaignLatch.active = false;
  }
  persistCampaignEnvelope(c);
}

export function campaignHttpSlotsRemaining(
  c: CampaignEnvelope | null = getFrontierAlsStore()?.campaign ?? null,
): number {
  if (!c) return Number.POSITIVE_INFINITY;
  if (c.suspended) return 0;
  return Math.max(0, c.maxHttpAttempts - c.httpAttemptsReserved);
}

/** @deprecated alias — HTTP slots remaining */
export function campaignSlotsRemaining(
  c: CampaignEnvelope | null = store().campaign,
): number {
  return campaignHttpSlotsRemaining(c);
}

function parseJsonBody(body: BodyInit | null | undefined): Record<string, unknown> | null {
  if (body == null) return null;
  if (typeof body === "string") {
    try {
      return JSON.parse(body) as Record<string, unknown>;
    } catch {
      return null;
    }
  }
  return null;
}

/**
 * Optional local hint only — never a provider-native guarantee.
 * Prefer {@link resolveNativeOrDemonstrableInputBound} for campaign envelopes.
 */
function demonstrableInputTokenBound(
  body: Record<string, unknown> | null,
): number | null {
  if (!body) return null;
  const nativeHint = Number(
    (body as { sfia_native_input_tokens?: unknown }).sfia_native_input_tokens ?? 0,
  );
  if (Number.isFinite(nativeHint) && nativeHint > 0) return Math.floor(nativeHint);
  const inputHint = Number(
    (body as { sfia_estimated_input_tokens?: unknown }).sfia_estimated_input_tokens ??
      0,
  );
  if (Number.isFinite(inputHint) && inputHint > 0) return Math.floor(inputHint);
  return null;
}

/**
 * Conservative body-size indication — NOT a strict envelope guarantee.
 * Retained for diagnostics / operational hints only.
 */
export function conservativeBodyTokenEstimate(
  body: Record<string, unknown> | null,
): number | null {
  if (!body) return null;
  let serialized: string;
  try {
    serialized = JSON.stringify(body);
  } catch {
    return null;
  }
  if (!serialized || serialized === "{}" || serialized === "null") return null;
  const len = serialized.length;
  if (len <= 0) return null;
  return Math.ceil(len / 3);
}

/** Fields accepted by openai@7.50 `responses.inputTokens.count` / InputTokenCountParams. */
const INPUT_TOKEN_COUNT_KEYS = [
  "conversation",
  "input",
  "instructions",
  "model",
  "parallel_tool_calls",
  "personality",
  "previous_response_id",
  "reasoning",
  "text",
  "tool_choice",
  "tools",
  "truncation",
] as const;

/**
 * Transform a Responses create body into the supported input_tokens count payload.
 * Drops unsupported fields (e.g. max_output_tokens, max_tool_calls, stream).
 */
export function buildInputTokenCountPayload(
  body: Record<string, unknown> | null,
): Record<string, unknown> | null {
  if (!body) return null;
  const out: Record<string, unknown> = {};
  for (const key of INPUT_TOKEN_COUNT_KEYS) {
    if (Object.prototype.hasOwnProperty.call(body, key) && body[key] !== undefined) {
      out[key] = body[key];
    }
  }
  if (Object.keys(out).length === 0) return null;
  return out;
}

/** Stable fingerprint of the count-relevant payload (must match emission context). */
export function inputCountPayloadFingerprint(
  body: Record<string, unknown> | null,
): string | null {
  const payload = buildInputTokenCountPayload(body);
  if (!payload) return null;
  let serialized: string;
  try {
    serialized = JSON.stringify(payload);
  } catch {
    return null;
  }
  return createHash("sha256").update(serialized, "utf8").digest("hex").slice(0, 32);
}

export function isResponsesInputTokensCountUrl(url: string): boolean {
  try {
    const u = new URL(url);
    if (!isOpenAiApiUrl(url)) return false;
    const path = u.pathname.replace(/\/+$/, "");
    return (
      path === "/v1/responses/input_tokens" ||
      path.endsWith("/responses/input_tokens")
    );
  } catch {
    return false;
  }
}

export function isResponsesCreateUrl(url: string): boolean {
  try {
    const u = new URL(url);
    if (!isOpenAiApiUrl(url)) return false;
    const path = u.pathname.replace(/\/+$/, "");
    return path === "/v1/responses" || path.endsWith("/responses");
  } catch {
    return false;
  }
}

/** Exact OpenAI path → emission family (no approximate matching). */
export function classifyOpenAiHttpFamily(url: string): EmissionHttpFamily {
  try {
    const u = new URL(url);
    if (!isOpenAiApiUrl(url)) return "other";
    const path = u.pathname.replace(/\/+$/, "");
    if (
      path === "/v1/responses" ||
      path.endsWith("/responses") ||
      path === "/v1/responses/input_tokens" ||
      path.endsWith("/responses/input_tokens")
    ) {
      return "responses";
    }
    if (path === "/v1/decisions" || path.endsWith("/decisions")) {
      return "decisions";
    }
    if (path === "/v1/embeddings" || path.endsWith("/embeddings")) {
      return "embeddings";
    }
    if (
      path === "/v1/realtime" ||
      path.endsWith("/realtime") ||
      path.includes("/realtime?") ||
      path.startsWith("/v1/audio/")
    ) {
      // ML3 audio / Realtime transcription — contact family "other" until a
      // dedicated familyHttp budget is productized (session-duration FinOps).
      return "other";
    }
    if (
      path === "/v1/vector_stores" ||
      path.startsWith("/v1/vector_stores/") ||
      path.includes("/vector_stores/")
    ) {
      return "vector_stores";
    }
    if (
      path === "/v1/files" ||
      path.startsWith("/v1/files/") ||
      path.includes("/files/")
    ) {
      return "files";
    }
    return "other";
  } catch {
    return "other";
  }
}

export function emissionKindForHttpFamily(
  family: EmissionHttpFamily,
): EmissionAttemptKind {
  switch (family) {
    case "responses":
      return "http.responses";
    case "decisions":
      return "http.decisions";
    case "embeddings":
      return "http.embeddings";
    case "vector_stores":
      return "http.vector_stores";
    case "files":
      return "http.files";
    default:
      return "http.other";
  }
}

export function familyFromEmissionKind(
  kind: EmissionAttemptKind,
): EmissionHttpFamily {
  switch (kind) {
    case "http.responses":
    case "http.input_tokens_count":
      return "responses";
    case "http.decisions":
      return "decisions";
    case "http.embeddings":
      return "embeddings";
    case "http.vector_stores":
      return "vector_stores";
    case "http.files":
      return "files";
    default:
      return "other";
  }
}

function deriveInputTokensCountUrl(responsesUrl: string): string {
  try {
    const u = new URL(responsesUrl);
    const path = u.pathname.replace(/\/+$/, "");
    if (path.endsWith("/responses")) {
      u.pathname = `${path}/input_tokens`;
    } else {
      u.pathname = "/v1/responses/input_tokens";
    }
    u.search = "";
    u.hash = "";
    return u.toString();
  } catch {
    return "https://api.openai.com/v1/responses/input_tokens";
  }
}

/**
 * Resolve input reservation for a campaign:
 * - native ALS count matching fingerprint → kind "native"
 * - body sfia_native_input_tokens → kind "native"
 * - body sfia_estimated_input_tokens only when native not required → "demonstrable"
 * - never body-length estimate as a strict campaign guarantee
 */
function resolveCampaignInputReservation(
  body: Record<string, unknown> | null,
  campaign: CampaignEnvelope,
  alsNative: FrontierStore["nativeInputCount"],
): { tokens: number; kind: InputBoundKind } | { tokens: null; kind: null; reason: string } {
  const fingerprint = inputCountPayloadFingerprint(body);
  if (
    alsNative &&
    fingerprint &&
    alsNative.fingerprint === fingerprint &&
    Number.isFinite(alsNative.inputTokens) &&
    alsNative.inputTokens > 0
  ) {
    return { tokens: Math.floor(alsNative.inputTokens), kind: "native" };
  }
  if (body) {
    const nativeHint = Number(
      (body as { sfia_native_input_tokens?: unknown }).sfia_native_input_tokens ?? 0,
    );
    const bodyFp = String(
      (body as { sfia_input_count_fingerprint?: unknown }).sfia_input_count_fingerprint ??
        "",
    ).trim();
    if (
      Number.isFinite(nativeHint) &&
      nativeHint > 0 &&
      (!fingerprint || !bodyFp || bodyFp === fingerprint)
    ) {
      return { tokens: Math.floor(nativeHint), kind: "native" };
    }
  }
  if (campaign.requireNativeInputBound) {
    return {
      tokens: null,
      kind: null,
      reason:
        "INPUT_UNBOUNDED — campaign requires provider-native input_tokens count before Responses emission",
    };
  }
  const demo = demonstrableInputTokenBound(body);
  if (demo != null) {
    return { tokens: demo, kind: "demonstrable" };
  }
  return {
    tokens: null,
    kind: null,
    reason:
      "INPUT_UNBOUNDED — campaign input limit set but no native or demonstrable input bound",
  };
}

/** Output bound from the actual emission parameter (max_output_tokens). */
function demonstrableOutputTokenBound(
  body: Record<string, unknown> | null,
): number | null {
  if (!body) return null;
  const maxOut = Number(body.max_output_tokens ?? body.max_tokens ?? 0);
  if (Number.isFinite(maxOut) && maxOut > 0) return Math.floor(maxOut);
  return null;
}

function modelFromBody(body: Record<string, unknown> | null): string | null {
  const m = body?.model;
  return typeof m === "string" && m.trim() ? m.trim() : null;
}

function effortFromBody(body: Record<string, unknown> | null): string | null {
  if (!body) return null;
  const reasoning = body.reasoning;
  if (reasoning && typeof reasoning === "object") {
    const effort = (reasoning as { effort?: unknown }).effort;
    if (typeof effort === "string" && effort.trim()) return effort.trim();
  }
  const top = body.reasoning_effort;
  if (typeof top === "string" && top.trim()) return top.trim();
  return null;
}

function bodyContainsHostedWebSearchTool(
  body: Record<string, unknown> | null,
): boolean {
  if (!body) return false;
  const tools = body.tools;
  if (Array.isArray(tools)) {
    for (const t of tools) {
      if (!t || typeof t !== "object") continue;
      const type = String((t as { type?: unknown }).type ?? "").trim();
      if (type === "web_search" || type === "web_search_preview") return true;
    }
  }
  const input = body.input;
  if (Array.isArray(input)) {
    for (const item of input) {
      if (!item || typeof item !== "object") continue;
      const type = String((item as { type?: unknown }).type ?? "").trim();
      if (type === "web_search" || type === "web_search_preview") return true;
    }
  }
  return false;
}

/**
 * Legacy marker — assumed 1 hosted search per Responses is NOT an opposable bound.
 * Prefer injected {@link max_tool_calls} as a built-in tool-call ceiling (still ≠ billed search units).
 */
export const HOSTED_SEARCH_PER_RESPONSE_ASSUMED_1 =
  "HOSTED_SEARCH_PER_RESPONSE_ASSUMED_1" as const;

export const HOSTED_BOUND_REQUIRES_MAX_TOOL_CALLS =
  "HOSTED_BOUND_REQUIRES_MAX_TOOL_CALLS" as const;

/**
 * Hosted / built-in tool-call reservation for campaign envelopes.
 * Uses body.max_tool_calls when present (provider-supported Responses field).
 * Without max_tool_calls, returns 0 and callers must fail-closed for web campaigns
 * rather than assuming 1 search ≡ 1 billed unit.
 */
function inferHostedSearchDeltaFromBody(
  body: Record<string, unknown> | null,
  campaign: CampaignEnvelope | null,
): number {
  if (!campaign || campaign.maxHostedSearches == null) return 0;
  if (!bodyContainsHostedWebSearchTool(body)) return 0;
  const maxToolCalls = Number(body?.max_tool_calls ?? 0);
  if (Number.isFinite(maxToolCalls) && maxToolCalls > 0) {
    return Math.floor(maxToolCalls);
  }
  // No ASSUMED_1 reservation — require explicit max_tool_calls injection.
  return 0;
}

/**
 * Inject max_tool_calls when a hosted web_search tool is present and the campaign
 * budgets hosted tool calls. Does not claim equality with billed search queries.
 */
export function injectMaxToolCallsForHostedCampaign(
  body: Record<string, unknown>,
  campaign: CampaignEnvelope | null,
  hostedBudgetForThisResponse = 1,
): Record<string, unknown> {
  if (!campaign || campaign.maxHostedSearches == null) return body;
  if (!bodyContainsHostedWebSearchTool(body)) return body;
  const existing = Number(body.max_tool_calls ?? 0);
  if (Number.isFinite(existing) && existing > 0) return body;
  const remaining = Math.max(
    0,
    campaign.maxHostedSearches - campaign.hostedSearchesCommitted,
  );
  const inject = Math.max(
    1,
    Math.min(hostedBudgetForThisResponse, remaining || hostedBudgetForThisResponse),
  );
  return { ...body, max_tool_calls: inject };
}

export type HttpAttemptSnapshot = {
  attemptId: string;
  state: HttpAttemptState;
  kind: EmissionAttemptKind;
  campaignId: string | null;
  modelHint: string | null;
  urlHost: string;
  usageState: HttpUsageState;
  measuredInputTokens: number | null;
  measuredOutputTokens: number | null;
  measuredTotalTokens: number | null;
  measuredCachedInputTokens: number | null;
  measuredReasoningTokens: number | null;
  providerResponseId: string | null;
  branchId?: string;
  accountingScopeId?: string;
};

export type FailedEmissionContact = "COMMITTED" | "UNCERTAIN" | "NONE";

export type FailedEmissionUsage = {
  emitted: boolean;
  /** COMMITTED is confirmed provider contact. UNCERTAIN is not promoted to confirmed. */
  contact: FailedEmissionContact;
  measured: {
    inputTokens: number;
    outputTokens: number;
    totalTokens: number;
    cachedInputTokens: number | null;
    reasoningTokens: number | null;
    providerRequests: number;
  } | null;
};

function rememberResponseUsage(
  attemptId: string,
  native: ReturnType<typeof extractResponseNativeUsage>,
): void {
  const rec = store().attempts.get(attemptId);
  if (!rec) return;
  rec.providerResponseId = native.responseId;
  rec.measuredInputTokens = native.inputTokens;
  rec.measuredOutputTokens = native.outputTokens;
  rec.measuredTotalTokens = native.totalTokens;
  rec.measuredCachedInputTokens = native.cachedInputTokens;
  rec.measuredReasoningTokens = native.reasoningTokens;
  rec.usageState =
    native.inputTokens != null && native.outputTokens != null ? "MEASURED" : "ABSENT";
}

/**
 * Sum native measurements only when every generation attempt was measured.
 * A missing figure stays unknown. Reserved estimates are not observations.
 * Input-token-count calls are not generation consumption.
 */
export function summarizeFailedEmissionUsage(
  attempts: HttpAttemptSnapshot[],
): FailedEmissionUsage {
  const generation = attempts.filter(
    (attempt) =>
      attempt.kind !== "http.input_tokens_count" &&
      (attempt.state === "COMMITTED" || attempt.state === "UNCERTAIN"),
  );
  if (generation.length === 0) return { emitted: false, contact: "NONE", measured: null };
  const contact: FailedEmissionContact = generation.every(
    (attempt) => attempt.state === "COMMITTED",
  )
    ? "COMMITTED"
    : "UNCERTAIN";
  const complete = generation.every(
    (attempt) =>
      attempt.usageState === "MEASURED" &&
      attempt.measuredInputTokens != null &&
      attempt.measuredOutputTokens != null,
  );
  if (!complete) return { emitted: true, contact, measured: null };
  let inputTokens = 0;
  let outputTokens = 0;
  let totalTokens = 0;
  let cachedInputTokens = 0;
  let reasoningTokens = 0;
  let cachedKnown = true;
  let reasoningKnown = true;
  for (const attempt of generation) {
    inputTokens += attempt.measuredInputTokens ?? 0;
    outputTokens += attempt.measuredOutputTokens ?? 0;
    totalTokens +=
      attempt.measuredTotalTokens ??
      (attempt.measuredInputTokens ?? 0) + (attempt.measuredOutputTokens ?? 0);
    if (attempt.measuredCachedInputTokens == null) cachedKnown = false;
    else cachedInputTokens += attempt.measuredCachedInputTokens;
    if (attempt.measuredReasoningTokens == null) reasoningKnown = false;
    else reasoningTokens += attempt.measuredReasoningTokens;
  }
  return {
    emitted: true,
    contact,
    measured: {
      inputTokens,
      outputTokens,
      totalTokens,
      cachedInputTokens: cachedKnown ? cachedInputTokens : null,
      reasoningTokens: reasoningKnown ? reasoningTokens : null,
      providerRequests: generation.length,
    },
  };
}

function snapshotOf(rec: HttpAttemptRecord): HttpAttemptSnapshot {
  return {
    attemptId: rec.attemptId,
    state: rec.state,
    kind: rec.kind,
    campaignId: rec.campaignId,
    modelHint: rec.modelHint,
    urlHost: rec.urlHost,
    usageState: rec.usageState,
    measuredInputTokens: rec.measuredInputTokens,
    measuredOutputTokens: rec.measuredOutputTokens,
    measuredTotalTokens: rec.measuredTotalTokens,
    measuredCachedInputTokens: rec.measuredCachedInputTokens,
    measuredReasoningTokens: rec.measuredReasoningTokens,
    providerResponseId: rec.providerResponseId,
    branchId: rec.branchId,
    accountingScopeId: rec.accountingScopeId,
  };
}

function attemptBranchIdentity(): { branchId: string; accountingScopeId?: string } {
  const current = store();
  const scope = current.accountingScopeId?.trim();
  return {
    branchId: current.invocationId,
    ...(scope ? { accountingScopeId: scope } : {}),
  };
}

/** Bind the financial scope. Returns the previous scope so a caller can restore it. */
export function bindAccountingScope(scopeId: string | null): string | null {
  const current = getFrontierAlsStore();
  if (!current) return null;
  const previous = current.accountingScopeId;
  current.accountingScopeId = scopeId?.trim() || null;
  return previous;
}

export type EmissionObservation = {
  attempts: HttpAttemptSnapshot[];
  /** False while a child branch is still inside its scope. */
  collectionComplete: boolean;
};

/** Attempts visible now, including a child that has not returned yet. */
/** Attempts owned by the current invocation, excluding the shared parent/child bag. */
export function observeOwnAttempts(): HttpAttemptSnapshot[] {
  const current = getFrontierAlsStore();
  if (!current) return [];
  return [...current.attempts.values()].map(snapshotOf);
}

export function observeEmissions(): EmissionObservation {
  const current = getFrontierAlsStore();
  if (!current) return { attempts: [], collectionComplete: true };
  const byId = new Map<string, HttpAttemptRecord>();
  for (const rec of current.cognitiveGuard?.sharedAttempts ?? []) byId.set(rec.attemptId, rec);
  for (const rec of current.attempts.values()) byId.set(rec.attemptId, rec);
  const attempts = [...byId.values()]
    .filter((rec) => rec.state !== "RELEASED")
    .map(snapshotOf);
  return {
    attempts,
    collectionComplete: (current.cognitiveGuard?.openChildScopes ?? 0) === 0,
  };
}

/**
 * Read-only ALS view of HTTP attempts that reached commit, uncertain, or are still open.
 * A RESERVED attempt is visible here and is not a consumption proof.
 * FinOps correlation must keep only COMMITTED and UNCERTAIN.
 */
export function getHttpAttemptsSnapshot(): HttpAttemptSnapshot[] {
  return observeEmissions().attempts;
}

export type DirectOpenGuard =
  | { ok: true }
  | {
      ok: false;
      reasonCode:
        | "CAMPAIGN_ENVELOPE_EXHAUSTED"
        | "CAMPAIGN_SUSPENDED"
        | "ALS_CONTEXT_REQUIRED";
      reason: string;
    };

/**
 * Reserve one direct-open attempt before any network effect (success or failure).
 * Failed opens still consume the campaign slot — do not count only successes.
 */
export function assertDirectOpenAllowed(): DirectOpenGuard {
  const s = getFrontierAlsStore();
  if (!s?.campaign) return { ok: true };
  const campaign = s.campaign;
  if (campaign.suspended) {
    return {
      ok: false,
      reasonCode: "CAMPAIGN_SUSPENDED",
      reason: campaign.suspendReason ?? "CAMPAIGN_SUSPENDED",
    };
  }
  if (campaign.maxDirectOpens == null) return { ok: true };
  if (campaign.directOpensCommitted >= campaign.maxDirectOpens) {
    campaign.suspended = true;
    campaign.suspendReason = "CAMPAIGN_DIRECT_OPENS_EXHAUSTED";
    return {
      ok: false,
      reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
      reason: `directOpensCommitted=${campaign.directOpensCommitted} max=${campaign.maxDirectOpens}`,
    };
  }
  // Count the attempt at reservation time (before egress), including later failures.
  campaign.directOpensCommitted += 1;
  return { ok: true };
}

/**
 * @deprecated Prefer assertDirectOpenAllowed() which already consumes the slot.
 * Kept as a no-op for call sites that still invoke it after a successful open.
 */
export function commitDirectOpen(): void {
  // Slot already reserved in assertDirectOpenAllowed — do not double-count.
}

/**
 * SDK invocation precheck — NOT an HTTP attempt.
 * Validates lane + model/effort admission before run().
 */
export function assertSdkInvocationAdmission(input: {
  kind: EmissionAttemptKind;
  modelId?: string | null;
  effort?: string | null;
  env?: NodeJS.ProcessEnv;
}): EmissionReservation {
  if (!als.getStore()) {
    return {
      ok: false,
      reasonCode: "ALS_CONTEXT_REQUIRED",
      reason: "SDK admission requires frontier ALS context",
    };
  }
  const env = input.env ?? process.env;
  const laneGuard = assertOpenAiKeyForLane(env);
  if (!laneGuard.ok) {
    return {
      ok: false,
      reasonCode: "LANE_GUARD_FAILED",
      reason: `${laneGuard.reasonCode}:${laneGuard.reason}`,
    };
  }
  const modelRaw = (input.modelId ?? "").trim();
  const effortRaw = (input.effort ?? "").trim();
  if (!modelRaw || !effortRaw) {
    return {
      ok: false,
      reasonCode: "INVALID_REQUEST",
      reason: "modelId and effort required for SDK admission (no silent default)",
    };
  }
  const admission = admitModelEffort(
    modelRaw as CognitiveModelId,
    effortRaw as CognitiveEffort,
    admissionModeFromEnv(env),
  );
  if (!admission.admitted) {
    return {
      ok: false,
      reasonCode: "MODEL_EFFORT_NOT_ADMITTED",
      reason: admission.reasonCode,
    };
  }
  const s = store();
  s.sdkInvocationsObserved += 1;
  s.effortHint = effortRaw;
  s.modelHint = modelRaw;
  return {
    ok: true,
    attemptId: newAttemptId(),
    campaignId: s.campaign?.campaignId ?? null,
    reservedSlots: 0,
    reservedInputTokens: 0,
    reservedOutputTokens: 0,
    keyFingerprint: laneGuard.keyFingerprint,
    lane: laneGuard.lane,
    layer: "sdk_invocation",
  };
}

/**
 * Bind the current cognitive work's already-counted tokens to this ALS turn.
 * Child invocations share the same object. Absent guard: historical behavior.
 */
export function bindCognitiveResourceGuard(input: {
  inputTokens?: number | null;
  outputTokens?: number | null;
  segmentCalls?: number | null;
  unknownUnreconciled?: boolean;
  partialUnreconciled?: boolean;
  finalizationOnly?: boolean;
  emissionHolds?: DurableEmissionHoldView[] | null;
} | null): CognitiveResourceGuard | null {
  const s = als.getStore();
  if (!s) return null;
  const limits = cognitiveEnvelopeLimits();
  const committed =
    Math.max(0, Number(input?.inputTokens ?? 0) || 0) +
    Math.max(0, Number(input?.outputTokens ?? 0) || 0);
  const segmentCalls = Math.max(0, Number(input?.segmentCalls ?? 0) || 0);
  if (s.cognitiveGuard) {
    s.cognitiveGuard.committedTokens = Math.max(s.cognitiveGuard.committedTokens, committed);
    s.cognitiveGuard.segmentCalls = Math.max(s.cognitiveGuard.segmentCalls, segmentCalls);
    if (input?.unknownUnreconciled) s.cognitiveGuard.unknownUnreconciled = true;
    if (input?.partialUnreconciled) s.cognitiveGuard.partialUnreconciled = true;
    // A child bind must not grant or revoke the parent's restitution reserve.
    applyDurableEmissionHolds(s.cognitiveGuard, input?.emissionHolds);
    return s.cognitiveGuard;
  }
  const guard: CognitiveResourceGuard = {
    committedTokens: committed,
    measuredThisRun: 0,
    inFlight: 0,
    activeHolds: [],
    sharedAttempts: [],
    openChildScopes: 0,
    uncertainTokens: 0,
    unknownUnreconciled: input?.unknownUnreconciled === true,
    partialUnreconciled: input?.partialUnreconciled === true,
    restitutionSpent: false,
    finalizationOnly: input?.finalizationOnly === true,
    durableHoldsApplied: false,
    reevalNoted: false,
    maxTokens: limits.maxTokens,
    reevalTokens: limits.reevalTokens,
    maxSegments: limits.maxSegments,
    reserve: 12_000,
    segmentCalls,
  };
  applyDurableEmissionHolds(guard, input?.emissionHolds);
  s.cognitiveGuard = guard;
  return guard;
}

export type DurableEmissionHoldView = {
  phase: "RESERVED" | "CONTACTED" | "RELEASED" | "PARTIAL" | "UNCERTAIN" | "SETTLED";
  reservedInput: number;
  reservedOutput: number;
  measuredInput: number | null;
  measuredOutput: number | null;
  incorporated?: boolean;
};

function applyDurableEmissionHolds(
  guard: CognitiveResourceGuard,
  holds: DurableEmissionHoldView[] | null | undefined,
): void {
  if (guard.durableHoldsApplied || !holds || holds.length === 0) return;
  guard.durableHoldsApplied = true;
  for (const hold of holds) {
    if (hold.phase === "RELEASED") continue;
    if (hold.phase === "SETTLED" && hold.incorporated) continue;
    if (hold.phase === "SETTLED") {
      guard.uncertainTokens +=
        Math.max(0, hold.measuredInput ?? 0) + Math.max(0, hold.measuredOutput ?? 0);
      continue;
    }
    if (hold.phase === "PARTIAL") {
      const known =
        (hold.measuredInput != null ? hold.measuredInput : hold.reservedInput) +
        (hold.measuredOutput != null ? hold.measuredOutput : hold.reservedOutput);
      guard.uncertainTokens += Math.max(0, known);
      guard.partialUnreconciled = true;
      continue;
    }
    guard.uncertainTokens += Math.max(0, hold.reservedInput) + Math.max(0, hold.reservedOutput);
    if (hold.phase === "UNCERTAIN") guard.unknownUnreconciled = true;
  }
}

export function currentCognitiveResourceGuard(): CognitiveResourceGuard | null {
  return als.getStore()?.cognitiveGuard ?? null;
}

function opposableTokenBound(value: number | null | undefined): number | null {
  if (value == null || !Number.isFinite(value) || value < 0) return null;
  return Math.floor(value);
}

/**
 * Provider-native input already stamped on the emission.
 * A local body-length estimate is not an opposable bound.
 */
function nativeInputTokenBound(
  body: Record<string, unknown> | null,
): number | null {
  if (!body) return null;
  return opposableTokenBound(
    Number(
      (body as { sfia_native_input_tokens?: unknown }).sfia_native_input_tokens ??
        NaN,
    ),
  );
}

/**
 * Largest output the authorized envelope can still admit without spending
 * the historical restitution reserve. Not a new per-request calibration.
 */
function heldTokens(guard: CognitiveResourceGuard): number {
  const reserved = guard.activeHolds.reduce(
    (sum, hold) => sum + hold.reservedInput + hold.reservedOutput,
    0,
  );
  return reserved + guard.uncertainTokens;
}

function restitutionReserve(guard: CognitiveResourceGuard, role: "root" | "child"): number {
  // Only the root restitution may spend the protected reserve, still under the ceiling.
  if (guard.finalizationOnly && role !== "child") return 0;
  return guard.reserve;
}

function residualOutputTokens(
  guard: CognitiveResourceGuard,
  nativeInput: number | null,
  role: "root" | "child" = "root",
): number | null {
  if (nativeInput == null || !Number.isFinite(guard.maxTokens)) return null;
  const used = guard.committedTokens + guard.measuredThisRun + heldTokens(guard);
  const remaining = guard.maxTokens - used;
  const reserve = restitutionReserve(guard, role);
  const room = Math.floor(remaining - nativeInput - reserve - 1);
  if (!Number.isFinite(room) || room <= 0) return null;
  return room;
}

/**
 * Minimum of the bounds that actually apply to one Responses generation.
 * The cumulative envelope is not a per-request output capacity.
 */
export function effectiveResponsesOutputBound(input: {
  modelId: string | null;
  nativeInput: number | null;
  explicitOutput: number | null;
  guard: CognitiveResourceGuard | null;
  invocationRole?: "root" | "child";
}): { ok: true; tokens: number } | { ok: false; reason: string } {
  const modelId = input.modelId?.trim() ?? "";
  if (
    modelId !== "gpt-6-luna" &&
    modelId !== "gpt-6.1-terra" &&
    modelId !== "gpt-6.2-sol"
  ) {
    return { ok: false, reason: "COGNITIVE_MODEL_UNKNOWN" };
  }
  const entry = getResourceCatalogEntry(modelId);
  if (!entry) return { ok: false, reason: "COGNITIVE_MODEL_UNKNOWN" };
  if (input.nativeInput == null) {
    return { ok: false, reason: "COGNITIVE_BOUNDS_UNAVAILABLE" };
  }
  if (
    entry.maxInputTokensDeclared != null &&
    input.nativeInput > entry.maxInputTokensDeclared
  ) {
    return { ok: false, reason: "COGNITIVE_INPUT_ABOVE_DECLARED" };
  }
  const contextRoom = entry.contextMaxTokens - input.nativeInput;
  if (contextRoom <= 0) {
    return { ok: false, reason: "COGNITIVE_CONTEXT_EXHAUSTED" };
  }
  const bounds = [entry.outputMaxTokens, contextRoom];
  if (input.guard) {
    const residual = residualOutputTokens(
      input.guard,
      input.nativeInput,
      input.invocationRole ?? "root",
    );
    if (residual == null) {
      return { ok: false, reason: "RESTITUTION_RESERVE_HELD" };
    }
    bounds.push(residual);
  }
  if (input.explicitOutput != null && input.explicitOutput > 0) {
    bounds.push(input.explicitOutput);
  }
  const tokens = Math.min(...bounds);
  if (!Number.isFinite(tokens) || tokens <= 0) {
    return { ok: false, reason: "COGNITIVE_BOUNDS_UNAVAILABLE" };
  }
  return { ok: true, tokens: Math.floor(tokens) };
}

function admitCognitiveResourceEmission(
  kind: EmissionAttemptKind | undefined,
  bounds: { input: number | null; output: number | null },
): { ok: true } | { ok: false; reason: string } {
  const guard = store().cognitiveGuard;
  if (!guard) return { ok: true };
  if ((kind ?? "http.responses") === "http.input_tokens_count") return { ok: true };
  if (guard.unknownUnreconciled) {
    return { ok: false, reason: "COGNITIVE_USAGE_UNKNOWN" };
  }
  if (guard.partialUnreconciled) {
    return { ok: false, reason: "COGNITIVE_USAGE_PARTIAL" };
  }
  const branchId = store().invocationId;
  const sameBranch = guard.activeHolds.some((hold) => hold.branchId === branchId);
  if (sameBranch) {
    return { ok: false, reason: "COGNITIVE_EMISSION_IN_FLIGHT" };
  }
  const branches = new Set(guard.activeHolds.map((hold) => hold.branchId));
  if (branches.size >= MAX_CONCURRENT_COGNITIVE_BRANCHES) {
    return { ok: false, reason: "COGNITIVE_EMISSION_IN_FLIGHT" };
  }
  if (Number.isFinite(guard.maxSegments) && guard.segmentCalls >= guard.maxSegments) {
    return { ok: false, reason: "GLOBAL_SEGMENT_BUDGET_EXHAUSTED" };
  }
  const used = guard.committedTokens + guard.measuredThisRun + heldTokens(guard);
  if (Number.isFinite(guard.maxTokens) && used >= guard.maxTokens) {
    return { ok: false, reason: "GLOBAL_TOKEN_BUDGET_EXHAUSTED" };
  }
  if (Number.isFinite(guard.reevalTokens) && used >= guard.reevalTokens) {
    guard.reevalNoted = true;
  }
  const remaining = Number.isFinite(guard.maxTokens)
    ? guard.maxTokens - used
    : Number.POSITIVE_INFINITY;
  const inputBound = opposableTokenBound(bounds.input);
  const outputBound = opposableTokenBound(bounds.output);
  const reserve = restitutionReserve(guard, store().invocationRole);
  // The reserve stays closed for consultation and for a child branch.
  // A root restitution may spend it, still under the administrative ceiling.
  if (reserve > 0 && used > 0 && remaining <= reserve) {
    guard.restitutionSpent = true;
    return { ok: false, reason: "RESTITUTION_RESERVE_HELD" };
  }
  if (inputBound != null && outputBound != null) {
    const predicted = inputBound + outputBound;
    if (Number.isFinite(guard.maxTokens) && used + predicted > guard.maxTokens) {
      return { ok: false, reason: "GLOBAL_TOKEN_BUDGET_EXHAUSTED" };
    }
    if (reserve > 0 && used > 0 && remaining - predicted <= reserve) {
      guard.restitutionSpent = true;
      return { ok: false, reason: "RESTITUTION_RESERVE_HELD" };
    }
    return { ok: true };
  }
  const known = (inputBound ?? 0) + (outputBound ?? 0);
  if (inputBound != null || outputBound != null) {
    if (Number.isFinite(guard.maxTokens) && used + known > guard.maxTokens) {
      return { ok: false, reason: "GLOBAL_TOKEN_BUDGET_EXHAUSTED" };
    }
    if (reserve > 0 && used > 0 && remaining - known <= reserve) {
      guard.restitutionSpent = true;
      return { ok: false, reason: "RESTITUTION_RESERVE_HELD" };
    }
  }
  // A missing side is not zero and does not skip the ceiling.
  return { ok: false, reason: "COGNITIVE_BOUNDS_UNAVAILABLE" };
}

function shareStoredAttempt(attemptId: string): void {
  const current = store();
  const record = current.attempts.get(attemptId);
  const guard = current.cognitiveGuard;
  if (!record || !guard) return;
  if (!guard.sharedAttempts.some((item) => item.attemptId === attemptId)) {
    guard.sharedAttempts.push(record);
  }
}

function noteCognitiveEmissionOpened(
  attemptId: string,
  reservedInput: number,
  reservedOutput: number,
): void {
  const guard = store().cognitiveGuard;
  if (!guard) return;
  if (guard.activeHolds.some((hold) => hold.attemptId === attemptId)) return;
  guard.activeHolds.push({
    attemptId,
    branchId: store().invocationId,
    reservedInput: Math.max(0, reservedInput),
    reservedOutput: Math.max(0, reservedOutput),
  });
  guard.inFlight = guard.activeHolds.length;
}

function takeHold(guard: CognitiveResourceGuard, attemptId: string): CognitiveEmissionHold | null {
  const hold = guard.activeHolds.find((item) => item.attemptId === attemptId) ?? null;
  if (!hold) return null;
  guard.activeHolds = guard.activeHolds.filter((item) => item.attemptId !== attemptId);
  guard.inFlight = guard.activeHolds.length;
  return hold;
}

function settleCognitiveEmission(
  attemptId: string,
  measure:
    | {
        input: number | null;
        output: number | null;
      }
    | "released"
    | "uncertain"
    | "http_error",
): void {
  const guard = store().cognitiveGuard;
  if (!guard) return;
  const hold = takeHold(guard, attemptId);
  if (!hold) return;
  if (measure === "released") return;
  if (measure === "http_error") {
    // The provider answered with an error. Consumption stays reserved as
    // uncertain, but the SDK retry already authorized by maxRetries may proceed.
    guard.uncertainTokens += hold.reservedInput + hold.reservedOutput;
    return;
  }
  if (measure === "uncertain") {
    // Contact may have consumed tokens. The reservation stays engaged.
    guard.uncertainTokens += hold.reservedInput + hold.reservedOutput;
    guard.unknownUnreconciled = true;
    return;
  }
  const inputKnown = measure.input != null && Number.isFinite(measure.input);
  const outputKnown = measure.output != null && Number.isFinite(measure.output);
  if (inputKnown) guard.measuredThisRun += Math.max(0, measure.input ?? 0);
  if (outputKnown) guard.measuredThisRun += Math.max(0, measure.output ?? 0);
  if (inputKnown && outputKnown) return;
  if (!inputKnown && !outputKnown) {
    guard.uncertainTokens += hold.reservedInput + hold.reservedOutput;
    guard.unknownUnreconciled = true;
    return;
  }
  guard.uncertainTokens += inputKnown ? hold.reservedOutput : hold.reservedInput;
  guard.partialUnreconciled = true;
}

/**
 * Reserve one HTTP emission attempt before network contact.
 * Prefer calling via createFrontierAwareFetch — do not count run() as HTTP.
 */
function qualificationUsdCap(env: NodeJS.ProcessEnv): number | null {
  const raw = (env.SFIA_QUALIFICATION_MAX_USD || "").trim();
  if (!raw) return null;
  const value = Number(raw);
  return Number.isFinite(value) && value >= 0 ? value : null;
}

function qualificationUsdRefusal(
  env: NodeJS.ProcessEnv,
  campaign: CampaignEnvelope,
  reservedInputTokens: number,
  reservedOutputTokens: number,
): { ok: false; reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED"; reason: string } | null {
  const cap = qualificationUsdCap(env);
  if (cap == null) return null;
  if (reservedInputTokens <= 0 && reservedOutputTokens <= 0) {
    return {
      ok: false,
      reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
      reason: "QUALIFICATION_USD_UNPRICED",
    };
  }
  const usd = conservativeAdmittedReservationUsd({
    committedInputTokens: campaign.inputTokensCommitted + campaign.inputTokensReserved,
    committedOutputTokens: campaign.outputTokensCommitted + campaign.outputTokensReserved,
    reservedInputTokens,
    reservedOutputTokens,
    doubleReservedInput: campaign.requireNativeInputBound,
  });
  if (usd == null || usd > cap) {
    return {
      ok: false,
      reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
      reason: `QUALIFICATION_USD_CEILING usd=${usd ?? "unpriced"} cap=${cap}`,
    };
  }
  return null;
}

export function reserveHttpEmission(input: {
  kind?: EmissionAttemptKind;
  url: string;
  method?: string;
  body?: BodyInit | null;
  modelId?: string | null;
  effort?: string | null;
  /** Fixture-only: skip model admission (never for real provider contact). */
  skipModelAdmission?: boolean;
  env?: NodeJS.ProcessEnv;
  /** Hosted web_search tool call accounting (optional explicit). */
  hostedSearchDelta?: number;
}): EmissionReservation {
  if (!als.getStore()) {
    if (requiredCampaignLatch?.active) {
      return {
        ok: false,
        reasonCode: "CAMPAIGN_REQUIRED_MISSING",
        reason: `required campaign ${requiredCampaignLatch.campaignId} latch active but ALS absent`,
      };
    }
    return {
      ok: false,
      reasonCode: "ALS_CONTEXT_REQUIRED",
      reason: "HTTP reserve requires frontier ALS context",
    };
  }
  const env = input.env ?? process.env;
  const laneGuard = assertOpenAiKeyForLane(env);
  if (!laneGuard.ok) {
    return {
      ok: false,
      reasonCode: "LANE_GUARD_FAILED",
      reason: `${laneGuard.reasonCode}:${laneGuard.reason}`,
    };
  }

  const bodyJson = parseJsonBody(input.body ?? null);
  const modelFromPayload = modelFromBody(bodyJson);
  const model =
    (input.modelId ?? "").trim() || modelFromPayload || "";
  const effortFromPayload = effortFromBody(bodyJson);
  const effortFromInput = (input.effort ?? "").trim();
  const effortFromStore = (store().effortHint ?? "").trim();
  // Final payload effort wins; never invent medium/Terra.
  const effort = (effortFromPayload || effortFromInput || effortFromStore).trim();
  const modelHint = (store().modelHint ?? "").trim();
  // Decisions/embeddings/VS/files skip Nora model×effort admission — do not
  // enforce residual SDK hints from a prior Responses turn against them.
  if (!input.skipModelAdmission) {
    if (modelFromPayload && modelHint && modelFromPayload !== modelHint) {
      return {
        ok: false,
        reasonCode: "MODEL_EFFORT_NOT_ADMITTED",
        reason: `HTTP payload model ${modelFromPayload} ≠ SDK-admitted ${modelHint}`,
      };
    }
    if (effortFromPayload && effortFromStore && effortFromPayload !== effortFromStore) {
      // Payload override must itself be admitted — do not silently keep the hint.
      const overrideAdmit = admitModelEffort(
        (model || modelHint) as CognitiveModelId,
        effortFromPayload as CognitiveEffort,
        admissionModeFromEnv(env),
      );
      if (!overrideAdmit.admitted) {
        return {
          ok: false,
          reasonCode: "MODEL_EFFORT_NOT_ADMITTED",
          reason: `payload effort ${effortFromPayload} not admitted (${overrideAdmit.reasonCode})`,
        };
      }
    }
    if (!model) {
      return {
        ok: false,
        reasonCode: "INVALID_REQUEST",
        reason: "HTTP emission model unknown — refuse (no silent Terra default)",
      };
    }
    if (!effort) {
      return {
        ok: false,
        reasonCode: "INVALID_REQUEST",
        reason:
          "HTTP emission effort unknown — refuse (no silent medium default; admit via SDK first or pass effortHint)",
      };
    }
    const admission = admitModelEffort(
      model as CognitiveModelId,
      effort as CognitiveEffort,
      admissionModeFromEnv(env),
    );
    if (!admission.admitted) {
      return {
        ok: false,
        reasonCode: "MODEL_EFFORT_NOT_ADMITTED",
        reason: admission.reasonCode,
      };
    }
  }

  const campaign = store().campaign;
  if (!campaign) {
    // Required campaign latch active but ALS lost / wrong store → fail-closed.
    if (requiredCampaignLatch?.active) {
      return {
        ok: false,
        reasonCode: "CAMPAIGN_REQUIRED_MISSING",
        reason: `required campaign ${requiredCampaignLatch.campaignId} latch active but ALS campaign absent`,
      };
    }
    // Operational path without campaign: track attempt; token fields are estimates only.
    // The cognitive-work ceiling still applies when a guard is bound.
    const cognitive = admitCognitiveResourceEmission(input.kind, {
      input: nativeInputTokenBound(bodyJson),
      output: demonstrableOutputTokenBound(bodyJson),
    });
    if (!cognitive.ok) {
      return {
        ok: false,
        reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
        reason: cognitive.reason,
      };
    }
    const attemptId = newAttemptId();
    if ((input.kind ?? "http.responses") !== "http.input_tokens_count") {
      noteCognitiveEmissionOpened(
        attemptId,
        demonstrableInputTokenBound(bodyJson) ?? 0,
        demonstrableOutputTokenBound(bodyJson) ?? 0,
      );
    }
    const reservedInput = demonstrableInputTokenBound(bodyJson) ?? 0;
    const reservedOutput = demonstrableOutputTokenBound(bodyJson) ?? 0;
    store().attempts.set(attemptId, {
      attemptId,
      campaignId: null,
      state: "RESERVED",
      kind: input.kind ?? "http.responses",
      reservedSlots: 1,
      reservedInputTokens: reservedInput,
      reservedOutputTokens: reservedOutput,
      inputBoundKind: reservedInput > 0 ? "demonstrable" : null,
      urlHost: safeHost(input.url),
      modelHint: model || null,
      createdAtMs: Date.now(),
      ...unsetMeasuredUsage(),
      ...attemptBranchIdentity(),
    });
    shareStoredAttempt(attemptId);
    return {
      ok: true,
      attemptId,
      campaignId: null,
      reservedSlots: 1,
      reservedInputTokens: reservedInput,
      reservedOutputTokens: reservedOutput,
      keyFingerprint: laneGuard.keyFingerprint,
      lane: laneGuard.lane,
      layer: "http",
    };
  }

  if (campaign.required === false && campaign.maxHttpAttempts === 0) {
    // Explicit unlimited test campaign — still track.
  }

  if (campaign.suspended) {
    return {
      ok: false,
      reasonCode: "CAMPAIGN_SUSPENDED",
      reason: campaign.suspendReason ?? "CAMPAIGN_SUSPENDED",
    };
  }

  const emissionKind = input.kind ?? "http.responses";

  // Native input_tokens count — separate envelope; not a Responses generation.
  if (emissionKind === "http.input_tokens_count") {
    if (
      campaign.maxInputTokenCountAttempts != null &&
      campaign.inputTokenCountAttemptsReserved + 1 >
        campaign.maxInputTokenCountAttempts
    ) {
      campaign.suspended = true;
      campaign.suspendReason = "CAMPAIGN_INPUT_TOKEN_COUNT_ATTEMPTS_EXHAUSTED";
      persistCampaignEnvelope(campaign);
      return {
        ok: false,
        reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
        reason: `inputTokenCountReserved=${campaign.inputTokenCountAttemptsReserved}+1 max=${campaign.maxInputTokenCountAttempts}`,
      };
    }
    if (qualificationUsdCap(env) != null) {
      if (campaign.httpAttemptsReserved + 1 > campaign.maxHttpAttempts) {
        campaign.suspended = true;
        campaign.suspendReason = "CAMPAIGN_HTTP_ATTEMPTS_EXHAUSTED";
        persistCampaignEnvelope(campaign);
        return {
          ok: false,
          reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
          reason: `httpReserved=${campaign.httpAttemptsReserved}+1 max=${campaign.maxHttpAttempts}`,
        };
      }
      const counted = Math.max(
        demonstrableInputTokenBound(bodyJson) ?? 0,
        conservativeBodyTokenEstimate(bodyJson) ?? 0,
      );
      const countUsd = qualificationUsdRefusal(env, campaign, counted, 0);
      if (countUsd) {
        campaign.suspended = true;
        campaign.suspendReason = "QUALIFICATION_USD_CEILING";
        persistCampaignEnvelope(campaign);
        return countUsd;
      }
      campaign.httpAttemptsReserved += 1;
    }
    campaign.inputTokenCountAttemptsReserved += 1;
    persistCampaignEnvelope(campaign);
    const attemptId = newAttemptId();
    store().attempts.set(attemptId, {
      attemptId,
      campaignId: campaign.campaignId,
      state: "RESERVED",
      kind: "http.input_tokens_count",
      reservedSlots: 1,
      reservedInputTokens: 0,
      reservedOutputTokens: 0,
      inputBoundKind: null,
      urlHost: safeHost(input.url),
      modelHint: model || null,
      createdAtMs: Date.now(),
      ...unsetMeasuredUsage(),
      ...attemptBranchIdentity(),
    });
    shareStoredAttempt(attemptId);
    return {
      ok: true,
      attemptId,
      campaignId: campaign.campaignId,
      reservedSlots: 1,
      reservedInputTokens: 0,
      reservedOutputTokens: 0,
      keyFingerprint: laneGuard.keyFingerprint,
      lane: laneGuard.lane,
      layer: "http",
    };
  }

  // Campaign token limits require an opposable reservation before contact.
  // Responses: provider-native input_tokens count (or explicit native hint) —
  // never campaign ceiling and never body-length estimate as a strict guarantee.
  // Decisions/embeddings/files/VS: no Responses native count — demonstrable
  // payload bounds (sfia_estimated_input_tokens) + family HTTP caps.
  // Output still may use per-request ceiling for reservation and wire injection.
  const family = familyFromEmissionKind(emissionKind);
  const isResponsesGeneration = emissionKind === "http.responses";
  let reservedInput: number | null = null;
  let inputBoundKind: InputBoundKind = null;
  let reservedOutput = demonstrableOutputTokenBound(bodyJson);

  if (
    isResponsesGeneration &&
    (campaign.maxInputTokens != null ||
      campaign.maxInputTokensPerRequest != null)
  ) {
    const resolved = resolveCampaignInputReservation(
      bodyJson,
      campaign,
      als.getStore()?.nativeInputCount ?? null,
    );
    if (resolved.tokens == null) {
      return {
        ok: false,
        reasonCode: "INPUT_UNBOUNDED",
        reason: resolved.reason,
      };
    }
    reservedInput = resolved.tokens;
    inputBoundKind = resolved.kind;
  } else {
    reservedInput = demonstrableInputTokenBound(bodyJson);
    if (reservedInput != null) {
      inputBoundKind =
        bodyJson &&
        Number(
          (bodyJson as { sfia_native_input_tokens?: unknown })
            .sfia_native_input_tokens ?? 0,
        ) > 0
          ? "native"
          : "demonstrable";
    }
    if (
      !isResponsesGeneration &&
      (campaign.maxInputTokens != null ||
        campaign.maxInputTokensPerRequest != null) &&
      reservedInput == null
    ) {
      // Vector store / files ops are contact-bounded, not token-native.
      // Decisions/embeddings must still carry sfia_estimated_input_tokens.
      if (family === "vector_stores" || family === "files") {
        reservedInput = 0;
        inputBoundKind = null;
      } else {
        return {
          ok: false,
          reasonCode: "INPUT_UNBOUNDED",
          reason: `family=${family} requires demonstrable sfia_estimated_input_tokens (no Responses native count)`,
        };
      }
    }
  }

  // Hosted web campaign: require max_tool_calls on the wire — no ASSUMED_1.
  if (
    campaign.maxHostedSearches != null &&
    bodyContainsHostedWebSearchTool(bodyJson)
  ) {
    const maxToolCalls = Number(bodyJson?.max_tool_calls ?? 0);
    if (!Number.isFinite(maxToolCalls) || maxToolCalls <= 0) {
      return {
        ok: false,
        reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
        reason: HOSTED_BOUND_REQUIRES_MAX_TOOL_CALLS,
      };
    }
  }
  // Output reservation ceiling applies to Responses generations only.
  // Embeddings / decisions / files / VS have no meaningful output-token wire
  // ceiling — applying maxOutputTokensPerRequest here inflated campaign
  // committed tokens (FINAL LIVE +40 960 on 5 non-measured commits).
  if (!isResponsesGeneration) {
    reservedOutput = reservedOutput ?? 0;
  } else if (
    reservedOutput == null &&
    (campaign.maxOutputTokens != null ||
      campaign.maxOutputTokensPerRequest != null)
  ) {
    if (campaign.maxOutputTokensPerRequest != null) {
      reservedOutput = campaign.maxOutputTokensPerRequest;
    } else {
      return {
        ok: false,
        reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
        reason:
          "OUTPUT_UNBOUNDED — campaign output limit set but no per-request ceiling or max_output_tokens",
      };
    }
  }

  const inTok = reservedInput ?? 0;
  const outTok = reservedOutput ?? 0;

  if (
    campaign.maxInputTokensPerRequest != null &&
    inTok > campaign.maxInputTokensPerRequest
  ) {
    campaign.suspended = true;
    campaign.suspendReason = "INPUT_TOKENS_PER_REQUEST_EXCEEDED";
    persistCampaignEnvelope(campaign);
    return {
      ok: false,
      reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
      reason: `inputPerReq=${inTok} max=${campaign.maxInputTokensPerRequest}`,
    };
  }
  if (
    campaign.maxOutputTokensPerRequest != null &&
    outTok > campaign.maxOutputTokensPerRequest
  ) {
    campaign.suspended = true;
    campaign.suspendReason = "OUTPUT_TOKENS_PER_REQUEST_EXCEEDED";
    persistCampaignEnvelope(campaign);
    return {
      ok: false,
      reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
      reason: `outputPerReq=${outTok} max=${campaign.maxOutputTokensPerRequest}`,
    };
  }
  if (campaign.httpAttemptsReserved + 1 > campaign.maxHttpAttempts) {
    campaign.suspended = true;
    campaign.suspendReason = "CAMPAIGN_HTTP_ATTEMPTS_EXHAUSTED";
    persistCampaignEnvelope(campaign);
    return {
      ok: false,
      reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
      reason: `httpReserved=${campaign.httpAttemptsReserved}+1 max=${campaign.maxHttpAttempts}`,
    };
  }
  const familyBudget = campaign.familyHttp?.[family];
  if (familyBudget && familyBudget.reserved + 1 > familyBudget.maxHttpAttempts) {
    // Family exhausted — do not silently borrow another family's budget.
    campaign.suspended = true;
    campaign.suspendReason = `CAMPAIGN_FAMILY_HTTP_EXHAUSTED:${family}`;
    persistCampaignEnvelope(campaign);
    return {
      ok: false,
      reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
      reason: `family=${family} reserved=${familyBudget.reserved}+1 max=${familyBudget.maxHttpAttempts}`,
    };
  }
  if (
    campaign.maxInputTokens != null &&
    campaign.inputTokensReserved + inTok > campaign.maxInputTokens
  ) {
    campaign.suspended = true;
    campaign.suspendReason = "CAMPAIGN_INPUT_TOKENS_EXHAUSTED";
    persistCampaignEnvelope(campaign);
    return {
      ok: false,
      reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
      reason: `inputReserved=${campaign.inputTokensReserved}+${inTok} max=${campaign.maxInputTokens}`,
    };
  }
  if (
    campaign.maxOutputTokens != null &&
    campaign.outputTokensReserved + outTok > campaign.maxOutputTokens
  ) {
    campaign.suspended = true;
    campaign.suspendReason = "CAMPAIGN_OUTPUT_TOKENS_EXHAUSTED";
    persistCampaignEnvelope(campaign);
    return {
      ok: false,
      reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
      reason: `outputReserved=${campaign.outputTokensReserved}+${outTok} max=${campaign.maxOutputTokens}`,
    };
  }
  const hostedDelta = Math.max(
    Math.max(0, Math.floor(input.hostedSearchDelta ?? 0)),
    inferHostedSearchDeltaFromBody(bodyJson, campaign),
  );
  if (
    hostedDelta > 0 &&
    campaign.maxHostedSearches != null &&
    campaign.hostedSearchesCommitted + hostedDelta > campaign.maxHostedSearches
  ) {
    campaign.suspended = true;
    campaign.suspendReason = "CAMPAIGN_HOSTED_SEARCHES_EXHAUSTED";
    persistCampaignEnvelope(campaign);
    return {
      ok: false,
      reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
      reason: `hosted=${campaign.hostedSearchesCommitted}+${hostedDelta} max=${campaign.maxHostedSearches}`,
    };
  }

  const cognitive = admitCognitiveResourceEmission(emissionKind, {
    input: inputBoundKind === "native" ? reservedInput : nativeInputTokenBound(bodyJson),
    output: isResponsesGeneration ? reservedOutput : demonstrableOutputTokenBound(bodyJson),
  });
  if (!cognitive.ok) {
    return {
      ok: false,
      reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
      reason: cognitive.reason,
    };
  }
  const usdRefusal = qualificationUsdRefusal(env, campaign, inTok, outTok);
  if (usdRefusal) {
    campaign.suspended = true;
    campaign.suspendReason = "QUALIFICATION_USD_CEILING";
    persistCampaignEnvelope(campaign);
    return usdRefusal;
  }
  const attemptId = newAttemptId();
  noteCognitiveEmissionOpened(attemptId, inTok, outTok);

  campaign.httpAttemptsReserved += 1;
  if (familyBudget) {
    familyBudget.reserved += 1;
  }
  campaign.inputTokensReserved += inTok;
  campaign.outputTokensReserved += outTok;
  persistCampaignEnvelope(campaign);

  store().attempts.set(attemptId, {
    attemptId,
    campaignId: campaign.campaignId,
    state: "RESERVED",
    kind: emissionKind,
    reservedSlots: 1,
    reservedInputTokens: inTok,
    reservedOutputTokens: outTok,
    inputBoundKind,
    urlHost: safeHost(input.url),
    modelHint: model || null,
    createdAtMs: Date.now(),
    ...unsetMeasuredUsage(),
    ...attemptBranchIdentity(),
  });
  shareStoredAttempt(attemptId);

  return {
    ok: true,
    attemptId,
    campaignId: campaign.campaignId,
    reservedSlots: 1,
    reservedInputTokens: inTok,
    reservedOutputTokens: outTok,
    keyFingerprint: laneGuard.keyFingerprint,
    lane: laneGuard.lane,
    layer: "http",
  };
}

/**
 * Backward-compatible name used by prior wiring.
 * Defaults to HTTP reservation semantics when slots>0; SDK admission when slots===0.
 */
export function reserveProviderEmission(input: {
  kind: EmissionAttemptKind;
  modelId?: string | null;
  effort?: string | null;
  slots?: number;
  skipModelAdmission?: boolean;
  env?: NodeJS.ProcessEnv;
  url?: string;
  body?: BodyInit | null;
}): EmissionReservation {
  const slots = Math.max(0, Math.floor(input.slots ?? 1));
  if (slots === 0) {
    return assertSdkInvocationAdmission({
      kind: input.kind,
      modelId: input.modelId,
      effort: input.effort,
      env: input.env,
    });
  }
  return reserveHttpEmission({
    kind: input.kind,
    url: input.url ?? "https://api.openai.com/v1/responses",
    body: input.body ?? null,
    modelId: input.modelId,
    effort: input.effort,
    skipModelAdmission: input.skipModelAdmission,
    env: input.env,
  });
}

export function commitProviderEmission(reservation: {
  attemptId: string;
  reservedSlots: number;
  reservedInputTokens?: number;
  reservedOutputTokens?: number;
  measuredInputTokens?: number | null;
  measuredOutputTokens?: number | null;
  hostedSearchDelta?: number;
  /** Provider HTTP error without a completed generation. */
  httpError?: boolean;
}): void {
  const s = store();
  const rec = s.attempts.get(reservation.attemptId);
  if (!rec) {
    // Legacy path without attempt registry entry (sdk_invocation).
    s.httpEmissionsObserved += Math.max(0, reservation.reservedSlots);
    return;
  }
  if (rec.state === "COMMITTED" || rec.state === "UNCERTAIN") {
    return; // idempotent
  }
  if (rec.state === "RELEASED") {
    return;
  }
  rec.state = "COMMITTED";
  // A token count is not a generation. Settling it would decrement another
  // slot or invent an unknown generation usage.
  if (rec.kind !== "http.input_tokens_count") {
    const inputKnown =
      reservation.measuredInputTokens != null &&
      Number.isFinite(reservation.measuredInputTokens);
    const outputKnown =
      reservation.measuredOutputTokens != null &&
      Number.isFinite(reservation.measuredOutputTokens);
    if (reservation.httpError === true && !inputKnown && !outputKnown) {
      settleCognitiveEmission(reservation.attemptId, "http_error");
    } else {
      settleCognitiveEmission(reservation.attemptId, {
        input: inputKnown ? reservation.measuredInputTokens ?? null : null,
        output: outputKnown ? reservation.measuredOutputTokens ?? null : null,
      });
    }
  }
  const campaign = s.campaign;
  if (campaign && rec.campaignId === campaign.campaignId) {
    if (rec.kind === "http.input_tokens_count") {
      campaign.inputTokenCountAttemptsCommitted += 1;
      // Counting is not Responses generation — do not attribute generation tokens/cost.
    } else {
      campaign.httpAttemptsCommitted += 1;
      const fam = familyFromEmissionKind(rec.kind);
      const famBudget = campaign.familyHttp?.[fam];
      if (famBudget) famBudget.committed += 1;
      // Prefer provider-measured tokens. When measurement is missing, commit the
      // reservation for envelope accounting but do not treat it as FinOps-measured
      // fact — reserved≠billed. Cap unmeasured commit to reserved (never invent).
      const inMeasured =
        reservation.measuredInputTokens != null &&
        Number.isFinite(reservation.measuredInputTokens);
      const outMeasured =
        reservation.measuredOutputTokens != null &&
        Number.isFinite(reservation.measuredOutputTokens);
      const inTok = inMeasured
        ? Math.max(0, Math.floor(reservation.measuredInputTokens as number))
        : Math.max(0, Math.floor(rec.reservedInputTokens));
      const outTok = outMeasured
        ? Math.max(0, Math.floor(reservation.measuredOutputTokens as number))
        : Math.max(0, Math.floor(rec.reservedOutputTokens));
      campaign.inputTokensCommitted += inTok;
      campaign.outputTokensCommitted += outTok;
      // Reconcile reservation overshoot: keep reserved >= committed.
      campaign.inputTokensReserved = Math.max(
        campaign.inputTokensReserved,
        campaign.inputTokensCommitted,
      );
      campaign.outputTokensReserved = Math.max(
        campaign.outputTokensReserved,
        campaign.outputTokensCommitted,
      );
      const hosted = Math.max(0, Math.floor(reservation.hostedSearchDelta ?? 0));
      if (hosted > 0) campaign.hostedSearchesCommitted += hosted;
    }
    persistCampaignEnvelope(campaign);
  }
  s.httpEmissionsObserved += 1;
}

export function releaseProviderEmission(reservation: {
  attemptId: string;
  reservedSlots: number;
  contacted: boolean;
}): void {
  const s = store();
  const rec = s.attempts.get(reservation.attemptId);
  if (reservation.contacted) {
    commitProviderEmission(reservation);
    return;
  }
  if (!rec) return;
  if (rec.state !== "RESERVED") return; // cannot release consumed
  rec.state = "RELEASED";
  if (rec.kind !== "http.input_tokens_count") {
    settleCognitiveEmission(reservation.attemptId, "released");
  }
  const campaign = s.campaign;
  if (campaign && rec.campaignId === campaign.campaignId) {
    if (rec.kind === "http.input_tokens_count") {
      campaign.inputTokenCountAttemptsReserved = Math.max(
        0,
        campaign.inputTokenCountAttemptsReserved - 1,
      );
      campaign.inputTokenCountAttemptsReleased += 1;
    } else {
      campaign.httpAttemptsReserved = Math.max(
        0,
        campaign.httpAttemptsReserved - 1,
      );
      campaign.httpAttemptsReleased += 1;
      const fam = familyFromEmissionKind(rec.kind);
      const famBudget = campaign.familyHttp?.[fam];
      if (famBudget) {
        famBudget.reserved = Math.max(0, famBudget.reserved - 1);
        famBudget.released += 1;
      }
      campaign.inputTokensReserved = Math.max(
        0,
        campaign.inputTokensReserved - rec.reservedInputTokens,
      );
      campaign.outputTokensReserved = Math.max(
        0,
        campaign.outputTokensReserved - rec.reservedOutputTokens,
      );
    }
    persistCampaignEnvelope(campaign);
  }
}

export function markProviderEmissionUncertain(reservation: {
  attemptId: string;
}): void {
  const s = store();
  const rec = s.attempts.get(reservation.attemptId);
  if (!rec) return;
  if (rec.state === "COMMITTED" || rec.state === "UNCERTAIN") return;
  if (rec.state === "RELEASED") return;
  rec.state = "UNCERTAIN";
  if (rec.kind !== "http.input_tokens_count") {
    settleCognitiveEmission(reservation.attemptId, "uncertain");
  }
  const campaign = s.campaign;
  if (campaign && rec.campaignId === campaign.campaignId) {
    // Unknown consumption ≠ free — keep reservation, count as observed emission.
    // A3 UNKNOWN/PARTIAL must not zero counters.
    if (rec.kind === "http.input_tokens_count") {
      campaign.inputTokenCountAttemptsCommitted += 1;
    } else {
      campaign.httpAttemptsCommitted += 1;
      const fam = familyFromEmissionKind(rec.kind);
      const famBudget = campaign.familyHttp?.[fam];
      if (famBudget) famBudget.committed += 1;
    }
    persistCampaignEnvelope(campaign);
  }
  s.httpEmissionsObserved += 1;
}

export function getHttpAttempt(attemptId: string): HttpAttemptRecord | null {
  return getFrontierAlsStore()?.attempts.get(attemptId) ?? null;
}

export function getEmissionsObservedForTests(): number {
  return getFrontierAlsStore()?.httpEmissionsObserved ?? 0;
}

export function getSdkInvocationsObservedForTests(): number {
  return getFrontierAlsStore()?.sdkInvocationsObserved ?? 0;
}

export function getHttpBodiesObservedForTests(): FrontierStore["httpBodiesObserved"] {
  return getFrontierAlsStore()?.httpBodiesObserved.slice() ?? [];
}

export function __resetProviderEmissionFrontierForTests(): void {
  const s = getFrontierAlsStore();
  if (s) {
    s.campaign = null;
    s.attempts.clear();
    s.httpEmissionsObserved = 0;
    s.sdkInvocationsObserved = 0;
    s.httpBodiesObserved = [];
    s.effortHint = null;
    s.modelHint = null;
    s.captureHttpMeta = false;
    s.nativeInputCount = null;
    s.durableEmission = null;
    s.cognitiveGuard = null;
    s.accountingScopeId = null;
  }
  processCampaignRegistry.clear();
  // A test reset may delete only the isolated file it created.
  // The cwd envelope, protected or not, is left untouched.
  if (campaignStatePathIsIsolated()) {
    deleteLiveCampaignStateFile();
  }
  requiredCampaignLatch = null;
  installedClientKeyFp = null;
}

/**
 * Child invocation: own admission and provider continuity.
 * Campaign envelope, and only that shared object, stays common.
 * Attempt records stay on the child so a later parent correlation
 * does not bill the child call a second time.
 */
function invocationChildStore(
  parent: FrontierStore,
  branch: "same" | "child",
): FrontierStore {
  return {
    invocationId: branch === "child" ? nextInvocationId("child") : parent.invocationId,
    invocationRole: branch === "child" ? "child" : parent.invocationRole,
    campaign: parent.campaign,
    attempts: new Map(),
    httpEmissionsObserved: 0,
    sdkInvocationsObserved: 0,
    httpBodiesObserved: [],
    effortHint: null,
    modelHint: null,
    captureHttpMeta: parent.captureHttpMeta,
    nativeInputCount: null,
    responseUsageObserved: [],
    continuity: { studio: null, chain: null },
    durableEmission: parent.durableEmission,
    cognitiveGuard: parent.cognitiveGuard,
    accountingScopeId: branch === "child" ? null : parent.accountingScopeId,
    lastGenerationFailure: parent.lastGenerationFailure,
  };
}

function mergeInvocationChild(parent: FrontierStore, child: FrontierStore): void {
  parent.httpEmissionsObserved += child.httpEmissionsObserved;
  parent.sdkInvocationsObserved += child.sdkInvocationsObserved;
  if (!parent.campaign && child.campaign) parent.campaign = child.campaign;
  parent.httpBodiesObserved.push(...child.httpBodiesObserved);
  parent.responseUsageObserved.push(...child.responseUsageObserved);
  // Child attempts stay identifiable. Correlation rows are not a second billable sum.
  for (const [attemptId, record] of child.attempts) {
    if (!parent.attempts.has(attemptId)) parent.attempts.set(attemptId, record);
  }
}

/** Root store, or a child scope when an invocation is already active. */
export function runWithProviderEmissionStore<T>(fn: () => T): T {
  return runInInvocationScope(fn, "same");
}

export async function runWithProviderEmissionStoreAsync<T>(
  fn: () => Promise<T>,
): Promise<T> {
  return runInInvocationScopeAsync(fn, "same");
}

/**
 * Second cognitive branch. Ordinary SDK nesting stays on the same branch
 * and does not receive the restitution reserve.
 */
export function runWithCognitiveBranch<T>(fn: () => T): T {
  return runInInvocationScope(fn, "child");
}

export async function runWithCognitiveBranchAsync<T>(fn: () => Promise<T>): Promise<T> {
  return runInInvocationScopeAsync(fn, "child");
}

function runInInvocationScope<T>(fn: () => T, branch: "same" | "child"): T {
  const parent = als.getStore();
  if (!parent) return als.run(emptyStore(), fn);
  const child = invocationChildStore(parent, branch);
  if (branch === "child" && parent.cognitiveGuard) parent.cognitiveGuard.openChildScopes += 1;
  try {
    return als.run(child, fn);
  } finally {
    if (branch === "child" && parent.cognitiveGuard) {
      parent.cognitiveGuard.openChildScopes = Math.max(0, parent.cognitiveGuard.openChildScopes - 1);
    }
    mergeInvocationChild(parent, child);
  }
}

async function runInInvocationScopeAsync<T>(
  fn: () => Promise<T>,
  branch: "same" | "child",
): Promise<T> {
  const parent = als.getStore();
  if (!parent) return als.run(emptyStore(), fn);
  const child = invocationChildStore(parent, branch);
  if (branch === "child" && parent.cognitiveGuard) parent.cognitiveGuard.openChildScopes += 1;
  try {
    return await als.run(child, fn);
  } finally {
    if (branch === "child" && parent.cognitiveGuard) {
      parent.cognitiveGuard.openChildScopes = Math.max(0, parent.cognitiveGuard.openChildScopes - 1);
    }
    mergeInvocationChild(parent, child);
  }
}

export function bindDurableEmissionContext(input: {
  pilotId: string;
  workId: string;
  ownerToken: string;
} | null): void {
  const current = als.getStore();
  if (!current) return;
  current.durableEmission = input;
}

export function requireCampaignContextOrThrow(): void {
  const c = store().campaign;
  if (!c || c.required) {
    if (!c) {
      throw new ProviderEmissionRefusedError(
        "CAMPAIGN_REQUIRED_MISSING",
        "HTTP emission requires an active campaign envelope",
      );
    }
  }
}

export class ProviderEmissionRefusedError extends Error {
  readonly reasonCode: string;
  constructor(reasonCode: string, message: string) {
    super(`${reasonCode}: ${message}`);
    this.name = "ProviderEmissionRefusedError";
    this.reasonCode = reasonCode;
  }
}

function safeHost(url: string): string {
  try {
    return new URL(url).host;
  } catch {
    return "invalid-url";
  }
}

function isOpenAiApiUrl(url: string): boolean {
  try {
    const u = new URL(url);
    const host = u.hostname.toLowerCase();
    // Exact destinations only — no approximate hostname matching.
    return (
      host === "api.openai.com" ||
      host === "api.openai.azure.com" ||
      /^[a-z0-9-]+\.openai\.azure\.com$/.test(host)
    );
  } catch {
    return false;
  }
}

/**
 * Custom fetch that intercepts OpenAI HTTP emissions for campaign control.
 * Substitutable in tests by wrapping a fake transport.
 *
 * Distinguishes:
 * - POST …/responses/input_tokens → count attempt (not generation)
 * - POST …/responses → generation (may native-count first when campaign requires it)
 */
export function createFrontierAwareFetch(
  baseFetch: typeof fetch = globalThis.fetch.bind(globalThis),
  opts?: {
    /** When true, refuse OpenAI HTTP if no ALS campaign is active. */
    requireCampaign?: boolean;
  },
): typeof fetch {
  const requireCampaignOpt = opts?.requireCampaign === true;

  const frontierFetch = (async (
    input: RequestInfo | URL,
    init?: RequestInit,
  ): Promise<Response> => {
    const url =
      typeof input === "string"
        ? input
        : input instanceof URL
          ? input.toString()
          : input.url;
    if (!isOpenAiApiUrl(url)) {
      return baseFetch(input, init);
    }

    const alsStore = als.getStore();
    if (!alsStore) {
      throw new ProviderEmissionRefusedError(
        "ALS_CONTEXT_REQUIRED",
        "OpenAI HTTP refused — no frontier ALS context (wrap LIVE paths)",
      );
    }
    // Lost required campaign must never degrade to unlimited operational.
    if (requiredCampaignLatch?.active && !alsStore.campaign) {
      throw new ProviderEmissionRefusedError(
        "CAMPAIGN_REQUIRED_MISSING",
        `required campaign ${requiredCampaignLatch.campaignId} latch active but ALS campaign absent`,
      );
    }
    if (
      (requireCampaignOpt || requiredCampaignLatch?.active) &&
      !alsStore.campaign
    ) {
      throw new ProviderEmissionRefusedError(
        "CAMPAIGN_REQUIRED_MISSING",
        "OpenAI HTTP refused — campaign envelope required",
      );
    }

    const method = (init?.method ?? "POST").toUpperCase();
    let body = init?.body ?? null;
    let bodyJson = parseJsonBody(body);
    const campaign = alsStore.campaign;

    // —— Native input_tokens count path (no recursion into Responses generation) ——
    if (isResponsesInputTokensCountUrl(url)) {
      const countPayload = buildInputTokenCountPayload(bodyJson) ?? bodyJson;
      const fingerprint = inputCountPayloadFingerprint(countPayload);
      body = countPayload ? JSON.stringify(countPayload) : body;
      bodyJson = countPayload;
      if (init?.signal?.aborted) {
        throw new ProviderEmissionRefusedError(
          "CANCELLED",
          "cancelled before the input count is admitted",
        );
      }
      const reservation = reserveHttpEmission({
        kind: "http.input_tokens_count",
        url,
        method,
        body,
        effort: alsStore.effortHint,
        skipModelAdmission: true,
      });
      if (!reservation.ok) {
        throw new ProviderEmissionRefusedError(
          reservation.reasonCode,
          reservation.reason,
        );
      }
      if (alsStore.captureHttpMeta) {
        alsStore.httpBodiesObserved.push({
          attemptId: reservation.attemptId,
          url,
          method,
          model: modelFromBody(bodyJson),
          effort: effortFromBody(bodyJson),
          maxOutputTokens: null,
          maxToolCalls: null,
          kind: "http.input_tokens_count",
        });
      }
      const nextInit =
        body === init?.body || init == null ? init : { ...init, body };
      try {
        const res = await baseFetch(input, nextInit);
        let parsed: { input_tokens?: unknown; object?: unknown } | null = null;
        try {
          parsed = (await res.clone().json()) as {
            input_tokens?: unknown;
            object?: unknown;
          };
        } catch {
          parsed = null;
        }
        const tokens = Number(parsed?.input_tokens ?? NaN);
        if (
          res.ok &&
          fingerprint &&
          Number.isFinite(tokens) &&
          tokens > 0 &&
          parsed?.object === "response.input_tokens"
        ) {
          alsStore.nativeInputCount = {
            fingerprint,
            inputTokens: Math.floor(tokens),
            countedAtMs: Date.now(),
          };
        } else if (!res.ok || !Number.isFinite(tokens) || tokens <= 0) {
          // Malformed / failed count — clear stale native binding for this fingerprint.
          if (alsStore.nativeInputCount?.fingerprint === fingerprint) {
            alsStore.nativeInputCount = null;
          }
        }
        commitProviderEmission({
          attemptId: reservation.attemptId,
          reservedSlots: reservation.reservedSlots,
        });
        return res;
      } catch (e) {
        markProviderEmissionUncertain({ attemptId: reservation.attemptId });
        throw e;
      }
    }

    // —— Responses generation path ——
    // Inject max_tool_calls for hosted web campaigns before counting / reserve.
    if (bodyJson && campaign) {
      bodyJson = injectMaxToolCallsForHostedCampaign(bodyJson, campaign, 1);
      body = JSON.stringify(bodyJson);
    }

    // When a strict campaign requires a native input bound, count first via the
    // same frontier (count URL path above) — never via an unbounded side channel.
    if (
      campaign?.requireNativeInputBound &&
      (campaign.maxInputTokens != null ||
        campaign.maxInputTokensPerRequest != null) &&
      isResponsesCreateUrl(url) &&
      method === "POST" &&
      classifyOpenAiHttpFamily(url) === "responses"
    ) {
      const fingerprint = inputCountPayloadFingerprint(bodyJson);
      const haveNative =
        fingerprint &&
        alsStore.nativeInputCount?.fingerprint === fingerprint &&
        alsStore.nativeInputCount.inputTokens > 0;
      const bodyNative = Number(
        (bodyJson as { sfia_native_input_tokens?: unknown } | null)
          ?.sfia_native_input_tokens ?? 0,
      );
      if (!haveNative && !(Number.isFinite(bodyNative) && bodyNative > 0)) {
        const countPayload = buildInputTokenCountPayload(bodyJson);
        if (!countPayload) {
          throw new ProviderEmissionRefusedError(
            "INPUT_UNBOUNDED",
            "INPUT_UNBOUNDED — cannot build input_tokens count payload from Responses body",
          );
        }
        const countUrl = deriveInputTokensCountUrl(url);
        const countRes = await frontierFetch(countUrl, {
          method: "POST",
          headers: init?.headers,
          body: JSON.stringify(countPayload),
          signal: init?.signal,
        });
        if (!countRes.ok) {
          throw new ProviderEmissionRefusedError(
            "INPUT_UNBOUNDED",
            `INPUT_UNBOUNDED — native input_tokens count HTTP ${countRes.status}`,
          );
        }
        if (
          !alsStore.nativeInputCount ||
          alsStore.nativeInputCount.fingerprint !== fingerprint
        ) {
          throw new ProviderEmissionRefusedError(
            "INPUT_UNBOUNDED",
            "INPUT_UNBOUNDED — native input_tokens count missing or fingerprint mismatch after count",
          );
        }
      }
    }

    const httpFamily = classifyOpenAiHttpFamily(url);
    const emissionKind = emissionKindForHttpFamily(httpFamily);

    // Inject opposable max_output_tokens onto Responses payloads only — Decisions /
    // embeddings / files / vector_stores reject unknown max_output_tokens.
    // Safe after count: max_output_tokens is not part of InputTokenCountParams.
    // Non-Responses families still reserve via campaign.maxOutputTokensPerRequest.
    if (
      httpFamily === "responses" &&
      campaign?.maxOutputTokensPerRequest != null &&
      bodyJson &&
      demonstrableOutputTokenBound(bodyJson) == null
    ) {
      bodyJson = {
        ...bodyJson,
        max_output_tokens: campaign.maxOutputTokensPerRequest,
      };
      body = JSON.stringify(bodyJson);
    }

    // Nominal cognitive guard: count the payload that will be sent, then cap
    // output by the residual envelope. A qualification campaign is not required.
    const cognitiveGuard = alsStore.cognitiveGuard;
    if (
      cognitiveGuard &&
      emissionKind === "http.responses" &&
      isResponsesCreateUrl(url) &&
      method === "POST" &&
      bodyJson
    ) {
      const {
        sfia_estimated_input_tokens: _estCount,
        sfia_native_input_tokens: _natCount,
        sfia_input_count_fingerprint: _fpCount,
        ...countable
      } = bodyJson;
      const continuityMode = resolveProviderContinuityMode();
      const continuityPlan = planProviderContinuity({
        mode: continuityMode,
        studio: alsStore.continuity.studio ?? {
          workId: "",
          acquisFingerprint: null,
          sourceVersions: [],
          checkpointId: null,
          budgets: {
            tokensConsumed: 0,
            tokensBudget: null,
            restitutionsRemaining: null,
          },
          rightsOk: false,
        },
        chain: alsStore.continuity.chain,
        lane: (process.env.STUDIO_LANE ?? "UNKNOWN").trim().toUpperCase(),
      });
      const countableWire = applyContinuityToResponsesBody(countable, continuityPlan);
      const countFingerprint = inputCountPayloadFingerprint(countableWire);
      const alreadyCounted =
        countFingerprint != null &&
        alsStore.nativeInputCount?.fingerprint === countFingerprint &&
        alsStore.nativeInputCount.inputTokens > 0;
      if (!alreadyCounted && nativeInputTokenBound(bodyJson) == null) {
        const countPayload = buildInputTokenCountPayload(countableWire);
        if (!countPayload || !countFingerprint) {
          throw new ProviderEmissionRefusedError(
            "INPUT_UNBOUNDED",
            "INPUT_UNBOUNDED — cannot count the payload that would be sent",
          );
        }
        const countUrl = deriveInputTokensCountUrl(url);
        const countRes = await frontierFetch(countUrl, {
          method: "POST",
          headers: init?.headers,
          body: JSON.stringify(countPayload),
          signal: init?.signal,
        });
        if (
          !countRes.ok ||
          alsStore.nativeInputCount?.fingerprint !== countFingerprint ||
          alsStore.nativeInputCount.inputTokens <= 0
        ) {
          throw new ProviderEmissionRefusedError(
            "INPUT_UNBOUNDED",
            "INPUT_UNBOUNDED — native input count missing for the nominal emission",
          );
        }
      }
      const counted = alsStore.nativeInputCount;
      if (
        nativeInputTokenBound(bodyJson) == null &&
        counted &&
        countFingerprint &&
        counted.fingerprint === countFingerprint
      ) {
        bodyJson = {
          ...bodyJson,
          sfia_native_input_tokens: counted.inputTokens,
          sfia_input_count_fingerprint: countFingerprint,
        };
      }
      const decided = effectiveResponsesOutputBound({
        modelId: typeof bodyJson.model === "string" ? bodyJson.model : null,
        nativeInput: nativeInputTokenBound(bodyJson),
        explicitOutput: demonstrableOutputTokenBound(bodyJson),
        guard: cognitiveGuard,
        invocationRole: alsStore.invocationRole,
      });
      if (!decided.ok) {
        throw new ProviderEmissionRefusedError(
          "CAMPAIGN_ENVELOPE_EXHAUSTED",
          decided.reason,
        );
      }
      if (demonstrableOutputTokenBound(bodyJson) !== decided.tokens) {
        bodyJson = { ...bodyJson, max_output_tokens: decided.tokens };
      }
      body = JSON.stringify(bodyJson);
    }

    // Reserve against the Studio body (hints intact). Strip only for the wire.
    const reserveBody = body;
    const reserveBodyJson = bodyJson;

    let wireBodyJson = bodyJson;
    let wireBody = body;
    if (bodyJson) {
      const {
        sfia_estimated_input_tokens: _est,
        sfia_native_input_tokens: _nat,
        sfia_input_count_fingerprint: _fp,
        ...stripped
      } = bodyJson as Record<string, unknown> & {
        sfia_estimated_input_tokens?: unknown;
        sfia_native_input_tokens?: unknown;
        sfia_input_count_fingerprint?: unknown;
      };
      if (httpFamily === "responses") {
        // Continuity: attach previous_response_id only when mode=native and plan allows.
        // Default OFF — D3 remains SoT; prior tokens remain billable when attached.
        const continuityMode = resolveProviderContinuityMode();
        const plan = planProviderContinuity({
          mode: continuityMode,
          studio: alsStore.continuity.studio ?? {
            workId: "",
            acquisFingerprint: null,
            sourceVersions: [],
            checkpointId: null,
            budgets: {
              tokensConsumed: 0,
              tokensBudget: null,
              restitutionsRemaining: null,
            },
            rightsOk: false,
          },
          chain: alsStore.continuity.chain,
          lane: (process.env.STUDIO_LANE ?? "UNKNOWN").trim().toUpperCase(),
        });
        wireBodyJson = applyContinuityToResponsesBody(stripped, plan);
      } else {
        wireBodyJson = stripped;
      }
      wireBody = JSON.stringify(wireBodyJson);
    }

    const hostedSearchDelta =
      httpFamily === "responses"
        ? inferHostedSearchDeltaFromBody(reserveBodyJson, campaign)
        : 0;
    if (init?.signal?.aborted) {
      throw new ProviderEmissionRefusedError(
        "CANCELLED",
        "cancelled before the emission is admitted",
      );
    }
    const reservation = reserveHttpEmission({
      kind: emissionKind,
      url,
      method,
      body: reserveBody,
      effort: alsStore.effortHint,
      // Decisions/embeddings/VS/files are not Nora model×effort admissions.
      skipModelAdmission: httpFamily !== "responses",
      hostedSearchDelta,
    });
    if (!reservation.ok) {
      throw new ProviderEmissionRefusedError(
        reservation.reasonCode,
        reservation.reason,
      );
    }

    if (alsStore.captureHttpMeta) {
      alsStore.httpBodiesObserved.push({
        attemptId: reservation.attemptId,
        url,
        method,
        model: modelFromBody(wireBodyJson),
        effort: effortFromBody(wireBodyJson),
        maxOutputTokens: demonstrableOutputTokenBound(wireBodyJson),
        maxToolCalls: Number(wireBodyJson?.max_tool_calls ?? 0) || null,
        kind: emissionKind,
      });
    }

    const nextInit =
      wireBody === init?.body || init == null
        ? init
        : { ...init, body: wireBody };
    if (init?.signal?.aborted) {
      releaseProviderEmission({
        attemptId: reservation.attemptId,
        reservedSlots: reservation.reservedSlots,
        contacted: false,
      });
      throw new ProviderEmissionRefusedError(
        "CANCELLED",
        "cancelled after reservation and before contact",
      );
    }
    const durable = alsStore.durableEmission;
    if (durable) {
      const { reserveDurableEmissionHold, settleDurableEmissionHold } = await import(
        "./cognitive-work"
      );
      let wrote = false;
      try {
        wrote = await reserveDurableEmissionHold({
          pilotId: durable.pilotId,
          workId: durable.workId,
          ownerToken: durable.ownerToken,
          hold: {
            emissionId: reservation.attemptId,
            branchId: alsStore.invocationId,
            ...(alsStore.accountingScopeId
              ? { accountingScopeId: alsStore.accountingScopeId }
              : {}),
            phase: "RESERVED",
            reservedInput: reservation.reservedInputTokens,
            reservedOutput: reservation.reservedOutputTokens,
            measuredInput: null,
            measuredOutput: null,
          },
        });
      } catch {
        wrote = false;
      }
      const { durableEmissionAuthorityAllowsContact } = await import("./cognitive-work");
      const authorityAllows = wrote
        ? await durableEmissionAuthorityAllowsContact({
            pilotId: durable.pilotId,
            workId: durable.workId,
            ownerToken: durable.ownerToken,
          })
        : false;
      if (!wrote || !authorityAllows || init?.signal?.aborted) {
        if (wrote) {
          await settleDurableEmissionHold({
            pilotId: durable.pilotId,
            workId: durable.workId,
            ownerToken: durable.ownerToken,
            emissionId: reservation.attemptId,
            phase: "RELEASED",
          });
        }
        releaseProviderEmission({
          attemptId: reservation.attemptId,
          reservedSlots: reservation.reservedSlots,
          contacted: false,
        });
        throw new ProviderEmissionRefusedError(
          wrote && authorityAllows ? "CANCELLED" : "CAMPAIGN_ENVELOPE_EXHAUSTED",
          !wrote
            ? "durable reservation was not confirmed"
            : !authorityAllows
              ? "authority was no longer valid before contact"
              : "cancelled while the durable reservation was being confirmed",
        );
      }
    }
    try {
      const res = await baseFetch(input, nextInit);
      // A-posteriori tool_usage.web_search.num_requests when present.
      // max_tool_calls remains the a-priori built-in call bound — never a billable guarantee.
      let measuredHostedDelta = 0;
      let hostedStatus: "MEASURED" | "UNKNOWN" | "RESERVED_ONLY" =
        hostedSearchDelta > 0 ? "RESERVED_ONLY" : "UNKNOWN";
      let hostedLimits: string[] = [];
      let responseId: string | null = null;
      let measuredInputTokens: number | null = null;
      let measuredOutputTokens: number | null = null;
      if (res.ok && isResponsesCreateUrl(url)) {
        const ct = (res.headers.get("content-type") ?? "").toLowerCase();
        const isEventStream =
          ct.includes("text/event-stream") || ct.includes("application/x-ndjson");
        if (isEventStream) {
          // Do not consume an unbounded SSE body for observability.
          hostedLimits = ["STREAM_USAGE_UNKNOWN"];
          hostedStatus = "UNKNOWN";
          if (campaign) {
            campaign.hostedSearchMeasureStatus = mergeHostedSearchMeasureStatus(
              campaign.hostedSearchMeasureStatus,
              "UNKNOWN",
            );
            campaign.hostedSearchMeasureLimits = [
              ...new Set([
                ...campaign.hostedSearchMeasureLimits,
                "STREAM_USAGE_UNKNOWN",
              ]),
            ];
          }
        } else {
          try {
            const parsed = (await res.clone().json()) as unknown;
            const native = extractResponseNativeUsage(parsed);
            responseId = native.responseId;
            measuredInputTokens = native.inputTokens;
            measuredOutputTokens = native.outputTokens;
            rememberResponseUsage(reservation.attemptId, native);
            const reconciled = reconcileHostedSearchUsage({
              reservedMaxToolCalls: hostedSearchDelta,
              observed: native.hostedWebSearch,
              alreadyCommitted: campaign?.hostedSearchesCommitted ?? 0,
              maxHostedSearches: campaign?.maxHostedSearches ?? null,
            });
            measuredHostedDelta = reconciled.commitDelta;
            hostedStatus = reconciled.status;
            hostedLimits = reconciled.limits;
            if (campaign) {
              // Aggregate status must not promote UNKNOWN→MEASURED when prior
              // attempts remain unknown. Mixed history ⇒ PARTIAL.
              campaign.hostedSearchMeasureStatus = mergeHostedSearchMeasureStatus(
                campaign.hostedSearchMeasureStatus,
                reconciled.status === "MEASURED" ? "MEASURED" : "UNKNOWN",
              );
              campaign.hostedSearchMeasureLimits = [
                ...new Set([
                  ...campaign.hostedSearchMeasureLimits,
                  ...reconciled.limits,
                ]),
              ];
              if (
                reconciled.status === "MEASURED" &&
                reconciled.measured != null
              ) {
                campaign.hostedSearchesMeasured =
                  (campaign.hostedSearchesMeasured ?? 0) + reconciled.measured;
              }
              if (reconciled.suspend) {
                campaign.suspended = true;
                campaign.suspendReason =
                  reconciled.suspendReason ??
                  "CAMPAIGN_HOSTED_SEARCHES_EXHAUSTED";
              }
            }
          } catch {
            hostedLimits = ["RESPONSE_BODY_PARSE_FAILED"];
            hostedStatus = "UNKNOWN";
            if (campaign) {
              campaign.hostedSearchMeasureStatus = mergeHostedSearchMeasureStatus(
                campaign.hostedSearchMeasureStatus,
                "UNKNOWN",
              );
              campaign.hostedSearchMeasureLimits = [
                ...new Set([
                  ...campaign.hostedSearchMeasureLimits,
                  "RESPONSE_BODY_PARSE_FAILED",
                ]),
              ];
            }
          }
        }
      } else if (res.ok) {
        // Non-Responses families (embeddings/decisions/files/VS): parse usage when present.
        try {
          const parsed = (await res.clone().json()) as unknown;
          const native = extractResponseNativeUsage(parsed);
          rememberResponseUsage(reservation.attemptId, native);
          if (native.inputTokens != null) measuredInputTokens = native.inputTokens;
          if (native.outputTokens != null) measuredOutputTokens = native.outputTokens;
          // Embeddings often expose usage.total_tokens only.
          if (
            measuredInputTokens == null &&
            typeof (parsed as { usage?: { total_tokens?: number } })?.usage
              ?.total_tokens === "number"
          ) {
            measuredInputTokens = Math.max(
              0,
              Math.floor(
                (parsed as { usage: { total_tokens: number } }).usage
                  .total_tokens,
              ),
            );
            measuredOutputTokens = 0;
          }
        } catch {
          /* measured stays null → commit falls back to reserved */
        }
      }
      // Envelope pressure: max_tool_calls bound is consumed even when billable
      // num_requests is UNKNOWN — never claim ASSUMED_1 as a billable guarantee.
      // FinOps billable figure lives in hostedSearchesMeasured when MEASURED.
      const envelopeHostedDelta =
        hostedStatus === "MEASURED"
          ? measuredHostedDelta
          : hostedSearchDelta > 0
            ? hostedSearchDelta
            : 0;
      alsStore.lastGenerationFailure = res.ok
        ? null
        : { interrupted: false, httpStatus: res.status };
      commitProviderEmission({
        attemptId: reservation.attemptId,
        reservedSlots: reservation.reservedSlots,
        reservedInputTokens: reservation.reservedInputTokens,
        reservedOutputTokens: reservation.reservedOutputTokens,
        measuredInputTokens,
        measuredOutputTokens,
        hostedSearchDelta: envelopeHostedDelta,
        httpError: !res.ok,
      });
      if (durable) {
        const { settleDurableEmissionHold } = await import("./cognitive-work");
        const settled = await settleDurableEmissionHold({
          pilotId: durable.pilotId,
          workId: durable.workId,
          ownerToken: durable.ownerToken,
          emissionId: reservation.attemptId,
          phase: "SETTLED",
          measuredInput: measuredInputTokens,
          measuredOutput: measuredOutputTokens,
        });
        if (!settled && alsStore.cognitiveGuard) {
          // The provider measurement stays known. The durable hold stays engaged.
          // Do not mark the committed attempt unknown, and do not contact again.
          alsStore.cognitiveGuard.partialUnreconciled = true;
        }
      }
      if (alsStore.captureHttpMeta || alsStore.responseUsageObserved) {
        alsStore.responseUsageObserved.push({
          attemptId: reservation.attemptId,
          responseId,
          hostedNumRequests:
            hostedStatus === "MEASURED" ? measuredHostedDelta : null,
          hostedStatus,
          limits: hostedLimits,
        });
      }
      return res;
    } catch (e) {
      const message = e instanceof Error ? `${e.name} ${e.message}` : String(e);
      alsStore.lastGenerationFailure = {
        interrupted: /abort|timeout|timed\s*out|AbortError/i.test(message),
        httpStatus: null,
      };
      markProviderEmissionUncertain({ attemptId: reservation.attemptId });
      if (durable) {
        const { settleDurableEmissionHold } = await import("./cognitive-work");
        await settleDurableEmissionHold({
          pilotId: durable.pilotId,
          workId: durable.workId,
          ownerToken: durable.ownerToken,
          emissionId: reservation.attemptId,
          phase: "UNCERTAIN",
        });
      }
      throw e;
    }
  }) as typeof fetch;

  return frontierFetch;
}

/**
 * Install Agents SDK OpenAI client whose fetch is frontier-aware.
 * Reinstall when key fingerprint changes or forceReinstall is set (tests).
 */
/**
 * Inject demonstrable sfia_estimated_input_tokens for Decisions/Embeddings
 * when the SDK body omits it (required under campaign envelopes).
 */
export function withFrontierInputEstimateInjection(
  gatedFetch: typeof fetch,
): typeof fetch {
  return (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    let nextInit = init;
    if (
      (url.includes("/v1/decisions") || url.includes("/v1/embeddings")) &&
      typeof init?.body === "string"
    ) {
      try {
        const body = JSON.parse(init.body) as Record<string, unknown>;
        if (body.sfia_estimated_input_tokens == null) {
          body.sfia_estimated_input_tokens = Math.min(
            8000,
            Math.max(32, Math.ceil(init.body.length / 4)),
          );
          nextInit = { ...init, body: JSON.stringify(body) };
        }
      } catch {
        /* leave body unchanged */
      }
    }
    return gatedFetch(input, nextInit);
  }) as typeof fetch;
}

/**
 * Construct an OpenAI SDK client whose transport is always Frontier-aware.
 * Prefer this over `new OpenAI({ apiKey })` for Decisions / Embeddings / Vision.
 */
export async function createFrontierBoundOpenAIClient(input?: {
  requireCampaign?: boolean;
  maxRetries?: number;
  fetch?: typeof fetch;
}): Promise<InstanceType<typeof import("openai").default> | null> {
  const key = process.env.OPENAI_API_KEY?.trim() ?? "";
  if (!key) return null;
  const OpenAI = (await import("openai")).default;
  const als = getActiveCampaignEnvelope();
  const requireCampaign =
    input?.requireCampaign === true || Boolean(als?.required) || als != null;
  const baseFetch = input?.fetch ?? globalThis.fetch.bind(globalThis);
  const gated = createFrontierAwareFetch(baseFetch, { requireCampaign });
  return new OpenAI({
    apiKey: key,
    fetch: withFrontierInputEstimateInjection(gated),
    maxRetries: input?.maxRetries ?? 0,
  });
}

export async function ensureFrontierOpenAIClientInstalled(input?: {
  requireCampaign?: boolean;
  maxRetries?: number;
  forceReinstall?: boolean;
  /** Substituted transport for deterministic SDK tests — never for production LIVE. */
  fetch?: typeof fetch;
}): Promise<{ keyFingerprint: string | null }> {
  const key = process.env.OPENAI_API_KEY?.trim() ?? "";
  const fp = key
    ? createHash("sha256").update(key, "utf8").digest("hex").slice(0, 16)
    : null;
  if (
    clientInstallPromise &&
    !input?.forceReinstall &&
    fp &&
    installedClientKeyFp === fp &&
    !input?.fetch
  ) {
    await clientInstallPromise;
    return { keyFingerprint: installedClientKeyFp };
  }
  noteSubstitutedProviderTransport(Boolean(input?.fetch));
  clientInstallPromise = (async () => {
    const [{ setDefaultOpenAIClient }, OpenAIMod] = await Promise.all([
      import("@openai/agents"),
      import("openai"),
    ]);
    const OpenAI = OpenAIMod.default;
    if (!key) {
      installedClientKeyFp = null;
      return;
    }
    const baseFetch =
      input?.fetch ?? globalThis.fetch.bind(globalThis);
    const client = new OpenAI({
      apiKey: key,
      fetch: createFrontierAwareFetch(baseFetch, {
        requireCampaign: input?.requireCampaign === true,
      }),
      maxRetries: input?.maxRetries ?? 2,
    });
    setDefaultOpenAIClient(client as never);
    installedClientKeyFp = fp;
  })();
  try {
    await clientInstallPromise;
    return { keyFingerprint: installedClientKeyFp };
  } catch (e) {
    clientInstallPromise = null;
    installedClientKeyFp = null;
    throw e;
  }
}

export function getInstalledFrontierClientKeyFp(): string | null {
  return installedClientKeyFp;
}

/** Test helper — reset install latch. */
export function __resetFrontierOpenAIClientInstallForTests(): void {
  clientInstallPromise = null;
  installedClientKeyFp = null;
  noteSubstitutedProviderTransport(false);
}

export function canonicalPayloadFingerprint(fields: Record<string, string>): string {
  const keys = Object.keys(fields).sort();
  const blob = keys.map((k) => `${k}=${fields[k]}`).join("\n");
  return createHash("sha256").update(blob, "utf8").digest("hex").slice(0, 32);
}
