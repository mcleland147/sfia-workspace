import { describe, expect, it } from "vitest";
import {
  admitSpecialistResource,
  fenceSpecialistTools,
  READ_ONLY_SPECIALIST_TOOL,
} from "@/domains/conversation/cognitive-delegation";

describe("read-only specialist admission", () => {
  const parent = { modelId: "gpt-6-luna", effort: "medium" };

  it("inherits the parent resource when no proposal is made", () => {
    const admitted = admitSpecialistResource({ modelId: "", effort: "" }, parent);
    expect(admitted).toEqual({ ok: true, modelId: "gpt-6-luna", effort: "medium" });
  });

  it("admits a distinct catalog resource", () => {
    const admitted = admitSpecialistResource(
      { modelId: "gpt-6.1-terra", effort: "medium" },
      parent,
    );
    expect(admitted).toEqual({ ok: true, modelId: "gpt-6.1-terra", effort: "medium" });
  });

  it("refuses an unknown model before any emission", () => {
    expect(admitSpecialistResource({ modelId: "gpt-nope", effort: "medium" }, parent)).toEqual({
      ok: false,
      reason: "RESOURCE_NOT_ADMITTED",
    });
  });

  it("keeps only the read tools of the requested scope and fences other documents", async () => {
    const calls: string[] = [];
    const fenced = fenceSpecialistTools(
      [
        { name: "public_web_search", execute: async () => "web" },
        { name: "read_project_document_revision", execute: async (input: unknown) => {
          calls.push(String((input as { documentId?: string }).documentId));
          return "read";
        } },
        { name: "read_git_file", execute: async () => "git" },
      ],
      "documents",
      ["doc_allowed"],
    );
    expect(fenced.map((tool) => tool.name)).toEqual(["read_project_document_revision"]);
    expect(fenced.some((tool) => tool.name === "public_web_search")).toBe(false);
    const denied = await fenced[0]!.execute?.({ documentId: "doc_other" });
    expect(denied).toMatchObject({ status: "DENIED", reason: "SPECIALIST_REF_OUT_OF_SCOPE" });
    const allowed = await fenced[0]!.execute?.({ documentId: "doc_allowed" });
    expect(allowed).toBe("read");
    expect(calls).toEqual(["doc_allowed"]);
    expect(READ_ONLY_SPECIALIST_TOOL).toBe("consulter_specialiste_lecture");
  });
});
