# Review Pack FULL — restauration conversationnelle Nora

**Date/heure (Europe/Paris)** : 2026-12-16 23:15:03 CET
**Cycle** : 8 — Delivery / RUN — Critical
**delivery_id** : GIT-NATIVE-CONVERSATION-RESTORE-20261216
**Branche** : fix/next-git-native-capabilities
**HEAD** : 9e955ecb71700edbde5788e72d1f98bd0a7ae1cb
**Parent** : d55b2aca28a54374dde5f22b5f041e39835e1d2f
**Base** : bd519c686e979dd443af065a58e191be86b9f1c1
**origin/main** : c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4
**BUILD** : NnHPUHrRKpb6kOeLEVHr-
**DEV** : http://127.0.0.1:3100 login 200, build id présent dans la page
**RECETTE** : http://127.0.0.1:3200 login 200, même SHA et même build id
**Sauvegarde** : recette-pre-nora-restore-9e955ecb7-20261216T221343Z.dump
**SHA-256** : 318918c0c72f46652b14e4f1a30c8f9469c91823edb2941f376351239d4ea825
**Données** : 35 projets, 1128 messages, inchangés. Atlas et AtelierFlux non réécrits.
**Push projet** : non

## Verdict

**READY FOR MORRIS RECETTE ACCEPTANCE — NORA LIVE RESTORED**

## Cause racine

Les tours RECETTE du 16/12 à 22:06 UTC (`op_4e387bfe`, `op_75ef21a4`, build `G7KOcrVluT7jVB3EjR8bT`) passent de la sélection d'outils à `turn_status=UNKNOWN` en moins d'une seconde, sans `provider_attempt`.

`git_native` déclarait `payload: z.record(z.string(), z.unknown())` et l'outil est construit avec `strict: true`. Le SDK lève, avant l'appel réseau :

`Unable to convert the provided Zod schema to JSON Schema. Upstream helper error: Object schema at properties/payload must set additionalProperties: false to be compatible with strict Structured Outputs.`

L'interface affichait « Limite » parce que le statut est `UNKNOWN`, et « La réponse de Nora a été interrompue » parce que tout message assistant vide en `UNKNOWN` réutilisait la phrase d'interruption.

## Correction

Paramètres explicites et nullables. Le schéma strict se construit. Un statut `UNKNOWN` ou `FAILED` sans texte dit que Nora n'a pas pu produire de réponse utilisable. Une interruption reste réservée au statut `INTERRUPTED`.

## Preuves

Déterministe : `tests/unit/git-native-schema.test.ts` — l'ancien schéma lève `additionalProperties: false`, le nouveau se construit.

LIVE fournisseur, modèle `gpt-6-luna`, outil `git_native` exposé, aucun appel d'outil :
- premier tour : `ok`
- second tour : `ok`

Pas de tour HTTP authentifié : `STUDIO_DEV_TEST_LOGIN=0` des deux côtés, et l'historique Atlas / AtelierFlux ne devait pas être modifié. Le login 200 n'est pas la preuve conversationnelle.

## Instruction ChatGPT obligatoire

> **Instruction ChatGPT obligatoire :**
>
> Consulter `sfia/review-handoff` · `sfia-review-handoff/latest-chatgpt-review.md`.
> Vérifier HEAD `9e955ecb7`, parent `d55b2aca2`, BUILD `NnHPUHrRKpb6kOeLEVHr-` sur :3100 et :3200, la cause `additionalProperties: false`, les deux réponses LIVE `ok`, 35 projets et 1128 messages, et l'absence de push projet.
> Ne pas clôturer N08.
> Handoff incomplet : **REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING**.
> Distant non à jour : **REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED**.

## Diff

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 4444c5f09..3dc98de6a 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 16/12/2026 — Git natif : mise à jour de fichiers, jeton d'installation, logs Actions
+## ÉTAT COURANT — 16/12/2026 — restauration conversationnelle Nora
+
+delivery_id GIT-NATIVE-CONVERSATION-RESTORE-20261216. Cause : `git_native` déclarait `payload` comme objet libre (`z.record` / `z.unknown`). Le SDK refuse ce schéma en mode strict avant l'appel fournisseur (`additionalProperties: false`). Le tour tombe en `UNKNOWN` et l'interface disait « interrompue ». Correction : paramètres explicites nullables. Un échec `UNKNOWN` ou `FAILED` sans texte n'est plus libellé comme une interruption. Preuve fournisseur : deux tours `gpt-6-luna` avec l'outil exposé, réponse `ok`. RECETTE et DEV à reconstruire sur ce SHA. NO RELEASE.
+
+## ÉTAT HISTORIQUE — 16/12/2026 — Git natif : mise à jour de fichiers, jeton d'installation, logs Actions

 delivery_id GIT-NATIVE-CAPABILITIES-20261216. Suite du HEAD `e354ff8ad`. `createFileContents` met à jour un fichier existant. `createInstallationAccessToken` n'épingle plus le dépôt sandbox ni un sous-ensemble lecture. `assertSandboxRepoInList` n'est plus appelé à l'autorisation. Les logs Actions suivent la redirection et acceptent le zip GitHub. Livraison DEV :3100 et RECETTE :3200 du même SHA après build. RECETTE précédente sauvegardée. NO RELEASE. Aucune mutation GitHub métier.

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
index 133137002..5e6089cde 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
@@ -7,7 +7,50 @@ import type { GitToolScope } from "./git-read-tools";

 export const GIT_NATIVE_TOOL = "git_native" as const;

-const payloadSchema = z.record(z.string(), z.unknown()).optional();
+/** Strict object: OpenAI rejects z.record / z.unknown under strict tools. */
+export const gitNativeParameterSchema = z.object({
+  repositoryId: z.string(),
+  operation: z.enum(NATIVE_GIT_OPERATIONS),
+  branch: z.string().nullable(),
+  fromSha: z.string().nullable(),
+  path: z.string().nullable(),
+  message: z.string().nullable(),
+  content: z.string().nullable(),
+  expectedHeadSha: z.string().nullable(),
+  title: z.string().nullable(),
+  head: z.string().nullable(),
+  base: z.string().nullable(),
+  body: z.string().nullable(),
+  prNumber: z.number().nullable(),
+  expectedBaseSha: z.string().nullable(),
+  number: z.number().nullable(),
+  event: z.string().nullable(),
+  workflow: z.string().nullable(),
+  ref: z.string().nullable(),
+  runId: z.number().nullable(),
+});
+
+function paramsFrom(args: z.infer<typeof gitNativeParameterSchema>): Record<string, unknown> {
+  return {
+    branch: args.branch,
+    fromSha: args.fromSha,
+    path: args.path,
+    message: args.message,
+    content: args.content,
+    expectedHeadSha: args.expectedHeadSha,
+    title: args.title,
+    head: args.head,
+    base: args.base,
+    body: args.body,
+    prNumber: args.prNumber,
+    expectedBaseSha: args.expectedBaseSha,
+    number: args.number,
+    event: args.event,
+    workflow: args.workflow,
+    ref: args.ref,
+    runId: args.runId,
+  };
+}

 /**
  * One Nora tool, one operation enum. Branch, file, PR and merge use the
@@ -21,15 +64,11 @@ export function buildNoraGitNativeTool(scope: GitToolScope) {
       "Opération Git native sur un dépôt rattaché au projet. " +
       "GitHub applique les permissions. Ne pas inventer un succès si le statut n'est pas AVAILABLE. " +
       `Opérations: ${NATIVE_GIT_OPERATIONS.join(", ")}. ` +
-      "create_branch: payload.branch + payload.fromSha. put_file: path, branch, message, content. " +
+      "create_branch: branch + fromSha. put_file: path, branch, message, content. " +
       "create_pull_request: title, head, base, body. merge_pull_request: prNumber, expectedHeadSha. " +
       "comment_pull_request / review_pull_request: prNumber, body. " +
       "Issues: title, body, number. Actions: workflow, ref, runId.",
-    parameters: z.object({
-      repositoryId: z.string(),
-      operation: z.enum(NATIVE_GIT_OPERATIONS),
-      payload: payloadSchema,
-    }),
+    parameters: gitNativeParameterSchema,
     execute: async (args) => {
       const sources = await listProjectGitSources(scope.pilotId, scope.projectId);
       const source = sources.find(
@@ -43,7 +82,7 @@ export function buildNoraGitNativeTool(scope: GitToolScope) {
         };
       }
       const provider = resolveGitHubProvider();
-      const params = args.payload ?? {};
+      const params = paramsFrom(args);
       if (args.operation === "create_branch") {
         const created = await provider.createBranch(
           scope.pilotId,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 2b9d81437..e42372c81 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -596,7 +596,9 @@ export async function listMessages(pilotId: string, preparationId: string) {
         ...m,
         content: "",
         systemNotice:
-          "La réponse de Nora a été interrompue. Vous pouvez reprendre votre échange.",
+          m.status === "INTERRUPTED"
+            ? "La réponse de Nora a été interrompue. Vous pouvez reprendre votre échange."
+            : "Nora n'a pas pu produire de réponse utilisable. Vous pouvez reprendre votre échange.",
         ...activity,
       };
     }
diff --git a/projects/sfia-studio-next/web/tests/unit/git-native-schema.test.ts b/projects/sfia-studio-next/web/tests/unit/git-native-schema.test.ts
new file mode 100644
index 000000000..c3299f7bb
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/git-native-schema.test.ts
@@ -0,0 +1,32 @@
+import { describe, expect, it } from "vitest";
+import { tool } from "@openai/agents";
+import { z } from "zod";
+import { gitNativeParameterSchema } from "@/domains/conversation/git-native-tool";
+
+describe("git_native strict schema", () => {
+  it("rejects a free-form payload and accepts the explicit parameter object", () => {
+    const loose = z.object({
+      repositoryId: z.string(),
+      operation: z.string(),
+      payload: z.record(z.string(), z.unknown()),
+    });
+    expect(() =>
+      tool({
+        name: "git_native",
+        description: "test",
+        strict: true,
+        parameters: loose,
+        execute: async () => "ok",
+      }),
+    ).toThrow(/additionalProperties: false/);
+    expect(() =>
+      tool({
+        name: "git_native",
+        description: "test",
+        strict: true,
+        parameters: gitNativeParameterSchema,
+        execute: async () => "ok",
+      }),
+    ).not.toThrow();
+  });
+});
```
