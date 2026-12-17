import { authorizePublication, dispatchPublication, preparePublication } from "@/domains/execution/effect-service";
import { StudioError } from "@/lib/http-errors";
import { classifyPublicationPath } from "./path-policy";

export type PublishDocumentRevisionInput = {
  pilotId: string;
  projectId: string;
  documentId: string;
  revisionId: string;
  repositoryId: string;
  targetPath: string;
  targetBranch: string;
  publicationBranch?: string | null;
  correlationKey: string;
  /** When provided with inspection fingerprint alignment, authorizes and may dispatch. */
  mandateStatement?: string | null;
  dispatch?: boolean;
};

/**
 * Studio document publication via D7 — never via raw git_native put_file.
 */
export async function publishDocumentRevisionThroughD7(input: PublishDocumentRevisionInput) {
  const policy = classifyPublicationPath(input.targetPath);
  if (!policy.allowed || !policy.normalizedPath) {
    throw new StudioError("ACCESS_DENIED", `Chemin refusé: ${policy.reason}`, { exposeMessage: true });
  }

  const prepared = await preparePublication({
    pilotId: input.pilotId,
    projectId: input.projectId,
    documentId: input.documentId,
    revisionId: input.revisionId,
    repositoryId: input.repositoryId,
    targetPath: policy.normalizedPath,
    targetBranch: input.targetBranch,
    publicationBranch: input.publicationBranch ?? null,
    correlationKey: input.correlationKey,
  });

  const mandate = input.mandateStatement?.trim();
  if (!mandate) {
    return {
      phase: "PREPARED" as const,
      attemptId: prepared.attemptId,
      status: prepared.status,
      inspectionFingerprint: prepared.plan.inspection.inspectionFingerprint,
      publicationBranch: prepared.plan.publicationBranch,
      message:
        "Publication préparée — mandat Pilote requis avant dispatch (utiliser mandateStatement ou parcours D7 conversationnel).",
    };
  }

  const authorized = await authorizePublication({
    pilotId: input.pilotId,
    projectId: input.projectId,
    attemptId: prepared.attemptId,
    statement: mandate,
    inspectedFingerprint: prepared.plan.inspection.inspectionFingerprint,
  });

  if (!input.dispatch) {
    return {
      phase: "AUTHORIZED" as const,
      attemptId: authorized.attemptId,
      status: authorized.status,
      decisionId: authorized.decisionId,
      publicationBranch: prepared.plan.publicationBranch,
    };
  }

  const dispatched = await dispatchPublication({
    pilotId: input.pilotId,
    projectId: input.projectId,
    attemptId: prepared.attemptId,
  });

  return {
    phase: "DISPATCHED" as const,
    attemptId: dispatched.attemptId,
    status: dispatched.status,
    idempotent: "idempotent" in dispatched ? dispatched.idempotent : false,
    publicationBranch: prepared.plan.publicationBranch,
  };
}