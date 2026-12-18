import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { tool } from "@openai/agents";
import {
  defineObservedReadTool,
  normalizeActivityPurpose,
  runWithActivityObservation,
} from "@/domains/conversation/activity-purpose";
import {
  parseActivityReadQuery,
  projectPublicActivityDetail,
  stampTurnProjectionClock,
} from "@/domains/conversation/activity-projection";
import { followTurnActivity } from "@/domains/conversation/activity-client";
import { StudioError } from "@/lib/http-errors";

describe("activity purpose on a real SDK tool", () => {
  it("bounds and redacts a purpose without inventing one", () => {
    expect(normalizeActivityPurpose("  Vérifier la séparation.  ")).toBe("Vérifier la séparation.");
    expect(normalizeActivityPurpose("")).toBeNull();
    expect(normalizeActivityPurpose(null)).toBeNull();
    expect(normalizeActivityPurpose("clé sk-abcdefghijklmnopqrstuvwxyz")).toContain("[REDACTED]");
    expect(normalizeActivityPurpose("é".repeat(300))).toBeNull();
    const sentence = `${"vérifier ".repeat(40)}la limite`;
    const bounded = normalizeActivityPurpose(sentence);
    expect(bounded).toBeTruthy();
    expect(bounded!.endsWith(" ")).toBe(false);
    expect(bounded!.split(" ").every((word) => sentence.includes(word))).toBe(true);
  });

  it("exposes activityPurpose on the strict schema and strips it before the owner", async () => {
    const seen: unknown[] = [];
    const sdkTool = defineObservedReadTool({
      name: "read_git_file",
      description: "Lit un fichier",
      parameters: z.object({ path: z.string() }),
      execute: async (args) => {
        seen.push(args);
        return { status: "DENIED" };
      },
    });
    const built = tool({
      name: "untouched",
      description: "sans finalité",
      parameters: z.object({ path: z.string() }),
      execute: async () => "ok",
    });
    const schema = sdkTool.parameters as { properties?: Record<string, unknown>; required?: string[] };
    expect(schema.properties?.activityPurpose).toBeTruthy();
    expect(schema.properties?.activityTitle).toBeTruthy();
    expect(schema.required).toContain("activityPurpose");
    expect(schema.required).toContain("activityTitle");
    expect((built.parameters as { properties?: Record<string, unknown> }).properties?.activityPurpose).toBeUndefined();

    const invoke = sdkTool.invoke as unknown as (ctx: unknown, input: string) => Promise<{ status: string }>;
    const omitted = await invoke({}, JSON.stringify({ path: "a.ts" }));
    const stated = await invoke(
      {},
      JSON.stringify({ path: "b.ts", activityPurpose: "Vérifier la persistance" }),
    );
    const empty = await invoke({}, JSON.stringify({ path: "c.ts", activityPurpose: null }));
    const long = await invoke({}, JSON.stringify({ path: "d.ts", activityPurpose: "x".repeat(400) }));
    expect(omitted.status).toBe("DENIED");
    expect(seen.map((item) => (item as { path: string }).path)).toEqual(["a.ts", "b.ts", "c.ts", "d.ts"]);
    expect(seen.every((item) => !("activityPurpose" in (item as object)))).toBe(true);
    expect(seen.every((item) => !("activityTitle" in (item as object)))).toBe(true);
    expect(stated.status).toBe("DENIED");
    expect(empty.status).toBe("DENIED");
    expect(long.status).toBe("DENIED");
  });

  it("does not mark a refused tool result as a successful purpose by itself", async () => {
    const sdkTool = defineObservedReadTool({
      name: "read_project_document_revision",
      description: "Lit un document",
      parameters: z.object({ documentId: z.string() }),
      execute: async () => ({ status: "DENIED", reason: "ACCESS_DENIED" }),
    });
    const result = (await (sdkTool.invoke as unknown as (ctx: unknown, input: string) => Promise<{ status: string }>)(
      {},
      JSON.stringify({ documentId: "doc_1", activityPurpose: "Relire le contrat" }),
    ));
    expect(result.status).toBe("DENIED");
  });

  it("keeps two operations from sharing a purpose", async () => {
    const purposes: Array<string | null> = [];
    const { currentActivityPurpose } = await import("@/domains/conversation/activity-purpose");
    const sdkTool = defineObservedReadTool({
      name: "read_git_file",
      description: "Lit un fichier",
      parameters: z.object({ path: z.string() }),
      execute: async () => {
        purposes.push(currentActivityPurpose());
        return "ok";
      },
    });
    const invoke = sdkTool.invoke as (ctx: unknown, input: string) => Promise<unknown>;
    await invoke({}, JSON.stringify({ path: "a.ts", activityPurpose: "Première lecture" }));
    await invoke({}, JSON.stringify({ path: "b.ts", activityPurpose: "Seconde lecture" }));
    expect(purposes).toEqual(["Première lecture", "Seconde lecture"]);
    expect(currentActivityPurpose()).toBeNull();
  });
});

describe("activity read contract", () => {
  it("rejects a limit that would bypass the page cap", () => {
    expect(parseActivityReadQuery(new URL("http://local/activity")).limit).toBe(100);
    expect(parseActivityReadQuery(new URL("http://local/activity?limit=240")).limit).toBe(200);
    expect(() => parseActivityReadQuery(new URL("http://local/activity?limit=0"))).toThrow(StudioError);
    expect(() => parseActivityReadQuery(new URL("http://local/activity?afterSequence=1.5"))).toThrow(StudioError);
    expect(() => parseActivityReadQuery(new URL("http://local/activity?afterSequence=999999999999999999"))).toThrow(
      StudioError,
    );
  });

  it("keeps allocationRole through public activity detail projection", () => {
    const projected = projectPublicActivityDetail({
      allocationRole: "COMPLEMENTARY",
      admittedModel: "gpt-6.1-terra",
      admittedEffort: "medium",
      allocationFact: "Proposition admise",
      ownerToken: "secret",
    });
    expect(projected.allocationRole).toBe("COMPLEMENTARY");
    expect(projected.admittedModel).toBe("gpt-6.1-terra");
    expect(projected.ownerToken).toBeUndefined();
    expect(
      projectPublicActivityDetail({
        allocationRole: "SIDE_CHANNEL",
        admittedModel: "gpt-6-luna",
      }).allocationRole,
    ).toBeUndefined();
  });

  it("drops nested secrets inside an allowed field", () => {
    const detail = projectPublicActivityDetail({
      coverage: "CONSULTED",
      activityPurpose: "Lire le journal",
      ownerToken: "secret-token",
      ranges: [{ start: 0, end: 10, ownerToken: "nested", prompt: "hidden" }],
      openUrl: "https://example.test/doc?token=abc",
    });
    expect(detail.coverage).toBe("CONSULTED");
    expect(detail.ownerToken).toBeUndefined();
    expect(
      projectPublicActivityDetail({
        admittedModel: "gpt-6-luna",
        admittedEffort: "medium",
        ownerToken: "secret",
      }),
    ).toEqual({ admittedModel: "gpt-6-luna", admittedEffort: "medium" });
    expect(detail.ranges).toBeUndefined();
    expect(detail.openUrl).toBeUndefined();
    const safe = projectPublicActivityDetail({
      ranges: [{ start: 0, end: 40 }],
      openUrl: "https://example.test/doc",
    });
    expect(safe.ranges).toEqual([{ start: 0, end: 40 }]);
    expect(safe.openUrl).toBe("https://example.test/doc");
  });

  it("stamps the conversational close without breaking a malformed payload", () => {
    const stamped = stampTurnProjectionClock(
      JSON.stringify({ turnProjection: { status: "COMPLETE" }, pilotageEffect: { status: "APPLIED" } }),
      "2026-12-14T20:40:51.000Z",
      "2026-12-14T20:41:19.000Z",
    );
    const parsed = JSON.parse(stamped!) as {
      turnProjection: { activityStartedAt: string; activityClosedAt: string };
      pilotageEffect: { status: string };
    };
    expect(parsed.turnProjection.activityClosedAt).toBe("2026-12-14T20:41:19.000Z");
    expect(parsed.pilotageEffect.status).toBe("APPLIED");
    expect(stampTurnProjectionClock("not-json", "a", "b")).toBe("not-json");
    expect(stampTurnProjectionClock(null, "a", "b")).toBeNull();
  });
});

describe("activity follow", () => {
  it("drains after a poll that is still in flight", async () => {
    let releasePoll: (() => void) | undefined;
    const pages = [
      { events: [{ sequence: 1, nature: "OBSERVED", status: "COMPLETED", summary: "a", phase: "nora.source.git" }], hasMore: true, nextAfterSequence: 1, turnCommandId: "t1" },
      { events: [{ sequence: 2, nature: "OBSERVED", status: "COMPLETED", summary: "b", phase: "nora.source.git" }], hasMore: false, nextAfterSequence: 2, turnCommandId: "t1" },
    ];
    let calls = 0;
    const seen: number[] = [];
    const follow = followTurnActivity({
      intervalMs: 5_000,
      resolveTurn: async () => "t1",
      pageUrl: () => "/activity",
      acceptTurn: () => true,
      readPage: () => {
        calls += 1;
        if (calls === 1) {
          return new Promise((resolve) => {
            releasePoll = () => resolve(pages[0]!);
          });
        }
        return Promise.resolve(pages[1]!);
      },
      onUpdate: (update) => {
        seen.push(update.events.length);
      },
    });
    const terminal = follow.requestTerminal();
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(calls).toBe(1);
    releasePoll?.();
    await terminal;
    follow.stop();
    expect(seen.at(-1)).toBe(2);
    expect(calls).toBeGreaterThanOrEqual(2);
  });

  it("aborts a slow identification and reads the activity on the next attempt", async () => {
    vi.useFakeTimers();
    let attempts = 0;
    const updates: Array<{ events: number; startedAt: string | null }> = [];
    const follow = followTurnActivity({
      intervalMs: 800,
      resolveTurn: (signal) => {
        attempts += 1;
        if (attempts === 1) {
          return new Promise((resolve) => {
            signal?.addEventListener("abort", () => resolve(null));
          });
        }
        return Promise.resolve("t1");
      },
      pageUrl: (_turnId, after) => `/activity?after=${after ?? 0}`,
      acceptTurn: (turnId) => turnId == null || turnId === "t1",
      readPage: async () => ({
        events: [
          {
            sequence: 1,
            nature: "ANNOUNCED",
            status: "RUNNING",
            summary: "Orientation du travail",
            phase: "nora.objective",
          },
        ],
        hasMore: false,
        nextAfterSequence: 1,
        turnCommandId: "t1",
        startedAt: "2026-12-18T12:02:54.000Z",
      }),
      onUpdate: (update) => {
        updates.push({ events: update.events.length, startedAt: update.startedAt });
      },
    });
    await vi.advanceTimersByTimeAsync(4000);
    expect(attempts).toBe(1);
    expect(updates).toEqual([]);
    await vi.advanceTimersByTimeAsync(800);
    follow.stop();
    vi.useRealTimers();
    expect(attempts).toBe(2);
    expect(updates.at(-1)).toEqual({ events: 1, startedAt: "2026-12-18T12:02:54.000Z" });
  });

  it("keeps facts when a later page fails and ignores another turn", async () => {
    const updates: string[] = [];
    let call = 0;
    const follow = followTurnActivity({
      intervalMs: 5_000,
      resolveTurn: async () => "t1",
      pageUrl: () => "/activity",
      acceptTurn: (turnId) => turnId == null || turnId === "t1",
      readPage: async () => {
        call += 1;
        if (call === 1) {
          return {
            events: [{ sequence: 1, nature: "OBSERVED", status: "COMPLETED", summary: "a", phase: "nora.source.git" }],
            hasMore: false,
            nextAfterSequence: 1,
            turnCommandId: "t1",
          };
        }
        if (call === 2) return null;
        return {
          events: [{ sequence: 9, nature: "OBSERVED", status: "COMPLETED", summary: "other", phase: "x" }],
          hasMore: false,
          nextAfterSequence: 9,
          turnCommandId: "t-other",
        };
      },
      onUpdate: (update) => {
        updates.push(`${update.freshness}:${update.events.map((event) => event.sequence).join(",")}`);
      },
    });
    await new Promise((resolve) => setTimeout(resolve, 30));
    await follow.requestTerminal();
    follow.stop();
    expect(updates.some((line) => line.startsWith("available:1"))).toBe(true);
    expect(updates.some((line) => line.includes("9"))).toBe(false);
    expect(runWithActivityObservation).toBeTypeOf("function");
  });
});
