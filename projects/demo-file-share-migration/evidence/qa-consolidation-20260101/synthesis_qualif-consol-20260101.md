# Rapport de synthèse — démonstration migration partages (scénario 03)

- **Run** : `qualif-consol-20260101`
- **Workspace** : `/Users/morris/.config/sfia-studio-next/recette/workspaces/cursor/b20e361bd6cb9ca6/2ec3e7025985c5fb/default/projects/demo-file-share-migration/workspace-demo`
- **Généré** : 2027-01-01T21:34:41.079452+00:00

## Critères

- **C1_livrables_sous_projet** : satisfait — Arborescence sous projects/demo-file-share-migration/
- **C2_data_immutable** : satisfait — Blobs Git des cinq référentiels vérifiés en précontrôle.
- **C3_generation_44_deterministe** : satisfait
- **C4_confinement_chemins** : satisfait
- **C5_sync_isolee** : satisfait
- **C6_tests_pos_neg** : voir tests/run_tests.sh
- **C7_droits_modeles** : satisfait_modele — ACL natives non vérifiées — qualification modélisée explicitée.
- **C8_rollback_deux_scenarios** : satisfait
- **C9_non_extrapolation_555k** : satisfait — Résultats limités au jeu de 44 fichiers fictifs.

## Limites

- Hôte darwin — verrouillage Windows et ACL SMB/NTFS non exécutés nativement.
- PowerShell non requis ; implémentation Python 3.9.
- Aucune connexion aux UNC fictifs.
- Débit/volume théorique (555 000 fichiers, To) : non mesuré.

## Qualification des preuves

- **execute_observed** : Génération, inventaires, copie/sync locale, tests unitaires, JSON applicatif.
- **modeled** : Droits partage/NTFS, verrouillage Finance simulé.
- **not_verified** : AD, SMB réel, application métier, volumes théoriques.
