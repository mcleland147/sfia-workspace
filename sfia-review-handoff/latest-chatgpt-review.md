# Review Pack FULL — parité CI worker d'extraction et intégration E1

Date : 2026-12-29 10:41 CET
Cycle principal : 07 — Intégration / DevOps
Séquences : 13 — PR readiness ; 14 — Post-merge
Profil : Critical
Typologie : INC
Justification : modification d'un workflow de qualification obligatoire, préservation de l'isolation du worker documentaire et intégration finale d'un candidat transverse déjà réceptionné par Morris.

## 1. Mandat Morris

Rétablir la parité entre la CI locale et la CI GitHub Actions concernant le worker d'extraction documentaire isolé. Lever le blocage de la PR #718 puis achever l'intégration de l'Ensemble 1 sur main.

Chaîne : diagnostic causal → correctif CI borné → validation locale → commit et push → CI GitHub pré-merge → merge conditionnel → CI post-merge → vérification distante → review pack et handoff final.

Ne pas rouvrir la construction fonctionnelle E1. Ne pas démarrer E2.

## 2. Git Truth Check

Initial :
- Workspace : `/Users/morris/Projects/sfia-wt-next-ml5-e1-a`
- Branche : `fix/next-ml5-consolidation-e1-a`
- HEAD : `e05a1dc888cd9a0c575e54f48a9d37b14ff23252`
- origin/main : `dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de`
- 32 ahead / 0 behind
- PR #718 OPEN, non mergée
- Worktree propre hors `.tmp-sfia-review/`
- Arbre web réceptionné : `f5c9649a0f5e0d42e756be0870db3e3f6e927b96`
- Handoff STOP d'entrée : `faa2d11ee5d72773b06bb4881fbe92e22e915e4a`, blob `f9285a1ac985112da4cdc4a215b1193727afe188`

Final :
- HEAD candidat : `a70ce4e23a34463e8467115fcb437b5a25807901`
- origin/main : `849d08b26267a615c0f2a285fbb4fd4948cf3dbc`
- Parents du merge : `dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de` `a70ce4e23a34463e8467115fcb437b5a25807901`
- Arbre web final : `efaf8488b04c0779615a641f6108ad6f69b8ffbe`
- Branche candidate conservée

## 3. Sources Git

- Guide `3315bbae4757ad42255d16cba47d9e32be2a7842`
- Template `f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1`
- ENV-01 `5d5fa3e50b10060bf9161bac5d22e6650819c477`
- Versioning `8bc93e0fafac0f981c446e978a37f5f93d183875`
- CKC 07 Integration/DevOps, 13 PR readiness, 14 Post-merge : applicables comme aides cognitives, sans autorité concurrente
- Workflow, `run-controls.sh`, worker, Dockerfile, service d'extraction, configs Vitest/Playwright, tests CI concernés
- PV E1-D, preuves E1-D, as-built, delivery-history, manifeste R01, roadmap, SEF, décisions applicables

## 4. Diagnostic causal

Run d'entrée `52470750736` :
- Technical integrity PASS
- Functional and data integrity 54/66
- Browser journey 12/13
- Next Required Gate FAIL

Les sources restaient `FAILED` / `WORKER_UNAVAILABLE`. `STUDIO_LANE=CI` sélectionne `sfia-next-extraction-ci`. Le workflow GitHub ne construisait ni ne démarrait ce worker. Les deux jobs ont des runners indépendants. La CI locale démarrait le worker, mais exigeait une image préexistante.

## 5. Correctif retenu

Création de `scripts/ci/extraction-worker.sh` justifiée : responsabilité partagée entre CI locale et GitHub, pour éviter de dupliquer construction, isolation, readiness et nettoyage.

Le script :
- refuse tout nom autre que `sfia-next-extraction-ci`
- construit l'image depuis le Dockerfile du candidat
- démarre le worker avec network none, read-only, tmpfs, no-new-privileges, cap-drop ALL, user node, limites mémoire/CPU/pids
- vérifie l'isolation
- prouve une extraction synthétique `AVAILABLE`
- échoue explicitement si le worker n'est pas prêt
- ne supprime que le conteneur CI

Le workflow GitHub prépare et nettoie le worker dans chacun des deux jobs. `SFIA_EXTRACTION_CONTAINER` est défini au niveau du job, car une variable d'étape n'est pas transmise automatiquement.

## 6. Blast radius

CI uniquement. Aucun code métier, test, migration, Dockerfile runtime, package ou runtime DEV/RECETTE modifié.

## 7. Fichier créé — contenu complet

`projects/sfia-studio-next/web/scripts/ci/extraction-worker.sh`

```bash
#!/usr/bin/env bash
# CI-only lifecycle of the isolated extraction worker.
# Builds from the candidate sources, starts one CI container, proves extraction,
# and removes only that CI container. Never touches DEV or RECETTE workers.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
IMAGE="${SFIA_EXTRACTION_IMAGE:-sfia-studio-next-extraction:e1a}"
NAME="sfia-next-extraction-ci"
REQUESTED="${SFIA_EXTRACTION_CONTAINER:-$NAME}"

fail() {
  echo "$1" >&2
  exit 1
}

assert_ci_identity() {
  [[ "$REQUESTED" == "$NAME" ]] || fail "CI extraction worker name must be ${NAME}"
}

inspect_field() {
  docker inspect -f "$1" "$NAME"
}

assert_isolation() {
  local network readonly user privileged caps security memory pids mounts env
  network=$(inspect_field '{{.HostConfig.NetworkMode}}')
  readonly=$(inspect_field '{{.HostConfig.ReadonlyRootfs}}')
  user=$(inspect_field '{{.Config.User}}')
  privileged=$(inspect_field '{{.HostConfig.Privileged}}')
  caps=$(inspect_field '{{json .HostConfig.CapDrop}}')
  security=$(inspect_field '{{json .HostConfig.SecurityOpt}}')
  memory=$(inspect_field '{{.HostConfig.Memory}}')
  pids=$(inspect_field '{{.HostConfig.PidsLimit}}')
  mounts=$(inspect_field '{{json .Mounts}}')
  env=$(inspect_field '{{range .Config.Env}}{{println .}}{{end}}')

  [[ "$network" == "none" ]] || fail "extraction worker network is not none"
  [[ "$readonly" == "true" ]] || fail "extraction worker filesystem is not read-only"
  [[ "$user" == "node" ]] || fail "extraction worker user is not node"
  [[ "$privileged" == "false" ]] || fail "extraction worker is privileged"
  [[ "$caps" == *'"ALL"'* ]] || fail "extraction worker capabilities are not dropped"
  [[ "$security" == *'no-new-privileges'* ]] || fail "extraction worker allows privilege elevation"
  [[ "$memory" == "1073741824" ]] || fail "extraction worker memory limit is missing"
  [[ "$pids" == "256" ]] || fail "extraction worker process limit is missing"
  [[ "$mounts" != *"/Users/"* && "$mounts" != *"sfia_next"* ]] || fail "extraction worker mounts host product data"
  [[ "$env" != *"DATABASE_URL="* ]] || fail "extraction worker received DATABASE_URL"
}

prove_ready() {
  local ready=0
  local out=""
  for _ in $(seq 1 30); do
    if out=$(printf 'ci-ready' | docker exec -i -e SFIA_EXTRACT_FILENAME_B64="$(printf 'ready.txt' | base64)" "$NAME" npx tsx scripts/extract-stdin.ts); then
      if printf '%s' "$out" | grep -q '"status":"AVAILABLE"'; then
        ready=1
        break
      fi
    fi
    sleep 1
  done
  [[ "$ready" == "1" ]] || fail "extraction worker CI not ready"
  echo "extraction worker CI ready in ${NAME}"
}

up() {
  assert_ci_identity
  command -v docker >/dev/null 2>&1 || fail "docker is required to prepare the CI extraction worker"
  docker build -t "$IMAGE" -f "$ROOT/extraction/Dockerfile" "$ROOT"
  docker rm -f "$NAME" >/dev/null 2>&1 || true
  docker run -d \
    --name "$NAME" \
    --network none \
    --memory 1g \
    --cpus 1 \
    --pids-limit 256 \
    --read-only \
    --tmpfs /tmp:rw,noexec,nosuid,size=256m \
    --security-opt no-new-privileges \
    --cap-drop ALL \
    --user node \
    "$IMAGE" >/dev/null
  assert_isolation
  prove_ready
}

down() {
  assert_ci_identity
  if docker inspect "$NAME" >/dev/null 2>&1; then
    docker rm -f "$NAME" >/dev/null
  fi
}

case "${1:-}" in
  up) up ;;
  down) down ;;
  *) fail "usage: extraction-worker.sh up|down" ;;
esac
```

## 8. Diff workflow

```diff
diff --git a/.github/workflows/sfia-studio-next-ci.yml b/.github/workflows/sfia-studio-next-ci.yml
index 59172f9a0..0cb5171f9 100644
--- a/.github/workflows/sfia-studio-next-ci.yml
+++ b/.github/workflows/sfia-studio-next-ci.yml
@@ -108,6 +108,7 @@ jobs:
       SFIA_WEB_SEARCH_LIVE: "0"
       SFIA_BOOT_DEFER_NORA: "0"
       SFIA_ADMIN_USAGE_COLLECTOR: "0"
+      SFIA_EXTRACTION_CONTAINER: sfia-next-extraction-ci
       CURSOR_API_KEY: synthetic-ci-not-a-credential
       BETTER_AUTH_SECRET: synthetic-ci-better-auth-not-a-secret
       BETTER_AUTH_URL: http://127.0.0.1:3310
@@ -119,6 +120,8 @@ jobs:
           cache: npm
           cache-dependency-path: projects/sfia-studio-next/web/package-lock.json
       - run: npm ci
+      - name: Prepare isolated extraction worker
+        run: bash scripts/ci/extraction-worker.sh up
       - name: Fresh install and representative evolution
         env:
           OPENAI_API_KEY: ""
@@ -131,6 +134,9 @@ jobs:
           GITHUB_TOKEN: ""
           GH_TOKEN: ""
         run: npx vitest run --config vitest.continuous-integration.config.ts
+      - name: Stop isolated extraction worker
+        if: always()
+        run: bash scripts/ci/extraction-worker.sh down

   browser:
     name: Browser journey
@@ -167,6 +173,7 @@ jobs:
       SFIA_ADMIN_USAGE_COLLECTOR: "0"
       SFIA_WEB_SEARCH_ENABLED: "0"
       SFIA_WEB_SEARCH_LIVE: "0"
+      SFIA_EXTRACTION_CONTAINER: sfia-next-extraction-ci
       CURSOR_API_KEY: synthetic-ci-not-a-credential
       BETTER_AUTH_SECRET: synthetic-ci-better-auth-not-a-secret
       BETTER_AUTH_URL: http://127.0.0.1:3310
@@ -178,6 +185,8 @@ jobs:
           cache: npm
           cache-dependency-path: projects/sfia-studio-next/web/package-lock.json
       - run: npm ci
+      - name: Prepare isolated extraction worker
+        run: bash scripts/ci/extraction-worker.sh up
       - name: Apply schema
         env:
           OPENAI_API_KEY: ""
@@ -198,6 +207,9 @@ jobs:
           GITHUB_TOKEN: ""
           GH_TOKEN: ""
         run: npx playwright test --config playwright.continuous-integration.config.ts
+      - name: Stop isolated extraction worker
+        if: always()
+        run: bash scripts/ci/extraction-worker.sh down

   required_gate:
     name: SFIA Studio Next Required Gate
```

## 9. Diff run-controls.sh

```diff
diff --git a/projects/sfia-studio-next/web/scripts/ci/run-controls.sh b/projects/sfia-studio-next/web/scripts/ci/run-controls.sh
index c784db856..ab9aad178 100755
--- a/projects/sfia-studio-next/web/scripts/ci/run-controls.sh
+++ b/projects/sfia-studio-next/web/scripts/ci/run-controls.sh
@@ -56,31 +56,14 @@ node scripts/ci/secret-scan.mjs | tee "$report_dir/secrets.txt"
 echo "schema"
 npx tsx scripts/ci/apply-schema.ts --prove-evolution | tee "$report_dir/schema.txt"
 echo "extraction-worker"
-if docker image inspect sfia-studio-next-extraction:e1a >/dev/null 2>&1; then
-  docker rm -f sfia-next-extraction-ci >/dev/null 2>&1 || true
-  docker run -d --name sfia-next-extraction-ci --network none --memory 1g --cpus 1 --pids-limit 256 \
-    --read-only --tmpfs /tmp:rw,noexec,nosuid,size=256m --security-opt no-new-privileges \
-    --cap-drop ALL --user node \
-    sfia-studio-next-extraction:e1a >/dev/null
-  export SFIA_EXTRACTION_CONTAINER=sfia-next-extraction-ci
-  unset SFIA_EXTRACTION_INLINE || true
-  unset SFIA_EXTRACTION_SOCKET || true
-  ready=0
-  for i in $(seq 1 30); do
-    if printf 'ok' | docker exec -i -e SFIA_EXTRACT_FILENAME_B64=$(printf 'ready.txt' | base64) sfia-next-extraction-ci npx tsx scripts/extract-stdin.ts | grep -q AVAILABLE; then
-      ready=1
-      break
-    fi
-    sleep 1
-  done
-  if [[ "$ready" != "1" ]]; then
-    echo "extraction worker CI not ready" >&2
-    exit 1
-  fi
-else
-  echo "extraction worker image missing — CI cannot qualify isolated extraction" >&2
-  exit 1
-fi
+cleanup_extraction_worker() {
+  bash scripts/ci/extraction-worker.sh down || true
+}
+trap cleanup_extraction_worker EXIT
+bash scripts/ci/extraction-worker.sh up
+export SFIA_EXTRACTION_CONTAINER=sfia-next-extraction-ci
+unset SFIA_EXTRACTION_INLINE || true
+unset SFIA_EXTRACTION_SOCKET || true
 echo "vitest"
 npx vitest run --config vitest.continuous-integration.config.ts --reporter=json --outputFile "$report_dir/vitest.json"
 echo "build"
```

## 10. Validations locales

- `git diff --check` : PASS
- `bash -n` des scripts : PASS
- YAML workflow : PASS
- `bash scripts/ci/extraction-worker.sh up` : image construite, isolation vérifiée, readiness AVAILABLE
- refus d'un nom non CI : PASS
- workers DEV `sfia-next-extraction` et RECETTE `sfia-next-extraction-recette` conservés
- `npm run ci:qualify` : 66/66, navigateur 13/13, build opérateur `_N5nSLjJ_T9MSB80WHBDR` préservé
- activité 48/48, R01 7/7, intégration PG 7/7, unitaires complets : NON REJOUÉS dans ce cycle ; preuves d'entrée conservées

## 11. Équivalence métier

- SHA de construction réceptionné et servi : `9e6a5106aa95b07b13f30e6e4b5c6977ea455837`
- HEAD d'intégration : `a70ce4e23a34463e8467115fcb437b5a25807901`
- Arbre web réceptionné : `f5c9649a0f5e0d42e756be0870db3e3f6e927b96`
- Arbre web final : `efaf8488b04c0779615a641f6108ad6f69b8ffbe`
- Delta depuis `e05a1dc8` limité à :
  - `.github/workflows/sfia-studio-next-ci.yml`
  - `web/scripts/ci/run-controls.sh`
  - `web/scripts/ci/extraction-worker.sh`
- `src/`, tests, `extraction/`, migrations, `package.json`, lockfile : inchangés

## 12. Commit et distant

Commit `a70ce4e23a34463e8467115fcb437b5a25807901`
Message : `fix(ci): provision isolated extraction worker for Studio Next controls`
Push fast-forward. HEAD local = distant.

## 13. PR #718

https://github.com/mcleland147/sfia-workspace/pull/718
Head final `a70ce4e23`, base `dddf3fcb`, 124 fichiers : 122 Next + workflow racine + script CI créé.
Merge prospectif conservait l'arbre web final.

## 14. CI pré-merge

Run `52491380277` sur `a70ce4e23` :
- Technical integrity PASS
- Functional and data integrity PASS — 66/66
- Browser journey PASS — 13/13
- SFIA Studio Next Required Gate PASS
- SFIA Studio Required Gate PASS
- Les deux jobs ont construit le worker, prouvé `extraction worker CI ready`, puis nettoyé

Les constats 54/66 et 12/13 du run `52470750736` restent historiques.

## 15. Merge

PR #718 MERGED
URL : https://github.com/mcleland147/sfia-workspace/pull/718
mergedAt : 2026-12-29T09:35:14Z
Merge commit : `849d08b26267a615c0f2a285fbb4fd4948cf3dbc`
Stratégie : merge commit
Branche candidate non supprimée

## 16. CI post-merge

Run `52492418117` sur `849d08b26` :
- Detect PASS
- Technical integrity PASS
- Functional and data integrity PASS — 66/66
- Browser journey PASS — 13/13
- SFIA Studio Next Required Gate PASS
- Worker prêt dans les deux jobs, puis nettoyé

`SFIA Studio CI` ne s'est pas déclenché sur ce push `main`, comme pour les merges Next récents #713 à #717. Le gate Next requis est PASS. Le PASS pré-merge n'a pas été assimilé au post-merge.

## 17. Vérification de main

- `origin/main` = `849d08b26267a615c0f2a285fbb4fd4948cf3dbc`
- candidat `a70ce4e23` ancêtre de main
- arbre identique au candidat validé
- PV, roadmap, preuves E1-D accessibles
- version `0.0.0-dev`
- checkout local `sfia-workspace` non synchronisé : worktree main non propre (`?? projects/sfia-studio-next/`) ; vérification faite depuis `origin/main` sans perturber DEV/RECETTE

## 18. ENV-01

Lecture seule, aucun redéploiement :
- DEV `:3100` build `_N5nSLjJ_T9MSB80WHBDR`, login 200
- RECETTE `:3200` build `vL9pdzaXZz1lVERHc_YO2`, login 200
- SHA servi inchangé `9e6a5106a`

## 19. Réserves

Maintenues : E1C-R01 à R06, historiques tronqués, R03/R04, cookies same-host, 14 échecs unitaires historiques, réserves ML5 antérieures.
Filiation Lille déjà vérifiée ; libellé « Décision initiale » reporté en E2.
Réserve CI GitHub sans worker : levée après CI pré-merge et post-merge réussies.

## 20. Fake / Real

Preuve de parité CI et d'intégration Git. Extraction isolée réelle en conteneur, documents fictifs. Pas de nouvelle preuve LIVE/REAL métier Nora.

## 21. Verdict

CI PARITY RESTORED — INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED — WITH CARRIED RESERVES.

E1 ACCEPTED BY MORRIS.
E1 INTEGRATED ON MAIN.
E2 NOT STARTED.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.

## 22. Hors mandat

E2, clôture ML5/R5, R6, release, STABLE, ADOPTED, suppression de branches.

**Instruction ChatGPT obligatoire :**

Avant de répondre à Morris, ChatGPT doit consulter :

Branche : `sfia/review-handoff`
Fichier : `sfia-review-handoff/latest-chatgpt-review.md`

ChatGPT doit vérifier le rapport Cursor, le mandat, le diagnostic, le diff exact, les validations, l'isolation du worker, l'équivalence métier du candidat, la PR #718, les CI, les SHA, main, les réserves et le handoff distant.

Si le contenu est manquant : REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING.
Si le canonique distant n'est pas actualisé : REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED.
