# Démonstration locale — migration des partages (scénario 03)

Projet de **démonstration fictive** : serveurs, UNC, comptes et ACL sont simulés. Les cinq fichiers sous `data/` sont des **référentiels originaux en lecture seule** ; le jeu de **44 fichiers** est **généré localement** à l’exécution (contenu déterministe, non fourni comme données sources).

## Prérequis constatés (environnement d’exécution)

| Outil | Usage |
|--------|--------|
| Python 3.9+ | Moteur de la démo et tests |
| `git` | Vérification des blobs des référentiels `data/` |
| `shasum` / SHA-256 | Empreintes inventaire |
| `rsync` | Présence signalée au précontrôle (copie implémentée en Python) |

PowerShell / Windows : **non requis** sur l’hôte de qualification (darwin). Verrouillage Windows, ACL SMB/NTFS natives : **modélisés ou non exécutés**.

## Structure du projet

| Chemin | Rôle |
|--------|------|
| `data/` | Référentiels immuables (inventaire, manifeste, matrice, bac à sable, dépendance) |
| `demo_migration/` | Modules : précontrôle, génération, inventaire, copie/sync, droits, app simulée, retour arrière, rapport |
| `config/demo.local.example.json` | Exemple de configuration (sans secret) |
| `scripts/run-demo.sh` | Enchaînement de la démonstration complète |
| `tests/` | Tests unitaires positifs et négatifs |
| `evidence/` | Extraits de preuves issus d’une exécution de qualification |
| `review-handoff/` | Review Handoff (restitution gouvernée, hors livrable métier seul) |

## Workspace isolé

La configuration pointe vers un répertoire local (par défaut `./workspace-demo/`, ignoré par Git) avec :

- `source/` — partages fictifs source (Commun, Finance, RH, Technique)
- `target/` — copie cible
- `config_sim/` — JSON de l’application « Gestion des interventions »
- `logs/`, `inventories/`, `proofs/`, `reports/`

Les chemins UNC (`\\FS-*-DEMO\...`) ne sont **jamais** utilisés comme destinations d’écriture.

## Commandes

```bash
cd projects/demo-file-share-migration

# Valider la configuration
python3 -m demo_migration validate-config --config config/demo.local.example.json

# Précontrôle
python3 -m demo_migration precheck --config config/demo.local.example.json

# Démonstration complète
./scripts/run-demo.sh

# Tests
./tests/run_tests.sh
```

## Phases de la démonstration

1. **Précontrôle** — outils, blobs `data/`, rejet UNC/réseau  
2. **Génération** — 44 fichiers fictifs + dossiers vides (hors décompte)  
3. **Inventaire source** — tailles et SHA-256  
4. **Précopie** — copie vers `target/` sans écrasement silencieux  
5. **Synchronisation par vagues** — Commun ; Finance+RH ; Technique (dépendance applicative)  
6. **Droits** — comparaison **modélisée** à la matrice CSV  
7. **Bascule** — UNC cible dans le JSON simulé ; lecture locale du `referentiel.json`  
8. **Retour arrière (1)** — avant écriture métier post-bascule : restauration UNC simulée  
9. **Retour arrière (2)** — après écriture métier simulée : **arrêt**, préservation, pas de réconciliation  

## Vagues

| Vague | Partages |
|-------|-----------|
| 0 | Commun |
| 1 | Finance, RH |
| 2 | Technique |

## États d’arrêt

- Destination UNC ou hors racines autorisées → refus avant écriture  
- Fichier cible existant avec contenu différent → exception (conflit)  
- Retour arrière après écriture métier → arrêt documenté, données préservées  

## Limites explicites

- Pas d’extrapolation au volume théorique (555 000 fichiers / To).  
- Droits : qualification **modèle matrice**, pas de preuve AD/SMB native.  
- Fichier verrouillé Finance : marqueur `.lock-demo-meta` ; verrou OS non reproduit sur macOS.  

## Références de base Git

Commit de départ mission : `51a1bbe0506da4d56f4b1d03e1bbfa5e321ce50a` (branche `demo/file-share-migration`).