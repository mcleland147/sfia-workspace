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
