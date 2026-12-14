# Review Pack — dictée, livraison DEV

Cycle 8. Delivery. RUN. Critical. SEF v0.2. SFIA v2.6. FULL. Mono-cycle.

Date du rapport : 15/12/2026, 00:35 Europe/Paris.

Justification : frontière fournisseur REAL, fiabilité des observations, consommation externe, isolation des environnements.

Verdict :

DICTATION DEV CANDIDATE DELIVERED — MORRIS REAL UAT REQUIRED.

La dictée n'est pas rétablie. Aucune transcription réelle n'a été obtenue. Aucune session fournisseur n'a été ouverte.

## Git Truth

Repository mcleland147/sfia-workspace. Worktree `/Users/morris/Projects/sfia-wt-next-observability-finops`. Branche `feat/next-observability-finops`.

- Base main : `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`
- Distant au départ : `955cb8c5471a42f41d900ac74d3305cb6f63df2d`
- Candidat local conservé : `09164ce7e4ea1bc0e94b420da33580b84c7d07a0`
- Correctif de contact : `8c04f9b9cfab7d80ebb3f0902e96fa159750e6bb`
- HEAD distant après livraison : `51c45be5afd4dfda502d8ca39c0b08968e6748e9`
- Arbre web identique entre le commit technique et le commit documentaire : `29386db30a50f94b6b655f1a815a0ba1cc955ed1`
- Publication fast-forward. Aucun amend, reset, rebase ou force push.

## Sources

Blobs lus : routing guide `3315bbae4757ad42255d16cba47d9e32be2a7842`, template `f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1`, environnements `5d5fa3e50b10060bf9161bac5d22e6650819c477`, product versioning `8bc93e0fafac0f981c446e978a37f5f93d183875`.

Contrats lus dans l'arbre : SEF, roadmap, nommage, décision du 6/12/2026, contrat d'observabilité transverse, contrat physique FinOps, suivi de construction, dernier handoff `fde82abc03f40f60956ac5ab7083c949acdb1982`.

Code lu : `composer-dictation-session.ts`, types, admission, `observation-context.ts`, `usage-accounting.ts`.

## Cause et limite

La tentative DEV `c549102e-e9ee-4524-8082-912fab7482d9` / `d6734041-518f-46d1-8d2f-2711de0db17f` du 14/12/2026 22:53:35 UTC a duré 11354 ms, avec 0 octet, statut failed. Cette durée est compatible avec l'attente de `session.updated`, pas avec le délai de 15 s. Le code n'était pas journalisé. Ce n'est pas une preuve directe du motif fournisseur.

Le transport pouvait perdre une trame arrivée avant l'écouteur, ignorer un envoi sur socket fermé, et compter une ouverture non confirmée comme un contact confirmé.

## Correction livrée

- Les trames précoces sont conservées, file bornée à 8, ordre conservé.
- Une fermeture pendant l'ouverture termine la tentative.
- Un envoi sur socket fermé retourne faux et est tracé.
- Une trame malformée est journalisée sans son contenu.
- `session.created` ne valide pas la configuration.
- `session.updated` n'est accepté que s'il ne contredit pas la transcription demandée : type transcription, PCM 24 kHz, modèle `gpt-live-transcribe`, langue `fr`, détection de tour nulle.
- Un événement tardif ne rouvre pas une session terminale.
- Contact : NONE si le transport est substitué ; UNCERTAIN si la tentative réelle n'a aucune réponse attestée ; CONFIRMED si une réponse ou un événement fournisseur est attesté, y compris un refus. UNKNOWN reste l'état non qualifiable du contrat, non utilisé quand la tentative est qualifiée.
- `providerConfigured` reste distinct. Un contact confirmé n'atteste ni le modèle, ni l'audio, ni la transcription, ni le coût.
- Le coût estimé ne porte que sur le PCM dont l'envoi a retourné vrai. Zéro octet envoyé donne un coût nul inconnu, couverture UNKNOWN, rôle DETAIL, limites `COST_NOT_ATTESTED` et `PCM_SENT_UNATTESTED`. Ce n'est pas une facture de zéro.
- Une transcription avec PCM envoyé est une contribution, couverture PARTIAL, limite `COST_ESTIMATE_NOT_INVOICE`. Aucun token inventé. Le tarif 0.017 USD/min reste celui du cadrage, non présenté comme facturé.
- Les lignes historiques n'ont pas été recalculées. Le modèle comptable général n'a pas changé. Le modèle `gpt-live-transcribe` n'a pas changé. Les délais 10 s et 15 s n'ont pas changé.

## Preuves DETERMINISTIC

- `tests/unit/ml3-composer-dictation-session.test.ts` : 48 tests, exit 0.
- `tests/integration/ml3-composer-dictation-integrated.pg.test.ts` : 9 tests, exit 0. T12 écrit réellement deux observations : transport substitué en contact NONE ; refus fournisseur en contact CONFIRMED, modèle appliqué vide, coût inconnu, une seule ligne par session.
- TypeScript : aucune erreur dans les fichiers de dictée. Des erreurs préexistantes restent dans d'autres tests.
- Lint du fichier de session : un avertissement préexistant, `clearProofDeadline` non utilisé. Exit 0.
- Build Next : réussi. `git diff --check` : propre.

BROWSER : la page projet Adaptive S3 s'ouvre, titre « Conversation du projet », bouton « Dicter un message » présent et non désactivé. La capacité répond `{ ok: true, enabled: true }`. Le bouton n'a pas été actionné. Envoyer n'a pas été actionné. Le compositeur contenait déjà un texte ; il n'a pas été soumis.

REAL : non exécuté. Cursor ne capture pas le microphone par un parcours autorisé. L'unique ouverture est réservée à Morris. L'enveloppe bornée n'a pas été armée, pour ne pas laisser le fonctionnement quotidien sous le régime de qualification.

## Admission vérifiée sans émission

`SFIA_COMPOSER_DICTATION=1`. Aucune variable d'enveloppe. Transport fournisseur vide, donc live. Lane DEV. Clé présente. Empreinte attendue de 16 caractères, correspondante, non imprimée. Les bornes du code sont 60 000 ms et 1 440 000 octets. Schéma DEV : colonnes `accounting_scope_id`, `accounting_role`, `observation_context` présentes. Version `0.0.0-dev`. NO RELEASE.

## Runtime

- SOURCE technique : `8c04f9b9cfab7d80ebb3f0902e96fa159750e6bb`
- HEAD distant : `51c45be5afd4dfda502d8ca39c0b08968e6748e9`
- Arbre web : `29386db30a50f94b6b655f1a815a0ba1cc955ed1`
- BUILD_ID : `LAgowTj62v4Q-czFB5ZGl`
- URL : `http://127.0.0.1:3100`
- Qualif pid 28632, écoute pid 28671
- Lane DEV, schéma 033
- Configuration nominale : flag dictée actif, enveloppe absente
- Retour arrière : rebuild de `10aba7bcc7dd1a26e491b15fb8e48003daacc3b6`, BUILD `EVg2G8B15XPmywuvspghK`
- RECETTE : pid 39419, source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, BUILD `3gfTFBfm5MbMCKmnkIlks`, login HTTP 200, non modifiée

## Gate RECETTE

Ne pas promouvoir `feat/next-observability-finops`.

La source RECETTE attache encore les écouteurs après l'ouverture et ignore un envoi si le socket n'est plus ouvert. Le correctif de transport est applicable sans migration.

Le schéma 032 n'a pas `accounting_scope_id`, `accounting_role` ni `observation_context`. Le classement de contact du candidat DEV ne doit pas être copié tel quel : l'insertion échouerait. Sur RECETTE, le transport peut être corrigé en conservant l'écriture d'observation déjà compatible avec le schéma 032. Les limites textuelles peuvent porter le code d'ouverture. Le contexte de contact attend le schéma 033, ou un gate de migration séparé qui n'est pas demandé ici.

Impact : une dictée RECETTE. Retour arrière : rebuild du BUILD `3gfTFBfm5MbMCKmnkIlks`. Gate Morris distinct, après une transcription DEV réelle réussie.

## Qualification REAL réservée

Une seule ouverture. Phrase non confidentielle : « Ceci est une phrase de test pour la dictée de Studio. » Durée 10 à 15 secondes. Armer `SFIA_DICTATION_PROOF_ENVELOPE=bounded` uniquement pour ce processus, sans l'écrire dans `.env.local`. Ne pas envoyer le message à Nora. Attendu : ouverture, `session.update`, puis `session.updated` ou un code fournisseur journalisé, PCM, texte dans le compositeur, une observation `dict:<sessionId>`, libération. Ensuite retirer l'enveloppe et redémarrer le même build. Aucun second essai.

## Instruction

Lire ce handoff et la source DEV `8c04f9b9cfab7d80ebb3f0902e96fa159750e6bb`, arbre web `29386db30a50f94b6b655f1a815a0ba1cc955ed1`. Vérifier que le contact confirmé n'exige pas `session.updated`, qu'un refus reste une session échouée, qu'un coût absent n'est pas un zéro facturé, qu'aucune ouverture fournisseur n'a été consommée, que l'enveloppe n'est pas armée, et que RECETTE est inchangée.

## Diff initial 955cb8c5..09164ce7e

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

## Diff de consolidation 09164ce7e..8c04f9b9c

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts b/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
index 803f45039..d27c02571 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
@@ -38,7 +38,8 @@ export type DictationTransportLifecycle = {
 };

 export type RealtimeTransport = {
-  send: (payload: Record<string, unknown>) => void;
+  /** `false` means the frame was not handed to an open socket. `void` is not an attestation of send. */
+  send: (payload: Record<string, unknown>) => void | boolean;
   close: () => void;
   /** Register handler for provider JSON events. */
   onEvent: (handler: (event: Record<string, unknown>) => void) => void;
@@ -73,8 +74,18 @@ export type DictationSessionRecord = {
   status: DictationSessionStatus;
   modelRequested: string;
   modelApplied: string | null;
-  /** True only after session.updated. A socket open is not configuration acceptance. */
+  /** True only after an admissible session.updated. A socket open is not configuration acceptance. */
   providerConfigured: boolean;
+  /**
+   * Provider contact is independent of configuration acceptance.
+   * NONE: no real emission, including a substituted transport.
+   * UNCERTAIN: a real attempt without an attested provider response.
+   * CONFIRMED: an attested provider response or event, including an explicit refusal.
+   * UNKNOWN: the attempt cannot be qualified.
+   */
+  providerContact: "NONE" | "CONFIRMED" | "UNCERTAIN" | "UNKNOWN";
+  /** PCM bytes whose socket send returned true. Accepted bytes alone are not this count. */
+  pcmBytesSent: number;
   createdAtMs: number;
   lastActivityAtMs: number;
   pcmBytes: number;
@@ -212,6 +223,12 @@ function clearProofDeadline(sessionId: string): void {
   proofDeadlines.delete(sessionId);
 }

+export function _getDictationSessionForTests(
+  sessionId: string,
+): DictationSessionRecord | null {
+  return sessions.get(sessionId) ?? null;
+}
+
 export function _resetDictationSessionsForTests(): void {
   for (const timer of proofDeadlines.values()) clearTimeout(timer);
   proofDeadlines.clear();
@@ -392,6 +409,8 @@ export async function createDictationSession(input: {
     modelRequested: COMPOSER_DICTATION_MODEL,
     modelApplied: null,
     providerConfigured: false,
+    providerContact: admission.mode === "substituted" ? "NONE" : "UNCERTAIN",
+    pcmBytesSent: 0,
     createdAtMs: now,
     lastActivityAtMs: now,
     pcmBytes: 0,
@@ -454,6 +473,7 @@ export async function createDictationSession(input: {
       };
     }
     record.transport = transport;
+    if (openProvider) attestProviderContact(record);
     let providerReady = false;
     const sessionReady = new Promise<void>((resolve, reject) => {
       const t = setTimeout(() => {
@@ -488,7 +508,14 @@ export async function createDictationSession(input: {
     });
     transport.onEvent((event) => handleProviderEvent(record, event));
     if (!isTerminalStatus(record.status)) {
-      transport.send(buildTranscriptionSessionUpdate());
+      const sent = transport.send(buildTranscriptionSessionUpdate());
+      if (sent === false && !isTerminalStatus(record.status)) {
+        failDictationTransport(record, {
+          step: "session.update",
+          code: "TRANSPORT_NOT_OPEN",
+          message: "socket not open",
+        });
+      }
     }
     await sessionReady;
     // Terminal wins: cancel/fail during wait must not reopen as open.
@@ -514,6 +541,7 @@ export async function createDictationSession(input: {
     ).slice(0, 240);
     const timedOut =
       rawMessage === "SESSION_OPEN_TIMEOUT" || fromTransport?.code === "SESSION_OPEN_TIMEOUT";
+    if (fromTransport?.httpStatus != null) attestProviderContact(record);
     const alreadyTerminal = isTerminalStatus(record.status);
     const code =
       alreadyTerminal && record.errorCode
@@ -549,38 +577,83 @@ export async function createDictationSession(input: {
   }
 }

+function attestProviderContact(session: DictationSessionRecord): void {
+  if (session.emissionMode === "substituted") return;
+  if (session.finopsRecorded) return;
+  session.providerContact = "CONFIRMED";
+}
+
+function acknowledgedTranscriptionConfig(
+  event: Record<string, unknown>,
+): { ok: true; model: string } | { ok: false } {
+  const sessObj =
+    event.session && typeof event.session === "object"
+      ? (event.session as Record<string, unknown>)
+      : null;
+  if (!sessObj) return { ok: true, model: "UNVERIFIED" };
+  if (sessObj.type != null && sessObj.type !== "transcription") return { ok: false };
+  const nested =
+    sessObj.audio && typeof sessObj.audio === "object"
+      ? (sessObj.audio as Record<string, unknown>)
+      : null;
+  const input =
+    nested?.input && typeof nested.input === "object"
+      ? (nested.input as Record<string, unknown>)
+      : null;
+  const format =
+    input?.format && typeof input.format === "object"
+      ? (input.format as Record<string, unknown>)
+      : null;
+  const transcription =
+    input?.transcription && typeof input.transcription === "object"
+      ? (input.transcription as Record<string, unknown>)
+      : null;
+  if (format?.type != null && format.type !== "audio/pcm") return { ok: false };
+  if (format?.rate != null && Number(format.rate) !== COMPOSER_DICTATION_PCM_RATE) {
+    return { ok: false };
+  }
+  if (
+    transcription &&
+    Array.isArray(transcription.languages) &&
+    !transcription.languages.includes("fr")
+  ) {
+    return { ok: false };
+  }
+  if (
+    input &&
+    Object.prototype.hasOwnProperty.call(input, "turn_detection") &&
+    input.turn_detection != null
+  ) {
+    return { ok: false };
+  }
+  const reported = String(sessObj.model ?? transcription?.model ?? "").trim();
+  if (reported && reported !== COMPOSER_DICTATION_MODEL) return { ok: false };
+  return { ok: true, model: reported || "UNVERIFIED" };
+}
+
 function handleProviderEvent(
   session: DictationSessionRecord,
   event: Record<string, unknown>,
 ): void {
+  if (isTerminalStatus(session.status)) return;
+  attestProviderContact(session);
   if (expireIfNeeded(session)) return;
   const type = String(event.type || "");
   touch(session);

-  // E5 — only session.updated acknowledges applied transcription config.
+  // E5 — only an admissible session.updated acknowledges applied transcription config.
   // session.created alone must not open the session as ready.
   if (type === "session.updated") {
-    const sessObj =
-      event.session && typeof event.session === "object"
-        ? (event.session as Record<string, unknown>)
-        : null;
-    const nested =
-      sessObj?.audio && typeof sessObj.audio === "object"
-        ? (sessObj.audio as Record<string, unknown>)
-        : null;
-    const input =
-      nested?.input && typeof nested.input === "object"
-        ? (nested.input as Record<string, unknown>)
-        : null;
-    const transcription =
-      input?.transcription && typeof input.transcription === "object"
-        ? (input.transcription as Record<string, unknown>)
-        : null;
-    const reported = String(
-      sessObj?.model ?? transcription?.model ?? "",
-    ).trim();
-    // Ack without model field → UNVERIFIED (never invent applied = requested).
-    session.modelApplied = reported || "UNVERIFIED";
+    const ack = acknowledgedTranscriptionConfig(event);
+    if (!ack.ok) {
+      failDictationTransport(session, {
+        step: "session.update",
+        code: "SESSION_CONFIGURATION_MISMATCH",
+        message: "SESSION_CONFIGURATION_MISMATCH",
+      });
+      return;
+    }
+    session.modelApplied = ack.model;
     session.providerConfigured = true;
     session.onProviderSessionReady?.();
     return;
@@ -702,7 +775,8 @@ function sendAudioCommit(
     return false;
   }
   try {
-    session.transport.send({ type: "input_audio_buffer.commit" });
+    const sent = session.transport.send({ type: "input_audio_buffer.commit" });
+    if (sent === false) return false;
     session.commitsAwaitingAck += 1;
     session.pcmBytesSinceLastCommit = 0;
     return true;
@@ -778,10 +852,11 @@ export function appendDictationAudio(input: {
     session.nextAudioSeq += 1;
   }
   touch(session);
-  session.transport?.send({
+  const sent = session.transport?.send({
     type: "input_audio_buffer.append",
     audio: input.pcmBase64,
   });
+  if (sent === true) session.pcmBytesSent += raw.length;
   session.pcmBytesSinceLastCommit += raw.length;
   if (session.pcmBytesSinceLastCommit >= autoCommitPcmBytes()) {
     sendAudioCommit(session);
@@ -949,18 +1024,23 @@ async function recordDictationFinops(
   status: "succeeded" | "cancelled" | "partial" | "failed" | "expired",
 ): Promise<void> {
   if (session.finopsRecorded) return;
+  const durationMs = Math.max(0, Date.now() - session.createdAtMs);
+  const substituted = session.emissionMode === "substituted";
+  const configured = session.providerConfigured;
+  const contact = session.providerContact;
+  const pcmBytes = session.pcmBytes;
+  const pcmBytesSent = session.pcmBytesSent;
+  const errorCode = session.errorCode;
+  const modelApplied = session.modelApplied;
   try {
     const { recordProviderUsageObservation, buildIdempotencyKey } = await import(
       "@/domains/conversation/usage-accounting"
     );
-    const durationMs = Math.max(0, Date.now() - session.createdAtMs);
-    const substituted = session.emissionMode === "substituted";
-    const configured = session.providerConfigured;
-    const pcmMinutes =
-      session.pcmBytes / (COMPOSER_DICTATION_PCM_RATE * 2) / 60;
-    // Public tariff verified at cadrage: 0.017 USD/min — estimate from buffered PCM only.
+    const pcmMinutes = pcmBytesSent / (COMPOSER_DICTATION_PCM_RATE * 2) / 60;
+    // Cadrage tariff 0.017 USD/min applies only to PCM whose send was attested.
+    // Accepted bytes and a missing invoice are not a cost of zero.
     const estimatedUsd =
-      substituted || session.pcmBytes === 0
+      substituted || pcmBytesSent === 0
         ? null
         : Math.round(pcmMinutes * 0.017 * 1_000_000) / 1_000_000;
     const observationStatus =
@@ -977,9 +1057,14 @@ async function recordDictationFinops(
       "NO_D3_BEFORE_SEND",
       "TRANSCRIPTION_ONLY",
       `DURATION_MS_${durationMs}`,
-      `PCM_BYTES_${session.pcmBytes}`,
+      `PCM_BYTES_${pcmBytes}`,
+      `PCM_ACCEPTED_${pcmBytes}`,
+      pcmBytesSent > 0 ? `PCM_SENT_${pcmBytesSent}` : "PCM_SENT_UNATTESTED",
+      "PROVIDER_USAGE_UNREPORTED",
+      configured ? "CONFIG_ACCEPTED" : "CONFIG_NOT_ACCEPTED",
+      estimatedUsd == null ? "COST_NOT_ATTESTED" : "COST_ESTIMATE_NOT_INVOICE",
       `STATUS_${status}`,
-      ...(session.errorCode ? [`OPEN_${session.errorCode}`] : []),
+      ...(errorCode ? [`OPEN_${errorCode}`] : []),
       ...(substituted
         ? ["EFFECT_SUBSTITUTED", `LANE_${session.admissionLane}`]
         : ["TARIFF_GPT_LIVE_TRANSCRIBE_ESTIMATED"]),
@@ -989,7 +1074,7 @@ async function recordDictationFinops(
     const lane = process.env.STUDIO_LANE || "DEV";
     const accountingScopeId = `dict:${session.sessionId}`;
     const audioDurationMs = Math.round(
-      (session.pcmBytes / (COMPOSER_DICTATION_PCM_RATE * 2)) * 1000,
+      (pcmBytes / (COMPOSER_DICTATION_PCM_RATE * 2)) * 1000,
     );
     const legacyKey = buildIdempotencyKey({
       granularity: "REQUEST",
@@ -1003,8 +1088,8 @@ async function recordDictationFinops(
     await recordProviderUsageObservation({
       operation: "audio.composer_dictation",
       modelRequested: session.modelRequested,
-      modelApplied: configured ? session.modelApplied : null,
-      errorCategory: session.errorCode,
+      modelApplied: configured ? modelApplied : null,
+      errorCategory: errorCode,
       inputTokens: null,
       outputTokens: null,
       status: observationStatus,
@@ -1017,7 +1102,8 @@ async function recordDictationFinops(
       attemptId: session.emissionAttemptId,
       durationMs,
       accountingScopeId,
-      accountingRole: substituted || !configured || session.pcmBytes === 0 ? "DETAIL" : "CONTRIBUTION",
+      accountingRole:
+        substituted || !configured || pcmBytesSent === 0 ? "DETAIL" : "CONTRIBUTION",
       observedAt: new Date(),
       idempotencyKey: buildAccountingIdempotencyKey({
         lane,
@@ -1029,16 +1115,20 @@ async function recordDictationFinops(
         version: 1,
         mode: substituted ? "SUBSTITUTED" : "LIVE",
         actor: "STUDIO",
-        contact: substituted || !configured ? "NONE" : "CONFIRMED",
+        contact,
         attribution: session.projectId || session.preparationId ? "EXACT" : "PARTIAL",
         basis: "SERVICE_SESSION",
         coverage: "PARTIAL",
         sessionId: session.sessionId,
-        detailReason: substituted ? "SUBSTITUTED" : undefined,
+        detailReason: substituted
+          ? "SUBSTITUTED"
+          : contact === "NONE" || contact === "UNCERTAIN"
+            ? "NO_CONTACT"
+            : undefined,
         serviceMeasures: {
-          audioBytes: session.pcmBytes,
+          audioBytes: pcmBytes,
           audioDurationMs,
-          audioBasis: "PCM_ACCEPTED",
+          audioBasis: pcmBytesSent > 0 ? "PCM_SENT" : "PCM_ACCEPTED",
           sessionOutcome:
             status === "succeeded"
               ? "SUCCEEDED"
@@ -1196,6 +1286,8 @@ function traceDictationFailure(
       parameter: detail.parameter ?? null,
       httpStatus: detail.httpStatus ?? null,
       status: session.status,
+      elapsedMs: Math.max(0, Date.now() - session.createdAtMs),
+      eventType: detail.step,
     }),
   );
 }
@@ -1246,14 +1338,29 @@ type TranscriptionSocket = {
 };

 const SOCKET_OPEN_STATE = 1;
+const MAX_EARLY_PROVIDER_EVENTS = 8;
+
+function traceTransportFrame(code: string): void {
+  console.error(
+    "[composer-dictation]",
+    JSON.stringify({
+      step: "frame",
+      code,
+      eventType: null,
+      httpStatus: null,
+      providerCode: null,
+    }),
+  );
+}

-/** Live socket handshake. A timeout or upgrade error closes the socket before it is returned. */
+/** Live socket handshake. A timeout, close, or upgrade error closes the socket before it is returned. */
 export async function connectTranscriptionSocket(
   ws: TranscriptionSocket,
   openTimeoutMs = 15_000,
 ): Promise<RealtimeTransport> {
   let handler: ((event: Record<string, unknown>) => void) | null = null;
   const earlyEvents: Record<string, unknown>[] = [];
+  let earlyOverflow = false;
   let lifecycle: ((event: DictationTransportLifecycle) => void) | null = null;
   let pendingLifecycle: DictationTransportLifecycle | null = null;
   const emitLife = (event: DictationTransportLifecycle) => {
@@ -1261,12 +1368,24 @@ export async function connectTranscriptionSocket(
     else pendingLifecycle = event;
   };
   ws.on("message", (data: unknown) => {
+    let parsed: Record<string, unknown>;
     try {
-      const parsed = JSON.parse(String(data)) as Record<string, unknown>;
-      if (handler) handler(parsed);
-      else earlyEvents.push(parsed);
+      parsed = JSON.parse(String(data)) as Record<string, unknown>;
     } catch {
-      /* malformed frame: keep the socket, do not invent an event */
+      traceTransportFrame("MALFORMED_FRAME");
+      return;
+    }
+    if (handler) {
+      handler(parsed);
+      return;
+    }
+    if (earlyEvents.length < MAX_EARLY_PROVIDER_EVENTS) {
+      earlyEvents.push(parsed);
+      return;
+    }
+    if (!earlyOverflow) {
+      earlyOverflow = true;
+      traceTransportFrame("EARLY_EVENT_DROPPED");
     }
   });
   ws.on("close", () => {
@@ -1282,26 +1401,34 @@ export async function connectTranscriptionSocket(
   });

   await new Promise<void>((resolve, reject) => {
+    let settled = false;
+    const finish = (err: DictationTransportError | null) => {
+      if (settled) return;
+      settled = true;
+      clearTimeout(timer);
+      if (err) reject(err);
+      else resolve();
+    };
     const timer = setTimeout(() => {
+      finish(new DictationTransportError("REALTIME_OPEN_TIMEOUT", "REALTIME_OPEN_TIMEOUT"));
       try {
         ws.close();
       } catch {
         /* */
       }
-      reject(new DictationTransportError("REALTIME_OPEN_TIMEOUT", "REALTIME_OPEN_TIMEOUT"));
     }, openTimeoutMs);
-    ws.once("open", () => {
-      clearTimeout(timer);
-      resolve();
+    ws.once("open", () => finish(null));
+    ws.once("close", () => {
+      finish(new DictationTransportError("TRANSPORT_CLOSED", "socket closed"));
     });
     ws.once("error", (err: unknown) => {
-      clearTimeout(timer);
+      const classified = classifySocketError(err);
+      finish(classified);
       try {
         ws.close();
       } catch {
         /* */
       }
-      reject(classifySocketError(err));
     });
   });

@@ -1309,9 +1436,10 @@ export async function connectTranscriptionSocket(
     send: (payload) => {
       if (ws.readyState !== SOCKET_OPEN_STATE) {
         emitLife({ code: "TRANSPORT_NOT_OPEN", message: "socket not open" });
-        return;
+        return false;
       }
       ws.send(JSON.stringify(payload));
+      return true;
     },
     close: () => {
       try {
diff --git a/projects/sfia-studio-next/web/tests/integration/ml3-composer-dictation-integrated.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml3-composer-dictation-integrated.pg.test.ts
index 10ef4f884..4321d790b 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml3-composer-dictation-integrated.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml3-composer-dictation-integrated.pg.test.ts
@@ -35,7 +35,7 @@ vi.mock("next/headers", () => ({

 import { eq } from "drizzle-orm";
 import { db } from "@/db/client";
-import { pilots, preparations } from "@/db/schema";
+import { pilots, preparations, providerUsageObservations } from "@/db/schema";
 import { newId } from "@/lib/ids";
 import { createDevTestSession } from "@/domains/identity/session";
 import { createProjectCommand } from "@/domains/preparation/create-project";
@@ -44,7 +44,11 @@ import { POST as createSession } from "@/app/api/projects/[projectId]/dictation/
 import { POST as appendAudio } from "@/app/api/projects/[projectId]/dictation/sessions/[sessionId]/audio/route";
 import { POST as finalizeSession } from "@/app/api/projects/[projectId]/dictation/sessions/[sessionId]/finalize/route";
 import { POST as cancelSession } from "@/app/api/projects/[projectId]/dictation/sessions/[sessionId]/cancel/route";
-import { _resetDictationSessionsForTests } from "@/domains/conversation/composer-dictation-session";
+import {
+  _resetDictationSessionsForTests,
+  createDictationSession,
+} from "@/domains/conversation/composer-dictation-session";
+import { openAiKeyFingerprint } from "@/lib/openai-lane-guard";
 import {
   _resetDictationFixtureRegistry,
   getDictationFixtureTransport,
@@ -366,7 +370,7 @@ describe("PG REAL — ML3 composer dictation integrated (T01–T11)", () => {
       .mockResolvedValue({
         id: "obs-test",
         created: true,
-      } as Awaited<ReturnType<typeof usageAccounting.recordProviderUsageObservation>>);
+      } as unknown as Awaited<ReturnType<typeof usageAccounting.recordProviderUsageObservation>>);

     const { projectId } = await seedOwnedProject("ml3-dict-t11");
     const created = await postCreateSession(projectId, {
@@ -404,4 +408,142 @@ describe("PG REAL — ML3 composer dictation integrated (T01–T11)", () => {
     expect(call?.[0]?.projectId).toBe(projectId);
     spy.mockRestore();
   });
+
+  it("T12 — the usage writer persists one contact-qualified dictation row", async () => {
+    const { projectId, pilotId } = await seedOwnedProject("ml3-dict-t12");
+    const created = await postCreateSession(projectId, {
+      baselineDraft: "fin",
+      conversationKey: projectId,
+    });
+    expect(created.body.ok).toBe(true);
+    const sid = created.body.sessionId!;
+    const fx = getDictationFixtureTransport(sid)!;
+    await postAppend(projectId, sid, { pcmBase64: PCM, seq: 0 });
+    fx.push({
+      type: "conversation.item.input_audio_transcription.completed",
+      item_id: "fin_item",
+      transcript: "observé",
+    });
+    const fin = finalizeSession(
+      new Request(
+        `http://127.0.0.1:3100/api/projects/${projectId}/dictation/sessions/${sid}/finalize`,
+        { method: "POST" },
+      ),
+      { params: Promise.resolve({ projectId, sessionId: sid }) },
+    );
+    await new Promise((r) => setTimeout(r, 5));
+    fx.push({
+      type: "conversation.item.input_audio_transcription.completed",
+      item_id: "fixture_item_1",
+      transcript: "",
+    });
+    expect((await fin).status).toBeLessThan(500);
+    await vi.waitFor(async () => {
+      const rows = await db
+        .select()
+        .from(providerUsageObservations)
+        .where(eq(providerUsageObservations.accountingScopeId, `dict:${sid}`));
+      expect(rows).toHaveLength(1);
+    });
+    const substituted = (
+      await db
+        .select()
+        .from(providerUsageObservations)
+        .where(eq(providerUsageObservations.accountingScopeId, `dict:${sid}`))
+    )[0];
+    expect(substituted?.operation).toBe("audio.composer_dictation");
+    expect(substituted?.granularity).toBe("SERVICE_SESSION");
+    expect(substituted?.accountingRole).toBe("DETAIL");
+    expect(substituted?.estimatedCostUsd).toBeNull();
+    expect(substituted?.costCoverage).toBe("UNKNOWN");
+    expect(substituted?.inputTokens).toBeNull();
+    const substitutedContext = substituted?.observationContext as { contact?: string; mode?: string };
+    expect(substitutedContext.contact).toBe("NONE");
+    expect(substitutedContext.mode).toBe("SUBSTITUTED");
+    expect(substituted?.limitsJson).toContain("COST_NOT_ATTESTED");
+    expect(substituted?.limitsJson).toContain("PCM_SENT_UNATTESTED");
+
+    const key = "sk-dictation-pg-not-a-provider-call";
+    let handler: ((event: Record<string, unknown>) => void) | null = null;
+    const refused = await createDictationSession({
+      pilotId,
+      projectId,
+      conversationKey: projectId,
+      baselineDraft: "",
+      env: {
+        NODE_ENV: "test",
+        SFIA_COMPOSER_DICTATION: "1",
+        STUDIO_LANE: "DEV",
+        SFIA_DICTATION_TRANSPORT: "live",
+        VITEST: "true",
+        OPENAI_API_KEY: key,
+        SFIA_OPENAI_EXPECTED_KEY_FP: openAiKeyFingerprint(key),
+      },
+      transportFactory: async () => ({
+        send: (payload) => {
+          if (payload.type === "session.update") {
+            queueMicrotask(() =>
+              handler?.({
+                type: "error",
+                error: {
+                  type: "invalid_request_error",
+                  code: "invalid_value",
+                  message: "rejected",
+                  param: "session.type",
+                },
+              }),
+            );
+          }
+          return true;
+        },
+        close: () => undefined,
+        onEvent: (next) => {
+          handler = next;
+        },
+      }),
+    });
+    expect(refused.ok).toBe(false);
+    if (refused.ok) return;
+    expect(refused.code).toBe("SESSION_PARAMETER_INVALID");
+    const refusedScope = (
+      await db
+        .select({ sessionId: providerUsageObservations.accountingScopeId })
+        .from(providerUsageObservations)
+        .where(eq(providerUsageObservations.projectId, projectId))
+    ).map((row) => row.sessionId);
+    await vi.waitFor(async () => {
+      const rows = await db
+        .select()
+        .from(providerUsageObservations)
+        .where(eq(providerUsageObservations.projectId, projectId));
+      expect(rows.filter((row) => row.operation === "audio.composer_dictation")).toHaveLength(2);
+    });
+    const liveRows = await db
+      .select()
+      .from(providerUsageObservations)
+      .where(eq(providerUsageObservations.projectId, projectId));
+    const live = liveRows.find(
+      (row) =>
+        row.operation === "audio.composer_dictation" &&
+        row.accountingScopeId !== `dict:${sid}`,
+    );
+    expect(live?.accountingRole).toBe("DETAIL");
+    expect(live?.errorCategory).toBe("SESSION_PARAMETER_INVALID");
+    expect(live?.modelApplied).toBeNull();
+    expect(live?.estimatedCostUsd).toBeNull();
+    expect(live?.costCoverage).toBe("UNKNOWN");
+    expect(live?.granularity).toBe("SERVICE_SESSION");
+    const liveContext = live?.observationContext as { contact?: string; mode?: string };
+    expect(liveContext.contact).toBe("CONFIRMED");
+    expect(liveContext.mode).toBe("LIVE");
+    expect(live?.limitsJson).toContain("CONFIG_NOT_ACCEPTED");
+    expect(live?.limitsJson).toContain("COST_NOT_ATTESTED");
+    expect(live?.limitsJson).not.toContain("HTTP_ATTEMPT_CORRELATION_ONLY");
+    expect(refusedScope.length).toBeGreaterThan(0);
+    const again = await db
+      .select()
+      .from(providerUsageObservations)
+      .where(eq(providerUsageObservations.accountingScopeId, live?.accountingScopeId ?? ""));
+    expect(again).toHaveLength(1);
+  });
 });
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts b/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
index eb6f7693a..60bfaf984 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
@@ -3,6 +3,7 @@ import { join } from "node:path";
 import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 import {
   _claimBoundedProofProviderOpenForTests,
+  _getDictationSessionForTests,
   _resetDictationSessionsForTests,
   appendDictationAudio,
   buildTranscriptionSessionUpdate,
@@ -12,10 +13,25 @@ import {
   describeDictationProviderFailure,
   finalizeDictationSession,
   transcriptionSocketHeaders,
+  type DictationTransportLifecycle,
   type RealtimeTransport,
 } from "@/domains/conversation/composer-dictation-session";
 import { admitDictationProviderEmission } from "@/domains/conversation/composer-dictation-admission";
 import { openAiKeyFingerprint } from "@/lib/openai-lane-guard";
+import * as usageAccounting from "@/domains/conversation/usage-accounting";
+
+function liveDictationEnv(): NodeJS.ProcessEnv {
+  const key = "sk-dictation-unit-not-a-provider-call";
+  return {
+    NODE_ENV: "test",
+    SFIA_COMPOSER_DICTATION: "1",
+    STUDIO_LANE: "DEV",
+    SFIA_DICTATION_TRANSPORT: "live",
+    VITEST: "true",
+    OPENAI_API_KEY: key,
+    SFIA_OPENAI_EXPECTED_KEY_FP: openAiKeyFingerprint(key),
+  };
+}

 function delayedCommitTransport(delayMs = 75): {
   transport: RealtimeTransport;
@@ -1258,6 +1274,65 @@ describe("GA transcription transport", () => {
     transport.onEvent((event) => seen.push(String(event.type)));
     expect(seen).toEqual(["session.created"]);
   });
+
+  it("rejects a close that arrives before the socket opens", async () => {
+    const ws = {
+      readyState: 0,
+      send: () => undefined,
+      close: () => undefined,
+      once: (event: string, cb: (...args: unknown[]) => void) => {
+        if (event === "close") queueMicrotask(() => cb());
+      },
+      on: () => undefined,
+    };
+    await expect(connectTranscriptionSocket(ws, 5_000)).rejects.toMatchObject({
+      code: "TRANSPORT_CLOSED",
+    });
+  });
+
+  it("reports a send attempted while the socket is closed", async () => {
+    const ws = {
+      readyState: 1,
+      send: () => undefined,
+      close: () => undefined,
+      once: (event: string, cb: (...args: unknown[]) => void) => {
+        if (event === "open") queueMicrotask(() => cb());
+      },
+      on: () => undefined,
+    };
+    const transport = await connectTranscriptionSocket(ws, 1_000);
+    ws.readyState = 3;
+    const seen: string[] = [];
+    transport.onLifecycle?.((event) => seen.push(event.code));
+    expect(transport.send({ type: "session.update" })).toBe(false);
+    expect(seen).toEqual(["TRANSPORT_NOT_OPEN"]);
+  });
+
+  it("logs a malformed frame without its raw contents", async () => {
+    const raw = "not-json secret-audio sk-live-should-not-appear";
+    const errors: string[] = [];
+    const spy = vi.spyOn(console, "error").mockImplementation((...args: unknown[]) => {
+      errors.push(args.map(String).join(" "));
+    });
+    const ws = {
+      readyState: 1,
+      send: () => undefined,
+      close: () => undefined,
+      once: (event: string, cb: (...args: unknown[]) => void) => {
+        if (event === "open") queueMicrotask(() => cb());
+      },
+      on: (event: string, cb: (...args: unknown[]) => void) => {
+        if (event === "message") cb(raw);
+      },
+    };
+    await connectTranscriptionSocket(ws, 1_000);
+    spy.mockRestore();
+    const line = errors.find((entry) => entry.includes("MALFORMED_FRAME"));
+    expect(line).toBeTruthy();
+    expect(line).not.toContain("secret-audio");
+    expect(line).not.toContain("sk-live");
+    expect(line).not.toContain("not-json");
+  });
 });

 describe("dictation transport lifecycle", () => {
@@ -1274,20 +1349,22 @@ describe("dictation transport lifecycle", () => {
   });

   it("fails an open session when the socket closes and ignores a later transcript", async () => {
-    let lifecycle: ((event: { code: string; message: string }) => void) | null = null;
-    let handler: ((event: Record<string, unknown>) => void) | null = null;
+    const slot: {
+      lifecycle: ((event: DictationTransportLifecycle) => void) | null;
+      handler: ((event: Record<string, unknown>) => void) | null;
+    } = { lifecycle: null, handler: null };
     const transport: RealtimeTransport = {
       send: (payload) => {
         if (payload.type === "session.update") {
-          queueMicrotask(() => handler?.({ type: "session.updated" }));
+          queueMicrotask(() => slot.handler?.({ type: "session.updated" }));
         }
       },
       close: () => undefined,
       onEvent: (next) => {
-        handler = next;
+        slot.handler = next;
       },
       onLifecycle: (next) => {
-        lifecycle = next;
+        slot.lifecycle = next;
       },
     };
     const created = await createDictationSession({
@@ -1299,16 +1376,16 @@ describe("dictation transport lifecycle", () => {
     });
     expect(created.ok).toBe(true);
     if (!created.ok) return;
-    lifecycle?.({ code: "TRANSPORT_CLOSED", message: "socket closed" });
+    slot.lifecycle?.({ code: "TRANSPORT_CLOSED", message: "socket closed" });
     expect(created.session.status).toBe("failed");
     expect(created.session.errorCode).toBe("TRANSPORT_CLOSED");
-    handler?.({
+    slot.handler?.({
       type: "conversation.item.input_audio_transcription.delta",
       item_id: "late",
       delta: "tardif",
     });
     expect(created.session.draft.provisionalByItem.late).toBeUndefined();
-    lifecycle?.({ code: "TRANSPORT_CLOSED", message: "again" });
+    slot.lifecycle?.({ code: "TRANSPORT_CLOSED", message: "again" });
     expect(created.session.status).toBe("failed");
   });

@@ -1348,3 +1425,429 @@ describe("dictation transport lifecycle", () => {
     expect(created.message).not.toContain("[object Object]");
   });
 });
+
+describe("dictation provider contact", () => {
+  beforeEach(() => {
+    _resetDictationSessionsForTests();
+  });
+
+  afterEach(() => {
+    _resetDictationSessionsForTests();
+    vi.restoreAllMocks();
+  });
+
+  function observationSpy() {
+    return vi.spyOn(usageAccounting, "recordProviderUsageObservation").mockResolvedValue({
+      inserted: true,
+      id: "obs-unit",
+    });
+  }
+
+  it("returns an early provider refusal without waiting ten seconds", async () => {
+    const spy = observationSpy();
+    const ws = {
+      readyState: 1,
+      send: () => undefined,
+      close: () => {
+        ws.readyState = 3;
+      },
+      once: (event: string, cb: (...args: unknown[]) => void) => {
+        if (event === "open") queueMicrotask(() => cb());
+      },
+      on: (event: string, cb: (...args: unknown[]) => void) => {
+        if (event === "message") {
+          cb(
+            JSON.stringify({
+              type: "error",
+              error: {
+                type: "invalid_request_error",
+                code: "invalid_value",
+                message: "rejected",
+                param: "session.type",
+              },
+            }),
+          );
+        }
+      },
+    };
+    const transport = await connectTranscriptionSocket(ws, 1_000);
+    const started = Date.now();
+    const created = await createDictationSession({
+      pilotId: "pilot-early-error",
+      projectId: "proj-early-error",
+      conversationKey: "proj-early-error",
+      baselineDraft: "",
+      env: liveDictationEnv(),
+      transportFactory: async () => transport,
+    });
+    expect(Date.now() - started).toBeLessThan(1_500);
+    expect(created.ok).toBe(false);
+    if (created.ok) return;
+    expect(created.code).toBe("SESSION_PARAMETER_INVALID");
+    await vi.waitFor(() => expect(spy).toHaveBeenCalled());
+    const input = spy.mock.calls[0]?.[0];
+    expect(input?.observationContext?.contact).toBe("CONFIRMED");
+    expect(input?.modelApplied).toBeNull();
+    expect(input?.errorCategory).toBe("SESSION_PARAMETER_INVALID");
+    expect(input?.accountingRole).toBe("DETAIL");
+    expect(input?.estimatedCostUsd).toBeNull();
+    expect(input?.costCoverage).toBe("UNKNOWN");
+    expect(input?.limits).toContain("CONFIG_NOT_ACCEPTED");
+    expect(input?.limits).toContain("COST_NOT_ATTESTED");
+    expect(input?.limits).not.toContain("HTTP_ATTEMPT_CORRELATION_ONLY");
+    expect(input?.granularity).toBe("SERVICE_SESSION");
+    expect(input?.accountingScopeId).toMatch(/^dict:/);
+  });
+
+  it("keeps a live attempt with no provider event uncertain", async () => {
+    const spy = observationSpy();
+    let captured = "";
+    let resolveTransport: (transport: RealtimeTransport) => void = () => undefined;
+    const gate = new Promise<RealtimeTransport>((resolve) => {
+      resolveTransport = resolve;
+    });
+    const pending = createDictationSession({
+      pilotId: "pilot-uncertain",
+      projectId: "proj-uncertain",
+      conversationKey: "proj-uncertain",
+      baselineDraft: "",
+      env: liveDictationEnv(),
+      transportFactory: async (input) => {
+        captured = input.sessionId;
+        return gate;
+      },
+    });
+    await new Promise((r) => setTimeout(r, 5));
+    cancelDictationSession({
+      sessionId: captured,
+      pilotId: "pilot-uncertain",
+      projectId: "proj-uncertain",
+    });
+    resolveTransport({
+      send: () => false,
+      close: () => undefined,
+      onEvent: () => undefined,
+    });
+    const created = await pending;
+    expect(created.ok).toBe(false);
+    if (created.ok) return;
+    expect(created.code).toBe("CANCELLED_DURING_OPEN");
+    await vi.waitFor(() => expect(spy).toHaveBeenCalled());
+    const input = spy.mock.calls[0]?.[0];
+    expect(input?.observationContext?.contact).toBe("UNCERTAIN");
+    expect(input?.observationContext?.detailReason).toBe("NO_CONTACT");
+    expect(input?.accountingRole).toBe("DETAIL");
+    expect(input?.estimatedCostUsd).toBeNull();
+    expect(spy).toHaveBeenCalledTimes(1);
+  });
+
+  it("does not treat a closed-socket send as an open session", async () => {
+    const started = Date.now();
+    const created = await createDictationSession({
+      pilotId: "pilot-not-open",
+      projectId: "proj-not-open",
+      conversationKey: "proj-not-open",
+      baselineDraft: "",
+      env: liveDictationEnv(),
+      transportFactory: async () => ({
+        send: () => false,
+        close: () => undefined,
+        onEvent: () => undefined,
+      }),
+    });
+    expect(Date.now() - started).toBeLessThan(1_500);
+    expect(created.ok).toBe(false);
+    if (created.ok) return;
+    expect(created.code).toBe("TRANSPORT_NOT_OPEN");
+  });
+
+  it("rejects a session.updated that does not match the requested transcription", async () => {
+    let handler: ((event: Record<string, unknown>) => void) | null = null;
+    const created = await createDictationSession({
+      pilotId: "pilot-mismatch",
+      projectId: "proj-mismatch",
+      conversationKey: "proj-mismatch",
+      baselineDraft: "",
+      env: liveDictationEnv(),
+      transportFactory: async () => ({
+        send: (payload) => {
+          if (payload.type === "session.update") {
+            queueMicrotask(() =>
+              handler?.({
+                type: "session.updated",
+                session: { type: "realtime", model: "gpt-realtime" },
+              }),
+            );
+          }
+          return true;
+        },
+        close: () => undefined,
+        onEvent: (next) => {
+          handler = next;
+        },
+      }),
+    });
+    expect(created.ok).toBe(false);
+    if (created.ok) return;
+    expect(created.code).toBe("SESSION_CONFIGURATION_MISMATCH");
+  });
+
+  it("accepts session.updated only when it matches the requested transcription", async () => {
+    let handler: ((event: Record<string, unknown>) => void) | null = null;
+    const created = await createDictationSession({
+      pilotId: "pilot-match",
+      projectId: "proj-match",
+      conversationKey: "proj-match",
+      baselineDraft: "",
+      env: liveDictationEnv(),
+      transportFactory: async () => ({
+        send: (payload) => {
+          if (payload.type === "session.update") {
+            queueMicrotask(() =>
+              handler?.({
+                type: "session.created",
+              }),
+            );
+            queueMicrotask(() =>
+              handler?.({
+                type: "session.updated",
+                session: {
+                  type: "transcription",
+                  audio: {
+                    input: {
+                      format: { type: "audio/pcm", rate: 24000 },
+                      transcription: { model: "gpt-live-transcribe", languages: ["fr"] },
+                      turn_detection: null,
+                    },
+                  },
+                },
+              }),
+            );
+          }
+          return true;
+        },
+        close: () => undefined,
+        onEvent: (next) => {
+          handler = next;
+        },
+      }),
+    });
+    expect(created.ok).toBe(true);
+    if (!created.ok) return;
+    expect(created.session.status).toBe("open");
+    expect(created.session.providerConfigured).toBe(true);
+    expect(created.session.providerContact).toBe("CONFIRMED");
+    expect(created.session.modelApplied).toBe("gpt-live-transcribe");
+  });
+
+  it("records an accepted configuration without audio as detail, not a known cost", async () => {
+    const spy = observationSpy();
+    let handler: ((event: Record<string, unknown>) => void) | null = null;
+    const created = await createDictationSession({
+      pilotId: "pilot-no-audio",
+      projectId: "proj-no-audio",
+      conversationKey: "proj-no-audio",
+      baselineDraft: "",
+      env: liveDictationEnv(),
+      transportFactory: async () => ({
+        send: (payload) => {
+          if (payload.type === "session.update") {
+            queueMicrotask(() => handler?.({ type: "session.updated" }));
+          }
+          return true;
+        },
+        close: () => undefined,
+        onEvent: (next) => {
+          handler = next;
+        },
+      }),
+    });
+    expect(created.ok).toBe(true);
+    if (!created.ok) return;
+    expect(created.session.providerConfigured).toBe(true);
+    expect(created.session.pcmBytesSent).toBe(0);
+    cancelDictationSession({
+      sessionId: created.session.sessionId,
+      pilotId: "pilot-no-audio",
+      projectId: "proj-no-audio",
+    });
+    await vi.waitFor(() => expect(spy).toHaveBeenCalled());
+    const input = spy.mock.calls[0]?.[0];
+    expect(input?.observationContext?.contact).toBe("CONFIRMED");
+    expect(input?.modelApplied).toBe("UNVERIFIED");
+    expect(input?.accountingRole).toBe("DETAIL");
+    expect(input?.estimatedCostUsd).toBeNull();
+    expect(input?.costCoverage).toBe("UNKNOWN");
+    expect(input?.limits).toContain("CONFIG_ACCEPTED");
+    expect(input?.limits).toContain("COST_NOT_ATTESTED");
+    expect(input?.limits).toContain("PCM_SENT_UNATTESTED");
+  });
+
+  it("records one contribution when sent audio produced a transcript", async () => {
+    const spy = observationSpy();
+    let handler: ((event: Record<string, unknown>) => void) | null = null;
+    const created = await createDictationSession({
+      pilotId: "pilot-transcript",
+      projectId: "proj-transcript",
+      conversationKey: "proj-transcript",
+      baselineDraft: "",
+      env: liveDictationEnv(),
+      transportFactory: async () => ({
+        send: (payload) => {
+          if (payload.type === "session.update") {
+            queueMicrotask(() =>
+              handler?.({
+                type: "session.updated",
+                session: {
+                  type: "transcription",
+                  audio: {
+                    input: {
+                      transcription: { model: "gpt-live-transcribe" },
+                    },
+                  },
+                },
+              }),
+            );
+          }
+          if (payload.type === "input_audio_buffer.commit") {
+            queueMicrotask(() => {
+              handler?.({ type: "input_audio_buffer.committed", item_id: "said" });
+              handler?.({
+                type: "conversation.item.input_audio_transcription.completed",
+                item_id: "said",
+                transcript: "phrase de test",
+              });
+            });
+          }
+          return true;
+        },
+        close: () => undefined,
+        onEvent: (next) => {
+          handler = next;
+        },
+      }),
+    });
+    expect(created.ok).toBe(true);
+    if (!created.ok) return;
+    const appended = appendDictationAudio({
+      sessionId: created.session.sessionId,
+      pilotId: "pilot-transcript",
+      projectId: "proj-transcript",
+      pcmBase64: Buffer.alloc(3200, 1).toString("base64"),
+      seq: 0,
+    });
+    expect(appended.ok).toBe(true);
+    expect(created.session.pcmBytesSent).toBe(3200);
+    const fin = await finalizeDictationSession({
+      sessionId: created.session.sessionId,
+      pilotId: "pilot-transcript",
+      projectId: "proj-transcript",
+    });
+    expect(fin.ok).toBe(true);
+    if (!fin.ok) return;
+    expect(fin.transcript).toContain("phrase de test");
+    await vi.waitFor(() => expect(spy).toHaveBeenCalled());
+    expect(spy).toHaveBeenCalledTimes(1);
+    const input = spy.mock.calls[0]?.[0];
+    expect(input?.observationContext?.contact).toBe("CONFIRMED");
+    expect(input?.modelApplied).toBe("gpt-live-transcribe");
+    expect(input?.accountingRole).toBe("CONTRIBUTION");
+    expect(input?.estimatedCostUsd).toBeGreaterThan(0);
+    expect(input?.costCoverage).toBe("PARTIAL");
+    expect(input?.inputTokens).toBeNull();
+    expect(input?.outputTokens).toBeNull();
+    expect(input?.limits).toContain("COST_ESTIMATE_NOT_INVOICE");
+    expect(input?.limits).toContain("PROVIDER_USAGE_UNREPORTED");
+    expect(input?.observationContext?.serviceMeasures?.audioBasis).toBe("PCM_SENT");
+  });
+
+  it("ignores a late session.updated after the attempt has failed", async () => {
+    const slot: {
+      handler: ((event: Record<string, unknown>) => void) | null;
+      lifecycle: ((event: DictationTransportLifecycle) => void) | null;
+      sessionId: string;
+    } = { handler: null, lifecycle: null, sessionId: "" };
+    const created = await createDictationSession({
+      pilotId: "pilot-late",
+      projectId: "proj-late",
+      conversationKey: "proj-late",
+      baselineDraft: "",
+      env: liveDictationEnv(),
+      transportFactory: async (input) => {
+        slot.sessionId = input.sessionId;
+        return {
+          send: (payload: Record<string, unknown>) => {
+            if (payload.type === "session.update") {
+              queueMicrotask(() =>
+                slot.lifecycle?.({ code: "TRANSPORT_CLOSED", message: "socket closed" }),
+              );
+            }
+            return true;
+          },
+          close: () => undefined,
+          onEvent: (next: (event: Record<string, unknown>) => void) => {
+            slot.handler = next;
+          },
+          onLifecycle: (next: (event: DictationTransportLifecycle) => void) => {
+            slot.lifecycle = next;
+          },
+        };
+      },
+    });
+    expect(created.ok).toBe(false);
+    if (created.ok) return;
+    expect(created.code).toBe("TRANSPORT_CLOSED");
+    const session = _getDictationSessionForTests(slot.sessionId);
+    expect(session?.status).toBe("failed");
+    expect(session?.providerConfigured).toBe(false);
+    expect(session?.providerContact).toBe("UNCERTAIN");
+    slot.handler?.({
+      type: "session.updated",
+      session: { type: "transcription", model: "gpt-live-transcribe" },
+    });
+    slot.handler?.({
+      type: "conversation.item.input_audio_transcription.delta",
+      item_id: "late",
+      delta: "trop tard",
+    });
+    expect(session?.status).toBe("failed");
+    expect(session?.providerConfigured).toBe(false);
+    expect(session?.providerContact).toBe("UNCERTAIN");
+    expect(session?.draft.provisionalByItem.late).toBeUndefined();
+  });
+
+  it("keeps substituted transport at contact NONE", async () => {
+    const spy = observationSpy();
+    const mock = mockTransport();
+    const created = await createDictationSession({
+      pilotId: "pilot-sub",
+      projectId: "proj-sub",
+      conversationKey: "proj-sub",
+      baselineDraft: "",
+      env: {
+        NODE_ENV: "test",
+        SFIA_COMPOSER_DICTATION: "1",
+        STUDIO_LANE: "DEV",
+        SFIA_DICTATION_TRANSPORT: "fixture",
+        VITEST: "true",
+      },
+      transportFactory: async () => mock.transport,
+    });
+    expect(created.ok).toBe(true);
+    if (!created.ok) return;
+    expect(created.session.providerContact).toBe("NONE");
+    expect(created.session.providerConfigured).toBe(true);
+    cancelDictationSession({
+      sessionId: created.session.sessionId,
+      pilotId: "pilot-sub",
+      projectId: "proj-sub",
+    });
+    await vi.waitFor(() => expect(spy).toHaveBeenCalled());
+    const input = spy.mock.calls[0]?.[0];
+    expect(input?.observationContext?.contact).toBe("NONE");
+    expect(input?.observationContext?.mode).toBe("SUBSTITUTED");
+    expect(input?.accountingRole).toBe("DETAIL");
+    expect(input?.estimatedCostUsd).toBeNull();
+    expect(input?.limits).toContain("HTTP_ATTEMPT_CORRELATION_ONLY");
+  });
+});
```

## Diff documentaire 8c04f9b9c..51c45be5a

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 196c8e86d..0d3c1aebd 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,6 +1,6 @@
-## ÉTAT COURANT — 15/12/2026 — dictée, cause d'expiration
+## ÉTAT COURANT — 15/12/2026 — dictée livrée sur DEV, REAL réservé

-La tentative DEV `dict:c549102e-e9ee-4524-8082-912fab7482d9` a duré 11354 ms, sans audio, statut failed. Ce délai correspond à l'attente de `session.updated` (10 s) après ouverture du socket, pas au délai de 15 s. Le code d'erreur n'était pas journalisé. Une ouverture échouée était comptée comme un contact confirmé. Correctif local, non livré. RECETTE non modifiée. Aucune nouvelle session fournisseur. REAL NOT PROVEN.
+Le contact fournisseur n'est plus déduit de l'acceptation de `session.updated`. Un refus explicite est un contact confirmé et une session échouée. Une tentative sans réponse attestée reste incertaine. Un buffer non envoyé n'est pas un coût connu. Source servie `8c04f9b9cfab7d80ebb3f0902e96fa159750e6bb`. Arbre web `29386db30a50f94b6b655f1a815a0ba1cc955ed1`. BUILD_ID `LAgowTj62v4Q-czFB5ZGl`. DEV `http://127.0.0.1:3100`, écoute pid 28671. Le micro est proposé. Aucune session fournisseur ouverte dans ce cycle. L'enveloppe `SFIA_DICTATION_PROOF_ENVELOPE` n'est pas armée. `SFIA_COMPOSER_DICTATION=1` conservé. RECETTE pid 39419, source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, schéma 032, non modifiée. Version `0.0.0-dev`. NO RELEASE. REAL NOT PROVEN.

 ## ÉTAT COURANT — 14/12/2026 — clôture conversationnelle livrée

```
