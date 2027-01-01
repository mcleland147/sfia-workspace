#!/usr/bin/env bash
# Campagne consolidation QA — état propre, 11 tests, preuves, démonstration complète.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
RUN_ID="${RUN_ID:-qualif-consol-20260101}"
EVID="$ROOT/qa/evidence"
TS="$(date -u +%Y-%m-%dT%H:%M:%SZ)"

cd "$ROOT"
mkdir -p "$EVID"

{
  echo "# État de départ consolidation — $TS"
  echo "branch=$(git -C "$(git rev-parse --show-toplevel)" branch --show-current)"
  echo "head=$(git rev-parse HEAD)"
  echo "mandate_base=639e10fbe7b924f3b0928a353272b750b231f354"
  echo "--- data integrity ---"
  for f in data/*; do echo "$(git hash-object "$f")  $f"; done
} | tee "$EVID/etat_depart_consolidation_20260101.txt"

rm -rf workspace-demo
./tests/run_tests.sh 2>&1 | tee "$EVID/test_run_consolidation_20260101.txt"
python3 -m demo_migration run-demo --config config/demo.local.example.json --run-id "$RUN_ID"
python3 qa/run_consolidation_proofs.py "$RUN_ID"
OUT="$ROOT/evidence/qa-consolidation-20260101"
mkdir -p "$OUT"
for f in workspace-demo/reports/synthesis_${RUN_ID}.json workspace-demo/reports/synthesis_${RUN_ID}.md; do
  if [[ -f "$f" ]]; then cp "$f" "$OUT/"; fi
done
for f in workspace-demo/proofs/*${RUN_ID}*.json; do
  if [[ -f "$f" ]]; then cp "$f" "$OUT/"; fi
done
echo "post_campaign_data_integrity=$TS" >> "$EVID/data-integrity-post-consolidation_20260101.txt"
for f in data/*; do git hash-object "$f"; done >> "$EVID/data-integrity-post-consolidation_20260101.txt"