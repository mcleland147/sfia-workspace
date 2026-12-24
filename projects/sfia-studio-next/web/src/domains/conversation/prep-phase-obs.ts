/**
 * Bounded preparation-phase observations.
 * Reuses the existing OBS sink. Never logs secrets or source bodies.
 */
import { AsyncLocalStorage } from "node:async_hooks";
import { emitObs } from "@/lib/observability";
import { resolutionStats } from "@/domains/integrations/request-resolution-cache";

const prepCorrelation = new AsyncLocalStorage<PrepPhaseCorrelation>();

export function runWithPrepPhaseCorrelation<T>(
  correlation: PrepPhaseCorrelation,
  work: () => Promise<T>,
): Promise<T> {
  return prepCorrelation.run(correlation, work);
}

export type PrepPhaseName =
  | "messages"
  | "contracts"
  | "knowledge"
  | "prior_turns"
  | "documents"
  | "pilotage"
  | "publications"
  | "context_total";

export type PrepPhaseCorrelation = {
  requestId?: string | null;
  operationId?: string | null;
  turnCommandId?: string | null;
};

export async function measurePrepPhase<T>(
  phase: PrepPhaseName,
  work: () => Promise<T>,
  extra?: Record<string, string | number | boolean | null>,
  correlation?: PrepPhaseCorrelation,
): Promise<T> {
  const started = Date.now();
  const statsBefore = resolutionStats();
  const corr = correlation ?? prepCorrelation.getStore();
  try {
    const value = await work();
    const stats = resolutionStats();
    emitObs({
      event_name: "d3.turn.prep_phase",
      component: "d3.conversation",
      request_id: corr?.requestId ?? undefined,
      operation_id: corr?.operationId ?? undefined,
      outcome: "SUCCESS",
      duration_ms: Date.now() - started,
      meta: {
        kind: phase,
        loads: stats?.loads ?? null,
        reuses: stats?.reuses ?? null,
        matched: statsBefore?.loads ?? null,
        returned: statsBefore?.reuses ?? null,
        phase,
        ...(corr?.turnCommandId ? { work_id: corr.turnCommandId } : {}),
        ...(extra ?? {}),
      },
    });
    return value;
  } catch (error) {
    emitObs({
      event_name: "d3.turn.prep_phase",
      component: "d3.conversation",
      request_id: corr?.requestId ?? undefined,
      operation_id: corr?.operationId ?? undefined,
      outcome: "FAILED",
      duration_ms: Date.now() - started,
      meta: { kind: phase, phase },
    });
    throw error;
  }
}
