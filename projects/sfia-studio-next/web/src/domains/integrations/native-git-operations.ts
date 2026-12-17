import { parseFullName } from "./github-app-config";
import {
  deleteFileContents,
  deleteGitRef,
  ghJson,
  listWorkflowRunJobsRemote,
  moveFileAtomic,
  readWorkflowRunLogs,
  updateIssueRemote,
  updatePullRequestRemote,
  type GitHubFetch,
} from "./github-app-auth";

export const NATIVE_GIT_OPERATIONS = [
  "create_branch",
  "put_file",
  "delete_file",
  "move_file",
  "delete_branch",
  "publish_document_revision",
  "create_pull_request",
  "merge_pull_request",
  "update_pull_request",
  "comment_pull_request",
  "review_pull_request",
  "list_issues",
  "create_issue",
  "update_issue",
  "comment_issue",
  "list_workflows",
  "list_workflow_runs",
  "list_workflow_run_jobs",
  "read_workflow_logs",
  "list_artifacts",
  "dispatch_workflow",
  "rerun_workflow_run",
  "cancel_workflow_run",
  "list_deployments",
  "read_repository",
] as const;

export type NativeGitOperation = (typeof NATIVE_GIT_OPERATIONS)[number];

export type NativeGitInput = {
  pilotId: string;
  fullName: string;
  operation: NativeGitOperation;
  params: Record<string, unknown>;
};

type ScriptedRepo = {
  issues: Array<{ number: number; title: string; body: string; state: string; comments: string[] }>;
  prComments: Array<{ prNumber: number; body: string }>;
  reviews: Array<{ prNumber: number; body: string; event: string }>;
  runs: Array<{ id: number; status: string; conclusion: string | null }>;
  files: Map<string, string>;
  branches: Set<string>;
};

const scripted = new Map<string, ScriptedRepo>();

function bucket(fullName: string): ScriptedRepo {
  const key = fullName.toLowerCase();
  let row = scripted.get(key);
  if (!row) {
    row = {
      issues: [],
      prComments: [],
      reviews: [],
      runs: [{ id: 1, status: "completed", conclusion: "success" }],
      files: new Map(),
      branches: new Set(["main"]),
    };
    scripted.set(key, row);
  }
  return row;
}

function text(params: Record<string, unknown>, key: string, fallback = ""): string {
  const value = params[key];
  return typeof value === "string" ? value : fallback;
}

function num(params: Record<string, unknown>, key: string): number {
  const value = params[key];
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

/** Deterministic stand-in. Does not call GitHub. */
export function runScriptedNativeGit(input: NativeGitInput): Record<string, unknown> {
  const repo = bucket(input.fullName);
  const op = input.operation;
  switch (op) {
    case "list_issues":
      return { status: "AVAILABLE", operation: op, issues: repo.issues };
    case "create_issue": {
      const issue = {
        number: repo.issues.length + 1,
        title: text(input.params, "title", "Sans titre"),
        body: text(input.params, "body"),
        state: "open",
        comments: [] as string[],
      };
      repo.issues.push(issue);
      return { status: "AVAILABLE", operation: op, issue };
    }
    case "update_issue": {
      const issue = repo.issues.find((item) => item.number === num(input.params, "number"));
      if (!issue) return { status: "NOT_FOUND", operation: op, reason: "ISSUE_ABSENT" };
      if (text(input.params, "title")) issue.title = text(input.params, "title");
      if (text(input.params, "body")) issue.body = text(input.params, "body");
      const state = text(input.params, "issueState");
      if (state === "open" || state === "closed") issue.state = state;
      return { status: "AVAILABLE", operation: op, issue };
    }
    case "comment_issue": {
      const issue = repo.issues.find((item) => item.number === num(input.params, "number"));
      if (!issue) return { status: "NOT_FOUND", operation: op, reason: "ISSUE_ABSENT" };
      issue.comments.push(text(input.params, "body"));
      return { status: "AVAILABLE", operation: op, comments: issue.comments.length };
    }
    case "delete_file": {
      const path = text(input.params, "path");
      if (!repo.files.has(path)) return { status: "NOT_FOUND", operation: op, reason: "FILE_ABSENT" };
      repo.files.delete(path);
      return { status: "AVAILABLE", operation: op, commitSha: "a".repeat(40) };
    }
    case "move_file": {
      const from = text(input.params, "path");
      const to = text(input.params, "destPath");
      const content = repo.files.get(from);
      if (content == null) return { status: "NOT_FOUND", operation: op, reason: "FILE_ABSENT" };
      if (repo.files.has(to)) return { status: "CONFLICT", operation: op, reason: "DEST_EXISTS" };
      repo.files.delete(from);
      repo.files.set(to, content);
      return { status: "AVAILABLE", operation: op, commitSha: "b".repeat(40) };
    }
    case "delete_branch": {
      const branch = text(input.params, "branch");
      if (!repo.branches.has(branch)) return { status: "NOT_FOUND", operation: op, reason: "BRANCH_ABSENT" };
      repo.branches.delete(branch);
      return { status: "AVAILABLE", operation: op, deleted: true };
    }
    case "comment_pull_request": {
      repo.prComments.push({
        prNumber: num(input.params, "prNumber"),
        body: text(input.params, "body"),
      });
      return { status: "AVAILABLE", operation: op, commentId: repo.prComments.length };
    }
    case "review_pull_request": {
      repo.reviews.push({
        prNumber: num(input.params, "prNumber"),
        body: text(input.params, "body"),
        event: text(input.params, "event", "COMMENT"),
      });
      return { status: "AVAILABLE", operation: op, reviewId: repo.reviews.length };
    }
    case "update_pull_request":
      return { status: "AVAILABLE", operation: op, accepted: true };
    case "list_workflows":
      return {
        status: "AVAILABLE",
        operation: op,
        workflows: [{ id: 1, name: "ci", path: ".github/workflows/ci.yml" }],
      };
    case "list_workflow_runs":
      return { status: "AVAILABLE", operation: op, runs: repo.runs };
    case "list_workflow_run_jobs":
      return {
        status: "AVAILABLE",
        operation: op,
        jobs: [
          {
            id: 1,
            name: "build",
            status: "completed",
            conclusion: "success",
            steps: [{ name: "Checkout", status: "completed", conclusion: "success", number: 1 }],
          },
        ],
        incompleteCoverage: false,
      };
    case "read_workflow_logs":
      return {
        status: "AVAILABLE",
        operation: op,
        format: "text",
        logExcerpt: "scripted log",
        truncated: false,
        archiveExtracted: true,
      };
    case "list_artifacts":
      return { status: "AVAILABLE", operation: op, artifacts: [{ id: 1, name: "scripted-artifact" }] };
    case "dispatch_workflow":
      repo.runs.push({ id: repo.runs.length + 1, status: "queued", conclusion: null });
      return { status: "AVAILABLE", operation: op, accepted: true };
    case "rerun_workflow_run":
      return { status: "AVAILABLE", operation: op, runId: num(input.params, "runId"), accepted: true };
    case "cancel_workflow_run": {
      const run = repo.runs.find((item) => item.id === num(input.params, "runId"));
      if (run) run.status = "cancelled";
      return { status: "AVAILABLE", operation: op, runId: num(input.params, "runId"), accepted: true };
    }
    case "list_deployments":
      return {
        status: "AVAILABLE",
        operation: op,
        deployments: [{ id: 1, environment: "preview", sha: "a".repeat(40) }],
      };
    case "read_repository":
      return {
        status: "AVAILABLE",
        operation: op,
        fullName: input.fullName,
        permissionsNote: "SCRIPTED — permissions effectives non lues depuis GitHub",
      };
    case "publish_document_revision":
      return {
        status: "INVALID_REQUEST",
        operation: op,
        reason: "USE_GIT_NATIVE_TOOL_PUBLISH_BRIDGE",
      };
    default:
      return {
        status: "INVALID_REQUEST",
        operation: op,
        reason: "USE_PROVIDER_MUTATION",
      };
  }
}

export async function runRealNativeGit(input: NativeGitInput & {
  token: string;
  fetchImpl?: GitHubFetch;
}): Promise<Record<string, unknown>> {
  const fetchImpl = input.fetchImpl ?? fetch;
  const { owner, name } = parseFullName(input.fullName);
  const base = `/repos/${owner}/${name}`;
  const auth = { Authorization: `Bearer ${input.token}`, "Content-Type": "application/json" };
  const op = input.operation;

  if (op === "delete_file") {
    const deleted = await deleteFileContents({
      token: input.token,
      fullName: input.fullName,
      path: text(input.params, "path"),
      branch: text(input.params, "branch", "main"),
      message: text(input.params, "message", "delete"),
      contentSha: text(input.params, "contentSha"),
      fetchImpl,
    });
    return { status: "AVAILABLE", operation: op, ...deleted };
  }
  if (op === "move_file") {
    const moved = await moveFileAtomic({
      token: input.token,
      fullName: input.fullName,
      branch: text(input.params, "branch", "main"),
      fromPath: text(input.params, "path"),
      toPath: text(input.params, "destPath"),
      message: text(input.params, "message", "move"),
      fetchImpl,
    });
    return { status: "AVAILABLE", operation: op, ...moved };
  }
  if (op === "delete_branch") {
    const out = await deleteGitRef({
      token: input.token,
      fullName: input.fullName,
      branch: text(input.params, "branch"),
      fetchImpl,
    });
    return { status: "AVAILABLE", operation: op, ...out };
  }
  if (op === "update_issue") {
    const stateRaw = text(input.params, "issueState");
    const state = stateRaw === "open" || stateRaw === "closed" ? stateRaw : undefined;
    const github = await updateIssueRemote({
      token: input.token,
      fullName: input.fullName,
      number: num(input.params, "number"),
      title: text(input.params, "title") || undefined,
      body: text(input.params, "body") || undefined,
      state,
      fetchImpl,
    });
    return { status: "AVAILABLE", operation: op, github };
  }
  if (op === "update_pull_request") {
    const stateRaw = text(input.params, "issueState");
    const state = stateRaw === "open" || stateRaw === "closed" ? stateRaw : undefined;
    const github = await updatePullRequestRemote({
      token: input.token,
      fullName: input.fullName,
      prNumber: num(input.params, "prNumber"),
      title: text(input.params, "title") || undefined,
      body: text(input.params, "body") || undefined,
      state,
      fetchImpl,
    });
    return { status: "AVAILABLE", operation: op, github };
  }
  if (op === "list_workflow_run_jobs") {
    const jobs = await listWorkflowRunJobsRemote({
      token: input.token,
      fullName: input.fullName,
      runId: num(input.params, "runId"),
      fetchImpl,
    });
    return { status: "AVAILABLE", operation: op, ...jobs };
  }

  const pathFor = (): { path: string; method: string; body?: unknown } => {
    switch (op) {
      case "comment_pull_request":
        return {
          path: `${base}/issues/${num(input.params, "prNumber")}/comments`,
          method: "POST",
          body: { body: text(input.params, "body") },
        };
      case "review_pull_request":
        return {
          path: `${base}/pulls/${num(input.params, "prNumber")}/reviews`,
          method: "POST",
          body: { body: text(input.params, "body"), event: text(input.params, "event", "COMMENT") },
        };
      case "list_issues":
        return { path: `${base}/issues?per_page=20`, method: "GET" };
      case "create_issue":
        return {
          path: `${base}/issues`,
          method: "POST",
          body: { title: text(input.params, "title"), body: text(input.params, "body") },
        };
      case "comment_issue":
        return {
          path: `${base}/issues/${num(input.params, "number")}/comments`,
          method: "POST",
          body: { body: text(input.params, "body") },
        };
      case "list_workflows":
        return { path: `${base}/actions/workflows?per_page=20`, method: "GET" };
      case "list_workflow_runs":
        return { path: `${base}/actions/runs?per_page=10`, method: "GET" };
      case "list_artifacts":
        return { path: `${base}/actions/artifacts?per_page=10`, method: "GET" };
      case "dispatch_workflow":
        return {
          path: `${base}/actions/workflows/${encodeURIComponent(text(input.params, "workflow", "ci.yml"))}/dispatches`,
          method: "POST",
          body: { ref: text(input.params, "ref", "main") },
        };
      case "rerun_workflow_run":
        return { path: `${base}/actions/runs/${num(input.params, "runId")}/rerun`, method: "POST" };
      case "cancel_workflow_run":
        return { path: `${base}/actions/runs/${num(input.params, "runId")}/cancel`, method: "POST" };
      case "list_deployments":
        return { path: `${base}/deployments?per_page=10`, method: "GET" };
      case "read_repository":
        return { path: base, method: "GET" };
      default:
        return { path: "", method: "GET" };
    }
  };

  if (input.operation === "read_workflow_logs") {
    const logs = await readWorkflowRunLogs({
      token: input.token,
      fullName: input.fullName,
      runId: num(input.params, "runId"),
      jobId: num(input.params, "jobId") || null,
      preferJobName: text(input.params, "preferJobName") || null,
      logOffset: num(input.params, "logOffset") || undefined,
      logLimit: num(input.params, "logLimit") || undefined,
      fetchImpl,
    });
    return { status: "AVAILABLE", operation: input.operation, ...logs };
  }

  const call = pathFor();
  if (!call.path) {
    return { status: "INVALID_REQUEST", operation: op, reason: "USE_PROVIDER_MUTATION" };
  }
  const payload = await ghJson<unknown>(fetchImpl, call.path, {
    method: call.method,
    headers: auth,
    body: call.body ? JSON.stringify(call.body) : undefined,
  });
  return { status: "AVAILABLE", operation: op, github: payload ?? { accepted: true } };
}