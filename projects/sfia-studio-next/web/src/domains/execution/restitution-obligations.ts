import { listGitRefs, listProjectGitSources } from "@/domains/integrations/resource-service";
import { restitutionFormatMarkdown } from "./restitution-format";
import type { TechnicalContractBody } from "./types";

/**
 * Canonical restitution obligations (C1).
 * Studio writes these texts. Nora's criteria and proofs stay beside them.
 * A client-supplied paraphrase is not accepted as the obligation.
 */
/** Version of the canonical restitution texts. Historical contracts omit it. */
export const RESTITUTION_FORMAT_VERSION = "v1";

export const COMMON_RESTITUTION_OBLIGATIONS = {
  sdkReport:
    "Rapport SDK v1, dans la réponse finale, en conservant le retour original. Le SDK ne garantit pas ce schéma : Cursor le produit s'il le peut. Identification : projet, intervention, contrat, version, empreinte, tentative et références SDK. Les identités de tentative viennent de Studio au lancement. Résultat : résumé, réalisé, non réalisé, verdict déclaré, résultat attendu atteint, partiel ou non atteint. Vérifications : tests exécutés, résultats, échecs, tests non exécutés et motifs. Blocages résolus et persistants, écarts, réserves, limites des preuves. Publication : dépôt, branche utilisée, référence et SHA de base observés s'ils s'appliquent, SHA de travail, état réel. Références : commit et chemin du Review Handoff, commit et chemin du manifeste, productions immuables, pièces déterminantes, absences avec motif. Ne pas inventer un test, une preuve ou une publication.",
  reviewHandoff:
    "Review Handoff produit v1, en Markdown, proportionné à la mission. Rubriques : identification ; objectif et périmètre autorisé ; sources consultées ; travaux réalisés ; travaux non réalisés ; créations, modifications, déplacements et suppressions ; contenus ou références immuables ; diffs et sections modifiées ; commandes et vérifications ; tests, résultats, échecs et scénarios non exécutés ; preuves, captures originales et journaux ; productions externes et références natives ; écarts ; blocages, réserves et risques ; dette et condition de sortie ; informations Git et publications ; verdict déclaré et limites ; référence du manifeste. Une rubrique non applicable, absente ou incomplète est indiquée. Un résumé seul ne suffit pas. Ne pas inventer un test, une preuve ou une publication.",
  gitProductions:
    "Productions Git v1 : publier sur le dépôt autorisé rattaché au projet les productions versionnables dans leur format natif, y compris le code, la documentation, les tests, les scripts et les autres livrables utiles. Un artefact externe reste dans son outil ; publier sa référence exacte et ses preuves, sans le dupliquer. Cursor choisit la branche et les chemins dans ce dépôt, sans autre distant, sans push sur une branche protégée ou par défaut non autorisée, sans pull request, merge, force-push ni suppression de branche. La création de branche, le commit et le push sont autorisables et ne sont pas exécutés d'office. Aucun commit de code artificiel si la mission ne modifie pas le dépôt. Distinguer le SHA de travail et le SHA du handoff. Le manifeste JSON identifie chaque élément par sa nature, son rôle, la tentative, le dépôt et la branche s'il est sur Git, le commit et le chemin, ou la référence native, sa disponibilité, son empreinte lorsqu'elle s'applique, et le motif d'absence. Le rapport SDK porte la référence du manifeste. Ne pas référencer le SHA du commit qui contient le manifeste lui-même.",
} as const;

export type PublicationOp = "create_branch" | "commit" | "push";

export type RestitutionDestination = {
  repositoryFullName: string;
  repositoryId?: string | null;
  baseRef: string;
  baseSha: string | null;
  workBranch: string | null;
  publicationOps: PublicationOp[];
  contradictory: boolean;
  authorityGap?: "disconnected" | "detached" | "revoked" | "unreadable" | null;
};

const SHA40 = /^[0-9a-f]{40}$/i;

export function qualifiedCommitSha(value: string | null | undefined): string | null {
  const text = value?.trim().toLowerCase() ?? "";
  return SHA40.test(text) ? text : null;
}

export function safeWorkBranch(value: string | null | undefined): string | null {
  const text = value?.trim() ?? "";
  if (!text || text === "main" || text === "master") return null;
  if (text.includes("..") || text.startsWith("/") || text.includes("//") || text.endsWith("/")) {
    return null;
  }
  return /^[A-Za-z0-9][A-Za-z0-9._/-]{0,120}$/.test(text) ? text : null;
}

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
 * Adds the three obligations and the resolved destination.
 * Does not invent a repository. Does not drop Nora's criteria or proofs.
 * Does not turn a read-only mission into a business-repository mutation.
 */
export function applyCommonRestitution(
  body: TechnicalContractBody,
  destination: RestitutionDestination | null,
  _contractKey: string,
): TechnicalContractBody {
  const prior = body.gitScope;
  const proposed = prior?.repositoryFullName?.trim() || null;
  const contradicts =
    Boolean(destination?.contradictory) ||
    Boolean(proposed && destination?.repositoryFullName && proposed !== destination.repositoryFullName);
  const established = destination && !contradicts ? destination : null;
  const gitEffect = prior?.gitEffect;
  const businessMutation = gitEffect === "mutate" || prior?.businessMutation === true;
  const statedSha = prior?.baseSha?.trim() || null;
  const statedFolder = prior?.restitutionFolderRule?.trim() || null;
  const authorized = Boolean(established?.repositoryFullName) && !established?.authorityGap;
  const publicationWanted = gitEffect === "none" ? false : businessMutation;
  const scope: NonNullable<TechnicalContractBody["gitScope"]> = {
    required: prior?.required === true,
    determinantUnknown: prior?.determinantUnknown === true,
    repositoryFullName: established?.repositoryFullName || null,
    baseRef: prior?.baseRef?.trim() || null,
    baseSha: statedSha,
    workBranch: safeWorkBranch(prior?.workBranch),
    restitutionFolderRule: statedFolder,
    publicationOps: authorized && publicationWanted ? ["create_branch", "commit", "push"] : [],
    businessMutation,
    contradictory: contradicts || Boolean(prior?.workBranch?.trim() && !safeWorkBranch(prior.workBranch)),
  };
  if (gitEffect) scope.gitEffect = gitEffect;
  if (established?.repositoryId) scope.repositoryId = established.repositoryId;
  if (destination?.authorityGap) scope.authorityGap = destination.authorityGap;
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
    gitScope: scope,
  };
}

export function restitutionBlockedReasons(body: TechnicalContractBody): string[] {
  const reasons: string[] = [];
  if (!obligationsMatchCanonical(body.acceptance.commonObligations)) {
    reasons.push("COMMON_OBLIGATIONS_ABSENT");
  } else if (!body.acceptance.commonObligations?.restitutionFormatText?.trim()) {
    reasons.push("RESTITUTION_FORMAT_NOT_FROZEN");
  }
  const git = body.gitScope;
  const repo = git?.repositoryFullName?.trim() ?? "";
  const workBranch = git?.workBranch?.trim() ?? "";
  const baseSha = git?.baseSha?.trim() ?? "";
  const folder = git?.restitutionFolderRule?.trim() ?? "";
  const gitRequired =
    git?.required === true || git?.gitEffect === "read" || git?.gitEffect === "mutate" || git?.businessMutation === true;
  const publicationWanted = git?.businessMutation === true || git?.gitEffect === "mutate";
  if (gitRequired && !repo) reasons.push("GIT_DESTINATION_ABSENT");
  if (baseSha && !qualifiedCommitSha(baseSha)) reasons.push("GIT_BASE_SHA_INVALID");
  if (folder && (folder.includes("..") || folder.startsWith("/") || folder.includes("//"))) {
    reasons.push("GIT_FOLDER_RULE_INVALID");
  }
  if (workBranch === "main" || workBranch === "master" || git?.contradictory) {
    reasons.push("GIT_DESTINATION_CONTRADICTORY");
  }
  if (git?.required === true && git.gitEffect !== "read" && git.gitEffect !== "mutate") {
    reasons.push("GIT_EFFECT_UNKNOWN");
  }
  if (git?.authorityGap) reasons.push("GIT_NOT_AUTHORIZED");
  const ops = git?.publicationOps ?? [];
  if (ops.some((op) => op !== "create_branch" && op !== "commit" && op !== "push")) {
    reasons.push("GIT_DESTINATION_CONTRADICTORY");
  }
  if (publicationWanted && repo && (!ops.includes("commit") || !ops.includes("push"))) {
    reasons.push("GIT_DESTINATION_ABSENT");
  }
  return [...new Set(reasons)];
}

/**
 * One resolution for the Nora path and the manual API.
 * The SHA comes from listGitRefs. An empty string or a short token is not a SHA.
 * No branch is created here.
 */
export function gitBaseSatisfied(
  scope: { baseRef?: string | null; baseSha?: string | null } | null | undefined,
  listed: { incompleteCoverage: boolean; refs: Array<{ name: string; sha: string }> },
): boolean {
  const requiredSha = qualifiedCommitSha(scope?.baseSha);
  if (!requiredSha) return true;
  const mandated = (scope?.baseRef ?? "").trim().replace(/^refs\/heads\//, "");
  if (!mandated || listed.incompleteCoverage) return false;
  const onRef = listed.refs.find((ref) => ref.name.replace(/^refs\/heads\//, "") === mandated);
  return Boolean(onRef && qualifiedCommitSha(onRef.sha) === requiredSha);
}

export async function resolveAuthorizedRestitutionDestination(input: {
  pilotId: string;
  projectId: string;
  body: TechnicalContractBody;
}): Promise<RestitutionDestination | null> {
  const git = input.body.gitScope;
  const gitNeeded =
    git?.required === true ||
    git?.gitEffect === "read" ||
    git?.gitEffect === "mutate" ||
    git?.businessMutation === true;
  if (!gitNeeded) return null;
  const sources = await listProjectGitSources(input.pilotId, input.projectId);
  const proposed = input.body.gitScope?.repositoryFullName?.trim() || null;
  const matched = proposed ? sources.filter((source) => source.fullName === proposed) : sources;
  if (matched.length !== 1) {
    const knownMismatch = Boolean(proposed) && sources.length > 0 && matched.length === 0;
    if (matched.length === 0 && !knownMismatch) return null;
    return {
      repositoryFullName: "",
      baseRef: "",
      baseSha: null,
      workBranch: null,
      publicationOps: [],
      contradictory: true,
    };
  }
  const source = matched[0]!;
  const declared = input.body.gitScope?.workBranch?.trim() || null;
  try {
    await listGitRefs({
      pilotId: input.pilotId,
      projectId: input.projectId,
      repositoryId: source.repositoryId,
    });
  } catch {
    return {
      repositoryFullName: source.fullName,
      repositoryId: source.repositoryId,
      baseRef: "",
      baseSha: null,
      workBranch: null,
      publicationOps: [],
      contradictory: false,
      authorityGap: "unreadable",
    };
  }
  return {
    repositoryFullName: source.fullName,
    repositoryId: source.repositoryId,
    baseRef: "",
    baseSha: null,
    workBranch: safeWorkBranch(declared),
    publicationOps:
      git?.gitEffect === "mutate" || git?.businessMutation === true
        ? ["create_branch", "commit", "push"]
        : [],
    contradictory: Boolean(declared && !safeWorkBranch(declared)),
  };
}

/** Re-read the attachment and the base SHA. No repositoryId means there is nothing current to revoke. */
export async function restitutionAuthorityGap(input: {
  pilotId: string;
  projectId: string;
  body: TechnicalContractBody;
}): Promise<string | null> {
  const scope = input.body.gitScope;
  if (!scope?.repositoryId) return null;
  let sources: Awaited<ReturnType<typeof listProjectGitSources>>;
  try {
    sources = await listProjectGitSources(input.pilotId, input.projectId);
  } catch {
    return "GIT_NOT_AUTHORIZED";
  }
  const source = sources.find((item) => item.repositoryId === scope.repositoryId);
  if (!source || source.fullName !== scope.repositoryFullName) return "GIT_NOT_AUTHORIZED";
  try {
    const listed = await listGitRefs({
      pilotId: input.pilotId,
      projectId: input.projectId,
      repositoryId: source.repositoryId,
    });
    if (!gitBaseSatisfied(scope, listed)) return "GIT_BASE_UNRESOLVED";
  } catch {
    return "GIT_NOT_AUTHORIZED";
  }
  return null;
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
      baseRef: "",
      baseSha: null,
      workBranch: null,
      publicationOps: ["create_branch", "commit", "push"],
      contradictory: false,
    },
    contractKey,
  );
}
