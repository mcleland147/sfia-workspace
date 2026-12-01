import { describe, expect, it } from "vitest";
import { projectRealizationFollowup, realizationDuration } from "@/components/figma/realization-followup";
import { visualReferenceAllowed } from "@/components/figma/visual-reference-access";
import { finishedReferenceSource } from "@/components/figma/visual-reference-fixtures";

describe("visual reference isolation", () => {
  it("stays closed without the qualification flag", () => {
    expect(visualReferenceAllowed({ STUDIO_LANE: "DEV" })).toBe(false);
    expect(visualReferenceAllowed({ STUDIO_VISUAL_REFERENCE: "0", STUDIO_LANE: "DEV" })).toBe(false);
  });

  it("stays closed on RECETTE even if the flag is present", () => {
    expect(visualReferenceAllowed({ STUDIO_VISUAL_REFERENCE: "1", STUDIO_LANE: "RECETTE" })).toBe(false);
  });

  it("opens only for an explicit qualification process", () => {
    expect(visualReferenceAllowed({ STUDIO_VISUAL_REFERENCE: "1", STUDIO_LANE: "DEV" })).toBe(true);
  });

  it("projects the finished reference through the product function", () => {
    const view = projectRealizationFollowup(finishedReferenceSource());
    expect(view.kind).toBe("finished_available");
    expect(view.title).toBe("Réalisation terminée");
    expect(view.situation).toContain("synthèse SDK");
    expect(realizationDuration(finishedReferenceSource())).toBe("12 min 42 s");
  });
});
