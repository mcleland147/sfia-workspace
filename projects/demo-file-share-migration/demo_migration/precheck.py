"""Précontrôles avant toute écriture métier."""

from __future__ import annotations

import subprocess
from dataclasses import dataclass, field
from pathlib import Path
from typing import Dict, List, Optional

from .config import DemoConfig
from .fixtures import DATA_REF_BLOBS, PROJECT_DATA
from .paths import PathConfinementError, is_unc, resolve_confined


@dataclass
class PrecheckResult:
    ok: bool
    checks: List[Dict[str, str]] = field(default_factory=list)
    tools: Dict[str, str] = field(default_factory=dict)

    def add(self, name: str, status: str, detail: str) -> None:
        self.checks.append({"name": name, "status": status, "detail": detail})
        if status == "FAIL":
            self.ok = False


def _tool_version(cmd: List[str]) -> str:
    try:
        out = subprocess.run(cmd, capture_output=True, text=True, timeout=10, check=False)
        line = (out.stdout or out.stderr or "").strip().split("\n")[0]
        return line or "disponible"
    except (OSError, subprocess.TimeoutExpired):
        return "indisponible"


def _git_work_tree(project_root: Path) -> Path:
    probe = project_root
    for _ in range(6):
        if (probe / ".git").exists():
            return probe
        if probe.parent == probe:
            break
        probe = probe.parent
    return project_root


def verify_reference_data(cfg: DemoConfig, result: PrecheckResult) -> None:
    git_root = _git_work_tree(cfg.project_root)
    data_dir = cfg.reference_data_dir
    for name, expected_blob in DATA_REF_BLOBS.items():
        path = data_dir / name
        if not path.is_file():
            result.add("data_ref_present", "FAIL", f"Référentiel manquant: {name}")
            continue
        proc = subprocess.run(
            ["git", "hash-object", str(path)],
            capture_output=True,
            text=True,
            cwd=str(git_root),
            check=False,
        )
        blob = (proc.stdout or "").strip()
        if blob == expected_blob:
            result.add("data_ref_blob", "PASS", f"{name} blob={blob}")
        else:
            result.add(
                "data_ref_blob",
                "FAIL",
                f"{name} blob observé {blob!r} != attendu {expected_blob}",
            )


def run_precheck(cfg: DemoConfig, extra_paths: Optional[List[str]] = None) -> PrecheckResult:
    result = PrecheckResult(ok=True)

    result.tools["python3"] = _tool_version(["python3", "--version"])
    result.tools["rsync"] = _tool_version(["rsync", "--version"])
    result.tools["shasum"] = _tool_version(["shasum", "--version"])

    for name, ver in result.tools.items():
        status = "PASS" if ver != "indisponible" else "WARN"
        result.add(f"tool_{name}", status, ver)
        if name in ("python3", "shasum") and ver == "indisponible":
            result.ok = False

    try:
        cfg.validate_layout(create=True)
        result.add("workspace_layout", "PASS", str(cfg.workspace_root))
    except ValueError as exc:
        result.add("workspace_layout", "FAIL", str(exc))

    roots = cfg.allowed_roots()
    for raw in extra_paths or []:
        if is_unc(raw):
            result.add("path_reject_unc", "PASS", f"UNC rejeté en amont: {raw}")
            continue
        try:
            resolved = resolve_confined(raw, roots)
            result.add("path_confined", "PASS", str(resolved))
        except PathConfinementError as exc:
            result.add("path_confined", "PASS", f"Rejet attendu: {exc}")

    # Rejeter explicitement une destination UNC
    unc_samples = [
        r"\\FS-CIBLE-DEMO\Commun",
        r"\\FS-PAR-DEMO\Finance\Cloture",
    ]
    for unc in unc_samples:
        try:
            resolve_confined(unc, roots)
            result.add("reject_unc_destination", "FAIL", f"UNC accepté à tort: {unc}")
        except PathConfinementError:
            result.add("reject_unc_destination", "PASS", f"UNC refusé: {unc}")

    verify_reference_data(cfg, result)
    return result