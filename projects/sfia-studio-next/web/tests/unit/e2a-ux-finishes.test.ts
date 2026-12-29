import { describe, expect, it } from "vitest";
import {
  decisionDisplayedTitle,
  decisionMatchesJournalSearch,
  foldJournalSearchText,
} from "@/domains/knowledge/journal-editorial";
import { PROJECT_SURFACE_LABELS } from "@/components/shell/studio-rail";
import { recentItemGlyph } from "@/lib/project-recent-consultation";

describe("E2-A UX finishes", () => {
  it("folds accents and case for decision search", () => {
    expect(foldJournalSearchText("Opérationnel")).toBe("operationnel");
    expect(
      decisionMatchesJournalSearch(
        {
          kind: "CURSOR_EXECUTION_MANDATE",
          statement: "Le pilote autorise la réalisation.",
          contractTitle: "Définir le socle opérationnel minimal d’Atlas",
        },
        "autorisation",
      ),
    ).toBe(true);
    expect(
      decisionMatchesJournalSearch(
        {
          kind: "CURSOR_EXECUTION_MANDATE",
          statement: "Le pilote autorise la réalisation.",
          contractTitle: "Définir le socle opérationnel minimal d’Atlas",
        },
        "socle operationnel",
      ),
    ).toBe(true);
  });

  it("uses the displayed mandate title, not only the official statement", () => {
    expect(
      decisionDisplayedTitle({
        kind: "CURSOR_EXECUTION_MANDATE",
        statement: "énoncé officiel distinct",
        contractTitle: "Définir le socle opérationnel minimal d’Atlas",
      }),
    ).toBe("Autorisation de réalisation — Définir le socle opérationnel minimal d’Atlas");
  });

  it("renames the general documents navigation label", () => {
    expect(PROJECT_SURFACE_LABELS.document).toBe("Documents");
  });

  it("replaces ambiguous recent-item abbreviations", () => {
    expect(recentItemGlyph("bilan")).toBe("bilan");
    expect(recentItemGlyph("document_nora")).toBe("document");
    expect(recentItemGlyph("bilan")).not.toBe("Bil");
    expect(recentItemGlyph("document_nora")).not.toBe("Doc");
  });
});
