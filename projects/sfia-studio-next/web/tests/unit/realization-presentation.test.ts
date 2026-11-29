import { describe, expect, it } from "vitest";
import {
  attemptStatusLabel,
  contractStatusLabel,
  pilotRealizationMessage,
} from "@/components/figma/realization-presentation";

describe("realization presentation", () => {
  it("names contract and attempt states in the Pilot's language", () => {
    expect(contractStatusLabel("DRAFT")).toBe("En préparation");
    expect(contractStatusLabel("READY")).toBe("Prêt à réaliser");
    expect(attemptStatusLabel("PREPARED")).toBe("En attente de votre décision");
    expect(attemptStatusLabel("REQUIRES_REQUALIFICATION")).toBe("Contrat à réexaminer");
    expect(contractStatusLabel("DRAFT")).not.toBe("DRAFT");
  });

  it("explains an obsolete qualification without internal codes", () => {
    const message = pilotRealizationMessage(
      "La qualification a changé depuis la préparation — nouvel examen requis",
    );
    expect(message).toContain("réexaminé");
    expect(message).not.toMatch(/D6|SDK|dispatch|fingerprint/);
  });
});
