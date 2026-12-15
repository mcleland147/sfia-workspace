import { describe, expect, it } from "vitest";
import {
  attachmentResumeChoices,
  filterWorksEligibleForAttachmentResume,
} from "@/domains/conversation/cognitive-work-attachment";

describe("cognitive work attachment resume eligibility", () => {
  it("excludes prep-only OPEN works when a project context is active", () => {
    const works = [
      { id: "cgw_project", status: "OPEN", projectId: "proj_a", objective: "Investigation" },
      { id: "cgw_orphan", status: "OPEN", projectId: null, objective: "Ancien sas" },
    ];
    const filtered = filterWorksEligibleForAttachmentResume(works, { projectId: "proj_a" });
    expect(filtered.map((w) => w.id)).toEqual(["cgw_project"]);
  });

  it("keeps prep-only works when no project context is set", () => {
    const works = [{ id: "cgw_orphan", status: "OPEN", projectId: null, objective: "Sas" }];
    expect(filterWorksEligibleForAttachmentResume(works, { projectId: null })).toHaveLength(1);
  });

  it("does not offer orphan prep work in continue choices inside a project", () => {
    const choices = attachmentResumeChoices({
      userText: "Produire un dossier",
      projectId: "proj_a",
      works: [
        { id: "cgw_orphan", status: "OPEN", projectId: null, objective: "Démarrer Atlas" },
      ],
    });
    expect(choices).toHaveLength(1);
    expect(choices[0]?.id).toBe("attach_independent");
  });
});