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
