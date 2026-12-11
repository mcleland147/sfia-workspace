# Review Pack FULL — Conservation du contenu et livraison RECETTE

Cycle 8 — Delivery, avec mise à disposition RECETTE. Profil Standard. Typologie INC.
Branche : `fix/next-governed-realization`
HEAD de départ : `25bd4dbe62162878f85ed9933bee515822b3d5db`
Candidat servi : `be787251a246a42300cf0feed7ebb2416587cba5`
HEAD documentaire final : `27948104a287b5270caf8481454b170675664287`
Arbre web servi et arbre web du HEAD documentaire : `464f5aa87a51a8ad0472d898aeedbdcda175e7d2`
Base `origin/main` : `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`
Message du candidat : `fix(next): preserve contract content on preparation resume`

Verdict :
CONTRACT CONTINUITY — RECETTE DELIVERED WITH RESERVES

Ce verdict n'est pas un LIVE PASS et ne réceptionne pas N05 ni N06.

## 1. Git Truth

Dépôt `mcleland147/sfia-workspace`. Départ `25bd4dbe`, 12 commits d'avance, 0 de retard, 41 fichiers contre main. Après : origin aligné sur `27948104`. Le candidat servi est le parent `be787251`. Le commit documentaire ne change pas l'arbre `web/`.
DEV 3100, processus 64071, non interrompu. RECETTE 3200, processus 23565.

## 2. Correctif

Une reprise simple conserve la production déjà établie, dans son ensemble. L'instruction, les critères, le résultat attendu, la mission, le périmètre et le mandat Git du brouillon ne sont pas remplacés par le texte de la demande d'enregistrement.

`preparationContinuity=revise` utilise la production complète du tour. L'ancien brouillon n'est pas figé.
`preparationContinuity=new`, une autre intervention, un autre dépôt, une autre clé, un autre contrat, ou un rattachement résolu différent, n'héritent pas du contenu.

Les productions antérieures sont cohérentes seulement si `interventionId`, `originContractId`, `originAttemptId`, `contractId` et `contractKey` désignent au plus une intervention encore ouverte. Une contradiction n'est pas réutilisée.

Les arguments admis du tour et leur empreinte ne sont pas réécrits. L'empreinte du contrat enregistré est celle du corps persisté.

## 3. Preuves

`contract-continuity-simplification.pg.test.ts` vert, avec les suites d'autorité, de continuité corrective et de continuité de contrat. 39 tests au total sur ces quatre fichiers.

La reprise par `POST /messages` conserve l'instruction « Évaluer plusieurs approbateurs potentiels », les critères « plusieurs approbateurs sont comparés », le résultat « Une comparaison locale », le périmètre, les exclusions, les conditions d'arrêt, les opérations Git et le SHA. L'instruction ne contient pas « Reprendre l'enregistrement ». L'empreinte recalculée du corps égale l'empreinte stockée. Version 1, intervention d'éligibilité, historiques intacts, pas de tentative ni de décision humaine.

Une révision explicite applique la nouvelle instruction et la base `procura/approval-eligibility-v2`, sans l'ancien SHA ni les opérations exclues.
Une clé de contrat d'une autre intervention n'est pas reprise.
Une autre préparation n'hérite pas du contenu.

`npx tsc --noEmit` : 115 erreurs, comme sur `25bd4dbe`. Aucune dans les fichiers du lot. Pas un PASS global.
Build de production du SHA servi : succès. BUILD_ID `MH73y3XuW4Lvw2IApDm_B`. SDK `@cursor/sdk` 1.4.2. Aucun fichier de schéma modifié depuis `02924336`.

L'échec documentaire `DENIED` n'a pas été rejoué sur un worktree `3f9ab72f`. Les fichiers du lecteur et du test sont identiques à cette base. La preuve comportementale isolée manque. Réserve hors lot, non bloquante.

Le harnais DEV 12.01 affiche la conversation. Le contrat persisté n'y est pas cliqué. S1 le fera en RECETTE.

## 4. Livraison RECETTE

Conditions du mandat satisfaites. Basculement effectué.

| | |
|---|---|
| SHA servi | `be787251a246a42300cf0feed7ebb2416587cba5` |
| Arbre web | `464f5aa87a51a8ad0472d898aeedbdcda175e7d2` |
| BUILD_ID | `MH73y3XuW4Lvw2IApDm_B` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-recette-content-20261211` |
| Processus | 23565 |
| URL | `http://127.0.0.1:3200` |
| Lane | RECETTE |
| GitHub | réel |
| Cursor | LIVE |
| Test login | désactivé |
| Version | `0.0.0-dev` |
| `/login` | 200 |
| `/api/portfolio` sans session | 401 |

Avant et après : tentatives 13 (CANCELLED 2, COMPLETED 6, PREPARED 5), contrats 9, interventions 2, décisions 28, handoffs 2. `tctr_1a22778c` version 3, empreinte `29ae888a8bc8`, DRAFT. `efx_4b0c0345` COMPLETED. `riv_f592bd8e` OPEN.

Retour arrière préparé, non exécuté : `~/.config/sfia-studio-next/sfia-recette-backups/content-20261211T181547Z`. Il restaure `02924336` et `0sXH5Cts_LeEQFCxuBhfo`.

Le premier `launchctl bootstrap` a renvoyé une erreur d'entrée/sortie pendant l'arrêt de l'ancien processus. Le second bootstrap a réussi. Le processus servi est celui du nouveau worktree.

## 5. Réserves

S1 LIVE non fait. CA01 et CA02 LIVE ouverts. Typecheck global non vert, hors lot. Échec documentaire non rejoué sur `3f9ab72f`. Nora peut encore qualifier une reprise ou une modification de façon inexacte. Le brouillon reste inspectable et n'autorise pas l'exécution.

## 6. Prochaine action

Revue ChatGPT, puis reprise S1 par Morris dans la conversation Procura. S2 après inspection et GO REAL.

## 7. Régularisation documentaire

Les handoffs précédents ont régularisé les diffs techniques de `3f9ab72f..fb359d3d`. Ils n'ont pas reproduit les modifications documentaires de ce cycle ni celles de `fb359d3d..25bd4dbe`. Elles suivent. Les diffs techniques déjà publiés ne sont pas recopiés.

### Documents 3f9ab72f..fb359d3d

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index 6a493e87..912db888 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -167,6 +167,8 @@ Réserves non levées : lectures complémentaires LIVE et profondeur réelle des

 > **Consolidation du 29 novembre 2026.** L'instruction reprend la mission structurée de réalisation. `new_mission` et `same_intervention` reçoivent une identité créée par Studio. `applicability=unchanged_applicable` confirme le contenu exact sans nouvelle version.

+> **As-built du 11 décembre 2026.** Le rattachement d'un `same_intervention` est décidé une fois par `decideSameInterventionAttachment`. La persistance exécute `attach` ou `create` et ne crée plus une intervention faute d'identifiant. Une préparation non enregistrée du même travail cognitif peut être reprise sans répéter l'identifiant ni les opérations Git déjà établies. Une liste vide inexpliquée ne les retire pas. Le résultat d'écriture reste le fait affiché.
+
 > **Cycle 2 — 29 novembre 2026.** Le même outil `submit_cursor_contract_production` porte désormais la mission, le résultat, les exclusions et l'opération de rattachement. Ces références sont vérifiées par Studio. Une discussion, une consultation ou une investigation n'appelle pas l'écriture. Une nouvelle mission ne réutilise pas le contrat déjà porté par la préparation. Un correctif est identifié par la tentative d'origine, pas par le contrat d'origine seul.

 > **Correctif du 29 novembre 2026.** Si le contrat déjà porté par la préparation a été réalisé, réservé ou laissé dans un effet incertain, le pont bloque sans créer de version. Aucune origine n'est déduite du texte. La qualification sémantique complète reste au cycle 2.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index e97c9776..f7393451 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -473,3 +473,17 @@ Sauvegarde : `~/.config/sfia-studio-next/sfia-recette-backups/continuity-2026121
 Le GO de livraison de ce mandat est consommé. S1 sera repris par Morris dans la conversation existante. CA01 et CA02 LIVE restent ouverts. S2 n'est pas autorisé.

 **Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; S1 REAL REPLAY PENDING ; CA01 AND CA02 LIVE QUALIFICATION PENDING ; NEW S2 NOT AUTHORIZED ; N07 DEFERRED ; N08 NOT RUN ; NO NEW REAL DISPATCH ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+
+## 19. Checkpoint — simplification de la continuité contractuelle — 11/12/2026
+
+Le troisième tour réel, `tcmd_b486503a-f16f-4540-9803-5dbd00c47c3a`, a encore refusé l'enregistrement après la livraison de `02924336`. Nora n'a pas répété l'identifiant. La préparation avait deux interventions ouvertes. Le diagnostic est le handoff `bc465c65`. L'étude d'option B est le handoff `1f71ad94`. Morris a validé l'option B et les arbitrages A14 à A18.
+
+Le fonctionnement implémenté tient en une décision. `decideSameInterventionAttachment` choisit l'intervention, ou refuse. La persistance exécute `attach` ou `create`. Elle ne crée plus une intervention seulement parce que l'identifiant est vide, sur le chemin de conversation. Une référence explicite invalide, étrangère ou close n'est pas remplacée par une autre. La mémoire de rattachement est la dernière intervention explicite admise pour `same_intervention` dans le même travail cognitif, lue sur les tours déjà enregistrés. Elle ne traverse pas un autre travail, ni une nouvelle mission. Une origine de contrat peut établir le lieu, sans devenir une filiation corrective. Une tentative seule ne choisit pas le lieu.
+
+Le contenu Git d'une préparation non encore enregistrée est repris quand le champ est absent. Une liste `publicationOps` vide, sans exclusion ni `applicability=changed`, ne retire pas les opérations déjà établies de cette préparation. Le contrat historique n'est pas recopié. Le fait reste visible dans `mandateNote`. Ce n'est pas une permission.
+
+Le bouton « Examiner le contrat préparé » n'est gardé que si l'écriture a réussi. La référence de contrat pointe vers la ligne persistée. Les autres choix de poursuite restent. Les faits applicatifs existants portent le résultat, y compris la note de mandat.
+
+Le service de conversation, avec un fournisseur scripté, a rejoué la forme du troisième incident : refus explicite, puis reprise sans identifiant, liste vide. Le résultat est un brouillon version 1, clé distincte, dans l'intervention nommée, opérations de publication conservées, empreinte historique intacte, sans tentative, sans décision humaine, sans intervention nouvelle. Les suites d'autorité, de continuité corrective et de continuité de contrat PostgreSQL passent. CA01 et CA02 LIVE ne sont pas prononcés. RECETTE reste `02924336`. S1 sera repris par Morris après un GO de livraison distinct.
+
+**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; A14–A18 VALIDATED AND IMPLEMENTED IN DEV ; S1 REAL REPLAY PENDING AFTER DELIVERY ; CA01 AND CA02 LIVE QUALIFICATION PENDING ; NEW S2 NOT AUTHORIZED ; N07 DEFERRED ; N08 NOT RUN ; NO RECETTE SWITCHOVER ; NO NEW REAL DISPATCH ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index b464fd88..325f693d 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 11/12/2026 — simplification de la continuité contractuelle, candidat DEV
+
+Le commit `refactor(next): simplify governed contract continuity` porte l'option B validée par Morris, arbitrages A14 à A18. Une décision de rattachement, une écriture qui l'exécute, reprise du mandat déjà établi pour la même préparation non enregistrée, projection alignée sur le résultat. Version `0.0.0-dev`. Aucun changement de schéma. RECETTE reste `0292433622c2609fbbbdab8408e0cb5f4de4285d`, BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`, port 3200. Aucun basculement. Aucun dispatch. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA complet est celui de ce commit, reporté dans le handoff.
+
 ## ÉTAT COURANT — 11/12/2026 — RECETTE sert le correctif de continuité 02924336

 Le runtime RECETTE sert `0292433622c2609fbbbdab8408e0cb5f4de4285d`, arbre web `0f5b0664be4f66179ab8ed24d609c23b37cef604`, BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`, port 3200, worktree `/Users/morris/Projects/sfia-wt-next-recette-continuity-20261211`. Version `0.0.0-dev`. Les comptes Procura sont inchangés. Smoke `/login` 200. Le candidat précédent `2aada527`, BUILD_ID `aIIdLpVuseL4pscFzyZ0Y`, reste le retour arrière, non exécuté. Cette note ne change pas l'arbre web servi. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index f55b2a91..ca621e8e 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement

+## Checkpoint — 11/12/2026 — simplification de la continuité, DEV, pas de bascule
+
+Option B implémentée. La preuve de sortie est le passage du service de conversation scripté : reprise sans identifiant, version 1 distincte, mandat de publication conservé, projection sans bouton d'examen sur un refus. CA01 et CA02 LIVE ne sont pas un PASS. RECETTE reste `02924336`. Les définitions du §8 ne changent pas.
+
 ## Checkpoint — 11/12/2026 — correctif de continuité livré en RECETTE

 Le candidat `02924336`, BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`, est servi sur le port 3200. Les références contradictoires d'un même projet n'écrivent pas. Le cas cohérent enregistre un V1. CA01 et CA02 LIVE restent à qualifier par la reprise manuelle de S1. S2 n'est pas autorisé. Les définitions du §8 ne changent pas.
```

### Documents fb359d3d..25bd4dbe

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index 912db888..328f124b 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -167,7 +167,7 @@ Réserves non levées : lectures complémentaires LIVE et profondeur réelle des

 > **Consolidation du 29 novembre 2026.** L'instruction reprend la mission structurée de réalisation. `new_mission` et `same_intervention` reçoivent une identité créée par Studio. `applicability=unchanged_applicable` confirme le contenu exact sans nouvelle version.

-> **As-built du 11 décembre 2026.** Le rattachement d'un `same_intervention` est décidé une fois par `decideSameInterventionAttachment`. La persistance exécute `attach` ou `create` et ne crée plus une intervention faute d'identifiant. Une préparation non enregistrée du même travail cognitif peut être reprise sans répéter l'identifiant ni les opérations Git déjà établies. Une liste vide inexpliquée ne les retire pas. Le résultat d'écriture reste le fait affiché.
+> **As-built du 11 décembre 2026.** Le rattachement d'un `same_intervention` est décidé une fois par `decideSameInterventionAttachment`. La persistance exécute `attach` ou `create` et ne crée plus une intervention faute d'identifiant. Seule une production cohérente, non contredite, peut être reprise. `preparationContinuity=new`, une autre intervention, un autre dépôt ou une autre clé sont une autre préparation. Une liste vide inexpliquée ne retire pas les opérations de la préparation reprise. Le résultat d'écriture reste le fait affiché.

 > **Cycle 2 — 29 novembre 2026.** Le même outil `submit_cursor_contract_production` porte désormais la mission, le résultat, les exclusions et l'opération de rattachement. Ces références sont vérifiées par Studio. Une discussion, une consultation ou une investigation n'appelle pas l'écriture. Une nouvelle mission ne réutilise pas le contrat déjà porté par la préparation. Un correctif est identifié par la tentative d'origine, pas par le contrat d'origine seul.

diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index f7393451..d9f57d0b 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -487,3 +487,19 @@ Le bouton « Examiner le contrat préparé » n'est gardé que si l'écriture a
 Le service de conversation, avec un fournisseur scripté, a rejoué la forme du troisième incident : refus explicite, puis reprise sans identifiant, liste vide. Le résultat est un brouillon version 1, clé distincte, dans l'intervention nommée, opérations de publication conservées, empreinte historique intacte, sans tentative, sans décision humaine, sans intervention nouvelle. Les suites d'autorité, de continuité corrective et de continuité de contrat PostgreSQL passent. CA01 et CA02 LIVE ne sont pas prononcés. RECETTE reste `02924336`. S1 sera repris par Morris après un GO de livraison distinct.

 **Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; A14–A18 VALIDATED AND IMPLEMENTED IN DEV ; S1 REAL REPLAY PENDING AFTER DELIVERY ; CA01 AND CA02 LIVE QUALIFICATION PENDING ; NEW S2 NOT AUTHORIZED ; N07 DEFERRED ; N08 NOT RUN ; NO RECETTE SWITCHOVER ; NO NEW REAL DISPATCH ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+
+## 20. Checkpoint — finalisation ciblée T1 et T2 — 11/12/2026
+
+La revue du candidat `fb359d3d` a jugé l'architecture favorable et demandé deux corrections avant RECETTE.
+
+T1. Une production dont les références se contredisent n'est plus un rattachement réutilisable. Une omission au tour suivant ne la résout pas, et une référence plus ancienne n'est pas choisie à sa place. Une production cohérente dont l'écriture n'a pas abouti reste utilisable. C'est le cas des deux premiers incidents Procura : l'intervention et l'origine désignaient le même lieu, Studio n'avait pas transmis l'identifiant.
+
+T2. Le contenu n'est repris que si c'est la même préparation non enregistrée. Le même travail cognitif, ni la même intervention, ne suffisent pas. `preparationContinuity=new`, une autre intervention, un autre dépôt ou une autre clé ouvrent une autre préparation. Une nouvelle base ne conserve pas l'ancien SHA. `applicability=changed` ne retire plus à lui seul les opérations Git. Le retrait explicite reste `excludedPublicationOps`.
+
+Le résolveur unique et la séparation attach/create sont inchangés. Aucune table, aucun second moteur. Le bouton d'examen déjà filtré n'a pas été étendu à un dictionnaire de libellés. La référence de contrat reste l'action structurée.
+
+La preuve traverse encore `POST /messages`, le fournisseur scripté, le service, PostgreSQL et la projection. Une contradiction puis une omission n'écrivent rien. Une référence cohérente ensuite écrit. Une préparation cohérente non enregistrée, reprise avec une liste vide, produit un V1 dans la bonne intervention, avec le mandat et le périmètre établis. Une autre préparation du même travail ne reçoit pas ce contenu. Le rejeu du même tour ne crée pas un second contrat.
+
+Le lecteur documentaire et son test sont identiques à `3f9ab72f`. L'échec `DENIED` au lieu de `AVAILABLE` est préexistant, hors lot. CA01 et CA02 LIVE ne sont pas prononcés. RECETTE reste `02924336`.
+
+**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; T1 AND T2 CORRECTED IN DEV ; S1 REAL REPLAY PENDING AFTER DELIVERY ; CA01 AND CA02 LIVE QUALIFICATION PENDING ; NEW S2 NOT AUTHORIZED ; N07 DEFERRED ; N08 NOT RUN ; NO RECETTE SWITCHOVER ; NO NEW REAL DISPATCH ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 325f693d..9de0801b 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 11/12/2026 — finalisation T1 et T2 de la continuité contractuelle
+
+Le commit `fix(next): preserve coherent contract preparation continuity` corrige deux écarts du candidat `fb359d3d`. Une contradiction non résolue n'est plus réutilisée comme rattachement. Le contenu d'une préparation n'est repris que s'il s'agit de la même préparation. Version `0.0.0-dev`. Aucun changement de schéma. RECETTE reste `0292433622c2609fbbbdab8408e0cb5f4de4285d`, BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`, port 3200. Aucun basculement. Aucun dispatch. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
 ## ÉTAT COURANT — 11/12/2026 — simplification de la continuité contractuelle, candidat DEV

 Le commit `refactor(next): simplify governed contract continuity` porte l'option B validée par Morris, arbitrages A14 à A18. Une décision de rattachement, une écriture qui l'exécute, reprise du mandat déjà établi pour la même préparation non enregistrée, projection alignée sur le résultat. Version `0.0.0-dev`. Aucun changement de schéma. RECETTE reste `0292433622c2609fbbbdab8408e0cb5f4de4285d`, BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`, port 3200. Aucun basculement. Aucun dispatch. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA complet est celui de ce commit, reporté dans le handoff.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index ca621e8e..839e3864 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement

+## Checkpoint — 11/12/2026 — T1 et T2, continuité cohérente, DEV
+
+Une production contradictoire ne devient pas le contexte de reprise. Le contenu n'est repris que pour la même préparation. La preuve de service couvre le refus, la résolution ensuite, la reprise Procura et la séparation de deux préparations. CA01 et CA02 LIVE restent ouverts. L'échec documentaire `DENIED` est inchangé depuis `3f9ab72f`. RECETTE reste `02924336`.
+
 ## Checkpoint — 11/12/2026 — simplification de la continuité, DEV, pas de bascule

 Option B implémentée. La preuve de sortie est le passage du service de conversation scripté : reprise sans identifiant, version 1 distincte, mandat de publication conservé, projection sans bouton d'examen sur un refus. CA01 et CA02 LIVE ne sont pas un PASS. RECETTE reste `02924336`. Les définitions du §8 ne changent pas.
```

## 8. Diff complet de ce cycle

`25bd4dbe..27948104`, code, tests et documents.

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index 328f124b..db0fbe1a 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -167,7 +167,7 @@ Réserves non levées : lectures complémentaires LIVE et profondeur réelle des

 > **Consolidation du 29 novembre 2026.** L'instruction reprend la mission structurée de réalisation. `new_mission` et `same_intervention` reçoivent une identité créée par Studio. `applicability=unchanged_applicable` confirme le contenu exact sans nouvelle version.

-> **As-built du 11 décembre 2026.** Le rattachement d'un `same_intervention` est décidé une fois par `decideSameInterventionAttachment`. La persistance exécute `attach` ou `create` et ne crée plus une intervention faute d'identifiant. Seule une production cohérente, non contredite, peut être reprise. `preparationContinuity=new`, une autre intervention, un autre dépôt ou une autre clé sont une autre préparation. Une liste vide inexpliquée ne retire pas les opérations de la préparation reprise. Le résultat d'écriture reste le fait affiché.
+> **As-built du 11 décembre 2026.** Le rattachement d'un `same_intervention` est décidé une fois. Une reprise d'enregistrement conserve le brouillon déjà établi, instruction comprise. `preparationContinuity=revise` remplace ce brouillon par la production complète du tour. `preparationContinuity=new`, une autre intervention, un autre dépôt, une autre clé ou un rattachement résolu différent sont une autre préparation. Une clé ou un contrat qui désigne une autre intervention n'est pas un contexte réutilisable.

 > **Cycle 2 — 29 novembre 2026.** Le même outil `submit_cursor_contract_production` porte désormais la mission, le résultat, les exclusions et l'opération de rattachement. Ces références sont vérifiées par Studio. Une discussion, une consultation ou une investigation n'appelle pas l'écriture. Une nouvelle mission ne réutilise pas le contrat déjà porté par la préparation. Un correctif est identifié par la tentative d'origine, pas par le contrat d'origine seul.

diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index d9f57d0b..2f64ea4f 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -503,3 +503,27 @@ La preuve traverse encore `POST /messages`, le fournisseur scripté, le service,
 Le lecteur documentaire et son test sont identiques à `3f9ab72f`. L'échec `DENIED` au lieu de `AVAILABLE` est préexistant, hors lot. CA01 et CA02 LIVE ne sont pas prononcés. RECETTE reste `02924336`.

 **Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; T1 AND T2 CORRECTED IN DEV ; S1 REAL REPLAY PENDING AFTER DELIVERY ; CA01 AND CA02 LIVE QUALIFICATION PENDING ; NEW S2 NOT AUTHORIZED ; N07 DEFERRED ; N08 NOT RUN ; NO RECETTE SWITCHOVER ; NO NEW REAL DISPATCH ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+
+## 21. Checkpoint — conservation du contenu à la reprise — 11/12/2026
+
+La revue de `25bd4dbe` a montré qu'une reprise d'enregistrement remplaçait l'instruction, les critères et le résultat attendu par le texte de l'acte d'enregistrement.
+
+Une reprise simple conserve désormais la production déjà établie, dans son ensemble. L'instruction destinée à Cursor reste celle de la réalisation, pas celle de la demande d'enregistrement. `preparationContinuity=revise` applique la production complète du tour, sans figer l'ancien brouillon. `preparationContinuity=new` n'hérite rien. Un rattachement résolu différent de celui du brouillon empêche aussi le mélange, même si l'appel omet l'identifiant.
+
+La cohérence des productions antérieures couvre aussi `contractId` et `contractKey`, et refuse une intervention d'origine qui n'est plus ouverte. Le résolveur unique n'est pas dupliqué.
+
+La preuve de service vérifie l'instruction persistée, les critères, le résultat attendu, le mandat, l'empreinte du corps enregistré, une modification explicite, une autre préparation, et une clé qui pointe vers une autre intervention. CA01 et CA02 LIVE ne sont pas prononcés. La livraison RECETTE, si elle a lieu, est consignée dans le checkpoint suivant. S1 reste la reprise manuelle de Morris.
+
+**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; CONTENT PRESERVED ON RESUME ; S1 REAL REPLAY PENDING AFTER DELIVERY ; CA01 AND CA02 LIVE QUALIFICATION PENDING ; NEW S2 NOT AUTHORIZED ; N07 DEFERRED ; N08 NOT RUN ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+
+## 22. Checkpoint — livraison RECETTE — 11/12/2026
+
+Le candidat `be787251a246a42300cf0feed7ebb2416587cba5` est servi. Arbre web `464f5aa87a51a8ad0472d898aeedbdcda175e7d2`. BUILD_ID `MH73y3XuW4Lvw2IApDm_B`. Worktree `/Users/morris/Projects/sfia-wt-next-recette-content-20261211`. Processus 23565. Port 3200. `/login` 200. `/api/portfolio` sans session 401. Lane RECETTE, GitHub réel, Cursor LIVE, test login désactivé. SDK `@cursor/sdk` 1.4.2. Aucune migration.
+
+Avant et après : 13 tentatives (2 annulées, 6 terminées, 5 préparées), 9 contrats, 2 interventions, 28 décisions, 2 handoffs. Contrat `tctr_1a22778c` version 3, empreinte `29ae888a8bc8`, brouillon. Tentative `efx_4b0c0345` terminée. Intervention `riv_f592bd8e` ouverte.
+
+Retour arrière : sauvegarde `~/.config/sfia-studio-next/sfia-recette-backups/content-20261211T181547Z`. Elle restaure `02924336` et le BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`, worktree `sfia-wt-next-recette-continuity-20261211`. Non exécuté. DEV 3100, processus 64071, inchangé.
+
+CA01 et CA02 LIVE restent ouverts. S1 est la reprise manuelle de Morris dans la conversation Procura. S2 n'est pas autorisé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; RECETTE DELIVERED WITH RESERVES ; S1 REAL REPLAY PENDING ; CA01 AND CA02 LIVE QUALIFICATION PENDING ; NEW S2 NOT AUTHORIZED ; N07 DEFERRED ; N08 NOT RUN ; NO NEW REAL DISPATCH ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 9de0801b..3d740bed 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,11 @@
+## ÉTAT COURANT — 11/12/2026 — RECETTE sert la conservation du contenu contractuel
+
+Le runtime RECETTE sert `be787251a246a42300cf0feed7ebb2416587cba5`, arbre web `464f5aa87a51a8ad0472d898aeedbdcda175e7d2`, BUILD_ID `MH73y3XuW4Lvw2IApDm_B`, port 3200, worktree `/Users/morris/Projects/sfia-wt-next-recette-content-20261211`, processus 23565. Version `0.0.0-dev`. Schéma inchangé. Comptes Procura inchangés. Smoke `/login` 200, `/api/portfolio` 401. Retour arrière non exécuté : `02924336`, BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`. Cette note ne change pas l'arbre web servi. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+## ÉTAT COURANT — 11/12/2026 — conservation du contenu à la reprise d'enregistrement
+
+Le commit `fix(next): preserve contract content on preparation resume` conserve l'instruction, les critères et le résultat attendu lorsqu'on reprend l'enregistrement d'un brouillon. Une révision explicite remplace le contenu. Une autre préparation n'hérite rien. Version `0.0.0-dev`. Aucun changement de schéma. RECETTE, au moment de ce commit, sert encore `02924336`. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
 ## ÉTAT COURANT — 11/12/2026 — finalisation T1 et T2 de la continuité contractuelle

 Le commit `fix(next): preserve coherent contract preparation continuity` corrige deux écarts du candidat `fb359d3d`. Une contradiction non résolue n'est plus réutilisée comme rattachement. Le contenu d'une préparation n'est repris que s'il s'agit de la même préparation. Version `0.0.0-dev`. Aucun changement de schéma. RECETTE reste `0292433622c2609fbbbdab8408e0cb5f4de4285d`, BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`, port 3200. Aucun basculement. Aucun dispatch. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index 839e3864..4ec8a311 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -1,5 +1,13 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement

+## Checkpoint — 11/12/2026 — RECETTE MH73y3XuW4Lvw2IApDm_B
+
+Le candidat `be787251`, BUILD_ID `MH73y3XuW4Lvw2IApDm_B`, est servi sur le port 3200. La reprise d'enregistrement conserve l'instruction. CA01 et CA02 LIVE restent à qualifier par Morris en S1. S2 n'est pas autorisé. Les définitions du §8 ne changent pas.
+
+## Checkpoint — 11/12/2026 — conservation de l'instruction à la reprise
+
+La reprise d'enregistrement conserve l'instruction métier persistée, les critères et le résultat attendu. Une révision explicite et une nouvelle préparation restent distinctes. CA01 et CA02 LIVE ouverts. RECETTE non encore basculée par ce commit.
+
 ## Checkpoint — 11/12/2026 — T1 et T2, continuité cohérente, DEV

 Une production contradictoire ne devient pas le contexte de reprise. Le contenu n'est repris que pour la même préparation. La preuve de service couvre le refus, la résolution ensuite, la reprise Procura et la séparation de deux préparations. CA01 et CA02 LIVE restent ouverts. L'échec documentaire `DENIED` est inchangé depuis `3f9ab72f`. RECETTE reste `02924336`.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
index 1e88d172..e8736d7a 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
@@ -64,11 +64,12 @@ export const CursorContractProductionArgsSchema = z.object({
   baseSha: z.string().min(1).max(80).optional(),
   realizationOperation: RealizationOperationSchema.optional(),
   /**
-   * resume continues the unrecorded draft of this work.
+   * resume records the open draft without replacing its content.
+   * revise sends a complete replacement of that preparation.
    * new starts another contract, even in the same intervention.
    * Omitted stays compatible with historical productions.
    */
-  preparationContinuity: z.enum(["resume", "new"]).optional(),
+  preparationContinuity: z.enum(["resume", "revise", "new"]).optional(),
   /** References Studio must verify. They are not creation authority. */
   contractKey: z.string().min(3).max(120).optional(),
   contractId: z.string().min(3).max(120).optional(),
@@ -117,7 +118,7 @@ export function buildCursorContractProductionTool(journal: CursorContractProduct
   return tool({
     name: "submit_cursor_contract_production",
     description:
-      "Record the technical mission for Cursor. This call is the only preparation. Do not also emit intent d7.prepare_cursor_contract. The intervention title names the subject. The contract title names the realization. Keep both titles when the same work is only enriched. productionInstruction states what Cursor must do, with the chapters you choose. On a punctual revision, keep the applicable requirements, limits, tests and sources, and add the new demand. It is not a summary of preparing this contract. realizationSources lists references Cursor must consult; documents you only read do not belong there. An internal project document uses documentProposal and d4.create_document or d4.revise_document, not this tool. A file an external executor must create in a repository is a technical mission, distinct from that internal document and from a Git publication. Restate the whole applicable mission, including on an enrichment, not only the delta and not the act of editing this contract. Also record the verifiable result, proofs, needed capabilities, needed permissions, mission-specific stop and reversibility, and whether Git is required. publicationOps lists planned Git operations and must be omitted when they are not established; an empty list means none are planned and is not inferred from prose. excludedPublicationOps lists operations explicitly excluded. branchChoice=delegated lets the executor name the branch; branchChoice=imposed requires workBranch. baseSha is a known 40-hex commit, otherwise omit it. A named branch is not the branch later observed. A needed permission is not a granted permission. gitNeed says whether the mission needs Git. gitEffect=read consults or works from the repository. gitEffect=mutate changes the business repository. gitNeed=not_required means Git is not needed. Excluding a remote publication does not set gitNeed=not_required: state that exclusion in exclusions or willNotDo. An authorizable operation is not an effective authorization. When more than one contract exists, pass contractId or contractKey of the one to revise. Without that reference Studio does not choose a contract. Set realizationOperation to revise when the mission should be recorded or updated. If no contract exists yet, do not invent an identifier: Studio records version 1. An explicit key that does not exist is not turned into a new mission. Use new_mission for an independent mission and same_intervention for a distinct contract in the current intervention. preparationContinuity=new starts another contract even in the same intervention. preparationContinuity=resume continues the unrecorded draft. Omit it when you are not making that distinction. applicability=unchanged_applicable confirms the exact current contract remains applicable and does not create a version. This call captures arguments only and does not write the version. Do not tell the pilot that a version was recorded. Studio records a DRAFT after it still owns the turn. This call does not authorize or dispatch.",
+      "Record the technical mission for Cursor. This call is the only preparation. Do not also emit intent d7.prepare_cursor_contract. The intervention title names the subject. The contract title names the realization. Keep both titles when the same work is only enriched. productionInstruction states what Cursor must do, with the chapters you choose. On a punctual revision, keep the applicable requirements, limits, tests and sources, and add the new demand. It is not a summary of preparing this contract. realizationSources lists references Cursor must consult; documents you only read do not belong there. An internal project document uses documentProposal and d4.create_document or d4.revise_document, not this tool. A file an external executor must create in a repository is a technical mission, distinct from that internal document and from a Git publication. Restate the whole applicable mission, including on an enrichment, not only the delta and not the act of editing this contract. Also record the verifiable result, proofs, needed capabilities, needed permissions, mission-specific stop and reversibility, and whether Git is required. publicationOps lists planned Git operations and must be omitted when they are not established; an empty list means none are planned and is not inferred from prose. excludedPublicationOps lists operations explicitly excluded. branchChoice=delegated lets the executor name the branch; branchChoice=imposed requires workBranch. baseSha is a known 40-hex commit, otherwise omit it. A named branch is not the branch later observed. A needed permission is not a granted permission. gitNeed says whether the mission needs Git. gitEffect=read consults or works from the repository. gitEffect=mutate changes the business repository. gitNeed=not_required means Git is not needed. Excluding a remote publication does not set gitNeed=not_required: state that exclusion in exclusions or willNotDo. An authorizable operation is not an effective authorization. When more than one contract exists, pass contractId or contractKey of the one to revise. Without that reference Studio does not choose a contract. Set realizationOperation to revise when the mission should be recorded or updated. If no contract exists yet, do not invent an identifier: Studio records version 1. An explicit key that does not exist is not turned into a new mission. Use new_mission for an independent mission and same_intervention for a distinct contract in the current intervention. preparationContinuity=resume records the open draft and does not replace its mission. preparationContinuity=revise replaces that preparation with the complete content of this call. preparationContinuity=new starts another contract even in the same intervention. Omit it only when you are not making that distinction. applicability=unchanged_applicable confirms the exact current contract remains applicable and does not create a version. This call captures arguments only and does not write the version. Do not tell the pilot that a version was recorded. Studio records a DRAFT after it still owns the turn. This call does not authorize or dispatch.",
     parameters: CursorContractProductionArgsSchema,
     execute: async (args: CursorContractProductionArgs) => {
       journal.submissions.push({
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index ba5efc73..e83cf864 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -736,6 +736,8 @@ export async function bridgeNoraTurnToContractPreparation(
     const consolidated = consolidateResumedPreparation({
       current: canonical,
       prior: prior.production,
+      currentInterventionId: attachment.interventionId,
+      priorInterventionId: prior.interventionId,
     });
     mandateNote = consolidated.mandateNote;
     if (consolidated.resumed) {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/contract-preparation-decision.ts b/projects/sfia-studio-next/web/src/domains/execution/contract-preparation-decision.ts
index 7c7f5604..844d633d 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/contract-preparation-decision.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/contract-preparation-decision.ts
@@ -93,6 +93,28 @@ async function contractIntervention(
   return row.interventionId;
 }

+async function contractKeyIntervention(
+  pilotId: string,
+  projectId: string,
+  contractKey: string,
+): Promise<string | "missing"> {
+  const rows = await db
+    .select({ interventionId: technicalContracts.interventionId })
+    .from(technicalContracts)
+    .where(
+      and(
+        eq(technicalContracts.projectId, projectId),
+        eq(technicalContracts.pilotId, pilotId),
+        eq(technicalContracts.contractKey, contractKey),
+      ),
+    );
+  const ids = [
+    ...new Set(rows.map((row) => row.interventionId).filter((id): id is string => Boolean(id))),
+  ];
+  if (ids.length !== 1) return "missing";
+  return ids[0]!;
+}
+
 async function attemptIntervention(
   pilotId: string,
   projectId: string,
@@ -191,6 +213,30 @@ async function assessSameInterventionProduction(input: {
       input.production.originContractId,
     );
     if (found === "missing") return { kind: "contradictory" };
+    const state = await interventionState(input.pilotId, input.projectId, found);
+    if (state !== "open") return { kind: "contradictory" };
+    sources.add(found);
+  }
+  if (input.production.contractId) {
+    const found = await contractIntervention(
+      input.pilotId,
+      input.projectId,
+      input.production.contractId,
+    );
+    if (found === "missing") return { kind: "contradictory" };
+    const state = await interventionState(input.pilotId, input.projectId, found);
+    if (state !== "open") return { kind: "contradictory" };
+    sources.add(found);
+  }
+  if (input.production.contractKey) {
+    const found = await contractKeyIntervention(
+      input.pilotId,
+      input.projectId,
+      input.production.contractKey,
+    );
+    if (found === "missing") return { kind: "contradictory" };
+    const state = await interventionState(input.pilotId, input.projectId, found);
+    if (state !== "open") return { kind: "contradictory" };
     sources.add(found);
   }
   if (input.production.originAttemptId) {
@@ -447,78 +493,49 @@ function differs(left: string | null | undefined, right: string | null | undefin
 export function isSameOpenPreparation(
   current: CursorContractProductionArgs,
   prior: CursorContractProductionArgs | null,
+  resolved?: { currentInterventionId?: string | null; priorInterventionId?: string | null },
 ): prior is CursorContractProductionArgs {
   if (!prior) return false;
-  if (current.preparationContinuity === "new") return false;
+  if (current.preparationContinuity === "new" || current.preparationContinuity === "revise") {
+    return false;
+  }
   if (current.realizationOperation && current.realizationOperation !== "same_intervention") return false;
   if (prior.realizationOperation && prior.realizationOperation !== "same_intervention") return false;
   if (differs(current.interventionId, prior.interventionId)) return false;
   if (differs(current.repositoryFullName, prior.repositoryFullName)) return false;
   if (differs(current.contractKey, prior.contractKey)) return false;
+  if (differs(current.contractId, prior.contractId)) return false;
+  if (differs(resolved?.currentInterventionId, resolved?.priorInterventionId)) return false;
   return true;
 }

 /**
- * Resumes one coherent preparation as a whole, then applies the fields this call actually sent.
- * A repository change is a different preparation and is not merged.
- * A new base reference does not keep the previous commit SHA.
+ * A simple resume keeps the open draft as a whole.
+ * The recording call does not replace the mission, the criteria or the Git mandate.
+ * revise uses the current call as the complete new content.
+ * new, or a different resolved attachment, does not inherit.
  */
 export function consolidateResumedPreparation(input: {
   current: CursorContractProductionArgs;
   prior: CursorContractProductionArgs | null;
+  currentInterventionId?: string | null;
+  priorInterventionId?: string | null;
 }): { production: CursorContractProductionArgs; mandateNote: string | null; resumed: boolean } {
-  if (!isSameOpenPreparation(input.current, input.prior)) {
+  if (input.current.preparationContinuity === "revise") {
     return { production: input.current, mandateNote: null, resumed: false };
   }
-  const prior = input.prior;
-  const current = input.current;
-  const resumed = resumeGitMandate({ current, prior });
-  const production: CursorContractProductionArgs = {
-    ...prior,
-    productionInstruction: current.productionInstruction,
-    acceptanceCriteria: current.acceptanceCriteria,
-    desiredOutcome: current.desiredOutcome,
-    realizationOperation: current.realizationOperation ?? prior.realizationOperation,
-  };
-  const optionalKeys = [
-    "title",
-    "realizationSources",
-    "willDo",
-    "willNotDo",
-    "expectedResult",
-    "pilotControl",
-    "mission",
-    "perimeter",
-    "exclusions",
-    "risks",
-    "expectedProofs",
-    "capabilitiesNeeded",
-    "permissionsNeeded",
-    "stopConditions",
-    "reversibilityLimits",
-    "gitNeed",
-    "gitEffect",
-    "repositoryFullName",
-    "baseRef",
-    "workBranch",
-    "branchChoice",
-    "baseSha",
-    "excludedPublicationOps",
-    "preparationContinuity",
-  ] as const;
-  for (const key of optionalKeys) {
-    if (current[key] !== undefined) {
-      production[key] = current[key] as never;
-    }
-  }
-  if (resumed.publicationOps !== undefined) production.publicationOps = resumed.publicationOps;
-  else delete production.publicationOps;
-  if (differs(current.baseRef, prior.baseRef) && current.baseSha === undefined) {
-    delete production.baseSha;
-  }
-  const excluded = new Set(production.excludedPublicationOps ?? []);
-  if (production.publicationOps && excluded.size > 0) {
-    production.publicationOps = production.publicationOps.filter((op) => !excluded.has(op));
+  if (
+    !isSameOpenPreparation(input.current, input.prior, {
+      currentInterventionId: input.currentInterventionId,
+      priorInterventionId: input.priorInterventionId,
+    })
+  ) {
+    return { production: input.current, mandateNote: null, resumed: false };
   }
-  return { production, mandateNote: resumed.mandateNote, resumed: true };
+  return {
+    production: input.prior,
+    mandateNote:
+      "Reprise d'enregistrement. Le contenu de la préparation déjà établie est conservé, y compris son instruction et son mandat.",
+    resumed: true,
+  };
 }
diff --git a/projects/sfia-studio-next/web/tests/integration/contract-continuity-simplification.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/contract-continuity-simplification.pg.test.ts
index 73f48f3e..df7642ed 100644
--- a/projects/sfia-studio-next/web/tests/integration/contract-continuity-simplification.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/contract-continuity-simplification.pg.test.ts
@@ -41,6 +41,7 @@ import {
   getTechnicalContract,
   listTechnicalContracts,
 } from "@/domains/execution/technical-contract";
+import { technicalContractFingerprint } from "@/domains/execution/technical-contract-fingerprint";
 import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
 import type { TechnicalContractBody } from "@/domains/execution/types";
 import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
@@ -231,14 +232,45 @@ describe("contract continuity simplification", () => {
       prior,
     });
     expect(changed.publicationOps).toEqual(["create_branch", "commit", "push"]);
-    const priorSha = production({ baseSha: "a".repeat(40) });
-    const movedBase = consolidateResumedPreparation({
-      current: production({ baseRef: "procura/other-base", omitPublicationOps: true }),
+    const priorSha = production({
+      baseSha: "a".repeat(40),
+      productionInstruction:
+        "Évaluer plusieurs approbateurs potentiels pour une même étape de validation, sans lancer la réalisation.",
+    });
+    const kept = consolidateResumedPreparation({
+      current: production({
+        productionInstruction:
+          "Reprendre l'enregistrement de la préparation déjà établie, sans lancer la réalisation.",
+        publicationOps: [],
+      }),
+      prior: priorSha,
+      currentInterventionId: "riv_same",
+      priorInterventionId: "riv_same",
+    });
+    expect(kept.resumed).toBe(true);
+    expect(kept.production.productionInstruction).toMatch(/Évaluer plusieurs approbateurs/);
+    expect(kept.production.baseSha).toBe("a".repeat(40));
+    const revised = consolidateResumedPreparation({
+      current: production({
+        preparationContinuity: "revise",
+        baseRef: "procura/other-base",
+        omitPublicationOps: true,
+        productionInstruction: "Comparer les approbateurs sur la nouvelle base demandée.",
+      }),
       prior: priorSha,
     });
-    expect(movedBase.resumed).toBe(true);
-    expect(movedBase.production.baseRef).toBe("procura/other-base");
-    expect(movedBase.production.baseSha).toBeUndefined();
+    expect(revised.resumed).toBe(false);
+    expect(revised.production.baseRef).toBe("procura/other-base");
+    expect(revised.production.baseSha).toBeUndefined();
+    expect(revised.production.productionInstruction).toMatch(/nouvelle base/);
+    expect(
+      consolidateResumedPreparation({
+        current: production({ omitPublicationOps: true }),
+        prior: priorSha,
+        currentInterventionId: "riv_other",
+        priorInterventionId: "riv_same",
+      }).resumed,
+    ).toBe(false);
     expect(
       isSameOpenPreparation(
         production({
@@ -618,7 +650,7 @@ describe("contract continuity simplification", () => {
     );
     expect(resumed.status, JSON.stringify(resumed.json)).toBe(200);
     expect(resumed.json.contractPreparation?.recorded).toBe(true);
-    expect(resumed.json.contractPreparation?.mandateNote).toMatch(/conservées/);
+    expect(resumed.json.contractPreparation?.mandateNote).toMatch(/conservé/);
     const created = await getTechnicalContract({
       pilotId: seeded.pilotId,
       projectId: seeded.projectId,
@@ -633,7 +665,12 @@ describe("contract continuity simplification", () => {
     expect(created.body.gitScope?.repositoryFullName).toBe("mcleland147/chantiers360");
     expect(created.body.gitScope?.baseRef).toBe("procura/approval-eligibility-v1");
     expect(created.body.gitScope?.baseSha).toBe("ab".repeat(20));
+    expect(created.body.instructionText).toMatch(/Évaluer plusieurs approbateurs potentiels/);
+    expect(created.body.instructionText).not.toMatch(/Reprendre l'enregistrement de la préparation/);
+    expect(created.body.acceptance.criteria.join(" ")).toMatch(/plusieurs approbateurs sont comparés/);
+    expect(created.body.engagements.expectedResult).toMatch(/Une comparaison locale/);
     expect(created.body.volets.perimeter).toMatch(/comparer plusieurs approbateurs/);
+    expect(technicalContractFingerprint(created.body)).toBe(created.fingerprint);
     expect(created.body.stopConditions.join(" ")).toMatch(/composant historique/);
     expect(created.body.exclusions.join(" ")).toMatch(/contrat historique/);
     const historical = await getTechnicalContract({
@@ -670,6 +707,159 @@ describe("contract continuity simplification", () => {
     expect(interventions).toHaveLength(2);
   });

+  it("applies an explicit revision without freezing the previous draft", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation("revise-draft");
+    const eligibility = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: contractBody("Éligibilité des approbateurs"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const setupText = "Contexte avant une modification explicite du brouillon.";
+    registerScriptedContractTurn(setupText, {
+      production: production({ realizationOperation: "discuss", omitPublicationOps: true }),
+    });
+    const setup = await send(seeded.pilotId, seeded.preparationId, setupText, "turn-revise-setup");
+    const workId = setup.json.cognitiveWork?.workId;
+    expect(workId).toBeTruthy();
+    const conversation = (
+      await db.select().from(conversations).where(eq(conversations.preparationId, seeded.preparationId))
+    )[0];
+    await db.insert(conversationTurnCommands).values({
+      id: newId("tcmd"),
+      conversationId: conversation!.id,
+      ownerPilotId: seeded.pilotId,
+      clientTurnKey: "draft-before-revise",
+      requestFingerprint: "draft-before-revise",
+      operationId: newId("op"),
+      status: "COMPLETE",
+      resultJson: JSON.stringify({
+        canonicalContractOperation: {
+          commandId: "draft-before-revise",
+          fingerprint: "draft-before-revise",
+          production: production({
+            interventionId: eligibility.interventionId ?? undefined,
+            productionInstruction:
+              "Évaluer plusieurs approbateurs potentiels pour une même étape de validation, sans lancer la réalisation.",
+            baseSha: "ef".repeat(20),
+          }),
+        },
+        contractPreparation: { recorded: false, reason: "écriture non aboutie" },
+        cognitiveWork: { workId },
+      }),
+    });
+    const reviseText = "Modifier la préparation : nouvelle base, sans publication distante.";
+    registerScriptedContractTurn(reviseText, {
+      production: production({
+        preparationContinuity: "revise",
+        interventionId: eligibility.interventionId ?? undefined,
+        productionInstruction:
+          "Comparer les approbateurs sur la base procura/approval-eligibility-v2, sans publication distante.",
+        acceptanceCriteria: ["la comparaison utilise la nouvelle base"],
+        desiredOutcome: "Une comparaison sur la nouvelle base",
+        baseRef: "procura/approval-eligibility-v2",
+        publicationOps: [],
+        excludedPublicationOps: ["create_branch", "commit", "push"],
+      }),
+      cognitiveWorkRelation: "CONTINUE",
+      proposedCognitiveWorkId: workId,
+    });
+    const revised = await send(seeded.pilotId, seeded.preparationId, reviseText, "turn-revise", workId);
+    expect(revised.status, JSON.stringify(revised.json)).toBe(200);
+    expect(revised.json.contractPreparation?.recorded).toBe(true);
+    const created = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: revised.json.contractPreparation!.contractId!,
+    });
+    expect(created.interventionId).toBe(eligibility.interventionId);
+    expect(created.body.instructionText).toMatch(/approval-eligibility-v2/);
+    expect(created.body.instructionText).not.toMatch(/Évaluer plusieurs approbateurs potentiels pour une même étape/);
+    expect(created.body.gitScope?.baseRef).toBe("procura/approval-eligibility-v2");
+    expect(created.body.gitScope?.baseSha).toBeUndefined();
+    expect(created.body.gitScope?.publicationOps).toEqual([]);
+    expect(technicalContractFingerprint(created.body)).toBe(created.fingerprint);
+  });
+
+  it("does not resume a draft whose contract key points at another intervention", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation("key-conflict");
+    const eligibility = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: contractBody("Éligibilité des approbateurs"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const cadrage = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: contractBody("Cadrage fonctionnel"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const setupText = "Contexte avant une référence de clé contradictoire.";
+    registerScriptedContractTurn(setupText, {
+      production: production({ realizationOperation: "discuss", omitPublicationOps: true }),
+    });
+    const setup = await send(seeded.pilotId, seeded.preparationId, setupText, "turn-key-setup");
+    const workId = setup.json.cognitiveWork?.workId;
+    const conversation = (
+      await db.select().from(conversations).where(eq(conversations.preparationId, seeded.preparationId))
+    )[0];
+    await db.insert(conversationTurnCommands).values({
+      id: newId("tcmd"),
+      conversationId: conversation!.id,
+      ownerPilotId: seeded.pilotId,
+      clientTurnKey: "draft-key-conflict",
+      requestFingerprint: "draft-key-conflict",
+      operationId: newId("op"),
+      status: "COMPLETE",
+      resultJson: JSON.stringify({
+        canonicalContractOperation: {
+          commandId: "draft-key-conflict",
+          fingerprint: "draft-key-conflict",
+          production: production({
+            interventionId: eligibility.interventionId ?? undefined,
+            contractKey: cadrage.contractKey,
+          }),
+        },
+        contractPreparation: { recorded: false, reason: "écriture non aboutie" },
+        cognitiveWork: { workId },
+      }),
+    });
+    const before = await listTechnicalContracts({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+    });
+    const resumeText = "Reprendre l'enregistrement sans répéter les références.";
+    registerScriptedContractTurn(resumeText, {
+      production: {
+        productionInstruction:
+          "Reprendre l'enregistrement de la préparation déjà établie, sans lancer la réalisation.",
+        acceptanceCriteria: ["le brouillon reste inspectable"],
+        desiredOutcome: "Le brouillon déjà préparé",
+        realizationOperation: "same_intervention",
+        publicationOps: [],
+      },
+      cognitiveWorkRelation: "CONTINUE",
+      proposedCognitiveWorkId: workId,
+    });
+    const resumed = await send(seeded.pilotId, seeded.preparationId, resumeText, "turn-key-resume", workId);
+    expect(resumed.json.contractPreparation?.recorded).toBe(false);
+    const after = await listTechnicalContracts({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+    });
+    expect(after).toHaveLength(before.length);
+  });
+
   it("does not copy one preparation into another contract of the same work", async () => {
     const seeded = await seedPilotProjectWithCognitiveFiliation("two-drafts");
     const eligibility = await createTechnicalContract({
```
