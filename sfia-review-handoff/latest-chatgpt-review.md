# Review Pack FULL — Cycle B — 12.17

Date : 2026-12-01
Cycle : 8 — Delivery
Profil : Standard
Verdict proposé : 12.17 REALIZATION FOLLOWUP — READY FOR MORRIS DEV VISUAL REVIEW

## Sources

- Produit servi : `cc9cc9205338a26d98ce76115986834043a0cb08`
- Arbre : `0f968eb01130721b6f149350de96b3bbd46d3b70`
- Base : `63ee33fcca1349894501edb82e57fe359b163a58`
- Distant vérifié : `origin/sfia/next-ml5-integrated-delivery-20261123` = `cc9cc9205338a26d98ce76115986834043a0cb08`
- Main : `997897fd7cf914771e7d08e8030dc7123fab7d25`
- Handoff d'entrée : `b2ec041bffe544690ad5892cde51b446e0537c95`
- Commits du cycle, dans l'ordre : `9dcf8fcffe05a46b824b79c40670ae647a9b77cf`, `63db1de49252aa21aac0b5132575d2ce88ab57fa`, `cc9cc9205338a26d98ce76115986834043a0cb08`
- Le candidat consulté est le dernier. Les deux précédents ont été remplacés sur DEV avant cette revue, parce que la page réelle montrait encore des diagnostics et une colonne de statut déplacée.

## Corrections

A. Le panneau gauche garde un corps défilant et un pied visible : contrat, retour au travail, retour au registre.

B. `mandateRestrictionLine` retire les diagnostics opérationnels de la ligne orange. Les codes exacts restent dans Traçabilité technique. Chantiers360 affiche : « Aucune restriction de mandat distincte des diagnostics opérationnels. »

C. La fin observée, le rapport, le handoff et les productions passent devant l'historique. L'historique complet reste dans la liste défilante. Aucune date de collecte n'est utilisée comme date de fin. Si l'instant terminal n'est pas horodaté, la phrase existante le dit.

D. Les trois lignes de restitution sont une grille `minmax(0, 1fr) 163px`. Le sélecteur bat la règle de liste du shell. Sur Chantiers360, les trois colonnes mesurent x=1439, largeur 163.

E. Consulter le rapport reste à droite de la traçabilité. Actualiser la collecte et Voir les résultats sont sur la rangée suivante, à droite. Retour au registre est visible sans défilement.

F. Les règles ne citent aucune fixture. Horizon et Chantiers360 passent par le même composant.

## Fichiers

Aucun fichier nouveau dans le produit.

Modifiés :

- `projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx`
- `projects/sfia-studio-next/web/src/components/figma/realization-followup.ts`
- `projects/sfia-studio-next/web/src/components/figma/tokens.css`
- `projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts`
- `projects/sfia-studio-next/construction/delivery-history.md`

Diff : 5 fichiers, 94 insertions, 23 suppressions, depuis `63ee33fc`.

```
git diff --stat 63ee33fcca1349894501edb82e57fe359b163a58..cc9cc9205338a26d98ce76115986834043a0cb08
```

## Tests

- `tests/unit/realization-followup.test.ts` : 7 tests passés.
- Les assertions couvrent l'ordre de la fin, la conservation de l'ancien refus, et le retrait des codes `LIVE_SDK`, `MODEL_composer-2.5`, `WAIT_FAILED` et `LAST_STATUS_running`.
- ESLint des fichiers touchés : aucune alerte nouvelle.
- `tsc --noEmit` : 16 diagnostics historiques, aucun nouveau.
- Build nominal : succès. `git diff --check` : propre.
- CI NOT RUN — BY MANDATE.
- La réserve Playwright ux004 n'est pas rejouée.

## Preuves

Archive : `.tmp-sfia-review/visual-comparison.zip`
SHA-256 : `99f057eabd77a8bcf80d4f78ca1bcebc07f566ccd40cc7600d3e010c95909022`

Viewport 1680×970, DPR 1. Deux captures successives identiques pour Horizon et pour Chantiers360. Le contrôle existant ne signale pas de duplication de colonnes.

Rectangles vérifiés, écart en CSS px :

- paire de panneaux : 1358×718, écart 0
- Situation : 559×130, écart 0
- À retenir : 559×91, écart vertical 1
- activité : 683×191, écart 0
- colonne de statut : 163, même origine sur les trois lignes

L'overlay est le mélange 50 % du cadre Figma 1554:1904 et des colonnes Horizon, tous deux 1358×718. Il sert à voir les écarts de texte produit. Il ne constitue pas un score global.

## Publication

- DEV : `http://127.0.0.1:3100`
- PID : 5919
- BUILD_ID : `yJPhPTLJno2CUfeNyYnuu`
- Mode : `cursor=LIVE github=REAL lane=DEV`
- Route de qualification sur DEV : 404
- RECETTE : PID 68594, port 3200, inchangée
- Schéma 031 inchangé. SDK 1.4.2 inchangé. Version `0.0.0-dev`. NO RELEASE.
- Consultation historique, sans reprise ni actualisation : `http://127.0.0.1:3100/projects/proj_31db2993-dbff-47fb-9f8e-0dc02ac64035?surface=execution&attempt=efx_33074063-69f2-4a12-bbbe-f31074948a46&suivi=1`
- Le rapport, la tentative, le contrat et la décision n'ont pas été relancés.

## Réserves

- F2 est limité aux rectangles mesurés. Pas de conformité globale de l'écran.
- Horizon est une fixture déterministe. DETERMINISTIC PROVEN n'est pas READY FOR REAL.
- Chantiers360 est une consultation historique. Aucune preuve LIVE nouvelle.
- Les huit autres états ne sont pas requalifiés.
- ux004 et les captures non concluantes du cycle A restent des réserves.
- CR-C5-05 reste ouverte.
- Les sections documentaires citées par le contrat, hors des fichiers de code et de la frame Figma, n'ont pas été relues dans ce cycle.
- Le bundle de qualification 3110 précède le correctif de spécificité CSS. La page publiée porte ce correctif et la mesure Chantiers360 le vérifie.

## Verdict

12.17 REALIZATION FOLLOWUP — READY FOR MORRIS DEV VISUAL REVIEW.

LOT 1 NOT ACCEPTED. LOT 2 IN PROGRESS. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. NOT ADOPTED.

La revue visuelle Morris est le prochain gate. Le cycle C n'est pas ouvert.

## Instruction ChatGPT

Consulter ce handoff et le candidat publié `cc9cc9205338a26d98ce76115986834043a0cb08` sur `http://127.0.0.1:3100`. Le comparer à `63ee33fcca1349894501edb82e57fe359b163a58`. Contrôler les corrections de mandat, d'activité, de colonne de statut, d'actions et de retour au registre, ainsi que l'archive `99f057eabd77a8bcf80d4f78ca1bcebc07f566ccd40cc7600d3e010c95909022`. Distinguer cette revue technique de l'acceptation Morris. Appliquer les verdicts d'incomplétude SFIA si une preuve ou une correction manque.
