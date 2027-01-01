# Review Handoff — démonstration migration partages (scénario 03)

**Contrat** : `tctr_ebd569fa-fa3d-4c78-b127-5ddfbb376da3` · **Tentative** : `efx_6f6847c2-9a8f-48f6-8def-cd0d91d6a4e7`  
**Branche** : `demo/file-share-migration` · **Exécuteur** : CURSOR_SDK_LOCAL (darwin, Python 3.9)

## Synthèse pour relecture

Livraison complète sous `projects/demo-file-share-migration/` : package Python `demo_migration`, configuration d’exemple, scripts, tests unitaires (8 cas), documentation, preuves extraites d’une exécution locale (`qualif-local-20260101`). Les cinq fichiers `data/` n’ont pas été modifiés (blobs vérifiés en précontrôle).

### Critères — vue rapide

| Zone | Statut |
|------|--------|
| 44 fichiers fictifs déterministes | Exécuté / observé |
| Précontrôle UNC + confinement | Exécuté |
| Précopie + sync par vagues | Exécuté sur copie isolée |
| Droits SMB/NTFS | Modélisé (matrice CSV) |
| Bascule / JSON applicatif | Simulé localement |
| Retour arrière avant écriture métier | Exécuté |
| Retour arrière après écriture métier | Arrêt sûr, préservation |
| Volume 555k / To | Non vérifié (hors périmètre) |

### Limites environnement

- macOS : pas de laboratoire Windows/AD/SMB.  
- Verrouillage Finance : métadonnée `.lock-demo-meta` uniquement.  
- Aucune PR, aucun merge, aucune touche à `main` ou à d’autres branches.

### Tests

`./tests/run_tests.sh` — 8 tests, statut **OK** (voir `tests/test_run_output.txt`).

### Fichiers clés à relire

- `README.md` — exploitation et limites  
- `demo_migration/cli.py` — orchestration `run-demo`  
- `demo_migration/rollback.py` — deux scénarios de retour arrière  
- `evidence/qualif-local-20260101/` — extraits de preuves commitées  
- `tests/test_demo_migration.py` — cas positifs et négatifs  

### Points d’attention relecture

1. Le catalogue `fixtures.py` est la source de vérité des 44 chemins (aligné manifeste).  
2. La précopie refuse tout écrasement silencieux (test `test_sync_conflict_stops`).  
3. Les écritures de migration ne déclenchent pas le scénario « après écriture métier » ; seul `simulate_post_bascule_business_write` le fait.

## Suite possible (hors mandat)

- Qualification sur hôte Windows si laboratoire autorisé.  
- PR vers `main` uniquement sur décision Pilote distincte.