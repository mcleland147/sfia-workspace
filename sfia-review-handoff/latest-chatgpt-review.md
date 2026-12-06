# Review pack — fiabilité des productions de pilotage

Date : 2026-12-06 08:54 CET.
Cycle 8, profil Critical, typologie INC, NO RELEASE.
Candidat : 5f7c746690a3595a4086fb666d3ae5908da24775.
Parent : 40b9ad65a4f5dbcccafbbe40b413ad3b54828aa1.

Verdict : DEV CANDIDATE PUBLISHED — READY FOR CHATGPT TECHNICAL REVIEW.

## Git

Worktree /Users/morris/Projects/sfia-wt-next-structured-output-20261205.
Branche fix/next-structured-output-isolation, propre au départ et à la fin.
HEAD initial et origin avant push : 40b9ad65. Base c767ec60. 17 ahead / 0 behind.
Arbres initiaux web d2e1b462, web/src 2473bdd5.
Handoff de départ 6490ad65, blob 2eb0ff5e236f8a09dd3482ef52461e3170aac4ee.
Main local 4b1a0580 non modifié.
Push fast-forward 40b9ad65..5f7c7466. 18 ahead / 0 behind.
Arbres finaux web 4f2eae43, web/src cd8c681c.
16 fichiers, +491 / −24. Aucun fichier créé. Aucun fichier supprimé.

## Diagnostic de référence

tcmd_6478194b, RETAIN_TRAJECTORY, dec_2358b341 : décision valide, présentation absente de la qualification persistée, aucune écriture tentée, aucune note d'activité.
tcmd_54384590, RECORD_DECISION, dec_f07f472a : présentation complète persistée.
La sortie fournisseur brute n'est pas conservée. Le correctif ne prétend pas avoir prouvé laquelle des deux hypothèses amont (omission ou objet entièrement inutilisable) s'est produite sur ce tour.

## A01

Le schéma fournisseur NoraTurnQualificationLiveOutputSchema et le schéma agent omettent editorialProduction. decisionPresentation reste optionnel, champs indépendants. Le modèle n'est pas obligé de la produire pour que l'acte soit admis.
Studio calcule, avant d'écarter une présentation, un enregistrement par décision typée : ABSENT, UNUSABLE, PARTIAL, USABLE, avec les champs écartés. Ce tableau n'est pas dans le schéma envoyé au fournisseur. Une relecture de la qualification conservée préserve UNUSABLE.
Si une décision est créée sans présentation exploitable, le fil et l'activité disent : « La décision est enregistrée. Sa présentation éditoriale n'a pas pu être établie. » L'acte reste COMPLETED. L'insuffisance est LIMITED. Une écriture SKIPPED, FAILED ou CONFLICT dit encore « n'a pas été conservée ». Une présentation partielle est écrite pour les champs valides, sans alerte d'absence de motivation.
L'instruction nomme RETAIN, OPEN, CLOSE, TRANSITION, RECORD et REVISE. Répéter la consigne ne suffit pas à prouver la production LIVE. Aucun second appel fournisseur.

## A02

parameters.trajectoryOrientation est l'orientation durable. summary reste le résumé de la demande. Le chemin USER_MESSAGE ne copie plus le résumé dans l'orientation. La rétention reprend l'orientation déjà stockée sur la proposition désignée. Les trajectoires historiques ne sont pas réécrites. Le chemin non conversationnel qui reçoit déjà une orientation explicite n'est pas modifié.

## A05

db-migrate.sh applique 032_human_expression_anchor.sql et annonce 001→032. Le SQL de 032 n'est pas modifié.
Preuve sur bases jetables du conteneur DEV, supprimées ensuite :
- sfia_next_migrate_a05 : runner complet, colonne text nullable, 0 décision.
- sfia_next_migrate_a05b : 001→031, colonne absente, 0 décision ; application de 032, colonne text nullable, 0 décision ; seconde application idempotente.
DEV et RECETTE n'ont pas reçu ce runner.

## Tests

TypeScript : 40 erreurs, 0 dans src. Identique à la référence.
canonical-intent-dev03c.pg.test.ts : 5 réussis, dont rétention sans présentation et orientation distincte du résumé.
journal-decision-editorial.test.ts : 12 réussis, dont ABSENT, UNUSABLE, PARTIAL et la distinction des phrases.
ensemble07-pilotage-effect-restitution.test.ts : 24 réussis avant le dernier ajustement de l'ordre de capture ; le fichier de restitution n'a pas changé.
0 échec sur les suites rejouées après le correctif de capture. PostgreSQL : sfia_next_e2e uniquement.

## Runtime DEV

URL http://127.0.0.1:3100. SHA 5f7c746690a3595a4086fb666d3ae5908da24775. Build rGQab-LgtpPhTBqDg39Y5. PID 87776. CWD du worktree candidat. Login 200. Version 0.0.0-dev. Base sfia_next_dev, port 5433. Documents DEV imposés au démarrage. Rollback du build précédent : /tmp/sfia-dev-rollback-i3oJCXs-next, build i3-oJCXsVDVuzuIr62h52. Aucune migration sur DEV. Aucun tour Nora.

## RECETTE

PID 58109, build bWwDEsIys_5gXYEYMFHKR, SHA 40b9ad65, login 200.
Procura après ce cycle : 6 décisions, 1 explication, cycle cyc_1bd6d05a ACTIVE, trajectoire trj_5cfa9f6d RETAINED, 16 acquis, 2 documents. Aucune écriture de ce cycle.

## Réserves

La production spontanée de Nora n'est pas prouvée. J03 reste ouvert. J05 naturel non exercé. DEV-04 non prouvé. A03, A04 et A06 non traités. D7/D9 non rouverts. Cookies non isolés. Le chemin d'orientation explicite hors message utilisateur conserve son repli antérieur.

## Diff 40b9ad65..5f7c7466

```
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index c48185b7..87d0f130 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -16,7 +16,7 @@ Nora est seule responsable de comprendre et qualifier le langage naturel, y comp

 # Note factuelle — 05/12/2026 — production éditoriale du même tour

-`decisionPresentation` est une lecture de Nora, pas un champ d'autorité. Studio l'écrit dans une révision d'explication après la décision. Chaque contribution valide est conservée seule. L'absence de production n'est pas confondue avec une motivation non établie. Un échec d'écriture ne défait pas la décision et n'est pas annoncé comme un enrichissement réussi. Aucun second appel fournisseur n'est ajouté.
+`decisionPresentation` est une lecture de Nora, pas un champ d'autorité. Elle est demandée pour chaque décision typée et reste facultative. Studio l'écrit après la décision lorsqu'elle est exploitable. S'il n'y en a pas, la décision reste et le tour dit que la présentation n'a pas pu être établie. Une proposition de trajectoire porte `trajectoryOrientation`, distincte du résumé de la demande. Aucun second appel fournisseur n'est ajouté.

 `decisionPresentation` est une lecture de Nora, pas un champ d'autorité. Studio l'écrit dans une révision d'explication après la décision. L'absence de motivation reste dite, elle n'est pas inventée. Aucun second appel fournisseur n'est ajouté.

diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
index 2124448b..90b50518 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Contrat technique : qualification sémantique et mobilisation gouvernée

+> **Suivi as-built — 06/12/2026, productions de pilotage.** `decisionPresentation` est demandée pour chaque décision typée et reste facultative pour l'acte. Studio note ABSENT, UNUSABLE, PARTIAL ou USABLE hors du schéma fournisseur. `trajectoryOrientation` est l'orientation durable d'une proposition. `summary` décrit la demande. La rétention reprend l'orientation déjà stockée sur la proposition désignée.
+
 > **Suivi as-built — 06/12/2026, contrat partiel.** `title`, `summary`, `expressedMotivation` et `contextualAnalysis` sont indépendants. Le schéma exposé au fournisseur les accepte séparément. Studio ne lit pas le vocabulaire de `cycleObjective`. L'absence est le jeton exact `CYCLE_OBJECTIVE_ABSENT`. L'énoncé d'une ouverture sans `statement` décrit l'acte et le type de cycle. Il ne reprend pas l'objectif ni le résumé.

 > **Suivi as-built — 06/12/2026, Journal.** `decisionPresentation` contextualise la décision sans l'autoriser. `cycleObjective` porte le travail du cycle, pas la phrase d'ouverture. `RECORD_DECISION` ne répète pas un choix déjà porté par `RETAIN_TRAJECTORY` ou `OPEN_CYCLE`.
diff --git a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md
index 886b1706..45b81725 100644
--- a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md
+++ b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md
@@ -2,6 +2,8 @@

 **VALIDATED IN CONTENT BY MORRIS.** Construction livrée après `89e6f207`. Voir [décision](../../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md) et [cartographie et contrat](../nora/cartographie-et-contrat-neutralite-linguistique-studio.md).

+**Suivi as-built — 06/12/2026, production éditoriale.** Une décision typée sans présentation exploitable reste enregistrée. Le fil et l'activité disent que la présentation n'a pas pu être établie. Ce n'est pas un échec d'écriture. Une écriture non conservée garde sa phrase distincte. Une motivation absente, lorsque le reste de la présentation est valide, n'est pas une alerte.
+
 **Suivi as-built — 06/12/2026, restitution groupée.** Lorsque plusieurs arbitrages sont restitués ensemble, l'insuffisance d'explication reste sous l'arbitrage qui la porte. L'activité de la décision enregistrée reste COMPLETED. L'activité de l'insuffisance est LIMITED et reprend la référence de cette décision. L'absence de présentation n'ajoute pas cette activité.

 **Suivi as-built — 06/12/2026, contrat partiel.** Chaque champ de `decisionPresentation` se conserve seul. Un champ invalide est retiré sans effacer les autres. Le document stocké ne reçoit un titre que si Nora l'a produit. L'affichage utilise alors le libellé historique, qui n'est pas présenté comme un titre de Nora. Une écriture AVAILABLE conserve l'explication. SKIPPED, FAILED, CONFLICT ou une exception laissent la décision et disent que l'explication n'a pas été conservée. L'absence de présentation n'est pas une panne.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 1ec68db3..caf3eea7 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## Complément DEV — 06/12/2026 — fiabilité des productions de pilotage
+
+Diagnostic N04 `tcmd_6478194b` : la rétention est valide et la qualification persistée n'a pas de `decisionPresentation`. Le résumé d'intention a été stocké comme orientation. Ce candidat demande la présentation sur chaque décision typée sans en faire une condition d'enregistrement, distingue une présentation non établie d'une écriture non conservée, et enregistre `trajectoryOrientation` sans recopier le résumé. Le runner de migration applique 032. Aucune réécriture de Procura ni d'Equipéo. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note.
+
 ## Complément DEV — 06/12/2026 — restitution groupée des insuffisances éditoriales

 Parent `3e5c3bf1`. Revue `5ca8a59f`. R01, R03 et R04 acceptés. R02 accepté avec réserve. Dans un groupe de décisions, chaque note d'explication non conservée reste attachée à son arbitrage. L'activité de la décision APPLIED reste COMPLETED. L'insuffisance éditoriale est LIMITED, avec la même référence. Aucune note n'est ajoutée lorsqu'aucune insuffisance n'existe. Contrats de qualification et services propriétaires inchangés. Aucune migration. Données Equipéo non reprises. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 91c3502f..f7f26918 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -8,6 +8,10 @@ RECETTE actuelle rapportée `2fcf4c71`, build `0okhoVe3MrL9ZDTdYWAYr`, schéma 0

 N01 ACCEPTED WITH MINOR RESERVES ; N02/N03 ACCEPTED WITH RESERVES ; N04-01 à reprendre après livraison RECETTE (incident historique conservé), N04-02 EXERCÉ — NON QUALIFIÉ, N04-03/04 NOT RUN ; N05–N08 non qualifiés ; V01–V12 DEFERRED. R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. Réserves : synthèses conversationnelles trop répétitives, incohérence de fréquence RH hebdomadaire/deux fois par semaine à vérifier selon les sources, acquis potentiellement redondants, analyse Nora seule et nouveaux actes typés non qualifiés LIVE sur le dernier candidat, échec éditorial réel non exercé, couverture D7/D9 REAL et réserves historiques maintenues. Pas de hardening préalable sans impact démontré. Main c767ec60 inchangée.

+## ÉTAT COURANT — 06/12/2026 — productions de pilotage
+
+N04 en RECETTE a retenu la trajectoire et a montré une décision sans présentation, plus une orientation formulée comme une instruction. Le candidat DEV sépare l'orientation métier du résumé de la demande, signale une contextualisation non établie sans annuler la décision, et aligne le runner sur la migration 032. J03 reste ouvert jusqu'à une qualification naturelle. RECETTE n'est pas promue. DEV-04 reste non prouvé. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.
+
 ## ÉTAT COURANT — 06/12/2026 — restitution groupée des explications

 La revue de `3e5c3bf1` accepte R01, R03 et R04. La réserve R02 est fermée dans le consommateur de restitution : une insuffisance éditoriale reste visible dans un groupe de décisions, et son activité est LIMITED sans retirer le COMPLETED de la décision. La qualification naturelle Equipéo n'est pas reprise. DEV-04 reste reporté. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index 2ff26490..3b701c04 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -8,6 +8,10 @@

 **Restes et limites :** analyse Nora seule, nouvel objectif/cycle et non-duplication des actes typés à retester naturellement ; échec éditorial réel PostgreSQL non provoqué (preuve déterministe de restitution), D7/D9 REAL non qualifiés, replay bas niveau CONFLICT possible ; synthèses trop répétitives, incohérence RH et acquis potentiellement redondants à surveiller. Les réserves transverses historiques restent ouvertes. Lecture DB de clôture à effectuer ; pas d'ADOPTED, pas de qualification globale. N04 Procura reprend en RECETTE après livraison du candidat figé, préservation des données et migration 032 existante vérifiée. Voir [dossier](../qualification-integree/dossier-qualification-integree.md). R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE.

+## Checkpoint 06/12/2026 — productions de pilotage
+
+IMPLEMENTED sur qualifications injectées. Une rétention sans présentation reste enregistrée, sans explication inventée, avec la phrase « n'a pas pu être établie ». Une présentation partielle conserve la motivation. Une proposition stocke `trajectoryOrientation` et non le résumé de la demande, sans HumanDecision. Le runner annonce 001→032. COVERAGE VERIFIED sur ces contrats. La production spontanée de Nora n'est pas prouvée. J03 OPEN. J05 naturel NOT RUN. RECETTE non modifiée.
+
 ## Checkpoint 06/12/2026 — restitution groupée des insuffisances éditoriales

 IMPLEMENTED sur les fonctions de restitution déjà consommées par le tour. Une, puis deux décisions APPLIED, avec une note, avec deux notes, avant ou après une opération typée, et avec un refus voisin : chaque note reste sous son arbitrage, une seule fois. L'activité de la décision reste COMPLETED. La note est LIMITED et porte la référence de cette décision. Sans note, aucune activité LIMITED n'est ajoutée. Un refus reste FAILED. DETERMINISTIC PROVEN sur ces fixtures. Pas de qualification LIVE. DEV-04 NOT RUN.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index d270b1dc..91175fc0 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## Candidat correctif — 06/12/2026 — productions de pilotage, non reçu
+
+Le diagnostic de N04 montre une rétention valide sans `decisionPresentation` et une orientation copiée depuis le résumé de la demande. Le candidat DEV demande la présentation sur chaque décision typée, signale une contextualisation non établie, et stocke `trajectoryOrientation`. Le runner applique 032. Ce n'est pas une réception de N04 ni une clôture de J03. La preuve naturelle reste à Morris après revue. RECETTE n'est pas promue.
+
 ## Réception DEV — 06/12/2026 — convergence Nora–Studio / Journal, transfert DEV-04 en RECETTE

 Morris valide les travaux et prononce la réception du périmètre DEV exercé ; il demande la mise à disposition RECETTE et la reprise de la campagne N04. [candidat technique](https://github.com/mcleland147/sfia-workspace/commit/68c21e316cee7aab6503b3ea94cd88731b976159) · [handoff FULL](https://github.com/mcleland147/sfia-workspace/blob/634948135dc56022aade6a3e6f13448fd53e0eb2/sfia-review-handoff/latest-chatgpt-review.md). Main c767ec60 ; branche candidate fix/next-structured-output-isolation ; DEV 3100, build i3-oJCXsVDVuzuIr62h52, schéma 032 rapportés. Les preuves LIVE ci-dessous sont les captures Morris dans la conversation ChatGPT du 06/12, pas des dumps DB. Le précédent verdict de suspension est historique.
diff --git a/projects/sfia-studio-next/web/scripts/db-migrate.sh b/projects/sfia-studio-next/web/scripts/db-migrate.sh
index 7390c320..d174a38e 100755
--- a/projects/sfia-studio-next/web/scripts/db-migrate.sh
+++ b/projects/sfia-studio-next/web/scripts/db-migrate.sh
@@ -49,4 +49,5 @@ apply "028_pilot_portfolio_organization.sql"
 apply "029_preparation_title_and_project_name.sql"
 apply "030_realization_interventions.sql"
 apply "031_realization_continuity_operations.sql"
-echo "db:migrate OK (001→031)"
\ No newline at end of file
+apply "032_human_expression_anchor.sql"
+echo "db:migrate OK (001→032)"
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/durable-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/durable-qualification.ts
index 39bd5a58..6fc94f5d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/durable-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/durable-qualification.ts
@@ -33,7 +33,9 @@ function parseStashed(resultJson: string | null): {
   }
   if (!raw || typeof raw !== "object") return null;
   const obj = raw as Record<string, unknown>;
-  const validated = validateNoraTurnQualification(obj.semanticQualification);
+  const validated = validateNoraTurnQualification(obj.semanticQualification, {
+    preserveServerEditorialNotes: true,
+  });
   if (!validated.ok) return null;
   if (validated.value.schemaVersion !== SEMANTIC_QUALIFICATION_SCHEMA_VERSION) return null;
   return {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 04005d47..858f3b05 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1411,9 +1411,9 @@ async function runLiveWithToolsInner(
     "  • N'annonce jamais qu'un document est « disponible dans la visionneuse » tant que Studio n'a pas confirmé documentSave/pendingCandidate.",
     "- REQUEST_EFFECT : engagement établi du Pilote. (a) effets protégés hors création documentaire naturelle (D2 projet, D5 ouverture/retenue, D6, Git/publication/merge) UNIQUEMENT lorsque le Pilote décide vraiment ; (b) d4.record_knowledge peut être REQUEST_EFFECT de façon autonome et sélective pour entretenir la mémoire du projet (voir MÉMOIRE DURABLE ci-dessous). EXPLAIN, EXPLORE et PREPARE ne font pas exécuter l'acte. Jamais REQUEST_EFFECT pour une question, une hypothèse, une recommandation, une préparation seule, une condition encore ouverte, ou un refus. Un refus n'est pas une décision inverse : le retrait s'exprime par l'opération de retrait, pas par un enregistrement négatif.",
     "- Acte ordinaire D5/D6 : REQUEST_EFFECT + pilotageOperation + les paramètres métier suffisent. N'ajoute pas d'objet humanAct, de posture, ni de second identifiant de cible. RETAIN_TRAJECTORY formalise déjà la décision de retenir la trajectoire : parameters.objectRef = l'identifiant désigné, jamais la plus récente ni la seule disponible si elle n'a pas été désignée. OPEN_CYCLE formalise déjà la décision d'ouverture : parameters.cycleType, dependsOn la rétention lorsque les deux sont demandés ensemble, et parameters.cycleObjective = le résultat métier des travaux du cycle, distinct de la phrase d'ouverture. CLOSE_CYCLE formalise la clôture. N'émets pas RECORD_DECISION seulement pour répéter un choix déjà porté par RETAIN_TRAJECTORY, OPEN_CYCLE ou CLOSE_CYCLE. RECORD_DECISION reste réservé à un arbitrage métier qui n'a pas déjà son opération. Une levée de restriction ne s'exécute pas depuis la conversation.",
-    "- Présentation éditoriale : pour chaque décision humaine que tu fais enregistrer, ajoute parameters.decisionPresentation. Chaque champ est indépendant : title (titre métier court, pas un type technique ni un identifiant), summary (portée), expressedMotivation (raison réellement dite par le Pilote, et seulement celle-là), contextualAnalysis (ta lecture, distincte de cette raison). Produis ceux que tu peux établir. Un titre absent ne dispense pas d'une motivation établie, et l'inverse non plus. Si aucune raison humaine n'est exprimée et qu'aucune analyse utile n'est établie, omets ces deux champs. Cette présentation n'autorise pas l'acte : son absence n'empêche pas l'enregistrement.",
+    "- Présentation éditoriale : chaque décision humaine que tu fais enregistrer — RETAIN_TRAJECTORY, OPEN_CYCLE, CLOSE_CYCLE, TRANSITION_CYCLE, RECORD_DECISION, REVISE_DECISION — porte parameters.decisionPresentation. Ce n'est pas réservé à RECORD_DECISION. Chaque champ est indépendant : title (titre métier court, pas un type technique ni un identifiant), summary (portée), expressedMotivation (raison réellement dite par le Pilote, et seulement celle-là), contextualAnalysis (ta lecture, distincte de cette raison). Produis ceux que tu peux établir. Un titre absent ne dispense pas d'une motivation établie, et l'inverse non plus. Si aucune raison humaine n'est exprimée, omets expressedMotivation : ce n'est pas une anomalie. Si aucune analyse utile n'est établie, omets contextualAnalysis. N'invente ni titre ni motivation. Cette présentation n'autorise pas l'acte : son absence n'empêche pas l'enregistrement, mais le Journal reste alors sans contextualisation.",
     "- MP-09 multi-intentions : si le Pilote combine plusieurs actes gouvernés (ex. consolider des acquis D4 PUIS proposer une évolution de trajectoire D5, ou ouvrir un cycle ET enchaîner), émets des intents REQUEST_EFFECT séparés avec capabilityId exact (d4.record_knowledge / d5.pilotage_command / d6.human_decision), chacun typé, et dependsOn lorsque la dépendance est réelle. Studio vérifie les préconditions propriétaires (y compris inter-capacités) — n'omets pas une dépendance réelle pour forcer l'effet, et ne transforme pas un GO explicite en PREPARE. Studio applique chaque binding admissible — pas un seul « gagnant ».",
-    "- PROPOSE_TRAJECTORY : lorsque le Pilote réoriente l'ordre des travaux futurs, émets d5.pilotage_command REQUEST_EFFECT + pilotageOperation=PROPOSE_TRAJECTORY + summary = orientation + parameters.forecastSteps = étapes structurées (cycleType, order, rationale). Studio persiste via D5 — jamais depuis un body client libre. RETAIN_TRAJECTORY uniquement sur GO explicite de retenue.",
+    "- PROPOSE_TRAJECTORY : lorsque le Pilote demande d'actualiser la trajectoire, émets d5.pilotage_command REQUEST_EFFECT + pilotageOperation=PROPOSE_TRAJECTORY. summary décrit la demande du tour. parameters.trajectoryOrientation est la description métier durable de la trajectoire, compréhensible hors de ce message, pas une instruction du type « actualiser » ou « proposer ». parameters.forecastSteps = étapes structurées (cycleType, order, rationale). Studio enregistre trajectoryOrientation et forecastSteps sans les reformuler. N'émet pas de decisionPresentation sur une simple proposition : elle ne crée pas de décision humaine. RETAIN_TRAJECTORY, sur GO explicite, reprend l'orientation et le forecast de la proposition désignée ; ne les réinvente pas.",
     "- RECORD_DECISION : lorsqu'un arbitrage métier est structurant, émets une intention distincte capabilityId=d6.human_decision, mode=REQUEST_EFFECT, parameters.pilotageOperation=RECORD_DECISION, parameters.statement = l'énoncé métier précis (objet, choix, portée, conditions utiles). Le Pilote n'a pas à nommer ces champs. Plusieurs arbitrages distincts dans le même message = plusieurs intentions, chacune avec son propre statement. N'y recopie pas le message entier. Une décision cohérente ne se découpe pas en micro-actes. Aucun cycle actif n'est requis pour une portée projet.",
     "- N'émets pas RECORD_DECISION pour une préférence provisoire, une recommandation que tu formules, un arbitrage seulement rapporté par un tiers, une hypothèse, un choix de rédaction, une citation, une négation ou une question informative. Si l'objet, le choix ou la portée restent déterminants et insuffisants, pose une clarification ciblée au lieu d'inventer l'acte. Une demande d'enregistrer des arbitrages antérieurs n'est admissible que si le Pilote les réénonce : ne prends pas une synthèse Nora comme statement, et ne déduis pas l'opération du nom de l'intention.",
     "- d4.record_knowledge peut accompagner l'arbitrage pour la mémoire du projet. Il ne crée pas la décision et ne résout pas une contradiction comme si l'arbitrage était une preuve factuelle.",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index 71eed30c..6d4fe9e3 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -264,6 +264,12 @@ export const QualifiedIntentItemSchema = z.object({
        */
       subjectOrganization: z.enum(["MERGE", "SPLIT", "DETACH"]).optional(),
       mergeSourceSubjectId: z.string().max(120).optional(),
+      /**
+       * Durable métier orientation of a proposed trajectory.
+       * Distinct from intent.summary, which describes the request.
+       * Nora produces it. Studio stores it without rewriting.
+       */
+      trajectoryOrientation: z.string().max(2000).optional(),
       /**
        * E1-REL-05 — structured trajectory forecast steps for PROPOSE_TRAJECTORY.
        * Durable qualification only — never invented from free body.
@@ -561,6 +567,22 @@ export const NoraTurnQualificationSchema = z.object({
    * admission authority. Studio writes it only after its own structural detach.
    */
   documentProposalIsolation: z.string().min(1).max(160).optional(),
+  /**
+   * Server record of editorial normalisation. Omitted from provider schemas.
+   * A model-supplied value is ignored on the live path.
+   */
+  editorialProduction: z
+    .array(
+      z
+        .object({
+          intentId: z.string().min(1).max(64),
+          outcome: z.enum(["ABSENT", "UNUSABLE", "PARTIAL", "USABLE"]),
+          droppedFields: z.array(z.string().max(40)).max(4),
+        })
+        .strict(),
+    )
+    .max(12)
+    .optional(),
 });
 export type NoraTurnQualification = z.infer<typeof NoraTurnQualificationSchema>;

@@ -568,6 +590,7 @@ export type NoraTurnQualification = z.infer<typeof NoraTurnQualificationSchema>;
 export const NoraTurnQualificationAgentSchema = NoraTurnQualificationSchema.omit({
   intentAdmissionRefusals: true,
   documentProposalIsolation: true,
+  editorialProduction: true,
 }).extend({
   visualComposition: VisualCompositionAgentOutputSchema.optional(),
 });
@@ -583,6 +606,7 @@ export const NoraTurnQualificationLiveOutputSchema =
     visualComposition: true,
     intentAdmissionRefusals: true,
     documentProposalIsolation: true,
+    editorialProduction: true,
   });

 export type QualificationValidation =
@@ -656,6 +680,7 @@ export function prepareLiveStructuredOutput(raw: unknown): {
   detachedAssessment: boolean;
   documentProposalDetachReason: string | null;
   adjusted: boolean;
+  editorialProduction: EditorialProductionRecord[];
 } {
   if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
     return {
@@ -664,9 +689,11 @@ export function prepareLiveStructuredOutput(raw: unknown): {
       detachedAssessment: false,
       documentProposalDetachReason: null,
       adjusted: false,
+      editorialProduction: [],
     };
   }
   const record = { ...(raw as Record<string, unknown>) };
+  const editorialProduction = collectEditorialProduction(record, [], false);
   const detachedEditorial = detachUnusableDecisionPresentations(record);
   let detachedTitle = false;
   let detachedAssessment = false;
@@ -697,6 +724,7 @@ export function prepareLiveStructuredOutput(raw: unknown): {
       detachedAssessment: false,
       documentProposalDetachReason: null,
       adjusted: false,
+      editorialProduction,
     };
   }
   return {
@@ -705,6 +733,7 @@ export function prepareLiveStructuredOutput(raw: unknown): {
     detachedAssessment,
     documentProposalDetachReason: isolated.reason,
     adjusted: true,
+    editorialProduction,
   };
 }

@@ -776,17 +805,7 @@ export function inspectLiveStructuredOutput(text: string): StructuredOutputInspe

 /** Keep each valid editorial contribution. Drop the object only when none remains. */
 function sanitizeDecisionPresentation(value: unknown): Record<string, string> | null {
-  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
-  const source = value as Record<string, unknown>;
-  const kept: Record<string, string> = {};
-  for (const key of Object.keys(PRESENTATION_LIMITS) as Array<keyof typeof PRESENTATION_LIMITS>) {
-    const raw = source[key];
-    if (typeof raw !== "string") continue;
-    const text = raw.trim();
-    if (!text || text.length > PRESENTATION_LIMITS[key]) continue;
-    kept[key] = text;
-  }
-  return Object.keys(kept).length > 0 ? kept : null;
+  return presentationFieldReport(value).kept;
 }

 /** A presentation that fails its own schema is dropped. It does not reject the turn. */
@@ -819,13 +838,111 @@ function detachUnusableDecisionPresentations(value: unknown): boolean {
   return changed;
 }

-function sourceForQualificationParse(raw: unknown): unknown {
+const DECISION_PILOTAGE_OPERATIONS = new Set([
+  "RETAIN_TRAJECTORY",
+  "OPEN_CYCLE",
+  "CLOSE_CYCLE",
+  "TRANSITION_CYCLE",
+  "RECORD_DECISION",
+  "REVISE_DECISION",
+]);
+
+export type EditorialProductionRecord = {
+  intentId: string;
+  outcome: "ABSENT" | "UNUSABLE" | "PARTIAL" | "USABLE";
+  droppedFields: string[];
+};
+
+function presentationFieldReport(value: unknown): {
+  kept: Record<string, string> | null;
+  droppedFields: string[];
+} {
+  if (!value || typeof value !== "object" || Array.isArray(value)) {
+    return { kept: null, droppedFields: [] };
+  }
+  const source = value as Record<string, unknown>;
+  const kept: Record<string, string> = {};
+  const droppedFields: string[] = [];
+  for (const key of Object.keys(PRESENTATION_LIMITS) as Array<keyof typeof PRESENTATION_LIMITS>) {
+    if (!(key in source)) continue;
+    const raw = source[key];
+    if (typeof raw !== "string") {
+      droppedFields.push(key);
+      continue;
+    }
+    const text = raw.trim();
+    if (!text || text.length > PRESENTATION_LIMITS[key]) {
+      droppedFields.push(key);
+      continue;
+    }
+    kept[key] = text;
+  }
+  return { kept: Object.keys(kept).length > 0 ? kept : null, droppedFields };
+}
+
+function collectEditorialProduction(
+  value: unknown,
+  prior: EditorialProductionRecord[],
+  preserveUnusable: boolean,
+): EditorialProductionRecord[] {
+  if (!value || typeof value !== "object" || Array.isArray(value)) return [];
+  const intents = (value as { intents?: unknown }).intents;
+  if (!Array.isArray(intents)) return [];
+  const out: EditorialProductionRecord[] = [];
+  for (const intent of intents) {
+    if (!intent || typeof intent !== "object") continue;
+    const intentId = (intent as { id?: unknown }).id;
+    if (typeof intentId !== "string" || !intentId.trim()) continue;
+    const parameters = (intent as { parameters?: unknown }).parameters;
+    if (!parameters || typeof parameters !== "object") continue;
+    const operation = (parameters as { pilotageOperation?: unknown }).pilotageOperation;
+    if (typeof operation !== "string" || !DECISION_PILOTAGE_OPERATIONS.has(operation)) continue;
+    const hasKey = "decisionPresentation" in parameters;
+    const report = hasKey
+      ? presentationFieldReport(
+          (parameters as { decisionPresentation?: unknown }).decisionPresentation,
+        )
+      : { kept: null, droppedFields: [] as string[] };
+    let outcome: EditorialProductionRecord["outcome"] = "ABSENT";
+    if (!hasKey) outcome = "ABSENT";
+    else if (!report.kept) outcome = "UNUSABLE";
+    else if (report.droppedFields.length > 0) outcome = "PARTIAL";
+    else outcome = "USABLE";
+    const previous = prior.find((row) => row.intentId === intentId);
+    if (preserveUnusable && outcome === "ABSENT" && previous?.outcome === "UNUSABLE") {
+      out.push(previous);
+      continue;
+    }
+    out.push({ intentId, outcome, droppedFields: report.droppedFields });
+  }
+  return out;
+}
+
+function sourceForQualificationParse(
+  raw: unknown,
+  options?: { preserveServerEditorialNotes?: boolean },
+): unknown {
   const prepared = prepareLiveStructuredOutput(raw);
   if (!prepared.value || typeof prepared.value !== "object" || Array.isArray(prepared.value)) {
     return prepared.value;
   }
   const record = { ...(prepared.value as Record<string, unknown>) };
-  detachUnusableDecisionPresentations(record);
+  const prior = Array.isArray(record.editorialProduction)
+    ? (record.editorialProduction as EditorialProductionRecord[])
+    : [];
+  delete record.editorialProduction;
+  const notes = prepared.editorialProduction.map((item) => {
+    const previous = prior.find((row) => row.intentId === item.intentId);
+    if (
+      options?.preserveServerEditorialNotes === true &&
+      item.outcome === "ABSENT" &&
+      previous?.outcome === "UNUSABLE"
+    ) {
+      return previous;
+    }
+    return item;
+  });
+  if (notes.length > 0) record.editorialProduction = notes;
   if (prepared.documentProposalDetachReason) {
     record.documentProposalIsolation = prepared.documentProposalDetachReason;
     delete record.documentProposal;
@@ -842,8 +959,11 @@ function sourceForQualificationParse(raw: unknown): unknown {
   return record;
 }

-export function validateNoraTurnQualification(raw: unknown): QualificationValidation {
-  const parsed = NoraTurnQualificationSchema.safeParse(sourceForQualificationParse(raw));
+export function validateNoraTurnQualification(
+  raw: unknown,
+  options?: { preserveServerEditorialNotes?: boolean },
+): QualificationValidation {
+  const parsed = NoraTurnQualificationSchema.safeParse(sourceForQualificationParse(raw, options));
   if (!parsed.success) {
     return { ok: false, reason: `SCHEMA_INVALID:${parsed.error.issues[0]?.message ?? "unknown"}` };
   }
@@ -1170,6 +1290,8 @@ export type DurablePilotageBinding = {
   restrictionKindHint?: string;
   restrictionTargetRefHint?: string;
   objective?: string;
+  /** Métier orientation of a proposal. Not the intent summary. */
+  trajectoryOrientation?: string;
   /** Structured forecast from durable qualification (PROPOSE_TRAJECTORY). */
   forecastSteps?: Array<{
     order?: number;
@@ -1212,6 +1334,10 @@ function pilotageBindingFromIntent(
         ? intent.parameters.cycleObjective
         : intent.summary,
     forecastSteps: intent.parameters.forecastSteps,
+    trajectoryOrientation:
+      operation === "PROPOSE_TRAJECTORY"
+        ? intent.parameters.trajectoryOrientation?.trim() || undefined
+        : undefined,
     decisionPresentation: intent.parameters.decisionPresentation,
   };
 }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index a28825e9..567286d7 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -3356,7 +3356,7 @@ export async function postUserMessageAndNora(
               );
               const {
                 composeDecisionEditorialDocument,
-                editorialPersistenceNote,
+                editorialSituationNote,
                 qualifyDecisionEditorial,
               } = await import("@/domains/knowledge/journal-editorial");
               const qualified = qualifyDecisionEditorial({
@@ -3391,7 +3391,13 @@ export async function postUserMessageAndNora(
                   operationId: `${reserved.commandId}:${pilotageBinding.intentId}:editorial`,
                 },
               );
-              const note = editorialPersistenceNote(written.status);
+              const note = editorialSituationNote({
+                hasUsablePresentation: true,
+                outcome: qualification.editorialProduction?.find(
+                  (row) => row.intentId === pilotageBinding.intentId,
+                )?.outcome,
+                writeStatus: written.status,
+              });
               if (effectRecord && note) effectRecord.editorialNote = note;
             } catch {
               if (effectRecord) {
@@ -3399,6 +3405,18 @@ export async function postUserMessageAndNora(
                   "La décision est enregistrée. Son explication n'a pas été conservée.";
               }
             }
+          } else if (outcome.decisionId && outcome.humanDecisionCreated && effectRecord) {
+            const { editorialSituationNote } = await import(
+              "@/domains/knowledge/journal-editorial"
+            );
+            const produced = qualification.editorialProduction?.find(
+              (row) => row.intentId === pilotageBinding.intentId,
+            );
+            const note = editorialSituationNote({
+              hasUsablePresentation: false,
+              outcome: produced?.outcome ?? "ABSENT",
+            });
+            if (note) effectRecord.editorialNote = note;
           }
           ownerOutcomeByIntentId.set(
             intentId,
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts b/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
index 3b4a76d6..fad5ed36 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
@@ -346,3 +346,20 @@ export function editorialPersistenceNote(
   if (status === "AVAILABLE") return null;
   return "La décision est enregistrée. Son explication n'a pas été conservée.";
 }
+
+export const EDITORIAL_NOT_ESTABLISHED =
+  "La décision est enregistrée. Sa présentation éditoriale n'a pas pu être établie.";
+
+/** Distinguish a missing production from a write that did not land. */
+export function editorialSituationNote(input: {
+  hasUsablePresentation: boolean;
+  outcome?: "ABSENT" | "UNUSABLE" | "PARTIAL" | "USABLE";
+  writeStatus?: "AVAILABLE" | "SKIPPED" | "FAILED" | "CONFLICT";
+}): string | null {
+  if (input.writeStatus && input.writeStatus !== "AVAILABLE") {
+    return editorialPersistenceNote(input.writeStatus);
+  }
+  if (input.hasUsablePresentation) return null;
+  if (input.outcome === "PARTIAL" || input.outcome === "USABLE") return null;
+  return EDITORIAL_NOT_ESTABLISHED;
+}
diff --git a/projects/sfia-studio-next/web/src/domains/pilotage/service.ts b/projects/sfia-studio-next/web/src/domains/pilotage/service.ts
index 73431b16..6b9f3439 100644
--- a/projects/sfia-studio-next/web/src/domains/pilotage/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/pilotage/service.ts
@@ -75,6 +75,8 @@ export const pilotageFault: { afterCloseBeforeOpen: null | (() => void) } = {
 type ClearIntent = Extract<IntentQualification, { clarity: "CLEAR" }> & {
   /** Durable PROPOSE_TRAJECTORY forecast (E1-REL-05). */
   forecastSteps?: ForecastStep[];
+  /** Nora's durable trajectory orientation. Not the intent summary. */
+  trajectoryOrientation?: string;
 };

 type DurablePilotageForecast = {
@@ -520,8 +522,14 @@ function fromClearIntent(
   if (command.operation === "TRANSITION_CYCLE" && (!command.cycleType || !command.toCycleType)) {
     return { ok: false, reasonCode: "INVALID", reason: "Transition incomplète", sourceActionKey: "REJECT|INVALID|transition" };
   }
-  // E1 B.6 — USER_MESSAGE PROPOSE: orientation lives in durable qualification (summary/statement), not body.
-  if (command.operation === "PROPOSE_TRAJECTORY" && !command.orientation.trim()) {
+  // PROPOSE orientation is Nora's trajectoryOrientation. The intent summary is not copied.
+  if (
+    sourceKind === "USER_MESSAGE" &&
+    command.operation === "PROPOSE_TRAJECTORY" &&
+    !command.orientation.trim()
+  ) {
+    command.orientation = (qualified.trajectoryOrientation ?? "").trim().slice(0, 2000);
+  } else if (command.operation === "PROPOSE_TRAJECTORY" && !command.orientation.trim()) {
     command.orientation = (command.statement || command.objective || "").trim();
   }
   if (command.operation === "PROPOSE_TRAJECTORY" && !command.orientation.trim()) {
@@ -753,6 +761,7 @@ async function classifyCommand(tx: DbTx, input: ClientEnvelope): Promise<Classif
       cycleType: tryCanonicalCycleType(matched.cycleType),
       toCycleType: tryCanonicalCycleType(matched.toCycleType),
       forecastSteps: normalizeDurableForecastSteps(matched.forecastSteps),
+      trajectoryOrientation: matched.trajectoryOrientation,
     };
     // Server-stable human-act identity: never accept client actInstanceId for USER_MESSAGE.
     // Same message + same intent ⇒ same act even if clientCommandKey / actInstanceId change.
diff --git a/projects/sfia-studio-next/web/tests/integration/canonical-intent-dev03c.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/canonical-intent-dev03c.pg.test.ts
index b15db6cd..f1eebd4d 100644
--- a/projects/sfia-studio-next/web/tests/integration/canonical-intent-dev03c.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/canonical-intent-dev03c.pg.test.ts
@@ -9,6 +9,7 @@ import { db } from "@/db/client";
 import {
   humanDecisions,
   knowledgeDecisionExplanationRevisions,
+  messages,
   pilots,
   preparations,
   projectCycles,
@@ -382,4 +383,167 @@ describe("canonical intent without humanAct (PG)", () => {
     expect(opened.statement).toBe("Ouverture du cycle de conception fonctionnelle.");
     expect(opened.statement).not.toBe(cycle.objective);
   });
+
+  it("keeps a retention when Nora produces no editorial presentation", async () => {
+    const seeded = await seedProject();
+    const proposed = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
+      clientCommandKey: newId("ck"),
+      expectedRevision: 0,
+      sourceKind: "COGNITIVE_PROPOSAL",
+      sourceRef: newId("cog"),
+      actInstanceId: newId("act"),
+      operation: "PROPOSE_TRAJECTORY",
+      orientation: "Livraison progressive du MVP, de la conception à la mise en service.",
+      forecastJson: [
+        { order: 1, cycleType: "CONCEPTION_FONCTIONNELLE", rationale: "Règles", certainty: "QUALIFIED" },
+      ],
+    });
+    const designated = proposed.effects.find((effect) => effect.effectKind === "PROPOSE")?.targetRef;
+    if (!designated) throw new Error("trajectoire absente");
+    const validated = validateNoraTurnQualification({
+      schemaVersion: SCHEMA,
+      status: "QUALIFIED",
+      goal: "Retenir",
+      replyDraft: "Je retiens la trajectoire.",
+      intents: [
+        {
+          id: "retain_without_editorial",
+          capabilityId: "d5.pilotage_command",
+          mode: "REQUEST_EFFECT",
+          summary: "Retenir la trajectoire désignée.",
+          parameters: { pilotageOperation: "RETAIN_TRAJECTORY", objectRef: designated },
+          constraints: [],
+          dependsOn: [],
+          sourceEvidence: [],
+        },
+      ],
+    });
+    if (!validated.ok) throw new Error(validated.reason);
+    const turn = await postUserMessageAndNora(
+      seeded.pilotId,
+      seeded.preparationId,
+      "Je retiens cette trajectoire en huit étapes, parce qu'elle sécurise les règles métier.",
+      {
+        clientTurnKey: newId("ctk"),
+        generateReply: async (input: NoraGenerateInput): Promise<NoraGenerateResult> => {
+          const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
+          return {
+            content: validated.value.replyDraft,
+            status: "COMPLETE",
+            generationId: newId("gen"),
+            mode: "deterministic-fixture",
+            policy,
+            modelRequested: policy.modelRequested,
+            modelApplied: null,
+            effortRequested: policy.effortRequested,
+            effortApplied: null,
+            attempts: [],
+            toolCallsObserved: 0,
+            d4CharsReturned: 0,
+            observedToolSources: [],
+            qualification: validated.value,
+          };
+        },
+      },
+    );
+    expect(turn.status).toBe("COMPLETE");
+    const assistant = turn.assistantMessageId
+      ? (
+          await db.select().from(messages).where(eq(messages.id, turn.assistantMessageId))
+        )[0]
+      : undefined;
+    expect(assistant?.content ?? "").toMatch(/n'a pas pu être établie/);
+    const decision = (
+      await db.select().from(humanDecisions).where(eq(humanDecisions.projectId, seeded.projectId))
+    ).find((row) => row.kind === "RETAIN_TRAJECTORY");
+    expect(decision).toBeTruthy();
+    const explanations = await db
+      .select()
+      .from(knowledgeDecisionExplanationRevisions)
+      .where(eq(knowledgeDecisionExplanationRevisions.decisionId, decision!.id));
+    expect(explanations).toHaveLength(0);
+    const retained = (
+      await db
+        .select()
+        .from(trajectoryRevisions)
+        .where(and(eq(trajectoryRevisions.projectId, seeded.projectId), eq(trajectoryRevisions.status, "RETAINED")))
+    )[0];
+    expect(retained?.orientation).toBe(
+      "Livraison progressive du MVP, de la conception à la mise en service.",
+    );
+  });
+
+  it("stores Nora's trajectory orientation and not the request summary", async () => {
+    const seeded = await seedProject();
+    const summary = "Actualiser la proposition de trajectoire de Procura.";
+    const orientation = "Livraison progressive du MVP, de la conception fonctionnelle à la mise en service.";
+    const validated = validateNoraTurnQualification({
+      schemaVersion: SCHEMA,
+      status: "QUALIFIED",
+      goal: "Actualiser",
+      replyDraft: "Je mets la trajectoire à jour.",
+      intents: [
+        {
+          id: "propose_orientation",
+          capabilityId: "d5.pilotage_command",
+          mode: "REQUEST_EFFECT",
+          summary,
+          parameters: {
+            pilotageOperation: "PROPOSE_TRAJECTORY",
+            trajectoryOrientation: orientation,
+            forecastSteps: [
+              { order: 1, cycleType: "CONCEPTION_FONCTIONNELLE", rationale: "Règles", certainty: "QUALIFIED" },
+              { order: 2, cycleType: "UX_UI", rationale: "Parcours", certainty: "ENVISIONED" },
+            ],
+          },
+          constraints: [],
+          dependsOn: [],
+          sourceEvidence: [],
+        },
+      ],
+    });
+    if (!validated.ok) throw new Error(validated.reason);
+    const turn = await postUserMessageAndNora(
+      seeded.pilotId,
+      seeded.preparationId,
+      "Actualise la trajectoire pour qu'elle aille jusqu'au MVP.",
+      {
+        clientTurnKey: newId("ctk"),
+        generateReply: async (input: NoraGenerateInput): Promise<NoraGenerateResult> => {
+          const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
+          return {
+            content: validated.value.replyDraft,
+            status: "COMPLETE",
+            generationId: newId("gen"),
+            mode: "deterministic-fixture",
+            policy,
+            modelRequested: policy.modelRequested,
+            modelApplied: null,
+            effortRequested: policy.effortRequested,
+            effortApplied: null,
+            attempts: [],
+            toolCallsObserved: 0,
+            d4CharsReturned: 0,
+            observedToolSources: [],
+            qualification: validated.value,
+          };
+        },
+      },
+    );
+    expect(turn.status).toBe("COMPLETE");
+    const decisions = await db
+      .select()
+      .from(humanDecisions)
+      .where(eq(humanDecisions.projectId, seeded.projectId));
+    expect(decisions).toHaveLength(0);
+    const proposed = (
+      await db
+        .select()
+        .from(trajectoryRevisions)
+        .where(and(eq(trajectoryRevisions.projectId, seeded.projectId), eq(trajectoryRevisions.status, "PROPOSED")))
+    )[0];
+    expect(proposed?.orientation).toBe(orientation);
+    expect(proposed?.orientation).not.toBe(summary);
+    expect(JSON.stringify(proposed?.forecastJson)).toContain("UX_UI");
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts b/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts
index ee5a897d..f2682afe 100644
--- a/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts
@@ -9,7 +9,9 @@ import {
   composeDecisionDisplaySummary,
   composeDecisionDisplayTitle,
   composeDecisionEditorialDocument,
+  EDITORIAL_NOT_ESTABLISHED,
   editorialPersistenceNote,
+  editorialSituationNote,
   decisionExplanationBody,
   decisionKindDisplayLabel,
   decisionListMetaLabel,
@@ -29,6 +31,114 @@ describe("Journal decision editorial (D6 display-only)", () => {
     expect(editorialPersistenceNote("CONFLICT")).toMatch(/n'a pas été conservée/);
   });

+  it("distinguishes a missing presentation from a failed write", () => {
+    expect(
+      editorialSituationNote({ hasUsablePresentation: false, outcome: "ABSENT" }),
+    ).toBe(EDITORIAL_NOT_ESTABLISHED);
+    expect(
+      editorialSituationNote({ hasUsablePresentation: false, outcome: "UNUSABLE" }),
+    ).toBe(EDITORIAL_NOT_ESTABLISHED);
+    expect(
+      editorialSituationNote({ hasUsablePresentation: true, outcome: "PARTIAL" }),
+    ).toBeNull();
+    expect(
+      editorialSituationNote({
+        hasUsablePresentation: true,
+        outcome: "USABLE",
+        writeStatus: "FAILED",
+      }),
+    ).toMatch(/n'a pas été conservée/);
+  });
+
+  it("records an absent presentation on a typed decision without rejecting it", () => {
+    const validated = validateNoraTurnQualification({
+      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
+      status: "QUALIFIED",
+      goal: "Retenir",
+      replyDraft: "Je retiens.",
+      intents: [
+        {
+          id: "retain",
+          capabilityId: "d5.pilotage_command",
+          mode: "REQUEST_EFFECT",
+          summary: "Retenir la trajectoire.",
+          parameters: { pilotageOperation: "RETAIN_TRAJECTORY", objectRef: "trj_1" },
+          constraints: [],
+          dependsOn: [],
+          sourceEvidence: [],
+        },
+      ],
+    });
+    expect(validated.ok).toBe(true);
+    if (!validated.ok) return;
+    expect(validated.value.editorialProduction).toEqual([
+      { intentId: "retain", outcome: "ABSENT", droppedFields: [] },
+    ]);
+    expect(validated.value.intents[0]?.parameters.decisionPresentation).toBeUndefined();
+  });
+
+  it("marks a wholly unusable presentation and keeps a partial one", () => {
+    const unusable = validateNoraTurnQualification({
+      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
+      status: "QUALIFIED",
+      goal: "Retenir",
+      replyDraft: "Je retiens.",
+      intents: [
+        {
+          id: "retain",
+          capabilityId: "d5.pilotage_command",
+          mode: "REQUEST_EFFECT",
+          summary: "Retenir la trajectoire.",
+          parameters: {
+            pilotageOperation: "RETAIN_TRAJECTORY",
+            objectRef: "trj_1",
+            decisionPresentation: { title: "", expressedMotivation: "   " },
+          },
+          constraints: [],
+          dependsOn: [],
+          sourceEvidence: [],
+        },
+      ],
+    });
+    expect(unusable.ok).toBe(true);
+    if (!unusable.ok) return;
+    expect(unusable.value.editorialProduction?.[0]?.outcome).toBe("UNUSABLE");
+    expect(unusable.value.intents[0]?.parameters.decisionPresentation).toBeUndefined();
+
+    const partial = validateNoraTurnQualification({
+      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
+      status: "QUALIFIED",
+      goal: "Décider",
+      replyDraft: "C'est décidé.",
+      intents: [
+        {
+          id: "record",
+          capabilityId: "d6.human_decision",
+          mode: "REQUEST_EFFECT",
+          summary: "Enregistrer.",
+          parameters: {
+            pilotageOperation: "RECORD_DECISION",
+            statement: "Le suppléant peut valider.",
+            decisionPresentation: {
+              title: "x".repeat(90),
+              expressedMotivation: "Éviter le blocage pendant les absences.",
+            },
+          },
+          constraints: [],
+          dependsOn: [],
+          sourceEvidence: [],
+        },
+      ],
+    });
+    expect(partial.ok).toBe(true);
+    if (!partial.ok) return;
+    expect(partial.value.editorialProduction?.[0]?.outcome).toBe("PARTIAL");
+    expect(partial.value.editorialProduction?.[0]?.droppedFields).toEqual(["title"]);
+    expect(partial.value.intents[0]?.parameters.decisionPresentation?.expressedMotivation).toMatch(
+      /absences/,
+    );
+  });
+
   it("keeps a motivation when the presentation has no title", () => {
     const validated = validateNoraTurnQualification({
       schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
```
