"""Génère les jeux de test CA-06 (copies synthétiques, pas données de démo)."""

from pathlib import Path
import shutil

BASE = Path(__file__).parent / "fixtures"
DATA = Path(__file__).parents[1] / "data"


def seed(name: str) -> Path:
    d = BASE / name
    d.mkdir(parents=True, exist_ok=True)
    for f in DATA.glob("*.csv"):
        shutil.copy(f, d / f.name)
    return d


def main() -> None:
    (BASE / "missing_file").mkdir(parents=True, exist_ok=True)
    shutil.copy(DATA / "export_intune.csv", BASE / "missing_file" / "export_intune.csv")
    shutil.copy(DATA / "planning_deploiement.csv", BASE / "missing_file" / "planning_deploiement.csv")

    (BASE / "bad_columns" / "inventaire.csv").write_text(
        "id_poste;serial;site;os\nx;y;z;w\n", encoding="utf-8"
    )
    for f in ("export_intune.csv", "planning_deploiement.csv"):
        shutil.copy(DATA / f, BASE / "bad_columns" / f)

    d = seed("dup_serial")
    lines = (d / "inventaire.csv").read_text(encoding="utf-8").strip().split("\n")
    dup = lines[1].replace("PC-PAR-001", "PC-PAR-DUP")
    (d / "inventaire.csv").write_text("\n".join(lines + [dup]) + "\n", encoding="utf-8")

    d = seed("empty_serial_inv")
    text = (d / "inventaire.csv").read_text(encoding="utf-8")
    (d / "inventaire.csv").write_text(text.replace("FICT-SN-PAR-002", "  "), encoding="utf-8")

    d = seed("planning_ambiguous")
    text = (d / "planning_deploiement.csv").read_text(encoding="utf-8")
    (d / "planning_deploiement.csv").write_text(
        text + "Paris;V9;2026-01-01;X\n", encoding="utf-8"
    )

    d = seed("planning_missing")
    rows = [
        r
        for r in (d / "planning_deploiement.csv").read_text(encoding="utf-8").strip().split("\n")
        if "Marseille" not in r
    ]
    (d / "planning_deploiement.csv").write_text("\n".join(rows) + "\n", encoding="utf-8")

    d = seed("invalid_statut")
    text = (d / "export_intune.csv").read_text(encoding="utf-8")
    (d / "export_intune.csv").write_text(text.replace(";GERE;", ";INCONNU;", 1), encoding="utf-8")

    d = seed("contradictory_intune")
    lines = (d / "export_intune.csv").read_text(encoding="utf-8").strip().split("\n")
    lines.append("MDM-X;FICT-SN-PAR-001;NON_GERE;2026-12-01")
    (d / "export_intune.csv").write_text("\n".join(lines) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()