# Review Pack FULL — ATLAS-GIT-CAPITALISATION-FINAL-20261216

**Date/heure** : 2026-12-16 18:34:55 CET

**Verdict** : RECETTE DELIVERED — READY FOR MORRIS RETEST WITH KNOWN RESERVES

## Tableau synthèse
| Correction A | PASS |
| Correction B | PASS |
| Unicode 😀x | PASS |
| Tests ciblés | 73/73 PASS |
| SHA source runtime | a70fcb6c1f0ca8a3a584de9fcfd8a9e11046c3a9 |
| URL source | https://github.com/mcleland147/sfia-workspace/commit/a70fcb6c1f0ca8a3a584de9fcfd8a9e11046c3a9 |
| Branche review | sfia/review-atlas-007-dev-20261216-final |
| BUILD_ID RECETTE | UCNiZ_XNCEfUsNgBIYwdL |
| RECETTE précédente | dea88e489 / tVc2L6H_8zUojuf9J1Diq |
| Schéma | 033 |
| Playwright capitalisation | RÉSERVE project-unavailable |

## Correction A
`consultationExtensionExposedForInvoker` + liste réelle `tools` dans `resolveGitConsultationRecovery` (finalizationOnly sans extension). Tests `nora-consultation-surface.test.ts`.

## Correction B
`lastResolvedSubjectId` + titre invalidé si non restituable. PG Beta + Alpha/IA implicite.

## RECETTE ENV-01
Worktree `/Users/morris/Projects/sfia-wt-atlas-git-cap-final-20261216`. Backup `recette-pre-atlas-git-cap-a70fcb6c1-20261216T173200Z.dump`. projects=35 messages=1098 inchangés.

## Evidence
https://github.com/mcleland147/sfia-workspace/tree/bd519c686/sfia-review-evidence/atlas-007

## Diff consolidé (dea88e489..a70fcb6c1)
```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
index 7785116f3..29bfafee2 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
@@ -344,3 +344,9 @@ S0 à S5 et S7 sont des preuves d'entrée sur `33c4cb39`, pas des exécutions de
 ## 21. Qualification fonctionnelle et limites as-built — 13/12/2026

 Le candidat fe90fc85 est reçu avec réserves par Morris sur le périmètre N05–N06. Les dispositions §18–20 décrivent la cible et le câblage, pas une garantie de respect universel par Nora. RT01 démontre la comparaison V1/V2, mais la restitution post-persistance reste irrégulière et les restrictions de publication du handoff persistent dans le contrat observé. RT02 démontre la consultation factuelle des réalisations S4/S5 sans référence fournie par le Pilote ; qualification de conformité réservée à N07. Le contrôle par 18 titres Markdown exacts subsiste et peut classer les handoffs accessibles INCOMPLETE ; réserve à traiter dans N07 sans rendre le manifeste obligatoire. Aucune modification du code, des contrats historiques ou des invariants dans cette consolidation. [Décision de réception et preuves §40](suivi-macro-lot.md) ; [réserves §12](registre-anomalies-simplification-realisation.md). Aucun GO N07, PR, merge, release ou adoption.
+
+## 22. As-built — consultations Git et extension de budget (16/12/2026)
+
+Candidat local sur base `dea88e489`, non promu RECETTE dans ce cycle. `read_git_file` et `request_consultation_extension` partagent `createSharedToolBudget` (`readBoundaries`, `grantKeys`, `grantedChars`). L'identité de reprise `gitFileConsultationSourceRef` est déterministe : dépôt, chemin complet, révision épinglée (`commitSha` observé) ; si la chaîne canonique dépasse 200 caractères, un digest SHA-256 tronqué évite les collisions de préfixe entre chemins longs. L'empreinte de page reste le `blobSha` normalisé.
+
+`fitGitTextReturn` choisit le plus long préfixe utile par dichotomie sur la taille JSON réelle, en respectant les frontières de caractères Unicode (pas de paire UTF-16 scindée ni d'offset au-delà du texte rendu). `pageGitTextRead` retire un demi-pair en fin de tranche. Deux épuisements caractères mènent à `CONSULTATION_BUDGET_EXHAUSTED` avec frontière `noteConsultationBoundary`. La récupérabilité s'appuie sur `evaluateConsultationExtensionAdmission` et un contexte d'appel résolu à l'exécution (`resolveGitConsultationRecovery`) : tour fermé, appels Git épuisés, extension absente du chemin (SPECIALIST) ou admission refusée — sans promesse impossible. Plafonds inchangés. Preuves : `git-text-page`, `git-consultation-recovery-context`, PG extension/pagination. Atlas `tcmd_fba7c873` : cause exacte non prouvée ; NOT READY FOR REAL.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
index 8f0152b9b..414eb48b7 100644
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
+D4 maintient `lastResolvedSubjectTitle` aligné sur chaque résolution explicite de la vague (sujet + titre attestés) : un acquis implicite après bascule `subjectId` vers Beta affiche `Capitalisation — Beta`, pas un titre Alpha périmé. Preuves : PG `knowledge-activity-subject-title.pg.test.ts` (C03, vague Alpha/Beta/implicite), unitaires activité. Preuve navigateur Playwright : réservée si `project-unavailable` persiste sur :3101. Qualification LIVE post-livraison requise.
+
 ## 21. As-built — alignement UX de l'activité, 14/12/2026

 La section 20 reste la finition précédente. Elle n'est plus la composition visée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 3616e771a..ccd1d2272 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,20 @@
-## ÉTAT COURANT — 16/12/2026 — sécurisation ATLAS-007 avant RECETTE
+## ÉTAT COURANT — 16/12/2026 — closeout handoff ba31f9b69 (Git + capitalisation)
+
+delivery_id GIT-CAPITALISATION-CLOSEOUT-20261216 (suite REVIEW-CORRECTIONS). Base `dea88e489`, branche `fix/next-cognitive-production-continuity`, candidat local non commité. Closeout ChatGPT : `resolveGitConsultationRecovery` (tour fermé, extension non exposée chemin SPECIALIST) ; `fitGitTextReturn` sur frontières Unicode ; sync `lastResolvedSubjectTitle` après résolution explicite (vague Alpha→Beta→implicite). Tests : `git-consultation-recovery-context`, emoji `git-text-page`, PG vague Beta. Vitest ciblé closeout 69+ tests verts ; build DEV `tOjMvhBqB79p_RXpWesIm`. Playwright capitalisation : réserve si `project-unavailable`. PATCH `0.0.0-dev`, NO RELEASE. RECETTE inchangée. Handoff L3 `29c7cb5b4` / blob `bfb8fdbc`. READY FOR CHATGPT TECHNICAL REVIEW WITH RESERVES.
+
+## ÉTAT HISTORIQUE — 16/12/2026 — corrections post-revue ChatGPT (Git + capitalisation)
+
+delivery_id GIT-CAPITALISATION-REVIEW-CORRECTIONS-20261216. Supersédé par closeout du même jour (handoff entrant `ba31f9b69`).
+
+## ÉTAT HISTORIQUE — 16/12/2026 — finalisation Git + capitalisation LIVE (post-revue ChatGPT)
+
+delivery_id GIT-CAPITALISATION-FINALIZATION-20261216. Supersédé par corrections post-revue du même jour.
+
+## ÉTAT HISTORIQUE — 16/12/2026 — fiabilisation consultations Git et titre capitalisation LIVE (patch initial)
+
+delivery_id GIT-CAPITALISATION-ACTIVITY-FINISH-20261216. Base `dea88e489`. Lecteur Git : `noteConsultationBoundary` raccordé au budget partagé (`readBoundaries` sur `createSharedToolBudget`) ; épuisement caractères renvoie `CONSULTATION_BUDGET_EXHAUSTED` avec `sourceRef`, `fingerprint`, `nextCharOffset` et indication `request_consultation_extension` ; lecture progressive 64k inchangée ; pas de retry automatique. Activité LIVE : titre `Capitalisation — {sujet}` quand `subjectTitle` attesté par la proposition propriétaire D4 ; émission `nora.effect.knowledge` enrichie. Journal inchangé. PATCH `0.0.0-dev`, NO RELEASE. RECETTE `dea88e489` / `tVc2L6H_8zUojuf9J1Diq` non mutée. Supersédé par finalisation du même jour.
+
+## ÉTAT HISTORIQUE — 16/12/2026 — sécurisation ATLAS-007 avant RECETTE

 delivery_id ATLAS-007-ROBUSTNESS-FINALIZATION-20261216. Base `2fae956`. Un document, une publication ou un contrat non établi empêche de lever `restitutionPending` même si un effet knowledge est déjà APPLIED. `ownerRef` et `subjectTitle` passent l'allowlist publique sous contrôle de forme ; la déduplication suit cette identité projetée et une mise à jour ultérieure remplace le statut. Journal inchangé. NO RELEASE. RECETTE non mutée.

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index a1e33be18..7a9f3fd3a 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -1200,6 +1200,23 @@ function toolLessPresentation(objective: string, attested: string | null): { tit
   };
 }

+/** Collective knowledge step title from effect details — order-independent. */
+export function knowledgeCapitalisationCollectiveTitle(
+  details: Array<{ kind?: string; title?: string | null }>,
+): string {
+  const titles = new Set<string>();
+  for (const detail of details) {
+    if (detail.kind !== "EFFECT") continue;
+    const label = detail.title?.trim() ?? "";
+    if (!label.startsWith("Capitalisation — ")) continue;
+    const subject = label.slice("Capitalisation — ".length).trim();
+    if (subject.length >= 3) titles.add(subject.slice(0, 120));
+  }
+  if (titles.size === 0) return "Capitalisation";
+  if (titles.size === 1) return `Capitalisation — ${[...titles][0]}`;
+  return "Capitalisation";
+}
+
 /**
  * One presentation for the banner, the chronology and the technical footer.
  * The same sentence is not selected again as title, description and step.
@@ -1254,13 +1271,23 @@ export function projectActivityPresentation(input: {
       const ownerRef = detailString(event.detail, "ownerRef");
       const subjectTitle = detailString(event.detail, "subjectTitle");
       const identity = ownerRef || `${phase}:${event.sequence}`;
+      const effectLabel =
+        family === "knowledge"
+          ? phase === "d4.capitalisation"
+            ? "Capitalisation"
+            : subjectTitle
+              ? `Capitalisation — ${subjectTitle.slice(0, 120)}`
+              : "Capitalisation"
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
+          title: family === "knowledge" ? "Capitalisation" : effectLabel,
           description: null,
           cognitiveTitle: null,
           cognitivePurpose: null,
@@ -1271,19 +1298,32 @@ export function projectActivityPresentation(input: {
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
       }
-      if (subjectTitle && !step.description) step.description = subjectTitle.slice(0, 160);
-      else if (!step.description && summary && !generic) step.description = summary.slice(0, 180);
+      if (family === "knowledge") {
+        step.title = knowledgeCapitalisationCollectiveTitle(step.details);
+      }
+      if (family === "knowledge" && subjectTitle && !step.description) {
+        const failureVisible = summary && !generic && !/enregistrée dans le Journal/i.test(summary);
+        if (failureVisible) step.description = summary.slice(0, 180);
+      } else if (!step.description && summary && !generic) {
+        step.description = summary.slice(0, 180);
+      }
       const status = (event.status || "").toUpperCase();
       if (status === "FAILED" || status === "UNKNOWN" || status === "LIMITED" || status === "REJECTED") {
         step.state = stepState(status === "REJECTED" ? "FAILED" : event.status);
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-purpose.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-purpose.ts
index 6fc241290..a7de79fee 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-purpose.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-purpose.ts
@@ -8,6 +8,18 @@ const TITLE_MAX = 80;

 export type ActivityActor = "NORA" | "SPECIALIST" | "STUDIO" | "UNKNOWN";

+/** True only when request_consultation_extension is on the tool surface of this invocation. */
+export function consultationExtensionExposedForInvoker(input: {
+  exposedToolNames: Iterable<string>;
+  actor: ActivityActor;
+}): boolean {
+  if (input.actor === "SPECIALIST") return false;
+  for (const name of input.exposedToolNames) {
+    if (name === "request_consultation_extension") return true;
+  }
+  return false;
+}
+
 export type ActivityObservationContext = {
   conversationId: string;
   turnCommandId: string;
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

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/consultation-budget.ts b/projects/sfia-studio-next/web/src/domains/conversation/consultation-budget.ts
index e7ca25fb4..5c1523364 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/consultation-budget.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/consultation-budget.ts
@@ -70,39 +70,55 @@ export function consultationExtensionKey(sourceRef: string, offset: number): str
   return `${sourceRef.trim()}@${offset}`;
 }

-export function admitConsultationExtension(
+/** Pure admission check — does not mutate the budget. */
+export function evaluateConsultationExtensionAdmission(
   budget: ConsultationBudget,
   input: { chars: number; sourceRef: string; offset: number; fingerprint?: string | null },
   gate?: { aborted?: boolean },
-): { admitted: true; granted: number; remainingChars: number } | { admitted: false; reason: string } {
-  if (gate?.aborted) return { admitted: false, reason: "TURN_AUTHORITY_CLOSED" };
+): { admissible: true } | { admissible: false; reason: string } {
+  if (gate?.aborted) return { admissible: false, reason: "TURN_AUTHORITY_CLOSED" };
   const chars = input.chars;
   const sourceRef = input.sourceRef?.trim() ?? "";
   const offset = input.offset;
   if (!Number.isInteger(chars) || chars < 1 || chars > CONSULTATION_EXTENSION_MAX_CHARS) {
-    return { admitted: false, reason: "EXTENSION_SIZE_REFUSED" };
+    return { admissible: false, reason: "EXTENSION_SIZE_REFUSED" };
   }
   if (sourceRef.length < 3 || sourceRef.length > 200) {
-    return { admitted: false, reason: "EXTENSION_SOURCE_REQUIRED" };
+    return { admissible: false, reason: "EXTENSION_SOURCE_REQUIRED" };
   }
   if (!Number.isInteger(offset) || offset < 0) {
-    return { admitted: false, reason: "EXTENSION_OFFSET_REFUSED" };
+    return { admissible: false, reason: "EXTENSION_OFFSET_REFUSED" };
   }
   const boundary = (budget.readBoundaries ?? []).find((item) => item.sourceRef === sourceRef);
-  if (!boundary) return { admitted: false, reason: "SOURCE_NOT_ESTABLISHED" };
+  if (!boundary) return { admissible: false, reason: "SOURCE_NOT_ESTABLISHED" };
   if (!input.fingerprint || input.fingerprint !== boundary.fingerprint) {
-    return { admitted: false, reason: "IDENTITY_MISMATCH" };
+    return { admissible: false, reason: "IDENTITY_MISMATCH" };
   }
   if (budget.remainingChars >= chars) {
-    return { admitted: false, reason: "BUDGET_STILL_AVAILABLE" };
+    return { admissible: false, reason: "BUDGET_STILL_AVAILABLE" };
   }
-  if (offset !== boundary.nextOffset) return { admitted: false, reason: "OFFSET_NOT_ESTABLISHED" };
+  if (offset !== boundary.nextOffset) return { admissible: false, reason: "OFFSET_NOT_ESTABLISHED" };
   const keys = budget.grantKeys ?? [];
   const key = consultationExtensionKey(sourceRef, offset);
-  if (keys.includes(key)) return { admitted: false, reason: "SAME_PAGE_ALREADY_EXTENDED" };
+  if (keys.includes(key)) return { admissible: false, reason: "SAME_PAGE_ALREADY_EXTENDED" };
   if (keys.length >= CONSULTATION_EXTENSION_PAGE_LIMIT) {
-    return { admitted: false, reason: "EXTENSION_REPETITION_LIMIT" };
+    return { admissible: false, reason: "EXTENSION_REPETITION_LIMIT" };
   }
+  return { admissible: true };
+}
+
+export function admitConsultationExtension(
+  budget: ConsultationBudget,
+  input: { chars: number; sourceRef: string; offset: number; fingerprint?: string | null },
+  gate?: { aborted?: boolean },
+): { admitted: true; granted: number; remainingChars: number } | { admitted: false; reason: string } {
+  const decision = evaluateConsultationExtensionAdmission(budget, input, gate);
+  if (!decision.admissible) return { admitted: false, reason: decision.reason };
+  const chars = input.chars;
+  const sourceRef = input.sourceRef?.trim() ?? "";
+  const offset = input.offset;
+  const keys = budget.grantKeys ?? [];
+  const key = consultationExtensionKey(sourceRef, offset);
   budget.grantedChars = (budget.grantedChars ?? 0) + chars;
   budget.remainingChars += chars;
   budget.grantKeys = [...keys, key];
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
index 85c1c1464..9f1e042f9 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
@@ -1,4 +1,11 @@
+import { createHash } from "node:crypto";
 import { defineObservedReadTool } from "./activity-purpose";
+import {
+  CONSULTATION_EXTENSION_MAX_CHARS,
+  evaluateConsultationExtensionAdmission,
+  noteConsultationBoundary,
+  type ConsultationBudget,
+} from "./consultation-budget";
 import {
   FILE_ABSENT_AT_VERIFIED_REF,
   NOT_A_DIRECTORY,
@@ -21,14 +28,20 @@ import type { ToolCoverage } from "./d4-read-tools";
 import { noteGitToolSource } from "./git-activity-note";
 import { noteToolOperation, type ToolSourceJournal } from "./tool-source-journal";

+export type GitConsultationRecoveryContext = {
+  turnAborted: boolean;
+  /** False when request_consultation_extension is not on this caller's tool surface. */
+  consultationExtensionExposed: boolean;
+};
+
 export type GitToolScope = {
   pilotId: string;
   projectId: string;
   operationId: string;
   generationId: string;
-  budget: {
-    /** Shared char budget with D4 (file excerpts dominate). */
-    remainingChars: number;
+  /** Per-invocation recovery hints — must not cache mutable cross-path state on the scope object. */
+  resolveGitConsultationRecovery?: () => GitConsultationRecoveryContext;
+  budget: ConsultationBudget & {
     /**
      * Git-only call budget (separate from D4/history remainingCalls).
      * Prefer remainingGitCalls; fall back to remainingCalls for older callers.
@@ -84,6 +97,112 @@ function budgetExhaustedPayload() {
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
+function gitRecoveryFromScope(scope: GitToolScope): GitConsultationRecoveryContext {
+  return (
+    scope.resolveGitConsultationRecovery?.() ?? {
+      turnAborted: false,
+      consultationExtensionExposed: true,
+    }
+  );
+}
+
+export function gitConsultationBudgetDenied(input: {
+  budget: GitToolScope["budget"];
+  sourceRef: string;
+  fingerprint: string;
+  nextCharOffset: number;
+  remainingGitCalls: number;
+  reason?: string;
+  turnAborted?: boolean;
+  consultationExtensionExposed?: boolean;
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
+  let recoverable = false;
+  let extensionRefusalReason: string | null = null;
+  let recoveryAction: string;
+  const extensionExposed = input.consultationExtensionExposed !== false;
+  const turnAborted = input.turnAborted === true;
+  if (input.remainingGitCalls <= 0) {
+    recoveryAction = "GIT_TOOL_BUDGET_EXHAUSTED — aucune reprise Git possible dans ce tour.";
+  } else if (turnAborted) {
+    recoveryAction = "TURN_AUTHORITY_CLOSED — prolongation et reprise interdites.";
+  } else if (!extensionExposed) {
+    extensionRefusalReason = "EXTENSION_TOOL_NOT_EXPOSED";
+    recoveryAction =
+      "request_consultation_extension indisponible sur ce chemin d'exécution — la Nora principale doit prolonger si besoin.";
+  } else {
+    const admission = evaluateConsultationExtensionAdmission(
+      input.budget,
+      {
+        chars: suggestedExtensionChars,
+        sourceRef: input.sourceRef,
+        offset: input.nextCharOffset,
+        fingerprint: input.fingerprint,
+      },
+      { aborted: turnAborted },
+    );
+    if (admission.admissible) {
+      recoverable = true;
+      recoveryAction =
+        "request_consultation_extension admissible avec sourceRef, fingerprint, offset et suggestedExtensionChars.";
+    } else {
+      extensionRefusalReason = admission.reason;
+      recoveryAction = `Prolongation refusée (${admission.reason}) — ne pas promettre de reprise automatique.`;
+    }
+  }
+  return {
+    status: "INVALID_REQUEST" as const,
+    reason: input.reason ?? "CONSULTATION_BUDGET_EXHAUSTED",
+    coverage: "DENIED" as ToolCoverage,
+    sourceRef: input.sourceRef,
+    fingerprint: input.fingerprint,
+    nextCharOffset: input.nextCharOffset,
+    consultationBalanceRemaining,
+    suggestedExtensionChars: recoverable ? suggestedExtensionChars : null,
+    recoverable,
+    extensionRefusalReason,
+    recoveryAction,
+    guidance: recoverable ? CONSULTATION_EXTENSION_HINT : recoveryAction,
+    charsCharged: 0,
+  };
+}
+
 export type GitTextPage =
   | { ok: false; status: "INVALID_REQUEST"; reason: string }
   | {
@@ -138,7 +257,11 @@ export function pageGitTextRead(input: {
     return { ok: false, status: "INVALID_REQUEST", reason: "budget de lecture insuffisant" };
   }
   const take = Math.min(asked, room, input.content.length - offset);
-  const excerpt = input.content.slice(offset, offset + take);
+  let excerpt = input.content.slice(offset, offset + take);
+  const lastUnit = excerpt.length > 0 ? excerpt.charCodeAt(excerpt.length - 1) : 0;
+  if (lastUnit >= 0xd800 && lastUnit <= 0xdbff) {
+    excerpt = excerpt.slice(0, -1);
+  }
   const next = offset + excerpt.length;
   const done = next >= input.content.length;
   return {
@@ -167,7 +290,22 @@ export function gitRangesCoverFile(
   return cursor >= totalChars;
 }

-/** Shrink the excerpt until the serialized payload, including charsCharged, fits the budget. */
+function finalizeGitTextPayload(
+  compose: (excerpt: string) => Record<string, unknown>,
+  excerpt: string,
+): { payload: Record<string, unknown>; serializedSize: number } {
+  let payload: Record<string, unknown> = { ...compose(excerpt), charsCharged: 0 };
+  for (let step = 0; step < 4; step += 1) {
+    payload = { ...payload, charsCharged: JSON.stringify(payload).length };
+  }
+  const serializedSize = JSON.stringify(payload).length;
+  if (payload.charsCharged !== serializedSize) {
+    payload = { ...payload, charsCharged: serializedSize };
+  }
+  return { payload, serializedSize };
+}
+
+/** Largest useful prefix whose serialized payload fits the consultation balance. */
 export function fitGitTextReturn(input: {
   remainingChars: number;
   excerpt: string;
@@ -175,26 +313,37 @@ export function fitGitTextReturn(input: {
 }):
   | { ok: true; payload: Record<string, unknown>; charsCharged: number }
   | { ok: false; reason: string } {
-  let text = input.excerpt;
-  const attempt = (value: string) => {
-    let payload: Record<string, unknown> = { ...input.compose(value), charsCharged: 0 };
-    for (let step = 0; step < 4; step += 1) {
-      payload = { ...payload, charsCharged: JSON.stringify(payload).length };
-    }
-    const size = JSON.stringify(payload).length;
-    if (payload.charsCharged !== size) payload = { ...payload, charsCharged: size };
-    return payload;
+  const budget = Math.max(0, Math.floor(input.remainingChars));
+  const excerpt = input.excerpt;
+  const codePoints = [...excerpt];
+  const fits = (codePointCount: number) => {
+    const prefix = codePoints.slice(0, codePointCount).join("");
+    const { payload, serializedSize } = finalizeGitTextPayload(input.compose, prefix);
+    return serializedSize <= budget && payload.charsCharged === serializedSize
+      ? { payload, serializedSize, codePointCount }
+      : null;
   };
-  while (true) {
-    const payload = attempt(text);
-    const size = JSON.stringify(payload).length;
-    if (size <= input.remainingChars && payload.charsCharged === size) {
-      return { ok: true, payload, charsCharged: size };
+  if (codePoints.length === 0) {
+    const empty = fits(0);
+    if (!empty) return { ok: false, reason: "budget de lecture insuffisant" };
+    return { ok: true, payload: empty.payload, charsCharged: empty.serializedSize };
+  }
+  let lo = 0;
+  let hi = codePoints.length;
+  let best: { payload: Record<string, unknown>; serializedSize: number; codePointCount: number } | null =
+    null;
+  while (lo <= hi) {
+    const mid = Math.floor((lo + hi) / 2);
+    const candidate = fits(mid);
+    if (candidate) {
+      best = candidate;
+      lo = mid + 1;
+    } else {
+      hi = mid - 1;
     }
-    if (text.length === 0) return { ok: false, reason: "budget de lecture insuffisant" };
-    const overflow = Math.max(1, size - Math.max(0, input.remainingChars));
-    text = text.slice(0, Math.max(0, text.length - overflow));
   }
+  if (!best || best.codePointCount < 1) return { ok: false, reason: "budget de lecture insuffisant" };
+  return { ok: true, payload: best.payload, charsCharged: best.serializedSize };
 }

 export type GitReadToolStatus =
@@ -668,6 +817,12 @@ export async function buildNoraGitReadTools(scope: GitToolScope) {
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
@@ -675,6 +830,21 @@ export async function buildNoraGitReadTools(scope: GitToolScope) {
             remainingChars: scope.budget.remainingChars,
           });
           if (!page.ok) {
+            if (
+              pageOffset < result.content.length &&
+              page.reason === "budget de lecture insuffisant"
+            ) {
+              const recovery = gitRecoveryFromScope(scope);
+              return gitConsultationBudgetDenied({
+                budget: scope.budget,
+                sourceRef: consultationRef,
+                fingerprint: consultationFp,
+                nextCharOffset: pageOffset,
+                remainingGitCalls: gitCallsRemaining(scope),
+                turnAborted: recovery.turnAborted,
+                consultationExtensionExposed: recovery.consultationExtensionExposed,
+              });
+            }
             return { status: page.status, reason: page.reason, coverage: "DENIED" as ToolCoverage };
           }
           const known = prior?.ranges ?? [];
@@ -720,20 +890,65 @@ export async function buildNoraGitReadTools(scope: GitToolScope) {
             },
           });
           if (!fitted.ok) {
+            if (pageOffset < page.totalChars) {
+              const recovery = gitRecoveryFromScope(scope);
+              return gitConsultationBudgetDenied({
+                budget: scope.budget,
+                sourceRef: consultationRef,
+                fingerprint: consultationFp,
+                nextCharOffset: pageOffset,
+                remainingGitCalls: gitCallsRemaining(scope),
+                turnAborted: recovery.turnAborted,
+                consultationExtensionExposed: recovery.consultationExtensionExposed,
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
+          if (
+            page.totalChars > 0 &&
+            pageOffset < page.totalChars &&
+            (payload.charsReturned ?? 0) < 1
+          ) {
+            const recovery = gitRecoveryFromScope(scope);
+            return gitConsultationBudgetDenied({
+              budget: scope.budget,
+              sourceRef: consultationRef,
+              fingerprint: consultationFp,
+              nextCharOffset: pageOffset,
+              remainingGitCalls: gitCallsRemaining(scope),
+              turnAborted: recovery.turnAborted,
+              consultationExtensionExposed: recovery.consultationExtensionExposed,
+            });
+          }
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
-          const nextRanges = [...known, { start: payload.charOffset, end: observedEnd }];
+          const nextRanges =
+            observedEnd > payload.charOffset
+              ? [...known, { start: payload.charOffset, end: observedEnd }]
+              : known;
           if (!scope.gitReadObservations) scope.gitReadObservations = new Map();
           scope.gitReadObservations.set(observationKey, {
             commitSha: prov.commitSha,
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
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 721fdb0c5..fc450d468 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1519,6 +1519,9 @@ async function runLiveWithToolsInner(
       (name) => name.startsWith("list_git") || name.startsWith("read_git") || name.startsWith("compare_git") || name === "list_project_git_sources",
     );
     if (input.toolScope.projectId && gitReadRequested) {
+      const { consultationExtensionExposedForInvoker, currentActivityObservation } = await import(
+        "./activity-purpose"
+      );
       const gitTools = await buildNoraGitReadTools({
         pilotId: input.toolScope.pilotId,
         projectId: input.toolScope.projectId,
@@ -1527,6 +1530,15 @@ async function runLiveWithToolsInner(
         budget: sharedToolBudget,
         // RB-15 — Git READ must emit the same LIVE source journal as D4/WEB.
         sourceJournal,
+        resolveGitConsultationRecovery: () => ({
+          turnAborted: parentSignal.signal?.aborted === true,
+          consultationExtensionExposed: consultationExtensionExposedForInvoker({
+            exposedToolNames: tools
+              .map((item) => (item as { name?: string }).name)
+              .filter((name): name is string => typeof name === "string" && name.length > 0),
+            actor: currentActivityObservation()?.actor ?? "NORA",
+          }),
+        }),
       });
       tools = [...tools, ...gitTools];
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
index e53e46c5d..4012c1ae6 100644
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
@@ -1784,6 +1806,8 @@ export async function maybeCapitalizeFromExchange(

   const fence = input.turnFence;
   let subjectId: string | null = null;
+  let lastResolvedSubjectId: string | null = null;
+  let lastResolvedSubjectTitle: string | undefined;
   const ctx = await assertPrep(pilotId, preparationId);
   const projectId = ctx.project?.id ?? null;
   const explicitAllow = input.allowedMessageIds ? new Set(input.allowedMessageIds) : null;
@@ -1958,14 +1982,18 @@ export async function maybeCapitalizeFromExchange(
       const batchCreated = batchSubjects.createdByIntentId.get(p.intentId);
       if (batchCreated) {
         subjectId = batchCreated;
+        const title = (p.subjectTitle ?? p.statement).trim().slice(0, 120);
+        const batchTitle = ownerRestitutionSubjectTitle(title);
+        lastResolvedSubjectId = batchCreated;
+        lastResolvedSubjectTitle = batchTitle;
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
@@ -2157,19 +2185,18 @@ export async function maybeCapitalizeFromExchange(
             // E1-REL-02 — do not mask a failed rename with a subsequent AVAILABLE subject result.
             if (renamed.status !== "AVAILABLE") continue;
           }
+          const resolvedTitle = (p.subjectTitle ?? check.subject.title).trim();
+          lastResolvedSubjectId = subjectId;
+          lastResolvedSubjectTitle = ownerRestitutionSubjectTitle(resolvedTitle);
           results.push({
             kind: "subject",
             id: subjectId,
             status: "AVAILABLE",
             epistemicNote: p.continuityReason,
             intentId: p.intentId,
+            subjectTitle: lastResolvedSubjectTitle,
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
@@ -2204,12 +2231,15 @@ export async function maybeCapitalizeFromExchange(
       }
       if (s.status === "AVAILABLE" && s.subjectId) {
         subjectId = s.subjectId;
+        lastResolvedSubjectId = s.subjectId;
+        lastResolvedSubjectTitle = ownerRestitutionSubjectTitle(title);
         results.push({
           intentId: p.intentId,
           kind: "subject",
           id: s.subjectId,
           status: s.status,
           epistemicNote: p.continuityReason,
+          subjectTitle: lastResolvedSubjectTitle,
         });
         queueSubjectSummary(s.subjectId, p.statement.trim(), title.trim(), p);
       }
@@ -2220,6 +2250,7 @@ export async function maybeCapitalizeFromExchange(
     // E1-REL-02 — never silently inherit a prior loop subjectId when an explicit ref fails.
     let recordSubjectId: string | null = null;
     let subjectRefFailed = false;
+    let resolvedSubjectTitle: string | undefined;
     if (p.subjectId) {
       const check = await assertSubjectRef(pilotId, preparationId, p.subjectId);
       if (check && "error" in check) {
@@ -2233,6 +2264,7 @@ export async function maybeCapitalizeFromExchange(
         subjectRefFailed = true;
       } else if (check?.subject) {
         recordSubjectId = check.subject.id;
+        resolvedSubjectTitle = ownerRestitutionSubjectTitle(check.subject.title);
         // Conflict: explicit subjectId + subjectTitle that does not match owned title.
         if (
           p.subjectTitle &&
@@ -2256,11 +2288,13 @@ export async function maybeCapitalizeFromExchange(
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
@@ -2313,7 +2347,9 @@ export async function maybeCapitalizeFromExchange(
               id: s.subjectId,
               status: s.status,
               epistemicNote: p.continuityReason,
+              subjectTitle: ownerRestitutionSubjectTitle(title),
             });
+            resolvedSubjectTitle = ownerRestitutionSubjectTitle(title);
           }
         }
       }
@@ -2321,8 +2357,25 @@ export async function maybeCapitalizeFromExchange(
     if (!recordSubjectId && !p.subjectId && !p.subjectTitle) {
       // Same-turn continuity: attach to last successfully resolved subject only when no explicit ref.
       recordSubjectId = subjectId;
+      if (!resolvedSubjectTitle && subjectId && subjectId === lastResolvedSubjectId) {
+        resolvedSubjectTitle = lastResolvedSubjectTitle;
+      }
+    }
+    if (recordSubjectId) {
+      subjectId = recordSubjectId;
+      if (!resolvedSubjectTitle && recordSubjectId === lastResolvedSubjectId) {
+        resolvedSubjectTitle = lastResolvedSubjectTitle;
+      }
+    }
+    if (recordSubjectId) {
+      if (resolvedSubjectTitle) {
+        lastResolvedSubjectId = recordSubjectId;
+        lastResolvedSubjectTitle = resolvedSubjectTitle;
+      } else if (recordSubjectId !== lastResolvedSubjectId) {
+        lastResolvedSubjectId = recordSubjectId;
+        lastResolvedSubjectTitle = undefined;
+      }
     }
-    if (recordSubjectId) subjectId = recordSubjectId;

     if (p.kind === "OPEN_POINT") {
       const op = await openPoint(pilotId, preparationId, {
@@ -2360,6 +2413,7 @@ export async function maybeCapitalizeFromExchange(
         id: "openPointId" in op ? op.openPointId : undefined,
         status: op.status,
         epistemicNote: p.continuityReason,
+        subjectTitle: resolvedSubjectTitle,
       });
       continue;
     }
@@ -2434,6 +2488,7 @@ export async function maybeCapitalizeFromExchange(
         id: acquisId,
         status: cap.status,
         epistemicNote: epistemicNote,
+        subjectTitle: resolvedSubjectTitle,
         reason:
           cap.status === "AVAILABLE" && p.epistemic === "established"
             ? "FACT_PROMOTION_REFUSED_NO_INDEPENDENT_SOURCE"
diff --git a/projects/sfia-studio-next/web/tests/e2e/knowledge-activity-subject-title.spec.ts b/projects/sfia-studio-next/web/tests/e2e/knowledge-activity-subject-title.spec.ts
new file mode 100644
index 000000000..3005acc07
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/e2e/knowledge-activity-subject-title.spec.ts
@@ -0,0 +1,186 @@
+import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
+
+async function login(page: Page) {
+  await page.goto("/login");
+  await page.getByRole("button", { name: "Pilote A (DEV)" }).click();
+  await page.waitForURL("**/portfolio");
+}
+
+async function createProject(request: APIRequestContext) {
+  const prep = await request.post("/api/preparations");
+  expect(prep.ok()).toBeTruthy();
+  const prepBody = (await prep.json()) as { preparationId: string; creationRevision: number };
+  const name = `Capitalisation titre ${Date.now()}`;
+  const patch = await request.patch(`/api/preparations/${prepBody.preparationId}`, {
+    data: {
+      previewName: name,
+      previewSummary: "Preuve navigateur des titres de capitalisation.",
+      expectedCreationRevision: prepBody.creationRevision,
+    },
+  });
+  expect(patch.ok()).toBeTruthy();
+  const patched = (await patch.json()) as {
+    creationRevision?: number;
+    preparation?: { creationRevision?: number };
+  };
+  const revision =
+    patched.creationRevision ?? patched.preparation?.creationRevision ?? prepBody.creationRevision + 1;
+  const created = await request.post(`/api/preparations/${prepBody.preparationId}/create-project`, {
+    data: {
+      projectName: name,
+      expectedCreationRevision: revision,
+      idempotencyKey: `e2e-cap-title-${Date.now()}`,
+    },
+  });
+  expect(created.ok()).toBeTruthy();
+  const body = (await created.json()) as { projectId?: string };
+  expect(body.projectId).toBeTruthy();
+  return body.projectId!;
+}
+
+async function sendFixtureTurn(page: Page, turnCommandId: string) {
+  await page.route("**/api/preparations/*/messages", async (route) => {
+    if (route.request().method() !== "POST") {
+      await route.continue();
+      return;
+    }
+    const sent = route.request().postDataJSON() as { content?: string };
+    await route.fulfill({
+      status: 200,
+      contentType: "application/json",
+      body: JSON.stringify({
+        status: "COMPLETE",
+        messages: [
+          { id: "msg_pilot", role: "user", content: sent.content ?? "", status: "COMPLETE" },
+          { id: "msg_nora", role: "assistant", content: "Réponse fixture.", status: "COMPLETE" },
+        ],
+        turnProjection: {
+          messageId: "msg_nora",
+          turnCommandId,
+          status: "COMPLETE",
+          finalized: true,
+          continueChoices: [],
+          references: [],
+        },
+      }),
+    });
+  });
+  const draft = page.getByTestId("thread-draft");
+  await expect(draft).toBeVisible({ timeout: 30_000 });
+  await draft.evaluate((el) => {
+    const field = el as HTMLTextAreaElement;
+    field.disabled = false;
+    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
+    setter?.call(field, "Affiche l'activité de capitalisation.");
+    field.dispatchEvent(new Event("input", { bubbles: true }));
+  });
+  await page.getByTestId("thread-send").evaluate((el) => {
+    (el as HTMLButtonElement).disabled = false;
+  });
+  await page.getByTestId("thread-send").click({ force: true });
+}
+
+const singleTitleEvents = [
+  {
+    sequence: 1,
+    phase: "nora.effect.knowledge",
+    nature: "COMPLETED",
+    status: "COMPLETED",
+    summary: "La connaissance capitalisée a bien été enregistrée dans le Journal.",
+    detail: {
+      kind: "KNOWLEDGE_EFFECT",
+      ownerRef: "acq_alpha",
+      subjectTitle: "Objectif et périmètre d’Atlas",
+    },
+    createdAt: "2026-12-16T15:00:00.000Z",
+  },
+];
+
+const multiSubjectEvents = [
+  {
+    sequence: 1,
+    phase: "nora.effect.knowledge",
+    nature: "COMPLETED",
+    status: "COMPLETED",
+    summary: "La connaissance capitalisée a bien été enregistrée dans le Journal.",
+    detail: { kind: "KNOWLEDGE_EFFECT", ownerRef: "acq_a", subjectTitle: "Alpha" },
+    createdAt: "2026-12-16T15:00:01.000Z",
+  },
+  {
+    sequence: 2,
+    phase: "nora.effect.knowledge",
+    nature: "COMPLETED",
+    status: "COMPLETED",
+    summary: "La connaissance capitalisée a bien été enregistrée dans le Journal.",
+    detail: { kind: "KNOWLEDGE_EFFECT", ownerRef: "acq_b", subjectTitle: "Beta" },
+    createdAt: "2026-12-16T15:00:02.000Z",
+  },
+];
+
+test.describe("knowledge activity subject titles (DEV E2E)", () => {
+  test("shows a single attested subject title in history", async ({ page }) => {
+    test.setTimeout(120_000);
+    await login(page);
+    const projectId = await createProject(page.request);
+    const turnCommandId = "tcmd_e2e_cap_single";
+    await page.route("**/api/projects/*/turns/*/activity**", async (route) => {
+      await route.fulfill({
+        status: 200,
+        contentType: "application/json",
+        body: JSON.stringify({
+          turnCommandId,
+          turnStatus: "COMPLETE",
+          complete: true,
+          startedAt: "2026-12-16T15:00:00.000Z",
+          closedAt: "2026-12-16T15:00:05.000Z",
+          events: singleTitleEvents,
+        }),
+      });
+    });
+    await page.goto(`/projects/${projectId}?surface=travail`);
+    await expect(page.getByTestId("project-unavailable")).toHaveCount(0, { timeout: 60_000 });
+    await sendFixtureTurn(page, turnCommandId);
+    const history = page.getByTestId("nora-activity-history");
+    await expect(history).toBeVisible();
+    await history.locator("summary").click();
+    await expect(page.getByText("Capitalisation — Objectif et périmètre d’Atlas")).toBeVisible();
+    await page.screenshot({
+      path: "test-results/knowledge-activity-single-title.png",
+      fullPage: true,
+    });
+  });
+
+  test("keeps a collective label with distinct detail titles", async ({ page }) => {
+    test.setTimeout(120_000);
+    await login(page);
+    const projectId = await createProject(page.request);
+    const turnCommandId = "tcmd_e2e_cap_multi";
+    await page.route("**/api/projects/*/turns/*/activity**", async (route) => {
+      await route.fulfill({
+        status: 200,
+        contentType: "application/json",
+        body: JSON.stringify({
+          turnCommandId,
+          turnStatus: "COMPLETE",
+          complete: true,
+          startedAt: "2026-12-16T15:00:00.000Z",
+          closedAt: "2026-12-16T15:00:05.000Z",
+          events: multiSubjectEvents,
+        }),
+      });
+    });
+    await page.goto(`/projects/${projectId}?surface=travail`);
+    await expect(page.getByTestId("project-unavailable")).toHaveCount(0, { timeout: 60_000 });
+    await sendFixtureTurn(page, turnCommandId);
+    const history = page.getByTestId("nora-activity-history");
+    await expect(history).toBeVisible();
+    await history.locator("summary").click();
+    await expect(page.getByText("Capitalisation", { exact: true })).toBeVisible();
+    await expect(page.getByText("Capitalisation — Alpha")).toBeVisible();
+    await expect(page.getByText("Capitalisation — Beta")).toBeVisible();
+    await page.screenshot({
+      path: "test-results/knowledge-activity-multi-subject.png",
+      fullPage: true,
+    });
+  });
+});
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/tests/integration/consultation-autonomy.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/consultation-autonomy.pg.test.ts
index 056b3e5dc..6618cb60f 100644
--- a/projects/sfia-studio-next/web/tests/integration/consultation-autonomy.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/consultation-autonomy.pg.test.ts
@@ -188,7 +188,9 @@ describe("consultation readers on isolated PostgreSQL", () => {
     expect(historical.state).toBe("SUPERSEDED");
     expect(historical.excerpt).toContain("Ancienne décision");
     const consulted = journal.observedThisTurn.filter((item) => item.coverage === "CONSULTED");
-    expect(consulted.map((item) => item.ref)).toEqual(expect.arrayContaining([applicableId, historicalId]));
+    expect(consulted.map((item) => item.ref)).toEqual(
+      expect.arrayContaining([`decision:${applicableId}`, `decision:${historicalId}`]),
+    );
     const discovered = journal.observedThisTurn.filter((item) => item.coverage === "DISCOVERED");
     expect(discovered.length).toBeGreaterThan(0);
   });
diff --git a/projects/sfia-studio-next/web/tests/integration/git-consultation-extension.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/git-consultation-extension.pg.test.ts
new file mode 100644
index 000000000..acb3bfaaf
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/git-consultation-extension.pg.test.ts
@@ -0,0 +1,173 @@
+/**
+ * Production read_git_file + request_consultation_extension on one shared budget.
+ */
+import { afterAll, describe, expect, it } from "vitest";
+import { eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import {
+  authorizedRepositories,
+  integrationAuthorizations,
+  pilots,
+  projectGitLinks,
+  projects,
+} from "@/db/schema";
+import { buildConsultationExtensionTool } from "@/domains/conversation/consultation-extension-tool";
+import {
+  createSharedToolBudget,
+  OPERATIONAL_CONSULTATION_CAPACITY,
+} from "@/domains/conversation/cognitive-policy";
+import { buildNoraGitReadTools } from "@/domains/conversation/git-read-tools";
+import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
+import { consultationCharsConsumed } from "@/domains/conversation/consultation-budget";
+import { resetScriptedStore, scriptedPutFile } from "@/domains/integrations/scripted-github-provider";
+import { newId } from "@/lib/ids";
+
+const pilotId = newId("pilot");
+const projectId = newId("proj");
+const authorizationId = newId("auth");
+const repositoryId = newId("repo");
+const linkId = newId("link");
+const fullName = "example/extension";
+
+async function gitReader(budget: ReturnType<typeof createSharedToolBudget>) {
+  const journal = createToolSourceJournal();
+  const gitTools = await buildNoraGitReadTools({
+    pilotId,
+    projectId,
+    operationId: "op-git-ext",
+    generationId: "gen-git-ext",
+    budget,
+    sourceJournal: journal,
+  });
+  const readTool = gitTools.find((item) => (item as { name?: string }).name === "read_git_file") as {
+    invoke: (context: unknown, input: string) => Promise<unknown>;
+  };
+  const extension = buildConsultationExtensionTool(budget);
+  const initialCeiling = budget.remainingChars;
+  return {
+    journal,
+    initialCeiling,
+    read: async (args: Record<string, unknown>) => {
+      const raw = await readTool.invoke({}, JSON.stringify(args));
+      return (typeof raw === "string" ? JSON.parse(raw) : raw) as Record<string, unknown>;
+    },
+    extend: async (args: { chars: number; sourceRef: string; offset: number; fingerprint: string }) => {
+      const invoke = (extension as { invoke?: (ctx: unknown, input: string) => Promise<unknown> }).invoke;
+      if (!invoke) throw new Error("extension tool missing invoke");
+      const raw = await invoke({}, JSON.stringify(args));
+      return (typeof raw === "string" ? JSON.parse(raw) : raw) as Record<string, unknown>;
+    },
+  };
+}
+
+describe("Git consultation extension on isolated PostgreSQL", () => {
+  const previousProvider = process.env.STUDIO_GITHUB_PROVIDER;
+
+  afterAll(async () => {
+    process.env.STUDIO_GITHUB_PROVIDER = previousProvider;
+    resetScriptedStore(pilotId);
+    await db.delete(projectGitLinks).where(eq(projectGitLinks.id, linkId));
+    await db.delete(authorizedRepositories).where(eq(authorizedRepositories.id, repositoryId));
+    await db.delete(integrationAuthorizations).where(eq(integrationAuthorizations.id, authorizationId));
+    await db.delete(projects).where(eq(projects.id, projectId));
+    await db.delete(pilots).where(eq(pilots.id, pilotId));
+  });
+
+  it("admits extension after a real read exhausts balance, then completes the file", async () => {
+    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
+    resetScriptedStore(pilotId);
+    await db.insert(pilots).values({
+      id: pilotId,
+      githubUserId: `git-ext-${pilotId.slice(-6)}`,
+      displayName: "Pilote",
+    });
+    await db.insert(projects).values({ id: projectId, ownerPilotId: pilotId, name: "GitExt" });
+    await db.insert(integrationAuthorizations).values({
+      id: authorizationId,
+      pilotId,
+      provider: "github",
+      status: "CONNECTED",
+    });
+    await db.insert(authorizedRepositories).values({
+      id: repositoryId,
+      pilotId,
+      authorizationId,
+      owner: "example",
+      name: "extension",
+      fullName,
+      status: "ACTIVE",
+    });
+    await db.insert(projectGitLinks).values({
+      id: linkId,
+      projectId,
+      pilotId,
+      repositoryId,
+      status: "ATTACHED",
+    });
+
+    const large = "q".repeat(100_000);
+    const commitA = scriptedPutFile(pilotId, fullName, "notes/large.txt", "main", large);
+
+    const budget = createSharedToolBudget({
+      maxProviderCalls: 8,
+      maxD4ToolCalls: OPERATIONAL_CONSULTATION_CAPACITY.maxD4ToolCalls,
+      maxGitToolCalls: 12,
+      wallClockMs: 600_000,
+      maxD4CharsReturned: 65_200,
+    });
+    const { read, extend, initialCeiling, journal } = await gitReader(budget);
+
+    const first = await read({
+      repositoryId,
+      path: "notes/large.txt",
+      ref: "main",
+    });
+    expect(first.status).toBe("AVAILABLE");
+    expect(first.coverage).toBe("PARTIAL");
+    expect(first.nextCharOffset).toBe(64_000);
+    const firstProv = first.provenance as { commitSha: string; blobSha: string };
+    expect(firstProv.commitSha).toBe(commitA);
+
+    const blocked = await read({
+      repositoryId,
+      path: "notes/large.txt",
+      ref: "main",
+      charOffset: 64_000,
+      continuationCommitSha: firstProv.commitSha,
+    });
+    expect(blocked.reason).toBe("CONSULTATION_BUDGET_EXHAUSTED");
+    expect(blocked.sourceRef).toBeTruthy();
+    expect(blocked.fingerprint).toBe(firstProv.blobSha.toLowerCase());
+    expect(blocked.nextCharOffset).toBe(64_000);
+    const suggested = Number(blocked.suggestedExtensionChars);
+    expect(suggested).toBeGreaterThan(0);
+    expect(suggested).toBeLessThanOrEqual(64_000);
+
+    const admitted = await extend({
+      chars: suggested,
+      sourceRef: String(blocked.sourceRef),
+      offset: 64_000,
+      fingerprint: String(blocked.fingerprint),
+    });
+    expect(admitted).toMatchObject({ admitted: true });
+
+    const tail = await read({
+      repositoryId,
+      path: "notes/large.txt",
+      ref: "main",
+      charOffset: 64_000,
+      continuationCommitSha: firstProv.commitSha,
+    });
+    expect(tail.status).toBe("AVAILABLE");
+    expect(tail.coverage).toBe("COMPLETE");
+    expect(tail.nextCharOffset).toBeNull();
+    const head = String(first.excerpt);
+    const rest = String(tail.excerpt);
+    expect(head.length + rest.length).toBe(100_000);
+    expect(head + rest).toBe(large);
+
+    const observed = journal.entries.find((entry) => entry.ref.includes("notes/large.txt"));
+    expect(observed?.coverage).toBe("CONSULTED");
+    expect(consultationCharsConsumed(budget, initialCeiling)).toBeGreaterThan(64_000);
+  });
+});
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/tests/integration/git-text-pagination.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/git-text-pagination.pg.test.ts
index 1f701a605..499146603 100644
--- a/projects/sfia-studio-next/web/tests/integration/git-text-pagination.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/git-text-pagination.pg.test.ts
@@ -212,7 +212,9 @@ describe("git text pagination through the owner service", () => {
     const serialized = JSON.stringify(fitted).length;
     expect(serialized).toBe(fitted.charsCharged);
     expect(serialized).toBeLessThanOrEqual(1_200);
+    expect(Number(fitted.charsReturned)).toBeGreaterThan(0);
     expect(Number(fitted.charsReturned)).toBeLessThan(4_000);
+    expect(Number(fitted.nextCharOffset)).toBeGreaterThan(0);

     scriptedPutFile(pilotId, fullName, "notes/blob.bin", "main", "BINARY:xyz");
     const binaryRead = await read.execute({
diff --git a/projects/sfia-studio-next/web/tests/integration/knowledge-activity-subject-title.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/knowledge-activity-subject-title.pg.test.ts
new file mode 100644
index 000000000..9aa2dfa72
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/knowledge-activity-subject-title.pg.test.ts
@@ -0,0 +1,298 @@
+/**
+ * Owner D4 title → public activity facts (subjectId-only proposal).
+ */
+import { describe, expect, it } from "vitest";
+import { eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import { knowledgeAcquis, knowledgeSubjects, pilots, preparations } from "@/db/schema";
+import { projectPublicActivityDetail } from "@/domains/conversation/activity-projection";
+import { projectActivityPresentation } from "@/domains/conversation/activity-labels";
+import {
+  capitalisationActivityTitle,
+  knowledgeEffectActivityFacts,
+} from "@/domains/conversation/knowledge-effect-restitution";
+import {
+  crossCapOutcomeFromCapitalisations,
+  knowledgeEffectFromCapitalisation,
+} from "@/domains/conversation/pilotage-effect-aggregate";
+import {
+  maybeCapitalizeFromExchange,
+  ownerSubjectTitleForIntent,
+} from "@/domains/knowledge/service";
+import { createProjectCommand } from "@/domains/preparation/create-project";
+import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
+import { newId } from "@/lib/ids";
+
+async function seedLinkedProject(label: string) {
+  const pilotId = newId("pilot");
+  await db.insert(pilots).values({ id: pilotId, displayName: label, githubUserId: `gh-${pilotId}` });
+  const prep = await openOrCreatePreparation(pilotId);
+  await updatePreview(pilotId, prep.id, label, "Capitalisation titre");
+  const row = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
+  const created = await createProjectCommand({
+    pilotId,
+    preparationId: prep.id,
+    expectedCreationRevision: row.creationRevision,
+    projectName: label,
+    previewSummary: "Capitalisation titre",
+    idempotencyKey: newId("idem"),
+  });
+  if (created.status !== "CREATED" || !created.projectId) throw new Error(created.status);
+  return { pilotId, prep, projectId: created.projectId };
+}
+
+describe("knowledge activity subject title from owner D4", () => {
+  it("C03 — resolves title from an existing subject referenced only by subjectId", async () => {
+    const { pilotId, prep } = await seedLinkedProject("Owner title");
+    const subjectId = newId("subj");
+    const title = "Objectif et périmètre d'Atlas";
+    await db.insert(knowledgeSubjects).values({
+      id: subjectId,
+      preparationId: prep.id,
+      ownerPilotId: pilotId,
+      title,
+      status: "ACTIVE",
+    });
+
+    const intentId = "intent_atlas_acquis";
+    const step = await maybeCapitalizeFromExchange(pilotId, prep.id, {
+      userText: "Confirmation Pilote",
+      assistantText: "Enregistrement proposé.",
+      generationId: "gen-owner-title",
+      userMessageId: "msg-user",
+      assistantMessageId: "msg-nora",
+      proposals: [
+        {
+          intentId,
+          kind: "ACQUIS",
+          statement: "Le périmètre Atlas inclut la fiabilisation Git et l'activité LIVE.",
+          epistemic: "recommended",
+          subjectId,
+        },
+      ],
+    });
+
+    expect(ownerSubjectTitleForIntent(intentId, step.capitalisations)).toBe(title);
+
+    const outcome = crossCapOutcomeFromCapitalisations({
+      intentId,
+      capitalisations: step.capitalisations,
+      hadProposal: true,
+      ownershipLost: false,
+      proposalKind: "ACQUIS",
+    });
+    const primary = step.capitalisations.find((c) => c.intentId === intentId && c.kind === "acquis");
+    const effect = knowledgeEffectFromCapitalisation({
+      intentId,
+      status: outcome === "APPLIED" ? "APPLIED" : primary?.status ?? outcome,
+      proposalKind: "ACQUIS",
+      ownerRef: typeof primary?.id === "string" ? primary.id : null,
+      subjectTitle: ownerSubjectTitleForIntent(intentId, step.capitalisations),
+      reason: null,
+      attempted: true,
+    });
+    const facts = knowledgeEffectActivityFacts([effect]);
+    expect(facts[0]?.subjectTitle).toBe(title);
+    expect(capitalisationActivityTitle(facts[0]?.subjectTitle)).toBe(
+      "Capitalisation — Objectif et périmètre d'Atlas",
+    );
+    const view = projectActivityPresentation({
+      active: false,
+      events: facts.map((fact, index) => ({
+        sequence: index + 1,
+        phase: "nora.effect.knowledge",
+        status: fact.status === "COMPLETED" ? "COMPLETED" : fact.status,
+        summary: fact.summary,
+        detail: projectPublicActivityDetail({
+          kind: "KNOWLEDGE_EFFECT",
+          ownerRef: fact.ownerRef,
+          subjectTitle: fact.subjectTitle,
+        }),
+      })),
+    });
+    expect(view.steps.find((s) => s.key === "owner-effect:knowledge")?.title).toBe(
+      "Capitalisation — Objectif et périmètre d'Atlas",
+    );
+  });
+
+  it("keeps Beta as implicit subject after explicit subjectId switch in one wave", async () => {
+    const { pilotId, prep } = await seedLinkedProject("Alpha Beta wave");
+    const alphaIntent = "intent_alpha_subject";
+    const betaSubjectId = newId("subj");
+    const betaTitle = "Beta";
+    await db.insert(knowledgeSubjects).values({
+      id: betaSubjectId,
+      preparationId: prep.id,
+      ownerPilotId: pilotId,
+      title: betaTitle,
+      status: "ACTIVE",
+    });
+    const betaIntent = "intent_beta_explicit";
+    const implicitIntent = "intent_implicit_after_beta";
+    const wave = await maybeCapitalizeFromExchange(pilotId, prep.id, {
+      userText: "Trois capitalisations",
+      assistantText: "Alpha, Beta explicite, puis implicite",
+      generationId: "gen-alpha-beta",
+      userMessageId: "msg-a",
+      assistantMessageId: "msg-nora-a",
+      proposals: [
+        {
+          intentId: alphaIntent,
+          kind: "SUBJECT",
+          statement: "Création du sujet Alpha",
+          epistemic: "recommended",
+          subjectTitle: "Alpha",
+        },
+        {
+          intentId: betaIntent,
+          kind: "ACQUIS",
+          statement: "Acquis rattaché explicitement à Beta",
+          epistemic: "recommended",
+          subjectId: betaSubjectId,
+        },
+        {
+          intentId: implicitIntent,
+          kind: "ACQUIS",
+          statement: "Acquis implicite sur le sujet courant de la vague",
+          epistemic: "recommended",
+        },
+      ],
+    });
+    expect(ownerSubjectTitleForIntent(betaIntent, wave.capitalisations)).toBe(betaTitle);
+    expect(ownerSubjectTitleForIntent(implicitIntent, wave.capitalisations)).toBe(betaTitle);
+    const implicitCap = wave.capitalisations.find(
+      (c) => c.intentId === implicitIntent && c.kind === "acquis",
+    );
+    expect(implicitCap?.status).toBe("AVAILABLE");
+    const outcome = crossCapOutcomeFromCapitalisations({
+      intentId: implicitIntent,
+      capitalisations: wave.capitalisations,
+      hadProposal: true,
+      ownershipLost: false,
+      proposalKind: "ACQUIS",
+    });
+    const effect = knowledgeEffectFromCapitalisation({
+      intentId: implicitIntent,
+      status: outcome === "APPLIED" ? "APPLIED" : implicitCap?.status ?? outcome,
+      proposalKind: "ACQUIS",
+      ownerRef: typeof implicitCap?.id === "string" ? implicitCap.id : null,
+      subjectTitle: ownerSubjectTitleForIntent(implicitIntent, wave.capitalisations),
+      reason: null,
+      attempted: true,
+    });
+    const facts = knowledgeEffectActivityFacts([effect]);
+    expect(facts[0]?.subjectTitle).toBe(betaTitle);
+    const view = projectActivityPresentation({
+      active: false,
+      events: facts.map((fact, index) => ({
+        sequence: index + 1,
+        phase: "nora.effect.knowledge",
+        status: fact.status === "COMPLETED" ? "COMPLETED" : fact.status,
+        summary: fact.summary,
+        detail: projectPublicActivityDetail({
+          kind: "KNOWLEDGE_EFFECT",
+          ownerRef: fact.ownerRef,
+          subjectTitle: fact.subjectTitle,
+        }),
+      })),
+    });
+    expect(view.steps.find((s) => s.key === "owner-effect:knowledge")?.title).toBe(
+      "Capitalisation — Beta",
+    );
+  });
+
+  it("does not reuse Alpha title after switching to a non-restituable subject", async () => {
+    const { pilotId, prep } = await seedLinkedProject("Alpha IA wave");
+    const iaSubjectId = newId("subj");
+    await db.insert(knowledgeSubjects).values({
+      id: iaSubjectId,
+      preparationId: prep.id,
+      ownerPilotId: pilotId,
+      title: "IA",
+      status: "ACTIVE",
+    });
+    const implicitIntent = "intent_implicit_after_ia";
+    const wave = await maybeCapitalizeFromExchange(pilotId, prep.id, {
+      userText: "Alpha puis IA explicite",
+      assistantText: "Vague sujet + bascule IA",
+      generationId: "gen-alpha-ia",
+      userMessageId: "msg-ia-1",
+      assistantMessageId: "msg-nora-ia-1",
+      proposals: [
+        {
+          intentId: "intent_alpha",
+          kind: "SUBJECT",
+          statement: "Création Alpha",
+          epistemic: "recommended",
+          subjectTitle: "Alpha",
+        },
+        {
+          intentId: "intent_ia_explicit",
+          kind: "ACQUIS",
+          statement: "Acquis sur le sujet IA par subjectId",
+          epistemic: "recommended",
+          subjectId: iaSubjectId,
+        },
+        {
+          intentId: implicitIntent,
+          kind: "ACQUIS",
+          statement: "Acquis implicite après IA",
+          epistemic: "recommended",
+        },
+      ],
+    });
+    expect(ownerSubjectTitleForIntent(implicitIntent, wave.capitalisations)).toBeNull();
+    const implicitCap = wave.capitalisations.find(
+      (c) => c.intentId === implicitIntent && c.kind === "acquis",
+    );
+    expect(implicitCap?.status).toBe("AVAILABLE");
+    expect(implicitCap?.subjectTitle).toBeFalsy();
+    const rows = await db
+      .select({ subjectId: knowledgeAcquis.subjectId, id: knowledgeAcquis.id })
+      .from(knowledgeAcquis)
+      .where(eq(knowledgeAcquis.preparationId, prep.id));
+    const implicitRow = rows.find((row) => row.id === implicitCap?.id);
+    expect(implicitRow?.subjectId).toBe(iaSubjectId);
+    const effect = knowledgeEffectFromCapitalisation({
+      intentId: implicitIntent,
+      status: "APPLIED",
+      proposalKind: "ACQUIS",
+      ownerRef: implicitCap?.id ?? null,
+      subjectTitle: ownerSubjectTitleForIntent(implicitIntent, wave.capitalisations),
+      reason: null,
+      attempted: true,
+    });
+    const facts = knowledgeEffectActivityFacts([effect]);
+    expect(facts[0]?.subjectTitle).toBeFalsy();
+    expect(capitalisationActivityTitle(facts[0]?.subjectTitle)).toBe("Capitalisation");
+  });
+
+  it("C04 — reuses the last resolved subject title on implicit attachment in one wave", async () => {
+    const { pilotId, prep } = await seedLinkedProject("Implicit attach");
+    const firstIntent = "intent_subject_create";
+    const secondIntent = "intent_implicit_acquis";
+    const wave = await maybeCapitalizeFromExchange(pilotId, prep.id, {
+      userText: "Création puis acquis",
+      assistantText: "Deux propositions dans la même vague",
+      generationId: "gen-wave",
+      userMessageId: "msg-1",
+      assistantMessageId: "msg-nora-1",
+      proposals: [
+        {
+          intentId: firstIntent,
+          kind: "SUBJECT",
+          statement: "Sujet de continuité pour la capitalisation",
+          epistemic: "recommended",
+          subjectTitle: "Continuité Atlas",
+        },
+        {
+          intentId: secondIntent,
+          kind: "ACQUIS",
+          statement: "Point capitalisé sur le même sujet",
+          epistemic: "recommended",
+        },
+      ],
+    });
+    expect(ownerSubjectTitleForIntent(secondIntent, wave.capitalisations)).toBe("Continuité Atlas");
+  });
+});
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
index 4435976e1..4080a21d3 100644
--- a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
@@ -1084,6 +1084,34 @@ describe("contextual operation titles", () => {
     expect(html).not.toContain("Git — README.md");
   });

+  it("aggregates knowledge titles without order sensitivity", () => {
+    const mk = (sequence: number, ownerRef: string, subjectTitle?: string) => ({
+      sequence,
+      phase: "nora.effect.knowledge",
+      status: "COMPLETED",
+      summary: "La connaissance capitalisée a bien été enregistrée dans le Journal.",
+      detail: {
+        kind: "KNOWLEDGE_EFFECT",
+        ownerRef,
+        ...(subjectTitle ? { subjectTitle } : {}),
+      },
+    });
+    const cases: Array<{ events: ReturnType<typeof mk>[]; title: string }> = [
+      { events: [mk(1, "acq_a", "Alpha")], title: "Capitalisation — Alpha" },
+      { events: [mk(1, "acq_a", "Alpha"), mk(2, "acq_b", "Alpha")], title: "Capitalisation — Alpha" },
+      { events: [mk(1, "acq_a", "Alpha"), mk(2, "acq_b", "Beta")], title: "Capitalisation" },
+      { events: [mk(1, "acq_a", "Alpha"), mk(2, "acq_b", "Beta"), mk(3, "acq_c", "Gamma")], title: "Capitalisation" },
+      { events: [mk(1, "acq_a", "Alpha"), mk(2, "acq_b", "Beta"), mk(3, "acq_d", "Alpha")], title: "Capitalisation" },
+      { events: [mk(2, "acq_b", "Beta"), mk(1, "acq_a", "Alpha")], title: "Capitalisation" },
+      { events: [mk(1, "acq_a")], title: "Capitalisation" },
+    ];
+    for (const sample of cases) {
+      const view = projectActivityPresentation({ active: false, events: sample.events });
+      const step = view.steps.find((item) => item.key === "owner-effect:knowledge");
+      expect(step?.title).toBe(sample.title);
+    }
+  });
+
   it("surfaces capitalisation in the activity chronology without duplicating internal writes", () => {
     const view = projectActivityPresentation({
       active: false,
@@ -1173,12 +1201,27 @@ describe("contextual operation titles", () => {
     expect(events[0]?.detail.ownerRef).toBe("acq_acc9e86f-136d-4dad-998c");
     expect(events[0]?.detail.subjectTitle).toBe("Objectif et périmètre d’Atlas");
     const view = projectActivityPresentation({ active: false, events });
-    const step = view.steps.find((item) => item.title === "Capitalisation");
-    expect(step?.description).toBe("Objectif et périmètre d’Atlas");
+    const step = view.steps.find((item) =>
+      item.title.startsWith("Capitalisation —"),
+    );
+    expect(step?.title).toBe("Capitalisation — Objectif et périmètre d’Atlas");
+    expect(step?.description).toBe("Nouvel acquis enregistré.");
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
diff --git a/projects/sfia-studio-next/web/tests/unit/git-consultation-extension.test.ts b/projects/sfia-studio-next/web/tests/unit/git-consultation-extension.test.ts
new file mode 100644
index 000000000..d0f3e4830
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/git-consultation-extension.test.ts
@@ -0,0 +1,139 @@
+import { describe, expect, it } from "vitest";
+import {
+  admitConsultationExtension,
+  noteConsultationBoundary,
+} from "@/domains/conversation/consultation-budget";
+import {
+  createSharedToolBudget,
+  OPERATIONAL_CONSULTATION_CAPACITY,
+} from "@/domains/conversation/cognitive-policy";
+import {
+  fitGitTextReturn,
+  gitFileConsultationFingerprint,
+  gitFileConsultationSourceRef,
+  pageGitTextRead,
+} from "@/domains/conversation/git-read-tools";
+
+describe("Git consultation extension boundary", () => {
+  it("keeps sourceRef within extension tool limits", () => {
+    const ref = gitFileConsultationSourceRef(
+      "repo_1",
+      "projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx",
+      "c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4",
+    );
+    expect(ref.length).toBeLessThanOrEqual(200);
+    expect(ref.startsWith("git-file:repo_1:")).toBe(true);
+  });
+
+  it("does not collapse two long paths that share a prefix", () => {
+    const revision = "c".repeat(64);
+    const prefix =
+      "projects/sfia-studio-next/web/src/app/(workspace)/projects/[projectId]/components/deep/nested/segment/child/branch/leaf/";
+    const pathA = `${prefix}handlers/route.tsx`;
+    const pathB = `${prefix}styles/tokens.css`;
+    expect(`git-file:repo_1:${pathA}@${revision}`.length).toBeGreaterThan(200);
+    const refA = gitFileConsultationSourceRef("repo_1", pathA, revision);
+    const refB = gitFileConsultationSourceRef("repo_1", pathB, revision);
+    expect(refA).not.toBe(refB);
+    expect(refA).toMatch(/^git-file:repo_1:[a-f0-9]{40}$/);
+    expect(refB).toMatch(/^git-file:repo_1:[a-f0-9]{40}$/);
+    expect(refA.length).toBeLessThanOrEqual(200);
+    expect(refB.length).toBeLessThanOrEqual(200);
+  });
+
+  it("admits extension after a recorded Git boundary when balance is zero", () => {
+    const budget = createSharedToolBudget({
+      maxProviderCalls: 8,
+      maxD4ToolCalls: OPERATIONAL_CONSULTATION_CAPACITY.maxD4ToolCalls,
+      maxGitToolCalls: 12,
+      wallClockMs: 600_000,
+      maxD4CharsReturned: OPERATIONAL_CONSULTATION_CAPACITY.maxD4CharsReturned,
+    });
+    const sourceRef = gitFileConsultationSourceRef("repo_1", "src/a.ts", "main");
+    const fingerprint = gitFileConsultationFingerprint("f".repeat(40));
+    noteConsultationBoundary(budget, {
+      sourceRef,
+      fingerprint,
+      nextOffset: 12_000,
+    });
+    budget.remainingChars = 0;
+    const admitted = admitConsultationExtension(budget, {
+      chars: 4_000,
+      sourceRef,
+      offset: 12_000,
+      fingerprint,
+    });
+    expect(admitted).toMatchObject({ admitted: true, granted: 4_000 });
+  });
+
+  it("records the same offset when fitGitTextReturn cannot fit metadata in the balance", () => {
+    const budget = createSharedToolBudget({
+      maxProviderCalls: 8,
+      maxD4ToolCalls: 50,
+      maxGitToolCalls: 50,
+      wallClockMs: 600_000,
+      maxD4CharsReturned: 2_000,
+    });
+    budget.remainingChars = 90;
+    const content = "z".repeat(400);
+    const page = pageGitTextRead({
+      content,
+      charOffset: 0,
+      remainingChars: budget.remainingChars,
+    });
+    expect(page.ok).toBe(true);
+    if (!page.ok) return;
+    const fitted = fitGitTextReturn({
+      remainingChars: budget.remainingChars,
+      excerpt: page.excerpt,
+      compose: (excerpt) => ({
+        status: "AVAILABLE",
+        excerpt,
+        charOffset: 0,
+        totalChars: content.length,
+        nextCharOffset: excerpt.length < content.length ? excerpt.length : null,
+        provenance: {
+          blobSha: "a".repeat(40),
+          commitSha: "b".repeat(40),
+        },
+      }),
+    });
+    expect(fitted.ok).toBe(false);
+    const sourceRef = gitFileConsultationSourceRef("repo_x", "src/big.ts", "main");
+    const fingerprint = gitFileConsultationFingerprint("a".repeat(40));
+    noteConsultationBoundary(budget, { sourceRef, fingerprint, nextOffset: 0 });
+    budget.remainingChars = 0;
+    expect(
+      admitConsultationExtension(budget, {
+        chars: 2_000,
+        sourceRef,
+        offset: 0,
+        fingerprint,
+      }),
+    ).toMatchObject({ admitted: true });
+  });
+
+  it("refuses extension without a prior Git boundary", () => {
+    const budget = createSharedToolBudget({
+      maxProviderCalls: 8,
+      maxD4ToolCalls: 50,
+      maxGitToolCalls: 50,
+      wallClockMs: 600_000,
+      maxD4CharsReturned: 300_000,
+    });
+    budget.remainingChars = 0;
+    noteConsultationBoundary(budget, {
+      sourceRef: "decision:hdec_1",
+      fingerprint: "a".repeat(64),
+      nextOffset: 12,
+    });
+    expect(
+      admitConsultationExtension(budget, {
+        chars: 1_000,
+        sourceRef: gitFileConsultationSourceRef("repo", "p.ts", "main"),
+        offset: 12,
+        fingerprint: "b".repeat(40),
+      }),
+    ).toMatchObject({ admitted: false, reason: "SOURCE_NOT_ESTABLISHED" });
+  });
+});
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/tests/unit/git-consultation-recovery-context.test.ts b/projects/sfia-studio-next/web/tests/unit/git-consultation-recovery-context.test.ts
new file mode 100644
index 000000000..36f262b9b
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/git-consultation-recovery-context.test.ts
@@ -0,0 +1,112 @@
+import { describe, expect, it } from "vitest";
+import {
+  admitConsultationExtension,
+  evaluateConsultationExtensionAdmission,
+  noteConsultationBoundary,
+} from "@/domains/conversation/consultation-budget";
+import {
+  createSharedToolBudget,
+  OPERATIONAL_CONSULTATION_CAPACITY,
+} from "@/domains/conversation/cognitive-policy";
+import {
+  gitConsultationBudgetDenied,
+  gitFileConsultationFingerprint,
+  gitFileConsultationSourceRef,
+} from "@/domains/conversation/git-read-tools";
+
+describe("git consultation recovery context", () => {
+  const boundary = () => {
+    const budget = createSharedToolBudget({
+      maxProviderCalls: 8,
+      maxD4ToolCalls: OPERATIONAL_CONSULTATION_CAPACITY.maxD4ToolCalls,
+      maxGitToolCalls: 12,
+      wallClockMs: 600_000,
+      maxD4CharsReturned: OPERATIONAL_CONSULTATION_CAPACITY.maxD4CharsReturned,
+    });
+    const sourceRef = gitFileConsultationSourceRef("repo_1", "src/a.ts", "main");
+    const fingerprint = gitFileConsultationFingerprint("f".repeat(40));
+    noteConsultationBoundary(budget, { sourceRef, fingerprint, nextOffset: 8 });
+    budget.remainingChars = 0;
+    return { budget, sourceRef, fingerprint };
+  };
+
+  it("marks recovery admissible for an open main path with extension exposed", () => {
+    const { budget, sourceRef, fingerprint } = boundary();
+    const denied = gitConsultationBudgetDenied({
+      budget,
+      sourceRef,
+      fingerprint,
+      nextCharOffset: 8,
+      remainingGitCalls: 3,
+      turnAborted: false,
+      consultationExtensionExposed: true,
+    });
+    expect(denied.recoverable).toBe(true);
+    expect(denied.suggestedExtensionChars).not.toBeNull();
+    const admission = evaluateConsultationExtensionAdmission(
+      budget,
+      {
+        chars: Number(denied.suggestedExtensionChars),
+        sourceRef,
+        offset: 8,
+        fingerprint,
+      },
+      { aborted: false },
+    );
+    expect(admission.admissible).toBe(true);
+    expect(
+      admitConsultationExtension(budget, {
+        chars: Number(denied.suggestedExtensionChars),
+        sourceRef,
+        offset: 8,
+        fingerprint,
+      }).admitted,
+    ).toBe(true);
+  });
+
+  it("refuses recovery when turn authority is closed", () => {
+    const { budget, sourceRef, fingerprint } = boundary();
+    const denied = gitConsultationBudgetDenied({
+      budget,
+      sourceRef,
+      fingerprint,
+      nextCharOffset: 8,
+      remainingGitCalls: 3,
+      turnAborted: true,
+      consultationExtensionExposed: true,
+    });
+    expect(denied.recoverable).toBe(false);
+    expect(denied.suggestedExtensionChars).toBeNull();
+    expect(String(denied.recoveryAction)).toContain("TURN_AUTHORITY_CLOSED");
+  });
+
+  it("does not promise extension on a path where the tool is not exposed", () => {
+    const { budget, sourceRef, fingerprint } = boundary();
+    const denied = gitConsultationBudgetDenied({
+      budget,
+      sourceRef,
+      fingerprint,
+      nextCharOffset: 8,
+      remainingGitCalls: 3,
+      turnAborted: false,
+      consultationExtensionExposed: false,
+    });
+    expect(denied.recoverable).toBe(false);
+    expect(denied.suggestedExtensionChars).toBeNull();
+    expect(denied.extensionRefusalReason).toBe("EXTENSION_TOOL_NOT_EXPOSED");
+  });
+
+  it("distinguishes exhausted Git calls from a char budget denial", () => {
+    const { budget, sourceRef, fingerprint } = boundary();
+    const denied = gitConsultationBudgetDenied({
+      budget,
+      sourceRef,
+      fingerprint,
+      nextCharOffset: 8,
+      remainingGitCalls: 0,
+      consultationExtensionExposed: true,
+    });
+    expect(denied.recoverable).toBe(false);
+    expect(String(denied.recoveryAction)).toContain("GIT_TOOL_BUDGET_EXHAUSTED");
+  });
+});
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/tests/unit/git-text-page.test.ts b/projects/sfia-studio-next/web/tests/unit/git-text-page.test.ts
index 67ffd3b58..d3817db25 100644
--- a/projects/sfia-studio-next/web/tests/unit/git-text-page.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/git-text-page.test.ts
@@ -78,11 +78,85 @@ describe("git text page", () => {
     if (!fitted.ok) return;
     expect(JSON.stringify(fitted.payload).length).toBe(fitted.charsCharged);
     expect(fitted.charsCharged).toBeLessThanOrEqual(180);
+    expect(String(fitted.payload.excerpt).length).toBeGreaterThan(0);
     expect(String(fitted.payload.excerpt).length).toBeLessThan(500);
+    expect((fitted.payload as { charsReturned: number }).charsReturned).toBeGreaterThan(0);
+  });
+
+  it("returns a useful prefix for 4 000 quotes inside a 1 200 char envelope", () => {
+    const quoted = `"`.repeat(4_000);
+    const fitted = fitGitTextReturn({
+      remainingChars: 1_200,
+      excerpt: quoted,
+      compose: (excerpt) => ({
+        status: "AVAILABLE",
+        contentKind: "text",
+        excerpt,
+        charOffset: 0,
+        charsReturned: excerpt.length,
+        totalChars: quoted.length,
+        nextCharOffset: excerpt.length < quoted.length ? excerpt.length : null,
+        provenance: {
+          blobSha: "a".repeat(40),
+          commitSha: "b".repeat(40),
+          commitShaVerified: true,
+        },
+        coverage: excerpt.length >= quoted.length ? "COMPLETE" : "PARTIAL",
+      }),
+    });
+    expect(fitted.ok).toBe(true);
+    if (!fitted.ok) return;
+    const payload = fitted.payload as {
+      excerpt: string;
+      charsReturned: number;
+      nextCharOffset: number | null;
+      charsCharged: number;
+    };
+    expect(payload.charsReturned).toBeGreaterThan(0);
+    expect(payload.excerpt.length).toBe(payload.charsReturned);
+    expect(payload.nextCharOffset).toBeGreaterThan(0);
+    expect(payload.charsCharged).toBe(JSON.stringify(fitted.payload).length);
+    expect(payload.charsCharged).toBeLessThanOrEqual(1_200);
   });

   it("refuses an offset past the file and a budget that cannot return a page", () => {
     expect(pageGitTextRead({ content: "abc", charOffset: 4, remainingChars: 100 }).ok).toBe(false);
     expect(pageGitTextRead({ content: "abc", remainingChars: 0 }).ok).toBe(false);
   });
+
+  it("returns a full emoji prefix under a tight JSON budget without splitting the pair", () => {
+    const content = "😀x";
+    const compose = (excerpt: string) => ({
+      status: "AVAILABLE",
+      contentKind: "text",
+      excerpt,
+      charOffset: 0,
+      charsReturned: excerpt.length,
+      totalChars: content.length,
+      nextCharOffset: excerpt.length < content.length ? excerpt.length : null,
+      provenance: { blobSha: "a".repeat(40), commitSha: "b".repeat(40), commitShaVerified: true },
+      coverage: "PARTIAL",
+    });
+    const emojiProbe = fitGitTextReturn({
+      remainingChars: 10_000,
+      excerpt: "😀",
+      compose,
+    });
+    expect(emojiProbe.ok).toBe(true);
+    if (!emojiProbe.ok) return;
+    const tightBudget = emojiProbe.charsCharged;
+    const tight = fitGitTextReturn({
+      remainingChars: tightBudget,
+      excerpt: content,
+      compose,
+    });
+    expect(tight.ok).toBe(true);
+    if (!tight.ok) return;
+    expect((tight.payload as { excerpt: string }).excerpt).toBe("😀");
+    expect((tight.payload as { nextCharOffset: number }).nextCharOffset).toBe(2);
+    expect(tight.charsCharged).toBe(tightBudget);
+    const tail = pageGitTextRead({ content, charOffset: 2, remainingChars: 300_000 });
+    expect(tail.ok && tail.excerpt).toBe("x");
+    expect(tail.ok && tail.nextCharOffset).toBeNull();
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/knowledge-activity-subject-title.test.ts b/projects/sfia-studio-next/web/tests/unit/knowledge-activity-subject-title.test.ts
new file mode 100644
index 000000000..4064f787c
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/knowledge-activity-subject-title.test.ts
@@ -0,0 +1,45 @@
+import { describe, expect, it } from "vitest";
+import {
+  capitalisationActivityTitle,
+  knowledgeEffectActivityFacts,
+} from "@/domains/conversation/knowledge-effect-restitution";
+import { knowledgeEffectFromCapitalisation } from "@/domains/conversation/pilotage-effect-aggregate";
+import { ownerSubjectTitleForIntent } from "@/domains/knowledge/service";
+
+describe("knowledge activity subject title", () => {
+  it("reads owner-resolved subjectTitle from capitalisation rows", () => {
+    expect(
+      ownerSubjectTitleForIntent("intent_1", [
+        {
+          intentId: "intent_1",
+          kind: "acquis",
+          status: "AVAILABLE",
+          subjectTitle: "Objectif et périmètre d’Atlas",
+        },
+      ]),
+    ).toBe("Objectif et périmètre d’Atlas");
+    expect(
+      ownerSubjectTitleForIntent("intent_1", [
+        { intentId: "intent_1", kind: "acquis", status: "FAILED" },
+      ]),
+    ).toBeNull();
+  });
+
+  it("formats capitalisation LIVE titles", () => {
+    expect(capitalisationActivityTitle("Atlas")).toBe("Capitalisation — Atlas");
+    expect(capitalisationActivityTitle(null)).toBe("Capitalisation");
+  });
+
+  it("carries subjectTitle into activity facts", () => {
+    const facts = knowledgeEffectActivityFacts([
+      knowledgeEffectFromCapitalisation({
+        intentId: "intent_1",
+        status: "APPLIED",
+        proposalKind: "ACQUIS",
+        ownerRef: "acq_1",
+        subjectTitle: "Objectif et périmètre d’Atlas",
+      }),
+    ]);
+    expect(facts[0]?.subjectTitle).toBe("Objectif et périmètre d’Atlas");
+  });
+});
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/tests/unit/nora-consultation-surface.test.ts b/projects/sfia-studio-next/web/tests/unit/nora-consultation-surface.test.ts
new file mode 100644
index 000000000..030765e25
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/nora-consultation-surface.test.ts
@@ -0,0 +1,80 @@
+import { describe, expect, it } from "vitest";
+import {
+  consultationExtensionExposedForInvoker,
+  runWithActivityObservation,
+} from "@/domains/conversation/activity-purpose";
+import {
+  createSharedToolBudget,
+  OPERATIONAL_CONSULTATION_CAPACITY,
+} from "@/domains/conversation/cognitive-policy";
+import {
+  gitConsultationBudgetDenied,
+  gitFileConsultationFingerprint,
+  gitFileConsultationSourceRef,
+} from "@/domains/conversation/git-read-tools";
+import { noteConsultationBoundary } from "@/domains/conversation/consultation-budget";
+
+describe("consultation extension surface wiring", () => {
+  it("matches the exposed tool list, not the policy allowlist alone", () => {
+    const nominal = ["read_git_file", "request_consultation_extension"];
+    const finalizationOnly = ["read_git_file", "list_project_decisions"];
+    expect(
+      consultationExtensionExposedForInvoker({
+        exposedToolNames: nominal,
+        actor: "NORA",
+      }),
+    ).toBe(true);
+    expect(
+      consultationExtensionExposedForInvoker({
+        exposedToolNames: finalizationOnly,
+        actor: "NORA",
+      }),
+    ).toBe(false);
+  });
+
+  it("denies recoverable extension on finalizationOnly even when allowlist would permit it", async () => {
+    const budget = createSharedToolBudget({
+      maxProviderCalls: 8,
+      maxD4ToolCalls: OPERATIONAL_CONSULTATION_CAPACITY.maxD4ToolCalls,
+      maxGitToolCalls: 12,
+      wallClockMs: 600_000,
+      maxD4CharsReturned: OPERATIONAL_CONSULTATION_CAPACITY.maxD4CharsReturned,
+    });
+    const sourceRef = gitFileConsultationSourceRef("repo_1", "src/a.ts", "main");
+    const fingerprint = gitFileConsultationFingerprint("f".repeat(40));
+    noteConsultationBoundary(budget, { sourceRef, fingerprint, nextOffset: 4 });
+    budget.remainingChars = 0;
+    const exposed = consultationExtensionExposedForInvoker({
+      exposedToolNames: ["read_git_file"],
+      actor: "NORA",
+    });
+    const denied = gitConsultationBudgetDenied({
+      budget,
+      sourceRef,
+      fingerprint,
+      nextCharOffset: 4,
+      remainingGitCalls: 2,
+      consultationExtensionExposed: exposed,
+    });
+    expect(denied.recoverable).toBe(false);
+    expect(denied.extensionRefusalReason).toBe("EXTENSION_TOOL_NOT_EXPOSED");
+  });
+
+  it("keeps extension off the delegated actor surface", async () => {
+    await runWithActivityObservation(
+      {
+        conversationId: "conv_1",
+        turnCommandId: "tcmd_1",
+        ownerPilotId: "pilot_1",
+        actor: "SPECIALIST",
+      },
+      async () => {
+        const exposed = consultationExtensionExposedForInvoker({
+          exposedToolNames: ["read_git_file", "request_consultation_extension"],
+          actor: "SPECIALIST",
+        });
+        expect(exposed).toBe(false);
+      },
+    );
+  });
+});
\ No newline at end of file
```
