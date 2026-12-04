/**
 * Unknown specialist resource is refused before a child emission.
 * Own file so the Agents SDK does not reuse another test's client.
 */
import { createHash } from "node:crypto";
import { afterEach, describe, expect, it } from "vitest";
import { Agent, run } from "@openai/agents";
import { buildReadOnlySpecialistTool } from "@/domains/conversation/cognitive-delegation";
import {
  ensureFrontierOpenAIClientInstalled,
  runWithProviderEmissionStoreAsync,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-delegation-refusal-bbbb";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

describe("specialist resource refusal", () => {
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
  });

  it("does not emit when the specialist resource is not admitted", async () => {
    const models: string[] = [];
    let calls = 0;
    const fetchImpl = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.includes("/input_tokens")) {
        return new Response(JSON.stringify({ object: "response.input_tokens", input_tokens: 12 }), {
          status: 200,
          headers: { "content-type": "application/json" },
        });
      }
      const body = JSON.parse(String(init?.body ?? "{}")) as { model?: string };
      models.push(String(body.model ?? ""));
      calls += 1;
      if (calls === 1) {
        return new Response(
          JSON.stringify({
            id: "resp_bad_proposal",
            object: "response",
            status: "completed",
            output: [
              {
                type: "function_call",
                call_id: "call_bad",
                name: "consulter_specialiste_lecture",
                arguments: JSON.stringify({
                  objective: "Lire",
                  expectedResult: "Constat",
                  scope: "analysis",
                  allowedRefs: [],
                  proposedModelId: "gpt-6.1-terra",
                  proposedEffort: "high",
                }),
              },
            ],
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        );
      }
      return new Response(
        JSON.stringify({
          id: "resp_after_refusal",
          object: "response",
          status: "completed",
          output: [
            {
              type: "message",
              role: "assistant",
              content: [{ type: "output_text", text: "Nora conserve la limite : ressource non admise." }],
            },
          ],
          output_text: "Nora conserve la limite : ressource non admise.",
          usage: { input_tokens: 10, output_tokens: 8, total_tokens: 18 },
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      );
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
      const parent = new Agent({
        name: "Nora",
        instructions: "Appelle le spécialiste puis restitue la limite s'il refuse.",
        model: "gpt-6-luna",
        modelSettings: { reasoning: { effort: "medium" } },
        tools: [
          buildReadOnlySpecialistTool({
            parentModelId: "gpt-6-luna",
            parentEffort: "medium",
            readTools: [],
          }),
        ],
      });
      const result = await run(parent, "Délègue.", { maxTurns: 3 });
      expect(String(result.finalOutput)).toContain("ressource non admise");
      expect(models).not.toContain("gpt-6.1-terra");
      expect(models.every((model) => model === "gpt-6-luna")).toBe(true);
    });
  });
});
