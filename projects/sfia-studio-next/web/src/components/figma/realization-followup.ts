/**
 * Presentation of one persisted realization attempt.
 * The nine screens are views of the same facts, not nine stored states.
 */

export type FollowupKind =
  | "launch"
  | "running"
  | "blocked"
  | "stop_requested"
  | "confirm"
  | "finished_available"
  | "finished_partial"
  | "stopped"
  | "failed"
  | "pre_effect";

export type FollowupAction = "stop" | "reconcile" | "refresh" | "consult" | "report" | "resume";

export type FollowupObservation = {
  summary: string;
  detail?: string | null;
  category?: string | null;
  icon?: string | null;
  phase?: string | null;
  source?: string | null;
  observedAt?: string | null;
  mode?: string | null;
  kind?: string | null;
};

export type FollowupEvent = {
  at: string | null;
  source: string;
  summary: string;
  detail?: string | null;
  icon?: string | null;
  phase?: string | null;
  significant?: boolean;
};

export type FollowupSource = {
  status?: string | null;
  mode?: string | null;
  runId?: string | null;
  agentId?: string | null;
  authorized?: boolean | null;
  /** Human refusal of this attempt. A cancelled status alone is not a refusal. */
  refused?: boolean | null;
  sendRequestedAt?: string | null;
  ackReceivedAt?: string | null;
  runObservedAt?: string | null;
  terminalObservedAt?: string | null;
  providerDurationMs?: number | null;
  stopRequestedAt?: string | null;
  stopObservedAt?: string | null;
  terminalStatus?: string | null;
  observationState?: string | null;
  /** Observation codes. They are never mandate restrictions. */
  operationalDiagnostics?: string[] | null;
  /** Texts already stored on the contract. Absent means none was stated. */
  mandateRestrictions?: string[] | null;
  /** Structured mandate limits. A flat historical list is not reclassified. */
  mandateLimitGroups?: Array<{ title: string; items: string[] }> | null;
  /** @deprecated Operational diagnostics kept for existing callers. Not a mandate. */
  limits?: string[] | null;
  observations?: FollowupObservation[] | null;
  preEffectResume?: boolean;
  sdkAvailability?: string | null;
  handoffAvailability?: string | null;
  productionsAvailability?: string | null;
  sdkReason?: string | null;
  handoffReason?: string | null;
  productionsReason?: string | null;
  interpretation?: string | null;
  reportReceivedAt?: string | null;
  handoffCollectedAt?: string | null;
  productionsObservedAt?: string | null;
  /** True only when each restitution's current access is authorized. */
  currentAccessAuthorized?: boolean | null;
  /** Absent means the piece is expected. Historical callers keep that reading. */
  handoffExpectation?: "expected" | "not_planned" | "unknown";
  productionsExpectation?: "expected" | "not_planned" | "unknown";
  productionRefs?: Array<{ availability?: string | null }> | null;
};

export type RealizationFollowupView = {
  kind: FollowupKind;
  badge: string;
  title: string;
  description: string;
  headline: string;
  situation: string;
  reminder: string;
  action: FollowupAction | null;
  availableCount: number;
  reserves: string[];
  tone: "done" | "warn" | "neutral";
};

const AVAILABLE = new Set(["received", "accessible", "publication_observed", "format_incomplete"]);
const BLOCK_TEXT = /blocage constat|blocage déclaré/i;

function available(value: string | null | undefined): boolean {
  return AVAILABLE.has(value ?? "");
}

function expectedGap(
  availability: string | null | undefined,
  expectation: "expected" | "not_planned" | "unknown" | undefined,
): boolean {
  if (available(availability)) return false;
  const plan = expectation ?? "expected";
  if (plan === "not_planned" || plan === "unknown") return false;
  return plan === "expected";
}

function expectationUnresolved(
  availability: string | null | undefined,
  expectation: "expected" | "not_planned" | "unknown" | undefined,
): boolean {
  if (available(availability)) return false;
  return expectation === "unknown";
}

function restitutionStatusLine(
  label: string,
  availability: string | null | undefined,
  expectation: "expected" | "not_planned" | "unknown" | undefined,
): string {
  if (available(availability)) return `${label} : reçu`;
  const plan = expectation ?? "expected";
  if (plan === "not_planned") return `${label} : non prévu`;
  if (plan === "unknown") return `${label} : attente non établie`;
  return `${label} : manquant`;
}

function finishedRestitutionSummary(input: FollowupSource): string {
  return [
    restitutionStatusLine("Rapport Cursor", input.sdkAvailability, "expected"),
    restitutionStatusLine("Review Handoff", input.handoffAvailability, input.handoffExpectation),
    restitutionStatusLine("Productions Git", input.productionsAvailability, input.productionsExpectation),
  ].join(". ");
}

function isBlockage(item: FollowupObservation): boolean {
  return item.kind === "blockage" || BLOCK_TEXT.test(item.summary);
}

function currentBlockage(input: FollowupSource): boolean {
  const observations = input.observations ?? [];
  let last = -1;
  observations.forEach((item, index) => {
    if (isBlockage(item)) last = index;
  });
  if (last < 0) return false;
  const later = observations.slice(last + 1);
  const movedOn = later.some((item) =>
    item.kind === "natural_end" ||
    item.kind === "stop_confirmed" ||
    item.kind === "failure" ||
    item.kind === "activity" ||
    item.kind === "takeover",
  );
  return !movedOn;
}

function finished(input: FollowupSource): boolean {
  return input.terminalStatus === "finished" || input.status === "COMPLETED";
}

function authorized(input: FollowupSource): boolean {
  if (input.authorized === false) return false;
  return (
    input.authorized === true ||
    input.status === "AUTHORIZED" ||
    input.status === "DISPATCHED" ||
    input.status === "AMBIGUOUS" ||
    Boolean(input.sendRequestedAt)
  );
}

function view(
  partial: Omit<RealizationFollowupView, "availableCount" | "reserves">,
  availableCount: number,
  reserves: string[],
): RealizationFollowupView {
  return { ...partial, availableCount, reserves };
}

export function projectRealizationFollowup(input: FollowupSource): RealizationFollowupView {
  const sdk = available(input.sdkAvailability);
  const handoff = available(input.handoffAvailability);
  const productions = available(input.productionsAvailability);
  const availableCount = [sdk, handoff, productions].filter(Boolean).length;
  const expectationOpen =
    expectationUnresolved(input.handoffAvailability, input.handoffExpectation) ||
    expectationUnresolved(input.productionsAvailability, input.productionsExpectation);
  const productionGap =
    input.productionsExpectation === "expected" &&
    (input.productionRefs ?? []).some(
      (item) => item.availability !== "accessible" && item.availability !== "publication_observed",
    );
  const expectedComplete =
    !productionGap &&
    !expectationOpen &&
    !expectedGap(input.sdkAvailability, "expected") &&
    !expectedGap(input.handoffAvailability, input.handoffExpectation) &&
    !expectedGap(input.productionsAvailability, input.productionsExpectation);
  const reserves = [input.sdkReason, input.handoffReason, input.productionsReason, input.interpretation]
    .filter((item): item is string => Boolean(item));

  if (input.refused) {
    return view({
      kind: "launch",
      badge: "Refusée",
      title: "Réalisation refusée",
      description: "Le Pilote a refusé cette tentative. Aucune transmission n'a été engagée.",
      headline: "Réalisation refusée",
      situation: "Le refus est enregistré. Aucune transmission n'a été engagée.",
      reminder: "Une nouvelle préparation peut être demandée. Elle ne réautorise pas celle-ci.",
      action: null,
      tone: "neutral",
    }, availableCount, reserves);
  }
  if (input.preEffectResume) {
    return view({
      kind: "pre_effect",
      badge: "Non démarrée",
      title: "Lancement de la réalisation",
      description: "L'autorisation reste enregistrée. Aucun agent n'a été créé.",
      headline: "La réalisation n'a pas démarré",
      situation: "L'autorisation reste enregistrée. Aucun agent n'a été créé.",
      reminder: "Reprendre cette tentative n'ouvre pas une seconde réalisation.",
      action: "resume",
      tone: "warn",
    }, availableCount, reserves);
  }
  if (input.stopObservedAt && input.terminalStatus === "cancelled") {
    return view({
      kind: "stopped",
      badge: "Arrêtée",
      title: "Réalisation interrompue",
      description: "L'arrêt est confirmé. Les restitutions déjà reçues restent consultables.",
      headline: "Arrêt confirmé",
      situation: "L'arrêt est observé. Les effets déjà produits restent. Ce n'est pas un rollback.",
      reminder: "Un arrêt confirmé se distingue d'un refus de mandat.",
      action: "refresh",
      tone: "warn",
    }, availableCount, reserves);
  }
  if (input.terminalStatus === "cancelled") {
    return view({
      kind: "confirm",
      badge: "Non confirmé",
      title: "Arrêt non confirmé",
      description: "Un statut annulé est observé. La confirmation de l'interruption n'est pas établie.",
      headline: "Arrêt non confirmé",
      situation: input.stopRequestedAt
        ? "La demande est enregistrée. Le fournisseur n'a pas confirmé l'arrêt."
        : "Le fournisseur signale une annulation. Elle n'est pas une demande du Pilote.",
      reminder: "Les effets déjà produits restent. Ce n'est pas un rollback.",
      action: "refresh",
      tone: "warn",
    }, availableCount, reserves);
  }
  if (input.terminalStatus === "error" || input.status === "FAILED") {
    return view({
      kind: "failed",
      badge: "En échec",
      title: "Réalisation en échec",
      description: "Une erreur terminale est enregistrée. Elle ne relance rien.",
      headline: "Échec établi",
      situation: "Une erreur terminale est enregistrée. Elle ne relance rien.",
      reminder: "Les restitutions disponibles restent consultables.",
      action: sdk ? "report" : "refresh",
      tone: "warn",
    }, availableCount, reserves);
  }
  if (finished(input)) {
    const complete = expectedComplete;
    const summary = finishedRestitutionSummary(input);
    const accessNote =
      input.currentAccessAuthorized === false && complete
        ? " L'accès courant à une pièce attendue n'est pas établi."
        : "";
    return view({
      kind: complete ? "finished_available" : "finished_partial",
      badge: complete ? "Terminée" : "Retour partiel",
      title: complete ? "Réalisation terminée" : "Réalisation terminée avec retour partiel",
      description: complete
        ? `La fin est observée. ${summary}. La conformité reste à qualifier.${accessNote}`
        : `La fin est observée. ${summary}.`,
      headline: complete ? "Retour technique disponible" : "Retour incomplet",
      situation: `Le run est terminé. ${summary}.`,
      reminder: complete
        ? "La conformité reste à qualifier."
        : expectationOpen
          ? "Une attente n'est pas établie. Le dossier reste consultable."
          : "Une pièce attendue manque encore.",
      action: complete ? "report" : "refresh",
      tone: complete ? "done" : "warn",
    }, availableCount, reserves);
  }
  if (input.stopRequestedAt && !input.stopObservedAt) {
    return view({
      kind: "stop_requested",
      badge: "Arrêt demandé",
      title: "Arrêt demandé",
      description: "La demande est enregistrée. L'arrêt n'est pas encore confirmé.",
      headline: "Arrêt demandé",
      situation: "La demande est enregistrée. L'arrêt n'est pas encore confirmé.",
      reminder: "Une seconde demande n'est pas proposée tant que la première n'est pas observée.",
      action: null,
      tone: "warn",
    }, availableCount, reserves);
  }
  const observationThin =
    input.observationState === "unavailable" || input.observationState === "suspended";
  const runKnown = Boolean(input.runId || input.ackReceivedAt || input.runObservedAt);
  if (
    input.status === "AMBIGUOUS" ||
    input.terminalStatus === "unknown" ||
    (observationThin && !runKnown)
  ) {
    return view({
      kind: "confirm",
      badge: "À confirmer",
      title: "État à confirmer",
      description: "L'observation est insuffisante. Cela n'établit ni la fin ni l'échec.",
      headline: "État à confirmer",
      situation: "L'observation est insuffisante. Cela n'établit ni la fin ni l'échec.",
      reminder: "Actualiser interroge la même tentative. Cela ne crée pas d'envoi.",
      action: "reconcile",
      tone: "warn",
    }, availableCount, reserves);
  }
  if (currentBlockage(input)) {
    return view({
      kind: "blocked",
      badge: "Bloquée",
      title: "Réalisation bloquée",
      description: "Un blocage actuel est observé. La tentative n'est pas terminée.",
      headline: "Blocage constaté",
      situation: "Un blocage actuel est observé. La tentative n'est pas terminée.",
      reminder: "Un blocage ancien, suivi d'une activité plus récente, ne maintient pas cet état.",
      action: "stop",
      tone: "warn",
    }, availableCount, reserves);
  }
  if (input.runId || input.ackReceivedAt || input.runObservedAt) {
    return view({
      kind: "running",
      badge: "En cours",
      title: "Réalisation en cours",
      description: "La prise en charge est observée. Le suivi est indépendant du navigateur.",
      headline: "Prise en charge observée",
      situation: input.mode === "SCRIPTED"
        ? "La prise en charge est observée dans le mode de qualification."
        : "La prise en charge est observée.",
      reminder: observationThin
        ? "L'observation est momentanément indisponible. Le dernier état établi reste une réalisation en cours."
        : "Une activité observée n'est pas une preuve de conformité.",
      action: "stop",
      tone: "done",
    }, availableCount, reserves);
  }
  if (!authorized(input)) {
    return view({
      kind: "launch",
      badge: "Préparée",
      title: "Lancement de la réalisation",
      description: "La tentative est préparée. L'autorisation n'est pas établie.",
      headline: "Tentative préparée",
      situation: "Aucune transmission n'est engagée.",
      reminder: "Une consultation ne constitue pas une autorisation.",
      action: null,
      tone: "neutral",
    }, availableCount, reserves);
  }
  return view({
    kind: "launch",
    badge: input.sendRequestedAt ? "Transmission" : "Autorisée",
    title: "Lancement de la réalisation",
    description: input.sendRequestedAt
      ? "Le contrat est transmis. La prise en charge n'est pas encore observée."
      : "L'autorisation est enregistrée. La transmission n'est pas encore établie.",
    headline: input.sendRequestedAt ? "Transmission demandée" : "Autorisation enregistrée",
    situation: input.sendRequestedAt
      ? "Le contrat est transmis. La prise en charge n'est pas encore observée."
      : "L'autorisation est enregistrée. La transmission n'est pas encore établie.",
    reminder: "La transmission n'est pas la prise en charge.",
    action: "stop",
    tone: "neutral",
  }, availableCount, reserves);
}

export function observedDuration(start: string | null | undefined, end: string | null | undefined): string | null {
  if (!start || !end) return null;
  const from = Date.parse(start);
  const to = Date.parse(end);
  if (!Number.isFinite(from) || !Number.isFinite(to) || to < from) return null;
  const totalSeconds = Math.round((to - from) / 1000);
  if (totalSeconds < 60) return "moins d'une minute";
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return seconds === 0 ? `${minutes} min` : `${minutes} min ${seconds} s`;
}

/**
 * Timestamp of the terminal fact of the observed run.
 * A refusal or failure recorded before a later takeover is not that end.
 */
export function terminalBound(input: Pick<FollowupSource, "observations" | "terminalStatus" | "status">): string | null {
  const observations = input.observations ?? [];
  let resumeAt = -1;
  observations.forEach((item, index) => {
    if (item.kind === "takeover" || item.kind === "resume") resumeAt = index;
  });
  const scoped = observations.slice(resumeAt + 1);
  const finishedNow = input.terminalStatus === "finished" || input.status === "COMPLETED";
  if (finishedNow) return scoped.find((item) => item.kind === "natural_end")?.observedAt ?? null;
  if (input.terminalStatus === "error" || input.status === "FAILED") {
    return [...scoped].reverse().find((item) => item.kind === "failure")?.observedAt ?? null;
  }
  if (input.terminalStatus === "cancelled") {
    return scoped.find((item) => item.kind === "stop_confirmed")?.observedAt ?? null;
  }
  return null;
}

/** Duration of the observed run. A later collection must not move the end. */
export function realizationDuration(input: FollowupSource): string | null {
  const start = input.runObservedAt ?? input.ackReceivedAt ?? null;
  const end = input.terminalObservedAt ?? input.stopObservedAt ?? null;
  return observedDuration(start, end);
}

function formatProviderDuration(durationMs: number): string {
  const totalSeconds = Math.max(0, Math.round(durationMs / 1000));
  if (totalSeconds < 60) return totalSeconds <= 1 ? "moins d'une minute" : `${totalSeconds} s`;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return seconds === 0 ? `${minutes} min` : `${minutes} min ${seconds} s`;
}

/** Studio bounds and, when reported, the provider duration. Collection time is not an end. */
export function durationCaption(input: FollowupSource): string | null {
  const studio = realizationDuration(input);
  const provider =
    typeof input.providerDurationMs === "number" && Number.isFinite(input.providerDurationMs)
      ? formatProviderDuration(input.providerDurationMs)
      : null;
  if (provider && studio) {
    return `Durée fournisseur : ${provider}. Durée observée par Studio : ${studio}.`;
  }
  if (studio) return `Durée observée par Studio : ${studio}. L'heure exacte de fin fournisseur n'est pas établie.`;
  if (provider) return `Durée fournisseur : ${provider}. Les bornes observées par Studio sont incomplètes.`;
  return null;
}

/** Contract texts already persisted. Observation codes are not accepted here. */
export function mandateRestrictionsFromContract(body: {
  stopConditions?: string[] | null;
  reversibilityLimits?: string[] | null;
  gitScope?: { restitutionFolderRule?: string | null } | null;
} | null | undefined): string[] {
  if (!body) return [];
  const folder = body.gitScope?.restitutionFolderRule?.trim();
  return [
    ...(body.stopConditions ?? []),
    ...(body.reversibilityLimits ?? []),
    ...(folder ? [folder] : []),
  ].map((item) => item.trim()).filter(Boolean);
}

export function mandateRestrictionGroups(body: {
  stopConditions?: string[] | null;
  reversibilityLimits?: string[] | null;
  gitScope?: { restitutionFolderRule?: string | null } | null;
} | null | undefined): Array<{ title: string; items: string[] }> {
  const items = (value: string[] | null | undefined) =>
    (value ?? []).map((item) => item.trim()).filter(Boolean);
  const groups: Array<{ title: string; items: string[] }> = [];
  const stop = items(body?.stopConditions);
  const folder = body?.gitScope?.restitutionFolderRule?.trim();
  const reverse = items(body?.reversibilityLimits);
  if (stop.length > 0) groups.push({ title: "Conditions d'arrêt", items: stop });
  if (folder) groups.push({ title: "Restrictions Git", items: [folder] });
  if (reverse.length > 0) groups.push({ title: "Réversibilité", items: reverse });
  return groups;
}

/** Pilot-facing mandate line. The list is selected by provenance, not by spelling. */
export function mandateRestrictionLine(restrictions: string[] | null | undefined): string {
  const business = (restrictions ?? []).map((item) => item.trim()).filter(Boolean);
  if (business.length === 0) return "Aucune restriction de mandat distincte des diagnostics opérationnels.";
  return business.join(" · ");
}

export function operationalDiagnosticsOf(input: Pick<FollowupSource, "operationalDiagnostics" | "limits">): string[] {
  return (input.operationalDiagnostics ?? input.limits ?? []).map((item) => item.trim()).filter(Boolean);
}

/** Collection rereads the same attempt. It is not a launch, a stop, or a reconciliation. */
export function followupCollects(kind: FollowupKind): boolean {
  return kind === "finished_available" || kind === "finished_partial" || kind === "stopped" || kind === "failed";
}

function iconForKind(kind: string | null | undefined): string {
  if (kind === "blockage" || kind === "failure") return "alert";
  if (kind === "natural_end" || kind === "stop_confirmed") return "check";
  if (kind === "stop_requested" || kind === "stop_unconfirmed") return "alert";
  if (kind === "takeover" || kind === "resume") return "activity";
  if (kind === "observation_gap") return "circle";
  return "activity";
}

export function significantFollowupEvent(event: FollowupEvent): boolean {
  return event.significant === true || /^(Fin du run|Échec du run|Rapport original reçu|Review Handoff collecté|Productions Git observées)/.test(event.summary);
}

export function projectFollowupEvents(input: FollowupSource): FollowupEvent[] {
  const events: FollowupEvent[] = (input.observations ?? []).map((item) => ({
    at: item.observedAt ?? null,
    source: item.source ?? "Studio",
    summary: item.summary,
    detail: item.detail ?? null,
    icon: item.icon ?? iconForKind(item.kind),
    phase: item.phase ?? null,
    significant: item.kind === "natural_end" || item.kind === "failure" || item.kind === "stop_confirmed",
  }));
  const hasNaturalEnd = (input.observations ?? []).some((item) => item.kind === "natural_end");
  const finishedNow = input.terminalStatus === "finished" || input.status === "COMPLETED";
  if (finishedNow && !hasNaturalEnd) {
    events.push({
      at: input.terminalObservedAt ?? null,
      source: "Studio",
      summary: input.terminalObservedAt
        ? "Fin du run enregistrée."
        : "Fin du run enregistrée. Son instant exact n'est pas horodaté.",
    });
  } else if (input.terminalStatus === "error" && !(input.observations ?? []).some((item) => item.kind === "failure")) {
    events.push({
      at: input.terminalObservedAt ?? null,
      source: "Studio",
      summary: "Échec du run enregistré. Son instant exact n'est pas horodaté.",
    });
  }
  if (input.reportReceivedAt) {
    events.push({ at: input.reportReceivedAt, source: "SDK", summary: "Rapport original reçu." });
  }
  if (input.handoffCollectedAt) {
    events.push({ at: input.handoffCollectedAt, source: "Git", summary: "Review Handoff collecté." });
  }
  if (input.productionsObservedAt) {
    events.push({ at: input.productionsObservedAt, source: "Git", summary: "Productions Git observées." });
  }
  const ordered = events
    .map((event, index) => ({ event, index }))
    .sort((a, b) => {
      const left = a.event.at ? Date.parse(a.event.at) : Number.POSITIVE_INFINITY;
      const right = b.event.at ? Date.parse(b.event.at) : Number.POSITIVE_INFINITY;
      if (left !== right) return left - right;
      return a.index - b.index;
    })
    .map((item) => item.event);
  const distinct: FollowupEvent[] = [];
  for (const event of ordered) {
    const previous = distinct[distinct.length - 1];
    if (previous && previous.summary === event.summary && previous.source === event.source) continue;
    distinct.push(event);
  }
  return distinct;
}

export function formatFollowupTime(value: string | null): string {
  if (!value) return "instant non établi";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "instant non établi";
  return new Intl.DateTimeFormat("fr-FR", {
    timeZone: "Europe/Paris",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).format(date);
}
