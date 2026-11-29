# SFIA Review Pack — FULL — Cycle 11 — Mise à disposition RECETTE

Date du pack : 2026-11-29 05:47 CET.
Profil : Critical. Typologie : RUN. Classe : NO RELEASE.
Version technique : 0.0.0-dev. STABLE NOT AVAILABLE. NOT ADOPTED.
Aucun fichier produit créé ou modifié. Content coverage produit : N/A.
Synthesis only : no.

Résultat : RECETTE DEPLOYED — TECHNICAL SMOKE PASS.
Verdict : READY WITH RESERVES.

## A. Git Truth Check

- Dépôt : mcleland147/sfia-workspace
- Branche produit : sfia/next-ml5-integrated-delivery-20261123
- HEAD local et origin : 61976b98be2dfdfb92e9639e2fb10c51caa3276f
- Tree : d4fb3d198087fe45bc1c8775218f0491e67ba3f6
- Parent : 8b0dfb5cbd4b069d944d62146cc70793e3342355
- origin/main : 997897fd7cf914771e7d08e8030dc7123fab7d25
- Avance/retard : 0/0
- Delta depuis la RECETTE précédente : 1 commit, 6 fichiers, +95 / −8
- Aucune migration, aucune dépendance dans ce delta
- Suivi : seul .tmp-sfia-review/ et projects/sfia-studio-next/web/.tmp-sfia-review/ restent non suivis
- Aucun commit produit, aucun push produit
- Handoff d'entrée : a648c79e0e39cb03d8096404af68ef43fb028211, blob 82ee4842798822a8c57e6c10b322c7a1ae12f4fa
- Dossier documentaire lu au commit vérifié 8712bc117b9be6211e34ccc825c454e45233d987, sections 10–11 et 42. La pointe distante 7415a1ac n'a pas été utilisée.
- ENV-01 blob 14b61f0d et product-versioning blob 8bc93e0f confirmés sur origin/main
- Routing Guide v1.4 3315bbae, template v2.6 f4fdb488

## B. Identité réellement servie

- URL : http://127.0.0.1:3200
- SHA : 61976b98be2dfdfb92e9639e2fb10c51caa3276f
- Tree : d4fb3d198087fe45bc1c8775218f0491e67ba3f6
- Worktree figé : /Users/morris/Projects/sfia-workspace-next-ml5-recette-build-61976b98be2d
- Worktree propre après restauration du lockfile
- BUILD_ID : jPuqiNPLoh9eKUdBF_ttz
- Empreinte SHA256 du fichier BUILD_ID : 4b88e79cf77aab97a61103628d184620e13afe306cea6da70905ae874f3670b9
- Auditeur node : 68594, parent npm 68560, parent du script : 1
- Superviseur : com.sfia.studio.next.recette.ml4d-ux004, pid 68560, KeepAlive vrai, RunAtLoad vrai, runs 1, last exit never exited
- Programme : ~/.local/share/sfia-studio-next/bin/start-recette-ml5.sh
- Lane observée : RECETTE
- Base : PG 5434 / sfia_next_recette_ml4, conteneur sfia-next-recette-pg, port publié 127.0.0.1:5434
- Schéma : colonne preparations.title_revision présente. Aucune migration appliquée. Révision 029 inchangée.
- DSN vérifié avant build : hôte 127.0.0.1, port 5434, base sfia_next_recette_ml4. Aucun fallback DEV.

Un premier build a épinglé typescript à 5.8.2 dans package.json parce que NODE_ENV=production était déjà posé. Ce build CuBxd2Syg9iyn8Y5Q53AA a été arrêté. Les deux fichiers ont été restaurés au commit, l'installation verrouillée refaite, et le build servi reconstruit sans mutation de paquet. Le worktree servi est propre.

## C. Superviseurs

Propriétaire effectif : com.sfia.studio.next.recette.ml4d-ux004.

Agents laissés en l'état, sans collision de port :

- com.sfia.studio.next.recette.ml3 : enabled, dernier code 78
- com.sfia.studio.next.recette.ml4 : enabled, dernier code 78
- com.sfia.studio.next.recette.ml4d-ux003 : enabled, dernier code 78
- com.sfia.studio.next.recette : disabled
- com.sfia.studio.next.recette.g4 : présent, non propriétaire de 3200

Aucune suppression.

## D. Sauvegarde et restaurabilité

Dump custom hors Git, mode 0600 :

- chemin : ~/.local/share/sfia-studio-next/backups/recette-sfia_next_recette_ml4-20261129T044506Z-pre-61976b98.dump
- taille : 1682351 octets
- SHA256 : 58d5ce51abcb858804467271898b6f4691b8fb1371b7a18fa0434e8e542d85ed

Restauration vérifiée sur sfia_next_recette_restorecheck_61976b98, dans le conteneur RECETTE, base distincte. Le travail AtelierFlux y était OPEN, révision 15, 132617 / 8172. L'empreinte des 17 messages était 23c7b7f3795f7057b61a99cb0df63b7d. title_revision présent. Base de contrôle supprimée ensuite. Aucune restauration sur DEV ni sur la base RECETTE vivante.

## E. Empreintes avant et après

Relevé READ ONLY avant l'arrêt, puis après le démarrage du build servi. Identique.

| Mesure | Avant | Après |
| --- | --- | --- |
| Tours COMPLETE / UNKNOWN | 385 / 33 | 385 / 33 |
| Travaux COMPLETE / OPEN / SUSPENDED | 27 / 8 / 3 | 27 / 8 / 3 |
| Tours en cours | 0 | 0 |
| Baux détenus | 0 | 0 |
| Effets / DISPATCHED | 9 / 0 | 9 / 0 |
| Projets | 32 | 32 |
| Préparations | 202 | 202 |
| Conversations | 202 | 202 |
| Messages | 845 | 845 |
| Travaux | 38 | 38 |
| Checkpoints | 231 | 231 |
| Observations | 256 | 256 |
| Décisions | 16 | 16 |
| Points ouverts, tous projets | 14 | 14 |

Ces comptages remplacent ceux du cutover 8b0dfb5c. L'écart avec ce cutover est l'historique déjà présent de T08 ter : +1 tour UNKNOWN, +2 messages, +4 observations.

## F. AtelierFlux et T08 ter

Projet proj_ce565f54-4ea4-487a-81b7-bbb901451e1d, préparation prep_29ae2269-6022-42cf-a36d-753998b567b4, conversation conv_16b93ad9-01f5-48ec-9f21-a7d71b6e558a.

- Travail cgw_f3bc2cbb-eda7-4bb1-8783-01109fca6863 : OPEN, AWAIT_PILOT, révision 15, 132617 input, 8172 output, 5 segments, updated_at 2026-11-29 00:26:48Z
- T08 tcmd_00249c4a-e57e-491c-897a-12277d3f7dc0 : UNKNOWN, génération gen_5dcff897-523c-4782-b525-5d300021bb89
- T08 bis tcmd_d0e261cb-2fed-468b-860e-86c8aaf95915 : UNKNOWN, génération gen_19b707d7-48dd-4bfb-87e2-9213132786ca
- T08 ter tcmd_a479f403-9197-4f45-9400-ed5477e7549d : UNKNOWN, génération gen_81074ae3-1b67-4e05-975d-2c5b8594e84a
- Messages de la conversation : 17, empreinte 23c7b7f3795f7057b61a99cb0df63b7d
- Checkpoints du travail : 14, empreinte a27f169a435d3817c2fa6bca782b04ed
- Point ouvert de la préparation : 1, statut OPEN
- Sujets de connaissance de la préparation : 2
- Décisions du projet : 2, empreinte a05ac66c97bfa697d47e7e701c2471eb
- Agrégat FinOps gen_81074ae3 : 48343 input, 1782 output, work_id vide, model_applied UNVERIFIED, statut uncertain, erreur PROVIDER_SCHEMA_OR_OUTPUT. Trois lignes REQUEST sans jetons. Non réattribué.
- Travaux parasites cgw_408aac01 et cgw_d07ef81d toujours COMPLETE, non nettoyés

Aucun nouvel effet. Aucune nouvelle observation au démarrage. Aucune mutation cognitive.

## G. Politique cognitive

Fichier d'environnement RECETTE : SFIA_COG_PROVISIONAL_POLICY=v0.2, SFIA_COG_PROVISIONAL_RECETTE_ADMIT=qualified-v0.2, SFIA_WEB_SEARCH_LIVE=0, SFIA_WEB_SEARCH_ENABLED=0, STUDIO_LANE=RECETTE, STUDIO_DEV_TEST_LOGIN=0. STUDIO_E2E, auto-session et fixture absents. Le collecteur admin est absent du fichier et forcé à 0 par le launcher. SFIA_BOOT_DEFER_NORA=0 est posé par le launcher.

Résolution exécutée avec cette configuration sur le code 61976b98 :

- id v0.2, provisionalActive true
- raisons LANE_RECETTE, COG_POLICY_RECETTE_ADMIT_QUALIFIED, version v0.2
- défaut gpt-6.1-terra / medium
- admis : Luna low et medium, Terra medium, Sol low, medium et high
- refusés : Luna high, Terra low, Terra high
- candidats non admis : Luna high, Terra high

La mémoire du processus n'est pas lisible par ps. Le runtime observé par /api/auth/status porte lane RECETTE, testLoginAvailable false, autoSessionAvailable false, statut CONFIGURED, preuve LIVE du callback encore requise. SFIA_BOOT_DEFER_NORA=0 n'empêche que le callback d'avis différé. Le journal nouveau ne montre aucune émission.

## H. Smoke et journaux

| Route | Statut | Redirection | Build |
| --- | --- | --- | --- |
| /login | 200 | aucune | jPuqiNPLoh9eKUdBF_ttz |
| /portfolio | 200 | aucune | jPuqiNPLoh9eKUdBF_ttz |
| /settings/consumption | 200 | aucune | jPuqiNPLoh9eKUdBF_ttz |
| /api/auth/status | 200 | aucune | JSON, lane RECETTE |

Ces 200 ne sont pas une session authentifiée.

Stdout nouveau : Ready in 257 ms. Stderr nouveau : vide. Aucune erreur de schéma, aucune occurrence de b.mask, aucune émission OpenAI, aucune reprise dans cette tranche.

Preuves réutilisées, non rejouées : 94 tests unitaires liés, 6 tests de continuité, reproducer SDK en transport simulé, lint exit 0, 16 diagnostics TypeScript historiques, build DEV antérieur. Aucune campagne exhaustive. Aucun appel Nora.

## I. DEV inchangé

http://127.0.0.1:3100, PID 53529, BUILD Edh3unXjwiPoulbo7tYDe, /login 200. Aucun arrêt, aucune reconstruction. Le worktree produit reste 61976b98.

## J. Rollback

Code seulement, non exercé :

- worktree /Users/morris/Projects/sfia-workspace-next-ml5-recette-build-8b0dfb5cbd4b
- SHA 8b0dfb5cbd4b069d944d62146cc70793e3342355
- BUILD 3QKnXWGGzkc-Q-ImVzpn8
- sauvegardes start-recette-ml5.sh.20261129T044506Z.pre-61976b98.bak et plist du même suffixe

Aucune restauration destructive de données.

## K. Diff local expurgé du launcher

Seul le chemin du worktree et le SHA source changent.

```
start-recette-ml5.sh
- cd worktree 8b0dfb5cbd4b
+ cd worktree 61976b98be2d
- SFIA_SOURCE_SHA=8b0dfb5cbd4b069d944d62146cc70793e3342355
+ SFIA_SOURCE_SHA=61976b98be2dfdfb92e9639e2fb10c51caa3276f

plist WorkingDirectory
- .../sfia-workspace-next-ml5-recette-build-8b0dfb5cbd4b/.../web
+ .../sfia-workspace-next-ml5-recette-build-61976b98be2d/.../web
```

## L. Réserves

- Anomalie 04 OPEN. La mise à disposition ne rejoue pas T08 ter et ne constitue pas une preuve utilisateur.
- COG-REC-01 OPEN. Anomalies 01, 02, 03 et 05 OPEN.
- AtelierFlux SUSPENDED. USER QUALIFICATION SUSPENDED.
- CI NOT TRIGGERED. Ce n'est pas un CI PASS.
- NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
- R5 IN PROGRESS. ML5 OPEN. Livraison 1 NOT ACCEPTED. Gate C OPEN. R6 NOT STARTED.
- Le jeton exact de T08 ter reste rédigé. Le correctif servi omet une appréciation nulle ou hors enum sans inventer de libellé.
