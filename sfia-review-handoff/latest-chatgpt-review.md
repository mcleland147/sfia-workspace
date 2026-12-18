# SFIA v2.6 Review Pack FULL — N07 Nora cognitive orchestration correction

**Date:** 2026-12-18
**Mandat:** Morris GO — Delivery EVOL Critical — DEV only (ENV-01)
**Git HEAD (branch fix/next-git-native-capabilities):** 7fd8749873b4a453846dcb89eccc0fafdb67c98b
**BUILD_ID (local build):** FTLQzKNdzYxq7DtyO7nAt

## Verdict ecarts
| ID | Verdict |
|----|---------|
| E-01 executeRealizationToolPlan | CORRECTED — removed from codebase |
| E-02 conductRealizationAnalysis pre-reads | CORRECTED — interpretation + journal parameter only |
| E-03 d8-nora / REALIZATION_ANALYSIS_TOOL_INSTRUCTION | CORRECTED — analyzePersistedRealization uses continuity + common conductor |
| E-04 nora-adapter substitution branches | CORRECTED — removed both blocks |
| E-05 read_held_production activity label | CORRECTED — sourceActivityHeadline + onRecord summary |
| E-07 read_recorded_realization | NOT APPLICABLE — unchanged |
| Axe E Review Handoff INCOMPLETE status | KNOWN GAP — no product bug demonstrated in code review; triple-restitution INCOMPLETE is distinct |

## Summary
- No substitute opinion when provider unavailable (COGNITIVE_PROVIDER_UNAVAILABLE).
- SFIA_REALIZATION_ANALYSIS_LIVE removed from CI setup/run-controls (dead config).
- Tests updated: c2b, finalization (mock runNoraCognitiveTurn), governed-chain op id, activity-labels unit case.

## Files modified
```
.../construction/delivery-history.md               |   6 +-
 projects/sfia-studio-next/governance/roadmap.md    |   4 +
 .../web/scripts/ci/run-controls.sh                 |   1 -
 .../src/domains/conversation/activity-labels.ts    |  35 ++++++
 .../web/src/domains/conversation/nora-adapter.ts   | 129 ++------------------
 .../web/src/domains/proofs/realization-analysis.ts | 132 ++++++---------------
 .../continuous-integration/governed-chain.test.ts  |   2 +-
 .../web/tests/continuous-integration/setup.ts      |   1 -
 .../studio-c2b-realization-analysis.pg.test.ts     |  40 +++++--
 ...io-realization-analysis-finalization.pg.test.ts |  71 ++++++++++-
 .../web/tests/unit/activity-labels.test.ts         |  13 ++
 11 files changed, 197 insertions(+), 237 deletions(-)
```

## Diff (full)
```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index c974d651e..7295074a8 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 17/12/2026 — Git transverse finalisé (D7 + DEV + RECETTE)
+## ÉTAT COURANT — 18/12/2026 — Conformité orchestration cognitive Nora (DEV local)
+
+delivery_id N07-NORA-ORCHESTRATION-20261218. Sur `fix/next-git-native-capabilities` : suppression de `executeRealizationToolPlan`, des prélectures `conductRealizationAnalysis`, du parcours `d8-nora-*` et de l'injection de checklist D8 ; convergence de `analyzePersistedRealization` vers le conducteur commun avec indisponibilité explicite hors fournisseur LIVE ; correction projection activité `read_held_production` vs `git-file`. Tests unitaires et build DEV locaux. RECETTE non touchée. N07 LIVE REQUALIFICATION PENDING. NO RELEASE.
+
+## ÉTAT HISTORIQUE — 17/12/2026 — Git transverse finalisé (D7 + DEV + RECETTE)

 delivery_id GIT-TRANSVERSE-FINAL-20261217. Finalisation sur `fix/next-git-native-capabilities` : `preparePublicationForMission` via `resolvePilotGitRepository` ; nouveaux contrats Cursor en obligations `stable` (v1 figé préservé) ; même SHA sur DEV :3100 et RECETTE :3200 ; sauvegarde PG RECETTE et manifeste ENV-01. Reprise qualification LIVE Atlas (`efx_7bf027dd`, livrable `cycle-publication-git.md` @ `08070bc`) possible sans nouvelle réalisation Cursor. N07 BEHAVIOR NOT PROVEN. NO RELEASE.

diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 3d0b96ad7..9efa976ce 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Living Roadmap

+## Checkpoint factuel — 18/12/2026 — orchestration cognitive Nora (correctif local DEV)
+
+Suppression des chemins de substitution et prélecture D8 (`executeRealizationToolPlan`, `conductRealizationAnalysis` collecte imposée, parcours `d8-nora-*`) ; `analyzePersistedRealization` converge vers le conducteur commun et refuse un avis hors fournisseur LIVE ; projection activité alignée sur l'opération réelle (`read_git_file` vs libellé `read_held_production`). Candidat local non poussé ; RECETTE inchangée. N07 LIVE REQUALIFICATION PENDING. NO RELEASE. NOT ADOPTED.
+
 ## Checkpoint factuel — 17/12/2026 — Git transverse finalisé (D7 + RECETTE)

 Correctif `fix/next-git-native-capabilities` : lecture/découverte/native + préparation publication D7 sans rattachement obligatoire ; contrats Cursor nouveaux via format `stable` (v1 historiques préservés). Livraison DEV + RECETTE sur le même SHA (handoff mono-cycle). Qualification LIVE Atlas (reprise bilan `efx_7bf027dd`) réservée à Morris — N07 BEHAVIOR NOT PROVEN. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/web/scripts/ci/run-controls.sh b/projects/sfia-studio-next/web/scripts/ci/run-controls.sh
index a355bd663..6f06bdeae 100755
--- a/projects/sfia-studio-next/web/scripts/ci/run-controls.sh
+++ b/projects/sfia-studio-next/web/scripts/ci/run-controls.sh
@@ -31,7 +31,6 @@ export SFIA_WEB_SEARCH_LIVE=0
 export SFIA_WEB_SEARCH_ISOLATION_PROVEN=0
 export SFIA_BOOT_DEFER_NORA=0
 export SFIA_ADMIN_USAGE_COLLECTOR=0
-export SFIA_REALIZATION_ANALYSIS_LIVE=0
 export STUDIO_FORCE_NORA_FIXTURE=
 export STUDIO_NORA_SIMULATED_PROVIDER=
 export STUDIO_E2E=
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index 7a9f3fd3a..3f557faff 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -42,6 +42,37 @@ function looksTechnical(summary: string): boolean {
   );
 }

+const REMOVED_TOOL_ACTIVITY_TITLES = new Set(["read_held_production"]);
+
+/**
+ * Operation headline for LIVE activity when journal title disagrees with provenance
+ * (e.g. legacy tool label on a git-file ref).
+ */
+export function sourceActivityHeadline(entry: {
+  kind: string;
+  title?: string | null;
+  ref?: string | null;
+  notes?: string | null;
+}): string | null {
+  const op = entry.notes?.split(" — ")[0]?.trim() || null;
+  const title = entry.title?.trim() || null;
+  const ref = entry.ref?.trim() || "";
+  if (
+    title &&
+    REMOVED_TOOL_ACTIVITY_TITLES.has(title) &&
+    (/^git-file:/i.test(ref) || /^git-pdf:/i.test(ref) || entry.kind.toUpperCase() === "GIT")
+  ) {
+    if (op && /^[a-z][a-z0-9_]*$/.test(op)) return op;
+    const path = gitObjectPath(ref);
+    if (path) return path.split("/").filter(Boolean).pop() ?? path;
+    return "Consultation Git";
+  }
+  if (op && /^[a-z][a-z0-9_]*$/.test(op) && title && REMOVED_TOOL_ACTIVITY_TITLES.has(title)) {
+    return op;
+  }
+  return null;
+}
+
 /** Shared métier copy for tool-source journal → LIVE activity producers. */
 export function formatSourceActivitySummary(entry: {
   kind: string;
@@ -50,6 +81,10 @@ export function formatSourceActivitySummary(entry: {
   ref?: string | null;
   notes?: string | null;
 }): string {
+  const headline = sourceActivityHeadline(entry);
+  if (headline) {
+    return headline.slice(0, 200);
+  }
   const title = entry.title?.trim() || null;
   const kind = entry.kind.toUpperCase();
   const cov = entry.coverage.toUpperCase();
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 5f381aa23..6dd826048 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -767,7 +767,7 @@ async function fixtureReply(
   const { appendActivityEvent } = await import("./activity-projection");
   /** Cycle 6 P1 — ordered durable activity; flushed before reply returns. */
   const activityFlushQueue: Promise<unknown>[] = [];
-  const { formatSourceActivitySummary } = await import("./activity-labels");
+  const { formatSourceActivitySummary, sourceActivityHeadline } = await import("./activity-labels");
   const sourceJournal = createToolSourceJournal({
     initialSources: input.priorSourceObservations,
     onRecord: (entry) => {
@@ -775,6 +775,7 @@ async function fixtureReply(
       if (!ctx) return;
       const title = entry.title?.trim() || null;
       const human = formatSourceActivitySummary(entry);
+      const headline = sourceActivityHeadline(entry);
       const status =
         entry.coverage === "DENIED"
           ? ("FAILED" as const)
@@ -790,11 +791,11 @@ async function fixtureReply(
           phase: `nora.source.${entry.kind.toLowerCase()}`,
           nature: "OBSERVED",
           status,
-          summary: human.slice(0, 200),
+          summary: (headline ?? human).slice(0, 200),
           detail: {
             kind: entry.kind,
             coverage: entry.coverage,
-            title,
+            title: headline ?? title,
             ref: entry.ref,
             operation: entry.notes?.split(" — ")[0] || entry.kind,
             activityPurpose: currentActivityPurpose(),
@@ -1296,7 +1297,7 @@ async function runLiveWithToolsInner(
   const contractProdJournal = createCursorContractProductionJournal();
   const { latestRealizationBilan } = await import("./realization-bilan-tool");
   const bilanJournal: import("./realization-bilan-tool").RealizationBilanJournal = { submissions: [] };
-  const { formatSourceActivitySummary: formatLiveSourceSummary } = await import(
+  const { formatSourceActivitySummary: formatLiveSourceSummary, sourceActivityHeadline } = await import(
     "./activity-labels"
   );
   const sourceJournal = createToolSourceJournal({
@@ -1306,6 +1307,7 @@ async function runLiveWithToolsInner(
       if (!ctx) return;
       const title = entry.title?.trim() || null;
       const human = formatLiveSourceSummary(entry);
+      const headline = sourceActivityHeadline(entry);
       const status =
         entry.coverage === "DENIED"
           ? ("FAILED" as const)
@@ -1321,11 +1323,11 @@ async function runLiveWithToolsInner(
           phase: `nora.source.${entry.kind.toLowerCase()}`,
           nature: "OBSERVED",
           status,
-          summary: human.slice(0, 200),
+          summary: (headline ?? human).slice(0, 200),
           detail: {
             kind: entry.kind,
             coverage: entry.coverage,
-            title,
+            title: headline ?? title,
             ref: entry.ref,
             operation: entry.notes?.split(" — ")[0] || entry.kind,
             activityPurpose: currentActivityPurpose(),
@@ -1558,7 +1560,6 @@ async function runLiveWithToolsInner(
     const ordinaryDelegation =
       input.finalizationOnly !== true &&
       input.boundedSpecialist !== true &&
-      !input.toolScope.operationId?.startsWith("d8-nora") &&
       input.durableEmission != null;
     const { buildReadOnlySpecialistTool } = await import("./cognitive-delegation");
     if (ordinaryDelegation) {
@@ -1689,53 +1690,6 @@ async function runLiveWithToolsInner(
       tools = [...tools, ...d8Tools];
     }
     }
-    if (
-      input.toolScope?.operationId?.startsWith("d8-nora") &&
-      process.env.SFIA_REALIZATION_ANALYSIS_LIVE !== "1"
-    ) {
-      const { executeRealizationToolPlan } = await import("@/domains/proofs/realization-analysis");
-      const plan = await executeRealizationToolPlan({
-        tools: tools as Array<{
-          name?: string;
-          execute?: (args: Record<string, unknown>) => Promise<unknown>;
-        }>,
-        journal: sourceJournal,
-      });
-      const substituteAttempt = newAttemptId();
-      return {
-        generationId,
-        mode: "provider-simulated",
-        status: "COMPLETE",
-        streamingProvisional: false,
-        streamingAttempted: false,
-        streamingDelivered: false,
-        streamingNotes: "realization_analysis_substitute",
-        content: plan.content,
-        policy,
-        modelRequested: policy.modelRequested,
-        modelApplied: "provider-simulated",
-        effortRequested: policy.effortRequested,
-        effortApplied: policy.effortRequested,
-        attempts: [
-          {
-            attemptId: substituteAttempt,
-            kind: "non_stream",
-            outcome: "SUCCESS",
-            notes: "realization_analysis_substitute",
-            providerContacted: "NO",
-          },
-        ],
-        toolCallsObserved: plan.calls,
-        d4CharsReturned: 0,
-        observedToolSources: sourceJournal.entries.slice(),
-      toolOperations: { ...sourceJournal.operations },
-        qualification: {
-          ...unavailableQualification("REALIZATION_ANALYSIS_SUBSTITUTE"),
-          workDisposition: "COMPLETE",
-          investigationSufficiency: "SUFFICIENT",
-        },
-      };
-    }
     // Hosted OpenAI webSearchTool remains detached — see public-web-search-frontier.
     if (policy.toolAllowlist.includes("consult_cognitive_guidance")) {
       const { buildCognitiveGuidanceTools } = await import(
@@ -2931,73 +2885,6 @@ export async function generateNoraReply(input: NoraGenerateInput): Promise<NoraG
     },
   });

-  if (
-    input.toolScope?.operationId?.startsWith("d8-nora") &&
-    input.toolScope.projectId &&
-    input.toolScope.attemptId &&
-    process.env.SFIA_REALIZATION_ANALYSIS_LIVE !== "1"
-  ) {
-    const { createToolSourceJournal } = await import("./tool-source-journal");
-    const sourceJournal = createToolSourceJournal({
-      initialSources: input.priorSourceObservations,
-    });
-    const { buildNoraD8EvidenceTools } = await import("@/domains/proofs/d8-evidence-tools-sdk");
-    const d8Tools = await buildNoraD8EvidenceTools({
-      pilotId: input.toolScope.pilotId,
-      projectId: input.toolScope.projectId,
-      attemptId: input.toolScope.attemptId,
-      snapshotRef: input.toolScope.snapshotRef,
-      budget: { remainingCalls: 16, remainingChars: 200_000 },
-      sourceJournal,
-    });
-    const { executeRealizationToolPlan } = await import("@/domains/proofs/realization-analysis");
-    const plan = await executeRealizationToolPlan({
-      tools: d8Tools as Array<{
-        name?: string;
-        execute?: (args: Record<string, unknown>) => Promise<unknown>;
-      }>,
-      journal: sourceJournal,
-    });
-    const substituteAttempt = newAttemptId();
-    return stampCkiDelivery(
-      {
-        generationId,
-        mode: "provider-simulated",
-        status: "COMPLETE",
-        streamingProvisional: false,
-        streamingAttempted: false,
-        streamingDelivered: false,
-        streamingNotes: "realization_analysis_substitute",
-        content: plan.content,
-        policy,
-        modelRequested: policy.modelRequested,
-        modelApplied: "provider-simulated",
-        effortRequested: policy.effortRequested,
-        effortApplied: policy.effortRequested,
-        attempts: [
-          {
-            attemptId: substituteAttempt,
-            kind: "non_stream",
-            outcome: "SUCCESS",
-            notes: "realization_analysis_substitute",
-            providerContacted: "NO",
-          },
-        ],
-        toolCallsObserved: plan.calls,
-        d4CharsReturned: 0,
-        observedToolSources: sourceJournal.entries.slice(),
-      toolOperations: { ...sourceJournal.operations },
-        qualification: {
-          ...unavailableQualification("REALIZATION_ANALYSIS_SUBSTITUTE"),
-          workDisposition: "COMPLETE",
-          investigationSufficiency: "SUFFICIENT",
-        },
-      },
-      input.ckiDelivery,
-      true,
-    );
-  }
-
   if (mustUseNoraFixture()) {
     return stampCkiDelivery(await fixtureReply(input, generationId, policy), input.ckiDelivery, true);
   }
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts
index 156dbec34..0d17496af 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts
@@ -6,32 +6,17 @@
 import { and, eq, sql } from "drizzle-orm";
 import { db } from "@/db/client";
 import { effectAttempts, realizationQualifications, technicalContracts } from "@/db/schema";
-import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
 import { StudioError } from "@/lib/http-errors";
 import { newId } from "@/lib/ids";
-import {
-  listRealizationEvidence,
-  readAuthorizedContract,
-  readRealizationHandoffReport,
-  readSdkOriginalReport,
-  readStudioQualification,
-  type D8EvidenceScope,
-} from "./d8-evidence-read";
 import { resolveStudioRestitutionAccess } from "./studio-qualification";

 export const REALIZATION_ANALYSIS_PREFIX = "REALIZATION_ANALYSIS:";

-export const REALIZATION_ANALYSIS_TOOL_INSTRUCTION = [
-  "Capacités de lecture disponibles pour cette tentative, sans ordre imposé :",
-  "- read_authorized_contract",
-  "- read_sdk_original_report",
-  "- read_realization_handoff_report",
-  "- read_studio_qualification",
-  "- list_realization_evidence identifie des pièces et ne consulte pas leur contenu",
-  "Le contenu d'un fichier Git se lit avec les capacités Git natives, au dépôt, au chemin et au commit choisis.",
-  "Une ressource absente de l'inventaire de la tentative peut rester consultable. Cette consultation ne l'inscrit pas comme production de la tentative.",
-  "Une pièce listée, une métadonnée de capture ou un fichier non ouvert n'est pas une source consultée.",
-  "Ne modifie ni le verdict Studio, ni Git, ni le contrat, ni la trajectoire.",
+/** Structured opinion contract for limitsJson — not an investigation checklist. */
+export const REALIZATION_ANALYSIS_REPLY_CONTRACT = [
+  "Répondre par un objet JSON (opinion, objective, summary, works, appreciation, gaps, impacts, recommendations, consultedRefs).",
+  "Une pièce seulement listée n'est pas une source consultée.",
+  "Ne revendiquer ni conformité, ni adoption, ni acceptation.",
 ].join("\n");

 export type RealizationOpinion = "favorable" | "reserved" | "unfavorable" | "indeterminate";
@@ -348,54 +333,6 @@ export function parseRealizationAnalysis(limitsJson: string | null | undefined):
   }
 }

-type CallableTool = {
-  name?: string;
-  execute?: (args: Record<string, unknown>) => Promise<unknown>;
-  invoke?: (context: unknown, input: string) => Promise<unknown>;
-};
-
-/** Provider substitute: the same D8 tools the model receives, then a bounded reply. */
-export async function executeRealizationToolPlan(input: {
-  tools: CallableTool[];
-  journal: { entries: SourceJournalLike[] };
-}): Promise<{ content: string; calls: number }> {
-  let calls = 0;
-  const call = async (name: string, args: Record<string, unknown>) => {
-    const tool = input.tools.find((item) => item.name === name);
-    if (!tool) return null;
-    calls += 1;
-    if (tool.invoke) return tool.invoke({}, JSON.stringify(args));
-    if (tool.execute) return tool.execute(args);
-    calls -= 1;
-    return null;
-  };
-  await call("list_realization_evidence", {});
-  await call("read_authorized_contract", {});
-  await call("read_sdk_original_report", {});
-  await call("read_realization_handoff_report", {});
-  await call("read_studio_qualification", {});
-  const override = process.env.SFIA_REALIZATION_ANALYSIS_REPLY?.trim();
-  if (override) return { content: override, calls };
-  const consultedRefs = input.journal.entries.filter(consulted).map((entry) => entry.ref);
-  return {
-    calls,
-    content: JSON.stringify({
-      opinion: consultedRefs.length > 0 ? "reserved" : "indeterminate",
-      objective: "Analyse de la réalisation persistée",
-      summary:
-        consultedRefs.length > 0
-          ? "Pièces accessibles consultées. Cet avis ne certifie ni la conformité ni l'adoption."
-          : "Aucune consultation établie.",
-      consultedRefs,
-      works: [],
-      appreciation: "Avis consultatif, non certifiant.",
-      gaps: [],
-      impacts: [],
-      recommendations: [],
-    }),
-  };
-}
-
 export function snapshotFromLimits(limits: string[]): string {
   const found = limits.find((item) => item.startsWith("STUDIO_SNAPSHOT:"));
   return found ? found.slice("STUDIO_SNAPSHOT:".length) : "";
@@ -409,35 +346,23 @@ export async function conductRealizationAnalysis(input: {
   qualificationId: string;
   contractFingerprint: string;
   replyText?: string | null;
+  journal?: SourceJournalLike[];
   provenance?: "NORA_COGNITIVE" | "NORA_SUBSTITUTE";
 }) {
-  const journal = createToolSourceJournal();
-  const scope: D8EvidenceScope = {
-    pilotId: input.pilotId,
-    projectId: input.projectId,
-    attemptId: input.attemptId,
-    budget: { remainingCalls: 16, remainingChars: 200_000 },
-    sourceJournal: journal,
-  };
-  await listRealizationEvidence(scope);
-  const contract = await readAuthorizedContract(scope);
-  const sdk = await readSdkOriginalReport(scope);
-  const handoff = await readRealizationHandoffReport(scope);
-  const qualification = await readStudioQualification(scope);
-  const readings = { contract, sdk, handoff, qualification, productions: [] as unknown[], journal: journal.entries.slice() };
+  const journal = input.journal ?? [];
   if (!input.replyText?.trim()) {
-    return { status: "unavailable" as const, analysis: null, readings };
+    return { status: "unavailable" as const, analysis: null, journal };
   }
   const interpreted = interpretRealizationReply({
     replyText: input.replyText,
-    journal: journal.entries,
+    journal,
     snapshotRef: input.snapshotRef,
     qualificationId: input.qualificationId,
     attemptId: input.attemptId,
     contractFingerprint: input.contractFingerprint,
-    provenance: input.provenance ?? "NORA_SUBSTITUTE",
+    provenance: input.provenance ?? "NORA_COGNITIVE",
   });
-  return { ...interpreted, readings };
+  return { ...interpreted, journal };
 }

 export async function analyzePersistedRealization(input: {
@@ -577,29 +502,48 @@ export async function analyzePersistedRealization(input: {
   if (!preparationId || !contractFingerprint) {
     return { attached: false, reason: "ANALYSIS_CONTEXT_ABSENT", analysis: null, mode: null };
   }
+  const {
+    resolveRealizationContinuityContext,
+    continuityContextSnippets,
+  } = await import("@/domains/conversation/realization-continuity-context");
+  const continuity = await resolveRealizationContinuityContext({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    attemptId: input.attemptId,
+    observedSnapshotRef: snapshotRef,
+    observedQualificationId: row.id,
+  });
+  const operationId = newId("op");
   const { runNoraCognitiveTurn } = await import("@/domains/conversation/run-nora-cognitive-turn");
   const reply = await runNoraCognitiveTurn({
     pilotId: input.pilotId,
     preparationId,
     projectId: input.projectId,
     forceNewWork: true,
-    objective: `Analyse de réalisation ${input.attemptId}`,
+    objective: `Avis consultatif sur la réalisation ${input.attemptId}`,
     userText: [
-      REALIZATION_ANALYSIS_TOOL_INSTRUCTION,
-      "Répondre par un objet JSON. Une pièce seulement listée n'est pas une source consultée.",
-      "Ne revendiquer ni conformité, ni adoption, ni acceptation.",
+      "Le Pilote demande un avis consultatif structuré sur cette réalisation.",
+      REALIZATION_ANALYSIS_REPLY_CONTRACT,
     ].join("\n"),
-    contextSnippets: [`attemptId=${input.attemptId}`, `snapshot=${snapshotRef}`],
+    contextSnippets: continuityContextSnippets(continuity),
     toolScope: {
       pilotId: input.pilotId,
       preparationId,
-      operationId: `d8-nora-${input.attemptId}`,
+      operationId,
       projectId: input.projectId,
       attemptId: input.attemptId,
+      snapshotRef: continuity.snapshotRef ?? snapshotRef,
     },
-    maxSegmentsThisInvocation: 1,
   });
-  const provenance = reply.mode === "openai-agents-sdk-live" ? "NORA_COGNITIVE" : "NORA_SUBSTITUTE";
+  if (reply.mode !== "openai-agents-sdk-live" || reply.status !== "COMPLETE" || !reply.content?.trim()) {
+    return {
+      attached: false,
+      reason: "COGNITIVE_PROVIDER_UNAVAILABLE",
+      analysis: null,
+      mode: reply.mode ?? null,
+    };
+  }
+  const provenance = "NORA_COGNITIVE" as const;
   const interpreted = interpretRealizationReply({
     replyText: reply.content ?? "",
     journal: reply.observedToolSources ?? [],
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/governed-chain.test.ts b/projects/sfia-studio-next/web/tests/continuous-integration/governed-chain.test.ts
index 954f61826..fb60cb747 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/governed-chain.test.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/governed-chain.test.ts
@@ -380,7 +380,7 @@ describe("governed realization chain", () => {
         projectId: seeded.projectId,
         attemptId: prepared.attemptId,
         preparationId: seeded.preparationId,
-        operationId: "d8-nora-ci",
+        operationId: "op-ci-analysis",
       },
     });
     expect(analysis.mode).not.toBe("openai-agents-sdk-live");
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/setup.ts b/projects/sfia-studio-next/web/tests/continuous-integration/setup.ts
index 16b61389a..6185d95f3 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/setup.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/setup.ts
@@ -10,7 +10,6 @@ for (const name of [
   "STUDIO_DEV_TEST_LOGIN",
   "SFIA_G_LIVE_API",
   "SFIA_G_WEB_PUBLIC",
-  "SFIA_REALIZATION_ANALYSIS_LIVE",
   "STUDIO_FORCE_NORA_FIXTURE",
   "STUDIO_NORA_SIMULATED_PROVIDER",
   "SFIA_WEB_SEARCH_ISOLATION_PROVEN",
diff --git a/projects/sfia-studio-next/web/tests/integration/studio-c2b-realization-analysis.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/studio-c2b-realization-analysis.pg.test.ts
index d3ab14aa7..532234d22 100644
--- a/projects/sfia-studio-next/web/tests/integration/studio-c2b-realization-analysis.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/studio-c2b-realization-analysis.pg.test.ts
@@ -28,7 +28,15 @@ import { GET as getAttempt } from "@/app/api/projects/[projectId]/realization/at
 import { GET as listAttempts } from "@/app/api/projects/[projectId]/realization/attempts/route";
 import { POST } from "@/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route";
 import { requireStudioSession } from "@/domains/identity/session";
-import { readAttemptWorkspaceFile } from "@/domains/proofs/d8-evidence-read";
+import {
+  listRealizationEvidence,
+  readAttemptWorkspaceFile,
+  readAuthorizedContract,
+  readRealizationHandoffReport,
+  readSdkOriginalReport,
+  readStudioQualification,
+} from "@/domains/proofs/d8-evidence-read";
+import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
 import { storeEvidenceCapture } from "@/domains/proofs/evidence-captures";
 import {
   attachValidatedRealizationAnalysis,
@@ -339,22 +347,28 @@ describe.skipIf(!hasDb)("C2B realization analysis", () => {
     const snapshot = (JSON.parse(qualification.limitsJson) as string[])
       .find((item) => item.startsWith("STUDIO_SNAPSHOT:"))!
       .slice("STUDIO_SNAPSHOT:".length);
-    const probed = await conductRealizationAnalysis({
+    const sourceJournal = createToolSourceJournal();
+    const evidenceScope = {
       pilotId,
       projectId,
       attemptId,
-      snapshotRef: snapshot,
-      qualificationId: qualId,
-      contractFingerprint: "fp-c2b",
-    });
-    const consulted = probed.readings.journal.filter((entry) => entry.coverage === "CONSULTED").map((entry) => entry.ref);
+      budget: { remainingCalls: 16, remainingChars: 200_000 },
+      sourceJournal,
+    };
+    await listRealizationEvidence(evidenceScope);
+    const contract = await readAuthorizedContract(evidenceScope);
+    const sdk = await readSdkOriginalReport(evidenceScope);
+    const handoff = await readRealizationHandoffReport(evidenceScope);
+    await readStudioQualification(evidenceScope);
+    const journal = sourceJournal.entries;
+    const consulted = journal.filter((entry) => entry.coverage === "CONSULTED").map((entry) => entry.ref);
     expect(consulted.some((ref) => ref.startsWith("technical-contract:"))).toBe(true);
     expect(consulted.some((ref) => ref.startsWith("sdk-report:"))).toBe(true);
     expect(consulted.some((ref) => ref.startsWith("handoff-report:"))).toBe(true);
     expect(consulted.some((ref) => ref.includes("read_held_production"))).toBe(false);
-    expect(probed.readings.sdk.content).toContain("annoncé PASS");
-    expect(probed.readings.handoff.content).toContain("annoncé PASS");
-    expect(probed.readings.contract.content).toContain("processWidget");
+    expect(String(sdk.content ?? sdk)).toContain("annoncé PASS");
+    expect(String(handoff.content ?? handoff)).toContain("annoncé PASS");
+    expect(String(contract.content ?? contract)).toContain("processWidget");
     const reply = {
       opinion: "reserved",
       objective: "Rendre le traitement explicite",
@@ -386,7 +400,8 @@ describe.skipIf(!hasDb)("C2B realization analysis", () => {
       qualificationId: qualId,
       contractFingerprint: "fp-c2b",
       replyText: JSON.stringify(reply),
-      provenance: "NORA_SUBSTITUTE",
+      journal,
+      provenance: "NORA_COGNITIVE",
     });
     expect(accepted.status).toBe("sourced");
     expect(accepted.analysis?.opinion).toBe("reserved");
@@ -398,7 +413,8 @@ describe.skipIf(!hasDb)("C2B realization analysis", () => {
       qualificationId: qualId,
       contractFingerprint: "fp-c2b",
       replyText: JSON.stringify({ ...reply, consultedRefs: [...consulted, "src/invented.ts"] }),
-      provenance: "NORA_SUBSTITUTE",
+      journal,
+      provenance: "NORA_COGNITIVE",
     });
     expect(invented.status).toBe("incomplete");
     expect(invented.analysis?.provenance).toBe("INCOMPLETE");
diff --git a/projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts
index 8d324c214..b219277cb 100644
--- a/projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts
@@ -10,6 +10,49 @@ import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
 vi.mock("@/domains/identity/session", () => ({
   requireStudioSession: vi.fn(),
 }));
+
+vi.mock("@/domains/conversation/run-nora-cognitive-turn", () => ({
+  runNoraCognitiveTurn: vi.fn(async () => {
+    const raw = process.env.SFIA_REALIZATION_ANALYSIS_REPLY?.trim();
+    if (!raw) {
+      return {
+        mode: "provider-offline",
+        status: "FAILED",
+        content: "",
+        observedToolSources: [],
+        policy: { policyVersion: "test", profileType: "TEST_BOUNDARY", profile: "simple", modelRequested: "test", effortRequested: "low", toolAllowlist: [], budgets: {}, reasonCodes: [] },
+        attempts: [],
+        toolCallsObserved: 0,
+        d4CharsReturned: 0,
+        qualification: { status: "UNAVAILABLE", goal: "" },
+        conductor: { workId: "", revision: 0, segmentsRun: 0, resumed: false, suspended: false, suspendReason: null, investigation: {}, production: { kind: "REPLY", status: "FAILED", parts: [] } },
+      };
+    }
+    let parsed: { consultedRefs?: string[] } = {};
+    try {
+      parsed = JSON.parse(raw) as { consultedRefs?: string[] };
+    } catch {
+      return { mode: "provider-offline", status: "FAILED", content: "", observedToolSources: [] };
+    }
+    const observedToolSources = (parsed.consultedRefs ?? []).map((ref) => ({
+      ref,
+      kind: "REPORT",
+      coverage: "CONSULTED",
+    }));
+    return {
+      mode: "openai-agents-sdk-live",
+      status: "COMPLETE",
+      content: raw,
+      observedToolSources,
+      policy: { policyVersion: "test", profileType: "TEST_BOUNDARY", profile: "simple", modelRequested: "test", effortRequested: "low", toolAllowlist: [], budgets: {}, reasonCodes: [] },
+      attempts: [{ attemptId: "nat_test", kind: "non_stream", outcome: "SUCCESS", providerContacted: "YES" }],
+      toolCallsObserved: observedToolSources.length,
+      d4CharsReturned: 0,
+      qualification: { status: "QUALIFIED", goal: "test" },
+      conductor: { workId: "wk_test", revision: 1, segmentsRun: 1, resumed: false, suspended: false, suspendReason: null, investigation: {}, production: { kind: "REPLY", status: "COMPLETE", parts: [] } },
+    };
+  }),
+}));
 import { config } from "dotenv";
 config({ path: ".env.local" });

@@ -247,6 +290,19 @@ async function collectedProduction(fileText: string) {
   return { attached, contract, attemptId: prepared.attemptId };
 }

+const defaultAnalysisReply = () =>
+  JSON.stringify({
+    opinion: "reserved",
+    objective: "Publier",
+    summary: "Pièces accessibles consultées. Cet avis ne certifie ni la conformité ni l'adoption.",
+    works: ["Ajout du traitement"],
+    appreciation: "Avis consultatif, non certifiant.",
+    gaps: [],
+    impacts: [],
+    recommendations: [],
+    consultedRefs: ["technical-contract:proof", "sdk-report:attempt", "handoff-report:handoff"],
+  });
+
 describe("realization analysis finalization", () => {
   beforeAll(() => {
     if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
@@ -257,7 +313,10 @@ describe("realization analysis finalization", () => {
     process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
     process.env.SFIA_CURSOR_WORKSPACE_ROOT = mkdtempSync(join(tmpdir(), "sfia-analysis-final-"));
     delete process.env.OPENAI_API_KEY;
-    delete process.env.SFIA_REALIZATION_ANALYSIS_LIVE;
+  });
+
+  beforeEach(() => {
+    process.env.SFIA_REALIZATION_ANALYSIS_REPLY = defaultAnalysisReply();
   });

   afterEach(() => {
@@ -320,7 +379,7 @@ describe("realization analysis finalization", () => {
       await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1)
     )[0]!;
     const analysis = parseRealizationAnalysis(stored.limitsJson);
-    expect(analysis?.provenance).toBe("NORA_SUBSTITUTE");
+    expect(analysis?.provenance).toBe("NORA_COGNITIVE");
     expect(analysis?.qualificationId).toBe(stored.id);
     expect(analysis?.consultedRefs.some((ref) => ref.includes("read_authorized_contract") || ref.startsWith("technical-contract:"))).toBe(true);
     expect(analysis?.consultedRefs.some((ref) => ref.includes("read_held_production"))).toBe(false);
@@ -330,7 +389,7 @@ describe("realization analysis finalization", () => {
       attemptId,
     });
     expect(explicit.reason).toBe("NORA_OPINION_ALREADY_ATTACHED");
-    expect(explicit.analysis?.provenance).toBe("NORA_SUBSTITUTE");
+    expect(explicit.analysis?.provenance).toBe("NORA_COGNITIVE");
     vi.mocked(requireStudioSession).mockResolvedValue({
       pilotId: attached.seeded.pilotId,
       sessionId: "analysis-final",
@@ -350,12 +409,12 @@ describe("realization analysis finalization", () => {
     );
     const body = await response.json();
     expect(response.status).toBe(200);
-    expect(body.noraAnalysisMarkdown).toContain("Analyse de substitution");
+    expect(body.noraAnalysisMarkdown).toContain("Avis consultatif Nora");
     const afterRoute = parseRealizationAnalysis(
       (await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1))[0]!
         .limitsJson,
     );
-    expect(afterRoute?.provenance).toBe("NORA_SUBSTITUTE");
+    expect(afterRoute?.provenance).toBe("NORA_COGNITIVE");
     expect(afterRoute?.qualificationId).toBe(analysis?.qualificationId);
   }, 60_000);

@@ -455,7 +514,7 @@ describe("realization analysis finalization", () => {
       (await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1))[0]!
         .limitsJson,
     );
-    expect(still?.provenance).toBe("NORA_SUBSTITUTE");
+    expect(still?.provenance).toBe("NORA_COGNITIVE");
     expect(still?.opinion).toBe("reserved");
   }, 60_000);

diff --git a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
index 4080a21d3..ca1fb583c 100644
--- a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
@@ -10,6 +10,7 @@ import {
   buildActivitySteps,
   compactActivitySummary,
   formatSourceActivitySummary,
+  sourceActivityHeadline,
   projectActivityLabel,
   activityReadStillApplies,
   interpretActivityHistoryPayload,
@@ -23,6 +24,18 @@ import {
 import { projectPublicActivityDetail } from "@/domains/conversation/activity-projection";

 describe("activity-labels functional completion", () => {
+  it("does not label a git-file consultation as read_held_production", () => {
+    const entry = {
+      kind: "REPORT",
+      coverage: "CONSULTED",
+      title: "read_held_production",
+      ref: "git-file:arepo_1:atlas/doc.md@abc123",
+      notes: "read_git_file — content consulted at exact commit",
+    };
+    expect(sourceActivityHeadline(entry)).toBe("read_git_file");
+    expect(formatSourceActivitySummary(entry)).toBe("read_git_file");
+  });
+
   it("contextualizes WEB discovery without claiming consultation", () => {
     expect(
       projectActivityLabel({

```
