# Note — divergence de restitution `review-handoff-cursor-sdk.md`

**Contrat** : `tctr_991c3feb-1886-41aa-9a90-9b89beece0cd` · **Tentative** : `efx_44061f6c-5a50-46d4-9754-9d4a58ff808b`

## Déclaration du Pilote (non vérifiée par l’exécutant comme observation Studio)

Le Pilote indique que sa vérification Git retrouve le fichier `projects/demo-file-share-migration/review-handoff/review-handoff-cursor-sdk.md` dans le commit publié, alors que Studio signalerait son absence. Cette note ne tranche pas l’origine de l’écart produit Studio / forge.

## Observation vérifiée par l’exécutant

| Élément | Résultat |
|---------|----------|
| Commit de base mandaté `639e10fbe7b924f3b0928a353272b750b231f354` | Entrée Git présente |
| Commande | `git ls-tree -r 639e10fbe7b924f3b0928a353272b750b231f354 -- projects/demo-file-share-migration/review-handoff/review-handoff-cursor-sdk.md` |
| Blob | `9aa953a321e2f0c09f4b033bb346b1263a15d389` |
| Mode | `100644` |
| Provenance | Dépôt local `mcleland147/sfia-workspace`, branche `demo/file-share-migration` |

## Périmètre de cette note

Aucune modification de Studio. Aucun élargissement du code métier au-delà du mandat. La divergence est consignée pour analyse par le Pilote.