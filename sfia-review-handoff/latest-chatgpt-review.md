# SFIA Studio Next — Correction du rattachement cognitif

Cycle 08 — Delivery / Standard — INC
Date : 2026-12-04 15:24 CET
Delivery : DELIV-2026-12-04-STUDIO-NEXT-COGNITIVE-WORK-ATTACHMENT

Verdict proposé : READY FOR RECETTE PREPARATION

## Git

Branche : fix/next-cognitive-work-attachment
Commit local, non poussé : 2e1985354f098cbf624b58d644fe5fd1b5b8ce47
Parent : 28b4c93cca6b9a87440eb236b4bf128d7d0918e7
Arbre web : 7b584c911fe562fa0a029be6070489791ef3c996
16 fichiers, +640 / −44.
Worktree : /Users/morris/Projects/sfia-wt-next-cognitive-attachment-20261204
Le worktree main divergent n'a pas été utilisé.
Snapshot : 7ddf876ef01ced35108e06ee2e029eb529c13499, même arbre web.
Comparé à 31ab4ae0. Handoff d'entrée : d04e2b56a22a9e94d22e5b5de6652f6c65d23a4e
Build isolé, non servi : iHkJ-Vv3I_5nGe39r7GcZ
DEV 6952, build WbRA397NzCIeK0Hi_0fLt, inchangé.
RECETTE 90760, SHA 2611d937, build cecoMneqBdD2tIoX1OSpz, inchangée.

## Contrat

Lorsqu'un travail est ouvert, le probe ne demande que `relation` et, si besoin, `proposedCognitiveWorkId`. Instructions : ne pas répondre à la demande, ne pas chercher, ne pas lire. Aucun outil. Aucun fragment provisoire. Le texte du probe n'est pas la réponse.

Relations conservées : CONTINUE, INDEPENDENT, CLARIFY, MATERIAL_CHANGE, UNRELATED.

Une relation valide ouvre le conducteur avec la liste normale. Le test produit a vu `public_web_search` absent du premier appel et présent au second. La réponse affichée est celle du conducteur : « La recherche scriptée a fourni une source publique. » Le travail « Cadrage déjà ouvert » est resté tel quel. Un second travail a été créé.

CLARIFY, même avec un identifiant, n'attache plus. Le chemin SEMANTIC_CLARIFY_ATTACH est retiré. Un identifiant explicite hors préparation, en échec ou abandonné, est refusé.

Un échec technique dit que le rattachement n'a pas pu être qualifié, qu'aucun travail n'a été modifié et qu'aucune recherche n'a été lancée. Il ne dit pas que le Web est absent. Le Pilote peut choisir « Traiter cette demande indépendamment » ou « Poursuivre : » suivi de l'objectif. Le clic renvoie la demande d'origine avec `forceNewCognitiveWork` ou `cognitiveWorkId`. Le probe est alors sauté. Les choix périmés restent non actionnables.

Sans travail ouvert, le premier appel complet est inchangé. Le test web scripté existant passe encore, avec un seul appel outillé et le même rejeu idempotent.

La consommation du probe non réutilisé comme réponse reste ajoutée une fois à l'enveloppe du travail réellement retenu, par le chemin déjà présent. Elle n'est pas écrite sur un travail dont le rattachement n'est pas établi.

## Preuves

Tests unitaires : cognitive-final-reception, 8 passés ; ml5-web-initial-qualification-continuity, 6 passés.
Parcours produit substitué : cognitive-work-attachment.pg.test.ts, 1 passé. Premier corps sans `public_web_search`, second avec. Réponse du conducteur. Travail antérieur inchangé.
Non-régression : cognitive-path-web.pg.test.ts, 1 passé.
Build Next.js 15.5.29 réussi. Avertissements de lint déjà connus. Non servi.

Fichier créé : `web/src/domains/conversation/cognitive-work-attachment.ts`, contenu intégral dans le snapshot.
Consommateur ajouté : le clic de choix du projet transmet les deux champs déjà acceptés par l'API.

## AC

| Critère | Résultat |
|---|---|
| AC-01 responsabilités séparées | PASS |
| AC-02 conducteur et outils | PASS — recherche scriptée après INDEPENDENT |
| AC-03 intégrité | PASS — CLARIFY n'attache pas ; identifiant hors scope refusé |
| AC-04 clarification | PASS — texte technique distinct du texte d'ambiguïté |
| AC-05 reprise | PASS — choix structurés, probe sauté si le choix est envoyé |
| AC-06 restitution | PASS — la prose du probe n'est pas la réponse |
| AC-07 ressources | PASS — chemin existant, probe non consommé comme réponse |
| AC-08 non-régression | PASS — préparation sans travail ouvert |
| AC-09 preuves | PASS — tests et build iHkJ-Vv3I_5nGe39r7GcZ |
| AC-10 documentation | PASS |
| AC-11 environnements | PASS — DEV et RECETTE inchangés |

## Réserves

Pas de preuve LIVE. N02 n'est pas reçu. La qualité sémantique réelle du probe n'est pas établie par les réponses scriptées. Les autres réserves de la réception restent ouvertes. N03 ON HOLD. NO RELEASE. NOT ADOPTED.

Gate suivant : revue, puis livraison RECETTE sous GO, puis une recherche WEB dans Intervenio sous GO LIVE.

## Instruction ChatGPT

Lire le snapshot `7ddf876ef01ced35108e06ee2e029eb529c13499` et le comparer à `31ab4ae0` et à `main` `28b4c93c`. L'arbre web est `7b584c911fe562fa0a029be6070489791ef3c996`. Le commit produit `2e198535` est local et non poussé. Ne pas conclure à une preuve LIVE.
