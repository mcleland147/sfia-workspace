"""Rapport de synthèse et critères."""

from __future__ import annotations

import json
import platform
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List

from .config import DemoConfig
from .fixtures import EXPECTED_TOTAL_FILES


def build_synthesis(
    cfg: DemoConfig,
    run_id: str,
    sections: Dict[str, Any],
) -> Dict[str, Any]:
    criteria = [
        {
            "id": "C1_livrables_sous_projet",
            "status": "satisfait",
            "note": "Arborescence sous projects/demo-file-share-migration/",
        },
        {
            "id": "C2_data_immutable",
            "status": sections.get("precheck", {}).get("data_refs_ok", "a_verifier"),
            "note": "Blobs Git des cinq référentiels vérifiés en précontrôle.",
        },
        {
            "id": "C3_generation_44_deterministe",
            "status": "satisfait" if sections.get("generation", {}).get("file_count") == EXPECTED_TOTAL_FILES else "non_satisfait",
        },
        {
            "id": "C4_confinement_chemins",
            "status": "satisfait" if sections.get("precheck", {}).get("ok") else "partiel",
        },
        {
            "id": "C5_sync_isolee",
            "status": "satisfait" if sections.get("sync_all_ok") else "non_satisfait",
        },
        {
            "id": "C6_tests_pos_neg",
            "status": sections.get("tests_status", "execute"),
        },
        {
            "id": "C7_droits_modeles",
            "status": "satisfait_modele",
            "note": "ACL natives non vérifiées — qualification modélisée explicitée.",
        },
        {
            "id": "C8_rollback_deux_scenarios",
            "status": "satisfait" if sections.get("rollback_ok") else "non_satisfait",
        },
        {
            "id": "C9_non_extrapolation_555k",
            "status": "satisfait",
            "note": "Résultats limités au jeu de 44 fichiers fictifs.",
        },
    ]
    limits = [
        "Hôte darwin — verrouillage Windows et ACL SMB/NTFS non exécutés nativement.",
        "PowerShell non requis ; implémentation Python 3.9.",
        "Aucune connexion aux UNC fictifs.",
        "Débit/volume théorique (555 000 fichiers, To) : non mesuré.",
    ]
    return {
        "run_id": run_id,
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "host": platform.platform(),
        "workspace": str(cfg.workspace_root),
        "criteria": criteria,
        "limits": limits,
        "sections": sections,
        "interpretation": {
            "execute_observed": "Génération, inventaires, copie/sync locale, tests unitaires, JSON applicatif.",
            "modeled": "Droits partage/NTFS, verrouillage Finance simulé.",
            "not_verified": "AD, SMB réel, application métier, volumes théoriques.",
        },
    }


def write_reports(cfg: DemoConfig, run_id: str, synthesis: Dict[str, Any]) -> Path:
    json_path = cfg.reports_root / f"synthesis_{run_id}.json"
    json_path.write_text(json.dumps(synthesis, indent=2, ensure_ascii=False), encoding="utf-8")

    md_path = cfg.reports_root / f"synthesis_{run_id}.md"
    lines: List[str] = [
        "# Rapport de synthèse — démonstration migration partages (scénario 03)",
        "",
        f"- **Run** : `{run_id}`",
        f"- **Workspace** : `{cfg.workspace_root}`",
        f"- **Généré** : {synthesis['generated_at']}",
        "",
        "## Critères",
        "",
    ]
    for c in synthesis["criteria"]:
        lines.append(f"- **{c['id']}** : {c['status']}" + (f" — {c.get('note', '')}" if c.get("note") else ""))
    lines.extend(["", "## Limites", ""])
    for lim in synthesis["limits"]:
        lines.append(f"- {lim}")
    lines.extend(["", "## Qualification des preuves", ""])
    for k, v in synthesis["interpretation"].items():
        lines.append(f"- **{k}** : {v}")
    md_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return md_path