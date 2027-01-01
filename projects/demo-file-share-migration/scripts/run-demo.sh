#!/usr/bin/env bash
# Exécute la démonstration complète dans un workspace isolé (répertoire local uniquement).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CONFIG="${CONFIG:-$ROOT/config/demo.local.example.json}"
cd "$ROOT"
python3 -m demo_migration run-demo --config "$CONFIG" "$@"