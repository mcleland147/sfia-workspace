# Review Pack — Cycle 3, remédiation UX Exécution

Date : 2026-11-30 06:26 CET.
Mandat : SFIA STUDIO NEXT — R5 / ML5 / LIVRAISON 2 / LOT 1. Cycle 3, correctif de conformité UX. Type 8, profil Standard, typologie RUN.
Candidat produit : `891e7a5a47814e1bb6668b3f41202c36405d65c1`.
Parent : `36f0ec15a53d1267d294ea384e60b181b10c7a14`.
Tree : `02ec87a9e984dcf58d0b7029fde252ed1e346519`.
Branche : `sfia/next-ml5-integrated-delivery-20261123`.
Build DEV servi : `gKVLspt-u15WzQipMJ_03` sur 127.0.0.1:3100. Mode Cursor SCRIPTED. Workspace `/tmp/sfia-next-contract-qualification-ws`.

## Mandat

Morris a révisé le verdict UX du candidat `36f0ec15` : DEV UX — NOT ACCEPTED. La construction fonctionnelle reste acquise. Ce cycle corrige la transposition visuelle, sans nouvelle conception, sans modification Figma, sans reconstruction des capacités, sans lot 2.

Écarts traités : arborescence aplatie, retraits absents, ramifications absentes, fonds violets empilés, titres longs, compteurs et statuts, chevron de version sans repli, mandat non conforme, typographie, en-tête de consultation, panneau de situation, signal vert sur une tentative refusée.

## Git truth

Début : HEAD local et `origin` à `36f0ec15a53d1267d294ea384e60b181b10c7a14`, tree `522a0d9b9e71b439df01f1f32cb9aa0c88a4d567`. `origin/main` `997897fd7cf914771e7d08e8030dc7123fab7d25`. Branche documentaire non modifiée, `7e59f3271b40cc17f84d455d4ff49849f11d6773`. Handoff d'entrée `21293c8f3002d4c6f8032261aa8b5e5d5e416429`, blob `a919a05b62f5ff253b91e8c77a240b1c7def758f`.

Worktree propre hors fichiers temporaires préexistants, exclus du commit : `.tmp-sfia-review/`, `projects/construction/`, `projects/sfia-studio-next/web/.tmp-sfia-review/`. Aucun staged étranger. Aucun reset, stash ou rebase.

Fin : push fast-forward `36f0ec15..891e7a5a`. `git ls-remote` confirme `891e7a5a47814e1bb6668b3f41202c36405d65c1`. Aucune PR sur cette branche. Aucun run CI sur cette branche. CI NOT RUN — BY MANDATE. Les workflows ne partent que sur `pull_request` ou `push` vers `main`.

## Sources

Routing `3315bbae4757ad42255d16cba47d9e32be2a7842`. Template `f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1`. Environnements `14b61f0d1265cf85fcca09b028dd09bd8c71597f`. Versioning `8bc93e0fafac0f981c446e978a37f5f93d183875`. Routing Next appliqué. Aucun CKI n'a été pris comme autorité d'exécution. Le registre ML5 n'est pas au chemin attendu du candidat ; il n'a pas été inventé.

Figma, lecture seule, fichier `itgvCulInEnFY6DvgIegvP`, page `1209:2`. Frames : 12.04 `1211:277` arbre `1544:1148` ; 12.04b `1542:1007` arbre `1544:1231` ; 12.05 `1211:424`. Frames préservées : 12.02 `1211:117`, 12.03 `1211:676`, 12.14 `1250:815`, 12.15 `1517:1173`, 12.16 `1517:1255`.

ENV-01 : DEV seul. RECETTE 127.0.0.1:3200 reste le processus `68594`, non muté. PostgreSQL DEV 5433, schéma 031 inchangé. `.env.local` non modifié. Le serveur a été relancé avec les overrides SCRIPTED déjà prescrits. Aucun Nora LIVE, aucun Cursor LIVE, aucun effet Git métier.

Version : `0.0.0-dev`, NO RELEASE, STABLE NOT AVAILABLE, NOT ADOPTED. `web/src/lib/product-version.ts` non modifié.

## Diagnostic CSS

Cause confirmée sur le build `PTZG014MB6NHFen9nYJGL`, projet `proj_94c48d63-7490-43a1-aa5d-0b516820eda5`, 1680×970, DPR 1.

`.fig-tree-branch` déclarait une marge et un padding gauches. Les règles plus tardives `.fig-cursor-realization ul` et `.fig-cursor-realization li` imposaient marge 0, padding 0, `display: flex` et un écart de 8 px. Mesure avant correction : titres à x 343, 344 et 345. Branche : marge 0, padding 0, `display: flex`.

Correction : les règles d'arbre sont réécrites après les règles génériques, avec les sélecteurs `.fig-cursor-realization ul.fig-tree-branch` et `.fig-cursor-realization li.fig-tree-item`. Aucun `!important`. Les autres listes d'Exécution et de Résultats ne portent pas ces classes.

Mesure après correction, même viewport :

| Élément | x | display | marge / padding | fond |
|---|---|---|---|---|
| Branche | 323 | block | 0 0 0 18 px / 0 0 0 18 px | transparent |
| Titre intervention | 343 | — | — | — |
| Titre contrat | 379 | — | — | transparent |
| Titre version | 415 | — | — | — |
| Version sélectionnée | 377 | grid | padding 8 12 8 8 | `rgb(36, 44, 75)`, barre `rgb(116, 119, 237)` |
| Titre tentative | 451 | — | — | — |
| Puce refusée | 421 | block | 0 | couleur `rgb(240, 168, 168)` |
| Puce terminée | 421 | block | 0 | couleur `rgb(108, 219, 186)` |

Les écarts de titres sont 36, 36 et 36 CSS px. L'ordre exigé est tenu : intervention, contrat, version, tentative.

## Contrat visuel extrait

Relatif à l'arbre des frames natives. Intervention vers x 64, 18 px semibold. Contrat +36 px, 14 px medium. Version +36 px, 13 px. Tentative +36 px, 13 px. Compteur 11 px `#7477ed` sur la ligne de métadonnées. Guides `#2b3850`. Fond de contexte `#242c4b` sur l'intervention qui contient la sélection. Barre 3 px `#7477ed` seulement sur l'objet sélectionné. Le contrat intermédiaire n'a pas ce fond.

Le contrat propriétaire `construction/evidence/realization-contract-ux/contrat-visuel.md` porte cette hiérarchie. `comparaison-runtime.md` porte les mesures avant et après.

## Comparaison régionale

| Région | Figma | Runtime | Delta | Verdict | Réserve |
|---|---|---|---|---|---|
| Largeurs 12.04 | 553 / 787 / écart 18 | 553 / 787 / écart 18, origine 284,236 | 0 | tenu | hauteur adaptative, 708 px à 970 de viewport |
| Retraits | +36 px par niveau | 343, 379, 415, 451 | 36 px | tenu | aucune |
| Guides | verticaux et traits horizontaux | pseudo-éléments visibles, le dernier enfant s'arrête | rôle tenu | tenu | aucune |
| Sélection | contexte puis barre sur l'objet | intervention en contexte, contrat sans fond, version avec barre | 0 de rôle | tenu | aucune |
| Repli 12.04b | interventions fermées | deux interventions fermées, contexte conservé | 0 | tenu | aucune |
| Chevron de version | replie les tentatives | tentatives absentes après le clic, version historique voisine conservée | 0 | tenu | aucune |
| Refus | pas le vert de succès | `#f0a8a8` contre `#6cdbba` | 0 | tenu | terminée n'est pas déclarée conforme |
| Compteurs | ligne de métadonnées | ligne flex, pas une colonne sur le titre | 0 de rôle | tenu | aucune |
| Mandat | cartes et lignes | trois cartes, quatre lignes, transmission non établie | composition | tenu | le bouton de retour est en bas du défilement quand le titre est long |
| En-tête 12.05 | Contrat d'exécution | kicker et titre lus sur la capture | 0 | tenu | aucune |
| Situation | cartes Projet, Version, Intervention | textes longs repliés dans les cartes, sans référence inventée | rôle tenu | tenu | aucune |
| Sas 12.03 | 595,370,490×230 | 595,370,490×230 | 0 | tenu | le fond de la capture change parce que les intitulés de volets ont changé |
| Travail 12.02 | géométrie page 5 | 284,231,668×614 ; 974,96,668×858 ; compositeur 284,870 | 1 CSS px en y | tenu | écart déjà connu, dans la borne de 2 |

À 1680×1200 le partage mesure 1358×938. À 1280×900 il mesure 958×770. La hauteur fixe de 688 px n'est pas revenue.

## Changements

`realization-presentation.ts` : `attemptTone` et `logicalContractHead`. La tête logique est la version maximale de toutes les versions du contrat. La visibilité filtrée ne la remplace pas.

`CursorRealizationSurface.tsx` : chaque niveau est un `li.fig-tree-item`. L'ouverture vient seulement de l'état explicite. L'intervention qui contient la sélection porte `is-context`. Le contrat ne porte plus le fond de sélection. Le chevron de version est un bouton distinct de la sélection et replie les tentatives. Le compteur est sur la ligne de métadonnées. Le mandat est trois cartes. Le bouton isolé au-dessus de la visionneuse a été retiré. « Vérifier si le contrat est prêt » reste dans les actions d'un brouillon non historique. Exécuter reste soumis à l'éligibilité existante.

`tokens.css` : règles d'arbre après les règles génériques, guides, tons de tentative, cartes de mandat.

`ContractViewer.tsx` : les six intitulés de volets suivent la frame. La note de transmission n'est ajoutée que lorsque l'inspection d'Exécution la passe. Travail ne reçoit pas cette note.

`ProjectChrome.tsx` et `page.tsx` : l'en-tête d'inspection est poussé dans le même rendu que l'ouverture, puis rétabli au retour.

Aucun nouveau composant. Aucune modification du modèle, de l'API, de l'autorité, du sas, de Figma, de SEF ou des secrets.

## Preuves navigateur

Projet historique `proj_94c48d63-7490-43a1-aa5d-0b516820eda5`. Captures natives 1680×970, DPR 1, sauf les deux vues de dimensionnement. Dossier `projects/sfia-studio-next/construction/evidence/realization-contract-ux/runtime/calibrated/`.

| Capture | Identité | SHA-256 |
|---|---|---|
| 12.04 dépliée | version courante `tctr_172e5fec`, tentatives visibles | `65ce8457004a7ae8f9304b8681d5cc202d4ea3b429c7a099cf128ac1288670a6` |
| 12.04 version repliée | mêmes objets, tentatives masquées | `4b7a826331c652999674f5a4c8b3cbf2040688b89900ec593b30abeb0613d2a9` |
| 12.04b tout replié | deux interventions fermées | `87b2a924e7a9c4d70b9933a204ba384527a5cceba0d8b6caf3515642c7f6210c` |
| 12.05 | `tctr_172e5fec`, en-tête Contrat d'exécution, 0 Exécuter | `d686b7b9d29f28263a66ce8571c0bf1ab095e0995253cfd20513aacc1e9282a8` |
| 12.14 | instruction de cette version | `48e633c2c534bf57270d7da7f136c6fe2c78c13b00f3e268a1fb8570a1b397eb` |
| 12.15 | historique, Lecture seule, 0 Exécuter | `8a5d772f751d69caf587b2c93a636f361daca50700e21dfd4d1cc08ea601b708` |
| 12.16 | brouillon `tctr_16b0007e`, Non exécutable, 0 Exécuter | `2f41950fec85829b2eacecdcc187a31ceff1b94a8d84599c8864715f6b700a29` |
| 12.02 | géométrie Travail conservée | `0df94430ff335e09d902f05ff07c51a8415a1d76a3756b725549f1ddff4b0c69` |
| 12.03 | `tctr_19033e86`, carte 595,370,490×230, fermée par Échap | `4d522fc2a25684da1f59759d218aef250cae1eaf81381e9c48c6859237689a9f` |
| 1680×1200 | partage 1358×938 | `f9f39dcf596491d7e8a9adf5d31f14cd2944dbb1205ec0063bf97a821bb77bc7` |
| 1280×900 | partage 958×770 | `fae85195197117031c7328939f6002c88bbfbb3e73148a6b6e005af75b060093` |

12.05 et 12.16 ne sont pas le même état. Le filtre « En préparation » sur `rctr_cgw_ed1bea13` affiche le parent « Prêt à réaliser », « 1 affichée · 2 · version courante masquée », et la seule ligne « Version 1 · historique ». `tctr_172e5fec` n'est plus visible. Aucun Exécuter. Aucune décision Oui n'a été enregistrée.

Les empreintes de 12.02 et 12.03 diffèrent des captures précédentes parce que les intitulés de volets sont visibles. Leurs rectangles mesurés ne bougent pas, hors le compositeur déjà à 1 CSS px.

## Tests

30 tests unitaires passés, dont le nouveau contrôle de `logicalContractHead` et de `attemptTone`. 36 tests PostgreSQL passés : continuité corrective 16, autorité et requalification 6, dispatch 9, continuité de contrat 5. Total 66. Le build Next s'est terminé sans erreur de type. `git diff --check` est vide. Les 65 tests du candidat précédent sont rejoués ; un test discriminant a été ajouté. Aucun test n'a été affaibli.

## Réserves

Les trois réserves déjà reportées restent ouvertes et ne sont pas requalifiées : requalification cognitive positive `unchanged_applicable` ; parcours navigateur Q1 vers Q2 ; campagne métier neuve. Le GO Nora LIVE précédent est consommé et n'a pas été réutilisé. Aucune preuve REAL nouvelle.

LOT 1 NOT ACCEPTED. LOT 2 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Verdict

READY WITH RESERVES — DEV UX REMEDIATION COMPLETED — MORRIS REVIEW REQUIRED.

La prochaine capacité, après décision de Morris, est le lot 2 : exécution effective et supervision Cursor. Elle n'est pas engagée.

## Instruction de revue

ChatGPT confronte le candidat `891e7a5a47814e1bb6668b3f41202c36405d65c1`, la branche `sfia/review-handoff` et `sfia-review-handoff/latest-chatgpt-review.md`. Il ne conclut pas sur les seules affirmations de ce pack. Morris décide.
