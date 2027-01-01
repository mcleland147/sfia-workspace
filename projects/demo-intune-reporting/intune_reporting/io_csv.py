"""Lecture CSV UTF-8 point-virgule."""

from __future__ import annotations

import csv
from pathlib import Path
from typing import Dict, List


def read_csv_semicolon(path: Path) -> tuple[List[str], List[Dict[str, str]]]:
    if not path.is_file():
        raise FileNotFoundError(f"Fichier indispensable absent : {path}")
    with path.open(encoding="utf-8", newline="") as fh:
        reader = csv.DictReader(fh, delimiter=";")
        if reader.fieldnames is None:
            raise ValueError(f"Structure incompatible (en-têtes manquants) : {path}")
        fieldnames = list(reader.fieldnames)
        rows = []
        for row in reader:
            rows.append({k: (v if v is not None else "") for k, v in row.items()})
        return fieldnames, rows


def require_columns(path: Path, fieldnames: List[str], expected: List[str]) -> None:
    keys = set(fieldnames)
    missing = [c for c in expected if c not in keys]
    extra = [c for c in keys if c not in expected]
    if missing or extra:
        raise ValueError(
            f"Structure incompatible pour {path.name} : "
            f"colonnes attendues {expected}, manquantes={missing}, inattendues={sorted(extra)}"
        )