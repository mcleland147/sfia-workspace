import { describe, expect, it } from "vitest";
import {
  contentsApiPath,
  encodeGitHubRepoPath,
  gitRefApiPath,
  mapGitHubHttpError,
} from "@/domains/integrations/github-app-auth";

describe("GitHub URL encoding", () => {
  it("encodes spaces and reserved characters in repository paths", () => {
    expect(encodeGitHubRepoPath("atlas/architecture/dossier A/v2.md")).toBe(
      "atlas/architecture/dossier%20A/v2.md",
    );
    expect(contentsApiPath("o/r", "docs/atlas/hello world.md")).toBe(
      "/repos/o/r/contents/docs/atlas/hello%20world.md",
    );
  });

  it("encodes branch names with slashes for git refs", () => {
    expect(gitRefApiPath("o/r", "heads/docs/atlas-initial-publication")).toBe(
      "/repos/o/r/git/refs/heads/docs%2Fatlas-initial-publication",
    );
  });
});

describe("mapGitHubHttpError semantics", () => {
  it("preserves HTTP 410 as expired/gone", () => {
    const err = mapGitHubHttpError(410, "gone");
    expect(err.httpStatus).toBe(410);
  });

  it("keeps ambiguous client errors as 409", () => {
    const err = mapGitHubHttpError(422, "validation");
    expect(err.httpStatus).toBe(409);
  });
});