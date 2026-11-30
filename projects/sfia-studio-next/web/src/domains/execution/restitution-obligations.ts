import type { TechnicalContractBody } from "./types";

/**
 * Canonical restitution obligations (C1).
 * Studio writes these texts. Nora's criteria and proofs stay beside them.
 * A client-supplied paraphrase is not accepted as the obligation.
 */
export const COMMON_RESTITUTION_OBLIGATIONS = {
  sdkReport:
    "Rapport SDK : synthèse avec les identités de corrélation, le réalisé et le non réalisé, le verdict déclaré, les tests et leurs résultats, les blocages et les réserves, l'état des publications, le dépôt, la branche, le SHA de base et le SHA de travail, ainsi que la référence immuable du Review Handoff et les pièces déterminantes.",
  reviewHandoff:
    "Review Handoff produit sur Git : mission, contrat, version et tentative, sources consultées, travaux détaillés, inventaire des créations, modifications, suppressions et déplacements, contenus ou références exactes, diffs et sections modifiées, commandes, tests et résultats, captures et pièces, écarts, risques, dette et condition de sortie, verdict déclaré et limites, manifeste exploitable pour une collecte ultérieure.",
  gitProductions:
    "Productions Git : publier les productions versionnables sur la destination autorisée. Pour un outil externe, conserver l'artefact natif dans son outil et publier sa référence exacte et ses preuves. Cette publication ne remplace ni le rapport SDK ni le Review Handoff.",
} as const;

export type RestitutionDestination = {
  repositoryFullName: string;
  baseRef: string;
  baseSha: string | null;
  workBranch: string;
  businessMutation: boolean;
  contradictory: boolean;
};

const RESTITUTION_BRANCH = "sfia/restitution";

export function restitutionFolderRule(contractKey: string): string {
  return `restitution/${contractKey}/<attemptId>`;
}

export function obligationsMatchCanonical(
  obligations: TechnicalContractBody["acceptance"]["commonObligations"],
): boolean {
  if (!obligations) return false;
  return (
    obligations.sdkReport === COMMON_RESTITUTION_OBLIGATIONS.sdkReport &&
    obligations.reviewHandoff === COMMON_RESTITUTION_OBLIGATIONS.reviewHandoff &&
    obligations.gitProductions === COMMON_RESTITUTION_OBLIGATIONS.gitProductions
  );
}

/**
 * Adds the three obligations and the resolved destination.
 * Does not invent a repository. Does not drop Nora's criteria or proofs.
 * Does not turn a read-only mission into a business-repository mutation.
 */
export function applyCommonRestitution(
  body: TechnicalContractBody,
  destination: RestitutionDestination | null,
  contractKey: string,
): TechnicalContractBody {
  const businessMutation = body.gitScope?.required === true;
  const proposed = body.gitScope?.repositoryFullName?.trim() || null;
  const contradicts =
    Boolean(destination?.contradictory) ||
    Boolean(proposed && destination && proposed !== destination.repositoryFullName);
  const established = destination && !contradicts ? destination : null;
  return {
    ...body,
    acceptance: {
      criteria: [...body.acceptance.criteria],
      expectedProofs: [...body.acceptance.expectedProofs],
      commonObligations: { ...COMMON_RESTITUTION_OBLIGATIONS },
    },
    gitScope: {
      required: businessMutation,
      determinantUnknown: false,
      repositoryFullName: established?.repositoryFullName ?? null,
      baseRef: established?.baseRef ?? null,
      baseSha: established?.baseSha ?? null,
      workBranch: established ? RESTITUTION_BRANCH : null,
      restitutionFolderRule: restitutionFolderRule(contractKey),
      publicationOps: ["create_branch", "commit", "push"],
      businessMutation,
      contradictory: contradicts,
    },
  };
}

export function restitutionBlockedReasons(body: TechnicalContractBody): string[] {
  const reasons: string[] = [];
  if (!obligationsMatchCanonical(body.acceptance.commonObligations)) {
    reasons.push("COMMON_OBLIGATIONS_ABSENT");
  }
  const git = body.gitScope;
  const repo = git?.repositoryFullName?.trim() ?? "";
  const baseRef = git?.baseRef?.trim() ?? "";
  const workBranch = git?.workBranch?.trim() ?? "";
  const baseSha = git?.baseSha?.trim() ?? "";
  const folder = git?.restitutionFolderRule?.trim() ?? "";
  if (!repo || !baseRef || !workBranch || !baseSha || !folder) {
    reasons.push("GIT_DESTINATION_ABSENT");
  }
  if (workBranch === "main" || workBranch === "master" || git?.contradictory) {
    reasons.push("GIT_DESTINATION_CONTRADICTORY");
  }
  const ops = git?.publicationOps ?? [];
  if (ops.some((op) => op !== "create_branch" && op !== "commit" && op !== "push")) {
    reasons.push("GIT_DESTINATION_CONTRADICTORY");
  }
  return reasons;
}

/** Explicit destination for SCRIPTED regression contracts. Not a product default. */
export function withScriptedRestitution(
  body: TechnicalContractBody,
  contractKey = "scripted",
): TechnicalContractBody {
  return applyCommonRestitution(
    body,
    {
      repositoryFullName: "local-bare/scripted-restitution",
      baseRef: "main",
      baseSha: "0000000000000000000000000000000000000001",
      workBranch: RESTITUTION_BRANCH,
      businessMutation: body.gitScope?.required === true,
      contradictory: false,
    },
    contractKey,
  );
}
