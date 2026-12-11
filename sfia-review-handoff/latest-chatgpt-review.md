# Review Pack FULL — N05–N06 consolidation

Date et heure : 11/12/2026, 13:27 Europe/Paris.
Cycle : 8 — Delivery / implémentation. Profil : Critical. Typologie : EVOL.
Verdict : GOVERNED REALIZATION CONSOLIDATION — CANDIDATE PUBLISHED WITH RESERVES.
Ce verdict porte sur le candidat DEV publié. Il ne réceptionne ni N05 ni N06.

## 1. Git Truth

Repository : `mcleland147/sfia-workspace`.
Worktree : `/Users/morris/Projects/sfia-wt-next-governed-realization`.
Branche : `fix/next-governed-realization`.
HEAD initial : `12aaa8313ecca3c5021de3a229be304161c79b21`.
Base main : `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`.
Le diff non commité du delivery précédent a été conservé, corrigé, puis commité.
HEAD candidat local et distant : `90a5385c3a7c30df384849502f84c0f3c6c5868a`.
Arbre `web/` : `437aac1c35eca8c75b981f1c876fe11f844d1f0f`.
Push fast-forward : `12aaa831..90a5385c`.
Lien : https://github.com/mcleland147/sfia-workspace/commit/90a5385c3a7c30df384849502f84c0f3c6c5868a
Branche : https://github.com/mcleland147/sfia-workspace/tree/fix/next-governed-realization
Aucun push de main, aucune PR, aucun merge, aucune promotion RECETTE.
`.tmp-sfia-review/` et `.env.local` ne sont pas dans le commit.

Handoff précédent du delivery : `1fee6be97145955f93ede06ee5c31f2fdddea527`, blob `565120fa98497d92e94a97e659ff0cedd9e164c8`.

## 2. Corrections de consolidation

Confidentialité : `realization-activity.ts` ne conserve plus la commande, le chemin, la recherche ni le message d'erreur. L'activité garde la catégorie, la phase, l'identifiant d'appel réel et le libellé. Un verbe Git borné peut apparaître. `git push` est « Publication déclarée », sans argument.

Intégrité : `persistObservedProjection` réécrit l'observation sous le verrou de la tentative. Le STOP, la transmission et les limites déjà présents ne sont pas remplacés par l'instantané d'avant l'appel. `persistCursorOwnedResult` confirme l'arrêt seulement si le statut est annulé et qu'une demande STOP existe déjà. Une observation échouée passe à indisponible sans nouvelle heure de fraîcheur.

Phases : `started`, `completed`, `failed` sont conservées. Deux appels distincts ne sont plus fusionnés par égalité de libellé. Une reprise `conversation()` sans identifiant d'appel utilise l'ordinal du snapshot et ne prétend pas retrouver l'heure d'exécution. Une ligne peut donc réapparaître après redémarrage : limite documentée, pas une chronologie exhaustive.

Reprise : un PARTIAL ou FAILED déjà horodaté comme collecté n'est pas rejoué. Sans cet horodatage, la collecte interrompue peut reprendre. Un FAILED qui a déjà une qualification n'est pas relancé.

UX : Actualiser est en haut à droite du panneau, avec le nom accessible « Actualiser l'activité ». Les phrases pédagogiques et le bouton « Consulter le rapport » dupliqué sont retirés. Les opérations prévues s'affichent « Création de branche · Commit · Publication ». Les SHA complets restent dans la traçabilité. La branche déclarée est lue dans `branchUsed` du rapport lorsqu'il existe ; elle n'est pas déduite de la branche prévue. À 390 px, le rail n'occupe plus la hauteur du viewport. Mesure DOM : carte Git à x=40, largeur 310, rail de navigation sans boîte visible par-dessus.

Nora : `operationalRealizationFacts` est ajouté au contexte de continuité autorisé ou indisponible, puis repris par `continuityContextSnippets`. Pas d'appel de modèle par événement.

## 3. Validations

- `governed-realization-remediation.test.ts` : 9 tests, PASS.
- `realization-followup.test.ts` : 9 tests, PASS.
- `ml5-integral-transmission.test.ts` : 5 tests, PASS, lors du passage précédent de ce cycle.
- `ml5-nora-contract-bridge.test.ts` et `ml5-c4-restitution-format.test.ts` : PASS au passage précédent.
- `ml5-c1-restitution-destination.pg.test.ts` : 6 tests, PASS, base de test DEV réécrite vers `sfia_next_e2e`.
- `tsc --noEmit` : aucune erreur dans `src/`. Des erreurs préexistantes restent dans des tests hors lot.
- `git diff --check` : OK avant commit.
- Navigateur DEV 3100, Cursor et GitHub scriptés : en cours, terminée, arrêt demandé, retour partiel, clic Rapport Cursor, largeur 390.

Captures locales, non commitées :

- `.tmp-sfia-review/captures/consolidation-running.png`
- `.tmp-sfia-review/captures/consolidation-finished.png`
- `.tmp-sfia-review/captures/consolidation-stop-requested.png`
- `.tmp-sfia-review/captures/consolidation-partial.png`
- `.tmp-sfia-review/captures/consolidation-running-390.png`

Le runtime DEV sert le worktree dont le HEAD est le candidat `90a5385c`. Il n'a pas été redémarré après le commit ; les fichiers servis sont ceux du commit.

## 4. CA01–CA12

| ID | Statut | Limite |
|---|---|---|
| CA01 | DETERMINISTIC | Nora LIVE non rejouée |
| CA02 | DETERMINISTIC | pas de nouveau contrat LIVE |
| CA03 | DETERMINISTIC + PG du texte transmis | pas de réception fournisseur |
| CA04 | NOT RUN | GO REAL distinct |
| CA05 | DETERMINISTIC + navigateur harness | activité Cursor réelle non requalifiée |
| CA06 | DETERMINISTIC | heure fournisseur seulement si rapportée |
| CA07 | NOT RUN en LIVE | scénario manuel préparé |
| CA08 | DETERMINISTIC + navigateur | pas de panne fournisseur réelle |
| CA09 | fusion sous verrou, test de conservation du STOP | pas de double envoi REAL |
| CA10 | DETERMINISTIC, PARTIAL conclu distinct d'une collecte interrompue | pas de redémarrage RECETTE |
| CA11 | DETERMINISTIC | handoff Procura historique non réécrit |
| CA12 | navigateur harness + faits Nora déterministes | dialogue Nora LIVE non fait |

DETERMINISTIC PROVEN n'est pas READY FOR REAL.

## 5. Qualification manuelle

Environnement : DEV 3100 de ce worktree, ou RECETTE seulement après un GO de promotion. Aucun run n'a été lancé ici.

1. Activité réelle. Entrée : Exécution, tentative autorisée. Action : laisser Cursor travailler. Attendu : libellés fonctionnels, sans commande ni chemin. Interdit : un secret ou un argument libre. Preuve : capture de l'activité.
2. Interruption. Action : Demander STOP pendant le run. Attendu : arrêt demandé tant que le fournisseur ne confirme pas ; interrompue seulement si le statut annulé est observé. Interdit : rollback ou second envoi. Preuve : les deux états et l'absence d'un nouvel essai.
3. Nora. Action : demander l'avancement dans le fil. Attendu : faits Studio, pas une conformité. Interdit : une nouvelle réalisation. Preuve : la réponse.

Ces contrôles demandent une HumanDecision et un GO REAL distincts.

## 6. Champs de rapport

1. Date et heure : 11/12/2026, 13:27 Europe/Paris.
2. Local Git Truth : section 1.
3. Fichiers lus : handoff `1fee6be9`, suivi v0.2 local, code du lot.
4. Actions : confidentialité, verrou d'observation, phases, reprise, UX, tests, commit, push.
5. Fichiers : 29 fichiers du commit, dont 3 créations. Annexes.
6. Diff : commit `90a5385c`, +1780 / -336. Contre main : +2001 / -335, suivi documentaire compris.
7. Validations : section 3.
8. Garde-fous : pas de RECETTE, pas de LIVE, pas de secret, pas de lockfile, pas de PR.
9. Review pack réinitialisé : oui, ce fichier remplace le pack du delivery précédent.
10. Review pack mis à jour : oui, mono-cycle.
11. Niveau : FULL.
12. Complété avant rapport : confirmé.
13. Cycle courant seul : confirmé.
14. Ouverture : confirmé.
15. Réserves : CA04, CA05 LIVE, CA07 LIVE, CA12 LIVE ; corrélation imparfaite après redémarrage sans identifiant d'appel.
16. Décisions Morris : revue du candidat, puis GO de promotion et GO REAL distincts. Aucune réception ici.
17. Couverture : créations en annexe A, diff du commit en annexe B.
18. Review Handoff : required, publish-in-cycle, L3 borné. Les SHA du handoff de consolidation sont vérifiés après sa publication. Branche `sfia/review-handoff`. Fichier `sfia-review-handoff/latest-chatgpt-review.md`.
19. Verdict : GOVERNED REALIZATION CONSOLIDATION — CANDIDATE PUBLISHED WITH RESERVES.
20. Fake / Real : harness et tests scriptés. Frontières réelles non exercées : Cursor LIVE, Nora LIVE, GitHub REAL au-delà du push de la branche Studio. Bounded REAL proof : cycle suivant.

## Instruction ChatGPT obligatoire

**Instruction ChatGPT obligatoire :**

Avant de répondre à Morris sur ce rapport, ChatGPT doit consulter le fichier Git suivant :

branche : `sfia/review-handoff`
fichier : `sfia-review-handoff/latest-chatgpt-review.md`

ChatGPT doit vérifier sa cohérence avec le rapport Cursor, notamment :
- le cycle et le profil ;
- la branche projet ;
- le HEAD initial et final ;
- la base main ;
- les sources consultées ;
- les fichiers créés ou modifiés ;
- le contenu complet des fichiers créés ;
- les sections complètes modifiées ou le diff utile ;
- l'identité du contenu avant et après synchronisation, si applicable ;
- les validations réalisées ;
- la mergeabilité ou le statut Git attendu ;
- les risques, réserves et écarts ;
- les décisions Morris ;
- le verdict du review pack ;
- le commit et la vérification distante du handoff.

**Après cette vérification**, ChatGPT doit produire une **synthèse globale du cycle** à destination de Morris comprenant **au minimum** :
1. l'objectif et le périmètre du cycle ;
2. les actions et changements réellement réalisés ;
3. les principaux résultats et validations ;
4. les risques, réserves, écarts ou éléments non couverts ;
5. la distinction entre observations, recommandations et décisions déjà validées ;
6. le verdict ChatGPT ;
7. la prochaine décision ou action attendue de Morris.

La synthèse doit être compréhensible sans devoir relire l'intégralité du rapport Cursor ou du review pack, tout en restant fidèle au contenu du handoff Git.

Elle ne doit **pas** transformer une recommandation, une hypothèse ou un résultat technique en décision validée sans GO Morris.

Si le handoff est absent, obsolète, incohérent, incomplet ou synthesis-only, ChatGPT doit répondre :

**REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING**

Si Cursor annonce un handoff publié mais que le fichier distant reste ancien, absent ou incomplet, ChatGPT doit répondre :

**REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED**

**Le rapport Cursor seul ne remplace pas le handoff Git.** ChatGPT doit lire depuis Git :
branche `sfia/review-handoff` · fichier `sfia-review-handoff/latest-chatgpt-review.md`
(jamais le fichier racine historique comme canonique).

## Annexe A — fichiers créés

## Annexe B — diff du commit candidat

### projects/sfia-studio-next/web/src/domains/execution/git-mandate.ts

```ts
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

export function gitMandateInstructionNote(scope: TechnicalContractBody["gitScope"]): string | null {
  if (!scope) return null;
  const issues = gitMandateInconsistencies(scope);
  const ops =
    scope.publicationOps === undefined
      ? "Les opérations Git prévues ne sont pas structurées. Cette absence n'interdit ni n'autorise une opération."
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
```

### projects/sfia-studio-next/web/src/domains/execution/realization-activity.ts

```ts
/**
 * Deterministic activity grammar for one Cursor realization.
 * Tool events are declarations. They are not independent proof.
 * Thinking text, raw output and secrets are not retained.
 */

export type ActivityCategory =
  | "source_consultation"
  | "project_exploration"
  | "file_creation"
  | "file_modification"
  | "command_execution"
  | "test_execution"
  | "git_operation"
  | "difficulty"
  | "state_change"
  | "unrecognized";

export type ActivityPhase = "started" | "completed" | "failed";

export type MappedActivity = {
  key: string;
  category: ActivityCategory;
  phase: ActivityPhase;
  label: string;
  icon: string;
  detail: string | null;
  kind: "activity" | "blockage";
  summary: string;
};

type ToolShape = {
  type?: string;
  args?: Record<string, unknown> | null;
  result?: { status?: string; error?: { message?: string } | null } | null;
};

export type InteractionLike = {
  type?: string;
  callId?: string;
  toolCall?: ToolShape | null;
  status?: string;
  name?: string;
};

const ICONS: Record<ActivityCategory, string> = {
  source_consultation: "file-search",
  project_exploration: "search",
  file_creation: "file-plus",
  file_modification: "file-code",
  command_execution: "terminal",
  test_execution: "flask",
  git_operation: "git-branch",
  difficulty: "alert",
  state_change: "activity",
  unrecognized: "circle",
};

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function clip(value: string, max = 140): string {
  const clean = value.replace(/\s+/g, " ").trim();
  return clean.length <= max ? clean : `${clean.slice(0, max - 1)}…`;
}

const GIT_VERBS = new Set([
  "status",
  "diff",
  "log",
  "show",
  "add",
  "commit",
  "push",
  "pull",
  "fetch",
  "checkout",
  "switch",
  "branch",
  "rev-parse",
  "stash",
  "tag",
]);

/** Classifies a command without retaining its text. */
export function commandClass(command: string): "git" | "test" | "command" {
  const trimmed = command.trim();
  if (/^(?:\/usr\/bin\/)?git\s+[a-z]/i.test(trimmed)) return "git";
  if (
    /\b(vitest|jest|pytest|phpunit)\b/i.test(trimmed) ||
    /\b(npm|pnpm|yarn|bun)\s+(?:run\s+)?test\b/i.test(trimmed) ||
    /\b(cargo|go)\s+test\b/i.test(trimmed)
  ) {
    return "test";
  }
  return "command";
}

function gitVerb(command: string): string | null {
  const match = /^(?:\/usr\/bin\/)?git\s+([a-z][\w-]*)/i.exec(command.trim());
  const verb = match?.[1]?.toLowerCase() ?? "";
  return GIT_VERBS.has(verb) ? verb : null;
}

function toolFailed(tool: ToolShape | null | undefined): boolean {
  return tool?.result?.status === "error";
}

function shellActivity(command: string, phase: ActivityPhase, failed: boolean): Omit<MappedActivity, "key"> {
  const kind = commandClass(command);
  if (kind === "git") {
    const verb = gitVerb(command);
    const remote = verb === "push" || verb === "fetch" || verb === "pull";
    return {
      category: "git_operation",
      phase: failed ? "failed" : phase,
      label: "Opération Git",
      icon: ICONS.git_operation,
      detail: remote
        ? "Publication déclarée. Elle n'est pas prouvée par cet appel."
        : verb
          ? `Action ${verb}.`
          : null,
      kind: failed ? "blockage" : "activity",
      summary: "Opération Git",
    };
  }
  if (kind === "test") {
    return {
      category: "test_execution",
      phase: failed ? "failed" : phase,
      label: "Exécution des tests",
      icon: ICONS.test_execution,
      detail: "Le succès des tests n'est pas établi.",
      kind: failed ? "blockage" : "activity",
      summary: "Exécution des tests",
    };
  }
  return {
    category: "command_execution",
    phase: failed ? "failed" : phase,
    label: "Exécution d'une commande",
    icon: ICONS.command_execution,
    detail: null,
    kind: failed ? "blockage" : "activity",
    summary: "Exécution d'une commande",
  };
}

function fromTool(tool: ToolShape, phase: ActivityPhase, callId: string, ordinal: number): MappedActivity | null {
  const type = text(tool.type) || "unknown";
  const failed = phase === "completed" && toolFailed(tool);
  const actualPhase: ActivityPhase = failed ? "failed" : phase;
  const args = tool.args ?? {};
  let body: Omit<MappedActivity, "key">;
  if (type === "read" || type === "grep" || type === "glob" || type === "semSearch") {
    body = {
      category: "source_consultation",
      phase: actualPhase,
      label: "Consultation des sources",
      icon: ICONS.source_consultation,
      detail: null,
      kind: failed ? "blockage" : "activity",
      summary: "Consultation des sources",
    };
  } else if (type === "ls") {
    body = {
      category: "project_exploration",
      phase: actualPhase,
      label: "Exploration du projet",
      icon: ICONS.project_exploration,
      detail: null,
      kind: failed ? "blockage" : "activity",
      summary: "Exploration du projet",
    };
  } else if (type === "write") {
    body = {
      category: "file_creation",
      phase: actualPhase,
      label: "Création de fichier",
      icon: ICONS.file_creation,
      detail: null,
      kind: failed ? "blockage" : "activity",
      summary: "Création de fichier",
    };
  } else if (type === "edit" || type === "delete") {
    body = {
      category: "file_modification",
      phase: actualPhase,
      label: type === "delete" ? "Suppression de fichier" : "Modification de fichier",
      icon: ICONS.file_modification,
      detail: null,
      kind: failed ? "blockage" : "activity",
      summary: type === "delete" ? "Suppression de fichier" : "Modification de fichier",
    };
  } else if (type === "shell") {
    body = shellActivity(text(args.command), actualPhase, failed);
  } else {
    body = {
      category: "unrecognized",
      phase: actualPhase,
      label: "Événement non reconnu",
      icon: ICONS.unrecognized,
      detail: clip(type, 40),
      kind: failed ? "blockage" : "activity",
      summary: "Événement non reconnu",
    };
  }
  if (failed) {
    body = {
      ...body,
      category: "difficulty",
      icon: ICONS.difficulty,
      label: "Difficulté rencontrée",
      summary: "Difficulté rencontrée",
      detail: null,
      kind: "blockage",
    };
  }
  void args;
  return {
    ...body,
    key: callId ? `sdk:${callId}:${actualPhase}` : `sdk:replay:${type}:${actualPhase}:${ordinal}`,
  };
}

/** Maps one native interaction update. Text, thinking and token deltas are dropped. */
export function mapInteractionUpdate(update: InteractionLike | null | undefined): MappedActivity | null {
  const type = text(update?.type);
  if (type !== "tool-call-started" && type !== "tool-call-completed") return null;
  const tool = update?.toolCall;
  if (!tool?.type) return null;
  const phase: ActivityPhase = type === "tool-call-started" ? "started" : "completed";
  return fromTool(tool, phase, text(update?.callId), 0);
}

type ConversationTurnLike = {
  type?: string;
  turn?: {
    steps?: Array<{ type?: string; message?: ToolShape }>;
  };
};

/** Recovery snapshot. A missing call id does not invent one. */
export function mapConversationTurns(turns: ConversationTurnLike[] | null | undefined): MappedActivity[] {
  const mapped: MappedActivity[] = [];
  let ordinal = 0;
  for (const turn of turns ?? []) {
    if (turn?.type !== "agentConversationTurn") continue;
    for (const step of turn.turn?.steps ?? []) {
      ordinal += 1;
      if (step?.type !== "toolCall" || !step.message?.type) continue;
      const activity = fromTool(step.message, "completed", "", ordinal);
      if (activity) mapped.push(activity);
    }
  }
  return mapped;
}

/** Same call and phase only. Two similar activities with different identities both stay. */
export function dedupeActivities(items: MappedActivity[]): MappedActivity[] {
  const seen = new Set<string>();
  const out: MappedActivity[] = [];
  for (const item of items) {
    if (seen.has(item.key)) continue;
    seen.add(item.key);
    out.push(item);
  }
  return out;
}

export function cockpitSynthesis(input: {
  terminalStatus?: string | null;
  stopRequestedAt?: string | null;
  stopObservedAt?: string | null;
  observations?: Array<{ kind?: string | null; summary?: string | null; phase?: string | null }> | null;
}): string[] {
  if (input.stopRequestedAt && !input.stopObservedAt && input.terminalStatus !== "finished" && input.terminalStatus !== "cancelled") {
    return ["La confirmation de l'arrêt n'est pas établie. Les effets déjà produits restent."];
  }
  if (input.stopObservedAt && input.terminalStatus === "cancelled") {
    return ["Les effets déjà produits restent. Ce n'est pas un rollback."];
  }
  if (input.terminalStatus === "error") return ["Les effets partiels restent. Rien n'est relancé."];
  if (input.terminalStatus === "unknown") return ["Aucune résolution n'est établie. Aucun nouvel envoi n'est lancé."];
  const last = [...(input.observations ?? [])].reverse().find((item) => item.kind === "activity" || item.kind === "blockage");
  if (last?.kind === "blockage") return ["Une difficulté est enregistrée."];
  if (last?.summary && input.terminalStatus !== "finished") return [last.summary];
  if (input.terminalStatus === "finished") return ["La conformité métier n'est pas établie."];
  return ["Les faits enregistrés suffisent pour cette lecture."];
}

export function operationalRealizationFacts(
  live: {
    terminalStatus?: string | null;
    stopRequestedAt?: string | null;
    stopObservedAt?: string | null;
    runId?: string | null;
    observations?: Array<{ kind?: string | null; summary?: string | null }> | null;
    tripleRestitution?: {
      sdk?: { availability?: string | null } | null;
      handoff?: { availability?: string | null } | null;
      productions?: { availability?: string | null } | null;
    } | null;
    appliedModelId?: string | null;
  },
  context?: { requestedModelId?: string | null },
): string[] {
  const facts: string[] = [];
  if (live.stopRequestedAt && !live.stopObservedAt && live.terminalStatus !== "finished") {
    facts.push("Interruption demandée. Sa confirmation n'est pas établie. Les effets déjà produits restent.");
  } else if (live.stopObservedAt && live.terminalStatus === "cancelled") {
    facts.push("Interruption confirmée. Ce n'est pas un rollback.");
  } else if (live.terminalStatus === "finished") {
    facts.push("Fin du run observée. Elle ne qualifie pas la conformité métier.");
  } else if (live.terminalStatus === "error") {
    facts.push("Échec terminal observé. Les effets partiels restent.");
  } else if (live.terminalStatus === "unknown") {
    facts.push("État fournisseur non établi. Aucun nouvel envoi n'en découle.");
  } else if (live.runId) {
    facts.push("Prise en charge observée.");
  } else {
    facts.push("Aucune prise en charge n'est encore observée.");
  }
  const noticed = (live.observations ?? []).filter(
    (item) => item.kind === "activity" || item.kind === "blockage",
  );
  const last = noticed.at(-1);
  if (last?.summary) {
    facts.push(
      last.kind === "blockage"
        ? `Difficulté observée : ${last.summary}`
        : `Dernière activité observée : ${last.summary}`,
    );
  } else if (live.runId && live.terminalStatus !== "finished") {
    facts.push("Aucune activité d'outil n'est encore enregistrée.");
  }
  const triple = live.tripleRestitution;
  if (triple) {
    const phrase = (value: string | null | undefined) => {
      if (!value || value === "expected" || value === "not_received" || value === "not_observed") return "non reçu";
      if (value === "received" || value === "accessible" || value === "publication_observed") return "reçu";
      if (value === "format_incomplete" || value === "publication_declared") return "partiel";
      if (value === "inaccessible" || value === "rejected") return "inaccessible";
      return "non établi";
    };
    const report = phrase(triple.sdk?.availability);
    const handoff = phrase(triple.handoff?.availability);
    const productions = phrase(triple.productions?.availability);
    const productionsLabel = productions === "non reçu" ? "non reçues" : productions === "reçu" ? "reçues" : productions;
    facts.push(`Restitutions techniques : rapport ${report}, handoff ${handoff}, productions ${productionsLabel}.`);
  }
  const requested = context?.requestedModelId?.trim() || "";
  const applied = live.appliedModelId?.trim() || "";
  if (requested && applied) {
    facts.push(
      requested === applied
        ? `Modèle demandé et observé : ${applied}.`
        : `Modèle demandé : ${requested}. Modèle observé : ${applied}.`,
    );
  } else if (requested) {
    facts.push(`Modèle demandé : ${requested}. Modèle servi non établi.`);
  } else if (applied) {
    facts.push(`Modèle observé : ${applied}. Le modèle demandé n'est pas repris ici.`);
  } else {
    facts.push("Modèle servi non établi.");
  }
  return facts.slice(0, 8);
}
```

### projects/sfia-studio-next/web/tests/unit/governed-realization-remediation.test.ts

```ts
import { describe, expect, it } from "vitest";
import { technicalContractFingerprint } from "@/domains/execution/technical-contract-fingerprint";
import {
  gitMandateInconsistencies,
  gitMandateProjectionLines,
  gitScopeFromStatedMandate,
  publicationOpsPhrase,
} from "@/domains/execution/git-mandate";
import {
  cockpitSynthesis,
  commandClass,
  dedupeActivities,
  mapConversationTurns,
  mapInteractionUpdate,
  operationalRealizationFacts,
} from "@/domains/execution/realization-activity";
import { assessHandoffIdentity } from "@/domains/execution/triple-restitution";
import { readHandoffIdentity } from "@/domains/execution/restitution-format";
import { restitutionBootAction } from "@/domains/execution/cursor-autonomous-restitution";
import { mergeAttemptProjection } from "@/domains/execution/attempt-observation";
import type { TechnicalContractBody } from "@/domains/execution/types";

const body = (gitScope: TechnicalContractBody["gitScope"]): TechnicalContractBody => ({
  title: "Contrat",
  engagements: { willDo: "faire", willNotDo: "ne pas", expectedResult: "résultat", pilotControl: "pilote" },
  volets: {
    mission: "mission",
    perimeter: "périmètre",
    capabilitiesAuthority: "capacité",
    stopConditions: "STOP",
    proofsSources: "preuves",
    integrity: "intégrité",
  },
  instructionText: "instruction stable",
  risks: [],
  exclusions: [],
  acceptance: { criteria: ["critère"], expectedProofs: ["preuve"] },
  executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
  stopConditions: ["STOP"],
  reversibilityLimits: ["pas de rollback"],
  gitScope,
});

describe("git mandate", () => {
  it("keeps an omitted operation list distinct from an explicit empty list", () => {
    const omitted = gitScopeFromStatedMandate({
      gitNeed: "required",
      gitEffect: "mutate",
      repositoryFullName: "acme/app",
      baseRef: "main",
      workBranch: null,
    });
    const none = gitScopeFromStatedMandate({
      gitNeed: "required",
      gitEffect: "mutate",
      repositoryFullName: "acme/app",
      baseRef: "main",
      workBranch: null,
      publicationOps: [],
    });
    const published = gitScopeFromStatedMandate({
      gitNeed: "required",
      gitEffect: "mutate",
      repositoryFullName: "acme/app",
      baseRef: "main",
      workBranch: null,
      publicationOps: ["create_branch", "commit", "push"],
      branchChoice: "delegated",
    });
    expect(omitted?.publicationOps).toBeUndefined();
    expect(publicationOpsPhrase(omitted)).toBe("non établies");
    expect(publicationOpsPhrase(none)).toBe("aucune, explicitement");
    expect(published?.publicationOps).toEqual(["create_branch", "commit", "push"]);
    expect(published?.branchChoice).toBe("delegated");
    expect(gitMandateProjectionLines(omitted).join("\n")).toContain("Opérations indiquées : non établies");
    expect(gitMandateProjectionLines(published).join("\n")).toContain("choix délégué");
  });

  it("does not grant a publication from a read effect and keeps the historical fingerprint", () => {
    const read = gitScopeFromStatedMandate({
      gitNeed: "required",
      gitEffect: "read",
      repositoryFullName: "acme/app",
      baseRef: "main",
      workBranch: null,
      publicationOps: ["push"],
    });
    expect(gitMandateInconsistencies(read).join(" ")).toMatch(/consultation/);
    const historical = body({ required: true, repositoryFullName: "acme/app", businessMutation: false });
    const same = body({ required: true, repositoryFullName: "acme/app", businessMutation: false });
    expect(technicalContractFingerprint(historical)).toBe(technicalContractFingerprint(same));
    expect(technicalContractFingerprint(body({ ...historical.gitScope, publicationOps: ["commit"] }))).not.toBe(
      technicalContractFingerprint(historical),
    );
  });

  it("retains a full SHA and drops a short one without echoing it", () => {
    const known = gitScopeFromStatedMandate({
      gitNeed: "required",
      gitEffect: "mutate",
      repositoryFullName: "acme/app",
      baseRef: "main",
      workBranch: "topic",
      branchChoice: "imposed",
      baseSha: "a".repeat(40),
      publicationOps: ["commit"],
    });
    expect(known?.baseSha).toBe("a".repeat(40));
    const rejected = gitScopeFromStatedMandate({
      gitNeed: "required",
      gitEffect: "mutate",
      repositoryFullName: "acme/app",
      baseRef: "main",
      workBranch: "topic",
      baseSha: "abc",
    });
    expect(rejected?.baseSha).toBeUndefined();
    expect(JSON.stringify(rejected)).not.toContain("abc");
  });
});

describe("activity grammar", () => {
  it("maps native tool updates and drops thinking, text and secrets", () => {
    expect(mapInteractionUpdate({ type: "thinking-delta", text: "raisonnement secret" })).toBeNull();
    expect(mapInteractionUpdate({ type: "text-delta", text: "brouillon" })).toBeNull();
    const read = mapInteractionUpdate({
      type: "tool-call-started",
      callId: "c1",
      toolCall: { type: "read", args: { path: "/repo/src/module.ts" } },
    });
    expect(read?.label).toBe("Consultation des sources");
    expect(read?.detail).toBeNull();
    expect(read?.phase).toBe("started");
    const tests = mapInteractionUpdate({
      type: "tool-call-completed",
      callId: "c2",
      toolCall: { type: "shell", args: { command: "npm test --token super-secret" }, result: { status: "success" } },
    });
    expect(tests?.category).toBe("test_execution");
    expect(tests?.phase).toBe("completed");
    expect(JSON.stringify(tests)).not.toContain("super-secret");
    expect(JSON.stringify(tests)).not.toContain("npm");
    const git = mapInteractionUpdate({
      type: "tool-call-completed",
      callId: "c3",
      toolCall: { type: "shell", args: { command: "git push origin topic --token secret" }, result: { status: "success" } },
    });
    expect(git?.category).toBe("git_operation");
    expect(git?.detail).toMatch(/pas prouvée/);
    expect(JSON.stringify(git)).not.toContain("topic");
    expect(JSON.stringify(git)).not.toContain("secret");
    const unknown = mapInteractionUpdate({
      type: "tool-call-started",
      callId: "c4",
      toolCall: { type: "mcp", args: { query: "mot de passe caché" } },
    });
    expect(unknown?.category).toBe("unrecognized");
    expect(JSON.stringify(unknown)).not.toContain("mot de passe");
    expect(commandClass("npm test --token secret")).toBe("test");
  });

  it("keeps two similar calls distinct and does not invent a replay identity", () => {
    const first = mapInteractionUpdate({
      type: "tool-call-completed",
      callId: "c1",
      toolCall: { type: "edit", args: { path: "src/a.ts" }, result: { status: "success" } },
    });
    const second = mapInteractionUpdate({
      type: "tool-call-completed",
      callId: "c2",
      toolCall: { type: "edit", args: { path: "src/a.ts" }, result: { status: "success" } },
    });
    expect(dedupeActivities([first!, second!])).toHaveLength(2);
    const replay = mapConversationTurns([
      {
        type: "agentConversationTurn",
        turn: {
          steps: [
            { type: "toolCall", message: { type: "edit", args: { path: "secret/a.ts" } } },
            { type: "toolCall", message: { type: "edit", args: { path: "secret/b.ts" } } },
          ],
        },
      },
    ]);
    expect(replay).toHaveLength(2);
    expect(replay[0]?.key).not.toBe(replay[1]?.key);
    expect(JSON.stringify(replay)).not.toContain("secret");
  });
});

describe("handoff identity", () => {
  const markdown = [
    "## Identification",
    "",
    "- **projectId** : `prj_example`",
    "- **interventionId** : `itv_example`",
    "- **contractId** : `tctr_example`",
    "- **contractVersion** : `3`",
    "- **contractFingerprint** : `fp`",
    "- **attemptId** : `efx_example`",
    "- **sdkRunId** : *(non fourni)*",
    "- **repository** : `acme/app`",
  ].join("\n");

  it("reads a bold list and treats a declared-absent run as coherent", () => {
    const read = readHandoffIdentity(markdown);
    expect(read?.identity.projectId).toBe("prj_example");
    expect(read?.identity.sdkRunId).toBeUndefined();
    expect(read?.sdkRunDisposition).toBe("absent_declared");
    const assessment = assessHandoffIdentity(markdown, {
      attemptId: "efx_example",
      projectId: "prj_example",
      contractId: "tctr_example",
      contractVersion: 3,
      contractFingerprint: "fp",
      interventionId: "itv_example",
      runId: "run-known-by-studio",
      repository: "acme/app",
    });
    expect(assessment.kind).toBe("coherent");
    expect(assessment.reason).toBe("SDK_RUN_DECLARED_ABSENT");
    expect(JSON.stringify(assessment)).not.toContain("run-known-by-studio");
  });

  it("rejects a contradictory bold identity", () => {
    const duplicated = `${markdown}\n- **projectId** : prj_other`;
    expect(readHandoffIdentity(duplicated)?.duplicateKeys).toContain("projectId");
    expect(
      assessHandoffIdentity(duplicated, {
        attemptId: "efx_example",
        projectId: "prj_example",
        contractId: "tctr_example",
        contractVersion: 3,
        contractFingerprint: "fp",
        interventionId: "itv_example",
        runId: null,
        repository: "acme/app",
      }).kind,
    ).toBe("contradictory");
  });
});

describe("restitution boot", () => {
  it("does not replay a collected PARTIAL dossier and still resumes an unfinished collection", () => {
    expect(restitutionBootAction({
      status: "COMPLETED",
      live: { restitutionPipelineStatus: "PARTIAL", restitutionStartedAt: "t0", restitutionCompletedAt: "t1" },
    })).toBe("skip");
    expect(restitutionBootAction({
      status: "COMPLETED",
      live: { restitutionPipelineStatus: "PARTIAL" },
    })).toBe("collect");
    expect(restitutionBootAction({
      status: "FAILED",
      live: { restitutionPipelineStatus: "FAILED", restitutionQualificationId: "rq_1" },
    })).toBe("skip");
    expect(restitutionBootAction({
      status: "COMPLETED",
      live: { restitutionPipelineStatus: "COLLECTING" },
    })).toBe("collect");
    expect(restitutionBootAction({
      status: "DISPATCHED",
      live: { terminalStatus: null, restitutionPipelineStatus: null },
    })).toBe("skip");
  });
});

describe("observation integrity", () => {
  it("does not replace an established natural end and does not invent a served model", () => {
    const merged = mergeAttemptProjection(
      { terminalStatus: "finished", observations: [] },
      { terminalStatus: "cancelled", observations: [] },
    );
    expect(merged.terminalStatus).toBe("finished");
    const kept = mergeAttemptProjection(
      { stopRequestedAt: "2026-12-11T10:00:00.000Z", observations: [], transmissionFingerprint: "fp" },
      { terminalStatus: "finished", observations: [], transmissionFingerprint: undefined },
    );
    expect(kept.stopRequestedAt).toBe("2026-12-11T10:00:00.000Z");
    expect(kept.transmissionFingerprint).toBe("fp");
    expect(cockpitSynthesis({
      stopRequestedAt: "t",
      terminalStatus: null,
      observations: [],
    }).join(" ")).toMatch(/confirmation/);
    const facts = operationalRealizationFacts({ runId: "run-1", terminalStatus: null, observations: [] }, {
      requestedModelId: "composer-2.5",
    });
    expect(facts.join(" ")).toMatch(/Modèle demandé : composer-2.5/);
    expect(facts.join(" ")).toMatch(/non établi/);
    expect(facts.join(" ")).not.toMatch(/composer-2.5.*observé/);
  });
});
```

## Annexe B — diff du commit 90a5385c

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index d87a1c3e..07190b1d 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -1,6 +1,6 @@
 # SFIA Studio Next — Suivi de la fiabilisation de la réalisation gouvernée (N05–N06)

-**Version :** v0.1 — 11/12/2026, Europe/Paris
+**Version :** v0.2 — 11/12/2026, Europe/Paris, construction DEV
 **Rattachement :** R5 / ML5 ; qualification intégrée N05 (préparation) et N06 (réalisation).
 **Statut :** investigation revue ; orientations A1–A13 validées par Morris en conversation ; remédiation à construire et à qualifier.
 **Mode :** suivi évolutif non normatif, capitalisation des décisions déjà prises et des preuves ; ni nouvelle doctrine, ni Roadmap concurrente, ni spécification d'architecture adoptée.
@@ -220,3 +220,43 @@ La prochaine réalisation engineering doit intégrer dans le même lot les chang
 - Décisions A1–A13 : arbitrages explicites de Morris en conversation les 09 et 11/12, consolidés ici à sa demande. L'esquisse et le mapping des libellés sont distingués des événements réels et de l'architecture détaillée.

 Maintenir ce document comme fil de suivi unique : ajouter les checkpoints, SHA, preuves, réserves, arbitrages, état de recette et prochaine action sans écraser les faits historiques. La publication sur branche candidate ne vaut pas merge. Ne pas inventer de SHA, horodatage fournisseur, état local ni preuve d'exécution.
+
+## 11. Checkpoint de construction — 11/12/2026
+
+Construction DEV sur `fix/next-governed-realization`, base `12aaa8313ecca3c5021de3a229be304161c79b21`, elle-même sur `main@c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Worktree dédié. Aucun commit projet, aucun push de code, aucune PR, aucun merge, aucune promotion. RECETTE 3200 laissée en écoute (PID historique 90663). DEV de qualification visuelle démarré sur 3100 en Cursor SCRIPTED et GitHub scripted. Version produit inchangée : `0.0.0-dev`. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+SDK installé dans ce worktree : `@cursor/sdk` 1.4.2, lockfile inchangé. Aucun appel Cursor LIVE. Les types 1.4.2 exposent `onDelta` (`InteractionUpdate`, dont `tool-call-started` et `tool-call-completed`), `run.status`, `run.conversation()`, `run.supports()`, `durationMs` et `model` lorsqu'ils sont présents. `wait()` n'est plus utilisé pour rafraîchir un run détaché. `onStep` et `run.stream()` ne sont pas un second consommateur. Les deltas de texte, de pensée, de tokens et de sortie shell ne sont pas conservés. Une commande de test ou un `git push` déclaré ne prouve ni le succès des tests ni une publication distante.
+
+Mandat Git : `publicationOps`, `excludedPublicationOps`, `branchChoice` et `baseSha` sont produits par l'outil Nora lorsqu'ils sont fournis. Une liste absente n'est plus projetée comme « aucune ». Une liste vide est une absence explicite. Les incohérences entre champs structurés sont affichées. La prose n'accorde rien. Les empreintes des corps historiques sans ces champs ne changent pas. Aucune réécriture de V1/V2/V3.
+
+Boot : un dossier `PARTIAL`, `COMPLETE` ou `FAILED` n'est pas rejoué. Le démarrage ne relance plus une analyse Nora historique. Une collecte réellement inachevée (`COLLECTING`, `IDLE` ou absente, sans horodatage de collecte) peut reprendre. Une réalisation non terminale reste au superviseur.
+
+Handoff : les lignes d'identité en liste Markdown gras sont lues. Un `sdkRunId` explicitement non fourni reste absent ; Studio ne l'invente pas. Une identité contradictoire est rejetée.
+
+Cockpit : la surface de suivi existante présente l'état, le mandat aéré, l'activité, trois restitutions cliquables si accessibles, une synthèse opérationnelle et la traçabilité repliée. Captures DEV du harness visuel, pas une exécution Procura.
+
+Nora reçoit ces faits opérationnels dans le contexte de continuité lorsqu'elle est sollicitée. Aucun appel de modèle par événement.
+
+Réserves de ce checkpoint : CA04, CA05 LIVE et CA07 LIVE non exécutés ; le test d'intégration PG du texte transmis n'a pas été rejoué dans ce cycle ; le modèle servi reste non établi tant que le SDK ne le rapporte pas ; à 390 px le repère Pilote existant chevauche le texte du périmètre Git. Prochaine action : revue ChatGPT, puis GO Git et campagne REAL distincts. N05–N06 non réceptionnés. N07 et N08 non commencés.
+
+## 12. Checkpoint de consolidation — 11/12/2026
+
+Morris valide les corrections de revue et demande la publication du candidat sur la branche dédiée, en plus du Review Handoff. Cette consigne vaut pour ce cycle. Elle ne modifie pas la méthode SFIA et n'autorise pas un push universel.
+
+Confidentialité : l'activité nominale ne conserve plus la commande, le chemin, la recherche ni le message d'erreur. Elle conserve la catégorie, la phase, l'identifiant d'appel lorsqu'il existe, et un libellé fonctionnel. Une opération Git distante déclarée ne prouve pas la publication.
+
+Intégrité : l'observation LIVE est écrite sous le verrou de la tentative. Une demande STOP ou une fin déjà établie n'est pas remplacée par l'instantané lu avant l'appel SDK. Une observation fournisseur échouée ne rafraîchit pas l'heure de fraîcheur.
+
+Reprise : un dossier PARTIAL ou FAILED déjà horodaté comme collecté n'est pas rejoué. Sans cet horodatage, la collecte interrompue peut reprendre. Une qualification déjà identifiée en échec n'est pas relancée.
+
+UX : Actualiser est en haut du panneau d'activité. Les opérations Git sont lisibles en français. Les SHA complets restent dans la traçabilité. Le bouton « Consulter le rapport » n'est plus dupliqué. À 390 px, le rail ne garde plus une hauteur de viewport. La carte Git mesurée est dans le flux.
+
+Preuves de consolidation : tests unitaires du lot, test PG `ml5-c1-restitution-destination.pg.test.ts` (6 tests), typecheck `src/` sans erreur nouvelle, captures du harness DEV.
+
+Qualification manuelle restante, sans run dans ce cycle :
+- Environnement : DEV ou RECETTE après un GO de promotion distinct. Entrée : Exécution, suivi d'une tentative autorisée.
+- Activité réelle : lancer une réalisation déjà autorisée et vérifier que les libellés n'affichent ni commande ni chemin. Interdit : un secret ou un argument libre dans l'activité.
+- Interruption : demander STOP pendant le run. Attendu : « arrêt demandé » tant que le fournisseur ne confirme pas, puis « interrompue » si le statut annulé est observé. Interdit : un rollback annoncé ou un second envoi.
+- Nora : demander l'avancement dans le fil. Attendu : les faits Studio, pas une conformité. Preuve : la réponse et l'absence de nouvel essai.
+
+CA04, CA05 LIVE, CA07 LIVE et CA12 LIVE restent ouverts. Ils ne bloquent pas la publication du candidat.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 83070762..e3e8ffdf 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,11 @@
+## ÉTAT COURANT — 11/12/2026 — candidat N05–N06 consolidé, publication de branche autorisée
+
+Delivery consolidé sur `fix/next-governed-realization`. Version technique `0.0.0-dev`. Schéma inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA du candidat est celui du commit de ce cycle. RECETTE reste `c664fdd9eb7a8e8fc25da61b16bee6eb739e551a`, BUILD_ID `bSNjwhFFCJnGOdOop14uv`, port 3200. Aucun dispatch réel. Aucune PR, aucun merge. N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS. N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED.
+
+## ÉTAT COURANT — 11/12/2026 — remédiation N05–N06 en DEV, sans commit ni promotion
+
+Delivery non commité sur `fix/next-governed-realization`, base documentaire `12aaa8313ecca3c5021de3a229be304161c79b21`, main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Version technique `0.0.0-dev`. Schéma inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Aucun nouveau BUILD_ID. RECETTE reste `c664fdd9eb7a8e8fc25da61b16bee6eb739e551a`, BUILD_ID `bSNjwhFFCJnGOdOop14uv`, port 3200. DEV visuel 3100, Cursor SCRIPTED, aucun dispatch réel. SDK `@cursor/sdk` 1.4.2 conservé. Le SHA de cette note n'existe pas encore : le diff projet est laissé pour revue. N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS. N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED. N07 DEFERRED. N08 NOT RUN.
+
 ## ÉTAT COURANT — 09/12/2026 — RECETTE réceptionnée ; N05 intégré sur main, CI post-merge verte

 Delivery `2026-12-09-next-n05-integrated-recette`. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA servi en RECETTE reste `c664fdd9eb7a8e8fc25da61b16bee6eb739e551a`, BUILD_ID `bSNjwhFFCJnGOdOop14uv`, port 3200. Le SHA de cette note est le commit documentaire qui la contient : il ne remplace pas le build servi. Arbre `web/` `de725dd3f18502516b8e679cdf040cf336e13b1b`, identique à `8d0b6357` et à `c664fdd9`.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index 70979d52..4bf5599f 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -1,5 +1,17 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement

+## Checkpoint — 11/12/2026 — consolidation du candidat N05–N06
+
+Le candidat consolidé corrige la confidentialité de l'activité, la concurrence STOP à la persistance, les phases d'activité et la finition UX validée par Morris. Le test PG `ml5-c1-restitution-destination` est passé (6). Les preuves LIVE CA04, CA05, CA07 et CA12 restent hors de ce cycle et sont préparées comme qualification manuelle. Publication Git de la branche dédiée autorisée. Pas de promotion RECETTE.
+
+## Checkpoint — 11/12/2026 — remédiation intégrée N05–N06, DEV, revue non close
+
+N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS. N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED. N07 DEFERRED. N08 NOT RUN. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Aucun nouveau dispatch réel. Aucune promotion.
+
+Construction sur `fix/next-governed-realization@12aaa831` plus le diff non commité de ce cycle. Preuves de ce cycle : tests unitaires du mandat Git, de la grammaire d'activité, du parseur de handoff, du boot PARTIAL et de la projection de suivi ; typecheck des sources sans erreur nouvelle sur `src/` ; captures navigateur du harness visuel DEV 3100 en mode scripté. CA04, CA05 LIVE et CA07 LIVE restent à produire sous GO distinct. Le registre du 09/12 ci-dessous reste l'état de sortie historique de N05 ; il n'est pas réécrit.
+
+Proposition normative, non appliquée : synchroniser la Roadmap et les oracles N06 pour distinguer fin de run, interruption demandée, interruption confirmée, retour partiel et conformité N07. Cette proposition n'est pas une décision Morris.
+
 ## État de sortie — 09/12/2026 — N05 intégré sur main, CI post-merge verte ; préparation N06 sans GO

 N05 ACCEPTED WITH RESERVES — SORTIE DE PHASE VALIDÉE PAR MORRIS ; E4 ACCEPTED WITH RESERVES BY MORRIS — macro-lot réceptionné ; RECETTE CANDIDATE ACCEPTED WITH RESERVES (c664fdd9, build bSNjwhFFCJnGOdOop14uv) ; GITHUB APP RECETTE ALIGNMENT CONFIRMED (Morris + ChatGPT) ; N05 INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED ; N06 NOT AUTHORIZED / NOT RUN ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index f36abce5..f9b7d3ce 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -407,9 +407,11 @@ export function ContractViewer(props: {
                       </details>
                       <p data-testid="contract-git">{gitScopeLabel(c.gitScope)}</p>
                       <p data-testid="contract-git-ops">
-                        {c.gitScope?.publicationOps?.length
-                          ? `Opérations indiquées : ${c.gitScope.publicationOps.join(", ")}.`
-                          : "Aucune opération Git indiquée."}
+                        {c.gitScope?.publicationOps === undefined
+                          ? "Opérations prévues non établies."
+                          : c.gitScope.publicationOps.length
+                            ? `Opérations indiquées : ${c.gitScope.publicationOps.join(", ")}.`
+                            : "Aucune opération de publication prévue."}
                       </p>
                     </>
                   ) : null}
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 53f202af..3fa74b99 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -96,10 +96,15 @@ type AttemptRow = {
     } | null;
     observationState?: string | null;
     observationFreshAt?: string | null;
+    appliedModelId?: string | null;
+    providerDurationMs?: number | null;
     observations?: Array<{
       key: string;
       kind?: string;
       summary: string;
+      detail?: string | null;
+      category?: string | null;
+      icon?: string | null;
       source: string;
       observedAt?: string;
       mode?: string;
@@ -140,6 +145,7 @@ type AttemptRow = {
         bounded?: boolean;
         currentAccess?: string | null;
         provenance?: string;
+        observedAt?: string | null;
       };
       handoffMarkdown?: string | null;
       interpretation?: { conformance?: string | null } | null;
@@ -159,11 +165,19 @@ type AttemptRow = {
     contractVersion: number;
     workspaceKey?: string;
     effectProviderMode?: string;
+    modelId?: string;
   };
   createdAt: string;
   updatedAt: string;
 };

+function declaredBranch(report: string | null | undefined): string | null {
+  if (!report) return null;
+  const match = /"branchUsed"\s*:\s*"([^"\\]{1,200})"/.exec(report);
+  const value = match?.[1]?.trim();
+  return value || null;
+}
+
 type ContractRow = {
   id: string;
   contractKey: string;
@@ -1245,6 +1259,11 @@ export function CursorRealizationSurface(props: {
           projectName={props.projectName ?? "Projet"}
           interventionTitle={contract?.interventionId ? interventionTitle.get(contract.interventionId) ?? null : null}
           contractTitle={contract?.body.title ?? followedAttempt.plan.contractKey}
+          mission={contract?.body.engagements.willDo ?? null}
+          gitScope={contract?.body.gitScope}
+          observedBranch={declaredBranch(followedAttempt.live.sdkOriginalReport?.originalText)}
+          requestedModelId={followedAttempt.plan.modelId ?? null}
+          appliedModelId={followedAttempt.live.appliedModelId ?? null}
           contractKey={followedAttempt.plan.contractKey}
           contractVersion={followedAttempt.plan.contractVersion}
           modeLabel={
@@ -1289,14 +1308,15 @@ export function CursorRealizationSurface(props: {
             interpretation: triple?.interpretation?.conformance === "normalized" ? "variante normalisée" : null,
             reportReceivedAt: followedAttempt.live.sdkOriginalReport?.receivedAt ?? null,
             handoffCollectedAt: triple?.handoff.observedAt ?? null,
-            productionsObservedAt: null,
+            productionsObservedAt: followedAttempt.live.tripleRestitution?.productions.observedAt ?? null,
+            providerDurationMs: followedAttempt.live.providerDurationMs ?? null,
           }}
           observations={observations}
           restitutions={[
             {
               key: "report",
-              label: "Rapport SDK",
-              description: "Synthèse originale reçue",
+              label: "Rapport Cursor",
+              description: "Compte rendu original",
               availability: restitutionAvailabilityLabel(triple?.sdk.availability),
               detail: triple?.sdk.reason ?? null,
               currentAccess: triple?.sdk.currentAccess,
@@ -1304,8 +1324,8 @@ export function CursorRealizationSurface(props: {
             },
             {
               key: "handoff",
-              label: "Review Handoff Git",
-              description: triple?.handoff.commitSha ? `Commit ${triple.handoff.commitSha.slice(0, 12)}` : "Référence non établie",
+              label: "Review Handoff",
+              description: "Dossier technique pour Nora",
               availability: restitutionAvailabilityLabel(triple?.handoff.availability),
               detail: triple?.handoff.path ?? null,
               currentAccess: triple?.handoff.currentAccess,
@@ -1314,7 +1334,7 @@ export function CursorRealizationSurface(props: {
             {
               key: "productions",
               label: "Productions Git",
-              description: triple?.productions.commitSha ? `Travail ${triple.productions.commitSha.slice(0, 12)}` : "Référence non observée",
+              description: "Fichiers et livrables publiés",
               availability: restitutionAvailabilityLabel(triple?.productions.availability),
               detail: triple?.productions.commitSha ? triple.productions.commitSha.slice(0, 12) : null,
               currentAccess: triple?.productions.currentAccess === "authorized" || triple?.productions.currentAccess === "inaccessible" || triple?.productions.currentAccess === "unidentified" || triple?.productions.currentAccess === "not_collected" ? triple.productions.currentAccess : null,
@@ -2121,15 +2141,15 @@ export function CursorRealizationSurface(props: {
                     ) : null}
                     <ul className="fig-followup-restitutions">
                       <li data-testid="restitution-sdk">
-                        <span className="fig-followup-restitution-copy"><strong>Rapport SDK</strong><span>Synthèse originale</span></span>
+                        <span className="fig-followup-restitution-copy"><strong>Rapport Cursor</strong><span>Compte rendu original</span></span>
                         <span className="fig-followup-restitution-access"><span data-tone={focusAttempt.live.tripleRestitution?.sdk.availability === "received" ? "ready" : "partial"}>{restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.sdk.availability)}</span></span>
                       </li>
                       <li data-testid="restitution-handoff">
-                        <span className="fig-followup-restitution-copy"><strong>Review Handoff Git</strong><span>{focusAttempt.live.tripleRestitution?.handoff.commitSha?.slice(0, 12) ?? "Référence non établie"}</span></span>
+                        <span className="fig-followup-restitution-copy"><strong>Review Handoff</strong><span>Dossier technique pour Nora</span></span>
                         <span className="fig-followup-restitution-access"><span data-tone={focusAttempt.live.tripleRestitution?.handoff.currentAccess === "authorized" ? "ready" : "missing"}>{restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.handoff.availability)}</span></span>
                       </li>
                       <li data-testid="restitution-productions">
-                        <span className="fig-followup-restitution-copy"><strong>Productions Git</strong><span>{focusAttempt.live.tripleRestitution?.productions.commitSha?.slice(0, 12) ?? "Référence non observée"}</span></span>
+                        <span className="fig-followup-restitution-copy"><strong>Productions Git</strong><span>Fichiers et livrables publiés</span></span>
                         <span className="fig-followup-restitution-access"><span data-tone={focusAttempt.live.tripleRestitution?.productions.currentAccess === "authorized" ? "ready" : "missing"}>{restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.productions.availability)}</span></span>
                       </li>
                     </ul>
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index faa22783..00433794 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -1,14 +1,15 @@
 "use client";

 import { SafeMarkdown } from "@/components/SafeMarkdown";
+import { gitMandateReading } from "@/domains/execution/git-mandate";
+import { cockpitSynthesis } from "@/domains/execution/realization-activity";
 import {
-  followupCollects,
+  durationCaption,
   formatFollowupTime,
   mandateRestrictionLine,
   operationalDiagnosticsOf,
   projectFollowupEvents,
   projectRealizationFollowup,
-  realizationDuration,
   significantFollowupEvent,
   type FollowupAction,
   type FollowupObservation,
@@ -37,7 +38,12 @@ type Props = {
   projectName: string;
   interventionCode?: string | null;
   interventionTitle: string | null;
+  mission?: string | null;
   contractTitle: string;
+  gitScope?: Parameters<typeof gitMandateReading>[0];
+  observedBranch?: string | null;
+  requestedModelId?: string | null;
+  appliedModelId?: string | null;
   contractKey: string;
   contractVersion: number;
   modeLabel: string;
@@ -91,6 +97,60 @@ function statusTone(item: FollowupRestitution): "ready" | "partial" | "missing"
   return "ready";
 }

+function ActivityGlyph({ name }: { name: string }) {
+  const common = { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", "aria-hidden": true as const };
+  if (name === "file-search" || name === "search") {
+    return (
+      <svg {...common}><circle cx="7" cy="7" r="4.25" stroke="currentColor" strokeWidth="1.4" /><path d="M10.2 10.2 13 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
+    );
+  }
+  if (name === "file-plus" || name === "file-code") {
+    return (
+      <svg {...common}><path d="M4 2.5h5l3 3V13.5H4v-11Z" stroke="currentColor" strokeWidth="1.4" /><path d="M9 2.5V6h3.2" stroke="currentColor" strokeWidth="1.4" /></svg>
+    );
+  }
+  if (name === "flask") {
+    return (
+      <svg {...common}><path d="M6.5 2.5h3M7.2 2.5v3.2L4.2 12a1.6 1.6 0 0 0 1.4 2.3h4.8A1.6 1.6 0 0 0 11.8 12L8.8 5.7V2.5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg>
+    );
+  }
+  if (name === "git-branch") {
+    return (
+      <svg {...common}><circle cx="4.5" cy="3.5" r="1.4" stroke="currentColor" strokeWidth="1.3" /><circle cx="4.5" cy="12.5" r="1.4" stroke="currentColor" strokeWidth="1.3" /><circle cx="11.5" cy="6.5" r="1.4" stroke="currentColor" strokeWidth="1.3" /><path d="M4.5 4.9v6.2M4.5 8.2c0-1 .8-1.7 1.8-1.7H10" stroke="currentColor" strokeWidth="1.3" /></svg>
+    );
+  }
+  if (name === "alert") {
+    return (
+      <svg {...common}><circle cx="8" cy="8" r="5.25" stroke="currentColor" strokeWidth="1.4" /><path d="M8 5.2v3.4M8 11h.01" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
+    );
+  }
+  if (name === "check") {
+    return (
+      <svg {...common}><circle cx="8" cy="8" r="5.25" stroke="currentColor" strokeWidth="1.4" /><path d="M5.4 8.2 7.1 9.9 10.7 6.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
+    );
+  }
+  if (name === "refresh") {
+    return (
+      <svg {...common}><path d="M13 8a5 5 0 1 1-1.2-3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /><path d="M13 2.8V5.2H10.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
+    );
+  }
+  if (name === "terminal") {
+    return (
+      <svg {...common}><rect x="2.5" y="3.5" width="11" height="9" rx="1.4" stroke="currentColor" strokeWidth="1.4" /><path d="M5 6.5 7 8l-2 1.5M8.2 9.5H11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
+    );
+  }
+  return (
+    <svg {...common}><circle cx="8" cy="8" r="5.25" stroke="currentColor" strokeWidth="1.4" /><path d="M8 5.5v2.8l1.8 1.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
+  );
+}
+
+function phaseLabel(phase: string): string {
+  if (phase === "started") return "Commencée";
+  if (phase === "completed") return "Terminée";
+  if (phase === "failed") return "Échouée";
+  return "Phase non établie";
+}
+
 function shortRef(value: string | null, empty: string): string {
   if (!value) return empty;
   return value.length > 12 ? value.slice(0, 12) : value;
@@ -98,7 +158,7 @@ function shortRef(value: string | null, empty: string): string {

 export function RealizationFollowup(props: Props) {
   const view = projectRealizationFollowup(props.source);
-  const duration = realizationDuration(props.source);
+  const duration = durationCaption({ ...props.source, providerDurationMs: props.source.providerDurationMs });
   const events = projectFollowupEvents(props.source);
   const terminalObservation = [...(props.source.observations ?? [])].reverse().find((item) => item.kind === "natural_end") ?? null;
   const finishedView = view.kind === "finished_available" || view.kind === "finished_partial";
@@ -109,8 +169,6 @@ export function RealizationFollowup(props: Props) {
         ? `Fin observée · ${formatFollowupTime(props.source.terminalObservedAt)}`
         : "Fin observée. Son instant exact n'est pas établi."
     : null;
-  const attemptRef = shortRef(props.technical.attemptId, "1");
-  const contractRef = shortRef(props.contractKey, "contrat");
   const limitLine = mandateRestrictionLine(props.source.mandateRestrictions);
   const diagnostics = operationalDiagnosticsOf(props.source);
   const reportItem = props.restitutions.find((item) => item.key === "report");
@@ -120,6 +178,16 @@ export function RealizationFollowup(props: Props) {
   const repositoryLine = sameRepository
     ? props.repository
     : `Autorisé ${props.authorizedRepository ?? "non établi"} · observé ${props.repository ?? "non observé"}`;
+  const gitReading = gitMandateReading(props.gitScope);
+  const synthesis = cockpitSynthesis({
+    terminalStatus: props.source.terminalStatus,
+    stopRequestedAt: props.source.stopRequestedAt,
+    stopObservedAt: props.source.stopObservedAt,
+    observations: props.source.observations,
+  });
+  const refreshKind = view.action === "reconcile" || view.kind === "running" || view.kind === "blocked" || view.kind === "stop_requested"
+    ? "reconcile"
+    : "refresh";
   const gitFiles = props.productions.filter((item) => item.reason !== "SDK_NATIVE_REFERENCE" && item.reason !== "MANIFEST_SELF_REFERENCE" && item.reason !== "MANIFEST_SELF_REFERENCE_WITHOUT_SHA");
   const nativeRefs = props.productions.filter((item) => item.reason === "SDK_NATIVE_REFERENCE");
   const manifestRefs = props.productions.filter((item) => item.reason === "MANIFEST_SELF_REFERENCE" || item.reason === "MANIFEST_SELF_REFERENCE_WITHOUT_SHA");
@@ -128,31 +196,33 @@ export function RealizationFollowup(props: Props) {
       <div className="fig-followup">
         <article className="fig-followup-panel" data-testid="followup-identity">
           <div className="fig-followup-identity-body">
-          <p className="fig-followup-kicker">{props.interventionCode ?? props.interventionTitle ?? "Intervention"} / {contractRef} / V{props.contractVersion} · Tentative {attemptRef}</p>
+          <p className="fig-followup-kicker">{view.title}</p>
           <h3 className="fig-followup-mission">{props.contractTitle}</h3>
           <p className="fig-followup-badge-row">
             <span className="fig-followup-badge" data-tone={view.tone} data-testid="followup-badge">{view.badge}</span>
           </p>
-          <p className="fig-followup-meta">
-            {props.modeLabel}
-            {duration ? `   /   Durée : ${duration}` : "   /   Durée non établie"}
-          </p>
+          <p className="fig-followup-meta">{props.interventionTitle ?? props.projectName}</p>
+          {duration ? <p className="fig-followup-meta">{duration}</p> : <p className="fig-followup-meta">Durée non établie</p>}
           <div className="fig-followup-rule" />
           <section className="fig-followup-card" data-testid="followup-situation">
-            <h4>{view.headline}</h4>
-            <p>{view.situation}</p>
+            <p>{props.mission?.trim() || view.situation}</p>
+            <p className="fig-followup-meta">Cursor · contrat V{props.contractVersion} · {view.badge}</p>
             {observedLine ? <p className="fig-followup-observed">{observedLine}</p> : null}
           </section>
-          <p className="fig-followup-kicker">Mandat et corrélation</p>
-          <section className="fig-followup-card fig-followup-mandate">
-            <p className="fig-followup-mandate-title">{props.projectName}{props.interventionTitle ? ` / ${props.interventionTitle}` : ""}</p>
-            <p className="fig-followup-mandate-contract">Contrat {contractRef} · V{props.contractVersion} · Tentative #{attemptRef}</p>
-            <p className="fig-followup-meta">{repositoryLine} · {props.branch ?? "branche non établie"} · base {shortRef(props.baseSha, "non établie")}</p>
-            <p className="fig-followup-limit">{limitLine}</p>
+          <section className="fig-followup-card" data-testid="followup-git">
+            <h4>Périmètre Git</h4>
+            {gitReading.lines.map((line) => <p key={line}>{line}</p>)}
+            {props.observedBranch ? <p>Branche déclarée : {props.observedBranch}.</p> : null}
+            {repositoryLine !== props.repository ? <p>{repositoryLine}</p> : null}
+            {gitReading.alert ? <p className="fig-followup-alert" data-testid="followup-git-alert">{gitReading.alert}</p> : null}
+            <details className="fig-followup-limits" data-testid="followup-limits">
+              <summary>Consulter les limites</summary>
+              <p>{limitLine}</p>
+            </details>
           </section>
           <section className="fig-followup-card" data-testid="followup-reminder">
             <h4 className="fig-followup-note-title">À retenir</h4>
-            <p>{view.reminder}</p>
+            {synthesis.map((line) => <p key={line}>{line}</p>)}
           </section>
           </div>
           <div className="fig-followup-identity-foot">
@@ -235,40 +305,74 @@ export function RealizationFollowup(props: Props) {
           ) : null}
           {props.panel === "activity" ? (
             <div className="fig-followup-stack">
-              <p className="fig-followup-kicker">Tentative {attemptRef} / observations Cursor</p>
-              <h3 className="fig-followup-mission">Activité de la réalisation</h3>
-              <p className="fig-followup-meta">Derniers événements significatifs · provenance explicite</p>
-              <div className="fig-followup-activity" data-testid="followup-events">
+              <div className="fig-followup-activity-head">
+                <h3 className="fig-followup-mission">Activité de la réalisation</h3>
+                <button
+                  type="button"
+                  className="fig-followup-refresh"
+                  data-testid="followup-refresh"
+                  aria-label="Actualiser l'activité"
+                  disabled={props.busy}
+                  onClick={() => props.onAction(refreshKind)}
+                >
+                  <ActivityGlyph name="refresh" />
+                  <span>Actualiser</span>
+                </button>
+              </div>
+              <div className="fig-followup-activity" data-testid="followup-events" aria-live="polite">
                 {events.length === 0 ? <p>Aucune observation enregistrée.</p> : events.map((event, index) => (
-                  <p className="fig-followup-event" data-significant={significantFollowupEvent(event) ? "true" : undefined} key={`${event.at ?? "none"}-${index}`}>
+                  <p className="fig-followup-event" data-significant={significantFollowupEvent(event) ? "true" : undefined} key={`${event.summary}-${event.at ?? "none"}-${index}`}>
+                    <span className="fig-followup-glyph" data-icon={event.icon ?? "activity"}><ActivityGlyph name={event.icon ?? "activity"} /></span>
                     <span>{formatFollowupTime(event.at)}</span>
-                    <span>{event.source}</span>
-                    <span>{event.summary}</span>
+                    <span>
+                      {event.summary}
+                      {event.phase ? <em className="fig-followup-event-detail">{phaseLabel(event.phase)}</em> : null}
+                      {event.detail ? <em className="fig-followup-event-detail">{event.detail}</em> : null}
+                    </span>
                   </p>
                 ))}
               </div>
               <p className="fig-followup-kicker">Restitution de la tentative</p>
               <p className="fig-followup-meta">Trois éléments distincts · disponibilité, pas conformité</p>
               <ul className="fig-followup-restitutions" data-testid="followup-restitutions">
-                {props.restitutions.map((item) => (
-                  <li key={item.key}>
-                    <span className="fig-followup-restitution-copy">
-                      <strong>{item.label}</strong>
-                      <span>{item.description}</span>
-                    </span>
-                    <span className="fig-followup-restitution-access">
-                      <span data-testid={`followup-restitution-${item.key}`} data-tone={statusTone(item)}>{accessLabel(item)}</span>
+                {props.restitutions.map((item) => {
+                  const panel = item.key === "report" ? "report" : item.key;
+                  const icon = item.key === "report" ? "file-code" : item.key === "handoff" ? "file-search" : "git-branch";
+                  if (!item.consultable) {
+                    return (
+                      <li key={item.key}>
+                        <div className="fig-followup-restitution-row" aria-disabled="true">
+                          <ActivityGlyph name={icon} />
+                          <span className="fig-followup-restitution-copy">
+                            <strong>{item.label}</strong>
+                            <span>{item.description}</span>
+                          </span>
+                          <span data-testid={`followup-restitution-${item.key}`} data-tone={statusTone(item)}>{accessLabel(item)}</span>
+                          <span className="fig-followup-chevron" aria-hidden="true" />
+                        </div>
+                      </li>
+                    );
+                  }
+                  return (
+                    <li key={item.key}>
                       <button
                         type="button"
-                        className="fig-followup-quiet"
-                        disabled={!item.consultable || props.busy}
-                        onClick={() => props.onPanel(item.key === "report" ? "report" : item.key)}
+                        className="fig-followup-restitution-row"
+                        disabled={props.busy}
+                        aria-label={`${item.label}. ${item.description}. ${accessLabel(item)}`}
+                        onClick={() => props.onPanel(panel)}
                       >
-                        {item.key === "report" ? "Consulter le rapport" : item.key === "handoff" ? "Ouvrir le handoff" : "Consulter les productions"}
+                        <ActivityGlyph name={icon} />
+                        <span className="fig-followup-restitution-copy">
+                          <strong>{item.label}</strong>
+                          <span>{item.description}</span>
+                        </span>
+                        <span data-testid={`followup-restitution-${item.key}`} data-tone={statusTone(item)}>{accessLabel(item)}</span>
+                        <span className="fig-followup-chevron" aria-hidden="true">›</span>
                       </button>
-                    </span>
-                  </li>
-                ))}
+                    </li>
+                  );
+                })}
               </ul>
               <div className="fig-followup-dock">
               <div className="fig-followup-trace-row">
@@ -284,6 +388,8 @@ export function RealizationFollowup(props: Props) {
                     <div><dt>Empreinte du rapport</dt><dd><code>{props.technical.fingerprint ?? "non établie"}</code></dd></div>
                     <div><dt>Commit du handoff</dt><dd><code>{props.handoffSha ?? "non établi"}</code></dd></div>
                     <div><dt>Référence du contrat</dt><dd><code>{props.contractKey}</code></dd></div>
+                    <div><dt>Modèle demandé</dt><dd>{props.requestedModelId ?? "non établi"}</dd></div>
+                    <div><dt>Modèle observé</dt><dd>{props.appliedModelId ?? "non établi"}</dd></div>
                     <div><dt>Restrictions de mandat</dt><dd>{limitLine}</dd></div>
                     <div><dt>Diagnostics opérationnels</dt><dd>{diagnostics.join(" · ") || "aucun"}</dd></div>
                     <div><dt>Réserves</dt><dd>{view.reserves.join(" · ") || "aucune réserve enregistrée"}</dd></div>
@@ -295,23 +401,14 @@ export function RealizationFollowup(props: Props) {
                 {view.action === "stop" ? (
                   <button type="button" className="fig-followup-button fig-followup-button-accent" data-testid="followup-action-stop" disabled={props.busy} onClick={() => props.onAction("stop")}>Demander STOP</button>
                 ) : null}
-                {view.action === "reconcile" || view.action === "refresh" ? (
-                  <button type="button" className="fig-followup-button fig-followup-button-accent" data-testid={view.action === "refresh" ? "followup-action-refresh" : "followup-action-reconcile"} disabled={props.busy} onClick={() => props.onAction(view.action === "refresh" ? "refresh" : "reconcile")}>Actualiser</button>
-                ) : null}
                 {view.action === "resume" ? (
                   <button type="button" className="fig-followup-button fig-followup-button-accent" data-testid="followup-action-resume" disabled={props.busy} onClick={() => props.onAction("resume")}>Reprendre la réalisation</button>
                 ) : null}
-                {view.action === "report" ? (
-                  <button type="button" className="fig-followup-button fig-followup-button-accent" data-testid="followup-action-report" disabled={props.busy || !reportItem?.consultable} onClick={() => { if (reportItem?.consultable) props.onPanel("report"); }}>Consulter le rapport</button>
-                ) : null}
               </div>
               <div className="fig-followup-actions fig-followup-actions-secondary">
-                {followupCollects(view.kind) && view.action !== "refresh" && view.action !== "reconcile" ? (
-                  <button type="button" className="fig-followup-button" data-testid="followup-action-refresh" disabled={props.busy} onClick={() => props.onAction("refresh")}>Actualiser</button>
-                ) : null}
                 <button type="button" className="fig-followup-button" data-testid="followup-results" onClick={props.onResults}>Voir les résultats</button>
               </div>
-              <p className="fig-followup-observed">{view.reminder}</p>
+              {view.reminder && view.kind !== "finished_available" ? <p className="fig-followup-observed">{view.reminder}</p> : null}
               </div>
             </div>
           ) : null}
diff --git a/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx b/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx
index e7b2ad58..b814c97c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx
@@ -137,6 +137,16 @@ export function VisualReferenceFrame(props: {
         projectName={identity.projectName}
         interventionCode={identity.interventionCode}
         interventionTitle={identity.interventionTitle}
+        mission="Rendre le composant d'éligibilité autonome, dans le périmètre autorisé."
+        gitScope={{
+          required: true,
+          gitEffect: "mutate",
+          repositoryFullName: identity.repository,
+          baseRef: "main",
+          workBranch: identity.branch,
+          branchChoice: "delegated",
+          publicationOps: ["create_branch", "commit", "push"],
+        }}
         contractTitle={identity.contractTitle}
         contractKey={identity.contractKey}
         contractVersion={identity.contractVersion}
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts b/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
index 69fccdd3..6f47dbb8 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
@@ -19,6 +19,10 @@ export type FollowupAction = "stop" | "reconcile" | "refresh" | "report" | "resu

 export type FollowupObservation = {
   summary: string;
+  detail?: string | null;
+  category?: string | null;
+  icon?: string | null;
+  phase?: string | null;
   source?: string | null;
   observedAt?: string | null;
   mode?: string | null;
@@ -29,6 +33,9 @@ export type FollowupEvent = {
   at: string | null;
   source: string;
   summary: string;
+  detail?: string | null;
+  icon?: string | null;
+  phase?: string | null;
   significant?: boolean;
 };

@@ -44,6 +51,7 @@ export type FollowupSource = {
   ackReceivedAt?: string | null;
   runObservedAt?: string | null;
   terminalObservedAt?: string | null;
+  providerDurationMs?: number | null;
   stopRequestedAt?: string | null;
   stopObservedAt?: string | null;
   terminalStatus?: string | null;
@@ -174,15 +182,30 @@ export function projectRealizationFollowup(input: FollowupSource): RealizationFo
     return view({
       kind: "stopped",
       badge: "Arrêtée",
-      title: "Réalisation arrêtée",
+      title: "Réalisation interrompue",
       description: "L'arrêt est confirmé. Les restitutions déjà reçues restent consultables.",
       headline: "Arrêt confirmé",
-      situation: "L'arrêt est observé. Les effets déjà produits restent.",
+      situation: "L'arrêt est observé. Les effets déjà produits restent. Ce n'est pas un rollback.",
       reminder: "Un arrêt confirmé se distingue d'un refus de mandat.",
       action: "refresh",
       tone: "warn",
     }, availableCount, reserves);
   }
+  if (input.terminalStatus === "cancelled") {
+    return view({
+      kind: "confirm",
+      badge: "Non confirmé",
+      title: "Arrêt non confirmé",
+      description: "Un statut annulé est observé. La confirmation de l'interruption n'est pas établie.",
+      headline: "Arrêt non confirmé",
+      situation: input.stopRequestedAt
+        ? "La demande est enregistrée. Le fournisseur n'a pas confirmé l'arrêt."
+        : "Le fournisseur signale une annulation. Elle n'est pas une demande du Pilote.",
+      reminder: "Les effets déjà produits restent. Ce n'est pas un rollback.",
+      action: "refresh",
+      tone: "warn",
+    }, availableCount, reserves);
+  }
   if (input.terminalStatus === "error" || input.status === "FAILED") {
     return view({
       kind: "failed",
@@ -212,10 +235,8 @@ export function projectRealizationFollowup(input: FollowupSource): RealizationFo
         ? "Le run est terminé. Studio a reçu la synthèse SDK et retrouvé les deux références Git."
         : "Le run est terminé. Une ou plusieurs restitutions manquent encore.",
       reminder: complete
-        ? input.currentAccessAuthorized === true
-          ? "3/3 disponibles · qualification D8/D9 au lot 3."
-          : "3/3 collectées · l'accès courant se vérifie sur chaque ligne."
-        : "Actualiser la collecte relit la même tentative.",
+        ? "La conformité reste à qualifier."
+        : "Une restitution technique manque encore.",
       action: complete ? "report" : "refresh",
       tone: complete ? "done" : "warn",
     }, availableCount, reserves);
@@ -350,6 +371,29 @@ export function realizationDuration(input: FollowupSource): string | null {
   return observedDuration(start, end);
 }

+function formatProviderDuration(durationMs: number): string {
+  const totalSeconds = Math.max(0, Math.round(durationMs / 1000));
+  if (totalSeconds < 60) return totalSeconds <= 1 ? "moins d'une minute" : `${totalSeconds} s`;
+  const minutes = Math.floor(totalSeconds / 60);
+  const seconds = totalSeconds % 60;
+  return seconds === 0 ? `${minutes} min` : `${minutes} min ${seconds} s`;
+}
+
+/** Studio bounds and, when reported, the provider duration. Collection time is not an end. */
+export function durationCaption(input: FollowupSource): string | null {
+  const studio = realizationDuration(input);
+  const provider =
+    typeof input.providerDurationMs === "number" && Number.isFinite(input.providerDurationMs)
+      ? formatProviderDuration(input.providerDurationMs)
+      : null;
+  if (provider && studio) {
+    return `Durée fournisseur : ${provider}. Durée observée par Studio : ${studio}.`;
+  }
+  if (studio) return `Durée observée par Studio : ${studio}. L'heure exacte de fin fournisseur n'est pas établie.`;
+  if (provider) return `Durée fournisseur : ${provider}. Les bornes observées par Studio sont incomplètes.`;
+  return null;
+}
+
 /** Contract texts already persisted. Observation codes are not accepted here. */
 export function mandateRestrictionsFromContract(body: {
   stopConditions?: string[] | null;
@@ -381,6 +425,15 @@ export function followupCollects(kind: FollowupKind): boolean {
   return kind === "finished_available" || kind === "finished_partial" || kind === "stopped" || kind === "failed";
 }

+function iconForKind(kind: string | null | undefined): string {
+  if (kind === "blockage" || kind === "failure") return "alert";
+  if (kind === "natural_end" || kind === "stop_confirmed") return "check";
+  if (kind === "stop_requested" || kind === "stop_unconfirmed") return "alert";
+  if (kind === "takeover" || kind === "resume") return "activity";
+  if (kind === "observation_gap") return "circle";
+  return "activity";
+}
+
 export function significantFollowupEvent(event: FollowupEvent): boolean {
   return event.significant === true || /^(Fin du run|Échec du run|Rapport original reçu|Review Handoff collecté|Productions Git observées)/.test(event.summary);
 }
@@ -390,7 +443,10 @@ export function projectFollowupEvents(input: FollowupSource): FollowupEvent[] {
     at: item.observedAt ?? null,
     source: item.source ?? "Studio",
     summary: item.summary,
-    significant: item.kind === "natural_end",
+    detail: item.detail ?? null,
+    icon: item.icon ?? iconForKind(item.kind),
+    phase: item.phase ?? null,
+    significant: item.kind === "natural_end" || item.kind === "failure" || item.kind === "stop_confirmed",
   }));
   const hasNaturalEnd = (input.observations ?? []).some((item) => item.kind === "natural_end");
   const finishedNow = input.terminalStatus === "finished" || input.status === "COMPLETED";
@@ -418,9 +474,15 @@ export function projectFollowupEvents(input: FollowupSource): FollowupEvent[] {
   if (input.productionsObservedAt) {
     events.push({ at: input.productionsObservedAt, source: "Git", summary: "Productions Git observées." });
   }
-  const lead = events.filter(significantFollowupEvent);
-  const history = events.filter((event) => !significantFollowupEvent(event));
-  return [...lead, ...history];
+  return events
+    .map((event, index) => ({ event, index }))
+    .sort((a, b) => {
+      const left = a.event.at ? Date.parse(a.event.at) : Number.POSITIVE_INFINITY;
+      const right = b.event.at ? Date.parse(b.event.at) : Number.POSITIVE_INFINITY;
+      if (left !== right) return left - right;
+      return a.index - b.index;
+    })
+    .map((item) => item.event);
 }

 export function formatFollowupTime(value: string | null): string {
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
index 4019b0cb..7e683158 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
@@ -165,6 +165,7 @@ export function gitScopeLabel(scope: {
   if (!scope) return "Le contrat n'indique pas de dépôt.";
   if (scope.determinantUnknown) return "Le contrat n'établit pas encore le besoin Git.";
   const name = scope.repositoryFullName?.trim();
+  const opsKnown = scope.publicationOps !== undefined && scope.publicationOps !== null;
   const ops = scope.publicationOps ?? [];
   if (!name) {
     return scope.required
@@ -175,12 +176,18 @@ export function gitScopeLabel(scope: {
     return `Dépôt indiqué : ${name}. Le contrat décrit une consultation.`;
   }
   if (scope.gitEffect === "mutate" || scope.businessMutation) {
-    return `Dépôt indiqué : ${name}. Le contrat décrit une modification.`;
+    const planned = opsKnown
+      ? ops.length > 0
+        ? ` Opérations prévues : ${ops.join(", ")}.`
+        : " Aucune opération de publication n'est prévue."
+      : " Les opérations prévues ne sont pas établies.";
+    return `Dépôt indiqué : ${name}. Le contrat décrit une modification.${planned}`;
   }
   if (ops.length > 0) {
     return `Dépôt indiqué : ${name}. Opérations indiquées : ${ops.join(", ")}.`;
   }
-  return `Dépôt indiqué : ${name}.`;
+  if (!opsKnown) return `Dépôt indiqué : ${name}. Les opérations prévues ne sont pas établies.`;
+  return `Dépôt indiqué : ${name}. Aucune opération de publication n'est prévue.`;
 }

 /** Reading aid for the three known restitutions. The stored sentence remains the opposable text. */
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 0a8edf3c..21245d01 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -7799,8 +7799,9 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
 .fig-followup-observed { margin: 12px 0 0; color: #6cdbba; font-size: 11px; font-weight: 500; }
 .fig-followup-limit { margin: 8px 0 0; color: #e6ba76; font-size: 11px; }
 .fig-followup-activity {
-  flex: 0 0 191px;
-  height: 191px;
+  flex: 1 1 auto;
+  min-height: 180px;
+  max-height: 320px;
   margin-top: 12px;
   padding: 4px 13px;
   overflow: auto;
@@ -7808,9 +7809,49 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   border-radius: 8px;
   background: #1b2639;
 }
+.fig-followup-activity-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
+.fig-followup-activity-head .fig-followup-mission { margin: 0; }
+.fig-followup-refresh {
+  display: inline-flex;
+  align-items: center;
+  gap: 6px;
+  flex: 0 0 auto;
+  min-height: 32px;
+  padding: 0 10px;
+  border: 1px solid #2b3850;
+  border-radius: 8px;
+  background: #1b2639;
+  color: #d5dcf0;
+  font-size: 12px;
+  cursor: pointer;
+}
+.fig-followup-refresh:disabled { opacity: 0.55; cursor: default; }
+.fig-followup-refresh:focus-visible { outline: 2px solid #7477ed; outline-offset: 2px; }
+.fig-followup-glyph { color: #8ea0c0; display: inline-flex; margin-top: 2px; }
+.fig-followup-event[data-significant="true"] .fig-followup-glyph { color: #6cdbba; }
+.fig-followup-event-detail { display: block; color: #a3b0c7; font-style: normal; font-size: 12px; margin-top: 2px; }
+.fig-followup-alert { color: #e6ba76; }
+.fig-followup-limits { margin-top: 8px; color: #a3b0c7; }
+.fig-followup-limits summary { cursor: pointer; }
+.fig-followup-restitution-row {
+  width: 100%;
+  display: grid;
+  grid-template-columns: 16px minmax(0, 1fr) auto 12px;
+  gap: 10px;
+  align-items: center;
+  padding: 0;
+  border: 0;
+  background: transparent;
+  color: inherit;
+  text-align: left;
+  cursor: pointer;
+}
+.fig-followup-restitution-row[aria-disabled="true"] { cursor: default; }
+.fig-followup-restitution-row:focus-visible { outline: 2px solid #7477ed; outline-offset: 2px; }
+.fig-followup-chevron { color: #8ea0c0; }
 .fig-followup-event {
   display: grid;
-  grid-template-columns: 72px 69px minmax(0, 1fr);
+  grid-template-columns: 16px 72px minmax(0, 1fr);
   gap: 8px;
   margin: 0;
   padding: 11px 0;
@@ -7818,8 +7859,7 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   overflow-wrap: anywhere;
 }
 .fig-followup-event:first-child { border-top: 0; }
-.fig-followup-event span:first-child { color: #a3b0c7; font-size: 12px; font-weight: 500; }
-.fig-followup-event span:nth-child(2) { color: #7477ed; font-size: 11px; font-weight: 600; }
+.fig-followup-event span:nth-child(2) { color: #a3b0c7; font-size: 12px; font-weight: 500; }
 .fig-followup-event span:nth-child(3) { color: #f3f5ff; font-size: 13px; }
 .fig-followup-restitutions { list-style: none; margin: 8px 0 0; padding: 0; }
 .fig-cursor-realization .fig-followup-restitutions > li,
@@ -7842,10 +7882,14 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
 .fig-followup-restitution-access { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
 .fig-followup-restitution-copy strong { color: #f3f5ff; font-size: 14px; font-weight: 600; }
 .fig-followup-restitution-copy span { color: #a3b0c7; font-size: 12px; }
-.fig-followup-restitution-access > span { color: #a3b0c7; font-size: 12px; font-weight: 600; text-align: left; }
-.fig-followup-restitution-access > span[data-tone="ready"] { color: #6cdbba; }
-.fig-followup-restitution-access > span[data-tone="partial"] { color: #e6ba76; }
-.fig-followup-restitution-access > span[data-tone="missing"] { color: #7787a4; }
+.fig-followup-restitution-row > span[data-tone],
+.fig-followup-restitution-access > span { color: #a3b0c7; font-size: 12px; font-weight: 600; text-align: right; }
+.fig-followup-restitution-access > span[data-tone="ready"],
+.fig-followup-restitution-row > span[data-tone="ready"] { color: #6cdbba; }
+.fig-followup-restitution-access > span[data-tone="partial"],
+.fig-followup-restitution-row > span[data-tone="partial"] { color: #e6ba76; }
+.fig-followup-restitution-access > span[data-tone="missing"],
+.fig-followup-restitution-row > span[data-tone="missing"] { color: #8ea0c0; }
 .fig-followup-quiet {
   border: 0;
   background: transparent;
@@ -7946,7 +7990,12 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   .fig-followup-identity-body { min-height: auto; overflow: visible; }
 }
 @media (max-height: 860px) {
-  .fig-followup-activity { flex-basis: 140px; height: 140px; }
+  .fig-followup-activity { min-height: 140px; max-height: 220px; }
+}
+@media (max-width: 640px) {
+  .fig-followup-event { grid-template-columns: 16px minmax(0, 1fr); }
+  .fig-followup-event span:nth-child(2) { grid-column: 2; }
+  .fig-followup-restitution-row { grid-template-columns: 16px minmax(0, 1fr); }
 }

 .fig-cursor-realization {
diff --git a/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts b/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
index 3832d7ce..5e25671c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
@@ -30,7 +30,7 @@ export function finishedReferenceSource(): FollowupSource {
         observedAt: "2026-12-01T08:52:30.000Z",
         source: "Git",
         kind: "activity",
-        summary: "Productions publiées · workSha vérifié",
+        summary: "Productions publiées",
       },
       {
         observedAt: "2026-12-01T08:53:55.000Z",
@@ -52,8 +52,8 @@ export function finishedReferenceRestitutions(): FollowupRestitution[] {
   return [
     {
       key: "report",
-      label: "Rapport SDK",
-      description: "Synthèse originale · verdict déclaré",
+      label: "Rapport Cursor",
+      description: "Compte rendu original",
       availability: "Reçu",
       detail: null,
       currentAccess: "authorized",
@@ -61,8 +61,8 @@ export function finishedReferenceRestitutions(): FollowupRestitution[] {
     },
     {
       key: "handoff",
-      label: "Review Handoff Git",
-      description: "Dossier de tentative · commit immuable (exemple)",
+      label: "Review Handoff",
+      description: "Dossier technique pour Nora",
       availability: "Accessible",
       detail: null,
       currentAccess: "authorized",
@@ -71,7 +71,7 @@ export function finishedReferenceRestitutions(): FollowupRestitution[] {
     {
       key: "productions",
       label: "Productions Git",
-      description: "horizon/app · workSha observé (exemple)",
+      description: "Fichiers et livrables publiés",
       availability: "Publié",
       detail: null,
       currentAccess: "authorized",
@@ -111,10 +111,14 @@ export function referenceSource(state: string | null | undefined): FollowupSourc
   return finished;
 }

-const pendingRestitution = (key: FollowupRestitution["key"], label: string): FollowupRestitution => ({
+const pendingRestitution = (
+  key: FollowupRestitution["key"],
+  label: string,
+  description: string,
+): FollowupRestitution => ({
   key,
   label,
-  description: "Pas encore reçue",
+  description,
   availability: "Non reçue",
   detail: null,
   currentAccess: "not_collected",
@@ -128,14 +132,14 @@ export function referenceRestitutions(state: string | null | undefined): Followu
   if (state === "finished_partial" || state === "12.18" || state === "stopped" || state === "12.19" || state === "failed" || state === "12.20") {
     return [
       { ...finished[0]!, consultable: true, currentAccess: "authorized" },
-      pendingRestitution("handoff", "Review Handoff Git"),
-      pendingRestitution("productions", "Productions Git"),
+      pendingRestitution("handoff", "Review Handoff", "Dossier technique pour Nora"),
+      pendingRestitution("productions", "Productions Git", "Fichiers et livrables publiés"),
     ];
   }
   return [
-    pendingRestitution("report", "Rapport SDK"),
-    pendingRestitution("handoff", "Review Handoff Git"),
-    pendingRestitution("productions", "Productions Git"),
+    pendingRestitution("report", "Rapport Cursor", "Compte rendu original"),
+    pendingRestitution("handoff", "Review Handoff", "Dossier technique pour Nora"),
+    pendingRestitution("productions", "Productions Git", "Fichiers et livrables publiés"),
   ];
 }

diff --git a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
index 9a394b98..0c7354f7 100644
--- a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
+++ b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
@@ -417,6 +417,19 @@ html.studio-shell-lock body {
     flex-direction: column;
   }

+  aside.studio-shell-rail,
+  .studio-shell-rail-inner {
+    position: relative;
+    height: auto !important;
+    max-height: none !important;
+    width: 100% !important;
+    overflow: visible;
+  }
+
+  .studio-shell-rail-foot {
+    position: static;
+  }
+
   .studio-shell-main {
     padding: 1rem 1rem 1.25rem;
   }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
index fc8a3c18..61bd4853 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
@@ -53,6 +53,15 @@ export const CursorContractProductionArgsSchema = z.object({
   repositoryFullName: z.string().min(3).max(200).optional(),
   baseRef: z.string().min(1).max(200).optional(),
   workBranch: z.string().min(1).max(200).optional(),
+  /**
+   * Planned Git operations. Omit the field when they are not established.
+   * An empty list is an explicit absence of planned publication, not an inference from prose.
+   */
+  publicationOps: z.array(z.enum(["create_branch", "commit", "push"])).max(3).optional(),
+  excludedPublicationOps: z.array(z.enum(["create_branch", "commit", "push"])).max(3).optional(),
+  branchChoice: z.enum(["imposed", "delegated", "unspecified"]).optional(),
+  /** Full commit SHA only. A short or invalid value is not stored as a base. */
+  baseSha: z.string().min(1).max(80).optional(),
   realizationOperation: RealizationOperationSchema.optional(),
   /** References Studio must verify. They are not creation authority. */
   contractKey: z.string().min(3).max(120).optional(),
@@ -102,7 +111,7 @@ export function buildCursorContractProductionTool(journal: CursorContractProduct
   return tool({
     name: "submit_cursor_contract_production",
     description:
-      "Record the technical mission for Cursor. This call is the only preparation. Do not also emit intent d7.prepare_cursor_contract. The intervention title names the subject. The contract title names the realization. Keep both titles when the same work is only enriched. productionInstruction states what Cursor must do, with the chapters you choose. On a punctual revision, keep the applicable requirements, limits, tests and sources, and add the new demand. It is not a summary of preparing this contract. realizationSources lists references Cursor must consult; documents you only read do not belong there. An internal project document uses documentProposal and d4.create_document or d4.revise_document, not this tool. A file an external executor must create in a repository is a technical mission, distinct from that internal document and from a Git publication. Restate the whole applicable mission, including on an enrichment, not only the delta and not the act of editing this contract. Also record the verifiable result, proofs, needed capabilities, needed permissions, mission-specific stop and reversibility, and whether Git is required. A needed permission is not a granted permission. gitNeed says whether the mission needs Git. gitEffect=read consults or works from the repository. gitEffect=mutate changes the business repository. gitNeed=not_required means Git is not needed. Excluding a remote publication does not set gitNeed=not_required: state that exclusion in exclusions or willNotDo. An authorizable operation is not an effective authorization. When more than one contract exists, pass contractId or contractKey of the one to revise. Without that reference Studio does not choose a contract. Set realizationOperation to revise when the mission should be recorded or updated. If no contract exists yet, do not invent an identifier: Studio records version 1. An explicit key that does not exist is not turned into a new mission. Use new_mission for an independent mission and same_intervention for a distinct contract in the current intervention. applicability=unchanged_applicable confirms the exact current contract remains applicable and does not create a version. This call captures arguments only and does not write the version. Do not tell the pilot that a version was recorded. Studio records a DRAFT after it still owns the turn. This call does not authorize or dispatch.",
+      "Record the technical mission for Cursor. This call is the only preparation. Do not also emit intent d7.prepare_cursor_contract. The intervention title names the subject. The contract title names the realization. Keep both titles when the same work is only enriched. productionInstruction states what Cursor must do, with the chapters you choose. On a punctual revision, keep the applicable requirements, limits, tests and sources, and add the new demand. It is not a summary of preparing this contract. realizationSources lists references Cursor must consult; documents you only read do not belong there. An internal project document uses documentProposal and d4.create_document or d4.revise_document, not this tool. A file an external executor must create in a repository is a technical mission, distinct from that internal document and from a Git publication. Restate the whole applicable mission, including on an enrichment, not only the delta and not the act of editing this contract. Also record the verifiable result, proofs, needed capabilities, needed permissions, mission-specific stop and reversibility, and whether Git is required. publicationOps lists planned Git operations and must be omitted when they are not established; an empty list means none are planned and is not inferred from prose. excludedPublicationOps lists operations explicitly excluded. branchChoice=delegated lets the executor name the branch; branchChoice=imposed requires workBranch. baseSha is a known 40-hex commit, otherwise omit it. A named branch is not the branch later observed. A needed permission is not a granted permission. gitNeed says whether the mission needs Git. gitEffect=read consults or works from the repository. gitEffect=mutate changes the business repository. gitNeed=not_required means Git is not needed. Excluding a remote publication does not set gitNeed=not_required: state that exclusion in exclusions or willNotDo. An authorizable operation is not an effective authorization. When more than one contract exists, pass contractId or contractKey of the one to revise. Without that reference Studio does not choose a contract. Set realizationOperation to revise when the mission should be recorded or updated. If no contract exists yet, do not invent an identifier: Studio records version 1. An explicit key that does not exist is not turned into a new mission. Use new_mission for an independent mission and same_intervention for a distinct contract in the current intervention. applicability=unchanged_applicable confirms the exact current contract remains applicable and does not create a version. This call captures arguments only and does not write the version. Do not tell the pilot that a version was recorded. Studio records a DRAFT after it still owns the turn. This call does not authorize or dispatch.",
     parameters: CursorContractProductionArgsSchema,
     execute: async (args: CursorContractProductionArgs) => {
       journal.submissions.push({
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index ab2e8655..9fb84160 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -6,6 +6,12 @@

 import { canonicalContractProduction } from "./cursor-contract-production-tool";
 import type { TurnOwnershipFence } from "./turn-command";
+import {
+  gitMandateInstructionNote,
+  gitScopeFromStatedMandate,
+  type BranchChoice,
+  type PublicationOperation,
+} from "@/domains/execution/git-mandate";
 import { prepareTechnicalContractFromNora } from "@/domains/execution/nora-contract-prepare";
 import type { TechnicalContractBody } from "@/domains/execution/types";
 import {
@@ -69,28 +75,12 @@ function gitScopeFromNora(input: {
   repositoryFullName: string | null;
   baseRef: string | null;
   workBranch: string | null;
+  publicationOps?: PublicationOperation[] | null;
+  excludedPublicationOps?: PublicationOperation[] | null;
+  branchChoice?: BranchChoice | null;
+  baseSha?: string | null;
 }): TechnicalContractBody["gitScope"] {
-  const stated = {
-    ...(input.repositoryFullName ? { repositoryFullName: input.repositoryFullName } : {}),
-    ...(input.baseRef ? { baseRef: input.baseRef } : {}),
-    ...(input.workBranch ? { workBranch: input.workBranch } : {}),
-  };
-  if (input.gitNeed === "unknown") {
-    return { required: false, determinantUnknown: true, ...stated };
-  }
-  if (input.gitNeed === "not_required") {
-    return { required: false, determinantUnknown: false, gitEffect: "none", businessMutation: false, ...stated };
-  }
-  if (input.gitEffect === "read" || input.gitEffect === "mutate") {
-    return {
-      required: true,
-      determinantUnknown: false,
-      gitEffect: input.gitEffect,
-      businessMutation: input.gitEffect === "mutate",
-      ...stated,
-    };
-  }
-  return { required: true, determinantUnknown: false, ...stated };
+  return gitScopeFromStatedMandate(input);
 }

 export function draftBodyFromInvestigation(
@@ -120,6 +110,10 @@ export function draftBodyFromInvestigation(
     repositoryFullName?: string | null;
     baseRef?: string | null;
     workBranch?: string | null;
+    publicationOps?: PublicationOperation[] | null;
+    excludedPublicationOps?: PublicationOperation[] | null;
+    branchChoice?: BranchChoice | null;
+    baseSha?: string | null;
   },
 ): TechnicalContractBody {
   const title = opts?.title?.trim() || "Contrat de réalisation";
@@ -178,6 +172,24 @@ export function draftBodyFromInvestigation(
           : statedGitEffect === "mutate"
             ? "Besoin Git : requis, avec une modification du dépôt métier déclarée. Les opérations autorisables ne sont pas exécutées d'office et ne sont pas une autorisation effective."
             : "Besoin Git : requis. L'effet sur le dépôt n'est pas qualifié. Aucune publication n'est autorisée par cette seule formulation.";
+  const statedScope = gitScopeFromNora({
+    gitNeed: statedGitNeed,
+    gitEffect: statedGitEffect,
+    repositoryFullName: opts?.repositoryFullName ?? null,
+    baseRef: opts?.baseRef ?? null,
+    workBranch: opts?.workBranch ?? null,
+    publicationOps: opts?.publicationOps,
+    excludedPublicationOps: opts?.excludedPublicationOps,
+    branchChoice: opts?.branchChoice,
+    baseSha: opts?.baseSha,
+  });
+  const rejectedSha = Boolean(opts?.baseSha?.trim()) && !statedScope?.baseSha;
+  const mandateNote = [
+    gitMandateInstructionNote(statedScope),
+    rejectedSha ? "Un SHA a été proposé dans un format non retenu. Aucune base exacte n'est établie." : null,
+  ]
+    .filter(Boolean)
+    .join(" ");
   const instruction = [
     `# Instruction technique`,
     ``,
@@ -195,6 +207,7 @@ export function draftBodyFromInvestigation(
       ? `Sources nécessaires à la réalisation : ${realizationSources.join("; ")}`
       : `Sources nécessaires à la réalisation : non distinguées dans cet appel. L'instruction ci-dessus fait foi.`,
     gitLimit,
+    mandateNote,
     `Préparer n'autorise pas. Aucun envoi sans décision du Pilote.`,
     `Une perte de propriété du tour n'autorise aucun effet tardif.`,
   ]
@@ -279,13 +292,7 @@ export function draftBodyFromInvestigation(
       "Pas de rollback automatique des effets Cursor",
       ...missionReversibility,
     ],
-    gitScope: gitScopeFromNora({
-      gitNeed,
-      gitEffect: opts?.gitEffect ?? null,
-      repositoryFullName: opts?.repositoryFullName ?? null,
-      baseRef: opts?.baseRef ?? null,
-      workBranch: opts?.workBranch ?? null,
-    }),
+    gitScope: statedScope,
   };
 }

@@ -353,6 +360,10 @@ export type NoraContractBridgeInput = {
   repositoryFullName?: string | null;
   baseRef?: string | null;
   workBranch?: string | null;
+  publicationOps?: PublicationOperation[] | null;
+  excludedPublicationOps?: PublicationOperation[] | null;
+  branchChoice?: BranchChoice | null;
+  baseSha?: string | null;
   interventionId?: string | null;
 };

@@ -508,6 +519,10 @@ export async function bridgeNoraTurnToContractPreparation(
     repositoryFullName: canonical.repositoryFullName ?? input.repositoryFullName,
     baseRef: canonical.baseRef ?? input.baseRef,
     workBranch: canonical.workBranch ?? input.workBranch,
+    publicationOps: canonical.publicationOps ?? input.publicationOps,
+    excludedPublicationOps: canonical.excludedPublicationOps ?? input.excludedPublicationOps,
+    branchChoice: canonical.branchChoice ?? input.branchChoice,
+    baseSha: canonical.baseSha ?? input.baseSha,
   });
   const { resolvePreparationContractKey } = await import(
     "@/domains/execution/realization-continuity"
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
index 16f53606..9348bafe 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
@@ -6,6 +6,7 @@
 import { and, eq } from "drizzle-orm";
 import { db } from "@/db/client";
 import { effectAttempts, realizationQualifications, technicalContracts } from "@/db/schema";
+import { operationalRealizationFacts } from "@/domains/execution/realization-activity";
 import { capitalizeAcquis } from "@/domains/knowledge/service";
 import type { TurnOwnershipFence } from "@/domains/conversation/turn-command";
 import {
@@ -66,6 +67,7 @@ export type RealizationContinuityContext = {
   criteria: ContinuityCriterion[];
   establishedGaps: ContinuityGap[];
   declarations: string[];
+  operationalFacts: string[];
 };

 export async function resolveRealizationContinuityContext(input: {
@@ -96,8 +98,22 @@ export async function resolveRealizationContinuityContext(input: {
     contractId?: string;
     contractVersion?: number;
     contractFingerprint?: string;
+    modelId?: string;
+  };
+  type AttemptLive = {
+    restitutionDossierVersion?: number;
+    terminalStatus?: string | null;
+    stopRequestedAt?: string | null;
+    stopObservedAt?: string | null;
+    runId?: string | null;
+    appliedModelId?: string | null;
+    observations?: Array<{ kind?: string; summary?: string }> | null;
+    tripleRestitution?: {
+      sdk?: { availability?: string | null } | null;
+      handoff?: { availability?: string | null } | null;
+      productions?: { availability?: string | null } | null;
+    } | null;
   };
-  type AttemptLive = { restitutionDossierVersion?: number };
   let plan: AttemptPlan | null = null;
   let live: AttemptLive | null = null;
   try {
@@ -180,6 +196,10 @@ export async function resolveRealizationContinuityContext(input: {
     criteria: structured.criteria,
     establishedGaps: structured.establishedGaps,
     declarations: structured.declarations,
+    operationalFacts:
+      status === "authorized" || status === "unavailable"
+        ? operationalRealizationFacts(live ?? {}, { requestedModelId: plan?.modelId ?? null })
+        : [],
   };
 }

@@ -365,6 +385,7 @@ function empty(
     criteria: [],
     establishedGaps: [],
     declarations: [],
+    operationalFacts: [],
   };
 }

@@ -414,6 +435,12 @@ export function continuityContextSnippets(context: RealizationContinuityContext)
     lines.push(`Déclaration non vérifiée : ${declaration}`);
   }
   for (const item of context.recommendations) lines.push(`Recommandation, non décidée : ${item}`);
+  lines.push("Faits opérationnels Studio, distincts de l'avis Nora et de la conformité :");
+  if (context.operationalFacts.length === 0) {
+    lines.push("Aucun fait opérationnel supplémentaire n'est enregistré.");
+  } else {
+    for (const fact of context.operationalFacts) lines.push(fact);
+  }
   return lines;
 }

diff --git a/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts b/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
index 134dd204..74662801 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
@@ -23,6 +23,10 @@ export type AttemptObservation = {
   observedAt: string;
   occurredAt?: string | null;
   summary: string;
+  detail?: string | null;
+  category?: string | null;
+  icon?: string | null;
+  phase?: "started" | "completed" | "failed" | null;
   mode: "SCRIPTED" | "LIVE" | "STUDIO";
 };

diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 99dcb41c..59000251 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -102,6 +102,61 @@ async function mergeLockedProjection(
   });
 }

+/**
+ * Persists one observation under the attempt row lock.
+ * A STOP or a terminal fact written during the provider read is not replaced
+ * by the snapshot taken before that read.
+ */
+async function persistObservedProjection(
+  attemptId: string,
+  patch: Partial<CursorLiveProjection>,
+  options?: { completeIfDispatched?: boolean },
+): Promise<{ status: string; live: CursorLiveProjection } | null> {
+  return db.transaction(async (tx) => {
+    const row = (
+      await tx
+        .select()
+        .from(effectAttempts)
+        .where(eq(effectAttempts.id, attemptId))
+        .for("update")
+        .limit(1)
+    )[0];
+    if (!row) return null;
+    const current = parseLive(row.resultJson);
+    const {
+      stopRequestedAt: _ignoredStop,
+      transmissionText: _ignoredText,
+      transmissionFingerprint: _ignoredFp,
+      limits: incomingLimits,
+      ...safePatch
+    } = patch;
+    const stopConfirmed =
+      safePatch.terminalStatus === "cancelled" && current.stopRequestedAt && !current.stopObservedAt
+        ? new Date().toISOString()
+        : undefined;
+    const live = mergeAttemptProjection(current, {
+      ...safePatch,
+      limits: [...new Set([...(current.limits ?? []), ...(incomingLimits ?? [])])],
+      ...(stopConfirmed ? { stopObservedAt: stopConfirmed } : {}),
+    });
+    const terminal =
+      live.terminalStatus === "finished" ||
+      live.terminalStatus === "error" ||
+      live.terminalStatus === "cancelled";
+    const status =
+      options?.completeIfDispatched && terminal && row.status === "DISPATCHED" ? "COMPLETED" : row.status;
+    await tx
+      .update(effectAttempts)
+      .set({
+        resultJson: JSON.stringify(live),
+        status,
+        updatedAt: new Date(),
+      })
+      .where(eq(effectAttempts.id, attemptId));
+    return { status, live };
+  });
+}
+
 function effectAlreadyObservable(live: CursorLiveProjection): boolean {
   return Boolean(
     live.providerInvokedAt || live.ackReceivedAt || live.runObservedAt || live.agentId || live.runId,
@@ -1629,7 +1684,23 @@ export async function dispatchCursorExecution(input: {
     limits: dispatched.limits,
     observationState: "current" as const,
     observationFreshAt: dispatched.runObservedAt ?? new Date().toISOString(),
+    ...(dispatched.appliedModelId ? { appliedModelId: dispatched.appliedModelId } : {}),
+    ...(typeof dispatched.providerDurationMs === "number"
+      ? { providerDurationMs: dispatched.providerDurationMs }
+      : {}),
     observations: [
+      ...(dispatched.activities ?? []).map((item) => ({
+        key: item.key,
+        kind: item.kind,
+        source: "SDK" as const,
+        observedAt: dispatched.runObservedAt ?? new Date().toISOString(),
+        summary: item.summary,
+        detail: item.detail,
+        category: item.category,
+        icon: item.icon,
+        phase: item.phase,
+        mode: observedMode === "SUBSTITUTE" ? "LIVE" as const : observedMode,
+      })),
       ...(dispatched.runId
         ? [
             {
@@ -2228,15 +2299,62 @@ export async function reconcileCursorExecution(input: {
       workspaceCwd: plan.workspaceCwd,
       realEffectAuthorized: true,
     });
-    const nextLive: CursorLiveProjection = {
-      ...live,
+    const observedAt = new Date().toISOString();
+    const observedMode = effectObservationMode(plan.effectProviderMode, observed.limits);
+    const activityRows = (observed.activities ?? []).map((item) => ({
+      key: item.key,
+      kind: item.kind,
+      source: "SDK" as const,
+      observedAt,
+      summary: item.summary,
+      detail: item.detail,
+      category: item.category,
+      icon: item.icon,
+      phase: item.phase,
+      mode: observedMode === "SUBSTITUTE" ? "LIVE" as const : observedMode,
+    }));
+    const terminalRows =
+      observed.terminalStatus === "finished"
+        ? [
+            {
+              key: `natural-end:${row.id}`,
+              kind: "natural_end" as const,
+              source: "SDK" as const,
+              observedAt,
+              summary:
+                "Fin du run observée par Studio. L'instant exact du fournisseur n'est pas repris comme heure de fin.",
+              mode: observedMode === "SUBSTITUTE" ? "LIVE" as const : observedMode,
+            },
+          ]
+        : observed.terminalStatus === "error"
+          ? [
+              {
+                key: `failure:${row.id}`,
+                kind: "failure" as const,
+                source: "SDK" as const,
+                observedAt,
+                summary: "Échec du run observé. Les effets partiels restent.",
+                mode: observedMode === "SUBSTITUTE" ? "LIVE" as const : observedMode,
+              },
+            ]
+          : [];
+    const nextLive: CursorLiveProjection = mergeAttemptProjection(live, {
       terminalStatus: observed.terminalStatus ?? live.terminalStatus,
-      lastActivitySummary:
-        observed.lastActivitySummary ?? live.lastActivitySummary,
-      reportStatus:
-        observed.terminalStatus === "finished" ? "EXPECTED" : live.reportStatus,
+      lastActivitySummary: observed.lastActivitySummary ?? live.lastActivitySummary,
+      reportStatus: observed.terminalStatus === "finished" ? "EXPECTED" : live.reportStatus,
       limits: [...new Set([...limits, ...(observed.limits ?? [])])],
-    };
+      ...(observed.observationRead
+        ? { observationState: "current" as const, observationFreshAt: observedAt, observationSuspensionReason: null }
+        : {}),
+      ...(observed.appliedModelId ? { appliedModelId: observed.appliedModelId } : {}),
+      ...(typeof observed.providerDurationMs === "number"
+        ? { providerDurationMs: observed.providerDurationMs }
+        : {}),
+      ...(observed.terminalStatus === "cancelled" && live.stopRequestedAt && !live.stopObservedAt
+        ? { stopObservedAt: observedAt }
+        : {}),
+      observations: [...activityRows, ...terminalRows],
+    });
     const terminal =
       nextLive.terminalStatus === "finished" ||
       nextLive.terminalStatus === "error" ||
@@ -2284,19 +2402,16 @@ export async function reconcileCursorExecution(input: {
           };
         }
       } else {
-        await db
-          .update(effectAttempts)
-          .set({
-            status: "COMPLETED",
-            resultJson: JSON.stringify(payload),
-            updatedAt: new Date(),
-          })
-          .where(
-            and(
-              eq(effectAttempts.id, row.id),
-              eq(effectAttempts.status, "DISPATCHED"),
-            ),
-          );
+        const persisted = await persistObservedProjection(row.id, payload, { completeIfDispatched: true });
+        if (persisted) {
+          return {
+            attemptId: row.id,
+            status: persisted.status as "COMPLETED",
+            live: persisted.live,
+            limits: persisted.live.limits ?? [],
+            scriptedReportMarkdown: observedReport,
+          };
+        }
       }
       // C21 — autonomous restitution after LIVE terminal.
       try {
@@ -2326,24 +2441,17 @@ export async function reconcileCursorExecution(input: {
         scriptedReportMarkdown: observedReport,
       };
     }
-    // Non-terminal observation — persist activity, stay DISPATCHED.
-    await db
-      .update(effectAttempts)
-      .set({
-        resultJson: JSON.stringify(nextLive),
-        updatedAt: new Date(),
-      })
-      .where(
-        and(
-          eq(effectAttempts.id, row.id),
-          eq(effectAttempts.status, "DISPATCHED"),
-        ),
-      );
+    const failedObservation = { ...nextLive, observationState: "unavailable" as const };
+    delete failedObservation.observationFreshAt;
+    const persisted = await persistObservedProjection(
+      row.id,
+      observed.observationRead ? nextLive : failedObservation,
+    );
     return {
       attemptId: row.id,
-      status: "DISPATCHED" as const,
-      live: nextLive,
-      limits: nextLive.limits ?? [],
+      status: (persisted?.status ?? "DISPATCHED") as "DISPATCHED",
+      live: persisted?.live ?? nextLive,
+      limits: persisted?.live.limits ?? nextLive.limits ?? [],
     };
   }

diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
index 195ef1c8..ab8376a6 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
@@ -102,6 +102,30 @@ function isTerminal(live: LiveWithRestitution, status: string): boolean {
   return t === "finished" || t === "error" || t === "cancelled";
 }

+/**
+ * Boot resumes only an unfinished collection or qualification step.
+ * PARTIAL, COMPLETE and FAILED are concluded. They are not replayed.
+ * A non-terminal realization stays with the live supervisor.
+ */
+export function restitutionBootAction(input: {
+  status: string;
+  live: LiveWithRestitution;
+}): "skip" | "collect" | "qualify" {
+  if (!isTerminal(input.live, input.status)) return "skip";
+  const status = input.live.restitutionPipelineStatus ?? null;
+  const concluded = Boolean(input.live.tripleRestitution?.collectedAt || input.live.restitutionCompletedAt);
+  if (status === "COMPLETE") return "skip";
+  if (status === "PARTIAL" || status === "FAILED") {
+    if (concluded) return "skip";
+    if (status === "FAILED" && input.live.restitutionQualificationId) return "skip";
+    return "collect";
+  }
+  if (status === "QUALIFYING" || status === "NORA") return "qualify";
+  if (concluded) return "skip";
+  if (status === "COLLECTING" || status === "IDLE" || status == null) return "collect";
+  return "skip";
+}
+
 function mintOwnerToken(): string {
   return `rst_${randomBytes(16).toString("hex")}`;
 }
@@ -1652,27 +1676,10 @@ export async function resumeIncompleteRestitutions(): Promise<{
   let resumed = 0;
   for (const row of rows) {
     const live = parseLive(row.resultJson);
-    if (!isTerminal(live, row.status)) continue;
-    const st = live.restitutionPipelineStatus;
-    if (st === "COMPLETE") {
-      // Complete qual but cognitive avis still missing → defer Nora only.
-      if (
-        live.restitutionQualificationId &&
-        (live.restitutionNoraKind === "NONE" ||
-          live.restitutionNoraKind === "DETERMINISTIC" ||
-          !live.restitutionNoraKind)
-      ) {
-        deferredNora.push(row.id);
-      }
-      continue;
-    }
-    if (
-      st === "QUALIFYING" ||
-      st === "NORA" ||
-      live.restitutionQualificationId
-    ) {
+    const action = restitutionBootAction({ status: row.status, live });
+    if (action === "skip") continue;
+    if (action === "qualify") {
       try {
-        // Historical dossiers already in qualification stay on that explicit path.
         const r = await runAutonomousRestitutionAfterTerminal({
           pilotId: row.pilotId,
           projectId: row.projectId,
@@ -1682,59 +1689,27 @@ export async function resumeIncompleteRestitutions(): Promise<{
         if (r.ran) {
           resumed += 1;
           attemptIds.push(row.id);
-          if (
-            r.qualificationId &&
-            (r.pipelineStatus === "COMPLETE" || r.pipelineStatus === "PARTIAL")
-          ) {
-            deferredNora.push(row.id);
-          }
         }
       } catch {
         /* boot resume must not crash */
       }
-    } else {
-      try {
-        const { collectTripleRestitution } = await import("./triple-restitution");
-        const collected = await collectTripleRestitution({
-          pilotId: row.pilotId,
-          projectId: row.projectId,
-          attemptId: row.id,
-        });
-        if (collected.ran) {
-          resumed += 1;
-          attemptIds.push(row.id);
-        }
-      } catch {
-        /* collection resume must not crash or qualify */
+      continue;
+    }
+    try {
+      const { collectTripleRestitution } = await import("./triple-restitution");
+      const collected = await collectTripleRestitution({
+        pilotId: row.pilotId,
+        projectId: row.projectId,
+        attemptId: row.id,
+      });
+      if (collected.ran) {
+        resumed += 1;
+        attemptIds.push(row.id);
       }
+    } catch {
+      /* collection resume must not crash or qualify */
     }
   }

-  if (
-    deferredNora.length > 0 &&
-    (process.env.SFIA_AUTONOMOUS_NORA_AVIS || "1").trim() !== "0" &&
-    (process.env.SFIA_BOOT_DEFER_NORA || "1").trim() !== "0"
-  ) {
-    const uniq = [...new Set(deferredNora)];
-    setTimeout(() => {
-      void (async () => {
-        for (const attemptId of uniq) {
-          const row = rows.find((r) => r.id === attemptId);
-          if (!row) continue;
-          try {
-            await runAutonomousRestitutionAfterTerminal({
-              pilotId: row.pilotId,
-              projectId: row.projectId,
-              attemptId,
-              attachNoraCognitive: true,
-            });
-          } catch {
-            /* deferred Nora must not crash process */
-          }
-        }
-      })();
-    }, 2_500);
-  }
-
-  return { resumed, attemptIds, deferredNora: [...new Set(deferredNora)] };
+  return { resumed, attemptIds, deferredNora };
 }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
index 2f0dff95..086232ce 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
@@ -308,6 +308,9 @@ export async function persistCursorOwnedResult(input: {
     if (previous.terminalStatus === "finished" || previous.terminalStatus === "cancelled") {
       merged = { ...merged, terminalStatus: previous.terminalStatus };
     }
+    if (merged.terminalStatus === "cancelled" && merged.stopRequestedAt && !previous.stopObservedAt && !merged.stopObservedAt) {
+      merged = { ...merged, stopObservedAt: new Date().toISOString() };
+    }
     const nextClaim = input.release ? releaseClaim(extendClaim(claim)) : extendClaim(claim);
     const nextJson = writeClaimInto(JSON.stringify(merged), nextClaim);
     const updated = await tx
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
index d611d6c7..fd404fab 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
@@ -15,6 +15,12 @@

 import { createHash } from "crypto";
 import { existsSync, readFileSync } from "fs";
+import {
+  dedupeActivities,
+  mapConversationTurns,
+  mapInteractionUpdate,
+  type MappedActivity,
+} from "./realization-activity";
 import { homedir } from "os";
 import { join } from "path";
 import { StudioError } from "@/lib/http-errors";
@@ -184,6 +190,9 @@ export type CursorDispatchResult = {
   lastActivitySummary: string | null;
   resultText: string | null;
   limits: string[];
+  activities?: MappedActivity[];
+  appliedModelId?: string | null;
+  providerDurationMs?: number | null;
 };

 export type CursorStopResult = {
@@ -260,8 +269,70 @@ export type CursorObserveResult = {
   lastActivitySummary: string | null;
   resultText: string | null;
   limits: string[];
+  activities: MappedActivity[];
+  appliedModelId: string | null;
+  providerDurationMs: number | null;
+  observationRead: boolean;
 };

+const liveActivityBuffers = new Map<string, MappedActivity[]>();
+
+function rememberLiveActivity(bufferKey: string, item: MappedActivity): void {
+  const list = liveActivityBuffers.get(bufferKey) ?? [];
+  if (list.some((existing) => existing.key === item.key)) return;
+  list.push(item);
+  if (list.length > 80) list.splice(0, list.length - 80);
+  liveActivityBuffers.set(bufferKey, list);
+}
+
+export function drainLiveActivities(bufferKey: string): MappedActivity[] {
+  const list = liveActivityBuffers.get(bufferKey) ?? [];
+  liveActivityBuffers.delete(bufferKey);
+  return list;
+}
+
+function readReportedModelId(model: unknown): string | null {
+  if (typeof model === "string" && model.trim()) return model.trim();
+  if (model && typeof model === "object" && "id" in model && typeof (model as { id?: unknown }).id === "string") {
+    const id = (model as { id: string }).id.trim();
+    return id || null;
+  }
+  return null;
+}
+
+function observeBase(partial: Partial<CursorObserveResult> & Pick<CursorObserveResult, "limits">): CursorObserveResult {
+  return {
+    terminalStatus: partial.terminalStatus ?? null,
+    lastActivitySummary: partial.lastActivitySummary ?? null,
+    resultText: partial.resultText ?? null,
+    limits: partial.limits,
+    activities: partial.activities ?? [],
+    appliedModelId: partial.appliedModelId ?? null,
+    providerDurationMs: partial.providerDurationMs ?? null,
+    observationRead: partial.observationRead ?? false,
+  };
+}
+
+async function activitiesFromHandle(
+  run: {
+    conversation?: () => Promise<unknown>;
+    supports?: (operation: string) => boolean;
+  },
+  runId: string,
+): Promise<{ activities: MappedActivity[]; conversationLimit: string | null }> {
+  const buffered = drainLiveActivities(runId);
+  if (typeof run.conversation !== "function" || run.supports?.("conversation") === false) {
+    return { activities: dedupeActivities(buffered), conversationLimit: "CONVERSATION_UNSUPPORTED" };
+  }
+  try {
+    const turns = await run.conversation();
+    const replayed = mapConversationTurns(Array.isArray(turns) ? turns as never : []);
+    return { activities: dedupeActivities([...buffered, ...replayed]), conversationLimit: null };
+  } catch {
+    return { activities: dedupeActivities(buffered), conversationLimit: "CONVERSATION_UNAVAILABLE" };
+  }
+}
+
 /**
  * Observational LIVE reconcile — never sends a second instruction.
  * Uses Agent.getRun + wait when a runId is known.
@@ -275,36 +346,32 @@ export async function observeLiveCursorRun(input: {
 }): Promise<CursorObserveResult> {
   const resolved = resolveCursorAdapterMode();
   if (resolved !== "SCRIPTED" && input.realEffectAuthorized !== true) {
-    return {
-      terminalStatus: null,
-      lastActivitySummary: null,
-      resultText: null,
+    return observeBase({
       limits: ["CURSOR_LIVE_OBSERVATION_FORBIDDEN", "OBSERVE_NO_RESEND"],
-    };
+    });
   }
   if (resolved === "LIVE" && input.realEffectAuthorized === true) {
     if (liveSdkBoundary?.observe) {
       const observed = await liveSdkBoundary.observe({ runId: input.runId });
       const status = observed.status.toLowerCase();
       const terminal = status === "finished" || status === "error" || status === "cancelled" ? status : null;
-      return {
+      return observeBase({
         terminalStatus: terminal,
         lastActivitySummary: "LIVE_PATH_SUBSTITUTED",
         resultText: observed.resultText,
         limits: ["LIVE_PATH_SUBSTITUTED", "NOT_A_PROVIDER_PROOF", "OBSERVE_NO_RESEND"],
-      };
+        observationRead: true,
+      });
     }
   }
-  const limits: string[] = ["LIVE_SDK", "OBSERVE_NO_RESEND"];
+  const limits: string[] = ["LIVE_SDK", "OBSERVE_NO_RESEND", "OBSERVE_STATUS_WITHOUT_WAIT"];
   try {
     const keyResolved = await resolveCursorApiKey();
     if (!keyResolved.apiKey) {
-      return {
-        terminalStatus: null,
+      return observeBase({
         lastActivitySummary: "SDK_OBSERVE_NO_API_KEY",
-        resultText: null,
         limits: [...limits, "OBSERVE_NO_API_KEY — rester DISPATCHED"],
-      };
+      });
     }
     const { Agent } = await import("@cursor/sdk");
     const run = await Agent.getRun(input.runId, {
@@ -314,14 +381,24 @@ export async function observeLiveCursorRun(input: {
       ...({ apiKey: keyResolved.apiKey } as Record<string, unknown>),
     } as { runtime?: "local"; cwd?: string });
     if (!run) {
-      return {
-        terminalStatus: null,
+      return observeBase({
         lastActivitySummary: "SDK_GET_RUN_EMPTY",
-        resultText: null,
         limits: [...limits, "GET_RUN_EMPTY — pas de terminal inventé"],
-      };
+        activities: drainLiveActivities(input.runId),
+      });
     }
-    const statusRaw = run.status;
+    const readable = run as {
+      status?: unknown;
+      result?: unknown;
+      durationMs?: number;
+      model?: unknown;
+      supports?: (operation: string) => boolean;
+      conversation?: () => Promise<unknown>;
+    };
+    const collected = await activitiesFromHandle(readable, input.runId);
+    if (collected.conversationLimit) limits.push(collected.conversationLimit);
+    if (readable.supports?.("wait") === false) limits.push("WAIT_UNSUPPORTED_ON_DETACHED_RUN");
+    const statusRaw = readable.status;
     const statusNow =
       typeof statusRaw === "string"
         ? statusRaw
@@ -331,71 +408,38 @@ export async function observeLiveCursorRun(input: {
             ? String(statusRaw)
             : null;
     const normalized = (statusNow || "").toLowerCase();
-    if (
-      normalized === "finished" ||
-      normalized === "error" ||
-      normalized === "cancelled"
-    ) {
-      return {
-        terminalStatus: normalized as "finished" | "error" | "cancelled",
-        lastActivitySummary: `SDK_OBSERVED_${normalized.toUpperCase()}`,
-        resultText: typeof run.result === "string" ? run.result : null,
-        limits: [...limits, `API_KEY_SOURCE_${keyResolved.source}`],
-      };
-    }
-    // Detached runs may refuse wait() — never invent terminal from that failure.
-    if (typeof run.wait === "function") {
-      try {
-        const waited = await run.wait();
-        const wStatus = String(waited.status ?? "").toLowerCase();
-        const terminal =
-          wStatus === "finished" ||
-          wStatus === "error" ||
-          wStatus === "cancelled"
-            ? (wStatus as "finished" | "error" | "cancelled")
-            : null;
-        return {
-          terminalStatus: terminal,
-          lastActivitySummary: `SDK_WAIT_${wStatus.toUpperCase() || "EMPTY"}`,
-          resultText: typeof waited.result === "string" ? waited.result : null,
-          limits: [
-            ...limits,
-            `API_KEY_SOURCE_${keyResolved.source}`,
-            "WAIT_COMPLETED_IN_OBSERVE",
-          ],
-        };
-      } catch (waitErr) {
-        return {
-          terminalStatus: null,
-          lastActivitySummary: "SDK_WAIT_DETACHED_OR_FAILED",
-          resultText: null,
-          limits: [
-            ...limits,
-            `WAIT_FAILED:${String((waitErr as Error)?.message ?? waitErr).slice(0, 80)}`,
-            statusNow ? `LAST_STATUS_${statusNow}` : "LAST_STATUS_NONE",
-          ],
-        };
-      }
-    }
-    return {
-      terminalStatus: null,
-      lastActivitySummary: statusNow
-        ? `SDK_STATUS_${statusNow.toUpperCase()}`
-        : "SDK_STATUS_UNKNOWN_NON_TERMINAL",
-      resultText: null,
-      limits: [...limits, "NON_TERMINAL_NO_WAIT"],
-    };
+    const terminal =
+      normalized === "finished" || normalized === "error" || normalized === "cancelled"
+        ? (normalized as "finished" | "error" | "cancelled")
+        : null;
+    const providerDurationMs =
+      typeof readable.durationMs === "number" && Number.isFinite(readable.durationMs)
+        ? readable.durationMs
+        : null;
+    return observeBase({
+      terminalStatus: terminal,
+      lastActivitySummary: terminal
+        ? `SDK_OBSERVED_${terminal.toUpperCase()}`
+        : statusNow
+          ? `SDK_STATUS_${statusNow.toUpperCase()}`
+          : "SDK_STATUS_UNKNOWN_NON_TERMINAL",
+      resultText: typeof readable.result === "string" ? readable.result : null,
+      limits: [...limits, `API_KEY_SOURCE_${keyResolved.source}`],
+      activities: collected.activities,
+      appliedModelId: readReportedModelId(readable.model),
+      providerDurationMs,
+      observationRead: true,
+    });
   } catch (e) {
     // Fail closed: do NOT stamp terminalStatus=unknown (would look like resolution).
-    return {
-      terminalStatus: null,
+    return observeBase({
       lastActivitySummary: "SDK_OBSERVE_FAILED",
-      resultText: null,
       limits: [
         ...limits,
         `OBSERVE_FAILED:${String((e as Error)?.message ?? e).slice(0, 80)}`,
       ],
-    };
+      activities: drainLiveActivities(input.runId),
+    });
   }
 }

@@ -447,6 +491,7 @@ export function __resetScriptedCursorRunsForTests(): void {
   scriptedResultFactory = null;
   liveSdkBoundary = null;
   cursorIdentityReader = null;
+  liveActivityBuffers.clear();
 }

 function scriptedHoldCount(): number {
@@ -850,14 +895,22 @@ export async function dispatchCursorRun(
   let ackReceivedAt: string | null = null;
   let runObservedAt: string | null = null;
   let lastActivitySummary: string | null = null;
+  let activityKey = input.attemptId;
   const run = await agent.send(payload, {
     idempotencyKey: input.idempotencyKey,
-    onDelta: () => {
+    onDelta: ({ update }) => {
       if (!runObservedAt) runObservedAt = new Date().toISOString();
-      lastActivitySummary = "SDK_DELTA";
+      const mapped = mapInteractionUpdate(update);
+      if (!mapped) return;
+      rememberLiveActivity(activityKey, mapped);
+      lastActivitySummary = mapped.summary;
     },
   });
   createdRunId = run.id ?? null;
+  if (createdRunId && createdRunId !== activityKey) {
+    for (const item of drainLiveActivities(activityKey)) rememberLiveActivity(createdRunId, item);
+    activityKey = createdRunId;
+  }
   /**
    * C12 / T-04 — deterministic fault injection AFTER SDK send accepted.
    * DROP_ACK: throw before Studio persists agentId/runId → AMBIGUOUS + priorSend.
@@ -887,6 +940,7 @@ export async function dispatchCursorRun(
         provenance: "SDK",
         lastActivitySummary: lastActivitySummary ?? "SDK_CANCEL_REQUESTED_NOT_CONFIRMED",
         resultText: null,
+        activities: drainLiveActivities(activityKey),
         limits: [
           "LIVE_SDK",
           `API_KEY_SOURCE_${keyResolved.source}`,
@@ -912,6 +966,7 @@ export async function dispatchCursorRun(
       provenance: "SDK",
       lastActivitySummary: lastActivitySummary ?? "SDK_ACK_ACCEPTED_NOT_TERMINAL",
       resultText: null,
+      activities: drainLiveActivities(activityKey),
       limits: [
         "LIVE_SDK",
         "DISPATCH_ACCEPTED_WITHOUT_WAIT",
@@ -942,6 +997,9 @@ export async function dispatchCursorRun(
     provenance: "SDK",
     lastActivitySummary: lastActivitySummary ?? `SDK_${String(waited.status).toUpperCase()}`,
     resultText: waitedResult,
+    activities: drainLiveActivities(activityKey),
+    appliedModelId: readReportedModelId(waited.model),
+    providerDurationMs: typeof waited.durationMs === "number" ? waited.durationMs : null,
     limits: [
       "LIVE_SDK",
       `API_KEY_SOURCE_${keyResolved.source}`,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/git-mandate.ts b/projects/sfia-studio-next/web/src/domains/execution/git-mandate.ts
new file mode 100644
index 00000000..59dff2ec
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/execution/git-mandate.ts
@@ -0,0 +1,241 @@
+/**
+ * Canonical Git mandate stated by Nora.
+ * Absence is not a prohibition. Prose never grants an operation.
+ */
+
+import type { TechnicalContractBody } from "./types";
+
+export const PUBLICATION_OPERATIONS = ["create_branch", "commit", "push"] as const;
+export type PublicationOperation = (typeof PUBLICATION_OPERATIONS)[number];
+export type BranchChoice = "imposed" | "delegated" | "unspecified";
+
+export type StatedGitMandate = {
+  gitNeed: "required" | "not_required" | "unknown";
+  gitEffect: "read" | "mutate" | "none" | null;
+  repositoryFullName: string | null;
+  baseRef: string | null;
+  workBranch: string | null;
+  /** Present only when Nora sent the field, including an empty list. */
+  publicationOps?: PublicationOperation[] | null;
+  excludedPublicationOps?: PublicationOperation[] | null;
+  branchChoice?: BranchChoice | null;
+  baseSha?: string | null;
+};
+
+function clean(value: string | null | undefined): string | null {
+  const text = value?.trim() ?? "";
+  return text || null;
+}
+
+function uniqueOps(values: PublicationOperation[] | null | undefined): PublicationOperation[] {
+  const seen = new Set<PublicationOperation>();
+  for (const value of values ?? []) {
+    if (PUBLICATION_OPERATIONS.includes(value)) seen.add(value);
+  }
+  return PUBLICATION_OPERATIONS.filter((op) => seen.has(op));
+}
+
+/** Maps an explicit Nora statement. Omitted arrays stay omitted. */
+export function gitScopeFromStatedMandate(input: StatedGitMandate): TechnicalContractBody["gitScope"] {
+  const repositoryFullName = clean(input.repositoryFullName);
+  const baseRef = clean(input.baseRef);
+  const workBranch = clean(input.workBranch);
+  const sha = clean(input.baseSha);
+  const baseSha = sha && /^[0-9a-f]{40}$/i.test(sha) ? sha.toLowerCase() : null;
+  const stated = {
+    ...(repositoryFullName ? { repositoryFullName } : {}),
+    ...(baseRef ? { baseRef } : {}),
+    ...(workBranch ? { workBranch } : {}),
+    ...(baseSha ? { baseSha } : {}),
+    ...(Array.isArray(input.publicationOps) ? { publicationOps: uniqueOps(input.publicationOps) } : {}),
+    ...(Array.isArray(input.excludedPublicationOps) && input.excludedPublicationOps.length > 0
+      ? { excludedPublicationOps: uniqueOps(input.excludedPublicationOps) }
+      : {}),
+    ...(input.branchChoice ? { branchChoice: input.branchChoice } : {}),
+  };
+  if (input.gitNeed === "unknown") {
+    return { required: false, determinantUnknown: true, ...stated };
+  }
+  if (input.gitNeed === "not_required") {
+    return { required: false, determinantUnknown: false, gitEffect: "none", businessMutation: false, ...stated };
+  }
+  if (input.gitEffect === "read" || input.gitEffect === "mutate") {
+    return {
+      required: true,
+      determinantUnknown: false,
+      gitEffect: input.gitEffect,
+      businessMutation: input.gitEffect === "mutate",
+      ...stated,
+    };
+  }
+  return { required: true, determinantUnknown: false, ...stated };
+}
+
+export function gitMandateInconsistencies(scope: TechnicalContractBody["gitScope"]): string[] {
+  if (!scope) return [];
+  const issues: string[] = [];
+  const ops = scope.publicationOps;
+  const excluded = scope.excludedPublicationOps ?? [];
+  if (ops) {
+    const overlap = ops.filter((op) => excluded.includes(op));
+    if (overlap.length > 0) {
+      issues.push(`Opération à la fois prévue et exclue : ${overlap.join(", ")}.`);
+    }
+  }
+  if (scope.branchChoice === "imposed" && !scope.workBranch?.trim()) {
+    issues.push("Une branche imposée est déclarée sans nom.");
+  }
+  if (!scope.determinantUnknown && scope.required === false && scope.gitEffect === "none") {
+    if (ops && ops.length > 0) {
+      issues.push("Git est déclaré non requis alors que des opérations sont prévues.");
+    }
+  }
+  if (scope.gitEffect === "read" && ops?.some((op) => op === "commit" || op === "push")) {
+    issues.push("L'effet déclaré est une consultation, avec une écriture ou une publication prévue.");
+  }
+  if (scope.gitEffect === "none" && ops && ops.length > 0) {
+    issues.push("L'effet déclaré est nul, avec des opérations prévues.");
+  }
+  if (scope.gitEffect === "mutate" && ops && !ops.includes("commit") && ops.includes("push")) {
+    issues.push("Une publication distante est prévue sans commit prévu.");
+  }
+  return issues;
+}
+
+export function publicationOpsPhrase(scope: TechnicalContractBody["gitScope"]): string {
+  if (!scope || scope.publicationOps === undefined) return "non établies";
+  if (scope.publicationOps.length === 0) return "aucune, explicitement";
+  return scope.publicationOps.join(", ");
+}
+
+export function gitMandateProjectionLines(scope: TechnicalContractBody["gitScope"]): string[] {
+  if (!scope) return ["Git indiqué : non établi"];
+  const need = scope.determinantUnknown ? "non établi" : scope.required ? "oui" : "non";
+  const mutation =
+    scope.businessMutation === true ? "oui" : scope.businessMutation === false ? "non" : "non établie";
+  const branch = branchPhrase(scope);
+  const lines = [
+    `Git indiqué : ${need}`,
+    `Dépôt indiqué : ${scope.repositoryFullName?.trim() || "non indiqué"}`,
+    `Opérations indiquées : ${publicationOpsPhrase(scope)}`,
+    `Opérations exclues : ${(scope.excludedPublicationOps ?? []).join(", ") || "non établies"}`,
+    `Modification indiquée : ${mutation}`,
+    `Référence indiquée : ${scope.baseRef?.trim() || "non indiquée"}`,
+    `Branche indiquée : ${branch}`,
+    `SHA indiqué : ${scope.baseSha?.trim() || "non indiqué"}`,
+    `Chemin indiqué : ${scope.restitutionFolderRule?.trim() || "non indiqué"}`,
+    `Effet indiqué : ${scope.gitEffect ?? "non indiqué"}`,
+  ];
+  const issues = gitMandateInconsistencies(scope);
+  if (issues.length > 0) lines.push(`Incohérence de mandat : ${issues.join(" ")}`);
+  return lines;
+}
+
+function publicationLabel(op: string): string {
+  if (op === "create_branch") return "Création de branche";
+  if (op === "commit") return "Commit";
+  if (op === "push") return "Publication";
+  return "Opération non qualifiée";
+}
+
+function branchPhrase(scope: { workBranch?: string | null; branchChoice?: BranchChoice | null }): string {
+  const name = scope.workBranch?.trim() || "";
+  if (scope.branchChoice === "delegated") {
+    return name ? `${name} (nom proposé, choix délégué)` : "choix délégué à l'exécuteur";
+  }
+  if (scope.branchChoice === "imposed") return name || "imposée, nom absent";
+  if (scope.branchChoice === "unspecified") return name || "non qualifiée";
+  return name || "non indiquée";
+}
+
+/** Short lines for the cockpit. They do not authorize anything. */
+export function gitMandateReading(scope: {
+  required: boolean;
+  determinantUnknown?: boolean;
+  repositoryFullName?: string | null;
+  baseRef?: string | null;
+  workBranch?: string | null;
+  baseSha?: string | null;
+  publicationOps?: readonly string[] | null;
+  excludedPublicationOps?: readonly string[] | null;
+  branchChoice?: BranchChoice | null;
+  gitEffect?: "read" | "mutate" | "none" | null;
+} | null | undefined): {
+  lines: string[];
+  alert: string | null;
+} {
+  if (!scope) {
+    return { lines: ["Besoin Git non indiqué."], alert: null };
+  }
+  const need = scope.determinantUnknown
+    ? "Besoin Git non établi."
+    : scope.required
+      ? "Git est nécessaire."
+      : "Git n'est pas nécessaire.";
+  const effect =
+    scope.gitEffect === "read"
+      ? "Effet : consultation."
+      : scope.gitEffect === "mutate"
+        ? "Effet : modification du dépôt."
+        : scope.gitEffect === "none"
+          ? "Effet : aucun."
+          : "Effet non établi.";
+  const repo = scope.repositoryFullName?.trim()
+    ? `Dépôt : ${scope.repositoryFullName.trim()}.`
+    : "Dépôt non nommé.";
+  const ops =
+    scope.publicationOps == null
+      ? "Opérations prévues non établies."
+      : scope.publicationOps.length === 0
+        ? "Aucune opération de publication prévue."
+        : `Opérations prévues : ${scope.publicationOps.map(publicationLabel).join(" · ")}.`;
+  const excluded =
+    scope.excludedPublicationOps && scope.excludedPublicationOps.length > 0
+      ? `Opérations exclues : ${scope.excludedPublicationOps.join(", ")}.`
+      : null;
+  const baseName = scope.baseRef?.trim();
+  const base = baseName ? `Base : ${baseName}.` : null;
+  const branchName = branchPhrase(scope);
+  const branch = branchName === "non indiquée" ? null : `Branche prévue : ${branchName}.`;
+  const known = (scope.publicationOps ?? []).filter((op): op is PublicationOperation =>
+    (PUBLICATION_OPERATIONS as readonly string[]).includes(op),
+  );
+  const issues = gitMandateInconsistencies({
+    required: scope.required,
+    determinantUnknown: scope.determinantUnknown,
+    repositoryFullName: scope.repositoryFullName,
+    baseRef: scope.baseRef,
+    workBranch: scope.workBranch,
+    baseSha: scope.baseSha,
+    publicationOps: scope.publicationOps == null ? undefined : known,
+    excludedPublicationOps: (scope.excludedPublicationOps ?? []).filter((op): op is PublicationOperation =>
+      (PUBLICATION_OPERATIONS as readonly string[]).includes(op),
+    ),
+    branchChoice: scope.branchChoice ?? undefined,
+    gitEffect: scope.gitEffect ?? undefined,
+  });
+  return {
+    lines: [need, effect, repo, ops, excluded, base, branch].filter((line): line is string => Boolean(line)),
+    alert: issues.length > 0 ? issues.join(" ") : null,
+  };
+}
+
+export function gitMandateInstructionNote(scope: TechnicalContractBody["gitScope"]): string | null {
+  if (!scope) return null;
+  const issues = gitMandateInconsistencies(scope);
+  const ops =
+    scope.publicationOps === undefined
+      ? "Les opérations Git prévues ne sont pas structurées. Cette absence n'interdit ni n'autorise une opération."
+      : scope.publicationOps.length === 0
+        ? "Aucune opération de publication n'est prévue. Cette liste vide est explicite."
+        : `Opérations prévues, sans être une autorisation effective : ${scope.publicationOps.join(", ")}.`;
+  const branch =
+    scope.branchChoice === "delegated"
+      ? "Le nom de branche peut être choisi par l'exécuteur. La branche prévue n'est pas la branche observée."
+      : scope.branchChoice === "imposed"
+        ? "La branche nommée est imposée. La branche réellement utilisée peut encore en différer."
+        : null;
+  return [ops, branch, issues.length ? `Incohérence à présenter au Pilote : ${issues.join(" ")}` : null]
+    .filter(Boolean)
+    .join(" ");
+}
diff --git a/projects/sfia-studio-next/web/src/domains/execution/realization-activity.ts b/projects/sfia-studio-next/web/src/domains/execution/realization-activity.ts
new file mode 100644
index 00000000..d6252cb0
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/execution/realization-activity.ts
@@ -0,0 +1,370 @@
+/**
+ * Deterministic activity grammar for one Cursor realization.
+ * Tool events are declarations. They are not independent proof.
+ * Thinking text, raw output and secrets are not retained.
+ */
+
+export type ActivityCategory =
+  | "source_consultation"
+  | "project_exploration"
+  | "file_creation"
+  | "file_modification"
+  | "command_execution"
+  | "test_execution"
+  | "git_operation"
+  | "difficulty"
+  | "state_change"
+  | "unrecognized";
+
+export type ActivityPhase = "started" | "completed" | "failed";
+
+export type MappedActivity = {
+  key: string;
+  category: ActivityCategory;
+  phase: ActivityPhase;
+  label: string;
+  icon: string;
+  detail: string | null;
+  kind: "activity" | "blockage";
+  summary: string;
+};
+
+type ToolShape = {
+  type?: string;
+  args?: Record<string, unknown> | null;
+  result?: { status?: string; error?: { message?: string } | null } | null;
+};
+
+export type InteractionLike = {
+  type?: string;
+  callId?: string;
+  toolCall?: ToolShape | null;
+  status?: string;
+  name?: string;
+};
+
+const ICONS: Record<ActivityCategory, string> = {
+  source_consultation: "file-search",
+  project_exploration: "search",
+  file_creation: "file-plus",
+  file_modification: "file-code",
+  command_execution: "terminal",
+  test_execution: "flask",
+  git_operation: "git-branch",
+  difficulty: "alert",
+  state_change: "activity",
+  unrecognized: "circle",
+};
+
+function text(value: unknown): string {
+  return typeof value === "string" ? value.trim() : "";
+}
+
+function clip(value: string, max = 140): string {
+  const clean = value.replace(/\s+/g, " ").trim();
+  return clean.length <= max ? clean : `${clean.slice(0, max - 1)}…`;
+}
+
+const GIT_VERBS = new Set([
+  "status",
+  "diff",
+  "log",
+  "show",
+  "add",
+  "commit",
+  "push",
+  "pull",
+  "fetch",
+  "checkout",
+  "switch",
+  "branch",
+  "rev-parse",
+  "stash",
+  "tag",
+]);
+
+/** Classifies a command without retaining its text. */
+export function commandClass(command: string): "git" | "test" | "command" {
+  const trimmed = command.trim();
+  if (/^(?:\/usr\/bin\/)?git\s+[a-z]/i.test(trimmed)) return "git";
+  if (
+    /\b(vitest|jest|pytest|phpunit)\b/i.test(trimmed) ||
+    /\b(npm|pnpm|yarn|bun)\s+(?:run\s+)?test\b/i.test(trimmed) ||
+    /\b(cargo|go)\s+test\b/i.test(trimmed)
+  ) {
+    return "test";
+  }
+  return "command";
+}
+
+function gitVerb(command: string): string | null {
+  const match = /^(?:\/usr\/bin\/)?git\s+([a-z][\w-]*)/i.exec(command.trim());
+  const verb = match?.[1]?.toLowerCase() ?? "";
+  return GIT_VERBS.has(verb) ? verb : null;
+}
+
+function toolFailed(tool: ToolShape | null | undefined): boolean {
+  return tool?.result?.status === "error";
+}
+
+function shellActivity(command: string, phase: ActivityPhase, failed: boolean): Omit<MappedActivity, "key"> {
+  const kind = commandClass(command);
+  if (kind === "git") {
+    const verb = gitVerb(command);
+    const remote = verb === "push" || verb === "fetch" || verb === "pull";
+    return {
+      category: "git_operation",
+      phase: failed ? "failed" : phase,
+      label: "Opération Git",
+      icon: ICONS.git_operation,
+      detail: remote
+        ? "Publication déclarée. Elle n'est pas prouvée par cet appel."
+        : verb
+          ? `Action ${verb}.`
+          : null,
+      kind: failed ? "blockage" : "activity",
+      summary: "Opération Git",
+    };
+  }
+  if (kind === "test") {
+    return {
+      category: "test_execution",
+      phase: failed ? "failed" : phase,
+      label: "Exécution des tests",
+      icon: ICONS.test_execution,
+      detail: "Le succès des tests n'est pas établi.",
+      kind: failed ? "blockage" : "activity",
+      summary: "Exécution des tests",
+    };
+  }
+  return {
+    category: "command_execution",
+    phase: failed ? "failed" : phase,
+    label: "Exécution d'une commande",
+    icon: ICONS.command_execution,
+    detail: null,
+    kind: failed ? "blockage" : "activity",
+    summary: "Exécution d'une commande",
+  };
+}
+
+function fromTool(tool: ToolShape, phase: ActivityPhase, callId: string, ordinal: number): MappedActivity | null {
+  const type = text(tool.type) || "unknown";
+  const failed = phase === "completed" && toolFailed(tool);
+  const actualPhase: ActivityPhase = failed ? "failed" : phase;
+  const args = tool.args ?? {};
+  let body: Omit<MappedActivity, "key">;
+  if (type === "read" || type === "grep" || type === "glob" || type === "semSearch") {
+    body = {
+      category: "source_consultation",
+      phase: actualPhase,
+      label: "Consultation des sources",
+      icon: ICONS.source_consultation,
+      detail: null,
+      kind: failed ? "blockage" : "activity",
+      summary: "Consultation des sources",
+    };
+  } else if (type === "ls") {
+    body = {
+      category: "project_exploration",
+      phase: actualPhase,
+      label: "Exploration du projet",
+      icon: ICONS.project_exploration,
+      detail: null,
+      kind: failed ? "blockage" : "activity",
+      summary: "Exploration du projet",
+    };
+  } else if (type === "write") {
+    body = {
+      category: "file_creation",
+      phase: actualPhase,
+      label: "Création de fichier",
+      icon: ICONS.file_creation,
+      detail: null,
+      kind: failed ? "blockage" : "activity",
+      summary: "Création de fichier",
+    };
+  } else if (type === "edit" || type === "delete") {
+    body = {
+      category: "file_modification",
+      phase: actualPhase,
+      label: type === "delete" ? "Suppression de fichier" : "Modification de fichier",
+      icon: ICONS.file_modification,
+      detail: null,
+      kind: failed ? "blockage" : "activity",
+      summary: type === "delete" ? "Suppression de fichier" : "Modification de fichier",
+    };
+  } else if (type === "shell") {
+    body = shellActivity(text(args.command), actualPhase, failed);
+  } else {
+    body = {
+      category: "unrecognized",
+      phase: actualPhase,
+      label: "Événement non reconnu",
+      icon: ICONS.unrecognized,
+      detail: clip(type, 40),
+      kind: failed ? "blockage" : "activity",
+      summary: "Événement non reconnu",
+    };
+  }
+  if (failed) {
+    body = {
+      ...body,
+      category: "difficulty",
+      icon: ICONS.difficulty,
+      label: "Difficulté rencontrée",
+      summary: "Difficulté rencontrée",
+      detail: null,
+      kind: "blockage",
+    };
+  }
+  void args;
+  return {
+    ...body,
+    key: callId ? `sdk:${callId}:${actualPhase}` : `sdk:replay:${type}:${actualPhase}:${ordinal}`,
+  };
+}
+
+/** Maps one native interaction update. Text, thinking and token deltas are dropped. */
+export function mapInteractionUpdate(update: InteractionLike | null | undefined): MappedActivity | null {
+  const type = text(update?.type);
+  if (type !== "tool-call-started" && type !== "tool-call-completed") return null;
+  const tool = update?.toolCall;
+  if (!tool?.type) return null;
+  const phase: ActivityPhase = type === "tool-call-started" ? "started" : "completed";
+  return fromTool(tool, phase, text(update?.callId), 0);
+}
+
+type ConversationTurnLike = {
+  type?: string;
+  turn?: {
+    steps?: Array<{ type?: string; message?: ToolShape }>;
+  };
+};
+
+/** Recovery snapshot. A missing call id does not invent one. */
+export function mapConversationTurns(turns: ConversationTurnLike[] | null | undefined): MappedActivity[] {
+  const mapped: MappedActivity[] = [];
+  let ordinal = 0;
+  for (const turn of turns ?? []) {
+    if (turn?.type !== "agentConversationTurn") continue;
+    for (const step of turn.turn?.steps ?? []) {
+      ordinal += 1;
+      if (step?.type !== "toolCall" || !step.message?.type) continue;
+      const activity = fromTool(step.message, "completed", "", ordinal);
+      if (activity) mapped.push(activity);
+    }
+  }
+  return mapped;
+}
+
+/** Same call and phase only. Two similar activities with different identities both stay. */
+export function dedupeActivities(items: MappedActivity[]): MappedActivity[] {
+  const seen = new Set<string>();
+  const out: MappedActivity[] = [];
+  for (const item of items) {
+    if (seen.has(item.key)) continue;
+    seen.add(item.key);
+    out.push(item);
+  }
+  return out;
+}
+
+export function cockpitSynthesis(input: {
+  terminalStatus?: string | null;
+  stopRequestedAt?: string | null;
+  stopObservedAt?: string | null;
+  observations?: Array<{ kind?: string | null; summary?: string | null; phase?: string | null }> | null;
+}): string[] {
+  if (input.stopRequestedAt && !input.stopObservedAt && input.terminalStatus !== "finished" && input.terminalStatus !== "cancelled") {
+    return ["La confirmation de l'arrêt n'est pas établie. Les effets déjà produits restent."];
+  }
+  if (input.stopObservedAt && input.terminalStatus === "cancelled") {
+    return ["Les effets déjà produits restent. Ce n'est pas un rollback."];
+  }
+  if (input.terminalStatus === "error") return ["Les effets partiels restent. Rien n'est relancé."];
+  if (input.terminalStatus === "unknown") return ["Aucune résolution n'est établie. Aucun nouvel envoi n'est lancé."];
+  const last = [...(input.observations ?? [])].reverse().find((item) => item.kind === "activity" || item.kind === "blockage");
+  if (last?.kind === "blockage") return ["Une difficulté est enregistrée."];
+  if (last?.summary && input.terminalStatus !== "finished") return [last.summary];
+  if (input.terminalStatus === "finished") return ["La conformité métier n'est pas établie."];
+  return ["Les faits enregistrés suffisent pour cette lecture."];
+}
+
+export function operationalRealizationFacts(
+  live: {
+    terminalStatus?: string | null;
+    stopRequestedAt?: string | null;
+    stopObservedAt?: string | null;
+    runId?: string | null;
+    observations?: Array<{ kind?: string | null; summary?: string | null }> | null;
+    tripleRestitution?: {
+      sdk?: { availability?: string | null } | null;
+      handoff?: { availability?: string | null } | null;
+      productions?: { availability?: string | null } | null;
+    } | null;
+    appliedModelId?: string | null;
+  },
+  context?: { requestedModelId?: string | null },
+): string[] {
+  const facts: string[] = [];
+  if (live.stopRequestedAt && !live.stopObservedAt && live.terminalStatus !== "finished") {
+    facts.push("Interruption demandée. Sa confirmation n'est pas établie. Les effets déjà produits restent.");
+  } else if (live.stopObservedAt && live.terminalStatus === "cancelled") {
+    facts.push("Interruption confirmée. Ce n'est pas un rollback.");
+  } else if (live.terminalStatus === "finished") {
+    facts.push("Fin du run observée. Elle ne qualifie pas la conformité métier.");
+  } else if (live.terminalStatus === "error") {
+    facts.push("Échec terminal observé. Les effets partiels restent.");
+  } else if (live.terminalStatus === "unknown") {
+    facts.push("État fournisseur non établi. Aucun nouvel envoi n'en découle.");
+  } else if (live.runId) {
+    facts.push("Prise en charge observée.");
+  } else {
+    facts.push("Aucune prise en charge n'est encore observée.");
+  }
+  const noticed = (live.observations ?? []).filter(
+    (item) => item.kind === "activity" || item.kind === "blockage",
+  );
+  const last = noticed.at(-1);
+  if (last?.summary) {
+    facts.push(
+      last.kind === "blockage"
+        ? `Difficulté observée : ${last.summary}`
+        : `Dernière activité observée : ${last.summary}`,
+    );
+  } else if (live.runId && live.terminalStatus !== "finished") {
+    facts.push("Aucune activité d'outil n'est encore enregistrée.");
+  }
+  const triple = live.tripleRestitution;
+  if (triple) {
+    const phrase = (value: string | null | undefined) => {
+      if (!value || value === "expected" || value === "not_received" || value === "not_observed") return "non reçu";
+      if (value === "received" || value === "accessible" || value === "publication_observed") return "reçu";
+      if (value === "format_incomplete" || value === "publication_declared") return "partiel";
+      if (value === "inaccessible" || value === "rejected") return "inaccessible";
+      return "non établi";
+    };
+    const report = phrase(triple.sdk?.availability);
+    const handoff = phrase(triple.handoff?.availability);
+    const productions = phrase(triple.productions?.availability);
+    const productionsLabel = productions === "non reçu" ? "non reçues" : productions === "reçu" ? "reçues" : productions;
+    facts.push(`Restitutions techniques : rapport ${report}, handoff ${handoff}, productions ${productionsLabel}.`);
+  }
+  const requested = context?.requestedModelId?.trim() || "";
+  const applied = live.appliedModelId?.trim() || "";
+  if (requested && applied) {
+    facts.push(
+      requested === applied
+        ? `Modèle demandé et observé : ${applied}.`
+        : `Modèle demandé : ${requested}. Modèle observé : ${applied}.`,
+    );
+  } else if (requested) {
+    facts.push(`Modèle demandé : ${requested}. Modèle servi non établi.`);
+  } else if (applied) {
+    facts.push(`Modèle observé : ${applied}. Le modèle demandé n'est pas repris ici.`);
+  } else {
+    facts.push("Modèle servi non établi.");
+  }
+  return facts.slice(0, 8);
+}
diff --git a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
index a03bf952..66c25ac3 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
@@ -728,7 +728,14 @@ function rememberIdentity(
   if (key === "sdkRunId" && found.sdkRunId) disposition.sdkRun = "present";
 }

-/** Exact `key: value` lines or one Identification table. A repeated key with another value is a duplicate. */
+function plainIdentityToken(value: string): string {
+  return value.replace(/[`*_]/g, "").trim();
+}
+
+/**
+ * Accepts a plain `key: value` line, a bold or list line, or an Identification table.
+ * A repeated key with another value is a duplicate. Markdown emphasis is not part of the value.
+ */
 export function readHandoffIdentity(markdown: string): HandoffIdentityRead | null {
   const section = markdown.split(/^## /m).find((part) => part.startsWith("Identification"));
   if (!section) return null;
@@ -736,17 +743,22 @@ export function readHandoffIdentity(markdown: string): HandoffIdentityRead | nul
   const duplicateKeys: string[] = [];
   const disposition = { sdkRun: "omitted" as SdkRunDisposition };
   const keys = HANDOFF_IDENTITY_KEYS.join("|");
+  const linePattern = new RegExp(
+    `^(?:[-*+]\\s+)?(?:\\*\\*|__)?(${keys})(?:\\*\\*|__)?\\s*:\\s+(\\S.*)$`,
+  );
   for (const line of section.split("\n")) {
-    const match = new RegExp(`^(${keys}): (\\S.*)$`).exec(line.trim());
+    const trimmed = line.trim();
+    const match = linePattern.exec(trimmed);
     if (match) {
       rememberIdentity(found, duplicateKeys, match[1] as keyof HandoffIdentity, match[2] ?? "", disposition);
       continue;
     }
-    if (!line.trim().startsWith("|")) continue;
-    const cells = line.split("|").map((cell) => cell.trim()).filter((cell) => cell.length > 0);
+    if (!trimmed.startsWith("|")) continue;
+    const cells = trimmed.split("|").map((cell) => cell.trim()).filter((cell) => cell.length > 0);
     if (cells.length < 2 || /^[-: ]+$/.test(cells[0] ?? "")) continue;
-    if (!new RegExp(`^(${keys})$`).test(cells[0] ?? "")) continue;
-    rememberIdentity(found, duplicateKeys, cells[0] as keyof HandoffIdentity, cells[1] ?? "", disposition);
+    const key = plainIdentityToken(cells[0] ?? "");
+    if (!new RegExp(`^(${keys})$`).test(key)) continue;
+    rememberIdentity(found, duplicateKeys, key as keyof HandoffIdentity, cells[1] ?? "", disposition);
   }
   if (Object.keys(found).length === 0 && disposition.sdkRun === "omitted") return null;
   return { identity: found, duplicateKeys, sdkRunDisposition: disposition.sdkRun };
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
index 358702e0..cf4de8db 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
@@ -2,6 +2,7 @@ import { and, desc, eq } from "drizzle-orm";
 import { db } from "@/db/client";
 import { projects, technicalContracts } from "@/db/schema";
 import { StudioError } from "@/lib/http-errors";
+import { gitMandateProjectionLines } from "./git-mandate";
 import type { TechnicalContractBody } from "./types";
 import {
   instructionFingerprint,
@@ -68,20 +69,7 @@ export function projectIntegralContract(input: {
   originAttemptId?: string | null;
   body: TechnicalContractBody;
 }): string {
-  const git = input.body.gitScope;
-  const gitLines = git
-    ? [
-        `Git indiqué : ${git.determinantUnknown ? "non établi" : git.required ? "oui" : "non"}`,
-        `Dépôt indiqué : ${git.repositoryFullName?.trim() || "non indiqué"}`,
-        `Opérations indiquées : ${(git.publicationOps ?? []).join(", ") || "aucune"}`,
-        `Modification indiquée : ${git.businessMutation ? "oui" : "non"}`,
-        `Référence indiquée : ${git.baseRef?.trim() || "non indiquée"}`,
-        `Branche indiquée : ${git.workBranch?.trim() || "non indiquée"}`,
-        `SHA indiqué : ${git.baseSha?.trim() || "non indiqué"}`,
-        `Chemin indiqué : ${git.restitutionFolderRule?.trim() || "non indiqué"}`,
-        `Effet indiqué : ${git.gitEffect ?? "non indiqué"}`,
-      ]
-    : ["Git indiqué : non établi"];
+  const gitLines = gitMandateProjectionLines(input.body.gitScope);
   const lines = [
     `# ${input.body.title}`,
     "",
diff --git a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
index 58e8a1b7..853bc094 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
@@ -41,7 +41,7 @@ import type {
   TripleRestitution,
 } from "./types";

-function assessHandoffIdentity(
+export function assessHandoffIdentity(
   markdown: string,
   expected: {
     attemptId: string;
diff --git a/projects/sfia-studio-next/web/src/domains/execution/types.ts b/projects/sfia-studio-next/web/src/domains/execution/types.ts
index 0bda17c7..9d622098 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/types.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/types.ts
@@ -73,6 +73,10 @@ export type TechnicalContractBody = {
     /** Optional path restriction stated for the mission. Not a universal folder. */
     restitutionFolderRule?: string | null;
     publicationOps?: Array<"create_branch" | "commit" | "push">;
+    /** Operations Nora explicitly excluded. Absent means the exclusion was not structured. */
+    excludedPublicationOps?: Array<"create_branch" | "commit" | "push">;
+    /** Imposed name, delegated choice, or an unqualified statement. Absent on historical contracts. */
+    branchChoice?: "imposed" | "delegated" | "unspecified";
     /** True only when Nora stated that the mission modifies the business repository. */
     businessMutation?: boolean;
     /** Structured effect stated by Nora. Absent means the effect is not established. */
@@ -185,8 +189,16 @@ export type CursorLiveProjection = {
     observedAt: string;
     occurredAt?: string | null;
     summary: string;
+    detail?: string | null;
+    category?: string | null;
+    icon?: string | null;
+    phase?: "started" | "completed" | "failed" | null;
     mode: "SCRIPTED" | "LIVE" | "SUBSTITUTE" | "STUDIO";
   }>;
+  /** Model id reported by the provider. Absent means it was not established. */
+  appliedModelId?: string | null;
+  /** Provider duration when the SDK reports one. It is not the Studio observation span. */
+  providerDurationMs?: number | null;
   observationState?: "current" | "unavailable" | "suspended" | null;
   observationFreshAt?: string | null;
   observationSuspensionReason?: string | null;
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c1-restitution-destination.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c1-restitution-destination.pg.test.ts
index 6c16892c..4bc6d409 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c1-restitution-destination.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c1-restitution-destination.pg.test.ts
@@ -354,7 +354,7 @@ describe("C1 nominal restitution destination", () => {
       attemptId: mainPrepared.attemptId,
     });
     expect(mainDispatched.live.transmissionText).toContain("Branche indiquée : main");
-    expect(mainDispatched.live.transmissionText).toContain("Opérations indiquées : aucune");
+    expect(mainDispatched.live.transmissionText).toContain("Opérations indiquées : non établies");

     const revokedAttachment = await attachedProject();
     const { seeded, contract } = await produce(revokedAttachment, {
@@ -398,7 +398,7 @@ describe("C1 nominal restitution destination", () => {
     });
     expect(readScriptedTransmission(prepared.attemptId)).toContain(contract.body.instructionText);
     expect(dispatched.live.transmissionText).toContain(revokedAttachment.repo.fullName);
-    expect(dispatched.live.transmissionText).toContain("Opérations indiquées : aucune");
+    expect(dispatched.live.transmissionText).toContain("Opérations indiquées : non établies");
     expect(dispatched.idempotent).toBe(false);
   });

diff --git a/projects/sfia-studio-next/web/tests/unit/governed-realization-remediation.test.ts b/projects/sfia-studio-next/web/tests/unit/governed-realization-remediation.test.ts
new file mode 100644
index 00000000..9f87e7bd
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/governed-realization-remediation.test.ts
@@ -0,0 +1,293 @@
+import { describe, expect, it } from "vitest";
+import { technicalContractFingerprint } from "@/domains/execution/technical-contract-fingerprint";
+import {
+  gitMandateInconsistencies,
+  gitMandateProjectionLines,
+  gitScopeFromStatedMandate,
+  publicationOpsPhrase,
+} from "@/domains/execution/git-mandate";
+import {
+  cockpitSynthesis,
+  commandClass,
+  dedupeActivities,
+  mapConversationTurns,
+  mapInteractionUpdate,
+  operationalRealizationFacts,
+} from "@/domains/execution/realization-activity";
+import { assessHandoffIdentity } from "@/domains/execution/triple-restitution";
+import { readHandoffIdentity } from "@/domains/execution/restitution-format";
+import { restitutionBootAction } from "@/domains/execution/cursor-autonomous-restitution";
+import { mergeAttemptProjection } from "@/domains/execution/attempt-observation";
+import type { TechnicalContractBody } from "@/domains/execution/types";
+
+const body = (gitScope: TechnicalContractBody["gitScope"]): TechnicalContractBody => ({
+  title: "Contrat",
+  engagements: { willDo: "faire", willNotDo: "ne pas", expectedResult: "résultat", pilotControl: "pilote" },
+  volets: {
+    mission: "mission",
+    perimeter: "périmètre",
+    capabilitiesAuthority: "capacité",
+    stopConditions: "STOP",
+    proofsSources: "preuves",
+    integrity: "intégrité",
+  },
+  instructionText: "instruction stable",
+  risks: [],
+  exclusions: [],
+  acceptance: { criteria: ["critère"], expectedProofs: ["preuve"] },
+  executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
+  stopConditions: ["STOP"],
+  reversibilityLimits: ["pas de rollback"],
+  gitScope,
+});
+
+describe("git mandate", () => {
+  it("keeps an omitted operation list distinct from an explicit empty list", () => {
+    const omitted = gitScopeFromStatedMandate({
+      gitNeed: "required",
+      gitEffect: "mutate",
+      repositoryFullName: "acme/app",
+      baseRef: "main",
+      workBranch: null,
+    });
+    const none = gitScopeFromStatedMandate({
+      gitNeed: "required",
+      gitEffect: "mutate",
+      repositoryFullName: "acme/app",
+      baseRef: "main",
+      workBranch: null,
+      publicationOps: [],
+    });
+    const published = gitScopeFromStatedMandate({
+      gitNeed: "required",
+      gitEffect: "mutate",
+      repositoryFullName: "acme/app",
+      baseRef: "main",
+      workBranch: null,
+      publicationOps: ["create_branch", "commit", "push"],
+      branchChoice: "delegated",
+    });
+    expect(omitted?.publicationOps).toBeUndefined();
+    expect(publicationOpsPhrase(omitted)).toBe("non établies");
+    expect(publicationOpsPhrase(none)).toBe("aucune, explicitement");
+    expect(published?.publicationOps).toEqual(["create_branch", "commit", "push"]);
+    expect(published?.branchChoice).toBe("delegated");
+    expect(gitMandateProjectionLines(omitted).join("\n")).toContain("Opérations indiquées : non établies");
+    expect(gitMandateProjectionLines(published).join("\n")).toContain("choix délégué");
+  });
+
+  it("does not grant a publication from a read effect and keeps the historical fingerprint", () => {
+    const read = gitScopeFromStatedMandate({
+      gitNeed: "required",
+      gitEffect: "read",
+      repositoryFullName: "acme/app",
+      baseRef: "main",
+      workBranch: null,
+      publicationOps: ["push"],
+    });
+    expect(gitMandateInconsistencies(read).join(" ")).toMatch(/consultation/);
+    const historical = body({ required: true, repositoryFullName: "acme/app", businessMutation: false });
+    const same = body({ required: true, repositoryFullName: "acme/app", businessMutation: false });
+    expect(technicalContractFingerprint(historical)).toBe(technicalContractFingerprint(same));
+    expect(technicalContractFingerprint(body({ ...historical.gitScope, publicationOps: ["commit"] }))).not.toBe(
+      technicalContractFingerprint(historical),
+    );
+  });
+
+  it("retains a full SHA and drops a short one without echoing it", () => {
+    const known = gitScopeFromStatedMandate({
+      gitNeed: "required",
+      gitEffect: "mutate",
+      repositoryFullName: "acme/app",
+      baseRef: "main",
+      workBranch: "topic",
+      branchChoice: "imposed",
+      baseSha: "a".repeat(40),
+      publicationOps: ["commit"],
+    });
+    expect(known?.baseSha).toBe("a".repeat(40));
+    const rejected = gitScopeFromStatedMandate({
+      gitNeed: "required",
+      gitEffect: "mutate",
+      repositoryFullName: "acme/app",
+      baseRef: "main",
+      workBranch: "topic",
+      baseSha: "abc",
+    });
+    expect(rejected?.baseSha).toBeUndefined();
+    expect(JSON.stringify(rejected)).not.toContain("abc");
+  });
+});
+
+describe("activity grammar", () => {
+  it("maps native tool updates and drops thinking, text and secrets", () => {
+    expect(mapInteractionUpdate({ type: "thinking-delta", text: "raisonnement secret" })).toBeNull();
+    expect(mapInteractionUpdate({ type: "text-delta", text: "brouillon" })).toBeNull();
+    const read = mapInteractionUpdate({
+      type: "tool-call-started",
+      callId: "c1",
+      toolCall: { type: "read", args: { path: "/repo/src/module.ts" } },
+    });
+    expect(read?.label).toBe("Consultation des sources");
+    expect(read?.detail).toBeNull();
+    expect(read?.phase).toBe("started");
+    const tests = mapInteractionUpdate({
+      type: "tool-call-completed",
+      callId: "c2",
+      toolCall: { type: "shell", args: { command: "npm test --token super-secret" }, result: { status: "success" } },
+    });
+    expect(tests?.category).toBe("test_execution");
+    expect(tests?.phase).toBe("completed");
+    expect(JSON.stringify(tests)).not.toContain("super-secret");
+    expect(JSON.stringify(tests)).not.toContain("npm");
+    const git = mapInteractionUpdate({
+      type: "tool-call-completed",
+      callId: "c3",
+      toolCall: { type: "shell", args: { command: "git push origin topic --token secret" }, result: { status: "success" } },
+    });
+    expect(git?.category).toBe("git_operation");
+    expect(git?.detail).toMatch(/pas prouvée/);
+    expect(JSON.stringify(git)).not.toContain("topic");
+    expect(JSON.stringify(git)).not.toContain("secret");
+    const unknown = mapInteractionUpdate({
+      type: "tool-call-started",
+      callId: "c4",
+      toolCall: { type: "mcp", args: { query: "mot de passe caché" } },
+    });
+    expect(unknown?.category).toBe("unrecognized");
+    expect(JSON.stringify(unknown)).not.toContain("mot de passe");
+    expect(commandClass("npm test --token secret")).toBe("test");
+  });
+
+  it("keeps two similar calls distinct and does not invent a replay identity", () => {
+    const first = mapInteractionUpdate({
+      type: "tool-call-completed",
+      callId: "c1",
+      toolCall: { type: "edit", args: { path: "src/a.ts" }, result: { status: "success" } },
+    });
+    const second = mapInteractionUpdate({
+      type: "tool-call-completed",
+      callId: "c2",
+      toolCall: { type: "edit", args: { path: "src/a.ts" }, result: { status: "success" } },
+    });
+    expect(dedupeActivities([first!, second!])).toHaveLength(2);
+    const replay = mapConversationTurns([
+      {
+        type: "agentConversationTurn",
+        turn: {
+          steps: [
+            { type: "toolCall", message: { type: "edit", args: { path: "secret/a.ts" } } },
+            { type: "toolCall", message: { type: "edit", args: { path: "secret/b.ts" } } },
+          ],
+        },
+      },
+    ]);
+    expect(replay).toHaveLength(2);
+    expect(replay[0]?.key).not.toBe(replay[1]?.key);
+    expect(JSON.stringify(replay)).not.toContain("secret");
+  });
+});
+
+describe("handoff identity", () => {
+  const markdown = [
+    "## Identification",
+    "",
+    "- **projectId** : `prj_example`",
+    "- **interventionId** : `itv_example`",
+    "- **contractId** : `tctr_example`",
+    "- **contractVersion** : `3`",
+    "- **contractFingerprint** : `fp`",
+    "- **attemptId** : `efx_example`",
+    "- **sdkRunId** : *(non fourni)*",
+    "- **repository** : `acme/app`",
+  ].join("\n");
+
+  it("reads a bold list and treats a declared-absent run as coherent", () => {
+    const read = readHandoffIdentity(markdown);
+    expect(read?.identity.projectId).toBe("prj_example");
+    expect(read?.identity.sdkRunId).toBeUndefined();
+    expect(read?.sdkRunDisposition).toBe("absent_declared");
+    const assessment = assessHandoffIdentity(markdown, {
+      attemptId: "efx_example",
+      projectId: "prj_example",
+      contractId: "tctr_example",
+      contractVersion: 3,
+      contractFingerprint: "fp",
+      interventionId: "itv_example",
+      runId: "run-known-by-studio",
+      repository: "acme/app",
+    });
+    expect(assessment.kind).toBe("coherent");
+    expect(assessment.reason).toBe("SDK_RUN_DECLARED_ABSENT");
+    expect(JSON.stringify(assessment)).not.toContain("run-known-by-studio");
+  });
+
+  it("rejects a contradictory bold identity", () => {
+    const duplicated = `${markdown}\n- **projectId** : prj_other`;
+    expect(readHandoffIdentity(duplicated)?.duplicateKeys).toContain("projectId");
+    expect(
+      assessHandoffIdentity(duplicated, {
+        attemptId: "efx_example",
+        projectId: "prj_example",
+        contractId: "tctr_example",
+        contractVersion: 3,
+        contractFingerprint: "fp",
+        interventionId: "itv_example",
+        runId: null,
+        repository: "acme/app",
+      }).kind,
+    ).toBe("contradictory");
+  });
+});
+
+describe("restitution boot", () => {
+  it("does not replay a collected PARTIAL dossier and still resumes an unfinished collection", () => {
+    expect(restitutionBootAction({
+      status: "COMPLETED",
+      live: { restitutionPipelineStatus: "PARTIAL", restitutionStartedAt: "t0", restitutionCompletedAt: "t1" },
+    })).toBe("skip");
+    expect(restitutionBootAction({
+      status: "COMPLETED",
+      live: { restitutionPipelineStatus: "PARTIAL" },
+    })).toBe("collect");
+    expect(restitutionBootAction({
+      status: "FAILED",
+      live: { restitutionPipelineStatus: "FAILED", restitutionQualificationId: "rq_1" },
+    })).toBe("skip");
+    expect(restitutionBootAction({
+      status: "COMPLETED",
+      live: { restitutionPipelineStatus: "COLLECTING" },
+    })).toBe("collect");
+    expect(restitutionBootAction({
+      status: "DISPATCHED",
+      live: { terminalStatus: null, restitutionPipelineStatus: null },
+    })).toBe("skip");
+  });
+});
+
+describe("observation integrity", () => {
+  it("does not replace an established natural end and does not invent a served model", () => {
+    const merged = mergeAttemptProjection(
+      { terminalStatus: "finished", observations: [] },
+      { terminalStatus: "cancelled", observations: [] },
+    );
+    expect(merged.terminalStatus).toBe("finished");
+    const kept = mergeAttemptProjection(
+      { stopRequestedAt: "2026-12-11T10:00:00.000Z", observations: [], transmissionFingerprint: "fp" },
+      { terminalStatus: "finished", observations: [], transmissionFingerprint: undefined },
+    );
+    expect(kept.stopRequestedAt).toBe("2026-12-11T10:00:00.000Z");
+    expect(kept.transmissionFingerprint).toBe("fp");
+    expect(cockpitSynthesis({
+      stopRequestedAt: "t",
+      terminalStatus: null,
+      observations: [],
+    }).join(" ")).toMatch(/confirmation/);
+    const facts = operationalRealizationFacts({ runId: "run-1", terminalStatus: null, observations: [] }, {
+      requestedModelId: "composer-2.5",
+    });
+    expect(facts.join(" ")).toMatch(/Modèle demandé : composer-2.5/);
+    expect(facts.join(" ")).toMatch(/non établi/);
+    expect(facts.join(" ")).not.toMatch(/composer-2.5.*observé/);
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts b/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
index 75352a44..7169a36b 100644
--- a/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
@@ -93,8 +93,8 @@ describe("realization follow-up projection", () => {
       terminalStatus: "finished",
       observations: [{ kind: "failure", summary: "Ancien refus", observedAt: "2026-11-30T16:00:00Z" }],
     });
-    expect(events[0]?.summary.startsWith("Fin du run")).toBe(true);
-    expect(events.at(-1)?.summary).toBe("Ancien refus");
+    expect(events[0]?.summary).toBe("Ancien refus");
+    expect(events.at(-1)?.summary.startsWith("Fin du run")).toBe(true);
     expect(mandateRestrictionsFromContract({
       stopConditions: ["Aucune publication au-delà du dépôt autorisé"],
       reversibilityLimits: ["LIVE_SDK"],
@@ -111,8 +111,13 @@ describe("realization follow-up projection", () => {
         { kind: "natural_end", summary: "Fin observée. Son instant exact n'est pas établi.", observedAt: "2026-11-30T17:12:00Z" },
       ],
     });
-    expect(led[0]?.summary.startsWith("Fin observée")).toBe(true);
-    expect(led.at(-1)?.summary).toBe("Envoi accepté");
+    expect(led[0]?.summary).toBe("Envoi accepté");
+    expect(led.at(-1)?.summary.startsWith("Fin observée")).toBe(true);
+    expect(realizationDuration({
+      runObservedAt: "2026-11-30T17:00:00Z",
+      terminalObservedAt: "2026-11-30T17:05:00Z",
+      reportReceivedAt: "2026-11-30T17:20:00Z",
+    })).toBe("5 min");
     expect(terminalBound({
       status: "COMPLETED",
       terminalStatus: "finished",
```
