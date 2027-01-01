#!/usr/bin/env python3
"""Script local de reporting déploiement Intune (conception fonctionnelle V1)."""

from __future__ import annotations

import argparse
import sys
from datetime import datetime
from pathlib import Path

from intune_reporting.pipeline import run_reporting

DEFAULT_REF = "2027-01-01"


def main() -> int:
    project_root = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Génère reporting_intune.xlsx et journal_traitement.txt depuis les CSV d'entrée."
    )
    parser.add_argument(
        "--input-dir",
        type=Path,
        default=project_root / "data",
        help="Répertoire contenant inventaire.csv, export_intune.csv, planning_deploiement.csv",
    )
    parser.add_argument(
        "--output-dir",
        type=Path,
        default=project_root / "output",
        help="Répertoire de sortie pour le classeur et le journal",
    )
    parser.add_argument(
        "--date-reference",
        default=DEFAULT_REF,
        help="Date de référence AAAA-MM-JJ (défaut démo : 2027-01-01)",
    )
    args = parser.parse_args()

    try:
        ref = datetime.strptime(args.date_reference, "%Y-%m-%d").date()
    except ValueError:
        print(f"Date de référence invalide : {args.date_reference!r}", file=sys.stderr)
        return 2

    ok, msg = run_reporting(args.input_dir, args.output_dir, ref)
    if ok:
        print(f"Reporting généré : {msg}")
        return 0
    print(f"Échec du traitement : {msg}", file=sys.stderr)
    return 1


if __name__ == "__main__":
    sys.exit(main())