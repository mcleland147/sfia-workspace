import { describe, expect, it } from "vitest";
import {
  estimationCoverageLine,
  presentResourceEffort,
} from "../../src/components/finops/finops-detail-presentation";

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
  });
});
