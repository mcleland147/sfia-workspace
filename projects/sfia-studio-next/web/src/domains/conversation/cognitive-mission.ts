/**
 * Volatile mission register for one conversational turn.
 * One specialist at a time. The launch returns before the child runner finishes.
 * The child keeps its own signal: the launch tool returning does not cancel it.
 */
import { Agent, run } from "@openai/agents";
import {
  assertSdkInvocationAdmission,
  runWithCognitiveBranchAsync,
} from "./provider-emission-frontier";

export const SPECIALIST_MAX_TURNS = 4;

export type MissionState = "RUNNING" | "COMPLETED" | "FAILED" | "CANCELLED";

type Mission = {
  turnId: string;
  state: MissionState;
  controller: AbortController;
  promise: Promise<string>;
  result?: string;
  error?: string;
};

type TurnBucket = {
  active: number;
  closed: boolean;
  missions: Map<string, Mission>;
};

const turns = new Map<string, TurnBucket>();

function bucket(turnId: string): TurnBucket {
  let found = turns.get(turnId);
  if (!found) {
    found = { active: 0, closed: false, missions: new Map() };
    turns.set(turnId, found);
  }
  return found;
}

export function resetMissionRegistersForTests(): void {
  turns.clear();
}

/**
 * Acquire the single child slot synchronously, then start work.
 * A second call before the first settles is refused. No queue.
 */
export function launchSpecialistMission(input: {
  turnId: string;
  parentSignal?: AbortSignal;
  start: (signal: AbortSignal) => Promise<string>;
}):
  | { ok: true; missionId: string; state: "RUNNING" }
  | { ok: false; reason: string } {
  const turn = bucket(input.turnId);
  if (turn.closed) return { ok: false, reason: "TURN_CLOSED" };
  if (input.parentSignal?.aborted) return { ok: false, reason: "CANCELLED" };
  if (turn.active >= 1) return { ok: false, reason: "SPECIALIST_ALREADY_ACTIVE" };
  turn.active += 1;
  const controller = new AbortController();
  const stop = () => controller.abort();
  input.parentSignal?.addEventListener("abort", stop, { once: true });
  const missionId = `msn_${crypto.randomUUID()}`;
  const mission: Mission = {
    turnId: input.turnId,
    state: "RUNNING",
    controller,
    promise: Promise.resolve(""),
  };
  let started: Promise<string>;
  try {
    started = Promise.resolve(input.start(controller.signal));
  } catch (error) {
    turn.active = Math.max(0, turn.active - 1);
    return { ok: false, reason: error instanceof Error ? error.message : "START_FAILED" };
  }
  mission.promise = started.then(
    (text) => {
      turn.active = Math.max(0, turn.active - 1);
      if (turn.closed || mission.state === "CANCELLED") {
        mission.state = "CANCELLED";
        mission.error = "LATE_RESULT_REJECTED";
        throw new Error("LATE_RESULT_REJECTED");
      }
      mission.state = "COMPLETED";
      mission.result = text;
      return text;
    },
    (error: unknown) => {
      turn.active = Math.max(0, turn.active - 1);
      if (mission.state !== "CANCELLED") {
        mission.state = controller.signal.aborted ? "CANCELLED" : "FAILED";
      }
      mission.error = error instanceof Error ? error.message : "FAILED";
      throw error;
    },
  );
  void mission.promise.catch(() => undefined);
  turn.missions.set(missionId, mission);
  return { ok: true, missionId, state: "RUNNING" };
}

/** Native child runner. Does not wait for the investigation to finish. */
export function launchNativeSpecialist(input: {
  turnId: string;
  prompt: string;
  parentSignal?: AbortSignal;
  model?: string;
  effort?: "low" | "medium" | "high";
  maxTurns?: number;
}):
  | { ok: true; missionId: string; state: "RUNNING" }
  | { ok: false; reason: string } {
  const agent = new Agent({
    name: "SpecialisteLecture",
    instructions:
      "Tu rends des constats sourcés. Tu ne décides pas. Tu ne parles pas au Pilote.",
    model: input.model ?? "gpt-6-luna",
    modelSettings: { reasoning: { effort: input.effort ?? "medium" } },
    tools: [],
    handoffs: [],
  });
  const effort = input.effort ?? "medium";
  return launchSpecialistMission({
    turnId: input.turnId,
    parentSignal: input.parentSignal,
    start: (signal) =>
      runWithCognitiveBranchAsync(async () => {
        const admission = assertSdkInvocationAdmission({
          kind: "nora.generate_reply",
          modelId: input.model ?? "gpt-6-luna",
          effort,
        });
        if (!admission.ok) throw new Error(admission.reason);
        const result = await run(agent, input.prompt, {
          signal,
          maxTurns: input.maxTurns ?? SPECIALIST_MAX_TURNS,
        });
        const output = result.finalOutput;
        return typeof output === "string" ? output : JSON.stringify(output ?? "");
      }),
  });
}

export async function recoverSpecialistMission(
  turnId: string,
  missionId: string,
): Promise<
  | { ok: true; state: MissionState; result?: string; error?: string }
  | { ok: false; reason: string }
> {
  const mission = bucket(turnId).missions.get(missionId);
  if (!mission || mission.turnId !== turnId) return { ok: false, reason: "UNKNOWN_MISSION" };
  try {
    const result = await mission.promise;
    return { ok: true, state: mission.state, result };
  } catch {
    return { ok: true, state: mission.state, error: mission.error };
  }
}

export function abandonSpecialistMission(
  turnId: string,
  missionId: string,
): { ok: true; state: MissionState } | { ok: false; reason: string } {
  const mission = bucket(turnId).missions.get(missionId);
  if (!mission || mission.turnId !== turnId) return { ok: false, reason: "UNKNOWN_MISSION" };
  if (mission.state === "RUNNING") {
    mission.state = "CANCELLED";
    mission.controller.abort();
  }
  return { ok: true, state: mission.state };
}

/** E3 will call this when the parent turn closes. Late results stay rejected. */
export async function closeTurnMissions(turnId: string): Promise<void> {
  const turn = bucket(turnId);
  turn.closed = true;
  for (const mission of turn.missions.values()) {
    if (mission.state === "RUNNING") {
      mission.state = "CANCELLED";
      mission.controller.abort();
    }
  }
  await Promise.all([...turn.missions.values()].map((mission) => mission.promise.catch(() => undefined)));
}

export function listTurnMissions(turnId: string): Array<{ missionId: string; state: MissionState }> {
  return [...bucket(turnId).missions.entries()].map(([missionId, mission]) => ({
    missionId,
    state: mission.state,
  }));
}
