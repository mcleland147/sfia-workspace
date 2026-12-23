import { describe, expect, it } from "vitest";
import { NATIVE_GIT_OPERATIONS, runScriptedNativeGit } from "@/domains/integrations/native-git-operations";
import { GIT_NATIVE_TOOL } from "@/domains/conversation/git-native-tool";
import { getScriptedGitHubProvider } from "@/domains/integrations/scripted-github-provider";

describe("native git operations — scripted invocation", () => {
  it("exposes every granted-permission family without a documentary publication", async () => {
    expect(GIT_NATIVE_TOOL).toBe("git_native");
    expect(NATIVE_GIT_OPERATIONS).toEqual(
      expect.arrayContaining([
        "create_branch",
        "put_file",
        "create_pull_request",
        "merge_pull_request",
        "comment_pull_request",
        "review_pull_request",
        "create_issue",
        "list_workflows",
        "dispatch_workflow",
        "list_deployments",
        "read_repository",
      ]),
    );
    const provider = getScriptedGitHubProvider();
    const issue = await provider.nativeGit({
      pilotId: "pilot_native",
      fullName: "octo/demo",
      operation: "create_issue",
      params: { title: "Suivi", body: "texte" },
    });
    expect(issue.status).toBe("AVAILABLE");
    const comment = await provider.nativeGit({
      pilotId: "pilot_native",
      fullName: "octo/demo",
      operation: "comment_issue",
      params: { number: 1, body: "note" },
    });
    expect(comment.status).toBe("AVAILABLE");
    const review = runScriptedNativeGit({
      pilotId: "pilot_native",
      fullName: "octo/demo",
      operation: "review_pull_request",
      params: { prNumber: 4, body: "ok", event: "COMMENT" },
    });
    expect(review.status).toBe("AVAILABLE");
    const dispatched = await provider.nativeGit({
      pilotId: "pilot_native",
      fullName: "octo/demo",
      operation: "dispatch_workflow",
      params: { workflow: "ci.yml", ref: "main" },
    });
    expect(dispatched.status).toBe("AVAILABLE");
    const runs = await provider.nativeGit({
      pilotId: "pilot_native",
      fullName: "octo/demo",
      operation: "list_workflow_runs",
      params: {},
    });
    expect(Array.isArray((runs as { runs: unknown[] }).runs)).toBe(true);
  });
});
