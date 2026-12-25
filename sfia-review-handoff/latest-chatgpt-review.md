# Review Pack Light — installation manuelle SFIA Studio Next sur second Mac

Date : 2026-12-25 19:57 Europe/Paris
Mandat : installation locale complète DEV + RECETTE, bases vierges, sans industrialisation
Methode : SFIA v2.6
Cycle : C07 Integration / DevOps
Profil : Standard
Typologie : RUN
CKC : carte synthetique candidate, fallback C07, sans contrat detaille
ENV-01 : REQUIRED — blob `5d5fa3e50b10060bf9161bac5d22e6650819c477` (`projects/sfia-studio-next/governance/environnements-recette-et-promotions.md`)
Product Versioning : REQUIRED — blob `8bc93e0fafac0f981c446e978a37f5f93d183875` (`projects/sfia-studio-next/governance/product-versioning.md`)
Classe : NO RELEASE — installation d'un candidat existant
STABLE NOT AVAILABLE. NOT ADOPTED.
Aucune reception ML5, aucune release, aucune promotion.

Le pack d'inventaire source (`026a34deac8ef6c8c367c28222d5eefc87fe2a71`, commit handoff `3b774fa19edb656965940dcb47e910fdea1b3b5c`) n'etait plus un cycle actif. ML5 C reste OPEN / NOT ACCEPTED. Aucun impact sur le candidat ML5 en cours.

## Git Review Index

- base branch : `main` @ `9d714b9728afd8a0b5097a42622f162cb8a2211f`
- HEAD avant : N/A — clone neuf ; depot local preexistant `/Users/l/Projects/sfia-workspace` laisse intact sur `project/sfia-task-manager-cycle-4-ux-ui` @ `139f45fd`
- HEAD apres : DEV `fix/next-ml5-consolidation-c` @ `00dd986abfae6e0fbe13d387f51c8de5f63ebcd8` ; RECETTE detache @ `00dd986abfae6e0fbe13d387f51c8de5f63ebcd8`
- arbre web : `8cf86373f2770eb1dc706c7cb78ae206f3ffee4a` (identique a la construction RECETTE source `52dd866d74f8982f45c0f4330799c7eb8994e9c8`)
- commit local non publie `a7f1c3a3b` : absent de ce Mac, non installe
- fichiers modifies suivis par Git : aucun
- fichiers crees hors Git : clones, worktrees, `.env.local` locaux, volumes Docker, builds `.next`
- commits projet crees : aucun
- tests / validations : precheck, `npm ci`, migrations 001→033, builds, `/login` 200, lanes, auth DEV, isolation
- diff stat : vide
- diff name-status : vide
- decisions Morris requises : saisie locale des secrets externes ; verification callbacks OAuth/App ; tests manuels Nora/Git/Cursor LIVE
- review pack : light
- Fake/Real applicable : oui
- niveau de preuve declare : DETERMINISTIC PROVEN pour smoke local ; REAL BOUNDARY NOT PROVEN
- realism gaps : OAuth GitHub, Nora LIVE, Git REAL, Cursor LIVE non exerces faute de secrets / credentials
- reserves : voir section Reserves

## Sources consultees

- Review Handoff inventaire source : `sfia/review-handoff` @ `3b774fa19`, blob `026a34de`
- `projects/sfia-studio-next/governance/SEF.md`
- `projects/sfia-studio-next/governance/roadmap.md` (checkpoint 24/12 ML5 C)
- ENV-01 blob `5d5fa3e5`
- Product Versioning blob `8bc93e0f`
- Decision 06/12 `2026-12-06-recette-usage-reel-et-frontiere-autorite.md`
- Decision 16/12 `2026-12-16-git-natif-permissions-github.md`
- `web/README.md`, `package.json`, `package-lock.json`
- `scripts/db-migrate.sh`, `scripts/qualify-dev.sh`, `scripts/ci/qualify-local.sh`, `scripts/ci/postgres-resource.sh`
- manifeste `exploitation/manifestes/ml5-c-final-recette-manifest-20261224.md`
- routing guide v1.4, template execution v2.6, CKC map + matrice C07
- code candidat : `src/lib/auth.ts`, `src/lib/token-crypto.ts`, `src/domains/integrations/github-app-config.ts`, `src/domains/execution/cursor-sdk-adapter.ts`, `src/domains/conversation/cognitive-policy.ts`, `src/domains/conversation/cognitive-resources/provisional-cognitive-policy.ts`, `src/domains/conversation/public-web-search-frontier.ts`, `src/domains/identity/session.ts`

## 1. Precheck machine

- macOS 26.5.2 (25F84), Darwin 25.5.0, arm64
- Git 2.50.1 (Apple Git-155)
- Node.js v24.22.3 (>= 20 ; source v24.16.0 non presente localement, 24.x retenu)
- npm 11.19.1
- Docker 29.10.2, operationnel, aucun conteneur ni volume SFIA preexistant
- Cursor / Grok Build 3.36.4 en cours d'execution, session IDE presente
- ChatGPT.app present
- GitHub : compte `Ludo243`, acces pull/push au depot `mcleland147/sfia-workspace`
- Ports 3100, 3200, 5433, 5434, 5436 libres avant installation
- Aucune ressource existante supprimee
- Depot preexistant `/Users/l/Projects/sfia-workspace` non modifie

## 2. Git et espaces de travail

- DEV : `/Users/l/Projects/sfia-next-dev` — branche `fix/next-ml5-consolidation-c` @ `00dd986abfae6e0fbe13d387f51c8de5f63ebcd8`
- RECETTE : `/Users/l/Projects/sfia-next-recette` — worktree detache sur le meme SHA
- Handoff : `/Users/l/Projects/sfia-next-handoff` — `sfia/review-handoff`
- `npm ci` execute dans chaque `projects/sfia-studio-next/web`
- Next.js 15.5.29
- Working trees suivis : propres apres install/build

## 3. Bases vierges

| Lane | Conteneur | Image | Ecoute | Base | Role | Volume | Schema |
| --- | --- | --- | --- | --- | --- | --- | --- |
| DEV | `sfia-next-dev-pg` | `postgres:16-alpine` (16.16) | `127.0.0.1:5433` | `sfia_next_dev` | `sfia_next_dev` | `sfia-next-dev-pg-data` | 033 |
| RECETTE | `sfia-next-recette-pg` | `postgres:16-alpine` (16.16) | `127.0.0.1:5434` | `sfia_next_recette_ml4` | `sfia_next_recette_ml4` | `sfia-next-recette-pg-data` | 033 |
| CI | non cree | — | `5436` reserve libre | — | — | — | — |

- Mots de passe PostgreSQL distincts generes localement, hors logs
- Cible DEV verifiee avant `npm run db:migrate`
- Cible RECETTE verifiee avant `SFIA_PG_CONTAINER` / `SFIA_PG_USER` / `SFIA_PG_DATABASE` puis `npm run db:migrate`
- Marqueur 033 : colonnes `accounting_scope_id`, `accounting_role`, `observed_at`, `observation_context` presentes
- `projects` = 0 et `preparations` = 0 sur les deux bases
- Aucun dump, aucune restauration, aucun acces au premier Mac

## 4. Configuration locale (sans secrets)

Fichiers, permissions 0600 :
- DEV : `/Users/l/Projects/sfia-next-dev/projects/sfia-studio-next/web/.env.local`
- RECETTE : `/Users/l/.config/sfia-studio-next/recette/.env.local` (symlink depuis le worktree RECETTE)

Racines vides :
- DEV Cursor : `/Users/l/.config/sfia-studio-next/dev/workspaces/cursor`
- RECETTE Cursor : `/Users/l/.config/sfia-studio-next/recette/workspaces/cursor`
- Documents DEV / RECETTE : `/Users/l/.config/sfia-studio-next/{dev,recette}/documents`

Non sensible reproduite :
- DEV : `STUDIO_LANE=DEV`, port 3100, `BETTER_AUTH_URL=http://127.0.0.1:3100`, `STUDIO_DEV_TEST_LOGIN=1`, `STUDIO_DEV_AUTO_SESSION=1`, `STUDIO_DEV_BIND=127.0.0.1`, recherche web OFF
- RECETTE : `STUDIO_LANE=RECETTE`, port 3200, `BETTER_AUTH_URL=http://127.0.0.1:3200`, test login et auto-session OFF, recherche web ON (`SFIA_WEB_SEARCH_ENABLED=1`, `SFIA_WEB_SEARCH_LIVE=1`)
- Commun : Cursor LIVE, `composer-2.5`, `OPERATIONAL_PROVISIONAL`, 120 / 2000000 / 1000000, collecteur admin 0, GitHub REAL, `SFIA_SOURCE_SHA=00dd986abfae6e0fbe13d387f51c8de5f63ebcd8`
- RECETTE : `SFIA_COG_PROVISIONAL_POLICY=v0.2` + `SFIA_COG_PROVISIONAL_RECETTE_ADMIT=qualified-v0.2` exiges par le code candidat
- Allowlists Git historiques non reintroduites (`STUDIO_GITHUB_ALLOW_MUTATIONS` absent)
- Secrets locaux regeneres independamment par lane : PostgreSQL, `BETTER_AUTH_SECRET`, `INTEGRATION_TOKEN_ENCRYPTION_KEY` (32 octets base64)

Secrets externes encore vides, a saisir localement par Morris :
- `OPENAI_API_KEY`
- `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET`
- `GITHUB_APP_CLIENT_ID` / `GITHUB_APP_CLIENT_SECRET`
- cles privees PEM aux chemins prepares, fichiers encore absents
- Cursor SDK : `~/.cursor/sdk/auth.json` ABSENT ; `cursor-agent status` = not logged in ; `CURSOR_API_KEY` non pose

Identifiants App non secrets poses selon le profil de lane du candidat :
- DEV App `5670639` / installation `179935689` / callback `http://127.0.0.1:3100/api/integrations/github/callback`
- RECETTE App `5677465` / installation `180092114` / callback `http://127.0.0.1:3200/api/integrations/github/callback`

Les applications OAuth / GitHub App n'ont pas ete modifiees. Compatibilite des callbacks loopback : NON VERIFIEE cote GitHub, a controler par Morris.

## 5. Builds et runtime

- DEV build `fW44nfuTqEB7T5J1Mb3VL` servi sur `http://127.0.0.1:3100` via `npm run start`
- RECETTE build `Lk2OsOD3yHeMxokHBMLfv` servi sur `http://127.0.0.1:3200` via `npx next start -p 3200 -H 127.0.0.1`
- Logs de demarrage : `SFIA_EFFECTIVE_MODE cursor=LIVE github=REAL lane=DEV|RECETTE` — presence de variables, pas une qualification LIVE/REAL
- cwd processus : worktrees DEV et RECETTE distincts
- HTML `/login` contient le BUILD_ID de chaque lane
- Aucun launchd, aucun nouveau mecanisme de demarrage

## 6. Qualification minimale realisee

- `/login` HTTP 200 sur 3100 et 3200
- `/api/auth/status` : lane DEV / RECETTE correctes
- DEV : test login 200, cookie `sfia_studio_session__DEV`, auto-session 200, portefeuille 0 projet / 0 preparation, UI `NO RELEASE`
- RECETTE : test login 403 `DEV_TEST_LOGIN_DISABLED` ; page login sans acces de test ; clic GitHub → message fail-closed OAuth non configure
- Cookie DEV refuse sur RECETTE (`SESSION_INVALID`)
- Cookies Studio desormais nommes par lane (`sfia_studio_session__DEV|RECETTE`) ; reserve A historique Better Auth / profils navigateur separes reste a l'usage Morris
- Bases, ports, schema 033, absence d'anciens projets : conformes
- SHA et arbre web servis : `00dd986a` / `8cf86373`
- Isolation configs : secrets de session et de chiffrement distincts, DATABASE_URL distinctes

Non qualifies :
- Authentification GitHub RECETTE
- Nora LIVE
- Git REAL
- Cursor LIVE
- Campagne ML5

## Fake / Real

- Frontiere GitHub OAuth : configuree REAL dans l'env, credentials absents → BLOCKED, pas de preuve OAuth
- Frontiere PostgreSQL : REAL local vierge
- Frontiere Nora : OPENAI_API_KEY absente → LIVE non prouve
- Frontiere Cursor SDK : FileCredentialStore absent → LIVE non prouve
- DEV test login / auto-session : FAKE identity, explicitement non OAuth
- DETERMINISTIC PROVEN n'implique pas READY FOR REAL

## Fichiers crees / modifies

Aucun fichier source suivi par Git n'a ete modifie.

Artefacts locaux hors Git (contenu secret non reproduit) :
- clones / worktrees listes ci-dessus
- `.env.local` DEV et RECETTE, `postgres.env` locaux
- volumes Docker, images, builds `.next`
- logs de demarrage sous `~/.config/sfia-studio-next/{dev,recette}/logs`

## Validations

- Precheck machine PASS
- Clone SHA / arbre web PASS
- `npm ci` PASS
- Migrations 001→033 PASS sur cibles verifiees
- Builds PASS (warnings lint preexistants du candidat, non bloquants)
- Smoke HTTP / lanes / auth DEV / refus RECETTE PASS
- Isolation DB et cookies Studio PASS
- Serveurs laisses disponibles

## Reserves

- Acces externes non renseignes : verdict d'installation partielle
- Node 24.22.3 au lieu de 24.16.0 source
- Cursor SDK natif non disponible sur ce Mac
- Callbacks GitHub OAuth/App non inspectes dans GitHub
- Profils navigateur separes recommandes malgre cookies Studio scopes par lane
- `SFIA_DOCUMENT_ROOT` absent du code candidat ; repertoires documents crees quand meme
- Volume DEV nomme `sfia-next-dev-pg-data` (source inventoriee en volume anonyme) — ressource neuve, pas une restauration
- CI 5436 reservee, non instanciee
- ML5 OPEN, macro-lot C NOT ACCEPTED
- npm audit du lockfile candidat : 19 vulnerabilites rapportees par `npm ci`, hors mandat de correction produit

## Operations manuelles restantes (Morris)

1. Ouvrir localement, sans coller les secrets dans le chat :
   - DEV `.env.local`
   - `~/.config/sfia-studio-next/recette/.env.local`
2. Renseigner `OPENAI_API_KEY`, OAuth GitHub, identifiants/secrets App, deposer les PEM 0600 aux chemins deja prepares
3. Connecter Cursor SDK (`cursor-agent login` ou equivalent FileCredentialStore) sans exposer le token
4. Verifier que les callbacks GitHub existants couvrent `http://127.0.0.1:3100` et `:3200` ; toute modification d'app = decision Morris
5. Redemarrer manuellement DEV (`npm run start` dans le worktree DEV) et RECETTE (`npx next start -p 3200 -H 127.0.0.1` dans le worktree RECETTE) apres saisie
6. Tests manuels minimaux, profils navigateur separes :
   - DEV : `/login` puis acces test
   - RECETTE : Continuer avec GitHub
   - optionnel borne : un echange Nora, une lecture Git, une tentative Cursor — uniquement sous autorisation distincte

## Verdict

INSTALLATION PARTIAL —
MANUAL CONFIGURATION REQUIRED

Les environnements DEV :3100 et RECETTE :3200 sont demarres, bases vierges schema 033, builds isoles. Les acces externes restent a configurer par Morris. Ce verdict n'est ni reception ML5, ni release, ni promotion, ni adoption.

## Instruction ChatGPT

Relire le Review Handoff distant `sfia/review-handoff` / `sfia-review-handoff/latest-chatgpt-review.md`, verifier l'absence de secrets, l'installation partielle du second Mac, les SHA/builds/ports/bases, et confirmer que Morris doit encore saisir localement les acces externes avant de qualifier GitHub RECETTE, Nora LIVE, Git REAL ou Cursor LIVE.
