import { describe, expect, it } from "vitest";
import { qualifyFromStudioFeed } from "../../src/domains/proofs/studio-qualification";

const feed = {
  contractFingerprint: "fp-shared",
  acceptanceCriteria: ["fonction add"],
  handoffStatus: "RECEIVED",
  reportMarkdown: "# Rapport\nfonction add",
  manifest: {
    filesCreated: ["src/add.ts"],
    filesObserved: ["src/add.ts"],
    testsDeclared: ["add"],
    testsCaptured: ["add"],
    gaps: [],
  },
  criterionEvidence: { "fonction add": { refs: ["src/add.ts"], verified: true } },
  terminalStatus: "finished",
  dossierVersion: 2,
  workSha: "abc",
  handoffSha: "def",
  contentAuthorized: true,
};

describe("shared Studio qualification feed", () => {
  it("gives the same verdict to two callers of the same feed", () => {
    const explicit = qualifyFromStudioFeed(feed);
    const collected = qualifyFromStudioFeed(feed);
    expect(explicit.qualification.verdict).toBe(collected.qualification.verdict);
    expect(explicit.qualification.conformityProven).toBe(true);
    expect(explicit.snapshotRef).toBe(collected.snapshotRef);
  });

  it("does not use the report when current access is refused", () => {
    const refused = qualifyFromStudioFeed({ ...feed, contentAuthorized: false });
    expect(refused.qualification.conformityProven).toBe(false);
    expect(refused.qualification.verdict).toBe("INDETERMINATE");
    expect(refused.qualification.limits.join("\n")).toMatch(/CONTENT_RESTRICTED_CURRENT_ACCESS/);
    expect(refused.qualification.rubrics.find((item) => item.key === "resume")?.content).toBe(
      "Rapport manquant",
    );
  });
});
