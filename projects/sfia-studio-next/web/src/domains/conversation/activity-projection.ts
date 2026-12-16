import { and, asc, desc, eq, gt, inArray, sql } from "drizzle-orm";
import { db } from "@/db/client";
import { conversationTurnCommands, conversations, noraActivityEvents, projects } from "@/db/schema";
import { StudioError } from "@/lib/http-errors";
import { newId } from "@/lib/ids";
import { publicAllocationFact } from "./activity-labels";

export type ActivityNature = "ANNOUNCED" | "OBSERVED" | "COMPLETED" | "UNCERTAIN";
export type ActivityStatus = "RUNNING" | "COMPLETED" | "FAILED" | "LIMITED" | "UNKNOWN";

/** Terminal objective line. A missing qualification is not a completed objective. */
export function terminalObjectiveActivity(input: {
  replyStatus: string;
  suspended: boolean;
  suspendReason: string | null;
}): { nature: ActivityNature; status: ActivityStatus; summary: string } {
  if (input.replyStatus === "UNKNOWN") {
    return {
      nature: "UNCERTAIN",
      status: "UNKNOWN",
      summary: "Résultat du tour inconnu",
    };
  }
  if (input.replyStatus === "FAILED") {
    return {
      nature: "UNCERTAIN",
      status: "FAILED",
      summary: "Échec technique du tour",
    };
  }
  if (input.replyStatus === "INTERRUPTED") {
    return {
      nature: "UNCERTAIN",
      status: "LIMITED",
      summary: "Tour interrompu",
    };
  }
  if (input.suspended) {
    return {
      nature: "UNCERTAIN",
      status: "LIMITED",
      summary: `Travail cognitif suspendu (${input.suspendReason ?? "LIMIT"})`,
    };
  }
  return {
    nature: "COMPLETED",
    status: "COMPLETED",
    summary: "Orientation du travail terminée",
  };
}

export type ActivityEventInput = {
  conversationId: string;
  turnCommandId: string;
  ownerPilotId: string;
  generationId?: string | null;
  phase: string;
  nature: ActivityNature;
  status: ActivityStatus;
  summary: string;
  detail?: Record<string, unknown>;
  sourceRef?: string | null;
  /** When provided, must match current turn ownerToken (fencing). */
  ownerToken?: string | null;
};

/**
 * Append a functional activity event. Never invents percentages or private chain-of-thought.
 * GET-side consumers must treat ANNOUNCED ≠ OBSERVED.
 * Sequence is allocated under turn lock to survive concurrent writers (unique turn+seq).
 */
/**
 * Record each activity fact on its own. One failure must not drop the facts that follow.
 * Missed lines stay available to the caller; this function does not invent a confirmation.
 */
export async function appendActivityFactsSafely<T>(
  facts: T[],
  append: (fact: T) => Promise<void>,
): Promise<{ recorded: number; missed: T[] }> {
  const missed: T[] = [];
  let recorded = 0;
  for (const fact of facts) {
    try {
      await append(fact);
      recorded += 1;
    } catch {
      missed.push(fact);
    }
  }
  return { recorded, missed };
}

export async function appendActivityEvent(input: ActivityEventInput) {
  return db.transaction(async (tx) => {
    await tx.execute(
      sql`select id from conversation_turn_commands
          where id = ${input.turnCommandId}
          for update`,
    );
    const turn = (
      await tx
        .select()
        .from(conversationTurnCommands)
        .where(eq(conversationTurnCommands.id, input.turnCommandId))
        .limit(1)
    )[0];
    if (!turn) throw new StudioError("NOT_FOUND", "Tour introuvable");
    if (turn.conversationId !== input.conversationId) {
      throw new StudioError("ACCESS_DENIED", "Tour/conversation incohérents");
    }
    if (turn.ownerPilotId !== input.ownerPilotId) {
      throw new StudioError("ACCESS_DENIED", "Tour d'un autre Pilote");
    }
    if (input.ownerToken != null && turn.ownerToken && input.ownerToken !== turn.ownerToken) {
      throw new StudioError("ACCESS_DENIED", "OwnerToken invalide — fencing activité");
    }

    const last = (
      await tx
        .select({ sequence: noraActivityEvents.sequence })
        .from(noraActivityEvents)
        .where(eq(noraActivityEvents.turnCommandId, input.turnCommandId))
        .orderBy(desc(noraActivityEvents.sequence))
        .limit(1)
    )[0];
    const sequence = (last?.sequence ?? 0) + 1;
    const id = newId("nact");
    // Strip obvious secrets from summary/detail before persistence.
    const safeSummary = input.summary
      .replace(/\bsk-[A-Za-z0-9]{20,}\b/g, "[REDACTED]")
      .slice(0, 500);
    await tx.insert(noraActivityEvents).values({
      id,
      conversationId: input.conversationId,
      turnCommandId: input.turnCommandId,
      ownerPilotId: input.ownerPilotId,
      generationId: input.generationId ?? turn.generationId ?? null,
      sequence,
      phase: input.phase.slice(0, 80),
      nature: input.nature,
      status: input.status,
      summary: safeSummary,
      detailJson: JSON.stringify(input.detail ?? {}),
      sourceRef: input.sourceRef ?? null,
      createdAt: new Date(),
    });
    return { id, sequence };
  });
}

/**
 * Pilot → project → conversation → turn.
 * ownerPilotId alone is not enough: the same Pilote must not read another project's turn.
 */
export async function assertProjectTurnActivityAccess(input: {
  ownerPilotId: string;
  projectId: string;
  turnCommandId: string;
}): Promise<void> {
  const project = (
    await db.select().from(projects).where(eq(projects.id, input.projectId)).limit(1)
  )[0];
  if (!project) throw new StudioError("NOT_FOUND", "Projet introuvable");
  if (project.ownerPilotId !== input.ownerPilotId) {
    throw new StudioError("ACCESS_DENIED", "Projet d'un autre Pilote");
  }

  const turn = (
    await db
      .select()
      .from(conversationTurnCommands)
      .where(eq(conversationTurnCommands.id, input.turnCommandId))
      .limit(1)
  )[0];
  if (!turn) throw new StudioError("NOT_FOUND", "Tour introuvable");
  if (turn.ownerPilotId !== input.ownerPilotId) {
    throw new StudioError("ACCESS_DENIED", "Tour d'un autre Pilote");
  }

  const conv = (
    await db.select().from(conversations).where(eq(conversations.id, turn.conversationId)).limit(1)
  )[0];
  if (!conv || conv.projectId !== input.projectId) {
    throw new StudioError("ACCESS_DENIED", "Tour hors projet");
  }
}

const PUBLIC_DETAIL_KEYS = [
  "kind",
  "coverage",
  "title",
  "ref",
  "operation",
  "activityPurpose",
  "activityTitle",
  "actor",
  "operationId",
  "invocationId",
  "missionId",
  "workId",
  "occurredAt",
  "version",
  "ranges",
  "disposition",
  "openUrl",
  "objective",
  "expectedResult",
  "modelRequested",
  "modelAdmitted",
  "modelApplied",
  "proposedModel",
  "proposedEffort",
  "admittedModel",
  "admittedEffort",
  "effort",
  "parentMissionId",
  "recovered",
  "limit",
  "allocationRole",
  "ownerRef",
  "subjectTitle",
] as const;

const OWNER_REF_PUBLIC = /^(acq|subj|ksr|dec|doc|rev|opn)_[A-Za-z0-9-]{8,80}$/;

const TERMINAL_TURN = new Set([
  "COMPLETE",
  "COMPLETED",
  "FAILED",
  "INTERRUPTED",
  "CANCELLED",
  "SUSPENDED",
  "DONE",
  "SUCCEEDED",
]);

function redactPublicText(value: string): string {
  return value
    .replace(/\bsk-[A-Za-z0-9]{8,}\b/g, "[REDACTED]")
    .replace(/\bBearer\s+[A-Za-z0-9._\-]{8,}/gi, "[REDACTED]");
}

function publicUrl(value: string): string | null {
  try {
    const url = new URL(redactPublicText(value).slice(0, 500));
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (url.username || url.password) return null;
    if (/token|secret|ownerToken|api[_-]?key/i.test(`${url.search}${url.pathname}`)) return null;
    return url.toString();
  } catch {
    return null;
  }
}

function publicRanges(value: unknown): Array<{ start: number; end: number }> | null {
  if (!Array.isArray(value) || value.length > 12) return null;
  const ranges: Array<{ start: number; end: number }> = [];
  for (const item of value) {
    if (!item || typeof item !== "object" || Array.isArray(item)) return null;
    const record = item as Record<string, unknown>;
    if (Object.keys(record).some((key) => key !== "start" && key !== "end")) return null;
    if (typeof record.start !== "number" || typeof record.end !== "number") return null;
    if (!Number.isFinite(record.start) || !Number.isFinite(record.end)) return null;
    ranges.push({ start: record.start, end: record.end });
  }
  return ranges;
}

/** Public activity detail. Only listed primitives, and a checked range list, leave the server. */
export function projectPublicActivityDetail(raw: Record<string, unknown>): Record<string, unknown> {
  const detail: Record<string, unknown> = {};
  for (const key of PUBLIC_DETAIL_KEYS) {
    const value = raw[key];
    if (value == null) continue;
    if (key === "ranges") {
      const ranges = publicRanges(value);
      if (ranges) detail.ranges = ranges;
      continue;
    }
    if (key === "openUrl" && typeof value === "string") {
      const url = publicUrl(value);
      if (url) detail.openUrl = url;
      continue;
    }
    if (key === "allocationRole") {
      if (value === "PRIMARY" || value === "COMPLEMENTARY") detail.allocationRole = value;
      continue;
    }
    if (key === "ownerRef") {
      if (typeof value === "string" && OWNER_REF_PUBLIC.test(value)) detail.ownerRef = value;
      continue;
    }
    if (key === "subjectTitle" && typeof value === "string") {
      const title = redactPublicText(value).trim().slice(0, 160);
      if (title && !/^(acq|subj|ksr|tcmd|op)_/i.test(title) && !/token|secret/i.test(title)) {
        detail.subjectTitle = title;
      }
      continue;
    }
    if (typeof value === "string") detail[key] = redactPublicText(value).slice(0, 500);
    else if (typeof value === "number" && Number.isFinite(value)) detail[key] = value;
    else if (typeof value === "boolean") detail[key] = value;
  }
  const allocationFact = publicAllocationFact(raw);
  if (allocationFact) detail.allocationFact = allocationFact;
  return detail;
}

export function parseActivityReadQuery(url: URL): { afterSequence?: number; limit: number } {
  const afterRaw = url.searchParams.get("afterSequence");
  let afterSequence: number | undefined;
  if (afterRaw != null && afterRaw !== "") {
    if (!/^\d{1,15}$/.test(afterRaw)) {
      throw new StudioError("INVALID_REQUEST", "afterSequence invalide");
    }
    afterSequence = Number(afterRaw);
    if (!Number.isSafeInteger(afterSequence)) {
      throw new StudioError("INVALID_REQUEST", "afterSequence invalide");
    }
  }
  const limitRaw = url.searchParams.get("limit");
  if (limitRaw == null || limitRaw === "") return { afterSequence, limit: 100 };
  if (!/^[1-9]\d{0,5}$/.test(limitRaw)) {
    throw new StudioError("INVALID_REQUEST", "limit invalide");
  }
  return { afterSequence, limit: Math.min(Number(limitRaw), 200) };
}

export async function listActivityEvents(input: {
  ownerPilotId: string;
  turnCommandId: string;
  afterSequence?: number;
  /** When set, return at most this many events and signal continuation. */
  limit?: number;
}) {
  const turn = (
    await db
      .select()
      .from(conversationTurnCommands)
      .where(eq(conversationTurnCommands.id, input.turnCommandId))
      .limit(1)
  )[0];
  if (!turn) throw new StudioError("NOT_FOUND", "Tour introuvable");
  if (turn.ownerPilotId !== input.ownerPilotId) {
    throw new StudioError("ACCESS_DENIED", "Tour d'un autre Pilote");
  }

  const cap =
    input.limit != null && input.limit > 0 ? Math.min(Math.floor(input.limit), 200) : null;
  const where = and(
    eq(noraActivityEvents.turnCommandId, input.turnCommandId),
    ...(input.afterSequence != null
      ? [gt(noraActivityEvents.sequence, input.afterSequence)]
      : []),
  );
  const ordered = db
    .select()
    .from(noraActivityEvents)
    .where(where)
    .orderBy(asc(noraActivityEvents.sequence));
  const fetched = cap != null ? await ordered.limit(cap + 1) : await ordered;
  const hasMore = cap != null && fetched.length > cap;
  const rows = hasMore ? fetched.slice(0, cap!) : fetched;
  let degraded = false;
  const events = rows.map((r) => {
    let raw: Record<string, unknown> = {};
    let readable = true;
    try {
      const parsed = JSON.parse(r.detailJson || "{}") as unknown;
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) readable = false;
      else raw = parsed as Record<string, unknown>;
    } catch {
      readable = false;
    }
    if (!readable) degraded = true;
    const detail = projectPublicActivityDetail(raw);
    const actor = detail.actor;
    return {
      id: r.id,
      sequence: r.sequence,
      phase: r.phase,
      nature: r.nature,
      status: r.status,
      summary: redactPublicText(r.summary),
      detail,
      detailReadable: readable,
      sourceRef: r.sourceRef,
      createdAt: r.createdAt.toISOString(),
      recordedAt: r.createdAt.toISOString(),
      occurredAt: typeof detail.occurredAt === "string" ? detail.occurredAt : null,
      actor:
        actor === "NORA" || actor === "SPECIALIST" || actor === "STUDIO" || actor === "UNKNOWN"
          ? actor
          : "UNKNOWN",
      operationRef: typeof detail.operationId === "string" ? detail.operationId : null,
      invocationRef: typeof detail.invocationId === "string" ? detail.invocationId : null,
      missionRef: typeof detail.missionId === "string" ? detail.missionId : null,
      workRef: typeof detail.workId === "string" ? detail.workId : null,
    };
  });
  let closedAt: string | null = null;
  if (TERMINAL_TURN.has(turn.status)) {
    const objective = (
      await db
        .select({ createdAt: noraActivityEvents.createdAt })
        .from(noraActivityEvents)
        .where(
          and(
            eq(noraActivityEvents.turnCommandId, input.turnCommandId),
            eq(noraActivityEvents.phase, "nora.objective"),
            inArray(noraActivityEvents.status, ["COMPLETED", "FAILED", "LIMITED", "UNKNOWN"]),
          ),
        )
        .orderBy(desc(noraActivityEvents.sequence))
        .limit(1)
    )[0];
    closedAt = objective?.createdAt.toISOString() ?? null;
  }

  return {
    turnCommandId: turn.id,
    turnStatus: turn.status,
    generationId: turn.generationId,
    startedAt: turn.createdAt.toISOString(),
    closedAt,
    hasMore,
    nextAfterSequence: rows.at(-1)?.sequence ?? null,
    degraded,
    events,
  };
}

/**
 * Stamp the conversational close onto the stored projection.
 * A malformed payload is left unchanged so the terminal commit can still succeed.
 */
export function stampTurnProjectionClock(
  resultJson: string | null,
  startedAt: string,
  closedAt: string,
): string | null {
  if (!resultJson) return resultJson;
  try {
    const parsed = JSON.parse(resultJson) as Record<string, unknown>;
    const projection = parsed.turnProjection;
    if (!projection || typeof projection !== "object" || Array.isArray(projection)) return resultJson;
    parsed.turnProjection = {
      ...(projection as Record<string, unknown>),
      activityStartedAt: startedAt,
      activityClosedAt: closedAt,
    };
    return JSON.stringify(parsed);
  } catch {
    return resultJson;
  }
}

export function readStampedActivityClock(resultJson: string | null): {
  startedAt: string | null;
  closedAt: string | null;
} {
  if (!resultJson) return { startedAt: null, closedAt: null };
  try {
    const parsed = JSON.parse(resultJson) as {
      turnProjection?: { activityStartedAt?: unknown; activityClosedAt?: unknown };
    };
    const view = parsed.turnProjection;
    return {
      startedAt: typeof view?.activityStartedAt === "string" ? view.activityStartedAt : null,
      closedAt: typeof view?.activityClosedAt === "string" ? view.activityClosedAt : null,
    };
  } catch {
    return { startedAt: null, closedAt: null };
  }
}

/** Owner close of a turn: the terminal objective fact, not the lease timestamp. */
export async function terminalObjectiveCloses(turnIds: string[]): Promise<Map<string, string>> {
  if (turnIds.length === 0) return new Map();
  const rows = await db
    .select({
      turnCommandId: noraActivityEvents.turnCommandId,
      createdAt: noraActivityEvents.createdAt,
    })
    .from(noraActivityEvents)
    .where(
      and(
        inArray(noraActivityEvents.turnCommandId, turnIds),
        eq(noraActivityEvents.phase, "nora.objective"),
        inArray(noraActivityEvents.status, ["COMPLETED", "FAILED", "LIMITED", "UNKNOWN"]),
      ),
    );
  const closes = new Map<string, string>();
  for (const row of rows) {
    const iso = row.createdAt.toISOString();
    const previous = closes.get(row.turnCommandId);
    if (!previous || iso > previous) closes.set(row.turnCommandId, iso);
  }
  return closes;
}

/** Compact projection for UI — delegated to product labels (no SDK dumps). */
export { compactActivitySummary, projectActivityLabel, buildActivitySteps } from "./activity-labels";
