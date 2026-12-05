# Review pack FULL — hauteur des espaces Documents Nora

Date : 2026-12-05, 06:27 Europe/Paris.
Cycle : 08 Delivery. Profil : Standard. Typologie : RUN — correctif UX.
Figma MCP : indisponible. Contrat retenu : page 08 Git et delta Morris du 05/12. Pas de fidélité Figma revendiquée.

## Cause confirmée

Avant correction, viewport 1080 px, projet Prototype situations fictives, build `1fb1I78fmanHXQwKVuj3n` :

- Bibliothèque : hauteur 634 px, bas à 814, espace principal jusqu'à 1080.
- Lecture : même grille à 634 px. Corps `.doc-read-body` plafonné à 560 px.

La règle `.doc-workspace-7030` imposait `min-height: 634px` sans remplir le shell. `.doc-read-body` imposait `max-height: 560px`. Exécution, elle, occupe la hauteur restante par le layout du shell.

## Correctif

Uniquement `tokens.css`. La page Documents devient une colonne qui prend la hauteur du shell, comme Exécution. Les panneaux s'étirent. La liste, l'historique et le corps de lecture défilent à l'intérieur. Le plafond de 560 px est retiré. Sous 1100 px, le défilement redevient celui de la page, pour éviter un double scroll empilé. Ratio 70/30 inchangé.

Aucun fichier d'admission D4/D7 modifié. `git diff` de `web/src/domains` et de `page.tsx` : vide.

Après correction, même viewport :

- Bibliothèque : 872 px, bas 1052, espace principal 1080, écart 28 px de padding.
- Lecture : 872 px, corps 822 px, `max-height: none`, texte visible, actions visibles.
- Exécution : panneau 828 px, bas 1064, écart 16 px. Pas de débordement horizontal.

## Git

Branche `fix/next-capability-effect-admission`.
Parent : `005ae2a59e3ebe0b74122105efca5a9a5e5ac5b9`.
HEAD publié : `131f4eac1fac490b6ecf21d712bbcea7ab475ad5`.
Base main : `44130ac2236d207ab3f27d2b3f2ebbb3cc0aa372`.
Arbre web : `4826bf91dc18bde15de791fa0e175c213a7820c6`.
Arbre web/src : `1d262263d52eb9b813be06cc328e93f83a59f776`.
Distant vérifié égal au HEAD.
Lien : https://github.com/mcleland147/sfia-workspace/tree/131f4eac1fac490b6ecf21d712bbcea7ab475ad5/projects/sfia-studio-next/web

Verdict source : DEV SOURCE PUBLISHED — REMOTE VERIFIED.

## Runtimes

DEV : http://127.0.0.1:3100, PID 32175, build `PXCKhpdrWxkWlx10a-oTs`, base `sfia_next_dev:5433`, SHA `131f4eac`.
RECETTE : http://127.0.0.1:3200, PID 33403, build `XMT3gYy4lti5CIgYu3bWO`, base `sfia_next_recette_ml4:5434`, volume `sfia-next-recette-pg-data`, login de test 0. Le HTML de login contient ce build.
Schéma 031, aucune migration.
Ancien build RECETTE `rcVrBzLKyibCdaC_BUj22` et ancien environnement conservés pour un retour de processus.

Sauvegarde : `/tmp/sfia-recette-pre-131f4eac.dump`, mode 600, 2 211 469 octets. Preuve jetable : 34 projets et 2 documents Procura relus, conteneur retiré. Les GRANT d'administration échouent sur le conteneur vide ; les rôles existent sur RECETTE. Aucune restauration dans RECETTE.

## Procura

Avant et après : 2 documents (`doc_8918b034` et `doc_25890667`), 2 révisions, 1 intervention, 1 contrat DRAFT v1 (`tctr_916d77f8`), 0 tentative, 34 projets.

## Tests

`vitest run tests/unit/capability-effect-admission.test.ts` : 3 passed.
`next build` DEV et RECETTE : compilés, types vérifiés, avertissements préexistants.
La suite Playwright `documents-bibliotheque-08.spec.ts` n'a pas été relancée. La preuve de hauteur est la mesure du runtime servi.
AUTHENTICATED SMOKE RECETTE NOT RUN : le navigateur ouvert porte la session DEV.

## Verdict

READY WITH RESERVES — UX FIX DELIVERED
Réception visuelle Morris en attente. N02 BLOCKED. N03 ON HOLD. NOT ADOPTED.
