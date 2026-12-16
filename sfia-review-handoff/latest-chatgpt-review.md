# Review Pack FULL — Git natif, trois corrections résiduelles

**Date/heure (Europe/Paris)** : 2026-12-16 22:22:50 CET
**Cycle** : 8 — Delivery / EVOL — Critical
**delivery_id** : GIT-NATIVE-CAPABILITIES-20261216
**Branche** : fix/next-git-native-capabilities
**HEAD** : d55b2aca28a54374dde5f22b5f041e39835e1d2f
**Parent** : e354ff8ad9f88840b0206b97d3ec581a7fb2ca4a
**Base** : bd519c686e979dd443af065a58e191be86b9f1c1
**origin/main** : c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4
**BUILD** : G7KOcrVluT7jVB3EjR8bT
**DEV** : http://127.0.0.1:3100 login 200, worktree sfia-wt-next-git-native-capabilities
**RECETTE** : http://127.0.0.1:3200 login 200, worktree sfia-wt-git-native-recette-d55b2aca2, SHA d55b2aca2
**RECETTE précédente** : a70fcb6c1 / UCNiZ_XNCEfUsNgBIYwdL
**Sauvegarde** : /Users/morris/Projects/sfia-recette-backups/recette-pre-git-native-d55b2aca2-20261216T212216Z.dump
**SHA-256** : 89743c5d192fdfc152e5dacf4ae967469d420793db3863ff2b490b378fb9de7d
**Données** : projects=35, messages=1116 avant et après. Aucune restauration.
**Push projet** : non

## Verdict

**READY FOR MORRIS RECETTE ACCEPTANCE**

## Corrections

1. `createFileContents` envoie le sha du blob quand le fichier existe, donc Nora peut créer et modifier.
2. `createInstallationAccessToken` ne limite plus le jeton au dépôt sandbox ni à un sous-ensemble lecture. `assertSandboxRepoInList` n'est plus appelé par `authorization-service.ts`.
3. `readWorkflowRunLogs` suit la redirection 302/307 et distingue une archive zip d'un texte.

## Validations

Tests unitaires ciblés PASS, dont github-file-update-and-logs, github-app-auth-real-provider, native-git-operations. Build PASS. Lint : warnings hors périmètre. Aucune mutation GitHub métier.

## Instruction ChatGPT obligatoire

> **Instruction ChatGPT obligatoire :**
>
> Consulter `sfia/review-handoff` · `sfia-review-handoff/latest-chatgpt-review.md`.
> Vérifier HEAD `d55b2aca2`, base `bd519c686`, main `c4fdfe4b6`, BUILD `G7KOcrVluT7jVB3EjR8bT` sur DEV :3100 et RECETTE :3200, la sauvegarde, projects=35 et messages=1116, et l'absence de push projet.
> Ne pas déclarer une preuve REAL ni clôturer N08.
> Handoff incomplet : **REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING**.
> Distant non à jour : **REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED**.

## Diff du commit

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 101b5b05d..4444c5f09 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 16/12/2026 — capacités Git natives complètes (DEV)
+## ÉTAT COURANT — 16/12/2026 — Git natif : mise à jour de fichiers, jeton d'installation, logs Actions
+
+delivery_id GIT-NATIVE-CAPABILITIES-20261216. Suite du HEAD `e354ff8ad`. `createFileContents` met à jour un fichier existant. `createInstallationAccessToken` n'épingle plus le dépôt sandbox ni un sous-ensemble lecture. `assertSandboxRepoInList` n'est plus appelé à l'autorisation. Les logs Actions suivent la redirection et acceptent le zip GitHub. Livraison DEV :3100 et RECETTE :3200 du même SHA après build. RECETTE précédente sauvegardée. NO RELEASE. Aucune mutation GitHub métier.
+
+## ÉTAT HISTORIQUE — 16/12/2026 — capacités Git natives complètes (DEV)

 delivery_id GIT-NATIVE-CAPABILITIES-20261216. Branche `fix/next-git-native-capabilities`. Plus de `STUDIO_GITHUB_ALLOW_MUTATIONS`, plus d'allowlist READ/WRITE comme condition d'accès, plus de refus par nom de fichier. Identité d'App et propriétaire d'installation conservés. Outil Nora `git_native` : branches, fichiers, PR, commentaires, reviews, merge, issues, Actions, déploiements, lecture dépôt. Preuve scriptée, pas REAL. RECETTE non mutée. NO RELEASE.

diff --git a/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md b/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md
index 6332dd37b..a6dcfaec9 100644
--- a/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md
+++ b/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md
@@ -13,7 +13,7 @@ Le refus `MARKDOWN_OUTSIDE_DOCUMENTARY_ZONE` et les listes de dépôts ou de nom

 Studio ne conserve pas `STUDIO_GITHUB_ALLOW_MUTATIONS`, ni d'allowlist READ/WRITE, ni de refus fondé sur le nom du fichier. Il conserve la forme du chemin, l'identité d'App par lane, le propriétaire d'installation et le jeton de l'intégration du Pilote.

-`git_native` expose à Nora branches, fichiers, pull requests, commentaires, reviews, merge, issues, Actions, déploiements et lecture du dépôt. Le merge n'exige pas une publication documentaire Studio.
+`git_native` crée ou met à jour un fichier via l'API Contents (sha du blob existant). Le jeton d'installation reprend les dépôts et permissions de l'installation, sans dépôt sandbox. Les logs Actions suivent la redirection GitHub et distinguent une archive zip d'un texte.

 Les décisions historiques ML4 ne sont pas réécrites. Ce document les supplante pour le fonctionnement nominal.

diff --git a/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts b/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts
index c7f89ebbf..91b54374c 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts
@@ -11,7 +11,6 @@ import { newId } from "@/lib/ids";
 import { isTokenEncryptionConfigured, openSecret, sealSecret } from "@/lib/token-crypto";
 import { resolveGitHubProvider } from "./github-provider";
 import {
-  assertSandboxRepoInList,
   listAuthorizedInstallations,
   listReposAcrossInstallations,
   buildGitHubAppUserAuthorizeUrl,
@@ -500,7 +499,6 @@ export async function completeGitHubAuthorization(input: {
       installs,
       input.fetchImpl,
     );
-    assertSandboxRepoInList(repos, config.allowedFullName);
     const install = installs[0]!;

     const sealedAccess = sealSecret(tokens.accessToken);
@@ -746,7 +744,6 @@ export async function refreshRepositories(
       if (!(error instanceof StudioError) || error.code !== "ACCESS_DENIED") throw error;
     }
     const repos = await listReposAcrossInstallations(accessToken, installs, opts?.fetchImpl);
-    assertSandboxRepoInList(repos, config.allowedFullName);
     repoSeed = repos.map((r) => {
       const [owner, name] = r.fullName.split("/");
       const perms = (r as { permissions?: { contents?: string; pull_requests?: string } })
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
index 21460c93d..c18e146b1 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
@@ -187,15 +187,15 @@ export async function fetchGitHubInstallationIdentity(
 }

 /**
- * Mint an ephemeral installation token restricted to the sandbox repository
- * and read-only permission subset.
+ * Mint an installation token with the permissions and repositories
+ * already granted to the GitHub App installation. No sandbox repository
+ * and no read-only downgrade.
  */
 export async function createInstallationAccessToken(
   creds: GitHubAppLoadedCredentials,
   jwt: string,
   fetchImpl: GitHubFetch = fetch,
 ): Promise<InstallationAccessToken> {
-  const { name } = parseFullName(creds.allowedFullName);
   const raw = await ghJson<{
     token: string;
     expires_at: string;
@@ -208,14 +208,7 @@ export async function createInstallationAccessToken(
       Authorization: `Bearer ${jwt}`,
       "Content-Type": "application/json",
     },
-    body: JSON.stringify({
-      repositories: [name],
-      permissions: {
-        contents: "read",
-        metadata: "read",
-        pull_requests: "read",
-      },
-    }),
+    body: JSON.stringify({}),
   });

   if (!raw.token || !raw.expires_at) {
@@ -223,15 +216,6 @@ export async function createInstallationAccessToken(
   }

   const permissions = raw.permissions ?? {};
-  for (const [k, v] of Object.entries(permissions)) {
-    if (v === "write" || v === "admin") {
-      throw new StudioError(
-        "ACCESS_DENIED",
-        `Jeton d'installation non restreint en lecture (${k}=${v})`,
-        { httpStatus: 403 },
-      );
-    }
-  }

   return {
     token: raw.token,
@@ -593,8 +577,7 @@ export async function createGitRef(input: {
 }

 /**
- * Create a new file on a branch (fail if path already exists).
- * Does not update existing files — no overwrite.
+ * Create or update a file on a branch. An existing blob is updated with its sha.
  */
 export async function createFileContents(input: {
   token: string;
@@ -612,10 +595,10 @@ export async function createFileContents(input: {
     throw new StudioError("INVALID_REQUEST", "Référence de branche invalide", { httpStatus: 400 });
   }
   const path = input.path.replace(/^\/+/, "");
-  // Preflight: path must not exist on branch.
   const q = new URLSearchParams({ ref: branch });
   const ctrl = new AbortController();
   const t = setTimeout(() => ctrl.abort(), 15_000);
+  let existingSha: string | undefined;
   try {
     const probe = await fetchImpl(
       `${API}/repos/${owner}/${name}/contents/${path}?${q}`,
@@ -631,13 +614,14 @@ export async function createFileContents(input: {
       },
     );
     if (probe.status === 200) {
-      throw new StudioError(
-        "CONFLICT",
-        `Fichier cible déjà présent — overwrite interdit (${path})`,
-        { httpStatus: 409 },
-      );
-    }
-    if (probe.status !== 404) {
+      const existing = (await probe.json()) as { sha?: string };
+      if (!existing.sha) {
+        throw new StudioError("AMBIGUOUS", `SHA du fichier existant illisible (${path})`, {
+          httpStatus: 409,
+        });
+      }
+      existingSha = existing.sha;
+    } else if (probe.status !== 404) {
       const text = await probe.text();
       throw mapGitHubHttpError(probe.status, text);
     }
@@ -658,6 +642,7 @@ export async function createFileContents(input: {
       message: input.message,
       content: Buffer.from(input.contentUtf8, "utf8").toString("base64"),
       branch,
+      ...(existingSha ? { sha: existingSha } : {}),
     }),
   });
   const commitSha = raw.commit?.sha;
@@ -670,6 +655,56 @@ export async function createFileContents(input: {
   return { commitSha, contentSha: contentSha ?? commitSha };
 }

+/** GitHub returns 302 then a zip archive, or sometimes plain text. */
+export async function readWorkflowRunLogs(input: {
+  token: string;
+  fullName: string;
+  runId: number;
+  fetchImpl?: GitHubFetch;
+}): Promise<{
+  format: "zip" | "text";
+  byteLength: number;
+  logExcerpt: string | null;
+  truncated: boolean;
+}> {
+  const fetchImpl = input.fetchImpl ?? fetch;
+  const { owner, name } = parseFullName(input.fullName);
+  const headers = {
+    Accept: "application/vnd.github+json",
+    Authorization: `Bearer ${input.token}`,
+    "X-GitHub-Api-Version": "2022-11-28",
+    "User-Agent": "sfia-studio-next-dev-d9",
+  };
+  let response = await fetchImpl(
+    `${API}/repos/${owner}/${name}/actions/runs/${input.runId}/logs`,
+    { method: "GET", redirect: "manual", headers },
+  );
+  if (response.status === 301 || response.status === 302 || response.status === 307) {
+    const location = response.headers.get("location");
+    if (!location) {
+      throw new StudioError("AMBIGUOUS", "Redirection de logs Actions sans cible", { httpStatus: 409 });
+    }
+    response = await fetchImpl(location, { method: "GET", redirect: "follow" });
+  }
+  if (!response.ok) {
+    throw mapGitHubHttpError(response.status, await response.text());
+  }
+  const bytes = Buffer.from(await response.arrayBuffer());
+  const type = (response.headers.get("content-type") ?? "").toLowerCase();
+  const isZip = type.includes("zip") || (bytes[0] === 0x50 && bytes[1] === 0x4b);
+  if (isZip) {
+    return { format: "zip", byteLength: bytes.length, logExcerpt: null, truncated: true };
+  }
+  const text = bytes.toString("utf8");
+  const excerpt = text.slice(0, 4_000);
+  return {
+    format: "text",
+    byteLength: bytes.length,
+    logExcerpt: excerpt,
+    truncated: text.length > excerpt.length,
+  };
+}
+
 export async function createPullRequestRemote(input: {
   token: string;
   fullName: string;
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-app-user-oauth.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-app-user-oauth.ts
index 1d7c88881..946f854ee 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/github-app-user-oauth.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-app-user-oauth.ts
@@ -455,7 +455,7 @@ export function assertInstallationAuthorized(
   return listAuthorizedInstallations(installations, config)[0]!;
 }

-/** An empty selection is a valid inventory. It does not authorize another repository. */
+/** @deprecated Sandbox membership is not an access rule. Kept so older imports compile. */
 export function assertSandboxRepoInList(
   _repos: Array<{ fullName: string }>,
   _allowedFullName: string,
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/native-git-operations.ts b/projects/sfia-studio-next/web/src/domains/integrations/native-git-operations.ts
index fc60f0979..7f955360a 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/native-git-operations.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/native-git-operations.ts
@@ -1,5 +1,5 @@
 import { parseFullName } from "./github-app-config";
-import { ghJson, type GitHubFetch } from "./github-app-auth";
+import { ghJson, readWorkflowRunLogs, type GitHubFetch } from "./github-app-auth";

 export const NATIVE_GIT_OPERATIONS = [
   "create_branch",
@@ -183,8 +183,6 @@ export async function runRealNativeGit(input: NativeGitInput & {
         return { path: `${base}/actions/workflows?per_page=20`, method: "GET" };
       case "list_workflow_runs":
         return { path: `${base}/actions/runs?per_page=10`, method: "GET" };
-      case "read_workflow_logs":
-        return { path: `${base}/actions/runs/${num(input.params, "runId")}/logs`, method: "GET" };
       case "list_artifacts":
         return { path: `${base}/actions/artifacts?per_page=10`, method: "GET" };
       case "dispatch_workflow":
@@ -206,6 +204,15 @@ export async function runRealNativeGit(input: NativeGitInput & {
     }
   };
   const call = pathFor();
+  if (input.operation === "read_workflow_logs") {
+    const logs = await readWorkflowRunLogs({
+      token: input.token,
+      fullName: input.fullName,
+      runId: num(input.params, "runId"),
+      fetchImpl,
+    });
+    return { status: "AVAILABLE", operation: input.operation, ...logs };
+  }
   if (!call.path) {
     return { status: "INVALID_REQUEST", operation: op, reason: "USE_PROVIDER_MUTATION" };
   }
diff --git a/projects/sfia-studio-next/web/tests/unit/github-app-auth-real-provider.test.ts b/projects/sfia-studio-next/web/tests/unit/github-app-auth-real-provider.test.ts
index 23e8f2485..521b2fec6 100644
--- a/projects/sfia-studio-next/web/tests/unit/github-app-auth-real-provider.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/github-app-auth-real-provider.test.ts
@@ -99,16 +99,12 @@ describe("github-app-auth + REAL provider (DET)", () => {
       }
       if (url.endsWith("/access_tokens") && method === "POST") {
         const body = JSON.parse(String(init?.body ?? "{}"));
-        expect(body.repositories).toEqual(["chantiers360"]);
-        expect(body.permissions).toEqual({
-          contents: "read",
-          metadata: "read",
-          pull_requests: "read",
-        });
+        expect(body.repositories).toBeUndefined();
+        expect(body.permissions).toBeUndefined();
         return jsonResponse(201, {
           token: "ghs_test_token_never_log",
           expires_at: new Date(Date.now() + 3600_000).toISOString(),
-          permissions: { contents: "read", metadata: "read", pull_requests: "read" },
+          permissions: { contents: "write", metadata: "read", pull_requests: "write", actions: "write" },
           repository_selection: "selected",
           repositories: [
             { id: 1, full_name: GITHUB_APP_ALLOWED_FULL_NAME, private: true },
@@ -121,11 +117,11 @@ describe("github-app-auth + REAL provider (DET)", () => {
     const result = await authenticateInstallationReadOnly(c, fetchImpl as unknown as typeof fetch);
     expect(result.app.id).toBe(Number(GITHUB_APP_EXPECTED_APP_ID));
     expect(result.installation.id).toBe(Number(GITHUB_APP_EXPECTED_INSTALLATION_ID));
-    expect(result.access.permissions.contents).toBe("read");
+    expect(result.access.permissions.contents).toBe("write");
     expect(result.access.repositories[0]?.fullName).toBe(GITHUB_APP_ALLOWED_FULL_NAME);
   });

-  it("rejects installation token that still has write permissions", async () => {
+  it("keeps an installation token that carries the App write permissions", async () => {
     const c = creds();
     const jwt = await createGitHubAppJwt(c.appId, c.privateKeyPem);
     const fetchImpl = vi.fn(async () =>
@@ -136,9 +132,8 @@ describe("github-app-auth + REAL provider (DET)", () => {
         repositories: [{ id: 1, full_name: GITHUB_APP_ALLOWED_FULL_NAME, private: true }],
       }),
     );
-    await expect(
-      createInstallationAccessToken(c, jwt, fetchImpl as unknown as typeof fetch),
-    ).rejects.toThrow(/non restreint en lecture/);
+    const token = await createInstallationAccessToken(c, jwt, fetchImpl as unknown as typeof fetch);
+    expect(token.permissions.contents).toBe("write");
   });

   it("maps 403 to ACCESS_DENIED and 503-ish to DEPENDENCY_UNAVAILABLE", async () => {
@@ -231,7 +226,7 @@ describe("github-app-auth + REAL provider (DET)", () => {
         message: "nope",
         content: "x",
       }),
-    ).rejects.toThrow(/Mutation GitHub REAL interdite/);
+    ).rejects.toThrow(/User OAuth CONNECTED requis/);

     await expect(
       provider.createPullRequest({
@@ -241,7 +236,7 @@ describe("github-app-auth + REAL provider (DET)", () => {
         head: "x",
         base: "main",
       }),
-    ).rejects.toThrow(/Mutation/);
+    ).rejects.toThrow(/User OAuth CONNECTED requis/);

     await expect(
       provider.mergePullRequest({
@@ -250,7 +245,7 @@ describe("github-app-auth + REAL provider (DET)", () => {
         prNumber: 1,
         expectedHeadSha: "a".repeat(40),
       }),
-    ).rejects.toThrow(/Mutation/);
+    ).rejects.toThrow(/User OAuth CONNECTED requis/);

     const observed = await provider.observeAllowedRepository();
     expect(observed.fullName).toBe(GITHUB_APP_ALLOWED_FULL_NAME);
diff --git a/projects/sfia-studio-next/web/tests/unit/github-file-update-and-logs.test.ts b/projects/sfia-studio-next/web/tests/unit/github-file-update-and-logs.test.ts
new file mode 100644
index 000000000..be77ec1ae
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/github-file-update-and-logs.test.ts
@@ -0,0 +1,54 @@
+import { describe, expect, it } from "vitest";
+import { createFileContents, readWorkflowRunLogs } from "@/domains/integrations/github-app-auth";
+
+function response(status: number, body: string | Uint8Array, headers: Record<string, string> = {}) {
+  return new Response(body, { status, headers });
+}
+
+describe("GitHub file update and Actions logs", () => {
+  it("updates an existing file by sending its blob sha", async () => {
+    const calls: string[] = [];
+    const fetchImpl = (async (url: string, init?: RequestInit) => {
+      calls.push(`${init?.method ?? "GET"} ${url}`);
+      if (String(url).includes("/contents/atlas/v2.md?") && init?.method === "GET") {
+        return response(200, JSON.stringify({ sha: "abc123" }));
+      }
+      const body = JSON.parse(String(init?.body));
+      expect(body.sha).toBe("abc123");
+      return response(200, JSON.stringify({ commit: { sha: "b".repeat(40) }, content: { sha: "c".repeat(40) } }));
+    }) as typeof fetch;
+
+    const result = await createFileContents({
+      token: "t",
+      fullName: "octo/demo",
+      path: "atlas/v2.md",
+      branch: "main",
+      message: "update",
+      contentUtf8: "nouveau",
+      fetchImpl,
+    });
+    expect(result.commitSha).toBe("b".repeat(40));
+    expect(calls.some((line) => line.startsWith("PUT"))).toBe(true);
+  });
+
+  it("follows the Actions log redirect and accepts a zip body", async () => {
+    const fetchImpl = (async (url: string, init?: RequestInit) => {
+      if (String(url).includes("/logs") && init?.redirect === "manual") {
+        return response(302, "", { location: "https://objects.example/logs.zip" });
+      }
+      return response(200, new Uint8Array([0x50, 0x4b, 0x03, 0x04, 1, 2]), {
+        "content-type": "application/zip",
+      });
+    }) as typeof fetch;
+
+    const logs = await readWorkflowRunLogs({
+      token: "t",
+      fullName: "octo/demo",
+      runId: 9,
+      fetchImpl,
+    });
+    expect(logs.format).toBe("zip");
+    expect(logs.byteLength).toBe(6);
+    expect(logs.logExcerpt).toBeNull();
+  });
+});
```
