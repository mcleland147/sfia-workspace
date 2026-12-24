/**
 * Macro-lot B — LIVE qualification contract keeps allocation, investigation mode,
 * and determining questions. Clarifications alone are not blocking determinants.
 */
import { describe, expect, it } from "vitest";
import { Agent, run, setTracingDisabled } from "@openai/agents";
import {
  NoraTurnQualificationLiveOutputSchema,
  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
} from "@/domains/conversation/semantic-qualification";
import { mergeQuestions } from "@/domains/conversation/run-nora-cognitive-turn";
import { resolveCognitiveWorkTerminalStatus } from "@/domains/conversation/cognitive-conductor-terminal";
import type { NoraTurnQualification } from "@/domains/conversation/semantic-qualification";

setTracingDisabled(true);

function qualification(extra: Partial<NoraTurnQualification> = {}): NoraTurnQualification {
  return {
    schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
    status: "QUALIFIED",
    goal: "Répondre",
    projectIntention: "",
    desiredOutcome: "",
    initialScope: "",
    proposedProjectName: "",
    intents: [],
    replyDraft: "Réponse courte.",
    ...extra,
  };
}

describe("ML5 B LIVE cognitive contract", () => {
  it("keeps allocation, investigation mode, and determining questions on the LIVE schema", () => {
    const parsed = NoraTurnQualificationLiveOutputSchema.parse({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      replyDraft: "Réponse courte.",
      proposedCognitiveModel: "gpt-6.1-terra",
      proposedCognitiveEffort: "medium",
      investigationMode: "TARGETED",
      determiningQuestions: [
        {
          id: "q-scope",
          text: "Quel périmètre ?",
          status: "OPEN",
          importance: "DETERMINANT",
        },
      ],
      remainingWorkItems: [{ id: "r1", text: "Relire la source", status: "OPEN" }],
    });
    expect(parsed.proposedCognitiveModel).toBe("gpt-6.1-terra");
    expect(parsed.proposedCognitiveEffort).toBe("medium");
    expect(parsed.investigationMode).toBe("TARGETED");
    expect(parsed.determiningQuestions?.[0]?.importance).toBe("DETERMINANT");
    expect(parsed.remainingWorkItems?.[0]?.status).toBe("OPEN");
  });

  it("accepts those fields through the Agents SDK final-output boundary", async () => {
    const body = JSON.stringify({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      replyDraft: "Réponse courte.",
      proposedCognitiveModel: "gpt-6-luna",
      proposedCognitiveEffort: "low",
      investigationMode: "OPEN",
    });
    const agent = new Agent({
      name: "Nora",
      instructions: "Réponds par l'objet de qualification.",
      model: {
        async getResponse() {
          return {
            usage: {
              requests: 1,
              inputTokens: 8,
              outputTokens: 6,
              totalTokens: 14,
              inputTokensDetails: [],
              outputTokensDetails: [],
            },
            output: [
              {
                type: "message",
                role: "assistant",
                status: "completed",
                content: [{ type: "output_text", text: body }],
              },
            ],
          };
        },
        async *getStreamedResponse() {
          yield undefined as never;
        },
      } as never,
      outputType: NoraTurnQualificationLiveOutputSchema,
      tools: [],
    });
    const result = await run(agent, "message pilote", { maxTurns: 2 });
    expect(result.finalOutput?.proposedCognitiveModel).toBe("gpt-6-luna");
    expect(result.finalOutput?.investigationMode).toBe("OPEN");
  });

  it("does not promote a clarification to a blocking determinant", () => {
    const questions = mergeQuestions(
      [],
      qualification({
        clarifications: ["Quel premier résultat utile ?"],
        workDisposition: "COMPLETE",
        investigationSufficiency: "SUFFICIENT",
      }),
    );
    expect(questions).toHaveLength(1);
    expect(questions[0]?.importance).toBe("USEFUL");
    expect(questions[0]?.status).toBe("OPEN");
    const terminal = resolveCognitiveWorkTerminalStatus({
      suspended: false,
      production: { status: "COMPLETE" },
      qualification: qualification({
        clarifications: ["Quel premier résultat utile ?"],
        workDisposition: "COMPLETE",
        investigationSufficiency: "SUFFICIENT",
      }),
      investigation: {
        questions,
        remainingWork: [],
        sufficiency: "SUFFICIENT",
      },
    });
    expect(terminal.status).toBe("COMPLETE");
  });

  it("keeps a Nora-declared determinant question open for the pilot", () => {
    const questions = mergeQuestions(
      [],
      qualification({
        determiningQuestions: [
          {
            id: "q-result",
            text: "Quel premier résultat utile ?",
            status: "OPEN",
            importance: "DETERMINANT",
          },
        ],
        workDisposition: "COMPLETE",
        investigationSufficiency: "SUFFICIENT",
      }),
    );
    const terminal = resolveCognitiveWorkTerminalStatus({
      suspended: false,
      production: { status: "COMPLETE" },
      qualification: qualification({
        determiningQuestions: questions.map((question) => ({
          id: question.id,
          text: question.text,
          status: question.status,
          importance: question.importance,
        })),
        workDisposition: "COMPLETE",
        investigationSufficiency: "SUFFICIENT",
      }),
      investigation: {
        questions,
        remainingWork: [],
        sufficiency: "SUFFICIENT",
      },
    });
    expect(terminal.status).toBe("OPEN");
    expect(terminal.awaitPilot).toBe(true);
  });
});
