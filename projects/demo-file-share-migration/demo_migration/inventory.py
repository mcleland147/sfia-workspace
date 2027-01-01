"""Inventaire source / cible avec empreintes SHA-256."""

from __future__ import annotations

import csv
import hashlib
import json
from dataclasses import dataclass
from pathlib import Path
from typing import Dict, List, Optional

from .config import DemoConfig
from .fixtures import fixture_catalog


def _hash_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


@dataclass
class InventoryResult:
    root: Path
    entries: List[Dict[str, object]]

    def write_csv(self, path: Path) -> None:
        path.parent.mkdir(parents=True, exist_ok=True)
        with path.open("w", encoding="utf-8", newline="") as fh:
            writer = csv.DictWriter(
                fh,
                fieldnames=["share", "relative_path", "size", "sha256", "status"],
                delimiter=";",
            )
            writer.writeheader()
            for row in self.entries:
                writer.writerow(
                    {
                        "share": row["share"],
                        "relative_path": row["relative_path"],
                        "size": row["size"],
                        "sha256": row["sha256"],
                        "status": row.get("status", "observed"),
                    }
                )

    def write_json(self, path: Path) -> None:
        path.write_text(json.dumps({"root": str(self.root), "entries": self.entries}, indent=2), encoding="utf-8")


def scan_tree(root: Path, share_filter: Optional[List[str]] = None) -> InventoryResult:
    entries: List[Dict[str, object]] = []
    if not root.is_dir():
        return InventoryResult(root=root, entries=entries)

    shares = share_filter or [p.name for p in sorted(root.iterdir()) if p.is_dir()]
    for share in shares:
        share_dir = root / share
        if not share_dir.is_dir():
            continue
        for path in sorted(share_dir.rglob("*")):
            if not path.is_file():
                continue
            if path.name.startswith(".demo_") or path.name.endswith(".lock-demo-meta"):
                continue
            rel = path.relative_to(share_dir).as_posix()
            size = path.stat().st_size
            entries.append(
                {
                    "share": share,
                    "relative_path": rel,
                    "size": size,
                    "sha256": _hash_file(path),
                    "status": "observed",
                }
            )
    return InventoryResult(root=root, entries=entries)


def inventory_source(cfg: DemoConfig, run_id: str) -> InventoryResult:
    inv = scan_tree(cfg.source_root)
    base = cfg.inventories_root / f"source_{run_id}"
    inv.write_csv(base.with_suffix(".csv"))
    inv.write_json(base.with_suffix(".json"))
    return inv


def compare_inventories(
    source: InventoryResult, target: InventoryResult
) -> Dict[str, object]:
    def key(row: Dict[str, object]) -> str:
        return f"{row['share']}/{row['relative_path']}"

    src_map = {key(r): r for r in source.entries}
    tgt_map = {key(r): r for r in target.entries}
    missing = sorted(set(src_map) - set(tgt_map))
    extra = sorted(set(tgt_map) - set(src_map))
    mismatches = []
    for k in sorted(set(src_map) & set(tgt_map)):
        if src_map[k]["sha256"] != tgt_map[k]["sha256"] or src_map[k]["size"] != tgt_map[k]["size"]:
            mismatches.append(
                {
                    "path": k,
                    "source_sha256": src_map[k]["sha256"],
                    "target_sha256": tgt_map[k]["sha256"],
                }
            )
    return {
        "missing_on_target": missing,
        "extra_on_target": extra,
        "mismatches": mismatches,
        "ok": not missing and not extra and not mismatches,
    }


def expected_fixture_inventory() -> List[Dict[str, str]]:
    return [
        {"share": f.share, "relative_path": f.rel_path, "kind": f.kind} for f in fixture_catalog()
    ]