import { describe, expect, it } from "vitest";
import { pageContractIndex, projectContractReading } from "@/domains/conversation/contract-read-tools";
import { renderSafeMarkdownHtml } from "@/components/SafeMarkdown";
import { gitScopeLabel } from "@/components/figma/realization-presentation";

describe("contract discovery presentation", () => {
  it("pages an index without hiding the remainder", () => {
    const items = Array.from({ length: 25 }, (_, index) => index);
    const first = pageContractIndex(items, 0, 20);
    expect(first.returned).toBe(20);
    expect(first.remaining).toBe(5);
    expect(first.coverage).toBe("PAGE");
    const next = pageContractIndex(items, 20, 20);
    expect(next.returned).toBe(5);
    expect(next.remaining).toBe(0);
    expect(next.coverage).toBe("COMPLETE");
  });

  it("refuses a silent excerpt when the requested contract exceeds the budget", () => {
    const reading = projectContractReading(
      {
        id: "tctr_1",
        contractKey: "rctr_1",
        version: 1,
        fingerprint: "fp",
        instructionFingerprint: "ifp",
        status: "DRAFT",
        preparationId: "prep",
        cognitiveWorkId: null,
        cognitiveRevision: null,
        interventionId: null,
        interventionAttachment: "UNQUALIFIED_HISTORICAL",
        supersedesContractId: null,
        correctsContractId: null,
        originAttemptId: null,
        body: {
          title: "Contrat",
          engagements: { willDo: "x", willNotDo: "y", expectedResult: "z", pilotControl: "p" },
          volets: {
            mission: "m",
            perimeter: "p",
            capabilitiesAuthority: "c",
            stopConditions: "s",
            proofsSources: "q",
            integrity: "i",
          },
          instructionText: "instruction ".repeat(800),
          risks: [],
          exclusions: [],
          acceptance: { criteria: ["critere suffisant"], expectedProofs: [] },
          executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
          stopConditions: [],
          reversibilityLimits: [],
          gitScope: null,
        },
        readiness: null,
        createdAt: "2026-12-07T00:00:00.000Z",
        updatedAt: "2026-12-07T00:00:00.000Z",
      },
      "full",
      200,
    );
    expect(reading.coverage).toBe("PARTIAL");
    expect(reading).not.toHaveProperty("instruction");
    expect(reading.note).toMatch(/budget/);
  });

  it("keeps markdown headings and lists", () => {
    const html = renderSafeMarkdownHtml("### Périmètre\n\n- Noyau métier\n- Tests isolés\n\n### Exclusions\n\n- Interface");
    expect(html).toContain("<h3>");
    expect(html).toContain("<li>");
    expect(html).toContain("Périmètre");
    expect(html).toContain("Exclusions");
  });

  it("does not present a read-only repository as an authorized publication", () => {
    expect(
      gitScopeLabel({
        required: true,
        repositoryFullName: "acme/app",
        gitEffect: "read",
        businessMutation: false,
        publicationOps: [],
      }),
    ).toMatch(/Aucune publication distante/);
    expect(
      gitScopeLabel({ required: false, repositoryFullName: null, publicationOps: [] }),
    ).toMatch(/n'est pas requis/);
  });
});
