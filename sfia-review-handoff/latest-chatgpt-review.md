# Review Pack FULL — Intégration E3 identité GitHub

- Date : 2026-12-30 04:50 CET
- Cycle : 07 Intégration / DevOps, avec contrôles 13 et 14
- Profil : Critical
- Typologie : INC
- Mandat : D3
- Review pack : FULL, mono-cycle
- Review Handoff Git : REQUIRED / PUBLISH-IN-CYCLE
- Versioning : NO RELEASE

## Verdict

E3 INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED — WITH CARRIED RESERVES.

États : E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED AND INTEGRATED. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. E4 NOT STARTED. E4-CONFIG NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Décision Morris

Première recette KO. Correctif E3-R01. Recette corrective PASS. Morris : « c'est carré on valide », puis GO d'intégration.
Preuve REAL utilisateur sur un compte, non automatisée.
Observations déclarées : login `mcleland147`, avatar, Portefeuille, Intégrations, rail Projet, patrimoine, rôle PILOTE, intégration GitHub existante.

## Git Truth Check initial

- Worktree `/Users/morris/Projects/sfia-wt-next-ml5-e3`
- Branche `fix/next-ml5-consolidation-e3`
- HEAD `c8df1ee7f60709d6c06eea1dd3e95ecebf2cafa8`
- `origin/main` `626cbc390805e5fafce6b93362d376c6ca82147d`
- Construction `aa609affbbec136d94abf130d4f4e9b784259483`
- Arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`
- Handoff d'entrée `fccbb0dfe08d23abd9ea9614f406ae3414818e27` blob `527182f3fe56d550e789ead13c08c67fd62748f0`
- Branche projet non publiée
- Worktree local main divergé et sale, non modifié

## Git Truth Check final

- `origin/main` `88989a8570a6aa8ad09ce8395a64b1e45645be26`
- Parents : `626cbc390805e5fafce6b93362d376c6ca82147d` et `d07cf94e6b3cf135174ae6b2aa0c14d8a3985b15`
- Arbre web main `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`
- E1, E2 et construction E3 ancêtres
- Worktree local main toujours divergé et sale, non synchronisé

## Sources

Méthode SFIA, SEF, roadmap, ENV-01 blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`, versioning blob `8bc93e0fafac0f981c446e978a37f5f93d183875`, contrat E3 7.1-7.5, as-built, recettes, manifestes historiques, handoff E3-R01, workflow CI. Branche documentaire non mergée. CKC détaillé cycle 07 absent ; fallback carte synthétique.

## Commits intégrés

```
d07cf94e6 docs(next): record Morris acceptance of E3 and authorize integration
c8df1ee7f docs(next): record E3-R01 GitHub profile capture correction and delivery
aa609affb fix(next): restore attested GitHub account profile on reauthentication
1abe04877 docs(next): record E3 GitHub identity delivery and ENV-01 evidence
d487ec9c9 feat(next): project the attested GitHub login and avatar in the Studio shell
```

## Diff stat main...candidat

```
 .../e3-identite-github-as-built.md                 |  27 ++++
 .../construction/delivery-history.md               |  18 ++-
 .../ml5-e3-identity-delivery-manifest-20261229.md  |  29 ++++
 ...5-e3-r01-identity-delivery-manifest-20261229.md |  30 ++++
 projects/sfia-studio-next/governance/roadmap.md    |  18 ++-
 .../recettes/recette-e3-identite-20261229.md       |  45 ++++++
 .../recettes/recette-e3-r01-identite-20261229.md   |  15 ++
 .../sfia-studio-next/web/scripts/db-migrate.sh     |   3 +-
 .../web/src/app/api/session/profile/route.ts       |  36 +++++
 .../web/src/components/shell/AccountIdentity.tsx   | 136 ++++++++++++++++++
 .../web/src/components/shell/StudioShell.tsx       |  38 +++--
 .../web/src/components/shell/studio-shell.css      |  11 ++
 .../src/db/migrations/036_github_login_profile.sql |   5 +
 projects/sfia-studio-next/web/src/db/schema.ts     |   3 +-
 .../src/domains/identity/github-profile-visual.ts  |  73 ++++++++++
 .../web/src/domains/identity/github-profile.ts     | 118 ++++++++++++++++
 .../web/src/domains/identity/session.ts            |  17 +++
 projects/sfia-studio-next/web/src/lib/auth.ts      |  18 +++
 .../continuous-integration/e3-identity.browser.ts  |  69 ++++++++++
 .../continuous-integration/e3-identity.test.ts     | 153 +++++++++++++++++++++
 .../tests/integration/e3-github-profile.pg.test.ts |  60 ++++++++
 .../web/tests/unit/e3-github-profile.test.ts       |  80 +++++++++++
 22 files changed, 983 insertions(+), 19 deletions(-)
```

## PV de réception

```markdown
# SFIA Studio Next — PV de réception E3 identité GitHub

Date de réception : 29/12/2026. Autorité : Morris. Consolidation documentaire : 30/12/2026.

**E3 ACCEPTED BY MORRIS. E3 INTEGRATION AUTHORIZED. E3 NOT YET MERGED AT THIS CHECKPOINT.**
E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E4 NOT STARTED. E4-CONFIG NOT STARTED.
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
```

## Recette R01 actualisée

```markdown
# Recette ciblée Morris — E3-R01

Première recette E3 : KO.
Correctif livré DEV et RECETTE.
Recette corrective Morris du 29/12/2026 : PASS.
Décision : « c'est carré on valide ».
GO d'intégration accordé.

Les captures Morris montrent le login `mcleland147`, l'avatar GitHub, le Portefeuille, Intégrations, le rail Projet, le patrimoine, le rôle PILOTE et l'intégration GitHub existante.

Cette preuve est une recette REAL utilisateur sur un compte. Elle n'est pas automatisée.
TWO-ACCOUNT REAL QUALIFICATION NOT RUN.

Le PV consolidé est [recette-e3-identite-20261229.md](recette-e3-identite-20261229.md).
E3 ACCEPTED BY MORRIS. E3 INTEGRATION AUTHORIZED. E3 NOT YET MERGED AT THIS CHECKPOINT.
```

## As-built actualisé

```markdown
# E3 — Identité utilisateur GitHub as-built

Date : 30/12/2026. Statut : E3 ACCEPTED BY MORRIS — INTEGRATION AUTHORIZED — NOT YET MERGED AT THIS CHECKPOINT.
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
```

## Diff documentaire utile

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/e3-identite-github-as-built.md b/projects/sfia-studio-next/architecture-technique/e3-identite-github-as-built.md
index 370d3f1e1..670cbc507 100644
--- a/projects/sfia-studio-next/architecture-technique/e3-identite-github-as-built.md
+++ b/projects/sfia-studio-next/architecture-technique/e3-identite-github-as-built.md
@@ -1,52 +1,27 @@
 # E3 — Identité utilisateur GitHub as-built

-Date : 29/12/2026. Statut : E3-R01 CORRECTIVE CANDIDATE DELIVERED — MORRIS TARGETED REAL RECETTE PENDING — NOT ACCEPTED — NOT MERGED.
-Candidat de construction `aa609affbbec136d94abf130d4f4e9b784259483`, arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`.
+Date : 30/12/2026. Statut : E3 ACCEPTED BY MORRIS — INTEGRATION AUTHORIZED — NOT YET MERGED AT THIS CHECKPOINT.
+Candidat de construction accepté `aa609affbbec136d94abf130d4f4e9b784259483`, arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`.
 Schéma 036. NO RELEASE.

 ## Première recette Morris — KO

-Après déconnexion, reconnexion, réauthentification GitHub et navigation privée, le rail et le bandeau affichaient `Compte GitHub` et `?`. La page Intégrations D9 montrait GitHub connecté. Cette connexion D9 n'est pas une preuve du profil OAuth D1.
-
-Constat RECETTE après cette recette, sans donnée personnelle : 4 users, 0 `github_login`, 2 images présentes, 2 comptes GitHub OAuth, sessions `github-oauth` actives.
+Le 29/12/2026, après déconnexion, reconnexion, réauthentification GitHub et navigation privée, le rail et le bandeau affichaient `Compte GitHub` et `?`. La page Intégrations D9 montrait GitHub connecté. Cette connexion D9 n'est pas une preuve du profil OAuth D1.

 ## Cause démontrée

-Better Auth 1.7.16 `parseAdditionalUserInputFromProviderProfile` ignore tout champ additionnel `input: false`.
-
-`mapProfileToUser` produisait bien `githubLogin`, mais le parseur OAuth renvoyait `{}` à la création et à la réauthentification. `users.github_login` restait nul. `refreshGithubProfileFromAttestedAuth` relisait seulement la base, donc ne récupérait pas le profil fournisseur.
-
-Effet secondaire : l'avatar n'était affiché que si `visualKind === github-login`. Une image déjà persistée restait masquée tant que le login manquait.
-
-Preuve exécutée sur la version verrouillée :
-
-- `input: false` → `{}`
-- `input: true` → `{ githubLogin: "octocat" }`
-
-## Correctif
-
-`githubLogin` reste `input: false` pour interdire une écriture client.
-
-À la création de session GitHub uniquement, `refreshGithubProfileFromAttestedAuth` :
+Better Auth 1.7.16 `parseAdditionalUserInputFromProviderProfile` ignore tout champ additionnel `input: false`. `mapProfileToUser` produisait `githubLogin`, mais le parseur OAuth renvoyait `{}`. `users.github_login` restait nul.

-1. vérifie le compte GitHub numérique et le PilotId ;
-2. lit le jeton OAuth serveur déjà stocké ;
-3. appelle `GET https://api.github.com/user` ;
-4. refuse un identifiant numérique divergent ;
-5. persiste le login et l'avatar attestés.
+## Correctif E3-R01 livré

-Aucun appel fournisseur à chaque navigation. Aucun login déduit d'un e-mail, d'un dépôt ou de D9. Aucune nouvelle migration.
+À la création de session GitHub uniquement, le profil attesté est lu via le jeton OAuth serveur, l'identifiant numérique est vérifié, puis login et avatar sont persistés. Aucune permission Git supplémentaire. Aucun appel fournisseur à chaque navigation. PilotId conservé.

-L'avatar s'affiche dès qu'une URL https valide est disponible, hors mode test. Le profil se recharge au focus et au retour de visibilité, et disparaît si `/api/session/profile` refuse la session.
+## Recette corrective Morris — PASS

-## Preuves de ce cycle
+Le 29/12/2026, Morris a déclaré « c'est carré on valide » et a autorisé l'intégration. Les captures Morris montrent le login `mcleland147`, l'avatar GitHub, une identité cohérente dans le Portefeuille, les paramètres Intégrations et le rail Projet, le patrimoine existant, le rôle métier PILOTE dans la conversation, et l'intégration GitHub existante toujours accessible.

-DETERMINISTIC PROVEN : parseur Better Auth, sanitisation, fallback, mode test.
-POSTGRESQL PROVEN : capture attestée mockée, même PilotId, conflit refusé.
-BROWSER PROVEN : CI login serveur projeté puis session perdue ; DEV mode test distinct.
-REAL BOUNDARY PROVEN : non exécuté après correctif. Réservé à Morris.
-TWO-ACCOUNT REAL QUALIFICATION NOT RUN.
+Cette recette est une preuve REAL utilisateur sur un compte, acceptée par Morris. Elle n'est pas une campagne automatisée. TWO-ACCOUNT REAL QUALIFICATION NOT RUN.

 ## Réserves

-Cookies same-host. Recette REAL Morris pending. Second compte REAL ouvert. Les sessions RECETTE déjà ouvertes ne recapturent le profil qu'à la prochaine authentification GitHub.
+TWO-ACCOUNT REAL QUALIFICATION NOT RUN. Isolation multi-compte portée vers E4. Cookies same-host. Timeout du nouvel appel fournisseur de profil à examiner plus tard, sans modification dans ce cycle. 14 échecs unitaires historiques hors CI. Réserves E1, E2 et ML5.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 35c35fbd4..2b36f94a1 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 29/12/2026 — E3-R01 correctif identité GitHub livré DEV et RECETTE
+## ÉTAT COURANT — 30/12/2026 — acceptation Morris E3 et intégration autorisée
+
+E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED BY MORRIS. E3 INTEGRATION AUTHORIZED. E3 NOT YET MERGED. Première recette KO, correctif E3-R01, recette corrective PASS. Candidat `aa609affbbec136d94abf130d4f4e9b784259483`, arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`. Recette REAL utilisateur sur un compte. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. PV `validation-qualite/recettes/recette-e3-identite-20261229.md`. E4 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 29/12/2026 — E3-R01 correctif identité GitHub livré DEV et RECETTE

 E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 NOT ACCEPTED. E3 NOT MERGED. Première recette Morris KO. Cause : Better Auth 1.7.16 n'écrit pas `githubLogin` lorsque le champ est `input: false`. Correctif livré : capture attestée à la création de session. Candidat `aa609affbbec136d94abf130d4f4e9b784259483`, arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`. DEV build `8GMNVZ0uiZHB0luZeTsDL`. RECETTE build `5cmuWvh7hVo1RDR5yBkbS`, worktree `sfia-wt-recette-aa609affb`. Schéma 036. Recette REAL ciblée pending. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. NO PR FOR E3. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index d44a99f7a..8f906c661 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Living Roadmap

-## Checkpoint courant sur branche candidate — 29/12/2026 — E3-R01 correctif identité GitHub livré
+## Checkpoint courant sur branche candidate — 30/12/2026 — acceptation Morris E3 et intégration autorisée
+
+**E3 ACCEPTED BY MORRIS. E3 INTEGRATION AUTHORIZED. E3 NOT YET MERGED.** Première recette KO, correctif E3-R01 livré, recette corrective PASS. Morris : « c'est carré on valide ». Candidat `aa609affbbec136d94abf130d4f4e9b784259483`, arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`. Recette REAL utilisateur sur un compte, non automatisée. TWO-ACCOUNT REAL QUALIFICATION NOT RUN, portée vers E4. [PV](../validation-qualite/recettes/recette-e3-identite-20261229.md). **E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E4 NOT STARTED. E4-CONFIG NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.**
+
+## Checkpoint précédent sur branche candidate — 29/12/2026 — E3-R01 correctif identité GitHub livré

 **E3-R01 CORRECTIVE CANDIDATE DELIVERED. E3 MORRIS TARGETED REAL RECETTE PENDING. E3 NOT ACCEPTED. E3 NOT MERGED.** Première recette Morris KO : rail et bandeau `Compte GitHub` / `?` après réauthentification. Cause : Better Auth 1.7.16 ignore `githubLogin` marqué `input: false` lors du mapping OAuth. Correctif : capture attestée à la création de session. Candidat `aa609affbbec136d94abf130d4f4e9b784259483`, arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`, schéma 036. DEV build `8GMNVZ0uiZHB0luZeTsDL`. RECETTE build `5cmuWvh7hVo1RDR5yBkbS`, worktree `sfia-wt-recette-aa609affb`. REAL OAuth post-correctif pending. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. [As-built](../architecture-technique/e3-identite-github-as-built.md). **E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E4 NOT STARTED. E4-CONFIG NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO PR FOR E3. NO MERGE FOR E3. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.**

diff --git a/projects/sfia-studio-next/validation-qualite/recettes/recette-e3-identite-20261229.md b/projects/sfia-studio-next/validation-qualite/recettes/recette-e3-identite-20261229.md
index bde16f97c..581f4a07c 100644
--- a/projects/sfia-studio-next/validation-qualite/recettes/recette-e3-identite-20261229.md
+++ b/projects/sfia-studio-next/validation-qualite/recettes/recette-e3-identite-20261229.md
@@ -1,20 +1,45 @@
-# Recette Morris — E3 identité GitHub
+# SFIA Studio Next — PV de réception E3 identité GitHub

-Candidat livré DEV et RECETTE. E3 NOT ACCEPTED.
+Date de réception : 29/12/2026. Autorité : Morris. Consolidation documentaire : 30/12/2026.

-## Parcours REAL à exécuter par Morris
+**E3 ACCEPTED BY MORRIS. E3 INTEGRATION AUTHORIZED. E3 NOT YET MERGED AT THIS CHECKPOINT.**
+E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E4 NOT STARTED. E4-CONFIG NOT STARTED.
+TWO-ACCOUNT REAL QUALIFICATION NOT RUN. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

-1. Se connecter à RECETTE `http://127.0.0.1:3200` avec le compte GitHub habituel.
-2. Vérifier le login GitHub et l'avatar, ou l'initiale, dans le rail Portefeuille, le rail Projet et le bandeau.
-3. Vérifier que `Pilote` reste le rôle dans le fil et le Journal.
-4. Se déconnecter si un chemin existe, ou expirer la session, puis vérifier l'absence du profil précédent.
-5. Se reconnecter et vérifier la conservation du portefeuille.
+Ce procès-verbal capitalise la réception. Il n'anticipe ni le numéro de PR, ni le SHA de merge, ni le résultat CI post-merge.

-Les comptes RECETTE n'ont pas encore de login persisté. Avant la première réauthentification, l'affichage attendu est `Compte GitHub`.
+## 1. Première recette — KO

-## Second compte
+Après réauthentification GitHub, le rail et le bandeau affichaient `Compte GitHub` et `?`. Login et avatar absents. Intégrations D9 connecté, non probant pour OAuth D1.

-TWO-ACCOUNT REAL QUALIFICATION NOT RUN.
-Préparer un second compte GitHub réellement disponible et autorisé, puis vérifier deux profils et deux portefeuilles distincts sur la même instance RECETTE.
+## 2. Cause et correctif

-Ne pas utiliser une fixture comme preuve REAL.
+Cause : Better Auth 1.7.16 écartait `githubLogin` déclaré `input: false` lors du mapping OAuth.
+Correctif E3-R01 : capture du profil attesté à la création de session, vérification de l'identifiant numérique, persistance du login et de l'avatar, PilotId conservé, aucune permission Git supplémentaire, aucun appel fournisseur à chaque navigation.
+
+Candidat accepté : `aa609affbbec136d94abf130d4f4e9b784259483`, arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`.
+Manifestes historiques conservés : `ml5-e3-identity-delivery-manifest-20261229.md`, `ml5-e3-r01-identity-delivery-manifest-20261229.md`.
+
+## 3. Recette corrective — PASS
+
+Morris : « c'est carré on valide », puis GO d'intégration.
+
+Observations déclarées par Morris, d'après ses captures :
+- login `mcleland147` affiché ;
+- avatar GitHub affiché ;
+- identité cohérente dans le Portefeuille ;
+- identité cohérente dans les paramètres Intégrations ;
+- identité cohérente dans le rail Projet ;
+- patrimoine existant visible ;
+- rôle métier PILOTE conservé dans la conversation ;
+- intégration GitHub existante toujours accessible.
+
+Qualification : REAL utilisateur sur un compte, acceptée par Morris. Ce n'est pas une preuve automatisée ni une preuve REAL sur deux comptes.
+
+## 4. Réserves
+
+TWO-ACCOUNT REAL QUALIFICATION NOT RUN, portée vers E4. Cookies same-host. Timeout du nouvel appel fournisseur à examiner plus tard. 14 échecs unitaires historiques hors CI. Réserves E1, E2 et ML5.
+
+## 5. Autorisation
+
+Morris autorise l'intégration complète d'E3 sur `main`. E4 et E4-CONFIG ne sont pas ouverts.
diff --git a/projects/sfia-studio-next/validation-qualite/recettes/recette-e3-r01-identite-20261229.md b/projects/sfia-studio-next/validation-qualite/recettes/recette-e3-r01-identite-20261229.md
index db23c9180..2933e3726 100644
--- a/projects/sfia-studio-next/validation-qualite/recettes/recette-e3-r01-identite-20261229.md
+++ b/projects/sfia-studio-next/validation-qualite/recettes/recette-e3-r01-identite-20261229.md
@@ -1,17 +1,15 @@
 # Recette ciblée Morris — E3-R01

-Première recette E3 : KO. Candidat correctif livré DEV et RECETTE. E3 NOT ACCEPTED.
+Première recette E3 : KO.
+Correctif livré DEV et RECETTE.
+Recette corrective Morris du 29/12/2026 : PASS.
+Décision : « c'est carré on valide ».
+GO d'intégration accordé.

-## Contrôle REAL à exécuter
-
-1. Ouvrir RECETTE `http://127.0.0.1:3200`.
-2. Se réauthentifier avec GitHub. Une session déjà ouverte ne suffit pas : la capture a lieu à la création de session.
-3. Vérifier le login GitHub réel et l'avatar, ou l'initiale, dans le rail Portefeuille, le rail Projet et le bandeau.
-4. Vérifier que `Pilote` reste le rôle métier dans le fil et le Journal.
-5. Vérifier que Intégrations D9 reste distinct de l'identité Studio.
-
-Preuve non sensible après réauthentification : le rail ne doit plus afficher `Compte GitHub` / `?` si GitHub a fourni un login.
-
-## Second compte
+Les captures Morris montrent le login `mcleland147`, l'avatar GitHub, le Portefeuille, Intégrations, le rail Projet, le patrimoine, le rôle PILOTE et l'intégration GitHub existante.

+Cette preuve est une recette REAL utilisateur sur un compte. Elle n'est pas automatisée.
 TWO-ACCOUNT REAL QUALIFICATION NOT RUN.
+
+Le PV consolidé est [recette-e3-identite-20261229.md](recette-e3-identite-20261229.md).
+E3 ACCEPTED BY MORRIS. E3 INTEGRATION AUTHORIZED. E3 NOT YET MERGED AT THIS CHECKPOINT.
```

Le commit pré-merge n'anticipe pas MERGED.

## Gel de l'arbre web

Avant docs, après docs, PR HEAD et main : `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`.

## Validations rejouées

- TypeScript PASS
- Tests E3 unit/PG 14/14
- Migration 036 isolée PASS
- CI locale 72/72
- Navigateur CI 15/15

## PR Readiness

READY FOR PR WITH CARRIED RESERVES.

## PR

- Numéro 720
- URL https://github.com/mcleland147/sfia-workspace/pull/720
- HEAD `d07cf94e6b3cf135174ae6b2aa0c14d8a3985b15`

## CI pré-merge

Run https://github.com/mcleland147/sfia-workspace/actions/runs/52671884451
HEAD `d07cf94e6b3cf135174ae6b2aa0c14d8a3985b15`
Technical integrity, Functional and data integrity, Browser journey, SFIA Studio Next Required Gate : SUCCESS.
Jobs produit exécutés, non ignorés.

## Merge

PR 720 MERGED. SHA `88989a8570a6aa8ad09ce8395a64b1e45645be26`. Merge commit.

## CI post-merge

Run https://github.com/mcleland147/sfia-workspace/actions/runs/52673094563
SHA `88989a8570a6aa8ad09ce8395a64b1e45645be26`
SUCCESS. Jobs produit et Required Gate SUCCESS.

## Runtime

- DEV `:3100` : aucun listener, login connection refused. Processus qualify `33374` mort. Build file encore `8GMNVZ0uiZHB0luZeTsDL`. Non redéployé, conformément au mandat.
- RECETTE `:3200` login 200, build `5cmuWvh7hVo1RDR5yBkbS`, worktree `sfia-wt-recette-aa609affb`
- Schéma 036
- Compteurs RECETTE observés 39/211/10/1346
- SHA main distinct du SHA de construction servi

## Réserves

TWO-ACCOUNT REAL QUALIFICATION NOT RUN. Cookies same-host. Invalidation multi-compte. Timeout appel profil. 14 échecs unitaires hors CI. Réserves E1/E2/ML5. DEV runtime actuellement arrêté, non relancé.

## Worktree main

`/Users/morris/Projects/sfia-workspace` reste à `4b1a05805`, divergé et sale. Non modifié.
