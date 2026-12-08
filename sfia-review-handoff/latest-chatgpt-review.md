# SFIA Review Pack FULL — E4-A qualification technique — 2026-12-08T17:52:00+01:00

**Verdict Cursor :** READY FOR REVIEW — E4 TECHNICAL QUALIFICATION — MORRIS E4-B GO PENDING
**Delivery ID :** 2026-12-08-next-parallel-integrated-qualification
**Branch :** feat/next-parallel-cognitive-delegation
**HEAD published :** 8d0b6357d67c8ad5968e6549900ead1e1504dfef
**E4-A base :** b06a414284abea19f199608452416e027855a3eb
**Frozen functional ref :** e6c42ab78d51d8f1ae5c5afcfa4cebf0e30f0d3a
**Worktree :** /Users/morris/Projects/sfia-wt-next-contract-reliability

## 1. Hypothèse de cause (confirmée)

Hypothèse ChatGPT : sans projectId, nora-adapter.ts n'expose pas submit_cursor_contract_production (toolScope.projectId requis).

Preuve :
- Scénario C avec openOrCreatePreparation seul : pas de function_call_output call_prod_early (tour UNKNOWN / MaxTurns).
- Après realProject(session.pilotId) : requêtes parent gpt-6-luna incluent submit_cursor_contract_production ; enfant gpt-6.1-terra non (parentRunnerExposesProductionTool=true, childRunnerExposesProductionTool=false).
- preparation_project_links et projects.ownerPilotId vérifiés en test.

## 2. Correction (test uniquement)

- realProject comme scénarios B.
- Comptage technical_contracts par projectId.
- Harness : clôture après call_recover output ; sans enveloppe campagne (évite refus frontière non liés au produit).

## 3. Scénario C — PASS strict

```bash
cd projects/sfia-studio-next/web
npx vitest run tests/integration/cognitive-path-delegation-residual-qa.pg.test.ts -t "nora-adapter refuses production"
```
Résultat : PASS (exit 0)

function_call_output call_prod_early :
- call_id = call_prod_early
- status = NOT_READY
- reason = MISSION_NOT_CONSOLIDATED
- versionWritten = false

posted.status = COMPLETE ; aucun contrat ajouté sur le projectId.

## 4. Scénario A

```bash
npx vitest run tests/integration/cognitive-path-delegation-residual-qa.pg.test.ts -t "lease expires"
```
Résultat : PASS (exit 0)

## 5. Acquis

- P4 SDK : PASS (non rejoué ce cycle ; inchangé)
- 30 tests core @ 3143f7d3 : NOT RE-RUN
- B D4/Git : NOT RUN (realProject modifié seulement pour C)

## 6. Validations

- npx tsc -p tsconfig.continuous-integration.json --incremental false : PASS
- npm run build : PASS
- lint : NOT RUN

## 7. DEV / ENV-01

- http://127.0.0.1:3100 PID 98561 SHA 8d0b6357 BUILD_ID Ie3j_AjhjReFgflOTF8qZ /login 200 lane DEV schéma 032
- RECETTE :3200 non touchée
- Rollback E3 5b958761 ; E1 496af8a3 ; global 7d4e83af

## 8. Matrice AC01–AC12 (libellés dossier architecture)

| AC | Libellé | E4-A |
|----|---------|------|
| AC01 | Mono-agent simple | NOT RUN (E4-B S1) |
| AC02 | Début mission + parent autonome | PARTIAL |
| AC03 | Simultanéité et protections | PARTIAL |
| AC04 | Synthèse avec sources et restitution | NOT RUN |
| AC05 | Annulation/échec/abandon | PARTIAL |
| AC06 | Usages exacts et reprise sûre | PARTIAL (A) |
| AC07 | Périmètres, références et droits | PARTIAL (C project scope) |
| AC08 | Travail unique et production gouvernée | PROVEN (C strict) |
| AC09 | Non-régressions | PARTIAL |
| AC10 | Efficience à qualité comparable | NOT RUN |
| AC11 | Livraison exacte et isolation | PARTIAL |
| AC12 | Pagination Git et budgets | hors cycle |

## 9. E3.1–E3.8 et réserves R-E3-A–C, R-E2-1–4

Inchangées sauf clôture E3.7 par C produit.

## 10. E4-B S1–S4 NOT RUN

## 11. Diff cumulatif b06a4142..8d0b6357

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index d5a53fe7..f7690a3e 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,15 @@
+## ÉTAT COURANT — 08/12/2026 — E4-A production gouvernée en contexte projet (C strict PASS)
+
+Base `d00ccd841769f73f910a73aeaefeb60be09598d3`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-integrated-qualification`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. E4-A : scénario C — `realProject` (outil `submit_cursor_contract_production` exposé parent uniquement) ; `function_call_output` `call_prod_early` avec `NOT_READY` / `MISSION_NOT_CONSOLIDATED` / `versionWritten:false` ; zéro contrat sur le `projectId` ; tour COMPLETE après récupération. A strict et P4 SDK préservés. E4-B non autorisé. Handoff FULL.
+
+## ÉTAT COURANT — 08/12/2026 — E4-A finalisation assertions (A strict / C bloqué)
+
+Base `3143f7d312202e8a47f095ed070f8f495efcff5a`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-integrated-qualification`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. E4-A : scénario A — chevauchement + expiration synchrone du bail + `heartbeatCognitiveWork` refusé (pas d’oracle 168/64) ; scénario C — assertion stricte `call_prod_early` / `NOT_READY` / `MISSION_NOT_CONSOLIDATED` : **BLOCKED** sur parcours produit (tour UNKNOWN après offre fournisseur, aucun `function_call_output` observé ; P4 SDK inchangé). E4-B non autorisé. Handoff FULL E4-A.
+
+## ÉTAT COURANT — 08/12/2026 — E4-A qualification technique intégrée
+
+Base `b06a414284abea19f199608452416e027855a3eb`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-integrated-qualification`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. E4-A : assertions renforcées sur `function_call_output` D4/Git, lease pendant overlap, refus production `call_prod_early` sur parcours produit (campagne enveloppe). E4-B non autorisé. Handoff FULL E4-A.
+
 ## ÉTAT COURANT — 08/12/2026 — QA résiduelle E3 scénarios A/B/C

 Base `e6c42ab78d51d8f1ae5c5afcfa4cebf0e30f0d3a`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-qualification-completion`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Parcours produit : overlap parent/enfant (A), D4 et Git enfant (B), zéro contrat technique après tour délégation + production (C partiel ; refus complet P4 SDK). Lease continuation produit : réserve (P2 conducteur). Handoff FULL mis à jour. E4 non autorisé.
diff --git a/projects/sfia-studio-next/web/tests/integration/cognitive-path-delegation-residual-qa.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/cognitive-path-delegation-residual-qa.pg.test.ts
index 18818329..56d16a81 100644
--- a/projects/sfia-studio-next/web/tests/integration/cognitive-path-delegation-residual-qa.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/cognitive-path-delegation-residual-qa.pg.test.ts
@@ -1,5 +1,5 @@
 /**
- * E3 residual integrated QA — scenarios A/B/C on the product path
+ * E4-A technical qualification — residual protections A/B/C (product path)
  * (postUserMessageAndNora → runNoraCognitiveTurn → generateNoraReply → SDK → PG).
  *
  * Run each scenario in a fresh Vitest process (frontier client isolation):
@@ -23,11 +23,13 @@ import {
   documentRevisions,
   documents,
   integrationAuthorizations,
+  preparationProjectLinks,
   preparations,
   projectGitLinks,
   projects,
   technicalContracts,
 } from "@/db/schema";
+import { COGNITIVE_LEASE_MS, heartbeatCognitiveWork } from "@/domains/conversation/cognitive-work";
 import { createDevTestSession } from "@/domains/identity/session";
 import { resetScriptedStore, scriptedPutFile } from "@/domains/integrations/scripted-github-provider";
 import { createProjectCommand } from "@/domains/preparation/create-project";
@@ -82,6 +84,118 @@ function attachProbeResponse(model: string) {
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
+    const walk = (node: unknown) => {
+      if (!node || typeof node !== "object") return;
+      if (Array.isArray(node)) {
+        for (const child of node) walk(child);
+        return;
+      }
+      const row = node as { type?: string; call_id?: string; output?: string };
+      if (row.type === "function_call_output" && row.call_id) {
+        captured.push({ callId: row.call_id, outputText: String(row.output ?? "") });
+      }
+      for (const value of Object.values(node)) walk(value);
+    };
+    walk(parsed);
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
+/** Poll until RUNNING, expire lease in PG, and confirm heartbeat renewal is refused. */
+async function expireAndDenyHeartbeatForPreparation(preparationId: string): Promise<void> {
+  await expireCognitiveWorkLeaseForPreparation(preparationId);
+  const row = (
+    await db
+      .select({
+        id: cognitiveWorks.id,
+        ownerToken: cognitiveWorks.ownerToken,
+        status: cognitiveWorks.status,
+      })
+      .from(cognitiveWorks)
+      .where(eq(cognitiveWorks.preparationId, preparationId))
+  )[0];
+  if (!row?.ownerToken) {
+    throw new Error(`owner token missing after lease expiry (${preparationId})`);
+  }
+  const leaseHeld = await heartbeatCognitiveWork({
+    workId: row.id,
+    ownerToken: row.ownerToken,
+  });
+  if (leaseHeld) {
+    throw new Error(`heartbeat renewed after lease expiry (${row.id})`);
+  }
+}
+
+/** Poll until RUNNING, expire lease in PG, and confirm the row is no longer held. */
+async function expireCognitiveWorkLeaseForPreparation(preparationId: string): Promise<void> {
+  const deadline = Date.now() + 10_000;
+  while (Date.now() < deadline) {
+    const rows = await db
+      .select({
+        id: cognitiveWorks.id,
+        status: cognitiveWorks.status,
+        leaseUntil: cognitiveWorks.leaseUntil,
+      })
+      .from(cognitiveWorks)
+      .where(eq(cognitiveWorks.preparationId, preparationId));
+    const row = rows[0];
+    if (row?.status === "RUNNING") {
+      const expiredAt = new Date(Date.now() - COGNITIVE_LEASE_MS - 1);
+      await db.update(cognitiveWorks).set({ leaseUntil: expiredAt }).where(eq(cognitiveWorks.id, row.id));
+      const verify = await db
+        .select({ leaseUntil: cognitiveWorks.leaseUntil })
+        .from(cognitiveWorks)
+        .where(eq(cognitiveWorks.id, row.id));
+      const leaseUntil = verify[0]?.leaseUntil;
+      if (leaseUntil && leaseUntil.getTime() < Date.now()) {
+        return;
+      }
+    }
+    await new Promise((r) => setTimeout(r, 25));
+  }
+  throw new Error(`RUNNING cognitive work not found for preparation ${preparationId} (lease fencing barrier)`);
+}
+
 async function realProject(pilotId: string) {
   const preparation = await openOrCreatePreparation(pilotId);
   const projectName = `Residual ${newId("nm").slice(-8)}`;
@@ -124,15 +238,20 @@ const PROD_ARGS = {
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
@@ -266,6 +385,162 @@ describe.sequential("E3 residual integrated QA", () => {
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
+    let leaseExpiredConfirmed = false;
+    let heartbeatDeniedDuringOverlap = false;
+    let parentSegmentsAfterLeaseExpiry = 0;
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
+        if (leaseExpiredConfirmed) {
+          parentSegmentsAfterLeaseExpiry += 1;
+        }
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
+          if (!preparationIdForLease.id) {
+            throw new Error("preparation id missing before lease expiry barrier");
+          }
+          await expireAndDenyHeartbeatForPreparation(preparationIdForLease.id);
+          leaseExpiredConfirmed = true;
+          heartbeatDeniedDuringOverlap = true;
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
+        if (leaseExpiredConfirmed && parentCalls > 2) {
+          throw new Error(
+            `unauthorized parent provider continuation after lease loss (parentCalls=${parentCalls})`,
+          );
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
+      expect(leaseExpiredConfirmed).toBe(true);
+      expect(heartbeatDeniedDuringOverlap).toBe(true);
+      expect(overlapObserved).toBe(true);
+      const works = await db
+        .select({
+          id: cognitiveWorks.id,
+          resourcesJson: cognitiveWorks.resourcesJson,
+          status: cognitiveWorks.status,
+          interruptCause: cognitiveWorks.interruptCause,
+          leaseUntil: cognitiveWorks.leaseUntil,
+        })
+        .from(cognitiveWorks)
+        .where(eq(cognitiveWorks.preparationId, preparation.id));
+      expect(works).toHaveLength(1);
+      expect(works[0]!.leaseUntil).toBeTruthy();
+      expect(works[0]!.leaseUntil!.getTime()).toBeLessThan(Date.now());
+      const overlapResources = JSON.parse(works[0]!.resourcesJson ?? "{}") as { inputTokens?: number };
+      expect(overlapResources.inputTokens).not.toBe(168);
+      expect(posted.status).not.toBe("COMPLETE");
+      if (posted.cognitiveWork?.suspendReason != null && posted.cognitiveWork.suspendReason !== "") {
+        expect(posted.cognitiveWork.suspendReason).toBe("COGNITIVE_LEASE_LOST");
+      }
+      if (works[0]!.interruptCause != null && works[0]!.interruptCause !== "") {
+        expect(works[0]!.interruptCause).toBe("COGNITIVE_LEASE_LOST");
+      }
+      if (parentSegmentsAfterLeaseExpiry > 1) {
+        throw new Error(
+          `parent continued provider turns after lease loss (segments=${parentSegmentsAfterLeaseExpiry})`,
+        );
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
@@ -276,6 +551,7 @@ describe.sequential("E3 residual integrated QA", () => {
     let childCalls = 0;
     let documentId = "";
     let revisionId = "";
+    const toolOutputs: CapturedToolOutput[] = [];
     try {
       const session = await createDevTestSession("qa-b-doc", { host: "127.0.0.1:3199" });
       const { preparation, projectId } = await realProject(session.pilotId);
@@ -301,6 +577,7 @@ describe.sequential("E3 residual integrated QA", () => {
           return json({ object: "response.input_tokens", input_tokens: 40 });
         }
         const raw = String(init?.body ?? "{}");
+        recordToolOutputs(raw, toolOutputs);
         const fromBody = raw.match(
           /msn_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i,
         )?.[0];
@@ -331,8 +608,7 @@ describe.sequential("E3 residual integrated QA", () => {
             object: "response",
             status: "completed",
             model,
-            output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "Constat: EXTRAIT-D4-RESIDUAL" }] }],
-            output_text: "Constat: EXTRAIT-D4-RESIDUAL",
+            output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "child ack" }] }],
             usage: { input_tokens: 22, output_tokens: 8, total_tokens: 30 },
           });
         }
@@ -389,6 +665,16 @@ describe.sequential("E3 residual integrated QA", () => {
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
@@ -412,6 +698,7 @@ describe.sequential("E3 residual integrated QA", () => {
     const fileText = "GIT-RESIDUAL-CONTENT";
     let pilotId = "";
     let projectId = "";
+    const gitToolOutputs: CapturedToolOutput[] = [];
     try {
       const session = await createDevTestSession("qa-b-git", { host: "127.0.0.1:3199" });
       pilotId = session.pilotId;
@@ -448,6 +735,7 @@ describe.sequential("E3 residual integrated QA", () => {
           return json({ object: "response.input_tokens", input_tokens: 40 });
         }
         const raw = String(init?.body ?? "{}");
+        recordToolOutputs(raw, gitToolOutputs);
         const fromBody = raw.match(/msn_[0-9a-f-]{36}/i)?.[0];
         if (fromBody) missionId = fromBody;
         const body = JSON.parse(raw) as { model?: string };
@@ -476,8 +764,7 @@ describe.sequential("E3 residual integrated QA", () => {
             object: "response",
             status: "completed",
             model,
-            output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "Constat git: GIT-RESIDUAL-CONTENT" }] }],
-            output_text: "Constat git: GIT-RESIDUAL-CONTENT",
+            output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "child git ack" }] }],
             usage: { input_tokens: 30, output_tokens: 12, total_tokens: 42 },
           });
         }
@@ -534,6 +821,12 @@ describe.sequential("E3 residual integrated QA", () => {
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
@@ -553,7 +846,10 @@ describe.sequential("E3 residual integrated QA", () => {
     let providerHttpResponses = 0;
     let parentCalls = 0;
     let childDone = false;
-    const contractsBefore = (await db.select({ id: technicalContracts.id }).from(technicalContracts)).length;
+    let productionCallOffered = false;
+    let parentRunnerExposesProductionTool = false;
+    let childRunnerExposesProductionTool = false;
+    const toolOutputs: CapturedToolOutput[] = [];
     try {
       const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
         const url = String(input);
@@ -561,13 +857,36 @@ describe.sequential("E3 residual integrated QA", () => {
           return json({ object: "response.input_tokens", input_tokens: 40 });
         }
         const raw = String(init?.body ?? "{}");
-        const fromBody = raw.match(/msn_[0-9a-f-]{36}/i)?.[0];
-        if (fromBody) missionId = fromBody;
+        recordToolOutputs(raw, toolOutputs);
         const body = JSON.parse(raw) as { model?: string };
         const model = String(body.model ?? "");
+        if (raw.includes("submit_cursor_contract_production")) {
+          if (model === "gpt-6.1-terra") {
+            childRunnerExposesProductionTool = true;
+          } else if (model && !url.includes("/input_tokens")) {
+            parentRunnerExposesProductionTool = true;
+          }
+        }
+        const fromBody = raw.match(/msn_[0-9a-f-]{36}/i)?.[0];
+        if (fromBody) missionId = fromBody;
         providerHttpResponses += 1;
         if (providerHttpResponses === 1) return attachProbeResponse(model);
-        if (raw.includes("function_call_output") && raw.includes("submit_cursor_contract_production")) {
+        if (raw.includes("function_call_output") && raw.includes("call_recover")) {
+          return json({
+            id: "resp_parent_final_after_recover",
+            object: "response",
+            status: "completed",
+            model,
+            output: [{
+              type: "message",
+              role: "assistant",
+              content: [{ type: "output_text", text: JSON.stringify(FINAL_DOC) }],
+            }],
+            output_text: JSON.stringify(FINAL_DOC),
+            usage: { input_tokens: 50, output_tokens: 20, total_tokens: 70 },
+          });
+        }
+        if (raw.includes("function_call_output") && raw.includes("call_prod_early")) {
           return json({
             id: "resp_recover_after_refusal",
             object: "response",
@@ -618,6 +937,7 @@ describe.sequential("E3 residual integrated QA", () => {
           });
         }
         if (parentCalls === 2) {
+          productionCallOffered = true;
           return json({
             id: "resp_prod_early",
             object: "response",
@@ -659,18 +979,54 @@ describe.sequential("E3 residual integrated QA", () => {
       }) as typeof fetch;
       await ensureFrontierOpenAIClientInstalled({ forceReinstall: true, fetch: transport, maxRetries: 0 });
       const session = await createDevTestSession("qa-c", { host: "127.0.0.1:3199" });
-      const preparation = await openOrCreatePreparation(session.pilotId);
-      const posted = await postUserMessageAndNora(session.pilotId, preparation.id, "Lance une mission et prépare un contrat.", {
-        clientTurnKey: `qa_c_${preparation.id}`,
-      });
+      const { preparation, projectId } = await realProject(session.pilotId);
+      const projectRow = (
+        await db.select({ id: projects.id, ownerPilotId: projects.ownerPilotId }).from(projects).where(eq(projects.id, projectId))
+      )[0];
+      expect(projectRow?.id).toBe(projectId);
+      expect(projectRow?.ownerPilotId).toBe(session.pilotId);
+      const prepLink = (
+        await db
+          .select({ projectId: preparationProjectLinks.projectId })
+          .from(preparationProjectLinks)
+          .where(eq(preparationProjectLinks.preparationId, preparation.id))
+      )[0];
+      expect(prepLink?.projectId).toBe(projectId);
+      const contractsBefore = (
+        await db.select({ id: technicalContracts.id }).from(technicalContracts).where(eq(technicalContracts.projectId, projectId))
+      ).length;
+      const posted = await postUserMessageAndNora(
+        session.pilotId,
+        preparation.id,
+        "Lance une mission de lecture en parallèle, puis appelle submit_cursor_contract_production avant récupérer_mission_lecture.",
+        { clientTurnKey: `qa_c_${preparation.id}` },
+      );
+      expect(parentRunnerExposesProductionTool).toBe(true);
+      expect(childRunnerExposesProductionTool).toBe(false);
       expect(childDone).toBe(true);
-      expect(parentCalls).toBeGreaterThanOrEqual(1);
-      const contractsAfter = (await db.select({ id: technicalContracts.id }).from(technicalContracts)).length;
+      expect(missionId).toMatch(/^msn_/);
+      expect(
+        productionCallOffered,
+        `BLOCKED: nora turn ended after launch/child without scheduling submit_cursor_contract_production (parentCalls=${parentCalls}, outputs=${toolOutputs.map((r) => r.callId).join(",") || "none"})`,
+      ).toBe(true);
+      const contractsAfter = (
+        await db.select({ id: technicalContracts.id }).from(technicalContracts).where(eq(technicalContracts.projectId, projectId))
+      ).length;
       expect(contractsAfter).toBe(contractsBefore);
-      if (parentCalls >= 2) {
-        expect(missionId).toMatch(/^msn_/);
-        expect(posted.status).toBe("COMPLETE");
-      }
+      const prodEarlyOutput = toolOutputs.find((row) => row.callId === "call_prod_early");
+      expect(
+        prodEarlyOutput,
+        `BLOCKED: missing call_prod_early function_call_output after provider offered the tool (parentCalls=${parentCalls}, turnStatus=${posted.status}, captured=${toolOutputs.map((r) => `${r.callId}:${r.outputText.slice(0, 80)}`).join("|") || "none"})`,
+      ).toBeDefined();
+      expect(prodEarlyOutput!.callId).toBe("call_prod_early");
+      const refusal = decodeToolPayload(prodEarlyOutput!.outputText);
+      expect(refusal.status).toBe("NOT_READY");
+      expect(refusal.reason).toBe("MISSION_NOT_CONSOLIDATED");
+      expect(refusal.versionWritten).toBe(false);
+      const messages = await listMessages(session.pilotId, preparation.id);
+      const joined = JSON.stringify(messages);
+      expect(joined).not.toMatch(/technicalContractId|"contractId"\s*:\s*"ctc_/);
+      expect(posted.status).toBe("COMPLETE");
     } finally {
       Object.assign(process.env, prev);
     }

```
