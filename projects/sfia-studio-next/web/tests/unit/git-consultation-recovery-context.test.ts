import { describe, expect, it } from "vitest";
import {
  admitConsultationExtension,
  evaluateConsultationExtensionAdmission,
  noteConsultationBoundary,
} from "@/domains/conversation/consultation-budget";
import {
  createSharedToolBudget,
  OPERATIONAL_CONSULTATION_CAPACITY,
} from "@/domains/conversation/cognitive-policy";
import {
  gitConsultationBudgetDenied,
  gitFileConsultationFingerprint,
  gitFileConsultationSourceRef,
} from "@/domains/conversation/git-read-tools";

describe("git consultation recovery context", () => {
  const boundary = () => {
    const budget = createSharedToolBudget({
      maxProviderCalls: 8,
      maxD4ToolCalls: OPERATIONAL_CONSULTATION_CAPACITY.maxD4ToolCalls,
      maxGitToolCalls: 12,
      wallClockMs: 600_000,
      maxD4CharsReturned: OPERATIONAL_CONSULTATION_CAPACITY.maxD4CharsReturned,
    });
    const sourceRef = gitFileConsultationSourceRef("repo_1", "src/a.ts", "main");
    const fingerprint = gitFileConsultationFingerprint("f".repeat(40));
    noteConsultationBoundary(budget, { sourceRef, fingerprint, nextOffset: 8 });
    budget.remainingChars = 0;
    return { budget, sourceRef, fingerprint };
  };

  it("marks recovery admissible for an open main path with extension exposed", () => {
    const { budget, sourceRef, fingerprint } = boundary();
    const denied = gitConsultationBudgetDenied({
      budget,
      sourceRef,
      fingerprint,
      nextCharOffset: 8,
      remainingGitCalls: 3,
      turnAborted: false,
      consultationExtensionExposed: true,
    });
    expect(denied.recoverable).toBe(true);
    expect(denied.suggestedExtensionChars).not.toBeNull();
    const admission = evaluateConsultationExtensionAdmission(
      budget,
      {
        chars: Number(denied.suggestedExtensionChars),
        sourceRef,
        offset: 8,
        fingerprint,
      },
      { aborted: false },
    );
    expect(admission.admissible).toBe(true);
    expect(
      admitConsultationExtension(budget, {
        chars: Number(denied.suggestedExtensionChars),
        sourceRef,
        offset: 8,
        fingerprint,
      }).admitted,
    ).toBe(true);
  });

  it("refuses recovery when turn authority is closed", () => {
    const { budget, sourceRef, fingerprint } = boundary();
    const denied = gitConsultationBudgetDenied({
      budget,
      sourceRef,
      fingerprint,
      nextCharOffset: 8,
      remainingGitCalls: 3,
      turnAborted: true,
      consultationExtensionExposed: true,
    });
    expect(denied.recoverable).toBe(false);
    expect(denied.suggestedExtensionChars).toBeNull();
    expect(String(denied.recoveryAction)).toContain("TURN_AUTHORITY_CLOSED");
  });

  it("does not promise extension on a path where the tool is not exposed", () => {
    const { budget, sourceRef, fingerprint } = boundary();
    const denied = gitConsultationBudgetDenied({
      budget,
      sourceRef,
      fingerprint,
      nextCharOffset: 8,
      remainingGitCalls: 3,
      turnAborted: false,
      consultationExtensionExposed: false,
    });
    expect(denied.recoverable).toBe(false);
    expect(denied.suggestedExtensionChars).toBeNull();
    expect(denied.extensionRefusalReason).toBe("EXTENSION_TOOL_NOT_EXPOSED");
  });

  it("distinguishes exhausted Git calls from a char budget denial", () => {
    const { budget, sourceRef, fingerprint } = boundary();
    const denied = gitConsultationBudgetDenied({
      budget,
      sourceRef,
      fingerprint,
      nextCharOffset: 8,
      remainingGitCalls: 0,
      consultationExtensionExposed: true,
    });
    expect(denied.recoverable).toBe(false);
    expect(String(denied.recoveryAction)).toContain("GIT_TOOL_BUDGET_EXHAUSTED");
  });
});