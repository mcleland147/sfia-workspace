/**
 * Product path: postUserMessageAndNora → runNoraCognitiveTurn → generateNoraReply.
 * The substituted model launches an independent read mission. Terra medium is admitted
 * and appears in the child request. PostgreSQL keeps the work. No billable call.
 */
import { createHash } from "node:crypto";
import { eq } from "drizzle-orm";
import { afterAll, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { cognitiveWorks, providerUsageObservations } from "@/db/schema";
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
    const responses: Array<{ id: string; model: string; input: number; output: number; role: string }> =
      [];
    let missionId = "";
    let providerHttpResponses = 0;
    let parentCalls = 0;
    let childContacted = false;
    let releaseChild: () => void = () => undefined;
    const childFinished = new Promise<void>((resolve) => {
      releaseChild = resolve;
    });
    try {
      const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        if (url.includes("/input_tokens")) {
          return json({ object: "response.input_tokens", input_tokens: 40 });
        }
        const raw = String(init?.body ?? "{}");
        const fromBody = raw.match(
          /msn_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i,
        )?.[0];
        if (fromBody) missionId = fromBody;
        const body = JSON.parse(raw) as { model?: string };
        const model = String(body.model ?? "");
        providerHttpResponses += 1;
        models.push(model);
        if (providerHttpResponses === 1) {
          return json({
            id: "resp_attach",
            object: "response",
            status: "completed",
            model,
            output: [
              {
                type: "message",
                role: "assistant",
                content: [
                  {
                    type: "output_text",
                    text: JSON.stringify({ relation: "INDEPENDENT", proposedCognitiveWorkId: null }),
                  },
                ],
              },
            ],
            output_text: JSON.stringify({ relation: "INDEPENDENT", proposedCognitiveWorkId: null }),
            usage: { input_tokens: 12, output_tokens: 4, total_tokens: 16 },
          });
        }
        if (model === "gpt-6.1-terra") {
          childContacted = true;
          responses.push({
            id: "resp_child",
            model,
            input: 30,
            output: 12,
            role: "child",
          });
          releaseChild();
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
          responses.push({
            id: "resp_parent_launch",
            model,
            input: 40,
            output: 16,
            role: "parent_launch",
          });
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
          await childFinished;
          expect(missionId.length).toBeGreaterThan(0);
          responses.push({
            id: "resp_parent_recover",
            model,
            input: 36,
            output: 12,
            role: "parent_recover",
          });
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
                arguments: JSON.stringify({ missionId }),
              },
            ],
            usage: { input_tokens: 36, output_tokens: 12, total_tokens: 48 },
          });
        }
        responses.push({
          id: "resp_parent_final",
          model,
          input: 50,
          output: 20,
          role: "parent_final",
        });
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
          ownerToken: cognitiveWorks.ownerToken,
          resourcesJson: cognitiveWorks.resourcesJson,
        })
        .from(cognitiveWorks)
        .where(eq(cognitiveWorks.preparationId, preparation.id));
      expect(works).toHaveLength(1);
      expect(works[0]?.status).not.toBe("RUNNING");
      const resources = JSON.parse(works[0]?.resourcesJson ?? "{}") as {
        inputTokens?: number | null;
        outputTokens?: number | null;
        emissionHolds?: Array<{
          emissionId: string;
          branchId: string;
          phase: string;
          measuredInput: number | null;
          measuredOutput: number | null;
          incorporated?: boolean;
        }>;
      };
      expect(childContacted).toBe(true);
      expect(missionId).toMatch(/^msn_/);
      expect(parentCalls).toBeGreaterThanOrEqual(3);
      expect(responses.map((item) => item.role)).toEqual(
        expect.arrayContaining(["child", "parent_recover", "parent_final"]),
      );
      expect(resources.inputTokens).toBe(168);
      expect(resources.outputTokens).toBe(64);
      expect(providerHttpResponses).toBe(5);
      const settled = (resources.emissionHolds ?? []).filter((hold) => hold.phase === "SETTLED");
      expect(settled.length).toBeGreaterThanOrEqual(4);
      const durableIn = settled.reduce((sum, hold) => sum + Number(hold.measuredInput ?? 0), 0);
      const durableOut = settled.reduce((sum, hold) => sum + Number(hold.measuredOutput ?? 0), 0);
      expect(durableIn).toBe(156);
      expect(durableOut).toBe(60);
      const recoverIndex = responses.findIndex((item) => item.role === "parent_recover");
      const childIndex = responses.findIndex((item) => item.role === "child");
      expect(childIndex).toBeGreaterThanOrEqual(0);
      expect(recoverIndex).toBeGreaterThan(childIndex);
      const finopsRows = await db
        .select({
          inputTokens: providerUsageObservations.inputTokens,
          outputTokens: providerUsageObservations.outputTokens,
          cognitiveWorkId: providerUsageObservations.cognitiveWorkId,
        })
        .from(providerUsageObservations)
        .where(eq(providerUsageObservations.preparationId, preparation.id));
      const probeObs = finopsRows.filter((row) => !row.cognitiveWorkId);
      const probeInput = probeObs.reduce((sum, row) => sum + Number(row.inputTokens ?? 0), 0);
      const probeOutput = probeObs.reduce((sum, row) => sum + Number(row.outputTokens ?? 0), 0);
      expect(probeInput).toBe(12);
      expect(probeOutput).toBe(4);
    } finally {
      Object.assign(process.env, prev);
    }
  }, 60_000);
});
