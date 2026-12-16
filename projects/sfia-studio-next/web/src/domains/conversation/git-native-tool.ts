import { z } from "zod";
import { defineObservedReadTool } from "./activity-purpose";
import { NATIVE_GIT_OPERATIONS } from "@/domains/integrations/native-git-operations";
import { resolveGitHubProvider } from "@/domains/integrations/github-provider";
import { listProjectGitSources } from "@/domains/integrations/resource-service";
import type { GitToolScope } from "./git-read-tools";

export const GIT_NATIVE_TOOL = "git_native" as const;

/** Strict object: OpenAI rejects z.record / z.unknown under strict tools. */
export const gitNativeParameterSchema = z.object({
  repositoryId: z.string(),
  operation: z.enum(NATIVE_GIT_OPERATIONS),
  branch: z.string().nullable(),
  fromSha: z.string().nullable(),
  path: z.string().nullable(),
  message: z.string().nullable(),
  content: z.string().nullable(),
  expectedHeadSha: z.string().nullable(),
  title: z.string().nullable(),
  head: z.string().nullable(),
  base: z.string().nullable(),
  body: z.string().nullable(),
  prNumber: z.number().nullable(),
  expectedBaseSha: z.string().nullable(),
  number: z.number().nullable(),
  event: z.string().nullable(),
  workflow: z.string().nullable(),
  ref: z.string().nullable(),
  runId: z.number().nullable(),
});

function paramsFrom(args: z.infer<typeof gitNativeParameterSchema>): Record<string, unknown> {
  return {
    branch: args.branch,
    fromSha: args.fromSha,
    path: args.path,
    message: args.message,
    content: args.content,
    expectedHeadSha: args.expectedHeadSha,
    title: args.title,
    head: args.head,
    base: args.base,
    body: args.body,
    prNumber: args.prNumber,
    expectedBaseSha: args.expectedBaseSha,
    number: args.number,
    event: args.event,
    workflow: args.workflow,
    ref: args.ref,
    runId: args.runId,
  };
}

/**
 * One Nora tool, one operation enum. Branch, file, PR and merge use the
 * existing provider mutations. The rest use nativeGit. No documentary
 * publication is required.
 */
export function buildNoraGitNativeTool(scope: GitToolScope) {
  return defineObservedReadTool({
    name: GIT_NATIVE_TOOL,
    description:
      "Opération Git native sur un dépôt rattaché au projet. " +
      "GitHub applique les permissions. Ne pas inventer un succès si le statut n'est pas AVAILABLE. " +
      `Opérations: ${NATIVE_GIT_OPERATIONS.join(", ")}. ` +
      "create_branch: branch + fromSha. put_file: path, branch, message, content. " +
      "create_pull_request: title, head, base, body. merge_pull_request: prNumber, expectedHeadSha. " +
      "comment_pull_request / review_pull_request: prNumber, body. " +
      "Issues: title, body, number. Actions: workflow, ref, runId.",
    parameters: gitNativeParameterSchema,
    execute: async (args) => {
      const sources = await listProjectGitSources(scope.pilotId, scope.projectId);
      const source = sources.find(
        (item) => item.repositoryId === args.repositoryId && item.access === "current",
      );
      if (!source) {
        return {
          status: "DENIED" as const,
          reason: "REPO_NOT_ATTACHED",
          operation: args.operation,
        };
      }
      const provider = resolveGitHubProvider();
      const params = paramsFrom(args);
      if (args.operation === "create_branch") {
        const created = await provider.createBranch(
          scope.pilotId,
          source.fullName,
          String(params.branch ?? ""),
          String(params.fromSha ?? ""),
        );
        return { status: "AVAILABLE" as const, operation: args.operation, ...created };
      }
      if (args.operation === "put_file") {
        const written = await provider.putFileContents({
          pilotId: scope.pilotId,
          fullName: source.fullName,
          path: String(params.path ?? ""),
          branch: String(params.branch ?? ""),
          message: String(params.message ?? "update"),
          content: String(params.content ?? ""),
          expectedHeadSha: typeof params.expectedHeadSha === "string" ? params.expectedHeadSha : undefined,
        });
        return { status: "AVAILABLE" as const, operation: args.operation, ...written };
      }
      if (args.operation === "create_pull_request") {
        const pr = await provider.createPullRequest({
          pilotId: scope.pilotId,
          fullName: source.fullName,
          title: String(params.title ?? ""),
          head: String(params.head ?? ""),
          base: String(params.base ?? ""),
          body: typeof params.body === "string" ? params.body : undefined,
        });
        return { status: "AVAILABLE" as const, operation: args.operation, pullRequest: pr };
      }
      if (args.operation === "merge_pull_request") {
        const merged = await provider.mergePullRequest({
          pilotId: scope.pilotId,
          fullName: source.fullName,
          prNumber: Number(params.prNumber),
          expectedHeadSha: String(params.expectedHeadSha ?? ""),
          expectedBaseSha: typeof params.expectedBaseSha === "string" ? params.expectedBaseSha : null,
        });
        return { status: "AVAILABLE" as const, operation: args.operation, ...merged };
      }
      return provider.nativeGit({
        pilotId: scope.pilotId,
        fullName: source.fullName,
        operation: args.operation,
        params,
      });
    },
  });
}
