import { describe, expect, it } from "vitest";
import { contractReferenceConflict, pageContractIndex, projectContractReading, readContinuationRefusal } from "@/domains/conversation/contract-read-tools";
import { restitutionFormatMarkdown } from "@/domains/execution/restitution-format";
import { restitutionFormatReading } from "@/components/figma/realization-presentation";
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
    const row = {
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
      };
    const reading = projectContractReading(row, "full", 200);
    expect(reading.coverage).toBe("PAGE");
    expect(reading).not.toHaveProperty("instruction");
    expect(reading.nextOffset).toBe(200);
    expect(reading.note).toMatch(/nextOffset/);
    let offset: number | null = 0;
    let gathered = "";
    for (let step = 0; step < 80 && offset != null; step += 1) {
      const page = step === 0 ? reading : projectContractReading(row, "full", 200, offset);
      gathered += "excerpt" in page ? page.excerpt : "";
      offset = page.nextOffset;
      if (page.nextOffset == null) break;
    }
    expect(gathered.length).toBe(reading.chars);
  });

  it("returns the executor when the contract fits the budget and refuses a conflicting version", () => {
    const reading = projectContractReading(
      {
        id: "tctr_1",
        contractKey: "rctr_1",
        version: 2,
        fingerprint: "fp",
        instructionFingerprint: "ifp",
        status: "DRAFT",
        preparationId: "prep",
        cognitiveWorkId: null,
        cognitiveRevision: null,
        interventionId: null,
        interventionAttachment: "QUALIFIED",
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
          instructionText: "Instruction assez longue pour le contrat.",
          risks: [],
          exclusions: [],
          acceptance: { criteria: ["critere suffisant"], expectedProofs: [] },
          executor: { kind: "CURSOR_SDK_LOCAL", capabilities: ["tests"], permissionsNeeded: ["lecture"] },
          stopConditions: [],
          reversibilityLimits: [],
          gitScope: null,
        },
        readiness: null,
        createdAt: "2026-12-07T00:00:00.000Z",
        updatedAt: "2026-12-07T00:00:00.000Z",
      },
      "full",
    );
    expect(reading.coverage).toBe("COMPLETE");
    expect(reading).toMatchObject({ executor: { capabilities: ["tests"], permissionsNeeded: ["lecture"] } });
    expect(contractReferenceConflict({ contractKey: "rctr_1", version: 2 }, { version: 1 })).toMatch(/incompatibles/);
    expect(contractReferenceConflict({ contractKey: "rctr_1", version: 2 }, { contractKey: "rctr_2" })).toMatch(/incompatibles/);
    expect(contractReferenceConflict({ contractKey: "rctr_1", version: 2 }, { contractKey: "rctr_1", version: 2 })).toBeNull();
    expect(readContinuationRefusal({ offset: 8000, contractKey: "rctr_1", fingerprint: "a".repeat(64) })).toMatch(/version exacte/);
    expect(readContinuationRefusal({ offset: 8000, contractId: "tctr_1", version: 1 })).toMatch(/empreinte/);
    expect(readContinuationRefusal({ offset: 0, contractKey: "rctr_1" })).toBeNull();
    const format = restitutionFormatReading(restitutionFormatMarkdown());
    expect(format?.sections.map((section) => section.title)).toContain("Champs obligatoires");
    expect(restitutionFormatReading("Format historique différent.")).toBeNull();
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
    ).toMatch(/Aucune opération de publication/);
    expect(
      gitScopeLabel({ required: false, repositoryFullName: null, publicationOps: [] }),
    ).toMatch(/n'exige pas Git/);
  });
});
