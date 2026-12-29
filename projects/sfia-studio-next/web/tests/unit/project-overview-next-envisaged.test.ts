import { describe, expect, it } from "vitest";
import { cycleTypeSentenceLabel } from "@/domains/pilotage/cycle-type-labels";
import { nextEnvisagedCycleFromPilotage } from "@/domains/pilotage/next-envisaged-cycle";

describe("ProjectOverview suite envisagée from trajectory", () => {
  it("uses next forecast step after CADRAGE — not illustrative UX", () => {
    const next = nextEnvisagedCycleFromPilotage({
      cycleType: "CADRAGE",
      retained: {
        forecastSteps: [
          { order: 1, cycleType: "CADRAGE" },
          { order: 2, cycleType: "CONCEPTION_FONCTIONNELLE" },
          { order: 3, cycleType: "UX_UI" },
        ],
      },
      proposed: null,
    });
    expect(cycleTypeSentenceLabel(next?.cycleType ?? "")).toBe("Conception fonctionnelle");
    expect(cycleTypeSentenceLabel(next?.cycleType ?? "")).not.toBe("Conception UX");
  });

  it("returns null when no future step exists", () => {
    expect(
      nextEnvisagedCycleFromPilotage({
        cycleType: "CADRAGE",
        retained: { forecastSteps: [{ order: 1, cycleType: "CADRAGE" }] },
        proposed: null,
      }),
    ).toBeNull();
  });

  it("returns the first future step without an active cycle", () => {
    expect(
      nextEnvisagedCycleFromPilotage({
        cycleType: null,
        retained: null,
        proposed: { forecastSteps: [{ order: 1, cycleType: "CADRAGE" }] },
      })?.cycleType,
    ).toBe("CADRAGE");
  });
});
