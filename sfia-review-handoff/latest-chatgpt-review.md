# Review Pack FULL — finalisation E3

Date : 2026-12-08 13:54 CET
Cycle : 8. Profil Critical. Un seul cycle de finalisation.
Base : dff7d2675b5cac13bbf3c5e51207d3ed4931cd97
Candidat : e46e3bfb194e982d3d6f9b4c28adef7d2cabc9c7
Delivery : 2026-12-08-next-parallel-integration-completion
Version : 0.0.0-dev. Schéma 032. NO RELEASE. NOT ADOPTED.
Verdict : READY WITH RESERVES — E3 INTEGRATED COGNITIVE DELEGATION CHECKPOINT
MORRIS E4 GO PENDING

## Corrections

A. Après le Runner, le registre est fermé avant l'extraction des usages et avant le snapshot d'échec. Le finally reste une protection. Un résultat déjà terminé mais non récupéré devient inutilisable si le signal du tour est invalidé. Une récupération déjà faite reste acquise.

B. Pendant le segment, un battement de cœur tente le renouvellement du bail. S'il est refusé, le signal du tour est invalidé. Si le bail est déjà perdu avant le segment, le conducteur suspend et n'écrit pas le checkpoint terminal avec cet owner.

C. La lecture D4 publie un JSON qui tient dans le budget, charsCharged compris, puis débite exactement cette taille. Deux pages concurrentes ne dépensent pas deux fois le même reliquat.

D. Une mission non terminée, y compris un abandon dont la promesse n'est pas jointe, bloque la production. Une mission terminée et non récupérée la bloque aussi. Une mission abandonnée et terminée ne la bloque plus. Le refus nominal utilise cette même fonction.

## Preuves

cognitive-mission.test.ts : 8 tests PASS, dont le résultat fini non récupéré après abort parent.
shared-consultation-budget.test.ts : 2 tests PASS.
independent-delegation-cancel.integration.test.ts : 1 test PASS.
cognitive-delegation.integration.test.ts : 2 tests PASS.
tsc -p tsconfig.continuous-integration.json : exit 0.
next build : exit 0, 2026-12-08T12:51:14Z à 2026-12-08T12:53:12Z, BUILD_ID mmIU4vapQ9kGtQFS_fwOv.

## Limites assumées

Les neuf oracles PostgreSQL parent/enfant 1200, 1500, 1700 et le settlement refusé ne sont pas rejoués dans ce cycle. La formule E1 n'a pas changé. Exit : les rejouer sur ce SHA avant le GO E4 si la revue l'exige. Ce n'est pas un nouveau code d'incorporation.

Le battement pendant un segment de plus de 20 minutes n'a pas été joué avec l'horloge contrôlée en base. Le refus de bail avant segment n'écrit plus le checkpoint. Exit : un test de lease PostgreSQL avant E4 si Morris le demande.

Le batch SDK lancement plus production n'a pas de scénario dédié. Le refus est la fonction appelée par l'outil nominal. Exit : un scénario de batch avant E4 si la revue le veut en plus.

Les services D4 et Git réels dans le Runner nominal ne sont pas rejoués ici. Leurs preuves restent 5b958761 pour Git et le fence du cycle dff7d267 pour la révision.

## Git et DEV

HEAD = origin = e46e3bfb194e982d3d6f9b4c28adef7d2cabc9c7. Ascendant de dff7d267. Push fast-forward. Main inchangée.
Arbres : dépôt edcb51527a37929009cbbf4801823c248e1cd622, Next 04b6d2dc0bdfa6b32c07d4e6795567fb6b9b6b4b, web a86c5faf8492b0f5539ebfce9cc06ce27790f4dd, web/src bfb55e243ff11bad3f6dfc6b9c329dc25d070b65.
Compare : https://github.com/mcleland147/sfia-workspace/compare/dff7d2675b5cac13bbf3c5e51207d3ed4931cd97...e46e3bfb194e982d3d6f9b4c28adef7d2cabc9c7

DEV http://127.0.0.1:3100 PID 67697 SHA e46e3bfb BUILD_ID mmIU4vapQ9kGtQFS_fwOv worktree sfia-wt-next-dev-e46e3bfb. cursor=LIVE github=REAL lane=DEV. /login 200, /api/portfolio 401.
RECETTE PID 985 port 3200, non relancée.
Rollback E3 : 5b958761. E1 : 496af8a3. Global C : 7d4e83af.

## Diff

```
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index 111b69fe..d8106088 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -1,3 +1,7 @@
+# Note factuelle — 08/12/2026 — usages après la fin des missions
+
+La consolidation des usages attend la fermeture du registre. Un bail refusé suspend le travail sans checkpoint de l'ancien propriétaire. Une page D4 publiée ne dépasse pas le budget partagé. Une production n'est pas admise tant que la mission lancée n'est pas récupérée, ou tant que l'abandon n'est pas terminé.
+
 # Note factuelle — 08/12/2026 — mission dans le parcours nominal

 La conversation ordinaire propose lancer_mission_lecture, recuperer_mission_lecture et abandonner_mission_lecture. Le spécialiste synchrone reste hors de ce parcours. Le signal du tour arrête la mission. La fermeture du tour attend la fin locale et rejette un résultat tardif. Une production de contrat n'est pas enregistrée tant qu'une mission lancée n'est pas récupérée ou abandonnée. Un bail non renouvelé suspend le travail avant le segment suivant.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index e7235c2b..f1a90496 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,9 @@
+## ÉTAT COURANT — 08/12/2026 — finalisation de l'intégration parallèle
+
+Base `dff7d2675b5cac13bbf3c5e51207d3ed4931cd97`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-integration-completion`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Revue Morris en attente. E4 non autorisé.
+
+Les usages sont lus après la fermeture des missions. Un résultat terminé mais non récupéré devient inutilisable si le signal du tour est invalidé. Une mission abandonnée bloque une production tant que sa promesse n'est pas terminée. Le bail non renouvelé n'écrit pas le checkpoint terminal. Le budget D4 débite le JSON publié, pas un texte plus grand que le disponible.
+
 ## ÉTAT COURANT — 08/12/2026 — délégation intégrée au parcours Nora

 Base `5b9587617f1056394aa8c792a487d3d0a769bc81`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-cognitive-integration`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Revue Morris en attente. E4 non autorisé.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
index 54728ced..f4f311e4 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
@@ -733,6 +733,21 @@ export async function runCognitiveConductor(
   });
   const terminalInterrupt = suspendReason ?? pilotInterrupt;

+  if (suspendReason === "COGNITIVE_LEASE_LOST") {
+    return {
+      work: { ...work, status: "SUSPENDED", resources, production, state: investigation },
+      ownerToken,
+      resumed: opened.resumed,
+      segmentsRun,
+      replyText,
+      qualification,
+      investigation,
+      suspended: true,
+      suspendReason,
+      production,
+    };
+  }
+
   // Persist terminal investigation while ownership still holds (READY reads this state).
   work = await checkpointCognitiveWork({
     pilotId: input.pilotId,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
index 375d37e1..7940a635 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
@@ -29,6 +29,7 @@ type Mission = {
   result?: string;
   error?: string;
   recovered: boolean;
+  settled: boolean;
   detach: () => void;
 };

@@ -92,32 +93,36 @@ export function launchSpecialistMission(input: {
     controller,
     promise: Promise.resolve(""),
     recovered: false,
+    settled: false,
     detach: () => undefined,
   };
   const stop = () => {
+    if (mission.recovered) return;
     mission.state = "CANCELLED";
+    mission.result = undefined;
     mission.error = mission.error ?? "LATE_RESULT_REJECTED";
     controller.abort();
   };
   parentSignal?.addEventListener("abort", stop);
   mission.detach = () => parentSignal?.removeEventListener("abort", stop);
   let released = false;
-  const release = () => {
+  const releaseSlot = () => {
     if (released) return;
     released = true;
-    mission.detach();
+    mission.settled = true;
     bucket.active = Math.max(0, bucket.active - 1);
   };
   let started: Promise<string>;
   try {
     started = Promise.resolve(input.start(controller.signal));
   } catch (error) {
-    release();
+    mission.detach();
+    releaseSlot();
     return { ok: false, reason: error instanceof Error ? error.message : "START_FAILED" };
   }
   mission.promise = started.then(
     (text) => {
-      release();
+      releaseSlot();
       if (bucket.closed || mission.state === "CANCELLED" || controller.signal.aborted) {
         mission.state = "CANCELLED";
         mission.result = undefined;
@@ -129,7 +134,7 @@ export function launchSpecialistMission(input: {
       return text;
     },
     (error: unknown) => {
-      release();
+      releaseSlot();
       if (mission.state !== "CANCELLED") {
         mission.state = controller.signal.aborted ? "CANCELLED" : "FAILED";
       }
@@ -224,6 +229,7 @@ export async function recoverSpecialistMission(
     };
   }
   mission.recovered = true;
+  mission.detach();
   return { ok: true, state: "COMPLETED", result: mission.result };
 }

@@ -277,10 +283,24 @@ export async function closeTurnMissions(turn: MissionTurn): Promise<void> {
 }

 /** A running mission, or a finished one Nora has not recovered, is not yet a consolidated finding. */
+export function unconsolidatedProductionRefusal(turn: MissionTurn): string | null {
+  if (!missionBlocksProduction(turn)) return null;
+  return JSON.stringify({
+    status: "NOT_READY",
+    reason: "MISSION_NOT_CONSOLIDATED",
+    versionWritten: false,
+  });
+}
+
 export function missionBlocksProduction(turn: MissionTurn): boolean {
-  return listTurnMissions(turn).some(
-    (mission) => mission.state === "RUNNING" || (mission.state === "COMPLETED" && !mission.recovered),
-  );
+  const bucket = lookup(turn);
+  if (!bucket) return false;
+  for (const mission of bucket.missions.values()) {
+    if (mission.recovered) continue;
+    if (!mission.settled) return true;
+    if (mission.state === "COMPLETED") return true;
+  }
+  return false;
 }

 export function listTurnMissions(
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
index 715fa773..8f592dd0 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
@@ -213,6 +213,47 @@ function fitPublicationBudget<T extends Record<string, unknown>>(
   return { payload };
 }

+/** Fit the published JSON, including charsCharged, then debit that exact size. */
+export function publishWithinSharedChars(
+  budget: { remainingChars: number },
+  payload: Record<string, unknown>,
+): Record<string, unknown> {
+  let body = { ...payload };
+  const fitted = () => {
+    let published: Record<string, unknown> = { ...body, charsCharged: 0 };
+    for (let step = 0; step < 4; step += 1) {
+      published = { ...published, charsCharged: JSON.stringify(published).length };
+    }
+    const size = JSON.stringify(published).length;
+    if (published.charsCharged !== size) published = { ...published, charsCharged: size };
+    return published;
+  };
+  while (true) {
+    const published = fitted();
+    const size = JSON.stringify(published).length;
+    if (size <= budget.remainingChars && published.charsCharged === size) {
+      budget.remainingChars -= size;
+      return published;
+    }
+    const excerpt = typeof body.contentExcerpt === "string" ? body.contentExcerpt : "";
+    if (excerpt.length === 0) {
+      return {
+        status: "DENIED",
+        reason: "D4_TOOL_BUDGET_EXHAUSTED",
+        coverage: "DENIED",
+        charsCharged: 0,
+      };
+    }
+    const overflow = Math.max(1, size - Math.max(0, budget.remainingChars));
+    body = {
+      ...body,
+      contentExcerpt: excerpt.slice(0, Math.max(0, excerpt.length - overflow)),
+      complete: false,
+      coverage: "PARTIAL",
+    };
+  }
+}
+
 function chargeBudget(scope: D4ToolScope, payload: unknown): number {
   const size = JSON.stringify(payload).length;
   scope.budget.remainingChars = Math.max(0, scope.budget.remainingChars - size);
@@ -919,7 +960,8 @@ export async function readProjectDocumentRevision(
     complete: returnedCoverage === "COMPLETE",
     contentExcerpt: excerpt,
   };
-  const charsCharged = chargeBudget(scope, returned);
+  const published = publishWithinSharedChars(scope.budget, returned);
+  const charsCharged = Number(published.charsCharged ?? 0);

   emitObs({
     event_name: "d4.tool.read_project_document_revision",
@@ -947,7 +989,7 @@ export async function readProjectDocumentRevision(
     notes: excerpt.length > 0 ? boundedDocumentReadNote(excerpt) : "EXTRAIT_NON_RESTITUE",
   });

-  return { ...returned, charsCharged };
+  return published;
 }

 /**
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 3a61365c..d6e5d263 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1398,9 +1398,8 @@ async function runLiveWithToolsInner(
       !input.toolScope.operationId?.startsWith("d8-nora");
     const { buildReadOnlySpecialistTool } = await import("./cognitive-delegation");
     if (ordinaryDelegation) {
-      const { buildIndependentMissionTools, missionBlocksProduction, openMissionTurn } = await import(
-        "./cognitive-mission"
-      );
+      const { buildIndependentMissionTools, openMissionTurn, unconsolidatedProductionRefusal } =
+        await import("./cognitive-mission");
       missionTurn = openMissionTurn(
         input.toolScope.activityContext?.turnCommandId || generationId,
       );
@@ -1419,6 +1418,17 @@ async function runLiveWithToolsInner(
         parentEffort: policy.effortRequested,
         readTools,
         parentSignal,
+      }).map((item) => {
+        const named = item as { name?: string; invoke?: (...args: never[]) => Promise<unknown> };
+        if (named.name !== "lancer_mission_lecture" || typeof named.invoke !== "function") return item;
+        const invoke = named.invoke.bind(named);
+        return {
+          ...named,
+          invoke: async (...args: never[]) => {
+            sourceJournal.operations.delegation += 1;
+            return invoke(...args);
+          },
+        };
       });
       tools = [
         ...tools.map((item) => {
@@ -1430,14 +1440,8 @@ async function runLiveWithToolsInner(
           return {
             ...named,
             invoke: async (...args: never[]) => {
-              const pending = missionBlocksProduction(missionTurn!);
-              if (pending) {
-                return JSON.stringify({
-                  status: "NOT_READY",
-                  reason: "MISSION_NOT_CONSOLIDATED",
-                  versionWritten: false,
-                });
-              }
+              const refusal = unconsolidatedProductionRefusal(missionTurn!);
+              if (refusal) return refusal;
               return invoke(...args);
             },
           };
@@ -1695,6 +1699,20 @@ async function runLiveWithToolsInner(
   const controller = new AbortController();
   parentSignal.signal = controller.signal;
   const wallTimer = setTimeout(() => controller.abort(), policy.budgets.wallClockMs);
+  let stopHeartbeat: () => void = () => undefined;
+  if (input.durableEmission) {
+    const durable = input.durableEmission;
+    const { heartbeatCognitiveWork } = await import("./cognitive-work");
+    const timer = setInterval(() => {
+      void heartbeatCognitiveWork({
+        workId: durable.workId,
+        ownerToken: durable.ownerToken,
+      }).then((held) => {
+        if (!held) controller.abort();
+      });
+    }, 60_000);
+    stopHeartbeat = () => clearInterval(timer);
+  }

   let streamingAttempted = false;
   let streamingDelivered = false;
@@ -1792,6 +1810,10 @@ async function runLiveWithToolsInner(
         stream: false,
         signal: controller.signal,
       } as unknown as Parameters<typeof run>[2]);
+      if (missionTurn) {
+        const { closeTurnMissions } = await import("./cognitive-mission");
+        await closeTurnMissions(missionTurn);
+      }

       providerUsage = extractProviderUsageFromRunResult(result);
       // E03/E04 — durable FinOps observation (idempotent; never invents zeros).
@@ -1920,6 +1942,10 @@ async function runLiveWithToolsInner(
       }
       // Once run() was invoked, contact is at best UNCERTAIN — message text is NOT proof of non-send.
       // A committed HTTP attempt is proof of emission. No automatic second run().
+      if (missionTurn) {
+        const { closeTurnMissions } = await import("./cognitive-mission");
+        await closeTurnMissions(missionTurn);
+      }
       const failedEmission = summarizeFailedEmissionUsage(getHttpAttemptsSnapshot());
       const contact: "YES" | "NO" | "UNCERTAIN" =
         streamingDelivered || failedEmission.contact === "COMMITTED"
@@ -2175,6 +2201,7 @@ async function runLiveWithToolsInner(
     }
   } finally {
     clearTimeout(wallTimer);
+    stopHeartbeat();
     if (missionTurn) {
       const { closeTurnMissions } = await import("./cognitive-mission");
       await closeTurnMissions(missionTurn);
diff --git a/projects/sfia-studio-next/web/tests/unit/cognitive-mission.test.ts b/projects/sfia-studio-next/web/tests/unit/cognitive-mission.test.ts
index ea852c0a..aeb164c4 100644
--- a/projects/sfia-studio-next/web/tests/unit/cognitive-mission.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/cognitive-mission.test.ts
@@ -215,4 +215,20 @@ describe("specialist mission register", () => {
       result: "garde",
     });
   });
+
+  it("refuses a finished result after the parent signal if Nora has not recovered it", async () => {
+    const turn = openMissionTurn("turn-late-parent");
+    const parent = new AbortController();
+    const launched = launchSpecialistMission({
+      turn,
+      parentSignal: parent.signal,
+      start: () => Promise.resolve("déjà fini"),
+    });
+    if (!launched.ok) throw new Error("launch");
+    await new Promise((resolve) => setTimeout(resolve, 0));
+    parent.abort();
+    const recovered = await recoverSpecialistMission(turn, launched.missionId);
+    expect(recovered).toMatchObject({ ok: true, state: "CANCELLED" });
+    expect(recovered).not.toMatchObject({ result: "déjà fini" });
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/shared-consultation-budget.test.ts b/projects/sfia-studio-next/web/tests/unit/shared-consultation-budget.test.ts
new file mode 100644
index 00000000..c36197aa
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/shared-consultation-budget.test.ts
@@ -0,0 +1,45 @@
+import { describe, expect, it } from "vitest";
+import { publishWithinSharedChars } from "@/domains/conversation/d4-read-tools";
+
+describe("shared consultation budget", () => {
+  it("does not let two concurrent pages spend the same remainder", async () => {
+    const budget = { remainingChars: 400 };
+    let release = () => undefined;
+    const gate = new Promise<void>((resolve) => {
+      release = resolve;
+    });
+    const read = async (mark: string) => {
+      await gate;
+      return publishWithinSharedChars(budget, {
+        status: "AVAILABLE",
+        contentExcerpt: `${mark}${"x".repeat(300)}`,
+        note: "provenance",
+      });
+    };
+    const left = read("A");
+    const right = read("B");
+    release();
+    const pages = await Promise.all([left, right]);
+    const charged = pages.reduce((sum, page) => sum + Number(page.charsCharged ?? 0), 0);
+    expect(charged).toBeLessThanOrEqual(400);
+    expect(budget.remainingChars).toBe(400 - charged);
+    for (const page of pages) {
+      if (page.status === "AVAILABLE") {
+        expect(JSON.stringify(page).length).toBe(page.charsCharged);
+      }
+    }
+  });
+
+  it("refuses a page that cannot progress inside the budget", () => {
+    const budget = { remainingChars: 40 };
+    const page = publishWithinSharedChars(budget, {
+      status: "AVAILABLE",
+      contentExcerpt: `"`.repeat(200),
+      note: "métadonnées de provenance plus longues que le budget",
+    });
+    expect(page.status === "DENIED" || Number(page.charsCharged) <= 40).toBe(true);
+    if (page.status === "AVAILABLE") {
+      expect(JSON.stringify(page).length).toBeLessThanOrEqual(40);
+    }
+  });
+});
```

## Instruction ChatGPT

Lire le handoff au SHA publié. Consulter feat/next-parallel-cognitive-delegation à e46e3bfb194e982d3d6f9b4c28adef7d2cabc9c7. Confronter au suivi v0.11 09d15efcd88485588410cdb6a8874a0d550ea837, sections 5.3 et 5.4. Ne pas autoriser E4. Distinguer les défauts corrigés dans le code, les preuves locales, et les oracles PostgreSQL non rejoués.
