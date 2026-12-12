/**
 * Canonical Git mandate stated by Nora.
 * Absence is not a prohibition. Prose never grants an operation.
 */

import type { TechnicalContractBody } from "./types";

export const PUBLICATION_OPERATIONS = ["create_branch", "commit", "push"] as const;
export type PublicationOperation = (typeof PUBLICATION_OPERATIONS)[number];
export type BranchChoice = "imposed" | "delegated" | "unspecified";

export type StatedGitMandate = {
  gitNeed: "required" | "not_required" | "unknown";
  gitEffect: "read" | "mutate" | "none" | null;
  repositoryFullName: string | null;
  baseRef: string | null;
  workBranch: string | null;
  /** Present only when Nora sent the field, including an empty list. */
  publicationOps?: PublicationOperation[] | null;
  excludedPublicationOps?: PublicationOperation[] | null;
  branchChoice?: BranchChoice | null;
  baseSha?: string | null;
};

function clean(value: string | null | undefined): string | null {
  const text = value?.trim() ?? "";
  return text || null;
}

function uniqueOps(values: PublicationOperation[] | null | undefined): PublicationOperation[] {
  const seen = new Set<PublicationOperation>();
  for (const value of values ?? []) {
    if (PUBLICATION_OPERATIONS.includes(value)) seen.add(value);
  }
  return PUBLICATION_OPERATIONS.filter((op) => seen.has(op));
}

/** Maps an explicit Nora statement. Omitted arrays stay omitted. */
export function gitScopeFromStatedMandate(input: StatedGitMandate): TechnicalContractBody["gitScope"] {
  const repositoryFullName = clean(input.repositoryFullName);
  const baseRef = clean(input.baseRef);
  const workBranch = clean(input.workBranch);
  const sha = clean(input.baseSha);
  const baseSha = sha && /^[0-9a-f]{40}$/i.test(sha) ? sha.toLowerCase() : null;
  const stated = {
    ...(repositoryFullName ? { repositoryFullName } : {}),
    ...(baseRef ? { baseRef } : {}),
    ...(workBranch ? { workBranch } : {}),
    ...(baseSha ? { baseSha } : {}),
    ...(Array.isArray(input.publicationOps) ? { publicationOps: uniqueOps(input.publicationOps) } : {}),
    ...(Array.isArray(input.excludedPublicationOps) && input.excludedPublicationOps.length > 0
      ? { excludedPublicationOps: uniqueOps(input.excludedPublicationOps) }
      : {}),
    ...(input.branchChoice ? { branchChoice: input.branchChoice } : {}),
  };
  if (input.gitNeed === "unknown") {
    return { required: false, determinantUnknown: true, ...stated };
  }
  if (input.gitNeed === "not_required") {
    return { required: false, determinantUnknown: false, gitEffect: "none", businessMutation: false, ...stated };
  }
  if (input.gitEffect === "read" || input.gitEffect === "mutate") {
    return {
      required: true,
      determinantUnknown: false,
      gitEffect: input.gitEffect,
      businessMutation: input.gitEffect === "mutate",
      ...stated,
    };
  }
  return { required: true, determinantUnknown: false, ...stated };
}

export function gitMandateInconsistencies(scope: TechnicalContractBody["gitScope"]): string[] {
  if (!scope) return [];
  const issues: string[] = [];
  const ops = scope.publicationOps;
  const excluded = scope.excludedPublicationOps ?? [];
  if (ops) {
    const overlap = ops.filter((op) => excluded.includes(op));
    if (overlap.length > 0) {
      issues.push(`Opération à la fois prévue et exclue : ${overlap.join(", ")}.`);
    }
  }
  if (scope.branchChoice === "imposed" && !scope.workBranch?.trim()) {
    issues.push("Une branche imposée est déclarée sans nom.");
  }
  if (!scope.determinantUnknown && scope.required === false && scope.gitEffect === "none") {
    if (ops && ops.length > 0) {
      issues.push("Git est déclaré non requis alors que des opérations sont prévues.");
    }
  }
  if (scope.gitEffect === "read" && ops?.some((op) => op === "commit" || op === "push")) {
    issues.push("L'effet déclaré est une consultation, avec une écriture ou une publication prévue.");
  }
  if (scope.gitEffect === "none" && ops && ops.length > 0) {
    issues.push("L'effet déclaré est nul, avec des opérations prévues.");
  }
  if (scope.gitEffect === "mutate" && ops && !ops.includes("commit") && ops.includes("push")) {
    issues.push("Une publication distante est prévue sans commit prévu.");
  }
  return issues;
}

const WRITE_OPS = ["create_branch", "commit", "push"] as const;

/**
 * Whether a Git artifact is planned. An observed publication stays visible
 * even when this returns "none". A read effect alone does not decide it.
 */
export function gitArtifactExpectation(
  scope: {
    gitEffect?: "read" | "mutate" | "none" | null;
    publicationOps?: readonly string[] | null;
    excludedPublicationOps?: readonly string[] | null;
  } | null | undefined,
): "expected" | "not_planned" | "unknown" {
  if (!scope) return "unknown";
  if (Array.isArray(scope.publicationOps) && scope.publicationOps.length > 0) return "expected";
  if (Array.isArray(scope.publicationOps) && scope.publicationOps.length === 0) return "not_planned";
  const excluded = new Set(scope.excludedPublicationOps ?? []);
  if (WRITE_OPS.every((op) => excluded.has(op))) return "not_planned";
  return "unknown";
}

/**
 * Business Git productions follow an explicit mutation when one is recorded.
 * Commit or push required only to publish the Review Handoff does not count.
 * Historical contracts without that flag keep the operation-based reading.
 */
export function gitProductionsExpectation(
  scope: (Parameters<typeof gitArtifactExpectation>[0] & { businessMutation?: boolean | null }) | null | undefined,
): "expected" | "not_planned" | "unknown" {
  if (!scope) return "unknown";
  if (scope.businessMutation === false) return "not_planned";
  if (scope.businessMutation === true) return "expected";
  return gitArtifactExpectation(scope);
}

/**
 * Review Handoff applicability is not the same as Git publication.
 * Historical contracts keep an explicit obligation text; new contracts default from facts.
 */
export type RestitutionExpectation = "expected" | "not_planned" | "unknown";

export function reviewHandoffExpectation(
  body: {
    acceptance?: { commonObligations?: { reviewHandoff?: string | null } | null } | null;
    gitScope?: Parameters<typeof gitArtifactExpectation>[0];
  } | null
  | undefined,
): RestitutionExpectation {
  if (body?.acceptance?.commonObligations?.reviewHandoff?.trim()) return "expected";
  const productions = gitArtifactExpectation(body?.gitScope);
  if (productions === "not_planned") return "not_planned";
  if (productions === "expected") return "unknown";
  return "unknown";
}

/** One reading of the exact contract body. Unknown stays unknown. */
export function contractRestitutionExpectations(
  body: Parameters<typeof reviewHandoffExpectation>[0],
): {
  handoffExpectation: RestitutionExpectation;
  productionsExpectation: RestitutionExpectation;
} {
  return {
    handoffExpectation: reviewHandoffExpectation(body),
    productionsExpectation: gitProductionsExpectation(body?.gitScope),
  };
}

export function publicationOpsPhrase(scope: TechnicalContractBody["gitScope"]): string {
  if (!scope || scope.publicationOps === undefined) return "non établies";
  if (scope.publicationOps.length === 0) return "aucune, explicitement";
  return scope.publicationOps.join(", ");
}

export function gitMandateProjectionLines(scope: TechnicalContractBody["gitScope"]): string[] {
  if (!scope) return ["Git indiqué : non établi"];
  const need = scope.determinantUnknown ? "non établi" : scope.required ? "oui" : "non";
  const mutation =
    scope.businessMutation === true ? "oui" : scope.businessMutation === false ? "non" : "non établie";
  const branch = branchPhrase(scope);
  const lines = [
    `Git indiqué : ${need}`,
    `Dépôt indiqué : ${scope.repositoryFullName?.trim() || "non indiqué"}`,
    `Opérations indiquées : ${publicationOpsPhrase(scope)}`,
    `Opérations exclues : ${(scope.excludedPublicationOps ?? []).join(", ") || "non établies"}`,
    `Modification indiquée : ${mutation}`,
    `Référence indiquée : ${scope.baseRef?.trim() || "non indiquée"}`,
    `Branche indiquée : ${branch}`,
    `SHA indiqué : ${scope.baseSha?.trim() || "non indiqué"}`,
    `Chemin indiqué : ${scope.restitutionFolderRule?.trim() || "non indiqué"}`,
    `Effet indiqué : ${scope.gitEffect ?? "non indiqué"}`,
  ];
  const issues = gitMandateInconsistencies(scope);
  if (issues.length > 0) lines.push(`Incohérence de mandat : ${issues.join(" ")}`);
  return lines;
}

function publicationLabel(op: string): string {
  if (op === "create_branch") return "Création de branche";
  if (op === "commit") return "Commit";
  if (op === "push") return "Publication";
  return "Opération non qualifiée";
}

function branchPhrase(scope: { workBranch?: string | null; branchChoice?: BranchChoice | null }): string {
  const name = scope.workBranch?.trim() || "";
  if (scope.branchChoice === "delegated") {
    return name ? `${name} (nom proposé, choix délégué)` : "choix délégué à l'exécuteur";
  }
  if (scope.branchChoice === "imposed") return name || "imposée, nom absent";
  if (scope.branchChoice === "unspecified") return name || "non qualifiée";
  return name || "non indiquée";
}

/** Short lines for the cockpit. They do not authorize anything. */
export function gitMandateReading(scope: {
  required: boolean;
  determinantUnknown?: boolean;
  repositoryFullName?: string | null;
  baseRef?: string | null;
  workBranch?: string | null;
  baseSha?: string | null;
  publicationOps?: readonly string[] | null;
  excludedPublicationOps?: readonly string[] | null;
  branchChoice?: BranchChoice | null;
  gitEffect?: "read" | "mutate" | "none" | null;
} | null | undefined): {
  lines: string[];
  alert: string | null;
} {
  if (!scope) {
    return { lines: ["Besoin Git non indiqué."], alert: null };
  }
  const need = scope.determinantUnknown
    ? "Besoin Git non établi."
    : scope.required
      ? "Git est nécessaire."
      : "Git n'est pas nécessaire.";
  const effect =
    scope.gitEffect === "read"
      ? "Effet : consultation."
      : scope.gitEffect === "mutate"
        ? "Effet : modification du dépôt."
        : scope.gitEffect === "none"
          ? "Effet : aucun."
          : "Effet non établi.";
  const repo = scope.repositoryFullName?.trim()
    ? `Dépôt : ${scope.repositoryFullName.trim()}.`
    : "Dépôt non nommé.";
  const ops =
    scope.publicationOps == null
      ? "Opérations prévues non établies."
      : scope.publicationOps.length === 0
        ? "Aucune opération de publication prévue."
        : `Opérations prévues : ${scope.publicationOps.map(publicationLabel).join(" · ")}.`;
  const excluded =
    scope.excludedPublicationOps && scope.excludedPublicationOps.length > 0
      ? `Opérations exclues : ${scope.excludedPublicationOps.join(", ")}.`
      : null;
  const baseName = scope.baseRef?.trim();
  const base = baseName ? `Base : ${baseName}.` : null;
  const branchName = branchPhrase(scope);
  const branch = branchName === "non indiquée" ? null : `Branche prévue : ${branchName}.`;
  const known = (scope.publicationOps ?? []).filter((op): op is PublicationOperation =>
    (PUBLICATION_OPERATIONS as readonly string[]).includes(op),
  );
  const issues = gitMandateInconsistencies({
    required: scope.required,
    determinantUnknown: scope.determinantUnknown,
    repositoryFullName: scope.repositoryFullName,
    baseRef: scope.baseRef,
    workBranch: scope.workBranch,
    baseSha: scope.baseSha,
    publicationOps: scope.publicationOps == null ? undefined : known,
    excludedPublicationOps: (scope.excludedPublicationOps ?? []).filter((op): op is PublicationOperation =>
      (PUBLICATION_OPERATIONS as readonly string[]).includes(op),
    ),
    branchChoice: scope.branchChoice ?? undefined,
    gitEffect: scope.gitEffect ?? undefined,
  });
  return {
    lines: [need, effect, repo, ops, excluded, base, branch].filter((line): line is string => Boolean(line)),
    alert: issues.length > 0 ? issues.join(" ") : null,
  };
}

export type GitPresentationRow = {
  icon: "repository" | "branch" | "base" | "operations";
  title: string;
  detail: string | null;
};

function effectDetail(effect: "read" | "mutate" | "none" | null | undefined): string | null {
  if (effect === "read") return "Consultation";
  if (effect === "mutate") return "Modification du dépôt";
  if (effect === "none") return "Aucun effet Git";
  return null;
}

/** Visual rows for the cockpit. They do not change the canonical mandate. */
export function gitMandatePresentation(
  scope: Parameters<typeof gitMandateReading>[0],
  observedBranch?: string | null,
): { rows: GitPresentationRow[]; alert: string | null } {
  const reading = gitMandateReading(scope);
  if (!scope) return { rows: [{ icon: "repository", title: "Besoin Git non indiqué", detail: null }], alert: null };
  if (scope.determinantUnknown) {
    return { rows: [{ icon: "repository", title: "Besoin Git non établi", detail: null }], alert: reading.alert };
  }
  if (!scope.required) {
    return { rows: [{ icon: "repository", title: "Git n'est pas nécessaire", detail: effectDetail(scope.gitEffect) }], alert: reading.alert };
  }
  const rows: GitPresentationRow[] = [];
  const repo = scope.repositoryFullName?.trim() || "Dépôt non nommé";
  rows.push({ icon: "repository", title: repo, detail: effectDetail(scope.gitEffect) ?? "Effet non établi" });
  const mandated = scope.workBranch?.trim() || "";
  const observed = observedBranch?.trim() || "";
  if (scope.branchChoice === "delegated") {
    rows.push({
      icon: "branch",
      title: mandated || "Choix délégué",
      detail: mandated ? "Branche proposée · Choix délégué" : "Nom non indiqué",
    });
  } else if (scope.branchChoice === "imposed") {
    rows.push({
      icon: "branch",
      title: mandated || "Branche imposée",
      detail: mandated ? "Branche imposée" : "Nom absent",
    });
  } else if (mandated) {
    rows.push({ icon: "branch", title: mandated, detail: "Branche prévue" });
  }
  if (observed && observed !== mandated) {
    rows.push({ icon: "branch", title: observed, detail: "Branche déclarée" });
  } else if (observed && mandated) {
    const branch = rows.find((row) => row.icon === "branch");
    if (branch?.detail) branch.detail = `${branch.detail} · déclarée`;
  }
  const base = scope.baseRef?.trim();
  if (base) rows.push({ icon: "base", title: `Base : ${base}`, detail: null });
  if (scope.gitEffect !== "read" && scope.gitEffect !== "none") {
    if (scope.publicationOps == null) {
      rows.push({ icon: "operations", title: "Opérations non établies", detail: null });
    } else if (scope.publicationOps.length === 0) {
      rows.push({ icon: "operations", title: "Aucune opération de publication", detail: null });
    } else {
      rows.push({
        icon: "operations",
        title: scope.publicationOps.map(publicationLabel).join(" · "),
        detail: scope.excludedPublicationOps && scope.excludedPublicationOps.length > 0
          ? `Exclues : ${scope.excludedPublicationOps.join(", ")}`
          : null,
      });
    }
  }
  return { rows, alert: reading.alert };
}

export function gitMandateInstructionNote(scope: TechnicalContractBody["gitScope"]): string | null {
  if (!scope) return null;
  const issues = gitMandateInconsistencies(scope);
  const excluded = scope.excludedPublicationOps ?? [];
  const ops =
    scope.publicationOps === undefined
      ? excluded.length > 0
        ? `Les opérations prévues ne sont pas listées. Opérations exclues : ${excluded.join(", ")}. Cette exclusion n'est pas une autorisation.`
        : "Les opérations Git prévues ne sont pas structurées. Cette absence n'interdit ni n'autorise une opération."
      : scope.publicationOps.length === 0
        ? "Aucune opération de publication n'est prévue. Cette liste vide est explicite."
        : `Opérations prévues, sans être une autorisation effective : ${scope.publicationOps.join(", ")}.`;
  const branch =
    scope.branchChoice === "delegated"
      ? "Le nom de branche peut être choisi par l'exécuteur. La branche prévue n'est pas la branche observée."
      : scope.branchChoice === "imposed"
        ? "La branche nommée est imposée. La branche réellement utilisée peut encore en différer."
        : null;
  return [ops, branch, issues.length ? `Incohérence à présenter au Pilote : ${issues.join(" ")}` : null]
    .filter(Boolean)
    .join(" ");
}
