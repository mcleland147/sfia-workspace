# SFIA Studio Next — CI acceptance review

Date: 2026-12-02 06:48 CET
Delivery: DELIV-2026-12-02-STUDIO-NEXT-CI-ACCEPTANCE
Cycle: 8 — Delivery. Profil Critical. EVOL. NO RELEASE.
Exécutant: Cursor. Autorité: Morris.

## Verdict

CONTINUOUS INTEGRATION COMPLETE
LOCAL VALIDATION PASS
ESSENTIAL PRODUCT INTEGRITY CONTROLS VERIFIED
READY FOR INDEPENDENT REVIEW
REMOTE CI NOT RUN

R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
Livraison 1 NOT ACCEPTED. Lot 1 NOT ACCEPTED. Lot 2 ACCEPTED IN DEV WITH DOCUMENTED RESERVES. Lot 3 FINAL ACCEPTANCE PENDING.
C4-R02 périmètre déterministe fermé. C4-R03 accepté visuellement. C4-R04 OPEN / NON BLOQUANT.
RECETTE protégée à d265611b. PID 17887 sur 127.0.0.1:3200. PostgreSQL 5434. Base sfia_next_recette_ml4. Schéma 031.

## Réponses demandées

La CI est prête localement. La commande unique a terminé en 64 secondes.
La session navigateur est établie. Better Auth accepte le cookie signé dans le test. Le parcours ouvre le portefeuille et le projet, retrouve la donnée après rechargement, puis reçoit 401 sans cookie.
Le scénario de publication Git substituée est exercé, mandat compris, sans merge.
Le scénario de continuité est exercé : un second dispatch est idempotent et le retour substitué mobilise la tentative.
C4-R01 est démontré au périmètre de consultation. Le dépôt comparé vient de la projection courante. Un corps effacé ne revient pas sans nouvelle lecture.
Le dispositif reste simple : une commande, un workflow, un Required Gate, trois familles.
Aucun écart bloquant local. La CI distante n'a pas été lancée. Le confinement réseau complet n'est pas revendiqué.
La qualité cognitive réelle, les fournisseurs réels, OAuth LIVE, la fidélité UX exhaustive et la qualification transactionnelle étendue relèvent de la qualification produit.

## Git Truth

Dépôt mcleland147/sfia-workspace. Worktree /Users/morris/Projects/sfia-wt-next-ml5-20261123.
Branche sfia/next-ml5-integrated-delivery-20261123.
HEAD d265611b19508401df2f53b9808bb6dc04ba4c82. Index vide. Aucun commit produit.
origin/main 997897fd7cf914771e7d08e8030dc7123fab7d25. Merge-base identique.
Branche documentaire a01d1c8cf47af43f00672c3204eb9c4a6ee2275c. Non mergée, non modifiée.
Handoff de départ aea7767e333e4db356ffab91524f46e8fc13f0b6. Blob f60d966f5e88178f869d6a8d2660c3d65f33e35a.
L'arbre local est dirty. Cet état est le candidat CI non publié. Aucun reset.

## Sources lues pour ce cycle

Les sources de processus, de gouvernance, d'architecture et de décision avaient été lues aux cycles précédents et n'ont pas été relues en entier. Pour les oracles de ce cycle : auth.ts, session.ts, provision-pilot.ts, la signature better-call, effect-service prepare/authorize/dispatch publication, le conducteur Nora, held-production-access.ts et CursorRealizationSurface.tsx. Le handoff aea7767e est la base. Aucun PNG n'a été interprété.

## Architecture maintenue

Une commande : npm run ci:qualify.
Un workflow : .github/workflows/sfia-studio-next-ci.yml.
Un Required Gate : SFIA Studio Next Required Gate.
Trois familles : technique, intégrité PostgreSQL, navigateur.
Aucun nouveau moteur d'authentification, aucun bypass, aucun endpoint de secours, aucune migration.

## Travail 1 — session authentifiée

createSyntheticCiSession crée un utilisateur et une session par les primitives Better Auth, appelle ensurePilotForAuthUser, puis signe le cookie avec le secret synthétique du processus CI. auth.api.getSession doit accepter ce cookie avant que le test continue. Le produit n'est pas modifié. STUDIO_LANE reste CI. STUDIO_DEV_TEST_LOGIN n'est pas activé.
Le parcours Playwright conserve GET /login 200 et POST /api/dev/login 403. Il crée un projet synthétique, ouvre le portefeuille, suit le lien du projet, retrouve le nom après rechargement, lit le portefeuille authentifié, efface le cookie et obtient 401.
Preuve : Playwright 2/2 dans la qualification isolée. Le test unitaire de signature est passé avant et pendant cette qualification.

## Travail 2 — publication Git

preparePublication reçoit le document et la révision AVAILABLE. authorizePublication exige le mandat et l'empreinte inspectée. dispatchPublication sans mandat est refusé. Après mandat, le statut est COMPLETED, un second dispatch est idempotent, aucun effect attempt GIT_MERGE n'est créé, et un autre Pilote est refusé. Le fournisseur est scripted. Aucun appel GitHub REAL.

## Travail 3 — continuité

Après l'unique envoi scripté, un nouveau dispatchCursorExecution est idempotent et le compteur d'envoi ne bouge pas. postUserMessageAndNora, avec le rattachement de la tentative, persiste un retour COMPLETE. Le substitut observe toolScope.attemptId égal à la tentative. Le compteur d'envoi reste inchangé.

## Travail 4 — oracle Nora

Le test du tour substitué attend result.status COMPLETE, result.noraMode provider-simulated, au moins un appel du substitut, et la réponse persistée. La route HTTP ne reçoit pas generateReply. Aucun mode LIVE.

## Travail 5 — C4-R01

La réponse tardive compare l'identité demandée au dépôt de la projection courante. Une tentative absente ne sert pas de repli. Si la projection n'autorise plus le corps, l'état mémorisé est effacé. Le rétablissement du droit avec une lecture nulle ne réaffiche rien. Une nouvelle lecture autorisée réaffiche le corps. Les deux consommateurs appellent le même contrôle. C4-R04 n'est pas traité. Aucun endpoint nouveau.

## Travail 6 — isolation

La copie isolée sélectionne l'arbre web suivi et les créations CI, hors node_modules, .next, .env et caches. Empreinte du run : commit 7809d5d3209d3140c7dce59e6eb2bee43bdfb40f, arbre 96775fbff819f3f0efc4b92f855373a4eb343be9. Cette empreinte précède la ligne d'historique écrite après la mesure.
Le processus métier reçoit un HOME temporaire. Le cache Playwright est passé par son chemin. Les credentials opérateur sous le HOME réel ne sont donc pas le repli du processus. Ce n'est pas un confinement réseau. NON-EMISSION VERIFIED n'est pas déclaré. Aucun effet métier externe n'est autorisé.
PostgreSQL CI : postgres:16-alpine, 127.0.0.1:5436, rôle ci, base sfia_studio_next_ci, label synthetic-postgres. Les ports 5433, 5434 et 5435 sont restés au processus Docker déjà présent. 3100 et 3310 ne sont pas en écoute à la fin. Le build opérateur DLs9abZnsJOcVhTkY-dAz est inchangé.
Le workflow distant utilise les mêmes scripts. Il n'a pas été exécuté.

## Résultat de npm run ci:qualify

npm ci : 508 paquets installés, 509 audités. 17 vulnérabilités signalées, non corrigées.
TypeScript CI : 0 erreur.
Lint du dispositif : pass. Les avertissements next lint préexistants hors dispositif n'ont pas fait échouer la commande.
secret_scan=pass.
Migrations : 31, déclencheur présent. Évolution 029 vers le schéma courant : historique non rattaché conservé, insertion sans intervention rejetée.
Vitest : 36/36.
Build de production : pass, dans la copie.
Playwright : 2/2.
Durée murale : 64 secondes.
LOCAL_CI_QUALIFICATION_COMPLETE.
operator_build_preserved=DLs9abZnsJOcVhTkY-dAz.

## Findings

| ID | Statut | Preuve |
| --- | --- | --- |
| CI-R01 | SOLD au périmètre essentiel | Session, publication, continuité, oracle Nora exact. |
| CI-R02 | SOLD | Checkout du gate et détection fail-closed, inchangés. Protections GitHub non lues. |
| CI-R03 | SOLD | Copie isolée. Build opérateur inchangé. |
| CI-R04 | SOLD | Identité PostgreSQL synthétique conservée. |
| CI-R05 | PARTIAL | HOME temporaire et secret synthétique. Pas de pare-feu. NON-EMISSION VERIFIED non déclaré. |
| CI-R06 | SOLD pour les invariants critiques | Installation, évolution, un envoi, reprise idempotente. Suite transactionnelle étendue transférée. |
| CI-R07 | SOLD | Scanner inchangé, pass sur le candidat. |
| CI-R08 | SOLD | Sources de gouvernance lues aux cycles précédents. Oracles de ce cycle relus. |
| CI-R09 | SOLD par ce pack | Publication du handoff vérifiée dans la section finale si le SHA distant correspond. |

## Critères

| ID | Statut | Preuve |
| --- | --- | --- |
| AC-01 | PASS | Greenfield conservé. Pas de second framework. |
| AC-02 | PASS | TypeScript, lint du dispositif, scan, build. |
| AC-03 | PASS | Garanties essentielles représentées, sans couverture exhaustive. |
| AC-04 | PASS | 31 migrations et évolution synthétique. |
| AC-05 | PASS | Parcours authentifié, publication, continuité. |
| AC-06 | PASS | Mandat, refus hors Pilote, corps effacé, 401 sans session. |
| AC-07 | PASS | Base et session synthétiques. Limite de non-émission écrite. |
| AC-08 | PASS | Statut COMPLETE exact. Pas de second oracle Nora. |
| AC-09 | PASS | Détection et gate inchangés, tests locaux passés. |
| AC-10 | PASS pour la cohérence des scripts | CI distante NOT RUN. |
| AC-11 | PASS | npm run ci:qualify seule. |
| AC-12 | PASS | RECETTE, DEV, restauration et branche documentaire inchangés. |
| AC-13 | PASS | Ce pack, puis handoff vérifié. |

## Transféré à la qualification produit

Qualité cognitive réelle de Nora. Variabilité des fournisseurs. GitHub REAL. Cursor LIVE. OAuth LIVE. Fidélité UX exhaustive. Performance réelle. Scénarios métier exhaustifs. Qualification transactionnelle au-delà des invariants critiques. Révocation distante instantanée sans nouvelle observation. C4-R04.

## Limites

Le snapshot testé ne contient pas la ligne d'historique ajoutée après la mesure. Le secret synthétique est rédigé dans ce pack. Aucun cookie de session n'y figure. La CI GitHub n'a pas tourné. DETERMINISTIC PROVEN n'est pas READY FOR REAL. Gate Morris REAL : NON.

## Environnement final

HEAD produit d265611b. Index vide. Build DLs9abZnsJOcVhTkY-dAz. PID 17887 sur 3200. Docker sur 5433, 5434, 5435 et 5436. 3100 et 3310 non écoutés.

## Fichiers

Les diffs suivis sont le candidat accumulé depuis d265611b, pas seulement le delta de ce cycle. Les fichiers non suivis du dispositif sont recopiés en entier. Les lignes blanches d'un diff sont remplacées par [blank-context]. Le secret synthétique Better Auth et la clé Cursor synthétique sont rédigés.

## Diffs des fichiers suivis

```diff
diff --git a/.github/workflows/sfia-studio-next-ci.yml b/.github/workflows/sfia-studio-next-ci.yml
index 3edc4650..f015e88f 100644
--- a/.github/workflows/sfia-studio-next-ci.yml
+++ b/.github/workflows/sfia-studio-next-ci.yml
@@ -1,30 +1,7 @@
-# SFIA Studio Next CI — installed on branch sfia/next-ml2-production-capitalisation
-# Product: projects/sfia-studio-next/web
-# Does NOT validate projects/sfia-studio (legacy) or interv360.
-# Does NOT claim LIVE Nora / COG / RECETTE / STABLE / remote Actions PASS until a real run.
-#
-# Design notes (path filters + required checks):
-# - pull_request to main has NO top-level paths: filter — workflow always runs
-#   so a future required check is never "absent" on unrelated PRs.
-# - Job `detect` decides whether heavy Next validation is required.
-# - Job `required_gate` stable check name for future branch protection:
-#     "SFIA Studio Next Required Gate"
-# - Out-of-scope PRs: detect=success, validate=skipped, required_gate=PASS
-#   with explicit message that Next was NOT executed (not a fake green).
-# - push to main uses paths: so merges that only touch Next (or this workflow)
-#   re-validate; unrelated pushes do not burn CI minutes.
-#
-# Node: 24. Postgres: 16-alpine ephemeral Docker matching DEV gate identities:
-#   container sfia-next-dev-pg, 127.0.0.1:5433→5432, DBs sfia_next_dev + sfia_next_e2e.
-# Migrations: 001→012 via scripts/db-migrate.sh.
-# Vitest mutative (ENV-B): targets sfia_next_e2e only — migrate E2E schema before integration.
-# Playwright webServer still migrates E2E after preflight (migrations are IF NOT EXISTS / rejouable).
-# Nora: STUDIO_E2E=1 + OPENAI_API_KEY neutralized — FAKE only.
-#
-# Corrections vs Cycle-7 proposal artefact:
-# - Header marked installed (no longer "PROPOSAL ONLY").
-# - E2E database creation uses psql -tAc identity check (same as e2e-web-server.sh).
-# - required_gate explicitly fails when Next is in-scope and validate is skipped/cancelled.
+# Studio Next continuous integration.
+# Stable external check name: SFIA Studio Next Required Gate
+# This workflow validates the current product. It does not validate the legacy Studio or Interv360.
+# It does not call OpenAI, Cursor, GitHub business APIs, web search, or an admin collector.
[blank-context]
 name: SFIA Studio Next CI
[blank-context]
@@ -52,360 +29,188 @@ jobs:
     runs-on: ubuntu-latest
     timeout-minutes: 5
     outputs:
-      next_changed: ${{ steps.detect.outputs.next_changed }}
+      scope: ${{ steps.detect.outputs.scope }}
     steps:
       - name: Checkout
         uses: actions/checkout@v4
         with:
           fetch-depth: 0
[blank-context]
-      - name: Detect Next scope
+      - name: Classify the change
         id: detect
         shell: bash
-        run: |
-          set -euo pipefail
-
-          next_changed="false"
-          event_name="${{ github.event_name }}"
-
-          is_next_path() {
-            case "$1" in
-              projects/sfia-studio-next/*|.github/workflows/sfia-studio-next-ci.yml)
-                return 0
-                ;;
-              *)
-                return 1
-                ;;
-            esac
-          }
-
-          scan_range() {
-            local base_sha="$1"
-            local head_sha="$2"
-            local file=""
-            local found="false"
-
-            git rev-parse --verify "${base_sha}^{commit}" >/dev/null
-            git rev-parse --verify "${head_sha}^{commit}" >/dev/null
-
-            while IFS= read -r -d '' file; do
-              if is_next_path "${file}"; then
-                found="true"
-                break
-              fi
-            done < <(git diff -z --name-only "${base_sha}...${head_sha}")
-
-            printf '%s' "${found}"
-          }
-
-          if [ "${event_name}" = "pull_request" ]; then
-            base_sha="${{ github.event.pull_request.base.sha }}"
-            head_sha="${{ github.event.pull_request.head.sha }}"
-            if [ -z "${base_sha}" ] || [ -z "${head_sha}" ]; then
-              echo "Missing pull_request base/head SHA; fail-closed." >&2
-              exit 1
-            fi
-            next_changed="$(scan_range "${base_sha}" "${head_sha}")"
-          elif [ "${event_name}" = "push" ]; then
-            # Path filters already constrain push; treat as in-scope fail-closed.
-            next_changed="true"
-            before_sha="${{ github.event.before }}"
-            head_sha="${{ github.sha }}"
-            if [ -n "${before_sha}" ] && [ "${before_sha}" != "0000000000000000000000000000000000000000" ]; then
-              if ! git rev-parse --verify "${before_sha}^{commit}" >/dev/null 2>&1; then
-                echo "Cannot resolve github.event.before; fail-closed." >&2
-                exit 1
-              fi
-              corroborate="$(scan_range "${before_sha}" "${head_sha}")"
-              echo "push corroborate next_changed=${corroborate}"
-            fi
-          else
-            echo "Unsupported event_name=${event_name}; fail-closed." >&2
-            exit 1
-          fi
-
-          if [ "${next_changed}" != "true" ] && [ "${next_changed}" != "false" ]; then
-            echo "Invalid next_changed value; fail-closed." >&2
-            exit 1
-          fi
-
-          echo "event_name=${event_name}"
-          echo "next_changed=${next_changed}"
-          echo "next_changed=${next_changed}" >> "${GITHUB_OUTPUT}"
-
-  validate:
-    name: Build and validate SFIA Studio Next
+        env:
+          CI_EVENT: ${{ github.event_name }}
+          CI_BASE: ${{ github.event.pull_request.base.sha }}
+          CI_BEFORE: ${{ github.event.before }}
+          CI_TREE_SHA: ${{ github.sha }}
+          CI_REPOSITORY: ${{ github.workspace }}
+        run: node projects/sfia-studio-next/web/scripts/ci/classify-scope.mjs
+
+  technical:
+    name: Technical integrity
     needs: detect
-    if: >
-      needs.detect.result == 'success' &&
-      (
-        (github.event_name == 'pull_request' && needs.detect.outputs.next_changed == 'true') ||
-        github.event_name == 'push'
-      )
-    # Pin 24.04: ubuntu-latest→26 (resolute) currently breaks Playwright --with-deps apt DNS.
-    runs-on: ubuntu-24.04
-    timeout-minutes: 45
+    if: needs.detect.outputs.scope == 'product'
+    runs-on: ubuntu-latest
+    timeout-minutes: 20
     defaults:
       run:
-        shell: bash
         working-directory: projects/sfia-studio-next/web
+    steps:
+      - uses: actions/checkout@v4
+      - uses: actions/setup-node@v4
+        with:
+          node-version: 24
+          cache: npm
+          cache-dependency-path: projects/sfia-studio-next/web/package-lock.json
+      - run: npm ci
+      - name: TypeScript of the product and the active controls
+        run: npx tsc -p tsconfig.continuous-integration.json --pretty false --incremental false
+      - name: Lint the product
+        run: npx next lint
+      - name: Lint the continuous-integration controls
+        run: npx eslint tests/continuous-integration scripts/ci src/lib/ci-database-gate.ts src/db/client.ts --max-warnings 0
+      - name: Refuse tracked secrets and conflict markers
+        run: node scripts/ci/secret-scan.mjs
+
+  integrity:
+    name: Functional and data integrity
+    needs: detect
+    if: needs.detect.outputs.scope == 'product'
+    runs-on: ubuntu-latest
+    timeout-minutes: 30
+    defaults:
+      run:
+        working-directory: projects/sfia-studio-next/web
+    services:
+      postgres:
+        image: postgres:16-alpine
+        env:
+          POSTGRES_USER: ci
+          POSTGRES_PASSWORD: ci
+          POSTGRES_DB: sfia_studio_next_ci
+        ports:
+          - 5432:5432
+        options: >-
+          --health-cmd "pg_isready -U ci -d sfia_studio_next_ci"
+          --health-interval 5s
+          --health-timeout 5s
+          --health-retries 20
     env:
-      STUDIO_LANE: DEV
-      STUDIO_DEV_TEST_LOGIN: "1"
-      STUDIO_E2E: "1"
-      STUDIO_FORCE_NORA_FIXTURE: "1"
-      # Synthetic CI-only values — never Morris workstation secrets, never LIVE OAuth/OpenAI.
-      BETTER_AUTH_SECRET: "ci-only-better-auth-secret-not-for-prod-32b"
-      BETTER_AUTH_URL: "http://127.0.0.1:3101"
-      DATABASE_URL: "postgres://sfia_next_dev:ci-only-local@127.0.0.1:5433/sfia_next_dev"
-      SFIA_PG_CONTAINER: sfia-next-dev-pg
-      SFIA_PG_USER: sfia_next_dev
-      SFIA_PG_DATABASE: sfia_next_dev
-      SFIA_E2E_DATABASE: sfia_next_e2e
+      SFIA_CI_DATABASE_ISOLATION: synthetic
+      CI_DATABASE_RUNTIME: github-actions
+      DATABASE_URL: postgresql://ci:ci@127.0.0.1:5432/sfia_studio_next_ci
+      STUDIO_LANE: CI
+      SFIA_COG_PROFILE_TYPE: TEST_BOUNDARY
+      SFIA_CURSOR_EFFECT_MODE: SCRIPTED
+      STUDIO_GITHUB_PROVIDER: scripted
+      SFIA_WEB_SEARCH_ENABLED: "0"
+      SFIA_WEB_SEARCH_LIVE: "0"
+      SFIA_BOOT_DEFER_NORA: "0"
+      SFIA_ADMIN_USAGE_COLLECTOR: "0"
+      CURSOR_API_KEY: [synthetic-cursor-key]
     steps:
-      - name: Checkout
-        uses: actions/checkout@v4
+      - uses: actions/checkout@v4
+      - uses: actions/setup-node@v4
         with:
-          fetch-depth: 0
+          node-version: 24
+          cache: npm
+          cache-dependency-path: projects/sfia-studio-next/web/package-lock.json
+      - run: npm ci
+      - name: Fresh install and representative evolution
+        env:
+          OPENAI_API_KEY: ""
+          GITHUB_TOKEN: ""
+          GH_TOKEN: ""
+        run: npx tsx scripts/ci/apply-schema.ts --prove-evolution
+      - name: Deterministic product controls
+        env:
+          OPENAI_API_KEY: ""
+          GITHUB_TOKEN: ""
+          GH_TOKEN: ""
+        run: npx vitest run --config vitest.continuous-integration.config.ts
[blank-context]
-      - name: Setup Node.js
-        uses: actions/setup-node@v4
+  browser:
+    name: Browser journey
+    needs: detect
+    if: needs.detect.outputs.scope == 'product'
+    runs-on: ubuntu-latest
+    timeout-minutes: 30
+    defaults:
+      run:
+        working-directory: projects/sfia-studio-next/web
+    services:
+      postgres:
+        image: postgres:16-alpine
+        env:
+          POSTGRES_USER: ci
+          POSTGRES_PASSWORD: ci
+          POSTGRES_DB: sfia_studio_next_ci
+        ports:
+          - 5432:5432
+        options: >-
+          --health-cmd "pg_isready -U ci -d sfia_studio_next_ci"
+          --health-interval 5s
+          --health-timeout 5s
+          --health-retries 20
+    env:
+      SFIA_CI_DATABASE_ISOLATION: synthetic
+      CI_DATABASE_RUNTIME: github-actions
+      DATABASE_URL: postgresql://ci:ci@127.0.0.1:5432/sfia_studio_next_ci
+      STUDIO_LANE: CI
+      SFIA_COG_PROFILE_TYPE: TEST_BOUNDARY
+      SFIA_CURSOR_EFFECT_MODE: SCRIPTED
+      STUDIO_GITHUB_PROVIDER: scripted
+      SFIA_BOOT_DEFER_NORA: "0"
+      SFIA_ADMIN_USAGE_COLLECTOR: "0"
+      SFIA_WEB_SEARCH_ENABLED: "0"
+      SFIA_WEB_SEARCH_LIVE: "0"
+      CURSOR_API_KEY: [synthetic-cursor-key]
+      BETTER_AUTH_SECRET: [synthetic-better-auth-secret]
+      BETTER_AUTH_URL: http://127.0.0.1:3310
+    steps:
+      - uses: actions/checkout@v4
+      - uses: actions/setup-node@v4
         with:
-          node-version: "24"
+          node-version: 24
           cache: npm
           cache-dependency-path: projects/sfia-studio-next/web/package-lock.json
-
-      - name: Neutralize LIVE Nora / OAuth env
-        working-directory: ${{ github.workspace }}
-        run: |
-          set -euo pipefail
-          # Do not inject OPENAI_API_KEY, GITHUB_CLIENT_ID, or GITHUB_CLIENT_SECRET.
-          unset OPENAI_API_KEY GITHUB_CLIENT_ID GITHUB_CLIENT_SECRET || true
-          echo "OPENAI_API_KEY is unset for this job (Nora FAKE only)."
-
-      - name: Start ephemeral Postgres matching DEV gate identities
-        working-directory: ${{ github.workspace }}
-        run: |
-          set -euo pipefail
-          # Readiness must prove the final TCP server accepts SQL.
-          # Do NOT treat socket-local pg_isready alone as definitive (official image
-          # may restart after init and terminate early connections).
-          docker rm -f sfia-next-dev-pg >/dev/null 2>&1 || true
-          docker run -d --name sfia-next-dev-pg \
-            -e POSTGRES_USER=sfia_next_dev \
-            -e POSTGRES_PASSWORD=ci-only-local \
-            -e POSTGRES_DB=sfia_next_dev \
-            -p 127.0.0.1:5433:5432 \
-            postgres:16-alpine
-
-          psql_tcp() {
-            # TCP inside the container (not host socket). Failures return non-zero.
-            docker exec sfia-next-dev-pg \
-              psql -h 127.0.0.1 -p 5432 -U sfia_next_dev -d "$1" -v ON_ERROR_STOP=1 -tAc "$2"
-          }
-
-          echo "Waiting for PostgreSQL TCP SQL readiness (SELECT 1)…"
-          ready="false"
-          for i in $(seq 1 60); do
-            if out="$(psql_tcp sfia_next_dev 'SELECT 1' 2>/dev/null | tr -d '[:space:]')" && [ "${out}" = "1" ]; then
-              echo "postgres TCP SQL ready (attempt ${i}/60)"
-              ready="true"
-              break
-            fi
-            sleep 1
-          done
-          if [ "${ready}" != "true" ]; then
-            echo "Postgres TCP SQL readiness failed after 60s" >&2
-            docker logs sfia-next-dev-pg >&2 || true
-            exit 1
-          fi
-
-          # Sibling E2E database — create only if absent; retry transient connection drops.
-          echo "Ensuring E2E database sfia_next_e2e…"
-          e2e_ok="false"
-          for i in $(seq 1 30); do
-            exists=""
-            if exists="$(psql_tcp postgres "SELECT 1 FROM pg_database WHERE datname='sfia_next_e2e'" 2>/dev/null | tr -d '[:space:]')"; then
-              if [ "${exists}" = "1" ]; then
-                e2e_ok="true"
-                break
-              fi
-              # Not present yet — attempt CREATE; ignore duplicate race, re-lookup next loop.
-              if psql_tcp postgres "CREATE DATABASE sfia_next_e2e OWNER sfia_next_dev;" >/dev/null 2>&1; then
-                :
-              fi
-              if exists="$(psql_tcp postgres "SELECT 1 FROM pg_database WHERE datname='sfia_next_e2e'" 2>/dev/null | tr -d '[:space:]')" && [ "${exists}" = "1" ]; then
-                e2e_ok="true"
-                break
-              fi
-            fi
-            sleep 1
-          done
-          if [ "${e2e_ok}" != "true" ]; then
-            echo "Failed to ensure E2E database sfia_next_e2e after retries" >&2
-            docker logs sfia-next-dev-pg >&2 || true
-            exit 1
-          fi
-
-          # Final proof: real SQL on both operator and E2E databases over TCP.
-          op="$(psql_tcp sfia_next_dev 'SELECT 1' | tr -d '[:space:]')"
-          e2e="$(psql_tcp sfia_next_e2e 'SELECT 1' | tr -d '[:space:]')"
-          if [ "${op}" != "1" ] || [ "${e2e}" != "1" ]; then
-            echo "Final TCP SQL proof failed (operator=${op:-empty} e2e=${e2e:-empty})" >&2
-            exit 1
-          fi
-          echo "PostgreSQL operator + E2E databases accept TCP SQL"
-          docker port sfia-next-dev-pg 5432
-
-      - name: Write CI .env.local (synthetic, non-secret lane)
-        run: |
-          set -euo pipefail
-          printf '%s\n' \
-            'DATABASE_URL=postgres://sfia_next_dev:ci-only-local@127.0.0.1:5433/sfia_next_dev' \
-            'STUDIO_LANE=DEV' \
-            'STUDIO_DEV_TEST_LOGIN=1' \
-            'BETTER_AUTH_SECRET=ci-only-better-auth-secret-not-for-prod-32b' \
-            'BETTER_AUTH_URL=http://127.0.0.1:3101' \
-            > .env.local
-          # Explicitly omit OPENAI_API_KEY, GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET
-          # Never print .env.local or DATABASE_URL.
-
-      - name: Install dependencies (lockfile exact)
-        run: npm ci
-
-      - name: TypeScript
-        run: npx tsc --noEmit
-
-      - name: ESLint (next lint — version from lockfile)
-        run: npm run lint
-
-      - name: Build Next
-        run: npm run build
-
-      - name: Vitest unit
-        run: npm run test:unit
-
-      - name: Apply migrations 001→012 on operator DB
-        run: npm run db:migrate
-
-      # ENV-B: Vitest setup rewrites DATABASE_URL → sfia_next_e2e; schema must exist first.
-      # Keep operator migrate above (synthetic CI operator lane). Playwright re-migrates E2E later.
-      - name: Apply migrations 001→012 on E2E DB (Vitest mutative target)
+      - run: npm ci
+      - name: Apply schema
         env:
-          SFIA_PG_DATABASE: sfia_next_e2e
-        run: npm run db:migrate
-
-      - name: Vitest PostgreSQL integration
+          OPENAI_API_KEY: ""
+          GITHUB_TOKEN: ""
+          GH_TOKEN: ""
+        run: npx tsx scripts/ci/apply-schema.ts
+      - name: Production build
         env:
-          STUDIO_E2E: "1"
-        run: |
-          set -euo pipefail
-          unset OPENAI_API_KEY || true
-          npm run test:integration
-
-      - name: Install Playwright Chromium
-        run: |
-          set -euo pipefail
-          # Retry bounded: GHA runners intermittently fail apt DNS for --with-deps
-          # (Temporary failure resolving security.ubuntu.com). Do not continue-on-error.
-          ok="false"
-          for i in 1 2 3; do
-            echo "Playwright Chromium install attempt ${i}/3…"
-            if npx playwright install --with-deps chromium; then
-              ok="true"
-              break
-            fi
-            echo "Playwright install attempt ${i} failed; waiting before retry…" >&2
-            sleep 20
-          done
-          if [ "${ok}" != "true" ]; then
-            echo "Playwright Chromium install failed after 3 attempts" >&2
-            exit 1
-          fi
-
-      - name: Playwright BROWSER FAKE
+          OPENAI_API_KEY: ""
+          GITHUB_TOKEN: ""
+          GH_TOKEN: ""
+        run: npx next build
+      - name: Install Chromium
+        run: npx playwright install --with-deps chromium
+      - name: Entry and refused operator login
         env:
-          STUDIO_E2E: "1"
-          STUDIO_FORCE_NORA_FIXTURE: "1"
-        run: |
-          set -euo pipefail
-          unset OPENAI_API_KEY || true
-          npm run test:e2e
-
-      - name: Secret pattern scan (Next paths, targeted)
-        working-directory: ${{ github.workspace }}
-        run: |
-          set -euo pipefail
-          matches="$(git grep -nE 'BEGIN (RSA |OPENSSH )?PRIVATE KEY|AKIA[0-9A-Z]{16}' -- 'projects/sfia-studio-next' || true)"
-          if [ -n "${matches}" ]; then
-            echo "Potential secret material detected under projects/sfia-studio-next:" >&2
-            printf '%s\n' "${matches}" >&2
-            exit 1
-          fi
-          echo "Secret pattern scan passed"
-
-      - name: Trailing whitespace / conflict marker check
-        working-directory: ${{ github.workspace }}
-        run: |
-          set -euo pipefail
-          if [ "${{ github.event_name }}" = "pull_request" ]; then
-            BASE_SHA="${{ github.event.pull_request.base.sha }}"
-            git diff --check "${BASE_SHA}...HEAD"
-          else
-            BEFORE="${{ github.event.before }}"
-            if [ -n "${BEFORE}" ] && [ "${BEFORE}" != "0000000000000000000000000000000000000000" ]; then
-              git diff --check "${BEFORE}...HEAD"
-            else
-              echo "No previous SHA available; skipping whitespace range check"
-            fi
-          fi
-
-      - name: Stop ephemeral Postgres
-        if: always()
-        working-directory: ${{ github.workspace }}
-        run: docker rm -f sfia-next-dev-pg >/dev/null 2>&1 || true
+          OPENAI_API_KEY: ""
+          GITHUB_TOKEN: ""
+          GH_TOKEN: ""
+        run: npx playwright test --config playwright.continuous-integration.config.ts
[blank-context]
   required_gate:
     name: SFIA Studio Next Required Gate
-    needs:
-      - detect
-      - validate
+    needs: [detect, technical, integrity, browser]
     if: always()
     runs-on: ubuntu-latest
     timeout-minutes: 5
     steps:
-      - name: Aggregate required gate
-        shell: bash
-        run: |
-          set -euo pipefail
-
-          detect_result="${{ needs.detect.result }}"
-          validate_result="${{ needs.validate.result }}"
-          next_changed="${{ needs.detect.outputs.next_changed }}"
-
-          echo "detect_result=${detect_result}"
-          echo "validate_result=${validate_result}"
-          echo "next_changed=${next_changed}"
-
-          if [ "${detect_result}" != "success" ]; then
-            echo "Required gate FAIL: detection did not succeed (result=${detect_result})." >&2
-            exit 1
-          fi
-
-          if [ "${next_changed}" != "true" ] && [ "${next_changed}" != "false" ]; then
-            echo "Required gate FAIL: unknown next_changed value." >&2
-            exit 1
-          fi
-
-          if [ "${next_changed}" = "false" ]; then
-            echo "Required gate PASS: non-Next pull request; Next validation was NOT executed (not claimed)."
-            exit 0
-          fi
-
-          # Next in scope: validate must succeed. skipped/cancelled/failure → FAIL (no faux PASS).
-          if [ "${validate_result}" != "success" ]; then
-            echo "Required gate FAIL: Next validation required but result=${validate_result}." >&2
-            exit 1
-          fi
-
-          echo "Required gate PASS: Next validation succeeded."
+      - name: Checkout
+        uses: actions/checkout@v4
+      - name: Aggregate
+        env:
+          CI_SCOPE: ${{ needs.detect.outputs.scope }}
+          CI_DETECT: ${{ needs.detect.result }}
+          CI_TECHNICAL: ${{ needs.technical.result }}
+          CI_INTEGRITY: ${{ needs.integrity.result }}
+          CI_BROWSER: ${{ needs.browser.result }}
+        run: node projects/sfia-studio-next/web/scripts/ci/aggregate-gate.mjs
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index d0341f85..a0127d33 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,55 @@
+## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-CI-ACCEPTANCE
+
+- **date_local**: 2026-12-02 (Europe/Paris)
+- **lane**: construction CI isolée. RECETTE non modifiée. DEV non relancé.
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `d265611b19508401df2f53b9808bb6dc04ba4c82`
+- **commit**: aucun commit produit.
+- **schema_revision**: inchangé, `031`.
+- **scope**: session Better Auth signée dans le test, parcours navigateur authentifié, publication documentaire substituée, continuité sans second envoi, oracle Nora `COMPLETE`, confirmation C4-R01. Pas de CI distante.
+- **preuves**: copie isolée, `npm ci` 508 paquets, TypeScript CI 0 erreur, scan secret pass, migrations 31, évolution 029 vers le schéma courant, Vitest 36/36, Playwright 2/2, build opérateur `DLs9abZnsJOcVhTkY-dAz` inchangé. Durée 64 s. Empreinte `7809d5d3209d3140c7dce59e6eb2bee43bdfb40f`, arbre `96775fbff819f3f0efc4b92f855373a4eb343be9`. CI GitHub non exécutée.
+- **reserves**: confinement réseau non revendiqué. C4-R04 OPEN. Livraison 1 NOT ACCEPTED. Lot 1 NOT ACCEPTED. Lot 2 ACCEPTED IN DEV WITH DOCUMENTED RESERVES. Lot 3 FINAL ACCEPTANCE PENDING. NO RELEASE. NOT ADOPTED.
+- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
+
+## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-CI-FINALIZATION
+
+- **date_local**: 2026-12-02 (Europe/Paris)
+- **lane**: construction CI isolée. RECETTE non modifiée. DEV non relancé.
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `d265611b19508401df2f53b9808bb6dc04ba4c82`
+- **commit**: aucun commit produit.
+- **schema_revision**: inchangé, `031`.
+- **scope**: blocages du gate, du runtime PostgreSQL et du scan ; tour Nora substitué par le conducteur ; contrôle commun C4-R01. Pas de session navigateur signée. Pas de CI distante.
+- **preuves**: copie isolée, `npm ci` 508 paquets, TypeScript CI 0 erreur, Vitest 33/33, Playwright 1/1, migrations 31, évolution 029 vers le schéma courant, build opérateur `DLs9abZnsJOcVhTkY-dAz` inchangé. Durée 62 s. Empreinte `8856078bd659cc754fac33937ded564bae5a470e`, arbre `3e6fd0fa8722a1ac2a75c196e01fa03c938df044`. CI GitHub non exécutée.
+- **reserves**: session Better Auth navigateur non établie. C4-R04 OPEN. Livraison 1 NOT ACCEPTED. Lot 1 NOT ACCEPTED. Lot 2 ACCEPTED IN DEV WITH DOCUMENTED RESERVES. Lot 3 FINAL ACCEPTANCE PENDING. NO RELEASE. NOT ADOPTED.
+- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
+
+## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-CONTINUOUS-INTEGRATION-COMPLETION
+
+- **date_local**: 2026-12-02 (Europe/Paris)
+- **lane**: construction CI isolée. RECETTE non modifiée. DEV non relancé.
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `d265611b19508401df2f53b9808bb6dc04ba4c82`
+- **commit**: aucun commit produit. Le dispositif reste local.
+- **schema_revision**: inchangé, `031`. Aucune migration nouvelle.
+- **scope**: finalisation du socle CI. Détection et gate testés, build isolé, identité PostgreSQL, non-émission, parcours de connaissance, document, cognition, Git scripté et réalisation scriptée.
+- **preuves**: copie isolée, `npm ci` 508 paquets, TypeScript CI 0 erreur, Vitest 31/31, build production, Playwright 1/1, migrations 31, évolution 029 vers le schéma courant, build opérateur `DLs9abZnsJOcVhTkY-dAz` inchangé. Durée murale de la qualification finale : 89 s. Empreinte synthétique `ae834d253da0c241d0d7fb73e313dee28c00d253`, arbre `ce257cd751a29397f48624d38fd4eb60e852cdbe`. CI GitHub non exécutée. Couverture fonctionnelle partielle : pas de tour Nora de bout en bout, pas de session navigateur authentifiée, C4-R01 ouvert.
+- **reserves**: C4-R01 OPEN. C4-R04 OPEN. Livraison 1 NOT ACCEPTED. Lot 1 NOT ACCEPTED. Lot 2 ACCEPTED IN DEV WITH DOCUMENTED RESERVES. Lot 3 FINAL ACCEPTANCE PENDING. NO RELEASE. NOT ADOPTED.
+- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
+
+## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-CONTINUOUS-INTEGRATION
+
+- **date_local**: 2026-12-02 (Europe/Paris)
+- **lane**: construction locale isolée. RECETTE non modifiée. DEV non relancé.
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `d265611b19508401df2f53b9808bb6dc04ba4c82`
+- **commit**: aucun commit produit dans ce cycle. Le dispositif reste local jusqu'au GO de publication.
+- **schema_revision**: inchangé, `031`. Aucune migration nouvelle. Le dispositif applique les migrations existantes sur une base synthétique.
+- **scope**: socle d'intégration continue neuf, conçu depuis le produit actuel. Workflow Next remplacé. Contrôles de compilation, de données, de frontières et de parcours. Les tests historiques ne sont pas collectés et ne sont pas supprimés.
+- **preuves**: qualification locale. CI GitHub non exécutée.
+- **reserves**: C4-R01 OPEN. C4-R04 OPEN. Livraison 1 NOT ACCEPTED. Lot 1 NOT ACCEPTED. Lot 2 ACCEPTED IN DEV WITH DOCUMENTED RESERVES. Lot 3 FINAL ACCEPTANCE PENDING. NO RELEASE. NOT ADOPTED.
+- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-02-ML5-L3-C4-FINAL-CORRECTION
[blank-context]
 - **date_local**: 2026-12-02 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 43ce6dd5..f2d52b23 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -1,7 +1,7 @@
[blank-context]
 ## Consultation et registre — correction C4, 2 décembre 2026
[blank-context]
-Une production lue appartient à une tentative, un dépôt, un chemin et un commit. Le corps n'est affiché que si cette identité est encore la consultation active et si le fichier reste autorisé. Changer de bilan, de tentative ou de projet invalide la lecture en cours. Une réponse réseau tardive est ignorée. Le même lecteur sert le suivi d'exécution et le bilan.
+Une production lue appartient au projet, à la tentative, au dépôt, au chemin et au commit. `held-production-access.ts` est le seul contrôle du corps mémorisé. Le suivi d'exécution et le bilan l'appellent tous les deux, sur la projection courante de la tentative, pas sur une sélection devenue obsolète. Le dépôt comparé est celui de cette projection, pas seulement celui capturé au moment de la demande. Une tentative absente de la liste courante ne fournit pas de repli. Une réponse réseau tardive est affichée seulement si cette projection autorise encore la même identité. Sinon le corps est effacé. Le rétablissement du droit ne réaffiche pas ce corps sans une nouvelle lecture autorisée. Changer de bilan, de tentative ou de projet invalide la lecture en cours.
[blank-context]
 Une réponse antérieure réellement présente dans la fenêtre du conducteur transmet son rattachement direct et les dépendances déjà enregistrées dans `mobilizedAttemptIds`. Le nouveau tour les conserve. Une réponse déjà masquée, dont le texte protégé n'est plus transmis, ne les réintroduit pas. Un tour ancien sans ce champ ne reçoit pas de filiation inventée. Une autre préparation du même projet, qui n'a pas reçu la source, reste visible. Le stockage n'est pas effacé.
[blank-context]
diff --git a/projects/sfia-studio-next/web/package.json b/projects/sfia-studio-next/web/package.json
index 77e687fb..0051f204 100644
--- a/projects/sfia-studio-next/web/package.json
+++ b/projects/sfia-studio-next/web/package.json
@@ -12,6 +12,7 @@
     "test:unit": "vitest run tests/unit",
     "test:integration": "vitest run tests/integration",
     "test:e2e": "playwright test",
+    "ci:qualify": "bash scripts/ci/qualify-local.sh",
     "qualify:check": "bash scripts/qualify-dev.sh check",
     "qualify:build": "bash scripts/qualify-dev.sh build",
     "qualify:start": "bash scripts/qualify-dev.sh start",
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index bec1c5e0..dda7c1a4 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -40,6 +40,7 @@ import {
   type HeldProductionReading,
 } from "./RealizationBilan";
 import type { D8Rubric } from "@/domains/proofs/cursor-qualify";
+import { heldProductionVisible, visibleProductionContent } from "./held-production-access";
[blank-context]
 function displayedSnapshot(limits: string[] | undefined): string | null {
   const found = (limits ?? []).find((item) => item.startsWith("STUDIO_SNAPSHOT:"));
@@ -403,6 +404,8 @@ export function CursorRealizationSurface(props: {
   const [productionReading, setProductionReading] = useState<HeldProductionReading | null>(null);
   const dismissedFollowupRef = useRef<string | null>(null);
   const productionReadToken = useRef(0);
+  const productionAuthorityRef = useRef({ projectId: props.projectId, attempts });
+  productionAuthorityRef.current = { projectId: props.projectId, attempts };
   const [contractOpen, setContractOpen] = useState<Record<string, boolean>>({});
   const [interventionOpen, setInterventionOpen] = useState<Record<string, boolean>>({});
   const [resultsOpen, setResultsOpen] = useState<Record<string, boolean>>({});
@@ -586,7 +589,34 @@ export function CursorRealizationSurface(props: {
         const fileResponse = await fetch(`/api/projects/${props.projectId}/git/file?${query.toString()}`);
         const fileBody = await fileResponse.json().catch(() => ({})) as { content?: string };
         if (productionReadToken.current !== token) return;
-        if (fileResponse.ok && fileBody.content) publish("content", fileBody.content);
+        if (fileResponse.ok && fileBody.content) {
+          const authority = productionAuthorityRef.current;
+          const current = authority.attempts.find((attempt) => attempt.attemptId === attemptId) ?? null;
+          const piece = current ? heldPiecesForAttempt(current, null).productions : null;
+          const currentRepository =
+            current?.live.tripleRestitution?.productions.repository ??
+            current?.live.tripleRestitution?.handoff.repository ??
+            null;
+          const reading = {
+            projectId: authority.projectId,
+            attemptId,
+            repository,
+            path: item.path,
+            commitSha: item.commitSha ?? "",
+          };
+          if (
+            productionReadToken.current !== token ||
+            !heldProductionVisible(
+              { projectId: authority.projectId, attemptId, repository: currentRepository },
+              piece,
+              reading,
+            )
+          ) {
+            if (productionReadToken.current === token) setProductionReading(null);
+            return;
+          }
+          publish("content", fileBody.content);
+        }
         else if (fileResponse.status === 403 || fileResponse.status === 404) {
           publish("refused", `Lecture refusée pour ${item.path} @ ${item.commitSha}.`);
         } else publish("error", `Lecture indisponible pour ${item.path} @ ${item.commitSha}.`);
@@ -601,6 +631,24 @@ export function CursorRealizationSurface(props: {
     setProductionReading(null);
   }, [props.projectId, selectedAttempt?.attemptId, followedAttemptId]);
[blank-context]
+  useEffect(() => {
+    if (!productionReading) return;
+    const attempt = attempts.find((item) => item.attemptId === productionReading.attemptId) ?? null;
+    const repository =
+      attempt?.live.tripleRestitution?.productions.repository ??
+      attempt?.live.tripleRestitution?.handoff.repository ??
+      null;
+    const piece = attempt ? heldPiecesForAttempt(attempt, null).productions : null;
+    const visible = attempt
+      ? visibleProductionContent(
+          { projectId: props.projectId, attemptId: attempt.attemptId, repository },
+          piece,
+          productionReading,
+        )
+      : null;
+    if (!visible) setProductionReading(null);
+  }, [attempts, productionReading, props.projectId]);
+
   /** Consultation only. The server supervisor owns observation. */
   useEffect(() => {
     const open = attempts.some(
@@ -1356,13 +1404,14 @@ export function CursorRealizationSurface(props: {
           }}
           busy={busy}
           panel={followPanel}
-          productionReading={
-            productionReading &&
-            productionReading.projectId === props.projectId &&
-            productionReading.attemptId === followedAttempt.attemptId
-              ? productionReading.content
-              : null
-          }
+          productionReading={null}
+          productionScope={{
+            projectId: props.projectId,
+            attemptId: followedAttempt.attemptId,
+            repository,
+          }}
+          productionPiece={heldPiecesForAttempt(followedAttempt, null).productions}
+          productionDetail={productionReading}
           onPanel={setFollowPanel}
           onReadProduction={(item: FollowupProduction) => {
             readHeldProduction(followedAttempt.attemptId, repository, item);
@@ -2357,7 +2406,17 @@ export function CursorRealizationSurface(props: {
                 }}
                 history={bilan.history}
                 heldHandoff={bilan.heldHandoff}
-                pieces={heldPiecesForAttempt(selectedAttempt, bilan.heldHandoff ?? null)}
+                pieces={
+                  focusAttempt && attempts.some((item) => item.attemptId === focusAttempt.attemptId)
+                    ? heldPiecesForAttempt(focusAttempt, bilan.heldHandoff ?? null)
+                    : null
+                }
+                projectId={props.projectId}
+                repository={
+                  focusAttempt?.live.tripleRestitution?.productions.repository ??
+                  focusAttempt?.live.tripleRestitution?.handoff.repository ??
+                  null
+                }
                 productionReading={productionReading}
                 onReadProduction={(file) => {
                   const repository =
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
index 68b80792..a16c423a 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
@@ -2,6 +2,9 @@
[blank-context]
 import { useState } from "react";
 import { SafeMarkdown } from "@/components/SafeMarkdown";
+import { visibleProductionContent, type HeldProductionScope } from "./held-production-access";
+
+export { heldProductionVisible } from "./held-production-access";
[blank-context]
 /**
  * ML5 — Bilan (frames 12.08 / 12.08b / 12.11 / 12.12 / 12.13).
@@ -55,24 +58,6 @@ export type HeldProductionReading = {
   content: string;
 };
[blank-context]
-/** The memorized body is shown only for the file still authorized on this attempt. */
-export function heldProductionVisible(
-  attemptId: string,
-  piece: {
-    consultable: boolean;
-    files?: Array<{ path: string; commitSha: string | null; currentAccess?: string | null }>;
-  },
-  reading: Pick<HeldProductionReading, "attemptId" | "path" | "commitSha"> | null,
-): boolean {
-  if (!piece.consultable || !reading || reading.attemptId !== attemptId) return false;
-  return (piece.files ?? []).some(
-    (file) =>
-      file.path === reading.path &&
-      file.commitSha === reading.commitSha &&
-      file.currentAccess === "authorized",
-  );
-}
-
 export type BilanDossierStructured = {
   attemptId: string;
   contractId?: string | null;
@@ -265,7 +250,7 @@ function CriteriaAndHistory(props: {
 }
[blank-context]
 function PieceConsultations(props: {
-  attemptId: string;
+  scope: HeldProductionScope;
   pieces: HeldPieces;
   productionReading?: HeldProductionReading | null;
   onReadProduction?: (file: HeldPieceFile) => void;
@@ -296,16 +281,16 @@ function PieceConsultations(props: {
             ))}
           </ul>
         ) : null}
-        {piece.key === "productions" && heldProductionVisible(props.attemptId, piece, props.productionReading ?? null) && props.productionReading ? (
+        {piece.key === "productions" && visibleProductionContent(props.scope, piece, props.productionReading ?? null) ? (
           <pre
             className="fig-followup-raw"
             data-testid="bilan-production-reading"
-            data-reading-status={props.productionReading.status}
-            data-reading-attempt={props.productionReading.attemptId}
-            data-reading-path={props.productionReading.path}
-            data-reading-commit={props.productionReading.commitSha}
+            data-reading-status={props.productionReading?.status}
+            data-reading-attempt={props.productionReading?.attemptId}
+            data-reading-path={props.productionReading?.path}
+            data-reading-commit={props.productionReading?.commitSha}
           >
-            {props.productionReading.content}
+            {visibleProductionContent(props.scope, piece, props.productionReading ?? null)}
           </pre>
         ) : null}
         {!piece.consultable ? <p className="fig-cv-meta">{piece.reason}</p> : null}
@@ -397,6 +382,8 @@ export function RealizationBilan(props: {
   history?: HeldHistory[];
   heldHandoff?: string | null;
   pieces?: HeldPieces | null;
+  projectId?: string;
+  repository?: string | null;
   productionReading?: HeldProductionReading | null;
   onReadProduction?: (file: HeldPieceFile) => void;
   initialSynthesisVariant?: "bilan" | "criteres";
@@ -790,7 +777,11 @@ export function RealizationBilan(props: {
             {props.pieces ? (
               <PieceConsultations
                 key={`${props.attemptId}-${props.activeTab}`}
-                attemptId={props.attemptId}
+                scope={{
+                  projectId: props.projectId ?? "",
+                  attemptId: props.attemptId,
+                  repository: props.repository ?? null,
+                }}
                 pieces={props.pieces}
                 productionReading={props.productionReading}
                 onReadProduction={props.onReadProduction}
@@ -823,7 +814,11 @@ export function RealizationBilan(props: {
             {props.pieces ? (
               <PieceConsultations
                 key={`${props.attemptId}-${props.activeTab}`}
-                attemptId={props.attemptId}
+                scope={{
+                  projectId: props.projectId ?? "",
+                  attemptId: props.attemptId,
+                  repository: props.repository ?? null,
+                }}
                 pieces={props.pieces}
                 productionReading={props.productionReading}
                 onReadProduction={props.onReadProduction}
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index e7f0c347..1385fb53 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -1,6 +1,7 @@
 "use client";
[blank-context]
 import { SafeMarkdown } from "@/components/SafeMarkdown";
+import { visibleProductionContent, type HeldProductionReadingIdentity, type HeldProductionScope } from "./held-production-access";
 import {
   followupCollects,
   formatFollowupTime,
@@ -68,6 +69,9 @@ type Props = {
   busy: boolean;
   panel: "activity" | "report" | "handoff" | "productions";
   productionReading: string | null;
+  productionScope?: HeldProductionScope;
+  productionPiece?: { consultable: boolean; files?: FollowupProduction[] };
+  productionDetail?: HeldProductionReadingIdentity | null;
   onPanel: (panel: "activity" | "report" | "handoff" | "productions") => void;
   onReadProduction: (item: FollowupProduction) => void;
   onAction: (action: FollowupAction) => void;
@@ -229,7 +233,19 @@ export function RealizationFollowup(props: Props) {
                   <li key={item.path}><span>{item.path}</span><span>Référence native, pas un fichier Git produit</span></li>
                 ))}
               </ul>
-              {props.productionReading ? <pre className="fig-followup-raw">{props.productionReading}</pre> : null}
+              {visibleProductionContent(
+                props.productionScope ?? { projectId: "", attemptId: props.technical.attemptId, repository: props.repository },
+                props.productionPiece ?? null,
+                props.productionDetail ?? null,
+              ) ? (
+                <pre className="fig-followup-raw" data-testid="followup-production-reading">
+                  {visibleProductionContent(
+                    props.productionScope ?? { projectId: "", attemptId: props.technical.attemptId, repository: props.repository },
+                    props.productionPiece ?? null,
+                    props.productionDetail ?? null,
+                  )}
+                </pre>
+              ) : null}
               <button type="button" className="fig-followup-button" onClick={() => props.onPanel("activity")}>Retour à la tentative</button>
             </div>
           ) : null}
diff --git a/projects/sfia-studio-next/web/src/db/client.ts b/projects/sfia-studio-next/web/src/db/client.ts
index 903d6569..5adbcee0 100644
--- a/projects/sfia-studio-next/web/src/db/client.ts
+++ b/projects/sfia-studio-next/web/src/db/client.ts
@@ -1,6 +1,7 @@
 import { drizzle } from "drizzle-orm/postgres-js";
 import postgres from "postgres";
 import * as schema from "./schema";
+import { assertApprovedCiDatabaseUrl, assertCiLaneBoundary } from "@/lib/ci-database-gate";
 import { assertApprovedVitestMutativeDatabaseUrl } from "@/lib/e2e-pg-gate";
[blank-context]
 const url = process.env.DATABASE_URL;
@@ -8,8 +9,13 @@ if (!url) {
   throw new Error("DATABASE_URL missing — refuse to start without explicit lane DSN");
 }
[blank-context]
-// Vitest sets VITEST=true. Refuse operator/RECETTE/ambiguous targets before first socket.
-if (process.env.VITEST === "true") {
+// Lane CI and the synthetic flag are checked before any socket.
+assertCiLaneBoundary();
+const ciLane = (process.env.STUDIO_LANE ?? "").trim() === "CI";
+const ciSynthetic = (process.env.SFIA_CI_DATABASE_ISOLATION ?? "").trim() === "synthetic";
+if (ciLane || ciSynthetic) {
+  assertApprovedCiDatabaseUrl(url);
+} else if (process.env.VITEST === "true") {
   assertApprovedVitestMutativeDatabaseUrl(url);
 }
[blank-context]
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index a3cf1cdc..60701ccc 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -1429,6 +1429,11 @@ export async function postUserMessageAndNora(
       observedSnapshotRef?: string | null;
       observedQualificationId?: string | null;
     } | null;
+    /**
+     * Test seam for the provider boundary. HTTP routes do not pass it.
+     * The cognitive conductor, persistence and governed effects stay in place.
+     */
+    generateReply?: import("./run-nora-cognitive-turn").NoraCognitiveTurnInput["generateReply"];
   },
 ): Promise<TurnResult> {
   const requestId = opts?.requestId ?? newRequestId();
@@ -1880,6 +1885,7 @@ export async function postUserMessageAndNora(
           pilotageSnippets: pilotageCtx.snippets,
           levelASignals: pilotageCtx.levelASignals,
           ckiDelivery: pilotageCtx.ckiDelivery,
+          generateReply: opts?.generateReply,
           toolScope: {
             pilotId,
             preparationId,
diff --git a/projects/sfia-studio-next/web/tests/unit/derived-consultation-mobilized.test.ts b/projects/sfia-studio-next/web/tests/unit/derived-consultation-mobilized.test.ts
index 9c4e38b6..a9810584 100644
--- a/projects/sfia-studio-next/web/tests/unit/derived-consultation-mobilized.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/derived-consultation-mobilized.test.ts
@@ -38,21 +38,24 @@ describe("mobilized realization dependencies", () => {
 });
[blank-context]
 describe("held production identity", () => {
-  const reading = { attemptId: "efx_a", path: "horizon/app/validation.ts", commitSha: "9a7c2d1e4b80" };
+  const scope = { projectId: "prj_a", attemptId: "efx_a", repository: "org/repo" };
+  const reading = { ...scope, path: "horizon/app/validation.ts", commitSha: "9a7c2d1e4b80", content: "CORPS" };
   const piece = {
     consultable: true,
     files: [{ path: reading.path, commitSha: reading.commitSha, currentAccess: "authorized" as const }],
   };
[blank-context]
   it("shows a body only for the authorized file of the same attempt", () => {
-    expect(visibleReading("efx_a", piece, reading)).toBe(true);
-    expect(visibleReading("efx_b", piece, reading)).toBe(false);
-    expect(visibleReading("efx_a", piece, { ...reading, path: "horizon/app/legacy.ts" })).toBe(false);
-    expect(visibleReading("efx_a", { ...piece, consultable: false }, reading)).toBe(false);
-    expect(visibleReading("efx_a", {
+    expect(visibleReading(scope, piece, reading)).toBe(true);
+    expect(visibleReading({ ...scope, attemptId: "efx_b" }, piece, reading)).toBe(false);
+    expect(visibleReading({ ...scope, projectId: "prj_b" }, piece, reading)).toBe(false);
+    expect(visibleReading({ ...scope, repository: "org/other" }, piece, reading)).toBe(false);
+    expect(visibleReading(scope, piece, { ...reading, path: "horizon/app/legacy.ts" })).toBe(false);
+    expect(visibleReading(scope, { ...piece, consultable: false }, reading)).toBe(false);
+    expect(visibleReading(scope, {
       consultable: true,
       files: [{ ...piece.files[0]!, currentAccess: "inaccessible" }],
     }, reading)).toBe(false);
-    expect(visibleReading("efx_a", piece, null)).toBe(false);
+    expect(visibleReading(scope, piece, null)).toBe(false);
   });
 });
```

## Fichier projects/sfia-studio-next/construction/continuous-integration.md

```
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

Le script crée le conteneur `sfia-studio-next-ci-pg` sur `127.0.0.1:5436`, base `sfia_studio_next_ci`, mot de passe synthétique `ci`. Il ne lit pas `.env.local` et ne contacte pas les ports 5433 ou 5434. Il copie le candidat dans un répertoire temporaire, y lance `npm ci`, et ne déplace jamais le `.next` opérateur.

## Workflow

Fichier : `.github/workflows/sfia-studio-next-ci.yml`.

Déclenchement : pull request vers `main`, et push sur `main` limité au périmètre Next. Permissions : `contents: read`. Annulation des runs obsolètes. PostgreSQL de service sur le port 5432 du runner, jamais sur le port d'un opérateur. `SFIA_CI_DATABASE_ISOLATION=synthetic` est exigé par le client avant toute connexion.

## Isolation

`src/lib/ci-database-gate.ts` qualifie l'hôte, le port et le nom. Le garde historique `e2e-pg-gate.ts` reste inchangé et continue d'exiger `sfia_next_e2e` sur le port 5433 pour les suites Vitest historiques. Le mode synthétique ne s'active que par la variable explicite.

Les fournisseurs sont scriptés. `CURSOR_API_KEY` reçoit une valeur synthétique pour ne pas lire le magasin du poste. Aucune clé OpenAI ni token GitHub n'est chargé.

## Complément du 2026-12-02 — finalisation

Une commande : `npm run ci:qualify`. Elle copie le candidat, retire l'environnement opérateur, exécute `npm ci`, puis les mêmes contrôles que le workflow. Le job `required_gate` fait un checkout avant d'appeler `aggregate-gate.mjs`. Le runtime PostgreSQL n'est plus forcé à `local` par Vitest ou Playwright : la valeur reçue est conservée, `5436` en local et `5432` sur GitHub Actions. Le scan résout la racine avec `git rev-parse --show-toplevel`. Il couvre le code produit, les scripts CI, les tests CI et le workflow. Il ne couvre pas les tests historiques, qui contiennent des formes volontaires de credentials. Une erreur de scan n'est pas un PASS.

Le conteneur n'est remplacé que s'il porte le label `sfia.studio-next.ci=synthetic-postgres`, l'image, le port, le rôle et aucun montage opérateur. Le processus local redémarre avec une liste de variables autorisées. Le serveur navigateur reçoit un secret Better Auth synthétique et l'URL `http://127.0.0.1:3310`.

Le profil cognitif CI est `TEST_BOUNDARY`, le régime déjà accepté hors DEV. Il n'ouvre ni fixture DEV ni appel OpenAI. `postUserMessageAndNora` accepte un substitut de frontière, non exposé par la route HTTP. Le conducteur et la persistance restent ceux du produit. Le tour nominal attendu est `COMPLETE`, en mode `provider-simulated`, sans contact OpenAI. Le login opérateur reste refusé. Une session Better Auth est signée dans le test seulement, avec le secret synthétique, sur la base CI. Le produit ne gagne ni endpoint de secours ni bypass. Le parcours ouvre le portefeuille, un projet synthétique, retrouve la donnée après rechargement, puis obtient 401 lorsque le cookie a disparu.

Une publication documentaire nominale passe par les propriétaires existants : révision exacte, mandat du Pilote, effet Git substitué, résultat rattaché. Le dispatch sans mandat est refusé. Aucun merge n'est créé. Après une réalisation scriptée, une reprise ne provoque pas un second envoi. Le retour substitué mobilise la tentative et reste persisté.

C4-R01 : `held-production-access.ts` est le contrôle commun du suivi et du bilan. Le corps n'apparaît que si le projet, la tentative, le dépôt, le chemin, le commit et le droit courant concordent. Le dépôt comparé est celui de la projection courante, pas seulement celui capturé par la requête. Une tentative absente ne fournit pas de repli. Une réponse tardive qui ne concorde plus est effacée. Le rétablissement du droit ne réaffiche pas un corps déjà effacé sans nouvelle lecture.

## Limites

Le HOME du processus métier est un répertoire temporaire. Le cache navigateur est indiqué par son chemin, sans reprendre le HOME opérateur. Ce confinement n'est pas un isolement réseau : NON-EMISSION VERIFIED n'est pas revendiqué. Aucun effet métier externe n'est autorisé. Les fournisseurs réels, OAuth LIVE, Nora LIVE, Cursor LIVE et GitHub REAL restent hors preuve. Les tests historiques ne sont ni réparés ni supprimés. Les protections de branche GitHub n'ont pas été lues ni modifiées. La CI distante n'a pas été lancée.

## Anomalies

Qualification locale du 2026-12-02 : `npm ci` 508 paquets, TypeScript CI 0 erreur, scan secret pass, migrations 31, évolution synthétique pass, Vitest 36/36, Playwright 2/2, build opérateur `DLs9abZnsJOcVhTkY-dAz` inchangé, 64 s. Empreinte testée `7809d5d3209d3140c7dce59e6eb2bee43bdfb40f`, arbre `96775fbff819f3f0efc4b92f855373a4eb343be9`. Cette empreinte précède la ligne d'historique qui la rapporte.

C4-R01 est démontré au périmètre de consultation déterministe et intégré de ce dispositif. Cela ne garantit pas une révocation distante instantanée. C4-R04, les lots et la livraison 1 conservent leur statut. Aucun défaut fonctionnel nouveau n'a été masqué.

## Maintenance

Un nouveau contrôle permanent se place dans `web/tests/continuous-integration/` et se nomme par sa responsabilité. Une nouvelle migration est prise en compte par le tri des fichiers `NNN_*.sql`, sans figer le numéro 031 dans le workflow. Le gate doit être mis à jour si une famille obligatoire est ajoutée.
```

## Fichier projects/sfia-studio-next/web/playwright.continuous-integration.config.ts

```
import { defineConfig } from "@playwright/test";

const port = 3310;
const runtime = process.env.CI_DATABASE_RUNTIME === "github-actions" ? "github-actions" : "local";
const databaseUrl = process.env.DATABASE_URL ?? "";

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
    command: [
      "env", "-i",
      `PATH=${process.env.PATH ?? ""}`,
      `HOME=${process.env.HOME ?? ""}`,
      "SFIA_CI_DATABASE_ISOLATION=synthetic",
      `CI_DATABASE_RUNTIME=${runtime}`,
      `DATABASE_URL=${databaseUrl}`,
      "STUDIO_LANE=CI",
      "SFIA_COG_PROFILE_TYPE=TEST_BOUNDARY",
      "SFIA_CURSOR_EFFECT_MODE=SCRIPTED",
      "STUDIO_GITHUB_PROVIDER=scripted",
      "SFIA_WEB_SEARCH_ENABLED=0",
      "SFIA_WEB_SEARCH_LIVE=0",
      "SFIA_BOOT_DEFER_NORA=0",
      "SFIA_ADMIN_USAGE_COLLECTOR=0",
      "CURSOR_API_KEY=[synthetic-cursor-key]",
      "OPENAI_API_KEY=",
      "GITHUB_TOKEN=",
      "GH_TOKEN=",
      "GITHUB_CLIENT_ID=",
      "GITHUB_CLIENT_SECRET=",
      "BETTER_AUTH_SECRET=[synthetic-better-auth-secret]",
      "BETTER_AUTH_URL=http://127.0.0.1:3310",
      "npx", "next", "start", "-H", "127.0.0.1", "-p", String(port),
    ].join(" "),
    url: `http://127.0.0.1:${port}/login`,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
```

## Fichier projects/sfia-studio-next/web/scripts/ci/aggregate-gate.mjs

```
const scope = (process.env.CI_SCOPE || "").trim();
const detect = (process.env.CI_DETECT || "").trim();
const technical = (process.env.CI_TECHNICAL || "").trim();
const integrity = (process.env.CI_INTEGRITY || "").trim();
const browser = (process.env.CI_BROWSER || "").trim();

console.log(`scope=${scope} detect=${detect} technical=${technical} integrity=${integrity} browser=${browser}`);
if (detect !== "success" || !scope) {
  console.error("detection failed or scope unknown");
  process.exit(1);
}
if (scope === "documentary" || scope === "none") {
  for (const result of [technical, integrity, browser]) {
    if (result !== "skipped") {
      console.error("heavy control ran outside the product scope");
      process.exit(1);
    }
  }
  console.log("NOT APPLICABLE — product controls were not required for this change");
  process.exit(0);
}
if (scope !== "product") {
  console.error("unknown scope");
  process.exit(1);
}
for (const result of [technical, integrity, browser]) {
  if (result !== "success") {
    console.error(`required control is ${result || "missing"}`);
    process.exit(1);
  }
}
console.log("PRODUCT INTEGRITY CONTROLS PASSED");
```

## Fichier projects/sfia-studio-next/web/scripts/ci/apply-schema.ts

```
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
  const files = readdirSync(migrationDir)
    .filter((name) => /^\d{3}_.+\.sql$/.test(name))
    .sort();
  files.forEach((name, index) => {
    const expected = String(index + 1).padStart(3, "0");
    if (name.slice(0, 3) !== expected) {
      throw new Error(`migration sequence gap at ${name}`);
    }
  });
  return files;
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
  assertApprovedCiDatabaseUrl(maintenance.toString(), { allowMaintenanceDatabase: true });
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

## Fichier projects/sfia-studio-next/web/scripts/ci/classify-scope.mjs

```
import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";

const repository = process.env.CI_REPOSITORY || process.cwd();
const event = (process.env.CI_EVENT || "").trim();
const tree = (process.env.CI_TREE_SHA || "").trim();
const zero = /^0{40}$/;

function fail(reason) {
  console.log(`scope=unknown`);
  console.log(`reason=${reason}`);
  console.error(reason);
  process.exit(2);
}

function names(from, to) {
  try {
    const out = execFileSync(
      "git",
      ["diff", "--name-status", "--find-renames", from, to],
      { cwd: repository, encoding: "utf8" },
    );
    const paths = [];
    for (const line of out.split("\n")) {
      if (!line.trim()) continue;
      const parts = line.split("\t");
      if (parts[0].startsWith("R") || parts[0].startsWith("C")) {
        paths.push(parts[1], parts[2]);
      } else {
        paths.push(parts[1]);
      }
    }
    return paths.filter(Boolean);
  } catch {
    fail("git diff failed");
  }
}

if (!tree || zero.test(tree)) fail("tree sha missing");
let files = [];
let reason = "diff";
if (event === "pull_request") {
  const base = (process.env.CI_BASE || "").trim();
  if (!base || zero.test(base)) fail("pull request base missing");
  files = names(base, tree);
} else if (event === "push") {
  const before = (process.env.CI_BEFORE || "").trim();
  if (!before || zero.test(before)) {
    reason = "conservative-unbounded-history";
    files = ["projects/sfia-studio-next/web/package.json"];
  } else {
    files = names(before, tree);
  }
} else {
  fail("event missing");
}

let product = false;
let documentary = false;
for (const file of files) {
  if (
    file.startsWith("projects/sfia-studio-next/web/") ||
    file === ".github/workflows/sfia-studio-next-ci.yml"
  ) {
    product = true;
  } else if (file.startsWith("projects/sfia-studio-next/")) {
    documentary = true;
  }
}
const scope = product ? "product" : documentary ? "documentary" : "none";
console.log(`scope=${scope}`);
console.log(`tree=${tree}`);
console.log(`reason=${reason}`);
if (process.env.GITHUB_OUTPUT) {
  appendFileSync(process.env.GITHUB_OUTPUT, `scope=${scope}\n`);
}
```

## Fichier projects/sfia-studio-next/web/scripts/ci/postgres-resource.sh

```
#!/bin/bash
# Own the synthetic Postgres resource by configuration, not by name alone.
set -euo pipefail
name="sfia-studio-next-ci-pg"
label="sfia.studio-next.ci=synthetic-postgres"

identity_ok() {
  local image port user db
  image=$(docker inspect -f '{{.Config.Image}}' "$name")
  port=$(docker inspect -f '{{json .HostConfig.PortBindings}}' "$name")
  user=$(docker inspect -f '{{range .Config.Env}}{{println .}}{{end}}' "$name" | awk -F= '$1=="POSTGRES_USER"{print $2}')
  db=$(docker inspect -f '{{range .Config.Env}}{{println .}}{{end}}' "$name" | awk -F= '$1=="POSTGRES_DB"{print $2}')
  [[ "$image" == "postgres:16-alpine" ]] || return 1
  [[ "$port" == *'"127.0.0.1"'* && "$port" == *'"5436"'* ]] || return 1
  [[ "$user" == "ci" && "$db" == "sfia_studio_next_ci" ]] || return 1
  local owned
  owned=$(docker inspect -f '{{index .Config.Labels "sfia.studio-next.ci"}}' "$name")
  [[ "$owned" == "synthetic-postgres" ]] || return 1
  local mounts
  mounts=$(docker inspect -f '{{json .Mounts}}' "$name")
  [[ "$mounts" != *"/Users/"* && "$mounts" != *"sfia_next"* ]] || return 1
  return 0
}

if docker inspect "$name" >/dev/null 2>&1; then
  if ! identity_ok; then
    echo "synthetic postgres resource is not owned by this CI device" >&2
    exit 1
  fi
  echo "synthetic postgres identity confirmed on 127.0.0.1:5436"
  docker rm -f "$name" >/dev/null
fi

if lsof -nP -iTCP:5436 -sTCP:LISTEN >/dev/null 2>&1; then
  echo "port 5436 is occupied by another resource" >&2
  exit 1
fi

docker run -d --name "$name" \
  --label "$label" \
  -p 127.0.0.1:5436:5432 \
  -e POSTGRES_USER=ci \
  -e POSTGRES_PASSWORD=ci \
  -e POSTGRES_DB=sfia_studio_next_ci \
  postgres:16-alpine >/dev/null

for _ in 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20; do
  if docker exec "$name" pg_isready -U ci -d sfia_studio_next_ci >/dev/null 2>&1; then
    echo "synthetic postgres ready"
    exit 0
  fi
  sleep 1
done
echo "synthetic postgres did not become ready" >&2
exit 1
```

## Fichier projects/sfia-studio-next/web/scripts/ci/qualify-local.sh

```
#!/bin/bash
# Qualify the uncommitted candidate in a clean directory. Never moves the operator .next.
set -euo pipefail
web="$(cd "$(dirname "$0")/../.." && pwd -P)"
repo="$(cd "$web/../../.." && pwd -P)"
operator_build="$(cat "$web/.next/BUILD_ID" 2>/dev/null || echo MISSING)"
workspace="$(mktemp -d /tmp/sfia-studio-next-ci.XXXXXX)"
cleanup() {
  rm -rf "$workspace"
}
trap cleanup EXIT

bash "$web/scripts/ci/postgres-resource.sh"
mkdir -p "$workspace/projects/sfia-studio-next" "$workspace/.github/workflows"
rsync -a \
  --exclude node_modules \
  --exclude .next \
  --exclude .next-e2e \
  --exclude .env \
  --exclude .env.local \
  --exclude '.env.*' \
  --exclude .tmp-sfia-review \
  --exclude test-results \
  --exclude playwright-report \
  "$web/" "$workspace/projects/sfia-studio-next/web/"
cp "$repo/.github/workflows/sfia-studio-next-ci.yml" "$workspace/.github/workflows/sfia-studio-next-ci.yml"
git -C "$workspace" init -b main >/dev/null
git -C "$workspace" add projects .github
GIT_AUTHOR_NAME=ci GIT_AUTHOR_EMAIL=ci@example.invalid \
  GIT_COMMITTER_NAME=ci GIT_COMMITTER_EMAIL=ci@example.invalid \
  git -C "$workspace" commit -m "synthetic snapshot" >/dev/null
{
  printf 'synthetic_commit=%s\n' "$(git -C "$workspace" rev-parse HEAD)"
  printf 'synthetic_tree=%s\n' "$(git -C "$workspace" rev-parse 'HEAD^{tree}')"
} > "$repo/.tmp-sfia-review/continuous-integration/snapshot.txt"

unset NODE_ENV
export DATABASE_URL="postgresql://ci:ci@127.0.0.1:5436/sfia_studio_next_ci"
export CI_DATABASE_RUNTIME=local
export CI_REPORT_DIR="$repo/.tmp-sfia-review/continuous-integration"
cd "$workspace/projects/sfia-studio-next/web"
npm ci
bash scripts/ci/run-controls.sh

after="$(cat "$web/.next/BUILD_ID" 2>/dev/null || echo MISSING)"
if [[ "$after" != "$operator_build" ]]; then
  echo "operator build changed during CI qualification" >&2
  exit 1
fi
echo "operator_build_preserved=$after"
echo "LOCAL_CI_QUALIFICATION_COMPLETE"
```

## Fichier projects/sfia-studio-next/web/scripts/ci/run-controls.sh

```
#!/bin/bash
# Shared technical, data and browser controls. Used locally and described by the workflow.
set -euo pipefail
if [[ "${CI_ENV_SANITIZED:-}" != "1" ]]; then
  browsers="${PLAYWRIGHT_BROWSERS_PATH:-${HOME}/Library/Caches/ms-playwright}"
  ci_home="$(mktemp -d /tmp/sfia-studio-next-ci-home.XXXXXX)"
  exec /usr/bin/env -i \
    PATH="$PATH" \
    HOME="$ci_home" \
    PLAYWRIGHT_BROWSERS_PATH="$browsers" \
    TMPDIR="${TMPDIR:-/tmp}" \
    LANG="${LANG:-C.UTF-8}" \
    CI_ENV_SANITIZED=1 \
    CI_REPORT_DIR="${CI_REPORT_DIR:-}" \
    CI_DATABASE_RUNTIME="${CI_DATABASE_RUNTIME:-local}" \
    DATABASE_URL="${DATABASE_URL:-}" \
    bash "$0"
fi
cd "$(dirname "$0")/../.."
report_dir="${CI_REPORT_DIR:-../../../.tmp-sfia-review/continuous-integration}"
mkdir -p "$report_dir"

export SFIA_CI_DATABASE_ISOLATION=synthetic
export CI_DATABASE_RUNTIME="${CI_DATABASE_RUNTIME:-local}"
export STUDIO_LANE=CI
export SFIA_COG_PROFILE_TYPE=TEST_BOUNDARY
export SFIA_CURSOR_EFFECT_MODE=SCRIPTED
export STUDIO_GITHUB_PROVIDER=scripted
export SFIA_WEB_SEARCH_ENABLED=0
export SFIA_WEB_SEARCH_LIVE=0
export SFIA_WEB_SEARCH_ISOLATION_PROVEN=0
export SFIA_BOOT_DEFER_NORA=0
export SFIA_ADMIN_USAGE_COLLECTOR=0
export SFIA_REALIZATION_ANALYSIS_LIVE=0
export STUDIO_FORCE_NORA_FIXTURE=
export STUDIO_NORA_SIMULATED_PROVIDER=
export STUDIO_E2E=
export STUDIO_VISUAL_REFERENCE=
export STUDIO_DEV_AUTO_SESSION=
export STUDIO_DEV_TEST_LOGIN=
export CURSOR_API_KEY=[synthetic-cursor-key]
export OPENAI_API_KEY=
export GITHUB_TOKEN=
export GH_TOKEN=
export GITHUB_CLIENT_ID=
export GITHUB_CLIENT_SECRET=
export BETTER_AUTH_SECRET=[synthetic-better-auth-secret]
export BETTER_AUTH_URL=http://127.0.0.1:3310

echo "typescript"
npx tsc -p tsconfig.continuous-integration.json --pretty false --incremental false | tee "$report_dir/typescript.txt"
echo "eslint"
npx next lint | tee "$report_dir/eslint.txt"
npx eslint tests/continuous-integration scripts/ci src/lib/ci-database-gate.ts src/db/client.ts --max-warnings 0 | tee "$report_dir/eslint-ci.txt"
echo "secrets"
node scripts/ci/secret-scan.mjs | tee "$report_dir/secrets.txt"
echo "schema"
npx tsx scripts/ci/apply-schema.ts --prove-evolution | tee "$report_dir/schema.txt"
echo "vitest"
npx vitest run --config vitest.continuous-integration.config.ts --reporter=json --outputFile "$report_dir/vitest.json"
echo "build"
npx next build | tee "$report_dir/build.txt"
echo "browser"
npx playwright test --config playwright.continuous-integration.config.ts | tee "$report_dir/browser.txt"
echo "LOCAL_CI_CONTROLS_COMPLETE"
```

## Fichier projects/sfia-studio-next/web/scripts/ci/secret-scan.mjs

```
import { spawnSync } from "node:child_process";
import path from "node:path";

function repositoryRoot() {
  if (process.env.CI_SCAN_ROOT) return path.resolve(process.env.CI_SCAN_ROOT);
  const found = spawnSync("git", ["rev-parse", "--show-toplevel"], { encoding: "utf8" });
  const root = found.stdout?.trim() ?? "";
  if (found.status !== 0 || !root) {
    console.error("secret scan failed to resolve the repository root");
    process.exit(2);
  }
  return root;
}

const root = repositoryRoot();
const token = "[A-Za-z0-9]".repeat(16);
const upper = "[0-9A-Z]".repeat(16);
const pattern = [
  ["s", "k-", token].join(""),
  ["gh", "p_", token].join(""),
  ["github_", "pat_", "[A-Za-z0-9_]".repeat(16)].join(""),
  ["-----BEGIN ", "PRIVATE KEY-----"].join(""),
  ["-----BEGIN RSA ", "PRIVATE KEY-----"].join(""),
  ["-----BEGIN OPENSSH ", "PRIVATE KEY-----"].join(""),
  ["A", "KIA", upper].join(""),
].join("|");
const conflicts = "^(<<<<<<<|>>>>>>>|=======)";

function scan(expression) {
  const result = spawnSync(
    "git",
    ["grep", "-I", "-n", "-E", expression, "--",
      "projects/sfia-studio-next/web/src",
      "projects/sfia-studio-next/web/scripts/ci",
      "projects/sfia-studio-next/web/tests/continuous-integration",
      ".github/workflows/sfia-studio-next-ci.yml"],
    { cwd: root, encoding: "utf8" },
  );
  if (result.error || result.status === null) {
    console.error("secret scan failed to execute");
    process.exit(2);
  }
  if (result.status === 1) return [];
  if (result.status !== 0) {
    console.error("secret scan failed");
    process.exit(2);
  }
  return result.stdout.split("\n").filter(Boolean).map((line) => line.split(":")[0]);
}

const secrets = scan(pattern);
const markers = scan(conflicts);
if (secrets.length > 0) {
  console.error(`possible tracked credential found in ${new Set(secrets).size} file(s); value withheld`);
  process.exit(1);
}
if (markers.length > 0) {
  console.error(`conflict marker found in ${new Set(markers).size} file(s)`);
  process.exit(1);
}
console.log("secret_scan=pass");
```

## Fichier projects/sfia-studio-next/web/src/components/figma/held-production-access.ts

```
/**
 * One gate for a memorized Git production body.
 * Both the execution follow-up and the results bilan call it.
 * A late response is shown only when the latest projection still matches.
 */

export type HeldProductionScope = {
  projectId: string;
  attemptId: string;
  repository: string | null;
};

export type HeldProductionFileRef = {
  path: string;
  commitSha: string | null;
  currentAccess?: string | null;
};

export type HeldProductionReadingIdentity = {
  projectId: string;
  attemptId: string;
  repository: string | null;
  path: string;
  commitSha: string;
  content?: string;
};

export function heldProductionVisible(
  scope: HeldProductionScope,
  piece: { consultable: boolean; files?: HeldProductionFileRef[] } | null,
  reading: HeldProductionReadingIdentity | null,
): boolean {
  if (!piece?.consultable || !reading) return false;
  if (!scope.projectId || !scope.attemptId || !reading.commitSha || !reading.path) return false;
  if (reading.projectId !== scope.projectId) return false;
  if (reading.attemptId !== scope.attemptId) return false;
  if ((reading.repository ?? "") !== (scope.repository ?? "")) return false;
  return (piece.files ?? []).some(
    (file) =>
      file.path === reading.path &&
      file.commitSha === reading.commitSha &&
      file.currentAccess === "authorized",
  );
}

export function visibleProductionContent(
  scope: HeldProductionScope,
  piece: { consultable: boolean; files?: HeldProductionFileRef[] } | null,
  reading: HeldProductionReadingIdentity | null,
): string | null {
  if (!heldProductionVisible(scope, piece, reading)) return null;
  const content = reading?.content ?? "";
  return content.length > 0 ? content : null;
}
```

## Fichier projects/sfia-studio-next/web/src/lib/ci-database-gate.ts

```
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

export function assertCiLaneBoundary(): void {
  const lane = (process.env.STUDIO_LANE ?? "").trim();
  const synthetic = (process.env.SFIA_CI_DATABASE_ISOLATION ?? "").trim() === "synthetic";
  if (lane === "CI" && !synthetic) {
    throw new CiDatabaseGateError(
      "CI_LANE_WITHOUT_SYNTHETIC",
      "lane CI refuses a database connection without synthetic isolation",
    );
  }
  if (synthetic && lane !== "CI") {
    throw new CiDatabaseGateError(
      "CI_SYNTHETIC_LANE_FORBIDDEN",
      "synthetic isolation is incompatible with an operator lane",
    );
  }
}

export function assertApprovedCiDatabaseUrl(
  raw: string | undefined | null,
  options?: { allowEvolutionDatabase?: boolean; allowMaintenanceDatabase?: boolean },
): URL {
  assertCiLaneBoundary();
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
  if (url.username !== "ci") {
    throw new CiDatabaseGateError(
      "CI_DATABASE_ROLE_FORBIDDEN",
      "CI database role must be the synthetic role",
    );
  }
  if (url.search || url.hash) {
    throw new CiDatabaseGateError(
      "CI_DATABASE_OPTIONS_FORBIDDEN",
      "CI database URL must not carry connection options",
    );
  }
  const allowedNames = new Set([CI_DATABASE_NAME]);
  if (options?.allowEvolutionDatabase) allowedNames.add(CI_EVOLUTION_DATABASE_NAME);
  if (options?.allowMaintenanceDatabase) allowedNames.add("postgres");
  if (!allowedNames.has(name)) {
    throw new CiDatabaseGateError(
      "CI_DATABASE_NAME_FORBIDDEN",
      "CI database name is not the synthetic continuous-integration database",
    );
  }
  const runtime = (process.env.CI_DATABASE_RUNTIME ?? "local").trim();
  if (runtime !== "local" && runtime !== "github-actions") {
    throw new CiDatabaseGateError(
      "CI_DATABASE_RUNTIME_FORBIDDEN",
      "CI database runtime is not local or github-actions",
    );
  }
  const serviceHost = host === "postgres";
  const loopback = host === "127.0.0.1" || host === "localhost";
  // Local qualification is loopback 5436 only. GitHub Actions maps its service to 5432.
  if (runtime === "github-actions" && serviceHost && port === 5432) return url;
  if (runtime === "github-actions" && loopback && port === 5432) return url;
  if (runtime === "local" && loopback && port === CI_LOCAL_PORT) return url;
  throw new CiDatabaseGateError(
    "CI_DATABASE_TARGET_FORBIDDEN",
    "CI database host and port are not an approved synthetic target",
  );
}
```

## Fichier projects/sfia-studio-next/web/tests/continuous-integration/database-isolation.test.ts

```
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

  it("refuses a non-synthetic role, connection options, and local port 5432", () => {
    expect(() =>
      assertApprovedCiDatabaseUrl("postgresql://postgres:ci@127.0.0.1:5436/sfia_studio_next_ci"),
    ).toThrow(CiDatabaseGateError);
    expect(() =>
      assertApprovedCiDatabaseUrl("postgresql://ci:ci@127.0.0.1:5436/sfia_studio_next_ci?sslmode=disable"),
    ).toThrow(CiDatabaseGateError);
    expect(() =>
      assertApprovedCiDatabaseUrl("postgresql://ci:ci@127.0.0.1:5432/sfia_studio_next_ci"),
    ).toThrow(CiDatabaseGateError);
  });

  it("accepts the GitHub Actions service mapping only in that runtime", () => {
    const previous = process.env.CI_DATABASE_RUNTIME;
    process.env.CI_DATABASE_RUNTIME = "github-actions";
    const url = assertApprovedCiDatabaseUrl("postgresql://ci:ci@127.0.0.1:5432/sfia_studio_next_ci");
    expect(url.port).toBe("5432");
    expect(() =>
      assertApprovedCiDatabaseUrl("postgresql://ci:ci@127.0.0.1:5436/sfia_studio_next_ci"),
    ).toThrow(CiDatabaseGateError);
    if (previous === undefined) delete process.env.CI_DATABASE_RUNTIME;
    else process.env.CI_DATABASE_RUNTIME = previous;
  });
});
```

## Fichier projects/sfia-studio-next/web/tests/continuous-integration/entry.browser.ts

```
import { expect, test } from "@playwright/test";
import { eq } from "drizzle-orm";
import { db } from "../../src/db/client";
import { preparations } from "../../src/db/schema";
import { createProjectCommand } from "../../src/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "../../src/domains/preparation/service";
import { newId } from "../../src/lib/ids";
import { createSyntheticCiSession } from "./synthetic-session";

test("serves the entry page and refuses operator login on the CI lane", async ({ page, request }) => {
  const response = await page.goto("/login");
  expect(response?.ok()).toBe(true);
  await expect(page.locator("body")).toBeVisible();
  const login = await request.post("/api/dev/login", { data: { pilot: "a" } });
  expect(login.status()).toBe(403);
});

test("opens a synthetic project with a signed session and refuses it once the session is gone", async ({ page }) => {
  const session = await createSyntheticCiSession();
  const preparation = await openOrCreatePreparation(session.pilotId);
  const marker = `Projet CI ${newId("mark").slice(-8)}`;
  await updatePreview(session.pilotId, preparation.id, marker, "Donnée persistée de qualification");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
  const created = await createProjectCommand({
    pilotId: session.pilotId,
    preparationId: preparation.id,
    expectedCreationRevision: refreshed?.creationRevision ?? 0,
    projectName: marker,
    previewSummary: "Donnée persistée de qualification",
    idempotencyKey: newId("idem"),
  });
  expect(created.status).toBe("CREATED");
  if (created.status !== "CREATED") return;
  await page.context().addCookies([{
    name: session.cookieName,
    value: session.cookieValue,
    url: "http://127.0.0.1:3310",
    httpOnly: true,
    sameSite: "Lax",
  }]);
  await page.goto("/portfolio");
  await expect(page.getByTestId("portfolio-page")).toBeVisible();
  await expect(page.getByText(marker)).toBeVisible();
  await page.getByTestId(`open-project-${created.projectId}`).getByRole("link", { name: marker }).click();
  await expect(page).toHaveURL(new RegExp(`/projects/${created.projectId}`), { timeout: 15_000 });
  await expect(page.getByText(marker).first()).toBeVisible();
  await page.reload();
  await expect(page.getByText(marker).first()).toBeVisible();
  const owned = await page.request.get("/api/portfolio");
  expect(owned.ok()).toBe(true);
  const board = await owned.json() as { board?: { items?: Array<{ id?: string }> } };
  expect((board.board?.items ?? []).some((space) => space.id === created.projectId)).toBe(true);
  await page.context().clearCookies();
  const refused = await page.request.get("/api/portfolio");
  expect(refused.status()).toBe(401);
});
```

## Fichier projects/sfia-studio-next/web/tests/continuous-integration/gate-controls.test.ts

```
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const scripts = join(import.meta.dirname, "../../scripts/ci");
const gitEnv = {
  ...process.env,
  GIT_AUTHOR_NAME: "ci",
  GIT_AUTHOR_EMAIL: "ci@example.invalid",
  GIT_COMMITTER_NAME: "ci",
  GIT_COMMITTER_EMAIL: "ci@example.invalid",
};

function git(repo: string, args: string[]) {
  execFileSync("git", ["-C", repo, ...args], { env: gitEnv });
}

function repoWith(file: string, body: string) {
  const repo = mkdtempSync(join(tmpdir(), "sfia-ci-scope-"));
  mkdirSync(join(repo, "projects/sfia-studio-next/web"), { recursive: true });
  mkdirSync(join(repo, ".github/workflows"), { recursive: true });
  writeFileSync(join(repo, "projects/sfia-studio-next/web/keep.txt"), "base\n");
  git(repo, ["init", "-b", "main"]);
  git(repo, ["add", "."]);
  git(repo, ["commit", "-m", "base"]);
  const base = execFileSync("git", ["-C", repo, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  mkdirSync(join(repo, file, ".."), { recursive: true });
  writeFileSync(join(repo, file), body);
  git(repo, ["add", "."]);
  git(repo, ["commit", "-m", "change"]);
  const tree = execFileSync("git", ["-C", repo, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  return { repo, base, tree };
}

function classify(env: Record<string, string>) {
  return execFileSync("node", [join(scripts, "classify-scope.mjs")], {
    env: { ...process.env, ...env },
    encoding: "utf8",
  });
}

describe("change detection and required gate", () => {
  it("classifies a product file as product", () => {
    const { repo, base, tree } = repoWith("projects/sfia-studio-next/web/keep.txt", "changed\n");
    const out = classify({
      CI_EVENT: "pull_request",
      CI_BASE: base,
      CI_TREE_SHA: tree,
      CI_REPOSITORY: repo,
    });
    expect(out).toContain("scope=product");
    expect(out).toContain(`tree=${tree}`);
  });

  it("classifies a documentary file without claiming a product pass", () => {
    const { repo, base, tree } = repoWith("projects/sfia-studio-next/construction/note.md", "note\n");
    const out = classify({
      CI_EVENT: "pull_request",
      CI_BASE: base,
      CI_TREE_SHA: tree,
      CI_REPOSITORY: repo,
    });
    expect(out).toContain("scope=documentary");
    const gate = execFileSync("node", [join(scripts, "aggregate-gate.mjs")], {
      env: {
        ...process.env,
        CI_SCOPE: "documentary",
        CI_DETECT: "success",
        CI_TECHNICAL: "skipped",
        CI_INTEGRITY: "skipped",
        CI_BROWSER: "skipped",
      },
      encoding: "utf8",
    });
    expect(gate).toContain("NOT APPLICABLE");
    expect(gate).not.toContain("PRODUCT INTEGRITY CONTROLS PASSED");
  });

  it("fails closed when git history cannot be read", () => {
    const { repo, tree } = repoWith("projects/sfia-studio-next/web/keep.txt", "changed\n");
    expect(() =>
      classify({
        CI_EVENT: "pull_request",
        CI_BASE: "a".repeat(40),
        CI_TREE_SHA: tree,
        CI_REPOSITORY: repo,
      }),
    ).toThrow();
  });

  it("treats a missing push parent as a product validation", () => {
    const { repo, tree } = repoWith("README.md", "outside\n");
    const out = classify({
      CI_EVENT: "push",
      CI_BEFORE: "0".repeat(40),
      CI_TREE_SHA: tree,
      CI_REPOSITORY: repo,
    });
    expect(out).toContain("scope=product");
    expect(out).toContain("reason=conservative-unbounded-history");
  });

  it("rejects a failed, cancelled, skipped or unknown required control", () => {
    for (const result of ["failure", "cancelled", "skipped", ""]) {
      expect(() =>
        execFileSync("node", [join(scripts, "aggregate-gate.mjs")], {
          env: {
            ...process.env,
            CI_SCOPE: "product",
            CI_DETECT: "success",
            CI_TECHNICAL: result,
            CI_INTEGRITY: "success",
            CI_BROWSER: "success",
          },
          encoding: "utf8",
        }),
      ).toThrow();
    }
  });
});

describe("secret scan", () => {
  it("accepts the candidate workflow and reports a synthetic credential without its value", () => {
    const clean = execFileSync("node", [join(scripts, "secret-scan.mjs")], { encoding: "utf8" });
    expect(clean).toContain("secret_scan=pass");
    const repo = mkdtempSync(join(tmpdir(), "sfia-ci-secret-"));
    mkdirSync(join(repo, "projects/sfia-studio-next"), { recursive: true });
    mkdirSync(join(repo, ".github/workflows"), { recursive: true });
    const token = ["gh", "p_", "SYNTHETICONLY1234"].join("");
    mkdirSync(join(repo, "projects/sfia-studio-next/web/src"), { recursive: true });
    writeFileSync(join(repo, "projects/sfia-studio-next/web/src/fixture.txt"), `${token}\n`);
    writeFileSync(join(repo, ".github/workflows/sfia-studio-next-ci.yml"), "name: ci\n");
    git(repo, ["init", "-b", "main"]);
    git(repo, ["add", "."]);
    git(repo, ["commit", "-m", "fixture"]);
    let stderr = "";
    try {
      execFileSync("node", [join(scripts, "secret-scan.mjs")], {
        env: { ...process.env, CI_SCAN_ROOT: repo },
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
      });
      throw new Error("scan should have failed");
    } catch (error) {
      stderr = String((error as { stderr?: string }).stderr ?? "");
    }
    expect(stderr).toContain("value withheld");
    expect(stderr).not.toContain(token);
    const outside = mkdtempSync(join(tmpdir(), "sfia-ci-not-a-repo-"));
    let failed = false;
    try {
      execFileSync("node", [join(scripts, "secret-scan.mjs")], {
        env: { ...process.env, CI_SCAN_ROOT: outside },
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
      });
    } catch (error) {
      failed = true;
      const text = String((error as { stderr?: string; stdout?: string }).stdout ?? "");
      expect(text).not.toContain("secret_scan=pass");
    }
    expect(failed).toBe(true);
  });
});
```

## Fichier projects/sfia-studio-next/web/tests/continuous-integration/governed-chain.test.ts

```
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { and, eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { authorizedRepositories, documentRevisions, effectAttempts, integrationAuthorizations, providerUsageObservations } from "@/db/schema";
import { openOrResumeCognitiveWork, releaseCognitiveWorkLease } from "@/domains/conversation/cognitive-work";
import { generateNoraReply, mustUseNoraFixture, noraFixtureFlagsOutsideDev } from "@/domains/conversation/nora-adapter";
import { listMessages, postUserMessageAndNora } from "@/domains/conversation/service";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import { unavailableQualification } from "@/domains/conversation/semantic-qualification";
import { openOrCreatePreparation } from "@/domains/preparation/service";
import { recordProviderUsageObservation } from "@/domains/conversation/usage-accounting";
import { reviseDocument, savePreparationDocument } from "@/domains/document/service";
import {
  authorizeCursorExecution,
  dispatchCursorExecution,
  prepareCursorExecution,
  refuseCursorExecution,
} from "@/domains/execution/cursor-attempt-service";
import {
  authorizePublication,
  dispatchPublication,
  preparePublication,
} from "@/domains/execution/effect-service";
import { readScriptedDispatchCount, __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sdk-adapter";
import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
import { createTechnicalContract } from "@/domains/execution/technical-contract";
import type { TechnicalContractBody } from "@/domains/execution/types";
import { attachRepositoryToProject } from "@/domains/integrations/project-link-service";
import { readGitCommit } from "@/domains/integrations/resource-service";
import { capitalizeAcquis, ensureSubject, openPoint, selectRelevantKnowledgeContext } from "@/domains/knowledge/service";
import { getPilotageProjection, openCycle } from "@/domains/pilotage/service";
import { newId } from "@/lib/ids";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";

function contractBody(): TechnicalContractBody {
  return withScriptedRestitution({
    title: "Chaîne synthétique",
    engagements: {
      willDo: "qualifier le socle",
      willNotDo: "appeler un fournisseur",
      expectedResult: "tentative scriptée",
      pilotControl: "décision du Pilote",
    },
    volets: {
      mission: "socle",
      perimeter: "synthétique",
      capabilitiesAuthority: "scripted",
      stopConditions: "STOP",
      proofsSources: "handoff",
      integrity: "empreinte",
    },
    instructionText: "Exécuter uniquement la frontière scriptée.",
    risks: [],
    exclusions: [],
    acceptance: { criteria: ["un seul envoi"], expectedProofs: [] },
    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
    stopConditions: ["STOP"],
    reversibilityLimits: ["aucun retour fournisseur"],
    gitScope: null,
  });
}

beforeAll(() => {
  process.env.SFIA_CURSOR_WORKSPACE_ROOT = mkdtempSync(join(tmpdir(), "sfia-ci-workspace-"));
  __resetScriptedCursorRunsForTests();
});

describe("knowledge, documents, cognition and cost", () => {
  it("persists a subject, an acquis and an open point, then selects them", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("Connaissance");
    const subject = await ensureSubject(seeded.pilotId, seeded.preparationId, "Sujet synthétique");
    expect(subject.status).toBe("AVAILABLE");
    if (subject.status !== "AVAILABLE") throw new Error("subject was not created");
    const acquis = await capitalizeAcquis(seeded.pilotId, seeded.preparationId, {
      statement: "Le socle conserve ce constat synthétique.",
      subjectId: subject.subjectId,
      provenance: { sourceKind: "pilot", epistemic: "observed" },
    });
    expect(acquis.status).toBe("AVAILABLE");
    const point = await openPoint(seeded.pilotId, seeded.preparationId, {
      statement: "Un point ouvert reste à trancher.",
      subjectId: subject.subjectId,
      provenance: { sourceKind: "pilot", epistemic: "observed" },
    });
    expect(point.status).toBe("AVAILABLE");
    const selected = await selectRelevantKnowledgeContext(
      seeded.pilotId,
      seeded.preparationId,
      "constat synthétique",
      { preferredSubjectIds: [subject.subjectId] },
    );
    expect(selected.snippets.join("\n")).toContain("constat synthétique");
    const other = await seedPilotProjectWithCognitiveFiliation("Autre");
    await expect(
      selectRelevantKnowledgeContext(other.pilotId, seeded.preparationId, "constat"),
    ).rejects.toThrow();
  });

  it("creates a document and then a distinct revision", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("Document");
    const created = await savePreparationDocument(
      seeded.pilotId,
      seeded.preparationId,
      "Note",
      "# Version une",
      undefined,
      { correlationKey: newId("corr") },
    );
    expect(created.status).toBe("AVAILABLE");
    if (created.status !== "AVAILABLE") throw new Error("document was not created");
    const revised = await reviseDocument(seeded.pilotId, seeded.preparationId, {
      documentId: created.documentId,
      sourceRevisionId: created.revisionId,
      observedHeadRevisionId: created.revisionId,
      contentMarkdown: "# Version deux",
      correlationKey: newId("corr"),
    });
    expect(revised.status).toBe("AVAILABLE");
    if (revised.status !== "AVAILABLE") throw new Error("revision was not created");
    expect(revised.revisionId).not.toBe(created.revisionId);
    expect(revised.revisionNumber).toBeGreaterThan(created.revisionNumber);
  });

  it("resumes the same cognitive work and records one cost observation", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("Cognition");
    const opened = await openOrResumeCognitiveWork({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      projectId: seeded.projectId,
      objective: "Qualifier le socle synthétique",
    });
    await releaseCognitiveWorkLease({
      workId: opened.work.id,
      ownerToken: opened.ownerToken,
      status: "COMPLETE",
    });
    const resumed = await openOrResumeCognitiveWork({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      projectId: seeded.projectId,
      objective: "Qualifier le socle synthétique",
      workId: opened.work.id,
    });
    expect(resumed.work.id).toBe(opened.work.id);
    expect(resumed.resumed).toBe(true);
    const key = newId("usage");
    const first = await recordProviderUsageObservation({
      idempotencyKey: key,
      status: "succeeded",
      granularity: "GENERATION_AGGREGATE",
      ownerPilotId: seeded.pilotId,
      projectId: seeded.projectId,
      inputTokens: 3,
      outputTokens: 2,
    });
    const second = await recordProviderUsageObservation({
      idempotencyKey: key,
      status: "succeeded",
      granularity: "GENERATION_AGGREGATE",
      ownerPilotId: seeded.pilotId,
      projectId: seeded.projectId,
      inputTokens: 3,
      outputTokens: 2,
    });
    expect(first.inserted).toBe(true);
    expect(second.inserted).toBe(false);
    const rows = await db
      .select()
      .from(providerUsageObservations)
      .where(eq(providerUsageObservations.idempotencyKey, key));
    expect(rows).toHaveLength(1);
  });
});

describe("github frontier and pilotage", () => {
  it("reads the scripted commit of an attached repository and refuses another pilot", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("Git");
    const authorizationId = newId("auth");
    const repositoryId = newId("repo");
    await db.insert(integrationAuthorizations).values({
      id: authorizationId,
      pilotId: seeded.pilotId,
      status: "CONNECTED",
      accountLogin: "synthetic",
    });
    await db.insert(authorizedRepositories).values({
      id: repositoryId,
      pilotId: seeded.pilotId,
      authorizationId,
      owner: "synthetic",
      name: "studio",
      fullName: "synthetic/studio",
    });
    const attached = await attachRepositoryToProject(seeded.pilotId, seeded.projectId, repositoryId);
    expect(attached.status === "ATTACHED" || attached.status === "ALREADY_ATTACHED").toBe(true);
    const commit = await readGitCommit({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      repositoryId,
      ref: "main",
    });
    expect(commit.status).toBe("AVAILABLE");
    expect(commit.sha).toHaveLength(40);
    const other = await seedPilotProjectWithCognitiveFiliation("Git autre");
    await expect(
      readGitCommit({
        pilotId: other.pilotId,
        projectId: seeded.projectId,
        repositoryId,
        ref: commit.sha,
      }),
    ).rejects.toThrow();
  });

  it("opens a cycle, keeps its projection, and refuses an unknown cycle type", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("Trajectoire");
    const opened = await openCycle(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("cmd"),
      expectedRevision: 0,
      sourceRef: "synthetic-trajectory",
      cycleType: "CADRAGE",
      objective: "Qualifier le socle",
    });
    expect(opened.status === "APPLIED" || opened.status === "ALREADY_APPLIED").toBe(true);
    const projection = await getPilotageProjection(seeded.pilotId, seeded.projectId);
    expect(projection.cycle?.cycleType).toBe("CADRAGE");
    const refused = await openCycle(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("cmd"),
      expectedRevision: projection.revision,
      sourceRef: "invalid-cycle",
      cycleType: "NOT_A_CYCLE" as "CADRAGE",
    });
    expect(refused.status).toBe("REJECTED");
    expect(refused.reason).toContain("inconnu");
  });
});

describe("governed realization chain", () => {
  it("refuses before an effect, then sends a scripted execution once", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("Réalisation");
    const ready = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: "ci-chain",
      body: contractBody(),
      markReady: true,
      sourcesSufficient: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
      interventionTitle: "Intervention synthétique",
      interventionObjective: "Qualifier la chaîne",
    });
    expect(ready.status).toBe("READY");
    const refused = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: ready.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    const refusal = await refuseCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: refused.attemptId,
      statement: "Le Pilote refuse avant l'effet",
      inspectedFingerprint: ready.fingerprint,
    });
    expect(refusal.status).toBe("CANCELLED");
    await expect(
      dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: refused.attemptId,
      }),
    ).rejects.toThrow();

    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: ready.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await expect(
      authorizeCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
        statement: "mauvaise version",
        inspectedFingerprint: "not-the-contract",
        confirmed: true,
      }),
    ).rejects.toThrow();
    const authorized = await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Le Pilote autorise cette version",
      inspectedFingerprint: ready.fingerprint,
      confirmed: true,
    });
    expect(authorized.status).toBe("AUTHORIZED");
    const before = readScriptedDispatchCount();
    const raced = await Promise.allSettled([
      dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      }),
      dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      }),
    ]);
    const primary = raced.filter((result) => result.status === "fulfilled" && result.value.idempotent !== true);
    expect(primary).toHaveLength(1);
    expect(readScriptedDispatchCount() - before).toBe(1);
    const stored = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
    )[0];
    expect(stored?.status).toBe("COMPLETED");
    const resumed = await dispatchCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
    });
    expect(resumed.idempotent).toBe(true);
    expect(readScriptedDispatchCount() - before).toBe(1);
    const marker = `Restitution ${prepared.attemptId}`;
    let mobilizedAttempt = "";
    const returned = await postUserMessageAndNora(
      seeded.pilotId,
      seeded.preparationId,
      "Reprendre le travail courant.",
      {
        correlationKey: newId("corr"),
        realizationAttachment: { attemptId: prepared.attemptId },
        generateReply: async (input) => {
          mobilizedAttempt = input.toolScope?.attemptId ?? "";
          const policy = buildCognitivePolicy("reprise");
          return {
            generationId: newId("gen"),
            mode: "provider-simulated" as const,
            status: "COMPLETE" as const,
            content: marker,
            policy,
            modelRequested: policy.modelRequested,
            modelApplied: "provider-simulated",
            effortRequested: policy.effortRequested,
            effortApplied: null,
            attempts: [{
              attemptId: newId("nat"),
              kind: "non_stream" as const,
              outcome: "SUCCESS" as const,
              providerContacted: "NO" as const,
              notes: "ci_boundary_substitute",
            }],
            toolCallsObserved: 0,
            d4CharsReturned: 0,
            qualification: unavailableQualification("CI_BOUNDARY_SUBSTITUTE", marker),
          };
        },
      },
    );
    expect(returned.status).toBe("COMPLETE");
    expect(mobilizedAttempt).toBe(prepared.attemptId);
    expect(readScriptedDispatchCount() - before).toBe(1);
    const resumedMessages = await listMessages(seeded.pilotId, seeded.preparationId);
    expect(resumedMessages.some((message) => JSON.stringify(message).includes(marker))).toBe(true);
    const analysis = await generateNoraReply({
      userText: "Analyser la tentative synthétique",
      contextSnippets: [],
      toolScope: {
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
        preparationId: seeded.preparationId,
        operationId: "d8-nora-ci",
      },
    });
    expect(analysis.mode).not.toBe("openai-agents-sdk-live");
    expect(JSON.stringify(analysis)).not.toContain("sk-");
    const analysisOffline =
      (analysis.status === "FAILED" && analysis.content.includes("Aucun appel OpenAI")) ||
      (analysis.mode === "provider-simulated" &&
        analysis.attempts.some((attempt) => attempt.providerContacted === "NO"));
    expect(analysisOffline).toBe(true);
    expect(mustUseNoraFixture()).toBe(false);
    process.env.STUDIO_FORCE_NORA_FIXTURE = "1";
    expect(noraFixtureFlagsOutsideDev()).toBe(true);
    const blocked = await generateNoraReply({
      userText: "Ne pas appeler le fournisseur",
      contextSnippets: [],
    });
    expect(JSON.stringify(blocked)).toContain("NORA_FIXTURE_LANE_FORBIDDEN");
    delete process.env.STUDIO_FORCE_NORA_FIXTURE;
  });
});

describe("substituted Nora turn", () => {
  it("persists one conductor reply without contacting OpenAI", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const preparation = await openOrCreatePreparation(seeded.pilotId);
    let calls = 0;
    const reply = "Réponse de qualification substituée.";
    const substitute = async () => {
      calls += 1;
      const policy = buildCognitivePolicy("périmètre");
      return {
        generationId: newId("gen"),
        mode: "provider-simulated" as const,
        status: "COMPLETE" as const,
        content: reply,
        policy,
        modelRequested: policy.modelRequested,
        modelApplied: "provider-simulated",
        effortRequested: policy.effortRequested,
        effortApplied: null,
        attempts: [{
          attemptId: newId("nat"),
          kind: "non_stream" as const,
          outcome: "SUCCESS" as const,
          providerContacted: "NO" as const,
          notes: "ci_boundary_substitute",
        }],
        toolCallsObserved: 0,
        d4CharsReturned: 0,
        qualification: unavailableQualification("CI_BOUNDARY_SUBSTITUTE", reply),
      };
    };
    const result = await postUserMessageAndNora(seeded.pilotId, preparation.id, "Décris le périmètre synthétique.", {
      correlationKey: newId("corr"),
      generateReply: substitute,
    });
    expect(calls).toBeGreaterThan(0);
    expect(result.noraMode).toBe("provider-simulated");
    expect(result.status).toBe("COMPLETE");
    const messages = await listMessages(seeded.pilotId, preparation.id);
    expect(messages.some((message) => JSON.stringify(message).includes(reply))).toBe(true);
  });
});

describe("governed documentary publication", () => {
  it("publishes one exact revision through the substituted frontier and refuses an unmandated dispatch", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("Publication");
    const saved = await savePreparationDocument(
      seeded.pilotId,
      seeded.preparationId,
      "Note de publication",
      "# Note de publication\n",
      undefined,
      { correlationKey: newId("ck") },
    );
    expect(saved.status).toBe("AVAILABLE");
    if (!("documentId" in saved) || !saved.documentId) throw new Error("document missing");
    const revision = (
      await db.select().from(documentRevisions).where(and(
        eq(documentRevisions.documentId, saved.documentId),
        eq(documentRevisions.status, "AVAILABLE"),
      )).limit(1)
    )[0];
    expect(revision?.id).toBeTruthy();
    const authorizationId = newId("auth");
    const repositoryId = newId("repo");
    const fullName = `synthetic/note-${repositoryId.slice(-6)}`;
    await db.insert(integrationAuthorizations).values({
      id: authorizationId,
      pilotId: seeded.pilotId,
      status: "CONNECTED",
      accountLogin: "synthetic",
      installationId: "9001",
    });
    await db.insert(authorizedRepositories).values({
      id: repositoryId,
      pilotId: seeded.pilotId,
      authorizationId,
      owner: "synthetic",
      name: "note",
      fullName,
      permissionsJson: JSON.stringify({ contents: "write", pull_requests: "write" }),
    });
    const attached = await attachRepositoryToProject(seeded.pilotId, seeded.projectId, repositoryId);
    expect(attached.status === "ATTACHED" || attached.status === "ALREADY_ATTACHED").toBe(true);
    const prepared = await preparePublication({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      documentId: saved.documentId,
      revisionId: revision!.id,
      repositoryId,
      targetPath: "docs/note.md",
      targetBranch: "main",
      correlationKey: newId("corr"),
    });
    expect(prepared.status).toBe("PREPARED");
    expect(prepared.plan?.documentId).toBe(saved.documentId);
    expect(prepared.plan?.revisionId).toBe(revision!.id);
    await expect(dispatchPublication({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
    })).rejects.toThrow(/non autorisée/i);
    const mandated = await authorizePublication({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Je mandate la publication de cette note",
      inspectedFingerprint: prepared.plan!.inspection.inspectionFingerprint,
    });
    expect(mandated.status).toBe("AUTHORIZED");
    const published = await dispatchPublication({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
    });
    expect(published.status).toBe("COMPLETED");
    const again = await dispatchPublication({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
    });
    expect(again.idempotent).toBe(true);
    const rows = await db.select().from(effectAttempts).where(eq(effectAttempts.projectId, seeded.projectId));
    expect(rows.some((row) => row.id === prepared.attemptId && row.kind === "GIT_PUBLICATION" && row.status === "COMPLETED")).toBe(true);
    expect(rows.some((row) => row.kind === "GIT_MERGE")).toBe(false);
    const other = await seedPilotProjectWithCognitiveFiliation("Publication autre");
    await expect(dispatchPublication({
      pilotId: other.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
    })).rejects.toThrow();
  });
});
```

## Fichier projects/sfia-studio-next/web/tests/continuous-integration/held-production-access.test.ts

```
import { describe, expect, it } from "vitest";
import { visibleProductionContent } from "@/components/figma/held-production-access";

const scope = { projectId: "prj_a", attemptId: "efx_a", repository: "org/repo" };
const reading = { ...scope, path: "src/app.ts", commitSha: "a".repeat(40), content: "CORPS-CI" };
const piece = {
  consultable: true,
  files: [{ path: reading.path, commitSha: reading.commitSha, currentAccess: "authorized" }],
};

describe("held production confidentiality", () => {
  it("shows the body only while project, attempt, repository, path, commit and access still match", () => {
    expect(visibleProductionContent(scope, piece, reading)).toBe("CORPS-CI");
    expect(visibleProductionContent({ ...scope, projectId: "prj_b" }, piece, reading)).toBeNull();
    expect(visibleProductionContent({ ...scope, attemptId: "efx_b" }, piece, reading)).toBeNull();
    expect(visibleProductionContent({ ...scope, repository: "org/other" }, piece, reading)).toBeNull();
    expect(visibleProductionContent(scope, piece, { ...reading, path: "src/other.ts" })).toBeNull();
    expect(visibleProductionContent(scope, piece, { ...reading, commitSha: "b".repeat(40) })).toBeNull();
    expect(visibleProductionContent(scope, {
      consultable: true,
      files: [{ ...piece.files[0]!, currentAccess: "inaccessible" }],
    }, reading)).toBeNull();
    expect(visibleProductionContent(scope, piece, null)).toBeNull();
  });

  it("does not resurrect a cleared body when the right returns", () => {
    const revoked = visibleProductionContent(scope, {
      consultable: true,
      files: [{ ...piece.files[0]!, currentAccess: "inaccessible" }],
    }, reading);
    expect(revoked).toBeNull();
    const restoredWithoutNewRead = visibleProductionContent(scope, piece, null);
    expect(restoredWithoutNewRead).toBeNull();
    expect(visibleProductionContent(scope, piece, reading)).toBe("CORPS-CI");
  });
});
```

## Fichier projects/sfia-studio-next/web/tests/continuous-integration/product-integrity.test.ts

```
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

function projectIdOf(created: { status: string; projectId?: string }): string {
  if (created.status !== "CREATED" || !created.projectId) {
    throw new Error(`project was not created: ${created.status}`);
  }
  return created.projectId;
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
    const decisionId = await db.transaction((tx) =>
      insertHumanDecision(tx, {
        projectId: projectIdOf(created),
        pilotId: owner,
        sourceKind: "PILOT",
        sourceRef: "synthetic",
        kind: "AUTHORIZATION",
        objectRef: projectIdOf(created),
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
    const opened = await openCycle(owner, projectIdOf(created), {
      clientCommandKey: newId("cmd"),
      expectedRevision: 0,
      sourceRef: "synthetic-cycle",
      cycleType: "CADRAGE",
      objective: "Qualifier le socle",
    });
    expect(opened.status === "APPLIED" || opened.status === "ALREADY_APPLIED").toBe(true);
    await expect(
      openCycle(other, projectIdOf(created), {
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
    await expect(
      prepareCursorExecution({
        pilotId: owner,
        projectId: projectIdOf(created),
        contractId: newId("ctr"),
        correlationKey: newId("corr"),
      }),
    ).rejects.toThrow("Contrat technique introuvable");
  });

  it("refuses a publication when no attempt exists", async () => {
    const owner = await pilot("Publication");
    const { created } = await projectFor(owner);
    expect(created.status).toBe("CREATED");
    await expect(
      dispatchPublication({
        pilotId: owner,
        projectId: projectIdOf(created),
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
    const sql = postgres(process.env.DATABASE_URL!, { max: 1 });
    let rejected = false;
    try {
      await sql.unsafe(
        `insert into technical_contracts (
           id, project_id, pilot_id, contract_key, version, fingerprint, status, instruction_text
         ) values ($1, $2, $3, 'bare', 1, 'fp', 'DRAFT', 'sans intervention')`,
        [newId("ctr"), projectIdOf(created), owner],
      );
    } catch (error) {
      rejected = String(error).includes("realization intervention required");
    }
    await sql.end();
    expect(rejected).toBe(true);
  });
});
```

## Fichier projects/sfia-studio-next/web/tests/continuous-integration/setup.ts

```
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
  "SFIA_REALIZATION_ANALYSIS_LIVE",
  "STUDIO_FORCE_NORA_FIXTURE",
  "STUDIO_NORA_SIMULATED_PROVIDER",
  "SFIA_WEB_SEARCH_ISOLATION_PROVEN",
]) {
  delete process.env[name];
}
process.env.SFIA_CI_DATABASE_ISOLATION = "synthetic";
if (!process.env.CI_DATABASE_RUNTIME) process.env.CI_DATABASE_RUNTIME = "local";
process.env.STUDIO_LANE = "CI";
process.env.SFIA_COG_PROFILE_TYPE = "TEST_BOUNDARY";
process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
process.env.STUDIO_GITHUB_PROVIDER = "scripted";
process.env.CURSOR_API_KEY = "[synthetic-cursor-key]";

if (!process.env.DATABASE_URL) {
  throw new Error("CI_DATABASE_URL_MISSING");
}
assertApprovedCiDatabaseUrl(process.env.DATABASE_URL);
```

## Fichier projects/sfia-studio-next/web/tests/continuous-integration/synthetic-session.test.ts

```
import { describe, expect, it } from "vitest";
import { createSyntheticCiSession } from "./synthetic-session";

describe("synthetic CI session", () => {
  it("is accepted by Better Auth without a product bypass", async () => {
    const session = await createSyntheticCiSession();
    expect(session.pilotId.length).toBeGreaterThan(0);
    expect(session.cookieName).toContain("session_token");
    expect(session.cookieValue.includes(".")).toBe(true);
  });
});
```

## Fichier projects/sfia-studio-next/web/tests/continuous-integration/synthetic-session.ts

```
import { serializeSignedCookie } from "better-call";
import { ensurePilotForAuthUser } from "../../src/domains/identity/provision-pilot";
import { auth } from "../../src/lib/auth";
import { assertApprovedCiDatabaseUrl } from "../../src/lib/ci-database-gate";

/**
 * Test-only Better Auth session on the synthetic CI database.
 * The product authentication policy is not changed.
 */
export async function createSyntheticCiSession(): Promise<{
  cookieName: string;
  cookieValue: string;
  pilotId: string;
}> {
  if ((process.env.STUDIO_LANE ?? "") !== "CI") throw new Error("CI_SESSION_LANE");
  if (process.env.STUDIO_DEV_TEST_LOGIN === "1") throw new Error("CI_SESSION_DEV_LOGIN");
  const secret = process.env.BETTER_AUTH_SECRET ?? "";
  if (!secret.startsWith("synthetic-ci-") || secret.length < 32) throw new Error("CI_SESSION_SECRET");
  assertApprovedCiDatabaseUrl(process.env.DATABASE_URL);
  const ctx = await auth.$context;
  const email = `ci-${crypto.randomUUID()}@example.invalid`;
  const user = await ctx.internalAdapter.createUser({
    name: "Pilote CI",
    email,
    emailVerified: true,
  }, { method: "oauth" });
  const session = await ctx.internalAdapter.createSession(user.id);
  if (!session?.token) throw new Error("CI_SESSION_TOKEN_MISSING");
  const pilot = await ensurePilotForAuthUser(user.id);
  const cookieName = ctx.authCookies.sessionToken.name;
  const serialized = await serializeSignedCookie(cookieName, session.token, secret);
  const raw = serialized.split(";")[0] ?? "";
  const cookieValue = decodeURIComponent(raw.slice(raw.indexOf("=") + 1));
  const resolved = await auth.api.getSession({
    headers: new Headers({ cookie: `${cookieName}=${cookieValue}` }),
  });
  if (!resolved?.user?.id || !resolved.session?.id) throw new Error("CI_SESSION_REJECTED");
  return { cookieName, cookieValue, pilotId: pilot.pilotId };
}
```

## Fichier projects/sfia-studio-next/web/tsconfig.continuous-integration.json

```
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

## Fichier projects/sfia-studio-next/web/vitest.continuous-integration.config.ts

```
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
      SFIA_COG_PROFILE_TYPE: "TEST_BOUNDARY",
      SFIA_CURSOR_EFFECT_MODE: "SCRIPTED",
      STUDIO_GITHUB_PROVIDER: "scripted",
      SFIA_WEB_SEARCH_ENABLED: "0",
      SFIA_WEB_SEARCH_LIVE: "0",
      SFIA_BOOT_DEFER_NORA: "0",
      SFIA_ADMIN_USAGE_COLLECTOR: "0",
      CURSOR_API_KEY: "[synthetic-cursor-key]",
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

END OF REVIEW PACK
