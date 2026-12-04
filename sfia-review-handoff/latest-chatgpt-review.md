# SFIA STUDIO NEXT — REVIEW PACK FULL

Cycle : 8 — Delivery / implémentation
Profil : Critical
Date locale : 2026-12-04 06:18 CET
Verdict : READY FOR REVIEW — TECHNICAL EXIT CANDIDATE

Ce verdict n'est pas une réception du socle, pas un GO LIVE, pas une bascule DEV et pas une livraison produit.

## 1. Réalignement documentaire

HEAD local passé de `72509f5a` à `9a183b56` par fast-forward. Le delta documentaire est de 6 fichiers, aucun sous `web/`. Les arbres web des deux commits sont identiques : `35d997da`. Aucun fichier local modifié ne chevauchait ce delta. Index vide avant et après. Les travaux techniques sont restés non commités.

## 2. Borne de sortie

`effectiveResponsesOutputBound` prend le minimum des bornes valides :

- `outputMaxTokens` du catalogue : 128 000 pour Luna, Terra et Sol ;
- place restante dans `contextMaxTokens` après l'entrée native ;
- reliquat de l'enveloppe de 2 000 000 au-dessus de la réserve de 12 000 ;
- borne explicite déjà présente, y compris celle d'une campagne, sans jamais l'augmenter.

Entrée Luna de 36 tokens, enveloppe libre : la valeur envoyée est 128 000, pas environ 1 987 963. Reliquat plus serré à 1 970 000 tokens déjà comptés et entrée 1 000 : 16 999. Entrée 1 040 000 : 10 000, limite de contexte. Borne explicite 4 000 : conservée. Borne explicite 200 000 : ramenée à 128 000. Sol au-dessus de 922 000 : refus. Modèle inconnu : refus, sans fallback.

## 3. 32 tours

`maxTurnsForPolicy` ne retourne 32 que si `SFIA_EXPERIMENTAL_SDK_MAX_TURNS` vaut `32` et que le client fournisseur a été installé avec un fetch substitué. La variable seule laisse les plafonds 2/8/8.

## 4. Preuves

- huit cas de borne : PASS ;
- nominal simple hors campagne, sortie exactement 128 000, qualification `QUALIFIED` : PASS ;
- neuf générations hors campagne, un comptage par génération, sortie 128 000, qualification `QUALIFIED` : PASS ;
- garde, campagne protégée non remplacée, fichier opérationnel reproduit inchangé : PASS ;
- `postUserMessageAndNora` sur `sfia_next_e2e`, réponse persistée, rejeu de même clé sans nouvelle génération : PASS ;
- build isolé `/tmp/sfia-next-catalog-build`, BUILD_ID `3oQHfxBJATTDPcfIgpgml`, types compilés.

Navigateur : `ensemble05-r05-cognitive-recovery.spec.ts` injecte un état UNKNOWN par fixture et se connecte à un serveur DEV. Il n'a pas été lancé contre le PID 6952 ni contre ce candidat. Une rupture réelle de transport dans le navigateur n'est pas démontrée.

La matrice D7 complète n'est pas rejouée. Le cas prouvé est la persistance d'un tour COMPLETE et l'absence de seconde génération pour la même clé.

## 5. Campagne g-live-env-test

Fichier toujours absent. Aucune sauvegarde. Non reconstruite. Non réutilisable.

## 6. Runtime

DEV servi : PID 6952, build `WbRA397NzCIeK0Hi_0fLt`, port 3100. RECETTE : PID 96312, port 3200. HEAD produit : `9a183b56dc9dd229bc51275d9a9611c012fd345d`. Index vide.

## 7. Snapshot

DEV REVIEW SNAPSHOT PUBLISHED — REMOTE VERIFIED

- SHA `fe4c7e7683e7495ec7a66cc0bad82490d6b19102`
- parent `74900acf59118eeb43c745a68e38325882cd6e57`
- arbre `e2842d7fd221e1757a4660931d728e04ceac0cce`
- arbre web `76f5eda33924aa33f0cc1e28644350fce12b11ba`
- delta depuis `74900acf` : 15 fichiers, +555 / −25
- cumul depuis la base `9a183b56` : 30 fichiers, +2641 / −206
- les 15 blobs du delta correspondent au worktree
- le suivi `suivi-conduite-cognitive-et-delegation.md` est dans l'arbre

## 8. Décisions Morris

1. Réception du socle mono-agent.
2. Activation DEV du candidat exact, distincte de la réception.
3. Adoption ou non de 32 tours opérationnels. Le drapeau seul ne les active pas.
4. Campagne LIVE, nouvelle identité, pas `g-live-env-test`.
5. Navigateur cognitif sur le candidat, avec un serveur isolé et un transport substitué. Les suites actuelles injectent UNKNOWN.

La délégation n'est pas commencée. NO RELEASE. NOT ADOPTED.

## 9. Fake / Real

Déterministe sur le catalogue, le nominal prolongé hors campagne, le service de conversation et PostgreSQL de test. Navigateur cognitif non exécuté. Pas de LIVE. DETERMINISTIC PROVEN n'implique pas READY FOR REAL.

## 10. Instruction à ChatGPT

Avant de répondre à Morris, consulter les deux publications.

SOURCE 1 — `sfia/review-handoff`, `sfia-review-handoff/latest-chatgpt-review.md`.

SOURCE 2 — `sfia/next-dev-review`, SHA `fe4c7e7683e7495ec7a66cc0bad82490d6b19102`.

Base documentaire `9a183b56`. Build isolé `3oQHfxBJATTDPcfIgpgml`. Runtime servi `WbRA397NzCIeK0Hi_0fLt`. Aucun passage au LIVE, à la délégation ou à la publication produit.

## 11. Diff utile

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
index f532b266..4751dd31 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
@@ -550,6 +550,20 @@ export function buildCognitivePolicy(
   };
 }

+/**
+ * Set only when the frontier client was installed with a substituted fetch.
+ * The experimental turn env alone must not raise a LIVE client.
+ */
+let substitutedProviderTransport = false;
+
+export function noteSubstitutedProviderTransport(active: boolean): void {
+  substitutedProviderTransport = active;
+}
+
+export function substitutedProviderTransportActive(): boolean {
+  return substitutedProviderTransport;
+}
+
 /**
  * maxTurns for Runner — model↔tool loop budget from policy.
  * NOT identical to provider HTTP call count; no silent hard cap of 12.
@@ -558,7 +572,11 @@ export function buildCognitivePolicy(
 export function maxTurnsForPolicy(policy: CognitivePolicy): number {
   // Morris 04/12: 32 SDK turns for substituted-transport qualification only.
   // Operational profiles stay on their historical ceilings. Any other value is ignored.
-  if ((process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS ?? "").trim() === "32") {
+  // The env flag alone does not raise a client that uses the real fetch.
+  if (
+    substitutedProviderTransport &&
+    (process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS ?? "").trim() === "32"
+  ) {
     return 32;
   }
   return Math.max(2, policy.budgets.maxProviderCalls);
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
index 705390e8..dea754e7 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
@@ -33,10 +33,12 @@ import {
 } from "./provider-response-continuity";
 import {
   admitModelEffort,
+  getResourceCatalogEntry,
   type CognitiveEffort,
   type CognitiveModelId,
   type ResourceAdmissionMode,
 } from "./cognitive-resources";
+import { noteSubstitutedProviderTransport } from "./cognitive-policy";
 import { cognitiveEnvelopeLimits } from "./cognitive-work";

 function admissionModeFromEnv(
@@ -1522,6 +1524,57 @@ function residualOutputTokens(
   return room;
 }

+/**
+ * Minimum of the bounds that actually apply to one Responses generation.
+ * The cumulative envelope is not a per-request output capacity.
+ */
+export function effectiveResponsesOutputBound(input: {
+  modelId: string | null;
+  nativeInput: number | null;
+  explicitOutput: number | null;
+  guard: CognitiveResourceGuard | null;
+}): { ok: true; tokens: number } | { ok: false; reason: string } {
+  const modelId = input.modelId?.trim() ?? "";
+  if (
+    modelId !== "gpt-6-luna" &&
+    modelId !== "gpt-6.1-terra" &&
+    modelId !== "gpt-6.2-sol"
+  ) {
+    return { ok: false, reason: "COGNITIVE_MODEL_UNKNOWN" };
+  }
+  const entry = getResourceCatalogEntry(modelId);
+  if (!entry) return { ok: false, reason: "COGNITIVE_MODEL_UNKNOWN" };
+  if (input.nativeInput == null) {
+    return { ok: false, reason: "COGNITIVE_BOUNDS_UNAVAILABLE" };
+  }
+  if (
+    entry.maxInputTokensDeclared != null &&
+    input.nativeInput > entry.maxInputTokensDeclared
+  ) {
+    return { ok: false, reason: "COGNITIVE_INPUT_ABOVE_DECLARED" };
+  }
+  const contextRoom = entry.contextMaxTokens - input.nativeInput;
+  if (contextRoom <= 0) {
+    return { ok: false, reason: "COGNITIVE_CONTEXT_EXHAUSTED" };
+  }
+  const bounds = [entry.outputMaxTokens, contextRoom];
+  if (input.guard) {
+    const residual = residualOutputTokens(input.guard, input.nativeInput);
+    if (residual == null) {
+      return { ok: false, reason: "RESTITUTION_RESERVE_HELD" };
+    }
+    bounds.push(residual);
+  }
+  if (input.explicitOutput != null && input.explicitOutput > 0) {
+    bounds.push(input.explicitOutput);
+  }
+  const tokens = Math.min(...bounds);
+  if (!Number.isFinite(tokens) || tokens <= 0) {
+    return { ok: false, reason: "COGNITIVE_BOUNDS_UNAVAILABLE" };
+  }
+  return { ok: true, tokens: Math.floor(tokens) };
+}
+
 function admitCognitiveResourceEmission(
   kind: EmissionAttemptKind | undefined,
   bounds: { input: number | null; output: number | null },
@@ -2716,20 +2769,20 @@ export function createFrontierAwareFetch(
           sfia_input_count_fingerprint: countFingerprint,
         };
       }
-      if (demonstrableOutputTokenBound(bodyJson) == null) {
-        const ceiling = residualOutputTokens(
-          cognitiveGuard,
-          nativeInputTokenBound(bodyJson),
+      const decided = effectiveResponsesOutputBound({
+        modelId: typeof bodyJson.model === "string" ? bodyJson.model : null,
+        nativeInput: nativeInputTokenBound(bodyJson),
+        explicitOutput: demonstrableOutputTokenBound(bodyJson),
+        guard: cognitiveGuard,
+      });
+      if (!decided.ok) {
+        throw new ProviderEmissionRefusedError(
+          "CAMPAIGN_ENVELOPE_EXHAUSTED",
+          decided.reason,
         );
-        if (ceiling == null) {
-          throw new ProviderEmissionRefusedError(
-            "CAMPAIGN_ENVELOPE_EXHAUSTED",
-            nativeInputTokenBound(bodyJson) == null
-              ? "COGNITIVE_BOUNDS_UNAVAILABLE"
-              : "RESTITUTION_RESERVE_HELD",
-          );
-        }
-        bodyJson = { ...bodyJson, max_output_tokens: ceiling };
+      }
+      if (demonstrableOutputTokenBound(bodyJson) !== decided.tokens) {
+        bodyJson = { ...bodyJson, max_output_tokens: decided.tokens };
       }
       body = JSON.stringify(bodyJson);
     }
@@ -3054,6 +3107,7 @@ export async function ensureFrontierOpenAIClientInstalled(input?: {
     await clientInstallPromise;
     return { keyFingerprint: installedClientKeyFp };
   }
+  noteSubstitutedProviderTransport(Boolean(input?.fetch));
   clientInstallPromise = (async () => {
     const [{ setDefaultOpenAIClient }, OpenAIMod] = await Promise.all([
       import("@openai/agents"),
@@ -3094,6 +3148,7 @@ export function getInstalledFrontierClientKeyFp(): string | null {
 export function __resetFrontierOpenAIClientInstallForTests(): void {
   clientInstallPromise = null;
   installedClientKeyFp = null;
+  noteSubstitutedProviderTransport(false);
 }

 export function canonicalPayloadFingerprint(fields: Record<string, string>): string {
```

## 12. Fichier créé : web/tests/unit/effective-output-bound.test.ts

```ts
import { describe, expect, it } from "vitest";
import {
  effectiveResponsesOutputBound,
  type CognitiveResourceGuard,
} from "@/domains/conversation/provider-emission-frontier";

function guard(committed: number): CognitiveResourceGuard {
  return {
    committedTokens: committed,
    measuredThisRun: 0,
    inFlight: 0,
    unknownUnreconciled: false,
    partialUnreconciled: false,
    restitutionSpent: false,
    reevalNoted: false,
    maxTokens: 2_000_000,
    reevalTokens: 1_000_000,
    maxSegments: 120,
    reserve: 12_000,
    segmentCalls: 1,
  };
}

describe("effective Responses output bound", () => {
  it("uses the catalog output maximum when the envelope is wide open", () => {
    const decided = effectiveResponsesOutputBound({
      modelId: "gpt-6-luna",
      nativeInput: 36,
      explicitOutput: null,
      guard: guard(0),
    });
    expect(decided).toEqual({ ok: true, tokens: 128_000 });
  });

  it("uses the envelope residual when it is tighter than the catalog", () => {
    const decided = effectiveResponsesOutputBound({
      modelId: "gpt-6-luna",
      nativeInput: 1_000,
      explicitOutput: null,
      guard: guard(1_970_000),
    });
    expect(decided).toEqual({ ok: true, tokens: 16_999 });
  });

  it("keeps an explicit bound that is already lower", () => {
    const decided = effectiveResponsesOutputBound({
      modelId: "gpt-6-luna",
      nativeInput: 36,
      explicitOutput: 4_000,
      guard: guard(0),
    });
    expect(decided).toEqual({ ok: true, tokens: 4_000 });
  });

  it("does not raise an explicit bound above the catalog", () => {
    const decided = effectiveResponsesOutputBound({
      modelId: "gpt-6.1-terra",
      nativeInput: 36,
      explicitOutput: 200_000,
      guard: guard(0),
    });
    expect(decided).toEqual({ ok: true, tokens: 128_000 });
  });

  it("uses the context window when input leaves less room than the output maximum", () => {
    const decided = effectiveResponsesOutputBound({
      modelId: "gpt-6-luna",
      nativeInput: 1_040_000,
      explicitOutput: null,
      guard: guard(0),
    });
    expect(decided).toEqual({ ok: true, tokens: 10_000 });
  });

  it("refuses a Sol input above the declared native input maximum", () => {
    const decided = effectiveResponsesOutputBound({
      modelId: "gpt-6.2-sol",
      nativeInput: 923_000,
      explicitOutput: null,
      guard: guard(0),
    });
    expect(decided).toEqual({ ok: false, reason: "COGNITIVE_INPUT_ABOVE_DECLARED" });
  });

  it("refuses an unknown model instead of inventing a fallback", () => {
    const decided = effectiveResponsesOutputBound({
      modelId: "gpt-unknown",
      nativeInput: 36,
      explicitOutput: null,
      guard: guard(0),
    });
    expect(decided).toEqual({ ok: false, reason: "COGNITIVE_MODEL_UNKNOWN" });
  });

  it("holds the reserve when the residual cannot fund an output", () => {
    const decided = effectiveResponsesOutputBound({
      modelId: "gpt-6-luna",
      nativeInput: 36,
      explicitOutput: null,
      guard: guard(1_990_000),
    });
    expect(decided).toEqual({ ok: false, reason: "RESTITUTION_RESERVE_HELD" });
  });
});
```
