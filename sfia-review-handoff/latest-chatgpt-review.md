# SFIA Studio Next — Parcours cognitif intégré

Cycle 08 — Delivery / Critical — EVOL
Date : 2026-12-04 11:25 CET
Delivery : DELIV-2026-12-04-STUDIO-NEXT-COGNITIVE-PATH-CONVERGENCE

HEAD produit : be1faaaa39576468d0f937d38c80ebb9b687c902
Branche : fix/next-cognitive-investigation-efficiency
Main et base : d0544f44d8d9676dbe04682948f6daf90ec3a6a7
Snapshot précédent : 43322b12c787556b8b961947750b9ad412789ffd
Snapshot : c52365353e521269a034c6d81979f1145de5fdbc
Arbre : 17db831a1542f529076167f59073f17b0c8cc88c
Arbre web : 5d080f6c68be1f6c9702865a6708e74c0b8f4d1f
Build compilé, non démarré : Wb8JrmiDOuptFocKB8b3Q
SDK : @openai/agents 0.21.0
Version : 0.0.0-dev — NO RELEASE — NOT ADOPTED
DEV servi : PID 6952, 127.0.0.1:3100, inchangé
RECETTE : PID 96312, 127.0.0.1:3200, inchangée
Base de preuve : sfia_next_e2e, port 5433
Aucun appel facturable. Aucun commit produit.

Verdict proposé : READY WITH RESERVES

La cible technique du parcours est assez cohérente pour envisager la qualification cognitive intégrée, sous GO distinct. Elle n'est pas qualifiée. Elle n'est pas adoptée.

## Git

Remote `mcleland147/sfia-workspace`. Revue de départ `43322b12` et handoff `11d0cccf`. Travaux locaux préservés. Aucun reset, stash, merge ni push produit.

## Parcours traversé

`postUserMessageAndNora` → `runNoraCognitiveTurn` → `generateNoraReply` → Runner SDK → outils réels ou spécialiste → persistance PostgreSQL → restitution du message → rejeu de la même clé sans nouveau fournisseur.

Le probe qualifie le rattachement. S'il est réutilisable, le conducteur ne rappelle pas le fournisseur. S'il poursuit un travail qui a déjà des acquis, l'invocation suivante demande la ressource admise pour ce travail.

## Modification de conduite

`continueToOpenDiscoveredWeb` retourne désormais toujours faux. Une URL découverte ne crée plus de travail et ne masque plus un échec de qualification. La consigne de continuation ne demande plus d'ouvrir toute URL découverte ni de poser CONTINUE parce qu'un périmètre est incomplet.

Conservé : bail, enveloppe 1M / 2M, 120 segments, réserve de restitution du conducteur quand un segment demande explicitement à continuer et que l'enveloppe s'arrête, état terminal, probe d'attachement. `semanticContinueWork` n'a pas d'appelant dans le chemin nominal ; les tests historiques le décrivent encore. Il n'a pas été retiré dans ce cycle.

Le bornage Git du spécialiste refuse une ref qui n'est pas dans le jeton de mission (`repo:path@ref`). Les jetons proposés par Nora ne sont pas des droits.

## Preuves

Commande, depuis `projects/sfia-studio-next/web`, transport substitué, base isolée :

`vitest run` sur `cognitive-delegation.test.ts`, `ml5-cognitive-envelope-and-continuity.test.ts`, `ml5-web-initial-qualification-continuity.test.ts`, `cognitive-path-delegation.pg.test.ts`, `cognitive-path-allocation.pg.test.ts`, `cognitive-path-web.pg.test.ts`, `cognitive-path-refusal.pg.test.ts`.

Résultat observé : 7 fichiers, 28 tests, tous passés. Durée 7,4 s. 11:22 CET.

| Critère | Résultat | Preuve |
|---|---|---|
| AC-01 parcours réel | PASS | `cognitive-path-delegation.pg.test.ts` : message, admission, Runner, message persisté |
| AC-02 délégation intégrée | PASS | même test : Terra medium dans la requête enfant, Luna pour le parent, synthèse persistée, travail non RUNNING |
| AC-03 allocation effective | PASS | `cognitive-path-allocation.pg.test.ts` : second tour, `model_requested` gpt-6.1-terra. Le premier tour reste Luna. Pas de changement au milieu du Runner |
| AC-04 responsabilités | PARTIAL | Nora choisit l'outil dans le scénario scripté. Studio admet et refuse. Le script ne prouve pas une décision autonome du modèle |
| AC-05 simplification | PASS | URL découverte sans reconduction. Conducteur, bail et restitution conservés. `semanticContinueWork` encore présent, sans appelant nominal |
| AC-06 ressources | PARTIAL | le travail persisté a des jetons d'entrée strictement positifs. Pas de preuve séparée d'absence de double comptage parent/enfant/web sur un même total |
| AC-07 WEB | PASS | `cognitive-path-web.pg.test.ts` : recherche scriptée, ouverture hors découverte, restitution honnête, 3 réponses, rejeu de la même clé sans nouvel appel. Le web du spécialiste reste exclu. Cause LIVE du 04/12 non établie |
| AC-08 continuité | PASS | même clé de tour : le nombre de réponses fournisseur ne bouge pas |
| AC-09 autorités | PARTIAL | identité, révision et statut du travail relus en base. Aucun effet D4. D7 non rejoué dans ce cycle |
| AC-10 refus | PASS | `cognitive-path-refusal.pg.test.ts` : Terra high absent des requêtes, réponse du parent persistée. Annulation d'un enfant déjà émis : non rejouée |
| AC-11 identité | PASS | build `Wb8JrmiDOuptFocKB8b3Q` compilé et non démarré. Ce n'est pas le runtime servi |
| AC-12 documentation | PASS | roadmap, suivi §18, conducteur, allocation, conception, delivery-history, registre, dossier |

## Réserves qui restent avant la qualification intégrée

- Aucune émission LIVE de la délégation, de l'allocation ou du web combiné.
- La cause de l'ouverture de page du matin n'est pas établie.
- Les réponses sont scriptées : elles prouvent le câblage, pas la qualité cognitive.
- Le journal d'activité a compté 0 appel d'outil sur la délégation, alors que la requête enfant a bien eu lieu.
- Le probe d'attachement reste une génération avant la poursuite.
- D7 intégré, restitution sous contrainte en navigateur et FinOps CT-10/11 ne sont pas clos.

Ces réserves sont des réserves de preuve LIVE ou de périmètre différé. Elles ne sont pas un défaut de câblage du parcours substitué.

## Instruction ChatGPT

Lire `sfia/review-handoff`, fichier `sfia-review-handoff/latest-chatgpt-review.md`, et `sfia/next-dev-review` au commit `c52365353e521269a034c6d81979f1145de5fdbc`. Comparer à `43322b12`. Les quatre tests de parcours sont sous `projects/sfia-studio-next/web/tests/integration/cognitive-path-*.pg.test.ts`. Le code ne remplace pas les 28 tests observés. Ne pas déclarer d'adoption ni de clôture ML5. Dire si la cible est assez complète pour une qualification cognitive intégrée sous GO Morris.
