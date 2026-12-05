/**
 * Admission of a human act against a persisted message.
 * Substring checks are provenance checks. They are not a semantic guarantee.
 */
import { describe, expect, it } from "vitest";
import {
  assessHumanAct,
  humanActRequired,
  operationAlwaysNeedsExplicitGesture,
} from "@/domains/pilotage/human-act-admission";

const MESSAGE = "Je décide que le premier incrément n'intégrera pas de catalogue.";
const NATURAL = "Pour la V1, on ne met pas de catalogue.";

function admit(
  message: string,
  operation: string,
  posture: string,
  fragments: string[],
  extra: Record<string, string> = {},
) {
  return assessHumanAct({
    operation,
    persistedMessage: message,
    messageId: "msg_1",
    intentId: "decide",
    currentReferentVersion: extra.current,
    humanAct: {
      posture,
      fragments: fragments.map((text) => ({ text })),
      referentVersion: extra.wanted,
    },
  });
}

describe("human act admission", () => {
  it("A01 admits an explicit arbitration with its own excerpt", () => {
    const result = admit(MESSAGE, "RECORD_DECISION", "ESTABLISHED", [MESSAGE]);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.anchor.fragments).toEqual([MESSAGE]);
  });

  it("A02 admits a natural arbitration without a required keyword", () => {
    const result = admit(NATURAL, "RECORD_DECISION", "ESTABLISHED", [NATURAL]);
    expect(result.ok).toBe(true);
  });

  it("A03 A04 refuse a missing act and a missing excerpt", () => {
    expect(
      assessHumanAct({
        operation: "RECORD_DECISION",
        humanAct: null,
        persistedMessage: MESSAGE,
        messageId: "msg_1",
        intentId: "decide",
      }).ok,
    ).toBe(false);
    expect(admit(MESSAGE, "RECORD_DECISION", "ESTABLISHED", []).ok).toBe(false);
  });

  it("A05 A07 refuse an excerpt that is not in the message", () => {
    expect(admit(MESSAGE, "RECORD_DECISION", "ESTABLISHED", ["Le catalogue est exclu."]).ok).toBe(
      false,
    );
    expect(admit(MESSAGE, "RECORD_DECISION", "ESTABLISHED", [MESSAGE, "hors message"]).ok).toBe(
      false,
    );
  });

  it("A08 A10 refuse hypothesis, question and reported position", () => {
    expect(admit(MESSAGE, "RECORD_DECISION", "HYPOTHESIS", [MESSAGE]).ok).toBe(false);
    expect(admit(MESSAGE, "RECORD_DECISION", "QUESTION", [MESSAGE]).ok).toBe(false);
    expect(admit(MESSAGE, "RECORD_DECISION", "REPORTED", [MESSAGE]).ok).toBe(false);
  });

  it("A11 does not record an unconditional decision from a condition", () => {
    const result = admit(MESSAGE, "RECORD_DECISION", "CONDITIONAL", [MESSAGE]);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reasonCode).toBe("HUMAN_ACT_CONDITIONAL");
  });

  it("A13 asks for clarification when the posture is ambiguous", () => {
    const result = admit("Oui, ça me va pour l'instant.", "RECORD_DECISION", "AMBIGUOUS", [
      "Oui, ça me va pour l'instant.",
    ]);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reasonCode).toBe("HUMAN_ACT_AMBIGUOUS");
  });

  it("A14 refuses a referent whose presented version is no longer current", () => {
    const result = admit(MESSAGE, "RECORD_DECISION", "ESTABLISHED", [MESSAGE], {
      wanted: "v1",
      current: "v2",
    });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.reasonCode).toBe("HUMAN_ACT_REFERENT_STALE");
  });

  it("A16 admits an explicit withdrawal and does not invert a rejection into approval", () => {
    const refusal = "Je retire la décision sur le catalogue.";
    expect(admit(refusal, "REVOKE_DECISION", "REJECTION", [refusal]).ok).toBe(true);
    const inverted = admit(refusal, "RECORD_DECISION", "REJECTION", [refusal]);
    expect(inverted.ok).toBe(false);
    if (!inverted.ok) expect(inverted.reasonCode).toBe("HUMAN_ACT_REJECTION");
  });

  it("does not require an anchor for a trajectory proposal", () => {
    expect(humanActRequired("PROPOSE_TRAJECTORY")).toBe(false);
    expect(humanActRequired("RECORD_DECISION")).toBe(true);
  });

  it("E01 characterizes a quoted question labeled as an established decision", () => {
    const question = "Est-ce qu'on devrait exclure le catalogue ?";
    const result = admit(question, "RECORD_DECISION", "ESTABLISHED", [question]);
    expect(result.ok).toBe(true);
  });

  it("R08 admits a short approval only when Studio resolved the referent", () => {
    const message = "Oui.";
    const missing = assessHumanAct({
      operation: "RECORD_DECISION",
      humanAct: { posture: "ESTABLISHED", fragments: [{ text: message }] },
      persistedMessage: message,
      messageId: "msg_1",
      intentId: "decide",
    });
    expect(missing.ok).toBe(false);
    if (!missing.ok) expect(missing.reasonCode).toBe("HUMAN_ACT_FRAGMENT_SHORT");
    const admitted = assessHumanAct({
      operation: "RECORD_DECISION",
      humanAct: {
        posture: "ESTABLISHED",
        fragments: [{ text: message }],
        referentId: "nora-copy",
      },
      persistedMessage: message,
      messageId: "msg_1",
      intentId: "decide",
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

  it("E02 characterizes an authentic but unrelated excerpt", () => {
    const message = "Propose une trajectoire jusqu'au MVP.";
    const result = admit(message, "RECORD_DECISION", "ESTABLISHED", [message]);
    expect(result.ok).toBe(true);
  });
});
