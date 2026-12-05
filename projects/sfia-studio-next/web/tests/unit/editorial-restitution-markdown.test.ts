import { describe, expect, it } from "vitest";
import { renderSafeMarkdownHtml } from "@/components/SafeMarkdown";
import { composePilotageEffectRestitution } from "@/domains/conversation/pilotage-effect-restitution";
import { projectActivityLabel } from "@/domains/conversation/activity-labels";

describe("ordered lists stay one list across blank lines", () => {
  it("numbers three items even when blank lines separate them", () => {
    const html = renderSafeMarkdownHtml("1. Cadrage\n\n2. Construction\n\n3. Vérification\n");
    expect(html.match(/<ol>/g)).toHaveLength(1);
    expect(html.match(/<li>/g)).toHaveLength(3);
    expect(html).toContain("Cadrage");
    expect(html).toContain("Vérification");
  });

  it("keeps a nested item inside the parent and a following paragraph outside", () => {
    const html = renderSafeMarkdownHtml(
      "1. Parent\n  - Enfant\n\nParagraphe après la liste.\n",
    );
    expect(html).toContain("<ol><li>Parent<ul><li>Enfant</li></ul></li></ol>");
    expect(html).toContain("<p>Paragraphe après la liste.</p>");
  });

  it("does not execute a javascript link", () => {
    const html = renderSafeMarkdownHtml("[x](javascript:alert(1))");
    expect(html).not.toContain("javascript:");
  });
});

describe("decision restitution", () => {
  it("states two recorded arbitrations once and keeps a refusal visible", () => {
    const text = composePilotageEffectRestitution({
      priorContent: "Voici ce que je retiens.",
      effects: [
        {
          attempted: true,
          operation: "RECORD_DECISION",
          status: "APPLIED",
          statement: "Les transferts intersites sont inclus dès le MVP.",
        },
        {
          attempted: true,
          operation: "RECORD_DECISION",
          status: "APPLIED",
          statement: "Le déploiement démarre par un pilote sur deux sites.",
        },
        {
          attempted: true,
          operation: "LIFT_RESTRICTION",
          status: "REJECTED",
          reason: "Confirmation explicite requise.",
        },
      ],
    });
    expect(text.match(/J'ai enregistré 2 arbitrages/g)).toHaveLength(1);
    expect(text.match(/La décision a bien été enregistrée/g) ?? []).toHaveLength(0);
    expect(text).toContain("transferts intersites");
    expect(text).toContain("deux sites");
    expect(text).toContain("Je n'ai pas pu appliquer");
  });

  it("keeps a proposal, a retention and a revision distinct from ordinary records", () => {
    const text = composePilotageEffectRestitution({
      priorContent: "",
      effects: [
        {
          attempted: true,
          operation: "RECORD_DECISION",
          status: "APPLIED",
          statement: "Formulation proposée par Nora.",
          officialStatement: "Énoncé officiellement enregistré.",
        },
        {
          attempted: true,
          operation: "PROPOSE_TRAJECTORY",
          status: "APPLIED",
        },
        {
          attempted: true,
          operation: "RETAIN_TRAJECTORY",
          status: "APPLIED",
        },
        {
          attempted: true,
          operation: "REVISE_DECISION",
          status: "APPLIED",
          officialStatement: "Énoncé révisé par le propriétaire.",
        },
        {
          attempted: true,
          operation: "OPEN_CYCLE",
          status: "NOT_EXECUTED",
          reasonCode: "ADMISSION_DEPENDENCY_BLOCKED",
        },
      ],
    });
    expect(text).not.toMatch(/J'ai enregistré \d+ arbitrages/);
    expect(text).toContain("Énoncé officiellement enregistré.");
    expect(text).not.toContain("Formulation proposée par Nora.");
    expect(text).toContain("proposition de trajectoire");
    expect(text).toContain("L'orientation de trajectoire est retenue.");
    expect(text).toContain("La décision a été révisée : Énoncé révisé par le propriétaire.");
    expect(text).toContain("n'a pas été exécuté");
  });

  it("shows an already applied effect without turning it into a new record", () => {
    const text = composePilotageEffectRestitution({
      priorContent: "",
      effects: [
        {
          attempted: true,
          operation: "RECORD_DECISION",
          status: "ALREADY_APPLIED",
        },
        {
          attempted: true,
          operation: "CLOSE_CYCLE",
          status: "APPLIED",
        },
      ],
    });
    expect(text).toContain("déjà en place");
    expect(text).toContain("Le cycle est maintenant clos.");
    expect(text).not.toMatch(/arbitrages/);
  });
});

describe("partial document consultation label", () => {
  it("does not present a partial document read as a full consultation", () => {
    const label = projectActivityLabel({
      phase: "d4.read",
      summary: "PARTIAL: Gestion du parc",
      status: "COMPLETED",
      detail: { kind: "D4", coverage: "PARTIAL", title: "Gestion du parc informatique Novalis" },
    });
    expect(label.toLowerCase()).toContain("partielle");
    expect(label.toLowerCase()).not.toMatch(/^document consulté/);
  });
});
