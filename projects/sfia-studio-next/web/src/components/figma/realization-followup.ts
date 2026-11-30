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

export type FollowupAction = "stop" | "reconcile" | "refresh" | "report" | "resume";

export type FollowupObservation = {
  summary: string;
  source?: string | null;
  observedAt?: string | null;
  mode?: string | null;
};

export type FollowupSource = {
  status?: string | null;
  mode?: string | null;
  runId?: string | null;
  agentId?: string | null;
  sendRequestedAt?: string | null;
  ackReceivedAt?: string | null;
  runObservedAt?: string | null;
  stopRequestedAt?: string | null;
  stopObservedAt?: string | null;
  terminalStatus?: string | null;
  observationState?: string | null;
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
};

export type RealizationFollowupView = {
  kind: FollowupKind;
  badge: string;
  headline: string;
  situation: string;
  reminder: string;
  action: FollowupAction | null;
  availableCount: number;
  reserves: string[];
};

const AVAILABLE = new Set(["received", "accessible", "publication_observed", "format_incomplete"]);

function available(value: string | null | undefined): boolean {
  return AVAILABLE.has(value ?? "");
}

function blocked(input: FollowupSource): boolean {
  return (input.observations ?? []).some((item) => /blocage constat/i.test(item.summary));
}

function finished(input: FollowupSource): boolean {
  return input.terminalStatus === "finished" || input.status === "COMPLETED";
}

export function projectRealizationFollowup(input: FollowupSource): RealizationFollowupView {
  const sdk = available(input.sdkAvailability);
  const handoff = available(input.handoffAvailability);
  const productions = available(input.productionsAvailability);
  const availableCount = [sdk, handoff, productions].filter(Boolean).length;
  const reserves = [input.sdkReason, input.handoffReason, input.productionsReason, input.interpretation]
    .filter((item): item is string => Boolean(item));

  if (input.preEffectResume) {
    return {
      kind: "pre_effect",
      badge: "Non démarrée",
      headline: "La réalisation n'a pas démarré",
      situation: "L'autorisation reste enregistrée. Aucun agent n'a été créé.",
      reminder: "Reprendre cette tentative n'ouvre pas une seconde réalisation.",
      action: "resume",
      availableCount,
      reserves,
    };
  }
  if (input.stopObservedAt && input.terminalStatus === "cancelled") {
    return {
      kind: "stopped",
      badge: "Arrêtée",
      headline: "Arrêt confirmé",
      situation: "L'arrêt est observé. Les effets déjà produits restent.",
      reminder: "Un arrêt confirmé n'est pas un refus de mandat.",
      action: "refresh",
      availableCount,
      reserves,
    };
  }
  if (input.terminalStatus === "error" || input.status === "FAILED") {
    return {
      kind: "failed",
      badge: "En échec",
      headline: "Échec établi",
      situation: "Une erreur terminale est enregistrée. Elle ne relance rien.",
      reminder: "Les restitutions disponibles restent consultables.",
      action: sdk ? "report" : "refresh",
      availableCount,
      reserves,
    };
  }
  if (finished(input)) {
    const complete = availableCount === 3;
    return {
      kind: complete ? "finished_available" : "finished_partial",
      badge: complete ? "Terminée" : "Terminée · retour partiel",
      headline: complete ? "Retour technique disponible" : "Retour incomplet",
      situation: complete
        ? "La fin du run est observée. Les trois restitutions sont disponibles."
        : "La fin du run est observée. Une ou plusieurs restitutions manquent encore.",
      reminder: complete
        ? "Disponible ne signifie pas conforme. La qualification du résultat reste hors de cette vue."
        : "Actualiser la collecte relit la même tentative. Cela ne crée pas de run.",
      action: complete ? "report" : "refresh",
      availableCount,
      reserves,
    };
  }
  if (input.stopRequestedAt && !input.stopObservedAt) {
    return {
      kind: "stop_requested",
      badge: "STOP demandé",
      headline: "Arrêt demandé",
      situation: "La demande est enregistrée. L'arrêt n'est pas encore confirmé.",
      reminder: "Une seconde demande n'est pas proposée tant que la première n'est pas observée.",
      action: null,
      availableCount,
      reserves,
    };
  }
  if (
    input.observationState === "unavailable" ||
    input.observationState === "suspended" ||
    input.status === "AMBIGUOUS" ||
    input.terminalStatus === "unknown"
  ) {
    return {
      kind: "confirm",
      badge: "À confirmer",
      headline: "État à confirmer",
      situation: "L'observation est insuffisante. Cela n'établit ni la fin ni l'échec.",
      reminder: "Réconcilier interroge la même tentative.",
      action: "reconcile",
      availableCount,
      reserves,
    };
  }
  if (blocked(input)) {
    return {
      kind: "blocked",
      badge: "Bloquée",
      headline: "Blocage constaté",
      situation: "Un blocage est observé. La tentative n'est pas terminée.",
      reminder: "Le blocage n'est pas une fin de run.",
      action: "stop",
      availableCount,
      reserves,
    };
  }
  if (input.runId || input.ackReceivedAt || input.runObservedAt) {
    return {
      kind: "running",
      badge: "En cours",
      headline: "Prise en charge observée",
      situation:
        input.mode === "SCRIPTED"
          ? "La prise en charge est observée dans le mode de qualification."
          : "La prise en charge est observée.",
      reminder: "Une activité observée n'est pas une preuve de conformité.",
      action: "stop",
      availableCount,
      reserves,
    };
  }
  return {
    kind: "launch",
    badge: input.sendRequestedAt ? "Transmission en cours" : "Autorisée",
    headline: input.sendRequestedAt ? "Transmission demandée" : "Autorisation enregistrée",
    situation: input.sendRequestedAt
      ? "Le contrat est transmis. La prise en charge n'est pas encore observée."
      : "L'autorisation est enregistrée. La transmission n'est pas encore établie.",
    reminder: "La transmission n'est pas la prise en charge.",
    action: "stop",
    availableCount,
    reserves,
  };
}

export function observedDuration(start: string | null | undefined, end: string | null | undefined): string | null {
  if (!start || !end) return null;
  const from = Date.parse(start);
  const to = Date.parse(end);
  if (!Number.isFinite(from) || !Number.isFinite(to) || to < from) return null;
  const minutes = Math.round((to - from) / 60000);
  if (minutes < 1) return "moins d'une minute";
  return `${minutes} min`;
}
