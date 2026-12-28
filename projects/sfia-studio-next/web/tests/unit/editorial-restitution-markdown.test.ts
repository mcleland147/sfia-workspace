import { describe, expect, it } from "vitest";
import { renderSafeMarkdownHtml } from "@/components/SafeMarkdown";
import { applicativeFactsForNora } from "@/domains/conversation/mission-continuity";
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

describe("decision facts returned to Nora", () => {
  it("lists each owner outcome without a Studio sentence", () => {
    const text = applicativeFactsForNora({
      pilotage: [
        {
          attempted: true,
          operation: "RECORD_DECISION",
          status: "APPLIED",
          decisionId: "dec_1",
        },
        {
          attempted: true,
          operation: "LIFT_RESTRICTION",
          status: "REJECTED",
          reason: "Confirmation explicite requise.",
        },
      ],
    });
    expect(text).toContain("décision : enregistré");
    expect(text).toContain("pilotage : refusé");
    expect(text).toContain("Confirmation explicite requise.");
    expect(text).not.toContain("dec_1");
    expect(text).not.toContain("RECORD_DECISION");
    expect(text).not.toMatch(/J'ai enregistré|Résultat applicatif/);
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
