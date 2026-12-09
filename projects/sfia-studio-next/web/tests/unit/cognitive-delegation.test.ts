import { afterEach, describe, expect, it } from "vitest";
import { tool } from "@openai/agents";
import { z } from "zod";
import {
  admitSpecialistResource,
  fenceSpecialistTool,
  prepareSpecialistInvocation,
  READ_ONLY_SPECIALIST_TOOL,
  specialistToolNames,
} from "@/domains/conversation/cognitive-delegation";
import { resolveContinuityCognitivePolicy } from "@/domains/conversation/cognitive-policy";

describe("read-only specialist admission", () => {
  const parent = { modelId: "gpt-6-luna", effort: "medium" };
  const prev = {
    lane: process.env.STUDIO_LANE,
    policy: process.env.SFIA_COG_PROVISIONAL_POLICY,
    mode: process.env.SFIA_COGNITIVE_ADMISSION_MODE,
  };
  afterEach(() => {
    for (const [key, value] of Object.entries({
      STUDIO_LANE: prev.lane,
      SFIA_COG_PROVISIONAL_POLICY: prev.policy,
      SFIA_COGNITIVE_ADMISSION_MODE: prev.mode,
    })) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });

  it("inherits the parent resource when no proposal is made", () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.SFIA_COG_PROVISIONAL_POLICY = "v0.2";
    process.env.SFIA_COGNITIVE_ADMISSION_MODE = "operational";
    const admitted = admitSpecialistResource({ modelId: "", effort: "" }, parent);
    expect(admitted).toEqual({ ok: true, modelId: "gpt-6-luna", effort: "medium" });
  });

  it("admits a distinct couple that the active policy allows", () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.SFIA_COG_PROVISIONAL_POLICY = "v0.2";
    process.env.SFIA_COGNITIVE_ADMISSION_MODE = "operational";
    const admitted = admitSpecialistResource(
      { modelId: "gpt-6.1-terra", effort: "medium" },
      parent,
    );
    expect(admitted).toEqual({ ok: true, modelId: "gpt-6.1-terra", effort: "medium" });
  });

  it("refuses a known couple that the active policy does not admit", () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.SFIA_COG_PROVISIONAL_POLICY = "v0.2";
    process.env.SFIA_COGNITIVE_ADMISSION_MODE = "operational";
    expect(
      admitSpecialistResource({ modelId: "gpt-6.1-terra", effort: "high" }, parent).ok,
    ).toBe(false);
  });

  it("does not treat an empty reference list as unlimited access", () => {
    expect(specialistToolNames("documents", [])).toEqual(["search_project_resources"]);
    expect(specialistToolNames("git_read", [])).toEqual(["list_project_git_sources"]);
    expect(specialistToolNames("analysis", [])).toEqual([]);
  });

  it("fences the real SDK invoke, including git paths", async () => {
    let reads = 0;
    const reader = tool({
      name: "read_git_file",
      description: "read",
      parameters: z.object({
        repositoryId: z.string(),
        path: z.string(),
        ref: z.string(),
      }),
      execute: async () => {
        reads += 1;
        return "content";
      },
    });
    const fenced = fenceSpecialistTool(reader, ["repo_ok:src/a.ts"]);
    const denied = await fenced.invoke?.({}, JSON.stringify({
      repositoryId: "repo_ok",
      path: "src/secret.ts",
      ref: "main",
    }));
    expect(String(denied)).toContain("SPECIALIST_REF_OUT_OF_SCOPE");
    expect(reads).toBe(0);
    const allowed = await fenced.invoke?.({}, JSON.stringify({
      repositoryId: "repo_ok",
      path: "src/a.ts",
      ref: "main",
    }));
    expect(String(allowed)).toContain("content");
    expect(reads).toBe(1);
    const refFenced = fenceSpecialistTool(reader, ["repo_ok:src/a.ts@main"]);
    const wrongRef = await refFenced.invoke?.({}, JSON.stringify({
      repositoryId: "repo_ok",
      path: "src/a.ts",
      ref: "dev",
    }));
    expect(String(wrongRef)).toContain("SPECIALIST_REF_OUT_OF_SCOPE");
    expect(reads).toBe(1);
    const rightRef = await refFenced.invoke?.({}, JSON.stringify({
      repositoryId: "repo_ok",
      path: "src/a.ts",
      ref: "main",
    }));
    expect(String(rightRef)).toContain("content");
    expect(reads).toBe(2);
    const compare = tool({
      name: "compare_git_refs",
      description: "compare",
      parameters: z.object({
        repositoryId: z.string(),
        base: z.string(),
        head: z.string(),
      }),
      execute: async () => {
        reads += 1;
        return "diff";
      },
    });
    const compared = fenceSpecialistTool(compare, ["repo_ok@main"]);
    const wrongHead = await compared.invoke?.({}, JSON.stringify({
      repositoryId: "repo_ok",
      base: "main",
      head: "dev",
    }));
    expect(String(wrongHead)).toContain("SPECIALIST_REF_OUT_OF_SCOPE");
    expect(reads).toBe(2);
    const bothMain = await compared.invoke?.({}, JSON.stringify({
      repositoryId: "repo_ok",
      base: "main",
      head: "main",
    }));
    expect(String(bothMain)).toContain("diff");
    expect(reads).toBe(3);
    const listing = tool({
      name: "list_git_directory",
      description: "list",
      parameters: z.object({ repositoryId: z.string() }),
      execute: async () => {
        reads += 1;
        return "tree";
      },
    });
    const fileLimited = fenceSpecialistTool(listing, ["repo_ok:src/a.ts"]);
    const pathless = await fileLimited.invoke?.({}, JSON.stringify({ repositoryId: "repo_ok" }));
    expect(String(pathless)).toContain("SPECIALIST_REF_OUT_OF_SCOPE");
    expect(reads).toBe(3);
    const pull = tool({
      name: "read_git_pull_request",
      description: "pr",
      parameters: z.object({ repositoryId: z.string(), pullNumber: z.number() }),
      execute: async () => {
        reads += 1;
        return "pr";
      },
    });
    const commitLimited = fenceSpecialistTool(pull, ["repo_ok@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"]);
    const wholePr = await commitLimited.invoke?.(
      {},
      JSON.stringify({ repositoryId: "repo_ok", pullNumber: 12 }),
    );
    expect(String(wholePr)).toContain("SPECIALIST_REF_OUT_OF_SCOPE");
    expect(reads).toBe(3);
    expect(READ_ONLY_SPECIALIST_TOOL).toBe("consulter_specialiste_lecture");
  });

  it("prepares two missions without sharing their tool lists", () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.SFIA_COG_PROVISIONAL_POLICY = "v0.2";
    const shared = [
      { name: "search_project_resources" },
      { name: "read_project_document_revision" },
      { name: "read_git_file" },
      { name: "public_web_search" },
    ];
    const base = {
      objective: "Lire",
      expectedResult: "Constat",
      allowedRefs: [] as string[],
      proposedModelId: "",
      proposedEffort: "",
    };
    const documents = prepareSpecialistInvocation({
      mission: { ...base, scope: "documents", allowedRefs: ["doc_a"] },
      parentModelId: "gpt-6-luna",
      parentEffort: "medium",
      readTools: shared,
    });
    const git = prepareSpecialistInvocation({
      mission: {
        ...base,
        scope: "git_read",
        allowedRefs: ["repo_ok:src/a.ts"],
        proposedModelId: "gpt-6.2-sol",
      },
      parentModelId: "gpt-6-luna",
      parentEffort: "medium",
      readTools: shared,
    });
    expect(documents.ok && git.ok).toBe(true);
    if (!documents.ok || !git.ok) return;
    expect(documents.tools.map((item) => item.name)).toEqual([
      "search_project_resources",
      "read_project_document_revision",
    ]);
    expect(git.tools.map((item) => item.name)).toContain("read_git_file");
    expect(git.tools.some((item) => item.name === "public_web_search")).toBe(false);
    expect(documents.modelId).toBe("gpt-6-luna");
    expect(git.modelId).toBe("gpt-6.2-sol");
    expect(documents.tools).not.toBe(git.tools);
  });

  it("applies an admitted parent proposal on the next invocation and holds a refused one", () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.SFIA_COG_PROVISIONAL_POLICY = "v0.2";
    process.env.SFIA_COGNITIVE_ADMISSION_MODE = "operational";
    const changed = resolveContinuityCognitivePolicy({
      seed: "poursuivre",
      held: { modelId: "gpt-6-luna", effort: "medium" },
      proposal: { modelId: "gpt-6.1-terra", effort: "medium" },
    });
    expect(changed.modelRequested).toBe("gpt-6.1-terra");
    expect(changed.reasonCodes).toContain("RESOURCE_CONTINUITY_MODEL_CHANGE");
    const held = resolveContinuityCognitivePolicy({
      seed: "poursuivre",
      held: { modelId: "gpt-6-luna", effort: "medium" },
      proposal: { modelId: "gpt-6.1-terra", effort: "high" },
    });
    expect(held.modelRequested).toBe("gpt-6-luna");
    expect(held.reasonCodes.some((code) => code.startsWith("RESOURCE_REFUSED_"))).toBe(true);
  });

  it("keeps a document mission on the imposed revision", async () => {
    let reads = 0;
    const reader = tool({
      name: "read_project_document_revision",
      description: "read",
      parameters: z.object({
        documentId: z.string(),
        revisionId: z.string().nullable().optional(),
      }),
      execute: async () => {
        reads += 1;
        return "revision";
      },
    });
    const fenced = fenceSpecialistTool(reader, ["doc_a@rev_1"]);
    const wrong = await fenced.invoke?.(
      {},
      JSON.stringify({ documentId: "doc_a", revisionId: "rev_2" }),
    );
    expect(String(wrong)).toContain("SPECIALIST_REF_OUT_OF_SCOPE");
    expect(reads).toBe(0);
    const missing = await fenced.invoke?.({}, JSON.stringify({ documentId: "doc_a" }));
    expect(String(missing)).toContain("SPECIALIST_REF_OUT_OF_SCOPE");
    const right = await fenced.invoke?.(
      {},
      JSON.stringify({ documentId: "doc_a", revisionId: "rev_1" }),
    );
    expect(String(right)).toContain("revision");
    expect(reads).toBe(1);
  });
});
