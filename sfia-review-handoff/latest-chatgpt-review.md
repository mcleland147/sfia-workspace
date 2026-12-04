# SFIA STUDIO NEXT — REVIEW PACK FULL

Cycle : 8 — Delivery / implémentation
Profil : Critical
Date locale : 2026-12-04 05:44 CET
Verdict : READY FOR REVIEW — APPLICATION TECHNICAL CANDIDATE

Ce verdict n'est pas une réception du socle, pas un GO LIVE, pas une bascule DEV et pas une livraison produit.

## 1. Objectif

Rendre le socle nominal indépendant d'une campagne de qualification, isoler les états de campagne, et prouver le parcours applicatif jusqu'à une réponse persistée.

## 2. Git

Entrée : HEAD produit `72509f5a51315a04254708654a8a5f799d8459c3`, merge-base `d0544f44`, snapshot `722ae75516721af712f4add1f82469f616c4dbd9`, handoff `293d43aa2c785995d73fa50f3698dfdd229844ad`, blob `ac12da05806b4d6b57e45be9b8f639c11fe6cc08`. Les 23 blobs d'entrée correspondaient au worktree. Index vide. SDK `@openai/agents` 0.21.0.

Sortie : HEAD produit inchangé, index vide, aucun commit produit. DEV PID 6952, build `WbRA397NzCIeK0Hi_0fLt`. RECETTE PID 96312.

## 3. Parité hors campagne

Sans `beginCampaignEnvelope` et sans `SFIA_G_LIVE_API`, `generateNoraReply` compte une fois le payload envoyé, pose `max_output_tokens` au reliquat de l'enveloppe de 2 000 000 au-dessus de la réserve de 12 000, et qualifie. Le test observe une campagne absente, un garde présent, un comptage, une génération, une sortie strictement inférieure à 2 000 000, Luna medium, qualification `QUALIFIED`.

Ce reliquat n'est pas un nouveau plafond de profil. Les valeurs de campagne, notamment 10 000 tokens de sortie par requête, ne sont pas copiées sur le chemin nominal.

Le chemin avec campagne reste vert : le test intégré précédent passe encore.

## 4. Isolation des campagnes

`SFIA_CAMPAIGN_STATE_PATH` désigne le fichier. Les tests Vitest le placent dans un répertoire temporaire. Le reset ne supprime que ce fichier. Il ne touche plus le fichier du répertoire courant.

Une enveloppe `protectPersisted` n'est pas remplacée par une autre identité. L'écriture est refusée avant remplacement. Le test le prouve sur `g-live-env-test`.

Le fichier `.sfia-evidence/live-campaign-state.json` du worktree produit est toujours absent. Aucune sauvegarde des compteurs n'a été trouvée. Le pid 81536 n'était pas le DEV 6952. La campagne n'est pas reconstruite et n'est pas réutilisable. Décision Morris : l'ignorer, ou la considérer perdue sans restauration fictive.

## 5. Parcours applicatif

`postUserMessageAndNora` sur PostgreSQL `sfia_next_e2e`, transport substitué, sans fixture Nora et sans campagne.

Résultat observé : tour `COMPLETE`, message assistant persisté contenant le texte de la qualification, un travail cognitif non `RUNNING`, rejeu de la même clé sans nouvelle génération (`d3.turn.replay`).

Non rejoué : lease perdu, effet UNKNOWN, matrice D7 DRAFT/READY, suites navigateur `ensemble05-r05-cognitive-recovery`, `ensemble05-travail-nora`, `ensemble07-browser-continuity`.

## 6. Build

Répertoire `/tmp/sfia-next-application-build`. BUILD_ID `cB_qOojG0IvIyCwGiaJOr`. Compilation et types réussis. Le serveur isolé n'a pas été laissé en écoute. Le build servi reste `WbRA397NzCIeK0Hi_0fLt`.

## 7. Snapshot

DEV REVIEW SNAPSHOT PUBLISHED — REMOTE VERIFIED

- SHA `74900acf59118eeb43c745a68e38325882cd6e57`
- parent `722ae75516721af712f4add1f82469f616c4dbd9`
- arbre `64301a68efee8e62498bbe5411f74aeeca2604ad`
- arbre web `059463717629005b78f22e1d8a7a57b5dca7bfa0`
- delta : 7 fichiers, +469 / −7
- cumul depuis `72509f5a` : 27 fichiers, +2287 / −206
- blobs du delta identiques au worktree

## 8. Décisions Morris

1. Recevoir ou non le socle. La délégation attend cette réception.
2. Adopter ou non 32 tours comme plafond opérationnel.
3. Autoriser ou non la bascule DEV et une campagne LIVE.
4. Confirmer que le reliquat d'enveloppe est la borne de sortie nominale, ou fixer une autre borne déjà autorisée.
5. Traiter `g-live-env-test` comme non réutilisable, sans reconstruction.

## 9. Fake / Real

Déterministe sur l'adaptateur nominal, le service de conversation et PostgreSQL de test. Navigateur cognitif non exécuté. Pas de LIVE. DETERMINISTIC PROVEN n'implique pas READY FOR REAL.

## 10. Instruction à ChatGPT

Avant de répondre à Morris, consulter les deux publications.

SOURCE 1 — `sfia/review-handoff`, `sfia-review-handoff/latest-chatgpt-review.md`.

SOURCE 2 — `sfia/next-dev-review`, SHA `74900acf59118eeb43c745a68e38325882cd6e57`.

Le build isolé est `cB_qOojG0IvIyCwGiaJOr`. Le runtime servi reste `WbRA397NzCIeK0Hi_0fLt`. Aucun passage au LIVE, à la délégation ou à la publication produit.

## 11. Diff utile des fichiers modifiés

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
index 108c7b2e..705390e8 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
@@ -314,9 +314,15 @@ type LiveCampaignStateEntry = {
 };

 function liveCampaignStatePath(): string {
+  const override = (process.env.SFIA_CAMPAIGN_STATE_PATH ?? "").trim();
+  if (override) return override;
   return join(process.cwd(), ".sfia-evidence", "live-campaign-state.json");
 }

+function campaignStatePathIsIsolated(): boolean {
+  return (process.env.SFIA_CAMPAIGN_STATE_PATH ?? "").trim().length > 0;
+}
+
 function readLiveCampaignStateFile(): LiveCampaignStateEntry | null {
   const p = liveCampaignStatePath();
   if (!existsSync(p)) return null;
@@ -338,7 +344,7 @@ function readLiveCampaignStateFile(): LiveCampaignStateEntry | null {

 function writeLiveCampaignStateEntry(entry: LiveCampaignStateEntry): void {
   const p = liveCampaignStatePath();
-  mkdirSync(join(process.cwd(), ".sfia-evidence"), { recursive: true });
+  mkdirSync(join(p, ".."), { recursive: true });
   writeFileSync(p, JSON.stringify(entry, null, 2), "utf8");
 }

@@ -368,6 +374,16 @@ function shouldProtectCampaignId(campaignId: string): boolean {

 function persistCampaignEnvelope(campaign: CampaignEnvelope): void {
   const prev = readLiveCampaignStateFile();
+  if (
+    prev &&
+    prev.campaignId !== campaign.campaignId &&
+    (prev.protectPersisted === true || shouldProtectCampaignId(prev.campaignId))
+  ) {
+    throw new ProviderEmissionRefusedError(
+      "CAMPAIGN_STATE_PROTECTED",
+      "refusing to replace a protected campaign envelope with a different identity",
+    );
+  }
   const protect =
     (prev?.campaignId === campaign.campaignId &&
       prev.protectPersisted === true) ||
@@ -646,8 +662,8 @@ export function beginCampaignEnvelope(input: {
     suspended: false,
     suspendReason: null,
   };
-  processCampaignRegistry.set(campaignId, campaign);
   persistCampaignEnvelope(campaign);
+  processCampaignRegistry.set(campaignId, campaign);
   cur.campaign = campaign;
   if (campaign.required) {
     requiredCampaignLatch = { campaignId: campaign.campaignId, active: true };
@@ -1490,6 +1506,22 @@ function nativeInputTokenBound(
   );
 }

+/**
+ * Largest output the authorized envelope can still admit without spending
+ * the historical restitution reserve. Not a new per-request calibration.
+ */
+function residualOutputTokens(
+  guard: CognitiveResourceGuard,
+  nativeInput: number | null,
+): number | null {
+  if (nativeInput == null || !Number.isFinite(guard.maxTokens)) return null;
+  const used = guard.committedTokens + guard.measuredThisRun;
+  const remaining = guard.maxTokens - used;
+  const room = Math.floor(remaining - nativeInput - guard.reserve - 1);
+  if (!Number.isFinite(room) || room <= 0) return null;
+  return room;
+}
+
 function admitCognitiveResourceEmission(
   kind: EmissionAttemptKind | undefined,
   bounds: { input: number | null; output: number | null },
@@ -2284,10 +2316,9 @@ export function __resetProviderEmissionFrontierForTests(): void {
     s.cognitiveGuard = null;
   }
   processCampaignRegistry.clear();
-  // Never wipe a protected cumulative envelope from unit-test resets.
-  // Protection is env/flag based — not a hardcoded campaignId exception.
-  const persisted = readLiveCampaignStateFile();
-  if (!isProtectedPersistedCampaign(persisted?.campaignId)) {
+  // A test reset may delete only the isolated file it created.
+  // The cwd envelope, protected or not, is left untouched.
+  if (campaignStatePathIsIsolated()) {
     deleteLiveCampaignStateFile();
   }
   requiredCampaignLatch = null;
@@ -2607,6 +2638,102 @@ export function createFrontierAwareFetch(
       body = JSON.stringify(bodyJson);
     }

+    // Nominal cognitive guard: count the payload that will be sent, then cap
+    // output by the residual envelope. A qualification campaign is not required.
+    const cognitiveGuard = alsStore.cognitiveGuard;
+    if (
+      cognitiveGuard &&
+      emissionKind === "http.responses" &&
+      isResponsesCreateUrl(url) &&
+      method === "POST" &&
+      bodyJson
+    ) {
+      const {
+        sfia_estimated_input_tokens: _estCount,
+        sfia_native_input_tokens: _natCount,
+        sfia_input_count_fingerprint: _fpCount,
+        ...countable
+      } = bodyJson;
+      const continuityMode = resolveProviderContinuityMode();
+      const continuityPlan = planProviderContinuity({
+        mode: continuityMode,
+        studio: alsStore.continuity.studio ?? {
+          workId: "",
+          acquisFingerprint: null,
+          sourceVersions: [],
+          checkpointId: null,
+          budgets: {
+            tokensConsumed: 0,
+            tokensBudget: null,
+            restitutionsRemaining: null,
+          },
+          rightsOk: false,
+        },
+        chain: alsStore.continuity.chain,
+        lane: (process.env.STUDIO_LANE ?? "UNKNOWN").trim().toUpperCase(),
+      });
+      const countableWire = applyContinuityToResponsesBody(countable, continuityPlan);
+      const countFingerprint = inputCountPayloadFingerprint(countableWire);
+      const alreadyCounted =
+        countFingerprint != null &&
+        alsStore.nativeInputCount?.fingerprint === countFingerprint &&
+        alsStore.nativeInputCount.inputTokens > 0;
+      if (!alreadyCounted && nativeInputTokenBound(bodyJson) == null) {
+        const countPayload = buildInputTokenCountPayload(countableWire);
+        if (!countPayload || !countFingerprint) {
+          throw new ProviderEmissionRefusedError(
+            "INPUT_UNBOUNDED",
+            "INPUT_UNBOUNDED — cannot count the payload that would be sent",
+          );
+        }
+        const countUrl = deriveInputTokensCountUrl(url);
+        const countRes = await frontierFetch(countUrl, {
+          method: "POST",
+          headers: init?.headers,
+          body: JSON.stringify(countPayload),
+        });
+        if (
+          !countRes.ok ||
+          alsStore.nativeInputCount?.fingerprint !== countFingerprint ||
+          alsStore.nativeInputCount.inputTokens <= 0
+        ) {
+          throw new ProviderEmissionRefusedError(
+            "INPUT_UNBOUNDED",
+            "INPUT_UNBOUNDED — native input count missing for the nominal emission",
+          );
+        }
+      }
+      const counted = alsStore.nativeInputCount;
+      if (
+        nativeInputTokenBound(bodyJson) == null &&
+        counted &&
+        countFingerprint &&
+        counted.fingerprint === countFingerprint
+      ) {
+        bodyJson = {
+          ...bodyJson,
+          sfia_native_input_tokens: counted.inputTokens,
+          sfia_input_count_fingerprint: countFingerprint,
+        };
+      }
+      if (demonstrableOutputTokenBound(bodyJson) == null) {
+        const ceiling = residualOutputTokens(
+          cognitiveGuard,
+          nativeInputTokenBound(bodyJson),
+        );
+        if (ceiling == null) {
+          throw new ProviderEmissionRefusedError(
+            "CAMPAIGN_ENVELOPE_EXHAUSTED",
+            nativeInputTokenBound(bodyJson) == null
+              ? "COGNITIVE_BOUNDS_UNAVAILABLE"
+              : "RESTITUTION_RESERVE_HELD",
+          );
+        }
+        bodyJson = { ...bodyJson, max_output_tokens: ceiling };
+      }
+      body = JSON.stringify(bodyJson);
+    }
+
     // Reserve against the Studio body (hints intact). Strip only for the wire.
     const reserveBody = body;
     const reserveBodyJson = bodyJson;
diff --git a/projects/sfia-studio-next/web/tests/setup/vitest-pg-target.ts b/projects/sfia-studio-next/web/tests/setup/vitest-pg-target.ts
index 741860d5..3c5cd651 100644
--- a/projects/sfia-studio-next/web/tests/setup/vitest-pg-target.ts
+++ b/projects/sfia-studio-next/web/tests/setup/vitest-pg-target.ts
@@ -8,12 +8,21 @@
  * - If set to sfia_next_e2e: keep after assert.
  * - Otherwise: throw before any mutative import.
  */
+import { mkdtempSync } from "node:fs";
+import { tmpdir } from "node:os";
 import { config } from "dotenv";
 import path from "path";
 import { prepareVitestMutativeDatabaseUrl } from "@/lib/e2e-pg-gate";

 config({ path: path.resolve(__dirname, "../../.env.local") });

+// Tests must not read or delete the cwd campaign envelope.
+const campaignDir = mkdtempSync(path.join(tmpdir(), "sfia-campaign-"));
+process.env.SFIA_CAMPAIGN_STATE_PATH = path.join(
+  campaignDir,
+  "live-campaign-state.json",
+);
+
 const raw = process.env.DATABASE_URL;
 if (raw != null && String(raw).trim() !== "") {
   process.env.DATABASE_URL = prepareVitestMutativeDatabaseUrl(raw);
```

## 12. Fichiers créés

### Fichier créé : web/tests/unit/native-nora-nominal.integration.test.ts

```ts
/**
 * Nominal Nora generate without a qualification campaign.
 * The cognitive guard must count the payload and cap output from the
 * authorized envelope. A campaign must not be required.
 */
import { createHash } from "node:crypto";
import { afterEach, describe, expect, it } from "vitest";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import { generateNoraReply } from "@/domains/conversation/nora-adapter";
import {
  currentCognitiveResourceGuard,
  ensureFrontierOpenAIClientInstalled,
  getActiveCampaignEnvelope,
  runWithProviderEmissionStoreAsync,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-native-nora-nominal-aaaa";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

const QUALIFICATION = {
  schemaVersion: "ml4c-sem-qual-v1",
  status: "QUALIFIED",
  goal: "Saluer le Pilote",
  projectIntention: "",
  desiredOutcome: "Une phrase",
  initialScope: "",
  proposedProjectName: "",
  intents: [],
  replyDraft: "Bonjour. Réponse nominale sans campagne.",
  workDisposition: "COMPLETE",
  investigationSufficiency: "SUFFICIENT",
};

describe("nominal Nora without a campaign", () => {
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
    delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
  });

  it("counts the payload, caps output from the envelope, and qualifies", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      const prev = { ...process.env };
      Object.assign(process.env, {
        STUDIO_LANE: "DEV",
        OPENAI_API_KEY: TEST_KEY,
        SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
        SFIA_EXPERIMENTAL_SDK_MAX_TURNS: "32",
      });
      delete process.env.STUDIO_E2E;
      delete process.env.STUDIO_FORCE_NORA_FIXTURE;
      delete process.env.STUDIO_NORA_SIMULATED_PROVIDER;
      delete process.env.SFIA_G_LIVE_API;
      delete process.env.SFIA_G_WEB_PUBLIC;
      try {
        let responses = 0;
        let counts = 0;
        let maxOutput = 0;
        let guardSeen = false;
        let campaignSeen = false;
        const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
          const url = String(input);
          if (getActiveCampaignEnvelope()) campaignSeen = true;
          if (currentCognitiveResourceGuard()) guardSeen = true;
          if (url.includes("/input_tokens")) {
            counts += 1;
            return new Response(
              JSON.stringify({ object: "response.input_tokens", input_tokens: 36 }),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }
          responses += 1;
          const body = JSON.parse(String(init?.body ?? "{}")) as {
            max_output_tokens?: number;
            sfia_native_input_tokens?: number;
          };
          maxOutput = Number(body.max_output_tokens ?? 0);
          expect(body.sfia_native_input_tokens).toBeUndefined();
          return new Response(
            JSON.stringify({
              id: "resp_nominal",
              object: "response",
              status: "completed",
              model: "gpt-6-luna",
              output: [
                {
                  type: "message",
                  role: "assistant",
                  content: [
                    { type: "output_text", text: JSON.stringify(QUALIFICATION) },
                  ],
                },
              ],
              output_text: JSON.stringify(QUALIFICATION),
              usage: { input_tokens: 36, output_tokens: 20 },
            }),
            { status: 200, headers: { "content-type": "application/json" } },
          );
        }) as typeof fetch;
        await ensureFrontierOpenAIClientInstalled({
          forceReinstall: true,
          fetch: transport,
          maxRetries: 0,
        });
        const policy = buildCognitivePolicy("Dis bonjour.");
        const result = await generateNoraReply({
          userText: "Dis bonjour.",
          contextSnippets: [],
          policyOverride: policy,
          workResources: { inputTokens: 0, outputTokens: 0, segmentCalls: 0 },
        });
        expect(campaignSeen).toBe(false);
        expect(guardSeen).toBe(true);
        expect(counts).toBe(1);
        expect(responses).toBe(1);
        expect(maxOutput).toBeGreaterThan(0);
        expect(maxOutput).toBeLessThan(2_000_000);
        expect(result.modelRequested).toBe("gpt-6-luna");
        expect(result.qualification.status).toBe("QUALIFIED");
        expect(result.content).toContain("nominale");
      } finally {
        Object.assign(process.env, prev);
      }
    });
  });
});
```

### Fichier créé : web/tests/unit/campaign-state-isolation.test.ts

```ts
/**
 * Campaign files created by tests stay on the isolated path.
 * A protected envelope is not replaced by another identity.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import {
  beginCampaignEnvelope,
  runWithProviderEmissionStore,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

describe("campaign state isolation", () => {
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
  });

  it("refuses to replace a protected envelope with a different campaign", () => {
    const file = process.env.SFIA_CAMPAIGN_STATE_PATH ?? "";
    expect(file).not.toBe("");
    expect(file.includes(`${process.cwd()}/.sfia-evidence`)).toBe(false);
    const original = JSON.stringify({
      campaignId: "g-live-env-test",
      pid: 81536,
      createdAtMs: 1,
      protectPersisted: true,
    });
    writeFileSync(file, original);
    expect(() =>
      runWithProviderEmissionStore(() => {
        beginCampaignEnvelope({
          campaignId: "test-must-not-replace",
          required: true,
          maxHttpAttempts: 2,
        });
      }),
    ).toThrow(/CAMPAIGN_STATE_PROTECTED/);
    expect(readFileSync(file, "utf8")).toBe(original);
  });

  it("reset deletes only the isolated file", () => {
    const file = process.env.SFIA_CAMPAIGN_STATE_PATH ?? "";
    writeFileSync(
      file,
      JSON.stringify({
        campaignId: "ephemeral-test",
        pid: 1,
        createdAtMs: 1,
        protectPersisted: false,
      }),
    );
    __resetProviderEmissionFrontierForTests();
    expect(existsSync(file)).toBe(false);
    expect(
      existsSync(
        `${process.cwd()}/.sfia-evidence/live-campaign-state.json`,
      ),
    ).toBe(false);
  });
});
```

### Fichier créé : web/tests/integration/native-application-turn.pg.test.ts

```ts
/**
 * Application path: postUserMessageAndNora → runNoraCognitiveTurn →
 * generateNoraReply, substituted transport, PostgreSQL e2e.
 * No qualification campaign. No fixture Nora.
 */
import { createHash } from "node:crypto";
import { eq } from "drizzle-orm";
import { afterAll, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { cognitiveWorks } from "@/db/schema";
import { createDevTestSession } from "@/domains/identity/session";
import { openOrCreatePreparation } from "@/domains/preparation/service";
import { listMessages, postUserMessageAndNora } from "@/domains/conversation/service";
import {
  ensureFrontierOpenAIClientInstalled,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-native-application-bbbb";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);
const QUALIFICATION = {
  schemaVersion: "ml4c-sem-qual-v1",
  status: "QUALIFIED",
  goal: "Saluer le Pilote",
  projectIntention: "",
  desiredOutcome: "Une phrase durable",
  initialScope: "",
  proposedProjectName: "",
  intents: [],
  replyDraft: "Bonjour. Résultat durable du socle nominal.",
  workDisposition: "COMPLETE",
  investigationSufficiency: "SUFFICIENT",
  cognitiveWorkRelation: "INDEPENDENT",
};

describe("native application turn", () => {
  afterAll(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
    delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
  });

  it("persists a qualified reply and does not generate again for the same key", async () => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    const prev = { ...process.env };
    Object.assign(process.env, {
      STUDIO_LANE: "DEV",
      OPENAI_API_KEY: TEST_KEY,
      SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
      SFIA_EXPERIMENTAL_SDK_MAX_TURNS: "32",
    });
    delete process.env.STUDIO_E2E;
    delete process.env.STUDIO_FORCE_NORA_FIXTURE;
    delete process.env.STUDIO_NORA_SIMULATED_PROVIDER;
    delete process.env.SFIA_G_LIVE_API;
    delete process.env.SFIA_G_WEB_PUBLIC;
    let responses = 0;
    try {
      const transport = (async (input: RequestInfo | URL) => {
        const url = String(input);
        if (url.includes("/input_tokens")) {
          return new Response(
            JSON.stringify({ object: "response.input_tokens", input_tokens: 28 }),
            { status: 200, headers: { "content-type": "application/json" } },
          );
        }
        responses += 1;
        const text = JSON.stringify(QUALIFICATION);
        return new Response(
          JSON.stringify({
            id: `resp_app_${responses}`,
            object: "response",
            status: "completed",
            model: "gpt-6-luna",
            output: [
              {
                type: "message",
                role: "assistant",
                content: [{ type: "output_text", text }],
              },
            ],
            output_text: text,
            usage: { input_tokens: 28, output_tokens: 18 },
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        );
      }) as typeof fetch;
      await ensureFrontierOpenAIClientInstalled({
        forceReinstall: true,
        fetch: transport,
        maxRetries: 0,
      });
      const session = await createDevTestSession("nominal", { host: "127.0.0.1:3199" });
      const preparation = await openOrCreatePreparation(session.pilotId);
      const key = `turn_nominal_${preparation.id}`;
      const first = await postUserMessageAndNora(
        session.pilotId,
        preparation.id,
        "Dis bonjour.",
        { clientTurnKey: key },
      );
      const afterFirst = responses;
      expect(afterFirst).toBeGreaterThan(0);
      expect(first.assistantMessageId).toBeTruthy();
      expect(first.noraMode).toContain("openai-agents-sdk");
      const messages = await listMessages(session.pilotId, preparation.id);
      const assistant = messages.find((message) => message.id === first.assistantMessageId);
      expect(assistant?.content).toContain("durable");
      const works = await db
        .select({ id: cognitiveWorks.id, status: cognitiveWorks.status, revision: cognitiveWorks.revision })
        .from(cognitiveWorks)
        .where(eq(cognitiveWorks.preparationId, preparation.id));
      expect(works.length).toBe(1);
      expect(works[0]?.status).not.toBe("RUNNING");
      const second = await postUserMessageAndNora(
        session.pilotId,
        preparation.id,
        "Dis bonjour.",
        { clientTurnKey: key },
      );
      expect(second.assistantMessageId).toBe(first.assistantMessageId);
      expect(responses).toBe(afterFirst);
    } finally {
      Object.assign(process.env, prev);
    }
  }, 30_000);
});
```
