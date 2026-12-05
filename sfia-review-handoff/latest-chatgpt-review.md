# Review Pack Full — garde transverse des dépendances d'effets

Date : 05/12/2026, 14:55 CET.
GO Morris : complément DEV du lot de décisions humaines. Cycle 8. Profil CRITICAL.
CKC détaillé du cycle 8 : aucun. Carte `02-fifteen-cycles-synthetic-map.md`, blob `aa574926dc6c597675f9fe9257f2820c2a11ed5e`, sans autorité.

Verdict : HUMAN DECISION FORMALIZATION — CROSS-CAPABILITY DEPENDENCY GUARD IMPLEMENTED AND VERIFIED — DEV SOURCE PUBLISHED AND VERIFIED — DEV DELIVERED WITH RESERVES — READY FOR CHATGPT REVIEW AND MORRIS TEST.

LIVE NOT RUN. Réception DEV non prononcée. N03-03 reste bloqué.

## Git

Worktree `/Users/morris/Projects/sfia-wt-next-human-decision-20261205`, branche `fix/next-human-decision-formalization`, propre.
Parent `1271521891d162924809686613fd3b5f7f70ed57`.
HEAD local et distant `2fcf4c718df1e5f0e11cd102514be7ef02202da7`.
Ancêtre de `main` `5806a810`. Deux commits devant main.
Arbre dépôt `eec12a2d41b5bbfb12366e7cc3c846ce0d684051`.
Arbre web `cc10ac6633cc52488b3dfe88c0fefc8c41fb52e5`.
Arbre web/src `8f545bfa253adb63459d983eb96d6a301d6405bb`.
Commit `fix(next): enforce cross-capability effect dependency guards`. 12 fichiers, +287 / −10. Aucun fichier créé.

https://github.com/mcleland147/sfia-workspace/commit/2fcf4c718df1e5f0e11cd102514be7ef02202da7
https://github.com/mcleland147/sfia-workspace/compare/1271521891d162924809686613fd3b5f7f70ed57...2fcf4c718df1e5f0e11cd102514be7ef02202da7
https://github.com/mcleland147/sfia-workspace/compare/5806a810d351bcdf097d4679a61509f1b97aa0bd...2fcf4c718df1e5f0e11cd102514be7ef02202da7
https://github.com/mcleland147/sfia-workspace/tree/2fcf4c718df1e5f0e11cd102514be7ef02202da7/projects/sfia-studio-next

## Risque confirmé

`effectIntents` n'écartait que les intentions nommément refusées. `documentaryMaterializeIntents` et `semanticWantsCursorContractPrepare` lisaient toutes les intentions documentaires ou D7, y compris celles qui dépendent du refus. `projectStudioEffects` consomme ces deux sélections. Le conducteur intégré ne voyait donc pas un document, une publication ou un contrat dépendants. Aucune mutation indue n'avait été observée. Le trou était statique et réel.

## Correction

Dans `validateNoraTurnQualification`, après les rejets globaux (identifiants dupliqués, dépendance inconnue, cycle, opération sur la mauvaise capacité), `expandAdmissionDependencyBlocks` ajoute à `intentAdmissionRefusals` chaque intention qui dépend d'une intention déjà bloquée. Le motif est `ADMISSION_DEPENDENCY_BLOCKED:<id>:depends_on:<via>`. Les arêtes `dependsOn` restent. Le nom d'intention ne devient pas une opération.

`refusedIntentIds` lit toute cette liste. Elle alimente :

- `effectIntents`, donc publication, merge et Git projetés par `projectStudioEffects` ;
- `documentaryMaterializeIntents`, donc création et révision de document dans `service.ts` ;
- `semanticWantsCursorContractPrepare` et `semanticWantsCorrectiveDraft`, donc le pont de contrat avant `bridgeNoraTurnToContractPreparation`.

`service.ts` pose l'issue `REFUSED` avant toute vague. Une connaissance dépendante est un effet connaissance `NOT_EXECUTED`. Un document, une publication ou un contrat dépendant est un effet `NOT_EXECUTED` avec le motif de dépendance. La restitution dit qu'un effet dépendant n'a pas été exécuté. Un effet sans lien avec le refus suit son admission propre.

Un énoncé de décision de plus de 500 caractères est refusé entier (`RECORD_DECISION_STATEMENT_UNBOUNDED`). Il n'est plus coupé dans le chemin conversationnel. Le plafond propriétaire historique des autres entrées n'est pas refondu.

Aucun orchestrateur nouveau. Aucune table. Aucune migration.

## Tests exercés

`tests/unit/human-decision-formalization.test.ts`, 9 tests PASS, dont :

- document PREPARE dépendant du D6 incomplet exclu de `documentaryMaterializeIntents` et `documentAct.kind = NONE` ;
- publication qui dépend de ce document exclue, publication indépendante conservée (`docs/independant.md`) ;
- contrat Cursor dépendant : `semanticWantsCursorContractPrepare` faux ;
- acquis indépendant conservé dans `effectIntents` ;
- énoncé trop long refusé sans troncature.

`tests/integration/human-decision-formalization.pg.test.ts`, 3 tests PASS sur `sfia_next_e2e` :

- deux `RECORD_DECISION` sans cycle, rejeu, énoncé vide rejeté ;
- transition de cycle inchangée ;
- un message durable, deux intentions, deux décisions APPLICABLE, même `sourceRef`, énoncés distincts, zéro cycle.

`tests/unit/semantic-qualification.test.ts` PASS.

`tsc --noEmit` : 0 erreur sous `src/`. 39 erreurs dans des tests préexistants, aucune dans les fichiers de ce complément.
`next lint` : exit 0, 0 erreur, 103 avertissements. Aucun avertissement nouveau dans les fichiers du complément. L'avertissement `EFFECT_CAPABILITIES` non utilisé dans `semantic-qualification.ts` est antérieur.
Build Next compilé.

## Runtime

DEV http://127.0.0.1:3100, PID 9134, cwd du worktree, build `cMsPvf6QUyfPzQ27z1VFz`, SHA `2fcf4c718df1e5f0e11cd102514be7ef02202da7`, login 200. Documents : `/Users/morris/.config/sfia-studio-next/dev/documents`. Rollback du build précédent `zxBqe3L6CRnC-9dbc30_M` conservé hors dépôt.

RECETTE PID 50055, build `yXK9mZxCEnv10DppuYQrI`, login 200. Procura : 2 documents, 0 décision, synthèse 4, point ouvert, relation présente, contrat DRAFT v1. Intervenio : cadrage CLOSED, conception ACTIVE.

## Réserves

LIVE NOT RUN. Les qualifications injectées ne prouvent pas que Nora produit naturellement l'intention. Les réserves UX Intervenio restent pour N04. C4/C5 non traités. Le plafond de 500 caractères des commandes explicites hors conversation n'est pas modifié. Le dossier documentaire DEV dédié est vide : l'ancien contenu n'a pas été recopié depuis RECETTE.

## Protocole Morris

Inchangé : projet DEV neuf, deux règles distinctes énoncées naturellement, contrôle des Décisions, puis un message qui les réutilise. Ne pas nommer les capacités.
