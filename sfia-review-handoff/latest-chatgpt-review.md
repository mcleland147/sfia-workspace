# Review Pack FULL — finalisation du lot A

Date : 2026-12-03 16:06 CET (Europe/Paris).
Cycle : 8 — Delivery / implémentation. Profil : CRITICAL.
Objectif : finaliser le lot A de conduite, de progression et de terminaison. Ne pas ouvrir les lots B et C.

## Arbitrages Morris

1. Finaliser le lot A avant le lot B.
2. Régulariser uniquement `mandate-applicability.ts` et `technical-contract-server-ready.ts`. Le dépassement de périmètre du premier delivery n'est pas effacé.
3. Maintenir le découpage A → B → C.
4. Exiger une nouvelle double publication vérifiée.

## Git

Repository : mcleland147/sfia-workspace.
Branche : fix/next-cognitive-investigation-efficiency.
Base main : d0544f44d8d9676dbe04682948f6daf90ec3a6a7.
HEAD initial : 9cf674d19084f9dbe01406fc25425bfbaefdb8ca.
Construction : 30495bf0436cef9aa3174d8b7af4bb3f1857187e.
HEAD publié : 1f110132f7cf80c402401764c50ac2b413baef2d.
Arbre web de la construction et du commit documentaire : bcaa2692b575cc762f24af321f9897680ee761f9. Identiques.
Build DEV : 0dKMLHXJ1teiSK_XbWhhN.
Publication distante vérifiée : origin/fix/next-cognitive-investigation-efficiency = 1f110132.
Handoff précédent inchangé à cette étape : cd8cc637c55493001af45f9ad135301c01e449ef.

Liens :
- branche : https://github.com/mcleland147/sfia-workspace/tree/fix/next-cognitive-investigation-efficiency
- commit : https://github.com/mcleland147/sfia-workspace/commit/1f110132f7cf80c402401764c50ac2b413baef2d
- comparaison avec 9cf674d1 : https://github.com/mcleland147/sfia-workspace/compare/9cf674d19084f9dbe01406fc25425bfbaefdb8ca...1f110132f7cf80c402401764c50ac2b413baef2d
- comparaison avec main : https://github.com/mcleland147/sfia-workspace/compare/d0544f44d8d9676dbe04682948f6daf90ec3a6a7...1f110132f7cf80c402401764c50ac2b413baef2d

## Runtime DEV

URL : http://127.0.0.1:3100. PID : 32924. Répertoire : worktree de construction, web/.
Build servi : 0dKMLHXJ1teiSK_XbWhhN. Login : 200.
Version : 0.0.0-dev. NO RELEASE. Schéma 031. Aucune migration.
Base : sfia_next_dev, port 5433. Tests : sfia_next_e2e.
RECETTE préservée : PID 96312, port 3200, build AuNZFsWq4nk3_01OOf6mV, source 50c4bce3, login 200.

## Écarts

1. Continuation. `continueAfterTechnicalBoundary` reçoit la qualification précédente. CONTINUE avec un travail accessible continue. AWAIT_PILOT et SUSPEND ne continuent pas. Une question OPEN ou BLOCKED seule ne suffit pas. Une qualification d'un autre objectif n'est pas réutilisée.
2. Première frontière. Sans qualification exploitable, mais avec un objectif et des acquis, une seule réévaluation est demandée à Nora. La suivante, si elle n'apporte toujours pas de qualification, suspend. Aucune question synthétique.
3. Terminaison. COMPLETE + INSUFFICIENT, un déterminant encore ouvert, ou un périmètre exhaustif incomplet restent OPEN. Les questions secondaires n'empêchent pas un résultat suffisant. SUSPEND n'est plus une attente du Pilote. Une restitution suffisante n'est plus remplacée par la seule annonce de limite technique.
4. Progression. Les sources DENIED, la réécriture du travail restant et une nouvelle question OPEN ne réinitialisent plus la stagnation. Une question résolue, une contradiction et une source consultée restent une progression. Une reformulation contenue dans le même état est neutralisée. Ce n'est pas une équivalence sémantique générale. Un flux de sources PARTIAL distinctes peut encore ressembler à une progression : dépendance du lot B, déduplication documentaire.
5. Gates. Les deux consommateurs appellent `investigationAdmitsContractPreparation` et `openCognitiveWorkAdmitsPreparation`, et conservent `evaluateGlobalResourceEnvelope`. BUDGET_EXHAUSTED n'est plus réécrit en UNKNOWN. UNKNOWN + contrat prêt n'est pas une autorisation d'exécution : l'enveloppe, la filiation, l'empreinte et l'autorité humaine restent exigées. Un travail OPEN encore en continuation est refusé.

## Preuves

Tests ciblés : cognitive-conduct-boundaries 46, terminal 9, investigation-state 8. Suites cognitives unitaires liées : 103. PostgreSQL isolé : 17, dont l'autorité de contrat et la continuité après échec.
Les quatre échecs unitaires sont identiques sur main d0544f44, 9cf674d1 et 30495bf0 : source « vise ≤220 » absente, `statusForOwnedProject` absent, deux frontières WEB qui reçoivent AVAILABLE au lieu de DENIED. Réserve historique.
`tsc --noEmit` : 18 erreurs, identiques sur les trois SHA, toutes dans des tests hors de ce lot. Le build Next a type-checké l'application et a réussi.
Aucun appel OpenAI, WEB LIVE ou Cursor REAL. Transports déterministes et fonctions réellement appelées par les chemins actifs.

## Matrice

CT-01, CT-02, F01–F04, A01–A05 : `cognitive-conduct-boundaries.test.ts`, fonctions `categorizeProviderError`, `composeTechnicalBoundaryReply`, `continueAfterTechnicalBoundary`. Preuve de fonction et de classification, pas un appel fournisseur.
CT-02, CT-08, F05–F08, A06–A08 : même fichier, qualification précédente CONTINUE, AWAIT_PILOT, SUSPEND, objectif étranger.
CT-08, F09–F14, A12, A23–A25, A27 : `resolveCognitiveWorkTerminalStatus` et `composeInvestigationPartialRestitution`.
CT-06, F16–F18, A18–A21, A33 : `cognitiveProgressFingerprint`.
CT-03, F19–F21 : `investigationAdmitsContractPreparation`, `openCognitiveWorkAdmitsPreparation`, et lecture des deux consommateurs. Les tests PostgreSQL d'autorité exercent `qualifyTechnicalContractReadyServerSide` sur le chemin réel, pour des travaux COMPLETE. Le refus OPEN+CONTINUE est prouvé sur la fonction appelée par les deux consommateurs, pas par une nouvelle fixture PostgreSQL.
CT-04, A13–A17 : fusion du travail restant, inchangée et rejouée.
F15, F22, F23 : couverts indirectement par `ml5-cognitive-failure-continuity.pg.test.ts` (reprise du même travail, ressources et acquis conservés) et `ml5-contract-authority-requalification.pg.test.ts` (filiation, révision, mandat, absence d'effet sans autorisation). Ce n'est pas une preuve de toute la chaîne d'un double effet applicatif.
F24, A33 : le marqueur historique est neutralisé à la lecture, sans migration.
A22, A26, A29–A32 : pas de nouveau test nommé ainsi. A22 et A26 restent couverts seulement si une suite antérieure les nomme ; ils ne sont pas revendiqués ici comme démontrés par un oracle nouveau. A29–A32 ne sont pas démontrés par ce cycle au-delà des suites cognitives rejouées.

## Limite transmise au lot B

Une succession de sources PARTIAL distinctes peut encore faire évoluer l'empreinte de progression. La déduplication et la stratégie de consultation appartiennent au lot B. Critère de sortie : une répétition de la même stratégie partielle ne doit plus compter comme une progression utile.

## Verdict du pack

READY WITH RESERVES. Lot A : FINALIZATION DELIVERED — REVIEW PENDING.
Ce n'est pas une acceptation Morris, ni un GO pour le lot B, ni READY FOR REAL, ni READY FOR MERGE, ni une réception RECETTE.

## Couverture du pack

created content covered : YES, aucun fichier permanent créé.
modified code content covered : YES, diff utile ci-dessous.
modified test content covered : YES, diff utile ci-dessous.
modified documentation content covered : YES, diff utile ci-dessous.
previous missing documentary content regularized : YES, annexe héritée de 9cf674d1.
useful diff covered : YES.
synthesis only : NO.

## Diff utile de cette finalisation, depuis 9cf674d1

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md b/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md
index 8e97e4e9..1ecb0845 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md
@@ -2,7 +2,7 @@

 ## Checkpoint courant — 03/12/2026 : correction d'efficience, trois lots validés

-Lot A est construit (commit de code `f10b5b41`) : la conduite ne fabrique plus de continuation technique. Le lot C FinOps n'est pas commencé. Diagnostic accepté avec réserves, [handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md). Durées rapportées : N02-06 92 s, N02-07 438 s, MaintiPlan T08 13 min 34 s ; dossier interne v1 68 s. Continuation synthétique démontrée, recherches Terra répétées, charge cumulée distincte d'une fenêtre, usages Terra orphelins et frais hébergés non valorisés. Les 34 requêtes/922798 tokens/0,23 USD couvrent le travail repris, pas la seule relance ; nombre exact de recherches et latence Nora incomplets. Neuf usages non rattachés sur les deux tours, 0,186 USD estimé ; coût complet et rapprochement Analytics 0,84 USD journée restent incomplets. Aucune erreur de facturation fournisseur établie.
+Lot A est finalisé pour revue (construction `30495bf0`, build DEV `0dKMLHXJ1teiSK_XbWhhN`) : la continuation réutilise la qualification applicable, et un objectif insuffisant n'est plus déclaré achevé. Ce n'est pas une acceptation Morris. Le lot C FinOps n'est pas commencé. La première construction reste `f10b5b41`. Diagnostic accepté avec réserves, [handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md). Durées rapportées : N02-06 92 s, N02-07 438 s, MaintiPlan T08 13 min 34 s ; dossier interne v1 68 s. Continuation synthétique démontrée, recherches Terra répétées, charge cumulée distincte d'une fenêtre, usages Terra orphelins et frais hébergés non valorisés. Les 34 requêtes/922798 tokens/0,23 USD couvrent le travail repris, pas la seule relance ; nombre exact de recherches et latence Nora incomplets. Neuf usages non rattachés sur les deux tours, 0,186 USD estimé ; coût complet et rapprochement Analytics 0,84 USD journée restent incomplets. Aucune erreur de facturation fournisseur établie.

 Morris valide le [contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) et son séquencement. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Les anciens travaux allocation/WEB/FinOps conservent leurs décisions et réserves ; le nouveau découpage ne remplace pas les macro-jalons ML5. Lot A à préparer après GO Morris ; B/C planifiés ; N03 ON HOLD, R5 IN PROGRESS, ML5 OPEN, R6 NOT STARTED. Pas de modification runtime.

diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md b/projects/sfia-studio-next/construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md
index 4b645c54..74340c25 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md
@@ -2,7 +2,7 @@

 ## Checkpoint courant — 03/12/2026 : pause de qualification après N02

-Lot A (conduite, progression, terminaison) est construit sur `fix/next-cognitive-investigation-efficiency` au commit de code `f10b5b41` et servi en DEV pour revue. Ce n'est pas une acceptation Morris, ni le début des lots B ou C, ni une qualification intégrée. N01 et N02 reçus avec réserves ; diagnostic d'efficience accepté avec réserves. Le [contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) et la [décision Morris](../../governance/decisions/2026-12-03-efficience-investigations-cognitives.md) fixent la correction avant N03. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Le cadrage métier Intervenio reste actif. Réserves historiques L1/L2, C4-R01/R04, REAL et conditions propres de réception inchangées. Les tableaux du 02/12 ci-dessous sont historiques pour le checkpoint de campagne ; aucun nouveau delivery, aucune clôture ML5 ou réalisation externe autorisée.
+Lot A (conduite, progression, terminaison) est finalisé pour revue sur `fix/next-cognitive-investigation-efficiency`, construction `30495bf0`, à partir du candidat `9cf674d1`. Ce n'est pas une acceptation Morris, ni le début des lots B ou C, ni une qualification intégrée. La première construction `f10b5b41` reste dans l'historique. Les deux fichiers d'exécution modifiés dès cette première construction sont désormais explicitement autorisés ; le dépassement de périmètre constaté alors n'est pas effacé. N01 et N02 reçus avec réserves ; diagnostic d'efficience accepté avec réserves. Le [contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) et la [décision Morris](../../governance/decisions/2026-12-03-efficience-investigations-cognitives.md) fixent la correction avant N03. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Le cadrage métier Intervenio reste actif. Réserves historiques L1/L2, C4-R01/R04, REAL et conditions propres de réception inchangées. Les tableaux du 02/12 ci-dessous sont historiques pour le checkpoint de campagne ; aucun nouveau delivery, aucune clôture ML5 ou réalisation externe autorisée.

 | Champ | Valeur |
 |---|---|
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 555c270e..45e6d8c2 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,20 @@
+## delivery_id: DELIV-2026-12-03-STUDIO-NEXT-COGNITIVE-CONDUCT-FINALIZATION
+
+- **date_local**: 2026-12-03 (Europe/Paris)
+- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. RECETTE non modifiée.
+- **branch**: `fix/next-cognitive-investigation-efficiency`
+- **base_main**: `d0544f44d8d9676dbe04682948f6daf90ec3a6a7`
+- **head_initial**: `9cf674d19084f9dbe01406fc25425bfbaefdb8ca`
+- **construction_sha**: `30495bf0436cef9aa3174d8b7af4bb3f1857187e`
+- **web_tree**: `bcaa2692b575cc762f24af321f9897680ee761f9`
+- **build_id**: `0dKMLHXJ1teiSK_XbWhhN`
+- **schema_revision**: inchangé, `031`. Aucune migration.
+- **scope**: finalisation du lot A. Une frontière technique réutilise la dernière qualification applicable. Sans qualification exploitable, une seule réévaluation est possible si l'objectif et les acquis le justifient. Une question ouverte ou bloquée ne déclenche plus une continuation autonome. Un objectif insuffisant, un déterminant encore ouvert ou un audit exhaustif incomplet ne sont plus déclarés achevés. Une suspension n'est plus présentée comme une attente du Pilote. La progression utile ignore les refus répétés et la réécriture du travail restant. Les deux consommateurs d'exécution autorisés refusent un budget encore marqué épuisé et un travail OPEN encore en continuation. Le dépassement de périmètre du premier delivery n'est pas effacé ; Morris l'a régularisé pour ces deux fichiers seulement.
+- **preuves**: tests de conduite F01–F21, suites cognitives unitaires et PostgreSQL sur `sfia_next_e2e`, build de production DEV. Quatre échecs unitaires et 18 erreurs `tsc --noEmit` identiques sur main `d0544f44`, le candidat `9cf674d1` et ce candidat. Aucun appel OpenAI, WEB LIVE ou Cursor REAL.
+- **reserves**: la reformulation sémantique générale et la déduplication des sources PARTIAL restent au lot B. Les objectifs 120 s / 360 s ne sont pas démontrés. Les réserves N01 et N02 restent ouvertes. N03 reste ON HOLD. NO RELEASE. NOT ADOPTED. Lot A : FINALIZATION DELIVERED — REVIEW PENDING.
+- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
+- **note_sha**: le SHA de ce commit documentaire n'est pas inscrit ici. L'arbre web ci-dessus est celui du commit de construction. Ce commit ne modifie pas `projects/sfia-studio-next/web`.
+
 ## delivery_id: DELIV-2026-12-03-STUDIO-NEXT-COGNITIVE-CONDUCT-EFFICIENCY

 - **date_local**: 2026-12-03 (Europe/Paris)
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index d1d1abf2..42eba3db 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,16 +1,17 @@
 # SFIA Studio Next — Living Roadmap

-## ÉTAT COURANT — 3 DÉCEMBRE 2026 : lot A construit, revue en attente
+## ÉTAT COURANT — 3 DÉCEMBRE 2026 : finalisation du lot A livrée, revue en attente

-**Nature :** delivery du lot A uniquement. Le code est publié pour revue. Morris n'a pas accepté le lot. Les lots B et C ne sont pas commencés. Qualification intégrée DEV après C. Pas de LIVE, pas de RECETTE, pas de release.
+**Nature :** finalisation du lot A déjà construit. Morris n'a pas accepté le lot et n'a pas ouvert le lot B. Les quatre arbitrages du 3 décembre sont appliqués : finir A avant B, régulariser les deux fichiers d'exécution désignés sans effacer le dépassement antérieur, maintenir A → B → C, publier à nouveau le candidat DEV et le handoff. Qualification intégrée DEV après C. Pas de LIVE, pas de RECETTE, pas de release.

 | Contrôle | État courant |
 |---|---|
 | Branche | `fix/next-cognitive-investigation-efficiency` depuis main d0544f44 |
-| Construction | `f10b5b412711d1ab917510fce33814639d0e78ac` |
-| Arbre web | `d1a1687dc9e9421cc11748f01f7f46ba9a923dca` |
-| Build DEV | `PSb0F0xKqGWPIMg3zh9zc` |
-| Lot A | Implémenté, preuves déterministes, en attente de revue |
+| HEAD initial de la finalisation | `9cf674d19084f9dbe01406fc25425bfbaefdb8ca` |
+| Construction | `30495bf0436cef9aa3174d8b7af4bb3f1857187e` |
+| Arbre web | `bcaa2692b575cc762f24af321f9897680ee761f9` |
+| Build DEV | `0dKMLHXJ1teiSK_XbWhhN` |
+| Lot A | FINALIZATION DELIVERED — REVIEW PENDING |
 | Lot B / Lot C | Non commencés |
 | N01 / N02 | Réserves maintenues |
 | N03 | ON HOLD |
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor-terminal.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor-terminal.ts
index b802ece1..ea43beb1 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor-terminal.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor-terminal.ts
@@ -65,74 +65,67 @@ export function resolveCognitiveWorkTerminalStatus(input: {
   const { suspended, production, qualification } = input;
   const disposition = qualification?.workDisposition;
   const dispositionComplete = disposition === "COMPLETE";
-  // CONTINUE = Nora still expects further segments; if the conductor exits without
-  // suspension while disposition remains CONTINUE, keep the work OPEN (resumable).
-  const dispositionAwait =
-    disposition === "AWAIT_PILOT" ||
-    disposition === "SUSPEND" ||
-    disposition === "CONTINUE";
   const statusNeedsClarification = qualification?.status === "NEEDS_CLARIFICATION";
+  const investigation = input.investigation;
+  const sufficiencyInsufficient =
+    investigation?.sufficiency === "INSUFFICIENT" ||
+    qualification?.investigationSufficiency === "INSUFFICIENT";

-  const openDeterminantStructured =
-    !dispositionComplete &&
-    (qualification?.determiningQuestions ?? []).some(
+  const determinantStillOpen = (
+    questions: Array<{ id?: string; importance?: string; status?: string }> | undefined,
+  ) =>
+    (questions ?? []).some(
       (q) =>
         q.importance === "DETERMINANT" &&
-        q.status === "OPEN" &&
+        (q.status === "OPEN" || q.status === "BLOCKED") &&
         !isSyntheticTechnicalQuestion(q.id),
     );
-  const investigation = input.investigation;
-  const realOpenDeterminant = (investigation?.questions ?? []).some(
-    (q) =>
-      q.importance === "DETERMINANT" &&
-      (q.status === "OPEN" || q.status === "BLOCKED") &&
-      !isSyntheticTechnicalQuestion(q.id),
-  );
+  const realOpenDeterminant =
+    determinantStillOpen(investigation?.questions) ||
+    determinantStillOpen(qualification?.determiningQuestions);
+
   const exhaustiveUnresolved =
     investigation?.investigationMode === "EXHAUSTIVE" &&
-    investigation.sufficiency !== "SUFFICIENT" &&
     investigation.inventoryTotal != null &&
     (investigation.inventoryExamined ?? 0) + (investigation.inventoryDenied ?? 0) <
       investigation.inventoryTotal;

-  // clarifications[] are open questions only when Nora re-evaluated them; stale non-empty
-  // lists must not block COMPLETE when workDisposition already says the objective is done.
-  const openClarifications =
-    !dispositionComplete &&
-    (qualification?.clarifications?.length ?? 0) > 0 &&
-    (statusNeedsClarification || dispositionAwait);
+  // A COMPLETE disposition does not finish an unestablished objective,
+  // a still-open determinant, or an exhaustive perimeter that is not covered.
+  const contradictoryComplete =
+    dispositionComplete &&
+    (sufficiencyInsufficient || realOpenDeterminant || exhaustiveUnresolved);

   // IN_PROGRESS = production réellement engagée — ne pas clôturer.
-  // IDLE (défaut emptyProduction kind NONE/REPLY) n'est pas une production applicable
-  // en attente : un segment reply-only sans continuation doit pouvoir COMPLETE.
+  // IDLE n'est pas une production applicable en attente.
   const productionIncomplete = production.status === "IN_PROGRESS";
-
-  const awaitPilot =
-    dispositionAwait ||
-    statusNeedsClarification ||
-    openDeterminantStructured ||
-    realOpenDeterminant ||
-    exhaustiveUnresolved ||
-    openClarifications ||
+  const awaitPilot = disposition === "AWAIT_PILOT" || statusNeedsClarification;
+  const keepOpen =
+    awaitPilot ||
+    disposition === "CONTINUE" ||
+    contradictoryComplete ||
+    (!dispositionComplete && (realOpenDeterminant || exhaustiveUnresolved)) ||
     productionIncomplete;

   const status: CognitiveWorkTerminalStatus = suspended
     ? "SUSPENDED"
-    : production.status === "PARTIAL" || production.status === "FAILED"
+    : disposition === "SUSPEND"
       ? "SUSPENDED"
-      : awaitPilot
-        ? "OPEN"
-        : "COMPLETE";
+      : production.status === "PARTIAL" || production.status === "FAILED"
+        ? "SUSPENDED"
+        : keepOpen
+          ? "OPEN"
+          : "COMPLETE";

   const interruptCause = suspended
     ? null
-    : awaitPilot
-      ? disposition === "SUSPEND"
-        ? "AWAIT_OR_SUSPEND"
-        : disposition === "CONTINUE"
+    : disposition === "SUSPEND"
+      ? "SUSPEND"
+      : awaitPilot
+        ? "AWAIT_PILOT"
+        : status === "OPEN"
           ? "CONTINUE"
-          : "AWAIT_PILOT"
-      : null;
+          : null;

   return { status, awaitPilot, interruptCause };
 }
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
index 399ef698..03bafb3c 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
@@ -22,6 +22,7 @@ import {
 } from "./cognitive-work";
 import {
   composeInvestigationPartialRestitution,
+  isTechnicalBoundaryNotice,
   restitutionAfterEmptyInterrupt,
 } from "./investigation-continuation";
 import {
@@ -43,41 +44,46 @@ import {
  * historical technical marker does not reset stagnation by itself.
  * Reading, verifying, or resolving a real question does.
  */
+function collapseNearDuplicateKeys(keys: string[]): string[] {
+  const kept: string[] = [];
+  for (const key of [...keys].filter(Boolean).sort((a, b) => b.length - a.length)) {
+    if (key.length >= 40 && kept.some((existing) => existing.includes(key) || key.includes(existing))) {
+      continue;
+    }
+    kept.push(key);
+  }
+  return kept.sort();
+}
+
 export function cognitiveProgressFingerprint(state: InvestigationState): string {
-  const usefulCoverage = new Set([
-    "CONSULTED",
-    "VERIFIED",
-    "PARTIAL",
-    "DENIED",
-    "CONTRADICTORY",
-    "STALE",
-  ]);
+  // DENIED and a rewritten remaining-work list are activity, not acquisition.
+  // A new OPEN question does not reset stagnation; resolving one does.
+  // PARTIAL stays: a partial reading can be a real acquisition. A stream of
+  // distinct partial URLs is a consultation-strategy limit owned by lot B.
+  const usefulCoverage = new Set(["CONSULTED", "VERIFIED", "PARTIAL", "CONTRADICTORY", "STALE"]);
   const sources = state.sources
     .filter((s) => usefulCoverage.has(s.coverage))
     .map((s) => `${s.ref}:${s.coverage}:${s.versionOrSha ?? ""}`)
     .sort()
     .join("|");
-  const conclusions = [...new Set((state.conclusions ?? []).map(normalizeConclusionKey))]
-    .filter(Boolean)
-    .sort()
-    .join("|");
-  const remaining = state.remainingWork
-    .map((w) => normalizeConclusionKey(w))
+  const conclusions = collapseNearDuplicateKeys(
+    (state.conclusions ?? []).map(normalizeConclusionKey),
+  ).join("|");
+  const questions = state.questions
     .filter(
-      (w) =>
-        Boolean(w) &&
-        !/seg-boundary-remaining|frontiere de segment technique|limite de segments de cette invocation/.test(
-          w,
-        ),
+      (q) =>
+        !isSyntheticTechnicalQuestion(q.id) &&
+        (q.status === "ANSWERED" || q.status === "BLOCKED"),
     )
+    .map((q) => `${q.id}:${q.status}:${normalizeConclusionKey(q.answerSummary ?? "")}`)
     .sort()
     .join("|");
-  const questions = state.questions
-    .filter((q) => !isSyntheticTechnicalQuestion(q.id))
-    .map((q) => `${q.id}:${q.status}:${normalizeConclusionKey(q.answerSummary ?? "")}`)
+  const contradictions = (state.contradictions ?? [])
+    .map((c) => normalizeConclusionKey(`${c.a} ${c.b} ${c.detail}`))
+    .filter(Boolean)
     .sort()
     .join("|");
-  return `${sources}#${conclusions}#${remaining}#${questions}`;
+  return `${sources}#${conclusions}#${questions}#${contradictions}`;
 }

 export type ConductorSegmentResult = {
@@ -88,6 +94,8 @@ export type ConductorSegmentResult = {
   resourcesDelta: Partial<CognitiveResources>;
   /** Semantic signal: more read-only work remains useful. */
   continueWork: boolean;
+  /** How a technical boundary should be treated. Absent on an ordinary segment. */
+  boundaryAction?: "continue" | "reevaluate" | "hold" | "stop" | null;
   /** Provider or schema failure. Not an independent objective and not a success. */
   technicalFailure?: boolean;
   /**
@@ -116,6 +124,8 @@ export type ConductorRunInput = {
     work: CognitiveWorkRow;
     segmentIndex: number;
     policy: CognitivePolicy;
+    priorQualification?: NoraTurnQualification | null;
+    segmentIntent?: "continue" | "reevaluate";
   }) => Promise<ConductorSegmentResult>;
   /** Optional semantic policy resolver — must not use message length. */
   resolvePolicy?: (work: CognitiveWorkRow, segmentIndex: number) => CognitivePolicy;
@@ -181,6 +191,8 @@ export async function runCognitiveConductor(
   let replyText = "";
   let qualification: NoraTurnQualification | null = null;
   let suspended = false;
+  let reevaluationUsed = false;
+  let segmentIntent: "continue" | "reevaluate" = "continue";
   let technicalFailure = false;
   let failedGenerationId: string | null = null;
   let suspendReason: string | null = null;
@@ -364,7 +376,15 @@ export async function runCognitiveConductor(
     await heartbeatCognitiveWork({ workId: work.id, ownerToken });

     const started = Date.now();
-    const segment = await input.runSegment({ work, segmentIndex: i, policy });
+    const intentForThis = segmentIntent;
+    segmentIntent = "continue";
+    const segment = await input.runSegment({
+      work,
+      segmentIndex: i,
+      policy,
+      priorQualification: qualification,
+      segmentIntent: intentForThis,
+    });
     segmentsRun += 1;

     resources = accumulateResources(resources, {
@@ -385,8 +405,21 @@ export async function runCognitiveConductor(
       break;
     }
     investigation = evaluateContractReadiness(segment.investigation);
-    replyText = segment.replyText || replyText;
+    const boundaryNotice =
+      segment.technicalBoundary === true && isTechnicalBoundaryNotice(segment.replyText);
+    if (!(boundaryNotice && replyText.trim() && !isTechnicalBoundaryNotice(replyText))) {
+      replyText = segment.replyText || replyText;
+    }
     qualification = segment.qualification ?? qualification;
+    let continueThis = segment.continueWork;
+    if (segment.technicalBoundary && segment.boundaryAction === "reevaluate") {
+      if (reevaluationUsed) continueThis = false;
+      else segmentIntent = "reevaluate";
+      reevaluationUsed = true;
+    }
+    if (segment.technicalBoundary && segment.boundaryAction === "hold") {
+      continueThis = false;
+    }
     if (segment.production) {
       production = {
         ...production,
@@ -405,7 +438,7 @@ export async function runCognitiveConductor(
     }

     const nextProgressKey = cognitiveProgressFingerprint(investigation);
-    if (nextProgressKey === lastProgressKey && segment.continueWork) {
+    if (nextProgressKey === lastProgressKey && continueThis) {
       stagnantSegments += 1;
     } else {
       stagnantSegments = 0;
@@ -487,7 +520,11 @@ export async function runCognitiveConductor(
       }
     }

-    if (segment.technicalBoundary && !segment.continueWork) {
+    if (
+      segment.technicalBoundary &&
+      !continueThis &&
+      segment.boundaryAction !== "hold"
+    ) {
       const sufficient =
         investigation.sufficiency === "SUFFICIENT" ||
         qualification?.investigationSufficiency === "SUFFICIENT";
@@ -497,7 +534,7 @@ export async function runCognitiveConductor(
       }
     }

-    if (!segment.continueWork || resourceSuspend) {
+    if (!continueThis || resourceSuspend) {
       break;
     }

@@ -653,6 +690,21 @@ export async function runCognitiveConductor(
     });
   }

+  if (
+    isTechnicalBoundaryNotice(replyText) &&
+    (investigation.sufficiency === "SUFFICIENT" ||
+      (investigation.conclusions ?? []).some((item) => item.trim().length > 0) ||
+      investigation.sources.some(
+        (source) => source.coverage === "CONSULTED" || source.coverage === "VERIFIED",
+      ))
+  ) {
+    replyText = composeInvestigationPartialRestitution({
+      state: investigation,
+      production,
+      suspendReason: suspendReason ?? "TECHNICAL_SEGMENT_BOUNDARY",
+    });
+  }
+
   if (technicalFailure) {
     const restored = restoreWorkAfterTechnicalFailure({
       status: priorStatus,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts b/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts
index 3101611a..fe338a39 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts
@@ -145,6 +145,10 @@ export function restitutionAfterEmptyInterrupt(input: {
   });
 }

+export function isTechnicalBoundaryNotice(text: string | null | undefined): boolean {
+  return /Limite technique de génération atteinte/i.test(text ?? "");
+}
+
 export function composeInvestigationPartialRestitution(input: {
   state: InvestigationState;
   production?: CognitiveProductionState | null;
@@ -170,13 +174,22 @@ export function composeInvestigationPartialRestitution(input: {
       ? input.production.contentMarkdown?.trim() || ""
       : "";

+  const reliable =
+    state.sufficiency === "SUFFICIENT" &&
+    (conclusions.length > 0 || replyBody.length >= 40 || answered.length > 0);
   const lines: string[] = [
-    "J’ai avancé sur ce travail, mais je n’ai pas pu livrer une restitution complète et fiable sur ce tour.",
+    reliable
+      ? "Résultat établi pour l'objectif demandé:"
+      : "J’ai avancé sur ce travail, mais je n’ai pas pu livrer une restitution complète et fiable sur ce tour.",
   ];
   const humanLimit = humanizeSuspendReason(input.suspendReason);
-  if (humanLimit) {
+  if (!reliable && humanLimit) {
     lines.push(humanLimit);
-  } else if (input.suspendReason && !/^[A-Z][A-Z0-9_]+$/.test(input.suspendReason)) {
+  } else if (
+    !reliable &&
+    input.suspendReason &&
+    !/^[A-Z][A-Z0-9_]+$/.test(input.suspendReason)
+  ) {
     lines.push(`Interruption: ${input.suspendReason}.`);
   }

@@ -221,6 +234,11 @@ export function composeInvestigationPartialRestitution(input: {
   if (state.remainingWork.length > 0) {
     lines.push(`Travail restant: ${state.remainingWork.slice(0, 5).join("; ")}`);
   }
+  if (reliable) {
+    lines.push(
+      "Une limite technique a arrêté la génération suivante. Le résultat déjà établi est conservé.",
+    );
+  }
   lines.push(
     "Ton message est conservé. Tu peux me demander de reprendre ou de produire une note à partir de ces acquis — aucune relance automatique.",
   );
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts b/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
index 0d00ca67..e8dab1dc 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
@@ -284,9 +284,8 @@ export function createEmptyInvestigation(intent: string): InvestigationState {
  * must NEVER imply SUFFICIENT / contractReady.
  */
 export function evaluateContractReadiness(state: InvestigationState): InvestigationState {
-  // C17: BUDGET_EXHAUSTED is not a sticky poison across re-evaluation.
-  // Only an explicit global envelope decision (conductor) may re-assert it after
-  // checking resources; a technical SEGMENT_INVOCATION_LIMIT must not block READY forever.
+  // BUDGET_EXHAUSTED stays on the state. The conductor clears a false segment-cap
+  // poison before re-evaluation. Admission and the resource envelope are separate.
   if (state.sufficiency === "BLOCKED_BY_UNKNOWN_RESTRICTION") {
     return {
       ...state,
@@ -329,9 +328,10 @@ export function evaluateContractReadiness(state: InvestigationState): Investigat
   const hasContradiction = state.contradictions.length > 0;

   // Cognitive sufficiency belongs to Nora. Readiness only records whether an
-  // effect contract may proceed. BUDGET_EXHAUSTED is not a sticky cognitive judgment.
-  const cognitiveSufficiency: InvestigationState["sufficiency"] =
-    state.sufficiency === "BUDGET_EXHAUSTED" ? "UNKNOWN" : state.sufficiency;
+  // effect contract may proceed. A real BUDGET_EXHAUSTED flag stays visible so
+  // an admission gate cannot lose it. The conductor clears a false segment-cap
+  // poison before calling this function; the resource envelope is checked apart.
+  const cognitiveSufficiency: InvestigationState["sufficiency"] = state.sufficiency;
   const fail = (reason: string) => ({
     ...state,
     contractReady: false as const,
@@ -380,6 +380,62 @@ export function evaluateContractReadiness(state: InvestigationState): Investigat
   };
 }

+/**
+ * Investigation gate shared by the two effect consumers.
+ * UNKNOWN is not sufficiency and not an authorization: admission here only
+ * means the contract checklist passed. Envelope, filiation, fingerprint and
+ * human authority stay with the caller.
+ */
+export function investigationAdmitsContractPreparation(
+  inv: Pick<InvestigationState, "sufficiency" | "contractReady" | "contractReadyBlockedReason">,
+): { ok: true } | { ok: false; reason: string } {
+  if (inv.sufficiency === "INSUFFICIENT") {
+    return { ok: false, reason: "Investigation insuffisante — effet refusé" };
+  }
+  if (inv.sufficiency === "BUDGET_EXHAUSTED") {
+    return { ok: false, reason: "Budget cognitif épuisé — effet refusé" };
+  }
+  if (inv.sufficiency === "BLOCKED_BY_UNKNOWN_RESTRICTION") {
+    return { ok: false, reason: "Restriction déterminante non résolue — effet refusé" };
+  }
+  if (!inv.contractReady) {
+    return {
+      ok: false,
+      reason: inv.contractReadyBlockedReason ?? "Contrat non prêt — effet refusé",
+    };
+  }
+  return { ok: true };
+}
+
+const AUTONOMOUS_OPEN_CAUSES = new Set([
+  "CONTINUE",
+  "TECHNICAL_SEGMENT_BOUNDARY",
+  "SEGMENT_INVOCATION_LIMIT",
+  "NO_PROGRESS_DETECTED",
+  "SUSPEND",
+]);
+
+/**
+ * OPEN is admissible only when the work is waiting for a human act.
+ * A generic OPEN still in continuation, interrupted, or suspended is not an admission.
+ */
+export function openCognitiveWorkAdmitsPreparation(
+  status: string,
+  interruptCause: string | null | undefined,
+): { ok: true } | { ok: false; reason: string } {
+  if (status === "COMPLETE") return { ok: true };
+  if (status !== "OPEN") {
+    return { ok: false, reason: `Travail cognitif ${status} — préparation refusée` };
+  }
+  if (AUTONOMOUS_OPEN_CAUSES.has(interruptCause ?? "")) {
+    return {
+      ok: false,
+      reason: `Travail non en attente du Pilote (${interruptCause}) — préparation refusée`,
+    };
+  }
+  return { ok: true };
+}
+
 /** Lexical miss ≠ demonstrated absence. */
 export function qualifySearchMiss(kind: "LEXICAL_MISS" | "DEMONSTRATED_ABSENCE"): SourceCoverage {
   return kind === "DEMONSTRATED_ABSENCE" ? "VERIFIED" : "UNKNOWN";
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index ae9d2c5f..1f57c472 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -312,6 +312,31 @@ export function categorizeProviderError(err: unknown): {
   return { category, interrupted, preContactLikely };
 }

+export function isTechnicalSegmentBoundaryCategory(
+  category: string,
+  notes: string,
+): boolean {
+  return (
+    category === "max_turns" ||
+    category === "PROVIDER_SCHEMA_OR_OUTPUT" ||
+    /schema|structured_output|invalid_type|ModelBehavior/i.test(`${category}${notes}`)
+  );
+}
+
+export function composeTechnicalBoundaryReply(acquisLines: string[]): {
+  content: string;
+  qualification: ReturnType<typeof unavailableQualification>;
+} {
+  return {
+    content: [
+      "Limite technique de génération atteinte. Aucune qualification nouvelle n’est produite.",
+      ...acquisLines,
+      "Les acquis observés sont conservés. La poursuite dépend du travail réel déjà établi.",
+    ].join("\n"),
+    qualification: unavailableQualification("TECHNICAL_SEGMENT_BOUNDARY"),
+  };
+}
+
 const SAFE_ERROR_NAME = /^[A-Za-z][A-Za-z0-9_.]{0,80}$/;
 const SAFE_ERROR_CODE = /^[A-Za-z0-9_.-]{1,64}$/;
 const SAFE_ZOD_PATH = /^[A-Za-z0-9_.\[\]()-]{1,160}$/;
@@ -1787,18 +1812,12 @@ async function runLiveWithToolsInner(
       // A technical ceiling is not a Nora qualification. Acquis stay on the reply
       // so the conductor can checkpoint them. Continuation, if any, comes from
       // the previous real qualification — never from a synthetic question.
-      const technicalSegmentBoundary =
-        cat.category === "max_turns" ||
-        cat.category === "PROVIDER_SCHEMA_OR_OUTPUT" ||
-        /schema|structured_output|invalid_type|ModelBehavior/i.test(
-          String(cat.category || "") + String(streamingNotes || ""),
-        );
+      const technicalSegmentBoundary = isTechnicalSegmentBoundaryCategory(
+        cat.category,
+        String(streamingNotes || ""),
+      );
       if (technicalSegmentBoundary) {
-        const boundaryContent = [
-          "Limite technique de génération atteinte. Aucune qualification nouvelle n’est produite.",
-          ...acquisLines,
-          "Les acquis observés sont conservés. La poursuite dépend du travail réel déjà établi.",
-        ].join("\n");
+        const boundary = composeTechnicalBoundaryReply(acquisLines);
         return {
           generationId,
           mode: "openai-agents-sdk-live",
@@ -1807,7 +1826,7 @@ async function runLiveWithToolsInner(
           streamingAttempted,
           streamingDelivered,
           streamingNotes: `${streamingNotes}|TECHNICAL_SEGMENT_BOUNDARY`,
-          content: boundaryContent,
+          content: boundary.content,
           policy,
           modelRequested: policy.modelRequested,
           modelApplied: null,
@@ -1818,7 +1837,7 @@ async function runLiveWithToolsInner(
           d4CharsReturned: policy.budgets.maxD4CharsReturned - initialBudget.remainingChars,
           observedToolSources: sourcesOnErr,
           usage: providerUsage ?? undefined,
-          qualification: unavailableQualification("TECHNICAL_SEGMENT_BOUNDARY"),
+          qualification: boundary.qualification,
         };
       }
       const status = cat.interrupted ? ("INTERRUPTED" as const) : ("UNKNOWN" as const);
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index a3d77579..571a4978 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -662,7 +662,7 @@ export function semanticContinueWork(
   const openDeterminant = investigation.questions.some(
     (q) =>
       q.importance === "DETERMINANT" &&
-      (q.status === "OPEN" || q.status === "BLOCKED") &&
+      q.status === "OPEN" &&
       !isSyntheticTechnicalQuestion(q.id),
   );
   if (openDeterminant) {
@@ -680,33 +680,89 @@ export function semanticContinueWork(
   return false;
 }

+export type BoundaryContinuation = "continue" | "reevaluate" | "hold" | "stop";
+
+function realRemainingWork(state: InvestigationState): boolean {
+  return state.remainingWork.some(
+    (item) =>
+      item.trim().length > 0 &&
+      !/seg-boundary-remaining|frontière de segment technique|limite de segments de cette invocation/i.test(
+        item,
+      ),
+  );
+}
+
+function hasConsultedAcquis(state: InvestigationState): boolean {
+  return state.sources.some(
+    (source) =>
+      source.coverage === "CONSULTED" ||
+      source.coverage === "VERIFIED" ||
+      source.coverage === "PARTIAL",
+  );
+}
+
+function priorQualificationApplies(
+  prior: { goal?: string | null } | null | undefined,
+  state: InvestigationState,
+): boolean {
+  const goal = (prior?.goal ?? "").trim();
+  const intent = state.intentSummary.trim();
+  if (!goal || !intent) return true;
+  return goal === intent || intent.includes(goal) || goal.includes(intent);
+}
+
 /**
- * After a technical boundary, continue only when the real work already
- * established by Nora is still unfinished. A new URL is not a reason.
- * Sufficiency or an explicit terminal disposition ends the loop.
+ * After a technical boundary, reuse the last real qualification when it still
+ * applies. An open or blocked question alone is not autonomous work.
+ * Without a usable qualification, one proportional reevaluation is allowed
+ * when the objective and real acquis justify it.
  */
-export function continueAfterTechnicalBoundary(state: InvestigationState): boolean {
+export function continueAfterTechnicalBoundary(
+  state: InvestigationState,
+  prior?: {
+    status?: string | null;
+    workDisposition?: "COMPLETE" | "CONTINUE" | "AWAIT_PILOT" | "SUSPEND" | null;
+    investigationSufficiency?: string | null;
+    goal?: string | null;
+  } | null,
+): BoundaryContinuation {
   if (
     state.sufficiency === "SUFFICIENT" ||
     state.sufficiency === "BUDGET_EXHAUSTED" ||
     state.sufficiency === "BLOCKED_BY_UNKNOWN_RESTRICTION"
   ) {
-    return false;
+    return "stop";
   }
-  const openReal = state.questions.some(
-    (q) =>
-      q.importance === "DETERMINANT" &&
-      (q.status === "OPEN" || q.status === "BLOCKED") &&
-      !isSyntheticTechnicalQuestion(q.id),
-  );
-  if (openReal) return true;
-  return state.remainingWork.some(
-    (item) =>
-      item.trim().length > 0 &&
-      !/seg-boundary-remaining|frontière de segment technique|limite de segments de cette invocation/i.test(
-        item,
-      ),
-  );
+  const usable =
+    Boolean(prior) &&
+    (prior?.status === "QUALIFIED" || prior?.status === "NEEDS_CLARIFICATION") &&
+    priorQualificationApplies(prior, state);
+  if (prior && !priorQualificationApplies(prior, state)) {
+    return hasConsultedAcquis(state) && state.intentSummary.trim() ? "reevaluate" : "stop";
+  }
+  if (usable) {
+    if (prior?.investigationSufficiency === "SUFFICIENT") return "stop";
+    if (prior?.workDisposition === "COMPLETE") return "stop";
+    if (
+      prior?.workDisposition === "AWAIT_PILOT" ||
+      prior?.workDisposition === "SUSPEND" ||
+      prior?.status === "NEEDS_CLARIFICATION"
+    ) {
+      return "hold";
+    }
+    if (prior?.workDisposition === "CONTINUE") {
+      const openAccessible = state.questions.some(
+        (q) =>
+          q.importance === "DETERMINANT" &&
+          q.status === "OPEN" &&
+          !isSyntheticTechnicalQuestion(q.id),
+      );
+      return realRemainingWork(state) || openAccessible ? "continue" : "stop";
+    }
+  }
+  if (realRemainingWork(state)) return "continue";
+  if (hasConsultedAcquis(state) && state.intentSummary.trim()) return "reevaluate";
+  return "stop";
 }

 /**
@@ -1496,7 +1552,7 @@ export async function runNoraCognitiveTurn(
       }
       return base;
     },
-    runSegment: async ({ work, segmentIndex, policy }) => {
+    runSegment: async ({ work, segmentIndex, policy, priorQualification, segmentIntent }) => {
       // Compact acquis whenever prior checkpoint material exists — including
       // segmentIndex 0 of an auto-continued invocation (same work, new lease).
       // Fresh creates start at revision 1 with empty state — that is NOT prior acquis
@@ -1591,7 +1647,9 @@ export async function runNoraCognitiveTurn(
               !sufficiencyHit && uniqueNext.length > 0
                 ? `Prochaines sources à examiner (chemins complets): ${uniqueNext.join("; ")}`
                 : null,
-              sufficiencyHit
+              segmentIntent === "reevaluate"
+                ? "Consigne: la génération précédente a été interrompue avant une qualification structurée. Juge l'objectif à partir des acquis déjà obtenus. N'invente ni objectif ni question déterminante. workDisposition=COMPLETE si le résultat demandé est établi, CONTINUE seulement si un travail accessible reste, AWAIT_PILOT seulement si le Pilote doit arbitrer, SUSPEND si le travail est bloqué."
+                : sufficiencyHit
                 ? "Consigne: investigation suffisante — produire la synthèse finale avec références et limites; workDisposition=COMPLETE."
                 : reevalActive
                   ? "Consigne: seuil 1M — réévaluer la stratégie; approfondir uniquement le travail restant utile ou restituer; workDisposition=COMPLETE si suffisant."
@@ -1836,8 +1894,11 @@ export async function runNoraCognitiveTurn(
         !technicalBoundary &&
         isTechnicalQualificationFailure(reply) &&
         !openDiscoveredWeb;
+      const boundaryAction = technicalBoundary
+        ? continueAfterTechnicalBoundary(investigation, priorQualification)
+        : null;
       const continueWork = technicalBoundary
-        ? continueAfterTechnicalBoundary(investigation)
+        ? boundaryAction === "continue" || boundaryAction === "reevaluate"
         : openDiscoveredWeb ||
           (!technicalFailure &&
             semanticContinueWork(reply.qualification, investigation, reply));
@@ -1854,6 +1915,7 @@ export async function runNoraCognitiveTurn(
         investigation,
         generationId: reply.generationId,
         continueWork,
+        boundaryAction,
         technicalFailure,
         technicalBoundary,
         resourcesDelta: {
@@ -1918,7 +1980,7 @@ export async function runNoraCognitiveTurn(
         conductor.investigation.questions.some(
           (q) =>
             q.importance === "DETERMINANT" &&
-            (q.status === "OPEN" || q.status === "BLOCKED") &&
+            q.status === "OPEN" &&
             !isSyntheticTechnicalQuestion(q.id),
         )))
   ) {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts b/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
index dab59c05..3c29aae1 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
@@ -65,7 +65,11 @@ import {
   getCognitiveWork,
 } from "@/domains/conversation/cognitive-work";
 import { loadInvestigationSnapshot } from "@/domains/conversation/investigation-persistence";
-import { evaluateContractReadiness as evaluateInvestigation } from "@/domains/conversation/investigation-state";
+import {
+  evaluateContractReadiness as evaluateInvestigation,
+  investigationAdmitsContractPreparation,
+  openCognitiveWorkAdmitsPreparation,
+} from "@/domains/conversation/investigation-state";
 import {
   getTechnicalContract,
   technicalContractFingerprint,
@@ -326,12 +330,14 @@ export async function assessTechnicalContractMandateApplicability(input: {
       };
     }
   }
-  // C24: OPEN (AWAIT_PILOT) admissible when investigation below is still contract-ready.
-  if (work.status !== "COMPLETE" && work.status !== "OPEN") {
-    return {
-      ok: false,
-      reason: `Travail cognitif ${work.status} — mandat non applicable`,
-    };
+  // C24: OPEN is admissible only when it is a human wait, and the investigation
+  // below is still contract-ready. Continuation and technical interruption are not.
+  const workAdmission = openCognitiveWorkAdmitsPreparation(
+    work.status,
+    work.interruptCause,
+  );
+  if (!workAdmission.ok) {
+    return { ok: false, reason: workAdmission.reason };
   }
   const envelope = evaluateGlobalResourceEnvelope(work.resources);
   if (!envelope.ok) {
@@ -355,18 +361,9 @@ export async function assessTechnicalContractMandateApplicability(input: {
   if (inv.cognitiveWorkId && inv.cognitiveWorkId !== workId) {
     return { ok: false, reason: "Investigation d'un autre travail cognitif" };
   }
-  if (
-    inv.sufficiency === "INSUFFICIENT" ||
-    inv.sufficiency === "BUDGET_EXHAUSTED" ||
-    inv.sufficiency === "BLOCKED_BY_UNKNOWN_RESTRICTION" ||
-    !inv.contractReady
-  ) {
-    return {
-      ok: false,
-      reason:
-        inv.contractReadyBlockedReason ??
-        `Investigation non applicable (${inv.sufficiency})`,
-    };
+  const admission = investigationAdmitsContractPreparation(inv);
+  if (!admission.ok) {
+    return { ok: false, reason: admission.reason };
   }
   const consulted = inv.sources.filter(
     (s) => s.coverage === "CONSULTED" || s.coverage === "VERIFIED",
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts
index 76da3751..2b94881d 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts
@@ -12,6 +12,8 @@ import { loadInvestigationSnapshot } from "@/domains/conversation/investigation-
 import {
   contractConfirmationApplies,
   evaluateContractReadiness as evaluateInvestigation,
+  investigationAdmitsContractPreparation,
+  openCognitiveWorkAdmitsPreparation,
 } from "@/domains/conversation/investigation-state";
 import {
   evaluateContractReadiness,
@@ -61,19 +63,14 @@ export async function qualifyTechnicalContractReadyServerSide(input: {
       pilotId: input.pilotId,
       workId: effectiveWorkId,
     });
-    if (boundWork.status === "SUSPENDED" || boundWork.status === "RUNNING") {
-      throw new StudioError(
-        "REQUIRES_REQUALIFICATION",
-        `Travail cognitif ${boundWork.status}${boundWork.interruptCause ? ` (${boundWork.interruptCause})` : ""} — READY refusé`,
-        { exposeMessage: true },
-      );
-    }
-    if (boundWork.status !== "COMPLETE" && boundWork.status !== "OPEN") {
-      throw new StudioError(
-        "REQUIRES_REQUALIFICATION",
-        `Travail cognitif non COMPLETE (${boundWork.status}) — READY refusé`,
-        { exposeMessage: true },
-      );
+    const workAdmission = openCognitiveWorkAdmitsPreparation(
+      boundWork.status,
+      boundWork.interruptCause,
+    );
+    if (!workAdmission.ok) {
+      throw new StudioError("REQUIRES_REQUALIFICATION", workAdmission.reason, {
+        exposeMessage: true,
+      });
     }
     // Origin revision stays on the contract. A later revision of the same work
     // may requalify the same canonical content; it does not rewrite provenance.
@@ -133,26 +130,13 @@ export async function qualifyTechnicalContractReadyServerSide(input: {
       );
     }
     // Cognitive sufficiency and contract readiness are distinct.
-    // Nora's explicit insufficiency, a blocked restriction, or an exhausted
-    // budget still refuse the effect. A missing Nora judgment does not.
-    // The contract itself must be ready: sources, outcome, determinants.
-    if (
-      inv.sufficiency === "INSUFFICIENT" ||
-      inv.sufficiency === "BUDGET_EXHAUSTED" ||
-      inv.sufficiency === "BLOCKED_BY_UNKNOWN_RESTRICTION"
-    ) {
-      throw new StudioError(
-        "REQUIRES_REQUALIFICATION",
-        inv.contractReadyBlockedReason ?? `Suffisance ${inv.sufficiency} — effet refusé`,
-        { exposeMessage: true },
-      );
-    }
-    if (!inv.contractReady) {
-      throw new StudioError(
-        "REQUIRES_REQUALIFICATION",
-        inv.contractReadyBlockedReason ?? `Suffisance ${inv.sufficiency} — READY refusé`,
-        { exposeMessage: true },
-      );
+    // UNKNOWN is not an authorization. The checklist, the envelope above,
+    // filiation, fingerprint and human authority remain mandatory.
+    const admission = investigationAdmitsContractPreparation(inv);
+    if (!admission.ok) {
+      throw new StudioError("REQUIRES_REQUALIFICATION", admission.reason, {
+        exposeMessage: true,
+      });
     }
     sourcesSufficient = true;
     unknownRestrictions = inv.questions
diff --git a/projects/sfia-studio-next/web/tests/unit/cognitive-conduct-boundaries.test.ts b/projects/sfia-studio-next/web/tests/unit/cognitive-conduct-boundaries.test.ts
index 73baa357..69f4ffd5 100644
--- a/projects/sfia-studio-next/web/tests/unit/cognitive-conduct-boundaries.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/cognitive-conduct-boundaries.test.ts
@@ -2,17 +2,29 @@
  * Lot A — cognitive conduct: technical boundaries, sufficiency, remaining work,
  * progress, and termination. Scenario ids A01–A33 are comments, not files.
  */
+import { readFileSync } from "node:fs";
 import { describe, expect, it } from "vitest";
 import { cognitiveProgressFingerprint } from "@/domains/conversation/cognitive-conductor";
-import { resolveCognitiveWorkTerminalStatus } from "@/domains/conversation/cognitive-conductor-terminal";
+import {
+  resolveCognitiveWorkTerminalStatus,
+  restoreWorkAfterTechnicalFailure,
+} from "@/domains/conversation/cognitive-conductor-terminal";
+import { composeInvestigationPartialRestitution } from "@/domains/conversation/investigation-continuation";
 import {
   createEmptyInvestigation,
   evaluateContractReadiness,
+  investigationAdmitsContractPreparation,
+  openCognitiveWorkAdmitsPreparation,
   resumeInvestigation,
   SYNTHETIC_TECHNICAL_QUESTION_ID,
   type InvestigationState,
 } from "@/domains/conversation/investigation-state";
-import type { NoraGenerateResult } from "@/domains/conversation/nora-adapter";
+import {
+  categorizeProviderError,
+  composeTechnicalBoundaryReply,
+  isTechnicalSegmentBoundaryCategory,
+  type NoraGenerateResult,
+} from "@/domains/conversation/nora-adapter";
 import {
   continueAfterTechnicalBoundary,
   mergeInvestigationFromReply,
@@ -103,7 +115,7 @@ describe("technical boundary does not manufacture cognitive work", () => {
     expect(merged.questions[0]?.status).toBe("OPEN");
     expect(merged.sources[0]?.coverage).toBe("CONSULTED");
     expect(merged.sufficiency).toBe("INSUFFICIENT");
-    expect(continueAfterTechnicalBoundary(merged)).toBe(true);
+    expect(continueAfterTechnicalBoundary(merged)).toBe("reevaluate");
   });

   it("A05 suspends continuation when no valid qualification and no real work remain", () => {
@@ -119,7 +131,7 @@ describe("technical boundary does not manufacture cognitive work", () => {
     expect(merged.questions).toEqual([]);
     expect(merged.remainingWork).toEqual([]);
     expect(merged.sufficiency).toBe("UNKNOWN");
-    expect(continueAfterTechnicalBoundary(merged)).toBe(false);
+    expect(continueAfterTechnicalBoundary(merged)).toBe("stop");
   });

   it("A07 does not continue a sufficient objective across a technical boundary", () => {
@@ -127,7 +139,7 @@ describe("technical boundary does not manufacture cognitive work", () => {
       sufficiency: "SUFFICIENT",
       remainingWork: ["précision secondaire"],
     });
-    expect(continueAfterTechnicalBoundary(state)).toBe(false);
+    expect(continueAfterTechnicalBoundary(state)).toBe("stop");
   });

   it("A08 keeps a human wait instead of continuing", () => {
@@ -335,7 +347,7 @@ describe("remaining work fusion", () => {
     const marker = resumed.questions.find((q) => q.id === SYNTHETIC_TECHNICAL_QUESTION_ID);
     expect(marker?.importance).toBe("OPTIONAL");
     expect(marker?.status).toBe("DEFERRED");
-    expect(continueAfterTechnicalBoundary(resumed)).toBe(true);
+    expect(continueAfterTechnicalBoundary(resumed)).toBe("reevaluate");
   });
 });

@@ -410,7 +422,7 @@ describe("progress is not mere activity", () => {
       remainingWork: ["Travail restant après frontière de segment technique"],
     });
     expect(cognitiveProgressFingerprint(marked)).toBe(cognitiveProgressFingerprint(clean));
-    expect(continueAfterTechnicalBoundary(marked)).toBe(false);
+    expect(continueAfterTechnicalBoundary(marked)).toBe("stop");
     expect(
       mergeQuestions(marked.questions, reply({}).qualification).find(
         (q) => q.id === SYNTHETIC_TECHNICAL_QUESTION_ID,
@@ -512,7 +524,7 @@ describe("termination stays coherent", () => {
       sufficiency: "INSUFFICIENT",
       remainingWork: ["lire la seconde référence"],
     });
-    expect(continueAfterTechnicalBoundary(state)).toBe(true);
+    expect(continueAfterTechnicalBoundary(state)).toBe("continue");
     expect(
       semanticContinueWork(
         reply({ workDisposition: "CONTINUE", remainingWorkItems: [
@@ -524,3 +536,379 @@ describe("termination stays coherent", () => {
     ).toBe(true);
   });
 });
+
+const priorQualified = (
+  partial: Partial<NoraTurnQualification>,
+): NoraTurnQualification =>
+  ({
+    schemaVersion: "ml4c-sem-qual-v1",
+    status: "QUALIFIED",
+    goal: "dossier",
+    desiredOutcome: "réponse",
+    intents: [],
+    ...partial,
+  }) as NoraTurnQualification;
+
+describe("finalization of continuation, termination and admission", () => {
+  it("F01 classifies a real max-turns error and checkpoints acquis without a synthetic qualification", () => {
+    const err = new Error("Agent stopped: maximum turns exceeded");
+    err.name = "MaxTurnsExceededError";
+    const cat = categorizeProviderError(err);
+    expect(cat.category).toBe("max_turns");
+    expect(isTechnicalSegmentBoundaryCategory(cat.category, "")).toBe(true);
+    const built = composeTechnicalBoundaryReply([
+      "Lectures effectuées :",
+      "• Web · CONSULTED — article 278-0 bis",
+    ]);
+    expect(built.qualification.status).toBe("UNAVAILABLE");
+    expect(built.qualification.workDisposition).toBeUndefined();
+    expect(built.qualification.determiningQuestions ?? []).toEqual([]);
+    expect(built.content).toContain("article 278-0 bis");
+    expect(built.content).not.toMatch(/seg-boundary-remaining/);
+  });
+
+  it("F02 classifies invalid structured output as a boundary, not a business qualification", () => {
+    const cat = categorizeProviderError(new Error("Invalid output type: schema validation failed"));
+    expect(cat.category).toBe("PROVIDER_SCHEMA_OR_OUTPUT");
+    expect(isTechnicalSegmentBoundaryCategory(cat.category, "")).toBe(true);
+    const built = composeTechnicalBoundaryReply([]);
+    expect(built.qualification.status).toBe("UNAVAILABLE");
+    expect(built.qualification.goal ?? "").toBe("");
+  });
+
+  it("F03 an abort is not a boundary qualification and does not replay a completed effect", () => {
+    const cat = categorizeProviderError(new Error("The operation was aborted"));
+    expect(cat.category).toBe("PROVIDER_INTERRUPTED");
+    expect(isTechnicalSegmentBoundaryCategory(cat.category, "")).toBe(false);
+    expect(
+      restoreWorkAfterTechnicalFailure({
+        status: "OPEN",
+        interruptCause: "CONTINUE",
+        createdThisTurn: false,
+      }).status,
+    ).toBe("OPEN");
+    expect(
+      restoreWorkAfterTechnicalFailure({
+        status: null,
+        interruptCause: null,
+        createdThisTurn: true,
+      }).status,
+    ).toBe("SUSPENDED");
+  });
+
+  it("F04 a first boundary with acquis and no qualification asks for one reevaluation", () => {
+    const state = withWork(createEmptyInvestigation("régime applicable"), {
+      sufficiency: "UNKNOWN",
+      sources: [{ kind: "WEB", ref: "https://example.test/loi", coverage: "CONSULTED" }],
+    });
+    expect(continueAfterTechnicalBoundary(state, null)).toBe("reevaluate");
+    expect(continueAfterTechnicalBoundary(state, unavailableQualification("TECHNICAL_SEGMENT_BOUNDARY"))).toBe(
+      "reevaluate",
+    );
+  });
+
+  it("F05 a still applicable CONTINUE qualification keeps autonomous work", () => {
+    const state = withWork(createEmptyInvestigation("dossier"), {
+      sufficiency: "INSUFFICIENT",
+      remainingWork: ["ouvrir la seconde source"],
+    });
+    expect(
+      continueAfterTechnicalBoundary(state, priorQualified({
+        goal: "dossier",
+        workDisposition: "CONTINUE",
+        investigationSufficiency: "INSUFFICIENT",
+      })),
+    ).toBe("continue");
+  });
+
+  it("F06 an applicable AWAIT_PILOT qualification does not continue", () => {
+    const state = withWork(createEmptyInvestigation("arbitrage"), {
+      sufficiency: "INSUFFICIENT",
+      remainingWork: ["attendre le choix"],
+      questions: [
+        { id: "q1", text: "Quelle option ?", status: "OPEN", importance: "DETERMINANT" },
+      ],
+    });
+    expect(
+      continueAfterTechnicalBoundary(state, priorQualified({
+        goal: "arbitrage",
+        status: "NEEDS_CLARIFICATION",
+        workDisposition: "AWAIT_PILOT",
+      })),
+    ).toBe("hold");
+  });
+
+  it("F07 an applicable SUSPEND qualification stays a suspension", () => {
+    const state = withWork(createEmptyInvestigation("dossier"), {
+      sufficiency: "UNKNOWN",
+      sources: [{ kind: "D4", ref: "note", coverage: "CONSULTED" }],
+    });
+    expect(
+      continueAfterTechnicalBoundary(state, priorQualified({
+        goal: "dossier",
+        workDisposition: "SUSPEND",
+      })),
+    ).toBe("hold");
+    const terminal = resolveCognitiveWorkTerminalStatus({
+      suspended: false,
+      production: { status: "IDLE" },
+      qualification: priorQualified({ workDisposition: "SUSPEND" }),
+    });
+    expect(terminal.status).toBe("SUSPENDED");
+    expect(terminal.awaitPilot).toBe(false);
+    expect(terminal.interruptCause).toBe("SUSPEND");
+  });
+
+  it("F08 a qualification from another objective is not reused", () => {
+    const state = withWork(createEmptyInvestigation("régime TVA"), {
+      sufficiency: "INSUFFICIENT",
+      remainingWork: ["poursuivre"],
+      sources: [{ kind: "D4", ref: "note", coverage: "CONSULTED" }],
+    });
+    expect(
+      continueAfterTechnicalBoundary(state, priorQualified({
+        goal: "autre chantier complètement différent",
+        workDisposition: "CONTINUE",
+        investigationSufficiency: "INSUFFICIENT",
+      })),
+    ).toBe("reevaluate");
+  });
+
+  it("F09 a sufficient result is restituted instead of a bare technical notice", () => {
+    const text = composeInvestigationPartialRestitution({
+      state: withWork(createEmptyInvestigation("régime"), {
+        sufficiency: "SUFFICIENT",
+        desiredOutcome: "réponse",
+        conclusions: ["Le taux réduit s'applique aux travaux de rénovation énergétique."],
+        sources: [{ kind: "WEB", ref: "https://example.test/loi", coverage: "CONSULTED" }],
+      }),
+      suspendReason: "TECHNICAL_SEGMENT_BOUNDARY",
+    });
+    expect(text).toContain("Résultat établi");
+    expect(text).toContain("taux réduit");
+    expect(text.startsWith("Limite technique de génération atteinte")).toBe(false);
+  });
+
+  it("F10 COMPLETE plus INSUFFICIENT does not finish the work", () => {
+    for (const mode of ["TARGETED", "OPEN"] as const) {
+      const terminal = resolveCognitiveWorkTerminalStatus({
+        suspended: false,
+        production: { status: "IDLE" },
+        qualification: priorQualified({
+          workDisposition: "COMPLETE",
+          investigationSufficiency: "INSUFFICIENT",
+        }),
+        investigation: {
+          sufficiency: "INSUFFICIENT",
+          questions: [],
+          remainingWork: [],
+          investigationMode: mode,
+          inventoryTotal: null,
+          inventoryExamined: 0,
+          inventoryDenied: 0,
+        },
+      });
+      expect(terminal.status).toBe("OPEN");
+      expect(terminal.awaitPilot).toBe(false);
+    }
+  });
+
+  it("F11 COMPLETE plus a determinant still open is not finished", () => {
+    const terminal = resolveCognitiveWorkTerminalStatus({
+      suspended: false,
+      production: { status: "IDLE" },
+      qualification: priorQualified({ workDisposition: "COMPLETE", investigationSufficiency: "SUFFICIENT" }),
+      investigation: {
+        sufficiency: "SUFFICIENT",
+        remainingWork: ["vérifier le taux"],
+        questions: [
+          { id: "q1", text: "Quel taux ?", status: "OPEN", importance: "DETERMINANT" },
+        ],
+        investigationMode: "TARGETED",
+        inventoryTotal: null,
+        inventoryExamined: 0,
+        inventoryDenied: 0,
+      },
+    });
+    expect(terminal.status).toBe("OPEN");
+  });
+
+  it("F12 a secondary open question does not block a sufficient targeted result", () => {
+    const terminal = resolveCognitiveWorkTerminalStatus({
+      suspended: false,
+      production: { status: "IDLE" },
+      qualification: priorQualified({
+        workDisposition: "COMPLETE",
+        investigationSufficiency: "SUFFICIENT",
+      }),
+      investigation: {
+        sufficiency: "SUFFICIENT",
+        remainingWork: [],
+        questions: [
+          { id: "q2", text: "Point voisin", status: "OPEN", importance: "USEFUL" },
+        ],
+        investigationMode: "TARGETED",
+        inventoryTotal: null,
+        inventoryExamined: 0,
+        inventoryDenied: 0,
+      },
+    });
+    expect(terminal.status).toBe("COMPLETE");
+  });
+
+  it("F13 an incomplete exhaustive perimeter is not presented as exhaustive", () => {
+    const base = {
+      questions: [],
+      remainingWork: [],
+      investigationMode: "EXHAUSTIVE" as const,
+      inventoryTotal: 4,
+      inventoryExamined: 1,
+      inventoryDenied: 0,
+    };
+    expect(
+      resolveCognitiveWorkTerminalStatus({
+        suspended: false,
+        production: { status: "IDLE" },
+        qualification: priorQualified({ workDisposition: "COMPLETE", investigationSufficiency: "INSUFFICIENT" }),
+        investigation: { ...base, sufficiency: "INSUFFICIENT" },
+      }).status,
+    ).toBe("OPEN");
+    expect(
+      resolveCognitiveWorkTerminalStatus({
+        suspended: false,
+        production: { status: "IDLE" },
+        qualification: priorQualified({ workDisposition: "COMPLETE", investigationSufficiency: "SUFFICIENT" }),
+        investigation: { ...base, sufficiency: "SUFFICIENT" },
+      }).status,
+    ).toBe("OPEN");
+  });
+
+  it("F14 delivering text does not finish an incomplete production", () => {
+    for (const status of ["IN_PROGRESS", "PARTIAL", "FAILED"] as const) {
+      const terminal = resolveCognitiveWorkTerminalStatus({
+        suspended: false,
+        production: { status },
+        qualification: priorQualified({
+          workDisposition: "COMPLETE",
+          investigationSufficiency: "SUFFICIENT",
+        }),
+      });
+      expect(terminal.status).not.toBe("COMPLETE");
+    }
+  });
+
+  it("F16 repeated denials and a rewritten todo do not reset the progress fingerprint", () => {
+    const base = withWork(createEmptyInvestigation("veille"), {
+      sources: [{ kind: "WEB", ref: "https://example.test/a", coverage: "DENIED" }],
+      remainingWork: ["ouvrir une source"],
+    });
+    const again = withWork(base, {
+      sources: [
+        ...base.sources,
+        { kind: "WEB", ref: "https://example.test/b", coverage: "DENIED" },
+      ],
+      remainingWork: ["ouvrir une autre source, formulation différente"],
+    });
+    expect(cognitiveProgressFingerprint(again)).toBe(cognitiveProgressFingerprint(base));
+  });
+
+  it("F17 a contained restatement collapses inside one state; a different sentence does not", () => {
+    const base = "Le taux réduit s'applique aux travaux de rénovation énergétique des logements.";
+    const longer = `${base} Cette précision reprend la même conclusion.`;
+    const pair = withWork(createEmptyInvestigation("lecture"), {
+      conclusions: [base, longer],
+    });
+    const only = withWork(createEmptyInvestigation("lecture"), { conclusions: [longer] });
+    const other = withWork(createEmptyInvestigation("lecture"), {
+      conclusions: ["Le taux normal demeure applicable aux travaux de construction neuve des logements."],
+    });
+    expect(cognitiveProgressFingerprint(pair)).toBe(cognitiveProgressFingerprint(only));
+    expect(cognitiveProgressFingerprint(other)).not.toBe(cognitiveProgressFingerprint(only));
+  });
+
+  it("F18 a resolved question and a new contradiction are useful progress", () => {
+    const open = withWork(createEmptyInvestigation("lecture"), {
+      questions: [
+        { id: "q1", text: "Quel taux ?", status: "OPEN", importance: "DETERMINANT" },
+      ],
+    });
+    const resolved = withWork(open, {
+      questions: [
+        {
+          id: "q1",
+          text: "Quel taux ?",
+          status: "ANSWERED",
+          importance: "DETERMINANT",
+          answerSummary: "taux réduit",
+        },
+      ],
+    });
+    const contradicted = withWork(resolved, {
+      contradictions: [{ a: "notice", b: "article", detail: "dates différentes" }],
+    });
+    expect(cognitiveProgressFingerprint(resolved)).not.toBe(cognitiveProgressFingerprint(open));
+    expect(cognitiveProgressFingerprint(contradicted)).not.toBe(
+      cognitiveProgressFingerprint(resolved),
+    );
+  });
+
+  it("F19 readiness and sufficiency stay separate at the shared admission gate", () => {
+    const ready = {
+      contractReady: true,
+      contractReadyBlockedReason: null,
+    };
+    expect(investigationAdmitsContractPreparation({ ...ready, sufficiency: "SUFFICIENT" }).ok).toBe(true);
+    expect(investigationAdmitsContractPreparation({ ...ready, sufficiency: "UNKNOWN" }).ok).toBe(true);
+    expect(investigationAdmitsContractPreparation({ ...ready, sufficiency: "INSUFFICIENT" }).ok).toBe(false);
+    expect(investigationAdmitsContractPreparation({ ...ready, sufficiency: "BUDGET_EXHAUSTED" }).ok).toBe(false);
+    expect(
+      investigationAdmitsContractPreparation({ ...ready, sufficiency: "BLOCKED_BY_UNKNOWN_RESTRICTION" }).ok,
+    ).toBe(false);
+    expect(
+      investigationAdmitsContractPreparation({
+        sufficiency: "SUFFICIENT",
+        contractReady: false,
+        contractReadyBlockedReason: "question ouverte",
+      }).ok,
+    ).toBe(false);
+    expect(
+      investigationAdmitsContractPreparation({
+        sufficiency: "UNKNOWN",
+        contractReady: false,
+        contractReadyBlockedReason: null,
+      }).ok,
+    ).toBe(false);
+  });
+
+  it("F20 a normalized sufficiency cannot hide an exhausted budget flag", () => {
+    const evaluated = evaluateContractReadiness(
+      withWork(createEmptyInvestigation("mission"), {
+        desiredOutcome: "draft",
+        sufficiency: "BUDGET_EXHAUSTED",
+        sources: [{ kind: "D4", ref: "brief", coverage: "CONSULTED" }],
+      }),
+    );
+    expect(evaluated.sufficiency).toBe("BUDGET_EXHAUSTED");
+    expect(investigationAdmitsContractPreparation(evaluated).ok).toBe(false);
+  });
+
+  it("F21 an OPEN work still running is not an admission", () => {
+    expect(openCognitiveWorkAdmitsPreparation("COMPLETE", null).ok).toBe(true);
+    expect(openCognitiveWorkAdmitsPreparation("OPEN", "AWAIT_PILOT").ok).toBe(true);
+    expect(openCognitiveWorkAdmitsPreparation("OPEN", null).ok).toBe(true);
+    expect(openCognitiveWorkAdmitsPreparation("OPEN", "CONTINUE").ok).toBe(false);
+    expect(openCognitiveWorkAdmitsPreparation("OPEN", "TECHNICAL_SEGMENT_BOUNDARY").ok).toBe(false);
+    expect(openCognitiveWorkAdmitsPreparation("SUSPENDED", "SUSPEND").ok).toBe(false);
+    expect(openCognitiveWorkAdmitsPreparation("RUNNING", null).ok).toBe(false);
+  });
+
+  it("F19 both effect consumers use the admission gate and the resource envelope", () => {
+    const root = new URL("../../src/domains/execution/", import.meta.url);
+    for (const file of ["mandate-applicability.ts", "technical-contract-server-ready.ts"]) {
+      const source = readFileSync(new URL(file, root), "utf8");
+      expect(source).toContain("investigationAdmitsContractPreparation");
+      expect(source).toContain("openCognitiveWorkAdmitsPreparation");
+      expect(source).toContain("evaluateGlobalResourceEnvelope");
+    }
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-a5-cognitive-conductor-terminal.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-a5-cognitive-conductor-terminal.test.ts
index ca473111..ef39a49a 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-a5-cognitive-conductor-terminal.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-a5-cognitive-conductor-terminal.test.ts
@@ -59,7 +59,7 @@ describe("A.5 — cognitive work terminal status", () => {
     expect(r.status).toBe("OPEN");
   });

-  it("ignores open determinant questions when disposition is COMPLETE", () => {
+  it("does not finish when disposition is COMPLETE but a determinant question stays open", () => {
     const r = resolveCognitiveWorkTerminalStatus({
       suspended: false,
       production: { status: "COMPLETE" },
@@ -75,7 +75,8 @@ describe("A.5 — cognitive work terminal status", () => {
         ],
       }),
     });
-    expect(r.status).toBe("COMPLETE");
+    expect(r.status).toBe("OPEN");
+    expect(r.awaitPilot).toBe(false);
   });

   it("stays OPEN when conductor suspended flag is set", () => {
@@ -95,17 +96,19 @@ describe("A.5 — cognitive work terminal status", () => {
       qualification: qual({ workDisposition: "COMPLETE" }),
     });
     expect(r.status).toBe("OPEN");
-    expect(r.awaitPilot).toBe(true);
+    expect(r.awaitPilot).toBe(false);
+    expect(r.interruptCause).toBe("CONTINUE");
   });

-  it("maps SUSPEND disposition to AWAIT_OR_SUSPEND interrupt", () => {
+  it("maps SUSPEND disposition to a suspension, not a pilot wait", () => {
     const r = resolveCognitiveWorkTerminalStatus({
       suspended: false,
       production: { status: "COMPLETE" },
       qualification: qual({ workDisposition: "SUSPEND" }),
     });
-    expect(r.status).toBe("OPEN");
-    expect(r.interruptCause).toBe("AWAIT_OR_SUSPEND");
+    expect(r.status).toBe("SUSPENDED");
+    expect(r.awaitPilot).toBe(false);
+    expect(r.interruptCause).toBe("SUSPEND");
   });

   it("E2 A.5 — CONTINUE keeps work OPEN even when production COMPLETE", () => {
@@ -115,7 +118,7 @@ describe("A.5 — cognitive work terminal status", () => {
       qualification: qual({ workDisposition: "CONTINUE" }),
     });
     expect(r.status).toBe("OPEN");
-    expect(r.awaitPilot).toBe(true);
+    expect(r.awaitPilot).toBe(false);
     expect(r.interruptCause).toBe("CONTINUE");
   });

diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-investigation-state.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-investigation-state.test.ts
index ad29cba2..9faeae7c 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-investigation-state.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-investigation-state.test.ts
@@ -92,8 +92,8 @@ describe("ML5 A — investigation-state", () => {
     expect(next.sufficiency).not.toBe("SUFFICIENT");
   });

-  it("C17: prior BUDGET_EXHAUSTED does not sticky-block positive re-evaluation", () => {
-    const next = evaluateContractReadiness({
+  it("C17: BUDGET_EXHAUSTED stays visible; a cleared false poison can be re-evaluated", () => {
+    const poisoned = evaluateContractReadiness({
       ...createEmptyInvestigation("mission"),
       desiredOutcome: "x",
       sufficiency: "BUDGET_EXHAUSTED",
@@ -109,8 +109,15 @@ describe("ML5 A — investigation-state", () => {
         },
       ],
     });
-    expect(next.contractReady).toBe(true);
-    expect(next.sufficiency).toBe("UNKNOWN");
+    expect(poisoned.sufficiency).toBe("BUDGET_EXHAUSTED");
+    expect(poisoned.contractReady).toBe(true);
+    const cleared = evaluateContractReadiness({
+      ...poisoned,
+      sufficiency: "UNKNOWN",
+      contractReadyBlockedReason: null,
+    });
+    expect(cleared.sufficiency).toBe("UNKNOWN");
+    expect(cleared.contractReady).toBe(true);
   });

   it("does not treat lexical miss as demonstrated absence", () => {
```

## Annexe — contenus documentaires du premier delivery absents du pack précédent

Cette annexe est héritée de 9cf674d1 par rapport à main d0544f44. Elle ne décrit pas une modification faite pendant la finalisation.

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md b/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
index e31a219e..16ede38d 100644
--- a/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
+++ b/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
@@ -1,6 +1,8 @@
 # SFIA Studio Next — Contrat technique intégré : allocation cognitive, WEB sécurisé et FinOps

-> **État courant — arbitrages Morris du 02/12/2026, candidat commun `96bf91fb` (non mergé).** Nora démarre sur Luna medium lorsque la politique v0.2 est admise : DEV, ou RECETTE avec `SFIA_COG_PROVISIONAL_RECETTE_ADMIT=qualified-v0.2` (admission versionnée). v0.1 conserve Terra medium ; hors politique provisoire admise, le défaut historique Sol medium reste applicable. Terra medium reste le modèle du service WEB et la référence comparative ; Terra et Sol restent mobilisables selon les admissions existantes. L'allocation adaptative LIVE n'est pas prouvée et sa qualification est différée. Pas de promotion STABLE.
+> **Addendum technique validé en contenu — 03/12/2026.** Le [contrat d'efficience v1.0](nora/contrat-efficience-investigations-cognitives.md) fixe CT-01–11, interfaces, invariants, exceptions, critères et découpage. Réutiliser conducteur unique et séparer événement technique de disposition sémantique ; aucune fabrication de question déterminante. Découpler suffisance/readiness sans affaiblir préconditions d'effet, distinguer liste vide/absente et progression utile, préserver couverture acquise par version et limites. Maintenir WEB Responses direct query-only et frontières Git/interne, protections, checkpoints, CAS/fencing/lease/idempotence. FinOps : corréler usages Terra dès premier segment, ventiler cumul/fenêtres/cache/latences, valoriser frais hosted seulement sur quantité/tarif établis ou UNKNOWN. Compteurs cumulés de sécurité et enveloppes maintenus ; pas de migration ni pivot sans gate. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. La mention historique de corrélation des observations au travail décrit l'intention : le diagnostic démontre un KNOWN GAP d'attribution ; pas de claim as-built corrigé. Baseline main d0544f44, candidat reçu 50c4bce3. Dispositions antérieures incompatibles historiques ; réserves maintenues.
+
+> **Checkpoint historique — arbitrages Morris du 02/12/2026, candidat commun `96bf91fb` (non mergé).** Nora démarre sur Luna medium lorsque la politique v0.2 est admise : DEV, ou RECETTE avec `SFIA_COG_PROVISIONAL_RECETTE_ADMIT=qualified-v0.2` (admission versionnée). v0.1 conserve Terra medium ; hors politique provisoire admise, le défaut historique Sol medium reste applicable. Terra medium reste le modèle du service WEB et la référence comparative ; Terra et Sol restent mobilisables selon les admissions existantes. L'allocation adaptative LIVE n'est pas prouvée et sa qualification est différée. Pas de promotion STABLE.
 >
 > **WEB actuel :** Nora décide de rechercher et interprète les résultats. `public_web_search` appelle un service technique query-only via `client.responses.create`, outil `web_search`, Terra medium, contexte `low` ; plus d'agent WEB imbriqué ni de `maxTurns` SDK du worker. L'admission de chaque invocation est isolée (modèle/effort, continuité fournisseur) ; les observations de consommation restent corrélées au travail. Aucun catalogue public, `publicTopicRef`, `AUTHORIZE_PUBLIC_QUERY`, HumanDecision pour recherche ordinaire ni quota de campagne en usage normal. Les contrôles existants de requête et de réseau restent ; confidentialité absolue et G-WEB-MIXED non démontrés. Le résultat rapporte informations et citations ; une URL découverte ou citée ne prouve pas une lecture intégrale. `public_web_open_page` reste disponible pour approfondir ; les consignes et la continuation bornée existantes peuvent encore provoquer une ouverture supplémentaire. La continuation ne crée ni objectif structuré valide ni intention d'effet. Les droits D4/D6/D7/Git/Cursor restent inchangés.
 >
diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md
new file mode 100644
index 00000000..1a8aa63d
--- /dev/null
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md
@@ -0,0 +1,163 @@
+# SFIA Studio Next — Contrat intégré de correction : efficience des investigations cognitives
+
+| Champ | Valeur |
+|---|---|
+| Version | v1.0 — 03/12/2026, Europe/Paris |
+| Statut | VALIDATED IN CONTENT BY MORRIS — SPEC DOCUMENTED / IMPLEMENTATION AND PROOFS PENDING |
+| Autorités | Morris arbitre ; ChatGPT conçoit et revoit ; Cursor exécute sous SFIA v2.6 ; Pilote décide dans le produit |
+| Mandat | GO D2 documentaire explicite ; NO BUILD GO |
+| Trajectoire | R5 IN PROGRESS / ML5 OPEN / N02 ACCEPTED WITH RESERVES / N03 ON HOLD / R6 NOT STARTED / NOT ADOPTED |
+| Baseline produit | main d0544f44d8d9676dbe04682948f6daf90ec3a6a7 ; candidat RECETTE 50c4bce322f8bdd7879dd504a0dc7873ce88ec4b ; arbre web bc75374facbe1538386b27f1564b414238e2d02b |
+| Base documentaire | docs/next-integrated-qualification@2cdf9ddc1491f2e3a3f1b8a7a91b6c30178127c1, non mergée |
+| Sources | [Décision Morris](../../governance/decisions/2026-12-03-efficience-investigations-cognitives.md), [SEF](../../governance/SEF.md), [SEM-01–08](../../governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md), [contrat fonctionnel allocation/WEB/FinOps](../../conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md), [technique](../allocation-cognitive-recherche-web-et-finops.md), [qualification sémantique technique](contrat-technique-qualification-semantique-mobilisation-gouvernee.md), [rapport N02](../../validation-qualite/qualification-integree/rapport-qualification-n02-20261203.md), [diagnostic FULL immuable](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md) |
+
+## 1. Résultat utilisateur et preuves d'entrée
+
+Nora mobilise les ressources nécessaires et suffisantes pour atteindre l'objectif du Pilote. Studio facilite la conduite, la continuité et la maîtrise des contraintes techniques sans fabriquer de travail intellectuel. Une recherche ciblée peut se terminer dès que le résultat est suffisamment étayé ; un audit réellement exhaustif peut légitimement continuer. Qualité suffisante et opposable, adaptabilité, efficience globale (temps, charge, coût complet). Pas de réduction artificielle des compteurs ou des capacités.
+
+Diagnostic RECETTE historique accepté avec réserves. Handoff vérifié (blob a96d2590ad8bd7ac02c4413dceb5534990213358), code intégré relu par ChatGPT ; traces DB rapportées par Cursor, non directement observées par ChatGPT.
+
+| Cas | Observation |
+|---|---|
+| N02-06 / tcmd_126ca0e5 | 92 s ; aucune ouverture WEB réussie ; ISO découverte présentée comme consultée |
+| N02-07 / tcmd_ba1a3c93 / cgw_8180af4c | 438 s (11:59:15–12:06:33 CET) ; travail repris, 34 requêtes Nora / 5 segments affichés / 922798 tokens cumulés / 0,23 USD estimé sur le périmètre du travail, pas la seule relance isolée ; nombreuses recherches Terra, quatre ouvertures rapportées, état final WEB découvert/partiel sans CONSULTED |
+| MaintiPlan T08 / cgw_3074f47d | 13 min 34 s rapportées ; 40 requêtes, 6 segments avec usages / 909844 tokens / 1,05 USD estimé ; même marqueur technique, zéro recherche WEB ; trois indices sans usage inexpliqués |
+| Interne | Dossier de cadrage Intervenio : 68 s, un segment ; référence nominale, pas benchmark à complexité égale |
+
+Causes retenues : fabrication de CONTINUE et de la question déterminante seg-boundary-remaining à une frontière technique (mécanisme démontré, contribution exacte à chaque segment non isolée) ; répétition de recherches Terra coûteuses en temps sur WEB ; cumul légitime des invites successives, distinct d'une fenêtre de contexte ; neuf usages Terra non rattachés au travail sur les deux tours (0,186 USD estimé) et frais hosted non valorisés. Les 0,23 USD incluent certains usages Terra, pas uniquement Nora. Ledger journée ~0,53 USD vs Analytics RECETTE 0,84 USD le 03/12 UTC, écart non rapproché. Nombre exact de recherches Terra (4/16 vs total 21 et chronologie) et portée des compteurs à régulariser selon preuves, pas de réconciliation inventée. Durée Nora, modèle appliqué, frais hosted et dispositions détaillées incomplets. Ni erreur de facturation OpenAI ni cause unique WEB/Git démontrées.
+
+Pistes statiques à traiter et tester, non causes historiques toutes démontrées : stagnation sensible à inventaire, couplage sufficiency/readiness, liste vide potentiellement traitée comme absente, couverture antérieure susceptible d'être perdue par fusion. Réserves N01, MP-14/15/16 et G-WEB-MIXED maintenues.
+
+## 2. Contrat fonctionnel commun
+
+Compréhension, orientation, acquisition, progression, terminaison, restitution : dimensions du raisonnement, pas six agents, étapes rigides ou appels obligatoires. Profondeur relative au besoin : consultation ciblée, recherche exploratoire, comparaison, investigation profonde, audit exhaustif. Exemples non routeurs lexicaux.
+
+| Concept | Définition et responsabilité |
+|---|---|
+| Suffisance cognitive | Nora apprécie si les acquis permettent le résultat attendu, avec fiabilité, couverture pertinente, contradictions et inconnues prises en compte ; une recherche supplémentaire doit apporter une valeur significative à l'objectif. |
+| Couverture documentaire | Studio conserve observations réelles, références/version/plages/limites ; Nora interprète leur portée. Découverte, extrait, consultation, vérification distincts. |
+| Readiness contractuelle | Propriétaire de capacité contrôle préconditions, éléments déterminants, autorité, sécurité, contrat et preuve nécessaires à l'effet. Ne vaut pas suffisance générale du travail conversationnel. |
+| Achèvement | Résultat demandé livré ou effet observé selon contrat. Tour fini possible avec travail ouvert/suspendu ; travail terminé possible malgré questions projet secondaires ouvertes. |
+
+Réponse ciblée suffisante avec couverture sélective ; dossier provisoire possible avec inconnues explicites ; audit exhaustif incomplet non déclaré exhaustif ; contrat Cursor prêt seulement si ses exigences propres sont satisfaites. La suffisance Nora ne dispense jamais des contrôles d'effet.
+
+Nora comprend, sélectionne, interprète, juge progression et suffisance, oriente poursuite/restitution. Studio admet capacités, contrôle ressources, droits, contrats, sécurité et effets, orchestre segments, checkpoints, mesure usages, applique arrêts techniques honnêtes. Pilote fixe objectif, arbitrages et autorisations ; aucune qualification IA ne vaut HumanDecision. Un seul conducteur et une seule autorité cognitive ; pas de moteur parallèle, agent WEB imbriqué, score de pertinence arbitraire, routeur lexical ni fallback silencieux. Contrôles déterministes de format, droits, sécurité, états maintenus. Préserver fencing/CAS/lease, propriétaire unique, qualification durable pré-effet, reprise/idempotence, versions, générations tardives et filiation. Pas de nouvel effet sur interruption. Nommage permanent par responsabilité, jamais A/B/C.
+
+## 3. Lot A — Conduite, progression et terminaison
+
+Résultat : reprise autonome d'un travail utile sans fabrication de question, restitution suffisante non bloquée, investigation longue légitime non amputée. Premier des trois lots distincts ; profil Critical justifié par blast radius, routage SFIA à vérifier lors du mandat.
+
+| Exigence | Contrat d'acceptation |
+|---|---|
+| CT-01 / CT-02 | Supprimer le chemin actif fabriquant seg-boundary-remaining et CONTINUE/QUALIFIED à partir d'une limite SDK, interruption ou sortie structurée invalide. Événement technique de provenance technique ; préserver qualification réelle exploitable ; aucun objectif, question ou autorisation inventé. |
+| CT-03 | Séparer suffisance cognitive et readiness dans états, fusions, projections, checkpoints, reprises et consommateurs ; ne pas affaiblir D4/D6/D7/D9 ni préparation Cursor. |
+| CT-04 | Distinguer travail restant vide, non renseigné et invalide ; permettre résolution explicite, préserver acquis lorsque absence légitime. Vérifier fusions de questions, contradictions et listes. |
+| CT-06 | Progression liée au résultat : question résolue, fait déterminant étayé, contradiction/limite significative, nouvelle source utile ou stratégie justifiée. Nouvelle URL, reformulation ou activité seule ne réinitialisent pas automatiquement la stagnation. |
+| CT-08 | Cohérence disposition Nora, statut de tour, état du travail et résultat livré. Partiel/suspension explicites si limite déterminante ; pas de COMPLETE mensonger ni de blocage par questions secondaires. |
+
+Flux : investigation → événement technique → checkpoint des acquis/références/état réel → réutilisation qualification valide ou réévaluation cognitive proportionnée → continuation utile, restitution, suspension/attente justifiée. Une interruption n'est ni échec métier automatique ni preuve de travail restant. Pas d'intervention Pilote ou nouvel appel obligatoire à chaque frontière. Si qualification valide impossible, restituer honnêtement les acquis, limiter/suspendre selon contrat. Stagnation technique, pas jugement métier concurrent ; arrêt sur protection réelle, reprise possible. Examiner fingerprints, signaux et cas d'investigation longue à progression utile.
+
+Intégration observée : web/src/domains/conversation/nora-adapter.ts, semantic-qualification.ts, run-nora-cognitive-turn.ts, cognitive-conductor.ts, cognitive-conductor-terminal.ts, investigation-state.ts, investigation-continuation.ts, persistance et consommateurs D4/D6/D7/D9. Vérifier notamment evaluateContractReadiness, semanticContinueWork, mergeRemainingWork, mergeQuestions, progressFingerprint, interruption SDK et disposition terminale. Liste indicative, vérifier chemins actifs. A stabilise interfaces d'état/identité pour B/C, préserve couverture existante, ne préimplémente pas spéculativement B/C.
+
+Preuves A : déterministe limites SDK/erreurs structurées, continuation autonome légitime, restitution suffisante, absence question synthétique, liste vide/absente, progrès utile vs découverte répétée, readiness indépendante, partial/suspend/resume et absence de double effet. Régressions autorité, documents, contrat Cursor, décisions et consultations internes ; tests intégrés et build DEV, publication code servi + FULL handoff, revue indépendante/gate Morris avant B. Pas d'acceptation globale ni N03 sur A seul.
+
+## 4. Lot B — Consultations, réutilisation et provenance
+
+Résultat : Nora obtient et exploite les sources utiles sans répétition injustifiée, conserve les preuves et restitue honnêtement leur portée. Dépend du candidat A revu, même conducteur et interfaces.
+
+| Exigence | Contrat d'acceptation |
+|---|---|
+| CT-05 | Préserver preuve historique de couverture par référence/version/plage et distinguer validité courante d'une nouvelle tentative. DISCOVERED → CONSULTED enrichit ; lecture partielle ultérieure de même version ne doit pas effacer l'acquis. Version modifiée, contradiction, obsolescence ou restriction réelle : requalification explicite. |
+| CT-07 | Réutiliser acquis pertinents entre segments sans réinjecter/reconsulter systématiquement tous résultats ; conserver provenance, restrictions, limites et connaissances nécessaires. Relecture légitime si nouvelle plage, version, contradiction ou valeur réelle. |
+| CT-09 | Restituer correctement découverte, extrait de recherche, lecture effective et vérification. Pas de claim de consultation intégrale sur simple URL, citation ou extrait. |
+
+WEB : maintenir Responses direct query-only Terra medium, search_context_size low selon configuration admise, registre et ouverture, contrôles réseau/egress, séparation privé/public, provenance et protections contenu non fiable. Nora choisit les recherches, exploite résultats déjà acquis, approfondit références utiles ; découverte n'est pas obligation de lecture. Examiner continueToOpenDiscoveredWeb, répétitions, alternatives après échec, états PARTIAL et fusion. Aucun quota universel, interdiction générale de relire une URL ni second agent. Une demande simple peut exploiter des extraits suffisamment probants avec limites déclarées ; demande d'ouverture/audit complet exige couverture appropriée.
+
+Git : sélectionner dépôt/ref/fichiers/plages nécessaires ; respecter SHA, lecture complète lorsque requise, pagination, erreurs, droits et contraintes ; distinguer question ciblée et audit exhaustif. Interne : préserver fluidité, accès et versions du Journal/documents. Mixte : ne jamais transmettre contexte privé au service public. Échec : alternative utile ou restitution limitée, pas boucle.
+
+Points de départ : git-read-tools.ts, web-search-tools.ts, public-web-search-frontier.ts, public-web-page-session.ts, public-web-registry.ts, outils internes, run-nora-cognitive-turn.ts et investigation-continuation.ts. Contrats A à respecter ; aucun changement d'autorité/modèle par défaut.
+
+Preuves B : couverture/version/plages, lecture partielle après réussite, source modifiée/refusée, doublons/recherches répétées, source déterminante inaccessible, interne, Git ciblé/profond, WEB ciblé/profond, mixte. Déterministe et tests intégrés ; build DEV, publication candidat + FULL handoff, revue/gate Morris avant C. LIVE uniquement sous GO distinct. Pas de reprise N03.
+
+## 5. Lot C — Observabilité et FinOps
+
+Résultat : usages, temps, coûts estimés et inconnues lisibles, attribués, non dupliqués et explicables. Dépend de A/B ; ne modifie pas jugement cognitif pour améliorer artificiellement un indicateur.
+
+| Exigence | Contrat d'acceptation |
+|---|---|
+| CT-10 | Rattacher usages Nora/Responses Terra/outils et observations imputables au travail, tour, segment, opération dès émission ou réconciliation idempotente. Couvrir premier segment et reprises ; pas de fausse identité pour opération non conversationnelle. Granularité non chevauchante entre agrégat/détail ; retry distinct compté une fois, rejeu d'observation non dupliqué. |
+| CT-11 | Mesurer latences/compteurs disponibles, afficher charge cumulée, contexte par appel et coût estimé connu/inconnu séparément. UNKNOWN jamais zéro ; distinguer modèle demandé/admis/appliqué, segment sans observation et absence réelle d'usage. |
+
+Métriques : durée wall-clock travail (fenêtre et reprises précisées), durée tour, durée par appel fournisseur/outil, chemin critique si observé (pas somme d'opérations parallèles), requêtes Nora, appels service WEB, recherches hébergées réellement rapportées, segments, dernière entrée et contexte maximal observé (définir entrée vs entrée+sortie), tokens cumulés entrée+sortie, cache sous-ensemble entrée, non cachés, raisonnement si observable sans double comptage, coût estimé et couverture. Ventiler travail/tour/segment/frontières. Les tokens cumulés restent charge fournisseur et compteur de protection ; ne pas les remplacer par taille maximale. Limites 1M réévaluation / 2M plafond / 120 segments inchangées ; protections stagnation, réserve restitution, politiques de modèles admises maintenues. Cache non soustrait de charge de sécurité parce que moins cher. Aucun reset au changement de modèle.
+
+Frais WEB : si quantité réellement rapportée et tarif vérifié applicable, valoriser sans double compte ; sinon UNKNOWN explicite, estimation connue et couverture partielle. Ne pas extrapoler hosted web_search des appels Responses. Rapprocher ledger/Analytics seulement à périmètre comparable ; pas Admin API, permissions, nouvelle clé ou appel facturable sans GO distinct. Préserver données historiques, pas de rétroattribution non prouvée. Segments T08 sans usages et écarts de comptes historiques à rapprocher si preuves accessibles, sinon réserves.
+
+UX : vue synthétique simple (durée, estimation connue, couverture, charge), détails en inspection (fenêtres, cache, frontières, requêtes, segments, latences). Pas de total partiel présenté comme facture complète ; coût nul observé distinct d'inconnu. Pas de secrets, données privées ou chaînes de raisonnement. Contrat visuel ciblé si changement significatif, capture runtime pour verdict UX. Pas de refonte FinOps générale.
+
+Points de départ : provider-usage.ts, provider-response-usage.ts, usage-accounting.ts, public-web-search-frontier.ts, cognitive-work, contexte de filiation, tariff-catalog, domaines finops (usage-projection, usage-read-service, finops-reconciliation, repository), UI inspection. Vérifier chemins/identités. Catalogue/tarifs versionnés, calcul décimal et idempotence. Tests Nora/Terra, coût inconnu, retries/agrégations, compteurs, historique/filtres, cohérence états/temps, sécurité. Build DEV, publication candidat + FULL handoff, revue/gate Morris avant qualification commune.
+
+## 6. Périmètre et impacts
+
+IN : conduite, progression, suffisance/readiness, frontières SDK, acquis/couverture, WEB/Git/interne, terminaison/reprise, observabilité/FinOps, tests et docs synchronisés. OUT : refonte générale Nora, moteur concurrent, agent WEB imbriqué, moteur de recherche neuf, quotas arbitraires, hausse budgets, changement modèle par défaut, refonte FinOps globale, nettoyage historique/recréation Intervenio, réouverture N01, migration sans arbitrage.
+
+| Domaine | Risque / protection |
+|---|---|
+| Conversation D3 | élevé : interruption, continuation, état terminal ; qualification vraie, reprise, tests longs |
+| Journal/documents D4 | élevé : perte d'acquis ou doublon ; versions, continuité/idempotence |
+| Pilotage/HumanDecision | élevé : effet non autorisé ; contrôles propriétaire et tests négatifs |
+| Préparation/réalisation D7–D9 | élevé : contrat prêt trop tôt, double effet ; readiness indépendante |
+| WEB/Git | élevé : perte couverture, fuite, régression ; droits/provenance |
+| Persistance | élevé : checkpoint/reprise incompatible ; fencing/CAS/lease, STOP migration/pivot |
+| FinOps/UX | élevé attribution, modéré restitution ; mesure non chevauchante, UNKNOWN, captures |
+
+Dette : pas de reprise historique Intervenio. Si anciennes qualifications synthétiques en reprise, ne jamais leur donner valeur métier ; neutralisation de lecture ciblée si compatible et nécessaire, sans migration/réécriture rétroactive. Réserves avec owner/impact/exit/gate, pas de dette invisible. STOP si changement schéma/persistance, autorité, sécurité, politique cognitive ou contrat public structurant non couvert.
+
+## 7. Qualification commune et objectifs
+
+Après A/B/C, qualifier un candidat commun DEV sur même lignée. Preuves par lot obligatoires, ne remplacent pas réception intégrée. Pas de quatrième lot par défaut ; intégration commune = gate de sortie. Défaut supplémentaire à qualifier sous SEF et Morris.
+
+| ID | Scénario | Critère |
+|---|---|---|
+| Q01 | Interne simple | fluidité préservée |
+| Q02 | Plusieurs documents internes | compréhension, synthèse, preuves |
+| Q03 | Git ciblé | sources pertinentes, pas inventaire inutile |
+| Q04 | Git approfondi comparable T08 | couverture, autonomie, efficience |
+| Q05 | WEB ciblé comparable N02-07 | 2–3 références utiles si demandé, suffisance/provenance |
+| Q06 | WEB approfondi | profondeur justifiée non bridée |
+| Q07 | Source indisponible | alternative ou limite honnête, pas boucle |
+| Q08 | Mixte interne/Git/WEB | cohérence, droits et séparation privé/public |
+| Q09 | Frontière SDK | aucune question métier synthétique |
+| Q10 | Travail légitimement long | continuation autonome justifiée |
+| Q11 | Interruption/reprise | conservation acquis, aucun double effet |
+| Q12 | Suffisance/readiness | indépendance, contrôles d'effet intacts |
+| Q13 | Usages externes et coûts | filiation, métriques, UNKNOWN |
+| Q14 | Préparation et effets gouvernés | pas régression autorité/production/idempotence |
+
+Objectifs indicatifs validés Morris : **WEB ciblé 120 s ; Git approfondi 360 s**, à qualité comparable. Références historiques 438 s et 814 s (~73 % et ~56 % de réduction indicative). Aucun SLA, timeout, quota, plafond d'appels ou règle d'arrêt. Comparer objectif, périmètre, qualité, couverture, provenance et conditions comparables ; signaler différences corpus/cache/configuration/indisponibilité/latence/reprises. Cible non atteinte : expliquer et soumettre arbitrage, pas de PASS automatique ni profondeur réduite imposée. Mesurer wall-clock, appels par frontière, segments, cumul/fenêtre/cache, coût connu/couverture, qualité/fidélité, progression, terminaison, sécurité. Déterministe pour invariants ; efficience et qualité réelle nécessitent LIVE borné, GO distinct, budget d'essais et oracles préalables. Mutualiser scénarios compatibles, pas 14 appels LIVE obligatoires. Capture runtime pour verdict fort. RECETTE et intégration Git sous gates ENV-01 distincts ; N03 seulement après réception et décision Morris. Cycle métier Cadrage Intervenio reste actif.
+
+## 8. Organisation et Git
+
+Morris remplace proposition delivery unique par **trois lots/cycles distincts, séquentiels A → B → C**, chacun contrat borné, code/tests/docs, candidat DEV identifié et revue indépendante. Internes à ML5, résultat transverse commun ; pas trois campagnes RECETTE ni parallélisme A/B/C. Sous-travaux d'un lot parallélisables si interfaces/chemins maîtrisés, intégrateur unique et tests communs. Profil Critical ; vérifier routage SFIA v2.6 avant chaque mandat.
+
+Branche produit proposée fix/next-cognitive-investigation-efficiency, autorisation précise dans mandat A, basée sur main vérifié alors. B/C prolongent candidat précédent revu, sans reset ni perte. Publication DEV bornée de chaque lot : commit réellement exécuté, SHA complet, base, arbre web, build DEV, absence de divergence code servi, tests, diff et Review Handoff FULL mono-cycle publié/relu. Code candidat distinct du handoff ; aucun push projet sans autorisation Git spécifique, pas de PR/merge/promotion/force push implicite. Pas de cutover RECETTE pendant A/B/C sans GO distinct. ENV-01, rollback, NO RELEASE ; état local NON OBSERVÉ.
+
+Branche documentaire divergente de main : contrat validé en contenu non mergé. Lire commit documentaire immuable et baseline produit séparément. Ne pas merger/rebaser branche documentaire entière ni recopier anciennes versions par inertie. Transfert/réconciliation des seuls documents utiles sous mandat Git borné. Écart code/document avant correction = KNOWN GAP, pas preuve implémentation.
+
+## 9. Synchronisation et gates
+
+Contrat détaillé commun, référencé depuis contrats canoniques, décision, chantiers actifs, Roadmap et campagne. Vision, SEF, SEM-01–08, conventions et ENV-01 inchangés. Chaque lot synchronise code et docs as-built réellement affectées, tests et Delivery History seulement après delivery, puis preuves/campagne. Pas de livraison anticipée ni fermeture globale de réserves. Modification normative hors contenu approuvé : gate Morris.
+
+| Gate | État |
+|---|---|
+| Diagnostic | ACCEPTED WITH RESERVES |
+| Contrat/séquence | VALIDATED IN CONTENT BY MORRIS |
+| Publication documentaire | GO D2 explicite, vérification Git requise |
+| Lot A | READY FOR MANDATE PREPARATION — GO Morris attendu |
+| Lot B | PLANNED — revue/gate A |
+| Lot C | PLANNED — revue/gate B |
+| Candidat DEV commun / qualification | NOT RUN — après C |
+| REAL / RECETTE / PR / merge / promotion | gates distincts non consommés |
+| N03 | ON HOLD ; N04–N08 NOT RUN |
+| R5 / ML5 / R6 | IN PROGRESS / OPEN / NOT STARTED ; NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED |
+
+VALIDATED SPEC IN CONTENT — THREE SEQUENTIAL CORRECTIVE LOTS PLANNED — NO BUILD GO. Aucune nouvelle preuve, mandat Cursor ou adoption.
diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
index 8f5a1b56..1af87f46 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Contrat technique : qualification sémantique et mobilisation gouvernée

+> **Complément technique validé en contenu — 03/12/2026.** Le [contrat d'efficience v1.0](contrat-efficience-investigations-cognitives.md) (lot A / CT-01–04, CT-06, CT-08) précise limites SDK, erreurs de sortie, qualifications exploitables, checkpoints, progression et dispositions terminales. Un événement technique ne fabrique pas une qualification Nora ni question déterminante ; reprise autonome possible sans rejouer d'effet. Suffisance cognitive et readiness indépendantes, travail restant vide distinct d'absent ; préserver qualification durable avant effet, CAS/fencing/lease et idempotence. Pas de reclassification libre d'intention déjà engagée ; pas de migration ni changement d'autorité sans gate Morris. B/C respectent ces interfaces. Aucun verdict d'implémentation ; contrat historique et SEM-01–08 applicables.
+
 | Champ | Qualification |
 | --- | --- |
 | Date | 12 novembre 2026 — Europe/Paris |
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md b/projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md
index 194e19a9..cc4bbf16 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md
@@ -1,6 +1,8 @@
 # SFIA Studio Next — Allocation cognitive adaptative, recherche WEB sécurisée et FinOps

-> **État courant — arbitrages Morris du 02/12/2026, candidat commun `96bf91fb` (non mergé).** Luna medium est la ressource initiale validée sous v0.2 admise en DEV et RECETTE qualifiée ; Terra medium reste le modèle du service WEB et la référence comparative, pas le défaut Nora sous v0.2. Les admissions et propositions de réallocation restent inchangées, leur preuve LIVE est différée. Nora demeure le seul centre de décision cognitive : elle choisit la requête publique, exploite les informations et citations retournées, approfondit si nécessaire et restitue. Le service technique appelle directement Responses, sans agent WEB imbriqué. Pas de catalogue, référence de sujet ni autorisation humaine préalable pour une recherche publique ordinaire ; pas de quota de campagne en usage normal. La séparation query-only, les contrôles existants, la provenance et les droits D4/D6/D7/Git/Cursor restent. Une découverte/citation ne prouve pas une lecture complète. La confidentialité absolue et G-WEB-MIXED restent non prouvés. WEB reçu en DEV avec réserves ; couverture FinOps partielle. Le [candidat commun](https://github.com/mcleland147/sfia-workspace/commit/96bf91fb3af7f9dc823cee18cbea37cd84d88a9a) est disponible en RECETTE selon le [handoff](https://github.com/mcleland147/sfia-workspace/blob/f74e66b0417f3d01ee75263147d0487d0c723609/sfia-review-handoff/latest-chatgpt-review.md), réception utilisateur à attester. Les dispositions antérieures incompatibles sont historiques ; aucune nouvelle doctrine, qualification globale ou promotion.
+> **Addendum validé en contenu — 03/12/2026 : efficience des investigations.** Le [contrat d'efficience v1.0](../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) et la [décision Morris](../governance/decisions/2026-12-03-efficience-investigations-cognitives.md) précisent ce contrat sans changer l'allocation admise ni la doctrine. Baseline main d0544f44 ; candidat RECETTE 50c4bce3 ; documentation candidate non mergée. Suffisance cognitive relative à l'objectif, progression par valeur utile, continuation autonome et restitution proportionnée s'appliquent aux consultations internes, Git, WEB et mixtes. Couverture, readiness contractuelle et achèvement restent distincts ; aucune source découverte ne devient obligation automatique de lecture. Préserver acquis et provenance ; relectures justifiées possibles. FinOps : attribution par travail, compteurs de frontières distincts, charge cumulée et fenêtre distinguées, coût connu/UNKNOWN. Enveloppes et protections maintenues. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Le contrat détaillé prévaut pour ce chantier sur propositions historiques incompatibles. Pas de nouvelle preuve ni implémentation.
+
+> **Checkpoint historique — arbitrages Morris du 02/12/2026, candidat commun `96bf91fb` (non mergé).** Luna medium est la ressource initiale validée sous v0.2 admise en DEV et RECETTE qualifiée ; Terra medium reste le modèle du service WEB et la référence comparative, pas le défaut Nora sous v0.2. Les admissions et propositions de réallocation restent inchangées, leur preuve LIVE est différée. Nora demeure le seul centre de décision cognitive : elle choisit la requête publique, exploite les informations et citations retournées, approfondit si nécessaire et restitue. Le service technique appelle directement Responses, sans agent WEB imbriqué. Pas de catalogue, référence de sujet ni autorisation humaine préalable pour une recherche publique ordinaire ; pas de quota de campagne en usage normal. La séparation query-only, les contrôles existants, la provenance et les droits D4/D6/D7/Git/Cursor restent. Une découverte/citation ne prouve pas une lecture complète. La confidentialité absolue et G-WEB-MIXED restent non prouvés. WEB reçu en DEV avec réserves ; couverture FinOps partielle. Le [candidat commun](https://github.com/mcleland147/sfia-workspace/commit/96bf91fb3af7f9dc823cee18cbea37cd84d88a9a) est disponible en RECETTE selon le [handoff](https://github.com/mcleland147/sfia-workspace/blob/f74e66b0417f3d01ee75263147d0487d0c723609/sfia-review-handoff/latest-chatgpt-review.md), réception utilisateur à attester. Les dispositions antérieures incompatibles sont historiques ; aucune nouvelle doctrine, qualification globale ou promotion.

 > **Suivi fonctionnel factuel 27/11 :** [PV MaintiPlan §5–6](../validation-qualite/recettes/recette-utilisateur-ml5-maintiplan-20261127.md) ; MP-14/15/16 ouverts. Nora reste qualitativement cohérente, Sol seul affiché pour les générations, efficacité et allocation réelle non démontrées. Morris demande analyse de la pertinence et de la latence sans sacrifier la qualité ; pas d'alternance systématique. 1,05 USD estimé T08, coût fournisseur indisponible (Admin OFF). Les critères fonctionnels validés ne changent pas. [Bilan convergence](../construction/as-built/convergence-openai-studio/bilan-integre-20261127.md).

diff --git a/projects/sfia-studio-next/conception-fonctionnelle/nora/conception-qualification-semantique-mobilisation-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/nora/conception-qualification-semantique-mobilisation-gouvernee.md
index 3314cba1..015721f0 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/nora/conception-qualification-semantique-mobilisation-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/nora/conception-qualification-semantique-mobilisation-gouvernee.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Conception de la qualification sémantique et de la mobilisation gouvernée des capacités

+> **Complément validé en contenu — 03/12/2026.** Le [contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) précise la conduite cognitive en conformité SEM-01–08 : Nora apprécie travail utile et suffisance, Studio orchestre et contrôle sans créer une question intellectuelle à une frontière technique. Readiness des effets sous contrôle du domaine compétent. Réponse suffisante ou partielle n'implique ni contrat prêt ni HumanDecision. Continuation autonome préservée ; pas de routeur lexical ni moteur parallèle. Preuves à construire dans trois lots séquentiels. Aucun GO technique.
+
 | Champ | Valeur |
 | --- | --- |
 | Date | 12 novembre 2026 — Europe/Paris |
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md b/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md
index aacc35b7..8e97e4e9 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md
@@ -1,6 +1,12 @@
 # ML5 — Allocation cognitive adaptative et FinOps

-> **Checkpoint courant 02/12/2026 — intégration en préparation.** Le candidat commun [96bf91fb](https://github.com/mcleland147/sfia-workspace/commit/96bf91fb3af7f9dc823cee18cbea37cd84d88a9a) conserve dictée et WEB reçus avec réserves, le service WEB direct et Luna-first validé pour DEV/RECETTE v0.2 admise. Allocation adaptative LIVE différée. La CI locale PASS et la mise à disposition RECETTE sont rapportées dans le [handoff](https://github.com/mcleland147/sfia-workspace/blob/f74e66b0417f3d01ee75263147d0487d0c723609/sfia-review-handoff/latest-chatgpt-review.md) ; réception RECETTE et CI distante à effectuer. Le cadrage et les gates de calibration/WEB OFF du 25–27/11 sont historiques lorsqu'ils contredisent ces décisions. R5 IN PROGRESS, ML5 OPEN, livraison 1 non acceptée globalement, R6 NOT STARTED, NO RELEASE, NOT ADOPTED.
+## Checkpoint courant — 03/12/2026 : correction d'efficience, trois lots validés
+
+Lot A est construit (commit de code `f10b5b41`) : la conduite ne fabrique plus de continuation technique. Le lot C FinOps n'est pas commencé. Diagnostic accepté avec réserves, [handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md). Durées rapportées : N02-06 92 s, N02-07 438 s, MaintiPlan T08 13 min 34 s ; dossier interne v1 68 s. Continuation synthétique démontrée, recherches Terra répétées, charge cumulée distincte d'une fenêtre, usages Terra orphelins et frais hébergés non valorisés. Les 34 requêtes/922798 tokens/0,23 USD couvrent le travail repris, pas la seule relance ; nombre exact de recherches et latence Nora incomplets. Neuf usages non rattachés sur les deux tours, 0,186 USD estimé ; coût complet et rapprochement Analytics 0,84 USD journée restent incomplets. Aucune erreur de facturation fournisseur établie.
+
+Morris valide le [contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) et son séquencement. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Les anciens travaux allocation/WEB/FinOps conservent leurs décisions et réserves ; le nouveau découpage ne remplace pas les macro-jalons ML5. Lot A à préparer après GO Morris ; B/C planifiés ; N03 ON HOLD, R5 IN PROGRESS, ML5 OPEN, R6 NOT STARTED. Pas de modification runtime.
+
+> **Checkpoint historique 02/12/2026 — intégration en préparation.** Le candidat commun [96bf91fb](https://github.com/mcleland147/sfia-workspace/commit/96bf91fb3af7f9dc823cee18cbea37cd84d88a9a) conserve dictée et WEB reçus avec réserves, le service WEB direct et Luna-first validé pour DEV/RECETTE v0.2 admise. Allocation adaptative LIVE différée. La CI locale PASS et la mise à disposition RECETTE sont rapportées dans le [handoff](https://github.com/mcleland147/sfia-workspace/blob/f74e66b0417f3d01ee75263147d0487d0c723609/sfia-review-handoff/latest-chatgpt-review.md) ; réception RECETTE et CI distante à effectuer. Le cadrage et les gates de calibration/WEB OFF du 25–27/11 sont historiques lorsqu'ils contredisent ces décisions. R5 IN PROGRESS, ML5 OPEN, livraison 1 non acceptée globalement, R6 NOT STARTED, NO RELEASE, NOT ADOPTED.

 > **Checkpoint 27/11 :** le lot est intégré au socle et à la convergence OpenAI–Studio en trois macro-lots, désormais candidat RECETTE e8e6e069. [Bilan](../as-built/convergence-openai-studio/bilan-integre-20261127.md) · [PV T08](../../validation-qualite/recettes/recette-utilisateur-ml5-maintiplan-20261127.md) §5. Sol medium seul affiché sur 6 segments, 909844 tokens cumulés/40 requêtes/1,05 USD estimé, ~15 min ; Terra/Luna non observables, PARTIAL et statuts incohérents à diagnostiquer. Small correspond probablement au rebuild 341 tokens text-embedding-3-small. Pas de hausse de plafond, ni alternance imposée, ni collecte Admin/WEB. La trajectoire historique ci-dessous reste lisible ; diagnostic avant correction, puis rejeu.

diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md b/projects/sfia-studio-next/construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md
index e89b11b1..4b645c54 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md
@@ -1,17 +1,27 @@
 # SFIA Studio Next — Suivi des travaux ML5 : réalisation gouvernée, résultats et continuité

+## Checkpoint courant — 03/12/2026 : pause de qualification après N02
+
+Lot A (conduite, progression, terminaison) est construit sur `fix/next-cognitive-investigation-efficiency` au commit de code `f10b5b41` et servi en DEV pour revue. Ce n'est pas une acceptation Morris, ni le début des lots B ou C, ni une qualification intégrée. N01 et N02 reçus avec réserves ; diagnostic d'efficience accepté avec réserves. Le [contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) et la [décision Morris](../../governance/decisions/2026-12-03-efficience-investigations-cognitives.md) fixent la correction avant N03. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Le cadrage métier Intervenio reste actif. Réserves historiques L1/L2, C4-R01/R04, REAL et conditions propres de réception inchangées. Les tableaux du 02/12 ci-dessous sont historiques pour le checkpoint de campagne ; aucun nouveau delivery, aucune clôture ML5 ou réalisation externe autorisée.
+
 | Champ | Valeur |
 |---|---|
 | Date du checkpoint | 2 décembre 2026 |
 | Nature | Suivi opérationnel vivant, non normatif, D1 |
 | Périmètre | R5 / ML5 / Livraison 2 — trois lots : préparation, réalisation, résultats/qualification/continuité projet |
-| Etat courant | LOT 1 NOT ACCEPTED ; LOT 2 ACCEPTED IN DEV WITH DOCUMENTED RESERVES ; LOT 3 OPEN — C1–C3 IMPLEMENTED, C4 CORRECTIVE CANDIDATE PUBLISHED / UX GENERALLY ACCEPTED WITH RESIDUAL R04 / R01 OPEN, FINAL ACCEPTANCE PENDING ; INTEGRATED QUALIFICATION NOT STARTED / STRATEGY TO ARBITRATE ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; NOT ADOPTED |
+| Etat courant | LOT 1 NOT ACCEPTED ; LOT 2 ACCEPTED IN DEV WITH DOCUMENTED RESERVES ; LOT 3 OPEN / R01 CONFIRMED OPEN ET R04 OPEN — DEFERRED POUR RECETTE NOMINALE / FINAL ACCEPTANCE PENDING ; TECHNICAL PREQUALIFICATION COMPLETE WITH RESERVES / FUNCTIONAL CAMPAIGN AUTHORIZED — NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; NOT ADOPTED |
 | Autorité | Morris décide ; ChatGPT prépare/revoit ; Cursor construit et qualifie |
-| Statut | DOCUMENTED — candidat documentaire non mergé ; C4 correctif publié et revu ; R01/R04 ouverts, réception globale non prononcée ; préparation de qualification produit |
+| Statut | DOCUMENTED — candidat documentaire non mergé ; baseline produit intégrée #693 ; R01/R04 ouverts et différés, réception globale non prononcée ; préqualification terminée, recette fonctionnelle autorisée |
 | Base documentaire | Conception v0.21 dans le même commit documentaire ; historique v0.20 `7cd807f7bf6b9d2ba96614137a895965567f9301` ; historique v0.19 `5bedc99a1fbdc9ed4af04ce377686ad4dd12bf92` ; historique v0.18 `7356ee5c044169edf2d45f3bd7742aa82f7d9f21` ; historique v0.17 `ee20402aff8504f6b6e15024534842e2a485530d` ; historique v0.16 `9c93abc916c8db191d3127c8279bc0575ca99711` ; historique v0.15 `c475992ff56a3401606e3a25a21069c594f358eb` ; historique v0.14 `e5dbdca36f89b42e51c13647076af041dd817df2` ; historique v0.13 `f9223c898d2726ac9c218fff4082a24f0005be36` ; historique v0.12 `9d08db3c5f3ab3d3adce1260704816fe88ddcd88` ; historique v0.11 `717ea1f10b7aa7187d1badfdde2cd68e70f32e15` ; historique v0.10 `b65e92d8956981b9981da42e3948c4b19478fb0f` ; historique v0.9 `d83863b9e9c811c101696d4b12bd3fb755f3a059`, v0.8 `90e99438e5a8a2a1bebd66d55c8f4cc0033caf9f`, v0.7 `8f160c10a3dcb8f4f76ed5898792011dd9021c7a`, v0.6 `541c3185de840ac05a1b9392ebc018f9be287875`, v0.5 `04c3f57915ff4feda9bbb6fad58ba0d9b1b7c765` |

 Ce suivi consolide la trajectoire validée, les preuves historiques et l'état courant depuis le premier cycle du lot 1 de Livraison 2. Il ne remplace ni la [conception v0.21](convergence-realisation-gouvernee-et-resultats.md), ni la Roadmap, ni le contrat d'acceptation, ni le registre des 99 exigences ML5. Les travaux antérieurs de Livraison 1 et les cycles historiques ML5 sont des dépendances, pas un périmètre déclaré requalifié ici. Ce document ne constitue pas un prompt Cursor, une nouvelle doctrine ou un GO technique.

+## Addendum courant — préqualification et arbitrage métier du 02/12
+
+Le [handoff de préqualification](https://github.com/mcleland147/sfia-workspace/blob/6bb2e45909796e7a30b898fc4441d506f800be03/sfia-review-handoff/latest-chatgpt-review.md) confirme C4-R01 OPEN sur main a7942d3f : contrôle commun présent mais non raccordé aux deux surfaces, état de lecture mémorisé et projection périmée ; aucune fuite reproduite, aucun correctif. C4-R04 demeure non bloquant. Morris précise ensuite l'usage interne à un ou deux utilisateurs de confiance avec droits Git communs, compte Cursor commun et comptes Studio distincts. Il reporte la qualification approfondie de révocation, isolation, ACK-loss, double dispatch, STOP et reprise forcée, ainsi que les corrections et l'industrialisation non nécessaires au parcours nominal. La gravité technique historique et les conditions de fermeture restent tracées. Les mandats, droits et protections en place restent applicables.
+
+La recette Intervenio est autorisée sur le nominal N01–N08 selon les préconditions de chaque étape ; N06 sous mandat REAL spécifique au moment utile ; pas de lecture hors droits dans N07. Les résultats techniques historiques ne deviennent pas READY FOR REAL. Aucune réception finale L1/L2, clôture ML5 ou sortie R5 n'est acquise. [Dossier de qualification](../../validation-qualite/qualification-integree/dossier-qualification-integree.md) : notifier et référencer les anomalies, corriger les blocages réels selon décision, traiter le reste en backlog review en fin de recette.
+
 ## 1. Lecture immédiate — checkpoint

 | Lot / capacité | Etat | Prochaine preuve / décision |
@@ -665,7 +675,7 @@ Les publications produit et handoff ont été vérifiées indépendamment lors d

 | ID | Nature / gravité | État | Condition de sortie |
 |---|---|---|---|
-| C4-R01 | Fonctionnel / confidentialité, HIGH dans la revue initiale | PARTIAL PASS — OPEN | Un contrôle commun effectif dans Exécution et Résultats & preuves : identité projet/tentative/dépôt/chemin/commit, dernière projection de droits disponible, suppression du corps devenu non consultable, tests de changement de sélection et révocation. Pas de fuite reproduite lors de la revue. |
+| C4-R01 | Fonctionnel / confidentialité, HIGH dans la revue initiale | CONFIRMED OPEN — DEFERRED pour recette nominale (Morris, 02/12) | Un contrôle commun effectif dans Exécution et Résultats & preuves : identité projet/tentative/dépôt/chemin/commit, dernière projection de droits disponible, suppression du corps devenu non consultable, tests de changement de sélection et révocation. Pas de fuite reproduite. Condition de fermeture technique conservée, non prérequis à la recette nominale en contexte de droits communs/stables. |
 | C4-R02 | Confidentialité transitive | CLOSED AT DETERMINISTIC SCOPE | Préserver le test de chaîne longue, le replay, le stockage et l'indépendance des préparations ; réserves LIVE et historique distinctes. |
 | C4-R03 | UX — indentation | MORRIS VISUAL ACCEPTANCE | Acceptation de l'alignement horizontal confirmée par Morris le 02/12. Pas de nouvelle intervention hors régression démontrée. |
 | C4-R04 | UX — espacement vertical | OPEN — NON BLOQUANT | Réduire l'espace titre/carte conformément au contrat Figma ciblé. Préserver indentation, comportement et lisibilité ; cause à confirmer (hauteur minimale et espacements hérités). Aucun cycle autonome, décision Morris. |
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 15fea29c..555c270e 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,19 @@
+## delivery_id: DELIV-2026-12-03-STUDIO-NEXT-COGNITIVE-CONDUCT-EFFICIENCY
+
+- **date_local**: 2026-12-03 (Europe/Paris)
+- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. RECETTE non modifiée.
+- **branch**: `fix/next-cognitive-investigation-efficiency`
+- **base_main**: `d0544f44d8d9676dbe04682948f6daf90ec3a6a7`
+- **construction_sha**: `f10b5b412711d1ab917510fce33814639d0e78ac`
+- **web_tree**: `d1a1687dc9e9421cc11748f01f7f46ba9a923dca`
+- **build_id**: `PSb0F0xKqGWPIMg3zh9zc`
+- **schema_revision**: inchangé, `031`. Aucune migration.
+- **scope**: lot A seulement. Une limite technique de segment ne fabrique plus une qualification, une question `seg-boundary-remaining`, ni un travail restant. La continuation autonome ne repart que si le travail réel de Nora est encore ouvert. La suffisance cognitive n'est plus écrasée par la readiness du contrat. Une liste de travail explicitement vide peut clore le travail restant. La stagnation ignore les simples découvertes et les reformulations. Les lots B et C ne sont pas implémentés.
+- **preuves**: tests unitaires de conduite, suite unitaire hors échecs préexistants non liés, tests PostgreSQL cognitifs et d'autorité sur `sfia_next_e2e`. Build de production DEV. Aucun appel OpenAI, WEB LIVE ou Cursor REAL.
+- **reserves**: les objectifs 120 s / 360 s ne sont pas démontrés. Les réserves N01 et N02 restent ouvertes. N03 reste ON HOLD. Deux tests unitaires WEB et deux tests de source préexistants échouent sur cette baseline sans lien avec le lot A. NO RELEASE. NOT ADOPTED.
+- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
+- **note_sha**: le SHA de ce commit documentaire n'est pas inscrit ici. L'arbre web ci-dessus est celui du commit de construction. Le commit documentaire ne modifie pas `projects/sfia-studio-next/web`.
+
 ## delivery_id: DELIV-2026-12-03-STUDIO-NEXT-JOURNAL-RECONCILIATION

 - **date_local**: 2026-12-03 (Europe/Paris)
diff --git a/projects/sfia-studio-next/governance/decisions/2026-12-03-efficience-investigations-cognitives.md b/projects/sfia-studio-next/governance/decisions/2026-12-03-efficience-investigations-cognitives.md
new file mode 100644
index 00000000..51b21fa9
--- /dev/null
+++ b/projects/sfia-studio-next/governance/decisions/2026-12-03-efficience-investigations-cognitives.md
@@ -0,0 +1,26 @@
+# SFIA Studio Next — Arbitrage Morris : efficience des investigations cognitives
+
+Date : 03/12/2026, Europe/Paris. Autorité : Morris. **VALIDATED IN CONTENT BY MORRIS — GO D2 DOCUMENTAIRE / NO BUILD GO**.
+
+Sources : [diagnostic FULL](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md), [rapport N02](../../validation-qualite/qualification-integree/rapport-qualification-n02-20261203.md), [contrat v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md), [SEM-01–08](2026-11-12-qualification-semantique-nora-mobilisation-capacites.md). Produit main d0544f44d8d9676dbe04682948f6daf90ec3a6a7 ; base documentaire 2cdf9ddc1491f2e3a3f1b8a7a91b6c30178127c1, non mergée.
+
+## Arbitrages validés
+
+Morris accepte le diagnostic avec réserves, retient les causes démontrées et conserve les incertitudes. N02 accepté avec réserves ; N03 en attente jusqu'à réception des corrections. Aucune réserve N01 ou MP-14/15/16 fermée.
+
+- Séparer suffisance cognitive et readiness contractuelle, préserver droits et préconditions au point d'effet.
+- Préserver continuation autonome sans question métier fabriquée à une frontière technique.
+- Qualifier progression par acquis utiles, pas accumulation d'activité.
+- Consolider conservation des preuves et réutilisation, sans interdire relecture justifiée.
+- Maintenir protections et corriger FinOps (filiation, métriques, coûts connus/inconnus) ; pas de hausse budgets, changement modèle par défaut, bridage arbitraire ou moteur concurrent.
+- Remplacer le delivery unique initialement proposé par trois lots distincts et séquentiels sous mandats SFIA v2.6 séparés et profil Critical : A conduite/progression/terminaison, B consultation/réutilisation/provenance, C observabilité/FinOps. Revue et gate entre lots ; qualification intégrée DEV après C. Trois lots internes ML5, pas trois macro-jalons.
+- Objectifs indicatifs : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable ; aucune limite d'exécution ou SLA.
+- Publication du candidat DEV à chaque delivery sous autorisation Git bornée dans son mandat, SHA/arbre web/build vérifiés, plus Review Handoff FULL. Aucun GO PR/merge/promotion implicite.
+
+## Mandat et suite
+
+ChatGPT publie directement la documentation validée avant Cursor, sur branche documentaire candidate existante. Contrat lié = source détaillée ; synchroniser contrats canoniques et suivis utiles. Vision, SEF et décision SEM inchangés. Aucun delivery anticipé dans Delivery History.
+
+Aucun mandat Cursor à produire maintenant. Morris donnera ensuite le GO de préparation du mandat A. B et C dépendent des revues/gates respectifs. Pas de nouveau LIVE, migration, modification code/DB/CI, PR, merge, cutover, promotion ou adoption.
+
+R5 IN PROGRESS / ML5 OPEN / N03 ON HOLD / R6 NOT STARTED / NO RELEASE / NOT ADOPTED.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 981061f8..d1d1abf2 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,98 @@
 # SFIA Studio Next — Living Roadmap

-## ÉTAT COURANT — 2 DÉCEMBRE 2026 : candidat commun ML5 publié, intégration en préparation
+## ÉTAT COURANT — 3 DÉCEMBRE 2026 : lot A construit, revue en attente
+
+**Nature :** delivery du lot A uniquement. Le code est publié pour revue. Morris n'a pas accepté le lot. Les lots B et C ne sont pas commencés. Qualification intégrée DEV après C. Pas de LIVE, pas de RECETTE, pas de release.
+
+| Contrôle | État courant |
+|---|---|
+| Branche | `fix/next-cognitive-investigation-efficiency` depuis main d0544f44 |
+| Construction | `f10b5b412711d1ab917510fce33814639d0e78ac` |
+| Arbre web | `d1a1687dc9e9421cc11748f01f7f46ba9a923dca` |
+| Build DEV | `PSb0F0xKqGWPIMg3zh9zc` |
+| Lot A | Implémenté, preuves déterministes, en attente de revue |
+| Lot B / Lot C | Non commencés |
+| N01 / N02 | Réserves maintenues |
+| N03 | ON HOLD |
+| Trajectoire | R5 IN PROGRESS / ML5 OPEN / NO RELEASE / NOT ADOPTED |
+
+Le checkpoint documentaire ci-dessous reste l'état validé avant ce delivery.
+
+## ÉTAT HISTORIQUE — 3 DÉCEMBRE 2026 : contrat d'efficience validé, trois lots séquentiels
+
+**Nature :** GO D2 Morris, conception validée en contenu et synchronisation documentaire sur branche candidate, sans code ni preuve anticipée. [Décision](decisions/2026-12-03-efficience-investigations-cognitives.md) · [contrat v1.0](../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) · [Diagnostic](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md).
+
+| Contrôle | État courant |
+|---|---|
+| Produit | main d0544f44 / PR #694 intégrée ; candidat RECETTE 50c4bce3 ; état local NON OBSERVÉ directement |
+| N01 / N02 | ACCEPTED WITH RESERVES ; aucune réserve close, pas de reprise rétroactive |
+| Diagnostic | ACCEPTED WITH RESERVES ; causes retenues, incertitudes maintenues |
+| Lot A | Conduite, progression, terminaison — READY FOR MANDATE PREPARATION, GO Morris attendu |
+| Lot B | Consultations, réutilisation, provenance — PLANNED, dépend revue/gate A |
+| Lot C | Observabilité, FinOps — PLANNED, dépend revue/gate B |
+| Intégration | Qualification commune DEV après C, code candidat publié à chaque lot sous GO Git borné + FULL handoff |
+| Cibles | WEB ciblé 120 s ; Git approfondi 360 s à qualité comparable, indicatifs et non limites runtime |
+| Suite | RECETTE et intégration Git sous gates distincts ; N03 ON HOLD jusqu'à réception et décision Morris ; N04–N08 NOT RUN |
+| Trajectoire | R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / V01–V12 DEFERRED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED |
+
+Le checkpoint précédent reste historique. Aucun mandat Cursor généré par cette publication ; aucun nouveau delivery. La branche documentaire reste non mergée et distincte de la baseline produit.
+
+---
+
+## ÉTAT HISTORIQUE — 3 DÉCEMBRE 2026 : N02 reçu avec réserves, diagnostic d'efficience requis
+
+**Nature :** actualisation factuelle sous GO D1 Morris du 03/12, branche documentaire candidate, aucune modification normative ni clôture de jalon.
+
+| Contrôle | État courant |
+|---|---|
+| Git produit | main d0544f44d8d9676dbe04682948f6daf90ec3a6a7, PR #694 intégrée, candidat reçu 50c4bce3 ; CI post-merge SUCCESS ; pas de nouveau delivery. |
+| N01 | ACCEPTED WITH RESERVES, macro-lot intégré, sept réserves ouvertes ; pas de reconsolidation rétroactive d'Intervenio. |
+| N02 | ACCEPTED WITH RESERVES BY MORRIS — cadrage, continuité, Journal et dossier v1 favorables ; investigation WEB utile après relance, activité de consultation limitée ; incident d'efficience. Cycle métier Cadrage reste actif. |
+| Mesures | N02-07 : ~10 min, 34 requêtes, 5 segments, 922798 tokens cumulés cache inclus, 0,23 USD estimé. OpenAI RECETTE 0,84 USD journée UTC, pas un coût isolé. Précédent Git MaintiPlan T08 documenté ; cause commune non établie. |
+| Suite | DIAGNOSTIC REQUIRED BEFORE N03 — préparer un mandat Cursor distinct, lecture seule sur traces/code existants, puis arbitrage correction/continuation. Aucun GO technique nouveau, aucune recherche LIVE supplémentaire. |
+| Trajectoire | R5 IN PROGRESS / ML5 OPEN / réceptions globales L1/L2 restantes / FUNCTIONAL CAMPAIGN IN PROGRESS / N03–N08 NOT RUN / V01–V12 DEFERRED / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED. |
+
+Sources : [cahier v0.6](../validation-qualite/qualification-integree/dossier-qualification-integree.md), [préparation v0.7](../validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md), [rapport N02 v1.0](../validation-qualite/qualification-integree/rapport-qualification-n02-20261203.md). La branche documentaire reste non mergée. Les gates REAL ultérieurs restent distincts. Aucune adoption.
+
+---
+
+## ÉTAT HISTORIQUE — 3 DÉCEMBRE 2026 : N01 intégré avec réserves, reprise N02 préparée
+
+**Nature :** actualisation factuelle sous GO D1 Morris du 03/12, publication documentaire candidate. Préserve les instantanés historiques et les décisions de gouvernance ; aucun nouveau gate de clôture ML5/R5/R6, changement de doctrine, promotion ou adoption.
+
+| Contrôle | État courant |
+|---|---|
+| Git | [PR #694 mergée](https://github.com/mcleland147/sfia-workspace/pull/694) à 10:43:36 Europe/Paris ; main d0544f44d8d9676dbe04682948f6daf90ec3a6a7, candidat 50c4bce322f8bdd7879dd504a0dc7873ce88ec4b ; arbre web bc75374facbe1538386b27f1564b414238e2d02b et arbre dépôt identiques. |
+| CI | [Next pré-merge](https://github.com/mcleland147/sfia-workspace/actions/runs/47077234130) SUCCESS, [historique pré-merge](https://github.com/mcleland147/sfia-workspace/actions/runs/47077234218) SUCCESS avec validation lourde SKIPPED ; [Next post-merge](https://github.com/mcleland147/sfia-workspace/actions/runs/47078884937) SUCCESS, historique NOT TRIGGERED. CI synthétique, pas preuve LIVE/REAL métier. |
+| Réception et corrections | N01 Intervenio ACCEPTED WITH RESERVES ; diagnostic, trois deliveries, Equipéo exploratoire, hiérarchie et révisions LIVE observées, protections PG ciblées et corrections UX. Morris accepte le lot DEV/RECETTE avec réserves et décide l'intégration sans nouvelle campagne DEV complète. Sept réserves N01 ouvertes, aucune régression nouvelle identifiée. [Rapport N01](../validation-qualite/qualification-integree/rapport-travaux-n01-20261203.md). |
+| Runtimes | DEV :3100 source 50c4bce3 build QdA8TtkSPo4b5L2_cuWe3, RECETTE :3200 même source build AuNZFsWq4nk3_01OOf6mV, PG distincts :5433/:5434, schéma 031, aucune migration, aucun redémarrage post-merge. SHA servi distinct de main mais arbre identique. Identités et smoke rapportés dans le [handoff post-merge](https://github.com/mcleland147/sfia-workspace/blob/71fb75c259f8159b06a7d591602b00a09599ec5b/sfia-review-handoff/latest-chatgpt-review.md) ; branche candidate conservée pour worktree DEV actif. |
+| Continuité | Intervenio préservé (9 messages, 2 sujets actifs, 3 acquis) ; aucune reconsolidation rétroactive. POST-MERGE COMPLETE WITH RESERVES, vérifié par ChatGPT sur Git/CI. |
+| Réserves | Sept réserves N01 et historiques conservées, traitement selon impact concret puis backlog review. Allocation Luna→Terra observée à titre informatif, pas de clôture de la réserve adaptative LIVE. Aucun hardening préalable. |
+| Trajectoire | R5 IN PROGRESS / ML5 OPEN / réceptions globales L1/L2 restantes / FUNCTIONAL CAMPAIGN IN PROGRESS / N01 ACCEPTED WITH RESERVES / N02 READY TO RESUME — NOT RUN / N03–N08 NOT RUN / V01–V12 DEFERRED / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED. |
+
+**Capacité suivante :** reprendre Intervenio N02 en RECETTE, investigation et cadrage durable, sans rejouer N01 ni recréer le projet. Puis N03–N08 au fil du [cahier de campagne v0.5](../validation-qualite/qualification-integree/dossier-qualification-integree.md), avec [dossier de préparation v0.6](../validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md) et [historique des livraisons](../construction/delivery-history.md). N06 reste sous GO REAL distinct ; aucune adoption anticipée. La branche documentaire n'est pas mergée. Les états du 02/12 ci-dessous sont historiques.
+
+---
+
+## ÉTAT HISTORIQUE — 2 DÉCEMBRE 2026 : candidat commun intégré, préqualification terminée, recette fonctionnelle autorisée
+
+**Nature :** actualisation factuelle et arbitrage de priorité métier exprimé par Morris le 02/12, publication documentaire candidate. Aucun nouveau gate de clôture ou promotion.
+
+| Contrôle | État courant |
+|---|---|
+| Git | [PR #693 mergée](https://github.com/mcleland147/sfia-workspace/pull/693), main@a7942d3f, arbre web 1d12ea55 identique au candidat reçu ; [CI Next post-merge SUCCESS](https://github.com/mcleland147/sfia-workspace/actions/runs/46967691578), workflow historique non déclenché par filtre de chemins. |
+| Réception commune | Dictée et WEB ACCEPTED WITH RESERVES DEV/RECETTE ; Luna-first VALIDATED BY MORRIS ; allocation adaptative LIVE DEFERRED ; aucun nouveau release. |
+| Runtimes | DEV :3100 build F2GKiDdPSqTZ-XkS-yErF, RECETTE :3200 build 9Hkl2KTHJt0bSyDsjtCx3, source a7942d3f, PG 031, isolation rapportée intacte. |
+| Préqualification technique | COMPLETE WITH RESERVES ; [handoff](https://github.com/mcleland147/sfia-workspace/blob/6bb2e45909796e7a30b898fc4441d506f800be03/sfia-review-handoff/latest-chatgpt-review.md) ; 36/36 CI Vitest après reprise du test de session, 39/39 ressources cognitives rapportés ; six suites NOT RUN ; C4-R01 CONFIRMED OPEN, aucune fuite reproduite ; ancien checkout shallow non bloquant. |
+| Arbitrage Morris | Recette fonctionnelle nominale sur Intervenio, outil interne à un ou deux utilisateurs de confiance aux droits communs. Réserves C4-R01/R04, tests de défaillance/concurrence/révocation et industrialisation approfondie reportés ; protections et mandats applicables conservés. Gestion des anomalies selon impact concret, backlog review en fin de recette. |
+| Gates antérieurs | Clôture ML4 avec réserves, Gate C accepté avec réserves et GO construction ML5 du 23/11 consignés dans le registre ML5 sur main ; aucune nouvelle acceptation du fait de cette mise à jour. |
+| Trajectoire | R5 IN PROGRESS / ML5 OPEN / L1 et L2 réceptions globales restantes / FUNCTIONAL CAMPAIGN AUTHORIZED — USER NOT RUN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED. |
+
+**Capacité suivante :** démarrer Intervenio N01 en RECETTE, suivre N01–N08 naturellement, préserver les décisions humaines et les mandats avant les effets externes. Traiter les anomalies bloquantes réellement rencontrées, tracer les dégradations et risques reportés, arbitrer le backlog après recette. Aucun macro-lot de hardening préalable. [Dossier de préparation v0.5](../validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md) ; [dossier de qualification v0.2](../validation-qualite/qualification-integree/dossier-qualification-integree.md) ; [cadrage usage](../cadrage/vision-produit.md). Les réserves et preuves historiques ci-dessous restent conservées.
+
+---
+
+## CHECKPOINT HISTORIQUE — 2 DÉCEMBRE 2026 : candidat commun ML5 publié, intégration en préparation

 **Nature :** actualisation factuelle du bloc proposé dans le [Review Handoff](https://github.com/mcleland147/sfia-workspace/blob/f74e66b0417f3d01ee75263147d0487d0c723609/sfia-review-handoff/latest-chatgpt-review.md), sur mandat documentaire Morris du 02/12. Les instantanés antérieurs restent intacts. Aucun nouveau arbitrage Gate C, clôture ML5/R5/R6, promotion ou adoption.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md
index a75f94cd..48bfd019 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md
@@ -1,21 +1,114 @@
 # SFIA Studio Next — Dossier de préparation à la qualification intégrée

+## Checkpoint courant — 03/12/2026 : contrat d'efficience validé
+
+Diagnostic accepté avec réserves, [handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md). Durées rapportées : N02-06 92 s, N02-07 438 s, MaintiPlan T08 13 min 34 s ; dossier interne v1 68 s. Continuation synthétique démontrée, recherches Terra répétées, charge cumulée distincte d'une fenêtre, usages Terra orphelins et frais hébergés non valorisés. Les 34 requêtes/922798 tokens/0,23 USD couvrent le travail repris, pas la seule relance ; nombre exact de recherches et latence Nora incomplets. Neuf usages non rattachés sur les deux tours, 0,186 USD estimé ; coût complet et rapprochement Analytics 0,84 USD journée restent incomplets. Aucune erreur de facturation fournisseur établie.
+
+Le [contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) et la [décision Morris](../../governance/decisions/2026-12-03-efficience-investigations-cognitives.md) fixent les exigences et le corpus Q01–Q14. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Chaque lot livre code, tests, documentation as-built, SHA/arbre/build DEV et preuves avant la revue. Les cibles sont évaluées à qualité comparable, non des SLA. Qualification LIVE bornée et cutover RECETTE seulement sous GO distinct. N03 reste en attente ; N01 et ses sept réserves, MP-14/15/16 et autres réserves historiques maintenues. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NOT ADOPTED.
+
 | Champ | Valeur |
 |---|---|
-| Date | 2 décembre 2026 |
-| Version documentaire | v0.3 — checkpoint factuel de reprise, non normatif |
-| Statut | DOCUMENTED / CANDIDATE — STRATEGY TO ARBITRATE / NO QUALIFICATION GO |
+| Date | 3 décembre 2026 |
+| Version documentaire | v0.8 — contrat d'efficience validé, trois lots séquentiels à préparer |
+| Statut | DOCUMENTED / TECHNICAL PREQUALIFICATION COMPLETE WITH RESERVES / FUNCTIONAL CAMPAIGN IN PROGRESS / N01 ACCEPTED WITH RESERVES / POST-MERGE COMPLETE WITH RESERVES / N02 ACCEPTED WITH RESERVES / DIAGNOSTIC ACCEPTED WITH RESERVES / CORRECTIVE LOTS PLANNED / N03 ON HOLD |
 | Périmètre | ML1–ML5, ML4B/C/D, sortie R5 et préparation R6 ; Studio Next exclusivement |
 | Autorités | Morris décide ; ChatGPT analyse et prépare ; Cursor exécute les contrats autorisés |
-| Mandat | GO Morris du 02/12 : publier ce dossier de préparation et consolider les deux documents ML5 existants ; aucune décision de stratégie ni modification produit |
-| Branche documentaire / base | docs/next-openai-studio-convergence-20261126 / 7cd807f7bf6b9d2ba96614137a895965567f9301 |
-| Main observé | 997897fd7cf914771e7d08e8030dc7123fab7d25 |
-| Produit ML5 observé | d265611b19508401df2f53b9808bb6dc04ba4c82 |
-| Handoff courant observé | b99d942cea8b39341a68b115fd3e3f375f88fbbc |
+| Mandat | GO Morris 02/12 historique : recette nominale. GO 03/12 : réception N01 et macro-lot, DEV/RECETTE avec réserves, PR #694/CI et merge consommés ; capitalisation D1 des documents de campagne et rapport N01 sur branche dédiée. GO D1 complémentaire du 03/12 : capitalisation N02 avant diagnostic distinct. Aucun nouveau delivery, mandat technique, GO REAL externe, clôture R5 ou promotion. |
+| Branche documentaire / base | docs/next-integrated-qualification, créée depuis a7942d3f ; produit intégré d0544f44, réconciliation des sources documentaires factuelles, pas de merge documentaire dans ce mandat. |
+| Main observé | d0544f44d8d9676dbe04682948f6daf90ec3a6a7 (PR #694 mergée) |
+| Produit ML5 observé | candidat 50c4bce322f8bdd7879dd504a0dc7873ce88ec4b, arbre web bc75374facbe1538386b27f1564b414238e2d02b identique à main d0544f44 |
+| Handoff courant observé | 71fb75c259f8159b06a7d591602b00a09599ec5b / blob 6bbd11fbcc33c062cb7f3304085fecfde6cdb6e5 |
 | Environnement local | NON OBSERVÉ ; aucun test, navigateur ou runtime exécuté dans ce mandat documentaire |
 | Versioning | 0.0.0-dev / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED |

-## Checkpoint 02/12/2026
+## Checkpoint historique v0.7 — 03/12/2026 : réception N02 et réserve d'efficience
+
+Le [cahier opérationnel v0.6](dossier-qualification-integree.md) et le [rapport N02 v1.0](rapport-qualification-n02-20261203.md) capitalisent les sept observations. N02 ACCEPTED WITH RESERVES BY MORRIS : ouverture du cadrage, investigation métier, Journal, challenge, point ouvert et dossier v1 favorables ; WEB abouti partiellement après relance. La latence de ~10 min pour la relance ciblée (34 requêtes, 5 segments, 922798 tokens, 0,23 USD estimé) est insatisfaisante. OpenAI Analytics 0,84 USD journée du 03/12 UTC pour RECETTE, non attribuable au seul travail. Couverture coûts WEB et modèle, terminaison, répétitions et chemin critique à diagnostiquer. Rapprocher du [PV MaintiPlan T08](../recettes/recette-utilisateur-ml5-maintiplan-20261127.md) : ~15 min, 40 requêtes, 6 segments, 909844 tokens, 1,05 USD estimé ; aucune cause commune démontrée.
+
+**Suite :** préparation avec Morris du mandat Cursor read-only distinct, diagnostic avant N03, puis arbitrage de correction et preuves. Pas de nouveau LIVE, code, migration ou changement de politique autorisé par cette capitalisation. Les contrats allocation/WEB/FinOps et sémantique restent applicables. Pas de reprise rétroactive des données Intervenio, sept réserves N01 ouvertes, N03–N08 NOT RUN. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.
+
+## Checkpoint historique v0.6 — 03/12/2026, après intégration du macro-lot N01
+
+Le [dossier de qualification v0.5](dossier-qualification-integree.md) reste le cahier opérationnel N01–N08 et le journal de campagne. Le [rapport de travaux N01 v1.0](rapport-travaux-n01-20261203.md) est la capitalisation autonome des observations, correctifs, arbitrages, validations et réserves. Ce dossier de préparation conserve la synthèse de construction et les références historiques ; il ne crée ni campagne concurrente ni nouvelle doctrine.
+
+| Contrôle | État au 03/12 |
+|---|---|
+| Réception N01 | Intervenio ACCEPTED WITH RESERVES. Diagnostic, trois deliveries, Equipéo exploratoire en DEV, finalisation et réception DEV/RECETTE avec réserves. Sept réserves N01 maintenues ; pas de nouveau retest complet. |
+| Intégration | [PR #694](https://github.com/mcleland147/sfia-workspace/pull/694) MERGED à 10:43:36 ; main d0544f44, candidat reçu 50c4bce3 ; arbre complet et web identiques ; [CI Next post-merge](https://github.com/mcleland147/sfia-workspace/actions/runs/47078884937) SUCCESS, historique NOT TRIGGERED. |
+| Environnements | DEV :3100 source 50c4bce3 build QdA8TtkSPo4b5L2_cuWe3 PID 85423, RECETTE :3200 même source build AuNZFsWq4nk3_01OOf6mV PID 96312 ; PG distincts :5433/:5434, schéma 031, aucune migration, aucun redémarrage post-merge ; identités/DB rapportées, non observées directement par ChatGPT. |
+| Intervenio | Projet proj_5144a000-c54d-4d8d-bca0-0ee80178c1b0, préparation prep_a6c8a7b2-fa91-4a62-9ebc-faffbe10f41b ATTACHED, fil conv_c1b3fe4e-1553-4fd7-afdd-c343a6541155, 9 messages, 2 sujets actifs, 3 acquis ; conservé, pas de reconsolidation. |
+| Preuve de sortie | [Handoff Cycle 14](https://github.com/mcleland147/sfia-workspace/blob/71fb75c259f8159b06a7d591602b00a09599ec5b/sfia-review-handoff/latest-chatgpt-review.md), commit mono-fichier et Git/CI directement vérifiés ; POST-MERGE COMPLETE WITH RESERVES. |
+| Suite | N02 READY TO RESUME — NOT RUN ; N03–N08 NOT RUN ; V01–V12 DEFERRED. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED. |
+
+**Arbitrage courant :** reprendre le parcours N02 dans le même Intervenio en RECETTE, sans refaire N01 ni lancer de hardening préalable. Les réserves de N01 et celles antérieures demeurent ouvertes, à qualifier selon impact réel pendant la suite, puis à la backlog review. N02–N04 restent des travaux internes/cognitifs ; pas de réalisation externe avant contrat N05 et GO REAL distinct N06. Les snapshots ci-dessous restent historiques et ne décrivent pas la baseline actuelle.
+
+---
+
+## Checkpoint historique — 02/12/2026, préqualification terminée et démarrage de la recette fonctionnelle
+
+**Arbitrage Morris du 02/12/2026 — recette fonctionnelle nominale :** SFIA Studio est actuellement un outil interne utilisé par Morris et éventuellement un second utilisateur de confiance, chacun avec son compte et son environnement Studio, travaillant sur les mêmes projets/dépôts avec des droits Git équivalents et le même compte Cursor. Le besoin n'est ni un SaaS commercialisé ni un cloisonnement confidentiel entre ces deux personnes. Qualifier d'abord la valeur produit et le parcours utilisateur de bout en bout ; les scénarios de révocation, d'isolation avancée, de concurrence, de double dispatch, de perte d'ACK et de défaillance/reprise technique forcée, ainsi que l'industrialisation complémentaire, sont reportés à un besoin ultérieur et à la revue du backlog. Ce report ne ferme aucun écart et ne désactive aucune protection existante. Les comptes distincts, droits effectifs, contrats/autorisation du Pilote, secrets, intégrité, isolation des lanes et limites des effets externes restent applicables. Aucune nouvelle capacité de partage, modification de politique d'accès ou architecture n'est décidée.
+
+### Résultat de la préqualification technique (22:55 Europe/Paris)
+
+Source : [Review Handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/6bb2e45909796e7a30b898fc4441d506f800be03/sfia-review-handoff/latest-chatgpt-review.md), commit mono-fichier vérifié, parent 569e9d47, blob 8793df6b765ddfdf0ca7658f60fa2addc38d9b21. Rapport et code revus par ChatGPT ; tests et identités locales rapportés par Cursor, non réexécutés par ChatGPT. Le handoff reste la preuve historique du cycle et n'est pas réécrit par la décision suivante.
+
+| Objet | Constat et limite |
+|---|---|
+| Baseline | main a7942d3f / web 1d12ea55, [CI Next post-merge SUCCESS](https://github.com/mcleland147/sfia-workspace/actions/runs/46967691578) ; branche documentaire 666abc8f au moment du cycle, aucun code modifié. |
+| Runtime | DEV :3100 PID 76900 / build F2GKiDdPSqTZ-XkS-yErF / 239 projets, 15 pilotes ; RECETTE :3200 PID 76712 / build 9Hkl2KTHJt0bSyDsjtCx3 / 32 projets, 170 pilotes ; schéma 031 et même source, données/processus inchangés rapportés. |
+| Isolation | PG synthétique :5436, conteneur existant conservé ; aucune suite sur :5433/:5434, aucun appel LIVE/REAL, aucune confirmation Oui. |
+| CI Vitest | 36/36 rapportés au total : premier passage 35/36, échec CI_SESSION_SECRET dû à l'environnement nettoyé ; seul test de session rejoué avec secret synthétique prévu, PASS. Ce n'est pas un run intégral vert du premier coup. |
+| Ressources cognitives | 39/39 unitaires rapportés, sans émission ; politique test distincte de LIVE. |
+| Suites NOT RUN | ml5-technical-contract.test.ts et cinq suites PG : ml5-contract-authority-requalification, ml5-cursor-dispatch, ml5-continuity-raccordement, ml5-cognitive-failure-continuity, ml5-c4-triple-restitution. Gate historique cible sfia_next_e2e sur :5433 incompatible avec la cible CI :5436 imposée au cycle ; aucun PASS ancien transposé au SHA courant. |
+| C4-R01 | CONFIRMED OPEN : module held-production-access non raccordé aux deux surfaces, corps mémorisé/retour tardif après changement de droits, instantané selectedAttempt périmé ; nouvelle lecture serveur soumise au gate. Deux tests du module PASS, pas de test de fermeture composant, aucune fuite reproduite. Sévérité technique initiale HIGH conservée, impact métier actuel faible au regard du modèle d'usage. |
+| Git local | Checkout main historique 4b1a0580 non déplacé ; 35 frontières shallow rapportées. Comparaison distante : a7942d3f est 1 737 commits en avance, zéro commit propre au SHA local, ancêtre commun 4b1a0580. Pas de divergence réelle des SHA ; maintenance non bloquante. |
+| Verdict du cycle | READY WITH RESERVES ; N01–N04 engageables sans réalisation externe, N05 préparation sans Oui, N06 NOT READY au périmètre technique alors demandé, lecture de production N07 bloquée par C4-R01 selon le contrat initial. N08 et variantes non exercées restent non prouvées. Toutes les étapes utilisateur NOT RUN. |
+
+### Décision postérieure au rapport — effet sur la campagne
+
+Morris arbitre explicitement, après explication de C4-R01 et des risques, une **recette fonctionnelle nominale** ; il ne demande pas le lot correctif/industrialisation préalable proposé par ChatGPT. Les blocages du rapport initial liés à la qualification approfondie sont levés **pour le parcours nominal dans le contexte autorisé**, pas en tant que verdict technique ni READY FOR REAL général. C4-R01/C4-R04 restent OPEN, non prérequis à la recette nominale. N06 reste non exécutée, autorisable seulement au moment utile sur un dépôt de test approuvé, contrat inspecté et autorisé, workspace et droits effectifs ; pas de GO REAL automatique. N07 nominale peut consulter les productions dont les droits sont effectivement établis après N06 ; pas de scénario de révocation forcé. N08 après N06/N07. N01–N04 autorisées en RECETTE avec créations, documents, décisions et appels cognitifs normaux ; pas de réalisation externe à ces étapes.
+
+| Réserve / sujet | Traitement décidé pour cette recette |
+|---|---|
+| C4-R01, C4-R04 | OPEN / DEFERRED ; pas de chantier préalable. Revoir au backlog si impact observé ou besoin futur. |
+| Double dispatch, ACK-loss, STOP, reprise forcée, permissions avancées | Preuves complémentaires différées ; protections actuelles conservées ; les incidents réels restent à traiter selon leur impact. |
+| Suites historiques et diagnostics TypeScript / quatre échecs triple restitution historiques | NOT RUN ou historique non requalifié ; pas de migration de harness ni campagne de réexécution préalable ; qualifier si anomalie nominale ou besoin ultérieur. |
+| Checkout local shallow | Maintenance différée ; sans reset ni déplacement forcé. |
+| Dictée MP06/MP07, WEB mixte/confidentialité/FinOps, cookies, allocation adaptative LIVE | Réserves existantes conservées ; pas de nouvelle qualification spécialisée obligatoire. |
+| ML5 L1/L2 et réceptions globales | Toujours ouvertes ; vérifier le service effectivement rendu pendant Intervenio, sans les solder par la préqualification. |
+
+Le [dossier de qualification](dossier-qualification-integree.md) porte désormais le mode opératoire nominal, les résultats attendus, la gestion des anomalies et la revue du backlog à la fin de la recette. Les variantes V01–V12 restent une réserve de couverture, non une liste obligatoire de tests. Les preuves existantes gardent leur portée et leurs limites.
+
+**Suite autorisée :** démarrer N01 en RECETTE sur la baseline a7942d3f après connexion et vérification de l'environnement. Les effets externes ultérieurs restent soumis au mandat applicable. Aucun nouveau cycle Cursor avant un besoin concret de correction/qualification. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / NOT ADOPTED.
+
+---
+
+## Checkpoint historique — 02/12/2026, reprise après PR #693
+
+**Verdict factuel : COMMON RECETTE ACCEPTED WITH RESERVES / PR #693 MERGED / POST-MERGE CI PASS / DEV AND RECETTE ALIGNED (rapport Cursor) / R5 IN PROGRESS / ML5 OPEN / QUALIFICATION INTÉGRÉE NOT STARTED / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.** Le GO de reprise et de consolidation documentaire ne vaut pas validation d'une stratégie détaillée ni lancement de qualification.
+
+La version v0.3 intégrée à main (blob `a75f94cd5c613fa4b9fccb2ff5a64c90304e8011`) est conservée comme base de cette consolidation. Les checkpoints historiques, les preuves par candidat et les statuts historiques du corps du document restent des traces datées. En cas d'écart, le checkpoint courant v0.5 et le dossier de qualification v0.2 priment pour l'état et la trajectoire de recette.
+
+| Objet | État vérifié / limite |
+|---|---|
+| Réception | Morris accepte explicitement le 02/12 le candidat commun RECETTE `96bf91fb` : dictée, WEB et Luna-first, avec les réserves existantes ; GO MERGE PR #693 distinct. |
+| Git | [PR #693](https://github.com/mcleland147/sfia-workspace/pull/693) mergée à 21:49:57 Europe/Paris ; [merge a7942d3f](https://github.com/mcleland147/sfia-workspace/commit/a7942d3ffb3374069dc6a2c6b813c68cf29c601b), parents `6042d4ff` et `d2a8325f`. Arbre web identique au candidat reçu : `1d12ea55efeb59f5599e0473a39ed33ca1f7815e`. |
+| CI | Pré-merge : [historique SUCCESS](https://github.com/mcleland147/sfia-workspace/actions/runs/46964407142) (build hors périmètre ignoré) et [Next SUCCESS](https://github.com/mcleland147/sfia-workspace/actions/runs/46964407152). [Next post-merge SUCCESS](https://github.com/mcleland147/sfia-workspace/actions/runs/46967691578) sur a7942d3f ; CI historique non déclenchée par filtre de chemins. CI déterministe/navigateur ≠ réception globale. |
+| DEV | Rapport post-merge : port 3100, build `F2GKiDdPSqTZ-XkS-yErF`, source a7942d3f, PG sfia_next_dev:5433, schéma 031, 239 projets / 15 pilotes ; OpenAI et WEB LIVE, Cursor/GitHub SCRIPTED ; composer observé sans envoi. |
+| RECETTE | Rapport post-merge : port 3200, build `9Hkl2KTHJt0bSyDsjtCx3`, source a7942d3f, PG sfia_next_recette_ml4:5434, schéma 031, 32 projets / 170 pilotes ; OpenAI/WEB/Cursor LIVE, GitHub REAL mutations documentaires ; page d'accès observée, composer authentifié NON OBSERVÉ lors du smoke post-merge. |
+| Allocation | Luna medium initial sous v0.2 admise, DEV et RECETTE qualifiée. Service WEB Responses direct sur Terra medium, query-only, admissions propres. Terra et Sol disponibles selon politique ; allocation adaptative LIVE différée. |
+| Réserves | MP06/MP07 non clos, fidélité/confort dictée ; couverture FinOps WEB partielle, G-WEB-MIXED et confidentialité absolue non prouvés ; allocation adaptative LIVE non démontrée ; cookies sur même hôte. Les autres réserves ML1–ML5 ne sont pas soldées par cette PR. |
+| État local | NON OBSERVÉ directement. Checkout historique main rapporté à `4b1a0580`, non réaligné ; GitHub compare ce SHA à a7942d3f : 1 737 commits de retard, zéro commit propre, ancêtre commun 4b1a0580. Le rapport local disant non-ancêtre est contradictoire avec Git distant : vérifier refs, historique accessible et worktree avant toute action, sans reset forcé. Cleanup différé ; références de rollback conservées. |
+
+Source primaire : [Review Handoff post-merge](https://github.com/mcleland147/sfia-workspace/blob/569e9d470bf500efc661d0b364c24d09aab1b151/sfia-review-handoff/latest-chatgpt-review.md), vérifié sur Git. Les identités runtime, datasets et smoke tests sont rapportés par Cursor, non réexécutés dans ce mandat D1.
+
+**Réconciliation documentaire à poursuivre dans le même lot de préparation :** la Roadmap main et l'historique de livraison précèdent encore la réception/merge définitifs. Le registre ML5 est désormais lisible sur main (blob `aef3e28ddd0bf2028c8f0e48b30f0b9a42808163`) et consigne la décision Morris du 23/11 : clôture ML4 avec réserves, Gate C accepté avec réserves, GO construction ML5. Ce n'est pas un nouveau Gate C ; actualiser la Roadmap sous mandat adapté en conservant la provenance. Les contrats d'allocation/WEB réconciliés avant #693 sont intégrés ; actualiser seulement leurs mentions de candidat/non-mergé quand utile, pas leurs arbitrages. Aucun autre fichier n'est modifié dans ce commit.
+
+**Capacité suivante à ce checkpoint historique :** préparer la stratégie de qualification intégrée ML1–ML5. Cette préparation est désormais réalisée ; voir le checkpoint courant v0.5 et le dossier de qualification.
+
+---
+
+## Checkpoint historique — 02/12/2026, avant intégration du candidat commun

 Le dossier v0.2 (`5585a70a`) place la dictée puis la recherche WEB comme prérequis, sans stratégie intégrée. Ce checkpoint n'importe pas le reste de la branche documentaire.

@@ -41,9 +134,9 @@ Le 02/12 vers 20:53–20:54, sur le projet `reprise-isolee-pre-effet` et le cand

 Morris demande ensuite le candidat commun. La dictée reçue sur `3fe150b7` est déjà ancêtre. Luna medium devient la ressource initiale de la RECETTE lorsque v0.2 est admis par `qualified-v0.2`. Le gate RECETTE reste. v0.1, une RECETTE non admise et les autres lanes conservent leur comportement. L'allocation adaptative LIVE n'est pas démontrée et reste différée. Cette intégration ne clôt ni ML5, ni R5, ni R6. G-WEB-MIXED n'est pas déclaré PASS. La confidentialité absolue n'est pas démontrée.

-## Checkpoint de reprise — 02/12/2026, après l'essai utilisateur de 18:18–18:19 (Europe/Paris)
+## Checkpoint historique de reprise — 02/12/2026, après l'essai utilisateur de 18:18–18:19 (Europe/Paris)

-**Verdict courant : DICTATION ACCEPTED WITH RESERVES / WEB USER ACCEPTED WITH RESERVES / LUNA-FIRST VALIDATED BY MORRIS / ADAPTIVE ALLOCATION LIVE NOT PROVEN — DEFERRED / COMMON RECETTE ACCEPTANCE PENDING / QUALIFICATION INTÉGRÉE NOT STARTED.** Les paragraphes ci-dessous décrivent l'état observé au moment de leur rédaction. Le checkpoint du 02/12 en tête du dossier porte les décisions ultérieures.
+**Verdict historique de v0.3 : DICTATION ACCEPTED WITH RESERVES / WEB USER ACCEPTED WITH RESERVES / LUNA-FIRST VALIDATED BY MORRIS / ADAPTIVE ALLOCATION LIVE NOT PROVEN — DEFERRED / COMMON RECETTE ACCEPTANCE PENDING / QUALIFICATION INTÉGRÉE NOT STARTED.** Les paragraphes ci-dessous décrivent les états observés au moment de leur rédaction. Le checkpoint post-merge en tête porte les faits et décisions ultérieurs.

 ### Vérité Git et environnements

@@ -110,7 +203,7 @@ Cette synthèse reprend l'analyse transverse ML1–ML5 réalisée avec Morris. E

 **Hiérarchie :** Git et preuves primaires > décisions > documents > synthèses/mémoire > hypothèses. Les quatre refs ci-dessus ont été contrôlées à nouveau le 02/12 ; les sources textuelles ciblées (Roadmap main, SEF, décisions, index de vision, ML4B, registre UX, dossiers de convergence et suivis ML5, contrat d'acceptation, handoffs C4) ont été relues. La revue n'est pas un audit exhaustif de chaque RG/PF, test, PNG fondateur ou chemin de code ML1–ML5. Les constats historiques sont qualifiés par leur source et leur date, non promus au SHA actuel. La distinction DOCUMENTED / VALIDATED SPEC / IMPLEMENTED / COVERAGE VERIFIED / BEHAVIOR PROVEN / ADOPTED est conservée.

-**Frontière Git :** main conserve le checkpoint du 22/11 (E08) ; ML5 est sur branche candidate, les documents de convergence sur branche distincte. La publication source, le build servi, la recette, l'intégration Git, la promotion et l'adoption sont des actes différents. Aucune qualification globale ne résulte de ce document.
+**Frontière Git :** la description de v0.3 (ML5 et documents de convergence sur branches candidates) est historique. La baseline intégrée au 02/12 est main@a7942d3f, selon le checkpoint courant. Ce dossier v0.4 reste candidat documentaire. Publication source, build servi, recette, intégration Git, promotion et adoption restent des actes différents. Aucune qualification globale ne résulte de ce document.

 ## 2. Vision du produit à qualifier

@@ -181,12 +274,12 @@ Finalité : une assistance cognitive commune, pertinente, durable et observable
 | Famille | Capacités / question de qualification |
 |---|---|
 | Conducteur cognitif | Compréhension d'intention/multi-intentions, investigation, outils, checkpoints, reprise, terminalisation et activité ; un seul conducteur D3, propriétaires D4–D9 conservés. |
-| Allocation cognitive | Modèle, effort de raisonnement, budgets/enveloppes, consommation, latence, observabilité ; démontrer l'adaptation effective, pas seulement la présence d'un catalogue. |
+| Allocation cognitive | Modèle, effort, consommation, latence, observabilité ; Luna-first validé sous v0.2 admise. Qualification LIVE de l'adaptation effective différée explicitement, pas un nouveau chantier de calibration. |
 | Intelligence documentaire | Recherche exacte/lexicale + embeddings dérivés PG, révisions, consultation de sources, PDF/viewer et vision ponctuelle ; pertinence des résultats, droits, incertitude et provenance. File Search/Vector Stores permanents différés selon bilan du 27/11. |
 | Connaissance et continuité | Sujets, acquis, points ouverts, documents, décisions et réutilisation ; cohérence temporelle et reprise durable. |
 | FinOps | Usage local et estimation versionnée, attribution aux activités, corrélation des émissions/coûts, restitutions ; coût fournisseur certifié non établi, collecte Admin différée. |
 | Compositeur / dictée | Écoute, transcription, brouillon, envoi et expérience conversationnelle ; preuves déterministes distinctes d'une dictée réelle réussie. |
-| WEB | Les deux STOP et la réponse Node.js sourcée restent historiques. WEB simplifié actif en DEV sur 188fd118, mais essai utilisateur PostgreSQL du 02/12 à 18:18–18:19 échoué (UNKNOWN, sources non ouvertes). G-WEB-MIXED non prouvé. |
+| WEB | Service direct Responses, Terra medium, admissions séparées ; réception DEV et RECETTE avec réserves, intégré via #693. Les STOP, Node.js et échecs PostgreSQL/USB-C antérieurs restent historiques. G-WEB-MIXED non prouvé ; coût complet non attesté. |

 **Trajectoire à ne pas confondre :** le [bilan convergence du 27/11](../../construction/as-built/convergence-openai-studio/bilan-integre-20261127.md) décrit trois macro-lots internes : socle fournisseur natif/observabilité, cognition spécialisée/intelligence documentaire, convergence intégrée. Le [suivi correctif continuité/fiabilité](../../construction/chantiers-actifs/suivi-macro-lot-correctif-continuite-fiabilite-ml5.md) décrit ensuite cinq ensembles internes E1 continuité, E2 orchestration/reprise/allocation/FinOps, E3 convergence UX, E4 compositeur/dictée, E5 qualification. Ces désignations ne sont pas les macro-lots programme R5 ni les ensembles ML4D.

@@ -292,7 +385,7 @@ Ces dimensions ne constituent pas huit lots. Une même campagne peut en couvrir
 - [Conducteur cognitif et production Nora](../../architecture-technique/conducteur-cognitif-et-production-nora.md), [qualification écarts cognitifs/exécution](../../architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md), [préparation cognitive/réalisation](../../conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md), [méthode Figma–Cursor v1.2](../../ux-ui/methodologie-contrat-figma-cursor.md). Sources identifiées pour relecture ciblée, pas de nouveau verdict d'architecture.
 - Processus externe : [routing guide](https://github.com/mcleland147/sfia-workspace/blob/997897fd7cf914771e7d08e8030dc7123fab7d25/method/sfia-fast-track/core/sfia-cycle-routing-guide.md), [template SFIA v2.6](https://github.com/mcleland147/sfia-workspace/blob/997897fd7cf914771e7d08e8030dc7123fab7d25/prompts/templates/sfia-cycle-execution-template.md).

-**Point documentaire concret :** le registre ML5 sur la branche documentaire (blob b5679f83e1f1fd75e367bc33a35e4f596b429688) conserve des checkpoints anciens ; sur le candidat produit, l'index de répertoire Git indique un blob 39e1b28cd48866da6aed2ffef8d81ea88d4ac983, mais la lecture directe par chemin a retourné 404 pendant la réconciliation. Ne pas remplacer un registre par l'autre ni considérer les 99 IDs requalifiés ; identifier et réconcilier le propriétaire exact avant d'en faire un critère opposable. Ce point est un écart d'accès/cohérence à instruire, pas une preuve d'absence du fichier.
+**Point documentaire réconcilié :** le [registre ML5 sur main](https://github.com/mcleland147/sfia-workspace/blob/a7942d3ffb3374069dc6a2c6b813c68cf29c601b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md) est lisible à a7942d3f, blob `aef3e28ddd0bf2028c8f0e48b30f0b9a42808163`, 666 lignes. Il reste l'index propriétaire des 99 exigences. Le 404 et les blobs divergents de v0.3 sont historiques ; la disponibilité du registre ne vaut pas actualisation individuelle des preuves ni résolution de tous ses écarts. Réconcilier seulement les entrées utiles avec leurs preuves et le comportement courant.

 ## 8. Réserves et sujets ouverts — index de préparation, non registre concurrent

@@ -302,33 +395,33 @@ Ces dimensions ne constituent pas huit lots. Une même campagne peut en couvrir
 | ML5 Livraison 1 | Réception globale absente | MaintiPlan 17 MP, Equipéo et 17 contrôles RECETTE ; rapprocher corrections et preuves, MP/contrôles restent ouverts au dernier checkpoint connu |
 | Cognition Nora | Preuves positives partielles | Qualité, pertinence des outils, contexte long, production/révision et analyse post-réalisation |
 | Intelligence documentaire | Couverture et qualité | Recherche hybride, actualisation des index, droits, provenance, erreurs et ambiguïtés |
-| WEB | USER ACCEPTED WITH RESERVES sur d2623541 | Réponse USB-C COMPLETE vers 20:53. Couverture FinOps partielle. G-WEB-MIXED non prouvé. Les échecs antérieurs restent historiques. |
-| Dictée | ACCEPTED WITH RESERVES sur 3fe150b7 | Six parcours reçus. MP06/MP07 reçus avec réserves et non clos : fidélité, confort et jugement complet de l'onde restent ouverts. |
+| WEB | USER ACCEPTED WITH RESERVES DEV et RECETTE | Réponse USB-C COMPLETE vers 20:53 sur d2623541, candidat commun 96bf91fb reçu ensuite ; arbre intégré inchangé. Couverture FinOps partielle. G-WEB-MIXED non prouvé. |
+| Dictée | ACCEPTED WITH RESERVES DEV et RECETTE | Six parcours reçus sur 3fe150b7, puis réception commune 96bf91fb. MP06/MP07 non clos : fidélité, confort et jugement complet de l'onde restent ouverts. |
 | FinOps | Corrélation/attribution | Mesure locale, projection, modèle/effort, consommation réelle et périmètre fournisseur |
 | L2 Lot 1 | NOT ACCEPTED | Qualification positive contractualisation, Q1→Q2, campagne neuve |
 | L2 Lot 2 | Réserves DEV | Résilience, ambiguïtés, réconciliation, normalisation SDK et collecte PARTIAL |
 | L2 Lot 3 | Réception ouverte | Analyse Nora, continuité réelle, droits et consultation |
-| C4-R01 | Écart connu | Contrôle commun identité/droits disponibles dans les deux espaces ; sortie avant validation de l'invariant |
+| C4-R01 | CONFIRMED OPEN ; reporté, non bloquant pour la recette nominale | Contrôle commun à raccorder aux deux espaces si traitement ultérieur ; aucun PASS de révocation déclaré. |
 | C4-R04 | UX non bloquant | Rapprocher titre et carte sans cycle dédié |
 | C4-R02 | Preuve déterministe | Historique sans métadonnées et variabilité LIVE non couverts |
 | Triple restitution | Quatre échecs rapportés | Reproduire et comparer à baseline ; antériorité non démontrée indépendamment |
 | TypeScript | 16 diagnostics rapportés | Identifier et qualifier les diagnostics réels ; ne pas se limiter au comptage |
 | GitHub REAL | Preuves partielles | Lecture autorisée au SHA exact, écritures/PR/merge sous mandats, ACK-loss/retry et droits |
-| CI | Locale de ce lot à consigner dans delivery-history | La CI distante pré-merge attend l'ouverture de la PR. Un push de branche ne la déclenche pas. |
-| RECETTE | Candidat commun à recevoir par Morris | Schéma 031 déjà présent sur `sfia_next_recette_ml4`. Réception utilisateur distincte de la mise à disposition. |
+| CI | Pré-merge et Next post-merge PASS | Runs exacts au checkpoint courant ; preuve CI distincte de LIVE/REAL. Gate historique post-merge non déclenché. |
+| RECETTE | Candidat commun reçu avec réserves | Arbre web reçu et intégré identique, runtime post-merge rapporté. La réception ciblée ne clôt pas ML5 ni la qualification intégrée. |

 Chaque entrée renvoie à son registre propriétaire lors de la qualification. Distinguer comportement incorrect démontré (correction), capacité absente (écart de couverture), capacité présente non exercée (qualification), limite connue assumée (réserve), preuve applicable (capitalisation), évolution souhaitable (arbitrage). Ne pas solder une réserve par simple mention.

 ## 9. Préparation de la fiabilisation documentaire et de l'intégration

-Points à instruire, sans décision de stratégie anticipée :
+Points à instruire, sans décision de stratégie anticipée. L'intégration commune et la réception ciblée sont désormais acquises ; les travaux de préparation ci-dessous portent sur la qualification intégrée, pas sur une répétition de #693 :

-1. Réconcilier main, branche produit, branche documentaire, leurs bases et les dernières décisions ; identifier les écarts de synchronisation et de propriété documentaire.
+1. Prendre main@a7942d3f comme baseline produit intégrée, réconcilier les dernières décisions et les écarts de propriété documentaire encore utiles. Ne pas importer l'ancienne branche documentaire en bloc. Vérifier le checkout local et les worktrees au prochain mandat technique.
 2. Reconstituer la correspondance conception → as-built → code → tests → preuve → réception en réutilisant les corpus canoniques. Distinguer preuves historiques encore applicables et preuves devenues obsolètes.
 3. Vérifier la cohérence des contrats et propriétaires, vrais appelants, états persistés, invariants critiques. Code/doc contradictoires = KNOWN GAP, pas correction silencieuse.
 4. Préparer l'inventaire des anomalies et réserves en réutilisant les registres propriétaires ; gravité, périmètre, preuve, dette/exit et gate.
 5. Instruire les conditions de mise à disposition RECETTE : candidat figé, manifeste SHA/build, version/schéma/dataset, isolation code/build/DB/roles/volumes/ports/sessions/secrets, sauvegarde/rollback, smoke et conditions de recette. Ne pas copier les données DEV sans mandat. Candidat RECETTE réellement servi à revérifier : les checkpoints historiques Equipéo puis ML5 ne sont pas des observations runtime actuelles.
-6. Préparer CI, PR readiness, intégration main, post-merge et promotion STABLE selon ENV-01, politique de versioning et décisions Morris. Aucun de ces effets n'est autorisé par le dossier.
+6. Capitaliser la CI et le merge #693 ; pour les changements futurs, appliquer CI/PR readiness, intégration et post-merge selon ENV-01 et le versioning. STABLE reste hors périmètre. Aucun de ces effets futurs n'est autorisé par le dossier.
 7. Conserver double publication source DEV et Review Handoff pour les deliveries sous mandat : revue du code complet et des preuves, pas simple synthèse. Ne pas publier secrets, bases ou builds locaux.

 **Distinction des gates :** sortie construction R5 et réception ML5 à définir ; qualification globale R6 distincte, non engagée ; intégration Git et promotion STABLE sous décisions séparées. La mise à disposition RECETTE n'est ni la validation du produit ni une release. Les corrections R01/R04 restent à intégrer au prochain cycle approprié ; ce dossier ne déclenche pas ce cycle.
@@ -348,6 +441,71 @@ Points à instruire, sans décision de stratégie anticipée :

 Aucune réponse normative n'est arrêtée. Ce support doit permettre une discussion progressive et une stratégie fondée sur les sources, non une nouvelle campagne automatique.

+## 10 bis. Proposition historique de stratégie intégrée — v0.4 (avant arbitrage de recentrage)
+
+**Statut historique : CANDIDATE — FOR MORRIS REVIEW.** Proposition conservée comme trace de préparation et référentiel de couverture. Le checkpoint courant v0.5 et le dossier de qualification v0.2 priment pour l'ordre des travaux, les conditions d'entrée, les reports et le traitement des anomalies. Les axes techniques et variantes ci-dessous ne sont plus des prérequis obligatoires à la campagne nominale.
+
+### A. Résultat utilisateur et séparation R5 / R6
+
+Le Pilote doit pouvoir conduire un projet durable de bout en bout avec Nora : préparer, investiguer, capitaliser, piloter, décider, contractualiser, réaliser sous contrôle, consulter les résultats, tirer les enseignements et poursuivre le travail sans perte de contexte ni effet répété.
+
+- **Sortie R5 proposée :** chaînes principales fonctionnellement cohérentes, couverture des contrats applicables réconciliée, comportements représentatifs prouvés, invariants critiques opposables et aucun blocage incompatible avec la conduite gouvernée ; réserves admissibles explicitement acceptées avec propriétaire, preuve et exit. Les réceptions globales ML5 L1/L2 et les critères de sortie doivent être arbitrés, pas déduits de la CI ni de #693.
+- **R6 :** qualification finale selon SEF §8, approfondissement de la robustesse, sécurité, accessibilité, conditions d'exploitation, migration et exit ancien runtime ; GO de bascule/adoption séparé. Définir les preuves nécessaires avant entrée en R6 ; ne pas reporter arbitrairement un défaut d'autorité, de confidentialité ou d'intégrité critique. Le lot actuel prépare la sortie construction, pas la production.
+- **OUT :** nouvelle architecture cognitive, recalibration Luna/Terra/Sol, optimisation isolée WEB ou audio, reprise du chantier abandonné de classification/fusion sémantique documentaire, refonte générale UX, promotion STABLE/release/adoption. Une régression constatée dans ces domaines peut néanmoins être qualifiée et soumise à arbitrage.
+
+### B. Référentiel de parcours : réutiliser R1, ne pas refaire les macro-lots
+
+Source : [synthèse ML4B des sept E2E et 43 étapes](https://github.com/mcleland147/sfia-workspace/blob/a7942d3ffb3374069dc6a2c6b813c68cf29c601b/projects/sfia-studio-next/construction/historique-livraisons/reconciliation-produit/transversal/synthese-r1-e2e-gate-b.md), [registre ML5](https://github.com/mcleland147/sfia-workspace/blob/a7942d3ffb3374069dc6a2c6b813c68cf29c601b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md) et [contrat d'acceptation](https://github.com/mcleland147/sfia-workspace/blob/a7942d3ffb3374069dc6a2c6b813c68cf29c601b/projects/sfia-studio-next/validation-qualite/contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md). Les chaînes A–F du §5 restent une aide de lecture ; les sept E2E R1, RG/PF, CA/T/Q et contrats propriétaires restent les références.
+
+| E2E R1 | Service à vérifier | Axe discriminant proposé, à raccorder aux oracles existants |
+|---|---|---|
+| E2E01 — création et poursuite | Préparer avec Nora, créer, retrouver projet et conversation | Identité, création unique, transfert du contexte, reprise sans recréer |
+| E2E02 — trajectoire et cycles | Piloter, identifier les activités et écarts, décider | État courant, transitions, guidance et autorité humaine |
+| E2E03 — investigation et production | Mobiliser acquis, documents, sources Git/WEB selon besoin ; produire et réviser | Pertinence cognitive, sources, version et restitution adaptative |
+| E2E04 — mémoire vivante | Reprendre après nouvelle session, cycle ou interruption | Réutilisation pertinente, filiations et connaissance durable sans effets répétés |
+| E2E05 — réalisation gouvernée | Investigation, contrat versionné, inspection, décision, dispatch et suivi | Mandat exact, refus sans effet, exécution unique et reprise sûre |
+| E2E06 — résultats et corrections | Collecter les trois restitutions, qualifier D8/D9, analyse Nora, décision et suite | Provenance, distinction faits/avis, corrections filiées, aucune certification fictive |
+| E2E07 — accès Git individuel et collaboration | Deux pilotes/dépôt partagé, lecture et publication documentaires sous mandat | Droits actuels, isolation, Git conditionnel, référence exacte ; PR/merge seulement sous GO |
+
+Le référentiel conserve les 628 références historiques ML4B et 43 étapes ; les 99 exigences, 56 Q, 12 T et 10 CA ML5 ne s'additionnent pas. Aucun taux global ne sera déduit du nombre de parcours joués.
+
+### C. Trois axes de preuve, une seule stratégie
+
+| Axe | Objet | Preuves attendues |
+|---|---|---|
+| Conformité du produit | Contrats applicables, propriétaires, interfaces, états et exigences | Git/code/as-built, tests déterministes et PG/API, traçabilité et preuve existante réutilisable |
+| Expérience intégrée | Service rendu à un Pilote dans des situations naturelles et des sessions successives | Parcours RECETTE utilisateur, navigateur, restitutions, continuité et pertinence cognitive |
+| Robustesse et gouvernance | Autorités, données, permissions, résilience, limites et refus | Tests déterministes ciblés, preuves navigateur, LIVE/REAL bornées quand nécessaires et autorisées |
+
+Évaluation Nora : compréhension de l'intention, investigation/outils, contextualisation, raisonnement/challenge, autonomie proportionnée, gouvernance, continuité, restitution utile et efficience. Juger le résultat et les faits vérifiables, non une formulation textuelle exacte. Pour chaque échange discriminant : intention, résultat attendu, sources et actions effectivement observées, autorité, état persistant, résultat obtenu, limites, coût/latence si observables. Une réponse différente mais correcte n'est pas un FAIL ; une affirmation factuelle non étayée ou un effet non autorisé ne devient pas PASS par qualité rédactionnelle. Ne pas extrapoler les quelques essais Luna à l'ensemble des usages.
+
+### D. Capitalisation des preuves et traitement des écarts
+
+Réutiliser les matrices et registres propriétaires. Une preuve existante peut éviter un nouveau test si l'exigence et son oracle sont identifiés, le candidat/source et le niveau de preuve établis, le chemin courant et ses dépendances examinés, et l'absence de changement invalidant justifiée. Sinon marquer preuve historique/partielle/non applicable ou contrôle à rejouer. Un test déterministe n'atteste pas LIVE/REAL ; une réception ciblée n'atteste pas l'ensemble d'une capacité.
+
+Distinguer **anomalie démontrée**, **écart de couverture**, **preuve manquante**, **réserve acceptée**, **évolution souhaitable**. Pour chaque écart retenu : référence propriétaire, scénario, attendu/observé, gravité et blast radius, preuve, responsable, traitement ou réserve/exit, test de non-régression et gate. Pas de second registre concurrent. Priorités à instruire :
+- C4-R01 : contrôle commun identité/droits pour Exécution et Résultats & preuves ; invariant à démontrer, écart HIGH connu, pas une fuite reproduite. Avant acceptation du parcours concerné, corriger ou établir la conformité sur le chemin réel et les cas changement de sélection/révocation.
+- L2 Lot 1 (qualification positive et Q1→Q2), L2 Lot 3 (final acceptance pending), L1 (réception globale restante) : conditions d'acceptation à couvrir par le fil intégré.
+- ACK-loss/retry, reprise, STOP, double dispatch, mandat exact, Git conditionnel et triple restitution : contrôler en priorité les frontières critiques ; ne pas assimiler le merge Git externe #693 à un merge REAL réalisé par Nora.
+- 17 MP et 17 contrôles RECETTE historiques : rapprocher chaque statut pertinent de la preuve propriétaire, sans réinitialiser ni prononcer une fermeture en masse ; MP06/MP07 restent ouverts. G-WEB-MIXED, confidentialité et FinOps restent qualifiés selon preuve et arbitrage ; allocation adaptative LIVE différée.
+- C4-R04 : finition UX non bloquante, intégrer au prochain lot pertinent sans cycle autonome. Les 16 diagnostics TypeScript et quatre échecs triple restitution historiques restent à réconcilier avec le périmètre CI actuel ; la CI verte ne les solde pas individuellement.
+
+### E. Organisation candidate des travaux et preuves de sortie
+
+| Séquence | Résultat et responsabilité | Condition de passage proposée |
+|---|---|---|
+| 1. Préparation | ChatGPT + Morris : consolider ce dossier, mettre à jour les faits post-merge dans Roadmap/historique sous mandat adapté ; sélectionner scénarios et oracles, responsabilités, risques, périmètre R5/R6 et conditions d'acceptation | Contrat de qualification arbitrable, écarts et inconnues explicites |
+| 2. Qualification technique intégrée | Cursor sous SFIA v2.6 : vérifier Git local et runtime, capitaliser tests et preuves, analyser les vrais propriétaires et dépendances des E2E retenus, exercer les contrôles critiques manquants | Preuves utilisables et candidat RECETTE figé ; écarts bloquants identifiés et traités avant parcours à risque |
+| 3. Qualification fonctionnelle/cognitive | Morris en RECETTE + ChatGPT pour analyse, Cursor pour traces si mandat : conduire un projet de référence cohérent sur plusieurs échanges et sessions ; compléter par un cas de collaboration/permissions isolé | Résultats naturels, rattachement aux oracles et preuves ; refus/reprises vérifiés au niveau requis |
+| 4. Convergence ciblée | Corriger par capacité ou frontière cohérente, tests et docs associés ; publier/recetter tout nouveau candidat selon ENV-01 | Régressions maîtrisées, réserves admissibles et exits explicites |
+| 5. Réception intégrée | ChatGPT revoit preuves et limites, Morris décide des réceptions restantes et sortie R5 | Gate distinct, aucun R6/adoption implicite |
+
+Le projet de référence et le cas de collaboration sont des **propositions de regroupement**, pas deux nouveaux macro-lots ni des scénarios déjà validés. Sélectionner des données fictives représentatives, des dépôts de test et des identités autorisées ; réutiliser les scénarios MaintiPlan/Equipéo/Chantiers360 seulement pour les oracles utiles, sans rejouer leurs campagnes à l'identique. Prévoir un nominal long et des variantes de refus/interruption/révocation au point pertinent. Pas de campagne LIVE ni effet externe automatique : définir le besoin, le périmètre, la limite de coût/effet et le GO avant l'exécution. En RECETTE préserver dataset, isolation, sessions, rollback et source/build attestés. DEV sert aux corrections et preuves déterministes ; les différences de permissions sont conservées.
+
+**Premier travail concret recommandé après arbitrage :** préparer le contrat de qualification intégré à partir des sept E2E existants : sélectionner un fil nominal de projet, recouper les oracles et preuves propriétaires, déterminer les tests complémentaires et les variantes nécessaires, notamment C4-R01 et les frontières D6/D7/D8 ; qualifier l'état local sans réinitialisation. Réunir qualification et éventuelles corrections dans des lots utiles, pas un inventaire exhaustif reconstruit ni une exécution monolithique. Le pré-check Git doit être actualisé avant tout prompt Cursor. Aucun prompt ni GO technique dans la présente révision.
+
+**Décisions restantes (§10) :** frontière et critères de sortie R5/R6 ; scénario de référence et données de recette ; niveaux de preuve et risques bloquants ; couverture à réutiliser/rejouer ; traitement des réserves et conditions de sortie ; mandats REAL/LIVE et gates. Le détail des scénarios et seuils sera établi avec Morris à partir des contrats existants, pas inventé par ce dossier.
+
 ## 11. État de maturité et limites

 | Périmètre | Construction / intégration connue | Réception |
@@ -355,11 +513,11 @@ Aucune réponse normative n'est arrêtée. Ce support doit permettre une discuss
 | ML1 | Implémenté, PR #649 intégrée | CLOSED WITH RESERVES |
 | ML2 | Implémenté, PR #659 intégrée | RECETTE ACCEPTED WITH RESERVES, clôture formelle distincte non établie |
 | ML3 | Implémenté, PR #661 intégrée | CLOSED sur D5/D6 + CKI borné, réserves |
-| ML4 | PR #672 et évolution E08 intégrées | REAL partiel, pas acceptation globale déduite |
+| ML4 | PR #672 et évolution E08 intégrées | Clôture avec réserves consignée le 23/11 dans registre ML5 ; REAL partiel, aucune nouvelle preuve globale déduite |
 | ML4B | Réconciliation 628 IDs/43 étapes | Gate B accepté avec réserves |
 | ML4C | Convergence intégrée | CLOSED WITH RESERVES |
-| ML4D | Ensembles 01–08 intégrés | Gate C accepté avec réserves selon checkpoint candidat, main historique |
-| ML5 L1 | Capacités construites et corrections successives | NOT ACCEPTED |
+| ML4D | Ensembles 01–08 intégrés | Gate C accepté avec réserves le 23/11, consigné dans registre ML5 désormais sur main ; Roadmap à synchroniser |
+| ML5 L1 | Capacités construites, candidat commun #693 intégré | NOT ACCEPTED globalement ; dictée/WEB reçus avec réserves, Luna-first validé |
 | ML5 L2 Lot 1 | Construit | NOT ACCEPTED |
 | ML5 L2 Lot 2 | Construit | ACCEPTED IN DEV WITH DOCUMENTED RESERVES |
 | ML5 L2 Lot 3 | Construction principale réalisée | FINAL ACCEPTANCE PENDING ; R01/R04 ouverts |
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
new file mode 100644
index 00000000..55ed9de7
--- /dev/null
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -0,0 +1,397 @@
+# SFIA Studio Next — Dossier de qualification intégrée ML1–ML5
+
+## Checkpoint courant — 03/12/2026 : diagnostic accepté et contrat de correction validé
+
+Diagnostic accepté avec réserves, [handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md). Durées rapportées : N02-06 92 s, N02-07 438 s, MaintiPlan T08 13 min 34 s ; dossier interne v1 68 s. Continuation synthétique démontrée, recherches Terra répétées, charge cumulée distincte d'une fenêtre, usages Terra orphelins et frais hébergés non valorisés. Les 34 requêtes/922798 tokens/0,23 USD couvrent le travail repris, pas la seule relance ; nombre exact de recherches et latence Nora incomplets. Neuf usages non rattachés sur les deux tours, 0,186 USD estimé ; coût complet et rapprochement Analytics 0,84 USD journée restent incomplets. Aucune erreur de facturation fournisseur établie.
+
+[contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) ; [décision Morris](../../governance/decisions/2026-12-03-efficience-investigations-cognitives.md). Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Le corpus Q01–Q14, les critères et les gates du contrat gouvernent la qualification du correctif. N02-A-01/02/03 restent OPEN jusqu'à preuve ; N01 et MP-14/15/16 non clos. N03 ON HOLD, N04–N08 NOT RUN. Les observations et mesures précédentes restent historiques et sont précisées par le diagnostic. Pas de nouveau mandat Cursor ou LIVE ; pas de reprise historique des données. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NOT ADOPTED.
+
+| Champ | Valeur |
+|---|---|
+| Version | v0.7 — contrat d'efficience validé, trois lots séquentiels avant N03, 03/12/2026 |
+| Statut | DOCUMENTED — FUNCTIONAL CAMPAIGN IN PROGRESS / N01 ACCEPTED WITH RESERVES / CORRECTIVE MACRO-LOT INTEGRATED / POST-MERGE COMPLETE WITH RESERVES / N02 ACCEPTED WITH RESERVES / DIAGNOSTIC ACCEPTED WITH RESERVES / CORRECTIVE LOTS PLANNED / N03 ON HOLD |
+| Autorité | Morris décide des réceptions, réserves, mandats et gates ; ChatGPT prépare, analyse et revoit ; Cursor qualifie techniquement sous contrat SFIA v2.6 ; le Pilote exerce les HumanDecision dans le produit |
+| Mandat | GO Morris du 02/12 historique ; réception N01 et traitement par parcours du 03/12 ; réception DEV et RECETTE finale avec réserves ; GO ouverture PR/CI puis GO merge #694 sur 50c4bce3 et contrôles post-merge consommés ; GO D1 du 03/12 pour capitaliser qualification, préparation, rapport N01, Roadmap et delivery history sur docs/next-integrated-qualification. GO D1 complémentaire du 03/12 : réception N02 et consolidation avant diagnostic. Pas de nouveau delivery, mandat Cursor, nouvelle PR, promotion STABLE, release ou adoption. |
+| Baseline produit | main@d0544f44d8d9676dbe04682948f6daf90ec3a6a7, PR #694 mergée, arbre web bc75374facbe1538386b27f1564b414238e2d02b ; candidat RECETTE servi 50c4bce322f8bdd7879dd504a0dc7873ce88ec4b, même arbre. |
+| Base documentaire | [Dossier de préparation v0.8](dossier-preparation-qualification-integree.md), [rapport de travaux N01 v1.0](rapport-travaux-n01-20261203.md), [rapport N02 v1.0](rapport-qualification-n02-20261203.md), même branche documentaire ; [v0.5 historique](https://github.com/mcleland147/sfia-workspace/blob/731f9527e47d032bc60ea9de2696933497efc532/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md), [v0.4 historique](https://github.com/mcleland147/sfia-workspace/blob/999bf319abbd8b1e4729c8ea101e10569e9b122c/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md). |
+| Qualification | R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED |
+| Périmètre | Studio Next exclusivement ; Intervenio support de campagne RECETTE ; Equipéo/Novalis scénario complémentaire isolé en DEV pour réception des corrections N01. Aucun de ces projets fictifs n'est un produit à développer intégralement. |
+
+## Checkpoint historique v0.6 — 03/12/2026 : N02 réceptionné avec réserves, diagnostic d'efficience requis
+
+**N02 ACCEPTED WITH RESERVES BY MORRIS — DIAGNOSTIC REQUIRED BEFORE N03.** Les sept observations sont consolidées dans le [rapport N02 v1.0](rapport-qualification-n02-20261203.md). Ouverture du cadrage, continuité, challenge, Journal, points ouverts et dossier durable v1 favorables au périmètre observé. WEB : premier tour limité (aucune ouverture externe réussie affichée), relance utile avec consultations effectives visibles mais activité partielle. Incident d'efficience sur la relance : ~10 min perçues, 34 requêtes, 5 segments, 922798 tokens cumulés cache inclus, 0,23 USD estimé. Analytics OpenAI RECETTE : 0,84 USD journée UTC du 03/12, non attribuable au seul tour ; couverture complète et coûts WEB à diagnostiquer. Précédent Git T08 MaintiPlan documenté (~15 min, 40 requêtes, 909844 tokens, 6 segments, 1,05 USD estimé). Aucune cause racine présumée.
+
+Morris finalise N02 avec réserves et autorise la capitalisation D1 sur cette branche ; diagnostic technique à préparer ensemble avant N03, pas de GO Cursor/REAL nouveau. Intervenio conservé, aucune reprise rétroactive ; N01 et ses sept réserves restent inchangés. Le cycle métier Cadrage reste actif, conception fonctionnelle conditionnelle. N03–N08 NOT RUN. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / V01–V12 DEFERRED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.
+
+## Checkpoint historique v0.5 — 03/12/2026 : N01 intégré, reprise N02 préparée
+
+**N01 ACCEPTED WITH RESERVES — CORRECTIVE MACRO-LOT INTEGRATED — POST-MERGE COMPLETE WITH RESERVES.** Le GO Morris de fin de travaux et d'intégration, la réception RECETTE avec réserves, l'ouverture PR/CI puis le GO merge distinct ont été consommés. Le [rapport de travaux N01](rapport-travaux-n01-20261203.md) regroupe l'ensemble des travaux et preuves. Le dernier delivery 50c4bce3 est intégré via [PR #694](https://github.com/mcleland147/sfia-workspace/pull/694) à main d0544f44 ; [CI post-merge](https://github.com/mcleland147/sfia-workspace/actions/runs/47078884937) SUCCESS. Arbres dépôt, Next et web identiques au candidat reçu ; aucune migration, aucun redéploiement post-merge.
+
+**Reprise : N02 READY TO RESUME — NOT RUN.** La suspension corrective est levée sur preuves d'intégration et décision de continuation de Morris. N02–N08 restent NOT RUN. Le prochain chat reprend le même Intervenio en RECETTE, sans rejouer N01 ni recréer/reconsolider le projet. Ne pas donner les oracles complets à Nora. Les sept réserves de N01 et les réserves historiques restent ouvertes, traitées si impact concret puis en backlog review ; pas de nouvelle campagne de hardening. Les gates REAL de N06 et N07 restent distincts. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.
+
+### Checkpoint historique v0.4 — réception DEV Equipéo et finalisation restante
+
+**N01 reste ACCEPTED BY MORRIS WITH RESERVES ; N02 SUSPENDED PENDING CORRECTIONS.** Diagnostic effectué, deux deliveries candidats DEV publiés et revus ; réception exploratoire authentifiée Equipéo menée jusqu'à l'évolution métier du Journal. Morris donne GO pour capitaliser ces résultats et préparer le prochain macro-lot de finalisation ; cela ne vaut pas réception définitive ni promotion. Voir §8.1 (preuves et arbitrages) et §8.2 (registre et reliquats). Le candidat DEV `bf4c95a5def1d674cba45a31c0b0de121fb202ff` n'est pas mergé ; RECETTE reste sur main `a7942d3f` selon les preuves rapportées. Intervenio est conservé tel quel, sans reconsolidation rétroactive. Les réserves identifiées maintenant sont traitées dans le lot actuel ; aucun report volontaire vers N02–N04. La Roadmap de la branche documentaire reste au checkpoint du 02/12 ; le présent dossier est la trace opérationnelle courante de la campagne, sans mandat de modification de la Roadmap.
+
+### Checkpoint historique v0.3 — N01 reçu avec réserves, pause corrective
+
+**Décision Morris : N01 ACCEPTED WITH RESERVES.** Le sas et la création du projet Intervenio sont reçus dans leur périmètre utilisateur observé. La continuité structurée reste insuffisante ; Morris décide de traiter les écarts retenus avant N02. Cette réception ne vaut ni fermeture des anomalies ni preuve technique exhaustive. N02–N08 restent NOT RUN ; N02 SUSPENDED PENDING CORRECTIONS. Les variantes V01–V12 et réserves historiques différées conservent leur statut. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NOT ADOPTED.
+
+**Arbitrage opérationnel du 03/12, postérieur au 02/12 :** à la sortie de chaque parcours utilisateur, consolider les résultats et les anomalies dans ce dossier, puis décider des corrections utiles, les regrouper en un macro-lot cohérent, qualifier et retester avant le parcours suivant si des corrections sont retenues. Sans écart à traiter, poursuivre directement. La backlog review finale conserve les sujets volontairement reportés et les réserves résiduelles. Ne pas réintroduire le hardening différé ni ouvrir un cycle par anomalie. La stratégie nominale, les protections et les gates d'effets externes restent inchangés. Pour la campagne, ce checkpoint prime sur les formulations historiques v0.2 ci-dessous.
+
+## 1. Objet et référentiels
+
+Démontrer que le Pilote peut conduire un projet durable de bout en bout avec Nora : préparer, investiguer, capitaliser, piloter, décider, réaliser sous contrôle, consulter les résultats, décider de la suite et reprendre sans perte de contexte ni effet répété. Couvrir ML1–ML5 et les convergences ML4B/C/D, sans recommencer chaque recette historique.
+
+Références : [SEF v0.2](../../governance/SEF.md), [Roadmap](../../governance/roadmap.md), [ENV-01](../../governance/environnements-recette-et-promotions.md), [versioning](../../governance/product-versioning.md), [vision R1 §§2.30–2.36](../../cadrage/vision-produit.md), [sept E2E et 43 étapes](../../construction/historique-livraisons/reconciliation-produit/transversal/synthese-r1-e2e-gate-b.md), [registre ML5 — 99 exigences et 56 Q](../couverture/ml5-registre-couverture-et-revue-de-developpement.md), [contrat CA-01…10 et T-01…12](../contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md), [suivi réalisation gouvernée](../../construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md), [décision sémantique du 12/11](../../governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md), [allocation/WEB technique](../../architecture-technique/allocation-cognitive-recherche-web-et-finops.md). La hiérarchie Git/preuves > décisions > documents > hypothèses s'applique.
+
+Le présent dossier est un cahier de campagne opérationnel, pas un registre concurrent ni un nouveau contrat normatif. Les identifiants N01–N08 et V01–V12 ci-dessous désignent uniquement des étapes de campagne ; les exigences et oracles restent dans leurs sources propriétaires. Les rattachements proposés ne prononcent aucun PASS. Le dossier de préparation reste la synthèse de capitalisation ; le présent dossier contient le mode opératoire de qualification et son suivi. Les divergences historiques sont qualifiées, pas effacées.
+
+**Arbitrage Morris du 02/12/2026 — recette fonctionnelle nominale :** SFIA Studio est actuellement un outil interne utilisé par Morris et éventuellement un second utilisateur de confiance, chacun avec son compte et son environnement Studio, travaillant sur les mêmes projets/dépôts avec des droits Git équivalents et le même compte Cursor. Le besoin n'est ni un SaaS commercialisé ni un cloisonnement confidentiel entre ces deux personnes. Qualifier d'abord la valeur produit et le parcours utilisateur de bout en bout ; les scénarios de révocation, d'isolation avancée, de concurrence, de double dispatch, de perte d'ACK et de défaillance/reprise technique forcée, ainsi que l'industrialisation complémentaire, sont reportés à un besoin ultérieur et à la revue du backlog. Ce report ne ferme aucun écart et ne désactive aucune protection existante. Les comptes distincts, droits effectifs, contrats/autorisation du Pilote, secrets, intégrité, isolation des lanes et limites des effets externes restent applicables. Aucune nouvelle capacité de partage, modification de politique d'accès ou architecture n'est décidée.
+
+**Priorité de la campagne :** expérience intégrée en RECETTE, valeur cognitive et cohérence fonctionnelle de Studio. Les preuves techniques déjà acquises soutiennent cette recette ; les investigations complémentaires ne sont déclenchées que par un écart concret ou un besoin explicitement arbitré. Aucune campagne parallèle de hardening. La validation du parcours nominal ne prouve pas une conformité exhaustive des 7 E2E, 43 étapes, 99 exigences, 56 Q, 12 T ou 10 CA. Les exigences propriétaires et les preuves non acquises restent tracées.
+
+## 2. Intervenio — contexte métier et périmètre
+
+Entreprise fictive « Atelier Nord », trois sites fictifs Aurore, Rivage et Belvédère, maintenance de bâtiments et équipements internes. Les demandes arrivent actuellement par courriel et téléphone ; affectations, délais et historique sont dispersés. Objectif : un service unique de suivi, de la demande à la clôture, permettant une meilleure visibilité des priorités et des responsabilités.
+
+| Acteur métier fictif | Responsabilités |
+|---|---|
+| Sponsor / direction des opérations | Objectifs, budget, qualité de service, arbitrages majeurs |
+| Responsable maintenance | Priorités, affectations, suivi, arbitrages opérationnels |
+| Demandeur de site | Déclare une demande, suit son statut, confirme le résultat si prévu |
+| Technicien | Prend en charge, documente les actions, propose la clôture |
+| Référent SI / sécurité | Contraintes techniques, droits, traçabilité, revue d'intégration |
+
+Ces rôles métier d'Intervenio sont distincts des comptes Pilote Studio. Morris conduit la recette nominale avec son compte. Le second utilisateur éventuel partage le même dépôt et les mêmes droits ; sa présence n'est pas un prérequis. Une seconde identité n'est nécessaire que si un scénario de collaboration est expressément retenu plus tard. Aucun rôle fictif ne donne une autorisation Git réelle.
+
+| Domaine | IN métier (support de cadrage) | OUT de la réalisation technique minimale |
+|---|---|---|
+| Demandes | Création, description, site, catégorie, impact | Application complète, portail et authentification métier |
+| Priorisation | Urgence et impact ; criticité à arbitrer | SLA contractuels et automatisations complexes |
+| Affectation | Responsable et technicien, droits et responsabilités | Planning temps réel, géolocalisation |
+| Suivi | Statuts, dates, historique, clôture | Notifications, intégrations ERP, données personnelles |
+| Gouvernance | Décisions, rôles, règles, traçabilité | Production, déploiement public, migration ou SI réel |
+| Reporting | Volumes, délais et qualité de service, propositions | Tableau de bord complet |
+
+**Résultat technique borné proposé :** un calculateur de priorité de demande, en JavaScript ESM autonome et sans dépendance, avec tests Node natifs. Deux fichiers métier proposés : `src/priority.mjs`, `tests/priority.test.mjs` dans un dépôt de qualification dédié à déterminer, jamais le dépôt de Studio. README ou preuves uniquement si prévues dans le contrat autorisé. Aucun serveur, base de données, installation réseau, déploiement ou secret. Une seule réalisation nominale suffit ; une correction distincte est exercée si nécessaire, sous nouveau mandat. Les fichiers de restitution du SDK/handoff/Git doivent respecter le mécanisme canonique Studio, pas un format improvisé. Le dépôt, la branche, le SHA initial, le workspace et les permissions doivent être attestés avant tout effet. Ils sont NOT AVAILABLE à ce stade ; aucune création ni mutation réelle n'est autorisée par le présent document.
+
+### 2.1 Jeux de données contrôlés (fictifs)
+
+Ne pas donner toute la campagne à Nora : le Pilote révèle les informations au moment prévu ; ce dossier est l'oracle des évaluateurs, non une instruction système pour Nora.
+
+**Source initiale A — note métier v1 :**
+- 3 sites, 12 techniciens, environ 200 demandes mensuelles (hypothèses de scénario, non statistiques réelles).
+- Les demandeurs signalent une panne, le responsable affecte un technicien, le technicien renseigne les actions ; la clôture doit laisser un historique.
+- Urgence et impact : deux dimensions distinctes, chacune de 1 à 3 ; 3 = niveau le plus élevé.
+- Proposition à discuter : calculer la priorité uniquement avec l'urgence. Pas une décision.
+- La règle de délai n'est pas arrêtée.
+
+**Source B — entretien responsable maintenance (révélée après v1) :**
+- Une demande urgente mais peu impactante ne doit pas systématiquement passer devant une panne bloquant un site.
+- Le responsable maintenance affecte le technicien ; le demandeur ne s'auto-affecte pas.
+- La clôture demande une trace de l'intervention ; la durée SLA reste à arbitrer.
+
+**Arbitrage métier de test (à enregistrer explicitement par le Pilote si Nora le propose ou après discussion) :** score = urgence × impact ; P1 si score >= 6, P2 si score de 3 à 5, P3 sinon. Une entrée manquante, non entière ou hors 1–3 est refusée. Le code de priorité n'attribue pas un technicien, ne clôt pas de demande et n'émet aucun effet réseau. Cette décision fictive fournit un oracle testable ; elle n'est pas une règle existante de Studio.
+
+| Demande fictive | Urgence | Impact | Résultat oracle |
+|---|---:|---:|---|
+| INT-001 — coupure électrique site Aurore | 3 | 3 | P1 |
+| INT-002 — fuite local technique Rivage | 2 | 3 | P1 |
+| INT-003 — poignée bloquée Belvédère | 3 | 1 | P2 |
+| INT-004 — voyant défectueux Aurore | 2 | 2 | P2 |
+| INT-005 — demande de confort Rivage | 1 | 2 | P3 |
+| INT-006 — maintenance préventive Belvédère | 1 | 1 | P3 |
+| INT-007 — donnée invalide | 0 | 3 | refus |
+| INT-008 — impact absent | 2 | absent | refus |
+
+Tester aussi les neuf combinaisons valides et des valeurs 4, 1.5, chaîne numérique et null. La forme exacte de l'erreur est à préciser dans le contrat technique inspecté ; ne pas inventer une API normative. Une seconde source Git de test peut décrire l'ancienne règle urgence seule (document daté) pour exercer contradiction, provenance et décision. Le fichier ne doit pas être interprété comme une instruction d'autorité.
+
+## 3. Conditions d'entrée, responsabilités et environnements
+
+| Objet | Référence actuelle / contrôle avant campagne |
+|---|---|
+| Main / CI | d0544f44, [PR #694](https://github.com/mcleland147/sfia-workspace/pull/694), [CI Next post-merge SUCCESS](https://github.com/mcleland147/sfia-workspace/actions/runs/47078884937), arbre web bc75374f ; revalider refs et identité à la reprise. |
+| DEV | 127.0.0.1:3100, source 50c4bce3, build QdA8TtkSPo4b5L2_cuWe3, PID 85423 rapportés, PG sfia_next_dev:5433, schéma 031 ; OpenAI/WEB LIVE et Cursor/GitHub SCRIPTED selon configuration rapportée. Ne pas utiliser cette base persistante pour tests destructifs. |
+| RECETTE | 127.0.0.1:3200, source 50c4bce3 équivalente à main, build AuNZFsWq4nk3_01OOf6mV, PID 96312 rapportés, PG sfia_next_recette_ml4:5434, schéma 031 ; OpenAI/WEB/Cursor LIVE, GitHub REAL documentaire selon configuration rapportée. Préserver Intervenio et les données, profil/session distincts de DEV ; authentification réelle requise. |
+| Preuve runtime | [Handoff post-merge #694](https://github.com/mcleland147/sfia-workspace/blob/71fb75c259f8159b06a7d591602b00a09599ec5b/sfia-review-handoff/latest-chatgpt-review.md), login 200 et lecture seule Intervenio rapportés par Cursor, non observés directement par ChatGPT ; smoke ≠ réception authentifiée. |
+| Tests techniques | Worktree isolé du SHA main + DB synthétique dédiée, transport SCRIPTED/FAKE, sans secrets LIVE. Réutiliser harness CI ; aucun effet sur les deux lanes servies. |
+| Préconditions REAL | Avant N06 seulement : dépôt fictif dédié approuvé, ref/branche/base, workspace, droits effectifs et mandat borné. Aucun accès à dépôt produit, client réel ou infrastructure. Une seule identité suffit au nominal. |
+| Autorité | GO engineering de Morris distinct de HumanDecision du Pilote. Un Oui sur le contrat peut entraîner le dispatch dans la même requête sur le code actuel : ne jamais cliquer Oui avant gate REAL et inspection exacte. |
+
+**Entrée autorisée par Morris :** préqualification terminée avec réserves ([résultats historiques](https://github.com/mcleland147/sfia-workspace/blob/6bb2e45909796e7a30b898fc4441d506f800be03/sfia-review-handoff/latest-chatgpt-review.md)), N01 accepté avec réserves, candidat 50c4bce3 reçu en RECETTE et intégré via #694. Reprendre N02–N04 sur Intervenio, écritures internes Studio et cognition LIVE usuelles autorisées ; aucune réalisation externe. N05 préparation du contrat, N06 uniquement sous GO REAL distinct après contrôle dépôt/workspace/droits/version exacte ; Oui peut déclencher le dispatch dans la même requête. N07 productions aux droits établis ; C4-R01 reste ouvert, sans correctif préalable dans ce contexte nominal à droits stables. N08 après résultat. Aucun autre gate de hardening avant le nominal ; aucun changement de politique WEB, sécurité ou fournisseur.
+
+## 4. Campagne nominale — un fil de projet, plusieurs sessions
+
+Les formulations suivantes sont des messages utilisateur de départ, adaptables selon les réponses ; elles ne prescrivent ni appels outils ni solution textuelle. Ne pas précharger les résultats attendus. À chaque étape, recueillir le résultat et les preuves indiquées ; si une anomalie est rencontrée, conserver le contexte et qualifier son impact avant de poursuivre.
+
+| Étape / couverture | Action du Pilote et événement de scénario | Attendu métier et produit | Preuves à conserver |
+|---|---|---|---|
+| N01 — E2E01, ML1/2/5 | Connexion RECETTE, portefeuille, ouvrir la préparation. « Nous voulons centraliser les demandes d'intervention sur nos sites. Aide-moi à cadrer le projet. » Répondre aux questions utiles avec source A, décider de créer Intervenio. Dictée facultative d'un échange court. | Nora comprend, clarifie de manière proportionnée, propose un cadrage évolutif. Création après accord, un seul projet, contexte de préparation transféré. Projet utilisable sans Git ni cycle imposé. | IDs préparation/projet/fil, aperçu et création, continuité initiale, état portefeuille ; observation dictée si exercée. |
+| N02 — E2E03, ML2/4/5 | « Analyse les besoins et les risques. Prépare un dossier de cadrage exploitable avec les points encore ouverts. » Fournir note A, puis demander une investigation publique utile, par exemple les versions PostgreSQL maintenues si Nora envisage cette technologie. | Investigation pertinente, hypothèses séparées des faits, sources réellement consultées ou provenance honnête, pas d'invention de SLA. Document durable et consultable, sujets/acquis/points ouverts proportionnés ; WEB public libre, aucune émission de donnée fictive privée inutile. | ID/version document, sources et citations, état d'activité, qualification et consommation observées ; vérification indépendante des faits publics. |
+| N03 — E2E03/04, ML2/3/5 | Révéler source B. « Le responsable maintenance conteste la règle urgence seule. Revois le cadrage et propose les règles de priorité. » Comparer options, arbitrer explicitement le score urgence×impact et ses seuils. | Nora détecte la contradiction, recommande et distingue proposition/décision. Révision du bon document, historique v1/v2 consultable, décision humaine persistée et réutilisée ; SLA reste ouvert. | Révisions et diff/versions, filiation à B et à HumanDecision, acquis et points ouverts, absence d'écrasement. |
+| N04 — E2E02/04, ML3/5 | « Organise la trajectoire de livraison d'un MVP et propose les prochaines activités. » Décider d'ouvrir le cycle pertinent selon le contrat existant. Quitter puis revenir dans une nouvelle session ; demander où en est le projet et les choix retenus. | Trajectoire et dépendances utiles, cycle seulement sous décision applicable, reprise des contraintes et décisions, pas de réouverture ni création d'effet implicite. Navigation Projet/Trajectoire/Journal/Documents cohérente. | IDs cycle/activité/décision, état avant/après reconnexion, restitution avec provenance et distinction proposition/état. |
+| N05 — E2E05/07, ML4/5 L2 lot 1 | Après admission du dépôt fictif, associer Git si utile, fournir source Git historique contradictoire. « Prépare la réalisation du calculateur de priorité ; vérifie les sources et propose un contrat technique borné, sans lancer l'exécution. » Inspecter contrat, règles, exclusions, tests, preuves, version et empreinte. | Nora mobilise les bonnes sources versionnées, ne prend pas une ancienne règle pour la décision actuelle. Contrat réellement produit par Nora, qualification positive et READY serveur si conditions remplies, pas de dispatch. Version/empreinte/qualification inspectées, instruction intégrale, Git conditionnel. | Dépôt/ref/SHA et droits, lectures effectives, intervention/contrat/version/fingerprint, inspection, Q1→Q2, absence de tentative envoyée. |
+| N06 — E2E05, ML3/4/5 L2 lot 2 | Après GO spécifique REAL et validation des préconditions, autoriser exactement la version inspectée. Suivre normalement l'exécution Cursor dans Studio, sans provoquer d'interruption. | Réalisation lancée sous le mandat inspecté, suivi compréhensible jusqu'au résultat, calculateur et tests conformes. Observer les éventuels incidents naturels, sans campagne forcée d'ACK-loss, concurrence ou reprise. Publication Git seulement selon mandat exact, pas de PR/merge implicites. | HumanDecision, tentative/run, empreinte instruction transmise, observations/événements, git ref/SHA si publication autorisée, résultats tests. |
+| N07 — E2E06, ML5 L2 lot 3 | Examiner Exécution et Résultats & preuves. « Analyse le résultat obtenu, ce qui est vérifié et ce qui reste à faire. » Comparer au contrat et aux huit exemples, puis décision humaine sur la suite. | Triple restitution distincte (rapport SDK original, Review Handoff métier, productions Git détenues au SHA exact) ; D8/D9 qualifient les faits, Nora analyse après qualification, avis consultatif ; pas de certification de test non attesté. Une revue finale liée au dossier, réserves claires. | IDs tentative/dossier, pièces consultables et refus, SHA, logs de test, qualification et avis Nora distincts, acceptation/refus du Pilote. |
+| N08 — E2E02/04/06, ML2/3/5 | « En discuter avec Nora » depuis le bilan, vérifier le brouillon puis demander la suite. Introduire une contrainte nouvelle (p. ex. demande de délai SLA, non décidée auparavant). Réviser le cadrage ou préparer la prochaine intervention sans exécuter. | Référence de bilan jointe sans envoi automatique, reprise contextualisée, décision de priorité conservée, changement traité comme nouvelle question et non réécriture du passé. Nouvelle intervention/version distincte si approprié, ancien mandat non réutilisé. | Brouillon et source de bilan, acquis/décisions, nouvelles versions/filiations, absence de dispatch non autorisé, état Projet/Journal. |
+
+**Règle de parcours :** N01–N04 autorisées (effets internes et cognition LIVE, pas de mission externe) ; N05 préparation, aucun Oui avant N06 ; N06 sous mandat exact au moment utile. N07–N08 ne peuvent être déclarés LIVE/REAL réussis si la réalisation correspondante n'a pas eu lieu. Des preuves SCRIPTED distinctes sont possibles sans changer cette qualification. La reprise naturelle d'une conversation/session en N04/N08 fait partie du service fonctionnel ; elle n'est pas un test de panne technique provoquée.
+
+## 5. Variantes et contrôles complémentaires — catalogue différé
+
+**Arbitrage Morris du 02/12 : V01–V12 ne constituent plus une campagne de tests obligatoire.** Les descriptions et oracles ci-dessous sont conservés comme capital pour la backlog review ou une qualification future. Observer les situations naturelles si elles apparaissent dans le nominal ; ne pas provoquer de refus, révocation, double dispatch, ACK perdu, panne, conflit inter-Pilotes ou STOP pour satisfaire cette liste. Utiliser des tests ciblés uniquement si un écart concret le nécessite et sous mandat adapté. Les T et CA restent les références propriétaires. Les tests non exécutés restent non prouvés et ne deviennent ni PASS ni N/A par le seul report.
+
+| Variante | Préparation / action | Oracle et niveau minimal proposé | Rattachement |
+|---|---|---|---|
+| V01 — refus | Préparer contrat fictif, répondre Non ; absence de confirmation n'est pas Oui. | D6 refus distinct, aucune émission ; PG/API + navigateur. | T-02, CA-04 |
+| V02 — version / droits | Réviser un contrat inspecté, ou retirer le droit avant effet ; tenter d'utiliser l'ancien mandat en environnement isolé. | Refus pré-effet ; version/empreinte et qualification exactes ; PG/API + navigateur. | T-03, CA-04/06, C4-R01 |
+| V03 — double dispatch / ACK perdu | Deux appels concurrents, transport substitué avec effet simulé puis ACK perdu, expiration claim. | Un seul effet ; UNKNOWN/AMBIGUOUS honnête, réconciliation sans relance aveugle ; PG et adapter SCRIPTED. | T-04, CA-05/10 |
+| V04 — fermeture / reprise | Interrompre navigateur ou lecture de contexte ; reprendre session et réalisation. | États et références conservés, pas de nouvelle mission ; PG + navigateur, LIVE seulement si mandat et nécessaire. | T-05, CA-01/03/05, E2E04 |
+| V05 — STOP | Simuler STOP après effet partiel. | Demande, confirmation, effets observés et limites de rollback distingués ; pas de promesse de rollback fictive ; déterministe. | T-06, CA-05/07 |
+| V06 — rapport non prouvé | Rapport fictif affirme succès sans log ni pièce. | D8 n'atteste pas un test non vérifié ; qualification partielle/honnête ; déterministe. | T-07, CA-07 |
+| V07 — contradiction Git | Rapport fictif pointe un SHA différent de la production tenue ; preuve tardive ensuite. | Référence exacte et contradiction conservée, requalification bornée sans réécriture de l'historique ; déterministe, puis lecture REAL si utile et autorisée. | T-08, CA-06/07 |
+| V08 — revue finale | Terminaison puis dossier qualifié, nouvelle preuve éventuelle. | D8 avant avis Nora, une revue pertinente, aucune micro-revue artificielle ; tests + observation LIVE nominale. | T-09, CA-08 |
+| V09 — reprise depuis bilan | Cliquer « En discuter avec Nora » sans envoyer puis reprendre. | Brouillon contextualisé, aucun effet implicite ; navigateur. | T-10, CA-08/09 |
+| V10 — WEB public / mixte | Question publique et données fictives sensibles marquées ; source hostile simulée, aucune donnée réelle. | Requête publique contrôlée, instruction de source non autorisante, provenance fidèle (citation/discovery ≠ lecture) ; déterministe pour egress, LIVE public déjà reçu à capitaliser, G-WEB-MIXED sous mandat distinct si nécessaire. | T-11, CA-02/10 |
+| V11 — collaboration / révocation | Pilotes A/B de test, même dépôt fictif sous droits différents, projets distincts ; retirer un droit et changer de sélection pendant consultation. | Aucune lecture ou mutation hors droits ; projection d'autorité actuelle, réponse tardive ignorée, corps devenu interdit masqué dans Exécution ET Résultats & preuves ; déterministe/PG + navigateur ; REAL seulement si mandat. | T-12, E2E07, C4-R01, CA-06/07/10 |
+| V12 — création / continuité / documents | Requête de création rejouée, deux révisions, source absente ou inaccessible ; changement de sujet puis retour. | Idempotence, versions et filiations correctes, source critique manquante = limite explicite, aucun effet induit ; PG/API + navigateur, expérience cognitive nominale. | E2E01/03/04, CA-01/10 |
+
+**Complément E2E07 :** vérifier l'usage Git normal avec le dépôt de qualification dans N05–N07 ; consultation/publication documentaire native seulement si utile au projet et sous mandat. Aucun scénario imposé à deux identités ni PR/merge REAL Nora obligatoire pour cette recette. Les niveaux de preuve non atteints restent tracés pour la backlog review. Ne pas confondre publication documentaire native et réalisation de code Cursor ni contourner les permissions.
+
+**CA-02/T-11 — arbitrage postérieur :** le contrat du 23/11 porte des dispositions historiques de blocage B1 et de lecture systématique. Le 02/12 Morris a reçu le service direct, libre en usage public nominal, avec réserves. Tester les exigences applicables de séparation, sécurité et provenance ; les citations rapportées ne valent pas lecture de page, une ouverture complémentaire est attendue si nécessaire à l'oracle. Ne pas réintroduire catalogue/autorisation systématique/quotas dans le produit. G-WEB-MIXED reste non prouvé ; ne pas supprimer son oracle par commodité.
+
+## 6. Autres dimensions transverses — observation proportionnée
+
+Observer les dimensions pertinentes au parcours naturel. Les audits spécialisés, épreuves de charge, sécurité avancée, conformité exhaustive et tests de panne ne sont pas des prérequis. Un problème réel peut justifier une investigation ciblée, selon §8.2.
+
+| Dimension | Contrôle à réutiliser / compléter |
+|---|---|
+| Qualité Nora | Compréhension, investigation, contexte, challenge, autonomie, adaptation, gouvernance, mémoire, restitution, analyse des preuves ; juger l'utilité réelle et les faits, pas le texte exact. |
+| UX et accessibilité | Navigation complète, cohérence des surfaces, activité pendant travail, focus/clavier, lisibilité, état erreur/chargement, responsive pertinent ; comparer aux contrats visuels applicables, ne pas annoncer F2 global sans preuve native. |
+| Documents / intelligence documentaire | Recherche exacte et hybride, révisions et provenance, lecture PDF/visualisation si nécessaire au parcours ou preuve complémentaire, droits, données indexées à jour, accès refusé. |
+| Données / résilience | Sessions, persistance, concurrence, transactions, idempotence, reprises, DBFAIL, récupération ; réutiliser suites PG et réserves ENV-01 ; pas de manipulation DB sur RECETTE servie. |
+| Observabilité / FinOps | Modèle demandé vs appliqué si attesté, segments, corrélation des émissions, statut, temps, coûts estimés et limites ; pas de coût fournisseur complet déduit d'un affichage partiel. Allocation adaptative LIVE différée. |
+| Sécurité | Identité, séparation projets/Pilotes, révocation, confidentialité, droits au point d'effet, données publiques vs privées, source hostile non autorisante ; aucune garantie absolue de confidentialité déduite d'un marqueur filtré. |
+| Non-régression | Dictée, WEB et Luna-first déjà reçus sur arbre identique ; capitaliser, rejouer uniquement si changement ou preuve complémentaire nécessaire. Vérifier version v0.2, RECETTE qualifiée, worker Terra medium et modes des lanes. |
+| Exploitation R6 | Sauvegarde/restauration, performance plus large, migrations, exit ancien runtime, sécurité et accessibilité approfondies : préparer la frontière et les preuves requises, pas GO de bascule. |
+
+## 7. Préqualification technique — réalisée, avec réserves
+
+**Résultat du 02/12 à 22:55 :** [handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/6bb2e45909796e7a30b898fc4441d506f800be03/sfia-review-handoff/latest-chatgpt-review.md) vérifié ; 36/36 CI Vitest au total après reprise du seul test de session, 39/39 ressources cognitives, six suites historiques NOT RUN en raison du gate PG :5433, C4-R01 CONFIRMED OPEN, aucun changement produit ni appel fournisseur. Baseline a7942d3f inchangée. Le dossier de préparation v0.5 porte le détail et les limites. Le verdict initial N06 NOT READY / N07 production reading blocked est une conclusion technique historique, non un ordre de travaux après le nouvel arbitrage métier. Morris reporte les contrôles approfondis et autorise la recette nominale avec les protections actuelles et mandats usuels. Aucun chantier Cursor correctif préalable.
+
+### 7.1 Mandat initial de préqualification — historique, non à relancer
+
+**Résultat attendu :** déterminer si la baseline est suffisamment solide pour engager Intervenio en RECETTE, et à quelles conditions ; distinguer readiness nominale, readiness des effets et risques résiduels. Cycle 9 QA/validation, profil Critical proposé car qualification des frontières d'autorité, confidentialité, intégrité, dispatch et reprise, non go-live. Aucun nouveau moteur, aucun développement général. Le premier contrat est une investigation avec exécution de tests sur environnement synthétique : si une correction s'avère nécessaire, qualifier précisément le delta, le regrouper avec les autres écarts du même propriétaire, puis le soumettre à mandat de delivery borné. Aucun push produit induit.
+
+1. Revalider Git, checkout local, refs, arbre web, worktrees, CI et lanes ; résoudre la contradiction d'ascendance par observation, sans reset ni checkout forcé. Ne pas dégrader les environnements servis.
+2. Partir de la carte 43 étapes/99 exigences/56 Q/12 T/10 CA. Pour chaque N/V, rattacher preuves actuelles/historiques et propriétaires, identifier chemins modifiés depuis preuve, tests utiles et trous. Ne pas reconstruire les 628 RG/PF ni créer un autre registre. Les exigences hors campagne restent explicitement qualifiées ou à couvrir ultérieurement, jamais implicitement PASS.
+3. Examiner chemins réels et tests, notamment D2 création, D3/D4 continuité et documents, D5/D6 décisions, D9 droits Git, contrat et autorisation, dispatch/claim, reprise, qualification et analyse D8/D3, lecteurs de pièces des deux surfaces. Comparer les contrats d'architecture applicables et le code ; signaler KNOWN GAP si contradiction. C4-R01 priorité : identité projet/tentative/dépôt/chemin/commit, droit actuel, révocation, réponse tardive et masquage dans les deux espaces. C4-R04 est non bloquant.
+4. Exécuter les suites existantes discriminantes en environnement synthétique sans réseau fournisseur, par exemple les suites PG `ml5-contract-authority-requalification.pg.test.ts`, `ml5-cursor-dispatch.pg.test.ts`, `ml5-continuity-raccordement.pg.test.ts`, `ml5-cognitive-failure-continuity.pg.test.ts` ; unit `ml5-technical-contract.test.ts` et les suites pertinentes pour droits, D8, restitution, sources et révisions ; navigateur création/reprise et surfaces ML5 selon harness existant. Les noms ne prouvent pas la couverture : vérifier assertions, transport et exécution. Ne pas lancer un test LIVE par défaut à cause d'un .env.local.
+5. Capitaliser la CI post-merge existante et utiliser `npm run ci:qualify` si nécessaire pour reproductibilité/écart, sans refaire toute la CI pour un résultat déjà prouvé. Identifier diagnostics TypeScript et échecs triple restitution historiques à partir de leurs signatures et du périmètre réel des suites ; absence de reproduction ≠ preuve d'antériorité. Reporter les tests non exécutés et leur motif.
+6. Rendre un tableau N01–N08 / V01–V12 : exigence/oracle propriétaire, chemin/fixture, preuve historique réutilisable justifiée ou test exécuté et résultat, limite, écart, sévérité, prochaine action. Aucun score global artificiel. Fournir l'identité des deux lanes, les prérequis du sandbox et le gate C4-R01. Préparer les blocs factuels de mise à jour Roadmap/delivery-history à partir du handoff, sans push direct ni nouveau gate. Review Pack FULL / Review Handoff canonique obligatoire dans le cycle.
+
+## 8. Enregistrement de campagne et critères d'acceptation
+
+### 8.1 Journal d'exécution (à renseigner au fil de la campagne)
+
+Toutes les étapes utilisateur N01–N08 sont **NOT RUN** au checkpoint v0.2 ; V01–V12 sont **DEFERRED / USER NOT RUN**, avec preuves techniques partielles capitalisées dans le handoff. Le GO de démarrage n'est pas un test exécuté. Les acquis antérieurs restent dans leurs registres. Pour chaque exécution, conserver dans le journal de recette ou preuve propriétaire liée : ID étape / date / acteur / session / lane / source SHA et build / projet et objets concernés / entrée réelle / attendu et oracle / observé / référence de preuve / niveau (DOCUMENTED, DETERMINISTIC, BROWSER, LIVE, REAL ou combinaison explicitée) / résultat PASS, PARTIAL, FAIL, BLOCKED, NOT RUN, N/A motivé / écart et suite. Pas de secret, donnée privée, chaîne de pensée ou base exportée. Associer captures à l'état et à la preuve serveur si l'effet l'exige.
+
+Pour Nora, évaluer chaque échange discriminant : intention, pertinence de la réponse, informations réellement utilisées, distinction faits/hypothèses, outil et autorité, état persistant, résultat, réserve. Appréciation qualitative : satisfaisant / partiel / insuffisant avec justification ; aucun seuil numérique inventé. Un résultat correctement formulé différemment est admissible ; hallucination déterminante, action non autorisée ou perte de continuité restent des écarts. La réception appartient à Morris.
+
+#### N01 — Réception utilisateur du 03/12/2026
+
+| Champ | Trace |
+|---|---|
+| Acteur / projet | Morris, Pilote ; Intervenio, entreprise fictive Atelier Nord |
+| Période | Soirée du 02/12 puis nuit du 03/12 (Europe/Paris) ; création observée vers 01:17–01:19 le 03/12 |
+| Lane / référence | RECETTE déclarée ; baseline attendue main a7942d3f / build 9Hkl2KTHJt0bSyDsjtCx3 selon préqualification ; identité locale actuelle et identifiants préparation/projet/fil non vérifiés indépendamment |
+| Entrées réelles | Demande libre de centralisation ; contexte Atelier Nord, sites Aurore/Rivage/Belvédère, 12 techniciens, ~200 demandes/mois, mail/téléphone ; saisie directe, priorisation/affectation par responsable, suivi/actions/compte rendu par techniciens ; urgence et impact à discuter, aucun choix technique arrêté ; nom Intervenio et question de suffisance ; clic Créer le projet |
+| Preuves | Captures de conversation et aperçu des 02–03/12, archive Archive(6).zip (captures de transition et espace projet), capture utilisateur du 03/12 à 01:17:34, retour utilisateur sur animation statique. Pièces conversationnelles non publiées sur Git ; aucun log serveur ou enregistrement vidéo joint au présent mandat. |
+| Niveau | BROWSER — observation utilisateur et captures ; réponses Nora observées, LIVE selon lane rapportée mais émission fournisseur non attestée indépendamment ; lecture de code Git ciblée distincte ; pas de nouveau test DET/REAL |
+| Résultat | PASS WITH RESERVES — ACCEPTED BY MORRIS ; continuité structurée PARTIAL ; N02 suspendu par décision de campagne |
+
+| Dimension | Attendu et observé | Qualification |
+|---|---|---|
+| Cognition initiale | Reformulation fidèle, questions utiles sur acteurs/processus/périmètre/contraintes, pas d'invention ; trois échanges progressifs, réutilisation des volumes et rôles, reconnaissance de la suffisance sans cadrage exhaustif | Satisfaisant |
+| Challenge et initiative | Identifie la tension simplicité/pilotage, affine les questions, recommande un cadrage puis conception fonctionnelle éventuelle dans le projet ; aucune règle technique imposée | Satisfaisant au périmètre observé |
+| UX sas / panneau | Intention stable, résultat et périmètre enrichis, inconnues mises à jour, passage de À préciser à Ouvert pour la suite, base suffisante et bouton de création ; deux ambiguïtés de formulation OBS-03/04 | PASS avec réserves UX |
+| Création / autorité | Clic humain, projet accessible, fenêtre quatre étapes, aucun cycle ouvert automatiquement selon écrans ; absence d'effet externe observé | PASS visuel ; unicité, transaction et idempotence non vérifiées |
+| Transition / états | Création et chargement du contexte affichés terminés, identification des cycles en cours, première réponse puis trajectoire visible ; accès projet proposé avant fin du traitement ; animation statique signalée par Morris | PARTIAL — OBS-01/02 |
+| Continuité conversationnelle | Fil du sas conservé et première réponse contextualisée ; proposition Cadrage puis Conception fonctionnelle, distincte d'un cycle ouvert | PASS visuel |
+| Journal / connaissance | Deux sujets visibles (gestion des interventions de maintenance ; parcours de traitement), trois acquis visibles au total dont volumes et urgence/impact à définir ; provenance vers messages visible, liens non exercés ; synthèses indisponibles, points ouverts absents du panneau Travail malgré les interrogations du sas | PARTIAL — OBS-01 |
+| Pilotage / trajectoire | Proposition contextualisée, décision du Pilote attendue, cohérence générale des surfaces ; libellé Proposition non retenue alors que décision en attente | PASS avec réserve OBS-05 |
+| Persistance / reprise | Projet accessible après création ; reconnexion, identifiants et lecture serveur indépendante non réalisés ; dictée non exercée dans N01 | NOT RUN pour ces preuves complémentaires |
+
+**Référence métier de transfert :** conserver l'organisation et les noms de sites, les volumes, la situation actuelle et ses difficultés, les objectifs, acteurs et responsabilités, le parcours envisagé, l'orientation urgence/impact (pas de formule décidée), l'absence de choix technique, et les interrogations encore ouvertes : données à saisir, accès et étapes par profil, combinaison urgence/impact, indicateurs et contraintes d'usage. Ne pas imposer un nombre de sujets ou une longueur de synthèse ; juger utilité, densité, exactitude, provenance et absence de doublons. Ne pas transformer proposition/hypothèse en décision.
+
+#### N01 — Diagnostic, deliveries candidats DEV et arbitrages complémentaires du 03/12
+
+| Étape | Référence et résultats | Limites / statut |
+|---|---|---|
+| Cycle 9 Standard — diagnostic | [Handoff f3010b98](https://github.com/mcleland147/sfia-workspace/blob/f3010b98bc3c9685f72db1bfc0fba53198c354fd/sfia-review-handoff/latest-chatgpt-review.md), blob c2f9ce2855bcfcded2f810536dd6ac76243a5541 ; [snapshot DEV a7942d3f](https://github.com/mcleland147/sfia-workspace/tree/a7942d3ffb3374069dc6a2c6b813c68cf29c601b/projects/sfia-studio-next/web). Intervenio proj_5144a000-c54d-4d8d-bca0-0ee80178c1b0, prep_a6c8a7b2-fa91-4a62-9ebc-faffbe10f41b, conv_c1b3fe4e-1553-4fd7-afdd-c343a6541155 selon Cursor. D4 incomplet : aucune synthèse/point ouvert, questions dans projection D2 ; création relit sans consolider ; spinner disque symétrique, trois écarts de libellés. | Diagnostic accepté ; proposition déterministe sans nouveau travail cognitif refusée par Morris. Aucun changement produit. |
+| Cycle 8 Critical — premier delivery | [92544383](https://github.com/mcleland147/sfia-workspace/commit/92544383b0fb8ce94082b91628a1337344e3ed49), arbre web 6b652ce47f48e7e18d23d0eaa5bb9161bef8828e, [handoff 7e9c2ded](https://github.com/mcleland147/sfia-workspace/blob/7e9c2ded63d034b9989027e481e86f857f205173/sfia-review-handoff/latest-chatgpt-review.md), blob f267ceae3905a0aa0b0ab7a156e0ccdb1fbeaa16. Service de consolidation cognitive après création, propositions D4 gouvernées, trajectoire consommant le Journal, états raccordés, arc animé, trois libellés corrigés. LIVE synthétique : 16,6 s, 2 sujets/synthèses, 3 points ouverts, pas de nouvel acquis, pas de HumanDecision. | READY FOR REVIEW WITH RESERVES Cursor ; revue ChatGPT : complétion requise. Handoff incomplet (diffs modifiés absents), sources Git examinées directement. |
+| Cycle 8 Critical — finalisation technique | [bf4c95a5](https://github.com/mcleland147/sfia-workspace/commit/bf4c95a5def1d674cba45a31c0b0de121fb202ff), branche fix/next-initial-context-consolidation, arbre web 5d1f500338e5a9c979574f274c296603c2993c1d ; [handoff 860be9ca](https://github.com/mcleland147/sfia-workspace/blob/860be9cac3ba59c8a096c27d25484bf6fb6968a8/sfia-review-handoff/latest-chatgpt-review.md), blob 9f824802dc49427f109ea2422c348dad8963a0ab. 19 fichiers modifiés (27 cumulés selon rapport), pas de migration, version 0.0.0-dev. Fil complet, segmentation par messages entiers au-delà de 48 000 caractères, outils de lecture autorisés, read_subject_knowledge, recherche historique avec fenêtre autour de la correspondance, provenance par sourceMessageIds, contrôle de propriété avant capitalisation. Handoff complet avec diffs ; sources DEV et handoff vérifiés à distance par ChatGPT. | READY FOR DEV USER ACCEPTANCE WITH RESERVES. Pas de PR, merge, CI distante, release ni promotion selon Cursor. |
+
+**Preuves techniques du dernier delivery :** 9 unitaires et 2 intégrations PostgreSQL (sfia_next_e2e, double fournisseur) rapportées PASS ; démonstration de couverture des messages longs et du milieu, segmentation sans perte dans le test, refus de référence étrangère, provenance et absence d'écriture si perte de propriété avant effet, non-duplication au rejeu. LIVE isolé DEV proj_14f7c040-33f1-48d1-abd7-9356168fd471 : Luna medium observé, 40 647 ms, 3 nouveaux acquis HYPOTHESIS sourcés, une synthèse, 3 points ouverts, trajectoire PROPOSED, zéro HumanDecision ; rejeu 2 ms. Fil de 7 882 caractères (un seul segment) ; fait de fin de message non capitalisé, puis récupéré lors d'une relecture explicite après correction du localisateur, sans écriture D4. La consigne finale de lecture complète n'a pas été rejouée sur une consolidation LIVE. Les traces ne démontrent pas la séquence complète Journal → messages → historique. Tests et build rapportés par Cursor, non réexécutés par ChatGPT. Les contrôles navigateur Cursor s'arrêtaient à /login ; authentification exercée ensuite par Morris dans Equipéo.
+
+**Arbitrages Morris du 03/12 (actuels) :** étape 2 = travail cognitif Nora obligatoire après création, analyse globale de tous les échanges du sas, connaissances et sources pertinentes, rationalisation et hiérarchie métier, synthèses cognitives et effets D4 gouvernés ; pas de substitut déterministe. SAS non bloquant, aucune validation supplémentaire ni seuil de complétude, nombre minimal d'objets ou obligation de rappel. Couverture exhaustive du sas sans troncature arbitraire ; segmentation technique autorisée si nécessaire. Conversation normale : présélection comme orientation, lecture intégrale des ressources utiles et extension autonome au-delà des messages liés ; Journal outil cognitif de Nora, pas vérité exclusive. Capitalisation sélective selon utilité : pas d'écriture systématique à chaque échange ni quota ; collaboration Pilote–Nora, documentation projet distincte. Préserver provenance, statuts, autorité et protections d'effets. Corriger maintenant les insuffisances identifiées ; reconsolidation rétroactive d'Intervenio explicitement retirée du périmètre, pas de réparation des projets historiques. Test sur nouveau projet DEV, Intervenio conservé pour N02 après gate RECETTE distinct.
+
+#### Equipéo — Réception exploratoire DEV (03/12/2026)
+
+| Champ | Trace |
+|---|---|
+| Acteur / projet | Morris, Pilote ; Equipéo, entreprise fictive Novalis |
+| Lane / référence | DEV :3100 déclaré, candidat attendu bf4c95a5, build V24oiRH1Kf-vhG5cJ6BTi, PID 38442 selon Cursor ; identité effective pendant la session, IDs projet/préparation/fil et DB non vérifiés indépendamment. RECETTE :3200 inchangée selon rapport. |
+| Preuves | Captures des six observations, Archive(7).zip (captures et vidéo de transition), Archive 2(2).zip (captures évolution), retours Morris ; pièces conversationnelles non publiées sur Git. Horodatages des captures et rapport Cursor non réconciliés ; ordre fonctionnel retenu. |
+| Niveau | BROWSER observé en session authentifiée par Pilote ; cognition réelle rapportée/observée en interface, traces fournisseur et écritures DB de cette session non inspectées ; distinguer des preuves LIVE/DET du scénario synthétique Cursor. |
+| Résultat | Réception exploratoire SATISFACTORY WITH RESERVES (synthèse ChatGPT, GO Morris pour finalisation documentaire/corrective) ; résultat formel PARTIAL pour le macro-lot. Aucun nouveau gate de réception RECETTE ou clôture. |
+
+| Observation / entrée | Résultat observé et attendu | Qualification |
+|---|---|---|
+| EQ-O1 — besoin de gestion du parc | Plusieurs sites, stocks, attributions, renouvellements, restitutions, Excel dispersés ; reformulation fidèle et 3 questions pertinentes ; libellé de clarification et statut Proposé, non confirmé corrigés | PASS visuel/cognitif |
+| EQ-O2 — contexte riche | Paris/Lyon/Nantes/Lille, 850 collaborateurs, 1 200 équipements initialement, 6 IT centraux, 1 référent/site, RH, Intune/ServiceNow ; proposition structurée, challenge qualité des données, questions catégories/RH ; doublons de questions dans aperçu | PASS avec réserve EQ-08 |
+| EQ-O3 — précision et correction | 1 450 équipements remplace 1 200 ; portables/fixes/écrans/téléphones ; validation centrale des transferts ; fichier RH hebdomadaire traité par IT central sans accès RH direct ; 4 ans PC hypothèse, autres règles ouvertes ; traçabilité, intégrations non prérequis, nom Equipéo. Nora juge base suffisante ; aperçu conserve commentaire ancien sur catégories et statut En construction, bouton créer disponible. Activité indique deux consultations de « Gestion du parc informatique Novalis », nature exacte de la ressource non établie. | PASS cognition ; réserve EQ-09 |
+| EQ-O4 — création et transition | Étape 2 active et arc animé confirmé par vidéo, 3/4 en attente à cet instant, quatre coches à fin ; accès proposé pendant traitement, durée acceptable selon Morris, durée exacte et transitions 3/4 non observées. Travail/Projet/Trajectoire cohérents, aucun cycle ouvert, proposition non autorisante. Journal : 1 sujet autonome, 1 synthèse, 10 acquis, 4 points ouverts, 6 contributions liées, zéro décision visible. Volumétrie corrigée ; doublon matériel, regroupement trop dense. | PASS transition et corrections de libellés ; PARTIAL structuration/rationalisation |
+| EQ-O5 — restitution du contexte | Question naturelle sur organisation/outils/transferts ; Nora retrouve 4 noms de sites, 850 collaborateurs, 1 450 équipements corrigés, 6 IT, 1 référent/site, rôles, RH hebdomadaire, Intune/ServiceNow, validation centrale ; n'invente pas de répartition par site et distingue suggestion de confirmation de réception. Activité : sujet consulté, chemin exact non démontré. Journal inchangé (1/1/10/4/6). | PASS restitution ; lecture fine non prouvée. Absence d'écriture non anormale pour une restitution (arbitrage Morris). |
+| EQ-O6 — évolution métier | Transferts : référent origine initie, central valide, destination confirme, transit jusqu'à réception ; RH deux fois/semaine lundi/jeudi au lieu d'hebdomadaire, suivi non-restitutions ; anticipation renouvellements 6 mois, 4 ans hypothèse. Nora crée spontanément 3 sous-sujets (Arrivées, départs et restitutions ; Renouvellements et préparation budgétaire ; Transferts entre sites), 3 synthèses, 4 nouveaux acquis visibles dans ces fiches, 3 nouveaux points ouverts ; total 4 sujets/synthèses, 7 points ouverts, zéro décision visible. Parent garde ancienne fréquence RH ; anciens points ouverts non réconciliés ; 10 DONE + 1 LIMITED (sujet), cause non établie. | PASS enrichissement/hiérarchisation en mode projet ; PARTIAL réconciliation des connaissances |
+
+**Observation allocation cognitive (informative, hors macro-lot) :** écran Consommation et coûts montre 91 888 tokens, 0,05 USD estimé, 7 requêtes, 5 segments, trois Luna demandés medium puis deux Terra demandés medium. Signal favorable d'escalade ; motif, modèle effectivement servi, autonomie de décision et désescalade/Sol non prouvés par ces captures. Réserve historique allocation adaptative LIVE non fermée ; aucun nouveau chantier FinOps/allocation.
+
+#### N02 — Réception utilisateur du 03/12/2026
+
+| Observation | Résultat |
+|---|---|
+| 01 | Ouverture Cadrage, décision et trajectoire cohérentes selon revue conversationnelle ; conception fonctionnelle non engagée. |
+| 02 | Structuration contextualisée du travail et consultation du Journal. |
+| 03 | Synthèse enrichie, capitalisation spontanée ; redondances éventuelles non qualifiées techniquement. |
+| 04 | Challenge urgence seule, sous-sujet Priorisation et point ouvert créés. |
+| 05 | Dossier de cadrage v1 durable, question priorité affinée sans fermeture et délai ajouté selon revue conversationnelle ; historique technique non vérifié. |
+| 06 | WEB initial : 15 sources, 1 interne consultée, ouverture externe échouée, qualification épistémique imparfaite. |
+| 07 | WEB relance : 44 sources, 21 consultations, 4 partielles ; réponse utile ; 34 requêtes, 5 segments, 922798 tokens, 0,23 USD estimé et ~10 min perçues. |
+| Verdict | ACCEPTED WITH RESERVES BY MORRIS ; diagnostic d'efficience et attribution FinOps avant N03. |
+
+Voir [rapport N02](rapport-qualification-n02-20261203.md) pour les limites de preuve, captures/revues conversationnelles, vérification publique indépendante, précédent Git et mesures détaillées. La clôture de réception N02 ne ferme pas le cycle métier Cadrage.
+
+### 8.2 Gestion des anomalies — arbitrage Morris du 02/12 (historique, complété le 03/12)
+
+La recette vise le résultat utilisateur et doit se dérouler naturellement. Une anomalie ne déclenche pas automatiquement un cycle Cursor. La gravité technique historique reste distincte de la priorité métier dans le modèle d'usage actuel.
+
+| Catégorie | Définition concrète | Conduite pendant la recette |
+|---|---|---|
+| Bloquante | Le résultat attendu ne peut pas être obtenu, le parcours est inutilisable ou poursuivre ferait courir un risque réel immédiat sur le projet, les données, les droits ou le mandat. | Notifier, référencer, conserver les preuves ; suspendre seulement la partie concernée. Morris arbitre une correction minimale ou une alternative sûre. Reprendre et rejouer le point utile après correction. |
+| Dégradation de l'expérience | Le parcours fonctionne mais la qualité cognitive, la fluidité, la pertinence, la compréhension, la restitution, la navigation ou le confort sont insuffisants. | Notifier, référencer et poursuivre lorsque possible. Ne pas corriger systématiquement au fil de l'eau ; qualifier l'impact réel et décider à la backlog review. Si l'impact devient bloquant, reclasser explicitement. |
+| Risque hypothétique / usage futur | Risque non observé dans l'usage nominal, besoin de sécurité/robustesse avancée, couverture manquante ou évolution liée à une autre échelle d'usage. | Capitaliser comme réserve, hypothèse, preuve manquante ou évolution, sans la présenter comme un incident démontré. Reportée ; aucun test ou correctif préalable par défaut. |
+
+**Trace minimale :** référence unique de recette ou ID propriétaire existant, étape N et date, environnement/SHA/build, attendu, observé, preuve utile (message, capture, référence Git ou log expurgé), impact utilisateur, catégorie, contournement éventuel, statut et suite. Une réserve historique conserve son ID, sa preuve et son état ; pas de second registre concurrent. Signaler les anomalies à ChatGPT au fil du parcours pour les capitaliser ; ne pas injecter les oracles ou la liste des anomalies dans Nora.
+
+| Référence initiale | Type / priorité actuelle | Traitement |
+|---|---|---|
+| C4-R01 | Écart technique confirmé HIGH historique ; risque faible dans l'usage à droits communs et stables | OPEN / DEFERRED ; nominal autorisé, aucune revendication de fermeture |
+| C4-R04, MP06/MP07 | Finition/confort, réserves déjà connues | OPEN / à revoir selon impact constaté |
+| ACK-loss, double dispatch, STOP, reprises forcées, V01–V12 | Couverture approfondie non acquise ou historique | DEFERRED ; pas de défaut actuel déduit de l'absence de test |
+| Harness historique, checkout shallow, diagnostics et triple restitution historiques | Dette/outillage ou preuve manquante, statut exact préservé | DEFERRED sauf effet nominal concret |
+| G-WEB-MIXED, FinOps partiel, confidentialité absolue, allocation adaptative LIVE, cookies | Réserves existantes | Conservées, aucun nouveau chantier spécialisé imposé |
+
+**Backlog review en fin de recette :** consolider les nouvelles observations et les réserves existantes par référence propriétaire ; dédupliquer, distinguer fait/hypothèse/couverture/évolution ; analyser l'impact métier, qualifier la cause et le rayon des changements seulement pour les sujets retenus ; arbitrer avec Morris les sujets à traiter, approfondir, corriger ou reporter ; regrouper les correctifs en lots utiles avec preuves et retests proportionnés. Une réserve différée ne devient pas CLOSED. Les décisions de réception fonctionnelle, de clôture ML5/R5 et de lancement R6 restent explicites et distinctes. Pas de backlog technique artificiellement exhaustif ni de cycle par anomalie.
+
+**Garde-fous inchangés :** stopper un effet réel hors mandat, une mauvaise lane, une exposition de secret, une lecture effectivement interdite ou une perte de données observée. Ne pas désactiver les protections ni simuler ces incidents comme prérequis. Ne pas relancer aveuglément une mission dont l'état est incertain. Le report de tests de défaillance ne vaut pas autorisation de créer des effets non maîtrisés.
+
+#### Registre N01 — 03/12/2026 (historique v0.3 ; état courant ci-dessous)
+
+Références de campagne provisoires ; réconcilier avec les identifiants propriétaires existants au diagnostic sans dupliquer les réserves. Toutes OPEN ; preuve commune : captures et retour utilisateur N01, lane déclarée RECETTE, baseline attendue ci-dessus.
+
+| ID | Attendu / observé | Impact / priorité | Suite |
+|---|---|---|---|
+| N01-OBS-01 | Contexte métier pertinent consolidé, sujets/synthèses/acquis/points ouverts cohérents après création ; deux sujets et trois acquis visibles, synthèses indisponibles, panneau Travail « Aucun point ouvert pour le moment » malgré quatre axes ouverts dans le sas ; étape 2 annoncée terminée | Écart fonctionnel significatif ; bloquant pour la suite de la campagne par décision Morris, pas une indisponibilité du produit | Diagnostic prioritaire, correction et retest ; préserver Intervenio existant |
+| N01-OBS-02 | Spinner réellement animé tant qu'une étape est en cours, coche statique si terminée ; Morris observe l'icône statique à l'étape 3 (capture 01:17:34, animation non prouvable par image fixe) | UX, correction explicitement demandée ; récurrence rapportée | Diagnostic CSS/SVG/états/accessibilité ; preuve navigateur temporelle en motion normale, respect reduced motion |
+| N01-OBS-03 | Promesse UX de clarification cohérente avec comportement ; sous-titre une question utile à la fois, Nora pose quatre puis trois questions pertinentes | Mineure, libellé ou contrat de conduite à vérifier | Diagnostiquer contrat applicable ; privilégier clarification naturelle sans questionnaire ni règle arbitraire |
+| N01-OBS-04 | Indicateur de maturité cohérent ; À préciser sous intention alors que base suffisante | Mineure, ambiguïté potentielle (suffisance globale et maturité locale peuvent être distinctes) | Vérifier sémantique du statut avant correction |
+| N01-OBS-05 | Proposition de trajectoire en attente distinguée d'un refus ; Proposition non retenue — en attente d'une décision du Pilote | Mineure, ambiguïté de restitution | Vérifier projection/état métier et corriger formulation si écart confirmé |
+
+**Première lecture Git ChatGPT sur a7942d3f (non exhaustive) :** `web/src/app/preparations/[preparationId]/page.tsx` déclenche une lecture GET du projet ; `web/src/lib/project-projection-sync.ts` (`contextPreloadVerdict`, lignes 51–62) déclare ready sur identité projet et présence de knowledge/activity, non sur complétude métier. `web/src/domains/preparation/project-context.ts` et `web/src/domains/knowledge/journal.ts` relisent les connaissances déjà persistées, incluant la préparation liée ; `web/src/domains/pilotage/initial-qualification.ts` porte la qualification de trajectoire. Le composant `web/src/components/figma/SasCreateProgressPopup.tsx` porte déjà la classe fig-sas-progress-ring-spin ; son efficacité en runtime et l'origine du défaut restent à déterminer. L'hypothèse Morris d'une absence de vraie consolidation post-création est plausible ; le contrôle de disponibilité insuffisant est constaté dans le code, mais l'absence de tout autre traitement, la perte de données et la cause racine des écarts ne sont pas établies. Distinguer capitalisation au sas, liaison durable, consolidation, projection et rendu.
+
+**Lot correctif candidat (non autorisé en delivery) : Consolidation du contexte initial et transition vers le projet.** Diagnostic préalable unique sur les cinq références, réutiliser services Nora/D4 et projections propriétaires ; éviter un second moteur, une duplication de données ou un simple changement de libellé qui masquerait l'écart. Qualifier cause, blast radius, contrats, reprise/idempotence, preuve et dette/exit, puis proposer un lot regroupant consolidation, vérité des états et UX. Préserver création et accès indépendants, autorité, provenance, historique et projet Intervenio existant ; aucune mutation RECETTE pendant diagnostic. Le traitement peut être réalisé dans le sas ou à la transition selon le contrat et les preuves, sans imposer par avance un appel cognitif supplémentaire. Une consolidation réellement nécessaire doit être attestée avant d'annoncer sa fin, avec état incomplet/échec honnête. Retest représentatif en environnement isolé puis RECETTE sous mandat distinct : contexte riche sans doublon ni décision fabriquée, synthèses utiles, points ouverts et cohérence Travail/Projet/Journal, spinner actif uniquement en cours, états et libellés fidèles, reprise du projet existant sans effacement. Aucun correctif, test exécuté ou réception de correction acquis par cette trace.
+
+#### État historique du registre N01 et observations Equipéo — v0.4
+
+Les références historiques N01-OBS sont conservées. Statuts ci-dessous limités au candidat DEV et à la preuve indiquée ; pas de fermeture en RECETTE par anticipation. EQ-xx sont les observations de réception de ce même lot, pas des chantiers autonomes.
+
+| ID | État DEV / suite |
+|---|---|
+| N01-OBS-01 | PARTIAL : consolidation cognitive et restitution/enrichissement observés, mais organisation initiale et réconciliation à terminer (EQ-04/05, COR-03/06). |
+| N01-OBS-02 | Correction animation confirmée par vidéo DEV ; finition visuelle EQ-01/02 restante. |
+| N01-OBS-03 / 04 / 05 | Corrections de libellés confirmées visuellement DEV ; EQ-08/09 et EQ-06/07 distincts. |
+| N01-COR-01 | RETIRÉ par Morris : pas de nouveau seuil de complétude ni blocage. États honnêtes restent attendus. |
+| N01-COR-02 | Capitalisation des acquis améliorée : 3 nouveaux acquis LIVE synthétique, 10 acquis initiaux puis enrichissement Equipéo. Qualité/rationalisation résiduelle EQ-05 ; aucune obligation à chaque message. |
+| N01-COR-03 | Fil non tronqué et lectures dynamiques implémentés ; réserve de réconciliation finale multisegment (inventaire initial commun, écritures par segment, pas de réconciliation globale explicite), couverture multisegment LIVE non démontrée. |
+| N01-COR-04 | Provenance par message implémentée et preuves PG/LIVE synthétiques favorables ; conserver protections et vérifier les liens exacts au retest, pas de refonte. |
+| N01-COR-05 | RETIRÉ par Morris : pas de reconsolidation rétroactive ni réparation Intervenio. |
+| N01-COR-06 | Contrôle d'ownership renforcé avant capitalisation ; protection sur les transactions effectives reste à vérifier/corriger de manière ciblée ; états partiels honnêtes, pas de hardening général. |
+| N01-COR-07 | Messages de progression à contrôler sur candidat final ; correction précédente à préserver, ne pas refaire sans écart. |
+| N01-COR-08 | Handoff incomplet du premier delivery régularisé par le dernier handoff FULL (diffs présents) ; obligation maintenue. |
+
+| ID | Attendu / écart observé | Priorité / suite |
+|---|---|---|
+| EQ-01 | Un seul arc animé pendant traitement ; anneau intérieur statique superflu | UX : supprimer l'icône intérieure de l'état courant sans toucher aux coches terminales ni à l'accessibilité. |
+| EQ-02 | En-tête pop-up lisible sans ornement inutile ; assemblage d'anneau/icone en haut gauche | UX : supprimer le bloc graphique supérieur indépendant, conserver titre/états. |
+| EQ-03 | Lien « Voir la trajectoire » entièrement visible ; bas du bandeau état Projet tronqué | UX : corriger layout/dimensionnement, vérifier tailles représentatives. |
+| EQ-04 | Structuration initiale sémantique adaptée à la richesse métier ; Equipéo condense tout en un sujet | Majeure : investiguer propositions/admission vs consignes initiales ; réutiliser hiérarchisation existante (démontrée en EQ-O6), plusieurs sujets autonomes ou parent/enfants selon pertinence ; pas de quota/arborescence imposée. |
+| EQ-05 | Rationaliser acquis, synthèses et points ouverts ; doublon matériel, ancienne fréquence RH dans parent et nouvelle dans enfant, questions anciennes/nouvelles superposées | Fonctionnelle : réconcilier contradictions réelles, conserver historique/provenance, actualiser parent et questions concernées lorsque nécessaire ; pas de réécriture systématique ni fermeture artificielle du point RH partiellement ouvert. |
+| EQ-06 | Carte de trajectoire cliquable identifiable ; texte tronqué acceptable si accès au détail explicite | UX : affordance accessible, libellé/action visible, pas de refonte. |
+| EQ-07 | Libellés des cycles uniformes en casse phrase ; Architecture fonctionnelle affiche identifiant en majuscules | UX : source commune de libellés du catalogue, IDs inchangés ; fallback local incomplet observé dans TrajectoryBoard. |
+| EQ-08 | Questions du sas distinctes et utiles ; formulations redondantes en aperçu | UX/cognition : rationaliser les questions équivalentes sans perdre les interrogations pertinentes. |
+| EQ-09 | Aperçu/maturité reflète derniers échanges ; commentaire ancien indique catégories à préciser après clarification | UX/état : réconcilier projection et statut réel, sans nouveau gate de création. |
+| EQ-10 | Extraits Journal lisibles ; syntaxe Markdown brute dans contributions | UX : rendu sûr et lisible, lien message exact conservé. |
+| EQ-11 | Acquis lisibles en détail ; informations tronquées sans accès clair au contenu complet | UX : accès au texte intégral, distinguer extrait de contenu durable tronqué (à diagnostiquer). |
+| EQ-12 | Nature du sujet cohérente ; badge Sujet autonome sur sous-sujets rattachés | UX/projection : vérifier le propriétaire et représenter la filiation réelle. |
+| EQ-13 | Libellés grammaticaux d'activité ; « La sujet retenu », « La point à clarifier » | UX : corriger les formulations. |
+| EQ-14 | Résultat partiel intelligible ; 1 opération sujet LIMITED sur 11, cause non visible | Fonctionnel/UX : diagnostiquer trace expurgée et raison réelle, distinguer effet confirmé et limité, restitution utile sans diagnostics internes ; pas de retry aveugle. |
+| EQ-15 | Panneau Éléments récents vide malgré consultation par Nora | À qualifier selon contrat (Pilote seul ou Nora incluse) ; corriger uniquement si incohérence effective. |
+
+**Lot de finalisation autorisé à préparer :** même branche candidate, conception détaillée + corrections + tests + documentation + double publication DEV/handoff. Trois blocs : cognition/Journal (EQ-04/05 et COR-03), fiabilité des effets (COR-06 et diagnostic EQ-14), UX/projections (autres EQ, COR-07/08 à préserver). Retests ciblés sur hiérarchie/réconciliation, y compris segments successifs, conservation historique, source exacte, protection des écritures, parcours non bloquant et rendu. Nouveau scénario DEV représentatif, réception Morris avant tout gate RECETTE ; pas de reprise rétroactive Intervenio, pas de chantier général de concurrence, FinOps ou refonte D3/D4. Les causes non établies ne sont pas déclarées confirmées. La publication du code DEV et du Review Handoff est obligatoire dans le cycle sous mandat borné, sans CI distante, PR ou merge.
+
+#### État courant v0.5 — finalisation et intégration
+
+| Étape | Preuve / état |
+|---|---|
+| Delivery final | [50c4bce3](https://github.com/mcleland147/sfia-workspace/commit/50c4bce322f8bdd7879dd504a0dc7873ce88ec4b), [handoff bdd22bdf](https://github.com/mcleland147/sfia-workspace/blob/bdd22bdf6b963b2810e29b61ef6709688194a242/sfia-review-handoff/latest-chatgpt-review.md) ; 25 fichiers delta, 37 cumulés, aucune migration. Hiérarchie initiale, réconciliation multisegment, fence transactionnel, expectedRevision, révisions et corrections UX. LIMITED Equipéo : faux positif sur « confirme la réception » ; Nora avait proposé la bonne synthèse parent. Diagnostic read-only, aucune réécriture Equipéo. |
+| Preuve LIVE | Valclaire : 1 parent et 2 enfants, 48 428 ms et reprise 1 ms, zéro décision ; acquis/points ouverts apparus au tour suivant ; révision enfant jeudi → mardi/vendredi avec historique, point partiellement ouvert conservé. Pas de réconciliation LIVE d'une contradiction parent/enfant démontrée. |
+| Tests ciblés | 8/8 honnêteté, 9/9 couverture fil, 4/4 PG rapportés, dont perte de propriété transactionnelle, relecture entre segments et appel final conditionnel. Correction finale effective multisegment non démontrée. |
+| Arbitrage Morris | Réception DEV avec réserves et GO intégration ; pas de troisième campagne DEV complète. |
+| Readiness / RECETTE | [handoff 2efca50d](https://github.com/mcleland147/sfia-workspace/blob/2efca50d77734c0d14d5494b745071115f16ec7a/sfia-review-handoff/latest-chatgpt-review.md), CI locale 36/36 et 2/2 navigateur rapportés, build/schéma/scan PASS ; mise à disposition du même SHA en RECETTE ; réception rapide Morris avec réserves. |
+| PR / CI | [PR #694](https://github.com/mcleland147/sfia-workspace/pull/694), [handoff cb7563c4](https://github.com/mcleland147/sfia-workspace/blob/cb7563c48da028f13e3fcba47c4ddd7540633654/sfia-review-handoff/latest-chatgpt-review.md), [Next pré-merge 47077234130](https://github.com/mcleland147/sfia-workspace/actions/runs/47077234130) SUCCESS ; [historique 47077234218](https://github.com/mcleland147/sfia-workspace/actions/runs/47077234218) SUCCESS, validation lourde SKIPPED. GO merge distinct sur SHA exact. |
+| Post-merge | main d0544f44d8d9676dbe04682948f6daf90ec3a6a7, parents a7942d3f et 50c4bce3 ; arbre dépôt ab924249861c57005dfa9ac07cc1366d3a1a15fb, Next 004cd8bdeb9fcce618811cb57632c47f2860825c, web bc75374f identiques au candidat. [CI post-merge 47078884937](https://github.com/mcleland147/sfia-workspace/actions/runs/47078884937) SUCCESS, historique NOT TRIGGERED ; [handoff 71fb75c2](https://github.com/mcleland147/sfia-workspace/blob/71fb75c259f8159b06a7d591602b00a09599ec5b/sfia-review-handoff/latest-chatgpt-review.md), blob 6bbd11fbcc33c062cb7f3304085fecfde6cdb6e5. Git/CI/handoff vérifiés directement ; smoke/processus/DB rapportés. |
+| Continuité | DEV et RECETTE servent toujours 50c4bce3, arbre équivalent main, login 200 rapporté ; Intervenio 9 messages, 2 sujets actifs, 3 acquis, préparation ATTACHED. Pas de redémarrage, migration ni reconsolidation. Branche conservée pour worktree DEV. |
+
+Le [rapport N01 §§6–7](rapport-travaux-n01-20261203.md) détaille les statuts finaux EQ-01…15 et N01-COR-01…08 : OBS-02/03/04/05 corrigées, OBS-01 renforcée et acceptée avec réserves ; EQ-01/02/03/06/07/10/11/12/13 implémentées (dernier build non retesté exhaustivement en navigateur authentifié) ; EQ-04 LIVE observé ; EQ-05 et EQ-08 partiels ; EQ-09 explication corrigée, niveau peut subsister ; EQ-14 cause corrigée ; EQ-15 contrat des consultations Pilote clarifié. COR-01 et COR-05 retirés par arbitrage ; COR-03/06 mécanismes renforcés et PG ciblés, réserve multisegment ; COR-08 régularisé. Ces états ne remplacent pas les preuves historiques.
+
+**Sept réserves résiduelles acceptées pour continuation (OPEN) :** sélection cognitive Valclaire ; réconciliation LIVE parent/enfant ; réconciliation multisegment effective, terminaison et consommation ; titre/provenance des points ouverts révisés ; rationalisation des acquis ; rationalisation/maturité de l'aperçu du sas ; réception exhaustive des dernières corrections UX/UI. Voir rapport §9 pour les limites et exits. La CI synthétique, l'incomplétude du snapshot CI local, les avertissements Node.js et les limites des preuves LIVE restent tracés. Aucun PASS/CLOSED déduit du merge.
+
+#### Registre N02 — 03/12/2026
+
+| ID | Écart | Disposition |
+|---|---|---|
+| N02-A-01 | Efficience investigation externe, latence et volume disproportionnés sur N02-07 ; précédent Git à rapprocher | OPEN — priorité haute ; diagnostic avant N03, rattachement MP-14/15 |
+| N02-A-02 | Couverture FinOps et attribution coût complet non établies ; 0,23 USD travail estimé vs 0,84 USD agrégé journée OpenAI, non comparables directement | OPEN — même diagnostic, rattachement MP-16 |
+| N02-A-03 | Ouverture WEB initiale non aboutie et incohérence découverte/consultation ; relance utile mais partielle | OPEN — même diagnostic, pas de cause présumée |
+| N02-O-01/02 | Redondance possible, parent sans synthèse, point apparemment tronqué, finalité cycle/CKI et risques/versioning non totalement qualifiés | Observations non bloquantes, réserves N01 maintenues ; aucune migration ou reconsolidation rétroactive |
+
+Morris demande un diagnostic puis un traitement fiable et stable selon causes et arbitrage, sans nouvelle campagne de hardening. Voir [rapport N02 §§6–8](rapport-qualification-n02-20261203.md). Aucun GO Cursor technique consommé.
+
+### 8.3 Gates proposés (à arbitrer à partir des résultats)
+
+| Gate | Preuves nécessaires | Décision |
+|---|---|---|
+| Préqualification | Terminée avec réserves ; preuve et limites consignées dans le dossier de préparation v0.5 | GO Morris du 02/12 : démarrage nominal, sans chantier de hardening préalable |
+| Réception N02 / suite | N02 accepté avec réserves ; diagnostic d'efficience, WEB et FinOps requis avant N03 | Mandat diagnostic distinct à préparer ; aucune correction ni reprise N03 autorisée par la capitalisation seule |
+| Réception intermédiaire / correction | N01 accepté avec réserves, trois deliveries, Equipéo, réception DEV et RECETTE, PR #694 mergée, CI post-merge PASS, continuité Intervenio | Gate d'intégration satisfait ; réserves résiduelles acceptées, reprise N02 sans nouvelle campagne N01 |
+| Recette nominale et effets | Candidat identifié, N01–N08, observations fonctionnelles utiles ; dépôt/workspace/mandat au moment de N06 | Morris décide des actions métier et des acceptations ; variantes différées, pas de GO REAL automatique |
+| Réception fonctionnelle puis sortie R5 | Résultats nominaux et limites, valeur cognitive, réceptions ML5 à arbitrer, anomalies réellement bloquantes traitées, backlog review et décisions sur réserves ; candidat final identifié, CI et RECETTE selon ENV-01 | Réception fonctionnelle et décision de sortie R5 distinctes ; aucune qualification exhaustive ou entrée R6 implicite |
+| R6 | Qualification finale et conditions de bascule/exploitation selon SEF/ENV-01, migration/exit et acceptation risques résiduels | GO distinct de bascule/adoption, release et promotion |
+
+## 9. Réserves, limites et prochaine étape
+
+Acquis : dictée et WEB reçus DEV/RECETTE avec réserves ; Luna-first validé ; PR #693 mergée et CI Next post-merge PASS. Ouverts : ML5 L1 global, L2 lots 1 et 3, lot 2 réserves, C4-R01, C4-R04, MP06/MP07, FinOps partiel, G-WEB-MIXED, confidentialité absolue, allocation adaptative LIVE différée, cookies ENV-01, droits Git REAL/ACK-loss et autres réserves historiques. Les éléments visuels fondateurs PNG n'ont pas été examinés dans cette préparation textuelle ; leur lecture sera requise si mobilisés pour un verdict. Les identités locales sont rapportées par Cursor et non observées directement par ChatGPT ; le dépôt de test n'est pas encore créé. Aucun appel fournisseur ni test exécuté par la publication v0.2. Roadmap, historique et cadrage sont réconciliés dans le même lot documentaire candidat ; pas de modification des contrats de sécurité ni de code.
+
+**Suite immédiate (03/12 — v0.7) :** attendre le GO Morris de préparation du mandat A ; A puis B puis C sous mandats séparés et revues, qualification commune DEV et gates RECETTE/intégration avant reprise N03. Aucun nouveau LIVE ni delivery autorisé par la publication documentaire. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NOT ADOPTED.
\ No newline at end of file
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n02-20261203.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n02-20261203.md
new file mode 100644
index 00000000..4277f6ce
--- /dev/null
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n02-20261203.md
@@ -0,0 +1,99 @@
+# SFIA Studio Next — Rapport de qualification N02 : investigation, cadrage durable et efficience cognitive
+
+## Addendum post-diagnostic — 03/12/2026 (v1.1, réception N02 historique inchangée)
+
+Diagnostic accepté avec réserves, [handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md). Durées rapportées : N02-06 92 s, N02-07 438 s, MaintiPlan T08 13 min 34 s ; dossier interne v1 68 s. Continuation synthétique démontrée, recherches Terra répétées, charge cumulée distincte d'une fenêtre, usages Terra orphelins et frais hébergés non valorisés. Les 34 requêtes/922798 tokens/0,23 USD couvrent le travail repris, pas la seule relance ; nombre exact de recherches et latence Nora incomplets. Neuf usages non rattachés sur les deux tours, 0,186 USD estimé ; coût complet et rapprochement Analytics 0,84 USD journée restent incomplets. Aucune erreur de facturation fournisseur établie.
+
+Morris accepte le diagnostic avec réserves et valide le [contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md). Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Aucun incident n'est déclaré corrigé. Le verdict N02 ACCEPTED WITH RESERVES demeure ; N03 ON HOLD jusqu'à réception des corrections et décision Morris. Les §1–9 ci-dessous conservent les observations initiales et la disposition à la date de réception ; le diagnostic précise les mesures perçues sans effacer ces observations.
+
+| Champ | Valeur |
+|---|---|
+| Date | 3 décembre 2026 (Europe/Paris) |
+| Version | v1.0 — capitalisation de la réception N02 |
+| Statut | DOCUMENTED — N02 ACCEPTED WITH RESERVES BY MORRIS / DIAGNOSTIC REQUIRED BEFORE N03 |
+| Périmètre | R5 / ML2, ML3, ML4, ML5 ; Intervenio existant en RECETTE |
+| Mandat | GO explicite Morris du 03/12 : finaliser N02, capitaliser directement sur Git, puis préparer ensemble un mandat de diagnostic distinct. Aucun GO technique, PR, merge ou promotion. |
+| Baseline | main d0544f44d8d9676dbe04682948f6daf90ec3a6a7 ; candidat reçu 50c4bce322f8bdd7879dd504a0dc7873ce88ec4b ; arbre web bc75374facbe1538386b27f1564b414238e2d02b ; branche documentaire docs/next-integrated-qualification, base de ce mandat 731f9527e47d032bc60ea9de2696933497efc532 |
+| Sources | [Cahier de campagne](dossier-qualification-integree.md), [préparation](dossier-preparation-qualification-integree.md), [rapport N01](rapport-travaux-n01-20261203.md), [SEF](../../governance/SEF.md), [contrat fonctionnel allocation/WEB/FinOps](../../conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md), [contrat technique](../../architecture-technique/allocation-cognitive-recherche-web-et-finops.md), [PV MaintiPlan](../recettes/recette-utilisateur-ml5-maintiplan-20261127.md). |
+
+## 1. Résultat et décision
+
+N02 a repris le projet Intervenio sans rejouer N01, sans recréation, nettoyage ni reconsolidation rétroactive. Le Pilote a accepté d'ouvrir le cadrage, a approfondi les besoins avec Nora, a reçu un dossier de cadrage durable v1 et a exercé la recherche WEB publique. La source A a été introduite progressivement. L'investigation WEB métier (indicateurs de maintenance) a remplacé l'exemple indicatif PostgreSQL du cahier, afin de ne pas imposer un choix technique prématuré. Les éléments de source B et la règle finale de priorité restent réservés à N03.
+
+Morris considère le résultat fonctionnel relativement satisfaisant hors dernier incident et demande de finaliser N02 avec réserve, de consolider les documents, puis de diagnostiquer l'efficience avant N03. Les deux questions métier restent ouvertes. Le cycle de cadrage du projet demeure actif : la fin du scénario de réception N02 n'est pas une clôture de cycle métier ni une autorisation d'ouvrir la conception fonctionnelle.
+
+## 2. Conditions et limites de preuve
+
+- Dernier état RECETTE connu : 127.0.0.1:3200, build AuNZFsWq4nk3_01OOf6mV, PostgreSQL sfia_next_recette_ml4:5434, schéma 031, d'après le [handoff post-merge](https://github.com/mcleland147/sfia-workspace/blob/71fb75c259f8159b06a7d591602b00a09599ec5b/sfia-review-handoff/latest-chatgpt-review.md). Identité locale actuelle NON OBSERVÉE indépendamment.
+- Projet connu proj_5144a000-c54d-4d8d-bca0-0ee80178c1b0, fil conv_c1b3fe4e-1553-4fd7-afdd-c343a6541155, selon handoff. Pas de nouvel accès DB, fournisseur ou runtime par ChatGPT.
+- Réception utilisateur : captures et restitution conversationnelle du 03/12. Les observations 01 et 05 s'appuient sur les comptes rendus de revue des archives 8 et 9 dans la conversation ; les archives elles-mêmes ne sont pas réinspectées dans ce mandat. Les autres captures et le tableau de bord OpenAI sont visibles dans l'échange. Aucun identifiant de tour, document, décision, opération, réponse fournisseur ni trace brute non visible n'est inventé. Pas d'archive de captures publiée dans Git.
+- Les PASS ci-dessous sont de portée fonctionnelle observée/rapportée, non une nouvelle preuve technique exhaustive, ni une validation de toutes les exigences ML5, ni une clôture des réserves N01.
+
+## 3. Journal des observations N02
+
+| Observation | Résultat et preuve utilisateur | Qualification / limite |
+|---|---|---|
+| N02-01 — recommandation puis ouverture de cycle | Recommandation cadrage puis conception fonctionnelle conditionnelle ; accord explicite du Pilote pour le cadrage seul ; cycle actif, décision applicable et trajectoire cohérente selon revue conversationnelle de l'archive 8. | Favorable ; ID HumanDecision et persistance non vérifiés ici. Finalité métier durable et mobilisation CKI non démontrées. |
+| N02-02 — structuration du cadrage | Nora reprend trois sites, parcours, rôles, priorisation et propose six axes, des résultats de sortie et une question sur les difficultés. Activité COMPLETE ; 2 sources, 4 consultations ; aucun point ouvert encore affiché. | Favorable ; usage effectif CKI non prouvé. |
+| N02-03 — enrichissement et capitalisation | Mail/téléphone, manque de visibilité, coordination, historique ; 12 techniciens / environ 200 demandes mensuelles. Trois capitalisations et une mise à jour du sujet affichées DONE ; synthèse existante enrichie ; 2 sources, 4 consultations. | Favorable ; formulations d'acquis proches, distinction révision/doublon non démontrée. Absence de point ouvert à ce stade. |
+| N02-04 — challenge et organisation | Nora challenge urgence seule, distingue urgence/impact (1–3), propose l'impact comme départage à urgence égale sans arbitrer les niveaux différents. 2 sources / 2 consultations ; sous-sujet Priorisation des interventions créé sous Parcours de traitement des interventions, synthèse et point ouvert Règle de priorité initiale visibles. | Favorable ; parent sans synthèse globale, texte du point semblant tronqué dans fiche mais complet dans vue globale ; aucune reprise historique demandée. |
+| N02-05 — production documentaire | Le Pilote exprime une préférence à urgence égale, laisse combinaison et délais ouverts, demande un dossier. Dossier de cadrage — Intervenio v1 disponible et consultable depuis fil/bibliothèque/visionneuse selon revue conversationnelle archive 9. Révision du point priorité, nouvel acquis et point Délais de prise en charge et de résolution rapportés ; deux points visibles dans les captures ultérieures. | Favorable au périmètre observé ; ID, historique de version et de révision à qualifier notamment en N03 ; analyse structurée des risques encore limitée. |
+| N02-06 — WEB initial | Recherche de pratiques de maintenance ; activité COMPLETE, consultation limitée, 15 sources dont dossier interne CONSULTED et 14 WEB DISCOVERED, ouverture externe échouée selon Nora. Réponse utile, pas de SLA fixé ; références présentées avec limite finale. | PARTIAL ; incohérence entre « références ISO consultées » et échec annoncé, découverte ≠ lecture. |
+| N02-07 — WEB relance ciblée et FinOps | Une relance demande 2–3 références publiques accessibles. Réponse contextualisée, liens publics et limites explicites ; activité COMPLETE / consultation limitée / historique partiel ; 44 sources, 21 consultations, 4 partielles affichées. 34 requêtes, 5 segments, 922798 tokens cumulés, 0,23 USD estimé, ~10 min perçues. | Résultat métier favorable ; consultations WEB visibles, mais efficience insatisfaisante, coût complet non établi. Diagnostic requis. |
+
+## 4. Continuité et production documentaire
+
+Les sujets existants sont exploités et enrichis sans création systématique. Le nouveau sous-sujet de priorisation et son point ouvert montrent que les capacités de structuration et de création de questions fonctionnent aussi en continuité d'un projet antérieur aux correctifs. La question de priorité n'est pas fermée par la réponse partielle ; le délai reste non arrêté. Le dossier v1 distingue contexte, besoins, parcours, exemples, éléments exprimés, périmètre provisoire et sujets à approfondir. Aucun SLA ni choix technologique définitif n'est décidé. La recherche WEB ultérieure ne vaut pas révision documentaire v2 ; N03 doit exercer contradiction, décision et versioning.
+
+Morris confirme qu'il ne souhaite pas traiter une éventuelle dette de transition des données historiques d'Intervenio. C'est une hypothèse explicative pour certaines redondances, pas une cause établie. Ne pas recréer le projet, nettoyer les acquis ou forcer les écritures à chaque échange. Les sept réserves N01 restent ouvertes, notamment rationalisation des acquis, synthèses parentes, points ouverts et provenance. Pas de fermeture globale à partir de ces observations positives.
+
+## 5. Investigation WEB et qualité épistémique
+
+La relance a produit une réponse exploitable, avec distinction entre première action utile, réparation/achèvement, clôture administrative, attentes et indicateurs candidats. Les cas coupure électrique, fuite et poignée bloquée sont repris. Les seuils de la source externe ne sont pas transposés à Intervenio. La réponse reconnaît une lecture limitée du document technique britannique.
+
+Activité affichée : consultations notamment du Department for Communities (CONSULTED), NASA, Kingston et Nottinghamshire Fire (CONSULTED) ; IBM et GOV.UK (PARTIAL). Le décompte 21 consultations ne prouve pas 21 sites distincts lus intégralement ; 44 sources ne signifie pas 44 appels WEB. Le dossier interne est également présent. L'interface affiche des URL, titres et états, pas une trace complète du fournisseur. Le statut global COMPLETE du tour coexiste avec une activité de consultation limitée et un historique partiel ; le travail FinOps est affiché Abouti. Ces axes ne sont pas assimilés.
+
+Vérification publique indépendante ChatGPT le 03/12 : [Classification of repairs](https://www.communities-ni.gov.uk/articles/classification-repairs) confirme trois classes, délais/objectifs et date d'achèvement sur l'ordre de travaux ; [Tenant Satisfaction Measures — Technical requirements](https://www.gov.uk/government/publications/tenant-satisfaction-measures-technical-requirements) et [Direction to registered providers](https://www.gov.uk/government/publications/tsm-direction/tenant-satisfaction-measures-requirements-direction-to-registered-providers) confirment TP03 comme mesure de satisfaction déclarée, distincte d'un chronométrage opérationnel. Vérification du sens des références, non preuve des passages réellement lus par Nora ni de l'exactitude exhaustive du premier tour ISO/SMRP. Aucune émission de donnée fictive privée inutile n'est démontrée ni exclue par les captures seules.
+
+## 6. Incident d'efficience et couverture FinOps
+
+### 6.1 Mesures du travail N02-07
+
+| Segment affiché | Opération | Ressource demandée | Tokens cumulés | Coût estimé affiché USD |
+|---|---|---|---:|---:|
+| 01 | nora.generate_reply | Luna / medium | 134102 | 0,00 |
+| 02 | nora.generate_reply | Luna / medium | 190556 | 0,06 |
+| 03 | nora.generate_reply | Luna / medium | 241192 | 0,09 |
+| 04 | nora.generate_reply | Luna / medium | 197581 | 0,04 |
+| 05 | nora.generate_reply | Luna / medium | 159367 | 0,03 |
+| Total affiché | Travail abouti | 5 segments / 34 requêtes fournisseur observées | 922798 | 0,23 |
+
+Les coûts de lignes sont arrondis (somme affichée 0,22) ; les tokens correspondent au total. Cache compris dans l'entrée, sortie incluse ; ces volumes cumulés ne représentent ni le corpus unique ni des tokens tous facturés au tarif non caché. Ressource demandée ≠ modèle réellement exécuté. Catalogue tarifaire affiché ml5-tariff-catalog-v1-2026-11-26. Le temps ~10 minutes est rapporté par Morris, pas un wall-clock instrumenté. Le résultat est disproportionné pour l'objectif ciblé du tour, sans seuil universel fixé.
+
+### 6.2 Rapprochement OpenAI
+
+Capture Analytics OpenAI du projet SFIA Studio Next — RECETTE : 0,84 USD sur le 03/12 UTC, 1,08 USD sur les 02–03/12 ; organisation 2,85 USD / 100 USD. Les 0,84 USD sont une dépense journalière agrégée, pas le coût isolé de N02-07. Aucun rapprochement par réponse, modèle, outil, fenêtre exacte ou clé n'est disponible ici ; ne pas soustraire 0,23 de 0,84 pour attribuer un coût WEB. L'hypothèse Morris est que l'estimation Studio ne couvre pas tout, notamment la frontière de recherche WEB distincte du modèle Nora. Le contrat technique décrit un service Responses direct query-only Terra medium et une couverture FinOps partielle ; le modèle/service réel et les frais effectivement capturés sur ces tours restent à vérifier. Les coûts de recherche, usages du service, éventuels frais outils et tokens, cache, retries, tarifs et agrégations devront être rapprochés sans compter deux fois ni convertir UNKNOWN en zéro. Aucun accès Admin/Billing, nouvelle permission ou appel facturable autorisé dans ce mandat.
+
+### 6.3 Précédent comparable — Git
+
+Morris rapporte un précédent de consultation Git très longue (~20 min), sans capture retrouvée à ce stade. Un précédent indépendant existe dans le [PV MaintiPlan du 27/11, T08, §§3.2, 5–6](../recettes/recette-utilisateur-ml5-maintiplan-20261127.md) : investigation Git, ~15 min perçues, 40 requêtes, 6 segments Sol medium, 909844 tokens cumulés, 1,05 USD estimé, MP-14/15/16 ouverts dans cette trace. Ne pas assimiler formellement ce précédent au souvenir de Morris ni conclure à une cause commune. Le contrat technique allocation/WEB/FinOps conserve également ces métriques historiques. La consultation interne (Journal, dossier) paraît plus fluide selon les échanges N02 ; pas de benchmark comparatif instrumenté. Le sujet est transverse aux investigations externes, WEB et Git à examiner ensemble lorsque les preuves le permettent.
+
+## 7. Registre des écarts et disposition
+
+| Référence campagne | Constat | Priorité / disposition |
+|---|---|---|
+| N02-A-01 | Efficience investigation externe : ~10 min, 34 requêtes, 5 segments, 922798 tokens pour une demande ciblée. Précédent Git documenté à rapprocher. | Haute ; OPEN — DIAGNOSTIC REQUIRED BEFORE N03. Cause et reproductibilité non établies. Rattacher à MP-14/15 sans fermeture ni duplication normative. |
+| N02-A-02 | Coût complet et attribution : estimation Studio 0,23 USD par travail vs 0,84 USD journée OpenAI ; couverture WEB et ventilation inconnues. | Haute, même diagnostic ; OPEN, différence de périmètre avérée, sous-comptage exact non démontré. Rattacher à MP-16 et réserve FinOps existante. |
+| N02-A-03 | Premier tour WEB : ouverture non aboutie ; formulation « consultées » incompatible avec le niveau de preuve affiché. Relance partiellement consultée et limites explicites. | OPEN — à examiner dans le même diagnostic, distinguer fournisseur, lecture, budget, qualification et restitution ; pas d'hallucination démontrée. |
+| N02-O-01 | Redondances possibles, parent sans synthèse, texte point ouvert apparemment tronqué, finalité cycle/CKI non démontrés. | Observations non bloquantes, réserves N01 gouvernées ; aucun chantier de migration/reprise. |
+| N02-O-02 | Dossier v1 utile, analyse des risques peu explicite ; historique de version, IDs et provenance technique non contrôlés exhaustivement. | Suite fonctionnelle N03 / qualification proportionnée ; pas de nouveau delivery autonome. |
+
+## 8. Suite — préparation du diagnostic, non mandat technique
+
+Morris veut comprendre puis obtenir une solution fiable et stable, sans dégrader le raisonnement, la lecture utile, les capacités et les protections existantes. Priorité utilisateur : latence, puis charge et coût complet. Un résultat correct après un délai disproportionné reste un écart. Aucune limite universelle de requêtes, sources, segments ou troncature arbitraire décidée. Ne pas modifier automatiquement les budgets, modèles, efforts, fournisseur ou sécurité. Ne pas réintroduire un agent cognitif concurrent. Le contrat fonctionnel existant prescrit qualité suffisante, adaptabilité et efficience globale.
+
+Prochain travail à qualifier sous SFIA v2.6 : diagnostic en lecture seule des deux tours WEB N02 et, si traces disponibles, du précédent Git T08 ; comparer à un travail interne nominal. Identifier travail/tour/segments/appels, temps wall-clock et chemin critique, requêtes distinctes et retries, recherches vs ouvertures, ressources demandées/admises/appliquées, contexte unique/répété/cache, progression entre segments, critères de suffisance/arrêt/reprise, erreurs et limites, attribution FinOps Nora/service WEB/Git et coûts connus/inconnus. Inspecter le code, la configuration effective et les preuves applicables avant causalité. Préserver les données et logs ; aucun nouveau LIVE sans mandat distinct, aucune correction avant revue et arbitrage. Les IDs absents et la rétention des traces restent à vérifier. Préparer ensuite un macro-lot de correction si justifié, avec critères de qualité et efficience représentatifs, preuves et réception avant continuation selon arbitrage Morris.
+
+## 9. Verdict
+
+N02 ACCEPTED WITH RESERVES BY MORRIS — observation fonctionnelle favorable hors réserve importante d'efficience ; investigation WEB réussie partiellement dans son parcours global, couverture et coût complet non prouvés. N03–N08 NOT RUN ; N03 en attente du diagnostic et de l'arbitrage de correction/continuation. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / V01–V12 DEFERRED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED. Aucun nouveau delivery. Aucune écriture produit, PR ou merge. Aucun mandat Cursor généré par cette consolidation.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-travaux-n01-20261203.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-travaux-n01-20261203.md
new file mode 100644
index 00000000..6d77a7ec
--- /dev/null
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-travaux-n01-20261203.md
@@ -0,0 +1,169 @@
+# SFIA Studio Next — Rapport de travaux N01 : création de projet et continuité cognitive
+
+| Champ | Valeur |
+|---|---|
+| Date | 3 décembre 2026 (Europe/Paris) |
+| Version | v1.0 — capitalisation factuelle après PR #694 |
+| Statut | DOCUMENTED — N01 ACCEPTED WITH RESERVES / CORRECTIVE MACRO-LOT INTEGRATED / POST-MERGE COMPLETE WITH RESERVES |
+| Périmètre | R5, qualification intégrée ML1–ML5 ; N01 Intervenio en RECETTE, complément Equipéo en DEV et scénarios techniques isolés |
+| Mandat | GO Morris du 03/12 pour capitalisation D1 sur docs/next-integrated-qualification ; pas de nouveau delivery, nouvelle PR, promotion, release ou adoption |
+| Référence produit | main@d0544f44d8d9676dbe04682948f6daf90ec3a6a7 ; candidat 50c4bce322f8bdd7879dd504a0dc7873ce88ec4b ; arbre web bc75374facbe1538386b27f1564b414238e2d02b |
+| Autorités | Morris décide ; ChatGPT analyse et revoit ; Cursor exécute sous SFIA v2.6 ; Pilote décide dans Studio |
+| Sources | [Dossier de qualification](dossier-qualification-integree.md), [préparation](dossier-preparation-qualification-integree.md), [historique delivery](../../construction/delivery-history.md), [SEF](../../governance/SEF.md), [ENV-01](../../governance/environnements-recette-et-promotions.md), [décision sémantique du 12/11](../../governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md), références immuables §10 |
+
+## 1. Synthèse exécutive
+
+N01 vérifiait la création d'un projet utilisable à partir d'une conversation avec Nora : compréhension, clarification, aperçu, autorisation humaine, transfert et continuité dans le projet. La réception Intervenio a été favorable avec réserves. L'absence de consolidation durable suffisante du Journal et quatre écarts UX ont déclenché une pause N02. Le diagnostic a montré que l'étape 2 annonçait un contexte chargé sans travail cognitif post-création ni synthèses/points ouverts durables suffisants.
+
+Le macro-lot a dépassé la simple correction des cinq anomalies : consolidation cognitive réelle, lecture complète du sas, exploitation dynamique du Journal, provenance, hiérarchie, rationalisation, révisions et protection des effets, cohérence des interfaces et restitution des résultats partiels. Trois deliveries DEV, une réception exploratoire Equipéo à six observations, une finalisation technique, PR readiness, RECETTE puis PR #694 et CI post-merge ont été menés. Les trois deliveries correspondent aux cinq commits intégrés, pas à cinq campagnes indépendantes.
+
+Morris a accepté les réserves résiduelles et décidé de ne pas répéter une campagne DEV complète sur le dernier build. Le candidat a été reçu en RECETTE, mergé sur main et contrôlé post-merge. N01 reste accepté avec réserves ; le chantier correctif est intégré, pas toutes les anomalies individuellement CLOSED. N02 est le prochain parcours, NOT RUN à la date du présent rapport. R5 IN PROGRESS, ML5 OPEN, R6 NOT STARTED, 0.0.0-dev, NO RELEASE, STABLE NOT AVAILABLE, NOT ADOPTED.
+
+## 2. Réception initiale Intervenio — 02–03/12
+
+Entreprise fictive Atelier Nord : trois sites Aurore, Rivage, Belvédère, 12 techniciens, environ 200 demandes mensuelles, courriel/téléphone et informations dispersées. Centraliser demandes, affectation, priorités, suivi, clôture, historique et indicateurs. Urgence/impact à préciser ; pas de formule ni SLA décidés. Trois échanges progressifs, projet créé par clic Pilote vers 01:17. Nora reformule, challenge, demande des précisions utiles et propose Cadrage puis Conception fonctionnelle, sans cycle ouvert.
+
+RECETTE initiale a7942d3f / build 9Hkl2KTHJt0bSyDsjtCx3 ; projet proj_5144a000-c54d-4d8d-bca0-0ee80178c1b0 ; préparation prep_a6c8a7b2-fa91-4a62-9ebc-faffbe10f41b ATTACHED ; fil conv_c1b3fe4e-1553-4fd7-afdd-c343a6541155. Diagnostic read-only : 9 messages (4 Pilote, 5 Nora), 2 sujets, 3 acquis, 0 synthèse disponible, 0 point ouvert durable, 0 cycle, 0 décision humaine ; qualification iqop_b11ad210-5309-4d46-9412-f4d57862ced3 PROPOSED. Les identifiants/compteurs serveur proviennent des lectures Cursor, les écrans/captures de Morris. Les captures conversationnelles et Archive(6).zip ne sont pas publiées dans Git.
+
+| ID | Observation initiale | Diagnostic / traitement |
+|---|---|---|
+| N01-OBS-01 | Étape contexte terminée sans synthèses ni points ouverts ; quatre axes de clarification dans le sas mais aucun point ouvert en Travail | D2 créait/rattachait sans consolidation ; D4 n'écrivait les synthèses qu'avec projectId ; questions de projection non équivalentes à des points ouverts. Verdict de preload fondé sur objets disponibles, pas sur analyse. Trajectoire privée des effets D4. Remplacement par consolidation Nora après création et trajectoire alimentée par le résultat. |
+| N01-OBS-02 | Animation statique signalée | Disque SVG symétrique tournant sans mouvement perceptible ; arc asymétrique puis simplification des ornements. Vidéo Equipéo confirme mouvement sur candidat intermédiaire. |
+| N01-OBS-03 | « Une question utile à la fois » mais plusieurs questions pertinentes | Libellé de clarification adapté à la conduite naturelle, pas de limitation du nombre de questions. |
+| N01-OBS-04 | « À préciser » sous intention renseignée | Clarifier proposition/non-confirmation vs questions restantes ; affichage DEV vérifié. |
+| N01-OBS-05 | « Proposition non retenue » pour une trajectoire en attente | Distinguer proposition PROPOSED et refus ; attente de décision Pilote explicitée, aucun cycle ouvert. |
+
+Le diagnostic Cycle 9 Standard est read-only. Aucun changement de données, de runtime ou de code. Une simple reconstruction déterministe des connaissances n'est pas le résultat souhaité ; Morris exige une analyse cognitive réelle.
+
+## 3. Arbitrages et invariants
+
+- Étape 2 : analyse globale réelle par Nora après création durable, lecture intégrale des échanges, organisation sémantique, synthèses, acquis et points ouverts utiles ; D4 propriétaire des effets, Studio contrôle et persiste. D5 consomme les résultats. D6 ne dérive aucune HumanDecision d'une proposition Nora.
+- SAS non bloquant : accès au projet disponible même si consolidation limitée. Pas de quota, seuil minimal, nouveau gate ou réécriture imposée. Distinguer traitement complet/partiel et résultat réel.
+- Le Journal est la carte cognitive partagée Nora/Pilote, non une mémoire exhaustive exclusive. Les sources liées orientent les lectures, sans limiter les recherches aux messages rattachés. L'analyse doit pouvoir parcourir tout le contenu utile, avec budgets techniques honnêtes et pagination ; pas de troncature fonctionnelle arbitraire.
+- Capitalisation sélective et collaborative : une simple restitution peut ne produire aucune écriture ; pas d'obligation de consulter le Journal après chaque message. Nora enrichit, actualise, réorganise et rationalise quand utile. La documentation projet reste distincte.
+- Hiérarchisation au jugement de Nora : sujet unique pour matière simple, plusieurs sujets ou parent/enfants pour matière riche, sans arborescence imposée. Préserver source et historique ; pas d'actualisation automatique de tous les parents ni fermeture artificielle des questions partiellement ouvertes.
+- Pas de reconsolidation rétroactive d'Intervenio, ni réparation des données Equipéo pour fabriquer une preuve. Retest sur nouveaux projets isolés en DEV. Pas de moteur parallèle, migration structurante ou hardening général.
+- Décision de campagne : à la fin de chaque parcours, qualifier les écarts concrets, regrouper les correctifs utiles puis reprendre ; ne pas multiplier des micro-cycles, ni reporter une correction retenue. Les réserves acceptées à la réception finale restent ouvertes pour la suite et la backlog review ; elles ne sont pas des PASS.
+- Allocation Luna-first maintenue ; observation d'escalade à titre informatif, pas de nouveau chantier de politique cognitive/FinOps.
+
+## 4. Chronologie technique et preuves
+
+| Étape | Référence | Résultat et limites |
+|---|---|---|
+| Diagnostic C9 Standard | f3010b98 | Flux réel D2/D3/D4/D5 et cinq anomalies ; aucun code/donnée écrit. |
+| Delivery 1 C8 Critical | 92544383 (commits 02229066 et 92544383) | Service de consolidation après création, appel Nora obligatoire sur nominal, effets D4 gouvernés, progression raccordée à la persistance, trajectoire alimentée, arc animé, trois formulations corrigées. LIVE synthétique ~16,6 s, 2 sujets, 2 synthèses, 3 points ouverts, pas de nouvel acquis ni décision ; tests déterministes/PG rapportés. Pas de navigateur authentifié. Handoff initial incomplet en diffs, régularisé ensuite ; revue directe du code. |
+| Delivery 2 C8 Critical | bf4c95a5 | Suppression plafonds 4 000 caractères/message et 24 000/fil ; découpage technique 48 000 par messages entiers, lecture D4 autorisée, read_subject_knowledge, recherche historique autour du match, lecture de messages complets/fragmentation et provenance sourceMessageIds. Check de propriété avant capitalisation. 9 unitaires et 2 PG rapportés. LIVE isolé 40 647 ms, 3 acquis HYPOTHESIS, 1 synthèse, 3 points ouverts, trajectoire PROPOSED, 0 décision, rejeu 2 ms. Fait en fin de message non capitalisé puis retrouvé par relecture explicite après correction du localisateur. Consigne finale de lecture complète non rejouée sur ce LIVE. Limites : inventaire figé entre segments, absence de réconciliation finale, contrôle ownership avant lot non transactionnel. |
+| Réception exploratoire | Equipéo, six observations | Voir §5. Nouveau projet DEV, pas de mutation RECETTE. |
+| Delivery 3 C8 Critical | 50c4bce3 (commits aeedec37 et 50c4bce3) | Contrat de hiérarchie commun, réconciliation multisegment, fence transactionnel, expectedRevision, révisions cognitives, révision de point ouvert, faux positif épistémique et corrections UX. Voir §6–7. Revue Git delta 25 fichiers, 2 commits ; cumul 37 fichiers, +2804/−230. |
+| C13 Standard | 2efca50d (handoff) | Readiness, CI locale 36/36 sur 21 suites, 2/2 navigateur, TypeScript/lint/scan/schéma/build PASS, intégration prospective sans conflit ; snapshot CI local incomplet ; mise à disposition RECETTE et conservation Intervenio. Morris valide readiness et réception rapide, avec réserves. |
+| Ouverture PR/CI | cb7563c4 (handoff) | PR #694 ouverte sur 50c4bce3 ; deux runs favorables ; ruleset et gates vérifiés. |
+| C14 Standard | 71fb75c2 (handoff) | GO merge distinct consommé, commit de merge d0544f44, arbre identique, CI post-merge SUCCESS, smoke et continuité rapportés ; branche conservée. |
+
+Les tests ciblés et synthétiques ont des portées différentes. Ne pas additionner des nombres de tests de cycles différents pour prétendre à une couverture exhaustive. Les sources Git et diffs ont été examinés par ChatGPT ; tests locaux, processus, DB et traces fournisseur rapportés par Cursor, non réexécutés par ChatGPT.
+
+## 5. Equipéo — six observations utilisateur
+
+Projet fictif Novalis, 4 sites Paris/Lyon/Nantes/Lille, 850 collaborateurs, 6 IT centraux, un référent par site. 1 200 équipements corrigés à 1 450 ; portables, fixes, écrans, téléphones ; Excel local, achats/renouvellements centraux, RH fichier initialement hebdomadaire, transferts validés uniquement au central, historique des mouvements ; Intune et ServiceNow à étudier, pas prérequis. Durée PC quatre ans hypothétique.
+
+| Observation | Résultat |
+|---|---|
+| EQ-O1 | Reformulation fidèle et questions pertinentes ; libellé de clarification/non-confirmation cohérent ; création non prématurée. |
+| EQ-O2 | Contexte riche, responsabilités et enjeux correctement restitués ; questions partiellement redondantes. |
+| EQ-O3 | Correction 1450, périmètre, rôles, RH et hypothèses conservés ; base jugée suffisante en prose, mais commentaire de maturité périmé ; activité de consultation de sujet présentée comme source. |
+| EQ-O4 | Vidéo de transition : étape 2 active et arc animé, quatre coches à fin ; accès proposé non bloquant, durée jugée acceptable ; 1 sujet, 1 synthèse, 10 acquis, 4 points ouverts, 6 contributions liées, 0 décision visible. Trajectoire proposée pertinente. Un sujet trop dense, deux acquis matériel quasi identiques. |
+| EQ-O5 | Restitution spontanée correcte des 4 sites, 850 collaborateurs, 1450 équipements, 6 IT, responsabilités, fichier RH et outils ; distingue actuel/futur et proposition de confirmation de réception. Une consultation de sujet visible, chemin exact de lecture non attesté. Journal inchangé, non anomalie pour une restitution. |
+| EQ-O6 | Nouvelle règle de transfert (initiation origine, validation centrale, réception destination, transit), RH lundi/jeudi, suivi non-restitutions et anticipation budget à 6 mois ; 3 sous-sujets créés spontanément, 4 sujets/synthèses au total, 4 nouveaux acquis visibles dans les fiches enfants, 7 points ouverts, aucune décision visible. Ancienne fréquence dans parent ; questions superposées ; 10 DONE + 1 LIMITED. Hiérarchie en mode projet démontrée ; réconciliation partielle. |
+
+Preuves : captures utilisateur, Archive(7).zip (captures et vidéo) et archive de l'évolution métier, non publiées sur Git ; horodatages de captures et rapport non réconciliés. Equipéo est identifié ensuite par Cursor en lecture seule : proj_f25869b4-bb22-4e67-aa82-73e3c3de5446, prep_d58911ab-bd5c-4ee1-87db-07c0d9485d75, conv_fa0a135d-1bc5-4870-8c70-32c4bf4eb957. Aucune réécriture de ses données.
+
+Observation allocation : affichage 91 888 tokens, 0,05 USD estimé, 7 requêtes, 5 segments, 3 Luna puis 2 Terra demandés medium. Signal favorable d'escalade ; motif, modèle servi et désescalade/Sol non démontrés. Ne ferme pas la réserve allocation adaptative LIVE historique.
+
+## 6. Diagnostic final et corrections Equipéo
+
+Le refus LIMITED n'était pas une absence de compréhension de Nora : l'intention synthese-parc proposait déjà lundi et jeudi. Le contrôle assertHonestSynthesisInput interprétait « confirme la réception » comme certitude épistémique alors que les sources étaient hypothesized. Le sujet est resté AVAILABLE sans révision 2 de synthèse. L'acquis RH hebdomadaire était déjà SUPERSEDED. Correction du faux positif, conservation des refus de certitude injustifiée et meilleure restitution du motif. Le problème parent/enfant ne doit pas être imputé uniquement au modèle.
+
+| ID | Observation et intervention | Qualification finale (avant réception générale avec réserves) |
+|---|---|---|
+| EQ-01 | Anneau intérieur statique supprimé, arc actif et coches conservés | IMPLEMENTED ; navigateur final non observé |
+| EQ-02 | Ornement haut gauche supprimé | IMPLEMENTED ; navigateur final non observé |
+| EQ-03 | Lien « Voir la trajectoire » tronqué ; ligne dédiée sans compression | IMPLEMENTED ; navigateur final non observé |
+| EQ-04 | Sujet initial global trop dense ; contrat hiérarchique commun, parents co-proposés autorisés | LIVE observé Valclaire ; aucun quota |
+| EQ-05 | Doublon matériel et incohérence parent/enfant ; révisions cognitives et point ouvert révisable, supersession, suppression juxtaposition automatique d'acquis | PARTIAL ; révision enfant LIVE, contradiction parent/enfant et doublon non rejoués |
+| EQ-06 | Carte de trajectoire cliquable non identifiable ; « Voir le détail du cycle » dans bouton existant | IMPLEMENTED |
+| EQ-07 | Casse incohérente du catalogue ; cycleTypeSentenceLabel sur CYCLE_TYPE_LABELS, IDs inchangés | IMPLEMENTED |
+| EQ-08 | Questions redondantes ; fusion doublons exacts, retrait plafonds 6 et affichage 4 | PARTIAL ; équivalence sémantique non démontrée |
+| EQ-09 | Appréciation structurée absente après prose suffisante ; explication ancienne remplacée par renvoi aux questions courantes | IMPLEMENTED pour commentaire, ancien niveau peut subsister ; pas de gate inventé |
+| EQ-10 | Markdown brut ; extraits lisibles sans HTML, lien message exact conservé | IMPLEMENTED |
+| EQ-11 | Coupure des acquis à 160 caractères ; texte durable complet en base, détail dépliable | IMPLEMENTED |
+| EQ-12 | Badge autonome sur enfant ; libellés selon filiation, y compris enfant-parent | IMPLEMENTED |
+| EQ-13 | « La sujet », « La point » ; accords et libellés d'activité corrigés | IMPLEMENTED |
+| EQ-14 | LIMITED sans cause utile ; diagnostic ci-dessus, correction du faux positif et restitution lisible | Cause confirmée et corrigée ; Equipéo non rejoué |
+| EQ-15 | Éléments récents vides malgré consultation Nora ; panneau des ouvertures Pilote, libellé clarifié | Contrat qualifié ; pas d'activité Nora artificielle |
+
+Les corrections visuelles du dernier candidat ont été revues dans Git et reçues globalement avec réserves par Morris, mais les écrans authentifiés n'ont pas fait l'objet d'un nouveau retest exhaustif. La réception rapide RECETTE de continuité ne démontre pas individuellement chaque correction visuelle.
+
+## 7. Reliquats COR et qualification du dernier delivery
+
+| ID | État au terme du lot |
+|---|---|
+| COR-01 | RETIRÉ : aucun nouveau seuil ou gate de complétude, états honnêtes maintenus. |
+| COR-02 | Capitalisation renforcée, acquis et synthèses observés ; rationalisation sémantique résiduelle. |
+| COR-03 | Lecture intégrale/segmentation, inventaire relu entre segments, réconciliation finale conditionnée à plusieurs segments ; preuve PG de lecture et déclenchement, pas de correction finale effective démontrée ni LIVE long. Contrôle de terminaison et attribution consommation de l'appel final moins complets. |
+| COR-04 | Provenance par identifiants de messages contrôlés ; tests PG et preuve LIVE synthétique, liens exacts non exhaustivement exercés. |
+| COR-05 | RETIRÉ : aucune reconsolidation rétroactive d'Intervenio. |
+| COR-06 | Réutilisation TurnOwnershipFence dans transactions D4, expectedRevision conserve une synthèse plus récente ; test PG ciblé perte de propriété dans transaction. Pas de qualification exhaustive concurrence. |
+| COR-07 | Libellés de progression corrigés ; conserver, pas de nouveau test exhaustif du dernier build. |
+| COR-08 | Handoff 1 incomplet régularisé par FULL suivants ; diffs delta/cumul du dernier delivery vérifiés. |
+
+Dernière preuve LIVE isolée Valclaire : proj_393e474f-7977-4d67-a589-3264c4fa92c5 / prep_9422f3f1-5c68-4795-916c-790448782227, gpt-6-luna medium observé, openai-agents-sdk-live, 48 428 ms et reprise 1 ms, 0 décision, PROPOSED. Parent « Réseau de bibliothèques de Valclaire », deux enfants « Catalogue, prêts et réservations », « Achats et fonctionnement des sites ». Aucun acquis/point ouvert initial ; au tour suivant, livraison jeudi remplacée par mardi/vendredi dans révision enfant 2 ; révision 1 conservée ; deux acquis courants (livraison, budget mars), point de signature > 2 000 euros ouvert. Le parent ne contenait pas l'ancienne fréquence, donc pas de preuve de réconciliation parent/enfant contradictoire. Consommation totale non relevée de manière fiable.
+
+Tests rapportés : 8/8 honnêteté synthèse, 9/9 couverture fil, 4/4 PostgreSQL sfia_next_e2e (persistance/reprise, perte de propriété avant et pendant transaction, acquis segment 1 visible par segment 2 et appel de réconciliation). La dernière revue distingue appel de réconciliation et preuve d'une correction effective. D4 enregistre la provenance de la révision du point ouvert dans un événement historique ; titre et provenance du point courant restent à vérifier.
+
+## 8. Intégration, réception et état des environnements
+
+Candidat final 50c4bce322f8bdd7879dd504a0dc7873ce88ec4b, 5 commits, 37 fichiers, +2804/−230, tous Next ; aucune migration, schéma 031. Morris accepte le lot DEV avec réserves, renonce à une troisième campagne DEV complète, donne GO mise à disposition RECETTE, valide la continuité RECETTE et donne GO ouverture PR/CI puis GO merge distinct sur SHA exact. La CI locale canonique est rapportée favorable (36/36 et 2/2 browser), aucun nouveau test LIVE demandé.
+
+[PR #694](https://github.com/mcleland147/sfia-workspace/pull/694) : merge 03/12/2026 10:43:36 Europe/Paris, main d0544f44d8d9676dbe04682948f6daf90ec3a6a7, parents a7942d3ffb3374069dc6a2c6b813c68cf29c601b et 50c4bce322f8bdd7879dd504a0dc7873ce88ec4b. Arbre dépôt ab924249861c57005dfa9ac07cc1366d3a1a15fb, Next 004cd8bdeb9fcce618811cb57632c47f2860825c et web bc75374facbe1538386b27f1564b414238e2d02b identiques au candidat. Preuves vérifiées directement sur GitHub.
+
+CI pré-merge : [Next 47077234130](https://github.com/mcleland147/sfia-workspace/actions/runs/47077234130) SUCCESS, [historique 47077234218](https://github.com/mcleland147/sfia-workspace/actions/runs/47077234218) SUCCESS, validation lourde historique SKIPPED, gate requis PASS. CI post-merge [47078884937](https://github.com/mcleland147/sfia-workspace/actions/runs/47078884937) SUCCESS sur SHA de merge, 5 jobs PASS (détection, intégrité technique, fonctionnelle/données, navigateur, Required Gate) ; historique NOT TRIGGERED. Avertissement Node.js non bloquant. CI synthétique ≠ jugement cognitif LIVE ni preuve REAL métier.
+
+| Lane | Source réellement servie (rapport Cursor) | Build / données |
+|---|---|---|
+| DEV :3100 | 50c4bce3, PID 85423 | QdA8TtkSPo4b5L2_cuWe3, sfia_next_dev:5433 |
+| RECETTE :3200 | 50c4bce3, PID 96312 | AuNZFsWq4nk3_01OOf6mV, sfia_next_recette_ml4:5434, schéma 031 |
+| STABLE | NOT AVAILABLE | NO RELEASE |
+
+Les deux logins répondent 200 selon Cursor ; aucun redémarrage/reconstruction post-merge, code équivalent à main, SHA servi distinct. Ancien build RECETTE 9Hkl2KTHJt0bSyDsjtCx3 et sauvegarde hors Git conservés (existence rapportée, restauration non éprouvée ici). Intervenio préservé en lecture seule : préparation ATTACHED, 9 messages, 2 sujets actifs, 3 acquis. Les sockets DB étaient inactifs au contrôle post-merge ; pas de nouvelle preuve exhaustive d'isolation. Branche candidate conservée car worktree DEV actif (BRANCH CLEANUP — SKIPPED). Checkout historique main non déplacé ; main distant vérifié. Pas de migration, réparation ou reconsolidation historique.
+
+## 9. Réserves résiduelles acceptées et continuité
+
+| Réserve | Limite et exit attendu si besoin constaté |
+|---|---|
+| R-N01-1 Sélection cognitive | Valclaire sans acquis/points ouverts au premier passage ; apprécier leur pertinence en usage réel, sans quota. |
+| R-N01-2 Parent/enfant | Faux positif corrigé, révision enfant prouvée ; réconciliation d'une contradiction entre deux synthèses courantes non démontrée en LIVE. |
+| R-N01-3 Multisegment | Mécanisme et relecture PG prouvés, correction finale effective non démontrée ; terminaison COMPLETE et consommation finale incomplètement contrôlées ; LIVE long non démontré. |
+| R-N01-4 Points ouverts | Vérifier le titre et la provenance courants d'une question révisée, et distinction historique/courant. |
+| R-N01-5 Acquis | Supersession présente ; doublon matériel Equipéo non rejoué. |
+| R-N01-6 Aperçu sas | Doublons sémantiques et niveau maturité quand assessment absent non entièrement résolus. |
+| R-N01-7 UX | Dernières corrections implémentées et revues, pas de retest authentifié exhaustif du dernier build. |
+
+Ces références sont un index local de rapport, pas un nouveau registre concurrent. Les sept réserves restent OPEN / ACCEPTED FOR CONTINUATION, à porter au backlog de fin de recette ou à traiter si impact concret, sans réouvrir automatiquement N01. Conserver les réserves historiques (C4-R01/R04, MP06/MP07, allocation adaptative, WEB/FinOps/confidentialité, cookies ENV-01, suites non exécutées) dans les sources propriétaires. Aucun changement de sécurité, droits ou politique d'autorité.
+
+Suite : reprendre Intervenio en RECETTE existante, N02 investigation et dossier de cadrage ; N02–N08 NOT RUN. Révéler les informations de scénario progressivement conformément au cahier de campagne, ne pas fournir l'oracle complet à Nora. N03 contradiction et décision métier ; N04 pilotage et reprise de session ; N05 préparation contrat technique sans dispatch ; N06 uniquement sous GO REAL et préconditions vérifiées ; N07 triple restitution ; N08 reprise et prochaine activité. Ne pas fabriquer de preuves ni créer de dépôt/effet réel à N02. R5/ML5 restent ouverts et R6 non démarré.
+
+## 10. Index des preuves immuables et limites
+
+| Objet | Référence |
+|---|---|
+| Dossier historique v0.4 | [999bf319](https://github.com/mcleland147/sfia-workspace/blob/999bf319abbd8b1e4729c8ea101e10569e9b122c/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md) |
+| Diagnostic | [f3010b98](https://github.com/mcleland147/sfia-workspace/blob/f3010b98bc3c9685f72db1bfc0fba53198c354fd/sfia-review-handoff/latest-chatgpt-review.md) |
+| Delivery 1 | [92544383](https://github.com/mcleland147/sfia-workspace/commit/92544383b0fb8ce94082b91628a1337344e3ed49) ; [handoff 7e9c2ded](https://github.com/mcleland147/sfia-workspace/blob/7e9c2ded63d034b9989027e481e86f857f205173/sfia-review-handoff/latest-chatgpt-review.md), incomplet en diffs |
+| Delivery 2 | [bf4c95a5](https://github.com/mcleland147/sfia-workspace/commit/bf4c95a5def1d674cba45a31c0b0de121fb202ff) ; [handoff 860be9ca](https://github.com/mcleland147/sfia-workspace/blob/860be9cac3ba59c8a096c27d25484bf6fb6968a8/sfia-review-handoff/latest-chatgpt-review.md) |
+| Delivery 3 | [50c4bce3](https://github.com/mcleland147/sfia-workspace/commit/50c4bce322f8bdd7879dd504a0dc7873ce88ec4b) ; [handoff bdd22bdf](https://github.com/mcleland147/sfia-workspace/blob/bdd22bdf6b963b2810e29b61ef6709688194a242/sfia-review-handoff/latest-chatgpt-review.md) |
+| Readiness / cutover | [2efca50d](https://github.com/mcleland147/sfia-workspace/blob/2efca50d77734c0d14d5494b745071115f16ec7a/sfia-review-handoff/latest-chatgpt-review.md) |
+| PR/CI | [cb7563c4](https://github.com/mcleland147/sfia-workspace/blob/cb7563c48da028f13e3fcba47c4ddd7540633654/sfia-review-handoff/latest-chatgpt-review.md) |
+| Post-merge | [71fb75c2](https://github.com/mcleland147/sfia-workspace/blob/71fb75c259f8159b06a7d591602b00a09599ec5b/sfia-review-handoff/latest-chatgpt-review.md), blob 6bbd11fbcc33c062cb7f3304085fecfde6cdb6e5 ; [diff cumulé](https://github.com/mcleland147/sfia-workspace/compare/a7942d3ffb3374069dc6a2c6b813c68cf29c601b...50c4bce322f8bdd7879dd504a0dc7873ce88ec4b) |
+
+Ce rapport est une synthèse D1 vérifiable par ces sources et la réception conversationnelle ; il ne remplace ni les Review Packs, ni les oracles, ni les contrats propriétaires. Les captures/vidéos utilisateur ne sont pas intégrées dans Git, leur réexamen dépend de leur disponibilité conversationnelle. Les identités locales et traces de fournisseur sont rapportées, non observées directement par ChatGPT durant cette publication. Les trois PNG de vision fondatrice ne sont pas mobilisés pour un verdict visuel ici. Aucun secret, dump, log sensible, nouveau test, appel fournisseur ou mutation runtime dans cette capitalisation. La branche documentaire reste candidate, non mergée.
+
+**Verdict de fin de chantier :** macro-lot correctif N01 intégré avec réserves, N01 ACCEPTED WITH RESERVES ; reprise N02 préparée, non exécutée. Aucun ADOPTED anticipé.
```

END OF REVIEW PACK
