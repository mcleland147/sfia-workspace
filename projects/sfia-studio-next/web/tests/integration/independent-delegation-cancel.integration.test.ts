/**
 * R-E2-1: the child runner stops on the parent signal during count,
 * during an open generation, and between two tools.
 */
import { createHash } from "node:crypto";
import { afterEach, describe, expect, it } from "vitest";
import { tool } from "@openai/agents";
import { z } from "zod";
import {
  assertSdkInvocationAdmission,
  beginCampaignEnvelope,
  ensureFrontierOpenAIClientInstalled,
  getFrontierAlsStore,
  runWithProviderEmissionStoreAsync,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";
import {
  closeTurnMissions,
  launchPreparedSpecialist,
  missionRegisterSizeForTests,
  openMissionTurn,
  recoverSpecialistMission,
  resetMissionRegistersForTests,
} from "@/domains/conversation/cognitive-mission";

const TEST_KEY = "sk-test-delegation-cancel-ffffffffffffff";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);
const MODEL = "gpt-6.1-terra";

function aborted(signal: AbortSignal | undefined): Promise<never> {
  return new Promise((_, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("The operation was aborted.", "AbortError"));
      return;
    }
    signal?.addEventListener("abort", () => {
      reject(new DOMException("The operation was aborted.", "AbortError"));
    });
  });
}

describe("child runner cancellation", () => {
  afterEach(() => {
    resetMissionRegistersForTests();
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
  });

  it("stops during input count, during generation, and between tools", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      beginCampaignEnvelope({
        campaignId: "camp-e3-cancel",
        maxHttpAttempts: 12,
        maxOutputTokensPerRequest: 512,
        maxInputTokensPerRequest: 50_000,
        required: true,
      });
      const admission = assertSdkInvocationAdmission({
        kind: "nora.generate_reply",
        modelId: MODEL,
        effort: "medium",
      });
      if (!admission.ok) throw new Error(admission.reason);
      const prev = { ...process.env };
      Object.assign(process.env, {
        STUDIO_LANE: "DEV",
        SFIA_COG_PROVISIONAL_POLICY: "v0.2",
        OPENAI_API_KEY: TEST_KEY,
        SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
      });
      try {
        let mode: "count" | "generation" | "between" = "count";
        let childResponses = 0;
        let reads = 0;
        const parent = new AbortController();
        const current: { abort: () => void } = { abort: () => parent.abort() };
        let entered = () => undefined;
        let hold = new Promise<void>(() => undefined);
        const arm = () => {
          hold = new Promise<void>((resolve) => {
            entered = () => undefined;
            void resolve;
          });
          const gate = new Promise<void>((resolve) => {
            entered = resolve;
          });
          hold = new Promise<void>(() => undefined);
          return gate;
        };
        let seen = arm();
        const reader = tool({
          name: "read_git_file",
          description: "lit",
          parameters: z.object({
            repositoryId: z.string(),
            path: z.string(),
            ref: z.string(),
          }),
          execute: async () => {
            reads += 1;
            if (mode === "between") current.abort();
            return "page";
          },
        });
        const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
          const url = String(input);
          const signal = init?.signal ?? undefined;
          if (signal?.aborted) throw new DOMException("The operation was aborted.", "AbortError");
          if (url.includes("/input_tokens")) {
            if (mode === "count" && getFrontierAlsStore()?.invocationRole === "child") {
              entered();
              await Promise.race([hold, aborted(signal)]);
            }
            return new Response(JSON.stringify({ object: "response.input_tokens", input_tokens: 20 }), {
              status: 200,
              headers: { "content-type": "application/json" },
            });
          }
          if (getFrontierAlsStore()?.invocationRole === "child") {
            childResponses += 1;
            if (mode === "generation" && childResponses === 1) {
              entered();
              await Promise.race([hold, aborted(signal)]);
            }
            if (mode === "between" && childResponses === 1) {
              return new Response(
                JSON.stringify({
                  id: "child_tool",
                  object: "response",
                  status: "completed",
                  model: MODEL,
                  output: [
                    {
                      type: "function_call",
                      call_id: "call_between",
                      name: "read_git_file",
                      arguments: JSON.stringify({
                        repositoryId: "repo_ok",
                        path: "notes/a.txt",
                        ref: "main",
                      }),
                    },
                  ],
                  usage: { input_tokens: 20, output_tokens: 10 },
                }),
                { status: 200, headers: { "content-type": "application/json" } },
              );
            }
          }
          return new Response(
            JSON.stringify({
              id: "done",
              object: "response",
              status: "completed",
              model: MODEL,
              output: [
                {
                  type: "message",
                  role: "assistant",
                  content: [{ type: "output_text", text: "fini" }],
                },
              ],
              usage: { input_tokens: 20, output_tokens: 10 },
            }),
            { status: 200, headers: { "content-type": "application/json" } },
          );
        }) as typeof fetch;
        await ensureFrontierOpenAIClientInstalled({
          forceReinstall: true,
          fetch: transport,
          maxRetries: 0,
        });
        const mission = {
          objective: "Lire",
          expectedResult: "Constat",
          scope: "git_read" as const,
          allowedRefs: ["repo_ok:notes/a.txt"],
          proposedModelId: "",
          proposedEffort: "",
        };
        const countTurn = openMissionTurn("cancel-count");
        const countLaunch = launchPreparedSpecialist({
          turn: countTurn,
          mission,
          parentModelId: MODEL,
          parentEffort: "medium",
          readTools: [reader],
          parentSignal: parent.signal,
        });
        if (!countLaunch.ok) throw new Error(countLaunch.reason);
        await seen;
        parent.abort();
        const countResult = await recoverSpecialistMission(countTurn, countLaunch.missionId);
        expect(countResult).toMatchObject({ ok: true, state: "CANCELLED" });
        expect(countResult).not.toMatchObject({ result: "fini" });
        expect(childResponses).toBe(0);
        await closeTurnMissions(countTurn);

        mode = "generation";
        childResponses = 0;
        const generationParent = new AbortController();
        current.abort = () => generationParent.abort();
        seen = arm();
        const generationTurn = openMissionTurn("cancel-generation");
        const generationLaunch = launchPreparedSpecialist({
          turn: generationTurn,
          mission,
          parentModelId: MODEL,
          parentEffort: "medium",
          readTools: [reader],
          parentSignal: generationParent.signal,
        });
        if (!generationLaunch.ok) throw new Error(generationLaunch.reason);
        await seen;
        generationParent.abort();
        const generationResult = await recoverSpecialistMission(
          generationTurn,
          generationLaunch.missionId,
        );
        expect(generationResult).toMatchObject({ ok: true, state: "CANCELLED" });
        expect(reads).toBe(0);
        await closeTurnMissions(generationTurn);

        mode = "between";
        childResponses = 0;
        const betweenParent = new AbortController();
        current.abort = () => betweenParent.abort();
        const betweenTurn = openMissionTurn("cancel-between");
        const betweenLaunch = launchPreparedSpecialist({
          turn: betweenTurn,
          mission,
          parentModelId: MODEL,
          parentEffort: "medium",
          readTools: [reader],
          parentSignal: betweenParent.signal,
        });
        if (!betweenLaunch.ok) throw new Error(betweenLaunch.reason);
        const betweenResult = await recoverSpecialistMission(betweenTurn, betweenLaunch.missionId);
        expect(reads).toBe(1);
        expect(betweenResult).toMatchObject({ ok: true, state: "CANCELLED" });
        expect(betweenResult).not.toMatchObject({ result: "fini" });
        await closeTurnMissions(betweenTurn);
        expect(missionRegisterSizeForTests()).toBe(0);
      } finally {
        Object.assign(process.env, prev);
      }
    });
  });
});
