import { describe, expect, it } from "vitest";
import {
  admitConsultationExtension,
  noteConsultationBoundary,
} from "@/domains/conversation/consultation-budget";
import {
  createSharedToolBudget,
  OPERATIONAL_CONSULTATION_CAPACITY,
} from "@/domains/conversation/cognitive-policy";
import {
  fitGitTextReturn,
  gitFileConsultationFingerprint,
  gitFileConsultationSourceRef,
  pageGitTextRead,
} from "@/domains/conversation/git-read-tools";

describe("Git consultation extension boundary", () => {
  it("keeps sourceRef within extension tool limits", () => {
    const ref = gitFileConsultationSourceRef(
      "repo_1",
      "projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx",
      "c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4",
    );
    expect(ref.length).toBeLessThanOrEqual(200);
    expect(ref.startsWith("git-file:repo_1:")).toBe(true);
  });

  it("does not collapse two long paths that share a prefix", () => {
    const revision = "c".repeat(64);
    const prefix =
      "projects/sfia-studio-next/web/src/app/(workspace)/projects/[projectId]/components/deep/nested/segment/child/branch/leaf/";
    const pathA = `${prefix}handlers/route.tsx`;
    const pathB = `${prefix}styles/tokens.css`;
    expect(`git-file:repo_1:${pathA}@${revision}`.length).toBeGreaterThan(200);
    const refA = gitFileConsultationSourceRef("repo_1", pathA, revision);
    const refB = gitFileConsultationSourceRef("repo_1", pathB, revision);
    expect(refA).not.toBe(refB);
    expect(refA).toMatch(/^git-file:repo_1:[a-f0-9]{40}$/);
    expect(refB).toMatch(/^git-file:repo_1:[a-f0-9]{40}$/);
    expect(refA.length).toBeLessThanOrEqual(200);
    expect(refB.length).toBeLessThanOrEqual(200);
  });

  it("admits extension after a recorded Git boundary when balance is zero", () => {
    const budget = createSharedToolBudget({
      maxProviderCalls: 8,
      maxD4ToolCalls: OPERATIONAL_CONSULTATION_CAPACITY.maxD4ToolCalls,
      maxGitToolCalls: 12,
      wallClockMs: 600_000,
      maxD4CharsReturned: OPERATIONAL_CONSULTATION_CAPACITY.maxD4CharsReturned,
    });
    const sourceRef = gitFileConsultationSourceRef("repo_1", "src/a.ts", "main");
    const fingerprint = gitFileConsultationFingerprint("f".repeat(40));
    noteConsultationBoundary(budget, {
      sourceRef,
      fingerprint,
      nextOffset: 12_000,
    });
    budget.remainingChars = 0;
    const admitted = admitConsultationExtension(budget, {
      chars: 4_000,
      sourceRef,
      offset: 12_000,
      fingerprint,
    });
    expect(admitted).toMatchObject({ admitted: true, granted: 4_000 });
  });

  it("records the same offset when fitGitTextReturn cannot fit metadata in the balance", () => {
    const budget = createSharedToolBudget({
      maxProviderCalls: 8,
      maxD4ToolCalls: 50,
      maxGitToolCalls: 50,
      wallClockMs: 600_000,
      maxD4CharsReturned: 2_000,
    });
    budget.remainingChars = 90;
    const content = "z".repeat(400);
    const page = pageGitTextRead({
      content,
      charOffset: 0,
      remainingChars: budget.remainingChars,
    });
    expect(page.ok).toBe(true);
    if (!page.ok) return;
    const fitted = fitGitTextReturn({
      remainingChars: budget.remainingChars,
      excerpt: page.excerpt,
      compose: (excerpt) => ({
        status: "AVAILABLE",
        excerpt,
        charOffset: 0,
        totalChars: content.length,
        nextCharOffset: excerpt.length < content.length ? excerpt.length : null,
        provenance: {
          blobSha: "a".repeat(40),
          commitSha: "b".repeat(40),
        },
      }),
    });
    expect(fitted.ok).toBe(false);
    const sourceRef = gitFileConsultationSourceRef("repo_x", "src/big.ts", "main");
    const fingerprint = gitFileConsultationFingerprint("a".repeat(40));
    noteConsultationBoundary(budget, { sourceRef, fingerprint, nextOffset: 0 });
    budget.remainingChars = 0;
    expect(
      admitConsultationExtension(budget, {
        chars: 2_000,
        sourceRef,
        offset: 0,
        fingerprint,
      }),
    ).toMatchObject({ admitted: true });
  });

  it("refuses extension without a prior Git boundary", () => {
    const budget = createSharedToolBudget({
      maxProviderCalls: 8,
      maxD4ToolCalls: 50,
      maxGitToolCalls: 50,
      wallClockMs: 600_000,
      maxD4CharsReturned: 300_000,
    });
    budget.remainingChars = 0;
    noteConsultationBoundary(budget, {
      sourceRef: "decision:hdec_1",
      fingerprint: "a".repeat(64),
      nextOffset: 12,
    });
    expect(
      admitConsultationExtension(budget, {
        chars: 1_000,
        sourceRef: gitFileConsultationSourceRef("repo", "p.ts", "main"),
        offset: 12,
        fingerprint: "b".repeat(40),
      }),
    ).toMatchObject({ admitted: false, reason: "SOURCE_NOT_ESTABLISHED" });
  });
});