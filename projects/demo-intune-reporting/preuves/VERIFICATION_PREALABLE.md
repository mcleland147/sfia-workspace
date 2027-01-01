# Vérification préalable Git et intégrité des sources

Exécutée avant tout développement (contrat V2).

| Contrôle | Résultat observé |
|----------|------------------|
| Dépôt | `mcleland147/sfia-workspace` |
| Branche | `demo/intune-reporting` |
| `git rev-parse HEAD` | `72428b165c904ad79b92c4ea11633a4c32b46352` |
| `inventaire.csv` blob | `b0ae3fa89e252da8f65553b9f5df23103b4ff98c` |
| `export_intune.csv` blob | `70d105dbd5c4b4c0c50467d10623e3fe5b57d350` |
| `planning_deploiement.csv` blob | `d76d459009067efefe2c9fadada71e7438facfa1` |

Après traitement et tests, les trois blobs sources ont été recontrôlés inchangés (`git hash-object` sur `data/*.csv`).