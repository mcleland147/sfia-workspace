import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db/client";
import {
  authorizedRepositories,
  documentPublicationRefs,
  documentRevisions,
  documents,
  effectAttempts,
  projectGitLinks,
  projects,
} from "@/db/schema";
import { revisionContentFingerprint } from "@/domains/execution/fingerprint";
import type { PublicationPlan } from "@/domains/execution/types";
import { StudioError } from "@/lib/http-errors";
import { newId } from "@/lib/ids";
import { classifyPublicationPath } from "./path-policy";
import { resolveGitHubProvider } from "./github-provider";
import {
  assessReconciliationProof,
  correlationIdentityCollision,
  gitBlobSha1,
  type ObservedPullRequest,
  type ReconciliationProvenanceMode,
} from "./publication-reconciliation-proof";
import {
  findHistoricalPublicationTrace,
  validatePilotHistoricalAttachment,
} from "./publication-historical-provenance";

export type PublicationReconciliationInput = {
  pilotId: string;
  projectId: string;
  documentId: string;
  revisionId: string;
  repositoryId: string;
  repositoryFullName: string;
  targetPath: string;
  targetBranch: string;
  headSha: string;
  baseSha?: string | null;
  publicationBranch?: string | null;
  prNumber?: number | null;
  mergeCommitSha?: string | null;
  /** Ignored as authority. Status is derived from GitHub. */
  status?: string | null;
  correlationKey: string;
  /** nominal = D7 COMPLETED ; historical_reconciled = provenance historique ou confirmation Pilote */
  reconciliationKind?: ReconciliationProvenanceMode;
  pilotAttachmentDecisionId?: string | null;
  preview?: boolean;
};

export type PublicationReconciliationResult = {
  preview: boolean;
  wouldInsert: boolean;
  idempotent: boolean;
  blocked: boolean;
  publicationRefId: string | null;
  reason: string;
  checks: Record<string, boolean>;
  observedStatus: string | null;
  observedMergeCommitSha: string | null;
};

function sha40(value: string): boolean {
  return /^[0-9a-f]{40}$/i.test(value.trim());
}

function detailKey(raw: string): string | null {
  try {
    const parsed = JSON.parse(raw || "{}") as { reconciliationKey?: unknown };
    return typeof parsed.reconciliationKey === "string" ? parsed.reconciliationKey : null;
  } catch {
    return null;
  }
}

/**
 * Reattach a publication when GitHub facts and Studio provenance agree.
 * Nominal: completed D7 attempt on the same commit.
 * Historical: traces Studio/Github history or an applicable pilot attachment decision — no invented mandate.
 */
export async function reconcilePublicationRef(
  input: PublicationReconciliationInput,
): Promise<PublicationReconciliationResult> {
  if (!input.correlationKey?.trim()) {
    throw new StudioError("INVALID_REQUEST", "correlationKey requis pour la réconciliation");
  }
  if (!sha40(input.headSha)) {
    throw new StudioError("INVALID_REQUEST", "headSha invalide");
  }
  const policy = classifyPublicationPath(input.targetPath);
  if (!policy.allowed || !policy.normalizedPath) {
    throw new StudioError("ACCESS_DENIED", `Chemin refusé: ${policy.reason}`);
  }
  const targetPath = policy.normalizedPath;
  const headSha = input.headSha.toLowerCase();

  const project = (
    await db
      .select({ id: projects.id })
      .from(projects)
      .where(and(eq(projects.id, input.projectId), eq(projects.ownerPilotId, input.pilotId)))
      .limit(1)
  )[0];
  if (!project) throw new StudioError("NOT_FOUND", "Projet introuvable");

  const doc = (
    await db
      .select()
      .from(documents)
      .where(and(eq(documents.id, input.documentId), eq(documents.ownerPilotId, input.pilotId)))
      .limit(1)
  )[0];
  if (!doc) throw new StudioError("NOT_FOUND", "Document introuvable");

  const rev = (
    await db
      .select()
      .from(documentRevisions)
      .where(
        and(
          eq(documentRevisions.id, input.revisionId),
          eq(documentRevisions.documentId, input.documentId),
          eq(documentRevisions.status, "AVAILABLE"),
        ),
      )
      .limit(1)
  )[0];
  if (!rev) throw new StudioError("INVALID_REQUEST", "Révision non AVAILABLE");

  const repo = (
    await db
      .select()
      .from(authorizedRepositories)
      .where(
        and(
          eq(authorizedRepositories.id, input.repositoryId),
          eq(authorizedRepositories.pilotId, input.pilotId),
          eq(authorizedRepositories.status, "ACTIVE"),
        ),
      )
      .limit(1)
  )[0];
  const link = repo
    ? (
        await db
          .select({ id: projectGitLinks.id })
          .from(projectGitLinks)
          .where(
            and(
              eq(projectGitLinks.projectId, input.projectId),
              eq(projectGitLinks.pilotId, input.pilotId),
              eq(projectGitLinks.repositoryId, repo.id),
              eq(projectGitLinks.status, "ATTACHED"),
            ),
          )
          .limit(1)
      )[0]
    : undefined;
  const fullNameMatches = Boolean(
    repo && repo.fullName.toLowerCase() === input.repositoryFullName.trim().toLowerCase(),
  );

  const revisionFingerprint = revisionContentFingerprint(rev.contentMarkdown);
  const revisionBlobSha = gitBlobSha1(rev.contentMarkdown);

  let remoteFingerprint: string | null = null;
  let remoteBlobSha: string | null = null;
  if (repo && fullNameMatches && link) {
    try {
      const remote = await resolveGitHubProvider().getFileContent(
        input.pilotId,
        repo.fullName,
        targetPath,
        headSha,
      );
      remoteFingerprint = revisionContentFingerprint(remote.content);
      remoteBlobSha = remote.sha?.toLowerCase() ?? gitBlobSha1(remote.content);
    } catch {
      remoteFingerprint = null;
      remoteBlobSha = null;
    }
  }

  let pullRequest: ObservedPullRequest | null = null;
  if (input.prNumber && repo && fullNameMatches) {
    try {
      const pr = await resolveGitHubProvider().getPullRequest(
        input.pilotId,
        repo.fullName,
        input.prNumber,
      );
      const state = pr.state === "merged" || pr.state === "open" || pr.state === "closed" ? pr.state : "closed";
      pullRequest = {
        number: pr.number,
        state,
        headSha: pr.headSha,
        mergeCommitSha: pr.mergeCommitSha ?? null,
      };
    } catch {
      pullRequest = null;
    }
  }

  const attempts = await db
    .select({
      id: effectAttempts.id,
      planJson: effectAttempts.planJson,
      resultJson: effectAttempts.resultJson,
    })
    .from(effectAttempts)
    .where(
      and(
        eq(effectAttempts.pilotId, input.pilotId),
        eq(effectAttempts.projectId, input.projectId),
        eq(effectAttempts.kind, "GIT_PUBLICATION"),
        eq(effectAttempts.status, "COMPLETED"),
      ),
    );
  let matchingEffectAttemptId: string | null = null;
  let attemptCommitMatchesHead = false;
  for (const attempt of attempts) {
    let plan: Partial<PublicationPlan> = {};
    let result: { commitSha?: string; headSha?: string } = {};
    try {
      plan = JSON.parse(attempt.planJson) as PublicationPlan;
      result = JSON.parse(attempt.resultJson || "{}") as { commitSha?: string; headSha?: string };
    } catch {
      continue;
    }
    const sameIdentity =
      plan.documentId === input.documentId &&
      plan.revisionId === input.revisionId &&
      plan.repositoryId === input.repositoryId &&
      plan.targetPath === targetPath;
    const commit = (result.commitSha || result.headSha || "").toLowerCase();
    if (sameIdentity && commit === headSha) {
      matchingEffectAttemptId = attempt.id;
      attemptCommitMatchesHead = true;
      break;
    }
  }

  const provenanceMode: ReconciliationProvenanceMode =
    input.reconciliationKind ??
    (matchingEffectAttemptId && attemptCommitMatchesHead ? "nominal" : "historical_reconciled");

  const historicalTrace =
    provenanceMode === "historical_reconciled"
      ? await findHistoricalPublicationTrace({
          pilotId: input.pilotId,
          projectId: input.projectId,
          documentId: input.documentId,
          revisionId: input.revisionId,
          repositoryId: input.repositoryId,
          targetPath,
          headSha,
        })
      : null;

  const pilotAttachmentConfirmed = input.pilotAttachmentDecisionId
    ? await validatePilotHistoricalAttachment({
        pilotId: input.pilotId,
        projectId: input.projectId,
        decisionId: input.pilotAttachmentDecisionId,
        documentId: input.documentId,
        revisionId: input.revisionId,
        repositoryId: input.repositoryId,
        targetPath,
        headSha,
      })
    : false;

  const proof = assessReconciliationProof({
    documentProjectId: doc.projectId,
    expectedProjectId: input.projectId,
    repositoryAttached: Boolean(repo) && fullNameMatches,
    fullNameMatches,
    revisionFingerprint,
    remoteFingerprint,
    remoteBlobSha,
    revisionBlobSha,
    headSha,
    pullRequest,
    pullRequestRequested: input.prNumber != null,
    callerClaimsMerged: (input.status ?? "").toUpperCase() === "MERGED",
    callerMergeSha: input.mergeCommitSha ?? null,
    matchingEffectAttemptId,
    attemptCommitMatchesHead,
    provenanceMode,
    historicalProvenanceEstablished: Boolean(historicalTrace?.established),
    pilotAttachmentConfirmed,
  });

  const lockKey = `${input.projectId}:${input.documentId}:${input.revisionId}:${targetPath}:${headSha}`;

  return db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${lockKey}))`);

    const rows = await tx
      .select()
      .from(documentPublicationRefs)
      .where(
        and(
          eq(documentPublicationRefs.projectId, input.projectId),
          eq(documentPublicationRefs.pilotId, input.pilotId),
        ),
      );
    const byKey = rows.find((row) => detailKey(row.detailJson) === input.correlationKey) ?? null;
    const collision = correlationIdentityCollision({
      existing: byKey
        ? {
            documentId: byKey.documentId,
            revisionId: byKey.revisionId,
            targetPath: byKey.targetPath,
            headSha: byKey.headSha ?? "",
          }
        : null,
      incoming: {
        documentId: input.documentId,
        revisionId: input.revisionId,
        targetPath,
        headSha,
      },
    });
    if (collision === "CONFLICT") {
      throw new StudioError("CONFLICT", "correlationKey déjà utilisée pour une autre publication");
    }
    const sameRef =
      rows.find(
        (row) =>
          row.documentId === input.documentId &&
          row.revisionId === input.revisionId &&
          row.repositoryId === input.repositoryId &&
          row.targetPath === targetPath &&
          (row.headSha ?? "").toLowerCase() === headSha,
      ) ?? (collision === "IDEMPOTENT" ? byKey : null);
    if (sameRef) {
      return {
        preview: Boolean(input.preview),
        wouldInsert: false,
        idempotent: true,
        blocked: false,
        publicationRefId: sameRef.id,
        reason: "Référence déjà présente — aucune duplication.",
        checks: { ...proof.checks, duplicate: true },
        observedStatus: sameRef.status,
        observedMergeCommitSha: null,
      };
    }

    const effectAttemptIdForInsert =
      provenanceMode === "nominal" || (matchingEffectAttemptId && attemptCommitMatchesHead)
        ? matchingEffectAttemptId
        : null;
    const provenanceReady =
      provenanceMode === "nominal"
        ? Boolean(matchingEffectAttemptId && attemptCommitMatchesHead)
        : Boolean(
            (matchingEffectAttemptId && attemptCommitMatchesHead) ||
              historicalTrace?.established ||
              pilotAttachmentConfirmed,
          );

    if (!proof.insert || !proof.status || !provenanceReady) {
      return {
        preview: Boolean(input.preview),
        wouldInsert: false,
        idempotent: false,
        blocked: true,
        publicationRefId: null,
        reason: proof.reason,
        checks: proof.checks,
        observedStatus: proof.status,
        observedMergeCommitSha: proof.mergeCommitSha,
      };
    }

    if (input.preview) {
      return {
        preview: true,
        wouldInsert: true,
        idempotent: false,
        blocked: false,
        publicationRefId: null,
        reason: proof.reason,
        checks: proof.checks,
        observedStatus: proof.status,
        observedMergeCommitSha: proof.mergeCommitSha,
      };
    }

    const now = new Date();
    const pubId = newId("dpr");
    await tx.insert(documentPublicationRefs).values({
      id: pubId,
      projectId: input.projectId,
      pilotId: input.pilotId,
      documentId: input.documentId,
      revisionId: input.revisionId,
      repositoryId: input.repositoryId,
      targetPath,
      targetBranch: input.targetBranch,
      baseSha: input.baseSha ?? null,
      headSha,
      prNumber: proof.prNumber,
      status: proof.status,
      effectAttemptId: effectAttemptIdForInsert,
      detailJson: JSON.stringify({
        reconciliationKey: input.correlationKey,
        reconciliationKind: provenanceMode,
        reconciledWithoutInventedMandate: true,
        historicalHumanDecision: pilotAttachmentConfirmed ? input.pilotAttachmentDecisionId : "NOT_INVENTED",
        historicalTrace: historicalTrace?.sources ?? [],
        publicationBranch: input.publicationBranch ?? null,
        mergeCommitSha: proof.mergeCommitSha,
        callerStatusIgnored: input.status ?? null,
        callerMergeShaIgnored: input.mergeCommitSha ?? null,
      }),
      createdAt: now,
      updatedAt: now,
    });

    return {
      preview: false,
      wouldInsert: true,
      idempotent: false,
      blocked: false,
      publicationRefId: pubId,
      reason: proof.reason,
      checks: proof.checks,
      observedStatus: proof.status,
      observedMergeCommitSha: proof.mergeCommitSha,
    };
  });
}
