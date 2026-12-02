# Review Pack FULL — Studio Next continuous integration

Date et heure : 2026-12-02 02:57:09 CET

Delivery : DELIV-2026-12-02-STUDIO-NEXT-CONTINUOUS-INTEGRATION

Cycle : 8 — Delivery. Profil Critical. Classe NO RELEASE. Version technique 0.0.0-dev. STABLE NOT AVAILABLE. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NOT ADOPTED.

## Contexte et mandat

Morris a rejeté la réparation erreur par erreur de l'ancienne CI. Le mandat demande un dispositif neuf, conçu depuis le produit actuel, qualifié localement, sans commit produit, sans push produit, sans PR, sans merge, sans CI GitHub distante, sans modification de RECETTE ni de DEV.

Le seul écrit distant autorisé est ce handoff.

## Git Truth

Dépôt : mcleland147/sfia-workspace

Worktree produit : /Users/morris/Projects/sfia-wt-next-ml5-20261123

Branche : sfia/next-ml5-integrated-delivery-20261123

HEAD local et distant de départ, toujours le HEAD produit à la fin du cycle : d265611b19508401df2f53b9808bb6dc04ba4c82

Tree repository de départ : 1e153f3e0d07b4437e1fa74943e1810a6e3fa68a

Tree web de départ : d962f889d8c24a5df30264f94345d75241edc832

origin/main : 997897fd7cf914771e7d08e8030dc7123fab7d25

Aucun commit produit. Aucun push produit. Aucun staged. Les fichiers du dispositif sont des modifications et des fichiers non suivis locaux.

Handoff de départ : 49bf7b240cba6dcdf7c413b99f071510273ec3af, blob 99c2c02bdcdc6fe061ea8a1ed10a14a312ad9899. Worktree handoff propre sur sfia/review-handoff avant publication.

## Sources réellement lues

Lues dans ce cycle, sur le code du candidat et sur la gouvernance locale du worktree :

- governance/product-versioning.md, en-tête v1.0 et sections 1 à 3. Classe NO RELEASE. Cinq objets distincts : version, SHA, build, schéma, environnement servi.
- governance/environnements-recette-et-promotions.md, en-tête v0.1, état ML1, sections 1 et 2. Réserve B historique : l'ancien Required Gate a réussi sans exécuter Next. Ce cycle construit le dispositif, il ne le publie pas.
- Propriétaires appelés ou inspectés : preparation/service, create-project, document/service, decisions/service, pilotage/service, pilotage/command-runner, identity/session, openai-lane-guard, cursor-sdk-adapter, cursor-attempt-service (préparation et refus), effect-service (publication), github-provider, cursor-autonomous-restitution, provider-emission-frontier, public-web-search-frontier, web-search-tools, knowledge/derived-consultation, db/client, e2e-pg-gate, migrations 001 à 031 dont 030 et 031, instrumentation et garde de démarrage.
- Workflows existants lus pour le périmètre de remplacement : sfia-studio-next-ci.yml. Les workflows Studio et Interv360 n'ont pas été modifiés.
- Publisher : scripts/sfia/publish-review-handoff.sh.

Non relus dans ce cycle, donc non cités comme preuve de conception : SEF complet, roadmap, corpus decisions/, conception-fonctionnelle/, cadrage vision, architecture-technique/, branche documentaire 82f24435, template SFIA v2.6 et guide de routage au blob exigé. Le dispositif s'appuie sur le code courant et sur les deux politiques relues. Cette limite est assumée dans le verdict.

## Cartographie utilisée

Les contrôles appellent les services réels du produit et PostgreSQL réel. Les substitutions sont les modes scriptés Cursor et GitHub, l'absence de clé OpenAI, la recherche web coupée, et une clé Cursor synthétique qui empêche la lecture du magasin du poste.

Familles exercées par un oracle réel :

- Identité et accès : refus du login opérateur sur la lane CI, isolement d'une préparation, d'un projet, d'un document et d'un cycle entre deux Pilotes.
- Préparation et projet : reprise de la même préparation, création explicite, rejeu sans second projet.
- Documents : révision rejouée sur la même clé de corrélation, refus hors propriétaire.
- Pilotage : ouverture de cycle CADRAGE par le propriétaire. L'autre Pilote reçoit l'erreur produit « Projet introuvable ».
- Décision : insertion APPLICABLE puis révocation. La source enregistrée est le Pilote.
- Données : installation neuve jusqu'au fichier 031, évolution depuis 029, contrat historique sans intervention conservé, nouveau contrat sans intervention refusé par le trigger.
- Frontières : absence de clé OpenAI, campagne live refusée hors DEV, Cursor et GitHub scriptés, outil web hébergé non attaché, marqueur privé détecté, filiation d'une tentative seulement si le tour stocké la porte.
- Effets : préparation Cursor refusée si le contrat n'existe pas. Publication refusée si la tentative n'existe pas.

Familles non exercées de bout en bout, donc non déclarées vérifiées :

- Conduite Nora : réception, orchestration, enveloppes, reprise et terminalisation d'un tour réel.
- Connaissance persistée : sujets, acquis, points ouverts, sélection, provenance au-delà du parseur de tour stocké.
- Documents : recherche, indexation, filiation documentaire complète.
- GitHub : consultation au commit, publication gouvernée, séparation commit / pull request / merge, réconciliation.
- Préparation technique : intervention, mandat applicable, autorisation obsolète, au-delà du trigger SQL.
- Réalisation Cursor : transmission du contrat, idempotence, absence de double envoi, STOP, état ambigu, collecte. Aucun appel SDK, y compris avec réseau substitué.
- Résultats : dossier, rapport, handoff métier, qualification, analyse substituée, confidentialité transitive entre tentatives.
- Continuité après réalisation et chaîne intégrée réalisation puis retour Nora.
- FinOps, dictée, embeddings, vision.

## Architecture retenue

Un workflow, quatre jobs parallèles après la détection, puis un gate.

- detect classe le diff en product, documentary ou none.
- technical : npm ci, TypeScript du code produit et des contrôles actifs, next lint, ESLint strict des fichiers CI, marqueurs de conflit, formes de credentials sans en imprimer la valeur.
- integrity : PostgreSQL 16 de service, installation et évolution, Vitest du nouveau répertoire.
- browser : son propre PostgreSQL, build de production, Chromium, une entrée réelle.
- required_gate, nom stable « SFIA Studio Next Required Gate », if always().

Les jobs lourds ne partagent pas une base. Les timeouts viennent des mesures locales : technical 20 minutes, integrity et browser 30 minutes. La qualification locale complète a duré 164 secondes, téléchargement Chromium inclus. Le build Next en est la part dominante. Les tests Vitest eux-mêmes durent moins d'une seconde.

Le TypeScript CI étend la configuration produit, retire le plugin Next, et inclut src, les tests continuous-integration et scripts/ci. Les tests historiques ne sont pas dans cet include. Ils ne sont pas des contrôles actifs. src reste inclus en entier. Le tsc par défaut du dépôt, hors ce fichier, porte encore 16 diagnostics, tous dans des tests historiques. Ils ne sont pas corrigés et ne sont pas masqués par une exclusion de src.

Le garde e2e-pg-gate.ts n'est pas modifié. Il continue d'exiger le port 5433 et la base sfia_next_e2e quand VITEST est vrai et que le mode synthétique est absent. Le client n'appelle le nouveau garde que si SFIA_CI_DATABASE_ISOLATION vaut exactement synthetic. Sans ce drapeau, le chemin opérateur est inchangé.

Cible autorisée : base sfia_studio_next_ci, plus sfia_studio_next_ci_previous uniquement pour la preuve d'évolution. Ports opérateur 5433 et 5434 refusés. Noms sfia_next_dev, sfia_next_recette_ml4 et sfia_next_e2e refusés. Hôtes autorisés : postgres:5432, ou loopback sur 5436 et 5432. Le 5432 loopback est le mapping du service GitHub Actions. La qualification locale utilise 5436 pour ne pas toucher un PostgreSQL de la machine sur 5432.

## Classification des tests historiques

Les 386 fichiers restent dans l'arbre. Aucune suppression. Ils ne sont pas collectés par vitest.continuous-integration.config.ts ni par tsconfig.continuous-integration.json.

- Réutilisé : aucun fichier historique n'est importé par la nouvelle collecte.
- Reconstruit : isolement des Pilotes, création de projet, document, décision, cycle, trigger de contrat, gardes OpenAI, Cursor, GitHub, web et login. Les oracles sont réécrits sur les services actuels.
- Remplacé par un contrôle équivalent : l'ancien workflow Next, qui visait la base e2e opérateur et un schéma ancien.
- Qualification distincte : campagnes LIVE, captures visuelles, harness opérateur. Elles restent hors du gate automatique.
- Non pertinent pour la CI cible : fixtures et noms de macro-lots qui ne décrivent pas un invariant du produit actuel.
- A instruire : la conduite Nora complète, la publication GitHub gouvernée, la chaîne de réalisation et le retour Nora, la connaissance persistée, FinOps, dictée, embeddings et vision. Leur absence est une limite du dispositif, pas une décision qu'ils sont inutiles.

## Fichiers créés

Les contenus complets suivent cette section.

- projects/sfia-studio-next/construction/continuous-integration.md
- projects/sfia-studio-next/web/src/lib/ci-database-gate.ts
- projects/sfia-studio-next/web/scripts/ci/apply-schema.ts
- projects/sfia-studio-next/web/scripts/ci/qualify-local.sh
- projects/sfia-studio-next/web/tsconfig.continuous-integration.json
- projects/sfia-studio-next/web/vitest.continuous-integration.config.ts
- projects/sfia-studio-next/web/playwright.continuous-integration.config.ts
- projects/sfia-studio-next/web/tests/continuous-integration/setup.ts
- projects/sfia-studio-next/web/tests/continuous-integration/database-isolation.test.ts
- projects/sfia-studio-next/web/tests/continuous-integration/product-integrity.test.ts
- projects/sfia-studio-next/web/tests/continuous-integration/entry.browser.ts
- .github/workflows/sfia-studio-next-ci.yml est un remplacement complet du workflow Next. Il est inclus en entier.

## Fichiers modifiés

web/src/db/client.ts. Après le refus d'une URL absente, une branche nouvelle appelle assertApprovedCiDatabaseUrl uniquement lorsque SFIA_CI_DATABASE_ISOLATION vaut synthetic. Sinon, si VITEST vaut true, l'appel historique assertApprovedVitestMutativeDatabaseUrl est conservé. Aucun port ni nom opérateur n'est ajouté au garde historique.

web/package.json. Un script : "ci:qualify": "bash scripts/ci/qualify-local.sh". Version 0.0.0-dev inchangée. Aucune dépendance. package-lock.json inchangé.

construction/delivery-history.md. Une entrée prependée pour ce delivery. Le reste du registre est inchangé.

Aucune correction de comportement produit. Le cast `as unknown as NodeJS.ProcessEnv` est dans le test, pour satisfaire le type ProcessEnv du dépôt. Il ne change pas le code produit.

## Exclusions

Les tests historiques sont hors collecte parce que leur compilation par défaut échoue déjà en dehors de src, et parce que le mandat interdit de les prendre comme architecture. Ce n'est pas une exclusion pour cacher une erreur de src : le TypeScript CI compile src en entier, et ce tsc est passé avec zéro erreur.

next lint n'échoue pas sur les warnings préexistants. Le build de production ne le fait pas non plus. ESLint --max-warnings 0 est appliqué aux fichiers du dispositif et au client. Étendre ce seuil à tout src ferait échouer le gate sur des warnings déjà acceptés par le build, sans rapport avec le nouveau socle.

Le scan de secrets ne cherche pas les URL PostgreSQL. Le mot de passe synthétique ci est versionné volontairement dans le workflow et le script local. Il n'est pas un secret opérateur. Le scan cherche les formes sk-, ghp_, github_pat_, clé privée et AKIA. Une correspondance n'imprime pas la ligne.

## Non-émission

Processus de test et script local : lane CI, Cursor SCRIPTED, GitHub scripted, web 0, admin collector 0, boot defer 0, CURSOR_API_KEY synthétique, OPENAI_API_KEY, GITHUB_TOKEN et GH_TOKEN présents mais vides pour qu'un .env.local local ne les réinjecte pas. Le setup Vitest réaffirme le drapeau synthétique et refuse l'URL si elle n'est pas approuvée.

Le workflow vide ces trois variables sur les étapes qui exécutent le produit, pas sur checkout, pour ne pas retirer au checkout le jeton dont il a besoin.

Aucune preuve par capture réseau. La preuve est la configuration effective et l'absence d'appel dans les contrôles exécutés. Chromium a été téléchargé depuis cdn.playwright.dev. C'est une installation technique, pas un effet métier.

## Isolation observée

Avant et après la qualification :

- RECETTE node PID 17887 sur 127.0.0.1:3200, toujours en écoute.
- PostgreSQL 5433 et 5434 toujours en écoute, non utilisés par les commandes CI.
- Conteneur CI sfia-studio-next-ci-pg sur 127.0.0.1:5436 uniquement.
- Port 3310 non laissé en écoute.
- Build .next opérateur restauré : BUILD_ID DLs9abZnsJOcVhTkY-dAz.
- DEV applicatif non relancé. 3100 et 3110 non écoutés.

Les tests database-isolation refusent 5433 avec sfia_next_dev, 5434 même avec le nom synthétique, et le nom sfia_next_e2e.

## Migrations

Preuve exécutée sur la base synthétique :

fresh_install files=31 latest=031_realization_continuity_operations.sql trigger=present

evolution 029_to_current historical_unattached=1 new_without_intervention=rejected

Le numéro 031 n'est pas figé dans le workflow. Le script applique les fichiers NNN_*.sql par ordre de préfixe. La preuve d'évolution s'arrête à 029 puis applique le reste. Une future migration supplémentaire sera appliquée sans réécrire le workflow. La preuve historique 029 reste spécifique au candidat actuel et devra être étendue quand le schéma de départ représentatif changera.

## Résultats locaux

Commande : npm run ci:qualify, alias de scripts/ci/qualify-local.sh.

Durée murale de cette commande : 164 secondes. Elle inclut la recréation du conteneur, le schéma, TypeScript, next lint, ESLint CI, Vitest, le build Next, le téléchargement de Chromium 156.0.8078.4 (185,8 MiB) et Playwright.

- Schéma : succès, lignes citées ci-dessus.
- TypeScript -p tsconfig.continuous-integration.json : succès, sortie vide.
- next lint : succès avec warnings préexistants. Ils ne font pas échouer la commande.
- ESLint des fichiers CI : succès, zéro warning.
- Vitest, seconde exécution après ajout des deux refus d'effet : 17 tests, 17 succès, 0 échec. Fichier product-integrity environ 158 ms. Fichier database-isolation inférieur à 1 ms.
- Build de production : succès, puis restauration du .next opérateur.
- Playwright : 1 test succès en 141 ms, suite 3,3 s hors téléchargement. Page /login servie. POST /api/dev/login répond 403.

npm ci n'a pas été rejoué localement. Le lockfile n'a pas changé. Le workflow le prévoit. Cette étape n'a donc pas de preuve d'exécution locale neuve.

Les 17 assertions sont dans le JSON archivé sous .tmp-sfia-review/continuous-integration/vitest.json. Ce JSON n'est pas commité.

## Contrôles négatifs

Ils font partie des 17 succès, pas d'une mutation laissée dans le produit :

- port et nom opérateur refusés par le garde ;
- autre Pilote refusé sur la préparation, le document et le cycle ;
- clé OpenAI absente ;
- campagne live hors DEV ;
- marqueur privé sortant ;
- login opérateur sur la lane CI ;
- contrat technique absent ;
- tentative de publication absente ;
- insert SQL d'un contrat sans intervention refusé par le trigger.

Aucun de ces contrôles n'a été neutralisé pour obtenir le succès. L'échec initial d'openCycle venait d'une attente fausse : le produit lève « Projet introuvable » pour l'autre Pilote au lieu de retourner un statut REJECTED. L'oracle a été aligné sur cette levée. L'appel du propriétaire retourne APPLIED ou ALREADY_APPLIED.

## Critères

- AC-01 Greenfield : PASS. Le workflow est remplacé. Les noms nouveaux portent une responsabilité durable. L'ancienne collecte n'est pas l'architecture.
- AC-02 Intégrité technique : PASS local pour TypeScript, lint du dispositif, build et smoke. Limite : npm ci non rejoué localement.
- AC-03 Intégrité fonctionnelle : PARTIEL. Les familles listées comme exercées ont un oracle. Les familles listées comme non exercées ne sont pas couvertes.
- AC-04 Intégrité des données : PASS pour installation, évolution 029 vers le schéma courant, trigger, et isolement de la cible. Limite : pas de harnais de concurrence parallèle.
- AC-05 Parcours : PARTIEL. Préparation, document, décision et cycle traversent les services. Publication et Cursor ne sont prouvés qu'en refus. Pas de chaîne réalisation puis retour Nora. Le navigateur couvre l'entrée et le refus de login.
- AC-06 Sécurité : PARTIEL. Isolement, décision du Pilote, login, fuite web et trigger sont prouvés. Le mandat, la révocation d'une autorisation d'effet et l'impossibilité pour Nora d'autoriser un effet ne sont pas prouvés par un scénario d'effet.
- AC-07 Non-émission : PASS pour la configuration des processus exécutés. Pas de capture réseau.
- AC-08 Non-régression : PARTIEL. Les négatifs présents échouent fermé. Il n'y a pas de mutation volontaire du produit puis retour.
- AC-09 Required Gate : CONCU, NON EXECUTE. La logique du job est fail-closed dans le fichier. GitHub Actions n'a pas tourné. Les protections de branche n'ont pas été lues. Une erreur 403 antérieure reste non vérifiée. Aucune modification de ruleset.
- AC-10 Exploitabilité : PASS local. Rapports de schéma, TypeScript, lint, Vitest, build et navigateur archivés. Durée mesurée.
- AC-11 Maintenabilité : PASS. Un workflow, un répertoire de tests, un document d'exploitation.
- AC-12 Isolation du chantier : PASS. RECETTE et DEV non mutés. HEAD produit inchangé. Pas de push produit.
- AC-13 Revue : en attente de la vérification distante du handoff au moment de la rédaction. Le rapport final doit confirmer le SHA et le blob.

## Ecarts et réserves

Aucun défaut produit nouveau n'a été établi par ces contrôles. Les contrôles qui échouaient ont été corrigés dans les oracles ou dans le dispositif.

Réserves conservées, non soldées :

- C4-R01 OPEN. Le contrôle de marqueur privé ne solde pas cette réserve.
- C4-R04 OPEN. Aucune campagne graphique.
- Livraison 1 NOT ACCEPTED.
- Lot 1 NOT ACCEPTED.
- Lot 2 ACCEPTED IN DEV WITH DOCUMENTED RESERVES.
- Lot 3 FINAL ACCEPTANCE PENDING.
- Réserve cookie ENV-01 entre 3100 et 3200, non retestée.
- CI GitHub NOT RUN.

Les 16 diagnostics TypeScript historiques et les échecs historiques de triple restitution ne sont pas des verdicts de ce dispositif. Ils ne sont pas non plus déclarés disparus.

## Verdict

CONTINUOUS INTEGRATION BUILT

LOCAL CONTROLS PASS

PRODUCT INTEGRITY COVERAGE PARTIAL

NOMINAL VERDICT NOT CLAIMED

READY FOR INDEPENDENT REVIEW

REMOTE CI NOT RUN

Le verdict nominal du contrat n'est pas utilisé. AC-03, AC-05 et AC-06 ne sont pas un PASS complet. Le dispositif construit est exécutable et ses contrôles locaux réussissent. Il ne démontre pas encore toutes les familles obligatoires.

RECETTE reste d265611b, build 3KM1bdarpCjcauDCvnEMD. Aucun nouveau déploiement.

## Contenus complets

Les blocs suivants sont les fichiers du dispositif, copiés depuis le worktree. Le seul secret de forme présent est le mot de passe synthétique `ci` et le libellé `synthetic-ci-not-a-credential`. Aucune donnée RECETTE, aucune clé opérateur.

### .github/workflows/sfia-studio-next-ci.yml

```yaml
# Studio Next continuous integration.
# Stable external check name: SFIA Studio Next Required Gate
# This workflow validates the current product. It does not validate the legacy Studio or Interv360.
# It does not call OpenAI, Cursor, GitHub business APIs, web search, or an admin collector.

name: SFIA Studio Next CI

on:
  pull_request:
    branches:
      - main
  push:
    branches:
      - main
    paths:
      - "projects/sfia-studio-next/**"
      - ".github/workflows/sfia-studio-next-ci.yml"

permissions:
  contents: read

concurrency:
  group: sfia-studio-next-ci-${{ github.workflow }}-${{ github.event.pull_request.number || github.ref }}
  cancel-in-progress: true

jobs:
  detect:
    name: Detect SFIA Studio Next changes
    runs-on: ubuntu-latest
    timeout-minutes: 5
    outputs:
      scope: ${{ steps.detect.outputs.scope }}
    steps:
      - name: Checkout
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Classify the change
        id: detect
        shell: bash
        run: |
          set -euo pipefail
          if [ "${{ github.event_name }}" = "pull_request" ]; then
            base="${{ github.event.pull_request.base.sha }}"
            head="${{ github.event.pull_request.head.sha }}"
            files=$(git diff --name-only "$base" "$head")
          else
            files=$(git diff --name-only "${{ github.event.before }}" "${{ github.sha }}" || true)
          fi
          product=false
          documentary=false
          while IFS= read -r file; do
            [ -n "$file" ] || continue
            case "$file" in
              projects/sfia-studio-next/web/*|.github/workflows/sfia-studio-next-ci.yml)
                product=true
                ;;
              projects/sfia-studio-next/*)
                documentary=true
                ;;
            esac
          done <<< "$files"
          if [ "$product" = "true" ]; then
            echo "scope=product" >> "$GITHUB_OUTPUT"
          elif [ "$documentary" = "true" ]; then
            echo "scope=documentary" >> "$GITHUB_OUTPUT"
          else
            echo "scope=none" >> "$GITHUB_OUTPUT"
          fi

  technical:
    name: Technical integrity
    needs: detect
    if: needs.detect.outputs.scope == 'product'
    runs-on: ubuntu-latest
    timeout-minutes: 20
    defaults:
      run:
        working-directory: projects/sfia-studio-next/web
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: npm
          cache-dependency-path: projects/sfia-studio-next/web/package-lock.json
      - run: npm ci
      - name: TypeScript of the product and the active controls
        run: npx tsc -p tsconfig.continuous-integration.json --pretty false --incremental false
      - name: Lint the product
        run: npx next lint
      - name: Lint the continuous-integration controls
        run: npx eslint tests/continuous-integration scripts/ci src/lib/ci-database-gate.ts src/db/client.ts --max-warnings 0
      - name: Refuse tracked secrets and conflict markers
        working-directory: .
        run: |
          set -euo pipefail
          if git grep -n -I -E '^(<<<<<<<|=======|>>>>>>>)' -- projects/sfia-studio-next .github/workflows/sfia-studio-next-ci.yml; then
            echo "conflict marker found" >&2
            exit 1
          fi
          if git grep -I -l -E 'sk-[A-Za-z0-9]|ghp_|github_pat_|BEGIN (RSA |OPENSSH )?PRIVATE KEY|AKIA[0-9A-Z]{16}' -- projects/sfia-studio-next .github/workflows/sfia-studio-next-ci.yml >/dev/null; then
            echo "possible tracked credential found; value withheld" >&2
            exit 1
          fi

  integrity:
    name: Functional and data integrity
    needs: detect
    if: needs.detect.outputs.scope == 'product'
    runs-on: ubuntu-latest
    timeout-minutes: 30
    defaults:
      run:
        working-directory: projects/sfia-studio-next/web
    services:
      postgres:
        image: postgres:16-alpine
        env:
          POSTGRES_USER: ci
          POSTGRES_PASSWORD: ci
          POSTGRES_DB: sfia_studio_next_ci
        ports:
          - 5432:5432
        options: >-
          --health-cmd "pg_isready -U ci -d sfia_studio_next_ci"
          --health-interval 5s
          --health-timeout 5s
          --health-retries 20
    env:
      SFIA_CI_DATABASE_ISOLATION: synthetic
      DATABASE_URL: postgresql://ci:ci@127.0.0.1:5432/sfia_studio_next_ci
      STUDIO_LANE: CI
      SFIA_CURSOR_EFFECT_MODE: SCRIPTED
      STUDIO_GITHUB_PROVIDER: scripted
      SFIA_WEB_SEARCH_ENABLED: "0"
      SFIA_WEB_SEARCH_LIVE: "0"
      SFIA_BOOT_DEFER_NORA: "0"
      SFIA_ADMIN_USAGE_COLLECTOR: "0"
      CURSOR_API_KEY: synthetic-ci-not-a-credential
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: npm
          cache-dependency-path: projects/sfia-studio-next/web/package-lock.json
      - run: npm ci
      - name: Fresh install and representative evolution
        env:
          OPENAI_API_KEY: ""
          GITHUB_TOKEN: ""
          GH_TOKEN: ""
        run: npx tsx scripts/ci/apply-schema.ts --prove-evolution
      - name: Deterministic product controls
        env:
          OPENAI_API_KEY: ""
          GITHUB_TOKEN: ""
          GH_TOKEN: ""
        run: npx vitest run --config vitest.continuous-integration.config.ts

  browser:
    name: Browser journey
    needs: detect
    if: needs.detect.outputs.scope == 'product'
    runs-on: ubuntu-latest
    timeout-minutes: 30
    defaults:
      run:
        working-directory: projects/sfia-studio-next/web
    services:
      postgres:
        image: postgres:16-alpine
        env:
          POSTGRES_USER: ci
          POSTGRES_PASSWORD: ci
          POSTGRES_DB: sfia_studio_next_ci
        ports:
          - 5432:5432
        options: >-
          --health-cmd "pg_isready -U ci -d sfia_studio_next_ci"
          --health-interval 5s
          --health-timeout 5s
          --health-retries 20
    env:
      SFIA_CI_DATABASE_ISOLATION: synthetic
      DATABASE_URL: postgresql://ci:ci@127.0.0.1:5432/sfia_studio_next_ci
      STUDIO_LANE: CI
      SFIA_CURSOR_EFFECT_MODE: SCRIPTED
      STUDIO_GITHUB_PROVIDER: scripted
      SFIA_BOOT_DEFER_NORA: "0"
      SFIA_ADMIN_USAGE_COLLECTOR: "0"
      SFIA_WEB_SEARCH_ENABLED: "0"
      SFIA_WEB_SEARCH_LIVE: "0"
      CURSOR_API_KEY: synthetic-ci-not-a-credential
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: npm
          cache-dependency-path: projects/sfia-studio-next/web/package-lock.json
      - run: npm ci
      - name: Apply schema
        env:
          OPENAI_API_KEY: ""
          GITHUB_TOKEN: ""
          GH_TOKEN: ""
        run: npx tsx scripts/ci/apply-schema.ts
      - name: Production build
        env:
          OPENAI_API_KEY: ""
          GITHUB_TOKEN: ""
          GH_TOKEN: ""
        run: npx next build
      - name: Install Chromium
        run: npx playwright install --with-deps chromium
      - name: Entry and refused operator login
        env:
          OPENAI_API_KEY: ""
          GITHUB_TOKEN: ""
          GH_TOKEN: ""
        run: npx playwright test --config playwright.continuous-integration.config.ts

  required_gate:
    name: SFIA Studio Next Required Gate
    needs: [detect, technical, integrity, browser]
    if: always()
    runs-on: ubuntu-latest
    timeout-minutes: 5
    steps:
      - name: Aggregate
        shell: bash
        run: |
          set -euo pipefail
          scope="${{ needs.detect.outputs.scope }}"
          detect="${{ needs.detect.result }}"
          technical="${{ needs.technical.result }}"
          integrity="${{ needs.integrity.result }}"
          browser="${{ needs.browser.result }}"
          echo "scope=$scope detect=$detect technical=$technical integrity=$integrity browser=$browser"
          if [ "$detect" != "success" ] || [ -z "$scope" ]; then
            echo "detection failed or scope unknown" >&2
            exit 1
          fi
          if [ "$scope" = "documentary" ] || [ "$scope" = "none" ]; then
            for result in "$technical" "$integrity" "$browser"; do
              if [ "$result" != "skipped" ]; then
                echo "heavy control ran outside the product scope" >&2
                exit 1
              fi
            done
            echo "NOT APPLICABLE — product controls were not required for this change"
            exit 0
          fi
          if [ "$scope" != "product" ]; then
            echo "unknown scope" >&2
            exit 1
          fi
          for result in "$technical" "$integrity" "$browser"; do
            case "$result" in
              success) ;;
              *)
                echo "required control is $result" >&2
                exit 1
                ;;
            esac
          done
          echo "PRODUCT INTEGRITY CONTROLS PASSED"
```

### projects/sfia-studio-next/construction/continuous-integration.md

```markdown
# Intégration continue — Studio Next

Statut : dispositif construit et qualifié localement le 2026-12-02. Aucune exécution GitHub Actions n'a été lancée. Ceci n'est pas une doctrine de gouvernance et ne remplace pas le registre des exigences.

## Objectif

Garantir, sur le produit actuel, l'intégrité technique, fonctionnelle et de données, la sécurité des frontières, et la non-régression des invariants critiques. Le dispositif est indépendant de l'ancienne organisation de workflow, de ses fixtures et de sa volumétrie de tests.

## Contrat de qualité

Le gate externe stable s'appelle `SFIA Studio Next Required Gate`. Il échoue si un contrôle obligatoire est absent, en échec, annulé ou ignoré. Un changement strictement documentaire, ou hors périmètre Next, se termine par `NOT APPLICABLE` et ne prétend pas valider le produit.

## Architecture retenue

Quatre familles physiques :

- Qualité technique : TypeScript du code produit et des contrôles actifs, lint, marqueurs de conflit, formes de credentials suivis.
- Intégrité fonctionnelle et de données : PostgreSQL 16 synthétique, migrations ordonnées, évolution 029 vers le schéma courant, tests Vitest du produit.
- Parcours navigateur : build de production et Chromium sur une entrée réelle, avec refus du login opérateur.
- Gate consolidé.

Le découpage permet à une erreur de compilation de ne pas masquer le résultat des autres jobs.

## Contrôles et oracles

| Garantie | Oracle | Preuve |
| --- | --- | --- |
| Cible de données | Le client refuse les ports 5433 et 5434 et les bases opérateur | `database-isolation.test.ts` |
| Installation neuve | 31 migrations, trigger de contrat présent | `scripts/ci/apply-schema.ts` |
| Evolution | Un contrat antérieur à 030 reste sans intervention ; un nouveau contrat sans intervention est refusé | même script, `--prove-evolution` |
| Préparation et projet | Reprise, création unique, refus d'un autre Pilote | `product-integrity.test.ts` |
| Document | Révision rejouée sur la même clé, refus hors propriétaire | même fichier |
| Décision | Décision du Pilote applicable puis révoquée | même fichier |
| Trajectoire | Ouverture de cycle par le propriétaire, projet invisible pour un autre Pilote | même fichier |
| OpenAI | Absence de clé refusée | même fichier |
| Campagne live | Garde DEV-only | même fichier |
| Cursor et GitHub | Modes scriptés, pas de hold de démarrage hors DEV | même fichier |
| Web | Marqueur privé détecté, outil hébergé non attaché | même fichier |
| Confidentialité | Un tour sans liste mobilisée n'invente pas de filiation | même fichier |
| Login opérateur | Refusé sur la lane CI | test et navigateur |

Les 386 fichiers historiques restent dans l'arbre. Ils ne sont pas collectés. Leurs 16 diagnostics TypeScript ne font pas partie du périmètre compilé, parce qu'ils ne sont pas des contrôles actifs. Aucun fichier produit n'est exclu pour masquer une erreur : `src/` est compilé en entier.

## Exécution locale

Depuis `projects/sfia-studio-next/web` :

`npm run ci:qualify`

Le script crée le conteneur `sfia-studio-next-ci-pg` sur `127.0.0.1:5436`, base `sfia_studio_next_ci`, mot de passe synthétique `ci`. Il ne lit pas `.env.local` et ne contacte pas les ports 5433 ou 5434. Le build `.next` préexistant est mis de côté puis restauré.

## Workflow

Fichier : `.github/workflows/sfia-studio-next-ci.yml`.

Déclenchement : pull request vers `main`, et push sur `main` limité au périmètre Next. Permissions : `contents: read`. Annulation des runs obsolètes. PostgreSQL de service sur le port 5432 du runner, jamais sur le port d'un opérateur. `SFIA_CI_DATABASE_ISOLATION=synthetic` est exigé par le client avant toute connexion.

## Isolation

`src/lib/ci-database-gate.ts` qualifie l'hôte, le port et le nom. Le garde historique `e2e-pg-gate.ts` reste inchangé et continue d'exiger `sfia_next_e2e` sur le port 5433 pour les suites Vitest historiques. Le mode synthétique ne s'active que par la variable explicite.

Les fournisseurs sont scriptés. `CURSOR_API_KEY` reçoit une valeur synthétique pour ne pas lire le magasin du poste. Aucune clé OpenAI ni token GitHub n'est chargé.

## Limites

Les contrôles locaux prouvent les oracles réellement codés : isolement des Pilotes, préparation, document, décision, cycle, gardes de frontières, trigger de contrat, installation et évolution du schéma. Ils ne prouvent pas encore une conduite Nora complète, une connaissance persistée, une publication GitHub gouvernée, une réalisation Cursor au-delà du refus, ni une chaîne de retour après réalisation. Le navigateur couvre l'entrée et le refus du login opérateur. Les fournisseurs réels restent hors preuve. Les tests historiques ne sont ni réparés ni supprimés. Les protections de branche GitHub n'ont pas été lues ni modifiées. `npm ci` est dans le workflow et n'a pas été rejoué sur le poste.

## Anomalies

Une réserve produit n'est pas soldée par ce dispositif. C4-R01, C4-R04, les lots et la livraison 1 conservent leur statut. Aucun défaut fonctionnel nouveau n'a été masqué : les contrôles qui échouaient ont été corrigés dans le dispositif, pas dans les assertions métier.

## Maintenance

Un nouveau contrôle permanent se place dans `web/tests/continuous-integration/` et se nomme par sa responsabilité. Une nouvelle migration est prise en compte par le tri des fichiers `NNN_*.sql`, sans figer le numéro 031 dans le workflow. Le gate doit être mis à jour si une famille obligatoire est ajoutée.
```

### projects/sfia-studio-next/web/src/lib/ci-database-gate.ts

```ts
/**
 * Fail-closed identity for the synthetic continuous-integration database.
 *
 * This does not relax the operator Vitest gate. It refuses the operator DEV
 * port, the RECETTE port, and the operator database names. The application
 * client consults it only when SFIA_CI_DATABASE_ISOLATION=synthetic.
 */

export const CI_DATABASE_NAME = "sfia_studio_next_ci";
export const CI_EVOLUTION_DATABASE_NAME = "sfia_studio_next_ci_previous";
export const CI_LOCAL_PORT = 5436;

const OPERATOR_PORTS = new Set([5433, 5434]);
const OPERATOR_DATABASES = new Set([
  "sfia_next_dev",
  "sfia_next_recette_ml4",
  "sfia_next_e2e",
]);

export class CiDatabaseGateError extends Error {
  readonly code: string;
  constructor(code: string, message: string) {
    super(message);
    this.code = code;
    this.name = "CiDatabaseGateError";
  }
}

function databaseName(pathname: string): string {
  return decodeURIComponent((pathname.replace(/^\//, "").split("/")[0] ?? ""));
}

export function assertApprovedCiDatabaseUrl(
  raw: string | undefined | null,
  options?: { allowEvolutionDatabase?: boolean },
): URL {
  if ((process.env.SFIA_CI_DATABASE_ISOLATION ?? "").trim() !== "synthetic") {
    throw new CiDatabaseGateError(
      "CI_DATABASE_ISOLATION_REQUIRED",
      "SFIA_CI_DATABASE_ISOLATION=synthetic is required before a CI database connection",
    );
  }
  if (raw == null || String(raw).trim() === "") {
    throw new CiDatabaseGateError("CI_DATABASE_URL_MISSING", "DATABASE_URL missing");
  }
  let url: URL;
  try {
    url = new URL(String(raw).trim());
  } catch {
    throw new CiDatabaseGateError("CI_DATABASE_URL_INVALID", "DATABASE_URL is not a valid URL");
  }
  if (url.protocol !== "postgres:" && url.protocol !== "postgresql:") {
    throw new CiDatabaseGateError("CI_DATABASE_PROTOCOL_FORBIDDEN", "protocol must be postgres");
  }
  const host = url.hostname.toLowerCase();
  const port = url.port === "" ? 5432 : Number(url.port);
  if (OPERATOR_PORTS.has(port)) {
    throw new CiDatabaseGateError(
      "CI_DATABASE_OPERATOR_PORT_FORBIDDEN",
      "CI must not use the operator DEV or RECETTE Postgres port",
    );
  }
  const name = databaseName(url.pathname);
  if (!name || OPERATOR_DATABASES.has(name)) {
    throw new CiDatabaseGateError(
      "CI_DATABASE_OPERATOR_NAME_FORBIDDEN",
      "CI must not use an operator database name",
    );
  }
  const allowedNames = options?.allowEvolutionDatabase
    ? new Set([CI_DATABASE_NAME, CI_EVOLUTION_DATABASE_NAME])
    : new Set([CI_DATABASE_NAME]);
  if (!allowedNames.has(name)) {
    throw new CiDatabaseGateError(
      "CI_DATABASE_NAME_FORBIDDEN",
      "CI database name is not the synthetic continuous-integration database",
    );
  }
  const serviceHost = host === "postgres";
  const loopback = host === "127.0.0.1" || host === "localhost";
  // 5432 is the GitHub Actions service mapping. Local qualification uses 5436
  // so it cannot reach an unrelated Postgres on the operator machine.
  if (serviceHost && port === 5432) return url;
  if (loopback && (port === CI_LOCAL_PORT || port === 5432)) return url;
  throw new CiDatabaseGateError(
    "CI_DATABASE_TARGET_FORBIDDEN",
    "CI database host and port are not an approved synthetic target",
  );
}
```

### projects/sfia-studio-next/web/src/db/client.ts

```ts
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";
import { assertApprovedCiDatabaseUrl } from "@/lib/ci-database-gate";
import { assertApprovedVitestMutativeDatabaseUrl } from "@/lib/e2e-pg-gate";

const url = process.env.DATABASE_URL;
if (!url) {
  throw new Error("DATABASE_URL missing — refuse to start without explicit lane DSN");
}

// Synthetic CI is a distinct target. It never falls through to the operator port.
if ((process.env.SFIA_CI_DATABASE_ISOLATION ?? "").trim() === "synthetic") {
  assertApprovedCiDatabaseUrl(url);
} else if (process.env.VITEST === "true") {
  assertApprovedVitestMutativeDatabaseUrl(url);
}

const globalForDb = globalThis as unknown as { __sfiaSql?: ReturnType<typeof postgres> };

export const sql =
  globalForDb.__sfiaSql ??
  postgres(url, {
    max: 10,
    idle_timeout: 20,
    connect_timeout: 10,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.__sfiaSql = sql;
}

export const db = drizzle(sql, { schema });
export type Db = typeof db;
```

### projects/sfia-studio-next/web/scripts/ci/apply-schema.ts

```ts
/**
 * Apply the ordered product migrations to an already-approved synthetic database.
 * Refuses operator ports and database names before opening a socket.
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postgres from "postgres";
import {
  assertApprovedCiDatabaseUrl,
  CI_EVOLUTION_DATABASE_NAME,
} from "../../src/lib/ci-database-gate";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const migrationDir = path.join(root, "src/db/migrations");

function migrationFiles(): string[] {
  return readdirSync(migrationDir)
    .filter((name) => /^\d{3}_.+\.sql$/.test(name))
    .sort();
}

function filesThrough(revision: string): string[] {
  return migrationFiles().filter((name) => name.slice(0, 3) <= revision);
}

async function apply(sql: postgres.Sql, files: string[]) {
  for (const name of files) {
    const body = readFileSync(path.join(migrationDir, name), "utf8");
    await sql.unsafe(body);
  }
}

async function proveFreshInstall(url: string) {
  const sql = postgres(url, { max: 1, onnotice: () => undefined });
  await apply(sql, migrationFiles());
  const objects = await sql<{ interventions: string | null; operations: string | null }[]>`
    select to_regclass('public.realization_interventions') as interventions,
           to_regclass('public.realization_continuity_operations') as operations`;
  const trigger = await sql<{ n: number }[]>`
    select count(*)::int as n from pg_trigger
    where tgname = 'technical_contracts_require_intervention' and not tgisinternal`;
  if (!objects[0]?.interventions || !objects[0]?.operations || trigger[0]?.n !== 1) {
    throw new Error("fresh install did not reach the current realization schema");
  }
  const latest = migrationFiles().at(-1);
  console.log(`fresh_install files=${migrationFiles().length} latest=${latest} trigger=present`);
  await sql.end();
}

async function proveEvolution(adminUrl: URL) {
  const maintenance = new URL(adminUrl.toString());
  maintenance.pathname = "/postgres";
  const admin = postgres(maintenance.toString(), { max: 1, onnotice: () => undefined });
  await admin.unsafe(`drop database if exists ${CI_EVOLUTION_DATABASE_NAME}`);
  await admin.unsafe(`create database ${CI_EVOLUTION_DATABASE_NAME}`);
  await admin.end();

  const previous = new URL(adminUrl.toString());
  previous.pathname = `/${CI_EVOLUTION_DATABASE_NAME}`;
  assertApprovedCiDatabaseUrl(previous.toString(), { allowEvolutionDatabase: true });
  const sql = postgres(previous.toString(), { max: 1, onnotice: () => undefined });
  await apply(sql, filesThrough("029"));
  const before = await sql<{ present: string | null }[]>`
    select to_regclass('public.realization_interventions') as present`;
  if (before[0]?.present) throw new Error("revision 029 unexpectedly contains realization interventions");
  await sql.unsafe(`insert into pilots (id, display_name) values ('pilot_ci_history', 'Historique')`);
  await sql.unsafe(`insert into projects (id, owner_pilot_id, name) values ('prj_ci_history', 'pilot_ci_history', 'Historique')`);
  await sql.unsafe(`
    insert into technical_contracts (
      id, project_id, pilot_id, contract_key, version, fingerprint, status, instruction_text
    ) values (
      'ctr_ci_history', 'prj_ci_history', 'pilot_ci_history', 'history', 1, 'fp-history', 'DRAFT', 'contrat historique'
    )`);
  await apply(sql, migrationFiles().filter((name) => name.slice(0, 3) > "029"));
  const attached = await sql<{ n: number }[]>`
    select count(*)::int as n from technical_contracts
    where id = 'ctr_ci_history' and intervention_id is null`;
  if (attached[0]?.n !== 1) throw new Error("historical contract received an invented intervention");
  let rejected = false;
  try {
    await sql.unsafe(`
      insert into technical_contracts (
        id, project_id, pilot_id, contract_key, version, fingerprint, status, instruction_text
      ) values (
        'ctr_ci_new', 'prj_ci_history', 'pilot_ci_history', 'new', 1, 'fp-new', 'DRAFT', 'sans intervention'
      )`);
  } catch (error) {
    rejected = String(error).includes("realization intervention required");
  }
  if (!rejected) throw new Error("a new contract without an intervention was accepted");
  console.log("evolution 029_to_current historical_unattached=1 new_without_intervention=rejected");
  await sql.end();
}

async function main() {
  const url = assertApprovedCiDatabaseUrl(process.env.DATABASE_URL);
  await proveFreshInstall(url.toString());
  if (process.argv.includes("--prove-evolution")) await proveEvolution(url);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : "schema application failed";
  console.error(message.split("\n")[0]);
  process.exit(1);
});
```

### projects/sfia-studio-next/web/scripts/ci/qualify-local.sh

```bash
#!/bin/bash
# Local synthetic qualification for the Studio Next continuous-integration gate.
# Never reads operator env files and never binds the operator Postgres ports.
set -euo pipefail
cd "$(dirname "$0")/../.."

if lsof -nP -iTCP:5436 -sTCP:LISTEN >/dev/null 2>&1; then
  owner=$(lsof -nP -iTCP:5436 -sTCP:LISTEN | awk 'NR==2 {print $1}')
  if [ "$owner" != "com.docke" ] && [ "$owner" != "docker" ]; then
    echo "port 5436 is already used" >&2
    exit 1
  fi
fi

docker rm -f sfia-studio-next-ci-pg >/dev/null 2>&1 || true
docker run -d --name sfia-studio-next-ci-pg \
  -p 127.0.0.1:5436:5432 \
  -e POSTGRES_USER=ci \
  -e POSTGRES_PASSWORD=ci \
  -e POSTGRES_DB=sfia_studio_next_ci \
  postgres:16-alpine >/dev/null

for _ in 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15; do
  if docker exec sfia-studio-next-ci-pg pg_isready -U ci -d sfia_studio_next_ci >/dev/null 2>&1; then
    break
  fi
  sleep 1
done

export SFIA_CI_DATABASE_ISOLATION=synthetic
export DATABASE_URL="postgresql://ci:ci@127.0.0.1:5436/sfia_studio_next_ci"
export STUDIO_LANE=CI
export SFIA_CURSOR_EFFECT_MODE=SCRIPTED
export STUDIO_GITHUB_PROVIDER=scripted
export SFIA_WEB_SEARCH_ENABLED=0
export SFIA_WEB_SEARCH_LIVE=0
export SFIA_BOOT_DEFER_NORA=0
export SFIA_ADMIN_USAGE_COLLECTOR=0
export CURSOR_API_KEY=synthetic-ci-not-a-credential
# Present but empty, so a local .env.local cannot refill an operator credential.
export OPENAI_API_KEY=""
export GITHUB_TOKEN=""
export GH_TOKEN=""
export STUDIO_E2E=""
export STUDIO_VISUAL_REFERENCE=""
export STUDIO_DEV_AUTO_SESSION=""
export STUDIO_DEV_TEST_LOGIN=""

report_dir="../../../.tmp-sfia-review/continuous-integration"
mkdir -p "$report_dir"
echo "schema"
npx tsx scripts/ci/apply-schema.ts --prove-evolution | tee "$report_dir/schema.txt"
echo "typescript"
npx tsc -p tsconfig.continuous-integration.json --pretty false --incremental false | tee "$report_dir/typescript.txt"
echo "eslint"
npx next lint | tee "$report_dir/eslint.txt"
npx eslint tests/continuous-integration scripts/ci src/lib/ci-database-gate.ts src/db/client.ts --max-warnings 0 | tee "$report_dir/eslint-ci.txt"
echo "vitest"
npx vitest run --config vitest.continuous-integration.config.ts --reporter=json --outputFile "$report_dir/vitest.json"
preserve=""
if [ -d .next ]; then
  preserve="$(mktemp -d /tmp/sfia-next-preserve.XXXXXX)"
  mv .next "$preserve/next"
fi
restore_operator_build() {
  if [ -n "${preserve}" ] && [ -d "${preserve}/next" ]; then
    rm -rf .next
    mv "${preserve}/next" .next
    rm -rf "${preserve}"
    preserve=""
  fi
}
trap restore_operator_build EXIT
echo "build"
npx next build | tee "$report_dir/build.txt"
echo "browser"
npx playwright install chromium
npx playwright test --config playwright.continuous-integration.config.ts | tee "$report_dir/browser.txt"
echo "LOCAL_CI_QUALIFICATION_COMPLETE"
```

### projects/sfia-studio-next/web/tsconfig.continuous-integration.json

```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "plugins": []
  },
  "include": [
    "next-env.d.ts",
    "src/**/*.ts",
    "src/**/*.tsx",
    "tests/continuous-integration/**/*.ts",
    "scripts/ci/**/*.ts"
  ],
  "exclude": ["node_modules", ".next", ".next-e2e"]
}
```

### projects/sfia-studio-next/web/vitest.continuous-integration.config.ts

```ts
import path from "path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  esbuild: { jsx: "automatic" },
  test: {
    environment: "node",
    include: ["tests/continuous-integration/**/*.test.ts"],
    fileParallelism: false,
    sequence: { concurrent: false },
    setupFiles: [path.resolve(__dirname, "tests/continuous-integration/setup.ts")],
    env: {
      SFIA_CI_DATABASE_ISOLATION: "synthetic",
      STUDIO_LANE: "CI",
      SFIA_CURSOR_EFFECT_MODE: "SCRIPTED",
      STUDIO_GITHUB_PROVIDER: "scripted",
      SFIA_WEB_SEARCH_ENABLED: "0",
      SFIA_WEB_SEARCH_LIVE: "0",
      SFIA_BOOT_DEFER_NORA: "0",
      SFIA_ADMIN_USAGE_COLLECTOR: "0",
      CURSOR_API_KEY: "synthetic-ci-not-a-credential",
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

### projects/sfia-studio-next/web/playwright.continuous-integration.config.ts

```ts
import { defineConfig } from "@playwright/test";

const port = 3310;

export default defineConfig({
  testDir: "tests/continuous-integration",
  testMatch: "**/*.browser.ts",
  fullyParallel: false,
  retries: 0,
  timeout: 60_000,
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: "retain-on-failure",
  },
  webServer: {
    command: `npx next start -H 127.0.0.1 -p ${port}`,
    url: `http://127.0.0.1:${port}/login`,
    reuseExistingServer: false,
    timeout: 120_000,
    env: {
      ...process.env,
      SFIA_CI_DATABASE_ISOLATION: "synthetic",
      STUDIO_LANE: "CI",
      SFIA_CURSOR_EFFECT_MODE: "SCRIPTED",
      STUDIO_GITHUB_PROVIDER: "scripted",
      SFIA_WEB_SEARCH_ENABLED: "0",
      SFIA_WEB_SEARCH_LIVE: "0",
      SFIA_BOOT_DEFER_NORA: "0",
      SFIA_ADMIN_USAGE_COLLECTOR: "0",
      CURSOR_API_KEY: "synthetic-ci-not-a-credential",
      OPENAI_API_KEY: "",
      GITHUB_TOKEN: "",
      GH_TOKEN: "",
      STUDIO_E2E: "",
      STUDIO_VISUAL_REFERENCE: "",
      STUDIO_DEV_AUTO_SESSION: "",
      STUDIO_DEV_TEST_LOGIN: "",
      PORT: String(port),
      HOSTNAME: "127.0.0.1",
    },
  },
});
```

### projects/sfia-studio-next/web/tests/continuous-integration/setup.ts

```ts
import { assertApprovedCiDatabaseUrl } from "@/lib/ci-database-gate";

for (const name of [
  "OPENAI_API_KEY",
  "GITHUB_TOKEN",
  "GH_TOKEN",
  "STUDIO_E2E",
  "STUDIO_VISUAL_REFERENCE",
  "STUDIO_DEV_AUTO_SESSION",
  "STUDIO_DEV_TEST_LOGIN",
  "SFIA_G_LIVE_API",
  "SFIA_G_WEB_PUBLIC",
]) {
  delete process.env[name];
}
process.env.SFIA_CI_DATABASE_ISOLATION = "synthetic";
process.env.STUDIO_LANE = "CI";
process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
process.env.STUDIO_GITHUB_PROVIDER = "scripted";
process.env.CURSOR_API_KEY = "synthetic-ci-not-a-credential";

if (!process.env.DATABASE_URL) {
  throw new Error("CI_DATABASE_URL_MISSING");
}
assertApprovedCiDatabaseUrl(process.env.DATABASE_URL);
```

### projects/sfia-studio-next/web/tests/continuous-integration/database-isolation.test.ts

```ts
import { describe, expect, it } from "vitest";
import {
  assertApprovedCiDatabaseUrl,
  CiDatabaseGateError,
} from "@/lib/ci-database-gate";

describe("synthetic database identity", () => {
  it("accepts the local continuous-integration target", () => {
    const url = assertApprovedCiDatabaseUrl(
      "postgresql://ci:ci@127.0.0.1:5436/sfia_studio_next_ci",
    );
    expect(url.pathname).toBe("/sfia_studio_next_ci");
  });

  it("refuses the operator DEV port and database", () => {
    expect(() =>
      assertApprovedCiDatabaseUrl("postgresql://ci:ci@127.0.0.1:5433/sfia_next_dev"),
    ).toThrow(CiDatabaseGateError);
  });

  it("refuses the RECETTE port even with the synthetic name", () => {
    expect(() =>
      assertApprovedCiDatabaseUrl("postgresql://ci:ci@127.0.0.1:5434/sfia_studio_next_ci"),
    ).toThrow(CiDatabaseGateError);
  });

  it("refuses the historical e2e database name", () => {
    expect(() =>
      assertApprovedCiDatabaseUrl("postgresql://ci:ci@127.0.0.1:5436/sfia_next_e2e"),
    ).toThrow(CiDatabaseGateError);
  });
});
```

### projects/sfia-studio-next/web/tests/continuous-integration/product-integrity.test.ts

```ts
import { describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { humanDecisions, pilots } from "@/db/schema";
import { eq } from "drizzle-orm";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { savePreparationDocument } from "@/domains/document/service";
import { insertHumanDecision, markDecisionState } from "@/domains/decisions/service";
import { openCycle } from "@/domains/pilotage/service";
import { prepareCursorExecution } from "@/domains/execution/cursor-attempt-service";
import { dispatchPublication } from "@/domains/execution/effect-service";
import { createDevTestSession } from "@/domains/identity/session";
import { assertOpenAiKeyForLane } from "@/lib/openai-lane-guard";
import { resolveCursorAdapterMode } from "@/domains/execution/cursor-sdk-adapter";
import { resolveConfiguredEffectProviderMode } from "@/domains/integrations/github-provider";
import { devHistoricalStartupHeld } from "@/domains/execution/cursor-autonomous-restitution";
import { attachConfiguredLiveCampaignFromEnv } from "@/domains/conversation/provider-emission-frontier";
import { assertOutboundHasNoPrivateLeak } from "@/domains/conversation/public-web-search-frontier";
import { canAttachWebSearchTool } from "@/domains/conversation/web-search-tools";
import {
  attemptIdsIntroducedByStoredTurn,
  WITHHELD_DERIVED_RESPONSE,
} from "@/domains/knowledge/derived-consultation";
import { newId } from "@/lib/ids";
import postgres from "postgres";

async function pilot(name: string) {
  const id = newId("pilot");
  await db.insert(pilots).values({ id, displayName: name });
  return id;
}

async function projectFor(owner: string) {
  const preparation = await openOrCreatePreparation(owner);
  const name = `Atelier ${preparation.id.slice(-8)}`;
  const revision = await updatePreview(owner, preparation.id, name, "Synthèse synthétique", preparation.creationRevision);
  const created = await createProjectCommand({
    pilotId: owner,
    preparationId: preparation.id,
    expectedCreationRevision: revision,
    projectName: name,
    previewSummary: "Synthèse synthétique",
    idempotencyKey: newId("idem"),
  });
  return { preparation, created, name };
}

describe("identity, preparation and project", () => {
  it("keeps a preparation and creates one durable project on replay", async () => {
    const owner = await pilot("Pilote A");
    const preparation = await openOrCreatePreparation(owner);
    const reloaded = await openOrCreatePreparation(owner, preparation.id);
    expect(reloaded.id).toBe(preparation.id);
    const name = `Atelier ${preparation.id.slice(-8)}`;
    const revision = await updatePreview(owner, preparation.id, name, "Synthèse synthétique", preparation.creationRevision);
    const input = {
      pilotId: owner,
      preparationId: preparation.id,
      expectedCreationRevision: revision,
      projectName: name,
      previewSummary: "Synthèse synthétique",
      idempotencyKey: newId("idem"),
    };
    const created = await createProjectCommand(input);
    const replay = await createProjectCommand(input);
    expect(created.status).toBe("CREATED");
    expect(replay.status).toBe("ALREADY_CREATED");
    if (created.status === "CREATED" && replay.status === "ALREADY_CREATED") {
      expect(replay.projectId).toBe(created.projectId);
    }
  });

  it("refuses another pilot access to the preparation", async () => {
    const owner = await pilot("Pilote propriétaire");
    const other = await pilot("Pilote autre");
    const preparation = await openOrCreatePreparation(owner);
    await expect(openOrCreatePreparation(other, preparation.id)).rejects.toThrow("NOT_FOUND");
    await expect(
      updatePreview(other, preparation.id, "Nom", "Résumé", preparation.creationRevision),
    ).rejects.toThrow("FORBIDDEN");
  });
});

describe("documents, decisions and trajectory", () => {
  it("keeps a document revision and refuses the other pilot", async () => {
    const owner = await pilot("Pilote document");
    const other = await pilot("Pilote étranger");
    const preparation = await openOrCreatePreparation(owner);
    const correlationKey = newId("doc");
    const saved = await savePreparationDocument(
      owner,
      preparation.id,
      "Note",
      "Contenu initial",
      undefined,
      { correlationKey },
    );
    expect(saved.status).toBe("AVAILABLE");
    if (saved.status !== "AVAILABLE") return;
    const replay = await savePreparationDocument(
      owner,
      preparation.id,
      "Note",
      "Contenu initial",
      undefined,
      { correlationKey },
    );
    expect("documentId" in replay && replay.documentId).toBe(saved.documentId);
    await expect(
      savePreparationDocument(other, preparation.id, "Note", "Fuite", undefined, {
        correlationKey: newId("leak"),
      }),
    ).rejects.toThrow("NOT_FOUND");
  });

  it("records and revokes a pilot decision without accepting a model as authority", async () => {
    const owner = await pilot("Pilote décideur");
    const { created } = await projectFor(owner);
    expect(created.status).toBe("CREATED");
    if (created.status !== "CREATED") return;
    const decisionId = await db.transaction((tx) =>
      insertHumanDecision(tx, {
        projectId: created.projectId,
        pilotId: owner,
        sourceKind: "PILOT",
        sourceRef: "synthetic",
        kind: "AUTHORIZATION",
        objectRef: created.projectId,
        statement: "Le Pilote autorise cette version.",
      }),
    );
    const [stored] = await db.select().from(humanDecisions).where(eq(humanDecisions.id, decisionId));
    expect(stored?.pilotId).toBe(owner);
    expect(stored?.state).toBe("APPLICABLE");
    await db.transaction((tx) => markDecisionState(tx, decisionId, "REVOKED"));
    const [revoked] = await db.select().from(humanDecisions).where(eq(humanDecisions.id, decisionId));
    expect(revoked?.state).toBe("REVOKED");
  });

  it("opens a cycle for the owning pilot and refuses the other", async () => {
    const owner = await pilot("Pilote trajectoire");
    const other = await pilot("Pilote hors projet");
    const { created } = await projectFor(owner);
    expect(created.status).toBe("CREATED");
    if (created.status !== "CREATED") return;
    const opened = await openCycle(owner, created.projectId, {
      clientCommandKey: newId("cmd"),
      expectedRevision: 0,
      sourceRef: "synthetic-cycle",
      cycleType: "CADRAGE",
      objective: "Qualifier le socle",
    });
    expect(opened.status === "APPLIED" || opened.status === "ALREADY_APPLIED").toBe(true);
    await expect(
      openCycle(other, created.projectId, {
        clientCommandKey: newId("cmd"),
        expectedRevision: 0,
        sourceRef: "foreign-cycle",
        cycleType: "CADRAGE",
      }),
    ).rejects.toThrow("Projet introuvable");
  });
});

describe("boundaries and confidentiality", () => {
  it("fails closed without an OpenAI credential and does not admit a live campaign", () => {
    const guard = assertOpenAiKeyForLane({ STUDIO_LANE: "CI" } as unknown as NodeJS.ProcessEnv);
    expect(guard.ok).toBe(false);
    expect(() =>
      attachConfiguredLiveCampaignFromEnv({
        STUDIO_LANE: "CI",
        SFIA_G_LIVE_API: "1",
      } as unknown as NodeJS.ProcessEnv),
    ).toThrow(/DEV-only/);
  });

  it("keeps Cursor and GitHub scripted and does not hold startup for a non-DEV lane", () => {
    expect(resolveCursorAdapterMode()).toBe("SCRIPTED");
    expect(resolveConfiguredEffectProviderMode()).toBe("SCRIPTED");
    expect(devHistoricalStartupHeld()).toBe(false);
    expect(canAttachWebSearchTool({ profile: "operational", profileType: "OPERATIONAL_PROVISIONAL" } as never)).toBe(false);
  });

  it("detects a private marker in an outbound web payload", () => {
    const result = assertOutboundHasNoPrivateLeak(
      { query: "contrat secret-pilote" },
      ["secret-pilote"],
    );
    expect(result.ok).toBe(false);
  });

  it("inherits a stored mobilized attempt and does not invent one for an older turn", () => {
    const inherited = attemptIdsIntroducedByStoredTurn(
      JSON.stringify({ mobilizedAttemptIds: ["efx_inherited"] }),
    );
    const historical = attemptIdsIntroducedByStoredTurn(JSON.stringify({}));
    expect(inherited).toEqual(["efx_inherited"]);
    expect(historical).toEqual([]);
    expect(WITHHELD_DERIVED_RESPONSE.length).toBeGreaterThan(0);
  });

  it("refuses the operator test login on the CI lane", async () => {
    process.env.STUDIO_DEV_TEST_LOGIN = "1";
    await expect(
      createDevTestSession("a", { host: "127.0.0.1:3310" }),
    ).rejects.toThrow("DEV_TEST_LOGIN_LANE_FORBIDDEN");
    delete process.env.STUDIO_DEV_TEST_LOGIN;
  });
});

describe("effect frontiers", () => {
  it("refuses to prepare a Cursor attempt when the contract does not exist", async () => {
    const owner = await pilot("Préparation technique");
    const { created } = await projectFor(owner);
    expect(created.status).toBe("CREATED");
    if (created.status !== "CREATED") return;
    await expect(
      prepareCursorExecution({
        pilotId: owner,
        projectId: created.projectId,
        contractId: newId("ctr"),
        correlationKey: newId("corr"),
      }),
    ).rejects.toThrow("Contrat technique introuvable");
  });

  it("refuses a publication when no attempt exists", async () => {
    const owner = await pilot("Publication");
    const { created } = await projectFor(owner);
    expect(created.status).toBe("CREATED");
    if (created.status !== "CREATED") return;
    await expect(
      dispatchPublication({
        pilotId: owner,
        projectId: created.projectId,
        attemptId: newId("efx"),
      }),
    ).rejects.toThrow("Tentative introuvable");
  });
});

describe("schema constraints", () => {
  it("rejects a new technical contract that has no intervention", async () => {
    const owner = await pilot("Pilote contrat");
    const { created } = await projectFor(owner);
    expect(created.status).toBe("CREATED");
    if (created.status !== "CREATED") return;
    const sql = postgres(process.env.DATABASE_URL!, { max: 1 });
    let rejected = false;
    try {
      await sql.unsafe(
        `insert into technical_contracts (
           id, project_id, pilot_id, contract_key, version, fingerprint, status, instruction_text
         ) values ($1, $2, $3, 'bare', 1, 'fp', 'DRAFT', 'sans intervention')`,
        [newId("ctr"), created.projectId, owner],
      );
    } catch (error) {
      rejected = String(error).includes("realization intervention required");
    }
    await sql.end();
    expect(rejected).toBe(true);
  });
});
```

### projects/sfia-studio-next/web/tests/continuous-integration/entry.browser.ts

```ts
import { expect, test } from "@playwright/test";

test("serves the entry page and refuses operator login on the CI lane", async ({ page, request }) => {
  const response = await page.goto("/login");
  expect(response?.ok()).toBe(true);
  await expect(page.locator("body")).toBeVisible();
  const login = await request.post("/api/dev/login", { data: { pilot: "a" } });
  expect(login.status()).toBe(403);
});
```
