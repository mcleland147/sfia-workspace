import { describe, expect, it } from "vitest";
import {
  publicationBranchFromCorrelationKey,
  resolvePublicationBranchName,
} from "@/domains/execution/fingerprint";
describe("preparePublication branch selection contract", () => {
  it("uses explicit Pilote branch without correlation substitution", () => {
    const corr = "pub:mission:turn-8ca19672-e702-489c-b6b8-dd03ed3a5049";
    const mandated = "sfia/pub-r12-recette-20261122";
    const out = resolvePublicationBranchName({
      correlationKey: corr,
      targetBranch: "main",
      publicationBranch: mandated,
    });
    expect(out.ok).toBe(true);
    if (out.ok) {
      expect(out.publicationBranch).toBe(mandated);
      expect(out.publicationBranch).not.toBe(publicationBranchFromCorrelationKey(corr));
    }
  });

  it("auto-generates from correlationKey when no explicit head is named", () => {
    const corr = "pub:mission:turn-demo";
    const out = resolvePublicationBranchName({
      correlationKey: corr,
      targetBranch: "main",
      publicationBranch: null,
    });
    expect(out.ok).toBe(true);
    if (out.ok) {
      expect(out.publicationBranch).toBe(publicationBranchFromCorrelationKey(corr));
      expect(out.publicationBranch.startsWith("sfia/pub-")).toBe(true);
    }
  });

  it("refuses explicit branch identical to base", () => {
    const out = resolvePublicationBranchName({
      correlationKey: "pub:mission:x",
      targetBranch: "main",
      publicationBranch: "main",
    });
    expect(out.ok).toBe(false);
    if (!out.ok) expect(out.reason).toBe("SAME_AS_BASE");
  });

  it("allows head equal to base for direct publish", () => {
    const out = resolvePublicationBranchName({
      correlationKey: "pub:mission:x",
      targetBranch: "docs/atlas-documentation",
      publicationBranch: "docs/atlas-documentation",
      allowHeadEqualsTarget: true,
    });
    expect(out).toEqual({ ok: true, publicationBranch: "docs/atlas-documentation" });
  });

  it("uses the qualified branch and not the correlation hash", () => {
    const corr = "pub:mission:turn-8ca19672-e702-489c-b6b8-dd03ed3a5049";
    const out = resolvePublicationBranchName({
      correlationKey: corr,
      targetBranch: "main",
      publicationBranch: "sfia/pub-r12-recette-20261122",
    });
    expect(out).toEqual({ ok: true, publicationBranch: "sfia/pub-r12-recette-20261122" });
    expect(publicationBranchFromCorrelationKey(corr)).toBe("sfia/pub-91996c24991c351b");
  });
});
