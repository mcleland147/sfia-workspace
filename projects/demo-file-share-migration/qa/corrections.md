# Corrections — campagne QA 2026-01-01

Référence de départ : commit `45bbf120a58bd19d2a29631d499c06ad2314d845`.

## Accès Conception fonctionnelle V1

La révision `drev_1d26f7ba` du document `doc_36bda1ae` n’a pas été intégralement lisible dans le workspace (lecture partielle seulement). Les corrections ci-dessous sont limitées aux écarts **confirmés** par rapprochement avec les six points de qualification du mandat et le comportement déjà documenté dans `README.md` / `demo_migration/report.py` (critères C1–C9 issus de la livraison précédente). Aucune ambiguïté de conception n’a été tranchée unilatéralement.

## Défauts confirmés et correctifs

| ID | Défaut observé (avant) | Correction | Fichiers | Non-régression |
|----|------------------------|------------|----------|----------------|
| CORR-1 | `compare_inventories` ignorait `extra_on_target` pour `ok` | `ok` faux si fichiers supplémentaires sur la cible | `demo_migration/inventory.py` | `test_integrity_extra_files_fail` |
| CORR-2 | Sync ne bloquait pas sur intégrité KO (sans conflit fichier) | `RuntimeError` si comparaison KO après vague | `demo_migration/copy_sync.py` | `test_integrity_extra_files_fail` |
| CORR-3 | `run-demo` poursuivait après précopie/vague KO | `return 2` + détail sur stderr | `demo_migration/cli.py` | Démonstration `qualif-qa-20260101` + revue manuelle |
| CORR-4 | Dossiers vides non présents sur la cible après précopie | Réplication des répertoires vides + marqueur `.demo_empty_dir` | `demo_migration/copy_sync.py` | `test_precopy_preserves_empty_dirs_on_target` |

## Non corrigé (réserve ou conforme)

- Détection écritures métier avant retour arrière : **déjà conforme** — preuve `test_rollback_detects_business_write_before_abort` et scénario démo.
- ACL SMB/NTFS, AD, SMB réel, verrou OS Windows : **modélisé / non vérifié** (inchangé).
- Volume 555 000 fichiers : **hors périmètre** (inchangé).