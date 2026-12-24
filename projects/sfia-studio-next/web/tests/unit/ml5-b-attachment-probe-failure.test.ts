/**
 * Attachment-probe failures keep distinct meanings.
 * Substituted transport. No billable call.
 */
import { createHash } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { generateNoraReply } from "@/domains/conversation/nora-adapter";
import {
  ensureFrontierOpenAIClientInstalled,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-attach-probe-fail-aaaa";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function completed(text: string, usage: Record<string, number> | null): Record<string, unknown> {
  return {
    id: "resp_attach_probe",
    object: "response",
    status: "completed",
    model: "gpt-6-luna",
    output_text: text,
    output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text }] }],
    ...(usage ? { usage } : {}),
  };
}

describe("attachment probe failure distinctions", () => {
  const prev = { ...process.env };
  let mode: "ok" | "http500" | "http500-then-ok" | "schema" | "nousage" | "timeout" = "ok";
  let responses = 0;

  beforeAll(async () => {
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
    const transport = (async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/input_tokens")) {
        return json({ object: "response.input_tokens", input_tokens: 24 });
      }
      responses += 1;
      if (mode === "http500" || (mode === "http500-then-ok" && responses === 1)) {
        return json({ error: { message: "upstream failed", type: "server_error" } }, 500);
      }
      if (mode === "timeout") {
        const error = new Error("Request timed out.");
        error.name = "APIConnectionTimeoutError";
        throw error;
      }
      if (mode === "schema") {
        return json(
          completed(JSON.stringify({ cognitiveWorkRelation: "INDEPENDENT" }), {
            input_tokens: 24,
            output_tokens: 8,
          }),
        );
      }
      if (mode === "nousage") {
        return json(completed(JSON.stringify({ relation: "INDEPENDENT" }), null));
      }
      return json(
        completed(JSON.stringify({ relation: "INDEPENDENT" }), {
          input_tokens: 24,
          output_tokens: 8,
        }),
      );
    }) as typeof fetch;
    await ensureFrontierOpenAIClientInstalled({
      forceReinstall: true,
      fetch: transport,
      maxRetries: 2,
    });
  });

  afterAll(() => {
    Object.assign(process.env, prev);
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
  });

  async function probe() {
    responses = 0;
    return generateNoraReply({
      userText: "Quels sont les trois sujets à sécuriser ?",
      contextSnippets: [
        "Travaux cognitifs candidats:\n- cgw_one status=OPEN obj=Travail ouvert",
        "attachment=PENDING_SEMANTIC",
      ],
      attachmentQualificationOnly: true,
      workResources: { inputTokens: 0, outputTokens: 0, segmentCalls: 0 },
    });
  }

  it("accepts a usable independent relation", async () => {
    mode = "ok";
    const reply = await probe();
    expect(reply.status).toBe("COMPLETE");
    expect(reply.qualification?.cognitiveWorkRelation).toBe("INDEPENDENT");
    expect(reply.attempts[0]?.notes).toBe("attachment_relation_only");
  });

  it("keeps a schema miss distinct from a usage-unknown refusal", async () => {
    mode = "schema";
    const reply = await probe();
    expect(reply.status).not.toBe("COMPLETE");
    expect(reply.attempts[0]?.notes ?? "").toMatch(
      /PROVIDER_SCHEMA_OR_OUTPUT|attachment_relation_unusable/,
    );
    expect(reply.attempts[0]?.notes ?? "").not.toMatch(/cognitive_usage_unknown/);
  });

  it("retries a transient HTTP error and then qualifies the relation", async () => {
    mode = "http500-then-ok";
    const reply = await probe();
    expect(responses).toBeGreaterThanOrEqual(2);
    expect(reply.status).toBe("COMPLETE");
    expect(reply.qualification?.cognitiveWorkRelation).toBe("INDEPENDENT");
    expect(reply.attempts[0]?.notes).toBe("attachment_relation_only");
  }, 20_000);

  it("keeps a persistent HTTP error distinct from a usage-unknown refusal", async () => {
    mode = "http500";
    const reply = await probe();
    expect(reply.status).not.toBe("COMPLETE");
    expect(reply.attempts[0]?.notes ?? "").not.toMatch(/cognitive_usage_unknown/);
    expect(reply.attempts[0]?.providerContacted).toBe("YES");
    expect(responses).toBeGreaterThanOrEqual(2);
  }, 20_000);

  it("does not fail a usable relation solely because usage is absent", async () => {
    mode = "nousage";
    const reply = await probe();
    expect(reply.status).toBe("COMPLETE");
    expect(reply.qualification?.cognitiveWorkRelation).toBe("INDEPENDENT");
  });

  it("keeps a timeout distinct from a usage-unknown refusal", async () => {
    mode = "timeout";
    const reply = await probe();
    expect(reply.status).not.toBe("COMPLETE");
    expect(reply.attempts[0]?.notes ?? "").not.toMatch(/cognitive_usage_unknown/);
    expect(reply.attempts[0]?.notes ?? "").toMatch(/PROVIDER_INTERRUPTED|PROVIDER_ERROR/);
    expect(reply.attempts[0]?.providerContacted).toBe("UNCERTAIN");
  }, 20_000);
});
