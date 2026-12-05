# Review Pack Full — formalisation des décisions humaines

Date : 05/12/2026, 14:40 CET.
GO Morris consommé : BUILD. Cycle 8 — Delivery. Profil CRITICAL.
CKC détaillé du cycle 8 : aucun. Carte synthétique `02-fifteen-cycles-synthetic-map.md`, blob `aa574926dc6c597675f9fe9257f2820c2a11ed5e`, sans autorité d'exécution.

Verdict : HUMAN DECISION FORMALIZATION — IMPLEMENTED — TARGETED COVERAGE VERIFIED — DEV SOURCE PUBLISHED AND VERIFIED — DEV DELIVERED WITH RESERVES — READY FOR CHATGPT REVIEW AND MORRIS TEST.

LIVE NOT RUN. Ce n'est pas une réception DEV. N03-03 reste bloqué jusqu'à l'essai Morris. STOP avant RECETTE, PR et merge.

## Git

Worktree DEV : `/Users/morris/Projects/sfia-wt-next-human-decision-20261205`.
Branche : `fix/next-human-decision-formalization`.
Base : `origin/main` `5806a810d351bcdf097d4679a61509f1b97aa0bd`. Ancêtre vérifié.
HEAD local et distant : `1271521891d162924809686613fd3b5f7f70ed57`.
Arbre dépôt `baf532c1882e495efc4514bfa9c1fb8a33e31705`.
Arbre web `115bcadf20d5c77770807fceb72302b90a8836b6`.
Arbre web/src `aca02354fb212b596f2474bc623d55b0a45c5af0`.
Commit : `fix(next): formalize human decisions and preserve governance effect integrity`. Auteur mcleland147. 16 fichiers, +625 / −55.
Le checkout `main` local divergent n'a pas été utilisé.
Branche publiée : https://github.com/mcleland147/sfia-workspace/tree/1271521891d162924809686613fd3b5f7f70ed57
Comparaison : https://github.com/mcleland147/sfia-workspace/compare/5806a810d351bcdf097d4679a61509f1b97aa0bd...1271521891d162924809686613fd3b5f7f70ed57
Arbre Next : https://github.com/mcleland147/sfia-workspace/tree/1271521891d162924809686613fd3b5f7f70ed57/projects/sfia-studio-next

Diagnostic de référence : `447a9236a0745bf676e66bc960243a362c773eed`, blob `c362f5412d40e1b8ac6d9a6d25ecc751fac29d93`.

## Contrat implémenté

1. Guidance positive dans `nora-adapter.ts`. Un arbitrage structurant devient `d6.human_decision` / `REQUEST_EFFECT` / `pilotageOperation=RECORD_DECISION` / `statement` propre. Plusieurs choix distincts deviennent plusieurs intentions. Une préférence, une recommandation, un propos de tiers, une hypothèse, une citation, une négation ou une question ne sont pas formalisés. Une demande d'enregistrer le passé exige une nouvelle énonciation du Pilote. La mémoire D4 peut accompagner la décision et ne la remplace pas. Aucun cycle n'est requis.

2. `validateNoraTurnQualification` ne rejette plus toute l'enveloppe quand une intention D5/D6 en `REQUEST_EFFECT` n'a pas `pilotageOperation`. Elle enregistre `intentAdmissionRefusals` avec `PILOTAGE_OPERATION_REQUIRED:<id>`. Ce champ est omis du schéma vu par le modèle. `effectIntents` exclut ces identifiants : pas de dispatch, pas d'opération inventée depuis le nom. Les dépendants voient l'issue `REFUSED` et ne partent pas. Identifiants dupliqués, dépendance inconnue, cycle et opération sur la mauvaise capacité restent un rejet global.

3. `admissibleRecordDecisionStatement` exige au moins 12 caractères et borne à 500. Le message Pilote entier et l'objectif libre ne deviennent pas l'énoncé. Le classement `RECORD_DECISION` n'emprunte plus l'objectif quand l'énoncé manque.

4. `partitionTurnSources` sépare `observedThisTurn` des sources seulement amorcées. Les trois messages de repli de `nora-adapter.ts` n'annoncent comme lectures que les observations du tour. Le contexte hérité est une phrase, sans URL. Les sources héritées restent dans le journal du travail pour Nora.

5. La restitution `NOT_EXECUTED` dit que l'intention n'a pas été exécutée et que les dépendants ne partent pas. Un `RECORD_DECISION` appliqué reste confirmé à part.

Le propriétaire `executePilotageCommand` / `RECORD_DECISION` est inchangé dans son écriture. `TRANSITION_CYCLE` n'est pas modifié. Pas de migration, pas de nouvelle table, pas de correctif des titres `cyc_` ni du libellé EN VIGUEUR.

## Tests

Unitaires `tests/unit/human-decision-formalization.test.ts` : 7 tests PASS.
Ajustements de `semantic-qualification.test.ts` et `ml5-structured-output-failure.test.ts` : l'enveloppe incomplète est valide et l'intention est refusée. 65 tests unitaires ciblés PASS, dont ces fichiers et la non-régression de restitution / E1.

Intégration `tests/integration/human-decision-formalization.pg.test.ts` sur `sfia_next_e2e`, port 5433 : deux `RECORD_DECISION` APPLICABLE sans cycle, rejeu `ALREADY_APPLIED`, énoncé vide `REJECTED`, transition CADRAGE CLOSED vers CONCEPTION_FONCTIONNELLE ACTIVE avec décision `TRANSITION_CYCLE`. 2 tests PASS.

`tsc` : aucune erreur dans `src/`. Des erreurs de tests préexistantes hors de ce lot restent dans la sortie globale. Le build Next compile.

Aucun appel fournisseur. La guidance n'est pas prouvée par un tour Nora LIVE.

## Runtime

DEV : http://127.0.0.1:3100, PID 3782, cwd du worktree neuf, build `zxBqe3L6CRnC-9dbc30_M`, SHA `1271521891d162924809686613fd3b5f7f70ed57`, PG 5433 / `sfia_next_dev`, schéma 031, `0.0.0-dev`. Login 200. L'ancien PID 49725 a été arrêté. Le répertoire de documents de ce processus est `/Users/morris/.config/sfia-studio-next/dev/documents`, créé vide, pour ne pas écrire dans le dossier recette que l'ancien fichier d'environnement désignait.

RECETTE : PID 50055, cwd inchangé, build `yXK9mZxCEnv10DppuYQrI`, login 200. Procura : 2 documents, 0 décision, 0 cycle, synthèse révision 4, point ouvert, relation présente, contrat DRAFT v1. Intervenio : cadrage CLOSED, conception ACTIVE, `dec_9b52bedf` APPLICABLE.

Rollback DEV : l'arbre et le build `yXK9mZxCEnv10DppuYQrI` restent dans le worktree `sfia-wt-next-knowledge-semantic-20261205`. Ils n'ont pas été effacés.

## Réserves

LIVE NOT RUN. Les réserves UX Intervenio restent pour N04. C4/C5 non rouverts. Cookies `127.0.0.1`. Main local divergent non touché. Le mot « décision » ne déclenche rien tout seul : Nora doit encore produire l'intention typée. Cette production naturelle sera jugée par Morris.

## Protocole Morris

Projet DEV neuf, pas Procura, pas de cycle obligatoire.

1. Énoncer naturellement deux règles distinctes, par exemple une validation obligatoire et une interdiction d'auto-approbation, et demander de les retenir pour la suite.
2. Ouvrir Décisions. Deux actes applicables, source le message du Pilote, et des connaissances D4 possibles à côté, sans confusion.
3. Dans un message suivant, demander comment ces décisions s'appliquent. Nora doit s'y référer sans en créer de nouvelles.

Ne pas utiliser les noms RECORD_DECISION, D6 ou REQUEST_EFFECT.

## Prochaine décision

Réception DEV par Morris. Pas de mandat RECETTE dans ce cycle.
