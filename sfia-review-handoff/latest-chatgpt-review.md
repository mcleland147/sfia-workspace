# Review Pack FULL — fiabilité de la sortie structurée Nora

Date : 2026-12-06 13:48 CET
Contrat : SFIA v2.6 cycle 8 Delivery, typologie INC, profil Critical, qualification N05.
GO Morris : diagnostic, correction et candidat DEV. Pas de réception N05, pas de RECETTE, pas de push projet, pas de PR, pas de merge.
Produit : SFIA Studio Next. Version technique 0.0.0-dev. NO RELEASE. Schéma 032.

## 1. Git Truth Check

Initial, conforme au contrat :

- dépôt mcleland147/sfia-workspace
- worktree /Users/morris/Projects/sfia-wt-next-contract-readiness-20261206
- branche fix/next-contract-readiness-continuity
- HEAD af03c6fbc75caa8abae0b361e28c4c33b394a0f5
- parent b0744e4842b498f3a680d08b0442c98cebf0cb56
- origin de la branche : b0744e48
- origin/main : 48314eb3f66ce4df7d1b7736196da12d78991cce
- statut propre, un commit local non poussé
- handoff 24d3a99a0bc8466a1429a5af6a56325c055db5e8 blob 72f4b0afb3a77ddbdf9475f68e9f2a8b7f180132
- checkpoint documentaire origin/docs/next-n05-continuity-checkpoint b6e5cbd0, non fusionné

Final :

- HEAD 6ed8f3befe5a05ddd980bd0806e5889854a16184
- parent af03c6fbc75caa8abae0b361e28c4c33b394a0f5
- af03c6fb non amendé
- branche en avance de 2 sur origin, non poussée
- aucun staged résiduel hors du commit

## 2. Sources

Méthode non modifiée. Décisions Next non modifiées. Checkpoint b6e5cbd0 consulté comme lignée documentaire sœur de b0744e48, non cherry-pickée. Le rapport N05 déjà présent sur af03c6fb a reçu l'addendum de ce tour, sans effacer R01–R22.

Preuve navigateur Morris, non rejouée :

- message repris : préparation du contrat à partir des derniers échanges, examen sans réalisation
- réponse affichée : sortie structurée non conforme, aucun plafond, production technique 1433 car. non consolidée
- Exécution : 0 intervention, 0 contrat, 0 version

## 3. Flux réel

Instructions Nora → Agents SDK outputType (ZodObject canonique) → processFinalOutput via bindLiveStructuredOutputGuard → inspectLiveStructuredOutput / prepareLiveStructuredOutput → schéma live → validateNoraTurnQualification → admission des effets.

prepareLiveStructuredOutput écartait déjà un titre non chaîne, une appréciation hors enum et une proposition documentaire invalide. Il n'écartait pas un item facultatif de remainingWorkItems ou de determiningQuestions dont le statut n'est pas dans l'enum. Un seul item invalide faisait échouer la sortie entière. Le SDK remplace alors le message par une phrase redactée. Le chemin était dans l'observation SFIA_OBS, pas dans la ligne de tour.

## 4. Tour EquipLoans

Projet proj_154814aa-efa1-4ac8-b9fa-400d93ac2e61.
Préparation prep_15ae7b43-bbf8-4399-8fa4-8ea1c437fdbb.
Conversation conv_9a8a79d0-bed3-4574-b182-865bdd0a71ef.
Travail cgw_b7fdea06-a97d-4a90-a17f-e68f420abcd8.

Tour identifié en base, non inventé :

- message utilisateur msg_7586beb1-09c2-4323-96fe-66df951bb1cb, 2026-12-06 12:16:05.973 UTC
- tour tcmd_223f4ddb-6803-416d-bceb-94e988d63965
- statut UNKNOWN, error_category INTERRUPTED
- génération gen_0c0ad530-899f-4072-b1fe-9b86815f25ea
- qualification persistée UNAVAILABLE / TECHNICAL_SEGMENT_BOUNDARY
- contrats du projet après le tour : 0

Observation fournisseur du processus DEV af03c6fb, 2026-12-06T12:16:36.336Z :

- event d3.nora.provider_attempt
- error_category PROVIDER_SCHEMA_OR_OUTPUT
- error_kind structured_output_invalid_type
- error_name_stable ModelBehaviorError
- zod_issue_path remainingWorkItems.1.status
- validation_rule_hint sdk_redacted:invalid_value
- input 36448, output 3880, 2 requêtes, 26956 ms
- lectures d'outils : 0
- limites : FAILED_EMISSION_USAGE_MEASURED

La phrase « aucun plafond n'a été atteint » vient de composeTechnicalBoundaryReply lorsque la catégorie est schéma, pas d'une mesure de budget inutilisé. 3880 jetons de sortie ont été produits.

La sortie JSON brute du modèle n'est pas en base. La valeur exacte du statut rejeté n'est pas conservée. Elle n'est pas reconstruite. Le chemin et la règle le sont, par l'observation du serveur.

La production d'instruction de 1433 caractères était déjà dans le journal mémoire du tour (latestContractProduction) puis abandonnée parce que la sortie finale a été rejetée. Aucune mutation de contrat.

## 5. Comparaison

- tcmd_0ec56ff1 : UNKNOWN / UNAVAILABLE, sans chemin de schéma enregistré de la même façon. Lectures conservées. Cause de champ non établie. Distinct.
- tcmd_c0c132b4 et tcmd_5866c735 : COMPLETE, pas de rejet de schéma. Échec de matérialisation (clé proposée lue comme mission, puis motif « une mission existe déjà »). Correctifs af03c6fb conservés. Distincts.
- N04 documentProposal.title : même classe mécanique (un enrichissement invalide rejette toute la sortie), champ différent. Le détachement du titre existait déjà. Il ne couvrait pas remainingWorkItems.

Cause commune démontrée : un champ facultatif hors contrat de schéma rejette la qualification entière. Cause de ce tour démontrée : remainingWorkItems.1.status, invalid_value. Valeur reçue : non observée.

## 6. Corrections

A/B. prepareLiveStructuredOutput retire les items de remainingWorkItems et determiningQuestions dont le statut n'est pas dans l'enum du contrat. Les items valides restent. Un tableau devenu vide est omis. Aucun statut n'est inventé. Le schéma live reste un ZodObject. Pas de preprocess. Pas de plafond augmenté. Pas de second appel.

C. Les correctifs af03c6fb restent : identifiants stables, clé absente ≠ mission existante, motif propriétaire si le DRAFT n'est pas produit. Ce tour n'annonçait pas un contrat créé. La phrase de frontière dit que la production n'est pas consolidée. Pas d'analyseur lexical ajouté.

D. restoreLostPilotWaitForDraft prend lockRealization (pg_advisory_xact_lock du projet) avant de relire le contrat. writeVersion prend le même verrou. Une insertion de version concurrente est sérialisée avec la reprise. Pas de second système de verrou. CONTINUE et cause vide restent refusés par le prédicat READY. Non exécuté sur RECETTE.

## 7. Diff

Commit 6ed8f3befe5a05ddd980bd0806e5889854a16184, 5 fichiers, +65 −2.

semantic-qualification.ts : retainValidLabeledItems et boucle remainingWorkItems / determiningQuestions dans prepareLiveStructuredOutput, flag detachedCollections ajouté à adjusted.

contract-pilot-wait.ts : import dynamique de lockRealization puis await lockRealization(tx, input.projectId) en tête de la transaction de restoreLostPilotWaitForDraft.

contract-pilot-wait.test.ts : un item remainingWorkItems au statut ANSWERED est écarté, l'item OPEN est conservé, le schéma live accepte le résultat.

delivery-history.md et rapport N05 : addendum factuel. Réserves antérieures conservées.

## 8. Validations

- npx vitest run tests/unit/contract-pilot-wait.test.ts tests/integration/contract-readiness-continuity.pg.test.ts
- base de test : port 5433, chemin sfia_next_e2e (contrôle avant suite)
- 2 fichiers, 11 tests PASS
- npx tsc -p tsconfig.continuous-integration.json --pretty false --incremental false : exit 0
- git diff --check avant commit : exit 0
- pas de test LIVE fournisseur
- pas de rejeu du message Morris

Fake / Real : le test unitaire prouve le détachement d'un statut hors enum sur une sortie synthétique. Il ne prouve pas une génération réelle. DETERMINISTIC PROVEN n'implique pas READY FOR REAL.

## 9. R12 et R14

R12 : la fidélité du tour en échec est la phrase de frontière (non consolidée), pas une annonce de contrat. Le motif propriétaire d'af03c6fb reste pour un COMPLETE sans DRAFT. Pas de scanner de prose.

R14 : le trou était réel. Verrouiller l'ancienne version ne bloque pas l'insert d'une version plus récente. Le verrou de réalisation du projet, déjà utilisé par writeVersion, est pris au début de la reprise. La comparaison de version applicable s'exécute sous ce verrou. Pas de preuve d'interblocage. Pas de campagne concurrente nouvelle au-delà des tests de continuité déjà présents (version dépassée et révision déplacée refusées sans mutation).

## 10. Environnements

DEV servi :

- URL http://127.0.0.1:3100
- SHA 6ed8f3befe5a05ddd980bd0806e5889854a16184
- build CwW1rWk3GvobGOQq5cp88
- PID 44438
- login 200
- lane DEV, base sfia_next_dev, port 5433
- rollback source : af03c6fb (commit parent, artefact kud7rbvuvwkfDkX3pkTF4 écrasé par ce build dans le même .next)
- rollback historique distinct : c37b3026 / ld6No00XZuQl2atvhv3_B

RECETTE inchangée :

- PID 3712
- SHA c37b3026
- build SOI04SIZu7eLTtxuYaeT2
- port 3200
- contrat tctr_d95e2453 DRAFT
- travail cgw_0e0a5d66 révision 10 OPEN
- aucune mutation

EquipLoans non muté par ce cycle : 0 contrat, tour tcmd_223f4ddb toujours UNKNOWN.

## 11. Prochaine action Morris

Relire ce pack, puis, si la revue l'accepte, renvoyer en DEV le message naturel de reprise de préparation, sans lancer la réalisation. Ne pas le rejouer depuis Cursor. Contrôler si un DRAFT apparaît seulement lorsque Nora qualifie la préparation comme admissible. RM-03 reste non arbitrée.

## 12. Verdict

READY FOR CHATGPT REVIEW AND MORRIS DEV QA
Statut : READY WITH RESERVES

Réserves : la valeur exacte du statut rejeté n'est pas stockée ; le test ne rejoue pas le fournisseur ; R14 n'est pas exécuté sur Procura ; N05 non reçu ; N06 non autorisé ; pas de push projet.

Ne pas prononcer N05 ACCEPTED, N05 BEHAVIOR PROVEN, RECETTE READY, READY FOR N06, READY FOR REAL, READY FOR MERGE, ML5 CLOSED, STABLE, ADOPTED.
