"""Chargement et validation de la configuration de démonstration."""

from __future__ import annotations

import json
from dataclasses import dataclass
from pathlib import Path
from typing import Any, Dict, List

from .paths import PathConfinementError, resolve_confined

REQUIRED_SUBDIRS = (
    "source",
    "target",
    "config_sim",
    "logs",
    "inventories",
    "proofs",
    "reports",
)

WAVES: List[List[str]] = [
    ["Commun"],
    ["Finance", "RH"],
    ["Technique"],
]


@dataclass
class DemoConfig:
    project_root: Path
    workspace_root: Path
    reference_data_dir: Path
    source_root: Path
    target_root: Path
    config_sim_root: Path
    logs_root: Path
    inventories_root: Path
    proofs_root: Path
    reports_root: Path

    @classmethod
    def from_dict(cls, project_root: Path, data: Dict[str, Any]) -> "DemoConfig":
        project_root = project_root.resolve()
        if "workspace_root" not in data:
            raise ValueError("Clé obligatoire manquante: workspace_root")
        ws_raw = Path(str(data["workspace_root"]))
        if not ws_raw.is_absolute():
            ws_raw = (project_root / ws_raw).resolve()
        else:
            ws_raw = ws_raw.resolve()
        allowed = [ws_raw]
        workspace = resolve_confined(str(ws_raw), allowed)

        ref_default = project_root / "data"
        ref_path = Path(str(data.get("reference_data_dir", str(ref_default))))
        if not ref_path.is_absolute():
            ref_path = (project_root / ref_path).resolve()
        ref_allowed = [workspace, project_root]
        reference_data = resolve_confined(str(ref_path), ref_allowed)

        def sub(name: str) -> Path:
            key = f"{name}_root"
            if key in data:
                return resolve_confined(str(data[key]), [workspace])
            return resolve_confined(str(workspace / name), [workspace])

        cfg = cls(
            project_root=project_root,
            workspace_root=workspace,
            reference_data_dir=reference_data,
            source_root=sub("source"),
            target_root=sub("target"),
            config_sim_root=sub("config_sim"),
            logs_root=sub("logs"),
            inventories_root=sub("inventories"),
            proofs_root=sub("proofs"),
            reports_root=sub("reports"),
        )
        cfg.validate_layout(create=True)
        return cfg

    @classmethod
    def load_file(cls, project_root: Path, path: Path) -> "DemoConfig":
        with path.open(encoding="utf-8") as fh:
            data = json.load(fh)
        if not isinstance(data, dict):
            raise ValueError("Configuration JSON: objet racine attendu.")
        return cls.from_dict(project_root, data)

    def allowed_roots(self) -> List[Path]:
        return [self.workspace_root]

    def validate_layout(self, create: bool = True) -> None:
        if create:
            self.workspace_root.mkdir(parents=True, exist_ok=True)
            for name in REQUIRED_SUBDIRS:
                (self.workspace_root / name).mkdir(parents=True, exist_ok=True)
        for name in REQUIRED_SUBDIRS:
            p = self.workspace_root / name
            if not p.is_dir():
                raise ValueError(f"Répertoire workspace manquant: {p}")

    def share_source(self, share: str) -> Path:
        return self.source_root / share

    def share_target(self, share: str) -> Path:
        return self.target_root / share

    def to_public_dict(self) -> Dict[str, str]:
        return {
            "workspace_root": str(self.workspace_root),
            "reference_data_dir": str(self.reference_data_dir),
            "source_root": str(self.source_root),
            "target_root": str(self.target_root),
        }


def load_example_config(project_root: Path, workspace_root: Path) -> DemoConfig:
    """Configuration minimale pour les tests locaux."""
    data = {
        "workspace_root": str(workspace_root),
        "reference_data_dir": str(project_root / "data"),
    }
    return DemoConfig.from_dict(project_root, data)