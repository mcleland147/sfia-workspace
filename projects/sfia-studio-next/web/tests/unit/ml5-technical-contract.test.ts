import { describe, expect, it } from "vitest";
import {
  instructionFingerprint,
  isMaterialContractChange,
  technicalContractFingerprint,
} from "@/domains/execution/technical-contract-fingerprint";
import { projectIntegralContract } from "@/domains/execution/technical-contract";
import type { TechnicalContractBody } from "@/domains/execution/types";

function sampleBody(instruction: string): TechnicalContractBody {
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
    instructionText: instruction,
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

describe("ML5 D — technical contract fingerprint", () => {
  it("keeps full instruction in fingerprint (no replyDraft truncation)", () => {
    const long = "X".repeat(50_000);
    const fp = technicalContractFingerprint(sampleBody(long));
    expect(fp).toHaveLength(64);
    expect(instructionFingerprint(long)).toHaveLength(64);
    expect(instructionFingerprint(long)).not.toBe(instructionFingerprint(long.slice(0, 1000)));
  });

  it("detects material instruction change", () => {
    const a = technicalContractFingerprint(sampleBody("v1 exact"));
    const b = technicalContractFingerprint(sampleBody("v2 exact"));
    expect(isMaterialContractChange(a, b)).toBe(true);
    expect(isMaterialContractChange(a, a)).toBe(false);
  });

  it("projects the same persisted body twice without rewriting it", () => {
    const body = sampleBody("instruction exacte");
    const first = projectIntegralContract({
      contractId: "ctr_1",
      contractKey: "rctr_1",
      version: 2,
      fingerprint: "abc",
      status: "READY",
      interventionId: "itv_1",
      body,
    });
    const second = projectIntegralContract({
      contractId: "ctr_1",
      contractKey: "rctr_1",
      version: 2,
      fingerprint: "abc",
      status: "READY",
      interventionId: "itv_1",
      body,
    });
    expect(second).toBe(first);
    expect(first).toContain("instruction exacte");
    expect(first).toContain("Ce qui sera fait : Modifier README");
    expect(first).toContain("Version : 2");
    expect(first).toContain("Git indiqué : non établi");
  });

  it("projects proofs, needs and a required Git scope without dropping them", () => {
    const body = sampleBody("instruction exacte");
    body.acceptance.expectedProofs = ["page locale affichée"];
    body.executor.capabilities = ["édition locale"];
    body.executor.permissionsNeeded = ["workspace de qualification"];
    body.stopConditions = ["STOP", "dépendance inconnue"];
    body.reversibilityLimits = ["pas de rollback automatique"];
    body.gitScope = {
      required: true,
      repositoryFullName: "exemple/prototype",
      baseRef: "main",
      workBranch: "qualif",
      baseSha: "abc123",
    };
    const projected = projectIntegralContract({
      contractId: "ctr_1",
      contractKey: "rctr_1",
      version: 1,
      fingerprint: "abc",
      status: "DRAFT",
      interventionId: "itv_1",
      correctsContractId: "ctr_0",
      originAttemptId: "att_0",
      body,
    });
    expect(projected).toContain("page locale affichée");
    expect(projected).toContain("édition locale");
    expect(projected).toContain("workspace de qualification");
    expect(projected).toContain("dépendance inconnue");
    expect(projected).toContain("exemple/prototype");
    expect(projected).toContain("qualif");
    expect(projected).toContain("abc123");
    expect(projected).toContain("ctr_0");
    expect(projected).toContain("instruction exacte");
    expect(projectIntegralContract({
      contractId: "ctr_1",
      contractKey: "rctr_1",
      version: 1,
      fingerprint: "abc",
      status: "DRAFT",
      interventionId: "itv_1",
      correctsContractId: "ctr_0",
      originAttemptId: "att_0",
      body,
    })).toBe(projected);
  });
});
