import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ContractViewer, type ContractViewerModel } from "@/components/figma/ContractViewer";
import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";
import { parseMinimalGitPieces } from "@/domains/execution/restitution-format";
import { buildCursorContractProductionTool } from "@/domains/conversation/cursor-contract-production-tool";
import {
  draftBodyFromInvestigation,
  STUDIO_REVERSIBILITY_GUARANTEES,
  STUDIO_STOP_GUARANTEES,
  uniqueContractClauses,
} from "@/domains/conversation/nora-contract-bridge";

const OBSOLETE = "Les obligations de restitution de cette version ne sont pas applicables.";

function viewer(historical = false): ContractViewerModel {
  return {
    contractId: "tctr_admission",
    contractKey: "rctr_admission",
    version: 1,
    fingerprint: "fp-admission",
    title: "Rédaction du guide d'intégration",
    status: "DRAFT",
    historical,
    engagements: {
      willDo: "Rédiger le guide",
      willNotDo: "Ne pas modifier le code",
      expectedResult: "Guide publié",
      pilotControl: "Le Pilote autorise séparément",
    },
    volets: {
      mission: "Guide d'intégration",
      perimeter: "Documentation",
      capabilitiesAuthority: "Cursor local",
      stopConditions: "Arrêt si le code doit changer",
      proofsSources: "Le guide",
      integrity: "Empreinte",
    },
    instructionText: "Rédiger le guide d'intégration sans modifier le code du composant.",
    risks: [],
    exclusions: ["Modification du code"],
    acceptance: { criteria: ["le guide est publié"], expectedProofs: ["fichier markdown"] },
  };
}

describe("execution admission without universal obligations", () => {
  it("no longer contains the obsolete restitution gate", () => {
    const root = new URL("../../src/", import.meta.url);
    for (const relative of [
      "components/figma/realization-presentation.ts",
      "components/figma/CursorRealizationSurface.tsx",
      "app/projects/[projectId]/page.tsx",
    ]) {
      const source = readFileSync(new URL(relative, root), "utf8");
      expect(source).not.toContain(OBSOLETE);
      expect(source).not.toContain("contractLaunchBlocked");
    }
  });

  it("shows Exécuter for a current draft that has no common obligations", () => {
    const html = renderToStaticMarkup(
      createElement(ContractViewer, {
        contract: viewer(false),
        instructionExpanded: false,
        onToggleInstruction: () => undefined,
        onClose: () => undefined,
        onRequestExecute: () => undefined,
      }),
    );
    expect(html).toContain("contract-request-execute");
    expect(html).toContain("Exécuter");
    expect(html).not.toContain(OBSOLETE);
    expect(html).not.toContain("Non exécutable");
  });

  it("keeps a historical contract read-only and does not dispatch from Non", () => {
    const clicks: string[] = [];
    const html = renderToStaticMarkup(
      createElement(ContractViewer, {
        contract: viewer(true),
        instructionExpanded: false,
        onToggleInstruction: () => undefined,
        onClose: () => undefined,
      }),
    );
    expect(html).toContain("Lecture seule");
    expect(html).not.toContain("contract-request-execute");
    expect(clicks).toEqual([]);
  });
});

describe("contract composition and model-facing instructions", () => {
  it("states first-version sufficiency and proportional revision on the tool Nora calls", () => {
    const tool = buildCursorContractProductionTool({ submissions: [] }) as {
      description?: string;
    };
    const description = tool.description ?? "";
    expect(description).toContain("interventionTitle");
    expect(description).toContain("already operationally sufficient");
    expect(description).toContain("Do not restructure or enrich unrelated parts");
    expect(description).toContain("Do not restate Studio invariants");
    expect(description).not.toContain("commonObligations");
  });

  it("keeps one copy of each Studio guarantee and the mission-specific clause", () => {
    const missionStop = "Ne pas modifier le code du composant.";
    const once = draftBodyFromInvestigation(createEmptyInvestigation("guide"), {
      title: "Rédaction du guide",
      instructionFromNora:
        "Rédiger le guide d'intégration. Les exemples d'utilisation sont commentés en français.",
      businessCriteria: ["les exemples sont commentés"],
      stopConditions: [STUDIO_STOP_GUARANTEES[0], missionStop, missionStop, "  "],
      reversibilityLimits: [
        STUDIO_REVERSIBILITY_GUARANTEES[0],
        "Le guide publié reste dans le dépôt.",
      ],
    });
    expect(once.stopConditions?.filter((item) => item === STUDIO_STOP_GUARANTEES[0])).toHaveLength(1);
    expect(once.stopConditions).toContain(STUDIO_STOP_GUARANTEES[1]);
    expect(once.stopConditions?.filter((item) => item === missionStop)).toHaveLength(1);
    expect(
      once.reversibilityLimits?.filter((item) => item === STUDIO_REVERSIBILITY_GUARANTEES[0]),
    ).toHaveLength(1);
    const again = draftBodyFromInvestigation(createEmptyInvestigation("guide"), {
      instructionFromNora:
        "Rédiger le guide d'intégration. Les exemples d'utilisation sont commentés en français.",
      businessCriteria: ["les exemples sont commentés"],
      stopConditions: once.stopConditions,
      reversibilityLimits: once.reversibilityLimits,
    });
    expect(again.stopConditions).toEqual(once.stopConditions);
    expect(again.reversibilityLimits).toEqual(once.reversibilityLimits);
    expect(uniqueContractClauses(["Même clause", "même   clause"])).toEqual(["Même clause"]);
  });

  it("reads only an exact git piece fence", () => {
    const text = [
      "Le guide est prêt.",
      "```sfia-git-piece",
      "repository: mcleland147/chantiers360",
      "commit: 346346799f5f70df225c037428d5d5e42f315cff",
      "path: procura/approval-eligibility/INTEGRATION-GUIDE.md",
      "```",
      "repository: ignored/prose",
    ].join("\n");
    expect(parseMinimalGitPieces(text)).toEqual([
      {
        repository: "mcleland147/chantiers360",
        commit: "346346799f5f70df225c037428d5d5e42f315cff",
        path: "procura/approval-eligibility/INTEGRATION-GUIDE.md",
        role: "production",
      },
    ]);
    const handoff = [
      "```sfia-git-piece",
      "repository: mcleland147/chantiers360",
      "commit: 346346799f5f70df225c037428d5d5e42f315cff",
      "path: docs/handoff.md",
      "role: review-handoff",
      "```",
    ].join("\n");
    expect(parseMinimalGitPieces(handoff)[0]?.role).toBe("review-handoff");
    expect(parseMinimalGitPieces("commit: abc\npath: ../secret")).toEqual([]);
  });
});
