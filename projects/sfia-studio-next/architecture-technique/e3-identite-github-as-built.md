# E3 — Identité utilisateur GitHub as-built

Date : 29/12/2026. Statut : IMPLEMENTED — MORRIS RECETTE PENDING — NOT ACCEPTED — NOT MERGED.
Candidat de construction `d487ec9c920c498b6b2166173b8548a565ce0b3a`, arbre web `1880729eb598c7dae4752877329a3c12889cece7`.
Schéma 036. NO RELEASE.

## Capture OAuth

Better Auth 1.7.16 reste l'autorité de session. Le fournisseur GitHub conserve les scopes par défaut `read:user` et `user:email`. Aucun scope dépôt n'est demandé.

À chaque authentification GitHub :

1. `mapProfileToUser` lit `profile.login` attesté par GitHub et le sanitise.
2. `users.image` continue de recevoir `avatar_url`.
3. `user.additionalFields.githubLogin` persiste le login, avec `input: false` pour interdire une écriture client.
4. `overrideUserInfoOnSignIn: true` actualise login et avatar à la réauthentification.
5. `user.create.after` provisionne le Pilote. L'ordre historique peut précéder la ligne `accounts`.
6. `session.create.after` rappelle `ensurePilotForAuthUser`, puis `refreshGithubProfileFromAttestedAuth`.

L'identité numérique `accounts.account_id` / `pilots.github_user_id` reste la clé d'association. Un changement de login ou d'avatar ne recrée pas le Pilote et ne réécrit pas `displayName`. Un conflit d'association échoue sans reliaison.

Aucun backfill par e-mail, nom complet, propriétaire de dépôt ou identité D9.

## Persistance

Migration additive `036_github_login_profile.sql` : `users.github_login text` nullable. Les comptes historiques restent sans login jusqu'à la prochaine authentification GitHub.

## Projection

`GET /api/session/profile` réutilise `requireStudioSession`. Réponse privée `cache-control: private, no-store` :

- `githubLogin`
- `avatarUrl`
- `authMode`
- `visualKind`
- `primaryLabel`
- `initial`

Aucun token, e-mail, identifiant GitHub numérique ou profil tiers.

Le shell charge cette projection seule. Il ne charge pas le portefeuille pour afficher le compte. Une génération de requête ignore une réponse tardive après changement de surface ou de session.

## Affichage

- Login attesté, sinon `Compte GitHub`.
- Avatar https, sinon initiale du login, sinon `?`.
- Mode `dev-test-login` : `Accès de test` et `Mode test — non OAuth`.
- `Pilote` reste le rôle métier dans le fil, le Journal et les décisions.

## Preuves de ce cycle

DETERMINISTIC PROVEN : sanitisation, fallback, mode test, mapping Better Auth.
POSTGRESQL PROVEN : même PilotId après changement de login, isolation de deux comptes, conflit d'association, migration 036.
BROWSER PROVEN : CI shell `Compte GitHub` sans login inventé ; DEV rail, bandeau et paramètres en mode test distinct.
REAL BOUNDARY PROVEN : non exécuté. Réservé à Morris.
TWO-ACCOUNT REAL QUALIFICATION NOT RUN.

## Réserves

Cookies same-host. REAL OAuth Morris pending. Second compte REAL indisponible. Comptes RECETTE encore sans login persisté jusqu'à réauthentification.
