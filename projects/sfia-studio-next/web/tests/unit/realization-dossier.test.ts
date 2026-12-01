import { describe, expect, it } from "vitest";
import { assessRealizationDossier, dossierIsListed } from "../../src/domains/execution/realization-dossier";

const held = {
  sdk: { availability: "received" },
  handoff: { availability: "accessible", commitSha: "abc" },
  productions: { availability: "accessible", bounded: true },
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
      live: { terminalStatus: "finished", tripleRestitution: held },
      manifest: { filesCreated: ["a.ts"], filesModified: [], testsDeclared: ["vitest"], testsCaptured: [] },
    });
    expect(dossier.availability).toBe("available");
    expect(dossier.filesCreated).toEqual({ state: "listed", items: ["a.ts"] });
    expect(dossier.filesModified.state).toBe("empty");
    expect(dossier.testsCaptured.state).toBe("empty");
    expect(dossier.qualification).toBe("pending");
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

  it("does not merge two attempts", () => {
    const first = assessRealizationDossier({ attemptId: "efx_1", status: "COMPLETED", contractId: "tctr_1", contractVersion: 1, live: { terminalStatus: "finished", tripleRestitution: held } });
    const second = assessRealizationDossier({ attemptId: "efx_2", status: "COMPLETED", contractId: "tctr_1", contractVersion: 2, live: { terminalStatus: "finished" } });
    expect(first.attemptId).not.toBe(second.attemptId);
    expect(first.contractVersion).toBe(1);
    expect(second.contractVersion).toBe(2);
    expect(second.availability).toBe("partial");
  });
});
