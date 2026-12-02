/**
 * Initial Travail qualification can discover public pages and return UNKNOWN
 * before the conductor. The continuation added in af66e19d lived only in runSegment.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";
import type { NoraGenerateInput, NoraGenerateResult } from "@/domains/conversation/nora-adapter";
import { effectIntents } from "@/domains/conversation/semantic-qualification";

const openOrResumeCognitiveWork = vi.fn();
const heartbeatCognitiveWork = vi.fn();
const checkpointCognitiveWork = vi.fn();
const releaseCognitiveWorkLease = vi.fn();
const listCognitiveWorksForPreparation = vi.fn();
const getCognitiveWork = vi.fn();

vi.mock("@/domains/conversation/cognitive-work", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/domains/conversation/cognitive-work")>();
  return {
    ...actual,
    openOrResumeCognitiveWork: (...args: unknown[]) => openOrResumeCognitiveWork(...args),
    heartbeatCognitiveWork: (...args: unknown[]) => heartbeatCognitiveWork(...args),
    checkpointCognitiveWork: (...args: unknown[]) => checkpointCognitiveWork(...args),
    releaseCognitiveWorkLease: (...args: unknown[]) => releaseCognitiveWorkLease(...args),
    listCognitiveWorksForPreparation: (...args: unknown[]) =>
      listCognitiveWorksForPreparation(...args),
    getCognitiveWork: (...args: unknown[]) => getCognitiveWork(...args),
  };
});

const DISCOVERED_URL = "https://example.invalid/scripted-doc";

function discoveredReply(): NoraGenerateResult {
  return {
    content: "Réponse structurée indisponible — acquis observés uniquement.",
    status: "UNKNOWN",
    generationId: "gen_probe",
    mode: "deterministic-fixture",
    modelRequested: "gpt-6.1-terra",
    modelApplied: null,
    effortRequested: "medium",
    effortApplied: null,
    attempts: [],
    toolCallsObserved: 1,
    d4CharsReturned: 0,
    observedToolSources: [
      {
        kind: "WEB",
        ref: DISCOVERED_URL,
        title: "PostgreSQL versioning",
        coverage: "DISCOVERED",
        notes: "public_web_search excerpt:URL discovered from isolated web search output",
      },
    ],
    qualification: {
      schemaVersion: "ml4c-sem-qual-v1",
      status: "UNAVAILABLE",
      goal: "Dates de fin de support PostgreSQL",
      projectIntention: "",
      desiredOutcome: "",
      initialScope: "",
      proposedProjectName: "",
      intents: [
        {
          id: "effet-ambigu",
          capabilityId: "d4.create_document",
          mode: "REQUEST_EFFECT",
          summary: "Ne doit pas s'exécuter depuis une qualification indisponible.",
          parameters: {},
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
      clarifications: [],
      replyDraft: "La page est repérée et n'a pas été lue.",
      cognitiveWorkRelation: "CONTINUE",
      proposedCognitiveWorkId: "cgw_unrelated",
      workDisposition: "SUSPEND",
      investigationSufficiency: "INSUFFICIENT",
      cognitiveProfileHint: "investigation",
    },
  } as unknown as NoraGenerateResult;
}

describe("initial public-web qualification continuity", () => {
  const prev: Record<string, string | undefined> = {};

  beforeEach(() => {
    vi.clearAllMocks();
    for (const key of [
      "STUDIO_LANE",
      "SFIA_COG_PROFILE_TYPE",
      "SFIA_COGNITIVE_ADMISSION_MODE",
      "SFIA_COG_PROVISIONAL_POLICY",
      "SFIA_WEB_SEARCH_ENABLED",
      "SFIA_WEB_SEARCH_LIVE",
    ]) {
      prev[key] = process.env[key];
    }
    process.env.STUDIO_LANE = "DEV";
    process.env.SFIA_COG_PROFILE_TYPE = "TEST_BOUNDARY";
    process.env.SFIA_COGNITIVE_ADMISSION_MODE = "operational";
    process.env.SFIA_COG_PROVISIONAL_POLICY = "v0.2";
    process.env.SFIA_WEB_SEARCH_ENABLED = "1";
    process.env.SFIA_WEB_SEARCH_LIVE = "0";

    const unrelated = {
      id: "cgw_unrelated",
      ownerPilotId: "pilot",
      preparationId: "prep",
      projectId: "proj_other",
      conversationId: "conv_other",
      status: "OPEN" as const,
      revision: 4,
      ownerToken: "other-token",
      leaseUntil: new Date(Date.now() + 60_000),
      objective: "Travail non concerné",
      expectedOutcome: "",
      state: createEmptyInvestigation("Travail non concerné"),
      resources: { segmentCalls: 2 },
      production: { kind: "NONE" as const, status: "IDLE" as const, parts: [] },
      interruptCause: "AWAIT_PILOT",
    };
    listCognitiveWorksForPreparation.mockResolvedValue([unrelated]);
    getCognitiveWork.mockResolvedValue(unrelated);
    heartbeatCognitiveWork.mockResolvedValue(true);
    releaseCognitiveWorkLease.mockResolvedValue(undefined);

    const works = new Map<string, Record<string, unknown>>();
    openOrResumeCognitiveWork.mockImplementation(async (args: {
      workId?: string | null;
      forceNew?: boolean;
    }) => {
      const id = args.forceNew ? "cgw_recovered" : args.workId || "cgw_recovered";
      const work = {
        id,
        ownerPilotId: "pilot",
        preparationId: "prep",
        projectId: "proj_31db2993-dbff-47fb-9f8e-0dc02ac64035",
        conversationId: "conv_test",
        status: "RUNNING" as const,
        revision: 1,
        ownerToken: "tok",
        leaseUntil: new Date(Date.now() + 60_000),
        objective: "Dates de fin de support PostgreSQL",
        expectedOutcome: "",
        state: createEmptyInvestigation("Dates de fin de support PostgreSQL"),
        resources: { segmentCalls: 0 },
        production: { kind: "NONE" as const, status: "IDLE" as const, parts: [] },
        interruptCause: null,
      };
      works.set(id, work);
      return { work, resumed: false, ownerToken: "tok" };
    });
    checkpointCognitiveWork.mockImplementation(async (input: {
      workId: string;
      expectedRevision: number;
      state: unknown;
      resources: unknown;
      status?: string;
      interruptCause?: string | null;
    }) => {
      const current = works.get(input.workId);
      const next = {
        ...current,
        revision: input.expectedRevision + 1,
        state: input.state,
        resources: input.resources,
        status: input.status ?? "RUNNING",
        interruptCause: input.interruptCause ?? null,
      };
      works.set(input.workId, next);
      return next;
    });
  });

  afterEach(() => {
    for (const [key, value] of Object.entries(prev)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });

  async function run(generate: (input: NoraGenerateInput) => Promise<NoraGenerateResult>) {
    const { runNoraCognitiveTurn } = await import(
      "@/domains/conversation/run-nora-cognitive-turn"
    );
    return runNoraCognitiveTurn({
      pilotId: "pilot",
      preparationId: "prep",
      projectId: "proj_31db2993-dbff-47fb-9f8e-0dc02ac64035",
      conversationId: "conv_test",
      turnCommandId: "tcmd_test",
      userText:
        "Recherche les versions actuellement maintenues de PostgreSQL et présente-moi leurs dates de fin de support, avec tes sources.",
      contextSnippets: [],
      knowledgeSnippets: [],
      pilotageSnippets: [],
      generateReply: generate,
      toolScope: {
        pilotId: "pilot",
        preparationId: "prep",
        operationId: "op_test",
        projectId: "proj_31db2993-dbff-47fb-9f8e-0dc02ac64035",
      },
    });
  }

  it("reads an attested discovered page after the initial unavailable qualification", async () => {
    const calls: NoraGenerateInput[] = [];
    const result = await run(async (input) => {
      calls.push(input);
      if (calls.length === 1) return discoveredReply();
      expect(input.attestedPublicWebUrls).toContain(DISCOVERED_URL);
      const { buildPublicWebFrontierTools } = await import(
        "@/domains/conversation/public-web-search-frontier"
      );
      const tools = await buildPublicWebFrontierTools({
        budget: { remainingCalls: 2, remainingChars: 4000 },
        attestedDiscoveredUrls: input.attestedPublicWebUrls,
      });
      const open = tools.find((tool) => tool.name === "public_web_open_page");
      const opened = await (
        open as unknown as {
          invoke: (
            context: unknown,
            raw: string,
          ) => Promise<{ status: string; excerpt?: string; limits?: string[] }>;
        }
      ).invoke(undefined, JSON.stringify({ url: DISCOVERED_URL }));
      expect(opened.status).toBe("AVAILABLE");
      expect(opened.excerpt).toMatch(/FAKE excerpt, not a LIVE fetch/);
      return {
        content: `PostgreSQL 17 est maintenu. Source lue : ${DISCOVERED_URL}. ${opened.excerpt}`,
        status: "COMPLETE",
        generationId: "gen_read",
        mode: "deterministic-fixture",
        modelRequested: "gpt-6.1-terra",
        modelApplied: null,
        effortRequested: "medium",
        effortApplied: null,
        attempts: [],
        toolCallsObserved: 1,
        d4CharsReturned: 0,
        observedToolSources: [
          {
            kind: "WEB",
            ref: DISCOVERED_URL,
            title: "PostgreSQL versioning",
            coverage: "CONSULTED",
            notes: `public_web_open_page excerpt:${opened.excerpt}`,
          },
        ],
        qualification: {
          schemaVersion: "ml4c-sem-qual-v1",
          status: "QUALIFIED",
          goal: "Dates de fin de support PostgreSQL",
          projectIntention: "",
          desiredOutcome: "Versions maintenues et dates de support",
          initialScope: "",
          proposedProjectName: "",
          intents: [
            {
              id: "recherche",
              capabilityId: "d3.converse",
              mode: "EXPLORE",
              summary: "Restituer les dates lues.",
              parameters: {},
              constraints: [],
              dependsOn: [],
              sourceEvidence: [],
            },
          ],
          clarifications: [],
          replyDraft: `PostgreSQL 17 est maintenu. Source lue : ${DISCOVERED_URL}.`,
          workDisposition: "COMPLETE",
          investigationSufficiency: "SUFFICIENT",
        },
      } as unknown as NoraGenerateResult;
    });

    expect(calls).toHaveLength(2);
    expect(calls[0]?.toolScope?.operationId).toBe("op_test");
    expect(result.conductor?.segmentsRun).toBe(2);
    expect(result.conductor?.workId).toBe("cgw_recovered");
    expect(result.conductor?.workId).not.toBe("cgw_unrelated");
    expect(result.status).toBe("COMPLETE");
    expect(result.content).toMatch(/FAKE excerpt, not a LIVE fetch/);
    expect(result.content).toContain(DISCOVERED_URL);
    expect(result.qualification?.status).toBe("QUALIFIED");
    expect(effectIntents(result.qualification!)).toHaveLength(0);
    expect(effectIntents(discoveredReply().qualification!)).toHaveLength(0);
    const opened = openOrResumeCognitiveWork.mock.calls.map(
      (call) => call[0] as { workId?: string | null; forceNew?: boolean },
    );
    expect(opened.every((call) => call.forceNew === true)).toBe(true);
    expect(opened.some((call) => call.workId === "cgw_unrelated")).toBe(false);
    const checkpointIds = checkpointCognitiveWork.mock.calls.map(
      (call) => (call[0] as { workId: string }).workId,
    );
    expect(checkpointIds.every((id) => id === "cgw_recovered")).toBe(true);
  });

  it("still stops an unavailable qualification that discovered nothing", async () => {
    const calls: NoraGenerateInput[] = [];
    const empty = discoveredReply();
    empty.observedToolSources = [];
    empty.qualification = { ...empty.qualification, goal: "" };
    const result = await run(async (input) => {
      calls.push(input);
      return empty;
    });
    expect(calls).toHaveLength(1);
    expect(result.conductor?.segmentsRun).toBe(0);
    expect(result.conductor?.workId).toBe("");
    expect(openOrResumeCognitiveWork).not.toHaveBeenCalled();
  });

  it("reads attested pages after a provider error left the qualification goal empty", async () => {
    const calls: NoraGenerateInput[] = [];
    const crashed = discoveredReply();
    crashed.qualification = {
      ...crashed.qualification,
      goal: "",
      clarifications: ["PROVIDER_ERROR"],
      intents: [],
    };
    const result = await run(async (input) => {
      calls.push(input);
      if (calls.length === 1) return crashed;
      expect(input.attestedPublicWebUrls).toContain(DISCOVERED_URL);
      const { buildPublicWebFrontierTools } = await import(
        "@/domains/conversation/public-web-search-frontier"
      );
      const tools = await buildPublicWebFrontierTools({
        budget: { remainingCalls: 2, remainingChars: 4000 },
        attestedDiscoveredUrls: input.attestedPublicWebUrls,
      });
      const open = tools.find((tool) => tool.name === "public_web_open_page");
      const opened = await (
        open as unknown as {
          invoke: (
            context: unknown,
            raw: string,
          ) => Promise<{ status: string; excerpt?: string }>;
        }
      ).invoke(undefined, JSON.stringify({ url: DISCOVERED_URL }));
      expect(opened.status).toBe("AVAILABLE");
      return {
        ...discoveredReply(),
        status: "COMPLETE",
        content: `La directive s'applique depuis le 28 décembre 2024. ${opened.excerpt}`,
        qualification: {
          ...discoveredReply().qualification,
          status: "QUALIFIED",
          goal: "Obligation USB-C",
          workDisposition: "COMPLETE",
          investigationSufficiency: "SUFFICIENT",
          intents: [],
        },
      } as unknown as NoraGenerateResult;
    });
    expect(calls).toHaveLength(2);
    expect(result.conductor?.segmentsRun).toBe(2);
    expect(result.status).toBe("COMPLETE");
    expect(result.content).toMatch(/FAKE excerpt, not a LIVE fetch/);
    expect(result.qualification?.status).toBe("QUALIFIED");
    expect(effectIntents(crashed.qualification!)).toHaveLength(0);
  });

  it("still stops a provider failure", async () => {
    const calls: NoraGenerateInput[] = [];
    const failed = discoveredReply();
    failed.status = "FAILED";
    const result = await run(async (input) => {
      calls.push(input);
      return failed;
    });
    expect(calls).toHaveLength(1);
    expect(result.conductor?.segmentsRun).toBe(0);
    expect(openOrResumeCognitiveWork).not.toHaveBeenCalled();
  });

  it("does not loop when the continuation still does not read", async () => {
    const calls: NoraGenerateInput[] = [];
    const result = await run(async (input) => {
      calls.push(input);
      return discoveredReply();
    });
    expect(calls.length).toBeLessThanOrEqual(2);
    expect(calls.length).toBe(2);
    expect(result.conductor?.segmentsRun).toBe(2);
    expect(result.status).not.toBe("COMPLETE");
  });

  it("keeps a valid initial qualification on the normal conductor path", async () => {
    const calls: NoraGenerateInput[] = [];
    const qualified = discoveredReply();
    qualified.status = "COMPLETE";
    qualified.qualification = {
      ...qualified.qualification,
      status: "QUALIFIED",
      workDisposition: "COMPLETE",
      investigationSufficiency: "SUFFICIENT",
      intents: [],
      cognitiveWorkRelation: "INDEPENDENT",
      proposedCognitiveWorkId: undefined,
    };
    qualified.observedToolSources = [
      {
        kind: "WEB",
        ref: DISCOVERED_URL,
        title: "PostgreSQL versioning",
        coverage: "CONSULTED",
        notes: "public_web_open_page excerpt:already read",
      },
    ];
    qualified.content = "Réponse déjà sourcée.";
    const result = await run(async (input) => {
      calls.push(input);
      return qualified;
    });
    expect(calls).toHaveLength(1);
    expect(result.status).toBe("COMPLETE");
    expect(result.content).toContain("Réponse déjà sourcée");
    expect(result.conductor?.workId).not.toBe("cgw_unrelated");
  });
});
