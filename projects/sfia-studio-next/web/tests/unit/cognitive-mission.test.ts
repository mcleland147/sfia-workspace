import { afterEach, describe, expect, it } from "vitest";
import {
  abandonSpecialistMission,
  closeTurnMissions,
  missionBlocksProduction,
  launchSpecialistMission,
  listTurnMissions,
  missionRegisterSizeForTests,
  openMissionTurn,
  recoverSpecialistMission,
  resetMissionRegistersForTests,
} from "@/domains/conversation/cognitive-mission";

afterEach(() => resetMissionRegistersForTests());

function held(): { promise: Promise<string>; finish: (text: string) => void } {
  let finish: (text: string) => void = () => undefined;
  const promise = new Promise<string>((resolve) => {
    finish = resolve;
  });
  return { promise, finish };
}

describe("specialist mission register", () => {
  it("keeps one slot, then allows the next mission and the same recovery", async () => {
    const turn = openMissionTurn("turn-a");
    const first = held();
    let calls = 0;
    const launched = launchSpecialistMission({
      turn,
      start: () => {
        calls += 1;
        return first.promise;
      },
    });
    const refused = launchSpecialistMission({
      turn,
      start: () => Promise.resolve("other"),
    });
    expect(launched.ok).toBe(true);
    expect(refused).toEqual({ ok: false, reason: "SPECIALIST_ALREADY_ACTIVE" });
    if (!launched.ok) throw new Error("launch");
    const left = recoverSpecialistMission(turn, launched.missionId);
    const right = recoverSpecialistMission(turn, launched.missionId);
    first.finish("constat");
    const [a, b] = await Promise.all([left, right]);
    expect(a).toEqual(b);
    expect(a).toMatchObject({ ok: true, state: "COMPLETED", result: "constat" });
    expect(calls).toBe(1);
    const again = await recoverSpecialistMission(turn, launched.missionId);
    expect(again).toEqual(a);
    expect(listTurnMissions(turn)[0]?.recovered).toBe(true);
    const next = launchSpecialistMission({
      turn,
      start: () => Promise.resolve("suivant"),
    });
    expect(next.ok).toBe(true);
    expect(await recoverSpecialistMission(openMissionTurn("other"), launched.missionId)).toEqual({
      ok: false,
      reason: "UNKNOWN_MISSION",
    });
  });

  it("rejects a late success after the parent signal aborts", async () => {
    const turn = openMissionTurn("turn-signal");
    const parent = new AbortController();
    const first = held();
    const launched = launchSpecialistMission({
      turn,
      parentSignal: parent.signal,
      start: () => first.promise,
    });
    if (!launched.ok) throw new Error("launch");
    parent.abort();
    const pending = recoverSpecialistMission(turn, launched.missionId);
    first.finish("trop tard");
    const recovered = await pending;
    expect(recovered).toMatchObject({ ok: true, state: "CANCELLED", error: "LATE_RESULT_REJECTED" });
    expect(recovered).not.toMatchObject({ result: "trop tard" });
  });

  it("does not free the slot on abandon until the child settles, and loses the race to recovery", async () => {
    const turn = openMissionTurn("turn-race");
    const first = held();
    const launched = launchSpecialistMission({
      turn,
      start: () => first.promise,
    });
    if (!launched.ok) throw new Error("launch");
    const pending = recoverSpecialistMission(turn, launched.missionId);
    expect(abandonSpecialistMission(turn, launched.missionId)).toMatchObject({
      ok: true,
      state: "CANCELLED",
    });
    expect(abandonSpecialistMission(turn, launched.missionId)).toMatchObject({
      ok: true,
      state: "CANCELLED",
    });
    const stillHeld = launchSpecialistMission({
      turn,
      start: () => Promise.resolve("second"),
    });
    expect(stillHeld).toEqual({ ok: false, reason: "SPECIALIST_ALREADY_ACTIVE" });
    first.finish("secret");
    const recovered = await pending;
    expect(recovered).toMatchObject({ ok: true, state: "CANCELLED" });
    expect(recovered).not.toMatchObject({ result: "secret" });
    const after = launchSpecialistMission({
      turn,
      start: () => Promise.resolve("apres"),
    });
    expect(after.ok).toBe(true);
  });

  it("records a start failure and a child error without leaving the slot busy", async () => {
    const turn = openMissionTurn("turn-fail");
    const refused = launchSpecialistMission({
      turn,
      start: () => {
        throw new Error("boom");
      },
    });
    expect(refused).toEqual({ ok: false, reason: "boom" });
    const failed = launchSpecialistMission({
      turn,
      start: () => Promise.reject(new Error("child")),
    });
    if (!failed.ok) throw new Error("launch");
    const recovered = await recoverSpecialistMission(turn, failed.missionId);
    expect(recovered).toMatchObject({ ok: true, state: "FAILED", error: "child" });
    const next = launchSpecialistMission({
      turn,
      start: () => Promise.resolve("ok"),
    });
    expect(next.ok).toBe(true);
  });

  it("drops the register on close and does not resurrect the handle", async () => {
    const turn = openMissionTurn("turn-close");
    const first = held();
    const launched = launchSpecialistMission({
      turn,
      start: (signal) =>
        new Promise<string>((_resolve, reject) => {
          signal.addEventListener("abort", () => reject(new Error("aborted")));
        }),
    });
    if (!launched.ok) throw new Error("launch");
    const closing = closeTurnMissions(turn);
    first.finish("ignore");
    await closing;
    await closeTurnMissions(turn);
    expect(missionRegisterSizeForTests()).toBe(0);
    expect(await recoverSpecialistMission(turn, launched.missionId)).toEqual({
      ok: false,
      reason: "UNKNOWN_MISSION",
    });
    expect(launchSpecialistMission({ turn, start: () => Promise.resolve("non") })).toEqual({
      ok: false,
      reason: "TURN_CLOSED",
    });
    expect(listTurnMissions(turn)).toEqual([]);
    expect(missionRegisterSizeForTests()).toBe(0);
    const unknown = { id: "never-opened" };
    expect(await recoverSpecialistMission(unknown, "missing")).toEqual({
      ok: false,
      reason: "UNKNOWN_MISSION",
    });
    expect(missionRegisterSizeForTests()).toBe(0);
  });

  it("joins a close already in progress and then blocks production", async () => {
    const turn = openMissionTurn("turn-join");
    let release: (value?: void) => void = () => undefined;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    const launched = launchSpecialistMission({
      turn,
      start: (signal) =>
        new Promise<string>((resolve, reject) => {
          signal.addEventListener("abort", () => reject(new Error("aborted")));
          void gate.then(() => resolve("tardif"));
        }),
    });
    if (!launched.ok) throw new Error("launch");
    expect(missionBlocksProduction(turn)).toBe(true);
    const first = closeTurnMissions(turn);
    const second = closeTurnMissions(turn);
    release();
    await Promise.all([first, second]);
    expect(missionRegisterSizeForTests()).toBe(0);
    expect(await recoverSpecialistMission(turn, launched.missionId)).toEqual({
      ok: false,
      reason: "UNKNOWN_MISSION",
    });
  });

  it("removes the parent listener after success", async () => {
    const turn = openMissionTurn("turn-listener");
    const parent = new AbortController();
    const launched = launchSpecialistMission({
      turn,
      parentSignal: parent.signal,
      start: () => Promise.resolve("garde"),
    });
    if (!launched.ok) throw new Error("launch");
    expect(await recoverSpecialistMission(turn, launched.missionId)).toMatchObject({
      result: "garde",
    });
    parent.abort();
    expect(await recoverSpecialistMission(turn, launched.missionId)).toMatchObject({
      ok: true,
      state: "COMPLETED",
      result: "garde",
    });
  });

  it("refuses a finished result after the parent signal if Nora has not recovered it", async () => {
    const turn = openMissionTurn("turn-late-parent");
    const parent = new AbortController();
    const launched = launchSpecialistMission({
      turn,
      parentSignal: parent.signal,
      start: () => Promise.resolve("déjà fini"),
    });
    if (!launched.ok) throw new Error("launch");
    await new Promise((resolve) => setTimeout(resolve, 0));
    parent.abort();
    const recovered = await recoverSpecialistMission(turn, launched.missionId);
    expect(recovered).toMatchObject({ ok: true, state: "CANCELLED" });
    expect(recovered).not.toMatchObject({ result: "déjà fini" });
  });
});
