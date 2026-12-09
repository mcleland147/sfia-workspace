/**
 * Conversation path: postUserMessageAndNora, real Agents SDK, substituted transport,
 * PostgreSQL. The contract tool is the only D7 admission.
 */
import { createHash } from "node:crypto";
import { eq } from "drizzle-orm";
import { afterEach, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { conversationTurnCommands, realizationContinuityOperations, technicalContracts } from "@/db/schema";
import {
  beginCampaignEnvelope,
  ensureFrontierOpenAIClientInstalled,
  runWithProviderEmissionStoreAsync,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";
import { saveInvestigationSnapshot } from "@/domains/conversation/investigation-persistence";
import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";
import {
  canonicalContractOperationFingerprint,
  canonicalContractProduction,
} from "@/domains/conversation/cursor-contract-production-tool";
import { listMessages, postUserMessageAndNora } from "@/domains/conversation/service";
import { injectStaleRunningForTests, turnRaceHooks } from "@/domains/conversation/turn-command";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";

const TEST_KEY = "sk-test-native-contract-production-dddd";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);
const TOOL_ARGS = {
  productionInstruction:
    "Construire un composant autonome limité à la règle demandée, sans autre effet et sans intégration.",
  acceptanceCriteria: ["Le refus est motivé lorsque la donnée manque"],
  desiredOutcome: "Un composant consultable avant toute exécution",
  realizationOperation: "revise",
  mission: "Composant autonome",
  willDo: "Évaluer la règle demandée",
};

const ENVELOPE = {
  schemaVersion: "ml4c-sem-qual-v1",
  status: "QUALIFIED",
  goal: "Préparer le contrat",
  projectIntention: "",
  desiredOutcome: "Un contrat consultable",
  initialScope: "",
  proposedProjectName: "",
  intents: [],
  replyDraft: "Le périmètre est décrit. L'enregistrement appartient à Studio.",
  workDisposition: "COMPLETE",
  investigationSufficiency: "UNKNOWN",
  cognitiveWorkRelation: "CONTINUE",
};

function response(id: string, output: unknown[]) {
  return new Response(
    JSON.stringify({
      id,
      object: "response",
      status: "completed",
      model: "gpt-6-luna",
      output,
      usage: { input_tokens: 40, output_tokens: 20 },
    }),
    { status: 200, headers: { "content-type": "application/json" } },
  );
}

async function installOnce() {
  const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.includes("/input_tokens")) {
      return new Response(JSON.stringify({ object: "response.input_tokens", input_tokens: 30 }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }
    const body = typeof init?.body === "string" ? init.body : "";
    if (body.includes("### Faits applicatifs confirmés")) {
      const version = body.match(/version=(\d+)/)?.[1] ?? "";
      const contractId = body.match(/contractId=(\S+)/)?.[1] ?? "";
      const recorded = body.includes("recorded=true");
      return response("resp_facts", [
        {
          type: "message",
          role: "assistant",
          content: [
            {
              type: "output_text",
              text: JSON.stringify({
                ...ENVELOPE,
                replyDraft: recorded
                  ? `Le contrat ${contractId} est prêt, version ${version}.`
                  : "Le contrat n'a pas été enregistré.",
              }),
            },
          ],
        },
      ]);
    }
    const intentOnly = body.includes("sans outil");
    const invalidTool = body.includes("outil incomplet");
    const invalidFinal = body.includes("sortie rejetée");
    if (invalidTool && !body.includes("function_call_output")) {
      return response("resp_bad_tool", [
        {
          type: "function_call",
          call_id: "call_contract_bad",
          name: "submit_cursor_contract_production",
          arguments: JSON.stringify({ ...TOOL_ARGS, productionInstruction: "trop court" }),
        },
      ]);
    }
    if (intentOnly || body.includes("function_call_output")) {
      const text = intentOnly
        ? JSON.stringify({
            ...ENVELOPE,
            intents: [
              {
                id: "d7-only",
                capabilityId: "d7.prepare_cursor_contract",
                mode: "PREPARE",
                parameters: {
                  productionInstruction: "Instruction assez longue pour un ancien chemin qui ne doit plus créer.",
                  acceptanceCriteria: ["critère"],
                },
                constraints: [],
                dependsOn: [],
                sourceEvidence: [],
              },
            ],
          })
        : invalidFinal
          ? "{\"status\":"
          : JSON.stringify(ENVELOPE);
      return response("resp_final", [
        { type: "message", role: "assistant", content: [{ type: "output_text", text }] },
      ]);
    }
    return response("resp_tool", [
      {
        type: "function_call",
        call_id: "call_contract",
        name: "submit_cursor_contract_production",
        arguments: JSON.stringify(TOOL_ARGS),
      },
    ]);
  }) as typeof fetch;
  await ensureFrontierOpenAIClientInstalled({ forceReinstall: true, fetch: transport, maxRetries: 0 });
}

describe.sequential("native contract production", () => {
  afterEach(() => {
    turnRaceHooks.afterGenerateBeforeEffects = undefined;
    turnRaceHooks.beforeContractFence = undefined;
    turnRaceHooks.beforeTerminalCommit = undefined;
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
    delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
  });

  async function withEnv<T>(run: () => Promise<T>) {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
    const prev = { ...process.env };
    Object.assign(process.env, {
      STUDIO_LANE: "DEV",
      OPENAI_API_KEY: TEST_KEY,
      SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
      SFIA_EXPERIMENTAL_SDK_MAX_TURNS: "32",
    });
    delete process.env.STUDIO_E2E;
    delete process.env.STUDIO_FORCE_NORA_FIXTURE;
    delete process.env.STUDIO_NORA_SIMULATED_PROVIDER;
    try {
      return await runWithProviderEmissionStoreAsync(async () => {
        beginCampaignEnvelope({
          campaignId: "camp-native-contract",
          maxHttpAttempts: 6,
          maxOutputTokensPerRequest: 2048,
          maxInputTokensPerRequest: 50_000,
          required: true,
        });
        await installOnce();
        return await run();
      });
    } finally {
      Object.assign(process.env, prev);
    }
  }


  it("T3 creates nothing from a D7 intent that has no tool call", async () => {
    await withEnv(async () => {
      const seeded = await seedPilotProjectWithCognitiveFiliation();
      const turn = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, "Prépare le contrat sans outil.", {
        clientTurnKey: `turn_t3_${seeded.projectId}`,
      });
      expect(turn.preparedContract?.contractId ?? "none").toBe("none");
      const rows = await db.select({ id: technicalContracts.id }).from(technicalContracts).where(eq(technicalContracts.projectId, seeded.projectId));
      expect(rows).toHaveLength(0);
    });
  }, 40_000);

  it("T1 and T5 record version 1 from the tool without a global D7 intent or an investigation gate", async () => {
    await withEnv(async () => {
      const seeded = await seedPilotProjectWithCognitiveFiliation();
      const turn = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, "Prépare le contrat pour examen.", {
        clientTurnKey: `turn_t1_${seeded.projectId}`,
      });
      expect(turn.preparedContract?.version).toBe(1);
      expect(turn.contractPreparation?.recorded).toBe(true);
      const rows = await db.select().from(technicalContracts).where(eq(technicalContracts.projectId, seeded.projectId));
      expect(rows).toHaveLength(1);
      expect(rows[0]?.instructionText).toContain("composant autonome");
      expect(rows[0]?.instructionText).not.toContain("Questions encore ouvertes");
      const command = (
        await db.select().from(conversationTurnCommands).where(eq(conversationTurnCommands.clientTurnKey, `turn_t1_${seeded.projectId}`))
      )[0];
      const stored = JSON.parse(command?.resultJson ?? "{}") as {
        canonicalContractOperation?: { commandId?: string; fingerprint?: string; production?: unknown };
      };
      const admitted = canonicalContractProduction(stored.canonicalContractOperation?.production);
      expect(admitted).not.toBeNull();
      expect(stored.canonicalContractOperation?.commandId).toBe(command?.id);
      expect(stored.canonicalContractOperation?.fingerprint).toBe(
        canonicalContractOperationFingerprint(admitted!),
      );
      const msgs = await listMessages(seeded.pilotId, seeded.preparationId);
      const assistant = msgs.filter((m) => m.role === "assistant").at(-1);
      expect(assistant?.content).toBe(
        `Le contrat ${turn.contractPreparation?.contractId} est prêt, version 1.`,
      );
      expect(assistant?.content).not.toContain("Le périmètre est décrit");
      expect(assistant?.content).not.toMatch(/Résultat applicatif|Contrat enregistré/);
    });
  }, 40_000);

  it("V4 keeps the contract when the final output is rejected and stays UNKNOWN", async () => {
    await withEnv(async () => {
      const seeded = await seedPilotProjectWithCognitiveFiliation();
      const turn = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, "Prépare le contrat puis sortie rejetée.", {
        clientTurnKey: `turn_t2_${seeded.projectId}`,
      });
      const rows = await db.select().from(technicalContracts).where(eq(technicalContracts.projectId, seeded.projectId));
      expect(turn.status).toBe("UNKNOWN");
      expect(turn.contractPreparation?.reason ?? null).toBeNull();
      expect(rows).toHaveLength(1);
      expect(turn.contractPreparation?.recorded).toBe(true);
      expect(turn.preparedContract?.contractId).toBe(rows[0]?.id);
    });
  }, 40_000);

  it("V2 does not write when ownership is lost inside the version transaction", async () => {
    await withEnv(async () => {
      turnRaceHooks.beforeContractFence = async () => {
        await db.update(conversationTurnCommands).set({ ownerToken: null }).where(eq(conversationTurnCommands.status, "RUNNING"));
      };
      const seeded = await seedPilotProjectWithCognitiveFiliation();
      await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, "Prépare le contrat puis perds le verrou.", {
        clientTurnKey: `turn_v2_${seeded.projectId}`,
      });
      const rows = await db.select({ id: technicalContracts.id }).from(technicalContracts).where(eq(technicalContracts.projectId, seeded.projectId));
      const ops = await db
        .select({ id: realizationContinuityOperations.id })
        .from(realizationContinuityOperations)
        .where(eq(realizationContinuityOperations.projectId, seeded.projectId));
      expect(rows).toHaveLength(0);
      expect(ops).toHaveLength(0);
    });
  }, 40_000);

  it("V3 recovers the persisted contract after the terminal result is lost", async () => {
    await withEnv(async () => {
      const seeded = await seedPilotProjectWithCognitiveFiliation();
      const key = `turn_v3_${seeded.projectId}`;
      turnRaceHooks.beforeTerminalCommit = async () => {
        throw new Error("ack-lost");
      };
      await expect(
        postUserMessageAndNora(seeded.pilotId, seeded.preparationId, "Prépare le contrat puis perds l'accusé.", { clientTurnKey: key }),
      ).rejects.toThrow(/ack-lost/);
      const command = (await db.select().from(conversationTurnCommands).where(eq(conversationTurnCommands.clientTurnKey, key)))[0];
      expect(command?.status).toBe("RUNNING");
      await injectStaleRunningForTests(command!.id);
      turnRaceHooks.beforeTerminalCommit = undefined;
      const recovered = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, "Prépare le contrat puis perds l'accusé.", {
        clientTurnKey: key,
      });
      const rows = await db.select().from(technicalContracts).where(eq(technicalContracts.projectId, seeded.projectId));
      expect(recovered.status).toBe("UNKNOWN");
      expect(rows).toHaveLength(1);
      expect(recovered.preparedContract?.contractId).toBe(rows[0]?.id);
      expect(recovered.preparedContract?.version).toBe(rows[0]?.version);
      expect(recovered.preparedContract?.fingerprint).toBe(rows[0]?.fingerprint);
      expect(recovered.contractPreparation?.recorded).toBe(true);
    });
  }, 40_000);

  it("T4 records nothing when the tool arguments are not a valid production", async () => {
    await withEnv(async () => {
      const seeded = await seedPilotProjectWithCognitiveFiliation();
      await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, "Prépare le contrat avec un outil incomplet.", {
        clientTurnKey: `turn_t4_${seeded.projectId}`,
      });
      const rows = await db.select({ id: technicalContracts.id }).from(technicalContracts).where(eq(technicalContracts.projectId, seeded.projectId));
      expect(rows).toHaveLength(0);
    });
  }, 40_000);

  it("T6 does not copy an unselected historical question into the instruction", async () => {
    await withEnv(async () => {
      const seeded = await seedPilotProjectWithCognitiveFiliation();
      const historical = createEmptyInvestigation("historique");
      historical.questions = [
        {
          id: "q-historique",
          text: "QUESTION_HISTORIQUE_NON_SELECTIONNEE",
          status: "OPEN",
          importance: "DETERMINANT",
        },
      ];
      historical.risks = ["RISQUE_HISTORIQUE_NON_SELECTIONNE"];
      await saveInvestigationSnapshot({
        pilotId: seeded.pilotId,
        preparationId: seeded.preparationId,
        state: historical,
        workId: seeded.cognitiveWorkId,
        projectId: seeded.projectId,
      });
      const turn = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, "Prépare le contrat avec le fond canonique.", {
        clientTurnKey: `turn_t6_${seeded.projectId}`,
      });
      const rows = await db.select().from(technicalContracts).where(eq(technicalContracts.projectId, seeded.projectId));
      expect(rows).toHaveLength(1);
      expect(rows[0]?.instructionText).toContain("composant autonome");
      expect(rows[0]?.instructionText).not.toContain("QUESTION_HISTORIQUE_NON_SELECTIONNEE");
      expect(rows[0]?.instructionText).not.toContain("RISQUE_HISTORIQUE_NON_SELECTIONNE");
      expect(turn.preparedContract?.version).toBe(1);
    });
  }, 40_000);

  it("T7 does not materialize after the turn loses ownership", async () => {
    await withEnv(async () => {
      turnRaceHooks.afterGenerateBeforeEffects = async () => {
        await db.update(conversationTurnCommands).set({ ownerToken: null }).where(eq(conversationTurnCommands.status, "RUNNING"));
      };
      const seeded = await seedPilotProjectWithCognitiveFiliation();
      await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, "Prépare puis perds le tour.", {
        clientTurnKey: `turn_t7_${seeded.projectId}`,
      });
      const rows = await db.select({ id: technicalContracts.id }).from(technicalContracts).where(eq(technicalContracts.projectId, seeded.projectId));
      expect(rows).toHaveLength(0);
    });
  }, 40_000);

  it("T8 replays the same turn without a second contract", async () => {
    await withEnv(async () => {
      const seeded = await seedPilotProjectWithCognitiveFiliation();
      const key = `turn_t8_${seeded.projectId}`;
      const first = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, "Prépare le contrat une fois.", { clientTurnKey: key });
      const second = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, "Prépare le contrat une fois.", { clientTurnKey: key });
      expect(second.preparedContract?.contractId).toBe(first.preparedContract?.contractId);
      const rows = await db.select({ id: technicalContracts.id }).from(technicalContracts).where(eq(technicalContracts.projectId, seeded.projectId));
      expect(rows).toHaveLength(1);
    });
  }, 40_000);
});
