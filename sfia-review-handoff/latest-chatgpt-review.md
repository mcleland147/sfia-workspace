# SFIA Review Pack — Full — Cycle 08 — Robustesse cognitive AtelierFlux

Profil Critical. Typologie EVOL. Un lot C1–C5. Aucun push produit.

## Identité

- Branche `sfia/next-ml5-integrated-delivery-20261123`
- HEAD `7e67875a88cf732e41ffdf67ccaa4af4e3bd4535`
- Parent `785253fd7003b95af631248da6bdff6279b2e541`
- Tree `90cf1e110b219ecd4d9853708d348d86fcd9920d`
- origin produit inchangé `785253fd`. Avance locale 1, retard 0.
- origin/main `997897fd7cf914771e7d08e8030dc7123fab7d25`
- Message `fix(studio-next): harden cognitive output failure recovery`
- 14 fichiers, +1011/−23. Index propre hors dossiers de revue non suivis.
- Version technique `0.0.0-dev`. NO RELEASE.

Sources lues : diagnostic `4bc2253e` blob `9e46051f` ; dossier v0.3 commit `8712bc11` blob `90b727c6` §10–§11 ; SDK `@openai/agents-core` 0.21.0 `finalOutputError.js` et `turnResolution.js` ; Zod 4.6. Schéma canonique inchangé.

## Mécanisme reproduit

Le SDK, avec `dontLogModelData` actif par défaut, remplace toute exception de `processFinalOutput` par la phrase exacte `Invalid output type: final assistant output did not match the expected schema.` L'empreinte `d57214a42390491f` est cette phrase. Le passage au non-streaming n'ôte pas cette rédaction : le commentaire CampusNova du 19 novembre visait le même texte.

Reproducer offline, SDK réel, modèle en processus, sans réseau :

- sortie valide acceptée ;
- `status` non conforme : le runner lève la phrase rédigée, et l'inspection locale conserve le chemin `status` et la règle `invalid_value` ;
- `suggestedPreparationTitle` non textuel : le contrat existant le retire avant la validation, la qualification reste acceptée ;
- un intent `d6.human_decision` en `REQUEST_EFFECT` sans opération reste refusé par `validateNoraTurnQualification`.

Le champ qui a échoué le 29 novembre sur AtelierFlux n'est pas dans les traces. Ce reproducer démontre la classe, pas la valeur historique.

## C1 — Frontière

`bindLiveStructuredOutputGuard` intercepte `processFinalOutput` sans changer `outputType`. Il applique le détachement de titre déjà spécifié, enregistre chemin et code Zod, et ne journalise ni le texte ni le message d'issue. Si le schéma canonique et la validation métier acceptent la sortie alors que le SDK la rejette, la qualification validée est rendue. Une sortie invalide reste rejetée. Aucune relance fournisseur. Aucun assouplissement du schéma.

Quand le message attrapé est la phrase rédigée, l'observation porte `validation_rule_hint` `sdk_redacted:<règle>` et `zod_issue_path` si le chemin a été relu. Si le JSON n'est pas analysable, la règle est `json_parse` et le chemin est absent : le SDK a déjà effacé le détail, et Studio le dit par cette règle.

## C2 — Continuité

`isTechnicalQualificationFailure` reconnaît UNKNOWN, INTERRUPTED et FAILED lorsque la qualification n'est ni QUALIFIED ni NEEDS_CLARIFICATION. `runNoraCognitiveTurn` retourne alors avant `resolveCognitiveWorkAttachment`. Aucun travail n'est créé, aucun travail ouvert n'est modifié, le message et le statut du tour restent ceux de l'échec.

Si l'échec arrive après réclamation, le conducteur ne checkpoint pas un succès. `restoreWorkAfterTechnicalFailure` rend le statut et la cause d'interruption antérieurs, puis libère le bail. Un travail créé dans le tour et dont le premier segment échoue reste SUSPENDED, pas COMPLETE. CONTINUE n'est pas déduit d'un seul travail ouvert.

Preuve PostgreSQL `sfia_next_e2e`, port 5433 : un travail OPEN / AWAIT_PILOT avec une conclusion survit à deux échecs (révision inchangée, un seul travail), survit à un échec après réclamation (bail nul, conclusion et objectif intacts, révision +1 du claim), puis reprend le même identifiant sur une qualification CONTINUE.

## C3 — Activité

`terminalObjectiveActivity` : UNKNOWN → UNCERTAIN/UNKNOWN ; FAILED → UNCERTAIN/FAILED ; INTERRUPTED → UNCERTAIN/LIMITED ; suspension → LIMITED ; réponse COMPLETE non suspendue → COMPLETED. `service.ts` utilise cette fonction à la place du couple suspension/COMPLETED. Le journal des opérations observées n'est pas réécrit.

## C4 — FinOps

La frontière HTTP mémorise les mesures natives par tentative. `summarizeFailedEmissionUsage` additionne seulement si chaque tentative de génération est MEASURED. Sinon les jetons restent nuls au sens inconnu, le coût reste UNKNOWN, et aucun zéro n'est inventé. Une émission absente ne crée pas d'observation. Le modèle et l'effort appliqués sont écrits UNVERIFIED. L'observation du probe n'est pas rattachée à un travail, parce que le travail n'est pas créé. Aucun backfill. Anomalie 05 ouverte.

## Preuves

- `tests/unit/ml5-structured-output-failure.test.ts` : 8 tests, SDK réel.
- `tests/integration/ml5-cognitive-failure-continuity.pg.test.ts` : 1 test PostgreSQL.
- Non-régression rejouée : nora-adapter-corrective, nora-live-output-schema, terminal, conductor, resource suspend, usage accounting, HTTP correlation, emission frontier, response usage, SDK frontier, c15 PG, finops probe, e2 final attribution. Dernier passage ciblé : 22 tests verts sur les fichiers repris après correction.
- `tsc --noEmit` : 16 diagnostics, tous historiques, aucun sous `src/`.
- `next build` : succès. Avertissements lint historiques, aucun nouveau bloquant.
- Build d'entrée préservé : `ocqwE2XKIzLKTSuHGRNxf` dans `/tmp/sfia-next-dev-build-entry-785253fd/BUILD_ID`.
- DEV servi : `http://127.0.0.1:3100`, BUILD `-Ebs-0bBH8taZBZzwnh6k`, PID 23448. Smoke non authentifié : `/login`, `/portfolio`, `/settings/consumption`, `/api/auth/status` répondent 200. Le HTML de login porte le nouveau BUILD. `SFIA_BOOT_DEFER_NORA=0` sur ce processus seulement. Aucun appel Nora.

## RECETTE

Le listener attendu PID 28230 / BUILD `1vUakgaqdIX7rRYMZIJQE` n'était plus présent au contrôle d'entrée. Le port 3200 est occupé par le processus 1626, répertoire `sfia-studio-next-recette-ml1-c3`, parent `run-recette-next.sh`. Il n'a pas été arrêté, redémarré, ni appelé. Il est resté 1626 après le build et le smoke. Aucune écriture vers la base RECETTE. AtelierFlux et les deux travaux parasites n'ont pas été touchés.

## Réserves

- L'incident LIVE du 29 novembre n'est pas déclaré résolu. Le champ historique reste NOT PROVEN.
- Le modèle appliqué des tours échoués reste non vérifié.
- Une sortie invalide échoue encore honnêtement. Le correctif empêche le travail parasite, le COMPLETED mensonger et la perte de mesure ; il n'invente pas la qualification.
- F2 NOT PROVEN. Anomalies 01, 02, 03 et 05 ouvertes. Campagne AtelierFlux SUSPENDED.
- Le runtime RECETTE ML5 n'est pas celui qui écoute sur 3200. Aucune remise en service n'était autorisée.

## Instruction ChatGPT

Avant toute réponse à Morris, consulter depuis Git `sfia/review-handoff` et `sfia-review-handoff/latest-chatgpt-review.md`. Vérifier la reproduction du rejet, la correction au-delà de l'observabilité, la validation sémantique conservée, l'absence de travail parasite, les états terminaux, la traçabilité FinOps, la reprise sur le même travail, les preuves PostgreSQL, la non-régression, le périmètre, l'absence de LIVE, l'isolation RECETTE et la conformité du handoff.

Campagne AtelierFlux : SUSPENDED. Aucune reprise automatique. R5 IN PROGRESS. ML5 OPEN. USER QUALIFICATION SUSPENDED. Livraison 1 NOT ACCEPTED. Gate C OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
