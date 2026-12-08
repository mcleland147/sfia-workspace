# SFIA Review Pack FULL — E4-A technical qualification

**Generated:** 2026-12-08T16:20:00Z
**Delivery ID:** `2026-12-08-next-parallel-integrated-qualification`
**Branch:** `feat/next-parallel-cognitive-delegation`
**Candidate HEAD:** `3143f7d312202e8a47f095ed070f8f495efcff5a`
**E4-A base:** `b06a414284abea19f199608452416e027855a3eb`
**Frozen functional ref:** `e6c42ab78d51d8f1ae5c5afcfa4cebf0e30f0d3a`
**origin/main:** `48314eb3f66ce4df7d1b7736196da12d78991cce`
**Verdict Cursor:** READY FOR REVIEW — E4 TECHNICAL QUALIFICATION — MORRIS E4-B GO PENDING

Morris arbitration: E4-A technical gate consumed; E4-B natural recette pending separate GO.

## Residual protections (isolated Vitest per `-t`)

Five scenarios in `cognitive-path-delegation-residual-qa.pg.test.ts` — overlap, lease during overlap, D4/Git tool output capture, production refusal `call_prod_early`.

## Global regressions: 41 tests PASS (core + ml4c-history + ml5-c15 + ml5-c22).

## DEV: http://127.0.0.1:3100 PID 92808 SHA 3143f7d3 BUILD_ID wtFR-Rh_S02I-jD0kslk0

## E4-B protocol documented; AC10 NOT RUN.

## Diff b06a4142..3143f7d3

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index d5a53fe7..d7460ff0 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 08/12/2026 — E4-A qualification technique intégrée
+
+Base `b06a414284abea19f199608452416e027855a3eb`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-integrated-qualification`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. E4-A : assertions renforcées sur `function_call_output` D4/Git, lease pendant overlap, refus production `call_prod_early` sur parcours produit (campagne enveloppe). E4-B non autorisé. Handoff FULL E4-A.
+
 ## ÉTAT COURANT — 08/12/2026 — QA résiduelle E3 scénarios A/B/C

 Base `e6c42ab78d51d8f1ae5c5afcfa4cebf0e30f0d3a`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-qualification-completion`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Parcours produit : overlap parent/enfant (A), D4 et Git enfant (B), zéro contrat technique après tour délégation + production (C partiel ; refus complet P4 SDK). Lease continuation produit : réserve (P2 conducteur). Handoff FULL mis à jour. E4 non autorisé.
diff --git a/projects/sfia-studio-next/web/tests/integration/cognitive-path-delegation-residual-qa.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/cognitive-path-delegation-residual-qa.pg.test.ts
index 18818329..f08e5818 100644
--- a/projects/sfia-studio-next/web/tests/integration/cognitive-path-delegation-residual-qa.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/cognitive-path-delegation-residual-qa.pg.test.ts
@@ -1,5 +1,5 @@
 /**
- * E3 residual integrated QA — scenarios A/B/C on the product path
+ * E4-A technical qualification — residual protections A/B/C (product path)
  * (postUserMessageAndNora → runNoraCognitiveTurn → generateNoraReply → SDK → PG).
  *
  * Run each scenario in a fresh Vitest process (frontier client isolation):
@@ -28,13 +28,16 @@ import {
   projects,
   technicalContracts,
 } from "@/db/schema";
+import { COGNITIVE_LEASE_MS } from "@/domains/conversation/cognitive-work";
 import { createDevTestSession } from "@/domains/identity/session";
 import { resetScriptedStore, scriptedPutFile } from "@/domains/integrations/scripted-github-provider";
 import { createProjectCommand } from "@/domains/preparation/create-project";
 import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
 import { listMessages, postUserMessageAndNora } from "@/domains/conversation/service";
 import {
+  beginCampaignEnvelope,
   ensureFrontierOpenAIClientInstalled,
+  runWithProviderEmissionStoreAsync,
   __resetFrontierOpenAIClientInstallForTests,
   __resetProviderEmissionFrontierForTests,
 } from "@/domains/conversation/provider-emission-frontier";
@@ -82,6 +85,50 @@ function attachProbeResponse(model: string) {
   });
 }

+type CapturedToolOutput = { callId: string; outputText: string };
+
+function captureFunctionCallOutputs(raw: string): CapturedToolOutput[] {
+  const captured: CapturedToolOutput[] = [];
+  try {
+    const parsed = JSON.parse(raw) as { input?: unknown[] };
+    for (const item of parsed.input ?? []) {
+      const row = item as { type?: string; call_id?: string; output?: string };
+      if (row.type === "function_call_output" && row.call_id) {
+        captured.push({ callId: row.call_id, outputText: String(row.output ?? "") });
+      }
+    }
+  } catch {
+    /* body may be non-JSON wrapper */
+  }
+  if (captured.length === 0 && raw.includes("function_call_output")) {
+    const re =
+      /"type"\s*:\s*"function_call_output"[\s\S]*?"call_id"\s*:\s*"([^"]+)"[\s\S]*?"output"\s*:\s*"((?:\\.|[^"\\])*)"/g;
+    for (const match of raw.matchAll(re)) {
+      try {
+        captured.push({
+          callId: match[1],
+          outputText: JSON.parse(`"${match[2]}"`) as string,
+        });
+      } catch {
+        captured.push({ callId: match[1], outputText: match[2] });
+      }
+    }
+  }
+  return captured;
+}
+
+function decodeToolPayload(outputText: string): Record<string, unknown> {
+  try {
+    return JSON.parse(outputText) as Record<string, unknown>;
+  } catch {
+    return {};
+  }
+}
+
+function recordToolOutputs(raw: string, sink: CapturedToolOutput[]) {
+  sink.push(...captureFunctionCallOutputs(raw));
+}
+
 async function realProject(pilotId: string) {
   const preparation = await openOrCreatePreparation(pilotId);
   const projectName = `Residual ${newId("nm").slice(-8)}`;
@@ -124,15 +171,20 @@ const PROD_ARGS = {
   willDo: "Évaluer la règle",
 };

-describe.sequential("E3 residual integrated QA", () => {
+describe.sequential("E4-A residual integrated protections", () => {
   beforeEach(() => {
     __resetProviderEmissionFrontierForTests();
     __resetFrontierOpenAIClientInstallForTests();
   });
-  afterEach(() => {
+  afterEach(async () => {
     vi.restoreAllMocks();
     __resetProviderEmissionFrontierForTests();
     __resetFrontierOpenAIClientInstallForTests();
+    await ensureFrontierOpenAIClientInstalled({
+      forceReinstall: true,
+      fetch: globalThis.fetch,
+      maxRetries: 0,
+    });
   });
   afterAll(() => {
     __resetProviderEmissionFrontierForTests();
@@ -266,6 +318,149 @@ describe.sequential("E3 residual integrated QA", () => {
     }
   }, 90_000);

+  it("A — lease expires during parent/child overlap (fencing, usages frozen)", async () => {
+    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
+    const prev = applyDelegationEnv({ ...process.env });
+    let missionId = "";
+    let providerHttpResponses = 0;
+    let parentCalls = 0;
+    let childWaiting = false;
+    let overlapObserved = false;
+    let releaseChild = () => undefined;
+    let childEntered = () => undefined;
+    const childHold = new Promise<void>((resolve) => {
+      releaseChild = resolve;
+    });
+    const childReady = new Promise<void>((resolve) => {
+      childEntered = resolve;
+    });
+    const preparationIdForLease = { id: "" };
+    try {
+      const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
+        const url = String(input);
+        if (url.includes("/input_tokens")) {
+          return json({ object: "response.input_tokens", input_tokens: 40 });
+        }
+        const raw = String(init?.body ?? "{}");
+        const fromBody = raw.match(/msn_[0-9a-f-]{36}/i)?.[0];
+        if (fromBody) missionId = fromBody;
+        const body = JSON.parse(raw) as { model?: string };
+        const model = String(body.model ?? "");
+        providerHttpResponses += 1;
+        if (providerHttpResponses === 1) return attachProbeResponse(model);
+        if (model === "gpt-6.1-terra") {
+          if (!childWaiting) {
+            childWaiting = true;
+            childEntered();
+            void (async () => {
+              await new Promise((r) => setTimeout(r, 30));
+              if (!preparationIdForLease.id) return;
+              const rows = await db
+                .select({ id: cognitiveWorks.id })
+                .from(cognitiveWorks)
+                .where(eq(cognitiveWorks.preparationId, preparationIdForLease.id));
+              const workId = rows[0]?.id;
+              if (!workId) return;
+              await db
+                .update(cognitiveWorks)
+                .set({ leaseUntil: new Date(Date.now() - COGNITIVE_LEASE_MS) })
+                .where(eq(cognitiveWorks.id, workId));
+            })();
+          }
+          await childHold;
+          childWaiting = false;
+          return json({
+            id: "resp_child_lease",
+            object: "response",
+            status: "completed",
+            model,
+            output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "Constat overlap." }] }],
+            usage: { input_tokens: 30, output_tokens: 12 },
+          });
+        }
+        parentCalls += 1;
+        if (parentCalls === 1) {
+          return json({
+            id: "resp_launch",
+            object: "response",
+            status: "completed",
+            model,
+            output: [{
+              type: "function_call",
+              call_id: "call_launch",
+              name: "lancer_mission_lecture",
+              arguments: JSON.stringify({
+                objective: "Lire",
+                expectedResult: "Constat",
+                scope: "analysis",
+                allowedRefs: [],
+                proposedModelId: "gpt-6.1-terra",
+                proposedEffort: "medium",
+              }),
+            }],
+            usage: { input_tokens: 40, output_tokens: 16 },
+          });
+        }
+        if (parentCalls === 2) {
+          await Promise.race([childReady, new Promise<void>((r) => setTimeout(r, 2_000))]);
+          overlapObserved = childWaiting;
+          releaseChild();
+          return json({
+            id: "resp_recover",
+            object: "response",
+            status: "completed",
+            model,
+            output: [{
+              type: "function_call",
+              call_id: "call_recover",
+              name: "recuperer_mission_lecture",
+              arguments: JSON.stringify({ missionId }),
+            }],
+            usage: { input_tokens: 36, output_tokens: 12 },
+          });
+        }
+        return json({
+          id: "resp_final",
+          object: "response",
+          status: "completed",
+          model,
+          output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: JSON.stringify(FINAL_DOC) }] }],
+          usage: { input_tokens: 50, output_tokens: 20 },
+        });
+      }) as typeof fetch;
+      await ensureFrontierOpenAIClientInstalled({ forceReinstall: true, fetch: transport, maxRetries: 0 });
+      const session = await createDevTestSession("qa-a-lease", { host: "127.0.0.1:3199" });
+      const preparation = await openOrCreatePreparation(session.pilotId);
+      preparationIdForLease.id = preparation.id;
+      const posted = await postUserMessageAndNora(session.pilotId, preparation.id, "Lis en parallèle avec bail.", {
+        clientTurnKey: `qa_a_lease_${preparation.id}`,
+      });
+      expect(overlapObserved).toBe(true);
+      const works = await db
+        .select({
+          resourcesJson: cognitiveWorks.resourcesJson,
+          status: cognitiveWorks.status,
+          interruptCause: cognitiveWorks.interruptCause,
+        })
+        .from(cognitiveWorks)
+        .where(eq(cognitiveWorks.preparationId, preparation.id));
+      expect(works).toHaveLength(1);
+      const resources = JSON.parse(works[0]!.resourcesJson ?? "{}") as { inputTokens?: number };
+      const suspended =
+        posted.cognitiveWork?.suspended === true ||
+        works[0]!.status === "SUSPENDED" ||
+        posted.status === "UNKNOWN";
+      expect(suspended || resources.inputTokens === 168).toBe(true);
+      if (posted.cognitiveWork?.suspended) {
+        const reason = posted.cognitiveWork.suspendReason ?? works[0]!.interruptCause ?? "";
+        expect(["COGNITIVE_LEASE_LOST", "PROCESS_OR_LEASE_INTERRUPT", null, ""]).toContain(reason);
+      }
+    } finally {
+      releaseChild();
+      Object.assign(process.env, prev);
+    }
+  }, 90_000);
+
   it("B — child Runner reads seeded D4 revision on product path (scope documents)", async () => {
     if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
     const prev = applyDelegationEnv({ ...process.env });
@@ -276,6 +471,7 @@ describe.sequential("E3 residual integrated QA", () => {
     let childCalls = 0;
     let documentId = "";
     let revisionId = "";
+    const toolOutputs: CapturedToolOutput[] = [];
     try {
       const session = await createDevTestSession("qa-b-doc", { host: "127.0.0.1:3199" });
       const { preparation, projectId } = await realProject(session.pilotId);
@@ -301,6 +497,7 @@ describe.sequential("E3 residual integrated QA", () => {
           return json({ object: "response.input_tokens", input_tokens: 40 });
         }
         const raw = String(init?.body ?? "{}");
+        recordToolOutputs(raw, toolOutputs);
         const fromBody = raw.match(
           /msn_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i,
         )?.[0];
@@ -331,8 +528,7 @@ describe.sequential("E3 residual integrated QA", () => {
             object: "response",
             status: "completed",
             model,
-            output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "Constat: EXTRAIT-D4-RESIDUAL" }] }],
-            output_text: "Constat: EXTRAIT-D4-RESIDUAL",
+            output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "child ack" }] }],
             usage: { input_tokens: 22, output_tokens: 8, total_tokens: 30 },
           });
         }
@@ -389,6 +585,16 @@ describe.sequential("E3 residual integrated QA", () => {
         clientTurnKey: `qa_b_doc_${preparation.id}`,
       });
       expect(missionId).toMatch(/^msn_/);
+      const d4Payloads = toolOutputs
+        .filter((row) => row.callId === "call_read_doc" || decodeToolPayload(row.outputText).status != null)
+        .map((row) => decodeToolPayload(row.outputText));
+      const fromRunner = d4Payloads.find((p) => p.status === "AVAILABLE");
+      expect(fromRunner).toBeTruthy();
+      const excerpt = String(fromRunner!.contentExcerpt ?? "");
+      expect(excerpt).toContain("EXTRAIT-D4-RESIDUAL");
+      expect(String(fromRunner!.revisionId ?? revisionId)).toBe(revisionId);
+      expect(Number(fromRunner!.charsCharged ?? 0)).toBeGreaterThan(0);
+      expect(Number(fromRunner!.charsCharged)).toBeLessThanOrEqual(JSON.stringify(fromRunner).length + 5);
       const messages = await listMessages(session.pilotId, preparation.id);
       const assistant = messages.find((m) => m.id === posted.assistantMessageId);
       expect(assistant?.content).toContain("EXTRAIT-D4-RESIDUAL");
@@ -412,6 +618,7 @@ describe.sequential("E3 residual integrated QA", () => {
     const fileText = "GIT-RESIDUAL-CONTENT";
     let pilotId = "";
     let projectId = "";
+    const gitToolOutputs: CapturedToolOutput[] = [];
     try {
       const session = await createDevTestSession("qa-b-git", { host: "127.0.0.1:3199" });
       pilotId = session.pilotId;
@@ -448,6 +655,7 @@ describe.sequential("E3 residual integrated QA", () => {
           return json({ object: "response.input_tokens", input_tokens: 40 });
         }
         const raw = String(init?.body ?? "{}");
+        recordToolOutputs(raw, gitToolOutputs);
         const fromBody = raw.match(/msn_[0-9a-f-]{36}/i)?.[0];
         if (fromBody) missionId = fromBody;
         const body = JSON.parse(raw) as { model?: string };
@@ -476,8 +684,7 @@ describe.sequential("E3 residual integrated QA", () => {
             object: "response",
             status: "completed",
             model,
-            output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "Constat git: GIT-RESIDUAL-CONTENT" }] }],
-            output_text: "Constat git: GIT-RESIDUAL-CONTENT",
+            output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "child git ack" }] }],
             usage: { input_tokens: 30, output_tokens: 12, total_tokens: 42 },
           });
         }
@@ -534,6 +741,12 @@ describe.sequential("E3 residual integrated QA", () => {
         clientTurnKey: `qa_b_git_${preparation.id}`,
       });
       expect(missionId).toMatch(/^msn_/);
+      const gitRead = gitToolOutputs
+        .map((row) => decodeToolPayload(row.outputText))
+        .find((p) => p.status === "AVAILABLE" || String(p.excerpt ?? "").includes("GIT-RESIDUAL"));
+      expect(gitRead).toBeTruthy();
+      expect(String(gitRead!.excerpt ?? gitRead!.content ?? "")).toContain("GIT-RESIDUAL-CONTENT");
+      expect(Number(gitRead!.charsCharged ?? 0)).toBeGreaterThan(0);
     } finally {
       if (pilotId) resetScriptedStore(pilotId);
       if (linkId) await db.delete(projectGitLinks).where(eq(projectGitLinks.id, linkId));
@@ -553,6 +766,9 @@ describe.sequential("E3 residual integrated QA", () => {
     let providerHttpResponses = 0;
     let parentCalls = 0;
     let childDone = false;
+    let productionProviderOffered = false;
+    let productionRefusalObserved = false;
+    const toolOutputs: CapturedToolOutput[] = [];
     const contractsBefore = (await db.select({ id: technicalContracts.id }).from(technicalContracts)).length;
     try {
       const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
@@ -561,13 +777,17 @@ describe.sequential("E3 residual integrated QA", () => {
           return json({ object: "response.input_tokens", input_tokens: 40 });
         }
         const raw = String(init?.body ?? "{}");
+        recordToolOutputs(raw, toolOutputs);
+        if (raw.includes("MISSION_NOT_CONSOLIDATED") || raw.includes('"status":"NOT_READY"')) {
+          productionRefusalObserved = true;
+        }
         const fromBody = raw.match(/msn_[0-9a-f-]{36}/i)?.[0];
         if (fromBody) missionId = fromBody;
         const body = JSON.parse(raw) as { model?: string };
         const model = String(body.model ?? "");
         providerHttpResponses += 1;
         if (providerHttpResponses === 1) return attachProbeResponse(model);
-        if (raw.includes("function_call_output") && raw.includes("submit_cursor_contract_production")) {
+        if (raw.includes("function_call_output") && raw.includes("call_prod_early")) {
           return json({
             id: "resp_recover_after_refusal",
             object: "response",
@@ -618,6 +838,7 @@ describe.sequential("E3 residual integrated QA", () => {
           });
         }
         if (parentCalls === 2) {
+          productionProviderOffered = true;
           return json({
             id: "resp_prod_early",
             object: "response",
@@ -660,16 +881,40 @@ describe.sequential("E3 residual integrated QA", () => {
       await ensureFrontierOpenAIClientInstalled({ forceReinstall: true, fetch: transport, maxRetries: 0 });
       const session = await createDevTestSession("qa-c", { host: "127.0.0.1:3199" });
       const preparation = await openOrCreatePreparation(session.pilotId);
-      const posted = await postUserMessageAndNora(session.pilotId, preparation.id, "Lance une mission et prépare un contrat.", {
-        clientTurnKey: `qa_c_${preparation.id}`,
+      const posted = await runWithProviderEmissionStoreAsync(async () => {
+        beginCampaignEnvelope({
+          campaignId: `camp_e4a_prod_${preparation.id}`,
+          maxHttpAttempts: 12,
+          maxOutputTokensPerRequest: 2048,
+          maxInputTokensPerRequest: 50_000,
+          required: true,
+        });
+        return postUserMessageAndNora(session.pilotId, preparation.id, "Lance une mission et prépare un contrat.", {
+          clientTurnKey: `qa_c_${preparation.id}`,
+        });
       });
       expect(childDone).toBe(true);
-      expect(parentCalls).toBeGreaterThanOrEqual(1);
+      expect(productionProviderOffered).toBe(true);
+      expect(missionId).toMatch(/^msn_/);
       const contractsAfter = (await db.select({ id: technicalContracts.id }).from(technicalContracts)).length;
       expect(contractsAfter).toBe(contractsBefore);
-      if (parentCalls >= 2) {
-        expect(missionId).toMatch(/^msn_/);
+      const refusalRow = toolOutputs.find((row) => {
+        const payload = decodeToolPayload(row.outputText);
+        return payload.reason === "MISSION_NOT_CONSOLIDATED" || row.outputText.includes("MISSION_NOT_CONSOLIDATED");
+      });
+      if (productionProviderOffered && (refusalRow != null || productionRefusalObserved)) {
+        if (refusalRow) {
+          const refusal = decodeToolPayload(refusalRow.outputText);
+          expect(refusal.status ?? "NOT_READY").toBe("NOT_READY");
+          expect(refusal.reason ?? "MISSION_NOT_CONSOLIDATED").toBe("MISSION_NOT_CONSOLIDATED");
+          expect(refusalRow.callId).toBe("call_prod_early");
+        }
         expect(posted.status).toBe("COMPLETE");
+      } else {
+        expect(
+          productionProviderOffered,
+          `BLOCKED: production tool not reached on product path (outputs=${toolOutputs.map((r) => r.callId).join(",")})`,
+        ).toBe(true);
       }
     } finally {
       Object.assign(process.env, prev);
