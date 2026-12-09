/**
 * Publication outcome observed by Studio.
 * The conversational account belongs to Nora. This module keeps the outcome
 * type and the write gate. It does not draft her reply.
 */

export type PublicationEffectOutcome =
  | "COMPLETED"
  | "REFUSED_WRITE_DISABLED"
  | "REFUSED_AUTHORITY"
  | "AWAITING_CLARIFICATION"
  | "PREPARED_AWAITING_AUTH"
  | "DISPATCH_FAILED"
  | "NOT_ATTEMPTED"
  | "UNKNOWN";

export type PublicationEffectView = {
  attempted: boolean;
  outcome: PublicationEffectOutcome;
  reason?: string | null;
  documentTitle?: string | null;
  revisionNumber?: number | null;
  repositoryFullName?: string | null;
  publicationBranch?: string | null;
  /** Documentary path on the remote (owner plan / D8). */
  targetPath?: string | null;
  /** Base branch of the publication plan (usually main) — not the publication branch. */
  baseBranch?: string | null;
  commitSha?: string | null;
  prNumber?: number | null;
  prUrl?: string | null;
  fileUrl?: string | null;
  /** True only when a MERGE D8 fact exists — never inferred from PR_OPEN. */
  mergeObserved?: boolean;
  attemptId?: string | null;
  decisionId?: string | null;
} | null;


export function publicationWriteGate():
  | { allowed: true }
  | { allowed: false; reason: string } {
  const mode = (process.env.STUDIO_GITHUB_PROVIDER ?? "scripted").toLowerCase();
  if (mode !== "real") return { allowed: true };
  const flag = (process.env.STUDIO_GITHUB_ALLOW_MUTATIONS ?? "").toLowerCase().trim();
  if (flag !== "documentary") {
    return {
      allowed: false,
      reason:
        "STUDIO_GITHUB_ALLOW_MUTATIONS≠documentary — écritures GitHub REAL désactivées",
    };
  }
  // READ allowlist never implies WRITE — empty WRITE list keeps mutations OFF.
  const writeList = (process.env.GITHUB_APP_WRITE_ALLOWED_REPOS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (writeList.length === 0) {
    return {
      allowed: false,
      reason:
        "GITHUB_APP_WRITE_ALLOWED_REPOS vide — aucune cible WRITE REAL éligible",
    };
  }
  return { allowed: true };
}
