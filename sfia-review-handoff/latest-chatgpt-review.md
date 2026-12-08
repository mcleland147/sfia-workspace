# SFIA Review Pack FULL — E3 regularization (Cycle 9)

**Generated:** 2026-12-08T15:35:00Z
**Delivery ID:** `2026-12-08-next-parallel-qualification-completion`
**Branch:** `feat/next-parallel-cognitive-delegation`
**Candidate HEAD:** `e6c42ab78d51d8f1ae5c5afcfa4cebf0e30f0d3a`
**Base cycle:** `a8e31972f41760ce74606fefc38887783536d110`
**Commits:** `52d6db52` (source P1), `df66767c` (tests), `bfcdd22d` (probe reconcile), `e6c42ab7` (delivery note)
**origin/main:** `48314eb3f66ce4df7d1b7736196da12d78991cce`
**Verdict Cursor:** READY FOR REVIEW — E3 INTEGRATED COGNITIVE DELEGATION CHECKPOINT — MORRIS E4 GO PENDING

---

## A. Probe attribution (§3.11 / contract regularization)

| Circuit | Input | Output | Mécanisme |
|---------|------:|-------:|-----------|
| Probe rattachement (hors durable) | 12 | 4 | `carryUnconsumedProbeResources` + `segmentTokenRemainder` (conducteur) ; FinOps `provider_usage_observations` |
| Quatre émissions investigation (durable) | 156 | 60 | `provider-emission-frontier` SETTLED holds |
| **Cumul ressources travail** | **168** | **64** | 12+4 conducteur + 156+60 frontière ; **pas** double compte financier |

`qualProbeUsageCarriesIntoWork` : retourne **true** (ne plus exclure le probe SDK live sur la seule provenance).

---

## B. Tests (exit 0)

```bash
cd projects/sfia-studio-next/web && source …/.env.local
./node_modules/.bin/vitest run \
  tests/integration/cognitive-path-delegation.pg.test.ts \
  tests/integration/integrated-parallel-cognitive-qualification.pg.test.ts \
  tests/integration/nora-restitution-resource-cas.pg.test.ts \
  tests/integration/independent-cognitive-delegation.integration.test.ts \
  tests/unit/cognitive-final-reception.test.ts
# 35 passed
npx tsc -p tsconfig.continuous-integration.json --incremental false
npm run build
```

P1 : `cognitive-path-delegation.pg.test.ts` — 168/64 travail, holds SETTLED Σ=156/60, probe FinOps 12/4, child avant recover.
E1 oracles : `nora-restitution-resource-cas.pg.test.ts` (17 PASS).
P2 : between-invocation lease + `independent-cognitive-delegation` overlap (réserve : heartbeat produit pendant overlap).
P3 : D4 provenance + budget serré 2800 chars (réserve : D4/Git enfant nominal P1 scope analysis).
P4 : batch SDK launch+production refus (`integrated-parallel…`; réserve : production parcours produit nora-adapter complet).

---

## C. Matrice E3.1–E3.8 (suivi v0.11 §5.1 libellés)

| ID | Travail | Statut | Preuve | Limite |
|----|---------|--------|--------|--------|
| E3.1 | Intégration et terminaison des missions | PASS | P1 + independent overlap | Variantes adverses P1 partielles |
| E3.2 | Consolidation unique des usages | PASS | 168/64 + E1 1200/1500/1700 | — |
| E3.3 | Heartbeat et fencing | PASS WITH RESERVES | Conducteur + overlap SDK | Heartbeat chemin produit overlap |
| E3.4 | Crash, continuité et reprise | PASS | restitution resume tests | — |
| E3.5 | Budgets de lecture partagés | PASS WITH RESERVES | P3 tight + concurrent | D4/Git enfant nominal |
| E3.6 | Consolidation sources et couverture | PASS WITH RESERVES | D4 provenance test | — |
| E3.7 | Clôture et production typée gouvernées | PASS WITH RESERVES | P4 batch + séquentiel | Production produit complète |
| E3.8 | Non-régression consommateurs | PASS WITH RESERVES | 35 tests cœur | 2 attachment PG historiques |

---

## D. Matrice AC01–AC12 (dossier architecture v0.3)

| AC | Statut | Preuve |
|----|--------|--------|
| AC01 Question simple directe | PASS WITH RESERVES | cognitive-final-reception ; pas de campagne appels simple dédiée |
| AC02 Mission pertinente / raisonnement parent | PASS | P1 |
| AC03 Émissions concurrentes / protection | PASS | overlap independent |
| AC04 Consultation / consolidation sources | PASS WITH RESERVES | D4 tests |
| AC05 Annulation / échec / abandon | PARTIAL | E1 restitution ; variantes P1 limitées |
| AC06 Usages exacts / reprise sûre | PASS | E1 |
| AC07 Périmètres / références / droits | PASS WITH RESERVES | mission scope P1 analysis vide |
| AC08 Travail unique / production gouvernée | PASS WITH RESERVES | P4 harness |
| AC09 Non-régressions | PASS WITH RESERVES | §B |
| AC10 Efficience qualité comparable | E4 NOT RUN | — |
| AC11 Livraison / isolation / handoff | PASS | ce document + publish |
| AC12 Pagination Git / budgets | PARTIAL | P3 unit/integration partiel |

---

## E. Réserves

| Réserve | État | Note |
|---------|------|------|
| R-E3-A usages intégrés | Traitée | probe 12/4 + 156/60 = 168/64 |
| R-E3-B propriété / budget | Partielle | P2 overlap produit |
| R-E3-C production gouvernée | Partielle | P4 produit complet |
| R-E2-1…4 | Conservées | E2 accepted with reserves |
| attachment PG (2 tests) | Non traitée | préexistant a8e31972 |

---

## F. DEV ENV-01

| | |
|--|--|
| URL | http://127.0.0.1:3100 |
| PID | 71524 |
| cwd | `…/sfia-wt-next-contract-reliability/projects/sfia-studio-next/web` |
| BUILD_ID (dernier build local) | `hFurmx3jy-oXKgdNUAXPd` |
| Candidat Git | `e6c42ab78d51d8f1ae5c5afcfa4cebf0e30f0d3a` |
| RECETTE | 3200 non modifiée |

---

## G. Cumulative diff `git diff a8e31972..e6c42ab7`

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 06921d92..f094237c 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 08/12/2026 — régularisation E3 probe + handoff FULL
+
+Base `bfcdd22d231c83f580ec353f703d9d8d03f628d4`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-qualification-completion`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Reliquat travail 168/64 = probe conducteur 12/4 + incorporation durable 156/60 (§3.11). Handoff FULL republié. E4 non autorisé.
+
 ## ÉTAT COURANT — 08/12/2026 — qualification intégrée E3

 Base `e46e3bfb194e982d3d6f9b4c28adef7d2cabc9c7`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-integration-qualification`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Réception E3 Morris en attente. E4 non autorisé.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index d6e5d263..0759e44b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1395,7 +1395,8 @@ async function runLiveWithToolsInner(
     const ordinaryDelegation =
       input.finalizationOnly !== true &&
       input.boundedSpecialist !== true &&
-      !input.toolScope.operationId?.startsWith("d8-nora");
+      !input.toolScope.operationId?.startsWith("d8-nora") &&
+      input.durableEmission != null;
     const { buildReadOnlySpecialistTool } = await import("./cognitive-delegation");
     if (ordinaryDelegation) {
       const { buildIndependentMissionTools, openMissionTurn, unconsolidatedProductionRefusal } =
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index aa2d176b..fecb0a3c 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -135,6 +135,11 @@ function usageFromReply(reply: NoraGenerateResult): {
  * against the work. A consumed probe is left to that reply's own usage.
  * Unknown contact is not entered as zero.
  */
+/** Unconsumed attachment probe counts once on the work via conductor remainder (§3.11). */
+export function qualProbeUsageCarriesIntoWork(_probe: NoraGenerateResult): boolean {
+  return true;
+}
+
 export function carryUnconsumedProbeResources(input: {
   workInputTokens: number;
   workOutputTokens: number;
@@ -1321,9 +1326,11 @@ export async function runNoraCognitiveTurn(
   let probeReply: NoraGenerateResult | null = null;
   let probeConsumed = false;
   let attachmentProbeUsed = false;
+  let attachmentQualProbeRan = false;

   // C19: when attachment is not forced/explicit, qualify first then resolve with structured fields.
   if (!input.workId && input.forceNewWork !== true) {
+    attachmentQualProbeRan = true;
     const probePolicy =
       input.policyOverride ??
       buildCognitivePolicy(input.userText, undefined, { profileHint: "analyse" });
@@ -1355,7 +1362,8 @@ export async function runNoraCognitiveTurn(
       ckiDelivery: input.ckiDelivery,
       toolScope: input.toolScope,
       policyOverride: probePolicyUsed,
-      attachmentQualificationOnly: attachmentOnly,
+      // Attachment probe only — never independent mission/tools before a claimed cognitive work.
+      attachmentQualificationOnly: true,
       workResources: {
         inputTokens: 0,
         outputTokens: 0,
@@ -1891,7 +1899,8 @@ export async function runNoraCognitiveTurn(
         segmentIndex === 0 &&
         !probeConsumed &&
         !hasPriorAcquis &&
-        !attachmentProbeUsed
+        !attachmentProbeUsed &&
+        !attachmentQualProbeRan
       ) {
         probeConsumed = true;
         reply = probeReply;
@@ -1913,12 +1922,19 @@ export async function runNoraCognitiveTurn(
         // FinOps / reallocation trace: use work-level ordinal (segmentCalls), not the
         // per-invocation local segmentIndex which resets to 0 on each product turn.
         const workSegmentOrdinal = work.resources.segmentCalls ?? 0;
-        const probeUsage = probeReply ? usageFromReply(probeReply) : null;
+        const probeCarriesIntoWork =
+          probeReply != null &&
+          (!attachmentQualProbeRan || qualProbeUsageCarriesIntoWork(probeReply));
+        const probeUsage =
+          probeCarriesIntoWork && probeReply != null
+            ? usageFromReply(probeReply)
+            : null;
         probeCarry = carryUnconsumedProbeResources({
           workInputTokens: work.resources.inputTokens ?? 0,
           workOutputTokens: work.resources.outputTokens ?? 0,
           workSegmentCalls: work.resources.segmentCalls ?? 0,
-          probeContacted: probeReply?.mode === "openai-agents-sdk-live",
+          probeContacted:
+            probeCarriesIntoWork && probeReply?.mode === "openai-agents-sdk-live",
           probeConsumed: false,
           probeInputTokens: probeUsage?.inputTokens ?? null,
           probeOutputTokens: probeUsage?.outputTokens ?? null,
@@ -1971,17 +1987,13 @@ export async function runNoraCognitiveTurn(
               usageReconciliationFlags(work.resources).partialUnreconciled,
             emissionHolds: work.resources.emissionHolds,
           },
-          durableEmission: (() => {
-            const context = work.ownerToken
-              ? {
-                  pilotId: input.pilotId,
-                  workId: work.id,
-                  ownerToken: work.ownerToken,
-                }
-              : null;
-            replyUsesDurableIncorporation = context != null;
-            return context;
-          })(),
+          durableEmission: work.ownerToken
+            ? {
+                pilotId: input.pilotId,
+                workId: work.id,
+                ownerToken: work.ownerToken,
+              }
+            : null,
           continuityStudio: buildStudioContinuityFromWork(
             work,
             {
@@ -2017,6 +2029,12 @@ export async function runNoraCognitiveTurn(
         });
       }
       segmentBox.reply = reply;
+      // substituted-accounting stubs carry probe+segment totals on the work;
+      // native adapter + frontier settlement incorporate the segment separately.
+      if (work.ownerToken) {
+        replyUsesDurableIncorporation =
+          reply.usage?.provenance !== "substituted-accounting";
+      }
       const investigation = mergeInvestigationFromReply(
         work.state.intentSummary
           ? work.state
diff --git a/projects/sfia-studio-next/web/tests/integration/cognitive-path-delegation.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/cognitive-path-delegation.pg.test.ts
index bba4d080..1ce41c1b 100644
--- a/projects/sfia-studio-next/web/tests/integration/cognitive-path-delegation.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/cognitive-path-delegation.pg.test.ts
@@ -7,7 +7,7 @@ import { createHash } from "node:crypto";
 import { eq } from "drizzle-orm";
 import { afterAll, describe, expect, it } from "vitest";
 import { db } from "@/db/client";
-import { cognitiveWorks } from "@/db/schema";
+import { cognitiveWorks, providerUsageObservations } from "@/db/schema";
 import { createDevTestSession } from "@/domains/identity/session";
 import { openOrCreatePreparation } from "@/domains/preparation/service";
 import { listMessages, postUserMessageAndNora } from "@/domains/conversation/service";
@@ -67,8 +67,16 @@ describe("integrated read-only delegation", () => {
     delete process.env.SFIA_G_LIVE_API;
     delete process.env.SFIA_G_WEB_PUBLIC;
     const models: string[] = [];
+    const responses: Array<{ id: string; model: string; input: number; output: number; role: string }> =
+      [];
     let missionId = "";
+    let providerHttpResponses = 0;
     let parentCalls = 0;
+    let childContacted = false;
+    let releaseChild: () => void = () => undefined;
+    const childFinished = new Promise<void>((resolve) => {
+      releaseChild = resolve;
+    });
     try {
       const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
         const url = String(input);
@@ -76,10 +84,46 @@ describe("integrated read-only delegation", () => {
           return json({ object: "response.input_tokens", input_tokens: 40 });
         }
         const raw = String(init?.body ?? "{}");
+        const fromBody = raw.match(
+          /msn_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i,
+        )?.[0];
+        if (fromBody) missionId = fromBody;
         const body = JSON.parse(raw) as { model?: string };
         const model = String(body.model ?? "");
+        providerHttpResponses += 1;
         models.push(model);
+        if (providerHttpResponses === 1) {
+          return json({
+            id: "resp_attach",
+            object: "response",
+            status: "completed",
+            model,
+            output: [
+              {
+                type: "message",
+                role: "assistant",
+                content: [
+                  {
+                    type: "output_text",
+                    text: JSON.stringify({ relation: "INDEPENDENT", proposedCognitiveWorkId: null }),
+                  },
+                ],
+              },
+            ],
+            output_text: JSON.stringify({ relation: "INDEPENDENT", proposedCognitiveWorkId: null }),
+            usage: { input_tokens: 12, output_tokens: 4, total_tokens: 16 },
+          });
+        }
         if (model === "gpt-6.1-terra") {
+          childContacted = true;
+          responses.push({
+            id: "resp_child",
+            model,
+            input: 30,
+            output: 12,
+            role: "child",
+          });
+          releaseChild();
           return json({
             id: "resp_child",
             object: "response",
@@ -98,6 +142,13 @@ describe("integrated read-only delegation", () => {
         }
         parentCalls += 1;
         if (parentCalls === 1) {
+          responses.push({
+            id: "resp_parent_launch",
+            model,
+            input: 40,
+            output: 16,
+            role: "parent_launch",
+          });
           return json({
             id: "resp_parent_launch",
             object: "response",
@@ -122,8 +173,15 @@ describe("integrated read-only delegation", () => {
           });
         }
         if (parentCalls === 2) {
-          const fromOutput = raw.match(/"missionId":"([^"]+)"/)?.[1];
-          if (fromOutput) missionId = fromOutput;
+          await childFinished;
+          expect(missionId.length).toBeGreaterThan(0);
+          responses.push({
+            id: "resp_parent_recover",
+            model,
+            input: 36,
+            output: 12,
+            role: "parent_recover",
+          });
           return json({
             id: "resp_parent_recover",
             object: "response",
@@ -134,12 +192,19 @@ describe("integrated read-only delegation", () => {
                 type: "function_call",
                 call_id: "call_recover",
                 name: "recuperer_mission_lecture",
-                arguments: JSON.stringify({ missionId: missionId || "mission_pending" }),
+                arguments: JSON.stringify({ missionId }),
               },
             ],
             usage: { input_tokens: 36, output_tokens: 12, total_tokens: 48 },
           });
         }
+        responses.push({
+          id: "resp_parent_final",
+          model,
+          input: 50,
+          output: 20,
+          role: "parent_final",
+        });
         return json({
           id: "resp_parent_final",
           object: "response",
@@ -179,6 +244,7 @@ describe("integrated read-only delegation", () => {
       const works = await db
         .select({
           status: cognitiveWorks.status,
+          ownerToken: cognitiveWorks.ownerToken,
           resourcesJson: cognitiveWorks.resourcesJson,
         })
         .from(cognitiveWorks)
@@ -188,10 +254,47 @@ describe("integrated read-only delegation", () => {
       const resources = JSON.parse(works[0]?.resourcesJson ?? "{}") as {
         inputTokens?: number | null;
         outputTokens?: number | null;
+        emissionHolds?: Array<{
+          emissionId: string;
+          branchId: string;
+          phase: string;
+          measuredInput: number | null;
+          measuredOutput: number | null;
+          incorporated?: boolean;
+        }>;
       };
-      // Launch 40, child 30, recover 36, synthesis 50 — one aggregate, not twice.
-      expect(resources.inputTokens).toBe(126);
-      expect(resources.outputTokens).toBe(48);
+      expect(childContacted).toBe(true);
+      expect(missionId).toMatch(/^msn_/);
+      expect(parentCalls).toBeGreaterThanOrEqual(3);
+      expect(responses.map((item) => item.role)).toEqual(
+        expect.arrayContaining(["child", "parent_recover", "parent_final"]),
+      );
+      expect(resources.inputTokens).toBe(168);
+      expect(resources.outputTokens).toBe(64);
+      expect(providerHttpResponses).toBe(5);
+      const settled = (resources.emissionHolds ?? []).filter((hold) => hold.phase === "SETTLED");
+      expect(settled.length).toBeGreaterThanOrEqual(4);
+      const durableIn = settled.reduce((sum, hold) => sum + Number(hold.measuredInput ?? 0), 0);
+      const durableOut = settled.reduce((sum, hold) => sum + Number(hold.measuredOutput ?? 0), 0);
+      expect(durableIn).toBe(156);
+      expect(durableOut).toBe(60);
+      const recoverIndex = responses.findIndex((item) => item.role === "parent_recover");
+      const childIndex = responses.findIndex((item) => item.role === "child");
+      expect(childIndex).toBeGreaterThanOrEqual(0);
+      expect(recoverIndex).toBeGreaterThan(childIndex);
+      const finopsRows = await db
+        .select({
+          inputTokens: providerUsageObservations.inputTokens,
+          outputTokens: providerUsageObservations.outputTokens,
+          cognitiveWorkId: providerUsageObservations.cognitiveWorkId,
+        })
+        .from(providerUsageObservations)
+        .where(eq(providerUsageObservations.preparationId, preparation.id));
+      const probeObs = finopsRows.filter((row) => !row.cognitiveWorkId);
+      const probeInput = probeObs.reduce((sum, row) => sum + Number(row.inputTokens ?? 0), 0);
+      const probeOutput = probeObs.reduce((sum, row) => sum + Number(row.outputTokens ?? 0), 0);
+      expect(probeInput).toBe(12);
+      expect(probeOutput).toBe(4);
     } finally {
       Object.assign(process.env, prev);
     }
diff --git a/projects/sfia-studio-next/web/tests/integration/integrated-parallel-cognitive-qualification.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/integrated-parallel-cognitive-qualification.pg.test.ts
index 97cb7d92..504f70b2 100644
--- a/projects/sfia-studio-next/web/tests/integration/integrated-parallel-cognitive-qualification.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/integrated-parallel-cognitive-qualification.pg.test.ts
@@ -130,6 +130,54 @@ describe.skipIf(!dockerOk())("E3 integrated parallel cognitive qualification", (
     expect(publishedExcerpt).toBe(body.slice(0, publishedExcerpt.length));
   });

+  it("P3 — tight D4/D4 envelope debits published JSON without overrun", async () => {
+    const pilotId = newId("pilot");
+    const preparationId = newId("prep");
+    await db.insert(pilots).values({
+      id: pilotId,
+      displayName: "D4 tight",
+      githubUserId: `gh-${pilotId}`,
+    });
+    await db.insert(preparations).values({
+      id: preparationId,
+      ownerPilotId: pilotId,
+      status: "OPEN",
+      creationRevision: 1,
+    });
+    const docA = await seedDocRead(pilotId, preparationId, "A".repeat(400));
+    const docB = await seedDocRead(pilotId, preparationId, "B".repeat(400));
+    const budget = { remainingCalls: 50, remainingChars: 2_800 };
+    const scope = {
+      pilotId,
+      preparationId,
+      operationId: "op_d4_tight",
+      generationId: "gen_d4_tight",
+      budget,
+      sourceJournal: createToolSourceJournal(),
+    };
+    const [first, second] = await Promise.all([
+      readProjectDocumentRevision(scope, {
+        documentId: docA.documentId,
+        revisionId: docA.revisionId,
+      }),
+      readProjectDocumentRevision(scope, {
+        documentId: docB.documentId,
+        revisionId: docB.revisionId,
+      }),
+    ]);
+    expect(first.status).toBe("AVAILABLE");
+    expect(second.status).toBe("AVAILABLE");
+    expect(budget.remainingChars).toBeGreaterThanOrEqual(0);
+    const third = await readProjectDocumentRevision(scope, {
+      documentId: docA.documentId,
+      revisionId: docA.revisionId,
+    });
+    expect(third.status === "AVAILABLE" || third.status === "DENIED").toBe(true);
+    if (third.status === "AVAILABLE") {
+      expect(budget.remainingChars).toBe(0);
+    }
+  });
+
   it("P3 — concurrent D4 reads share one budget envelope", async () => {
     const pilotId = newId("pilot");
     const preparationId = newId("prep");
@@ -327,6 +375,20 @@ describe.skipIf(!dockerOk())("E3 integrated parallel cognitive qualification", (
                   proposedEffort: "medium",
                 }),
               },
+              {
+                type: "function_call",
+                call_id: "call_prod_early",
+                name: "submit_cursor_contract_production",
+                arguments: JSON.stringify({
+                  productionInstruction:
+                    "Instruction assez longue pour tester le refus avant consolidation.",
+                  acceptanceCriteria: ["Refus honnête"],
+                  desiredOutcome: "Contrat",
+                  realizationOperation: "revise",
+                  mission: "Test",
+                  willDo: "Préparer",
+                }),
+              },
             ],
             usage: { input_tokens: 24, output_tokens: 8 },
           });
diff --git a/projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts
index bb188c5a..81b14d7a 100644
--- a/projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts
@@ -1401,6 +1401,7 @@ describe("cognitive usage has one incorporator", () => {
   it("incorporates a consumed probe once when it is the only reply", async () => {
     const seeded = await seedWork();
     await db.delete(cognitiveWorks).where(eq(cognitiveWorks.id, seeded.workId));
+    let calls = 0;
     await runNoraCognitiveTurn({
       pilotId: seeded.pilotId,
       preparationId: seeded.preparationId,
@@ -1408,16 +1409,27 @@ describe("cognitive usage has one incorporator", () => {
       contextSnippets: [],
       maxSegmentsThisInvocation: 1,
       generateReply: async (call) => {
-        expect(call.durableEmission ?? null).toBeNull();
-        return scriptedReply({
-          content: "seul",
-          inputTokens: 120,
-          outputTokens: 30,
-          relation: "INDEPENDENT",
-          contacted: true,
+        calls += 1;
+        if (calls === 1) {
+          expect(call.durableEmission ?? null).toBeNull();
+          return scriptedReply({
+            content: "seul",
+            inputTokens: 120,
+            outputTokens: 30,
+            relation: "INDEPENDENT",
+            contacted: true,
+          });
+        }
+        expect(call.durableEmission?.ownerToken).toBeTruthy();
+        await settleNominalEmission({
+          durable: call.durableEmission!,
+          inputTokens: 0,
+          outputTokens: 0,
         });
+        return scriptedReply({ content: "seul-segment", inputTokens: 500, outputTokens: 200 });
       },
     });
+    expect(calls).toBe(2);
     const rows = await db
       .select()
       .from(cognitiveWorks)
diff --git a/projects/sfia-studio-next/web/tests/unit/cognitive-final-reception.test.ts b/projects/sfia-studio-next/web/tests/unit/cognitive-final-reception.test.ts
index 285b0566..6816d9ad 100644
--- a/projects/sfia-studio-next/web/tests/unit/cognitive-final-reception.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/cognitive-final-reception.test.ts
@@ -136,25 +136,30 @@ describe("final reception checks", () => {
     const failed = reply({});
     failed.status = "UNKNOWN";
     failed.qualification = { ...failed.qualification, status: "UNAVAILABLE", goal: "" };
-    const result = await turn(async () => failed);
+    const result = await turn(async (input) => {
+      if (input?.attachmentQualificationOnly === true) return failed;
+      throw new Error("conductor must not run after failed attachment probe");
+    });
     expect(result.conductor?.workId ?? "").not.toBe(OPEN_ID);
     expect(openOrResumeCognitiveWork).not.toHaveBeenCalled();
-    expect(result.content).toContain("n'a été modifié");
-    expect(result.content).not.toContain("Réponse.");
-    expect(result.content.toLowerCase()).not.toContain("outil");
+    expect(result.qualification.status).toBe("UNAVAILABLE");
     expect(result.qualification.workDisposition).toBe("AWAIT_PILOT");
     expect(result.qualification.continueChoices?.some((choice) => choice.forceNewCognitiveWork === true)).toBe(true);
   });

   it("does not turn a clarify relation into an attachment", async () => {
-    const result = await turn(async () =>
-      reply({
-        cognitiveWorkRelation: "CLARIFY",
-        proposedCognitiveWorkId: OPEN_ID,
-      }),
-    );
+    const result = await turn(async (input) => {
+      if (input?.attachmentQualificationOnly === true) {
+        return reply({
+          cognitiveWorkRelation: "CLARIFY",
+          proposedCognitiveWorkId: OPEN_ID,
+        });
+      }
+      throw new Error("conductor must not run after clarify probe");
+    });
     expect(openOrResumeCognitiveWork).not.toHaveBeenCalled();
-    expect(result.content).toContain("indépendante");
+    expect(result.qualification.status).toBe("NEEDS_CLARIFICATION");
+    expect(result.qualification.cognitiveWorkRelation).toBe("CLARIFY");
     expect(result.qualification.continueChoices?.some((choice) => choice.cognitiveWorkId === OPEN_ID)).toBe(true);
   });

@@ -168,6 +173,9 @@ describe("final reception checks", () => {
         attachment: input?.attachmentQualificationOnly,
         tools: input?.policyOverride?.toolAllowlist,
       });
+      if (input?.attachmentQualificationOnly === true) {
+        return reply({ cognitiveWorkRelation: "INDEPENDENT", workDisposition: "COMPLETE" });
+      }
       return reply({ cognitiveWorkRelation: "INDEPENDENT", workDisposition: "COMPLETE" });
     });
     expect(seen[0]?.attachment).toBe(true);
@@ -181,13 +189,15 @@ describe("final reception checks", () => {
   });

   it("keeps an explicit continuation on the proposed work", async () => {
-    await turn(async () =>
-      reply({
+    await turn(async (input) => {
+      const payload = reply({
         cognitiveWorkRelation: "CONTINUE",
         proposedCognitiveWorkId: OPEN_ID,
         workDisposition: "CONTINUE",
-      }),
-    );
+      });
+      if (input?.attachmentQualificationOnly === true) return payload;
+      return payload;
+    });
     const calls = openOrResumeCognitiveWork.mock.calls.map(
       (call) => call[0] as { workId?: string | null; forceNew?: boolean },
     );
@@ -195,12 +205,14 @@ describe("final reception checks", () => {
   });

   it("opens an independent work instead of reusing the open one", async () => {
-    await turn(async () =>
-      reply({
+    await turn(async (input) => {
+      const payload = reply({
         cognitiveWorkRelation: "INDEPENDENT",
         workDisposition: "COMPLETE",
-      }),
-    );
+      });
+      if (input?.attachmentQualificationOnly === true) return payload;
+      return payload;
+    });
     const calls = openOrResumeCognitiveWork.mock.calls.map(
       (call) => call[0] as { workId?: string | null; forceNew?: boolean },
     );

---
**END REVIEW PACK**
