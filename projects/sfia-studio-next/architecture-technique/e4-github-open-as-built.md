# E4 — Intégration GitHub ouverte as-built

Date : 30/12/2026. Statut : E4 ACCEPTED BY MORRIS WITH CARRIED RESERVES — R01-R07 ACCEPTED — R08 DEFERRED NOT RUN — INTEGRATION AUTHORIZED — CLOSURE PENDING MERGE.
Schéma 037. NO RELEASE.

## Architecture

D1 (Better Auth) et D9 (GitHub App user-to-server) restent distincts.
La registration d'App est liée à la lane. Les installations, propriétaires et dépôts sont découverts pour le Pilote courant.

DEV utilise l'App publique `sfia-studio-dev` (App ID `6460584`, Client ID `Iv23liXYkvr68U7B2mo9`, callback `:3100`).
RECETTE utilise l'App publique `sfia-studio-recette` (App ID `6462862`, Client ID `Iv23liMjI5irMXcYXuot`, callback `:3200`).

Le chemin nominal n'exige plus d'installation personnelle fixe, d'owner imposé, de dépôt sandbox ni d'allowlists READ/WRITE.
Les lectures et mutations produit utilisent le jeton utilisateur du Pilote. Un refus individuel n'est pas contourné par un jeton d'installation.

## Parcours

`Connecter GitHub` démarre l'OAuth D9 avec state à usage unique, liaison session/Pilote et PKCE.
Le callback ignore tout `installation_id` navigateur.
S'il n'existe aucune installation accessible, le statut est `INSTALLATION_REQUIRED`, jamais `CONNECTED`.
La Setup URL DEV est `http://127.0.0.1:3100/api/integrations/github/setup`. La Setup URL RECETTE est `http://127.0.0.1:3200/api/integrations/github/setup`. Elles sont distinctes du callback OAuth. Elles ignorent `installation_id` et ne constituent pas une preuve d'autorité. Sans session, elles renvoient vers `/login`.
Après retour Setup URL (`setup=1`), Studio actualise automatiquement les accès via `POST /api/integrations/github/refresh`, service canonique existant. Le bouton `Actualiser les accès` reste disponible.
Le bouton `Plus tard` est retiré de Paramètres / Intégrations. L'intégration GitHub reste facultative.

## Activation DEV — 30/12/2026

Morris a déclaré le Client Secret et le chemin PEM renseignés. Contrôles locaux : secret présent, PEM lisible et valide, JWT `/app` = `6460584` / `sfia-studio-dev` / `Sfia-Studio`. DEV redémarré. `Connecter GitHub` ouvre l'OAuth GitHub du Client ID `Iv23liXYkvr68U7B2mo9`.

## Recette humaine REAL — 30/12/2026

Morris a déclaré PASS les essais des deux comptes. Voir `validation-qualite/recettes/recette-e4-github-20261230.md`.
Traces locales observées pour le compte Morris uniquement. Persistance locale du second compte : NON OBSERVÉE.

## Transition

La migration `037_github_open_integration` ajoute `integration_authorizations.app_id`.
Un jeton REAL sans App ID, ou lié à une ancienne App (`5670639` en DEV, `5677465` en RECETTE), passe en `REQUIRES_REAUTH`.
Le patrimoine Studio (projets, documents, conversations, preuves) est conservé.
Les fixtures SCRIPTED restent séparées.

## Réserves

Persistance locale du second compte Ludovic non observée dans `sfia_next_dev`.
Réglages GitHub.com hors identité `/app` : déclarés par Morris, NON OBSERVÉS directement ici, sauf JWT `/app`.
Redirect on update : déclaré activé et validé par Morris.
OAuth during installation : configuration existante conservée, NON OBSERVÉE directement dans ce cycle.
Variables historiques `GITHUB_APP_INSTALLATION_ID`, `GITHUB_APP_EXPECTED_OWNER` et `GITHUB_APP_ALLOWED_REPO` retirées de la configuration DEV active. `installationPinned=false`.
Fichier PEM local en mode `0600`, propriétaire `morris`.

## Transition RECETTE — 30/12/2026

Morris a déclaré le Client Secret et le chemin PEM renseignés. Contrôles locaux : secret présent, PEM lisible et valide, JWT `/app` = `6462862` / `sfia-studio-recette` / `Sfia-Studio`.
RECETTE redéployée sur `http://127.0.0.1:3200`, worktree `sfia-wt-recette-34245c95a`, build `07DjrE49_JJ7dGhEulDjb`.
Le grant REAL historique de `mcleland147` est passé en `REQUIRES_REAUTH`. Aucun faux `CONNECTED`.
DEV `:3100` reste opérationnel, build `mBzLbR4SlQD7vR6dlCub-`, mode test opérateur restauré.
Morris a déclaré R01–R07 satisfaisants le 30/12/2026. R08 second compte RECETTE est reporté et n'est pas exécuté.
Variables historiques absentes de la configuration RECETTE active. Ancienne App `5677465` conservée pour rollback, non supprimée.
