import { describe, expect, it } from "vitest";
import {
  coverageShortLabel,
  estimationCoverageLine,
  formatSplitPercent,
  isDurationOnlyObservation,
  presentModelsProvenance,
  presentResourceEffort,
  tokenSplitPercents,
  visibleRequestEvents,
} from "../../src/components/finops/finops-detail-presentation";

describe("presentModelsProvenance", () => {
  it("groups several requested models under one provenance mark", () => {
    expect(presentModelsProvenance(["Luna (demandé)", "Terra (demandé)"])).toBe(
      "Luna · Terra (demandés)",
    );
    expect(presentModelsProvenance(["Luna (demandé)"])).toBe("Luna (demandé)");
    expect(presentModelsProvenance(["Luna", "Terra"])).toBe("Luna · Terra");
    expect(presentModelsProvenance(["Luna (demandé)", "Terra"])).toBe("Luna (demandé) · Terra");
  });
});

describe("presentResourceEffort", () => {
  it("mentions a shared requested provenance once", () => {
    expect(presentResourceEffort(["Luna (demandé)"], ["moyen (demandé)"])).toBe(
      "Luna · Moyen (demandés)",
    );
  });

  it("keeps a requested effort distinct from an applied model", () => {
    expect(presentResourceEffort(["Luna"], ["moyen (demandé)"])).toBe("Luna · Moyen (demandé)");
  });

  it("keeps a requested model distinct from an applied effort", () => {
    expect(presentResourceEffort(["Terra (demandé)"], ["élevé"])).toBe("Terra (demandé) · Élevé");
  });

  it("lists several resources without inventing a single representative", () => {
    expect(presentResourceEffort(["Luna (demandé)", "Terra (demandé)"], ["moyen (demandé)"])).toBe(
      "Luna · Terra · Moyen (demandés)",
    );
  });
});

describe("estimationCoverageLine", () => {
  it("names partial coverage as a subtitle, not a status column", () => {
    expect(estimationCoverageLine("partial")).toBe("Estimation partielle");
    expect(estimationCoverageLine("unknown")).toBe("Estimation inconnue");
    expect(coverageShortLabel("partial")).toBe("Partielle");
  });
});

describe("expanded token split", () => {
  it("splits the Morris example without counting cache as a third share", () => {
    expect(tokenSplitPercents(16732, 1381)).toEqual({ input: 92.4, output: 7.6 });
    expect(formatSplitPercent(92.4)).toBe("92,4 %");
  });

  it("keeps a pure input or pure output comparable", () => {
    expect(tokenSplitPercents(100, 0)).toEqual({ input: 100, output: 0 });
    expect(tokenSplitPercents(0, 40)).toEqual({ input: 0, output: 100 });
  });

  it("does not invent a proportion when a measure is missing or the denominator is zero", () => {
    expect(tokenSplitPercents(null, 10)).toBeNull();
    expect(tokenSplitPercents(0, 0)).toBeNull();
    expect(tokenSplitPercents(null, null)).toBeNull();
  });
});

describe("visibleRequestEvents", () => {
  it("drops a duration-only companion and keeps a request whose consumption is unknown", () => {
    const rows = visibleRequestEvents([
      { id: "req", limits: ["MODEL_APPLIED_UNVERIFIED"], inputTokens: null },
      { id: "dur", limits: ["GENERATION_DURATION_ONLY"], inputTokens: null },
    ]);
    expect(rows.map((row) => row.id)).toEqual(["req"]);
    expect(isDurationOnlyObservation(["GENERATION_DURATION_ONLY"])).toBe(true);
  });
});
