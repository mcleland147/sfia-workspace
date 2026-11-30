import { describe, expect, it } from "vitest";
import {
  boundObservations,
  mergeAttemptProjection,
  supervisorKeepsWatching,
} from "@/domains/execution/attempt-observation";
import { stopCursorRun, __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sdk-adapter";

describe("attempt observation", () => {
  it("drops every repetitive observation when the determinant facts already fill the bound", () => {
    const determinant = Array.from({ length: 40 }, (_, index) => ({
      key: `transmission:${index}`,
      kind: "transmission",
    }));
    const kept = boundObservations([...determinant, { key: "activity:late", kind: "activity" }]);
    expect(kept).toHaveLength(40);
    expect(kept.some((item) => item.key === "activity:late")).toBe(false);
  });
  it("keeps determinant facts when repetitive observations pass forty", () => {
    const repetitive = Array.from({ length: 45 }, (_, index) => ({
      key: `activity:${index}`,
      kind: "activity",
      source: "SDK" as const,
      observedAt: "2026-11-30T10:00:00.000Z",
      summary: `tick ${index}`,
      mode: "SCRIPTED" as const,
    }));
    const determinant = {
      key: "stop-requested:efx",
      kind: "stop_requested" as const,
      source: "STUDIO" as const,
      observedAt: "2026-11-30T10:00:00.000Z",
      summary: "Arrêt demandé",
      mode: "SCRIPTED" as const,
    };
    const bounded = boundObservations([...repetitive, determinant]);
    expect(bounded.some((item) => item.key === determinant.key)).toBe(true);
    expect(bounded.filter((item) => item.kind === "activity").length).toBeLessThanOrEqual(39);
  });

  it("keeps watching past the historical forty minutes when the run is not terminal", () => {
    expect(
      supervisorKeepsWatching({ elapsedMs: 50 * 60 * 1000, realizationTerminal: false }),
    ).toBe(true);
    expect(
      supervisorKeepsWatching({ elapsedMs: 50 * 60 * 1000, realizationTerminal: true }),
    ).toBe(false);
  });

  it("does not let a late observation erase the payload or a stop request", () => {
    const merged = mergeAttemptProjection(
      {
        transmissionText: "contrat intégral",
        transmissionFingerprint: "abc",
        stopRequestedAt: "2026-11-30T10:00:00.000Z",
        observations: [
          {
            key: "stop-requested:efx",
            kind: "stop_requested",
            source: "STUDIO",
            observedAt: "2026-11-30T10:00:00.000Z",
            summary: "Arrêt demandé",
            mode: "SCRIPTED",
          },
        ],
      },
      {
        lastActivitySummary: "observation tardive",
        observations: [
          {
            key: "activity:1",
            kind: "activity",
            source: "SDK",
            observedAt: "2026-11-30T10:01:00.000Z",
            summary: "Run encore ouvert",
            mode: "SCRIPTED",
          },
        ],
      },
    );
    expect(merged.transmissionText).toBe("contrat intégral");
    expect(merged.transmissionFingerprint).toBe("abc");
    expect(merged.stopRequestedAt).toBe("2026-11-30T10:00:00.000Z");
    expect(merged.observations?.map((item) => item.key)).toEqual([
      "stop-requested:efx",
      "activity:1",
    ]);
  });

  it("does not confirm a stop when no scripted run exists, and refuses LIVE", async () => {
    const previous = process.env.SFIA_CURSOR_EFFECT_MODE;
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    __resetScriptedCursorRunsForTests();
    const absent = await stopCursorRun({
      attemptId: "efx_absent",
      agentId: null,
      runId: null,
      workspaceCwd: "/tmp",
      mode: "SCRIPTED",
    });
    expect(absent.stopObservedAt).toBeNull();
    expect(absent.limits).toContain("STOP_NOT_CONFIRMED_NO_RUN");
    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
    try {
      const live = await stopCursorRun({
        attemptId: "efx_live",
        agentId: "agent",
        runId: "run",
        workspaceCwd: "/tmp",
        mode: "LIVE",
      });
      expect(live.stopObservedAt).toBeNull();
      expect(live.limits).toContain("CURSOR_LIVE_STOP_FORBIDDEN");
    } finally {
      process.env.SFIA_CURSOR_EFFECT_MODE = previous;
    }
  });
});
