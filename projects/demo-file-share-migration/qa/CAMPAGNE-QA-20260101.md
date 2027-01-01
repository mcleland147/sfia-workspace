# Campagne QA — démonstration migration partages (2026-01-01)

- **Contrat** : `tctr_86f6bb5e-6496-48d6-9ec8-28281c0c1764`
- **Tentative** : `efx_f6bf4ea8-d357-4df6-9606-720553c42363`
- **Branche** : `demo/file-share-migration`
- **Commit de référence** : `45bbf120a58bd19d2a29631d499c06ad2314d845`
- **Périmètre** : `projects/demo-file-share-migration/` uniquement

## Environnement d’exécution

| Élément | Valeur observée |
|---------|-----------------|
| Hôte | macOS 27.4 (arm64) |
| Python | 3.9 (CLT) |
| Commande tests | `cd projects/demo-file-share-migration && ./tests/run_tests.sh` |
| Commande démo | `./scripts/run-demo.sh --run-id qualif-qa-20260101` |

## Huit tests initiaux (avant correction)

Commande : `./tests/run_tests.sh` au commit `45bbf120a58bd19d2a29631d499c06ad2314d845`.

Résultat : **8/8 OK** — preuve `qa/evidence/test_run_output_initial_20260101.txt`.

## Suite après corrections

Résultat : **11/11 OK** (8 historiques + 3 non-régression) — preuve `tests/test_run_output.txt` et `qa/evidence/test_run_output.txt`.

## Six points de qualification

| Point | Avant | Après | Preuves |
|-------|-------|-------|---------|
| P1 Fichiers supplémentaires | Détectés mais non bloquants | `ok` faux + arrêt sync | `six-points-qualification-*.json`, `test_integrity_extra_files_fail` |
| P2 Arrêt contrôle bloquant | Démo continuait | `run-demo` code 2 ; sync lève | `corrections.md`, CLI |
| P3 Écritures métier | Conforme | Inchangé | `test_rollback_detects_business_write_before_abort` |
| P4 Dossiers vides | Absents sur cible | Répliqués à la précopie | `test_precopy_preserves_empty_dirs_on_target` |
| P5 Déterminisme | Conforme | Inchangé | `test_generate_deterministic_hashes` |
| P6 Couverture V1 | Proxy C1–C9 + mandat | Matrice complétée | `matrice-couverture-v1.json` |

## Démonstration complète

Run `qualif-qa-20260101` : sortie JSON `ok: true`, rapport `workspace-demo/reports/synthesis_qualif-qa-20260101.md` (local). Extraits commités : `evidence/qa-20260101/`.

## Intégrité data/

Vérification `git hash-object` sur les cinq fichiers — identique au commit de référence : voir `qa/evidence/data-integrity.txt`.

## Livrables publiés

- `qa/` — rapport, matrice, qualifications, corrections, réserves
- `evidence/qa-20260101/` — extraits de preuves
- `demo_migration/` — correctifs
- `tests/` — non-régression
- `review-handoff/review-handoff-cursor-sdk.md` — restitution gouvernée