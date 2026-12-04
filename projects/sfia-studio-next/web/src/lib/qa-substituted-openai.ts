/**
 * Qualification-only OpenAI substitute.
 * Installed solely when SFIA_QA_SUBSTITUTE_OPENAI=1. OpenAI hosts never leave the process.
 */
import fs from "node:fs";

const counterPath = process.env.SFIA_QA_OPENAI_COUNTER || "/tmp/sfia-qa-openai-calls.json";

function bump(kind: "counts" | "generations") {
  const state = { counts: 0, generations: 0 };
  try {
    Object.assign(state, JSON.parse(fs.readFileSync(counterPath, "utf8")) as object);
  } catch {
    /* first call */
  }
  state[kind] += 1;
  fs.writeFileSync(counterPath, JSON.stringify(state));
}

const reply = {
  schemaVersion: "ml4c-sem-qual-v1",
  status: "QUALIFIED",
  goal: "Récupérer le résultat après perte du transport",
  projectIntention: "Qualifier la reprise",
  desiredOutcome: "Le message assistant est affiché",
  initialScope: "Un tour",
  proposedProjectName: "Reprise",
  intents: [],
  replyDraft: "Bonjour. Résultat récupéré après perte du transport.",
  workDisposition: "COMPLETE",
  investigationSufficiency: "SUFFICIENT",
};

export function installQaSubstitutedOpenAI(): void {
  const original = globalThis.fetch.bind(globalThis);
  globalThis.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(typeof input === "string" || input instanceof URL ? input : input.url);
    if (!url.includes("api.openai.com")) return original(input, init);
    bump(url.includes("/input_tokens") ? "counts" : "generations");
    if (url.includes("/input_tokens")) {
      return new Response(JSON.stringify({ object: "response.input_tokens", input_tokens: 32 }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }
    const text = JSON.stringify(reply);
    return new Response(
      JSON.stringify({
        id: "resp_qa_ack",
        object: "response",
        status: "completed",
        model: "gpt-6-luna",
        output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text }] }],
        output_text: text,
        usage: { input_tokens: 32, output_tokens: 20, total_tokens: 52 },
      }),
      { status: 200, headers: { "content-type": "application/json" } },
    );
  };
}
