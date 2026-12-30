# Review Pack FULL — E4 RECETTE transition

Date : 2026-12-30 11:55 CET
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

E4 RECETTE CANDIDATE DEPLOYED
— HUMAN RECETTE R01-R08 PENDING MORRIS
— HISTORICAL REAL GRANT REQUIRES_REAUTH
— DEV UNCHANGED.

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

## 1. Local Git Truth

Repository : `mcleland147/sfia-workspace`.
`origin/main` : `88989a8570a6aa8ad09ce8395a64b1e45645be26`.
Branche : `fix/next-ml5-consolidation-e4`.
HEAD docs : `72fd864f53b17484424f4138e4c8933ea22ee734`.
SHA de construction RECETTE : `34245c95ab17191d905aad7fa16697aef9cca7d7`.
`web_tree` construction : `89ab86b4bb8148d92920ced530abf705157002fa`.
HEAD docs `web_tree` : `89ab86b4bb8148d92920ced530abf705157002fa`.
Worktree construction : `/Users/morris/Projects/sfia-wt-recette-34245c95a`.
Pas de push projet. Pas de PR. Pas de merge.

## 2. Secrets et identité App — sans valeur

Morris a déclaré le fichier pending renseigné.
Contrôles locaux :
- `GITHUB_APP_CLIENT_SECRET` présent, longueur 40, valeur non lue.
- PEM `/Users/morris/Documents/Studio Next/sfia-studio-rec.pem` existe, lisible, mode `0600`, propriétaire uid 501, OpenSSL OK.
- Empreinte publique SHA-256 : `ac0042c6d30e33e94771f8e53b07d003eeae193e283d22b5f5a1e69c2d3a01d6`.
- PEM distinct de DEV et de l'ancienne App RECETTE.
- JWT GitHub `/app` HTTP 200 : id `6462862`, slug `sfia-studio-recette`, owner `Sfia-Studio`, `client_id` concordant.
- Chemin PEM quoté dans `.env.local` parce que le répertoire contient un espace. Sans cette quote, le start script échouait au `source`.

## 3. Code

`GITHUB_APP_LANE_PROFILES.RECETTE` lie désormais App `6462862`, slug `sfia-studio-recette`, Client ID `Iv23liMjI5irMXcYXuot`, callback `:3200`.
Un grant REAL sans App ID, ou lié à `5677465`, ne correspond plus à l'App courante.
`GITHUB_APP_HISTORICAL_RECETTE` conserve l'ancienne registration pour le rollback documentaire uniquement.

## 4. Base RECETTE

Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e4-20261230T104533Z.dump`
SHA-256 : `b828cb72a6ca61e295f4b4d4bfad3d13d369b5e533b73860d562d0c6ca392375`
Restore isolé sur `sfia-next-recette-restore-20261202` : compteurs identiques 4/39/211/132/211/1346/18/26.
Trois GRANT ignorés : rôles `sfia_admin_collector*` absents du conteneur de restore.
Migration 037 appliquée. Colonne `app_id` présente.
Patrimoine après cutover : users 4, projects 39, preparations 211, documents 132, messages 1346, project_git_links 26.

## 5. Runtime ENV-01

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| SHA runtime | `245bae8981cfe1393710e993f8fc005806e46359` | `34245c95ab17191d905aad7fa16697aef9cca7d7` |
| build_id | `mBzLbR4SlQD7vR6dlCub-` | `07DjrE49_JJ7dGhEulDjb` |
| listen pid | 5265 | 67452 |
| App | 6460584 / sfia-studio-dev | 6462862 / sfia-studio-recette |
| test login | disponible | 403 DEV_TEST_LOGIN_DISABLED |
| schéma | 037 | 037 |

DEV n'a pas été redémarré. Le processus DEV sert encore le build précédent. Le code source DEV du worktree E4 contient déjà le profil RECETTE, sans effet runtime tant que DEV n'est pas reconstruit.

## 6. Qualification technique RECETTE

- `/login` 200, bouton GitHub présent, accès de test absent.
- Setup URL sans session → `/login`.
- `/api/integrations/status` et `/authorize` sans session → 401.
- D1 OAuth start → `github.com`, redirect `:3200/api/auth/callback/github`, PKCE S256.
- `getIntegrationStatus(pilot_98a7a89e-ba00-42c6-84d5-680eff67b73c)` → `REQUIRES_REAUTH`, `appSlug=sfia-studio-recette`, repositories vides, tokens effacés.
- Aucun faux `CONNECTED` pour le grant REAL historique.
- CI : 77/77, 17/17 browser, secret_scan=pass, schema 037, `operator_build_preserved=mBzLbR4SlQD7vR6dlCub-`.
- Snapshot CI synthétique : `1d4f5983c5182d897c7868479ce908ad58dadddf`.

## 7. Recette humaine

Procédure : `projects/sfia-studio-next/validation-qualite/recettes/recette-e4-recette-morris-20261230.md`.
R01–R08 à exécuter par Morris sur `:3200`, profil navigateur distinct de DEV.
Cette livraison n'est pas une recette humaine PASS.

## 8. Réserves

- Recette humaine RECETTE non exécutée.
- Persistance DEV du second compte Ludovic toujours NON OBSERVÉE.
- Sur RECETTE, l'identité `riskyshoot-ship-it` / GitHub `354635361` existe déjà comme utilisateur, sans grant D9 observé.
- Réglages GitHub.com hors JWT `/app` : déclarés, NON OBSERVÉS ici.
- Cookies same-host 127.0.0.1 entre DEV et RECETTE.
- DEV runtime non reconstruit sur le commit de construction RECETTE.
- Restore isolé : 3 GRANT non rejoués faute de rôles.

## 9. Rollback

Voir `projects/sfia-studio-next/exploitation/manifestes/e4-recette-rollback-20261230.md`.
Ne pas exécuter sans décision Morris.

## 10. Diff complet du cycle

```
 .../architecture-technique/e4-dev-env-example.md   |  2 +-
 .../e4-github-open-as-built.md                     | 18 +++++--
 .../e4-recette-env-example.md                      | 25 +++++++++
 .../chantiers-actifs/e4-config-dev-manifest.md     |  2 +-
 .../chantiers-actifs/e4-config-recette-manifest.md | 27 ++++++++++
 .../construction/delivery-history.md               |  6 ++-
 .../manifestes/e4-recette-rollback-20261230.md     | 28 ++++++++++
 .../ml5-e4-recette-delivery-manifest-20261230.md   | 27 ++++++++++
 projects/sfia-studio-next/governance/roadmap.md    |  4 +-
 .../recettes/recette-e4-github-20261230.md         |  4 +-
 .../recettes/recette-e4-recette-morris-20261230.md | 63 ++++++++++++++++++++++
 .../src/domains/integrations/github-app-config.ts  | 25 ++++++---
 .../continuous-integration/e4-github-open.test.ts  |  7 +--
 .../web/tests/unit/e4-github-open.test.ts          |  4 +-
 .../web/tests/unit/github-app-config.test.ts       |  4 +-
 .../web/tests/unit/github-app-user-oauth.test.ts   |  5 +-
 16 files changed, 225 insertions(+), 26 deletions(-)
```

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/e4-dev-env-example.md b/projects/sfia-studio-next/architecture-technique/e4-dev-env-example.md
index 25f19a199..17775dfd6 100644
--- a/projects/sfia-studio-next/architecture-technique/e4-dev-env-example.md
+++ b/projects/sfia-studio-next/architecture-technique/e4-dev-env-example.md
@@ -20,4 +20,4 @@ STUDIO_GITHUB_USER_OAUTH=real
 Setup URL DEV : `http://127.0.0.1:3100/api/integrations/github/setup`.
 Redirect on update : déclaré activé par Morris.

-RECETTE n'est pas basculée : conserver App ID `5677465` et callback `:3200`.
+RECETTE utilise l'App `sfia-studio-recette`, App ID `6462862`, Client ID `Iv23liMjI5irMXcYXuot`, callback `:3200`.
diff --git a/projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md b/projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md
index b59534158..8d76d0e02 100644
--- a/projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md
+++ b/projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md
@@ -1,6 +1,6 @@
 # E4 — Intégration GitHub ouverte as-built

-Date : 30/12/2026. Statut : E4 DEV FINAL CANDIDATE — TWO-ACCOUNT HUMAN REAL RECETTE DECLARED — LOCAL SECOND-ACCOUNT TRACES NOT OBSERVED — NOT FINALLY ACCEPTED — NOT INTEGRATED.
+Date : 30/12/2026. Statut : E4 RECETTE CANDIDATE DEPLOYED — HUMAN RECETTE R01-R08 PENDING — NOT FINALLY ACCEPTED — NOT INTEGRATED.
 Schéma 037. NO RELEASE.

 ## Architecture
@@ -9,7 +9,7 @@ D1 (Better Auth) et D9 (GitHub App user-to-server) restent distincts.
 La registration d'App est liée à la lane. Les installations, propriétaires et dépôts sont découverts pour le Pilote courant.

 DEV utilise l'App publique `sfia-studio-dev` (App ID `6460584`, Client ID `Iv23liXYkvr68U7B2mo9`, callback `:3100`).
-RECETTE conserve l'App historique `5677465` et le callback `:3200`. Aucune bascule RECETTE dans ce cycle.
+RECETTE utilise l'App publique `sfia-studio-recette` (App ID `6462862`, Client ID `Iv23liMjI5irMXcYXuot`, callback `:3200`).

 Le chemin nominal n'exige plus d'installation personnelle fixe, d'owner imposé, de dépôt sandbox ni d'allowlists READ/WRITE.
 Les lectures et mutations produit utilisent le jeton utilisateur du Pilote. Un refus individuel n'est pas contourné par un jeton d'installation.
@@ -19,7 +19,7 @@ Les lectures et mutations produit utilisent le jeton utilisateur du Pilote. Un r
 `Connecter GitHub` démarre l'OAuth D9 avec state à usage unique, liaison session/Pilote et PKCE.
 Le callback ignore tout `installation_id` navigateur.
 S'il n'existe aucune installation accessible, le statut est `INSTALLATION_REQUIRED`, jamais `CONNECTED`.
-La Setup URL DEV est `http://127.0.0.1:3100/api/integrations/github/setup`. Elle est distincte du callback OAuth. Elle ignore `installation_id` et ne constitue pas une preuve d'autorité. Sans session, elle renvoie vers `/login`.
+La Setup URL DEV est `http://127.0.0.1:3100/api/integrations/github/setup`. La Setup URL RECETTE est `http://127.0.0.1:3200/api/integrations/github/setup`. Elles sont distinctes du callback OAuth. Elles ignorent `installation_id` et ne constituent pas une preuve d'autorité. Sans session, elles renvoient vers `/login`.
 Après retour Setup URL (`setup=1`), Studio actualise automatiquement les accès via `POST /api/integrations/github/refresh`, service canonique existant. Le bouton `Actualiser les accès` reste disponible.
 Le bouton `Plus tard` est retiré de Paramètres / Intégrations. L'intégration GitHub reste facultative.

@@ -35,7 +35,7 @@ Traces locales observées pour le compte Morris uniquement. Persistance locale d
 ## Transition

 La migration `037_github_open_integration` ajoute `integration_authorizations.app_id`.
-Un jeton REAL DEV sans App ID, ou lié à l'ancienne App `5670639`, passe en `REQUIRES_REAUTH`.
+Un jeton REAL sans App ID, ou lié à une ancienne App (`5670639` en DEV, `5677465` en RECETTE), passe en `REQUIRES_REAUTH`.
 Le patrimoine Studio (projets, documents, conversations, preuves) est conservé.
 Les fixtures SCRIPTED restent séparées.

@@ -47,4 +47,12 @@ Redirect on update : déclaré activé et validé par Morris.
 OAuth during installation : configuration existante conservée, NON OBSERVÉE directement dans ce cycle.
 Variables historiques `GITHUB_APP_INSTALLATION_ID`, `GITHUB_APP_EXPECTED_OWNER` et `GITHUB_APP_ALLOWED_REPO` retirées de la configuration DEV active. `installationPinned=false`.
 Fichier PEM local en mode `0600`, propriétaire `morris`.
-RECETTE non redéployée.
+
+## Transition RECETTE — 30/12/2026
+
+Morris a déclaré le Client Secret et le chemin PEM renseignés. Contrôles locaux : secret présent, PEM lisible et valide, JWT `/app` = `6462862` / `sfia-studio-recette` / `Sfia-Studio`.
+RECETTE redéployée sur `http://127.0.0.1:3200`, worktree `sfia-wt-recette-34245c95a`, build `07DjrE49_JJ7dGhEulDjb`.
+Le grant REAL historique de `mcleland147` est passé en `REQUIRES_REAUTH`. Aucun faux `CONNECTED`.
+DEV `:3100` reste opérationnel, build `mBzLbR4SlQD7vR6dlCub-`, mode test opérateur restauré.
+La recette humaine RECETTE R01–R08 reste à exécuter par Morris.
+Variables historiques absentes de la configuration RECETTE active. Ancienne App `5677465` conservée pour rollback, non supprimée.
diff --git a/projects/sfia-studio-next/architecture-technique/e4-recette-env-example.md b/projects/sfia-studio-next/architecture-technique/e4-recette-env-example.md
new file mode 100644
index 000000000..16bca3909
--- /dev/null
+++ b/projects/sfia-studio-next/architecture-technique/e4-recette-env-example.md
@@ -0,0 +1,25 @@
+# Exemple de configuration RECETTE E4 — sans secret
+
+Ne pas committer `.env.local`. Renseigner les secrets uniquement en local.
+Fichier consommé : `/Users/morris/.config/sfia-studio-next/recette/.env.local`.
+
+```
+STUDIO_LANE=RECETTE
+STUDIO_PORT=3200
+BETTER_AUTH_URL=http://127.0.0.1:3200
+GITHUB_APP_ID=6462862
+GITHUB_APP_CLIENT_ID=Iv23liMjI5irMXcYXuot
+GITHUB_APP_CLIENT_SECRET=
+GITHUB_APP_CALLBACK_URL=http://127.0.0.1:3200/api/integrations/github/callback
+GITHUB_APP_PRIVATE_KEY_PATH=
+STUDIO_GITHUB_PROVIDER=real
+STUDIO_GITHUB_USER_OAUTH=real
+STUDIO_DEV_TEST_LOGIN=0
+STUDIO_DEV_AUTO_SESSION=0
+```
+
+Setup URL RECETTE : `http://127.0.0.1:3200/api/integrations/github/setup`.
+
+`GITHUB_APP_INSTALLATION_ID`, `GITHUB_APP_EXPECTED_OWNER` et `GITHUB_APP_ALLOWED_REPO` ne sont plus requis sur le chemin nominal.
+
+D1 (`GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET`) reste distinct de D9.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/e4-config-dev-manifest.md b/projects/sfia-studio-next/construction/chantiers-actifs/e4-config-dev-manifest.md
index b9d65516f..bcc54315a 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/e4-config-dev-manifest.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/e4-config-dev-manifest.md
@@ -26,4 +26,4 @@ Permissions Repository déclarées : Actions, Contents, Issues, Pull requests, W

 Aucune dépendance nominale à `GITHUB_APP_INSTALLATION_ID`, `GITHUB_APP_EXPECTED_OWNER` ou `GITHUB_APP_ALLOWED_REPO`. Ces variables restent absentes de `.env.local` DEV. `installationPinned=false`.

-Repli : `.env.local.historical-github-app` et dump `.tmp-sfia-review/sfia_next_dev-before-037.dump`, hors Git. RECETTE inchangée.
+Repli : `.env.local.historical-github-app` et dump `.tmp-sfia-review/sfia_next_dev-before-037.dump`, hors Git. RECETTE basculée ensuite vers `sfia-studio-recette` ; voir `e4-config-recette-manifest.md`.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/e4-config-recette-manifest.md b/projects/sfia-studio-next/construction/chantiers-actifs/e4-config-recette-manifest.md
new file mode 100644
index 000000000..4be394d6f
--- /dev/null
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/e4-config-recette-manifest.md
@@ -0,0 +1,27 @@
+# Manifeste E4-CONFIG RECETTE — non secret
+
+Date : 30/12/2026.
+Lane : RECETTE.
+Aucune valeur secrète.
+
+| Champ | Valeur | Qualification |
+| --- | --- | --- |
+| Organisation propriétaire | Sfia-Studio | JWT `/app` observé |
+| Nom / slug | sfia-studio-recette | JWT `/app` observé |
+| App ID | 6462862 | local + JWT `/app` |
+| Client ID | Iv23liMjI5irMXcYXuot | local + JWT `client_id` |
+| Callback OAuth D9 | http://127.0.0.1:3200/api/integrations/github/callback | local |
+| Setup URL | http://127.0.0.1:3200/api/integrations/github/setup | route Studio vérifiée |
+| Redirect on update | activé | déclaré Morris / ChatGPT, NON OBSERVÉ directement ici |
+| OAuth during installation | désactivé | déclaré, NON OBSERVÉ ici |
+| Webhook | désactivé | déclaré, NON OBSERVÉ ici |
+| App installable par d'autres comptes | déclaré | NON OBSERVÉ ici |
+| Client Secret | présent en local | valeur non lue |
+| Clé privée | présente, lisible, PEM valide, mode `0600`, propriétaire `morris` | contenu non lu ; distincte de DEV et de l'ancienne App |
+| Fichier consommé | `/Users/morris/.config/sfia-studio-next/recette/.env.local` | observé via start script |
+
+Permissions déclarées conformes au périmètre E4. Extension : aucune.
+
+Variables historiques absentes de la configuration active : `GITHUB_APP_INSTALLATION_ID`, `GITHUB_APP_EXPECTED_OWNER`, `GITHUB_APP_ALLOWED_REPO`.
+
+Repli : `/Users/morris/.config/sfia-studio-next/recette/.env.local.historical-github-app-5677465`, hors Git, mode `0600`. Ancienne App `5677465` non supprimée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 4720427f7..46416c4d7 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 30/12/2026 — candidat final DEV E4 et recette humaine REAL
+## ÉTAT COURANT — 30/12/2026 — transition RECETTE E4 vers sfia-studio-recette
+
+E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED AND INTEGRATED via PR #720, `main@88989a8570a6aa8ad09ce8395a64b1e45645be26`. E4 candidate `34245c95ab17191d905aad7fa16697aef9cca7d7` on `fix/next-ml5-consolidation-e4`. RECETTE switched to App `6462862` / `sfia-studio-recette`, schema 037, build `07DjrE49_JJ7dGhEulDjb`. Historical REAL grant of `mcleland147` is `REQUIRES_REAUTH`. Human RECETTE R01–R08 pending Morris. E4 NOT FINALLY ACCEPTED. E4 NOT INTEGRATED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Manifeste `exploitation/manifestes/ml5-e4-recette-delivery-manifest-20261230.md`. Procédure `validation-qualite/recettes/recette-e4-recette-morris-20261230.md`.
+
+## ÉTAT PRÉCÉDENT — 30/12/2026 — candidat final DEV E4 et recette humaine REAL

 E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED AND INTEGRATED via PR #720, `main@88989a8570a6aa8ad09ce8395a64b1e45645be26`. E4 DEV final candidate on `fix/next-ml5-consolidation-e4`. Recette humaine REAL deux comptes déclarée par Morris. Traces locales observées pour `mcleland147` / App `6460584` / installation `199302770`. Persistance locale du second compte NON OBSERVÉE. Finitions E4-R01/R02/R03. E4 NOT FINALLY ACCEPTED. E4 NOT INTEGRATED. RECETTE not switched. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. PV `validation-qualite/recettes/recette-e4-github-20261230.md`.

diff --git a/projects/sfia-studio-next/exploitation/manifestes/e4-recette-rollback-20261230.md b/projects/sfia-studio-next/exploitation/manifestes/e4-recette-rollback-20261230.md
new file mode 100644
index 000000000..f2604f94f
--- /dev/null
+++ b/projects/sfia-studio-next/exploitation/manifestes/e4-recette-rollback-20261230.md
@@ -0,0 +1,28 @@
+# Rollback RECETTE E4 — 30/12/2026
+
+Ne pas exécuter sans décision Morris.
+
+## Runtime précédent conservé
+
+- Worktree `/Users/morris/Projects/sfia-wt-recette-aa609affb`
+- HEAD `aa609affbbec136d94abf130d4f4e9b784259483`
+- Build `5cmuWvh7hVo1RDR5yBkbS`
+- Start script backup : `~/.local/share/sfia-studio-next/bin/start-recette-ml5.sh.*.pre-e4-cutover.bak`
+- Config historique : `~/.config/sfia-studio-next/recette/.env.local.historical-github-app-5677465`
+
+## Base
+
+Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e4-20261230T104533Z.dump`
+SHA-256 : `b828cb72a6ca61e295f4b4d4bfad3d13d369b5e533b73860d562d0c6ca392375`
+
+La migration 037 est additive. Un rollback runtime peut conserver la colonne `app_id`.
+Restaurer la sauvegarde seulement si une perte ou une corruption est constatée.
+
+## Gestes
+
+1. Arrêter le LaunchAgent RECETTE.
+2. Restaurer le start script et le plist précédents.
+3. Restaurer `.env.local` depuis la copie historique `5677465`.
+4. Relancer RECETTE sur le worktree `aa609affb`.
+5. Vérifier `/login` 200 et les compteurs de patrimoine.
+6. Ne pas supprimer l'ancienne App ni ses installations.
diff --git a/projects/sfia-studio-next/exploitation/manifestes/ml5-e4-recette-delivery-manifest-20261230.md b/projects/sfia-studio-next/exploitation/manifestes/ml5-e4-recette-delivery-manifest-20261230.md
new file mode 100644
index 000000000..5bb9916ef
--- /dev/null
+++ b/projects/sfia-studio-next/exploitation/manifestes/ml5-e4-recette-delivery-manifest-20261230.md
@@ -0,0 +1,27 @@
+# Manifeste ENV-01 — ML5 E4 transition RECETTE — 2026-12-30
+
+`delivery_id`: ML5-E4-RECETTE-20261230
+
+| Champ | DEV | RECETTE |
+| --- | --- | --- |
+| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
+| lane | DEV | RECETTE |
+| SHA runtime | `245bae8981cfe1393710e993f8fc005806e46359` | `34245c95ab17191d905aad7fa16697aef9cca7d7` |
+| `web_tree` runtime | `2cc4f3335ed0381b35c104856bce00b915dcad75` | `89ab86b4bb8148d92920ced530abf705157002fa` |
+| `build_id` | `mBzLbR4SlQD7vR6dlCub-` | `07DjrE49_JJ7dGhEulDjb` |
+| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e4` | `/Users/morris/Projects/sfia-wt-recette-34245c95a` |
+| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
+| Schéma | 037 | 037 |
+| App | `6460584` / `sfia-studio-dev` | `6462862` / `sfia-studio-recette` |
+| Version package | `0.0.0-dev` | `0.0.0-dev` |
+
+Sauvegarde RECETTE : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e4-20261230T104533Z.dump`
+SHA-256 : `b828cb72a6ca61e295f4b4d4bfad3d13d369b5e533b73860d562d0c6ca392375`
+Restore isolé : compteurs 4 / 39 / 211 / 132 / 211 / 1346 / 18 / 26. Trois GRANT ignorés faute des rôles `sfia_admin_collector*` sur le conteneur de restore.
+
+Rollback runtime RECETTE : worktree `sfia-wt-recette-aa609affb`, build `5cmuWvh7hVo1RDR5yBkbS`. Voir `e4-recette-rollback-20261230.md`.
+
+Smoke RECETTE : `/login` 200, test login 403, Setup URL sans session → `/login`, statut/authorize 401, D1 OAuth vers GitHub, grant Morris `REQUIRES_REAUTH`.
+DEV inchangé : `/login` 200, test login disponible, build `mBzLbR4SlQD7vR6dlCub-`.
+Branche projet locale uniquement. Pas de push. Pas de PR. Pas de merge.
+E4 RECETTE CANDIDATE DEPLOYED. HUMAN RECETTE PENDING. E4 NOT FINALLY ACCEPTED. NO RELEASE.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 928c4bc92..fefd73049 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,8 +1,8 @@
 # SFIA Studio Next — Living Roadmap

-## Checkpoint courant sur branche candidate — 30/12/2026 — candidat final DEV E4 et recette humaine REAL
+## Checkpoint courant sur branche candidate — 30/12/2026 — transition RECETTE E4

-**E4 DEV FINAL CANDIDATE. TWO-ACCOUNT HUMAN REAL RECETTE DECLARED BY MORRIS. LOCAL SECOND-ACCOUNT PERSISTENCE NOT OBSERVED. E4 NOT FINALLY ACCEPTED. E4 NOT INTEGRATED.** Morris a déclaré PASS les essais REAL des deux comptes sur DEV. Les traces locales confirment le compte `mcleland147`, l'App `6460584` et l'installation `199302770`. Aucun utilisateur, session ou grant du second compte n'était persisté dans `sfia_next_dev` au contrôle. Finitions : retrait de `Plus tard`, messages de retour caducs, actualisation automatique après Setup URL. Transition RECETTE non autorisée. [PV](../validation-qualite/recettes/recette-e4-github-20261230.md). [As-built](../architecture-technique/e4-github-open-as-built.md). **E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED AND INTEGRATED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.**
+**E4 RECETTE CANDIDATE DEPLOYED. HUMAN RECETTE R01-R08 PENDING. E4 NOT FINALLY ACCEPTED. E4 NOT INTEGRATED.** RECETTE `:3200` sert le candidat `34245c95ab17191d905aad7fa16697aef9cca7d7` avec l'App `sfia-studio-recette` (`6462862`). Le grant REAL historique de `mcleland147` est `REQUIRES_REAUTH`. DEV `:3100` reste inchangé. La recette humaine RECETTE est à exécuter par Morris. [Procédure](../validation-qualite/recettes/recette-e4-recette-morris-20261230.md). [As-built](../architecture-technique/e4-github-open-as-built.md). **E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED AND INTEGRATED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.**

 ## Checkpoint précédent sur branche candidate — 30/12/2026 — acceptation Morris E3 et intégration autorisée

diff --git a/projects/sfia-studio-next/validation-qualite/recettes/recette-e4-github-20261230.md b/projects/sfia-studio-next/validation-qualite/recettes/recette-e4-github-20261230.md
index 1f2dc6e63..b31036ccd 100644
--- a/projects/sfia-studio-next/validation-qualite/recettes/recette-e4-github-20261230.md
+++ b/projects/sfia-studio-next/validation-qualite/recettes/recette-e4-github-20261230.md
@@ -7,7 +7,7 @@ Lane : DEV `http://127.0.0.1:3100`. NO RELEASE.
 E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED AND INTEGRATED.
 TWO-ACCOUNT HUMAN REAL RECETTE DECLARED BY MORRIS.
 LOCAL SECOND-ACCOUNT PERSISTENCE NOT OBSERVED.
-E4 RECETTE TRANSITION NOT AUTHORIZED.
+E4 RECETTE TRANSITION EXECUTED — HUMAN RECETTE R01-R08 PENDING.

 Ce procès-verbal enregistre une recette humaine déclarée. Il ne transforme pas ces essais en preuves automatisées.

@@ -75,7 +75,7 @@ Ces finitions sont postérieures à la déclaration Morris. Leur vérification n
 - Preuve locale de persistance du second compte : NOT OBSERVED.
 - Preuves visuelles Morris : non jointes à ce PV.
 - Lecture Git REAL complémentaire hors déclaration : NOT PROVEN dans ce cycle si non rejouée.
-- Transition RECETTE non autorisée.
+- Recette humaine RECETTE R01–R08 encore à exécuter.
 - E4 non accepté définitivement.

 ## 5. Décision attendue
diff --git a/projects/sfia-studio-next/validation-qualite/recettes/recette-e4-recette-morris-20261230.md b/projects/sfia-studio-next/validation-qualite/recettes/recette-e4-recette-morris-20261230.md
new file mode 100644
index 000000000..7d197067d
--- /dev/null
+++ b/projects/sfia-studio-next/validation-qualite/recettes/recette-e4-recette-morris-20261230.md
@@ -0,0 +1,63 @@
+# Recette Morris — E4 RECETTE
+
+Date : 30/12/2026.
+Lane : RECETTE `http://127.0.0.1:3200`.
+Candidat : `34245c95ab17191d905aad7fa16697aef9cca7d7`.
+NO RELEASE. E4 NOT FINALLY ACCEPTED.
+
+Utiliser un profil navigateur distinct de DEV. Réserve cookies same-host.
+
+Ne pas transmettre de secret.
+
+## R01 — Connexion D1 et portefeuille
+
+Se connecter avec GitHub.
+Vérifier login, avatar, portefeuille et projets existants.
+
+## R02 — Autorisation de sfia-studio-recette
+
+Ouvrir Paramètres / Intégrations.
+L'état attendu avant reconnexion est `REQUIRES_REAUTH`, pas `CONNECTED`.
+Lancer `Connecter GitHub` et autoriser `sfia-studio-recette`.
+
+## R03 — Installation et sélection des dépôts
+
+Installer l'App si besoin.
+Sélectionner les dépôts sur GitHub.
+Le `installation_id` navigateur ne vaut pas autorité.
+
+## R04 — Découverte exacte
+
+Vérifier que seuls les dépôts réellement autorisés apparaissent.
+Aucun faux `CONNECTED`.
+
+## R05 — Retrait / réajout et retour automatique
+
+Retirer puis réajouter un dépôt dans GitHub.
+Vérifier le retour automatique dans Studio et l'inventaire actualisé.
+Le bouton `Actualiser les accès` reste disponible.
+Le bouton `Plus tard` est absent.
+
+## R06 — Déconnexion D9 sans perte D1
+
+Déconnecter GitHub dans Studio.
+Vérifier que la session Studio D1 reste active.
+Reconnecter D9 sans réinstaller si l'installation existe encore.
+
+## R07 — Lecture Git et liens historiques
+
+Ouvrir un projet déjà rattaché.
+Vérifier la lecture Git autorisée et la conservation des liens historiques.
+Aucune écriture Git REAL sans mandat.
+
+## R08 — Isolation de deux comptes
+
+Répéter R01–R04 avec le second compte sur la même instance.
+Corréler ensuite les identités, PilotId, sessions et grants locaux.
+La persistance DEV du second compte restait NON OBSERVÉE ; cette corrélation RECETTE est à faire pendant cette recette.
+
+## Hors recette
+
+Pas d'acceptation finale E4.
+Pas d'intégration Git.
+Pas de release.
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-app-config.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-app-config.ts
index 6892b1675..5df4d2985 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/github-app-config.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-app-config.ts
@@ -18,8 +18,8 @@ export type GitHubAppLaneProfile = {

 /**
  * Explicit lane → App registration map. No silent DEV↔RECETTE fallback.
- * DEV binds the public App `sfia-studio-dev`. RECETTE keeps the historical
- * registration until a distinct RECETTE transition mandate.
+ * DEV binds the public App `sfia-studio-dev`. RECETTE binds the public App
+ * `sfia-studio-recette` after the E4 transition mandate.
  */
 export const GITHUB_APP_LANE_PROFILES: Record<StudioGithubAppLane, GitHubAppLaneProfile> = {
   DEV: {
@@ -29,9 +29,9 @@ export const GITHUB_APP_LANE_PROFILES: Record<StudioGithubAppLane, GitHubAppLane
     callbackUrl: "http://127.0.0.1:3100/api/integrations/github/callback",
   },
   RECETTE: {
-    appId: "5677465",
-    slug: "sfia-studio-next-recette",
-    clientId: null,
+    appId: "6462862",
+    slug: "sfia-studio-recette",
+    clientId: "Iv23liMjI5irMXcYXuot",
     callbackUrl: "http://127.0.0.1:3200/api/integrations/github/callback",
   },
 };
@@ -47,6 +47,16 @@ export const GITHUB_APP_HISTORICAL_DEV = {
   allowedFullName: "mcleland147/chantiers360",
 } as const;

+/**
+ * Historical RECETTE registration preserved for rollback documentation only.
+ * Nominal RECETTE checks must not accept this App ID.
+ */
+export const GITHUB_APP_HISTORICAL_RECETTE = {
+  appId: "5677465",
+  slug: "sfia-studio-next-recette",
+  installationId: "180092114",
+} as const;
+
 /**
  * Fixture aliases retained for unit tests of the installation-to-server helper.
  * Runtime product authority never uses these as a sandbox gate.
@@ -393,7 +403,7 @@ export function parseFullName(fullName: string): { owner: string; name: string }

 /**
  * A stored D9 grant belongs to one App registration.
- * Missing app id on DEV is treated as the historical registration and cannot be reused.
+ * Missing app id is treated as a historical registration and cannot be reused.
  */
 export function authorizationMatchesCurrentApp(input: {
   storedAppId: string | null | undefined;
@@ -403,5 +413,6 @@ export function authorizationMatchesCurrentApp(input: {
   const current = resolveExpectedGitHubAppProfile(lane).appId;
   const stored = (input.storedAppId ?? "").trim();
   if (stored) return stored === current;
-  return lane !== "DEV";
+  // Missing app id is a historical grant and cannot be reused on either lane.
+  return false;
 }
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.test.ts b/projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.test.ts
index dca6d0786..e037fca36 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.test.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.test.ts
@@ -21,12 +21,13 @@ describe("E4 GitHub open integration CI", () => {
     expect(GITHUB_APP_LANE_PROFILES.DEV.appId).not.toBe(GITHUB_APP_LANE_PROFILES.RECETTE.appId);
   });

-  it("refuses reuse of a historical DEV grant and keeps RECETTE historical rows readable", () => {
+  it("refuses reuse of historical DEV and RECETTE grants after the App switch", () => {
     expect(authorizationMatchesCurrentApp({ storedAppId: null, lane: "DEV" })).toBe(false);
     expect(authorizationMatchesCurrentApp({ storedAppId: "5670639", lane: "DEV" })).toBe(false);
     expect(authorizationMatchesCurrentApp({ storedAppId: "6460584", lane: "DEV" })).toBe(true);
-    expect(authorizationMatchesCurrentApp({ storedAppId: null, lane: "RECETTE" })).toBe(true);
-    expect(authorizationMatchesCurrentApp({ storedAppId: "5677465", lane: "RECETTE" })).toBe(true);
+    expect(authorizationMatchesCurrentApp({ storedAppId: null, lane: "RECETTE" })).toBe(false);
+    expect(authorizationMatchesCurrentApp({ storedAppId: "5677465", lane: "RECETTE" })).toBe(false);
+    expect(authorizationMatchesCurrentApp({ storedAppId: "6462862", lane: "RECETTE" })).toBe(true);
   });

   it("classifies missing, suspended and multi-account installations without a pinned id", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/e4-github-open.test.ts b/projects/sfia-studio-next/web/tests/unit/e4-github-open.test.ts
index cd50b160f..b5b20c9f5 100644
--- a/projects/sfia-studio-next/web/tests/unit/e4-github-open.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/e4-github-open.test.ts
@@ -15,7 +15,9 @@ describe("E4 open GitHub integration contracts", () => {
     expect(GITHUB_APP_LANE_PROFILES.DEV.appId).toBe("6460584");
     expect(GITHUB_APP_LANE_PROFILES.DEV.slug).toBe("sfia-studio-dev");
     expect(GITHUB_APP_LANE_PROFILES.DEV.clientId).toBe("Iv23liXYkvr68U7B2mo9");
-    expect(GITHUB_APP_LANE_PROFILES.RECETTE.appId).toBe("5677465");
+    expect(GITHUB_APP_LANE_PROFILES.RECETTE.appId).toBe("6462862");
+    expect(GITHUB_APP_LANE_PROFILES.RECETTE.slug).toBe("sfia-studio-recette");
+    expect(GITHUB_APP_LANE_PROFILES.RECETTE.clientId).toBe("Iv23liMjI5irMXcYXuot");
     expect(GITHUB_APP_LANE_PROFILES.DEV.appId).not.toBe(GITHUB_APP_LANE_PROFILES.RECETTE.appId);
     expect(GITHUB_APP_HISTORICAL_DEV.appId).toBe("5670639");
     expect(githubAppInstallUrl(GITHUB_APP_LANE_PROFILES.DEV)).toBe(
diff --git a/projects/sfia-studio-next/web/tests/unit/github-app-config.test.ts b/projects/sfia-studio-next/web/tests/unit/github-app-config.test.ts
index 40e765ca6..2a11caa4b 100644
--- a/projects/sfia-studio-next/web/tests/unit/github-app-config.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/github-app-config.test.ts
@@ -203,7 +203,9 @@ describe("github-app-config", () => {
     expect(authorizationMatchesCurrentApp({ storedAppId: "5670639" })).toBe(false);
     expect(authorizationMatchesCurrentApp({ storedAppId: "6460584" })).toBe(true);
     process.env.STUDIO_LANE = "RECETTE";
-    expect(authorizationMatchesCurrentApp({ storedAppId: null, lane: "RECETTE" })).toBe(true);
+    expect(authorizationMatchesCurrentApp({ storedAppId: null, lane: "RECETTE" })).toBe(false);
+    expect(authorizationMatchesCurrentApp({ storedAppId: "5677465", lane: "RECETTE" })).toBe(false);
+    expect(authorizationMatchesCurrentApp({ storedAppId: "6462862", lane: "RECETTE" })).toBe(true);
   });

   it("WRITE allowlist helper stays fixture-only and never infers WRITE from READ", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/github-app-user-oauth.test.ts b/projects/sfia-studio-next/web/tests/unit/github-app-user-oauth.test.ts
index 6f1287738..37e3a3e03 100644
--- a/projects/sfia-studio-next/web/tests/unit/github-app-user-oauth.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/github-app-user-oauth.test.ts
@@ -194,19 +194,20 @@ describe("github-app-user-oauth helpers", () => {
   it("accepts RECETTE callback and App identity under STUDIO_LANE=RECETTE", () => {
     const recette = GITHUB_APP_LANE_PROFILES.RECETTE;
     process.env.STUDIO_LANE = "RECETTE";
-    process.env.GITHUB_APP_CLIENT_ID = "Iv1.recette-client";
+    process.env.GITHUB_APP_CLIENT_ID = recette.clientId!;
     process.env.GITHUB_APP_CLIENT_SECRET = "secret";
     process.env.GITHUB_APP_CALLBACK_URL = recette.callbackUrl;
     process.env.GITHUB_APP_ID = recette.appId;
     const config = readGitHubAppUserOauthConfig();
     expect(config.appId).toBe(recette.appId);
+    expect(config.clientId).toBe("Iv23liMjI5irMXcYXuot");
     expect(config.callbackUrl).toBe(recette.callbackUrl);
   });

   it("rejects DEV callback under STUDIO_LANE=RECETTE", () => {
     const recette = GITHUB_APP_LANE_PROFILES.RECETTE;
     process.env.STUDIO_LANE = "RECETTE";
-    process.env.GITHUB_APP_CLIENT_ID = "Iv1.recette-client";
+    process.env.GITHUB_APP_CLIENT_ID = recette.clientId!;
     process.env.GITHUB_APP_CLIENT_SECRET = "secret";
     process.env.GITHUB_APP_CALLBACK_URL = GITHUB_APP_LANE_PROFILES.DEV.callbackUrl;
     process.env.GITHUB_APP_ID = recette.appId;
```
