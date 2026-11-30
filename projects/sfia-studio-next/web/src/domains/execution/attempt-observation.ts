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
    | "failure";
  source: "STUDIO" | "SDK" | "CURSOR_DECLARATION";
  observedAt: string;
  occurredAt?: string | null;
  summary: string;
  mode: "SCRIPTED" | "LIVE";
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
]);

/**
 * Repetitive observations are bounded. Determinant transitions stay, even past 40.
 * The oldest repetitive facts are dropped first. Nothing determinant is removed to make room.
 */
export function boundObservations<T extends { key: string; kind: string }>(items: T[]): T[] {
  const determinant = items.filter((item) => DETERMINANT_KINDS.has(item.kind));
  const repetitive = items.filter((item) => !DETERMINANT_KINDS.has(item.kind));
  const room = Math.max(0, MAX_OBSERVATIONS - determinant.length);
  const keptRepetitive = new Set(repetitive.slice(-room).map((item) => item.key));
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
  const establishedTerminal =
    previous.terminalStatus === "finished" ||
    previous.terminalStatus === "cancelled" ||
    previous.terminalStatus === "error"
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
    observations: boundObservations(observations),
  };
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
  if (STRONG_AVAILABILITY.has(previous.availability) && !STRONG_AVAILABILITY.has(patch.availability)) {
    return previous;
  }
  return { ...previous, ...patch };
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
    productionRefs: previous.productionRefs?.length ? previous.productionRefs : patch.productionRefs,
  };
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
}): string {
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
