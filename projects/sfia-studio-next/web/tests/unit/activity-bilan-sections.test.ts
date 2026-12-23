import { describe, expect, it } from "vitest";
import { projectActivityPresentation } from "@/domains/conversation/activity-labels";

const title = "Investigation de la chaîne d'autorité";

function section(sequence: number, name: string) {
  return {
    sequence,
    phase: "nora.source.report",
    status: "COMPLETED",
    summary: `Consultation du bilan — ${title}`,
    detail: {
      kind: "REPORT",
      coverage: "CONSULTED",
      title,
      ref: `bilan:efx_1:${name}`,
      operation: "read_realization_bilan",
      operationId: "read_realization_bilan:same",
    },
  };
}

describe("bilan section presentation", () => {
  it("keeps one business title and names each consulted section", () => {
    const view = projectActivityPresentation({
      active: false,
      events: [section(1, "synthesis"), section(2, "analysis"), section(3, "gaps")],
    });
    expect(view.steps).toHaveLength(1);
    expect(view.steps[0]?.title).toBe(`Consultation du bilan — ${title}`);
    expect(view.steps[0]?.details.map((detail) => detail.title)).toEqual([
      `${title} — synthèse`,
      `${title} — analyse`,
      `${title} — écarts`,
    ]);
  });
});
