/**
 * Business wording for the realization journey.
 * Presentation only: enums, persistence and authority stay unchanged.
 */

import {
  HANDOFF_MAX_BYTES,
  MANIFEST_MAX_BYTES,
  RESTITUTION_HANDOFF_HEADINGS,
  RESTITUTION_MANIFEST_SHAPE,
  RESTITUTION_SDK_REPORT_SHAPE,
  SDK_REPORT_MAX_BYTES,
  restitutionFormatMarkdown,
} from "@/domains/execution/restitution-format";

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

export { attemptSituation } from "@/domains/execution/attempt-observation";

export function attemptStatusLabel(status: string | null | undefined): string {
  if (!status) return "État non indiqué";
  return ATTEMPT_STATUS[status] ?? "État à confirmer";
}

/** Register line. An observed finish is not a conformity verdict. */
export function registerActivityLabel(
  summary: string | null | undefined,
  status: string | null | undefined,
): string {
  const text = (summary ?? "").trim();
  const observed = text.match(/^SDK_OBSERVED_([A-Za-z0-9_]+)$/);
  if (observed) {
    const kind = observed[1].toLowerCase();
    if (kind === "finished" || kind === "completed") return "Exécution observée comme terminée";
    if (kind === "failed") return "Exécution observée comme non aboutie";
    if (kind === "stopped" || kind === "cancelled") return "Exécution observée comme arrêtée";
    return "Exécution observée";
  }
  if (!text || text.length > 80 || /[A-Z]{2,}_/.test(text)) return attemptStatusLabel(status);
  return text;
}

const STORED_GIT_SCOPE_DIAGNOSTICS = new Set([
  "GIT_UNKNOWN",
  "GIT_DESTINATION_ABSENT",
  "GIT_DESTINATION_CONTRADICTORY",
  "GIT_EFFECT_UNKNOWN",
  "GIT_NOT_AUTHORIZED",
  "GIT_BASE_SHA_INVALID",
  "GIT_BASE_UNRESOLVED",
  "GIT_FOLDER_RULE_INVALID",
]);

/** Stored readiness may still name a former Git gate. It no longer conditions execution. */
export function currentExecutionDiagnostics(reasons: string[] | null | undefined): string[] {
  return (reasons ?? []).filter(
    (reason) => reason !== "SOURCES_INSUFFICIENT" && !STORED_GIT_SCOPE_DIAGNOSTICS.has(reason),
  );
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
  gitEffect?: "read" | "mutate" | "none" | null;
  publicationOps?: string[] | null;
  authorityGap?: string | null;
} | null | undefined): string {
  if (!scope) return "Le contrat n'indique pas de dépôt.";
  if (scope.determinantUnknown) return "Le contrat n'établit pas encore le besoin Git.";
  const name = scope.repositoryFullName?.trim();
  const opsKnown = scope.publicationOps !== undefined && scope.publicationOps !== null;
  const ops = scope.publicationOps ?? [];
  if (!name) {
    return scope.required
      ? "Le contrat indique un besoin Git sans nommer de dépôt."
      : "Le contrat n'exige pas Git.";
  }
  if (scope.gitEffect === "read") {
    return `Dépôt indiqué : ${name}. Le contrat décrit une consultation.`;
  }
  if (scope.gitEffect === "mutate" || scope.businessMutation) {
    const planned = opsKnown
      ? ops.length > 0
        ? ` Opérations prévues : ${ops.join(", ")}.`
        : " Aucune opération de publication n'est prévue."
      : " Les opérations prévues ne sont pas établies.";
    return `Dépôt indiqué : ${name}. Le contrat décrit une modification.${planned}`;
  }
  if (ops.length > 0) {
    return `Dépôt indiqué : ${name}. Opérations indiquées : ${ops.join(", ")}.`;
  }
  if (!opsKnown) return `Dépôt indiqué : ${name}. Les opérations prévues ne sont pas établies.`;
  return `Dépôt indiqué : ${name}. Aucune opération de publication n'est prévue.`;
}

/** Reading aid for the three known restitutions. The stored sentence remains the opposable text. */
export function restitutionReading(kind: "sdk" | "handoff" | "git"): { title: string; points: string[] } {
  if (kind === "sdk") {
    return {
      title: "Rapport SDK",
      points: [
        "Résultat de la réalisation, avec le retour original.",
        "Identification du projet, du contrat, de la version, de l'empreinte et de la tentative.",
        "Réalisé, non réalisé, verdict et atteinte du résultat attendu.",
        "Tests exécutés, échecs, tests non exécutés et motifs.",
        "Blocages, écarts, réserves et limites des preuves.",
        "Ne pas inventer un test, une preuve ou une publication.",
      ],
    };
  }
  if (kind === "handoff") {
    return {
      title: "Review Handoff produit",
      points: [
        "Revue détaillée proportionnée à la mission.",
        "Objectif, périmètre, sources, travaux réalisés et non réalisés.",
        "Fichiers, diffs, commandes, tests et preuves.",
        "Écarts, blocages, réserves et dette.",
        "Une rubrique absente ou non applicable est indiquée.",
      ],
    };
  }
  return {
    title: "Productions Git",
    points: [
      "Productions versionnables dans le périmètre autorisé.",
      "Référence exacte d'un artefact qui reste dans son outil.",
      "Branche, commit et push sont autorisables, pas exécutés d'office.",
      "Aucun autre distant, aucune branche protégée, aucune pull request, aucun merge, aucun force-push.",
      "Le manifeste identifie chaque élément. Le rapport porte sa référence.",
    ],
  };
}

/** Structured reading of the current v1 format only. A different stored text is not rewritten. */
export function restitutionFormatReading(text: string | null | undefined): {
  sections: Array<{ title: string; points: string[] }>;
} | null {
  if (!text?.trim() || text.trim() !== restitutionFormatMarkdown().trim()) return null;
  return {
    sections: [
      {
        title: "Rapport SDK",
        points: [
          `${RESTITUTION_SDK_REPORT_SHAPE.format} ${RESTITUTION_SDK_REPORT_SHAPE.version}`,
          "Le SDK ne garantit pas une sortie JSON native. Le retour original est conservé.",
        ],
      },
      { title: "Champs obligatoires", points: [...RESTITUTION_SDK_REPORT_SHAPE.required] },
      { title: "Champs optionnels", points: [...RESTITUTION_SDK_REPORT_SHAPE.optional] },
      {
        title: "Références Git",
        points: ["repository", "branchUsed", "workSha", "handoffCommitSha", "handoffPath", "manifestPath"],
      },
      {
        title: "Listes",
        points: ["done", "notDone", "testsRun", "testsFailed", "testsNotRun", "blockers", "reserves", "limits", "absences"],
      },
      {
        title: "Manifeste",
        points: [`${RESTITUTION_MANIFEST_SHAPE.format} ${RESTITUTION_MANIFEST_SHAPE.version}`, ...RESTITUTION_MANIFEST_SHAPE.entry],
      },
      { title: "Review Handoff", points: [...RESTITUTION_HANDOFF_HEADINGS] },
      {
        title: "Limites",
        points: [
          `Rapport ${SDK_REPORT_MAX_BYTES} octets`,
          `Manifeste ${MANIFEST_MAX_BYTES} octets`,
          `Handoff ${HANDOFF_MAX_BYTES} octets`,
          "Un dépassement refuse le texte. Il ne le tronque pas.",
        ],
      },
    ],
  };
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

export type InstructionReferenceGroup = "required" | "context";

export type InstructionReference = {
  group: InstructionReferenceGroup;
  label: string;
  text: string;
};

const INSTRUCTION_REFERENCE_LINE =
  /^(Sources nécessaires à la réalisation|Sources consultées par Nora|Lectures partielles|Découvertes non lues)\s*:\s*(.*)$/;

/**
 * Presentation only. The stored instruction is not rewritten.
 * A line is folded only when its label identifies a source inventory.
 * A rule that merely mentions a source stays in the mission.
 */
export function presentInstructionReading(raw: string | null | undefined): {
  mission: string;
  references: InstructionReference[];
} {
  const lines = (raw ?? "").split("\n");
  const mission: string[] = [];
  const references: InstructionReference[] = [];
  for (const line of lines) {
    const match = INSTRUCTION_REFERENCE_LINE.exec(line.trim());
    if (!match) {
      mission.push(line);
      continue;
    }
    const label = match[1] ?? "";
    references.push({
      group: label.startsWith("Sources nécessaires") ? "required" : "context",
      label,
      text: (match[2] ?? "").trim() || line.trim(),
    });
  }
  return { mission: mission.join("\n").trim(), references };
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
    .replace(/\bAMBIGUOUS\b/g, "non confirmé")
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
  return null;
}

export type DecisionAttempt = {
  attemptId: string;
  status: string;
  fingerprint: string;
  decisionId: string | null;
  live?: {
    runId?: string | null;
    agentId?: string | null;
    sendRequestedAt?: string | null;
  } | null;
  plan: {
    contractId: string;
    contractVersion: number;
    effectProviderMode?: string | null;
  };
};

export type DecisionContractIdentity = {
  id: string;
  version: number;
  fingerprint: string;
};

function effectMayHaveStarted(attempt: DecisionAttempt): boolean {
  return Boolean(
    attempt.decisionId ||
      attempt.live?.runId ||
      attempt.live?.agentId ||
      attempt.live?.sendRequestedAt,
  );
}

/**
 * One persisted PREPARED attempt can be authorized again after reload.
 * Zero or several matches stay unresolved: the Pilot must not inherit another contract.
 */
export function preEffectResumeOpen(attempt: {
  status: string;
  live?: {
    agentId?: string | null;
    runId?: string | null;
    preEffectRefusal?: {
      effectEstablished?: boolean;
      resumeOpen?: boolean;
      phase?: string;
      source?: string;
    } | null;
  } | null;
}): boolean {
  const refusal = attempt.live?.preEffectRefusal;
  return (
    attempt.status === "AMBIGUOUS" &&
    refusal?.effectEstablished === false &&
    refusal?.resumeOpen === true &&
    refusal?.phase === "before_agent" &&
    (refusal?.source === "SDK_PHASE" || refusal?.source === "HISTORICAL_STORE_CORRELATION") &&
    !attempt.live?.agentId &&
    !attempt.live?.runId
  );
}

export function resumablePreparedAttempt(
  attempts: DecisionAttempt[],
  contract: DecisionContractIdentity,
): DecisionAttempt | null {
  const matches = attempts.filter(
    (attempt) =>
      attempt.plan.contractId === contract.id &&
      attempt.plan.contractVersion === contract.version &&
      attempt.fingerprint === contract.fingerprint &&
      attempt.status === "PREPARED" &&
      !effectMayHaveStarted(attempt),
  );
  return matches.length === 1 ? matches[0] : null;
}

export function existingAttemptBlocksNewPreparation(
  attempts: DecisionAttempt[],
  contractId: string,
): boolean {
  return attempts.some(
    (attempt) =>
      attempt.plan.contractId === contractId &&
      ["COMPLETED", "AUTHORIZED", "DISPATCHED", "PREPARED", "AMBIGUOUS"].includes(attempt.status),
  );
}

/** Closing the dialog releases only a preparation opened in this consultation. */
export function consultationDismissReleases(origin: "fresh" | "resume" | null): boolean {
  return origin === "fresh";
}

export function contractTransmissionNote(decisionPending: boolean): string {
  if (decisionPending) {
    return "La décision n'est pas encore donnée. Le contrat inspecté reste la seule instruction.";
  }
  return "La transmission n'est pas encore demandée. Le contrat inspecté reste la seule instruction.";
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
