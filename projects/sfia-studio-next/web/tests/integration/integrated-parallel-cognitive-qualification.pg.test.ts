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

  it("P3 — tight D4/D4 envelope debits published JSON without overrun", async () => {
    const pilotId = newId("pilot");
    const preparationId = newId("prep");
    await db.insert(pilots).values({
      id: pilotId,
      displayName: "D4 tight",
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
    const budget = { remainingCalls: 50, remainingChars: 2_800 };
    const scope = {
      pilotId,
      preparationId,
      operationId: "op_d4_tight",
      generationId: "gen_d4_tight",
      budget,
      sourceJournal: createToolSourceJournal(),
    };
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
    expect(budget.remainingChars).toBeGreaterThanOrEqual(0);
    const third = await readProjectDocumentRevision(scope, {
      documentId: docA.documentId,
      revisionId: docA.revisionId,
    });
    expect(third.status === "AVAILABLE" || third.status === "DENIED").toBe(true);
    if (third.status === "AVAILABLE") {
      expect(budget.remainingChars).toBe(0);
    }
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
              {
                type: "function_call",
                call_id: "call_prod_early",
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