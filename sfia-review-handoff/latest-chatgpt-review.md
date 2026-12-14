# Review Pack — dictée, expiration de session

Cycle 8. RUN. Critical. SEF v0.2. SFIA v2.6. FULL. Mono-cycle.

Verdict :

DICTATION REAL FUNCTIONALITY FAILED ON BOTH LANES.
ROOT CAUSE OF THE MISSING ACK PARTIALLY ESTABLISHED.
LOCAL FIX READY — PROJECT PUBLICATION GATE PENDING.
DICTATION REAL QUALIFICATION PENDING.
RECETTE GATE PENDING.

Do not treat dictation as restored.

## Attempt

One durable DEV observation, project `proj_597aaef0-c38d-49f1-9dbd-46687af9cd31`.

- created_at `2026-12-14 22:53:35Z` (23:53 Europe/Paris)
- session `c549102e-e9ee-4524-8082-912fab7482d9`
- attempt `d6734041-518f-46d1-8d2f-2711de0db17f`
- status failed, duration 11354 ms, PCM 0
- model requested `gpt-live-transcribe`, model applied empty
- error_category empty
- limits include STATUS_failed, PCM_BYTES_0, NO_DURABLE_AUDIO
- contact was stored as CONFIRMED and role CONTRIBUTION
- cost unknown, estimated cost null
- lane DEV

11354 ms is the 10 second wait for `session.updated` plus socket setup. It is not the 15 second WebSocket open timeout. The user-facing sentence is shared by both codes. The timeout path did not write the code into the log or the observation, so a provider error that was dropped cannot be quoted. No second attempt exists in the ledger.

The screenshot name 22:53 local does not match this row's Paris time. This is the only dictation row of the evening.

## Why

The socket listeners for messages were attached after `open`. A frame that arrives in that gap, including `session.created` or an immediate error, was discarded. `send` did nothing when the socket was no longer open, and the caller still waited 10 seconds. A failed open was then recorded as a confirmed provider contact.

The update payload matches the current transcription guide: `wss://api.openai.com/v1/realtime?intent=transcription`, `session.type=transcription`, PCM 24 kHz, `gpt-live-transcribe`, `turn_detection: null`. Keywords have no brackets or line breaks. The model was not changed.

## Fix, not yet served

Early frames are kept and delivered when the listener attaches. A send on a closed socket is reported instead of ignored. The open-timeout path logs its code. Contact is CONFIRMED only after `session.updated`. A failed open with no audio is DETAIL, not a contribution. Historical rows were not rewritten.

DEV still serves `10aba7bcc7dd1a26e491b15fb8e48003daacc3b6`, BUILD `EVg2G8B15XPmywuvspghK`, pid 6938. RECETTE pid 39419, source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, BUILD `3gfTFBfm5MbMCKmnkIlks`, unchanged.

Local commit `09164ce7e4ea1bc0e94b420da33580b84c7d07a0`, not pushed. Tests: `ml3-composer-dictation-session.test.ts`, 36 passed, exit 0. No new provider session.

A real proof still needs one short DEV dictation after this commit is published and deployed, then the same on RECETTE only after a separate gate. Do not promote the TRA-01 branch to repair RECETTE.

## Instruction

Read this handoff. The served DEV source is still `10aba7bcc`. The unpushed fix is `09164ce7e`. Confirm the 11354 ms observation and that contact is no longer forced to CONFIRMED before `session.updated`. Do not declare dictation working.

## Diff

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index c1be4df1a..196c8e86d 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 15/12/2026 — dictée, cause d'expiration
+
+La tentative DEV `dict:c549102e-e9ee-4524-8082-912fab7482d9` a duré 11354 ms, sans audio, statut failed. Ce délai correspond à l'attente de `session.updated` (10 s) après ouverture du socket, pas au délai de 15 s. Le code d'erreur n'était pas journalisé. Une ouverture échouée était comptée comme un contact confirmé. Correctif local, non livré. RECETTE non modifiée. Aucune nouvelle session fournisseur. REAL NOT PROVEN.
+
 ## ÉTAT COURANT — 14/12/2026 — clôture conversationnelle livrée

 La durée d'une réponse est posée au moment où le tour est durablement clos, et seulement si cette clôture est appliquée. Source servie `10aba7bcc7dd1a26e491b15fb8e48003daacc3b6`. Arbre web `691368e4728b14e5d319baf629447d33107bfd6b`. BUILD_ID `EVg2G8B15XPmywuvspghK`. DEV `http://127.0.0.1:3100`. Le rendu d'activité reçu par Morris est conservé. Schéma 033. Version `0.0.0-dev`. NO RELEASE. RECETTE non modifiée. Ensemble 3 NOT STARTED. Réception finale Morris NOT PRONOUNCED.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts b/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
index 3dc2131c6..803f45039 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
@@ -73,6 +73,8 @@ export type DictationSessionRecord = {
   status: DictationSessionStatus;
   modelRequested: string;
   modelApplied: string | null;
+  /** True only after session.updated. A socket open is not configuration acceptance. */
+  providerConfigured: boolean;
   createdAtMs: number;
   lastActivityAtMs: number;
   pcmBytes: number;
@@ -389,6 +391,7 @@ export async function createDictationSession(input: {
     status: "pending",
     modelRequested: COMPOSER_DICTATION_MODEL,
     modelApplied: null,
+    providerConfigured: false,
     createdAtMs: now,
     lastActivityAtMs: now,
     pcmBytes: 0,
@@ -531,6 +534,7 @@ export async function createDictationSession(input: {
         code,
         message: code,
       });
+      traceDictationFailure(record, { step: "open", code });
       void recordDictationFinops(record, "failed");
     }
     try {
@@ -577,6 +581,7 @@ function handleProviderEvent(
     ).trim();
     // Ack without model field → UNVERIFIED (never invent applied = requested).
     session.modelApplied = reported || "UNVERIFIED";
+    session.providerConfigured = true;
     session.onProviderSessionReady?.();
     return;
   }
@@ -950,6 +955,7 @@ async function recordDictationFinops(
     );
     const durationMs = Math.max(0, Date.now() - session.createdAtMs);
     const substituted = session.emissionMode === "substituted";
+    const configured = session.providerConfigured;
     const pcmMinutes =
       session.pcmBytes / (COMPOSER_DICTATION_PCM_RATE * 2) / 60;
     // Public tariff verified at cadrage: 0.017 USD/min — estimate from buffered PCM only.
@@ -973,6 +979,7 @@ async function recordDictationFinops(
       `DURATION_MS_${durationMs}`,
       `PCM_BYTES_${session.pcmBytes}`,
       `STATUS_${status}`,
+      ...(session.errorCode ? [`OPEN_${session.errorCode}`] : []),
       ...(substituted
         ? ["EFFECT_SUBSTITUTED", `LANE_${session.admissionLane}`]
         : ["TARIFF_GPT_LIVE_TRANSCRIBE_ESTIMATED"]),
@@ -996,7 +1003,8 @@ async function recordDictationFinops(
     await recordProviderUsageObservation({
       operation: "audio.composer_dictation",
       modelRequested: session.modelRequested,
-      modelApplied: session.modelApplied,
+      modelApplied: configured ? session.modelApplied : null,
+      errorCategory: session.errorCode,
       inputTokens: null,
       outputTokens: null,
       status: observationStatus,
@@ -1009,7 +1017,7 @@ async function recordDictationFinops(
       attemptId: session.emissionAttemptId,
       durationMs,
       accountingScopeId,
-      accountingRole: substituted ? "DETAIL" : "CONTRIBUTION",
+      accountingRole: substituted || !configured || session.pcmBytes === 0 ? "DETAIL" : "CONTRIBUTION",
       observedAt: new Date(),
       idempotencyKey: buildAccountingIdempotencyKey({
         lane,
@@ -1021,7 +1029,7 @@ async function recordDictationFinops(
         version: 1,
         mode: substituted ? "SUBSTITUTED" : "LIVE",
         actor: "STUDIO",
-        contact: substituted ? "NONE" : "CONFIRMED",
+        contact: substituted || !configured ? "NONE" : "CONFIRMED",
         attribution: session.projectId || session.preparationId ? "EXACT" : "PARTIAL",
         basis: "SERVICE_SESSION",
         coverage: "PARTIAL",
@@ -1244,31 +1252,8 @@ export async function connectTranscriptionSocket(
   ws: TranscriptionSocket,
   openTimeoutMs = 15_000,
 ): Promise<RealtimeTransport> {
-  await new Promise<void>((resolve, reject) => {
-    const timer = setTimeout(() => {
-      try {
-        ws.close();
-      } catch {
-        /* */
-      }
-      reject(new DictationTransportError("REALTIME_OPEN_TIMEOUT", "REALTIME_OPEN_TIMEOUT"));
-    }, openTimeoutMs);
-    ws.once("open", () => {
-      clearTimeout(timer);
-      resolve();
-    });
-    ws.once("error", (err: unknown) => {
-      clearTimeout(timer);
-      try {
-        ws.close();
-      } catch {
-        /* */
-      }
-      reject(classifySocketError(err));
-    });
-  });
-
   let handler: ((event: Record<string, unknown>) => void) | null = null;
+  const earlyEvents: Record<string, unknown>[] = [];
   let lifecycle: ((event: DictationTransportLifecycle) => void) | null = null;
   let pendingLifecycle: DictationTransportLifecycle | null = null;
   const emitLife = (event: DictationTransportLifecycle) => {
@@ -1278,9 +1263,10 @@ export async function connectTranscriptionSocket(
   ws.on("message", (data: unknown) => {
     try {
       const parsed = JSON.parse(String(data)) as Record<string, unknown>;
-      handler?.(parsed);
+      if (handler) handler(parsed);
+      else earlyEvents.push(parsed);
     } catch {
-      /* ignore malformed */
+      /* malformed frame: keep the socket, do not invent an event */
     }
   });
   ws.on("close", () => {
@@ -1294,9 +1280,38 @@ export async function connectTranscriptionSocket(
       httpStatus: classified.httpStatus,
     });
   });
+
+  await new Promise<void>((resolve, reject) => {
+    const timer = setTimeout(() => {
+      try {
+        ws.close();
+      } catch {
+        /* */
+      }
+      reject(new DictationTransportError("REALTIME_OPEN_TIMEOUT", "REALTIME_OPEN_TIMEOUT"));
+    }, openTimeoutMs);
+    ws.once("open", () => {
+      clearTimeout(timer);
+      resolve();
+    });
+    ws.once("error", (err: unknown) => {
+      clearTimeout(timer);
+      try {
+        ws.close();
+      } catch {
+        /* */
+      }
+      reject(classifySocketError(err));
+    });
+  });
+
   return {
     send: (payload) => {
-      if (ws.readyState === SOCKET_OPEN_STATE) ws.send(JSON.stringify(payload));
+      if (ws.readyState !== SOCKET_OPEN_STATE) {
+        emitLife({ code: "TRANSPORT_NOT_OPEN", message: "socket not open" });
+        return;
+      }
+      ws.send(JSON.stringify(payload));
     },
     close: () => {
       try {
@@ -1307,6 +1322,8 @@ export async function connectTranscriptionSocket(
     },
     onEvent: (h) => {
       handler = h;
+      const queued = earlyEvents.splice(0);
+      for (const event of queued) h(event);
     },
     onLifecycle: (h) => {
       lifecycle = h;
diff --git a/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts b/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
index d0d069d4e..eb6f7693a 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
@@ -1231,6 +1231,33 @@ describe("GA transcription transport", () => {
     });
     expect(closed).toBe(true);
   });
+
+  it("delivers a provider event that arrives before the listener is attached", async () => {
+    const listeners = new Map<string, Array<(...args: unknown[]) => void>>();
+    const ws = {
+      readyState: 0,
+      send: () => undefined,
+      close: () => undefined,
+      once: (event: string, cb: (...args: unknown[]) => void) => {
+        const list = listeners.get(event) ?? [];
+        list.push(cb);
+        listeners.set(event, list);
+        if (event === "open") queueMicrotask(() => cb());
+      },
+      on: (event: string, cb: (...args: unknown[]) => void) => {
+        const list = listeners.get(event) ?? [];
+        list.push(cb);
+        listeners.set(event, list);
+        if (event === "message") {
+          cb(JSON.stringify({ type: "session.created" }));
+        }
+      },
+    };
+    const transport = await connectTranscriptionSocket(ws, 1_000);
+    const seen: string[] = [];
+    transport.onEvent((event) => seen.push(String(event.type)));
+    expect(seen).toEqual(["session.created"]);
+  });
 });

 describe("dictation transport lifecycle", () => {
```
