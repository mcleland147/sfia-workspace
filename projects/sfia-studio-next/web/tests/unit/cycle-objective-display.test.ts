import { describe, expect, it } from "vitest";
import {
  CYCLE_OBJECTIVE_ABSENT,
  CYCLE_OBJECTIVE_PENDING_LABEL,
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
  });
});
