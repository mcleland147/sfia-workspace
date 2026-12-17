import { z } from "zod";
import { defineObservedReadTool } from "./activity-purpose";
import { NATIVE_GIT_OPERATIONS } from "@/domains/integrations/native-git-operations";
import { resolveGitHubProvider } from "@/domains/integrations/github-provider";
import { resolveQualifiedPublicationHead } from "@/domains/execution/publication-steps";
import { publishDocumentRevisionThroughD7 } from "@/domains/integrations/publication-native-bridge";
import { gitNativePublicationCorrelationKey } from "./mission-continuity";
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
  documentId: z.string().nullable(),
  revisionId: z.string().nullable(),
  mandateStatement: z.string().nullable(),
  correlationKey: z.string().nullable(),
  openPullRequest: z.enum(["true", "false"]).nullable(),
  destPath: z.string().nullable(),
  contentSha: z.string().nullable(),
  issueState: z.string().nullable(),
  jobId: z.number().nullable(),
  logOffset: z.number().nullable(),
  logLimit: z.number().nullable(),
  preferJobName: z.string().nullable(),
  labelsAdd: z.array(z.string()).nullable(),
  labelsRemove: z.array(z.string()).nullable(),
  assigneesAdd: z.array(z.string()).nullable(),
  assigneesRemove: z.array(z.string()).nullable(),
  attempt: z.number().nullable(),
  page: z.number().nullable(),
  artifactId: z.number().nullable(),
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
    documentId: args.documentId,
    revisionId: args.revisionId,
    mandateStatement: args.mandateStatement,
    correlationKey: args.correlationKey,
    destPath: args.destPath,
    contentSha: args.contentSha,
    issueState: args.issueState,
    jobId: args.jobId,
    logOffset: args.logOffset,
    logLimit: args.logLimit,
    preferJobName: args.preferJobName,
    labelsAdd: args.labelsAdd,
    labelsRemove: args.labelsRemove,
    assigneesAdd: args.assigneesAdd,
    assigneesRemove: args.assigneesRemove,
    attempt: args.attempt,
    page: args.page,
    artifactId: args.artifactId,
  };
}

/**
 * Document publication path used by git_native. The SDK tool object does not
 * expose execute to tests; this is the same function the tool calls.
 */
export async function executeGitNativePublishDocument(
  scope: GitToolScope,
  args: {
    documentId?: string | null;
    revisionId?: string | null;
    path?: string | null;
    head?: string | null;
    branch?: string | null;
    openPullRequest?: "true" | "false" | null;
    correlationKey?: string | null;
    mandateStatement?: string | null;
    repositoryId: string;
  },
) {
  const { resolvePilotGitRepository } = await import("@/domains/integrations/resource-service");
  let source: { repositoryId: string; fullName: string; defaultBranch: string | null };
  try {
    const resolved = await resolvePilotGitRepository({
      pilotId: scope.pilotId,
      projectId: scope.projectId,
      repositoryRef: args.repositoryId,
    });
    source = {
      repositoryId: resolved.repo.id,
      fullName: resolved.repo.fullName,
      defaultBranch: resolved.repo.defaultBranch,
    };
  } catch {
    return {
      status: "DENIED" as const,
      operation: "publish_document_revision" as const,
      reason: "REPOSITORY_NOT_ACCESSIBLE",
    };
  }
  const documentId = args.documentId?.trim();
  const revisionId = args.revisionId?.trim();
  const targetPath = args.path?.trim();
  const explicitHead = args.head?.trim() || null;
  const designatedBase = args.branch?.trim() || null;
  let targetBranch = designatedBase || source.defaultBranch?.trim() || "main";
  if (explicitHead && !designatedBase) targetBranch = explicitHead;
  const openPullRequest =
    args.openPullRequest === "true" ? true : args.openPullRequest === "false" ? false : null;
  if (!documentId || !revisionId || !targetPath) {
    return {
      status: "INVALID_REQUEST" as const,
      operation: "publish_document_revision" as const,
      reason: "documentId, revisionId et path requis",
    };
  }
  const publicationBranch = resolveQualifiedPublicationHead({
    explicitHead,
    designatedBase,
    openPullRequest,
    branchIsDestinationWhenHeadAbsent: true,
  });
  const turnKey = scope.clientTurnKey?.trim() || null;
  const correlationKey = turnKey
    ? gitNativePublicationCorrelationKey({
        clientTurnKey: turnKey,
        documentId,
        revisionId,
        targetPath,
        explicitCorrelation: args.correlationKey,
      })
    : args.correlationKey?.trim() || `git-native:${documentId}:${revisionId}:${targetPath}`;
  const outcome = await publishDocumentRevisionThroughD7({
    pilotId: scope.pilotId,
    projectId: scope.projectId,
    documentId,
    revisionId,
    repositoryId: source.repositoryId,
    targetPath,
    targetBranch,
    publicationBranch,
    openPullRequest,
    correlationKey,
    mandateStatement: args.mandateStatement,
  });
  const d7Statuses = new Set([
    "PREPARED",
    "AUTHORIZED",
    "DISPATCHED",
    "COMPLETED",
    "AMBIGUOUS",
    "FAILED",
    "CONFLICT",
    "REQUIRES_REQUALIFICATION",
  ]);
  const status =
    outcome.status && d7Statuses.has(String(outcome.status)) ? outcome.status : ("AVAILABLE" as const);
  return { operation: "publish_document_revision" as const, ...outcome, status };
}

/**
 * One Nora tool, one operation enum. Branch, file, PR and merge use the
 * existing provider mutations when applicable. Document publications use D7.
 */
export function buildNoraGitNativeTool(scope: GitToolScope) {
  return defineObservedReadTool({
    name: GIT_NATIVE_TOOL,
    description:
      "Opération Git native sur un dépôt accessible via l'intégration GitHub du Pilote (owner/repo ou id interne). " +
      "GitHub applique les permissions. Ne pas inventer un succès si le statut n'est pas AVAILABLE. " +
      `Opérations: ${NATIVE_GIT_OPERATIONS.join(", ")}. ` +
      "Publication document interne Studio: publish_document_revision prépare seulement. Un mandateStatement n'est pas une décision du Pilote. " +
      "put_file ne crée pas l'onglet Publications Studio. " +
      "create_branch: branch + fromSha. put_file/delete_file/move_file: path, branch, message (+ contentSha pour delete, destPath pour move). " +
      "delete_branch: branch. update_issue/update_pull_request: number/prNumber, title, body, issueState open|closed. " +
      "create_pull_request: title, head, base, body. merge_pull_request: prNumber, expectedHeadSha. " +
      "Actions: workflow, ref, runId, jobId, logOffset, logLimit, preferJobName.",
    parameters: gitNativeParameterSchema,
    execute: async (args) => {
      const { resolvePilotGitRepository } = await import("@/domains/integrations/resource-service");
      let source: { repositoryId: string; fullName: string };
      try {
        const resolved = await resolvePilotGitRepository({
          pilotId: scope.pilotId,
          projectId: scope.projectId,
          repositoryRef: args.repositoryId,
        });
        source = { repositoryId: resolved.repo.id, fullName: resolved.repo.fullName };
      } catch {
        return {
          status: "DENIED" as const,
          reason: "REPOSITORY_NOT_ACCESSIBLE",
          operation: args.operation,
        };
      }
      const provider = resolveGitHubProvider();
      const params = paramsFrom(args);

      if (args.operation === "publish_document_revision") {
        return executeGitNativePublishDocument(scope, args);
      }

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
        return {
          status: "AVAILABLE" as const,
          operation: args.operation,
          ...written,
          publicationStudioNote:
            "Aucune entrée Publications Studio — utiliser publish_document_revision pour un document interne.",
        };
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