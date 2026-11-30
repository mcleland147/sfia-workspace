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

## 30 novembre 2026 — remédiation de la hiérarchie

Build servi `gKVLspt-u15WzQipMJ_03`, 127.0.0.1:3100, Playwright 1680×970, DPR 1, polices chargées. Le build précédent `PTZG014MB6NHFen9nYJGL` a servi de mesure avant correction.

Avant correction, les titres d'intervention, de contrat et de version étaient à x 343, 344 et 345. La branche calculée avait marge 0, padding 0 et `display: flex`. Les règles génériques `.fig-cursor-realization ul` et `li` annulaient le retrait.

Après correction, la même branche calcule `display: block`, marge gauche 18 px et padding gauche 18 px. Les titres sont à x 343, 379, 415 et 451. Les écarts sont 36, 36 et 36 CSS px, soit le retrait contracté de la frame. La version sélectionnée a le fond `rgb(36, 44, 75)` et la barre interne `rgb(116, 119, 237)`. La ligne de contrat mesurée n'a pas ce fond. La puce d'une tentative refusée est `rgb(240, 168, 168)`. La puce d'une réalisation terminée reste `rgb(108, 219, 186)`.

Le repli d'une version masque ses tentatives et conserve la version historique voisine. Le filtre « En préparation » sur le contrat `rctr_cgw_ed1bea13` laisse le parent au statut « Prêt à réaliser », avec le texte « 1 affichée · 2 · version courante masquée ». La seule version visible est « Version 1 · historique ». Aucun Exécuter n'apparaît.

Les largeurs à 1680×970 restent liste 553, détail 787, écart 18, mandat 596. À 1680×1200 le partage mesure 1358×938. À 1280×900 il mesure 958×770. La hauteur 688 n'est pas revenue.

| Région | Figma | Runtime | Delta | Verdict |
|---|---|---|---|---|
| Largeurs 12.04 | 553 / 787 / écart 18 | 553 / 787 / écart 18 | 0 | tenu |
| Retraits de titres | +36 px par niveau | 343, 379, 415, 451 | 36 px par niveau | tenu |
| Sélection | contexte sur l'intervention, barre sur l'objet | fond seulement sur l'intervention ouverte qui contient la sélection ; barre sur la version | 0 de rôle | tenu |
| Repli 12.04b | interventions fermées | deux interventions fermées, contexte conservé | 0 | tenu |
| Chevron de version | replie les tentatives | tentatives absentes après repli | 0 | tenu |
| Tentative refusée | pas le signal de succès | `#f0a8a8`, distinct du vert | 0 | tenu |
| Mandat 12.05 | cartes et lignes de contrôle | trois cartes, quatre lignes, transmission non établie | composition tenue | tenu |
| En-tête d'inspection | Contrat d'exécution | kicker et titre lus sur la capture | 0 | tenu |
| Sas 12.03 | 595,370,490×230 | 595,370,490×230 | 0 | tenu |
| Travail 12.02 | conversation 284,231,668×614 ; visionneuse 974,96,668×858 ; compositeur 284,869 | 284,231,668×614 ; 974,96,668×858 ; 284,870 | 1 CSS px en y, déjà connu | tenu |

Les titres métier longs occupent plusieurs lignes. Ils ne sont pas comparés à la largeur d'un titre court de maquette. Le titre canonique reste dans l'attribut `title` et dans le texte affiché. Aucun titre court n'a été persisté.

La version READY `tctr_172e5fec` a déjà une tentative terminée. Exécuter n'est donc pas proposé. Ce n'est pas un oubli de bouton : la condition d'éligibilité existante est conservée. Le brouillon `tctr_16b0007e` est un autre état, « Non exécutable », sans Exécuter. L'historique `tctr_8d9ab023` reste « Lecture seule ».

## 30 novembre 2026 — délimitation et instruction

Build servi `MHsAhKIEKi6qKeVIKB1ap`. Avant correction, l'inspection de `tctr_172e5fec` poussait le partage à une hauteur de 978 px et un bas à 1214. Le stage défilait. L'ouverture de l'instruction amenait le titre à y -28. Le corps Markdown mesurait 14 px et son titre 20 px.

Après correction, à 1680×970, les deux panneaux s'arrêtent à y 954, comme le bas de Travail. Le titre reste à y 121, y compris pendant l'instruction. Le mandat défile en interne : client 716, contenu 890. La visionneuse défile seule : client 674, contenu 1008. Faire défiler la visionneuse laisse le mandat à scroll 0.

À 1680×1200 le partage mesure 1358×948. À 1280×900 il mesure 958×648. Dans les deux cas, la marge basse reste 16 CSS px.

L'instruction mise en forme mesure 16 px pour le premier titre, 13 px pour le paragraphe, 12 px pour le texte canonique. Le filtre ciblé sur `rctr_cgw_ed1bea13` donne le parent « Prêt à réaliser » et « version courante masquée », la ligne « Version 1 · historique », et aucun Exécuter. La version courante `tctr_172e5fec` est masquée. Le parcours éligible distinct est `tctr_19033e86` sur `proj_62e2e92c` : un bouton Exécuter dans le mandat, sans déclenchement. Le sas de ce même contrat reste 595,370,490×230 et se ferme par Échap.
