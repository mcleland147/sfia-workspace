import { afterEach, describe, expect, it } from "vitest";
import {
  dispatchCursorRun,
  readScriptedAdapterInvocations,
  readScriptedDispatchCount,
  readScriptedIdempotentReplayCount,
  readScriptedTransmission,
  __resetScriptedCursorRunsForTests,
} from "@/domains/execution/cursor-sdk-adapter";
import { parseMinimalGitPieces, restitutionFormatMarkdown } from "@/domains/execution/restitution-format";
import { transmissionFingerprint } from "@/domains/execution/technical-contract-fingerprint";
import {
  projectCursorTransmission,
  projectIntegralContract,
} from "@/domains/execution/technical-contract";
import {
  authorizationOutcome,
  currentExecutionDiagnostics,
} from "@/components/figma/realization-presentation";
import type { TechnicalContractBody } from "@/domains/execution/types";

const previousMode = process.env.SFIA_CURSOR_EFFECT_MODE;

afterEach(() => {
  process.env.SFIA_CURSOR_EFFECT_MODE = previousMode;
  __resetScriptedCursorRunsForTests();
});

function body(): TechnicalContractBody {
  return {
    title: "Mission",
    engagements: {
      willDo: "Mission",
      willNotDo: "Hors périmètre",
      expectedResult: "Résultat",
      pilotControl: "Le Pilote décide",
    },
    volets: {
      mission: "Mission",
      perimeter: "Périmètre",
      capabilitiesAuthority: "Lecture",
      stopConditions: "STOP",
      proofsSources: "Preuves",
      integrity: "Intégrité",
    },
    instructionText: "Instruction exacte\nligne 2 — café",
    risks: ["risque"],
    exclusions: ["exclusion"],
    acceptance: {
      criteria: ["critère"],
      expectedProofs: ["preuve"],
      commonObligations: {
        formatVersion: "v1",
        sdkReport: "Rapport SDK",
        reviewHandoff: "Review Handoff",
        gitProductions: "Productions Git",
        restitutionFormatText: restitutionFormatMarkdown(),
      },
    },
    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: ["lire"], permissionsNeeded: ["dépôt"] },
    stopConditions: ["STOP"],
    reversibilityLimits: ["pas de rollback"],
    gitScope: {
      required: false,
      repositoryFullName: "acme/docs-projet",
      baseRef: "main",
      workBranch: null,
      baseSha: null,
      publicationOps: ["create_branch", "commit", "push"],
      businessMutation: false,
    },
  };
}

describe("integral transmission", () => {
  it("hashes the exact UTF-8 payload and changes when those bytes change", () => {
    const payload = "contrat\nligne — café";
    expect(transmissionFingerprint(payload)).toBe(transmissionFingerprint(payload));
    expect(transmissionFingerprint(payload)).not.toBe(transmissionFingerprint(`${payload}\n`));
    expect(transmissionFingerprint(payload)).not.toBe(transmissionFingerprint(payload.replace("é", "e")));
    expect(transmissionFingerprint(payload)).toHaveLength(64);
  });

  it("keeps the base reference and the restitution shape in the projected contract", () => {
    const markdown = projectIntegralContract({
      contractId: "tctr_1",
      contractKey: "k",
      version: 1,
      fingerprint: "abc",
      status: "READY",
      interventionId: null,
      body: body(),
    });
    expect(markdown).toContain("Référence indiquée : main");
    expect(markdown).toContain("Dépôt indiqué : acme/docs-projet");
    expect(markdown).toContain("Opérations indiquées : create_branch, commit, push");
    expect(markdown).not.toContain("Dépôt autorisé");
    expect(markdown).toContain("sfia.cursor.sdk-report");
    expect(markdown).toContain("sfia.cursor.collection-manifest");
    expect(markdown).toContain("Informations Git");
    const sent = projectCursorTransmission({
      contractMarkdown: markdown,
      attemptId: "efx_1",
      pilotId: "plt_1",
      projectId: "prj_1",
      mode: "SCRIPTED",
      workspaceCwd: "/tmp/ws",
      decisionId: "hdec_1",
      qualificationRef: "qual_1",
      executionConfirmed: true,
    });
    expect(sent.startsWith(markdown)).toBe(true);
    expect(sent).toContain("Ces métadonnées identifient la tentative");
    expect(sent).toContain("sfia-git-piece");
    expect(sent).toContain("role: review-handoff");
    expect(sent).toContain("même si aucun livrable projet n'est produit");
    expect(sent).not.toContain("n'a pas de production Git");
    expect(sent).toContain("Le Pilote a confirmé l'exécution de cette version exacte");
    expect(sent).toContain("n'élargit pas le mandat");
    const unconfirmed = projectCursorTransmission({
      contractMarkdown: markdown,
      attemptId: "efx_1",
      pilotId: "plt_1",
      projectId: "prj_1",
      mode: "SCRIPTED",
      workspaceCwd: "/tmp/ws",
      decisionId: "hdec_1",
      qualificationRef: "qual_1",
    });
    expect(unconfirmed).toContain("Aucune confirmation d'exécution n'est établie");
    expect(unconfirmed).not.toContain("Le Pilote a confirmé");
    expect(transmissionFingerprint(sent)).not.toBe(transmissionFingerprint(markdown));
    const report = [
      "Rapport.",
      "```sfia-git-piece",
      "repository: acme/docs-projet",
      `commit: ${"a".repeat(40)}`,
      "path: docs/handoff.md",
      "role: review-handoff",
      "```",
      "```sfia-git-piece",
      "repository: acme/docs-projet",
      `commit: ${"b".repeat(40)}`,
      "path: docs/note.md",
      "```",
    ].join("\n");
    expect(sent).toContain("role: review-handoff");
    const pieces = parseMinimalGitPieces(report);
    expect(pieces.find((piece) => piece.path === "docs/handoff.md")?.role).toBe("review-handoff");
    expect(pieces.find((piece) => piece.path === "docs/note.md")?.role).toBe("production");
  });

  it("accepts only a SCRIPTED plan resolved as SCRIPTED", async () => {
    const input = {
      attemptId: "efx_mode",
      instructionText: "instruction seule",
      transmissionText: "contrat intégral\nα",
      instructionFingerprint: "fp",
      workspaceCwd: "/tmp/unused",
      idempotencyKey: "efx_mode",
    };
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    await expect(dispatchCursorRun(input, "LIVE")).rejects.toThrow(/CURSOR_LIVE_DISPATCH_FORBIDDEN/);
    expect(readScriptedTransmission("efx_mode")).toBeNull();
    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
    await expect(dispatchCursorRun(input, "SCRIPTED")).rejects.toThrow(/CURSOR_LIVE_DISPATCH_FORBIDDEN/);
    await expect(dispatchCursorRun(input, "LIVE")).rejects.toThrow(/CURSOR_LIVE_DISPATCH_FORBIDDEN/);
    expect(readScriptedTransmission("efx_mode")).toBeNull();
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    const accepted = await dispatchCursorRun(
      {
        ...input,
        attemptId: "efx_ok",
        idempotencyKey: "efx_ok",
        transmissionFingerprint: "d3c831f60adadb53b98c025bfcb43b83ad5b65c7a1d5844d7bee6ef7ab533741",
      },
      "SCRIPTED",
    );
    expect(accepted.mode).toBe("SCRIPTED");
    expect(readScriptedTransmission("efx_ok")).toBe("contrat intégral\nα");
    await expect(
      dispatchCursorRun(
        { ...input, transmissionText: undefined, attemptId: "efx_missing", idempotencyKey: "efx_missing" },
        "SCRIPTED",
      ),
    ).rejects.toThrow(/INTEGRAL_TRANSMISSION_REQUIRED/);
    await expect(
      dispatchCursorRun(
        {
          ...input,
          attemptId: "efx_fp",
          idempotencyKey: "efx_fp",
          transmissionFingerprint: "0".repeat(64),
        },
        "SCRIPTED",
      ),
    ).rejects.toThrow(/TRANSMISSION_FINGERPRINT_DIVERGED/);
    await expect(
      dispatchCursorRun(
        { ...input, attemptId: "efx_nofp", idempotencyKey: "efx_nofp" },
        "SCRIPTED",
      ),
    ).rejects.toThrow(/TRANSMISSION_FINGERPRINT_REQUIRED/);
  });

  it("counts adapter entries, new scripted runs, and idempotent replays separately", async () => {
    __resetScriptedCursorRunsForTests();
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    const input = {
      attemptId: "efx_count",
      instructionText: "instruction seule",
      transmissionText: "contrat intégral\nα",
      instructionFingerprint: "fp",
      transmissionFingerprint: "d3c831f60adadb53b98c025bfcb43b83ad5b65c7a1d5844d7bee6ef7ab533741",
      workspaceCwd: "/tmp/unused",
      idempotencyKey: "efx_count",
    };
    await dispatchCursorRun(input, "SCRIPTED");
    await dispatchCursorRun(input, "SCRIPTED");
    expect(readScriptedAdapterInvocations()).toBe(2);
    expect(readScriptedDispatchCount()).toBe(1);
    expect(readScriptedIdempotentReplayCount()).toBe(1);
  });

  it("does not treat a missing restitution obligation as an execution diagnostic", () => {
    expect(currentExecutionDiagnostics(["GIT_DESTINATION_ABSENT", "DOCUMENT_INCOMPLETE"])).toEqual([
      "DOCUMENT_INCOMPLETE",
    ]);
    expect(
      authorizationOutcome({ dispatchStatus: "FAILED", attemptStatus: "AUTHORIZED", mode: "SCRIPTED" }),
    ).toMatch(/n'a pas abouti/);
    expect(authorizationOutcome({ dispatchStatus: "COMPLETED", mode: "SCRIPTED" })).toMatch(/qualification/);
    expect(authorizationOutcome({ dispatchStatus: "AMBIGUOUS" })).toMatch(/incertain/);
  });
});
