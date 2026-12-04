# SFIA Studio Next — Contrôle du comptage du probe

Cycle 08 — Delivery / Standard — INC
Date : 2026-12-04 16:05 CET
Delivery : DELIV-2026-12-04-STUDIO-NEXT-COGNITIVE-WORK-ATTACHMENT

Verdict proposé : READY FOR RECETTE PREPARATION

La livraison RECETTE n'est pas engagée. Le GO de ce cycle couvre le contrôle et la préparation. Il n'autorise ni le push produit, ni la PR, ni le merge, ni la promotion, ni un appel facturable.

## Git

Branche : fix/next-cognitive-work-attachment
Commit local non poussé : 4ba2ce87fb6faa954a9144bc1f2bf1f963037efc
Parent : 3a4ecb6704773d52ee881ec3c5fa159b35437741
Parent conservé du premier correctif : 2e1985354f098cbf624b58d644fe5fd1b5b8ce47
Base main : 28b4c93cca6b9a87440eb236b4bf128d7d0918e7
Arbre source applicatif, identique au parent : a21c0c50b6a9326804ad60ea9597c647cdd2b271
Arbre web, tests compris : dcd1806c6cda998688e00649a3b232e95fa50f6a
6 fichiers, +208 / −5. Aucun fichier sous web/src.
Snapshot : 0a8287631a5453d5e28070870e538c257b2568c8, parent 8e670269fc42b771c2806bffcdffcee58e41c3e0, même arbre web et même source.
Handoff d'entrée : 6795b4e79495f33261ff3fe88d9fdf5c0f50f92f
Build applicatif déjà compilé, non servi, toujours valable : Jvf7sZB9AsTRLkebCoPEF
Le source compilé n'a pas changé. Aucun nouveau build n'a été produit.
DEV 6952 / WbRA397NzCIeK0Hi_0fLt inchangé.
RECETTE 90760 / 2611d937 / cecoMneqBdD2tIoX1OSpz inchangée.

## Résultat du contrôle

Le défaut signalé n'est pas reproduit.

Le report du probe est recalculé dans `run-nora-cognitive-turn.ts` à chaque entrée de segment, lignes 1968–1977, puis ajouté au delta, lignes 2153–2161. Cette formule compterait deux fois le probe si le segment était exécuté deux fois dans la même invocation.

Cette seconde exécution n'a pas lieu. `continueWork` est fixé à false, ligne 2136. Le conducteur s'arrête ensuite, `cognitive-conductor.ts` ligne 567. Le segment de restitution qui suit cette sortie n'est pas atteint. `runConductorOnce` n'est appelé qu'une fois.

Aucune correction de code. Aucun seuil modifié. FinOps CT-10/11 non rouvert.

## Preuve exécutée

Base : PostgreSQL `sfia_next_e2e`, port 5433. Port 5434 refusé. Génération substituée, aucun appel fournisseur.

Test : `counts the probe once, including a technical boundary and a later resume`
Durée observée : 92 ms. Résultat : PASS.

- Plafond demandé : 3 segments.
- Réponse du conducteur : statut INTERRUPTED, note TECHNICAL_SEGMENT_BOUNDARY.
- Appels de génération : 2, le probe puis un seul conducteur.
- segmentsRun : 1.
- Probe : 40 entrée / 12 sortie.
- Conducteur : 100 entrée / 25 sortie.
- Travail créé, après checkpoint : 140 / 37.
- Reprise par workId : 1 appel, pas de probe.
- Après reprise : 240 / 62.
- Travail antérieur non sélectionné : 0 / 0 avant et après.

Test : `keeps an unknown probe output unknown instead of counting it twice`
Durée observée : 28 ms. Résultat : PASS.

- Probe : 40 entrée, sortie inconnue.
- Conducteur : 100 / 25.
- Persisté : 140 / 25.
- Le drapeau COGNITIVE_USAGE_UNRECONCILED est présent une fois.
- La sortie inconnue n'est pas écrite comme zéro.

Non-régression du même passage : 4 tests d'intégration du rattachement, 1 test web sans travail ouvert, 9 tests de réception, 6 tests de continuité web. PASS. 27 tests avec les deux nouveaux.

Le fichier `cognitive-resource-guard.test.ts` est identique à main `28b4c93c`. Neuf cas du chemin opérationnel échouent déjà par `UNCALIBRATED_MODEL_OPERATIONAL`, avant le plafond. Les trois cas purs de report du probe passent. Cet échec n'est pas introduit par ce contrôle.

Le clic navigateur des choix de reprise n'a pas été rejoué. Le mode fixture ne produit pas ces choix, et aucun serveur isolé n'a été ajouté. DEV et RECETTE n'ont pas été arrêtés.

## Intervenio avant livraison

Lecture seule, transaction READ ONLY, aucune écriture.

Projet proj_5144a000-c54d-4d8d-bca0-0ee80178c1b0.

- 1 conversation
- 25 messages
- 1 document
- 1 décision humaine
- 5 acquis
- 1 sujet
- 2 points ouverts
- 2 travaux COMPLETE rattachés au projet
- 1 travail OPEN sans project_id

## Fichiers de ce commit

Tests ajoutés dans `web/tests/integration/cognitive-work-attachment.pg.test.ts`.
Phrases ajoutées dans le suivi, le delivery history, le rapport N02, le dossier de qualification et le registre de couverture.
Aucun diff de `web/src`.

## AC

| Critère | Résultat |
|---|---|
| Double comptage du probe | PASS — non reproduit, 140/37 puis 240/62 |
| Perte de consommation | PASS — la sortie inconnue reste inconnue, l'entrée est conservée |
| Reprise | PASS — un seul appel, probe non réintroduit |
| Travail non sélectionné | PASS — reste à 0 |
| Code runtime | N/A — aucune modification |
| Build | PASS — Jvf7sZB9AsTRLkebCoPEF, source inchangé |
| Environnements | PASS — DEV et RECETTE non touchés |
| Navigateur | NOT RUN |
| Livraison RECETTE | NOT RUN — GO de promotion absent |

## Réserves

Pas de preuve LIVE. Pas de clic navigateur. Les neuf cas opérationnels du garde, déjà rouges sur main, ne sont pas requalifiés. N02 non reçu. N03 ON HOLD. NO RELEASE. NOT ADOPTED.

Gate suivant : GO de promotion RECETTE du commit `4ba2ce87`, sans push produit tant que ce GO ne le dit pas. Puis une seule recherche web dans Intervenio.

## Instruction ChatGPT

Lire le snapshot `0a8287631a5453d5e28070870e538c257b2568c8` et le comparer à `8e670269`. Le source `a21c0c50` est identique. Le commit produit `4ba2ce87` est local et non poussé. Ne pas conclure à une preuve LIVE. Ne pas traiter la promotion RECETTE comme faite.
