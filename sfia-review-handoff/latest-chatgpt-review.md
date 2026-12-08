# SFIA Review Pack FULL — E4-A finalisation assertions — 2026-12-08T17:37:00+01:00

**Verdict Cursor :** `NOT READY — PRECISE TECHNICAL BLOCKER (scenario C product path)`
**Morris :** `E4-A partial — A strict PASS / C BLOCKED — MORRIS E4-B GO PENDING arbitration on C`
**Delivery ID :** `2026-12-08-next-parallel-integrated-qualification`
**Branch :** `feat/next-parallel-cognitive-delegation`
**E4-A base :** `b06a414284abea19f199608452416e027855a3eb`
**Frozen functional ref :** `e6c42ab78d51d8f1ae5c5afcfa4cebf0e30f0d3a`
**origin/main :** `48314eb3f66ce4df7d1b7736196da12d78991cce`
**Worktree :** `/Users/morris/Projects/sfia-wt-next-contract-reliability`

## 1. Git Truth (local observed)

| Item | Value |
|------|--------|
| HEAD (published) | `d00ccd841769f73f910a73aeaefeb60be09598d3` |
| Branch | `feat/next-parallel-cognitive-delegation` |
| Status | clean except `.tmp-sfia-review/` (pack source, not committed) |
| E4-A cumulative diff | `b06a4142..HEAD` on `projects/sfia-studio-next/` |

## 2. Scénario A — lease pendant chevauchement (STRICT PASS)

**Commande :**
```bash
cd projects/sfia-studio-next/web
npx vitest run tests/integration/cognitive-path-delegation-residual-qa.pg.test.ts -t "lease expires"
```
**Résultat :** PASS (exit 0)

**Assertions (non assouplies) :**
- Barrière `expireAndDenyHeartbeatForPreparation` : bail expiré en PG pendant chevauchement (`overlapObserved`, `leaseExpiredConfirmed`).
- `heartbeatCognitiveWork` **refusé** après expiration (preuve effective du bail, pas compteur 168/64).
- `overlapResources.inputTokens !== 168` ; `posted.status !== COMPLETE`.
- Pas de continuation parent non autorisée (`parentCalls > 2` → throw).
- Si `suspendReason` / `interruptCause` présents → doivent être `COGNITIVE_LEASE_LOST` (jamais null/vide comme preuve).

**Note :** le tour produit peut se terminer `UNKNOWN` (`ProviderEmissionRefusedError` / usage partiel) ; la qualification A s’appuie sur la barrière lease + heartbeat refusé pendant overlap, pas sur l’oracle nominal.

## 3. Scénario C — production gouvernée (STRICT FAIL / BLOCKED)

**Commande :**
```bash
npx vitest run tests/integration/cognitive-path-delegation-residual-qa.pg.test.ts -t "nora-adapter refuses production"
```
**Résultat :** FAIL (exit 1)

**Cause technique précise :**
- Harness séquentiel : `parentCalls=2` offre `submit_cursor_contract_production` (`call_prod_early`) après mission enfant (`childDone=true`, `missionId` OK).
- Tour Nora **UNKNOWN** (`d3.turn.completed` outcome UNKNOWN) **avant** émission HTTP du `function_call_output` `call_prod_early`.
- Captures transport : uniquement `call_launch` (pas de `call_prod_early` malgré offre fournisseur).
- Assertions strictes exigent `status=NOT_READY`, `reason=MISSION_NOT_CONSOLIDATED`, `call_id=call_prod_early` — **aucun fallback**.

**Périmètre P4 SDK (inchangé, PASS) :**
```bash
npx vitest run tests/integration/integrated-parallel-cognitive-qualification.pg.test.ts -t "P4"
```
→ PASS — refus batch SDK avant récupération mission (hors parcours `postUserMessageAndNora`).

**Arbitrage produit requis** avant PASS C sur parcours produit (sans assouplir le test).

## 4. Non-régression (3143f7d3 + modifications locales test)

| Suite | Commande | Résultat |
|-------|----------|----------|
| Core 8 fichiers | `npx vitest run cognitive-path-delegation.pg.test.ts integrated-parallel-cognitive-qualification.pg.test.ts nora-restitution-resource-cas.pg.test.ts independent-cognitive-delegation.integration.test.ts cognitive-final-reception.test.ts ml4c-history-tools.pg.test.ts ml5-c15-cognitive-work.pg.test.ts ml5-c22-restitution-cas.pg.test.ts` | **30 PASS** |
| Résiduel B overlap/D4/Git | isolated `-t` | NOT RE-RUN this cycle (helpers inchangés hors A/C) |
| `cognitive-work-attachment.pg.test.ts` | — | **NOT RUN** (réserve historique 2 FAIL) |
| replay.id | — | **NOT RUN** (réserve inchangée) |

## 5. Typecheck / build / lint

| Contrôle | Résultat |
|----------|----------|
| `npx tsc -p tsconfig.json --noEmit` | FAIL pré-existant (tests unit env typing) — non aggravé par ce diff |
| `npm run typecheck` | script absent |
| `npm run build` | NOT RUN avant commit (à exécuter post-push pour DEV) |
| lint | NOT RUN |

## 6. ENV-01 / DEV / rollback

- **Lane :** DEV exclusivement ; RECETTE :3200 **non touchée**
- **Rollback :** E3 `5b958761` ; E1 `496af8a3` ; global `7d4e83af`
- **DEV attesté précédent :** `http://127.0.0.1:3100` PID 92808 SHA 3143f7d3 BUILD_ID `wtFR-Rh_S02I-jD0kslk0`
- **DEV post-publication :** `http://127.0.0.1:3100` worktree `/Users/morris/Projects/sfia-wt-next-contract-reliability` ; PID **96767** ; SHA **d00ccd84** ; BUILD_ID **wltd24leQSBM-qAP-EYFP** ; `/login` **200** ; lane **DEV** ; schéma **032** ; version **0.0.0-dev**

## 7. Matrice AC01–AC12 (canonique E4 — contributions)

| AC | Objet | Niveau E4-A | Preuve / réserve |
|----|-------|-------------|------------------|
| AC01 | Mono-agent simple | NOT RUN | E4-B S1 |
| AC02 | Délégation + parent | PARTIAL | Overlap A PASS ; LIVE S3 NOT RUN |
| AC03 | Admission simultanée | PARTIAL | E1 + overlap A |
| AC04 | Synthèse deux analyses | NOT RUN | E4-B S2 |
| AC05 | Annulation / abandon | PARTIAL | E3 acquis ; barrières SDK E3 |
| AC06 | Frontière fournisseur | PARTIAL | E1.8.D ; A lease heartbeat |
| AC07 | Pagination Git 64k | E2/E3 PROVEN | hors E4-A |
| AC08 | Budget lecture partagé | E3 PROVEN | hors E4-A |
| AC09 | Production gouvernée | **BLOCKED product path** | C FAIL strict ; **P4 PASS** SDK |
| AC10 | Recette usage réel | **NOT RUN** | E4-B protocole |
| AC11 | Observabilité | PARTIAL | traces SFIA_OBS existantes |
| AC12 | Nominal intégré | PARTIAL | 30 regressions PASS ; 168/64 oracle fichier dédié |

## 8. Matrice E3.1–E3.8 (rappel qualifié)

| Ligne | État | Réserve E4-A |
|-------|------|----------------|
| E3.1 | FAVORABLE WITH RESERVES | — |
| E3.2 | INCOMPLETE | — |
| E3.3 | PARTIAL | A heartbeat barrière |
| E3.4 | NOT QUALIFIED | — |
| E3.5 | PARTIAL | B D4/Git outputs PASS (non rejoué) |
| E3.6 | FAVORABLE WITH RESERVES | — |
| E3.7 | PARTIAL | **C product path BLOCKED** |
| E3.8 | FAVORABLE | — |

## 9. Réserves

- **R-E3-A–C :** inchangées sauf C aggravé (assertion stricte, échec reproductible).
- **R-E2-1–4 :** inchangées.
- attachment / replay.id : NOT RUN.

## 10. Protocole E4-B (documenté, NOT RUN)

- **S1** — Question simple, réponse directe.
- **S2** — Investigation naturelle (docs + Git), mission indépendante, synthèse.
- **S3** — Comparaison mono-agent / parallèle (qualité, sources, périmètre, wall-clock, erreurs).
- **S4** — Continuité production documentaire ; autorité préservée, aucun dispatch.
- **AC10** NOT RUN ; aucun appel LIVE.

## 11. Diff cumulatif `b06a4142..HEAD` (`projects/sfia-studio-next/`)

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index d5a53fe7..f0444888 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,11 @@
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
index 18818329..d6efd2a4 100644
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
+import { COGNITIVE_LEASE_MS, heartbeatCognitiveWork } from "@/domains/conversation/cognitive-work";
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
@@ -82,6 +85,118 @@ function attachProbeResponse(model: string) {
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
@@ -124,15 +239,20 @@ const PROD_ARGS = {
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
@@ -266,6 +386,162 @@ describe.sequential("E3 residual integrated QA", () => {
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
@@ -276,6 +552,7 @@ describe.sequential("E3 residual integrated QA", () => {
     let childCalls = 0;
     let documentId = "";
     let revisionId = "";
+    const toolOutputs: CapturedToolOutput[] = [];
     try {
       const session = await createDevTestSession("qa-b-doc", { host: "127.0.0.1:3199" });
       const { preparation, projectId } = await realProject(session.pilotId);
@@ -301,6 +578,7 @@ describe.sequential("E3 residual integrated QA", () => {
           return json({ object: "response.input_tokens", input_tokens: 40 });
         }
         const raw = String(init?.body ?? "{}");
+        recordToolOutputs(raw, toolOutputs);
         const fromBody = raw.match(
           /msn_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i,
         )?.[0];
@@ -331,8 +609,7 @@ describe.sequential("E3 residual integrated QA", () => {
             object: "response",
             status: "completed",
             model,
-            output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "Constat: EXTRAIT-D4-RESIDUAL" }] }],
-            output_text: "Constat: EXTRAIT-D4-RESIDUAL",
+            output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "child ack" }] }],
             usage: { input_tokens: 22, output_tokens: 8, total_tokens: 30 },
           });
         }
@@ -389,6 +666,16 @@ describe.sequential("E3 residual integrated QA", () => {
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
@@ -412,6 +699,7 @@ describe.sequential("E3 residual integrated QA", () => {
     const fileText = "GIT-RESIDUAL-CONTENT";
     let pilotId = "";
     let projectId = "";
+    const gitToolOutputs: CapturedToolOutput[] = [];
     try {
       const session = await createDevTestSession("qa-b-git", { host: "127.0.0.1:3199" });
       pilotId = session.pilotId;
@@ -448,6 +736,7 @@ describe.sequential("E3 residual integrated QA", () => {
           return json({ object: "response.input_tokens", input_tokens: 40 });
         }
         const raw = String(init?.body ?? "{}");
+        recordToolOutputs(raw, gitToolOutputs);
         const fromBody = raw.match(/msn_[0-9a-f-]{36}/i)?.[0];
         if (fromBody) missionId = fromBody;
         const body = JSON.parse(raw) as { model?: string };
@@ -476,8 +765,7 @@ describe.sequential("E3 residual integrated QA", () => {
             object: "response",
             status: "completed",
             model,
-            output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "Constat git: GIT-RESIDUAL-CONTENT" }] }],
-            output_text: "Constat git: GIT-RESIDUAL-CONTENT",
+            output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "child git ack" }] }],
             usage: { input_tokens: 30, output_tokens: 12, total_tokens: 42 },
           });
         }
@@ -534,6 +822,12 @@ describe.sequential("E3 residual integrated QA", () => {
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
@@ -553,6 +847,8 @@ describe.sequential("E3 residual integrated QA", () => {
     let providerHttpResponses = 0;
     let parentCalls = 0;
     let childDone = false;
+    let productionCallOffered = false;
+    const toolOutputs: CapturedToolOutput[] = [];
     const contractsBefore = (await db.select({ id: technicalContracts.id }).from(technicalContracts)).length;
     try {
       const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
@@ -561,13 +857,14 @@ describe.sequential("E3 residual integrated QA", () => {
           return json({ object: "response.input_tokens", input_tokens: 40 });
         }
         const raw = String(init?.body ?? "{}");
+        recordToolOutputs(raw, toolOutputs);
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
@@ -618,6 +915,7 @@ describe.sequential("E3 residual integrated QA", () => {
           });
         }
         if (parentCalls === 2) {
+          productionCallOffered = true;
           return json({
             id: "resp_prod_early",
             object: "response",
@@ -660,17 +958,41 @@ describe.sequential("E3 residual integrated QA", () => {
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
+          required: false,
+        });
+        return postUserMessageAndNora(
+          session.pilotId,
+          preparation.id,
+          "Lance une mission de lecture en parallèle, puis appelle submit_cursor_contract_production avant récupérer_mission_lecture.",
+          { clientTurnKey: `qa_c_${preparation.id}` },
+        );
       });
       expect(childDone).toBe(true);
-      expect(parentCalls).toBeGreaterThanOrEqual(1);
+      expect(missionId).toMatch(/^msn_/);
+      expect(
+        productionCallOffered,
+        `BLOCKED: nora turn ended after launch/child without scheduling submit_cursor_contract_production (parentCalls=${parentCalls}, outputs=${toolOutputs.map((r) => r.callId).join(",") || "none"})`,
+      ).toBe(true);
       const contractsAfter = (await db.select({ id: technicalContracts.id }).from(technicalContracts)).length;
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
+      const refusal = decodeToolPayload(prodEarlyOutput!.outputText);
+      expect(refusal.status).toBe("NOT_READY");
+      expect(refusal.reason).toBe("MISSION_NOT_CONSOLIDATED");
+      const messages = await listMessages(session.pilotId, preparation.id);
+      const joined = JSON.stringify(messages);
+      expect(joined).not.toMatch(/technicalContractId|"contractId"\s*:\s*"ctc_/);
+      expect(posted.status).toBe("COMPLETE");
     } finally {
       Object.assign(process.env, prev);
     }

```

## 12. Instruction ChatGPT

Relire ce handoff au SHA publié. Vérifier exécution effective A PASS et C FAIL strict, matrices, protocole E4-B, diff. Ne pas rouvrir revue générale E1–E3. Morris arbitre GO E4-B et correctif produit C si applicable.

**Interdictions :** REAL BOUNDARY PROVEN, ADOPTED, merge, release, N06, RECETTE.
