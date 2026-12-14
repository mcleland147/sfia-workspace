import { describe, expect, it } from "vitest";
import { offerComposerDraft, realizationBilanDraft } from "@/components/figma/bilan-draft";
import { bilanEffectLabel, storedBilanEffect } from "@/domains/conversation/turn-projection";
import { gitFileConsultation } from "@/components/figma/CanonicalBilanReading";
import { bilanPresenceFromApiBody } from "@/components/figma/RealizationFollowup";
import { cachedResolution, runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";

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

  it("keeps the durable bilan result outside Nora's prose", () => {
    const cognitive = "Le travail est fait.\nBilan non enregistré.";
    const label = bilanEffectLabel("created");
    expect(label).toBe("Bilan enregistré.");
    expect(cognitive).toContain("Bilan non enregistré");
    expect(storedBilanEffect(JSON.stringify({ realizationBilan: { notice: "projection", label, attemptId: "efx_1", result: "created" } }))?.label).toBe(label);
    expect(storedBilanEffect(JSON.stringify({ realizationBilan: { result: "created", attemptId: "efx_1", label } }))).toBeNull();
    expect(gitFileConsultation("git-file:repo_1:procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md@900750a8175a703578b1013754236b80039f26ac")).toEqual({
      repositoryId: "repo_1",
      path: "procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md",
      ref: "900750a8175a703578b1013754236b80039f26ac",
    });
    expect(gitFileConsultation("d8:read_held_production:APPROVAL-REFUSAL-DESIGN.md")).toBeNull();
  });

  it("reads the bilan envelope instead of a bare found flag", () => {
    expect(bilanPresenceFromApiBody({ reading: { found: true, restricted: false } })).toBe("recorded");
    expect(bilanPresenceFromApiBody({ reading: { found: true, restricted: true } })).toBe("restricted");
    expect(bilanPresenceFromApiBody({ reading: { found: false } })).toBe("absent");
    expect(bilanPresenceFromApiBody({ found: true } as never)).toBe("unknown");
  });

  it("reuses one resolution inside the same request and not across requests", async () => {
    let calls = 0;
    const load = async () => {
      calls += 1;
      return "current";
    };
    await runWithRequestResolutionCache(async () => {
      await cachedResolution("github-installations:pilot", load);
      await cachedResolution("github-installations:pilot", load);
    });
    expect(calls).toBe(1);
    await cachedResolution("github-installations:pilot", load);
    expect(calls).toBe(2);
  });
});
