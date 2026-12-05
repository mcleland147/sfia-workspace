# Review Pack FULL — SFIA Studio Next

Date : 2026-12-06 00:18 CET
Cycle : 8 — Delivery / implémentation
Profil : Critical
Typologie : EVOL
Objectif : exclusivité cognitive de Nora et neutralité linguistique de Studio

## Mandat

Le Pilote décide. Nora comprend, qualifie et orchestre. Studio contrôle les contrats applicatifs, exécute et persiste. Les mécanismes d'interprétation du langage naturel du Pilote sont supprimés, y compris les stubs, et non seulement désactivés.

Base documentaire : `89e6f207c75fc542143f78510e0cadcb63003e14`.
Aucun PR, merge, RECETTE, STABLE, REAL produit, ni ADOPTED.

## Local Git Truth Check

Worktree : `/Users/morris/Projects/sfia-wt-next-structured-output-20261205`
Remote : `mcleland147/sfia-workspace`
Branche : `fix/next-structured-output-isolation`
Avant construction, HEAD local `7c67913e`, worktree propre. Après fetch, origin `89e6f207`, 9 commits ahead / 0 behind de `origin/main` `c767ec60`. Fast-forward limité aux six fichiers documentaires. Aucun reset, rebase ni force push.

Candidat servi :

- SHA : `76f6095b3f059bc6b54411a007c2542633eb1302`
- Parent immédiat : `bc8aad187627e1b4d91bc1d51953d65277e48ecd`
- Parent du lot : `89e6f207c75fc542143f78510e0cadcb63003e14`
- Le second commit ne change qu'un `let` en `const` exigé par le build.
- Arbre dépôt : `13effc6f58cb66475ce213badce3ca3a2e7d1b12`
- Arbre Next : `e4463f7eb29dc7b71c8fa5e5e5928bf86360c5d5`
- Arbre web : `734657d7de2164f1099632276174b9aba3dcadad`
- Arbre web/src : `1d76618aab0f6ad0cb793d258f1b3597fccca53b`
- Push fast-forward vérifié. Arbre de travail propre.

Commit : https://github.com/mcleland147/sfia-workspace/commit/76f6095b3f059bc6b54411a007c2542633eb1302
Diff depuis la base documentaire : https://github.com/mcleland147/sfia-workspace/compare/89e6f207c75fc542143f78510e0cadcb63003e14...76f6095b3f059bc6b54411a007c2542633eb1302

## Sources consultées

Contrat `architecture-technique/nora/cartographie-et-contrat-neutralite-linguistique-studio.md` sections 1 à 7, décision Morris du 05/12, SEF, roadmap, ENV-01, product versioning, conducteur, contrat Journal. Le code local a été confronté aux chemins cités avant modification.

## Mécanismes supprimés

| Mécanisme | Chemin initial | Traitement |
|---|---|---|
| Extraits obligatoires, longueur minimale, présence dans le message | `pilotage/human-act-admission.ts` | Supprimés. La posture structurée et la version du référent restent. L'ancre conserve le message, l'intention et le référent résolu, avec `fragments: []`. |
| `refuseUnanchoredHumanActs` | `semantic-qualification.ts` | Remplacé par `refuseUnestablishedHumanActs`, sans lecture du message. |
| Choix automatique de l'unique trajectoire proposée | `pilotage/service.ts`, `durable-target-resolve.ts` | `resolveUniqueProposedTrajectory` supprimé. `RETAIN_TRAJECTORY` sans `referentId` est refusé. |
| `supportFragments` et le test de sous-chaîne | `journal-editorial.ts`, schéma de qualification | Supprimés. La catégorie vient de Nora : motivation exprimée, analyse, ou absence. |
| Refus, verbes, chemins et branches lus dans la phrase | `conversation-publication-mandate-guards.ts` | Le fichier ne compare plus que le chemin et la branche qualifiés au plan. |
| Refus, hypothèse, condition et numéros de PR lus dans la phrase | `conversation-merge-authority.ts` | Supprimés du chemin d'admission. La PR et le dépôt viennent des paramètres. `OPEN`, `UNVERIFIABLE` et `SATISFIED` bloquent toujours. |
| Signal « à la racine » et extracteurs de chemin | `mission-continuity.ts` | Un chemin absent reste absent. |
| Stubs `qualifyPilotageIntent`, `qualifyThreadTurn`, `looksLikeIndependentDialogue`, `qualifyDocumentAct`, `detectsTechnicalContractIntent`, `extractProposedProjectName` | fichiers nommés | Supprimés, ainsi que les tests qui exigeaient leur maintien. |
| Score lexical de rattachement de travail | `run-nora-cognitive-turn.ts` | Le parent n'est repris que si Nora a désigné un identifiant existant. |
| Confrontation message / décision dans le contexte | `pilotage/nora-context.ts` | Retirée. Les trajectoires proposées et retenue, le cycle, les restrictions et les décisions sont exposés comme faits. |

## Contrôles conservés

Posture absente, hypothèse, question, condition ou ambiguïté : aucun effet. Référent étranger, inconnu, périmé ou d'un mauvais type : aucun effet. Levée de restriction, révocation fondatrice et retrait de méthode sous restriction : geste explicite inchangé. Publication : qualification `wantsPublish`, plan, inspection, empreinte, corrélation, statut `PREPARED`. Merge : qualification distincte, numéro de PR, dépôt, condition structurée non prouvée, tentative et concurrence. Une condition `SATISFIED` déclarée par Nora ne crée pas de preuve. Énoncé D6, idempotence, ownership et schéma 032 inchangés.

## R01 et R02

R01 : `DecisionPresentationSchema` est le contrat unique. Une présentation qui échoue ce schéma, y compris une taille, un type ou un champ imprévu, est retirée avant la validation du tour. Le test unitaire couvre un titre vide ; la décision qualifiée reste.

R02 : `retainAdditionalProvenance` s'exécute dans une transaction. Si un fence de tour est fourni et perdu, le résultat est `TURN_OWNERSHIP_LOST`, sur l'équivalence désignée et sur le doublon exact. Aucun faux `SUPERSEDES`.

## Preuves exécutées

PostgreSQL `sfia_next_e2e` uniquement.

- Admission, référents, rétention de la trajectoire A, refus d'une cible étrangère ou non désignée : `human-act-sensitive-referent.pg.test.ts`, 10 tests.
- Motivation, équivalence, révision : `journal-editorial-quality.pg.test.ts`, 5 tests.
- Merge sans lecture de phrase, PR exacte, condition ouverte : `conversation-merge-security.pg.test.ts`, 5 tests.
- Cohérence de connaissance : 5 tests.
- Unités d'admission, Journal, restitution, plan de publication, merge structuré, document, mission : passées.

`tsc --noEmit` : 39 erreurs historiques dans `tests/`, plus une erreur nouvelle corrigée dans le test de plan (`steps` requis). Aucune erreur dans `src/` au dernier contrôle avant le `const`. `next build` réussi après ce correctif.

## Preuves non exécutées

Aucun tour LIVE. DEV-01, DEV-02, DEV-03C et DEV-04 ne sont pas rejoués. Aucun effet GitHub, merge ou dispatch REAL du produit.

## Réserves

- `findMessageDecisionConfrontations` et `buildLevelAClarification` existent encore. Le contexte de production ne produit plus de signaux à partir du message. L'adaptateur de fixture peut encore les afficher si un signal lui est fourni. Les tests unitaires B13 exercent encore le module.
- `selectOpenPointsForReactivation` classe encore des candidats par recouvrement lexical pour les présenter à Nora. Il ne mute pas le point. Le libellé de contexte est devenu `POINT_OUVERT_CANDIDAT`.
- `qualifyCognitiveProfile` ignore le texte et rend un budget par défaut. Ce n'est pas une lecture d'intention.
- Deux assertions de source préexistantes restent rouges : `statusForOwnedProject` sur la page portefeuille, et `resolveLiftRestrictionTarget` dans `conversation-authority.ts`. Ces fichiers n'ont pas été modifiés pour ces assertions. La levée conversationnelle reste refusée par `EXPLICIT_PROTECTION_CLARIFICATION`.
- La justesse sémantique de Nora n'est pas prouvée. C'est le risque accepté par Morris.

## Manifeste DEV

- URL : http://127.0.0.1:3100
- SHA : `76f6095b3f059bc6b54411a007c2542633eb1302`
- Build : `g16qJfNSizYkLdNnRvSDI`
- PID : 7780
- Login : HTTP 200
- CWD : worktree du candidat, `projects/sfia-studio-next/web`
- PostgreSQL : 127.0.0.1:5433, base et rôle `sfia_next_dev`, colonne d'ancrage présente
- Documents : `/Users/morris/.config/sfia-studio-next/dev/documents`
- Version technique : `0.0.0-dev`
- NO RELEASE

Rollback : `/tmp/sfia-dev-rollback-7c67913e-next`, build `aSNBE7hJ8uxFilQRelKpa`.

## RECETTE

Inchangée. PID 19349, login 200, worktree `2fcf4c71`, PostgreSQL 5434 / `sfia_next_recette_ml4`, colonne d'ancrage absente.

## Scénarios Morris

Sur de nouveaux actes, dans DEV :

1. Retenir une trajectoire désignée et ouvrir seulement le cycle demandé, dans le même échange.
2. Vérifier qu'une rétention seule n'ouvre pas de cycle.
3. Distinguer motivation exprimée, lecture de Nora et motivation non établie.
4. Retests proportionnés DEV-01 et DEV-02, puis DEV-03C, puis DEV-04.

Ces parcours ne sont pas exécutés ici.

## Verdict

READY FOR CHATGPT TECHNICAL REVIEW WITH RESERVES

Les réserves portent sur des aides lexicales encore présentes hors du chemin d'admission, et sur l'absence de qualification cognitive LIVE. Les gates d'autorité exercés sont conservés. Ce verdict n'est pas une réception DEV.

R5 IN PROGRESS. ML5 OPEN. DEV RECEPTION NOT PRONOUNCED. N04-01 BLOCKED PENDING RECEPTION. NO RELEASE. NOT ADOPTED.

STOP avant réception DEV.

## Instruction ChatGPT

Avant de répondre à Morris, lire :

1. `76f6095b3f059bc6b54411a007c2542633eb1302` sur `fix/next-structured-output-isolation`
2. le diff depuis `89e6f207c75fc542143f78510e0cadcb63003e14`
3. `sfia-review-handoff/latest-chatgpt-review.md` sur `sfia/review-handoff`

Vérifier la concordance du SHA, du build `g16qJfNSizYkLdNnRvSDI` et du runtime 3100. Lire les suppressions dans les sources, pas seulement dans ce rapport. Distinguer la conformité du handoff, l'accessibilité du code, la revue technique et la qualification qui reste à Morris.
