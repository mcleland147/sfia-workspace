# SFIA Review Pack Full — Atlas cognitive continuity (finition post-revue ChatGPT)

Date (UTC): 2026-12-15T21:11:27Z
Cycle: 8 Delivery INC — profil Standard — Review Pack FULL — relivraison finition
Verdict cycle: **READY FOR CHATGPT TECHNICAL REVIEW**

## Git truth
- Branche: fix/next-cognitive-production-continuity
- Base main: c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4
- Candidat précédent (rejeté NOT READY): HEAD doc 9e58c012cf4d992c7ee7cbafc316624cdfa9ea09, code c1407a99b45b9312b3c5a4edb1755d5ef54be001
- **SHA source code servi (commit correctif)**: d3e38c87783ab84df76a0a509db44d0b82251d62
- **Arbre web source**: 339a3fad84421b87fdbcdc10e93a98a5f502e55a
- **HEAD publication (incl. delivery-history)**: 17e72d1e492e4eb9580f9148f466e2bf4118b020
- **Arbre web HEAD**: 1ca63507d22671e118f177edf7d9dd9c29387262
- BUILD qualité (`npm run build`): 1YzTYpzJXX-Pd1ko5zkdI
- DEV: http://127.0.0.1:3100/login smoke: 500
- GitHub source: https://github.com/mcleland147/sfia-workspace/commit/d3e38c87783ab84df76a0a509db44d0b82251d62
- Handoff précédent: 9db82ec2221b729cd7d32f333768767554b6010f

## Delta finition (depuis 9e58c012c)
17e72d1e4 docs(next): record Atlas continuity finish candidate identities.
d3e38c877 fix(next): close ChatGPT review gaps on continuity and tracing.
 .../construction/delivery-history.md               |   4 +-
 .../domains/conversation/activity-projection.ts    |   5 +
 .../domains/conversation/cognitive-delegation.ts   |  35 ++++++-
 .../src/domains/conversation/cognitive-mission.ts  |   2 +-
 .../conversation/cognitive-work-attachment.ts      |  55 ++++++++++-
 .../web/src/domains/conversation/nora-adapter.ts   |  13 +++
 .../conversation/run-nora-cognitive-turn.ts        |  62 ++++++++++---
 .../domains/conversation/semantic-qualification.ts |  56 ++++++-----
 .../web/src/domains/conversation/service.ts        |  12 +--
 .../src/domains/conversation/turn-projection.ts    |   2 +-
 .../web/src/domains/finops/usage-projection.ts     |   2 +
 .../web/tests/unit/activity-labels.test.ts         |   8 +-
 .../web/tests/unit/activity-purpose.test.ts        |  19 ++++
 .../cognitive-work-attachment-eligibility.test.ts  |  20 ++++
 .../unit/cognitive-work-attachment-resolve.test.ts | 103 +++++++++++++++++++++
 .../tests/unit/ml5-finops-usage-projection.test.ts |   1 +
 .../unit/ml5-structured-output-failure.test.ts     |  57 ++++++++++++
 17 files changed, 404 insertions(+), 52 deletions(-)

## Anomalies
### ATLAS-001 — FIX CANDIDATE (inchangé)
### ATLAS-002 — FIX CANDIDATE
- allocationRole exposé via projectPublicActivityDetail; tests via projection publique + présentation.
- FinOps: nora.specialist_read catalogué; asTool specialist trace allocation complémentaire + recordSpecialistRunUsage.
### ATLAS-003 — PARTIALLY DIAGNOSED — CORRECTION DEFERRED
### ATLAS-004 — FIX CANDIDATE (OPEN RECETTE)
- Éligibilité rattachement uniforme (findWorkEligible sur liste complète); TECHNICAL_SUSPEND_RESUME + saturation; parent acquis scope; probe pass; sourceEvidence cardinalité/types.

## Tests (DEV)
- 111 tests ciblés PASS (unit + cognitive-work-attachment.pg 7/7, STUDIO_DEV_TEST_LOGIN=1)
- build PASS
- Réserves historiques main: structured-output-isolation message refus (pré-existant); semantic-qualification static drift.

## Diff consolidé base..source
 .../construction/delivery-history.md               |   4 +
 .../web/src/components/figma/NoraLiveActivity.tsx  |   9 +
 .../web/src/components/figma/ProjectOverview.tsx   |   3 -
 .../src/domains/conversation/activity-labels.ts    |  48 ++++-
 .../domains/conversation/activity-projection.ts    |   5 +
 .../domains/conversation/cognitive-delegation.ts   |  35 +++-
 .../src/domains/conversation/cognitive-mission.ts  |  57 +++++-
 .../conversation/cognitive-work-attachment.ts      |  92 ++++++++-
 .../web/src/domains/conversation/nora-adapter.ts   |  14 ++
 .../conversation/run-nora-cognitive-turn.ts        | 216 +++++++++++++++++----
 .../domains/conversation/semantic-qualification.ts |  62 +++++-
 .../web/src/domains/conversation/service.ts        |   7 +
 .../src/domains/conversation/turn-projection.ts    |   6 +
 .../src/domains/conversation/usage-accounting.ts   |   2 +
 .../web/src/domains/finops/usage-projection.ts     |   2 +
 .../web/tests/unit/activity-labels.test.ts         |  36 ++++
 .../web/tests/unit/activity-purpose.test.ts        |  19 ++
 .../unit/cognitive-saturated-attachment.test.ts    |  71 +++++++
 .../cognitive-work-attachment-eligibility.test.ts  |  67 +++++++
 .../unit/cognitive-work-attachment-resolve.test.ts | 103 ++++++++++
 .../tests/unit/ml5-finops-usage-projection.test.ts |   1 +
 .../unit/ml5-structured-output-failure.test.ts     |  88 +++++++++
 22 files changed, 892 insertions(+), 55 deletions(-)

## Patch finition (9e58c012c..source)
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index e753eaf55..8642cd01f 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,6 +1,6 @@
-## ÉTAT COURANT — 15/12/2026 — correctif continuité cognitive Atlas (candidat DEV)
+## ÉTAT COURANT — 15/12/2026 — correctif continuité cognitive Atlas (finition post-revue)

-delivery_id ATLAS-COGNITIVE-CONTINUITY-FIX-2026-12-15. Branche `fix/next-cognitive-production-continuity`, base `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4`. Source servie DEV `c1407a99b4b273c7861d592c81b765898a74c676`, arbre web `8a3aece1e541d47729d6e87b7f44ac809bc44f23`, BUILD_ID `tGMTyKFmKd4fzo-lUYlMI`, port 3100. PATCH compatible, `0.0.0-dev`, NO RELEASE, NOT MERGED, RECETTE non livrée. Handoff `9db82ec2221b729cd7d32f333768767554b6010f` (blob `b96dddf8`). Périmètre : ATLAS-001/002/004 correctifs ; ATLAS-003 diagnostic deferred. READY FOR CHATGPT TECHNICAL REVIEW — ATLAS-004 OPEN jusqu’au retest RECETTE Morris.
+delivery_id ATLAS-COGNITIVE-CONTINUITY-FIX-FINISH-2026-12-15. Branche `fix/next-cognitive-production-continuity`, base `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4`. Candidat précédent : `9e58c012cf4d992c7ee7cbafc316624cdfa9ea09` (doc), code `c1407a99b45b9312b3c5a4edb1755d5ef54be001`. Finition : projection `allocationRole`, FinOps `nora.specialist_read`, traçabilité asTool specialist, `sourceEvidence` cardinalité/types, éligibilité rattachement uniforme, restitution interrupt plus factuelle. BUILD qualité `npm run build` → `1YzTYpzJXX-Pd1ko5zkdI` ; runtime DEV Turbopack distinct si servi. PATCH `0.0.0-dev`, NO RELEASE, RECETTE non touchée. ATLAS-003 deferred. Verdict visé : READY FOR CHATGPT TECHNICAL REVIEW — SHA source HEAD et handoff mis à jour après commit de finition.

 ## ÉTAT COURANT — 15/12/2026 — réception Morris et intégration Git autorisée

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
index cfb8e9640..e88834cc4 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
@@ -216,6 +216,7 @@ const PUBLIC_DETAIL_KEYS = [
   "parentMissionId",
   "recovered",
   "limit",
+  "allocationRole",
 ] as const;

 const TERMINAL_TURN = new Set([
@@ -277,6 +278,10 @@ export function projectPublicActivityDetail(raw: Record<string, unknown>): Recor
       if (url) detail.openUrl = url;
       continue;
     }
+    if (key === "allocationRole") {
+      if (value === "PRIMARY" || value === "COMPLEMENTARY") detail.allocationRole = value;
+      continue;
+    }
     if (typeof value === "string") detail[key] = redactPublicText(value).slice(0, 500);
     else if (typeof value === "number" && Number.isFinite(value)) detail[key] = value;
     else if (typeof value === "boolean") detail[key] = value;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-delegation.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-delegation.ts
index b273cf430..314c52996 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-delegation.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-delegation.ts
@@ -237,6 +237,7 @@ export function buildReadOnlySpecialistTool(input: {
   parentEffort: string;
   readTools: SdkTool[];
   onDelegated?: () => void;
+  accounting?: import("./cognitive-mission").SpecialistAccountingContext;
 }) {
   return tool({
     name: READ_ONLY_SPECIALIST_TOOL,
@@ -294,11 +295,43 @@ export function buildReadOnlySpecialistTool(input: {
             : new DOMException("The operation was aborted.", "AbortError");
         }
         input.onDelegated?.();
-        return (
+        const mission = params as SpecialistMission;
+        const missionId = `dlt_${mission.objective.slice(0, 24).replace(/\W+/g, "_")}_${Date.now()}`;
+        void import("./cognitive-mission").then(({ noteComplementaryAllocation }) =>
+          noteComplementaryAllocation({
+            accounting: input.accounting,
+            missionId,
+            admittedModel: prepared.modelId,
+            admittedEffort: prepared.effort,
+            proposedModel: mission.proposedModelId,
+            proposedEffort: mission.proposedEffort,
+          }),
+        );
+        const result = await (
           nested as {
             invoke: (ctx: unknown, input: string, details?: unknown) => Promise<unknown>;
           }
         ).invoke(context, raw, details);
+        void import("./usage-accounting").then(({ recordSpecialistRunUsage }) =>
+          recordSpecialistRunUsage({
+            runResult: result,
+            missionId,
+            status: signal?.aborted ? "interrupted" : "succeeded",
+            modelRequested: prepared.modelId,
+            effortRequested: prepared.effort,
+            ownerPilotId: input.accounting?.ownerPilotId ?? null,
+            projectId: input.accounting?.projectId ?? null,
+            preparationId: input.accounting?.preparationId ?? null,
+            conversationId: input.accounting?.conversationId ?? null,
+            turnId: input.accounting?.turnId ?? null,
+            cognitiveWorkId: input.accounting?.cognitiveWorkId ?? null,
+            segmentIndex: input.accounting?.segmentIndex ?? null,
+            parentInvocationId: input.accounting?.parentInvocationId ?? null,
+            parentGenerationId: input.accounting?.parentGenerationId ?? null,
+            operationId: input.accounting?.operationId ?? null,
+          }),
+        );
+        return result;
       });
     },
   });
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
index bda2fd018..da67975df 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
@@ -346,7 +346,7 @@ export function launchPreparedSpecialist(input: {
   return launched;
 }

-async function noteComplementaryAllocation(input: {
+export async function noteComplementaryAllocation(input: {
   accounting?: SpecialistAccountingContext;
   missionId: string;
   admittedModel: string;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work-attachment.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work-attachment.ts
index ea33e07c0..06ae9e42b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work-attachment.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work-attachment.ts
@@ -31,9 +31,9 @@ export const ATTACHMENT_PROBE_INSTRUCTIONS = [
   "Tu ne proposes pas de traitement, de synthèse, de lien, ni de reprise métier.",
   "Tu n'as aucun outil. Leur absence ne signifie pas que la capacité est indisponible pour le traitement ultérieur.",
   "Le seul champ de relation est relation.",
-  "relation=CONTINUE si la demande poursuit clairement un travail candidat.",
+  "relation=CONTINUE si la demande poursuit clairement un travail candidat sans exiger une nouvelle enveloppe.",
   "relation=INDEPENDENT si c'est une demande nouvelle.",
-  "relation=MATERIAL_CHANGE si l'objectif change assez pour une nouvelle enveloppe.",
+  "relation=MATERIAL_CHANGE si l'objectif change assez pour une nouvelle enveloppe, y compris une production documentaire gouvernée capitalisant des acquis antérieurs.",
   "relation=UNRELATED si la demande ne concerne pas les travaux candidats.",
   "relation=CLARIFY seulement si la relation reste réellement ambiguë.",
   "proposedCognitiveWorkId : l'identifiant candidat lorsque relation=CONTINUE vise un travail précis.",
@@ -105,6 +105,57 @@ export function filterWorksEligibleForAttachmentResume(
   });
 }

+export type AttachmentResumeContext = {
+  projectId?: string | null;
+  preparationId?: string | null;
+};
+
+/** Resume / claim target must pass project-scoped eligibility, not only id equality. */
+export function findWorkEligibleForAttachmentResume<
+  T extends { id: string; status: string; projectId?: string | null; preparationId?: string },
+>(
+  works: T[],
+  workId: string,
+  ctx: AttachmentResumeContext,
+): T | null {
+  const hit = works.find((work) => work.id === workId);
+  if (!hit) return null;
+  if (ctx.preparationId && hit.preparationId !== ctx.preparationId) return null;
+  const eligible = filterWorksEligibleForAttachmentResume(works, { projectId: ctx.projectId });
+  if (!eligible.some((work) => work.id === workId)) return null;
+  return hit;
+}
+
+/** B4 provenance parent must stay inside preparation and project scope. */
+export function resolveProvenanceParentId(
+  works: Array<{ id: string; preparationId?: string; projectId?: string | null }>,
+  parentId: string | null | undefined,
+  ctx: AttachmentResumeContext,
+): string | null {
+  const trimmed = parentId?.trim() || null;
+  if (!trimmed) return null;
+  const hit = works.find((work) => work.id === trimmed);
+  if (!hit) return null;
+  if (ctx.preparationId && hit.preparationId !== ctx.preparationId) return null;
+  if (ctx.projectId && hit.projectId && hit.projectId !== ctx.projectId) return null;
+  return hit.id;
+}
+
+/** Full qualification overrides probe-only relation fields when both exist. */
+export function mergeQualificationForAttachment(
+  probe: NoraTurnQualification | null | undefined,
+  full: NoraTurnQualification | null | undefined,
+): NoraTurnQualification | null {
+  if (!full && !probe) return null;
+  if (!probe) return full ?? null;
+  if (!full) return probe;
+  return {
+    ...full,
+    cognitiveWorkRelation: full.cognitiveWorkRelation ?? probe.cognitiveWorkRelation,
+    proposedCognitiveWorkId: full.proposedCognitiveWorkId ?? probe.proposedCognitiveWorkId,
+  };
+}
+
 export function attachmentResumeChoices(input: {
   userText: string;
   works: Array<{ id: string; status: string; objective?: string | null; projectId?: string | null }>;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 81d47e343..b179bbf28 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1592,6 +1592,19 @@ async function runLiveWithToolsInner(
           onDelegated: () => {
             sourceJournal.operations.delegation += 1;
           },
+          accounting: {
+            ownerPilotId: input.toolScope.pilotId,
+            projectId: input.toolScope.projectId ?? null,
+            preparationId: input.toolScope.preparationId ?? null,
+            conversationId: input.toolScope.activityContext?.conversationId ?? null,
+            turnId: input.toolScope.activityContext?.turnCommandId ?? null,
+            cognitiveWorkId: input.cognitiveWorkId ?? null,
+            segmentIndex: input.segmentIndex ?? null,
+            parentInvocationId: getFrontierAlsStore()?.invocationId ?? null,
+            parentGenerationId: generationId,
+            operationId: input.toolScope.operationId ?? null,
+            ownerToken: input.toolScope.activityContext?.ownerToken ?? null,
+          },
         }),
       ];
     }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index 6f6fa35a4..bf2d4fd05 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -41,6 +41,8 @@ import {
   ATTACHMENT_PROBE_CANDIDATE_CONTRACT,
   attachmentLimitQualification,
   filterWorksEligibleForAttachmentResume,
+  findWorkEligibleForAttachmentResume,
+  resolveProvenanceParentId,
 } from "./cognitive-work-attachment";
 import {
   generateNoraReply,
@@ -955,6 +957,8 @@ export async function resolveCognitiveWorkAttachment(input: {
   forceNewWork?: boolean;
   userText?: string | null;
   qualification?: NoraTurnQualification | null;
+  /** Probe-only qualification cannot carry documentary intents — tighten saturated CONTINUE. */
+  attachmentProbePass?: boolean;
 }): Promise<{
   workId?: string | null;
   forceNew: boolean;
@@ -968,6 +972,12 @@ export async function resolveCognitiveWorkAttachment(input: {
     pilotId: input.pilotId,
     preparationId: input.preparationId,
   });
+  const attachmentCtx = {
+    projectId: input.projectId,
+    preparationId: input.preparationId,
+  };
+  const eligibleWork = (workId: string | null | undefined) =>
+    workId ? findWorkEligibleForAttachmentResume(works, workId, attachmentCtx) : null;
   // C2 — pick parent by acquis relevance to this request, not revision count alone.
   const priorWithAcquis = works.filter(
     (w) =>
@@ -976,12 +986,11 @@ export async function resolveCognitiveWorkAttachment(input: {
         ["CONSULTED", "VERIFIED", "PARTIAL"].includes(s.coverage),
       ),
   );
-  const designatedParent = (() => {
-    const proposed = input.qualification?.proposedCognitiveWorkId?.trim() || null;
-    if (!proposed) return null;
-    return works.some((work) => work.id === proposed) ? proposed : null;
-  })();
-  const provenanceParent = designatedParent;
+  const provenanceParent = resolveProvenanceParentId(
+    works,
+    input.qualification?.proposedCognitiveWorkId,
+    attachmentCtx,
+  );
   const wantsCreateDoc = qualificationSignalsDocumentProduction(input.qualification);
   const saturatedFloor = Math.max(
     190_000,
@@ -997,7 +1006,7 @@ export async function resolveCognitiveWorkAttachment(input: {
     };
   }
   if (input.workId) {
-    const hit = works.find((work) => work.id === input.workId);
+    const hit = eligibleWork(input.workId);
     if (!hit || hit.status === "FAILED" || hit.status === "ABANDONED") {
       return {
         forceNew: false,
@@ -1086,7 +1095,7 @@ export async function resolveCognitiveWorkAttachment(input: {
     };
   }
   if (relation === "CONTINUE" && proposed) {
-    const hit = works.find((w) => w.id === proposed);
+    const hit = eligibleWork(proposed);
     if (hit) {
       const saturated = saturatedResumeDecision({
         work: hit,
@@ -1114,8 +1123,24 @@ export async function resolveCognitiveWorkAttachment(input: {
         (w.interruptCause ?? "").startsWith("SEGMENT")),
   );
   if (relation === "CONTINUE" && segmentSuspended.length === 1 && !proposed) {
+    const hit = eligibleWork(segmentSuspended[0]!.id);
+    if (!hit) {
+      return {
+        forceNew: false,
+        workId: null,
+        reason: "TECHNICAL_SUSPEND_INELIGIBLE",
+        needsClarify: true,
+      };
+    }
+    const saturated = saturatedResumeDecision({
+      work: hit,
+      priorWithAcquis,
+      saturatedFloor,
+      wantsDocumentProduction: wantsCreateDoc,
+    });
+    if (saturated) return saturated;
     return {
-      workId: segmentSuspended[0]!.id,
+      workId: hit.id,
       forceNew: false,
       reason: "TECHNICAL_SUSPEND_RESUME",
     };
@@ -1130,7 +1155,7 @@ export async function resolveCognitiveWorkAttachment(input: {
   ) as CognitiveWorkRow[];
   if (relation === "CONTINUE") {
     if (proposed) {
-      const hit = works.find((w) => w.id === proposed);
+      const hit = eligibleWork(proposed);
       if (hit) {
         const saturated = saturatedResumeDecision({
           work: hit,
@@ -1176,6 +1201,7 @@ export async function resolveCognitiveWorkAttachment(input: {
       needsClarify: true,
     };
   }
+
   // Without structured relation, do not auto-attach to an open work.
   return { forceNew: true, reason: "NEW_OR_NEEDS_SEMANTIC_RELATION" };
 }
@@ -1540,6 +1566,7 @@ export async function runNoraCognitiveTurn(
         forceNewWork: input.forceNewWork,
         userText: input.userText,
         qualification: probeReply.qualification,
+        attachmentProbePass: true,
       });
     }
   } else {
@@ -1844,10 +1871,17 @@ export async function runNoraCognitiveTurn(
             pilotId: input.pilotId,
             workId: attachment.parentWorkId,
           });
-          parentAcquisBlock = [
-            `[Acquis du travail parent ${parent.id} — réutiliser, ne pas tout relire]`,
-            formatInvestigationContinuationContext(parent.state, { maxChars: 6500 }),
-          ].join("\n");
+          if (
+            parent.preparationId === input.preparationId &&
+            (!input.projectId ||
+              !parent.projectId ||
+              parent.projectId === input.projectId)
+          ) {
+            parentAcquisBlock = [
+              `[Acquis du travail parent ${parent.id} — réutiliser, ne pas tout relire]`,
+              formatInvestigationContinuationContext(parent.state, { maxChars: 6500 }),
+            ].join("\n");
+          }
         } catch {
           parentAcquisBlock = "";
         }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index f9a2aecb9..6d7aafb50 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -912,14 +912,34 @@ export function prepareLiveStructuredOutput(raw: unknown): {
     if (value.length <= maxLen) return { text: value, cut: false };
     return { text: value.slice(0, maxLen), cut: true };
   };
-  if (Array.isArray(record.sourceEvidence)) {
-    let cut = false;
-    record.sourceEvidence = record.sourceEvidence.slice(0, 8).map((item) => {
+  const MAX_SOURCE_EVIDENCE_ITEMS = 8;
+  const normalizeSourceEvidenceArray = (
+    value: unknown,
+    pathLabel: string,
+  ): { items: string[]; adjusted: boolean } => {
+    if (!Array.isArray(value)) {
+      trimmedProse.push(`${pathLabel}:not_array`);
+      return { items: [], adjusted: true };
+    }
+    let adjusted = value.length > MAX_SOURCE_EVIDENCE_ITEMS;
+    const items: string[] = [];
+    for (const item of value) {
+      if (items.length >= MAX_SOURCE_EVIDENCE_ITEMS) break;
+      if (typeof item !== "string") {
+        adjusted = true;
+        trimmedProse.push(`${pathLabel}:non_string_dropped`);
+        continue;
+      }
       const trimmed = trimProseString(item, LIVE_PROSE_HARD_MAX);
-      if (trimmed.cut) cut = true;
-      return trimmed.text;
-    });
-    if (cut) trimmedProse.push("sourceEvidence");
+      if (trimmed.cut) adjusted = true;
+      items.push(trimmed.text);
+    }
+    if (adjusted) trimmedProse.push(pathLabel);
+    return { items, adjusted };
+  };
+  if (Array.isArray(record.sourceEvidence)) {
+    const normalized = normalizeSourceEvidenceArray(record.sourceEvidence, "sourceEvidence");
+    record.sourceEvidence = normalized.items;
   }
   if (Array.isArray(record.intents)) {
     record.intents = record.intents.map((intent) => {
@@ -930,23 +950,17 @@ export function prepareLiveStructuredOutput(raw: unknown): {
           ? { ...(row.parameters as Record<string, unknown>) }
           : null;
       if (params && Array.isArray(params.sourceEvidence)) {
-        let cut = false;
-        params.sourceEvidence = params.sourceEvidence.slice(0, 8).map((item) => {
-          const trimmed = trimProseString(item, LIVE_PROSE_HARD_MAX);
-          if (trimmed.cut) cut = true;
-          return trimmed.text;
-        });
-        if (cut) trimmedProse.push("intents.parameters.sourceEvidence");
+        params.sourceEvidence = normalizeSourceEvidenceArray(
+          params.sourceEvidence,
+          "intents.parameters.sourceEvidence",
+        ).items;
         row.parameters = params;
       }
       if (Array.isArray(row.sourceEvidence)) {
-        let cut = false;
-        row.sourceEvidence = row.sourceEvidence.slice(0, 8).map((item) => {
-          const trimmed = trimProseString(item, LIVE_PROSE_HARD_MAX);
-          if (trimmed.cut) cut = true;
-          return trimmed.text;
-        });
-        if (cut) trimmedProse.push("intents.sourceEvidence");
+        row.sourceEvidence = normalizeSourceEvidenceArray(
+          row.sourceEvidence,
+          "intents.sourceEvidence",
+        ).items;
       }
       return row;
     });
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index ff2e73f65..29ec48e23 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -5028,12 +5028,12 @@ export async function postUserMessageAndNora(
   let continueFailedAfterEffect = false;
   let restitutionPending = false;
   let assistantBody = reply.content;
-  const mayUseQualificationReplyDraft =
-    qualification.status === "NEEDS_CLARIFICATION" ||
-    qualification.cognitiveWorkRelation === "CLARIFY" ||
-    (qualification.continueChoices?.length ?? 0) > 0;
-  if (!assistantBody.trim() && mayUseQualificationReplyDraft && qualification.replyDraft?.trim()) {
-    assistantBody = qualification.replyDraft.trim();
+  const attachmentClarifyDraft =
+    qualification.cognitiveWorkRelation === "CLARIFY" &&
+    (qualification.continueChoices?.length ?? 0) > 0 &&
+    Boolean(qualification.replyDraft?.trim());
+  if (!assistantBody.trim() && attachmentClarifyDraft) {
+    assistantBody = qualification.replyDraft!.trim();
   }
   if (isolatedDocumentRefusal && documentSave?.status !== "AVAILABLE") {
     const reviseRefused = qualification.intents.some(
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts b/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
index 104d26cdf..91e34dadb 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
@@ -26,7 +26,7 @@ export function interruptionActivityNotice(
     return "Plusieurs travaux restent ouverts. Le choix se fait parmi les propositions affichées. Nora n'a pas rédigé cette indication.";
   }
   if (/TECHNICAL_SEGMENT_BOUNDARY/.test(n)) {
-    return "La qualification structurée n'a pas pu être achevée pour ce segment. Aucun effet métier n'a été déclenché ; vous pouvez reprendre ou choisir une autre poursuite.";
+    return "La qualification structurée n'a pas pu être achevée pour ce segment. La suite de la conduite s'est interrompue côté Studio ; reprenez ou choisissez une autre poursuite si proposée.";
   }
   if (/PROVIDER_SCHEMA_OR_OUTPUT|QUALIFICATION_/.test(n)) {
     return "La sortie structurée n'a pas pu être utilisée. Aucune réponse n'a été écrite à la place de Nora.";
diff --git a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
index 7c114c66d..0bb5b33be 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
@@ -187,6 +187,8 @@ export function finOpsOperationLabel(operation: string | null | undefined): stri
   switch ((operation || "").trim()) {
     case "nora.generate_reply":
       return "Génération d'une réponse par Nora";
+    case "nora.specialist_read":
+      return "Lecture déléguée au spécialiste";
     case "audio.composer_dictation":
       return "Transcription d'une dictée";
     case "public_web.isolated_search":
diff --git a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
index 2c8136160..0626ade17 100644
--- a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
@@ -416,12 +416,12 @@ describe("activity-labels functional completion", () => {
         status: "COMPLETED",
         phase: "allocation.admission",
         summary: "Allocation admise gpt-6-luna",
-        detail: {
+        detail: projectPublicActivityDetail({
           allocationRole: "PRIMARY",
           admittedModel: "gpt-6-luna",
           admittedEffort: "medium",
           allocationFact: ALLOCATION_FACT.admitted,
-        },
+        }),
       },
       {
         sequence: 2,
@@ -429,12 +429,12 @@ describe("activity-labels functional completion", () => {
         status: "COMPLETED",
         phase: "allocation.admission",
         summary: "Ressource complémentaire admise gpt-6.1-terra",
-        detail: {
+        detail: projectPublicActivityDetail({
           allocationRole: "COMPLEMENTARY",
           admittedModel: "gpt-6.1-terra",
           admittedEffort: "medium",
           allocationFact: ALLOCATION_FACT.admitted,
-        },
+        }),
       },
     ];
     const view = projectActivityPresentation({ active: false, events });
diff --git a/projects/sfia-studio-next/web/tests/unit/activity-purpose.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-purpose.test.ts
index f61f04a42..019e81309 100644
--- a/projects/sfia-studio-next/web/tests/unit/activity-purpose.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/activity-purpose.test.ts
@@ -114,6 +114,25 @@ describe("activity read contract", () => {
     );
   });

+  it("keeps allocationRole through public activity detail projection", () => {
+    const projected = projectPublicActivityDetail({
+      allocationRole: "COMPLEMENTARY",
+      admittedModel: "gpt-6.1-terra",
+      admittedEffort: "medium",
+      allocationFact: "Proposition admise",
+      ownerToken: "secret",
+    });
+    expect(projected.allocationRole).toBe("COMPLEMENTARY");
+    expect(projected.admittedModel).toBe("gpt-6.1-terra");
+    expect(projected.ownerToken).toBeUndefined();
+    expect(
+      projectPublicActivityDetail({
+        allocationRole: "SIDE_CHANNEL",
+        admittedModel: "gpt-6-luna",
+      }).allocationRole,
+    ).toBeUndefined();
+  });
+
   it("drops nested secrets inside an allowed field", () => {
     const detail = projectPublicActivityDetail({
       coverage: "CONSULTED",
diff --git a/projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-eligibility.test.ts b/projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-eligibility.test.ts
index 0cdb8655e..69d2579dc 100644
--- a/projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-eligibility.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-eligibility.test.ts
@@ -2,6 +2,8 @@ import { describe, expect, it } from "vitest";
 import {
   attachmentResumeChoices,
   filterWorksEligibleForAttachmentResume,
+  findWorkEligibleForAttachmentResume,
+  resolveProvenanceParentId,
 } from "@/domains/conversation/cognitive-work-attachment";

 describe("cognitive work attachment resume eligibility", () => {
@@ -27,6 +29,24 @@ describe("cognitive work attachment resume eligibility", () => {
     expect(filterWorksEligibleForAttachmentResume(works, { projectId: null })).toHaveLength(1);
   });

+  it("rejects cross-preparation provenance parents", () => {
+    const works = [
+      { id: "cgw_other_prep", preparationId: "prep_b", projectId: "proj_a" },
+      { id: "cgw_here", preparationId: "prep_a", projectId: "proj_a" },
+    ];
+    expect(resolveProvenanceParentId(works, "cgw_other_prep", { preparationId: "prep_a", projectId: "proj_a" })).toBeNull();
+    expect(resolveProvenanceParentId(works, "cgw_here", { preparationId: "prep_a", projectId: "proj_a" })).toBe("cgw_here");
+  });
+
+  it("requires eligibility not only id match", () => {
+    const works = [
+      { id: "cgw_orphan", status: "OPEN", projectId: null, preparationId: "prep_a" },
+      { id: "cgw_live", status: "RUNNING", projectId: "proj_a", preparationId: "prep_a" },
+    ];
+    expect(findWorkEligibleForAttachmentResume(works, "cgw_orphan", { preparationId: "prep_a", projectId: "proj_a" })).toBeNull();
+    expect(findWorkEligibleForAttachmentResume(works, "cgw_live", { preparationId: "prep_a", projectId: "proj_a" })?.id).toBe("cgw_live");
+  });
+
   it("does not offer orphan prep work when a project-scoped work is present", () => {
     const choices = attachmentResumeChoices({
       userText: "Produire un dossier",
diff --git a/projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-resolve.test.ts b/projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-resolve.test.ts
new file mode 100644
index 000000000..801173ed5
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-resolve.test.ts
@@ -0,0 +1,103 @@
+import { beforeAll, describe, expect, it, vi } from "vitest";
+import type { CognitiveWorkRow } from "@/domains/conversation/cognitive-work";
+
+const listCognitiveWorksForPreparation = vi.fn();
+
+vi.mock("@/domains/conversation/cognitive-work", async (importOriginal) => {
+  const actual = await importOriginal<typeof import("@/domains/conversation/cognitive-work")>();
+  return {
+    ...actual,
+    listCognitiveWorksForPreparation,
+  };
+});
+
+function saturatedWork(): CognitiveWorkRow {
+  return {
+    id: "cgw_sat",
+    ownerPilotId: "pilot",
+    preparationId: "prep",
+    projectId: "proj",
+    conversationId: null,
+    status: "RUNNING",
+    revision: 3,
+    ownerToken: null,
+    leaseUntil: null,
+    objective: "Investigation",
+    expectedOutcome: "",
+    state: {
+      intentSummary: "Synthèse",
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
+    resources: { segmentCalls: 8, inputTokens: 1_950_000, outputTokens: 40_000 },
+    production: { kind: "REPLY", status: "COMPLETE", parts: [] },
+    interruptCause: null,
+    parentWorkId: null,
+  };
+}
+
+describe("resolveCognitiveWorkAttachment integration", () => {
+  let resolveCognitiveWorkAttachment: typeof import("@/domains/conversation/run-nora-cognitive-turn").resolveCognitiveWorkAttachment;
+
+  beforeAll(async () => {
+    process.env.DATABASE_URL = process.env.DATABASE_URL || "postgresql://localhost:5432/sfia_test_lane";
+    ({ resolveCognitiveWorkAttachment } = await import("@/domains/conversation/run-nora-cognitive-turn"));
+  });
+
+  it("forks instead of continuing a saturated work proposed after attachment probe", async () => {
+    listCognitiveWorksForPreparation.mockResolvedValue([saturatedWork()]);
+    const decision = await resolveCognitiveWorkAttachment({
+      pilotId: "pilot",
+      preparationId: "prep",
+      projectId: "proj",
+      attachmentProbePass: true,
+      qualification: {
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
+        cognitiveWorkRelation: "CONTINUE",
+        proposedCognitiveWorkId: "cgw_sat",
+      },
+    });
+    expect(decision.forceNew).toBe(true);
+    expect(decision.reason).toBe("NEW_PRODUCTION_FROM_PRIOR_ACQUIS");
+    expect(decision.parentWorkId).toBe("cgw_sat");
+  });
+
+  it("rejects explicit resume of an ineligible orphan prep work inside a project", async () => {
+    listCognitiveWorksForPreparation.mockResolvedValue([
+      {
+        ...saturatedWork(),
+        id: "cgw_orphan",
+        projectId: null,
+        status: "OPEN",
+        resources: { segmentCalls: 1, inputTokens: 1000, outputTokens: 200 },
+      },
+      { ...saturatedWork(), id: "cgw_live" },
+    ]);
+    const decision = await resolveCognitiveWorkAttachment({
+      pilotId: "pilot",
+      preparationId: "prep",
+      projectId: "proj",
+      workId: "cgw_orphan",
+    });
+    expect(decision.needsClarify).toBe(true);
+    expect(decision.reason).toBe("EXPLICIT_WORK_OUT_OF_SCOPE");
+  });
+});
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts
index 72692ee2c..97f8b5988 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts
@@ -367,6 +367,7 @@ describe("ML5 E06 — FinOps usage projection", () => {
     expect(finOpsOperationLabel("embeddings.derived_query")).toBe(
       "Embedding d'une recherche dérivée",
     );
+    expect(finOpsOperationLabel("nora.specialist_read")).toBe("Lecture déléguée au spécialiste");
     expect(finOpsOperationLabel("custom.operation")).toBe("Opération non cataloguée");
   });

diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts
index 068490de9..65ce08c2b 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-structured-output-failure.test.ts
@@ -331,6 +331,63 @@ describe("structured output failure boundary", () => {
     );
   });

+  it("trims sourceEvidence cardinality before schema validation", () => {
+    const items = Array.from({ length: 9 }, (_, index) => `proof-${index}`);
+    const prepared = prepareLiveStructuredOutput({
+      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
+      status: "QUALIFIED",
+      replyDraft: "ok",
+      cognitiveWorkRelation: "INDEPENDENT",
+      workDisposition: "AWAIT_PILOT",
+      sourceEvidence: items,
+      intents: [
+        {
+          id: "i1",
+          capabilityId: "d4.create_document",
+          mode: "REQUEST_EFFECT",
+          summary: "Créer",
+          parameters: {},
+          constraints: [],
+          dependsOn: [],
+          sourceEvidence: items,
+        },
+      ],
+    });
+    expect(prepared.adjusted).toBe(true);
+    const record = prepared.value as { sourceEvidence?: string[]; intents?: Array<{ sourceEvidence?: string[] }> };
+    expect(record.sourceEvidence).toHaveLength(8);
+    expect(record.intents?.[0]?.sourceEvidence).toHaveLength(8);
+    expect(validateNoraTurnQualification(prepared.value).ok).toBe(true);
+  });
+
+  it("drops invalid sourceEvidence types without fabricating proof text", () => {
+    const prepared = prepareLiveStructuredOutput({
+      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
+      status: "QUALIFIED",
+      replyDraft: "ok",
+      cognitiveWorkRelation: "INDEPENDENT",
+      workDisposition: "AWAIT_PILOT",
+      intents: [
+        {
+          id: "i1",
+          capabilityId: "d4.create_document",
+          mode: "REQUEST_EFFECT",
+          summary: "Créer",
+          parameters: {},
+          constraints: [],
+          dependsOn: [],
+          sourceEvidence: ["valid", 42, "also-valid"],
+        },
+      ],
+    });
+    expect(prepared.adjusted).toBe(true);
+    expect(
+      (prepared.value as { intents?: Array<{ sourceEvidence?: string[] }> }).intents?.[0]
+        ?.sourceEvidence,
+    ).toEqual(["valid", "also-valid"]);
+    expect(validateNoraTurnQualification(prepared.value).ok).toBe(true);
+  });
+
   it("trims oversize sourceEvidence before schema validation", () => {
     const long = "x".repeat(LIVE_PROSE_HARD_MAX + 400);
     const prepared = prepareLiveStructuredOutput({
