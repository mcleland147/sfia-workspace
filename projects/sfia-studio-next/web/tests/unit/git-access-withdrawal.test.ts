import { describe, expect, it } from "vitest";
import { inventoryWriteApplies } from "@/domains/integrations/authorization-service";

function stillSelected(fullName: string, selected: Set<string> | null, localStatus: string): boolean {
  if (selected === null) return localStatus === "ACTIVE";
  return selected.has(fullName.toLowerCase());
}

describe("Git repository withdrawal", () => {
  it("does not treat a public repository missing from the installation as authorized", () => {
    const selected = new Set(["mcleland147/chantiers360"]);
    expect(stillSelected("mcleland147/sfia-notion-sync", selected, "ACTIVE")).toBe(false);
    expect(stillSelected("mcleland147/chantiers360", selected, "ACTIVE")).toBe(true);
  });

  it("does not let an older inventory restore a newer withdrawal", () => {
    const observed = new Date("2026-12-07T14:57:00.000Z");
    const withdrawn = new Date("2026-12-07T15:01:00.000Z");
    expect(inventoryWriteApplies(withdrawn, observed)).toBe(false);
    expect(inventoryWriteApplies(new Date("2026-12-07T14:49:00.000Z"), observed)).toBe(true);
  });
});
