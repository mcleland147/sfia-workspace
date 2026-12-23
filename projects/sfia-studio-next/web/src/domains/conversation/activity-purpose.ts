import { AsyncLocalStorage } from "node:async_hooks";
import { randomUUID } from "node:crypto";
import { tool } from "@openai/agents";
import { z } from "zod";

const PURPOSE_MAX = 240;
const TITLE_MAX = 80;

export type ActivityActor = "NORA" | "SPECIALIST" | "STUDIO" | "UNKNOWN";

/** True only when request_consultation_extension is on the tool surface of this invocation. */
export function consultationExtensionExposedForInvoker(input: {
  exposedToolNames: Iterable<string>;
  actor: ActivityActor;
}): boolean {
  if (input.actor === "SPECIALIST") return false;
  for (const name of input.exposedToolNames) {
    if (name === "request_consultation_extension") return true;
  }
  return false;
}

export type ActivityObservationContext = {
  conversationId: string;
  turnCommandId: string;
  ownerPilotId: string;
  ownerToken?: string | null;
  generationId?: string | null;
  actor: ActivityActor;
  missionId?: string | null;
  invocationId?: string | null;
  parentInvocationId?: string | null;
  workId?: string | null;
};

type OperationFrame = {
  purpose: string | null;
  title: string | null;
  operationId: string;
  tool: string;
};

const observationStore = new AsyncLocalStorage<ActivityObservationContext>();
const operationStore = new AsyncLocalStorage<OperationFrame>();

/** Binds the owner of the facts produced while fn runs. Nested specialist runs override the actor. */
export function runWithActivityObservation<T>(
  context: ActivityObservationContext,
  fn: () => Promise<T>,
): Promise<T> {
  return observationStore.run(context, fn);
}

export function currentActivityObservation(): ActivityObservationContext | undefined {
  return observationStore.getStore();
}

export function currentActivityPurpose(): string | null {
  return operationStore.getStore()?.purpose ?? null;
}

export function currentActivityOperation(): (OperationFrame & { actor: ActivityActor; missionId: string | null }) | null {
  const frame = operationStore.getStore();
  if (!frame) return null;
  const observation = observationStore.getStore();
  return {
    ...frame,
    actor: observation?.actor ?? "UNKNOWN",
    missionId: observation?.missionId ?? null,
  };
}

/** Descriptive, bounded, non-authoritative. Empty or secret-like text becomes absent. */
export function normalizeActivityText(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const compact = value.replace(/\s+/g, " ").trim();
  if (!compact) return null;
  const redacted = compact
    .replace(/\bsk-[A-Za-z0-9]{8,}\b/g, "[REDACTED]")
    .replace(/\bBearer\s+[A-Za-z0-9._\-]{8,}/gi, "[REDACTED]");
  if ([...redacted].length <= max) return redacted;
  const cut = [...redacted].slice(0, max).join("");
  const space = cut.lastIndexOf(" ");
  if (space < 12) return null;
  return cut.slice(0, space).trim();
}

export function normalizeActivityPurpose(value: unknown): string | null {
  return normalizeActivityText(value, PURPOSE_MAX);
}

export function normalizeActivityTitle(value: unknown): string | null {
  return normalizeActivityText(value, TITLE_MAX);
}

function settlementStatus(result: unknown): "COMPLETED" | "FAILED" | "LIMITED" | "UNKNOWN" {
  if (typeof result === "string") return result.trim() ? "COMPLETED" : "UNKNOWN";
  if (!result || typeof result !== "object") return "UNKNOWN";
  const record = result as { status?: unknown; coverage?: unknown };
  const status = typeof record.status === "string" ? record.status.toUpperCase() : "";
  const coverage = typeof record.coverage === "string" ? record.coverage.toUpperCase() : "";
  if (status === "DENIED" || status === "FAILED" || coverage === "DENIED" || coverage === "FAILED") {
    return "FAILED";
  }
  if (status === "LIMITED" || status === "UNKNOWN" || coverage === "PARTIAL" || coverage === "STALE" || coverage === "LIMITED") {
    return status === "UNKNOWN" && !coverage ? "UNKNOWN" : "LIMITED";
  }
  if (
    status === "COMPLETED" || status === "COMPLETE" || status === "OK" || status === "SUCCESS" ||
    status === "PREPARED" || status === "AUTHORIZED" || status === "AVAILABLE" ||
    coverage === "CONSULTED" || coverage === "COMPLETE" || coverage === "VERIFIED"
  ) {
    return "COMPLETED";
  }
  if (
    status === "AMBIGUOUS" || status === "CONFLICT" || status === "REQUIRES_REQUALIFICATION" ||
    status === "SUPERSEDED" || status === "DISPATCHED"
  ) {
    return "LIMITED";
  }
  if (!status && !coverage) return "UNKNOWN";
  return "UNKNOWN";
}

export function qualifyObservedToolSettlement(
  result: unknown,
): "COMPLETED" | "FAILED" | "LIMITED" | "UNKNOWN" {
  return settlementStatus(result);
}

function rawToolStatus(result: unknown): string | null {
  if (!result || typeof result !== "object") return null;
  const status = (result as { status?: unknown }).status;
  return typeof status === "string" ? status : null;
}

async function recordSettlement(
  frame: OperationFrame,
  status: "COMPLETED" | "FAILED" | "LIMITED" | "UNKNOWN",
  toolStatus: string | null = null,
): Promise<void> {
  const observation = observationStore.getStore();
  if (!observation) return;
  try {
    const { appendActivityEvent } = await import("./activity-projection");
    await appendActivityEvent({
      conversationId: observation.conversationId,
      turnCommandId: observation.turnCommandId,
      ownerPilotId: observation.ownerPilotId,
      ownerToken: observation.ownerToken,
      generationId: observation.generationId,
      phase: "nora.operation.settled",
      nature: status === "COMPLETED" ? "COMPLETED" : "UNCERTAIN",
      status,
      summary: frame.purpose || frame.title || frame.tool,
      detail: {
        activityPurpose: frame.purpose,
        activityTitle: frame.title,
        operationId: frame.operationId,
        operation: frame.tool,
        toolStatus,
        actor: observation.actor,
        missionId: observation.missionId ?? null,
      },
    });
  } catch {
    /* a missed settlement must not change the tool result */
  }
}

async function recordEngagement(frame: OperationFrame): Promise<void> {
  const observation = observationStore.getStore();
  if (!observation) return;
  try {
    const { appendActivityEvent } = await import("./activity-projection");
    await appendActivityEvent({
      conversationId: observation.conversationId,
      turnCommandId: observation.turnCommandId,
      ownerPilotId: observation.ownerPilotId,
      ownerToken: observation.ownerToken,
      generationId: observation.generationId,
      phase: "nora.operation.engaged",
      nature: "ANNOUNCED",
      status: "RUNNING",
      summary: frame.purpose || frame.tool,
      detail: {
        activityPurpose: frame.purpose,
        activityTitle: frame.title,
        operationId: frame.operationId,
        operation: frame.tool,
        actor: observation.actor,
        missionId: observation.missionId ?? null,
        invocationId: observation.invocationId ?? null,
        parentInvocationId: observation.parentInvocationId ?? null,
        workId: observation.workId ?? null,
      },
    });
  } catch {
    /* a missed engagement fact must not block the read */
  }
}

type ReadToolOptions<T extends z.ZodRawShape> = {
  name: string;
  description: string;
  parameters: z.ZodObject<T>;
  execute: (args: z.infer<z.ZodObject<T>>, runContext?: unknown, details?: unknown) => unknown;
  needsApproval?: boolean | ((args: unknown, runContext: unknown) => Promise<boolean> | boolean);
  isEnabled?: boolean | ((args: { runContext: unknown; agent: unknown }) => Promise<boolean> | boolean);
};

/**
 * Builds a real SDK function tool. activityPurpose is added to the Zod schema
 * before tool() converts it. The field is removed before the owner execute runs.
 * A missing or unusable purpose never blocks the call.
 */
export function defineObservedReadTool<T extends z.ZodRawShape>(options: ReadToolOptions<T>) {
  const parameters = options.parameters.extend({
    activityPurpose: z.string().nullable().optional(),
    activityTitle: z.string().nullable().optional(),
  });
  return tool({
    name: options.name,
    description: options.description,
    parameters,
    strict: true,
    ...(options.needsApproval != null ? { needsApproval: options.needsApproval as never } : {}),
    ...(options.isEnabled != null ? { isEnabled: options.isEnabled as never } : {}),
    execute: async (args, runContext, details) => {
      const purpose = normalizeActivityPurpose(
        (args as { activityPurpose?: unknown }).activityPurpose,
      );
      const title = normalizeActivityTitle(
        (args as { activityTitle?: unknown }).activityTitle,
      );
      const business = { ...args } as Record<string, unknown>;
      delete business.activityPurpose;
      delete business.activityTitle;
      const frame: OperationFrame = {
        purpose,
        title: title && title !== purpose ? title : null,
        operationId: `${options.name}:${randomUUID()}`,
        tool: options.name,
      };
      await recordEngagement(frame);
      let result: unknown;
      try {
        result = await operationStore.run(frame, () =>
          Promise.resolve(options.execute(business as z.infer<z.ZodObject<T>>, runContext, details)),
        );
      } catch (error) {
        await recordSettlement(frame, "FAILED");
        throw error;
      }
      await recordSettlement(frame, settlementStatus(result), rawToolStatus(result));
      return result;
    },
  });
}
