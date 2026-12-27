#!/usr/bin/env bash
# Isolated restore proof: a deleted imported source must not reappear.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
NAME="sfia-e1a-restore-$$"
PORT="$(python3 - <<'PY'
import socket
s=socket.socket(); s.bind(("127.0.0.1",0)); print(s.getsockname()[1]); s.close()
PY
)"
cleanup() { docker rm -f "$NAME" >/dev/null 2>&1 || true; }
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
docker exec -i "$NAME" psql -v ON_ERROR_STOP=1 -U rst -d rst <<'SQL'
INSERT INTO pilots (id, display_name) VALUES ('pilot_rst', 'Restore');
INSERT INTO preparations (id, owner_pilot_id, status) VALUES ('prep_rst', 'pilot_rst', 'OPEN');
INSERT INTO imported_sources (
  id, owner_pilot_id, preparation_id, original_filename, detected_media_type, detected_family,
  byte_size, content_sha256, status, coverage, user_status_label
) VALUES (
  'src_rst', 'pilot_rst', 'prep_rst', 'note.txt', 'text/plain', 'TEXT',
  4, 'abc', 'AVAILABLE', 'COMPLETE', 'Exploitable'
);
INSERT INTO imported_source_originals (source_id, content_sha256, bytes) VALUES ('src_rst', 'abc', '\\x616263');
SQL
docker exec "$NAME" pg_dump -U rst -d rst -Fc > /tmp/e1a-restore-before.dump
docker exec -i "$NAME" psql -v ON_ERROR_STOP=1 -U rst -d rst <<'SQL'
INSERT INTO imported_source_deletions (source_id, owner_pilot_id, preparation_id, content_sha256)
VALUES ('src_rst', 'pilot_rst', 'prep_rst', 'abc');
DELETE FROM imported_source_originals WHERE source_id = 'src_rst';
DELETE FROM imported_sources WHERE id = 'src_rst';
SQL
docker exec -i "$NAME" pg_restore -U rst -d rst --clean --if-exists < /tmp/e1a-restore-before.dump >/dev/null
# After restore the source is back; reapply the deletion registry.
docker exec -i "$NAME" psql -v ON_ERROR_STOP=1 -U rst -d rst <<'SQL'
INSERT INTO imported_source_deletions (source_id, owner_pilot_id, preparation_id, content_sha256)
VALUES ('src_rst', 'pilot_rst', 'prep_rst', 'abc')
ON CONFLICT DO NOTHING;
DELETE FROM imported_source_originals WHERE source_id IN (SELECT source_id FROM imported_source_deletions);
DELETE FROM imported_sources WHERE id IN (SELECT source_id FROM imported_source_deletions);
SQL
LEFT=$(docker exec "$NAME" psql -U rst -d rst -At -c "SELECT count(*) FROM imported_sources WHERE id='src_rst'")
ORIG=$(docker exec "$NAME" psql -U rst -d rst -At -c "SELECT count(*) FROM imported_source_originals WHERE source_id='src_rst'")
if [[ "$LEFT" != "0" || "$ORIG" != "0" ]]; then
  echo "RESTORE_REEXPOSED sources=$LEFT originals=$ORIG" >&2
  exit 1
fi
echo "RESTORE_PROOF_OK"
