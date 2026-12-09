/**
 * E2 completion: the parent runner continues while the child runner
 * is inside a provider call, and the child actually invokes its read tool.
 * Nora recovers that mission through the SDK tool before the final output.
 */
import { createHash } from "node:crypto";
import { afterEach, describe, expect, it } from "vitest";
import { tool } from "@openai/agents";
import { z } from "zod";
import {
  assertSdkInvocationAdmission,
  beginCampaignEnvelope,
  bindCognitiveResourceGuard,
  createFrontierAwareFetch,
  currentCognitiveResourceGuard,
  ensureFrontierOpenAIClientInstalled,
  getFrontierAlsStore,
  runWithProviderEmissionStoreAsync,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";
import {
  buildIndependentMissionTools,
  closeTurnMissions,
  launchPreparedSpecialist,
  missionRegisterSizeForTests,
  openMissionTurn,
  recoverSpecialistMission,
  resetMissionRegistersForTests,
} from "@/domains/conversation/cognitive-mission";

const TEST_KEY = "sk-test-independent-delegation-eeeeeeeeeeee";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);
const MODEL = "gpt-6.1-terra";

function responsesBody(id: string, output: unknown[]) {
  return JSON.stringify({
    id,
    object: "response",
    status: "completed",
    model: MODEL,
    output,
    usage: { input_tokens: 20, output_tokens: 10 },
  });
}

function message(id: string, text: string) {
  return new Response(
    responsesBody(id, [
      {
        type: "message",
        role: "assistant",
        content: [{ type: "output_text", text }],
      },
    ]),
    { status: 200, headers: { "content-type": "application/json" } },
  );
}

function call(id: string, name: string, args: unknown) {
  return new Response(
    responsesBody(id, [
      {
        type: "function_call",
        call_id: `call_${id}`,
        name,
        arguments: JSON.stringify(args),
      },
    ]),
    { status: 200, headers: { "content-type": "application/json" } },
  );
}

describe("independent specialist runner", () => {
  afterEach(() => {
    resetMissionRegistersForTests();
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
  });

  it("reads through the child runner while the parent continues, then recovers inside the parent", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      beginCampaignEnvelope({
        campaignId: "camp-e2-read",
        maxHttpAttempts: 12,
        maxOutputTokensPerRequest: 512,
        maxInputTokensPerRequest: 50_000,
        required: true,
      });
      bindCognitiveResourceGuard(null);
      const parentAdmission = assertSdkInvocationAdmission({
        kind: "nora.generate_reply",
        modelId: MODEL,
        effort: "medium",
      });
      if (!parentAdmission.ok) throw new Error(parentAdmission.reason);
      const prev = { ...process.env };
      Object.assign(process.env, {
        STUDIO_LANE: "DEV",
        SFIA_COG_PROVISIONAL_POLICY: "v0.2",
        OPENAI_API_KEY: TEST_KEY,
        SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
      });
      try {
        let releaseChild = () => undefined;
        const childHold = new Promise<void>((resolve) => {
          releaseChild = resolve;
        });
        let childEntered = () => undefined;
        const childInProvider = new Promise<void>((resolve) => {
          childEntered = resolve;
        });
        let parentCalls = 0;
        let childCalls = 0;
        let childWaiting = false;
        let overlap = false;
        let overlapInFlight = 0;
        let reads = 0;
        let documentReads = 0;
        let missionId = "";
        let recoverBody = "";
        let phase: "overlap" | "document" | "git" = "overlap";
        let fenceCalls = 0;

        const readGitFile = tool({
          name: "read_git_file",
          description: "Lit un fichier autorisé",
          parameters: z.object({
            repositoryId: z.string(),
            path: z.string(),
            ref: z.string(),
          }),
          execute: async () => {
            reads += 1;
            return "extrait salle A";
          },
        });
        const documentTool = tool({
          name: "read_project_document_revision",
          description: "Lit une révision",
          parameters: z.object({
            documentId: z.string(),
            revisionId: z.string().nullable().optional(),
          }),
          execute: async () => {
            documentReads += 1;
            return "révision autorisée";
          },
        });
        const turn = openMissionTurn("turn-e2");
        const missionTools = buildIndependentMissionTools({
          turn,
          parentModelId: MODEL,
          parentEffort: "medium",
          readTools: [readGitFile],
        });
        const launch = missionTools[0] as {
          invoke: (context: unknown, input: string, details?: unknown) => Promise<unknown>;
        };
        const original = launch.invoke.bind(launch);
        launch.invoke = async (context: unknown, input: string, details?: unknown) => {
          const pending = original(context, input, details);
          await childInProvider;
          const raw = await pending;
          missionId = String(JSON.parse(String(raw)).missionId ?? "");
          return raw;
        };

        const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
          const url = String(input);
          if (url.includes("/input_tokens")) {
            return new Response(
              JSON.stringify({ object: "response.input_tokens", input_tokens: 40 }),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }
          const body = typeof init?.body === "string" ? init.body : "";
          const role = getFrontierAlsStore()?.invocationRole;
          if (role === "child" && phase === "document") {
            fenceCalls += 1;
            if (fenceCalls === 1) {
              return call("child_doc_bad", "read_project_document_revision", {
                documentId: "doc_a",
                revisionId: "rev_2",
              });
            }
            if (fenceCalls === 2) {
              return call("child_doc_ok", "read_project_document_revision", {
                documentId: "doc_a",
                revisionId: "rev_1",
              });
            }
            return message("child_doc_done", "document terminé");
          }
          if (role === "child" && phase === "git") {
            fenceCalls += 1;
            if (fenceCalls === 1) {
              return call("child_git_bad", "read_git_file", {
                repositoryId: "repo_ok",
                path: "secret.ts",
                ref: "main",
              });
            }
            return message("child_git_done", "git refusé");
          }
          if (role === "child") {
            childCalls += 1;
            if (childCalls === 1) {
              childWaiting = true;
              childEntered();
              await childHold;
              childWaiting = false;
              return call("resp_child_tool", "read_git_file", {
                repositoryId: "repo_ok",
                path: "notes/a.txt",
                ref: "main",
              });
            }
            return message("resp_child_final", "constat: extrait salle A");
          }
          parentCalls += 1;
          if (parentCalls === 1) {
            return call("resp_parent_launch", "lancer_mission_lecture", {
              objective: "Lire la note",
              expectedResult: "Un constat sourcé",
              scope: "git_read",
              allowedRefs: ["repo_ok:notes/a.txt"],
              proposedModelId: "",
              proposedEffort: "",
            });
          }
          if (parentCalls === 2) {
            overlap = childWaiting;
            overlapInFlight = currentCognitiveResourceGuard()?.inFlight ?? 0;
            releaseChild();
            return call("resp_parent_recover", "recuperer_mission_lecture", { missionId });
          }
          recoverBody = body;
          if (parentCalls === 3) {
            return call("resp_parent_recover_again", "recuperer_mission_lecture", { missionId });
          }
          return message("resp_parent_final", "je consolide le constat");
        }) as typeof fetch;

        await ensureFrontierOpenAIClientInstalled({
          forceReinstall: true,
          fetch: transport,
          maxRetries: 0,
        });
        const { Agent, run, setDefaultOpenAIClient } = await import("@openai/agents");
        const OpenAI = (await import("openai")).default;
        setDefaultOpenAIClient(
          new OpenAI({
            apiKey: TEST_KEY,
            fetch: createFrontierAwareFetch(transport),
            maxRetries: 0,
          }) as never,
        );
        const parent = new Agent({
          name: "Nora",
          instructions: "Tu peux lancer une mission de lecture, puis la récupérer.",
          model: MODEL,
          tools: missionTools,
        });
        const result = await run(parent, "question", { maxTurns: 6 });
        expect(overlap).toBe(true);
        expect(overlapInFlight).toBeGreaterThanOrEqual(1);
        expect(reads).toBe(1);
        expect(recoverBody).toContain("constat: extrait salle A");
        expect(String(result.finalOutput)).toContain("je consolide");
        phase = "document";
        fenceCalls = 0;
        const documents = openMissionTurn("turn-doc");
        const documentLaunch = launchPreparedSpecialist({
          turn: documents,
          parentModelId: MODEL,
          parentEffort: "medium",
          readTools: [documentTool],
          mission: {
            objective: "Lire la révision",
            expectedResult: "Constat",
            scope: "documents",
            allowedRefs: ["doc_a@rev_1"],
            proposedModelId: "",
            proposedEffort: "",
          },
        });
        if (!documentLaunch.ok) throw new Error(documentLaunch.reason);
        await recoverSpecialistMission(documents, documentLaunch.missionId);
        expect(documentReads).toBe(1);
        phase = "git";
        fenceCalls = 0;
        const gitTurn = openMissionTurn("turn-git-fence");
        const gitLaunch = launchPreparedSpecialist({
          turn: gitTurn,
          parentModelId: MODEL,
          parentEffort: "medium",
          readTools: [readGitFile],
          mission: {
            objective: "Lire le fichier",
            expectedResult: "Constat",
            scope: "git_read",
            allowedRefs: ["repo_ok:notes/a.txt"],
            proposedModelId: "",
            proposedEffort: "",
          },
        });
        if (!gitLaunch.ok) throw new Error(gitLaunch.reason);
        await recoverSpecialistMission(gitTurn, gitLaunch.missionId);
        expect(reads).toBe(1);
        await closeTurnMissions(documents);
        await closeTurnMissions(gitTurn);
        await closeTurnMissions(turn);
        expect(missionRegisterSizeForTests()).toBe(0);
      } finally {
        Object.assign(process.env, prev);
      }
    });
  });
});
