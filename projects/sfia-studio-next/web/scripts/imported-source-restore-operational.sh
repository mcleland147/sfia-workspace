#!/usr/bin/env bash
# Operational restore proof: delete via application path, restore dump, reapply ledger.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
NAME="sfia-e1b-restore-$$"
PORT="$(python3 - <<'PY'
import socket
s=socket.socket(); s.bind(("127.0.0.1",0)); print(s.getsockname()[1]); s.close()
PY
)"
LEDGER="$(mktemp)"
WORKDIR="$(mktemp -d)"
cleanup() {
  docker rm -f "$NAME" >/dev/null 2>&1 || true
  rm -f "$LEDGER"
  rm -rf "$WORKDIR"
}
trap cleanup EXIT
docker run -d --name "$NAME" -e POSTGRES_USER=rst -e POSTGRES_PASSWORD=rst -e POSTGRES_DB=rst \
  -p "127.0.0.1:${PORT}:5432" postgres:16-alpine >/dev/null
for i in $(seq 1 40); do
  if docker exec "$NAME" psql -U rst -d rst -c 'SELECT 1' >/dev/null 2>&1; then break; fi
  sleep 0.5
done
for f in "$ROOT"/src/db/migrations/[0-9][0-9][0-9]_*.sql; do
  docker exec -i "$NAME" psql -v ON_ERROR_STOP=1 -U rst -d rst < "$f" >/dev/null
done
export DATABASE_URL="postgres://rst:rst@127.0.0.1:${PORT}/rst"
export STUDIO_LANE=RESTORE
export SFIA_IMPORT_DELETION_LEDGER="$LEDGER"
export SFIA_DERIVED_EMBEDDING_BACKEND=pg
export SFIA_DERIVED_EMBEDDING_SEARCH=1
export SFIA_EXTRACTION_INLINE=1
export SFIA_RESTORE_DUMP_CMD="docker exec $NAME pg_dump -U rst -d rst -Fc > $WORKDIR/before.dump"
export SFIA_RESTORE_RESTORE_CMD="docker exec -i $NAME pg_restore -U rst -d rst --clean --if-exists < $WORKDIR/before.dump"
cd "$ROOT"
npx tsx scripts/imported-source-restore-operational.ts "$WORKDIR/before.dump"
LEFT=$(docker exec "$NAME" psql -U rst -d rst -At -c "SELECT count(*) FROM imported_sources")
ORIG=$(docker exec "$NAME" psql -U rst -d rst -At -c "SELECT count(*) FROM imported_source_originals")
FRAG=$(docker exec "$NAME" psql -U rst -d rst -At -c "SELECT count(*) FROM imported_source_fragments")
PROJ=$(docker exec "$NAME" psql -U rst -d rst -At -c "SELECT count(*) FROM derived_embedding_chunks WHERE source_kind='imported_source'")
if [[ "$LEFT" != "0" || "$ORIG" != "0" || "$FRAG" != "0" || "$PROJ" != "0" ]]; then
  echo "RESTORE_REEXPOSED sources=$LEFT originals=$ORIG fragments=$FRAG projections=$PROJ" >&2
  exit 1
fi
echo "RESTORE_OPERATIONAL_OK"
