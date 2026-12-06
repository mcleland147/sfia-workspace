/**
 * Technical anchor of a human decision.
 * An ordinary REQUEST_EFFECT does not need a second posture object.
 */
import { describe, expect, it } from "vitest";
import {
  buildExpressionAnchor,
  humanActRequired,
  operationAlwaysNeedsExplicitGesture,
} from "@/domains/pilotage/human-act-admission";

describe("human decision anchor", () => {
  it("records the message and the object Studio verified", () => {
    const result = buildExpressionAnchor({
      messageId: "msg_1",
      intentId: "retain",
      verifiedReferent: { id: "trj_studio", version: "PROPOSED@1", kind: "trajectory" },
    });
    expect(result.anchor.messageId).toBe("msg_1");
    expect(result.anchor.intentId).toBe("retain");
    expect(result.anchor.referentId).toBe("trj_studio");
    expect(result.anchor.referentVersion).toBe("PROPOSED@1");
    expect(result.anchor.referentKind).toBe("trajectory");
    expect(result.anchorJson).not.toContain("fragments");
  });

  it("does not invent a referent when Studio did not resolve one", () => {
    const result = buildExpressionAnchor({ messageId: "msg_1", intentId: "decide" });
    expect(result.anchor.referentId).toBeNull();
    expect(result.anchor.referentKind).toBeNull();
  });

  it("anchors ordinary decisions and not a trajectory proposal", () => {
    expect(humanActRequired("PROPOSE_TRAJECTORY")).toBe(false);
    expect(humanActRequired("RECORD_DECISION")).toBe(true);
    expect(humanActRequired("RETAIN_TRAJECTORY")).toBe(true);
  });

  it("a lift is not an ordinary conversational act", () => {
    expect(operationAlwaysNeedsExplicitGesture("LIFT_RESTRICTION")).toBe(true);
    expect(operationAlwaysNeedsExplicitGesture("RECORD_DECISION")).toBe(false);
    expect(operationAlwaysNeedsExplicitGesture("RETAIN_TRAJECTORY")).toBe(false);
  });
});
