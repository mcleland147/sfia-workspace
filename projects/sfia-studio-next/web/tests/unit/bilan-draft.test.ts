import { describe, expect, it } from "vitest";
import { offerComposerDraft, realizationBilanDraft } from "@/components/figma/bilan-draft";

describe("realization bilan draft", () => {
  it("prepares an editable ask without sending it", () => {
    const text = realizationBilanDraft({
      intent: "ask-bilan",
      title: "Document technique sur les refus d'approbation Procura",
      contractVersion: 2,
      statusLabel: "Terminée",
    });
    expect(text).toContain("Peux-tu établir le bilan");
    expect(text).toContain("Contrat : version 2.");
    expect(text).toContain("Terminée");
    expect(text).not.toContain("tctr_");
  });

  it("does not ask to regenerate when discussing an existing bilan", () => {
    const text = realizationBilanDraft({
      intent: "discuss-bilan",
      title: "Guide",
      contractVersion: 2,
      statusLabel: "Terminée",
    });
    expect(text).toContain("déjà enregistré");
    expect(text).toContain("pas de le régénérer");
  });

  it("keeps a user draft and replaces only a previous offer", () => {
    const first = realizationBilanDraft({ intent: "ask-bilan", title: "A", contractVersion: 1, statusLabel: "Terminée" });
    const second = realizationBilanDraft({ intent: "ask-bilan", title: "B", contractVersion: 2, statusLabel: "Terminée" });
    expect(offerComposerDraft("", null, first)).toBe(first);
    expect(offerComposerDraft("Mon texte", first, second)).toBe("Mon texte");
    expect(offerComposerDraft(first, first, second)).toBe(second);
  });
});
