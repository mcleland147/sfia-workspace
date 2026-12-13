import { describe, expect, it } from "vitest";
import {
  assertContractBodyComplete,
  evaluateContractReadiness,
} from "@/domains/execution/technical-contract";
import { qualificationInspectionRef } from "@/domains/execution/mandate-applicability";
import { contractConfirmationApplies } from "@/domains/conversation/investigation-state";
import type { TechnicalContractBody } from "@/domains/execution/types";
import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
import {
  buildNoraFinalAnalysisBrief,
  classifyAttachedNoraPayload,
  qualifyCursorRealization,
} from "@/domains/proofs/cursor-qualify";

function sampleBody(): TechnicalContractBody {
  return {
    title: "Mission test",
    engagements: {
      willDo: "Modifier README",
      willNotDo: "Pas de merge",
      expectedResult: "README mis à jour",
      pilotControl: "HumanDecision Exécuter",
    },
    volets: {
      mission: "doc",
      perimeter: "README.md",
      capabilitiesAuthority: "Cursor SDK local",
      stopConditions: "STOP demandé",
      proofsSources: "diff + handoff",
      integrity: "fingerprint",
    },
    instructionText: "éditer README",
    risks: ["faible"],
    exclusions: ["PR"],
    acceptance: { criteria: ["diff"], expectedProofs: ["handoff"] },
    executor: {
      kind: "CURSOR_SDK_LOCAL",
      capabilities: ["edit"],
      permissionsNeeded: ["workspace"],
    },
    stopConditions: ["STOP"],
    reversibilityLimits: ["pas de rollback auto"],
    gitScope: null,
  };
}

describe("ML5 P1 — contract readiness + Nora brief distinction", () => {
  it("document complete ≠ READY when unknown restrictions", () => {
    const body = sampleBody();
    assertContractBodyComplete(body);
    const r = evaluateContractReadiness({
      body,
      unknownRestrictions: ["scope.git.unknown"],
    });
    expect(r.documentComplete).toBe(true);
    expect(r.ready).toBe(false);
    expect(r.blockedReasons.some((b) => b.includes("UNKNOWN_RESTRICTIONS"))).toBe(true);
  });

  it("does not block a contract that omits the historical restitution boilerplate", () => {
    const r = evaluateContractReadiness({ body: sampleBody(), sourcesSufficient: true });
    expect(r.blockedReasons).not.toContain("COMMON_OBLIGATIONS_ABSENT");
    expect(r.blockedReasons).not.toContain("GIT_DESTINATION_ABSENT");
  });

  it("ready when the document and the restitution texts are established", () => {
    const r = evaluateContractReadiness({
      body: withScriptedRestitution(sampleBody()),
      sourcesSufficient: true,
    });
    expect(r.ready).toBe(true);
  });

  it("refuses a placeholder mission and missing criteria", () => {
    const body = sampleBody();
    body.volets.mission = "Non établi";
    body.acceptance.criteria = [];
    const refused = evaluateContractReadiness({ body, sourcesSufficient: true });
    expect(refused.ready).toBe(false);
    expect(refused.blockedReasons).toContain("CONTRACT_NOT_ESTABLISHED");
    expect(refused.blockedReasons).toContain("CRITERIA_ABSENT");
  });

  it("accepts only a confirmation of the exact current contract", () => {
    const confirmation = {
      result: "unchanged_applicable" as const,
      projectId: "proj",
      pilotId: "pilot",
      contractId: "tctr_a",
      contractKey: "rctr_a",
      version: 2,
      fingerprint: "fp-2",
      workId: "cgw",
      confirmationRevision: 8,
      sourceRefs: ["D4:doc@drev"],
      restrictionRefs: ["q1"],
    };
    const base = {
      confirmation,
      projectId: "proj",
      pilotId: "pilot",
      contractId: "tctr_a",
      version: 2,
      fingerprint: "fp-2",
      workId: "cgw",
      revision: 8,
    };
    expect(contractConfirmationApplies(base).ok).toBe(true);
    expect(contractConfirmationApplies({ ...base, contractId: "tctr_b" }).ok).toBe(false);
    expect(contractConfirmationApplies({ ...base, version: 1 }).ok).toBe(false);
    expect(contractConfirmationApplies({ ...base, fingerprint: "fp-1" }).ok).toBe(false);
    expect(contractConfirmationApplies({ ...base, revision: 9 }).ok).toBe(false);
    expect(contractConfirmationApplies({ ...base, confirmation: null }).ok).toBe(false);
  });

  it("keeps the inspected version identity when readiness changes", () => {
    const first = qualificationInspectionRef({
      contractId: "tctr_a",
      version: 2,
      fingerprint: "fp-2",
      readiness: { cognitiveFiliation: { qualificationRevision: 8 } },
    });
    const later = qualificationInspectionRef({
      contractId: "tctr_a",
      version: 2,
      fingerprint: "fp-2",
      readiness: { cognitiveFiliation: { qualificationRevision: 9 } },
    });
    expect(later).toBe(first);
  });

  it("attached payload is technical brief, not Nora cognitive", () => {
    const q = qualifyCursorRealization({
      contractFingerprint: "abc",
      handoffStatus: null,
      reportMarkdown: null,
      manifest: null,
    });
    const brief = buildNoraFinalAnalysisBrief(q);
    expect(classifyAttachedNoraPayload(brief)).toBe("TECHNICAL_BRIEF");
    expect(brief).toMatch(/pas un avis Nora/);
  });
});
