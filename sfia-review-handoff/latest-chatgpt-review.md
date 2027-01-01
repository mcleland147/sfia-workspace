# Review Pack FULL — Correctif restitution du bilan de réalisation

Date : 2027-01-01 14:20 CET
Cycle : 8 — Delivery / implémentation
Typologie : INC
Profil : Standard
Mandat : correctif post-construction ML5/R5
Méthode : SFIA v2.6
Review Pack : FULL
Review Handoff engineering : required / publish-in-cycle
ENV-01 : REQUIRED, blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`
Product Versioning : REQUIRED, blob `8bc93e0fafac0f981c446e978a37f5f93d183875`, NO RELEASE
Modèle demandé : Luna, effort medium
Modèle réellement utilisé : Grok 4.7
Effort demandé : medium
Effort admis : non applicable à Grok 4.7 dans cette session
Effort attesté : non attesté

## Verdict

CORRECTIVE CANDIDATE DELIVERED — READY FOR MORRIS TARGETED RECETTE ACCEPTANCE

L'anomalie n'est pas déclarée clôturée. Réception Morris non prononcée.
R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
Aucun push de branche projet. Aucune PR. Aucun merge.

## 1. Contexte et sources

Incident LIVE du 01/01/2027 en RECETTE, projet `proj_5a4a16c7-acf2-48ea-8d66-681e4ddd584c`, tentative `efx_c604fd45-5d7f-40ba-967f-450f054d2069`.
Diagnostic de référence lu avant réinitialisation du pack : `sfia/review-handoff` `1e7f8c3832b49c70a7aae40935f650f17a7f2e7b`, blob `d90b923216aca1b4e283fed7474842d0ad974d11`.

Sources lues : routing guide, template d'exécution, operating model, rules and guardrails, validation checklist, SEF, roadmap, ENV-01, product-versioning, naming, décisions 06/12, 12/12 et 30/12, contrat d'architecture, dossier bilan, registre d'anomalies, documents 30/33/34/35/37.

## 2. Git Truth Check

| Élément | Valeur |
| --- | --- |
| Worktree de construction | `/Users/morris/Projects/sfia-wt-next-bilan-restitution` |
| Branche | `fix/next-realization-bilan-restitution` |
| Base | `origin/main` `c3f8895804ab0df784f16fe27775430e6e675355` |
| Commit technique | `bc8f46d637032ee7a7b24ec9d21fc895dffa5683` |
| Commit documentaire de livraison | `eb0b11be2d1212c5a048c36f83048ca316bcdae4` |
| Arbre web des deux commits | `1a7a3cc375bb8f42e303b73d13c8866f9d8436ca` |
| Worktree E4 conservé | `/Users/morris/Projects/sfia-wt-next-ml5-e4` `cd0238454354316328f8677ca0a56f4dfa580d71` |
| Push branche projet | non effectué |

## 3. Diagnostic confirmé

Avant correctif, les tests S1/S2/S4/S9 reproduisent l'anomalie sur le code de `origin/main` :
- S1 : `ORIGIN_UNDETERMINED` au lieu de `SDK_ONLY`
- S2 : bilan restreint
- S4 : réponse masquée
- S9 : copie runtime qualifiée `ORIGIN_UNDETERMINED`
S3, S5, S6, S7 et S8 passaient déjà.

Cause confirmée : `attemptStillConsultableNow` et `assessBilanRestriction` traitaient `contentAuthorized=false` comme une interdiction globale, alors que le SDK restait autorisé. La copie runtime `rhf_5c30fea5-f394-470e-b2cf-43c9353cb2f7` faisait basculer la qualification vers `ORIGIN_UNDETERMINED`.

## 4. Périmètre exécuté

Correctif source-aware, sans nouveau moteur, sans migration, sans réécriture des preuves.
`contentAuthorized` n'a pas été remplacé par `contentAuthorized || sdkAuthorized`.
`ACCESS_NOT_CURRENT` reste restrictif pour les dérivés conversationnels.
Les lectures workspace restent refusées hors droit Git courant.

## 5. Fichiers créés et modifiés

Créés :
- `projects/sfia-studio-next/web/tests/unit/realization-bilan-restitution.test.ts`
- `projects/sfia-studio-next/web/tests/integration/realization-bilan-restitution.pg.test.ts`
- `projects/sfia-studio-next/exploitation/manifestes/bilan-restitution-delivery-manifest-20270101.md`

Modifiés :
- `projects/sfia-studio-next/web/src/domains/execution/cursor-handoff.ts`
- `projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts`
- `projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts`
- `projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts`
- `projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/dossier-architecture-bilan-realisation.md`
- `projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md`
- `projects/sfia-studio-next/construction/delivery-history.md`

## 6. Diff source utile

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-handoff.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-handoff.ts
index 4357bcbc5..7920a4f47 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-handoff.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-handoff.ts
@@ -1,3 +1,4 @@
+import { createHash } from "node:crypto";
 import { and, eq, sql } from "drizzle-orm";
 import { db } from "@/db/client";
 import { effectAttempts, realizationHandoffs } from "@/db/schema";
@@ -16,6 +17,32 @@ import type { CursorExecutionPlan, CursorLiveProjection } from "./types";
 export type { HandoffManifest } from "./handoff-integrity";
 export { handoffIntegrityHash } from "./handoff-integrity";

+function sha256Text(value: string): string {
+  return createHash("sha256").update(value, "utf8").digest("hex");
+}
+
+/**
+ * A RUNTIME_COLLECTED row whose text is the SDK report is not a Git Review Handoff.
+ * Historical rows stay stored; only the current qualification changes.
+ */
+export function isRuntimeSdkCopyNotGitHandoff(input: {
+  live: CursorLiveProjection | null;
+  reportMarkdown: string | null | undefined;
+  manifest: HandoffManifest | Record<string, unknown> | null | undefined;
+}): boolean {
+  const acquisition =
+    input.manifest && typeof input.manifest === "object"
+      ? (input.manifest as { _provenance?: { acquisition?: string } })._provenance?.acquisition
+      : undefined;
+  if (acquisition !== "RUNTIME_COLLECTED") return false;
+  const gitAvailability = input.live?.tripleRestitution?.handoff?.availability;
+  if (gitAvailability && gitAvailability !== "not_received") return false;
+  const sdk = input.live?.sdkOriginalReport?.originalText?.trim() ?? "";
+  const report = input.reportMarkdown?.trim() ?? "";
+  if (!sdk || !report) return false;
+  return sdk === report || sha256Text(sdk) === sha256Text(report);
+}
+
 export type HandoffProvenance = {
   /** How Studio obtained the report — never inferred from hash alone. */
   acquisition: "CLIENT_DECLARED" | "SCRIPTED_ADAPTER" | "RUNTIME_COLLECTED" | "UNKNOWN";
@@ -143,6 +170,15 @@ export async function ingestRealizationHandoff(input: {
     status = "INCOMPLETE";
     limits.push("REPORT_EMPTY");
   }
+  if (
+    isRuntimeSdkCopyNotGitHandoff({
+      live,
+      reportMarkdown: report,
+      manifest: { _provenance: provenance },
+    })
+  ) {
+    limits.push("RUNTIME_SDK_COPY_NOT_GIT_HANDOFF");
+  }
   // C13 — early handoff before terminal observation stays honest (INCOMPLETE).
   if (
     row.status === "DISPATCHED" &&
@@ -341,9 +377,10 @@ async function readRealizationHandoffNow(input: {
       .limit(1)
   )[0];
   let repository: string | null = null;
+  let live: CursorLiveProjection | null = null;
   try {
     const plan = JSON.parse(attempt?.planJson || "{}") as CursorExecutionPlan;
-    const live = JSON.parse(attempt?.resultJson || "{}") as CursorLiveProjection;
+    live = JSON.parse(attempt?.resultJson || "{}") as CursorLiveProjection;
     repository =
       plan.gitScope?.repositoryFullName ??
       live.tripleRestitution?.handoff.repository ??
@@ -351,6 +388,27 @@ async function readRealizationHandoffNow(input: {
       null;
   } catch {
     repository = null;
+    live = null;
+  }
+  let storedManifest: HandoffManifest | null = null;
+  try {
+    storedManifest = JSON.parse(row.manifestJson || "{}") as HandoffManifest;
+  } catch {
+    storedManifest = null;
+  }
+  if (
+    isRuntimeSdkCopyNotGitHandoff({
+      live,
+      reportMarkdown: row.reportMarkdown,
+      manifest: storedManifest,
+    })
+  ) {
+    return {
+      status: "MISSING" as const,
+      currentAccess: "inaccessible" as const,
+      handoff: null,
+      limits: ["REPORT_MISSING", "RUNTIME_SDK_COPY_NOT_GIT_HANDOFF"],
+    };
   }
   const allowed = await repositoryReadCurrentlyAllowed({
     pilotId: input.pilotId,
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts b/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
index 341b3167a..c57d218a7 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
@@ -5,7 +5,10 @@
 import { and, eq } from "drizzle-orm";
 import { db } from "@/db/client";
 import { conversationTurnCommands, effectAttempts, knowledgeAcquis } from "@/db/schema";
-import { resolveStudioRestitutionAccess } from "@/domains/proofs/studio-qualification";
+import {
+  derivedRestitutionConsultable,
+  resolveStudioRestitutionAccess,
+} from "@/domains/proofs/studio-qualification";

 /** Shown when a reply depends on a source that can no longer be segmented safely. */
 export const WITHHELD_DERIVED_RESPONSE =
@@ -60,7 +63,9 @@ async function attemptStillConsultableNow(pilotId: string, attemptId: string): P
     projectId: attempt.projectId,
     attemptId,
   });
-  return access.contentAuthorized;
+  // Missing, uncollected or undetermined Git content is not a global revocation.
+  // A real ACCESS_NOT_CURRENT revocation still withholds the derived reply.
+  return derivedRestitutionConsultable(access);
 }

 export async function filterAcquisForConsultation<T extends { provenanceJson: string }>(
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
index 97bca66c2..5b4d88eb8 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
@@ -405,13 +405,17 @@ async function assessBilanRestriction(input: {
       const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
       const access = await resolveStudioRestitutionAccess(input);
       const derived = await derivedSourcesRestricted(input.bilan, input.pilotId, input.projectId, input.attemptId);
-      if (!access.contentAuthorized || derived) {
-        return {
-          restricted: true,
-          reason: !access.contentAuthorized ? access.reason : "DERIVED_SOURCE_RESTRICTED",
-        };
+      if (derived) {
+        return { restricted: true, reason: "DERIVED_SOURCE_RESTRICTED" };
       }
-      return { restricted: false, reason: null };
+      if (access.contentAuthorized) return { restricted: false, reason: null };
+      // Historical bilans without recorded consultation stay restricted when Git content is not authorized.
+      if (input.bilan.consulted == null) {
+        return { restricted: true, reason: access.reason };
+      }
+      const { derivedRestitutionConsultable } = await import("./studio-qualification");
+      if (derivedRestitutionConsultable(access)) return { restricted: false, reason: null };
+      return { restricted: true, reason: access.reason };
     },
   );
 }
@@ -551,7 +555,11 @@ export async function recoverPersistedBilan(input: {
     attemptId: input.admission.attemptId,
   });
   const derived = await derivedSourcesRestricted(bilan, input.pilotId, input.projectId, input.admission.attemptId);
-  if (!access.contentAuthorized || derived) {
+  const { derivedRestitutionConsultable } = await import("./studio-qualification");
+  const readable =
+    !derived &&
+    (access.contentAuthorized || (bilan.consulted != null && derivedRestitutionConsultable(access)));
+  if (!readable) {
     return {
       result: "already_recorded" as const,
       effectRecorded: true as const,
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts b/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
index 94221cc94..4b477c30b 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
@@ -14,7 +14,7 @@ import {
   realizationHandoffs,
   realizationQualifications,
 } from "@/db/schema";
-import { getRealizationHandoff } from "@/domains/execution/cursor-handoff";
+import { getRealizationHandoff, isRuntimeSdkCopyNotGitHandoff } from "@/domains/execution/cursor-handoff";
 import { assessRealizationDossier } from "@/domains/execution/realization-dossier";
 import type { CursorExecutionPlan, CursorLiveProjection } from "@/domains/execution/types";
 import {
@@ -80,6 +80,28 @@ export function localProvenanceEstablished(input: {
   return (input.repository ?? null) === (input.mandatedRepository ?? null);
 }

+export { isRuntimeSdkCopyNotGitHandoff };
+
+/**
+ * Derived conversation and bilan restitution may use still-authorized sources.
+ * This does not grant Git, workspace, production or Review Handoff rights.
+ * A real Git revocation stays restrictive.
+ */
+export function derivedRestitutionConsultable(access: {
+  contentAuthorized: boolean;
+  sdkAuthorized: boolean;
+  reason: StudioRestitutionAccess["reason"];
+}): boolean {
+  if (access.contentAuthorized) return true;
+  if (access.reason === "ACCESS_NOT_CURRENT") return false;
+  if (!access.sdkAuthorized) return false;
+  return (
+    access.reason === "SDK_ONLY" ||
+    access.reason === "ORIGIN_UNDETERMINED" ||
+    access.reason === "MISSING"
+  );
+}
+
 function sdkReportAuthorized(live: CursorLiveProjection | null): boolean {
   const report = live?.sdkOriginalReport;
   const text = report?.originalText?.trim() ?? "";
@@ -161,7 +183,41 @@ async function resolveStudioRestitutionAccessNow(input: {
     live = null;
   }
   const sdkAuthorized = sdkReportAuthorized(live);
-  if (!view.handoff) {
+  let gitHandoff = view.handoff;
+  if (gitHandoff) {
+    const stored = (
+      await db
+        .select({
+          reportMarkdown: realizationHandoffs.reportMarkdown,
+          manifestJson: realizationHandoffs.manifestJson,
+        })
+        .from(realizationHandoffs)
+        .where(
+          and(
+            eq(realizationHandoffs.id, gitHandoff.id),
+            eq(realizationHandoffs.pilotId, input.pilotId),
+            eq(realizationHandoffs.projectId, input.projectId),
+          ),
+        )
+        .limit(1)
+    )[0];
+    let storedManifest: HandoffManifest | null = null;
+    try {
+      storedManifest = stored?.manifestJson ? (JSON.parse(stored.manifestJson) as HandoffManifest) : null;
+    } catch {
+      storedManifest = null;
+    }
+    if (
+      isRuntimeSdkCopyNotGitHandoff({
+        live,
+        reportMarkdown: stored?.reportMarkdown ?? null,
+        manifest: storedManifest,
+      })
+    ) {
+      gitHandoff = null;
+    }
+  }
+  if (!gitHandoff) {
     const repository = declaredRepository(plan, live);
     const gate = await studioRepositoryGate({
       pilotId: input.pilotId,
@@ -209,11 +265,11 @@ async function resolveStudioRestitutionAccessNow(input: {
       reason: allowed ? "AUTHORIZED" : "ACCESS_NOT_CURRENT",
       repositoryDeclared: true,
       handoff: {
-        id: view.handoff.id,
-        status: view.handoff.status,
-        integrityHash: allowed ? view.handoff.integrityHash : null,
-        reportMarkdown: allowed ? view.handoff.reportMarkdown : null,
-        manifest: allowed ? view.handoff.manifest : null,
+        id: gitHandoff.id,
+        status: gitHandoff.status,
+        integrityHash: allowed ? gitHandoff.integrityHash : null,
+        reportMarkdown: allowed ? gitHandoff.reportMarkdown : null,
+        manifest: allowed ? gitHandoff.manifest : null,
       },
     };
   }
@@ -229,8 +285,8 @@ async function resolveStudioRestitutionAccessNow(input: {
       reason: "ORIGIN_UNDETERMINED",
       repositoryDeclared: Boolean(repository),
       handoff: {
-        id: view.handoff.id,
-        status: view.handoff.status,
+        id: gitHandoff.id,
+        status: gitHandoff.status,
         integrityHash: null,
         reportMarkdown: null,
         manifest: null,
@@ -243,7 +299,7 @@ async function resolveStudioRestitutionAccessNow(input: {
       .from(realizationHandoffs)
       .where(
         and(
-          eq(realizationHandoffs.id, view.handoff.id),
+          eq(realizationHandoffs.id, gitHandoff.id),
           eq(realizationHandoffs.pilotId, input.pilotId),
           eq(realizationHandoffs.projectId, input.projectId),
         ),
@@ -270,8 +326,8 @@ async function resolveStudioRestitutionAccessNow(input: {
     reason: "LOCAL_PROVENANCE",
     repositoryDeclared: Boolean(repository),
     handoff: {
-      id: view.handoff.id,
-      status: view.handoff.status,
+      id: gitHandoff.id,
+      status: gitHandoff.status,
       integrityHash: row?.integrityHash ?? null,
       reportMarkdown: report && !report.restricted && !report.tooLarge ? report.text : null,
       manifest,

```

## 7. Diff documentaire

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
index 0a2986e00..e0be97bcb 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
@@ -350,3 +350,9 @@ Le candidat fe90fc85 est reçu avec réserves par Morris sur le périmètre N05
 Candidat local sur base `dea88e489`, non promu RECETTE dans ce cycle. `read_git_file` et `request_consultation_extension` partagent `createSharedToolBudget` (`readBoundaries`, `grantKeys`, `grantedChars`). L'identité de reprise `gitFileConsultationSourceRef` est déterministe : dépôt, chemin complet, révision épinglée (`commitSha` observé) ; si la chaîne canonique dépasse 200 caractères, un digest SHA-256 tronqué évite les collisions de préfixe entre chemins longs. L'empreinte de page reste le `blobSha` normalisé.

 `fitGitTextReturn` choisit le plus long préfixe utile par dichotomie sur la taille JSON réelle, en respectant les frontières de caractères Unicode (pas de paire UTF-16 scindée ni d'offset au-delà du texte rendu). `pageGitTextRead` retire un demi-pair en fin de tranche. Deux épuisements caractères mènent à `CONSULTATION_BUDGET_EXHAUSTED` avec frontière `noteConsultationBoundary`. La récupérabilité s'appuie sur `evaluateConsultationExtensionAdmission` et un contexte d'appel résolu à l'exécution (`resolveGitConsultationRecovery`) : la surface effective (`tools` exposés, dont `request_consultation_extension` absent en `finalizationOnly`) prime sur l'allowlist ; tour fermé, appels Git épuisés, SPECIALIST ou admission refusée — sans promesse impossible. Plafonds inchangés. Preuves : `git-text-page`, `git-consultation-recovery-context`, PG extension/pagination. Atlas `tcmd_fba7c873` : cause exacte non prouvée ; NOT READY FOR REAL.
+
+## 23. As-built — restitution lorsque le Review Handoff Git est absent (01/01/2027)
+
+L'arbitrage du 12/12/2026 est inchangé : rapport SDK obligatoire, Review Handoff produit obligatoire, productions Git selon le contrat. L'absence du Review Handoff reste un manque explicite. Elle n'interdit plus la restitution d'un bilan ou d'une réponse fondés sur le contrat et le rapport SDK encore autorisés.
+
+`ORIGIN_UNDETERMINED` et `SDK_ONLY` ne sont pas des révocations. `ACCESS_NOT_CURRENT` reste une révocation. Une copie runtime du rapport SDK n'est pas un Review Handoff Git reçu. Aucun droit Git, workspace ou production n'est ouvert par l'autorisation du SDK. Aucune migration ni réécriture des preuves persistées.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/dossier-architecture-bilan-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/dossier-architecture-bilan-realisation.md
index fb8a9adaf..b0daeb379 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/dossier-architecture-bilan-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/dossier-architecture-bilan-realisation.md
@@ -734,3 +734,15 @@ La publication du code effectivement servi en Quality DEV et du Review Handoff r
 Les quatre points soumis à validation dans l'addendum sont approuvés par Morris le 13/12/2026 : maintien de V0.13 et section de convergence ; convergence de la provenance et de la lecture/projection partagée sans nouveau moteur, store ou cache persistant de droits ; report de la présentation générale de l'activité au chantier transverse avec exceptions pour vérité des états et protections N07 ; priorité de la consolidation avant qualification intégrée, objectif de performance candidat à mesurer et confirmer.

 **Limites de la revue :** revue ciblée du code propriétaire, des en-têtes des handoffs, des sections pertinentes de conception et des captures/vidéo ; ni audit exhaustif de tous les consommateurs, ni exécution de tests, ni inspection indépendante du runtime ou de la DB. Les hypothèses de cause temporelle et les risques de divergence de droits restent à reproduire. Le nouveau cahier de suivi est factuel et non normatif.
+
+## 10. As-built — restitution source-aware du bilan (01/01/2027)
+
+Correctif post-construction ML5/R5. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Réception Morris non prononcée.
+
+Une pièce absente, non collectée, refusée ou d'origine indéterminée n'est plus assimilée à une révocation globale. `contentAuthorized` reste le droit Git / handoff / productions / workspace. `sdkAuthorized` reste le droit du rapport SDK. Aucun remplacement global de `contentAuthorized` par `contentAuthorized || sdkAuthorized`.
+
+- Conversation, acquis dérivés et continuité : une tentative reste consultable si le contenu Git est autorisé, ou si le SDK l'est et que la raison n'est pas `ACCESS_NOT_CURRENT`.
+- Bilan canonique : les sources `CONSULTED` / `PARTIAL` restent le mécanisme de provenance. Un bilan dont la consultation enregistrée ne dépend que de sources encore autorisées reste lisible. Un bilan historique sans `consulted` reste restreint si le contenu Git n'est pas autorisé. Une révocation réelle `ACCESS_NOT_CURRENT` continue de masquer les dérivés conversationnels.
+- Copie runtime du rapport SDK : une ligne `RUNTIME_COLLECTED` dont le texte est le rapport SDK n'est pas un Review Handoff Git. La ligne historique reste stockée. La projection la présente comme pièce Git manquante.
+
+Le Review Handoff produit reste obligatoire. Son absence est une limite explicite, pas une interdiction d'analyser les sources encore autorisées.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 388527473..4c6cb9f0d 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,14 @@
-## ÉTAT COURANT — 30/12/2026 — acceptation E4 avec réserves et intégration autorisée
+## ÉTAT COURANT — 01/01/2027 — candidat correctif de restitution du bilan livré DEV et RECETTE
+
+CORRECTIVE CANDIDATE DELIVERED — READY FOR MORRIS TARGETED RECETTE ACCEPTANCE.
+`delivery_id`: NEXT-BILAN-RESTITUTION-20270101
+Branche locale `fix/next-realization-bilan-restitution`. Base `origin/main` `c3f8895804ab0df784f16fe27775430e6e675355`. Commit technique `bc8f46d637032ee7a7b24ec9d21fc895dffa5683`. Arbre web `1a7a3cc375bb8f42e303b73d13c8866f9d8436ca`.
+DEV `:3100` worktree `sfia-wt-next-bilan-restitution`, build `8z-CukCzJBZ7HV9e9U4aM`, base `sfia_next_dev` `:5433`, schéma 037.
+RECETTE `:3200` worktree `sfia-wt-recette-bc8f46d63`, build `PcmWR9pdsbPeWlG9kkorO`, base `sfia_next_recette_ml4` `:5434`, schéma 037. Candidat précédent conservé : worktree `sfia-wt-recette-34245c95a`, SHA `34245c95ab17191d905aad7fa16697aef9cca7d7`, build `07DjrE49_JJ7dGhEulDjb`.
+Sauvegarde `/Users/morris/Projects/sfia-recette-backups/recette-pre-bilan-restitution-20270101T131800Z.dump`, SHA-256 `e05a7b30f54bb008e6b2663a78a7f1a948d3ab2debf76f1d7544722dee4c1c09`. Restore isolé : compteurs 41 / 35 / 1470 / 15 / 14 / 726 / 176.
+S10 produit : bilan et réponses historiques consultables, Review Handoff Git présenté manquant, SDK lisible, workspace refusé, données inchangées. Consultation UI authentifiée réservée à Morris. Aucun push de branche projet. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Réception Morris non prononcée.
+
+## ÉTAT PRÉCÉDENT — 30/12/2026 — acceptation E4 avec réserves et intégration autorisée

 E4 ACCEPTED BY MORRIS WITH CARRIED RESERVES. RECETTE R01-R07 ACCEPTED BY MORRIS. R08 SECOND-ACCOUNT RECETTE DEFERRED. TWO-ACCOUNT REAL QUALIFICATION NOT FULLY PROVEN. E4 INTEGRATION AUTHORIZED. CLOSURE PENDING MERGE AND POST-MERGE CI.
 Candidat de construction `34245c95ab17191d905aad7fa16697aef9cca7d7`, arbre web `89ab86b4bb8148d92920ced530abf705157002fa`. RECETTE build `07DjrE49_JJ7dGhEulDjb`. DEV build `mBzLbR4SlQD7vR6dlCub-`.
diff --git a/projects/sfia-studio-next/exploitation/manifestes/bilan-restitution-delivery-manifest-20270101.md b/projects/sfia-studio-next/exploitation/manifestes/bilan-restitution-delivery-manifest-20270101.md
new file mode 100644
index 000000000..9ce963d34
--- /dev/null
+++ b/projects/sfia-studio-next/exploitation/manifestes/bilan-restitution-delivery-manifest-20270101.md
@@ -0,0 +1,27 @@
+# Manifeste ENV-01 — correctif restitution du bilan — 2027-01-01
+
+`delivery_id`: NEXT-BILAN-RESTITUTION-20270101
+
+| Champ | DEV | RECETTE |
+| --- | --- | --- |
+| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
+| lane | DEV | RECETTE |
+| SHA runtime | `bc8f46d637032ee7a7b24ec9d21fc895dffa5683` | `bc8f46d637032ee7a7b24ec9d21fc895dffa5683` |
+| `web_tree` runtime | `1a7a3cc375bb8f42e303b73d13c8866f9d8436ca` | `1a7a3cc375bb8f42e303b73d13c8866f9d8436ca` |
+| `build_id` | `8z-CukCzJBZ7HV9e9U4aM` | `PcmWR9pdsbPeWlG9kkorO` |
+| Worktree | `/Users/morris/Projects/sfia-wt-next-bilan-restitution` | `/Users/morris/Projects/sfia-wt-recette-bc8f46d63` |
+| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
+| Schéma | 037 | 037 |
+| Version package | `0.0.0-dev` | `0.0.0-dev` |
+| product_version | NOT AVAILABLE | NOT AVAILABLE |
+| release | NO RELEASE | NO RELEASE |
+
+Sauvegarde RECETTE : `/Users/morris/Projects/sfia-recette-backups/recette-pre-bilan-restitution-20270101T131800Z.dump`
+SHA-256 : `e05a7b30f54bb008e6b2663a78a7f1a948d3ab2debf76f1d7544722dee4c1c09`
+Restore isolé : compteurs 41 / 35 / 1470 / 15 / 14 / 726 / 176.
+
+Rollback runtime RECETTE : worktree `sfia-wt-recette-34245c95a`, SHA `34245c95ab17191d905aad7fa16697aef9cca7d7`, build `07DjrE49_JJ7dGhEulDjb`. Start script et plist sauvegardés avant cutover.
+
+S10 : lecture produit de la réalisation `efx_c604fd45-5d7f-40ba-967f-450f054d2069` après livraison. Bilan canonique lisible. Réponses historiques non masquées. Review Handoff Git présenté manquant. Rapport SDK consultable. Workspace refusé. Compteurs et empreintes historiques inchangés. Consultation UI authentifiée réservée à Morris.
+
+Aucun push de branche projet. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

```

## 8. Contenu complet des fichiers créés

### tests/unit/realization-bilan-restitution.test.ts

```ts
import { describe, expect, it } from "vitest";
import { isRuntimeSdkCopyNotGitHandoff } from "@/domains/execution/cursor-handoff";
import { derivedRestitutionConsultable } from "@/domains/proofs/studio-qualification";

const sdk = "Rapport SDK original de la réalisation locale.";

describe("runtime SDK copy qualification", () => {
  it("treats a RUNTIME_COLLECTED SDK copy as not a Git Review Handoff", () => {
    expect(
      isRuntimeSdkCopyNotGitHandoff({
        live: {
          sdkOriginalReport: {
            originalText: sdk,
            contentFingerprint: "a".repeat(64),
            receivedAt: "2027-01-01T11:28:38.000Z",
            provenance: "SDK",
            mode: "LIVE",
            attemptId: "efx_copy",
            formatExpected: "sfia.cursor.sdk-report/v1",
            parseStatus: "valid",
            parseErrors: [],
          },
          tripleRestitution: {
            sdk: { availability: "received", provenance: "SDK" },
            handoff: { availability: "not_received", provenance: "GIT" },
            productions: { availability: "not_observed", provenance: "GIT" },
          },
        },
        reportMarkdown: sdk,
        manifest: { _provenance: { acquisition: "RUNTIME_COLLECTED" } },
      }),
    ).toBe(true);
  });

  it("keeps a distinct Git Review Handoff even when collected at runtime", () => {
    expect(
      isRuntimeSdkCopyNotGitHandoff({
        live: {
          sdkOriginalReport: {
            originalText: sdk,
            contentFingerprint: "a".repeat(64),
            receivedAt: "2027-01-01T11:28:38.000Z",
            provenance: "SDK",
            mode: "LIVE",
            attemptId: "efx_git",
            formatExpected: "sfia.cursor.sdk-report/v1",
            parseStatus: "valid",
            parseErrors: [],
          },
          tripleRestitution: {
            sdk: { availability: "received", provenance: "SDK" },
            handoff: { availability: "received", provenance: "GIT" },
            productions: { availability: "received", provenance: "GIT" },
          },
        },
        reportMarkdown: "# Review Handoff\n\nProductions Git observées.",
        manifest: { _provenance: { acquisition: "RUNTIME_COLLECTED" } },
      }),
    ).toBe(false);
  });
});

describe("derived restitution consultability", () => {
  it("does not treat missing or undetermined Git content as a global revocation", () => {
    expect(
      derivedRestitutionConsultable({
        contentAuthorized: false,
        sdkAuthorized: true,
        reason: "SDK_ONLY",
      }),
    ).toBe(true);
    expect(
      derivedRestitutionConsultable({
        contentAuthorized: false,
        sdkAuthorized: true,
        reason: "ORIGIN_UNDETERMINED",
      }),
    ).toBe(true);
  });

  it("keeps a real Git revocation restrictive even when the SDK remains authorized", () => {
    expect(
      derivedRestitutionConsultable({
        contentAuthorized: false,
        sdkAuthorized: true,
        reason: "ACCESS_NOT_CURRENT",
      }),
    ).toBe(false);
    expect(
      derivedRestitutionConsultable({
        contentAuthorized: true,
        sdkAuthorized: true,
        reason: "AUTHORIZED",
      }),
    ).toBe(true);
    expect(
      derivedRestitutionConsultable({
        contentAuthorized: false,
        sdkAuthorized: false,
        reason: "MISSING",
      }),
    ).toBe(false);
  });
});

```

### tests/integration/realization-bilan-restitution.pg.test.ts

```ts
/**
 * Source-aware realization bilan restitution.
 * Isolated e2e database. Not RECETTE and not a live Nora call.
 */
import { createHash } from "node:crypto";
import { eq } from "drizzle-orm";
import { describe, expect, it } from "vitest";
import { db } from "@/db/client";
import {
  authorizedRepositories,
  conversationTurnCommands,
  conversations,
  effectAttempts,
  integrationAuthorizations,
  knowledgeAcquis,
  messages,
  pilots,
  preparations,
  projectGitLinks,
  realizationHandoffs,
  realizationInterventions,
  realizationQualifications,
  technicalContracts,
} from "@/db/schema";
import { listMessages, listMessagesForCognitiveContext } from "@/domains/conversation/service";
import { resolveRealizationContinuityContext } from "@/domains/conversation/realization-continuity-context";
import { getRealizationHandoff } from "@/domains/execution/cursor-handoff";
import { filterAcquisForConsultation } from "@/domains/knowledge/derived-consultation";
import {
  listRealizationEvidence,
  readAttemptWorkspaceFile,
  readRealizationHandoffReport,
  readSdkOriginalReport,
} from "@/domains/proofs/d8-evidence-read";
import {
  BILAN_MARKER,
  consultRealizationBilan,
  encodeBilan,
  readRealizationBilan,
  type RealizationBilan,
} from "@/domains/proofs/realization-bilan";
import { resolveStudioRestitutionAccess } from "@/domains/proofs/studio-qualification";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { newId } from "@/lib/ids";

const SDK_TEXT = "Rapport SDK original de la réalisation locale.";
const SDK_SHA = createHash("sha256").update(SDK_TEXT, "utf8").digest("hex");
const CONTRACT_FP = "c".repeat(64);

function liveResult(input: {
  sdkText?: string | null;
  sdkRestricted?: boolean;
  handoffAvailability?: "not_received" | "received";
  repository?: string | null;
}) {
  const sdkText = input.sdkText === undefined ? SDK_TEXT : input.sdkText;
  return JSON.stringify({
    terminalStatus: "finished",
    sdkOriginalReport: sdkText
      ? {
          originalText: sdkText,
          contentFingerprint: createHash("sha256").update(sdkText, "utf8").digest("hex"),
          receivedAt: "2027-01-01T11:28:38.000Z",
          provenance: "SDK",
          mode: "LIVE",
          attemptId: "pending",
          formatExpected: "sfia.cursor.sdk-report/v1",
          parseStatus: "valid",
          parseErrors: [],
          secretRestricted: input.sdkRestricted === true,
        }
      : null,
    tripleRestitution: {
      sdk: {
        availability: sdkText ? "received" : "not_received",
        provenance: "SDK",
        currentAccess: sdkText && !input.sdkRestricted ? "authorized" : "not_collected",
        contentFingerprint: sdkText
          ? createHash("sha256").update(sdkText, "utf8").digest("hex")
          : null,
      },
      handoff: {
        availability: input.handoffAvailability ?? "not_received",
        provenance: "GIT",
        repository: input.repository ?? null,
      },
      productions: { availability: "not_observed", provenance: "GIT" },
    },
  });
}

async function seedWorld() {
  const pilotId = newId("pilot");
  await db.insert(pilots).values({ id: pilotId, displayName: "Restitution", githubUserId: `gh-${pilotId}` });
  const prep = await openOrCreatePreparation(pilotId);
  const name = `Restitution ${newId("nm").slice(-6)}`;
  await updatePreview(pilotId, prep.id, name, "Projet fictif");
  const row = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: row.creationRevision,
    projectName: name,
    previewSummary: "Projet fictif",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED" || !("projectId" in created)) throw new Error(created.status);
  const contractId = newId("tctr");
  const interventionId = newId("rint");
  await db.insert(realizationInterventions).values({
    id: interventionId,
    projectId: created.projectId,
    ownerPilotId: pilotId,
    title: "Restitution",
    objective: "test",
  });
  await db.insert(technicalContracts).values({
    id: contractId,
    projectId: created.projectId,
    pilotId,
    interventionId,
    contractKey: `ck-${contractId.slice(-6)}`,
    version: 1,
    fingerprint: CONTRACT_FP,
    status: "READY",
    instructionText: "Instruction de test.",
  });
  const conversation = (
    await db.select().from(conversations).where(eq(conversations.preparationId, prep.id)).limit(1)
  )[0];
  if (!conversation) throw new Error("CONVERSATION_ABSENT");
  return {
    pilotId,
    projectId: created.projectId,
    contractId,
    conversationId: conversation.id,
    preparationId: prep.id,
  };
}

async function insertAttempt(
  world: Awaited<ReturnType<typeof seedWorld>>,
  input: {
    mode?: "LIVE" | "SCRIPTED";
    repository?: string | null;
    sdkText?: string | null;
    sdkRestricted?: boolean;
    handoffAvailability?: "not_received" | "received";
  } = {},
) {
  const attemptId = newId("efx");
  await db.insert(effectAttempts).values({
    id: attemptId,
    pilotId: world.pilotId,
    projectId: world.projectId,
    kind: "CURSOR_EXECUTION",
    status: "COMPLETED",
    correlationKey: newId("ck"),
    fingerprint: "f".repeat(16),
    planJson: JSON.stringify({
      kind: "CURSOR_EXECUTION",
      effectProviderMode: input.mode ?? "LIVE",
      contractId: world.contractId,
      contractVersion: 1,
      contractFingerprint: CONTRACT_FP,
      gitScope: { repositoryFullName: input.repository ?? null, required: false },
    }),
    resultJson: liveResult({
      sdkText: input.sdkText,
      sdkRestricted: input.sdkRestricted,
      handoffAvailability: input.handoffAvailability,
      repository: input.repository,
    }),
  });
  return attemptId;
}

function bilanOf(
  attemptId: string,
  contractId: string,
  consulted: RealizationBilan["consulted"],
): RealizationBilan {
  return {
    kind: "nora-realization-bilan",
    attemptId,
    contractId,
    contractVersion: 1,
    contractFingerprint: CONTRACT_FP,
    synthesis: "Synthèse fondée sur les sources autorisées.",
    analysis: "Analyse consultable.",
    gaps: "Review Handoff Git manquant.",
    impact: "Limité.",
    recommendation: "Poursuivre.",
    complements: [],
    rectifications: [],
    references: [],
    contentFingerprint: "b".repeat(64),
    stateFingerprint: "s".repeat(64),
    productionCommandId: null,
    sourceMessageId: null,
    producedAt: "2027-01-01T11:55:49.000Z",
    consulted,
  };
}

async function storeBilan(
  world: Awaited<ReturnType<typeof seedWorld>>,
  attemptId: string,
  consulted: RealizationBilan["consulted"],
  handoffId?: string | null,
) {
  await db.insert(realizationQualifications).values({
    id: newId("rqual"),
    attemptId,
    handoffId: handoffId ?? null,
    projectId: world.projectId,
    pilotId: world.pilotId,
    status: "RECORDED",
    rubricsJson: "[]",
    verdict: "INDETERMINATE",
    noraAnalysisMarkdown: encodeBilan(bilanOf(attemptId, world.contractId, consulted)),
    limitsJson: JSON.stringify([BILAN_MARKER, "EXPLICIT_ANALYSIS_HOLDER_NO_BUSINESS_VERDICT"]),
    historyJson: "[]",
  });
}

async function storeReply(
  world: Awaited<ReturnType<typeof seedWorld>>,
  attemptId: string,
  text: string,
) {
  const messageId = newId("msg");
  await db.insert(messages).values({
    id: messageId,
    conversationId: world.conversationId,
    role: "assistant",
    content: text,
    status: "COMPLETE",
    ordinal: 1,
  });
  await db.insert(conversationTurnCommands).values({
    id: newId("turn"),
    conversationId: world.conversationId,
    ownerPilotId: world.pilotId,
    clientTurnKey: newId("key"),
    requestFingerprint: newId("fp"),
    operationId: newId("op"),
    status: "COMPLETE",
    assistantMessageId: messageId,
    resultJson: JSON.stringify({
      realizationSelection: `dossier:${attemptId}:snap:qual`,
      mobilizedAttemptIds: [attemptId],
      realizationBilan: { result: "created", attemptId, contentFingerprint: "b".repeat(64), reason: null },
    }),
  });
  return messageId;
}

async function attachRepo(world: Awaited<ReturnType<typeof seedWorld>>, fullName: string) {
  const authId = newId("iauth");
  const repositoryId = newId("arepo");
  await db.insert(integrationAuthorizations).values({
    id: authId,
    pilotId: world.pilotId,
    provider: "github",
    status: "CONNECTED",
    metadataJson: "{}",
  });
  await db.insert(authorizedRepositories).values({
    id: repositoryId,
    pilotId: world.pilotId,
    authorizationId: authId,
    owner: fullName.split("/")[0]!,
    name: fullName.split("/")[1]!,
    fullName,
    status: "ACTIVE",
  });
  await db.insert(projectGitLinks).values({
    id: newId("glink"),
    projectId: world.projectId,
    pilotId: world.pilotId,
    repositoryId,
    status: "ATTACHED",
  });
  return repositoryId;
}

function scope(world: Awaited<ReturnType<typeof seedWorld>>, attemptId: string) {
  return {
    pilotId: world.pilotId,
    projectId: world.projectId,
    attemptId,
    budget: { remainingCalls: 8, remainingChars: 200000 },
  };
}

describe("realization bilan restitution", () => {
  it("S1 restitutes a local LIVE bilan when the Git handoff is absent and a runtime SDK copy exists", async () => {
    const world = await seedWorld();
    const attemptId = await insertAttempt(world);
    const handoffId = newId("rhf");
    await db.insert(realizationHandoffs).values({
      id: handoffId,
      attemptId,
      projectId: world.projectId,
      pilotId: world.pilotId,
      contractId: world.contractId,
      contractVersion: 1,
      contractFingerprint: CONTRACT_FP,
      status: "RECEIVED",
      reportMarkdown: SDK_TEXT,
      manifestJson: JSON.stringify({ _provenance: { acquisition: "RUNTIME_COLLECTED" } }),
      integrityHash: "hash-runtime-copy",
      sourceKind: "CURSOR",
    });
    await storeBilan(world, attemptId, [
      { ref: `technical-contract:${world.contractId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: CONTRACT_FP },
      { ref: `sdk-report:${attemptId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: SDK_SHA },
      { ref: `handoff-report:${handoffId}`, kind: "REPORT", coverage: "DENIED", versionOrSha: null },
      { ref: `workspace-file:${attemptId}:index.html`, kind: "REPORT", coverage: "DENIED", versionOrSha: null },
      { ref: `realization:${attemptId}:sdk`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: SDK_SHA },
    ], handoffId);
    const reply = "Le bilan s'appuie sur le contrat et le rapport SDK.";
    const messageId = await storeReply(world, attemptId, reply);
    await db.insert(knowledgeAcquis).values({
      id: newId("acq"),
      preparationId: world.preparationId,
      projectId: world.projectId,
      ownerPilotId: world.pilotId,
      kind: "FACT",
      statement: "Analyse Nora absente pour cette réalisation.",
      provenanceJson: JSON.stringify({
        sourceKind: "nora",
        contributionKind: "nora_analysis",
        sourceId: attemptId,
      }),
    });

    const access = await resolveStudioRestitutionAccess({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(access.sdkAuthorized).toBe(true);
    expect(access.contentAuthorized).toBe(false);
    expect(access.reason).toBe("SDK_ONLY");
    expect(access.handoff).toBeNull();

    const stored = (await db.select().from(realizationHandoffs).where(eq(realizationHandoffs.id, handoffId)))[0];
    expect(stored?.reportMarkdown).toBe(SDK_TEXT);
    const view = await getRealizationHandoff({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(view.handoff).toBeNull();
    expect(view.limits).toContain("RUNTIME_SDK_COPY_NOT_GIT_HANDOFF");

    const bilan = await readRealizationBilan({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(bilan.found && !bilan.restricted).toBe(true);
    const consult = await consultRealizationBilan({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(consult.restricted).toBe(false);
    expect(consult.sources.handoffDetained).toBe(false);
    expect(consult.analysis?.synthesis).toContain("sources autorisées");

    const listed = await listMessages(world.pilotId, world.preparationId);
    expect(listed.find((item) => item.id === messageId)?.content).toContain(reply);
    expect(listed.find((item) => item.id === messageId)?.content).not.toBe("");
    const cognitive = await listMessagesForCognitiveContext(world.pilotId, world.preparationId);
    expect(cognitive.find((item) => item.id === messageId)?.content).toContain(reply);

    const sdk = await readSdkOriginalReport(scope(world, attemptId));
    expect(sdk.coverage).toBe("CONSULTED");
    const handoff = await readRealizationHandoffReport(scope(world, attemptId));
    expect(handoff.coverage).toBe("NOT_FOUND");
    expect(handoff.content).toBeNull();
    const workspace = await readAttemptWorkspaceFile(scope(world, attemptId), "index.html");
    expect(workspace.coverage).toBe("DENIED");
    const inventory = await listRealizationEvidence(scope(world, attemptId));
    const handoffPiece = (inventory.pieces as Array<{ kind: string; coverage: string; status?: string }>).find(
      (item) => item.kind === "HANDOFF_REPORT",
    );
    expect(handoffPiece?.coverage).toBe("NOT_FOUND");

    const continuity = await resolveRealizationContinuityContext({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(continuity.bilanAvailable).toBe(true);
    const acquis = await filterAcquisForConsultation(world.pilotId, [
      {
        provenanceJson: JSON.stringify({
          sourceKind: "nora",
          contributionKind: "nora_analysis",
          sourceId: attemptId,
        }),
      },
    ]);
    expect(acquis).toHaveLength(1);
  });

  it("S2 restitutes SDK-only sources when no handoff row exists", async () => {
    const world = await seedWorld();
    const attemptId = await insertAttempt(world);
    await storeBilan(world, attemptId, [
      { ref: `sdk-report:${attemptId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: SDK_SHA },
    ]);
    const access = await resolveStudioRestitutionAccess({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(access.reason).toBe("SDK_ONLY");
    const bilan = await readRealizationBilan({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(bilan.found && !bilan.restricted).toBe(true);
    const handoff = await readRealizationHandoffReport(scope(world, attemptId));
    expect(handoff.coverage).toBe("NOT_FOUND");
  });

  it("S3 keeps the nominal Git path unchanged", async () => {
    const world = await seedWorld();
    const fullName = `studio/nominal-${newId("nm").slice(-6)}`;
    await attachRepo(world, fullName);
    const attemptId = await insertAttempt(world, {
      repository: fullName,
      handoffAvailability: "received",
    });
    const handoffId = newId("rhf");
    const handoffMarkdown = "Review Handoff Git distinct du rapport SDK.";
    await db.insert(realizationHandoffs).values({
      id: handoffId,
      attemptId,
      projectId: world.projectId,
      pilotId: world.pilotId,
      contractId: world.contractId,
      contractVersion: 1,
      contractFingerprint: CONTRACT_FP,
      status: "RECEIVED",
      reportMarkdown: handoffMarkdown,
      manifestJson: JSON.stringify({ _provenance: { acquisition: "RUNTIME_COLLECTED" } }),
      integrityHash: "hash-git",
    });
    await storeBilan(world, attemptId, [
      { ref: `sdk-report:${attemptId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: SDK_SHA },
      {
        ref: `handoff-report:${handoffId}`,
        kind: "REPORT",
        coverage: "CONSULTED",
        versionOrSha: createHash("sha256").update(handoffMarkdown, "utf8").digest("hex"),
      },
    ], handoffId);
    const access = await resolveStudioRestitutionAccess({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(access.contentAuthorized).toBe(true);
    expect(access.reason).toBe("AUTHORIZED");
    const handoff = await readRealizationHandoffReport(scope(world, attemptId));
    expect(handoff.coverage).toBe("CONSULTED");
    const bilan = await readRealizationBilan({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(bilan.found && !bilan.restricted).toBe(true);
  });

  it("S4 does not mask a reply because a discovered or refused source was not consulted", async () => {
    const world = await seedWorld();
    const attemptId = await insertAttempt(world);
    await storeBilan(world, attemptId, [
      { ref: `sdk-report:${attemptId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: SDK_SHA },
      { ref: `realization-inventory:${attemptId}`, kind: "REPORT", coverage: "DISCOVERED", versionOrSha: null },
      { ref: `handoff-report:${newId("rhf")}`, kind: "REPORT", coverage: "DENIED", versionOrSha: null },
      { ref: `workspace-file:${attemptId}:README.md`, kind: "REPORT", coverage: "NOT_FOUND", versionOrSha: null },
    ]);
    const reply = "Réponse fondée uniquement sur le rapport SDK.";
    const messageId = await storeReply(world, attemptId, reply);
    const listed = await listMessages(world.pilotId, world.preparationId);
    expect(listed.find((item) => item.id === messageId)?.content).toContain(reply);
    const bilan = await readRealizationBilan({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(bilan.found && !bilan.restricted).toBe(true);
  });

  it("S5 withholds derived content after a real Git revocation", async () => {
    const world = await seedWorld();
    const fullName = `studio/revoke-${newId("nm").slice(-6)}`;
    const repositoryId = await attachRepo(world, fullName);
    const attemptId = await insertAttempt(world, {
      repository: fullName,
      handoffAvailability: "received",
    });
    const handoffId = newId("rhf");
    const handoffMarkdown = "Contenu Git protégé du Review Handoff.";
    await db.insert(realizationHandoffs).values({
      id: handoffId,
      attemptId,
      projectId: world.projectId,
      pilotId: world.pilotId,
      contractId: world.contractId,
      contractVersion: 1,
      contractFingerprint: CONTRACT_FP,
      status: "RECEIVED",
      reportMarkdown: handoffMarkdown,
      manifestJson: JSON.stringify({ filesCreated: ["secret.ts"] }),
      integrityHash: "hash-revoke",
    });
    await storeBilan(world, attemptId, [
      { ref: `sdk-report:${attemptId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: SDK_SHA },
      {
        ref: `handoff-report:${handoffId}`,
        kind: "REPORT",
        coverage: "CONSULTED",
        versionOrSha: createHash("sha256").update(handoffMarkdown, "utf8").digest("hex"),
      },
    ], handoffId);
    const reply = "La réponse paraphrase le Review Handoff Git.";
    const messageId = await storeReply(world, attemptId, reply);
    expect((await listMessages(world.pilotId, world.preparationId)).find((item) => item.id === messageId)?.content).toContain(reply);

    await db.update(authorizedRepositories).set({ status: "REMOVED" }).where(eq(authorizedRepositories.id, repositoryId));
    await db.update(projectGitLinks).set({ status: "DETACHED" }).where(eq(projectGitLinks.repositoryId, repositoryId));
    const access = await resolveStudioRestitutionAccess({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(access.reason).toBe("ACCESS_NOT_CURRENT");
    expect(access.contentAuthorized).toBe(false);
    const bilan = await readRealizationBilan({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(bilan.found && bilan.restricted).toBe(true);
    const listed = await listMessages(world.pilotId, world.preparationId);
    expect(listed.find((item) => item.id === messageId)?.content).toBe("");
    const cognitive = await listMessagesForCognitiveContext(world.pilotId, world.preparationId);
    expect(cognitive.find((item) => item.id === messageId)?.content ?? "").not.toContain(reply);
    const continuity = await resolveRealizationContinuityContext({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(continuity.bilanAvailable).toBe(false);
    const handoff = await readRealizationHandoffReport(scope(world, attemptId));
    expect(handoff.coverage).toBe("DENIED");
    expect(handoff.content).toBeNull();
  });

  it("S6 keeps mixed SDK and revoked Git content restricted", async () => {
    const world = await seedWorld();
    const fullName = `studio/mixed-${newId("nm").slice(-6)}`;
    const repositoryId = await attachRepo(world, fullName);
    const attemptId = await insertAttempt(world, {
      repository: fullName,
      handoffAvailability: "received",
    });
    const handoffId = newId("rhf");
    await db.insert(realizationHandoffs).values({
      id: handoffId,
      attemptId,
      projectId: world.projectId,
      pilotId: world.pilotId,
      contractId: world.contractId,
      contractVersion: 1,
      contractFingerprint: CONTRACT_FP,
      status: "RECEIVED",
      reportMarkdown: "Handoff mixte.",
      manifestJson: "{}",
      integrityHash: "hash-mixed",
    });
    await storeBilan(world, attemptId, [
      { ref: `sdk-report:${attemptId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: SDK_SHA },
      { ref: `handoff-report:${handoffId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: null },
    ], handoffId);
    await db.update(authorizedRepositories).set({ status: "REMOVED" }).where(eq(authorizedRepositories.id, repositoryId));
    const bilan = await readRealizationBilan({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(bilan.found && bilan.restricted).toBe(true);
    const sdk = await readSdkOriginalReport(scope(world, attemptId));
    expect(sdk.coverage).toBe("CONSULTED");
    const handoff = await readRealizationHandoffReport(scope(world, attemptId));
    expect(handoff.content).toBeNull();
  });

  it("S7 does not invent or expose an unauthorized SDK report", async () => {
    const world = await seedWorld();
    const attemptId = await insertAttempt(world, { sdkRestricted: true });
    await storeBilan(world, attemptId, [
      { ref: `sdk-report:${attemptId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: SDK_SHA },
    ]);
    const access = await resolveStudioRestitutionAccess({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(access.sdkAuthorized).toBe(false);
    const sdk = await readSdkOriginalReport(scope(world, attemptId));
    expect(sdk.content).toBeNull();
    expect(sdk.coverage).not.toBe("CONSULTED");
    const bilan = await readRealizationBilan({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(bilan.found && bilan.restricted).toBe(true);
  });

  it("S8 refuses another pilot, another project and a mismatched fingerprint", async () => {
    const world = await seedWorld();
    const other = await seedWorld();
    const attemptId = await insertAttempt(world);
    await storeBilan(world, attemptId, [
      { ref: `sdk-report:${attemptId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: "e".repeat(64) },
    ]);
    const foreign = await readRealizationBilan({
      pilotId: other.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(foreign.found).toBe(false);
    const wrongProject = await resolveStudioRestitutionAccess({
      pilotId: world.pilotId,
      projectId: other.projectId,
      attemptId,
    });
    expect(wrongProject.contentAuthorized).toBe(false);
    expect(wrongProject.sdkAuthorized).toBe(false);
    const bilan = await readRealizationBilan({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(bilan.found && bilan.restricted).toBe(true);
  });

  it("S9 does not qualify a runtime SDK copy as a received Git Review Handoff", async () => {
    const world = await seedWorld();
    const attemptId = await insertAttempt(world);
    const handoffId = newId("rhf");
    await db.insert(realizationHandoffs).values({
      id: handoffId,
      attemptId,
      projectId: world.projectId,
      pilotId: world.pilotId,
      contractId: world.contractId,
      contractVersion: 1,
      contractFingerprint: CONTRACT_FP,
      status: "RECEIVED",
      reportMarkdown: SDK_TEXT,
      manifestJson: JSON.stringify({ _provenance: { acquisition: "RUNTIME_COLLECTED" } }),
      integrityHash: "hash-s9",
    });
    const rows = await db.select().from(realizationHandoffs).where(eq(realizationHandoffs.attemptId, attemptId));
    expect(rows).toHaveLength(1);
    const access = await resolveStudioRestitutionAccess({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(access.reason).toBe("SDK_ONLY");
    expect(access.handoff).toBeNull();
    const view = await getRealizationHandoff({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId,
    });
    expect(view.status).toBe("MISSING");
    expect(rows[0]?.status).toBe("RECEIVED");
  });
});

```

## 9. Comparaison avant / après

Avant : une tentative LIVE sans dépôt Git, SDK autorisé, handoff Git absent, produisait `ORIGIN_UNDETERMINED` ou `SDK_ONLY` avec `contentAuthorized=false`, puis masquait réponses et bilan.
Après : la même configuration qualifie la copie runtime comme non-handoff Git, restitue le bilan et les réponses fondés sur les sources encore autorisées, et présente le Review Handoff Git comme manquant.

## 10. Matrice S1–S10

| ID | Attendu | Observé | Preuve | Statut |
| --- | --- | --- | --- | --- |
| S1 | Réponse et bilan consultables, handoff manquant, aucun droit Git supplémentaire | PASS après correctif ; FAIL avant sur `ORIGIN_UNDETERMINED` | `realization-bilan-restitution.pg.test.ts` | PASS |
| S2 | Restitution SDK_ONLY sans ligne handoff | PASS après ; FAIL avant, bilan restreint | même fichier | PASS |
| S3 | Parcours Git nominal inchangé | AUTHORIZED, handoff CONSULTED, bilan lisible | même fichier | PASS |
| S4 | Source découverte, refusée ou indisponible ne masque pas | PASS après ; FAIL avant, réponse masquée | même fichier | PASS |
| S5 | Révocation Git réelle masque dérivés | ACCESS_NOT_CURRENT, bilan restreint, réponse vidée | même fichier | PASS |
| S6 | Mixte SDK + Git révoqué sans fuite | bilan restreint, SDK encore lisible, handoff sans contenu | même fichier | PASS |
| S7 | SDK non autorisé non exposé | sdkAuthorized false, bilan restreint | même fichier | PASS |
| S8 | Isolation pilote/projet/empreinte | refus et restriction | même fichier | PASS |
| S9 | Copie runtime non qualifiée comme handoff Git | SDK_ONLY, vue MISSING, ligne historique RECEIVED conservée | même fichier | PASS |
| S10 | Incident RECETTE consultable sans mutation | lecture produit : bilan lisible, 0 réponse masquée, handoff MISSING, SDK CONSULTED, workspace DENIED, compteurs inchangés | script lecture seule sur runtime RECETTE `bc8f46d63` | PASS produit ; UI authentifiée NOT RUN |

## 11. Validations techniques

- Baseline S1–S9 sur code non modifié : 4 FAIL / 5 PASS
- Après correctif : unit 4/4, PG 9/9
- `npm run test:unit` : 16 failed / 2319 passed ; baseline main : 16 failed / 2315 passed. Les 16 échecs sont historiques. +4 PASS = nouveaux tests unitaires.
- `npm run test:integration` : 100 failed / 967 passed ; baseline : 99–100 failed selon rejeu. Aucun nouvel échec attribuable au correctif. Les 4 échecs `realization-bilan.pg.test.ts` et les 3 échecs `studio-qualification-finalization.pg.test.ts` sont reproduits à la base.
- `npx tsc --noEmit` : diagnostics historiques dans les tests ; aucun diagnostic nouveau dans les fichiers touchés. Dette TypeScript historique conservée.
- `npm run lint` : warnings historiques, exit 0
- `npm run build` : PASS, DEV build `8z-CukCzJBZ7HV9e9U4aM`
- `npm run ci:qualify` : PASS, CI vitest 77/77, browser 17/17
- `npm run test:e2e` produit hors CI : NOT RUN. Les parcours bilan Playwright existants n'ont pas été relancés hors CI.

## 12. Preuves DEV et RECETTE

DEV `:3100` : login 200, test login 200, portefeuille servi, build `8z-CukCzJBZ7HV9e9U4aM`, SHA `bc8f46d63`. Le projet incident n'existe pas en DEV.
RECETTE `:3200` : login 200, test login 403, session absente 401, process cwd worktree `sfia-wt-recette-bc8f46d63`, build `PcmWR9pdsbPeWlG9kkorO`, lane RECETTE, Git REAL, Cursor LIVE.
Sauvegarde et restore isolé vérifiés. Candidat précédent conservé.
S10 lecture produit après livraison, sans nouveau tour Nora :
- access `SDK_ONLY`, `contentAuthorized=false`, `sdkAuthorized=true`
- bilan found, restricted false
- handoff view MISSING / `RUNTIME_SDK_COPY_NOT_GIT_HANDOFF`
- SDK CONSULTED, handoff NOT_FOUND, workspace DENIED
- conversation withheld 0
- continuity bilanAvailable true
Empreintes messages, bilan, handoff et acquis inchangées. Compteurs 41/35/1470/15/14/726/176 inchangés.

## 13. Impact données, sécurité, Fake/Real

Aucune migration. Aucune réécriture. La ligne handoff historique reste `RECEIVED` en base et n'est plus projetée comme Review Handoff Git.
Les tests PG sont déterministes. La reconsultation RECETTE n'est pas une nouvelle exécution LIVE Cursor.
Réserve cookies same-host non traitée.

## 14. Réserves et décisions attendues

- Réception Morris de la consultation UI authentifiée en RECETTE
- Nouvelle demande naturelle de bilan par Morris, non exécutée par l'intégrateur
- Échecs unitaires et d'intégration historiques hors CI canonique
- Dette TypeScript historique des tests
- R08 second compte toujours différé
- Cookies same-host toujours ouverts

## 15. Instruction ChatGPT

Consulter le Review Handoff GitHub `sfia/review-handoff` / `sfia-review-handoff/latest-chatgpt-review.md` avant toute revue. Le candidat projet reste local et non poussé.
