import { describe, expect, it } from "vitest";
import {
  technicalSaveInterruptCause,
  technicalSaveStatus,
} from "@/domains/conversation/investigation-persistence";
import { lostPilotWait } from "@/domains/execution/contract-pilot-wait";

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
});
