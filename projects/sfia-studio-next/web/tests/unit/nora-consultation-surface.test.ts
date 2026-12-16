import { describe, expect, it } from "vitest";
import {
  consultationExtensionExposedForInvoker,
  runWithActivityObservation,
} from "@/domains/conversation/activity-purpose";
import {
  createSharedToolBudget,
  OPERATIONAL_CONSULTATION_CAPACITY,
} from "@/domains/conversation/cognitive-policy";
import {
  gitConsultationBudgetDenied,
  gitFileConsultationFingerprint,
  gitFileConsultationSourceRef,
} from "@/domains/conversation/git-read-tools";
import { noteConsultationBoundary } from "@/domains/conversation/consultation-budget";

describe("consultation extension surface wiring", () => {
  it("matches the exposed tool list, not the policy allowlist alone", () => {
    const nominal = ["read_git_file", "request_consultation_extension"];
    const finalizationOnly = ["read_git_file", "list_project_decisions"];
    expect(
      consultationExtensionExposedForInvoker({
        exposedToolNames: nominal,
        actor: "NORA",
      }),
    ).toBe(true);
    expect(
      consultationExtensionExposedForInvoker({
        exposedToolNames: finalizationOnly,
        actor: "NORA",
      }),
    ).toBe(false);
  });

  it("denies recoverable extension on finalizationOnly even when allowlist would permit it", async () => {
    const budget = createSharedToolBudget({
      maxProviderCalls: 8,
      maxD4ToolCalls: OPERATIONAL_CONSULTATION_CAPACITY.maxD4ToolCalls,
      maxGitToolCalls: 12,
      wallClockMs: 600_000,
      maxD4CharsReturned: OPERATIONAL_CONSULTATION_CAPACITY.maxD4CharsReturned,
    });
    const sourceRef = gitFileConsultationSourceRef("repo_1", "src/a.ts", "main");
    const fingerprint = gitFileConsultationFingerprint("f".repeat(40));
    noteConsultationBoundary(budget, { sourceRef, fingerprint, nextOffset: 4 });
    budget.remainingChars = 0;
    const exposed = consultationExtensionExposedForInvoker({
      exposedToolNames: ["read_git_file"],
      actor: "NORA",
    });
    const denied = gitConsultationBudgetDenied({
      budget,
      sourceRef,
      fingerprint,
      nextCharOffset: 4,
      remainingGitCalls: 2,
      consultationExtensionExposed: exposed,
    });
    expect(denied.recoverable).toBe(false);
    expect(denied.extensionRefusalReason).toBe("EXTENSION_TOOL_NOT_EXPOSED");
  });

  it("keeps extension off the delegated actor surface", async () => {
    await runWithActivityObservation(
      {
        conversationId: "conv_1",
        turnCommandId: "tcmd_1",
        ownerPilotId: "pilot_1",
        actor: "SPECIALIST",
      },
      async () => {
        const exposed = consultationExtensionExposedForInvoker({
          exposedToolNames: ["read_git_file", "request_consultation_extension"],
          actor: "SPECIALIST",
        });
        expect(exposed).toBe(false);
      },
    );
  });
});