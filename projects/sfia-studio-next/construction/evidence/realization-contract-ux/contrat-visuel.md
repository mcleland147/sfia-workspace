# Contrat visuel — page 12, cycle 3

Date : 29 novembre 2026. Source Figma `itgvCulInEnFY6DvgIegvP`, page `1209:2`. Lecture seule. Aucune modification Figma.

Verdict préalable : FIGMA CONTRACT READY — READY FOR DELIVERY.

Les 16 frames mesurent 1680 × 970. Les données Horizon sont des illustrations, pas des états persistés.

## Frames principales

| Frame | Nœud | Rôle produit |
|---|---|---|
| 12.01 | 1210:233 | Nora prépare. Conversation à gauche, aucun contrat tant que la préparation n'est pas demandée. |
| 12.02 | 1211:117 | Inspection 50/50. Quatre engagements visibles. Six volets fermés. Instruction repliée. Exécuter seulement si la version courante est applicable. |
| 12.03 | 1211:676 | Sas Oui/Non sur le contrat de fond. L'empreinte et la qualification inspectées restent celles ouvertes. |
| 12.04 | 1211:277 | Liste des interventions, contrats et versions. Compteurs sur les objets réels. |
| 12.05 | 1211:424 | Instruction et autorité du contrat sélectionné. |
| 12.14 | 1250:815 | Instruction intégrale défilante, texte exact, pas de troncature. |
| 12.15 | 1517:1173 | Version historique en lecture seule. Aucun Exécuter. |
| 12.16 | 1517:1255 | Brouillon inspectable. Blocage affiché. Non exécutable. |

## Frames reportées

12.06 à 12.13 couvrent la supervision, la réconciliation et les résultats. Le cycle raccorde les compteurs, l'absence de dossier et la navigation. Il ne reconstruit pas la supervision LIVE ni la qualification D8.

## Captures natives

Empreintes SHA-256 des PNG 1680 × 970, dossier `construction/evidence/realization-contract-ux/figma/`.

- 12.01 `f966cfae7ec7847a964e6a83665cfea538e4ddb93fcdc27358bd921dbb08d64b`
- 12.02 `e83c7e1efcf554380ba51797e3ee3a9fd8eae56dc31d1afc42ec769e757dadae`
- 12.03 `a2d0800ba515a7e2eb3cddaf89f1fae3edab3b2a15f3b1bb58553a13953c3fdb`
- 12.04 `2f10847490ee7df32569c7c5da765140801c44ef1d8b12f5a7ea096233d29c13`
- 12.05 `c19c4a7a8edb92ca9bbc58736a22e79eb83da1e3e37483a83cf1baac94880dc9`
- 12.14 `5d07a63c512901677404c30b228e7d7eec5d4118f390ba6f6778996c1ea9d2b4`
- 12.15 `09a0c6be89380e23c54fe7de11c8f6f59fddea4ec43f1b7ae5767f0d7ec99a2a`
- 12.16 `66f69214be9fb76137bc6058d7682ac0429560f8287c721a4a60b95ed5030e37`

Les frames 12.06 à 12.13 restent dans l'inventaire Figma. Leurs captures de comparaison appartiennent aux lots de supervision et de résultats.

## Actualisation du 30 novembre 2026

Morris a décidé de conserver la composition runtime de Travail. La page 12 contenait une erreur de conception. ChatGPT a corrigé les frames dans Figma. Cursor n'a pas modifié Figma. Cette correction n'est pas une dérogation F2 : F2 reste 0 CSS px, avec un maximum de 2 CSS px sur les rectangles stables contractés.

Les exports PNG du 29 novembre de 12.02, 12.03, 12.15 et 12.16 sont conservés comme trace. Ils ne sont plus la référence de qualification.

Géométrie relue le 30 novembre par le MCP Figma, coordonnées absolues dans la frame 1680×970. Les quatre frames partagent le même stage :

- Conversation : x 284, y 231, largeur 668, hauteur 614.
- Visionneuse : x 974, y 96, largeur 668, hauteur 858.
- Écart horizontal : 22 CSS px.
- Compositeur : x 284, y 869, largeur 668, hauteur 84.

Source de composition : page 5 `700:38`, visionneuse document `701:363`, visionneuse Git `701:406`. Frames corrigées : 12.02 `1211:117`, 12.03 `1211:676`, 12.15 `1517:1173`, 12.16 `1517:1255`.

12.15 masque Exécuter et affiche « Lecture seule ». 12.16 masque Exécuter et affiche « Non exécutable ». Le sas 12.03 est une carte x 595, y 370, largeur 490, hauteur 230, avec Non et Oui.

## Hiérarchie interne — remédiation du 30 novembre 2026

Source relue sur les frames natives, sans modification Figma. Arborescence 12.04 `1544:1148`, repli 12.04b `1544:1231`, consultation 12.05 `1211:424`. Les abscisses ci-dessous sont relatives à l'arbre, pas à la frame entière.

| Niveau | Retrait | Typographie | Sélection |
|---|---|---|---|
| Intervention | titre vers x 64 | 18 px, semibold, interligne 24 | fond `#242c4b` si la sélection est dans la branche, sans barre |
| Contrat | +36 px, titre vers x 100 | 14 px, medium, interligne 20 | aucun fond de sélection |
| Version | +36 px, titre vers x 134 | 13 px, medium, interligne 19 | fond `#242c4b` et barre 3 px `#7477ed` seulement si cette version est l'objet sélectionné |
| Tentative | +36 px, titre vers x 170 | 13 px compact | même traitement, seulement si la tentative est sélectionnée |

Le compteur d'intervention est sur la ligne de métadonnées, en 11 px `#7477ed`. Il ne réserve pas une colonne sur toute la hauteur du titre. Les statuts de contrat, de version et de tentative sont sur la même ligne que leur métadonnée. Les guides sont `#2b3850` : un segment vertical qui s'arrête au dernier enfant, et un trait horizontal de rattachement. Le repli 12.04b ne montre que les interventions. Le contexte de sélection reste visible sans rouvrir la branche.

Une tentative refusée n'utilise pas le vert de la réalisation terminée. Refus `#f0a8a8`, attente `#d7c07a`, réalisation engagée `#9eb6e8`, terminée `#6cdbba`, état à confirmer `#e0a36c`. Terminée ne signifie pas conforme.

Le panneau 12.05 est composé de l'identification, du titre, du statut, puis des cartes Mandat et portée, Contrôles préalables et Tentatives. Les contrôles sont des lignes distinctes. La transmission intégrale vers Cursor est déclarée non établie. Les six volets de la visionneuse partagée portent les intitulés de la frame : Mission et résultats ; Périmètre et effets ; Exécuteur, capacités et autorité ; Limites, arrêt et réversibilité ; Vérifications, preuves et sources ; Identité, version et intégrité.

L'en-tête d'inspection est « ESPACE PROJET / CONTRAT D'EXÉCUTION », titre « Contrat d'exécution ». Le retour aux interventions rétablit l'en-tête Exécution. Les largeurs contractées restent liste 553, détail 787, mandat 596, consultation 744, écart 18. La hauteur reste adaptative.

## Délimitation — finition du 30 novembre 2026

Morris demande que les deux panneaux d'Exécution restent délimités comme Travail. La référence mesurée à 1680×970 est le bas du compositeur et du stage Travail, à y 954, soit 16 CSS px sous le viewport de 970. Ce n'est pas une hauteur fixe de 688 px.

Le stage d'Exécution ne défile pas. Le conteneur de la surface et le partage prennent l'espace restant après l'en-tête. Les deux panneaux partagent la même limite basse. Le contenu plus long défile dans le panneau, ou dans la visionneuse lorsqu'elle occupe le panneau de droite. L'ouverture de l'instruction ne déplace pas l'en-tête.

La lecture intégrale porte l'en-tête « ESPACE PROJET / INSTRUCTION INTÉGRALE », titre « Instruction intégrale du contrat », sous-titre « Lecture de l'instruction exacte avant autorisation. » « Retour au contrat » referme cette lecture et rétablit « Contrat d'exécution » sur la même version.

L'instruction mise en forme, dans sa portée propre, est à 16 px pour le titre principal, 14 px pour une section de second niveau, 13 px pour le corps, et 12 px pour le texte canonique monospace. Le moteur Markdown partagé n'est pas modifié. Les cartes de mandat sont séparées de 20 px, avec un padding interne de 22 px.
