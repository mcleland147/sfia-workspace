# SFIA Studio Next — Review Pack FULL — N08 Nora operational autonomy

**Date:** 2026-12-17 10:09 UTC
**Branche construction:** fix/next-git-native-capabilities
**HEAD:** 74f0b253ec791591dc134114ba90d72168393887
**Verdict:** READY FOR MORRIS DEV ACCEPTANCE WITH RESERVES

## Instruction ChatGPT obligatoire
Relire le handoff distant sur sfia/review-handoff : sfia-review-handoff/latest-chatgpt-review.md

## Local Git Truth Check
## fix/next-git-native-capabilities...origin/fix/next-git-native-capabilities [ahead 6]
?? .tmp-sfia-review/
origin/fix/next-git-native-capabilities: 2b3c8771a7201fe5e3ee2728ab0fb4c4072ee001
merge-base origin/main: c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4

## Synthèse
- Défaut A (destination): resolveQualifiedPublicationHead + pont D7 + git_native (branch sans head).
- Défaut B (autorité): admitConversationalPublicationMandate accepte git-native-pub:{turn}; service réutilise tentative outil.
- A11: supersede correlation PREPARED incompatible.
- Normatif: complément 17/12 dans décision 2026-12-05.

## Qualification
- git-collaboration.pg.test.ts: 97 PASS
- publication-steps unit: PASS
- lint: PASS; next build: PASS (BUILD_ID lOUUKQhpALBh_U9elM6MP)
- DEV :3100 /login 200; RECETTE :3200 /login 200 (non mutée)
- RECETTE SHA: 45e492382 / BUILD HhIOg3Pm5yywLGvisBL5M (worktree dédié inchangé)
- Unit global / tsc: non rejoués (réserve)

## Diff stat
commit 74f0b253ec791591dc134114ba90d72168393887
Author: Morris Cleland <morris@Host-005.lan>
Date:   Thu Dec 17 11:08:48 2026 +0100

    fix(studio-next): converge git_native publication with conversational mandate

    Align destination binding and post-turn D6 admission so Nora can publish on a qualified branch without implicit sfia/pub-* heads or redundant mission-only gates.

    Co-authored-by: Grok Build <cursoragent@cursor.com>

 .../construction/delivery-history.md               |   6 +-
 .../2026-12-05-exclusivite-cognitive-nora.md       |  17 +++
 .../conversation-publication-authority.ts          |  30 ++--
 .../src/domains/conversation/git-native-tool.ts    |  15 +-
 .../web/src/domains/conversation/git-read-tools.ts |   2 +
 .../src/domains/conversation/mission-continuity.ts |  83 ++++++++++-
 .../web/src/domains/conversation/nora-adapter.ts   |   5 +
 .../web/src/domains/conversation/service.ts        |  35 +++--
 .../web/src/domains/execution/effect-service.ts    |  31 ++--
 .../web/src/domains/execution/publication-steps.ts |  23 +++
 .../integrations/publication-native-bridge.ts      |  13 +-
 .../tests/integration/git-collaboration.pg.test.ts | 165 +++++++++++++++++++--
 .../web/tests/unit/publication-steps.test.ts       |  30 ++++
 13 files changed, 397 insertions(+), 58 deletions(-)

## Patch intégral
commit 74f0b253ec791591dc134114ba90d72168393887
Author: Morris Cleland <morris@Host-005.lan>
Date:   Thu Dec 17 11:08:48 2026 +0100

    fix(studio-next): converge git_native publication with conversational mandate

    Align destination binding and post-turn D6 admission so Nora can publish on a qualified branch without implicit sfia/pub-* heads or redundant mission-only gates.

    Co-authored-by: Grok Build <cursoragent@cursor.com>

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index d44f3f4b2..2e9eb1033 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 17/12/2026 — N08 publication nominale — livraison RECETTE
+## ÉTAT COURANT — 17/12/2026 — N08 autonomie opérationnelle Nora (DEV)
+
+delivery_id N08-NORA-OPERATIONAL-AUTONOMY-DEV-20261217. Macro-lot convergence `git_native` / mission : destination qualifiée sans branche `sfia/pub-*` implicite (`resolveQualifiedPublicationHead`, pont D7), clé `git-native-pub:{turn}`, admission mandat conversationnel commune, reprise d'une préparation PREPARED incompatible (supersede correlation), service réutilise la tentative outil au post-tour. Complément décision 17/12 intégré dans `governance/decisions/2026-12-05-exclusivite-cognitive-nora.md`. **DEV :3100** — build `lOUUKQhpALBh_U9elM6MP` (post-implémentation locale, HEAD applicatif à committer). **RECETTE :3200 inchangée** (`45e492382` / `HhIOg3Pm5yywLGvisBL5M`, sauvegarde `recette-pre-n08-pub-45e4923-20261217T084819Z.dump`). Preuves : `git-collaboration.pg.test.ts` 97 PASS (N08-A01, N08-A11), `publication-steps` unit PASS, lint PASS, `next build` PASS. ATLAS-018 reste ouverte (retest LIVE/REAL Morris). NO RELEASE. **READY FOR MORRIS DEV ACCEPTANCE WITH RESERVES** (suite unitaire globale et tsc non rejoués dans ce cycle ; pas de livraison RECETTE).
+
+## ÉTAT HISTORIQUE — 17/12/2026 — N08 publication nominale — livraison RECETTE

 delivery_id N08-NOMINAL-PUBLICATION-RECETTE-20261217. Candidat applicatif [`45e492382`](https://github.com/mcleland147/sfia-workspace/commit/45e4923822eba375cb1fd8eaa99f27a8dbff0c09) sur DEV :3100 et RECETTE :3200, `build_id` `HhIOg3Pm5yywLGvisBL5M`, arbre web `59767ccf9ec5aa7c99cbd98e7a76c17c68e1dac1`. Finition : PR sur opt-in explicite (`openPullRequest === true`), parité `git_native`, détection branche existante pour `PUBLISH_FILE+OPEN_PR`, rejet `steps` mal formés. Sauvegarde RECETTE `recette-pre-n08-pub-45e4923-20261217T084819Z.dump` (SHA-256 `b7520213…`). Compteurs inchangés après cutover (35 projets, 1179 messages, 132 documents, 4 refs publication). Rollback RECETTE : SHA `2b3c8771a` / build `9XzEjc2cUC33miVgMCCZ4` / dump `recette-pre-git-native-2b3c8771a-20261217T060313Z.dump`. **READY FOR MORRIS RECETTE ACCEPTANCE** — retest Atlas LIVE/REAL (publication V1 sans PR) requis ; ATLAS-018 non clos. NO RELEASE.

diff --git a/projects/sfia-studio-next/governance/decisions/2026-12-05-exclusivite-cognitive-nora.md b/projects/sfia-studio-next/governance/decisions/2026-12-05-exclusivite-cognitive-nora.md
index 8c59a158f..c7a702355 100644
--- a/projects/sfia-studio-next/governance/decisions/2026-12-05-exclusivite-cognitive-nora.md
+++ b/projects/sfia-studio-next/governance/decisions/2026-12-05-exclusivite-cognitive-nora.md
@@ -1,5 +1,22 @@
 # SFIA Studio Next — Exclusivité cognitive de Nora et neutralité linguistique de Studio

+
+## Complément d'arbitrage validé — 17/12/2026 — Autonomie opérationnelle de Nora
+
+**Autorité : Morris. VALIDATED IN CONTENT — application initiale N08, construction autorisée ; NOT IMPLEMENTED / NOT ADOPTED.**
+
+Le Pilote définit l'autorité métier. Nora qualifie et conduit les opérations dans le périmètre applicable. Studio fournit les capacités, matérialise l'autorité, exécute et trace les résultats. Studio ne substitue pas sa stratégie opérationnelle à celle de Nora et n'ajoute pas de restriction métier sans justification explicite.
+
+- Une qualification métier unique par Nora ; liberté de choix, séquencement et adaptation des outils dans le périmètre autorisé. Aucun second interprète ni orchestrateur métier concurrent.
+- D6 matérialise l'autorité humaine applicable à partir du contexte authentifié et des décisions existantes ; aucun nouveau mandat ou confirmation du seul fait du changement d'outil. Une sortie modèle seule ne crée pas une autorisation humaine. Les restrictions effectivement décidées, révocations et gates sensibles applicables restent opposables.
+- D7 prépare et exécute les opérations qualifiées, sans modifier la destination ni imposer de branche, PR ou stratégie non demandée. D9 fournit les capacités Git selon les permissions effectives ; D4/D8 conservent les références documentaires et preuves réelles. Identité, isolation, intégrité, concurrence, reprise et idempotence restent nécessaires.
+- Supprimer les contraintes internes redondantes démontrées, sans les remplacer par des règles lexicales, une nouvelle couche de gouvernance ou un second moteur/registre. Ne pas imposer à Nora un outil particulier pour compenser une divergence d'intégration.
+- Première application bornée : convergence mission et git_native pour la publication de révisions internes, transmission de l'autorité applicable, respect de la branche explicitement qualifiée, traçabilité dans document_publication_refs via le propriétaire D7. Préparation sans autorisation reste sans mutation ; création de branche, PR et fusion seulement dans le périmètre effectivement autorisé. Pas de réconciliation historique Atlas V2 dans ce lot.
+
+Ce complément précise les clauses antérieures relatives aux mandats et gates D7/D9 : leur responsabilité est maintenue, leur articulation ne doit pas créer une autorité concurrente ni une autorisation redondante. Il ne supprime pas les protections indépendantes nécessaires aux effets sensibles et n'autorise pas une extension de périmètre.
+
+Diagnostic de référence : [handoff du 17/12](https://github.com/mcleland147/sfia-workspace/blob/46ea8fd5f63932d0376fd9a6e9f7d8e17600e6a4/sfia-review-handoff/latest-chatgpt-review.md). Candidat RECETTE rapporté 45e4923822eba375cb1fd8eaa99f27a8dbff0c09 : ATLAS-018 retest FAIL ; tentative efx_98d610b4 PREPARED, destination générée malgré branche explicite, mandat non transmis sur le chemin git_native. Code exact local et données non observés directement par ChatGPT. R5 IN PROGRESS, ML5 OPEN, N08 IN PROGRESS, R6 NOT STARTED, NO RELEASE. Retest naturel Morris requis après revue et livraison autorisée. Aucun GO PR, merge, promotion ou mutation métier par l'intégrateur.
+
 ## Complément d'arbitrage validé — 06/12/2026

 Trace des décisions Morris postérieures au texte initial (celui-ci est conservé comme historique) : option B, simplification du contrat d'intention ordinaire. `REQUEST_EFFECT` avec opération métier et paramètres structurés constitue la qualification canonique ; pas de second `humanAct` ni de référent redondant. `objectRef` désigne la trajectoire ; les contrôles d'identité, de propriété, d'état, de version applicable, de dépendance et de provenance restent propriétaires. Les gestes sensibles et gates D7/D9 existants sont conservés ; aucune condition déclarée satisfaite par Nora ne remplace une preuve applicative. La configuration d'écriture GitHub DEV est maintenue par décision Morris, sans autoriser son usage dans les retests du lot. La présentation éditoriale est distincte de l'autorité ; une motivation non exprimée n'est pas attribuée au Pilote. Les anciennes données ne sont pas reprises.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/conversation-publication-authority.ts b/projects/sfia-studio-next/web/src/domains/conversation/conversation-publication-authority.ts
index fcd87544c..d8c185f60 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/conversation-publication-authority.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/conversation-publication-authority.ts
@@ -20,9 +20,9 @@ import { StudioError } from "@/lib/http-errors";
 import { emitObs } from "@/lib/observability";
 import { assertPublicationMandateCoversPlan } from "./conversation-publication-mandate-guards";
 import {
-  attemptIsNoraMission,
+  attemptIsConversationalPublication,
+  gitNativePublicationCorrelationKey,
   missionCorrelationKeys,
-  NORA_MISSION_PUB_PREFIX,
   resumeMissionAfterPublicationAuthorize,
 } from "./mission-continuity";

@@ -240,23 +240,25 @@ export async function admitConversationalPublicationMandate(input: {

   const missionKey =
     input.missionClientIntentKey?.trim() || input.clientTurnKey?.trim() || null;
-  const conversationalMission =
-    attemptIsNoraMission(row) ||
-    (missionKey
-      ? row.correlationKey === missionCorrelationKeys(missionKey).publication
-      : false);
-  if (!conversationalMission) {
+  if (!attemptIsConversationalPublication(row)) {
     return emptyOutcome({
       reasonCode: "NOT_CONVERSATIONAL",
-      reason: "Tentative hors corrélation mission Nora — autorisation panel requise",
+      reason: "Tentative hors corrélation conversationnelle — autorisation panel requise",
     });
   }

-  if (missionKey && row.correlationKey !== `${NORA_MISSION_PUB_PREFIX}${missionKey}`) {
-    return emptyOutcome({
-      reasonCode: "CORRELATION_MISMATCH",
-      reason: "Clé de corrélation mission non alignée au tour USER",
-    });
+  if (missionKey) {
+    const missionPublication = missionCorrelationKeys(missionKey).publication;
+    const gitNativePublication = gitNativePublicationCorrelationKey(missionKey);
+    if (
+      row.correlationKey !== missionPublication &&
+      row.correlationKey !== gitNativePublication
+    ) {
+      return emptyOutcome({
+        reasonCode: "CORRELATION_MISMATCH",
+        reason: "Clé de corrélation publication non alignée au tour USER",
+      });
+    }
   }

   if (row.status === "AUTHORIZED" || row.status === "DISPATCHED" || row.status === "COMPLETED") {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
index 64cd302fc..915acb1a0 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
@@ -3,7 +3,9 @@ import { defineObservedReadTool } from "./activity-purpose";
 import { NATIVE_GIT_OPERATIONS } from "@/domains/integrations/native-git-operations";
 import { resolveGitHubProvider } from "@/domains/integrations/github-provider";
 import { listProjectGitSources } from "@/domains/integrations/resource-service";
+import { resolveQualifiedPublicationHead } from "@/domains/execution/publication-steps";
 import { publishDocumentRevisionThroughD7 } from "@/domains/integrations/publication-native-bridge";
+import { gitNativePublicationCorrelationKey } from "./mission-continuity";
 import type { GitToolScope } from "./git-read-tools";

 export const GIT_NATIVE_TOOL = "git_native" as const;
@@ -146,9 +148,18 @@ export function buildNoraGitNativeTool(scope: GitToolScope) {
             reason: "documentId, revisionId et path requis",
           };
         }
+        const publicationBranch = resolveQualifiedPublicationHead({
+          explicitHead,
+          designatedBase,
+          openPullRequest,
+          branchIsDestinationWhenHeadAbsent: true,
+        });
+        const turnKey = scope.clientTurnKey?.trim() || null;
         const correlationKey =
           args.correlationKey?.trim() ||
-          `git-native:${documentId}:${revisionId}:${targetPath}`;
+          (turnKey
+            ? gitNativePublicationCorrelationKey(turnKey)
+            : `git-native:${documentId}:${revisionId}:${targetPath}`);
         const outcome = await publishDocumentRevisionThroughD7({
           pilotId: scope.pilotId,
           projectId: scope.projectId,
@@ -157,7 +168,7 @@ export function buildNoraGitNativeTool(scope: GitToolScope) {
           repositoryId: source.repositoryId,
           targetPath,
           targetBranch,
-          publicationBranch: explicitHead,
+          publicationBranch,
           openPullRequest,
           correlationKey,
           mandateStatement: args.mandateStatement,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
index 9f1e042f9..109e8bfcd 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/git-read-tools.ts
@@ -53,6 +53,8 @@ export type GitToolScope = {
   sourceJournal?: ToolSourceJournal | null;
   /** Pages already read in this tool execution. Not a durable registry. */
   gitReadObservations?: Map<string, GitReadObservation>;
+  /** Turn-scoped publication correlation (git_native → D7 admission post-qualification). */
+  clientTurnKey?: string | null;
 };

 type GitReadObservation = {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
index 241cf06e9..ade2f2aac 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
@@ -14,6 +14,8 @@ import {
   preparePublication,
   reconcileAttempt,
 } from "@/domains/execution/effect-service";
+import { resolveQualifiedPublicationHead } from "@/domains/execution/publication-steps";
+import type { PublicationPlan } from "@/domains/execution/types";
 import { listProjectGitLinks } from "@/domains/integrations/project-link-service";
 import { StudioError } from "@/lib/http-errors";
 import { emitObs } from "@/lib/observability";
@@ -179,6 +181,20 @@ export type PublicationMissionIntent = {

 /** Server-side marker: only attempts prepared with this prefix are Nora missions. */
 export const NORA_MISSION_PUB_PREFIX = "pub:mission:";
+export const NORA_GIT_NATIVE_PUB_PREFIX = "git-native-pub:";
+
+export function gitNativePublicationCorrelationKey(clientTurnKey: string): string {
+  const key = clientTurnKey.trim();
+  return `${NORA_GIT_NATIVE_PUB_PREFIX}${key}`;
+}
+
+export function isGitNativePublicationKey(correlationKey: string): boolean {
+  return correlationKey.startsWith(NORA_GIT_NATIVE_PUB_PREFIX);
+}
+
+export function attemptIsConversationalPublication(row: { correlationKey: string }): boolean {
+  return isNoraMissionPublicationKey(row.correlationKey) || isGitNativePublicationKey(row.correlationKey);
+}

 export function isNoraMissionPublicationKey(correlationKey: string): boolean {
   return correlationKey.startsWith(NORA_MISSION_PUB_PREFIX);
@@ -263,6 +279,60 @@ export function missionCorrelationKeys(clientIntentKey: string): {
   };
 }

+export async function findGitPublicationAttemptByCorrelation(input: {
+  pilotId: string;
+  projectId: string;
+  correlationKey: string;
+}) {
+  return (
+    await db
+      .select()
+      .from(effectAttempts)
+      .where(
+        and(
+          eq(effectAttempts.pilotId, input.pilotId),
+          eq(effectAttempts.projectId, input.projectId),
+          eq(effectAttempts.correlationKey, input.correlationKey),
+          eq(effectAttempts.kind, "GIT_PUBLICATION"),
+        ),
+      )
+      .limit(1)
+  )[0];
+}
+
+export function publicationPreparedFromExistingAttempt(row: {
+  id: string;
+  status: string;
+  fingerprint: string;
+  planJson: string;
+}):
+  | {
+      ok: true;
+      attemptId: string;
+      status: string;
+      fingerprint: string;
+      repositoryId: string;
+      targetPath: string;
+      publicationBranch: string;
+    }
+  | { ok: false; code: string; message: string } {
+  let plan: PublicationPlan;
+  try {
+    plan = JSON.parse(row.planJson) as PublicationPlan;
+  } catch {
+    return { ok: false, code: "INVALID_PLAN", message: "Plan publication illisible" };
+  }
+  return {
+    ok: true,
+    attemptId: row.id,
+    status: row.status,
+    fingerprint: row.fingerprint,
+    repositoryId: plan.repositoryId,
+    targetPath: plan.targetPath,
+    publicationBranch: plan.publicationBranch,
+  };
+}
+
 /**
  * Structured operation results for one cognitive continuation.
  * Key/value lines only — Nora formulates the conversational reply.
@@ -585,6 +655,11 @@ export async function preparePublicationForMission(input: {
   const targetPath = input.targetPath;
   const designatedBase = input.targetBranch?.trim() || null;
   const explicitHead = input.publicationBranch?.trim() || null;
+  const qualifiedHead = resolveQualifiedPublicationHead({
+    explicitHead,
+    designatedBase,
+    openPullRequest: input.openPullRequest ?? null,
+  });
   let targetBranch = designatedBase || repository.defaultBranch?.trim() || "main";
   if (explicitHead && !designatedBase) {
     targetBranch = explicitHead;
@@ -599,7 +674,7 @@ export async function preparePublicationForMission(input: {
       repositoryId,
       targetPath,
       targetBranch,
-      publicationBranch: explicitHead,
+      publicationBranch: qualifiedHead,
       openPullRequest: input.openPullRequest ?? null,
       correlationKey: keys.publication,
     });
@@ -682,15 +757,15 @@ export async function resumeMissionAfterPublicationAuthorize(input: {
     };
   }

-  if (!attemptIsNoraMission(row)) {
+  if (!attemptIsConversationalPublication(row)) {
     return {
       dispatched: false,
       reconciled: false,
       status: row.status,
       restitution:
-        "Tentative hors mission Nora — reprise auto refusée (parcours classique authorize→dispatch).",
+        "Tentative hors corrélation conversationnelle — reprise auto refusée (parcours classique authorize→dispatch).",
       conversationMessageId: null,
-      error: "NOT_NORA_MISSION",
+      error: "NOT_CONVERSATIONAL_PUBLICATION",
       cognitiveContinue: "SKIPPED",
     };
   }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 7e42096fe..bacd5273d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -94,6 +94,7 @@ export type NoraGenerateInput = {
       turnCommandId: string;
       ownerPilotId: string;
       ownerToken?: string | null;
+      clientTurnKey?: string | null;
     };
   };
   /** Optional policy override (tests). */
@@ -1548,6 +1549,10 @@ async function runLiveWithToolsInner(
         generationId,
         budget: sharedToolBudget,
         sourceJournal,
+        clientTurnKey:
+          input.toolScope.activityContext?.clientTurnKey ??
+          input.toolScope.activityContext?.turnCommandId ??
+          null,
       })];
     }
     const ordinaryDelegation =
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 44c3ba35d..37bb13210 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -177,7 +177,10 @@ import {
   cognitiveContinueFromFacts,
   isPublicationPathClarificationResume,
   missionCorrelationKeys,
+  findGitPublicationAttemptByCorrelation,
+  gitNativePublicationCorrelationKey,
   preparePublicationForMission,
+  publicationPreparedFromExistingAttempt,
   publicationRefsFromClarifyingMission,
   recoverAuthorizedNoraMissions,
   resolvePublicationPathAfterClarification,
@@ -2151,6 +2154,7 @@ export async function postUserMessageAndNora(
               turnCommandId: reserved.commandId,
               ownerPilotId: pilotId,
               ownerToken: reserved.ownerToken,
+              clientTurnKey,
             },
           },
         });
@@ -5247,18 +5251,26 @@ export async function postUserMessageAndNora(
     } else if (await requireTurnOwnership(reserved.commandId, reserved.ownerToken)) {
       const designatedBase = missionIntent.targetBranch?.trim() || null;
       const explicitPublicationBranch = missionIntent.publicationBranch?.trim() || null;
-      const prepared = await preparePublicationForMission({
+      const gitNativeCorr = gitNativePublicationCorrelationKey(clientIntentKey);
+      const gitNativePrior = await findGitPublicationAttemptByCorrelation({
         pilotId,
         projectId: ctx.project.id,
-        documentId: pubTarget.documentId,
-        revisionId: pubTarget.revisionId,
-        clientIntentKey,
-        targetPath: effectiveTargetPath,
-        targetBranch: designatedBase,
-        publicationBranch: explicitPublicationBranch,
-        openPullRequest: missionIntent.openPullRequest ?? null,
-        repositoryFullName: missionIntent.repositoryHint,
+        correlationKey: gitNativeCorr,
       });
+      const prepared = gitNativePrior
+        ? publicationPreparedFromExistingAttempt(gitNativePrior)
+        : await preparePublicationForMission({
+            pilotId,
+            projectId: ctx.project.id,
+            documentId: pubTarget.documentId,
+            revisionId: pubTarget.revisionId,
+            clientIntentKey,
+            targetPath: effectiveTargetPath,
+            targetBranch: designatedBase,
+            publicationBranch: explicitPublicationBranch,
+            openPullRequest: missionIntent.openPullRequest ?? null,
+            repositoryFullName: missionIntent.repositoryHint,
+          });
       if (prepared.ok) {
         const prepStep: MissionProjection["steps"][number] = {
           id: "d7_prepare",
@@ -5315,8 +5327,9 @@ export async function postUserMessageAndNora(
           clientTurnKey,
           missionClientIntentKey: clientIntentKey,
           qualifiedPath: effectiveTargetPath,
-          // Bind the publication head the Pilote named (not the base branch).
-          qualifiedBranch: explicitPublicationBranch,
+          qualifiedBranch:
+            explicitPublicationBranch ??
+            (prepared.ok ? prepared.publicationBranch : null),
           wantsPublishFromQual: missionIntent.mayAuthorize,
           conditionStatus: missionIntent.conditionStatus,
         });
diff --git a/projects/sfia-studio-next/web/src/domains/execution/effect-service.ts b/projects/sfia-studio-next/web/src/domains/execution/effect-service.ts
index 5d9576b58..fa9a25281 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/effect-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/effect-service.ts
@@ -933,18 +933,27 @@ export async function preparePublication(input: {

   if (prior) {
     if (prior.fingerprint !== fingerprint) {
-      throw new StudioError("CONFLICT", "PAYLOAD_MISMATCH pour correlationKey", {
-        exposeMessage: true,
-      });
+      if (prior.status === "PREPARED") {
+        const supersededKey = `${prior.correlationKey}#superseded-${prior.id}`;
+        await db
+          .update(effectAttempts)
+          .set({ correlationKey: supersededKey, updatedAt: new Date() })
+          .where(eq(effectAttempts.id, prior.id));
+      } else {
+        throw new StudioError("CONFLICT", "PAYLOAD_MISMATCH pour correlationKey", {
+          exposeMessage: true,
+        });
+      }
+    } else {
+      return {
+        attemptId: prior.id,
+        status: prior.status,
+        idempotent: true as const,
+        fingerprint: prior.fingerprint,
+        plan: JSON.parse(prior.planJson) as PublicationPlan,
+        pathPolicy: policy,
+      };
     }
-    return {
-      attemptId: prior.id,
-      status: prior.status,
-      idempotent: true as const,
-      fingerprint: prior.fingerprint,
-      plan: JSON.parse(prior.planJson) as PublicationPlan,
-      pathPolicy: policy,
-    };
   }

   const attemptId = newId("efx");
diff --git a/projects/sfia-studio-next/web/src/domains/execution/publication-steps.ts b/projects/sfia-studio-next/web/src/domains/execution/publication-steps.ts
index ac8f2cf7a..b88247cf0 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/publication-steps.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/publication-steps.ts
@@ -62,6 +62,29 @@ export function resolvePublicationSteps(raw: unknown): PublicationStep[] {
   return validatePublicationSteps(raw);
 }

+/**
+ * Resolve the publication head Nora/Pilote qualified before correlation fallback.
+ * git_native: `branch` without `head` means publish on that existing branch.
+ */
+export function resolveQualifiedPublicationHead(input: {
+  explicitHead?: string | null;
+  designatedBase?: string | null;
+  openPullRequest?: boolean | null;
+  /** git_native publish_document_revision — branch alone names the destination. */
+  branchIsDestinationWhenHeadAbsent?: boolean;
+}): string | null {
+  const explicitHead = input.explicitHead?.trim() || null;
+  const designatedBase = input.designatedBase?.trim() || null;
+  if (explicitHead) return explicitHead;
+  if (!designatedBase) return null;
+  if (input.branchIsDestinationWhenHeadAbsent) return designatedBase;
+  if (input.openPullRequest === false) return designatedBase;
+  if (input.openPullRequest !== true && designatedBase !== "main") {
+    return designatedBase;
+  }
+  return null;
+}
+
 export function assertPlanPublicationSteps(plan: Pick<PublicationPlan, "steps">): void {
   validatePublicationSteps(plan.steps);
 }
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/publication-native-bridge.ts b/projects/sfia-studio-next/web/src/domains/integrations/publication-native-bridge.ts
index 0dc4fbe73..7d87a26c7 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/publication-native-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/publication-native-bridge.ts
@@ -2,6 +2,8 @@ import { and, eq } from "drizzle-orm";
 import { db } from "@/db/client";
 import { effectAttempts, humanDecisions } from "@/db/schema";
 import { dispatchPublication, preparePublication } from "@/domains/execution/effect-service";
+import { resolveQualifiedPublicationHead } from "@/domains/execution/publication-steps";
+import { isGitNativePublicationKey } from "@/domains/conversation/mission-continuity";
 import { StudioError } from "@/lib/http-errors";
 import { classifyPublicationPath } from "./path-policy";

@@ -84,6 +86,15 @@ export async function publishDocumentRevisionThroughD7(input: PublishDocumentRev
     throw new StudioError("ACCESS_DENIED", `Chemin refusé: ${policy.reason}`, { exposeMessage: true });
   }

+  const publicationBranch =
+    input.publicationBranch ??
+    resolveQualifiedPublicationHead({
+      explicitHead: null,
+      designatedBase: input.targetBranch,
+      openPullRequest: input.openPullRequest ?? null,
+      branchIsDestinationWhenHeadAbsent: isGitNativePublicationKey(input.correlationKey),
+    });
+
   const prepared = await preparePublication({
     pilotId: input.pilotId,
     projectId: input.projectId,
@@ -92,7 +103,7 @@ export async function publishDocumentRevisionThroughD7(input: PublishDocumentRev
     repositoryId: input.repositoryId,
     targetPath: policy.normalizedPath,
     targetBranch: input.targetBranch,
-    publicationBranch: input.publicationBranch ?? null,
+    publicationBranch,
     openPullRequest: input.openPullRequest ?? null,
     correlationKey: input.correlationKey,
   });
diff --git a/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
index f6fbcf7cd..104a81789 100644
--- a/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
@@ -6,10 +6,13 @@ import { and, eq } from "drizzle-orm";
 import { db } from "@/db/client";
 import {
   authorizedRepositories,
+  conversationTurnCommands,
+  conversations,
   documentPublicationRefs,
   documentRevisions,
   documents,
   effectAttempts,
+  messages,
   integrationAuthorizations,
   observedGitFacts,
   pilots,
@@ -26,6 +29,7 @@ import {
 import { OAuthConcurrencyBarrier } from "@/domains/integrations/oauth-concurrency-barrier";
 import { sealSecret } from "@/lib/token-crypto";
 import { attachRepositoryToProject } from "@/domains/integrations/project-link-service";
+import { resolveGitHubProvider } from "@/domains/integrations/github-provider";
 import { readGitFile } from "@/domains/integrations/resource-service";
 import {
   getScriptedMutationCounts,
@@ -38,6 +42,9 @@ import {
   scriptedSetPrMarker,
 } from "@/domains/integrations/scripted-github-provider";
 import { classifyPublicationPath } from "@/domains/integrations/path-policy";
+import { publishDocumentRevisionThroughD7 } from "@/domains/integrations/publication-native-bridge";
+import { admitConversationalPublicationMandate } from "@/domains/conversation/conversation-publication-authority";
+import { gitNativePublicationCorrelationKey } from "@/domains/conversation/mission-continuity";
 import {
   authorizeMerge,
   authorizePublication,
@@ -333,12 +340,12 @@ describe("PostgreSQL ML4 git collaboration corrective B1–B8 (SCRIPTED)", () =>
     expect(getScriptedMutationCounts(pilotId).createBranch).toBe(0);
   });

-  it("B2: correlationKey payload mismatch conflicts", async () => {
+  it("B2: correlationKey payload mismatch on PREPARED supersede then reprepare", async () => {
     const { pilotId, projectId, preparationId } = await seedProject("git-b2m");
     const { repoId } = await connectAndAttach(pilotId, projectId);
     const { documentId, revisionId } = await availableDoc(pilotId, preparationId, "B2m");
     const key = newId("ck");
-    await preparePublication({
+    const first = await preparePublication({
       pilotId,
       projectId,
       documentId,
@@ -348,18 +355,22 @@ describe("PostgreSQL ML4 git collaboration corrective B1–B8 (SCRIPTED)", () =>
       targetBranch: "main",
       correlationKey: key,
     });
-    await expect(
-      preparePublication({
-        pilotId,
-        projectId,
-        documentId,
-        revisionId,
-        repositoryId: repoId,
-        targetPath: "docs/other.md",
-        targetBranch: "main",
-        correlationKey: key,
-      }),
-    ).rejects.toMatchObject({ code: "CONFLICT" });
+    const second = await preparePublication({
+      pilotId,
+      projectId,
+      documentId,
+      revisionId,
+      repositoryId: repoId,
+      targetPath: "docs/other.md",
+      targetBranch: "main",
+      correlationKey: key,
+    });
+    expect(second.attemptId).not.toBe(first.attemptId);
+    expect(second.plan.targetPath).toBe("docs/other.md");
+    const superseded = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, first.attemptId)).limit(1)
+    )[0]!;
+    expect(superseded.correlationKey).toContain("#superseded-");
   });

   it("B3/AT-13: merge bound to publication attempt; arbitrary PR refused", async () => {
@@ -3543,6 +3554,132 @@ describe("PostgreSQL ML4 publication integrity T01–T20 (SCRIPTED)", () => {
     expect(refs[0]!.prNumber).toBeNull();
   });

+  it("N08-A01: git_native branch sans head + mandat conversationnel → COMPLETED sur branche qualifiée", async () => {
+    const { pilotId, projectId, preparationId, repoId, documentId, revisionId } =
+      await seedPub("n08-a01");
+    const branch = "docs/atlas-documentation";
+    const fullName = "acme/docs-projet";
+    const provider = resolveGitHubProvider();
+    const mainSha = await provider.getRefSha(pilotId, fullName, "main");
+    await provider.createBranch(pilotId, fullName, branch, mainSha);
+    const clientTurnKey = newId("turn-n08");
+    const conversationId = newId("conv");
+    await db.insert(conversations).values({
+      id: conversationId,
+      preparationId,
+      projectId,
+      ownerPilotId: pilotId,
+    });
+    const userMessageId = newId("msg");
+    const userStatement =
+      "Publie la révision sur docs/atlas-documentation — je t'autorise à exécuter la publication.";
+    await db.insert(messages).values({
+      id: userMessageId,
+      conversationId,
+      role: "user",
+      content: userStatement,
+      status: "COMPLETE",
+      ordinal: 1,
+    });
+    await db.insert(conversationTurnCommands).values({
+      id: newId("tcmd"),
+      conversationId,
+      ownerPilotId: pilotId,
+      clientTurnKey,
+      userMessageId,
+      requestFingerprint: clientTurnKey,
+      operationId: newId("op"),
+      status: "COMPLETE",
+      ownerToken: newId("own"),
+    });
+
+    const correlationKey = gitNativePublicationCorrelationKey(clientTurnKey);
+    const bridgePrep = await publishDocumentRevisionThroughD7({
+      pilotId,
+      projectId,
+      documentId,
+      revisionId,
+      repositoryId: repoId,
+      targetPath: "atlas/n08-a01.md",
+      targetBranch: branch,
+      publicationBranch: null,
+      openPullRequest: false,
+      correlationKey,
+    });
+    expect(bridgePrep.phase).toBe("PREPARED");
+    expect(bridgePrep.publicationBranch).toBe(branch);
+
+    resetScriptedMutationCounts(pilotId);
+    const mandate = await admitConversationalPublicationMandate({
+      pilotId,
+      projectId,
+      attemptId: bridgePrep.attemptId,
+      userMessageId,
+      userStatement,
+      clientTurnKey,
+      missionClientIntentKey: clientTurnKey,
+      qualifiedPath: "atlas/n08-a01.md",
+      qualifiedBranch: branch,
+      wantsPublishFromQual: true,
+      conditionStatus: "NONE",
+      autoResumeMission: false,
+    });
+    expect(mandate.authorized).toBe(true);
+    expect(mandate.decisionId).toBeTruthy();
+
+    const done = await dispatchPublication({
+      pilotId,
+      projectId,
+      attemptId: bridgePrep.attemptId,
+    });
+    expect(done.status).toBe("COMPLETED");
+    expect(getScriptedMutationCounts(pilotId).createBranch).toBe(0);
+    expect(getScriptedMutationCounts(pilotId).createPR).toBe(0);
+    const refs = await pubRefs(bridgePrep.attemptId);
+    expect(refs).toHaveLength(1);
+    expect(refs[0]!.status).toBe("COMMITTED");
+    expect(refs[0]!.targetBranch).toBe(branch);
+  });
+
+  it("N08-A11: reprepare PREPARED incompatible — supersede puis nouvelle préparation", async () => {
+    const { pilotId, projectId, repoId, documentId, revisionId } = await seedPub("n08-a11");
+    const corr = newId("n08-a11-corr");
+    const wrong = await preparePublication({
+      pilotId,
+      projectId,
+      documentId,
+      revisionId,
+      repositoryId: repoId,
+      targetPath: "docs/n08-a11.md",
+      targetBranch: "main",
+      correlationKey: corr,
+    });
+    expect(wrong.status).toBe("PREPARED");
+    expect(wrong.plan.publicationBranch.startsWith("sfia/pub-")).toBe(true);
+
+    const fixed = await preparePublication({
+      pilotId,
+      projectId,
+      documentId,
+      revisionId,
+      repositoryId: repoId,
+      targetPath: "docs/n08-a11.md",
+      targetBranch: "main",
+      publicationBranch: "main",
+      openPullRequest: false,
+      correlationKey: corr,
+    });
+    expect(fixed.status).toBe("PREPARED");
+    expect(fixed.plan.steps).toEqual(["PUBLISH_FILE"]);
+    expect(fixed.plan.publicationBranch).toBe("main");
+    expect(fixed.attemptId).not.toBe(wrong.attemptId);
+
+    const superseded = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, wrong.attemptId)).limit(1)
+    )[0]!;
+    expect(superseded.correlationKey).toContain("#superseded-");
+  });
+
   it("T13: timeout/lost ACK — succès seulement si effet réellement prouvé", async () => {
     const { pilotId, projectId, repoId, documentId, revisionId } = await seedPub("t13-lost");
     const prepared = await preparePublication({
diff --git a/projects/sfia-studio-next/web/tests/unit/publication-steps.test.ts b/projects/sfia-studio-next/web/tests/unit/publication-steps.test.ts
index 6354afea2..2b99aaa58 100644
--- a/projects/sfia-studio-next/web/tests/unit/publication-steps.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/publication-steps.test.ts
@@ -4,6 +4,7 @@ import {
   NOMINAL_PUBLICATION_STEPS,
   qualifyPlanEffectProviderMode,
   resolvePublicationBinding,
+  resolveQualifiedPublicationHead,
   resolvePublicationSteps,
   validatePublicationSteps,
 } from "@/domains/execution/publication-steps";
@@ -122,6 +123,35 @@ describe("publication steps validation (T01–T08 helpers)", () => {
   });
 });

+describe("resolveQualifiedPublicationHead", () => {
+  it("git_native branch sans head → destination explicite", () => {
+    expect(
+      resolveQualifiedPublicationHead({
+        designatedBase: "docs/atlas-documentation",
+        branchIsDestinationWhenHeadAbsent: true,
+      }),
+    ).toBe("docs/atlas-documentation");
+  });
+
+  it("base non-main sans PR implicite → publish sur branche qualifiée", () => {
+    expect(
+      resolveQualifiedPublicationHead({
+        designatedBase: "docs/atlas-documentation",
+        openPullRequest: null,
+      }),
+    ).toBe("docs/atlas-documentation");
+  });
+
+  it("main seul sans head → pas de substitution (correlation fallback aval)", () => {
+    expect(
+      resolveQualifiedPublicationHead({
+        designatedBase: "main",
+        openPullRequest: null,
+      }),
+    ).toBeNull();
+  });
+});
+
 describe("resolvePublicationBinding", () => {
   it("head = base → commit direct sans PR", () => {
     const b = resolvePublicationBinding({
