import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { documentPublicationRefs, documentRevisions, documents, projects } from "@/db/schema";
import { revisionContentFingerprint } from "@/domains/execution/fingerprint";
import { StudioError } from "@/lib/http-errors";
import { newId } from "@/lib/ids";
import { classifyPublicationPath } from "./path-policy";
import { resolveGitHubProvider } from "./github-provider";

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
  status?: "PUBLISHED" | "PR_OPEN" | "MERGED";
  correlationKey: string;
  /** When true, validates only — no insert. */
  preview?: boolean;
};

export type PublicationReconciliationResult = {
  preview: boolean;
  wouldInsert: boolean;
  idempotent: boolean;
  publicationRefId: string | null;
  reason: string;
  checks: Record<string, boolean>;
};

function sha40(s: string): boolean {
  return /^[0-9a-f]{40}$/i.test(s.trim());
}

async function assertProjectDocumentRevision(input: PublicationReconciliationInput) {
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
  if (doc.projectId && doc.projectId !== input.projectId) {
    throw new StudioError("ACCESS_DENIED", "Document d'un autre projet");
  }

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
  return rev;
}

/**
 * Idempotent DB reconciliation for a publication already observed on GitHub.
 * Does not call GitHub mutating APIs. Optional read verifies blob at headSha.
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

  const rev = await assertProjectDocumentRevision(input);
  const revisionFingerprint = revisionContentFingerprint(rev.contentMarkdown);

  const existingByKey = (
    await db
      .select()
      .from(documentPublicationRefs)
      .where(
        and(
          eq(documentPublicationRefs.projectId, input.projectId),
          eq(documentPublicationRefs.pilotId, input.pilotId),
          eq(documentPublicationRefs.documentId, input.documentId),
          eq(documentPublicationRefs.revisionId, input.revisionId),
          eq(documentPublicationRefs.repositoryId, input.repositoryId),
          eq(documentPublicationRefs.targetPath, targetPath),
          eq(documentPublicationRefs.headSha, input.headSha.toLowerCase()),
        ),
      )
      .limit(1)
  )[0];

  const existingByCorr = (
    await db
      .select()
      .from(documentPublicationRefs)
      .where(
        and(
          eq(documentPublicationRefs.projectId, input.projectId),
          eq(documentPublicationRefs.pilotId, input.pilotId),
        ),
      )
  ).find((row) => {
    try {
      const detail = JSON.parse(row.detailJson || "{}") as { reconciliationKey?: string };
      return detail.reconciliationKey === input.correlationKey;
    } catch {
      return false;
    }
  });

  if (existingByKey || existingByCorr) {
    return {
      preview: Boolean(input.preview),
      wouldInsert: false,
      idempotent: true,
      publicationRefId: (existingByKey ?? existingByCorr)!.id,
      reason: "Référence déjà présente — aucune duplication.",
      checks: { identity: true, duplicate: true },
    };
  }

  let remoteContentOk = false;
  try {
    const provider = resolveGitHubProvider();
    const remote = await provider.getFileContent(
      input.pilotId,
      input.repositoryFullName,
      targetPath,
      input.headSha,
    );
    const remoteFp = revisionContentFingerprint(remote.content);
    remoteContentOk = remoteFp === revisionFingerprint;
  } catch {
    remoteContentOk = false;
  }

  const checks: Record<string, boolean> = {
    identity: true,
    headSha: sha40(input.headSha),
    revisionAvailable: true,
    remoteContentMatches: remoteContentOk,
  };

  if (!remoteContentOk) {
    return {
      preview: Boolean(input.preview),
      wouldInsert: false,
      idempotent: false,
      publicationRefId: null,
      reason:
        "Provenance ambiguë — le contenu distant au headSha ne correspond pas à la révision AVAILABLE.",
      checks,
    };
  }

  if (input.preview) {
    return {
      preview: true,
      wouldInsert: true,
      idempotent: false,
      publicationRefId: null,
      reason: "Prévisualisation — insertion possible sans effet GitHub.",
      checks,
    };
  }

  const now = new Date();
  const pubId = newId("dpr");
  const status = input.status ?? (input.prNumber ? "PR_OPEN" : "PUBLISHED");
  await db.insert(documentPublicationRefs).values({
    id: pubId,
    projectId: input.projectId,
    pilotId: input.pilotId,
    documentId: input.documentId,
    revisionId: input.revisionId,
    repositoryId: input.repositoryId,
    targetPath,
    targetBranch: input.targetBranch,
    baseSha: input.baseSha ?? null,
    headSha: input.headSha.toLowerCase(),
    prNumber: input.prNumber ?? null,
    status,
    effectAttemptId: null,
    detailJson: JSON.stringify({
      reconciliationKey: input.correlationKey,
      reconciledWithoutDispatch: true,
      publicationBranch: input.publicationBranch ?? null,
      mergeCommitSha: input.mergeCommitSha ?? null,
      revisionFingerprint,
    }),
    createdAt: now,
    updatedAt: now,
  });

  return {
    preview: false,
    wouldInsert: true,
    idempotent: false,
    publicationRefId: pubId,
    reason: "Réconciliation enregistrée — aucun effet GitHub.",
    checks,
  };
}