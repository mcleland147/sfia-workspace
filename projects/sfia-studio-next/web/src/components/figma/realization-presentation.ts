/**
 * Business wording for the realization journey.
 * Presentation only: enums, persistence and authority stay unchanged.
 */

const CONTRACT_STATUS: Record<string, string> = {
  DRAFT: "En préparation",
  READY: "Prêt à réaliser",
  NEEDS_REVISION: "À compléter",
};

const ATTEMPT_STATUS: Record<string, string> = {
  PREPARED: "En attente de votre décision",
  AUTHORIZED: "Autorisation donnée",
  DISPATCHED: "Lancement demandé",
  COMPLETED: "Réalisation terminée",
  CANCELLED: "Réalisation refusée",
  FAILED: "La réalisation n'a pas abouti",
  AMBIGUOUS: "État à confirmer",
  CONFLICT: "Une autre action a déjà été engagée",
  REQUIRES_REQUALIFICATION: "Contrat à réexaminer",
};

const BLOCKED_REASON: Record<string, string> = {
  DOCUMENT_INCOMPLETE: "Le contrat n'est pas encore complet.",
  CONTRACT_NOT_ESTABLISHED: "La mission de réalisation n'est pas encore établie.",
  CRITERIA_ABSENT: "Les critères d'acceptation ne sont pas encore établis.",
  GIT_UNKNOWN: "Le besoin d'un dépôt n'est pas encore établi.",
  SOURCES_INSUFFICIENT: "Les sources ne suffisent pas encore à préparer la réalisation.",
  COMMON_OBLIGATIONS_ABSENT: "Les obligations de restitution ne sont pas au contrat. Reprenez-le avec Nora.",
  GIT_DESTINATION_ABSENT: "La destination Git de restitution n'est pas établie.",
  GIT_DESTINATION_CONTRADICTORY: "La destination Git est contradictoire.",
  GIT_EFFECT_UNKNOWN: "Le besoin Git est établi, mais la mission ne dit pas s'il s'agit d'une lecture ou d'une modification.",
  GIT_NOT_AUTHORIZED: "Le dépôt n'est plus rattaché, actif ou lisible pour ce projet.",
  GIT_BASE_SHA_INVALID: "La référence de base n'a pas de SHA qualifié.",
  GIT_BASE_UNRESOLVED: "La référence de base ne se résout plus.",
  GIT_FOLDER_RULE_INVALID: "La règle de dossier de restitution n'est pas sûre.",
};

const INTERVENTION_STATUS: Record<string, string> = {
  OPEN: "Ouverte",
  CLOSED: "Close",
};

export function attemptTone(
  status: string | null | undefined,
): "done" | "refused" | "waiting" | "engaged" | "confirm" {
  if (status === "COMPLETED") return "done";
  if (status === "CANCELLED") return "refused";
  if (status === "PREPARED" || status === "REQUIRES_REQUALIFICATION") return "waiting";
  if (status === "AUTHORIZED" || status === "DISPATCHED") return "engaged";
  return "confirm";
}

export function logicalContractHead<
  T extends { version: number; status: string; body: { title: string } },
>(all: T[], visible: T[]): {
  current: T | undefined;
  currentVisible: boolean;
  visibleCount: number;
  totalCount: number;
} {
  const current = [...all].sort((a, b) => b.version - a.version)[0];
  return {
    current,
    currentVisible: !!current && visible.some((item) => item.version === current.version),
    visibleCount: visible.length,
    totalCount: all.length,
  };
}

export function interventionStatusLabel(status: string | null | undefined): string {
  if (!status) return "État non indiqué";
  return INTERVENTION_STATUS[status] ?? "État à confirmer";
}

export function currentVersionsByKey(
  contracts: Array<{ contractKey: string; version: number }>,
): Map<string, number> {
  const versions = new Map<string, number>();
  for (const contract of contracts) {
    versions.set(
      contract.contractKey,
      Math.max(versions.get(contract.contractKey) ?? 0, contract.version),
    );
  }
  return versions;
}

export function contractStatusLabel(status: string | null | undefined): string {
  if (!status) return "État non indiqué";
  return CONTRACT_STATUS[status] ?? "État à confirmer";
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

export function attemptStatusLabel(status: string | null | undefined): string {
  if (!status) return "État non indiqué";
  return ATTEMPT_STATUS[status] ?? "État à confirmer";
}

export function blockedReasonLabel(reason: string): string {
  if (reason.startsWith("UNKNOWN_RESTRICTIONS:")) {
    return "Une restriction déterminante n'est pas encore levée.";
  }
  return BLOCKED_REASON[reason] ?? "Un élément nécessaire n'est pas encore établi.";
}

export function gitScopeLabel(scope: {
  required: boolean;
  determinantUnknown?: boolean;
  repositoryFullName?: string | null;
  restitutionFolderRule?: string | null;
  businessMutation?: boolean;
} | null | undefined): string {
  if (!scope) return "La destination Git n'est pas au contrat.";
  if (scope.determinantUnknown) return "Le besoin Git de la mission n'est pas encore établi.";
  const name = scope.repositoryFullName?.trim();
  if (!name) return "Le dépôt autorisé rattaché au projet n'est pas établi.";
  const mutation = "businessMutation" in scope && scope.businessMutation;
  return mutation
    ? `Dépôt autorisé : ${name}. La mission modifie ce dépôt. Cursor choisit la branche et les chemins dans ce dépôt.`
    : `Dépôt autorisé : ${name}. La mission ne modifie pas ce dépôt. La restitution est publiée dans ce dépôt.`;
}

/** Maps a known technical message to a sentence the Pilot can act on. */
export function pilotRealizationMessage(raw: string | null | undefined): string {
  const text = (raw ?? "").trim();
  if (!text) {
    return "Cette action n'a pas pu être menée. Consultez le contrat, puis recommencez si vous souhaitez décider.";
  }
  if (/qualification a changé|Qualification inspectée|nouvel examen|REQUIRES_REQUALIFICATION/i.test(text)) {
    return "Le contrat doit être réexaminé. De nouveaux éléments ont été pris en compte depuis votre dernière consultation.";
  }
  if (/tentative préparatoire existe déjà/i.test(text)) {
    return "Une décision est déjà en attente sur ce contrat. Terminez-la, ou fermez la consultation, avant d'en préparer une autre.";
  }
  if (/Version historique/i.test(text)) {
    return "Cette version est conservée pour consultation. Elle ne peut plus être réalisée.";
  }
  if (/workspace|Racine workspace/i.test(text)) {
    return "L'espace de travail nécessaire à cette réalisation n'est pas disponible pour le moment.";
  }
  if (/D\d|SDK|dispatch|fingerprint|correlationKey|PAYLOAD|READY/i.test(text)) {
    return "Cette action n'a pas pu être menée. Consultez le contrat, puis recommencez si vous souhaitez décider.";
  }
  return "Cette action n'a pas pu être menée. Le motif exact reste dans les détails de diagnostic.";
}

/** Known technical fragments the Pilot must still be able to understand. */
export function presentPilotProse(raw: string | null | undefined): string {
  const text = (raw ?? "").trim();
  if (!text) return "";
  return text
    .replace(
      /claim fence invalid/gi,
      "Studio ne peut plus garantir que cette action correspond à la réalisation autorisée. La réalisation doit être arrêtée.",
    )
    .replace(
      /\bAMBIGUOUS\b/g,
      "L'état de la réalisation ne peut pas encore être confirmé. Une vérification est nécessaire.",
    )
    .replace(
      /pas de rollback automatique[^.]*/gi,
      "Les modifications réalisées ne seront pas automatiquement annulées",
    )
    .replace(/D4:document:\S+/g, "Document de référence — titre indisponible");
}

export function attemptActivityLabel(
  summary: string | null | undefined,
  version: number,
): string {
  if (!summary || /SCRIPTED|LIVE|fingerprint|rctr_|efx_/i.test(summary)) {
    return `Version ${version}`;
  }
  return summary;
}

export function terminalLabel(status: string | null | undefined): string {
  if (status === "finished") return "Terminée";
  if (status === "error") return "Interrompue";
  if (status === "cancelled") return "Annulée";
  if (!status) return "En attente";
  return "État à confirmer";
}

export function contractLaunchBlocked(body: {
  acceptance?: {
    commonObligations?: {
      sdkReport?: string;
      reviewHandoff?: string;
      gitProductions?: string;
    } | null;
  } | null;
  gitScope?: {
    repositoryFullName?: string | null;
    determinantUnknown?: boolean;
    contradictory?: boolean;
    authorityGap?: string | null;
  } | null;
} | null | undefined): string | null {
  const obligations = body?.acceptance?.commonObligations;
  if (!obligations?.sdkReport || !obligations.reviewHandoff || !obligations.gitProductions) {
    return "Les obligations de restitution de cette version ne sont pas applicables.";
  }
  const git = body?.gitScope;
  if (!git?.repositoryFullName || git.determinantUnknown || git.contradictory || git.authorityGap) {
    return "Le mandat Git de cette version n'est plus applicable.";
  }
  return null;
}

export function authorizationOutcome(input: {
  refused?: boolean;
  dispatchStatus?: string | null;
  attemptStatus?: string | null;
  mode?: string | null;
}): string {
  if (input.refused) {
    return "Vous avez refusé cette réalisation. Aucune action n'a été lancée.";
  }
  const status = input.dispatchStatus ?? input.attemptStatus ?? "";
  if (status === "FAILED") {
    return "Votre autorisation est enregistrée. La transmission n'a pas abouti. Aucune prise en charge n'est établie.";
  }
  if (status === "AMBIGUOUS") {
    return "Votre autorisation est enregistrée. L'état de la transmission est incertain. Aucun nouvel envoi n'est lancé.";
  }
  if (status === "COMPLETED" && input.mode === "SCRIPTED") {
    return "La transmission a été remise au mode de qualification. La prise en charge Cursor réelle n'est pas observée.";
  }
  if (status === "COMPLETED") {
    return "La transmission est terminée. Sa conformité n'est pas établie par ce seul achèvement.";
  }
  if (status === "DISPATCHED") {
    return "La transmission a été demandée. La prise en charge n'est pas encore observée.";
  }
  if (status === "AUTHORIZED") {
    return "Votre autorisation est enregistrée. La transmission n'est pas encore établie.";
  }
  return "Votre autorisation est enregistrée.";
}
