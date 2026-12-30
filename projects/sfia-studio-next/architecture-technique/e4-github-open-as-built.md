# E4 — Intégration GitHub ouverte as-built

Date : 30/12/2026. Statut : E4 DEV FINAL CANDIDATE — TWO-ACCOUNT HUMAN REAL RECETTE DECLARED — LOCAL SECOND-ACCOUNT TRACES NOT OBSERVED — NOT FINALLY ACCEPTED — NOT INTEGRATED.
Schéma 037. NO RELEASE.

## Architecture

D1 (Better Auth) et D9 (GitHub App user-to-server) restent distincts.
La registration d'App est liée à la lane. Les installations, propriétaires et dépôts sont découverts pour le Pilote courant.

DEV utilise l'App publique `sfia-studio-dev` (App ID `6460584`, Client ID `Iv23liXYkvr68U7B2mo9`, callback `:3100`).
RECETTE conserve l'App historique `5677465` et le callback `:3200`. Aucune bascule RECETTE dans ce cycle.

Le chemin nominal n'exige plus d'installation personnelle fixe, d'owner imposé, de dépôt sandbox ni d'allowlists READ/WRITE.
Les lectures et mutations produit utilisent le jeton utilisateur du Pilote. Un refus individuel n'est pas contourné par un jeton d'installation.

## Parcours

`Connecter GitHub` démarre l'OAuth D9 avec state à usage unique, liaison session/Pilote et PKCE.
Le callback ignore tout `installation_id` navigateur.
S'il n'existe aucune installation accessible, le statut est `INSTALLATION_REQUIRED`, jamais `CONNECTED`.
La Setup URL DEV est `http://127.0.0.1:3100/api/integrations/github/setup`. Elle est distincte du callback OAuth. Elle ignore `installation_id` et ne constitue pas une preuve d'autorité. Sans session, elle renvoie vers `/login`.
Après retour Setup URL (`setup=1`), Studio actualise automatiquement les accès via `POST /api/integrations/github/refresh`, service canonique existant. Le bouton `Actualiser les accès` reste disponible.
Le bouton `Plus tard` est retiré de Paramètres / Intégrations. L'intégration GitHub reste facultative.

## Activation DEV — 30/12/2026

Morris a déclaré le Client Secret et le chemin PEM renseignés. Contrôles locaux : secret présent, PEM lisible et valide, JWT `/app` = `6460584` / `sfia-studio-dev` / `Sfia-Studio`. DEV redémarré. `Connecter GitHub` ouvre l'OAuth GitHub du Client ID `Iv23liXYkvr68U7B2mo9`.

## Recette humaine REAL — 30/12/2026

Morris a déclaré PASS les essais des deux comptes. Voir `validation-qualite/recettes/recette-e4-github-20261230.md`.
Traces locales observées pour le compte Morris uniquement. Persistance locale du second compte : NON OBSERVÉE.

## Transition

La migration `037_github_open_integration` ajoute `integration_authorizations.app_id`.
Un jeton REAL DEV sans App ID, ou lié à l'ancienne App `5670639`, passe en `REQUIRES_REAUTH`.
Le patrimoine Studio (projets, documents, conversations, preuves) est conservé.
Les fixtures SCRIPTED restent séparées.

## Réserves

Persistance locale du second compte Ludovic non observée dans `sfia_next_dev`.
Réglages GitHub.com hors identité `/app` : déclarés par Morris, NON OBSERVÉS directement ici, sauf JWT `/app`.
Redirect on update : déclaré activé et validé par Morris.
OAuth during installation : configuration existante conservée, NON OBSERVÉE directement dans ce cycle.
Variables historiques `GITHUB_APP_INSTALLATION_ID`, `GITHUB_APP_EXPECTED_OWNER` et `GITHUB_APP_ALLOWED_REPO` retirées de la configuration DEV active. `installationPinned=false`.
Fichier PEM local en mode `0600`, propriétaire `morris`.
RECETTE non redéployée.
