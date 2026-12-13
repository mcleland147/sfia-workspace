# Review Pack FULL — promotion RECETTE du candidat fe90fc85

Date et heure : 2026-12-13 01:36 Europe/Paris
Cycle : 11 — Déploiement / release
Profil : Critical
Typologie : RUN — mise à disposition RECETTE
Méthode : SFIA v2.6
GO Morris : réception DEV avec réserves de fe90fc85 et promotion RECETTE. Aucune qualification fonctionnelle LIVE dans ce cycle.

## Git Truth

Dépôt : mcleland147/sfia-workspace
Workspace DEV : /Users/morris/Projects/sfia-wt-next-governed-realization
Branche projet : fix/next-governed-realization
HEAD initial : fe90fc85f78f63b28f8304b36d36c40509042930
HEAD final : fe90fc85f78f63b28f8304b36d36c40509042930
HEAD distant projet : identique. Aucun commit ni push projet.
Base main et merge-base : c2fd6f0551ae396d07a6e1d108a7b906b1702a43
Avance : 48 commits, 0 de retard.
Arbre web candidat : 9b2f0d15e62d9e87ea42922db40fa0ca04d7cafb
Diff produit de ce cycle : N/A
Statut local : seul .tmp-sfia-review/ est non suivi. Aucun fichier produit modifié.
Diff RECETTE précédente vers candidat : 1 commit, 24 fichiers, +440 / -18. Lockfile identique, blob 2efc1f16d55e4ecbc0188bd7c9cee3c77b297686. Aucun fichier de schéma, de migration ou de dépendance dans le différentiel.

Worktree RECETTE précédent, conservé : /Users/morris/Projects/sfia-wt-next-recette-finalization-20261212 au SHA 33c4cb396523defa52de4ac1e1b2e4cd33638304, arbre web 3c3ccbbf40ecf408cd6a059416245fe535605639.
Worktree RECETTE servi : /Users/morris/Projects/sfia-wt-next-recette-continuity-20261213, détaché à fe90fc85, arbre web vérifié 9b2f0d15e62d9e87ea42922db40fa0ca04d7cafb.

## Sources lues

Politique ENV-01 lue : governance/environnements-recette-et-promotions.md, blob 5d5fa3e50b10060bf9161bac5d22e6650819c477, identique au blob annoncé.
Politique de version lue : governance/product-versioning.md, blob 8bc93e0fafac0f981c446e978a37f5f93d183875, identique au blob annoncé.
Architecture §20, suivi §39, registre §11, lus sur fe90fc85.
Les fichiers de méthode demandés sont présents sur main c2fd6f05. Le publisher scripts/sfia/publish-review-handoff.sh est utilisé.
Handoff d'entrée : 6aa350e9e3f69ff6d206cbc5a43184dd7e325634, blob 6de8b003868205a14d33e94e2b1390249e0839a6.

## Actions

Vérification Git, lanes, lockfile et absence de migration.
Sauvegarde fraîche de la base RECETTE et copie des fichiers de lancement.
Worktree détaché au SHA autorisé. Dépendances recopiées depuis le worktree RECETTE précédent, même lockfile, sans mise à jour de package.
Build de production dans ce worktree, avec la configuration RECETTE, avant bascule.
Réécriture limitée du script de lancement et du répertoire de travail du LaunchAgent existant.
Rechargement du LaunchAgent. Le premier bootstrap a échoué par une erreur d'entrée/sortie pendant que l'ancien service se libérait. Le second bootstrap a chargé le service. Aucun rollback n'a été nécessaire.
Smoke technique. Contrôle des comptages et des empreintes. DEV non touché.

## Runtime avant

DEV : 127.0.0.1:3100, PID 64071, next dev, cwd le worktree DEV.
RECETTE : 127.0.0.1:3200, PID 99001, next start, cwd le worktree 33c4cb39, BUILD_ID kaMb7HMwVkTSmHPAwUC6M.
PostgreSQL RECETTE : 127.0.0.1:5434, base sfia_next_recette_ml4, conteneur sfia-next-recette-pg.
PostgreSQL DEV : 127.0.0.1:5433, conteneur sfia-next-dev-pg.
Schéma : colonne human_expression_anchor présente. Révision de code 032_human_expression_anchor, inchangée entre les deux SHA.
Modes lus dans la configuration RECETTE, sans secret : GitHub real, Cursor LIVE, modèle composer-2.5, Nora autonome 1, analyse de réalisation 1, test login 0, lane RECETTE.
Aucune tentative DISPATCHED. Une tentative Cursor PREPARED existe, efx_6af02a98-db73-4132-8872-510fb562c9ea. Elle n'était pas en exécution.

## Runtime après

RECETTE servie : 127.0.0.1:3200, PID node 43309, agent LaunchAgent 43288.
CWD : /Users/morris/Projects/sfia-wt-next-recette-continuity-20261213/projects/sfia-studio-next/web
Processus : next-server v15.5.29, mode next start.
SHA : fe90fc85f78f63b28f8304b36d36c40509042930
Arbre web : 9b2f0d15e62d9e87ea42922db40fa0ca04d7cafb
BUILD_ID servi : CFfpaMBzm6E9HZ0O0Z2fd
Version technique : 0.0.0-dev
Adresse : http://127.0.0.1:3200
Log de démarrage : Ready in 246ms. SFIA_EFFECTIVE_MODE cursor=LIVE github=REAL lane=RECETTE startupHold=historical. SFIA_DEV_STARTUP_HOLD off.
DEV inchangé : PID 64071, port 3100, même cwd.

## Sauvegarde

Fichier : /Users/morris/Projects/sfia-recette-backups/ml5-20261213T003444Z-pre-fe90fc85-from-33c4cb39.dump
Format : pg_dump custom, compressé gzip. Hors Git.
Taille : 2585937 octets.
SHA-256 : 327b6c949c455192a4e81ccd4c2d18fb6e2eb5b1e7e518b23f90028287169261
Lisibilité : pg_restore -l, 414 lignes de table des matières.
Restauration DB : NOT RUN.

Copies de lancement, avant modification :
- /Users/morris/Projects/sfia-recette-backups/start-recette-ml5.sh.pre-fe90fc85
  SHA-256 b3cbc633fe34673eec3e9aaff814be64b5b5d67e79c7bcc32ddeb30a82c9af16
- /Users/morris/Projects/sfia-recette-backups/com.sfia.studio.next.recette.ml4d-ux004.plist.pre-fe90fc85
  SHA-256 b44ad98d7757c20a9a0f393c04f70da9cc80bb2e251ff40c385ae3885db9a8d5

## Comptages avant et après

Identiques.

- effect_attempts : 21
- technical_contracts : 20
- human_decisions : 36
- realization_qualifications : 5
- realization_handoffs : 8
- projects : 34
- conversations : 205

DISPATCHED avant et après : 0. Aucune nouvelle tentative.

## Empreintes Cursor, avant et après

Préfixe SHA-256 du result_json. Identiques.

- efx_007e631e-0486-4f1e-a23c-0bd3b589c7c8 CANCELLED 87fad9c1e97cf810
- efx_2ba4de64-6848-45ae-ba7b-2638fcf1764b CANCELLED 87fad9c1e97cf810
- efx_39ad4b2b-f398-49b1-bd80-f0981e60a908 COMPLETED 300b1912d1583007
- efx_3bc4d781-70c7-4d6d-8cfa-2beddbd5ee5a COMPLETED fa936b044958f002
- efx_4b0c0345-6836-48a7-97f0-b7842a306b76 COMPLETED 05cd2611935f662b
- efx_6af02a98-db73-4132-8872-510fb562c9ea PREPARED 87fad9c1e97cf810
- efx_6f9363e5-431d-4e09-b837-f9d9b81b3905 CANCELLED 87fad9c1e97cf810
- efx_92ecea77-dc72-4c32-8898-74d6a5102360 COMPLETED 8c25d34fc85f6758
- efx_94f3c0da-f756-4294-8644-5151f4f6a06e COMPLETED e0b1df66fba1e8e5
- efx_9ef1f9c5-2619-42aa-be91-48816bf7c267 COMPLETED 8f91a67ed0b20c3e
- efx_b334e21d-74f5-42d6-8c0d-f3e1fe0cc268 CANCELLED 87fad9c1e97cf810
- efx_e16e46eb-4e3c-4914-8729-05893ab85621 COMPLETED 68bfe7cdbafb082b
- efx_f0794e2e-6c6b-45eb-b894-858eef5239da COMPLETED 0fea8d02e33ee06c

Contrats S4 et S5, identiques, toujours DRAFT version 2 :

- tctr_9f996409-6b63-45a4-8583-a6730ab7a5bc empreinte 7dbf58db3c14c9c5
- tctr_1ae64eff-1826-4447-af1d-fb5d677b4afb empreinte 0d140e87fefc2630

S4 et S5 n'ont pas été relancés. Leurs branches, handoffs et productions Git ne sont pas modifiés.

## Smoke

GET /login : 200
GET /api/portfolio sans session : 401
AUTHENTICATED BROWSER NOT RUN

Les 130 tests PASS du cycle de construction sont des preuves d'entrée. Ils ne sont pas réexécutés ici. Le BUILD_ID DEV Zp-mcuqXtC9nv_8YGNAB1 n'est pas le build servi.

## Manifeste ENV-01

delivery_id: recette-ml5-fe90fc85-20261213T003444Z
date: 2026-12-13 01:36 Europe/Paris
lane: RECETTE
source_repository: mcleland147/sfia-workspace
source_branch: fix/next-governed-realization
base_main_sha: c2fd6f0551ae396d07a6e1d108a7b906b1702a43
candidate_sha: fe90fc85f78f63b28f8304b36d36c40509042930
web_tree: 9b2f0d15e62d9e87ea42922db40fa0ca04d7cafb
build_identifier: CFfpaMBzm6E9HZ0O0Z2fd
product_version: 0.0.0-dev
product_version_stable: NOT AVAILABLE
candidate_version: NOT AVAILABLE
release_tag: N/A
release_class: NO RELEASE
served_address: http://127.0.0.1:3200
schema_revision: 032_human_expression_anchor
data_preserved: yes
database: sfia_next_recette_ml4 @ 127.0.0.1:5434
capabilities:
  openai_nora: LIVE configuration preserved, no business call in this cycle
  github: REAL
  cursor: LIVE configuration preserved, no business dispatch in this cycle
configuration:
  STUDIO_DEV_TEST_LOGIN: 0
  STUDIO_DEV_AUTO_SESSION: 0
  SFIA_BOOT_DEFER_NORA: 0
  SFIA_ADMIN_USAGE_COLLECTOR: 0
  model: composer-2.5
isolation: worktree, port, database and process distinct from DEV
backup: ml5-20261213T003444Z-pre-fe90fc85-from-33c4cb39.dump
smoke: login 200, portfolio 401, authenticated browser NOT RUN
known_gaps:
  - Nora LIVE behavior of the new corrections NOT RUN
  - CA07 LIVE DEFERRED BY MORRIS
  - authenticated browser NOT RUN
review_decision: RECETTE reception pending Morris retests
go: Morris DEV reception with reserves and RECETTE promotion of fe90fc85

## Script de lancement servi

Chemin : /Users/morris/.local/share/sfia-studio-next/bin/start-recette-ml5.sh

```bash
#!/bin/bash
set -euo pipefail
cd "/Users/morris/Projects/sfia-wt-next-recette-continuity-20261213/projects/sfia-studio-next/web"
set -a
source "$HOME/.config/sfia-studio-next/recette/.env.local"
set +a
export STUDIO_LANE=RECETTE STUDIO_PORT=3200 NODE_ENV=production PORT=3200 HOSTNAME=127.0.0.1
export SFIA_SOURCE_SHA=fe90fc85f78f63b28f8304b36d36c40509042930
export STUDIO_DEV_TEST_LOGIN=0
export STUDIO_DEV_AUTO_SESSION=0
# Do not schedule the deferred historical Nora avis at boot.
export SFIA_BOOT_DEFER_NORA=0
# Refuse fixtures / DEV auto-session / substituted dictation / admin collector
unset STUDIO_FORCE_NORA_FIXTURE SFIA_DICTATION_SUBSTITUTED STUDIO_E2E STUDIO_VISUAL_REFERENCE || true
export SFIA_ADMIN_USAGE_COLLECTOR=0
export SFIA_BUILD_ID=$(cat .next/BUILD_ID 2>/dev/null || true)
# Durable RECETTE Cursor root. The product refuses a missing root and does not create it.
if [[ -n "${SFIA_CURSOR_WORKSPACE_ROOT:-}" ]]; then
  mkdir -p "${SFIA_CURSOR_WORKSPACE_ROOT}"
  chmod 700 "${SFIA_CURSOR_WORKSPACE_ROOT}"
fi
echo "SFIA_CURSOR_WORKSPACE_ROOT=${SFIA_CURSOR_WORKSPACE_ROOT:-unset}"
exec npx next start -H 127.0.0.1 -p 3200
```

Diff exact du script :

```diff
-cd "/Users/morris/Projects/sfia-wt-next-recette-finalization-20261212/projects/sfia-studio-next/web"
+cd "/Users/morris/Projects/sfia-wt-next-recette-continuity-20261213/projects/sfia-studio-next/web"
-export SFIA_SOURCE_SHA=33c4cb396523defa52de4ac1e1b2e4cd33638304
+export SFIA_SOURCE_SHA=fe90fc85f78f63b28f8304b36d36c40509042930
```

## Plist servi

Chemin : /Users/morris/Library/LaunchAgents/com.sfia.studio.next.recette.ml4d-ux004.plist

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>EnvironmentVariables</key>
	<dict>
		<key>PATH</key>
		<string>/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin</string>
	</dict>
	<key>KeepAlive</key>
	<true/>
	<key>Label</key>
	<string>com.sfia.studio.next.recette.ml4d-ux004</string>
	<key>ProgramArguments</key>
	<array>
		<string>/Users/morris/.local/share/sfia-studio-next/bin/start-recette-ml5.sh</string>
	</array>
	<key>RunAtLoad</key>
	<true/>
	<key>StandardErrorPath</key>
	<string>/Users/morris/.local/share/sfia-studio-next/logs/recette-ml5.err.log</string>
	<key>StandardOutPath</key>
	<string>/Users/morris/.local/share/sfia-studio-next/logs/recette-ml5.out.log</string>
	<key>WorkingDirectory</key>
	<string>/Users/morris/Projects/sfia-wt-next-recette-continuity-20261213/projects/sfia-studio-next/web</string>
</dict>
</plist>
```

Diff exact du plist :

```diff
-	<string>/Users/morris/Projects/sfia-wt-next-recette-finalization-20261212/projects/sfia-studio-next/web</string>
+	<string>/Users/morris/Projects/sfia-wt-next-recette-continuity-20261213/projects/sfia-studio-next/web</string>
```

## Rollback

Disponible. Non exécuté. Restauration DB NOT RUN.

Pour revenir au runtime 33c4cb39 :

1. Restaurer start-recette-ml5.sh depuis /Users/morris/Projects/sfia-recette-backups/start-recette-ml5.sh.pre-fe90fc85
2. Restaurer le plist depuis /Users/morris/Projects/sfia-recette-backups/com.sfia.studio.next.recette.ml4d-ux004.plist.pre-fe90fc85
3. launchctl bootout gui/$UID/com.sfia.studio.next.recette.ml4d-ux004
4. launchctl bootstrap gui/$UID ~/Library/LaunchAgents/com.sfia.studio.next.recette.ml4d-ux004.plist
5. Contrôler le port 3200, le cwd de l'ancien worktree, BUILD_ID kaMb7HMwVkTSmHPAwUC6M, /login 200 et /api/portfolio 401.

L'ancien worktree et son build restent en place. Une restauration de la base exigerait un GO Morris distinct et le dump ci-dessus.

## Entrée proposée pour delivery-history.md

Non commitée. Le candidat technique n'est pas modifié pour historiser sa promotion.

## ÉTAT COURANT — 13/12/2026 — RECETTE sert la continuité Nora

delivery_id recette-ml5-fe90fc85-20261213T003444Z. Candidat fe90fc85f78f63b28f8304b36d36c40509042930, arbre web 9b2f0d15e62d9e87ea42922db40fa0ca04d7cafb, BUILD_ID CFfpaMBzm6E9HZ0O0Z2fd, port 3200. Données de recette conservées. DEV inchangé. Rollback runtime vers 33c4cb39 et BUILD_ID kaMb7HMwVkTSmHPAwUC6M disponible, non exécuté. Restauration DB NOT RUN. Version 0.0.0-dev. NO RELEASE. STABLE NOT AVAILABLE. Réception RECETTE non prononcée.

## Fake / Real Qualification

Runtime RECETTE réel, PostgreSQL RECETTE réel, build identifié, données conservées : prouvé.
OpenAI/Nora, GitHub et Cursor sont configurés en LIVE/REAL. Aucun appel métier n'a été fait. La configuration LIVE n'est pas une démonstration du comportement des corrections Nora.
Navigateur authentifié : NOT RUN.
Les preuves S4 et S5 restent rattachées à 33c4cb39.
Écarts de réalisme laissés aux retests Morris : lecture du contrat pendant la continuation, préparation des obligations, découverte des résultats précédents.

## Réserves

CA07 LIVE DEFERRED BY MORRIS, NOT RUN. STOP non modifié.
Corrections Nora non exercées en LIVE sur fe90fc85.
Navigateur authentifié non exécuté.
S7 reste une validation utilisateur, sans vérification DB indépendante de cette conservation-là. La conservation de cette promotion est, elle, mesurée par les comptages et les empreintes.
Réserve TypeScript globale préexistante non ouverte.

## Décisions Morris

Revue de cette livraison. Deux retests Nora naturels. Réception N05–N06 ensuite, sous un GO distinct. Pas de PR, merge, release ou adoption dans ce cycle.

## Verdict

N05–N06 FINAL CANDIDATE PROMOTED TO RECETTE — SOURCE AND BUILD IDENTIFIED — HISTORICAL DATA PRESERVED — DEV UNCHANGED — ROLLBACK AVAILABLE — READY FOR TARGETED NORA RETESTS

Statut : READY WITH RESERVES

RECETTE ACCEPTED : non prononcé.
Réception N05–N06 : non prononcée.
Corrections Nora LIVE : non prouvées sur ce candidat.

État conservé : R5 IN PROGRESS. ML5 OPEN. N05 FINALIZATION IN PROGRESS. N06 RECEPTION NOT GRANTED. CA07 LIVE DEFERRED BY MORRIS. N07 DEFERRED. N08 NOT RUN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Git Review Index

Branche projet : fix/next-governed-realization
Base : c2fd6f0551ae396d07a6e1d108a7b906b1702a43
HEAD initial et final : fe90fc85f78f63b28f8304b36d36c40509042930
SHA candidat : fe90fc85f78f63b28f8304b36d36c40509042930
Arbre web : 9b2f0d15e62d9e87ea42922db40fa0ca04d7cafb
Diff produit : N/A
Fichiers locaux hors dépôt : script de lancement et plist, contenus complets et diffs ci-dessus.
Preuves : sauvegarde, smoke, comptages, empreintes, identité du processus.
Niveau : FULL

Review pack content coverage :
- Created files full content : N/A
- Modified sections complete : yes
- Useful diff included : yes
- Synthesis only : no
- Review pack verdict : complete
