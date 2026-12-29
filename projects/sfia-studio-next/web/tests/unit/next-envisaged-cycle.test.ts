import { describe, expect, it } from "vitest";
import { cycleTypeSentenceLabel } from "@/domains/pilotage/cycle-type-labels";
import {
  nextEnvisagedCycleFromPilotage,
  resolveNextEnvisagedCycle,
  selectTrajectoryForecast,
} from "@/domains/pilotage/next-envisaged-cycle";
import { cycleTypeIconKind } from "@/components/figma/CycleTypeIcon";

const STEPS = [
  { order: 1, cycleType: "CADRAGE" },
  { order: 2, cycleType: "CONCEPTION_FONCTIONNELLE" },
  { order: 3, cycleType: "ARCHITECTURE_FONCTIONNELLE" },
  { order: 4, cycleType: "UX_UI" },
];

describe("next envisaged cycle projection", () => {
  it("returns the successor at the start of the trajectory", () => {
    expect(
      resolveNextEnvisagedCycle({
        currentCycleType: "CADRAGE",
        retainedTrajectoryPresent: true,
        retainedForecast: STEPS,
      })?.cycleType,
    ).toBe("CONCEPTION_FONCTIONNELLE");
  });

  it("returns the successor in the middle and ignores earlier steps", () => {
    expect(
      resolveNextEnvisagedCycle({
        currentCycleType: "ARCHITECTURE_FONCTIONNELLE",
        retainedTrajectoryPresent: true,
        retainedForecast: STEPS,
      })?.cycleType,
    ).toBe("UX_UI");
  });

  it("returns null on the last cycle", () => {
    expect(
      resolveNextEnvisagedCycle({
        currentCycleType: "UX_UI",
        retainedTrajectoryPresent: true,
        retainedForecast: STEPS,
      }),
    ).toBeNull();
  });

  it("does not pick an earlier different type as the next cycle", () => {
    expect(
      resolveNextEnvisagedCycle({
        currentCycleType: "ARCHITECTURE_FONCTIONNELLE",
        retainedTrajectoryPresent: false,
        proposedForecast: STEPS,
      })?.cycleType,
    ).not.toBe("CADRAGE");
  });

  it("uses closed cycles to locate a repeated type", () => {
    const repeated = [
      { order: 1, cycleType: "CADRAGE" },
      { order: 2, cycleType: "CONCEPTION_FONCTIONNELLE" },
      { order: 3, cycleType: "CADRAGE" },
      { order: 4, cycleType: "UX_UI" },
    ];
    expect(
      resolveNextEnvisagedCycle({
        currentCycleType: "CADRAGE",
        retainedTrajectoryPresent: true,
        retainedForecast: repeated,
        closedCycles: [],
      })?.cycleType,
    ).toBe("CONCEPTION_FONCTIONNELLE");
    expect(
      resolveNextEnvisagedCycle({
        currentCycleType: "CADRAGE",
        retainedTrajectoryPresent: true,
        retainedForecast: repeated,
        closedCycles: [{ cycleType: "CADRAGE" }, { cycleType: "CONCEPTION_FONCTIONNELLE" }],
      })?.cycleType,
    ).toBe("UX_UI");
  });

  it("returns null when a repeated type cannot be located", () => {
    expect(
      resolveNextEnvisagedCycle({
        currentCycleType: "CADRAGE",
        retainedTrajectoryPresent: true,
        retainedForecast: [
          { order: 1, cycleType: "CADRAGE" },
          { order: 2, cycleType: "CADRAGE" },
        ],
        closedCycles: [{ cycleType: "CADRAGE" }, { cycleType: "CADRAGE" }],
      }),
    ).toBeNull();
  });

  it("prefers retained forecast over proposed", () => {
    expect(
      nextEnvisagedCycleFromPilotage({
        cycleType: "CADRAGE",
        retained: { forecastSteps: STEPS },
        proposed: { forecastSteps: [{ order: 1, cycleType: "DELIVERY" }] },
      })?.cycleType,
    ).toBe("CONCEPTION_FONCTIONNELLE");
  });

  it("does not overwrite an explicitly empty retained forecast", () => {
    expect(
      selectTrajectoryForecast({
        retainedTrajectoryPresent: true,
        retainedForecast: [],
        proposedForecast: STEPS,
      }),
    ).toEqual([]);
    expect(
      nextEnvisagedCycleFromPilotage({
        cycleType: "CADRAGE",
        retained: { forecastSteps: [] },
        proposed: { forecastSteps: STEPS },
      }),
    ).toBeNull();
  });

  it("returns the first future step when no cycle is open", () => {
    expect(
      resolveNextEnvisagedCycle({
        currentCycleType: null,
        retainedTrajectoryPresent: false,
        proposedForecast: STEPS,
      })?.cycleType,
    ).toBe("CADRAGE");
  });

  it("returns null when the current cycle is absent from the forecast", () => {
    expect(
      resolveNextEnvisagedCycle({
        currentCycleType: "DELIVERY",
        retainedTrajectoryPresent: true,
        retainedForecast: STEPS,
      }),
    ).toBeNull();
  });

  it("keeps Travail and Projet on the same successor", () => {
    const input = {
      cycleType: "CONCEPTION_FONCTIONNELLE",
      retained: { forecastSteps: STEPS },
      proposed: { forecastSteps: [{ order: 1, cycleType: "CADRAGE" }] },
    };
    expect(nextEnvisagedCycleFromPilotage(input)?.cycleType).toBe("ARCHITECTURE_FONCTIONNELLE");
    expect(nextEnvisagedCycleFromPilotage(input)?.cycleType).toBe(
      resolveNextEnvisagedCycle({
        currentCycleType: input.cycleType,
        retainedTrajectoryPresent: true,
        retainedForecast: STEPS,
        proposedForecast: input.proposed.forecastSteps,
      })?.cycleType,
    );
  });
});

describe("cycle type icons and labels", () => {
  const types = [
    "CADRAGE",
    "CONCEPTION_FONCTIONNELLE",
    "ARCHITECTURE_FONCTIONNELLE",
    "UX_UI",
    "BACKLOG",
    "ARCHITECTURE_TECHNIQUE",
    "INTEGRATION_DEVOPS",
    "DELIVERY",
    "QA_VALIDATION",
    "SECURITE",
    "DEPLOIEMENT_RELEASE",
    "OBSERVABILITE",
    "PR_READINESS",
    "POST_MERGE",
    "CAPITALISATION",
  ];

  it("maps all 15 canonical cycle types and a neutral fallback", () => {
    for (const type of types) {
      expect(cycleTypeIconKind(type)).toBe(type);
      expect(cycleTypeSentenceLabel(type)[0]).toBe(cycleTypeSentenceLabel(type)[0]?.toUpperCase());
    }
    expect(cycleTypeIconKind("UNKNOWN_CYCLE")).toBe("unknown");
    expect(cycleTypeSentenceLabel("CADRAGE")).toBe("Cadrage");
    expect(cycleTypeSentenceLabel("UX_UI")).toBe("Conception UX");
    expect(cycleTypeSentenceLabel("PR_READINESS")).toBe("Préparation PR");
  });
});
