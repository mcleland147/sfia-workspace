"""Spécification déterministe des 44 fichiers fictifs (jeu de démonstration, non données sources)."""

from __future__ import annotations

import csv
import hashlib
from dataclasses import dataclass
from pathlib import Path
from typing import Dict, List, Optional, Tuple

PROJECT_DATA = Path(__file__).resolve().parents[1] / "data"
MANIFEST = PROJECT_DATA / "Scenario-03-Manifeste-donnees.csv"

EXPECTED_TOTAL_FILES = 44
EXPECTED_BY_SHARE = {"Commun": 12, "Finance": 10, "RH": 8, "Technique": 14}

DATA_REF_BLOBS = {
    "Scenario-03-Dependance-applicative.md": "5c2aa94ffc2bf133473703fc98afad7e890bba6a",
    "Scenario-03-Inventaire.csv": "32f8126ecb4839134caee25bc33aea6c2311ed31",
    "Scenario-03-Manifeste-donnees.csv": "425d809f5681e0573ea04764a47dc29bbd842d21",
    "Scenario-03-Bac-a-sable.md": "df183f08400eb8a347a7dd320375680b1db07730",
    "Scenario-03-Matrice-droits.csv": "3480b92b39c7fe1f4d204abf85db1f2b38f31393",
}


@dataclass(frozen=True)
class FixtureFile:
    share: str
    rel_path: str  # posix relative inside share
    kind: str
    note: str = ""
    empty: bool = False
    lock_simulated: bool = False

    @property
    def display_path(self) -> str:
        return f"{self.share}/{self.rel_path}"


def _load_manifest_counts() -> Dict[str, int]:
    counts: Dict[str, int] = {}
    with MANIFEST.open(encoding="utf-8", newline="") as fh:
        reader = csv.DictReader(fh, delimiter=";")
        for row in reader:
            share = row["partage"].strip()
            counts[share] = int(row["nombre_fichiers_fixture_propose"].strip())
    return counts


def fixture_catalog() -> List[FixtureFile]:
    """Catalogue fixe aligné sur le manifeste (44 fichiers, contenus fictifs générés)."""
    files = [
        FixtureFile("Commun", "Information/bienvenue.txt", "txt", "fichier_temoin"),
        FixtureFile("Commun", "Information/notes_generales.txt", "txt"),
        FixtureFile("Commun", "Documents communs/rapport_annuel.pdf", "pdf"),
        FixtureFile("Commun", "Documents communs/liste_contacts.csv", "csv"),
        FixtureFile("Commun", "Documents communs/memo_interne.docx", "docx"),
        FixtureFile("Commun", "Espace Nom/fichier avec espaces.txt", "txt", "espaces"),
        FixtureFile("Commun", "Archives/commun_01.txt", "txt"),
        FixtureFile("Commun", "Archives/commun_02.csv", "csv"),
        FixtureFile("Commun", "Archives/commun_03.txt", "txt"),
        FixtureFile("Commun", "Archives/commun_04.pdf", "pdf"),
        FixtureFile("Commun", "Archives/commun_05.docx", "docx"),
        FixtureFile("Commun", "Archives/commun_06.txt", "txt"),
        FixtureFile("Finance", "Cloture/controle.csv", "csv", "fichier_temoin"),
        FixtureFile("Finance", "Cloture/bilan_trimestriel.xlsx", "xlsx"),
        FixtureFile("Finance", "Cloture/synthese.pdf", "pdf"),
        FixtureFile("Finance", "Cloture/notes_cloture.txt", "txt"),
        FixtureFile("Finance", "Cloture/fichier_vide.txt", "txt", "fichier_vide", empty=True),
        FixtureFile("Finance", "Cloture/verrouille_simule.csv", "csv", "verrou_simule", lock_simulated=True),
        FixtureFile("Finance", "Budget/ligne_budget_01.csv", "csv"),
        FixtureFile("Finance", "Budget/ligne_budget_02.xlsx", "xlsx"),
        FixtureFile("Finance", "Budget/justificatif.pdf", "pdf"),
        FixtureFile("Finance", "Budget/commentaire.txt", "txt"),
        FixtureFile("RH", "Procedures/accueil.txt", "txt", "fichier_temoin"),
        FixtureFile("RH", "Procedures/guide_acces_employé.pdf", "pdf", "accents"),
        FixtureFile("RH", "Procedures/checklist.docx", "docx"),
        FixtureFile("RH", "Contrats/modele_contrat.pdf", "pdf"),
        FixtureFile("RH", "Contrats/liste_stagiaires.csv", "csv"),
        FixtureFile("RH", "Contrats/note_interne.txt", "txt"),
        FixtureFile("RH", "Formations/catalogue_2026.txt", "txt"),
        FixtureFile("RH", "Formations/inscription_formulaire.docx", "docx"),
        FixtureFile("Technique", "Applicatif/referentiel.json", "json", "fichier_temoin_dep_app"),
        FixtureFile(
            "Technique",
            "Applicatif/logs/applicatif/chargement/interventions/trace_niveau1/niveau2/niveau3/readme_long_chemin.txt",
            "txt",
            "arborescence_profonde_chemin_long",
        ),
        FixtureFile("Technique", "Applicatif/config/app_params.json", "json"),
        FixtureFile("Technique", "Applicatif/exports/snapshot.csv", "csv"),
        FixtureFile("Technique", "Applicatif/exports/manifeste_local.txt", "txt"),
        FixtureFile("Technique", "Applicatif/exports/archive_config.zip", "zip"),
        FixtureFile("Technique", "Maintenance/ticket_1001.txt", "txt"),
        FixtureFile("Technique", "Maintenance/ticket_1002.txt", "txt"),
        FixtureFile("Technique", "Maintenance/inventaire_pieces.csv", "csv"),
        FixtureFile("Technique", "Maintenance/procedure.txt", "txt"),
        FixtureFile("Technique", "Maintenance/rapport.pdf", "pdf"),
        FixtureFile("Technique", "Maintenance/schema.zip", "zip"),
        FixtureFile("Technique", "Maintenance/diagnostic.json", "json"),
        FixtureFile("Technique", "Maintenance/version.txt", "txt"),
    ]
    manifest_counts = _load_manifest_counts()
    by_share: Dict[str, int] = {}
    for item in files:
        by_share[item.share] = by_share.get(item.share, 0) + 1
    for share, expected in manifest_counts.items():
        if by_share.get(share, 0) != expected:
            raise RuntimeError(
                f"Catalogue fixture incohérent pour {share}: {by_share.get(share, 0)} != {expected}"
            )
    if len(files) != EXPECTED_TOTAL_FILES:
        raise RuntimeError(f"Catalogue fixture: {len(files)} fichiers != {EXPECTED_TOTAL_FILES}")
    return files


def empty_dirs_for_catalog() -> List[Tuple[str, str]]:
    """Dossiers vides explicites (hors décompte des 44 fichiers)."""
    return [
        ("Commun", "Dossier vide"),
        ("Commun", "Espace Nom/sous-dossier vide"),
    ]


def deterministic_bytes(fixture: FixtureFile) -> bytes:
    """Contenu binaire déterministe pour un fichier fictif."""
    if fixture.empty:
        return b""

    if fixture.rel_path.endswith("referentiel.json"):
        return (
            b'{\n  "application": "Gestion des interventions",\n'
            b'  "version": "demo-1",\n'
            b'  "interventions": [\n'
            b'    {"id": "INT-001", "statut": "ouverte", "priorite": "normale"}\n'
            b"  ]\n}\n"
        )

    if fixture.kind == "json":
        seed = hashlib.sha256(f"DEMO-S03-JSON|{fixture.display_path}".encode()).hexdigest()
        return (
            f'{{"share":"{fixture.share}","path":"{fixture.rel_path}",'
            f'"seed":"{seed[:16]}","demo":true}}\n'
        ).encode("utf-8")

    if fixture.kind == "csv":
        header = "col_a;col_b;valeur\n"
        row = f"1;demo;{hashlib.sha256(fixture.display_path.encode()).hexdigest()[:12]}\n"
        body = header + row
        if fixture.lock_simulated:
            body += "# DEMO_LOCK_SIMULATED=1 (comportement Windows non reproduit nativement sur cet hôte)\n"
        return body.encode("utf-8")

    if fixture.kind == "txt":
        text = (
            f"FICHIER FICTIF DÉMONSTRATION — scénario 03\n"
            f"Partage: {fixture.share}\n"
            f"Chemin: {fixture.rel_path}\n"
            f"Empreinte contenu: {hashlib.sha256(fixture.display_path.encode()).hexdigest()}\n"
        )
        if "accents" in fixture.note or "employé" in fixture.rel_path:
            text += "Ligne accentuée: procédure accès employé — été à prévoir\n"
        return text.encode("utf-8")

    if fixture.kind == "pdf":
        # PDF minimal valide
        payload = f"DEMO PDF {fixture.display_path}".encode("latin-1", errors="replace")
        head = (
            b"%PDF-1.4\n1 0 obj<< /Type /Catalog /Pages 2 0 R >>endobj\n"
            b"2 0 obj<< /Type /Pages /Kids [3 0 R] /Count 1 >>endobj\n"
            b"3 0 obj<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 200] "
            b"/Contents 4 0 R >>endobj\n"
        )
        stream = ("4 0 obj<< /Length %d >>stream\n" % len(payload)).encode("ascii")
        tail = (
            b"\nendstream endobj\nxref\n0 5\n0000000000 65535 f \n"
            b"trailer<< /Size 5 /Root 1 0 R >>\nstartxref\n0\n%%EOF\n"
        )
        return head + stream + payload + tail

    if fixture.kind == "docx":
        # OOXML minimal (ZIP) — contenu texte brut marqué DEMO dans un seul membre
        import io
        import zipfile

        buf = io.BytesIO()
        with zipfile.ZipFile(buf, "w", compression=zipfile.ZIP_DEFLATED) as zf:
            zf.writestr(
                "[Content_Types].xml",
                '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
                '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
                '<Default Extension="xml" ContentType="application/xml"/>'
                "</Types>",
            )
            zf.writestr(
                "word/document.xml",
                f'<?xml version="1.0"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
                f"<w:body><w:p><w:r><w:t>DEMO DOCX {fixture.display_path}</w:t></w:r></w:p></w:body></w:document>",
            )
        return buf.getvalue()

    if fixture.kind == "xlsx":
        import io
        import zipfile

        buf = io.BytesIO()
        with zipfile.ZipFile(buf, "w", compression=zipfile.ZIP_DEFLATED) as zf:
            zf.writestr(
                "[Content_Types].xml",
                '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
                '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
                '<Override PartName="/xl/workbook.xml" '
                'ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'
                "</Types>",
            )
            zf.writestr(
                "xl/workbook.xml",
                f'<?xml version="1.0"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
                f'<sheets><sheet name="Demo" sheetId="1"/></sheets></workbook>',
            )
        return buf.getvalue()

    if fixture.kind == "zip":
        import io
        import zipfile

        buf = io.BytesIO()
        with zipfile.ZipFile(buf, "w", compression=zipfile.ZIP_DEFLATED) as zf:
            inner = deterministic_bytes(
                FixtureFile(fixture.share, fixture.rel_path + ".inner.txt", "txt")
            )
            zf.writestr("inner_demo.txt", inner)
        return buf.getvalue()

    raise ValueError(f"Type non géré: {fixture.kind} pour {fixture.display_path}")


def sha256_hex(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()