#!/usr/bin/env bash
# Isolated qualification server. Does not drop a database and does not use :3100 or :3200.
set -euo pipefail
cd "$(dirname "$0")/../../.."
export STUDIO_LANE=DEV
export STUDIO_DEV_TEST_LOGIN=1
export SFIA_DIST_DIR=qa
unset STUDIO_E2E
unset STUDIO_FORCE_NORA_FIXTURE
unset STUDIO_NORA_SIMULATED_PROVIDER
unset NODE_OPTIONS
unset NODE_ENV
export NODE_ENV=development
export SFIA_QA_SUBSTITUTE_OPENAI=1
export PORT=3198
export HOSTNAME=127.0.0.1
export BETTER_AUTH_URL=http://127.0.0.1:3198
export OPENAI_API_KEY=sk-test-qa-ack-browser-hhhh
export SFIA_OPENAI_EXPECTED_KEY_FP
SFIA_OPENAI_EXPECTED_KEY_FP="$(python3 - <<'PY'
import hashlib, os
print(hashlib.sha256(os.environ["OPENAI_API_KEY"].encode()).hexdigest()[:16])
PY
)"
export SFIA_QA_OPENAI_COUNTER=/tmp/sfia-qa-openai-calls.json
export SFIA_CAMPAIGN_STATE_PATH=/tmp/sfia-qa-campaign-ack.json
rm -f "$SFIA_QA_OPENAI_COUNTER"
export DATABASE_URL
DATABASE_URL="$(./node_modules/.bin/tsx scripts/e2e-preflight.ts)"
exec ./node_modules/.bin/next start --port 3198 --hostname 127.0.0.1
