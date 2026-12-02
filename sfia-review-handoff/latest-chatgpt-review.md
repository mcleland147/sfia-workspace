# Review Pack FULL — Studio Next — dictée, essai LIVE borné

Date du rapport : 2026-12-02, 11:21 Europe/Paris.
Cycle : 8 — Delivery / implémentation. Même cycle. GO LIVE borné exécuté, puis arrêté au premier défaut.
Profil : Critical.
Typologie : INC.
Review pack : réécrit pour ce seul cycle. Niveau FULL.

## 1. Local Git Truth Check

Dépôt : mcleland147/sfia-workspace.
Worktree : /Users/morris/Projects/sfia-wt-next-dictation-20261202.
Branche : fix/next-composer-dictation.
Base main : 6042d4ff1ca8ac42f0f66f1486b0520f952fa548.
Arbre de base : 97ff94e5bb46b899d33098a4d2dbf555dc63d167.
Commit de cadrage : ade156458be561e5352ceb3deaf867cecb462a9f.
Arbre de cadrage : 3bf74e038936fb3af06379087d150debe1a1cf8b.
HEAD final : dba50a0252e382df7128a5d0d95d422ad96f5ff4.
Arbre final : 3c0d5df6722358e1d6f108ab38c5029ce950a05f.
Parent du HEAD : ade15645.
Aucun push projet. Aucune PR. Aucun merge. main non modifié. RECETTE non modifiée.

Identité ade15645 : Morris Cleland <morris@MacBook-Air.local>.
Identité dba50a02 : mcleland147 <m.cleland@live.fr>.
La configuration Git n'a pas été modifiée.

## 2. Diagnostic déjà établi

Le build Next remplace bufferutil par un module vide. Sans WS_NO_BUFFER_UTIL, ws appelle mask sur ce module pour une trame d'au moins 48 octets et lève mask is not a function avant session.update. Le module de session pose la variable avant le chargement de ws. Aucun appel fournisseur dans cette régularisation.

## 3. Garde d'essai

SFIA_DICTATION_PROOF_ENVELOPE=bounded, dans le module de session existant.

- Une ouverture fournisseur pour tout le processus. Le compteur est incrémenté avant la socket. Une seconde création LIVE, même pour un autre Pilote et après la fin de la première, retourne PROOF_PROVIDER_OPEN_EXHAUSTED et n'appelle pas openOpenAiTranscriptionTransport.
- 1 440 000 octets PCM. Le plafond est appliqué après input.limits : un appelant ne peut pas l'élargir. L'octet suivant reçoit BUFFER_LIMIT.
- À 60 000 ms après la création, un setTimeout ferme la socket, pose le statut expired et le code PROOF_DEADLINE. Le processus Studio n'est pas tué : le brouillon reste lisible. Le timer est unref, donc il ne maintient pas un processus court en vie, et il s'exécute tant que le serveur tourne.
- L'ouvreur contient un seul new WebSocket et aucun retry. Le catch d'ouverture ne relance pas la socket.
- Sans la variable, les limites produit restent 10 minutes et environ 12 minutes de PCM.

Tests : le second essai LIVE est refusé après consommation du seul jeton, sans socket. Le timer fictif à 60 secondes ferme le transport substitué. Les limites élargies par l'appelant restent plafonnées.

## 4. Build final

Next 15.5.29. BUILD_ID BaysvOY_WnQacjaMMERwP. Exit 0.
Le chunk serveur 8331.js contient, à l'initialisation du module de session :

process.env.WS_NO_BUFFER_UTIL||(process.env.WS_NO_BUFFER_UTIL="1")

Cette affectation précède l'URL wss://api.openai.com/v1/realtime?intent=transcription dans le même chunk. Les chunks ws conservent le test if (!process.env.WS_NO_BUFFER_UTIL) avant l'appel à bufferutil.mask.

Sonde locale antérieure, build emFzUN6y5UxsrZlM9jK8-, non rejouée : une trame de 150 octets. La route de sonde n'est pas dans les commits.

## 5. Tests

Vitest 40/40 :
- tests/unit/ml3-composer-dictation-client-seq-contract.test.ts
- tests/unit/ml3-composer-dictation-reducer.test.ts
- tests/unit/ml3-composer-dictation-session.test.ts

Aucun test d'intégration PostgreSQL. Aucune base 5433, 5434 ou 5436. Port 3101 libre. RECETTE node 17887 sur 127.0.0.1:3200.

## 6. Diff exact ade156458be561e5352ceb3deaf867cecb462a9f

Six fichiers. Une ligne dont le seul contenu est `[ ]` remplace l'espace unique d'une ligne de contexte vide du diff unifié. Toutes les autres lignes sont identiques à git show.

```
diff --git a/projects/sfia-studio-next/construction/as-built/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md b/projects/sfia-studio-next/construction/as-built/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md
index 364bf87e..1e383806 100644
--- a/projects/sfia-studio-next/construction/as-built/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md
+++ b/projects/sfia-studio-next/construction/as-built/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md
@@ -21,6 +21,12 @@ Le socket d'ouverture n'envoie plus le header `OpenAI-Beta`. L'URL reste `wss://
[ ]
 Une erreur fournisseur objet expose un code distinct (authentification, permission, modèle, paramètre, transcription, timeout, rupture). Le message renvoyé au Pilote reste une phrase courte. Le journal technique porte l'étape, la session Studio, le code fournisseur, le paramètre et le statut HTTP, sans clé, audio ni transcription.
[ ]
+## Complément 2026-12-02 — cadrage du build
+
+Le build de production Next remplace la dépendance optionnelle `bufferutil` par un module vide. `ws` appelle alors `mask` pour toute trame d'au moins 48 octets et lève `mask is not a function` avant l'envoi de `session.update`. Le module de session pose `WS_NO_BUFFER_UTIL=1` avant le chargement de `ws`, ce qui retient le masque JavaScript déjà prévu par la bibliothèque. Le protocole, le modèle et les dépendances ne changent pas. Une sonde locale, sans fournisseur et sans secret, a fait passer une trame de 150 octets. Le micro physique et l'appel fournisseur restent non exécutés.
+
+`SFIA_DICTATION_PROOF_ENVELOPE=bounded` resserre une session à 60 secondes et 1 440 000 octets PCM. Sans cette variable, les limites produit restent celles par défaut.
+
 Un timeout d'upgrade ferme la socket avant de la retourner. Une fermeture après ouverture termine la session et n'est pas rouverte. L'onde reste celle de l'analyseur, démarrée seulement en écoute. La cause historique du premier `PROVIDER_ERROR` en recette n'est pas rejouée : aucun appel fournisseur dans ce complément.
[ ]
 ## Flux
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 3e3331e9..b88b8ed5 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-DICTATION-FRAMING
+
+- **date_local**: 2026-12-02 (Europe/Paris)
+- **lane**: DEV isolé, port 3101, DSN factice `127.0.0.1:5437` non démarré. RECETTE non modifiée.
+- **branch**: `fix/next-composer-dictation`
+- **HEAD_base**: `6042d4ff1ca8ac42f0f66f1486b0520f952fa548`
+- **commit**: voir le commit de ce cycle sur la branche locale. Aucun push.
+- **schema_revision**: inchangé, `031`.
+- **scope**: cadrage WebSocket de la dictée dans le build Next. Masque JS de `ws` lorsque le bundle remplace `bufferutil` par un module vide. Enveloppe de preuve bornée, inactive par défaut.
+- **preuves**: sonde locale sans fournisseur, une trame de 150 octets acceptée. Micro physique NOT RUN. Fournisseur LIVE NOT RUN.
+- **reserves**: MP06 OPEN. MP07 OPEN. L6 DEFERRED. LIVRAISON 1 NOT ACCEPTED. QUALIFICATION INTÉGRÉE NOT STARTED. NO RELEASE. NOT ADOPTED.
+- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-CI-ACCEPTANCE
[ ]
 - **date_local**: 2026-12-02 (Europe/Paris)
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts b/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
index 5cb34250..284a57cb 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
@@ -7,6 +7,7 @@ import {
   COMPOSER_DICTATION_MODEL,
   COMPOSER_DICTATION_PCM_RATE,
   COMPOSER_DICTATION_SCHEMA,
+  BOUNDED_DICTATION_PROOF_LIMITS,
   DEFAULT_DICTATION_LIMITS,
   DICTATION_VOCAB_HINT,
   type DictationClientEvent,
@@ -22,6 +23,12 @@ import {
   mergeDictationIntoDraft,
 } from "./composer-dictation-reducer";
[ ]
+// Next replaces the optional native module `bufferutil` with an empty chunk.
+// `ws` then calls `bufferutil.mask` for frames of 48 bytes or more and throws
+// `mask is not a function` before any audio leaves Studio. The pure-JS mask
+// is the fallback already implemented by `ws`. This does not change the protocol.
+if (!process.env.WS_NO_BUFFER_UTIL) process.env.WS_NO_BUFFER_UTIL = "1";
+
 export type DictationTransportLifecycle = {
   code: string;
   message: string;
@@ -276,7 +283,12 @@ export async function createDictationSession(input: {
     }
   }
[ ]
-  const limits = { ...DEFAULT_DICTATION_LIMITS, ...input.limits };
+  const proofEnvelope = (env.SFIA_DICTATION_PROOF_ENVELOPE ?? "").trim() === "bounded";
+  const limits = {
+    ...DEFAULT_DICTATION_LIMITS,
+    ...(proofEnvelope ? BOUNDED_DICTATION_PROOF_LIMITS : {}),
+    ...input.limits,
+  };
   let openCount = 0;
   for (const s of sessions.values()) {
     if (
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-types.ts b/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-types.ts
index 43e5141d..222439a8 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-types.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-types.ts
@@ -81,6 +81,12 @@ export const DEFAULT_DICTATION_LIMITS: DictationLimits = {
   maxPcmBytes: 24_000 * 2 * 60 * 12, // ~12 min mono pcm16 @24kHz
 };
[ ]
+/** One proof session: 60 s wall, 30 s of PCM16 mono at 24 kHz. Not the product default. */
+export const BOUNDED_DICTATION_PROOF_LIMITS = {
+  maxDurationMs: 60_000,
+  maxPcmBytes: 1_440_000,
+} as const;
+
 /** Technical vocabulary hint for session (not a rewrite instruction). */
 export const DICTATION_VOCAB_HINT =
   "SFIA, Studio Next, Nora, Cursor, PostgreSQL, API, Git, macro-lot, FinOps, Realtime";
diff --git a/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-client-seq-contract.test.ts b/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-client-seq-contract.test.ts
index 786d44d2..18898530 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-client-seq-contract.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-client-seq-contract.test.ts
@@ -35,6 +35,7 @@ describe("ml3 composer dictation client/server seq contract", () => {
   it("append with seq 0 is accepted immediately after create", async () => {
     process.env.SFIA_COMPOSER_DICTATION = "1";
     process.env.STUDIO_LANE = "DEV";
+    process.env.SFIA_DICTATION_TRANSPORT = "fixture";
     const created = await createDictationSession({
       pilotId: "pilot-seq",
       projectId: "proj-seq",
diff --git a/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts b/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
index 4a65bf2a..e8c89fda 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
@@ -106,6 +106,7 @@ describe("ml3 composer dictation session (substituted transport)", () => {
     delete process.env.SFIA_COMPOSER_DICTATION;
     delete process.env.SFIA_DICTATION_TRANSPORT;
     delete process.env.SFIA_DICTATION_SUBSTITUTED;
+    delete process.env.SFIA_DICTATION_PROOF_ENVELOPE;
   });
[ ]
   it("streams deltas then finalizes into draft without D3 side-effects", async () => {
@@ -204,6 +205,45 @@ describe("ml3 composer dictation session (substituted transport)", () => {
     expect(created.session.draft.provisionalByItem.x || "").not.toContain("LATE");
   });
[ ]
+  it("refuses PCM beyond the bounded proof envelope", async () => {
+    process.env.SFIA_COMPOSER_DICTATION = "1";
+    process.env.STUDIO_LANE = "DEV";
+    process.env.SFIA_DICTATION_PROOF_ENVELOPE = "bounded";
+    const created = await createDictationSession({
+      pilotId: "pilot-1",
+      projectId: "proj-1",
+      conversationKey: "proj-1",
+      baselineDraft: "brouillon initial",
+      transportFactory: async () => mockTransport().transport,
+    });
+    expect(created.ok).toBe(true);
+    if (!created.ok) return;
+    expect(created.session.limits.maxPcmBytes).toBe(1_440_000);
+    expect(created.session.limits.maxDurationMs).toBe(60_000);
+    const pcm = Buffer.alloc(1_440_000, 1).toString("base64");
+    expect(
+      appendDictationAudio({
+        sessionId: created.session.sessionId,
+        pilotId: "pilot-1",
+        projectId: "proj-1",
+        pcmBase64: pcm,
+        seq: 0,
+      }).ok,
+    ).toBe(true);
+    const extra = Buffer.alloc(2, 1).toString("base64");
+    const refused = appendDictationAudio({
+      sessionId: created.session.sessionId,
+      pilotId: "pilot-1",
+      projectId: "proj-1",
+      pcmBase64: extra,
+      seq: 1,
+    });
+    expect(refused.ok).toBe(false);
+    if (refused.ok) return;
+    expect(refused.code).toBe("BUFFER_LIMIT");
+    expect(created.session.draft.baselineDraft).toBe("brouillon initial");
+  });
+
   it("refuses when flag off", async () => {
     process.env.SFIA_COMPOSER_DICTATION = "0";
     const created = await createDictationSession({
@@ -1034,6 +1074,8 @@ describe("GA transcription transport", () => {
     expect(src).not.toContain("OpenAI-Beta");
     expect(src).toContain("intent=transcription");
     expect(src).toContain("transcriptionSocketHeaders");
+    expect(src).toContain('process.env.WS_NO_BUFFER_UTIL = "1"');
+    expect(JSON.stringify(update).length).toBeGreaterThanOrEqual(48);
   });
[ ]
   it("sends only the GA authorization header", () => {
```

## 7. Diff exact dba50a0252e382df7128a5d0d95d422ad96f5ff4

Quatre fichiers. Garde d'essai, tests, as-built et delivery-history. La même convention `[ ]` s'applique.

```
diff --git a/projects/sfia-studio-next/construction/as-built/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md b/projects/sfia-studio-next/construction/as-built/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md
index 1e383806..53967a65 100644
--- a/projects/sfia-studio-next/construction/as-built/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md
+++ b/projects/sfia-studio-next/construction/as-built/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md
@@ -25,7 +25,7 @@ Une erreur fournisseur objet expose un code distinct (authentification, permissi
[ ]
 Le build de production Next remplace la dépendance optionnelle `bufferutil` par un module vide. `ws` appelle alors `mask` pour toute trame d'au moins 48 octets et lève `mask is not a function` avant l'envoi de `session.update`. Le module de session pose `WS_NO_BUFFER_UTIL=1` avant le chargement de `ws`, ce qui retient le masque JavaScript déjà prévu par la bibliothèque. Le protocole, le modèle et les dépendances ne changent pas. Une sonde locale, sans fournisseur et sans secret, a fait passer une trame de 150 octets. Le micro physique et l'appel fournisseur restent non exécutés.
[ ]
-`SFIA_DICTATION_PROOF_ENVELOPE=bounded` resserre une session à 60 secondes et 1 440 000 octets PCM. Sans cette variable, les limites produit restent celles par défaut.
+`SFIA_DICTATION_PROOF_ENVELOPE=bounded` resserre une session à 60 secondes et 1 440 000 octets PCM. Ces deux plafonds s'appliquent après un éventuel override appelant. Le processus n'ouvre le fournisseur qu'une fois : une seconde ouverture est refusée, y compris après la fin de la première. À 60 secondes, un délai ferme ferme la socket et expire la session. L'ouverture n'a pas de retry. Sans cette variable, les limites produit restent celles par défaut.
[ ]
 Un timeout d'upgrade ferme la socket avant de la retourner. Une fermeture après ouverture termine la session et n'est pas rouverte. L'onde reste celle de l'analyseur, démarrée seulement en écoute. La cause historique du premier `PROVIDER_ERROR` en recette n'est pas rejouée : aucun appel fournisseur dans ce complément.
[ ]
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index b88b8ed5..769c4c96 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,15 @@
+## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-DICTATION-ENVELOPE
+
+- **date_local**: 2026-12-02 (Europe/Paris)
+- **lane**: DEV isolé. Aucun fournisseur. RECETTE non modifiée.
+- **branch**: `fix/next-composer-dictation`
+- **HEAD_base**: `ade156458be561e5352ceb3deaf867cecb462a9f`
+- **schema_revision**: inchangé, `031`.
+- **scope**: garde d'essai bornée. Une ouverture fournisseur pour le processus, 1 440 000 octets PCM non contournables, fermeture de socket à 60 secondes, aucun retry.
+- **preuves**: tests unitaires de la garde. Aucun appel fournisseur.
+- **reserves**: MP06 OPEN. MP07 OPEN. LIVE NOT RUN. NO RELEASE. NOT ADOPTED.
+- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-DICTATION-FRAMING
[ ]
 - **date_local**: 2026-12-02 (Europe/Paris)
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts b/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
index 284a57cb..77a172f8 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
@@ -147,7 +147,71 @@ if (typeof setInterval !== "undefined") {
   }
 }
[ ]
+/** Live provider openings already consumed by the bounded proof envelope. Process-wide. */
+let proofProviderOpens = 0;
+const proofDeadlines = new Map<string, ReturnType<typeof setTimeout>>();
+
+function claimProofProviderOpen():
+  | { ok: true }
+  | { ok: false; code: string; message: string } {
+  if (proofProviderOpens >= 1) {
+    return {
+      ok: false,
+      code: "PROOF_PROVIDER_OPEN_EXHAUSTED",
+      message: "Bounded proof allows one provider opening for this process.",
+    };
+  }
+  proofProviderOpens += 1;
+  return { ok: true };
+}
+
+/** Test seam. The product path claims the same slot before opening the provider socket. */
+export function _claimBoundedProofProviderOpenForTests():
+  | { ok: true }
+  | { ok: false; code: string; message: string } {
+  return claimProofProviderOpen();
+}
+
+function forceStopProofSession(sessionId: string): void {
+  const session = sessions.get(sessionId);
+  if (!session || isTerminalStatus(session.status)) return;
+  session.status = "expired";
+  session.errorCode = "PROOF_DEADLINE";
+  try {
+    session.transport?.close();
+  } catch {
+    /* */
+  }
+  session.transport = null;
+  const reject = session.onProviderSessionReadyReject;
+  session.onProviderSessionReady = null;
+  session.onProviderSessionReadyReject = null;
+  reject?.(new DictationTransportError("PROOF_DEADLINE", "PROOF_DEADLINE"));
+  emit(session, { type: "session.expired", sessionId });
+}
+
+function armProofDeadline(session: DictationSessionRecord): void {
+  const existing = proofDeadlines.get(session.sessionId);
+  if (existing) clearTimeout(existing);
+  const timer = setTimeout(() => {
+    proofDeadlines.delete(session.sessionId);
+    forceStopProofSession(session.sessionId);
+  }, BOUNDED_DICTATION_PROOF_LIMITS.maxDurationMs);
+  if (typeof timer === "object" && timer && "unref" in timer) timer.unref();
+  proofDeadlines.set(session.sessionId, timer);
+}
+
+function clearProofDeadline(sessionId: string): void {
+  const existing = proofDeadlines.get(sessionId);
+  if (!existing) return;
+  clearTimeout(existing);
+  proofDeadlines.delete(sessionId);
+}
+
 export function _resetDictationSessionsForTests(): void {
+  for (const timer of proofDeadlines.values()) clearTimeout(timer);
+  proofDeadlines.clear();
+  proofProviderOpens = 0;
   for (const s of sessions.values()) {
     try {
       s.transport?.close();
@@ -286,9 +350,13 @@ export async function createDictationSession(input: {
   const proofEnvelope = (env.SFIA_DICTATION_PROOF_ENVELOPE ?? "").trim() === "bounded";
   const limits = {
     ...DEFAULT_DICTATION_LIMITS,
-    ...(proofEnvelope ? BOUNDED_DICTATION_PROOF_LIMITS : {}),
     ...input.limits,
+    ...(proofEnvelope ? BOUNDED_DICTATION_PROOF_LIMITS : {}),
   };
+  if (proofEnvelope && admission.mode === "live") {
+    const claim = claimProofProviderOpen();
+    if (!claim.ok) return claim;
+  }
   let openCount = 0;
   for (const s of sessions.values()) {
     if (
@@ -346,6 +414,7 @@ export async function createDictationSession(input: {
     keyFingerprint: admission.keyFingerprint,
   };
   sessions.set(sessionId, record);
+  if (proofEnvelope) armProofDeadline(record);
   emit(record, {
     type: "session.created",
     sessionId,
@@ -353,16 +422,17 @@ export async function createDictationSession(input: {
   });
[ ]
   try {
-    const transport = factory
-      ? await factory({
+    const openProvider = (proofEnvelope && admission.mode === "live") || !factory;
+    const transport = openProvider
+      ? await openOpenAiTranscriptionTransport({
           sessionId,
           model: COMPOSER_DICTATION_MODEL,
-          apiKey: apiKey || "test-key",
+          apiKey,
         })
-      : await openOpenAiTranscriptionTransport({
+      : await factory!({
           sessionId,
           model: COMPOSER_DICTATION_MODEL,
-          apiKey,
+          apiKey: apiKey || "test-key",
         });
     if (record.status === "cancelled") {
       try {
diff --git a/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts b/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
index e8c89fda..d236f3c0 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
@@ -1,7 +1,8 @@
 import { readFileSync } from "node:fs";
 import { join } from "node:path";
-import { afterEach, beforeEach, describe, expect, it } from "vitest";
+import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 import {
+  _claimBoundedProofProviderOpenForTests,
   _resetDictationSessionsForTests,
   appendDictationAudio,
   buildTranscriptionSessionUpdate,
@@ -14,6 +15,7 @@ import {
   type RealtimeTransport,
 } from "@/domains/conversation/composer-dictation-session";
 import { admitDictationProviderEmission } from "@/domains/conversation/composer-dictation-admission";
+import { openAiKeyFingerprint } from "@/lib/openai-lane-guard";
[ ]
 function delayedCommitTransport(delayMs = 75): {
   transport: RealtimeTransport;
@@ -107,6 +109,9 @@ describe("ml3 composer dictation session (substituted transport)", () => {
     delete process.env.SFIA_DICTATION_TRANSPORT;
     delete process.env.SFIA_DICTATION_SUBSTITUTED;
     delete process.env.SFIA_DICTATION_PROOF_ENVELOPE;
+    delete process.env.OPENAI_API_KEY;
+    delete process.env.SFIA_OPENAI_EXPECTED_KEY_FP;
+    vi.useRealTimers();
   });
[ ]
   it("streams deltas then finalizes into draft without D3 side-effects", async () => {
@@ -214,6 +219,7 @@ describe("ml3 composer dictation session (substituted transport)", () => {
       projectId: "proj-1",
       conversationKey: "proj-1",
       baselineDraft: "brouillon initial",
+      limits: { maxPcmBytes: 9_000_000, maxDurationMs: 600_000 },
       transportFactory: async () => mockTransport().transport,
     });
     expect(created.ok).toBe(true);
@@ -244,6 +250,54 @@ describe("ml3 composer dictation session (substituted transport)", () => {
     expect(created.session.draft.baselineDraft).toBe("brouillon initial");
   });
[ ]
+  it("refuses a second provider opening under the bounded proof", async () => {
+    process.env.SFIA_COMPOSER_DICTATION = "1";
+    process.env.STUDIO_LANE = "DEV";
+    process.env.SFIA_DICTATION_PROOF_ENVELOPE = "bounded";
+    delete process.env.SFIA_DICTATION_TRANSPORT;
+    const key = "sk-proof-envelope-not-sent";
+    process.env.OPENAI_API_KEY = key;
+    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = openAiKeyFingerprint(key);
+    expect(_claimBoundedProofProviderOpenForTests().ok).toBe(true);
+    const created = await createDictationSession({
+      pilotId: "pilot-2",
+      projectId: "proj-2",
+      conversationKey: "proj-2",
+      baselineDraft: "brouillon initial",
+    });
+    expect(created.ok).toBe(false);
+    if (created.ok) return;
+    expect(created.code).toBe("PROOF_PROVIDER_OPEN_EXHAUSTED");
+  });
+
+  it("closes the socket at the bounded proof deadline", async () => {
+    vi.useFakeTimers();
+    process.env.SFIA_COMPOSER_DICTATION = "1";
+    process.env.STUDIO_LANE = "DEV";
+    process.env.SFIA_DICTATION_PROOF_ENVELOPE = "bounded";
+    let closed = false;
+    const mock = mockTransport();
+    mock.transport.close = () => {
+      closed = true;
+    };
+    const created = await createDictationSession({
+      pilotId: "pilot-1",
+      projectId: "proj-1",
+      conversationKey: "proj-1",
+      baselineDraft: "brouillon initial",
+      transportFactory: async () => mock.transport,
+    });
+    expect(created.ok).toBe(true);
+    if (!created.ok) return;
+    expect(created.session.status).toBe("open");
+    await vi.advanceTimersByTimeAsync(60_000);
+    expect(closed).toBe(true);
+    expect(created.session.status).toBe("expired");
+    expect(created.session.errorCode).toBe("PROOF_DEADLINE");
+    expect(created.session.transport).toBeNull();
+    expect(created.session.draft.baselineDraft).toBe("brouillon initial");
+  });
+
   it("refuses when flag off", async () => {
     process.env.SFIA_COMPOSER_DICTATION = "0";
     const created = await createDictationSession({
@@ -1076,6 +1130,13 @@ describe("GA transcription transport", () => {
     expect(src).toContain("transcriptionSocketHeaders");
     expect(src).toContain('process.env.WS_NO_BUFFER_UTIL = "1"');
     expect(JSON.stringify(update).length).toBeGreaterThanOrEqual(48);
+    const opener = src.slice(src.indexOf("async function openOpenAiTranscriptionTransport"));
+    expect(opener.match(/new WebSocket/g)?.length).toBe(1);
+    expect(opener.toLowerCase()).not.toContain("retry");
+    const claimAt = src.indexOf("claimProofProviderOpen()");
+    const openAt = src.indexOf("openOpenAiTranscriptionTransport(");
+    expect(claimAt).toBeGreaterThan(0);
+    expect(openAt).toBeGreaterThan(claimAt);
   });
[ ]
   it("sends only the GA authorization header", () => {
```

## 8. Essai LIVE borné

GO Morris reçu pour le candidat dba50a0252e382df7128a5d0d95d422ad96f5ff4 et le build BaysvOY_WnQacjaMMERwP.
Un seul processus : node 68853, `next start` sur 127.0.0.1:3101, sans redémarrage.
SFIA_DICTATION_PROOF_ENVELOPE=bounded était posé avant le démarrage.
Journal de boot : cursor=SCRIPTED, github=SCRIPTED, lane=DEV, startupHold=historical.
Clé DEV : empreinte conforme à SFIA_OPENAI_EXPECTED_KEY_FP, absente de la liste interdite. Aucune clé d'une autre lane.
Page ouverte : /dev/dictation-harness, projet proj_b95fa995-bd4f-48c1-b9e7-bbc3e8385aa8, Pilote A de test.
Brouillon initial affiché : « Baseline harness — dictez pour mettre à jour ce texte. »

Défaut observé dans le navigateur intégré, avant tout POST de session. `getUserMedia` est appelé avant l'ouverture fournisseur. Il a levé `NotAllowedError`. Le texte affiché est : « Microphone refusé — utilisez le clavier pour continuer ». Le brouillon est resté identique.

Morris a ensuite indiqué que le navigateur système ne fonctionne pas non plus. Le DOM de ce navigateur n'a pas été capturé. Le serveur n'a ouvert aucune connexion distante : `lsof` sur le pid 68853 est resté à zéro connexion établie hors boucle locale. Le journal du serveur ne contient que le boot. Pas de `session.updated`, pas de PCM, pas d'erreur fournisseur. La garde externe, réarmée à 10:19:29Z, n'a pas vu de socket à arrêter.

Aucun second essai fournisseur. Le processus 68853 a été arrêté après ce constat. Le port 3101 est libre. RECETTE reste le processus node 17887 sur 127.0.0.1:3200.

## 9. DICT-01 à DICT-10

| Oracle | Résultat de l'essai |
|---|---|
| DICT-01 | Le bouton micro était présent et actif. |
| DICT-02 | session.updated NOT OBSERVED. |
| DICT-03 | Capture NOT RUN. |
| DICT-04 | Onde NOT RUN. |
| DICT-05 | Transcription française NOT RUN. |
| DICT-06 | Finalisation NOT RUN. |
| DICT-07 | Le brouillon initial est resté affiché, non écrasé. |
| DICT-08 | Annulation NOT RUN. Aucun envoi Nora. |
| DICT-09 | Refus de microphone explicite dans le navigateur intégré. Ressource fournisseur non ouverte. |
| DICT-10 | Harness seulement. Sas et Travail NOT RUN. |

MP06 et MP07 restent OPEN.

## 10. Fake / Real

Applicable : oui.
Le GO LIVE a été exécuté. La frontière fournisseur n'a pas été atteinte.
Microphone physique NOT RUN jusqu'à une session.
REAL BOUNDARY NOT PROVEN. END-TO-END REAL NOT PROVEN.
DETERMINISTIC PROVEN n'est pas présenté comme READY FOR REAL.

## 11. Verdict

NOT READY — MICROPHONE REFUSED BEFORE PROVIDER OPEN

Le cadrage WebSocket et la garde d'enveloppe restent ceux des commits ade15645 et dba50a02. L'essai vivant s'est arrêté sur le refus du microphone, avant la socket OpenAI.

R5 IN PROGRESS. ML5 OPEN. LIVRAISON 1 NOT ACCEPTED. QUALIFICATION INTÉGRÉE NOT STARTED. R6 NOT STARTED. NO RELEASE. NOT ADOPTED. STABLE NOT AVAILABLE.

## 12. Review Handoff

required. publish-in-cycle. L3 borné.
Branche sfia/review-handoff.
Fichier sfia-review-handoff/latest-chatgpt-review.md.
Remote avant cette republication : ca3058171ee5b9d8a52c42b172b107c54444048d.
Le SHA après publication est dans le rapport Cursor.

## 13. Champs §9.1

1. Date : 2026-12-02, 11:21 Europe/Paris.
2. Git Truth : section 1. HEAD inchangé, dba50a0252e382df7128a5d0d95d422ad96f5ff4.
3. Fichiers lus : session, contrôle micro, journal du serveur, état du port.
4. Actions : un serveur, page compositeur, constat du refus micro, arrêt du serveur. Aucun correctif nouveau.
5. Créés : aucun. Modifiés dans ce volet : aucun fichier produit.
6. Diffs exacts des correctifs du cycle : sections 6 et 7.
7. Validations : essai LIVE interrompu avant le fournisseur. Tests unitaires antérieurs 40/40.
8. Garde-fous : aucun appel fournisseur, RECETTE inchangée, pas de push projet, pas de retry.
9. Review pack du cycle : complété.
10. Mono-cycle : oui.
11. Niveau : full.
12. Complet : confirmé.
13. Cycle courant seul : confirmé.
14. Ouverture : best effort après publication.
15. Réserves : micro physique, onde, transcription et session.updated NOT RUN. MP06 OPEN. MP07 OPEN.
16. Décision Morris : le GO LIVE a été consommé par cet essai arrêté. Aucun second essai n'est lancé.
17. Couverture : créés N/A, modifiés oui pour le cycle, diff exact oui, synthesis only no.
18. Handoff : required, publish-in-cycle, L3.
19. Verdict handoff : attribué par le publisher.
20. Fake/Real : section 10.

Instruction ChatGPT obligatoire :

Avant de répondre à Morris sur ce rapport, ChatGPT doit consulter le fichier Git suivant :

branche : sfia/review-handoff
fichier : sfia-review-handoff/latest-chatgpt-review.md

ChatGPT doit vérifier sa cohérence avec le rapport Cursor, notamment :
- le cycle et le profil ;
- la branche projet fix/next-composer-dictation ;
- le HEAD dba50a0252e382df7128a5d0d95d422ad96f5ff4 et le build BaysvOY_WnQacjaMMERwP ;
- le GO LIVE exécuté sur un seul processus, port 3101 ;
- le refus `NotAllowedError` avant l'ouverture fournisseur ;
- l'absence de session.updated, de PCM et de connexion distante ;
- le brouillon initial conservé ;
- l'absence de retry, de push projet et de modification RECETTE ;
- le verdict NOT READY — MICROPHONE REFUSED BEFORE PROVIDER OPEN ;
- le commit et la vérification distante du handoff.

Après cette vérification, ChatGPT doit produire une synthèse globale du cycle à destination de Morris comprenant au minimum :
1. l'objectif et le périmètre du cycle ;
2. les actions et changements réellement réalisés ;
3. les principaux résultats et validations ;
4. les risques, réserves, écarts ou éléments non couverts ;
5. la distinction entre observations, recommandations et décisions déjà validées ;
6. le verdict ChatGPT ;
7. la prochaine décision ou action attendue de Morris.

La synthèse doit rester fidèle au handoff Git.

Elle ne doit pas transformer une recommandation ou un résultat technique en décision validée sans GO Morris.

Si le handoff est absent, obsolète, incohérent, incomplet ou synthesis-only, ChatGPT doit répondre :

REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING

Si Cursor annonce un handoff publié mais que le fichier distant reste ancien, absent ou incomplet, ChatGPT doit répondre :

REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED

Le rapport Cursor seul ne remplace pas le handoff Git. ChatGPT doit lire depuis Git :
branche sfia/review-handoff · fichier sfia-review-handoff/latest-chatgpt-review.md

END OF REVIEW PACK
