import { describe, expect, it } from "vitest";
import {
  gitTargetForReference,
  isBusinessDeliverable,
  isTechnicalArtifact,
  shortSha,
  uniqueConsultedSources,
} from "@/components/figma/CanonicalBilanReading";

describe("bilan presentation", () => {
  it("keeps a review handoff out of the business inventory", () => {
    expect(isTechnicalArtifact("procura/approval-eligibility/REVIEW-HANDOFF.md")).toBe(true);
    expect(isBusinessDeliverable({
      reference: "procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md",
      source: "git",
    })).toBe(true);
    expect(isBusinessDeliverable({
      reference: "procura/approval-eligibility/REVIEW-HANDOFF.md",
      source: "git",
    })).toBe(false);
  });

  it("opens a production only at its recorded git identity", () => {
    const consulted = [{ ref: "git-file:repo_1:procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md@900750a8175a703578b1013754236b80039f26ac" }];
    expect(gitTargetForReference("procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md", consulted)?.ref).toBe("900750a8175a703578b1013754236b80039f26ac");
    expect(gitTargetForReference("autre.md", consulted)).toBeNull();
    expect(shortSha("900750a8175a703578b1013754236b80039f26ac")).toBe("900750a8175a");
  });

  it("drops a repeated display of the same consulted source", () => {
    const rows = uniqueConsultedSources([
      { ref: "document:doc_1", coverage: "CONSULTED", versionOrSha: null },
      { ref: "document:doc_1", coverage: "CONSULTED", versionOrSha: null },
      { ref: "document:doc_2", coverage: "PARTIAL", versionOrSha: "abc" },
    ]);
    expect(rows).toHaveLength(2);
  });
});
