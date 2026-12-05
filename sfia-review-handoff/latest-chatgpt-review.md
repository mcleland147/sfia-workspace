# Review Pack FULL — SFIA Studio Next

Date : 2026-12-05 19:54 CET
Cycle : correction bornée du lot qualité éditoriale
Profil : Critical
Macro-lot : qualité éditoriale et contextualisation du Journal et de la restitution Nora
Aucun nouveau macro-lot.

## Mandat Morris

Corriger les trois écarts fonctionnels relevés par la revue ChatGPT du candidat `84c668803efcda4fe455e7a90dc91da15eb9ed40` :

- F01 — une motivation proposée par Nora ne devient pas une provenance humaine observée par la seule présence du champ.
- F02 — plusieurs effets réussis ne sont plus tous annoncés comme des arbitrages enregistrés.
- F03 — une équivalence ne peut plus être annoncée comme une révision qui n'a pas eu lieu.

Hors mandat, non traité : backfill, réécriture des décisions existantes, nettoyage DEV, migration, nouveau moteur, refonte des activités, budget de consultation, dettes de transition, N04, RECETTE, PR, merge, release, STABLE, ADOPTED.

## Git Truth Check

Worktree produit : `/Users/morris/Projects/sfia-wt-next-structured-output-20261205`
Branche : `fix/next-structured-output-isolation`
Avant correction : HEAD local et `origin` = `84c668803efcda4fe455e7a90dc91da15eb9ed40`
Parent de ce candidat : `36c38192b5bd88fe0faddc01dccf8b44ec1fa1b9`
`origin/main` : `c767ec60d52e0dedc6943fc278eb8dc25150f9cb`
Arbre de travail propre avant modification. Aucun reset, rebase ou force push.

Candidat publié :

- SHA : `7c67913e2a2d6498eb879c64e79d38bf7b2190ab`
- Parent : `84c668803efcda4fe455e7a90dc91da15eb9ed40`
- Arbre dépôt : `58749d6cbde378541aa1700c0dfe96cec7c07bc2`
- Arbre `projects/sfia-studio-next` : `82679316dac43f7e4bff1e60e71b73d35b8889ae`
- Arbre `web` : `f5996674e4be94aff60336c7cfa6bb9ba441322a`
- Arbre `web/src` : `496e1f99b5300ddc870e9f372047dc9cd7d8ea1a`
- Push fast-forward : `84c66880..7c67913e` sur `fix/next-structured-output-isolation`
- Distant vérifié égal au HEAD local
- Arbre de travail final propre

Commit : https://github.com/mcleland147/sfia-workspace/commit/7c67913e2a2d6498eb879c64e79d38bf7b2190ab
Diff : https://github.com/mcleland147/sfia-workspace/compare/84c668803efcda4fe455e7a90dc91da15eb9ed40...7c67913e2a2d6498eb879c64e79d38bf7b2190ab

15 fichiers, +613 / −73. Aucun fichier créé. `ProjectJournal.tsx` et `journal.ts` n'ont pas été modifiés : le Journal affiche déjà le corps d'explication, et l'écriture durable reste l'écriture existante.

## Sources lues

Méthode et gouvernance déjà cadrées par le mandat. Constats confirmés dans le code de `84c66880` avant correction :

- `conversation/service.ts` posait `epistemic=observed` et `contributionKind=pilot_confirmation` dès qu'`expressedMotivation` était non vide.
- `journal-editorial-quality.pg.test.ts` écrivait cette provenance avec `sourceId=msg_absent_editorial`, sans message créé.
- `pilotage-effect-restitution.ts` regroupait tous les effets `APPLIED` sous « J'ai enregistré N arbitrages ».
- Le texte affiché venait de `pilotageBinding.statement`.
- `capitalizeAcquis` retournait `AVAILABLE` sur une cible `CURRENT` du même Pilote et de la même préparation avant de traiter `supersedesAcquisId`.
- L'appelant annonçait alors `SUPERSEDES:` pour tout `AVAILABLE` accompagné d'un identifiant de révision.

## F01 — motivation et intégrité épistémique

`qualifyDecisionEditorial` distingue trois issues :

1. Motivation attribuée au Pilote. Chaque extrait cité, d'au moins douze caractères, est présent dans le message persisté, et le tour a un identifiant de message USER. La formulation finale peut reformuler l'extrait. L'inclusion ne prouve pas que l'interprétation est juste.
2. Lecture de Nora. Une motivation proposée sans extrait recevable est conservée dans l'analyse, sous « Lecture de Nora, distincte de l'arbitrage du Pilote ».
3. Motivation non établie. Ni motivation attribuée, ni analyse.

La provenance humaine n'est écrite que dans le premier cas : `sourceKind=message`, `sourceId` du message du tour, `pilot_confirmation`, `observed`. Sinon : `sourceKind=nora`, `nora_analysis`, `hypothesized`. Aucun identifiant de message absent n'est fabriqué.

Une `decisionPresentation` sans titre ou résumé utilisable, ou dont les champs ne sont pas des chaînes, est retirée avant la validation. Le reste de la qualification demeure. L'écriture de l'explication reste dans un `try/catch` après la décision : un échec éditorial ne défait pas l'acte D6.

Aucun marqueur lexical, aucun dictionnaire, aucun second appel fournisseur.

Limite assumée : `appendDecisionExplanationRevision` reste un écrivain. Le contrôle est sur le chemin conversationnel qui l'appelle. Un appel interne préconstruit peut encore fournir une provenance. Le test PostgreSQL ne s'en sert plus comme preuve.

## F02 — restitution des effets mixtes

`composePilotageEffectRestitution` ne regroupe que des `RECORD_DECISION` consécutifs et réussis. Une proposition, une rétention, une révision, une ouverture, une clôture ou une transition appliquée conserve sa phrase propre. `REVISE_DECISION` dit « La décision a été révisée ». Les statuts `ALREADY_APPLIED`, `REJECTED`, `NOT_EXECUTED`, `CONFLICT` et `UNKNOWN` restent après les réussites et ne sont pas absorbés.

`displayedStatement` préfère `officialStatement`, relu sur `human_decisions` pour le projet et le Pilote du tour. La formulation portée par la qualification n'est affichée comme énoncé enregistré que si cette relecture est vide.

Les activités restent une ligne par effet, via `pilotageEffectActivityFacts`. Le moteur d'activité n'est pas refondu.

## F03 — équivalence des acquis

`maybeCapitalizeFromExchange` refuse avant écriture toute combinaison `EQUIVALENT` avec `supersedesAcquisId`, `REVISION` avec `equivalentAcquisId`, ou les deux identifiants ensemble. Motif : `EQUIVALENCE_AND_REVISION`. Aucune annonce `SUPERSEDES`.

`capitalizeAcquis` :

- cible absente, autre préparation, autre Pilote ou non `CURRENT` : `EQUIVALENT_TARGET_UNUSABLE`, aucune nouvelle ligne ;
- sujet demandé différent du sujet courant : `EQUIVALENT_SUBJECT_MISMATCH` ;
- nature demandée différente : `EQUIVALENT_KIND_DIFFERS` ;
- équivalence valide : la ligne existante reste, l'énoncé n'est pas remplacé, `revised=false`, et un `sourceId` nouveau est ajouté à `relatedMessageIds` ;
- doublon textuel exact alors qu'une autre cible devrait être révisée : `REVISION_NOT_PERFORMED`.

`SUPERSEDES:` n'est émis que si le retour porte `revised=true`, c'est-à-dire après le remplacement propriétaire. Une relation de complément ou de contradiction n'emprunte pas le raccourci d'équivalence. Aucune fusion par similarité, aucune suppression d'historique.

## Preuves exécutées

PostgreSQL `sfia_next_e2e` uniquement. RECETTE et `sfia_next_dev` non utilisés par les tests.

- `journal-editorial-quality.pg.test.ts` : 5 tests. Message USER réellement inséré. Attribution humaine seulement avec extrait présent. Lecture de Nora sans confirmation Pilote. Équivalence sans seconde ligne et avec source additionnelle. Combinaison équivalence et révision en échec, ligne `CURRENT` conservée, pas de `SUPERSEDES`. Cible absente, nature différente et sujet différent refusés.
- `journal-decision-editorial.test.ts` : 7 tests. Présentation vide retirée, énoncé de décision conservé, qualification encore valide.
- `editorial-restitution-markdown.test.ts` : 7 tests. Deux décisions groupées et refus visible. Proposition, rétention, révision et non-exécution distinctes. L'énoncé officiel prime sur la formulation proposée. `ALREADY_APPLIED` et clôture distincts.
- Régression : `mp09-pilotage-multi-restitution` 12, `ensemble07` 8, `human-decision-formalization` 9, `structured-output-isolation` 21, `knowledge-semantic-consistency` 5, `journal-d4-revisions` 19. Tous passés.
- `tsc --noEmit` : 39 erreurs, toutes dans `tests/`, aucune dans `src`. Référence historique inchangée.
- `next build` réussi. Build servi : `aSNBE7hJ8uxFilQRelKpa`. Le chunk serveur compilé exporte `qualifyDecisionEditorial`.

## Preuves non exécutées

Aucun tour LIVE auprès du fournisseur. Aucun parcours DEV-01, DEV-02, DEV-03 ou DEV-04 rejoué à la place de Morris. Aucune qualification REAL Git, Cursor ou dispatch. La compréhension sémantique de Nora sur un message naturel reste à observer dans DEV.

## Réserves

- Un extrait présent autorise l'attribution. Il ne démontre pas que la reformulation est fidèle. Risque résiduel E01/E02 déjà accepté, non rouvert par un détecteur lexical.
- Les explications déjà écrites sur `84c66880` ne sont pas migrées. Leur prose historique reste celle qui a été stockée.
- L'écrivain d'explication, appelé hors du chemin conversationnel avec une provenance déjà construite, ne revérifie pas le message.
- 39 erreurs TypeScript historiques. Données de qualification DEV conservées. Dettes de transition non traitées.

Aucune de ces réserves n'est un échec technique observé de F01, F02 ou F03.

## Manifeste DEV

- URL : http://127.0.0.1:3100
- SHA : `7c67913e2a2d6498eb879c64e79d38bf7b2190ab`
- Build : `aSNBE7hJ8uxFilQRelKpa`
- PID : 23964
- Login : HTTP 200
- Journal de démarrage : lane DEV
- PostgreSQL : 127.0.0.1:5433, base `sfia_next_dev`, rôle `sfia_next_dev`
- Colonne `human_decisions.human_expression_anchor` présente
- Documents : `/Users/morris/.config/sfia-studio-next/dev/documents`
- CWD du processus : worktree du candidat, `projects/sfia-studio-next/web`
- Version technique : `0.0.0-dev`
- Version produit, STABLE, candidate : NOT AVAILABLE
- NO RELEASE

Rollback préparé avant remplacement, sans écraser les rollbacks antérieurs :

- `/tmp/sfia-dev-rollback-84c66880-next`
- BUILD_ID `wC5F_JWFUlM2LN-lNVpHr`

## RECETTE

Inchangée.

- URL : http://127.0.0.1:3200
- PID : 19349
- Login : HTTP 200
- CWD : `/Users/morris/Projects/sfia-wt-next-recette-2fcf4c71/projects/sfia-studio-next/web`
- PostgreSQL : 127.0.0.1:5434, base et rôle `sfia_next_recette_ml4`
- `human_expression_anchor` absente (0 colonne)
- Aucune écriture, aucune migration

## Scénarios Morris

À exécuter dans DEV sur de nouveaux actes. Ne pas réécrire les décisions déjà présentes.

1. Énoncer un arbitrage et sa raison dans le message. Attendu : décision officielle intacte, « Motivation exprimée par le Pilote », provenance du message.
2. Laisser Nora proposer une raison absente du message. Attendu : « Lecture de Nora », pas une motivation du Pilote.
3. Enregistrer un arbitrage sans raison établie. Attendu : « La motivation de cet arbitrage n'est pas établie. »
4. Deux décisions ordinaires réussies. Attendu : une annonce groupée, les deux énoncés enregistrés.
5. Une décision avec une proposition ou une rétention, et un cas avec un refus dans le même tour. Attendu : chaque nature reste nommée, le refus reste visible.
6. Une connaissance équivalente à une ligne existante. Attendu : pas de doublon, pas d'annonce de révision, énoncé initial conservé.
7. Retests proportionnés DEV-01 et DEV-02, puis reprise de DEV-03 et DEV-04. Le verdict de ces parcours n'est pas anticipé.

## Verdict

JOURNAL EDITORIAL QUALITY — BOUNDED INTEGRITY AND RESTITUTION CORRECTIONS IMPLEMENTED — AUTHORITY GATES PRESERVED — DEV DELIVERED — FULL SOURCE PUBLISHED AND REMOTE VERIFIED — READY FOR CHATGPT REVIEW AND MORRIS DEV QUALIFICATION — WITH RESERVES

R5 IN PROGRESS. ML5 OPEN. DEV RECEPTION NOT PRONOUNCED. N04-01 BLOCKED PENDING RECEPTION. NO RELEASE. NOT ADOPTED.

STOP avant réception DEV.

## Instruction ChatGPT

Avant conclusion, consulter :

1. `7c67913e2a2d6498eb879c64e79d38bf7b2190ab` sur `fix/next-structured-output-isolation`
2. le diff depuis `84c668803efcda4fe455e7a90dc91da15eb9ed40`
3. `sfia-review-handoff/latest-chatgpt-review.md` sur `sfia/review-handoff`

Vérifier la concordance du SHA distant, du build `aSNBE7hJ8uxFilQRelKpa` et du runtime 3100. Lire les trois corrections dans les sources, y compris les fichiers non reproduits ici. Distinguer la conformité de ce handoff, l'accessibilité des sources, la revue technique, et la qualification fonctionnelle qui reste à Morris.
