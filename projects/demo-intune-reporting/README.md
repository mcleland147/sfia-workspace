# Reporting déploiement Intune (démo locale)

Automatisation locale conforme à la conception fonctionnelle V1 : lecture des CSV d’entrée, rapprochement inventaire / Intune / planning, génération du classeur Excel et du journal de traitement.

## Prérequis

- Python 3.9+
- Environnement virtuel et dépendances :

```bash
cd projects/demo-intune-reporting
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
```

## Arborescence

| Chemin | Rôle |
|--------|------|
| `data/inventaire.csv` | Référentiel postes (source originale, lecture seule) |
| `data/export_intune.csv` | Export Intune |
| `data/planning_deploiement.csv` | Planning par site |
| `output/reporting_intune.xlsx` | Classeur généré (4 onglets) |
| `output/journal_traitement.txt` | Journal d’exécution |
| `generate_reporting_intune.py` | Point d’entrée CLI |
| `intune_reporting/` | Logique métier et exports |
| `tests/` | Tests automatisés et jeux CA-06 (copies synthétiques) |
| `preuves/` | Compte rendu des critères CA-01 à CA-06 |

## Lancement (données de démo, date 2027-01-01)

```bash
cd projects/demo-intune-reporting
.venv/bin/python generate_reporting_intune.py \
  --input-dir data \
  --output-dir output
```

Date de référence personnalisée :

```bash
.venv/bin/python generate_reporting_intune.py \
  --input-dir data \
  --output-dir output \
  --date-reference 2027-01-01
```

Code de sortie : `0` succès, `1` erreur métier ou technique (le journal indique `Résultat : ERREUR`).

## Réexécution et tests

Régénérer les livrables après modification **d’une copie** des CSV (ne pas modifier `data/` original) :

```bash
.venv/bin/python generate_reporting_intune.py --input-dir /chemin/copie --output-dir output
```

Exécuter les preuves automatisées :

```bash
.venv/bin/python tests/build_fixtures.py
.venv/bin/python -m pytest tests/test_reporting_criteria.py -v
```

## Vérification d’intégrité des sources

```bash
git hash-object data/inventaire.csv          # b0ae3fa89e252da8f65553b9f5df23103b4ff98c
git hash-object data/export_intune.csv       # 70d105dbd5c4b4c0c50467d10623e3fe5b57d350
git hash-object data/planning_deploiement.csv # d76d459009067efefe2c9fadada71e7438facfa1
```