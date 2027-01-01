"""Retour arrière simulé — avant et après écritures métier post-bascule."""

from __future__ import annotations

import json
from dataclasses import dataclass
from pathlib import Path
from typing import Dict

from .app_config import SOURCE_UNC, load_app_config, restore_source_unc
from .config import DemoConfig


@dataclass
class RollbackOutcome:
    scenario: str
    ok: bool
    stopped: bool
    preserved: bool
    detail: str
    proof_path: Path


def simulate_post_bascule_business_write(cfg: DemoConfig, run_id: str) -> Path:
    """Écriture métier simulée sur la cible (hors opérations de migration)."""
    path = cfg.share_target("Technique") / "Applicatif" / "ecriture_metier_post_bascule.txt"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(
        f"Écriture métier simulée post-bascule — run={run_id}\n"
        "Cette écriture n'est pas une opération de migration.\n",
        encoding="utf-8",
    )
    proof = cfg.proofs_root / f"business_write_{run_id}.json"
    proof.write_text(
        json.dumps({"path": str(path), "qualification": "simulated_business_write"}, indent=2),
        encoding="utf-8",
    )
    return path


def rollback_before_business_writes(cfg: DemoConfig, run_id: str) -> RollbackOutcome:
    """Scénario 1 : restauration configuration/accès simulés, sources intactes."""
    restore = restore_source_unc(cfg, run_id)
    state = load_app_config(cfg)
    ok = state.active_unc == SOURCE_UNC and restore.get("restored")
    proof_path = cfg.proofs_root / f"rollback_before_business_{run_id}.json"
    payload = {
        "scenario": "avant_ecriture_metier_post_bascule",
        "qualification": "execute_local",
        "restored_unc": state.active_unc,
        "sources_touched": False,
        "ok": ok,
    }
    proof_path.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    return RollbackOutcome(
        scenario=payload["scenario"],
        ok=bool(ok),
        stopped=False,
        preserved=True,
        detail="Configuration UNC simulée restaurée vers la source.",
        proof_path=proof_path,
    )


def rollback_after_business_writes(cfg: DemoConfig, run_id: str) -> RollbackOutcome:
    """Scénario 2 : arrêt sûr — aucune réconciliation ni écrasement automatique."""
    business_file = cfg.share_target("Technique") / "Applicatif" / "ecriture_metier_post_bascule.txt"
    exists_before = business_file.is_file()
    state_before = load_app_config(cfg)

    # Tentative de retour arrière automatique — refusée par conception
    proof_path = cfg.proofs_root / f"rollback_after_business_{run_id}.json"
    payload = {
        "scenario": "apres_ecriture_metier_post_bascule",
        "qualification": "arret_sur",
        "automatic_rollback": "refuse",
        "reconciliation": "aucune",
        "overwrite": "aucun",
        "business_file_preserved": exists_before and business_file.is_file(),
        "configured_unc_unchanged": state_before.active_unc,
        "diagnostic": (
            "Retour arrière automatique interrompu : écritures métier détectées sur la cible. "
            "Arbitrage humain requis."
        ),
        "ok": exists_before and business_file.is_file(),
    }
    proof_path.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    return RollbackOutcome(
        scenario=payload["scenario"],
        ok=bool(payload["ok"]),
        stopped=True,
        preserved=True,
        detail=payload["diagnostic"],
        proof_path=proof_path,
    )