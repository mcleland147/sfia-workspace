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
