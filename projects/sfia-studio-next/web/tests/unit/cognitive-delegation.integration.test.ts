/**
 * Parent Runner calls a read-only specialist through Agent.asTool.
 * Substituted transport. No billable call.
 */
import { createHash } from "node:crypto";
import { afterEach, describe, expect, it } from "vitest";
import { Agent, run } from "@openai/agents";
import { buildReadOnlySpecialistTool } from "@/domains/conversation/cognitive-delegation";
import {
  bindCognitiveResourceGuard,
  currentCognitiveResourceGuard,
  ensureFrontierOpenAIClientInstalled,
  runWithProviderEmissionStoreAsync,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-delegation-specialist-aaaa";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

function response(text: string, id: string) {
  return new Response(
    JSON.stringify({
      id,
      object: "response",
      status: "completed",
      output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text }] }],
      output_text: text,
      usage: { input_tokens: 20, output_tokens: 10, total_tokens: 30 },
    }),
    { status: 200, headers: { "content-type": "application/json" } },
  );
}

describe("native read-only delegation", () => {
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
  });

  it("shares the cognitive guard with a nested invocation", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      const guard = bindCognitiveResourceGuard({
        inputTokens: 0,
        outputTokens: 0,
        segmentCalls: 0,
      });
      await runWithProviderEmissionStoreAsync(async () => {
        expect(currentCognitiveResourceGuard()).toBe(guard);
      });
    });
  });

  it("runs the specialist on an admitted distinct model and returns the finding to Nora", async () => {
    const models: string[] = [];
    const fetchImpl = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.includes("/input_tokens")) {
        return new Response(JSON.stringify({ object: "response.input_tokens", input_tokens: 20 }), {
          status: 200,
          headers: { "content-type": "application/json" },
        });
      }
      const body = JSON.parse(String(init?.body ?? "{}")) as { model?: string; input?: unknown };
      models.push(String(body.model ?? ""));
      const asked = JSON.stringify(body.input ?? "");
      if (asked.includes("gpt-nope")) {
        return response("ne devrait pas partir", "resp_refused");
      }
      if (models.length === 1) {
        return new Response(
          JSON.stringify({
            id: "resp_parent_call",
            object: "response",
            status: "completed",
            output: [
              {
                type: "function_call",
                call_id: "call_specialist",
                name: "consulter_specialiste_lecture",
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
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        );
      }
      if (body.model === "gpt-6.1-terra") {
        return response("Constat enfant sourcé.", "resp_child");
      }
      return response("Synthèse de Nora après le spécialiste.", "resp_parent_final");
    }) as typeof fetch;

    await runWithProviderEmissionStoreAsync(async () => {
      Object.assign(process.env, {
        STUDIO_LANE: "DEV",
        OPENAI_API_KEY: TEST_KEY,
        SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
        SFIA_COG_PROVISIONAL_POLICY: "v0.2",
        SFIA_COGNITIVE_ADMISSION_MODE: "operational",
      });
      await ensureFrontierOpenAIClientInstalled({ forceReinstall: true, fetch: fetchImpl });
      const specialist = buildReadOnlySpecialistTool({
        parentModelId: "gpt-6-luna",
        parentEffort: "medium",
        readTools: [],
      });
      const parent = new Agent({
        name: "Nora",
        instructions: "Tu peux consulter le spécialiste de lecture si c'est utile, puis tu restitues.",
        model: "gpt-6-luna",
        modelSettings: { reasoning: { effort: "medium" } },
        tools: [specialist],
      });
      const result = await run(parent, "Lis ce qu'il faut et dis-moi le constat.", { maxTurns: 4 });
      expect(String(result.finalOutput)).toContain("Synthèse de Nora");
      expect(models).toContain("gpt-6.1-terra");
      expect(models.filter((model) => model === "gpt-6-luna").length).toBeGreaterThan(0);
    });
  });

});
