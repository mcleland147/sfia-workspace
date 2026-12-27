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
export STUDIO_FORCE_NORA_FIXTURE=
export STUDIO_NORA_SIMULATED_PROVIDER=
export STUDIO_E2E=
export STUDIO_VISUAL_REFERENCE=
export STUDIO_DEV_AUTO_SESSION=
export STUDIO_DEV_TEST_LOGIN=
export CURSOR_API_KEY=synthetic-ci-not-a-credential
export OPENAI_API_KEY=
export GITHUB_TOKEN=
export GH_TOKEN=
export GITHUB_CLIENT_ID=
export GITHUB_CLIENT_SECRET=
export BETTER_AUTH_SECRET=synthetic-ci-better-auth-not-a-secret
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
echo "extraction-worker"
if docker image inspect sfia-studio-next-extraction:e1a >/dev/null 2>&1; then
  docker rm -f sfia-next-extraction-ci >/dev/null 2>&1 || true
  docker run -d --name sfia-next-extraction-ci --network none --memory 1g --cpus 1 --pids-limit 256 \
    --read-only --tmpfs /tmp:rw,noexec,nosuid,size=256m --security-opt no-new-privileges \
    --cap-drop ALL --user node \
    sfia-studio-next-extraction:e1a >/dev/null
  export SFIA_EXTRACTION_CONTAINER=sfia-next-extraction-ci
  unset SFIA_EXTRACTION_INLINE || true
  unset SFIA_EXTRACTION_SOCKET || true
  ready=0
  for i in $(seq 1 30); do
    if printf 'ok' | docker exec -i -e SFIA_EXTRACT_FILENAME_B64=$(printf 'ready.txt' | base64) sfia-next-extraction-ci npx tsx scripts/extract-stdin.ts | grep -q AVAILABLE; then
      ready=1
      break
    fi
    sleep 1
  done
  if [[ "$ready" != "1" ]]; then
    echo "extraction worker CI not ready" >&2
    exit 1
  fi
else
  echo "extraction worker image missing — CI cannot qualify isolated extraction" >&2
  exit 1
fi
echo "vitest"
npx vitest run --config vitest.continuous-integration.config.ts --reporter=json --outputFile "$report_dir/vitest.json"
echo "build"
npx next build | tee "$report_dir/build.txt"
echo "browser"
npx playwright test --config playwright.continuous-integration.config.ts | tee "$report_dir/browser.txt"
echo "LOCAL_CI_CONTROLS_COMPLETE"
