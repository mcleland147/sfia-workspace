/**
 * Structural admission of a human act.
 * Nora's posture is checked. The pilot sentence is not.
 */
import { describe, expect, it } from "vitest";
import {
  assessHumanAct,
  humanActRequired,
  operationAlwaysNeedsExplicitGesture,
} from "@/domains/pilotage/human-act-admission";

function admit(operation: string, posture: string, extra: Record<string, string> = {}) {
  return assessHumanAct({
    operation,
    messageId: "msg_1",
    intentId: "decide",
    currentReferentVersion: extra.current,
    humanAct: {
      posture,
      referentVersion: extra.wanted,
    },
  });
}

describe("human act admission", () => {
  it("admits an established decision without an excerpt", () => {
    const result = admit("RECORD_DECISION", "ESTABLISHED");
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.anchor.messageId).toBe("msg_1");
      expect("fragments" in result.anchor).toBe(false);
    }
  });

  it("refuses a missing act", () => {
    expect(
      assessHumanAct({
        operation: "RECORD_DECISION",
        humanAct: null,
        messageId: "msg_1",
        intentId: "decide",
      }).ok,
    ).toBe(false);
  });

  it("refuses hypothesis, question, reported and conditional postures", () => {
    for (const posture of ["HYPOTHESIS", "QUESTION", "REPORTED", "CONDITIONAL"]) {
      const result = admit("RECORD_DECISION", posture);
      expect(result.ok).toBe(false);
    }
  });

  it("asks for clarification when the posture is ambiguous", () => {
    const result = admit("RECORD_DECISION", "AMBIGUOUS");
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reasonCode).toBe("HUMAN_ACT_AMBIGUOUS");
  });

  it("refuses a referent whose presented version is no longer current", () => {
    const result = admit("RECORD_DECISION", "ESTABLISHED", { wanted: "v1", current: "v2" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reasonCode).toBe("HUMAN_ACT_REFERENT_STALE");
  });

  it("admits an explicit withdrawal and does not invert a rejection into approval", () => {
    expect(admit("REVOKE_DECISION", "REJECTION").ok).toBe(true);
    const inverted = admit("RECORD_DECISION", "REJECTION");
    expect(inverted.ok).toBe(false);
    if (!inverted.ok) expect(inverted.reasonCode).toBe("HUMAN_ACT_REJECTION");
  });

  it("does not require an anchor for a trajectory proposal", () => {
    expect(humanActRequired("PROPOSE_TRAJECTORY")).toBe(false);
    expect(humanActRequired("RECORD_DECISION")).toBe(true);
    expect(humanActRequired("RETAIN_TRAJECTORY")).toBe(true);
  });

  it("keeps the referent Studio resolved", () => {
    const admitted = assessHumanAct({
      operation: "RETAIN_TRAJECTORY",
      humanAct: { posture: "ESTABLISHED", referentId: "nora-copy" },
      messageId: "msg_1",
      intentId: "retain",
      verifiedReferent: { id: "trj_studio", version: "PROPOSED@1", kind: "trajectory" },
    });
    expect(admitted.ok).toBe(true);
    if (admitted.ok) {
      expect(admitted.anchor.referentId).toBe("trj_studio");
      expect(admitted.anchor.referentVersion).toBe("PROPOSED@1");
      expect(admitted.anchor.referentKind).toBe("trajectory");
      expect(admitted.anchorJson).not.toContain("nora-copy");
    }
  });

  it("a lift is not an ordinary conversational act", () => {
    expect(operationAlwaysNeedsExplicitGesture("LIFT_RESTRICTION")).toBe(true);
    expect(operationAlwaysNeedsExplicitGesture("RECORD_DECISION")).toBe(false);
  });
});
