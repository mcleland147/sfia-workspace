import { describe, expect, it } from "vitest";
import * as mandate from "@/domains/execution/mandate-applicability";
import { technicalContractFingerprint } from "@/domains/execution/technical-contract-fingerprint";
import type { TechnicalContractBody } from "@/domains/execution/types";

function body(title: string): TechnicalContractBody {
  return {
    title,
    engagements: {
      willDo: "Observer le module",
      willNotDo: "Ne pas élargir le mandat",
      expectedResult: "Un constat",
      pilotControl: "Le Pilote autorise",
    },
    volets: {
      mission: "Observer",
      perimeter: "borné",
      capabilitiesAuthority: "Cursor",
      stopConditions: "STOP",
      proofsSources: "sources",
      integrity: "empreinte",
    },
    instructionText: "Observer.",
    risks: [],
    exclusions: [],
    acceptance: { criteria: ["constat"], expectedProofs: ["note"] },
    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
    stopConditions: ["STOP"],
    reversibilityLimits: [],
    gitScope: { required: false },
  };
}

describe("documentary freshness is no longer a contract gate", () => {
  it("no longer exports the consulted-source freshness check", () => {
    expect("assessDeterminingD4Dependencies" in mandate).toBe(false);
    expect(typeof mandate.assessTechnicalContractMandateApplicability).toBe("function");
    expect(typeof mandate.assertTechnicalContractMandateApplicable).toBe("function");
  });

  it("changes the contract fingerprint when the contract itself changes", () => {
    const prepared = technicalContractFingerprint(body("Mission V2"));
    const same = technicalContractFingerprint(body("Mission V2"));
    const changed = technicalContractFingerprint(body("Mission modifiée"));
    expect(same).toBe(prepared);
    expect(changed).not.toBe(prepared);
  });

  it("does not treat a cognitive revision as a second confirmation", () => {
    expect(
      mandate.mandateCitesCurrentQualification({
        readiness: { cognitiveFiliation: { qualificationRevision: 3 } },
        effectConditions: JSON.stringify({ fingerprint: "unchanged" }),
      }).ok,
    ).toBe(true);
  });
});
