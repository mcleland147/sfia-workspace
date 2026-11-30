import { describe, expect, it } from "vitest";
import { dispatchCursorRun } from "@/domains/execution/cursor-sdk-adapter";
import { evaluateContractReadiness } from "@/domains/execution/technical-contract";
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
    expect(enriched.acceptance.commonObligations).toEqual(COMMON_RESTITUTION_OBLIGATIONS);
    expect(enriched.gitScope?.businessMutation).toBe(false);
    expect(enriched.gitScope?.restitutionFolderRule).toBe("restitution/rctr_audit/<attemptId>");
    expect(enriched.gitScope?.required).toBe(false);
  });

  it("keeps a code mission as a business mutation and a complete destination ready", () => {
    const source = noraBody();
    source.gitScope = { required: true, repositoryFullName: "equipe/produit" };
    const enriched = applyCommonRestitution(
      source,
      {
        repositoryFullName: "equipe/produit",
        baseRef: "main",
        baseSha: "abc123",
        workBranch: "sfia/restitution",
        businessMutation: true,
        contradictory: false,
      },
      "rctr_code",
    );
    expect(enriched.gitScope?.businessMutation).toBe(true);
    expect(enriched.gitScope?.required).toBe(true);
    expect(enriched.gitScope?.workBranch).toBe("sfia/restitution");
    expect(restitutionBlockedReasons(enriched)).toEqual([]);
  });

  it("refuses a missing destination and a contradictory proposal", () => {
    const missing = applyCommonRestitution(noraBody(), null, "rctr_audit");
    expect(evaluateContractReadiness({ body: missing, sourcesSufficient: true }).ready).toBe(false);
    expect(restitutionBlockedReasons(missing)).toContain("GIT_DESTINATION_ABSENT");

    const source = noraBody();
    source.gitScope = { required: false, repositoryFullName: "autre/depot" };
    const conflict = applyCommonRestitution(
      source,
      {
        repositoryFullName: "equipe/produit",
        baseRef: "main",
        baseSha: "abc123",
        workBranch: "sfia/restitution",
        businessMutation: false,
        contradictory: false,
      },
      "rctr_audit",
    );
    expect(restitutionBlockedReasons(conflict)).toContain("GIT_DESTINATION_CONTRADICTORY");
    expect(conflict.gitScope?.repositoryFullName).toBeNull();
  });

  it("does not accept a client paraphrase as the obligation", () => {
    const enriched = withScriptedRestitution(noraBody());
    enriched.acceptance.commonObligations = {
      ...COMMON_RESTITUTION_OBLIGATIONS,
      sdkReport: "rapport libre rédigé par le client",
    };
    expect(restitutionBlockedReasons(enriched)).toContain("COMMON_OBLIGATIONS_ABSENT");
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
});
