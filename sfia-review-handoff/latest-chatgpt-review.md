# Review Pack FULL — promotion RECETTE du candidat 33c4cb39

- Date : 2026-12-12 21:38 Europe/Paris
- Cycle : 11 — Déploiement / release
- Profil : Critical
- Typologie : RUN — mise à disposition RECETTE
- GO Morris : réception DEV de 33c4cb39 et promotion RECETTE. Aucune qualification métier.
- Branche projet : fix/next-governed-realization
- HEAD avant et après : 33c4cb396523defa52de4ac1e1b2e4cd33638304
- Distant projet : identique. Aucun commit ni push projet.
- Base main : c2fd6f0551ae396d07a6e1d108a7b906b1702a43
- Avance : 47 commits, 0 de retard
- Arbre web : 3c3ccbbf40ecf408cd6a059416245fe535605639
- Version : 0.0.0-dev. NO RELEASE. STABLE NOT AVAILABLE.
- Diff produit : N/A

## Git Truth

Workspace DEV `/Users/morris/Projects/sfia-wt-next-governed-realization`. Branche `fix/next-governed-realization`. `git status` : uniquement `?? .tmp-sfia-review/`. Index vide. Le candidat servi est le SHA distant figé, pas le contenu mutable d'un autre checkout.

## Lanes

| | Avant | Après |
|---|---|---|
| DEV | PID 64071, 127.0.0.1:3100, cwd worktree projet, next dev | identique, PID 64071 |
| RECETTE | PID 87118, 127.0.0.1:3200, cwd simplification-20261212, SHA d7ee47c5, BUILD ZXv-czGJ0corKYJr7uemN | PID 99001, même adresse, cwd finalization-20261212, SHA 33c4cb39, BUILD kaMb7HMwVkTSmHPAwUC6M |

Aucune tentative DISPATCHED. Dix exécutions Cursor : PREPARED 1, CANCELLED 3, COMPLETED 6. Le PREPARED n'était pas un run en cours.

## Sauvegarde

Fichier : `/Users/morris/Projects/sfia-recette-backups/ml5-20261212T203139Z-pre-33c4cb39-from-d7ee47c5.dump`

- Date archive : 2026-12-12 20:31:39 UTC
- Format : custom pg_dump, gzip
- Taille : 2 675 988 octets
- SHA-256 : `69ecb4acb23113731789019231fd70c80bab5fda94060daece743d3a7d9a80f8`
- Lisibilité : `pg_restore -l` dans `sfia-next-recette-pg`, 403 entrées TOC
- Restauration DB : NOT RUN. Elle exigerait un GO Morris distinct.

## Données, avant et après

Base `sfia_next_recette_ml4`, hôte `127.0.0.1:5434`, conteneur `sfia-next-recette-pg`. Schéma code `032_human_expression_anchor`. Colonne `human_decisions.human_expression_anchor` présente. Diff schéma et lockfile entre d7ee47c5 et 33c4cb39 : vide. Aucune migration.

| Table | Avant | Après |
|---|---:|---:|
| effect_attempts | 18 | 18 |
| technical_contracts | 16 | 16 |
| human_decisions | 33 | 33 |
| realization_qualifications | 5 | 5 |
| realization_handoffs | 6 | 6 |
| projects | 34 | 34 |
| conversations | 205 | 205 |

Les dix empreintes SHA-256 des `result_json` Cursor sont identiques avant et après, préfixes :

- efx_9ef1f9c5 COMPLETED 8f91a67ed0b20c3e
- efx_e16e46eb COMPLETED 68bfe7cdbafb082b
- efx_92ecea77 COMPLETED 8c25d34fc85f6758
- efx_39ad4b2b COMPLETED 300b1912d1583007
- efx_4b0c0345 COMPLETED 05cd2611935f662b
- efx_3bc4d781 COMPLETED fa936b044958f002
- efx_6af02a98 PREPARED 87fad9c1e97cf810

Contrats Procura toujours DRAFT : V1 tctr_cb5d9880 empreinte 9be8efbcc3dfa6f4, V2 tctr_cc0e5b03 empreinte d3f18f2c8d434f17. Aucune réécriture.

## Build et bascule

Worktree détaché `/Users/morris/Projects/sfia-wt-next-recette-finalization-20261212`, HEAD 33c4cb39, arbre web 3c3ccbbf. `node_modules` copié depuis DEV : le lockfile est identique (`2efc1f16`). `next build` avec la configuration RECETTE, `STUDIO_DEV_TEST_LOGIN=0`. BUILD_ID `kaMb7HMwVkTSmHPAwUC6M`.

L'ancien worktree et son build `ZXv-czGJ0corKYJr7uemN` sont conservés.

Fichiers de lancement sauvegardés avant remplacement :

- `/Users/morris/Projects/sfia-recette-backups/start-recette-ml5.sh.pre-33c4cb39`
- `/Users/morris/Projects/sfia-recette-backups/com.sfia.studio.next.recette.ml4d-ux004.plist.pre-33c4cb39`

Le script et le `WorkingDirectory` du LaunchAgent `com.sfia.studio.next.recette.ml4d-ux004` pointent le nouveau worktree. `SFIA_SOURCE_SHA=33c4cb396523defa52de4ac1e1b2e4cd33638304`. Agent rechargé par bootout puis bootstrap. Aucun second agent.

Script servi, intégral :

```bash
#!/bin/bash
set -euo pipefail
cd "/Users/morris/Projects/sfia-wt-next-recette-finalization-20261212/projects/sfia-studio-next/web"
set -a
source "$HOME/.config/sfia-studio-next/recette/.env.local"
set +a
export STUDIO_LANE=RECETTE STUDIO_PORT=3200 NODE_ENV=production PORT=3200 HOSTNAME=127.0.0.1
export SFIA_SOURCE_SHA=33c4cb396523defa52de4ac1e1b2e4cd33638304
export STUDIO_DEV_TEST_LOGIN=0
export STUDIO_DEV_AUTO_SESSION=0
export SFIA_BOOT_DEFER_NORA=0
unset STUDIO_FORCE_NORA_FIXTURE SFIA_DICTATION_SUBSTITUTED STUDIO_E2E STUDIO_VISUAL_REFERENCE || true
export SFIA_ADMIN_USAGE_COLLECTOR=0
export SFIA_BUILD_ID=$(cat .next/BUILD_ID 2>/dev/null || true)
if [[ -n "${SFIA_CURSOR_WORKSPACE_ROOT:-}" ]]; then
  mkdir -p "${SFIA_CURSOR_WORKSPACE_ROOT}"
  chmod 700 "${SFIA_CURSOR_WORKSPACE_ROOT}"
fi
echo "SFIA_CURSOR_WORKSPACE_ROOT=${SFIA_CURSOR_WORKSPACE_ROOT:-unset}"
exec npx next start -H 127.0.0.1 -p 3200
```

Seul changement du plist : `WorkingDirectory` vers le répertoire web du nouveau worktree.

## Runtime observé

- PID 99001
- CWD : web du worktree finalization-20261212
- URL : http://127.0.0.1:3200
- next start, Ready in 343 ms
- Journal : `SFIA_EFFECTIVE_MODE cursor=LIVE github=REAL lane=RECETTE startupHold=historical` et `SFIA_DEV_STARTUP_HOLD off`
- Workspace Cursor : `/Users/morris/.config/sfia-studio-next/recette/workspaces/cursor`
- Modèle configuré : composer-2.5
- STUDIO_DEV_TEST_LOGIN=0
- SFIA_AUTONOMOUS_NORA_AVIS=1
- SFIA_REALIZATION_ANALYSIS_LIVE=1
- SFIA_BOOT_DEFER_NORA=0
- STUDIO_GITHUB_PROVIDER=real
- SFIA_CURSOR_EFFECT_MODE=LIVE

Configuration LIVE n'est pas une réalisation LIVE réussie sur ce candidat. Aucun dispatch Cursor ni appel Nora métier dans ce cycle.

## Smoke

- GET /login : 200
- GET /api/portfolio sans session : 401
- AUTHENTICATED BROWSER NOT RUN
- Les 67 tests du correctif précédent sont une preuve d'entrée. Ils n'ont pas été rejoués ici.

## Rollback

Disponible. Non exécuté.

1. Restaurer `start-recette-ml5.sh.pre-33c4cb39` vers `~/.local/share/sfia-studio-next/bin/start-recette-ml5.sh`.
2. Restaurer `com.sfia.studio.next.recette.ml4d-ux004.plist.pre-33c4cb39` vers `~/Library/LaunchAgents/`.
3. `launchctl bootout gui/$UID/com.sfia.studio.next.recette.ml4d-ux004` puis `launchctl bootstrap` du plist restauré.
4. Vérifier le cwd de l'ancien worktree, SHA d7ee47c5, BUILD ZXv-czGJ0corKYJr7uemN, /login 200.
5. Ne pas restaurer la base. Cette restauration n'est pas incluse.

## Manifeste ENV-01

- delivery_id : recette-ml5-33c4cb39-20261212T203139Z
- Date : 2026-12-12 21:38 Europe/Paris
- Lane : RECETTE
- Dépôt : mcleland147/sfia-workspace
- Branche : fix/next-governed-realization
- Base : c2fd6f0551ae396d07a6e1d108a7b906b1702a43
- SHA : 33c4cb396523defa52de4ac1e1b2e4cd33638304
- Arbre web : 3c3ccbbf40ecf408cd6a059416245fe535605639
- BUILD_ID servi : kaMb7HMwVkTSmHPAwUC6M
- Version technique : 0.0.0-dev
- Version candidate : 33c4cb39
- Dernière STABLE : NOT AVAILABLE
- Release tag : N/A
- NO RELEASE
- Adresse : http://127.0.0.1:3200
- Schéma : 032_human_expression_anchor
- Données : base existante conservée, comptages et empreintes inchangés
- Modes : Nora LIVE, GitHub REAL, Cursor LIVE
- Isolation : ports, bases 5433/5434 et worktrees distincts. L'isolation des cookies entre 3100 et 3200 n'est pas prouvée.
- Sauvegarde : chemin, taille et SHA-256 ci-dessus
- Smoke : /login 200, /api/portfolio 401
- GO : promotion RECETTE uniquement
- Rollback runtime : disponible, NOT RUN
- Restauration DB : NOT RUN
- Réception RECETTE : en attente

## Entrée proposée pour delivery-history.md

Non commitée, pour ne pas changer le SHA livré.

RECETTE sert 33c4cb396523defa52de4ac1e1b2e4cd33638304, arbre web 3c3ccbbf40ecf408cd6a059416245fe535605639, BUILD_ID kaMb7HMwVkTSmHPAwUC6M, port 3200, PID 99001, schéma 032. Sauvegarde ml5-20261212T203139Z, SHA-256 69ecb4acb23113731789019231fd70c80bab5fda94060daece743d3a7d9a80f8. Retour arrière vers d7ee47c5 / ZXv-czGJ0corKYJr7uemN disponible, non exécuté. DEV 3100 inchangé. NO RELEASE. NOT ADOPTED.

## Fake / Real

Preuve réelle : processus, build, SHA, base, sauvegarde, smoke HTTP. Preuve fonctionnelle LIVE du nouveau candidat : NOT RUN. DETERMINISTIC PROVEN du correctif précédent n'est pas READY FOR REAL.

## Git Review Index

- Branche projet : fix/next-governed-realization
- HEAD initial et final : 33c4cb39
- Diff produit : N/A
- Fichiers hors dépôt : script de lancement et plist, contenus ci-dessus
- Created files full content : yes pour le script
- Modified sections complete : yes, WorkingDirectory du plist
- Useful diff included : yes
- Synthesis only : no
- Review pack verdict : complete

## Verdict

N05–N06 RECETTE CANDIDATE PROMOTED — SOURCE AND BUILD IDENTIFIED — HISTORICAL DATA PRESERVED — DEV UNCHANGED — ROLLBACK AVAILABLE — READY FOR MORRIS FUNCTIONAL QUALIFICATION

N06 RECEPTION NOT GRANTED. RECETTE ACCEPTED non prononcé. NO RELEASE. NOT ADOPTED.
