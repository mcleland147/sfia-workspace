# Comparaison runtime — finalisation UX

Build servi : `0PA57cbSYK-39OIEIJBMm`.
Viewport CSS mesuré dans la page : 1680 × 970, `devicePixelRatio` 1.
PNG produits par l'outil de capture : 2918 × 1642. Ces dimensions ne sont pas celles des frames Figma 1680 × 970. Aucune conformité F2 n'est déduite de ce rapport d'échelle.

Projet historique relu, non modifié : `proj_94c48d63-7490-43a1-aa5d-0b516820eda5`.

## Captures de ce build

| État | Frame | Fichier | SHA-256 |
|---|---|---|---|
| Conversation Nora | 12.01 `1210:233` | `runtime/12.01-nora.png` | `08b0210a2090f3db52f58e47a5f3b0262737b6b10492d188157bcc5049e37dda` |
| Arborescence | 12.04 `1211:277` | `runtime/12.04-tree.png` | `22e735db453db50b964501e1375f49f84397c0504980368e4eb6cf8064c0aa18` |
| Inspection version actuelle | 12.05 `1211:424` | `runtime/12.05-inspection.png` | `a3cfb36f0e616743dd35fdd8eaa43b3bf0122f7bb3ac65d3b3d0239f299dae25` |
| Version historique | 12.15 `1517:1173` | `runtime/12.15-historical.png` | `a25e471d2e8923e9bb87170b850ad298cec653f8ec02ee5c72dfda77887a304e` |

Rectangle des quatre engagements, version actuelle, CSS px : x 781, y 324, largeur 818, hauteur 205. Cette mesure n'a pas été rapprochée d'un rectangle natif Figma à 2 CSS px.

## Ce qui est visible

L'arborescence affiche 2 interventions, 3 contrats et 4 versions. Chaque contrat logique regroupe ses versions. La version 2 est « actuelle · Prêt à réaliser ». La version 1 du même contrat est « historique · En préparation » et n'a pas d'action Exécuter. Les quatre engagements et les six volets sont présents. L'empreinte reste dans les détails de traçabilité.

## Delta éditorial

Les libellés Figma techniques (READY, D6, SDK, empreinte en lecture principale) sont remplacés par le langage métier demandé. Cette différence de texte est voulue. Elle n'est pas comptée comme un défaut de fidélité. Elle peut déplacer les rectangles.

## États non établis par une capture distincte

Le sas d'autorisation, l'inspection 50/50 depuis Travail, le contrat bloqué seul et l'instruction développée n'ont pas de PNG distinct sur ce build. L'ouverture de l'instruction n'a pas changé l'image visible. Le sas n'a pas été rouvert sur le contrat déjà réalisé, pour ne pas créer une seconde réalisation.

La borne F2 de 2 CSS px sur les rectangles stables de la frame entière n'est pas établie par les captures de ce premier rapport. Le rapport du 30 novembre 2026, ci-dessous, remplace la référence de qualification des frames de Travail.

## 30 novembre 2026 — composition conservée

Build `72x9rFGh6SMRrkFn3-TjY`. Playwright 1680×970, DPR 1, polices chargées. La géométrie native est celle relue dans Figma après la correction de ChatGPT.

| Rectangle | Natif | Runtime | Écart |
|---|---|---|---|
| Conversation | 284,231,668×614 | 284,231,668×614 | 0 |
| Visionneuse | 974,96,668×858 | 974,96,668×858 | 0 |
| Écart horizontal | 22 | 22 | 0 |
| Compositeur | 284,869,668×84 | 284,870,668×84 | 1 CSS px en y |

Le compositeur est dans la borne maximale de 2 CSS px. Il n'est pas à l'objectif 0.

La carte du sas, après la simplification demandée par Morris, mesure 595,370,490×230. La frame 12.03 porte la même carte. Écart 0 CSS px. Elle contient seulement « Lancer cette réalisation ? », Non et Oui. Échap ferme la consultation sans décision humaine. La mention de simulation reste dans le message qui suit une décision, hors de la pop-up.

## Complément du 30 novembre — arborescence

Morris a validé les frames 12.04 `1211:277` / arborescence `1544:1148` et 12.04b `1542:1007` / arborescence `1544:1231`. Les anciennes captures de 12.04 ne sont plus l'oracle de l'arbre.

Les largeurs restent contractées : liste 553, détail 787, écart 18 ; en consultation, mandat 596 et détail 744. À 1680×970, origine x 284 et y 236. La hauteur n'est plus fixée à 688. Elle suit le contenu, avec un plancher qui occupe l'espace restant. À 1680×1200, le partage mesure 1358×938. Ce n'est pas une dérogation générale de F2 : les rectangles horizontaux stables restent à l'objectif 0. La hauteur est une zone adaptative.

Le titre d'intervention est en 18 px. Le compteur est distinct. La branche qui contient la sélection et l'objet sélectionné ne portent pas le même trait : le second a la barre violette. Les guides sont les filets du groupe. Les identifiants INT-01 et EX-008 de la maquette ne sont pas persistés.

Une référence documentaire valide du fil, « Besoin du prototype local », ouvre la visionneuse D4 existante à 974,96,668×858. Aucun partage documentaire nouveau n'a été ajouté.

12.04, 12.05 et 12.14 conservent les rectangles d'Exécution déjà tenus à 0 CSS px sur le même build. Le stage documentaire, après un clic sur une référence de document qui n'a pas ouvert la visionneuse, reste la composition normale : conversation 284,231,965×614 et colonne 1274,96,368×858. Le partage 50/50 du contrat n'a pas été appliqué à cette surface.
