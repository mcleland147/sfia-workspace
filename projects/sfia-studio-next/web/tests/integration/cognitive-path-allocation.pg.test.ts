/**
 * A proposal stored on the work is admitted on the next product invocation.
 * The first turn stays on Luna. The continued turn asks the provider for Terra.
 * No billable call.
 */
import { createHash } from "node:crypto";
import { eq } from "drizzle-orm";
import { afterAll, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { cognitiveWorks } from "@/db/schema";
import { createDevTestSession } from "@/domains/identity/session";
import { openOrCreatePreparation } from "@/domains/preparation/service";
import { postUserMessageAndNora } from "@/domains/conversation/service";
import {
  ensureFrontierOpenAIClientInstalled,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-path-allocation-eeee";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

function reply(text: string, id: string, model: string): Response {
  return new Response(
    JSON.stringify({
      id,
      object: "response",
      status: "completed",
      model,
      output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text }] }],
      output_text: text,
      usage: { input_tokens: 36, output_tokens: 14 },
    }),
    { status: 200, headers: { "content-type": "application/json" } },
  );
}

describe("integrated next-invocation allocation", () => {
  afterAll(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
  });

  it("asks the provider for the admitted proposal when the same work continues", async () => {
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
    let workId = "";
    let turn = 1;
    try {
      const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        if (url.includes("/input_tokens")) {
          return new Response(JSON.stringify({ object: "response.input_tokens", input_tokens: 36 }), {
            status: 200,
            headers: { "content-type": "application/json" },
          });
        }
        const raw = String(init?.body ?? "{}");
        const body = JSON.parse(raw) as { model?: string };
        const model = String(body.model ?? "");
        models.push(model);
        // The product path qualifies attachment before the cognitive segment.
        if (raw.includes("attachment=PENDING_SEMANTIC")) {
          const attachment = {
            relation: turn === 1 ? "INDEPENDENT" : "CONTINUE",
            proposedCognitiveWorkId: turn === 1 ? null : workId,
          };
          return reply(JSON.stringify(attachment), `resp_attach_${models.length}`, model);
        }
        const qualification = {
          schemaVersion: "ml4c-sem-qual-v1",
          status: "QUALIFIED",
          goal: "Tenir le même travail",
          projectIntention: "",
          desiredOutcome: "Une suite admise",
          initialScope: "",
          proposedProjectName: "",
          intents: [],
          replyDraft: turn === 1 ? "Première restitution." : "Suite sur la ressource admise.",
          workDisposition: "COMPLETE",
          investigationSufficiency: "SUFFICIENT",
          cognitiveWorkRelation: turn === 1 ? "INDEPENDENT" : "CONTINUE",
          proposedCognitiveWorkId: turn === 1 ? undefined : workId,
          proposedCognitiveModel: "gpt-6.1-terra",
          proposedCognitiveEffort: "medium",
        };
        return reply(JSON.stringify(qualification), `resp_alloc_${models.length}`, model);
      }) as typeof fetch;
      await ensureFrontierOpenAIClientInstalled({
        forceReinstall: true,
        fetch: transport,
        maxRetries: 0,
      });
      const session = await createDevTestSession("path-alloc", { host: "127.0.0.1:3199" });
      const preparation = await openOrCreatePreparation(session.pilotId);
      await postUserMessageAndNora(session.pilotId, preparation.id, "Ouvre le travail et restitue.", {
        clientTurnKey: `path_alloc_1_${preparation.id}`,
      });
      const firstModels = [...models];
      expect(firstModels.every((model) => model === "gpt-6-luna")).toBe(true);
      const works = await db
        .select({ id: cognitiveWorks.id, stateJson: cognitiveWorks.stateJson, status: cognitiveWorks.status })
        .from(cognitiveWorks)
        .where(eq(cognitiveWorks.preparationId, preparation.id));
      expect(works).toHaveLength(1);
      workId = works[0]!.id;
      expect(works[0]?.stateJson).toContain("gpt-6.1-terra");
      expect(works[0]?.status).not.toBe("RUNNING");
      turn = 2;
      const before = models.length;
      await postUserMessageAndNora(session.pilotId, preparation.id, "Poursuis le même travail.", {
        clientTurnKey: `path_alloc_2_${preparation.id}`,
      });
      const secondModels = models.slice(before);
      expect(secondModels).toContain("gpt-6.1-terra");
      expect(secondModels.every((model) => model === "gpt-6-luna" || model === "gpt-6.1-terra")).toBe(true);
    } finally {
      Object.assign(process.env, prev);
    }
  }, 60_000);
});
