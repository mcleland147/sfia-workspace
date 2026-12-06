# Review pack — contrat éditorial partiel et objectif de cycle

Date : 2026-12-06 02:50 CET.
Cycle 8, profil Standard, typologie EVOL.
Complément du lot J01–J05 dans ML5. Pas un nouveau macro-lot.

Verdict de ce pack : READY FOR CHATGPT TECHNICAL REVIEW.

## Local Git Truth Check

Worktree produit : /Users/morris/Projects/sfia-wt-next-structured-output-20261205.
Branche : fix/next-structured-output-isolation.
HEAD initial et distant avant push : 3c802f0a34075400fb81fa3571c653c99480fb08.
Parent : ec1367c34ab92acac2c73a1e5423c4be8ebc2bbe.
origin/main et merge-base : c767ec60d52e0dedc6943fc278eb8dc25150f9cb.
Arbres initiaux : dépôt d9695813ccbd2148483d7cb067ef1d2886e36e6c, Next b1a5925c5b4125020d265ef59366756dd66473f8, web 4c08f3654587d7008886dd11f974395e20e49a6f, web/src c2653720dd75b6332422a51156eb1787177f35e5.
Arbre de travail propre au départ. Aucun reset, rebase, amend ou force push.

HEAD publié : 3e5c3bf15228d53e6270545c51b1abe7e2aa3a57.
Parent publié : 3c802f0a34075400fb81fa3571c653c99480fb08.
Push fast-forward : 3c802f0a..3e5c3bf1 sur fix/next-structured-output-isolation uniquement.
Arbres publiés : dépôt 2bd243997c14afbe9e0c4dd19949bafa210b3936, Next 5cb2363bb02f254376550c195638e65306a55ef1, web f64353c299074096e9bcbcebf979392545b84627, web/src ef68a66ea0d48fcb7a6fa0850538dac3f712eb6d.
Commits au-dessus de la base : 15.
Diff stat : 21 fichiers, +229 / −96.

## Sources lues pour ce complément

Constats relus sur 3c802f0a avant modification : cycle-objective-display.ts, DecisionPresentationSchema et detachUnusableDecisionPresentations, appendDecisionExplanationRevision, la branche OPEN_CYCLE de pilotage/service.ts, le bloc éditorial de conversation/service.ts.
Consommateurs : TrajectoryBoard, ProjectOverview, nora-context, journal-editorial, nora-adapter, tests cycle-objective, e1, canonical-intent, journal-decision-editorial, ensemble07.
Documents as-built mis à jour : contrat Journal, conducteur, qualification sémantique, cartographie de neutralité, roadmap, registre ML5, delivery-history.
Le handoff ab68d598 a été pris comme parent de publication. Ses 35 tests annoncés ne sont pas repris : les cinq groupes cités alors totalisaient 32. Ce pack ne retient que le décompte de cette exécution.

## Quatre constats initiaux, confirmés dans Git

R01. DecisionPresentationSchema exigeait title.min(1) et summary.min(1). detachUnusableDecisionPresentations retirait toute la présentation si le schéma échouait.
R02. conversation/service.ts appelait appendDecisionExplanationRevision sans lire AVAILABLE, SKIPPED, FAILED ou CONFLICT, et le catch absorbait l'exception.
R03. cycle-objective-display.ts contenait OPERATIONAL_OBJECTIVE, isOperationalCycleObjective, displayableCycleObjective et persistableCycleObjective, dont le motif ^\s*ouvrir\b.
R04. OPEN_CYCLE utilisait command.statement || command.objective || `Ouverture ${command.cycleType}`. Le classement durable copiait aussi qualified.objective dans le statement hors RECORD/REVISE, et un objectif vide devenait `Cycle ${cycleType}`.

## Corrections

R01. Les quatre champs sont optionnels, avec leur plafond. sanitizeDecisionPresentation retire un champ absent, vide, trop long ou de mauvais type, et conserve les autres. L'objet disparaît seulement s'il ne reste aucune contribution. Le titre historique n'est plus écrit dans le document comme s'il venait de Nora. parseDecisionEditorial accepte un titre vide pour qu'une motivation seule reste lisible. Les deux schémas fournisseur partagent DecisionPresentationSchema via les paramètres d'intention.
R02. Le service lit written.status. editorialPersistenceNote renvoie null pour AVAILABLE, y compris un rejeu idempotent, et une phrase unique pour SKIPPED, FAILED et CONFLICT. Une exception pose la même phrase sur editorialNote. La restitution l'ajoute sans retirer la décision. L'absence de présentation ne pose pas cette phrase.
R03. Le fichier cycle-objective-display.ts ne contient plus de liste ni d'expression régulière. persistableCycleObjective conserve le texte jusqu'à 2000 caractères. Le vide devient le jeton exact CYCLE_OBJECTIVE_ABSENT. displayableCycleObjective ne reconnaît que ce jeton, ou une chaîne vide. Le contexte Nora affiche le libellé d'attente lorsque displayable renvoie null.
R04. Pour OPEN_CYCLE et TRANSITION_CYCLE, le statement ne retombe plus sur l'objectif. Sans statement, l'ouverture dit `Ouverture du cycle de ${libellé catalogue}.` Le libellé vient de CYCLE_LABELS, pas du message humain. L'objectif vide n'est plus remplacé par `Cycle ${type}`.

## Contrat éditorial

Avant : title et summary obligatoires ; un échec de schéma isolait toute la présentation ; un titre manquant était remplacé par « Arbitrage sans titre éditorial » dans le JSON stocké.
Après : chaque contribution valide est indépendante. Une présentation nulle, vide ou entièrement hors limites est isolée. La décision humaine reste. Le libellé historique ne sert qu'à l'affichage lorsqu'aucun titre de Nora n'est stocké.

## Résultats propriétaires

AVAILABLE : pas de note d'échec. Le test PG « attaches a sourced explanation » vérifie un second appel au même operationId : status AVAILABLE et idempotentReplay vrai, sans seconde explication.
SKIPPED, FAILED, CONFLICT : editorialPersistenceNote retourne « La décision est enregistrée. Son explication n'a pas été conservée. » Test unitaire.
Exception : le catch du service pose cette même phrase. La restitution d'un effet APPLIED avec editorialNote la montre sans annuler l'ouverture.
Réserve : SKIPPED, FAILED, CONFLICT et l'exception ne sont pas chacun provoqués par un tour postUserMessageAndNora. Le chemin conversationnel prouve AVAILABLE par l'explication réellement écrite.

## Suppressions lexicales

Symboles absents du commit 3e5c3bf1 sous web/src : OPERATIONAL_OBJECTIVE, isOperationalCycleObjective. Le motif ouvrir n'est plus une condition de persistance. Le test conserve « Ouvrir l'accès au référentiel fonctionnel aux équipes des sites pilotes. » tel quel. Les documents historiques qui décrivent l'ancien filtre ne sont pas réécrits.

## Séparation des trois données

intent.summary reste le résumé d'intention. parameters.statement est l'énoncé officiel. parameters.cycleObjective est la finalité. Le test canonique avec les trois valeurs distinctes enregistre l'énoncé « Ouverture du cycle de conception fonctionnelle. » et l'objectif « Définir les parcours, les règles et les critères de réussite du premier incrément. » Sans cycleObjective, l'objectif stocké est CYCLE_OBJECTIVE_ABSENT. Le message USER du test éditorial contient maintenant la motivation injectée. Cela rend la fixture fidèle. Ce n'est pas une preuve de compréhension LIVE.

## Fichiers

Créés : aucun.
Supprimés : aucun.
Modifiés : les 21 fichiers du diff ci-dessous.

## Preuves

TypeScript avant modification : 40 erreurs, 0 dans src. Après : 40 erreurs, 0 dans src. Aucune erreur nouvelle.
git diff --check : propre avant commit.
Tests de cette exécution, 6 fichiers, 47 réussis, 0 échoués, 0 ignorés :
- canonical-intent-dev03c.pg.test.ts : 3
- journal-editorial-quality.pg.test.ts : 5
- e1-ensemble-b5-b6.test.ts : 16
- journal-decision-editorial.test.ts : 9
- ensemble07-pilotage-effect-restitution.test.ts : 12
- cycle-objective-display.test.ts : 2
Total 47. Ce n'est pas le décompte 35 du handoff précédent.

## Fake / Real

Qualifications injectées. Mêmes schémas, normalisation, bindings et projection que le chemin productif. La production spontanée de Nora n'est pas prouvée. Pas de tour LIVE. Pas d'effet GitHub REAL. Pas de BEHAVIOR PROVEN, READY FOR REAL, ni réception DEV.

## Identité DEV

URL http://127.0.0.1:3100. SHA 3e5c3bf15228d53e6270545c51b1abe7e2aa3a57. Build qIMuCIfY9okig_iqclHTh. PID 65269. CWD : worktree candidat, projects/sfia-studio-next/web. PostgreSQL 127.0.0.1:5433, base sfia_next_dev. Colonne human_expression_anchor présente. Documents DEV imposés au démarrage : /Users/morris/.config/sfia-studio-next/dev/documents. Login 200. Version 0.0.0-dev. Rollback conservé : /tmp/sfia-dev-rollback-3c802f0a-next, build 3bZ_mBDpAPHy6a_-mjn6P. Les rollbacks antérieurs ne sont pas écrasés.

## GitHub DEV

Provider real. Mutations documentary. Un dépôt d'écriture. Configuration non modifiée. Aucun appel GitHub produit.

## Equipéo et RECETTE

Explications des décisions dec_8b2e9c10, dec_5027fcc0 et dec_a13fb5a3 : 0. Aucune mutation.
RECETTE : PID 19349, build 0okhoVe3MrL9ZDTdYWAYr, login 200, base sfia_next_recette_ml4, colonne human_expression_anchor absente.

## Réserves

La production éditoriale naturelle de Nora reste à qualifier par Morris après cette revue. DEV-04 n'est pas exécuté. Les cycles déjà stockés ne sont pas migrés. Un objectif historique mal formé reste affiché tel qu'il a été enregistré. Les statuts SKIPPED, FAILED et CONFLICT sont traités dans le code et le test unitaire, sans tour conversationnel dédié pour chacun.

## Diff Git 3c802f0a..3e5c3bf1

Les espaces de fin de ligne de ce diff embarqué sont retirés pour le contrôle du handoff. Le diff Git du commit fait foi.

```
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index b288c843..c48185b7 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -16,6 +16,8 @@ Nora est seule responsable de comprendre et qualifier le langage naturel, y comp

 # Note factuelle — 05/12/2026 — production éditoriale du même tour

+`decisionPresentation` est une lecture de Nora, pas un champ d'autorité. Studio l'écrit dans une révision d'explication après la décision. Chaque contribution valide est conservée seule. L'absence de production n'est pas confondue avec une motivation non établie. Un échec d'écriture ne défait pas la décision et n'est pas annoncé comme un enrichissement réussi. Aucun second appel fournisseur n'est ajouté.
+
 `decisionPresentation` est une lecture de Nora, pas un champ d'autorité. Studio l'écrit dans une révision d'explication après la décision. L'absence de motivation reste dite, elle n'est pas inventée. Aucun second appel fournisseur n'est ajouté.

 # Note factuelle — 05/12/2026 — la rétention suit le référent vérifié
diff --git a/projects/sfia-studio-next/architecture-technique/nora/cartographie-et-contrat-neutralite-linguistique-studio.md b/projects/sfia-studio-next/architecture-technique/nora/cartographie-et-contrat-neutralite-linguistique-studio.md
index 0412bd92..04721d04 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/cartographie-et-contrat-neutralite-linguistique-studio.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/cartographie-et-contrat-neutralite-linguistique-studio.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Cartographie et contrat technique : neutralité linguistique de Studio

+**Suivi as-built — 06/12/2026.** La reconnaissance lexicale de la finalité du cycle (`OPERATIONAL_OBJECTIVE`, `isOperationalCycleObjective`, le motif `ouvrir`) est supprimée de la persistance et de l'affichage. Studio contrôle la présence, la taille et le jeton exact d'absence. Il n'interprète pas la formulation.
+
 **Version 0.1 — contrat de construction appliqué après `89e6f207`**. 05/12/2026, Europe/Paris.
 Décision de principe [validée par Morris](../../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md). Ce document est la référence de conception du macro-lot « Exclusivité cognitive de Nora et neutralité linguistique de Studio ». Le mandat Cursor SFIA v2.6 instanciera les sources, chemins autorisés, environnement, tests et gates ; ce document n'est pas un template d'exécution concurrent.

diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
index e24d01f4..2124448b 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Contrat technique : qualification sémantique et mobilisation gouvernée

+> **Suivi as-built — 06/12/2026, contrat partiel.** `title`, `summary`, `expressedMotivation` et `contextualAnalysis` sont indépendants. Le schéma exposé au fournisseur les accepte séparément. Studio ne lit pas le vocabulaire de `cycleObjective`. L'absence est le jeton exact `CYCLE_OBJECTIVE_ABSENT`. L'énoncé d'une ouverture sans `statement` décrit l'acte et le type de cycle. Il ne reprend pas l'objectif ni le résumé.
+
 > **Suivi as-built — 06/12/2026, Journal.** `decisionPresentation` contextualise la décision sans l'autoriser. `cycleObjective` porte le travail du cycle, pas la phrase d'ouverture. `RECORD_DECISION` ne répète pas un choix déjà porté par `RETAIN_TRAJECTORY` ou `OPEN_CYCLE`.

 > **Suivi as-built — 06/12/2026, option B.** Pour un acte ordinaire, la qualification canonique est `REQUEST_EFFECT` avec l'opération et ses paramètres. `humanAct` est retiré du contrat courant. La cible de rétention est `objectRef`. Un statut de condition absent n'est pas une absence qualifiée. Ce suivi ne modifie pas SEM-01–08.
diff --git a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md
index 8379f35c..d2ac3a4b 100644
--- a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md
+++ b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md
@@ -2,6 +2,8 @@

 **VALIDATED IN CONTENT BY MORRIS.** Construction livrée après `89e6f207`. Voir [décision](../../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md) et [cartographie et contrat](../nora/cartographie-et-contrat-neutralite-linguistique-studio.md).

+**Suivi as-built — 06/12/2026, contrat partiel.** Chaque champ de `decisionPresentation` se conserve seul. Un champ invalide est retiré sans effacer les autres. Le document stocké ne reçoit un titre que si Nora l'a produit. L'affichage utilise alors le libellé historique, qui n'est pas présenté comme un titre de Nora. Une écriture AVAILABLE conserve l'explication. SKIPPED, FAILED, CONFLICT ou une exception laissent la décision et disent que l'explication n'a pas été conservée. L'absence de présentation n'est pas une panne.
+
 **Suivi as-built — 06/12/2026, Journal.** Nora fournit `decisionPresentation` : titre métier, résumé, motivation exprimée par le Pilote lorsqu'elle existe, et lecture propre lorsqu'elle est établie. L'absence de cette présentation n'empêche pas l'enregistrement. Le titre n'est pas découpé dans l'énoncé ni pris sur un code technique. L'objectif d'un cycle est `cycleObjective`, distinct de la phrase d'ouverture. `RETAIN_TRAJECTORY` et `OPEN_CYCLE` sont déjà les décisions ; elles ne sont pas répétées par un `RECORD_DECISION` du même choix.

 **Suivi as-built — 06/12/2026, option B.** L'ancre technique relie le message, l'intention et l'objet vérifié par Studio. Elle ne contient pas de fragment ni de seconde qualification de posture.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 7c9a83a4..42b656d5 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## Complément DEV — 06/12/2026 — contrat éditorial et objectif de cycle
+
+Parent `3c802f0a`. Revue `ab68d598`. Quatre écarts fermés dans le même lot ML5. Une présentation partielle conserve chaque contribution valide. Le titre de repli n'est pas enregistré comme un titre de Nora. Le résultat d'écriture de l'explication est distingué : enregistrée, absente, non conservée, échec, conflit. L'échec n'annule pas la décision. La reconnaissance lexicale de l'objectif de cycle est supprimée. L'absence est le jeton `CYCLE_OBJECTIVE_ABSENT`. L'énoncé d'ouverture ne reprend ni l'objectif ni le résumé. Aucune migration. Données Equipéo non reprises. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note.
+
 ## Complément DEV — 06/12/2026 — qualité éditoriale du Journal

 Parent `ec1367c3`. Le tour Equipéo `tcmd_b63b5a7c-caa6-4424-bbb8-18da16b0b0f1` a retenu la trajectoire et ouvert le cycle, puis a aussi enregistré un `RECORD_DECISION` redondant. Aucune des trois décisions n'avait de `decisionPresentation`. Aucune explication n'a été écrite. L'objectif du cycle a repris le résumé d'ouverture. La restitution de rétention annonçait encore une ouverture à venir. Ce correctif demande à Nora le titre, le résumé et la motivation, sans en faire une condition d'enregistrement. L'objectif du cycle vient de `cycleObjective`, pas du résumé d'ouverture. Une opération métier déjà décisive ne doit pas être répétée par `RECORD_DECISION`. Les données Equipéo ne sont pas reprises. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index e973ec67..3f1f9d2c 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Living Roadmap

+## ÉTAT COURANT — 06/12/2026 — écarts résiduels du contrat éditorial
+
+La revue de `3c802f0a` a confirmé les corrections J01–J05 et laissé quatre écarts. Ils sont fermés : présentation partielle conservée, résultat d'écriture de l'explication restitué, reconnaissance lexicale de l'objectif supprimée, énoncé d'ouverture distinct de la finalité. La qualification naturelle Equipéo n'est pas reprise. DEV-04 reste reporté. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.
+
 ## ÉTAT COURANT — 06/12/2026 — qualité éditoriale après DEV-03C

 Le pilotage de DEV-03C est acquis sur `ec1367c3`. Le Journal montrait trois décisions sans titre métier ni motivation, dont un arbitrage qui répétait la rétention, et le cycle affichait la phrase d'ouverture comme objectif. Le correctif aligne la présentation éditoriale, la restitution du tour et l'objectif du cycle, sans revenir sur le contrat d'intention et sans reprendre les décisions déjà en base. DEV-04 reste à faire par Morris après revue. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index 63ef6c2b..cb52e537 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement

+## Checkpoint 06/12/2026 — contrat éditorial partiel et objectif de cycle
+
+IMPLEMENTED. Une motivation, une analyse ou un titre valides se conservent séparément. Une présentation vide ou nulle est isolée sans rejeter la décision. AVAILABLE, y compris un rejeu idempotent, n'annonce pas un second texte. SKIPPED, FAILED, CONFLICT et une exception technique restituent que l'explication n'a pas été conservée. L'objectif « Ouvrir l'accès au référentiel fonctionnel aux équipes des sites pilotes. » est persisté tel quel. Sans objectif, le cycle porte `CYCLE_OBJECTIVE_ABSENT`. Sans énoncé, l'ouverture dit l'acte exécuté, pas la finalité. COVERAGE VERIFIED sur ces contrats injectés. Production spontanée de Nora non prouvée. DEV-04 NOT RUN.
+
 ## Checkpoint 06/12/2026 — qualité éditoriale du Journal

 IMPLEMENTED sur le chemin conversationnel injecté. Une présentation absente n'empêche pas la décision. Une présentation fournie est conservée à côté de l'acte, avec la motivation humaine distincte de l'énoncé. L'objectif du cycle n'est plus le résumé d'ouverture. La restitution de rétention ne contredit pas une ouverture réussie dans le même tour. COVERAGE VERIFIED sur ces contrats. La production spontanée de Nora n'est pas prouvée. Les décisions Equipéo déjà écrites ne sont pas reprises. DEV-04 NOT RUN.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 985f184e..04005d47 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1411,7 +1411,7 @@ async function runLiveWithToolsInner(
     "  • N'annonce jamais qu'un document est « disponible dans la visionneuse » tant que Studio n'a pas confirmé documentSave/pendingCandidate.",
     "- REQUEST_EFFECT : engagement établi du Pilote. (a) effets protégés hors création documentaire naturelle (D2 projet, D5 ouverture/retenue, D6, Git/publication/merge) UNIQUEMENT lorsque le Pilote décide vraiment ; (b) d4.record_knowledge peut être REQUEST_EFFECT de façon autonome et sélective pour entretenir la mémoire du projet (voir MÉMOIRE DURABLE ci-dessous). EXPLAIN, EXPLORE et PREPARE ne font pas exécuter l'acte. Jamais REQUEST_EFFECT pour une question, une hypothèse, une recommandation, une préparation seule, une condition encore ouverte, ou un refus. Un refus n'est pas une décision inverse : le retrait s'exprime par l'opération de retrait, pas par un enregistrement négatif.",
     "- Acte ordinaire D5/D6 : REQUEST_EFFECT + pilotageOperation + les paramètres métier suffisent. N'ajoute pas d'objet humanAct, de posture, ni de second identifiant de cible. RETAIN_TRAJECTORY formalise déjà la décision de retenir la trajectoire : parameters.objectRef = l'identifiant désigné, jamais la plus récente ni la seule disponible si elle n'a pas été désignée. OPEN_CYCLE formalise déjà la décision d'ouverture : parameters.cycleType, dependsOn la rétention lorsque les deux sont demandés ensemble, et parameters.cycleObjective = le résultat métier des travaux du cycle, distinct de la phrase d'ouverture. CLOSE_CYCLE formalise la clôture. N'émets pas RECORD_DECISION seulement pour répéter un choix déjà porté par RETAIN_TRAJECTORY, OPEN_CYCLE ou CLOSE_CYCLE. RECORD_DECISION reste réservé à un arbitrage métier qui n'a pas déjà son opération. Une levée de restriction ne s'exécute pas depuis la conversation.",
-    "- Présentation éditoriale : pour chaque décision humaine que tu fais enregistrer, ajoute parameters.decisionPresentation = { title, summary, expressedMotivation?, contextualAnalysis? }. title est un titre métier court, pas le type technique ni un identifiant. summary dit la portée. expressedMotivation reformule la raison réellement dite par le Pilote, et seulement celle-là. contextualAnalysis est ta lecture, distincte de cette raison. Si aucune raison humaine n'est exprimée et qu'aucune analyse utile n'est établie, omets les deux. Cette présentation n'autorise pas l'acte : son absence n'empêche pas l'enregistrement.",
+    "- Présentation éditoriale : pour chaque décision humaine que tu fais enregistrer, ajoute parameters.decisionPresentation. Chaque champ est indépendant : title (titre métier court, pas un type technique ni un identifiant), summary (portée), expressedMotivation (raison réellement dite par le Pilote, et seulement celle-là), contextualAnalysis (ta lecture, distincte de cette raison). Produis ceux que tu peux établir. Un titre absent ne dispense pas d'une motivation établie, et l'inverse non plus. Si aucune raison humaine n'est exprimée et qu'aucune analyse utile n'est établie, omets ces deux champs. Cette présentation n'autorise pas l'acte : son absence n'empêche pas l'enregistrement.",
     "- MP-09 multi-intentions : si le Pilote combine plusieurs actes gouvernés (ex. consolider des acquis D4 PUIS proposer une évolution de trajectoire D5, ou ouvrir un cycle ET enchaîner), émets des intents REQUEST_EFFECT séparés avec capabilityId exact (d4.record_knowledge / d5.pilotage_command / d6.human_decision), chacun typé, et dependsOn lorsque la dépendance est réelle. Studio vérifie les préconditions propriétaires (y compris inter-capacités) — n'omets pas une dépendance réelle pour forcer l'effet, et ne transforme pas un GO explicite en PREPARE. Studio applique chaque binding admissible — pas un seul « gagnant ».",
     "- PROPOSE_TRAJECTORY : lorsque le Pilote réoriente l'ordre des travaux futurs, émets d5.pilotage_command REQUEST_EFFECT + pilotageOperation=PROPOSE_TRAJECTORY + summary = orientation + parameters.forecastSteps = étapes structurées (cycleType, order, rationale). Studio persiste via D5 — jamais depuis un body client libre. RETAIN_TRAJECTORY uniquement sur GO explicite de retenue.",
     "- RECORD_DECISION : lorsqu'un arbitrage métier est structurant, émets une intention distincte capabilityId=d6.human_decision, mode=REQUEST_EFFECT, parameters.pilotageOperation=RECORD_DECISION, parameters.statement = l'énoncé métier précis (objet, choix, portée, conditions utiles). Le Pilote n'a pas à nommer ces champs. Plusieurs arbitrages distincts dans le même message = plusieurs intentions, chacune avec son propre statement. N'y recopie pas le message entier. Une décision cohérente ne se découpe pas en micro-actes. Aucun cycle actif n'est requis pour une portée projet.",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-aggregate.ts b/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-aggregate.ts
index 916cf0ab..32edadf6 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-aggregate.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-aggregate.ts
@@ -25,6 +25,8 @@ export type TurnPilotageEffect = {
   statement?: string;
   /** Statement read back from the owner row. This is the text presented as recorded. */
   officialStatement?: string;
+  /** Set only when an editorial write failed. Absence of a presentation is not a failure. */
+  editorialNote?: string;
   effects?: Array<{ effectKind: string; targetRef: string }>;
 };

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-restitution.ts b/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-restitution.ts
index be2c60f6..4405beca 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-restitution.ts
@@ -15,6 +15,8 @@ export type PilotageEffectView = {
   statement?: string | null;
   /** Owner-recorded statement. Preferred over the semantic proposal. */
   officialStatement?: string | null;
+  /** Honest note when the editorial write did not land. Not used when no presentation was produced. */
+  editorialNote?: string | null;
   effects?: Array<{ effectKind?: string; targetRef?: string }> | null;
 } | null;

@@ -59,6 +61,18 @@ function stripPreEffectHedges(text: string): string {
  * Natural métier restitution (MP-11 / Morris 2026-11-27).
  * Confirm only after Studio owner outcome; avoid technical « Résultat Studio » blocks.
  */
+function withEditorialNote(
+  effect: NonNullable<PilotageEffectView>,
+  lines: { conversation: string[]; activity: string[] },
+): { conversation: string[]; activity: string[] } {
+  const note = effect.editorialNote?.trim();
+  if (!note) return lines;
+  return {
+    conversation: [...lines.conversation, note],
+    activity: [...lines.activity, note],
+  };
+}
+
 function effectSplit(
   effect: NonNullable<PilotageEffectView>,
   turn?: { openCycleAttempted?: boolean },
@@ -194,7 +208,7 @@ export function pilotageEffectActivityFacts(
     if (!effect) return;
     const stEarly = (effect.status ?? "").toUpperCase();
     if (!effect.attempted && stEarly !== "NOT_EXECUTED") return;
-    const split = effectSplit(effect);
+    const split = withEditorialNote(effect, effectSplit(effect));
     const st = (effect.status ?? "UNKNOWN").toUpperCase();
     const status: PilotageActivityFact["status"] =
       st === "APPLIED"
@@ -242,7 +256,7 @@ export function composePilotageEffectRestitution(input: {
       const lines = recordRun.map((effect) => `- ${displayedStatement(effect) || "arbitrage"}`);
       sections.push(`J'ai enregistré ${recordRun.length} arbitrages :\n${lines.join("\n")}`);
     } else if (recordRun.length === 1) {
-      const facts = effectSplit(recordRun[0]!, turn).conversation;
+      const facts = withEditorialNote(recordRun[0]!, effectSplit(recordRun[0]!, turn)).conversation;
       if (facts.length > 0) sections.push(facts.join("\n\n"));
     }
     recordRun = [];
@@ -253,12 +267,12 @@ export function composePilotageEffectRestitution(input: {
       continue;
     }
     flushRecords();
-    const facts = effectSplit(effect, turn).conversation;
+    const facts = withEditorialNote(effect, effectSplit(effect, turn)).conversation;
     if (facts.length > 0) sections.push(facts.join("\n\n"));
   }
   flushRecords();
   for (const effect of others) {
-    const facts = effectSplit(effect, turn).conversation;
+    const facts = withEditorialNote(effect, effectSplit(effect, turn)).conversation;
     if (facts.length > 0) {
       sections.push(facts.join("\n\n"));
     }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index 51c1a6fc..71eed30c 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -94,16 +94,26 @@ export const PilotageOperationSchema = z.enum(
  */
 export const LIVE_PROSE_HARD_MAX = 2000;

-/** Optional editorial reading. Invalid values are detached; they do not reject the turn. */
+/**
+ * Optional editorial reading. Each contribution stands alone.
+ * A missing title does not discard a motivation. The object is not an authority.
+ */
 export const DecisionPresentationSchema = z
   .object({
-    title: z.string().min(1).max(80),
-    summary: z.string().min(1).max(240),
+    title: z.string().max(80).optional(),
+    summary: z.string().max(240).optional(),
     expressedMotivation: z.string().max(2000).optional(),
     contextualAnalysis: z.string().max(2000).optional(),
   })
   .strict();

+const PRESENTATION_LIMITS = {
+  title: 80,
+  summary: 240,
+  expressedMotivation: 2000,
+  contextualAnalysis: 2000,
+} as const;
+
 export const QualifiedIntentItemSchema = z.object({
   id: z.string().min(1).max(64),
   capabilityId: StudioCapabilityIdSchema,
@@ -764,6 +774,21 @@ export function inspectLiveStructuredOutput(text: string): StructuredOutputInspe
   };
 }

+/** Keep each valid editorial contribution. Drop the object only when none remains. */
+function sanitizeDecisionPresentation(value: unknown): Record<string, string> | null {
+  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
+  const source = value as Record<string, unknown>;
+  const kept: Record<string, string> = {};
+  for (const key of Object.keys(PRESENTATION_LIMITS) as Array<keyof typeof PRESENTATION_LIMITS>) {
+    const raw = source[key];
+    if (typeof raw !== "string") continue;
+    const text = raw.trim();
+    if (!text || text.length > PRESENTATION_LIMITS[key]) continue;
+    kept[key] = text;
+  }
+  return Object.keys(kept).length > 0 ? kept : null;
+}
+
 /** A presentation that fails its own schema is dropped. It does not reject the turn. */
 function detachUnusableDecisionPresentations(value: unknown): boolean {
   if (!value || typeof value !== "object" || Array.isArray(value)) return false;
@@ -775,10 +800,15 @@ function detachUnusableDecisionPresentations(value: unknown): boolean {
     const parameters = (intent as { parameters?: unknown }).parameters;
     if (!parameters || typeof parameters !== "object") continue;
     if ("decisionPresentation" in parameters) {
-      const presentation = (parameters as { decisionPresentation?: unknown }).decisionPresentation;
-      if (presentation == null || !DecisionPresentationSchema.safeParse(presentation).success) {
+      const kept = sanitizeDecisionPresentation(
+        (parameters as { decisionPresentation?: unknown }).decisionPresentation,
+      );
+      if (!kept) {
         delete (parameters as { decisionPresentation?: unknown }).decisionPresentation;
         changed = true;
+      } else {
+        (parameters as { decisionPresentation?: unknown }).decisionPresentation = kept;
+        changed = true;
       }
     }
     if ("humanAct" in parameters) {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index cad8f73e..a28825e9 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -3355,18 +3355,18 @@ export async function postUserMessageAndNora(
                 "@/domains/knowledge/journal"
               );
               const {
-                HISTORICAL_DECISION_TITLE,
                 composeDecisionEditorialDocument,
+                editorialPersistenceNote,
                 qualifyDecisionEditorial,
               } = await import("@/domains/knowledge/journal-editorial");
               const qualified = qualifyDecisionEditorial({
-                title: presentation.title?.trim() || HISTORICAL_DECISION_TITLE,
+                title: presentation.title?.trim() || "",
                 summary: presentation.summary?.trim() || "",
                 expressedMotivation: presentation.expressedMotivation,
                 contextualAnalysis: presentation.contextualAnalysis,
               });
               const humanAttributed = qualified.humanAttributed && Boolean(reserved.userMessageId);
-              await appendDecisionExplanationRevision(
+              const written = await appendDecisionExplanationRevision(
                 pilotId,
                 ctx.project.id,
                 outcome.decisionId,
@@ -3391,8 +3391,13 @@ export async function postUserMessageAndNora(
                   operationId: `${reserved.commandId}:${pilotageBinding.intentId}:editorial`,
                 },
               );
+              const note = editorialPersistenceNote(written.status);
+              if (effectRecord && note) effectRecord.editorialNote = note;
             } catch {
-              // An editorial failure does not undo a decision already recorded.
+              if (effectRecord) {
+                effectRecord.editorialNote =
+                  "La décision est enregistrée. Son explication n'a pas été conservée.";
+              }
             }
           }
           ownerOutcomeByIntentId.set(
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts b/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
index 284e8709..3b4a76d6 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
@@ -276,12 +276,12 @@ export function parseDecisionEditorial(markdown: string | null | undefined): Dec
   try {
     const value = JSON.parse(line) as Partial<DecisionEditorial>;
     if (value.editorialVersion !== 1) return null;
-    if (typeof value.title !== "string" || !value.title.trim()) return null;
-    if (typeof value.summary !== "string") return null;
+    if (value.title != null && typeof value.title !== "string") return null;
+    if (value.summary != null && typeof value.summary !== "string") return null;
     return {
       editorialVersion: 1,
-      title: value.title.trim(),
-      summary: value.summary.trim(),
+      title: typeof value.title === "string" ? value.title.trim() : "",
+      summary: typeof value.summary === "string" ? value.summary.trim() : "",
       expressedMotivation:
         value.humanAttributed === true &&
         typeof value.expressedMotivation === "string" &&
@@ -338,3 +338,11 @@ export function decisionListMetaLabel(input: {
   }
   return `${decisionKindDisplayLabel(input.kind)} · ${decisionScopeDisplayLabel(input.scope)}`;
 }
+
+/** Owner write statuses that must not be announced as a stored explanation. AVAILABLE includes an idempotent replay. */
+export function editorialPersistenceNote(
+  status: "AVAILABLE" | "SKIPPED" | "FAILED" | "CONFLICT",
+): string | null {
+  if (status === "AVAILABLE") return null;
+  return "La décision est enregistrée. Son explication n'a pas été conservée.";
+}
diff --git a/projects/sfia-studio-next/web/src/domains/pilotage/cycle-objective-display.ts b/projects/sfia-studio-next/web/src/domains/pilotage/cycle-objective-display.ts
index 6d05d2f6..2e21417a 100644
--- a/projects/sfia-studio-next/web/src/domains/pilotage/cycle-objective-display.ts
+++ b/projects/sfia-studio-next/web/src/domains/pilotage/cycle-objective-display.ts
@@ -1,49 +1,27 @@
 /**
- * Display boundary for cycle.objective — distinguish métier finalité from
- * operational OPEN instructions that were incorrectly persisted as objective.
- * Does not mutate storage; does not invent a métier finalité.
+ * Cycle objective display.
+ * Nora qualifies the business finality. Studio only distinguishes a present
+ * value from the exact absence marker. It does not read the wording.
  */

-const OPERATIONAL_OBJECTIVE = new RegExp(
-  [
-    "^\\s*OPEN_CYCLE\\b",
-    "^\\s*Cycle\\s+[A-Z_]+\\s*$",
-    "^\\s*ouvrir\\b",
-    "ouvrir\\s+le\\s+(premier\\s+)?cycle",
-    "ouverture\\s+(effective\\s+)?(du\\s+)?cycle",
-    "reprendre\\s+le\\s+cycle\\s+déjà\\s+actif",
-    "sans\\s+doublon",
-    "reste\\s+à\\s+confirmer\\s+par\\s+Studio",
-  ].join("|"),
-  "i",
-);
+/** Stored when no cycle objective was qualified. Exact token, not a sentence match. */
+export const CYCLE_OBJECTIVE_ABSENT = "CYCLE_OBJECTIVE_ABSENT";

-export function isOperationalCycleObjective(raw: string | null | undefined): boolean {
-  const t = (raw ?? "").trim();
-  if (!t) return true;
-  if (/^finalité métier à préciser\b/i.test(t)) return true;
-  return OPERATIONAL_OBJECTIVE.test(t);
-}
+export const CYCLE_OBJECTIVE_PENDING_LABEL =
+  "Finalité métier non encore formulée pour ce cycle.";

-/** Objective safe to show as métier finalité; null ⇒ honest empty state. */
-export function displayableCycleObjective(raw: string | null | undefined): string | null {
-  const t = (raw ?? "").trim();
-  if (!t || isOperationalCycleObjective(t)) return null;
-  return t;
-}
+const OBJECTIVE_MAX = 2000;

-/**
- * Value to persist on OPEN/TRANSITION when the incoming objective is operational
- * or empty. Keeps a short non-instructional placeholder — never an OPEN script.
- */
-export function persistableCycleObjective(
-  raw: string | null | undefined,
-  cycleType: string,
-): string {
-  const shown = displayableCycleObjective(raw);
-  if (shown) return shown.slice(0, 2000);
-  return `Finalité métier à préciser — ${cycleType}`.slice(0, 2000);
+/** Persist Nora's objective as given. An empty value stays the absence marker. */
+export function persistableCycleObjective(raw: string | null | undefined): string {
+  const text = (raw ?? "").trim();
+  if (!text) return CYCLE_OBJECTIVE_ABSENT;
+  return text.slice(0, OBJECTIVE_MAX);
 }

-export const CYCLE_OBJECTIVE_PENDING_LABEL =
-  "Finalité métier non encore formulée pour ce cycle.";
+/** Present objective, or null when the value is empty or the exact absence marker. */
+export function displayableCycleObjective(raw: string | null | undefined): string | null {
+  const text = (raw ?? "").trim();
+  if (!text || text === CYCLE_OBJECTIVE_ABSENT) return null;
+  return text;
+}
diff --git a/projects/sfia-studio-next/web/src/domains/pilotage/nora-context.ts b/projects/sfia-studio-next/web/src/domains/pilotage/nora-context.ts
index ea8d60fe..6caf8697 100644
--- a/projects/sfia-studio-next/web/src/domains/pilotage/nora-context.ts
+++ b/projects/sfia-studio-next/web/src/domains/pilotage/nora-context.ts
@@ -12,6 +12,10 @@ import {
   type CkiDelivery,
 } from "@/domains/pilotage/cki-resolve";
 import { formatRecognizedCycleCatalogueSnippet } from "@/domains/pilotage/cycle-type-normalize";
+import {
+  CYCLE_OBJECTIVE_PENDING_LABEL,
+  displayableCycleObjective,
+} from "@/domains/pilotage/cycle-objective-display";
 import { getPilotageProjection } from "@/domains/pilotage/service";

 export type NoraPilotageContext = {
@@ -64,7 +68,7 @@ export async function buildNoraPilotageContext(
   } else {
     const c = projection.cycle;
     snippets.push(
-      `cycle=${c.id} type=${c.cycleType} status=${c.status} objective=${boundedText(c.objective, 800)}`,
+      `cycle=${c.id} type=${c.cycleType} status=${c.status} objective=${boundedText(displayableCycleObjective(c.objective) ?? CYCLE_OBJECTIVE_PENDING_LABEL, 800)}`,
       `cki specialty=${c.cki.ckiId} availability=${c.cki.availability} pin=${c.cki.pinnedVersion ?? "∅"} digest=${c.cki.contentDigest?.slice(0, 12) ?? "∅"}`,
     );
   }
diff --git a/projects/sfia-studio-next/web/src/domains/pilotage/service.ts b/projects/sfia-studio-next/web/src/domains/pilotage/service.ts
index a1be7862..73431b16 100644
--- a/projects/sfia-studio-next/web/src/domains/pilotage/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/pilotage/service.ts
@@ -26,6 +26,7 @@ import { loadCkiEditorialForPin } from "@/domains/pilotage/cki-editorial";
 import { persistableCycleObjective } from "@/domains/pilotage/cycle-objective-display";
 import { tryCanonicalCycleType } from "@/domains/pilotage/cycle-type-normalize";
 import {
+  CYCLE_LABELS,
   parseForecastJson,
   type ForecastStep,
 } from "@/domains/pilotage/forecast-builder";
@@ -465,7 +466,7 @@ function fromClearIntent(
       fromDurable
         ? (qualified.objective ?? "")
         : (body.objective ?? qualified.objective ?? "")
-    ).trim() || (cycleType ? `Cycle ${cycleType}` : ""),
+    ).trim(),
     cycleType,
     cycleId: fromDurable ? null : (body.cycleId ?? null),
     toCycleType,
@@ -483,9 +484,11 @@ function fromClearIntent(
       ? (qualified.restrictionTargetRefHint ?? "").trim()
       : ((body.targetRef ?? "*").trim() || "*"),
     statement: (
-      qualified.operation === "RECORD_DECISION" || qualified.operation === "REVISE_DECISION"
+      qualified.operation === "OPEN_CYCLE" || qualified.operation === "TRANSITION_CYCLE"
         ? (qualified.statement ?? (!fromDurable ? body.statement : undefined) ?? "")
-        : (qualified.statement ?? qualified.objective ?? (!fromDurable ? body.statement : undefined) ?? "")
+        : qualified.operation === "RECORD_DECISION" || qualified.operation === "REVISE_DECISION"
+          ? (qualified.statement ?? (!fromDurable ? body.statement : undefined) ?? "")
+          : (qualified.statement ?? qualified.objective ?? (!fromDurable ? body.statement : undefined) ?? "")
     )
       .trim()
       .slice(0, 500),
@@ -956,7 +959,7 @@ async function classifyCommand(tx: DbTx, input: ClientEnvelope): Promise<Classif
     operation,
     sourceKind: sourceKind as SourceKind,
     sourceRef,
-    objective: (body.objective ?? "").trim() || (cycleType ? `Cycle ${cycleType}` : (toCycleType ? `Cycle ${toCycleType}` : "")),
+    objective: (body.objective ?? "").trim(),
     cycleType,
     cycleId: body.cycleId ?? null,
     toCycleType,
@@ -968,7 +971,11 @@ async function classifyCommand(tx: DbTx, input: ClientEnvelope): Promise<Classif
     restrictionId: body.restrictionId ?? null,
     targetKind: (body.targetKind ?? "") as RestrictionTargetKind | "",
     targetRef: (body.targetRef ?? "*").trim() || "*",
-    statement: (body.statement ?? body.objective ?? body.orientation ?? "").trim().slice(0, 500),
+    statement: (
+      operation === "OPEN_CYCLE" || operation === "TRANSITION_CYCLE"
+        ? (body.statement ?? "")
+        : (body.statement ?? body.objective ?? body.orientation ?? "")
+    ).trim().slice(0, 500),
     expressionAnchor: null,
     balanceNote: (body.balanceNote ?? "").trim(),
     actInstanceId: (body.actInstanceId ?? "").trim(),
@@ -988,6 +995,11 @@ async function closeMethod(tx: DbTx, applicationId: string, reason: string) {
     .where(eq(methodApplications.id, applicationId));
 }

+function factualCycleOpeningStatement(cycleType: string): string {
+  const label = isCycleType(cycleType) ? CYCLE_LABELS[cycleType] : cycleType;
+  return `Ouverture du cycle de ${label}.`;
+}
+
 async function mutateCommand(tx: DbTx, input: ClientEnvelope, command: ClassifiedCommand): Promise<MutateResult> {
   const projectId = input.projectId;
   const pilotId = input.pilotId;
@@ -1115,14 +1127,14 @@ async function mutateCommand(tx: DbTx, input: ClientEnvelope, command: Classifie
       expressionAnchor: command.expressionAnchor,
       kind: "OPEN_CYCLE",
       objectRef: command.cycleType,
-      statement: command.statement || command.objective || `Ouverture ${command.cycleType}`,
+      statement: command.statement?.trim() || factualCycleOpeningStatement(command.cycleType),
     });
     const cycleId = newId("cyc");
     await tx.insert(projectCycles).values({
       id: cycleId,
       projectId,
       cycleType: command.cycleType,
-      objective: persistableCycleObjective(command.objective, command.cycleType),
+      objective: persistableCycleObjective(command.objective),
       status: "ACTIVE",
       revision: 1,
       openedAt: now,
@@ -1215,7 +1227,7 @@ async function mutateCommand(tx: DbTx, input: ClientEnvelope, command: Classifie
       id: openedId,
       projectId,
       cycleType: command.toCycleType,
-      objective: persistableCycleObjective(command.objective, command.toCycleType),
+      objective: persistableCycleObjective(command.objective),
       status: "ACTIVE",
       revision: 1,
       openedAt: now,
diff --git a/projects/sfia-studio-next/web/tests/integration/canonical-intent-dev03c.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/canonical-intent-dev03c.pg.test.ts
index 78794968..b15db6cd 100644
--- a/projects/sfia-studio-next/web/tests/integration/canonical-intent-dev03c.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/canonical-intent-dev03c.pg.test.ts
@@ -199,8 +199,7 @@ describe("canonical intent without humanAct (PG)", () => {
     expect(cycles).toHaveLength(1);
     expect(cycles[0]?.cycleType).toBe("CONCEPTION_FONCTIONNELLE");
     expect(cycles[0]?.status).toBe("ACTIVE");
-    expect(cycles[0]?.objective).toMatch(/Finalité métier à préciser/);
-    expect(cycles[0]?.objective).not.toMatch(/^Ouvrir/i);
+    expect(cycles[0]?.objective).toBe("CYCLE_OBJECTIVE_ABSENT");

     const replay = await postUserMessageAndNora(
       seeded.pilotId,
@@ -334,7 +333,7 @@ describe("canonical intent without humanAct (PG)", () => {
     const turn = await postUserMessageAndNora(
       seeded.pilotId,
       seeded.preparationId,
-      "Je retiens cette trajectoire et je commence la conception.",
+      "Je retiens cette trajectoire, car je veux une visibilité jusqu'à la mise en service et au bilan, tout en gardant les travaux adaptables. Je commence la conception.",
       {
         clientTurnKey: newId("ctk"),
         generateReply: async (input: NoraGenerateInput): Promise<NoraGenerateResult> => {
@@ -379,6 +378,8 @@ describe("canonical intent without humanAct (PG)", () => {
     expect(cycle.objective).toBe(
       "Définir les parcours, les règles et les critères de réussite du premier incrément.",
     );
-    expect(cycle.objective).not.toBe("Ouvrir maintenant le cycle de conception fonctionnelle.");
+    const opened = decisions.find((row) => row.kind === "OPEN_CYCLE")!;
+    expect(opened.statement).toBe("Ouverture du cycle de conception fonctionnelle.");
+    expect(opened.statement).not.toBe(cycle.objective);
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/cycle-objective-display.test.ts b/projects/sfia-studio-next/web/tests/unit/cycle-objective-display.test.ts
index 7bc2a053..a90e4e82 100644
--- a/projects/sfia-studio-next/web/tests/unit/cycle-objective-display.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/cycle-objective-display.test.ts
@@ -1,34 +1,24 @@
 import { describe, expect, it } from "vitest";
 import {
+  CYCLE_OBJECTIVE_ABSENT,
   CYCLE_OBJECTIVE_PENDING_LABEL,
   displayableCycleObjective,
-  isOperationalCycleObjective,
   persistableCycleObjective,
 } from "@/domains/pilotage/cycle-objective-display";

-describe("cycle objective display boundary", () => {
-  it("rejects OPEN instruction texts as métier finalité", () => {
-    expect(
-      isOperationalCycleObjective(
-        "Ouvrir le premier cycle CADRAGE, ou reprendre le cycle déjà actif sans doublon",
-      ),
-    ).toBe(true);
-    expect(displayableCycleObjective("OPEN_CYCLE CADRAGE")).toBeNull();
-    expect(displayableCycleObjective("Cycle CADRAGE")).toBeNull();
+describe("cycle objective without wording interpretation", () => {
+  it("keeps a qualified objective that starts with Ouvrir", () => {
+    const objective =
+      "Ouvrir l'accès au référentiel fonctionnel aux équipes des sites pilotes.";
+    expect(persistableCycleObjective(objective)).toBe(objective);
+    expect(displayableCycleObjective(objective)).toBe(objective);
   });

-  it("keeps real métier objectives", () => {
-    const m =
-      "Clarifier l'intention Equip'Campus et le périmètre de coordination entre sites.";
-    expect(displayableCycleObjective(m)).toBe(m);
-    expect(persistableCycleObjective(m, "CADRAGE")).toBe(m);
-  });
-
-  it("persists a non-instructional placeholder when operational", () => {
-    const p = persistableCycleObjective("OPEN_CYCLE CADRAGE", "CADRAGE");
-    expect(p).toMatch(/Finalité métier à préciser/);
-    expect(p).not.toMatch(/OPEN_CYCLE|sans doublon/i);
+  it("stores an exact absence marker and does not display it as a finality", () => {
+    expect(persistableCycleObjective("")).toBe(CYCLE_OBJECTIVE_ABSENT);
+    expect(persistableCycleObjective(null)).toBe(CYCLE_OBJECTIVE_ABSENT);
+    expect(displayableCycleObjective(CYCLE_OBJECTIVE_ABSENT)).toBeNull();
+    expect(displayableCycleObjective("   ")).toBeNull();
     expect(CYCLE_OBJECTIVE_PENDING_LABEL.length).toBeGreaterThan(10);
-    expect(displayableCycleObjective(p)).toBeNull();
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/e1-ensemble-b5-b6.test.ts b/projects/sfia-studio-next/web/tests/unit/e1-ensemble-b5-b6.test.ts
index e7580c3e..b1532d66 100644
--- a/projects/sfia-studio-next/web/tests/unit/e1-ensemble-b5-b6.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/e1-ensemble-b5-b6.test.ts
@@ -362,7 +362,7 @@ describe("E1 B.6 — living trajectory (semantic → D5 boundary)", () => {
   it("contextual cycle labels differ from raw enum tokens", () => {
     expect(CYCLE_TYPE_LABELS.UX_UI).toBe("conception UX");
     expect(CYCLE_TYPE_LABELS.CADRAGE).toBe("cadrage");
-    expect(displayableCycleObjective("OPEN_CYCLE CADRAGE")).toBeNull();
+    expect(displayableCycleObjective("OPEN_CYCLE CADRAGE")).toBe("OPEN_CYCLE CADRAGE");
     expect(displayableCycleObjective("Clarifier le besoin terrain")).toBe(
       "Clarifier le besoin terrain",
     );
diff --git a/projects/sfia-studio-next/web/tests/unit/ensemble07-pilotage-effect-restitution.test.ts b/projects/sfia-studio-next/web/tests/unit/ensemble07-pilotage-effect-restitution.test.ts
index 2d79f01e..b041e466 100644
--- a/projects/sfia-studio-next/web/tests/unit/ensemble07-pilotage-effect-restitution.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ensemble07-pilotage-effect-restitution.test.ts
@@ -119,6 +119,32 @@ describe("E07 post-effect métier restitution", () => {
     });
     expect(out).toMatch(/cycle demandé est maintenant ouvert/i);
   });
+
+  it("states an editorial write failure without undoing the recorded decision", () => {
+    const out = composePilotageEffectRestitution({
+      priorContent: "",
+      effect: {
+        attempted: true,
+        operation: "OPEN_CYCLE",
+        status: "APPLIED",
+        editorialNote: "La décision est enregistrée. Son explication n'a pas été conservée.",
+      },
+    });
+    expect(out).toMatch(/maintenant ouvert/i);
+    expect(out).toMatch(/Son explication n'a pas été conservée/);
+  });
+
+  it("does not announce an editorial failure when no note was produced", () => {
+    const out = composePilotageEffectRestitution({
+      priorContent: "",
+      effect: {
+        attempted: true,
+        operation: "RECORD_DECISION",
+        status: "APPLIED",
+      },
+    });
+    expect(out).not.toMatch(/explication n'a pas été conservée/i);
+  });
 });

 describe("E07 technical mission message projection", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts b/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts
index 50dc89e3..ee5a897d 100644
--- a/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts
@@ -9,6 +9,7 @@ import {
   composeDecisionDisplaySummary,
   composeDecisionDisplayTitle,
   composeDecisionEditorialDocument,
+  editorialPersistenceNote,
   decisionExplanationBody,
   decisionKindDisplayLabel,
   decisionListMetaLabel,
@@ -21,6 +22,48 @@ const CAMPUSNOVA_STATEMENT =
   "Pour le fonctionnement cible des trois centres pilotes, une réservation ne sera considérée comme confirmée que lorsque les ressources indispensables auront été vérifiées, que l’engagement sera enregistré dans le planning de référence et que son statut aura été communiqué clairement au demandeur. Un accord oral, un e-mail ou un accord de principe ne suffira pas, à lui seul, à constituer une réservation confirmée.";

 describe("Journal decision editorial (D6 display-only)", () => {
+  it("does not announce success when the owner did not store the explanation", () => {
+    expect(editorialPersistenceNote("AVAILABLE")).toBeNull();
+    expect(editorialPersistenceNote("SKIPPED")).toMatch(/n'a pas été conservée/);
+    expect(editorialPersistenceNote("FAILED")).toMatch(/n'a pas été conservée/);
+    expect(editorialPersistenceNote("CONFLICT")).toMatch(/n'a pas été conservée/);
+  });
+
+  it("keeps a motivation when the presentation has no title", () => {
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
+          parameters: {
+            pilotageOperation: "RETAIN_TRAJECTORY",
+            objectRef: "trj_1",
+            decisionPresentation: {
+              expressedMotivation: "Le Pilote veut une visibilité jusqu'au bilan.",
+              title: "x".repeat(90),
+            },
+          },
+          constraints: [],
+          dependsOn: [],
+          sourceEvidence: [],
+        },
+      ],
+    });
+    expect(validated.ok).toBe(true);
+    if (!validated.ok) return;
+    const presentation = validated.value.intents[0]?.parameters.decisionPresentation;
+    expect(presentation?.title).toBeUndefined();
+    expect(presentation?.expressedMotivation).toBe(
+      "Le Pilote veut une visibilité jusqu'au bilan.",
+    );
+  });
+
   it("does not cut the official statement into a title", () => {
     expect(composeDecisionDisplayTitle({ statement: CAMPUSNOVA_STATEMENT })).toBe(
       HISTORICAL_DECISION_TITLE,
@@ -119,7 +162,7 @@ describe("Journal decision editorial (D6 display-only)", () => {
           parameters: {
             pilotageOperation: "RECORD_DECISION",
             statement: "Les transferts intersites sont inclus dès le premier MVP.",
-            decisionPresentation: { title: "", summary: "Résumé inutilisable." },
+            decisionPresentation: { title: "", summary: "   " },
           },
           constraints: [],
           dependsOn: [],
```
