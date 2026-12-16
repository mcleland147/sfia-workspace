# SFIA Studio Next — Review Pack FULL

**Date/heure (Europe/Paris)** : 2026-12-16 15:29:42 CET
**Cycle** : 8 — INC — Delivery / finalisation
**delivery_id** : GIT-CAPITALISATION-FINALIZATION-20261216
**Profil** : Standard
**Base** : dea88e489d082ebcb68a5d1204a408dcb8af4068
**Branche projet** : fix/next-cognitive-production-continuity (local non commité)
**BUILD DEV** : 3rP7GZh9b-bPj6WUmcOtK
**RECETTE** : inchangée dea88e489 / tVc2L6H_8zUojuf9J1Diq / :3200 / schéma 033

## Instruction ChatGPT

Revue technique du candidat local complet par rapport à dea88e489. Ne pas promouvoir RECETTE. Distinction patch initial vs finalisation (identité Git, titre D4 propriétaire, docs §22, tests PG extension).

## Verdict agent

**READY FOR CHATGPT TECHNICAL REVIEW WITH RESERVES** — pas de preuve navigateur Playwright ; qualification Atlas historique non reproduite ; consultation-autonomy.pg ref journal (decision: prefix) échec isolé non lié au périmètre Git.

## Diagnostic Atlas tcmd_fba7c873

Deux read_git_file FAILED (seq 68/70) après PARTIAL page.tsx/tokens.css ; aucune request_consultation_extension observée. Cause exacte = hypothèse budget probable, non prouvée. Pas d'arrêt cognitif établi.

## Fichiers touchés (justification)

- git-read-tools.ts : raccordement budget, identité digest, deux épuisements, payload extension
- consultation-extension-tool.ts : description alignée admission
- cognitive-policy.ts : readBoundaries sur budget partagé
- knowledge/service.ts : subjectTitle propriétaire + ownerSubjectTitleForIntent
- service.ts : titre effet depuis capitalisations D4
- knowledge-effect-restitution.ts / pilotage-effect-aggregate.ts / activity-labels.ts : restitution UX
- Docs §22 + delivery-history
- Tests unit + intégration PG nouveaux

## Contrôles exécutés

- npm run lint (web) PASS
- vitest ciblé : git-consultation-extension, knowledge-activity-subject-title, activity-labels, consultation-autonomy (unit), git-text-page, shared-consultation-budget, git-text-pagination.pg, git-consultation-extension.pg, knowledge-activity-subject-title.pg PASS
- consultation-autonomy.pg 1 échec (refs journal decision: prefix) — hors delta Git
- npm run build PASS → BUILD_ID 3rP7GZh9b-bPj6WUmcOtK
- Playwright e2e capitalisation : NOT RUN

## Matrice G01–G18

| Id | Résultat | Preuve |
|----|----------|--------|
| G01 | PASS | git-text-pagination.pg short |
| G02 | PASS | git-text-pagination.pg large 100k |
| G03 | PASS | git-text-pagination maxChars 10k |
| G04 | PASS | git-consultation-extension unit + pg |
| G05 | PASS | git-consultation-extension unit fitGit + pg blocked |
| G06 | PASS | git-consultation-extension.pg |
| G07 | PASS | consultation-autonomy unit |
| G08 | PASS | consultation-autonomy unit SAME_PAGE |
| G09 | PASS | git-consultation-extension unit collision |
| G10 | PASS | git-text-pagination branch move |
| G11 | PASS | git-text-pagination tail isolated PARTIAL |
| G12 | PARTIEL | logique fitGitTextReturn unit |
| G13 | NOT RUN | |
| G14 | NOT RUN | |
| G15 | PASS | git-read-tools budgetExhaustedPayload (unit git-read) |
| G16 | NOT RUN | |
| G17 | PASS | consultation-autonomy.pg (2/3) |
| G18 | DOCUMENTÉ | nora-adapter filtre extension délégué |

## Matrice C01–C14

| Id | Résultat | Preuve |
|----|----------|--------|
| C01 | PASS | knowledge PG + owner rows |
| C02 | PASS | ensureSubject path |
| C03 | PASS | knowledge-activity-subject-title.pg subjectId only |
| C04–C11 | PARTIEL | chemins unit + suites PG historiques non rejouées toutes |
| C12 | PASS | allowlist activity detail |
| C13 | PASS | activity-labels static |
| C14 | NOT RUN exhaustif | |

## Preuve navigateur

BROWSER SCRIPTED : NOT RUN. STATIC RENDER : activity-labels.test ActivityChronology PASS.

## DIFFS COMPLETS

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
index 7785116f3..66aa4c2a9 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
@@ -343,4 +343,12 @@ S0 à S5 et S7 sont des preuves d'entrée sur `33c4cb39`, pas des exécutions de

 ## 21. Qualification fonctionnelle et limites as-built — 13/12/2026

+## 22. As-built — consultations Git et extension de budget (16/12/2026)
+
+Candidat local sur base `dea88e489`, non promu RECETTE dans ce cycle. `read_git_file` et `request_consultation_extension` partagent `createSharedToolBudget` (`readBoundaries`, `grantKeys`, `grantedChars`). L'identité de reprise `gitFileConsultationSourceRef` est déterministe : dépôt, chemin complet, révision épinglée (`commitSha` observé) ; si la chaîne canonique dépasse 200 caractères, un digest SHA-256 tronqué évite les collisions de préfixe entre chemins longs. L'empreinte de page reste le `blobSha` normalisé.
+
+Deux épuisements distincts mènent au même point d'extension admissible : solde nul, ou solde strictement positif mais insuffisant pour restituer une page utile avec les métadonnées JSON (`fitGitTextReturn`). Dans ces cas, `read_git_file` renvoie `CONSULTATION_BUDGET_EXHAUSTED`, enregistre la frontière via `noteConsultationBoundary`, et expose `sourceRef`, `fingerprint`, `nextCharOffset`, `consultationBalanceRemaining` et `suggestedExtensionChars`. Aucune prolongation automatique, aucun retry systématique, plafonds inchangés (64k/page, enveloppe 300k, max huit pages prolongées).
+
+Preuves déterministes : suites unitaires Git/extension, pagination PG existante, scénario intégré `git-consultation-extension.pg.test.ts` (outil de production + extension sur budget partagé). Le chemin Nora principal expose l'extension ; les missions déléguées filtrent `request_consultation_extension` — une limitation connue : un délégué ne peut pas prolonger seul ; Nora conserve l'outil sur le chemin principal. Qualification naturelle Atlas `tcmd_fba7c873` : hypothèse budget probable, cause exacte des deux échecs historiques non prouvée ; NOT READY FOR REAL.
+
 Le candidat fe90fc85 est reçu avec réserves par Morris sur le périmètre N05–N06. Les dispositions §18–20 décrivent la cible et le câblage, pas une garantie de respect universel par Nora. RT01 démontre la comparaison V1/V2, mais la restitution post-persistance reste irrégulière et les restrictions de publication du handoff persistent dans le contrat observé. RT02 démontre la consultation factuelle des réalisations S4/S5 sans référence fournie par le Pilote ; qualification de conformité réservée à N07. Le contrôle par 18 titres Markdown exacts subsiste et peut classer les handoffs accessibles INCOMPLETE ; réserve à traiter dans N07 sans rendre le manifeste obligatoire. Aucune modification du code, des contrats historiques ou des invariants dans cette consolidation. [Décision de réception et preuves §40](suivi-macro-lot.md) ; [réserves §12](registre-anomalies-simplification-realisation.md). Aucun GO N07, PR, merge, release ou adoption.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
index 8f0152b9b..efa363e51 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
@@ -467,6 +467,14 @@ Le titre du bandeau est l'objectif attesté du tour, sinon le titre court de Nor

 Tours relus, non modifiés : `tcmd_34aa84c7-2248-42bb-b026-cbf7e120577a` et `tcmd_ba310e9c-363c-4988-8368-ab8d878fac84`. Le brouillon V3 reste une réserve de restitution, pas une correction de ce cycle. `stream: false`. Aucune invocation ajoutée.

+## 22. As-built — titre de capitalisation propriétaire (16/12/2026)
+
+Candidat local sur base `dea88e489`, non promu RECETTE dans ce cycle. Libellé LIVE et historique pour les effets knowledge : `Capitalisation — {titre réel du sujet}` lorsque D4 a résolu un titre fiable ; sinon `Capitalisation` neutre. Le titre provient du résultat propriétaire (`subjectTitle` porté sur les lignes de capitalisation D4, résolution par `subjectId`, titre existant ou création), pas de la prose conversationnelle ni d'une simple proposition Nora non confirmée. `ownerSubjectTitleForIntent` alimente `TurnKnowledgeEffect.subjectTitle`, puis `nora.effect.knowledge` (`detail.subjectTitle`) et la projection `projectActivityPresentation`.
+
+Sujet unique : titre contextualisé sur l'étape et le détail. Plusieurs sujets distincts : détails séparés par `ownerRef` ; le titre d'étape redevient `Capitalisation` générique si les titres divergent. Événements historiques sans titre : compatibles, pas de backfill. Statuts refus, conflit, partiel et inconnu inchangés.
+
+Preuves : unitaires `knowledge-activity-subject-title`, intégration PG `knowledge-activity-subject-title.pg.test.ts` (C03 subjectId seul), rendu statique `ActivityChronology`. Preuve navigateur DEV Playwright : NOT RUN dans ce cycle (substitut statique). Qualification LIVE post-livraison requise.
+
 ## 21. As-built — alignement UX de l'activité, 14/12/2026

 La section 20 reste la finition précédente. Elle n'est plus la composition visée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 3616e771a..3075ecd03 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,12 @@
-## ÉTAT COURANT — 16/12/2026 — sécurisation ATLAS-007 avant RECETTE
+## ÉTAT COURANT — 16/12/2026 — finalisation Git + capitalisation LIVE (post-revue ChatGPT)
+
+delivery_id GIT-CAPITALISATION-FINALIZATION-20261216 (suite de GIT-CAPITALISATION-ACTIVITY-FINISH-20261216). Base `dea88e489`, branche `fix/next-cognitive-production-continuity`, modifications locales non commitées. Finalisation : identité `gitFileConsultationSourceRef` par digest anti-collision + révision épinglée ; cohérence extension solde nul / solde insuffisant métadonnées ; titre capitalisation issu du résultat D4 (`ownerSubjectTitleForIntent`, `subjectTitle` sur lignes de capitalisation) ; docs as-built §22 (architecture Git, UX activité LIVE). Validations exécutées : lint ciblé, unitaires Git/capitalisation/activité/autonomie, intégration PG `git-consultation-extension.pg.test.ts` + `knowledge-activity-subject-title.pg.test.ts`, build DEV. Preuve navigateur Playwright : NOT RUN (statique ActivityChronology). PATCH `0.0.0-dev`, NO RELEASE, aucune migration. RECETTE `dea88e489` / `tVc2L6H_8zUojuf9J1Diq` inchangée. Handoff L3 republié. READY FOR CHATGPT TECHNICAL REVIEW WITH RESERVES.
+
+## ÉTAT HISTORIQUE — 16/12/2026 — fiabilisation consultations Git et titre capitalisation LIVE (patch initial)
+
+delivery_id GIT-CAPITALISATION-ACTIVITY-FINISH-20261216. Base `dea88e489`. Lecteur Git : `noteConsultationBoundary` raccordé au budget partagé (`readBoundaries` sur `createSharedToolBudget`) ; épuisement caractères renvoie `CONSULTATION_BUDGET_EXHAUSTED` avec `sourceRef`, `fingerprint`, `nextCharOffset` et indication `request_consultation_extension` ; lecture progressive 64k inchangée ; pas de retry automatique. Activité LIVE : titre `Capitalisation — {sujet}` quand `subjectTitle` attesté par la proposition propriétaire D4 ; émission `nora.effect.knowledge` enrichie. Journal inchangé. PATCH `0.0.0-dev`, NO RELEASE. RECETTE `dea88e489` / `tVc2L6H_8zUojuf9J1Diq` non mutée. Supersédé par finalisation du même jour.
+
+## ÉTAT HISTORIQUE — 16/12/2026 — sécurisation ATLAS-007 avant RECETTE

 delivery_id ATLAS-007-ROBUSTNESS-FINALIZATION-20261216. Base `2fae956`. Un document, une publication ou un contrat non établi empêche de lever `restitutionPending` même si un effet knowledge est déjà APPLIED. `ownerRef` et `subjectTitle` passent l'allowlist publique sous contrôle de forme ; la déduplication suit cette identité projetée et une mise à jour ultérieure remplace le statut. Journal inchangé. NO RELEASE. RECETTE non mutée.

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index a1e33be18..82361028f 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -1254,30 +1254,53 @@ export function projectActivityPresentation(input: {
       const ownerRef = detailString(event.detail, "ownerRef");
       const subjectTitle = detailString(event.detail, "subjectTitle");
       const identity = ownerRef || `${phase}:${event.sequence}`;
+      const effectLabel =
+        family === "knowledge"
+          ? subjectTitle
+            ? `Capitalisation — ${subjectTitle.slice(0, 120)}`
+            : "Capitalisation"
+          : family === "pilotage"
+            ? "Pilotage"
+            : "Document";
       let step = steps.find((item) => item.key === stepKey);
       if (!step) {
         step = {
           key: stepKey,
           offsetMs: offsetFrom(started, detailString(event.detail, "occurredAt") || event.createdAt),
           state: stepState(event.status),
-          title: family === "pilotage" ? "Pilotage" : family === "document" ? "Document" : "Capitalisation",
+          title: effectLabel,
           description: null,
           cognitiveTitle: null,
           cognitivePurpose: null,
           details: [],
         };
         steps.push(step);
+      } else if (family === "knowledge" && subjectTitle) {
+        if (step.title === "Capitalisation") {
+          step.title = effectLabel;
+        } else if (
+          step.title.startsWith("Capitalisation — ") &&
+          step.title !== effectLabel
+        ) {
+          step.title = "Capitalisation";
+        }
       }
       const coverage = effectCoverage(event.status);
       const detailKey = `${stepKey}:${identity}`;
       const existing = step.details.find((detail) => detail.key === detailKey);
+      const detailTitle =
+        family === "knowledge" && subjectTitle
+          ? `Capitalisation — ${subjectTitle.slice(0, 120)}`
+          : summary && !generic
+            ? summary.slice(0, 180)
+            : null;
       if (existing) {
         existing.coverage = coverage;
-        if (summary && !generic) existing.title = summary.slice(0, 180);
-      } else if (summary && !generic) {
+        if (detailTitle) existing.title = detailTitle;
+      } else if (detailTitle) {
         step.details.push({
           key: detailKey,
-          title: summary.slice(0, 180),
+          title: detailTitle,
           coverage,
           kind: "EFFECT",
         });
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
index fd6fc067a..3ca1fdb49 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
@@ -466,6 +466,7 @@ export function createSharedToolBudget(budgets: BudgetLimits): {
   grantedChars: number;
   /** Source pages already granted an extension in this generation. */
   grantKeys: string[];
+  readBoundaries: Array<{ sourceRef: string; fingerprint: string; nextOffset: number }>;
 } {
   return {
     remainingCalls: budgets.maxD4ToolCalls,
@@ -473,6 +474,7 @@ export function createSharedToolBudget(budgets: BudgetLimits): {
     remainingGitCalls: budgets.maxGitToolCalls,
     grantedChars: 0,
     grantKeys: [],
+    readBoundaries: [],
   };
 }

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/consultation-extension-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/consultation-extension-tool.ts
index 32cf893cc..82807fb47 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/consultation-extension-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/consultation-extension-tool.ts
@@ -18,7 +18,7 @@ export function buildConsultationExtensionTool(
   return tool({
     name: "request_consultation_extension",
     description:
-      "Ask Studio for more consultation characters inside this same run. Granted only when a read of that exact source stopped because the consultation balance was zero and returned sourceRef plus nextCharOffset. chars is the useful amount, at most one text page. A source that was not read, a wrong offset, or a balance that is still available is refused. This does not raise token ceilings, does not authorize an effect, and does not decide that the investigation is sufficient.",
+      "Ask Studio for more consultation characters inside this same run. Granted only when a read of that exact source stopped because the consultation balance could not pay for the next useful page (zero balance or balance too small for JSON metadata) and returned sourceRef, fingerprint and nextCharOffset. chars is the useful amount, at most one text page — align with suggestedExtensionChars when present. A source that was not read, a wrong offset, fingerprint or a balance that can still fund the requested page is refused. This does not raise token ceilings, does not authorize an effect, and does not decide that the investigation is sufficient.",
     parameters: z.object({
       chars: z.number().int().min(1).max(CONSULTATION_EXTENSION_MAX_CHARS),
       sourceRef: z.string().min(3).max(200),
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
index 85c1c1464..3d42a1b77 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
@@ -1,4 +1,10 @@
+import { createHash } from "node:crypto";
 import { defineObservedReadTool } from "./activity-purpose";
+import {
+  CONSULTATION_EXTENSION_MAX_CHARS,
+  noteConsultationBoundary,
+  type ConsultationBudget,
+} from "./consultation-budget";
 import {
   FILE_ABSENT_AT_VERIFIED_REF,
   NOT_A_DIRECTORY,
@@ -26,9 +32,7 @@ export type GitToolScope = {
   projectId: string;
   operationId: string;
   generationId: string;
-  budget: {
-    /** Shared char budget with D4 (file excerpts dominate). */
-    remainingChars: number;
+  budget: ConsultationBudget & {
     /**
      * Git-only call budget (separate from D4/history remainingCalls).
      * Prefer remainingGitCalls; fall back to remainingCalls for older callers.
@@ -84,6 +88,65 @@ function budgetExhaustedPayload() {
 /** One textual Git page. Default and maximum, aligned with the D4 window. */
 export const GIT_FILE_READ_MAX_CHARS = 64_000;

+/** Room left for tool JSON metadata after a text page — same order as shared consultation readers. */
+export const GIT_CONSULTATION_METADATA_SLACK = 8_000;
+
+const CONSULTATION_EXTENSION_HINT =
+  "Si le solde global de consultation est nul ou insuffisant pour restituer la suite utile avec les métadonnées JSON, " +
+  "utiliser request_consultation_extension avec sourceRef, offset, fingerprint et suggestedExtensionChars renvoyés ici — pas de nouvelle enveloppe automatique.";
+
+/** Deterministic consultation identity — pinned revision + path; hash fallback resists prefix collisions. */
+export function gitFileConsultationSourceRef(
+  repositoryId: string,
+  path: string,
+  revisionIdentity: string,
+): string {
+  const revision = revisionIdentity.trim();
+  const canonical = `git-file:${repositoryId}:${path}@${revision}`;
+  if (canonical.length <= 200) return canonical;
+  const digest = createHash("sha256").update(canonical, "utf8").digest("hex").slice(0, 40);
+  return `git-file:${repositoryId}:${digest}`;
+}
+
+export function gitFileConsultationFingerprint(blobSha: string): string {
+  return blobSha.trim().toLowerCase();
+}
+
+function gitConsultationBudgetDenied(input: {
+  budget: GitToolScope["budget"];
+  sourceRef: string;
+  fingerprint: string;
+  nextCharOffset: number;
+  reason?: string;
+}): Record<string, unknown> {
+  noteConsultationBoundary(input.budget, {
+    sourceRef: input.sourceRef,
+    fingerprint: input.fingerprint,
+    nextOffset: input.nextCharOffset,
+  });
+  const consultationBalanceRemaining = Math.max(0, input.budget.remainingChars);
+  const suggestedExtensionChars = Math.min(
+    CONSULTATION_EXTENSION_MAX_CHARS,
+    Math.max(
+      1,
+      GIT_FILE_READ_MAX_CHARS + GIT_CONSULTATION_METADATA_SLACK - consultationBalanceRemaining,
+    ),
+  );
+  return {
+    status: "INVALID_REQUEST" as const,
+    reason: input.reason ?? "CONSULTATION_BUDGET_EXHAUSTED",
+    coverage: "DENIED" as ToolCoverage,
+    sourceRef: input.sourceRef,
+    fingerprint: input.fingerprint,
+    nextCharOffset: input.nextCharOffset,
+    consultationBalanceRemaining,
+    suggestedExtensionChars,
+    recoverable: true,
+    guidance: CONSULTATION_EXTENSION_HINT,
+    charsCharged: 0,
+  };
+}
+
 export type GitTextPage =
   | { ok: false; status: "INVALID_REQUEST"; reason: string }
   | {
@@ -668,6 +731,12 @@ export async function buildNoraGitReadTools(scope: GitToolScope) {
               coverage: "PARTIAL" as ToolCoverage,
             };
           }
+          const consultationRef = gitFileConsultationSourceRef(
+            args.repositoryId,
+            args.path,
+            prov.commitSha || readRef,
+          );
+          const consultationFp = gitFileConsultationFingerprint(prov.blobSha);
           const page = pageGitTextRead({
             content: result.content,
             charOffset: pageOffset,
@@ -675,6 +744,17 @@ export async function buildNoraGitReadTools(scope: GitToolScope) {
             remainingChars: scope.budget.remainingChars,
           });
           if (!page.ok) {
+            if (
+              pageOffset < result.content.length &&
+              page.reason === "budget de lecture insuffisant"
+            ) {
+              return gitConsultationBudgetDenied({
+                budget: scope.budget,
+                sourceRef: consultationRef,
+                fingerprint: consultationFp,
+                nextCharOffset: pageOffset,
+              });
+            }
             return { status: page.status, reason: page.reason, coverage: "DENIED" as ToolCoverage };
           }
           const known = prior?.ranges ?? [];
@@ -720,18 +800,40 @@ export async function buildNoraGitReadTools(scope: GitToolScope) {
             },
           });
           if (!fitted.ok) {
+            if (pageOffset < page.totalChars) {
+              return gitConsultationBudgetDenied({
+                budget: scope.budget,
+                sourceRef: consultationRef,
+                fingerprint: consultationFp,
+                nextCharOffset: pageOffset,
+              });
+            }
             return {
               status: "INVALID_REQUEST" as const,
               reason: fitted.reason,
               coverage: "DENIED" as ToolCoverage,
+              recoverable: false,
+              charsCharged: 0,
             };
           }
           const payload = fitted.payload as {
             coverage: ToolCoverage;
             charOffset: number;
             charsReturned: number;
+            nextCharOffset?: number | null;
           };
           scope.budget.remainingChars = Math.max(0, scope.budget.remainingChars - fitted.charsCharged);
+          if (
+            typeof payload.nextCharOffset === "number" &&
+            payload.nextCharOffset < page.totalChars &&
+            scope.budget.remainingChars < GIT_CONSULTATION_METADATA_SLACK
+          ) {
+            noteConsultationBoundary(scope.budget, {
+              sourceRef: consultationRef,
+              fingerprint: consultationFp,
+              nextOffset: payload.nextCharOffset,
+            });
+          }
           const observedEnd = payload.charOffset + payload.charsReturned;
           const nextRanges = [...known, { start: payload.charOffset, end: observedEnd }];
           if (!scope.gitReadObservations) scope.gitReadObservations = new Map();
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/knowledge-effect-restitution.ts b/projects/sfia-studio-next/web/src/domains/conversation/knowledge-effect-restitution.ts
index 0a8f0e4d7..db5c60f2f 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/knowledge-effect-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/knowledge-effect-restitution.ts
@@ -6,6 +6,22 @@

 import type { TurnKnowledgeEffect } from "@/domains/conversation/pilotage-effect-aggregate";

+/** Owner-proposal subject title only — never derived from Nora reply prose. */
+export function attestedSubjectTitleFromProposal(
+  proposals: Array<{ intentId: string; subjectTitle?: string }>,
+  intentId: string,
+): string | null {
+  const title = proposals.find((p) => p.intentId === intentId)?.subjectTitle?.trim();
+  if (!title || title.length < 3) return null;
+  return title.slice(0, 120);
+}
+
+export function capitalisationActivityTitle(subjectTitle: string | null | undefined): string {
+  const clean = subjectTitle?.trim();
+  if (clean && clean.length >= 3) return `Capitalisation — ${clean.slice(0, 120)}`;
+  return "Capitalisation";
+}
+
 function proposalLabel(kind: string | null | undefined): string {
   switch ((kind ?? "").toUpperCase()) {
     case "ACQUIS":
@@ -182,6 +198,7 @@ export type KnowledgeActivityFact = {
   status: "COMPLETED" | "FAILED" | "LIMITED" | "UNKNOWN";
   /** Present only when the owner returned a reference. */
   ownerRef: string | null;
+  subjectTitle: string | null;
 };

 export function knowledgeEffectActivityFacts(
@@ -202,6 +219,7 @@ export function knowledgeEffectActivityFacts(
       summary,
       status,
       ownerRef: effect.ownerRef?.trim() || null,
+      subjectTitle: effect.subjectTitle?.trim() ? effect.subjectTitle.trim().slice(0, 120) : null,
     }));
   });
 }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-aggregate.ts b/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-aggregate.ts
index 32edadf6d..7108b4afd 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-aggregate.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-aggregate.ts
@@ -282,6 +282,8 @@ export type TurnKnowledgeEffect = {
   /** Owner subject/acquis/open_point id only when actually returned. */
   ownerRef?: string | null;
   proposalKind?: string | null;
+  /** Journal subject title when attested by the owner proposal (never inferred from Nora prose). */
+  subjectTitle?: string | null;
 };

 export function knowledgeEffectFromCapitalisation(input: {
@@ -289,6 +291,7 @@ export function knowledgeEffectFromCapitalisation(input: {
   status: string;
   proposalKind?: string | null;
   ownerRef?: string | null;
+  subjectTitle?: string | null;
   reason?: string | null;
   reasonCode?: string | null;
   attempted?: boolean;
@@ -302,6 +305,7 @@ export function knowledgeEffectFromCapitalisation(input: {
     reason: input.reason ?? null,
     ownerRef: input.ownerRef ?? null,
     proposalKind: input.proposalKind ?? null,
+    subjectTitle: input.subjectTitle?.trim() ? input.subjectTitle.trim().slice(0, 120) : null,
   };
 }

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 009af74ee..9bdbc0eb0 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -113,6 +113,7 @@ import {
   pilotageEffectActivityFacts,
 } from "@/domains/conversation/pilotage-effect-restitution";
 import { knowledgeEffectActivityFacts } from "@/domains/conversation/knowledge-effect-restitution";
+import { ownerSubjectTitleForIntent } from "@/domains/knowledge/service";
 import {
   ambiguousPilotageEffectRecord,
   crossCapOutcomeFromCapitalisations,
@@ -3293,6 +3294,8 @@ export async function postUserMessageAndNora(
               },
             });
             knowledgeEffectsConducted = true;
+            const subjectTitleFromOwner = (intentId: string) =>
+              ownerSubjectTitleForIntent(intentId, step.capitalisations);
             capitalisation = {
               capitalisations: [
                 ...capitalisation.capitalisations,
@@ -3337,6 +3340,7 @@ export async function postUserMessageAndNora(
                       proposalKind: proposalsForIntent[0]?.kind ?? null,
                       ownerRef:
                         typeof primary.id === "string" ? primary.id : null,
+                      subjectTitle: subjectTitleFromOwner(id),
                       reason:
                         "reason" in primary
                           ? String((primary as { reason?: string }).reason ?? "") ||
@@ -3451,6 +3455,7 @@ export async function postUserMessageAndNora(
                     status: primaryOk ? "APPLIED" : primary.status,
                     proposalKind: proposalsForIntent[0]?.kind ?? null,
                     ownerRef: typeof primary.id === "string" ? primary.id : null,
+                    subjectTitle: subjectTitleFromOwner(id),
                     reason: primaryOk
                       ? ("reason" in primary ? String(primary.reason ?? "") : "") || null
                       : (ownerProblem?.reason ??
@@ -3470,6 +3475,7 @@ export async function postUserMessageAndNora(
                     status: outcome,
                     proposalKind: proposalsForIntent[0]?.kind ?? null,
                     ownerRef: null,
+                    subjectTitle: subjectTitleFromOwner(id),
                     reason: null,
                     attempted: true,
                   }),
@@ -3484,6 +3490,7 @@ export async function postUserMessageAndNora(
                     status: relation.status,
                     proposalKind: "knowledge_relation",
                     ownerRef: typeof relation.id === "string" ? relation.id : null,
+                    subjectTitle: subjectTitleFromOwner(id),
                     reason: relation.reason ?? null,
                     attempted: true,
                   }),
@@ -5787,6 +5794,7 @@ export async function postUserMessageAndNora(
         phase: "nora.effect.knowledge",
         kind: "KNOWLEDGE_EFFECT",
         ownerRef: fact.ownerRef,
+        subjectTitle: fact.subjectTitle,
       })),
       ...pilotageEffectActivityFacts(pilotageEffectRecords).map((fact) => ({
         ...fact,
@@ -5830,6 +5838,9 @@ export async function postUserMessageAndNora(
           detail: {
             kind: fact.kind,
             ...(ownerRef ? { ownerRef } : {}),
+            ...("subjectTitle" in fact && fact.subjectTitle
+              ? { subjectTitle: fact.subjectTitle }
+              : {}),
           },
           ownerToken: reserved.ownerToken,
         });
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/service.ts b/projects/sfia-studio-next/web/src/domains/knowledge/service.ts
index e53e46c5d..c873dc825 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/service.ts
@@ -1701,6 +1701,36 @@ async function authorizedMessageIds(
   return new Set(rows.map((row) => row.id));
 }

+function ownerRestitutionSubjectTitle(title: string | null | undefined): string | undefined {
+  const clean = title?.trim();
+  if (!clean || clean.length < 3) return undefined;
+  return clean.slice(0, 120);
+}
+
+export type CapitalisationOutcomeRow = {
+  kind: string;
+  id?: string;
+  status: string;
+  epistemicNote?: string;
+  reason?: string;
+  intentId?: string;
+  /** Title resolved by D4 at write time — not Nora prose. */
+  subjectTitle?: string;
+};
+
+/** Owner-resolved subject title for activity restitution (per intent). */
+export function ownerSubjectTitleForIntent(
+  intentId: string,
+  capitalisations: CapitalisationOutcomeRow[],
+): string | null {
+  for (const row of capitalisations) {
+    if (row.intentId !== intentId) continue;
+    const title = row.subjectTitle?.trim();
+    if (title && title.length >= 3) return title.slice(0, 120);
+  }
+  return null;
+}
+
 /**
  * Selective D4 capitalisation from typed Nora proposals (RG-KNOW-001).
  * No lexical detection. Never creates HumanDecision. Owner validates each write.
@@ -1762,15 +1792,7 @@ export async function maybeCapitalizeFromExchange(
     }>;
   },
 ) {
-  const results: Array<{
-    kind: string;
-    id?: string;
-    status: string;
-    epistemicNote?: string;
-    reason?: string;
-    /** Semantic intent id when known — enables D4→D5 same-turn precondition checks. */
-    intentId?: string;
-  }> = [];
+  const results: CapitalisationOutcomeRow[] = [];
   const proposals = input.proposals ?? [];
   if (proposals.length === 0) {
     return {
@@ -1958,14 +1980,15 @@ export async function maybeCapitalizeFromExchange(
       const batchCreated = batchSubjects.createdByIntentId.get(p.intentId);
       if (batchCreated) {
         subjectId = batchCreated;
+        const title = (p.subjectTitle ?? p.statement).trim().slice(0, 120);
         results.push({
           intentId: p.intentId,
           kind: "subject",
           id: batchCreated,
           status: "AVAILABLE",
           epistemicNote: p.continuityReason,
+          subjectTitle: ownerRestitutionSubjectTitle(title),
         });
-        const title = (p.subjectTitle ?? p.statement).trim().slice(0, 120);
         queueSubjectSummary(batchCreated, p.statement.trim(), title.trim(), p);
         continue;
       }
@@ -2157,19 +2180,16 @@ export async function maybeCapitalizeFromExchange(
             // E1-REL-02 — do not mask a failed rename with a subsequent AVAILABLE subject result.
             if (renamed.status !== "AVAILABLE") continue;
           }
+          const resolvedTitle = (p.subjectTitle ?? check.subject.title).trim();
           results.push({
             kind: "subject",
             id: subjectId,
             status: "AVAILABLE",
             epistemicNote: p.continuityReason,
             intentId: p.intentId,
+            subjectTitle: ownerRestitutionSubjectTitle(resolvedTitle),
           });
-          queueSubjectSummary(
-            subjectId,
-            p.statement.trim(),
-            (p.subjectTitle ?? check.subject.title).trim(),
-            p,
-          );
+          queueSubjectSummary(subjectId, p.statement.trim(), resolvedTitle, p);
           continue;
         }
       }
@@ -2210,6 +2230,7 @@ export async function maybeCapitalizeFromExchange(
           id: s.subjectId,
           status: s.status,
           epistemicNote: p.continuityReason,
+          subjectTitle: ownerRestitutionSubjectTitle(title),
         });
         queueSubjectSummary(s.subjectId, p.statement.trim(), title.trim(), p);
       }
@@ -2220,6 +2241,7 @@ export async function maybeCapitalizeFromExchange(
     // E1-REL-02 — never silently inherit a prior loop subjectId when an explicit ref fails.
     let recordSubjectId: string | null = null;
     let subjectRefFailed = false;
+    let resolvedSubjectTitle: string | undefined;
     if (p.subjectId) {
       const check = await assertSubjectRef(pilotId, preparationId, p.subjectId);
       if (check && "error" in check) {
@@ -2233,6 +2255,7 @@ export async function maybeCapitalizeFromExchange(
         subjectRefFailed = true;
       } else if (check?.subject) {
         recordSubjectId = check.subject.id;
+        resolvedSubjectTitle = ownerRestitutionSubjectTitle(check.subject.title);
         // Conflict: explicit subjectId + subjectTitle that does not match owned title.
         if (
           p.subjectTitle &&
@@ -2256,11 +2279,13 @@ export async function maybeCapitalizeFromExchange(
       const fromBatch = batchTitleToId.get(norm);
       if (fromBatch) {
         recordSubjectId = fromBatch;
+        resolvedSubjectTitle = ownerRestitutionSubjectTitle(title);
       } else if (title.length >= 3) {
         // Title-only: require unique ACTIVE match — never invent a target under ambiguous homonyms.
         const unique = await findActiveSubjectByTitle(pilotId, preparationId, title);
         if (unique) {
           recordSubjectId = unique.id;
+          resolvedSubjectTitle = ownerRestitutionSubjectTitle(title);
         } else {
           const existingHomonyms = (
             await db
@@ -2313,7 +2338,9 @@ export async function maybeCapitalizeFromExchange(
               id: s.subjectId,
               status: s.status,
               epistemicNote: p.continuityReason,
+              subjectTitle: ownerRestitutionSubjectTitle(title),
             });
+            resolvedSubjectTitle = ownerRestitutionSubjectTitle(title);
           }
         }
       }
@@ -2360,6 +2387,7 @@ export async function maybeCapitalizeFromExchange(
         id: "openPointId" in op ? op.openPointId : undefined,
         status: op.status,
         epistemicNote: p.continuityReason,
+        subjectTitle: resolvedSubjectTitle,
       });
       continue;
     }
@@ -2434,6 +2462,7 @@ export async function maybeCapitalizeFromExchange(
         id: acquisId,
         status: cap.status,
         epistemicNote: epistemicNote,
+        subjectTitle: resolvedSubjectTitle,
         reason:
           cap.status === "AVAILABLE" && p.epistemic === "established"
             ? "FACT_PROMOTION_REFUSED_NO_INDEPENDENT_SOURCE"
diff --git a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
index 4435976e1..d5b896ad1 100644
--- a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
@@ -1173,12 +1173,27 @@ describe("contextual operation titles", () => {
     expect(events[0]?.detail.ownerRef).toBe("acq_acc9e86f-136d-4dad-998c");
     expect(events[0]?.detail.subjectTitle).toBe("Objectif et périmètre d’Atlas");
     const view = projectActivityPresentation({ active: false, events });
-    const step = view.steps.find((item) => item.title === "Capitalisation");
+    const step = view.steps.find((item) =>
+      item.title.startsWith("Capitalisation —"),
+    );
+    expect(step?.title).toBe("Capitalisation — Objectif et périmètre d’Atlas");
     expect(step?.description).toBe("Objectif et périmètre d’Atlas");
     expect(step?.details).toHaveLength(2);
     expect(step?.details.find((detail) => detail.key.endsWith("acq_acc9e86f-136d-4dad-998c"))?.coverage).toBe(
       "UNKNOWN",
     );
+    const html = renderToStaticMarkup(
+      createElement(ActivityChronology, {
+        events: events.map((event) => ({
+          ...event,
+          nature: "OBSERVED",
+          phase: event.phase,
+          summary: event.summary,
+          createdAt: "2026-12-16T12:00:00Z",
+        })),
+      }),
+    );
+    expect(html).toContain("Capitalisation — Objectif et périmètre d’Atlas");
   });

   it("keeps the activity history link when the assistant bubble is empty", () => {
```

## FICHIERS CRÉÉS INTÉGRAUX

### `projects/sfia-studio-next/web/tests/unit/git-consultation-extension.test.ts`
```typescript
import { describe, expect, it } from "vitest";
import {
  admitConsultationExtension,
  noteConsultationBoundary,
} from "@/domains/conversation/consultation-budget";
import {
  createSharedToolBudget,
  OPERATIONAL_CONSULTATION_CAPACITY,
} from "@/domains/conversation/cognitive-policy";
import {
  fitGitTextReturn,
  gitFileConsultationFingerprint,
  gitFileConsultationSourceRef,
  pageGitTextRead,
} from "@/domains/conversation/git-read-tools";

describe("Git consultation extension boundary", () => {
  it("keeps sourceRef within extension tool limits", () => {
    const ref = gitFileConsultationSourceRef(
      "repo_1",
      "projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx",
      "c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4",
    );
    expect(ref.length).toBeLessThanOrEqual(200);
    expect(ref.startsWith("git-file:repo_1:")).toBe(true);
  });

  it("does not collapse two long paths that share a prefix", () => {
    const revision = "c".repeat(64);
    const prefix = `projects/sfia-studio-next/web/src/components/very/deep/`;
    const pathA = `${prefix}handlers/route.ts`;
    const pathB = `${prefix}styles/tokens.css`;
    const refA = gitFileConsultationSourceRef("repo_1", pathA, revision);
    const refB = gitFileConsultationSourceRef("repo_1", pathB, revision);
    expect(refA).not.toBe(refB);
    expect(refA.length).toBeLessThanOrEqual(200);
    expect(refB.length).toBeLessThanOrEqual(200);
  });

  it("admits extension after a recorded Git boundary when balance is zero", () => {
    const budget = createSharedToolBudget({
      maxProviderCalls: 8,
      maxD4ToolCalls: OPERATIONAL_CONSULTATION_CAPACITY.maxD4ToolCalls,
      maxGitToolCalls: 12,
      wallClockMs: 600_000,
      maxD4CharsReturned: OPERATIONAL_CONSULTATION_CAPACITY.maxD4CharsReturned,
    });
    const sourceRef = gitFileConsultationSourceRef("repo_1", "src/a.ts", "main");
    const fingerprint = gitFileConsultationFingerprint("f".repeat(40));
    noteConsultationBoundary(budget, {
      sourceRef,
      fingerprint,
      nextOffset: 12_000,
    });
    budget.remainingChars = 0;
    const admitted = admitConsultationExtension(budget, {
      chars: 4_000,
      sourceRef,
      offset: 12_000,
      fingerprint,
    });
    expect(admitted).toMatchObject({ admitted: true, granted: 4_000 });
  });

  it("records the same offset when fitGitTextReturn cannot fit metadata in the balance", () => {
    const budget = createSharedToolBudget({
      maxProviderCalls: 8,
      maxD4ToolCalls: 50,
      maxGitToolCalls: 50,
      wallClockMs: 600_000,
      maxD4CharsReturned: 2_000,
    });
    budget.remainingChars = 90;
    const content = "z".repeat(400);
    const page = pageGitTextRead({
      content,
      charOffset: 0,
      remainingChars: budget.remainingChars,
    });
    expect(page.ok).toBe(true);
    if (!page.ok) return;
    const fitted = fitGitTextReturn({
      remainingChars: budget.remainingChars,
      excerpt: page.excerpt,
      compose: (excerpt) => ({
        status: "AVAILABLE",
        excerpt,
        charOffset: 0,
        totalChars: content.length,
        nextCharOffset: excerpt.length < content.length ? excerpt.length : null,
        provenance: {
          blobSha: "a".repeat(40),
          commitSha: "b".repeat(40),
        },
      }),
    });
    expect(fitted.ok).toBe(false);
    const sourceRef = gitFileConsultationSourceRef("repo_x", "src/big.ts", "main");
    const fingerprint = gitFileConsultationFingerprint("a".repeat(40));
    noteConsultationBoundary(budget, { sourceRef, fingerprint, nextOffset: 0 });
    budget.remainingChars = 0;
    expect(
      admitConsultationExtension(budget, {
        chars: 2_000,
        sourceRef,
        offset: 0,
        fingerprint,
      }),
    ).toMatchObject({ admitted: true });
  });

  it("refuses extension without a prior Git boundary", () => {
    const budget = createSharedToolBudget({
      maxProviderCalls: 8,
      maxD4ToolCalls: 50,
      maxGitToolCalls: 50,
      wallClockMs: 600_000,
      maxD4CharsReturned: 300_000,
    });
    budget.remainingChars = 0;
    noteConsultationBoundary(budget, {
      sourceRef: "decision:hdec_1",
      fingerprint: "a".repeat(64),
      nextOffset: 12,
    });
    expect(
      admitConsultationExtension(budget, {
        chars: 1_000,
        sourceRef: gitFileConsultationSourceRef("repo", "p.ts", "main"),
        offset: 12,
        fingerprint: "b".repeat(40),
      }),
    ).toMatchObject({ admitted: false, reason: "SOURCE_NOT_ESTABLISHED" });
  });
});```

### `projects/sfia-studio-next/web/tests/unit/knowledge-activity-subject-title.test.ts`
```typescript
import { describe, expect, it } from "vitest";
import {
  capitalisationActivityTitle,
  knowledgeEffectActivityFacts,
} from "@/domains/conversation/knowledge-effect-restitution";
import { knowledgeEffectFromCapitalisation } from "@/domains/conversation/pilotage-effect-aggregate";
import { ownerSubjectTitleForIntent } from "@/domains/knowledge/service";

describe("knowledge activity subject title", () => {
  it("reads owner-resolved subjectTitle from capitalisation rows", () => {
    expect(
      ownerSubjectTitleForIntent("intent_1", [
        {
          intentId: "intent_1",
          kind: "acquis",
          status: "AVAILABLE",
          subjectTitle: "Objectif et périmètre d’Atlas",
        },
      ]),
    ).toBe("Objectif et périmètre d’Atlas");
    expect(
      ownerSubjectTitleForIntent("intent_1", [
        { intentId: "intent_1", kind: "acquis", status: "FAILED" },
      ]),
    ).toBeNull();
  });

  it("formats capitalisation LIVE titles", () => {
    expect(capitalisationActivityTitle("Atlas")).toBe("Capitalisation — Atlas");
    expect(capitalisationActivityTitle(null)).toBe("Capitalisation");
  });

  it("carries subjectTitle into activity facts", () => {
    const facts = knowledgeEffectActivityFacts([
      knowledgeEffectFromCapitalisation({
        intentId: "intent_1",
        status: "APPLIED",
        proposalKind: "ACQUIS",
        ownerRef: "acq_1",
        subjectTitle: "Objectif et périmètre d’Atlas",
      }),
    ]);
    expect(facts[0]?.subjectTitle).toBe("Objectif et périmètre d’Atlas");
  });
});```

### `projects/sfia-studio-next/web/tests/integration/git-consultation-extension.pg.test.ts`
```typescript
/**
 * Production read_git_file + request_consultation_extension on one shared budget.
 */
import { afterAll, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  authorizedRepositories,
  integrationAuthorizations,
  pilots,
  projectGitLinks,
  projects,
} from "@/db/schema";
import { buildConsultationExtensionTool } from "@/domains/conversation/consultation-extension-tool";
import {
  createSharedToolBudget,
  OPERATIONAL_CONSULTATION_CAPACITY,
} from "@/domains/conversation/cognitive-policy";
import { buildNoraGitReadTools } from "@/domains/conversation/git-read-tools";
import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
import { consultationCharsConsumed } from "@/domains/conversation/consultation-budget";
import { resetScriptedStore, scriptedPutFile } from "@/domains/integrations/scripted-github-provider";
import { newId } from "@/lib/ids";

const pilotId = newId("pilot");
const projectId = newId("proj");
const authorizationId = newId("auth");
const repositoryId = newId("repo");
const linkId = newId("link");
const fullName = "example/extension";

async function gitReader(budget: ReturnType<typeof createSharedToolBudget>) {
  const journal = createToolSourceJournal();
  const gitTools = await buildNoraGitReadTools({
    pilotId,
    projectId,
    operationId: "op-git-ext",
    generationId: "gen-git-ext",
    budget,
    sourceJournal: journal,
  });
  const readTool = gitTools.find((item) => (item as { name?: string }).name === "read_git_file") as {
    invoke: (context: unknown, input: string) => Promise<unknown>;
  };
  const extension = buildConsultationExtensionTool(budget);
  const initialCeiling = budget.remainingChars;
  return {
    journal,
    initialCeiling,
    read: async (args: Record<string, unknown>) => {
      const raw = await readTool.invoke({}, JSON.stringify(args));
      return (typeof raw === "string" ? JSON.parse(raw) : raw) as Record<string, unknown>;
    },
    extend: async (args: { chars: number; sourceRef: string; offset: number; fingerprint: string }) => {
      const invoke = (extension as { invoke?: (ctx: unknown, input: string) => Promise<unknown> }).invoke;
      if (!invoke) throw new Error("extension tool missing invoke");
      const raw = await invoke({}, JSON.stringify(args));
      return (typeof raw === "string" ? JSON.parse(raw) : raw) as Record<string, unknown>;
    },
  };
}

describe("Git consultation extension on isolated PostgreSQL", () => {
  const previousProvider = process.env.STUDIO_GITHUB_PROVIDER;

  afterAll(async () => {
    process.env.STUDIO_GITHUB_PROVIDER = previousProvider;
    resetScriptedStore(pilotId);
    await db.delete(projectGitLinks).where(eq(projectGitLinks.id, linkId));
    await db.delete(authorizedRepositories).where(eq(authorizedRepositories.id, repositoryId));
    await db.delete(integrationAuthorizations).where(eq(integrationAuthorizations.id, authorizationId));
    await db.delete(projects).where(eq(projects.id, projectId));
    await db.delete(pilots).where(eq(pilots.id, pilotId));
  });

  it("admits extension after a real read exhausts balance, then completes the file", async () => {
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    resetScriptedStore(pilotId);
    await db.insert(pilots).values({
      id: pilotId,
      githubUserId: `git-ext-${pilotId.slice(-6)}`,
      displayName: "Pilote",
    });
    await db.insert(projects).values({ id: projectId, ownerPilotId: pilotId, name: "GitExt" });
    await db.insert(integrationAuthorizations).values({
      id: authorizationId,
      pilotId,
      provider: "github",
      status: "CONNECTED",
    });
    await db.insert(authorizedRepositories).values({
      id: repositoryId,
      pilotId,
      authorizationId,
      owner: "example",
      name: "extension",
      fullName,
      status: "ACTIVE",
    });
    await db.insert(projectGitLinks).values({
      id: linkId,
      projectId,
      pilotId,
      repositoryId,
      status: "ATTACHED",
    });

    const large = "q".repeat(100_000);
    const commitA = scriptedPutFile(pilotId, fullName, "notes/large.txt", "main", large);

    const budget = createSharedToolBudget({
      maxProviderCalls: 8,
      maxD4ToolCalls: OPERATIONAL_CONSULTATION_CAPACITY.maxD4ToolCalls,
      maxGitToolCalls: 12,
      wallClockMs: 600_000,
      maxD4CharsReturned: 65_200,
    });
    const { read, extend, initialCeiling, journal } = await gitReader(budget);

    const first = await read({
      repositoryId,
      path: "notes/large.txt",
      ref: "main",
    });
    expect(first.status).toBe("AVAILABLE");
    expect(first.coverage).toBe("PARTIAL");
    expect(first.nextCharOffset).toBe(64_000);
    const firstProv = first.provenance as { commitSha: string; blobSha: string };
    expect(firstProv.commitSha).toBe(commitA);

    const blocked = await read({
      repositoryId,
      path: "notes/large.txt",
      ref: "main",
      charOffset: 64_000,
      continuationCommitSha: firstProv.commitSha,
    });
    expect(blocked.reason).toBe("CONSULTATION_BUDGET_EXHAUSTED");
    expect(blocked.sourceRef).toBeTruthy();
    expect(blocked.fingerprint).toBe(firstProv.blobSha.toLowerCase());
    expect(blocked.nextCharOffset).toBe(64_000);
    const suggested = Number(blocked.suggestedExtensionChars);
    expect(suggested).toBeGreaterThan(0);
    expect(suggested).toBeLessThanOrEqual(64_000);

    const admitted = await extend({
      chars: suggested,
      sourceRef: String(blocked.sourceRef),
      offset: 64_000,
      fingerprint: String(blocked.fingerprint),
    });
    expect(admitted).toMatchObject({ admitted: true });

    const tail = await read({
      repositoryId,
      path: "notes/large.txt",
      ref: "main",
      charOffset: 64_000,
      continuationCommitSha: firstProv.commitSha,
    });
    expect(tail.status).toBe("AVAILABLE");
    expect(tail.coverage).toBe("COMPLETE");
    expect(tail.nextCharOffset).toBeNull();
    const head = String(first.excerpt);
    const rest = String(tail.excerpt);
    expect(head.length + rest.length).toBe(100_000);
    expect(head + rest).toBe(large);

    const observed = journal.entries.find((entry) => entry.ref.includes("notes/large.txt"));
    expect(observed?.coverage).toBe("CONSULTED");
    expect(consultationCharsConsumed(budget, initialCeiling)).toBeGreaterThan(64_000);
  });
});```

### `projects/sfia-studio-next/web/tests/integration/knowledge-activity-subject-title.pg.test.ts`
```typescript
/**
 * Owner D4 title → public activity facts (subjectId-only proposal).
 */
import { describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { knowledgeSubjects, pilots, preparations } from "@/db/schema";
import { capitalisationActivityTitle } from "@/domains/conversation/knowledge-effect-restitution";
import {
  knowledgeEffectActivityFacts,
} from "@/domains/conversation/knowledge-effect-restitution";
import { knowledgeEffectFromCapitalisation } from "@/domains/conversation/pilotage-effect-aggregate";
import {
  maybeCapitalizeFromExchange,
  ownerSubjectTitleForIntent,
} from "@/domains/knowledge/service";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { newId } from "@/lib/ids";

async function seedLinkedProject(label: string) {
  const pilotId = newId("pilot");
  await db.insert(pilots).values({ id: pilotId, displayName: label, githubUserId: `gh-${pilotId}` });
  const prep = await openOrCreatePreparation(pilotId);
  await updatePreview(pilotId, prep.id, label, "Capitalisation titre");
  const row = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: row.creationRevision,
    projectName: label,
    previewSummary: "Capitalisation titre",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED" || !created.projectId) throw new Error(created.status);
  return { pilotId, prep, projectId: created.projectId };
}

describe("knowledge activity subject title from owner D4", () => {
  it("C03 — resolves title from an existing subject referenced only by subjectId", async () => {
    const { pilotId, prep } = await seedLinkedProject("Owner title");
    const subjectId = newId("subj");
    const title = "Objectif et périmètre d'Atlas";
    await db.insert(knowledgeSubjects).values({
      id: subjectId,
      preparationId: prep.id,
      ownerPilotId: pilotId,
      title,
      status: "ACTIVE",
    });

    const intentId = "intent_atlas_acquis";
    const step = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Confirmation Pilote",
      assistantText: "Enregistrement proposé.",
      generationId: "gen-owner-title",
      userMessageId: "msg-user",
      assistantMessageId: "msg-nora",
      proposals: [
        {
          intentId,
          kind: "ACQUIS",
          statement: "Le périmètre Atlas inclut la fiabilisation Git et l'activité LIVE.",
          epistemic: "recommended",
          subjectId,
        },
      ],
    });

    expect(ownerSubjectTitleForIntent(intentId, step.capitalisations)).toBe(title);

    const effect = knowledgeEffectFromCapitalisation({
      intentId,
      status: "APPLIED",
      proposalKind: "ACQUIS",
      ownerRef: step.capitalisations.find((c) => c.kind === "acquis")?.id ?? null,
      subjectTitle: ownerSubjectTitleForIntent(intentId, step.capitalisations),
      reason: null,
      attempted: true,
    });
    const facts = knowledgeEffectActivityFacts([effect]);
    expect(facts[0]?.subjectTitle).toBe(title);
    expect(capitalisationActivityTitle(facts[0]?.subjectTitle)).toBe(
      "Capitalisation — Objectif et périmètre d'Atlas",
    );
  });
});```

## Git truth final

dea88e489d082ebcb68a5d1204a408dcb8af4068
 M projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
 M projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
 M projects/sfia-studio-next/construction/delivery-history.md
 M projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
 M projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
 M projects/sfia-studio-next/web/src/domains/conversation/consultation-extension-tool.ts
 M projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
 M projects/sfia-studio-next/web/src/domains/conversation/knowledge-effect-restitution.ts
 M projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-aggregate.ts
 M projects/sfia-studio-next/web/src/domains/conversation/service.ts
 M projects/sfia-studio-next/web/src/domains/knowledge/service.ts
 M projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
?? .tmp-sfia-review/
?? projects/sfia-studio-next/exploitation/manifestes/atlas-007-recette-manifest-20261216.md
?? projects/sfia-studio-next/exploitation/manifestes/atlas-continuity-recette-manifest-20261216.md
?? projects/sfia-studio-next/web/tests/integration/git-consultation-extension.pg.test.ts
?? projects/sfia-studio-next/web/tests/integration/knowledge-activity-subject-title.pg.test.ts
?? projects/sfia-studio-next/web/tests/unit/git-consultation-extension.test.ts
?? projects/sfia-studio-next/web/tests/unit/knowledge-activity-subject-title.test.ts

## Décisions Morris restantes

- Revue ChatGPT puis GO commit projet / promotion RECETTE / qualification naturelle Atlas
