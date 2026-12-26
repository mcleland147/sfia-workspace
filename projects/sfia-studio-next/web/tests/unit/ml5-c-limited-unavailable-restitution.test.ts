import { describe, expect, it } from "vitest";
import {
  limitedUnavailableRestitution,
  pilotRestitutionAdmissible,
  unavailableQualification,
} from "@/domains/conversation/semantic-qualification";

describe("ML5-C limited UNAVAILABLE restitution", () => {
  it("admits a schema-valid Nora reply that reports a blocked consultation", () => {
    const q = {
      ...unavailableQualification("unused"),
      status: "UNAVAILABLE" as const,
      goal: "Lire le README",
      replyDraft:
        "Je n’ai pas pu lire le README : aucun dépôt n’est accessible via l’intégration GitHub.",
    };
    expect(pilotRestitutionAdmissible(q)).toBe(true);
    expect(limitedUnavailableRestitution(q)).toBe(true);
  });

  it("keeps a Studio stub without replyDraft inadmissible", () => {
    const stub = unavailableQualification("QUALIFICATION_INVALID");
    expect(stub.replyDraft).toBe("");
    expect(pilotRestitutionAdmissible(stub)).toBe(false);
    expect(limitedUnavailableRestitution(stub)).toBe(false);
  });

  it("does not treat a non-empty technical fallback as a métier restitution", () => {
    const fallback = unavailableQualification("PROVIDER_TIMEOUT", "Réponse de secours technique.");
    expect(fallback.goal).toBe("");
    expect(pilotRestitutionAdmissible(fallback)).toBe(false);
    expect(limitedUnavailableRestitution(fallback)).toBe(false);
  });
});
