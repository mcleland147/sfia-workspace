import { afterEach, describe, expect, it } from "vitest";
import {
  abandonSpecialistMission,
  closeTurnMissions,
  launchSpecialistMission,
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
  it("refuses a second active mission and returns the same result twice", async () => {
    const first = held();
    const launched = launchSpecialistMission({
      turnId: "turn-a",
      start: () => first.promise,
    });
    const refused = launchSpecialistMission({
      turnId: "turn-a",
      start: () => Promise.resolve("other"),
    });
    expect(launched.ok).toBe(true);
    expect(refused).toEqual({ ok: false, reason: "SPECIALIST_ALREADY_ACTIVE" });
    first.finish("constat");
    if (!launched.ok) throw new Error("launch");
    const recovered = await recoverSpecialistMission("turn-a", launched.missionId);
    const again = await recoverSpecialistMission("turn-a", launched.missionId);
    expect(recovered).toMatchObject({ ok: true, state: "COMPLETED", result: "constat" });
    expect(again).toEqual(recovered);
    const next = launchSpecialistMission({
      turnId: "turn-a",
      start: () => Promise.resolve("suivant"),
    });
    expect(next.ok).toBe(true);
  });

  it("joins one promise from two concurrent recoveries and refuses another turn", async () => {
    const first = held();
    let calls = 0;
    const launched = launchSpecialistMission({
      turnId: "turn-d",
      start: () => {
        calls += 1;
        return first.promise;
      },
    });
    if (!launched.ok) throw new Error("launch");
    const left = recoverSpecialistMission("turn-d", launched.missionId);
    const right = recoverSpecialistMission("turn-d", launched.missionId);
    first.finish("même");
    const [a, b] = await Promise.all([left, right]);
    expect(a).toEqual(b);
    expect(calls).toBe(1);
    expect(await recoverSpecialistMission("turn-other", launched.missionId)).toEqual({
      ok: false,
      reason: "UNKNOWN_MISSION",
    });
  });

  it("stops the child when the parent turn signal aborts", async () => {
    const parent = new AbortController();
    let seen: AbortSignal | null = null;
    const launched = launchSpecialistMission({
      turnId: "turn-e",
      parentSignal: parent.signal,
      start: (signal) =>
        new Promise<string>((_resolve, reject) => {
          seen = signal;
          signal.addEventListener("abort", () => reject(new Error("aborted")));
        }),
    });
    if (!launched.ok) throw new Error("launch");
    parent.abort();
    const recovered = await recoverSpecialistMission("turn-e", launched.missionId);
    expect(seen?.aborted).toBe(true);
    expect(recovered).toMatchObject({ ok: true, state: "CANCELLED" });
  });

  it("rejects a late result after the turn closes", async () => {
    const first = held();
    const launched = launchSpecialistMission({
      turnId: "turn-b",
      start: () => first.promise,
    });
    if (!launched.ok) throw new Error("launch");
    const closing = closeTurnMissions("turn-b");
    first.finish("trop tard");
    await closing;
    const recovered = await recoverSpecialistMission("turn-b", launched.missionId);
    expect(recovered).toMatchObject({ ok: true, state: "CANCELLED", error: "LATE_RESULT_REJECTED" });
  });

  it("abandon is idempotent and an unknown mission is refused", async () => {
    const first = held();
    const launched = launchSpecialistMission({
      turnId: "turn-c",
      start: (signal) =>
        new Promise<string>((_resolve, reject) => {
          signal.addEventListener("abort", () => reject(new Error("aborted")));
        }),
    });
    if (!launched.ok) throw new Error("launch");
    expect(abandonSpecialistMission("turn-c", launched.missionId).ok).toBe(true);
    expect(abandonSpecialistMission("turn-c", launched.missionId)).toMatchObject({
      ok: true,
      state: "CANCELLED",
    });
    await expect(recoverSpecialistMission("turn-c", "missing")).resolves.toEqual({
      ok: false,
      reason: "UNKNOWN_MISSION",
    });
    expect(abandonSpecialistMission("other", launched.missionId)).toEqual({
      ok: false,
      reason: "UNKNOWN_MISSION",
    });
    void first;
  });
});
