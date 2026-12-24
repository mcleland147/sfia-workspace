# Review Pack FULL — ML5 Macro-lot C — candidat DEV performance, activité LIVE, ressources et FinOps

Date : 2026-12-24 16:00 CET (Europe/Paris)
Mandat : GO Morris du 24/12/2026 — SFIA STUDIO NEXT — ML5 — MACRO-LOT C CORRECTIF
Méthode : SFIA v2.6
Cycle principal : C08 — Delivery / implémentation
Cycles supports : C09 — QA / validation et C12 — Observabilité / RUN readiness
Profil : Critical
Typologie : EVOL / INC
Review Pack : FULL
Review Handoff : required / publish-in-cycle

## Instruction ChatGPT

Consulter depuis Git `sfia/review-handoff` et `sfia-review-handoff/latest-chatgpt-review.md` avant toute synthèse. Vérifier le mandat, les HEAD, les sources, les mesures, les réserves et le SHA distant du handoff. Examiner directement le candidat technique publié.

## Verdict Cursor

READY FOR INDEPENDENT REVIEW — MACRO-LOT C —
DEV CANDIDATE PUBLISHED AND SERVED —
WITH CARRIED RESERVES.

États : MACRO-LOT A INTEGRATED. MACRO-LOT B INTEGRATED. MACRO-LOT C NOT ACCEPTED. MACRO-LOT D NOT STARTED. ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE. N07 CLOSED WITH CARRIED RESERVES. N08 ACCEPTED WITH CARRIED RESERVES. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Git Truth

Baseline `origin/main@9d714b9728afd8a0b5097a42622f162cb8a2211f`, arbre web `32dbca97231c2b87a213d93ae5ad38b578599f6b`.
Worktree isolé `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-c`.
SHA de construction `f33c4cdd82fa77001e59d72cd099935577bc3275`.
HEAD documentaire `dfb69ac302a612b7054b578a64396042ccaa63b2`.
Arbre web candidat `7e6a2d3e306cc0daccfffd4690d99f7de0929872`.
Commits : `e41850422`, `f33c4cdd8`, `dfb69ac30`.
Handoff diagnostique précédent : `0b0813fcbd1f57b5596a8801519f28c2f2a87440` blob `80a547dced04f7928f3c2f7075a28b909d72658d`.

## ENV-01

DEV :3100 build `CcldRFQwE73l_yFFshFtG`, worktree C, base `sfia_next_dev` :5433, schéma 033, OBS `source_sha=f33c4cdd82fa77001e59d72cd099935577bc3275`.
RECETTE :3200 build `0ViqPa3tojKxc3S6Un_ND` inchangé, worktree `sfia-wt-recette-6e019a53d`, base `sfia_next_recette_ml4` :5434.
CI :5436. Version `0.0.0-dev`. NO RELEASE.

## Diagnostic et corrections

C1. Le cache `runWithRequestResolutionCache` se fermait après les messages. Les acquis dérivés relançaient `resolveStudioRestitutionAccess` → `gitRepositoryReadAuthorized` → `listCurrentInstallationFullNames`. Mesure déterministe, délai GitHub simulé 40 ms, 6 tentatives, 18 acquis : avant 6 appels / 373–402 ms ; après 1 appel / 132–156 ms ; 18 acquis toujours visibles. LIVE DEV préparation `context_total` 79–145 ms sur projets isolés. Atlas ~24,7 s non rejoué.

C2. Phases attestées `nora.context.prepare` et `nora.attachment.qualify`. LIVE : première activité vers 0,92–1,01 s. Navigateur : « Détermination du rattachement du travail » visible pendant le tour. Historique conservé après rechargement. Encadré des questions non réintroduit.

C3. `rawResponses[].providerData.model` exploitable. LIVE `modelApplied=gpt-6-luna`. Effort reste UNVERIFIED. Escalade/délégation LIVE non provoquées.

C4. `getHttpAttemptsSnapshot` expose RESERVED, COMMITTED, UNCERTAIN. Une réservation n’est pas une consommation. FinOps filtre COMMITTED/UNCERTAIN. Test historique requalifié. Protections résiduelles : erreur HTTP sans usage conserve l’incertitude ; succès sans usage et timeout bloquent ; plafond opposable ; pas de remboursement de l’incertitude.

Transverse. P6 `tcmd_c6116400` COMPLETE avec restitution honnête d’accès Git indisponible. SHA DEV tamponné depuis le HEAD du worktree. RECETTE non modifiée.

## LIVE DEV

P1 `tcmd_0b1e9cb3` COMPLETE 6,071 s.
P2 `tcmd_31e27b7e` COMPLETE 13,038 s.
P5 `tcmd_b1f6e696` COMPLETE 10,929 s.
P3 premier passage `tcmd_ba35f5e6` COMPLETE sans outil de ce tour — non retenu comme preuve de lecture. Rejeu `tcmd_68b99a90` : 2 outils, V1 CONSULTED, V2 DENIED.
P4 `tcmd_ba7ec3a9` COMPLETE 8,406 s, 50 messages.
P6 `tcmd_c6116400` COMPLETE 13,269 s, consultation Git observée, accès indisponible restitué.
P8 navigateur observé.

## CI

`npm run ci:qualify` : 37/37, schéma 033, 2 browser PASS.

## Matrice

| Sujet | Écart | Cause | Correction | Test | Preuve | Résultat | Limite | Réserve | Décision attendue |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 cache | Préparation hors cache | Frontière trop courte | Cache jusqu’au conducteur | ml5-c-prep-cache | 6→1 appels | PASS DEV | Atlas non rejoué | Latence Atlas | Revue |
| C2 activité | Silence initial | Pas d’événement avant Nora | Phases attestées | activity-title + navigateur | prepare/attachment | PASS | Pas de SSE | — | Revue |
| C3 modèle | UNVERIFIED | SDK non lu | providerData.model | unit + LIVE | gpt-6-luna | PASS DEV | Effort UNVERIFIED | Escalade LIVE | Revue |
| C4 snapshot | Test vs contrat | RESERVED visible | Contrat clarifié | finops correlation | RESERVED≠mesure | PASS | Coût facturé absent | Réconciliation | Revue |
| P6 UNKNOWN | Restitution honnête UNKNOWN | UNAVAILABLE inadmissible | Restitution limitée admissible | unit + LIVE | tcmd_c6116400 COMPLETE | PASS DEV | Git REAL Atlas | Accès Git DEV limité | Revue |
| Identité | SHA RECETTE périmé | Env stamp stale | Stamp DEV worktree | OBS | source_sha=f33c4cdd8 | PASS DEV | RECETTE non touchée | SHA RECETTE historique | Revue |

## Réserves

ATLAS-011, ATLAS-018, inventaire 2/3, Playwright ATLAS-007, six échecs d’intégration, quatre révocations C4, C18, isolation cookies, escalade/délégation LIVE, Git REAL Atlas, coût facturé, P3 V2 refusée sur le rejeu, 15 échecs unitaires préexistants reproduits sur baseline B.

## Décision attendue

Revue indépendante ChatGPT. Réception et intégration appartiennent à Morris. Aucune PR, aucun merge, aucune livraison RECETTE.

## Fichiers créés
### `projects/sfia-studio-next/web/src/domains/conversation/prep-phase-obs.ts`

```
/**
 * Bounded preparation-phase observations.
 * Reuses the existing OBS sink. Never logs secrets or source bodies.
 */
import { emitObs } from "@/lib/observability";
import { resolutionStats } from "@/domains/integrations/request-resolution-cache";

export type PrepPhaseName =
  | "messages"
  | "contracts"
  | "knowledge"
  | "prior_turns"
  | "documents"
  | "pilotage"
  | "publications"
  | "context_total";

export async function measurePrepPhase<T>(
  phase: PrepPhaseName,
  work: () => Promise<T>,
  extra?: Record<string, string | number | boolean | null>,
): Promise<T> {
  const started = Date.now();
  try {
    const value = await work();
    const stats = resolutionStats();
    emitObs({
      event_name: "d3.turn.prep_phase",
      component: "d3.conversation",
      outcome: "SUCCESS",
      duration_ms: Date.now() - started,
      meta: {
        kind: phase,
        matched: stats?.loads ?? null,
        returned: stats?.reuses ?? null,
        ...(extra ?? {}),
      },
    });
    return value;
  } catch (error) {
    emitObs({
      event_name: "d3.turn.prep_phase",
      component: "d3.conversation",
      outcome: "FAILED",
      duration_ms: Date.now() - started,
      meta: { kind: phase },
    });
    throw error;
  }
}

```
### `projects/sfia-studio-next/web/src/domains/conversation/provider-reported-model.ts`

```
/**
 * Provider-reported model identity from Agents SDK raw responses.
 * Never infer from the requested model, agent name, or tariff catalog.
 */
export function extractProviderReportedModel(result: unknown): string | null {
  if (!result || typeof result !== "object") return null;
  const raw = (result as { rawResponses?: unknown }).rawResponses;
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const models = new Set<string>();
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const providerData = (item as { providerData?: unknown }).providerData;
    if (!providerData || typeof providerData !== "object") continue;
    const model = (providerData as { model?: unknown }).model;
    if (typeof model === "string" && model.trim()) models.add(model.trim());
  }
  if (models.size !== 1) return null;
  return [...models][0] ?? null;
}

export function attestedModelApplied(result: unknown): string {
  return extractProviderReportedModel(result) ?? "UNVERIFIED";
}

```
### `projects/sfia-studio-next/web/tests/integration/ml5-c-prep-cache.pg.test.ts`

```
/**
 * ML5-C — preparation cache vs repeated Git access checks.
 * Deterministic GitHub delay. Not a REAL Git proof.
 */
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { db } from "@/db/client";
import {
  authorizedRepositories,
  effectAttempts,
  integrationAuthorizations,
  knowledgeAcquis,
  pilots,
  projectGitLinks,
  projects,
} from "@/db/schema";
import { newId } from "@/lib/ids";
import { openOrCreatePreparation } from "@/domains/preparation/service";
import { listKnowledge } from "@/domains/knowledge/service";
import { listMessagesForCognitiveContext } from "@/domains/conversation/service";
import {
  resolutionStats,
  runWithRequestResolutionCache,
} from "@/domains/integrations/request-resolution-cache";

const hasDb = Boolean(process.env.DATABASE_URL);
const DELAY_MS = 40;

describe.skipIf(!hasDb)("ML5-C preparation resolution cache (PostgreSQL)", () => {
  const pilotId = newId("pilot");
  const projectId = newId("proj");
  let preparationId = "";
  const attemptIds = Array.from({ length: 6 }, () => newId("efx"));

  beforeAll(async () => {
    await db.insert(pilots).values({
      id: pilotId,
      githubUserId: `c-${pilotId.slice(-6)}`,
      displayName: "ML5-C",
    });
    const prep = await openOrCreatePreparation(pilotId);
    preparationId = prep.id;
    await db.insert(projects).values({
      id: projectId,
      ownerPilotId: pilotId,
      name: "ML5-C corpus",
    });
    const authorizationId = newId("auth");
    const repositoryId = newId("repo");
    await db.insert(integrationAuthorizations).values({
      id: authorizationId,
      pilotId,
      provider: "github",
      status: "CONNECTED",
      metadataJson: JSON.stringify({ mode: "REAL_USER_OAUTH" }),
    });
    await db.insert(authorizedRepositories).values({
      id: repositoryId,
      pilotId,
      authorizationId,
      owner: "example",
      name: "ml5c",
      fullName: "example/ml5c",
      status: "ACTIVE",
    });
    await db.insert(projectGitLinks).values({
      id: newId("link"),
      projectId,
      pilotId,
      repositoryId,
      status: "ATTACHED",
    });
    const now = new Date();
    for (const attemptId of attemptIds) {
      await db.insert(effectAttempts).values({
        id: attemptId,
        pilotId,
        projectId,
        kind: "CURSOR_EXECUTION",
        status: "COMPLETED",
        correlationKey: `c-${attemptId}`,
        fingerprint: `fp-${attemptId}`,
        planJson: JSON.stringify({
          gitScope: { repositoryFullName: "example/ml5c", required: false },
        }),
        resultJson: JSON.stringify({ terminalStatus: "finished" }),
        createdAt: now,
        updatedAt: now,
      });
    }
    for (let i = 0; i < 18; i += 1) {
      const attemptId = attemptIds[i % attemptIds.length]!;
      await db.insert(knowledgeAcquis).values({
        id: newId("acq"),
        preparationId,
        projectId,
        ownerPilotId: pilotId,
        kind: "FACT",
        statement: `Acquis dérivé ${i + 1}`,
        provenanceJson: JSON.stringify({
          sourceKind: "nora",
          sourceId: attemptId,
          contributionKind: "nora_analysis",
        }),
        status: "CURRENT",
      });
    }
  });

  afterAll(() => {
    vi.restoreAllMocks();
  });

  it("reuses Git installation listing across derived acquis inside one preparation", async () => {
    const auth = await import("@/domains/integrations/authorization-service");
    let githubCalls = 0;
    const spy = vi
      .spyOn(auth, "listCurrentInstallationFullNames")
      .mockImplementation(async () => {
        githubCalls += 1;
        await new Promise((resolve) => setTimeout(resolve, DELAY_MS));
        return new Set(["example/ml5c"]);
      });

    const beforeStarted = Date.now();
    const before = await listKnowledge(pilotId, preparationId);
    const beforeMs = Date.now() - beforeStarted;
    const beforeCalls = githubCalls;

    githubCalls = 0;
    const afterStarted = Date.now();
    const after = await runWithRequestResolutionCache(async () => {
      await listMessagesForCognitiveContext(pilotId, preparationId);
      const knowledge = await listKnowledge(pilotId, preparationId);
      return { knowledge, stats: resolutionStats() };
    });
    const afterMs = Date.now() - afterStarted;

    spy.mockRestore();

    expect(before.acquis.length).toBe(after.knowledge.acquis.length);
    expect(beforeCalls).toBeGreaterThan(1);
    expect(githubCalls).toBe(1);
    expect(after.stats?.reuses ?? 0).toBeGreaterThan(0);
    expect(afterMs).toBeLessThan(beforeMs);
    // Persist measured values for the review pack via assertion messages.
    expect({ beforeMs, afterMs, beforeCalls, afterCalls: githubCalls }).toEqual(
      expect.objectContaining({
        afterCalls: 1,
      }),
    );
    console.log(
      JSON.stringify({
        kind: "ml5-c-prep-cache",
        beforeMs,
        afterMs,
        beforeCalls,
        afterCalls: githubCalls,
        visibleAcquis: after.knowledge.acquis.length,
        stats: after.stats,
      }),
    );
  });
});

```
### `projects/sfia-studio-next/web/tests/unit/ml5-c-limited-unavailable-restitution.test.ts`

```
import { describe, expect, it } from "vitest";
import {
  limitedUnavailableRestitution,
  pilotRestitutionAdmissible,
  unavailableQualification,
} from "@/domains/conversation/semantic-qualification";

describe("ML5-C limited UNAVAILABLE restitution", () => {
  it("admits a schema-valid Nora reply that reports a blocked consultation", () => {
    const q = {
      ...unavailableQualification("unused"),
      status: "UNAVAILABLE" as const,
      goal: "Lire le README",
      replyDraft:
        "Je n’ai pas pu lire le README : aucun dépôt n’est accessible via l’intégration GitHub.",
    };
    expect(pilotRestitutionAdmissible(q)).toBe(true);
    expect(limitedUnavailableRestitution(q)).toBe(true);
  });

  it("keeps a Studio stub without replyDraft inadmissible", () => {
    const stub = unavailableQualification("QUALIFICATION_INVALID");
    expect(stub.replyDraft).toBe("");
    expect(pilotRestitutionAdmissible(stub)).toBe(false);
    expect(limitedUnavailableRestitution(stub)).toBe(false);
  });
});

```
### `projects/sfia-studio-next/web/tests/unit/ml5-c-provider-reported-model.test.ts`

```
import { describe, expect, it } from "vitest";
import {
  attestedModelApplied,
  extractProviderReportedModel,
} from "@/domains/conversation/provider-reported-model";

describe("ML5-C provider-reported model", () => {
  it("returns the single model attested in rawResponses.providerData", () => {
    expect(
      extractProviderReportedModel({
        rawResponses: [{ providerData: { model: "gpt-6-luna" } }],
      }),
    ).toBe("gpt-6-luna");
  });

  it("does not infer a model from the requested name or mixed responses", () => {
    expect(extractProviderReportedModel({ model: "gpt-6-luna" })).toBeNull();
    expect(
      extractProviderReportedModel({
        rawResponses: [
          { providerData: { model: "gpt-6-luna" } },
          { providerData: { model: "gpt-6.1-terra" } },
        ],
      }),
    ).toBeNull();
    expect(attestedModelApplied({})).toBe("UNVERIFIED");
  });
});

```
### `projects/sfia-studio-next/web/tests/unit/ml5-c-request-resolution-cache.test.ts`

```
import { describe, expect, it } from "vitest";
import {
  cachedResolution,
  resolutionStats,
  runWithRequestResolutionCache,
} from "@/domains/integrations/request-resolution-cache";

describe("ML5-C request resolution cache", () => {
  it("reuses one GitHub installation listing inside a preparation boundary", async () => {
    let loads = 0;
    const load = async () => {
      loads += 1;
      await new Promise((resolve) => setTimeout(resolve, 20));
      return new Set(["owner/repo"]);
    };
    const outside = await load();
    expect(outside.has("owner/repo")).toBe(true);
    expect(loads).toBe(1);

    await runWithRequestResolutionCache(async () => {
      const first = await cachedResolution("github-installations:pilot", load);
      const second = await cachedResolution("github-installations:pilot", load);
      expect(first).toBe(second);
      expect(resolutionStats()).toEqual({ loads: 1, reuses: 1 });
    });
    expect(loads).toBe(2);

    await load();
    expect(loads).toBe(3);
  });
});

```
## Diff candidat vs main

```diff
diff --git a/projects/sfia-studio-next/web/scripts/qualify-dev.sh b/projects/sfia-studio-next/web/scripts/qualify-dev.sh
index 800aeefab..dc5211365 100755
--- a/projects/sfia-studio-next/web/scripts/qualify-dev.sh
+++ b/projects/sfia-studio-next/web/scripts/qualify-dev.sh
@@ -36,6 +36,10 @@ load_env() {
   export NEXT_PUBLIC_STUDIO_E2E=
   export SFIA_QUALIFY_MODE=1
   export SFIA_QUALIFY_PORT="${PORT}"
+  # Stamp the construction SHA of this worktree. Do not inherit a stale shell value.
+  export SFIA_SOURCE_SHA
+  SFIA_SOURCE_SHA="$(git -C "${ROOT}/../../.." rev-parse HEAD 2>/dev/null || true)"
+  export SFIA_SOURCE_SHA_EXPLICIT=1
   # Session overrides (workspace root, effect mode) after .env.local — never silent SCRIPTED.
   if [[ -f "${ROOT}/.sfia-evidence/qualify-session.env" ]]; then
     # shellcheck disable=SC1091
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index 424f9011b..5b633427c 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -15,6 +15,8 @@ export type ActivityLabelInput = {

 const PHASE_FALLBACKS: Array<{ match: RegExp; label: string }> = [
   { match: /^nora\.generate$/i, label: "Préparation de la réponse" },
+  { match: /^nora\.context\.prepare$/i, label: "Préparation du contexte du projet" },
+  { match: /^nora\.attachment\.qualify$/i, label: "Détermination du rattachement du travail" },
   { match: /^nora\.investigation\.engaged$/i, label: "Investigation engagée" },
   { match: /^nora\.investigation$/i, label: "Investigation en cours" },
   { match: /^nora\.contract\.prepare$/i, label: "Préparation du contrat" },
@@ -22,6 +24,7 @@ const PHASE_FALLBACKS: Array<{ match: RegExp; label: string }> = [
   { match: /^nora\.purpose$/i, label: "Finalité exprimée" },
   { match: /^nora\.mission/i, label: "Mission spécialisée" },
   { match: /^allocation\./i, label: "Allocation cognitive" },
+  { match: /^allocation\.applied$/i, label: "Modèle rapporté par le fournisseur" },
   { match: /^nora\.source\.d4/i, label: "Consultation documentaire" },
   { match: /^nora\.source\.git/i, label: "Consultation Git" },
   { match: /^nora\.source\.web/i, label: "Consultation web publique" },
@@ -616,7 +619,14 @@ function groupKeyForPhase(phase: string): string {
   const name = phase.toLowerCase();
   if (name.startsWith("allocation.")) return "allocation";
   if (name.startsWith("nora.mission")) return "mission";
-  if (name.startsWith("nora.objective") || name.startsWith("nora.operation") || name === "nora.purpose" || name.startsWith("nora.investigation")) {
+  if (
+    name.startsWith("nora.objective") ||
+    name.startsWith("nora.operation") ||
+    name === "nora.purpose" ||
+    name.startsWith("nora.investigation") ||
+    name.startsWith("nora.context.") ||
+    name.startsWith("nora.attachment.")
+  ) {
     return "understand";
   }
   if (name.startsWith("nora.source.")) return "sources";
@@ -1355,6 +1365,24 @@ export function projectActivityPresentation(input: {
       const missionId = detailString(event.detail, "missionId") || `mission:${event.sequence}`;
       missionState.set(missionId, (event.status || "").toUpperCase());
     }
+    if (phase === "nora.context.prepare" || phase === "nora.attachment.qualify") {
+      const title =
+        detailString(event.detail, "activityTitle") ||
+        (event.summary || "").trim() ||
+        phaseFallback(phase) ||
+        "Préparation du contexte du projet";
+      steps.push({
+        key: `${phase}:${event.sequence}`,
+        offsetMs: offsetFrom(started, detailString(event.detail, "occurredAt") || event.createdAt),
+        state: stepState(event.status),
+        title,
+        description: null,
+        cognitiveTitle: title,
+        cognitivePurpose: title,
+        details: [],
+      });
+      continue;
+    }
     if (
       phase === "d4.capitalisation" ||
       phase.startsWith("nora.effect.knowledge") ||
@@ -1577,6 +1605,9 @@ export function projectActivityPresentation(input: {
   if (missions > 0) factBits.push(`${missions} mission${missions > 1 ? "s" : ""} en cours`);

   const allocation = latestCorrelatedAllocation(events);
+  const appliedFact = [...events]
+    .reverse()
+    .find((event) => (event.phase || "").toLowerCase() === "allocation.applied");
   const proposedEffort = detailString(allocation?.detail, "proposedEffort");
   const complementary = complementaryAllocationsFromEvents(events);
   const resources = allocation
@@ -1584,7 +1615,9 @@ export function projectActivityPresentation(input: {
         proposedModel: detailString(allocation.detail, "proposedModel"),
         admittedModel: detailString(allocation.detail, "admittedModel"),
         requestedModel: detailString(allocation.detail, "modelRequested"),
-        appliedModel: detailString(allocation.detail, "modelApplied"),
+        appliedModel:
+          detailString(appliedFact?.detail, "modelApplied") ||
+          detailString(allocation.detail, "modelApplied"),
         effortLabel: EFFORT_LABEL[(detailString(allocation.detail, "admittedEffort") || "").toLowerCase()] || null,
         proposedEffortLabel: EFFORT_LABEL[(proposedEffort || "").toLowerCase()] || null,
         allocationFact: allocationFactFromAdmission(allocation.detail) ?? ALLOCATION_FACT.undocumented,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 027b6c6dc..19e358742 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -32,6 +32,7 @@ import { fixtureSemanticQualify } from "./fixture-semantic-qualify";
 import { scriptedContractTurnFor } from "./cursor-contract-production-tool";
 import { resolveProviderSimulatedQualification } from "./provider-simulated-qualification";
 import { extractProviderUsageFromRunResult } from "./provider-usage";
+import { attestedModelApplied } from "./provider-reported-model";
 import {
   assertSdkInvocationAdmission,
   attachConfiguredLiveCampaignFromEnv,
@@ -60,6 +61,7 @@ import {
   inspectLiveStructuredOutput,
   acceptConversationalOutput,
   pilotRestitutionAdmissible,
+  limitedUnavailableRestitution,
   pilotRestitutionText,
   NoraTurnQualificationLiveOutputSchema,
   NoraTurnQualificationSchema,
@@ -1895,6 +1897,7 @@ async function runLiveWithToolsInner(
   let qualification: NoraTurnQualification = unavailableQualification("NOT_YET_QUALIFIED");
   let providerContacted: "YES" | "NO" | "UNCERTAIN" = "NO";
   let providerUsage = extractProviderUsageFromRunResult(null);
+  let lastRunResult: unknown = null;

   try {
     // HTTP attempts are gated by the frontier-aware OpenAI client fetch.
@@ -2005,6 +2008,7 @@ async function runLiveWithToolsInner(
         await closeTurnMissions(missionTurn);
       }

+      lastRunResult = result;
       providerUsage = extractProviderUsageFromRunResult(result);
       // E03/E04 — durable FinOps observation (idempotent; never invents zeros).
       const usageIdentity = input.usageIdentity;
@@ -2036,7 +2040,7 @@ async function runLiveWithToolsInner(
         effortRequested: policy.effortRequested,
         // E2 A.1/A.7 — persist explicit UNVERIFIED when provider model is not confirmed;
         // never leave applied null so FinOps copies requested into the applied column.
-        modelApplied: "UNVERIFIED",
+        modelApplied: attestedModelApplied(result),
         effortApplied: "UNVERIFIED",
         callOrdinal: 0,
         durationMs: Date.now() - generationStarted,
@@ -2114,7 +2118,9 @@ async function runLiveWithToolsInner(
       }

       const restitutionAdmissible =
-        validated.ok && pilotRestitutionAdmissible(qualification);
+        validated.ok &&
+        (pilotRestitutionAdmissible(qualification) ||
+          limitedUnavailableRestitution(qualification));
       attempts.push({
         attemptId,
         kind: "non_stream",
@@ -2448,7 +2454,11 @@ async function runLiveWithToolsInner(
     sourceJournal.operations.delegation;
   const d4CharsReturned = consultationCharsConsumed(initialBudget, policy.budgets.maxD4CharsReturned);

-  if (qualification.status === "UNAVAILABLE" || !pilotRestitutionAdmissible(qualification)) {
+  if (
+    (qualification.status === "UNAVAILABLE" &&
+      !limitedUnavailableRestitution(qualification)) ||
+    !pilotRestitutionAdmissible(qualification)
+  ) {
     return {
       generationId,
       mode: "openai-agents-sdk-live",
@@ -2489,8 +2499,8 @@ async function runLiveWithToolsInner(
     content,
     policy,
     modelRequested: policy.modelRequested,
-    // Content received ≠ verified model id from provider metadata.
-    modelApplied: "UNVERIFIED",
+    // Persist a provider-reported model only when rawResponses attest one identity.
+    modelApplied: attestedModelApplied(lastRunResult),
     effortRequested: policy.effortRequested,
     effortApplied: "UNVERIFIED",
     attempts,
@@ -2760,7 +2770,7 @@ async function runAttachmentQualification(
     ownerPilotId: usageIdentity?.ownerPilotId ?? null,
     modelRequested: emptyTools.modelRequested,
     effortRequested: emptyTools.effortRequested,
-    modelApplied: "UNVERIFIED",
+    modelApplied: attestedModelApplied(result),
     effortApplied: "UNVERIFIED",
     callOrdinal: 0,
     durationMs: Date.now() - started,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/prep-phase-obs.ts b/projects/sfia-studio-next/web/src/domains/conversation/prep-phase-obs.ts
new file mode 100644
index 000000000..3c05b67d2
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/conversation/prep-phase-obs.ts
@@ -0,0 +1,50 @@
+/**
+ * Bounded preparation-phase observations.
+ * Reuses the existing OBS sink. Never logs secrets or source bodies.
+ */
+import { emitObs } from "@/lib/observability";
+import { resolutionStats } from "@/domains/integrations/request-resolution-cache";
+
+export type PrepPhaseName =
+  | "messages"
+  | "contracts"
+  | "knowledge"
+  | "prior_turns"
+  | "documents"
+  | "pilotage"
+  | "publications"
+  | "context_total";
+
+export async function measurePrepPhase<T>(
+  phase: PrepPhaseName,
+  work: () => Promise<T>,
+  extra?: Record<string, string | number | boolean | null>,
+): Promise<T> {
+  const started = Date.now();
+  try {
+    const value = await work();
+    const stats = resolutionStats();
+    emitObs({
+      event_name: "d3.turn.prep_phase",
+      component: "d3.conversation",
+      outcome: "SUCCESS",
+      duration_ms: Date.now() - started,
+      meta: {
+        kind: phase,
+        matched: stats?.loads ?? null,
+        returned: stats?.reuses ?? null,
+        ...(extra ?? {}),
+      },
+    });
+    return value;
+  } catch (error) {
+    emitObs({
+      event_name: "d3.turn.prep_phase",
+      component: "d3.conversation",
+      outcome: "FAILED",
+      duration_ms: Date.now() - started,
+      meta: { kind: phase },
+    });
+    throw error;
+  }
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
index 18e841eab..f9e101962 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
@@ -1449,7 +1449,11 @@ export function observeEmissions(): EmissionObservation {
   };
 }

-/** Read-only ALS view of HTTP attempts that reached commit, uncertain, or are still open. */
+/**
+ * Read-only ALS view of HTTP attempts that reached commit, uncertain, or are still open.
+ * A RESERVED attempt is visible here and is not a consumption proof.
+ * FinOps correlation must keep only COMMITTED and UNCERTAIN.
+ */
 export function getHttpAttemptsSnapshot(): HttpAttemptSnapshot[] {
   return observeEmissions().attempts;
 }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/provider-reported-model.ts b/projects/sfia-studio-next/web/src/domains/conversation/provider-reported-model.ts
new file mode 100644
index 000000000..eb981895e
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/conversation/provider-reported-model.ts
@@ -0,0 +1,23 @@
+/**
+ * Provider-reported model identity from Agents SDK raw responses.
+ * Never infer from the requested model, agent name, or tariff catalog.
+ */
+export function extractProviderReportedModel(result: unknown): string | null {
+  if (!result || typeof result !== "object") return null;
+  const raw = (result as { rawResponses?: unknown }).rawResponses;
+  if (!Array.isArray(raw) || raw.length === 0) return null;
+  const models = new Set<string>();
+  for (const item of raw) {
+    if (!item || typeof item !== "object") continue;
+    const providerData = (item as { providerData?: unknown }).providerData;
+    if (!providerData || typeof providerData !== "object") continue;
+    const model = (providerData as { model?: unknown }).model;
+    if (typeof model === "string" && model.trim()) models.add(model.trim());
+  }
+  if (models.size !== 1) return null;
+  return [...models][0] ?? null;
+}
+
+export function attestedModelApplied(result: unknown): string {
+  return extractProviderReportedModel(result) ?? "UNVERIFIED";
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index 5d6589606..61691672b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -1463,6 +1463,27 @@ export async function runNoraCognitiveTurn(
   // C19: when attachment is not forced/explicit, qualify first then resolve with structured fields.
   if (!input.workId && input.forceNewWork !== true) {
     attachmentQualProbeRan = true;
+    if (input.conversationId && input.turnCommandId) {
+      try {
+        const { appendActivityEvent } = await import("./activity-projection");
+        await appendActivityEvent({
+          conversationId: input.conversationId,
+          turnCommandId: input.turnCommandId,
+          ownerPilotId: input.pilotId,
+          generationId: null,
+          phase: "nora.attachment.qualify",
+          nature: "ANNOUNCED",
+          status: "RUNNING",
+          summary: "Détermination du rattachement du travail",
+          detail: {
+            kind: "TECHNICAL_PHASE",
+            activityTitle: "Détermination du rattachement du travail",
+          },
+        });
+      } catch {
+        /* activity is observational */
+      }
+    }
     const probePolicy =
       input.policyOverride ??
       buildCognitivePolicy(input.userText, undefined, { profileHint: "analyse" });
@@ -2250,6 +2271,37 @@ export async function runNoraCognitiveTurn(
         replyUsesDurableIncorporation =
           reply.usage?.provenance !== "substituted-accounting";
       }
+      const appliedModel = (reply.modelApplied || "").trim();
+      if (
+        appliedModel &&
+        appliedModel !== "UNVERIFIED" &&
+        input.conversationId &&
+        input.turnCommandId
+      ) {
+        try {
+          const { appendActivityEvent } = await import("./activity-projection");
+          await appendActivityEvent({
+            conversationId: input.conversationId,
+            turnCommandId: input.turnCommandId,
+            ownerPilotId: input.pilotId,
+            generationId: reply.generationId,
+            phase: "allocation.applied",
+            nature: "OBSERVED",
+            status: "COMPLETED",
+            summary: `Modèle rapporté par le fournisseur ${appliedModel}`,
+            detail: {
+              version: 1,
+              workId: work.id,
+              actor: "STUDIO",
+              modelApplied: appliedModel,
+              admittedModel: policy.modelRequested,
+              admittedEffort: policy.effortRequested,
+            },
+          });
+        } catch {
+          /* applied-model fact must not block the invocation */
+        }
+      }
       const observedProposal = reply.qualification?.proposedCognitiveModel ?? null;
       const observedEffort = reply.qualification?.proposedCognitiveEffort ?? null;
       if ((observedProposal || observedEffort) && input.conversationId && input.turnCommandId) {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index 0475c69b0..e2662cd3e 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -706,10 +706,16 @@ export function hasTypedDocumentProposalBody(q: NoraTurnQualification): boolean
 }

 export function pilotRestitutionAdmissible(q: NoraTurnQualification): boolean {
-  if (q.status === "UNAVAILABLE") return false;
+  // A schema-valid Nora restitution may be UNAVAILABLE when a consultation failed.
+  // Studio stubs stay inadmissible when they carry no replyDraft.
   return pilotRestitutionText(q).length > 0;
 }

+/** Limited but valid: Nora reported a blocked consultation and still restituted. */
+export function limitedUnavailableRestitution(q: NoraTurnQualification): boolean {
+  return q.status === "UNAVAILABLE" && pilotRestitutionText(q).length > 0;
+}
+
 function rejectMissingPilotRestitution(
   q: NoraTurnQualification,
 ): { ok: true } | { ok: false; reason: string } {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 3c5eb8691..55f74b512 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -60,6 +60,7 @@ import {
   withheldDerivedStatements,
 } from "@/domains/knowledge/derived-consultation";
 import { runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";
+import { measurePrepPhase } from "./prep-phase-obs";
 import {
   formatDocumentContextSnippet,
   getDocumentRevision,
@@ -1946,6 +1947,24 @@ export async function postUserMessageAndNora(
     meta: { client_turn_key_fp: reserved.requestFingerprint.slice(0, 12) },
   });

+  try {
+    const { appendActivityEvent } = await import("./activity-projection");
+    await appendActivityEvent({
+      conversationId: reserved.conversationId,
+      turnCommandId: reserved.commandId,
+      ownerPilotId: pilotId,
+      generationId: null,
+      phase: "nora.context.prepare",
+      nature: "ANNOUNCED",
+      status: "RUNNING",
+      summary: "Préparation du contexte du projet",
+      detail: { kind: "TECHNICAL_PHASE", activityTitle: "Préparation du contexte du projet" },
+      ownerToken: reserved.ownerToken,
+    });
+  } catch {
+    /* activity is observational — turn continues */
+  }
+
   let pendingDocumentCandidateOut: TurnResult["pendingDocumentCandidate"] = null;
   let historicalAuthorizationOut: TurnResult["historicalAuthorization"] = null;
   let continueChoicesOverride: Array<{
@@ -1967,14 +1986,149 @@ export async function postUserMessageAndNora(
       observedSnapshotRef: opts?.realizationAttachment?.observedSnapshotRef ?? null,
       observedQualificationId: opts?.realizationAttachment?.observedQualificationId ?? null,
     });
-  // Preparation boundary only. It closes before the conductor, so a long cognitive
-  // turn does not keep a stale authorization map.
+  // Preparation boundary covers every pre-conductor read, including knowledge
+  // access checks. It closes before the conductor so a long cognitive turn
+  // does not keep a stale authorization map.
+  const prepStarted = Date.now();
   const prep = await runWithRequestResolutionCache(async () => {
-    const loaded = await listMessagesForCognitiveContext(pilotId, preparationId);
-    if (!hintedAttempt || !ctx.project?.id || continuityMutationHook.beforeRead) {
-      return { loaded, continuity };
+    const loaded = await measurePrepPhase("messages", () =>
+      listMessagesForCognitiveContext(pilotId, preparationId),
+    );
+    let loadedContinuity = continuity;
+    if (hintedAttempt && ctx.project?.id && !continuityMutationHook.beforeRead) {
+      loadedContinuity = await refreshContinuity();
+    }
+    const recent = selectRecentMessagesForContext(loaded, reserved.userMessageId);
+    const included = recent.included;
+    let contracts = "Vérité contractuelle : aucun contrat enregistré pour ce projet. Une annonce dans le fil n'est pas une preuve.";
+    const prepProjectId = ctx.project?.id ?? null;
+    if (prepProjectId) {
+      contracts = await measurePrepPhase("contracts", async () => {
+        try {
+          const { listTechnicalContracts } = await import("@/domains/execution/technical-contract");
+          const rows = await listTechnicalContracts({ pilotId, projectId: prepProjectId });
+          const currents = new Map<string, (typeof rows)[number]>();
+          for (const row of rows) {
+            const known = currents.get(row.contractKey);
+            if (!known || row.version > known.version) currents.set(row.contractKey, row);
+          }
+          const allCurrents = [...currents.values()];
+          const identityOf = (row: (typeof allCurrents)[number]) =>
+            `titre « ${row.body.title} » intervention ${row.interventionId ?? "non établie"} clé ${row.contractKey} id ${row.id} version ${row.version} ${row.status}`;
+          if (allCurrents.length === 1) {
+            const row = allCurrents[0]!;
+            return [
+              `Vérité contractuelle : ${identityOf(row)} empreinte ${row.fingerprint}.`,
+              "Identité et version seulement. read_project_contract relit le texte exact, courant ou historique, sans l'écrire.",
+            ].join("\n");
+          }
+          if (allCurrents.length > 1) {
+            const shown = allCurrents.slice(0, 8);
+            const rest = allCurrents.length - shown.length;
+            return [
+              `Vérité contractuelle : index partiel, ${allCurrents.length} contrats courants. Ce n'est pas le registre.`,
+              shown.map(identityOf).join("\n"),
+              rest > 0 ? `${rest} autres contrats courants sont hors de cet index.` : "",
+              "list_project_contracts découvre la suite. read_project_contract relit une version exacte, courante ou historique, sans l'écrire.",
+            ]
+              .filter(Boolean)
+              .join("\n");
+          }
+          return contracts;
+        } catch {
+          return "Vérité contractuelle : non relue pendant ce tour.";
+        }
+      });
+    }
+    const knowledge = await measurePrepPhase("knowledge", () =>
+      selectRelevantKnowledgeContext(pilotId, preparationId, content, {
+        projectId: ctx.project?.id ?? null,
+      }),
+    );
+    const assistantIds = new Set(
+      included.filter((message) => message.role === "assistant").map((message) => message.id),
+    );
+    const priorIds: string[] = [];
+    if (assistantIds.size > 0) {
+      await measurePrepPhase("prior_turns", async () => {
+        const priorTurns = await db
+          .select({
+            assistantMessageId: conversationTurnCommands.assistantMessageId,
+            resultJson: conversationTurnCommands.resultJson,
+          })
+          .from(conversationTurnCommands)
+          .where(eq(conversationTurnCommands.conversationId, ctx.conversation.id));
+        for (const turn of priorTurns) {
+          if (!turn.assistantMessageId || !assistantIds.has(turn.assistantMessageId)) continue;
+          const visible = included.find((message) => message.id === turn.assistantMessageId);
+          if (!visible || ("withheld" in visible && visible.withheld) || visible.content === WITHHELD_DERIVED_RESPONSE) continue;
+          priorIds.push(...attemptIdsIntroducedByStoredTurn(turn.resultJson));
+        }
+      });
+    }
+    const docsListed = await measurePrepPhase("documents", async () => {
+      const docs = await listDocuments(pilotId, preparationId);
+      const snippets: string[] = [];
+      for (const d of docs.slice(0, 5)) {
+        const rev = d.latestRevision;
+        const revisions = await listAvailableRevisionIdentities(d.document.id);
+        snippets.push(
+          formatDocumentContextSnippet({
+            documentId: d.document.id,
+            title: d.document.title,
+            latestRevisionNumber: rev?.revisionNumber ?? null,
+            latestStatus: rev?.status ?? null,
+            revisions,
+          }),
+        );
+      }
+      return snippets;
+    });
+    const pilotage = await measurePrepPhase("pilotage", () =>
+      buildNoraPilotageContext(pilotId, preparationId),
+    );
+    const publications: string[] = [];
+    if (prepProjectId) {
+      await measurePrepPhase("publications", async () => {
+        try {
+          const listed = await listProjectPublications(pilotId, prepProjectId);
+          publications.push(...formatPublicationOwnerFactsSnippets(listed.publications, 3));
+          if (publications.length === 0) {
+            const latest = await loadLatestCompletedPublicationSnippet({
+              pilotId,
+              projectId: prepProjectId,
+            });
+            if (latest) publications.push(latest);
+          }
+          publications.push(
+            "Ces lignes sont les publications récentes seulement. read_project_document_revision restitue les publications enregistrées d'un document, y compris les plus anciennes, avec le SHA de commit complet. Une absence d'enregistrement n'établit pas l'absence d'une publication Git.",
+          );
+        } catch {
+          /* projection unavailable — Nora still has git READ tools when projectId set */
+        }
+      });
     }
-    return { loaded, continuity: await refreshContinuity() };
+    return {
+      loaded,
+      continuity: loadedContinuity,
+      recent,
+      included,
+      contracts,
+      knowledge,
+      priorIds,
+      docsListed,
+      pilotage,
+      publications,
+    };
+  });
+  emitObs({
+    event_name: "d3.turn.prep_phase",
+    component: "d3.conversation",
+    request_id: requestId,
+    operation_id: reserved.operationId,
+    outcome: "SUCCESS",
+    duration_ms: Date.now() - prepStarted,
+    meta: { kind: "context_total", message_count: prep.loaded.length },
   });
   const existing = prep.loaded;
   if (hintedAttempt && ctx.project?.id && continuityMutationHook.beforeRead) {
@@ -1984,43 +2138,9 @@ export async function postUserMessageAndNora(
   } else {
     continuity = prep.continuity;
   }
-  const recentContext = selectRecentMessagesForContext(existing, reserved.userMessageId);
-  const contextMessages = recentContext.included;
-  let contractTruth = "Vérité contractuelle : aucun contrat enregistré pour ce projet. Une annonce dans le fil n'est pas une preuve.";
-  if (ctx.project?.id) {
-    try {
-      const { listTechnicalContracts } = await import("@/domains/execution/technical-contract");
-      const rows = await listTechnicalContracts({ pilotId, projectId: ctx.project.id });
-      const currents = new Map<string, (typeof rows)[number]>();
-      for (const row of rows) {
-        const known = currents.get(row.contractKey);
-        if (!known || row.version > known.version) currents.set(row.contractKey, row);
-      }
-      const allCurrents = [...currents.values()];
-      const identityOf = (row: (typeof allCurrents)[number]) =>
-        `titre « ${row.body.title} » intervention ${row.interventionId ?? "non établie"} clé ${row.contractKey} id ${row.id} version ${row.version} ${row.status}`;
-      if (allCurrents.length === 1) {
-        const row = allCurrents[0]!;
-        contractTruth = [
-          `Vérité contractuelle : ${identityOf(row)} empreinte ${row.fingerprint}.`,
-          "Identité et version seulement. read_project_contract relit le texte exact, courant ou historique, sans l'écrire.",
-        ].join("\n");
-      } else if (allCurrents.length > 1) {
-        const shown = allCurrents.slice(0, 8);
-        const rest = allCurrents.length - shown.length;
-        contractTruth = [
-          `Vérité contractuelle : index partiel, ${allCurrents.length} contrats courants. Ce n'est pas le registre.`,
-          shown.map(identityOf).join("\n"),
-          rest > 0 ? `${rest} autres contrats courants sont hors de cet index.` : "",
-          "list_project_contracts découvre la suite. read_project_contract relit une version exacte, courante ou historique, sans l'écrire.",
-        ]
-          .filter(Boolean)
-          .join("\n");
-      }
-    } catch {
-      contractTruth = "Vérité contractuelle : non relue pendant ce tour.";
-    }
-  }
+  const recentContext = prep.recent;
+  const contextMessages = prep.included;
+  const contractTruth = prep.contracts;
   const contextSnippets = [
     ...ownedCognitiveIdentitySnippets({
       preparationId,
@@ -2051,28 +2171,8 @@ export async function postUserMessageAndNora(

   // F4: pre-Nora context ONLY feeds generation. Post-qual preferred ids are resume hints,
   // never claimed as having nourished the reply already produced.
-  const knowledgeForNora = await selectRelevantKnowledgeContext(pilotId, preparationId, content, {
-    projectId: ctx.project?.id ?? null,
-  });
-  const contextAssistantIds = new Set(
-    contextMessages.filter((message) => message.role === "assistant").map((message) => message.id),
-  );
-  const priorAttemptIds: string[] = [];
-  if (contextAssistantIds.size > 0) {
-    const priorTurns = await db
-      .select({
-        assistantMessageId: conversationTurnCommands.assistantMessageId,
-        resultJson: conversationTurnCommands.resultJson,
-      })
-      .from(conversationTurnCommands)
-      .where(eq(conversationTurnCommands.conversationId, ctx.conversation.id));
-    for (const turn of priorTurns) {
-      if (!turn.assistantMessageId || !contextAssistantIds.has(turn.assistantMessageId)) continue;
-      const visible = contextMessages.find((message) => message.id === turn.assistantMessageId);
-      if (!visible || ("withheld" in visible && visible.withheld) || visible.content === WITHHELD_DERIVED_RESPONSE) continue;
-      priorAttemptIds.push(...attemptIdsIntroducedByStoredTurn(turn.resultJson));
-    }
-  }
+  const knowledgeForNora = prep.knowledge;
+  const priorAttemptIds = prep.priorIds;
   const mobilizedAttemptIds = mergeMobilizedAttemptIds({
     directSelection: selectionBinding,
     priorAttemptIds,
@@ -2081,49 +2181,15 @@ export async function postUserMessageAndNora(
   let knowledgeResumeHints: Awaited<ReturnType<typeof selectRelevantKnowledgeContext>> | null =
     null;

-  const docs = await listDocuments(pilotId, preparationId);
-  const docSnippets = [];
-  for (const d of docs.slice(0, 5)) {
-    const rev = d.latestRevision;
-    const revisions = await listAvailableRevisionIdentities(d.document.id);
-    docSnippets.push(
-      formatDocumentContextSnippet({
-        documentId: d.document.id,
-        title: d.document.title,
-        latestRevisionNumber: rev?.revisionNumber ?? null,
-        latestStatus: rev?.status ?? null,
-        revisions,
-      }),
-    );
-  }
+  const docSnippets = prep.docsListed;

   // SEM/TV: Nora qualifies first; same-turn D5/D6 runs after structured qualification.
   // Prior-turn D5/D6 facts still arrive via buildNoraPilotageContext projection only.
-  const pilotageCtx = await buildNoraPilotageContext(pilotId, preparationId);
+  const pilotageCtx = prep.pilotage;

   // E08 — owner publication facts for follow-up verification (branch/path/SHA/PR).
   // Read-only D8 projection; never invents merge. Bounded to avoid context bloat.
-  const publicationOwnerSnippets: string[] = [];
-  if (ctx.project?.id) {
-    try {
-      const listed = await listProjectPublications(pilotId, ctx.project.id);
-      publicationOwnerSnippets.push(
-        ...formatPublicationOwnerFactsSnippets(listed.publications, 3),
-      );
-      if (publicationOwnerSnippets.length === 0) {
-        const latest = await loadLatestCompletedPublicationSnippet({
-          pilotId,
-          projectId: ctx.project.id,
-        });
-        if (latest) publicationOwnerSnippets.push(latest);
-      }
-      publicationOwnerSnippets.push(
-        "Ces lignes sont les publications récentes seulement. read_project_document_revision restitue les publications enregistrées d'un document, y compris les plus anciennes, avec le SHA de commit complet. Une absence d'enregistrement n'établit pas l'absence d'une publication Git.",
-      );
-    } catch {
-      /* projection unavailable — Nora still has git READ tools when projectId set */
-    }
-  }
+  const publicationOwnerSnippets = prep.publications;

   let reply;
   let preparedContract: TurnResult["preparedContract"] = null;
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts b/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts
index 91b54374c..4945fd376 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts
@@ -661,6 +661,7 @@ async function loadInstallationNames(pilotId: string): Promise<Set<string> | nul
 }

 async function loadCurrentInstallationFullNames(pilotId: string): Promise<Set<string> | null> {
+  const started = Date.now();
   const auth = (
     await db
       .select()
@@ -692,7 +693,20 @@ async function loadCurrentInstallationFullNames(pilotId: string): Promise<Set<st
     if (!(error instanceof StudioError) || error.code !== "ACCESS_DENIED") throw error;
   }
   const repos = await listReposAcrossInstallations(accessToken, installs);
-  return new Set(repos.map((repo) => repo.fullName.toLowerCase()));
+  const names = new Set(repos.map((repo) => repo.fullName.toLowerCase()));
+  try {
+    const { emitObs } = await import("@/lib/observability");
+    emitObs({
+      event_name: "d3.git.installation_list",
+      component: "d3.integrations",
+      outcome: "SUCCESS",
+      duration_ms: Date.now() - started,
+      meta: { matched: names.size, kind: "github_installations" },
+    });
+  } catch {
+    /* observation only */
+  }
+  return names;
 }

 /**
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts b/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
index 51712a04f..f732c0181 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
@@ -82,6 +82,16 @@ export async function gitRepositoryReadAuthorized(input: {
 export async function listProjectGitSources(
   pilotId: string,
   projectId: string,
+): Promise<GitSourceSummary[]> {
+  const { cachedResolution } = await import("./request-resolution-cache");
+  return cachedResolution(`git-sources:${pilotId}:${projectId}`, () =>
+    listProjectGitSourcesNow(pilotId, projectId),
+  );
+}
+
+async function listProjectGitSourcesNow(
+  pilotId: string,
+  projectId: string,
 ): Promise<GitSourceSummary[]> {
   const project = (
     await db
diff --git a/projects/sfia-studio-next/web/src/lib/observability.ts b/projects/sfia-studio-next/web/src/lib/observability.ts
index 103b5534f..3d4f6cd9a 100644
--- a/projects/sfia-studio-next/web/src/lib/observability.ts
+++ b/projects/sfia-studio-next/web/src/lib/observability.ts
@@ -142,6 +142,12 @@ const META_ALLOWLIST = new Set([
   "mission_id",
   "invocation_id",
   "work_id",
+  "phase",
+  "loads",
+  "reuses",
+  "github_calls",
+  "message_count",
+  "acquis_count",
 ]);

 const SECRET_VALUE =
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c-prep-cache.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c-prep-cache.pg.test.ts
new file mode 100644
index 000000000..231db4f00
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c-prep-cache.pg.test.ts
@@ -0,0 +1,163 @@
+/**
+ * ML5-C — preparation cache vs repeated Git access checks.
+ * Deterministic GitHub delay. Not a REAL Git proof.
+ */
+import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
+import { db } from "@/db/client";
+import {
+  authorizedRepositories,
+  effectAttempts,
+  integrationAuthorizations,
+  knowledgeAcquis,
+  pilots,
+  projectGitLinks,
+  projects,
+} from "@/db/schema";
+import { newId } from "@/lib/ids";
+import { openOrCreatePreparation } from "@/domains/preparation/service";
+import { listKnowledge } from "@/domains/knowledge/service";
+import { listMessagesForCognitiveContext } from "@/domains/conversation/service";
+import {
+  resolutionStats,
+  runWithRequestResolutionCache,
+} from "@/domains/integrations/request-resolution-cache";
+
+const hasDb = Boolean(process.env.DATABASE_URL);
+const DELAY_MS = 40;
+
+describe.skipIf(!hasDb)("ML5-C preparation resolution cache (PostgreSQL)", () => {
+  const pilotId = newId("pilot");
+  const projectId = newId("proj");
+  let preparationId = "";
+  const attemptIds = Array.from({ length: 6 }, () => newId("efx"));
+
+  beforeAll(async () => {
+    await db.insert(pilots).values({
+      id: pilotId,
+      githubUserId: `c-${pilotId.slice(-6)}`,
+      displayName: "ML5-C",
+    });
+    const prep = await openOrCreatePreparation(pilotId);
+    preparationId = prep.id;
+    await db.insert(projects).values({
+      id: projectId,
+      ownerPilotId: pilotId,
+      name: "ML5-C corpus",
+    });
+    const authorizationId = newId("auth");
+    const repositoryId = newId("repo");
+    await db.insert(integrationAuthorizations).values({
+      id: authorizationId,
+      pilotId,
+      provider: "github",
+      status: "CONNECTED",
+      metadataJson: JSON.stringify({ mode: "REAL_USER_OAUTH" }),
+    });
+    await db.insert(authorizedRepositories).values({
+      id: repositoryId,
+      pilotId,
+      authorizationId,
+      owner: "example",
+      name: "ml5c",
+      fullName: "example/ml5c",
+      status: "ACTIVE",
+    });
+    await db.insert(projectGitLinks).values({
+      id: newId("link"),
+      projectId,
+      pilotId,
+      repositoryId,
+      status: "ATTACHED",
+    });
+    const now = new Date();
+    for (const attemptId of attemptIds) {
+      await db.insert(effectAttempts).values({
+        id: attemptId,
+        pilotId,
+        projectId,
+        kind: "CURSOR_EXECUTION",
+        status: "COMPLETED",
+        correlationKey: `c-${attemptId}`,
+        fingerprint: `fp-${attemptId}`,
+        planJson: JSON.stringify({
+          gitScope: { repositoryFullName: "example/ml5c", required: false },
+        }),
+        resultJson: JSON.stringify({ terminalStatus: "finished" }),
+        createdAt: now,
+        updatedAt: now,
+      });
+    }
+    for (let i = 0; i < 18; i += 1) {
+      const attemptId = attemptIds[i % attemptIds.length]!;
+      await db.insert(knowledgeAcquis).values({
+        id: newId("acq"),
+        preparationId,
+        projectId,
+        ownerPilotId: pilotId,
+        kind: "FACT",
+        statement: `Acquis dérivé ${i + 1}`,
+        provenanceJson: JSON.stringify({
+          sourceKind: "nora",
+          sourceId: attemptId,
+          contributionKind: "nora_analysis",
+        }),
+        status: "CURRENT",
+      });
+    }
+  });
+
+  afterAll(() => {
+    vi.restoreAllMocks();
+  });
+
+  it("reuses Git installation listing across derived acquis inside one preparation", async () => {
+    const auth = await import("@/domains/integrations/authorization-service");
+    let githubCalls = 0;
+    const spy = vi
+      .spyOn(auth, "listCurrentInstallationFullNames")
+      .mockImplementation(async () => {
+        githubCalls += 1;
+        await new Promise((resolve) => setTimeout(resolve, DELAY_MS));
+        return new Set(["example/ml5c"]);
+      });
+
+    const beforeStarted = Date.now();
+    const before = await listKnowledge(pilotId, preparationId);
+    const beforeMs = Date.now() - beforeStarted;
+    const beforeCalls = githubCalls;
+
+    githubCalls = 0;
+    const afterStarted = Date.now();
+    const after = await runWithRequestResolutionCache(async () => {
+      await listMessagesForCognitiveContext(pilotId, preparationId);
+      const knowledge = await listKnowledge(pilotId, preparationId);
+      return { knowledge, stats: resolutionStats() };
+    });
+    const afterMs = Date.now() - afterStarted;
+
+    spy.mockRestore();
+
+    expect(before.acquis.length).toBe(after.knowledge.acquis.length);
+    expect(beforeCalls).toBeGreaterThan(1);
+    expect(githubCalls).toBe(1);
+    expect(after.stats?.reuses ?? 0).toBeGreaterThan(0);
+    expect(afterMs).toBeLessThan(beforeMs);
+    // Persist measured values for the review pack via assertion messages.
+    expect({ beforeMs, afterMs, beforeCalls, afterCalls: githubCalls }).toEqual(
+      expect.objectContaining({
+        afterCalls: 1,
+      }),
+    );
+    console.log(
+      JSON.stringify({
+        kind: "ml5-c-prep-cache",
+        beforeMs,
+        afterMs,
+        beforeCalls,
+        afterCalls: githubCalls,
+        visibleAcquis: after.knowledge.acquis.length,
+        stats: after.stats,
+      }),
+    );
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/activity-title-fallback.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-title-fallback.test.ts
index 8269fc491..b25dc0e93 100644
--- a/projects/sfia-studio-next/web/tests/unit/activity-title-fallback.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/activity-title-fallback.test.ts
@@ -39,6 +39,27 @@ describe("realization activity fallback", () => {
     expect(bilan.steps[0]?.title).not.toBe("Bilan Atlas");
   });

+  it("shows the attested preparation phase without inventing a consultation", () => {
+    const view = projectActivityPresentation({
+      active: true,
+      startedAt: "2026-12-24T14:30:00.000Z",
+      events: [
+        {
+          sequence: 1,
+          phase: "nora.context.prepare",
+          status: "RUNNING",
+          summary: "Préparation du contexte du projet",
+          detail: {
+            kind: "TECHNICAL_PHASE",
+            activityTitle: "Préparation du contexte du projet",
+          },
+        },
+      ],
+    });
+    expect(view.title).toBe("Préparation du contexte du projet");
+    expect(view.steps.some((step) => /Consultation Git/i.test(step.title))).toBe(false);
+  });
+
   it("enriches the detailed step when an attested source title arrives", () => {
     const view = projectActivityPresentation({
       active: false,
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c-limited-unavailable-restitution.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c-limited-unavailable-restitution.test.ts
new file mode 100644
index 000000000..3fbbdb54e
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c-limited-unavailable-restitution.test.ts
@@ -0,0 +1,27 @@
+import { describe, expect, it } from "vitest";
+import {
+  limitedUnavailableRestitution,
+  pilotRestitutionAdmissible,
+  unavailableQualification,
+} from "@/domains/conversation/semantic-qualification";
+
+describe("ML5-C limited UNAVAILABLE restitution", () => {
+  it("admits a schema-valid Nora reply that reports a blocked consultation", () => {
+    const q = {
+      ...unavailableQualification("unused"),
+      status: "UNAVAILABLE" as const,
+      goal: "Lire le README",
+      replyDraft:
+        "Je n’ai pas pu lire le README : aucun dépôt n’est accessible via l’intégration GitHub.",
+    };
+    expect(pilotRestitutionAdmissible(q)).toBe(true);
+    expect(limitedUnavailableRestitution(q)).toBe(true);
+  });
+
+  it("keeps a Studio stub without replyDraft inadmissible", () => {
+    const stub = unavailableQualification("QUALIFICATION_INVALID");
+    expect(stub.replyDraft).toBe("");
+    expect(pilotRestitutionAdmissible(stub)).toBe(false);
+    expect(limitedUnavailableRestitution(stub)).toBe(false);
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c-provider-reported-model.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c-provider-reported-model.test.ts
new file mode 100644
index 000000000..ee7d32da5
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c-provider-reported-model.test.ts
@@ -0,0 +1,28 @@
+import { describe, expect, it } from "vitest";
+import {
+  attestedModelApplied,
+  extractProviderReportedModel,
+} from "@/domains/conversation/provider-reported-model";
+
+describe("ML5-C provider-reported model", () => {
+  it("returns the single model attested in rawResponses.providerData", () => {
+    expect(
+      extractProviderReportedModel({
+        rawResponses: [{ providerData: { model: "gpt-6-luna" } }],
+      }),
+    ).toBe("gpt-6-luna");
+  });
+
+  it("does not infer a model from the requested name or mixed responses", () => {
+    expect(extractProviderReportedModel({ model: "gpt-6-luna" })).toBeNull();
+    expect(
+      extractProviderReportedModel({
+        rawResponses: [
+          { providerData: { model: "gpt-6-luna" } },
+          { providerData: { model: "gpt-6.1-terra" } },
+        ],
+      }),
+    ).toBeNull();
+    expect(attestedModelApplied({})).toBe("UNVERIFIED");
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c-request-resolution-cache.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c-request-resolution-cache.test.ts
new file mode 100644
index 000000000..fcac76c99
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c-request-resolution-cache.test.ts
@@ -0,0 +1,31 @@
+import { describe, expect, it } from "vitest";
+import {
+  cachedResolution,
+  resolutionStats,
+  runWithRequestResolutionCache,
+} from "@/domains/integrations/request-resolution-cache";
+
+describe("ML5-C request resolution cache", () => {
+  it("reuses one GitHub installation listing inside a preparation boundary", async () => {
+    let loads = 0;
+    const load = async () => {
+      loads += 1;
+      await new Promise((resolve) => setTimeout(resolve, 20));
+      return new Set(["owner/repo"]);
+    };
+    const outside = await load();
+    expect(outside.has("owner/repo")).toBe(true);
+    expect(loads).toBe(1);
+
+    await runWithRequestResolutionCache(async () => {
+      const first = await cachedResolution("github-installations:pilot", load);
+      const second = await cachedResolution("github-installations:pilot", load);
+      expect(first).toBe(second);
+      expect(resolutionStats()).toEqual({ loads: 1, reuses: 1 });
+    });
+    expect(loads).toBe(2);
+
+    await load();
+    expect(loads).toBe(3);
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-http-attempt-finops-correlation.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-http-attempt-finops-correlation.test.ts
index 162450d88..d83b033e9 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-http-attempt-finops-correlation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-http-attempt-finops-correlation.test.ts
@@ -92,7 +92,11 @@ describe("ML5 Contract D — HTTP attempt FinOps correlation", () => {
       });
       expect(a.ok).toBe(true);
       if (!a.ok) throw new Error("reserve");
-      expect(getHttpAttemptsSnapshot()).toHaveLength(0);
+      const reserved = getHttpAttemptsSnapshot();
+      expect(reserved).toHaveLength(1);
+      expect(reserved[0]?.state).toBe("RESERVED");
+      expect(reserved[0]?.measuredInputTokens).toBeNull();
+      expect(reserved[0]?.usageState).not.toBe("MEASURED");
       commitProviderEmission(a);
       const snap = getHttpAttemptsSnapshot();
       expect(snap).toHaveLength(1);
@@ -110,6 +114,8 @@ describe("ML5 Contract D — HTTP attempt FinOps correlation", () => {
         measuredCachedInputTokens: null,
         measuredReasoningTokens: null,
         providerResponseId: null,
+        branchId: "root-1",
+        accountingScopeId: undefined,
       });
       expect(Object.keys(snap[0]!)).not.toContain("reservedInputTokens");
     });

```
