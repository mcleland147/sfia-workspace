import { describe, expect, it } from "vitest";
import {
  attachmentResumeChoices,
  filterWorksEligibleForAttachmentResume,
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