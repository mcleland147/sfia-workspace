"""Modélisation des droits — comparaison à la matrice (sans ACL natives)."""

from __future__ import annotations

import csv
import json
from dataclasses import dataclass
from pathlib import Path
from typing import Dict, List

from .config import DemoConfig

MATRIX_FILE = "Scenario-03-Matrice-droits.csv"


@dataclass
class RightsRow:
    partage: str
    groupe: str
    identite: str
    droit_partage: str
    droit_ntfs: str
    lecture: str
    ecriture: str
    suppression: str
    note: str


def load_matrix(cfg: DemoConfig) -> List[RightsRow]:
    path = cfg.reference_data_dir / MATRIX_FILE
    rows: List[RightsRow] = []
    with path.open(encoding="utf-8", newline="") as fh:
        reader = csv.DictReader(fh, delimiter=";")
        for r in reader:
            rows.append(
                RightsRow(
                    partage=r["partage"].strip(),
                    groupe=r["groupe_fictif"].strip(),
                    identite=r["identite_test_fictive"].strip(),
                    droit_partage=r["droit_partage_attendu"].strip(),
                    droit_ntfs=r["droit_ntfs_attendu"].strip(),
                    lecture=r["lecture_attendue"].strip(),
                    ecriture=r["ecriture_attendue"].strip(),
                    suppression=r["suppression_attendue"].strip(),
                    note=r.get("note", "").strip(),
                )
            )
    return rows


def model_access(matrix: List[RightsRow]) -> Dict[str, object]:
    """Produit un modèle local d'accès — qualification: modélisé, non vérifié nativement."""
    by_share: Dict[str, List[Dict[str, str]]] = {}
    for row in matrix:
        by_share.setdefault(row.partage, []).append(
            {
                "identite": row.identite,
                "groupe": row.groupe,
                "lecture": row.lecture,
                "ecriture": row.ecriture,
                "suppression": row.suppression,
                "droit_partage": row.droit_partage,
                "droit_ntfs": row.droit_ntfs,
                "qualification": "modele_matrice",
            }
        )
    return {
        "qualification": "modele_matrice",
        "native_verification": "non_executee",
        "shares": by_share,
    }


def evaluate_rights(cfg: DemoConfig, run_id: str) -> Dict[str, object]:
    matrix = load_matrix(cfg)
    modeled = model_access(matrix)
    mismatches = []
    for row in matrix:
        if row.lecture not in ("Oui", "Non"):
            mismatches.append({"row": row.identite, "issue": "lecture_invalide"})
    report = {
        "matrix_rows": len(matrix),
        "modeled": modeled,
        "mismatches": mismatches,
        "ok": len(mismatches) == 0,
        "note": "Contrôle SMB/NTFS/AD réel non exécuté — comparaison documentaire à la matrice uniquement.",
    }
    out = cfg.reports_root / f"rights_{run_id}.json"
    out.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    return report