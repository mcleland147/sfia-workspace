"""Précopie et synchronisation par vagues (sans altérer les sources)."""

from __future__ import annotations

import json
import shutil
from dataclasses import dataclass, field
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, List, Optional

from .config import WAVES, DemoConfig
from .fixtures import empty_dirs_for_catalog
from .inventory import InventoryResult, compare_inventories, scan_tree


@dataclass
class ActionLog:
    actions: List[Dict[str, str]] = field(default_factory=list)

    def record(self, phase: str, action: str, detail: str) -> None:
        self.actions.append(
            {
                "ts": datetime.now(timezone.utc).isoformat(),
                "phase": phase,
                "action": action,
                "detail": detail,
            }
        )

    def write(self, path: Path) -> None:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(self.actions, indent=2), encoding="utf-8")


@dataclass
class CopySyncResult:
    ok: bool
    phase: str
    before: Optional[InventoryResult] = None
    after: Optional[InventoryResult] = None
    comparison: Optional[Dict[str, object]] = None
    log: ActionLog = field(default_factory=ActionLog)


def _copy_file(src: Path, dst: Path, log: ActionLog, phase: str, overwrite: bool) -> None:
    if dst.exists():
        if dst.is_dir():
            raise RuntimeError(f"Conflit: destination est un répertoire: {dst}")
        if not overwrite:
            if src.read_bytes() == dst.read_bytes():
                log.record(phase, "skip_identical", str(dst))
                return
            raise RuntimeError(f"Conflit ambigu — fichier existant différent: {dst}")
    dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(src, dst)
    log.record(phase, "copy", f"{src} -> {dst}")


def _replicate_empty_dirs(cfg: DemoConfig, share: str, log: ActionLog, phase: str) -> None:
    for dir_share, rel in empty_dirs_for_catalog():
        if dir_share != share:
            continue
        src_dir = cfg.share_source(share) / rel
        tgt_dir = cfg.share_target(share) / rel
        if not src_dir.is_dir():
            continue
        tgt_dir.mkdir(parents=True, exist_ok=True)
        marker = src_dir / ".demo_empty_dir"
        if marker.is_file():
            dest_marker = tgt_dir / ".demo_empty_dir"
            dest_marker.write_text(marker.read_text(encoding="utf-8"), encoding="utf-8")
        log.record(phase, "empty_dir", str(tgt_dir))


def precopy_share(cfg: DemoConfig, share: str, log: ActionLog) -> None:
    src_root = cfg.share_source(share)
    tgt_root = cfg.share_target(share)
    if not src_root.is_dir():
        raise FileNotFoundError(f"Partage source absent: {share}")
    for path in sorted(src_root.rglob("*")):
        if not path.is_file():
            continue
        if path.name.endswith(".lock-demo-meta") or path.name.startswith(".demo_"):
            continue
        rel = path.relative_to(src_root)
        dst = tgt_root / rel
        _copy_file(path, dst, log, "precopy", overwrite=False)
    _replicate_empty_dirs(cfg, share, log, "precopy")


def sync_share_wave(
    cfg: DemoConfig, shares: List[str], log: ActionLog, allow_overwrite_new_only: bool = True
) -> CopySyncResult:
    phase = "sync:" + "+".join(shares)
    before = scan_tree(cfg.target_root, share_filter=shares)
    for share in shares:
        src_root = cfg.share_source(share)
        tgt_root = cfg.share_target(share)
        for path in sorted(src_root.rglob("*")):
            if not path.is_file():
                continue
            if path.name.endswith(".lock-demo-meta") or path.name.startswith(".demo_"):
                continue
            rel = path.relative_to(src_root)
            dst = tgt_root / rel
            overwrite = False
            if dst.exists() and allow_overwrite_new_only:
                if dst.read_bytes() != path.read_bytes():
                    raise RuntimeError(f"Synchronisation refusée — divergence: {dst}")
                log.record(phase, "skip_identical", str(dst))
                continue
            if not dst.exists():
                _copy_file(path, dst, log, phase, overwrite=overwrite)
            else:
                log.record(phase, "skip_exists", str(dst))

    after = scan_tree(cfg.target_root, share_filter=shares)
    src_subset = scan_tree(cfg.source_root, share_filter=shares)
    comparison = compare_inventories(src_subset, after)
    if not comparison["ok"]:
        raise RuntimeError(
            "Contrôle d'intégrité bloquant en échec après "
            f"{phase}: extra={comparison['extra_on_target']}, "
            f"missing={comparison['missing_on_target']}, mismatches={comparison['mismatches']}"
        )
    return CopySyncResult(
        ok=bool(comparison["ok"]),
        phase=phase,
        before=before,
        after=after,
        comparison=comparison,
        log=log,
    )


def run_precopy_all(cfg: DemoConfig, run_id: str) -> CopySyncResult:
    log = ActionLog()
    before = scan_tree(cfg.target_root)
    for share in ("Commun", "Finance", "RH", "Technique"):
        precopy_share(cfg, share, log)
    after = scan_tree(cfg.target_root)
    src_all = scan_tree(cfg.source_root)
    comparison = compare_inventories(src_all, after)
    log.write(cfg.logs_root / f"precopy_{run_id}.json")
    return CopySyncResult(ok=bool(comparison["ok"]), phase="precopy_all", before=before, after=after, comparison=comparison, log=log)


def run_wave_sync(cfg: DemoConfig, wave_index: int, run_id: str, log: Optional[ActionLog] = None) -> CopySyncResult:
    if wave_index < 0 or wave_index >= len(WAVES):
        raise ValueError(f"Indice de vague invalide: {wave_index}")
    shared_log = log or ActionLog()
    result = sync_share_wave(cfg, WAVES[wave_index], shared_log)
    shared_log.write(cfg.logs_root / f"sync_wave{wave_index}_{run_id}.json")
    proof = {
        "wave_index": wave_index,
        "shares": WAVES[wave_index],
        "comparison": result.comparison,
        "action_count": len(shared_log.actions),
    }
    (cfg.proofs_root / f"sync_wave{wave_index}_{run_id}.json").write_text(
        json.dumps(proof, indent=2), encoding="utf-8"
    )
    return result


def verify_sources_unchanged(cfg: DemoConfig, baseline: InventoryResult) -> Dict[str, object]:
    current = scan_tree(cfg.source_root)
    return compare_inventories(baseline, current)