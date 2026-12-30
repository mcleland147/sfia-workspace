# SFIA Studio Next — PV de réception E3 identité GitHub

Date de réception : 29/12/2026. Autorité : Morris. Consolidation documentaire : 30/12/2026.

**E3 ACCEPTED BY MORRIS. E3 INTEGRATION AUTHORIZED. E3 NOT YET MERGED AT THIS CHECKPOINT.** Intégration ultérieure : PR #720.
E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E4 NOT STARTED at this checkpoint. E4-CONFIG NOT STARTED at this checkpoint.
TWO-ACCOUNT REAL QUALIFICATION NOT RUN. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

Ce procès-verbal capitalise la réception. Il n'anticipe ni le numéro de PR, ni le SHA de merge, ni le résultat CI post-merge.

## 1. Première recette — KO

Après réauthentification GitHub, le rail et le bandeau affichaient `Compte GitHub` et `?`. Login et avatar absents. Intégrations D9 connecté, non probant pour OAuth D1.

## 2. Cause et correctif

Cause : Better Auth 1.7.16 écartait `githubLogin` déclaré `input: false` lors du mapping OAuth.
Correctif E3-R01 : capture du profil attesté à la création de session, vérification de l'identifiant numérique, persistance du login et de l'avatar, PilotId conservé, aucune permission Git supplémentaire, aucun appel fournisseur à chaque navigation.

Candidat accepté : `aa609affbbec136d94abf130d4f4e9b784259483`, arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`.
Manifestes historiques conservés : `ml5-e3-identity-delivery-manifest-20261229.md`, `ml5-e3-r01-identity-delivery-manifest-20261229.md`.

## 3. Recette corrective — PASS

Morris : « c'est carré on valide », puis GO d'intégration.

Observations déclarées par Morris, d'après ses captures :
- login `mcleland147` affiché ;
- avatar GitHub affiché ;
- identité cohérente dans le Portefeuille ;
- identité cohérente dans les paramètres Intégrations ;
- identité cohérente dans le rail Projet ;
- patrimoine existant visible ;
- rôle métier PILOTE conservé dans la conversation ;
- intégration GitHub existante toujours accessible.

Qualification : REAL utilisateur sur un compte, acceptée par Morris. Ce n'est pas une preuve automatisée ni une preuve REAL sur deux comptes.

## 4. Réserves

TWO-ACCOUNT REAL QUALIFICATION NOT RUN, portée vers E4. Cookies same-host. Timeout du nouvel appel fournisseur à examiner plus tard. 14 échecs unitaires historiques hors CI. Réserves E1, E2 et ML5.

## 5. Autorisation

Morris autorise l'intégration complète d'E3 sur `main`. E4 et E4-CONFIG ne sont pas ouverts.
