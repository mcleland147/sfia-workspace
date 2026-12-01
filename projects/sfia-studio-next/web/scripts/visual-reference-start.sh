#!/bin/sh
# Isolated visual qualification. Loopback only. No provider credentials.
# Capture at a real 1680x970 viewport, DPR 1. Then run
# scripts/visual-capture-check.ts on the PNG. Emulating that size inside a
# narrower webview makes Page.captureScreenshot duplicate the left columns.
# Next.js does not override variables already present, including empty ones,
# so the real .env.local values cannot replace these blanks.
set -eu
cd "$(dirname "$0")/.."
export STUDIO_VISUAL_REFERENCE=1
export STUDIO_E2E=1
export STUDIO_LANE=DEV
export STUDIO_PORT=3110
export STUDIO_DEV_BIND=127.0.0.1
export SFIA_CURSOR_EFFECT_MODE=SCRIPTED
export STUDIO_GITHUB_PROVIDER=fake
export STUDIO_NORA_SIMULATED_PROVIDER=1
export CURSOR_API_KEY=
export GITHUB_TOKEN=
export GH_TOKEN=
export DATABASE_URL="postgresql://visual:visual@127.0.0.1:1/none"
exec npx next start -H 127.0.0.1 -p 3110
