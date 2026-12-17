# Review Pack FULL — N07 publication du candidat DEV et complétude de revue

- Date : 17/12/2026
- Cycle : Validation projet / régularisation de livraison — RUN — Standard
- Capacité : N07 — Résultats et preuves
- Jalon : R5 IN PROGRESS · ML5 OPEN · R6 NOT STARTED
- Versioning : NO RELEASE · STABLE NOT AVAILABLE · NOT ADOPTED
- Code candidat modifié dans ce cycle : non
- Verdict : **DEV SOURCE PUBLISHED — FULL REVIEW READY**

Les résultats de tests cités proviennent du cycle de construction qui a produit `57307ce68`. Ils n'ont pas été rejoués dans ce cycle de publication.

---

## 1. Mandat

GO Morris du 17/12/2026 : publier sur GitHub le candidat exact servi en DEV, compléter le Review Pack, publier le Review Handoff. Aucune nouvelle construction, aucun redémarrage, aucune livraison RECETTE.

Diagnostic de référence : `a1c51db1049d53e9cf4faa93db08643b5316e2ab`.
Handoff de construction : `24cade216014c4907b953c50a93e14e639d6630f`.
Réserve levée : REVIEW PACK INCOMPLETE — MODIFIED CONTENT MISSING.

Politiques non modifiées, blobs du candidat :

- ENV-01 `projects/sfia-studio-next/governance/environnements-recette-et-promotions.md` : `5d5fa3e50b10060bf9161bac5d22e6650819c477`
- Product versioning `projects/sfia-studio-next/governance/product-versioning.md` : `8bc93e0fafac0f981c446e978a37f5f93d183875`

Version technique du paquet : `0.0.0-dev`. Dernière migration présente dans le candidat : `033_provider_usage_accounting_scope.sql`. Les bases DEV et RECETTE contiennent toujours la table `projects`. Ce cycle n'a pas trouvé de table `schema_migrations` dans `public` et n'a exécuté aucune migration.

## 2. Git Truth

| Élément | Valeur observée |
|---|---|
| Dépôt | `mcleland147/sfia-workspace` |
| Worktree DEV | `/Users/morris/Projects/sfia-wt-next-git-native-capabilities` |
| Branche | `fix/next-git-native-capabilities` |
| HEAD local | `57307ce68fd1919a5b02d4f0723cb0de90503f8a` |
| Parent du correctif | `5432b798c3ffeb284bfdacf74bbefba64e9715ef` |
| HEAD distant après push | `57307ce68fd1919a5b02d4f0723cb0de90503f8a` |
| Distant avant push | `2b3c8771a7201fe5e3ee2728ab0fb4c4072ee001` |
| `origin/main` avant et après | `2f075779b77af35524445ef643998c69caa745c5` |
| Merge-base avec main | `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4` |
| État du worktree | propre, seul untracked `.tmp-sfia-review/` |
| Arbre racine | `9d80771fd340e1bfd1725325c9899dc1825a5d69` |
| Arbre `web/` | `ae2c409aa31864a595410d2de0e9bfddcf10cd47` |
| Arbre `web/src/` | `4eca744d256394bec64226fe7913a723c97d7333` |

Le push a été un fast-forward : `2b3c8771a..57307ce68`. Pas de force, rebase, amend, reset, merge, PR, tag ni release.

Les neuf commits rendus accessibles, du plus récent au plus ancien, sont les ancêtres déjà présents localement entre l'ancien HEAD distant et le candidat :

1. `57307ce68` fix(studio-next): let Nora investigate a realization bilan without a held-production reader
2. `5432b798c` fix(studio-next): stop unfinished missions from blocking new effects
3. `a9e6d32b0` fix(studio-next): finish Nora publication identity, resume, and destination
4. `74f0b253e` fix(studio-next): converge git_native publication with conversational mandate
5. `cdba501f0` docs(studio-next): record N08 publication RECETTE delivery manifest
6. `45e492382` fix(studio-next): tighten D7 publication PR inference and git_native parity
7. `c0eaab809` docs(studio-next): record N08 nominal publication diagnostic and DEV candidate
8. `7536eab5e` fix(studio-next): allow direct D7 publication on an existing branch
9. `3bcf57193` docs(studio-next): record Git native DEV and RECETTE delivery manifests

Périmètre de ces neuf commits : 50 fichiers sous `projects/sfia-studio-next/`, aucun nom de fichier d'environnement, secret, dump ou journal. Le correctif N07 proprement dit est le seul commit `5432b798c..57307ce68` : 23 fichiers, +387 / −487.

## 3. Identité runtime

Vérifiée avant et après le push. Aucun redémarrage.

| Lane | Port | PID | cwd | BUILD_ID | HTTP `/login` | SHA du worktree |
|---|---|---|---|---|---|---|
| DEV | 3100 | 11655 | `.../sfia-wt-next-git-native-capabilities/projects/sfia-studio-next/web` | `RH4yoPflDEjQ_fNGkWyJd` | 200 | `57307ce68` |
| RECETTE | 3200 | 98699 | `.../sfia-wt-git-native-recette-d55b2aca2/projects/sfia-studio-next/web` | `Yi74NkfLAGLai9dAFf1TF` | 200 | `5432b798c` détaché |

`.next/BUILD_ID` du worktree DEV est `RH4yoPflDEjQ_fNGkWyJd`, identique à la page servie. Le BUILD_ID n'est pas un SHA Git. La correspondance source est celle-ci : le build a été produit dans ce worktree après les modifications et avant le commit ; après le commit, aucun fichier suivi ne diffère de `57307ce68`. L'arbre servi est donc l'arbre de ce commit. GitHub confirme le même arbre racine `9d80771`, le même arbre `web/` `ae2c409` et le même arbre `web/src/` `4eca744d`.

## 4. URLs immuables

- Commit : https://github.com/mcleland147/sfia-workspace/commit/57307ce68fd1919a5b02d4f0723cb0de90503f8a
- Arbre source : https://github.com/mcleland147/sfia-workspace/tree/57307ce68fd1919a5b02d4f0723cb0de90503f8a/projects/sfia-studio-next
- Diff du correctif N07 : https://github.com/mcleland147/sfia-workspace/compare/5432b798c3ffeb284bfdacf74bbefba64e9715ef...57307ce68fd1919a5b02d4f0723cb0de90503f8a
- Diff des neuf commits publiés depuis l'ancien distant : https://github.com/mcleland147/sfia-workspace/compare/2b3c8771a7201fe5e3ee2728ab0fb4c4072ee001...57307ce68fd1919a5b02d4f0723cb0de90503f8a
- Diff cumulé du candidat depuis la merge-base avec main : https://github.com/mcleland147/sfia-workspace/compare/c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4...57307ce68fd1919a5b02d4f0723cb0de90503f8a

Parent désormais accessible : https://github.com/mcleland147/sfia-workspace/commit/5432b798c3ffeb284bfdacf74bbefba64e9715ef

Le diff intégré plus bas est celui de `5432b798c..57307ce68`. Les espaces de fin éventuellement présents dans le patch Git ont été retirés pour le contrôle `git diff --check` du publisher. Le compare GitHub reste le diff byte-exact.

## 5. Architecture obtenue

Le parcours nominal n'a pas de nouvel orchestrateur.

1. Le Pilote demande le bilan, par le brouillon ou par un message équivalent, avec la réalisation jointe. `realizationBilanDraft` dans `bilan-draft.ts` propose une appréciation argumentée. Aucune détection lexicale n'a été ajoutée.
2. `postUserMessageAndNora` dans `service.ts` résout `resolveRealizationContinuityContext`.
3. `continuityContextSnippets` transmet la responsabilité de Nora et les `referenceLines`. `authorizedReaderLines` ne pré-lit plus le contrat, le SDK ni le handoff.
4. `generateNoraReply` applique `buildCognitivePolicy`. L'allowlist opérationnelle expose les lectures D3–D9 déjà construites, sans `read_held_production`. Le bundle D8 est attaché si `attemptId` est présent. Les outils Git sont attachés si l'allowlist contient un nom Git.
5. Nora choisit les consultations. Une erreur d'outil reste un résultat technique. Aucun repli automatique vers un autre outil.
6. `submit_realization_bilan` capture create, complement ou rectify. Studio écrit avec `writeRealizationBilan` s'il possède encore le tour.
7. Les sources du tour dont la couverture est `CONSULTED`, `PARTIAL`, `DENIED`, `NOT_FOUND`, `DISCOVERED` ou `STALE` sont conservées. `matchPieceConsultation` et `derivedSourcesRestricted`, non modifiés, ne traitent comme lectures réussies que `CONSULTED` et `PARTIAL`.
8. Une rectification exige `expectedStateFingerprint`. Un message ordinaire ne produit pas un bilan. Le contexte le dit ; Studio ne soumet pas à la place de Nora.

Continuation, approfondissement et délégation restent les mécanismes déjà présents : `continuation-access.ts`, `read_realization_bilan`, missions de lecture. Ce cycle ne les a pas réécrits. Leur exposition sur le tour de bilan est celle de la politique opérationnelle, prouvée par le test d'allowlist, pas par un nouveau tour LIVE.

## 6. Inventaire des 23 fichiers

Aucun fichier créé. Chaque ligne pointe vers le blob du candidat. Le diff complet suit.

| Fichier | Rôle de la modification | Test associé |
|---|---|---|
| `architecture-technique/nora/convergence-openai-studio/conception-conduite-cognitive-et-delegation.md` | Retire `read_held_production` du tableau d'outils. | aucun |
| `construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md` | Note du 17/12 : l'outil est retiré ; E4/E8 restent le constat d'entrée. | aucun |
| `construction/delivery-history.md` | Trace l'état courant du correctif. | aucun |
| `governance/roadmap.md` | Checkpoint factuel, sans nouvelle doctrine. | aucun |
| `web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts` | `new_proof` lit le fichier au commit tenu via `readGitFile`, avec `restrictIncomingContent`. | finalisation d'analyse |
| `web/src/components/figma/CursorRealizationSurface.tsx` | Le rappel UI qui lisait déjà `/git/file` s'appelle `readProductionAtCommit`. | aucun nouveau |
| `web/src/components/figma/bilan-draft.ts` | Le brouillon demande une appréciation argumentée. | `bilan-draft.test.ts` |
| `web/src/domains/conversation/cognitive-policy.ts` | Retire le nom de l'allowlist et du type. | `cognitive-policy.test.ts` |
| `web/src/domains/conversation/nora-adapter.ts` | Retire la condition d'attache de l'outil. | politique unitaire |
| `web/src/domains/conversation/realization-bilan-tool.ts` | La description distingue déclaration, fait, limite, et n'impose pas la méthode. | bilan PG |
| `web/src/domains/conversation/realization-continuity-context.ts` | Références structurées ; plus de pré-lecture ; un bilan existant peut être approfondi. | `bilan-draft.test.ts` |
| `web/src/domains/conversation/realization-discovery-tools.ts` | `read_recorded_realization` part `production` lit via Git au commit enregistré. | bilan PG |
| `web/src/domains/conversation/service.ts` | Ne réinjecte plus les extraits pré-lus ; conserve les couvertures non réussies. | bilan PG |
| `web/src/domains/proofs/d8-evidence-read.ts` | Supprime `readHeldProduction`. | restitutions et finalisation |
| `web/src/domains/proofs/d8-evidence-tools-sdk.ts` | Supprime l'outil et précise que la liste est une identité, pas un contenu. | politique et analyse |
| `web/src/domains/proofs/realization-analysis.ts` | Le plan substitut et `conductRealizationAnalysis` ne lisent plus les productions. | `studio-c2b`, finalisation |
| `web/src/domains/proofs/realization-bilan.ts` | La projection garde les couvertures non réussies. La validation des lectures réussies ne change pas. | `realization-bilan.pg.test.ts` |
| `web/tests/integration/ml5-c4-triple-restitution.pg.test.ts` | Lecture Git y compris hors inventaire ; refus après détachement. | ce fichier |
| `web/tests/integration/realization-bilan.pg.test.ts` | Bilan historique `d8:read_held_production:` lisible ; une couverture `DENIED` est conservée. | ce fichier |
| `web/tests/integration/studio-c2b-realization-analysis.pg.test.ts` | Les références durables remplacent les noms d'outils dans le journal. | ce fichier |
| `web/tests/integration/studio-realization-analysis-finalization.pg.test.ts` | Lecture Git au commit, refus après détachement, absence de `read_held_production` dans l'analyse substitut. | ce fichier |
| `web/tests/unit/bilan-draft.test.ts` | Branche distincte du chemin ; pas d'interdiction de mise à jour. | ce fichier |
| `web/tests/unit/cognitive-policy.test.ts` | `read_git_file` présent, `read_held_production` absent. | ce fichier |

Blobs du candidat, préfixe `https://github.com/mcleland147/sfia-workspace/blob/57307ce68fd1919a5b02d4f0723cb0de90503f8a/`.

## 7. Suppression et références historiques

`rg readHeldProduction` dans `web/src` ne trouve plus de fonction. L'outil n'est plus dans `d8-evidence-tools-sdk.ts` ni dans `cognitive-policy.ts`. `authorizedReaderLines` ne appelle plus `readAuthorizedContract`, `readSdkOriginalReport`, `readRealizationHandoffReport` ni `readStudioQualification`.

Conservé, et justifié :

- `realization-bilan.ts` : `heldProductionRestricted` accepte encore une référence historique `d8:read_held_production:` à la relecture d'un bilan déjà écrit.
- `CanonicalBilanReading.tsx` : libellé de cette référence. Fichier non modifié par le correctif.
- `matchPieceConsultation` dans `piece-consultation.ts`, non modifié : un succès exige `CONSULTED` ou `PARTIAL`.
- `derivedSourcesRestricted`, non modifié : même filtre. Un `DENIED` enregistré ne restreint pas la relecture.

`read_recorded_realization` ne lit un fichier que s'il est déjà dans `productionPaths`. `readGitFile` sur un autre chemin, exercé par le test de restitution, ne l'ajoute pas à `productionRefs`.

## 8. Preuves de tests — cycle de construction, non rejouées

Environnement : Vitest 3.2.4, worktree de construction, `DATABASE_URL` du lane DEV port 5433 base `sfia_next_dev`, réécrite par la gate vers la base e2e. RECETTE port 5434 non utilisée. SHA testé : arbre de travail ensuite commité `57307ce68`.

| Commande | Résultat | Durée | Moment |
|---|---|---|---|
| `npx vitest run tests/unit/bilan-draft.test.ts tests/unit/cognitive-policy.test.ts` | 2 files, 16 passed | 3.07s | 17:01:50 |
| `npx vitest run` des quatre fichiers d'intégration bilan, finalisation, restitutions, c2b | 3 files passed, 1 failed ; 54 passed, 1 failed | 47.37s | 17:01:57 |
| `npx vitest run tests/integration/studio-c2b-realization-analysis.pg.test.ts` après correction de l'assertion, incluse dans le commit | 1 file, 5 passed | 4.22s | 17:03:08 |
| `npm run build` | succès. Warnings lint préexistants, build non bloqué. BUILD_ID `RH4yoPflDEjQ_fNGkWyJd` | build Next | avant le commit |
| `npx tsc --noEmit --pretty false --incremental false` | exit 2, 122 `error TS`, aucune dans les fichiers du diff | journal `/tmp/n07-tsc.txt` conservé | avant le commit |

L'échec unique du premier passage d'intégration était l'assertion de `studio-c2b` qui cherchait le nom d'outil `read_authorized_contract` dans une référence déjà durable `technical-contract:`. Le fichier commité attend les préfixes durables. Ce second passage est la preuve du fichier commité. Les trois autres fichiers d'intégration n'ont pas été rejoués après cette correction d'assertion, qui ne les concerne pas.

Correspondance T01–T16, preuves du cycle de construction :

- T01–T03 : allowlist unitaire. Déclaration et exposition. Pas de tour modèle réel.
- T04–T06 : `readGitFile` sur la production et sur `docs/side.md`, `productionRefs` inchangé, refus après détachement.
- T07 et T13 : bilan historique avec `d8:read_held_production:` lisible.
- T08–T09 : une entrée `DENIED` est enregistrée et n'est pas une pièce consultée, par le filtre inchangé de `matchPieceConsultation`.
- T10–T11 : mécanismes de continuation et de rectification préexistants ; le contexte ne les interdit plus. LIVE non exécuté.
- T12 : détachement du dépôt refuse la lecture Git.
- T14 : pas de second journal.
- T15 : fonction et outil supprimés ; le diff le montre.
- T16 : contrat, SDK et handoff restent des outils distincts, identifiés dans `realizationReferenceLines`.

Les 122 erreurs TypeScript sont hors de ce diff. Le journal conservé les situe notamment dans `contract-documentary-foundation.pg.test.ts`, `nora-restitution-resource-cas.pg.test.ts`, `cognitive-path-delegation-residual-qa.pg.test.ts`, `governed-realization-remediation.test.ts`, `cognitive-delegation.test.ts`, `integrated-parallel-cognitive-qualification.pg.test.ts`, `consultation-autonomy.pg.test.ts`, `independent-cognitive-delegation.integration.test.ts`, `realization-authority-completion.test.ts`, `independent-delegation-cancel.integration.test.ts`, `capability-effect-admission.pg.test.ts`, `ml5-http-attempt-finops-correlation.test.ts`, `activity-labels.test.ts`. Natures observées : `ProcessEnv` incomplet, types d'invoke de délégation, `realizationOperation` trop large, identifiants dupliqués. Aucune ligne de ce journal ne nomme un fichier du correctif N07.

Fichiers du journal :

- `tests/integration/capability-effect-admission.pg.test.ts`
- `tests/integration/cognitive-path-allocation.pg.test.ts`
- `tests/integration/cognitive-path-delegation-residual-qa.pg.test.ts`
- `tests/integration/cognitive-path-delegation.pg.test.ts`
- `tests/integration/cognitive-path-refusal.pg.test.ts`
- `tests/integration/cognitive-path-web.pg.test.ts`
- `tests/integration/cognitive-work-attachment.pg.test.ts`
- `tests/integration/consultation-autonomy.pg.test.ts`
- `tests/integration/contract-documentary-foundation.pg.test.ts`
- `tests/integration/independent-cognitive-delegation.integration.test.ts`
- `tests/integration/independent-delegation-cancel.integration.test.ts`
- `tests/integration/integrated-parallel-cognitive-qualification.pg.test.ts`
- `tests/integration/knowledge-semantic-consistency.pg.test.ts`
- `tests/integration/ml5-c4-triple-restitution.pg.test.ts`
- `tests/integration/ml5-contract-authority-requalification.pg.test.ts`
- `tests/integration/ml5-documentary-autonomy.pg.test.ts`
- `tests/integration/native-application-turn.pg.test.ts`
- `tests/integration/nora-restitution-resource-cas.pg.test.ts`
- `tests/unit/activity-labels.test.ts`
- `tests/unit/atlas-007-reply-restitution.test.ts`
- `tests/unit/capability-effect-admission.test.ts`
- `tests/unit/cognitive-conduct-boundaries.test.ts`
- `tests/unit/cognitive-delegation.test.ts`
- `tests/unit/cognitive-final-reception.test.ts`
- `tests/unit/cognitive-saturated-attachment.test.ts`
- `tests/unit/cognitive-work-attachment-resolve.test.ts`
- `tests/unit/consultation-autonomy.test.ts`
- `tests/unit/contract-read-tools.test.ts`
- `tests/unit/github-file-update-and-logs.test.ts`
- `tests/unit/governed-realization-remediation.test.ts`
- `tests/unit/ml5-activity-hierarchy.test.ts`
- `tests/unit/ml5-cursor-attempt-invariants.test.ts`
- `tests/unit/ml5-http-attempt-finops-correlation.test.ts`
- `tests/unit/ml5-pdf-extract.test.ts`
- `tests/unit/ml5-provider-emission-frontier.test.ts`
- `tests/unit/ml5-provider-sdk-agents-tool-loop.integration.test.ts`
- `tests/unit/ml5-provider-sdk-frontier.integration.test.ts`
- `tests/unit/ml5-public-web-frontier.test.ts`
- `tests/unit/nora-conversational-conduct.test.ts`
- `tests/unit/provisional-live-max-turns.test.ts`
- `tests/unit/realization-authority-completion.test.ts`
- `tests/unit/shared-consultation-budget.test.ts`

## 9. Réserves

- IMPLEMENTED : le correctif est le commit `57307ce68`, publié et servi en DEV.
- COVERAGE VERIFIED au périmètre exercé : tests unitaires et d'intégration cités, build, identité runtime.
- LIVE/REAL NOT RUN. L'autonomie réelle de Nora n'est pas prouvée par ces tests.
- Réception Morris non prononcée. RECETTE non livrée. N08 non clôturée.
- `tsc` global non vert, erreurs préexistantes hors diff.
- Le plan substitut `d8-nora` n'appelle plus de lecture de production. Ce n'est pas le parcours Pilote.
- L'actualisation du bilan dépend de l'appel `submit_realization_bilan` par Nora, avec `expectedStateFingerprint` pour une rectification.

Préconditions de RECETTE, non engagées : revue favorable de ce pack, puis gate ENV-01 de promotion. Ce cycle ne livre pas la RECETTE.

## 10. Contrôle de non-modification

Ce cycle n'a modifié aucun fichier suivi. Le seul fichier produit est ce Review Pack, hors historique projet. Le push projet est le fast-forward de commits déjà créés. `origin/main` reste `2f075779b`.

## 11. Verdict

**DEV SOURCE PUBLISHED — FULL REVIEW READY**

P01–P05 : candidat, build, fast-forward, HEAD distant et diffs GitHub vérifiés.
P06–P08 : ce pack contient l'inventaire et le diff des 23 fichiers, ainsi que les preuves antérieures identifiées comme telles.
P10–P12 : code non modifié, RECETTE préservée, aucun autre effet Git.

R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## 12. Diff intégral `5432b798c..57307ce68`

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/nora/convergence-openai-studio/conception-conduite-cognitive-et-delegation.md b/projects/sfia-studio-next/architecture-technique/nora/convergence-openai-studio/conception-conduite-cognitive-et-delegation.md
index 0303c1245..86d739f1f 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/convergence-openai-studio/conception-conduite-cognitive-et-delegation.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/convergence-openai-studio/conception-conduite-cognitive-et-delegation.md
@@ -193,7 +193,7 @@ Préserver capitalisation sélective, exactitude des acquis, provenance, distinc
 | Historique — history-tools-sdk.ts | search_conversation_history ; read_conversation_messages |
 | Git — git-read-tools.ts | list_project_git_sources ; read_git_file ; read_git_pdf ; list_git_refs ; list_git_directory ; read_git_pull_request ; list_git_pull_requests ; list_git_pull_request_files ; read_git_commit ; compare_git_refs ; read_git_commit_status |
 | WEB — public-web-search-frontier.ts | public_web_search ; public_web_open_page ; public_web_read_more ; public_web_read_pdf_pages ; public_web_search_in_page |
-| Preuves — ../proofs/d8-evidence-tools-sdk.ts | list_realization_evidence ; read_realization_handoff_report ; read_attempt_workspace_file ; read_evidence_capture_meta ; read_authorized_contract ; read_sdk_original_report ; read_held_production ; read_studio_qualification |
+| Preuves — ../proofs/d8-evidence-tools-sdk.ts | list_realization_evidence ; read_realization_handoff_report ; read_attempt_workspace_file ; read_evidence_capture_meta ; read_authorized_contract ; read_sdk_original_report ; read_studio_qualification. Le contenu d'un fichier Git passe par les capacités Git natives. |
 | Guidance — cognitive-guidance-tools.ts | consult_cognitive_guidance |
 | Production — cursor-contract-production-tool.ts | submit_cursor_contract_production |

diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index beb8f3528..0bbad2b33 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -2,6 +2,8 @@

 **État courant — 14/12/2026 :** N05–N06 intégrés avec réserves ; N07 reçu globalement avec réserves par Morris (§31), intégré sur main ; CI post-merge PASS (§32). N08 NOT RUN. Les checkpoints précédents sont historiques.

+**Note 17/12/2026 — correction d'implémentation, pas une réécriture de ce registre.** L'outil `read_held_production` est retiré. La lecture d'un fichier Git relève des capacités natives. Les lignes E4 et E8 ci-dessous restent le constat d'entrée de décembre ; elles ne décrivent plus un outil exposé à Nora. Les bilans historiques qui portent la référence `d8:read_held_production:` restent consultables.
+
 Date : 2026-12-12 · V0.1 · R5 / ML5 / finalisation N05–N06.
 Statut : périmètre validé par Morris ; fermeture de construction au candidat de ce lot. Les lignes du tableau 2 restent le constat d'entrée. La section 6 porte le résultat. D1 : publication documentaire explicitement autorisée par Morris dans la conversation du 12/12 (« je valide », « tu me fais le document sur Git », puis préparation du prompt). Pas de nouvelle doctrine ni de réception.
 Référence auditée : [ef53e981](https://github.com/mcleland147/sfia-workspace/commit/ef53e9811a055669b1a1921117a1f151d38fef3e), branche `fix/next-governed-realization` ; main c2fd6f0551ae396d07a6e1d108a7b906b1702a43 ; RECETTE rapportée 85835e4f, non observée localement par ChatGPT.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 9e6d173cc..486bcd443 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 17/12/2026 — N08 découplage mission / admission
+## ÉTAT COURANT — 17/12/2026 — N07 correction de l'investigation du bilan
+
+delivery_id N07-INVESTIGATION-AUTONOMY-20261217. Correction d'implémentation sur `fix/next-git-native-capabilities`, à partir de `5432b798c`. Diagnostic de référence : handoff `a1c51db10`. Nora organise l'investigation du bilan ; Studio fournit les références structurées et conserve le bilan. `read_held_production` retiré comme lecture redondante. Les bilans historiques qui citent encore cette référence restent lisibles. RECETTE non livrée dans ce cycle. Qualification LIVE non prononcée. NO RELEASE.
+
+## ÉTAT HISTORIQUE — 17/12/2026 — N08 découplage mission / admission

 delivery_id N08-MISSION-CONTINUITY-DECOUPLE-20261217. Une mission n'est plus un veto global (retrait de `S05_MISSION_BLOCKS_*`). La projection relit l'état propriétaire de la tentative : une tentative AMBIGUOUS n'est plus présentée comme un dispatch en cours. Une préparation `git_native` du tour est restituée comme préparation, et le statut d'outil `PREPARED` n'est plus UNKNOWN. L'ancienne tentative incertaine n'est pas rejouée. Identités de build dans le handoff de ce cycle. ATLAS-018 ouverte jusqu'au retest LIVE/REAL. NO RELEASE. N08 IN PROGRESS.

diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 98905e5e8..a8a2d697f 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Living Roadmap

+## Checkpoint factuel — 17/12/2026 — correction N07 investigation du bilan
+
+Décision Morris de correction d'implémentation, sans nouvelle doctrine. Le bilan de réalisation reste conduit par Nora. Le contexte transmet les identités structurées (dépôt, branche, chemin de fichier, commit) sans prescrire l'ordre des lectures. `read_held_production` n'est plus un outil de lecture : le contenu Git passe par les capacités natives, et une consultation hors inventaire de tentative ne crée pas une production. Le bilan canonique peut enregistrer les consultations transverses, y compris un échec, et être actualisé lorsque le Pilote le demande. La qualification LIVE Atlas n'est pas prononcée par cette construction. RECETTE non modifiée par ce cycle. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.
+
 ## Checkpoint factuel — 17/12/2026 — livraison Git native DEV + RECETTE

 Candidat de construction `fix/next-git-native-capabilities`. Trajectoire : R5 IN PROGRESS, ML5 OPEN, Atlas N08 IN PROGRESS, ATLAS-018 ouverte (retest LIVE/REAL Morris), R6 NOT STARTED, NO RELEASE, NOT ADOPTED. Une mission est une continuité de Nora, pas un blocage global des effets suivants. La publication sur une branche explicitement désignée reste le résultat nominal attendu. Réconciliation Atlas V2 non faite. Les checkpoints ci-dessous restent historiques.
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
index b0a5d6716..5bfd0cb09 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
@@ -16,8 +16,9 @@ import {
   verifyNewProofRef,
 } from "@/domains/proofs/proof-ref-verify";
 import { listEvidenceCapturesForAttempt } from "@/domains/proofs/evidence-captures";
-import { readHeldProduction } from "@/domains/proofs/d8-evidence-read";
-import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
+import { restrictIncomingContent } from "@/domains/execution/handoff-integrity";
+import { PRODUCTION_MAX_BYTES } from "@/domains/execution/restitution-format";
+import { listProjectGitSources, readGitFile } from "@/domains/integrations/resource-service";
 import { assessRealizationDossier } from "@/domains/execution/realization-dossier";
 import { contractRestitutionExpectations } from "@/domains/execution/git-mandate";
 import {
@@ -498,22 +499,34 @@ export async function POST(
       const proofRef = proofCheck.ok ? proofCheck.candidate.ref : newProofRef;
       let proofLimit: string | null = null;
       if (requalifyMode === "new_proof") {
-        const productionRead =
-          proofKind === "capture" || !access.contentAuthorized
-            ? null
-            : await readHeldProduction(
-                {
-                  pilotId: session.pilotId,
-                  projectId,
-                  attemptId,
-                  budget: { remainingCalls: 4, remainingChars: 100_000 },
-                  sourceJournal: createToolSourceJournal(),
-                },
-                proofRef,
-              );
-        const consultedText =
-          productionRead?.coverage === "CONSULTED" ? productionRead.content : null;
-        if (productionRead?.coverage === "PARTIAL") proofLimit = "PARTIAL_CONSULTATION";
+        let consultedText: string | null = null;
+        if (proofKind !== "capture" && access.contentAuthorized && held?.commitSha && held.path) {
+          const repository =
+            held.repository?.trim() ||
+            rawLive?.tripleRestitution?.productions?.repository?.trim() ||
+            "";
+          const sources = repository
+            ? await listProjectGitSources(session.pilotId, projectId)
+            : [];
+          const source = sources.find((item) => item.fullName === repository && item.access === "current");
+          if (source) {
+            try {
+              const file = await readGitFile({
+                pilotId: session.pilotId,
+                projectId,
+                repositoryId: source.repositoryId,
+                path: held.path,
+                ref: held.commitSha,
+              });
+              const text = typeof file.content === "string" ? file.content.trim() : "";
+              const guarded = text ? restrictIncomingContent(text, PRODUCTION_MAX_BYTES) : null;
+              consultedText = guarded && !guarded.restricted && !guarded.tooLarge ? guarded.text : null;
+              if (guarded && (guarded.restricted || guarded.tooLarge)) proofLimit = guarded.reason ?? "CONTENT_RESTRICTED";
+            } catch {
+              consultedText = null;
+            }
+          }
+        }
         const integrated = integrateConsultedProof({
           observations: retainedObservations,
           criteria: acceptanceCriteria,
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index d31678c2d..a12e092c1 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -645,7 +645,7 @@ export function CursorRealizationSurface(props: {
     setResultsOpen((prev) => ({ ...prev, [key]: true }));
   }, [mode, selectedAttempt, contracts]);

-  const readHeldProduction = useCallback((
+  const readProductionAtCommit = useCallback((
     attemptId: string,
     repository: string | null,
     item: HeldPieceFile,
@@ -1369,7 +1369,7 @@ export function CursorRealizationSurface(props: {
           }
           onPanel={setFollowPanel}
           onReadProduction={(item: FollowupProduction) => {
-            readHeldProduction(followedAttempt.attemptId, repository, item);
+            readProductionAtCommit(followedAttempt.attemptId, repository, item);
           }}
           onAction={(action: FollowupAction) => {
             if (action === "stop") void requestStop(followedAttempt.attemptId);
@@ -2490,7 +2490,7 @@ export function CursorRealizationSurface(props: {
                     selectedAttempt.live.tripleRestitution?.handoff.repository ??
                     focusContract?.body.gitScope?.repositoryFullName ??
                     null;
-                  readHeldProduction(selectedAttempt.attemptId, repository, file);
+                  readProductionAtCommit(selectedAttempt.attemptId, repository, file);
                 }}
                 initialSynthesisVariant={props.referencePreview?.variant}
                 identity={{
diff --git a/projects/sfia-studio-next/web/src/components/figma/bilan-draft.ts b/projects/sfia-studio-next/web/src/components/figma/bilan-draft.ts
index bd2d2fe67..1c7564fb4 100644
--- a/projects/sfia-studio-next/web/src/components/figma/bilan-draft.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/bilan-draft.ts
@@ -29,7 +29,7 @@ export function realizationBilanDraft(input: {
     version,
     status,
     "",
-    "Appuie-toi sur le contrat autorisé et les restitutions disponibles pour analyser les résultats de cette réalisation.",
+    "Établis une appréciation argumentée de cette réalisation.",
   ].join("\n");
 }

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
index f8f5e8416..ea45141db 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
@@ -319,7 +319,6 @@ export type CognitivePolicy = {
     | "read_evidence_capture_meta"
     | "read_authorized_contract"
     | "read_sdk_original_report"
-    | "read_held_production"
     | "read_studio_qualification"
     | "public_web_search"
     | "public_web_open_page"
@@ -542,7 +541,6 @@ export function buildCognitivePolicy(
     "read_evidence_capture_meta",
     "read_authorized_contract",
     "read_sdk_original_report",
-    "read_held_production",
     "read_studio_qualification",
     "public_web_search",
     "public_web_open_page",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index bacd5273d..5f381aa23 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1673,7 +1673,6 @@ async function runLiveWithToolsInner(
         policy.toolAllowlist.includes("read_evidence_capture_meta") ||
         policy.toolAllowlist.includes("read_authorized_contract") ||
         policy.toolAllowlist.includes("read_sdk_original_report") ||
-        policy.toolAllowlist.includes("read_held_production") ||
         policy.toolAllowlist.includes("read_studio_qualification"))
     ) {
       const { buildNoraD8EvidenceTools } = await import(
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
index 2b7995357..5d236a26d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
@@ -36,7 +36,7 @@ export function buildRealizationBilanTool(input: { pilotId: string; projectId: s
   return tool({
     name: "submit_realization_bilan",
     description:
-      "Capture the canonical bilan of one realization attempt. Five texts. synthesis is a short orientation. analysis is the substantive examination: confront the authorized contract with the restitutions actually consulted, explain the findings, and distinguish declarations from observed facts. Write short paragraphs. Use a Markdown heading when a part of the reasoning changes, a list when several findings, gaps or consequences are enumerable, and a table when comparing several items is clearer than prose. Do not add a heading, list or table that does not help. Do not impose a fixed number of sections, bullets or words. A simple realization may stay short. A complex one must not be reduced to a paraphrase of the synthesis. gaps, impact and recommendation stay separate. references may carry declared checks with their origin; a declaration is not a Studio verification. operation=create captures the first bilan. operation=complement adds a dated note. operation=rectify replaces the current appreciation. This call does not write. Do not tell the pilot that the bilan is recorded or not recorded. Studio states that durable result once, after it still owns the turn. Do not use this tool for a contract, a human decision, or a Cursor dispatch. A consultation does not call it.",
+      "Capture the canonical bilan of one realization attempt after Nora has conducted the investigation. Five texts. synthesis is a short orientation. analysis is the substantive appreciation: distinguish Cursor declarations, observed facts, partial consultations and verification limits. Write short paragraphs. Use a Markdown heading when a part of the reasoning changes, a list when several findings, gaps or consequences are enumerable, and a table when comparing several items is clearer than prose. Do not add a heading, list or table that does not help. Do not impose a fixed number of sections, bullets or words. A simple realization may stay short. A complex one must not be reduced to a paraphrase of the synthesis. gaps, impact and recommendation stay separate. references may carry declared checks with their origin; a declaration is not a Studio verification. operation=create captures the first bilan. operation=complement adds a dated note. operation=rectify replaces the current appreciation when the Pilot asks to deepen or correct it, with expectedStateFingerprint from read_realization_bilan. Do not call this tool for an ordinary message that does not ask for the bilan. This call does not write. Do not tell the pilot that the bilan is recorded or not recorded. Studio states that durable result once, after it still owns the turn. Do not use this tool for a contract, a human decision, or a Cursor dispatch. A consultation does not call it.",
     parameters: z.object({
       attemptId: z.string().min(3).max(200),
       operation: z.enum(["create", "complement", "rectify"]),
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
index f275874b1..f37f3f158 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
@@ -13,12 +13,6 @@ import {
   loadRealizationAnalysisForContinuity,
   type RealizationAnalysis,
 } from "@/domains/proofs/realization-analysis";
-import {
-  readAuthorizedContract,
-  readRealizationHandoffReport,
-  readSdkOriginalReport,
-  readStudioQualification,
-} from "@/domains/proofs/d8-evidence-read";
 import { resolveStudioRestitutionAccess } from "@/domains/proofs/studio-qualification";

 export const continuityMutationHook: {
@@ -62,6 +56,8 @@ export type RealizationContinuityContext = {
   analysisAvailable: boolean;
   bilanAvailable: boolean;
   bilanFingerprint: string | null;
+  bilanStateFingerprint: string | null;
+  referenceLines: string[];
   opinion: string | null;
   summary: string | null;
   gaps: string[];
@@ -101,6 +97,11 @@ export async function resolveRealizationContinuityContext(input: {
     contractVersion?: number;
     contractFingerprint?: string;
     modelId?: string;
+    gitScope?: {
+      repositoryFullName?: string | null;
+      workBranch?: string | null;
+      baseRef?: string | null;
+    } | null;
   };
   type AttemptLive = {
     restitutionDossierVersion?: number;
@@ -112,8 +113,14 @@ export async function resolveRealizationContinuityContext(input: {
     observations?: Array<{ kind?: string; summary?: string }> | null;
     tripleRestitution?: {
       sdk?: { availability?: string | null } | null;
-      handoff?: { availability?: string | null } | null;
-      productions?: { availability?: string | null } | null;
+      handoff?: { availability?: string | null; path?: string | null; commitSha?: string | null; repository?: string | null } | null;
+      productions?: { availability?: string | null; repository?: string | null; path?: string | null; commitSha?: string | null } | null;
+      productionRefs?: Array<{
+        path?: string | null;
+        repository?: string | null;
+        commitSha?: string | null;
+        availability?: string | null;
+      }> | null;
     } | null;
   };
   let plan: AttemptPlan | null = null;
@@ -197,6 +204,36 @@ export async function resolveRealizationContinuityContext(input: {
     observedSnapshotRef: observed,
     analysisAvailable: Boolean(analysis),
     ...(await canonicalBilanAvailability(input)),
+    referenceLines:
+      status === "authorized"
+        ? realizationReferenceLines({
+            attemptId: attempt.id,
+            contractId: contract?.id ?? plan?.contractId ?? null,
+            contractVersion: contract?.version ?? plan?.contractVersion ?? null,
+            contractFingerprint: contract?.fingerprint ?? plan?.contractFingerprint ?? null,
+            repository:
+              plan?.gitScope?.repositoryFullName ??
+              live?.tripleRestitution?.productions?.repository ??
+              live?.tripleRestitution?.handoff?.repository ??
+              null,
+            workBranch: plan?.gitScope?.workBranch ?? null,
+            baseRef: plan?.gitScope?.baseRef ?? null,
+            sdkIdentified: access.sdkAuthorized,
+            handoffId: access.handoff?.id ?? null,
+            handoffStatus: access.handoff?.status ?? null,
+            handoffPath: live?.tripleRestitution?.handoff?.path ?? null,
+            handoffCommit: live?.tripleRestitution?.handoff?.commitSha ?? null,
+            declaredBranch: access.handoff?.manifest?.git?.branch ?? null,
+            productions: (live?.tripleRestitution?.productionRefs ?? [])
+              .filter((item) => Boolean(item.path?.trim()))
+              .map((item) => ({
+                path: item.path!.trim(),
+                repository: item.repository ?? null,
+                commitSha: item.commitSha ?? null,
+                availability: item.availability ?? null,
+              })),
+          })
+        : [],
     opinion: analysis?.opinion ?? null,
     summary: analysis?.summary ?? null,
     gaps: analysis ? analysis.gaps.map((gap) => `${gap.nature}: ${gap.title}: ${gap.finding}`) : [],
@@ -340,50 +377,77 @@ export async function authorizedReaderLines(input: {
   attemptId: string;
   snapshotRef?: string | null;
 }): Promise<string[]> {
-  const scope = () => ({
+  const context = await resolveRealizationContinuityContext({
     pilotId: input.pilotId,
     projectId: input.projectId,
     attemptId: input.attemptId,
-    snapshotRef: input.snapshotRef ?? null,
-    budget: { remainingCalls: 4, remainingChars: 8_000 },
+    observedSnapshotRef: input.snapshotRef ?? null,
   });
-  const [contract, qualification, handoff, sdk] = await Promise.all([
-    readAuthorizedContract(scope()),
-    readStudioQualification(scope()),
-    readRealizationHandoffReport(scope()),
-    readSdkOriginalReport(scope()),
-  ]);
-  const lines: string[] = [];
-  const contractText = readableText(contract);
-  const instruction = contractText.split("\n").find((line) => line.startsWith("Instruction: "));
-  if (instruction) lines.push(`Contrat consulté. ${instruction.slice(0, 240)}`);
-  const verdict = "verdict" in qualification ? qualification.verdict : null;
-  if (typeof verdict === "string" && verdict.trim()) {
-    lines.push(`Qualification consultée : ${verdict}. Elle reste distincte de l'avis Nora.`);
-  }
-  const handoffText = readableText(handoff);
-  if (handoffText) lines.push(`Passation consultée. ${handoffText.slice(0, 180)}`);
-  const sdkText = readableText(sdk);
-  if (sdkText) lines.push(`Rapport Cursor consulté. ${sdkText.slice(0, 180)}`);
-  return lines;
+  return context.referenceLines;
 }

-function readableText(value: { coverage?: string; content?: string | null }): string {
-  if (value.coverage === "DENIED" || typeof value.content !== "string") return "";
-  return value.content;
+export function realizationReferenceLines(input: {
+  attemptId: string;
+  contractId: string | null;
+  contractVersion: number | null;
+  contractFingerprint: string | null;
+  repository: string | null;
+  workBranch: string | null;
+  baseRef: string | null;
+  sdkIdentified: boolean;
+  handoffId: string | null;
+  handoffStatus: string | null;
+  handoffPath: string | null;
+  handoffCommit: string | null;
+  declaredBranch: string | null;
+  productions: Array<{ path: string; repository: string | null; commitSha: string | null; availability: string | null }>;
+}): string[] {
+  const lines = [
+    "Références structurées de la réalisation. Elles identifient les objets. Elles ne sont pas une lecture déjà faite, ni un ordre de consultation.",
+    `Contrat autorisé : ${input.contractId ?? "non établi"} version ${input.contractVersion ?? "non établie"} empreinte ${input.contractFingerprint ?? "non établie"}.`,
+    `Rapport SDK : ${input.sdkIdentified ? `identifié, sdk-report:${input.attemptId}` : "non identifié"}.`,
+    `Review Handoff : ${input.handoffId ? `identifié, handoff-report:${input.handoffId}, statut ${input.handoffStatus ?? "non établi"}` : "non identifié"}${input.handoffPath ? `, chemin de fichier ${input.handoffPath}` : ""}${input.handoffCommit ? `, commit ${input.handoffCommit}` : ""}.`,
+  ];
+  if (input.repository) lines.push(`Dépôt : ${input.repository}.`);
+  if (input.workBranch) lines.push(`Branche de travail : ${input.workBranch}. Une branche n'est pas un chemin de fichier.`);
+  if (input.declaredBranch && input.declaredBranch !== input.workBranch) {
+    lines.push(`Branche déclarée au manifeste : ${input.declaredBranch}. Une branche n'est pas un chemin de fichier.`);
+  }
+  if (input.baseRef) lines.push(`Référence de base : ${input.baseRef}.`);
+  if (input.productions.length === 0) {
+    lines.push("Production Git structurée : aucune référence de fichier enregistrée sur cette tentative.");
+  } else {
+    for (const item of input.productions.slice(0, 12)) {
+      lines.push(
+        `Production Git structurée : dépôt ${item.repository ?? "non établi"}, chemin de fichier ${item.path}, commit ${item.commitSha ?? "non établi"}, disponibilité ${item.availability ?? "non établie"}.`,
+      );
+    }
+  }
+  lines.push(
+    "Le contenu d'un fichier se consulte avec les capacités Git autorisées, en nommant le dépôt, le chemin et le commit. Une ressource absente de ces références peut être consultée si les droits le permettent. Cette consultation ne l'inscrit pas comme production de la tentative.",
+  );
+  return lines;
 }

 async function canonicalBilanAvailability(input: {
   pilotId: string;
   projectId: string;
   attemptId: string;
-}): Promise<{ bilanAvailable: boolean; bilanFingerprint: string | null }> {
+}): Promise<{ bilanAvailable: boolean; bilanFingerprint: string | null; bilanStateFingerprint: string | null }> {
   const { readRealizationBilan } = await import("@/domains/proofs/realization-bilan");
   const read = await readRealizationBilan(input);
   if (!read.found || read.restricted || !("bilan" in read)) {
-    return { bilanAvailable: false, bilanFingerprint: read.found && read.restricted ? read.contentFingerprint : null };
+    return {
+      bilanAvailable: false,
+      bilanFingerprint: read.found && read.restricted ? read.contentFingerprint : null,
+      bilanStateFingerprint: null,
+    };
   }
-  return { bilanAvailable: true, bilanFingerprint: read.bilan.contentFingerprint };
+  return {
+    bilanAvailable: true,
+    bilanFingerprint: read.bilan.contentFingerprint,
+    bilanStateFingerprint: read.bilan.stateFingerprint,
+  };
 }

 function empty(
@@ -405,6 +469,8 @@ function empty(
     analysisAvailable: false,
     bilanAvailable: false,
     bilanFingerprint: null,
+    bilanStateFingerprint: null,
+    referenceLines: [],
     opinion: null,
     summary: null,
     gaps: [],
@@ -437,17 +503,20 @@ export function continuityContextSnippets(context: RealizationContinuityContext)
     ];
   }
   const lines = [
-    "Continuité de réalisation autorisée. Ne pas demander de recopier les pièces déjà détenues. Ne pas relancer l'analyse initiale.",
+    "Continuité de réalisation autorisée. Lorsque le Pilote demande le bilan de cette réalisation, Nora en organise l'investigation et l'analyse avec les capacités autorisées, puis restitue une appréciation argumentée.",
     `intervention=${context.interventionId ?? "non établie"}`,
     `contrat=${context.contractId ?? "absent"} version=${context.contractVersion ?? "absente"} empreinte=${context.contractFingerprint ?? "absente"}`,
     `tentative=${context.attemptId} dossier=${context.dossierVersion ?? "absente"} qualification=${context.qualificationId ?? "absente"} snapshot=${context.snapshotRef ?? "absent"}`,
+    ...context.referenceLines,
   ];
   if (context.bilanAvailable) {
-    lines.push(`Bilan canonique disponible, empreinte ${context.bilanFingerprint ?? "non établie"}. Le lire avec read_realization_bilan. Ne pas relancer l'analyse et ne pas l'écrire à nouveau.`);
+    lines.push(
+      `Bilan canonique déjà enregistré, empreinte ${context.bilanFingerprint ?? "non établie"}, état ${context.bilanStateFingerprint ?? "non établi"}. Le relire n'empêche pas de l'approfondir. L'actualiser seulement si le Pilote demande de compléter ou de corriger ce bilan. Un message ordinaire n'enregistre pas un nouveau bilan.`,
+    );
   } else if (context.analysisAvailable && context.summary) {
-    lines.push(`Avis historique (${context.opinion ?? "indéterminé"}) : ${context.summary}`);
+    lines.push(`Avis historique (${context.opinion ?? "indéterminé"}) : ${context.summary}. Un avis historique n'est pas un bilan canonique.`);
   } else {
-    lines.push("Bilan canonique absent. Un avis historique n'en est pas un substitut. Ne pas inventer de bilan.");
+    lines.push("Aucun bilan canonique enregistré.");
   }
   for (const criterion of context.criteria) {
     const proofs = criterion.evidenceRefs.join(", ");
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
index d18bc9e8d..e3802cd19 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
@@ -4,21 +4,25 @@
  * Availability is not conformance and not human acceptance.
  */

+import { createHash } from "node:crypto";
 import { z } from "zod";
 import { defineObservedReadTool } from "./activity-purpose";
 import { listCursorAttempts } from "@/domains/execution/cursor-attempt-service";
+import { restrictIncomingContent } from "@/domains/execution/handoff-integrity";
+import { PRODUCTION_MAX_BYTES } from "@/domains/execution/restitution-format";
 import {
-  readHeldProduction,
   readRealizationHandoffReport,
   readSdkOriginalReport,
   type D8EvidenceScope,
 } from "@/domains/proofs/d8-evidence-read";
+import { listProjectGitSources, readGitFile } from "@/domains/integrations/resource-service";
 import {
   chargeReturnedPayload,
   consumeConsultationCall,
   noteConsultationBoundary,
   refundConsultationChars,
   reserveConsultationChars,
+  settleTextConsultation,
 } from "./consultation-budget";
 import { recordToolSource, type ToolSourceJournal } from "./tool-source-journal";
 import { TEXT_READ_MAX_CHARS } from "./text-read-window";
@@ -203,7 +207,13 @@ export async function readRecordedRealization(input: {
         ? await readSdkOriginalReport(scope, request)
         : input.part === "handoff"
           ? await readRealizationHandoffReport(scope, request)
-          : await readHeldProduction(scope, input.path!.trim(), request);
+          : await readRecordedProductionFile({
+              pilotId: input.pilotId,
+              projectId: input.projectId,
+              row,
+              path: input.path!.trim(),
+              request,
+            });
     const readingRecord = reading as {
       coverage?: string;
       reason?: string;
@@ -303,6 +313,78 @@ export async function readRecordedRealization(input: {
   }
 }

+async function readRecordedProductionFile(input: {
+  pilotId: string;
+  projectId: string;
+  row: ListedAttempt;
+  path: string;
+  request: { charOffset?: number; maxChars?: number; expectedSha256?: string };
+}): Promise<Record<string, unknown>> {
+  const hit = (input.row.live.tripleRestitution?.productionRefs ?? []).find((item) => item.path === input.path);
+  const commitSha = hit?.commitSha?.trim() ?? "";
+  const repository =
+    hit?.repository?.trim() ||
+    input.row.live.tripleRestitution?.productions?.repository?.trim() ||
+    input.row.plan.gitScope?.repositoryFullName?.trim() ||
+    "";
+  if (!hit || !commitSha || !repository) {
+    return { coverage: "NOT_FOUND", reason: "PRODUCTION_REFERENCE_INCOMPLETE", content: null, consulted: false };
+  }
+  const sources = await listProjectGitSources(input.pilotId, input.projectId);
+  const source = sources.find((item) => item.fullName === repository && item.access === "current");
+  if (!source) {
+    return { coverage: "DENIED", reason: "REPOSITORY_NOT_ATTACHED", commitSha, content: null };
+  }
+  try {
+    const file = await readGitFile({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      repositoryId: source.repositoryId,
+      path: input.path,
+      ref: commitSha,
+    });
+    const text = typeof file.content === "string" ? file.content.trim() : "";
+    if (!text || file.contentKind === "too_large" || file.contentKind === "binary") {
+      return { coverage: "FOUND", reason: "CONTENT_PRESENT_NOT_CONSULTABLE", commitSha, content: null, consulted: false };
+    }
+    const guarded = restrictIncomingContent(text, PRODUCTION_MAX_BYTES);
+    if (guarded.restricted || guarded.tooLarge || !guarded.text) {
+      return { coverage: "DENIED", reason: guarded.reason ?? "CONTENT_RESTRICTED", commitSha, content: null };
+    }
+    const contentSha = createHash("sha256").update(guarded.text, "utf8").digest("hex");
+    if ((input.request.charOffset ?? 0) > 0 && !input.request.expectedSha256) {
+      return { coverage: "DENIED", reason: "CONTINUATION_IDENTITY_REQUIRED", commitSha, contentSha256: contentSha, content: null };
+    }
+    if (
+      input.request.expectedSha256 &&
+      (input.request.charOffset ?? 0) > 0 &&
+      input.request.expectedSha256.toLowerCase() !== contentSha.toLowerCase()
+    ) {
+      return { coverage: "DENIED", reason: "VERSION_DIVERGED", commitSha, contentSha256: contentSha, content: null };
+    }
+    return settleTextConsultation({
+      content: guarded.text,
+      offset: input.request.charOffset,
+      maxChars: input.request.maxChars,
+      sourceRef: `git-file:${source.repositoryId}:${input.path}@${commitSha}`,
+      fingerprint: contentSha,
+      compose: (view) => ({
+        coverage: view.coverage === "COMPLETE" ? "CONSULTED" : "PARTIAL",
+        content: view.excerpt,
+        commitSha,
+        contentSha256: contentSha,
+        charOffset: view.charOffset,
+        charsReturned: view.charsReturned,
+        totalChars: view.totalChars,
+        nextCharOffset: view.nextCharOffset,
+        consulted: true,
+      }),
+    });
+  } catch {
+    return { coverage: "DENIED", reason: "GIT_READ_REFUSED", commitSha, content: null };
+  }
+}
+
 export function buildRealizationDiscoveryTools(scope: {
   pilotId: string;
   projectId: string;
@@ -321,7 +403,7 @@ export function buildRealizationDiscoveryTools(scope: {
   const readTool = defineObservedReadTool({
     name: "read_recorded_realization",
     description:
-      "Read one already stored result of one named attempt in the current project. Read only. part=sdk reads the SDK report, part=handoff reads the Review Handoff, part=production reads one project file and requires path. Does not dispatch, does not collect again, and does not judge conformance or acceptance. A later page repeats attemptId, part and expectedSha256.",
+      "Read one already stored result of one named attempt in the current project. Read only. part=sdk reads the SDK report, part=handoff reads the Review Handoff, part=production reads one file registered on that attempt, at its recorded commit, through Git, and requires path. A path absent from that attempt is not its production. Other authorized files are read with the Git tools. Does not dispatch, does not collect again, and does not judge conformance or acceptance. A later page repeats attemptId, part and expectedSha256.",
     parameters: z.object({
       attemptId: z.string().min(3).max(200),
       part: z.enum(["sdk", "handoff", "production"]),
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 94bbf2095..17f0a3d5d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -25,7 +25,6 @@ import {
 } from "./cognitive-work";
 import { parseStructuredDossierComposerAttachment } from "./dossier-composer-attachment";
 import {
-  authorizedReaderLines,
   capitalizeResolvedRealization,
   continuityContextSnippets,
   continuityConductorObservation,
@@ -1878,15 +1877,6 @@ export async function postUserMessageAndNora(
       });
     }
   }
-  const readerLines =
-    continuity?.status === "authorized" && ctx.project?.id
-      ? await authorizedReaderLines({
-          pilotId,
-          projectId: ctx.project.id,
-          attemptId: continuity.attemptId,
-          snapshotRef: continuity.snapshotRef,
-        })
-      : [];
   const recentContext = selectRecentMessagesForContext(existing, reserved.userMessageId);
   const contextMessages = recentContext.included;
   let contractTruth = "Vérité contractuelle : aucun contrat enregistré pour ce projet. Une annonce dans le fil n'est pas une preuve.";
@@ -1938,7 +1928,6 @@ export async function postUserMessageAndNora(
         ]
       : []),
     ...(continuity ? continuityContextSnippets(continuity) : []),
-    ...readerLines,
   ];
   continuityConductorObservation.lines = contextSnippets;

@@ -2621,8 +2610,9 @@ export async function postUserMessageAndNora(
           });
         } else {
         const { writeRealizationBilan } = await import("@/domains/proofs/realization-bilan");
+        const keptCoverages = new Set(["CONSULTED", "PARTIAL", "DENIED", "NOT_FOUND", "DISCOVERED", "STALE"]);
         const consulted = (reply.observedToolSources ?? [])
-          .filter((source) => source.coverage === "CONSULTED" || source.coverage === "PARTIAL")
+          .filter((source) => keptCoverages.has(source.coverage))
           .map((source) => ({
             ref: source.ref,
             kind: source.kind,
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
index 7e97ba5ca..33193f3d3 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
@@ -21,7 +21,6 @@ import {
   type ConfineDenyReason,
 } from "./d8-path-confine";
 import { restrictIncomingContent } from "@/domains/execution/handoff-integrity";
-import { PRODUCTION_MAX_BYTES } from "@/domains/execution/restitution-format";
 import {
   fitTextPayload,
   pageTextRead,
@@ -940,327 +939,6 @@ export async function readSdkOriginalReport(scope: D8EvidenceScope, request?: Te
   return delivered.value;
 }

-/**
- * Production held on this attempt at its stored path and commit.
- * A model-supplied repository, SHA or attempt cannot widen the scope.
- */
-export async function readHeldProduction(scope: D8EvidenceScope, path: string, request?: TextReadRequest) {
-  const relativePath = (path || "").trim();
-  if (
-    !relativePath ||
-    relativePath.startsWith("/") ||
-    relativePath.includes("..") ||
-    relativePath.includes("\0")
-  ) {
-    journalD8(scope, {
-      tool: "read_held_production",
-      ref: relativePath || "(empty)",
-      coverage: "DENIED",
-      notes: "path rejected",
-    });
-    return { coverage: "DENIED" as const, reason: "PATH_REJECTED", content: null };
-  }
-  if (scope.budget.remainingCalls <= 0 || scope.budget.remainingChars <= 0) {
-    journalD8(scope, {
-      tool: "read_held_production",
-      ref: relativePath,
-      coverage: "DENIED",
-      notes: "budget exhausted",
-    });
-    return { coverage: "DENIED" as const, reason: "D8_TOOL_BUDGET_EXHAUSTED", content: null };
-  }
-  scope.budget.remainingCalls -= 1;
-  const productionSnapshot = await refuseDivergentSnapshot(scope, "read_held_production");
-  if (productionSnapshot) return productionSnapshot;
-  const attempt = await loadAttempt(scope);
-  if (!attempt) {
-    const out = { coverage: "DENIED" as const, reason: "ATTEMPT_NOT_IN_SCOPE", content: null };
-    journalD8(scope, {
-      tool: "read_held_production",
-      ref: relativePath,
-      coverage: "DENIED",
-      notes: "out of scope",
-    });
-    charge(scope, out);
-    return out;
-  }
-  const access = await resolveStudioRestitutionAccess(scope);
-  if (!access.contentAuthorized) {
-    const out = { coverage: "DENIED" as const, reason: access.reason, content: null };
-    journalD8(scope, {
-      tool: "read_held_production",
-      ref: relativePath,
-      coverage: "DENIED",
-      notes: "repository authority refused",
-    });
-    charge(scope, out);
-    return out;
-  }
-  const live = parseAttemptLive(attempt.resultJson);
-  const matches = (live.tripleRestitution?.productionRefs ?? []).filter((ref) => ref.path === relativePath);
-  const explicit = matches.filter((ref) => ref.repository?.trim());
-  const readable = (items: typeof matches) =>
-    items.filter(
-      (ref) => ref.availability === "accessible" || ref.availability === "publication_observed",
-    );
-  const chosenPool = explicit.length > 0 ? explicit : matches;
-  const readableChosen = readable(chosenPool);
-  const repositories = new Set(readableChosen.map((ref) => (ref.repository ?? "").trim().toLowerCase()));
-  const commits = new Set(readableChosen.map((ref) => (ref.commitSha ?? "").trim().toLowerCase()));
-  if (readableChosen.length > 1 && (repositories.size > 1 || commits.size > 1)) {
-    const out = {
-      coverage: "DENIED" as const,
-      reason: "AMBIGUOUS_PRODUCTION_IDENTITY",
-      content: null,
-    };
-    journalD8(scope, {
-      tool: "read_held_production",
-      ref: relativePath,
-      coverage: "DENIED",
-      notes: "same path in distinct repositories",
-    });
-    charge(scope, out);
-    return out;
-  }
-  const held = readableChosen[0] ?? chosenPool[0] ?? null;
-  if (!held) {
-    const out = { coverage: "NOT_FOUND" as const, reason: "PRODUCTION_NOT_IN_ATTEMPT", content: null };
-    journalD8(scope, {
-      tool: "read_held_production",
-      ref: relativePath,
-      coverage: "NOT_FOUND",
-      notes: "not a production of this attempt",
-    });
-    charge(scope, out);
-    return out;
-  }
-  if (
-    held.currentAccess === "inaccessible" ||
-    held.currentAccess === "unidentified" ||
-    held.currentAccess === "not_collected" ||
-    held.availability === "rejected" ||
-    held.availability === "incoherent" ||
-    held.availability === "inaccessible"
-  ) {
-    const out = {
-      coverage: "DENIED" as const,
-      reason: "PRODUCTION_NOT_PROVABLE",
-      commitSha: held.commitSha,
-      content: null,
-    };
-    journalD8(scope, {
-      tool: "read_held_production",
-      ref: relativePath,
-      coverage: "DENIED",
-      versionOrSha: held.commitSha,
-      notes: "production refused — stored content is not probative",
-    });
-    charge(scope, out);
-    return out;
-  }
-  const commitSha = (held.commitSha ?? "").trim();
-  if (!commitSha) {
-    const out = {
-      coverage: "FOUND" as const,
-      reason: "COMMIT_NOT_IDENTIFIED",
-      content: null,
-      consulted: false,
-    };
-    journalD8(scope, {
-      tool: "read_held_production",
-      ref: relativePath,
-      coverage: "FOUND",
-      notes: "reference identified — commit absent",
-    });
-    charge(scope, out);
-    return out;
-  }
-  let plan: CursorExecutionPlan | null = null;
-  try {
-    plan = JSON.parse(attempt.planJson) as CursorExecutionPlan;
-  } catch {
-    plan = null;
-  }
-  const siblingRepos = new Set(
-    matches.map((ref) => ref.repository?.trim()).filter((value): value is string => Boolean(value)),
-  );
-  const repository =
-    held.repository?.trim() ||
-    (siblingRepos.size === 0
-      ? plan?.gitScope?.repositoryFullName?.trim() ||
-        live.tripleRestitution?.productions?.repository?.trim() ||
-        ""
-      : "");
-  if (!repository) {
-    const out = {
-      coverage: "FOUND" as const,
-      reason: "REPOSITORY_UNRESOLVED",
-      commitSha,
-      content: null,
-      consulted: false,
-    };
-    journalD8(scope, {
-      tool: "read_held_production",
-      ref: relativePath,
-      coverage: "FOUND",
-      versionOrSha: commitSha,
-      notes: "reference identified — repository unresolved",
-    });
-    charge(scope, out);
-    return out;
-  }
-  try {
-    const { listProjectGitSources, readGitCommit, readGitFile } = await import(
-      "@/domains/integrations/resource-service"
-    );
-    const sources = await listProjectGitSources(scope.pilotId, scope.projectId);
-    const source = sources.find((item) => item.fullName === repository && item.access === "current");
-    if (!source) {
-      const out = {
-        coverage: "DENIED" as const,
-        reason: "REPOSITORY_NOT_ATTACHED",
-        commitSha,
-        content: null,
-      };
-      journalD8(scope, {
-        tool: "read_held_production",
-        ref: relativePath,
-        coverage: "DENIED",
-        versionOrSha: commitSha,
-        notes: "repository not attached",
-      });
-      charge(scope, out);
-      return out;
-    }
-    const commit = await readGitCommit({
-      pilotId: scope.pilotId,
-      projectId: scope.projectId,
-      repositoryId: source.repositoryId,
-      ref: commitSha,
-    });
-    if (commit.sha.toLowerCase() !== commitSha.toLowerCase()) {
-      const out = {
-        coverage: "DENIED" as const,
-        reason: "COMMIT_MISMATCH",
-        commitSha,
-        content: null,
-      };
-      journalD8(scope, {
-        tool: "read_held_production",
-        ref: relativePath,
-        coverage: "DENIED",
-        versionOrSha: commitSha,
-        notes: "exact commit refused",
-      });
-      charge(scope, out);
-      return out;
-    }
-    const file = await readGitFile({
-      pilotId: scope.pilotId,
-      projectId: scope.projectId,
-      repositoryId: source.repositoryId,
-      path: relativePath,
-      ref: commit.sha,
-    });
-    const text = typeof file.content === "string" ? file.content.trim() : "";
-    if (!text || file.contentKind === "too_large" || file.contentKind === "binary") {
-      const out = {
-        coverage: "FOUND" as const,
-        reason: file.contentKind === "binary" || file.contentKind === "too_large"
-          ? "CONTENT_PRESENT_NOT_CONSULTABLE"
-          : "CONTENT_EMPTY",
-        commitSha: commit.sha,
-        content: null,
-        consulted: false,
-      };
-      journalD8(scope, {
-        tool: "read_held_production",
-        ref: relativePath,
-        coverage: "FOUND",
-        versionOrSha: commit.sha,
-        notes: "content identified — not consulted",
-      });
-      charge(scope, out);
-      return out;
-    }
-    const guarded = restrictIncomingContent(text, PRODUCTION_MAX_BYTES);
-    if (guarded.restricted || guarded.tooLarge || !guarded.text) {
-      const out = {
-        coverage: "DENIED" as const,
-        reason: guarded.reason ?? "CONTENT_RESTRICTED",
-        commitSha: commit.sha,
-        content: null,
-      };
-      journalD8(scope, {
-        tool: "read_held_production",
-        ref: relativePath,
-        coverage: "DENIED",
-        versionOrSha: commit.sha,
-        notes: "content restricted before model restitution",
-      });
-      charge(scope, out);
-      return out;
-    }
-    const contentSha = createHash("sha256").update(guarded.text, "utf8").digest("hex");
-    if ((request?.charOffset ?? 0) > 0 && !request?.expectedSha256) {
-      const out = { coverage: "DENIED" as const, reason: "CONTINUATION_IDENTITY_REQUIRED", commitSha: commit.sha, contentSha256: contentSha, content: null };
-      journalD8(scope, { tool: "read_held_production", ref: relativePath, coverage: "DENIED", versionOrSha: commit.sha, notes: "continuation without sha" });
-      charge(scope, out);
-      return out;
-    }
-    if (request?.expectedSha256 && request.charOffset && request.charOffset > 0 && request.expectedSha256.toLowerCase() !== contentSha.toLowerCase()) {
-      const out = { coverage: "DENIED" as const, reason: "VERSION_DIVERGED", commitSha: commit.sha, contentSha256: contentSha, content: null };
-      journalD8(scope, { tool: "read_held_production", ref: relativePath, coverage: "DENIED", versionOrSha: commit.sha, notes: "sha diverged" });
-      charge(scope, out);
-      return out;
-    }
-    const delivered = deliverPagedText(scope, guarded.text, request, (page) => ({
-      coverage: page.coverage,
-      commitSha: commit.sha,
-      content: page.excerpt,
-      charOffset: page.charOffset,
-      charsReturned: page.charsReturned,
-      totalChars: page.totalChars,
-      nextCharOffset: page.nextCharOffset,
-      charLength: page.charLength,
-      byteLength: page.utf8Bytes,
-      contentSha256: contentSha,
-      consulted: page.coverage === "CONSULTED",
-    }));
-    if (!delivered.ok) {
-      const out = { ...refusedPage(delivered.reason), commitSha: commit.sha };
-      journalD8(scope, { tool: "read_held_production", ref: relativePath, coverage: "DENIED", versionOrSha: commit.sha, notes: delivered.reason });
-      charge(scope, out);
-      return out;
-    }
-    journalD8(scope, {
-      tool: "read_held_production",
-      ref: relativePath,
-      durableRef: `git-file:${source.repositoryId}:${relativePath}@${commit.sha}`,
-      coverage: delivered.value.coverage === "PARTIAL" ? "PARTIAL" : "CONSULTED",
-      versionOrSha: commit.sha,
-      notes: delivered.value.coverage === "PARTIAL" ? "content partial" : "content consulted at exact commit",
-    });
-    return delivered.value;
-  } catch {
-    const out = {
-      coverage: "DENIED" as const,
-      reason: "GIT_READ_REFUSED",
-      commitSha,
-      content: null,
-    };
-    journalD8(scope, {
-      tool: "read_held_production",
-      ref: relativePath,
-      coverage: "DENIED",
-      versionOrSha: commitSha,
-      notes: "exact read refused",
-    });
-    charge(scope, out);
-    return out;
-  }
-}
-
 /** Contract stored on this attempt. The model cannot substitute another contract. */
 export async function readAuthorizedContract(scope: D8EvidenceScope, request?: TextReadRequest) {
   if (scope.budget.remainingCalls <= 0 || scope.budget.remainingChars <= 0) {
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-tools-sdk.ts b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-tools-sdk.ts
index ce76fb7a4..2a189f26d 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-tools-sdk.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-tools-sdk.ts
@@ -7,7 +7,6 @@ import {
   readAttemptWorkspaceFile,
   readAuthorizedContract,
   readEvidenceCaptureMeta,
-  readHeldProduction,
   readRealizationHandoffReport,
   readSdkOriginalReport,
   readStudioQualification,
@@ -45,7 +44,7 @@ export async function buildNoraD8EvidenceTools(scope: D8ToolBuildScope) {
     tool({
       name: "list_realization_evidence",
       description:
-        "Liste les pièces D8 autorisées de la tentative (handoff, captures, workspace). Métadonnées seulement — ne pas inventer de chemins.",
+        "Identifie les pièces de cette tentative : handoff, captures, workspace et références Git structurées (dépôt, chemin de fichier, commit). Métadonnées seulement. Une branche n'est pas un chemin. Le contenu d'un fichier se lit avec les capacités Git natives.",
       parameters: z.object({}),
       execute: async () => listRealizationEvidence(d8),
     }),
@@ -89,16 +88,6 @@ export async function buildNoraD8EvidenceTools(scope: D8ToolBuildScope) {
       parameters: z.object(page),
       execute: async (args) => readSdkOriginalReport(d8, args),
     }),
-    tool({
-      name: "read_held_production",
-      description:
-        "Lit une production Git déjà détenue par cette tentative, à son chemin et son commit enregistrés. Un dépôt, un SHA ou une tentative fournis en plus sont ignorés.",
-      parameters: z.object({
-        path: z.string().min(1).max(400),
-        ...page,
-      }),
-      execute: async (args) => readHeldProduction(d8, args.path, args),
-    }),
     tool({
       name: "read_studio_qualification",
       description:
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts
index 72dac42ca..156dbec34 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts
@@ -12,7 +12,6 @@ import { newId } from "@/lib/ids";
 import {
   listRealizationEvidence,
   readAuthorizedContract,
-  readHeldProduction,
   readRealizationHandoffReport,
   readSdkOriginalReport,
   readStudioQualification,
@@ -23,13 +22,14 @@ import { resolveStudioRestitutionAccess } from "./studio-qualification";
 export const REALIZATION_ANALYSIS_PREFIX = "REALIZATION_ANALYSIS:";

 export const REALIZATION_ANALYSIS_TOOL_INSTRUCTION = [
-  "OUTILS DE LECTURE, bornés à cette tentative :",
+  "Capacités de lecture disponibles pour cette tentative, sans ordre imposé :",
   "- read_authorized_contract",
   "- read_sdk_original_report",
   "- read_realization_handoff_report",
-  "- read_held_production pour une production déjà détenue",
   "- read_studio_qualification",
-  "- list_realization_evidence ne consulte pas le contenu",
+  "- list_realization_evidence identifie des pièces et ne consulte pas leur contenu",
+  "Le contenu d'un fichier Git se lit avec les capacités Git natives, au dépôt, au chemin et au commit choisis.",
+  "Une ressource absente de l'inventaire de la tentative peut rester consultable. Cette consultation ne l'inscrit pas comme production de la tentative.",
   "Une pièce listée, une métadonnée de capture ou un fichier non ouvert n'est pas une source consultée.",
   "Ne modifie ni le verdict Studio, ni Git, ni le contrat, ni la trajectoire.",
 ].join("\n");
@@ -369,18 +369,11 @@ export async function executeRealizationToolPlan(input: {
     calls -= 1;
     return null;
   };
-  const listed = (await call("list_realization_evidence", {})) as {
-    pieces?: Array<{ kind?: string; path?: string }>;
-  } | null;
+  await call("list_realization_evidence", {});
   await call("read_authorized_contract", {});
   await call("read_sdk_original_report", {});
   await call("read_realization_handoff_report", {});
   await call("read_studio_qualification", {});
-  for (const piece of listed?.pieces ?? []) {
-    if (piece.kind === "GIT_PRODUCTION" && piece.path) {
-      await call("read_held_production", { path: piece.path });
-    }
-  }
   const override = process.env.SFIA_REALIZATION_ANALYSIS_REPLY?.trim();
   if (override) return { content: override, calls };
   const consultedRefs = input.journal.entries.filter(consulted).map((entry) => entry.ref);
@@ -426,19 +419,12 @@ export async function conductRealizationAnalysis(input: {
     budget: { remainingCalls: 16, remainingChars: 200_000 },
     sourceJournal: journal,
   };
-  const listed = await listRealizationEvidence(scope);
+  await listRealizationEvidence(scope);
   const contract = await readAuthorizedContract(scope);
   const sdk = await readSdkOriginalReport(scope);
   const handoff = await readRealizationHandoffReport(scope);
   const qualification = await readStudioQualification(scope);
-  const productions = [];
-  for (const piece of listed.pieces ?? []) {
-    const item = piece as { kind?: string; path?: string };
-    if (item.kind === "GIT_PRODUCTION" && item.path) {
-      productions.push(await readHeldProduction(scope, item.path));
-    }
-  }
-  const readings = { contract, sdk, handoff, qualification, productions, journal: journal.entries.slice() };
+  const readings = { contract, sdk, handoff, qualification, productions: [] as unknown[], journal: journal.entries.slice() };
   if (!input.replyText?.trim()) {
     return { status: "unavailable" as const, analysis: null, readings };
   }
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
index bcfb4d2cb..59f6db813 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
@@ -1288,7 +1288,8 @@ export function projectBilanSurfaces(input: {
 }) {
   const factsKnown = input.dossierFacts != null;
   const sourcesKnown = input.consultedSources != null;
-  const consulted = (input.consultedSources ?? []).filter((item) => item.coverage === "CONSULTED" || item.coverage === "PARTIAL");
+  const visibleCoverages = new Set(["CONSULTED", "PARTIAL", "DENIED", "NOT_FOUND", "DISCOVERED", "STALE"]);
+  const consulted = (input.consultedSources ?? []).filter((item) => visibleCoverages.has(item.coverage));
   return {
     analysis: {
       synthesis: input.bilan.synthesis,
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
index 119cc3dee..4d01627dc 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
@@ -48,8 +48,8 @@ import { POST as postDispatch } from "@/app/api/projects/[projectId]/realization
 import { requireStudioSession } from "@/domains/identity/session";
 import { getTechnicalContract } from "@/domains/execution/technical-contract";
 import { contractRestitutionExpectations } from "@/domains/execution/git-mandate";
-import { readAttemptWorkspaceFile, readHeldProduction, readSdkOriginalReport, readStudioQualification } from "@/domains/proofs/d8-evidence-read";
-import { listProjectGitSources } from "@/domains/integrations/resource-service";
+import { readAttemptWorkspaceFile, readSdkOriginalReport, readStudioQualification } from "@/domains/proofs/d8-evidence-read";
+import { listProjectGitSources, readGitFile } from "@/domains/integrations/resource-service";
 import {
   authorizedReaderLines,
   resolveRealizationContinuityContext,
@@ -1438,7 +1438,7 @@ describe("C4 triple restitution", () => {
       projectId: ready.seeded.projectId,
       attemptId: ready.attemptId,
     });
-    expect(lines.join("\n")).toContain("Rapport Cursor consulté");
+    expect(lines.join("\n")).toContain("Rapport SDK : identifié");
     const sdk = await readSdkOriginalReport({
       pilotId: ready.seeded.pilotId,
       projectId: ready.seeded.projectId,
@@ -1545,9 +1545,30 @@ describe("C4 triple restitution", () => {
       attemptId: ready.attemptId,
       budget: { remainingCalls: 4, remainingChars: 8000 },
     };
-    const file = await readHeldProduction(scope, "docs/note.md");
-    expect(file.coverage).toBe("CONSULTED");
+    const file = await readGitFile({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      repositoryId: attached.repo.id,
+      path: "docs/note.md",
+      ref: sha,
+    });
     expect(file.content).toContain("note parcours B");
+    const outsideSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/parcours-b-side", {
+      "docs/side.md": "hors inventaire",
+    });
+    const outside = await readGitFile({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      repositoryId: attached.repo.id,
+      path: "docs/side.md",
+      ref: outsideSha,
+    });
+    expect(outside.content).toContain("hors inventaire");
+    const storedAfter = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
+    )[0]!;
+    const refsAfter = (JSON.parse(storedAfter.resultJson) as CursorLiveProjection).tripleRestitution?.productionRefs ?? [];
+    expect(refsAfter.some((item) => item.path === "docs/side.md")).toBe(false);
     const continuity = await resolveRealizationContinuityContext({
       pilotId: ready.seeded.pilotId,
       projectId: ready.seeded.projectId,
@@ -1562,12 +1583,13 @@ describe("C4 triple restitution", () => {
     });
     expect(sdkAfter.coverage).toBe("CONSULTED");
     expect(sdkAfter.content).toContain("Rapport documentaire");
-    const fileAfter = await readHeldProduction(
-      { ...scope, budget: { remainingCalls: 2, remainingChars: 4000 } },
-      "docs/note.md",
-    );
-    expect(fileAfter.coverage).toBe("DENIED");
-    expect(fileAfter.content).toBeNull();
+    await expect(readGitFile({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      repositoryId: attached.repo.id,
+      path: "docs/note.md",
+      ref: sha,
+    })).rejects.toThrow();
     const again = await collectTripleRestitution({
       pilotId: ready.seeded.pilotId,
       projectId: ready.seeded.projectId,
diff --git a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
index a8437648a..3a4161b56 100644
--- a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
@@ -47,7 +47,6 @@ import { createToolSourceJournal } from "@/domains/conversation/tool-source-jour
 import { resolutionStats, runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";
 import {
   readAuthorizedContract,
-  readHeldProduction,
   readRealizationHandoffReport,
   readSdkOriginalReport,
 } from "@/domains/proofs/d8-evidence-read";
@@ -1280,11 +1279,9 @@ describe("canonical realization bilan", () => {
     const contractRead = await readAuthorizedContract(scope);
     const sdkRead = await readSdkOriginalReport(scope);
     const handoffRead = await readRealizationHandoffReport(scope);
-    const missingProduction = await readHeldProduction(scope, "secret/not-a-production.md");
     expect(contractRead.coverage).toBe("CONSULTED");
     expect(sdkRead.coverage).toBe("CONSULTED");
     expect(handoffRead.coverage).toBe("CONSULTED");
-    expect(missingProduction.coverage).toBe("NOT_FOUND");
     const consultedRefs = journal.entries.filter((item) => item.coverage === "CONSULTED").map((item) => item.ref);
     expect(consultedRefs).toContain(`technical-contract:${world.contractId}`);
     expect(consultedRefs).toContain(`sdk-report:${world.attemptId}`);
@@ -1299,12 +1296,17 @@ describe("canonical realization bilan", () => {
         { ref: `d8:read_sdk_original_report:${world.attemptId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: sdkFingerprint },
         { ref: `d8:read_realization_handoff_report:${handoffId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: handoffSha },
         { ref: "d8:read_held_production:procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md", kind: "REPORT", coverage: "CONSULTED", versionOrSha: commitSha },
+        { ref: `git-file:${repositoryId}:docs/side.md@${commitSha}`, kind: "GIT", coverage: "DENIED", versionOrSha: commitSha },
       ],
       turnFence: fence,
     });
     expect(created.result).toBe("created");
     const open = await readRealizationBilan(world);
     expect(open.found && !open.restricted).toBe(true);
+    if (open.found && !open.restricted) {
+      expect(open.bilan.consulted?.some((item) => item.coverage === "DENIED" && item.ref.includes("docs/side.md"))).toBe(true);
+      expect(open.bilan.consulted?.some((item) => item.coverage === "CONSULTED" && item.ref.includes("read_held_production"))).toBe(true);
+    }
     const paraphrase = "Le bilan historique reste lisible tant que les pièces le sont.";
     const messageId = newId("msg");
     const convs = await db.select().from(conversations).where(eq(conversations.preparationId, world.preparationId));
diff --git a/projects/sfia-studio-next/web/tests/integration/studio-c2b-realization-analysis.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/studio-c2b-realization-analysis.pg.test.ts
index 2da9623c1..d3ab14aa7 100644
--- a/projects/sfia-studio-next/web/tests/integration/studio-c2b-realization-analysis.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/studio-c2b-realization-analysis.pg.test.ts
@@ -348,9 +348,9 @@ describe.skipIf(!hasDb)("C2B realization analysis", () => {
       contractFingerprint: "fp-c2b",
     });
     const consulted = probed.readings.journal.filter((entry) => entry.coverage === "CONSULTED").map((entry) => entry.ref);
-    expect(consulted.some((ref) => ref.includes("read_authorized_contract"))).toBe(true);
-    expect(consulted.some((ref) => ref.includes("read_sdk_original_report"))).toBe(true);
-    expect(consulted.some((ref) => ref.includes("read_realization_handoff_report"))).toBe(true);
+    expect(consulted.some((ref) => ref.startsWith("technical-contract:"))).toBe(true);
+    expect(consulted.some((ref) => ref.startsWith("sdk-report:"))).toBe(true);
+    expect(consulted.some((ref) => ref.startsWith("handoff-report:"))).toBe(true);
     expect(consulted.some((ref) => ref.includes("read_held_production"))).toBe(false);
     expect(probed.readings.sdk.content).toContain("annoncé PASS");
     expect(probed.readings.handoff.content).toContain("annoncé PASS");
diff --git a/projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts
index 61b8ad9aa..8d324c214 100644
--- a/projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts
@@ -18,7 +18,6 @@ import { db } from "@/db/client";
 import { effectAttempts, realizationQualifications } from "@/db/schema";
 import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
 import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
-import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
 import {
   authorizeCursorExecution,
   dispatchCursorExecution,
@@ -47,11 +46,10 @@ import {
   attachRepositoryToProject,
   detachProjectLink,
 } from "@/domains/integrations/project-link-service";
-import { listGitRefs } from "@/domains/integrations/resource-service";
+import { listGitRefs, readGitFile } from "@/domains/integrations/resource-service";
 import { resetScriptedStore, scriptedPutTree } from "@/domains/integrations/scripted-github-provider";
 import { POST } from "@/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route";
 import { requireStudioSession } from "@/domains/identity/session";
-import { readHeldProduction } from "@/domains/proofs/d8-evidence-read";
 import {
   analyzePersistedRealization,
   loadRealizationAnalysisForContinuity,
@@ -279,34 +277,23 @@ describe("realization analysis finalization", () => {
     const stored = live.tripleRestitution?.productionRefs?.find((item) => item.path === "docs/widget.md");
     expect(stored?.availability).toBe("accessible");
     expect(stored?.content ?? null).toBeNull();
-    const journal = createToolSourceJournal();
-    const read = await readHeldProduction(
-      {
-        pilotId: attached.seeded.pilotId,
-        projectId: attached.seeded.projectId,
-        attemptId,
-        budget: { remainingCalls: 4, remainingChars: 100_000 },
-        sourceJournal: journal,
-      },
-      "docs/widget.md",
-    );
-    expect(read.coverage).toBe("CONSULTED");
+    const read = await readGitFile({
+      pilotId: attached.seeded.pilotId,
+      projectId: attached.seeded.projectId,
+      repositoryId: attached.repo.id,
+      path: "docs/widget.md",
+      ref: stored?.commitSha ?? "",
+    });
     expect(read.content).toContain("processWidget");
-    expect("commitSha" in read ? read.commitSha : null).toBe(stored?.commitSha);
-    expect(journal.entries.some((entry) => entry.coverage === "CONSULTED" && entry.ref.includes("docs/widget.md"))).toBe(true);
+    expect((read.provenance.commitSha ?? "").toLowerCase()).toBe((stored?.commitSha ?? "").toLowerCase());
     await detachProjectLink(attached.seeded.pilotId, attached.seeded.projectId, attached.linkId);
-    const refused = await readHeldProduction(
-      {
-        pilotId: attached.seeded.pilotId,
-        projectId: attached.seeded.projectId,
-        attemptId,
-        budget: { remainingCalls: 4, remainingChars: 100_000 },
-        sourceJournal: createToolSourceJournal(),
-      },
-      "docs/widget.md",
-    );
-    expect(refused.coverage).toBe("DENIED");
-    expect(refused.content).toBeNull();
+    await expect(readGitFile({
+      pilotId: attached.seeded.pilotId,
+      projectId: attached.seeded.projectId,
+      repositoryId: attached.repo.id,
+      path: "docs/widget.md",
+      ref: stored?.commitSha ?? "",
+    })).rejects.toThrow();
   }, 60_000);

   it("uses the same analysis owner for the automatic path and the explicit call", async () => {
@@ -335,8 +322,8 @@ describe("realization analysis finalization", () => {
     const analysis = parseRealizationAnalysis(stored.limitsJson);
     expect(analysis?.provenance).toBe("NORA_SUBSTITUTE");
     expect(analysis?.qualificationId).toBe(stored.id);
-    expect(analysis?.consultedRefs.some((ref) => ref.includes("read_authorized_contract"))).toBe(true);
-    expect(analysis?.consultedRefs.some((ref) => ref.includes("read_held_production"))).toBe(true);
+    expect(analysis?.consultedRefs.some((ref) => ref.includes("read_authorized_contract") || ref.startsWith("technical-contract:"))).toBe(true);
+    expect(analysis?.consultedRefs.some((ref) => ref.includes("read_held_production"))).toBe(false);
     const explicit = await analyzePersistedRealization({
       pilotId: attached.seeded.pilotId,
       projectId: attached.seeded.projectId,
diff --git a/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts b/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts
index 40edd271b..9577db2f6 100644
--- a/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts
@@ -1,5 +1,10 @@
 import { describe, expect, it } from "vitest";
 import { offerComposerDraft, realizationBilanDraft } from "@/components/figma/bilan-draft";
+import {
+  continuityContextSnippets,
+  realizationReferenceLines,
+  type RealizationContinuityContext,
+} from "@/domains/conversation/realization-continuity-context";
 import { bilanEffectLabel, storedBilanEffect } from "@/domains/conversation/turn-projection";
 import { gitFileConsultation } from "@/components/figma/CanonicalBilanReading";
 import { bilanPresenceFromApiBody } from "@/components/figma/RealizationFollowup";
@@ -16,9 +21,70 @@ describe("realization bilan draft", () => {
     expect(text).toContain("Peux-tu établir le bilan");
     expect(text).toContain("Contrat : version 2.");
     expect(text).toContain("Terminée");
+    expect(text).toContain("appréciation argumentée");
+    expect(text).not.toContain("restitutions disponibles");
     expect(text).not.toContain("tctr_");
   });

+  it("names file path and branch separately and does not forbid a later bilan update", () => {
+    const references = realizationReferenceLines({
+      attemptId: "efx_1",
+      contractId: "tctr_1",
+      contractVersion: 1,
+      contractFingerprint: "a".repeat(64),
+      repository: "mcleland147/sfia-workspace",
+      workBranch: "docs/atlas-documentation",
+      baseRef: "main",
+      sdkIdentified: true,
+      handoffId: "rhf_1",
+      handoffStatus: "INCOMPLETE",
+      handoffPath: "sfia-review-handoff/latest-chatgpt-review.md",
+      handoffCommit: "f5e2145b091d8219ced64aa584c8e9e4a532524c",
+      declaredBranch: null,
+      productions: [{
+        path: "atlas/architecture/systeme-documentaire/parcours-revision-concurrence-interruption.md",
+        repository: "mcleland147/sfia-workspace",
+        commitSha: "f5e2145b091d8219ced64aa584c8e9e4a532524c",
+        availability: "accessible",
+      }],
+    });
+    const text = references.join("\n");
+    expect(text).toContain("chemin de fichier atlas/architecture/systeme-documentaire/parcours-revision-concurrence-interruption.md");
+    expect(text).toContain("Branche de travail : docs/atlas-documentation");
+    expect(text).toContain("Une branche n'est pas un chemin de fichier.");
+    const context: RealizationContinuityContext = {
+      status: "authorized",
+      attemptId: "efx_1",
+      interventionId: null,
+      contractId: "tctr_1",
+      contractVersion: 1,
+      contractFingerprint: "a".repeat(64),
+      qualificationId: null,
+      dossierVersion: 1,
+      snapshotRef: null,
+      observedSnapshotRef: null,
+      analysisAvailable: false,
+      bilanAvailable: true,
+      bilanFingerprint: "b".repeat(64),
+      bilanStateFingerprint: "c".repeat(64),
+      referenceLines: references,
+      opinion: null,
+      summary: null,
+      gaps: [],
+      recommendations: [],
+      criteria: [],
+      establishedGaps: [],
+      declarations: [],
+      operationalFacts: [],
+    };
+    const snippets = continuityContextSnippets(context).join("\n");
+    expect(snippets).toContain("organise l'investigation");
+    expect(snippets).toContain("chemin de fichier atlas/architecture");
+    expect(snippets).not.toContain("Ne pas l'écrire à nouveau");
+    expect(snippets).not.toContain("Ne pas relancer l'analyse");
+    expect(snippets).toContain("Un message ordinaire n'enregistre pas un nouveau bilan");
+  });
+
   it("does not ask to regenerate when discussing an existing bilan", () => {
     const text = realizationBilanDraft({
       intent: "discuss-bilan",
diff --git a/projects/sfia-studio-next/web/tests/unit/cognitive-policy.test.ts b/projects/sfia-studio-next/web/tests/unit/cognitive-policy.test.ts
index 4f8ea67c0..9b2ab59e7 100644
--- a/projects/sfia-studio-next/web/tests/unit/cognitive-policy.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/cognitive-policy.test.ts
@@ -147,6 +147,14 @@ describe("cognitive policy — TEST vs OPERATIONAL separation", () => {
     expect(p.toolAllowlist).toContain("read_git_pull_request");
   });

+  it("exposes native git reads on a realization bilan turn and not read_held_production", () => {
+    const p = buildCognitivePolicy("Peux-tu établir le bilan de la réalisation ?", "TEST_BOUNDARY");
+    expect(p.toolAllowlist).toContain("read_git_file");
+    expect(p.toolAllowlist).toContain("submit_realization_bilan");
+    expect(p.toolAllowlist).toContain("read_authorized_contract");
+    expect(p.toolAllowlist).not.toContain("read_held_production");
+  });
+
   it("maxTurns follows policy budget without silent hard cap of 12", () => {
     const prevLane = process.env.STUDIO_LANE;
     const prevPolicy = process.env.SFIA_COG_PROVISIONAL_POLICY;
```
