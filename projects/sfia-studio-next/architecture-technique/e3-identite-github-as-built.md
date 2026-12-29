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
