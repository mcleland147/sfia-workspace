import { createHash } from "node:crypto";

export function gitBlobSha1(contentUtf8: string): string {
  const body = Buffer.from(contentUtf8, "utf8");
  return createHash("sha1").update(`blob ${body.length}\0`).update(body).digest("hex");
}

export type ObservedPullRequest = {
  number: number;
  state: "open" | "closed" | "merged";
  headSha: string;
  mergeCommitSha: string | null;
};

export type ReconciliationProvenanceMode = "nominal" | "historical_reconciled";

export type ReconciliationProofInput = {
  documentProjectId: string | null;
  expectedProjectId: string;
  repositoryAttached: boolean;
  fullNameMatches: boolean;
  revisionFingerprint: string;
  remoteFingerprint: string | null;
  remoteBlobSha: string | null;
  revisionBlobSha: string;
  headSha: string;
  pullRequest: ObservedPullRequest | null;
  pullRequestRequested: boolean;
  callerClaimsMerged: boolean;
  callerMergeSha: string | null;
  matchingEffectAttemptId: string | null;
  attemptCommitMatchesHead: boolean;
  provenanceMode?: ReconciliationProvenanceMode;
  historicalProvenanceEstablished?: boolean;
  pilotAttachmentConfirmed?: boolean;
};

export type ReconciliationProof = {
  insert: boolean;
  status: "COMMITTED" | "PR_OPEN" | "MERGED" | null;
  mergeCommitSha: string | null;
  prNumber: number | null;
  reason: string;
  checks: Record<string, boolean>;
};

/**
 * Caller-supplied status and merge SHA are never authority.
 * A matching blob is not a Studio publication. Insert requires a completed
 * D7 attempt whose commit matches the observed head.
 */
export function assessReconciliationProof(input: ReconciliationProofInput): ReconciliationProof {
  const contentMatches =
    input.remoteFingerprint != null && input.remoteFingerprint === input.revisionFingerprint;
  const blobMatches =
    input.remoteBlobSha != null &&
    input.remoteBlobSha.toLowerCase() === input.revisionBlobSha.toLowerCase();
  const identity =
    input.documentProjectId != null && input.documentProjectId === input.expectedProjectId;
  const repoOk = input.repositoryAttached && input.fullNameMatches;
  const pr = input.pullRequest;
  const prHeadMatches = pr ? pr.headSha.toLowerCase() === input.headSha.toLowerCase() : false;
  const mergedObserved = Boolean(pr && pr.state === "merged" && pr.mergeCommitSha);
  const callerMergeContradicts =
    input.callerClaimsMerged && !mergedObserved
      ? true
      : Boolean(
          input.callerMergeSha &&
            pr?.mergeCommitSha &&
            input.callerMergeSha.toLowerCase() !== pr.mergeCommitSha.toLowerCase(),
        );

  const nominalD7 =
    Boolean(input.matchingEffectAttemptId) && input.attemptCommitMatchesHead;
  const historical =
    input.provenanceMode === "historical_reconciled" &&
    Boolean(input.historicalProvenanceEstablished || input.pilotAttachmentConfirmed);

  const checks: Record<string, boolean> = {
    documentAttachedToProject: identity,
    repositoryAttached: repoOk,
    contentMatches,
    blobMatches,
    pullRequestObserved: input.pullRequestRequested ? Boolean(pr) : true,
    pullRequestHeadMatches: pr ? prHeadMatches : !input.pullRequestRequested,
    mergedObserved,
    callerMergeAccepted: !callerMergeContradicts,
    studioEffectAttempt: nominalD7,
    historicalProvenance: historical,
    pilotAttachmentConfirmed: Boolean(input.pilotAttachmentConfirmed),
  };

  if (!identity) {
    return blocked("Document non rattaché à ce projet.", checks);
  }
  if (!repoOk) {
    return blocked("Dépôt non rattaché ou identité repositoryId/fullName divergente.", checks);
  }
  if (!contentMatches || !blobMatches) {
    return blocked("Contenu ou blob Git non concordant avec la révision — provenance ambiguë.", checks);
  }
  if (input.pullRequestRequested && !pr) {
    return blocked("Pull request demandée mais non observée — aucune référence inventée.", checks);
  }
  if (pr && !prHeadMatches) {
    return blocked("La pull request observée ne pointe pas sur le commit de publication.", checks);
  }
  if (callerMergeContradicts) {
    return blocked("Statut MERGED ou SHA de merge déclaré non confirmé par GitHub.", checks);
  }
  if (nominalD7) {
    return finalizeInsertReason(input, pr, mergedObserved, checks, "nominal");
  }

  if (input.provenanceMode === "historical_reconciled" && historical) {
    return finalizeInsertReason(
      input,
      pr,
      mergedObserved,
      checks,
      input.pilotAttachmentConfirmed ? "pilot_attachment" : "historical_trace",
    );
  }

  return blocked(
    "STUDIO_PROVENANCE_NOT_AVAILABLE — aucune tentative D7 terminée ne porte ce commit. Contenu identique ≠ publication Studio.",
    checks,
  );
}

function finalizeInsertReason(
  input: ReconciliationProofInput,
  pr: ObservedPullRequest | null,
  mergedObserved: boolean,
  checks: Record<string, boolean>,
  kind: "nominal" | "historical_trace" | "pilot_attachment",
): ReconciliationProof {
  const historicalSuffix =
    kind === "historical_trace"
      ? " Provenance historique réconciliée (sans republication)."
      : kind === "pilot_attachment"
        ? " Rattachement documentaire confirmé par le Pilote."
        : "";

  if (mergedObserved && pr?.mergeCommitSha) {
    return {
      insert: true,
      status: "MERGED",
      mergeCommitSha: pr.mergeCommitSha.toLowerCase(),
      prNumber: pr.number,
      reason: `Publication retrouvée et fusion observée sur la pull request.${historicalSuffix}`,
      checks,
    };
  }
  if (pr && pr.state === "open") {
    return {
      insert: true,
      status: "PR_OPEN",
      mergeCommitSha: null,
      prNumber: pr.number,
      reason: `Publication retrouvée — pull request ouverte observée.${historicalSuffix}`,
      checks,
    };
  }
  return {
    insert: true,
    status: "COMMITTED",
    mergeCommitSha: null,
    prNumber: pr?.number ?? null,
    reason: `Publication retrouvée sur le commit — pas de fusion observée.${historicalSuffix}`,
    checks,
  };
}

function blocked(reason: string, checks: Record<string, boolean>): ReconciliationProof {
  return {
    insert: false,
    status: null,
    mergeCommitSha: null,
    prNumber: null,
    reason,
    checks,
  };
}

export function correlationIdentityCollision(input: {
  existing: { documentId: string; revisionId: string; targetPath: string; headSha: string } | null;
  incoming: { documentId: string; revisionId: string; targetPath: string; headSha: string };
}): "ABSENT" | "IDEMPOTENT" | "CONFLICT" {
  if (!input.existing) return "ABSENT";
  const same =
    input.existing.documentId === input.incoming.documentId &&
    input.existing.revisionId === input.incoming.revisionId &&
    input.existing.targetPath === input.incoming.targetPath &&
    input.existing.headSha.toLowerCase() === input.incoming.headSha.toLowerCase();
  return same ? "IDEMPOTENT" : "CONFLICT";
}