import { describe, expect, it } from "vitest";
import {
  attachmentResumeChoices,
  filterWorksEligibleForAttachmentResume,
  findWorkEligibleForAttachmentResume,
  resolveProvenanceParentId,
} from "@/domains/conversation/cognitive-work-attachment";

describe("cognitive work attachment resume eligibility", () => {
  it("excludes prep-only OPEN orphans when project-scoped works exist", () => {
    const works = [
      { id: "cgw_project", status: "OPEN", projectId: "proj_a", objective: "Investigation" },
      { id: "cgw_orphan", status: "OPEN", projectId: null, objective: "Ancien sas" },
    ];
    const filtered = filterWorksEligibleForAttachmentResume(works, { projectId: "proj_a" });
    expect(filtered.map((w) => w.id)).toEqual(["cgw_project"]);
  });

  it("keeps prep-only OPEN works when no project-scoped work exists yet", () => {
    const works = [
      { id: "cgw_a", status: "OPEN", projectId: null, objective: "Sas A" },
      { id: "cgw_b", status: "OPEN", projectId: null, objective: "Sas B" },
    ];
    expect(filterWorksEligibleForAttachmentResume(works, { projectId: "proj_a" })).toHaveLength(2);
  });

  it("keeps prep-only works when no project context is set", () => {
    const works = [{ id: "cgw_orphan", status: "OPEN", projectId: null, objective: "Sas" }];
    expect(filterWorksEligibleForAttachmentResume(works, { projectId: null })).toHaveLength(1);
  });

  it("rejects cross-preparation provenance parents", () => {
    const works = [
      { id: "cgw_other_prep", preparationId: "prep_b", projectId: "proj_a" },
      { id: "cgw_here", preparationId: "prep_a", projectId: "proj_a" },
    ];
    expect(resolveProvenanceParentId(works, "cgw_other_prep", { preparationId: "prep_a", projectId: "proj_a" })).toBeNull();
    expect(resolveProvenanceParentId(works, "cgw_here", { preparationId: "prep_a", projectId: "proj_a" })).toBe("cgw_here");
  });

  it("requires eligibility not only id match", () => {
    const works = [
      { id: "cgw_orphan", status: "OPEN", projectId: null, preparationId: "prep_a" },
      { id: "cgw_live", status: "RUNNING", projectId: "proj_a", preparationId: "prep_a" },
    ];
    expect(findWorkEligibleForAttachmentResume(works, "cgw_orphan", { preparationId: "prep_a", projectId: "proj_a" })).toBeNull();
    expect(findWorkEligibleForAttachmentResume(works, "cgw_live", { preparationId: "prep_a", projectId: "proj_a" })?.id).toBe("cgw_live");
  });

  it("does not offer orphan prep work when a project-scoped work is present", () => {
    const choices = attachmentResumeChoices({
      userText: "Produire un dossier",
      projectId: "proj_a",
      works: [
        { id: "cgw_orphan", status: "OPEN", projectId: null, objective: "Démarrer Atlas" },
        { id: "cgw_live", status: "RUNNING", projectId: "proj_a", objective: "Investigation Atlas" },
      ],
    });
    expect(choices.map((c) => c.label)).toEqual(
      expect.arrayContaining([
        "Traiter cette demande indépendamment",
        "Poursuivre : Investigation Atlas",
      ]),
    );
    expect(choices.some((c) => c.label.includes("Démarrer Atlas"))).toBe(false);
  });
});