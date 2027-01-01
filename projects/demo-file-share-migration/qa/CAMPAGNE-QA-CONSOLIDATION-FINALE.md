# Campagne QA — consolidation finale (2027-01-01)

- **Contrat** : `tctr_991c3feb-1886-41aa-9a90-9b89beece0cd`
- **Tentative** : `efx_44061f6c-5a50-46d4-9754-9d4a58ff808b`
- **Branche** : `demo/file-share-migration`
- **Commit de départ mandaté** : `639e10fbe7b924f3b0928a353272b750b231f354`
- **Périmètre** : `projects/demo-file-share-migration/` uniquement

Le cycle **Validation qualité reste ouvert** ; aucune validation définitive ni clôture n’est prononcée par l’exécutant.

## Accès Conception fonctionnelle V1

Révision normative `doc_36bda1ae` / `drev_1d26f7ba` : **non accessible intégralement** dans le workspace (serveur MCP Studio non disponible ; aucun export intégral du document D4 dans le dépôt). Les travaux dépendants d’un oracle V1 exhaustif sont suspendus pour ce qui concerne la matrice « une ligne par critère V1 » au sens strict du document normatif. La matrice publiée reste une couverture **opérationnelle documentée** (C1–C9, points mandat, critères bac à sable) avec réserves explicites.

## État de départ

| Contrôle | Résultat |
|----------|----------|
| Branche | `demo/file-share-migration` |
| HEAD au lancement campagne | `639e10fbe7b924f3b0928a353272b750b231f354` |
| Workspace isolé | `workspace-demo/` réinitialisé avant démo (`rm -rf`) |
| Preuve | `qa/evidence/etat_depart_consolidation_20260101.txt` |

## Intégrité des cinq référentiels `data/`

Empreintes inchangées avant/après campagne (identiques au blob Git du commit de départ).

- Preuve départ : `qa/evidence/etat_depart_consolidation_20260101.txt`
- Preuve post : `qa/evidence/data-integrity-post-consolidation_20260101.txt`
- Référence antérieure : `qa/evidence/data-integrity.txt`

## Onze tests existants (rejoués depuis état propre)

**Commande** : `./scripts/run-qa-consolidation.sh` (étape tests) ou `./tests/run_tests.sh`

**Résultat** : **11/11 OK** — `qa/evidence/test_run_consolidation_20260101.txt`

### Résultats contradictoires antérieurs

| Trace | Observation |
|-------|-------------|
| `qa/evidence/test_run_output_initial_20260101.txt` | **8/8 OK** au commit `45bbf120` (huit tests d’origine, avant les trois non-régression). |
| `tests/test_run_output_final_20260101.txt` | **11 exécutés, 1 ERROR** : `test_rollback_detects_business_write_before_abort` — `FileNotFoundError` sur `gestion-interventions.demo.json` car `init_app_config` n’était pas encore invoqué dans ce test lors d’un passage intermédiaire de la campagne précédente. |
| `qa/evidence/test_run_consolidation_20260101.txt` | **11/11 OK** au commit `639e10f` : le test appelle désormais `init_app_config` avant `rollback_after_business_writes` (aligné sur `test_rollback_scenarios`). |

**Cause** : corrélée à une évolution intermédiaire du fichier de tests pendant la campagne QA du 2026-01-01, pas à un changement des référentiels `data/`. Aucune autre contradiction reproductible n’a été observée sur cette consolidation.

## Retour arrière post-bascule (matrice étendue)

Preuve isolée (workspace temporaire, hors pollution de la démo) : `evidence/qa-consolidation-20260101/rollback_matrix_qualif-consol-20260101.json`

| Phase | Attendu V1 / démo | Résultat |
|-------|-------------------|----------|
| Avant écriture métier sur cible | Restauration UNC simulée | `ok: true` |
| Après **création** fichier métier simulé | Arrêt, refus retour auto, préservation | `stopped`, `automatic_rollback: refuse`, fichier préservé |
| Après **modification** du même fichier | Même politique, pas d’écrasement | `stopped`, contenu modifié conservé |

Les précopies/sync précèdent la bascule ; les écritures métier testées sont explicitement hors migration.

## Déterminisme temporel (DOCX / XLSX / ZIP)

Preuve : `evidence/qa-consolidation-20260101/temporal_determinism_qualif-consol-20260101.json`

- Deux générations dans des workspaces propres, **3 s** d’écart.
- **Empreintes inventaire complètes** : **inégales** entre passages (conteneurs OOXML/ZIP).
- **Comparaison binaire** des fichiers `.docx`, `.xlsx`, `.zip` : **inégale**.
- **Comparaison sémantique** (`word/document.xml`, `xl/workbook.xml`, `inner_demo.txt`) : **égale** sur tous les membres comparés.
- **Statut** : `partiel` — pas de correction code (exigence binaire stricte non confirmée sans V1 intégrale).

Le test unitaire `test_generate_deterministic_hashes` reste valide pour deux générations rapprochées sur le même hôte (fenêtre où les métadonnées ZIP peuvent coïncider).

## Corrections sur cette consolidation

**Aucune correction d’implémentation** : aucun défaut nouveau confirmé contre l’oracle V1 intégral ; le point ZIP temporel est documenté comme réserve technique, non tranché.

## Démonstration complète finale

- **Run** : `qualif-consol-20260101`
- **Commande** : `./scripts/run-qa-consolidation.sh`
- **Sortie CLI** : `{"ok": true, "run_id": "qualif-consol-20260101", ...}`
- **Extraits commités** : `evidence/qa-consolidation-20260101/` (synthesis, proofs rollback natifs de la démo, preuves campagne)

## Commande reproductible

```bash
cd projects/demo-file-share-migration
./scripts/run-qa-consolidation.sh
```

Variables : `RUN_ID` (défaut `qualif-consol-20260101`).

## Livrables projet

| Chemin | Rôle |
|--------|------|
| `qa/CAMPAGNE-QA-CONSOLIDATION-FINALE.md` | Ce bilan |
| `qa/matrice-couverture-v1.json` | Couverture opérationnelle (réserve V1) |
| `qa/reserves-residuelles.md` | Réserves à jour |
| `qa/note-divergence-restitution-review-handoff.md` | Divergence Studio/Git |
| `qa/run_consolidation_proofs.py` | Preuves retour arrière / déterminisme |
| `scripts/run-qa-consolidation.sh` | Enchaînement campagne |
| `evidence/qa-consolidation-20260101/` | Artefacts identifiables |
| `review-handoff/review-handoff-cursor-sdk.md` | Review Handoff (mis à jour) |