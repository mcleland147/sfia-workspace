/**
 * E08 — conversational documentary merge mandate (distinct from publication D6).
 * Deterministic fail-closed guards verify values/ids — they do not replace Nora
 * semantic qualification as the métier router. Never forge HumanDecision from LLM text.
 */
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  authorizedRepositories,
  documentPublicationRefs,
  effectAttempts,
} from "@/db/schema";
import {
  authorizeMerge,
  dispatchMerge,
  prepareMerge,
} from "@/domains/execution/effect-service";
import { StudioError } from "@/lib/http-errors";
import { emitObs } from "@/lib/observability";
import { assertPersistedUserPublicationAct } from "./conversation-publication-authority";

export const NORA_MISSION_MERGE_PREFIX = "merge:mission:";

export type ConversationalMergeMandateOutcome = {
  attempted: boolean;
  admitted: boolean;
  authorized: boolean;
  humanDecisionCreated: boolean;
  decisionId: string | null;
  attemptId: string | null;
  publicationAttemptId?: string | null;
  resolvedPrNumber?: number | null;
  dispatched?: boolean;
  dispatchStatus?: string;
  reasonCode?: string;
  reason?: string;
};

export type MergeTargetResolution =
  | {
      ok: true;
      publicationAttemptId: string;
      prNumber: number;
      repositoryId: string;
      repositoryFullName: string | null;
      source: "explicit_pr" | "explicit_attempt" | "unique_mission" | "unique_open_pr";
    }
  | { ok: false; reasonCode: string; reason: string };

function emptyOutcome(
  partial?: Partial<ConversationalMergeMandateOutcome>,
): ConversationalMergeMandateOutcome {
  return {
    attempted: false,
    admitted: false,
    authorized: false,
    humanDecisionCreated: false,
    decisionId: null,
    attemptId: null,
    ...partial,
  };
}


/**
 * Resolve documentary Studio publication target for merge.
 * Never substitutes a different PR for an explicitly named one.
 */
export async function resolveDocumentaryMergeTarget(input: {
  pilotId: string;
  projectId: string;
  userStatement: string;
  publicationAttemptId?: string | null;
  requestedPrNumber?: number | null;
  repositoryFullNameHint?: string | null;
  clientTurnKey?: string | null;
}): Promise<MergeTargetResolution> {
  const explicitAttempt = input.publicationAttemptId?.trim() || null;
  const requestedPr =
    input.requestedPrNumber != null && input.requestedPrNumber > 0
      ? input.requestedPrNumber
      : null;
  const repositoryHint = input.repositoryFullNameHint?.trim() || null;

  async function fullNameForRepositoryId(repositoryId: string): Promise<string | null> {
    const row = (
      await db
        .select({ fullName: authorizedRepositories.fullName })
        .from(authorizedRepositories)
        .where(eq(authorizedRepositories.id, repositoryId))
        .limit(1)
    )[0];
    return row?.fullName ?? null;
  }

  async function filterRefsByRepositoryHint<
    T extends { repositoryId: string },
  >(refs: T[]): Promise<T[] | { error: MergeTargetResolution }> {
    if (!repositoryHint) return refs;
    const withNames = await Promise.all(
      refs.map(async (r) => ({
        ref: r,
        fullName: await fullNameForRepositoryId(r.repositoryId),
      })),
    );
    const matched = withNames.filter(
      (x) => x.fullName?.toLowerCase() === repositoryHint.toLowerCase(),
    );
    if (matched.length === 0) {
      return {
        error: {
          ok: false,
          reasonCode: "REPOSITORY_MISMATCH",
          reason: `PR demandée absente du dépôt nommé (${repositoryHint})`,
        },
      };
    }
    return matched.map((x) => x.ref);
  }

  if (explicitAttempt) {
    const ref = (
      await db
        .select()
        .from(documentPublicationRefs)
        .where(
          and(
            eq(documentPublicationRefs.effectAttemptId, explicitAttempt),
            eq(documentPublicationRefs.projectId, input.projectId),
            eq(documentPublicationRefs.pilotId, input.pilotId),
          ),
        )
        .limit(1)
    )[0];
    if (!ref || ref.prNumber == null) {
      return {
        ok: false,
        reasonCode: "PUBLICATION_NOT_FOUND",
        reason: "Publication documentaire liée introuvable ou sans PR",
      };
    }
    if (requestedPr != null && ref.prNumber !== requestedPr) {
      return {
        ok: false,
        reasonCode: "PR_MISMATCH",
        reason: `PR #${requestedPr} demandée ≠ publication liée (#${ref.prNumber})`,
      };
    }
    const pub = (
      await db
        .select()
        .from(effectAttempts)
        .where(
          and(
            eq(effectAttempts.id, explicitAttempt),
            eq(effectAttempts.kind, "GIT_PUBLICATION"),
            eq(effectAttempts.status, "COMPLETED"),
          ),
        )
        .limit(1)
    )[0];
    if (!pub) {
      return {
        ok: false,
        reasonCode: "PUBLICATION_NOT_COMPLETED",
        reason: "Publication documentaire non COMPLETED",
      };
    }
    const attemptFullName = await fullNameForRepositoryId(ref.repositoryId);
    if (
      repositoryHint &&
      attemptFullName?.toLowerCase() !== repositoryHint.toLowerCase()
    ) {
      return {
        ok: false,
        reasonCode: "REPOSITORY_MISMATCH",
        reason: `Publication liée au dépôt ${attemptFullName ?? "?"} ≠ dépôt nommé (${repositoryHint})`,
      };
    }
    return {
      ok: true,
      publicationAttemptId: explicitAttempt,
      prNumber: ref.prNumber,
      repositoryId: ref.repositoryId,
      repositoryFullName: attemptFullName,
      source: "explicit_attempt",
    };
  }

  if (requestedPr != null) {
    let refs = await db
      .select()
      .from(documentPublicationRefs)
      .where(
        and(
          eq(documentPublicationRefs.projectId, input.projectId),
          eq(documentPublicationRefs.pilotId, input.pilotId),
          eq(documentPublicationRefs.prNumber, requestedPr),
        ),
      )
      .orderBy(desc(documentPublicationRefs.updatedAt))
      .limit(8);

    if (refs.length === 0) {
      return {
        ok: false,
        reasonCode: "PR_NOT_FOUND",
        reason: `PR #${requestedPr} absente des publications documentaires Studio du projet`,
      };
    }

    const filtered = await filterRefsByRepositoryHint(refs);
    if ("error" in filtered) return filtered.error;
    refs = filtered;

    if (refs.length > 1) {
      const distinctRepos = new Set(refs.map((r) => r.repositoryId));
      if (distinctRepos.size > 1 && !repositoryHint) {
        return {
          ok: false,
          reasonCode: "AMBIGUOUS_REPOSITORY",
          reason: `PR #${requestedPr} présente dans plusieurs dépôts — nommer le dépôt exact`,
        };
      }
      const open = refs.filter((r) => r.status === "PR_OPEN");
      if (open.length !== 1) {
        return {
          ok: false,
          reasonCode: "AMBIGUOUS_TARGET",
          reason: `Plusieurs publications pour PR #${requestedPr} — préciser la tentative`,
        };
      }
      refs = [open[0]!];
    }
    const ref = refs[0]!;
    if (!ref.effectAttemptId) {
      return {
        ok: false,
        reasonCode: "PUBLICATION_NOT_FOUND",
        reason: `PR #${requestedPr} sans tentative de publication liée`,
      };
    }
    const pub = (
      await db
        .select()
        .from(effectAttempts)
        .where(
          and(
            eq(effectAttempts.id, ref.effectAttemptId),
            eq(effectAttempts.kind, "GIT_PUBLICATION"),
            eq(effectAttempts.projectId, input.projectId),
            eq(effectAttempts.pilotId, input.pilotId),
            eq(effectAttempts.status, "COMPLETED"),
          ),
        )
        .limit(1)
    )[0];
    if (!pub) {
      return {
        ok: false,
        reasonCode: "PUBLICATION_NOT_COMPLETED",
        reason: `PR #${requestedPr} sans publication documentaire COMPLETED`,
      };
    }
    return {
      ok: true,
      publicationAttemptId: ref.effectAttemptId,
      prNumber: requestedPr,
      repositoryId: ref.repositoryId,
      repositoryFullName: await fullNameForRepositoryId(ref.repositoryId),
      source: "explicit_pr",
    };
  }

  // No explicit PR — only unique mission / unique open documentary PR.
  const turnKey = input.clientTurnKey?.trim() || null;
  if (turnKey) {
    const missionPubKey = `pub:mission:${turnKey}`;
    const missionPub = (
      await db
        .select()
        .from(effectAttempts)
        .where(
          and(
            eq(effectAttempts.projectId, input.projectId),
            eq(effectAttempts.pilotId, input.pilotId),
            eq(effectAttempts.kind, "GIT_PUBLICATION"),
            eq(effectAttempts.status, "COMPLETED"),
            eq(effectAttempts.correlationKey, missionPubKey),
          ),
        )
        .limit(1)
    )[0];
    if (missionPub) {
      const ref = (
        await db
          .select()
          .from(documentPublicationRefs)
          .where(
            and(
              eq(documentPublicationRefs.effectAttemptId, missionPub.id),
              eq(documentPublicationRefs.projectId, input.projectId),
            ),
          )
          .limit(1)
      )[0];
      if (ref?.prNumber != null) {
        const missionFullName = await fullNameForRepositoryId(ref.repositoryId);
        if (
          repositoryHint &&
          missionFullName?.toLowerCase() !== repositoryHint.toLowerCase()
        ) {
          return {
            ok: false,
            reasonCode: "REPOSITORY_MISMATCH",
            reason: `Mission liée au dépôt ${missionFullName ?? "?"} ≠ dépôt nommé (${repositoryHint})`,
          };
        }
        return {
          ok: true,
          publicationAttemptId: missionPub.id,
          prNumber: ref.prNumber,
          repositoryId: ref.repositoryId,
          repositoryFullName: missionFullName,
          source: "unique_mission",
        };
      }
    }
  }

  let openRefs = await db
    .select()
    .from(documentPublicationRefs)
    .where(
      and(
        eq(documentPublicationRefs.projectId, input.projectId),
        eq(documentPublicationRefs.pilotId, input.pilotId),
        eq(documentPublicationRefs.status, "PR_OPEN"),
      ),
    )
    .orderBy(desc(documentPublicationRefs.updatedAt))
    .limit(5);

  const openFiltered = await filterRefsByRepositoryHint(openRefs);
  if ("error" in openFiltered) return openFiltered.error;
  openRefs = openFiltered;

  if (openRefs.length === 1 && openRefs[0]?.effectAttemptId && openRefs[0].prNumber != null) {
    const pub = (
      await db
        .select()
        .from(effectAttempts)
        .where(
          and(
            eq(effectAttempts.id, openRefs[0].effectAttemptId),
            eq(effectAttempts.status, "COMPLETED"),
          ),
        )
        .limit(1)
    )[0];
    if (pub) {
      return {
        ok: true,
        publicationAttemptId: openRefs[0].effectAttemptId,
        prNumber: openRefs[0].prNumber,
        repositoryId: openRefs[0].repositoryId,
        repositoryFullName: await fullNameForRepositoryId(openRefs[0].repositoryId),
        source: "unique_open_pr",
      };
    }
  }

  if (openRefs.length > 1) {
    return {
      ok: false,
      reasonCode: "AMBIGUOUS_TARGET",
      reason: "Plusieurs PR documentaires ouvertes — préciser le numéro de PR",
    };
  }

  return {
    ok: false,
    reasonCode: "TARGET_UNRESOLVED",
    reason: "Cible de merge non déterminable — préciser la PR documentaire",
  };
}

/**
 * Admit an explicit USER merge mandate for a documentary Studio publication PR.
 * Publication ≠ merge: a publish verb does not admit this path.
 */
export async function admitConversationalMergeMandate(input: {
  pilotId: string;
  projectId: string;
  userMessageId: string;
  userStatement: string;
  clientTurnKey?: string | null;
  publicationAttemptId?: string | null;
  requestedPrNumber?: number | null;
  repositoryFullNameHint?: string | null;
  /**
   * Must come from durable Nora semantic qualification — never hardcoded true from lexical alone.
   * Lexical positive-verb lists are NOT required once qualification is durable (E08-S02).
   */
  wantsMergeFromQual: boolean;
  /** From durable qualification — OPEN/UNVERIFIABLE blocks immediate effect (E08-S01). */
  conditionStatus?: "NONE" | "OPEN" | "SATISFIED" | "UNVERIFIABLE" | null;
  conditionText?: string | null;
  autoDispatch?: boolean;
}): Promise<ConversationalMergeMandateOutcome> {
  const statement = input.userStatement.trim().slice(0, 500);
  if (!input.userMessageId?.trim() || !statement) {
    return emptyOutcome({ reasonCode: "MISSING_USER_ACT", reason: "Acte USER durable requis" });
  }

  // Structured condition from Nora. A declared SATISFIED is not a proof.
  const conditionStatus = input.conditionStatus ?? null;
  if (conditionStatus === "OPEN" || conditionStatus === "UNVERIFIABLE") {
    return emptyOutcome({
      attempted: true,
      reasonCode: "CONDITION_OPEN",
      reason:
        input.conditionText?.trim() ||
        "Condition de merge ouverte ou non vérifiable — aucun effet immédiat",
    });
  }
  // SATISFIED in qualification alone is never enough — no invented satisfaction proof.
  if (conditionStatus === "SATISFIED") {
    return emptyOutcome({
      attempted: true,
      reasonCode: "CONDITION_UNPROVEN",
      reason:
        "Condition déclarée satisfaite sans preuve applicable — aucun effet (pas d'invention de preuve)",
    });
  }

  const provenance = await assertPersistedUserPublicationAct({
    pilotId: input.pilotId,
    projectId: input.projectId,
    userMessageId: input.userMessageId,
    userStatement: statement,
    clientTurnKey: input.clientTurnKey ?? null,
  });
  if (!provenance.ok) {
    return emptyOutcome({ reasonCode: provenance.reasonCode, reason: provenance.reason });
  }

  // E08-S02 — durable qualification owns métier routing; lexical verb lists are not required.
  if (!input.wantsMergeFromQual) {
    return emptyOutcome({
      attempted: true,
      reasonCode: "NO_MERGE_QUAL",
      reason: "Qualification durable sans intention merge explicite",
    });
  }

  // P0-M02 — resolve exact documentary target; never "latest COMPLETED" for a named PR.
  const target = await resolveDocumentaryMergeTarget({
    pilotId: input.pilotId,
    projectId: input.projectId,
    userStatement: statement,
    publicationAttemptId: input.publicationAttemptId ?? null,
    requestedPrNumber: input.requestedPrNumber ?? null,
    repositoryFullNameHint: input.repositoryFullNameHint ?? null,
    clientTurnKey: input.clientTurnKey ?? null,
  });
  if (!target.ok) {
    return emptyOutcome({
      attempted: true,
      reasonCode: target.reasonCode,
      reason: target.reason,
    });
  }

  const publicationAttemptId = target.publicationAttemptId;
  const correlationKey = input.clientTurnKey?.trim()
    ? `${NORA_MISSION_MERGE_PREFIX}${input.clientTurnKey.trim()}`
    : `merge:conv:${publicationAttemptId}:pr:${target.prNumber}`;

  try {
    const prepared = await prepareMerge({
      pilotId: input.pilotId,
      projectId: input.projectId,
      publicationAttemptId,
      correlationKey,
    });

    // Prepared plan must match requested PR (defense in depth).
    const planPr = prepared.plan?.prNumber;
    if (planPr != null && planPr !== target.prNumber) {
      return emptyOutcome({
        attempted: true,
        attemptId: prepared.attemptId,
        reasonCode: "PLAN_PR_MISMATCH",
        reason: `Plan D7 PR #${planPr} ≠ PR demandée #${target.prNumber}`,
      });
    }

    if (prepared.status === "AUTHORIZED" || prepared.status === "DISPATCHED" || prepared.status === "COMPLETED") {
      return {
        attempted: true,
        admitted: true,
        authorized: true,
        humanDecisionCreated: true,
        decisionId: null,
        attemptId: prepared.attemptId,
        publicationAttemptId,
        resolvedPrNumber: target.prNumber,
        reasonCode: "ALREADY_AUTHORIZED",
      };
    }
    if (prepared.status !== "PREPARED") {
      return emptyOutcome({
        attempted: true,
        attemptId: prepared.attemptId,
        reasonCode: "CONFLICT",
        reason: `Statut merge incompatible: ${prepared.status}`,
      });
    }

    // P0-M03 — authorize with conversational provenance bound to plan/target.
    const auth = await authorizeMerge({
      pilotId: input.pilotId,
      projectId: input.projectId,
      attemptId: prepared.attemptId,
      statement,
      conversationalProvenance: {
        userMessageId: input.userMessageId,
        conversationId: provenance.conversationId,
        clientTurnKey: input.clientTurnKey ?? null,
        contentFingerprint: provenance.contentFingerprint,
        requestedPrNumber: target.prNumber,
        publicationAttemptId,
        repositoryId: target.repositoryId,
        expectedHeadSha: prepared.plan.expectedHeadSha,
        expectedBaseSha: prepared.plan.expectedBaseSha,
        planFingerprint: prepared.fingerprint,
        resolutionSource: target.source,
      },
    });

    emitObs({
      event_name: "d6.conversational_merge_mandate",
      component: "d6.conversation_merge_authority",
      outcome: "SUCCESS",
      meta: {
        attempt_id: prepared.attemptId,
        decision_id: auth.decisionId,
        user_message_id: input.userMessageId,
        publication_attempt_id: publicationAttemptId,
        pr_number: target.prNumber,
        resolution_source: target.source,
      },
    });

    let dispatched = false;
    let dispatchStatus: string | undefined;
    if (input.autoDispatch !== false && auth.status === "AUTHORIZED") {
      try {
        const dispatchedResult = await dispatchMerge({
          pilotId: input.pilotId,
          projectId: input.projectId,
          attemptId: prepared.attemptId,
        });
        dispatched = true;
        dispatchStatus = dispatchedResult.status;
      } catch (e) {
        const code = e instanceof StudioError ? e.code : "DISPATCH_FAILED";
        return {
          attempted: true,
          admitted: true,
          authorized: true,
          humanDecisionCreated: Boolean(auth.decisionId),
          decisionId: auth.decisionId ?? null,
          attemptId: prepared.attemptId,
          publicationAttemptId,
          resolvedPrNumber: target.prNumber,
          reasonCode: code,
          reason: e instanceof StudioError ? e.message : "dispatchMerge échoué",
        };
      }
    }

    return {
      attempted: true,
      admitted: true,
      authorized: true,
      humanDecisionCreated: Boolean(auth.decisionId),
      decisionId: auth.decisionId ?? null,
      attemptId: prepared.attemptId,
      publicationAttemptId,
      resolvedPrNumber: target.prNumber,
      dispatched,
      dispatchStatus,
    };
  } catch (e) {
    const code = e instanceof StudioError ? e.code : "MERGE_ADMIT_FAILED";
    const message = e instanceof StudioError ? e.message : "admit merge échoué";
    emitObs({
      event_name: "d6.conversational_merge_mandate",
      component: "d6.conversation_merge_authority",
      outcome: "FAILED",
      error_category: code,
      meta: { user_message_id: input.userMessageId },
    });
    return emptyOutcome({ attempted: true, reasonCode: code, reason: message });
  }
}
