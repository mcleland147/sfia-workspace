# E3 — Identité utilisateur GitHub as-built

Date : 30/12/2026. Statut : E3 ACCEPTED AND INTEGRATED via PR #720, `main@88989a8570a6aa8ad09ce8395a64b1e45645be26`. Le checkpoint d'acceptation ci-dessous reste historique.
Candidat de construction accepté `aa609affbbec136d94abf130d4f4e9b784259483`, arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`.
Schéma 036. NO RELEASE.

## Première recette Morris — KO

Le 29/12/2026, après déconnexion, reconnexion, réauthentification GitHub et navigation privée, le rail et le bandeau affichaient `Compte GitHub` et `?`. La page Intégrations D9 montrait GitHub connecté. Cette connexion D9 n'est pas une preuve du profil OAuth D1.

## Cause démontrée

Better Auth 1.7.16 `parseAdditionalUserInputFromProviderProfile` ignore tout champ additionnel `input: false`. `mapProfileToUser` produisait `githubLogin`, mais le parseur OAuth renvoyait `{}`. `users.github_login` restait nul.

## Correctif E3-R01 livré

À la création de session GitHub uniquement, le profil attesté est lu via le jeton OAuth serveur, l'identifiant numérique est vérifié, puis login et avatar sont persistés. Aucune permission Git supplémentaire. Aucun appel fournisseur à chaque navigation. PilotId conservé.

## Recette corrective Morris — PASS

Le 29/12/2026, Morris a déclaré « c'est carré on valide » et a autorisé l'intégration. Les captures Morris montrent le login `mcleland147`, l'avatar GitHub, une identité cohérente dans le Portefeuille, les paramètres Intégrations et le rail Projet, le patrimoine existant, le rôle métier PILOTE dans la conversation, et l'intégration GitHub existante toujours accessible.

Cette recette est une preuve REAL utilisateur sur un compte, acceptée par Morris. Elle n'est pas une campagne automatisée. TWO-ACCOUNT REAL QUALIFICATION NOT RUN.

## Réserves

TWO-ACCOUNT REAL QUALIFICATION NOT RUN. Isolation multi-compte portée vers E4. Cookies same-host. Timeout du nouvel appel fournisseur de profil à examiner plus tard, sans modification dans ce cycle. 14 échecs unitaires historiques hors CI. Réserves E1, E2 et ML5.
