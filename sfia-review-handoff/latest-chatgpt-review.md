# Review Pack FULL — correction résiduelle du lot A

Date : 2026-12-03 16:38 CET.
Cycle : 8 — Delivery / implémentation. Profil : CRITICAL.
Objectif : corriger uniquement R01, R02 et R03 sur le candidat 1f110132. Ne pas ouvrir les lots B et C.

## Arbitrages Morris

Morris valide cette intervention ciblée, accepte les réserves non bloquantes déjà qualifiées, et maintient la double publication.

Réserves acceptées et non rouvertes : quatre échecs unitaires historiques, dix-huit erreurs TypeScript historiques, limites LIVE, sources PARTIAL et dépendances B/C.

## Git

Repository : mcleland147/sfia-workspace.
Branche : fix/next-cognitive-investigation-efficiency.
Base main : d0544f44d8d9676dbe04682948f6daf90ec3a6a7.
HEAD initial : 1f110132f7cf80c402401764c50ac2b413baef2d.
Construction : a468e06ff44bb63a7a86e413ad56d19f04de379b.
HEAD publié : 4fbae98e38c0dc0141af968029b5734f5f29b80f.
Arbre web construction et commit documentaire : 6518e209e674daf8c708d14b5f17171e9fae1b32. Identiques.
Build DEV : 2z6tr3HFzUsY8UE00S-L1, construit depuis a468e06f, pas depuis le commit documentaire.
Publication distante : origin/fix/next-cognitive-investigation-efficiency = 4fbae98e.
Handoff précédent : 8b533aacd6e9ceebd019e92fea94ed72323af4df, blob bb60ff24a7a426eed9be551d9bcade29f157e568.

Liens :
- commit : https://github.com/mcleland147/sfia-workspace/commit/4fbae98e38c0dc0141af968029b5734f5f29b80f
- comparaison avec 1f110132 : https://github.com/mcleland147/sfia-workspace/compare/1f110132f7cf80c402401764c50ac2b413baef2d...4fbae98e38c0dc0141af968029b5734f5f29b80f
- comparaison avec main : https://github.com/mcleland147/sfia-workspace/compare/d0544f44d8d9676dbe04682948f6daf90ec3a6a7...4fbae98e38c0dc0141af968029b5734f5f29b80f

## Runtime DEV

URL : http://127.0.0.1:3100. PID : 44727. Répertoire : worktree de construction, web/.
Build servi : 2z6tr3HFzUsY8UE00S-L1. Login : 200.
Version : 0.0.0-dev. NO RELEASE. Schéma 031. Aucune migration.
Base : sfia_next_dev, port 5433. Tests : sfia_next_e2e.
RECETTE préservée : PID 96312, port 3200, build AuNZFsWq4nk3_01OOf6mV, login non rejoué dans ce contrôle, build inchangé.

## Écarts et corrections

R01. `resolveCognitiveWorkTerminalStatus` exploite les `remainingWorkItems` structurés. Un item OPEN ou BLOCKED qui n'est pas une question USEFUL ou OPTIONAL empêche COMPLETE, même sans question déterminante ouverte. Un item lié à une question facultative, ou un item RESOLVED, permet la terminaison si l'objectif est suffisant. Une liste absente ou invalide conserve les chaînes déjà fusionnées et ne les transforme pas en succès. Le conducteur applique ce statut et conserve la restitution.

R02. `openCognitiveWorkAdmitsPreparation` n'admet un travail OPEN que si l'interruption persistée est exactement AWAIT_PILOT. COMPLETE reste admissible aux autres gates. Null, cause inconnue, CONTINUE, interruption technique et SUSPEND sont refusés. Les lignes historiques ne sont pas réécrites. Les deux consommateurs appellent cette fonction. Le test PostgreSQL R02 exerce `qualifyTechnicalContractReadyServerSide` et `assessTechnicalContractMandateApplicability`. Aucun effet REAL.

R03. `priorQualificationApplies` ne compare plus les textes par inclusion. La filiation est `proposedCognitiveWorkId`, `cognitiveWorkRelation`, la révision du checkpoint et le rattachement au travail courant. Une relation INDEPENDENT, MATERIAL_CHANGE ou UNRELATED, un autre travail, ou une révision non liée ne sont pas réutilisés. « Préparer le mandat » n'autorise plus « Ne pas préparer le mandat ». Une reformulation du même travail reste applicable. Sans qualification en mémoire, une attente AWAIT_PILOT déjà persistée sur le travail empêche la relance autonome.

## Preuves

Fonctions : R01, R01 facultatif, R01 résolu, R03 négation, reformulation, autre travail, révision, attente persistée. F21 mis à jour : OPEN + null et cause inconnue refusés.
Intégration conducteur : `R01 does not finish the work when necessary remaining work is still open` dans `ml5-c16-cognitive-integration.test.ts`. Statut OPEN, restitution conservée.
PostgreSQL : `R02 refuses an OPEN work without a positive human wait and admits a real one`. Continuité cognitive et propriété : 8 tests passés.
Aucune preuve LIVE. DETERMINISTIC PROVEN ne vaut pas READY FOR REAL.

## Diff stat depuis 1f110132

```
 ...allocation-cognitive-recherche-web-et-finops.md |   2 +
 ...lification-semantique-mobilisation-gouvernee.md |   2 +
 .../allocation-cognitive-adaptative-et-finops.md   |   2 +-
 ...suivi-realisation-gouvernee-et-resultats-ml5.md |   2 +-
 .../construction/delivery-history.md               |  17 ++
 projects/sfia-studio-next/governance/roadmap.md    |  14 +-
 .../conversation/cognitive-conductor-terminal.ts   |  71 +++++++-
 .../domains/conversation/investigation-state.ts    |  26 +--
 .../conversation/run-nora-cognitive-turn.ts        |  79 +++++++-
 ...5-contract-authority-requalification.pg.test.ts |  53 +++++-
 .../unit/cognitive-conduct-boundaries.test.ts      | 202 +++++++++++++++++++--
 .../unit/ml5-c16-cognitive-integration.test.ts     |  38 ++++
 12 files changed, 451 insertions(+), 57 deletions(-)
```

## Couverture

created content covered : YES, aucun fichier permanent créé.
modified code content covered : YES.
modified test content covered : YES.
modified documentation content covered : YES.
useful diff covered : YES.
synthesis only : NO.

## Verdict

READY WITH RESERVES.
Lot A : RESIDUAL CORRECTION DELIVERED — REVIEW PENDING.
Ce n'est pas une acceptation Morris, ni un GO pour le lot B, ni READY FOR REAL, ni READY FOR MERGE.

## Diff utile de ce cycle

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md b/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
index 16ede38d..91b92cf6 100644
--- a/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
+++ b/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Contrat technique intégré : allocation cognitive, WEB sécurisé et FinOps

+> **Suivi as-built — 03/12/2026, correction résiduelle.** Le travail nécessaire encore structuré empêche un faux achèvement. Un travail OPEN n'est préparé que si l'interruption persistée est `AWAIT_PILOT`. Une qualification n'est réutilisée que par la filiation du travail, pas par inclusion de texte. Ce paragraphe ne modifie pas le contrat validé.
+
 > **Addendum technique validé en contenu — 03/12/2026.** Le [contrat d'efficience v1.0](nora/contrat-efficience-investigations-cognitives.md) fixe CT-01–11, interfaces, invariants, exceptions, critères et découpage. Réutiliser conducteur unique et séparer événement technique de disposition sémantique ; aucune fabrication de question déterminante. Découpler suffisance/readiness sans affaiblir préconditions d'effet, distinguer liste vide/absente et progression utile, préserver couverture acquise par version et limites. Maintenir WEB Responses direct query-only et frontières Git/interne, protections, checkpoints, CAS/fencing/lease/idempotence. FinOps : corréler usages Terra dès premier segment, ventiler cumul/fenêtres/cache/latences, valoriser frais hosted seulement sur quantité/tarif établis ou UNKNOWN. Compteurs cumulés de sécurité et enveloppes maintenus ; pas de migration ni pivot sans gate. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. La mention historique de corrélation des observations au travail décrit l'intention : le diagnostic démontre un KNOWN GAP d'attribution ; pas de claim as-built corrigé. Baseline main d0544f44, candidat reçu 50c4bce3. Dispositions antérieures incompatibles historiques ; réserves maintenues.

 > **Checkpoint historique — arbitrages Morris du 02/12/2026, candidat commun `96bf91fb` (non mergé).** Nora démarre sur Luna medium lorsque la politique v0.2 est admise : DEV, ou RECETTE avec `SFIA_COG_PROVISIONAL_RECETTE_ADMIT=qualified-v0.2` (admission versionnée). v0.1 conserve Terra medium ; hors politique provisoire admise, le défaut historique Sol medium reste applicable. Terra medium reste le modèle du service WEB et la référence comparative ; Terra et Sol restent mobilisables selon les admissions existantes. L'allocation adaptative LIVE n'est pas prouvée et sa qualification est différée. Pas de promotion STABLE.
diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
index 1af87f46..03975885 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Contrat technique : qualification sémantique et mobilisation gouvernée

+> **Suivi as-built — 03/12/2026.** La réutilisation d'une qualification après une frontière technique dépend de la filiation du travail courant (`proposedCognitiveWorkId`, relation structurée, révision du checkpoint). L'inclusion entre formulations n'est plus une preuve. Ce suivi ne modifie pas SEM-01–08 ni le contrat validé.
+
 > **Complément technique validé en contenu — 03/12/2026.** Le [contrat d'efficience v1.0](contrat-efficience-investigations-cognitives.md) (lot A / CT-01–04, CT-06, CT-08) précise limites SDK, erreurs de sortie, qualifications exploitables, checkpoints, progression et dispositions terminales. Un événement technique ne fabrique pas une qualification Nora ni question déterminante ; reprise autonome possible sans rejouer d'effet. Suffisance cognitive et readiness indépendantes, travail restant vide distinct d'absent ; préserver qualification durable avant effet, CAS/fencing/lease et idempotence. Pas de reclassification libre d'intention déjà engagée ; pas de migration ni changement d'autorité sans gate Morris. B/C respectent ces interfaces. Aucun verdict d'implémentation ; contrat historique et SEM-01–08 applicables.

 | Champ | Qualification |
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md b/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md
index 1ecb0845..e5e7bfee 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md
@@ -2,7 +2,7 @@

 ## Checkpoint courant — 03/12/2026 : correction d'efficience, trois lots validés

-Lot A est finalisé pour revue (construction `30495bf0`, build DEV `0dKMLHXJ1teiSK_XbWhhN`) : la continuation réutilise la qualification applicable, et un objectif insuffisant n'est plus déclaré achevé. Ce n'est pas une acceptation Morris. Le lot C FinOps n'est pas commencé. La première construction reste `f10b5b41`. Diagnostic accepté avec réserves, [handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md). Durées rapportées : N02-06 92 s, N02-07 438 s, MaintiPlan T08 13 min 34 s ; dossier interne v1 68 s. Continuation synthétique démontrée, recherches Terra répétées, charge cumulée distincte d'une fenêtre, usages Terra orphelins et frais hébergés non valorisés. Les 34 requêtes/922798 tokens/0,23 USD couvrent le travail repris, pas la seule relance ; nombre exact de recherches et latence Nora incomplets. Neuf usages non rattachés sur les deux tours, 0,186 USD estimé ; coût complet et rapprochement Analytics 0,84 USD journée restent incomplets. Aucune erreur de facturation fournisseur établie.
+Lot A a une correction résiduelle pour revue (construction `a468e06f`, build DEV `2z6tr3HFzUsY8UE00S-L1`) après le candidat `1f110132`. La finalisation précédente reste (construction `30495bf0`, build `0dKMLHXJ1teiSK_XbWhhN`) : la continuation réutilise la qualification applicable, et un objectif insuffisant n'est plus déclaré achevé. Ce n'est pas une acceptation Morris. Le lot C FinOps n'est pas commencé. La première construction reste `f10b5b41`. Diagnostic accepté avec réserves, [handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/dfd8ce89b93a4cdc418195f17bd8174ed806df99/sfia-review-handoff/latest-chatgpt-review.md). Durées rapportées : N02-06 92 s, N02-07 438 s, MaintiPlan T08 13 min 34 s ; dossier interne v1 68 s. Continuation synthétique démontrée, recherches Terra répétées, charge cumulée distincte d'une fenêtre, usages Terra orphelins et frais hébergés non valorisés. Les 34 requêtes/922798 tokens/0,23 USD couvrent le travail repris, pas la seule relance ; nombre exact de recherches et latence Nora incomplets. Neuf usages non rattachés sur les deux tours, 0,186 USD estimé ; coût complet et rapprochement Analytics 0,84 USD journée restent incomplets. Aucune erreur de facturation fournisseur établie.

 Morris valide le [contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) et son séquencement. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Les anciens travaux allocation/WEB/FinOps conservent leurs décisions et réserves ; le nouveau découpage ne remplace pas les macro-jalons ML5. Lot A à préparer après GO Morris ; B/C planifiés ; N03 ON HOLD, R5 IN PROGRESS, ML5 OPEN, R6 NOT STARTED. Pas de modification runtime.

diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md b/projects/sfia-studio-next/construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md
index 74340c25..6b4b44b6 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md
@@ -2,7 +2,7 @@

 ## Checkpoint courant — 03/12/2026 : pause de qualification après N02

-Lot A (conduite, progression, terminaison) est finalisé pour revue sur `fix/next-cognitive-investigation-efficiency`, construction `30495bf0`, à partir du candidat `9cf674d1`. Ce n'est pas une acceptation Morris, ni le début des lots B ou C, ni une qualification intégrée. La première construction `f10b5b41` reste dans l'historique. Les deux fichiers d'exécution modifiés dès cette première construction sont désormais explicitement autorisés ; le dépassement de périmètre constaté alors n'est pas effacé. N01 et N02 reçus avec réserves ; diagnostic d'efficience accepté avec réserves. Le [contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) et la [décision Morris](../../governance/decisions/2026-12-03-efficience-investigations-cognitives.md) fixent la correction avant N03. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Le cadrage métier Intervenio reste actif. Réserves historiques L1/L2, C4-R01/R04, REAL et conditions propres de réception inchangées. Les tableaux du 02/12 ci-dessous sont historiques pour le checkpoint de campagne ; aucun nouveau delivery, aucune clôture ML5 ou réalisation externe autorisée.
+Lot A (conduite, progression, terminaison) a une correction résiduelle pour revue, construction `a468e06f`, à partir du candidat `1f110132`. La finalisation `30495bf0` reste dans l'historique. Ce n'est pas une acceptation Morris, ni le début des lots B ou C, ni une qualification intégrée. La première construction `f10b5b41` reste dans l'historique. Les deux fichiers d'exécution modifiés dès cette première construction sont désormais explicitement autorisés ; le dépassement de périmètre constaté alors n'est pas effacé. N01 et N02 reçus avec réserves ; diagnostic d'efficience accepté avec réserves. Le [contrat d'efficience v1.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md) et la [décision Morris](../../governance/decisions/2026-12-03-efficience-investigations-cognitives.md) fixent la correction avant N03. Trois lots/cycles distincts séquentiels : A — conduite, progression et terminaison ; B — consultations, réutilisation et provenance ; C — observabilité et FinOps. Revue et gate Morris entre lots ; candidat DEV publié par lot sous GO Git borné + FULL handoff ; qualification commune DEV après C. Objectifs indicatifs validés : WEB ciblé 120 s, Git approfondi 360 s à qualité comparable, jamais des limites d'exécution. Aucun mandat de delivery encore autorisé. Le cadrage métier Intervenio reste actif. Réserves historiques L1/L2, C4-R01/R04, REAL et conditions propres de réception inchangées. Les tableaux du 02/12 ci-dessous sont historiques pour le checkpoint de campagne ; aucun nouveau delivery, aucune clôture ML5 ou réalisation externe autorisée.

 | Champ | Valeur |
 |---|---|
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 45e6d8c2..15148dc4 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,20 @@
+## delivery_id: DELIV-2026-12-03-STUDIO-NEXT-COGNITIVE-CONDUCT-RESIDUAL
+
+- **date_local**: 2026-12-03 (Europe/Paris)
+- **lane**: DEV `127.0.0.1:3100`, base `sfia_next_dev` port 5433. RECETTE non modifiée.
+- **branch**: `fix/next-cognitive-investigation-efficiency`
+- **base_main**: `d0544f44d8d9676dbe04682948f6daf90ec3a6a7`
+- **head_initial**: `1f110132f7cf80c402401764c50ac2b413baef2d`
+- **construction_sha**: `a468e06ff44bb63a7a86e413ad56d19f04de379b`
+- **web_tree**: `6518e209e674daf8c708d14b5f17171e9fae1b32`
+- **build_id**: `2z6tr3HFzUsY8UE00S-L1`
+- **schema_revision**: inchangé, `031`. Aucune migration.
+- **scope**: correction résiduelle du lot A. Un achèvement déclaré ne ignore plus un travail nécessaire encore ouvert. Un travail facultatif ou résolu peut se terminer. Un travail OPEN n'est admis que si l'attente du Pilote est positivement établie. Une qualification réutilisée suit la filiation du travail, pas une inclusion de texte. Morris accepte les réserves non bloquantes déjà qualifiées. Les lots B et C ne sont pas commencés.
+- **preuves**: tests R01 sur la fonction terminale et le conducteur, R02 sur les deux consommateurs PostgreSQL, R03 sur la filiation, la négation, la révision et l'attente persistée. Suites d'autorité et de continuité cognitive rejouées. Build de production DEV. Aucun appel OpenAI, WEB LIVE ou Cursor REAL.
+- **reserves**: quatre échecs unitaires historiques et dix-huit erreurs TypeScript historiques inchangés. Sources PARTIAL et qualification LIVE réservées aux lots suivants. Objectifs 120 s / 360 s indicatifs. N03 ON HOLD. NO RELEASE. NOT ADOPTED.
+- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
+- **note_sha**: le SHA de ce commit documentaire n'est pas inscrit ici. L'arbre web ci-dessus est celui du commit de construction.
+
 ## delivery_id: DELIV-2026-12-03-STUDIO-NEXT-COGNITIVE-CONDUCT-FINALIZATION

 - **date_local**: 2026-12-03 (Europe/Paris)
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 42eba3db..9971722a 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,17 +1,17 @@
 # SFIA Studio Next — Living Roadmap

-## ÉTAT COURANT — 3 DÉCEMBRE 2026 : finalisation du lot A livrée, revue en attente
+## ÉTAT COURANT — 3 DÉCEMBRE 2026 : correction résiduelle du lot A, revue en attente

-**Nature :** finalisation du lot A déjà construit. Morris n'a pas accepté le lot et n'a pas ouvert le lot B. Les quatre arbitrages du 3 décembre sont appliqués : finir A avant B, régulariser les deux fichiers d'exécution désignés sans effacer le dépassement antérieur, maintenir A → B → C, publier à nouveau le candidat DEV et le handoff. Qualification intégrée DEV après C. Pas de LIVE, pas de RECETTE, pas de release.
+**Nature :** dernière correction ciblée du lot A, après revue du candidat `1f110132`. Trois écarts seulement : travail nécessaire encore ouvert, admission des travaux OPEN, filiation de la qualification réutilisée. Morris accepte les réserves non bloquantes et n'ouvre pas le lot B. Pas de LIVE, pas de RECETTE, pas de release.

 | Contrôle | État courant |
 |---|---|
 | Branche | `fix/next-cognitive-investigation-efficiency` depuis main d0544f44 |
-| HEAD initial de la finalisation | `9cf674d19084f9dbe01406fc25425bfbaefdb8ca` |
-| Construction | `30495bf0436cef9aa3174d8b7af4bb3f1857187e` |
-| Arbre web | `bcaa2692b575cc762f24af321f9897680ee761f9` |
-| Build DEV | `0dKMLHXJ1teiSK_XbWhhN` |
-| Lot A | FINALIZATION DELIVERED — REVIEW PENDING |
+| HEAD initial de cette correction | `1f110132f7cf80c402401764c50ac2b413baef2d` |
+| Construction | `a468e06ff44bb63a7a86e413ad56d19f04de379b` |
+| Arbre web | `6518e209e674daf8c708d14b5f17171e9fae1b32` |
+| Build DEV | `2z6tr3HFzUsY8UE00S-L1` |
+| Lot A | RESIDUAL CORRECTION DELIVERED — REVIEW PENDING |
 | Lot B / Lot C | Non commencés |
 | N01 / N02 | Réserves maintenues |
 | N03 | ON HOLD |
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor-terminal.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor-terminal.ts
index ea43beb1..fb413ccf 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor-terminal.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor-terminal.ts
@@ -90,11 +90,16 @@ export function resolveCognitiveWorkTerminalStatus(input: {
     (investigation.inventoryExamined ?? 0) + (investigation.inventoryDenied ?? 0) <
       investigation.inventoryTotal;

+  const necessaryRemaining = necessaryRemainingWork(investigation, qualification);
+
   // A COMPLETE disposition does not finish an unestablished objective,
-  // a still-open determinant, or an exhaustive perimeter that is not covered.
+  // a still-open determinant, necessary remaining work, or an uncovered exhaustive perimeter.
   const contradictoryComplete =
     dispositionComplete &&
-    (sufficiencyInsufficient || realOpenDeterminant || exhaustiveUnresolved);
+    (sufficiencyInsufficient ||
+      realOpenDeterminant ||
+      necessaryRemaining ||
+      exhaustiveUnresolved);

   // IN_PROGRESS = production réellement engagée — ne pas clôturer.
   // IDLE n'est pas une production applicable en attente.
@@ -104,6 +109,7 @@ export function resolveCognitiveWorkTerminalStatus(input: {
     awaitPilot ||
     disposition === "CONTINUE" ||
     contradictoryComplete ||
+    necessaryRemaining ||
     (!dispositionComplete && (realOpenDeterminant || exhaustiveUnresolved)) ||
     productionIncomplete;

@@ -128,4 +134,65 @@ export function resolveCognitiveWorkTerminalStatus(input: {
           : null;

   return { status, awaitPilot, interruptCause };
+}
+
+const REMAINING_ITEM_STATUSES = new Set([
+  "OPEN",
+  "RESOLVED",
+  "REPLACED",
+  "OBSOLETE",
+  "BLOCKED",
+]);
+
+/**
+ * Necessary remaining work comes from Nora's structured items.
+ * An item is facultative only when its id is a USEFUL or OPTIONAL question.
+ * Resolved items do not block. An absent or invalid list keeps the merged
+ * strings already on the investigation; it is not turned into success.
+ */
+function necessaryRemainingWork(
+  investigation:
+    | {
+        questions?: Array<{ id?: string; importance?: string }>;
+        remainingWork?: string[];
+      }
+    | null
+    | undefined,
+  qualification: NoraTurnQualification | null | undefined,
+): boolean {
+  const facultativeIds = new Set(
+    [
+      ...(qualification?.determiningQuestions ?? []),
+      ...(investigation?.questions ?? []),
+    ]
+      .filter((question) => question.importance === "USEFUL" || question.importance === "OPTIONAL")
+      .map((question) => question.id)
+      .filter((id): id is string => Boolean(id)),
+  );
+  const items = qualification?.remainingWorkItems;
+  const structuredValid =
+    Array.isArray(items) &&
+    items.every(
+      (item) =>
+        Boolean(item) &&
+        typeof item.id === "string" &&
+        typeof item.text === "string" &&
+        item.text.trim().length > 0 &&
+        REMAINING_ITEM_STATUSES.has(item.status),
+    );
+  if (items == null || !structuredValid) {
+    return (investigation?.remainingWork ?? []).some(
+      (item) =>
+        item.trim().length > 0 &&
+        !/seg-boundary-remaining|frontière de segment technique|limite de segments de cette invocation/i.test(
+          item,
+        ),
+    );
+  }
+  return items.some(
+    (item) =>
+      (item.status === "OPEN" || item.status === "BLOCKED") &&
+      !facultativeIds.has(item.id) &&
+      !isSyntheticTechnicalQuestion(item.id),
+  );
 }
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts b/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
index e8dab1dc..30de027d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
@@ -407,17 +407,11 @@ export function investigationAdmitsContractPreparation(
   return { ok: true };
 }

-const AUTONOMOUS_OPEN_CAUSES = new Set([
-  "CONTINUE",
-  "TECHNICAL_SEGMENT_BOUNDARY",
-  "SEGMENT_INVOCATION_LIMIT",
-  "NO_PROGRESS_DETECTED",
-  "SUSPEND",
-]);
-
 /**
- * OPEN is admissible only when the work is waiting for a human act.
- * A generic OPEN still in continuation, interrupted, or suspended is not an admission.
+ * OPEN is admissible only with a positive, durable proof of a human wait.
+ * The persisted interrupt AWAIT_PILOT is that proof. A missing cause, an
+ * unknown cause, a continuation, a technical interrupt or a suspension is not.
+ * Historical rows are not rewritten; they must be requalified.
  */
 export function openCognitiveWorkAdmitsPreparation(
   status: string,
@@ -427,13 +421,11 @@ export function openCognitiveWorkAdmitsPreparation(
   if (status !== "OPEN") {
     return { ok: false, reason: `Travail cognitif ${status} — préparation refusée` };
   }
-  if (AUTONOMOUS_OPEN_CAUSES.has(interruptCause ?? "")) {
-    return {
-      ok: false,
-      reason: `Travail non en attente du Pilote (${interruptCause}) — préparation refusée`,
-    };
-  }
-  return { ok: true };
+  if (interruptCause === "AWAIT_PILOT") return { ok: true };
+  return {
+    ok: false,
+    reason: "Attente du Pilote non établie — préparation refusée",
+  };
 }

 /** Lexical miss ≠ demonstrated absence. */
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index 571a4978..8427dc61 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -701,14 +701,55 @@ function hasConsultedAcquis(state: InvestigationState): boolean {
   );
 }

+export type QualificationFiliation = {
+  workId?: string | null;
+  /** True only when this object was produced for the current work in this run. */
+  boundToThisWork?: boolean;
+  /** Revision of the checkpoint that produced the qualification. Not a new column. */
+  sourceRevision?: number | null;
+  /** Interrupt already stored on the work when no in-memory qualification exists. */
+  persistedInterrupt?: string | null;
+};
+
 function priorQualificationApplies(
-  prior: { goal?: string | null } | null | undefined,
+  prior: {
+    cognitiveWorkRelation?:
+      | "CONTINUE"
+      | "INDEPENDENT"
+      | "CLARIFY"
+      | "MATERIAL_CHANGE"
+      | "UNRELATED"
+      | null;
+    proposedCognitiveWorkId?: string | null;
+  } | null
+    | undefined,
   state: InvestigationState,
+  filiation?: QualificationFiliation | null,
 ): boolean {
-  const goal = (prior?.goal ?? "").trim();
-  const intent = state.intentSummary.trim();
-  if (!goal || !intent) return true;
-  return goal === intent || intent.includes(goal) || goal.includes(intent);
+  if (!prior) return false;
+  const relation = prior.cognitiveWorkRelation ?? null;
+  if (
+    relation === "INDEPENDENT" ||
+    relation === "MATERIAL_CHANGE" ||
+    relation === "UNRELATED"
+  ) {
+    return false;
+  }
+  const proposed = (prior.proposedCognitiveWorkId ?? "").trim();
+  const workId = (state.cognitiveWorkId ?? filiation?.workId ?? "").trim();
+  if (proposed && workId && proposed !== workId) return false;
+  if (proposed && !workId) return false;
+  if (
+    filiation?.sourceRevision != null &&
+    state.cognitiveRevision != null &&
+    filiation.sourceRevision !== state.cognitiveRevision &&
+    filiation.boundToThisWork !== true
+  ) {
+    return false;
+  }
+  if (relation === "CONTINUE" || relation === "CLARIFY") return true;
+  if (proposed && workId && proposed === workId) return true;
+  return filiation?.boundToThisWork === true;
 }

 /**
@@ -724,7 +765,16 @@ export function continueAfterTechnicalBoundary(
     workDisposition?: "COMPLETE" | "CONTINUE" | "AWAIT_PILOT" | "SUSPEND" | null;
     investigationSufficiency?: string | null;
     goal?: string | null;
+    cognitiveWorkRelation?:
+      | "CONTINUE"
+      | "INDEPENDENT"
+      | "CLARIFY"
+      | "MATERIAL_CHANGE"
+      | "UNRELATED"
+      | null;
+    proposedCognitiveWorkId?: string | null;
   } | null,
+  filiation?: QualificationFiliation | null,
 ): BoundaryContinuation {
   if (
     state.sufficiency === "SUFFICIENT" ||
@@ -733,11 +783,19 @@ export function continueAfterTechnicalBoundary(
   ) {
     return "stop";
   }
+  if (
+    !prior &&
+    (filiation?.persistedInterrupt === "AWAIT_PILOT" ||
+      filiation?.persistedInterrupt === "SUSPEND")
+  ) {
+    return "hold";
+  }
+  const applicable = priorQualificationApplies(prior, state, filiation);
   const usable =
     Boolean(prior) &&
     (prior?.status === "QUALIFIED" || prior?.status === "NEEDS_CLARIFICATION") &&
-    priorQualificationApplies(prior, state);
-  if (prior && !priorQualificationApplies(prior, state)) {
+    applicable;
+  if (prior && !applicable) {
     return hasConsultedAcquis(state) && state.intentSummary.trim() ? "reevaluate" : "stop";
   }
   if (usable) {
@@ -1895,7 +1953,12 @@ export async function runNoraCognitiveTurn(
         isTechnicalQualificationFailure(reply) &&
         !openDiscoveredWeb;
       const boundaryAction = technicalBoundary
-        ? continueAfterTechnicalBoundary(investigation, priorQualification)
+        ? continueAfterTechnicalBoundary(investigation, priorQualification, {
+            workId: work.id,
+            boundToThisWork: priorQualification != null,
+            sourceRevision: work.revision,
+            persistedInterrupt: priorQualification ? null : work.interruptCause,
+          })
         : null;
       const continueWork = technicalBoundary
         ? boundaryAction === "continue" || boundaryAction === "reevaluate"
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
index 189d36c8..ac93fa47 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
@@ -21,7 +21,10 @@ import {
   releasePreparedCursorAttempt,
 } from "@/domains/execution/cursor-attempt-service";
 import { getScriptedRun } from "@/domains/execution/cursor-sdk-adapter";
-import { qualificationInspectionRef } from "@/domains/execution/mandate-applicability";
+import {
+  assessTechnicalContractMandateApplicability,
+  qualificationInspectionRef,
+} from "@/domains/execution/mandate-applicability";
 import { continuityTestHooks } from "@/domains/execution/realization-continuity";
 import {
   createTechnicalContract,
@@ -669,4 +672,52 @@ describe("PostgreSQL contract confirmation, authority and attachment", () => {
     expect(getScriptedRun(prepared.attemptId)).toBeNull();
     expect(getScriptedRun(again.attemptId)).toBeNull();
   });
+
+  it("R02 refuses an OPEN work without a positive human wait and admits a real one", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    const draft = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("Préparer la page locale"),
+      markReady: false,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const input = {
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: draft.contractId,
+      preparationId: seeded.preparationId,
+    };
+    await db
+      .update(cognitiveWorks)
+      .set({ status: "OPEN", interruptCause: null })
+      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
+    await expect(qualifyTechnicalContractReadyServerSide(input)).rejects.toThrow(
+      /attente du pilote non établie/i,
+    );
+    await db
+      .update(cognitiveWorks)
+      .set({ status: "OPEN", interruptCause: "CAUSE_INCONNUE" })
+      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
+    await expect(qualifyTechnicalContractReadyServerSide(input)).rejects.toThrow(
+      /attente du pilote non établie/i,
+    );
+    await db
+      .update(cognitiveWorks)
+      .set({ status: "OPEN", interruptCause: "AWAIT_PILOT" })
+      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
+    const ready = await qualifyTechnicalContractReadyServerSide(input);
+    expect(ready.status).toBe("READY");
+    const admitted = await assessTechnicalContractMandateApplicability(input);
+    expect(admitted.ok).toBe(true);
+    await db
+      .update(cognitiveWorks)
+      .set({ status: "OPEN", interruptCause: "CONTINUE" })
+      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
+    const refused = await assessTechnicalContractMandateApplicability(input);
+    expect(refused.ok).toBe(false);
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/cognitive-conduct-boundaries.test.ts b/projects/sfia-studio-next/web/tests/unit/cognitive-conduct-boundaries.test.ts
index 69f4ffd5..af9c4103 100644
--- a/projects/sfia-studio-next/web/tests/unit/cognitive-conduct-boundaries.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/cognitive-conduct-boundaries.test.ts
@@ -613,11 +613,15 @@ describe("finalization of continuation, termination and admission", () => {
       remainingWork: ["ouvrir la seconde source"],
     });
     expect(
-      continueAfterTechnicalBoundary(state, priorQualified({
-        goal: "dossier",
-        workDisposition: "CONTINUE",
-        investigationSufficiency: "INSUFFICIENT",
-      })),
+      continueAfterTechnicalBoundary(
+        state,
+        priorQualified({
+          goal: "dossier",
+          workDisposition: "CONTINUE",
+          investigationSufficiency: "INSUFFICIENT",
+        }),
+        { boundToThisWork: true, workId: "cgw_dossier" },
+      ),
     ).toBe("continue");
   });

@@ -630,11 +634,15 @@ describe("finalization of continuation, termination and admission", () => {
       ],
     });
     expect(
-      continueAfterTechnicalBoundary(state, priorQualified({
-        goal: "arbitrage",
-        status: "NEEDS_CLARIFICATION",
-        workDisposition: "AWAIT_PILOT",
-      })),
+      continueAfterTechnicalBoundary(
+        state,
+        priorQualified({
+          goal: "arbitrage",
+          status: "NEEDS_CLARIFICATION",
+          workDisposition: "AWAIT_PILOT",
+        }),
+        { boundToThisWork: true, workId: "cgw_arbitrage" },
+      ),
     ).toBe("hold");
   });

@@ -644,10 +652,14 @@ describe("finalization of continuation, termination and admission", () => {
       sources: [{ kind: "D4", ref: "note", coverage: "CONSULTED" }],
     });
     expect(
-      continueAfterTechnicalBoundary(state, priorQualified({
-        goal: "dossier",
-        workDisposition: "SUSPEND",
-      })),
+      continueAfterTechnicalBoundary(
+        state,
+        priorQualified({
+          goal: "dossier",
+          workDisposition: "SUSPEND",
+        }),
+        { boundToThisWork: true, workId: "cgw_dossier" },
+      ),
     ).toBe("hold");
     const terminal = resolveCognitiveWorkTerminalStatus({
       suspended: false,
@@ -713,16 +725,48 @@ describe("finalization of continuation, termination and admission", () => {
     }
   });

-  it("F11 COMPLETE plus a determinant still open is not finished", () => {
+  it("R01 necessary remaining work blocks completion without an open determinant question", () => {
     const terminal = resolveCognitiveWorkTerminalStatus({
       suspended: false,
       production: { status: "IDLE" },
-      qualification: priorQualified({ workDisposition: "COMPLETE", investigationSufficiency: "SUFFICIENT" }),
+      qualification: priorQualified({
+        workDisposition: "COMPLETE",
+        investigationSufficiency: "SUFFICIENT",
+        remainingWorkItems: [
+          { id: "w-nec", text: "contrôler la source encore nécessaire", status: "OPEN" },
+        ],
+      }),
       investigation: {
         sufficiency: "SUFFICIENT",
-        remainingWork: ["vérifier le taux"],
+        remainingWork: ["contrôler la source encore nécessaire"],
+        questions: [],
+        investigationMode: "TARGETED",
+        inventoryTotal: null,
+        inventoryExamined: 0,
+        inventoryDenied: 0,
+      },
+    });
+    expect(terminal.status).toBe("OPEN");
+    expect(terminal.awaitPilot).toBe(false);
+  });
+
+  it("R01 facultative remaining work does not block a satisfied objective", () => {
+    const terminal = resolveCognitiveWorkTerminalStatus({
+      suspended: false,
+      production: { status: "IDLE" },
+      qualification: priorQualified({
+        workDisposition: "COMPLETE",
+        investigationSufficiency: "SUFFICIENT",
+        determiningQuestions: [
+          { id: "q-opt", text: "Piste voisine", status: "OPEN", importance: "OPTIONAL" },
+        ],
+        remainingWorkItems: [{ id: "q-opt", text: "Piste voisine", status: "OPEN" }],
+      }),
+      investigation: {
+        sufficiency: "SUFFICIENT",
+        remainingWork: ["Piste voisine"],
         questions: [
-          { id: "q1", text: "Quel taux ?", status: "OPEN", importance: "DETERMINANT" },
+          { id: "q-opt", text: "Piste voisine", status: "OPEN", importance: "OPTIONAL" },
         ],
         investigationMode: "TARGETED",
         inventoryTotal: null,
@@ -730,7 +774,31 @@ describe("finalization of continuation, termination and admission", () => {
         inventoryDenied: 0,
       },
     });
-    expect(terminal.status).toBe("OPEN");
+    expect(terminal.status).toBe("COMPLETE");
+  });
+
+  it("R01 resolved remaining work can finish", () => {
+    const terminal = resolveCognitiveWorkTerminalStatus({
+      suspended: false,
+      production: { status: "IDLE" },
+      qualification: priorQualified({
+        workDisposition: "COMPLETE",
+        investigationSufficiency: "SUFFICIENT",
+        remainingWorkItems: [
+          { id: "w-done", text: "source déjà traitée", status: "RESOLVED" },
+        ],
+      }),
+      investigation: {
+        sufficiency: "SUFFICIENT",
+        remainingWork: [],
+        questions: [],
+        investigationMode: "TARGETED",
+        inventoryTotal: null,
+        inventoryExamined: 0,
+        inventoryDenied: 0,
+      },
+    });
+    expect(terminal.status).toBe("COMPLETE");
   });

   it("F12 a secondary open question does not block a sufficient targeted result", () => {
@@ -895,13 +963,107 @@ describe("finalization of continuation, termination and admission", () => {
   it("F21 an OPEN work still running is not an admission", () => {
     expect(openCognitiveWorkAdmitsPreparation("COMPLETE", null).ok).toBe(true);
     expect(openCognitiveWorkAdmitsPreparation("OPEN", "AWAIT_PILOT").ok).toBe(true);
-    expect(openCognitiveWorkAdmitsPreparation("OPEN", null).ok).toBe(true);
+    expect(openCognitiveWorkAdmitsPreparation("OPEN", null).ok).toBe(false);
+    expect(openCognitiveWorkAdmitsPreparation("OPEN", "CAUSE_INCONNUE").ok).toBe(false);
     expect(openCognitiveWorkAdmitsPreparation("OPEN", "CONTINUE").ok).toBe(false);
     expect(openCognitiveWorkAdmitsPreparation("OPEN", "TECHNICAL_SEGMENT_BOUNDARY").ok).toBe(false);
+    expect(openCognitiveWorkAdmitsPreparation("OPEN", "SUSPEND").ok).toBe(false);
     expect(openCognitiveWorkAdmitsPreparation("SUSPENDED", "SUSPEND").ok).toBe(false);
     expect(openCognitiveWorkAdmitsPreparation("RUNNING", null).ok).toBe(false);
   });

+  it("R03 a negated objective is not the same qualification by text inclusion", () => {
+    const state = withWork(createEmptyInvestigation("Ne pas préparer le mandat"), {
+      sufficiency: "INSUFFICIENT",
+      remainingWork: ["poursuivre"],
+      sources: [{ kind: "D4", ref: "note", coverage: "CONSULTED" }],
+    });
+    expect(
+      continueAfterTechnicalBoundary(state, priorQualified({
+        goal: "Préparer le mandat",
+        workDisposition: "CONTINUE",
+        investigationSufficiency: "INSUFFICIENT",
+      })),
+    ).toBe("reevaluate");
+  });
+
+  it("R03 the same work keeps its qualification across a reformulation", () => {
+    const state = withWork(createEmptyInvestigation("Préparer le mandat de réalisation du projet"), {
+      cognitiveWorkId: "cgw_mandat",
+      cognitiveRevision: 3,
+      sufficiency: "INSUFFICIENT",
+      remainingWork: ["relire le périmètre"],
+    });
+    expect(
+      continueAfterTechnicalBoundary(
+        state,
+        priorQualified({
+          goal: "Préparer le mandat",
+          workDisposition: "CONTINUE",
+          investigationSufficiency: "INSUFFICIENT",
+          cognitiveWorkRelation: "CONTINUE",
+          proposedCognitiveWorkId: "cgw_mandat",
+        }),
+        { workId: "cgw_mandat", sourceRevision: 3 },
+      ),
+    ).toBe("continue");
+  });
+
+  it("R03 another work or an incompatible revision is not reused", () => {
+    const state = withWork(createEmptyInvestigation("régime TVA"), {
+      cognitiveWorkId: "cgw_tva",
+      cognitiveRevision: 4,
+      sufficiency: "INSUFFICIENT",
+      remainingWork: ["poursuivre"],
+      sources: [{ kind: "D4", ref: "note", coverage: "CONSULTED" }],
+    });
+    expect(
+      continueAfterTechnicalBoundary(state, priorQualified({
+        goal: "régime TVA",
+        workDisposition: "CONTINUE",
+        proposedCognitiveWorkId: "cgw_autre",
+        cognitiveWorkRelation: "CONTINUE",
+      })),
+    ).toBe("reevaluate");
+    expect(
+      continueAfterTechnicalBoundary(
+        state,
+        priorQualified({
+          goal: "",
+          workDisposition: "CONTINUE",
+          cognitiveWorkRelation: "MATERIAL_CHANGE",
+        }),
+        { boundToThisWork: true, workId: "cgw_tva" },
+      ),
+    ).toBe("reevaluate");
+    expect(
+      continueAfterTechnicalBoundary(
+        state,
+        priorQualified({
+          workDisposition: "CONTINUE",
+          cognitiveWorkRelation: "CONTINUE",
+          proposedCognitiveWorkId: "cgw_tva",
+        }),
+        { workId: "cgw_tva", sourceRevision: 1 },
+      ),
+    ).toBe("reevaluate");
+  });
+
+  it("R03 a persisted human wait survives the next local invocation", () => {
+    const state = withWork(createEmptyInvestigation("arbitrage"), {
+      cognitiveWorkId: "cgw_attente",
+      sufficiency: "INSUFFICIENT",
+      remainingWork: ["attendre le choix"],
+      sources: [{ kind: "D4", ref: "note", coverage: "CONSULTED" }],
+    });
+    expect(
+      continueAfterTechnicalBoundary(state, null, {
+        workId: "cgw_attente",
+        persistedInterrupt: "AWAIT_PILOT",
+      }),
+    ).toBe("hold");
+  });
+
   it("F19 both effect consumers use the admission gate and the resource envelope", () => {
     const root = new URL("../../src/domains/execution/", import.meta.url);
     for (const file of ["mandate-applicability.ts", "technical-contract-server-ready.ts"]) {
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c16-cognitive-integration.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c16-cognitive-integration.test.ts
index 44fdf5f8..d93aded6 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c16-cognitive-integration.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c16-cognitive-integration.test.ts
@@ -72,6 +72,44 @@ describe("ML5 C16 — integrated cognitive conductor", () => {
     releaseCognitiveWorkLease.mockResolvedValue(undefined);
   });

+  it("R01 does not finish the work when necessary remaining work is still open", async () => {
+    const { runCognitiveConductor } = await import(
+      "@/domains/conversation/cognitive-conductor"
+    );
+    const result = await runCognitiveConductor({
+      pilotId: "pilot",
+      preparationId: "prep",
+      objective: "mission",
+      maxSegmentsThisInvocation: 1,
+      runSegment: async () => ({
+        replyText: "Le taux réduit s'applique aux travaux déjà lus.",
+        qualification: {
+          schemaVersion: "ml4c-sem-qual-v1",
+          status: "QUALIFIED",
+          goal: "mission",
+          desiredOutcome: "result",
+          intents: [],
+          workDisposition: "COMPLETE",
+          investigationSufficiency: "SUFFICIENT",
+          remainingWorkItems: [
+            { id: "w-nec", text: "contrôler la source encore nécessaire", status: "OPEN" },
+          ],
+        } as never,
+        investigation: {
+          ...createEmptyInvestigation("mission"),
+          desiredOutcome: "result",
+          sufficiency: "SUFFICIENT",
+          remainingWork: ["contrôler la source encore nécessaire"],
+          sources: [{ kind: "D4", ref: "note", coverage: "CONSULTED" }],
+        },
+        continueWork: false,
+        resourcesDelta: {},
+      }),
+    });
+    expect(result.work.status).toBe("OPEN");
+    expect(result.replyText).toContain("taux réduit");
+  });
+
   it("suspends with SEGMENT_INVOCATION_LIMIT instead of false COMPLETE", async () => {
     const { runCognitiveConductor } = await import(
       "@/domains/conversation/cognitive-conductor"
```

END OF REVIEW PACK
