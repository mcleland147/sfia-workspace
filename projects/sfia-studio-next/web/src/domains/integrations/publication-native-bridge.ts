import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, humanDecisions } from "@/db/schema";
import { dispatchPublication, preparePublication } from "@/domains/execution/effect-service";
import { resolveQualifiedPublicationHead } from "@/domains/execution/publication-steps";
import { isGitNativePublicationKey } from "@/domains/conversation/mission-continuity";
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
  openPullRequest?: boolean | null;
  correlationKey: string;
  /**
   * Ignored as authority. A model string is not a HumanDecision.
   * Retained so a caller cannot silently treat it as a mandate.
   */
  mandateStatement?: string | null;
};

export type PublicationBridgeAction =
  | "PREPARED_AWAITING_PILOT"
  | "DISPATCH_EXISTING_MANDATE"
  | "ALREADY_COMPLETE";

/**
 * Nora may prepare. Only an already applicable D6 mandate may dispatch.
 * The inspection fingerprint produced by this call never authorizes itself.
 */
export function decidePublicationBridgeAction(
  attemptStatus: string,
  applicableDecision: boolean,
): PublicationBridgeAction {
  if (attemptStatus === "COMPLETED") return "ALREADY_COMPLETE";
  if ((attemptStatus === "AUTHORIZED" || attemptStatus === "AMBIGUOUS") && applicableDecision) {
    return "DISPATCH_EXISTING_MANDATE";
  }
  return "PREPARED_AWAITING_PILOT";
}

async function applicablePublicationDecision(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}): Promise<boolean> {
  const row = (
    await db
      .select({ decisionId: effectAttempts.decisionId, status: effectAttempts.status })
      .from(effectAttempts)
      .where(
        and(
          eq(effectAttempts.id, input.attemptId),
          eq(effectAttempts.pilotId, input.pilotId),
          eq(effectAttempts.projectId, input.projectId),
          eq(effectAttempts.kind, "GIT_PUBLICATION"),
        ),
      )
      .limit(1)
  )[0];
  if (!row?.decisionId) return false;
  const decision = (
    await db
      .select({ state: humanDecisions.state, kind: humanDecisions.kind })
      .from(humanDecisions)
      .where(eq(humanDecisions.id, row.decisionId))
      .limit(1)
  )[0];
  return Boolean(
    decision && decision.state === "APPLICABLE" && decision.kind === "GIT_PUBLICATION_MANDATE",
  );
}

/**
 * Studio document publication via D7. Does not create a HumanDecision.
 */
export async function publishDocumentRevisionThroughD7(input: PublishDocumentRevisionInput) {
  const policy = classifyPublicationPath(input.targetPath);
  if (!policy.allowed || !policy.normalizedPath) {
    throw new StudioError("ACCESS_DENIED", `Chemin refusé: ${policy.reason}`, { exposeMessage: true });
  }

  const publicationBranch =
    input.publicationBranch ??
    resolveQualifiedPublicationHead({
      explicitHead: null,
      designatedBase: input.targetBranch,
      openPullRequest: input.openPullRequest ?? null,
      branchIsDestinationWhenHeadAbsent: isGitNativePublicationKey(input.correlationKey),
    });

  const prepared = await preparePublication({
    pilotId: input.pilotId,
    projectId: input.projectId,
    documentId: input.documentId,
    revisionId: input.revisionId,
    repositoryId: input.repositoryId,
    targetPath: policy.normalizedPath,
    targetBranch: input.targetBranch,
    publicationBranch,
    openPullRequest: input.openPullRequest ?? null,
    correlationKey: input.correlationKey,
  });

  const applicable = await applicablePublicationDecision({
    pilotId: input.pilotId,
    projectId: input.projectId,
    attemptId: prepared.attemptId,
  });
  const action = decidePublicationBridgeAction(prepared.status, applicable);
  const modelMandateIgnored = Boolean(input.mandateStatement?.trim());

  if (action === "ALREADY_COMPLETE") {
    return {
      phase: "COMPLETED" as const,
      attemptId: prepared.attemptId,
      status: prepared.status,
      publicationBranch: prepared.plan.publicationBranch,
      modelMandateIgnored,
      authority: "EXISTING_D7_ATTEMPT",
    };
  }

  if (action === "DISPATCH_EXISTING_MANDATE") {
    const dispatched = await dispatchPublication({
      pilotId: input.pilotId,
      projectId: input.projectId,
      attemptId: prepared.attemptId,
    });
    return {
      phase: "DISPATCHED" as const,
      attemptId: dispatched.attemptId,
      status: dispatched.status,
      publicationBranch: prepared.plan.publicationBranch,
      modelMandateIgnored,
      authority: "EXISTING_D6_MANDATE",
    };
  }

  return {
    phase: "PREPARED" as const,
    attemptId: prepared.attemptId,
    status: prepared.status,
    inspectionFingerprint: prepared.plan.inspection.inspectionFingerprint,
    publicationBranch: prepared.plan.publicationBranch,
    modelMandateIgnored,
    authority: "NONE",
    message:
      "Publication préparée. Un texte d'outil n'autorise pas l'effet. Le mandat reste une décision du Pilote sur ce plan.",
  };
}