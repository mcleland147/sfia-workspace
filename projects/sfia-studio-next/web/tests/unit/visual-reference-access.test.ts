import { describe, expect, it } from "vitest";
import { projectRealizationFollowup, realizationDuration } from "@/components/figma/realization-followup";
import { visualReferenceAllowed } from "@/components/figma/visual-reference-access";
import { finishedReferenceSource } from "@/components/figma/visual-reference-fixtures";

const open = { STUDIO_VISUAL_REFERENCE: "1", STUDIO_E2E: "1", STUDIO_LANE: "DEV" };

describe("visual reference isolation", () => {
  it("stays closed on nominal DEV", () => {
    expect(visualReferenceAllowed({ STUDIO_LANE: "DEV" })).toBe(false);
    expect(visualReferenceAllowed({ STUDIO_VISUAL_REFERENCE: "0", STUDIO_E2E: "1", STUDIO_LANE: "DEV" })).toBe(false);
    expect(visualReferenceAllowed({ STUDIO_VISUAL_REFERENCE: "1", STUDIO_LANE: "DEV" })).toBe(false);
  });

  it("stays closed on RECETTE, STABLE, an unknown lane and a missing lane", () => {
    expect(visualReferenceAllowed({ ...open, STUDIO_LANE: "RECETTE" })).toBe(false);
    expect(visualReferenceAllowed({ ...open, STUDIO_LANE: "STABLE" })).toBe(false);
    expect(visualReferenceAllowed({ ...open, STUDIO_LANE: "QUAL" })).toBe(false);
    expect(visualReferenceAllowed({ STUDIO_VISUAL_REFERENCE: "1", STUDIO_E2E: "1" })).toBe(false);
  });

  it("opens only for the explicit DEV qualification build", () => {
    expect(visualReferenceAllowed(open)).toBe(true);
  });

  it("projects the finished reference through the product function", () => {
    const view = projectRealizationFollowup(finishedReferenceSource());
    expect(view.kind).toBe("finished_available");
    expect(view.title).toBe("Réalisation terminée");
    expect(view.description).toContain("accessibles");
    expect(view.situation).toContain("synthèse SDK");
    expect(realizationDuration(finishedReferenceSource())).toBe("12 min 42 s");
  });

  it("does not call collected restitutions accessible when current access is absent", () => {
    const source = finishedReferenceSource();
    source.currentAccessAuthorized = false;
    const view = projectRealizationFollowup(source);
    expect(view.description).not.toContain("accessibles");
    expect(view.reminder).not.toContain("disponibles");
  });
});
