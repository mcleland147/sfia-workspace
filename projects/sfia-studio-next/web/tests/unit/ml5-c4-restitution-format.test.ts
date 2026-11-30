import { describe, expect, it } from "vitest";
import {
  INVALID_SDK_REPORT_EXAMPLES,
  VALID_SDK_REPORT_EXAMPLE,
  handoffHeadingGaps,
  validateManifestText,
  validateSdkReportText,
} from "@/domains/execution/restitution-format";
import { sdkOriginalFromAdapterText } from "@/domains/execution/triple-restitution";

describe("restitution format v1", () => {
  it("accepts the canonical example and rejects prose, format and missing identity", () => {
    expect(validateSdkReportText(JSON.stringify(VALID_SDK_REPORT_EXAMPLE)).ok).toBe(true);
    const prose = validateSdkReportText(INVALID_SDK_REPORT_EXAMPLES.prose);
    const wrong = validateSdkReportText(INVALID_SDK_REPORT_EXAMPLES.wrongFormat);
    const missing = validateSdkReportText(INVALID_SDK_REPORT_EXAMPLES.missingAttempt);
    expect(prose.ok).toBe(false);
    expect(wrong.ok).toBe(false);
    expect(missing.ok).toBe(false);
    if (!prose.ok) expect(prose.kind).toBe("not_json");
    if (!wrong.ok) expect(wrong.kind).toBe("rejected");
    if (!missing.ok) expect(missing.kind).toBe("incomplete");
  });

  it("does not treat a declared manifest availability as a Studio observation", () => {
    const manifest = validateManifestText(
      JSON.stringify({
        format: "sfia.cursor.collection-manifest",
        version: "v1",
        entries: [
          {
            kind: "production",
            role: "note",
            attemptId: "att_example",
            repository: "acme/docs",
            branch: "qualif/c4",
            commit: "b".repeat(40),
            path: "docs/note.md",
            nativeRef: null,
            availability: "published",
            contentFingerprint: null,
            absenceReason: null,
          },
        ],
      }),
    );
    expect(manifest.ok).toBe(true);
    if (manifest.ok) expect(manifest.value.entries[0]?.availability).toBe("published");
  });

  it("keeps a secret out of the consultable original", () => {
    const frozen = sdkOriginalFromAdapterText({
      text: "api_key=super-secret-value",
      attemptId: "att_example",
      mode: "SCRIPTED",
    });
    expect(frozen?.secretRestricted).toBe(true);
    expect(frozen?.originalText).toBeNull();
    expect(frozen?.contentFingerprint).toMatch(/^[0-9a-f]{64}$/);
    expect(JSON.stringify(frozen)).not.toContain("super-secret-value");
    const quoted = sdkOriginalFromAdapterText({
      text: '{"api_key":"quoted-secret-value"}',
      attemptId: "att_example",
      mode: "SCRIPTED",
    });
    expect(quoted?.secretRestricted).toBe(true);
    expect(JSON.stringify(quoted)).not.toContain("quoted-secret-value");
  });

  it("reports a missing handoff heading without inventing it", () => {
    expect(handoffHeadingGaps("## Identification\n")).toContain("Objectif et périmètre autorisé");
  });
});
