/**
 * Durable observation facts for one Cursor attempt.
 * A tick, a heartbeat, or an unqualified delta is not a business activity.
 */

import type { CursorLiveProjection, RestitutionObjectState, TripleRestitution } from "./types";

export type AttemptObservation = {
  key: string;
  kind:
    | "transmission"
    | "takeover"
    | "activity"
    | "blockage"
    | "observation_gap"
    | "stop_requested"
    | "stop_unconfirmed"
    | "stop_confirmed"
    | "natural_end"
    | "failure"
    | "resume";
  source: "STUDIO" | "SDK" | "CURSOR_DECLARATION";
  observedAt: string;
  occurredAt?: string | null;
  summary: string;
  detail?: string | null;
  category?: string | null;
  icon?: string | null;
  phase?: "started" | "completed" | "failed" | null;
  toolType?: string | null;
  mode: "SCRIPTED" | "LIVE" | "STUDIO";
};

const MAX_OBSERVATIONS = 40;

const DETERMINANT_KINDS = new Set<string>([
  "transmission",
  "takeover",
  "blockage",
  "stop_requested",
  "stop_unconfirmed",
  "stop_confirmed",
  "natural_end",
  "failure",
  "resume",
]);

/**
 * Repetitive observations are bounded. Determinant transitions stay, even past 40.
 * The oldest repetitive facts are dropped first. Nothing determinant is removed to make room.
 */
export function boundObservations<T extends { key: string; kind: string }>(items: T[]): T[] {
  const determinant = items.filter((item) => DETERMINANT_KINDS.has(item.kind));
  const repetitive = items.filter((item) => !DETERMINANT_KINDS.has(item.kind));
  const room = Math.max(0, MAX_OBSERVATIONS - determinant.length);
  const boundedRepetitive = room === 0 ? [] : repetitive.slice(-room);
  const keptRepetitive = new Set(boundedRepetitive.map((item) => item.key));
  const keptDeterminant = new Set(determinant.map((item) => item.key));
  return items.filter((item) => keptDeterminant.has(item.key) || keptRepetitive.has(item.key));
}

export function supervisorKeepsWatching(input: {
  elapsedMs: number;
  realizationTerminal: boolean;
}): boolean {
  if (input.realizationTerminal) return false;
  return true;
}

export function mergeAttemptProjection(
  previous: CursorLiveProjection,
  patch: Partial<CursorLiveProjection>,
): CursorLiveProjection {
  const prior = previous.observations ?? [];
  const incoming = patch.observations ?? [];
  const seen = new Set(prior.map((item) => item.key));
  const observations = [...prior];
  for (const item of incoming) {
    if (seen.has(item.key)) continue;
    seen.add(item.key);
    observations.push(item);
  }
  const startupRefusal =
    previous.terminalStatus === "error" && previous.preEffectRefusal?.effectEstablished === false;
  const establishedTerminal =
    !startupRefusal &&
    (previous.terminalStatus === "finished" ||
      previous.terminalStatus === "cancelled" ||
      previous.terminalStatus === "error")
      ? previous.terminalStatus
      : patch.terminalStatus ?? previous.terminalStatus;
  const observationState =
    establishedTerminal && patch.observationState === "unavailable"
      ? previous.observationState
      : patch.observationState ?? previous.observationState;
  return {
    ...previous,
    ...patch,
    terminalStatus: establishedTerminal,
    observationState,
    transmissionText: patch.transmissionText ?? previous.transmissionText,
    transmissionFingerprint: patch.transmissionFingerprint ?? previous.transmissionFingerprint,
    stopRequestedAt: patch.stopRequestedAt ?? previous.stopRequestedAt,
    sendRequestedAt:
      patch.sendRequestedAt === null ? undefined : patch.sendRequestedAt ?? previous.sendRequestedAt,
    reportMarkdown: patch.reportMarkdown ?? previous.reportMarkdown,
    reportStatus: patch.reportStatus ?? previous.reportStatus,
    restitutionPipelineStatus: patch.restitutionPipelineStatus ?? previous.restitutionPipelineStatus,
    restitutionHandoffId: patch.restitutionHandoffId ?? previous.restitutionHandoffId,
    restitutionQualificationId:
      patch.restitutionQualificationId ?? previous.restitutionQualificationId,
    restitutionCollectionMode:
      patch.restitutionCollectionMode ?? previous.restitutionCollectionMode,
    sdkOriginalReport: previous.sdkOriginalReport ?? patch.sdkOriginalReport,
    tripleRestitution: mergeTripleRestitution(previous.tripleRestitution, patch.tripleRestitution),
    supervisionTrace:
      previous.supervisionTrace || patch.supervisionTrace
        ? { ...previous.supervisionTrace, ...patch.supervisionTrace }
        : previous.supervisionTrace,
    observations: boundObservations(observations),
  };
}

const OBSERVATION_FACT_KEYS = [
  "terminalStatus",
  "lastActivitySummary",
  "reportStatus",
  "limits",
  "observationState",
  "observationFreshAt",
  "observationSuspensionReason",
  "appliedModelId",
  "providerDurationMs",
  "observations",
  "reportMarkdown",
  "sdkOriginalReport",
  "supervisionTrace",
] as const;

/**
 * Facts a provider read may add. Identity, STOP, transmission, restitution and
 * timestamps already stored are absent, so a stale snapshot cannot put them back.
 */
export function observationFacts(patch: Partial<CursorLiveProjection>): Partial<CursorLiveProjection> {
  const out: Partial<CursorLiveProjection> = {};
  for (const key of OBSERVATION_FACT_KEYS) {
    const value = patch[key];
    if (value === undefined) continue;
    (out as Record<string, unknown>)[key] = value;
  }
  if (out.observationState === "unavailable") {
    out.observationFreshAt = null;
  }
  return out;
}

/** Canonical repository, immutable SHA and path. A blank repository stays blank. */
export function productionRefIdentity(item: {
  repository?: string | null;
  commitSha?: string | null;
  path?: string | null;
}): string {
  return [
    (item.repository ?? "").trim().toLowerCase(),
    (item.commitSha ?? "").trim().toLowerCase(),
    item.path ?? "",
  ].join("\n");
}

export type ProductionRefFacts = {
  path?: string | null;
  commitSha?: string | null;
  repository?: string | null;
  availability?: string | null;
  reason?: string | null;
  currentAccess?: string | null;
};

const FULL_SHA = /^[0-9a-f]{40}$/i;

/** A complete SHA is not, by itself, an observed production of this realization. */
export function productionRefConsultable(ref: ProductionRefFacts): boolean {
  const path = ref.path?.trim() ?? "";
  const repository = ref.repository?.trim() ?? "";
  const commitSha = ref.commitSha?.trim() ?? "";
  if (!path || !repository || !FULL_SHA.test(commitSha)) return false;
  if (ref.availability === "rejected" || ref.availability === "inaccessible" || ref.availability === "incoherent") {
    return false;
  }
  if (ref.currentAccess === "inaccessible") return false;
  return ref.availability === "accessible" || ref.availability === "received" || ref.availability === "publication_observed";
}

export function resolveProductionReadTarget(
  refs: ProductionRefFacts[],
  path: string,
  hint?: { repository?: string | null; commitSha?: string | null },
):
  | { kind: "ready"; repository: string; commitSha: string; path: string }
  | { kind: "ambiguous"; identities: Array<{ repository: string; commitSha: string; path: string }> }
  | { kind: "refused"; reason: string } {
  const wanted = path.trim();
  const matches = refs.filter((ref) => (ref.path ?? "").trim() === wanted);
  if (matches.length === 0) return { kind: "refused", reason: "PRODUCTION_NOT_ON_ATTEMPT" };
  const hinted = matches.filter((ref) => {
    if (hint?.repository?.trim() && (ref.repository ?? "").trim() !== hint.repository.trim()) return false;
    if (hint?.commitSha?.trim() && (ref.commitSha ?? "").trim().toLowerCase() !== hint.commitSha.trim().toLowerCase()) {
      return false;
    }
    return true;
  });
  const pool = hint?.repository || hint?.commitSha ? hinted : matches;
  if (pool.length === 0) return { kind: "refused", reason: "PRODUCTION_IDENTITY_NOT_ON_ATTEMPT" };
  const consultable = pool.filter(productionRefConsultable);
  const identities = [...new Map(consultable.map((ref) => [
    productionRefIdentity(ref),
    {
      repository: (ref.repository ?? "").trim(),
      commitSha: (ref.commitSha ?? "").trim().toLowerCase(),
      path: wanted,
    },
  ])).values()];
  if (identities.length > 1) return { kind: "ambiguous", identities };
  if (identities.length === 1) return { kind: "ready", ...identities[0]! };
  const reason = pool.find((ref) => ref.reason?.trim())?.reason?.trim() || "PRODUCTION_NOT_CONSULTABLE";
  return { kind: "refused", reason };
}

/** A concluded collection is not replayed. An unfinished one may resume. */
export function restitutionCollectionConcluded(live: {
  restitutionPipelineStatus?: string | null;
  restitutionCompletedAt?: string | null;
  restitutionQualificationId?: string | null;
  tripleRestitution?: { collectedAt?: string | null } | null;
}): boolean {
  const status = live.restitutionPipelineStatus ?? null;
  if (status === "COMPLETE") return true;
  if (live.restitutionCompletedAt) return true;
  if (status === "FAILED" && live.restitutionQualificationId) return true;
  return false;
}

const STRONG_AVAILABILITY = new Set([
  "received",
  "accessible",
  "publication_observed",
  "rejected",
  "incoherent",
  "format_incomplete",
]);

function mergeObjectState(
  previous: RestitutionObjectState,
  patch: RestitutionObjectState,
): RestitutionObjectState {
  const contentFrozen =
    STRONG_AVAILABILITY.has(previous.availability) && !STRONG_AVAILABILITY.has(patch.availability);
  return {
    ...previous,
    ...patch,
    availability: patch.availability,
    historicalAvailability: previous.historicalAvailability ?? previous.availability,
    contentFingerprint: contentFrozen
      ? previous.contentFingerprint ?? patch.contentFingerprint
      : patch.contentFingerprint ?? previous.contentFingerprint,
    reason: patch.reason ?? previous.reason,
  };
}

function mergeProductionRefs(
  previous: TripleRestitution["productionRefs"],
  patch: TripleRestitution["productionRefs"],
) {
  const merged = new Map((previous ?? []).map((item) => [productionRefIdentity(item), item]));
  for (const item of patch ?? []) {
    const prior = merged.get(productionRefIdentity(item));
    if (!prior) {
      merged.set(productionRefIdentity(item), item);
      continue;
    }
    if (prior.availability === "rejected" || prior.availability === "incoherent") {
      continue;
    }
    const acquired = prior.availability === "accessible" || prior.availability === "publication_observed";
    if (acquired && (item.availability === "not_observed" || item.availability === "not_received")) {
      continue;
    }
    merged.set(productionRefIdentity(item), {
      ...prior,
      ...item,
      historicalAvailability: prior.historicalAvailability ?? prior.availability,
    });
  }
  return [...merged.values()];
}

function mergeTripleRestitution(
  previous: TripleRestitution | null | undefined,
  patch: TripleRestitution | null | undefined,
): TripleRestitution | null | undefined {
  if (!patch) return previous;
  if (!previous) return patch;
  return {
    ...previous,
    ...patch,
    sdk: mergeObjectState(previous.sdk, patch.sdk),
    handoff: mergeObjectState(previous.handoff, patch.handoff),
    productions: mergeObjectState(previous.productions, patch.productions),
    handoffMarkdown: previous.handoffMarkdown ?? patch.handoffMarkdown,
    manifestText: previous.manifestText ?? patch.manifestText,
    productionRefs: mergeProductionRefs(previous.productionRefs, patch.productionRefs),
  };
}

export function executionRefusalRecorded(input: {
  status?: string | null;
  decisionId?: string | null;
  effectConditions?: string | null;
}): boolean {
  if (input.status !== "CANCELLED" || !input.decisionId) return false;
  try {
    const parsed = JSON.parse(input.effectConditions || "null") as { kind?: string } | null;
    return parsed?.kind === "CURSOR_EXECUTION_REFUSAL";
  } catch {
    return false;
  }
}

export function attemptSituation(input: {
  status?: string | null;
  mode?: string | null;
  stopRequestedAt?: string | null;
  stopObservedAt?: string | null;
  terminalStatus?: string | null;
  runId?: string | null;
  sendRequestedAt?: string | null;
  observationState?: string | null;
  refused?: boolean | null;
  preEffectRefusal?: { resumeOpen?: boolean; code?: string | null } | null;
}): string {
  if (input.refused) {
    return "Le Pilote a refusé cette tentative. Aucune transmission n'a été engagée.";
  }
  if (input.preEffectRefusal?.resumeOpen) {
    return input.preEffectRefusal.code === "AUTHENTICATION_REJECTED"
      ? "La réalisation n'a pas démarré. L'authentification auprès de Cursor a été refusée. Votre autorisation reste enregistrée."
      : "La réalisation n'a pas démarré. Votre autorisation reste enregistrée.";
  }
  if (input.stopObservedAt && input.terminalStatus === "cancelled") {
    return "L'arrêt est confirmé pour cette tentative. Les effets déjà produits sont conservés.";
  }
  if (input.stopRequestedAt && !input.stopObservedAt) {
    return "L'arrêt est demandé. Sa confirmation n'est pas encore observée.";
  }
  if (input.observationState === "unavailable" || input.observationState === "suspended") {
    return "L'observation est indisponible. Cela n'établit ni la fin ni l'absence d'effet.";
  }
  if (input.status === "AMBIGUOUS" || input.terminalStatus === "unknown") {
    return "L'état est à confirmer. Aucun nouvel envoi n'est lancé.";
  }
  if (input.terminalStatus === "finished" || input.status === "COMPLETED") {
    return "La fin du run est observée. Elle ne prouve ni la réception des restitutions ni la conformité.";
  }
  if (input.terminalStatus === "error" || input.status === "FAILED") {
    return "Un échec est établi. Les effets partiels restent conservés.";
  }
  if (input.runId) {
    return input.mode === "SCRIPTED"
      ? "La prise en charge est observée dans le mode de qualification. Ce n'est pas une exécution Cursor réelle."
      : "La prise en charge est observée.";
  }
  if (input.sendRequestedAt) {
    return "La transmission a été demandée. La prise en charge n'est pas encore observée.";
  }
  if (input.status === "AUTHORIZED") {
    return "L'autorisation est enregistrée. La transmission n'est pas encore établie.";
  }
  return "La situation est celle des faits déjà enregistrés.";
}
