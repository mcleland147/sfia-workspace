# E4 — Intégration GitHub ouverte as-built

Date : 30/12/2026. Statut : E4 CONSTRUCTION IN PROGRESS — NOT ACCEPTED — NOT INTEGRATED.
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
La Setup URL GitHub, si Morris la renseigne plus tard, aboutit à `/api/integrations/github/setup`, distincte du callback OAuth, et ne constitue pas une preuve d'autorité.

## Transition

La migration `037_github_open_integration` ajoute `integration_authorizations.app_id`.
Un jeton REAL DEV sans App ID, ou lié à l'ancienne App `5670639`, passe en `REQUIRES_REAUTH`.
Le patrimoine Studio (projets, documents, conversations, preuves) est conservé.
Les fixtures SCRIPTED restent séparées.

## Réserves

REAL DEV non basculé tant que le Client Secret et le chemin de clé privée de `sfia-studio-dev` ne sont pas renseignés par Morris.
Installation de la nouvelle App non réalisée.
Qualification REAL à deux comptes non exécutée.
RECETTE non redéployée.
