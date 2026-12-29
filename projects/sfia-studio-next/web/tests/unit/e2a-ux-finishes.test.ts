import { describe, expect, it } from "vitest";
import {
  decisionDisplayedTitle,
  decisionJournalSearchHit,
  decisionMatchesJournalSearch,
  decisionStateFilterLabel,
  foldJournalSearchText,
} from "@/domains/knowledge/journal-editorial";
import { recentItemFromImportedSourceConsultation } from "@/lib/project-recent-consultation";
import { mergeProjectRecentItems, recordProjectRecentItem } from "@/lib/project-recent-items";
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

  it("qualifies the field that actually matched a decision search", () => {
    const hit = decisionJournalSearchHit(
      {
        kind: "CURSOR_EXECUTION_MANDATE",
        statement: "Le pilote autorise la réalisation.",
        contractTitle: "Définir le socle opérationnel minimal d’Atlas",
      },
      "socle operationnel",
    );
    expect(hit?.matchKind).toBe("title");
    expect(hit?.snippet).toContain("Autorisation de réalisation");
    const explanationHit = decisionJournalSearchHit(
      {
        kind: "RECORD_DECISION",
        statement: "Choix officiel distinct.",
        explanationMarkdown: "Les alternatives ont été écartées.",
      },
      "alternatives",
    );
    expect(explanationHit?.matchKind).toBe("explanation");
    expect(explanationHit?.snippet).toContain("alternatives");
  });

  it("presents decision filter states in French sentence case", () => {
    expect(decisionStateFilterLabel("EN VIGUEUR")).toBe("En vigueur");
    expect(decisionStateFilterLabel("MANDAT CONSOMMÉ")).toBe("Mandat consommé");
    expect(decisionStateFilterLabel("PUBLICATION AMBIGUË")).toBe("Publication ambiguë");
    expect(decisionStateFilterLabel("REMPLACÉE")).toBe("Remplacée");
  });

  it("keeps full recent titles and imported-source identity", () => {
    const long = "Titre complet de consultation ".repeat(12).trim();
    const imported = recentItemFromImportedSourceConsultation({
      sourceId: "src_1",
      title: long,
      contentSha256: "abcdef1234567890",
    });
    expect(imported.title).toBe(long);
    expect(imported.id).toBe("src:src_1:sha:abcdef1234567890");
    const merged = mergeProjectRecentItems(
      [],
      { ...imported, consultedAtMs: 1 },
    );
    expect(merged[0]?.title).toBe(long);
    void recordProjectRecentItem;
  });
});
