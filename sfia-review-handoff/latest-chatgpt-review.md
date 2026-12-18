# SFIA Studio Next — Complétude des lectures de bilans

| Champ | Valeur |
| --- | --- |
| Date | 2026-12-18, Europe/Paris |
| Cycle | Delivery, EVOL, Critical, R5 / ML5 |
| Branche | fix/next-git-native-capabilities |
| HEAD | 8879bc1b608fad497e005d2a943357f5c4adec3f |
| Parent de preuve | 76870bc776ab26a302ef049b51b77226f31c60fe |
| Arbre | 354d294720ded0fab4faea79b7dbcb12cb71e742 |
| Base précédente | 80aa36971547737699405677067c29937129bd08 |
| Classe | NO RELEASE |

## 1. Résultat

La disponibilité d'un bilan ne restitue plus le texte et ne lance pas les contrôles de sources quand le bilan est absent. Une référence SDK n'est plus court-circuitée par une référence de contenu sur la même tentative. Sur une base isolée, le contexte cognitif reste sous 2 s jusqu'à 150 bilans synthétiques, sans GitHub réel.

## 2. Git

Workspace `/Users/morris/Projects/sfia-wt-next-git-native-capabilities`. HEAD de départ `80aa36971`, arbre `884f728cd`. Fast-forward publié : `76870bc77` puis `8879bc1b6`. Pas de rebase. RECETTE non touchée.

`8879bc1b6` ne change qu'une ligne : la raison de restriction est une chaîne, pour que le build production compile. Les mesures de volume ont été prises sur `76870bc77`, avant cette ligne.

## 3. O3

`loadBilanIdentity` lit la ligne D8. Si le texte ne commence pas par `nora-realization-bilan/v1`, il n'est pas parsé et aucun contrôle d'accès n'est lancé. `assessBilanRestriction` fait l'accès et le parcours des sources. `readRealizationBilanAvailability` n'appelle plus `readRealizationBilan`. Les empreintes restent dans le JSON canonique : les lire exige ce parse. Ce n'est pas une colonne séparée, et aucune colonne n'a été ajoutée.

Preuve : bilan absent, 1 load et 0 reuse. Bilan présent, disponibilité 3 loads, lecture détaillée 4 loads.

## 4. O5

`listMessagesForCognitiveContext` charge les colonnes utiles au fil, applique les restrictions sur tous les tours, puis la même rédaction que l'affichage. Il ne charge pas l'horloge d'activité. La sélection reste `selectRecentMessagesForContext`. Le test d'échelle compare le contexte retenu de l'affichage et du chemin cognitif pour 0, 1, 2, 5, 10, 25, 50, 100 et 150 bilans. Égalité exigée. PASS.

Les restrictions historiques ne sont pas évitées : un ancien bilan peut encore masquer une réponse récente.

## 5. Sécurité du parcours parallèle

Une clé sépare `attempt|content` et `attempt|sdk`. Le test inverse l'ordre des deux références. Les deux ordres restent restreints. Le fan-out est plafonné à 8 sources simultanées.

## 6. Volume

Environnement : `sfia_next_e2e`, GitHub scripté, 3 échantillons, test `bilan-read-scale.pg.test.ts`, 59 s.

| Bilans | Contexte cognitif médian | Ouverture projet, premier échantillon |
| ---: | ---: | ---: |
| 0 | 23 ms | 90 ms |
| 1 | 30 ms | 89 ms |
| 2 | 31 ms | 83 ms |
| 5 | 57 ms | 108 ms |
| 10 | 107 ms | 176 ms |
| 25 | 243 ms | 295 ms |
| 50 | 447 ms | 502 ms |
| 100 | 987 ms | 1 315 ms |
| 150 | 1 351 ms | 2 549 ms |

Projet mature synthétique : 150 bilans, 25 documents, 25 sujets, 150 paires de messages. Contexte cognitif autour de 1,3 s. Ouverture autour de 1,4 s sur le premier échantillon de cette série.

La cible de 2 s du pré-conducteur est tenue dans cet environnement. La cible de 500 ms d'ouverture n'est pas tenue à partir de 50 bilans, même sans GitHub réel. À 150 bilans, l'ouverture dépasse 2 s. Ce n'est pas un SLA. C'est le chiffre à arbitrer.

La croissance est à peu près linéaire : environ 4 loads par bilan (identité, restriction, accès, snapshot de tour) et environ 9 ms par bilan sur cette base locale.

## 7. PostgreSQL

`EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)` sur les 150 tours du projet mature : Index Scan `conversation_turn_commands_conv_status_idx`, 150 lignes, 0,1 ms, 16 blocs en cache. Le temps n'est pas dans ce scan. Il est dans les lectures de bilan et d'accès, une par tentative. Aucun index proposé. Aucune migration.

## 8. Activité

`activity-timeline.json` est N/A. Aucun parcours navigateur authentifié n'a été rejoué dans ce cycle. `/login` DEV répond 200. Cela ne prouve pas l'affichage progressif. ATLAS-021 n'est pas LIVE PROVEN.

## 9. Gates

| Gate | État |
| --- | --- |
| G1 | PASS. Git aligné. DEV sur 5433. RECETTE inchangée. |
| G2 O1 | PASS. Frontières inchangées. |
| G3 O2 | PASS. Réutilisations visibles dans les échantillons. |
| G4 O3 | PASS. Séparation effective, parse encore nécessaire pour les empreintes. |
| G5 O5 | PASS sur l'équivalence du contexte retenu. Les restrictions historiques restent. |
| G6 O6 | PASS. Pas de cache durable. |
| G7 | PARTIAL. 2 s tenu jusqu'à 150 bilans scriptés. 500 ms non tenu dès 50 bilans. |
| G8 | PASS au sens de la courbe publiée. GitHub réel non inclus. |
| G9 | PASS. Index Scan. Pas de migration. |
| G10 | NOT RUN. Pas de chronologie navigateur. |
| G11 | PASS sur le cas SDK/contenu et l'absence de bilan. |
| G12 | PASS. Égalité du contexte retenu sur les neuf tailles. |
| G13 | PARTIAL. Tests ciblés PASS. Échecs C3 préexistants non rejoués dans ce cycle. |
| G14 | PASS. Dossier d'architecture et cadrage complétés sans réécrire la décision. |
| G15 | PARTIAL. Evidence pack publié. Activité N/A. SHA final postérieur d'une ligne au SHA mesuré. |
| G16 | PASS après push de `8879bc1b6`. |
| G17 | PASS. DEV :3100, build `vT81jgPdzkVMwxoI8ZjKV`, PID 11968, base `sfia_next_dev`. |
| G18 | À confirmer par le publisher. |
| G19 | PASS. RECETTE PID 5159, build `O3TNWOhvwAjpvpjtNyILW`. |
| G20 | Réserves ci-dessous. |

## 10. Runtime

| Env | URL | SHA | Build | PID | Base |
| --- | --- | --- | --- | --- | --- |
| DEV | http://127.0.0.1:3100 | 8879bc1b608fad497e005d2a943357f5c4adec3f | vT81jgPdzkVMwxoI8ZjKV | 11968 | 127.0.0.1:5433 / sfia_next_dev |
| RECETTE | http://127.0.0.1:3200 | 343bd8b60facc84e5d35e05eb527b0008c3196a9 | O3TNWOhvwAjpvpjtNyILW | 5159 | 127.0.0.1:5434 / sfia_next_recette_ml4 |

`/login` des deux environnements répond 200. Le HTML RECETTE contient encore l'ancien build.

## 11. Preuves

Dossier :

https://github.com/mcleland147/sfia-workspace/blob/8879bc1b608fad497e005d2a943357f5c4adec3f/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-completion/manifest.json

Script :

`projects/sfia-studio-next/web/tests/integration/bilan-read-scale.pg.test.ts`

## 12. Réserves

- 500 ms non tenu à partir de 50 bilans, même sans GitHub.
- 150 bilans : ouverture projet environ 2,5 s sur la base isolée.
- Courbe sans GitHub réel. Le coût GitHub du cycle précédent reste à ajouter en lecture froide.
- Activité progressive non observée dans le navigateur.
- Mesures de volume prises sur `76870bc77`, une ligne avant le SHA servi.

## 13. Décisions Morris

1. Recevoir ou non le candidat DEV malgré la courbe au-delà de 500 ms.
2. Dire si 1,3 s de préparation à 150 bilans, hors GitHub, est acceptable.
3. Autoriser ou non une livraison RECETTE pour le contrôle LIVE de l'activité.
4. Ne pas reprendre N08 tant que ce contrôle n'est pas fait.

## 14. Verdict

READY FOR REVIEW WITH RESERVES

CANDIDATE SOURCE REMOTE VERIFIED. DEV RUNTIME DELIVERED. EVIDENCE PACK REMOTE VERIFIED avec la réserve du SHA de mesure. Handoff publié dans ce cycle.

ATLAS-020 et ATLAS-021 ne sont pas clos. N08 reste suspendue. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. NOT ADOPTED.

## 15. Instruction ChatGPT

Lire le handoff distant, le commit `8879bc1b608fad497e005d2a943357f5c4adec3f`, `readRealizationBilanAvailability`, `linkedAttemptRestricted`, et `benchmark-summary.json`. Ne pas traiter la courbe scriptée comme une mesure GitHub réelle. Ne pas déclarer l'activité progressive prouvée.
