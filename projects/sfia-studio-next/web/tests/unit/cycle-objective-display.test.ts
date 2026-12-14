import { describe, expect, it } from "vitest";
import {
  CYCLE_OBJECTIVE_ABSENT,
  CYCLE_OBJECTIVE_PENDING_LABEL,
  cycleAcquisIsShown,
  displayableCycleObjective,
  persistableCycleObjective,
} from "@/domains/pilotage/cycle-objective-display";

describe("cycle objective without wording interpretation", () => {
  it("keeps a qualified objective that starts with Ouvrir", () => {
    const objective =
      "Ouvrir l'accès au référentiel fonctionnel aux équipes des sites pilotes.";
    expect(persistableCycleObjective(objective)).toBe(objective);
    expect(displayableCycleObjective(objective)).toBe(objective);
  });

  it("stores an exact absence marker and does not display it as a finality", () => {
    expect(persistableCycleObjective("")).toBe(CYCLE_OBJECTIVE_ABSENT);
    expect(persistableCycleObjective(null)).toBe(CYCLE_OBJECTIVE_ABSENT);
    expect(displayableCycleObjective(CYCLE_OBJECTIVE_ABSENT)).toBeNull();
    expect(displayableCycleObjective("   ")).toBeNull();
    expect(CYCLE_OBJECTIVE_PENDING_LABEL.length).toBeGreaterThan(10);
    expect(displayableCycleObjective("Finalité métier à préciser — CONCEPTION_FONCTIONNELLE")).toBe(
      "Finalité métier à préciser",
    );
    expect(displayableCycleObjective("Ouvrir l'accès — STOP")).toBe("Ouvrir l'accès — STOP");
    expect(cycleAcquisIsShown("CURRENT")).toBe(true);
    expect(cycleAcquisIsShown("SUPERSEDED")).toBe(false);
  });
});
