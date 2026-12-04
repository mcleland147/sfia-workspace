import { describe, expect, it } from "vitest";
import {
  createEmptyInvestigation,
  evaluateContractReadiness,
  qualifySearchMiss,
  resumeInvestigation,
  type InvestigationState,
} from "@/domains/conversation/investigation-state";

describe("ML5 A — investigation-state", () => {
  it("blocks contract ready when determinant questions remain open", () => {
    const state: InvestigationState = {
      ...createEmptyInvestigation("Préparer un contrat Cursor"),
      desiredOutcome: "contrat inspectable",
      profileHint: "investigation",
      sources: [{ kind: "D4", ref: "doc:spec", coverage: "CONSULTED" }],
      questions: [
        {
          id: "q1",
          text: "Quelle branche de travail ?",
          status: "OPEN",
          importance: "DETERMINANT",
        },
      ],
    };
    const next = evaluateContractReadiness(state);
    expect(next.contractReady).toBe(false);
    expect(next.sufficiency).toBe("UNKNOWN");
    expect(next.contractReadyBlockedReason).toMatch(/q1/);
  });

  it("blocks when late unknown restriction is recorded", () => {
    const state: InvestigationState = {
      ...createEmptyInvestigation("mission"),
      questions: [],
      sufficiency: "BLOCKED_BY_UNKNOWN_RESTRICTION",
    };
    const next = evaluateContractReadiness(state);
    expect(next.contractReady).toBe(false);
    expect(next.sufficiency).toBe("BLOCKED_BY_UNKNOWN_RESTRICTION");
  });

  it("allows ready only with positive sufficiency (outcome + consulted + determinants)", () => {
    const state: InvestigationState = {
      ...createEmptyInvestigation("mission"),
      desiredOutcome: "module sandbox livré",
      questions: [
        {
          id: "q1",
          text: "Cible ?",
          status: "ANSWERED",
          importance: "DETERMINANT",
          answerSummary: "sandbox only",
        },
      ],
      sources: [
        {
          kind: "GIT",
          ref: "repo@abc",
          coverage: "VERIFIED",
        },
      ],
      contradictions: [],
      sufficiency: "UNKNOWN",
    };
    const next = evaluateContractReadiness(state);
    expect(next.contractReady).toBe(true);
    expect(next.sufficiency).toBe("UNKNOWN");
  });

  it("C18: instruction+criteria alone is not READY without CONSULTED sources", () => {
    const next = evaluateContractReadiness({
      ...createEmptyInvestigation("Préparer contrat README"),
      desiredOutcome: "contrat DRAFT inspectable",
      questions: [],
      sources: [],
      productionInstruction: "# Instruction\nAjouter README.md fictif",
      acceptanceCriteria: [
        "README.md créé",
        "Contenu non vide",
        "Aucun dispatch",
      ],
      sufficiency: "UNKNOWN",
    });
    expect(next.contractReady).toBe(false);
    expect(next.sufficiency).toBe("UNKNOWN");
  });

  it("refuses READY on empty investigation (C15 positive sufficiency)", () => {
    const next = evaluateContractReadiness(createEmptyInvestigation("mission"));
    expect(next.contractReady).toBe(false);
    expect(next.sufficiency).not.toBe("SUFFICIENT");
  });

  it("C17: BUDGET_EXHAUSTED stays visible; a cleared false poison can be re-evaluated", () => {
    const poisoned = evaluateContractReadiness({
      ...createEmptyInvestigation("mission"),
      desiredOutcome: "x",
      sufficiency: "BUDGET_EXHAUSTED",
      contractReadyBlockedReason: "Budget cognitif global épuisé",
      sources: [{ kind: "D4", ref: "doc:1", coverage: "CONSULTED" }],
      questions: [
        {
          id: "q1",
          text: "ok?",
          status: "ANSWERED",
          importance: "DETERMINANT",
          answerSummary: "yes",
        },
      ],
    });
    expect(poisoned.sufficiency).toBe("BUDGET_EXHAUSTED");
    expect(poisoned.contractReady).toBe(true);
    const cleared = evaluateContractReadiness({
      ...poisoned,
      sufficiency: "UNKNOWN",
      contractReadyBlockedReason: null,
    });
    expect(cleared.sufficiency).toBe("UNKNOWN");
    expect(cleared.contractReady).toBe(true);
  });

  it("does not treat lexical miss as demonstrated absence", () => {
    expect(qualifySearchMiss("LEXICAL_MISS")).toBe("UNKNOWN");
    expect(qualifySearchMiss("DEMONSTRATED_ABSENCE")).toBe("VERIFIED");
  });

  it("resume does not invent sources", () => {
    const resumed = resumeInvestigation(
      {
        intentSummary: "reprendre",
        sources: [{ kind: "D4", ref: "", coverage: "CONSULTED" }],
      } as Partial<InvestigationState>,
      "reprendre",
    );
    expect(resumed.sources).toEqual([]);
  });
});
