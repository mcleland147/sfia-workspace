"""Configuration applicative fictive — Gestion des interventions."""

from __future__ import annotations

import json
from dataclasses import dataclass
from pathlib import Path
from typing import Dict

from .config import DemoConfig
from .fixtures import deterministic_bytes, fixture_catalog, sha256_hex

APP_CONFIG_NAME = "gestion-interventions.demo.json"

SOURCE_UNC = r"\\FS-LYO-DEMO\Technique\Applicatif\referentiel.json"
TARGET_UNC = r"\\FS-CIBLE-DEMO\Technique\Applicatif\referentiel.json"


@dataclass
class AppConfigState:
    path: Path
    active_unc: str
    history: list

    def to_dict(self) -> Dict[str, object]:
        return {
            "application": "Gestion des interventions",
            "referentiel_unc": self.active_unc,
            "qualification": "configuration_simulee_locale",
            "history": self.history,
        }


def config_path(cfg: DemoConfig) -> Path:
    return cfg.config_sim_root / APP_CONFIG_NAME


def init_app_config(cfg: DemoConfig) -> AppConfigState:
    path = config_path(cfg)
    path.parent.mkdir(parents=True, exist_ok=True)
    state = AppConfigState(path=path, active_unc=SOURCE_UNC, history=[])
    path.write_text(json.dumps(state.to_dict(), indent=2, ensure_ascii=False), encoding="utf-8")
    return state


def load_app_config(cfg: DemoConfig) -> AppConfigState:
    path = config_path(cfg)
    data = json.loads(path.read_text(encoding="utf-8"))
    return AppConfigState(
        path=path,
        active_unc=str(data["referentiel_unc"]),
        history=list(data.get("history", [])),
    )


def switch_to_target(cfg: DemoConfig, run_id: str) -> Dict[str, object]:
    state = load_app_config(cfg)
    state.history.append({"action": "bascule_cible", "from": state.active_unc, "to": TARGET_UNC, "run": run_id})
    state.active_unc = TARGET_UNC
    state.path.write_text(json.dumps(state.to_dict(), indent=2, ensure_ascii=False), encoding="utf-8")

    ref = next(f for f in fixture_catalog() if f.rel_path.endswith("referentiel.json"))
    local_target = cfg.share_target("Technique") / ref.rel_path
    payload = deterministic_bytes(ref)
    proof = {
        "qualification": "execute_local",
        "local_path": str(local_target),
        "sha256": sha256_hex(payload) if local_target.is_file() else None,
        "json_valid": _json_valid(local_target),
        "configured_unc": TARGET_UNC,
        "note": "Ne prouve pas le fonctionnement d'une application métier réelle.",
    }
    (cfg.proofs_root / f"app_bascule_{run_id}.json").write_text(json.dumps(proof, indent=2), encoding="utf-8")
    return proof


def restore_source_unc(cfg: DemoConfig, run_id: str) -> Dict[str, object]:
    state = load_app_config(cfg)
    state.history.append(
        {"action": "retour_arriere_unc", "from": state.active_unc, "to": SOURCE_UNC, "run": run_id}
    )
    state.active_unc = SOURCE_UNC
    state.path.write_text(json.dumps(state.to_dict(), indent=2, ensure_ascii=False), encoding="utf-8")
    proof = {
        "qualification": "execute_local",
        "configured_unc": SOURCE_UNC,
        "restored": True,
    }
    (cfg.proofs_root / f"app_restore_{run_id}.json").write_text(json.dumps(proof, indent=2), encoding="utf-8")
    return proof


def _json_valid(path: Path) -> bool:
    if not path.is_file():
        return False
    try:
        json.loads(path.read_text(encoding="utf-8"))
        return True
    except json.JSONDecodeError:
        return False