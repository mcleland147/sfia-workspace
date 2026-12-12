import { describe, expect, it } from "vitest";
import { dispatchCursorRun } from "@/domains/execution/cursor-sdk-adapter";
import { evaluateContractReadiness, projectIntegralContract } from "@/domains/execution/technical-contract";
import { inspectedRestitutionFormat, restitutionFormatMarkdown } from "@/domains/execution/restitution-format";
import { technicalContractFingerprint } from "@/domains/execution/technical-contract-fingerprint";
import {
  applyCommonRestitution,
  COMMON_RESTITUTION_OBLIGATIONS,
  restitutionBlockedReasons,
  withScriptedRestitution,
} from "@/domains/execution/restitution-obligations";
import type { TechnicalContractBody } from "@/domains/execution/types";

function noraBody(): TechnicalContractBody {
  return {
    title: "Audit du module",
    engagements: {
      willDo: "Lire le module et rendre un constat",
      willNotDo: "Ne pas modifier le dépôt métier",
      expectedResult: "Un constat vérifiable",
      pilotControl: "Le Pilote autorise",
    },
    volets: {
      mission: "Auditer le module",
      perimeter: "lecture seule",
      capabilitiesAuthority: "Cursor local",
      stopConditions: "STOP",
      proofsSources: "sources Nora",
      integrity: "empreinte",
    },
    instructionText: "Auditer sans commit de code.",
    risks: ["lecture incomplète"],
    exclusions: ["pas de correctif"],
    acceptance: {
      criteria: ["le constat cite le fichier lu"],
      expectedProofs: ["note Nora: capture de l'écran d'audit"],
    },
    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: ["lecture"], permissionsNeeded: [] },
    stopConditions: ["STOP"],
    reversibilityLimits: ["aucun fichier métier modifié"],
    gitScope: { required: false },
  };
}

describe("C1 restitution obligations", () => {
  it("adds the three obligations even when Nora did not ask, and keeps her proofs", () => {
    const enriched = applyCommonRestitution(noraBody(), "rctr_audit");
    expect(enriched.acceptance.criteria).toEqual(["le constat cite le fichier lu"]);
    expect(enriched.acceptance.expectedProofs).toEqual(["note Nora: capture de l'écran d'audit"]);
    expect(enriched.acceptance.commonObligations).toEqual({
      formatVersion: "v1",
      ...COMMON_RESTITUTION_OBLIGATIONS,
      restitutionFormatText: restitutionFormatMarkdown(),
    });
    expect(enriched.gitScope).toEqual({ required: false });
  });

  it("keeps the stated Git scope and does not add publication operations", () => {
    const source = noraBody();
    source.gitScope = {
      required: true,
      gitEffect: "mutate",
      repositoryFullName: "equipe/produit",
      workBranch: "qualif/restitution",
      publicationOps: ["commit"],
    };
    const enriched = applyCommonRestitution(source, "rctr_code");
    expect(enriched.gitScope).toEqual(source.gitScope);
    expect(enriched.gitScope?.publicationOps).toEqual(["commit"]);
    expect(restitutionBlockedReasons(enriched)).toEqual([]);
    const open = noraBody();
    open.gitScope = { required: true, gitEffect: "mutate", repositoryFullName: "equipe/produit" };
    const withoutOps = applyCommonRestitution(open, "rctr_code");
    expect(withoutOps.gitScope?.publicationOps).toBeUndefined();
    expect(withoutOps.gitScope?.workBranch).toBeUndefined();
    expect(restitutionBlockedReasons(withoutOps)).toEqual([]);
    expect(evaluateContractReadiness({ body: withoutOps, sourcesSufficient: true }).ready).toBe(true);
  });

  it("does not refuse a contract whose Git scope names no repository", () => {
    const needsGit = noraBody();
    needsGit.gitScope = { required: true };
    const kept = applyCommonRestitution(needsGit, "rctr_audit");
    expect(kept.gitScope).toEqual({ required: true });
    expect(restitutionBlockedReasons(kept)).toEqual([]);
    expect(evaluateContractReadiness({ body: kept, sourcesSufficient: true }).ready).toBe(true);
    const stated = noraBody();
    stated.gitScope = { required: false, repositoryFullName: "autre/depot" };
    const preserved = applyCommonRestitution(stated, "rctr_audit");
    expect(preserved.gitScope?.repositoryFullName).toBe("autre/depot");
  });

  it("keeps an unknown Git need unknown and executable", () => {
    const source = noraBody();
    source.gitScope = { required: false, determinantUnknown: true };
    const enriched = applyCommonRestitution(source, "rctr_audit");
    expect(enriched.gitScope).toEqual({ required: false, determinantUnknown: true });
    expect(evaluateContractReadiness({ body: enriched, sourcesSufficient: true }).blockedReasons).not.toContain(
      "GIT_UNKNOWN",
    );
    expect(evaluateContractReadiness({ body: enriched, sourcesSufficient: true }).ready).toBe(true);
  });

  it("does not accept a client paraphrase as the obligation", () => {
    const enriched = withScriptedRestitution(noraBody());
    enriched.acceptance.commonObligations = {
      ...COMMON_RESTITUTION_OBLIGATIONS,
      sdkReport: "rapport libre rédigé par le client",
    };
    expect(restitutionBlockedReasons(enriched)).toContain("COMMON_OBLIGATIONS_ABSENT");
  });

  it("does not turn a read into publication operations", () => {
    const source = noraBody();
    source.gitScope = {
      required: true,
      gitEffect: "read",
      baseRef: "main",
      workBranch: "qualif/restitution",
    };
    const enriched = applyCommonRestitution(source, "rctr_audit");
    expect(enriched.gitScope).toEqual(source.gitScope);
    expect(enriched.gitScope?.publicationOps).toBeUndefined();
    expect(enriched.gitScope?.businessMutation).toBeUndefined();
  });

  it("refuses a LIVE provider call before any SDK send", async () => {
    await expect(
      dispatchCursorRun(
        {
          attemptId: "efx_test",
          instructionText: "ne pas envoyer",
          instructionFingerprint: "fp",
          workspaceCwd: "/tmp/unused",
          idempotencyKey: "efx_test",
        },
        "LIVE",
      ),
    ).rejects.toThrow(/CURSOR_LIVE_DISPATCH_FORBIDDEN/);
  });

  it("keeps a historical body fingerprint stable and changes it when the destination changes", () => {
    const historical = noraBody();
    const first = technicalContractFingerprint(historical);
    const second = technicalContractFingerprint(historical);
    expect(second).toBe(first);
    const enriched = withScriptedRestitution(historical);
    expect(technicalContractFingerprint(enriched)).not.toBe(first);
    const moved = withScriptedRestitution(historical);
    moved.gitScope = { ...moved.gitScope!, repositoryFullName: "local-bare/autre" };
    expect(technicalContractFingerprint(moved)).not.toBe(technicalContractFingerprint(enriched));
    expect(technicalContractFingerprint(enriched)).toBe(technicalContractFingerprint(withScriptedRestitution(noraBody())));
  });

  it("keeps the inspected format frozen when the current format function would differ", () => {
    const enriched = applyCommonRestitution(noraBody(), "rctr_audit");
    const frozen = enriched.acceptance.commonObligations?.restitutionFormatText ?? "";
    expect(frozen).toBe(restitutionFormatMarkdown());
    const projected = projectIntegralContract({
      contractId: "ctr_format",
      contractKey: "rctr_audit",
      version: 1,
      fingerprint: "fp",
      status: "READY",
      interventionId: null,
      body: enriched,
    });
    expect(projected).toContain(inspectedRestitutionFormat(frozen));
    expect(inspectedRestitutionFormat(null)).toContain("non enregistré");
    expect(inspectedRestitutionFormat(null)).not.toMatch(/révision/);
    const historical = {
      ...enriched,
      acceptance: {
        ...enriched.acceptance,
        commonObligations: {
          formatVersion: enriched.acceptance.commonObligations!.formatVersion,
          sdkReport: enriched.acceptance.commonObligations!.sdkReport,
          reviewHandoff: enriched.acceptance.commonObligations!.reviewHandoff,
          gitProductions: enriched.acceptance.commonObligations!.gitProductions,
        },
      },
    };
    const historicalProjection = projectIntegralContract({
      contractId: "ctr_format",
      contractKey: "rctr_audit",
      version: 1,
      fingerprint: "fp",
      status: "READY",
      interventionId: null,
      body: historical,
    });
    expect(historicalProjection).toContain("non enregistré");
    expect(historicalProjection).not.toMatch(/révision/);
    expect(historicalProjection).not.toContain("Champs obligatoires");
    expect(restitutionBlockedReasons(historical)).toEqual([]);
    expect(technicalContractFingerprint(enriched)).not.toBe(technicalContractFingerprint(historical));
  });
});
