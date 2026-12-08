# Review Pack FULL — complétion des preuves d'incorporation E1

Date : 2026-12-08 11:52 CET
Cycle : complétion du delivery de séparation des responsabilités.
Candidat : 496af8a3859a6c3b469c94054aa736fad8990ca5
Parent : f0b302d40c0c603d59603241fb4411295fbda716
Code de production : identique à f0b302d4. Arbre web/src 82ddfd23cc9eb1c755c4dec721d9f38783e04167.
Ce commit ajoute les deux preuves demandées et le diff de tests qui manquait au handoff précédent.

## 1. Git Truth

Branche feat/next-parallel-cognitive-delegation.
HEAD local = origine : 496af8a3859a6c3b469c94054aa736fad8990ca5.
Ascendant de 0b6dd1b9 et de 7d4e83af.
Main non modifiée : 48314eb3f66ce4df7d1b7736196da12d78991cce.
Arbre dépôt edfbeef460302fbf4fc4e18df281c491c6850d06.
Arbre web 8f3b6b1c46e82925bce7ccd8bff58a67e6971211.
Push fast-forward. Pas de rebase. Pas de PR.
État : seul .tmp-sfia-review/ est non versionné.

## 2. Preuve de restitution

Fichier : web/tests/integration/cognitive-restitution-ownership.pg.test.ts
Fonction réelle : cognitiveContinueFromFacts.
generateNoraReply est substitué. La persistance PostgreSQL et recordRestitutionResourceDelta sont réels.
2 tests PASS, 2026-12-08 11:49 CET.

Hors contexte durable. Usage 40/10. Compteur 1000/200 devient 1040/210. Le second appel, même génération, reste 1040/210.

Avec contexte durable. Le même usage 40/10 est connu. La fonction retourne sans écrire. Compteur inchangé 1000/200. Pas de note COGNITIVE_USAGE_UNRECONCILED. La mesure connue n'est pas transformée en consommation acquise par la restitution.

## 3. Preuve de rechargement du garde

Fichier : web/tests/integration/nora-restitution-resource-cas.pg.test.ts
Test : does not copy the SDK aggregate when durable settlement fails.
PASS, 2026-12-08 11:49 CET, avec les 16 autres tests du fichier non relancés dans cette invocation ciblée. Le fichier complet avait 17 PASS avant cet ajout. Cet ajout est inclus dans le PASS ciblé.

Après un règlement durable refusé sur une réponse 80/40 :

- observation COMMITTED, 80 tokens mesurés ;
- partialUnreconciled sur le garde de l'appel ;
- compteurs 1000/200 ;
- hold RESERVED, pas SETTLED ;
- l'agrégat n'est pas copié.

Un second tour de runNoraCognitiveTurn recharge le travail. Le generate reçoit workResources.emissionHolds. Le hold RESERVED y est présent. bindCognitiveResourceGuard, le même branchement que l'adaptateur, pose durableHoldsApplied et uncertainTokens supérieur à zéro. Le compteur reste 1000/200. Le hold reste RESERVED. L'agrégat du second tour n'est pas incorporé.

## 4. Runtime

URL http://127.0.0.1:3100
PID 53665
SHA 496af8a3859a6c3b469c94054aa736fad8990ca5
BUILD_ID jfC6HlKhMDP5ER0oPhEiD
Worktree /Users/morris/Projects/sfia-wt-next-dev-496af8a3/projects/sfia-studio-next/web
Boot : cursor=LIVE github=REAL lane=DEV startupHold=historical
Login 200 avec le BUILD_ID. Portfolio sans session 401.
Version 0.0.0-dev. Schéma 032. Pas de migration.
RECETTE inchangée : PID 985, port 3200, SHA 50c4bce322f8bdd7879dd504a0dc7873ce88ec4b.
Rollback conservé : 7d4e83af.

## 5. Verdict

READY FOR REVIEW — E1 RESOURCE OWNERSHIP CHECKPOINT

MORRIS E2 GO PENDING

Les deux manques du handoff précédent sont couverts : le diff de tests est ci-dessous, la restitution réelle est exécutée, le garde est rechargé depuis les holds persistés après un règlement refusé. Aucune anomalie n'est close. Aucun GO E2.

## 6. Diff des tests ajoutés depuis f0b302d4


```diff
diff --git a/projects/sfia-studio-next/web/tests/integration/cognitive-restitution-ownership.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/cognitive-restitution-ownership.pg.test.ts
new file mode 100644
index 00000000..faee5560
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/cognitive-restitution-ownership.pg.test.ts
@@ -0,0 +1,128 @@
+/**
+ * Restitution incorporation follows the call that actually ran.
+ * A durable context does not add the reply usage a second time.
+ * Without that context, the existing recorder adds it once.
+ */
+import { eq } from "drizzle-orm";
+import { beforeEach, describe, expect, it, vi } from "vitest";
+import { db } from "@/db/client";
+import { cognitiveWorks, pilots, preparations } from "@/db/schema";
+import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";
+import { newId } from "@/lib/ids";
+
+const generateNoraReply = vi.fn();
+
+vi.mock("@/domains/conversation/nora-adapter", async (importOriginal) => {
+  const actual = await importOriginal<typeof import("@/domains/conversation/nora-adapter")>();
+  return {
+    ...actual,
+    generateNoraReply: (...args: unknown[]) => generateNoraReply(...args),
+  };
+});
+
+import { cognitiveContinueFromFacts } from "@/domains/conversation/mission-continuity";
+
+const workResources = {
+  inputTokens: 1000,
+  outputTokens: 200,
+  segmentCalls: 1,
+};
+
+async function seed() {
+  const pilotId = newId("pilot");
+  await db.insert(pilots).values({
+    id: pilotId,
+    displayName: "Pilote restitution",
+    githubUserId: `gh-${pilotId}`,
+  });
+  const preparationId = newId("prep");
+  await db.insert(preparations).values({
+    id: preparationId,
+    ownerPilotId: pilotId,
+    status: "OPEN",
+    creationRevision: 1,
+  });
+  const workId = newId("cgw");
+  await db.insert(cognitiveWorks).values({
+    id: workId,
+    ownerPilotId: pilotId,
+    preparationId,
+    status: "SUSPENDED",
+    revision: 4,
+    objective: "restitution",
+    expectedOutcome: "compte",
+    stateJson: JSON.stringify(createEmptyInvestigation("restitution")),
+    resourcesJson: JSON.stringify({ segmentCalls: 1, inputTokens: 1000, outputTokens: 200 }),
+    productionJson: JSON.stringify({ kind: "NONE", status: "IDLE", parts: [] }),
+  });
+  return { pilotId, workId };
+}
+
+async function tokens(workId: string) {
+  const row = (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId)))[0]!;
+  return JSON.parse(row.resourcesJson) as { inputTokens: number; outputTokens: number };
+}
+
+describe("restitution ownership", () => {
+  beforeEach(() => {
+    generateNoraReply.mockReset();
+  });
+
+  it("adds a non-durable restitution once and ignores the same generation", async () => {
+    const { pilotId, workId } = await seed();
+    generateNoraReply.mockResolvedValue({
+      content: "restitution",
+      status: "COMPLETE",
+      generationId: "gen_restitute_once",
+      mode: "openai-agents-sdk-live",
+      usage: { inputTokens: 40, outputTokens: 10 },
+    });
+    await cognitiveContinueFromFacts({
+      userText: "restitue",
+      factsBlock: "fait",
+      contextSnippets: [],
+      cognitiveWorkId: workId,
+      workResources,
+      usageIdentity: { ownerPilotId: pilotId },
+    });
+    const once = await tokens(workId);
+    expect(once.inputTokens).toBe(1040);
+    expect(once.outputTokens).toBe(210);
+    await cognitiveContinueFromFacts({
+      userText: "restitue",
+      factsBlock: "fait",
+      contextSnippets: [],
+      cognitiveWorkId: workId,
+      workResources,
+      usageIdentity: { ownerPilotId: pilotId },
+    });
+    const twice = await tokens(workId);
+    expect(twice.inputTokens).toBe(1040);
+    expect(twice.outputTokens).toBe(210);
+  });
+
+  it("does not add known reply usage when the restitution has a durable context", async () => {
+    const { pilotId, workId } = await seed();
+    generateNoraReply.mockResolvedValue({
+      content: "restitution",
+      status: "COMPLETE",
+      generationId: "gen_restitute_durable",
+      mode: "openai-agents-sdk-live",
+      usage: { inputTokens: 40, outputTokens: 10 },
+    });
+    const result = await cognitiveContinueFromFacts({
+      userText: "restitue",
+      factsBlock: "fait",
+      contextSnippets: [],
+      cognitiveWorkId: workId,
+      workResources,
+      usageIdentity: { ownerPilotId: pilotId },
+      durableEmission: { pilotId, workId, ownerToken: "owner-a" },
+    });
+    expect(result.usage?.inputTokens).toBe(40);
+    expect(String(result.streamingNotes ?? "")).not.toContain("COGNITIVE_USAGE_UNRECONCILED");
+    const after = await tokens(workId);
+    expect(after.inputTokens).toBe(1000);
+    expect(after.outputTokens).toBe(200);
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts
index e50cacf8..bb188c5a 100644
--- a/projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts
@@ -1531,6 +1531,38 @@ describe("cognitive usage has one incorporator", () => {
     expect(failed.resources.emissionHolds?.some((hold) => hold.phase === "RESERVED")).toBe(true);
     expect(failed.resources.emissionHolds?.some((hold) => hold.phase === "SETTLED")).toBe(false);

+    let reloadedEngagement = 0;
+    await runNoraCognitiveTurn({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      workId: seeded.workId,
+      userText: "garde recharge",
+      contextSnippets: [],
+      maxSegmentsThisInvocation: 1,
+      generateReply: async (call) => {
+        const holds = call.workResources?.emissionHolds ?? [];
+        const reserved = holds.find((hold) => hold.phase === "RESERVED");
+        expect(reserved?.reservedInput).toBeGreaterThan(0);
+        await runWithProviderEmissionStoreAsync(async () => {
+          bindCognitiveResourceGuard({
+            inputTokens: call.workResources?.inputTokens ?? 0,
+            outputTokens: call.workResources?.outputTokens ?? 0,
+            segmentCalls: call.workResources?.segmentCalls ?? 0,
+            emissionHolds: holds,
+          });
+          const guard = currentCognitiveResourceGuard();
+          expect(guard?.durableHoldsApplied).toBe(true);
+          reloadedEngagement = guard?.uncertainTokens ?? 0;
+        });
+        return scriptedReply({ content: "garde-rechargee", inputTokens: 80, outputTokens: 40 });
+      },
+    });
+    expect(reloadedEngagement).toBeGreaterThan(0);
+    const afterReload = await resourcesOf(seeded.workId);
+    expect(afterReload.resources.inputTokens).toBe(1000);
+    expect(afterReload.resources.outputTokens).toBe(200);
+    expect(afterReload.resources.emissionHolds?.some((hold) => hold.phase === "RESERVED")).toBe(true);
+
     const missing = await seedWork();
     await db
       .update(cognitiveWorks)
```

## 7. Diff de production inchangé dans ce commit

Il est celui de f0b302d4, parent 0b6dd1b9. Le code de production n'a pas bougé entre f0b302d4 et 496af8a3.


```diff
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
index 2d5d03f7..dd090bb2 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
@@ -11,6 +11,7 @@ import {
 import {
   accumulateResources,
   checkpointCognitiveWork,
+  durableUnsettledTokens,
   evaluateGlobalResourceEnvelope,
   getCognitiveWork,
   heartbeatCognitiveWork,
@@ -198,6 +199,7 @@ export async function runCognitiveConductor(
   let qualificationSourceRevision: number | null = null;
   let revision = work.revision;
   let resources: CognitiveResources = { ...work.resources };
+  let uncheckpointedRemainder = { inputTokens: 0, outputTokens: 0 };
   let production: CognitiveProductionState = { ...work.production };
   let investigation = evaluateContractReadiness(
     neutralizeSyntheticTechnicalQuestions(work.state),
@@ -400,12 +402,33 @@ export async function runCognitiveConductor(
     });
     segmentsRun += 1;

-    resources = accumulateResources(resources, {
-      ...segment.resourcesDelta,
+    const tokenRemainder = {
+      inputTokens: Math.max(0, segment.resourcesDelta?.inputTokens ?? 0),
+      outputTokens: Math.max(0, segment.resourcesDelta?.outputTokens ?? 0),
+    };
+    uncheckpointedRemainder = tokenRemainder;
+    const persistedNow = await getCognitiveWork({
+      pilotId: input.pilotId,
+      workId: work.id,
+    });
+    const { inputTokens: remainderInput, outputTokens: remainderOutput, ...metadataDelta } =
+      segment.resourcesDelta ?? {};
+    void remainderInput;
+    void remainderOutput;
+    resources = accumulateResources(persistedNow.resources, {
+      ...metadataDelta,
       segmentCalls: 1,
       durationMs: Date.now() - started,
     });
-    const afterSegment = evaluateGlobalResourceEnvelope(resources, process.env, {
+    const envelopeView = {
+      ...resources,
+      inputTokens:
+        (persistedNow.resources.inputTokens ?? 0) +
+        tokenRemainder.inputTokens +
+        durableUnsettledTokens(persistedNow.resources),
+      outputTokens: (persistedNow.resources.outputTokens ?? 0) + tokenRemainder.outputTokens,
+    };
+    const afterSegment = evaluateGlobalResourceEnvelope(envelopeView, process.env, {
       reserveForRestitution: 12_000,
       projectedNextSegmentTokens: 0,
     });
@@ -468,6 +491,7 @@ export async function runCognitiveConductor(
           : "SEGMENT_COMPLETE",
       state: investigation,
       resources,
+      tokenRemainder,
       production,
       status: resourceSuspend ? "SUSPENDED" : "RUNNING",
       interruptCause: resourceSuspend ? suspendReason : null,
@@ -478,6 +502,7 @@ export async function runCognitiveConductor(
     });
     revision = work.revision;
     resources = work.resources;
+    uncheckpointedRemainder = { inputTokens: 0, outputTokens: 0 };

     // RB-15/22 — segment progress as métier activity (not raw SDK dump).
     if (input.conversationId && input.turnCommandId) {
@@ -653,6 +678,7 @@ export async function runCognitiveConductor(
       cause: "TECHNICAL_FAILURE_RESOURCES",
       state: work.state,
       resources,
+      tokenRemainder: uncheckpointedRemainder,
       production: work.production,
       status: "RUNNING",
       interruptCause: restored.interruptCause,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
index b746cc11..af894a95 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
@@ -359,6 +359,11 @@ export async function checkpointCognitiveWork(input: {
   cause: string;
   state: InvestigationState;
   resources?: CognitiveResources;
+  /**
+   * Tokens that no durable frontier settlement owns.
+   * Default zero. A copy of the persisted counters is not a delta.
+   */
+  tokenRemainder?: { inputTokens?: number | null; outputTokens?: number | null } | null;
   production?: CognitiveProductionState;
   status?: CognitiveWorkStatus;
   interruptCause?: string | null;
@@ -447,7 +452,11 @@ export async function checkpointCognitiveWork(input: {
       current.resourcesJson,
       emptyResources(),
     );
-    const resources = mergeCheckpointResources(storedResources, input.resources);
+    const resources = mergeCheckpointResources(
+      storedResources,
+      input.resources,
+      input.tokenRemainder,
+    );
     const production =
       input.production ??
       parseJson<CognitiveProductionState>(current.productionJson, emptyProduction());
@@ -1180,34 +1189,42 @@ function holdEngagedTokens(hold: DurableEmissionHold): number {
 }

 /**
- * Persisted counters are the consumptions already incorporated.
- * The proposed total is the conductor cumulative for this segment, including
- * provider usage. Only the surplus over the persisted total is new.
- * Historical holds are not subtracted and are not added again.
+ * Persisted counters already include frontier settlements.
+ * Only an explicit remainder is added. Historical holds are not subtracted.
+ * Proposed token totals are not a second cumulative to merge.
  */
 export function mergeCheckpointResources(
   stored: CognitiveResources,
   proposed?: CognitiveResources,
+  remainder?: { inputTokens?: number | null; outputTokens?: number | null } | null,
 ): CognitiveResources {
-  if (!proposed) return stored;
+  if (!proposed && !remainder) return stored;
   const byId = new Map<string, DurableEmissionHold>();
-  for (const hold of proposed.emissionHolds ?? []) byId.set(hold.emissionId, hold);
+  for (const hold of proposed?.emissionHolds ?? []) byId.set(hold.emissionId, hold);
   for (const hold of stored.emissionHolds ?? []) byId.set(hold.emissionId, hold);
+  const inputTokens =
+    remainder != null
+      ? (stored.inputTokens ?? 0) + Math.max(0, remainder.inputTokens ?? 0)
+      : Math.max(stored.inputTokens ?? 0, proposed?.inputTokens ?? stored.inputTokens ?? 0);
+  const outputTokens =
+    remainder != null
+      ? (stored.outputTokens ?? 0) + Math.max(0, remainder.outputTokens ?? 0)
+      : Math.max(stored.outputTokens ?? 0, proposed?.outputTokens ?? stored.outputTokens ?? 0);
   return {
-    ...proposed,
-    inputTokens: Math.max(stored.inputTokens ?? 0, proposed.inputTokens ?? 0),
-    outputTokens: Math.max(stored.outputTokens ?? 0, proposed.outputTokens ?? 0),
-    cacheTokens: Math.max(stored.cacheTokens ?? 0, proposed.cacheTokens ?? 0),
-    reasoningTokens: Math.max(stored.reasoningTokens ?? 0, proposed.reasoningTokens ?? 0),
-    segmentCalls: Math.max(stored.segmentCalls ?? 0, proposed.segmentCalls ?? 0),
+    ...(proposed ?? stored),
+    inputTokens,
+    outputTokens,
+    cacheTokens: Math.max(stored.cacheTokens ?? 0, proposed?.cacheTokens ?? 0),
+    reasoningTokens: Math.max(stored.reasoningTokens ?? 0, proposed?.reasoningTokens ?? 0),
+    segmentCalls: Math.max(stored.segmentCalls ?? 0, proposed?.segmentCalls ?? 0),
     usageReconciliation: mergeUsageReconciliation(
       stored.usageReconciliation,
-      proposed.usageReconciliation,
+      proposed?.usageReconciliation,
     ),
     accountedRestitutionGenerations: [
       ...new Set([
         ...(stored.accountedRestitutionGenerations ?? []),
-        ...(proposed.accountedRestitutionGenerations ?? []),
+        ...(proposed?.accountedRestitutionGenerations ?? []),
       ]),
     ],
     emissionHolds: [...byId.values()],
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index 58c06e18..aa2d176b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -185,6 +185,36 @@ export function carryUnconsumedProbeResources(input: {
   };
 }

+/**
+ * Tokens the conductor may still add.
+ * A reply launched with durableEmission is incorporated by the frontier, not here.
+ * A probe that never had that context stays in the remainder, once.
+ */
+export function segmentTokenRemainder(input: {
+  replyUsesDurableIncorporation: boolean;
+  replyInputTokens: number | null;
+  replyOutputTokens: number | null;
+  probeAddedInputTokens: number;
+  probeAddedOutputTokens: number;
+}): { inputTokens: number | null; outputTokens: number | null } {
+  const probeIn = Math.max(0, input.probeAddedInputTokens);
+  const probeOut = Math.max(0, input.probeAddedOutputTokens);
+  if (input.replyUsesDurableIncorporation) {
+    return {
+      inputTokens: probeIn > 0 ? probeIn : null,
+      outputTokens: probeOut > 0 ? probeOut : null,
+    };
+  }
+  const replyIn = input.replyInputTokens ?? 0;
+  const replyOut = input.replyOutputTokens ?? 0;
+  return {
+    inputTokens:
+      input.replyInputTokens == null && probeIn === 0 ? null : replyIn + probeIn,
+    outputTokens:
+      input.replyOutputTokens == null && probeOut === 0 ? null : replyOut + probeOut,
+  };
+}
+
 /**
  * C18 — merge determining questions from structured qualification only.
  * Never invent ANSWERED from user prose or absence of clarifications[].
@@ -1846,6 +1876,7 @@ export async function runNoraCognitiveTurn(
           },
         };
       }
+      let replyUsesDurableIncorporation = false;
       let probeCarry = carryUnconsumedProbeResources({
         workInputTokens: work.resources.inputTokens ?? 0,
         workOutputTokens: work.resources.outputTokens ?? 0,
@@ -1940,13 +1971,17 @@ export async function runNoraCognitiveTurn(
               usageReconciliationFlags(work.resources).partialUnreconciled,
             emissionHolds: work.resources.emissionHolds,
           },
-          durableEmission: work.ownerToken
-            ? {
-                pilotId: input.pilotId,
-                workId: work.id,
-                ownerToken: work.ownerToken,
-              }
-            : null,
+          durableEmission: (() => {
+            const context = work.ownerToken
+              ? {
+                  pilotId: input.pilotId,
+                  workId: work.id,
+                  ownerToken: work.ownerToken,
+                }
+              : null;
+            replyUsesDurableIncorporation = context != null;
+            return context;
+          })(),
           continuityStudio: buildStudioContinuityFromWork(
             work,
             {
@@ -2061,6 +2096,13 @@ export async function runNoraCognitiveTurn(
       // segment inside the conductor.
       const continueWork = false;
       const usage = usageFromReply(reply);
+      const remainder = segmentTokenRemainder({
+        replyUsesDurableIncorporation,
+        replyInputTokens: usage.inputTokens,
+        replyOutputTokens: usage.outputTokens,
+        probeAddedInputTokens: probeCarry.addedInputTokens,
+        probeAddedOutputTokens: probeCarry.addedOutputTokens,
+      });
       const production = documentProductionFromReply(
         work,
         reply,
@@ -2077,14 +2119,8 @@ export async function runNoraCognitiveTurn(
         technicalFailure,
         technicalBoundary,
         resourcesDelta: {
-          inputTokens:
-            usage.inputTokens == null && probeCarry.addedInputTokens === 0
-              ? null
-              : (usage.inputTokens ?? 0) + probeCarry.addedInputTokens,
-          outputTokens:
-            usage.outputTokens == null && probeCarry.addedOutputTokens === 0
-              ? null
-              : (usage.outputTokens ?? 0) + probeCarry.addedOutputTokens,
+          inputTokens: remainder.inputTokens,
+          outputTokens: remainder.outputTokens,
           reasoningTokens: usage.reasoningTokens,
           // cachedInputTokens in limits only — do not double-count in token budget
           cacheTokens: usage.cachedInputTokens,
@@ -2099,11 +2135,13 @@ export async function runNoraCognitiveTurn(
             : undefined,
           usageReconciliation: probeCarry.unknownUnreconciled
             ? "UNRECONCILED"
-            : nextUsageReconciliation(
-                undefined,
-                usage.inputTokens,
-                usage.outputTokens,
-              ),
+            : replyUsesDurableIncorporation
+              ? undefined
+              : nextUsageReconciliation(
+                  undefined,
+                  usage.inputTokens,
+                  usage.outputTokens,
+                ),
           limits: [
             ...(probeCarry.unknownUnreconciled || probeCarry.partialUnreconciled
               ? ["COGNITIVE_USAGE_UNRECONCILED"]
```
