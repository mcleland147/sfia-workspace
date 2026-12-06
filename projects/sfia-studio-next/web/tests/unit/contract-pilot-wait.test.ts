import { describe, expect, it } from "vitest";
import {
  technicalSaveInterruptCause,
  technicalSaveStatus,
} from "@/domains/conversation/investigation-persistence";
import { lostPilotWait } from "@/domains/execution/contract-pilot-wait";
import { formatInvestigationContinuationContext } from "@/domains/conversation/investigation-continuation";
import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";

describe("technical save keeps the cause captured before claim", () => {
  it("drops the cause only when the durable work is complete", () => {
    expect(technicalSaveInterruptCause("COMPLETE", "AWAIT_PILOT")).toBeNull();
    expect(technicalSaveInterruptCause("OPEN", "AWAIT_PILOT")).toBe("AWAIT_PILOT");
    expect(technicalSaveInterruptCause("OPEN", "CONTINUE")).toBe("CONTINUE");
    expect(technicalSaveInterruptCause("OPEN", null)).toBeNull();
    expect(technicalSaveInterruptCause("SUSPENDED", "PROCESS_OR_LEASE_INTERRUPT")).toBe(
      "PROCESS_OR_LEASE_INTERRUPT",
    );
    expect(technicalSaveInterruptCause("FAILED", "BUDGET")).toBe("BUDGET");
    expect(technicalSaveStatus("SUSPENDED")).toBe("SUSPENDED");
    expect(technicalSaveStatus("ABANDONED")).toBe("ABANDONED");
    expect(technicalSaveStatus("COMPLETE")).toBe("COMPLETE");
    expect(technicalSaveStatus("RUNNING")).toBe("OPEN");
  });

  it("treats only an open null or CONTINUE as a lost pilot wait", () => {
    expect(lostPilotWait("OPEN", null)).toBe(true);
    expect(lostPilotWait("OPEN", "CONTINUE")).toBe(true);
    expect(lostPilotWait("OPEN", "AWAIT_PILOT")).toBe(false);
    expect(lostPilotWait("SUSPENDED", null)).toBe(false);
    expect(lostPilotWait("COMPLETE", null)).toBe(false);
    expect(lostPilotWait("RUNNING", null)).toBe(false);
  });

  it("shows the stable question id to the next segment", () => {
    const state = createEmptyInvestigation("préparer");
    state.desiredOutcome = "un contrat";
    state.questions = [
      {
        id: "target-repository",
        text: "Quel dépôt ?",
        status: "OPEN",
        importance: "DETERMINANT",
      },
    ];
    const block = formatInvestigationContinuationContext(state);
    expect(block).toContain("id=target-repository");
    expect(block).toContain("Quel dépôt ?");
  });
});
