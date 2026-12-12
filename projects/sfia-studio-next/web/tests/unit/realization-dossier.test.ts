import { describe, expect, it } from "vitest";
import { assessRealizationDossier, dossierIsListed } from "../../src/domains/execution/realization-dossier";

const held = {
  sdk: { availability: "received", contentFingerprint: "sha", currentAccess: "authorized" as const },
  handoff: { availability: "accessible", commitSha: "abc", currentAccess: "authorized" as const },
  productions: { availability: "accessible", commitSha: "3580257288630c6a", bounded: true, currentAccess: "authorized" as const },
};

describe("realization dossier", () => {
  it("does not invent a dossier for a prepared attempt", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_prepared",
      status: "PREPARED",
      contractId: "tctr_a",
      live: {},
    });
    expect(dossier.availability).toBe("none");
    expect(dossierIsListed(dossier.availability)).toBe(false);
    expect(dossier.qualification).toBe("pending");
    expect(dossier.filesCreated.state).toBe("unknown");
  });

  it("treats a report-only mission as available when Git and handoff are not planned", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_report",
      status: "COMPLETED",
      contractId: "tctr_report",
      handoffExpectation: "not_planned",
      productionsExpectation: "not_planned",
      live: {
        terminalStatus: "finished",
        sdkOriginalReport: { contentFingerprint: "sha", originalText: "rapport" },
        tripleRestitution: {
          sdk: { availability: "received", contentFingerprint: "sha" },
          handoff: { availability: "not_received" },
          productions: { availability: "not_received" },
        },
      },
    });
    expect(dossier.availability).toBe("available");
    expect(dossier.qualification).toBe("pending");
  });

  it("keeps a partial dossier when an expected Git production is missing", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_git_missing",
      status: "COMPLETED",
      handoffExpectation: "not_planned",
      productionsExpectation: "expected",
      live: {
        terminalStatus: "finished",
        sdkOriginalReport: { contentFingerprint: "sha", originalText: "rapport" },
        tripleRestitution: {
          sdk: { availability: "received", contentFingerprint: "sha" },
          handoff: { availability: "not_received" },
          productions: { availability: "not_received" },
        },
      },
    });
    expect(dossier.availability).toBe("partial");
  });

  it("keeps a partial dossier when the report exists and the handoff does not", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_partial",
      status: "COMPLETED",
      contractId: "tctr_a",
      contractVersion: 1,
      live: {
        terminalStatus: "finished",
        sdkOriginalReport: { contentFingerprint: "sha" },
        tripleRestitution: {
          sdk: { availability: "received", contentFingerprint: "sha" },
          handoff: { availability: "not_received" },
          productions: { availability: "inaccessible" },
        },
      },
    });
    expect(dossier.availability).toBe("partial");
    expect(dossier.restitutions.sdk.availability).toBe("received");
    expect(dossier.restitutions.handoff.availability).toBe("not_received");
    expect(dossier.qualification).toBe("pending");
    expect(dossier.noraAnalysis).toBe("not_produced");
  });

  it("lists an available dossier from three held restitutions without a qualification", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_full",
      status: "COMPLETED",
      contractId: "tctr_b",
      contractVersion: 2,
      contractFingerprint: "fp",
      handoffIntegrityHash: "hash",
      live: {
        terminalStatus: "finished",
        sdkOriginalReport: { contentFingerprint: "sha", originalText: "rapport" },
        tripleRestitution: held,
      },
      manifest: { filesCreated: ["a.ts"], filesModified: [], testsDeclared: ["vitest"], testsCaptured: [] },
    });
    expect(dossier.availability).toBe("available");
    expect(dossier.filesCreated).toEqual({ state: "listed", items: ["a.ts"] });
    expect(dossier.filesModified.state).toBe("empty");
    expect(dossier.testsCaptured.state).toBe("empty");
    expect(dossier.qualification).toBe("pending");
    expect(dossier.workSha).toBe("3580257288630c6a");
  });

  it("does not treat an incomplete report or a bare handoff id as a usable restitution", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_incomplete",
      status: "COMPLETED",
      live: {
        terminalStatus: "finished",
        restitutionHandoffId: "rhf_only",
        tripleRestitution: {
          sdk: { availability: "format_incomplete" },
          handoff: { availability: "not_received" },
          productions: { availability: "received" },
        },
      },
    });
    expect(dossier.availability).toBe("partial");
    expect(dossier.restitutions.sdk.usable).toBe(false);
    expect(dossier.restitutions.handoff.usable).toBe(false);
    expect(dossier.restitutions.productions.usable).toBe(false);
  });

  it("keeps a declared inventory distinct from a divergent observation", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_conflict",
      status: "COMPLETED",
      live: { terminalStatus: "finished" },
      manifest: { filesDeclared: ["a.ts", "b.ts"], filesObserved: ["a.ts", "c.ts"] },
    });
    expect(dossier.contradictions.length).toBe(1);
    expect(dossier.filesDeclared.state).toBe("listed");
    expect(dossier.filesObserved.items).toEqual(["a.ts", "c.ts"]);
  });

  it("does not treat an ambiguous run as a finished or failed dossier", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_ambiguous",
      status: "AMBIGUOUS",
      live: {},
    });
    expect(dossier.availability).toBe("none");
  });

  it("keeps a failed established attempt consultable from the pieces received", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_failed",
      status: "FAILED",
      live: { terminalStatus: "error", tripleRestitution: { sdk: { availability: "received" }, handoff: { availability: "not_received" }, productions: { availability: "not_observed" } } },
    });
    expect(dossier.availability).toBe("partial");
    expect(dossier.terminalStatus).toBe("error");
  });

  it("uses held git and sdk facts without treating them as verified", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_facts",
      status: "COMPLETED",
      manifest: { filesCreated: ["declared.ts"], filesObserved: [] },
      live: {
        terminalStatus: "finished",
        sdkOriginalReport: {
          contentFingerprint: "sha",
          originalText: JSON.stringify({
            format: "sfia.cursor.sdk-report",
            version: "v1",
            projectId: "p",
            contractId: "c",
            contractFingerprint: "fp",
            contractVersion: 1,
            attemptId: "efx_facts",
            summary: "s",
            declaredVerdict: "partial",
            expectedResult: "e",
            done: [],
            notDone: [],
            testsRun: ["declared-only"],
            testsFailed: [],
            testsNotRun: [],
            blockers: [],
            reserves: [],
            limits: [],
            absences: [],
            repository: null,
            branchUsed: null,
            workSha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
            handoffCommitSha: null,
            handoffPath: null,
            manifestPath: null,
          }),
        },
        tripleRestitution: {
          ...held,
          productionRefs: [
            {
              path: "observed.ts",
              commitSha: "3580257288630c6a29378753efd4d0f1dc1f8388",
              availability: "publication_observed",
            },
          ],
        },
      },
    });
    expect(dossier.filesCreated.items).toEqual(["declared.ts"]);
    const git = dossier.facts.find((fact) => fact.reference === "observed.ts");
    expect(git?.source).toBe("git");
    expect(git?.proofLevel).toBe("held");
    const sdk = dossier.facts.find((fact) => fact.reference === "declared-only");
    expect(sdk?.source).toBe("sdk");
    expect(sdk?.observation).toBe("declared");
    expect(sdk?.proofLevel).not.toBe("verified");
    expect(dossier.contradictions.join(" ")).toMatch(/SDK/);
  });

  it("does not merge two attempts", () => {
    const first = assessRealizationDossier({ attemptId: "efx_1", status: "COMPLETED", contractId: "tctr_1", contractVersion: 1, handoffIntegrityHash: "hash", live: { terminalStatus: "finished", sdkOriginalReport: { contentFingerprint: "sha", originalText: "rapport" }, tripleRestitution: held } });
    const second = assessRealizationDossier({ attemptId: "efx_2", status: "COMPLETED", contractId: "tctr_1", contractVersion: 2, live: { terminalStatus: "finished" } });
    expect(first.attemptId).not.toBe(second.attemptId);
    expect(first.contractVersion).toBe(1);
    expect(second.contractVersion).toBe(2);
    expect(second.availability).toBe("partial");
  });
});
