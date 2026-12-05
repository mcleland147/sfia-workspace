import { describe, expect, it } from "vitest";
import {
  HISTORICAL_DECISION_TITLE,
  composeDecisionChoiceText,
  composeDecisionDisplaySummary,
  composeDecisionDisplayTitle,
  composeDecisionEditorialDocument,
  decisionExplanationBody,
  decisionKindDisplayLabel,
  decisionListMetaLabel,
  decisionScopeDisplayLabel,
  parseDecisionEditorial,
} from "@/domains/knowledge/journal-editorial";

const CAMPUSNOVA_STATEMENT =
  "Pour le fonctionnement cible des trois centres pilotes, une réservation ne sera considérée comme confirmée que lorsque les ressources indispensables auront été vérifiées, que l’engagement sera enregistré dans le planning de référence et que son statut aura été communiqué clairement au demandeur. Un accord oral, un e-mail ou un accord de principe ne suffira pas, à lui seul, à constituer une réservation confirmée.";

describe("Journal decision editorial (D6 display-only)", () => {
  it("does not cut the official statement into a title", () => {
    expect(composeDecisionDisplayTitle({ statement: CAMPUSNOVA_STATEMENT })).toBe(
      HISTORICAL_DECISION_TITLE,
    );
    expect(composeDecisionDisplayTitle({ statement: CAMPUSNOVA_STATEMENT })).not.toContain(
      "réservation ne sera",
    );
  });

  it("uses a Nora title and keeps a short legacy label only when no editorial title exists", () => {
    expect(
      composeDecisionDisplayTitle({
        statement: CAMPUSNOVA_STATEMENT,
        objectRef: "Organisation du Journal",
        editorialTitle: "Périmètre MVP — Transferts intersites",
      }),
    ).toBe("Périmètre MVP — Transferts intersites");
    expect(
      composeDecisionDisplayTitle({
        statement: CAMPUSNOVA_STATEMENT,
        objectRef: "Organisation du Journal",
      }),
    ).toBe("Organisation du Journal");
    expect(
      composeDecisionDisplayTitle({
        statement: CAMPUSNOVA_STATEMENT,
        objectRef: "trj_123",
      }),
    ).toBe(HISTORICAL_DECISION_TITLE);
  });

  it("keeps the official choice intact and the summary separate", () => {
    const choice = composeDecisionChoiceText(CAMPUSNOVA_STATEMENT);
    expect(composeDecisionDisplaySummary({ statement: CAMPUSNOVA_STATEMENT })).toBe("");
    expect(
      composeDecisionDisplaySummary({
        statement: CAMPUSNOVA_STATEMENT,
        editorialSummary: "Trois centres, ressources vérifiées avant confirmation.",
      }),
    ).toMatch(/Trois centres/);
    expect(choice).toContain("ressources indispensables");
    expect(choice).toContain("accord oral");
  });

  it("stores an expressed motivation without reading a Motivation marker", () => {
    const doc = composeDecisionEditorialDocument({
      title: "Périmètre MVP — Transferts intersites",
      summary: "Les transferts font partie du premier incrément.",
      expressedMotivation:
        "Les transferts doivent être inclus car ils font partie des besoins opérationnels prioritaires.",
      contextualAnalysis: "Un pilote permet d'éprouver les transferts avant la généralisation.",
    });
    const parsed = parseDecisionEditorial(doc);
    expect(parsed?.title).toBe("Périmètre MVP — Transferts intersites");
    expect(parsed?.expressedMotivation).toMatch(/besoins opérationnels/);
    expect(decisionExplanationBody(doc)).toMatch(/Motivation exprimée par le Pilote/);
    expect(decisionExplanationBody(doc)).toMatch(/Lecture de Nora/);
    expect(decisionExplanationBody(doc)).not.toMatch(/editorialVersion/);
    const unknown = composeDecisionEditorialDocument({
      title: "Politique de renouvellement",
      summary: "Durée de vie de quatre ans.",
    });
    expect(decisionExplanationBody(unknown)).toMatch(/n'est pas établie/);
  });

  it("maps technical D6 codes to métier labels", () => {
    expect(decisionScopeDisplayLabel("PROJECT")).toBe("Projet");
    expect(decisionKindDisplayLabel("RECORD_DECISION")).toBe("Arbitrage structurant");
    expect(
      decisionListMetaLabel({ kind: "RECORD_DECISION", scope: "PROJECT" }),
    ).toBe("Arbitrage structurant · Projet");
    expect(
      decisionListMetaLabel({
        kind: "RECORD_DECISION",
        scope: "PROJECT",
        supersededByDecisionId: "dec_x",
      }),
    ).toMatch(/historique/i);
  });

  it("preserves official statement verbatim as choice text", () => {
    expect(composeDecisionChoiceText(CAMPUSNOVA_STATEMENT)).toBe(
      CAMPUSNOVA_STATEMENT.replace(/\s+/g, " ").trim(),
    );
  });
});
