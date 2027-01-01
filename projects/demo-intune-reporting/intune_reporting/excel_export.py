"""Génération reporting_intune.xlsx."""

from __future__ import annotations

from pathlib import Path
from typing import List, Optional

from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.table import Table, TableStyleInfo

from .core import IndicateursLigne, ReportingResult


HEADER_FONT = Font(bold=True, color="FFFFFF")
HEADER_FILL = PatternFill("solid", fgColor="2F5496")


def _auto_width(ws) -> None:
    for col_cells in ws.columns:
        letter = get_column_letter(col_cells[0].column)
        width = max(len(str(c.value or "")) for c in col_cells) + 2
        ws.column_dimensions[letter].width = min(width, 48)


def _write_indicators_block(
    ws, start_row: int, title: str, rows: List[IndicateursLigne]
) -> int:
    ws.cell(start_row, 1, title).font = Font(bold=True, size=12)
    headers = [
        "Périmètre",
        "Inventorié",
        "GERE",
        "NON_GERE",
        "ABSENT",
        "Restant à déployer",
        "Taux déploiement",
    ]
    hr = start_row + 1
    for c, h in enumerate(headers, start=1):
        cell = ws.cell(hr, c, h)
        cell.font = HEADER_FONT
        cell.fill = HEADER_FILL
    for i, ind in enumerate(rows, start=hr + 1):
        ws.cell(i, 1, ind.libelle)
        ws.cell(i, 2, ind.inventorie)
        ws.cell(i, 3, ind.gere)
        ws.cell(i, 4, ind.non_gere)
        ws.cell(i, 5, ind.absent)
        ws.cell(i, 6, ind.restant)
        taux = ind.taux_deploiement
        ws.cell(i, 7, "N/A" if taux is None else round(taux, 4))
    return hr + len(rows) + 2


def _add_table(ws, ref: str, name: str) -> None:
    tab = Table(displayName=name, ref=ref)
    style = TableStyleInfo(
        name="TableStyleMedium2",
        showFirstColumn=False,
        showLastColumn=False,
        showRowStripes=True,
        showColumnStripes=False,
    )
    tab.tableStyleInfo = style
    ws.add_table(tab)


def format_taux(taux: Optional[float]) -> str:
    if taux is None:
        return "N/A"
    return f"{taux:.2%}"


def write_workbook(result: ReportingResult, path: Path) -> None:
    wb = Workbook()
    ws_syn = wb.active
    ws_syn.title = "Synthese"

    ws_syn["A1"] = "Reporting déploiement Intune"
    ws_syn["A1"].font = Font(bold=True, size=14)
    ws_syn["A2"] = "Date de référence"
    ws_syn["B2"] = result.date_reference.isoformat()

    global_rows = [result.indicateur_global] if result.indicateur_global else []
    next_row = _write_indicators_block(ws_syn, 4, "Indicateurs globaux", global_rows)
    next_row = _write_indicators_block(
        ws_syn, next_row, "Indicateurs par site", result.indicateurs_site
    )
    _write_indicators_block(
        ws_syn, next_row, "Indicateurs par vague", result.indicateurs_vague
    )

    if result.indicateurs_site:
        chart_start = ws_syn.max_row + 3
        ws_syn.cell(chart_start, 1, "Site")
        ws_syn.cell(chart_start, 2, "Taux déploiement")
        for i, ind in enumerate(result.indicateurs_site, start=chart_start + 1):
            ws_syn.cell(i, 1, ind.libelle)
            ws_syn.cell(i, 2, ind.taux_deploiement if ind.taux_deploiement is not None else 0)
        chart = BarChart()
        chart.title = "Avancement par site"
        chart.y_axis.title = "Taux"
        data = Reference(
            ws_syn,
            min_col=2,
            min_row=chart_start,
            max_row=chart_start + len(result.indicateurs_site),
        )
        cats = Reference(
            ws_syn,
            min_col=1,
            min_row=chart_start + 1,
            max_row=chart_start + len(result.indicateurs_site),
        )
        chart.add_data(data, titles_from_data=True)
        chart.set_categories(cats)
        chart.height = 10
        chart.width = 18
        ws_syn.add_chart(chart, f"E{chart_start}")

    _auto_width(ws_syn)

    ws_reg = wb.create_sheet("Registre")
    reg_headers = [
        "id_poste",
        "numero_serie",
        "site",
        "systeme_exploitation",
        "vague",
        "date_cible",
        "statut",
        "id_intune",
        "derniere_synchronisation",
        "en_retard",
    ]
    ws_reg.append(reg_headers)
    for hcell in ws_reg[1]:
        hcell.font = HEADER_FONT
        hcell.fill = HEADER_FILL
    for p in result.registre:
        ws_reg.append(
            [
                p.id_poste,
                p.numero_serie,
                p.site,
                p.systeme_exploitation,
                p.vague,
                p.date_cible.isoformat(),
                p.statut,
                p.id_intune,
                p.derniere_synchronisation.isoformat() if p.derniere_synchronisation else "",
                "Oui" if p.en_retard else "Non",
            ]
        )
    last = len(result.registre) + 1
    if last > 1:
        _add_table(ws_reg, f"A1:{get_column_letter(len(reg_headers))}{last}", "RegistreTable")
    _auto_width(ws_reg)

    ws_anom = wb.create_sheet("Anomalies")
    anom_headers = [
        "categorie",
        "description",
        "id_poste",
        "numero_serie",
        "site",
        "id_intune",
    ]
    ws_anom.append(anom_headers)
    for hcell in ws_anom[1]:
        hcell.font = HEADER_FONT
        hcell.fill = HEADER_FILL
    for a in result.anomalies:
        ws_anom.append(
            [a.categorie, a.description, a.id_poste, a.numero_serie, a.site, a.id_intune]
        )
    if result.retards:
        ws_anom.append([])
        ws_anom.append(["id_poste", "numero_serie", "site", "vague", "date_cible", "statut"])
        for p in result.retards:
            ws_anom.append(
                [
                    p.id_poste,
                    p.numero_serie,
                    p.site,
                    p.vague,
                    p.date_cible.isoformat(),
                    p.statut,
                ]
            )
    last_a = ws_anom.max_row
    if last_a > 1:
        _add_table(
            ws_anom, f"A1:{get_column_letter(len(anom_headers))}{min(last_a, len(result.anomalies)+1)}", "AnomaliesTable"
        )
    _auto_width(ws_anom)

    ws_pl = wb.create_sheet("Planning")
    pl_headers = ["site", "vague", "date_cible", "responsable", "inventorie", "gere", "restant", "taux_deploiement"]
    ws_pl.append(pl_headers)
    for hcell in ws_pl[1]:
        hcell.font = HEADER_FONT
        hcell.fill = HEADER_FILL
    site_ind = {i.libelle: i for i in result.indicateurs_site}
    for pl in result.planning:
        ind = site_ind.get(pl.site)
        ws_pl.append(
            [
                pl.site,
                pl.vague,
                pl.date_cible.isoformat(),
                pl.responsable,
                ind.inventorie if ind else 0,
                ind.gere if ind else 0,
                ind.restant if ind else 0,
                format_taux(ind.taux_deploiement) if ind else "N/A",
            ]
        )
    if len(result.planning) > 0:
        _add_table(ws_pl, f"A1:{get_column_letter(len(pl_headers))}{len(result.planning)+1}", "PlanningTable")
    _auto_width(ws_pl)

    path.parent.mkdir(parents=True, exist_ok=True)
    wb.save(path)