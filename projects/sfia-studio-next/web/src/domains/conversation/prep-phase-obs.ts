/**
 * Bounded preparation-phase observations.
 * Reuses the existing OBS sink. Never logs secrets or source bodies.
 */
import { emitObs } from "@/lib/observability";
import { resolutionStats } from "@/domains/integrations/request-resolution-cache";

export type PrepPhaseName =
  | "messages"
  | "contracts"
  | "knowledge"
  | "prior_turns"
  | "documents"
  | "pilotage"
  | "publications"
  | "context_total";

export async function measurePrepPhase<T>(
  phase: PrepPhaseName,
  work: () => Promise<T>,
  extra?: Record<string, string | number | boolean | null>,
): Promise<T> {
  const started = Date.now();
  try {
    const value = await work();
    const stats = resolutionStats();
    emitObs({
      event_name: "d3.turn.prep_phase",
      component: "d3.conversation",
      outcome: "SUCCESS",
      duration_ms: Date.now() - started,
      meta: {
        kind: phase,
        matched: stats?.loads ?? null,
        returned: stats?.reuses ?? null,
        ...(extra ?? {}),
      },
    });
    return value;
  } catch (error) {
    emitObs({
      event_name: "d3.turn.prep_phase",
      component: "d3.conversation",
      outcome: "FAILED",
      duration_ms: Date.now() - started,
      meta: { kind: phase },
    });
    throw error;
  }
}
