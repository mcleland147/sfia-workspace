# Review Pack Light — inventaire machine source pour installation manuelle second Mac

Date : 2026-12-25 18:25 Europe/Paris
Mandat : inventaire ponctuel SFIA Studio Next, bases vierges, sans industrialisation
Methode : SFIA v2.6
Cycle : C07 Integration / DevOps
Profil : Standard, read-only
Typologie : RUN
CKC : carte synthetique candidate, sans contrat detaille C07
ENV-01 : N/A — READ ONLY
Product Versioning : N/A — READ ONLY
NO RELEASE. STABLE NOT AVAILABLE.

Le pack ML5 precedent a ete conserve hors publication sous `.tmp-sfia-review/ml5-c-final-technical-qualification-20261224-chatgpt-review.md`. Le cycle ML5 n'etait plus en execution. Le commit local non pousse a ete preserve.

## Git Truth

- Depot : mcleland147/sfia-workspace
- Worktree d'inventaire : `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-c`
- Branche locale : `fix/next-ml5-consolidation-c`
- HEAD local : `a7f1c3a3bd30e519a8466b4b8acd88718d73c3e6` (ahead 1, non pousse)
- Distant `fix/next-ml5-consolidation-c` : `00dd986abfae6e0fbe13d387f51c8de5f63ebcd8`
- Distant `main` : `9d714b9728afd8a0b5097a42622f162cb8a2211f`
- Aucun fetch, pull, checkout, rebase, reset
- Modifications locales preservees : commit local ML5 + `.tmp-sfia-review/`

Version publiee recommandee pour une installation independante :
`fix/next-ml5-consolidation-c@00dd986abfae6e0fbe13d387f51c8de5f63ebcd8`
SHA de construction RECETTE actuellement servi : `52dd866d74f8982f45c0f4330799c7eb8994e9c8`
Ne pas installer le candidat local non pousse `a7f1c3a3b`.
`main@9d714b97` reste la baseline integree sans le macro-lot C.

## Sources

SEF, roadmap, ENV-01, product-versioning, decisions 2026-12-06 et 2026-12-16, `web/README.md`, `package.json`, `package-lock.json`, `scripts/db-migrate.sh`, `scripts/qualify-dev.sh`, `scripts/ci/qualify-local.sh`, `scripts/ci/postgres-resource.sh`, manifeste `ml5-c-final-recette-manifest-20261224.md`, routing v1.4, template v2.6, validation checklist. Lectures Git main effectuees sur les refs locales deja presentes, sans synchronisation.

## 1. Machine source

- macOS 27.4 build 26D5036l
- Architecture arm64, Apple M5
- Git 2.50.1 (Apple Git-155)
- Node.js v24.16.0
- npm 11.13.0
- Docker 29.10.2, Compose v5.8.1
- Cursor 3.36.4
- Client `psql` hote : absent ; `psql` utilise via `docker exec`
- Python 3.9.6 present, non requis par le README applicatif
- README : Node >= 20

Prerequis systeme observes : macOS, Git, Node/npm, Docker, acces GitHub, credentials OpenAI et Cursor pour les modes LIVE.

## 2. Git et runtime

Worktrees utiles a l'exploitation actuelle :
- DEV historique / candidat local : `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-c`
- RECETTE servie : `/Users/morris/Projects/sfia-wt-recette-52dd866d7` detache sur `52dd866d7`
- Handoff : `/Users/morris/Projects/sfia-review-handoff-m5a-gi-20261023`

DEV :
- port 3100 : NON SERVI au moment de l'inventaire
- dernier BUILD_ID fichier : `d5gb1Bl-cQKy2X2d1kOr_`
- ce build correspond au candidat local non pousse, pas a la reference publiee recommandee
- base `sfia_next_dev` :5433 toujours disponible

RECETTE :
- port 3200 servi
- build HTML `4k-80c3RNj4_FKpFxG83c`
- worktree `sfia-wt-recette-52dd866d7`
- launchd `com.sfia.studio.next.recette.ml4d-ux004`
- start script stamp `SFIA_SOURCE_SHA=52dd866d74f8982f45c0f4330799c7eb8994e9c8`
- le fichier RECETTE `.env.local` contient encore un `SFIA_SOURCE_SHA` historique ; le start script l'ecrase

## 3. Docker et PostgreSQL

| Role | Conteneur | Image | Ecoute | Base | User | Volume |
| --- | --- | --- | --- | --- | --- | --- |
| DEV | `sfia-next-dev-pg` | `postgres:16-alpine` | `127.0.0.1:5433` | `sfia_next_dev` | `sfia_next_dev` | volume anonyme `1f1f1799...` |
| RECETTE | `sfia-next-recette-pg` | `postgres:16-alpine` | `127.0.0.1:5434` | `sfia_next_recette_ml4` | `sfia_next_recette_ml4` | `sfia-next-recette-pg-data` |
| CI | `sfia-studio-next-ci-pg` | `postgres:16-alpine` | `127.0.0.1:5436` | `sfia_studio_next_ci` | `ci` | volume anonyme `6e43f491...` |

PostgreSQL observe : 16.16 alpine aarch64.
Schema : marqueur 033 present sur DEV, RECETTE et CI.
Bases annexes observees, non requises pour une installation vierge minimale : `sfia_next_e2e` sur DEV ; `sfia_next_recette_cutover_proof` ; conteneur `sfia-next-recette-restore-20261202` sur `127.0.0.1:5435`.
Roles NOLOGIN crees par migrations 023-026 : `sfia_admin_collector`, `sfia_finops_reader`, `sfia_admin_collector_ops`. Des roles LOGIN annexes existent sur la machine source ; ils ne sont pas necessaires tant que `SFIA_ADMIN_USAGE_COLLECTOR=0`.

Initialisation vierge existante :
- creer le conteneur Postgres
- `npm run db:migrate` pour DEV
- pour RECETTE : `SFIA_PG_CONTAINER`, `SFIA_PG_USER`, `SFIA_PG_DATABASE` puis `npm run db:migrate`
- migrations `001` a `033`

CI isolee : `scripts/ci/postgres-resource.sh` recree `sfia-studio-next-ci-pg` sur 5436. `npm run ci:qualify` n'utilise pas les bases DEV/RECETTE.

Aucun dump, aucune migration, aucune sauvegarde n'ont ete executes dans ce cycle.

## 4. Configuration applicative

Fichiers :
- DEV : `projects/sfia-studio-next/web/.env.local` du worktree DEV
- RECETTE : `~/.config/sfia-studio-next/recette/.env.local`
- racine Cursor RECETTE : `~/.config/sfia-studio-next/recette/workspaces/cursor`
- documents RECETTE : `~/.config/sfia-studio-next/recette/documents`
- racine Cursor DEV observee : `/tmp/sfia-c12-cursor-live-ws`

Aucun `.env.example` versionne.

Variables, sans valeurs secretes :

| Nom | Responsabilite | Env | Obligation | Traitement second Mac |
| --- | --- | --- | --- | --- |
| `DATABASE_URL` | connexion Postgres | DEV/RECETTE | obligatoire | regenerer localement, bases distinctes |
| `STUDIO_LANE` | lane | DEV=`DEV` RECETTE=`RECETTE` | obligatoire | valeur non sensible |
| `STUDIO_PORT` | port HTTP | 3100 / 3200 | obligatoire | valeur non sensible |
| `BETTER_AUTH_SECRET` | sessions | les deux | obligatoire | regenerer localement |
| `BETTER_AUTH_URL` | URL auth | `http://127.0.0.1:3100` / `:3200` | obligatoire | valeur non sensible |
| `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` | OAuth GitHub | les deux | obligatoire hors login DEV | transferer manuellement ou creer des apps dediees |
| `OPENAI_API_KEY` | Nora LIVE | les deux | obligatoire pour LIVE | transferer manuellement |
| `GITHUB_APP_*` | App GitHub | les deux | obligatoire pour Git REAL | IDs et callback a reporter ; secret et cle privee a transferer manuellement |
| `GITHUB_APP_PRIVATE_KEY_PATH` | chemin cle privee | les deux | obligatoire pour Git REAL | fichier secret a transferer manuellement |
| `INTEGRATION_TOKEN_ENCRYPTION_KEY` | chiffrement tokens | les deux | obligatoire | regenerer localement |
| `CURSOR_API_KEY` | Cursor SDK | les deux | facultatif si FileCredentialStore | absent des `.env` source ; regenerer ou reconnecter Cursor sur le second Mac |
| `SFIA_CURSOR_WORKSPACE_ROOT` | racine Cursor | les deux | obligatoire pour Cursor LIVE | creer un repertoire local vide |
| `SFIA_CURSOR_EFFECT_MODE` | mode Cursor | `LIVE` | obligatoire pour usage reel | valeur non sensible |
| `SFIA_CURSOR_MODEL_ID` | modele Cursor | `composer-2.5` | facultatif | valeur non sensible |
| `SFIA_COG_PROFILE_TYPE` | profil cognitif | `OPERATIONAL_PROVISIONAL` | obligatoire hors DEV fixture | valeur non sensible |
| `SFIA_COGNITIVE_MAX_SEGMENTS` | plafond | 120 | facultatif | ne pas modifier sans arbitrage |
| `SFIA_COGNITIVE_MAX_TOKENS` | plafond | 2000000 | facultatif | ne pas modifier sans arbitrage |
| `SFIA_COGNITIVE_REEVAL_TOKENS` | seuil | 1000000 | facultatif | ne pas modifier sans arbitrage |
| `STUDIO_DEV_TEST_LOGIN` | login DEV | DEV=1 RECETTE=0 | DEV seulement | ne pas activer en RECETTE |
| `STUDIO_DEV_AUTO_SESSION` | session DEV | DEV=1 | DEV seulement | desactiver en RECETTE |
| `SFIA_SOURCE_SHA` | tampon OBS | start scripts | recommande | poser au SHA clone, ne pas recopier une valeur stale |
| `SFIA_WEB_SEARCH_*` | recherche web | DEV off, RECETTE on | facultatif | reproduire par lane |
| `SFIA_DOCUMENT_ROOT` | documents RECETTE | RECETTE | facultatif | creer repertoire local |
| `SFIA_ADMIN_USAGE_COLLECTOR` | collecteur admin | 0 | facultatif | laisser 0 |
| `STUDIO_GITHUB_PROVIDER` / `USER_OAUTH` | Git REAL | `real` | obligatoire pour Git REAL | valeur non sensible |
| `OPENAI_AGENTS_DISABLE_TRACING` | tracing SDK | DEV=1 | facultatif | valeur non sensible |

Empreintes de cles OpenAI presentes : secrets de controle, transfert manuel seulement si la meme politique de lane est reconduite.

Decision 2026-12-16 : le fonctionnement nominal Git suit les permissions GitHub. La config source contient encore `STUDIO_GITHUB_ALLOW_MUTATIONS=documentary` et des allowlists de depot. Inventaire seulement, aucune correction.

## 5. Procedure manuelle second Mac

Ordre :
1. Verifier macOS, Git, Node >= 20, npm, Docker. Observe sur la machine source ; a verifier sur le second Mac.
2. Cloner `https://github.com/mcleland147/sfia-workspace.git` et se placer sur `fix/next-ml5-consolidation-c@00dd986abfae6e0fbe13d387f51c8de5f63ebcd8`. Ne pas prendre le commit local non pousse.
3. `cd projects/sfia-studio-next/web && npm ci`
4. Creer deux conteneurs Postgres 16 alpine, ports 5433 et 5434, bases et roles distincts, volumes neufs. Ne pas restaurer de dump.
5. Initialiser les bases vierges avec `npm run db:migrate` pour DEV, puis les variables `SFIA_PG_*` pour RECETTE. Verifier le marqueur 033.
6. Creer `.env.local` DEV et `~/.config/sfia-studio-next/recette/.env.local` a partir des noms ci-dessus. Regenerer secrets locaux. Transferer manuellement OAuth, App GitHub, OpenAI. Creer les racines Cursor vides.
7. Configurer les acces externes : callbacks loopback 3100/3200, installation App, credentials Cursor.
8. DEV : `npm run qualify:start` ou `npm run build && npm run start` selon le mode voulu. RECETTE : build production puis `next start` sur 3200, `STUDIO_LANE=RECETTE`, test login desactive.
9. Verification minimale : `/login` HTTP 200, lane correcte, base correcte, schema 033, cookies DEV/RECETTE dans des profils navigateur separes. Aucun appel Nora/Cursor LIVE n'est requis pour ce smoke minimal. L'installation second Mac n'est pas realisee par ce cycle.

Deja prouve sur la machine source : versions outils, conteneurs, ports, schema 033, RECETTE servie, scripts de migration.
A verifier sur le second Mac : prerequis, clone, bases vierges, auth, Git REAL, Nora LIVE, Cursor LIVE, isolation cookies.

## Controles avant / apres

Avant et apres : HEAD local `a7f1c3a3b`, distant C `00dd986ab`, main `9d714b97`, RECETTE build `4k-80c3RNj4_FKpFxG83c`, conteneurs Postgres inchanges, DEV toujours non servi, aucun restart, aucun dump.

## Reserves

- DEV non servi pendant l'inventaire ; non redemarre, conformement au mandat read-only.
- Candidat local ML5 non pousse, hors recommandation d'installation.
- Isolation cookies DEV/RECETTE toujours reservee.
- Config Git source encore porteuse d'allowlists historiques.
- `SFIA_SOURCE_SHA` stale dans l'env RECETTE, corrige seulement par le start script.
- Second Mac NON OBSERVE.
- ML5 OPEN, macro-lot C NOT ACCEPTED.

## Verdict

SOURCE MAC CONFIGURATION INVENTORIED —
READY FOR MANUAL SECOND MAC INSTALLATION

Ce verdict ne vaut ni installation effective sur le second Mac, ni reception, ni release, ni cloture ou integration ML5.

## Instruction ChatGPT

Relire le Review Handoff distant `sfia/review-handoff` / `sfia-review-handoff/latest-chatgpt-review.md`, verifier l'absence de secrets, l'inventaire, la reference publiee recommandee, et confirmer que l'installation du second Mac reste a realiser manuellement par Morris.
