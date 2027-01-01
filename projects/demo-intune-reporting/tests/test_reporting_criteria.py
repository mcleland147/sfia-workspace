"""Tests et recalculs indépendants alignés sur CA-01 à CA-06 (données originales + copies)."""

from __future__ import annotations

import shutil
import subprocess
import sys
from datetime import date
from pathlib import Path

import pytest
from openpyxl import load_workbook

from intune_reporting.core import build_indicateurs, normalize_serial, process_reporting
from intune_reporting.io_csv import read_csv_semicolon

PROJECT = Path(__file__).resolve().parents[1]
DATA = PROJECT / "data"
FIXTURES = Path(__file__).resolve().parent / "fixtures"
PYTHON = PROJECT / ".venv" / "bin" / "python"
SCRIPT = PROJECT / "generate_reporting_intune.py"
REF = date(2027, 1, 1)


def _load_original():
    _, inv = read_csv_semicolon(DATA / "inventaire.csv")
    _, inte = read_csv_semicolon(DATA / "export_intune.csv")
    _, pl = read_csv_semicolon(DATA / "planning_deploiement.csv")
    return process_reporting(inv, inte, pl, REF)


def test_ca01_registre_exhaustif_et_statuts():
    """CA-01 : une ligne par poste, ABSENT/GERE/NON_GERE, séries inconnues hors registre."""
    r = _load_original()
    assert len(r.registre) == 150
    assert len({p.id_poste for p in r.registre}) == 150
    assert all(p.serie_norm == normalize_serial(p.numero_serie) for p in r.registre)
    statuses = {p.statut for p in r.registre}
    assert statuses <= {"GERE", "NON_GERE", "ABSENT"}
    inconnues = {a.numero_serie for a in r.anomalies if a.categorie == "SERIE_INCONNUE"}
    registre_series = {p.serie_norm for p in r.registre}
    assert inconnues.isdisjoint(registre_series)
    assert "FICT-SN-HORS-001" in inconnues


def test_ca02_indicateurs_independants():
    """CA-02 : totaux globaux, par site et par vague recalculés à la main."""
    r = _load_original()
    g = r.indicateur_global
    assert g is not None
    assert g.gere + g.non_gere + g.absent == g.inventorie == 150
    assert g.restant == g.non_gere + g.absent
    assert g.taux_deploiement == pytest.approx(114 / 150)

    by_site = {}
    for p in r.registre:
        by_site.setdefault(p.site, []).append(p)
    for ind in r.indicateurs_site:
        manual = build_indicateurs(by_site[ind.libelle], ind.libelle)
        assert ind == manual

    by_vague = {}
    for p in r.registre:
        by_vague.setdefault(p.vague, []).append(p)
    for ind in r.indicateurs_vague:
        manual = build_indicateurs(by_vague[ind.libelle], ind.libelle)
        assert ind == manual

    empty = build_indicateurs([], "vide")
    assert empty.taux_deploiement is None
    assert empty.inventorie == 0


def test_ca03_anomalies_et_retards():
    """CA-03 : catégories d'anomalies, retard distinct, statut inchangé si sync ancienne."""
    r = _load_original()
    cats = {a.categorie for a in r.anomalies}
    assert "DOUBLON_INTUNE" in cats
    assert "SERIE_INCONNUE" in cats
    assert "SERIE_VIDE" in cats
    assert "OS_NON_RENSEIGNE" in cats
    assert "SYNC_ANCIENNE" in cats

    lil003 = next(p for p in r.registre if p.id_poste == "PC-LIL-003")
    assert lil003.statut == "GERE"
    sync_anom = [a for a in r.anomalies if a.categorie == "SYNC_ANCIENNE"]
    assert len(sync_anom) == 1
    assert sync_anom[0].id_poste == "PC-LIL-003"

    retards = [p for p in r.registre if p.en_retard]
    assert len(retards) == len(r.retards) == 13
    par029 = next(p for p in r.registre if p.id_poste == "PC-PAR-029")
    assert par029.statut == "NON_GERE" and par029.en_retard


def test_ca04_classeur_et_journal(tmp_path):
    """CA-04 : quatre onglets, date de référence, cohérence journal."""
    out = tmp_path / "out"
    proc = subprocess.run(
        [str(PYTHON), str(SCRIPT), "--input-dir", str(DATA), "--output-dir", str(out)],
        cwd=PROJECT,
        capture_output=True,
        text=True,
    )
    assert proc.returncode == 0, proc.stderr
    wb = load_workbook(out / "reporting_intune.xlsx")
    assert wb.sheetnames == ["Synthese", "Registre", "Anomalies", "Planning"]
    assert wb["Synthese"]["B2"].value == "2027-01-01"
    journal = (out / "journal_traitement.txt").read_text(encoding="utf-8")
    assert "2027-01-01" in journal
    assert "SUCCÈS" in journal
    assert "inventorié=150" in journal


def test_ca05_recalcul_sur_copie(tmp_path):
    """CA-05 : copie modifiée → indicateurs évoluent ; originaux inchangés."""
    blobs_before = {
        p.name: subprocess.check_output(["git", "hash-object", str(p)], cwd=PROJECT, text=True).strip()
        for p in DATA.glob("*.csv")
    }
    work = tmp_path / "copy_data"
    shutil.copytree(DATA, work)
    inv_path = work / "inventaire.csv"
    text = inv_path.read_text(encoding="utf-8")
    inv_path.write_text(
        text
        + "PC-TEST-001;FICT-SN-TEST-001;Paris;Windows 11\n",
        encoding="utf-8",
    )

    out1 = tmp_path / "out1"
    out2 = tmp_path / "out2"
    subprocess.check_call([str(PYTHON), str(SCRIPT), "--input-dir", str(DATA), "--output-dir", str(out1)], cwd=PROJECT)
    subprocess.check_call([str(PYTHON), str(SCRIPT), "--input-dir", str(work), "--output-dir", str(out2)], cwd=PROJECT)

    j1 = (out1 / "journal_traitement.txt").read_text()
    j2 = (out2 / "journal_traitement.txt").read_text()
    assert "inventorié=150" in j1
    assert "inventorié=151" in j2
    assert "inventorié=151" not in j1

    blobs_after = {
        p.name: subprocess.check_output(["git", "hash-object", str(p)], cwd=PROJECT, text=True).strip()
        for p in DATA.glob("*.csv")
    }
    assert blobs_before == blobs_after


@pytest.mark.parametrize(
    "fixture_name,expected_fragment",
    [
        ("missing_file", "Fichier indispensable absent"),
        ("bad_columns", "Structure incompatible"),
        ("dup_serial", "dupliquée"),
        ("empty_serial_inv", "numero_serie vide"),
        ("planning_ambiguous", "plusieurs fois"),
        ("invalid_statut", "statut_gestion"),
        ("contradictory_intune", "contradictoires"),
        ("planning_missing", "Planning manquant"),
    ],
)
def test_ca06_erreurs_bloquantes(tmp_path, fixture_name, expected_fragment):
    """CA-06 : scénarios d'erreur → message explicite, pas de faux succès."""
    fixdir = FIXTURES / fixture_name
    out = tmp_path / fixture_name
    proc = subprocess.run(
        [str(PYTHON), str(SCRIPT), "--input-dir", str(fixdir), "--output-dir", str(out)],
        cwd=PROJECT,
        capture_output=True,
        text=True,
    )
    assert proc.returncode != 0
    assert expected_fragment.lower() in (proc.stderr + proc.stdout).lower()
    journal = (out / "journal_traitement.txt").read_text(encoding="utf-8")
    assert "ERREUR" in journal
    assert "Résultat : ERREUR" in journal