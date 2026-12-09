import { describe, expect, it } from "vitest";
import {
  isTechnicalMissionAssistantContent,
  pilotageEffectActivityFacts,
} from "@/domains/conversation/pilotage-effect-restitution";

const NOTE_A = "Explication non conservée pour le premier arbitrage.";
const NOTE_B = "Explication non conservée pour le second arbitrage.";

function recorded(statement: string, decisionId: string, editorialNote?: string) {
  return {
    attempted: true,
    operation: "RECORD_DECISION" as const,
    status: "APPLIED" as const,
    decisionId,
    officialStatement: statement,
    ...(editorialNote ? { editorialNote } : {}),
  };
}

describe("editorial activity status", () => {
  it("marks the decision completed and the missing explanation limited", () => {
    const facts = pilotageEffectActivityFacts([
      recorded("Le transfert possède une référence unique.", "dec_1", NOTE_A),
    ]);
    const decision = facts.filter((fact) => fact.summary !== NOTE_A);
    const notes = facts.filter((fact) => fact.summary === NOTE_A);
    expect(decision.length).toBeGreaterThan(0);
    expect(decision.every((fact) => fact.status === "COMPLETED" && fact.ownerRef === "dec_1")).toBe(
      true,
    );
    expect(notes).toEqual([{ summary: NOTE_A, status: "LIMITED", ownerRef: "dec_1" }]);
  });

  it("does not add an insufficiency activity when no note exists", () => {
    const facts = pilotageEffectActivityFacts([
      recorded("Le transfert possède une référence unique.", "dec_1"),
    ]);
    expect(facts.every((fact) => fact.status === "COMPLETED")).toBe(true);
    expect(facts.some((fact) => fact.status === "LIMITED")).toBe(false);
  });

  it("keeps each decision reference on its own insufficiency", () => {
    const facts = pilotageEffectActivityFacts([
      recorded("Le transfert possède une référence unique.", "dec_1", NOTE_A),
      recorded("Le site destinataire confirme la réception.", "dec_2"),
      recorded("Le stock de départ est figé.", "dec_3", NOTE_B),
    ]);
    expect(facts.filter((fact) => fact.summary === NOTE_A)).toEqual([
      { summary: NOTE_A, status: "LIMITED", ownerRef: "dec_1" },
    ]);
    expect(facts.filter((fact) => fact.ownerRef === "dec_2").every((fact) => fact.status === "COMPLETED")).toBe(
      true,
    );
    expect(facts.filter((fact) => fact.summary === NOTE_B)).toEqual([
      { summary: NOTE_B, status: "LIMITED", ownerRef: "dec_3" },
    ]);
  });

  it("preserves a rejected effect and does not invent an editorial activity", () => {
    const facts = pilotageEffectActivityFacts([
      {
        attempted: true,
        operation: "LIFT_RESTRICTION",
        status: "REJECTED",
        reason: "Confirmation explicite requise.",
        decisionId: "dec_x",
      },
    ]);
    expect(facts.every((fact) => fact.status === "FAILED" && fact.ownerRef === "dec_x")).toBe(true);
    expect(facts.some((fact) => fact.status === "LIMITED")).toBe(false);
  });
});

describe("E07 technical mission message projection", () => {
  const dump =
    "### Suite de mission\nProjet créé (projectId=proj_abc). Aucune étape.\n\n" +
    "### Suite de mission (projection D3 — refs owners)\nstatus=COMPLETED\nclientIntentKey=k1";

  it("detects raw dumps; preserves métier D4 ACK even with mission-continue id", () => {
    expect(isTechnicalMissionAssistantContent(dump, "mission-continue-d2:k1:proj")).toBe(true);
    expect(isTechnicalMissionAssistantContent("Bonjour", "gen-nora-1")).toBe(false);
    expect(
      isTechnicalMissionAssistantContent(
        "Résultat d'enregistrement : document disponible.",
        "mission-continue-d2:k1:proj",
      ),
    ).toBe(false);
  });
});
