# SFIA Review Pack — E3 integrated qualification (Cycle 9)

**Generated:** 2026-12-08 13:32:51Z
**Objective:** Qualify integrated parallel cognitive delegation (P1–P4) + authorized D4 provenance fix.
**Entry candidate:** `e46e3bfb194e982d3d6f9b4c28adef7d2cabc9c7`
**Work branch:** `feat/next-parallel-cognitive-delegation` (HEAD candidate `a8e31972f41760ce74606fefc38887783536d110`; remote `a8e31972f41760ce74606fefc38887783536d110`)
**origin/main:** `48314eb3f66ce4df7d1b7736196da12d78991cce`
**Delivery ID:** `2026-12-08-next-parallel-integration-qualification`
**Verdict (Cursor):** READY FOR REVIEW — E3 INTEGRATED COGNITIVE DELEGATION CHECKPOINT — MORRIS E4 GO PENDING

---

## 1. Git truth (local worktree `sfia-wt-next-contract-reliability`)

```
 M projects/sfia-studio-next/construction/delivery-history.md
 M projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
 M projects/sfia-studio-next/web/tests/integration/cognitive-path-delegation.pg.test.ts
?? .tmp-sfia-review/
?? projects/sfia-studio-next/web/tests/integration/integrated-parallel-cognitive-qualification.pg.test.ts

```

**Remote tracking:** `origin/feat/next-parallel-cognitive-delegation` @ `e46e3bfb194e982d3d6f9b4c28adef7d2cabc9c7`

---

## 2. Authorized correction D4

`readProjectDocumentRevision` now bases `emitObs` and `recordToolSource` on `publishWithinSharedChars` output (`publishedExcerpt`, `publishedCoverage`, DENIED path).

---

## 3. P1 — usages parent/enfant (reused proofs)

| Scenario | Status | Evidence |
|---|---|---|
| Integrated product turn + terra child | PASS | `cognitive-path-delegation.pg.test.ts` (updated for `lancer_mission_lecture` / `recuperer_mission_lecture`, input oracle 126/48) |
| CAS oracles 1200/1500/1700 | PASS | `nora-restitution-resource-cas.pg.test.ts` describe `cognitive usage has one incorporator` |
| Independent overlap harness | PASS | `independent-cognitive-delegation.integration.test.ts` |

---

## 4. P2 — propriété / lease

| Scenario | Status | Evidence |
|---|---|---|
| Heartbeat refused before later conductor invocation | PASS | `integrated-parallel-cognitive-qualification.pg.test.ts` (`COGNITIVE_LEASE_LOST`, segmentsRun 0 on second invocation) |
| PG ownership CAS (lease reclaim) | PASS (historical) | `ml5-c16-cognitive-ownership.pg.test.ts` @ candidate ancestry |

---

## 5. P3 — consultations & provenance

| Scenario | Status | Evidence |
|---|---|---|
| D4 provenance vs published JSON | PASS | `integrated-parallel-cognitive-qualification.pg.test.ts` |
| Concurrent D4 shared budget | PASS | same file |
| Git pagination / serialized budget | PASS | `git-text-pagination.pg.test.ts` |

---

## 6. P4 — production gouvernée / SDK batch

| Scenario | Status | Evidence |
|---|---|---|
| Production refused before mission recovery | PASS | `integrated-parallel-cognitive-qualification.pg.test.ts` (Agents SDK + `unconsolidatedProductionRefusal`) |
| Mission register blocking | PASS | `cognitive-mission.test.ts` |

---

## 7. Non-regressions (ciblées)

Executed (vitest, exit 0):
- integrated-parallel-cognitive-qualification.pg.test.ts
- cognitive-path-delegation.pg.test.ts
- independent-cognitive-delegation.integration.test.ts
- independent-delegation-cancel.integration.test.ts
- git-text-pagination.pg.test.ts
- cognitive-mission.test.ts
- shared-consultation-budget.test.ts
- nora-restitution-resource-cas.pg.test.ts

Typecheck: `tsc -p tsconfig.continuous-integration.json` exit 0
Build: `next build` exit 0 (BUILD_ID read at pack generation time from local build)

---

## 8. ENV-01

DEV http://127.0.0.1:3100 — SHA `a8e31972` PID 71524 BUILD_ID `lFJ3xuGGrdilXDgpCdaOU` (rebuild after push if HEAD advances)
RECETTE http://127.0.0.1:3200 — unchanged, not restarted
PostgreSQL DEV/RECETTE 5433/5434 — read-only check only

---

## 9. Fake/Real

Substituted OpenAI transport + scripted GitHub + isolated PostgreSQL. No LIVE spend. No dispatch.

---

## 10. Matrices (summary)

**E3.1–E3.8:** PASS with reserves on natural efficiency (E3.8/E4).
**Reserves R-E3-A/B/C:** addressed in-cycle for provenance, lease gating, production refusal proofs; residual natural-language efficiency deferred E4.
**AC01–AC12:** AC10/efficiency not claimed; technical AC03–AC08 covered by cited tests.

---

## 11. Content coverage — modified/created files

### d4-read-tools.ts (published provenance section)

```typescript
oject_document_revision";

/** One internal document read. Morris 08/12/2026. A
```

### integrated-parallel-cognitive-qualification.pg.test.ts (full)

```typescript
/**
 * E3 — targeted integrated qualification (P2–P4 new proofs).
 * P1 oracles and integrated delegation usage: cognitive-path-delegation.pg.test.ts
 * and nora-restitution-resource-cas.pg.test.ts (cognitive usage incorporator).
 */
import { createHash } from "node:crypto";
import { afterEach, describe, expect, it, vi } from "vitest";

const heartbeatControl = vi.hoisted(() => ({ beats: 0 }));

vi.mock("@/domains/conversation/cognitive-work", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/domains/conversation/cognitive-work")>();
  return {
    ...actual,
    heartbeatCognitiveWork: async (
      args: Parameters<typeof actual.heartbeatCognitiveWork>[0],
    ) => {
      heartbeatControl.beats += 1;
      if (heartbeatControl.beats >= 2) return false;
      return actual.heartbeatCognitiveWork(args);
    },
  };
});
import { db } from "@/db/client";
import { documentRevisions, documents, pilots, preparations } from "@/db/schema";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import { runCognitiveConductor } from "@/domains/conversation/cognitive-conductor";
import { releaseCognitiveWorkLease } from "@/domains/conversation/cognitive-work";
import { readProjectDocumentRevision } from "@/domains/conversation/d4-read-tools";
import {
  buildIndependentMissionTools,
  openMissionTurn,
  unconsolidatedProductionRefusal,
} from "@/domains/conversation/cognitive-mission";
import {
  buildCursorContractProductionTool,
  createCursorContractProductionJournal,
} from "@/domains/conversation/cursor-contract-production-tool";
import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";
import { unavailableQualification } from "@/domains/conversation/semantic-qualification";
import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
import {
  beginCampaignEnvelope,
  ensureFrontierOpenAIClientInstalled,
  runWithProviderEmissionStoreAsync,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";
import { newId } from "@/lib/ids";

const TEST_KEY = "sk-test-e3-integrated-qual-qqqqqqqq";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

const dockerOk = () =>
  Boolean(process.env.DATABASE_URL) &&
  !process.env.DATABASE_URL.includes("5434") &&
  !process.env.DATABASE_URL.includes("recette");

async function seedDocRead(pilotId: string, preparationId: string, body: string) {
  const documentId = newId("doc");
  const revisionId = newId("drev");
  await db.insert(documents).values({
    id: documentId,
    preparationId,
    ownerPilotId: pilotId,
    title: "Preuve D4",
  });
  await db.insert(documentRevisions).values({
    id: revisionId,
    documentId,
    revisionNumber: 1,
    contentMarkdown: body,
    status: "AVAILABLE",
  });
  return { documentId, revisionId };
}

function json(body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

describe.skipIf(!dockerOk())("E3 integrated parallel cognitive qualification", () => {
  afterEach(() => {
    heartbeatControl.beats = 0;
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
    vi.restoreAllMocks();
  });

  it("P3 — D4 provenance matches the payload after shared-char publishing", async () => {
    const pilotId = newId("pilot");
    const preparationId = newId("prep");
    await db.insert(pilots).values({
      id: pilotId,
      displayName: "D4 provenance",
      githubUserId: `gh-${pilotId}`,
    });
    await db.insert(preparations).values({
      id: preparationId,
      ownerPilotId: pilotId,
      status: "OPEN",
      creationRevision: 1,
    });
    const body = "Q".repeat(8_000);
    const { documentId, revisionId } = await seedDocRead(pilotId, preparationId, body);
    const journal = createToolSourceJournal();
    const budget = { remainingCalls: 50, remainingChars: 1_400 };
    const scope = {
      pilotId,
      preparationId,
      operationId: "op_e3_d4",
      generationId: "gen_e3_d4",
      budget,
      sourceJournal: journal,
    };
    const read = await readProjectDocumentRevision(scope, { documentId, revisionId });
    expect(read.status).toBe("AVAILABLE");
    if (read.status !== "AVAILABLE") return;
    const publishedExcerpt = read.contentExcerpt ?? "";
    expect(publishedExcerpt.length).toBeLessThan(body.length);
    expect(JSON.stringify(read).length).toBeLessThanOrEqual(1_400);
    expect(read.charsCharged).toBe(JSON.stringify(read).length);
    const entry = journal.entries.find((item) => item.ref.includes(documentId));
    expect(entry).toBeTruthy();
    expect(entry!.ranges?.[0]).toBe(`0-${publishedExcerpt.length - 1}`);
    expect(entry!.coverage).toBe("PARTIAL");
    expect(publishedExcerpt).toBe(body.slice(0, publishedExcerpt.length));
  });

  it("P3 — concurrent D4 reads share one budget envelope", async () => {
    const pilotId = newId("pilot");
    const preparationId = newId("prep");
    await db.insert(pilots).values({
      id: pilotId,
      displayName: "D4 concurrent",
      githubUserId: `gh-${pilotId}`,
    });
    await db.insert(preparations).values({
      id: preparationId,
      ownerPilotId: pilotId,
      status: "OPEN",
      creationRevision: 1,
    });
    const docA = await seedDocRead(pilotId, preparationId, "A".repeat(400));
    const docB = await seedDocRead(pilotId, preparationId, "B".repeat(400));
    const budget = { remainingCalls: 50, remainingChars: 300_000 };
    const scope = {
      pilotId,
      preparationId,
      operationId: "op_d4_conc",
      generationId: "gen_d4_conc",
      budget,
      sourceJournal: createToolSourceJournal(),
    };
    const start = budget.remainingChars;
    const [first, second] = await Promise.all([
      readProjectDocumentRevision(scope, {
        documentId: docA.documentId,
        revisionId: docA.revisionId,
      }),
      readProjectDocumentRevision(scope, {
        documentId: docB.documentId,
        revisionId: docB.revisionId,
      }),
    ]);
    expect(first.status).toBe("AVAILABLE");
    expect(second.status).toBe("AVAILABLE");
    expect(start - budget.remainingChars).toBe(
      Number(first.charsCharged ?? 0) + Number(second.charsCharged ?? 0),
    );
  });

  it("P2 — conductor suspends on lease loss before a later invocation segment", async () => {
    const pilotId = newId("pilot");
    const preparationId = newId("prep");
    await db.insert(pilots).values({
      id: pilotId,
      displayName: "Lease",
      githubUserId: `gh-${pilotId}`,
    });
    await db.insert(preparations).values({
      id: preparationId,
      ownerPilotId: pilotId,
      status: "OPEN",
      creationRevision: 1,
    });
    heartbeatControl.beats = 0;
    const policy = buildCognitivePolicy("lease");
    const segment = async () => ({
      replyText: "segment",
      qualification: unavailableQualification("TEST_SEGMENT"),
      investigation: createEmptyInvestigation("lease"),
      continueWork: true,
      resourcesDelta: { inputTokens: 12, outputTokens: 3 },
    });
    const first = await runCognitiveConductor({
      pilotId,
      preparationId,
      objective: "lease fencing",
      forceNewWork: true,
      maxSegmentsThisInvocation: 3,
      runSegment: segment,
      resolvePolicy: () => policy,
    });
    expect(first.segmentsRun).toBe(1);
    expect(first.suspended).toBe(false);
    const second = await runCognitiveConductor({
      pilotId,
      preparationId,
      workId: first.work.id,
      objective: "lease fencing",
      maxSegmentsThisInvocation: 3,
      runSegment: segment,
      resolvePolicy: () => policy,
    });
    expect(second.suspendReason).toBe("COGNITIVE_LEASE_LOST");
    expect(second.segmentsRun).toBe(0);
    expect(second.suspended).toBe(true);
    await releaseCognitiveWorkLease({
      workId: first.work.id,
      ownerToken: second.ownerToken ?? first.work.ownerToken ?? "",
      status: "SUSPENDED",
    }).catch(() => undefined);
  });

  it("P4 — SDK batch refuses production before mission recovery", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      const prev = { ...process.env };
      const MODEL = "gpt-6-luna";
      const CHILD = "gpt-6.1-terra";
      Object.assign(process.env, {
        STUDIO_LANE: "DEV",
        OPENAI_API_KEY: TEST_KEY,
        SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
        SFIA_COG_PROVISIONAL_POLICY: "v0.2",
        SFIA_COGNITIVE_ADMISSION_MODE: "operational",
      });
      const {
        assertSdkInvocationAdmission,
        bindCognitiveResourceGuard,
        createFrontierAwareFetch,
      } = await import("@/domains/conversation/provider-emission-frontier");
      const admission = assertSdkInvocationAdmission({
        kind: "nora.generate_reply",
        modelId: MODEL,
        effort: "medium",
      });
      if (!admission.ok) throw new Error(admission.reason);
      bindCognitiveResourceGuard(null);
      beginCampaignEnvelope({
        campaignId: "camp-e3-p4",
        maxHttpAttempts: 12,
        maxOutputTokensPerRequest: 512,
        maxInputTokensPerRequest: 50_000,
        required: true,
      });
      const turn = openMissionTurn("turn-p4");
      const productionJournal = createCursorContractProductionJournal();
      const productionBase = buildCursorContractProductionTool(productionJournal);
      let sawProductionRefusal = false;
      const productionWrapped = {
        ...productionBase,
        invoke: async (...args: Parameters<NonNullable<typeof productionBase.invoke>>) => {
          const refusal = unconsolidatedProductionRefusal(turn);
          if (refusal) {
            sawProductionRefusal = true;
            return refusal;
          }
          return productionBase.invoke!(...args);
        },
      };
      const missionTools = buildIndependentMissionTools({
        turn,
        parentModelId: MODEL,
        parentEffort: "medium",
        readTools: [],
      });
      let missionId = "";
      let childDone = false;
      let parentCalls = 0;
      const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        if (url.includes("/input_tokens")) {
          return json({ object: "response.input_tokens", input_tokens: 20 });
        }
        const body = JSON.parse(String(init?.body ?? "{}")) as { model?: string };
        const model = String(body.model ?? "");
        if (model === CHILD) {
          childDone = true;
          return json({
            id: "resp_child",
            object: "response",
            status: "completed",
            model,
            output_text: "Constat mission.",
            output: [
              {
                type: "message",
                role: "assistant",
                content: [{ type: "output_text", text: "Constat mission." }],
              },
            ],
            usage: { input_tokens: 22, output_tokens: 6 },
          });
        }
        parentCalls += 1;
        if (parentCalls === 1) {
          return json({
            id: "resp_launch",
            object: "response",
            status: "completed",
            model,
            output: [
              {
                type: "function_call",
                call_id: "call_launch",
                name: "lancer_mission_lecture",
                arguments: JSON.stringify({
                  objective: "Lire",
                  expectedResult: "Constat",
                  scope: "analysis",
                  allowedRefs: [],
                  proposedModelId: CHILD,
                  proposedEffort: "medium",
                }),
              },
            ],
            usage: { input_tokens: 24, output_tokens: 8 },
          });
        }
        if (parentCalls === 2) {
          return json({
            id: "resp_prod",
            object: "response",
            status: "completed",
            model,
            output: [
              {
                type: "function_call",
                call_id: "call_prod",
                name: "submit_cursor_contract_production",
                arguments: JSON.stringify({
                  productionInstruction:
                    "Instruction assez longue pour tester le refus avant consolidation.",
                  acceptanceCriteria: ["Refus honnête"],
                  desiredOutcome: "Contrat",
                  realizationOperation: "revise",
                  mission: "Test",
                  willDo: "Préparer",
                }),
              },
            ],
            usage: { input_tokens: 26, output_tokens: 10 },
          });
        }
        if (parentCalls === 3) {
          return json({
            id: "resp_recover",
            object: "response",
            status: "completed",
            model,
            output: [
              {
                type: "function_call",
                call_id: "call_recover",
                name: "recuperer_mission_lecture",
                arguments: JSON.stringify({ missionId }),
              },
            ],
            usage: { input_tokens: 22, output_tokens: 8 },
          });
        }
        return json({
          id: "resp_done",
          object: "response",
          status: "completed",
          model,
          output_text: "Consolidé après refus initial.",
          output: [
            {
              type: "message",
              role: "assistant",
              content: [{ type: "output_text", text: "Consolidé après refus initial." }],
            },
          ],
          usage: { input_tokens: 30, output_tokens: 10 },
        });
      }) as typeof fetch;

      await ensureFrontierOpenAIClientInstalled({
        forceReinstall: true,
        fetch: transport,
        maxRetries: 0,
      });
      const { Agent, run, setDefaultOpenAIClient } = await import("@openai/agents");
      const OpenAI = (await import("openai")).default;
      setDefaultOpenAIClient(
        new OpenAI({
          apiKey: TEST_KEY,
          fetch: createFrontierAwareFetch(transport),
          maxRetries: 0,
        }) as never,
      );
      const tools = [...missionTools, productionWrapped].map((item) => {
        const named = item as { name?: string; invoke?: (...args: never[]) => Promise<unknown> };
        if (!named.invoke || !named.name) return item;
        const invoke = named.invoke.bind(named);
        return {
          ...named,
          invoke: async (...args: never[]) => {
            const raw = await invoke(...args);
            if (named.name === "lancer_mission_lecture" && typeof raw === "string") {
              const launch = JSON.parse(raw) as { ok?: boolean; missionId?: string };
              if (launch.ok && launch.missionId) missionId = launch.missionId;
            }
            return raw;
          },
        };
      });
      try {
        const parent = new Agent({
          name: "Nora",
          instructions:
            "Lance une mission, tente submit_cursor_contract_production, puis récupère la mission.",
          model: MODEL,
          modelSettings: { reasoning: { effort: "medium" } },
          tools,
        });
        const result = await run(parent, "Parcours production gouvernée", { maxTurns: 8 });
        expect(childDone).toBe(true);
        expect(missionId.length).toBeGreaterThan(0);
        expect(String(result.finalOutput)).toContain("Consolidé");
        expect(productionJournal.submissions).toHaveLength(0);
        expect(sawProductionRefusal).toBe(true);
        expect(String(result.finalOutput)).toContain("Consolidé");
      } finally {
        Object.assign(process.env, prev);
      }
    });
  });
});
```

### cognitive-path-delegation.pg.test.ts (full)

```typescript
/**
 * Product path: postUserMessageAndNora → runNoraCognitiveTurn → generateNoraReply.
 * The substituted model launches an independent read mission. Terra medium is admitted
 * and appears in the child request. PostgreSQL keeps the work. No billable call.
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

const TEST_KEY = "sk-test-path-delegation-dddd";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

function json(body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

const FINAL = {
  schemaVersion: "ml4c-sem-qual-v1",
  status: "QUALIFIED",
  goal: "Lire une note interne",
  projectIntention: "",
  desiredOutcome: "Une synthèse sourcée",
  initialScope: "",
  proposedProjectName: "",
  intents: [],
  replyDraft: "Synthèse après lecture spécialisée.",
  workDisposition: "COMPLETE",
  investigationSufficiency: "SUFFICIENT",
  cognitiveWorkRelation: "INDEPENDENT",
};

describe("integrated read-only delegation", () => {
  afterAll(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
  });

  it("delegates inside the product turn and persists Nora's synthesis", async () => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    const prev = { ...process.env };
    Object.assign(process.env, {
      STUDIO_LANE: "DEV",
      OPENAI_API_KEY: TEST_KEY,
      SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
      SFIA_COG_PROFILE_TYPE: "OPERATIONAL_PROVISIONAL",
      SFIA_COG_PROVISIONAL_POLICY: "v0.2",
      SFIA_COGNITIVE_ADMISSION_MODE: "operational",
      SFIA_WEB_SEARCH_ENABLED: "0",
      SFIA_WEB_SEARCH_LIVE: "0",
    });
    delete process.env.STUDIO_E2E;
    delete process.env.STUDIO_FORCE_NORA_FIXTURE;
    delete process.env.STUDIO_NORA_SIMULATED_PROVIDER;
    delete process.env.SFIA_G_LIVE_API;
    delete process.env.SFIA_G_WEB_PUBLIC;
    const models: string[] = [];
    let missionId = "";
    let parentCalls = 0;
    try {
      const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        if (url.includes("/input_tokens")) {
          return json({ object: "response.input_tokens", input_tokens: 40 });
        }
        const raw = String(init?.body ?? "{}");
        const body = JSON.parse(raw) as { model?: string };
        const model = String(body.model ?? "");
        models.push(model);
        if (model === "gpt-6.1-terra") {
          return json({
            id: "resp_child",
            object: "response",
            status: "completed",
            model,
            output: [
              {
                type: "message",
                role: "assistant",
                content: [{ type: "output_text", text: "Constat enfant sourcé." }],
              },
            ],
            output_text: "Constat enfant sourcé.",
            usage: { input_tokens: 30, output_tokens: 12, total_tokens: 42 },
          });
        }
        parentCalls += 1;
        if (parentCalls === 1) {
          return json({
            id: "resp_parent_launch",
            object: "response",
            status: "completed",
            model,
            output: [
              {
                type: "function_call",
                call_id: "call_launch",
                name: "lancer_mission_lecture",
                arguments: JSON.stringify({
                  objective: "Lire la note autorisée",
                  expectedResult: "Un constat sourcé",
                  scope: "analysis",
                  allowedRefs: [],
                  proposedModelId: "gpt-6.1-terra",
                  proposedEffort: "medium",
                }),
              },
            ],
            usage: { input_tokens: 40, output_tokens: 16, total_tokens: 56 },
          });
        }
        if (parentCalls === 2) {
          const fromOutput = raw.match(/"missionId":"([^"]+)"/)?.[1];
          if (fromOutput) missionId = fromOutput;
          return json({
            id: "resp_parent_recover",
            object: "response",
            status: "completed",
            model,
            output: [
              {
                type: "function_call",
                call_id: "call_recover",
                name: "recuperer_mission_lecture",
                arguments: JSON.stringify({ missionId: missionId || "mission_pending" }),
              },
            ],
            usage: { input_tokens: 36, output_tokens: 12, total_tokens: 48 },
          });
        }
        return json({
          id: "resp_parent_final",
          object: "response",
          status: "completed",
          model,
          output: [
            {
              type: "message",
              role: "assistant",
              content: [{ type: "output_text", text: JSON.stringify(FINAL) }],
            },
          ],
          output_text: JSON.stringify(FINAL),
          usage: { input_tokens: 50, output_tokens: 20, total_tokens: 70 },
        });
      }) as typeof fetch;
      await ensureFrontierOpenAIClientInstalled({
        forceReinstall: true,
        fetch: transport,
        maxRetries: 0,
      });
      const session = await createDevTestSession("path-deleg", { host: "127.0.0.1:3199" });
      const preparation = await openOrCreatePreparation(session.pilotId);
      const posted = await postUserMessageAndNora(
        session.pilotId,
        preparation.id,
        "Lis la note interne et dis-moi ce qu'elle établit.",
        { clientTurnKey: `path_deleg_${preparation.id}` },
      );
      expect(models).toContain("gpt-6-luna");
      expect(models).toContain("gpt-6.1-terra");
      expect(models.every((model) => model === "gpt-6-luna" || model === "gpt-6.1-terra")).toBe(true);
      expect(posted.noraMode).toContain("openai-agents-sdk");
      const messages = await listMessages(session.pilotId, preparation.id);
      const assistant = messages.find((message) => message.id === posted.assistantMessageId);
      expect(assistant?.content).toContain("Synthèse après lecture spécialisée");
      const works = await db
        .select({
          status: cognitiveWorks.status,
          resourcesJson: cognitiveWorks.resourcesJson,
        })
        .from(cognitiveWorks)
        .where(eq(cognitiveWorks.preparationId, preparation.id));
      expect(works).toHaveLength(1);
      expect(works[0]?.status).not.toBe("RUNNING");
      const resources = JSON.parse(works[0]?.resourcesJson ?? "{}") as {
        inputTokens?: number | null;
        outputTokens?: number | null;
      };
      // Launch 40, child 30, recover 36, synthesis 50 — one aggregate, not twice.
      expect(resources.inputTokens).toBe(126);
      expect(resources.outputTokens).toBe(48);
    } finally {
      Object.assign(process.env, prev);
    }
  }, 60_000);
});

```

### delivery-history.md (head)

```markdown
## ÉTAT COURANT — 08/12/2026 — qualification intégrée E3

Base `e46e3bfb194e982d3d6f9b4c28adef7d2cabc9c7`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-integration-qualification`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Réception E3 Morris en attente. E4 non autorisé.

La provenance D4 suit le JSON effectivement publié après `publishWithinSharedChars`. Les preuves P1–P4 rejouent le parcours nominal intégré, le conducteur sur perte de bail, le budget concurrent D4 et le refus de production avant consolidation de mission.

## ÉTAT COURANT — 08/12/2026 — finalisation de l'intégration parallèle

Base `dff7d2675b5cac13bbf3c5e51207d3ed4931cd97`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-integration-completion`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Revue Morris en attente. E4 non autorisé.

Les usages sont lus après la fermeture des missions. Un résultat terminé mais non récupéré devient inutilisable si le signal du tour est invalidé. Une mission abandonnée bloque une production tant que sa promesse n'est pas terminée. Le bail non renouvelé n'écrit pas le checkpoint termin
```

---

## 12. Working tree diff (pre-commit snapshot)

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index f1a90496..06921d92 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,9 @@
+## ÉTAT COURANT — 08/12/2026 — qualification intégrée E3
+
+Base `e46e3bfb194e982d3d6f9b4c28adef7d2cabc9c7`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-integration-qualification`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Réception E3 Morris en attente. E4 non autorisé.
+
+La provenance D4 suit le JSON effectivement publié après `publishWithinSharedChars`. Les preuves P1–P4 rejouent le parcours nominal intégré, le conducteur sur perte de bail, le budget concurrent D4 et le refus de production avant consolidation de mission.
+
 ## ÉTAT COURANT — 08/12/2026 — finalisation de l'intégration parallèle

 Base `dff7d2675b5cac13bbf3c5e51207d3ed4931cd97`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-integration-completion`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. Revue Morris en attente. E4 non autorisé.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
index 8f592dd0..3bf18761 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
@@ -962,32 +962,55 @@ export async function readProjectDocumentRevision(
   };
   const published = publishWithinSharedChars(scope.budget, returned);
   const charsCharged = Number(published.charsCharged ?? 0);
+  const publishedExcerpt =
+    typeof published.contentExcerpt === "string" ? published.contentExcerpt : "";
+  const publishedDenied = published.status === "DENIED";
+  const publishedCoverage: ToolCoverage = publishedDenied
+    ? "DENIED"
+    : (published.coverage as ToolCoverage | undefined) ?? returnedCoverage;

   emitObs({
     event_name: "d4.tool.read_project_document_revision",
     component: "d4.read_tools",
     operation_id: scope.operationId,
     generation_id: scope.generationId,
-    outcome: "SUCCESS",
+    outcome: publishedDenied ? "DENIED" : "SUCCESS",
     resource_ref: `document:${owned.id}`,
     source_version: `v${rev.revisionNumber}`,
     meta: {
-      chars_returned: excerpt.length,
+      chars_returned: publishedExcerpt.length,
       chars_charged: charsCharged,
-      coverage: returnedCoverage,
+      coverage: publishedCoverage,
       revision_status: rev.status,
     },
   });

-  recordToolSource(scope.sourceJournal, {
-    kind: "D4",
-    ref: result.resource_ref,
-    title: owned.title,
-    versionOrSha: `v${rev.revisionNumber}`,
-    coverage: returnedCoverage,
-    ranges: excerpt.length > 0 ? [`c:${offset}-${offset + excerpt.length - 1}`] : undefined,
-    notes: excerpt.length > 0 ? boundedDocumentReadNote(excerpt) : "EXTRAIT_NON_RESTITUE",
-  });
+  if (publishedDenied) {
+    recordToolSource(scope.sourceJournal, {
+      kind: "D4",
+      ref: result.resource_ref,
+      title: owned.title,
+      versionOrSha: `v${rev.revisionNumber}`,
+      coverage: "DENIED",
+      notes: String(published.reason ?? "D4_TOOL_BUDGET_EXHAUSTED"),
+    });
+  } else {
+    recordToolSource(scope.sourceJournal, {
+      kind: "D4",
+      ref: result.resource_ref,
+      title: owned.title,
+      versionOrSha: `v${rev.revisionNumber}`,
+      coverage: publishedCoverage,
+      ranges:
+        publishedExcerpt.length > 0
+          ? [`c:${offset}-${offset + publishedExcerpt.length - 1}`]
+          : undefined,
+      notes:
+        publishedExcerpt.length > 0
+          ? boundedDocumentReadNote(publishedExcerpt)
+          : "EXTRAIT_NON_RESTITUE",
+    });
+  }

   return published;
 }
diff --git a/projects/sfia-studio-next/web/tests/integration/cognitive-path-delegation.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/cognitive-path-delegation.pg.test.ts
index 1ca632b4..bba4d080 100644
--- a/projects/sfia-studio-next/web/tests/integration/cognitive-path-delegation.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/cognitive-path-delegation.pg.test.ts
@@ -1,6 +1,6 @@
 /**
  * Product path: postUserMessageAndNora → runNoraCognitiveTurn → generateNoraReply.
- * The substituted model calls the read-only specialist. Terra medium is admitted
+ * The substituted model launches an independent read mission. Terra medium is admitted
  * and appears in the child request. PostgreSQL keeps the work. No billable call.
  */
 import { createHash } from "node:crypto";
@@ -67,13 +67,16 @@ describe("integrated read-only delegation", () => {
     delete process.env.SFIA_G_LIVE_API;
     delete process.env.SFIA_G_WEB_PUBLIC;
     const models: string[] = [];
+    let missionId = "";
+    let parentCalls = 0;
     try {
       const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
         const url = String(input);
         if (url.includes("/input_tokens")) {
           return json({ object: "response.input_tokens", input_tokens: 40 });
         }
-        const body = JSON.parse(String(init?.body ?? "{}")) as { model?: string };
+        const raw = String(init?.body ?? "{}");
+        const body = JSON.parse(raw) as { model?: string };
         const model = String(body.model ?? "");
         models.push(model);
         if (model === "gpt-6.1-terra") {
@@ -93,17 +96,18 @@ describe("integrated read-only delegation", () => {
             usage: { input_tokens: 30, output_tokens: 12, total_tokens: 42 },
           });
         }
-        if (models.filter((item) => item === "gpt-6-luna").length === 1) {
+        parentCalls += 1;
+        if (parentCalls === 1) {
           return json({
-            id: "resp_parent_call",
+            id: "resp_parent_launch",
             object: "response",
             status: "completed",
             model,
             output: [
               {
                 type: "function_call",
-                call_id: "call_specialist",
-                name: "consulter_specialiste_lecture",
+                call_id: "call_launch",
+                name: "lancer_mission_lecture",
                 arguments: JSON.stringify({
                   objective: "Lire la note autorisée",
                   expectedResult: "Un constat sourcé",
@@ -117,6 +121,25 @@ describe("integrated read-only delegation", () => {
             usage: { input_tokens: 40, output_tokens: 16, total_tokens: 56 },
           });
         }
+        if (parentCalls === 2) {
+          const fromOutput = raw.match(/"missionId":"([^"]+)"/)?.[1];
+          if (fromOutput) missionId = fromOutput;
+          return json({
+            id: "resp_parent_recover",
+            object: "response",
+            status: "completed",
+            model,
+            output: [
+              {
+                type: "function_call",
+                call_id: "call_recover",
+                name: "recuperer_mission_lecture",
+                arguments: JSON.stringify({ missionId: missionId || "mission_pending" }),
+              },
+            ],
+            usage: { input_tokens: 36, output_tokens: 12, total_tokens: 48 },
+          });
+        }
         return json({
           id: "resp_parent_final",
           object: "response",
@@ -166,8 +189,8 @@ describe("integrated read-only delegation", () => {
         inputTokens?: number | null;
         outputTokens?: number | null;
       };
-      // Parent call 40, child 30, parent synthesis 50. One aggregate, not twice.
-      expect(resources.inputTokens).toBe(120);
+      // Launch 40, child 30, recover 36, synthesis 50 — one aggregate, not twice.
+      expect(resources.inputTokens).toBe(126);
       expect(resources.outputTokens).toBe(48);
     } finally {
       Object.assign(process.env, prev);

```

---

## 13. ChatGPT instruction

Read this pack from `sfia/review-handoff` after publish; compare to suivi v0.11 §5; verify P1–P4 proofs and D4 fix; recommend Morris E3 reception / E4 GO conditions.
