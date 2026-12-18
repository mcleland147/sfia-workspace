# SFIA v2.6 Review Pack FULL — finalisation conformité cognitive ML5

Date: 2026-12-18
Mandat: Morris GO — Delivery correctif EVOL Critical — publication produit et DEV autorisées — RECETTE non autorisée
Cycle précédent: 1f673386e9baec4f4c3877be425095f7f2064640 blob 4efaa853996f76c3ef95da6103d8c12e0505e2f9
Correction précédente: e0280de2cb0be64157272bb3d4e442dc6518cbcd
Diagnostic: 255fa9d4e216c33b408431df620f3b0a6317ae3e

## Git

Entrée: fix/next-git-native-capabilities 58a1cabb2a993493255d1e5e475e32cd6d54b870 tree 2c30dca3a945183c965c29c9297cfb108b2c4c69
Main: 2f075779b77af35524445ef643998c69caa745c5
Candidat: 55831348f851f24fad9bbb892d46eb465fc7cfd5
Tree: 4ad5026a6e98a7b2d8360ec7ed99114c83d21d0d
Distant: origin/fix/next-git-native-capabilities = local, fast-forward depuis 58a1cabb2
URL: https://github.com/mcleland147/sfia-workspace/commit/55831348f851f24fad9bbb892d46eb465fc7cfd5
18 fichiers, +435 / -108

## Provenance

Le journal `InvestigationSourceRef` porte `executedOperation`, écrit seulement par la fonction qui exécute l'outil: `noteGitToolSource`, `journalD8`, `read_recorded_realization`, `list_project_realizations`, `read_realization_bilan`.
`sourceActivityRecord` copie ce champ dans l'événement durable. Une note, un titre, un préfixe git-file ou le type GIT ne nomment plus l'outil.
Une référence historique `d8:read_held_production:` reste affichée telle quelle.
La cause du tour tcmd_8a2d6b9d reste non établie. Les événements déjà persistés ne sont pas réécrits.

## États cognitifs

`classifyCognitiveAvisAdmission` distingue:

- fournisseur non LIVE: COGNITIVE_PROVIDER_UNAVAILABLE
- interruption: COGNITIVE_TURN_INTERRUPTED
- suspension: COGNITIVE_WORK_SUSPENDED
- échec après contact: COGNITIVE_TURN_FAILED
- réponse vide: COGNITIVE_REPLY_EMPTY
- production partielle: COGNITIVE_PRODUCTION_INCOMPLETE

Aucun de ces cas n'attache un avis ni n'efface un avis déjà enregistré. Une réponse LIVE complète passe ensuite par `interpretRealizationReply`. Une référence seulement déclarée n'est pas une consultation.

## Convergence

`analyzePersistedRealization` appelle `runNoraCognitiveTurn`. Le test d'intégration vérifie que l'appel n'utilise pas `d8-nora` et ne contient pas la checklist retirée. Les sources observées du test de persistance viennent de `SFIA_REALIZATION_ANALYSIS_OBSERVED`, pas des `consultedRefs` de la réponse. La boucle d'outils du fournisseur réel n'a pas été rejouée: ce n'est pas une preuve LIVE.

## Exclusivité

Aucune occurrence runtime de `executeRealizationToolPlan`, `SFIA_REALIZATION_ANALYSIS_LIVE`, `d8-nora` ou `REALIZATION_ANALYSIS_TOOL_INSTRUCTION`. `NORA_SUBSTITUTE` reste une lecture des objets historiques. `read_recorded_realization` est conservé.

## Requalification

La comparaison d'empreinte du compte rendu utilise l'empreinte stockée, pas l'empreinte masquée quand l'accès au dépôt n'est pas courant. Le contenu renvoyé au Pilote reste masqué. Le détachement du lien projet ne retire pas une lecture Git déjà autorisée pour le Pilote (décision 2026-12-16). Les tests qui exigeaient un refus après détachement ont été alignés sur cette décision.

## Tests

Environnement: DATABASE_URL réécrite en mémoire vers sfia_next_e2e sur 127.0.0.1:5433, conteneur sfia-next-dev-pg. SHA testé: 55831348f après commit; les suites ont été exécutées sur l'arbre commité.

- npx vitest run tests/unit/activity-labels.test.ts tests/unit/cognitive-policy.test.ts tests/unit/consultation-evidence-integration.test.ts tests/unit/realization-analysis-admission.test.ts
  4 fichiers, 69 tests, 0 échec, 0 ignoré. Sortie 0.
- npx vitest run tests/integration/studio-realization-analysis-finalization.pg.test.ts
  1 fichier, 6 tests, 0 échec. Sortie 0. Durée environ 6,4 s.
- npx vitest run tests/integration/studio-c2b-realization-analysis.pg.test.ts
  1 fichier, 5 tests, 0 échec. Sortie 0. Durée environ 0,8 s.
- npx vitest run --config vitest.continuous-integration.config.ts tests/continuous-integration/governed-chain.test.ts
  Non exécuté. Le garde CI refuse le port Postgres opérateur/e2e (CI_DATABASE_OPERATOR_PORT_FORBIDDEN). Le garde n'a pas été contourné.

Build Next du qualify:start: compilation, lint et types passés. BUILD_ID rBJM936SnmWuQslqbfOd1.

## DEV

URL: http://127.0.0.1:3100
BUILD_ID: rBJM936SnmWuQslqbfOd1
Processus à l'écoute: PID 7897, 127.0.0.1:3100
PID qualify: 7855
SHA du worktree servi: 55831348f851f24fad9bbb892d46eb465fc7cfd5
Tree: 4ad5026a6e98a7b2d8360ec7ed99114c83d21d0d
/login: HTTP 200

Navigateur, session DEV, projet C18 FixCP:
- Résultats et preuves: 0 réalisation listée. Les tentatives de ce projet sont CANCELLED ou, pour C18 P2, REQUIRES_REQUALIFICATION. L'écran vide n'est pas une preuve de bilan.
- Exécution: contrat technique visible, « Réalisation refusée — Suivi », « Qualification — Contrat à réexaminer ». Aucune nouvelle demande de bilan, aucune réalisation Cursor, aucune écriture Git.

## RECETTE

Avant et après: PID 96973, port 3200, HEAD 6d1e7f16c. Aucune écriture, aucun redémarrage.

## KNOWN GAPS

1. tcmd_8a2d6b9d: cause historique non établie. Sortie: aucune, tant que les nouvelles activités portent `executedOperation`.
2. Statut contractuel INCOMPLETE d'un Review Handoff de réalisation: non recalculé. Propriétaire: mandat distinct. Sortie: décision Morris sur le contrat de complétude.
3. Suite governed-chain non rejouée: le port CI dédié n'était pas fourni. Sortie: rejouer cette suite sur la base CI prévue avant une promotion.

## Matrice

R1 Provenance: VERIFIED pour les nouvelles activités. Preuve: consultation-evidence et activity-labels. Limite historique conservée.
R2 États: VERIFIED. Preuve: realization-analysis-admission et le test PostgreSQL suspended/interrupted/unavailable.
R3 Convergence: CALL SHAPE VERIFIED. Le conducteur commun est appelé. Les outils réels du fournisseur LIVE ne sont pas une preuve de ce cycle.
R4 Couverture: PARTIAL. Suites de réalisation PostgreSQL passées. Chaîne gouvernée CI non exécutée.
R5 Exclusivité: VERIFIED par absence des mécanismes retirés dans le source runtime.
R6 Livraison: les deux publications de ce cycle. Le runtime DEV correspond au SHA publié.

## Verdict

COGNITIVE ORCHESTRATION CORRECTION COMPLETE
ACTIVITY PROVENANCE VERIFIED
COGNITIVE STATE HANDLING VERIFIED
COMMON CONDUCTOR CALL SHAPE VERIFIED
POSTGRESQL REALIZATION SUITES VERIFIED
DEV RUNTIME VERIFIED
PRODUCT CANDIDATE PUBLISHED — REMOTE VERIFIED
HANDOFF UPDATED — REMOTE VERIFIED
ENV ROUTING COMPLETE
READY FOR MORRIS FINAL TECHNICAL REVIEW

Non prononcé: DEV BROWSER QUALIFICATION VERIFIED, NON-REGRESSION VERIFIED sur toute la CI, N07 BEHAVIOR PROVEN, N07 ACCEPTED, ADOPTED. NO RELEASE.

Prochain gate: revue ChatGPT du commit 55831348f et de ce handoff, puis décision Morris sur RECETTE et la qualification naturelle LIVE.
