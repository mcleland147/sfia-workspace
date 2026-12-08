/**
 * E2 central proof: a real parent Runner continues a provider call
 * while a real child Runner is still inside its own provider call.
 */
import { createHash } from "node:crypto";
import { afterEach, describe, expect, it } from "vitest";
import {
  assertSdkInvocationAdmission,
  beginCampaignEnvelope,
  bindCognitiveResourceGuard,
  createFrontierAwareFetch,
  currentCognitiveResourceGuard,
  ensureFrontierOpenAIClientInstalled,
  getFrontierAlsStore,
  runWithProviderEmissionStoreAsync,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";
import {
  launchNativeSpecialist,
  recoverSpecialistMission,
  resetMissionRegistersForTests,
} from "@/domains/conversation/cognitive-mission";

const TEST_KEY = "sk-test-independent-delegation-eeeeeeeeeeee";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);
const MODEL = "gpt-6.1-terra";

function responsesBody(id: string, output: unknown[]) {
  return JSON.stringify({
    id,
    object: "response",
    status: "completed",
    model: MODEL,
    output,
    usage: { input_tokens: 20, output_tokens: 10 },
  });
}

describe("independent specialist runner", () => {
  afterEach(() => {
    resetMissionRegistersForTests();
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
  });

  it("keeps the child provider call open while the parent continues", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      beginCampaignEnvelope({
        campaignId: "camp-e2-overlap",
        maxHttpAttempts: 8,
        maxOutputTokensPerRequest: 512,
        maxInputTokensPerRequest: 50_000,
        required: true,
      });
      bindCognitiveResourceGuard(null);
      const parentAdmission = assertSdkInvocationAdmission({
        kind: "nora.generate_reply",
        modelId: MODEL,
        effort: "medium",
      });
      if (!parentAdmission.ok) throw new Error(parentAdmission.reason);
      const prev = { ...process.env };
      Object.assign(process.env, {
        STUDIO_LANE: "DEV",
        SFIA_COG_PROVISIONAL_POLICY: "v0.2",
        OPENAI_API_KEY: TEST_KEY,
        SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
      });
      try {
        let releaseChild = () => undefined;
        const childHold = new Promise<void>((resolve) => {
          releaseChild = resolve;
        });
        let childEntered = () => undefined;
        const childInProvider = new Promise<void>((resolve) => {
          childEntered = resolve;
        });
        let parentCalls = 0;
        let childWaiting = false;
        let overlap = false;
        let overlapInFlight = 0;
        let missionId = "";

        const transport = (async (input: RequestInfo | URL) => {
          const url = String(input);
          if (url.includes("/input_tokens")) {
            return new Response(
              JSON.stringify({ object: "response.input_tokens", input_tokens: 40 }),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }
          const role = getFrontierAlsStore()?.invocationRole;
          if (role === "child") {
            childWaiting = true;
            childEntered();
            await childHold;
            childWaiting = false;
            return new Response(
              responsesBody("resp_child", [
                {
                  type: "message",
                  role: "assistant",
                  content: [{ type: "output_text", text: "constat enfant" }],
                },
              ]),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }
          parentCalls += 1;
          if (parentCalls === 1) {
            return new Response(
              responsesBody("resp_parent_tool", [
                {
                  type: "function_call",
                  call_id: "call_launch_1",
                  name: "lancer_mission_lecture",
                  arguments: "{}",
                },
              ]),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }
          overlap = childWaiting;
          overlapInFlight = currentCognitiveResourceGuard()?.inFlight ?? 0;
          return new Response(
            responsesBody("resp_parent_next", [
              {
                type: "message",
                role: "assistant",
                content: [{ type: "output_text", text: "je poursuis" }],
              },
            ]),
            { status: 200, headers: { "content-type": "application/json" } },
          );
        }) as typeof fetch;

        await ensureFrontierOpenAIClientInstalled({
          forceReinstall: true,
          fetch: transport,
          maxRetries: 0,
        });
        const { Agent, tool, run, setDefaultOpenAIClient } = await import("@openai/agents");
        const OpenAI = (await import("openai")).default;
        setDefaultOpenAIClient(
          new OpenAI({
            apiKey: TEST_KEY,
            fetch: createFrontierAwareFetch(transport),
            maxRetries: 0,
          }) as never,
        );

        const launch = tool({
          name: "lancer_mission_lecture",
          description: "Lance une mission de lecture et rend la main",
          parameters: { type: "object", properties: {}, additionalProperties: false },
          execute: async () => {
            const handle = launchNativeSpecialist({
              turnId: "turn-e2",
              prompt: "constate",
              model: MODEL,
              effort: "medium",
            });
            if (handle.ok) missionId = handle.missionId;
            await childInProvider;
            return JSON.stringify(handle);
          },
        });
        const parent = new Agent({
          name: "Nora",
          instructions: "Tu peux lancer une mission de lecture.",
          model: MODEL,
          tools: [launch],
        });

        const result = await run(parent, "question", { maxTurns: 3 });
        expect(overlap).toBe(true);
        expect(overlapInFlight).toBeGreaterThanOrEqual(1);
        expect(String(result.finalOutput)).toContain("je poursuis");
        releaseChild();
        const recovered = await recoverSpecialistMission("turn-e2", missionId);
        expect(recovered).toMatchObject({ ok: true, state: "COMPLETED", result: "constat enfant" });
        const again = await recoverSpecialistMission("turn-e2", missionId);
        expect(again).toEqual(recovered);
      } finally {
        Object.assign(process.env, prev);
      }
    });
  });
});
