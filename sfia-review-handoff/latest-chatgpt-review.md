# Review Pack FULL — mise à disposition technique RECETTE

Delivery : DELIV-2026-12-02-ML5-INTEGRATED-RECETTE-CUTOVER
Date : 2026-12-02 02:11 +0100
Cycle : 11 — Déploiement / release
Profil : Critical
Typologie : RUN
Classe : NO RELEASE
Exécutant : Cursor
Revue : ChatGPT
Réception : Morris

## Contexte et GO Morris

GO explicite : RECETTE TECHNICAL CUTOVER, exact DEV candidate, LIVE/REAL configuration enabled, no functional qualification.

Le candidat publié `d265611b19508401df2f53b9808bb6dc04ba4c82` est servi en RECETTE sur un worktree et un build indépendants. Les données RECETTE ont été conservées. Les migrations existantes 030 et 031 ont été appliquées après observation du schéma et répétition sur une copie isolée. Aucune campagne métier et aucun appel fournisseur n'ont été lancés.

## Git Truth

Contrôles exécutés depuis `/Users/morris/Projects/sfia-wt-next-ml5-20261123` après `git fetch origin`.

- toplevel : `/Users/morris/Projects/sfia-wt-next-ml5-20261123`
- remote : `https://github.com/mcleland147/sfia-workspace.git`
- branche : `sfia/next-ml5-integrated-delivery-20261123`
- HEAD : `d265611b19508401df2f53b9808bb6dc04ba4c82`
- parent : `c1be74692d3056d666984875edc70210cf8f5acb`
- tree : `1e153f3e0d07b4437e1fa74943e1810a6e3fa68a`
- tree web : `d962f889d8c24a5df30264f94345d75241edc832`
- origin/main : `997897fd7cf914771e7d08e8030dc7123fab7d25`
- merge-base : `997897fd7cf914771e7d08e8030dc7123fab7d25`
- docs : `82f244356535333be5d9aa44c0d0d3013e02594b`
- handoff précédent : `b99d942cea8b39341a68b115fd3e3f375f88fbbc`
- blob précédent : `d876aeaa7fe99fe68ace116e93c7114aa21cef09`
- ancêtre RECETTE `61976b98be2dfdfb92e9639e2fb10c51caa3276f` : oui
- commits depuis ce candidat : 63
- blob 030 : `8e1f55864e55b2aa465db0c0d4fc538e06c156fb`
- blob 031 : `33289a3afaa13452950edf0b3f5f0c84730390ed`

`git diff` et `git diff --cached` sont vides. Les fichiers non suivis sont des archives locales de revue. Aucun fichier produit suivi n'est modifié. Aucun reset, stash, clean, rebase ou suppression de worktree.

## Sources lues

Depuis main `997897fd` : `governance/environnements-recette-et-promotions.md` (réserve cookies 3100/3200, manifeste, lanes) et `governance/product-versioning.md` (NO RELEASE, 0.0.0-dev, STABLE NOT AVAILABLE).

Depuis le candidat : `instrumentation.ts`, `cursor-autonomous-restitution.ts` (reprise et `devHistoricalStartupHeld`), `cursor-live-supervisor.ts`, `cursor-attempt-service.ts` (`resumeAuthorizedAttemptsWithoutEffect`), `cursor-sdk-adapter.ts`, `openai-lane-guard.ts`, `provider-emission-frontier.ts` (campagnes DEV-only), `public-web-search-frontier.ts`, `web-search-tools.ts`, `cognitive-policy.ts`, `cognitive-work.ts`, `db/client.ts`, migrations 030 et 031.

Configuration locale réellement appliquée : `~/.config/sfia-studio-next/recette/.env.local`, `~/.local/share/sfia-studio-next/bin/start-recette-ml5.sh`, LaunchAgent `com.sfia.studio.next.recette.ml4d-ux004`.

Les dossiers documentaires de conception n'ont pas été relus intégralement dans ce cycle. Les réserves qu'ils portent sont conservées et ne sont pas soldées.

## État initial

DEV `127.0.0.1:3100` n'écoutait pas. Le conteneur `sfia-next-dev-pg` était arrêté, port 5433 fermé. Le harness visuel `3110` n'écoutait pas. Ils n'ont pas été démarrés ni modifiés.

RECETTE écoutait déjà sur `127.0.0.1:3200`, processus ancien `next-server` dans le worktree `sfia-workspace-next-ml5-recette-build-61976b98be2d`, parent `npm exec next start`, LaunchAgent `com.sfia.studio.next.recette.ml4d-ux004`. PostgreSQL RECETTE écoutait sur `127.0.0.1:5434`, base `sfia_next_recette_ml4`, rôle dédié, conteneur `sfia-next-recette-pg`.

Schéma observé avant mutation : tables `realization_interventions` et `realization_continuity_operations` absentes, colonnes d'intervention absentes, trigger absent. Le schéma réel était donc antérieur à 030.

Tentatives : 10. Une exécution Cursor PREPARED en mode LIVE, non terminale. Une exécution Cursor COMPLETED, pipeline COMPLETE, avis DETERMINISTIC. Aucune tentative AUTHORIZED, DISPATCHED ou AMBIGUOUS. Comptages : 170 pilotes, 32 projets, 202 préparations, 889 messages, 127 documents, 202 révisions, 17 décisions, 81 acquis, 5 contrats.

## Analyse de démarrage

`register()` appelle `ensureLiveSupervisorsResumedOnce()` puis `resumeIncompleteRestitutions()`. `devHistoricalStartupHeld()` retourne false hors lane DEV. `SFIA_DEV_STARTUP_HOLD` ne protège donc pas RECETTE. La ligne de log `startupHold=historical` affiche seulement la valeur par défaut de la variable absente. La ligne suivante, `SFIA_DEV_STARTUP_HOLD off`, est l'effet réel.

`resumeDispatchedLiveSupervisors` ne sélectionne que DISPATCHED et AMBIGUOUS. Aucune ligne de ce type n'existe. `resumeAuthorizedAttemptsWithoutEffect` ne reprend que des tentatives AUTHORIZED, et seulement si le mode adaptateur est SCRIPTED. Le mode effectif est LIVE et aucune tentative AUTHORIZED n'existe. La tentative PREPARED n'est pas terminale, donc elle ne déclenche pas la collecte. La tentative COMPLETED est déjà COMPLETE. Elle entrerait dans la liste d'avis différés, mais `SFIA_BOOT_DEFER_NORA=0` empêche le `setTimeout`. Aucune donnée historique n'a été modifiée pour obtenir ce résultat.

Fenêtre observée après démarrage : huit lignes de journal standard, aucune reprise journalisée, empreinte des tentatives inchangée. Ce constat couvre le processus, le journal et la base. Il ne prouve pas l'absence de tout effet externe hors de ces instruments.

## Configuration effective

Chaîne : LaunchAgent sans variables propres, script qui charge `.env.local` puis exporte les valeurs opérationnelles. Les deux sources portent les mêmes valeurs non secrètes pour les flags modifiés.

| Famille | Variable | Propriétaire | Avant | Cible | Source | Statut |
| --- | --- | --- | --- | --- | --- | --- |
| Identité | STUDIO_LANE | instrumentation et gardes | RECETTE | RECETTE | script et env | conservé |
| Identité | PORT | script | 3200 | 3200 | script | conservé |
| Identité | SFIA_SOURCE_SHA | script, journal | 61976b98 dans le script, autre SHA dans l'env | d265611b19508401df2f53b9808bb6dc04ba4c82 | script et env alignés | réconcilié |
| Base | DATABASE_URL | src/db/client.ts | DSN RECETTE explicite | inchangé | env | isolé, non affiché |
| OpenAI | OPENAI_API_KEY | openai-lane-guard.ts | présente | inchangée | env RECETTE | empreinte attendue concordante |
| OpenAI | SFIA_OPENAI_EXPECTED_KEY_FP | openai-lane-guard.ts | présente | inchangée | env | correspond à la clé |
| OpenAI | SFIA_OPENAI_FORBIDDEN_KEY_FP | openai-lane-guard.ts | une empreinte | inchangée | env | ne contient pas la clé RECETTE |
| Cognition | SFIA_COG_PROVISIONAL_POLICY | provisional-cognitive-policy.ts | v0.2 | v0.2 | env | conservé |
| Cognition | SFIA_COG_PROVISIONAL_RECETTE_ADMIT | provisional-cognitive-policy.ts | qualified-v0.2 | qualified-v0.2 | env | conservé |
| Cognition | plafonds segments et tokens | cognitive-work.ts | 120 / défauts du code | identiques aux constantes du code | env | conservés, pas de legacy_sol |
| Documents | SFIA_DERIVED_EMBEDDING_BACKEND | code documentaire | pg | pg | script et env | configuré, non réindexé |
| Documents | SFIA_DERIVED_EMBEDDING_SEARCH | code documentaire | 1 | 1 | script et env | configuré |
| Documents | SFIA_DOCUMENT_VISION_PUNCTUAL | code documentaire | 1 | 1 | script et env | configuré, non exercé |
| Documents | SFIA_BOUNDED_JUDGMENT | code documentaire | 1 | 1 | script et env | configuré |
| Dictée | SFIA_COMPOSER_DICTATION | compositeur | 1 | 1 | script et env | configuré |
| Dictée | SFIA_DICTATION_TRANSPORT | compositeur | live | live | script et env | configuré, non exercé |
| Cursor | SFIA_CURSOR_EFFECT_MODE | cursor-sdk-adapter.ts | LIVE | LIVE | env | résolu LIVE |
| Cursor | CURSOR_API_KEY | cursor-sdk-adapter.ts | absente | absente | — | repli FileCredentialStore du poste |
| GitHub | STUDIO_GITHUB_PROVIDER | github-provider.ts | real | real | env | configuré, non appelé |
| Analyse | SFIA_REALIZATION_ANALYSIS_LIVE | nora-adapter.ts | absente, donc inactive | 1 | script et env | capacité nominale activée |
| Analyse | SFIA_D8_COGNITIVE_CRITERIA_LIVE | cursor-autonomous-restitution.ts | défaut 1 | 1 | script et env | explicite |
| Analyse | SFIA_AUTONOMOUS_NORA_AVIS | cursor-autonomous-restitution.ts | défaut 1 | 1 | script et env | explicite |
| Démarrage | SFIA_BOOT_DEFER_NORA | cursor-autonomous-restitution.ts | 0 | 0 | script et env | avis historiques non planifiés |
| Web public | SFIA_WEB_SEARCH_ENABLED | public-web-search-frontier.ts | 0 | 1 | script et env | frontière publique configurée |
| Web public | SFIA_WEB_SEARCH_LIVE | public-web-search-frontier.ts | 0 | 1 | script et env | mode LIVE, non exercé |
| Web hébergé | SFIA_WEB_SEARCH_ISOLATION_PROVEN | web-search-tools.ts | 0 | 0 | env | outil hébergé non admis |
| Campagnes | SFIA_G_LIVE_API, SFIA_G_WEB_PUBLIC | provider-emission-frontier.ts | absentes | absentes | — | gardes DEV-only non contournés |
| FinOps | SFIA_ADMIN_USAGE_COLLECTOR | script | 0 | 0 | script et env | Admin OFF |
| Fixtures | STUDIO_E2E, STUDIO_VISUAL_REFERENCE, STUDIO_DEV_AUTO_SESSION, STUDIO_FORCE_NORA_FIXTURE, SFIA_DICTATION_SUBSTITUTED | script | retirées au démarrage | retirées | script | absentes |

Les secrets, DSN, clés et chemins de clé privée ne sont pas reproduits. Les fichiers de configuration restent en permissions 0600 pour l'env et 0700 pour son répertoire. Les sauvegardes pré-cutover sont conservées à côté des fichiers, y compris les sauvegardes plus anciennes. Aucun secret DEV n'a été copié.

## Matrice LIVE/REAL

| Capacité | CONFIGURED | ADMITTED | AVAILABLE | EXERCISED | USER QUALIFIED |
| --- | --- | --- | --- | --- | --- |
| OpenAI / Nora | YES | garde local concordant | non appelé | NOT RUN | NOT RUN |
| Allocation v0.2 | YES | admission RECETTE qualified-v0.2 | non exercée | NOT RUN | NOT RUN |
| Embeddings PostgreSQL | YES | backend pg | indexation non lancée | NOT RUN | NOT RUN |
| Vision ponctuelle | YES | flag présent | non exercée | NOT RUN | NOT RUN |
| Dictée | YES | transport live | session non ouverte | NOT RUN | NOT RUN |
| Cursor SDK | YES | mode LIVE | credential du poste, pas une identité dédiée | NOT RUN | NOT RUN |
| GitHub REAL | YES | provider real, dépôt autorisé inchangé | API métier non appelée | NOT RUN | NOT RUN |
| Analyse de réalisation | YES | flags nominaux | boot différé neutralisé | NOT RUN | NOT RUN |
| Recherche web publique | YES | frontière query-only | aucune recherche | NOT RUN | NOT RUN |
| Outil web hébergé | flag d'isolation à 0 | NOT ADMITTED | protégé | NOT RUN | NOT RUN |
| FinOps local | YES | suivi local | Admin OFF | NOT RUN | NOT RUN |
| PostgreSQL | YES | rôle et port dédiés | schéma vérifié | NOT RUN | NOT RUN |

Limites explicites :

- La concordance d'empreinte OpenAI ne prouve pas le projet fournisseur. Aucun appel n'a été fait.
- `resolveCursorApiKey` utilise `FileCredentialStore` quand `CURSOR_API_KEY` est absente. Le fichier `~/.cursor/sdk/auth.json` existe. Cette identité est celle du poste, pas une identité qualifiée comme dédiée à RECETTE. Aucun `Agent.create` n'a été appelé.
- `canAttachWebSearchTool` exige `SFIA_WEB_SEARCH_ISOLATION_PROVEN=1`. Cette condition n'est pas remplie et n'a pas été forcée : l'outil hébergé resterait attaché à un contexte privé. Décision Morris nécessaire si cet outil doit être admis. La frontière publique est configurée LIVE et n'a pas été exercée.
- Les campagnes `SFIA_G_LIVE_API` et `SFIA_G_WEB_PUBLIC` restent absentes. Leur garde est DEV-only.
- La dictée LIVE historique reste FAILED / TOOLING GAP. La configuration ne la qualifie pas.
- Admin OpenAI reste OFF. Aucune clé privilégiée nouvelle.

## Sauvegarde et restauration

Dump custom de `sfia_next_recette_ml4`, fichier `sfia_next_recette_ml4-20261202T010733Z.dump`, 1930336 octets, mode 0600, SHA-256 `d43a512c88f29e612030c23aeee056545f6c8316a7b92c854130904c49b280ac`.

Restauration dans `sfia-next-recette-restore-20261202`, image `postgres:16-alpine`, port `127.0.0.1:5435`, base `sfia_recette_restore_20261202`, rôle distinct. `pg_restore` a rendu 32 projets et 10 tentatives. Les migrations 030 puis 031 ont réussi dans une transaction `ON_ERROR_STOP` sur cette copie avant toute mutation de RECETTE. Contrôles : deux tables présentes, 5 contrats, 32 projets, trigger présent. Aucune application n'a été démarrée sur cette copie.

## Migrations

`npm run db:migrate` n'a pas été utilisé. Invocation SQL explicite, transaction, `ON_ERROR_STOP`, uniquement 030 puis 031, sur la base RECETTE vérifiée après arrêt du runtime.

Après application : tables présentes, trigger `technical_contracts_require_intervention` présent, 0 contrat historique rattaché, 32 projets, 5 contrats, 889 messages, 127 documents, empreinte des tentatives inchangée `80987ef9a691e62beab3d13eaf43fe0d`.

Le retour à l'ancien build n'est pas supposé compatible avec le trigger : une insertion de contrat sans intervention échouerait. Le rollback de schéma, si nécessaire, est la restauration du dump frais pendant une fenêtre sans écriture nouvelle. Cette restauration n'a pas été nécessaire.

## Build et identité runtime

Worktree détaché `/Users/morris/Projects/sfia-workspace-next-ml5-recette-build-d265611b1950`, SHA et tree web vérifiés, arbre suivi propre. `npm ci` selon le lockfile. `next build` de production dans ce worktree. Le premier essai s'est arrêté à la collecte des pages parce que `src/db/client.ts` refuse de charger sans `DATABASE_URL`. Le second essai a fourni explicitement le DSN RECETTE du port 5434, sans clé OpenAI ni token, sans `STUDIO_E2E`. Build réussi. BUILD_ID `3KM1bdarpCjcauDCvnEMD`. Le dossier `.next` de DEV n'a pas été réutilisé.

Runtime : PID 17887, parent 17867 lancé par le LaunchAgent, cwd du nouveau worktree, écoute `127.0.0.1:3200` uniquement. Journal : `cursor=LIVE github=REAL lane=RECETTE`, hold effectif off, Ready in 254ms. `GET /login` répond 200. `GET /` répond 307. Aucun login fournisseur.

## État final

RECETTE sert `d265611b` et le build `3KM1bdarpCjcauDCvnEMD`. DEV, son PostgreSQL et le harness visuel étaient déjà arrêtés au premier contrôle et le sont restés. STABLE : NOT AVAILABLE. Aucune copie de la base DEV. Aucun reset.

## Rollback préparé

Conservés : script, env et plist d'avant ce cycle, worktree et build `61976b98`, dump frais, copie restaurée, rollbacks DEV antérieurs. Procédure si le nouveau runtime avait échoué : arrêter le LaunchAgent, rétablir les trois fichiers sauvegardés, ne pas réintroduire un ancien mot de passe, ne restaurer le dump que si aucune écriture nouvelle ne doit être perdue. Non exécutée.

## Contrôles techniques

Build, identité de processus, port, cwd, SHA, BUILD_ID, modes journalisés, HTTP non authentifié, connexion PostgreSQL, objets de schéma, empreinte avant/après, isolation de port et de rôle. Aucune suite Vitest, aucun Playwright, aucun parcours Nora, aucune dictée, aucune recherche, aucune réalisation, aucune publication.

## Fichiers

Aucun fichier Git applicatif créé ou modifié. Preuve : `git diff` et `git diff --cached` vides sur la branche produit après le cutover. Fichiers locaux : configuration RECETTE, script, LaunchAgent, worktree, build, dump, copie de restauration, manifeste local, ce Review Pack.

## Critères

- AC-01 : SHA `d265611b` et build `3KM1bdarpCjcauDCvnEMD` observés sur le processus. PASS.
- AC-02 : script et env alignés sur les flags opérationnels. PASS.
- AC-03 : capacités configurées, avec outil web hébergé non admis et identité Cursor du poste non dédiée. PARTIEL.
- AC-04 : bases, rôles, ports, worktrees et builds séparés. Réserve cookies ENV-01 conservée. PASS avec réserve.
- AC-05 : comptages et empreinte conservés, aucun rattachement inventé. PASS.
- AC-06 : 030 et 031 seulement, objets observés. PASS.
- AC-07 : aucune reprise éligible, defer conservé, empreinte stable dans la fenêtre observée. PASS dans ce périmètre.
- AC-08 : dump, restauration et anciens fichiers conservés. PASS.
- AC-09 : manifeste et pack présents. Le handoff est publié dans la suite de ce cycle.
- AC-10 : aucun commit produit, aucune CI, aucune PR, aucun merge. PASS.

## Réserves conservées

C4-R01 OPEN. C4-R04 OPEN / NON BLOQUANT. C4-R02 CLOSED AT DETERMINISTIC SCOPE. C4-R03 MORRIS VISUAL ACCEPTANCE. Livraison 1 NOT ACCEPTED. Lot 1 NOT ACCEPTED. Lot 2 ACCEPTED IN DEV WITH DOCUMENTED RESERVES. Lot 3 FINAL ACCEPTANCE PENDING. Dix-sept décisions historiques et les réserves MaintiPlan, Equipéo, dictée, cognition, FinOps, triple restitution, quatre échecs non requalifiés, diagnostics TypeScript historiques, GitHub REAL, résilience, cookies ENV-01, confidentialité. CI NOT RUN — BY MANDATE.

R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Décisions Morris

L'outil de recherche web hébergé reste détaché tant que `SFIA_WEB_SEARCH_ISOLATION_PROVEN` n'est pas établi. Le poser à 1 serait un contournement de `web-search-tools.ts`, non autorisé ici.

L'identité Cursor effective est le magasin du poste. Une identité dédiée à RECETTE n'a pas été créée.

DEV n'était pas en service au début du cycle. Il n'a pas été relancé.

## Verdict

RECETTE DEPLOYED
EXACT DEV CANDIDATE VERIFIED
TECHNICAL SMOKE PASS
LIVE/REAL ACTIVATION PARTIAL
USER QUALIFICATION NOT STARTED

La limite partielle porte sur l'outil web hébergé, non admis, et sur l'identité Cursor du poste, non qualifiée comme dédiée. Les autres capacités LIVE/REAL existantes sont configurées et n'ont pas été exercées.
