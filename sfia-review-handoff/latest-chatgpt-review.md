# Review Pack FULL — intégration Git du candidat Atlas N08

Date : 23/12/2026, 07:45 Europe/Paris.
Cycle : Cycle 13, PR Readiness, bloc post-merge. Profil Critical.
Mandat : GO Morris du 18/12/2026, exécuté le 23/12/2026.
Verdict : INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED — WITH CARRIED RESERVES.

N07 CLOSED WITH CARRIED RESERVES.
N08 ACCEPTED WITH CARRIED RESERVES.
ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
Aucun statut d'anomalie n'a été modifié par ce cycle.

## 1. Contrat

Intégrer sur main le candidat reçu, sans nouveau développement, sans redéploiement, sans suppression de branche, sans promotion.
Commit produit : N/A — ALREADY COMMITTED.
Push produit : PUSH ALREADY CURRENT. La branche distante était déjà `ddc71341ab7fc2ff24f633b54ac5e1b52ca5eb42`.

## 2. Git initial

Dépôt : mcleland147/sfia-workspace.
Worktree : /Users/morris/Projects/sfia-wt-next-git-native-capabilities.
Branche : fix/next-git-native-capabilities.
HEAD local initial : d46037e098d6da055d0decf768246dc30fe4ec43, en retard de six commits documentaires sur origin.
Alignement : `git merge --ff-only origin/fix/next-git-native-capabilities`.
HEAD après alignement : ddc71341ab7fc2ff24f633b54ac5e1b52ca5eb42.
Arbre : 07beefd289b1590ea9ce1a893a5e72a4471a0661.
origin/main avant merge : 2f075779b77af35524445ef643998c69caa745c5.
Merge-base : c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4.
Divergence : 54 commits candidat, 2 commits main.
Worktree propre hors `.tmp-sfia-review/` et `projects/sfia-studio-next/web/.tmp-sfia-review/`.
Le worktree RECETTE `/Users/morris/Projects/sfia-wt-recette-d46037e09` est resté détaché sur d46037e09. Il n'a pas été modifié.

Les six commits entre d46037e09 et ddc71341 ne touchent que quatre documents :
roadmap.md, dossier-qualification-integree.md, campagne-atlas/README.md, cadrage-correctif-performances-bilans.md.
Arbre web identique : a6767e276c3f9e21beaa08531980a348b0342f46.

## 3. Sources

Méthode lue depuis le worktree candidat, dont le routing guide et le template v2.6. Gouvernance Next : roadmap au checkpoint N08, environnements, versioning, product-version.ts = 0.0.0-dev, NO RELEASE. Preuves progressive-activity et handoff de livraison c01264f51, blob 7064964fb25283adb5f54d07f09bc9a9590049f4, consultés. Les décisions citées par le mandat n'ont pas été modifiées.

## 4. Revue prospective

`git merge-tree --write-tree origin/main origin/fix/next-git-native-capabilities` a produit l'arbre e69175d9e22b8c51ef1b0fcaab5256891f2ed610 sans conflit.
Le fichier Atlas V2 est absent de la merge-base et du tip candidat. Il est présent sur main, blob 003e94c7f1c32c43dcd7116b915cd0a32345f0ce, commit métier 58d66a425947859b8c0e9c102dcdf63777e14c00, PR #710.
Après merge, main conserve ce blob.
La comparaison à deux points `main..candidat` affiche ce fichier comme supprimé parce qu'il n'existe pas sur le tip candidat. Ce n'est pas le résultat de la fusion.

Hors Next, le candidat ajoute seulement :
sfia-review-evidence/atlas-007/README.md
sfia-review-evidence/atlas-007/manifest.json
sfia-review-evidence/atlas-007/test-summary.txt
Provenance déclarée : livraison ATLAS-GIT-CAPITALISATION-FINAL-20261216, SHA a70fcb6c1f0ca8a3a584de9fcfd8a9e11046c3a9, schéma 033. Pas de secret. Le hash de sauvegarde est une empreinte, pas un dump. Fichiers conservés.

Scripts CI : suppression de `SFIA_REALIZATION_ANALYSIS_LIVE` dans run-controls.sh et setup.ts. Le symbole n'existe plus sous `web/src`. Les tests C3 se contentent de le supprimer s'il est présent. Les contrôles CI forcent toujours STUDIO_LANE=CI, fournisseur GitHub scripted, OPENAI_API_KEY vide, isolation synthétique. Aucun contrôle obligatoire n'a été retiré.

`git diff --check` signale des espaces de fin de ligne déjà présents dans le candidat, notamment campagne-atlas/README.md. Ce cycle ne les a pas corrigés : aucune régularisation documentaire n'était nécessaire pour l'intégration, et la CI requise a réussi.

## 5. Index du diff candidat contre l'ancien main

Comparaison `2f075779b77af35524445ef643998c69caa745c5` → `ddc71341ab7fc2ff24f633b54ac5e1b52ca5eb42` : 189 chemins. Le détail name-status suit cette section dans le fichier publié si l'assemblage l'inclut. Référence immuable du candidat : https://github.com/mcleland147/sfia-workspace/commit/ddc71341ab7fc2ff24f633b54ac5e1b52ca5eb42
Runtime reçu : https://github.com/mcleland147/sfia-workspace/commit/d46037e098d6da055d0decf768246dc30fe4ec43

Familles : documentation Next, preuves de lecture des bilans, Git natif, publications et réconciliation, restitutions D8, conduite cognitive, activité, tests unitaires, intégration PostgreSQL, CI et navigateur.

## 6. ENV-01 et versioning

DEV : port 3100 non en écoute au moment du contrôle du 23/12. Aucun redémarrage n'a été fait. Le dernier build rapporté reste Go7A_ssXjnyeAH1tXYN_f, non revérifié faute de processus.
RECETTE : port 3200, PID 1787, worktree sfia-wt-recette-d46037e09, BUILD_ID ROlTvDnF_ksiq3gmUVQwK, /login servi. Aucun redéploiement.
Bases DEV 5433 et RECETTE 5434 non migrées, non seedées.
Contrôles locaux exécutés uniquement sur 127.0.0.1:5436, base sfia_studio_next_ci, rôle ci.
Version technique 0.0.0-dev. NO RELEASE. STABLE NOT AVAILABLE.

## 7. Contrôles locaux

Commande : `DATABASE_URL` CI locale, `CI_DATABASE_RUNTIME=local`, `bash scripts/ci/run-controls.sh` dans projects/sfia-studio-next/web.
Exit 0. `LOCAL_CI_CONTROLS_COMPLETE`.
TypeScript, lint, secret_scan=pass.
Schéma : fresh_install files=33, latest=033_provider_usage_accounting_scope.sql, trigger=present.
Évolution 029_to_current : historical_unattached=1, new_without_intervention=rejected.
Vitest continuous integration : 37 tests, 37 passed, 0 failed.
Build Next réussi.
Playwright CI : 2 tests passed.
Le build local a chargé `.env.local` du worktree. La CI GitHub n'utilise pas ce fichier.

## 8. PR et CI pré-merge

PR : https://github.com/mcleland147/sfia-workspace/pull/713
Base main. HEAD ddc71341ab7fc2ff24f633b54ac5e1b52ca5eb42.
La création initiale n'a pas publié de check pendant plus d'une minute. La PR a été fermée puis rouverte pour réémettre l'événement. Les runs de la première émission ont été annulés. Les runs de la réouverture ont réussi.
SFIA Studio Next CI : https://github.com/mcleland147/sfia-workspace/actions/runs/51266801493
Jobs : Detect success, Technical integrity success, Functional and data integrity success, Browser journey success, SFIA Studio Next Required Gate success.
SFIA Studio CI : https://github.com/mcleland147/sfia-workspace/actions/runs/51266801473
Detect success. Build and validate skipped, studio_changed=false. SFIA Studio Required Gate success.
mergeStateStatus CLEAN avant fusion. Aucune review approbatrice n'était exigée (`required_approving_review_count` 0). `delete_branch_on_merge` false.

## 9. Merge

`gh pr merge 713 --merge --match-head-commit ddc71341ab7fc2ff24f633b54ac5e1b52ca5eb42`
Sans `--delete-branch`.
Merge : a0f13d4ed805bed14b976f136f99fcaa4e52e417
Parents : 2f075779b77af35524445ef643998c69caa745c5 et ddc71341ab7fc2ff24f633b54ac5e1b52ca5eb42
mergedAt : 2026-12-23T06:37:55Z
d46037e09 et ddc71341 sont ancêtres de origin/main.
Arbre web de main = arbre web du runtime reçu.
Branche candidate conservée à ddc71341.

## 10. CI post-merge

https://github.com/mcleland147/sfia-workspace/actions/runs/51267712341
SHA a0f13d4ed805bed14b976f136f99fcaa4e52e417
Detect, Technical integrity, Functional and data integrity, Browser journey, SFIA Studio Next Required Gate : success.
SFIA Studio CI ne s'est pas déclenché sur le push main : le workflow de push est filtré sur projects/sfia-studio/**. Ce n'est pas un échec. Le gate requis de la PR avait déjà réussi.
Annotation non bloquante : actions/checkout@v4 cible Node 20 et s'exécute sur Node 24.

## 11. Réserves conservées

Inventaire de productions incomplet. Handoffs métier incomplets. Réserves N01 à N06 non levées globalement. B1 limité au périmètre exercé. B2 non démontré. Modèle appliqué non attesté. Ouverture froide 500 ms non démontrée. GitHub REAL non requalifié. Preuve navigateur du correctif d'activité non acquise. Échec D8 dépendant de l'ordre des tests. DEV non en écoute le 23/12, non redémarré. Espaces de fin de ligne documentaires non corrigés.
Les statuts ATLAS restent ceux du registre reçu. Ce cycle ne les reclasse pas.

## 12. Chaîne

| Étape | État |
| --- | --- |
| Local Git Truth Check | PASS |
| PR Readiness | PASS |
| Commit | N/A — ALREADY COMMITTED |
| Push | N/A — PUSH ALREADY CURRENT |
| PR | PASS — #713 |
| CI pré-merge | PASS après réouverture |
| Merge | PASS — a0f13d4ed805bed14b976f136f99fcaa4e52e417 |
| CI post-merge | PASS |
| Vérification Git distante | PASS |
| ENV-01 | PASS — aucun runtime redéployé ; DEV déjà arrêté, observé |
| Candidat réceptionné | PASS — arbre web identique |
| Atlas V2 | PASS — blob conservé |
| Review Handoff | voir publication |

## 13. Suite

Après revue ChatGPT, les macro-lots A, B, C et D restent à cadrer. Ce cycle ne les ouvre pas. ML5 et R5 restent ouverts. R6 n'est pas commencé.

## 14. Instruction ChatGPT

1. Relire le handoff distant.
2. Vérifier le merge a0f13d4ed805bed14b976f136f99fcaa4e52e417 et ses deux parents.
3. Vérifier que d46037e09 et ddc71341 sont dans main.
4. Vérifier l'arbre web a6767e276c3f9e21beaa08531980a348b0342f46.
5. Vérifier le blob Atlas V2 003e94c7f1c32c43dcd7116b915cd0a32345f0ce sur main.
6. Lire les runs 51266801493, 51266801473 et 51267712341.
7. Distinguer les checks annulés de la première émission et les checks réussis de la réouverture.
8. Ne pas traiter la CI comme une clôture ML5, une adoption, ou une levée des réserves.

## Annexe — name-status du candidat contre l ancien main

La ligne D du fichier Atlas V2 est un artefact de la comparaison a deux points. La fusion l a conserve.

D	atlas/architecture/dossier-architecture-fonctionnelle/v2.md
M	projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
M	projects/sfia-studio-next/architecture-technique/nora/convergence-openai-studio/conception-conduite-cognitive-et-delegation.md
M	projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md
M	projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
M	projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/dossier-architecture-bilan-realisation.md
M	projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
M	projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
M	projects/sfia-studio-next/construction/delivery-history.md
M	projects/sfia-studio-next/construction/ensemble-08-git-et-publications/as-built.md
M	projects/sfia-studio-next/construction/ensemble-08-git-et-publications/asis-contrats-matrice.md
M	projects/sfia-studio-next/construction/ensemble-08-git-et-publications/contrat-architecture-et-acceptation-candidat.md
M	projects/sfia-studio-next/construction/ensemble-08-git-et-publications/matrice-capacites-git-chaine-2026-11-22.md
A	projects/sfia-studio-next/exploitation/manifestes/git-native-delivery-manifest-20261217.md
A	projects/sfia-studio-next/exploitation/manifestes/git-transverse-recette-manifest-20261217.md
A	projects/sfia-studio-next/exploitation/manifestes/n08-nominal-publication-recette-manifest-20261217.md
M	projects/sfia-studio-next/governance/decisions/2026-12-05-exclusivite-cognitive-nora.md
A	projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md
M	projects/sfia-studio-next/governance/roadmap.md
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/cadrage-correctif-performances-bilans.md
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-batched-reads/README.md
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-batched-reads/benchmark-raw.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-batched-reads/benchmark-summary.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-batched-reads/context-equivalence.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-batched-reads/data-extracts.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-batched-reads/dataset-profile.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-batched-reads/manifest.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-batched-reads/resolution-metrics.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-batched-reads/security-results.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-batched-reads/sql-plans.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-batched-reads/test-results.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-completion/README.md
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-completion/activity-timeline.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-completion/benchmark-raw.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-completion/benchmark-summary.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-completion/context-equivalence.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-completion/data-extracts.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-completion/dataset-profile.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-completion/manifest.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-completion/resolution-metrics.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-completion/runtime-manifest.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-completion/security-results.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-completion/sql-plans.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-completion/test-results.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-progressive-activity/README.md
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-progressive-activity/causal-diagnostic.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-progressive-activity/manifest.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-progressive-activity/security-results.json
A	projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-progressive-activity/test-results.json
M	projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
M	projects/sfia-studio-next/web/scripts/ci/run-controls.sh
M	projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts
M	projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/route.ts
M	projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/turns/by-key/[clientTurnKey]/route.ts
A	projects/sfia-studio-next/web/src/app/api/projects/[projectId]/git/publications/reconcile/route.ts
M	projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
M	projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
M	projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
M	projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
M	projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
M	projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
M	projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
M	projects/sfia-studio-next/web/src/components/figma/bilan-draft.ts
M	projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
M	projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
M	projects/sfia-studio-next/web/src/domains/conversation/activity-purpose.ts
M	projects/sfia-studio-next/web/src/domains/conversation/cognitive-delegation.ts
M	projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
M	projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
M	projects/sfia-studio-next/web/src/domains/conversation/cognitive-work-attachment.ts
M	projects/sfia-studio-next/web/src/domains/conversation/consultation-budget.ts
M	projects/sfia-studio-next/web/src/domains/conversation/consultation-extension-tool.ts
M	projects/sfia-studio-next/web/src/domains/conversation/conversation-publication-authority.ts
M	projects/sfia-studio-next/web/src/domains/conversation/document-candidate.ts
M	projects/sfia-studio-next/web/src/domains/conversation/git-activity-note.ts
A	projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
M	projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
M	projects/sfia-studio-next/web/src/domains/conversation/intent-conduction.ts
M	projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
M	projects/sfia-studio-next/web/src/domains/conversation/knowledge-effect-restitution.ts
M	projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
M	projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
M	projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-aggregate.ts
M	projects/sfia-studio-next/web/src/domains/conversation/publication-effect-restitution.ts
M	projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
M	projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
M	projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
M	projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
M	projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
M	projects/sfia-studio-next/web/src/domains/conversation/service.ts
M	projects/sfia-studio-next/web/src/domains/conversation/tool-source-journal.ts
M	projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
M	projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
M	projects/sfia-studio-next/web/src/domains/execution/cursor-handoff.ts
M	projects/sfia-studio-next/web/src/domains/execution/effect-authority.ts
M	projects/sfia-studio-next/web/src/domains/execution/effect-service.ts
M	projects/sfia-studio-next/web/src/domains/execution/fingerprint.ts
M	projects/sfia-studio-next/web/src/domains/execution/publication-steps.ts
M	projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts
M	projects/sfia-studio-next/web/src/domains/execution/types.ts
M	projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
M	projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts
A	projects/sfia-studio-next/web/src/domains/integrations/git-repository-resolve.ts
A	projects/sfia-studio-next/web/src/domains/integrations/github-actions-zip-logs.ts
M	projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
M	projects/sfia-studio-next/web/src/domains/integrations/github-app-config.ts
M	projects/sfia-studio-next/web/src/domains/integrations/github-app-user-oauth.ts
M	projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts
A	projects/sfia-studio-next/web/src/domains/integrations/native-git-operations.ts
M	projects/sfia-studio-next/web/src/domains/integrations/path-policy.ts
A	projects/sfia-studio-next/web/src/domains/integrations/publication-historical-provenance.ts
A	projects/sfia-studio-next/web/src/domains/integrations/publication-native-bridge.ts
A	projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-proof.ts
A	projects/sfia-studio-next/web/src/domains/integrations/publication-reconciliation-service.ts
M	projects/sfia-studio-next/web/src/domains/integrations/real-github-provider.ts
M	projects/sfia-studio-next/web/src/domains/integrations/request-resolution-cache.ts
M	projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
M	projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts
M	projects/sfia-studio-next/web/src/domains/integrations/types.ts
M	projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
M	projects/sfia-studio-next/web/src/domains/knowledge/service.ts
M	projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
M	projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-tools-sdk.ts
M	projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts
M	projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
M	projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
A	projects/sfia-studio-next/web/tests/continuous-integration/cognitive-orchestration-boundary.test.ts
M	projects/sfia-studio-next/web/tests/continuous-integration/governed-chain.test.ts
M	projects/sfia-studio-next/web/tests/continuous-integration/setup.ts
A	projects/sfia-studio-next/web/tests/e2e/atlas-007-activity-without-bubble.spec.ts
A	projects/sfia-studio-next/web/tests/e2e/knowledge-activity-subject-title.spec.ts
M	projects/sfia-studio-next/web/tests/e2e/ml4c-d2-mission-real-s05.spec.ts
M	projects/sfia-studio-next/web/tests/e2e/ml4c-s05-real-api.spec.ts
A	projects/sfia-studio-next/web/tests/integration/bilan-read-scale.pg.test.ts
M	projects/sfia-studio-next/web/tests/integration/consultation-autonomy.pg.test.ts
M	projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
A	projects/sfia-studio-next/web/tests/integration/git-consultation-extension.pg.test.ts
M	projects/sfia-studio-next/web/tests/integration/git-text-pagination.pg.test.ts
A	projects/sfia-studio-next/web/tests/integration/git-transverse-access.pg.test.ts
A	projects/sfia-studio-next/web/tests/integration/knowledge-activity-subject-title.pg.test.ts
M	projects/sfia-studio-next/web/tests/integration/ml4c-d2-mission-s05.pg.test.ts
M	projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
A	projects/sfia-studio-next/web/tests/integration/n08-conversational-git-native.pg.test.ts
M	projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
M	projects/sfia-studio-next/web/tests/integration/structured-output-isolation.pg.test.ts
M	projects/sfia-studio-next/web/tests/integration/studio-c2b-realization-analysis.pg.test.ts
M	projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts
A	projects/sfia-studio-next/web/tests/integration/turn-identity-read.pg.test.ts
M	projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
M	projects/sfia-studio-next/web/tests/unit/activity-purpose.test.ts
A	projects/sfia-studio-next/web/tests/unit/atlas-007-reply-restitution.test.ts
M	projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts
M	projects/sfia-studio-next/web/tests/unit/cognitive-policy.test.ts
A	projects/sfia-studio-next/web/tests/unit/cognitive-saturated-attachment.test.ts
A	projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-eligibility.test.ts
A	projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-resolve.test.ts
M	projects/sfia-studio-next/web/tests/unit/consultation-evidence-integration.test.ts
A	projects/sfia-studio-next/web/tests/unit/git-consultation-extension.test.ts
A	projects/sfia-studio-next/web/tests/unit/git-consultation-recovery-context.test.ts
A	projects/sfia-studio-next/web/tests/unit/git-native-completion.test.ts
A	projects/sfia-studio-next/web/tests/unit/git-native-schema.test.ts
M	projects/sfia-studio-next/web/tests/unit/git-text-page.test.ts
A	projects/sfia-studio-next/web/tests/unit/github-actions-zip-logs.test.ts
M	projects/sfia-studio-next/web/tests/unit/github-app-auth-real-provider.test.ts
M	projects/sfia-studio-next/web/tests/unit/github-app-config.test.ts
A	projects/sfia-studio-next/web/tests/unit/github-app-http-encoding.test.ts
A	projects/sfia-studio-next/web/tests/unit/github-file-update-and-logs.test.ts
A	projects/sfia-studio-next/web/tests/unit/knowledge-activity-subject-title.test.ts
A	projects/sfia-studio-next/web/tests/unit/mission-continuity-owner-alignment.test.ts
M	projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts
M	projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts
M	projects/sfia-studio-next/web/tests/unit/ml5-restitution-obligations.test.ts
M	projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts
A	projects/sfia-studio-next/web/tests/unit/native-git-operations.test.ts
M	projects/sfia-studio-next/web/tests/unit/nora-activity-error-banner.test.ts
A	projects/sfia-studio-next/web/tests/unit/nora-consultation-surface.test.ts
M	projects/sfia-studio-next/web/tests/unit/nora-conversational-conduct.test.ts
M	projects/sfia-studio-next/web/tests/unit/path-policy.test.ts
M	projects/sfia-studio-next/web/tests/unit/publication-branch-mandate.test.ts
M	projects/sfia-studio-next/web/tests/unit/publication-branch-marker.test.ts
M	projects/sfia-studio-next/web/tests/unit/publication-effect-restitution.test.ts
M	projects/sfia-studio-next/web/tests/unit/publication-steps.test.ts
M	projects/sfia-studio-next/web/tests/unit/real-github-mutations-gate.test.ts
A	projects/sfia-studio-next/web/tests/unit/realization-analysis-admission.test.ts
A	projects/sfia-studio-next/web/tests/unit/request-resolution-phase.test.ts
A	sfia-review-evidence/atlas-007/README.md
A	sfia-review-evidence/atlas-007/manifest.json
A	sfia-review-evidence/atlas-007/test-summary.txt
