import { describe, expect, it } from "vitest";
import { isRuntimeSdkCopyNotGitHandoff } from "@/domains/execution/cursor-handoff";
import { derivedRestitutionConsultable } from "@/domains/proofs/studio-qualification";

const sdk = "Rapport SDK original de la réalisation locale.";

describe("runtime SDK copy qualification", () => {
  it("treats a RUNTIME_COLLECTED SDK copy as not a Git Review Handoff", () => {
    expect(
      isRuntimeSdkCopyNotGitHandoff({
        live: {
          sdkOriginalReport: {
            originalText: sdk,
            contentFingerprint: "a".repeat(64),
            receivedAt: "2027-01-01T11:28:38.000Z",
            provenance: "SDK",
            mode: "LIVE",
            attemptId: "efx_copy",
            formatExpected: "sfia.cursor.sdk-report/v1",
            parseStatus: "valid",
            parseErrors: [],
          },
          tripleRestitution: {
            sdk: { availability: "received", provenance: "SDK" },
            handoff: { availability: "not_received", provenance: "GIT" },
            productions: { availability: "not_observed", provenance: "GIT" },
          },
        },
        reportMarkdown: sdk,
        manifest: { _provenance: { acquisition: "RUNTIME_COLLECTED" } },
      }),
    ).toBe(true);
  });

  it("keeps a distinct Git Review Handoff even when collected at runtime", () => {
    expect(
      isRuntimeSdkCopyNotGitHandoff({
        live: {
          sdkOriginalReport: {
            originalText: sdk,
            contentFingerprint: "a".repeat(64),
            receivedAt: "2027-01-01T11:28:38.000Z",
            provenance: "SDK",
            mode: "LIVE",
            attemptId: "efx_git",
            formatExpected: "sfia.cursor.sdk-report/v1",
            parseStatus: "valid",
            parseErrors: [],
          },
          tripleRestitution: {
            sdk: { availability: "received", provenance: "SDK" },
            handoff: { availability: "received", provenance: "GIT" },
            productions: { availability: "received", provenance: "GIT" },
          },
        },
        reportMarkdown: "# Review Handoff\n\nProductions Git observées.",
        manifest: { _provenance: { acquisition: "RUNTIME_COLLECTED" } },
      }),
    ).toBe(false);
  });
});

describe("derived restitution consultability", () => {
  it("does not treat missing or undetermined Git content as a global revocation", () => {
    expect(
      derivedRestitutionConsultable({
        contentAuthorized: false,
        sdkAuthorized: true,
        reason: "SDK_ONLY",
      }),
    ).toBe(true);
    expect(
      derivedRestitutionConsultable({
        contentAuthorized: false,
        sdkAuthorized: true,
        reason: "ORIGIN_UNDETERMINED",
      }),
    ).toBe(true);
  });

  it("keeps a real Git revocation restrictive even when the SDK remains authorized", () => {
    expect(
      derivedRestitutionConsultable({
        contentAuthorized: false,
        sdkAuthorized: true,
        reason: "ACCESS_NOT_CURRENT",
      }),
    ).toBe(false);
    expect(
      derivedRestitutionConsultable({
        contentAuthorized: true,
        sdkAuthorized: true,
        reason: "AUTHORIZED",
      }),
    ).toBe(true);
    expect(
      derivedRestitutionConsultable({
        contentAuthorized: false,
        sdkAuthorized: false,
        reason: "MISSING",
      }),
    ).toBe(false);
  });
});
