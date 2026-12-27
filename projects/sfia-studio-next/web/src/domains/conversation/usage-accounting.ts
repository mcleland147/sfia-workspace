import { AsyncLocalStorage } from "node:async_hooks";
import { createHash, randomUUID } from "node:crypto";
import { and, eq, inArray, isNull, sql } from "drizzle-orm";
import { db } from "@/db/client";
import { cognitiveWorks, providerUsageObservations } from "@/db/schema";
import type { CognitiveModelId } from "./cognitive-resources/resource-catalog";
import {
  LONG_CONTEXT_INPUT_THRESHOLD_TOKENS,
  TARIFF_CATALOG_VERSION,
  effectiveTariffRates,
  getTariffEntry,
} from "./cognitive-resources/tariff-catalog";
import {
  accountingScopeFromInvocation,
  parseObservationContext,
  type AccountingRole,
  type ObservationContextV1,
} from "./observation-context";
import {
  getFrontierAlsStore,
  getHttpAttemptsSnapshot,
  observeEmissions,
  observeOwnAttempts,
  type HttpAttemptSnapshot,
} from "./provider-emission-frontier";
import {
  extractProviderUsageFromRunResult,
  type ProviderRequestUsageEntry,
  type ProviderUsageSnapshot,
} from "./provider-usage";
import { attestedModelForUsageObservation } from "./provider-reported-model";

function httpAttemptLimitMarker(attemptId: string): string {
  return `HTTP_ATTEMPT:${attemptId}`;
}

type UsageWriter = typeof db;
const usageWriter = new AsyncLocalStorage<UsageWriter>();

function activeDb(): UsageWriter {
  return usageWriter.getStore() ?? db;
}

/** One scope, one additive representation. The lock dies with the transaction. */
export async function withAccountingTransaction<T>(
  scopeId: string | null | undefined,
  fn: () => Promise<T>,
): Promise<T> {
  if (!scopeId?.trim() || usageWriter.getStore()) return fn();
  if (typeof db.transaction !== "function") return usageWriter.run(db, fn);
  return db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${scopeId}))`);
    return usageWriter.run(tx as unknown as UsageWriter, fn);
  });
}

export type CostCoverage = "KNOWN" | "PARTIAL" | "UNKNOWN";

export type ProviderUsageObservationStatus =
  | "initiated"
  | "succeeded"
  | "failed"
  | "interrupted"
  | "uncertain";

export type ProviderUsageGranularity = "REQUEST" | "GENERATION_AGGREGATE" | "SERVICE_SESSION";

export type ProviderUsageObservationInput = {
  lane?: string | null;
  scopeId?: string | null;
  ownerPilotId?: string | null;
  projectId?: string | null;
  preparationId?: string | null;
  conversationId?: string | null;
  turnId?: string | null;
  cognitiveWorkId?: string | null;
  segmentIndex?: number | null;
  generationId?: string | null;
  operation?: string | null;
  attemptId?: string | null;
  modelRequested?: string | null;
  modelApplied?: string | null;
  effortRequested?: string | null;
  effortApplied?: string | null;
  inputTokens?: number | null;
  cachedInputTokens?: number | null;
  outputTokens?: number | null;
  reasoningTokens?: number | null;
  totalTokens?: number | null;
  providerRequests?: number | null;
  durationMs?: number | null;
  tariffVersion?: string;
  estimatedCostUsd?: number | null;
  costCoverage?: CostCoverage;
  status: ProviderUsageObservationStatus;
  granularity: ProviderUsageGranularity;
  providerResponseId?: string | null;
  idempotencyKey: string;
  errorCategory?: string | null;
  limits?: string[];
  accountingScopeId?: string | null;
  accountingRole?: AccountingRole | null;
  observedAt?: Date | null;
  observationContext?: ObservationContextV1 | null;
  /** Historical v2 keys for the same emission. A hit skips a second insert. */
  legacyIdempotencyKeys?: string[];
};

export type CostEstimate = {
  estimatedCostUsd: number | null;
  costCoverage: CostCoverage;
  tariffVersion: string;
  limits: string[];
};

export type IdempotencyKeyInput = {
  granularity: ProviderUsageGranularity;
  lane?: string | null;
  scopeId?: string | null;
  projectId?: string | null;
  preparationId?: string | null;
  cognitiveWorkId?: string | null;
  operation?: string | null;
  attemptId?: string | null;
  generationId?: string | null;
  segmentIndex?: number | null;
  providerResponseId?: string | null;
  /** Disambiguates multiple provider HTTP calls within one logical attempt. */
  callOrdinal?: number | null;
};

/** Stable dedupe key for durable FinOps rows — distinct from business command idempotency. */
export function buildIdempotencyKey(input: IdempotencyKeyInput): string {
  const canonical = [
    "finops-obs-v2",
    input.granularity,
    input.lane?.trim() ?? "",
    input.scopeId?.trim() ?? "",
    input.projectId?.trim() ?? "",
    input.preparationId?.trim() ?? "",
    input.cognitiveWorkId?.trim() ?? "",
    input.operation?.trim() ?? "",
    input.attemptId?.trim() ?? "",
    input.generationId?.trim() ?? "",
    input.segmentIndex != null ? String(input.segmentIndex) : "",
    input.providerResponseId?.trim() ?? "",
    input.callOrdinal != null ? String(input.callOrdinal) : "",
  ].join("\0");
  return createHash("sha256").update(canonical, "utf8").digest("hex");
}

/**
 * New scopes only. The key ignores late work attribution, segment, amount and status.
 * Historical rows keep finops-obs-v2.
 */
export function buildAccountingIdempotencyKey(input: {
  lane?: string | null;
  accountingScopeId: string;
  slot: string;
  providerResponseId?: string | null;
}): string {
  const canonical = [
    "finops-obs-v3",
    input.lane?.trim() ?? "",
    input.accountingScopeId.trim(),
    input.slot.trim(),
    input.providerResponseId?.trim() ?? "",
  ].join("\0");
  return createHash("sha256").update(canonical, "utf8").digest("hex");
}

/**
 * Parent correlation may see child attempts after merge.
 * Only the current invocation is in this accounting scope.
 * Attempts without a branch id stay visible for historical callers.
 */
export function selectAccountingAttempts(
  attempts: readonly HttpAttemptSnapshot[],
  invocationOrScope:
    | string
    | null
    | undefined
    | { invocationId?: string | null; accountingScopeId?: string | null },
): HttpAttemptSnapshot[] {
  if (invocationOrScope && typeof invocationOrScope === "object") {
    const scope = invocationOrScope.accountingScopeId?.trim() || "";
    const branch = invocationOrScope.invocationId?.trim() || "";
    return attempts.filter((attempt) => {
      const attemptScope = attempt.accountingScopeId?.trim() || "";
      if (scope) return attemptScope === scope;
      if (attemptScope) return false;
      if (!branch) return false;
      return !attempt.branchId || attempt.branchId === branch;
    });
  }
  const current = invocationOrScope?.trim() || "";
  if (!current) return [...attempts];
  return attempts.filter((attempt) => !attempt.branchId || attempt.branchId === current);
}

export function attemptsIncludeForeignBranch(
  attempts: readonly HttpAttemptSnapshot[],
  invocationId: string | null | undefined,
): boolean {
  const current = invocationId?.trim() || "";
  if (!current) return false;
  return attempts.some((attempt) => Boolean(attempt.branchId) && attempt.branchId !== current);
}

/**
 * A foreign accounting scope is its own emission. It does not, by itself,
 * mean the parent SDK aggregate includes those tokens.
 * An unscoped attempt on another branch can. That overlap stays unresolved.
 */
export function attemptsImplyUnresolvedOverlap(
  attempts: readonly HttpAttemptSnapshot[],
  input: { invocationId?: string | null; accountingScopeId?: string | null },
): boolean {
  const branch = input.invocationId?.trim() || "";
  return attempts.some((attempt) => {
    if (attempt.accountingScopeId?.trim()) return false;
    return Boolean(branch) && Boolean(attempt.branchId) && attempt.branchId !== branch;
  });
}

export const EXHAUSTIVE_REQUEST_COVERAGE = "EXHAUSTIVE_REQUEST_COVERAGE";

type ScopeSibling = {
  id: string;
  granularity: string | null;
  accountingRole: string | null;
  limitsJson: string[] | null;
  lane: string | null;
  inputTokens?: number | null;
  outputTokens?: number | null;
};

const INCOMPLETE_AGGREGATE_LIMITS = [
  "PROVIDER_USAGE_UNAVAILABLE",
  "TOKEN_AGGREGATES_INCOMPLETE",
  "PER_REQUEST_USAGE_INCOMPLETE",
  "AGGREGATE_USAGE_UNAVAILABLE",
  "PARTIAL_USAGE_COVERAGE",
  "REQUEST_USAGE_ENTRIES_DROPPED",
  "AGGREGATE_DIMENSION_CONTRADICTED",
];

/** Both sides measured, and no declared gap. Missing numbers are not coverage. */
function aggregateCoversScope(row: {
  limits?: readonly string[] | null;
  limitsJson?: readonly string[] | null;
  inputTokens?: number | null;
  outputTokens?: number | null;
}): boolean {
  const limits = row.limits ?? row.limitsJson ?? [];
  if (limits.some((item) => INCOMPLETE_AGGREGATE_LIMITS.includes(item))) return false;
  if (row.inputTokens == null || row.outputTokens == null) return false;
  return Number.isFinite(row.inputTokens) && Number.isFinite(row.outputTokens);
}

function isAdditiveContribution(row: {
  accountingRole?: string | null;
  limitsJson?: string[] | null;
}): boolean {
  return (
    row.accountingRole === "CONTRIBUTION" &&
    !row.limitsJson?.includes("HTTP_ATTEMPT_CORRELATION_ONLY") &&
    !row.limitsJson?.includes("GENERATION_DURATION_ONLY")
  );
}

/**
 * Pick the representation that is actually covered.
 * A partial request does not replace a reliable aggregate.
 * An exhaustive attested request set does. A reliable aggregate
 * replaces earlier partial requests. Nothing is demoted before insert.
 */
export function decideAccountingRepresentation(input: {
  granularity: string;
  limits: readonly string[];
  lane?: string | null;
  inputTokens?: number | null;
  outputTokens?: number | null;
  siblings: ScopeSibling[];
}): {
  role: "CONTRIBUTION" | "DETAIL";
  demoteIds: string[];
  detailReason: string | null;
  /** Supersede hides the old row's limits. retain-limits keeps an unresolved gap visible. */
  demoteMode: "supersede" | "retain-limits";
} {
  const limits = input.limits;
  const lane = input.lane?.trim() || "";
  const siblings = input.siblings.filter(
    (row) => !lane || !row.lane || row.lane === lane,
  );
  const additive = siblings.filter(isAdditiveContribution);
  const aggregates = additive.filter((row) => row.granularity === "GENERATION_AGGREGATE");
  const requests = additive.filter((row) => row.granularity === "REQUEST");
  const addingRequests =
    input.granularity === "REQUEST" && !limits.includes("HTTP_ATTEMPT_CORRELATION_ONLY");
  const addingAggregate =
    input.granularity === "GENERATION_AGGREGATE" &&
    !limits.includes("GENERATION_DURATION_ONLY");
  const exhaustive = limits.includes(EXHAUSTIVE_REQUEST_COVERAGE);
  const ambiguous = limits.includes("OVERLAP_UNRESOLVED");
  const keep = {
    role: "CONTRIBUTION" as const,
    demoteIds: [] as string[],
    detailReason: null,
    demoteMode: "supersede" as const,
  };

  if (addingAggregate && ambiguous) {
    return { role: "DETAIL", demoteIds: [], detailReason: "OVERLAP_UNRESOLVED", demoteMode: "supersede" };
  }
  if (addingAggregate && aggregates.length > 0) {
    return { role: "DETAIL", demoteIds: [], detailReason: "SUPERSEDED_REPRESENTATION", demoteMode: "supersede" };
  }
  if (
    addingAggregate &&
    requests.some((row) => row.limitsJson?.includes(EXHAUSTIVE_REQUEST_COVERAGE))
  ) {
    return { role: "DETAIL", demoteIds: [], detailReason: "SUPERSEDED_REPRESENTATION", demoteMode: "supersede" };
  }
  if (addingAggregate && requests.length > 0) {
    if (!aggregateCoversScope(input)) {
      return {
        role: "DETAIL",
        demoteIds: [],
        detailReason: "AGGREGATE_USAGE_UNAVAILABLE",
        demoteMode: "supersede",
      };
    }
    return {
      role: "CONTRIBUTION",
      demoteIds: requests.map((row) => row.id),
      detailReason: null,
      demoteMode: "supersede",
    };
  }
  if (addingRequests && exhaustive && aggregates.length > 0) {
    return {
      role: "CONTRIBUTION",
      demoteIds: aggregates.map((row) => row.id),
      detailReason: null,
      demoteMode: "supersede",
    };
  }
  if (addingRequests && aggregates.length > 0 && !exhaustive) {
    const covered = aggregates.filter((row) => aggregateCoversScope(row));
    if (covered.length === 0) {
      return {
        role: "CONTRIBUTION",
        demoteIds: aggregates.map((row) => row.id),
        detailReason: null,
        demoteMode: "retain-limits",
      };
    }
    return { role: "DETAIL", demoteIds: [], detailReason: "PARTIAL_NOT_REPLACEMENT", demoteMode: "supersede" };
  }
  return keep;
}

/**
 * A replay that learns the work or the segment must update the original row.
 * The historical key formula stays unchanged, so an already attributed row is not rewritten.
 */
async function reuseStableEmission(
  keyInput: IdempotencyKeyInput,
  patch: { cognitiveWorkId?: string | null; segmentIndex?: number | null },
): Promise<{ id: string } | null> {
  const attributedKey = buildIdempotencyKey(keyInput);
  const stableKey = buildIdempotencyKey({
    ...keyInput,
    cognitiveWorkId: null,
    segmentIndex: null,
  });
  const keys = attributedKey === stableKey ? [attributedKey] : [stableKey, attributedKey];
  const existing = (
    await activeDb()
      .select({
        id: providerUsageObservations.id,
        cognitiveWorkId: providerUsageObservations.cognitiveWorkId,
        segmentIndex: providerUsageObservations.segmentIndex,
      })
      .from(providerUsageObservations)
      .where(inArray(providerUsageObservations.idempotencyKey, keys))
      .limit(1)
  )[0];
  if (!existing) return null;
  const nextWork = existing.cognitiveWorkId ?? patch.cognitiveWorkId ?? null;
  const nextSegment = existing.segmentIndex ?? patch.segmentIndex ?? null;
  if (nextWork !== existing.cognitiveWorkId || nextSegment !== existing.segmentIndex) {
    await activeDb()
      .update(providerUsageObservations)
      .set({ cognitiveWorkId: nextWork, segmentIndex: nextSegment })
      .where(
        and(
          eq(providerUsageObservations.id, existing.id),
          isNull(providerUsageObservations.cognitiveWorkId),
        ),
      );
  }
  return { id: existing.id };
}

function uniqueLimits(limits: readonly string[]): string[] {
  return [...new Set(limits.map((item) => item.trim()).filter(Boolean))];
}

function isCognitiveModelId(value: string): value is CognitiveModelId {
  return getTariffEntry(value as CognitiveModelId) != null;
}

function usdPerMillion(tokens: number, rateUsdPerMillion: number): number {
  return (tokens / 1_000_000) * rateUsdPerMillion;
}

export type EstimateCostUsdOptions = {
  tariffVersion?: string;
  /**
   * When false, long-context multipliers are never applied (multi-request run aggregate).
   * Default true — tier follows this row's input token count as a single provider request.
   */
  applyLongContextTier?: boolean;
  /** Model used for tariff was requested but applied model is unverified. */
  modelAppliedUnverified?: boolean;
};

function normalizeEstimateOptions(
  options?: EstimateCostUsdOptions | string,
): EstimateCostUsdOptions {
  if (typeof options === "string") return { tariffVersion: options };
  return options ?? {};
}

/**
 * Tariff estimate from observed token fields only — never coerces null → 0 for usage inputs.
 * Missing required token aggregates ⇒ UNKNOWN cost.
 */
export function estimateCostUsd(
  usage: Pick<
    ProviderUsageSnapshot,
    "inputTokens" | "outputTokens" | "cachedInputTokens"
  >,
  model: string | null | undefined,
  options?: EstimateCostUsdOptions | string,
): CostEstimate {
  const {
    tariffVersion = TARIFF_CATALOG_VERSION,
    applyLongContextTier = true,
    modelAppliedUnverified = false,
  } = normalizeEstimateOptions(options);
  const limits: string[] = [];
  if (modelAppliedUnverified) {
    limits.push("MODEL_APPLIED_UNVERIFIED");
  }
  if (!model || !isCognitiveModelId(model)) {
    return {
      estimatedCostUsd: null,
      costCoverage: "UNKNOWN",
      tariffVersion,
      limits: [...limits, "MODEL_TARIFF_UNKNOWN"],
    };
  }
  const { inputTokens, outputTokens, cachedInputTokens } = usage;
  if (inputTokens == null || outputTokens == null) {
    return {
      estimatedCostUsd: null,
      costCoverage: "UNKNOWN",
      tariffVersion,
      limits: [...limits, "TOKEN_AGGREGATES_INCOMPLETE"],
    };
  }

  const entry = getTariffEntry(model);
  const rates =
    applyLongContextTier
      ? effectiveTariffRates(model, inputTokens)
      : entry?.shortContextStandard;
  if (!rates) {
    return {
      estimatedCostUsd: null,
      costCoverage: "UNKNOWN",
      tariffVersion,
      limits: [...limits, "TARIFF_RATES_UNAVAILABLE"],
    };
  }
  if (
    !applyLongContextTier &&
    inputTokens > LONG_CONTEXT_INPUT_THRESHOLD_TOKENS
  ) {
    // Aggregate used short-context rates while per-request tiers are unknown —
    // never present the dollar figure as fully KNOWN.
    limits.push("LONG_CONTEXT_TIER_SUPPRESSED_AGGREGATE");
  }

  let costCoverage: CostCoverage = "KNOWN";
  let cached = 0;
  let uncached = inputTokens;

  if (cachedInputTokens == null) {
    costCoverage = "PARTIAL";
    limits.push("CACHED_INPUT_TOKENS_UNVERIFIED");
  } else {
    cached = Math.min(cachedInputTokens, inputTokens);
    uncached = Math.max(0, inputTokens - cached);
    if (cachedInputTokens > inputTokens) {
      limits.push("CACHED_INPUT_EXCEEDS_INPUT_CLAMPED");
    }
  }

  if (limits.includes("LONG_CONTEXT_TIER_SUPPRESSED_AGGREGATE")) {
    costCoverage = "PARTIAL";
  }

  if (modelAppliedUnverified && costCoverage === "KNOWN") {
    costCoverage = "PARTIAL";
  }
  if (
    costCoverage === "KNOWN" &&
    limits.some((item) => INCOMPLETE_AGGREGATE_LIMITS.includes(item))
  ) {
    costCoverage = "PARTIAL";
  }

  const estimatedCostUsd =
    usdPerMillion(uncached, rates.inputUncachedUsdPerMillion) +
    usdPerMillion(cached, rates.inputCachedReadUsdPerMillion) +
    usdPerMillion(outputTokens, rates.outputUsdPerMillion);

  return {
    estimatedCostUsd,
    costCoverage,
    tariffVersion,
    limits,
  };
}

const UNVERIFIED_MODEL_SENTINELS = new Set([
  "unverified",
  "provider-simulated",
  "deterministic-fixture",
  "unknown",
  "n/a",
  "na",
]);

/** Exported for FinOps unit tests — tariff identity resolution. */
export function resolveTariffModel(input: Pick<
  ProviderUsageObservationInput,
  "modelApplied" | "modelRequested"
>): { model: string | null; modelAppliedUnverified: boolean } {
  const applied = input.modelApplied?.trim() || "";
  const requested = input.modelRequested?.trim() || "";
  // SDK may report modelApplied as the sentinel "UNVERIFIED" — never tariff that string.
  if (applied && !UNVERIFIED_MODEL_SENTINELS.has(applied.toLowerCase())) {
    if (isCognitiveModelId(applied)) {
      return { model: applied, modelAppliedUnverified: false };
    }
    // Applied value present but not in catalog — fall back to requested with PARTIAL.
    if (requested && isCognitiveModelId(requested)) {
      return { model: requested, modelAppliedUnverified: true };
    }
    return { model: applied, modelAppliedUnverified: true };
  }
  if (requested) {
    return { model: requested, modelAppliedUnverified: true };
  }
  return { model: null, modelAppliedUnverified: false };
}

function mergeCostCoverage(
  a: CostCoverage,
  b: CostCoverage,
): CostCoverage {
  if (a === "UNKNOWN" || b === "UNKNOWN") return "UNKNOWN";
  if (a === "PARTIAL" || b === "PARTIAL") return "PARTIAL";
  return "KNOWN";
}

function nullableTokenField(value: number | null | undefined): number | null | undefined {
  if (value === undefined) return undefined;
  if (value == null) return null;
  return Number.isFinite(value) ? value : null;
}

export type RecordProviderUsageObservationResult = {
  inserted: boolean;
  id: string;
};

export type ProbeUsageClaim = {
  generationId: string;
  ownerPilotId: string;
  preparationId: string;
  projectId?: string | null;
  conversationId?: string | null;
  turnId?: string | null;
  cognitiveWorkId: string;
  segmentIndex?: number | null;
};

export function parentGenerationMarker(generationId: string): string {
  return `PARENT_GENERATION:${generationId.trim()}`;
}

export function exactParentGenerationId(limits: readonly string[] | null | undefined): string | null {
  const marker = (limits ?? []).find((item) => item.startsWith("PARENT_GENERATION:"));
  if (!marker) return null;
  const id = marker.slice("PARENT_GENERATION:".length).trim();
  if (!id || id.includes("%") || id.includes('"')) return null;
  return id;
}

const probeClaims = new Map<string, ProbeUsageClaim>();
const usageWriteInflight = new Map<string, Promise<void>>();
const probeClaimReleases = new Map<string, ReturnType<typeof setTimeout>>();
let probeClaimReadFailure: Error | null = null;

/** One-shot test seam. Throws after the claim is registered and before the observation read. */
export function failNextProbeClaimReadForTests(error: Error | null) {
  probeClaimReadFailure = error;
}

/**
 * A claim is only a handoff for a write that has not landed yet.
 * It is not a durable register. Once the lookup finds nothing and no write
 * is in flight, the claim stays only for this grace so a write that starts
 * immediately afterwards can still read it, then it is dropped.
 */
export const PROBE_CLAIM_GRACE_MS = 500;

export function probeUsageClaimHeld(generationId: string): boolean {
  return probeClaims.has(generationId.trim());
}

function dropProbeClaim(generationId: string, claim: ProbeUsageClaim) {
  const pending = probeClaimReleases.get(generationId);
  if (pending) {
    clearTimeout(pending);
    probeClaimReleases.delete(generationId);
  }
  if (probeClaims.get(generationId) === claim) probeClaims.delete(generationId);
}

function releaseProbeClaimWhenIdle(generationId: string, claim: ProbeUsageClaim) {
  const pending = probeClaimReleases.get(generationId);
  if (pending) clearTimeout(pending);
  const timer = setTimeout(() => {
    probeClaimReleases.delete(generationId);
    void (async () => {
      const inflight = usageWriteInflight.get(generationId);
      if (inflight) await inflight;
      if (usageWriteInflight.has(generationId)) {
        if (probeClaims.get(generationId) === claim) {
          releaseProbeClaimWhenIdle(generationId, claim);
        }
        return;
      }
      if (probeClaims.get(generationId) === claim) probeClaims.delete(generationId);
    })();
  }, PROBE_CLAIM_GRACE_MS);
  timer.unref?.();
  probeClaimReleases.set(generationId, timer);
}

function textOrEmpty(value: string | null | undefined): string {
  return value?.trim() ?? "";
}

function claimMatchesObservation(
  claim: ProbeUsageClaim,
  input: Pick<
    ProviderUsageObservationInput,
    "ownerPilotId" | "preparationId" | "projectId" | "conversationId" | "turnId"
  >,
): boolean {
  if (textOrEmpty(input.ownerPilotId) !== claim.ownerPilotId) return false;
  if (textOrEmpty(input.preparationId) !== claim.preparationId) return false;
  const obsProject = textOrEmpty(input.projectId);
  const claimProject = textOrEmpty(claim.projectId);
  if (obsProject && claimProject && obsProject !== claimProject) return false;
  const obsTurn = textOrEmpty(input.turnId);
  const claimTurn = textOrEmpty(claim.turnId);
  if (obsTurn && claimTurn && obsTurn !== claimTurn) return false;
  const obsConversation = textOrEmpty(input.conversationId);
  const claimConversation = textOrEmpty(claim.conversationId);
  if (obsConversation && claimConversation && obsConversation !== claimConversation) {
    return false;
  }
  return true;
}

/** Apply a validated claim onto a row that is still unattributed. The idempotency key stays unchanged. */
function claimForObservation(input: ProviderUsageObservationInput): ProbeUsageClaim | null {
  const ownId = textOrEmpty(input.generationId);
  const parentId = exactParentGenerationId(input.limits);
  const claim =
    (ownId ? probeClaims.get(ownId) : undefined) ??
    (parentId ? probeClaims.get(parentId) : undefined) ??
    null;
  if (!claim || !claimMatchesObservation(claim, input)) return null;
  return claim;
}

function claimedWorkId(input: ProviderUsageObservationInput): string | null {
  if (textOrEmpty(input.cognitiveWorkId)) return null;
  return claimForObservation(input)?.cognitiveWorkId ?? null;
}

function claimedSegmentIndex(input: ProviderUsageObservationInput): number | null {
  if (input.segmentIndex != null) return input.segmentIndex;
  return claimForObservation(input)?.segmentIndex ?? null;
}

/**
 * Attach an already recorded probe to the work that actually consumed it.
 * Updates the existing rows. Does not insert a second observation.
 */
export async function attributeConsumedProbeUsage(
  claim: ProbeUsageClaim,
): Promise<{ updated: number; refused: boolean }> {
  const generationId = textOrEmpty(claim.generationId);
  const cognitiveWorkId = textOrEmpty(claim.cognitiveWorkId);
  const ownerPilotId = textOrEmpty(claim.ownerPilotId);
  const preparationId = textOrEmpty(claim.preparationId);
  if (!generationId || !cognitiveWorkId || !ownerPilotId || !preparationId) {
    return { updated: 0, refused: true };
  }
  const normalized: ProbeUsageClaim = {
    generationId,
    cognitiveWorkId,
    ownerPilotId,
    preparationId,
    projectId: textOrEmpty(claim.projectId) || null,
    conversationId: textOrEmpty(claim.conversationId) || null,
    turnId: textOrEmpty(claim.turnId) || null,
    segmentIndex: claim.segmentIndex ?? null,
  };
  const work = (
    await activeDb()
      .select({
        id: cognitiveWorks.id,
        ownerPilotId: cognitiveWorks.ownerPilotId,
        preparationId: cognitiveWorks.preparationId,
        projectId: cognitiveWorks.projectId,
      })
      .from(cognitiveWorks)
      .where(eq(cognitiveWorks.id, cognitiveWorkId))
      .limit(1)
  )[0];
  if (
    !work ||
    work.ownerPilotId !== ownerPilotId ||
    work.preparationId !== preparationId ||
    (normalized.projectId && work.projectId && normalized.projectId !== work.projectId)
  ) {
    return { updated: 0, refused: true };
  }
  probeClaims.set(generationId, normalized);
  try {
    if (probeClaimReadFailure) {
      const error = probeClaimReadFailure;
      probeClaimReadFailure = null;
      throw error;
    }
    const lane = process.env.STUDIO_LANE?.trim().toUpperCase() || "UNKNOWN";
    const readRows = () =>
      db
        .select({
          id: providerUsageObservations.id,
          cognitiveWorkId: providerUsageObservations.cognitiveWorkId,
          projectId: providerUsageObservations.projectId,
          conversationId: providerUsageObservations.conversationId,
          turnId: providerUsageObservations.turnId,
          segmentIndex: providerUsageObservations.segmentIndex,
          limitsJson: providerUsageObservations.limitsJson,
        })
        .from(providerUsageObservations)
        .where(
          and(
            eq(providerUsageObservations.generationId, generationId),
            eq(providerUsageObservations.ownerPilotId, ownerPilotId),
            eq(providerUsageObservations.preparationId, preparationId),
            sql`(${providerUsageObservations.lane} IS NULL OR ${providerUsageObservations.lane} = ${lane})`,
          ),
        );
    const inflight = usageWriteInflight.get(generationId);
    if (inflight) await inflight;
    let found = await readRows();
    if (found.length === 0) {
      const late = usageWriteInflight.get(generationId);
      if (late && late !== inflight) {
        await late;
        found = await readRows();
      }
    }
    const marker = parentGenerationMarker(generationId).replace(/[\\%_]/g, (char) => `\\${char}`);
    const childCandidates = await activeDb()
        .select({
          id: providerUsageObservations.id,
          cognitiveWorkId: providerUsageObservations.cognitiveWorkId,
          projectId: providerUsageObservations.projectId,
          conversationId: providerUsageObservations.conversationId,
          turnId: providerUsageObservations.turnId,
          segmentIndex: providerUsageObservations.segmentIndex,
          limitsJson: providerUsageObservations.limitsJson,
        })
        .from(providerUsageObservations)
        .where(
          and(
            eq(providerUsageObservations.ownerPilotId, ownerPilotId),
            eq(providerUsageObservations.preparationId, preparationId),
            sql`${providerUsageObservations.limitsJson}::text LIKE ${`%"${marker}"%`} ESCAPE '\\'`,
            sql`(${providerUsageObservations.lane} IS NULL OR ${providerUsageObservations.lane} = ${lane})`,
          ),
        );
    const children = childCandidates.filter(
      (row) => exactParentGenerationId(row.limitsJson) === generationId,
    );
    const seen = new Set(found.map((row) => row.id));
    for (const child of children) {
      if (!seen.has(child.id)) found.push(child);
    }
    if (found.length === 0) {
      releaseProbeClaimWhenIdle(generationId, normalized);
      return { updated: 0, refused: false };
    }

    const conflicts = found.some((row) => {
      if (row.cognitiveWorkId && row.cognitiveWorkId !== cognitiveWorkId) return true;
      if (row.projectId && work.projectId && row.projectId !== work.projectId) return true;
      if (
        normalized.projectId &&
        row.projectId &&
        row.projectId !== normalized.projectId
      ) {
        return true;
      }
      if (normalized.turnId && row.turnId && row.turnId !== normalized.turnId) return true;
      if (
        normalized.conversationId &&
        row.conversationId &&
        row.conversationId !== normalized.conversationId
      ) {
        return true;
      }
      return false;
    });
    if (conflicts) {
      dropProbeClaim(generationId, normalized);
      return { updated: 0, refused: true };
    }

    let updated = 0;
    for (const row of found) {
      if (row.cognitiveWorkId) continue;
      const written = await activeDb()
        .update(providerUsageObservations)
        .set({
          cognitiveWorkId,
          segmentIndex: row.segmentIndex ?? normalized.segmentIndex ?? null,
          turnId: row.turnId ?? normalized.turnId,
          conversationId: row.conversationId ?? normalized.conversationId,
          projectId: row.projectId ?? normalized.projectId,
        })
        .where(
          and(
            eq(providerUsageObservations.id, row.id),
            isNull(providerUsageObservations.cognitiveWorkId),
          ),
        )
        .returning({ id: providerUsageObservations.id });
      updated += written.length;
    }
    dropProbeClaim(generationId, normalized);
    return { updated, refused: false };
  } catch (error) {
    releaseProbeClaimWhenIdle(generationId, normalized);
    throw error;
  }
}

/** Insert one durable observation; duplicate idempotency_key is a no-op. */
export async function recordProviderUsageObservation(
  input: ProviderUsageObservationInput,
): Promise<RecordProviderUsageObservationResult> {
  if (input.accountingScopeId?.trim() && !usageWriter.getStore()) {
    return withAccountingTransaction(input.accountingScopeId, () =>
      recordProviderUsageObservation(input),
    );
  }
  const { model: modelForTariff, modelAppliedUnverified } = resolveTariffModel(input);
  const usageSlice = {
    inputTokens: input.inputTokens ?? null,
    outputTokens: input.outputTokens ?? null,
    cachedInputTokens: input.cachedInputTokens ?? null,
  };
  const estimateOpts: EstimateCostUsdOptions = {
    tariffVersion: input.tariffVersion ?? TARIFF_CATALOG_VERSION,
    modelAppliedUnverified,
    applyLongContextTier: input.granularity !== "GENERATION_AGGREGATE",
  };
  const explicitCost =
    input.costCoverage != null && input.estimatedCostUsd !== undefined;
  const cost = explicitCost
    ? {
        estimatedCostUsd: input.estimatedCostUsd ?? null,
        costCoverage: mergeCostCoverage(
          input.costCoverage!,
          modelAppliedUnverified ? "PARTIAL" : input.costCoverage!,
        ),
        tariffVersion: estimateOpts.tariffVersion ?? TARIFF_CATALOG_VERSION,
        limits: [
          ...(input.limits ?? []),
          ...(modelAppliedUnverified ? ["MODEL_APPLIED_UNVERIFIED"] : []),
        ],
      }
    : estimateCostUsd(usageSlice, modelForTariff, estimateOpts);
  if (!explicitCost && input.costCoverage) {
    cost.costCoverage = mergeCostCoverage(cost.costCoverage, input.costCoverage);
  }

  const mergedLimits = [...new Set([...(input.limits ?? []), ...cost.limits])];
  const costCoverage =
    cost.costCoverage === "KNOWN" &&
    (mergedLimits.includes("WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF") ||
      mergedLimits.some((item) => INCOMPLETE_AGGREGATE_LIMITS.includes(item)))
      ? "PARTIAL"
      : cost.costCoverage;
  const id = randomUUID();
  const cognitiveWorkId = claimedWorkId(input) ?? input.cognitiveWorkId ?? null;
  const segmentIndex = claimedSegmentIndex(input);
  const parsedContext = input.observationContext
    ? parseObservationContext(input.observationContext)
    : null;
  if (input.observationContext && !parsedContext) {
    mergedLimits.push("OBSERVATION_CONTEXT_REJECTED");
  }
  if (input.legacyIdempotencyKeys?.length) {
    const prior = (
      await activeDb()
        .select({ id: providerUsageObservations.id })
        .from(providerUsageObservations)
        .where(inArray(providerUsageObservations.idempotencyKey, input.legacyIdempotencyKeys))
        .limit(1)
    )[0];
    if (prior) return { inserted: false, id: prior.id };
  }

  let accountingRole = input.accountingRole ?? null;
  let limitsForRow = mergedLimits;
  let demoteIds: string[] = [];
  let demoteMode: "supersede" | "retain-limits" = "supersede";
  if (input.accountingScopeId && accountingRole === "CONTRIBUTION") {
    const lane = input.lane ?? (process.env.STUDIO_LANE?.trim().toUpperCase() || "UNKNOWN");
    const siblings = await activeDb()
      .select({
        id: providerUsageObservations.id,
        granularity: providerUsageObservations.granularity,
        accountingRole: providerUsageObservations.accountingRole,
        limitsJson: providerUsageObservations.limitsJson,
        lane: providerUsageObservations.lane,
        inputTokens: providerUsageObservations.inputTokens,
        outputTokens: providerUsageObservations.outputTokens,
      })
      .from(providerUsageObservations)
      .where(eq(providerUsageObservations.accountingScopeId, input.accountingScopeId));
    const decision = decideAccountingRepresentation({
      granularity: input.granularity,
      limits: limitsForRow,
      lane,
      inputTokens: input.inputTokens,
      outputTokens: input.outputTokens,
      siblings,
    });
    accountingRole = decision.role;
    demoteIds = decision.demoteIds;
    demoteMode = decision.demoteMode;
    if (decision.role === "DETAIL" && decision.detailReason) {
      limitsForRow = uniqueLimits([
        ...limitsForRow,
        "HTTP_ATTEMPT_CORRELATION_ONLY",
        decision.detailReason,
      ]);
    }
  }

  const inserted = await activeDb()
    .insert(providerUsageObservations)
    .values({
      id,
      lane:
        input.lane ??
        (process.env.STUDIO_LANE?.trim().toUpperCase() || "UNKNOWN"),
      scopeId: input.scopeId ?? null,
      ownerPilotId: input.ownerPilotId ?? null,
      projectId: input.projectId ?? null,
      preparationId: input.preparationId ?? null,
      conversationId: input.conversationId ?? null,
      turnId: input.turnId ?? null,
      cognitiveWorkId,
      segmentIndex,
      generationId: input.generationId ?? null,
      operation: input.operation ?? null,
      attemptId: input.attemptId ?? null,
      modelRequested: input.modelRequested ?? null,
      modelApplied: input.modelApplied ?? null,
      effortRequested: input.effortRequested ?? null,
      effortApplied: input.effortApplied ?? null,
      inputTokens: nullableTokenField(input.inputTokens),
      cachedInputTokens: nullableTokenField(input.cachedInputTokens),
      outputTokens: nullableTokenField(input.outputTokens),
      reasoningTokens: nullableTokenField(input.reasoningTokens),
      totalTokens: nullableTokenField(input.totalTokens),
      providerRequests: input.providerRequests ?? null,
      durationMs: input.durationMs ?? null,
      tariffVersion: cost.tariffVersion,
      estimatedCostUsd:
        cost.estimatedCostUsd == null ? null : String(cost.estimatedCostUsd),
      costCoverage,
      status: input.status,
      granularity: input.granularity,
      providerResponseId: input.providerResponseId ?? null,
      idempotencyKey: input.idempotencyKey,
      errorCategory: input.errorCategory ?? null,
      limitsJson: limitsForRow,
      accountingScopeId: input.accountingScopeId ?? null,
      accountingRole,
      observedAt: input.observedAt ?? null,
      observationContext: parsedContext,
      createdAt: new Date(),
    })
    .onConflictDoNothing({ target: providerUsageObservations.idempotencyKey })
    .returning({ id: providerUsageObservations.id });

  if (inserted.length > 0) {
    if (demoteIds.length > 0) {
      const current = await activeDb()
        .select({
          id: providerUsageObservations.id,
          limitsJson: providerUsageObservations.limitsJson,
          lane: providerUsageObservations.lane,
        })
        .from(providerUsageObservations)
        .where(inArray(providerUsageObservations.id, demoteIds));
      const lane = input.lane ?? null;
      for (const row of current) {
        if (lane && row.lane && row.lane !== lane) continue;
        await activeDb()
          .update(providerUsageObservations)
          .set({
            accountingRole: "DETAIL",
            limitsJson: uniqueLimits([
              ...(row.limitsJson ?? []),
              "HTTP_ATTEMPT_CORRELATION_ONLY",
              ...(demoteMode === "retain-limits" ? [] : ["SUPERSEDED_REPRESENTATION"]),
            ]),
          })
          .where(eq(providerUsageObservations.id, row.id));
      }
    }
    return { inserted: true, id: inserted[0]!.id };
  }
  // Conflict / no-op: never return a fabricated UUID that was not persisted.
  return { inserted: false, id: "" };
}

export type NoraProviderUsageHookInput = {
  runResult: unknown;
  status: ProviderUsageObservationStatus;
  granularity?: ProviderUsageGranularity;
  scopeId?: string | null;
  ownerPilotId?: string | null;
  projectId?: string | null;
  preparationId?: string | null;
  conversationId?: string | null;
  turnId?: string | null;
  cognitiveWorkId?: string | null;
  segmentIndex?: number | null;
  generationId?: string | null;
  operation?: string | null;
  attemptId?: string | null;
  modelRequested?: string | null;
  modelApplied?: string | null;
  effortRequested?: string | null;
  effortApplied?: string | null;
  durationMs?: number | null;
  providerResponseId?: string | null;
  callOrdinal?: number | null;
  errorCategory?: string | null;
  /** FinOps limits merged before HTTP attempt correlation. */
  correlationLimits?: string[];
  accountingScopeId?: string | null;
  accountingRole?: AccountingRole | null;
  actor?: ObservationContextV1["actor"];
  invocationId?: string | null;
  parentInvocationId?: string | null;
  missionId?: string | null;
  operationId?: string | null;
  parentOperationId?: string | null;
  overlapUnresolved?: boolean;
  observationContext?: ObservationContextV1 | null;
  /** Occurrence instant when the caller actually measured it. Not the insert time. */
  occurredAt?: Date | null;
};

function currentInvocationId(input: NoraProviderUsageHookInput): string | null {
  return input.invocationId?.trim() || getFrontierAlsStore()?.invocationId || null;
}

function resolvedAccountingScopeId(input: NoraProviderUsageHookInput): string | null {
  if (input.accountingScopeId?.trim()) return input.accountingScopeId.trim();
  const generationId = input.generationId?.trim() || "";
  if (generationId.startsWith("msn:")) return generationId;
  if (generationId.startsWith("web-gen-") || input.operation === "public_web.isolated_search") {
    return generationId ? `web:${generationId}` : null;
  }
  if (generationId) return `gen:${generationId}`;
  return accountingScopeFromInvocation(currentInvocationId(input));
}

function accountingWrite(
  input: NoraProviderUsageHookInput,
  slot: string,
  legacyKey: string,
): Pick<
  ProviderUsageObservationInput,
  | "lane"
  | "accountingScopeId"
  | "accountingRole"
  | "observedAt"
  | "observationContext"
  | "idempotencyKey"
  | "legacyIdempotencyKeys"
  | "limits"
> {
  const lane = process.env.STUDIO_LANE?.trim().toUpperCase() || "UNKNOWN";
  const accountingScopeId = resolvedAccountingScopeId(input);
  const role: AccountingRole =
    input.accountingRole ?? (input.overlapUnresolved ? "DETAIL" : "CONTRIBUTION");
  const invocationId = currentInvocationId(input);
  const context = parseObservationContext({
    version: 1,
    mode: input.observationContext?.mode ?? "UNKNOWN",
    actor: input.actor ?? input.observationContext?.actor ?? "NORA",
    contact:
      input.observationContext?.contact ??
      (input.status === "succeeded" ? "CONFIRMED" : input.status === "failed" ? "UNCERTAIN" : "UNKNOWN"),
    attribution:
      input.observationContext?.attribution ??
      (input.ownerPilotId && (input.projectId || input.preparationId || input.cognitiveWorkId)
        ? "EXACT"
        : input.ownerPilotId
          ? "PARTIAL"
          : "UNATTRIBUTED"),
    basis:
      input.observationContext?.basis ??
      (slot.startsWith("contribution:request")
        ? "SDK_REQUEST_DETAIL"
        : slot === "contribution:aggregate" || slot === "detail:aggregate"
          ? "SDK_RUN_AGGREGATE"
          : slot === "contribution:session"
            ? "SERVICE_SESSION"
            : "CORRELATION"),
    coverage: input.overlapUnresolved ? "PARTIAL" : (input.observationContext?.coverage ?? "UNKNOWN"),
    invocationId: invocationId ?? undefined,
    parentInvocationId: input.parentInvocationId ?? undefined,
    missionId: input.missionId ?? undefined,
    operationId: input.operationId ?? undefined,
    parentOperationId: input.parentOperationId ?? undefined,
    branchId: invocationId ?? undefined,
    detailReason:
      input.observationContext?.detailReason ??
      (input.overlapUnresolved
        ? "OVERLAP_UNRESOLVED"
        : slot === "detail:duration"
          ? "DURATION_ONLY"
          : slot.startsWith("detail:attempt")
            ? "ATTEMPT_CORRELATION"
            : undefined),
    serviceMeasures: input.observationContext?.serviceMeasures,
    admitted: input.observationContext?.admitted,
    sessionId: input.observationContext?.sessionId,
  });
  const detailLimits =
    role === "DETAIL" ? ["HTTP_ATTEMPT_CORRELATION_ONLY"] : [];
  return {
    lane,
    accountingScopeId,
    accountingRole: accountingScopeId ? role : null,
    observedAt: input.occurredAt ?? null,
    observationContext: context,
    idempotencyKey: accountingScopeId
      ? buildAccountingIdempotencyKey({
          lane,
          accountingScopeId,
          slot,
          providerResponseId: input.providerResponseId,
        })
      : legacyKey,
    legacyIdempotencyKeys: accountingScopeId ? [legacyKey] : [],
    limits: detailLimits,
  };
}

/**
 * E04 wiring entrypoint — map Agents SDK run result → durable FinOps row (idempotent).
 * Safe to call from nora-adapter / run-nora-cognitive-turn once per provider invocation.
 */
function idempotencyScope(input: NoraProviderUsageHookInput) {
  const lane =
    process.env.STUDIO_LANE?.trim().toUpperCase() || "UNKNOWN";
  return {
    lane,
    scopeId: input.scopeId,
    projectId: input.projectId,
    preparationId: input.preparationId,
    cognitiveWorkId: input.cognitiveWorkId,
  };
}

function observationCommon(input: NoraProviderUsageHookInput) {
  return {
    scopeId: input.scopeId,
    ownerPilotId: input.ownerPilotId,
    projectId: input.projectId,
    preparationId: input.preparationId,
    conversationId: input.conversationId,
    turnId: input.turnId,
    cognitiveWorkId: input.cognitiveWorkId,
    segmentIndex: input.segmentIndex,
    generationId: input.generationId,
    operation: input.operation,
    attemptId: input.attemptId,
    modelRequested: input.modelRequested,
    modelApplied: input.modelApplied,
    effortRequested: input.effortRequested,
    effortApplied: input.effortApplied,
    durationMs: input.durationMs,
    status: input.status,
    providerResponseId: input.providerResponseId,
    errorCategory: input.errorCategory,
  };
}

async function recordPerRequestUsages(
  input: NoraProviderUsageHookInput,
  entries: ProviderRequestUsageEntry[],
  baseLimits: string[],
): Promise<RecordProviderUsageObservationResult> {
  const scope = idempotencyScope(input);
  let last: RecordProviderUsageObservationResult = {
    inserted: false,
    id: "",
  };
  // callOrdinal is a base offset for the batch — never collapse distinct entries
  // onto the same ordinal when an explicit base is provided (`x ?? i` collision).
  const baseOrdinal = input.callOrdinal ?? 0;
  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i]!;
    const callOrdinal = baseOrdinal + i;
    const keyInput = {
      ...scope,
      granularity: "REQUEST" as const,
      operation: input.operation,
      attemptId: input.attemptId,
      generationId: input.generationId,
      segmentIndex: input.segmentIndex,
      providerResponseId: input.providerResponseId,
      callOrdinal,
    };
    const existing = await reuseStableEmission(keyInput, {
      cognitiveWorkId: input.cognitiveWorkId,
      segmentIndex: input.segmentIndex,
    });
    if (existing) {
      last = { inserted: false, id: existing.id };
      continue;
    }
    const legacyKey = buildIdempotencyKey(keyInput);
    const accounted = accountingWrite(
      input,
      `${input.overlapUnresolved ? "detail" : "contribution"}:request:${callOrdinal}`,
      legacyKey,
    );
    last = await recordProviderUsageObservation({
      ...observationCommon(input),
      modelApplied: attestedModelForUsageObservation(input.runResult),
      inputTokens: entry.inputTokens,
      outputTokens: entry.outputTokens,
      totalTokens: entry.totalTokens,
      cachedInputTokens: entry.cachedInputTokens,
      reasoningTokens: entry.reasoningTokens,
      providerRequests: accounted.accountingRole === "DETAIL" ? null : 1,
      granularity: "REQUEST",
      idempotencyKey: accounted.idempotencyKey,
      legacyIdempotencyKeys: accounted.legacyIdempotencyKeys,
      accountingScopeId: accounted.accountingScopeId,
      accountingRole: accounted.accountingRole,
      observedAt: accounted.observedAt,
      observationContext: accounted.observationContext,
      lane: accounted.lane,
      limits: uniqueLimits([...baseLimits, ...(accounted.limits ?? [])]),
      durationMs: null,
    });
  }
  if (input.durationMs != null) {
    const durationKey = {
      ...scope,
      granularity: "GENERATION_AGGREGATE" as const,
      operation: input.operation,
      attemptId: input.attemptId,
      generationId: input.generationId,
      segmentIndex: input.segmentIndex,
      providerResponseId: input.providerResponseId,
      callOrdinal: null,
    };
    const existingDuration = await reuseStableEmission(durationKey, {
      cognitiveWorkId: input.cognitiveWorkId,
      segmentIndex: input.segmentIndex,
    });
    if (!existingDuration) {
      const legacyKey = buildIdempotencyKey(durationKey);
      const accounted = accountingWrite(
        { ...input, accountingRole: "DETAIL" },
        "detail:duration",
        legacyKey,
      );
      await recordProviderUsageObservation({
        ...observationCommon(input),
        inputTokens: null,
        outputTokens: null,
        totalTokens: null,
        cachedInputTokens: null,
        reasoningTokens: null,
        providerRequests: null,
        granularity: "GENERATION_AGGREGATE",
        costCoverage: "UNKNOWN",
        estimatedCostUsd: null,
        idempotencyKey: accounted.idempotencyKey,
        legacyIdempotencyKeys: accounted.legacyIdempotencyKeys,
        accountingScopeId: accounted.accountingScopeId,
        accountingRole: "DETAIL",
        observedAt: accounted.observedAt,
        observationContext: accounted.observationContext,
        lane: accounted.lane,
        limits: uniqueLimits([
          ...baseLimits,
          "GENERATION_DURATION_ONLY",
          ...(accounted.limits ?? []),
        ]),
        durationMs: input.durationMs,
      });
    }
  }
  return last;
}

function sumRequestUsageField(
  entries: ProviderRequestUsageEntry[],
  key: "inputTokens" | "outputTokens",
): number | null {
  let sum = 0;
  for (const entry of entries) {
    if (entry[key] == null) return null;
    sum += entry[key]!;
  }
  return sum;
}

function requestUsageDetailsIncomplete(snapshot: ProviderUsageSnapshot): boolean {
  const entries = snapshot.requestUsageEntries;
  if (!entries || entries.length === 0) return false;
  if (snapshot.limits.includes("REQUEST_USAGE_ENTRIES_DROPPED")) return true;
  if (snapshot.providerRequests != null && entries.length !== snapshot.providerRequests) {
    return true;
  }
  const sumIn = sumRequestUsageField(entries, "inputTokens");
  const sumOut = sumRequestUsageField(entries, "outputTokens");
  if (snapshot.inputTokens != null && (sumIn == null || sumIn !== snapshot.inputTokens)) {
    return true;
  }
  if (snapshot.outputTokens != null && (sumOut == null || sumOut !== snapshot.outputTokens)) {
    return true;
  }
  return false;
}

function aggregateUsageAvailable(snapshot: ProviderUsageSnapshot): boolean {
  return snapshot.inputTokens != null || snapshot.outputTokens != null;
}

function knownDetailDimensionSum(
  entries: ProviderRequestUsageEntry[] | null | undefined,
  key: "inputTokens" | "outputTokens",
): number | null {
  if (!entries || entries.length === 0) return null;
  let sum = 0;
  let found = false;
  for (const entry of entries) {
    if (entry[key] == null) continue;
    sum += entry[key]!;
    found = true;
  }
  return found ? sum : null;
}

/** SDK Usage defaults a missing outputTokens field to 0. A contradicted 0 is not a measured zero. */
function aggregateOutputIsUnreliableDefault(snapshot: ProviderUsageSnapshot): boolean {
  if (snapshot.outputTokens !== 0) return false;
  const known = knownDetailDimensionSum(snapshot.requestUsageEntries, "outputTokens");
  return known != null && known > 0;
}

function aggregateDimensionContradicted(
  snapshot: ProviderUsageSnapshot,
  dimension: "input" | "output",
): boolean {
  const aggregate = dimension === "input" ? snapshot.inputTokens : snapshot.outputTokens;
  if (aggregate == null) return false;
  const known = knownDetailDimensionSum(
    snapshot.requestUsageEntries,
    dimension === "input" ? "inputTokens" : "outputTokens",
  );
  return known != null && known > aggregate;
}

function aggregateDimensionReliable(
  snapshot: ProviderUsageSnapshot,
  dimension: "input" | "output",
): boolean {
  if (dimension === "input") {
    if (snapshot.inputTokens == null) return false;
    return !aggregateDimensionContradicted(snapshot, "input");
  }
  if (snapshot.outputTokens == null) return false;
  if (aggregateOutputIsUnreliableDefault(snapshot)) return false;
  return !aggregateDimensionContradicted(snapshot, "output");
}

function aggregateFullyReliable(snapshot: ProviderUsageSnapshot): boolean {
  return (
    aggregateDimensionReliable(snapshot, "input") &&
    aggregateDimensionReliable(snapshot, "output")
  );
}

function honestContributionFromPartialAggregate(snapshot: ProviderUsageSnapshot): {
  inputTokens: number | null;
  outputTokens: number | null;
  totalTokens: number | null;
  limits: string[];
} {
  const detailInput = knownDetailDimensionSum(snapshot.requestUsageEntries, "inputTokens");
  const detailOutput = knownDetailDimensionSum(snapshot.requestUsageEntries, "outputTokens");
  const inputTokens = aggregateDimensionReliable(snapshot, "input")
    ? snapshot.inputTokens
    : detailInput;
  const outputTokens = aggregateDimensionReliable(snapshot, "output")
    ? snapshot.outputTokens
    : detailOutput;
  const limits = ["PARTIAL_USAGE_COVERAGE", "TOKEN_AGGREGATES_INCOMPLETE"];
  if (snapshot.outputTokens == null) limits.push("AGGREGATE_OUTPUT_ABSENT");
  if (aggregateOutputIsUnreliableDefault(snapshot)) {
    limits.push("AGGREGATE_OUTPUT_SDK_DEFAULT_ZERO");
  }
  if (
    aggregateDimensionContradicted(snapshot, "input") ||
    aggregateDimensionContradicted(snapshot, "output")
  ) {
    limits.push("AGGREGATE_DIMENSION_CONTRADICTED");
  }
  return {
    inputTokens,
    outputTokens,
    totalTokens:
      inputTokens != null && outputTokens != null ? inputTokens + outputTokens : null,
    limits,
  };
}

async function recordObservedRequestDetails(
  input: NoraProviderUsageHookInput,
  entries: ProviderRequestUsageEntry[],
  baseLimits: string[],
): Promise<void> {
  const detailInput = { ...input, accountingRole: "DETAIL" as const };
  await recordPerRequestUsages(detailInput, entries, [
    ...baseLimits,
    "PER_REQUEST_USAGE_DETAIL_ONLY",
  ]);
}

export async function recordNoraProviderUsageFromRunResult(
  input: NoraProviderUsageHookInput,
): Promise<RecordProviderUsageObservationResult> {
  if (!usageWriter.getStore()) {
    return withAccountingTransaction(resolvedAccountingScopeId(input), () =>
      recordNoraProviderUsageFromRunResult(input),
    );
  }
  const snapshot = extractProviderUsageFromRunResult(input.runResult);
  const baseLimits = [
    ...snapshot.limits,
    ...(input.correlationLimits ?? []),
    ...(snapshot.provenance === "UNAVAILABLE" ? ["PROVIDER_USAGE_UNAVAILABLE"] : []),
  ];
  const forcedGranularity = input.granularity;

  const perRequest = snapshot.requestUsageEntries;
  const requestCount = snapshot.providerRequests;
  const perRequestIncomplete = requestUsageDetailsIncomplete(snapshot);
  const aggregateAvailable = aggregateUsageAvailable(snapshot);
  const aggregateReliable = aggregateFullyReliable(snapshot);

  if (
    perRequest &&
    perRequest.length > 0 &&
    forcedGranularity !== "GENERATION_AGGREGATE" &&
    !perRequestIncomplete
  ) {
    return recordPerRequestUsages(input, perRequest, baseLimits);
  }

  if (
    perRequestIncomplete &&
    perRequest &&
    perRequest.length > 0 &&
    !aggregateAvailable &&
    forcedGranularity !== "GENERATION_AGGREGATE"
  ) {
    return recordPerRequestUsages(input, perRequest, [
      ...baseLimits,
      "PER_REQUEST_USAGE_INCOMPLETE",
      "PARTIAL_USAGE_COVERAGE",
    ]);
  }

  // Incomplete or contradicted aggregate: keep every known dimension, never
  // drop a known detail output and never persist an SDK default zero as measured.
  if (aggregateAvailable && !aggregateReliable) {
    const honest = honestContributionFromPartialAggregate(snapshot);
    if (perRequest && perRequest.length > 0) {
      await recordObservedRequestDetails(input, perRequest, [
        ...baseLimits,
        ...honest.limits,
      ]);
    }
    const scope = idempotencyScope(input);
    const keyInput = {
      ...scope,
      granularity: "GENERATION_AGGREGATE" as const,
      operation: input.operation,
      attemptId: input.attemptId,
      generationId: input.generationId,
      segmentIndex: input.segmentIndex,
      providerResponseId: input.providerResponseId,
      callOrdinal: input.callOrdinal,
    };
    const existing = await reuseStableEmission(keyInput, {
      cognitiveWorkId: input.cognitiveWorkId,
      segmentIndex: input.segmentIndex,
    });
    if (existing) return { inserted: false, id: existing.id };
    const legacyKey = buildIdempotencyKey(keyInput);
    const accounted = accountingWrite(input, "contribution:aggregate", legacyKey);
    return recordProviderUsageObservation({
      ...observationCommon(input),
      inputTokens: honest.inputTokens,
      outputTokens: honest.outputTokens,
      totalTokens: honest.totalTokens,
      cachedInputTokens: snapshot.cachedInputTokens,
      reasoningTokens: snapshot.reasoningTokens,
      providerRequests: accounted.accountingRole === "DETAIL" ? null : snapshot.providerRequests,
      granularity: "GENERATION_AGGREGATE",
      idempotencyKey: accounted.idempotencyKey,
      legacyIdempotencyKeys: accounted.legacyIdempotencyKeys,
      accountingScopeId: accounted.accountingScopeId,
      accountingRole: accounted.accountingRole,
      observedAt: accounted.observedAt,
      observationContext: accounted.observationContext,
      lane: accounted.lane,
      limits: uniqueLimits([
        ...baseLimits,
        ...honest.limits,
        "MULTI_REQUEST_AGGREGATE_ONLY",
        ...(perRequestIncomplete ? ["PER_REQUEST_USAGE_INCOMPLETE"] : []),
        ...(accounted.limits ?? []),
      ]),
    });
  }

  const multiRequestWithoutBreakdown =
    (requestCount ?? 0) > 1 && (!perRequest || perRequest.length === 0);
  // Unknown request count must not be auto-classified as a single REQUEST.
  const requestCountUnknown =
    requestCount == null && (!perRequest || perRequest.length === 0);
  const granularity: ProviderUsageGranularity =
    forcedGranularity ??
    (multiRequestWithoutBreakdown || requestCountUnknown || perRequestIncomplete
      ? "GENERATION_AGGREGATE"
      : "REQUEST");

  const aggregateLimits = [...baseLimits];
  if (granularity === "GENERATION_AGGREGATE") {
    aggregateLimits.push("MULTI_REQUEST_AGGREGATE_ONLY");
    if ((requestCount ?? 0) > 1 && (!perRequest || perRequest.length === 0)) {
      aggregateLimits.push("PER_REQUEST_USAGE_UNAVAILABLE");
    }
    if (requestCountUnknown) {
      aggregateLimits.push("REQUEST_COUNT_UNKNOWN");
    }
    if (perRequestIncomplete) {
      aggregateLimits.push("PER_REQUEST_USAGE_INCOMPLETE");
    }
  }

  if (perRequestIncomplete && perRequest && perRequest.length > 0 && aggregateReliable) {
    await recordObservedRequestDetails(input, perRequest, aggregateLimits);
  }

  const scope = idempotencyScope(input);
  const keyInput = {
    ...scope,
    granularity,
    operation: input.operation,
    attemptId: input.attemptId,
    generationId: input.generationId,
    segmentIndex: input.segmentIndex,
    providerResponseId: input.providerResponseId,
    callOrdinal: input.callOrdinal,
  };
  const existing = await reuseStableEmission(keyInput, {
    cognitiveWorkId: input.cognitiveWorkId,
    segmentIndex: input.segmentIndex,
  });
  if (existing) return { inserted: false, id: existing.id };

  const legacyKey = buildIdempotencyKey(keyInput);
  const slot = `${input.overlapUnresolved || input.accountingRole === "DETAIL" ? "detail" : "contribution"}:${
    granularity === "GENERATION_AGGREGATE" ? "aggregate" : "request:0"
  }`;
  const accounted = accountingWrite(input, slot, legacyKey);
  return recordProviderUsageObservation({
    ...observationCommon(input),
    inputTokens: snapshot.inputTokens,
    outputTokens: snapshot.outputTokens,
    totalTokens: snapshot.totalTokens,
    cachedInputTokens: snapshot.cachedInputTokens,
    reasoningTokens: snapshot.reasoningTokens,
    providerRequests: accounted.accountingRole === "DETAIL" ? null : snapshot.providerRequests,
    granularity,
    idempotencyKey: accounted.idempotencyKey,
    legacyIdempotencyKeys: accounted.legacyIdempotencyKeys,
    accountingScopeId: accounted.accountingScopeId,
    accountingRole: accounted.accountingRole,
    observedAt: accounted.observedAt,
    observationContext: accounted.observationContext,
    lane: accounted.lane,
    limits: uniqueLimits([...aggregateLimits, ...(accounted.limits ?? [])]),
  });
}

async function recordNativeBranchContributions(
  input: NoraProviderUsageHookInput,
  attempts: readonly HttpAttemptSnapshot[],
): Promise<void> {
  const parentScope = resolvedAccountingScopeId({
    ...input,
    accountingRole: "CONTRIBUTION",
    overlapUnresolved: false,
  });
  if (!parentScope) return;
  const lane = process.env.STUDIO_LANE?.trim().toUpperCase() || "UNKNOWN";
  for (const attempt of attempts) {
    if (attempt.measuredInputTokens == null && attempt.measuredOutputTokens == null) continue;
    const slot = `contribution:request:${attempt.attemptId}`;
    await recordProviderUsageObservation({
      ...observationCommon(input),
      attemptId: attempt.attemptId,
      granularity: "REQUEST",
      status: input.status,
      inputTokens: attempt.measuredInputTokens,
      outputTokens: attempt.measuredOutputTokens,
      totalTokens: attempt.measuredTotalTokens,
      cachedInputTokens: attempt.measuredCachedInputTokens,
      reasoningTokens: attempt.measuredReasoningTokens,
      providerRequests: 1,
      providerResponseId: attempt.providerResponseId,
      lane,
      accountingScopeId: parentScope,
      accountingRole: "CONTRIBUTION",
      observedAt: input.occurredAt ?? null,
      idempotencyKey: buildAccountingIdempotencyKey({
        lane,
        accountingScopeId: parentScope,
        slot,
        providerResponseId: attempt.providerResponseId,
      }),
      limits: ["NATIVE_BRANCH_MEASURE"],
      observationContext: parseObservationContext({
        version: 1,
        mode: "UNKNOWN",
        actor: input.actor ?? "NORA",
        contact: "CONFIRMED",
        attribution: input.ownerPilotId ? "PARTIAL" : "UNATTRIBUTED",
        basis: "NATIVE_PARTIAL",
        coverage: "PARTIAL",
        invocationId: currentInvocationId(input) ?? undefined,
        missionId: input.missionId ?? undefined,
      }),
    });
  }
}

/**
 * Nora FinOps row(s) correlated to frontier HTTP attempts in the same ALS window.
 * Does not invent per-HTTP token splits when only the SDK aggregate is known.
 */
export async function recordNoraProviderUsageWithHttpCorrelation(
  input: NoraProviderUsageHookInput,
): Promise<RecordProviderUsageObservationResult> {
  if (!usageWriter.getStore()) {
    return withAccountingTransaction(resolvedAccountingScopeId(input), () =>
      recordNoraProviderUsageWithHttpCorrelation(input),
    );
  }
  const generationId = input.generationId?.trim() ?? "";
  let release: () => void = () => {};
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  if (generationId) usageWriteInflight.set(generationId, gate);
  try {
    return await recordNoraProviderUsageWithHttpCorrelationBody(input);
  } finally {
    release();
    if (generationId && usageWriteInflight.get(generationId) === gate) {
      usageWriteInflight.delete(generationId);
    }
  }
}

async function recordNoraProviderUsageWithHttpCorrelationBody(
  input: NoraProviderUsageHookInput,
): Promise<RecordProviderUsageObservationResult> {
  const observation = observeEmissions();
  const invocationId = currentInvocationId(input);
  const visible = (
    observation.collectionComplete ? observeOwnAttempts() : getHttpAttemptsSnapshot()
  ).filter((attempt) => attempt.state === "COMMITTED" || attempt.state === "UNCERTAIN");
  const httpAttempts = selectAccountingAttempts(visible, {
    invocationId,
    accountingScopeId: resolvedAccountingScopeId(input),
  });
  const usagePreview = extractProviderUsageFromRunResult(input.runResult);
  if (usagePreview.inputTokens == null && usagePreview.outputTokens == null) {
    await recordNativeBranchContributions(
      { ...input, overlapUnresolved: false, accountingRole: "CONTRIBUTION" },
      httpAttempts,
    );
  }
  const foreignBranch = attemptsImplyUnresolvedOverlap(visible, {
    invocationId,
    accountingScopeId: resolvedAccountingScopeId(input),
  });
  if (foreignBranch) {
    input = {
      ...input,
      invocationId,
      overlapUnresolved: true,
      accountingRole: "DETAIL",
      correlationLimits: [...(input.correlationLimits ?? []), "OVERLAP_UNRESOLVED"],
    };
    await recordNativeBranchContributions(input, httpAttempts);
  } else if (invocationId) {
    input = { ...input, invocationId };
  }
  const sdkAttemptId = input.attemptId?.trim() ?? "";
  if (!observation.collectionComplete) {
    input = {
      ...input,
      correlationLimits: [...(input.correlationLimits ?? []), "EMISSION_COLLECTION_INCOMPLETE"],
    };
  }

  if (httpAttempts.length === 0) {
    return recordNoraProviderUsageFromRunResult(input);
  }

  const incoming = input.correlationLimits ?? [];
  if (httpAttempts.length === 1) {
    const http = httpAttempts[0]!;
    const correlationLimits = uniqueLimits([
      ...incoming,
      httpAttemptLimitMarker(http.attemptId),
      ...(sdkAttemptId && sdkAttemptId !== http.attemptId
        ? [`SDK_ATTEMPT:${sdkAttemptId}`]
        : []),
    ]);
    return recordNoraProviderUsageFromRunResult({
      ...input,
      attemptId: http.attemptId,
      correlationLimits,
    });
  }

  const correlationLimits = uniqueLimits([
    ...incoming,
    "MULTI_HTTP_ATTEMPT_AGGREGATE",
    ...httpAttempts.map((h) => httpAttemptLimitMarker(h.attemptId)),
    ...(sdkAttemptId ? [`SDK_ATTEMPT:${sdkAttemptId}`] : []),
  ]);

  const primary = await recordNoraProviderUsageFromRunResult({
    ...input,
    correlationLimits,
  });

  const scope = idempotencyScope(input);
  // Per-HTTP companion rows are correlation markers only — not billable request increments.
  for (let i = 0; i < httpAttempts.length; i++) {
    const http = httpAttempts[i]!;
    const keyInput = {
      ...scope,
      granularity: "REQUEST" as const,
      operation: input.operation,
      attemptId: http.attemptId,
      generationId: input.generationId,
      segmentIndex: input.segmentIndex,
      providerResponseId: input.providerResponseId,
      callOrdinal: 900 + i,
    };
    const existing = await reuseStableEmission(keyInput, {
      cognitiveWorkId: input.cognitiveWorkId,
      segmentIndex: input.segmentIndex,
    });
    if (existing) continue;
    const legacyKey = buildIdempotencyKey(keyInput);
    const accounted = accountingWrite(
      { ...input, accountingRole: "DETAIL", attemptId: http.attemptId },
      `detail:attempt:${http.attemptId}`,
      legacyKey,
    );
    await recordProviderUsageObservation({
      ...observationCommon(input),
      attemptId: http.attemptId,
      granularity: "REQUEST",
      status: input.status,
      inputTokens: null,
      outputTokens: null,
      totalTokens: null,
      cachedInputTokens: null,
      reasoningTokens: null,
      providerRequests: null,
      costCoverage: "PARTIAL",
      estimatedCostUsd: null,
      idempotencyKey: accounted.idempotencyKey,
      legacyIdempotencyKeys: accounted.legacyIdempotencyKeys,
      accountingScopeId: accounted.accountingScopeId,
      accountingRole: "DETAIL",
      observedAt: accounted.observedAt,
      observationContext: accounted.observationContext,
      lane: accounted.lane,
      limits: uniqueLimits([
        ...incoming,
        "HTTP_ATTEMPT_CORRELATION_ONLY",
        "HTTP_ATTEMPT_USAGE_UNKNOWN",
        httpAttemptLimitMarker(http.attemptId),
        ...(sdkAttemptId ? [`SDK_ATTEMPT:${sdkAttemptId}`] : []),
        ...(accounted.limits ?? []),
      ]),
    });
  }

  return primary;
}

/** Child runner usage, written before the result is reduced to text. */
export async function recordSpecialistRunUsage(input: {
  runResult: unknown;
  missionId: string;
  status: ProviderUsageObservationStatus;
  modelRequested: string;
  effortRequested: string;
  ownerPilotId?: string | null;
  projectId?: string | null;
  preparationId?: string | null;
  conversationId?: string | null;
  turnId?: string | null;
  cognitiveWorkId?: string | null;
  segmentIndex?: number | null;
  parentInvocationId?: string | null;
  parentGenerationId?: string | null;
  operationId?: string | null;
}): Promise<void> {
  const invocationId = getFrontierAlsStore()?.invocationId ?? null;
  await recordNoraProviderUsageWithHttpCorrelation({
    runResult: input.runResult,
    status: input.status,
    operation: "nora.specialist_read",
    generationId: `msn:${input.missionId}`,
    modelRequested: input.modelRequested,
    effortRequested: input.effortRequested,
    modelApplied: null,
    actor: "SPECIALIST",
    missionId: input.missionId,
    invocationId,
    parentInvocationId: input.parentInvocationId,
    accountingScopeId: `msn:${input.missionId}`,
    ownerPilotId: input.ownerPilotId,
    projectId: input.projectId,
    preparationId: input.preparationId,
    conversationId: input.conversationId,
    turnId: input.turnId,
    cognitiveWorkId: input.cognitiveWorkId,
    segmentIndex: input.segmentIndex ?? null,
    operationId: input.operationId,
    parentOperationId: input.parentGenerationId,
    correlationLimits: ["SPECIALIST_SCOPE"],
  });
}