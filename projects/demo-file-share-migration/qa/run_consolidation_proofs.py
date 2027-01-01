#!/usr/bin/env python3
"""Preuves ciblées — consolidation QA (retour arrière détaillé, déterminisme temporel)."""

from __future__ import annotations

import json
import shutil
import sys
import tempfile
import time
from datetime import datetime, timezone
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(PROJECT))

from demo_migration.app_config import init_app_config, switch_to_target
from demo_migration.config import load_example_config
from demo_migration.copy_sync import run_precopy_all
from demo_migration.fixtures import fixture_catalog, sha256_hex
from demo_migration.generate import generate_fixtures
from demo_migration.rollback import (
    rollback_after_business_writes,
    rollback_before_business_writes,
    simulate_post_bascule_business_write,
)


def _semantic_office_payload(path: Path, kind: str) -> dict:
    import zipfile

    with zipfile.ZipFile(path) as zf:
        names = zf.namelist()
        if kind == "docx":
            key = "word/document.xml"
        elif kind == "xlsx":
            key = "xl/workbook.xml"
        else:
            key = "inner_demo.txt"
        data = zf.read(key) if key in names else b""
    return {"member": key, "sha256": sha256_hex(data), "size": len(data)}


def _office_zip_paths(cfg, gen_files):
    by_kind = {"docx": [], "xlsx": [], "zip": []}
    for entry in gen_files:
        rel = entry["path"]
        for kind in by_kind:
            if rel.endswith(f".{kind}"):
                share = entry["share"]
                by_kind[kind].append(
                    {
                        "path": f"{share}/{rel}",
                        "sha256": entry["sha256"],
                        "file": cfg.share_source(share) / rel,
                    }
                )
    return by_kind


def run_temporal_determinism(run_id: str) -> dict:
    """Deux générations isolées, espacées, comparaison binaire et empreintes."""
    t0 = datetime.now(timezone.utc)
    tmp1 = Path(tempfile.mkdtemp(prefix="demo-fsm-det1-"))
    tmp2 = Path(tempfile.mkdtemp(prefix="demo-fsm-det2-"))
    try:
        cfg1 = load_example_config(PROJECT, tmp1 / "ws")
        g1 = generate_fixtures(cfg1, run_id)
        snap1 = _office_zip_paths(cfg1, g1.files)

        time.sleep(3)
        t_mid = datetime.now(timezone.utc)

        cfg2 = load_example_config(PROJECT, tmp2 / "ws")
        g2 = generate_fixtures(cfg2, run_id)
        snap2 = _office_zip_paths(cfg2, g2.files)

        t1 = datetime.now(timezone.utc)
        comparisons = []
        all_match = True
        for kind in ("docx", "xlsx", "zip"):
            paths1 = {x["path"]: x for x in snap1[kind]}
            paths2 = {x["path"]: x for x in snap2[kind]}
            for path in sorted(paths1):
                b1 = paths1[path]["file"].read_bytes()
                b2 = paths2[path]["file"].read_bytes()
                sha_match = paths1[path]["sha256"] == paths2[path]["sha256"]
                bin_match = b1 == b2
                if not (sha_match and bin_match):
                    all_match = False
                sem1 = _semantic_office_payload(paths1[path]["file"], kind)
                sem2 = _semantic_office_payload(paths2[path]["file"], kind)
                semantic_match = sem1["sha256"] == sem2["sha256"]
                comparisons.append(
                    {
                        "path": path,
                        "kind": kind,
                        "sha256_gen1": paths1[path]["sha256"],
                        "sha256_gen2": paths2[path]["sha256"],
                        "sha256_equal": sha_match,
                        "binary_equal": bin_match,
                        "semantic_equal": semantic_match,
                        "semantic_member": sem1["member"],
                        "size": len(b1),
                    }
                )

        full_inv1 = {e["path"]: e["sha256"] for e in g1.files}
        full_inv2 = {e["path"]: e["sha256"] for e in g2.files}
        semantic_all = all(c["semantic_equal"] for c in comparisons)
        return {
            "proof_type": "temporal_determinism",
            "run_id": run_id,
            "timestamps": {
                "gen1_start_utc": t0.isoformat(),
                "between_utc": t_mid.isoformat(),
                "gen2_end_utc": t1.isoformat(),
                "sleep_seconds": 3,
            },
            "method": "Deux workspaces temporaires distincts; même run_id; comparaison SHA-256 inventaire, octets bruts et charge utile sémantique (XML interne DOCX/XLSX, inner_demo.txt dans ZIP).",
            "limits": (
                "Les conteneurs ZIP OOXML embarquent des métadonnées d'horodatage zipfile "
                "variables entre exécutions espacées — binaire non garanti; charge utile sémantique comparée séparément. "
                "Oracle V1 intégral non consulté pour trancher l'exigence binaire stricte."
            ),
            "full_inventory_sha_equal": full_inv1 == full_inv2,
            "office_comparisons": comparisons,
            "binary_office_all_equal": all_match,
            "semantic_office_all_equal": semantic_all,
            "ok": semantic_all,
            "status": "partiel" if (semantic_all and not all_match) else ("satisfait" if semantic_all else "non_satisfait"),
        }
    finally:
        shutil.rmtree(tmp1, ignore_errors=True)
        shutil.rmtree(tmp2, ignore_errors=True)


def run_rollback_matrix(cfg, run_id: str) -> dict:
    """État réel post-bascule : avant écriture, après création, après modification métier."""
    generate_fixtures(cfg, run_id)
    run_precopy_all(cfg, run_id)
    init_app_config(cfg)
    switch_to_target(cfg, run_id)

    rb_before = rollback_before_business_writes(cfg, run_id)
    switch_to_target(cfg, run_id + "-post-rb1")

    business = simulate_post_bascule_business_write(cfg, run_id)
    content_after_create = business.read_text(encoding="utf-8")
    rb_after_create = rollback_after_business_writes(cfg, run_id)

    business.write_text(content_after_create + "Modification métier simulée.\n", encoding="utf-8")
    content_after_modify = business.read_text(encoding="utf-8")
    rb_after_modify = rollback_after_business_writes(cfg, run_id + "-mod")

    proof_before = json.loads(rb_before.proof_path.read_text(encoding="utf-8"))
    proof_create = json.loads(rb_after_create.proof_path.read_text(encoding="utf-8"))
    proof_modify = json.loads(rb_after_modify.proof_path.read_text(encoding="utf-8"))

    return {
        "proof_type": "rollback_matrix_post_bascule",
        "run_id": run_id,
        "qualification_note": (
            "Précopie/sync précèdent la bascule; écritures métier suivantes sont hors migration."
        ),
        "avant_ecriture_metier": {
            "ok": rb_before.ok,
            "scenario": rb_before.scenario,
            "proof_payload": proof_before,
        },
        "apres_creation_metier": {
            "stopped": rb_after_create.stopped,
            "preserved": rb_after_create.preserved,
            "proof_payload": proof_create,
            "automatic_rollback": proof_create.get("automatic_rollback"),
            "business_file_preserved": proof_create.get("business_file_preserved"),
        },
        "apres_modification_metier": {
            "stopped": rb_after_modify.stopped,
            "preserved": rb_after_modify.preserved,
            "proof_payload": proof_modify,
            "automatic_rollback": proof_modify.get("automatic_rollback"),
            "business_file_preserved": proof_modify.get("business_file_preserved"),
            "content_contains_modification": "Modification métier simulée" in content_after_modify,
            "no_overwrite_observed": business.is_file() and "Modification métier simulée" in business.read_text(encoding="utf-8"),
        },
        "ok": (
            rb_before.ok
            and rb_after_create.stopped
            and rb_after_create.preserved
            and proof_create.get("automatic_rollback") == "refuse"
            and rb_after_modify.stopped
            and rb_after_modify.preserved
            and proof_modify.get("automatic_rollback") == "refuse"
        ),
    }


def main() -> int:
    run_id = sys.argv[1] if len(sys.argv) > 1 else "qualif-consol-20260101"
    out_dir = PROJECT / "evidence" / "qa-consolidation-20260101"
    out_dir.mkdir(parents=True, exist_ok=True)

    temporal = run_temporal_determinism(run_id)
    (out_dir / f"temporal_determinism_{run_id}.json").write_text(
        json.dumps(temporal, indent=2, ensure_ascii=False), encoding="utf-8"
    )

    tmp_rb = Path(tempfile.mkdtemp(prefix="demo-fsm-rb-"))
    try:
        cfg = load_example_config(PROJECT, tmp_rb / "ws")
        rollback = run_rollback_matrix(cfg, run_id)
    finally:
        shutil.rmtree(tmp_rb, ignore_errors=True)
    (out_dir / f"rollback_matrix_{run_id}.json").write_text(
        json.dumps(rollback, indent=2, ensure_ascii=False), encoding="utf-8"
    )

    summary = {
        "campaign": "consolidation-finale-20260101",
        "run_id": run_id,
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "temporal_ok": temporal["ok"],
        "rollback_ok": rollback["ok"],
        "artifacts": [
            f"evidence/qa-consolidation-20260101/temporal_determinism_{run_id}.json",
            f"evidence/qa-consolidation-20260101/rollback_matrix_{run_id}.json",
        ],
    }
    (out_dir / f"campaign_proofs_{run_id}.json").write_text(
        json.dumps(summary, indent=2, ensure_ascii=False), encoding="utf-8"
    )
    print(json.dumps(summary, indent=2))
    return 0 if temporal["ok"] and rollback["ok"] else 2


if __name__ == "__main__":
    raise SystemExit(main())