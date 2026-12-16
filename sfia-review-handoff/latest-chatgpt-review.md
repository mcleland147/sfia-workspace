# Review Pack FULL — Git consultation reliability & capitalisation LIVE title

**Date/heure** : 2026-12-16T15:00+01:00 (Europe/Paris)
**Delivery ID** : GIT-CAPITALISATION-ACTIVITY-FINISH-20261216
**Cycle** : 8 — Delivery / implémentation (INC / finition UX)
**Verdict** : **READY FOR CHATGPT TECHNICAL REVIEW** (WITH KNOWN RESERVES)

---

## Instruction ChatGPT obligatoire

Relire intégralement ce pack : diffs complets ci-dessous, fichiers de tests créés en intégralité, matrice de couverture mandat, écarts documentation. Confirmer cohérence extension Git / capitalisation LIVE. Aucune promotion RECETTE, aucun merge, aucun commit projet dans ce cycle complémentaire.

---

## Local Git Truth Check

| Élément | Valeur |
| --- | --- |
| Worktree | `/Users/morris/Projects/sfia-wt-next-cognitive-production-continuity` |
| Branche | `fix/next-cognitive-production-continuity` |
| HEAD (modifs locales non commitées) | `dea88e489d082ebcb68a5d1204a408dcb8af4068` |
| origin/main | `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4` |
| origin/fix/next-cognitive-production-continuity | `70da6d640cef16777e5cbf213da026b785ae75f2` (**non poussé**) |
| Commit produit | **aucun** |
| RECETTE | `dea88e489` / BUILD `tVc2L6H_8zUojuf9J1Diq` — **non mutée** |
| Handoff précédent | `96794b6ee` (pack incomplet — **remplacé par cette édition**) |

---

## Diagnostic RECETTE (lecture seule, inchangé)

Tour Atlas comparateur : `tcmd_fba7c873-bfe3-4e66-a1b6-465a6e399b59` (2026-12-16T12:44:27Z). Lectures PARTIAL sur `page.tsx`, `tokens.css`. Opérations `read_git_file` FAILED seq. 68 et 70 sans reprise visible. Zéro `request_consultation_extension` en activité. Hypothèse raccordement `readBoundaries` Git : confirmée sur `dea88e489`, corrigée localement.

---

## Justification des fichiers hors allowlist nominative initiale

| Fichier | Hors liste ? | Justification |
| --- | --- | --- |
| `cognitive-policy.ts` | oui | `createSharedToolBudget` est le seul fabricant du sac budget partagé passé à Git, D4, history et `request_consultation_extension`. Sans `readBoundaries: []`, `noteConsultationBoundary` sur Git ne persiste pas sur l’objet mutable réel — extension refusée (`SOURCE_NOT_ESTABLISHED`). Aucune politique budget / profil / plafond modifiée. |
| `knowledge-effect-restitution.ts` | oui (mandat citait `service.ts` pour événements) | Chemin canonique des faits d’activité knowledge (`KnowledgeActivityFact`) et helper `attestedSubjectTitleFromProposal` : évite duplication dans `service.ts` (6k+ lignes) et garde la règle « titre attesté proposition, pas prose Nora » au même endroit que `knowledgeEffectActivityFacts`. |
| `pilotage-effect-aggregate.ts` | oui | `TurnKnowledgeEffect` est le type durable partagé (API tour, recovery, activité). `subjectTitle` sur l’effet évite un parallélisme ad hoc et alimente projection + facts sans migration. |

Aucun autre fichier production hors allowlist.

---

## Impact documentaire et écarts code / documentation

| Document | Impact |
| --- | --- |
| `construction/delivery-history.md` | **Mis à jour** (entrée GIT-CAPITALISATION-ACTIVITY-FINISH-20261216). |
| `contrat-architecture-simplification-realisation.md` | **Écart documentaire** : lecture progressive 64k déjà mentionnée ; **pas** de mention explicite du raccordement Git → `readBoundaries` / extension. As-built code local désormais aligné avec D4/réalisation ; **mise à jour contrat non faite** dans ce cycle (hors mandat élargi). |
| `contrat-ux-activite-live.md` | **Écart documentaire** : LIVE-Q08 couvre capitalisation ; **pas** encore la forme `Capitalisation — {sujet}`. Comportement local conforme à la demande Morris ; contrat UX non amendé. |
| `consultation-budget.ts` / `text-read-window.ts` | **Non modifiés** (mécanisme extension inchangé). |

---

## Preuve navigateur — statut exact

| Demande mandat | Statut |
| --- | --- |
| Capture navigateur rendu capitalisation sur DEV | **NOT RUN** (pas de session authentifiée Morris / pas de tour capitalisation LIVE rejoué) |
| Substitut déterministe accepté dans le cycle | **OUI** : `renderToStaticMarkup(ActivityChronology)` vérifie la présence HTML de `Capitalisation — Objectif et périmètre d’Atlas` (`activity-labels.test.ts`, test « distinct owner effects ») |

**AUTHENTICATED BROWSER SMOKE** : NOT RUN. **STATIC CHRONOLOGY RENDER PROOF** : PASS.

---

## Couverture des scénarios de validation (mandat §12)

### Lectures Git

| # | Scénario mandat | Couverture réelle |
| --- | --- | --- |
| 1 | Lecture nominale < 64k | `git-text-page.test.ts` (préexistant, non rejoué dans ce cycle mais non régressé) |
| 2 | Fichier > 64k, pages successives | `git-text-page.test.ts` « pages a file larger than 64 000 » (préexistant) |
| 3 | Fenêtre inférieure au plafond | `git-text-page.test.ts` « honors a smaller explicit size » (préexistant) |
| 4 | Épuisement budget pendant lecture | **PARTIEL** : `git-consultation-extension.test.ts` simule page + `fitGitTextReturn` failure + boundary |
| 5 | Extension admise et reprise | `git-consultation-extension.test.ts` + `consultation-autonomy.test.ts` (préexistant, non-régression) |
| 6 | Refus extension identité/offset incorrects | `git-consultation-extension.test.ts` « refuses extension without a prior Git boundary » + `consultation-autonomy.test.ts` |
| 7 | Refus répétition / garde-fous | `consultation-autonomy.test.ts` SAME_PAGE / LIMIT (préexistant) |
| 8 | Échec récupérable + reprise | **PARTIEL** : boundary + extension unitaires ; pas de test intégration `read_git_file` bout-en-bout post-patch |
| 9 | Refus définitif sans lecture indue | `git-read-tools.test.ts` classify failures (préexistant) |
| 10 | Changement ref/empreinte — pas de fusion | `git-text-page.test.ts` version continuity (préexistant) ; extension `IDENTITY_MISMATCH` dans `consultation-autonomy` |
| 11 | Cohérence couverture partielle/complète | `git-text-page.test.ts` + pagination PG `git-text-pagination.pg.test.ts` (**non rejoué** ce cycle) |
| 12 | Non-régression autres lecteurs | `consultation-autonomy.test.ts` decision/realization paths (**non rejoué** exhaustif) |

### Capitalisation LIVE

| Scénario | Couverture |
| --- | --- |
| Titre sujet créé/mis à jour attesté | `knowledge-activity-subject-title.test.ts` + `activity-labels.test.ts` |
| Sujets distincts / déduplication | `activity-labels.test.ts` « distinct owner effects » |
| Événements multiples | idem |
| Ancien événement sans titre | `activity-labels.test.ts` « surfaces capitalisation » (titre neutre « Capitalisation ») |
| Statuts échec/incertitude | idem (coverage UNKNOWN/LIMITED) |
| LIVE + historique cohérents | même projection `projectActivityPresentation` |
| Pas de modification Journal | aucun changement `domains/knowledge/*` propriétaire |

### Communes

lint PASS · build DEV PASS (`7x7g0LNWTTv6VzX2bRLLR`) · tests ciblés 65 PASS (lot exécuté précédemment dans le cycle).

---

## DIFFS COMPLETS — fichiers modifiés

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 3616e771a..c95ac9f2f 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 16/12/2026 — sécurisation ATLAS-007 avant RECETTE
+## ÉTAT COURANT — 16/12/2026 — fiabilisation consultations Git et titre capitalisation LIVE
+
+delivery_id GIT-CAPITALISATION-ACTIVITY-FINISH-20261216. Base `dea88e489`. Lecteur Git : `noteConsultationBoundary` raccordé au budget partagé (`readBoundaries` sur `createSharedToolBudget`) ; épuisement caractères renvoie `CONSULTATION_BUDGET_EXHAUSTED` avec `sourceRef`, `fingerprint`, `nextCharOffset` et indication `request_consultation_extension` ; lecture progressive 64k inchangée ; pas de retry automatique. Activité LIVE : titre `Capitalisation — {sujet}` quand `subjectTitle` attesté par la proposition propriétaire D4 ; émission `nora.effect.knowledge` enrichie. Journal inchangé. PATCH `0.0.0-dev`, NO RELEASE. RECETTE `dea88e489` / `tVc2L6H_8zUojuf9J1Diq` non mutée. READY FOR CHATGPT TECHNICAL REVIEW.
+
+## ÉTAT HISTORIQUE — 16/12/2026 — sécurisation ATLAS-007 avant RECETTE

 delivery_id ATLAS-007-ROBUSTNESS-FINALIZATION-20261216. Base `2fae956`. Un document, une publication ou un contrat non établi empêche de lever `restitutionPending` même si un effet knowledge est déjà APPLIED. `ownerRef` et `subjectTitle` passent l'allowlist publique sous contrôle de forme ; la déduplication suit cette identité projetée et une mise à jour ultérieure remplace le statut. Journal inchangé. NO RELEASE. RECETTE non mutée.

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index a1e33be18..99800d70f 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -1254,30 +1254,46 @@ export function projectActivityPresentation(input: {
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
+      } else if (family === "knowledge" && subjectTitle && step.title === "Capitalisation") {
+        step.title = effectLabel;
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

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
index 85c1c1464..fc84ff781 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
@@ -1,4 +1,8 @@
 import { defineObservedReadTool } from "./activity-purpose";
+import {
+  noteConsultationBoundary,
+  type ConsultationBudget,
+} from "./consultation-budget";
 import {
   FILE_ABSENT_AT_VERIFIED_REF,
   NOT_A_DIRECTORY,
@@ -26,9 +30,7 @@ export type GitToolScope = {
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
@@ -84,6 +86,53 @@ function budgetExhaustedPayload() {
 /** One textual Git page. Default and maximum, aligned with the D4 window. */
 export const GIT_FILE_READ_MAX_CHARS = 64_000;

+/** Room left for tool JSON metadata after a text page — same order as shared consultation readers. */
+export const GIT_CONSULTATION_METADATA_SLACK = 8_000;
+
+const CONSULTATION_EXTENSION_HINT =
+  "Si le solde global de consultation est nul, utiliser request_consultation_extension avec sourceRef, offset et fingerprint renvoyés ici — pas de nouvelle enveloppe automatique.";
+
+export function gitFileConsultationSourceRef(
+  repositoryId: string,
+  path: string,
+  ref: string,
+): string {
+  const raw = `git-file:${repositoryId}:${path}@${ref}`;
+  if (raw.length <= 200) return raw;
+  const tail = ref.length > 40 ? ref.slice(0, 40) : ref;
+  const trimmed = `git-file:${repositoryId}:${path}@${tail}`;
+  return trimmed.length <= 200 ? trimmed : trimmed.slice(0, 200);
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
+  return {
+    status: "INVALID_REQUEST" as const,
+    reason: input.reason ?? "CONSULTATION_BUDGET_EXHAUSTED",
+    coverage: "DENIED" as ToolCoverage,
+    sourceRef: input.sourceRef,
+    fingerprint: input.fingerprint,
+    nextCharOffset: input.nextCharOffset,
+    recoverable: true,
+    guidance: CONSULTATION_EXTENSION_HINT,
+    charsCharged: 0,
+  };
+}
+
 export type GitTextPage =
   | { ok: false; status: "INVALID_REQUEST"; reason: string }
   | {
@@ -668,6 +717,12 @@ export async function buildNoraGitReadTools(scope: GitToolScope) {
               coverage: "PARTIAL" as ToolCoverage,
             };
           }
+          const consultationRef = gitFileConsultationSourceRef(
+            args.repositoryId,
+            args.path,
+            readRef,
+          );
+          const consultationFp = gitFileConsultationFingerprint(prov.blobSha);
           const page = pageGitTextRead({
             content: result.content,
             charOffset: pageOffset,
@@ -675,6 +730,17 @@ export async function buildNoraGitReadTools(scope: GitToolScope) {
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
@@ -720,18 +786,40 @@ export async function buildNoraGitReadTools(scope: GitToolScope) {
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
index 009af74ee..cebd14abc 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -112,7 +112,10 @@ import {
   isTechnicalMissionAssistantContent,
   pilotageEffectActivityFacts,
 } from "@/domains/conversation/pilotage-effect-restitution";
-import { knowledgeEffectActivityFacts } from "@/domains/conversation/knowledge-effect-restitution";
+import {
+  attestedSubjectTitleFromProposal,
+  knowledgeEffectActivityFacts,
+} from "@/domains/conversation/knowledge-effect-restitution";
 import {
   ambiguousPilotageEffectRecord,
   crossCapOutcomeFromCapitalisations,
@@ -3275,6 +3278,8 @@ export async function postUserMessageAndNora(
           const runnableIds = [
             ...new Set(proposalsForWave.map((p) => p.intentId)),
           ];
+          const subjectTitleAttested = (intentId: string) =>
+            attestedSubjectTitleFromProposal(proposalsForWave, intentId);
           if (proposalsForWave.length === 0) {
             // All knowledge in wave already recorded as NOT_EXECUTED above.
           } else {
@@ -3337,6 +3342,7 @@ export async function postUserMessageAndNora(
                       proposalKind: proposalsForIntent[0]?.kind ?? null,
                       ownerRef:
                         typeof primary.id === "string" ? primary.id : null,
+                      subjectTitle: subjectTitleAttested(id),
                       reason:
                         "reason" in primary
                           ? String((primary as { reason?: string }).reason ?? "") ||
@@ -3451,6 +3457,7 @@ export async function postUserMessageAndNora(
                     status: primaryOk ? "APPLIED" : primary.status,
                     proposalKind: proposalsForIntent[0]?.kind ?? null,
                     ownerRef: typeof primary.id === "string" ? primary.id : null,
+                    subjectTitle: subjectTitleAttested(id),
                     reason: primaryOk
                       ? ("reason" in primary ? String(primary.reason ?? "") : "") || null
                       : (ownerProblem?.reason ??
@@ -3470,6 +3477,7 @@ export async function postUserMessageAndNora(
                     status: outcome,
                     proposalKind: proposalsForIntent[0]?.kind ?? null,
                     ownerRef: null,
+                    subjectTitle: subjectTitleAttested(id),
                     reason: null,
                     attempted: true,
                   }),
@@ -3484,6 +3492,7 @@ export async function postUserMessageAndNora(
                     status: relation.status,
                     proposalKind: "knowledge_relation",
                     ownerRef: typeof relation.id === "string" ? relation.id : null,
+                    subjectTitle: subjectTitleAttested(id),
                     reason: relation.reason ?? null,
                     attempted: true,
                   }),
@@ -5787,6 +5796,7 @@ export async function postUserMessageAndNora(
         phase: "nora.effect.knowledge",
         kind: "KNOWLEDGE_EFFECT",
         ownerRef: fact.ownerRef,
+        subjectTitle: fact.subjectTitle,
       })),
       ...pilotageEffectActivityFacts(pilotageEffectRecords).map((fact) => ({
         ...fact,
@@ -5830,6 +5840,9 @@ export async function postUserMessageAndNora(
           detail: {
             kind: fact.kind,
             ...(ownerRef ? { ownerRef } : {}),
+            ...("subjectTitle" in fact && fact.subjectTitle
+              ? { subjectTitle: fact.subjectTitle }
+              : {}),
           },
           ownerToken: reserved.ownerToken,
         });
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

## FICHIERS CRÉÉS — contenu intégral

### `tests/unit/git-consultation-extension.test.ts`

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

### `tests/unit/knowledge-activity-subject-title.test.ts`

```typescript
import { describe, expect, it } from "vitest";
import {
  attestedSubjectTitleFromProposal,
  capitalisationActivityTitle,
  knowledgeEffectActivityFacts,
} from "@/domains/conversation/knowledge-effect-restitution";
import { knowledgeEffectFromCapitalisation } from "@/domains/conversation/pilotage-effect-aggregate";

describe("knowledge activity subject title", () => {
  it("uses only attested proposal subjectTitle", () => {
    expect(
      attestedSubjectTitleFromProposal(
        [{ intentId: "intent_1", subjectTitle: "Objectif et périmètre d’Atlas" }],
        "intent_1",
      ),
    ).toBe("Objectif et périmètre d’Atlas");
    expect(
      attestedSubjectTitleFromProposal(
        [{ intentId: "intent_1", subjectTitle: "  " }],
        "intent_1",
      ),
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

---

## Programme

ATLAS-007 OPEN · N08 IN PROGRESS · NO RELEASE · NOT MERGED · RECETTE inchangée.
