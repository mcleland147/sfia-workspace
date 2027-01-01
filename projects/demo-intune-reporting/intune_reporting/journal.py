"""Écriture journal_traitement.txt."""

from __future__ import annotations

from pathlib import Path
from typing import List, Optional

from .core import ReportingResult


def write_journal(
    path: Path,
    *,
    input_dir: Path,
    output_dir: Path,
    date_reference: str,
    success: bool,
    result: Optional[ReportingResult] = None,
    error_message: Optional[str] = None,
    extra_lines: Optional[List[str]] = None,
) -> None:
    lines = [
        "=== Journal de traitement — Reporting Intune ===",
        f"Répertoire entrée : {input_dir.resolve()}",
        f"Répertoire sortie : {output_dir.resolve()}",
        f"Date de référence : {date_reference}",
    ]
    if result is not None:
        lines.append(f"Postes inventoriés traités : {len(result.registre)}")
        lines.append(f"Anomalies détectées : {len(result.anomalies)}")
        lines.append(f"Retards (postes non GERE après date cible) : {len(result.retards)}")
        if result.indicateur_global:
            g = result.indicateur_global
            lines.append(
                "Indicateurs globaux : "
                f"inventorié={g.inventorie}, GERE={g.gere}, NON_GERE={g.non_gere}, "
                f"ABSENT={g.absent}, restant={g.restant}, "
                f"taux={g.taux_deploiement if g.taux_deploiement is not None else 'N/A'}"
            )
        cats = {}
        for a in result.anomalies:
            cats[a.categorie] = cats.get(a.categorie, 0) + 1
        if cats:
            lines.append("Anomalies par catégorie : " + ", ".join(f"{k}={v}" for k, v in sorted(cats.items())))
    if extra_lines:
        lines.extend(extra_lines)
    if error_message:
        lines.append(f"Erreur : {error_message}")
    lines.append(f"Résultat : {'SUCCÈS' if success else 'ERREUR'}")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")