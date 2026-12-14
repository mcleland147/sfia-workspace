import { describe, expect, it } from "vitest";
import {
  classifyTurnLookup,
  recoverOrphanPendingFromMessages,
  shouldRememberPendingOnSendHttpError,
} from "@/domains/pilotage/thread-recovery";

describe("TURN_IN_PROGRESS pending hygiene (CampusNova reconcile)", () => {
  it("does not remember pending for 409 TURN_IN_PROGRESS (orphan key)", () => {
    expect(
      shouldRememberPendingOnSendHttpError({
        httpStatus: 409,
        errorCategory: "TURN_IN_PROGRESS",
      }),
    ).toBe(false);
  });

  it("does not treat a session failure as a missing turn", () => {
    expect(classifyTurnLookup({ httpStatus: 401, errorCategory: "SESSION_INVALID" }).kind).toBe(
      "reconnect",
    );
    expect(classifyTurnLookup({ httpStatus: 403, errorCategory: "ACCESS_DENIED" }).kind).toBe(
      "denied",
    );
    expect(classifyTurnLookup({ httpStatus: 503, errorCategory: "DEPENDENCY_UNAVAILABLE" }).kind).toBe(
      "unavailable",
    );
    expect(classifyTurnLookup({ httpStatus: 404, errorCategory: "TURN_NOT_FOUND" }).kind).toBe(
      "absent",
    );
    expect(classifyTurnLookup({ httpStatus: 404, errorCategory: "NOT_FOUND" }).kind).toBe(
      "unavailable",
    );
    expect(classifyTurnLookup({ httpStatus: 200, incomplete: true }).kind).toBe("unavailable");
    expect(classifyTurnLookup({ httpStatus: 200 }).kind).toBe("present");
  });

  it("still remembers pending for other failures", () => {
    expect(
      shouldRememberPendingOnSendHttpError({
        httpStatus: 500,
        errorCategory: "PROVIDER_ERROR",
      }),
    ).toBe(true);
    expect(
      shouldRememberPendingOnSendHttpError({
        httpStatus: 409,
        errorCategory: "PAYLOAD_MISMATCH",
      }),
    ).toBe(true);
  });

  it("recovers orphan pending when thread already has terminal assistant after same user text", () => {
    const content = "Nora, correction inventaire Lille…";
    const hit = recoverOrphanPendingFromMessages({
      pendingContent: content,
      clientTurnKey: "turn-lille",
      messages: [
        { role: "user", content, status: "COMPLETE", clientTurnKey: "turn-lille" },
        { role: "assistant", content: "## Lille…", status: "COMPLETE" },
      ],
    });
    expect(hit).toEqual({ clear: true, noraStatus: "COMPLETE" });
    expect(
      recoverOrphanPendingFromMessages({
        pendingContent: content,
        messages: [
          { role: "user", content, status: "COMPLETE" },
          { role: "assistant", content: "## Lille…", status: "COMPLETE" },
        ],
      }),
    ).toEqual({ clear: false });
  });

  it("recovers on UNKNOWN assistant after matching user message", () => {
    const content = "même texte";
    const hit = recoverOrphanPendingFromMessages({
      pendingContent: content,
      clientTurnKey: "turn-unknown",
      messages: [
        { role: "user", content, status: "COMPLETE", clientTurnKey: "turn-unknown" },
        { role: "assistant", content: "Nora LIVE UNKNOWN…", status: "UNKNOWN" },
      ],
    });
    expect(hit).toEqual({ clear: true, noraStatus: "UNKNOWN" });
  });

  it("does not clear when assistant still missing or non-terminal", () => {
    const content = "en cours";
    expect(
      recoverOrphanPendingFromMessages({
        pendingContent: content,
        messages: [{ role: "user", content, status: "COMPLETE" }],
      }),
    ).toEqual({ clear: false });
    expect(
      recoverOrphanPendingFromMessages({
        pendingContent: content,
        messages: [
          { role: "user", content, status: "COMPLETE" },
          { role: "assistant", content: "…", status: "RUNNING" },
        ],
      }),
    ).toEqual({ clear: false });
  });
});
