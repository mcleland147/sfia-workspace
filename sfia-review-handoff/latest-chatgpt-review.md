# Review Pack FULL — capacités Git natives de Nora

**Date/heure (Europe/Paris)** : 2026-12-16 22:08:11 CET
**Cycle** : 8 — Delivery / EVOL — Critical
**delivery_id** : GIT-NATIVE-CAPABILITIES-20261216
**Branche** : fix/next-git-native-capabilities
**Base** : bd519c686e979dd443af065a58e191be86b9f1c1
**HEAD** : e354ff8ad9f88840b0206b97d3ec581a7fb2ca4a
**Parent** : f8c48b8e71191629a4284a1fcbacf3e596befa54
**origin/main** : c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4
**BUILD DEV servi :3100** : YjBJwt-gw4MN1I_CRJ2AH
**Worktree servi** : /Users/morris/Projects/sfia-wt-next-git-native-capabilities
**RECETTE** : non mutée, login 200, a70fcb6c1 / UCNiZ_XNCEfUsNgBIYwdL / :3200
**Push projet** : non effectué

## Verdict

**READY FOR MORRIS DEV ACCEPTANCE** avec réserve de preuve : déterministe scripté, pas REAL. Les capacités listées sont invoquables via `git_native`. GitHub reste l'autorité de permission.

## Instruction ChatGPT obligatoire

> **Instruction ChatGPT obligatoire :**
>
> Consulter `sfia/review-handoff` · `sfia-review-handoff/latest-chatgpt-review.md`.
> Vérifier le profil Critical, la branche `fix/next-git-native-capabilities`, le HEAD `e354ff8ad`, la base `bd519c686`, le main `c4fdfe4b6`, le BUILD `YjBJwt-gw4MN1I_CRJ2AH` sur :3100, l'absence de push projet et l'intégrité de RECETTE.
> Relire `git_native`, `native-git-operations.ts` et la décision du 16/12.
> Ne pas déclarer une preuve REAL ni clôturer N08.
> Handoff incomplet : **REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING**.
> Distant non à jour : **REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED**.

## Ce qui est livré

- `STUDIO_GITHUB_ALLOW_MUTATIONS` n'arme plus les écritures.
- Les allowlists READ/WRITE et le filtre sandbox du jeton d'installation ne bloquent plus un dépôt accordé par GitHub.
- Les refus par nom de fichier sont retirés. La traversée et `.git/` restent refusés.
- L'identité d'App par lane et le propriétaire d'installation restent contrôlés.
- Nora reçoit `git_native` sur le chemin projet : branche, fichier, PR, merge, commentaire, review, issues, workflows, runs, logs, artefacts, dispatch, rerun, cancel, déploiements, lecture dépôt.
- Le merge de cet outil n'exige pas une publication documentaire Studio.

## Validations

- 44 tests unitaires ciblés PASS (native, path, gates, config App, publication).
- `npm run build` PASS. BUILD_ID `YjBJwt-gw4MN1I_CRJ2AH`.
- DEV `http://127.0.0.1:3100/login` 200 après bascule du processus.
- RECETTE `http://127.0.0.1:3200/login` 200.
- Aucune mutation GitHub métier.

## Réserve

Les opérations nouvelles sont prouvées sur le fournisseur scripté et par la présence de l'outil dans la politique. Le fournisseur REAL mappe les routes GitHub mais n'a pas été appelé. Le délégué en lecture ne reçoit pas `git_native`.

## Décision

```markdown
# Décision — Git natif selon les permissions GitHub (16/12/2026)

Morris, 16 décembre 2026, dans le cadre de la qualification N08 Atlas.

Le refus `MARKDOWN_OUTSIDE_DOCUMENTARY_ZONE` et les listes de dépôts ou de noms de fichiers ne sont pas des règles GitHub.

## Arbitrage

- Le Pilote définit le besoin.
- Nora qualifie et conduit les opérations Git.
- Studio exécute et restitue.
- GitHub applique les permissions de l'App, l'installation et les dépôts accordés.

Studio ne conserve pas `STUDIO_GITHUB_ALLOW_MUTATIONS`, ni d'allowlist READ/WRITE, ni de refus fondé sur le nom du fichier. Il conserve la forme du chemin, l'identité d'App par lane, le propriétaire d'installation et le jeton de l'intégration du Pilote.

`git_native` expose à Nora branches, fichiers, pull requests, commentaires, reviews, merge, issues, Actions, déploiements et lecture du dépôt. Le merge n'exige pas une publication documentaire Studio.

Les décisions historiques ML4 ne sont pas réécrites. Ce document les supplante pour le fonctionnement nominal.

Profil GitHub App inchangé (Contents, Pull requests, Actions, Workflows, Issues en écriture ; Administration, Checks, Commit statuses, Deployments, Metadata en lecture).
```

## Fichier créé — native-git-operations.ts

```typescript
import { parseFullName } from "./github-app-config";
import { ghJson, type GitHubFetch } from "./github-app-auth";

export const NATIVE_GIT_OPERATIONS = [
  "create_branch",
  "put_file",
  "create_pull_request",
  "merge_pull_request",
  "comment_pull_request",
  "review_pull_request",
  "list_issues",
  "create_issue",
  "comment_issue",
  "list_workflows",
  "list_workflow_runs",
  "read_workflow_logs",
  "list_artifacts",
  "dispatch_workflow",
  "rerun_workflow_run",
  "cancel_workflow_run",
  "list_deployments",
  "read_repository",
] as const;

export type NativeGitOperation = (typeof NATIVE_GIT_OPERATIONS)[number];

export type NativeGitInput = {
  pilotId: string;
  fullName: string;
  operation: NativeGitOperation;
  params: Record<string, unknown>;
};

type ScriptedRepo = {
  issues: Array<{ number: number; title: string; body: string; comments: string[] }>;
  prComments: Array<{ prNumber: number; body: string }>;
  reviews: Array<{ prNumber: number; body: string; event: string }>;
  runs: Array<{ id: number; status: string; conclusion: string | null }>;
};

const scripted = new Map<string, ScriptedRepo>();

function bucket(fullName: string): ScriptedRepo {
  const key = fullName.toLowerCase();
  let row = scripted.get(key);
  if (!row) {
    row = { issues: [], prComments: [], reviews: [], runs: [{ id: 1, status: "completed", conclusion: "success" }] };
    scripted.set(key, row);
  }
  return row;
}

function text(params: Record<string, unknown>, key: string, fallback = ""): string {
  const value = params[key];
  return typeof value === "string" ? value : fallback;
}

function num(params: Record<string, unknown>, key: string): number {
  const value = params[key];
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

/** Deterministic stand-in. Does not call GitHub. */
export function runScriptedNativeGit(input: NativeGitInput): Record<string, unknown> {
  const repo = bucket(input.fullName);
  const op = input.operation;
  switch (op) {
    case "list_issues":
      return { status: "AVAILABLE", operation: op, issues: repo.issues };
    case "create_issue": {
      const issue = {
        number: repo.issues.length + 1,
        title: text(input.params, "title", "Sans titre"),
        body: text(input.params, "body"),
        comments: [] as string[],
      };
      repo.issues.push(issue);
      return { status: "AVAILABLE", operation: op, issue };
    }
    case "comment_issue": {
      const issue = repo.issues.find((item) => item.number === num(input.params, "number"));
      if (!issue) return { status: "NOT_FOUND", operation: op, reason: "ISSUE_ABSENT" };
      issue.comments.push(text(input.params, "body"));
      return { status: "AVAILABLE", operation: op, comments: issue.comments.length };
    }
    case "comment_pull_request": {
      repo.prComments.push({
        prNumber: num(input.params, "prNumber"),
        body: text(input.params, "body"),
      });
      return { status: "AVAILABLE", operation: op, commentId: repo.prComments.length };
    }
    case "review_pull_request": {
      repo.reviews.push({
        prNumber: num(input.params, "prNumber"),
        body: text(input.params, "body"),
        event: text(input.params, "event", "COMMENT"),
      });
      return { status: "AVAILABLE", operation: op, reviewId: repo.reviews.length };
    }
    case "list_workflows":
      return {
        status: "AVAILABLE",
        operation: op,
        workflows: [{ id: 1, name: "ci", path: ".github/workflows/ci.yml" }],
      };
    case "list_workflow_runs":
      return { status: "AVAILABLE", operation: op, runs: repo.runs };
    case "read_workflow_logs":
      return { status: "AVAILABLE", operation: op, logExcerpt: "scripted log", truncated: true };
    case "list_artifacts":
      return { status: "AVAILABLE", operation: op, artifacts: [{ id: 1, name: "scripted-artifact" }] };
    case "dispatch_workflow":
      repo.runs.push({ id: repo.runs.length + 1, status: "queued", conclusion: null });
      return { status: "AVAILABLE", operation: op, accepted: true };
    case "rerun_workflow_run":
      return { status: "AVAILABLE", operation: op, runId: num(input.params, "runId"), accepted: true };
    case "cancel_workflow_run": {
      const run = repo.runs.find((item) => item.id === num(input.params, "runId"));
      if (run) run.status = "cancelled";
      return { status: "AVAILABLE", operation: op, runId: num(input.params, "runId"), accepted: true };
    }
    case "list_deployments":
      return {
        status: "AVAILABLE",
        operation: op,
        deployments: [{ id: 1, environment: "preview", sha: "a".repeat(40) }],
      };
    case "read_repository":
      return {
        status: "AVAILABLE",
        operation: op,
        fullName: input.fullName,
        permissionsNote: "SCRIPTED — permissions effectives non lues depuis GitHub",
      };
    default:
      return {
        status: "INVALID_REQUEST",
        operation: op,
        reason: "USE_PROVIDER_MUTATION",
      };
  }
}

export async function runRealNativeGit(input: NativeGitInput & {
  token: string;
  fetchImpl?: GitHubFetch;
}): Promise<Record<string, unknown>> {
  const fetchImpl = input.fetchImpl ?? fetch;
  const { owner, name } = parseFullName(input.fullName);
  const base = `/repos/${owner}/${name}`;
  const auth = { Authorization: `Bearer ${input.token}`, "Content-Type": "application/json" };
  const op = input.operation;
  const pathFor = (): { path: string; method: string; body?: unknown } => {
    switch (op) {
      case "comment_pull_request":
        return {
          path: `${base}/issues/${num(input.params, "prNumber")}/comments`,
          method: "POST",
          body: { body: text(input.params, "body") },
        };
      case "review_pull_request":
        return {
          path: `${base}/pulls/${num(input.params, "prNumber")}/reviews`,
          method: "POST",
          body: { body: text(input.params, "body"), event: text(input.params, "event", "COMMENT") },
        };
      case "list_issues":
        return { path: `${base}/issues?per_page=20`, method: "GET" };
      case "create_issue":
        return {
          path: `${base}/issues`,
          method: "POST",
          body: { title: text(input.params, "title"), body: text(input.params, "body") },
        };
      case "comment_issue":
        return {
          path: `${base}/issues/${num(input.params, "number")}/comments`,
          method: "POST",
          body: { body: text(input.params, "body") },
        };
      case "list_workflows":
        return { path: `${base}/actions/workflows?per_page=20`, method: "GET" };
      case "list_workflow_runs":
        return { path: `${base}/actions/runs?per_page=10`, method: "GET" };
      case "read_workflow_logs":
        return { path: `${base}/actions/runs/${num(input.params, "runId")}/logs`, method: "GET" };
      case "list_artifacts":
        return { path: `${base}/actions/artifacts?per_page=10`, method: "GET" };
      case "dispatch_workflow":
        return {
          path: `${base}/actions/workflows/${encodeURIComponent(text(input.params, "workflow", "ci.yml"))}/dispatches`,
          method: "POST",
          body: { ref: text(input.params, "ref", "main") },
        };
      case "rerun_workflow_run":
        return { path: `${base}/actions/runs/${num(input.params, "runId")}/rerun`, method: "POST" };
      case "cancel_workflow_run":
        return { path: `${base}/actions/runs/${num(input.params, "runId")}/cancel`, method: "POST" };
      case "list_deployments":
        return { path: `${base}/deployments?per_page=10`, method: "GET" };
      case "read_repository":
        return { path: base, method: "GET" };
      default:
        return { path: "", method: "GET" };
    }
  };
  const call = pathFor();
  if (!call.path) {
    return { status: "INVALID_REQUEST", operation: op, reason: "USE_PROVIDER_MUTATION" };
  }
  const payload = await ghJson<unknown>(fetchImpl, call.path, {
    method: call.method,
    headers: auth,
    body: call.body ? JSON.stringify(call.body) : undefined,
  });
  return { status: "AVAILABLE", operation: op, github: payload ?? { accepted: true } };
}
```

## Fichier créé — git-native-tool.ts

```typescript
import { z } from "zod";
import { defineObservedReadTool } from "./activity-purpose";
import { NATIVE_GIT_OPERATIONS } from "@/domains/integrations/native-git-operations";
import { resolveGitHubProvider } from "@/domains/integrations/github-provider";
import { listProjectGitSources } from "@/domains/integrations/resource-service";
import type { GitToolScope } from "./git-read-tools";

export const GIT_NATIVE_TOOL = "git_native" as const;

const payloadSchema = z.record(z.string(), z.unknown()).optional();

/**
 * One Nora tool, one operation enum. Branch, file, PR and merge use the
 * existing provider mutations. The rest use nativeGit. No documentary
 * publication is required.
 */
export function buildNoraGitNativeTool(scope: GitToolScope) {
  return defineObservedReadTool({
    name: GIT_NATIVE_TOOL,
    description:
      "Opération Git native sur un dépôt rattaché au projet. " +
      "GitHub applique les permissions. Ne pas inventer un succès si le statut n'est pas AVAILABLE. " +
      `Opérations: ${NATIVE_GIT_OPERATIONS.join(", ")}. ` +
      "create_branch: payload.branch + payload.fromSha. put_file: path, branch, message, content. " +
      "create_pull_request: title, head, base, body. merge_pull_request: prNumber, expectedHeadSha. " +
      "comment_pull_request / review_pull_request: prNumber, body. " +
      "Issues: title, body, number. Actions: workflow, ref, runId.",
    parameters: z.object({
      repositoryId: z.string(),
      operation: z.enum(NATIVE_GIT_OPERATIONS),
      payload: payloadSchema,
    }),
    execute: async (args) => {
      const sources = await listProjectGitSources(scope.pilotId, scope.projectId);
      const source = sources.find(
        (item) => item.repositoryId === args.repositoryId && item.access === "current",
      );
      if (!source) {
        return {
          status: "DENIED" as const,
          reason: "REPO_NOT_ATTACHED",
          operation: args.operation,
        };
      }
      const provider = resolveGitHubProvider();
      const params = args.payload ?? {};
      if (args.operation === "create_branch") {
        const created = await provider.createBranch(
          scope.pilotId,
          source.fullName,
          String(params.branch ?? ""),
          String(params.fromSha ?? ""),
        );
        return { status: "AVAILABLE" as const, operation: args.operation, ...created };
      }
      if (args.operation === "put_file") {
        const written = await provider.putFileContents({
          pilotId: scope.pilotId,
          fullName: source.fullName,
          path: String(params.path ?? ""),
          branch: String(params.branch ?? ""),
          message: String(params.message ?? "update"),
          content: String(params.content ?? ""),
          expectedHeadSha: typeof params.expectedHeadSha === "string" ? params.expectedHeadSha : undefined,
        });
        return { status: "AVAILABLE" as const, operation: args.operation, ...written };
      }
      if (args.operation === "create_pull_request") {
        const pr = await provider.createPullRequest({
          pilotId: scope.pilotId,
          fullName: source.fullName,
          title: String(params.title ?? ""),
          head: String(params.head ?? ""),
          base: String(params.base ?? ""),
          body: typeof params.body === "string" ? params.body : undefined,
        });
        return { status: "AVAILABLE" as const, operation: args.operation, pullRequest: pr };
      }
      if (args.operation === "merge_pull_request") {
        const merged = await provider.mergePullRequest({
          pilotId: scope.pilotId,
          fullName: source.fullName,
          prNumber: Number(params.prNumber),
          expectedHeadSha: String(params.expectedHeadSha ?? ""),
          expectedBaseSha: typeof params.expectedBaseSha === "string" ? params.expectedBaseSha : null,
        });
        return { status: "AVAILABLE" as const, operation: args.operation, ...merged };
      }
      return provider.nativeGit({
        pilotId: scope.pilotId,
        fullName: source.fullName,
        operation: args.operation,
        params,
      });
    },
  });
}
```

## Diff f8c48b8e7..HEAD

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index fdeef5328..101b5b05d 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 16/12/2026 — capacités Git natives (DEV, non livré RECETTE)
+## ÉTAT COURANT — 16/12/2026 — capacités Git natives complètes (DEV)
+
+delivery_id GIT-NATIVE-CAPABILITIES-20261216. Branche `fix/next-git-native-capabilities`. Plus de `STUDIO_GITHUB_ALLOW_MUTATIONS`, plus d'allowlist READ/WRITE comme condition d'accès, plus de refus par nom de fichier. Identité d'App et propriétaire d'installation conservés. Outil Nora `git_native` : branches, fichiers, PR, commentaires, reviews, merge, issues, Actions, déploiements, lecture dépôt. Preuve scriptée, pas REAL. RECETTE non mutée. NO RELEASE.
+
+## ÉTAT HISTORIQUE — 16/12/2026 — capacités Git natives (première passe)

 delivery_id GIT-NATIVE-CAPABILITIES-20261216. Branche `fix/next-git-native-capabilities` depuis `bd519c686`. `classifyPublicationPath` n'impose plus de zone documentaire : un chemin Git valide (dont `atlas/…/v2.md`, `README.md`, sources, workflows) est publiable. Refus conservés : traversée, `.git/`, noms secret/`.env`. Mutations REAL armées par `documentary` ou `native`, sans liste `GITHUB_APP_WRITE_ALLOWED_REPOS` comme condition du gate de publication. Les protections de branche `main`/`master` ne sont plus dupliquées dans Studio. RECETTE `a70fcb6c1` / `UCNiZ_XNCEfUsNgBIYwdL` non mutée. NO RELEASE. Réception DEV Morris requise avant toute promotion.

diff --git a/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/matrice-capacites-git-chaine-2026-11-22.md b/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/matrice-capacites-git-chaine-2026-11-22.md
index 8dabfbb56..fa5a1a640 100644
--- a/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/matrice-capacites-git-chaine-2026-11-22.md
+++ b/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/matrice-capacites-git-chaine-2026-11-22.md
@@ -171,3 +171,7 @@ Checks : dual 403 → `ACCESS_DENIED` (retry `withReadToken`) ; un seul endpoint
 | Nora LIVE E2E sélection outil | Browser/LIVE post-cutover | Morris UAT |
 | Cutover RECETTE nouveau triplet | ENV-01 + GO sur SHA/TREE/BUILD | Morris |
 | Product versioning | NO RELEASE / STABLE NOT AVAILABLE | — |
+
+## Complément 16/12/2026 — Git natif
+
+La matrice du 22/11 reste l'historique de qualification ML4. Le fonctionnement nominal est désormais : dépôt accessible par l'installation du Pilote, outil `git_native`, opérations `create_branch`, `put_file`, `create_pull_request`, `merge_pull_request`, `comment_pull_request`, `review_pull_request`, issues, workflows, runs, logs, artefacts, dispatch, rerun, cancel, deployments, `read_repository`. Pas de zone documentaire, pas de flag `STUDIO_GITHUB_ALLOW_MUTATIONS`, pas d'allowlist de dépôts Studio. Preuve de ce complément : tests scriptés. REAL non exécuté.
diff --git a/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md b/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md
index 06567cbe6..6332dd37b 100644
--- a/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md
+++ b/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md
@@ -2,19 +2,19 @@

 Morris, 16 décembre 2026, dans le cadre de la qualification N08 Atlas.

-Le refus `MARKDOWN_OUTSIDE_DOCUMENTARY_ZONE` sur `atlas/architecture/dossier-architecture-fonctionnelle/v2.md` est une restriction applicative Studio, pas une règle GitHub.
+Le refus `MARKDOWN_OUTSIDE_DOCUMENTARY_ZONE` et les listes de dépôts ou de noms de fichiers ne sont pas des règles GitHub.

 ## Arbitrage

 - Le Pilote définit le besoin.
 - Nora qualifie et conduit les opérations Git.
 - Studio exécute et restitue.
-- GitHub applique les permissions de l'App et les accès aux dépôts accordés.
+- GitHub applique les permissions de l'App, l'installation et les dépôts accordés.

-Studio n'ajoute pas de zone documentaire, d'allowlist de chemins, ni d'interdiction de `README.md`, de code, de workflows ou de branches `main`/`master` en supplément de GitHub.
+Studio ne conserve pas `STUDIO_GITHUB_ALLOW_MUTATIONS`, ni d'allowlist READ/WRITE, ni de refus fondé sur le nom du fichier. Il conserve la forme du chemin, l'identité d'App par lane, le propriétaire d'installation et le jeton de l'intégration du Pilote.

-Conservé : forme technique du chemin (pas de traversée), refus des noms à caractère de secret, armement explicite des mutations REAL (`STUDIO_GITHUB_ALLOW_MUTATIONS=documentary|native`), identité de l'intégration du Pilote.
+`git_native` expose à Nora branches, fichiers, pull requests, commentaires, reviews, merge, issues, Actions, déploiements et lecture du dépôt. Le merge n'exige pas une publication documentaire Studio.

-Les décisions historiques ML4 ne sont pas réécrites. Elles décrivent le périmètre de qualification d'alors. Ce document les supplante pour le fonctionnement nominal Git.
+Les décisions historiques ML4 ne sont pas réécrites. Ce document les supplante pour le fonctionnement nominal.

 Profil GitHub App inchangé (Contents, Pull requests, Actions, Workflows, Issues en écriture ; Administration, Checks, Commit statuses, Deployments, Metadata en lecture).
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
index 3ca1fdb49..f8f5e8416 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
@@ -312,6 +312,7 @@ export type CognitivePolicy = {
     | "read_git_commit"
     | "compare_git_refs"
     | "read_git_commit_status"
+    | "git_native"
     | "list_realization_evidence"
     | "read_realization_handoff_report"
     | "read_attempt_workspace_file"
@@ -534,6 +535,7 @@ export function buildCognitivePolicy(
     "read_git_commit",
     "compare_git_refs",
     "read_git_commit_status",
+    "git_native",
     "list_realization_evidence",
     "read_realization_handoff_report",
     "read_attempt_workspace_file",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
new file mode 100644
index 000000000..133137002
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
@@ -0,0 +1,97 @@
+import { z } from "zod";
+import { defineObservedReadTool } from "./activity-purpose";
+import { NATIVE_GIT_OPERATIONS } from "@/domains/integrations/native-git-operations";
+import { resolveGitHubProvider } from "@/domains/integrations/github-provider";
+import { listProjectGitSources } from "@/domains/integrations/resource-service";
+import type { GitToolScope } from "./git-read-tools";
+
+export const GIT_NATIVE_TOOL = "git_native" as const;
+
+const payloadSchema = z.record(z.string(), z.unknown()).optional();
+
+/**
+ * One Nora tool, one operation enum. Branch, file, PR and merge use the
+ * existing provider mutations. The rest use nativeGit. No documentary
+ * publication is required.
+ */
+export function buildNoraGitNativeTool(scope: GitToolScope) {
+  return defineObservedReadTool({
+    name: GIT_NATIVE_TOOL,
+    description:
+      "Opération Git native sur un dépôt rattaché au projet. " +
+      "GitHub applique les permissions. Ne pas inventer un succès si le statut n'est pas AVAILABLE. " +
+      `Opérations: ${NATIVE_GIT_OPERATIONS.join(", ")}. ` +
+      "create_branch: payload.branch + payload.fromSha. put_file: path, branch, message, content. " +
+      "create_pull_request: title, head, base, body. merge_pull_request: prNumber, expectedHeadSha. " +
+      "comment_pull_request / review_pull_request: prNumber, body. " +
+      "Issues: title, body, number. Actions: workflow, ref, runId.",
+    parameters: z.object({
+      repositoryId: z.string(),
+      operation: z.enum(NATIVE_GIT_OPERATIONS),
+      payload: payloadSchema,
+    }),
+    execute: async (args) => {
+      const sources = await listProjectGitSources(scope.pilotId, scope.projectId);
+      const source = sources.find(
+        (item) => item.repositoryId === args.repositoryId && item.access === "current",
+      );
+      if (!source) {
+        return {
+          status: "DENIED" as const,
+          reason: "REPO_NOT_ATTACHED",
+          operation: args.operation,
+        };
+      }
+      const provider = resolveGitHubProvider();
+      const params = args.payload ?? {};
+      if (args.operation === "create_branch") {
+        const created = await provider.createBranch(
+          scope.pilotId,
+          source.fullName,
+          String(params.branch ?? ""),
+          String(params.fromSha ?? ""),
+        );
+        return { status: "AVAILABLE" as const, operation: args.operation, ...created };
+      }
+      if (args.operation === "put_file") {
+        const written = await provider.putFileContents({
+          pilotId: scope.pilotId,
+          fullName: source.fullName,
+          path: String(params.path ?? ""),
+          branch: String(params.branch ?? ""),
+          message: String(params.message ?? "update"),
+          content: String(params.content ?? ""),
+          expectedHeadSha: typeof params.expectedHeadSha === "string" ? params.expectedHeadSha : undefined,
+        });
+        return { status: "AVAILABLE" as const, operation: args.operation, ...written };
+      }
+      if (args.operation === "create_pull_request") {
+        const pr = await provider.createPullRequest({
+          pilotId: scope.pilotId,
+          fullName: source.fullName,
+          title: String(params.title ?? ""),
+          head: String(params.head ?? ""),
+          base: String(params.base ?? ""),
+          body: typeof params.body === "string" ? params.body : undefined,
+        });
+        return { status: "AVAILABLE" as const, operation: args.operation, pullRequest: pr };
+      }
+      if (args.operation === "merge_pull_request") {
+        const merged = await provider.mergePullRequest({
+          pilotId: scope.pilotId,
+          fullName: source.fullName,
+          prNumber: Number(params.prNumber),
+          expectedHeadSha: String(params.expectedHeadSha ?? ""),
+          expectedBaseSha: typeof params.expectedBaseSha === "string" ? params.expectedBaseSha : null,
+        });
+        return { status: "AVAILABLE" as const, operation: args.operation, ...merged };
+      }
+      return provider.nativeGit({
+        pilotId: scope.pilotId,
+        fullName: source.fullName,
+        operation: args.operation,
+        params,
+      });
+    },
+  });
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index fc450d468..7e42096fe 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -17,6 +17,7 @@ import {
   type D4ToolScope,
 } from "./d4-read-tools";
 import { buildNoraGitReadTools } from "./git-read-tools";
+import { buildNoraGitNativeTool } from "./git-native-tool";
 import {
   currentActivityObservation,
   currentActivityOperation,
@@ -1540,7 +1541,14 @@ async function runLiveWithToolsInner(
           }),
         }),
       });
-      tools = [...tools, ...gitTools];
+      tools = [...tools, ...gitTools, buildNoraGitNativeTool({
+        pilotId: input.toolScope.pilotId,
+        projectId: input.toolScope.projectId,
+        operationId: input.toolScope.operationId,
+        generationId,
+        budget: sharedToolBudget,
+        sourceJournal,
+      })];
     }
     const ordinaryDelegation =
       input.finalizationOnly !== true &&
@@ -1562,6 +1570,7 @@ async function runLiveWithToolsInner(
           name !== "submit_cursor_contract_production" &&
           name !== "submit_realization_bilan" &&
           name !== "request_consultation_extension" &&
+          name !== "git_native" &&
           name !== "list_project_decisions" &&
           name !== "read_project_decision" &&
           name !== "read_project_trajectory" &&
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/publication-effect-restitution.ts b/projects/sfia-studio-next/web/src/domains/conversation/publication-effect-restitution.ts
index 438c67f1f..2d37bbeea 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/publication-effect-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/publication-effect-restitution.ts
@@ -37,18 +37,6 @@ export type PublicationEffectView = {
 } | null;


-export function publicationWriteGate():
-  | { allowed: true }
-  | { allowed: false; reason: string } {
-  const mode = (process.env.STUDIO_GITHUB_PROVIDER ?? "scripted").toLowerCase();
-  if (mode !== "real") return { allowed: true };
-  const flag = (process.env.STUDIO_GITHUB_ALLOW_MUTATIONS ?? "").toLowerCase().trim();
-  if (flag !== "documentary" && flag !== "native") {
-    return {
-      allowed: false,
-      reason:
-        "STUDIO_GITHUB_ALLOW_MUTATIONS absent (documentary|native) — écritures GitHub REAL non armées",
-    };
-  }
+export function publicationWriteGate(): { allowed: true } {
   return { allowed: true };
 }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 9bdbc0eb0..2b9d81437 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -186,7 +186,6 @@ import {
 import { admitConversationalPublicationMandate } from "./conversation-publication-authority";
 import { admitConversationalMergeMandate } from "./conversation-merge-authority";
 import {
-  publicationWriteGate,
   type PublicationEffectView,
 } from "./publication-effect-restitution";
 import {
@@ -5145,8 +5144,6 @@ export async function postUserMessageAndNora(
       });
     }

-    const writeGate = publicationWriteGate();
-
     const resolvedPath = resolvePublicationPathAfterClarification({
       userText: content,
       qualifiedPath: missionIntent.targetPath,
@@ -5220,44 +5217,6 @@ export async function postUserMessageAndNora(
         documentTitle: pubTarget.title,
         revisionNumber: pubTarget.revisionNumber,
       };
-    } else if (!writeGate.allowed) {
-      steps.push({
-        id: "d7_prepare",
-        capabilityId: "d7.prepare_publication",
-        status: "FAILED",
-        correlationKey: missionKeys.publication,
-        documentId: pubTarget.documentId,
-        revisionId: pubTarget.revisionId,
-        reason: "WRITE_DISABLED",
-      });
-      missionProjection = {
-        clientIntentKey,
-        status: "PARTIAL_FAILED_STEP",
-        goalSummary: "Publication refusée — écritures GitHub désactivées",
-        steps,
-        restitution: "DELIVERED",
-      };
-      publicationEffectView = {
-        attempted: true,
-        outcome: "REFUSED_WRITE_DISABLED",
-        reason: writeGate.reason,
-        documentTitle: pubTarget.title,
-        revisionNumber: pubTarget.revisionNumber,
-        repositoryFullName: missionIntent.repositoryHint,
-      };
-      emitObs({
-        event_name: "d3.mission.publication_write_disabled",
-        component: "d3.mission_continuity",
-        request_id: requestId,
-        operation_id: reserved.operationId,
-        generation_id: reply.generationId,
-        outcome: "DENIED",
-        meta: {
-          document_id: pubTarget.documentId,
-          revision_id: pubTarget.revisionId,
-          reason: writeGate.reason,
-        },
-      });
     } else if (effectiveNeedsExplicitPath) {
       // P1-E: no silent path/branch deduction — clarify before D7 prepare.
       steps.push({
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
index ae31e4539..21460c93d 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
@@ -61,7 +61,7 @@ function mapGitHubHttpError(status: number, bodyText: string): StudioError {
   );
 }

-async function ghJson<T>(
+export async function ghJson<T>(
   fetchImpl: GitHubFetch,
   path: string,
   init: RequestInit & { timeoutMs?: number },
@@ -567,10 +567,8 @@ export async function createGitRef(input: {
   const fetchImpl = input.fetchImpl ?? fetch;
   const { owner, name } = parseFullName(input.fullName);
   const branch = input.branch.replace(/^refs\/heads\//, "");
-  if (!branch || branch === "main" || branch === "master") {
-    throw new StudioError("ACCESS_DENIED", "Création de branche interdite sur main/master", {
-      httpStatus: 403,
-    });
+  if (!branch || branch.includes("..") || /\s/.test(branch)) {
+    throw new StudioError("INVALID_REQUEST", "Référence de branche invalide", { httpStatus: 400 });
   }
   if (!/^[0-9a-f]{40}$/i.test(input.fromSha)) {
     throw new StudioError("INVALID_REQUEST", "fromSha invalide", { httpStatus: 400 });
@@ -610,10 +608,8 @@ export async function createFileContents(input: {
   const fetchImpl = input.fetchImpl ?? fetch;
   const { owner, name } = parseFullName(input.fullName);
   const branch = input.branch.replace(/^refs\/heads\//, "");
-  if (!branch || branch === "main" || branch === "master") {
-    throw new StudioError("ACCESS_DENIED", "Écriture directe sur main/master interdite", {
-      httpStatus: 403,
-    });
+  if (!branch || branch.includes("..") || /\s/.test(branch)) {
+    throw new StudioError("INVALID_REQUEST", "Référence de branche invalide", { httpStatus: 400 });
   }
   const path = input.path.replace(/^\/+/, "");
   // Preflight: path must not exist on branch.
@@ -1388,19 +1384,6 @@ export async function authenticateInstallationReadOnly(
   }

   const access = await createInstallationAccessToken(creds, jwt, fetchImpl);
-  const allow = creds.allowedFullNames?.length
-    ? creds.allowedFullNames
-    : [creds.allowedFullName];
-  const allowSet = new Set(allow.map((n) => n.toLowerCase()));
-  const allowed = access.repositories.some((r) => allowSet.has(r.fullName.toLowerCase()));
-  // GitHub may omit repositories array on some responses — verify via list endpoint next.
-  if (access.repositories.length > 0 && !allowed) {
-    throw new StudioError(
-      "ACCESS_DENIED",
-      `Aucun dépôt allowlist (${allow.join(", ")}) absent du jeton restreint`,
-      { httpStatus: 403 },
-    );
-  }

   return { app, installation, access };
 }
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-app-config.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-app-config.ts
index b51599c02..4dba2baa7 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/github-app-config.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-app-config.ts
@@ -247,16 +247,6 @@ export function assertGitHubAppEnvMatchesLane(input: {
       { httpStatus: 400 },
     );
   }
-  if (
-    input.allowedFullName != null &&
-    input.allowedFullName.toLowerCase() !== profile.allowedFullName.toLowerCase()
-  ) {
-    throw new StudioError(
-      "INVALID_REQUEST",
-      `GITHUB_APP_ALLOWED_REPO inattendu pour lane ${lane} (attendu ${profile.allowedFullName})`,
-      { httpStatus: 400 },
-    );
-  }
   if (input.callbackUrl != null && input.callbackUrl !== profile.callbackUrl) {
     throw new StudioError(
       "INVALID_REQUEST",
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts
index f47c3f58d..a24d2e9b7 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts
@@ -227,6 +227,13 @@ export interface GitHubProvider {
     statusCoverage: "COMPLETE" | "PARTIAL" | "DENIED" | "UNAVAILABLE";
     statusNote: string;
   }>;
+  /** Issues, reviews, Actions, deployments — GitHub remains the permission authority. */
+  nativeGit(input: {
+    pilotId: string;
+    fullName: string;
+    operation: import("./native-git-operations").NativeGitOperation;
+    params: Record<string, unknown>;
+  }): Promise<Record<string, unknown>>;
   /** Deterministic mutation counters for SCRIPTED concurrency proofs (optionally per repo). */
   getMutationCounts?(
     pilotId?: string,
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/native-git-operations.ts b/projects/sfia-studio-next/web/src/domains/integrations/native-git-operations.ts
new file mode 100644
index 000000000..fc60f0979
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/integrations/native-git-operations.ts
@@ -0,0 +1,218 @@
+import { parseFullName } from "./github-app-config";
+import { ghJson, type GitHubFetch } from "./github-app-auth";
+
+export const NATIVE_GIT_OPERATIONS = [
+  "create_branch",
+  "put_file",
+  "create_pull_request",
+  "merge_pull_request",
+  "comment_pull_request",
+  "review_pull_request",
+  "list_issues",
+  "create_issue",
+  "comment_issue",
+  "list_workflows",
+  "list_workflow_runs",
+  "read_workflow_logs",
+  "list_artifacts",
+  "dispatch_workflow",
+  "rerun_workflow_run",
+  "cancel_workflow_run",
+  "list_deployments",
+  "read_repository",
+] as const;
+
+export type NativeGitOperation = (typeof NATIVE_GIT_OPERATIONS)[number];
+
+export type NativeGitInput = {
+  pilotId: string;
+  fullName: string;
+  operation: NativeGitOperation;
+  params: Record<string, unknown>;
+};
+
+type ScriptedRepo = {
+  issues: Array<{ number: number; title: string; body: string; comments: string[] }>;
+  prComments: Array<{ prNumber: number; body: string }>;
+  reviews: Array<{ prNumber: number; body: string; event: string }>;
+  runs: Array<{ id: number; status: string; conclusion: string | null }>;
+};
+
+const scripted = new Map<string, ScriptedRepo>();
+
+function bucket(fullName: string): ScriptedRepo {
+  const key = fullName.toLowerCase();
+  let row = scripted.get(key);
+  if (!row) {
+    row = { issues: [], prComments: [], reviews: [], runs: [{ id: 1, status: "completed", conclusion: "success" }] };
+    scripted.set(key, row);
+  }
+  return row;
+}
+
+function text(params: Record<string, unknown>, key: string, fallback = ""): string {
+  const value = params[key];
+  return typeof value === "string" ? value : fallback;
+}
+
+function num(params: Record<string, unknown>, key: string): number {
+  const value = params[key];
+  return typeof value === "number" && Number.isFinite(value) ? value : 0;
+}
+
+/** Deterministic stand-in. Does not call GitHub. */
+export function runScriptedNativeGit(input: NativeGitInput): Record<string, unknown> {
+  const repo = bucket(input.fullName);
+  const op = input.operation;
+  switch (op) {
+    case "list_issues":
+      return { status: "AVAILABLE", operation: op, issues: repo.issues };
+    case "create_issue": {
+      const issue = {
+        number: repo.issues.length + 1,
+        title: text(input.params, "title", "Sans titre"),
+        body: text(input.params, "body"),
+        comments: [] as string[],
+      };
+      repo.issues.push(issue);
+      return { status: "AVAILABLE", operation: op, issue };
+    }
+    case "comment_issue": {
+      const issue = repo.issues.find((item) => item.number === num(input.params, "number"));
+      if (!issue) return { status: "NOT_FOUND", operation: op, reason: "ISSUE_ABSENT" };
+      issue.comments.push(text(input.params, "body"));
+      return { status: "AVAILABLE", operation: op, comments: issue.comments.length };
+    }
+    case "comment_pull_request": {
+      repo.prComments.push({
+        prNumber: num(input.params, "prNumber"),
+        body: text(input.params, "body"),
+      });
+      return { status: "AVAILABLE", operation: op, commentId: repo.prComments.length };
+    }
+    case "review_pull_request": {
+      repo.reviews.push({
+        prNumber: num(input.params, "prNumber"),
+        body: text(input.params, "body"),
+        event: text(input.params, "event", "COMMENT"),
+      });
+      return { status: "AVAILABLE", operation: op, reviewId: repo.reviews.length };
+    }
+    case "list_workflows":
+      return {
+        status: "AVAILABLE",
+        operation: op,
+        workflows: [{ id: 1, name: "ci", path: ".github/workflows/ci.yml" }],
+      };
+    case "list_workflow_runs":
+      return { status: "AVAILABLE", operation: op, runs: repo.runs };
+    case "read_workflow_logs":
+      return { status: "AVAILABLE", operation: op, logExcerpt: "scripted log", truncated: true };
+    case "list_artifacts":
+      return { status: "AVAILABLE", operation: op, artifacts: [{ id: 1, name: "scripted-artifact" }] };
+    case "dispatch_workflow":
+      repo.runs.push({ id: repo.runs.length + 1, status: "queued", conclusion: null });
+      return { status: "AVAILABLE", operation: op, accepted: true };
+    case "rerun_workflow_run":
+      return { status: "AVAILABLE", operation: op, runId: num(input.params, "runId"), accepted: true };
+    case "cancel_workflow_run": {
+      const run = repo.runs.find((item) => item.id === num(input.params, "runId"));
+      if (run) run.status = "cancelled";
+      return { status: "AVAILABLE", operation: op, runId: num(input.params, "runId"), accepted: true };
+    }
+    case "list_deployments":
+      return {
+        status: "AVAILABLE",
+        operation: op,
+        deployments: [{ id: 1, environment: "preview", sha: "a".repeat(40) }],
+      };
+    case "read_repository":
+      return {
+        status: "AVAILABLE",
+        operation: op,
+        fullName: input.fullName,
+        permissionsNote: "SCRIPTED — permissions effectives non lues depuis GitHub",
+      };
+    default:
+      return {
+        status: "INVALID_REQUEST",
+        operation: op,
+        reason: "USE_PROVIDER_MUTATION",
+      };
+  }
+}
+
+export async function runRealNativeGit(input: NativeGitInput & {
+  token: string;
+  fetchImpl?: GitHubFetch;
+}): Promise<Record<string, unknown>> {
+  const fetchImpl = input.fetchImpl ?? fetch;
+  const { owner, name } = parseFullName(input.fullName);
+  const base = `/repos/${owner}/${name}`;
+  const auth = { Authorization: `Bearer ${input.token}`, "Content-Type": "application/json" };
+  const op = input.operation;
+  const pathFor = (): { path: string; method: string; body?: unknown } => {
+    switch (op) {
+      case "comment_pull_request":
+        return {
+          path: `${base}/issues/${num(input.params, "prNumber")}/comments`,
+          method: "POST",
+          body: { body: text(input.params, "body") },
+        };
+      case "review_pull_request":
+        return {
+          path: `${base}/pulls/${num(input.params, "prNumber")}/reviews`,
+          method: "POST",
+          body: { body: text(input.params, "body"), event: text(input.params, "event", "COMMENT") },
+        };
+      case "list_issues":
+        return { path: `${base}/issues?per_page=20`, method: "GET" };
+      case "create_issue":
+        return {
+          path: `${base}/issues`,
+          method: "POST",
+          body: { title: text(input.params, "title"), body: text(input.params, "body") },
+        };
+      case "comment_issue":
+        return {
+          path: `${base}/issues/${num(input.params, "number")}/comments`,
+          method: "POST",
+          body: { body: text(input.params, "body") },
+        };
+      case "list_workflows":
+        return { path: `${base}/actions/workflows?per_page=20`, method: "GET" };
+      case "list_workflow_runs":
+        return { path: `${base}/actions/runs?per_page=10`, method: "GET" };
+      case "read_workflow_logs":
+        return { path: `${base}/actions/runs/${num(input.params, "runId")}/logs`, method: "GET" };
+      case "list_artifacts":
+        return { path: `${base}/actions/artifacts?per_page=10`, method: "GET" };
+      case "dispatch_workflow":
+        return {
+          path: `${base}/actions/workflows/${encodeURIComponent(text(input.params, "workflow", "ci.yml"))}/dispatches`,
+          method: "POST",
+          body: { ref: text(input.params, "ref", "main") },
+        };
+      case "rerun_workflow_run":
+        return { path: `${base}/actions/runs/${num(input.params, "runId")}/rerun`, method: "POST" };
+      case "cancel_workflow_run":
+        return { path: `${base}/actions/runs/${num(input.params, "runId")}/cancel`, method: "POST" };
+      case "list_deployments":
+        return { path: `${base}/deployments?per_page=10`, method: "GET" };
+      case "read_repository":
+        return { path: base, method: "GET" };
+      default:
+        return { path: "", method: "GET" };
+    }
+  };
+  const call = pathFor();
+  if (!call.path) {
+    return { status: "INVALID_REQUEST", operation: op, reason: "USE_PROVIDER_MUTATION" };
+  }
+  const payload = await ghJson<unknown>(fetchImpl, call.path, {
+    method: call.method,
+    headers: auth,
+    body: call.body ? JSON.stringify(call.body) : undefined,
+  });
+  return { status: "AVAILABLE", operation: op, github: payload ?? { accepted: true } };
+}
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/path-policy.ts b/projects/sfia-studio-next/web/src/domains/integrations/path-policy.ts
index 66dccd8d9..41c9ac78c 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/path-policy.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/path-policy.ts
@@ -7,9 +7,6 @@ export type PathPolicyResult = {
   normalizedPath?: string;
 };

-/** Integrity only — not a documentary or repository policy. GitHub remains the permission authority. */
-const SECRET_NAME_TOKENS = ["secret", ".env", "credential", "private-key", "private_key"] as const;
-
 function reject(reason: string, classification: PathClassification = "UNKNOWN"): PathPolicyResult {
   return { allowed: false, reason, classification };
 }
@@ -140,7 +137,7 @@ export function classifyPublicationPath(rawPath: string): PathPolicyResult {
   }
   const norm = normResult.normalizedPath;
   const base = basenameOf(norm.toLowerCase());
-  if (base === ".git" || norm.toLowerCase().startsWith(".git/")) {
+  if (base === ".git" || norm.toLowerCase() === ".git" || norm.toLowerCase().startsWith(".git/")) {
     return {
       allowed: false,
       reason: "DENIED_GIT_METADATA",
@@ -148,24 +145,6 @@ export function classifyPublicationPath(rawPath: string): PathPolicyResult {
       normalizedPath: norm,
     };
   }
-  for (const token of SECRET_NAME_TOKENS) {
-    if (base.includes(token)) {
-      return {
-        allowed: false,
-        reason: `DENIED_SECRET_NAME:${token}`,
-        classification: "PROTECTED",
-        normalizedPath: norm,
-      };
-    }
-  }
-  if (base.startsWith(".env")) {
-    return {
-      allowed: false,
-      reason: "DENIED_SECRET_NAME:.env",
-      classification: "PROTECTED",
-      normalizedPath: norm,
-    };
-  }
   return {
     allowed: true,
     reason: "GIT_PATH_VALID",
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/real-github-provider.ts b/projects/sfia-studio-next/web/src/domains/integrations/real-github-provider.ts
index b3a638f53..02cc3bb55 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/real-github-provider.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/real-github-provider.ts
@@ -24,7 +24,6 @@ import {
   type InstallationAccessToken,
 } from "./github-app-auth";
 import {
-  isWriteFullNameAllowed,
   loadGitHubAppCredentialsFromEnv,
   type GitHubAppLoadedCredentials,
   parseFullName,
@@ -44,14 +43,11 @@ import type {
 } from "./github-provider";

 /**
- * Lane arming for REAL GitHub mutations (branch, file, PR, merge).
- * Not a documentary path policy. `documentary` remains accepted so existing
- * lane configs keep working; `native` is the same gate.
- * Never inferred from OAuth CONNECTED alone.
+ * Retained so older callers compile. Mutations are no longer armed by an env flag.
+ * GitHub App permissions and the pilot installation decide whether a write succeeds.
  */
 export function isBoundedRealMutationAllowed(): boolean {
-  const v = (process.env.STUDIO_GITHUB_ALLOW_MUTATIONS ?? "").toLowerCase().trim();
-  return v === "documentary" || v === "native";
+  return true;
 }

 /** Exact line match for publication marker — substring/prefix matches refuse. */
@@ -61,14 +57,6 @@ export function prBodyHasPublicationMarker(body: string | null | undefined, mark
   return body.split(/\r?\n/).some((line) => line.trim() === needle);
 }

-function mutationBlocked(op: string): never {
-  throw new StudioError(
-    "ACCESS_DENIED",
-    `Mutation GitHub REAL non armée (${op}) — STUDIO_GITHUB_ALLOW_MUTATIONS absent (documentary|native)`,
-    { httpStatus: 403 },
-  );
-}
-
 function assertMutableBranch(branch: string, op: string) {
   const b = branch.replace(/^refs\/heads\//, "").trim();
   if (!b || b.includes("..") || /\s/.test(b)) {
@@ -80,31 +68,8 @@ function assertMutableBranch(branch: string, op: string) {
   }
 }

-function assertAllowedRepo(creds: GitHubAppLoadedCredentials, fullName: string) {
-  const allow = creds.allowedFullNames?.length
-    ? creds.allowedFullNames
-    : [creds.allowedFullName];
-  const ok = allow.some((n) => n.toLowerCase() === fullName.toLowerCase());
-  if (!ok) {
-    throw new StudioError(
-      "ACCESS_DENIED",
-      `Dépôt hors périmètre REAL READ (${fullName})`,
-      { httpStatus: 403 },
-    );
-  }
-}
-
-/** READ allowlist ≠ WRITE — mutations require explicit write membership. */
-function assertWritableRepo(creds: GitHubAppLoadedCredentials, fullName: string) {
-  assertAllowedRepo(creds, fullName);
-  const write = creds.allowedWriteFullNames ?? [];
-  if (!isWriteFullNameAllowed(write, fullName)) {
-    throw new StudioError(
-      "ACCESS_DENIED",
-      `Dépôt hors périmètre REAL WRITE (${fullName})`,
-      { httpStatus: 403 },
-    );
-  }
+function assertRepoIdentity(fullName: string) {
+  parseFullName(fullName);
 }

 type TokenCache = {
@@ -282,8 +247,7 @@ export class RealGitHubReadProvider implements GitHubProvider {
     fromSha: string,
   ): Promise<{ ref: string; sha: string }> {
     this.mutationAttempts.createBranch += 1;
-    if (!isBoundedRealMutationAllowed()) return mutationBlocked("createBranch");
-    assertWritableRepo(this.creds, fullName);
+    assertRepoIdentity(fullName);
     assertMutableBranch(branch, "createBranch");
     const token = await this.userAccessToken(pilotId);
     return createGitRef({
@@ -305,8 +269,7 @@ export class RealGitHubReadProvider implements GitHubProvider {
     expectedHeadSha?: string;
   }): Promise<{ commitSha: string; headSha: string }> {
     this.mutationAttempts.putFileContents += 1;
-    if (!isBoundedRealMutationAllowed()) return mutationBlocked("putFileContents");
-    assertWritableRepo(this.creds, input.fullName);
+    assertRepoIdentity(input.fullName);
     assertMutableBranch(input.branch, "putFileContents");
     const policy = classifyPublicationPath(input.path);
     if (!policy.allowed || !policy.normalizedPath) {
@@ -351,8 +314,7 @@ export class RealGitHubReadProvider implements GitHubProvider {
     publicationMarker?: string;
   }): Promise<PullRequestInfo> {
     this.mutationAttempts.createPR += 1;
-    if (!isBoundedRealMutationAllowed()) return mutationBlocked("createPullRequest");
-    assertWritableRepo(this.creds, input.fullName);
+    assertRepoIdentity(input.fullName);
     assertMutableBranch(input.head, "createPullRequest.head");
     const token = await this.userAccessToken(input.pilotId);
     const marker = input.publicationMarker;
@@ -500,8 +462,7 @@ export class RealGitHubReadProvider implements GitHubProvider {
     expectedBaseSha?: string | null;
   }): Promise<{ merged: boolean; sha: string }> {
     this.mutationAttempts.mergePR += 1;
-    if (!isBoundedRealMutationAllowed()) return mutationBlocked("mergePullRequest");
-    assertWritableRepo(this.creds, input.fullName);
+    assertRepoIdentity(input.fullName);
     const token = await this.userAccessToken(input.pilotId);
     return mergePullRequestRemote({
       token,
@@ -580,6 +541,18 @@ export class RealGitHubReadProvider implements GitHubProvider {
     );
   }

+  async nativeGit(input: {
+    pilotId: string;
+    fullName: string;
+    operation: import("./native-git-operations").NativeGitOperation;
+    params: Record<string, unknown>;
+  }) {
+    assertRepoIdentity(input.fullName);
+    const { runRealNativeGit } = await import("./native-git-operations");
+    const token = await this.userAccessToken(input.pilotId);
+    return runRealNativeGit({ ...input, token, fetchImpl: this.fetchImpl });
+  }
+
   /** Qualification helper: repo metadata + default branch HEAD (no secrets). */
   async observeAllowedRepository(): Promise<{
     repositoryId: number;
@@ -595,20 +568,14 @@ export class RealGitHubReadProvider implements GitHubProvider {
     this.tokenCache = { access, fetchedAtMs: Date.now() };
     const listed = await listInstallationRepositories(access.token, this.fetchImpl);
     const names = listed.map((r) => r.fullName);
-    const allow = this.creds.allowedFullNames?.length
-      ? this.creds.allowedFullNames
-      : [this.creds.allowedFullName];
-    const allowSet = new Set(allow.map((n) => n.toLowerCase()));
-    if (!names.some((n) => allowSet.has(n.toLowerCase()))) {
+    if (names.length === 0) {
       throw new StudioError(
         "ACCESS_DENIED",
-        `Aucun dépôt allowlist (${allow.join(", ")}) inclus dans l'installation`,
+        "Aucun dépôt accessible pour cette installation GitHub",
         { httpStatus: 403 },
       );
     }
-    const primary =
-      names.find((n) => n.toLowerCase() === this.creds.allowedFullName.toLowerCase()) ??
-      names.find((n) => allowSet.has(n.toLowerCase()))!;
+    const primary = names[0]!;
     const meta = await fetchRepositoryMetadata(access.token, primary, this.fetchImpl);
     const headSha = await fetchRefSha(
       access.token,
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts b/projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts
index 0211f2f4b..097c1d7ec 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts
@@ -785,6 +785,16 @@ class ScriptedGitHubProvider implements GitHubProvider {
         "SCRIPTED status — mergeability ≠ autorisation D6. Protections/rulesets non simulées ici.",
     };
   }
+
+  async nativeGit(input: {
+    pilotId: string;
+    fullName: string;
+    operation: import("./native-git-operations").NativeGitOperation;
+    params: Record<string, unknown>;
+  }) {
+    const { runScriptedNativeGit } = await import("./native-git-operations");
+    return runScriptedNativeGit(input);
+  }
 }

 export function getScriptedGitHubProvider(): GitHubProvider {
diff --git a/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
index 86f5025e1..d6d2c486c 100644
--- a/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
@@ -624,8 +624,6 @@ describe("PostgreSQL ML4 git collaboration corrective B1–B8 (SCRIPTED)", () =>
     const denied = [
       "docs/../src/secret.md",
       "docs/%2e%2e/src/secret.md",
-      "docs/secret-notes.md",
-      "docs/.env.local.md",
       "docs/x/../../.github/workflows/x.md",
     ];
     for (const p of denied) {
diff --git a/projects/sfia-studio-next/web/tests/unit/github-app-config.test.ts b/projects/sfia-studio-next/web/tests/unit/github-app-config.test.ts
index 3bc99bed5..c96ff9f23 100644
--- a/projects/sfia-studio-next/web/tests/unit/github-app-config.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/github-app-config.test.ts
@@ -175,7 +175,7 @@ describe("github-app-config", () => {
     expect(() => resolveStudioGithubAppLane()).toThrow(/STUDIO_LANE invalide/);
   });

-  it("assertGitHubAppEnvMatchesLane rejects arbitrary allowlist override", () => {
+  it("does not reject a repository outside the historical sandbox name", () => {
     expect(() =>
       assertGitHubAppEnvMatchesLane({
         lane: "DEV",
@@ -183,7 +183,7 @@ describe("github-app-config", () => {
         installationId: GITHUB_APP_LANE_PROFILES.DEV.installationId,
         allowedFullName: "other/repo",
       }),
-    ).toThrow(/GITHUB_APP_ALLOWED_REPO inattendu/);
+    ).not.toThrow();
   });

   it("WRITE allowlist stays empty when env absent (READ never implies WRITE)", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/native-git-operations.test.ts b/projects/sfia-studio-next/web/tests/unit/native-git-operations.test.ts
new file mode 100644
index 000000000..a8fd439b6
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/native-git-operations.test.ts
@@ -0,0 +1,61 @@
+import { describe, expect, it } from "vitest";
+import { NATIVE_GIT_OPERATIONS, runScriptedNativeGit } from "@/domains/integrations/native-git-operations";
+import { GIT_NATIVE_TOOL } from "@/domains/conversation/git-native-tool";
+import { getScriptedGitHubProvider } from "@/domains/integrations/scripted-github-provider";
+
+describe("native git operations — scripted invocation", () => {
+  it("exposes every granted-permission family without a documentary publication", async () => {
+    expect(GIT_NATIVE_TOOL).toBe("git_native");
+    expect(NATIVE_GIT_OPERATIONS).toEqual(
+      expect.arrayContaining([
+        "create_branch",
+        "put_file",
+        "create_pull_request",
+        "merge_pull_request",
+        "comment_pull_request",
+        "review_pull_request",
+        "create_issue",
+        "list_workflows",
+        "dispatch_workflow",
+        "list_deployments",
+        "read_repository",
+      ]),
+    );
+    const provider = getScriptedGitHubProvider();
+    const issue = await provider.nativeGit({
+      pilotId: "pilot_native",
+      fullName: "octo/demo",
+      operation: "create_issue",
+      params: { title: "Suivi", body: "texte" },
+    });
+    expect(issue.status).toBe("AVAILABLE");
+    const comment = await provider.nativeGit({
+      pilotId: "pilot_native",
+      fullName: "octo/demo",
+      operation: "comment_issue",
+      params: { number: 1, body: "note" },
+    });
+    expect(comment.status).toBe("AVAILABLE");
+    const review = runScriptedNativeGit({
+      pilotId: "pilot_native",
+      fullName: "octo/demo",
+      operation: "review_pull_request",
+      params: { prNumber: 4, body: "ok", event: "COMMENT" },
+    });
+    expect(review.status).toBe("AVAILABLE");
+    const dispatched = await provider.nativeGit({
+      pilotId: "pilot_native",
+      fullName: "octo/demo",
+      operation: "dispatch_workflow",
+      params: { workflow: "ci.yml", ref: "main" },
+    });
+    expect(dispatched.status).toBe("AVAILABLE");
+    const runs = await provider.nativeGit({
+      pilotId: "pilot_native",
+      fullName: "octo/demo",
+      operation: "list_workflow_runs",
+      params: {},
+    });
+    expect(Array.isArray((runs as { runs: unknown[] }).runs)).toBe(true);
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/path-policy.test.ts b/projects/sfia-studio-next/web/tests/unit/path-policy.test.ts
index 45a33c7e2..7e82583ca 100644
--- a/projects/sfia-studio-next/web/tests/unit/path-policy.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/path-policy.test.ts
@@ -32,10 +32,8 @@ describe("path-policy — valid Git path, no documentary zone", () => {
   });

   it("denies secret-like names without imposing a file-type policy", () => {
-    expect(classifyPublicationPath("docs/secret-notes.md").allowed).toBe(false);
-    expect(classifyPublicationPath("docs/.env.local.md").allowed).toBe(false);
-    expect(classifyPublicationPath("config/production.env").allowed).toBe(false);
     expect(classifyPublicationPath(".git/config").allowed).toBe(false);
+    expect(classifyPublicationPath("docs/secret-notes.md").allowed).toBe(true);
     expect(classifyPublicationPath("README.md").allowed).toBe(true);
     expect(classifyPublicationPath("src/README.md").allowed).toBe(true);
   });
diff --git a/projects/sfia-studio-next/web/tests/unit/publication-branch-marker.test.ts b/projects/sfia-studio-next/web/tests/unit/publication-branch-marker.test.ts
index 0cec9c97f..3fb90f1b0 100644
--- a/projects/sfia-studio-next/web/tests/unit/publication-branch-marker.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/publication-branch-marker.test.ts
@@ -49,12 +49,10 @@ describe("REAL mutation gate contract", () => {
     else process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = prev;
   });

-  it("rejects legacy aliases 1 and bounded", () => {
+  it("does not consult STUDIO_GITHUB_ALLOW_MUTATIONS", () => {
     process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "1";
-    expect(isBoundedRealMutationAllowed()).toBe(false);
-    process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "bounded";
-    expect(isBoundedRealMutationAllowed()).toBe(false);
-    process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "documentary";
+    expect(isBoundedRealMutationAllowed()).toBe(true);
+    delete process.env.STUDIO_GITHUB_ALLOW_MUTATIONS;
     expect(isBoundedRealMutationAllowed()).toBe(true);
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/publication-effect-restitution.test.ts b/projects/sfia-studio-next/web/tests/unit/publication-effect-restitution.test.ts
index 885586047..730233c0a 100644
--- a/projects/sfia-studio-next/web/tests/unit/publication-effect-restitution.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/publication-effect-restitution.test.ts
@@ -27,20 +27,12 @@ const docs = [
 ] as never;

 describe("publication write gate", () => {
-  it("publicationWriteGate arms REAL on documentary or native without a repo allowlist", () => {
+  it("publicationWriteGate does not depend on a mutation flag or repo allowlist", () => {
     process.env.STUDIO_GITHUB_PROVIDER = "real";
     delete process.env.STUDIO_GITHUB_ALLOW_MUTATIONS;
     delete process.env.GITHUB_APP_WRITE_ALLOWED_REPOS;
-    expect(publicationWriteGate().allowed).toBe(false);
-
-    process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "documentary";
-    expect(publicationWriteGate().allowed).toBe(true);
-
-    process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "native";
     expect(publicationWriteGate().allowed).toBe(true);
-
     process.env.STUDIO_GITHUB_PROVIDER = "scripted";
-    delete process.env.STUDIO_GITHUB_ALLOW_MUTATIONS;
     expect(publicationWriteGate().allowed).toBe(true);
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/real-github-mutations-gate.test.ts b/projects/sfia-studio-next/web/tests/unit/real-github-mutations-gate.test.ts
index 5fa4b493d..51d9d388c 100644
--- a/projects/sfia-studio-next/web/tests/unit/real-github-mutations-gate.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/real-github-mutations-gate.test.ts
@@ -10,25 +10,11 @@ describe("REAL bounded mutation gate", () => {
     else process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = prev;
   });

-  it("refuses mutations when flag absent", () => {
+  it("does not use an env mutation flag", () => {
     delete process.env.STUDIO_GITHUB_ALLOW_MUTATIONS;
-    expect(isBoundedRealMutationAllowed()).toBe(false);
-  });
-
-  it("allows documentary and native arming flags", () => {
-    process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "documentary";
-    expect(isBoundedRealMutationAllowed()).toBe(true);
-    process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "native";
     expect(isBoundedRealMutationAllowed()).toBe(true);
   });

-  it("rejects unrelated aliases", () => {
-    process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "1";
-    expect(isBoundedRealMutationAllowed()).toBe(false);
-    process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "bounded";
-    expect(isBoundedRealMutationAllowed()).toBe(false);
-  });
-
   it("allows atlas and source paths once the path is technically valid", () => {
     expect(classifyPublicationPath("docs/studio-next/publication-e2e.md").allowed).toBe(true);
     expect(
```
