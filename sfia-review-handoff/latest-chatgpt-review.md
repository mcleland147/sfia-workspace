# Review Pack FULL — E3-R01 capture et projection du profil GitHub

- Date : 2026-12-29 22:26 CET
- Cycle : 08 Delivery / Implémentation
- Profil : Critical
- Typologie : INC
- Mandat : D3
- Review pack : FULL, mono-cycle
- Review Handoff Git : REQUIRED / PUBLISH-IN-CYCLE
- Versioning : NO RELEASE

## Verdict

READY FOR MORRIS E3 TARGETED REAL RECETTE — CORRECTIVE CANDIDATE DELIVERED TO DEV AND RECETTE — WITH CARRIED RESERVES.

Niveau de preuve :
- DETERMINISTIC PROVEN
- POSTGRESQL PROVEN
- BROWSER PROVEN
- REAL BOUNDARY PROVEN : non exécuté après correctif
- END-TO-END REAL PROVEN : non exécuté
- TWO-ACCOUNT REAL QUALIFICATION NOT RUN

E3 NOT ACCEPTED.

## Git Truth Check initial

- Worktree `/Users/morris/Projects/sfia-wt-next-ml5-e3`
- Branche `fix/next-ml5-consolidation-e3`
- HEAD `1abe04877aa31f6f7ce581cc4c7624ecf86d0e3d`
- Construction précédente `d487ec9c920c498b6b2166173b8548a565ce0b3a`
- Arbre web précédent `1880729eb598c7dae4752877329a3c12889cece7`
- `origin/main` `626cbc390805e5fafce6b93362d376c6ca82147d`
- Handoff précédent `14bcc3e3f71ad9a3fc4ce06fed197ed3ee4dce58` blob `2a4eefa3fa6f73c8e0ed1e5db148b4f9669423c7`
- Branche projet non publiée

## Git Truth Check final

- HEAD `c8df1ee7f60709d6c06eea1dd3e95ecebf2cafa8`
- Construction `aa609affbbec136d94abf130d4f4e9b784259483`
- Arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`
- Pas de push projet

## Sources

SEF, roadmap, ENV-01, versioning, nommage, accès et portefeuille, décisions 06/12 et 16/12, contrat E3 7.1-7.5, as-built E3, manifeste E3, recette E3, handoff précédent, routing guide, template, operating model, guardrails, carte CKC cycle 08 fallback, validation checklist.

## Anomalie Morris

Première recette KO : Portefeuille accessible, rail et bandeau `Compte GitHub` / `?`, login et avatar absents. Intégrations D9 connecté, non probant pour D1.

Constat RECETTE après recette, sans PII : 4 users, 0 login persisté, 2 images présentes, 2 comptes GitHub, sessions github-oauth actives.

## Cause démontrée

Better Auth 1.7.16 `parseAdditionalUserInputFromProviderProfile` ignore `input: false`.
Preuve exécutée : `input: false` → `{}` ; `input: true` → `{ githubLogin: "octocat" }`.
`mapProfileToUser` produisait le login, le parseur OAuth le jetait à la création et à la réauthentification.
`refreshGithubProfileFromAttestedAuth` relisait seulement la base.
L'UI masquait aussi l'avatar tant que le login manquait.

Chaîne : GitHub `/user` → mapProfileToUser OK → parseur OAuth DROP → users.github_login NULL → session/profile neutre → shell `Compte GitHub` / `?`.

## Correctif

Capture attestée à la création de session via le jeton OAuth serveur et `GET https://api.github.com/user`. Vérification de l'identifiant numérique. Pas d'appel à chaque navigation. `input: false` conservé contre l'écriture client. Avatar affiché dès URL valide hors mode test. Rechargement au focus / visibilité.

## Diff stat

```
 .../e3-identite-github-as-built.md                 |  62 +++++-------
 .../construction/delivery-history.md               |   6 +-
 ...5-e3-r01-identity-delivery-manifest-20261229.md |  30 ++++++
 projects/sfia-studio-next/governance/roadmap.md    |   6 +-
 .../recettes/recette-e3-r01-identite-20261229.md   |  17 ++++
 .../web/src/components/shell/AccountIdentity.tsx   |  99 ++++++++++--------
 .../web/src/domains/identity/github-profile.ts     |  66 +++++++++++-
 .../continuous-integration/e3-identity.browser.ts  |  41 ++++++++
 .../continuous-integration/e3-identity.test.ts     | 111 ++++++++++++++-------
 .../tests/integration/e3-github-profile.pg.test.ts |  19 ++--
 .../web/tests/unit/e3-github-profile.test.ts       |  17 ++++
 11 files changed, 344 insertions(+), 130 deletions(-)
```

## Contenu intégral des fichiers créés

### `projects/sfia-studio-next/exploitation/manifestes/ml5-e3-r01-identity-delivery-manifest-20261229.md`

```
# Manifeste ENV-01 — ML5 E3-R01 identité GitHub — 2026-12-29

`delivery_id`: ML5-E3-R01-IDENTITY-20261229

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| SHA de construction | `aa609affbbec136d94abf130d4f4e9b784259483` | idem |
| `web_tree` | `44af58b9773ee95a36dae9ab3434f3ee25ddbdef` | idem |
| `build_id` | `8GMNVZ0uiZHB0luZeTsDL` | `5cmuWvh7hVo1RDR5yBkbS` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e3` | `/Users/morris/Projects/sfia-wt-recette-aa609affb` |
| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 036 | 036 |
| Version package | `0.0.0-dev` | `0.0.0-dev` |

Sauvegarde DEV : `/Users/morris/Projects/sfia-recette-backups/dev-pre-ml5-e3-r01-20261229T212423Z.dump`
SHA-256 : `c18cd26be58fb2882ed4175be4a7d5b88435e1beee8bca60e859915901e84b93`

Sauvegarde RECETTE : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e3-r01-20261229T212424Z.dump`
SHA-256 : `4ce31c36352a9cad2f252d4351c7ebb139de667e4fa753ee8eed426618342539`
Restore isolé : compteurs 39/211/10/1346, users 4 / logins persistés 0.

Rollback runtime RECETTE : worktree `sfia-wt-recette-d487ec9c9`, build `g427jhaKpHRNyhEpkgxXz`.
Rollback runtime DEV : build précédent `MslmmPxbX11uEXQPGHNNC`.

Smoke DEV et RECETTE : `/login` 200. Compteurs RECETTE après cutover : 39/211/10/1346.
Les logins RECETTE restent nuls jusqu'à la prochaine authentification GitHub Morris.
Branche projet locale uniquement. Pas de push. Pas de PR. Pas de merge.
E3-R01 CORRECTIVE CANDIDATE DELIVERED. E3 NOT ACCEPTED. NO RELEASE.
```
### `projects/sfia-studio-next/validation-qualite/recettes/recette-e3-r01-identite-20261229.md`

```
# Recette ciblée Morris — E3-R01

Première recette E3 : KO. Candidat correctif livré DEV et RECETTE. E3 NOT ACCEPTED.

## Contrôle REAL à exécuter

1. Ouvrir RECETTE `http://127.0.0.1:3200`.
2. Se réauthentifier avec GitHub. Une session déjà ouverte ne suffit pas : la capture a lieu à la création de session.
3. Vérifier le login GitHub réel et l'avatar, ou l'initiale, dans le rail Portefeuille, le rail Projet et le bandeau.
4. Vérifier que `Pilote` reste le rôle métier dans le fil et le Journal.
5. Vérifier que Intégrations D9 reste distinct de l'identité Studio.

Preuve non sensible après réauthentification : le rail ne doit plus afficher `Compte GitHub` / `?` si GitHub a fourni un login.

## Second compte

TWO-ACCOUNT REAL QUALIFICATION NOT RUN.
```


## As-built actualisé

```markdown
# E3 — Identité utilisateur GitHub as-built

Date : 29/12/2026. Statut : E3-R01 CORRECTIVE CANDIDATE DELIVERED — MORRIS TARGETED REAL RECETTE PENDING — NOT ACCEPTED — NOT MERGED.
Candidat de construction `aa609affbbec136d94abf130d4f4e9b784259483`, arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`.
Schéma 036. NO RELEASE.

## Première recette Morris — KO

Après déconnexion, reconnexion, réauthentification GitHub et navigation privée, le rail et le bandeau affichaient `Compte GitHub` et `?`. La page Intégrations D9 montrait GitHub connecté. Cette connexion D9 n'est pas une preuve du profil OAuth D1.

Constat RECETTE après cette recette, sans donnée personnelle : 4 users, 0 `github_login`, 2 images présentes, 2 comptes GitHub OAuth, sessions `github-oauth` actives.

## Cause démontrée

Better Auth 1.7.16 `parseAdditionalUserInputFromProviderProfile` ignore tout champ additionnel `input: false`.

`mapProfileToUser` produisait bien `githubLogin`, mais le parseur OAuth renvoyait `{}` à la création et à la réauthentification. `users.github_login` restait nul. `refreshGithubProfileFromAttestedAuth` relisait seulement la base, donc ne récupérait pas le profil fournisseur.

Effet secondaire : l'avatar n'était affiché que si `visualKind === github-login`. Une image déjà persistée restait masquée tant que le login manquait.

Preuve exécutée sur la version verrouillée :

- `input: false` → `{}`
- `input: true` → `{ githubLogin: "octocat" }`

## Correctif

`githubLogin` reste `input: false` pour interdire une écriture client.

À la création de session GitHub uniquement, `refreshGithubProfileFromAttestedAuth` :

1. vérifie le compte GitHub numérique et le PilotId ;
2. lit le jeton OAuth serveur déjà stocké ;
3. appelle `GET https://api.github.com/user` ;
4. refuse un identifiant numérique divergent ;
5. persiste le login et l'avatar attestés.

Aucun appel fournisseur à chaque navigation. Aucun login déduit d'un e-mail, d'un dépôt ou de D9. Aucune nouvelle migration.

L'avatar s'affiche dès qu'une URL https valide est disponible, hors mode test. Le profil se recharge au focus et au retour de visibilité, et disparaît si `/api/session/profile` refuse la session.

## Preuves de ce cycle

DETERMINISTIC PROVEN : parseur Better Auth, sanitisation, fallback, mode test.
POSTGRESQL PROVEN : capture attestée mockée, même PilotId, conflit refusé.
BROWSER PROVEN : CI login serveur projeté puis session perdue ; DEV mode test distinct.
REAL BOUNDARY PROVEN : non exécuté après correctif. Réservé à Morris.
TWO-ACCOUNT REAL QUALIFICATION NOT RUN.

## Réserves

Cookies same-host. Recette REAL Morris pending. Second compte REAL ouvert. Les sessions RECETTE déjà ouvertes ne recapturent le profil qu'à la prochaine authentification GitHub.
```

## Diff utile complet depuis le HEAD initial du cycle

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/e3-identite-github-as-built.md b/projects/sfia-studio-next/architecture-technique/e3-identite-github-as-built.md
index a7d885d4a..370d3f1e1 100644
--- a/projects/sfia-studio-next/architecture-technique/e3-identite-github-as-built.md
+++ b/projects/sfia-studio-next/architecture-technique/e3-identite-github-as-built.md
@@ -1,60 +1,52 @@
 # E3 — Identité utilisateur GitHub as-built

-Date : 29/12/2026. Statut : IMPLEMENTED — MORRIS RECETTE PENDING — NOT ACCEPTED — NOT MERGED.
-Candidat de construction `d487ec9c920c498b6b2166173b8548a565ce0b3a`, arbre web `1880729eb598c7dae4752877329a3c12889cece7`.
+Date : 29/12/2026. Statut : E3-R01 CORRECTIVE CANDIDATE DELIVERED — MORRIS TARGETED REAL RECETTE PENDING — NOT ACCEPTED — NOT MERGED.
+Candidat de construction `aa609affbbec136d94abf130d4f4e9b784259483`, arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`.
 Schéma 036. NO RELEASE.

-## Capture OAuth
+## Première recette Morris — KO

-Better Auth 1.7.16 reste l'autorité de session. Le fournisseur GitHub conserve les scopes par défaut `read:user` et `user:email`. Aucun scope dépôt n'est demandé.
+Après déconnexion, reconnexion, réauthentification GitHub et navigation privée, le rail et le bandeau affichaient `Compte GitHub` et `?`. La page Intégrations D9 montrait GitHub connecté. Cette connexion D9 n'est pas une preuve du profil OAuth D1.

-À chaque authentification GitHub :
+Constat RECETTE après cette recette, sans donnée personnelle : 4 users, 0 `github_login`, 2 images présentes, 2 comptes GitHub OAuth, sessions `github-oauth` actives.

-1. `mapProfileToUser` lit `profile.login` attesté par GitHub et le sanitise.
-2. `users.image` continue de recevoir `avatar_url`.
-3. `user.additionalFields.githubLogin` persiste le login, avec `input: false` pour interdire une écriture client.
-4. `overrideUserInfoOnSignIn: true` actualise login et avatar à la réauthentification.
-5. `user.create.after` provisionne le Pilote. L'ordre historique peut précéder la ligne `accounts`.
-6. `session.create.after` rappelle `ensurePilotForAuthUser`, puis `refreshGithubProfileFromAttestedAuth`.
+## Cause démontrée

-L'identité numérique `accounts.account_id` / `pilots.github_user_id` reste la clé d'association. Un changement de login ou d'avatar ne recrée pas le Pilote et ne réécrit pas `displayName`. Un conflit d'association échoue sans reliaison.
+Better Auth 1.7.16 `parseAdditionalUserInputFromProviderProfile` ignore tout champ additionnel `input: false`.

-Aucun backfill par e-mail, nom complet, propriétaire de dépôt ou identité D9.
+`mapProfileToUser` produisait bien `githubLogin`, mais le parseur OAuth renvoyait `{}` à la création et à la réauthentification. `users.github_login` restait nul. `refreshGithubProfileFromAttestedAuth` relisait seulement la base, donc ne récupérait pas le profil fournisseur.

-## Persistance
+Effet secondaire : l'avatar n'était affiché que si `visualKind === github-login`. Une image déjà persistée restait masquée tant que le login manquait.

-Migration additive `036_github_login_profile.sql` : `users.github_login text` nullable. Les comptes historiques restent sans login jusqu'à la prochaine authentification GitHub.
+Preuve exécutée sur la version verrouillée :

-## Projection
+- `input: false` → `{}`
+- `input: true` → `{ githubLogin: "octocat" }`

-`GET /api/session/profile` réutilise `requireStudioSession`. Réponse privée `cache-control: private, no-store` :
+## Correctif

-- `githubLogin`
-- `avatarUrl`
-- `authMode`
-- `visualKind`
-- `primaryLabel`
-- `initial`
+`githubLogin` reste `input: false` pour interdire une écriture client.

-Aucun token, e-mail, identifiant GitHub numérique ou profil tiers.
+À la création de session GitHub uniquement, `refreshGithubProfileFromAttestedAuth` :

-Le shell charge cette projection seule. Il ne charge pas le portefeuille pour afficher le compte. Une génération de requête ignore une réponse tardive après changement de surface ou de session.
+1. vérifie le compte GitHub numérique et le PilotId ;
+2. lit le jeton OAuth serveur déjà stocké ;
+3. appelle `GET https://api.github.com/user` ;
+4. refuse un identifiant numérique divergent ;
+5. persiste le login et l'avatar attestés.

-## Affichage
+Aucun appel fournisseur à chaque navigation. Aucun login déduit d'un e-mail, d'un dépôt ou de D9. Aucune nouvelle migration.

-- Login attesté, sinon `Compte GitHub`.
-- Avatar https, sinon initiale du login, sinon `?`.
-- Mode `dev-test-login` : `Accès de test` et `Mode test — non OAuth`.
-- `Pilote` reste le rôle métier dans le fil, le Journal et les décisions.
+L'avatar s'affiche dès qu'une URL https valide est disponible, hors mode test. Le profil se recharge au focus et au retour de visibilité, et disparaît si `/api/session/profile` refuse la session.

 ## Preuves de ce cycle

-DETERMINISTIC PROVEN : sanitisation, fallback, mode test, mapping Better Auth.
-POSTGRESQL PROVEN : même PilotId après changement de login, isolation de deux comptes, conflit d'association, migration 036.
-BROWSER PROVEN : CI shell `Compte GitHub` sans login inventé ; DEV rail, bandeau et paramètres en mode test distinct.
-REAL BOUNDARY PROVEN : non exécuté. Réservé à Morris.
+DETERMINISTIC PROVEN : parseur Better Auth, sanitisation, fallback, mode test.
+POSTGRESQL PROVEN : capture attestée mockée, même PilotId, conflit refusé.
+BROWSER PROVEN : CI login serveur projeté puis session perdue ; DEV mode test distinct.
+REAL BOUNDARY PROVEN : non exécuté après correctif. Réservé à Morris.
 TWO-ACCOUNT REAL QUALIFICATION NOT RUN.

 ## Réserves

-Cookies same-host. REAL OAuth Morris pending. Second compte REAL indisponible. Comptes RECETTE encore sans login persisté jusqu'à réauthentification.
+Cookies same-host. Recette REAL Morris pending. Second compte REAL ouvert. Les sessions RECETTE déjà ouvertes ne recapturent le profil qu'à la prochaine authentification GitHub.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 25e173293..35c35fbd4 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 29/12/2026 — E3 identité GitHub livré DEV et RECETTE
+## ÉTAT COURANT — 29/12/2026 — E3-R01 correctif identité GitHub livré DEV et RECETTE
+
+E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 NOT ACCEPTED. E3 NOT MERGED. Première recette Morris KO. Cause : Better Auth 1.7.16 n'écrit pas `githubLogin` lorsque le champ est `input: false`. Correctif livré : capture attestée à la création de session. Candidat `aa609affbbec136d94abf130d4f4e9b784259483`, arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`. DEV build `8GMNVZ0uiZHB0luZeTsDL`. RECETTE build `5cmuWvh7hVo1RDR5yBkbS`, worktree `sfia-wt-recette-aa609affb`. Schéma 036. Recette REAL ciblée pending. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. NO PR FOR E3. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 29/12/2026 — E3 identité GitHub livré DEV et RECETTE

 E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. PR #719, `main@626cbc390805e5fafce6b93362d376c6ca82147d`, CI post-merge `52608570975` SUCCESS. E3 IMPLEMENTED. E3 MORRIS RECETTE PENDING. E3 NOT ACCEPTED. E3 NOT MERGED. Candidat `d487ec9c920c498b6b2166173b8548a565ce0b3a`, arbre web `1880729eb598c7dae4752877329a3c12889cece7`. DEV `http://127.0.0.1:3100` build `MslmmPxbX11uEXQPGHNNC`. RECETTE `http://127.0.0.1:3200` build `g427jhaKpHRNyhEpkgxXz`, worktree `sfia-wt-recette-d487ec9c9`. Schéma 036. Login GitHub et avatar projetés. REAL OAuth Morris pending. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. NO PR FOR E3. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/exploitation/manifestes/ml5-e3-r01-identity-delivery-manifest-20261229.md b/projects/sfia-studio-next/exploitation/manifestes/ml5-e3-r01-identity-delivery-manifest-20261229.md
new file mode 100644
index 000000000..f6a67c968
--- /dev/null
+++ b/projects/sfia-studio-next/exploitation/manifestes/ml5-e3-r01-identity-delivery-manifest-20261229.md
@@ -0,0 +1,30 @@
+# Manifeste ENV-01 — ML5 E3-R01 identité GitHub — 2026-12-29
+
+`delivery_id`: ML5-E3-R01-IDENTITY-20261229
+
+| Champ | DEV | RECETTE |
+| --- | --- | --- |
+| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
+| lane | DEV | RECETTE |
+| SHA de construction | `aa609affbbec136d94abf130d4f4e9b784259483` | idem |
+| `web_tree` | `44af58b9773ee95a36dae9ab3434f3ee25ddbdef` | idem |
+| `build_id` | `8GMNVZ0uiZHB0luZeTsDL` | `5cmuWvh7hVo1RDR5yBkbS` |
+| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e3` | `/Users/morris/Projects/sfia-wt-recette-aa609affb` |
+| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
+| Schéma | 036 | 036 |
+| Version package | `0.0.0-dev` | `0.0.0-dev` |
+
+Sauvegarde DEV : `/Users/morris/Projects/sfia-recette-backups/dev-pre-ml5-e3-r01-20261229T212423Z.dump`
+SHA-256 : `c18cd26be58fb2882ed4175be4a7d5b88435e1beee8bca60e859915901e84b93`
+
+Sauvegarde RECETTE : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e3-r01-20261229T212424Z.dump`
+SHA-256 : `4ce31c36352a9cad2f252d4351c7ebb139de667e4fa753ee8eed426618342539`
+Restore isolé : compteurs 39/211/10/1346, users 4 / logins persistés 0.
+
+Rollback runtime RECETTE : worktree `sfia-wt-recette-d487ec9c9`, build `g427jhaKpHRNyhEpkgxXz`.
+Rollback runtime DEV : build précédent `MslmmPxbX11uEXQPGHNNC`.
+
+Smoke DEV et RECETTE : `/login` 200. Compteurs RECETTE après cutover : 39/211/10/1346.
+Les logins RECETTE restent nuls jusqu'à la prochaine authentification GitHub Morris.
+Branche projet locale uniquement. Pas de push. Pas de PR. Pas de merge.
+E3-R01 CORRECTIVE CANDIDATE DELIVERED. E3 NOT ACCEPTED. NO RELEASE.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index c3cb0e62b..d44a99f7a 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Living Roadmap

-## Checkpoint courant sur branche candidate — 29/12/2026 — E3 identité GitHub livré DEV et RECETTE
+## Checkpoint courant sur branche candidate — 29/12/2026 — E3-R01 correctif identité GitHub livré
+
+**E3-R01 CORRECTIVE CANDIDATE DELIVERED. E3 MORRIS TARGETED REAL RECETTE PENDING. E3 NOT ACCEPTED. E3 NOT MERGED.** Première recette Morris KO : rail et bandeau `Compte GitHub` / `?` après réauthentification. Cause : Better Auth 1.7.16 ignore `githubLogin` marqué `input: false` lors du mapping OAuth. Correctif : capture attestée à la création de session. Candidat `aa609affbbec136d94abf130d4f4e9b784259483`, arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`, schéma 036. DEV build `8GMNVZ0uiZHB0luZeTsDL`. RECETTE build `5cmuWvh7hVo1RDR5yBkbS`, worktree `sfia-wt-recette-aa609affb`. REAL OAuth post-correctif pending. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. [As-built](../architecture-technique/e3-identite-github-as-built.md). **E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E4 NOT STARTED. E4-CONFIG NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO PR FOR E3. NO MERGE FOR E3. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.**
+
+## Checkpoint précédent sur branche candidate — 29/12/2026 — E3 identité GitHub livré DEV et RECETTE

 **E3 IMPLEMENTED. E3 MORRIS RECETTE PENDING. E3 NOT ACCEPTED. E3 NOT MERGED.** Candidat `d487ec9c920c498b6b2166173b8548a565ce0b3a`, arbre web `1880729eb598c7dae4752877329a3c12889cece7`, schéma 036. DEV build `MslmmPxbX11uEXQPGHNNC`. RECETTE build `g427jhaKpHRNyhEpkgxXz`, worktree `sfia-wt-recette-d487ec9c9`. Login GitHub attesté et avatar projetés dans le shell. PilotId et patrimoine conservés. REAL OAuth Morris pending. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. [As-built](../architecture-technique/e3-identite-github-as-built.md). **E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E4 NOT STARTED. E4-CONFIG NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO PR FOR E3. NO MERGE FOR E3. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.**

diff --git a/projects/sfia-studio-next/validation-qualite/recettes/recette-e3-r01-identite-20261229.md b/projects/sfia-studio-next/validation-qualite/recettes/recette-e3-r01-identite-20261229.md
new file mode 100644
index 000000000..db23c9180
--- /dev/null
+++ b/projects/sfia-studio-next/validation-qualite/recettes/recette-e3-r01-identite-20261229.md
@@ -0,0 +1,17 @@
+# Recette ciblée Morris — E3-R01
+
+Première recette E3 : KO. Candidat correctif livré DEV et RECETTE. E3 NOT ACCEPTED.
+
+## Contrôle REAL à exécuter
+
+1. Ouvrir RECETTE `http://127.0.0.1:3200`.
+2. Se réauthentifier avec GitHub. Une session déjà ouverte ne suffit pas : la capture a lieu à la création de session.
+3. Vérifier le login GitHub réel et l'avatar, ou l'initiale, dans le rail Portefeuille, le rail Projet et le bandeau.
+4. Vérifier que `Pilote` reste le rôle métier dans le fil et le Journal.
+5. Vérifier que Intégrations D9 reste distinct de l'identité Studio.
+
+Preuve non sensible après réauthentification : le rail ne doit plus afficher `Compte GitHub` / `?` si GitHub a fourni un login.
+
+## Second compte
+
+TWO-ACCOUNT REAL QUALIFICATION NOT RUN.
diff --git a/projects/sfia-studio-next/web/src/components/shell/AccountIdentity.tsx b/projects/sfia-studio-next/web/src/components/shell/AccountIdentity.tsx
index 1e4712854..3d9dc50b9 100644
--- a/projects/sfia-studio-next/web/src/components/shell/AccountIdentity.tsx
+++ b/projects/sfia-studio-next/web/src/components/shell/AccountIdentity.tsx
@@ -25,50 +25,66 @@ export function useAccountIdentity(refreshKey: string) {
   const generation = useRef(0);

   useEffect(() => {
-    const current = ++generation.current;
-    const controller = new AbortController();
-    setView(EMPTY_VIEW);
-    void (async () => {
-      try {
-        const response = await fetch("/api/session/profile", {
-          cache: "no-store",
-          credentials: "same-origin",
-          signal: controller.signal,
-        });
-        if (current !== generation.current) return;
-        if (!response.ok) {
+    const load = () => {
+      const current = ++generation.current;
+      const controller = new AbortController();
+      void (async () => {
+        try {
+          const response = await fetch("/api/session/profile", {
+            cache: "no-store",
+            credentials: "same-origin",
+            signal: controller.signal,
+          });
+          if (current !== generation.current) return;
+          if (!response.ok) {
+            setView(EMPTY_VIEW);
+            return;
+          }
+          const body = (await response.json()) as Partial<AccountIdentityView>;
+          if (current !== generation.current) return;
+          setView({
+            githubLogin: typeof body.githubLogin === "string" ? body.githubLogin : null,
+            avatarUrl: typeof body.avatarUrl === "string" ? body.avatarUrl : null,
+            authMode:
+              body.authMode === "dev-test-login" || body.authMode === "github-oauth"
+                ? body.authMode
+                : "unknown",
+            visualKind:
+              body.visualKind === "github-login" || body.visualKind === "dev-test"
+                ? body.visualKind
+                : "github-unknown",
+            primaryLabel:
+              typeof body.primaryLabel === "string" && body.primaryLabel.trim()
+                ? body.primaryLabel
+                : "Compte GitHub",
+            initial:
+              typeof body.initial === "string" && body.initial.trim()
+                ? body.initial.slice(0, 1)
+                : "?",
+          });
+        } catch {
+          if (current !== generation.current) return;
           setView(EMPTY_VIEW);
-          return;
         }
-        const body = (await response.json()) as Partial<AccountIdentityView>;
-        if (current !== generation.current) return;
-        setView({
-          githubLogin: typeof body.githubLogin === "string" ? body.githubLogin : null,
-          avatarUrl: typeof body.avatarUrl === "string" ? body.avatarUrl : null,
-          authMode:
-            body.authMode === "dev-test-login" || body.authMode === "github-oauth"
-              ? body.authMode
-              : "unknown",
-          visualKind:
-            body.visualKind === "github-login" || body.visualKind === "dev-test"
-              ? body.visualKind
-              : "github-unknown",
-          primaryLabel:
-            typeof body.primaryLabel === "string" && body.primaryLabel.trim()
-              ? body.primaryLabel
-              : "Compte GitHub",
-          initial:
-            typeof body.initial === "string" && body.initial.trim()
-              ? body.initial.slice(0, 1)
-              : "?",
-        });
-      } catch {
-        if (current !== generation.current) return;
-        setView(EMPTY_VIEW);
-      }
-    })();
+      })();
+      return controller;
+    };
+
+    setView(EMPTY_VIEW);
+    let controller = load();
+    const reload = () => {
+      controller.abort();
+      controller = load();
+    };
+    const onVisible = () => {
+      if (document.visibilityState === "visible") reload();
+    };
+    window.addEventListener("focus", reload);
+    document.addEventListener("visibilitychange", onVisible);
     return () => {
       controller.abort();
+      window.removeEventListener("focus", reload);
+      document.removeEventListener("visibilitychange", onVisible);
     };
   }, [refreshKey]);

@@ -86,7 +102,8 @@ export function AccountIdentityMark({
   useEffect(() => {
     setBroken(false);
   }, [view.avatarUrl]);
-  const showImage = Boolean(view.avatarUrl) && !broken && view.visualKind === "github-login";
+  const showImage =
+    Boolean(view.avatarUrl) && !broken && view.visualKind !== "dev-test";
   return (
     <span
       aria-hidden
diff --git a/projects/sfia-studio-next/web/src/domains/identity/github-profile.ts b/projects/sfia-studio-next/web/src/domains/identity/github-profile.ts
index 0a6c49af2..ff52fe53e 100644
--- a/projects/sfia-studio-next/web/src/domains/identity/github-profile.ts
+++ b/projects/sfia-studio-next/web/src/domains/identity/github-profile.ts
@@ -17,11 +17,56 @@ export type {
   AccountVisualProjection,
 } from "@/domains/identity/github-profile-visual";

+export type AttestedGithubProfile = {
+  id: string;
+  login: string;
+  avatarUrl: string | null;
+};
+
+export type GithubProfileFetcher = (
+  accessToken: string,
+) => Promise<AttestedGithubProfile | null>;
+
+/**
+ * Better Auth 1.7.16 drops additionalFields marked input:false from the OAuth
+ * provider profile parser. Capture therefore reads the attested GitHub user
+ * with the server-side OAuth token at session creation only.
+ */
+export async function fetchAttestedGithubProfile(
+  accessToken: string,
+): Promise<AttestedGithubProfile | null> {
+  const response = await fetch("https://api.github.com/user", {
+    headers: {
+      Accept: "application/vnd.github+json",
+      Authorization: `Bearer ${accessToken}`,
+      "User-Agent": "sfia-studio-next",
+    },
+    cache: "no-store",
+  });
+  if (!response.ok) return null;
+  const body = (await response.json()) as {
+    id?: unknown;
+    login?: unknown;
+    avatar_url?: unknown;
+  };
+  const id = body.id == null ? "" : String(body.id);
+  const login = sanitizeGithubLogin(body.login);
+  if (!id || !login) return null;
+  return {
+    id,
+    login,
+    avatarUrl: sanitizeAvatarUrl(body.avatar_url),
+  };
+}
+
 /**
- * After a successful GitHub authentication, keep the attested login/avatar
+ * After a successful GitHub authentication, persist the attested login/avatar
  * on the same numeric GitHub identity. Never recreate the Pilot or rewrite displayName.
  */
-export async function refreshGithubProfileFromAttestedAuth(userId: string): Promise<void> {
+export async function refreshGithubProfileFromAttestedAuth(
+  userId: string,
+  fetchProfile: GithubProfileFetcher = fetchAttestedGithubProfile,
+): Promise<void> {
   const user = (await db.select().from(users).where(eq(users.id, userId)).limit(1))[0];
   if (!user) {
     throw new Error("AUTH_USER_MISSING");
@@ -47,9 +92,20 @@ export async function refreshGithubProfileFromAttestedAuth(userId: string): Prom
     });
   }

-  const githubLogin = sanitizeGithubLogin(user.githubLogin);
-  const avatarUrl = sanitizeAvatarUrl(user.image);
-  if (githubLogin === user.githubLogin && avatarUrl === user.image) return;
+  const accessToken = githubAccount.accessToken?.trim() ?? "";
+  if (!accessToken) return;
+
+  const attested = await fetchProfile(accessToken);
+  if (!attested) return;
+  if (attested.id !== githubAccount.accountId) {
+    throw Object.assign(new Error("PILOT_GITHUB_LINK_CONFLICT"), {
+      code: "PILOT_GITHUB_LINK_CONFLICT",
+    });
+  }
+
+  const githubLogin = sanitizeGithubLogin(attested.login);
+  const avatarUrl = sanitizeAvatarUrl(attested.avatarUrl);
+  if (!githubLogin) return;

   await db
     .update(users)
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/e3-identity.browser.ts b/projects/sfia-studio-next/web/tests/continuous-integration/e3-identity.browser.ts
index ef9944388..4682da45c 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/e3-identity.browser.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/e3-identity.browser.ts
@@ -1,4 +1,8 @@
 import { expect, test } from "@playwright/test";
+import { eq } from "drizzle-orm";
+import { db } from "../../src/db/client";
+import { users } from "../../src/db/schema";
+import { auth } from "../../src/lib/auth";
 import { createSyntheticCiSession } from "./synthetic-session";

 test("shows a neutral GitHub account on the shell without inventing a login", async ({ page }) => {
@@ -26,3 +30,40 @@ test("shows a neutral GitHub account on the shell without inventing a login", as
   const refused = await page.request.get("/api/session/profile");
   expect(refused.status()).toBe(401);
 });
+
+test("projects a server-attested login and avatar, then clears them after session loss", async ({ page }) => {
+  const session = await createSyntheticCiSession();
+  const resolved = await auth.api.getSession({
+    headers: new Headers({ cookie: `${session.cookieName}=${session.cookieValue}` }),
+  });
+  expect(resolved?.user?.id).toBeTruthy();
+  await db
+    .update(users)
+    .set({
+      githubLogin: "login-ci-e3",
+      image: "https://avatars.githubusercontent.com/u/99?v=4",
+    })
+    .where(eq(users.id, resolved!.user.id));
+  await page.context().addCookies([{
+    name: session.cookieName,
+    value: session.cookieValue,
+    url: "http://127.0.0.1:3310",
+    httpOnly: true,
+    sameSite: "Lax",
+  }]);
+  await page.goto("/portfolio");
+  await expect(page.getByTestId("studio-rail-account-login")).toHaveText("login-ci-e3");
+  await expect(page.getByTestId("studio-topbar-account-login")).toHaveText("login-ci-e3");
+  await expect(page.getByTestId("studio-account-mark").first()).toHaveAttribute(
+    "data-visual-kind",
+    "github-login",
+  );
+  const profile = await page.request.get("/api/session/profile");
+  const body = await profile.json() as { githubLogin: string | null; avatarUrl: string | null };
+  expect(body.githubLogin).toBe("login-ci-e3");
+  expect(body.avatarUrl).toContain("avatars.githubusercontent.com");
+  await page.context().clearCookies();
+  await page.goto("/portfolio");
+  const refused = await page.request.get("/api/session/profile");
+  expect(refused.status()).toBe(401);
+});
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/e3-identity.test.ts b/projects/sfia-studio-next/web/tests/continuous-integration/e3-identity.test.ts
index 59bec1ed4..9710f802c 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/e3-identity.test.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/e3-identity.test.ts
@@ -8,11 +8,23 @@ import { refreshGithubProfileFromAttestedAuth } from "@/domains/identity/github-
 import { projectAccountVisual } from "@/domains/identity/github-profile-visual";
 import { readFileSync } from "node:fs";
 import { resolve } from "node:path";
+import { pathToFileURL } from "node:url";
+
+const { parseAdditionalUserInputFromProviderProfile } = (await import(
+  pathToFileURL(resolve(process.cwd(), "node_modules/better-auth/dist/db/schema.mjs")).href
+)) as {
+  parseAdditionalUserInputFromProviderProfile: (
+    options: unknown,
+    profile: Record<string, unknown>,
+    action: "create" | "update",
+  ) => Record<string, unknown>;
+};

 async function insertGithubUser(input: {
   login: string | null;
   image: string | null;
   githubUserId: string;
+  token?: string | null;
 }) {
   const userId = newId("user");
   await db.insert(users).values({
@@ -28,79 +40,106 @@ async function insertGithubUser(input: {
     accountId: input.githubUserId,
     providerId: "github",
     userId,
+    accessToken: input.token === undefined ? "synthetic-oauth-token" : input.token,
   });
   return userId;
 }

+function attested(id: string, login: string, avatarUrl: string | null) {
+  return async () => ({ id, login, avatarUrl });
+}
+
 describe("E3 attested GitHub identity", () => {
-  it("creates one Pilot from the numeric GitHub id and keeps it after a login change", async () => {
+  it("proves Better Auth 1.7.16 drops input:false fields from the OAuth profile parser", () => {
+    const dropped = parseAdditionalUserInputFromProviderProfile(
+      { user: { additionalFields: { githubLogin: { type: "string", required: false, input: false } } } },
+      { githubLogin: "octocat" },
+      "update",
+    );
+    expect(dropped).toEqual({});
+  });
+
+  it("captures a complete attested profile on first authentication and keeps the PilotId", async () => {
     const githubUserId = `gh-e3-${newId("acct")}`;
     const userId = await insertGithubUser({
-      login: "first-login",
-      image: "https://avatars.githubusercontent.com/u/11?v=4",
+      login: null,
+      image: null,
+      githubUserId,
+    });
+    const first = await ensurePilotForAuthUser(userId);
+    await refreshGithubProfileFromAttestedAuth(
+      userId,
+      attested(githubUserId, "first-login", "https://avatars.githubusercontent.com/u/11?v=4"),
+    );
+    const user = (await db.select().from(users).where(eq(users.id, userId)))[0];
+    expect(user.githubLogin).toBe("first-login");
+    expect(user.image).toBe("https://avatars.githubusercontent.com/u/11?v=4");
+    expect(user.pilotId).toBe(first.pilotId);
+  });
+
+  it("completes a historical account and updates login/avatar on the same Pilot", async () => {
+    const githubUserId = `gh-hist-${newId("acct")}`;
+    const userId = await insertGithubUser({
+      login: null,
+      image: null,
       githubUserId,
     });
     const first = await ensurePilotForAuthUser(userId);
-    await refreshGithubProfileFromAttestedAuth(userId);
-    await db
-      .update(users)
-      .set({ githubLogin: "second-login", image: "https://avatars.githubusercontent.com/u/11?v=5" })
-      .where(eq(users.id, userId));
-    await refreshGithubProfileFromAttestedAuth(userId);
+    await refreshGithubProfileFromAttestedAuth(
+      userId,
+      attested(githubUserId, "apres-login", "https://avatars.githubusercontent.com/u/12?v=5"),
+    );
     const again = await ensurePilotForAuthUser(userId);
     expect(again.pilotId).toBe(first.pilotId);
     const user = (await db.select().from(users).where(eq(users.id, userId)))[0];
-    expect(user.githubLogin).toBe("second-login");
-    expect(user.pilotId).toBe(first.pilotId);
+    expect(user.githubLogin).toBe("apres-login");
     const found = await db.select().from(pilots).where(eq(pilots.githubUserId, githubUserId));
     expect(found).toHaveLength(1);
   });

-  it("leaves a historical account without login until the next attested authentication", async () => {
+  it("leaves a historical account without login when no attested token is available", async () => {
     const userId = await insertGithubUser({
       login: null,
       image: null,
-      githubUserId: `gh-hist-${newId("acct")}`,
+      githubUserId: `gh-notoken-${newId("acct")}`,
+      token: null,
     });
     await ensurePilotForAuthUser(userId);
+    await refreshGithubProfileFromAttestedAuth(userId, async () => {
+      throw new Error("provider must not be called without a token");
+    });
     const user = (await db.select().from(users).where(eq(users.id, userId)))[0];
     expect(user.githubLogin).toBeNull();
-    const visual = projectAccountVisual({
-      githubLogin: user.githubLogin,
-      avatarUrl: user.image,
-      authMode: "github-oauth",
-    });
-    expect(visual.primaryLabel).toBe("Compte GitHub");
+    expect(
+      projectAccountVisual({
+        githubLogin: user.githubLogin,
+        avatarUrl: user.image,
+        authMode: "github-oauth",
+      }).primaryLabel,
+    ).toBe("Compte GitHub");
   });

   it("isolates two GitHub accounts and refuses a conflicting numeric association", async () => {
-    const a = await insertGithubUser({
-      login: "compte-a",
-      image: null,
-      githubUserId: `gh-a-${newId("acct")}`,
-    });
-    const b = await insertGithubUser({
-      login: "compte-b",
-      image: null,
-      githubUserId: `gh-b-${newId("acct")}`,
-    });
+    const idA = `gh-a-${newId("acct")}`;
+    const idB = `gh-b-${newId("acct")}`;
+    const a = await insertGithubUser({ login: null, image: null, githubUserId: idA });
+    const b = await insertGithubUser({ login: null, image: null, githubUserId: idB });
     const pilotA = await ensurePilotForAuthUser(a);
     const pilotB = await ensurePilotForAuthUser(b);
+    await refreshGithubProfileFromAttestedAuth(a, attested(idA, "compte-a", null));
+    await refreshGithubProfileFromAttestedAuth(b, attested(idB, "compte-b", null));
     expect(pilotA.pilotId).not.toBe(pilotB.pilotId);
     const userA = (await db.select().from(users).where(eq(users.id, a)))[0];
     const userB = (await db.select().from(users).where(eq(users.id, b)))[0];
     expect(userA.githubLogin).toBe("compte-a");
     expect(userB.githubLogin).toBe("compte-b");

-    await db
-      .update(accounts)
-      .set({ accountId: `gh-conflict-${newId("acct")}` })
-      .where(eq(accounts.userId, a));
-    await expect(refreshGithubProfileFromAttestedAuth(a)).rejects.toMatchObject({
-      code: "PILOT_GITHUB_LINK_CONFLICT",
-    });
+    await expect(
+      refreshGithubProfileFromAttestedAuth(a, attested(idB, "compte-b", null)),
+    ).rejects.toMatchObject({ code: "PILOT_GITHUB_LINK_CONFLICT" });
     const stillA = (await db.select().from(users).where(eq(users.id, a)))[0];
     expect(stillA.pilotId).toBe(pilotA.pilotId);
+    expect(stillA.githubLogin).toBe("compte-a");
   });

   it("migration 036 is additive and reapplicable", () => {
diff --git a/projects/sfia-studio-next/web/tests/integration/e3-github-profile.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/e3-github-profile.pg.test.ts
index 431887a1d..27114238e 100644
--- a/projects/sfia-studio-next/web/tests/integration/e3-github-profile.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/e3-github-profile.pg.test.ts
@@ -17,7 +17,7 @@ describe("E3 GitHub profile persistence", () => {
     process.env.STUDIO_LANE = "DEV";
   });

-  it("updates login and avatar on the same Pilot after reauthentication shape", async () => {
+  it("captures the attested login and avatar on the same Pilot", async () => {
     const githubUserId = `gh-e3-pg-${newId("acct")}`;
     const userId = newId("user");
     await db.insert(users).values({
@@ -25,29 +25,26 @@ describe("E3 GitHub profile persistence", () => {
       name: "Display Conservé",
       email: `${userId}@e3.local`,
       emailVerified: true,
-      githubLogin: "avant-login",
-      image: "https://avatars.githubusercontent.com/u/21?v=4",
     });
     await db.insert(accounts).values({
       id: newId("acct"),
       accountId: githubUserId,
       providerId: "github",
       userId,
+      accessToken: "synthetic-oauth-token",
     });
     const first = await ensurePilotForAuthUser(userId);
-    await db
-      .update(users)
-      .set({
-        githubLogin: "apres-login",
-        image: "https://avatars.githubusercontent.com/u/21?v=5",
-      })
-      .where(eq(users.id, userId));
-    await refreshGithubProfileFromAttestedAuth(userId);
+    await refreshGithubProfileFromAttestedAuth(userId, async () => ({
+      id: githubUserId,
+      login: "apres-login",
+      avatarUrl: "https://avatars.githubusercontent.com/u/21?v=5",
+    }));
     const again = await ensurePilotForAuthUser(userId);
     expect(again.pilotId).toBe(first.pilotId);
     const user = (await db.select().from(users).where(eq(users.id, userId)))[0];
     const pilot = (await db.select().from(pilots).where(eq(pilots.id, first.pilotId)))[0];
     expect(user.githubLogin).toBe("apres-login");
+    expect(user.image).toBe("https://avatars.githubusercontent.com/u/21?v=5");
     expect(user.name).toBe("Display Conservé");
     expect(pilot.displayName).toBe("Display Conservé");
     expect(pilot.githubUserId).toBe(githubUserId);
diff --git a/projects/sfia-studio-next/web/tests/unit/e3-github-profile.test.ts b/projects/sfia-studio-next/web/tests/unit/e3-github-profile.test.ts
index 0294de933..79742ed1b 100644
--- a/projects/sfia-studio-next/web/tests/unit/e3-github-profile.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/e3-github-profile.test.ts
@@ -56,8 +56,25 @@ describe("E3 GitHub profile projection", () => {
     expect(auth).toContain("overrideUserInfoOnSignIn: true");
     expect(auth).toContain("githubLogin");
     expect(auth).toContain("input: false");
+    expect(auth).toContain("refreshGithubProfileFromAttestedAuth");
     expect(auth).not.toMatch(/scope:\s*\[/);
     const migrate = readFileSync(resolve(process.cwd(), "scripts/db-migrate.sh"), "utf8");
     expect(migrate).toContain("036_github_login_profile.sql");
+    const capture = readFileSync(
+      resolve(process.cwd(), "src/domains/identity/github-profile.ts"),
+      "utf8",
+    );
+    expect(capture).toContain("https://api.github.com/user");
+    expect(capture).toContain("session creation only");
+  });
+
+  it("shows a valid avatar even when the historical login is still incomplete", () => {
+    const visual = projectAccountVisual({
+      githubLogin: null,
+      avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
+      authMode: "github-oauth",
+    });
+    expect(visual.primaryLabel).toBe("Compte GitHub");
+    expect(visual.avatarUrl).toBe("https://avatars.githubusercontent.com/u/1?v=4");
   });
 });
```

## Validations

- TypeScript PASS
- Unitaires E3 6/6
- PG E3 2/2
- PG identité 6/6
- CI 72/72
- Navigateur CI 15/15
- Preuve parseur Better Auth exécutée

T01-T14 : capture mockée, première auth, compte historique, actualisation, PilotId, conflit, profil API, navigateur login/avatar, fallback, session perdue, isolation, mode test, non-régression CI. REAL post-correctif pending.

## Runtime

- DEV `:3100` build `8GMNVZ0uiZHB0luZeTsDL`
- RECETTE `:3200` build `5cmuWvh7hVo1RDR5yBkbS`, worktree `sfia-wt-recette-aa609affb`
- Schéma 036
- Compteurs RECETTE 39/211/10/1346
- Logins RECETTE encore 0 jusqu'à réauthentification Morris

## Captures

- `.tmp-sfia-review/e3-r01-captures/e3-r01-dev-test-mode.png` — mode test DEV
- `.tmp-sfia-review/e3-r01-captures/e3-r01-recette-login.png` — entrée RECETTE
- Aucune capture REAL post-correctif

## Sauvegarde et rollback

DEV `dev-pre-ml5-e3-r01-20261229T212423Z.dump` SHA-256 `c18cd26be58fb2882ed4175be4a7d5b88435e1beee8bca60e859915901e84b93`
RECETTE `recette-pre-ml5-e3-r01-20261229T212424Z.dump` SHA-256 `4ce31c36352a9cad2f252d4351c7ebb139de667e4fa753ee8eed426618342539`
Rollback RECETTE : `sfia-wt-recette-d487ec9c9` / `g427jhaKpHRNyhEpkgxXz`

## Réserves

Cookies same-host. REAL Morris pending. Deux comptes NOT RUN. Session RECETTE déjà ouverte : réauthentification requise.

## Décision Morris attendue

Réauthentification GitHub sur RECETTE et contrôle du login/avatar réels.

## États

E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 NOT ACCEPTED. E3 NOT MERGED. E4 NOT STARTED. E4-CONFIG NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
