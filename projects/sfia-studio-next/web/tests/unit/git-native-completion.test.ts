import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { decidePublicationBridgeAction } from "@/domains/integrations/publication-native-bridge";
import {
  assessReconciliationProof,
  correlationIdentityCollision,
  gitBlobSha1,
} from "@/domains/integrations/publication-reconciliation-proof";
import {
  runScriptedNativeGit,
  seedScriptedNativeFile,
} from "@/domains/integrations/native-git-operations";

const head = "a".repeat(40);

function baseProof(overrides: Partial<Parameters<typeof assessReconciliationProof>[0]> = {}) {
  return assessReconciliationProof({
    documentProjectId: "proj",
    expectedProjectId: "proj",
    repositoryAttached: true,
    fullNameMatches: true,
    revisionFingerprint: "fp",
    remoteFingerprint: "fp",
    remoteBlobSha: "blob",
    revisionBlobSha: "blob",
    headSha: head,
    pullRequest: null,
    pullRequestRequested: false,
    callerClaimsMerged: false,
    callerMergeSha: null,
    matchingEffectAttemptId: "efx_1",
    attemptCommitMatchesHead: true,
    ...overrides,
  });
}

describe("publication bridge authority", () => {
  it("does not treat a prepared attempt as dispatchable", () => {
    expect(decidePublicationBridgeAction("PREPARED", false)).toBe("PREPARED_AWAITING_PILOT");
    expect(decidePublicationBridgeAction("PREPARED", true)).toBe("PREPARED_AWAITING_PILOT");
  });

  it("dispatches only an already applicable mandate", () => {
    expect(decidePublicationBridgeAction("AUTHORIZED", true)).toBe("DISPATCH_EXISTING_MANDATE");
    expect(decidePublicationBridgeAction("AUTHORIZED", false)).toBe("PREPARED_AWAITING_PILOT");
    expect(decidePublicationBridgeAction("COMPLETED", false)).toBe("ALREADY_COMPLETE");
  });

  it("does not call authorizePublication from the bridge", () => {
    const source = readFileSync(
      new URL("../../src/domains/integrations/publication-native-bridge.ts", import.meta.url),
      "utf8",
    );
    expect(source).not.toContain("authorizePublication");
  });
});

describe("reconciliation proof", () => {
  it("blocks when the blob matches but no D7 attempt exists", () => {
    const proof = baseProof({ matchingEffectAttemptId: null, attemptCommitMatchesHead: false });
    expect(proof.insert).toBe(false);
    expect(proof.reason).toContain("STUDIO_PROVENANCE_NOT_AVAILABLE");
  });

  it("allows historical reconciliation with studio traces and null effectAttemptId", () => {
    const proof = baseProof({
      matchingEffectAttemptId: null,
      attemptCommitMatchesHead: false,
      provenanceMode: "historical_reconciled",
      historicalProvenanceEstablished: true,
    });
    expect(proof.insert).toBe(true);
    expect(proof.checks.studioEffectAttempt).toBe(false);
    expect(proof.checks.historicalProvenance).toBe(true);
  });

  it("allows historical reconciliation via pilot attachment only", () => {
    const proof = baseProof({
      matchingEffectAttemptId: null,
      attemptCommitMatchesHead: false,
      provenanceMode: "historical_reconciled",
      pilotAttachmentConfirmed: true,
    });
    expect(proof.insert).toBe(true);
    expect(proof.checks.pilotAttachmentConfirmed).toBe(true);
  });

  it("refuses a declared MERGED status that GitHub did not observe", () => {
    const proof = baseProof({ callerClaimsMerged: true, callerMergeSha: "b".repeat(40) });
    expect(proof.insert).toBe(false);
    expect(proof.checks.callerMergeAccepted).toBe(false);
  });

  it("uses the observed merge SHA, not the caller SHA", () => {
    const merge = "d".repeat(40);
    const proof = baseProof({
      callerClaimsMerged: true,
      callerMergeSha: "e".repeat(40),
      pullRequestRequested: true,
      pullRequest: { number: 710, state: "merged", headSha: head, mergeCommitSha: merge },
    });
    expect(proof.insert).toBe(false);
  });

  it("accepts an observed merge when the D7 attempt matches", () => {
    const merge = "d".repeat(40);
    const proof = baseProof({
      pullRequestRequested: true,
      pullRequest: { number: 710, state: "merged", headSha: head, mergeCommitSha: merge },
    });
    expect(proof).toMatchObject({ insert: true, status: "MERGED", mergeCommitSha: merge, prNumber: 710 });
  });

  it("blocks a document that belongs to another project", () => {
    expect(baseProof({ documentProjectId: "other" }).insert).toBe(false);
  });

  it("blocks an unobserved pull request number", () => {
    expect(baseProof({ pullRequestRequested: true, pullRequest: null }).insert).toBe(false);
  });

  it("detects correlation key collisions", () => {
    expect(
      correlationIdentityCollision({
        existing: { documentId: "d", revisionId: "r", targetPath: "a.md", headSha: head },
        incoming: { documentId: "d2", revisionId: "r", targetPath: "a.md", headSha: head },
      }),
    ).toBe("CONFLICT");
    expect(
      correlationIdentityCollision({
        existing: { documentId: "d", revisionId: "r", targetPath: "a.md", headSha: head },
        incoming: { documentId: "d", revisionId: "r", targetPath: "a.md", headSha: head.toUpperCase() },
      }),
    ).toBe("IDEMPOTENT");
  });

  it("hashes blob bytes the git way", () => {
    expect(gitBlobSha1("hello\n")).toHaveLength(40);
  });
});

describe("scripted git lifecycle", () => {
  const repo = "octo/completion";

  it("clears issue body when an empty string is provided", () => {
    const created = runScriptedNativeGit({
      pilotId: "p",
      fullName: repo,
      operation: "create_issue",
      params: { title: "Titre", body: "Corps" },
    });
    const number = (created.issue as { number: number }).number;
    const updated = runScriptedNativeGit({
      pilotId: "p",
      fullName: repo,
      operation: "update_issue",
      params: { number, body: "" },
    });
    expect(updated.issue).toMatchObject({ title: "Titre", body: "" });
  });

  it("updates issue labels and assignees without clearing unrelated fields", () => {
    const created = runScriptedNativeGit({
      pilotId: "p",
      fullName: repo,
      operation: "create_issue",
      params: { title: "Titre", body: "Corps" },
    });
    const number = (created.issue as { number: number }).number;
    const updated = runScriptedNativeGit({
      pilotId: "p",
      fullName: repo,
      operation: "update_issue",
      params: { number, labelsAdd: ["bug"], assigneesAdd: ["morris"] },
    });
    const issue = updated.issue as { title: string; labels: string[]; assignees: string[] };
    expect(issue.title).toBe("Titre");
    expect(issue.labels).toEqual(["bug"]);
    expect(issue.assignees).toEqual(["morris"]);
    const removed = runScriptedNativeGit({
      pilotId: "p",
      fullName: repo,
      operation: "update_issue",
      params: { number, labelsRemove: ["bug"], issueState: "closed" },
    });
    expect(removed.issue).toMatchObject({ state: "closed", labels: [], assignees: ["morris"] });
  });

  it("closes and reopens a pull request instead of acknowledging blindly", () => {
    const closed = runScriptedNativeGit({
      pilotId: "p",
      fullName: repo,
      operation: "update_pull_request",
      params: { prNumber: 1, issueState: "closed", title: "Nouveau" },
    });
    expect(closed.pull).toMatchObject({ state: "closed", title: "Nouveau", body: "corps" });
    const reopened = runScriptedNativeGit({
      pilotId: "p",
      fullName: repo,
      operation: "update_pull_request",
      params: { prNumber: 1, issueState: "open" },
    });
    expect(reopened.pull).toMatchObject({ state: "open", title: "Nouveau" });
  });

  it("refuses a delete when the blob sha does not match and preserves moved content", () => {
    seedScriptedNativeFile(repo, "old.md", "contenu", "c".repeat(40));
    const conflict = runScriptedNativeGit({
      pilotId: "p",
      fullName: repo,
      operation: "delete_file",
      params: { path: "old.md", contentSha: "d".repeat(40) },
    });
    expect(conflict.status).toBe("CONFLICT");
    const moved = runScriptedNativeGit({
      pilotId: "p",
      fullName: repo,
      operation: "move_file",
      params: { path: "old.md", destPath: "new.md" },
    });
    expect(moved).toMatchObject({ status: "AVAILABLE", preserved: "contenu" });
    const again = runScriptedNativeGit({
      pilotId: "p",
      fullName: repo,
      operation: "move_file",
      params: { path: "new.md", destPath: "new.md" },
    });
    expect(again.status).toBe("CONFLICT");
  });

  it("distinguishes an expired artifact from an extractable one", () => {
    const listed = runScriptedNativeGit({
      pilotId: "p",
      fullName: repo,
      operation: "list_artifacts",
      params: {},
    });
    const artifacts = listed.artifacts as Array<{ id: number; expired: boolean; sizeInBytes: number }>;
    expect(artifacts.map((item) => item.expired)).toEqual([false, true]);
    const read = runScriptedNativeGit({
      pilotId: "p",
      fullName: repo,
      operation: "read_artifact",
      params: { artifactId: 1 },
    });
    expect(read).toMatchObject({ availability: "EXTRACTED", logExcerpt: "artifact text" });
    const expired = runScriptedNativeGit({
      pilotId: "p",
      fullName: repo,
      operation: "read_artifact",
      params: { artifactId: 2 },
    });
    expect(expired.availability).toBe("EXPIRED");
  });

  it("does not mix jobs from another attempt", () => {
    const jobs = runScriptedNativeGit({
      pilotId: "p",
      fullName: repo,
      operation: "list_workflow_run_jobs",
      params: { runId: 1, attempt: 2 },
    });
    expect(jobs.jobs).toEqual([]);
  });
});