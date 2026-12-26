import { describe, expect, it } from "vitest";
import {
  cachedResolution,
  resolutionStats,
  runWithRequestResolutionCache,
} from "@/domains/integrations/request-resolution-cache";

describe("ML5-C request resolution cache", () => {
  it("reuses one GitHub installation listing inside a preparation boundary", async () => {
    let loads = 0;
    const load = async () => {
      loads += 1;
      await new Promise((resolve) => setTimeout(resolve, 20));
      return new Set(["owner/repo"]);
    };
    const outside = await load();
    expect(outside.has("owner/repo")).toBe(true);
    expect(loads).toBe(1);

    await runWithRequestResolutionCache(async () => {
      const first = await cachedResolution("github-installations:pilot", load);
      const second = await cachedResolution("github-installations:pilot", load);
      expect(first).toBe(second);
      expect(resolutionStats()).toEqual({ loads: 1, reuses: 1 });
    });
    expect(loads).toBe(2);

    await load();
    expect(loads).toBe(3);
  });
});
