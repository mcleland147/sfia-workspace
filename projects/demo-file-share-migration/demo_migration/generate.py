"""Génération déterministe des fichiers fictifs source."""

from __future__ import annotations

import json
from dataclasses import dataclass, field
from pathlib import Path
from typing import Dict, List

from .config import DemoConfig
from .fixtures import (
    EXPECTED_TOTAL_FILES,
    deterministic_bytes,
    empty_dirs_for_catalog,
    fixture_catalog,
    sha256_hex,
)


@dataclass
class GenerateResult:
    ok: bool
    file_count: int
    files: List[Dict[str, object]] = field(default_factory=list)
    empty_dirs: List[str] = field(default_factory=list)

    def summary(self) -> Dict[str, object]:
        return {
            "ok": self.ok,
            "file_count": self.file_count,
            "expected": EXPECTED_TOTAL_FILES,
            "empty_dirs": self.empty_dirs,
        }


def generate_fixtures(cfg: DemoConfig, run_id: str) -> GenerateResult:
    catalog = fixture_catalog()
    written: List[Dict[str, object]] = []

    for share_dir in ("Commun", "Finance", "RH", "Technique"):
        cfg.share_source(share_dir).mkdir(parents=True, exist_ok=True)

    for item in catalog:
        dest = cfg.share_source(item.share) / item.rel_path
        dest.parent.mkdir(parents=True, exist_ok=True)
        payload = deterministic_bytes(item)
        dest.write_bytes(payload)
        entry = {
            "share": item.share,
            "path": item.rel_path,
            "size": len(payload),
            "sha256": sha256_hex(payload),
            "note": item.note,
            "fictif": True,
        }
        if item.lock_simulated:
            entry["lock_simulated"] = True
            lock_meta = dest.with_suffix(dest.suffix + ".lock-demo-meta")
            lock_meta.write_text(
                "DEMO_LOCK_SIMULATED=1\n"
                "Qualification: modélisé — verrouillage Windows natif non exécuté sur cet hôte.\n",
                encoding="utf-8",
            )
        written.append(entry)

    empty_dirs: List[str] = []
    for share, rel in empty_dirs_for_catalog():
        d = cfg.share_source(share) / rel
        d.mkdir(parents=True, exist_ok=True)
        marker = d / ".demo_empty_dir"
        marker.write_text(f"répertoire vide de démonstration — run={run_id}\n", encoding="utf-8")
        empty_dirs.append(f"{share}/{rel}")

    ok = len(written) == EXPECTED_TOTAL_FILES
    result = GenerateResult(ok=ok, file_count=len(written), files=written, empty_dirs=empty_dirs)

    manifest_path = cfg.inventories_root / f"generation_{run_id}.json"
    manifest_path.write_text(json.dumps(result.summary() | {"files": written}, indent=2), encoding="utf-8")
    return result