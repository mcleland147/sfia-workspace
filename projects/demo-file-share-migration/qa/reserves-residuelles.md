# Réserves résiduelles — consolidation finale (2027-01-01)

1. **Conception fonctionnelle V1** — Révision `drev_1d26f7ba` non intégralement consultable hors Studio ; la matrice `qa/matrice-couverture-v1.json` n’est **pas** exhaustive au sens du document normatif (`exhaustive_v1_matrix: false`).

2. **Déterminisme binaire temporel** — Les fichiers DOCX, XLSX et ZIP générés via `zipfile` diffèrent en empreinte binaire entre générations espacées (métadonnées d’horodatage ZIP) alors que la charge utile sémantique reste identique (`evidence/qa-consolidation-20260101/temporal_determinism_qualif-consol-20260101.json`). Pas de correction sans oracle V1 sur l’exigence binaire stricte.

3. **ACL / AD / SMB** — Qualification modélisée ; aucun laboratoire Windows supplémentaire.

4. **Verrouillage Finance** — Simulé par métadonnée `.lock-demo-meta` ; verrouillage Windows natif non exécuté.

5. **Volume théorique** — 555 000 fichiers / débit 2 To : non mesurés ; jeu de 44 fichiers uniquement.

6. **Workspace local** — `workspace-demo/` ignoré par Git ; extraits sous `evidence/qa-consolidation-20260101/` et `qa/evidence/`.

7. **Cycle QA** — Ouvert jusqu’à réception et analyse du présent bilan par le Pilote ; aucune validation définitive par l’exécuteant.