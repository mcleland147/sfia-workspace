import { describe, expect, it } from "vitest";
import { mergeAttemptProjection } from "../../src/domains/execution/attempt-observation";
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

  it("treats a correlated markdown report as usable without a v1 document", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_markdown",
      status: "COMPLETED",
      handoffExpectation: "not_planned",
      productionsExpectation: "not_planned",
      live: {
        terminalStatus: "finished",
        sdkOriginalReport: { contentFingerprint: "sha-markdown", originalText: "# Rapport\n\nSans JSON." },
        tripleRestitution: {
          sdk: { availability: "format_incomplete", contentFingerprint: "sha-markdown" },
          handoff: { availability: "not_received" },
          productions: { availability: "not_observed" },
        },
      },
    });
    expect(dossier.availability).toBe("available");
    expect(dossier.restitutions.sdk.usable).toBe(true);
    expect(dossier.limits).toContain("SDK_FORMAT_INCOMPLETE");
    expect(dossier.qualification).toBe("pending");
  });

  it("does not treat an unknown expectation as a satisfied or invented obligation", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_unknown",
      status: "COMPLETED",
      handoffExpectation: "unknown",
      productionsExpectation: "not_planned",
      live: {
        terminalStatus: "finished",
        sdkOriginalReport: { contentFingerprint: "sha", originalText: "rapport" },
        tripleRestitution: {
          sdk: { availability: "received", contentFingerprint: "sha" },
          handoff: { availability: "not_received" },
          productions: { availability: "not_observed" },
        },
      },
    });
    expect(dossier.availability).toBe("partial");
    expect(dossierIsListed(dossier.availability)).toBe(true);
    expect(dossier.limits).toContain("EXPECTATION_NOT_ESTABLISHED");
    expect(dossier.limits).not.toContain("EXPECTED_RESTITUTION_ABSENT");
  });

  it("does not make a rejected report usable because its text exists", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_rejected",
      status: "COMPLETED",
      handoffExpectation: "not_planned",
      productionsExpectation: "not_planned",
      live: {
        terminalStatus: "finished",
        sdkOriginalReport: { contentFingerprint: "sha", originalText: "secret-shaped report" },
        tripleRestitution: {
          sdk: { availability: "rejected", contentFingerprint: "sha" },
          handoff: { availability: "not_received" },
          productions: { availability: "not_observed" },
        },
      },
    });
    expect(dossier.restitutions.sdk.usable).toBe(false);
    expect(dossier.availability).toBe("partial");
  });

  it("keeps a historical handoff obligation explicit when the handoff is absent", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_v1_handoff",
      status: "COMPLETED",
      handoffExpectation: "expected",
      productionsExpectation: "not_planned",
      live: {
        terminalStatus: "finished",
        sdkOriginalReport: { contentFingerprint: "sha", originalText: "rapport historique" },
        tripleRestitution: {
          sdk: { availability: "received", contentFingerprint: "sha" },
          handoff: { availability: "not_received" },
          productions: { availability: "not_observed" },
        },
      },
    });
    expect(dossier.availability).toBe("partial");
    expect(dossier.limits).toContain("EXPECTED_RESTITUTION_ABSENT");
    expect(dossierIsListed(dossier.availability)).toBe(true);
  });

  it("does not treat an identified but unreadable file as a consulted production", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_binary",
      status: "COMPLETED",
      handoffExpectation: "not_planned",
      productionsExpectation: "expected",
      live: {
        terminalStatus: "finished",
        sdkOriginalReport: { contentFingerprint: "sha", originalText: "rapport" },
        tripleRestitution: {
          sdk: { availability: "received", contentFingerprint: "sha" },
          handoff: { availability: "not_received" },
          productions: { availability: "publication_observed", commitSha: "b".repeat(40) },
          productionRefs: [
            { path: "docs/note.md", availability: "accessible", commitSha: "b".repeat(40) },
            { path: "docs/blob.bin", availability: "received", commitSha: "b".repeat(40) },
          ],
        },
      },
    });
    expect(dossier.availability).toBe("partial");
    expect(dossier.restitutions.productions.usable).toBe(false);
    expect(dossier.limits).toContain("PRODUCTION_REFERENCE_GAP");
  });

  it("does not hide an inaccessible reference behind one accessible production", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_gap",
      status: "COMPLETED",
      handoffExpectation: "not_planned",
      productionsExpectation: "expected",
      live: {
        terminalStatus: "finished",
        sdkOriginalReport: { contentFingerprint: "sha", originalText: "rapport" },
        tripleRestitution: {
          sdk: { availability: "received", contentFingerprint: "sha" },
          handoff: { availability: "not_received" },
          productions: { availability: "publication_observed", commitSha: "a".repeat(40) },
          productionRefs: [
            { path: "docs/note.md", availability: "accessible", commitSha: "a".repeat(40) },
            { path: "docs/absent.md", availability: "inaccessible", commitSha: "a".repeat(40) },
          ],
        },
      },
    });
    expect(dossier.availability).toBe("partial");
    expect(dossier.limits).toContain("PRODUCTION_REFERENCE_GAP");
    expect(dossier.limits).toContain("EXPECTED_RESTITUTION_ABSENT");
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

  it("keeps two productions of the same path and SHA distinct when the repositories differ", () => {
    const sha = "a".repeat(40);
    const state = {
      sdk: { availability: "received" as const, provenance: "SDK" },
      handoff: { availability: "not_received" as const, provenance: "GIT" },
      productions: { availability: "not_observed" as const, provenance: "GIT" },
    };
    const merged = mergeAttemptProjection(
      {
        observations: [],
        tripleRestitution: {
          ...state,
          productionRefs: [
            { path: "docs/note.md", commitSha: sha, repository: "mandate/repo", availability: "accessible" },
          ],
        },
      },
      {
        observations: [],
        tripleRestitution: {
          ...state,
          productionRefs: [
            { path: "docs/note.md", commitSha: sha, repository: "other/repo", availability: "rejected", reason: "MANDATE_REPOSITORY_MISMATCH" },
          ],
        },
      },
    );
    const refs = merged.tripleRestitution?.productionRefs ?? [];
    expect(refs).toHaveLength(2);
    expect(refs.find((item) => item.repository === "mandate/repo")?.availability).toBe("accessible");
    expect(refs.find((item) => item.repository === "other/repo")?.availability).toBe("rejected");
  });
});
