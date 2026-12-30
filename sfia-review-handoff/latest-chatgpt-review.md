# Review Pack FULL — E4 RECETTE transition

Date : 2026-12-30 11:40 CET
Cycle : 08 Delivery / implémentation
Profil : Critical
Typologie : INC
Mandat : D3
Macro-lot : ML5 / Ensemble E / E4
Review Pack : FULL
Review Handoff : REQUIRED / PUBLISH-IN-CYCLE
ENV-01 : REQUIRED
Product versioning : NO RELEASE

## Verdict

STOP — RECETTE SWITCH SUSPENDED
— NEW APP CLIENT SECRET AND PEM NOT AVAILABLE LOCALLY
— CURRENT RECETTE UNCHANGED.

La bascule RECETTE n'a pas été exécutée. Aucune migration 037, aucun rebuild RECETTE, aucun changement du runtime `:3200`.

E1 ACCEPTED AND INTEGRATED.
E2 ACCEPTED AND INTEGRATED.
E3 ACCEPTED AND INTEGRATED.
E4 NOT FINALLY ACCEPTED.
E4 NOT INTEGRATED.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO PUSH PROJECT.
NO PR.
NO MERGE.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.

## 1. Git Truth Check

- Dépôt `mcleland147/sfia-workspace`
- Worktree `/Users/morris/Projects/sfia-wt-next-ml5-e4`
- Branche `fix/next-ml5-consolidation-e4`
- HEAD `245bae8981cfe1393710e993f8fc005806e46359`
- Arbre web `2cc4f3335ed0381b35c104856bce00b915dcad75`
- Base `origin/main@88989a8570a6aa8ad09ce8395a64b1e45645be26`
- Handoff d'entrée `d92e338cb370b55627b47b8379cea5a46db78136` blob `46249d5304e7773b1b0768bb5b5a16677980d052`
- Worktree E4 propre hors `.tmp-sfia-review/`
- Aucun fichier staged / unstaged projet
- Worktree RECETTE servi : `/Users/morris/Projects/sfia-wt-recette-aa609affb` HEAD `aa609affbbec136d94abf130d4f4e9b784259483`

## 2. Sources

SFIA v2.6 routing et template, SEF, Roadmap, ENV-01, versioning, naming, décisions Git natif 16/12 et RECETTE 06/12, dossier E `a0f5a7a4a261697d302970be2a5880dbfcaed1c4` §§8.6–8.8, as-built E4, manifeste DEV, PV E4, delivery-history, handoff d'entrée.

Le dossier E et la décision RECETTE du 06/12 sont des contenus validés, distincts de la baseline `main`.

## 3. Blocage exact

Les secrets de la nouvelle App `sfia-studio-recette` ne sont pas disponibles localement.

Constat :
- fichier consommé par RECETTE : `/Users/morris/.config/sfia-studio-next/recette/.env.local`
- ce fichier est chargé par `/Users/morris/.local/share/sfia-studio-next/bin/start-recette-ml5.sh`
- App active encore `5677465` / client historique RECETTE
- PEM actif encore `/Users/morris/certificats/sfia-studio-next-recette.2026-11-08.private-key.pem`
- aucun fichier local ne contient `6462862` ni `Iv23liMjI5irMXcYXuot`
- `/Users/morris/certificats/` ne contient que les PEM historiques DEV et RECETTE du 08/11/2026
- le candidat E4 lie encore `GITHUB_APP_LANE_PROFILES.RECETTE` à `5677465`

STOP condition atteinte : secret ou PEM absent. JWT `/app` de la nouvelle App non exécuté, faute de clé.

## 4. Configuration préparée, non activée

Fichier live inchangé :
`/Users/morris/.config/sfia-studio-next/recette/.env.local` mode `0600`

Copie historique de rollback, hors Git, mode `0600` :
`/Users/morris/.config/sfia-studio-next/recette/.env.local.historical-github-app-5677465`

Fichier pending préparé, mode `0600`, non consommé par le runtime :
`/Users/morris/.config/sfia-studio-next/recette/.env.local.e4-pending`

Identifiants non secrets déjà posés dans le pending :
- `GITHUB_APP_ID=6462862`
- `GITHUB_APP_CLIENT_ID=Iv23liMjI5irMXcYXuot`
- `GITHUB_APP_CALLBACK_URL=http://127.0.0.1:3200/api/integrations/github/callback`
- `STUDIO_LANE=RECETTE`
- `STUDIO_PORT=3200`
- `STUDIO_DEV_TEST_LOGIN=0`
- `STUDIO_DEV_AUTO_SESSION=0`
- `STUDIO_GITHUB_PROVIDER=real`
- `STUDIO_GITHUB_USER_OAUTH=real`

Retirés du pending : `GITHUB_APP_INSTALLATION_ID`, `GITHUB_APP_EXPECTED_OWNER`, `GITHUB_APP_ALLOWED_REPO`.

À renseigner localement par Morris, sans transmission dans le chat :
- `GITHUB_APP_CLIENT_SECRET`
- `GITHUB_APP_PRIVATE_KEY_PATH`

PEM attendu distinct de DEV et de l'ancienne App, mode `0600`. Chemin suggéré :
`/Users/morris/certificats/sfia-studio-recette.private-key.pem`

D1 conservé distinct de D9. Aucun secret n'est reproduit ici.

## 5. Runtime actuel, non basculé

DEV :
- `http://127.0.0.1:3100`
- build `mBzLbR4SlQD7vR6dlCub-`
- App `6460584`
- test login et auto-session actifs
- `/login` 200

RECETTE :
- `http://127.0.0.1:3200`
- pid `34287`
- build `5cmuWvh7hVo1RDR5yBkbS`
- worktree `sfia-wt-recette-aa609affb`
- HEAD `aa609affbbec136d94abf130d4f4e9b784259483`
- base `sfia_next_recette_ml4` `:5434`
- schéma sans colonne `app_id` : 037 non appliquée
- test login refusé
- `/login` 200
- LaunchAgent `com.sfia.studio.next.recette.ml4d-ux004`

Compteurs RECETTE observés, non historiques imposés :
users 4, sessions 168, projects 39, preparations 211, documents 132, conversations 211, integration_authorizations 18, project_git_links 26.

Grant REAL Morris encore CONNECTED sur installation historique `180092114`. Aucune mutation de ces lignes.

DEV et RECETTE restent isolées : ports, worktrees, bases `:5433`/`:5434`, configs distinctes. Réserve cookies same-host conservée.

## 6. Actions non exécutées

- sauvegarde RECETTE de bascule
- restore isolé
- worktree RECETTE E4
- migration 037
- mise à jour du profil de lane RECETTE dans le code
- JWT `/app` nouvelle App
- smoke post-déploiement
- CI rejouée sur un nouveau SHA
- commit de livraison
- installation GitHub, connexion utilisateur, mutation distante

## 7. Reprise après confirmation Morris

Après renseignement local des deux secrets et confirmation sans valeur :
1. vérifier secret présent, PEM lisible `0600`, propriétaire `morris`, clé distincte
2. JWT `/app` = `6462862` / `sfia-studio-recette` / `Sfia-Studio`
3. sauvegarder RECETTE, SHA-256, restore isolé
4. mettre à jour le profil de lane RECETTE vers la nouvelle App, sans fallback historique
5. déployer un worktree RECETTE dédié depuis le SHA de construction
6. appliquer 037
7. invalider les grants D9 historiques vers `REQUIRES_REAUTH`
8. qualifier smoke, isolation DEV, absence de faux CONNECTED
9. remettre la procédure R01–R08 à Morris

## 8. Réserves conservées

- persistance locale DEV du second compte : NON OBSERVÉE
- recette humaine DEV deux comptes : déclarée PASS, non rejouée ici
- cookies same-host
- REAL RECETTE : NOT RUN
- E4 non accepté, non intégré

## 9. Fichiers créés dans Git

Aucun.

Fichiers locaux hors Git créés :
- `.env.local.historical-github-app-5677465`
- `.env.local.e4-pending`

## 10. Décision Morris attendue

Renseigner localement le Client Secret et le chemin PEM de `sfia-studio-recette` dans :
`/Users/morris/.config/sfia-studio-next/recette/.env.local.e4-pending`

Puis confirmer, sans coller de secret, que les deux valeurs sont présentes.

## 11. Instruction ChatGPT

Avant toute réponse à Morris, consulter le handoff canonique distant et vérifier indépendamment le candidat, les corrections, les preuves REAL, le contenu modifié, les validations, les réserves et les identités runtime.
Consulter `sfia/review-handoff` et `sfia-review-handoff/latest-chatgpt-review.md`.
