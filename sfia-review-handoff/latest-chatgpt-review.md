# SFIA Review Pack Full — Atlas cognitive continuity (3ᵉ finition ciblée)

Date (UTC): 2026-12-16T01:51:16Z
Cycle: 8 Delivery RUN — profil Standard — Review Pack FULL — relivraison finition résiduelle
Verdict cycle: **READY FOR CHATGPT TECHNICAL REVIEW**

## Instruction ChatGPT (obligatoire)
Consulter le Review Handoff distant (`sfia/review-handoff` → `sfia-review-handoff/latest-chatgpt-review.md`) et le code candidat DEV au SHA source **exact** ci-dessous. Vérifier les écarts résiduels ATLAS-004 (rattachement) et ATLAS-002 (comptabilisation asTool) avant tout GO Morris RECETTE. Aucun retest cognitif Atlas en DEV n’a été relancé dans ce cycle.

## Git truth
- Branche: `fix/next-cognitive-production-continuity`
- Base main: `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4`
- Finition précédente — SHA code: `d3e38c87783ab84df76a0a509db44d0b82251d62` — HEAD doc: `17e72d1e492e4eb9580f9148f466e2bf4118b020`
- Handoff référence cycle précédent: `ea8eacdf459131c298f2a0eb9ad5fda81608769a`
- **SHA source code (correctif cette finition)**: `78ab76967c0d4549e08f7fe75f6f50e388ba81ee`
- **HEAD publication (incl. delivery-history)**: `3ccaeee1b9433cbc167fa125a50023d82afd789d`
- **Arbre Git repo (source code)**: `bd15a230c03f72073f6b9fa0b88ed1bc73c7a0fb`
- **Arbre Git `projects/sfia-studio-next/web` (source code)**: `5f0855f6d6104061b908b724932ad0de36e9fabb` *(distinct de l’arbre repo)*
- BUILD qualité (`npm run build`): `1ZMaGWpCa6piFE0cV_2MS`
- DEV: `http://127.0.0.1:3100/login` smoke **200** · `qualify:start` · `SFIA_SOURCE_SHA=78ab76967c0d4549e08f7fe75f6f50e388ba81ee`
- GitHub source: https://github.com/mcleland147/sfia-workspace/commit/78ab76967c0d4549e08f7fe75f6f50e388ba81ee

## Causes et corrections (cycle 3)
### ATLAS-004 — rattachement (cause racine)
Le préfiltre OPEN/RUNNING/SUSPENDED retirait les travaux COMPLETE du catalogue avant `filterWorksEligibleForAttachmentResume`, ce qui faussait `hasProjectScoped` et laissait l’orphelin OPEN éligible (Atlas `cgw_6705c715`).
**Correction**: `buildAttachmentResumeContext` / `preparationHasProjectScopedWork` sur le catalogue complet ; `activeWorksEligibleForAttachmentResume` pour la sélection active ; candidats probe/clarify via le même contexte ; catalogue probe filtré pour Nora.

### Continuité acquis / MATERIAL_CHANGE
**Correction**: contrat probe — `proposedCognitiveWorkId` autorisé pour `MATERIAL_CHANGE` (parent d’acquis) ; suppression `provenanceParent ?? proposed` ; `INDEPENDENT`/`UNRELATED` sans parent ; parent uniquement via `resolveProvenanceParentId`.

### ATLAS-002 — comptabilisation asTool
**Correction**: `buildReadOnlySpecialistTool` — `runWithCognitiveBranchAsync`, `bindAccountingScope(msn:…)`, `noteComplementaryAllocation` await, `recordSpecialistRunUsage` await avec statuts succeeded/failed/interrupted et `finops.observation_lost` ; `runWithActivityObservation` quand le contexte tour est complet.

## Acquis préservés
ATLAS-001 inchangé · ATLAS-003 deferred (aucune modif lecture/pagination) · ATLAS-004 sourceEvidence / saturation / interruptions inchangés hors rattachement.

## Tests exécutés
- 154 tests ciblés PASS (14 fichiers) dont scénarios A–D sur éligibilité/résolution + délégation ; `cognitive-work-attachment.pg` 7/7 avec `STUDIO_DEV_TEST_LOGIN=1`
- `npm run build` PASS

## Risques et réserves
- ATLAS-004 reste **OPEN** jusqu’au retest comportemental RECETTE Morris (tests déterministes ≠ preuve LIVE).
- N02 **BLOCKED** · R5 IN PROGRESS · ML5 OPEN · NO RELEASE / NOT MERGED / NOT ADOPTED.
- Échec/interruption specialist : couverture honnête via statut ; pas d’appel fournisseur facturable simulé dans ce cycle.

## Preuves DEV
- Worktree: `/Users/morris/Projects/sfia-wt-next-cognitive-production-continuity`
- Port 3100 · smoke /login 200 après `qualify:start`

## Diff finition (17e72d1e4..78ab76967c0d4549e08f7fe75f6f50e388ba81ee)
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-delegation.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-delegation.ts
index 314c52996..3a0491c4e 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-delegation.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-delegation.ts
@@ -8,6 +8,7 @@ import { z } from "zod";
 import { admitModelEffort, type CognitiveEffort, type CognitiveModelId } from "./cognitive-resources";
 import {
   assertSdkInvocationAdmission,
+  runWithCognitiveBranchAsync,
   runWithProviderEmissionStoreAsync,
 } from "./provider-emission-frontier";

@@ -280,59 +281,111 @@ export function buildReadOnlySpecialistTool(input: {
         inputBuilder: () => prepared.prompt,
       });
       const raw = JSON.stringify(params);
-      return runWithProviderEmissionStoreAsync(async () => {
-        const admission = assertSdkInvocationAdmission({
-          kind: "nora.generate_reply",
-          modelId: prepared.modelId,
-          effort: prepared.effort,
-        });
-        if (!admission.ok) {
-          throw new SpecialistResourceRefusedError(admission.reason);
-        }
-        if (signal?.aborted) {
-          throw signal.reason instanceof Error
-            ? signal.reason
-            : new DOMException("The operation was aborted.", "AbortError");
-        }
-        input.onDelegated?.();
-        const mission = params as SpecialistMission;
-        const missionId = `dlt_${mission.objective.slice(0, 24).replace(/\W+/g, "_")}_${Date.now()}`;
-        void import("./cognitive-mission").then(({ noteComplementaryAllocation }) =>
-          noteComplementaryAllocation({
+      return runWithProviderEmissionStoreAsync(() =>
+        runWithCognitiveBranchAsync(async () => {
+          const admission = assertSdkInvocationAdmission({
+            kind: "nora.generate_reply",
+            modelId: prepared.modelId,
+            effort: prepared.effort,
+          });
+          if (!admission.ok) {
+            throw new SpecialistResourceRefusedError(admission.reason);
+          }
+          if (signal?.aborted) {
+            throw signal.reason instanceof Error
+              ? signal.reason
+              : new DOMException("The operation was aborted.", "AbortError");
+          }
+          const mission = params as SpecialistMission;
+          const missionId = `spt_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;
+          const { bindAccountingScope } = await import("./provider-emission-frontier");
+          bindAccountingScope(`msn:${missionId}`);
+          const { noteComplementaryAllocation } = await import("./cognitive-mission");
+          await noteComplementaryAllocation({
             accounting: input.accounting,
             missionId,
             admittedModel: prepared.modelId,
             admittedEffort: prepared.effort,
             proposedModel: mission.proposedModelId,
             proposedEffort: mission.proposedEffort,
-          }),
-        );
-        const result = await (
-          nested as {
-            invoke: (ctx: unknown, input: string, details?: unknown) => Promise<unknown>;
+          });
+          input.onDelegated?.();
+          let result: unknown = null;
+          const record = async (status: "succeeded" | "failed" | "interrupted") => {
+            if (!input.accounting) return;
+            try {
+              const { recordSpecialistRunUsage } = await import("./usage-accounting");
+              await recordSpecialistRunUsage({
+                runResult: result,
+                missionId,
+                status,
+                modelRequested: prepared.modelId,
+                effortRequested: prepared.effort,
+                ownerPilotId: input.accounting.ownerPilotId ?? null,
+                projectId: input.accounting.projectId ?? null,
+                preparationId: input.accounting.preparationId ?? null,
+                conversationId: input.accounting.conversationId ?? null,
+                turnId: input.accounting.turnId ?? null,
+                cognitiveWorkId: input.accounting.cognitiveWorkId ?? null,
+                segmentIndex: input.accounting.segmentIndex ?? null,
+                parentInvocationId: input.accounting.parentInvocationId ?? null,
+                parentGenerationId: input.accounting.parentGenerationId ?? null,
+                operationId: input.accounting.operationId ?? null,
+              });
+            } catch {
+              try {
+                const { emitObs } = await import("@/lib/observability");
+                emitObs({
+                  event_name: "finops.observation_lost",
+                  component: "cognitive_delegation",
+                  outcome: "DIAGNOSTIC_INCOMPLETE",
+                  mission_id: missionId,
+                  accounting_scope_id: `msn:${missionId}`,
+                });
+              } catch {
+                /* diagnostic loss stays non-blocking */
+              }
+            }
+          };
+          const invoke = async () => {
+            const nestedInvoke = nested as {
+              invoke: (ctx: unknown, input: string, details?: unknown) => Promise<unknown>;
+            };
+            result = await nestedInvoke.invoke(context, raw, details);
+            await record(signal?.aborted ? "interrupted" : "succeeded");
+            return result;
+          };
+          const accounting = input.accounting;
+          if (accounting?.conversationId && accounting.turnId && accounting.ownerPilotId) {
+            const { runWithActivityObservation } = await import("./activity-purpose");
+            try {
+              return await runWithActivityObservation(
+                {
+                  conversationId: accounting.conversationId,
+                  turnCommandId: accounting.turnId,
+                  ownerPilotId: accounting.ownerPilotId,
+                  ownerToken: accounting.ownerToken ?? null,
+                  generationId: accounting.parentGenerationId ?? null,
+                  actor: "SPECIALIST",
+                  missionId,
+                  parentInvocationId: accounting.parentInvocationId ?? null,
+                  workId: accounting.cognitiveWorkId ?? null,
+                },
+                invoke,
+              );
+            } catch (error) {
+              await record(signal?.aborted ? "interrupted" : "failed");
+              throw error;
+            }
           }
-        ).invoke(context, raw, details);
-        void import("./usage-accounting").then(({ recordSpecialistRunUsage }) =>
-          recordSpecialistRunUsage({
-            runResult: result,
-            missionId,
-            status: signal?.aborted ? "interrupted" : "succeeded",
-            modelRequested: prepared.modelId,
-            effortRequested: prepared.effort,
-            ownerPilotId: input.accounting?.ownerPilotId ?? null,
-            projectId: input.accounting?.projectId ?? null,
-            preparationId: input.accounting?.preparationId ?? null,
-            conversationId: input.accounting?.conversationId ?? null,
-            turnId: input.accounting?.turnId ?? null,
-            cognitiveWorkId: input.accounting?.cognitiveWorkId ?? null,
-            segmentIndex: input.accounting?.segmentIndex ?? null,
-            parentInvocationId: input.accounting?.parentInvocationId ?? null,
-            parentGenerationId: input.accounting?.parentGenerationId ?? null,
-            operationId: input.accounting?.operationId ?? null,
-          }),
-        );
-        return result;
-      });
+          try {
+            return await invoke();
+          } catch (error) {
+            await record(signal?.aborted ? "interrupted" : "failed");
+            throw error;
+          }
+        }),
+      );
     },
   });
 }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work-attachment.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work-attachment.ts
index 06ae9e42b..42513cb09 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work-attachment.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work-attachment.ts
@@ -36,14 +36,14 @@ export const ATTACHMENT_PROBE_INSTRUCTIONS = [
   "relation=MATERIAL_CHANGE si l'objectif change assez pour une nouvelle enveloppe, y compris une production documentaire gouvernée capitalisant des acquis antérieurs.",
   "relation=UNRELATED si la demande ne concerne pas les travaux candidats.",
   "relation=CLARIFY seulement si la relation reste réellement ambiguë.",
-  "proposedCognitiveWorkId : l'identifiant candidat lorsque relation=CONTINUE vise un travail précis.",
+  "proposedCognitiveWorkId : pour CONTINUE, le travail à poursuivre ; pour MATERIAL_CHANGE, le travail source dont capitaliser les acquis sans reprendre son enveloppe.",
   "Si aucun identifiant ne s'applique, omets proposedCognitiveWorkId ou envoie null. N'invente pas d'identifiant.",
   "N'émets pas cognitiveWorkRelation. Ce nom appartient à un autre contrat.",
 ].join("\n");

 export const ATTACHMENT_PROBE_CANDIDATE_CONTRACT = [
   "Contrat exclusif : relation=CONTINUE|INDEPENDENT|CLARIFY|MATERIAL_CHANGE|UNRELATED.",
-  "proposedCognitiveWorkId seulement si relation=CONTINUE vise un identifiant de cette liste.",
+  "proposedCognitiveWorkId pour relation=CONTINUE ou MATERIAL_CHANGE (source d'acquis), jamais pour INDEPENDENT ni UNRELATED.",
   "Omets proposedCognitiveWorkId, ou envoie null, s'il n'y a pas d'identifiant.",
   "N'émets pas cognitiveWorkRelation.",
 ].join("\n");
@@ -85,18 +85,62 @@ export function qualifiedAttachment(input: {
   };
 }

+export type AttachmentResumeContext = {
+  projectId?: string | null;
+  preparationId?: string | null;
+  /** Set from full preparation catalog — COMPLETE project works count even if not in an active slice. */
+  hasProjectScopedWork?: boolean;
+};
+
 /**
  * Prep-only OPEN works without project_id stay valid while the preparation is still sas-only.
  * Once at least one project-scoped work exists for the active project, stale prep-only OPEN
  * orphans must not be offered as resume targets (Atlas cgw_6705c715 class).
  */
+export function preparationHasProjectScopedWork(
+  works: Array<{ projectId?: string | null; preparationId?: string }>,
+  projectId: string | null | undefined,
+  preparationId?: string | null,
+): boolean {
+  const project = projectId?.trim() || null;
+  if (!project) return false;
+  return works.some(
+    (work) =>
+      work.projectId === project &&
+      (!preparationId || !work.preparationId || work.preparationId === preparationId),
+  );
+}
+
+export function buildAttachmentResumeContext(
+  works: Array<{ projectId?: string | null; preparationId?: string }>,
+  input: { projectId?: string | null; preparationId: string },
+): AttachmentResumeContext {
+  const projectId = input.projectId?.trim() || null;
+  return {
+    projectId,
+    preparationId: input.preparationId,
+    hasProjectScopedWork: preparationHasProjectScopedWork(works, projectId, input.preparationId),
+  };
+}
+
+const ACTIVE_ATTACHMENT_STATUSES = new Set(["OPEN", "RUNNING", "SUSPENDED"]);
+
+/** Active-only slice, with project orphan rule computed from the full preparation catalog. */
+export function activeWorksEligibleForAttachmentResume<
+  T extends { id: string; status: string; projectId?: string | null },
+>(catalogWorks: T[], ctx: AttachmentResumeContext): T[] {
+  const active = catalogWorks.filter((work) => ACTIVE_ATTACHMENT_STATUSES.has(work.status));
+  return filterWorksEligibleForAttachmentResume(active, ctx) as T[];
+}
+
 export function filterWorksEligibleForAttachmentResume(
   works: Array<{ id: string; status: string; projectId?: string | null }>,
-  ctx: { projectId?: string | null },
+  ctx: AttachmentResumeContext,
 ): Array<{ id: string; status: string; objective?: string | null; projectId?: string | null }> {
   const projectId = ctx.projectId?.trim() || null;
   if (!projectId) return works;
-  const hasProjectScoped = works.some((work) => work.projectId === projectId);
+  const hasProjectScoped =
+    ctx.hasProjectScopedWork ?? works.some((work) => work.projectId === projectId);
   return works.filter((work) => {
     if (work.projectId === projectId) return true;
     if (work.projectId && work.projectId !== projectId) return false;
@@ -105,11 +149,6 @@ export function filterWorksEligibleForAttachmentResume(
   });
 }

-export type AttachmentResumeContext = {
-  projectId?: string | null;
-  preparationId?: string | null;
-};
-
 /** Resume / claim target must pass project-scoped eligibility, not only id equality. */
 export function findWorkEligibleForAttachmentResume<
   T extends { id: string; status: string; projectId?: string | null; preparationId?: string },
@@ -121,7 +160,7 @@ export function findWorkEligibleForAttachmentResume<
   const hit = works.find((work) => work.id === workId);
   if (!hit) return null;
   if (ctx.preparationId && hit.preparationId !== ctx.preparationId) return null;
-  const eligible = filterWorksEligibleForAttachmentResume(works, { projectId: ctx.projectId });
+  const eligible = filterWorksEligibleForAttachmentResume(works, ctx);
   if (!eligible.some((work) => work.id === workId)) return null;
   return hit;
 }
@@ -159,13 +198,18 @@ export function mergeQualificationForAttachment(
 export function attachmentResumeChoices(input: {
   userText: string;
   works: Array<{ id: string; status: string; objective?: string | null; projectId?: string | null }>;
+  catalogWorks?: Array<{ id: string; status: string; projectId?: string | null; preparationId?: string }>;
   projectId?: string | null;
+  preparationId?: string | null;
 }): NonNullable<NoraTurnQualification["continueChoices"]> {
   const text = input.userText.trim();
   if (!text) return [];
-  const eligible = filterWorksEligibleForAttachmentResume(input.works, {
+  const catalog = input.catalogWorks ?? input.works;
+  const ctx = buildAttachmentResumeContext(catalog, {
     projectId: input.projectId,
+    preparationId: input.preparationId ?? "",
   });
+  const eligible = filterWorksEligibleForAttachmentResume(input.works, ctx);
   const choices: NonNullable<NoraTurnQualification["continueChoices"]> = [
     {
       id: "attach_independent",
@@ -193,7 +237,9 @@ export function attachmentResumeChoices(input: {
 export function attachmentLimitQualification(input: {
   userText: string;
   works: Array<{ id: string; status: string; objective?: string | null; projectId?: string | null }>;
+  catalogWorks?: Array<{ id: string; status: string; projectId?: string | null; preparationId?: string }>;
   projectId?: string | null;
+  preparationId?: string | null;
   kind: "technical" | "clarify";
 }): NoraTurnQualification {
   return {
@@ -212,7 +258,9 @@ export function attachmentLimitQualification(input: {
     continueChoices: attachmentResumeChoices({
       userText: input.userText,
       works: input.works,
+      catalogWorks: input.catalogWorks,
       projectId: input.projectId,
+      preparationId: input.preparationId,
     }),
   };
 }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index bf2d4fd05..f17aec8d2 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -39,7 +39,9 @@ import {
 } from "./investigation-state";
 import {
   ATTACHMENT_PROBE_CANDIDATE_CONTRACT,
+  activeWorksEligibleForAttachmentResume,
   attachmentLimitQualification,
+  buildAttachmentResumeContext,
   filterWorksEligibleForAttachmentResume,
   findWorkEligibleForAttachmentResume,
   resolveProvenanceParentId,
@@ -957,8 +959,6 @@ export async function resolveCognitiveWorkAttachment(input: {
   forceNewWork?: boolean;
   userText?: string | null;
   qualification?: NoraTurnQualification | null;
-  /** Probe-only qualification cannot carry documentary intents — tighten saturated CONTINUE. */
-  attachmentProbePass?: boolean;
 }): Promise<{
   workId?: string | null;
   forceNew: boolean;
@@ -972,10 +972,10 @@ export async function resolveCognitiveWorkAttachment(input: {
     pilotId: input.pilotId,
     preparationId: input.preparationId,
   });
-  const attachmentCtx = {
+  const attachmentCtx = buildAttachmentResumeContext(works, {
     projectId: input.projectId,
     preparationId: input.preparationId,
-  };
+  });
   const eligibleWork = (workId: string | null | undefined) =>
     workId ? findWorkEligibleForAttachmentResume(works, workId, attachmentCtx) : null;
   // C2 — pick parent by acquis relevance to this request, not revision count alone.
@@ -1028,11 +1028,18 @@ export async function resolveCognitiveWorkAttachment(input: {
   const relation = input.qualification?.cognitiveWorkRelation;
   const proposed = input.qualification?.proposedCognitiveWorkId?.trim() || null;

-  if (relation === "INDEPENDENT" || relation === "MATERIAL_CHANGE" || relation === "UNRELATED") {
+  if (relation === "INDEPENDENT" || relation === "UNRELATED") {
     return {
       forceNew: true,
       reason: `SEMANTIC_${relation}`,
-      parentWorkId: provenanceParent ?? proposed,
+      parentWorkId: null,
+    };
+  }
+  if (relation === "MATERIAL_CHANGE") {
+    return {
+      forceNew: true,
+      reason: "SEMANTIC_MATERIAL_CHANGE",
+      parentWorkId: provenanceParent,
     };
   }

@@ -1064,7 +1071,9 @@ export async function resolveCognitiveWorkAttachment(input: {
     return {
       forceNew: true,
       reason: "NEW_PRODUCTION_FROM_PRIOR_ACQUIS",
-      parentWorkId: provenanceParent ?? (proposedExhausted ? proposed : null),
+      parentWorkId: proposedExhausted
+        ? resolveProvenanceParentId(works, proposed, attachmentCtx)
+        : provenanceParent,
     };
   }
   if (semanticNewFromPrior && priorWithAcquis.length > 0) {
@@ -1147,12 +1156,7 @@ export async function resolveCognitiveWorkAttachment(input: {
   }

   // C19: never deduce continuation from sole open presence without CONTINUE.
-  const open = filterWorksEligibleForAttachmentResume(
-    works.filter(
-      (w) => w.status === "OPEN" || w.status === "SUSPENDED" || w.status === "RUNNING",
-    ),
-    { projectId: input.projectId },
-  ) as CognitiveWorkRow[];
+  const open = activeWorksEligibleForAttachmentResume(works, attachmentCtx) as CognitiveWorkRow[];
   if (relation === "CONTINUE") {
     if (proposed) {
       const hit = eligibleWork(proposed);
@@ -1421,12 +1425,20 @@ export async function runNoraCognitiveTurn(
     pilotId: input.pilotId,
     preparationId: input.preparationId,
   });
+  const attachmentResumeCtx = buildAttachmentResumeContext(candidates, {
+    projectId: input.projectId,
+    preparationId: input.preparationId,
+  });
+  const eligibleCatalogIds = new Set(
+    filterWorksEligibleForAttachmentResume(candidates, attachmentResumeCtx).map((w) => w.id),
+  );
+  const probeCandidates = candidates.filter((w) => eligibleCatalogIds.has(w.id));
   const candidateLines =
-    candidates.length === 0
+    probeCandidates.length === 0
       ? ["Travaux cognitifs candidats: (aucun)"]
       : [
           "Travaux cognitifs candidats (serveur valide; ne pas inventer d'id):",
-          ...candidates.slice(0, 8).map(
+          ...probeCandidates.slice(0, 8).map(
             (w) =>
               `- ${w.id} status=${w.status} rev=${w.revision} obj=${(w.objective || "").slice(0, 120)}`,
           ),
@@ -1498,19 +1510,14 @@ export async function runNoraCognitiveTurn(
     segmentBox.reply = probeReply;
     // An unavailable qualification stops here. A discovered URL does not
     // turn that failure into a business work or a second generation.
-    const openWorks = candidates.filter(
-      (work) =>
-        work.status === "OPEN" ||
-        work.status === "RUNNING" ||
-        work.status === "SUSPENDED",
-    );
+    const openWorks = activeWorksEligibleForAttachmentResume(candidates, attachmentResumeCtx);
     if (attachmentProbeUsed && isTechnicalQualificationFailure(probeReply)) {
       const qualification = attachmentLimitQualification({
         userText: input.userText,
-        works: filterWorksEligibleForAttachmentResume(openWorks, {
-          projectId: input.projectId,
-        }),
+        works: openWorks,
+        catalogWorks: candidates,
         projectId: input.projectId,
+        preparationId: input.preparationId,
         kind: "technical",
       });
       const technicalStatus =
@@ -1566,7 +1573,6 @@ export async function runNoraCognitiveTurn(
         forceNewWork: input.forceNewWork,
         userText: input.userText,
         qualification: probeReply.qualification,
-        attachmentProbePass: true,
       });
     }
   } else {
@@ -1585,16 +1591,10 @@ export async function runNoraCognitiveTurn(
   if (attachment.needsClarify) {
     const qualification = attachmentLimitQualification({
       userText: input.userText,
-      works: filterWorksEligibleForAttachmentResume(
-        candidates.filter(
-          (work) =>
-            work.status === "OPEN" ||
-            work.status === "RUNNING" ||
-            work.status === "SUSPENDED",
-        ),
-        { projectId: input.projectId },
-      ),
+      works: activeWorksEligibleForAttachmentResume(candidates, attachmentResumeCtx),
+      catalogWorks: candidates,
       projectId: input.projectId,
+      preparationId: input.preparationId,
       kind: "clarify",
     });
     const basePolicy = buildCognitivePolicy(input.userText, undefined, {
diff --git a/projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-eligibility.test.ts b/projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-eligibility.test.ts
index 69d2579dc..6c7079c06 100644
--- a/projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-eligibility.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-eligibility.test.ts
@@ -1,6 +1,8 @@
 import { describe, expect, it } from "vitest";
 import {
+  activeWorksEligibleForAttachmentResume,
   attachmentResumeChoices,
+  buildAttachmentResumeContext,
   filterWorksEligibleForAttachmentResume,
   findWorkEligibleForAttachmentResume,
   resolveProvenanceParentId,
@@ -47,14 +49,33 @@ describe("cognitive work attachment resume eligibility", () => {
     expect(findWorkEligibleForAttachmentResume(works, "cgw_live", { preparationId: "prep_a", projectId: "proj_a" })?.id).toBe("cgw_live");
   });

+  it("excludes orphan OPEN from active slice when COMPLETE project work exists (pre-filter gap)", () => {
+    const catalog = [
+      { id: "cgw_complete", status: "COMPLETE", projectId: "proj_a", preparationId: "prep_a" },
+      { id: "cgw_orphan", status: "OPEN", projectId: null, preparationId: "prep_a", objective: "Sas" },
+    ];
+    const ctx = buildAttachmentResumeContext(catalog, { projectId: "proj_a", preparationId: "prep_a" });
+    const active = activeWorksEligibleForAttachmentResume(catalog, ctx);
+    expect(active).toHaveLength(0);
+    const wronglyScoped = filterWorksEligibleForAttachmentResume(
+      catalog.filter((w) => w.status === "OPEN"),
+      { projectId: "proj_a" },
+    );
+    expect(wronglyScoped).toHaveLength(1);
+    expect(activeWorksEligibleForAttachmentResume(catalog, ctx)).toHaveLength(0);
+  });
+
   it("does not offer orphan prep work when a project-scoped work is present", () => {
+    const catalog = [
+      { id: "cgw_orphan", status: "OPEN", projectId: null, objective: "Démarrer Atlas", preparationId: "prep_a" },
+      { id: "cgw_live", status: "RUNNING", projectId: "proj_a", objective: "Investigation Atlas", preparationId: "prep_a" },
+    ];
     const choices = attachmentResumeChoices({
       userText: "Produire un dossier",
       projectId: "proj_a",
-      works: [
-        { id: "cgw_orphan", status: "OPEN", projectId: null, objective: "Démarrer Atlas" },
-        { id: "cgw_live", status: "RUNNING", projectId: "proj_a", objective: "Investigation Atlas" },
-      ],
+      preparationId: "prep_a",
+      catalogWorks: catalog,
+      works: catalog.filter((w) => w.status === "OPEN" || w.status === "RUNNING"),
     });
     expect(choices.map((c) => c.label)).toEqual(
       expect.arrayContaining([
diff --git a/projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-resolve.test.ts b/projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-resolve.test.ts
index 801173ed5..3d7b68b79 100644
--- a/projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-resolve.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/cognitive-work-attachment-resolve.test.ts
@@ -59,7 +59,6 @@ describe("resolveCognitiveWorkAttachment integration", () => {
       pilotId: "pilot",
       preparationId: "prep",
       projectId: "proj",
-      attachmentProbePass: true,
       qualification: {
         schemaVersion: "ml4c-sem-qual-v1",
         status: "QUALIFIED",
@@ -100,4 +99,99 @@ describe("resolveCognitiveWorkAttachment integration", () => {
     expect(decision.needsClarify).toBe(true);
     expect(decision.reason).toBe("EXPLICIT_WORK_OUT_OF_SCOPE");
   });
+
+  it("does not auto-select orphan OPEN when only COMPLETE work is project-scoped", async () => {
+    listCognitiveWorksForPreparation.mockResolvedValue([
+      {
+        ...saturatedWork(),
+        id: "cgw_complete",
+        status: "COMPLETE",
+        resources: { segmentCalls: 4, inputTokens: 50_000, outputTokens: 10_000 },
+      },
+      {
+        ...saturatedWork(),
+        id: "cgw_orphan",
+        projectId: null,
+        status: "OPEN",
+        resources: { segmentCalls: 1, inputTokens: 1000, outputTokens: 200 },
+      },
+    ]);
+    const decision = await resolveCognitiveWorkAttachment({
+      pilotId: "pilot",
+      preparationId: "prep",
+      projectId: "proj",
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
+      },
+    });
+    expect(decision.workId).toBeUndefined();
+    expect(decision.forceNew).toBe(true);
+    expect(decision.reason).toBe("NEW_OR_NEEDS_SEMANTIC_RELATION");
+  });
+
+  it("uses validated proposed parent for MATERIAL_CHANGE without blind fallback", async () => {
+    listCognitiveWorksForPreparation.mockResolvedValue([
+      {
+        ...saturatedWork(),
+        id: "cgw_complete",
+        status: "COMPLETE",
+        resources: { segmentCalls: 4, inputTokens: 50_000, outputTokens: 10_000 },
+      },
+    ]);
+    const decision = await resolveCognitiveWorkAttachment({
+      pilotId: "pilot",
+      preparationId: "prep",
+      projectId: "proj",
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
+        cognitiveWorkRelation: "MATERIAL_CHANGE",
+        proposedCognitiveWorkId: "cgw_complete",
+      },
+    });
+    expect(decision.forceNew).toBe(true);
+    expect(decision.parentWorkId).toBe("cgw_complete");
+  });
+
+  it("rejects out-of-scope parent ids for MATERIAL_CHANGE", async () => {
+    listCognitiveWorksForPreparation.mockResolvedValue([saturatedWork()]);
+    const decision = await resolveCognitiveWorkAttachment({
+      pilotId: "pilot",
+      preparationId: "prep",
+      projectId: "proj",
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
+        cognitiveWorkRelation: "MATERIAL_CHANGE",
+        proposedCognitiveWorkId: "cgw_missing",
+      },
+    });
+    expect(decision.parentWorkId).toBeNull();
+  });
 });
\ No newline at end of file
