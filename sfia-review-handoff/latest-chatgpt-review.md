# Review Pack LIGHT — E4 DEV real authentication enablement

Date : 2026-12-30 07:20 CET
Cycle : 08 Delivery / implémentation — continuation E4
Profil : Critical
Typologie : INC
Mandat : D3
Review Pack : LIGHT
Review Handoff : REQUIRED / PUBLISH-IN-CYCLE
Product versioning : NO RELEASE

## Verdict

DEV REAL AUTHENTICATION ENABLED — TEST ACCESS DISABLED — READY FOR MORRIS CONTROLLED E4 REAL QUALIFICATION.

E1 ACCEPTED AND INTEGRATED.
E2 ACCEPTED AND INTEGRATED.
E3 ACCEPTED AND INTEGRATED.
E4 REAL QUALIFICATION PENDING.
E4 MORRIS ACCEPTANCE PENDING.
E4 RECETTE TRANSITION NOT AUTHORIZED.
E4 NOT ACCEPTED.
E4 NOT INTEGRATED.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.

REAL BOUNDARY PROVEN : non.
END-TO-END REAL PROVEN : non.

## 1. Git Truth

- Worktree `/Users/morris/Projects/sfia-wt-next-ml5-e4`
- Branche `fix/next-ml5-consolidation-e4`
- HEAD `bdd1fede228103b3a105509a6a8d3db7001bfc04`
- Base `origin/main@88989a8570a6aa8ad09ce8395a64b1e45645be26`
- Arbre web commité `f9a203cd075c2af562db391ef98b01a0da58e091`
- Handoff d'entrée `db8067737efdc3ab009480151bf34473aca8eac6` blob `e194f607d9b8f8ab8b67db42ffa2cba817b44521`
- Candidat E4 conservé. Aucun commit projet, aucun push projet.
- Modifications locales E4 précédentes préservées : Setup URL, tests, docs.
- `.env.local` et `.sfia-evidence/` hors Git.

## 2. Sources consultées

Routing et template SFIA v2.6, SEF, Roadmap, ENV-01 blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`, versioning blob `8bc93e0fafac0f981c446e978a37f5f93d183875`, as-built E4, manifeste E4-CONFIG, handoff précédent, `scripts/qualify-dev.sh`, `src/lib/auth.ts`, `src/domains/identity/session.ts`, page `/login`.

## 3. Bascule runtime DEV

Objectif : authentification D1 GitHub OAuth réelle, accès de test désactivé.

Mécanisme, sans modification de code ni de script versionné :
- `scripts/qualify-dev.sh` exporte toujours `STUDIO_DEV_TEST_LOGIN=1` après `.env.local`.
- Surcharge locale `.sfia-evidence/qualify-session.env` chargée ensuite :
  - `STUDIO_DEV_TEST_LOGIN=0`
  - `STUDIO_DEV_AUTO_SESSION=0`
- `.env.local` aligné sur les mêmes deux drapeaux à `0`.
- Simulation `load_env` : lane DEV, test login `0`, auto-session `0`.

D1 et D9 restent distincts :
- D1 présent, préfixe client `Ov23`, distinct du client D9.
- D9 App ID `6460584`, client `Iv23liXYkvr68U7B2mo9`, secret présent, PEM présent mode `0600`.
- Provider GitHub `real`, user OAuth `real`.
- Variables historiques `GITHUB_APP_INSTALLATION_ID`, `GITHUB_APP_EXPECTED_OWNER`, `GITHUB_APP_ALLOWED_REPO` toujours absentes.

Aucun secret n'est reproduit ici.

## 4. Runtime avant / après

Avant :
- DEV listen pid `47430`, `/login` 200, build `WUbqcK3m3HSi3zj6w5nXp`
- `/api/auth/status` : `testLoginAvailable=true`, `autoSessionAvailable=true`
- RECETTE pid `34287`, build `5cmuWvh7hVo1RDR5yBkbS`, HEAD `aa609affbbec136d94abf130d4f4e9b784259483`, `/login` 200

Après redémarrage `qualify:stop` puis `qualify:start` :
- DEV qualify pid `56633`, listen pid `56672`, bind `127.0.0.1:3100`
- Build réutilisé `WUbqcK3m3HSi3zj6w5nXp`
- Log `github=REAL lane=DEV`
- `/login` 200
- `/api/auth/status` : `configured=true`, `testLoginAvailable=false`, `autoSessionAvailable=false`, `listenBind=127.0.0.1`
- RECETTE pid `34287` inchangé, build et HEAD inchangés, `/login` 200

Schéma DEV : colonne `integration_authorizations.app_id` présente, révision code `037_github_open_integration`.
Patrimoine inchangé : 3 users, 620 sessions, 1 account, 268 projets, 327 préparations, 20 pilotes, 4 autorisations d'intégration.
Aucune suppression de données.

## 5. Vérifications d'authentification

Page `/login` navigateur :
- reste sur `/login`, pas de session automatique
- bouton `Continuer avec GitHub` visible
- `data-test-login=hidden`
- accès Pilote A/B absent

Clic `Continuer avec GitHub` :
- redirection `https://github.com/login`
- `client_id` D1 préfixe `Ov23`
- callback `http://127.0.0.1:3100/api/auth/callback/github`
- PKCE `S256`, state présent, scopes `read:user user:email`
- authentification GitHub non terminée

Contre-preuves d'accès de test :
- `POST /api/dev/login` → 403 `DEV_TEST_LOGIN_DISABLED`
- `POST` et `GET /api/dev/auto-session` → 403 `DEV_AUTO_SESSION_UNAVAILABLE`
- `/api/session/profile` sans session valide → 401 `SESSION_INVALID`
- cookie adaptateur DEV non consommable tant que `STUDIO_DEV_TEST_LOGIN!=1`
- `/portfolio` non authentifié revient à `/login`

D9 conservé, non exécuté à la place de Morris :
- JWT `/app` HTTP 200 : id `6460584`, slug `sfia-studio-dev`, owner `Sfia-Studio`
- Setup URL sans session → redirection `/login`
- `POST /api/integrations/github/authorize` et `GET /api/integrations/status` sans session → 401
- aucune installation GitHub App, aucun OAuth D9 terminé

## 6. Procédure inverse — ne pas exécuter avant GO Morris

État initial à restaurer :
- `.env.local` : `STUDIO_DEV_TEST_LOGIN=1`, `STUDIO_DEV_AUTO_SESSION=1`
- `qualify-session.env` absent
- `qualify-dev.sh` inchangé, donc `STUDIO_DEV_TEST_LOGIN=1` redevient l'export nominal

Commande locale préparée, hors Git :
`projects/sfia-studio-next/web/.sfia-evidence/e4-restore-dev-test-mode.sh`

Équivalent manuel, depuis `projects/sfia-studio-next/web` :
1. Remettre dans `.env.local` `STUDIO_DEV_TEST_LOGIN=1` et `STUDIO_DEV_AUTO_SESSION=1`
2. Supprimer `.sfia-evidence/qualify-session.env`
3. `npm run qualify:stop && npm run qualify:start`
4. Vérifier `/api/auth/status` : `testLoginAvailable=true` et `autoSessionAvailable=true`

Cette restauration n'a pas été exécutée.

## 7. Fichiers créés

Aucun fichier versionné.
Fichiers locaux hors Git uniquement :
- `.sfia-evidence/qualify-session.env`
- `.sfia-evidence/e4-restore-dev-test-mode.sh`
- drapeaux `.env.local` `STUDIO_DEV_TEST_LOGIN` / `STUDIO_DEV_AUTO_SESSION`

## 8. Réserves

- Qualification REAL Morris non exécutée
- Callback OAuth D1 non observé
- Installation / autorisation App `sfia-studio-dev` non exécutée
- Deux comptes REAL non exécutés
- `/settings/integrations` peut afficher le shell sans session ; les API D9 restent 401
- Session smoke précédente = adaptateur DEV, désormais refusée à la consommation
- Modifications locales E4 antérieures toujours non commitées
- CI complète à rejouer sur l'arbre final avant intégration

## 9. Instruction ChatGPT

Consulter `sfia/review-handoff` et `sfia-review-handoff/latest-chatgpt-review.md` avant toute réponse à Morris.
