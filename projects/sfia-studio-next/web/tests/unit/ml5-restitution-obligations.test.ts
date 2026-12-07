import { describe, expect, it } from "vitest";
import { dispatchCursorRun } from "@/domains/execution/cursor-sdk-adapter";
import { buildCursorGitMandateFromScope } from "@/domains/execution/cursor-git-option-a";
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
    const enriched = applyCommonRestitution(noraBody(), null, "rctr_audit");
    expect(enriched.acceptance.criteria).toEqual(["le constat cite le fichier lu"]);
    expect(enriched.acceptance.expectedProofs).toEqual(["note Nora: capture de l'écran d'audit"]);
    expect(enriched.acceptance.commonObligations).toEqual({
      formatVersion: "v1",
      ...COMMON_RESTITUTION_OBLIGATIONS,
      restitutionFormatText: restitutionFormatMarkdown(),
    });
    expect(enriched.gitScope?.businessMutation).toBe(false);
    expect(enriched.gitScope?.restitutionFolderRule).toBeNull();
    expect(enriched.gitScope?.workBranch).toBeNull();
    expect(enriched.gitScope?.required).toBe(false);
  });

  it("keeps a code mission as a business mutation and a complete destination ready", () => {
    const source = noraBody();
    source.gitScope = {
      required: true,
      gitEffect: "mutate",
      repositoryFullName: "equipe/produit",
      workBranch: "qualif/restitution",
    };
    const enriched = applyCommonRestitution(
      source,
      {
        repositoryFullName: "equipe/produit",
        baseRef: "main",
        baseSha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        workBranch: "qualif/restitution",
        publicationOps: ["commit", "push"],
        contradictory: false,
      },
      "rctr_code",
    );
    expect(enriched.gitScope?.businessMutation).toBe(true);
    expect(enriched.gitScope?.required).toBe(true);
    expect(enriched.gitScope?.determinantUnknown).toBe(false);
    expect(enriched.gitScope?.workBranch).toBe("qualif/restitution");
    expect(enriched.gitScope?.baseSha).toBeNull();
    expect(enriched.gitScope?.publicationOps).toEqual(["create_branch", "commit", "push"]);
    expect(restitutionBlockedReasons(enriched)).toEqual([]);
    const restricted = noraBody();
    restricted.gitScope = {
      required: true,
      gitEffect: "mutate",
      repositoryFullName: "equipe/produit",
      baseSha: "abc123",
    };
    const fakeSha = applyCommonRestitution(
      restricted,
      {
        repositoryFullName: "equipe/produit",
        baseRef: "",
        baseSha: null,
        workBranch: null,
        publicationOps: ["create_branch", "commit", "push"],
        contradictory: false,
      },
      "rctr_code",
    );
    expect(restitutionBlockedReasons(fakeSha)).toContain("GIT_BASE_SHA_INVALID");
    const open = noraBody();
    open.gitScope = { required: true, gitEffect: "mutate", repositoryFullName: "equipe/produit" };
    const withoutBranch = applyCommonRestitution(
      open,
      {
        repositoryFullName: "equipe/produit",
        baseRef: "",
        baseSha: null,
        workBranch: null,
        publicationOps: ["create_branch", "commit", "push"],
        contradictory: false,
      },
      "rctr_code",
    );
    expect(withoutBranch.gitScope?.workBranch).toBeNull();
    expect(restitutionBlockedReasons(withoutBranch)).toEqual([]);
  });

  it("refuses a missing destination and a contradictory proposal", () => {
    const missing = applyCommonRestitution(noraBody(), null, "rctr_audit");
    expect(restitutionBlockedReasons(missing)).not.toContain("GIT_DESTINATION_ABSENT");
    const needsGit = noraBody();
    needsGit.gitScope = { required: true };
    const blocked = applyCommonRestitution(needsGit, null, "rctr_audit");
    expect(restitutionBlockedReasons(blocked)).toContain("GIT_DESTINATION_ABSENT");
    expect(evaluateContractReadiness({ body: blocked, sourcesSufficient: true }).ready).toBe(false);

    const source = noraBody();
    source.gitScope = { required: false, repositoryFullName: "autre/depot" };
    const conflict = applyCommonRestitution(
      source,
      {
        repositoryFullName: "equipe/produit",
        baseRef: "main",
        baseSha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        workBranch: "qualif/restitution",
        publicationOps: ["commit", "push"],
        contradictory: false,
      },
      "rctr_audit",
    );
    expect(restitutionBlockedReasons(conflict)).toContain("GIT_DESTINATION_CONTRADICTORY");
    expect(conflict.gitScope?.repositoryFullName).toBeNull();
  });

  it("keeps an unknown Git need unknown", () => {
    const source = noraBody();
    source.gitScope = { required: false, determinantUnknown: true };
    const enriched = applyCommonRestitution(
      source,
      {
        repositoryFullName: "equipe/produit",
        baseRef: "main",
        baseSha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        workBranch: "qualif/restitution",
        publicationOps: ["commit", "push"],
        contradictory: false,
      },
      "rctr_audit",
    );
    expect(enriched.gitScope?.determinantUnknown).toBe(true);
    expect(enriched.gitScope?.businessMutation).toBe(false);
    expect(evaluateContractReadiness({ body: enriched, sourcesSufficient: true }).blockedReasons).toContain(
      "GIT_UNKNOWN",
    );
  });

  it("does not accept a client paraphrase as the obligation", () => {
    const enriched = withScriptedRestitution(noraBody());
    enriched.acceptance.commonObligations = {
      ...COMMON_RESTITUTION_OBLIGATIONS,
      sdkReport: "rapport libre rédigé par le client",
    };
    expect(restitutionBlockedReasons(enriched)).toContain("COMMON_OBLIGATIONS_ABSENT");
  });

  it("builds a restitution mandate for an audit that does not mutate the repository", () => {
    const source = noraBody();
    source.gitScope = {
      required: true,
      gitEffect: "read",
      baseRef: "main",
      workBranch: "qualif/restitution",
    };
    const enriched = applyCommonRestitution(
      source,
      {
        repositoryFullName: "equipe/produit",
        baseRef: "main",
        baseSha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
        workBranch: "qualif/restitution",
        publicationOps: ["commit", "push"],
        contradictory: false,
      },
      "rctr_audit",
    );
    const mandate = buildCursorGitMandateFromScope(enriched.gitScope);
    expect(enriched.gitScope?.publicationOps ?? []).toEqual([]);
    expect(mandate?.allowedOps ?? []).not.toContain("push");
    expect(mandate?.allowPullRequest).not.toBe(true);
    expect(enriched.gitScope?.businessMutation).toBe(false);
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
    const enriched = applyCommonRestitution(noraBody(), null, "rctr_audit");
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
    expect(inspectedRestitutionFormat(null)).toContain("non figé");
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
    expect(historicalProjection).toContain("non figé");
    expect(historicalProjection).not.toContain("Champs obligatoires");
    expect(restitutionBlockedReasons(historical)).toContain("RESTITUTION_FORMAT_NOT_FROZEN");
    expect(technicalContractFingerprint(enriched)).not.toBe(technicalContractFingerprint(historical));
  });
});
