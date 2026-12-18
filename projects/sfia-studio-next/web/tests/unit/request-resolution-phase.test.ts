import { describe, expect, it } from "vitest";
import {
  cachedResolution,
  resolutionStats,
  runWithRequestResolutionCache,
} from "@/domains/integrations/request-resolution-cache";

describe("request resolution phases", () => {
  it("does not reuse a verdict from a previous phase", async () => {
    let loads = 0;
    const first = await runWithRequestResolutionCache(async () => {
      await cachedResolution("right", async () => {
        loads += 1;
        return "allowed";
      });
      return resolutionStats();
    });
    const second = await runWithRequestResolutionCache(async () => {
      const value = await cachedResolution("right", async () => {
        loads += 1;
        return "revoked";
      });
      return { value, stats: resolutionStats() };
    });
    expect(first?.loads).toBe(1);
    expect(first?.reuses).toBe(0);
    expect(second.value).toBe("revoked");
    expect(second.stats?.reuses).toBe(0);
    expect(loads).toBe(2);
  });

  it("reuses a verdict only inside the active phase", async () => {
    const stats = await runWithRequestResolutionCache(async () => {
      await cachedResolution("repo", async () => "authorized");
      await cachedResolution("repo", async () => "authorized");
      await cachedResolution("repo", async () => "authorized");
      return resolutionStats();
    });
    expect(stats).toEqual({ loads: 1, reuses: 2 });
  });

  it("keeps a nested phase from seeing the outer map", async () => {
    const result = await runWithRequestResolutionCache(async () => {
      await cachedResolution("outer", async () => "a");
      const nested = await runWithRequestResolutionCache(async () => {
        const value = await cachedResolution("outer", async () => "b");
        return { value, stats: resolutionStats() };
      });
      return { nested, outer: resolutionStats() };
    });
    expect(result.nested.value).toBe("b");
    expect(result.nested.stats).toEqual({ loads: 1, reuses: 0 });
    expect(result.outer).toEqual({ loads: 1, reuses: 0 });
  });
});
