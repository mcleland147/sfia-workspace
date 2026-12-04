# SFIA Studio Next — Finalisation des protections du rattachement

Cycle 08 — Delivery / Standard — INC
Date : 2026-12-04 15:44 CET
Delivery : DELIV-2026-12-04-STUDIO-NEXT-COGNITIVE-WORK-ATTACHMENT

Verdict proposé : READY FOR RECETTE PREPARATION

## Git

Branche : fix/next-cognitive-work-attachment
Commit précédent conservé : 2e1985354f098cbf624b58d644fe5fd1b5b8ce47
Nouveau commit local, non poussé : 3a4ecb6704773d52ee881ec3c5fa159b35437741
Parent : 2e198535. Base main : 28b4c93cca6b9a87440eb236b4bf128d7d0918e7
Arbre web : abffcef2aa16c2bf35c4e7cd98963243658b10ae
8 fichiers, +388 / −18.
Snapshot : 8e670269fc42b771c2806bffcdffcee58e41c3e0, même arbre web, parent 7ddf876e.
Handoff d'entrée : 2bc73b39f65237c364f11133e203816535cef356
Build isolé, non servi : Jvf7sZB9AsTRLkebCoPEF
DEV 6952 / WbRA397NzCIeK0Hi_0fLt inchangé.
RECETTE 90760 / 2611d937 / cecoMneqBdD2tIoX1OSpz inchangée.

## Quatre corrections

1. Projection. Deux choix qui transmettent la même demande restent distincts si l'un ouvre un travail nouveau et l'autre poursuit un travail identifié. Les vrais doublons conversationnels, même texte et même action, restent fusionnés.

2. Protections. Le probe n'est plus lancé avant les modes fixture et simulation, le contrôle de clé et le garde de ressources. Il entre dans `runWithProviderEmissionStoreAsync` après `bindCognitiveResourceGuard`. En mode fixture, il ne contacte pas le fournisseur.

3. Exceptions. `run()` est entouré. Une erreur de transport devient UNKNOWN, une annulation INTERRUPTED. Aucune relation n'est fabriquée. Le texte ne dit pas que le Web est absent. L'annulation ne propose pas de reprise. Les autres échecs techniques gardent leur statut et proposent les choix de rattachement, qui restent actionnables sans être déclarés COMPLETE.

4. Demande. Les choix portent le texte original, sans coupe à 2000 caractères. Une demande de plus de 2000 caractères est restée entière dans les deux messages utilisateur persistés.

Le contrat minimal du probe n'a pas changé : relation seule, aucun outil, prose non affichée.

## Preuves

20 tests passés : 9 unitaires de réception, 6 de continuité web, 4 d'intégration du rattachement, 1 de non-régression sans travail ouvert.

Parcours projet : `createProjectCommand` produit un `proj_`, puis un travail ouvert. Le premier appel n'a pas `public_web_search`. Le conducteur l'a. La réponse vient du conducteur. Le travail antérieur garde son objectif. Le rejeu de la même clé n'ajoute pas d'observation.

Choix : trois actions pour deux travaux ouverts, même demande de plus de 2000 caractères. Reprise avec `forceNewCognitiveWork`, statut COMPLETE.

Exception : le transport substitué lève `ECONNRESET`. Le tour est UNKNOWN, le texte ne contient pas « web », un choix de reprise est présent, le travail antérieur est inchangé, le rejeu ne rappelle pas le fournisseur.

Fixture : `STUDIO_E2E=1` sans clé. Zéro appel. Mode `deterministic-fixture`. Relation INDEPENDENT. `providerContacted=NO`.

Le clic navigateur n'a pas été exercé. La reprise a été traversée par le service, avec les champs que le clic envoie.

## AC

| Critère | Résultat |
|---|---|
| AC-01 projection | PASS |
| AC-02 protections | PASS — fixture sans appel ; probe après le garde |
| AC-03 exceptions | PASS — ECONNRESET classé, pas de faux refus web |
| AC-04 reprise | PASS — service, pas le clic navigateur |
| AC-05 demande originale | PASS — deux messages identiques, plus de 2000 caractères |
| AC-06 ressources | PASS — rejeu idempotent, pas de nouvelle observation |
| AC-07 projet | PASS — projet créé |
| AC-08 non-régression | PASS |
| AC-09 build | PASS — Jvf7sZB9AsTRLkebCoPEF |
| AC-10 environnements | PASS |

## Réserves

Pas de preuve LIVE. Le clic dans le navigateur n'a pas été rejoué. N02 non reçu. N03 ON HOLD. NO RELEASE. NOT ADOPTED.

Gate suivant : livraison RECETTE sous GO, puis une recherche web sur Intervenio.

## Instruction ChatGPT

Lire le snapshot `8e670269fc42b771c2806bffcdffcee58e41c3e0` et le comparer à `7ddf876e`. Arbre web `abffcef2aa16c2bf35c4e7cd98963243658b10ae`. Le commit produit `3a4ecb67` est local et non poussé. Ne pas conclure à une preuve LIVE.
