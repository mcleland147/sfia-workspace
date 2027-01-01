# Preuves des critères d’acceptation CA-01 à CA-06

Date de référence de démonstration : **2027-01-01**.  
Données de calcul nominal : CSV sous `data/` (sources originales vérifiées).  
Scénarios d’erreur et CA-05 : copies sous `tests/fixtures/` ou répertoires temporaires (jamais les originaux).

Résultats chiffrés nominal (sources originales, exécution observée) :

- Postes inventoriés : 150
- GERE / NON_GERE / ABSENT : 114 / 4 / 32
- Restant à déployer : 36 — Taux : 0,76 (114/150)
- Anomalies : 8 (3 DOUBLON_INTUNE, 2 SERIE_INCONNUE, 1 SERIE_VIDE, 1 SYNC_ANCIENNE, 1 OS_NON_RENSEIGNE)
- Retards : 13

---

## CA-01 — Rapprochement et registre exhaustif

| Élément | Détail |
|---------|--------|
| Scénario | Traitement nominal `data/` + contrôles unitaires |
| Contrôle | 150 lignes registre ; clé `numero_serie` normalisée ; statuts ABSENT/GERE/NON_GERE ; séries Intune inconnues absentes du registre |
| Résultat | 150 postes ; séries `FICT-SN-HORS-*` uniquement en anomalies SERIE_INCONNUE ; `PC-PAR-030` en ABSENT |
| Preuve | `tests/test_reporting_criteria.py::test_ca01_registre_exhaustif_et_statuts` (pytest vert) ; onglet `Registre` du classeur généré |

---

## CA-02 — Indicateurs

| Élément | Détail |
|---------|--------|
| Scénario | Recalcul indépendant via `build_indicateurs` sur agrégats site/vague |
| Contrôle | Somme des statuts = inventorié ; restant = NON_GERE + ABSENT ; taux = GERE/inventorié ; périmètre vide → taux non calculable |
| Résultat | Global et chaque site/vague concordent avec recalcul ; dénominateur nul testé à part |
| Preuve | `test_ca02_indicateurs_independants` ; onglets `Synthese` et `Planning` |

---

## CA-03 — Anomalies et retards

| Élément | Détail |
|---------|--------|
| Scénario | Jeu nominal + cas `PC-LIL-003` (sync ancienne) et `PC-PAR-029` (retard NON_GERE) |
| Contrôle | Catégories définies ; comptages ; retards séparés ; sync > 14 j sans changer le statut GERE |
| Résultat | 8 anomalies typées ; `PC-LIL-003` reste GERE avec SYNC_ANCIENNE ; 13 retards dont Paris/Lyon selon dates cibles |
| Preuve | `test_ca03_anomalies_et_retards` ; onglet `Anomalies` (table anomalies + section retards) |

---

## CA-04 — Classeur et journal

| Élément | Détail |
|---------|--------|
| Scénario | Exécution CLI vers répertoire temporaire |
| Contrôle | 4 onglets nommés ; date de référence ; cohérence volumes journal / calcul |
| Résultat | `Synthese`, `Registre`, `Anomalies`, `Planning` ; B2 = 2027-01-01 ; journal `SUCCÈS` avec inventorié=150 |
| Preuve | `test_ca04_classeur_et_journal` ; fichiers `output/reporting_intune.xlsx` et `output/journal_traitement.txt` |

---

## CA-05 — Recalcul

| Élément | Détail |
|---------|--------|
| Scénario | Copie de `data/` avec une ligne inventaire ajoutée ; même script, deux sorties |
| Contrôle | Indicateurs évoluent ; blobs `git hash-object` des originaux inchangés |
| Résultat | inventorié passe de 150 à 151 sur la copie ; originaux stables |
| Preuve | `test_ca05_recalcul_sur_copie` |

---

## CA-06 — Erreurs d’entrée

| Scénario (fixture) | Message attendu observé | Journal |
|--------------------|-------------------------|---------|
| `missing_file` | Fichier indispensable absent | ERREUR |
| `bad_columns` | Structure incompatible | ERREUR |
| `dup_serial` | Clé dupliquée | ERREUR |
| `empty_serial_inv` | numero_serie vide | ERREUR |
| `planning_ambiguous` | site plusieurs fois | ERREUR |
| `planning_missing` | Planning manquant | ERREUR |
| `invalid_statut` | statut_gestion invalide | ERREUR |
| `contradictory_intune` | observations contradictoires | ERREUR |

Preuve : `test_ca06_erreurs_bloquantes` (8 cas), code retour ≠ 0, `Résultat : ERREUR` sans faux succès.

---

## Limites

- Les jeux `tests/fixtures/` servent uniquement aux scénarios CA-06 et ne constituent pas des données de démonstration.
- Graphique d’avancement : barres par site dans `Synthese` (openpyxl), sans impact sur les indicateurs tabulaires.