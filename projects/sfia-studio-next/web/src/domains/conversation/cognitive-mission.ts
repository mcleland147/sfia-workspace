/**
 * Mission register owned by one turn context.
 * Closing the turn drops the register. An unknown context is not created on read.
 */
import { Agent, run, tool } from "@openai/agents";
import { z } from "zod";
import {
  prepareSpecialistInvocation,
  specialistMissionSchema,
  type SpecialistMission,
} from "./cognitive-delegation";
import {
  assertSdkInvocationAdmission,
  runWithCognitiveBranchAsync,
} from "./provider-emission-frontier";

export const SPECIALIST_MAX_TURNS = 4;

export type MissionState = "RUNNING" | "COMPLETED" | "FAILED" | "CANCELLED";

export type MissionTurn = {
  readonly id: string;
};

type Mission = {
  state: MissionState;
  controller: AbortController;
  promise: Promise<string>;
  result?: string;
  error?: string;
  recovered: boolean;
  settled: boolean;
  detach: () => void;
};

type TurnBucket = {
  active: number;
  closed: boolean;
  missions: Map<string, Mission>;
  closePromise?: Promise<void>;
};

type SignalSource = AbortSignal | { signal?: AbortSignal };

function signalFrom(source?: SignalSource): AbortSignal | undefined {
  if (!source) return undefined;
  if ("signal" in source && !("aborted" in source)) return source.signal;
  return source as AbortSignal;
}

const turns = new Map<MissionTurn, TurnBucket>();

export function resetMissionRegistersForTests(): void {
  turns.clear();
}

export function missionRegisterSizeForTests(): number {
  return turns.size;
}

export function openMissionTurn(id: string): MissionTurn {
  const turn: MissionTurn = { id };
  turns.set(turn, { active: 0, closed: false, missions: new Map() });
  return turn;
}

function lookup(turn: MissionTurn): TurnBucket | undefined {
  return turns.get(turn);
}

/**
 * Acquire the single child slot synchronously, then start work.
 * A second call before the first settles is refused. No queue.
 * Abandon does not free the slot before the promise settles.
 */
export function launchSpecialistMission(input: {
  turn: MissionTurn;
  parentSignal?: SignalSource;
  start: (signal: AbortSignal, missionId: string) => Promise<string>;
  /** Called only after the register accepts or rejects the result. */
  onSettled?: (settlement: { missionId: string; state: MissionState; admitted: boolean }) => void;
}):
  | { ok: true; missionId: string; state: "RUNNING" }
  | { ok: false; reason: string } {
  const bucket = lookup(input.turn);
  const parentSignal = signalFrom(input.parentSignal);
  if (!bucket || bucket.closed) return { ok: false, reason: "TURN_CLOSED" };
  if (parentSignal?.aborted) return { ok: false, reason: "CANCELLED" };
  if (bucket.active >= 1) return { ok: false, reason: "SPECIALIST_ALREADY_ACTIVE" };
  bucket.active += 1;
  const controller = new AbortController();
  const missionId = `msn_${crypto.randomUUID()}`;
  const mission: Mission = {
    state: "RUNNING",
    controller,
    promise: Promise.resolve(""),
    recovered: false,
    settled: false,
    detach: () => undefined,
  };
  const stop = () => {
    if (mission.recovered) return;
    mission.state = "CANCELLED";
    mission.result = undefined;
    mission.error = mission.error ?? "LATE_RESULT_REJECTED";
    controller.abort();
  };
  parentSignal?.addEventListener("abort", stop);
  mission.detach = () => parentSignal?.removeEventListener("abort", stop);
  let released = false;
  const releaseSlot = () => {
    if (released) return;
    released = true;
    mission.settled = true;
    bucket.active = Math.max(0, bucket.active - 1);
  };
  let started: Promise<string>;
  try {
    started = Promise.resolve(input.start(controller.signal, missionId));
  } catch (error) {
    mission.detach();
    releaseSlot();
    return { ok: false, reason: error instanceof Error ? error.message : "START_FAILED" };
  }
  mission.promise = started.then(
    (text) => {
      releaseSlot();
      if (bucket.closed || mission.state === "CANCELLED" || controller.signal.aborted) {
        mission.state = "CANCELLED";
        mission.result = undefined;
        mission.error = "LATE_RESULT_REJECTED";
        input.onSettled?.({ missionId, state: "CANCELLED", admitted: false });
        throw new Error("LATE_RESULT_REJECTED");
      }
      mission.state = "COMPLETED";
      mission.result = text;
      input.onSettled?.({ missionId, state: "COMPLETED", admitted: true });
      return text;
    },
    (error: unknown) => {
      releaseSlot();
      if (mission.state !== "CANCELLED") {
        mission.state = controller.signal.aborted ? "CANCELLED" : "FAILED";
      }
      mission.result = undefined;
      mission.error = error instanceof Error ? error.message : "FAILED";
      input.onSettled?.({ missionId, state: mission.state, admitted: false });
      throw error;
    },
  );
  void mission.promise.catch(() => undefined);
  bucket.missions.set(missionId, mission);
  return { ok: true, missionId, state: "RUNNING" };
}

const SPECIALIST_INSTRUCTIONS = [
  "Tu es un spécialiste en lecture, appelé par Nora.",
  "Tu ne parles pas au Pilote. Tu ne décides pas. Tu ne modifies rien.",
  "Tu n'as pas la recherche web et tu ne te délègues pas toi-même.",
  "Tu lis seulement le périmètre reçu et tu rends des constats avec leurs références et leurs limites.",
].join("\n");

async function noteMissionFact(input: {
  accounting?: SpecialistAccountingContext;
  phase: string;
  status: "RUNNING" | "COMPLETED" | "FAILED" | "LIMITED" | "UNKNOWN";
  summary: string;
  detail: Record<string, unknown>;
}): Promise<void> {
  const conversationId = input.accounting?.conversationId;
  const turnCommandId = input.accounting?.turnId;
  const ownerPilotId = input.accounting?.ownerPilotId;
  if (!conversationId || !turnCommandId || !ownerPilotId) return;
  try {
    const { appendActivityEvent } = await import("./activity-projection");
    await appendActivityEvent({
      conversationId,
      turnCommandId,
      ownerPilotId,
      ownerToken: input.accounting?.ownerToken ?? null,
      generationId: input.accounting?.parentGenerationId ?? null,
      phase: input.phase,
      nature: "OBSERVED",
      status: input.status,
      summary: input.summary.slice(0, 200),
      detail: input.detail,
    });
  } catch {
    /* a missed mission fact must not change the mission */
  }
}

export type SpecialistAccountingContext = {
  ownerPilotId?: string | null;
  projectId?: string | null;
  preparationId?: string | null;
  conversationId?: string | null;
  turnId?: string | null;
  cognitiveWorkId?: string | null;
  segmentIndex?: number | null;
  parentInvocationId?: string | null;
  parentGenerationId?: string | null;
  operationId?: string | null;
  ownerToken?: string | null;
};

/** Admitted mission, then an independent child runner. The handle returns before the investigation ends. */
export function launchPreparedSpecialist(input: {
  turn: MissionTurn;
  mission: SpecialistMission;
  parentModelId: string;
  parentEffort: string;
  readTools: Array<{
    name?: string;
    invoke?: (runContext: unknown, input: string, details?: unknown) => Promise<unknown>;
  }>;
  parentSignal?: SignalSource;
  maxTurns?: number;
  accounting?: SpecialistAccountingContext;
}):
  | { ok: true; missionId: string; state: "RUNNING" }
  | { ok: false; reason: string } {
  const prepared = prepareSpecialistInvocation({
    mission: input.mission,
    parentModelId: input.parentModelId,
    parentEffort: input.parentEffort,
    readTools: input.readTools,
  });
  if (!prepared.ok) return prepared;
  const agent = new Agent({
    name: "SpecialisteLecture",
    instructions: SPECIALIST_INSTRUCTIONS,
    model: prepared.modelId,
    modelSettings: { reasoning: { effort: prepared.effort } },
    tools: prepared.tools as never,
    handoffs: [],
  });
  const launched = launchSpecialistMission({
    turn: input.turn,
    parentSignal: input.parentSignal,
    start: (signal, missionId) =>
      runWithCognitiveBranchAsync(async () => {
        const admission = assertSdkInvocationAdmission({
          kind: "nora.generate_reply",
          modelId: prepared.modelId,
          effort: prepared.effort,
        });
        if (!admission.ok) throw new Error(admission.reason);
        const { bindAccountingScope } = await import("./provider-emission-frontier");
        bindAccountingScope(`msn:${missionId}`);
        let result: { finalOutput?: unknown } | null = null;
        const record = async (status: "succeeded" | "failed" | "interrupted") => {
          if (!input.accounting) return;
          try {
            const { recordSpecialistRunUsage } = await import("./usage-accounting");
            await recordSpecialistRunUsage({
              runResult: result,
              missionId,
              status,
              modelRequested: prepared.modelId,
              effortRequested: prepared.effort,
              ...input.accounting,
              segmentIndex: input.accounting?.segmentIndex ?? null,
            });
          } catch {
            try {
              const { emitObs } = await import("@/lib/observability");
              emitObs({
                event_name: "finops.observation_lost",
                component: "cognitive_mission",
                outcome: "DIAGNOSTIC_INCOMPLETE",
                mission_id: missionId,
                accounting_scope_id: `msn:${missionId}`,
              });
            } catch {
              /* diagnostic loss stays non-blocking */
            }
          }
        };
        const execute = async () => {
          try {
            result = await run(agent, prepared.prompt, {
              signal,
              maxTurns: input.maxTurns ?? SPECIALIST_MAX_TURNS,
            });
            await record(signal.aborted ? "interrupted" : "succeeded");
            const output = result.finalOutput;
            return typeof output === "string" ? output : JSON.stringify(output ?? "");
          } catch (error) {
            await record(signal.aborted ? "interrupted" : "failed");
            throw error;
          }
        };
        const accounting = input.accounting;
        if (accounting?.conversationId && accounting.turnId && accounting.ownerPilotId) {
          const { runWithActivityObservation } = await import("./activity-purpose");
          return runWithActivityObservation(
            {
              conversationId: accounting.conversationId,
              turnCommandId: accounting.turnId,
              ownerPilotId: accounting.ownerPilotId,
              ownerToken: accounting.ownerToken ?? null,
              generationId: accounting.parentGenerationId ?? null,
              actor: "SPECIALIST",
              missionId,
              parentInvocationId: accounting.parentInvocationId ?? null,
              workId: accounting.cognitiveWorkId ?? null,
            },
            execute,
          );
        }
        return execute();
      }),
    onSettled: (settlement) => {
      const admitted = settlement.admitted && settlement.state === "COMPLETED";
      void noteMissionFact({
        accounting: input.accounting,
        phase: admitted ? "nora.mission.available" : "nora.mission.failed",
        status: admitted ? "COMPLETED" : settlement.state === "CANCELLED" ? "LIMITED" : "FAILED",
        summary: admitted
          ? "Résultat disponible chez le spécialiste"
          : settlement.state === "CANCELLED"
            ? "Résultat tardif non admis"
            : "Mission non aboutie",
        detail: {
          missionId: settlement.missionId,
          actor: "SPECIALIST",
          objective: input.mission.objective.slice(0, 240),
          expectedResult: input.mission.expectedResult.slice(0, 240),
          recovered: false,
          admitted,
        },
      });
    },
  });
  if (launched.ok) {
    void noteComplementaryAllocation({
      accounting: input.accounting,
      missionId: launched.missionId,
      admittedModel: prepared.modelId,
      admittedEffort: prepared.effort,
      proposedModel: input.mission.proposedModelId,
      proposedEffort: input.mission.proposedEffort,
    });
  }
  return launched;
}

export async function noteComplementaryAllocation(input: {
  accounting?: SpecialistAccountingContext;
  missionId: string;
  admittedModel: string;
  admittedEffort: string;
  proposedModel: string;
  proposedEffort: string;
}): Promise<void> {
  const conversationId = input.accounting?.conversationId;
  const turnCommandId = input.accounting?.turnId;
  const ownerPilotId = input.accounting?.ownerPilotId;
  if (!conversationId || !turnCommandId || !ownerPilotId) return;
  try {
    const { appendActivityEvent } = await import("./activity-projection");
    await appendActivityEvent({
      conversationId,
      turnCommandId,
      ownerPilotId,
      ownerToken: input.accounting?.ownerToken ?? null,
      generationId: input.accounting?.parentGenerationId ?? null,
      phase: "allocation.admission",
      nature: "OBSERVED",
      status: "COMPLETED",
      summary: `Ressource complémentaire admise ${input.admittedModel}`,
      detail: {
        version: 1,
        allocationRole: "COMPLEMENTARY",
        actor: "STUDIO",
        missionId: input.missionId,
        workId: input.accounting?.cognitiveWorkId ?? null,
        proposedModel: input.proposedModel,
        proposedEffort: input.proposedEffort,
        admittedModel: input.admittedModel,
        admittedEffort: input.admittedEffort,
        allocationFact: "Proposition admise",
      },
    });
  } catch {
    /* complementary allocation trace must not block the mission */
  }
}

export async function recoverSpecialistMission(
  turn: MissionTurn,
  missionId: string,
): Promise<
  | { ok: true; state: MissionState; result?: string; error?: string }
  | { ok: false; reason: string }
> {
  const mission = lookup(turn)?.missions.get(missionId);
  if (!mission) return { ok: false, reason: "UNKNOWN_MISSION" };
  try {
    await mission.promise;
  } catch {
    /* The terminal state is on the mission. */
  }
  const stillOpen = lookup(turn);
  if (!stillOpen || stillOpen.closed || mission.state !== "COMPLETED" || mission.result == null) {
    return {
      ok: true,
      state: stillOpen?.closed && mission.state === "COMPLETED" ? "CANCELLED" : mission.state,
      error: mission.error ?? "UNUSABLE",
    };
  }
  mission.recovered = true;
  mission.detach();
  return { ok: true, state: "COMPLETED", result: mission.result };
}

export function abandonSpecialistMission(
  turn: MissionTurn,
  missionId: string,
): { ok: true; state: MissionState } | { ok: false; reason: string } {
  const bucket = lookup(turn);
  const mission = bucket?.missions.get(missionId);
  if (!bucket || !mission) return { ok: false, reason: "UNKNOWN_MISSION" };
  if (mission.state === "RUNNING") {
    mission.state = "CANCELLED";
    mission.error = "ABANDONED";
    mission.controller.abort();
  } else if (mission.state === "COMPLETED") {
    mission.state = "CANCELLED";
    mission.result = undefined;
    mission.error = "ABANDONED";
  }
  return { ok: true, state: mission.state };
}

/** Stop what is still running, reject late results, then drop the turn register. A second caller waits for the same close. */
export async function closeTurnMissions(turn: MissionTurn): Promise<void> {
  const bucket = lookup(turn);
  if (!bucket) return;
  if (bucket.closePromise) return bucket.closePromise;
  bucket.closed = true;
  bucket.closePromise = (async () => {
    for (const mission of bucket.missions.values()) {
      mission.detach();
      if (mission.state === "RUNNING") {
        mission.state = "CANCELLED";
        mission.error = "LATE_RESULT_REJECTED";
        mission.result = undefined;
        mission.controller.abort();
      } else if (!mission.recovered) {
        mission.result = undefined;
        if (mission.state === "COMPLETED") {
          mission.state = "CANCELLED";
          mission.error = "LATE_RESULT_REJECTED";
        }
      }
    }
    await Promise.all(
      [...bucket.missions.values()].map((mission) => mission.promise.catch(() => undefined)),
    );
    turns.delete(turn);
  })();
  return bucket.closePromise;
}

/** A running mission, or a finished one Nora has not recovered, is not yet a consolidated finding. */
export function unconsolidatedProductionRefusal(turn: MissionTurn): string | null {
  if (!missionBlocksProduction(turn)) return null;
  return JSON.stringify({
    status: "NOT_READY",
    reason: "MISSION_NOT_CONSOLIDATED",
    versionWritten: false,
  });
}

export function missionBlocksProduction(turn: MissionTurn): boolean {
  const bucket = lookup(turn);
  if (!bucket) return false;
  for (const mission of bucket.missions.values()) {
    if (mission.recovered) continue;
    if (!mission.settled) return true;
    if (mission.state === "COMPLETED") return true;
  }
  return false;
}

export function listTurnMissions(
  turn: MissionTurn,
): Array<{ missionId: string; state: MissionState; recovered: boolean }> {
  const bucket = lookup(turn);
  if (!bucket) return [];
  return [...bucket.missions.entries()].map(([missionId, mission]) => ({
    missionId,
    state: mission.state,
    recovered: mission.recovered,
  }));
}

/** Tools for the harness. They are not added to Nora's nominal tool list. */
export function buildIndependentMissionTools(input: {
  turn: MissionTurn;
  parentModelId: string;
  parentEffort: string;
  readTools: Array<{
    name?: string;
    invoke?: (runContext: unknown, input: string, details?: unknown) => Promise<unknown>;
  }>;
  parentSignal?: SignalSource;
  accounting?: SpecialistAccountingContext;
}) {
  return [
    tool({
      name: "lancer_mission_lecture",
      description:
        "Lance une mission de lecture bornée et rend une identité tout de suite. N'attends pas la fin de l'investigation.",
      parameters: specialistMissionSchema,
      strict: true,
      execute: async (params) => {
        const mission = params as SpecialistMission;
        const launched = launchPreparedSpecialist({
          turn: input.turn,
          mission,
          parentModelId: input.parentModelId,
          parentEffort: input.parentEffort,
          readTools: input.readTools,
          parentSignal: input.parentSignal,
          accounting: input.accounting,
        });
        await noteMissionFact({
          accounting: input.accounting,
          phase: launched.ok ? "nora.mission.admitted" : "nora.mission.refused",
          status: launched.ok ? "RUNNING" : "LIMITED",
          summary: launched.ok ? "Mission de lecture engagée" : "Mission de lecture refusée",
          detail: {
            missionId: launched.ok ? launched.missionId : null,
            actor: "NORA",
            objective: mission.objective.slice(0, 240),
            expectedResult: mission.expectedResult.slice(0, 240),
            reason: launched.ok ? null : launched.reason,
            recovered: false,
          },
        });
        return JSON.stringify(launched);
      },
    }),
    tool({
      name: "recuperer_mission_lecture",
      description: "Rejoint une mission déjà lancée. Ne la relance pas.",
      parameters: z.object({ missionId: z.string() }),
      strict: true,
      execute: async ({ missionId }) => {
        const recovered = await recoverSpecialistMission(input.turn, missionId);
        const usable = recovered.ok && recovered.state === "COMPLETED" && "result" in recovered;
        await noteMissionFact({
          accounting: input.accounting,
          phase: "nora.mission.recovered",
          status: usable ? "COMPLETED" : "LIMITED",
          summary: usable ? "Résultat récupéré par Nora" : "Résultat non récupéré",
          detail: {
            missionId,
            actor: "NORA",
            recovered: usable,
            state: recovered.ok ? recovered.state : "UNKNOWN",
          },
        });
        return JSON.stringify(recovered);
      },
    }),
    tool({
      name: "abandonner_mission_lecture",
      description: "Abandonne une mission de lecture si son résultat n'est plus utile.",
      parameters: z.object({ missionId: z.string() }),
      strict: true,
      execute: async ({ missionId }) => {
        const abandoned = abandonSpecialistMission(input.turn, missionId);
        await noteMissionFact({
          accounting: input.accounting,
          phase: "nora.mission.abandoned",
          status: abandoned.ok ? "LIMITED" : "UNKNOWN",
          summary: abandoned.ok ? "Abandon demandé" : "Mission inconnue",
          detail: {
            missionId,
            actor: "NORA",
            state: abandoned.ok ? abandoned.state : "UNKNOWN",
            recovered: false,
          },
        });
        return JSON.stringify(abandoned);
      },
    }),
  ];
}
