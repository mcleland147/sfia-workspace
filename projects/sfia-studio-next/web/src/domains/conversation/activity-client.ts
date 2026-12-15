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
  let degraded = false;
  for (let page = 0; page < 40; page += 1) {
    let body: ActivityClientPage | null = null;
    try {
      body = await readActivityPage(`${baseUrl}${activityPageQuery(after > 0 ? after : undefined)}`, signal);
    } catch {
      return { events, complete: false, startedAt, closedAt, turnStatus, turnCommandId };
    }
    if (!body) {
      return { events, complete: false, startedAt, closedAt, turnStatus, turnCommandId };
    }
    startedAt = body.startedAt ?? startedAt;
    closedAt = body.closedAt ?? closedAt;
    turnStatus = typeof body.turnStatus === "string" ? body.turnStatus : turnStatus;
    turnCommandId = body.turnCommandId ?? turnCommandId;
    if (body.degraded === true) degraded = true;
    const batch = body.events ?? [];
    if (batch.length === 0 && after > 0) {
      return {
        events,
        complete: body.hasMore !== true && !degraded,
        startedAt,
        closedAt,
        turnStatus,
        turnCommandId,
      };
    }
    events.push(...batch);
    if (body.hasMore !== true || body.nextAfterSequence == null) {
      return {
        events,
        complete: body.hasMore !== true && !degraded,
        startedAt,
        closedAt,
        turnStatus,
        turnCommandId,
      };
    }
    if (body.nextAfterSequence <= after) {
      return { events, complete: false, startedAt, closedAt, turnStatus, turnCommandId };
    }
    after = body.nextAfterSequence;
  }
  return { events, complete: false, startedAt, closedAt, turnStatus, turnCommandId };
}

export type ActivityFollowUpdate = {
  events: ActivityClientEvent[];
  startedAt: string | null;
  closedAt: string | null;
  complete: boolean;
  freshness: "available" | "unavailable" | "incomplete";
};

/**
 * One in-flight read per follower. A terminal request waits for the current
 * page, then drains from the last accepted cursor. It is never dropped.
 */
export function followTurnActivity(input: {
  resolveTurn: (signal?: AbortSignal) => Promise<string | null>;
  pageUrl: (turnId: string, afterSequence?: number) => string;
  acceptTurn: (turnId: string | null) => boolean;
  hidden?: () => boolean;
  intervalMs?: number;
  readPage?: (url: string, signal?: AbortSignal) => Promise<ActivityClientPage | null>;
  onUpdate: (update: ActivityFollowUpdate) => void;
}): { requestTerminal: () => Promise<void>; stop: () => void } {
  const readPage = input.readPage ?? readActivityPage;
  const intervalMs = input.intervalMs ?? 800;
  let cursor = 0;
  let stopped = false;
  let terminalWanted = false;
  let inFlight: Promise<void> | null = null;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let events: ActivityClientEvent[] = [];
  let startedAt: string | null = null;
  let closedAt: string | null = null;
  let turnId: string | null = null;
  const abort = new AbortController();

  function publish(freshness: ActivityFollowUpdate["freshness"], complete: boolean) {
    if (stopped) return;
    input.onUpdate({
      events: [...events],
      startedAt,
      closedAt,
      complete,
      freshness,
    });
  }

  function clearTimer() {
    if (timer != null) {
      clearTimeout(timer);
      timer = null;
    }
  }

  function arm() {
    if (stopped || terminalWanted) return;
    clearTimer();
    timer = setTimeout(() => {
      void poll();
    }, intervalMs);
  }

  function resolveTurnBounded(): Promise<string | null> {
    const request = new AbortController();
    const onParent = () => request.abort();
    if (abort.signal.aborted) return Promise.resolve(null);
    abort.signal.addEventListener("abort", onParent);
    const timer = setTimeout(() => request.abort(), 4000);
    return input.resolveTurn(request.signal).then(
      (value) => {
        clearTimeout(timer);
        abort.signal.removeEventListener("abort", onParent);
        return value;
      },
      () => {
        clearTimeout(timer);
        abort.signal.removeEventListener("abort", onParent);
        return null;
      },
    );
  }

  async function readAccepted(after: number): Promise<ActivityClientPage | null | "rejected"> {
    if (!turnId || !input.acceptTurn(turnId)) return "rejected";
    const request = new AbortController();
    const onParent = () => request.abort();
    if (abort.signal.aborted) return null;
    abort.signal.addEventListener("abort", onParent);
    const timer = setTimeout(() => request.abort(), 4000);
    let page: ActivityClientPage | null = null;
    try {
      page = await readPage(input.pageUrl(turnId, after > 0 ? after : undefined), request.signal);
    } catch {
      page = null;
    } finally {
      clearTimeout(timer);
      abort.signal.removeEventListener("abort", onParent);
    }
    if (!page) return null;
    if (!input.acceptTurn(page.turnCommandId ?? turnId)) return "rejected";
    if (page.turnCommandId && page.turnCommandId !== turnId) return "rejected";
    return page;
  }

  function applyPage(page: ActivityClientPage): { more: boolean; stuck: boolean } {
    startedAt = page.startedAt ?? startedAt;
    closedAt = page.closedAt ?? closedAt;
    const before = cursor;
    const batch = page.events ?? [];
    events = mergeActivityEvents(events, batch);
    const next = page.nextAfterSequence;
    if (typeof next === "number" && next > cursor) cursor = next;
    else {
      const last = batch.at(-1)?.sequence;
      if (last != null && last > cursor) cursor = last;
    }
    if (page.hasMore !== true) return { more: false, stuck: false };
    if (cursor <= before) return { more: false, stuck: true };
    return { more: true, stuck: false };
  }

  async function poll() {
    if (stopped || terminalWanted) return;
    if (input.hidden?.()) {
      arm();
      return;
    }
    if (inFlight) return;
    const run = (async () => {
      try {
        turnId = turnId ?? (await resolveTurnBounded());
        if (!turnId || !input.acceptTurn(turnId)) return;
        const page = await readAccepted(cursor);
        if (page === "rejected" || stopped) return;
        if (!page) {
          publish(events.length > 0 ? "unavailable" : "unavailable", false);
          return;
        }
        const applied = applyPage(page);
        publish(applied.stuck ? "incomplete" : "available", !applied.more);
        if (applied.more && !terminalWanted && !stopped) {
          const next = await readAccepted(cursor);
          if (next && next !== "rejected") {
            const again = applyPage(next);
            publish(again.stuck ? "incomplete" : "available", !again.more);
          }
        }
      } catch {
        publish("unavailable", false);
      }
    })();
    inFlight = run;
    try {
      await run;
    } finally {
      if (inFlight === run) inFlight = null;
    }
    if (!stopped && !terminalWanted) arm();
  }

  async function drain() {
    terminalWanted = true;
    clearTimer();
    if (inFlight) await inFlight;
    if (stopped) return;
    turnId = turnId ?? (await resolveTurnBounded());
    if (!turnId || !input.acceptTurn(turnId)) return;
    let complete = false;
    for (let page = 0; page < 40; page += 1) {
      const body = await readAccepted(cursor);
      if (body === "rejected") return;
      if (!body) break;
      const applied = applyPage(body);
      if (applied.stuck) break;
      if (!applied.more) {
        complete = true;
        break;
      }
    }
    publish(complete ? "available" : "incomplete", complete);
  }

  void poll();
  return {
    requestTerminal: () => {
      const timer = setTimeout(() => abort.abort(), 12000);
      return drain()
        .catch(() => undefined)
        .finally(() => clearTimeout(timer));
    },
    stop: () => {
      stopped = true;
      clearTimer();
      abort.abort();
    },
  };
}
