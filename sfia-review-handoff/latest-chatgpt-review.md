# Review Pack FULL — Git natives operational macro-lot (cycle 8)

**Date/heure** : 2026-12-17 04:57:14 UTC / 2026-12-17 Europe/Paris
**Cycle** : 8 — Delivery / implémentation · **Profil** Critical · **Typologie** EVOL
**Verdict** : READY FOR MORRIS DEV ACCEPTANCE

## Git Truth

| Champ | Valeur |
| --- | --- |
| Branche | `fix/next-git-native-capabilities` |
| HEAD candidat | `80021dd5275c28fa40a2fffcff6192819fb56b5f` |
| Parent | `9e955ecb71700edbde5788e72d1f98bd0a7ae1cb` |
| Merge-base origin/main | `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4` |
| origin/main | `2f075779b77af35524445ef643998c69caa745c5` |
| Worktree DEV | `/Users/morris/Projects/sfia-wt-next-git-native-capabilities` |
| Build DEV | `qUy2DS68TaRdJwNuaiMkS` |
| Port DEV | 3100 (cwd web tree candidat) |

## Arbitrages Morris appliqués (17/12)

- Publications Studio = `document_publication_refs` via D7 uniquement.
- `publish_document_revision` + réconciliation idempotente sans effet GitHub.
- Cycles de vie Git : delete/move/branch/issue/PR + jobs/logs ZIP.
- Statuts commit : check-runs vs legacy `pending` contextualisés.

## Résultat par axe

### Axe A — ATLAS-011
- Opération `publish_document_revision` → `publication-native-bridge.ts` (prepare/authorize/dispatch D7).
- `put_file` restitue une note : pas d'entrée Publications Studio.
- `POST /api/projects/[projectId]/git/publications/reconcile` + `publication-reconciliation-service.ts` (preview + insert idempotent, `effect_attempt_id` null, vérif contenu distant).

### Axe B — ATLAS-012/013/014
- `delete_file`, `move_file` (Git Data atomique), `delete_branch`, `update_issue`, `update_pull_request` dans `NATIVE_GIT_OPERATIONS` + `github-app-auth.ts`.

### Axe C — ATLAS-015/016
- `list_workflow_run_jobs`, logs ZIP extraits (`github-actions-zip-logs.ts`), `read_workflow_logs` avec `jobId`, offset/limit.

### Axe D — ATLAS-017
- `fetchCommitStatusRemote` : `legacyCombinedPendingWithoutStatuses`, `checkRunsArePrimary`, `interpretationNote`.

## Validations

```
npm run build — PASS
vitest: github-actions-zip-logs, git-native-schema, native-git-operations, github-file-update-and-logs, git-read-hardening-corrective — PASS
```

## RECETTE protection

- Port 3200 : worktree `sfia-wt-git-native-recette-d55b2aca2`, non reconstruit ce cycle.
- Aucune migration / réconciliation Atlas RECETTE.

## Réserves / retests LIVE

- Réconciliation Atlas V2 effective sur données RECETTE : gate distinct.
- Mutations GitHub REAL des nouvelles opérations : retest Atlas N08.
- Labels/assignations issues : hors lot sauf scénario.

## Gates Morris restants

- Réception DEV, push branche projet, PR, livraison RECETTE, réconciliation RECETTE.

## Diff stat (9e955ecb71700edbde5788e72d1f98bd0a7ae1cb..80021dd5275c28fa40a2fffcff6192819fb56b5f)

```
 .../construction/delivery-history.md               |   6 +-
 .../2026-12-16-git-natif-permissions-github.md     |   8 +
 .../git/publications/reconcile/route.ts            |  37 +++
 .../src/domains/conversation/git-native-tool.ts    |  76 ++++-
 .../integrations/github-actions-zip-logs.ts        | 153 +++++++++
 .../src/domains/integrations/github-app-auth.ts    | 367 ++++++++++++++++++++-
 .../src/domains/integrations/github-provider.ts    |   3 +
 .../domains/integrations/native-git-operations.ts  | 178 +++++++++-
 .../integrations/publication-native-bridge.ts      |  85 +++++
 .../publication-reconciliation-service.ts          | 234 +++++++++++++
 .../src/domains/integrations/resource-service.ts   |   3 +
 .../integrations/scripted-github-provider.ts       |   4 +
 .../web/tests/unit/github-actions-zip-logs.test.ts |  34 ++
 13 files changed, 1157 insertions(+), 31 deletions(-)

```

## Patch intégral

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 3dc98de6a..ec5ad9a99 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 16/12/2026 — restauration conversationnelle Nora
+## ÉTAT COURANT — 17/12/2026 — fiabilisation Git natives (macro-lot cycle 8)
+
+delivery_id GIT-NATIVE-OPERATIONAL-COMPLETENESS-20261217. Branche locale `fix/next-git-native-capabilities` (parent `9e955ecb7`). Axes A–D : pont D7 `publish_document_revision`, réconciliation Publications (`POST …/git/publications/reconcile`), opérations `delete_file` / `move_file` / `delete_branch` / `update_issue` / `update_pull_request` / `list_workflow_run_jobs`, logs Actions ZIP extraits, restitution statuts commit enrichie. Qualification : tests unitaires ciblés PASS, `next build` PASS. **DEV uniquement** — livraison `:3100` sur SHA candidat local ; **RECETTE :3200 inchangée** (pas de migration, pas de réconciliation Atlas effective). Handoff L3 `sfia/review-handoff`. NO RELEASE. READY FOR MORRIS DEV ACCEPTANCE.
+
+## ÉTAT HISTORIQUE — 16/12/2026 — restauration conversationnelle Nora

 delivery_id GIT-NATIVE-CONVERSATION-RESTORE-20261216. Cause : `git_native` déclarait `payload` comme objet libre (`z.record` / `z.unknown`). Le SDK refuse ce schéma en mode strict avant l'appel fournisseur (`additionalProperties: false`). Le tour tombe en `UNKNOWN` et l'interface disait « interrompue ». Correction : paramètres explicites nullables. Un échec `UNKNOWN` ou `FAILED` sans texte n'est plus libellé comme une interruption. Preuve fournisseur : deux tours `gpt-6-luna` avec l'outil exposé, réponse `ok`. RECETTE et DEV à reconstruire sur ce SHA. NO RELEASE.

diff --git a/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md b/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md
index a6dcfaec9..3eddcd4d8 100644
--- a/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md
+++ b/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md
@@ -18,3 +18,11 @@ Studio ne conserve pas `STUDIO_GITHUB_ALLOW_MUTATIONS`, ni d'allowlist READ/WRIT
 Les décisions historiques ML4 ne sont pas réécrites. Ce document les supplante pour le fonctionnement nominal.

 Profil GitHub App inchangé (Contents, Pull requests, Actions, Workflows, Issues en écriture ; Administration, Checks, Commit statuses, Deployments, Metadata en lecture).
+
+## Arbitrages Morris — 17/12/2026 (cycle 8 EVOL)
+
+- **Publications Studio** : l'onglet ne liste que les documents internes effectivement publiés via le propriétaire D7 (`document_publication_refs`). Les fichiers Git génériques (`git_native` / `put_file` seul) n'y figurent pas.
+- **Publication documentaire** : `publish_document_revision` dans `git_native` réutilise `preparePublication` / `authorizePublication` / `dispatchPublication` ; pas de second index.
+- **Réconciliation Atlas V2** : rattachement DB idempotent sans nouveau commit GitHub ; `effect_attempt_id` nul autorisé avec provenance explicite ; exécution RECETTE soumise à un gate distinct.
+- **Cycles de vie Git** : suppression fichier, déplacement atomique (Git Data), suppression de branche, mise à jour issue/PR, jobs/steps Actions, extraction bornée des logs ZIP.
+- **Statuts de commit** : check-runs et combined legacy distingués ; `pending` legacy sans statuts détaillés n'est pas une preuve de blocage.
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/git/publications/reconcile/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/git/publications/reconcile/route.ts
new file mode 100644
index 000000000..407dbe111
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/git/publications/reconcile/route.ts
@@ -0,0 +1,37 @@
+import { NextResponse } from "next/server";
+import { reconcilePublicationRef } from "@/domains/integrations/publication-reconciliation-service";
+import { requireStudioSession } from "@/domains/identity/session";
+import { studioErrorResponse } from "@/lib/http-errors";
+
+export async function POST(req: Request, ctx: { params: Promise<{ projectId: string }> }) {
+  try {
+    const session = await requireStudioSession();
+    const { projectId } = await ctx.params;
+    const body = (await req.json()) as Record<string, unknown>;
+    const result = await reconcilePublicationRef({
+      pilotId: session.pilotId,
+      projectId,
+      documentId: String(body.documentId ?? ""),
+      revisionId: String(body.revisionId ?? ""),
+      repositoryId: String(body.repositoryId ?? ""),
+      repositoryFullName: String(body.repositoryFullName ?? ""),
+      targetPath: String(body.targetPath ?? ""),
+      targetBranch: String(body.targetBranch ?? "main"),
+      headSha: String(body.headSha ?? ""),
+      baseSha: typeof body.baseSha === "string" ? body.baseSha : null,
+      publicationBranch: typeof body.publicationBranch === "string" ? body.publicationBranch : null,
+      prNumber: typeof body.prNumber === "number" ? body.prNumber : null,
+      mergeCommitSha: typeof body.mergeCommitSha === "string" ? body.mergeCommitSha : null,
+      status:
+        body.status === "MERGED" || body.status === "PR_OPEN" || body.status === "PUBLISHED"
+          ? body.status
+          : undefined,
+      correlationKey: String(body.correlationKey ?? ""),
+      preview: body.preview === true,
+    });
+    return NextResponse.json(result);
+  } catch (e) {
+    const mapped = studioErrorResponse(e);
+    return NextResponse.json(mapped.body, { status: mapped.status });
+  }
+}
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
index 5e6089cde..0a3579863 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
@@ -3,6 +3,7 @@ import { defineObservedReadTool } from "./activity-purpose";
 import { NATIVE_GIT_OPERATIONS } from "@/domains/integrations/native-git-operations";
 import { resolveGitHubProvider } from "@/domains/integrations/github-provider";
 import { listProjectGitSources } from "@/domains/integrations/resource-service";
+import { publishDocumentRevisionThroughD7 } from "@/domains/integrations/publication-native-bridge";
 import type { GitToolScope } from "./git-read-tools";

 export const GIT_NATIVE_TOOL = "git_native" as const;
@@ -28,6 +29,17 @@ export const gitNativeParameterSchema = z.object({
   workflow: z.string().nullable(),
   ref: z.string().nullable(),
   runId: z.number().nullable(),
+  documentId: z.string().nullable(),
+  revisionId: z.string().nullable(),
+  mandateStatement: z.string().nullable(),
+  correlationKey: z.string().nullable(),
+  destPath: z.string().nullable(),
+  contentSha: z.string().nullable(),
+  issueState: z.string().nullable(),
+  jobId: z.number().nullable(),
+  logOffset: z.number().nullable(),
+  logLimit: z.number().nullable(),
+  preferJobName: z.string().nullable(),
 });

 function paramsFrom(args: z.infer<typeof gitNativeParameterSchema>): Record<string, unknown> {
@@ -49,13 +61,23 @@ function paramsFrom(args: z.infer<typeof gitNativeParameterSchema>): Record<stri
     workflow: args.workflow,
     ref: args.ref,
     runId: args.runId,
+    documentId: args.documentId,
+    revisionId: args.revisionId,
+    mandateStatement: args.mandateStatement,
+    correlationKey: args.correlationKey,
+    destPath: args.destPath,
+    contentSha: args.contentSha,
+    issueState: args.issueState,
+    jobId: args.jobId,
+    logOffset: args.logOffset,
+    logLimit: args.logLimit,
+    preferJobName: args.preferJobName,
   };
 }

 /**
  * One Nora tool, one operation enum. Branch, file, PR and merge use the
- * existing provider mutations. The rest use nativeGit. No documentary
- * publication is required.
+ * existing provider mutations when applicable. Document publications use D7.
  */
 export function buildNoraGitNativeTool(scope: GitToolScope) {
   return defineObservedReadTool({
@@ -64,10 +86,11 @@ export function buildNoraGitNativeTool(scope: GitToolScope) {
       "Opération Git native sur un dépôt rattaché au projet. " +
       "GitHub applique les permissions. Ne pas inventer un succès si le statut n'est pas AVAILABLE. " +
       `Opérations: ${NATIVE_GIT_OPERATIONS.join(", ")}. ` +
-      "create_branch: branch + fromSha. put_file: path, branch, message, content. " +
+      "Publication document interne Studio: publish_document_revision (D7) — put_file ne crée pas l'onglet Publications Studio. " +
+      "create_branch: branch + fromSha. put_file/delete_file/move_file: path, branch, message (+ contentSha pour delete, destPath pour move). " +
+      "delete_branch: branch. update_issue/update_pull_request: number/prNumber, title, body, issueState open|closed. " +
       "create_pull_request: title, head, base, body. merge_pull_request: prNumber, expectedHeadSha. " +
-      "comment_pull_request / review_pull_request: prNumber, body. " +
-      "Issues: title, body, number. Actions: workflow, ref, runId.",
+      "Actions: workflow, ref, runId, jobId, logOffset, logLimit, preferJobName.",
     parameters: gitNativeParameterSchema,
     execute: async (args) => {
       const sources = await listProjectGitSources(scope.pilotId, scope.projectId);
@@ -83,6 +106,39 @@ export function buildNoraGitNativeTool(scope: GitToolScope) {
       }
       const provider = resolveGitHubProvider();
       const params = paramsFrom(args);
+
+      if (args.operation === "publish_document_revision") {
+        const documentId = args.documentId?.trim();
+        const revisionId = args.revisionId?.trim();
+        const targetPath = args.path?.trim();
+        const targetBranch =
+          args.branch?.trim() || source.defaultBranch?.trim() || "main";
+        if (!documentId || !revisionId || !targetPath) {
+          return {
+            status: "INVALID_REQUEST" as const,
+            operation: args.operation,
+            reason: "documentId, revisionId et path requis",
+          };
+        }
+        const correlationKey =
+          args.correlationKey?.trim() ||
+          `git-native:${documentId}:${revisionId}:${targetPath}`;
+        const outcome = await publishDocumentRevisionThroughD7({
+          pilotId: scope.pilotId,
+          projectId: scope.projectId,
+          documentId,
+          revisionId,
+          repositoryId: source.repositoryId,
+          targetPath,
+          targetBranch,
+          publicationBranch: args.head,
+          correlationKey,
+          mandateStatement: args.mandateStatement,
+          dispatch: Boolean(args.mandateStatement?.trim()),
+        });
+        return { operation: args.operation, ...outcome, status: "AVAILABLE" as const };
+      }
+
       if (args.operation === "create_branch") {
         const created = await provider.createBranch(
           scope.pilotId,
@@ -102,7 +158,13 @@ export function buildNoraGitNativeTool(scope: GitToolScope) {
           content: String(params.content ?? ""),
           expectedHeadSha: typeof params.expectedHeadSha === "string" ? params.expectedHeadSha : undefined,
         });
-        return { status: "AVAILABLE" as const, operation: args.operation, ...written };
+        return {
+          status: "AVAILABLE" as const,
+          operation: args.operation,
+          ...written,
+          publicationStudioNote:
+            "Aucune entrée Publications Studio — utiliser publish_document_revision pour un document interne.",
+        };
       }
       if (args.operation === "create_pull_request") {
         const pr = await provider.createPullRequest({
@@ -133,4 +195,4 @@ export function buildNoraGitNativeTool(scope: GitToolScope) {
       });
     },
   });
-}
+}
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-actions-zip-logs.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-actions-zip-logs.ts
new file mode 100644
index 000000000..2a8a69f30
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-actions-zip-logs.ts
@@ -0,0 +1,153 @@
+import { inflateRawSync } from "node:zlib";
+
+const MAX_ARCHIVE_BYTES = 12 * 1024 * 1024;
+const MAX_ENTRY_COUNT = 200;
+const MAX_UNCOMPRESSED_PER_ENTRY = 512 * 1024;
+const MAX_TOTAL_UNCOMPRESSED = 2 * 1024 * 1024;
+
+export type ZipLogExtraction = {
+  archiveReceived: true;
+  archiveExtracted: boolean;
+  selectedEntry: string | null;
+  logExcerpt: string | null;
+  truncated: boolean;
+  byteLength: number;
+  extractionNote: string;
+};
+
+function safeEntryPath(raw: string): string | null {
+  const norm = raw.replace(/\\/g, "/");
+  if (norm.includes("..") || norm.startsWith("/")) return null;
+  return norm;
+}
+
+/**
+ * Bounded plaintext extraction from a GitHub Actions log ZIP.
+ * Treats content as untrusted external data.
+ */
+export function extractZipLogExcerpt(
+  bytes: Buffer,
+  input?: {
+    preferJobName?: string | null;
+    preferPathSubstring?: string | null;
+    offset?: number;
+    limit?: number;
+  },
+): ZipLogExtraction {
+  const byteLength = bytes.length;
+  if (byteLength === 0 || byteLength > MAX_ARCHIVE_BYTES) {
+    return {
+      archiveReceived: true,
+      archiveExtracted: false,
+      selectedEntry: null,
+      logExcerpt: null,
+      truncated: false,
+      byteLength,
+      extractionNote:
+        byteLength === 0
+          ? "Archive vide — aucun extrait."
+          : "Archive trop volumineuse — extraction refusée.",
+    };
+  }
+
+  const offset = Math.max(0, input?.offset ?? 0);
+  const limit = Math.min(Math.max(1, input?.limit ?? 4_000), 16_000);
+  const preferJob = input?.preferJobName?.trim().toLowerCase() || "";
+  const preferSub = input?.preferPathSubstring?.trim().toLowerCase() || "";
+
+  type Candidate = { path: string; text: string; score: number };
+  const candidates: Candidate[] = [];
+  let pos = 0;
+  let entryCount = 0;
+  let totalUncompressed = 0;
+
+  while (pos + 30 <= bytes.length) {
+    if (bytes[pos] !== 0x50 || bytes[pos + 1] !== 0x4b || bytes[pos + 2] !== 0x03 || bytes[pos + 3] !== 0x04) {
+      break;
+    }
+    entryCount += 1;
+    if (entryCount > MAX_ENTRY_COUNT) {
+      return {
+        archiveReceived: true,
+        archiveExtracted: false,
+        selectedEntry: null,
+        logExcerpt: null,
+        truncated: false,
+        byteLength,
+        extractionNote: "Trop d'entrées dans l'archive — extraction bornée refusée.",
+      };
+    }
+
+    const compression = bytes.readUInt16LE(pos + 8);
+    const compressedSize = bytes.readUInt32LE(pos + 18);
+    const uncompressedSize = bytes.readUInt32LE(pos + 22);
+    const nameLen = bytes.readUInt16LE(pos + 26);
+    const extraLen = bytes.readUInt16LE(pos + 28);
+    const headerEnd = pos + 30 + nameLen + extraLen;
+    if (headerEnd > bytes.length) break;
+
+    const nameRaw = bytes.subarray(pos + 30, pos + 30 + nameLen).toString("utf8");
+    const path = safeEntryPath(nameRaw);
+    const dataStart = headerEnd;
+    const dataEnd = dataStart + compressedSize;
+    if (dataEnd > bytes.length) break;
+
+    if (
+      path &&
+      uncompressedSize <= MAX_UNCOMPRESSED_PER_ENTRY &&
+      totalUncompressed + uncompressedSize <= MAX_TOTAL_UNCOMPRESSED
+    ) {
+      const compressed = bytes.subarray(dataStart, dataEnd);
+      let text: string | null = null;
+      try {
+        if (compression === 0) {
+          text = compressed.toString("utf8");
+        } else if (compression === 8) {
+          text = inflateRawSync(compressed).toString("utf8");
+        }
+      } catch {
+        text = null;
+      }
+      if (text != null && text.length > 0) {
+        totalUncompressed += text.length;
+        const lower = path.toLowerCase();
+        let score = lower.endsWith(".txt") ? 10 : lower.endsWith(".log") ? 8 : 0;
+        if (preferJob && lower.includes(preferJob)) score += 20;
+        if (preferSub && lower.includes(preferSub)) score += 12;
+        if (lower.includes("job")) score += 2;
+        candidates.push({ path, text, score });
+      }
+    }
+
+    pos = dataEnd;
+  }
+
+  if (candidates.length === 0) {
+    return {
+      archiveReceived: true,
+      archiveExtracted: true,
+      selectedEntry: null,
+      logExcerpt: null,
+      truncated: false,
+      byteLength,
+      extractionNote: "Archive reçue — aucun fichier texte exploitable extrait.",
+    };
+  }
+
+  candidates.sort((a, b) => b.score - a.score || a.path.localeCompare(b.path));
+  const chosen = candidates[0]!;
+  const slice = chosen.text.slice(offset, offset + limit);
+  const truncated = offset + limit < chosen.text.length;
+
+  return {
+    archiveReceived: true,
+    archiveExtracted: true,
+    selectedEntry: chosen.path,
+    logExcerpt: slice,
+    truncated,
+    byteLength,
+    extractionNote: truncated
+      ? "Extrait partiel — poursuivre avec offset si nécessaire."
+      : "Extrait borné — contenu externe non fiable.",
+  };
+}
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
index c18e146b1..501c7a76b 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
@@ -5,6 +5,7 @@ import {
   type GitHubAppLoadedCredentials,
   parseFullName,
 } from "./github-app-config";
+import { extractZipLogExcerpt } from "./github-actions-zip-logs";

 export type GitHubAppIdentity = {
   id: number;
@@ -655,53 +656,366 @@ export async function createFileContents(input: {
   return { commitSha, contentSha: contentSha ?? commitSha };
 }

-/** GitHub returns 302 then a zip archive, or sometimes plain text. */
-export async function readWorkflowRunLogs(input: {
+/** Delete a file on a branch (Contents API — requires blob sha). */
+export async function deleteFileContents(input: {
+  token: string;
+  fullName: string;
+  path: string;
+  branch: string;
+  message: string;
+  contentSha: string;
+  fetchImpl?: GitHubFetch;
+}): Promise<{ commitSha: string }> {
+  const fetchImpl = input.fetchImpl ?? fetch;
+  const { owner, name } = parseFullName(input.fullName);
+  const branch = input.branch.replace(/^refs\/heads\//, "");
+  const path = input.path.replace(/^\/+/, "");
+  if (!/^[0-9a-f]{40}$/i.test(input.contentSha)) {
+    throw new StudioError("INVALID_REQUEST", "contentSha invalide pour suppression", { httpStatus: 400 });
+  }
+  const raw = await ghJson<{ commit?: { sha?: string } }>(
+    fetchImpl,
+    `/repos/${owner}/${name}/contents/${path}`,
+    {
+      method: "DELETE",
+      headers: {
+        Authorization: `Bearer ${input.token}`,
+        "Content-Type": "application/json",
+      },
+      body: JSON.stringify({
+        message: input.message,
+        sha: input.contentSha,
+        branch,
+      }),
+    },
+  );
+  const commitSha = raw.commit?.sha;
+  if (!commitSha || !/^[0-9a-f]{40}$/i.test(commitSha)) {
+    throw new StudioError("AMBIGUOUS", "Commit SHA illisible après suppression", { httpStatus: 409 });
+  }
+  return { commitSha };
+}
+
+/** Delete a branch ref. GitHub may refuse protected branches. */
+export async function deleteGitRef(input: {
+  token: string;
+  fullName: string;
+  branch: string;
+  fetchImpl?: GitHubFetch;
+}): Promise<{ deleted: boolean; ref: string }> {
+  const fetchImpl = input.fetchImpl ?? fetch;
+  const { owner, name } = parseFullName(input.fullName);
+  const branch = input.branch.replace(/^refs\/heads\//, "");
+  const ref = `heads/${branch}`;
+  await ghJson<unknown>(fetchImpl, `/repos/${owner}/${name}/git/refs/${ref}`, {
+    method: "DELETE",
+    headers: { Authorization: `Bearer ${input.token}` },
+  });
+  return { deleted: true, ref: `refs/heads/${branch}` };
+}
+
+/** Atomic move/rename via Git Data API (single commit). */
+export async function moveFileAtomic(input: {
+  token: string;
+  fullName: string;
+  branch: string;
+  fromPath: string;
+  toPath: string;
+  message: string;
+  fetchImpl?: GitHubFetch;
+}): Promise<{ commitSha: string; headSha: string }> {
+  const fetchImpl = input.fetchImpl ?? fetch;
+  const { owner, name } = parseFullName(input.fullName);
+  const branch = input.branch.replace(/^refs\/heads\//, "");
+  const fromPath = input.fromPath.replace(/^\/+/, "");
+  const toPath = input.toPath.replace(/^\/+/, "");
+  if (fromPath === toPath) {
+    throw new StudioError("INVALID_REQUEST", "Chemins source et destination identiques", { httpStatus: 400 });
+  }
+
+  const headSha = await fetchRefSha(input.token, input.fullName, branch, fetchImpl);
+  const source = await ghJson<{ sha?: string; content?: string }>(
+    fetchImpl,
+    `/repos/${owner}/${name}/contents/${fromPath}?ref=${encodeURIComponent(branch)}`,
+    { method: "GET", headers: { Authorization: `Bearer ${input.token}` } },
+  );
+  if (!source.sha) {
+    throw new StudioError("NOT_FOUND", "Fichier source introuvable", { httpStatus: 404 });
+  }
+  try {
+    await ghJson(
+      fetchImpl,
+      `/repos/${owner}/${name}/contents/${toPath}?ref=${encodeURIComponent(branch)}`,
+      { method: "GET", headers: { Authorization: `Bearer ${input.token}` } },
+    );
+    throw new StudioError("CONFLICT", "Destination déjà occupée — refus d'écrasement implicite", {
+      httpStatus: 409,
+    });
+  } catch (e) {
+    if (e instanceof StudioError && e.code !== "NOT_FOUND") throw e;
+  }
+
+  const headCommit = await ghJson<{ tree?: { sha?: string } }>(
+    fetchImpl,
+    `/repos/${owner}/${name}/git/commits/${headSha}`,
+    { method: "GET", headers: { Authorization: `Bearer ${input.token}` } },
+  );
+  const baseTree = headCommit.tree?.sha;
+  if (!baseTree) {
+    throw new StudioError("AMBIGUOUS", "Arbre Git parent illisible", { httpStatus: 409 });
+  }
+
+  const tree = await ghJson<{ sha?: string }>(fetchImpl, `/repos/${owner}/${name}/git/trees`, {
+    method: "POST",
+    headers: {
+      Authorization: `Bearer ${input.token}`,
+      "Content-Type": "application/json",
+    },
+    body: JSON.stringify({
+      base_tree: baseTree,
+      tree: [
+        { path: toPath, mode: "100644", type: "blob", sha: source.sha },
+        { path: fromPath, mode: "100644", type: "blob", sha: null },
+      ],
+    }),
+  });
+  if (!tree.sha) {
+    throw new StudioError("AMBIGUOUS", "Arbre Git cible illisible", { httpStatus: 409 });
+  }
+
+  const commit = await ghJson<{ sha?: string }>(fetchImpl, `/repos/${owner}/${name}/git/commits`, {
+    method: "POST",
+    headers: {
+      Authorization: `Bearer ${input.token}`,
+      "Content-Type": "application/json",
+    },
+    body: JSON.stringify({
+      message: input.message,
+      tree: tree.sha,
+      parents: [headSha],
+    }),
+  });
+  const commitSha = commit.sha;
+  if (!commitSha) {
+    throw new StudioError("AMBIGUOUS", "Commit de déplacement illisible", { httpStatus: 409 });
+  }
+
+  await ghJson(fetchImpl, `/repos/${owner}/${name}/git/refs/heads/${branch}`, {
+    method: "PATCH",
+    headers: {
+      Authorization: `Bearer ${input.token}`,
+      "Content-Type": "application/json",
+    },
+    body: JSON.stringify({ sha: commitSha, force: false }),
+  });
+
+  return { commitSha, headSha: commitSha };
+}
+
+export async function updateIssueRemote(input: {
+  token: string;
+  fullName: string;
+  number: number;
+  title?: string;
+  body?: string;
+  state?: "open" | "closed";
+  fetchImpl?: GitHubFetch;
+}): Promise<Record<string, unknown>> {
+  const fetchImpl = input.fetchImpl ?? fetch;
+  const { owner, name } = parseFullName(input.fullName);
+  const payload: Record<string, string> = {};
+  if (input.title != null) payload.title = input.title;
+  if (input.body != null) payload.body = input.body;
+  if (input.state != null) payload.state = input.state;
+  return (
+    (await ghJson<Record<string, unknown>>(fetchImpl, `/repos/${owner}/${name}/issues/${input.number}`, {
+      method: "PATCH",
+      headers: {
+        Authorization: `Bearer ${input.token}`,
+        "Content-Type": "application/json",
+      },
+      body: JSON.stringify(payload),
+    })) ?? {}
+  );
+}
+
+export async function updatePullRequestRemote(input: {
+  token: string;
+  fullName: string;
+  prNumber: number;
+  title?: string;
+  body?: string;
+  state?: "open" | "closed";
+  fetchImpl?: GitHubFetch;
+}): Promise<Record<string, unknown>> {
+  const fetchImpl = input.fetchImpl ?? fetch;
+  const { owner, name } = parseFullName(input.fullName);
+  const payload: Record<string, string> = {};
+  if (input.title != null) payload.title = input.title;
+  if (input.body != null) payload.body = input.body;
+  if (input.state != null) payload.state = input.state;
+  return (
+    (await ghJson<Record<string, unknown>>(
+      fetchImpl,
+      `/repos/${owner}/${name}/pulls/${input.prNumber}`,
+      {
+        method: "PATCH",
+        headers: {
+          Authorization: `Bearer ${input.token}`,
+          "Content-Type": "application/json",
+        },
+        body: JSON.stringify(payload),
+      },
+    )) ?? {}
+  );
+}
+
+export async function listWorkflowRunJobsRemote(input: {
   token: string;
   fullName: string;
   runId: number;
   fetchImpl?: GitHubFetch;
 }): Promise<{
-  format: "zip" | "text";
-  byteLength: number;
-  logExcerpt: string | null;
-  truncated: boolean;
+  jobs: Array<{
+    id: number;
+    name: string;
+    status: string;
+    conclusion: string | null;
+    startedAt: string | null;
+    completedAt: string | null;
+    steps: Array<{
+      name: string;
+      status: string;
+      conclusion: string | null;
+      number: number;
+    }>;
+  }>;
+  incompleteCoverage: boolean;
 }> {
   const fetchImpl = input.fetchImpl ?? fetch;
   const { owner, name } = parseFullName(input.fullName);
+  const raw = await ghJson<{
+    total_count?: number;
+    jobs?: Array<{
+      id?: number;
+      name?: string;
+      status?: string;
+      conclusion?: string | null;
+      started_at?: string | null;
+      completed_at?: string | null;
+      steps?: Array<{
+        name?: string;
+        status?: string;
+        conclusion?: string | null;
+        number?: number;
+      }>;
+    }>;
+  }>(fetchImpl, `/repos/${owner}/${name}/actions/runs/${input.runId}/jobs?per_page=30`, {
+    method: "GET",
+    headers: { Authorization: `Bearer ${input.token}` },
+  });
+  const all = raw.jobs ?? [];
+  const total = typeof raw.total_count === "number" ? raw.total_count : all.length;
+  const jobs = all.map((j) => ({
+    id: j.id ?? 0,
+    name: j.name ?? "",
+    status: j.status ?? "unknown",
+    conclusion: j.conclusion ?? null,
+    startedAt: j.started_at ?? null,
+    completedAt: j.completed_at ?? null,
+    steps: (j.steps ?? []).map((s) => ({
+      name: s.name ?? "",
+      status: s.status ?? "unknown",
+      conclusion: s.conclusion ?? null,
+      number: s.number ?? 0,
+    })),
+  }));
+  return { jobs, incompleteCoverage: total > jobs.length };
+}
+
+async function fetchActionsLogBytes(input: {
+  token: string;
+  urlPath: string;
+  fetchImpl: GitHubFetch;
+}): Promise<Buffer> {
   const headers = {
     Accept: "application/vnd.github+json",
     Authorization: `Bearer ${input.token}`,
     "X-GitHub-Api-Version": "2022-11-28",
     "User-Agent": "sfia-studio-next-dev-d9",
   };
-  let response = await fetchImpl(
-    `${API}/repos/${owner}/${name}/actions/runs/${input.runId}/logs`,
-    { method: "GET", redirect: "manual", headers },
-  );
+  let response = await input.fetchImpl(`${API}${input.urlPath}`, {
+    method: "GET",
+    redirect: "manual",
+    headers,
+  });
   if (response.status === 301 || response.status === 302 || response.status === 307) {
     const location = response.headers.get("location");
     if (!location) {
       throw new StudioError("AMBIGUOUS", "Redirection de logs Actions sans cible", { httpStatus: 409 });
     }
-    response = await fetchImpl(location, { method: "GET", redirect: "follow" });
+    response = await input.fetchImpl(location, { method: "GET", redirect: "follow" });
   }
   if (!response.ok) {
     throw mapGitHubHttpError(response.status, await response.text());
   }
-  const bytes = Buffer.from(await response.arrayBuffer());
-  const type = (response.headers.get("content-type") ?? "").toLowerCase();
-  const isZip = type.includes("zip") || (bytes[0] === 0x50 && bytes[1] === 0x4b);
+  return Buffer.from(await response.arrayBuffer());
+}
+
+/** GitHub returns 302 then a zip archive, or sometimes plain text. */
+export async function readWorkflowRunLogs(input: {
+  token: string;
+  fullName: string;
+  runId: number;
+  jobId?: number | null;
+  preferJobName?: string | null;
+  logOffset?: number;
+  logLimit?: number;
+  fetchImpl?: GitHubFetch;
+}): Promise<{
+  format: "zip" | "text";
+  byteLength: number;
+  logExcerpt: string | null;
+  truncated: boolean;
+  archiveExtracted?: boolean;
+  selectedEntry?: string | null;
+  extractionNote?: string;
+}> {
+  const fetchImpl = input.fetchImpl ?? fetch;
+  const { owner, name } = parseFullName(input.fullName);
+  const path =
+    input.jobId && input.jobId > 0
+      ? `/repos/${owner}/${name}/actions/jobs/${input.jobId}/logs`
+      : `/repos/${owner}/${name}/actions/runs/${input.runId}/logs`;
+  const bytes = await fetchActionsLogBytes({ token: input.token, urlPath: path, fetchImpl });
+  const isZip = bytes[0] === 0x50 && bytes[1] === 0x4b;
   if (isZip) {
-    return { format: "zip", byteLength: bytes.length, logExcerpt: null, truncated: true };
+    const extracted = extractZipLogExcerpt(bytes, {
+      preferJobName: input.preferJobName,
+      offset: input.logOffset,
+      limit: input.logLimit,
+    });
+    return {
+      format: "zip",
+      byteLength: bytes.length,
+      logExcerpt: extracted.logExcerpt,
+      truncated: extracted.truncated,
+      archiveExtracted: extracted.archiveExtracted,
+      selectedEntry: extracted.selectedEntry,
+      extractionNote: extracted.extractionNote,
+    };
   }
   const text = bytes.toString("utf8");
-  const excerpt = text.slice(0, 4_000);
+  const offset = Math.max(0, input.logOffset ?? 0);
+  const limit = Math.min(Math.max(1, input.logLimit ?? 4_000), 16_000);
+  const excerpt = text.slice(offset, offset + limit);
   return {
     format: "text",
     byteLength: bytes.length,
     logExcerpt: excerpt,
-    truncated: text.length > excerpt.length,
+    truncated: offset + limit < text.length,
+    archiveExtracted: true,
+    extractionNote: "Logs texte — contenu externe non fiable.",
   };
 }

@@ -1134,6 +1448,9 @@ export async function fetchCommitStatusRemote(input: {
   matchedCheckCount: number;
   statusCoverage: "COMPLETE" | "PARTIAL" | "DENIED" | "UNAVAILABLE";
   statusNote: string;
+  legacyCombinedPendingWithoutStatuses: boolean;
+  checkRunsArePrimary: boolean;
+  interpretationNote: string;
 }> {
   const fetchImpl = input.fetchImpl ?? fetch;
   const bound = Math.max(1, Math.min(input.checkBound ?? 30, 60));
@@ -1254,6 +1571,19 @@ export async function fetchCommitStatusRemote(input: {
     statusCoverage = statusCoverage === "DENIED" ? "DENIED" : "PARTIAL";
   }

+  const legacyCombinedPendingWithoutStatuses =
+    (combinedState ?? "").toLowerCase() === "pending" && combinedStatuses.length === 0;
+  const checkRunsArePrimary = checkRuns.length > 0;
+  let interpretationNote =
+    "Check-runs et combined status legacy sont des signaux distincts. mergeable ≠ autorisation Pilote.";
+  if (legacyCombinedPendingWithoutStatuses && checkRunsArePrimary) {
+    interpretationNote +=
+      " Combined legacy `pending` sans statuts détaillés — ne pas le traiter comme preuve de blocage si les check-runs récents sont observables.";
+  } else if (legacyCombinedPendingWithoutStatuses) {
+    interpretationNote +=
+      " Combined legacy `pending` sans statuts — information insuffisante pour conclure à un blocage.";
+  }
+
   return {
     combinedState,
     combinedStatuses,
@@ -1262,6 +1592,9 @@ export async function fetchCommitStatusRemote(input: {
     matchedCheckCount,
     statusCoverage,
     statusNote,
+    legacyCombinedPendingWithoutStatuses,
+    checkRunsArePrimary,
+    interpretationNote,
   };
 }

diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts
index a24d2e9b7..be8fdb287 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts
@@ -226,6 +226,9 @@ export interface GitHubProvider {
     matchedCheckCount: number;
     statusCoverage: "COMPLETE" | "PARTIAL" | "DENIED" | "UNAVAILABLE";
     statusNote: string;
+    legacyCombinedPendingWithoutStatuses: boolean;
+    checkRunsArePrimary: boolean;
+    interpretationNote: string;
   }>;
   /** Issues, reviews, Actions, deployments — GitHub remains the permission authority. */
   nativeGit(input: {
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/native-git-operations.ts b/projects/sfia-studio-next/web/src/domains/integrations/native-git-operations.ts
index 7f955360a..660f84220 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/native-git-operations.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/native-git-operations.ts
@@ -1,18 +1,35 @@
 import { parseFullName } from "./github-app-config";
-import { ghJson, readWorkflowRunLogs, type GitHubFetch } from "./github-app-auth";
+import {
+  deleteFileContents,
+  deleteGitRef,
+  ghJson,
+  listWorkflowRunJobsRemote,
+  moveFileAtomic,
+  readWorkflowRunLogs,
+  updateIssueRemote,
+  updatePullRequestRemote,
+  type GitHubFetch,
+} from "./github-app-auth";

 export const NATIVE_GIT_OPERATIONS = [
   "create_branch",
   "put_file",
+  "delete_file",
+  "move_file",
+  "delete_branch",
+  "publish_document_revision",
   "create_pull_request",
   "merge_pull_request",
+  "update_pull_request",
   "comment_pull_request",
   "review_pull_request",
   "list_issues",
   "create_issue",
+  "update_issue",
   "comment_issue",
   "list_workflows",
   "list_workflow_runs",
+  "list_workflow_run_jobs",
   "read_workflow_logs",
   "list_artifacts",
   "dispatch_workflow",
@@ -32,10 +49,12 @@ export type NativeGitInput = {
 };

 type ScriptedRepo = {
-  issues: Array<{ number: number; title: string; body: string; comments: string[] }>;
+  issues: Array<{ number: number; title: string; body: string; state: string; comments: string[] }>;
   prComments: Array<{ prNumber: number; body: string }>;
   reviews: Array<{ prNumber: number; body: string; event: string }>;
   runs: Array<{ id: number; status: string; conclusion: string | null }>;
+  files: Map<string, string>;
+  branches: Set<string>;
 };

 const scripted = new Map<string, ScriptedRepo>();
@@ -44,7 +63,14 @@ function bucket(fullName: string): ScriptedRepo {
   const key = fullName.toLowerCase();
   let row = scripted.get(key);
   if (!row) {
-    row = { issues: [], prComments: [], reviews: [], runs: [{ id: 1, status: "completed", conclusion: "success" }] };
+    row = {
+      issues: [],
+      prComments: [],
+      reviews: [],
+      runs: [{ id: 1, status: "completed", conclusion: "success" }],
+      files: new Map(),
+      branches: new Set(["main"]),
+    };
     scripted.set(key, row);
   }
   return row;
@@ -72,17 +98,49 @@ export function runScriptedNativeGit(input: NativeGitInput): Record<string, unkn
         number: repo.issues.length + 1,
         title: text(input.params, "title", "Sans titre"),
         body: text(input.params, "body"),
+        state: "open",
         comments: [] as string[],
       };
       repo.issues.push(issue);
       return { status: "AVAILABLE", operation: op, issue };
     }
+    case "update_issue": {
+      const issue = repo.issues.find((item) => item.number === num(input.params, "number"));
+      if (!issue) return { status: "NOT_FOUND", operation: op, reason: "ISSUE_ABSENT" };
+      if (text(input.params, "title")) issue.title = text(input.params, "title");
+      if (text(input.params, "body")) issue.body = text(input.params, "body");
+      const state = text(input.params, "issueState");
+      if (state === "open" || state === "closed") issue.state = state;
+      return { status: "AVAILABLE", operation: op, issue };
+    }
     case "comment_issue": {
       const issue = repo.issues.find((item) => item.number === num(input.params, "number"));
       if (!issue) return { status: "NOT_FOUND", operation: op, reason: "ISSUE_ABSENT" };
       issue.comments.push(text(input.params, "body"));
       return { status: "AVAILABLE", operation: op, comments: issue.comments.length };
     }
+    case "delete_file": {
+      const path = text(input.params, "path");
+      if (!repo.files.has(path)) return { status: "NOT_FOUND", operation: op, reason: "FILE_ABSENT" };
+      repo.files.delete(path);
+      return { status: "AVAILABLE", operation: op, commitSha: "a".repeat(40) };
+    }
+    case "move_file": {
+      const from = text(input.params, "path");
+      const to = text(input.params, "destPath");
+      const content = repo.files.get(from);
+      if (content == null) return { status: "NOT_FOUND", operation: op, reason: "FILE_ABSENT" };
+      if (repo.files.has(to)) return { status: "CONFLICT", operation: op, reason: "DEST_EXISTS" };
+      repo.files.delete(from);
+      repo.files.set(to, content);
+      return { status: "AVAILABLE", operation: op, commitSha: "b".repeat(40) };
+    }
+    case "delete_branch": {
+      const branch = text(input.params, "branch");
+      if (!repo.branches.has(branch)) return { status: "NOT_FOUND", operation: op, reason: "BRANCH_ABSENT" };
+      repo.branches.delete(branch);
+      return { status: "AVAILABLE", operation: op, deleted: true };
+    }
     case "comment_pull_request": {
       repo.prComments.push({
         prNumber: num(input.params, "prNumber"),
@@ -98,6 +156,8 @@ export function runScriptedNativeGit(input: NativeGitInput): Record<string, unkn
       });
       return { status: "AVAILABLE", operation: op, reviewId: repo.reviews.length };
     }
+    case "update_pull_request":
+      return { status: "AVAILABLE", operation: op, accepted: true };
     case "list_workflows":
       return {
         status: "AVAILABLE",
@@ -106,8 +166,30 @@ export function runScriptedNativeGit(input: NativeGitInput): Record<string, unkn
       };
     case "list_workflow_runs":
       return { status: "AVAILABLE", operation: op, runs: repo.runs };
+    case "list_workflow_run_jobs":
+      return {
+        status: "AVAILABLE",
+        operation: op,
+        jobs: [
+          {
+            id: 1,
+            name: "build",
+            status: "completed",
+            conclusion: "success",
+            steps: [{ name: "Checkout", status: "completed", conclusion: "success", number: 1 }],
+          },
+        ],
+        incompleteCoverage: false,
+      };
     case "read_workflow_logs":
-      return { status: "AVAILABLE", operation: op, logExcerpt: "scripted log", truncated: true };
+      return {
+        status: "AVAILABLE",
+        operation: op,
+        format: "text",
+        logExcerpt: "scripted log",
+        truncated: false,
+        archiveExtracted: true,
+      };
     case "list_artifacts":
       return { status: "AVAILABLE", operation: op, artifacts: [{ id: 1, name: "scripted-artifact" }] };
     case "dispatch_workflow":
@@ -133,6 +215,12 @@ export function runScriptedNativeGit(input: NativeGitInput): Record<string, unkn
         fullName: input.fullName,
         permissionsNote: "SCRIPTED — permissions effectives non lues depuis GitHub",
       };
+    case "publish_document_revision":
+      return {
+        status: "INVALID_REQUEST",
+        operation: op,
+        reason: "USE_GIT_NATIVE_TOOL_PUBLISH_BRIDGE",
+      };
     default:
       return {
         status: "INVALID_REQUEST",
@@ -151,6 +239,78 @@ export async function runRealNativeGit(input: NativeGitInput & {
   const base = `/repos/${owner}/${name}`;
   const auth = { Authorization: `Bearer ${input.token}`, "Content-Type": "application/json" };
   const op = input.operation;
+
+  if (op === "delete_file") {
+    const deleted = await deleteFileContents({
+      token: input.token,
+      fullName: input.fullName,
+      path: text(input.params, "path"),
+      branch: text(input.params, "branch", "main"),
+      message: text(input.params, "message", "delete"),
+      contentSha: text(input.params, "contentSha"),
+      fetchImpl,
+    });
+    return { status: "AVAILABLE", operation: op, ...deleted };
+  }
+  if (op === "move_file") {
+    const moved = await moveFileAtomic({
+      token: input.token,
+      fullName: input.fullName,
+      branch: text(input.params, "branch", "main"),
+      fromPath: text(input.params, "path"),
+      toPath: text(input.params, "destPath"),
+      message: text(input.params, "message", "move"),
+      fetchImpl,
+    });
+    return { status: "AVAILABLE", operation: op, ...moved };
+  }
+  if (op === "delete_branch") {
+    const out = await deleteGitRef({
+      token: input.token,
+      fullName: input.fullName,
+      branch: text(input.params, "branch"),
+      fetchImpl,
+    });
+    return { status: "AVAILABLE", operation: op, ...out };
+  }
+  if (op === "update_issue") {
+    const stateRaw = text(input.params, "issueState");
+    const state = stateRaw === "open" || stateRaw === "closed" ? stateRaw : undefined;
+    const github = await updateIssueRemote({
+      token: input.token,
+      fullName: input.fullName,
+      number: num(input.params, "number"),
+      title: text(input.params, "title") || undefined,
+      body: text(input.params, "body") || undefined,
+      state,
+      fetchImpl,
+    });
+    return { status: "AVAILABLE", operation: op, github };
+  }
+  if (op === "update_pull_request") {
+    const stateRaw = text(input.params, "issueState");
+    const state = stateRaw === "open" || stateRaw === "closed" ? stateRaw : undefined;
+    const github = await updatePullRequestRemote({
+      token: input.token,
+      fullName: input.fullName,
+      prNumber: num(input.params, "prNumber"),
+      title: text(input.params, "title") || undefined,
+      body: text(input.params, "body") || undefined,
+      state,
+      fetchImpl,
+    });
+    return { status: "AVAILABLE", operation: op, github };
+  }
+  if (op === "list_workflow_run_jobs") {
+    const jobs = await listWorkflowRunJobsRemote({
+      token: input.token,
+      fullName: input.fullName,
+      runId: num(input.params, "runId"),
+      fetchImpl,
+    });
+    return { status: "AVAILABLE", operation: op, ...jobs };
+  }
+
   const pathFor = (): { path: string; method: string; body?: unknown } => {
     switch (op) {
       case "comment_pull_request":
@@ -203,16 +363,22 @@ export async function runRealNativeGit(input: NativeGitInput & {
         return { path: "", method: "GET" };
     }
   };
-  const call = pathFor();
+
   if (input.operation === "read_workflow_logs") {
     const logs = await readWorkflowRunLogs({
       token: input.token,
       fullName: input.fullName,
       runId: num(input.params, "runId"),
+      jobId: num(input.params, "jobId") || null,
+      preferJobName: text(input.params, "preferJobName") || null,
+      logOffset: num(input.params, "logOffset") || undefined,
+      logLimit: num(input.params, "logLimit") || undefined,
       fetchImpl,
     });
     return { status: "AVAILABLE", operation: input.operation, ...logs };
   }
+
+  const call = pathFor();
   if (!call.path) {
     return { status: "INVALID_REQUEST", operation: op, reason: "USE_PROVIDER_MUTATION" };
   }
@@ -222,4 +388,4 @@ export async function runRealNativeGit(input: NativeGitInput & {
     body: call.body ? JSON.stringify(call.body) : undefined,
   });
   return { status: "AVAILABLE", operation: op, github: payload ?? { accepted: true } };
-}
+}
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/publication-native-bridge.ts b/projects/sfia-studio-next/web/src/domains/integrations/publication-native-bridge.ts
new file mode 100644
index 000000000..3b0bde0c6
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/integrations/publication-native-bridge.ts
@@ -0,0 +1,85 @@
+import { authorizePublication, dispatchPublication, preparePublication } from "@/domains/execution/effect-service";
+import { StudioError } from "@/lib/http-errors";
+import { classifyPublicationPath } from "./path-policy";
+
+export type PublishDocumentRevisionInput = {
+  pilotId: string;
+  projectId: string;
+  documentId: string;
+  revisionId: string;
+  repositoryId: string;
+  targetPath: string;
+  targetBranch: string;
+  publicationBranch?: string | null;
+  correlationKey: string;
+  /** When provided with inspection fingerprint alignment, authorizes and may dispatch. */
+  mandateStatement?: string | null;
+  dispatch?: boolean;
+};
+
+/**
+ * Studio document publication via D7 — never via raw git_native put_file.
+ */
+export async function publishDocumentRevisionThroughD7(input: PublishDocumentRevisionInput) {
+  const policy = classifyPublicationPath(input.targetPath);
+  if (!policy.allowed || !policy.normalizedPath) {
+    throw new StudioError("ACCESS_DENIED", `Chemin refusé: ${policy.reason}`, { exposeMessage: true });
+  }
+
+  const prepared = await preparePublication({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    documentId: input.documentId,
+    revisionId: input.revisionId,
+    repositoryId: input.repositoryId,
+    targetPath: policy.normalizedPath,
+    targetBranch: input.targetBranch,
+    publicationBranch: input.publicationBranch ?? null,
+    correlationKey: input.correlationKey,
+  });
+
+  const mandate = input.mandateStatement?.trim();
+  if (!mandate) {
+    return {
+      phase: "PREPARED" as const,
+      attemptId: prepared.attemptId,
+      status: prepared.status,
+      inspectionFingerprint: prepared.plan.inspection.inspectionFingerprint,
+      publicationBranch: prepared.plan.publicationBranch,
+      message:
+        "Publication préparée — mandat Pilote requis avant dispatch (utiliser mandateStatement ou parcours D7 conversationnel).",
+    };
+  }
+
+  const authorized = await authorizePublication({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    attemptId: prepared.attemptId,
+    statement: mandate,
+    inspectedFingerprint: prepared.plan.inspection.inspectionFingerprint,
+  });
+
+  if (!input.dispatch) {
+    return {
+      phase: "AUTHORIZED" as const,
+      attemptId: authorized.attemptId,
+      status: authorized.status,
+      decisionId: authorized.decisionId,
+      publicationBranch: prepared.plan.publicationBranch,
+    };
+  }
+
+  const dispatched = await dispatchPublication({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    attemptId: prepared.attemptId,
+  });
+
+  return {
+    phase: "DISPATCHED" as const,
+    attemptId: dispatched.attemptId,
+    status: dispatched.status,
+    idempotent: "idempotent" in dispatched ? dispatched.idempotent : false,
+    publicationBranch: prepared.plan.publicationBranch,
+  };
+}
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-service.ts b/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-service.ts
new file mode 100644
index 000000000..36008a338
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-service.ts
@@ -0,0 +1,234 @@
+import { and, eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import { documentPublicationRefs, documentRevisions, documents, projects } from "@/db/schema";
+import { revisionContentFingerprint } from "@/domains/execution/fingerprint";
+import { StudioError } from "@/lib/http-errors";
+import { newId } from "@/lib/ids";
+import { classifyPublicationPath } from "./path-policy";
+import { resolveGitHubProvider } from "./github-provider";
+
+export type PublicationReconciliationInput = {
+  pilotId: string;
+  projectId: string;
+  documentId: string;
+  revisionId: string;
+  repositoryId: string;
+  repositoryFullName: string;
+  targetPath: string;
+  targetBranch: string;
+  headSha: string;
+  baseSha?: string | null;
+  publicationBranch?: string | null;
+  prNumber?: number | null;
+  mergeCommitSha?: string | null;
+  status?: "PUBLISHED" | "PR_OPEN" | "MERGED";
+  correlationKey: string;
+  /** When true, validates only — no insert. */
+  preview?: boolean;
+};
+
+export type PublicationReconciliationResult = {
+  preview: boolean;
+  wouldInsert: boolean;
+  idempotent: boolean;
+  publicationRefId: string | null;
+  reason: string;
+  checks: Record<string, boolean>;
+};
+
+function sha40(s: string): boolean {
+  return /^[0-9a-f]{40}$/i.test(s.trim());
+}
+
+async function assertProjectDocumentRevision(input: PublicationReconciliationInput) {
+  const project = (
+    await db
+      .select({ id: projects.id })
+      .from(projects)
+      .where(and(eq(projects.id, input.projectId), eq(projects.ownerPilotId, input.pilotId)))
+      .limit(1)
+  )[0];
+  if (!project) throw new StudioError("NOT_FOUND", "Projet introuvable");
+
+  const doc = (
+    await db
+      .select()
+      .from(documents)
+      .where(and(eq(documents.id, input.documentId), eq(documents.ownerPilotId, input.pilotId)))
+      .limit(1)
+  )[0];
+  if (!doc) throw new StudioError("NOT_FOUND", "Document introuvable");
+  if (doc.projectId && doc.projectId !== input.projectId) {
+    throw new StudioError("ACCESS_DENIED", "Document d'un autre projet");
+  }
+
+  const rev = (
+    await db
+      .select()
+      .from(documentRevisions)
+      .where(
+        and(
+          eq(documentRevisions.id, input.revisionId),
+          eq(documentRevisions.documentId, input.documentId),
+          eq(documentRevisions.status, "AVAILABLE"),
+        ),
+      )
+      .limit(1)
+  )[0];
+  if (!rev) throw new StudioError("INVALID_REQUEST", "Révision non AVAILABLE");
+  return rev;
+}
+
+/**
+ * Idempotent DB reconciliation for a publication already observed on GitHub.
+ * Does not call GitHub mutating APIs. Optional read verifies blob at headSha.
+ */
+export async function reconcilePublicationRef(
+  input: PublicationReconciliationInput,
+): Promise<PublicationReconciliationResult> {
+  if (!input.correlationKey?.trim()) {
+    throw new StudioError("INVALID_REQUEST", "correlationKey requis pour la réconciliation");
+  }
+  if (!sha40(input.headSha)) {
+    throw new StudioError("INVALID_REQUEST", "headSha invalide");
+  }
+
+  const policy = classifyPublicationPath(input.targetPath);
+  if (!policy.allowed || !policy.normalizedPath) {
+    throw new StudioError("ACCESS_DENIED", `Chemin refusé: ${policy.reason}`);
+  }
+  const targetPath = policy.normalizedPath;
+
+  const rev = await assertProjectDocumentRevision(input);
+  const revisionFingerprint = revisionContentFingerprint(rev.contentMarkdown);
+
+  const existingByKey = (
+    await db
+      .select()
+      .from(documentPublicationRefs)
+      .where(
+        and(
+          eq(documentPublicationRefs.projectId, input.projectId),
+          eq(documentPublicationRefs.pilotId, input.pilotId),
+          eq(documentPublicationRefs.documentId, input.documentId),
+          eq(documentPublicationRefs.revisionId, input.revisionId),
+          eq(documentPublicationRefs.repositoryId, input.repositoryId),
+          eq(documentPublicationRefs.targetPath, targetPath),
+          eq(documentPublicationRefs.headSha, input.headSha.toLowerCase()),
+        ),
+      )
+      .limit(1)
+  )[0];
+
+  const existingByCorr = (
+    await db
+      .select()
+      .from(documentPublicationRefs)
+      .where(
+        and(
+          eq(documentPublicationRefs.projectId, input.projectId),
+          eq(documentPublicationRefs.pilotId, input.pilotId),
+        ),
+      )
+  ).find((row) => {
+    try {
+      const detail = JSON.parse(row.detailJson || "{}") as { reconciliationKey?: string };
+      return detail.reconciliationKey === input.correlationKey;
+    } catch {
+      return false;
+    }
+  });
+
+  if (existingByKey || existingByCorr) {
+    return {
+      preview: Boolean(input.preview),
+      wouldInsert: false,
+      idempotent: true,
+      publicationRefId: (existingByKey ?? existingByCorr)!.id,
+      reason: "Référence déjà présente — aucune duplication.",
+      checks: { identity: true, duplicate: true },
+    };
+  }
+
+  let remoteContentOk = false;
+  try {
+    const provider = resolveGitHubProvider();
+    const remote = await provider.getFileContent(
+      input.pilotId,
+      input.repositoryFullName,
+      targetPath,
+      input.headSha,
+    );
+    const remoteFp = revisionContentFingerprint(remote.content);
+    remoteContentOk = remoteFp === revisionFingerprint;
+  } catch {
+    remoteContentOk = false;
+  }
+
+  const checks: Record<string, boolean> = {
+    identity: true,
+    headSha: sha40(input.headSha),
+    revisionAvailable: true,
+    remoteContentMatches: remoteContentOk,
+  };
+
+  if (!remoteContentOk) {
+    return {
+      preview: Boolean(input.preview),
+      wouldInsert: false,
+      idempotent: false,
+      publicationRefId: null,
+      reason:
+        "Provenance ambiguë — le contenu distant au headSha ne correspond pas à la révision AVAILABLE.",
+      checks,
+    };
+  }
+
+  if (input.preview) {
+    return {
+      preview: true,
+      wouldInsert: true,
+      idempotent: false,
+      publicationRefId: null,
+      reason: "Prévisualisation — insertion possible sans effet GitHub.",
+      checks,
+    };
+  }
+
+  const now = new Date();
+  const pubId = newId("dpr");
+  const status = input.status ?? (input.prNumber ? "PR_OPEN" : "PUBLISHED");
+  await db.insert(documentPublicationRefs).values({
+    id: pubId,
+    projectId: input.projectId,
+    pilotId: input.pilotId,
+    documentId: input.documentId,
+    revisionId: input.revisionId,
+    repositoryId: input.repositoryId,
+    targetPath,
+    targetBranch: input.targetBranch,
+    baseSha: input.baseSha ?? null,
+    headSha: input.headSha.toLowerCase(),
+    prNumber: input.prNumber ?? null,
+    status,
+    effectAttemptId: null,
+    detailJson: JSON.stringify({
+      reconciliationKey: input.correlationKey,
+      reconciledWithoutDispatch: true,
+      publicationBranch: input.publicationBranch ?? null,
+      mergeCommitSha: input.mergeCommitSha ?? null,
+      revisionFingerprint,
+    }),
+    createdAt: now,
+    updatedAt: now,
+  });
+
+  return {
+    preview: false,
+    wouldInsert: true,
+    idempotent: false,
+    publicationRefId: pubId,
+    reason: "Réconciliation enregistrée — aucun effet GitHub.",
+    checks,
+  };
+}
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts b/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
index 719cce5e6..dc7aeee14 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
@@ -792,6 +792,9 @@ export async function readGitCommitStatus(input: {
       matchedCheckCount: s.matchedCheckCount,
       statusCoverage: s.statusCoverage,
       statusNote: s.statusNote,
+      legacyCombinedPendingWithoutStatuses: s.legacyCombinedPendingWithoutStatuses,
+      checkRunsArePrimary: s.checkRunsArePrimary,
+      interpretationNote: s.interpretationNote,
       protectionCoverage: "DENIED" as const,
       protectionNote:
         "Protections/rulesets de branche non exposées via cet outil (souvent admin). " +
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts b/projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts
index 097c1d7ec..12c0b4005 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts
@@ -783,6 +783,10 @@ class ScriptedGitHubProvider implements GitHubProvider {
       statusCoverage: "COMPLETE" as const,
       statusNote:
         "SCRIPTED status — mergeability ≠ autorisation D6. Protections/rulesets non simulées ici.",
+      legacyCombinedPendingWithoutStatuses: false,
+      checkRunsArePrimary: true,
+      interpretationNote:
+        "SCRIPTED — check-runs prioritaires ; combined legacy distinct de l'autorisation Pilote.",
     };
   }

diff --git a/projects/sfia-studio-next/web/tests/unit/github-actions-zip-logs.test.ts b/projects/sfia-studio-next/web/tests/unit/github-actions-zip-logs.test.ts
new file mode 100644
index 000000000..0e5150619
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/github-actions-zip-logs.test.ts
@@ -0,0 +1,34 @@
+import { describe, expect, it } from "vitest";
+import { deflateRawSync } from "node:zlib";
+import { extractZipLogExcerpt } from "@/domains/integrations/github-actions-zip-logs";
+
+function miniZip(files: Array<{ name: string; text: string }>): Buffer {
+  const chunks: Buffer[] = [];
+  for (const file of files) {
+    const name = Buffer.from(file.name, "utf8");
+    const data = deflateRawSync(Buffer.from(file.text, "utf8"));
+    const header = Buffer.alloc(30 + name.length);
+    header.writeUInt32LE(0x04034b50, 0);
+    header.writeUInt16LE(8, 8);
+    header.writeUInt32LE(data.length, 18);
+    header.writeUInt32LE(file.text.length, 22);
+    header.writeUInt16LE(name.length, 26);
+    header.writeUInt16LE(0, 28);
+    name.copy(header, 30);
+    chunks.push(header, data);
+  }
+  return Buffer.concat(chunks);
+}
+
+describe("extractZipLogExcerpt", () => {
+  it("extracts a bounded job log from a zip archive", () => {
+    const zip = miniZip([
+      { name: "build/1_Set up job.txt", text: "Hello workflow\n".repeat(50) },
+      { name: "build/2_Run tests.txt", text: "tests ok\n" },
+    ]);
+    const out = extractZipLogExcerpt(zip, { preferJobName: "tests", limit: 20, offset: 0 });
+    expect(out.archiveExtracted).toBe(true);
+    expect(out.selectedEntry).toContain("tests");
+    expect(out.logExcerpt).toContain("tests ok");
+  });
+});
\ No newline at end of file

```
