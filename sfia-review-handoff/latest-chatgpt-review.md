# Review Pack Light — installation manuelle SFIA Studio Next sur second Mac

Date : 2026-12-25 20:16 Europe/Paris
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

Mise a jour 20:16 : Morris a configure RECETTE, s'est authentifie GitHub, et a declare la recette OK. Configuration externe DEV reportee par Morris. Pack precedent : handoff `dbcb49e5bc197a3521668f0b13eb6152f9ec5a23`, blob `94ab424a3630e056ed2edaad824207b384f9f501`.

## Git Review Index

- base branch : `main` @ `9d714b9728afd8a0b5097a42622f162cb8a2211f`
- HEAD avant : N/A — clone neuf ; depot local preexistant `/Users/l/Projects/sfia-workspace` laisse intact sur `project/sfia-task-manager-cycle-4-ux-ui` @ `139f45fd`
- HEAD apres : DEV `fix/next-ml5-consolidation-c` @ `00dd986abfae6e0fbe13d387f51c8de5f63ebcd8` ; RECETTE detache @ `00dd986abfae6e0fbe13d387f51c8de5f63ebcd8`
- arbre web : `8cf86373f2770eb1dc706c7cb78ae206f3ffee4a` (identique a la construction RECETTE source `52dd866d74f8982f45c0f4330799c7eb8994e9c8`)
- commit local non publie `a7f1c3a3b` : absent de ce Mac, non installe
- fichiers modifies suivis par Git : aucun
- fichiers crees hors Git : clones, worktrees, `.env.local` locaux, volumes Docker, builds `.next`
- commits projet crees : aucun
- tests / validations : precheck, `npm ci`, migrations 001→033, builds, `/login` 200, lanes, auth DEV, isolation, OAuth GitHub RECETTE
- diff stat : vide
- diff name-status : vide
- decisions Morris : secrets RECETTE saisis localement ; RECETTE authentifiee et jugee OK ; DEV externe reporte
- review pack : light
- Fake/Real applicable : oui
- niveau de preuve declare : DETERMINISTIC PROVEN pour smoke local ; GitHub OAuth RECETTE REAL BOUNDARY PROVEN pour l'identite Studio uniquement
- realism gaps : Nora LIVE, Git REAL App, Cursor LIVE non exerces
- reserves : voir section Reserves

## Sources consultees

- Review Handoff inventaire source : `sfia/review-handoff` @ `3b774fa19`, blob `026a34de`
- Review Handoff installation 19:57 : commit `dbcb49e5b`, blob `94ab424a`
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
- Docker 29.10.2, operationnel, aucun conteneur ni volume SFIA preexistant avant install
- Cursor / Grok Build 3.36.4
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
- Working trees suivis : propres

## 3. Bases vierges

| Lane | Conteneur | Image | Ecoute | Base | Role | Volume | Schema | Projets |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DEV | `sfia-next-dev-pg` | `postgres:16-alpine` (16.16) | `127.0.0.1:5433` | `sfia_next_dev` | `sfia_next_dev` | `sfia-next-dev-pg-data` | 033 | 0 |
| RECETTE | `sfia-next-recette-pg` | `postgres:16-alpine` (16.16) | `127.0.0.1:5434` | `sfia_next_recette_ml4` | `sfia_next_recette_ml4` | `sfia-next-recette-pg-data` | 033 | 0 |
| CI | non cree | — | `5436` reserve | — | — | — | — | — |

- Mots de passe PostgreSQL distincts generes localement, hors logs
- Marqueur 033 : colonne `accounting_scope_id` presente sur les deux bases
- Aucun dump, aucune restauration, aucun acces au premier Mac
- RECETTE 20:16 : 0 projet, 0 preparation ; identite GitHub presente, pas de donnee metier importee

## 4. Configuration locale (sans secrets)

Fichiers, permissions 0600 :
- DEV : `/Users/l/Projects/sfia-next-dev/projects/sfia-studio-next/web/.env.local`
- RECETTE : `/Users/l/.config/sfia-studio-next/recette/.env.local` (symlink depuis le worktree RECETTE)

Presence verifiee 20:16, valeurs non lues :
- RECETTE : `OPENAI_API_KEY`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `GITHUB_APP_CLIENT_ID`, `GITHUB_APP_CLIENT_SECRET` renseignes
- DEV : ces memes cles externes encore vides
- PEM GitHub App : chemins prepares, fichiers toujours absents sur DEV et RECETTE
- Cursor FileCredentialStore `~/.cursor/sdk/auth.json` : ABSENT ; `CURSOR_API_KEY` non pose

Non sensible reproduite :
- DEV : `STUDIO_LANE=DEV`, port 3100, test login et auto-session ON, bind `127.0.0.1`
- RECETTE : `STUDIO_LANE=RECETTE`, port 3200, test login et auto-session OFF
- Commun : `SFIA_SOURCE_SHA=00dd986abfae6e0fbe13d387f51c8de5f63ebcd8`
- Identifiants App non secrets : DEV App `5670639` / installation `179935689` ; RECETTE App `5677465` / installation `180092114`

Apres saisie RECETTE, un premier redemarrage n'avait pas pris les secrets : le shell agent exportait encore des variables vides, et Next n'ecrase pas un env deja defini. Relance RECETTE dans un environnement nettoye. `/api/auth/status` RECETTE : `configured: true`, lane `RECETTE`, test login indisponible.

Pendant le login RECETTE, GitHub a affiche l'application « SFIA Studio Next — DEV ». Le callback demande etait `http://127.0.0.1:3200/api/auth/callback/github`. Morris a ensuite confirme l'authentification RECETTE.

## 5. Builds et runtime

- DEV build `fW44nfuTqEB7T5J1Mb3VL` servi sur `http://127.0.0.1:3100`
- RECETTE build `Lk2OsOD3yHeMxokHBMLfv` servi sur `http://127.0.0.1:3200`
- Processus encore actifs 20:16 : DEV pid 66453, RECETTE pid 69843
- SHA servi `00dd986abfae6e0fbe13d387f51c8de5f63ebcd8`
- Aucun launchd, aucun nouveau mecanisme de demarrage
- Serveurs laisses disponibles

## 6. Qualification

- `/login` HTTP 200 sur 3100 et 3200
- `/api/auth/status` : DEV `configured: false`, test login disponible ; RECETTE `configured: true`, test login indisponible
- DEV : test login / auto-session deja qualifies a 19:57 ; portefeuille 0 projet / 0 preparation
- RECETTE : `POST /api/dev/login` → 403 `DEV_TEST_LOGIN_DISABLED`
- Preuve GitHub RECETTE 20:16 : 1 user, 1 pilot lie GitHub, 1 account provider github, 1 session `auth_mode=github-oauth` active, non expiree, non revoquee
- Confirmation Morris 20:15 : authentifie en RECETTE, usage OK
- Portefeuille RECETTE : 0 projet, 0 preparation
- Isolation initiale : cookie DEV refuse sur RECETTE avant OAuth ; bases distinctes

Non qualifies :
- Nora LIVE (cle OpenAI RECETTE presente, echange non exerce)
- Git REAL App (PEM absent)
- Cursor LIVE
- Configuration externe DEV, reportee
- Campagne ML5

## Fake / Real

- GitHub OAuth RECETTE : REAL, callback reussi, identite Studio seulement — REAL BOUNDARY PROVEN pour cette identite
- DEV test login / auto-session : FAKE, explicitement non OAuth
- PostgreSQL : REAL local vierge
- Nora RECETTE : credential present, LIVE non exerce
- Git App : PEM absent → REAL non disponible
- Cursor SDK : FileCredentialStore absent → LIVE non prouve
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
- RECETTE OAuth GitHub PASS apres intervention Morris
- DEV externe non configure, conformement au report Morris
- Serveurs laisses disponibles

## Reserves

- DEV OpenAI / OAuth / App client encore vides, reportes
- PEM App absents sur DEV et RECETTE
- Cursor SDK non connecte
- Libelle GitHub OAuth « DEV » observe pendant le login RECETTE
- Node 24.22.3 au lieu de 24.16.0 source
- Profils navigateur separes recommandes malgre cookies Studio scopes par lane
- `SFIA_DOCUMENT_ROOT` absent du code candidat ; repertoires documents crees quand meme
- Volume DEV nomme `sfia-next-dev-pg-data` — ressource neuve, pas une restauration
- CI 5436 reservee, non instanciee
- ML5 OPEN, macro-lot C NOT ACCEPTED
- npm audit du lockfile candidat : hors mandat de correction produit

## Operations restantes

1. DEV externe : plus tard, decision Morris
2. Deposer les PEM 0600 si Git REAL App doit etre disponible
3. Connecter Cursor SDK si Cursor LIVE doit etre disponible
4. Nora LIVE / Git REAL / Cursor LIVE : uniquement sous autorisation distincte, non executes ici

## Verdict

INSTALLATION PARTIAL —
MANUAL CONFIGURATION REQUIRED

RECETTE est disponible et l'authentification GitHub Studio est prouvee. DEV runtime est disponible en login test, configuration externe reportee. PEM App et Cursor SDK restent absents. Ni reception ML5, ni release, ni promotion, ni adoption.

## Instruction ChatGPT

Relire le Review Handoff distant `sfia/review-handoff` / `sfia-review-handoff/latest-chatgpt-review.md`, verifier l'absence de secrets, la preuve d'auth GitHub RECETTE, le report DEV, et les reserves PEM / Cursor / Nora LIVE non exercee.
