import { restitutionFormatMarkdown } from "./restitution-format";
import { gitArtifactExpectation } from "./git-mandate";
import type { TechnicalContractBody } from "./types";

/**
 * Canonical restitution obligations (C1).
 * Studio writes these texts. Nora's criteria and proofs stay beside them.
 * A client-supplied paraphrase is not accepted as the obligation.
 */
/** Version of the canonical restitution texts. Historical contracts omit it. */
export const RESTITUTION_FORMAT_VERSION = "v1";
export const STABLE_RESTITUTION_FORMAT = "stable";

export const STABLE_SDK_REPORT =
  "Rapport SDK obligatoire : compte rendu opérationnel original, reçu et conservé par Studio.";
export const STABLE_REVIEW_HANDOFF =
  "Review Handoff produit obligatoire : dossier détaillé publié sur Git dans le mandat autorisé. Ce n'est pas un livrable projet.";

export function stableGitProductionsText(
  scope: TechnicalContractBody["gitScope"],
): string {
  if (scope?.businessMutation === false) {
    return "Productions Git : non prévues. Aucune publication métier artificielle. Le Review Handoff n'est pas un livrable projet.";
  }
  if (scope?.businessMutation === true) {
    return "Productions Git : publier les livrables projet créés ou modifiés, dans le mandat autorisé. Le Review Handoff seul ne satisfait pas cette obligation.";
  }
  const expectation = gitArtifactExpectation(scope);
  if (expectation === "not_planned") {
    return "Productions Git : non prévues. Aucune publication métier artificielle. Le Review Handoff n'est pas un livrable projet.";
  }
  if (expectation === "expected") {
    return "Productions Git : publier les livrables projet créés ou modifiés, dans le mandat autorisé. Le Review Handoff seul ne satisfait pas cette obligation.";
  }
  return "Productions Git : seulement si la mission crée ou modifie un livrable projet. Ne pas publier un livrable artificiel. Le Review Handoff seul ne satisfait pas cette obligation.";
}

/** Studio writes the three stable obligations once. It does not rewrite a v1 body. */
export function materializeStableRestitution(body: TechnicalContractBody): TechnicalContractBody {
  const current = body.acceptance.commonObligations;
  if (current?.formatVersion === RESTITUTION_FORMAT_VERSION || current?.formatVersion === STABLE_RESTITUTION_FORMAT) {
    return body;
  }
  return {
    ...body,
    acceptance: {
      ...body.acceptance,
      commonObligations: {
        formatVersion: STABLE_RESTITUTION_FORMAT,
        sdkReport: STABLE_SDK_REPORT,
        reviewHandoff: STABLE_REVIEW_HANDOFF,
        gitProductions: stableGitProductionsText(body.gitScope),
      },
    },
  };
}

export function stableObligationsMatch(
  obligations: TechnicalContractBody["acceptance"]["commonObligations"],
  scope: TechnicalContractBody["gitScope"],
): boolean {
  if (!obligations || obligations.formatVersion !== STABLE_RESTITUTION_FORMAT) return false;
  return (
    obligations.sdkReport === STABLE_SDK_REPORT &&
    obligations.reviewHandoff === STABLE_REVIEW_HANDOFF &&
    obligations.gitProductions === stableGitProductionsText(scope)
  );
}

export const COMMON_RESTITUTION_OBLIGATIONS = {
  sdkReport:
    "Rapport SDK v1, dans la réponse finale, en conservant le retour original. Le SDK ne garantit pas ce schéma : Cursor le produit s'il le peut. Identification : projet, intervention, contrat, version, empreinte, tentative et références SDK. Les identités de tentative viennent de Studio au lancement. Résultat : résumé, réalisé, non réalisé, verdict déclaré, résultat attendu atteint, partiel ou non atteint. Vérifications : tests exécutés, résultats, échecs, tests non exécutés et motifs. Blocages résolus et persistants, écarts, réserves, limites des preuves. Publication : dépôt, branche utilisée, référence et SHA de base observés s'ils s'appliquent, SHA de travail, état réel. Références : commit et chemin du Review Handoff, commit et chemin du manifeste, productions immuables, pièces déterminantes, absences avec motif. Ne pas inventer un test, une preuve ou une publication.",
  reviewHandoff:
    "Review Handoff produit v1, en Markdown, proportionné à la mission. Rubriques : identification ; objectif et périmètre autorisé ; sources consultées ; travaux réalisés ; travaux non réalisés ; créations, modifications, déplacements et suppressions ; contenus ou références immuables ; diffs et sections modifiées ; commandes et vérifications ; tests, résultats, échecs et scénarios non exécutés ; preuves, captures originales et journaux ; productions externes et références natives ; écarts ; blocages, réserves et risques ; dette et condition de sortie ; informations Git et publications ; verdict déclaré et limites ; référence du manifeste. Une rubrique non applicable, absente ou incomplète est indiquée. Un résumé seul ne suffit pas. Ne pas inventer un test, une preuve ou une publication.",
  gitProductions:
    "Productions Git v1 : publier sur le dépôt autorisé rattaché au projet les productions versionnables dans leur format natif, y compris le code, la documentation, les tests, les scripts et les autres livrables utiles. Un artefact externe reste dans son outil ; publier sa référence exacte et ses preuves, sans le dupliquer. Cursor choisit la branche et les chemins dans ce dépôt, sans autre distant, sans push sur une branche protégée ou par défaut non autorisée, sans pull request, merge, force-push ni suppression de branche. La création de branche, le commit et le push sont autorisables et ne sont pas exécutés d'office. Aucun commit de code artificiel si la mission ne modifie pas le dépôt. Distinguer le SHA de travail et le SHA du handoff. Le manifeste JSON identifie chaque élément par sa nature, son rôle, la tentative, le dépôt et la branche s'il est sur Git, le commit et le chemin, ou la référence native, sa disponibilité, son empreinte lorsqu'elle s'applique, et le motif d'absence. Le rapport SDK porte la référence du manifeste. Ne pas référencer le SHA du commit qui contient le manifeste lui-même.",
} as const;

export function obligationsMatchCanonical(
  obligations: TechnicalContractBody["acceptance"]["commonObligations"],
): boolean {
  if (!obligations) return false;
  return (
    obligations.formatVersion === RESTITUTION_FORMAT_VERSION &&
    obligations.sdkReport === COMMON_RESTITUTION_OBLIGATIONS.sdkReport &&
    obligations.reviewHandoff === COMMON_RESTITUTION_OBLIGATIONS.reviewHandoff &&
    obligations.gitProductions === COMMON_RESTITUTION_OBLIGATIONS.gitProductions
  );
}

/**
 * Attaches the canonical restitution texts beside Nora's criteria and proofs.
 * The Git scope stays as expressed. Studio does not resolve a repository,
 * add publication operations, or turn a restitution format into a Git mandate.
 */
export function applyCommonRestitution(
  body: TechnicalContractBody,
  _contractKey = "contract",
): TechnicalContractBody {
  return {
    ...body,
    acceptance: {
      criteria: [...body.acceptance.criteria],
      expectedProofs: [...body.acceptance.expectedProofs],
      commonObligations: {
        formatVersion: RESTITUTION_FORMAT_VERSION,
        ...COMMON_RESTITUTION_OBLIGATIONS,
        restitutionFormatText: restitutionFormatMarkdown(),
      },
    },
    gitScope: body.gitScope ? { ...body.gitScope } : body.gitScope,
  };
}

/**
 * A missing historical boilerplate is not a block. Nora states the useful results.
 * A present obligation that is not the frozen text is still refused.
 */
export function restitutionBlockedReasons(body: TechnicalContractBody): string[] {
  const obligations = body.acceptance.commonObligations;
  if (!obligations) return [];
  if (stableObligationsMatch(obligations, body.gitScope)) return [];
  if (obligationsMatchCanonical(obligations)) return [];
  return ["COMMON_OBLIGATIONS_ABSENT"];
}

/** Attaches the canonical texts. Does not invent a Git destination. */
export function withScriptedRestitution(
  body: TechnicalContractBody,
  contractKey = "scripted",
): TechnicalContractBody {
  return applyCommonRestitution(body, contractKey);
}
