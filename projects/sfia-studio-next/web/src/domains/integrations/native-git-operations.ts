import { parseFullName } from "./github-app-config";
import {
  deleteFileContents,
  deleteGitRef,
  ghJson,
  listWorkflowRunJobsRemote,
  moveFileAtomic,
  readWorkflowArtifact,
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
  "read_artifact",
  "list_pull_request_comments",
  "list_pull_request_reviews",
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

type ScriptedIssue = {
  number: number;
  title: string;
  body: string;
  state: string;
  comments: string[];
  labels: string[];
  assignees: string[];
};

type ScriptedPull = { number: number; title: string; body: string; state: string };

type ScriptedRepo = {
  issues: ScriptedIssue[];
  pulls: ScriptedPull[];
  prComments: Array<{ prNumber: number; body: string }>;
  reviews: Array<{ prNumber: number; body: string; event: string }>;
  runs: Array<{ id: number; status: string; conclusion: string | null; attempt: number }>;
  files: Map<string, { content: string; sha: string }>;
  branches: Set<string>;
  artifacts: Array<{
    id: number;
    name: string;
    sizeInBytes: number;
    expired: boolean;
    expiresAt: string | null;
    text: string | null;
  }>;
};

const scripted = new Map<string, ScriptedRepo>();

function bucket(fullName: string): ScriptedRepo {
  const key = fullName.toLowerCase();
  let row = scripted.get(key);
  if (!row) {
    row = {
      issues: [],
      pulls: [{ number: 1, title: "Scripted", body: "corps", state: "open" }],
      prComments: [],
      reviews: [],
      runs: [{ id: 1, status: "completed", conclusion: "success", attempt: 1 }],
      files: new Map(),
      branches: new Set(["main"]),
      artifacts: [
        {
          id: 1,
          name: "scripted-artifact",
          sizeInBytes: 12,
          expired: false,
          expiresAt: "2099-01-01T00:00:00Z",
          text: "artifact text",
        },
        {
          id: 2,
          name: "expired-artifact",
          sizeInBytes: 4,
          expired: true,
          expiresAt: "2000-01-01T00:00:00Z",
          text: null,
        },
      ],
    };
    scripted.set(key, row);
  }
  return row;
}

function text(params: Record<string, unknown>, key: string, fallback = ""): string {
  const value = params[key];
  return typeof value === "string" ? value : fallback;
}

/** Distinguish absent/null (unchanged) from an explicit string, including empty. */
function explicitText(params: Record<string, unknown>, key: string): string | undefined {
  if (!(key in params)) return undefined;
  const value = params[key];
  if (value === null || value === undefined) return undefined;
  return typeof value === "string" ? value : undefined;
}

function num(params: Record<string, unknown>, key: string): number {
  const value = params[key];
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function names(params: Record<string, unknown>, key: string): string[] | null {
  const value = params[key];
  if (value == null) return null;
  if (!Array.isArray(value)) return null;
  return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
}

function applyNameDelta(current: string[], add: string[] | null, remove: string[] | null): string[] {
  const next = new Set(current);
  for (const name of remove ?? []) next.delete(name);
  for (const name of add ?? []) next.add(name);
  return [...next];
}

/** Test-only seed. Scripted files stay inside this module. */
export function seedScriptedNativeFile(fullName: string, path: string, content: string, sha = "c".repeat(40)) {
  bucket(fullName).files.set(path, { content, sha });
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
        labels: [],
        assignees: [],
      };
      repo.issues.push(issue);
      return { status: "AVAILABLE", operation: op, issue };
    }
    case "update_issue": {
      const issue = repo.issues.find((item) => item.number === num(input.params, "number"));
      if (!issue) return { status: "NOT_FOUND", operation: op, reason: "ISSUE_ABSENT" };
      if (text(input.params, "title")) issue.title = text(input.params, "title");
      if ("body" in input.params) issue.body = explicitText(input.params, "body") ?? "";
      const state = text(input.params, "issueState");
      if (state === "open" || state === "closed") issue.state = state;
      issue.labels = applyNameDelta(issue.labels, names(input.params, "labelsAdd"), names(input.params, "labelsRemove"));
      issue.assignees = applyNameDelta(
        issue.assignees,
        names(input.params, "assigneesAdd"),
        names(input.params, "assigneesRemove"),
      );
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
      const file = repo.files.get(path);
      if (!file) return { status: "NOT_FOUND", operation: op, reason: "FILE_ABSENT" };
      const expected = text(input.params, "contentSha");
      if (expected && expected.toLowerCase() !== file.sha.toLowerCase()) {
        return { status: "CONFLICT", operation: op, reason: "BLOB_SHA_MISMATCH" };
      }
      repo.files.delete(path);
      return { status: "AVAILABLE", operation: op, commitSha: "a".repeat(40) };
    }
    case "move_file": {
      const from = text(input.params, "path");
      const to = text(input.params, "destPath");
      const file = repo.files.get(from);
      if (!file) return { status: "NOT_FOUND", operation: op, reason: "FILE_ABSENT" };
      if (repo.files.has(to)) return { status: "CONFLICT", operation: op, reason: "DEST_EXISTS" };
      repo.files.delete(from);
      repo.files.set(to, file);
      return { status: "AVAILABLE", operation: op, commitSha: "b".repeat(40), preserved: file.content };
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
    case "update_pull_request": {
      const pull = repo.pulls.find((item) => item.number === num(input.params, "prNumber"));
      if (!pull) return { status: "NOT_FOUND", operation: op, reason: "PULL_ABSENT" };
      if (text(input.params, "title")) pull.title = text(input.params, "title");
      if ("body" in input.params) pull.body = explicitText(input.params, "body") ?? "";
      const state = text(input.params, "issueState");
      if (state === "open" || state === "closed") pull.state = state;
      return { status: "AVAILABLE", operation: op, pull };
    }
    case "list_pull_request_comments":
      return {
        status: "AVAILABLE",
        operation: op,
        comments: repo.prComments.filter((item) => item.prNumber === num(input.params, "prNumber")),
      };
    case "list_pull_request_reviews":
      return {
        status: "AVAILABLE",
        operation: op,
        reviews: repo.reviews.filter((item) => item.prNumber === num(input.params, "prNumber")),
      };
    case "list_workflows":
      return {
        status: "AVAILABLE",
        operation: op,
        workflows: [{ id: 1, name: "ci", path: ".github/workflows/ci.yml" }],
      };
    case "list_workflow_runs":
      return { status: "AVAILABLE", operation: op, runs: repo.runs };
    case "list_workflow_run_jobs": {
      const attempt = num(input.params, "attempt") || 1;
      const jobs = repo.runs
        .filter((run) => run.id === (num(input.params, "runId") || run.id) && run.attempt === attempt)
        .map((run) => ({
          id: run.id,
          name: "build",
          status: run.status,
          conclusion: run.conclusion,
          attempt: run.attempt,
          steps: [{ name: "Checkout", status: "completed", conclusion: "success", number: 1 }],
        }));
      return { status: "AVAILABLE", operation: op, jobs, attempt, incompleteCoverage: false };
    }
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
      return {
        status: "AVAILABLE",
        operation: op,
        artifacts: repo.artifacts.map((item) => ({
          id: item.id,
          name: item.name,
          sizeInBytes: item.sizeInBytes,
          expired: item.expired,
          expiresAt: item.expiresAt,
        })),
      };
    case "read_artifact": {
      const artifact = repo.artifacts.find((item) => item.id === num(input.params, "artifactId"));
      if (!artifact) return { status: "NOT_FOUND", operation: op, availability: "ABSENT" };
      if (artifact.expired || artifact.text == null) {
        return { status: "AVAILABLE", operation: op, availability: "EXPIRED", logExcerpt: null };
      }
      return {
        status: "AVAILABLE",
        operation: op,
        availability: "EXTRACTED",
        format: "text",
        logExcerpt: artifact.text,
        truncated: false,
      };
    }
    case "dispatch_workflow":
      repo.runs.push({ id: repo.runs.length + 1, status: "queued", conclusion: null, attempt: 1 });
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
      title: explicitText(input.params, "title"),
      body: explicitText(input.params, "body"),
      state,
      fetchImpl,
    });
    const issueNumber = num(input.params, "number");
    for (const label of names(input.params, "labelsAdd") ?? []) {
      await ghJson(fetchImpl, `${base}/issues/${issueNumber}/labels`, {
        method: "POST",
        headers: auth,
        body: JSON.stringify({ labels: [label] }),
      });
    }
    for (const label of names(input.params, "labelsRemove") ?? []) {
      await ghJson(fetchImpl, `${base}/issues/${issueNumber}/labels/${encodeURIComponent(label)}`, {
        method: "DELETE",
        headers: auth,
      });
    }
    const assigneesAdd = names(input.params, "assigneesAdd") ?? [];
    if (assigneesAdd.length > 0) {
      await ghJson(fetchImpl, `${base}/issues/${issueNumber}/assignees`, {
        method: "POST",
        headers: auth,
        body: JSON.stringify({ assignees: assigneesAdd }),
      });
    }
    const assigneesRemove = names(input.params, "assigneesRemove") ?? [];
    if (assigneesRemove.length > 0) {
      await ghJson(fetchImpl, `${base}/issues/${issueNumber}/assignees`, {
        method: "DELETE",
        headers: auth,
        body: JSON.stringify({ assignees: assigneesRemove }),
      });
    }
    return { status: "AVAILABLE", operation: op, github };
  }
  if (op === "update_pull_request") {
    const stateRaw = text(input.params, "issueState");
    const state = stateRaw === "open" || stateRaw === "closed" ? stateRaw : undefined;
    const github = await updatePullRequestRemote({
      token: input.token,
      fullName: input.fullName,
      prNumber: num(input.params, "prNumber"),
      title: explicitText(input.params, "title"),
      body: explicitText(input.params, "body"),
      state,
      fetchImpl,
    });
    return { status: "AVAILABLE", operation: op, github };
  }
  if (op === "read_artifact") {
    const artifact = await readWorkflowArtifact({
      token: input.token,
      fullName: input.fullName,
      artifactId: num(input.params, "artifactId"),
      fetchImpl,
    });
    return { status: "AVAILABLE", operation: op, ...artifact };
  }
  if (op === "list_workflow_run_jobs") {
    const jobs = await listWorkflowRunJobsRemote({
      token: input.token,
      fullName: input.fullName,
      runId: num(input.params, "runId"),
      attempt: num(input.params, "attempt") || null,
      page: num(input.params, "page") || null,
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
      case "list_pull_request_comments":
        return { path: `${base}/issues/${num(input.params, "prNumber")}/comments?per_page=30`, method: "GET" };
      case "list_pull_request_reviews":
        return { path: `${base}/pulls/${num(input.params, "prNumber")}/reviews?per_page=30`, method: "GET" };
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