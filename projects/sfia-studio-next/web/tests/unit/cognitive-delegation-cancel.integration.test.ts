/**
 * The specialist receives the parent tool signal.
 * An abort before the child run sends nothing.
 * An abort during the child request does not start another one.
 * Substituted transport. No billable call.
 */
import { createHash } from "node:crypto";
import { afterEach, describe, expect, it } from "vitest";
import { buildReadOnlySpecialistTool } from "@/domains/conversation/cognitive-delegation";
import {
  ensureFrontierOpenAIClientInstalled,
  runWithProviderEmissionStoreAsync,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-delegation-cancel-hhhh";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

const mission = {
  objective: "Lire la note",
  expectedResult: "Un constat",
  scope: "analysis" as const,
  allowedRefs: [] as string[],
  proposedModelId: "gpt-6.1-terra",
  proposedEffort: "medium",
};

function countResponse(): Response {
  return new Response(JSON.stringify({ object: "response.input_tokens", input_tokens: 20 }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

describe("specialist cancellation", () => {
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
  });

  it("does not emit when the parent signal is already aborted", async () => {
    const calls: string[] = [];
    const fetchImpl = (async (input: RequestInfo | URL) => {
      calls.push(String(input));
      return countResponse();
    }) as typeof fetch;
    await runWithProviderEmissionStoreAsync(async () => {
      process.env.STUDIO_LANE = "DEV";
      process.env.OPENAI_API_KEY = TEST_KEY;
      process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
      process.env.SFIA_COG_PROVISIONAL_POLICY = "v0.2";
      process.env.SFIA_COGNITIVE_ADMISSION_MODE = "operational";
      await ensureFrontierOpenAIClientInstalled({
        forceReinstall: true,
        fetch: fetchImpl,
        maxRetries: 0,
      });
      const specialist = buildReadOnlySpecialistTool({
        parentModelId: "gpt-6-luna",
        parentEffort: "medium",
        readTools: [],
      });
      const controller = new AbortController();
      controller.abort();
      const invoke = specialist.invoke as (
        context: unknown,
        input: string,
        details?: { signal?: AbortSignal },
      ) => Promise<unknown>;
      await expect(
        invoke({}, JSON.stringify(mission), { signal: controller.signal }),
      ).rejects.toThrow();
      expect(calls).toEqual([]);
    });
  });

  it("does not start a second child request after the in-flight one is aborted", async () => {
    let childResponses = 0;
    const controller = new AbortController();
    const fetchImpl = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.includes("/input_tokens")) return countResponse();
      const body = JSON.parse(String(init?.body ?? "{}")) as { model?: string };
      if (body.model !== "gpt-6.1-terra") {
        throw new Error(`unexpected model ${body.model ?? ""}`);
      }
      childResponses += 1;
      controller.abort();
      throw new DOMException("The operation was aborted.", "AbortError");
    }) as typeof fetch;
    await runWithProviderEmissionStoreAsync(async () => {
      process.env.STUDIO_LANE = "DEV";
      process.env.OPENAI_API_KEY = TEST_KEY;
      process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
      process.env.SFIA_COG_PROVISIONAL_POLICY = "v0.2";
      process.env.SFIA_COGNITIVE_ADMISSION_MODE = "operational";
      await ensureFrontierOpenAIClientInstalled({
        forceReinstall: true,
        fetch: fetchImpl,
        maxRetries: 0,
      });
      const specialist = buildReadOnlySpecialistTool({
        parentModelId: "gpt-6-luna",
        parentEffort: "medium",
        readTools: [],
      });
      const invoke = specialist.invoke as (
        context: unknown,
        input: string,
        details?: { signal?: AbortSignal },
      ) => Promise<unknown>;
      const result = await invoke({}, JSON.stringify(mission), { signal: controller.signal });
      expect(String(result)).toContain("error");
      expect(String(result)).not.toContain("Constat");
      expect(childResponses).toBe(1);
    });
  });
});
