# Review Pack FULL — ML5 Macro-lot B — Construction corrective DEV

Date : 2026-12-24, 05:46 Europe/Paris (CET).
Cycle : C08 — Delivery / implémentation. Qualification complémentaire : C09.
Profil : Critical. Typologie : RUN — consolidation corrective.
Review Pack : Full. Review Handoff : required / publish-in-cycle.
Autorité : GO Morris de construction corrective du 24/12/2026, après revue indépendante du diagnostic B.

Verdict :

**READY FOR INDEPENDENT REVIEW — MACRO-LOT B — DEV CANDIDATE PUBLISHED AND SERVED — WITH CARRIED RESERVES.**

Ce verdict n’est ni une réception Morris, ni une autorisation RECETTE, ni une autorisation d’intégration sur main.

États : N07 CLOSED WITH CARRIED RESERVES. N08 ACCEPTED WITH CARRIED RESERVES. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Macro-lot C non ouvert.

## 1. Git

| Référence | Valeur |
|---|---|
| Base `origin/main` | `51430bafe96396b793c6362a57f058098d5809cf` |
| Arbre web de main | `601e5a8c49ab6d0ba83453c2a7958a954bab2de9` |
| Branche | `fix/next-ml5-consolidation-b` |
| SHA de construction servi | `3d52157d91c3e5ebb24a4203454147ce657d493e` |
| HEAD final après commit documentaire | `6cdb753122fe4681fe5d0349edf83828371ef49a` |
| Arbre web construction et HEAD final | `74bfaccd34d6825b0425363a5ffecdbe2f9d7213` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-b` |
| Worktree main historique | divergent, non synchronisé |
| Handoff diagnostic B | `f517bd17bef6b42b37eeef6f8252767179422797`, blob `561ccb5a005731bff20ee16cdc3b5577fd9d8964` |
| Handoff intégration A | `24d0c1b849a9fc6fdfc3020ce19a62ca0cc6082f` |

Commits :
- `3d52157d9` `fix(next): restore Nora LIVE allocation, investigation mode, and clarification fidelity`
- `6cdb75312` `docs(next): record the ML5 B DEV candidate and the macro-lot A merge`

Le commit documentaire ne change pas l’arbre web. DEV sert le build du SHA de construction.

Aucun PR, merge, force-push, ni modification de main.

## 2. ENV-01

Verdict préalable : ENV ROUTING COMPLETE.

| Lane | Observation |
|---|---|
| DEV :3100 | Servi depuis le worktree B. Build `iceSesTGjhTZSguZnnqEJ`. SHA source `3d52157d9`. Base effective `sfia_next_dev` :5433. Log : `cursor=LIVE github=REAL lane=DEV`. Laissé disponible. |
| RECETTE :3200 | Inchangée. Build `jSjfPBdOmRG3eTzHw-2J9`. Non redémarrée. |
| CI :5436 | `sfia_studio_next_ci`. `npm run ci:qualify` : 37/37, schéma 033, 2 parcours navigateur CI. |
| E2E | Tests PG mutatifs réécrits vers `sfia_next_e2e` :5433. |

`.env.local` et `node_modules` du worktree B ne sont pas commités. Aucun secret dans ce pack.

## 3. Causes reprises du diagnostic

1. Le schéma LIVE omettait la proposition d’allocation, le mode d’investigation, les questions déterminantes et le travail restant, alors que les instructions Nora les demandaient.
2. Les clarifications étaient converties en questions DETERMINANT. Une réponse simple laissait le travail ouvert, tandis que l’interface lisait seulement les points du Journal.
3. Les deux preuves d’allocation étaient dégradées : fixture de reprise sans `resources` ; fixture PG qui répondait à la sonde d’attachement par une qualification.
4. ATLAS-005 : écart historique de restitution. Le payload fournisseur du 16/12 n’est pas récupérable. Les données RECETTE n’ont pas été copiées vers DEV.

## 4. Corrections

Fichiers modifiés :
- `web/src/domains/conversation/semantic-qualification.ts` — le schéma LIVE ne retire plus `proposedCognitiveModel`, `proposedCognitiveEffort`, `investigationMode`, `determiningQuestions`, `remainingWorkItems`. `visualComposition` et les champs serveur restent omis. Le schéma LIVE n’est pas remplacé par le schéma générique.
- `web/src/domains/conversation/nora-adapter.ts` — instructions alignées : le Runner tient la boucle d’outils ; un nouveau segment suit seulement un changement d’allocation admis ; l’importance des questions est déclarée par Nora ; la restitution suit la couverture attestée.
- `web/src/domains/conversation/run-nora-cognitive-turn.ts` — une clarification seule devient USEFUL, pas DETERMINANT.
- `web/src/domains/preparation/project-context.ts`, `web/src/app/api/projects/[projectId]/route.ts`, `web/src/app/projects/[projectId]/page.tsx` — questions cognitives ouvertes projetées à part des points du Journal.
- tests d’allocation et nouveau `tests/unit/ml5-b-live-cognitive-contract.test.ts`.
- documentation : roadmap, dossier de qualification, README Atlas, delivery history, conception de conduite, contrat d’efficience.

`continueWork = workContinues && admittedChange` n’a pas été modifié. Aucun changement de modèle initial, de budget, de schéma SQL, ni de politique d’admission.

## 5. Tests

Avant correction, sur main :
- `ml5-luna-first-allocation.test.ts` : échec `resources` absent.
- `cognitive-path-allocation.pg.test.ts` : `UNKNOWN` / `PROVIDER_SCHEMA_OR_OUTPUT`. Cause établie : la première réponse substituée était une qualification, alors que le produit commence par la sonde `AttachmentDecisionSchema`. La restauration des champs d’allocation ne suffisait pas.

Après correction :
- allocation unitaire 9/9 ;
- allocation PG PASS : premier tour Luna, second tour Terra demandé ;
- contrat LIVE B 4/4, dont passage Agents SDK des champs restaurés ;
- délégation, refus, annulation, continuation, terminalité : PASS ;
- titres métier A ciblés : 12/12 ;
- CI locale canonique : 37/37, schéma 033, navigateur CI 2/2.

Échec historique reproduit sur l’arbre web de main, non introduit par B : `ml5-c18-cognitive-output.test.ts` « takes productionInstruction from a D7 qualification ». Non neutralisé.
Échecs A conservés, non rejoués exhaustivement ici : six échecs d’intégration, quatre révocations C4, Playwright ATLAS-007 non vert.

## 6. LIVE DEV

Build `iceSesTGjhTZSguZnnqEJ`, SHA `3d52157d9`, mode `openai-agents-sdk-live`.

| Scénario | Tour | Résultat | Preuve |
|---|---|---|---|
| S1 demande simple | `tcmd_1e31a15a-5885-4421-80e9-0cbd08afd8c5` | Nora n’a pas restitué le nom pourtant affiché. Elle a déclaré `investigationMode=TARGETED`, une question déterminante, et proposé Luna low. | LIVE, réserve |
| S2 reprise | `tcmd_2654c47c-9c96-4e01-97c9-53c4bf7e7486` | Nom restitué, 0 outil, question `project-name` ANSWERED, travail COMPLETE. Segment cognitif demandé en Luna low après admission de la proposition précédente. | LIVE |
| S3/S4 consultation | `tcmd_ffbd2857-b3c7-449d-a8c3-94c9c075fefe` | Lecture V2 COMPLETE, 2140 caractères. Restitution RM-02 / REC-03 et 34 lignes inchangées. Aucune nouvelle révision. Pas d’affirmation d’indisponibilité. | LIVE DEV, pas un rejeu Atlas RECETTE |
| S5 clarification | rechargement Adaptive S1 | Questions cognitives visibles, distinctes de « Points à clarifier ». La question répondue n’est plus ouverte. Les questions historiques du diagnostic restent visibles. | navigateur |
| S6 délégation | non observée | Aucun spécialiste imposé. | non exercé |

Proposition, admission, demandé, appliqué :
- S1 a journalisé `allocation.proposal` Luna low. Le travail est resté Luna medium pendant l’attente Pilote.
- S2 a demandé Luna low au fournisseur. `model_applied=UNVERIFIED`.
- Le tour StockTrack a demandé Terra parce que le travail repris `cgw_675893c3-43b5-4214-b2e7-1adf945855b8` tenait déjà Terra. Ce n’est pas une nouvelle proposition de ce tour.

## 7. Matrice

| Exigence | Écart initial | Cause | Correction | Test | Preuve | Résultat | Limite | Réserve | Décision |
|---|---|---|---|---|---|---|---|---|---|
| B.1 allocation LIVE | propositions jamais reçues | schéma LIVE omettait les champs | champs restaurés | contrat B + PG allocation | LIVE S1/S2 | proposition, admission et demande observées | appliqué non attesté | C | revue |
| B.2 mode et continuation | mode absent ; instruction promettait un segment | omission LIVE ; instruction non alignée | mode restauré ; instruction alignée | tests continuation | LIVE TARGETED persisté | mode rétabli | CONTINUE naturel non rejoué | oui | revue |
| B.3 clarifications | clarifications bloquantes et invisibles | mapping DETERMINANT ; UI Journal seulement | USEFUL par défaut ; projection cognitive | test B | navigateur | questions visibles et distinctes | questions historiques du diagnostic restent ouvertes | oui | revue |
| B.4 restitution | ATLAS-005 historique | restitution non fidèle ; payload brut absent | instruction de restitution attestée | LIVE StockTrack | lecture COMPLETE restituée | écart historique non rejoué sur Atlas | réserve ATLAS-005 | revue |
| B.5 preuves | deux tests d’allocation en échec | fixture non représentative | fixtures corrigées sans affaiblir les assertions | rejeu PASS | déterministe | preuves rétablies | C18 préexistant | oui | revue |
| B.6 docs | A encore décrit comme non mergé | retard documentaire | checkpoints courants | lecture | Git | A mergé, B candidat DEV | B non réceptionné | non | revue |

## 8. Réserves

- S1 n’a pas restitué le nom de projet visible.
- `modelApplied` reste UNVERIFIED.
- ATLAS-005 non rejouée sur les données RECETTE.
- ATLAS-018 non rejouée.
- Délégation LIVE non observée.
- Test C18 `productionInstruction` déjà en échec sur main.
- Le tour de consultation a produit un `documentProposal` dans la qualification, sans conservation ni nouvelle révision.

## 9. Décision attendue

Revue indépendante ChatGPT, puis décision Morris sur une éventuelle mise à disposition RECETTE. Aucune réception B dans ce cycle.

## 10. Instruction ChatGPT

Consulter `sfia/review-handoff` et `sfia-review-handoff/latest-chatgpt-review.md`. Examiner le candidat `fix/next-ml5-consolidation-b`, son diff avec main, le code et les tests. Si le handoff est incomplet : `REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING`. Si le canonique distant n’est pas à jour : `REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED`.
