# SFIA Review Pack — FULL — Cycle 11 — Mise à disposition RECETTE du correctif cognitif

Date du pack : 29 novembre 2026, Europe/Paris.
Profil Critical. Typologie RUN. Classe NO RELEASE.
Version technique conservée : 0.0.0-dev.
Product version : NOT AVAILABLE. Candidate version : NOT AVAILABLE. Release tag : N/A.
STABLE NOT AVAILABLE. NOT ADOPTED.
Aucun fichier produit créé ou modifié. Content coverage produit : N/A.

Résultat : RECETTE DEPLOYED — TECHNICAL SMOKE PASS.
Verdict : READY WITH RESERVES.

## A. Git Truth Check

- Dépôt : mcleland147/sfia-workspace
- Branche produit : sfia/next-ml5-integrated-delivery-20261123
- HEAD local et origin : 8b0dfb5cbd4b069d944d62146cc70793e3342355
- Parent : 7e67875a88cf732e41ffdf67ccaa4af4e3bd4535
- Tree : 9c6608bdb7dd6e3c79d9d24155daada1a1a5d7a9
- origin/main : 997897fd7cf914771e7d08e8030dc7123fab7d25
- Avance/retard produit : 0/0
- Aucun commit produit nouveau. Aucun push produit.
- Index produit propre. Non suivis exclus : .tmp-sfia-review/ et projects/sfia-studio-next/web/.tmp-sfia-review/
- Delta 785253fd..8b0dfb5c : 2 commits, 14 fichiers, +1311/−25. Aucun fichier de migration, de schéma ou de dépendance.
- Politiques main vérifiées : environnements blob 14b61f0d1265cf85fcca09b028dd09bd8c71597f ; product-versioning blob 8bc93e0fafac0f981c446e978a37f5f93d183875.
- Handoff d'entrée : 60096d429abdb1f2009e89fccc235ca408624fd4, blob c5ea923561c1f8bcdfbb67cd61ca570389f8e2af.
- Dossier lu au commit mandaté 8712bc117b9be6211e34ccc825c454e45233d987, §10–11 et suivi §42. La pointe distante actuelle de docs/next-openai-studio-convergence-20261126 est 7415a1acf204e5869bae61b6d7f48a4146203f4f, ni ancêtre ni descendant unique de 8712bc (2/7). Aucune modification documentaire dans ce mandat.

## B. Réserves techniques complétées

Lint, `next lint` sur les huit fichiers source du delta, exit 0. Avertissements préexistants, aucune erreur : nora-adapter import inutilisé, trois variables inutilisées dans provider-emission-frontier, EFFECT_CAPABILITIES, deux imports inutilisés dans service. Le `next build` RECETTE a relancé le lint complet du projet et s'est terminé avec les avertissements historiques, sans erreur.

Test discriminant éphémère, hors candidat, supprimé après exécution. PostgreSQL 127.0.0.1:5433 / sfia_next_e2e, garde fail-closed. Un segment réussi puis un segment en échec technique avec inputTokens 7 et outputTokens 3. Résultat : travail OPEN, bail nul, conclusions limitées aux deux acquis valides, input 52, output 14, segmentCalls 4, un checkpoint TECHNICAL_FAILURE_RESOURCES, un checkpoint SEGMENT_CONTINUE du segment réussi. 1/1 vert à 04:02. Aucune modification produit. Aucune correction de code requise.

## C. Superviseurs

Propriétaire effectif avant et après : com.sfia.studio.next.recette.ml4d-ux004. KeepAlive vrai, RunAtLoad vrai. Programme : ~/.local/share/sfia-studio-next/bin/start-recette-ml5.sh. Avant : PID launchd 34757, auditeur node 34777, worktree 785253fd. Après : PID launchd 84217, auditeur node 84237, parent 1 pour le script npm, worktree 8b0dfb5c.

Agents RECETTE encore chargés mais non auditeurs : ml3, ml4 et ml4d-ux003, KeepAlive vrai, dernier code 78 EX_CONFIG, état spawn failed. Le port 3200 libéré n'a pas été repris par eux. Ils n'ont pas été désactivés, faute de collision effective. g4 est non démarré. L'agent historique com.sfia.studio.next.recette reste désactivé. Aucune suppression de plist. Aucune action sur DEV.

## D. Manifeste RECETTE

- delivery_id : DELIV-2026-11-29-ML5-RECETTE-COGNITIVE-CUTOVER
- lane : RECETTE
- repository : mcleland147/sfia-workspace
- source_branch : sfia/next-ml5-integrated-delivery-20261123
- base_main_sha : 997897fd7cf914771e7d08e8030dc7123fab7d25
- candidate_sha : 8b0dfb5cbd4b069d944d62146cc70793e3342355
- tree : 9c6608bdb7dd6e3c79d9d24155daada1a1a5d7a9
- build_identifier : 3QKnXWGGzkc-Q-ImVzpn8
- empreinte BUILD_ID SHA256 : cc985b98118eda89adc3d0773d8c93964cb0ccf6ade6392bd903cb8ec8a20323
- version technique : 0.0.0-dev
- product_version : NOT AVAILABLE
- candidate_version : NOT AVAILABLE
- release_tag : N/A
- URL : http://127.0.0.1:3200
- worktree : /Users/morris/Projects/sfia-workspace-next-ml5-recette-build-8b0dfb5cbd4b, détaché, tree vérifié
- PID auditeur : 84237
- parent npm : 84217
- superviseur : com.sfia.studio.next.recette.ml4d-ux004
- base : PG 5434 / sfia_next_recette_ml4
- schéma : 029, colonne preparations.title_revision présente
- dépendances : npm ci --ignore-scripts sur le lockfile du candidat, 508 paquets
- .env.local absent du worktree figé. Le bundle serveur lit process.env.DATABASE_URL au runtime. Les mentions sfia_next_dev et sfia_next_e2e du bundle sont la liste de garde e2e, pas un DSN injecté.
- capacités : politique v0.2 active en RECETTE, défaut Terra medium, web live off, collecteur admin off, login de test et auto-session absents
- rollback de code : worktree et BUILD 1vUakgaqdIX7rRYMZIJQE conservés ; script et plist sauvegardés avec le suffixe 20261129T030500Z.pre-8b0dfb5c.bak. Rollback non exercé. Aucune restauration destructive de la base.

## E. Sauvegarde

Dump custom hors Git, mode 0600 :

- chemin : ~/.local/share/sfia-studio-next/backups/recette-sfia_next_recette_ml4-20261129T030415Z-pre-8b0dfb5c.dump
- taille : 1681747 octets
- SHA256 : 6595a6a6d15187ab7efdc96e41c9d733878a631023f54f26ffd04d9573f6b8fa

Restauration vérifiée sur sfia_next_recette_restorecheck_20261129, puis base de contrôle supprimée. Le travail AtelierFlux y était OPEN révision 15, 132617 / 8172 / 5. L'empreinte des 15 messages était 0b447bb4ba2757742f0df0837906b281. Schéma title_revision présent. 32 projets, 38 travaux, 252 observations. Aucun restore sur DEV ni sur la base RECETTE vivante.

## F. Comptages avant et après

Relevés en transaction READ ONLY, base sfia_next_recette_ml4, avant l'arrêt puis après le démarrage. Identiques.

| Mesure | Avant | Après |
| --- | --- | --- |
| Tours COMPLETE / UNKNOWN | 385 / 32 | 385 / 32 |
| Travaux COMPLETE / OPEN / SUSPENDED | 27 / 8 / 3 | 27 / 8 / 3 |
| Baux détenus | 0 | 0 |
| Effets | 9, aucun DISPATCHED | 9, aucun DISPATCHED |
| Projets | 32 | 32 |
| Préparations | 202 | 202 |
| Conversations | 202 | 202 |
| Messages | 843 | 843 |
| Travaux | 38 | 38 |
| Checkpoints | 231 | 231 |
| Observations | 252 | 252 |

AtelierFlux, projet proj_ce565f54-4ea4-487a-81b7-bbb901451e1d, préparation prep_29ae2269-6022-42cf-a36d-753998b567b4, conversation conv_16b93ad9-01f5-48ec-9f21-a7d71b6e558a :

- travail cgw_f3bc2cbb-eda7-4bb1-8783-01109fca6863 : OPEN, AWAIT_PILOT, révision 15, 132617 input, 8172 output, 5 segments, modèle demandé gpt-6.1-terra
- T08 tcmd_00249c4a-e57e-491c-897a-12277d3f7dc0 : UNKNOWN, ordinal utilisateur 12
- T08 bis tcmd_d0e261cb-2fed-468b-860e-86c8aaf95915 : UNKNOWN, ordinal utilisateur 14
- 15 messages, empreinte 0b447bb4ba2757742f0df0837906b281
- 14 checkpoints, empreinte a27f169a435d3817c2fa6bca782b04ed
- 43 observations du périmètre
- travaux parasites cgw_408aac01 et cgw_d07ef81d toujours COMPLETE, non nettoyés

Aucun tour RUNNING. Aucun effet DISPATCHED. Aucune écriture métier observée au basculement.

## G. Politique cognitive

Fichier d'environnement RECETTE, puis launcher, puis code déployé. La résolution exécutée avec cet environnement sur le code 8b0dfb5c donne :

- id v0.2, provisionalActive true
- reason codes LANE_RECETTE, COG_POLICY_RECETTE_ADMIT_QUALIFIED, version v0.2
- défaut gpt-6.1-terra / medium
- admis : Luna low et medium, Terra medium, Sol low, medium et high
- refusés : Luna high, Terra low, Terra high
- SFIA_WEB_SEARCH_LIVE=0, SFIA_ADMIN_USAGE_COLLECTOR=0, SFIA_BOOT_DEFER_NORA=0
- STUDIO_E2E, auto-session et fixture absents

La mémoire du processus n'est pas lisible par ps sur cette machine. Le runtime observé par /api/auth/status porte lane RECETTE, testLoginAvailable false, autoSessionAvailable false. SFIA_BOOT_DEFER_NORA=0 empêche seulement le callback d'avis différé. Les journaux nouveaux ne montrent aucune émission.

## H. Smoke et journaux

Build servi : 3QKnXWGGzkc-Q-ImVzpn8. Répertoire du processus : worktree 8b0dfb5c.

| Route | Statut | Redirection | Build |
| --- | --- | --- | --- |
| /login | 200 | aucune | 3QKnXWGGzkc-Q-ImVzpn8 |
| /portfolio | 200 | aucune | 3QKnXWGGzkc-Q-ImVzpn8 |
| /settings/consumption | 200 | aucune | 3QKnXWGGzkc-Q-ImVzpn8 |
| /api/auth/status | 200 | aucune | corps JSON, lane RECETTE |

Ces 200 ne sont pas une session authentifiée. Le statut d'auth dit que la preuve LIVE du callback reste requise.

Journal stdout nouveau : Ready in 353 ms. Stderr nouveau : vide. Aucune erreur de schéma, aucune occurrence de b.mask, aucune émission OpenAI, aucune reprise dans cette tranche. Le nombre d'observations est inchangé.

## I. DEV inchangé

http://127.0.0.1:3100, PID 64664, BUILD 7fHSPbwmOUWEk_J1Q5-hR, SHA de worktree 8b0dfb5c, /login 200. Aucun arrêt, aucune reconstruction.

## J. Diff local expurgé du launcher

Seul le chemin du worktree et le SHA source changent. Les secrets et le reste du script sont inchangés.

```
start-recette-ml5.sh
- cd worktree 785253fd7003
+ cd worktree 8b0dfb5cbd4b
- SFIA_SOURCE_SHA=785253fd7003b95af631248da6bdff6279b2e541
+ SFIA_SOURCE_SHA=8b0dfb5cbd4b069d944d62146cc70793e3342355

plist WorkingDirectory
- .../sfia-workspace-next-ml5-recette-build-785253fd7003/.../web
+ .../sfia-workspace-next-ml5-recette-build-8b0dfb5cbd4b/.../web
```

Sauvegardes : start-recette-ml5.sh.20261129T030500Z.pre-8b0dfb5c.bak et le plist du même suffixe.

## K. Réserves

- Anomalie 04 OPEN. La mise à disposition ne constitue pas la preuve LIVE du correctif.
- COG-REC-01 OPEN. Anomalies 01, 02, 03 et 05 OPEN.
- AtelierFlux SUSPENDED. USER QUALIFICATION SUSPENDED. Aucun rejeu T08 ou T08 bis. Aucun appel Nora.
- modelApplied historique reste UNVERIFIED.
- La mémoire d'environnement du processus n'est pas observable par ps. La lane runtime l'est par l'API d'auth.
- Les anciens agents ml3, ml4 et ux003 restent activés et échouent en EX_CONFIG. Ils n'ont pas pris le port.
- R-REC-BOOT-01 inchangé : le drapeau 0 bloque l'avis différé, pas toute reprise de restitution.
- R-REC-LOG-01 : b.mask non reproduit dans le journal de ce démarrage.
- La pointe documentaire distante diffère de 8712bc. Le dossier mandaté a été lu à 8712bc.
- CI NOT TRIGGERED n'est pas CI PASS. Aucun workflow modifié. Aucune PR, aucun merge, aucune release.
- R5 IN PROGRESS. ML5 OPEN. Livraison 1 NOT ACCEPTED. Gate C OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Instruction ChatGPT

Avant toute réponse à Morris, consulter ce Review Handoff distant sur sfia/review-handoff, fichier sfia-review-handoff/latest-chatgpt-review.md.

Vérifier le SHA réellement déployé 8b0dfb5cbd4b069d944d62146cc70793e3342355, le build 3QKnXWGGzkc-Q-ImVzpn8, les empreintes AtelierFlux, l'isolation DEV/RECETTE, les réserves et l'absence d'émission au démarrage. Ne pas confondre cette mise à disposition technique avec une recette métier acceptée.
