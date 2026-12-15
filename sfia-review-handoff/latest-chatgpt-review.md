# SFIA Review Pack Full — Atlas cognitive continuity corrective

Date (UTC): 2026-12-15T20:58:47Z
Cycle: 8 Delivery INC — profil Standard — SEF v0.2 — Review Pack FULL
Objectif: ATLAS-001/002/004 correctifs; ATLAS-003 diagnostic read-only
Verdict cycle: **READY FOR CHATGPT TECHNICAL REVIEW**

## Git truth (final)
- Branch: fix/next-cognitive-production-continuity
- HEAD: da7bbd32c4b273c7861d592c81b765898a74c676
- Tree: 8a3aece1e541d47729d6e87b7f44ac809bc44f23
- Base main: c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4
- BUILD_ID (local build): tGMTyKFmKd4fzo-lUYlMI
- DEV URL: http://127.0.0.1:3100 (lane DEV, STUDIO_LANE=DEV)
- GitHub commit: https://github.com/mcleland147/sfia-workspace/commit/da7bbd32c4b273c7861d592c81b765898a74c676

## Anomalies
### ATLAS-001 — FIX CANDIDATE
ProjectOverview cycle card: removed fixed height/maxHeight and overflow hidden; minHeight retained so Voir la trajectoire stays visible without active cycle.
### ATLAS-002 — FIX CANDIDATE
Specialist complementary allocation: allocation.admission events with allocationRole COMPLEMENTARY; activity projection surfaces primary + complementary rows; segmentIndex propagated for FinOps attribution.
### ATLAS-003 — PARTIALLY DIAGNOSED — CORRECTION DEFERRED BY MORRIS
Partial D4 reads (ToolCoverage PARTIAL via trimChars) and transport retries are nominal bounded reads; no code change this cycle.
### ATLAS-004 — FIX CANDIDATE (OPEN until Morris RECETTE retest)
Saturated envelope fork NEW_PRODUCTION_FROM_PRIOR_ACQUIS; document production signal includes documentProposal; attachment resume excludes stale prep OPEN orphans when project-scoped works exist; sourceEvidence editorial trim before Zod; clarify replyDraft restitution when assistant body empty; interruption notices enriched.

## Tests executed (DEV)
- Unit: cognitive-work-attachment-eligibility (4), cognitive-saturated-attachment (2), ml5-structured-output-failure (15 incl sourceEvidence trim), activity-labels (+complementary), project-overview-next-envisaged
- PG integration: cognitive-work-attachment.pg (7/7) with STUDIO_DEV_TEST_LOGIN=1
- Build: npm run build PASS
- Reserves: structured-output-isolation assistant refusal text in message body (pre-existing on main); semantic-qualification static authorship test drift; ml5-cognitive-failure double qual probe (historical)

## Git diff stat
 .../construction/delivery-history.md               |   4 +
 .../web/src/components/figma/NoraLiveActivity.tsx  |   9 ++
 .../web/src/components/figma/ProjectOverview.tsx   |   3 -
 .../src/domains/conversation/activity-labels.ts    |  48 ++++++-
 .../src/domains/conversation/cognitive-mission.ts  |  57 +++++++-
 .../conversation/cognitive-work-attachment.ts      |  32 ++++-
 .../web/src/domains/conversation/nora-adapter.ts   |   1 +
 .../conversation/run-nora-cognitive-turn.ts        | 154 +++++++++++++++++----
 .../domains/conversation/semantic-qualification.ts |  48 ++++++-
 .../web/src/domains/conversation/service.ts        |   7 +
 .../src/domains/conversation/turn-projection.ts    |   6 +
 .../src/domains/conversation/usage-accounting.ts   |   2 +
 .../web/tests/unit/activity-labels.test.ts         |  36 +++++
 .../unit/cognitive-saturated-attachment.test.ts    |  71 ++++++++++
 .../cognitive-work-attachment-eligibility.test.ts  |  33 +++++
 .../unit/ml5-structured-output-failure.test.ts     |  31 +++++
 16 files changed, 504 insertions(+), 38 deletions(-)

## Git diff name-status
M	projects/sfia-studio-next/construction/delivery-history.md
M	projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
M	projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
M	projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
M	projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
M	projects/sfia-studio-next/web/src/domains/conversation/cognitive-work-attachment.ts
M	projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
M	projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
M	projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
M	projects/sfia-studio-next/web/src/domains/conversation/service.ts
M	projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
M	projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
M	projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
A	projects/sfia-studio-next/web/tests/unit/cognitive-saturated-attachment.test.ts
A	projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-eligibility.test.ts
M	projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts

## Full patch (base..HEAD)
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 3ea005a11..c94ddb3d9 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 15/12/2026 — correctif continuité cognitive Atlas (candidat DEV)
+
+delivery_id ATLAS-COGNITIVE-CONTINUITY-FIX-2026-12-15. Branche `fix/next-cognitive-production-continuity`, base `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4`. PATCH compatible, `0.0.0-dev`, NO RELEASE, NOT MERGED, RECETTE non livrée. Périmètre : ATLAS-001 (carte Projet), ATLAS-002 (traçabilité allocation complémentaire), ATLAS-004 (rattachement, saturation enveloppe, `sourceEvidence`, restitution clarification), diagnostic read-only ATLAS-003. Gates : READY FOR CHATGPT TECHNICAL REVIEW — ATLAS-004 reste OPEN jusqu’au retest RECETTE Morris. HEAD de publication et SHA runtime DEV à renseigner après commit/push de ce cycle.
+
 ## ÉTAT COURANT — 15/12/2026 — réception Morris et intégration Git autorisée

 **MORRIS DEV AND RECETTE ACCEPTANCE WITH RESERVES** (15/12/2026). Candidat reçu inchangé : code `56381ab29dae428b164c3a04da5c59b9f88e84d3`, arbre web `8f333099a89d2e9980894cc84a4eb965c4cb90e1`, BUILD_ID `0-Rpg-Q32GoyN4SZztmNa`, schéma 033 sur DEV (:3100) et RECETTE (:3200). **INTEGRATION AUTHORIZED — MERGE PENDING** sous gates CI ; aucun merge prononcé dans cette entrée tant que la PR n’est pas qualifiée. Réserves cognitives Morris du 15/12 (proportionnalité des restitutions sur projets matures ; continuité LIVE Procura non établie — exit N08) : acceptées pour l’intégration, non diagnostiquées. Réserves techniques : B1/B2, C1, FIN-05, complétude financière, CONF-EXPORT, performance — registre inchangé. NOT MERGED. NO RELEASE.
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
index 2677a971f..fd6adbbd8 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
@@ -163,6 +163,15 @@ export function ActivityChronology(props: {
             <span>Modèle appliqué</span>
             <span>{view.resources.appliedModel || "non attesté"}</span>
           </p>
+          {view.resources.complementary?.map((row, index) => (
+            <p key={`complementary-${index}`}>
+              <span>Ressource complémentaire admise</span>
+              <span>
+                {row.admittedModel}
+                {row.effortLabel ? ` · effort ${row.effortLabel}` : ""}
+              </span>
+            </p>
+          ))}
         </div>
       ) : null}
     </div>
diff --git a/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx b/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
index e9bfb3eeb..1971a33ee 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
@@ -105,13 +105,10 @@ export function ProjectOverview(props: {
         data-testid="project-overview-cycle-card"
         style={{
           borderColor: "#2b3850",
-          height: 222,
           minHeight: 222,
-          maxHeight: 222,
           padding: "22px 28px",
           width: "100%",
           maxWidth: 1358,
-          overflow: "hidden",
         }}
       >
         {cycle ? (
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index 529a9f9c0..a7dfa16f2 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -931,6 +931,11 @@ export type ActivityPresentation = {
     proposedEffortLabel: string | null;
     /** Fact about the proposal, not a claim that Nora judged the couple. */
     allocationFact: string | null;
+    complementary?: Array<{
+      admittedModel: string;
+      effortLabel: string | null;
+      allocationFact: string | null;
+    }>;
   } | null;
 };

@@ -977,18 +982,44 @@ export function publicAllocationFact(raw: Record<string, unknown> | null | undef
   return null;
 }

+function isComplementaryAllocation(detail: Record<string, unknown> | null | undefined): boolean {
+  return detailString(detail, "allocationRole") === "COMPLEMENTARY";
+}
+
 function latestCorrelatedAllocation(
   events: Array<{ sequence: number; phase?: string | null; detail?: Record<string, unknown> | null }>,
 ) {
   return [...events]
     .filter((event) => {
       const phase = (event.phase || "").toLowerCase();
-      return phase === "allocation.admission" || phase === "allocation.refusal";
+      if (phase !== "allocation.admission" && phase !== "allocation.refusal") return false;
+      return !isComplementaryAllocation(event.detail ?? null);
     })
     .sort((left, right) => left.sequence - right.sequence)
     .at(-1);
 }

+function complementaryAllocationsFromEvents(
+  events: Array<{ sequence: number; phase?: string | null; detail?: Record<string, unknown> | null }>,
+) {
+  return [...events]
+    .filter((event) => {
+      const phase = (event.phase || "").toLowerCase();
+      return phase === "allocation.admission" && isComplementaryAllocation(event.detail ?? null);
+    })
+    .sort((left, right) => left.sequence - right.sequence)
+    .map((event) => {
+      const detail = event.detail ?? {};
+      const admittedModel = detailString(detail, "admittedModel") || "non attesté";
+      const effortKey = (detailString(detail, "admittedEffort") || "").toLowerCase();
+      return {
+        admittedModel,
+        effortLabel: EFFORT_LABEL[effortKey] || null,
+        allocationFact: allocationFactFromAdmission(detail) ?? ALLOCATION_FACT.admitted,
+      };
+    });
+}
+
 function allocationFactFromAdmission(
   detail: Record<string, unknown> | null | undefined,
 ): string | null {
@@ -1338,6 +1369,7 @@ export function projectActivityPresentation(input: {

   const allocation = latestCorrelatedAllocation(events);
   const proposedEffort = detailString(allocation?.detail, "proposedEffort");
+  const complementary = complementaryAllocationsFromEvents(events);
   const resources = allocation
     ? {
         proposedModel: detailString(allocation.detail, "proposedModel"),
@@ -1347,8 +1379,20 @@ export function projectActivityPresentation(input: {
         effortLabel: EFFORT_LABEL[(detailString(allocation.detail, "admittedEffort") || "").toLowerCase()] || null,
         proposedEffortLabel: EFFORT_LABEL[(proposedEffort || "").toLowerCase()] || null,
         allocationFact: allocationFactFromAdmission(allocation.detail) ?? ALLOCATION_FACT.undocumented,
+        ...(complementary.length > 0 ? { complementary } : {}),
       }
-    : null;
+    : complementary.length > 0
+      ? {
+          proposedModel: null,
+          admittedModel: null,
+          requestedModel: null,
+          appliedModel: null,
+          effortLabel: null,
+          proposedEffortLabel: null,
+          allocationFact: ALLOCATION_FACT.undocumented,
+          complementary,
+        }
+      : null;

   return {
     title,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
index 181817d73..bda2fd018 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
@@ -197,6 +197,7 @@ export type SpecialistAccountingContext = {
   conversationId?: string | null;
   turnId?: string | null;
   cognitiveWorkId?: string | null;
+  segmentIndex?: number | null;
   parentInvocationId?: string | null;
   parentGenerationId?: string | null;
   operationId?: string | null;
@@ -234,7 +235,7 @@ export function launchPreparedSpecialist(input: {
     tools: prepared.tools as never,
     handoffs: [],
   });
-  return launchSpecialistMission({
+  const launched = launchSpecialistMission({
     turn: input.turn,
     parentSignal: input.parentSignal,
     start: (signal, missionId) =>
@@ -259,6 +260,7 @@ export function launchPreparedSpecialist(input: {
               modelRequested: prepared.modelId,
               effortRequested: prepared.effort,
               ...input.accounting,
+              segmentIndex: input.accounting?.segmentIndex ?? null,
             });
           } catch {
             try {
@@ -331,6 +333,59 @@ export function launchPreparedSpecialist(input: {
       });
     },
   });
+  if (launched.ok) {
+    void noteComplementaryAllocation({
+      accounting: input.accounting,
+      missionId: launched.missionId,
+      admittedModel: prepared.modelId,
+      admittedEffort: prepared.effort,
+      proposedModel: input.mission.proposedModelId,
+      proposedEffort: input.mission.proposedEffort,
+    });
+  }
+  return launched;
+}
+
+async function noteComplementaryAllocation(input: {
+  accounting?: SpecialistAccountingContext;
+  missionId: string;
+  admittedModel: string;
+  admittedEffort: string;
+  proposedModel: string;
+  proposedEffort: string;
+}): Promise<void> {
+  const conversationId = input.accounting?.conversationId;
+  const turnCommandId = input.accounting?.turnId;
+  const ownerPilotId = input.accounting?.ownerPilotId;
+  if (!conversationId || !turnCommandId || !ownerPilotId) return;
+  try {
+    const { appendActivityEvent } = await import("./activity-projection");
+    await appendActivityEvent({
+      conversationId,
+      turnCommandId,
+      ownerPilotId,
+      ownerToken: input.accounting?.ownerToken ?? null,
+      generationId: input.accounting?.parentGenerationId ?? null,
+      phase: "allocation.admission",
+      nature: "OBSERVED",
+      status: "COMPLETED",
+      summary: `Ressource complémentaire admise ${input.admittedModel}`,
+      detail: {
+        version: 1,
+        allocationRole: "COMPLEMENTARY",
+        actor: "STUDIO",
+        missionId: input.missionId,
+        workId: input.accounting?.cognitiveWorkId ?? null,
+        proposedModel: input.proposedModel,
+        proposedEffort: input.proposedEffort,
+        admittedModel: input.admittedModel,
+        admittedEffort: input.admittedEffort,
+        allocationFact: "Proposition admise",
+      },
+    });
+  } catch {
+    /* complementary allocation trace must not block the mission */
+  }
 }

 export async function recoverSpecialistMission(
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work-attachment.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work-attachment.ts
index 56b09e8d4..ea33e07c0 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work-attachment.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work-attachment.ts
@@ -85,12 +85,36 @@ export function qualifiedAttachment(input: {
   };
 }

+/**
+ * Prep-only OPEN works without project_id stay valid while the preparation is still sas-only.
+ * Once at least one project-scoped work exists for the active project, stale prep-only OPEN
+ * orphans must not be offered as resume targets (Atlas cgw_6705c715 class).
+ */
+export function filterWorksEligibleForAttachmentResume(
+  works: Array<{ id: string; status: string; projectId?: string | null }>,
+  ctx: { projectId?: string | null },
+): Array<{ id: string; status: string; objective?: string | null; projectId?: string | null }> {
+  const projectId = ctx.projectId?.trim() || null;
+  if (!projectId) return works;
+  const hasProjectScoped = works.some((work) => work.projectId === projectId);
+  return works.filter((work) => {
+    if (work.projectId === projectId) return true;
+    if (work.projectId && work.projectId !== projectId) return false;
+    if (!hasProjectScoped) return true;
+    return work.status !== "OPEN";
+  });
+}
+
 export function attachmentResumeChoices(input: {
   userText: string;
-  works: Array<{ id: string; status: string; objective?: string | null }>;
+  works: Array<{ id: string; status: string; objective?: string | null; projectId?: string | null }>;
+  projectId?: string | null;
 }): NonNullable<NoraTurnQualification["continueChoices"]> {
   const text = input.userText.trim();
   if (!text) return [];
+  const eligible = filterWorksEligibleForAttachmentResume(input.works, {
+    projectId: input.projectId,
+  });
   const choices: NonNullable<NoraTurnQualification["continueChoices"]> = [
     {
       id: "attach_independent",
@@ -99,7 +123,7 @@ export function attachmentResumeChoices(input: {
       forceNewCognitiveWork: true,
     },
   ];
-  for (const work of input.works) {
+  for (const work of eligible) {
     if (choices.length >= 6) break;
     if (work.status !== "OPEN" && work.status !== "RUNNING" && work.status !== "SUSPENDED") {
       continue;
@@ -117,7 +141,8 @@ export function attachmentResumeChoices(input: {

 export function attachmentLimitQualification(input: {
   userText: string;
-  works: Array<{ id: string; status: string; objective?: string | null }>;
+  works: Array<{ id: string; status: string; objective?: string | null; projectId?: string | null }>;
+  projectId?: string | null;
   kind: "technical" | "clarify";
 }): NoraTurnQualification {
   return {
@@ -133,6 +158,10 @@ export function attachmentLimitQualification(input: {
       input.kind === "clarify"
         ? ATTACHMENT_SEMANTIC_CLARIFY
         : ATTACHMENT_TECHNICAL_LIMIT,
-    continueChoices: attachmentResumeChoices(input),
+    continueChoices: attachmentResumeChoices({
+      userText: input.userText,
+      works: input.works,
+      projectId: input.projectId,
+    }),
   };
 }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index c4e7ad3cc..81d47e343 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1543,6 +1543,7 @@ async function runLiveWithToolsInner(
           conversationId: input.toolScope.activityContext?.conversationId ?? null,
           turnId: input.toolScope.activityContext?.turnCommandId ?? null,
           cognitiveWorkId: input.cognitiveWorkId ?? null,
+          segmentIndex: input.segmentIndex ?? null,
           parentInvocationId: getFrontierAlsStore()?.invocationId ?? null,
           parentGenerationId: generationId,
           operationId: input.toolScope.operationId ?? null,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index 3249c5593..6f6fa35a4 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -40,6 +40,7 @@ import {
 import {
   ATTACHMENT_PROBE_CANDIDATE_CONTRACT,
   attachmentLimitQualification,
+  filterWorksEligibleForAttachmentResume,
 } from "./cognitive-work-attachment";
 import {
   generateNoraReply,
@@ -877,12 +878,79 @@ export function continueAfterTechnicalBoundary(
   return "stop";
 }

+export function cognitiveWorkUsageTotal(
+  work: Pick<CognitiveWorkRow, "resources">,
+): number {
+  return (work.resources.inputTokens ?? 0) + (work.resources.outputTokens ?? 0);
+}
+
+/** Envelope saturation — includes RUNNING works that exceeded the soft floor. */
+export function isWorkEnvelopeSaturated(
+  work: Pick<CognitiveWorkRow, "resources" | "interruptCause">,
+  saturatedFloor: number,
+): boolean {
+  const cause = work.interruptCause ?? "";
+  if (
+    cause === "GLOBAL_TOKEN_BUDGET_EXHAUSTED" ||
+    cause === "GLOBAL_SEGMENT_BUDGET_EXHAUSTED" ||
+    cause === "GLOBAL_BUDGET_EXHAUSTED"
+  ) {
+    return true;
+  }
+  return cognitiveWorkUsageTotal(work) >= saturatedFloor;
+}
+
+/** Structured documentary production signal (probe or full qualification). */
+export function qualificationSignalsDocumentProduction(
+  qualification?: NoraTurnQualification | null,
+): boolean {
+  if (!qualification) return false;
+  if (
+    (qualification.intents ?? []).some(
+      (i) =>
+        i.capabilityId === "d4.create_document" &&
+        (i.mode === "REQUEST_EFFECT" || i.mode === "PREPARE"),
+    )
+  ) {
+    return true;
+  }
+  return Boolean(qualification.documentProposal?.contentMarkdown?.trim());
+}
+
+function saturatedResumeDecision(input: {
+  work: CognitiveWorkRow;
+  priorWithAcquis: CognitiveWorkRow[];
+  saturatedFloor: number;
+  wantsDocumentProduction: boolean;
+}): Awaited<ReturnType<typeof resolveCognitiveWorkAttachment>> | null {
+  if (!isWorkEnvelopeSaturated(input.work, input.saturatedFloor)) return null;
+  const reuseAcquis =
+    input.priorWithAcquis.length > 0 &&
+    (input.wantsDocumentProduction ||
+      input.work.production?.kind === "REPLY" ||
+      input.work.production?.kind === "DOCUMENT");
+  if (reuseAcquis) {
+    return {
+      forceNew: true,
+      reason: "NEW_PRODUCTION_FROM_PRIOR_ACQUIS",
+      parentWorkId: input.work.id,
+    };
+  }
+  return {
+    forceNew: false,
+    workId: null,
+    reason: "EXHAUSTED_WORK_NEEDS_FORK_OR_CLARIFY",
+    needsClarify: true,
+  };
+}
+
 /**
  * C18 — semantic attachment: Nora may propose relation/workId; server validates.
  */
 export async function resolveCognitiveWorkAttachment(input: {
   pilotId: string;
   preparationId: string;
+  projectId?: string | null;
   workId?: string | null;
   forceNewWork?: boolean;
   userText?: string | null;
@@ -914,6 +982,11 @@ export async function resolveCognitiveWorkAttachment(input: {
     return works.some((work) => work.id === proposed) ? proposed : null;
   })();
   const provenanceParent = designatedParent;
+  const wantsCreateDoc = qualificationSignalsDocumentProduction(input.qualification);
+  const saturatedFloor = Math.max(
+    190_000,
+    Math.floor(cognitiveEnvelopeLimits().maxTokens * 0.95),
+  );

   if (input.forceNewWork === true) {
     return {
@@ -933,6 +1006,13 @@ export async function resolveCognitiveWorkAttachment(input: {
         needsClarify: true,
       };
     }
+    const saturated = saturatedResumeDecision({
+      work: hit,
+      priorWithAcquis,
+      saturatedFloor,
+      wantsDocumentProduction: wantsCreateDoc,
+    });
+    if (saturated) return saturated;
     return { workId: hit.id, forceNew: false, reason: "EXPLICIT_WORK_ID" };
   }

@@ -951,18 +1031,11 @@ export async function resolveCognitiveWorkAttachment(input: {
   // is a distinct cognitive work (own envelope). Never auto-continue a saturated work
   // for a create_document effect; Nora may still CONTINUE for true follow-up.
   // A — document-from-prior is driven by structured intents / relation, never lexical regex.
-  const wantsCreateDoc = (input.qualification?.intents ?? []).some(
-    (i) =>
-      i.capabilityId === "d4.create_document" &&
-      (i.mode === "REQUEST_EFFECT" || i.mode === "PREPARE"),
-  );
   // INDEPENDENT / MATERIAL_CHANGE already returned above; here only create_document fork.
   const semanticNewFromPrior =
     wantsCreateDoc &&
     (relation === "CONTINUE" || relation == null) &&
     priorWithAcquis.length > 0;
-  const { maxTokens: envelopeMax } = cognitiveEnvelopeLimits();
-  const saturatedFloor = Math.max(190_000, Math.floor(envelopeMax * 0.95));
   const exhausted = works.filter(
     (w) =>
       (w.status === "SUSPENDED" || w.status === "COMPLETE" || w.status === "FAILED") &&
@@ -1015,15 +1088,13 @@ export async function resolveCognitiveWorkAttachment(input: {
   if (relation === "CONTINUE" && proposed) {
     const hit = works.find((w) => w.id === proposed);
     if (hit) {
-      if (exhausted.some((w) => w.id === hit.id)) {
-        // Never re-enter a saturated envelope via proposed CONTINUE.
-        return {
-          forceNew: false,
-          workId: null,
-          reason: "EXHAUSTED_WORK_NEEDS_FORK_OR_CLARIFY",
-          needsClarify: true,
-        };
-      }
+      const saturated = saturatedResumeDecision({
+        work: hit,
+        priorWithAcquis,
+        saturatedFloor,
+        wantsDocumentProduction: wantsCreateDoc,
+      });
+      if (saturated) return saturated;
       return { workId: hit.id, forceNew: false, reason: "SEMANTIC_PROPOSED_WORK" };
     }
     return {
@@ -1051,13 +1122,25 @@ export async function resolveCognitiveWorkAttachment(input: {
   }

   // C19: never deduce continuation from sole open presence without CONTINUE.
-  const open = works.filter(
-    (w) => w.status === "OPEN" || w.status === "SUSPENDED" || w.status === "RUNNING",
-  );
+  const open = filterWorksEligibleForAttachmentResume(
+    works.filter(
+      (w) => w.status === "OPEN" || w.status === "SUSPENDED" || w.status === "RUNNING",
+    ),
+    { projectId: input.projectId },
+  ) as CognitiveWorkRow[];
   if (relation === "CONTINUE") {
     if (proposed) {
       const hit = works.find((w) => w.id === proposed);
-      if (hit) return { workId: hit.id, forceNew: false, reason: "SEMANTIC_CONTINUE_PROPOSED" };
+      if (hit) {
+        const saturated = saturatedResumeDecision({
+          work: hit,
+          priorWithAcquis,
+          saturatedFloor,
+          wantsDocumentProduction: wantsCreateDoc,
+        });
+        if (saturated) return saturated;
+        return { workId: hit.id, forceNew: false, reason: "SEMANTIC_CONTINUE_PROPOSED" };
+      }
       return {
         forceNew: false,
         workId: null,
@@ -1066,7 +1149,15 @@ export async function resolveCognitiveWorkAttachment(input: {
       };
     }
     if (open.length === 1) {
-      return { workId: open[0]!.id, forceNew: false, reason: "SEMANTIC_CONTINUE_SINGLE" };
+      const hit = open[0]!;
+      const saturated = saturatedResumeDecision({
+        work: hit,
+        priorWithAcquis,
+        saturatedFloor,
+        wantsDocumentProduction: wantsCreateDoc,
+      });
+      if (saturated) return saturated;
+      return { workId: hit.id, forceNew: false, reason: "SEMANTIC_CONTINUE_SINGLE" };
     }
     if (open.length > 1) {
       return {
@@ -1390,7 +1481,10 @@ export async function runNoraCognitiveTurn(
     if (attachmentProbeUsed && isTechnicalQualificationFailure(probeReply)) {
       const qualification = attachmentLimitQualification({
         userText: input.userText,
-        works: openWorks,
+        works: filterWorksEligibleForAttachmentResume(openWorks, {
+          projectId: input.projectId,
+        }),
+        projectId: input.projectId,
         kind: "technical",
       });
       const technicalStatus =
@@ -1441,6 +1535,7 @@ export async function runNoraCognitiveTurn(
       attachment = await resolveCognitiveWorkAttachment({
         pilotId: input.pilotId,
         preparationId: input.preparationId,
+        projectId: input.projectId,
         workId: input.workId,
         forceNewWork: input.forceNewWork,
         userText: input.userText,
@@ -1451,6 +1546,7 @@ export async function runNoraCognitiveTurn(
     attachment = await resolveCognitiveWorkAttachment({
       pilotId: input.pilotId,
       preparationId: input.preparationId,
+      projectId: input.projectId,
       workId: input.workId,
       forceNewWork: input.forceNewWork,
       userText: input.userText,
@@ -1462,12 +1558,16 @@ export async function runNoraCognitiveTurn(
   if (attachment.needsClarify) {
     const qualification = attachmentLimitQualification({
       userText: input.userText,
-      works: candidates.filter(
-        (work) =>
-          work.status === "OPEN" ||
-          work.status === "RUNNING" ||
-          work.status === "SUSPENDED",
+      works: filterWorksEligibleForAttachmentResume(
+        candidates.filter(
+          (work) =>
+            work.status === "OPEN" ||
+            work.status === "RUNNING" ||
+            work.status === "SUSPENDED",
+        ),
+        { projectId: input.projectId },
       ),
+      projectId: input.projectId,
       kind: "clarify",
     });
     const basePolicy = buildCognitivePolicy(input.userText, undefined, {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index 435a2756c..f9a2aecb9 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -906,6 +906,51 @@ export function prepareLiveStructuredOutput(raw: unknown): {
     detachedCollections = true;
     delete record[key];
   }
+  const trimmedProse: string[] = [];
+  const trimProseString = (value: unknown, maxLen: number): { text: string; cut: boolean } => {
+    if (typeof value !== "string") return { text: "", cut: false };
+    if (value.length <= maxLen) return { text: value, cut: false };
+    return { text: value.slice(0, maxLen), cut: true };
+  };
+  if (Array.isArray(record.sourceEvidence)) {
+    let cut = false;
+    record.sourceEvidence = record.sourceEvidence.slice(0, 8).map((item) => {
+      const trimmed = trimProseString(item, LIVE_PROSE_HARD_MAX);
+      if (trimmed.cut) cut = true;
+      return trimmed.text;
+    });
+    if (cut) trimmedProse.push("sourceEvidence");
+  }
+  if (Array.isArray(record.intents)) {
+    record.intents = record.intents.map((intent) => {
+      if (!intent || typeof intent !== "object" || Array.isArray(intent)) return intent;
+      const row = { ...(intent as Record<string, unknown>) };
+      const params =
+        row.parameters && typeof row.parameters === "object" && !Array.isArray(row.parameters)
+          ? { ...(row.parameters as Record<string, unknown>) }
+          : null;
+      if (params && Array.isArray(params.sourceEvidence)) {
+        let cut = false;
+        params.sourceEvidence = params.sourceEvidence.slice(0, 8).map((item) => {
+          const trimmed = trimProseString(item, LIVE_PROSE_HARD_MAX);
+          if (trimmed.cut) cut = true;
+          return trimmed.text;
+        });
+        if (cut) trimmedProse.push("intents.parameters.sourceEvidence");
+        row.parameters = params;
+      }
+      if (Array.isArray(row.sourceEvidence)) {
+        let cut = false;
+        row.sourceEvidence = row.sourceEvidence.slice(0, 8).map((item) => {
+          const trimmed = trimProseString(item, LIVE_PROSE_HARD_MAX);
+          if (trimmed.cut) cut = true;
+          return trimmed.text;
+        });
+        if (cut) trimmedProse.push("intents.sourceEvidence");
+      }
+      return row;
+    });
+  }
   if ("resourceReferences" in record) {
     const refs = record.resourceReferences;
     const valid =
@@ -933,7 +978,8 @@ export function prepareLiveStructuredOutput(raw: unknown): {
     isolated.detached ||
     proposalChanged ||
     detachedEditorial ||
-    detachedCollections;
+    detachedCollections ||
+    trimmedProse.length > 0;
   if (!adjusted) {
     return {
       value: raw,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 5023cdaf8..ff2e73f65 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -5028,6 +5028,13 @@ export async function postUserMessageAndNora(
   let continueFailedAfterEffect = false;
   let restitutionPending = false;
   let assistantBody = reply.content;
+  const mayUseQualificationReplyDraft =
+    qualification.status === "NEEDS_CLARIFICATION" ||
+    qualification.cognitiveWorkRelation === "CLARIFY" ||
+    (qualification.continueChoices?.length ?? 0) > 0;
+  if (!assistantBody.trim() && mayUseQualificationReplyDraft && qualification.replyDraft?.trim()) {
+    assistantBody = qualification.replyDraft.trim();
+  }
   if (isolatedDocumentRefusal && documentSave?.status !== "AVAILABLE") {
     const reviseRefused = qualification.intents.some(
       (intent) =>
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts b/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
index a39144000..104d26cdf 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
@@ -25,9 +25,15 @@ export function interruptionActivityNotice(
   if (/ATTACHMENT_CLARIFY/.test(n)) {
     return "Plusieurs travaux restent ouverts. Le choix se fait parmi les propositions affichées. Nora n'a pas rédigé cette indication.";
   }
+  if (/TECHNICAL_SEGMENT_BOUNDARY/.test(n)) {
+    return "La qualification structurée n'a pas pu être achevée pour ce segment. Aucun effet métier n'a été déclenché ; vous pouvez reprendre ou choisir une autre poursuite.";
+  }
   if (/PROVIDER_SCHEMA_OR_OUTPUT|QUALIFICATION_/.test(n)) {
     return "La sortie structurée n'a pas pu être utilisée. Aucune réponse n'a été écrite à la place de Nora.";
   }
+  if (/restitution_reserve|ProviderEmissionRefused|RESTITUTION_RESERVE/.test(n)) {
+    return "La limite de restitution de ce travail est atteinte. Aucune nouvelle génération n'a été lancée sur la même enveloppe ; vous pouvez reprendre avec une poursuite explicite.";
+  }
   if (/max_turns|SEGMENT_MAX_TURNS/.test(n)) {
     return "Nora a atteint le plafond de tours de sa conduite. Vous pouvez reprendre votre échange.";
   }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
index 7529eb295..819f1147a 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
@@ -1675,6 +1675,7 @@ export async function recordSpecialistRunUsage(input: {
   conversationId?: string | null;
   turnId?: string | null;
   cognitiveWorkId?: string | null;
+  segmentIndex?: number | null;
   parentInvocationId?: string | null;
   parentGenerationId?: string | null;
   operationId?: string | null;
@@ -1699,6 +1700,7 @@ export async function recordSpecialistRunUsage(input: {
     conversationId: input.conversationId,
     turnId: input.turnId,
     cognitiveWorkId: input.cognitiveWorkId,
+    segmentIndex: input.segmentIndex ?? null,
     operationId: input.operationId,
     parentOperationId: input.parentGenerationId,
     correlationLimits: ["SPECIALIST_SCOPE"],
diff --git a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
index 79f964497..2c8136160 100644
--- a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
@@ -408,6 +408,42 @@ describe("activity-labels functional completion", () => {
     expect(view.steps.some((step) => /mission/i.test(step.title))).toBe(false);
   });

+  it("surfaces complementary allocation admissions without replacing the primary row", () => {
+    const events = [
+      {
+        sequence: 1,
+        nature: "OBSERVED" as const,
+        status: "COMPLETED",
+        phase: "allocation.admission",
+        summary: "Allocation admise gpt-6-luna",
+        detail: {
+          allocationRole: "PRIMARY",
+          admittedModel: "gpt-6-luna",
+          admittedEffort: "medium",
+          allocationFact: ALLOCATION_FACT.admitted,
+        },
+      },
+      {
+        sequence: 2,
+        nature: "OBSERVED" as const,
+        status: "COMPLETED",
+        phase: "allocation.admission",
+        summary: "Ressource complémentaire admise gpt-6.1-terra",
+        detail: {
+          allocationRole: "COMPLEMENTARY",
+          admittedModel: "gpt-6.1-terra",
+          admittedEffort: "medium",
+          allocationFact: ALLOCATION_FACT.admitted,
+        },
+      },
+    ];
+    const view = projectActivityPresentation({ active: false, events });
+    expect(view.resources?.admittedModel).toBe("gpt-6-luna");
+    expect(view.resources?.complementary).toEqual([
+      { admittedModel: "gpt-6.1-terra", effortLabel: "moyen", allocationFact: ALLOCATION_FACT.admitted },
+    ]);
+  });
+
   it("uses a short Nora title and closes a consultation that returned a source", () => {
     const events = [
       {
diff --git a/projects/sfia-studio-next/web/tests/unit/cognitive-saturated-attachment.test.ts b/projects/sfia-studio-next/web/tests/unit/cognitive-saturated-attachment.test.ts
new file mode 100644
index 000000000..a9cf70ae2
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/cognitive-saturated-attachment.test.ts
@@ -0,0 +1,71 @@
+import { beforeAll, describe, expect, it } from "vitest";
+
+type Helpers = typeof import("@/domains/conversation/run-nora-cognitive-turn");
+type CognitiveWorkRow = import("@/domains/conversation/cognitive-work").CognitiveWorkRow;
+
+function work(partial: Partial<CognitiveWorkRow> & { id: string }): CognitiveWorkRow {
+  return {
+    id: partial.id,
+    ownerPilotId: "pilot",
+    preparationId: "prep",
+    projectId: "proj",
+    conversationId: null,
+    status: partial.status ?? "COMPLETE",
+    revision: partial.revision ?? 1,
+    ownerToken: null,
+    leaseUntil: null,
+    objective: partial.objective ?? "Investigation",
+    expectedOutcome: "",
+    state: partial.state ?? {
+      intentSummary: "",
+      desiredOutcome: "",
+      constraints: [],
+      risks: [],
+      profileHint: "analyse",
+      questions: [],
+      sources: [{ ref: "git:projects/foo.md", coverage: "CONSULTED", kind: "GIT_FILE" }],
+      contradictions: [],
+      exclusions: [],
+      remainingWork: [],
+      sufficiency: "SUFFICIENT",
+      contractReady: false,
+    },
+    resources: partial.resources ?? { segmentCalls: 1, inputTokens: 200_000, outputTokens: 10_000 },
+    production: partial.production ?? { kind: "REPLY", status: "COMPLETE", parts: [] },
+    interruptCause: partial.interruptCause ?? null,
+    parentWorkId: null,
+  };
+}
+
+describe("saturated cognitive work attachment helpers", () => {
+  let mod: Helpers;
+
+  beforeAll(async () => {
+    process.env.DATABASE_URL = process.env.DATABASE_URL || "postgresql://localhost:5432/sfia_test_lane";
+    mod = await import("@/domains/conversation/run-nora-cognitive-turn");
+  });
+
+  it("detects saturation on RUNNING works above the floor", () => {
+    const row = work({ id: "w1", resources: { segmentCalls: 3, inputTokens: 195_000, outputTokens: 5_000 } });
+    expect(mod.isWorkEnvelopeSaturated(row, 190_000)).toBe(true);
+    expect(mod.cognitiveWorkUsageTotal(row)).toBe(200_000);
+  });
+
+  it("recognises documentary production from a structured proposal without intents", () => {
+    expect(
+      mod.qualificationSignalsDocumentProduction({
+        schemaVersion: "ml4c-sem-qual-v1",
+        status: "QUALIFIED",
+        goal: "",
+        projectIntention: "",
+        desiredOutcome: "",
+        initialScope: "",
+        proposedProjectName: "",
+        intents: [],
+        clarifications: [],
+        replyDraft: "",
+        documentProposal: { title: "Dossier", contentMarkdown: "# Titre\n\nCorps." },
+      }),
+    ).toBe(true);
+  });
+});
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-eligibility.test.ts b/projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-eligibility.test.ts
new file mode 100644
index 000000000..0cdb8655e
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-eligibility.test.ts
@@ -0,0 +1,47 @@
+import { describe, expect, it } from "vitest";
+import {
+  attachmentResumeChoices,
+  filterWorksEligibleForAttachmentResume,
+} from "@/domains/conversation/cognitive-work-attachment";
+
+describe("cognitive work attachment resume eligibility", () => {
+  it("excludes prep-only OPEN orphans when project-scoped works exist", () => {
+    const works = [
+      { id: "cgw_project", status: "OPEN", projectId: "proj_a", objective: "Investigation" },
+      { id: "cgw_orphan", status: "OPEN", projectId: null, objective: "Ancien sas" },
+    ];
+    const filtered = filterWorksEligibleForAttachmentResume(works, { projectId: "proj_a" });
+    expect(filtered.map((w) => w.id)).toEqual(["cgw_project"]);
+  });
+
+  it("keeps prep-only OPEN works when no project-scoped work exists yet", () => {
+    const works = [
+      { id: "cgw_a", status: "OPEN", projectId: null, objective: "Sas A" },
+      { id: "cgw_b", status: "OPEN", projectId: null, objective: "Sas B" },
+    ];
+    expect(filterWorksEligibleForAttachmentResume(works, { projectId: "proj_a" })).toHaveLength(2);
+  });
+
+  it("keeps prep-only works when no project context is set", () => {
+    const works = [{ id: "cgw_orphan", status: "OPEN", projectId: null, objective: "Sas" }];
+    expect(filterWorksEligibleForAttachmentResume(works, { projectId: null })).toHaveLength(1);
+  });
+
+  it("does not offer orphan prep work when a project-scoped work is present", () => {
+    const choices = attachmentResumeChoices({
+      userText: "Produire un dossier",
+      projectId: "proj_a",
+      works: [
+        { id: "cgw_orphan", status: "OPEN", projectId: null, objective: "Démarrer Atlas" },
+        { id: "cgw_live", status: "RUNNING", projectId: "proj_a", objective: "Investigation Atlas" },
+      ],
+    });
+    expect(choices.map((c) => c.label)).toEqual(
+      expect.arrayContaining([
+        "Traiter cette demande indépendamment",
+        "Poursuivre : Investigation Atlas",
+      ]),
+    );
+    expect(choices.some((c) => c.label.includes("Démarrer Atlas"))).toBe(false);
+  });
+});
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts
index d3c8357fd..068490de9 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts
@@ -9,7 +9,9 @@ import {
   SDK_REDACTED_FINAL_OUTPUT_MESSAGE,
 } from "@/domains/conversation/nora-adapter";
 import {
+  LIVE_PROSE_HARD_MAX,
   NoraTurnQualificationLiveOutputSchema,
+  prepareLiveStructuredOutput,
   SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
   validateNoraTurnQualification,
 } from "@/domains/conversation/semantic-qualification";
@@ -328,4 +330,33 @@ describe("structured output failure boundary", () => {
       SDK_REDACTED_FINAL_OUTPUT_MESSAGE,
     );
   });
+
+  it("trims oversize sourceEvidence before schema validation", () => {
+    const long = "x".repeat(LIVE_PROSE_HARD_MAX + 400);
+    const prepared = prepareLiveStructuredOutput({
+      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
+      status: "QUALIFIED",
+      replyDraft: "ok",
+      cognitiveWorkRelation: "INDEPENDENT",
+      workDisposition: "AWAIT_PILOT",
+      sourceEvidence: [long],
+      intents: [
+        {
+          id: "i1",
+          capabilityId: "d4.create_document",
+          mode: "REQUEST_EFFECT",
+          summary: "Créer",
+          parameters: {},
+          constraints: [],
+          dependsOn: [],
+          sourceEvidence: [long],
+        },
+      ],
+    });
+    expect(prepared.adjusted).toBe(true);
+    const record = prepared.value as { sourceEvidence?: string[]; intents?: Array<{ sourceEvidence?: string[] }> };
+    expect(record.sourceEvidence?.[0]?.length).toBe(LIVE_PROSE_HARD_MAX);
+    expect(record.intents?.[0]?.sourceEvidence?.[0]?.length).toBe(LIVE_PROSE_HARD_MAX);
+    expect(validateNoraTurnQualification(prepared.value).ok).toBe(true);
+  });
 });
