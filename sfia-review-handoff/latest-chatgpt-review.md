# SFIA Studio Next — Lectures groupées et livraison RECETTE

| Champ | Valeur |
| --- | --- |
| Date | 2026-12-18, Europe/Paris |
| Cycle | Delivery, EVOL, Critical, R5 / ML5 |
| Branche | fix/next-git-native-capabilities |
| HEAD | 0621858d8dc3be0a564690850b7d1a7a7ad47285 |
| Arbre | 78e67db8ab1eb18be5bb1fa95e389d40f70751cb |
| Parent | 8879bc1b608fad497e005d2a943357f5c4adec3f |
| Classe | NO RELEASE |

## 1. Résultat

Les tentatives, qualifications et handoffs absents d'une même conversation sont chargés ensemble, toujours filtrés par Pilote et par projet. Une tentative qui n'appartient pas au Pilote n'est pas chargée et reste illisible. Les verdicts individuels sont inchangés.

Sur la base isolée, GitHub scripté, 3 échantillons :

| Bilans | Cognitif avant | Cognitif après | Projet avant | Projet après |
| ---: | ---: | ---: | ---: | ---: |
| 0 | 23 ms | 14 ms | 90 ms | 71 ms |
| 5 | 57 ms | 19 ms | 108 ms | 66 ms |
| 50 | 447 ms | 36 ms | 502 ms | 91 ms |
| 150 | 1 351 ms | 66 ms | 1 632 ms médiane citée, 2 549 ms premier échantillon | 135 ms |

La colonne avant est le dossier `2026-12-18-completion`. La cible de 2 s et celle de 500 ms sont tenues sur ce jeu scripté, y compris à 150 bilans. Ce n'est pas une mesure GitHub réelle ni une réception LIVE.

À 150 bilans, le premier échantillon cognitif charge 453 résolutions et en réutilise 836. Avant, le même point chargeait environ 601 résolutions pour 1,3 s. Le gain vient des lectures SQL groupées. Les verdicts d'autorisation restent évalués un par un.

## 2. Sécurité

Test `keeps the same verdict when qualification rows are loaded together` : PASS. Le verdict groupé est le même que le verdict seul. Un autre Pilote ne peut pas lire la tentative groupée : `found` reste faux.

Le test SDK / contenu et le test de bilan absent restent PASS. Une référence absente du lot n'est pas autorisée.

## 3. Contexte cognitif

Le test d'échelle compare le contexte retenu de l'affichage et du chemin cognitif de 0 à 150 bilans. Égalité exigée. PASS.

## 4. Gates

| Gate | État |
| --- | --- |
| G1 | PASS |
| G2 | PASS. `preloadRealizationReads` |
| G3 | PASS. 1 351 ms vers 66 ms à 150 bilans |
| G4 | PASS. Frontières, séparation, index et GitHub inchangés dans leur règle |
| G5 | PASS |
| G6 | PASS sur les cas ciblés |
| G7 | PASS sur le jeu synthétique |
| G8 | PASS ciblé. Échecs C3 historiques non rejoués |
| G9 | PASS |
| G10 | PASS. Paragraphe as-built du dossier d'architecture |
| G11 | PASS. Dossier `2026-12-18-batched-reads` |
| G12 | PASS. Push fast-forward |
| G13 | PASS. DEV ci-dessous |
| G14 | PASS. Pas de migration, sauvegarde vérifiée |
| G15 | PASS |
| G16 | PASS. RECETTE ci-dessous |
| G17 | PASS. Comptages identiques |
| G18 | À confirmer par le publisher |
| G19 | PASS. Protocole ci-dessous |
| G20 | Réserves visibles |

## 5. Runtimes

| Lane | URL | SHA | Build | PID | Base |
| --- | --- | --- | --- | --- | --- |
| DEV | http://127.0.0.1:3100 | 0621858d8dc3be0a564690850b7d1a7a7ad47285 | UqH5obiXuT4rsJTv9c5EC | 24425 | 127.0.0.1:5433 / sfia_next_dev |
| RECETTE avant | http://127.0.0.1:3200 | 343bd8b60facc84e5d35e05eb527b0008c3196a9 | O3TNWOhvwAjpvpjtNyILW | 5159 | 127.0.0.1:5434 / sfia_next_recette_ml4 |
| RECETTE après | http://127.0.0.1:3200 | 0621858d8dc3be0a564690850b7d1a7a7ad47285 | HDTEDoc4DWwQD3YUn47dw | 25557 | même base |

`/login` répond 200 sur les deux lanes. Worktree RECETTE : `/Users/morris/Projects/sfia-wt-recette-0621858d8`. Le script launchd précédent est conservé dans `start-recette-ml5.sh.bak-343bd8b60-20261218`.

## 6. Sauvegarde RECETTE

Fichier local, non publié :

`/Users/morris/.local/share/sfia-studio-next/backups/sfia_next_recette_ml4-20261218T111729Z-pre-0621858d8.dump`

Taille : 4 022 164 octets. SHA-256 : `889f186707b1893a2fa3a05dfadf6fa09eeb5bb117c1fb2003dce19fac9984e5`.

Comptages avant et après : 35 projets, 1 217 messages, 11 qualifications, 602 tours.

Retour arrière : remettre le script launchd sur le worktree `sfia-wt-recette-343bd8b60` et le SHA `343bd8b60`, puis `launchctl kickstart -k`. La base n'a pas été migrée. Le dump ne sert que si une restauration de données devient nécessaire.

## 7. Protocole pour Morris

Sur http://127.0.0.1:3200, projets Atlas et Procura.

1. Ouvrir le projet et noter si l'arrivée est fluide.
2. Passer à l'autre projet, puis revenir.
3. Lire la conversation et un bilan déjà enregistré.
4. Envoyer un message qui demande un vrai travail à Nora.
5. Regarder si des activités apparaissent avant la réponse finale, sans trou ni doublon.
6. Vérifier que la réponse finale et l'historique restent cohérents.

Le temps de réflexion de Nora n'est pas le sujet. Le sujet est le délai avant la première activité, puis la fluidité de l'écran.

Aucun nouveau travail LIVE n'a été lancé à la place de Morris.

## 8. Preuves

https://github.com/mcleland147/sfia-workspace/blob/0621858d8dc3be0a564690850b7d1a7a7ad47285/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-batched-reads/manifest.json

Script : `projects/sfia-studio-next/web/tests/integration/bilan-read-scale.pg.test.ts`

## 9. Réserves

- GitHub réel non mesuré dans cette courbe.
- Activité progressive non observée dans le navigateur. ATLAS-021 reste ouvert pour la recette Morris.
- Les échecs C3 historiques n'ont pas été rejoués.
- Les empreintes de bilan restent dans le JSON canonique.

## 10. Verdict

READY FOR MORRIS RECETTE ACCEPTANCE

CANDIDATE SOURCE REMOTE VERIFIED. DEV RUNTIME DELIVERED. RECETTE RUNTIME DELIVERED. DATA INTEGRITY VERIFIED. EVIDENCE PACK REMOTE VERIFIED. HANDOFF UPDATED — REMOTE VERIFIED. DOUBLE DELIVERY COMPLETE.

ATLAS-020 et ATLAS-021 ne sont pas clos. N08 reste suspendue. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. NOT ADOPTED.

## 11. Instruction ChatGPT

Lire le handoff, le commit `0621858d8dc3be0a564690850b7d1a7a7ad47285`, `preloadRealizationReads`, et `benchmark-summary.json` du dossier batched-reads. Vérifier que le lot reste filtré par Pilote et projet. Ne pas déclarer l'activité progressive prouvée.
