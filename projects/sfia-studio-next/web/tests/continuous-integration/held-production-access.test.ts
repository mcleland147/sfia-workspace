import { describe, expect, it } from "vitest";
import { visibleProductionContent } from "@/components/figma/held-production-access";

const scope = { projectId: "prj_a", attemptId: "efx_a", repository: "org/repo" };
const reading = { ...scope, path: "src/app.ts", commitSha: "a".repeat(40), content: "CORPS-CI" };
const piece = {
  consultable: true,
  files: [{ path: reading.path, commitSha: reading.commitSha, currentAccess: "authorized" }],
};

describe("held production confidentiality", () => {
  it("shows the body only while project, attempt, repository, path, commit and access still match", () => {
    expect(visibleProductionContent(scope, piece, reading)).toBe("CORPS-CI");
    expect(visibleProductionContent({ ...scope, projectId: "prj_b" }, piece, reading)).toBeNull();
    expect(visibleProductionContent({ ...scope, attemptId: "efx_b" }, piece, reading)).toBeNull();
    expect(visibleProductionContent({ ...scope, repository: "org/other" }, piece, reading)).toBeNull();
    expect(visibleProductionContent(scope, piece, { ...reading, path: "src/other.ts" })).toBeNull();
    expect(visibleProductionContent(scope, piece, { ...reading, commitSha: "b".repeat(40) })).toBeNull();
    expect(visibleProductionContent(scope, {
      consultable: true,
      files: [{ ...piece.files[0]!, currentAccess: "inaccessible" }],
    }, reading)).toBeNull();
    expect(visibleProductionContent(scope, piece, null)).toBeNull();
  });

  it("does not resurrect a cleared body when the right returns", () => {
    const revoked = visibleProductionContent(scope, {
      consultable: true,
      files: [{ ...piece.files[0]!, currentAccess: "inaccessible" }],
    }, reading);
    expect(revoked).toBeNull();
    const restoredWithoutNewRead = visibleProductionContent(scope, piece, null);
    expect(restoredWithoutNewRead).toBeNull();
    expect(visibleProductionContent(scope, piece, reading)).toBe("CORPS-CI");
  });
});
