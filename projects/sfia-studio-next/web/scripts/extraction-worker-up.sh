#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
IMAGE="${SFIA_EXTRACTION_IMAGE:-sfia-studio-next-extraction:e1a}"
NAME="${SFIA_EXTRACTION_CONTAINER:-sfia-next-extraction}"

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
  "$IMAGE"
echo "extraction worker up in container ${NAME} (network none, docker exec)"
