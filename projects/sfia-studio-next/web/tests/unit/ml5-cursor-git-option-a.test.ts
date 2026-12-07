import { afterEach, describe, expect, it } from "vitest";
import {
  buildCursorGitObservation,
  createLocalBareGitHarness,
  observeWorkspaceGitFacts,
  qualifyCursorGitPublication,
  verifyRemoteBranchSha,
  type LocalGitHarness,
} from "@/domains/execution/cursor-git-option-a";

describe("Git observation after a Cursor realization", () => {
  let harness: LocalGitHarness | null = null;
  afterEach(() => {
    harness?.cleanup();
    harness = null;
  });

  it("reports a missing workspace without treating that as a contract refusal", () => {
    const obs = observeWorkspaceGitFacts("/tmp/sfia-missing-ws-" + Date.now(), "main", "cursor/ml5-work");
    expect(obs.workspaceExists).toBe(false);
    expect(obs.isGitRepo).toBe(false);
  });

  it("observes the remote base independently of a declared SHA", () => {
    harness = createLocalBareGitHarness();
    const real = harness.headSha(harness.workPath);
    const obs = observeWorkspaceGitFacts(harness.workPath, "main", "cursor/ml5-work");
    expect(obs.observedRemoteBaseSha).toBe(real);
    expect(obs.observedRemoteBaseSha).not.toBe("deadbeefdeadbeefdeadbeefdeadbeefdeadbeef");
  });

  it("push declared ≠ remote verified until independent re-read + local match", () => {
    expect(
      qualifyCursorGitPublication({
        localHeadSha: "abc",
        remoteHeadShaVerified: null,
        pushDeclaredByCursor: true,
      }),
    ).toBe("PUSHED_UNVERIFIED");
    expect(
      qualifyCursorGitPublication({
        localHeadSha: null,
        remoteHeadShaVerified: "abc",
        pushDeclaredByCursor: true,
      }),
    ).toBe("PUSHED_UNVERIFIED");
    expect(
      qualifyCursorGitPublication({
        localHeadSha: "abc",
        remoteHeadShaVerified: "abc",
        pushDeclaredByCursor: true,
      }),
    ).toBe("REMOTE_VERIFIED");
  });

  it("local bare harness: commit+push then remote HEAD matches", () => {
    harness = createLocalBareGitHarness();
    const branch = "cursor/ml5-work";
    harness.pushWorkBranch(branch);
    const local = harness.headSha(harness.workPath);
    const remote = harness.remoteHead(branch);
    expect(local).toBe(remote);
    const verified = verifyRemoteBranchSha(harness.workPath, branch);
    expect(verified).toBe(remote);
    const obs = buildCursorGitObservation({
      workBranch: branch,
      baseShaDeclared: null,
      localHeadSha: local,
      remoteHeadShaVerified: verified,
      pushDeclaredByCursor: true,
    });
    expect(obs.publicationStatus).toBe("REMOTE_VERIFIED");
  });
});
