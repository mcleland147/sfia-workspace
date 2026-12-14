"use client";

export type ActivityClientEvent = {
  sequence: number;
  nature: string;
  status: string;
  summary: string;
  phase: string;
  sourceRef?: string | null;
  detail?: Record<string, unknown> | null;
  createdAt?: string;
};

export type ActivityClientPage = {
  events?: ActivityClientEvent[];
  turnCommandId?: string;
  turnStatus?: string | null;
  hasMore?: boolean;
  nextAfterSequence?: number | null;
  startedAt?: string | null;
  closedAt?: string | null;
  degraded?: boolean;
};

export function activityPageQuery(afterSequence?: number): string {
  const query = new URLSearchParams();
  query.set("limit", "100");
  if (afterSequence != null && afterSequence > 0) {
    query.set("afterSequence", String(afterSequence));
  }
  return `?${query.toString()}`;
}

export function mergeActivityEvents(
  previous: ActivityClientEvent[],
  batch: ActivityClientEvent[],
): ActivityClientEvent[] {
  const bySequence = new Map<number, ActivityClientEvent>();
  for (const event of previous) bySequence.set(event.sequence, event);
  for (const event of batch) bySequence.set(event.sequence, event);
  return [...bySequence.values()].sort((left, right) => left.sequence - right.sequence);
}

export async function readActivityPage(
  url: string,
  signal?: AbortSignal,
): Promise<ActivityClientPage | null> {
  const response = await fetch(url, { signal });
  if (!response.ok) return null;
  const body = (await response.json()) as unknown;
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const page = body as ActivityClientPage;
  if (!Array.isArray(page.events)) return null;
  return page;
}

/** Follows the cursor. Stops if the cursor does not advance. Does not replace a partial read with silence. */
export async function drainActivityPages(
  baseUrl: string,
  startAfter = 0,
  signal?: AbortSignal,
): Promise<{
  events: ActivityClientEvent[];
  complete: boolean;
  startedAt: string | null;
  closedAt: string | null;
  turnStatus: string | null;
  turnCommandId: string | null;
}> {
  const events: ActivityClientEvent[] = [];
  let after = startAfter > 0 ? startAfter : 0;
  let startedAt: string | null = null;
  let closedAt: string | null = null;
  let turnStatus: string | null = null;
  let turnCommandId: string | null = null;
  for (let page = 0; page < 40; page += 1) {
    const body = await readActivityPage(`${baseUrl}${activityPageQuery(after > 0 ? after : undefined)}`, signal);
    if (!body) {
      return { events, complete: false, startedAt, closedAt, turnStatus, turnCommandId };
    }
    startedAt = body.startedAt ?? startedAt;
    closedAt = body.closedAt ?? closedAt;
    turnStatus = typeof body.turnStatus === "string" ? body.turnStatus : turnStatus;
    turnCommandId = body.turnCommandId ?? turnCommandId;
    events.push(...(body.events ?? []));
    if (body.hasMore !== true || body.nextAfterSequence == null) {
      return { events, complete: body.hasMore !== true, startedAt, closedAt, turnStatus, turnCommandId };
    }
    if (body.nextAfterSequence <= after) {
      return { events, complete: false, startedAt, closedAt, turnStatus, turnCommandId };
    }
    after = body.nextAfterSequence;
  }
  return { events, complete: false, startedAt, closedAt, turnStatus, turnCommandId };
}
