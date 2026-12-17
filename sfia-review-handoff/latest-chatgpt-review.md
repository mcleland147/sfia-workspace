# SFIA Studio Next — Cycle 8 Git native finalization — Review Pack Full

- **Date (local):** 2026-12-17 ~06:55 UTC+1
- **SFIA:** v2.6 · Cycle 8 · Critical · EVOL finalization
- **Verdict Cursor:** READY FOR MORRIS DEV ACCEPTANCE (with browser reserve)

## Git truth

| Item | Value |
|------|--------|
| Branch | `fix/next-git-native-capabilities` |
| HEAD local/remote | `2b3c8771a7201fe5e3ee2728ab0fb4c4072ee001` |
| Prior remote (ChatGPT) | `ea193ffc0baec8d4a4f7be66a56b4bf4737d2a2a` |
| Merge-base main | `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4` |
| main (remote) | `2f075779b77af35524445ef643998c69caa745c5` |
| Worktree | `sfia-wt-next-git-native-capabilities` |
| DEV build | `6EMmvHMKmsXGvkvY-thqb` (`next build` post-finalization) |
| DEV serve | `next start` :3100 — `/login` HTTP 200 |
| Version | `0.0.0-dev` |
| RECETTE :3200 | `9e955ecb71700edbde5788e72d1f98bd0a7ae1cb` unchanged (sole listener before DEV restart) |

## Morris Option A — historical reconciliation

Validated: recover Atlas V2 publication in Publications Studio without republication or fabricated D7 attempt.

Implemented contract:
- **Nominal:** D7 `COMPLETED` + Git/blob/PR facts → `effectAttemptId` set.
- **Historical reconciled:** `reconciliationKind: historical_reconciled` + Git/blob/PR facts + (`findHistoricalPublicationTrace` OR applicable `GIT_PUBLICATION_HISTORICAL_ATTACH`) → `effectAttemptId` null allowed in `detailJson`.
- **Generic Git:** still excluded from Publications Studio.
- Lock key: `projectId:documentId:revisionId:targetPath:headSha` (not `correlationKey`).

Atlas V2 procedure (DEV only, not executed in cycle on LIVE data):
- Path: `atlas/architecture/dossier-architecture-fonctionnelle/v2.md`
- Commit: `58d66a425947859b8c0e9c102dcdf63777e14c00`
- Blob: `003e94c7f1c32c43dcd7116b915cd0a32345f0ce`
- PR #710 → merge `2f075779b77af35524445ef643998c69caa745c5`
- API: `POST /api/projects/{projectId}/git/publications/reconcile` with `preview: true` then insert.

## Five treatments

| # | Topic | Verdict |
|---|--------|---------|
| 1 | Historical vs nominal reconciliation | **PASS** |
| 2 | Nominal D6/D7 path | **PASS** (no bridge change; `authorizePublication` absent; dispatch requires `GIT_PUBLICATION_MANDATE`) |
| 3 | Archive robustness | **PASS** (bounded download + `maxOutputLength` inflate) |
| 4 | GitHub URL / 410 / empty body | **PASS** |
| 5 | Tests & non-regression | **PARTIAL** (unit 17 legacy fails; browser auth smoke PARTIAL) |

## Validations

| Command | Result |
|---------|--------|
| Targeted unit (completion, zip, encoding) | 26 PASS |
| `npx vitest run tests/integration/git-collaboration.pg.test.ts` | 93 PASS |
| `npm run build` | PASS → `6EMmvHMKmsXGvkvY-thqb` |
| `npx vitest run tests/unit` | 2129 PASS / 17 FAIL |
| Baseline `80021dd52` unit replay | **NOT RUN** (isolated worktree without `node_modules`) |
| Playwright `qualify-dev.sh browser` | **PARTIAL** — `auto-session` 403 on `next start` |
| RECETTE mutation | **N/A** — protected |

## Publication URLs

- Branch: https://github.com/mcleland147/sfia-workspace/tree/fix/next-git-native-capabilities
- Commit: https://github.com/mcleland147/sfia-workspace/commit/2b3c8771a7201fe5e3ee2728ab0fb4c4072ee001
- Diff since ea193ffc0: https://github.com/mcleland147/sfia-workspace/compare/ea193ffc0baec8d4a4f7be66a56b4bf4737d2a2a...2b3c8771a7201fe5e3ee2728ab0fb4c4072ee001

## Gates Morris

| Gate | Status |
|------|--------|
| DEV candidate published | **PASS** |
| Handoff L3 | pending this publish |
| PR / merge / RECETTE / STABLE | **NOT AUTHORIZED** |

## Modified file diff (ea193ffc0 → HEAD)

```
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md
index ebb2f645a..bbd1c8862 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md
@@ -311,6 +311,7 @@ Morris a validé les [18 écrans 218–235 et leur INDEX](../ux-ui/integration-g
 Transcription du candidat de complétion, sans nouvelle doctrine.

 - `publish_document_revision` prépare une publication D7. Il ne crée pas de HumanDecision. Un `mandateStatement` d'outil est ignoré comme autorité. Le dispatch n'a lieu que si un mandat `GIT_PUBLICATION_MANDATE` applicable existe déjà.
+- La réconciliation de publication distingue voie nominale (D7 `COMPLETED`) et voie historique réconciliée (`reconciliationKind: historical_reconciled`, traces Studio ou décision `GIT_PUBLICATION_HISTORICAL_ATTACH`, `effect_attempt_id` nul si honnête). Verrou sur document/révision/chemin/commit.
 - La réconciliation n'inscrit une référence que si le contenu, le blob, le dépôt rattaché et une tentative D7 `COMPLETED` concordent. Un statut MERGED ou un SHA de merge déclaré par l'appelant est refusé s'il n'est pas observé. Sans tentative D7, le motif est `STUDIO_PROVENANCE_NOT_AVAILABLE` : le cas Atlas V2 reste bloqué tant que cette provenance n'est pas démontrée. Aucune exécution RECETTE.
 - Cycles ajoutés ou complétés : suppression et déplacement de fichier, suppression de branche, mise à jour d'issue (titre, corps, état, labels, assignations sans effacement implicite), mise à jour de PR, commentaires et reviews de PR, jobs d'un run par tentative, logs ZIP, lecture d'artefact textuel ou archive, expiration distinguée.
 - Check runs et commit statuses sont restitués sans hiérarchie. `legacyCombinedPendingWithoutStatuses` signale un combined `pending` sans statuts détaillés, sans en faire un blocage ni une autorisation.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 05662a5a9..0a4fe6260 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 17/12/2026 — complétion Git natives
+## ÉTAT COURANT — 17/12/2026 — finalisation Git natives (Option A Atlas)
+
+delivery_id GIT-NATIVE-FINALIZATION-20261217. Suite de `ea193ffc0`. Option A Morris : réconciliation **historique réconciliée** (`reconciliationKind: historical_reconciled`, traces Studio ou décision `GIT_PUBLICATION_HISTORICAL_ATTACH`, `effect_attempt_id` nul si honnête) vs voie **nominale** (D7 `COMPLETED`). Verrou d'idempotence sur document/révision/chemin/commit. Archives Actions : téléchargement et décompression bornés pendant la consommation ; HTTP 410 préservé. URL GitHub encodées ; corps issue/PR vide explicite. Pont D7 inchangé (pas d'`authorizePublication` dans le bridge). `git-collaboration.pg.test.ts` 93 PASS ; build `6EMmvHMKmsXGvkvY-thqb`. Suite unitaire `2129 PASS / 17 FAIL` (comparaison baseline `80021dd52` non rejouée faute de `node_modules` isolé — échecs Nora/FinOps/visuel, pas les fichiers du lot). Navigateur : `/login` 200 sur `next start` ; Playwright `auto-session` PARTIAL (serveur production). RECETTE :3200 inchangée (`9e955ecb7`). NO RELEASE.
+
+## ÉTAT HISTORIQUE — 17/12/2026 — complétion Git natives

 delivery_id GIT-NATIVE-OPERATIONAL-COMPLETION-20261217. Suite du candidat `80021dd52`. Le pont D7 ne crée plus de mandat à partir d'un texte d'outil. La réconciliation exige une tentative D7 concordante et des faits GitHub observés ; Atlas V2 reste `STUDIO_PROVENANCE_NOT_AVAILABLE`, sans écriture RECETTE. Labels, assignations, état de PR, jobs par tentative, artefacts et statuts de commit sans hiérarchie sont couverts au niveau déterministe. `git-collaboration.pg.test.ts` : 93 PASS. Lint : warnings historiques, exit 0. Suite unitaire : 18 échecs préexistants hors de ce lot (Nora, FinOps, référence visuelle), plus les tests de ce lot au PASS. Candidat `0412817170707cd0f88ed5af6c7d641cecdd869d`, arbre web `e32abf099528fbd7fb9382a9fa14832ba7ddf5b4`, build DEV `Y6dtx8GIix6sBETos4qy2`, port 3100, version runtime `0.0.0-dev`, schéma code `032_human_expression_anchor`. RECETTE :3200 inchangée (`9e955ecb7` / `NnHPUHrRKpb6kOeLEVHr-`). NO RELEASE.

diff --git a/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md b/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md
index aaf4fb1e4..1e884c5c1 100644
--- a/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md
+++ b/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md
@@ -23,7 +23,7 @@ Profil GitHub App inchangé (Contents, Pull requests, Actions, Workflows, Issues

 - **Publications Studio** : l'onglet ne liste que les documents internes effectivement publiés via le propriétaire D7 (`document_publication_refs`). Les fichiers Git génériques (`git_native` / `put_file` seul) n'y figurent pas.
 - **Publication documentaire** : `publish_document_revision` dans `git_native` réutilise `preparePublication` / `authorizePublication` / `dispatchPublication` ; pas de second index.
-- **Réconciliation Atlas V2** : rattachement DB idempotent sans nouveau commit GitHub ; `effect_attempt_id` nul autorisé avec provenance explicite ; exécution RECETTE soumise à un gate distinct.
+- **Réconciliation Atlas V2** : rattachement DB idempotent sans nouveau commit GitHub ; `effect_attempt_id` nul autorisé pour une publication **historique réconciliée** lorsque la provenance Studio est attestée (traces historiques ou décision courante `GIT_PUBLICATION_HISTORICAL_ATTACH`) ; la voie **nominale** exige toujours une tentative D7 `COMPLETED` ; exécution RECETTE soumise à un gate distinct.
 - **Cycles de vie Git** : suppression fichier, déplacement atomique (Git Data), suppression de branche, mise à jour issue/PR, jobs/steps Actions, extraction bornée des logs ZIP.
 - **Statuts de commit** : check-runs et combined legacy distingués ; `pending` legacy sans statuts détaillés n'est pas une preuve de blocage.

@@ -33,7 +33,7 @@ Profil GitHub App inchangé (Contents, Pull requests, Actions, Workflows, Issues
 Transcription du candidat de complétion, sans nouvelle doctrine.

 - `publish_document_revision` prépare une publication D7. Il ne crée pas de HumanDecision. Un `mandateStatement` d'outil est ignoré comme autorité. Le dispatch n'a lieu que si un mandat `GIT_PUBLICATION_MANDATE` applicable existe déjà.
-- La réconciliation n'inscrit une référence que si le contenu, le blob, le dépôt rattaché et une tentative D7 `COMPLETED` concordent. Un statut MERGED ou un SHA de merge déclaré par l'appelant est refusé s'il n'est pas observé. Sans tentative D7, le motif est `STUDIO_PROVENANCE_NOT_AVAILABLE` : le cas Atlas V2 reste bloqué tant que cette provenance n'est pas démontrée. Aucune exécution RECETTE.
+- La réconciliation distingue publication **nominale** (tentative D7 `COMPLETED` sur le même commit) et publication **historique réconciliée** (preuves Studio historiques ou confirmation Pilote `GIT_PUBLICATION_HISTORICAL_ATTACH`, `effect_attempt_id` nul si honnête). Un statut MERGED ou un SHA de merge déclaré par l'appelant est toujours refusé s'il n'est pas observé sur GitHub. L'égalité de contenu seule ne suffit pas. Verrou d'idempotence sur l'identité stable document/révision/chemin/commit (pas seulement `correlationKey`). Aucune exécution RECETTE dans ce cycle.
 - Cycles ajoutés ou complétés : suppression et déplacement de fichier, suppression de branche, mise à jour d'issue (titre, corps, état, labels, assignations sans effacement implicite), mise à jour de PR, commentaires et reviews de PR, jobs d'un run par tentative, logs ZIP, lecture d'artefact textuel ou archive, expiration distinguée.
 - Check runs et commit statuses sont restitués sans hiérarchie. `legacyCombinedPendingWithoutStatuses` signale un combined `pending` sans statuts détaillés, sans en faire un blocage ni une autorisation.
 - Preuve de ce complément : tests unitaires ciblés et `git-collaboration.pg.test.ts` (93 PASS) sur PostgreSQL DEV. Pas de retest LIVE/REAL Atlas. NO RELEASE.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
index 88b6172cd..a476d1a74 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
@@ -365,7 +365,7 @@ Ne pas communiquer les oracles de recette à Nora ; ils sont destinés à la rev
 Transcription du candidat de complétion, sans nouvelle doctrine.

 - `publish_document_revision` prépare une publication D7. Il ne crée pas de HumanDecision. Un `mandateStatement` d'outil est ignoré comme autorité. Le dispatch n'a lieu que si un mandat `GIT_PUBLICATION_MANDATE` applicable existe déjà.
-- La réconciliation n'inscrit une référence que si le contenu, le blob, le dépôt rattaché et une tentative D7 `COMPLETED` concordent. Un statut MERGED ou un SHA de merge déclaré par l'appelant est refusé s'il n'est pas observé. Sans tentative D7, le motif est `STUDIO_PROVENANCE_NOT_AVAILABLE` : le cas Atlas V2 reste bloqué tant que cette provenance n'est pas démontrée. Aucune exécution RECETTE.
+- La réconciliation distingue publication nominale (D7 `COMPLETED`) et publication historique réconciliée (Option A Morris — traces Studio ou décision `GIT_PUBLICATION_HISTORICAL_ATTACH`, `effect_attempt_id` nul si honnête). Atlas V2 cible : `atlas/architecture/dossier-architecture-fonctionnelle/v2.md`, commit `58d66a425947859b8c0e9c102dcdf63777e14c00`, blob `003e94c7f1c32c43dcd7116b915cd0a32345f0ce`, PR `#710`, merge `2f075779b77af35524445ef643998c69caa745c5` — procédure DEV via `POST …/git/publications/reconcile` avec `reconciliationKind: historical_reconciled` après preview ; pas d'exécution RECETTE dans ce cycle.
 - Cycles ajoutés ou complétés : suppression et déplacement de fichier, suppression de branche, mise à jour d'issue (titre, corps, état, labels, assignations sans effacement implicite), mise à jour de PR, commentaires et reviews de PR, jobs d'un run par tentative, logs ZIP, lecture d'artefact textuel ou archive, expiration distinguée.
 - Check runs et commit statuses sont restitués sans hiérarchie. `legacyCombinedPendingWithoutStatuses` signale un combined `pending` sans statuts détaillés, sans en faire un blocage ni une autorisation.
 - Preuve de ce complément : tests unitaires ciblés et `git-collaboration.pg.test.ts` (93 PASS) sur PostgreSQL DEV. Pas de retest LIVE/REAL Atlas. NO RELEASE.
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/git/publications/reconcile/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/git/publications/reconcile/route.ts
index 407dbe111..a670c09bb 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/git/publications/reconcile/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/git/publications/reconcile/route.ts
@@ -27,6 +27,12 @@ export async function POST(req: Request, ctx: { params: Promise<{ projectId: str
           ? body.status
           : undefined,
       correlationKey: String(body.correlationKey ?? ""),
+      reconciliationKind:
+        body.reconciliationKind === "historical_reconciled" || body.reconciliationKind === "nominal"
+          ? body.reconciliationKind
+          : undefined,
+      pilotAttachmentDecisionId:
+        typeof body.pilotAttachmentDecisionId === "string" ? body.pilotAttachmentDecisionId : null,
       preview: body.preview === true,
     });
     return NextResponse.json(result);
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-actions-zip-logs.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-actions-zip-logs.ts
index 1ba67e46a..06224fe6e 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/github-actions-zip-logs.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-actions-zip-logs.ts
@@ -1,6 +1,6 @@
 import { inflateRawSync } from "node:zlib";

-const MAX_ARCHIVE_BYTES = 12 * 1024 * 1024;
+export const MAX_ARCHIVE_BYTES = 12 * 1024 * 1024;
 const MAX_ENTRY_COUNT = 200;
 const MAX_UNCOMPRESSED_PER_ENTRY = 512 * 1024;
 const MAX_TOTAL_UNCOMPRESSED = 2 * 1024 * 1024;
@@ -105,7 +105,17 @@ export function extractZipLogExcerpt(
         if (compression === 0) {
           text = compressed.toString("utf8");
         } else if (compression === 8) {
-          text = inflateRawSync(compressed).toString("utf8");
+          if (uncompressedSize > MAX_UNCOMPRESSED_PER_ENTRY) {
+            text = null;
+          } else {
+            try {
+              text = inflateRawSync(compressed, { maxOutputLength: MAX_UNCOMPRESSED_PER_ENTRY }).toString(
+                "utf8",
+              );
+            } catch {
+              text = null;
+            }
+          }
         }
       } catch {
         text = null;
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
index 09a65f770..a9cd82676 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
@@ -5,7 +5,7 @@ import {
   type GitHubAppLoadedCredentials,
   parseFullName,
 } from "./github-app-config";
-import { extractZipLogExcerpt } from "./github-actions-zip-logs";
+import { extractZipLogExcerpt, MAX_ARCHIVE_BYTES } from "./github-actions-zip-logs";

 export type GitHubAppIdentity = {
   id: number;
@@ -36,7 +36,7 @@ export type GitHubFetch = typeof fetch;

 const API = "https://api.github.com";

-function mapGitHubHttpError(status: number, bodyText: string): StudioError {
+export function mapGitHubHttpError(status: number, bodyText: string): StudioError {
   const snippet = bodyText.slice(0, 180).replace(/\s+/g, " ");
   if (status === 401 || status === 403) {
     return new StudioError("ACCESS_DENIED", `GitHub FORBIDDEN/UNAUTHORIZED (${status})`, {
@@ -55,6 +55,11 @@ function mapGitHubHttpError(status: number, bodyText: string): StudioError {
       { httpStatus: 503 },
     );
   }
+  if (status === 410) {
+    return new StudioError("NOT_FOUND", `GitHub ressource expirée ou retirée (${status})`, {
+      httpStatus: 410,
+    });
+  }
   return new StudioError(
     "AMBIGUOUS",
     `GitHub réponse non qualificable (${status})`,
@@ -62,6 +67,40 @@ function mapGitHubHttpError(status: number, bodyText: string): StudioError {
   );
 }

+/** Percent-encode each path segment for GitHub Contents and Git Data APIs. */
+export function encodeGitHubRepoPath(path: string): string {
+  const trimmed = path.replace(/^\/+/, "").replace(/\/+$/, "");
+  return trimmed
+    ? trimmed
+        .split("/")
+        .filter(Boolean)
+        .map((seg) => encodeURIComponent(seg))
+        .join("/")
+    : "";
+}
+
+export function contentsApiPath(fullName: string, path: string): string {
+  const { owner, name } = parseFullName(fullName);
+  const encoded = encodeGitHubRepoPath(path);
+  const segment = encoded ? `/${encoded}` : "";
+  return `/repos/${owner}/${name}/contents${segment}`;
+}
+
+export function gitRefApiPath(fullName: string, refSuffix: string): string {
+  const { owner, name } = parseFullName(fullName);
+  const normalized = refSuffix.replace(/^\/+/, "");
+  if (normalized.startsWith("heads/")) {
+    const branch = normalized.slice("heads/".length);
+    return `/repos/${owner}/${name}/git/refs/heads/${encodeURIComponent(branch)}`;
+  }
+  const encoded = normalized
+    .split("/")
+    .filter((part) => part.length > 0)
+    .map((seg) => encodeURIComponent(seg))
+    .join("/");
+  return `/repos/${owner}/${name}/git/refs/${encoded}`;
+}
+
 export async function ghJson<T>(
   fetchImpl: GitHubFetch,
   path: string,
@@ -380,16 +419,6 @@ type GitHubContentsItem = {
   type?: string;
 };

-function contentsApiPath(fullName: string, path: string): string {
-  const { owner, name } = parseFullName(fullName);
-  const trimmed = path.replace(/^\/+/, "").replace(/\/+$/, "");
-  const encoded = trimmed
-    ? trimmed.split("/").filter(Boolean).map((seg) => encodeURIComponent(seg)).join("/")
-    : "";
-  const segment = encoded ? `/${encoded}` : "";
-  return `/repos/${owner}/${name}/contents${segment}`;
-}
-
 /** List immediate children of a directory via GitHub Contents API (non-recursive). */
 export async function fetchDirectoryListing(
   installationToken: string,
@@ -472,7 +501,7 @@ export async function fetchFileContentUtf8(
     content?: string;
     sha?: string;
     path?: string;
-  }>(fetchImpl, `/repos/${owner}/${name}/contents/${path.replace(/^\/+/, "")}?${q}`, {
+  }>(fetchImpl, `${contentsApiPath(fullName, path)}?${q}`, {
     method: "GET",
     headers: { Authorization: `Bearer ${installationToken}` },
   });
@@ -602,7 +631,7 @@ export async function createFileContents(input: {
   let existingSha: string | undefined;
   try {
     const probe = await fetchImpl(
-      `${API}/repos/${owner}/${name}/contents/${path}?${q}`,
+      `${API}${contentsApiPath(input.fullName, path)}?${q}`,
       {
         method: "GET",
         signal: ctrl.signal,
@@ -633,7 +662,7 @@ export async function createFileContents(input: {
   const raw = await ghJson<{
     content?: { sha?: string };
     commit?: { sha?: string };
-  }>(fetchImpl, `/repos/${owner}/${name}/contents/${path}`, {
+  }>(fetchImpl, contentsApiPath(input.fullName, path), {
     method: "PUT",
     headers: {
       Authorization: `Bearer ${input.token}`,
@@ -675,7 +704,7 @@ export async function deleteFileContents(input: {
   }
   const raw = await ghJson<{ commit?: { sha?: string } }>(
     fetchImpl,
-    `/repos/${owner}/${name}/contents/${path}`,
+    contentsApiPath(input.fullName, path),
     {
       method: "DELETE",
       headers: {
@@ -707,7 +736,7 @@ export async function deleteGitRef(input: {
   const { owner, name } = parseFullName(input.fullName);
   const branch = input.branch.replace(/^refs\/heads\//, "");
   const ref = `heads/${branch}`;
-  await ghJson<unknown>(fetchImpl, `/repos/${owner}/${name}/git/refs/${ref}`, {
+  await ghJson<unknown>(fetchImpl, gitRefApiPath(input.fullName, ref), {
     method: "DELETE",
     headers: { Authorization: `Bearer ${input.token}` },
   });
@@ -736,18 +765,17 @@ export async function moveFileAtomic(input: {
   const headSha = await fetchRefSha(input.token, input.fullName, branch, fetchImpl);
   const source = await ghJson<{ sha?: string; content?: string }>(
     fetchImpl,
-    `/repos/${owner}/${name}/contents/${fromPath}?ref=${encodeURIComponent(branch)}`,
+    `${contentsApiPath(input.fullName, fromPath)}?ref=${encodeURIComponent(branch)}`,
     { method: "GET", headers: { Authorization: `Bearer ${input.token}` } },
   );
   if (!source.sha) {
     throw new StudioError("NOT_FOUND", "Fichier source introuvable", { httpStatus: 404 });
   }
   try {
-    await ghJson(
-      fetchImpl,
-      `/repos/${owner}/${name}/contents/${toPath}?ref=${encodeURIComponent(branch)}`,
-      { method: "GET", headers: { Authorization: `Bearer ${input.token}` } },
-    );
+    await ghJson(fetchImpl, `${contentsApiPath(input.fullName, toPath)}?ref=${encodeURIComponent(branch)}`, {
+      method: "GET",
+      headers: { Authorization: `Bearer ${input.token}` },
+    });
     throw new StudioError("CONFLICT", "Destination déjà occupée — refus d'écrasement implicite", {
       httpStatus: 409,
     });
@@ -800,7 +828,7 @@ export async function moveFileAtomic(input: {
     throw new StudioError("AMBIGUOUS", "Commit de déplacement illisible", { httpStatus: 409 });
   }

-  await ghJson(fetchImpl, `/repos/${owner}/${name}/git/refs/heads/${branch}`, {
+  await ghJson(fetchImpl, gitRefApiPath(input.fullName, `heads/${branch}`), {
     method: "PATCH",
     headers: {
       Authorization: `Bearer ${input.token}`,
@@ -817,6 +845,7 @@ export async function updateIssueRemote(input: {
   fullName: string;
   number: number;
   title?: string;
+  /** undefined = unchanged ; string (including empty) = explicit value */
   body?: string;
   state?: "open" | "closed";
   fetchImpl?: GitHubFetch;
@@ -824,9 +853,9 @@ export async function updateIssueRemote(input: {
   const fetchImpl = input.fetchImpl ?? fetch;
   const { owner, name } = parseFullName(input.fullName);
   const payload: Record<string, string> = {};
-  if (input.title != null) payload.title = input.title;
-  if (input.body != null) payload.body = input.body;
-  if (input.state != null) payload.state = input.state;
+  if (input.title !== undefined) payload.title = input.title;
+  if (input.body !== undefined) payload.body = input.body;
+  if (input.state !== undefined) payload.state = input.state;
   return (
     (await ghJson<Record<string, unknown>>(fetchImpl, `/repos/${owner}/${name}/issues/${input.number}`, {
       method: "PATCH",
@@ -851,9 +880,9 @@ export async function updatePullRequestRemote(input: {
   const fetchImpl = input.fetchImpl ?? fetch;
   const { owner, name } = parseFullName(input.fullName);
   const payload: Record<string, string> = {};
-  if (input.title != null) payload.title = input.title;
-  if (input.body != null) payload.body = input.body;
-  if (input.state != null) payload.state = input.state;
+  if (input.title !== undefined) payload.title = input.title;
+  if (input.body !== undefined) payload.body = input.body;
+  if (input.state !== undefined) payload.state = input.state;
   return (
     (await ghJson<Record<string, unknown>>(
       fetchImpl,
@@ -1002,6 +1031,44 @@ export async function readWorkflowArtifact(input: {
   }
 }

+async function readResponseBodyBounded(response: Response, maxBytes: number): Promise<Buffer> {
+  const lengthHeader = response.headers.get("content-length");
+  if (lengthHeader) {
+    const declared = Number(lengthHeader);
+    if (Number.isFinite(declared) && declared > maxBytes) {
+      throw new StudioError("AMBIGUOUS", "Archive Actions trop volumineuse — téléchargement refusé.", {
+        httpStatus: 409,
+      });
+    }
+  }
+  if (!response.body) {
+    const buf = Buffer.from(await response.arrayBuffer());
+    if (buf.length > maxBytes) {
+      throw new StudioError("AMBIGUOUS", "Archive Actions trop volumineuse — téléchargement refusé.", {
+        httpStatus: 409,
+      });
+    }
+    return buf;
+  }
+  const reader = response.body.getReader();
+  const chunks: Buffer[] = [];
+  let total = 0;
+  for (;;) {
+    const { done, value } = await reader.read();
+    if (done) break;
+    if (!value?.length) continue;
+    total += value.length;
+    if (total > maxBytes) {
+      await reader.cancel();
+      throw new StudioError("AMBIGUOUS", "Archive Actions trop volumineuse — téléchargement refusé.", {
+        httpStatus: 409,
+      });
+    }
+    chunks.push(Buffer.from(value));
+  }
+  return Buffer.concat(chunks);
+}
+
 async function fetchActionsLogBytes(input: {
   token: string;
   urlPath: string;
@@ -1028,7 +1095,7 @@ async function fetchActionsLogBytes(input: {
   if (!response.ok) {
     throw mapGitHubHttpError(response.status, await response.text());
   }
-  return Buffer.from(await response.arrayBuffer());
+  return readResponseBodyBounded(response, MAX_ARCHIVE_BYTES);
 }

 /** GitHub returns 302 then a zip archive, or sometimes plain text. */
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/native-git-operations.ts b/projects/sfia-studio-next/web/src/domains/integrations/native-git-operations.ts
index 833d93ae4..409dcb839 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/native-git-operations.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/native-git-operations.ts
@@ -125,6 +125,14 @@ function text(params: Record<string, unknown>, key: string, fallback = ""): stri
   return typeof value === "string" ? value : fallback;
 }

+/** Distinguish absent/null (unchanged) from an explicit string, including empty. */
+function explicitText(params: Record<string, unknown>, key: string): string | undefined {
+  if (!(key in params)) return undefined;
+  const value = params[key];
+  if (value === null || value === undefined) return undefined;
+  return typeof value === "string" ? value : undefined;
+}
+
 function num(params: Record<string, unknown>, key: string): number {
   const value = params[key];
   return typeof value === "number" && Number.isFinite(value) ? value : 0;
@@ -173,7 +181,7 @@ export function runScriptedNativeGit(input: NativeGitInput): Record<string, unkn
       const issue = repo.issues.find((item) => item.number === num(input.params, "number"));
       if (!issue) return { status: "NOT_FOUND", operation: op, reason: "ISSUE_ABSENT" };
       if (text(input.params, "title")) issue.title = text(input.params, "title");
-      if (text(input.params, "body")) issue.body = text(input.params, "body");
+      if ("body" in input.params) issue.body = explicitText(input.params, "body") ?? "";
       const state = text(input.params, "issueState");
       if (state === "open" || state === "closed") issue.state = state;
       issue.labels = applyNameDelta(issue.labels, names(input.params, "labelsAdd"), names(input.params, "labelsRemove"));
@@ -236,7 +244,7 @@ export function runScriptedNativeGit(input: NativeGitInput): Record<string, unkn
       const pull = repo.pulls.find((item) => item.number === num(input.params, "prNumber"));
       if (!pull) return { status: "NOT_FOUND", operation: op, reason: "PULL_ABSENT" };
       if (text(input.params, "title")) pull.title = text(input.params, "title");
-      if (text(input.params, "body")) pull.body = text(input.params, "body");
+      if ("body" in input.params) pull.body = explicitText(input.params, "body") ?? "";
       const state = text(input.params, "issueState");
       if (state === "open" || state === "closed") pull.state = state;
       return { status: "AVAILABLE", operation: op, pull };
@@ -399,8 +407,8 @@ export async function runRealNativeGit(input: NativeGitInput & {
       token: input.token,
       fullName: input.fullName,
       number: num(input.params, "number"),
-      title: text(input.params, "title") || undefined,
-      body: text(input.params, "body") || undefined,
+      title: explicitText(input.params, "title"),
+      body: explicitText(input.params, "body"),
       state,
       fetchImpl,
     });
@@ -443,8 +451,8 @@ export async function runRealNativeGit(input: NativeGitInput & {
       token: input.token,
       fullName: input.fullName,
       prNumber: num(input.params, "prNumber"),
-      title: text(input.params, "title") || undefined,
-      body: text(input.params, "body") || undefined,
+      title: explicitText(input.params, "title"),
+      body: explicitText(input.params, "body"),
       state,
       fetchImpl,
     });
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/publication-historical-provenance.ts b/projects/sfia-studio-next/web/src/domains/integrations/publication-historical-provenance.ts
new file mode 100644
index 000000000..fd9dc39a6
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/integrations/publication-historical-provenance.ts
@@ -0,0 +1,201 @@
+import { and, eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import { effectAttempts, humanDecisions, observedGitFacts } from "@/db/schema";
+import type { PublicationPlan } from "@/domains/execution/types";
+
+export const GIT_PUBLICATION_HISTORICAL_ATTACH = "GIT_PUBLICATION_HISTORICAL_ATTACH";
+
+export type HistoricalPublicationTrace = {
+  established: boolean;
+  effectAttemptId: string | null;
+  sources: string[];
+};
+
+function parseEnvelope(conditions: string | null): {
+  documentId?: string;
+  revisionId?: string;
+  repositoryId?: string;
+  targetPath?: string;
+  headSha?: string;
+} | null {
+  if (!conditions?.trim()) return null;
+  try {
+    const parsed = JSON.parse(conditions) as {
+      envelope?: {
+        documentId?: string;
+        revisionId?: string;
+        repositoryId?: string;
+        targetPath?: string;
+        headSha?: string;
+      };
+      documentId?: string;
+      revisionId?: string;
+      repositoryId?: string;
+      targetPath?: string;
+      headSha?: string;
+    };
+    const env = parsed.envelope ?? parsed;
+    return {
+      documentId: env.documentId,
+      revisionId: env.revisionId,
+      repositoryId: env.repositoryId,
+      targetPath: env.targetPath,
+      headSha: env.headSha,
+    };
+  } catch {
+    return null;
+  }
+}
+
+export async function findHistoricalPublicationTrace(input: {
+  pilotId: string;
+  projectId: string;
+  documentId: string;
+  revisionId: string;
+  repositoryId: string;
+  targetPath: string;
+  headSha: string;
+}): Promise<HistoricalPublicationTrace> {
+  const head = input.headSha.toLowerCase();
+  const sources: string[] = [];
+  let tracedAttemptId: string | null = null;
+
+  const attempts = await db
+    .select({
+      id: effectAttempts.id,
+      status: effectAttempts.status,
+      planJson: effectAttempts.planJson,
+      resultJson: effectAttempts.resultJson,
+    })
+    .from(effectAttempts)
+    .where(
+      and(
+        eq(effectAttempts.pilotId, input.pilotId),
+        eq(effectAttempts.projectId, input.projectId),
+        eq(effectAttempts.kind, "GIT_PUBLICATION"),
+      ),
+    );
+
+  for (const attempt of attempts) {
+    let plan: Partial<PublicationPlan> = {};
+    try {
+      plan = JSON.parse(attempt.planJson) as PublicationPlan;
+    } catch {
+      continue;
+    }
+    const sameIdentity =
+      plan.documentId === input.documentId &&
+      plan.revisionId === input.revisionId &&
+      plan.repositoryId === input.repositoryId &&
+      plan.targetPath === input.targetPath;
+    if (!sameIdentity) continue;
+
+    tracedAttemptId = attempt.id;
+    sources.push(`GIT_PUBLICATION:${attempt.id}:${attempt.status}`);
+
+    if (attempt.status === "COMPLETED") {
+      continue;
+    }
+
+    let result: { commitSha?: string; headSha?: string } = {};
+    try {
+      result = JSON.parse(attempt.resultJson || "{}") as { commitSha?: string; headSha?: string };
+    } catch {
+      result = {};
+    }
+    const commit = (result.commitSha || result.headSha || "").toLowerCase();
+    if (commit === head) {
+      sources.push(`effect_result_commit:${commit}`);
+      return { established: true, effectAttemptId: attempt.id, sources };
+    }
+
+    const facts = await db
+      .select({ id: observedGitFacts.id, sha: observedGitFacts.sha, detailJson: observedGitFacts.detailJson })
+      .from(observedGitFacts)
+      .where(eq(observedGitFacts.attemptId, attempt.id));
+    for (const fact of facts) {
+      if (fact.sha.toLowerCase() !== head) continue;
+      let pathOk = true;
+      try {
+        const detail = JSON.parse(fact.detailJson || "{}") as { path?: string; targetPath?: string };
+        const p = detail.path ?? detail.targetPath;
+        if (p && p !== input.targetPath) pathOk = false;
+      } catch {
+        pathOk = true;
+      }
+      if (pathOk) {
+        sources.push(`observed_git_fact:${fact.id}`);
+        return { established: true, effectAttemptId: attempt.id, sources };
+      }
+    }
+  }
+
+  const orphanFacts = await db
+    .select({ id: observedGitFacts.id, attemptId: observedGitFacts.attemptId, detailJson: observedGitFacts.detailJson })
+    .from(observedGitFacts)
+    .where(
+      and(eq(observedGitFacts.projectId, input.projectId), eq(observedGitFacts.sha, head)),
+    );
+  for (const fact of orphanFacts) {
+    try {
+      const detail = JSON.parse(fact.detailJson || "{}") as {
+        documentId?: string;
+        revisionId?: string;
+        path?: string;
+        targetPath?: string;
+      };
+      if (
+        detail.documentId === input.documentId &&
+        detail.revisionId === input.revisionId &&
+        (detail.path === input.targetPath || detail.targetPath === input.targetPath)
+      ) {
+        sources.push(`observed_git_fact_orphan:${fact.id}`);
+        return { established: true, effectAttemptId: fact.attemptId, sources };
+      }
+    } catch {
+      continue;
+    }
+  }
+
+  if (sources.length > 0) {
+    sources.push("identity_without_commit_or_observation");
+  }
+  return { established: false, effectAttemptId: tracedAttemptId, sources };
+}
+
+export async function validatePilotHistoricalAttachment(input: {
+  pilotId: string;
+  projectId: string;
+  decisionId: string;
+  documentId: string;
+  revisionId: string;
+  repositoryId: string;
+  targetPath: string;
+  headSha: string;
+}): Promise<boolean> {
+  const row = (
+    await db
+      .select({
+        pilotId: humanDecisions.pilotId,
+        projectId: humanDecisions.projectId,
+        kind: humanDecisions.kind,
+        state: humanDecisions.state,
+        effectConditions: humanDecisions.effectConditions,
+      })
+      .from(humanDecisions)
+      .where(eq(humanDecisions.id, input.decisionId))
+      .limit(1)
+  )[0];
+  if (!row) return false;
+  if (row.pilotId !== input.pilotId || row.projectId !== input.projectId) return false;
+  if (row.kind !== GIT_PUBLICATION_HISTORICAL_ATTACH || row.state !== "APPLICABLE") return false;
+  const env = parseEnvelope(row.effectConditions);
+  if (!env) return false;
+  return (
+    env.documentId === input.documentId &&
+    env.revisionId === input.revisionId &&
+    env.repositoryId === input.repositoryId &&
+    env.targetPath === input.targetPath &&
+    (env.headSha ?? "").toLowerCase() === input.headSha.toLowerCase()
+  );
+}
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-proof.ts b/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-proof.ts
index 4ed93c05e..730e5bb8e 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-proof.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-proof.ts
@@ -12,6 +12,8 @@ export type ObservedPullRequest = {
   mergeCommitSha: string | null;
 };

+export type ReconciliationProvenanceMode = "nominal" | "historical_reconciled";
+
 export type ReconciliationProofInput = {
   documentProjectId: string | null;
   expectedProjectId: string;
@@ -28,6 +30,9 @@ export type ReconciliationProofInput = {
   callerMergeSha: string | null;
   matchingEffectAttemptId: string | null;
   attemptCommitMatchesHead: boolean;
+  provenanceMode?: ReconciliationProvenanceMode;
+  historicalProvenanceEstablished?: boolean;
+  pilotAttachmentConfirmed?: boolean;
 };

 export type ReconciliationProof = {
@@ -65,6 +70,12 @@ export function assessReconciliationProof(input: ReconciliationProofInput): Reco
             input.callerMergeSha.toLowerCase() !== pr.mergeCommitSha.toLowerCase(),
         );

+  const nominalD7 =
+    Boolean(input.matchingEffectAttemptId) && input.attemptCommitMatchesHead;
+  const historical =
+    input.provenanceMode === "historical_reconciled" &&
+    Boolean(input.historicalProvenanceEstablished || input.pilotAttachmentConfirmed);
+
   const checks: Record<string, boolean> = {
     documentAttachedToProject: identity,
     repositoryAttached: repoOk,
@@ -74,7 +85,9 @@ export function assessReconciliationProof(input: ReconciliationProofInput): Reco
     pullRequestHeadMatches: pr ? prHeadMatches : !input.pullRequestRequested,
     mergedObserved,
     callerMergeAccepted: !callerMergeContradicts,
-    studioEffectAttempt: Boolean(input.matchingEffectAttemptId) && input.attemptCommitMatchesHead,
+    studioEffectAttempt: nominalD7,
+    historicalProvenance: historical,
+    pilotAttachmentConfirmed: Boolean(input.pilotAttachmentConfirmed),
   };

   if (!identity) {
@@ -95,20 +108,47 @@ export function assessReconciliationProof(input: ReconciliationProofInput): Reco
   if (callerMergeContradicts) {
     return blocked("Statut MERGED ou SHA de merge déclaré non confirmé par GitHub.", checks);
   }
-  if (!input.matchingEffectAttemptId || !input.attemptCommitMatchesHead) {
-    return blocked(
-      "STUDIO_PROVENANCE_NOT_AVAILABLE — aucune tentative D7 terminée ne porte ce commit. Contenu identique ≠ publication Studio.",
+  if (nominalD7) {
+    return finalizeInsertReason(input, pr, mergedObserved, checks, "nominal");
+  }
+
+  if (input.provenanceMode === "historical_reconciled" && historical) {
+    return finalizeInsertReason(
+      input,
+      pr,
+      mergedObserved,
       checks,
+      input.pilotAttachmentConfirmed ? "pilot_attachment" : "historical_trace",
     );
   }

+  return blocked(
+    "STUDIO_PROVENANCE_NOT_AVAILABLE — aucune tentative D7 terminée ne porte ce commit. Contenu identique ≠ publication Studio.",
+    checks,
+  );
+}
+
+function finalizeInsertReason(
+  input: ReconciliationProofInput,
+  pr: ObservedPullRequest | null,
+  mergedObserved: boolean,
+  checks: Record<string, boolean>,
+  kind: "nominal" | "historical_trace" | "pilot_attachment",
+): ReconciliationProof {
+  const historicalSuffix =
+    kind === "historical_trace"
+      ? " Provenance historique réconciliée (sans republication)."
+      : kind === "pilot_attachment"
+        ? " Rattachement documentaire confirmé par le Pilote."
+        : "";
+
   if (mergedObserved && pr?.mergeCommitSha) {
     return {
       insert: true,
       status: "MERGED",
       mergeCommitSha: pr.mergeCommitSha.toLowerCase(),
       prNumber: pr.number,
-      reason: "Publication D7 retrouvée et fusion observée sur la pull request.",
+      reason: `Publication retrouvée et fusion observée sur la pull request.${historicalSuffix}`,
       checks,
     };
   }
@@ -118,7 +158,7 @@ export function assessReconciliationProof(input: ReconciliationProofInput): Reco
       status: "PR_OPEN",
       mergeCommitSha: null,
       prNumber: pr.number,
-      reason: "Publication D7 retrouvée — pull request ouverte observée.",
+      reason: `Publication retrouvée — pull request ouverte observée.${historicalSuffix}`,
       checks,
     };
   }
@@ -127,7 +167,7 @@ export function assessReconciliationProof(input: ReconciliationProofInput): Reco
     status: "COMMITTED",
     mergeCommitSha: null,
     prNumber: pr?.number ?? null,
-    reason: "Publication D7 retrouvée sur le commit — pas de fusion observée.",
+    reason: `Publication retrouvée sur le commit — pas de fusion observée.${historicalSuffix}`,
     checks,
   };
 }
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-service.ts b/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-service.ts
index 650a44942..024ad9a7d 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-service.ts
@@ -20,7 +20,12 @@ import {
   correlationIdentityCollision,
   gitBlobSha1,
   type ObservedPullRequest,
+  type ReconciliationProvenanceMode,
 } from "./publication-reconciliation-proof";
+import {
+  findHistoricalPublicationTrace,
+  validatePilotHistoricalAttachment,
+} from "./publication-historical-provenance";

 export type PublicationReconciliationInput = {
   pilotId: string;
@@ -39,6 +44,9 @@ export type PublicationReconciliationInput = {
   /** Ignored as authority. Status is derived from GitHub. */
   status?: string | null;
   correlationKey: string;
+  /** nominal = D7 COMPLETED ; historical_reconciled = provenance historique ou confirmation Pilote */
+  reconciliationKind?: ReconciliationProvenanceMode;
+  pilotAttachmentDecisionId?: string | null;
   preview?: boolean;
 };

@@ -68,9 +76,9 @@ function detailKey(raw: string): string | null {
 }

 /**
- * Reattach a publication only when GitHub facts and a completed D7 attempt agree.
- * Does not mutate GitHub. Does not invent a historical mandate.
- * Atlas V2 without a D7 attempt stays blocked (STUDIO_PROVENANCE_NOT_AVAILABLE).
+ * Reattach a publication when GitHub facts and Studio provenance agree.
+ * Nominal: completed D7 attempt on the same commit.
+ * Historical: traces Studio/Github history or an applicable pilot attachment decision — no invented mandate.
  */
 export async function reconcilePublicationRef(
   input: PublicationReconciliationInput,
@@ -234,6 +242,36 @@ export async function reconcilePublicationRef(
     }
   }

+  const provenanceMode: ReconciliationProvenanceMode =
+    input.reconciliationKind ??
+    (matchingEffectAttemptId && attemptCommitMatchesHead ? "nominal" : "historical_reconciled");
+
+  const historicalTrace =
+    provenanceMode === "historical_reconciled"
+      ? await findHistoricalPublicationTrace({
+          pilotId: input.pilotId,
+          projectId: input.projectId,
+          documentId: input.documentId,
+          revisionId: input.revisionId,
+          repositoryId: input.repositoryId,
+          targetPath,
+          headSha,
+        })
+      : null;
+
+  const pilotAttachmentConfirmed = input.pilotAttachmentDecisionId
+    ? await validatePilotHistoricalAttachment({
+        pilotId: input.pilotId,
+        projectId: input.projectId,
+        decisionId: input.pilotAttachmentDecisionId,
+        documentId: input.documentId,
+        revisionId: input.revisionId,
+        repositoryId: input.repositoryId,
+        targetPath,
+        headSha,
+      })
+    : false;
+
   const proof = assessReconciliationProof({
     documentProjectId: doc.projectId,
     expectedProjectId: input.projectId,
@@ -250,9 +288,12 @@ export async function reconcilePublicationRef(
     callerMergeSha: input.mergeCommitSha ?? null,
     matchingEffectAttemptId,
     attemptCommitMatchesHead,
+    provenanceMode,
+    historicalProvenanceEstablished: Boolean(historicalTrace?.established),
+    pilotAttachmentConfirmed,
   });

-  const lockKey = `${input.projectId}:${input.correlationKey}:${input.revisionId}:${targetPath}:${headSha}`;
+  const lockKey = `${input.projectId}:${input.documentId}:${input.revisionId}:${targetPath}:${headSha}`;

   return db.transaction(async (tx) => {
     await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${lockKey}))`);
@@ -309,7 +350,20 @@ export async function reconcilePublicationRef(
       };
     }

-    if (!proof.insert || !proof.status || !matchingEffectAttemptId) {
+    const effectAttemptIdForInsert =
+      provenanceMode === "nominal" || (matchingEffectAttemptId && attemptCommitMatchesHead)
+        ? matchingEffectAttemptId
+        : null;
+    const provenanceReady =
+      provenanceMode === "nominal"
+        ? Boolean(matchingEffectAttemptId && attemptCommitMatchesHead)
+        : Boolean(
+            (matchingEffectAttemptId && attemptCommitMatchesHead) ||
+              historicalTrace?.established ||
+              pilotAttachmentConfirmed,
+          );
+
+    if (!proof.insert || !proof.status || !provenanceReady) {
       return {
         preview: Boolean(input.preview),
         wouldInsert: false,
@@ -352,11 +406,13 @@ export async function reconcilePublicationRef(
       headSha,
       prNumber: proof.prNumber,
       status: proof.status,
-      effectAttemptId: matchingEffectAttemptId,
+      effectAttemptId: effectAttemptIdForInsert,
       detailJson: JSON.stringify({
         reconciliationKey: input.correlationKey,
+        reconciliationKind: provenanceMode,
         reconciledWithoutInventedMandate: true,
-        historicalHumanDecision: "NOT_INVENTED",
+        historicalHumanDecision: pilotAttachmentConfirmed ? input.pilotAttachmentDecisionId : "NOT_INVENTED",
+        historicalTrace: historicalTrace?.sources ?? [],
         publicationBranch: input.publicationBranch ?? null,
         mergeCommitSha: proof.mergeCommitSha,
         callerStatusIgnored: input.status ?? null,
diff --git a/projects/sfia-studio-next/web/tests/unit/git-native-completion.test.ts b/projects/sfia-studio-next/web/tests/unit/git-native-completion.test.ts
index 9e97f9b17..e24b304d6 100644
--- a/projects/sfia-studio-next/web/tests/unit/git-native-completion.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/git-native-completion.test.ts
@@ -62,6 +62,29 @@ describe("reconciliation proof", () => {
     expect(proof.reason).toContain("STUDIO_PROVENANCE_NOT_AVAILABLE");
   });

+  it("allows historical reconciliation with studio traces and null effectAttemptId", () => {
+    const proof = baseProof({
+      matchingEffectAttemptId: null,
+      attemptCommitMatchesHead: false,
+      provenanceMode: "historical_reconciled",
+      historicalProvenanceEstablished: true,
+    });
+    expect(proof.insert).toBe(true);
+    expect(proof.checks.studioEffectAttempt).toBe(false);
+    expect(proof.checks.historicalProvenance).toBe(true);
+  });
+
+  it("allows historical reconciliation via pilot attachment only", () => {
+    const proof = baseProof({
+      matchingEffectAttemptId: null,
+      attemptCommitMatchesHead: false,
+      provenanceMode: "historical_reconciled",
+      pilotAttachmentConfirmed: true,
+    });
+    expect(proof.insert).toBe(true);
+    expect(proof.checks.pilotAttachmentConfirmed).toBe(true);
+  });
+
   it("refuses a declared MERGED status that GitHub did not observe", () => {
     const proof = baseProof({ callerClaimsMerged: true, callerMergeSha: "b".repeat(40) });
     expect(proof.insert).toBe(false);
@@ -119,6 +142,23 @@ describe("reconciliation proof", () => {
 describe("scripted git lifecycle", () => {
   const repo = "octo/completion";

+  it("clears issue body when an empty string is provided", () => {
+    const created = runScriptedNativeGit({
+      pilotId: "p",
+      fullName: repo,
+      operation: "create_issue",
+      params: { title: "Titre", body: "Corps" },
+    });
+    const number = (created.issue as { number: number }).number;
+    const updated = runScriptedNativeGit({
+      pilotId: "p",
+      fullName: repo,
+      operation: "update_issue",
+      params: { number, body: "" },
+    });
+    expect(updated.issue).toMatchObject({ title: "Titre", body: "" });
+  });
+
   it("updates issue labels and assignees without clearing unrelated fields", () => {
     const created = runScriptedNativeGit({
       pilotId: "p",
diff --git a/projects/sfia-studio-next/web/tests/unit/github-actions-zip-logs.test.ts b/projects/sfia-studio-next/web/tests/unit/github-actions-zip-logs.test.ts
index ac79dba13..c2dc96829 100644
--- a/projects/sfia-studio-next/web/tests/unit/github-actions-zip-logs.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/github-actions-zip-logs.test.ts
@@ -32,6 +32,23 @@ describe("extractZipLogExcerpt", () => {
     expect(out.logExcerpt).toContain("tests ok");
   });

+  it("refuses zip entries whose declared uncompressed size exceeds the bound", () => {
+    const name = Buffer.from("bomb.txt", "utf8");
+    const tiny = deflateRawSync(Buffer.from("x", "utf8"));
+    const header = Buffer.alloc(30 + name.length);
+    header.writeUInt32LE(0x04034b50, 0);
+    header.writeUInt16LE(8, 8);
+    header.writeUInt32LE(tiny.length, 18);
+    header.writeUInt32LE(9 * 1024 * 1024, 22);
+    header.writeUInt16LE(name.length, 26);
+    header.writeUInt16LE(0, 28);
+    name.copy(header, 30);
+  const zip = Buffer.concat([header, tiny]);
+    const out = extractZipLogExcerpt(zip);
+    expect(out.archiveExtracted).toBe(true);
+    expect(out.logExcerpt).toBeNull();
+  });
+
   it("does not treat a malformed or oversized archive as a truncated log", () => {
     const malformed = extractZipLogExcerpt(Buffer.from("not-a-zip"));
     expect(malformed.archiveExtracted).toBe(false);
diff --git a/projects/sfia-studio-next/web/tests/unit/github-app-http-encoding.test.ts b/projects/sfia-studio-next/web/tests/unit/github-app-http-encoding.test.ts
new file mode 100644
index 000000000..f7e6001c8
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/github-app-http-encoding.test.ts
@@ -0,0 +1,36 @@
+import { describe, expect, it } from "vitest";
+import {
+  contentsApiPath,
+  encodeGitHubRepoPath,
+  gitRefApiPath,
+  mapGitHubHttpError,
+} from "@/domains/integrations/github-app-auth";
+
+describe("GitHub URL encoding", () => {
+  it("encodes spaces and reserved characters in repository paths", () => {
+    expect(encodeGitHubRepoPath("atlas/architecture/dossier A/v2.md")).toBe(
+      "atlas/architecture/dossier%20A/v2.md",
+    );
+    expect(contentsApiPath("o/r", "docs/atlas/hello world.md")).toBe(
+      "/repos/o/r/contents/docs/atlas/hello%20world.md",
+    );
+  });
+
+  it("encodes branch names with slashes for git refs", () => {
+    expect(gitRefApiPath("o/r", "heads/docs/atlas-initial-publication")).toBe(
+      "/repos/o/r/git/refs/heads/docs%2Fatlas-initial-publication",
+    );
+  });
+});
+
+describe("mapGitHubHttpError semantics", () => {
+  it("preserves HTTP 410 as expired/gone", () => {
+    const err = mapGitHubHttpError(410, "gone");
+    expect(err.httpStatus).toBe(410);
+  });
+
+  it("keeps ambiguous client errors as 409", () => {
+    const err = mapGitHubHttpError(422, "validation");
+    expect(err.httpStatus).toBe(409);
+  });
+});
\ No newline at end of file
```
