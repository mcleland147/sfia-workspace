# Réserves résiduelles — campagne QA 2026-01-01

1. **Conception fonctionnelle V1** — Révision `drev_1d26f7ba` non intégralement consultable hors Studio ; la matrice `qa/matrice-couverture-v1.json` s’appuie sur les critères C1–C9 matérialisés dans `demo_migration/report.py` et doit être recoupée avec le document normatif lorsque accessible.

2. **Contrôles natifs** — Droits partage/NTFS, verrouillage Windows sur Finance, SMB/AD : qualification **modélisée** uniquement (`C7_droits_modeles`).

3. **Volume et performance** — Jeu de 44 fichiers fictifs ; aucune conclusion sur 555 000 fichiers ou 2 To théoriques (`C9_non_extrapolation_555k`).

4. **Environnement** — Qualification sur hôte **darwin** (Python 3.9) ; pas de laboratoire Windows autorisé.

5. **Synchronisation réparatrice** — Une divergence `missing_on_target` peut être rattrapée par une vague de sync suivante si le fichier source est toujours présent ; seuls les cas **extra** / **mismatch** / conflit d’écriture déclenchent un arrêt bloquant après correction. Arbitrage V1 souhaitable si le retour attendu diffère.

6. **Workspace local** — `workspace-demo/` reste ignoré par Git ; les preuves commitées sont sous `evidence/qa-20260101/` et `qa/evidence/`.