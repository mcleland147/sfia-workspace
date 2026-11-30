import { describe, expect, it } from "vitest";
import {
  INVALID_SDK_REPORT_EXAMPLES,
  VALID_SDK_REPORT_EXAMPLE,
  canonicalGitHubRepository,
  handoffHeadingGaps,
  readHandoffIdentity,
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

  it("reads one JSON report inside Markdown and refuses two contradictory reports", () => {
    const body = JSON.stringify({ ...VALID_SDK_REPORT_EXAMPLE, schema: undefined });
    const wrapped = validateSdkReportText(`Synthèse\n\n\`\`\`json\n${JSON.stringify(VALID_SDK_REPORT_EXAMPLE)}\n\`\`\``);
    expect(wrapped.ok).toBe(true);
    if (wrapped.ok) {
      expect(wrapped.conformance).toBe("normalized");
      expect(wrapped.normalizedFields).toContain("envelope");
    }
    const other = JSON.stringify({ ...VALID_SDK_REPORT_EXAMPLE, summary: "autre" });
    const ambiguous = validateSdkReportText(`\`\`\`json\n${body}\n\`\`\`\n\`\`\`json\n${other}\n\`\`\``);
    expect(ambiguous.ok).toBe(false);
    if (!ambiguous.ok) expect(ambiguous.errors).toContain("AMBIGUOUS_SDK_REPORT");
    const malformed = validateSdkReportText("```json\n{not json}\n```");
    expect(malformed.ok).toBe(false);
    if (!malformed.ok) expect(malformed.kind).toBe("not_json");
  });

  it("normalizes schema, numeric version, structured lists and a GitHub URL", () => {
    const report = validateSdkReportText(JSON.stringify({
      ...VALID_SDK_REPORT_EXAMPLE,
      format: undefined,
      schema: "sfia.cursor.sdk-report",
      version: 1,
      repository: "https://github.com/acme/docs.git",
      testsRun: [{ name: "git", result: "pass", detail: "ok" }],
      testsNotRun: [{ name: "ci", reason: "hors périmètre" }],
      blockers: [{ issue: "push", resolution: "gh" }],
      absences: [{ item: "sdkRunId", reason: "non transmis" }],
    }));
    expect(report.ok).toBe(true);
    if (report.ok) {
      expect(report.conformance).toBe("normalized");
      expect(report.value.repository).toBe("acme/docs");
      expect(report.value.testsRun[0]).toContain("name=git");
      expect(report.value.absences[0]).toContain("item=sdkRunId");
    }
    const conflict = validateSdkReportText(JSON.stringify({
      ...VALID_SDK_REPORT_EXAMPLE,
      schema: "other.schema",
    }));
    expect(conflict.ok).toBe(false);
    const foreign = canonicalGitHubRepository("https://gitlab.com/acme/docs.git");
    expect(foreign.refused).toBe(true);
  });

  it("reads an identification table and treats a declared missing sdkRunId as absent", () => {
    const markdown = [
      "## Identification",
      "",
      "| Champ | Valeur |",
      "|-------|--------|",
      "| projectId | `prj_example` |",
      "| attemptId | `att_example` |",
      "| sdkRunId | *(non fourni — absent)* |",
      "| repository | `https://github.com/acme/docs.git` |",
      "",
      "## Autre",
    ].join("\n");
    const read = readHandoffIdentity(markdown);
    expect(read?.identity.projectId).toBe("prj_example");
    expect(read?.identity.sdkRunId).toBeUndefined();
    expect(read?.identity.repository).toContain("github.com");
    const lines = readHandoffIdentity("## Identification\n\nprojectId: prj_example\nattemptId: att_example\n");
    expect(lines?.identity.attemptId).toBe("att_example");
    const duplicated = readHandoffIdentity("## Identification\n\nprojectId: a\nprojectId: b\n");
    expect(duplicated?.duplicateKeys).toContain("projectId");
  });

  it("accepts a manifest variant and a self entry without its own commit", () => {
    const manifest = validateManifestText(JSON.stringify({
      schema: "sfia.cursor.collection-manifest",
      version: 1,
      entries: [
        {
          kind: "json",
          role: "collection_manifest",
          attemptId: "att_example",
          repository: "https://github.com/acme/docs.git",
          branch: "qualif",
          commit: null,
          path: "docs/manifest.json",
          nativeRef: null,
          availability: "published",
          contentFingerprint: null,
          absenceReason: "pas de référence circulaire",
        },
        {
          kind: "json",
          role: "sdk_report",
          attemptId: "att_example",
          repository: null,
          branch: null,
          commit: null,
          path: null,
          nativeRef: "sfia.cursor.sdk-report:v1:response",
          availability: "available",
          contentFingerprint: null,
          absenceReason: null,
        },
      ],
    }));
    expect(manifest.ok).toBe(true);
    if (manifest.ok) {
      expect(manifest.conformance).toBe("normalized");
      expect(manifest.value.entries[0]?.repository).toBe("acme/docs");
      expect(manifest.value.entries[0]?.commit).toBeNull();
      expect(manifest.value.entries[1]?.nativeRef).toContain("sdk-report");
    }
  });
});
