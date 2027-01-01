"""Orchestration lecture CSV → calcul → exports."""

from __future__ import annotations

from datetime import date
from pathlib import Path
from typing import Tuple

from .core import process_reporting
from .excel_export import write_workbook
from .io_csv import read_csv_semicolon, require_columns
from .journal import write_journal

COL_INVENTAIRE = ["id_poste", "numero_serie", "site", "systeme_exploitation"]
COL_INTUNE = ["id_intune", "numero_serie", "statut_gestion", "derniere_synchronisation"]
COL_PLANNING = ["site", "vague", "date_cible", "responsable"]


def run_reporting(
    input_dir: Path,
    output_dir: Path,
    date_reference: date,
) -> Tuple[bool, str]:
    """Exécute le reporting. Retourne (succès, message)."""
    input_dir = input_dir.resolve()
    output_dir = output_dir.resolve()
    journal_path = output_dir / "journal_traitement.txt"
    xlsx_path = output_dir / "reporting_intune.xlsx"
    date_str = date_reference.isoformat()

    try:
        inv_path = input_dir / "inventaire.csv"
        int_path = input_dir / "export_intune.csv"
        pl_path = input_dir / "planning_deploiement.csv"

        inv_cols, inventaire = read_csv_semicolon(inv_path)
        int_cols, intune = read_csv_semicolon(int_path)
        pl_cols, planning = read_csv_semicolon(pl_path)

        require_columns(inv_path, inv_cols, COL_INVENTAIRE)
        require_columns(int_path, int_cols, COL_INTUNE)
        require_columns(pl_path, pl_cols, COL_PLANNING)

        if not inventaire:
            raise ValueError("Inventaire vide : aucun poste à traiter")

        result = process_reporting(inventaire, intune, planning, date_reference)
        write_workbook(result, xlsx_path)
        write_journal(
            journal_path,
            input_dir=input_dir,
            output_dir=output_dir,
            date_reference=date_str,
            success=True,
            result=result,
        )
        return True, str(xlsx_path)
    except Exception as exc:
        write_journal(
            journal_path,
            input_dir=input_dir,
            output_dir=output_dir,
            date_reference=date_str,
            success=False,
            error_message=str(exc),
        )
        return False, str(exc)