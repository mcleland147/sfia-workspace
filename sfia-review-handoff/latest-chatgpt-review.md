# SFIA Studio Next — Review Pack FULL — N08 finition et livraison RECETTE

**Date:** 2026-12-17 10:57 UTC
**Verdict:** READY FOR MORRIS RECETTE ACCEPTANCE WITH RESERVES

## Instruction ChatGPT obligatoire
Relire le handoff distant sur sfia/review-handoff : sfia-review-handoff/latest-chatgpt-review.md

## Local Git Truth
- Dépôt worktree construction: fix/next-git-native-capabilities
- HEAD: a9e6d32b040a884d4f87b5ccc40880fef15a8b5a
- Parent: 74f0b253ec791591dc134114ba90d72168393887
- origin/fix/next-git-native-capabilities: 2b3c8771a7201fe5e3ee2728ab0fb4c4072ee001
- origin/main: 2f075779b77af35524445ef643998c69caa745c5
- merge-base: c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4
- ahead: 7
## fix/next-git-native-capabilities...origin/fix/next-git-native-capabilities [ahead 7]
?? .tmp-sfia-review/

## R01 R02 R03
- R01: test n08-conversational-git-native.pg.test.ts traverse postUserMessageAndNora, executeGitNativePublishDocument (fonction appelée par git_native), admission D6, dispatch, SCRIPTED, document_publication_refs COMMITTED, branche docs/atlas-documentation, sans PR, sans tentative pub:mission. Le modèle est scripté. L'objet outil SDK n'expose pas execute : la fonction propriétaire du tool est appelée.
- R02: corrélation git-native-pub:{tour}:{doc:rev:path|op:explicit}. Le post-tour ne réutilise une tentative que si document, révision, chemin et destination qualifiée concordent. Les intentions REQUEST_EFFECT supplémentaires du même tour sont admises à part. Test N08-A17.
- R03: remplacement PREPARED dans une transaction, statut SUPERSEDED, authorize d'une tentative SUPERSEDED refusé. Test N08-A11 et N08-A19.
- Destination: plus aucune distinction selon le nom main. N08-A20.

## Matrice
- A01 N08-A01 + chaîne R01. PostgreSQL SCRIPTED. PASS.
- A02 même resolveQualifiedPublicationHead et admission. Parcours mission historique non rejoué dans ce cycle. Réserve de couverture.
- A03/A04 tests T02b et openPullRequest true existants, suite git-collaboration 100 PASS.
- A05 pont PREPARED sans mandat. N08-A01 prépare avant admission.
- A06 admission idempotente inchangée.
- A07 plusieurs opérations, clés distinctes. A17.
- A08 condition et NOT_CONVERSATIONAL conservés.
- A09 absence de head sans signal de destination: resolveQualifiedPublicationHead retourne null, pas de branche inventée par le nom.
- A10 refus provider: tests T existants de la suite.
- A11 N08-A11 SUPERSEDED + authorize CONFLICT.
- A12 reprise AMBIGUOUS: tests T13/REC existants, non réécrits.
- A13 N08-A19 concurrence + idempotence suite.
- A14 COMMITTED, prNumber null, targetBranch qualifiée. R01.
- A15 gates sensibles non élargis hors corrélation git-native du tour.
- A16 git-native-schema PASS.
- A17 N08-A17.
- A18 correspondance document/révision/chemin/destination qualifiée, pas la destination du plan seule.
- A19 N08-A19.
- A20 N08-A20 main explicite, steps PUBLISH_FILE.

## Validations
- git-collaboration.pg.test.ts + n08-conversational + publication-steps + git-native-schema: 129 PASS.
- tests/unit: 2140 PASS / 17 FAIL. Baseline du cycle précédent: 2137 PASS / 17 FAIL. Le nombre d'échecs est inchangé.
- tsc --noEmit: 124 erreurs, toutes sous tests/. Aucune erreur dans src/. Non corrigées (dette historique, hors contrat).
- lint: PASS, warnings historiques.
- next build: PASS.

## Identités
- SHA: a9e6d32b040a884d4f87b5ccc40880fef15a8b5a
- Arbre web: 90bc3057e7ddbb7094efe3d4be4cc92bd5ab27b5
- Version: 0.0.0-dev
- Schéma code: 032_human_expression_anchor, aucun fichier de migration dans le delta depuis 45e492382.
- DEV :3100 /login 200. Build worktree construction m71ai6r6PL5E8qvcA2QbO. Pas de .env.local dans ce worktree: le serveur DEV a été lancé sans DATABASE_URL RECETTE.
- RECETTE avant: 45e492382 / HhIOg3Pm5yywLGvisBL5M / :3200.
- RECETTE après: même SHA a9e6d32b0, worktree sfia-wt-git-native-recette-d55b2aca2, BUILD_ID KlLrTHrX4DTNvknYFBOYs, :3200 /login 200.
- Les deux BUILD_ID diffèrent: Next génère un id par build. Le SHA et l'arbre web sont les mêmes.

## Conservation RECETTE
- Avant = après: projects 35, messages 1183, documents 132, document_revisions 209, conversations 205, human_decisions 38, effect_attempts 23, document_publication_refs 4.
- Projet dont le nom contient Atlas: 1. Documents dont le titre contient documentaire: 3.
- Dump: /Users/morris/Projects/sfia-recette-backups/recette-pre-n08-autonomy-a9e6d32-20261217T105217Z.dump
- SHA-256: df37fdf5a7877eadd6ae7a49fa9d6a31a776a60b671feac3000b9be406f5495d
- pg_restore -l: dbname sfia_next_recette_ml4, 404 TOC entries, PostgreSQL 16.16.
- Rollback: checkout détaché 45e492382, build HhIOg3Pm5yywLGvisBL5M, restore du dump ci-dessus. Aucune migration à annuler.

## Réserves
- Retest LIVE/REAL Atlas par Morris non exécuté. ATLAS-018 ouverte. N08 IN PROGRESS.
- 17 échecs unitaires historiques. 124 erreurs tsc de tests.
- Parcours mission non rejoué de bout en bout dans ce cycle.
- DEV sans base dédiée observable dans ce worktree.

## Diff stat a9e6d32
commit a9e6d32b040a884d4f87b5ccc40880fef15a8b5a
Author:     Morris Cleland <morris@Host-005.lan>
AuthorDate: Thu Dec 17 11:48:37 2026 +0100
Commit:     Morris Cleland <morris@Host-005.lan>
CommitDate: Thu Dec 17 11:48:37 2026 +0100

    fix(studio-next): finish Nora publication identity, resume, and destination

    Keep each git_native publication distinct within a turn, replace only a still-PREPARED plan under a transaction, and publish an explicitly named branch without a special case for main.

    Co-authored-by: Grok Build <cursoragent@cursor.com>

 .../integration-git-gouvernee.md                   |   2 +
 .../construction/delivery-history.md               |   8 +-
 .../ensemble-08-git-et-publications/as-built.md    |   2 +
 projects/sfia-studio-next/governance/roadmap.md    |   2 +-
 .../campagne-atlas/README.md                       |   2 +-
 .../dossier-qualification-integree.md              |   6 +-
 .../conversation-publication-authority.ts          |   5 +-
 .../src/domains/conversation/git-native-tool.ts    | 152 +++++++++-------
 .../src/domains/conversation/mission-continuity.ts |  69 +++++++-
 .../web/src/domains/conversation/service.ts        | 110 +++++++++++-
 .../web/src/domains/execution/effect-service.ts    | 162 +++++++++++------
 .../web/src/domains/execution/publication-steps.ts |   3 -
 .../web/src/domains/execution/types.ts             |   3 +-
 .../tests/integration/git-collaboration.pg.test.ts | 123 ++++++++++++-
 .../n08-conversational-git-native.pg.test.ts       | 197 +++++++++++++++++++++
 .../web/tests/unit/publication-steps.test.ts       |  15 +-
 16 files changed, 720 insertions(+), 141 deletions(-)

## Patch a9e6d32
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md
index c8b6d1d46..f8a9ae4d2 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/integration-git-gouvernee.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Spécification fonctionnelle R2

+> Précision d'implémentation 17/12/2026 — autonomie opérationnelle de Nora, publication native. Ce n'est pas un nouvel arbitrage. Une branche explicitement qualifiée comme destination est publiée telle quelle, y compris `main`. L'absence de destination ne crée pas une branche au seul motif du nom. `git_native.publish_document_revision` et le parcours mission partagent l'admission D6 du tour authentifié. Plusieurs publications d'un même tour gardent des corrélations distinctes. Une préparation PREPARED incompatible peut être remplacée ; la tentative précédente reste en historique `SUPERSEDED` et n'est plus autorisable. Aucune PR ni fusion implicite.
+
 > As-built DEV 12/12/2026 : une référence déléguée garde son dépôt, son SHA et son chemin jusqu'à la consultation. Un dépôt `withdrawn` n'est pas un droit courant. La révocation retire le fichier, pas le rapport SDK. Voir le suivi §35. Le LIVE n'est pas qualifié.
 >
 > **Précision de portée validée par Morris le 12/12/2026 — cible du candidat.** [Contrat d'architecture V0.2](../construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md), §§11–15. RG-GIT-025 à 028 distinguent deux propriétaires d'effet. Pour une mission déléguée, Nora définit le périmètre Git, le Pilote confirme le contrat, Studio contrôle l'autorité applicable à l'engagement et transmet sans seconde autorisation métier ; Cursor vérifie la base, la concurrence et les capacités/permissions réelles de son environnement avant ses écritures, signale les refus et divergences. Une connexion GitHub Studio n'atteste pas les droits Cursor et sa seule absence ne constitue pas un nouveau gate systématique de dispatch. Pour une publication ou fusion exécutée directement par Studio, D9 conserve intégralement ses contrôles d'accès, cible, autorité et préconditions au point d'effet, notamment assertCurrentGitAuthority. Les lectures et preuves Git restent soumises aux droits Studio actuels, à la corrélation et aux références immuables. Aucune extension de périmètre ni merge implicite ; aucune suppression de protections réelles. Cette précision de responsabilité ne rend pas le contrat textuel équivalent à un sandbox.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 2e9eb1033..d5e60e240 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,6 +1,10 @@
-## ÉTAT COURANT — 17/12/2026 — N08 autonomie opérationnelle Nora (DEV)
+## ÉTAT COURANT — 17/12/2026 — N08 autonomie Nora, finition et livraison RECETTE

-delivery_id N08-NORA-OPERATIONAL-AUTONOMY-DEV-20261217. Macro-lot convergence `git_native` / mission : destination qualifiée sans branche `sfia/pub-*` implicite (`resolveQualifiedPublicationHead`, pont D7), clé `git-native-pub:{turn}`, admission mandat conversationnel commune, reprise d'une préparation PREPARED incompatible (supersede correlation), service réutilise la tentative outil au post-tour. Complément décision 17/12 intégré dans `governance/decisions/2026-12-05-exclusivite-cognitive-nora.md`. **DEV :3100** — build `lOUUKQhpALBh_U9elM6MP` (post-implémentation locale, HEAD applicatif à committer). **RECETTE :3200 inchangée** (`45e492382` / `HhIOg3Pm5yywLGvisBL5M`, sauvegarde `recette-pre-n08-pub-45e4923-20261217T084819Z.dump`). Preuves : `git-collaboration.pg.test.ts` 97 PASS (N08-A01, N08-A11), `publication-steps` unit PASS, lint PASS, `next build` PASS. ATLAS-018 reste ouverte (retest LIVE/REAL Morris). NO RELEASE. **READY FOR MORRIS DEV ACCEPTANCE WITH RESERVES** (suite unitaire globale et tsc non rejoués dans ce cycle ; pas de livraison RECETTE).
+delivery_id N08-NORA-OPERATIONAL-AUTONOMY-RECETTE-20261217. Finition R01–R03 : chaîne conversationnelle scriptée, corrélation par opération dans le tour, remplacement PREPARED transactionnel (`SUPERSEDED`), destination explicite y compris `main`. Identités de build dans le manifeste de ce lot. RECETTE précédente `45e492382` / `HhIOg3Pm5yywLGvisBL5M`. ATLAS-018 ouverte. NO RELEASE. N08 IN PROGRESS.
+
+## ÉTAT HISTORIQUE — 17/12/2026 — N08 autonomie opérationnelle Nora (DEV)
+
+delivery_id N08-NORA-OPERATIONAL-AUTONOMY-DEV-20261217. Candidat `74f0b253e`, build DEV `lOUUKQhpALBh_U9elM6MP`. Réserves alors ouvertes : suite unitaire, typecheck, chaîne conversationnelle, opérations multiples, concurrence. RECETTE inchangée `45e492382`.

 ## ÉTAT HISTORIQUE — 17/12/2026 — N08 publication nominale — livraison RECETTE

diff --git a/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/as-built.md b/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/as-built.md
index e5c4c03ed..b96dfd6a3 100644
--- a/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/as-built.md
+++ b/projects/sfia-studio-next/construction/ensemble-08-git-et-publications/as-built.md
@@ -1,5 +1,7 @@
 # Ensemble 08 — As-built (consultation Git + conduite Nora)

+> Précision 17/12/2026 — lot N08 autonomie Nora, sans réouverture du merge E08. Publication directe : `PUBLISH_FILE` sur la destination qualifiée, preuve `document_publication_refs` statut `COMMITTED`, sans PR si elle n'est pas demandée. L'autorité reste le mandat conversationnel D6 du Pilote, pas le choix d'outil. ATLAS-018 ouverte jusqu'au retest LIVE/REAL.
+
 ## État courant post-merge (22 novembre 2026) — prioritaire sur les états historiques ci-dessous

 **Verdict : E08 MERGED / POST-MERGE CI VERIFIED / WITH DOCUMENTED RESERVES.** Les tableaux et mentions de candidats/branches précédents restent des jalons historiques, pas la situation courante.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 4067c5b20..b75146c06 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -2,7 +2,7 @@

 ## Checkpoint factuel — 17/12/2026 — livraison Git native DEV + RECETTE

-Candidat figé [`2b3c8771a`](https://github.com/mcleland147/sfia-workspace/commit/2b3c8771a7201fe5e3ee2728ab0fb4c4072ee001) sur `fix/next-git-native-capabilities`. Trajectoire : R5 IN PROGRESS, ML5 OPEN, Atlas N08 IN PROGRESS (reprise Morris en RECETTE), R6 NOT STARTED, NO RELEASE, NOT ADOPTED. Capacités : autorité D7 sans mandat d'outil, réconciliation nominale et **historique réconciliée** (Option A — mécanisme livré, réconciliation effective Atlas V2 distincte, ATLAS-011 ouverte), cycles Git natifs, archives Actions bornées, encodage URL GitHub. Livraison ENV-01 DEV :3100 et RECETTE :3200 sur le même SHA/build qualifié ; données RECETTE préservées. Réception fonctionnelle Morris attendue en RECETTE. Les checkpoints ci-dessous restent historiques.
+Candidat de construction `fix/next-git-native-capabilities` (finition autonomie Nora, postérieur à `45e492382`). Trajectoire : R5 IN PROGRESS, ML5 OPEN, Atlas N08 IN PROGRESS, ATLAS-018 ouverte (retest LIVE/REAL Morris), R6 NOT STARTED, NO RELEASE, NOT ADOPTED. La publication documentaire native respecte la destination qualifiée, transmet l'autorité conversationnelle quel que soit l'outil, et distingue les opérations d'un même tour. Réconciliation effective Atlas V2 non faite (ATLAS-011 ouverte). Réception fonctionnelle Morris attendue en RECETTE après livraison ENV-01 de ce lot. Les checkpoints ci-dessous restent historiques.

 ## Checkpoint intégration TRA-01 — 15/12/2026

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
index 9eda3ac4a..a3966d0fc 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
@@ -161,7 +161,7 @@ Statuts OPEN / INVESTIGATING / FIX CANDIDATE / RETEST / CLOSED / ACCEPTED WITH R
 | ATLAS-015 | 17/12 — CI Actions #712 — 9e955ecb7 rapporté | Consultation d'un run et récupération d'archive de logs, sans contenu textuel exploitable par Nora. Le diff d55b2aca2 reconnaît ZIP mais renvoie logExcerpt=null/truncated=true. | Sévère proposée — diagnostic de panne CI incomplet | Exit proposé : lire les logs réellement disponibles au grain pertinent, bornés et paginés/extraits selon besoin ; éviter l'extraction dangereuse et exposition de secrets. Aucune nouvelle architecture d'observabilité. | OPEN — réception du ZIP distincte de lecture du contenu ; cause technique précise du chemin ZIP corroborée par le diff, reste à contrôler sur candidat complet. |
 | ATLAS-016 | 17/12 — CI Actions #712 — 9e955ecb7 rapporté | Statut run et workflow lisibles ; détail des jobs/étapes non exploitable lors de l'investigation. | Sévère proposée — pas de localisation fiable d'un échec CI | Exit proposé : identifier job/step, statut/conclusion, lien/identité et consulter les logs associés si disponibles ; distinguer non disponible, vide, skipped et échec. | OPEN — cause (opération absente, accès, projection ou autre) à diagnostiquer ; liste d'artefacts vide n'est pas une anomalie de téléchargement. |
 | ATLAS-017 | 16/12 — G06 / #710 — 9e955ecb7 rapporté | Nora a initialement hésité à la fusion malgré checks terminés et état clean, en s'appuyant notamment sur un ancien combined status pending sans statuts. Merge finalement réussi sur GO explicite. | Moyenne proposée — restitution/diagnostic d'éligibilité, non bloquante sur #710 | Exit à arbitrer : distinguer check runs, statuts legacy, règles/protections observables et inconnu ; ne pas contourner les règles de fusion ni considérer un GO comme exemption. | OPEN — réserve de comportement ; merge prouvé, cause interne du premier refus non établie. |
-| ATLAS-018 | 17/12 — publication nominale — RECETTE `2b3c8771` incident ; candidat `45e492382` livré | « Complément d'architecture — Système documentaire » V1 : branche `docs/atlas-documentation`, chemin `atlas/architecture/systeme-documentaire/v1.md`, sans PR. Tentative D7 `efx_83572005…` : plan incohérent (`targetBranch=main`, séquence branche+PR), AMBIGUOUS sans fichier publié. Correctifs `7536eab5e` + `45e492382` : binding mandat, PR explicite, parité mission/`git_native`, 95 tests PG Git PASS. | Bloquante nominal N08 | Retest Morris naturel sur RECETTE après livraison : publication sans PR, COMMITTED, Publications Studio. | OPEN — IMPLEMENTED / couverture déterministe ; **LIVE-REAL RETEST PENDING**. Distinct ATLAS-011. |
+| ATLAS-018 | 17/12 — publication nominale — retest `efx_98d610b4` PREPARED ; finition autonomie Nora | Branche `docs/atlas-documentation`, chemin `atlas/architecture/systeme-documentaire/v1.md`, sans PR. Défaut destination (`sfia/pub-*` malgré `branch` sans `head`) et mandat non transmis sur `git_native`. Finition : destination explicite quel que soit le nom de branche, corrélation `git-native-pub:{tour}:{opération}`, admission post-tour, reprise PREPARED en `SUPERSEDED`. Chaîne conversationnelle scriptée PASS (`n08-conversational-git-native`). | Bloquante nominal N08 | Retest naturel Morris sur RECETTE : publication directe, COMMITTED, sans branche ni PR non demandées. | OPEN — IMPLEMENTED / COVERAGE VERIFIED au niveau PostgreSQL scripté ; **LIVE/REAL RETEST PENDING**. Distinct ATLAS-011. |

 Identifiants ATLAS-001, ATLAS-002… à attribuer au constat, sans réutiliser les IDs historiques. Détail en sous-section si nécessaire. Préserver la chronologie, distinguer fait/hypothèse ; un FAIL suivi d'un PASS ne supprime pas le FAIL historique.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index a9cad1845..11a3d4a93 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

-## ÉTAT COURANT — 14/12/2026 — N07 intégré et vérifié
+## ÉTAT COURANT — 17/12/2026 — N08 autonomie Nora, livraison RECETTE en cours de qualification
+
+N08 IN PROGRESS. ATLAS-018 IMPLEMENTED, couverture PostgreSQL scriptée vérifiée (chaîne conversationnelle `git_native` + mandat + dispatch), LIVE/REAL RETEST PENDING. Pas de clôture N08, pas de réconciliation Atlas V2, NO RELEASE, NOT ADOPTED. Les sections N07 ci-dessous restent historiques.
+
+## ÉTAT HISTORIQUE — 14/12/2026 — N07 intégré et vérifié

 **N07 ACCEPTED WITH RESERVES — MORRIS FINAL ACCEPTANCE — INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED.** [PR #705](https://github.com/mcleland147/sfia-workspace/pull/705), merge `565bf7a3826eb83959bd39c48cf08c2925111487`, HEAD PR `6bf97738929a7dbb7f1e84958a97ff472133fab5`, ancien main `3532536d2a224611e99ea77f83d17d3880c1f7ca`. 39 commits, 62 fichiers Next ; zéro fichier différent HEAD PR/merge. [CI PR Next](https://github.com/mcleland147/sfia-workspace/actions/runs/49182756030) et [CI historique](https://github.com/mcleland147/sfia-workspace/actions/runs/49182755896) SUCCESS ; [CI post-merge Next](https://github.com/mcleland147/sfia-workspace/actions/runs/49183305639) SUCCESS, 5/5 jobs, Required Gate inclus. RECETTE reçue b32517a5 / BUILD_ID 0s1_WdjA4fo4UekEBeRZ2 / port 3200 / schéma 032, version 0.0.0-dev ; seuls 11 documents diffèrent du merge. Aucun nouveau LIVE, aucune modification runtime/DB, aucune promotion. Git local post-merge NON OBSERVÉ. N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/conversation-publication-authority.ts b/projects/sfia-studio-next/web/src/domains/conversation/conversation-publication-authority.ts
index d8c185f60..b0ec83a0a 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/conversation-publication-authority.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/conversation-publication-authority.ts
@@ -21,7 +21,7 @@ import { emitObs } from "@/lib/observability";
 import { assertPublicationMandateCoversPlan } from "./conversation-publication-mandate-guards";
 import {
   attemptIsConversationalPublication,
-  gitNativePublicationCorrelationKey,
+  correlationIsGitNativeTurn,
   missionCorrelationKeys,
   resumeMissionAfterPublicationAuthorize,
 } from "./mission-continuity";
@@ -249,10 +249,9 @@ export async function admitConversationalPublicationMandate(input: {

   if (missionKey) {
     const missionPublication = missionCorrelationKeys(missionKey).publication;
-    const gitNativePublication = gitNativePublicationCorrelationKey(missionKey);
     if (
       row.correlationKey !== missionPublication &&
-      row.correlationKey !== gitNativePublication
+      !correlationIsGitNativeTurn(row.correlationKey, missionKey)
     ) {
       return emptyOutcome({
         reasonCode: "CORRELATION_MISMATCH",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
index 915acb1a0..13e859988 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
@@ -92,6 +92,95 @@ function paramsFrom(args: z.infer<typeof gitNativeParameterSchema>): Record<stri
   };
 }

+/**
+ * Document publication path used by git_native. The SDK tool object does not
+ * expose execute to tests; this is the same function the tool calls.
+ */
+export async function executeGitNativePublishDocument(
+  scope: GitToolScope,
+  args: {
+    documentId?: string | null;
+    revisionId?: string | null;
+    path?: string | null;
+    head?: string | null;
+    branch?: string | null;
+    openPullRequest?: "true" | "false" | null;
+    correlationKey?: string | null;
+    mandateStatement?: string | null;
+    repositoryId: string;
+  },
+) {
+  const sources = await listProjectGitSources(scope.pilotId, scope.projectId);
+  const source = sources.find(
+    (item) => item.repositoryId === args.repositoryId && item.access === "current",
+  );
+  if (!source) {
+    return {
+      status: "DENIED" as const,
+      operation: "publish_document_revision" as const,
+      reason: "REPO_NOT_ATTACHED",
+    };
+  }
+  const documentId = args.documentId?.trim();
+  const revisionId = args.revisionId?.trim();
+  const targetPath = args.path?.trim();
+  const explicitHead = args.head?.trim() || null;
+  const designatedBase = args.branch?.trim() || null;
+  let targetBranch = designatedBase || source.defaultBranch?.trim() || "main";
+  if (explicitHead && !designatedBase) targetBranch = explicitHead;
+  const openPullRequest =
+    args.openPullRequest === "true" ? true : args.openPullRequest === "false" ? false : null;
+  if (!documentId || !revisionId || !targetPath) {
+    return {
+      status: "INVALID_REQUEST" as const,
+      operation: "publish_document_revision" as const,
+      reason: "documentId, revisionId et path requis",
+    };
+  }
+  const publicationBranch = resolveQualifiedPublicationHead({
+    explicitHead,
+    designatedBase,
+    openPullRequest,
+    branchIsDestinationWhenHeadAbsent: true,
+  });
+  const turnKey = scope.clientTurnKey?.trim() || null;
+  const correlationKey = turnKey
+    ? gitNativePublicationCorrelationKey({
+        clientTurnKey: turnKey,
+        documentId,
+        revisionId,
+        targetPath,
+        explicitCorrelation: args.correlationKey,
+      })
+    : args.correlationKey?.trim() || `git-native:${documentId}:${revisionId}:${targetPath}`;
+  const outcome = await publishDocumentRevisionThroughD7({
+    pilotId: scope.pilotId,
+    projectId: scope.projectId,
+    documentId,
+    revisionId,
+    repositoryId: source.repositoryId,
+    targetPath,
+    targetBranch,
+    publicationBranch,
+    openPullRequest,
+    correlationKey,
+    mandateStatement: args.mandateStatement,
+  });
+  const d7Statuses = new Set([
+    "PREPARED",
+    "AUTHORIZED",
+    "DISPATCHED",
+    "COMPLETED",
+    "AMBIGUOUS",
+    "FAILED",
+    "CONFLICT",
+    "REQUIRES_REQUALIFICATION",
+  ]);
+  const status =
+    outcome.status && d7Statuses.has(String(outcome.status)) ? outcome.status : ("AVAILABLE" as const);
+  return { operation: "publish_document_revision" as const, ...outcome, status };
+}
+
 /**
  * One Nora tool, one operation enum. Branch, file, PR and merge use the
  * existing provider mutations when applicable. Document publications use D7.
@@ -126,68 +215,7 @@ export function buildNoraGitNativeTool(scope: GitToolScope) {
       const params = paramsFrom(args);

       if (args.operation === "publish_document_revision") {
-        const documentId = args.documentId?.trim();
-        const revisionId = args.revisionId?.trim();
-        const targetPath = args.path?.trim();
-        const explicitHead = args.head?.trim() || null;
-        const designatedBase = args.branch?.trim() || null;
-        let targetBranch = designatedBase || source.defaultBranch?.trim() || "main";
-        if (explicitHead && !designatedBase) {
-          targetBranch = explicitHead;
-        }
-        const openPullRequest =
-          args.openPullRequest === "true"
-            ? true
-            : args.openPullRequest === "false"
-              ? false
-              : null;
-        if (!documentId || !revisionId || !targetPath) {
-          return {
-            status: "INVALID_REQUEST" as const,
-            operation: args.operation,
-            reason: "documentId, revisionId et path requis",
-          };
-        }
-        const publicationBranch = resolveQualifiedPublicationHead({
-          explicitHead,
-          designatedBase,
-          openPullRequest,
-          branchIsDestinationWhenHeadAbsent: true,
-        });
-        const turnKey = scope.clientTurnKey?.trim() || null;
-        const correlationKey =
-          args.correlationKey?.trim() ||
-          (turnKey
-            ? gitNativePublicationCorrelationKey(turnKey)
-            : `git-native:${documentId}:${revisionId}:${targetPath}`);
-        const outcome = await publishDocumentRevisionThroughD7({
-          pilotId: scope.pilotId,
-          projectId: scope.projectId,
-          documentId,
-          revisionId,
-          repositoryId: source.repositoryId,
-          targetPath,
-          targetBranch,
-          publicationBranch,
-          openPullRequest,
-          correlationKey,
-          mandateStatement: args.mandateStatement,
-        });
-        const d7Statuses = new Set([
-          "PREPARED",
-          "AUTHORIZED",
-          "DISPATCHED",
-          "COMPLETED",
-          "AMBIGUOUS",
-          "FAILED",
-          "CONFLICT",
-          "REQUIRES_REQUALIFICATION",
-        ]);
-        const status =
-          outcome.status && d7Statuses.has(String(outcome.status))
-            ? outcome.status
-            : ("AVAILABLE" as const);
-        return { operation: args.operation, ...outcome, status };
+        return executeGitNativePublishDocument(scope, args);
       }

       if (args.operation === "create_branch") {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
index ade2f2aac..19b8cee39 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
@@ -183,15 +183,59 @@ export type PublicationMissionIntent = {
 export const NORA_MISSION_PUB_PREFIX = "pub:mission:";
 export const NORA_GIT_NATIVE_PUB_PREFIX = "git-native-pub:";

-export function gitNativePublicationCorrelationKey(clientTurnKey: string): string {
-  const key = clientTurnKey.trim();
-  return `${NORA_GIT_NATIVE_PUB_PREFIX}${key}`;
+export function gitNativeTurnCorrelationPrefix(clientTurnKey: string): string {
+  return `${NORA_GIT_NATIVE_PUB_PREFIX}${clientTurnKey.trim()}:`;
+}
+
+/** Stable per operation, still bound to the authenticated turn. */
+export function gitNativePublicationCorrelationKey(input: {
+  clientTurnKey: string;
+  documentId: string;
+  revisionId: string;
+  targetPath: string;
+  explicitCorrelation?: string | null;
+}): string {
+  const prefix = gitNativeTurnCorrelationPrefix(input.clientTurnKey);
+  const explicit = input.explicitCorrelation?.trim() || "";
+  if (explicit.startsWith(prefix)) return explicit;
+  const identity = explicit
+    ? `op:${explicit}`
+    : `doc:${input.documentId.trim()}:${input.revisionId.trim()}:${input.targetPath.replace(/^\/+/, "").trim()}`;
+  return `${prefix}${identity}`;
+}
+
+export function correlationIsGitNativeTurn(
+  correlationKey: string,
+  clientTurnKey: string,
+): boolean {
+  return correlationKey.startsWith(gitNativeTurnCorrelationPrefix(clientTurnKey));
 }

 export function isGitNativePublicationKey(correlationKey: string): boolean {
   return correlationKey.startsWith(NORA_GIT_NATIVE_PUB_PREFIX);
 }

+export function gitNativePlanMatchesQualification(
+  plan: Pick<PublicationPlan, "documentId" | "revisionId" | "targetPath" | "publicationBranch">,
+  qual: {
+    documentId: string;
+    revisionId: string;
+    targetPath: string | null;
+    namedDestination: string | null;
+  },
+): boolean {
+  const named = qual.namedDestination?.trim() || "";
+  const path = qual.targetPath?.trim() || "";
+  if (!named || !path) return false;
+  const norm = (value: string) => value.replace(/\\/g, "/").replace(/^\/+/, "").trim();
+  return (
+    plan.documentId === qual.documentId &&
+    plan.revisionId === qual.revisionId &&
+    norm(plan.targetPath) === norm(path) &&
+    plan.publicationBranch === named
+  );
+}
+
 export function attemptIsConversationalPublication(row: { correlationKey: string }): boolean {
   return isNoraMissionPublicationKey(row.correlationKey) || isGitNativePublicationKey(row.correlationKey);
 }
@@ -279,6 +323,25 @@ export function missionCorrelationKeys(clientIntentKey: string): {
   };
 }

+export async function listGitNativePublicationAttemptsForTurn(input: {
+  pilotId: string;
+  projectId: string;
+  clientTurnKey: string;
+}) {
+  const prefix = gitNativeTurnCorrelationPrefix(input.clientTurnKey);
+  return db
+    .select()
+    .from(effectAttempts)
+    .where(
+      and(
+        eq(effectAttempts.pilotId, input.pilotId),
+        eq(effectAttempts.projectId, input.projectId),
+        eq(effectAttempts.kind, "GIT_PUBLICATION"),
+        like(effectAttempts.correlationKey, `${prefix}%`),
+      ),
+    );
+}
+
 export async function findGitPublicationAttemptByCorrelation(input: {
   pilotId: string;
   projectId: string;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 37bb13210..0dc119050 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -145,6 +145,7 @@ import {
   documentProposalIsolationReason,
   effectIntents,
   extractKnowledgeProposals,
+  structuredEffectCondition,
   summarizeKnowledgeProposals,
   extractKnowledgeSelectionHints,
   listPilotageEffectBindings,
@@ -177,8 +178,8 @@ import {
   cognitiveContinueFromFacts,
   isPublicationPathClarificationResume,
   missionCorrelationKeys,
-  findGitPublicationAttemptByCorrelation,
-  gitNativePublicationCorrelationKey,
+  gitNativePlanMatchesQualification,
+  listGitNativePublicationAttemptsForTurn,
   preparePublicationForMission,
   publicationPreparedFromExistingAttempt,
   publicationRefsFromClarifyingMission,
@@ -5251,12 +5252,29 @@ export async function postUserMessageAndNora(
     } else if (await requireTurnOwnership(reserved.commandId, reserved.ownerToken)) {
       const designatedBase = missionIntent.targetBranch?.trim() || null;
       const explicitPublicationBranch = missionIntent.publicationBranch?.trim() || null;
-      const gitNativeCorr = gitNativePublicationCorrelationKey(clientIntentKey);
-      const gitNativePrior = await findGitPublicationAttemptByCorrelation({
+      const namedDestination =
+        explicitPublicationBranch ||
+        (missionIntent.openPullRequest !== true ? designatedBase : null);
+      const nativeRows = await listGitNativePublicationAttemptsForTurn({
         pilotId,
         projectId: ctx.project.id,
-        correlationKey: gitNativeCorr,
+        clientTurnKey: clientIntentKey,
       });
+      const qualifiedDocumentId = pubTarget.documentId;
+      const qualifiedRevisionId = pubTarget.revisionId ?? "";
+      const gitNativePrior =
+        nativeRows.find((row) => {
+          try {
+            return gitNativePlanMatchesQualification(JSON.parse(row.planJson), {
+              documentId: qualifiedDocumentId,
+              revisionId: qualifiedRevisionId,
+              targetPath: effectiveTargetPath,
+              namedDestination,
+            });
+          } catch {
+            return false;
+          }
+        }) ?? null;
       const prepared = gitNativePrior
         ? publicationPreparedFromExistingAttempt(gitNativePrior)
         : await preparePublicationForMission({
@@ -5327,9 +5345,7 @@ export async function postUserMessageAndNora(
           clientTurnKey,
           missionClientIntentKey: clientIntentKey,
           qualifiedPath: effectiveTargetPath,
-          qualifiedBranch:
-            explicitPublicationBranch ??
-            (prepared.ok ? prepared.publicationBranch : null),
+          qualifiedBranch: namedDestination,
           wantsPublishFromQual: missionIntent.mayAuthorize,
           conditionStatus: missionIntent.conditionStatus,
         });
@@ -5510,6 +5526,84 @@ export async function postUserMessageAndNora(
     }
   }

+  if (
+    allowOwnerEffects &&
+    !ownershipLostBeforeD4 &&
+    ctx.project?.id &&
+    reserved.userMessageId
+  ) {
+    const publicationIntents = effectIntents(qualification).filter(
+      (intent) =>
+        intent.capabilityId === "d7.prepare_publication" ||
+        intent.capabilityId === "d7.dispatch_publication",
+    );
+    if (publicationIntents.length > 1) {
+      const siblingDocs = await listDocuments(pilotId, preparationId);
+      const claimedAttemptIds = new Set(
+        (missionProjection?.steps ?? [])
+          .map((step) => step.attemptId)
+          .filter((id): id is string => Boolean(id)),
+      );
+      for (const intent of publicationIntents.slice(1)) {
+        const condition = structuredEffectCondition(intent.parameters ?? {});
+        if (condition.status !== "NONE") continue;
+        const siblingPath =
+          intent.parameters.publicationPath?.trim() ||
+          intent.parameters.pathHint?.trim() ||
+          null;
+        if (!siblingPath) continue;
+        const siblingTarget = resolvePublicationDocumentTarget({
+          sameTurnEffect: null,
+          docs: siblingDocs,
+          documentHint: intent.parameters.documentHint?.trim() || null,
+          objectRef: intent.parameters.objectRef?.trim() || null,
+          focus: null,
+        });
+        if (!siblingTarget.ok || !siblingTarget.documentId || !siblingTarget.revisionId) continue;
+        const siblingDocumentId = siblingTarget.documentId;
+        const siblingRevisionId = siblingTarget.revisionId;
+        const siblingDestination =
+          intent.parameters.publicationBranch?.trim() ||
+          (intent.parameters.openPullRequest !== "true"
+            ? intent.parameters.baseBranch?.trim() || null
+            : null);
+        const siblingRows = await listGitNativePublicationAttemptsForTurn({
+          pilotId,
+          projectId: ctx.project.id,
+          clientTurnKey: clientIntentKey,
+        });
+        const sibling = siblingRows.find((row) => {
+          if (claimedAttemptIds.has(row.id) || row.status !== "PREPARED") return false;
+          try {
+            return gitNativePlanMatchesQualification(JSON.parse(row.planJson), {
+              documentId: siblingDocumentId,
+              revisionId: siblingRevisionId,
+              targetPath: siblingPath,
+              namedDestination: siblingDestination,
+            });
+          } catch {
+            return false;
+          }
+        });
+        if (!sibling) continue;
+        const siblingAdmission = await admitConversationalPublicationMandate({
+          pilotId,
+          projectId: ctx.project.id,
+          attemptId: sibling.id,
+          userMessageId: reserved.userMessageId,
+          userStatement: content,
+          clientTurnKey,
+          missionClientIntentKey: clientIntentKey,
+          qualifiedPath: siblingPath,
+          qualifiedBranch: siblingDestination,
+          wantsPublishFromQual: true,
+          conditionStatus: "NONE",
+        });
+        if (siblingAdmission.authorized) claimedAttemptIds.add(sibling.id);
+      }
+    }
+  }
+
   // Documentary merge — distinct D6 mandate (publication ≠ merge).
   // E08-S02: durable qualification owns métier routing — no closed verb-list gate.
   // Fail-closed: refuse / contradiction / open condition / non-authorizing talk.
diff --git a/projects/sfia-studio-next/web/src/domains/execution/effect-service.ts b/projects/sfia-studio-next/web/src/domains/execution/effect-service.ts
index fa9a25281..39a5bdd7b 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/effect-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/effect-service.ts
@@ -819,20 +819,6 @@ export async function preparePublication(input: {
   }
   const targetPath = policy.normalizedPath;

-  const prior = (
-    await db
-      .select()
-      .from(effectAttempts)
-      .where(
-        and(
-          eq(effectAttempts.pilotId, input.pilotId),
-          eq(effectAttempts.projectId, input.projectId),
-          eq(effectAttempts.correlationKey, input.correlationKey),
-        ),
-      )
-      .limit(1)
-  )[0];
-
   const { preparationId } = await assertDocumentForProject(
     input.pilotId,
     input.projectId,
@@ -931,48 +917,122 @@ export async function preparePublication(input: {
   };
   const fingerprint = publicationEffectFingerprint(plan);

-  if (prior) {
-    if (prior.fingerprint !== fingerprint) {
-      if (prior.status === "PREPARED") {
-        const supersededKey = `${prior.correlationKey}#superseded-${prior.id}`;
-        await db
+  try {
+    return await db.transaction(async (tx) => {
+      const current = (
+        await tx
+          .select()
+          .from(effectAttempts)
+          .where(
+            and(
+              eq(effectAttempts.pilotId, input.pilotId),
+              eq(effectAttempts.projectId, input.projectId),
+              eq(effectAttempts.correlationKey, input.correlationKey),
+            ),
+          )
+          .limit(1)
+      )[0];
+
+      if (current) {
+        if (current.fingerprint === fingerprint) {
+          return {
+            attemptId: current.id,
+            status: current.status,
+            idempotent: true as const,
+            fingerprint: current.fingerprint,
+            plan: JSON.parse(current.planJson) as PublicationPlan,
+            pathPolicy: policy,
+          };
+        }
+        if (current.status !== "PREPARED") {
+          throw new StudioError("CONFLICT", "PAYLOAD_MISMATCH pour correlationKey", {
+            exposeMessage: true,
+          });
+        }
+        const supersededKey = `${current.correlationKey}#superseded-${current.id}`;
+        const released = await tx
           .update(effectAttempts)
-          .set({ correlationKey: supersededKey, updatedAt: new Date() })
-          .where(eq(effectAttempts.id, prior.id));
-      } else {
-        throw new StudioError("CONFLICT", "PAYLOAD_MISMATCH pour correlationKey", {
-          exposeMessage: true,
-        });
+          .set({
+            correlationKey: supersededKey,
+            status: "SUPERSEDED",
+            updatedAt: new Date(),
+          })
+          .where(
+            and(
+              eq(effectAttempts.id, current.id),
+              eq(effectAttempts.status, "PREPARED"),
+              eq(effectAttempts.fingerprint, current.fingerprint),
+            ),
+          )
+          .returning({ id: effectAttempts.id });
+        if (released.length === 0) {
+          throw new StudioError("CONFLICT", "PAYLOAD_MISMATCH pour correlationKey", {
+            exposeMessage: true,
+          });
+        }
       }
-    } else {
-      return {
-        attemptId: prior.id,
-        status: prior.status,
-        idempotent: true as const,
-        fingerprint: prior.fingerprint,
-        plan: JSON.parse(prior.planJson) as PublicationPlan,
-        pathPolicy: policy,
-      };
+
+      const attemptId = newId("efx");
+      const now = new Date();
+      await tx.insert(effectAttempts).values({
+        id: attemptId,
+        pilotId: input.pilotId,
+        projectId: input.projectId,
+        kind: "GIT_PUBLICATION",
+        status: "PREPARED",
+        correlationKey: input.correlationKey,
+        fingerprint,
+        planJson: JSON.stringify(plan),
+        resultJson: JSON.stringify({ policy }),
+        createdAt: now,
+        updatedAt: now,
+      });
+
+      return { attemptId, status: "PREPARED" as const, fingerprint, plan, pathPolicy: policy };
+    });
+  } catch (e) {
+    if (e instanceof StudioError) throw e;
+    if (isUniqueViolation(e)) {
+      const again = (
+        await db
+          .select()
+          .from(effectAttempts)
+          .where(
+            and(
+              eq(effectAttempts.pilotId, input.pilotId),
+              eq(effectAttempts.projectId, input.projectId),
+              eq(effectAttempts.correlationKey, input.correlationKey),
+            ),
+          )
+          .limit(1)
+      )[0];
+      if (again && again.fingerprint === fingerprint) {
+        return {
+          attemptId: again.id,
+          status: again.status,
+          idempotent: true as const,
+          fingerprint: again.fingerprint,
+          plan: JSON.parse(again.planJson) as PublicationPlan,
+          pathPolicy: policy,
+        };
+      }
+      throw new StudioError("CONFLICT", "PAYLOAD_MISMATCH pour correlationKey", {
+        exposeMessage: true,
+      });
     }
+    throw e;
   }
+}

-  const attemptId = newId("efx");
-  const now = new Date();
-  await db.insert(effectAttempts).values({
-    id: attemptId,
-    pilotId: input.pilotId,
-    projectId: input.projectId,
-    kind: "GIT_PUBLICATION",
-    status: "PREPARED",
-    correlationKey: input.correlationKey,
-    fingerprint,
-    planJson: JSON.stringify(plan),
-    resultJson: JSON.stringify({ policy }),
-    createdAt: now,
-    updatedAt: now,
-  });
-
-  return { attemptId, status: "PREPARED" as const, fingerprint, plan, pathPolicy: policy };
+function isUniqueViolation(e: unknown): boolean {
+  const seen = new Set<unknown>();
+  let current: unknown = e;
+  while (current && typeof current === "object" && !seen.has(current)) {
+    seen.add(current);
+    if ("code" in current && String((current as { code: unknown }).code) === "23505") return true;
+    current = "cause" in current ? (current as { cause: unknown }).cause : null;
+  }
+  return false;
 }

 export async function authorizePublication(input: {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/publication-steps.ts b/projects/sfia-studio-next/web/src/domains/execution/publication-steps.ts
index b88247cf0..166555f69 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/publication-steps.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/publication-steps.ts
@@ -79,9 +79,6 @@ export function resolveQualifiedPublicationHead(input: {
   if (!designatedBase) return null;
   if (input.branchIsDestinationWhenHeadAbsent) return designatedBase;
   if (input.openPullRequest === false) return designatedBase;
-  if (input.openPullRequest !== true && designatedBase !== "main") {
-    return designatedBase;
-  }
   return null;
 }

diff --git a/projects/sfia-studio-next/web/src/domains/execution/types.ts b/projects/sfia-studio-next/web/src/domains/execution/types.ts
index 2e4ad3caf..1681c66b0 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/types.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/types.ts
@@ -8,7 +8,8 @@ export type EffectAttemptStatus =
   | "AMBIGUOUS"
   | "CONFLICT"
   | "REQUIRES_REQUALIFICATION"
-  | "FAILED";
+  | "FAILED"
+  | "SUPERSEDED";

 /** Four engagements immediately readable by the Pilote (D01/D04). */
 export type ContractEngagements = {
diff --git a/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
index 104a81789..7c6e0ae35 100644
--- a/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
@@ -3593,7 +3593,12 @@ describe("PostgreSQL ML4 publication integrity T01–T20 (SCRIPTED)", () => {
       ownerToken: newId("own"),
     });

-    const correlationKey = gitNativePublicationCorrelationKey(clientTurnKey);
+    const correlationKey = gitNativePublicationCorrelationKey({
+      clientTurnKey,
+      documentId,
+      revisionId,
+      targetPath: "atlas/n08-a01.md",
+    });
     const bridgePrep = await publishDocumentRevisionThroughD7({
       pilotId,
       projectId,
@@ -3678,6 +3683,122 @@ describe("PostgreSQL ML4 publication integrity T01–T20 (SCRIPTED)", () => {
       await db.select().from(effectAttempts).where(eq(effectAttempts.id, wrong.attemptId)).limit(1)
     )[0]!;
     expect(superseded.correlationKey).toContain("#superseded-");
+    expect(superseded.status).toBe("SUPERSEDED");
+    await expect(authzPub(pilotId, projectId, wrong)).rejects.toMatchObject({ code: "CONFLICT" });
+  });
+
+  it("N08-A17: deux publications du même tour gardent des corrélations distinctes", async () => {
+    const { pilotId, projectId, repoId, documentId, revisionId } = await seedPub("n08-a17");
+    const turn = newId("turn-a17");
+    const first = await preparePublication({
+      pilotId,
+      projectId,
+      documentId,
+      revisionId,
+      repositoryId: repoId,
+      targetPath: "docs/a17-one.md",
+      targetBranch: "main",
+      publicationBranch: "main",
+      openPullRequest: false,
+      correlationKey: gitNativePublicationCorrelationKey({
+        clientTurnKey: turn,
+        documentId,
+        revisionId,
+        targetPath: "docs/a17-one.md",
+      }),
+    });
+    const second = await preparePublication({
+      pilotId,
+      projectId,
+      documentId,
+      revisionId,
+      repositoryId: repoId,
+      targetPath: "docs/a17-two.md",
+      targetBranch: "main",
+      publicationBranch: "main",
+      openPullRequest: false,
+      correlationKey: gitNativePublicationCorrelationKey({
+        clientTurnKey: turn,
+        documentId,
+        revisionId,
+        targetPath: "docs/a17-two.md",
+      }),
+    });
+    expect(first.attemptId).not.toBe(second.attemptId);
+    expect(first.status).toBe("PREPARED");
+    expect(second.status).toBe("PREPARED");
+  });
+
+  it("N08-A19: préparations concurrentes — une corrélation active, historique SUPERSEDED", async () => {
+    const { pilotId, projectId, repoId, documentId, revisionId } = await seedPub("n08-a19");
+    const corr = newId("n08-a19");
+    const settled = await Promise.allSettled([
+      preparePublication({
+        pilotId,
+        projectId,
+        documentId,
+        revisionId,
+        repositoryId: repoId,
+        targetPath: "docs/a19-a.md",
+        targetBranch: "main",
+        correlationKey: corr,
+      }),
+      preparePublication({
+        pilotId,
+        projectId,
+        documentId,
+        revisionId,
+        repositoryId: repoId,
+        targetPath: "docs/a19-b.md",
+        targetBranch: "main",
+        correlationKey: corr,
+      }),
+    ]);
+    const rows = await db
+      .select()
+      .from(effectAttempts)
+      .where(and(eq(effectAttempts.pilotId, pilotId), eq(effectAttempts.projectId, projectId)));
+    const active = rows.filter((row) => row.correlationKey === corr);
+    expect(active).toHaveLength(1);
+    expect(active[0]!.status).toBe("PREPARED");
+    const superseded = rows.filter((row) => row.status === "SUPERSEDED");
+    expect(
+      superseded.length + settled.filter((item) => item.status === "rejected").length,
+    ).toBeGreaterThan(0);
+    if (superseded[0]) {
+      await expect(
+        authzPub(pilotId, projectId, { attemptId: superseded[0].id }),
+      ).rejects.toMatchObject({ code: "CONFLICT" });
+    }
+  });
+
+  it("N08-A20: destination main explicite sans branche générée", async () => {
+    const { pilotId, projectId, repoId, documentId, revisionId } = await seedPub("n08-a20");
+    const prepared = await publishDocumentRevisionThroughD7({
+      pilotId,
+      projectId,
+      documentId,
+      revisionId,
+      repositoryId: repoId,
+      targetPath: "docs/a20.md",
+      targetBranch: "main",
+      publicationBranch: null,
+      openPullRequest: null,
+      correlationKey: gitNativePublicationCorrelationKey({
+        clientTurnKey: newId("turn-a20"),
+        documentId,
+        revisionId,
+        targetPath: "docs/a20.md",
+      }),
+    });
+    expect(prepared.phase).toBe("PREPARED");
+    expect(prepared.publicationBranch).toBe("main");
+    const row = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
+    )[0]!;
+    const plan = JSON.parse(row.planJson) as PublicationPlan;
+    expect(plan.steps).toEqual(["PUBLISH_FILE"]);
+    expect(plan.publicationBranch.startsWith("sfia/pub-")).toBe(false);
   });

   it("T13: timeout/lost ACK — succès seulement si effet réellement prouvé", async () => {
diff --git a/projects/sfia-studio-next/web/tests/integration/n08-conversational-git-native.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/n08-conversational-git-native.pg.test.ts
new file mode 100644
index 000000000..10b48036f
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/n08-conversational-git-native.pg.test.ts
@@ -0,0 +1,197 @@
+/**
+ * N08 R01 — conversational chain: authenticated turn, scripted Nora,
+ * real git_native tool, post-turn mandate admission, D7 dispatch, SCRIPTED Git.
+ */
+import { beforeAll, describe, expect, it } from "vitest";
+import { config } from "dotenv";
+config({ path: ".env.local" });
+
+import { and, eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import { documentPublicationRefs, effectAttempts, pilots, preparations } from "@/db/schema";
+import { newId } from "@/lib/ids";
+import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
+import { createProjectCommand } from "@/domains/preparation/create-project";
+import { savePreparationDocument } from "@/domains/document/service";
+import {
+  completeGitHubAuthorization,
+  startGitHubAuthorization,
+} from "@/domains/integrations/authorization-service";
+import { attachRepositoryToProject } from "@/domains/integrations/project-link-service";
+import { resolveGitHubProvider } from "@/domains/integrations/github-provider";
+import { resetScriptedStore } from "@/domains/integrations/scripted-github-provider";
+import { executeGitNativePublishDocument } from "@/domains/conversation/git-native-tool";
+import { postUserMessageAndNora } from "@/domains/conversation/service";
+import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
+import type { NoraGenerateInput, NoraGenerateResult } from "@/domains/conversation/nora-adapter";
+import { asNoraQualification } from "../helpers/semantic-fixture-envelopes";
+
+const FULL_NAME = "acme/docs-projet";
+const BRANCH = "docs/atlas-documentation";
+
+async function seed() {
+  resetScriptedStore();
+  const pilotId = newId("pilot");
+  await db.insert(pilots).values({ id: pilotId, displayName: "n08-chain", githubUserId: `gh-${pilotId}` });
+  const prep = await openOrCreatePreparation(pilotId);
+  await updatePreview(pilotId, prep.id, "n08-chain", "s");
+  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
+  const created = await createProjectCommand({
+    pilotId,
+    preparationId: prep.id,
+    expectedCreationRevision: refreshed.creationRevision,
+    projectName: "n08-chain",
+    previewSummary: "s",
+    idempotencyKey: newId("idem"),
+  });
+  if (created.status !== "CREATED" || !created.projectId) throw new Error(created.status);
+  const sessionId = newId("sid");
+  const { state } = await startGitHubAuthorization(pilotId, "/settings/integrations", sessionId);
+  const status = await completeGitHubAuthorization({ pilotId, state, studioSessionId: sessionId });
+  const repoId = status.repositories.find((repo) => repo.fullName === FULL_NAME)?.id ?? status.repositories[0]!.id;
+  await attachRepositoryToProject(pilotId, created.projectId, repoId);
+  const provider = resolveGitHubProvider();
+  const mainSha = await provider.getRefSha(pilotId, FULL_NAME, "main");
+  await provider.createBranch(pilotId, FULL_NAME, BRANCH, mainSha);
+  const saved = await savePreparationDocument(
+    pilotId,
+    prep.id,
+    "Système documentaire",
+    "# V1\n",
+    undefined,
+    { correlationKey: newId("ck") },
+  );
+  if (saved.status !== "AVAILABLE" || !("documentId" in saved) || !saved.documentId || !saved.revisionId) {
+    throw new Error("document unavailable");
+  }
+  return {
+    pilotId,
+    projectId: created.projectId,
+    preparationId: prep.id,
+    repositoryId: repoId,
+    documentId: saved.documentId,
+    revisionId: saved.revisionId,
+  };
+}
+
+function scriptedReply(
+  input: NoraGenerateInput,
+  qualification: NoraGenerateResult["qualification"],
+): NoraGenerateResult {
+  const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
+  return {
+    content: qualification.replyDraft,
+    status: "COMPLETE",
+    generationId: newId("gen"),
+    mode: "deterministic-fixture",
+    policy,
+    modelRequested: policy.modelRequested,
+    modelApplied: null,
+    effortRequested: policy.effortRequested,
+    effortApplied: null,
+    attempts: [],
+    toolCallsObserved: 1,
+    d4CharsReturned: 0,
+    observedToolSources: [],
+    qualification,
+  };
+}
+
+describe("N08 conversational git_native chain (PG / SCRIPTED)", () => {
+  beforeAll(() => {
+    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) {
+      throw new Error("refusing outside sfia_next_e2e");
+    }
+    process.env.STUDIO_LANE = "DEV";
+    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
+    delete process.env.OPENAI_API_KEY;
+  });
+
+  it("R01: turn authentifié → git_native → mandat → COMMITTED sur la branche qualifiée", async () => {
+    const world = await seed();
+    const clientTurnKey = newId("turn-r01");
+    const path = "atlas/architecture/systeme-documentaire/v1.md";
+    let toolCalls = 0;
+    const qualification = asNoraQualification({
+      status: "QUALIFIED",
+      goal: "Publier le système documentaire V1",
+      replyDraft: "Publication demandée sur la branche documentaire.",
+      intents: [
+        {
+          id: "pub",
+          capabilityId: "d7.prepare_publication",
+          mode: "REQUEST_EFFECT",
+          summary: "Publier la révision V1",
+          parameters: {
+            documentHint: "Système documentaire",
+            objectRef: world.documentId,
+            publicationPath: path,
+            baseBranch: BRANCH,
+            publicationBranch: BRANCH,
+            openPullRequest: "false",
+            effectConditionStatus: "NONE",
+            repositoryFullName: FULL_NAME,
+          },
+        },
+      ],
+    });
+
+    const turn = await postUserMessageAndNora(
+      world.pilotId,
+      world.preparationId,
+      "Publie le système documentaire V1 sur docs/atlas-documentation. Je t'autorise à le faire.",
+      {
+        clientTurnKey,
+        generateReply: async (input) => {
+          const turnKey = input.toolScope?.activityContext?.clientTurnKey;
+          if (turnKey && toolCalls === 0) {
+            toolCalls += 1;
+            await executeGitNativePublishDocument(
+              {
+                pilotId: world.pilotId,
+                projectId: world.projectId,
+                operationId: input.toolScope?.operationId ?? "op-r01",
+                generationId: "gen-r01",
+                budget: { remainingGitCalls: 4, remainingCalls: 4 },
+                clientTurnKey: turnKey,
+              },
+              {
+                repositoryId: world.repositoryId,
+                branch: BRANCH,
+                head: null,
+                path,
+                documentId: world.documentId,
+                revisionId: world.revisionId,
+                openPullRequest: "false",
+              },
+            );
+          }
+          return scriptedReply(input, qualification);
+        },
+      },
+    );
+
+    expect(toolCalls).toBe(1);
+    expect(turn.missionProjection?.status).toBe("COMPLETED");
+    const rows = await db
+      .select()
+      .from(effectAttempts)
+      .where(and(eq(effectAttempts.pilotId, world.pilotId), eq(effectAttempts.projectId, world.projectId)));
+    const native = rows.filter((row) => row.correlationKey.startsWith(`git-native-pub:${clientTurnKey}:`));
+    const mission = rows.filter((row) => row.correlationKey.startsWith("pub:mission:"));
+    expect(native).toHaveLength(1);
+    expect(native[0]!.status).toBe("COMPLETED");
+    expect(mission).toHaveLength(0);
+    const plan = JSON.parse(native[0]!.planJson) as { publicationBranch: string; steps: string[] };
+    expect(plan.publicationBranch).toBe(BRANCH);
+    expect(plan.steps).toEqual(["PUBLISH_FILE"]);
+    const refs = await db
+      .select()
+      .from(documentPublicationRefs)
+      .where(eq(documentPublicationRefs.effectAttemptId, native[0]!.id));
+    expect(refs).toHaveLength(1);
+    expect(refs[0]!.status).toBe("COMMITTED");
+    expect(refs[0]!.targetBranch).toBe(BRANCH);
+    expect(refs[0]!.prNumber).toBeNull();
+  }, 30_000);
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/publication-steps.test.ts b/projects/sfia-studio-next/web/tests/unit/publication-steps.test.ts
index 2b99aaa58..df6fb9d69 100644
--- a/projects/sfia-studio-next/web/tests/unit/publication-steps.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/publication-steps.test.ts
@@ -133,22 +133,29 @@ describe("resolveQualifiedPublicationHead", () => {
     ).toBe("docs/atlas-documentation");
   });

-  it("base non-main sans PR implicite → publish sur branche qualifiée", () => {
+  it("base seule sans signal de destination → null, quel que soit le nom", () => {
     expect(
       resolveQualifiedPublicationHead({
         designatedBase: "docs/atlas-documentation",
         openPullRequest: null,
       }),
-    ).toBe("docs/atlas-documentation");
+    ).toBeNull();
+    expect(
+      resolveQualifiedPublicationHead({
+        designatedBase: "main",
+        openPullRequest: null,
+      }),
+    ).toBeNull();
   });

-  it("main seul sans head → pas de substitution (correlation fallback aval)", () => {
+  it("destination explicite main via git_native", () => {
     expect(
       resolveQualifiedPublicationHead({
         designatedBase: "main",
         openPullRequest: null,
+        branchIsDestinationWhenHeadAbsent: true,
       }),
-    ).toBeNull();
+    ).toBe("main");
   });
 });
