import { and, asc, eq, inArray, sql } from "drizzle-orm";
import { db } from "@/db/client";
import {
  businessCommands,
  conversationTurnCommands,
  conversations,
  createProjectCommands,
  preparations,
  documentRevisions,
  documents,
  effectAttempts,
  humanDecisions,
  technicalContracts,
  knowledgeAcquis,
  knowledgeOpenPoints,
  messages,
} from "@/db/schema";
// db still used by getConversationId / listMessages
import { newId } from "@/lib/ids";
import { runNoraCognitiveTurn } from "./run-nora-cognitive-turn";
import {
  getCognitiveWork,
  markCognitiveUsageReconciliation,
  usageReconciliationFlags,
  type CognitiveResources,
} from "./cognitive-work";
import { parseStructuredDossierComposerAttachment } from "./dossier-composer-attachment";
import {
  capitalizeResolvedRealization,
  continuityContextSnippets,
  continuityConductorObservation,
  continuityMutationHook,
  realizationSelectionBinding,
  resolveRealizationContinuityContext,
  type RealizationContinuityContext,
} from "./realization-continuity-context";
import {
  applyPreparationProjection,
  getPreparationContext,
  openOrCreatePreparation,
} from "@/domains/preparation/service";
import { ownedCognitiveIdentitySnippets } from "@/domains/preparation/cognitive-identity-context";
import { applyFirstPreparationTitle } from "@/domains/preparation/space-naming";
import {
  maybeCapitalizeFromExchange,
  reconstituteConfirmedD4Effects,
  selectRelevantKnowledgeContext,
} from "@/domains/knowledge/service";
import {
  dependentSelectionRestricted,
  attemptIdsIntroducedByStoredTurn,
  loadConversationTurnSnapshots,
  preloadTurnRealizationReads,
  maskDependentTurn,
  mergeMobilizedAttemptIds,
  redactRestrictedText,
  scrubRestrictedValue,
  WITHHELD_DERIVED_RESPONSE,
  withheldAssistantMessageIds,
  withheldDerivedStatements,
} from "@/domains/knowledge/derived-consultation";
import { runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";
import { measurePrepPhase, runWithPrepPhaseCorrelation } from "./prep-phase-obs";
import {
  formatDocumentContextSnippet,
  getDocumentRevision,
  listAvailableRevisionIdentities,
  listDocuments,
} from "@/domains/document/service";
import {
  admitDocumentCommand,
  canonicalizeDocumentProposal,
  confrontProposalWithFence,
  contentSha256,
  resolveAssistantProposal,
  sealAndApplyDocumentCommand,
  type DocumentProposalExact,
} from "@/domains/conversation/document-command";
import {
  DOC_CONSERVE_PROPOSAL,
  buildConserveOnlyQualification,
  isExplicitConserveOnlyOwnerTurn,
  isConserveProposalTransmit,
  isHistoricalSourceChoiceTransmit,
  loadHistoricalSourceAuthorization,
  assertHistoricalAuthBoundToCandidate,
  loadPendingDocumentCandidate,
  markPendingCandidateConsumed,
  pendingCandidateSummary,
  stashHistoricalSourceAuthorization,
  stashPendingDocumentCandidate,
  type HistoricalSourceAuthorization,
  type PendingDocumentCandidate,
} from "@/domains/conversation/document-candidate";
import {
  buildCognitivePolicy,
  selectRecentMessagesForContext,
} from "@/domains/conversation/cognitive-policy";
import {
  bindTurnGenerationId,
  commitTurnTerminal,
  findUnresolvedSiblingTurns,
  markTurnUnknown,
  requireTurnOwnership,
  readCanonicalBilanAdmission,
  reserveTurnCommand,
  stashTurnQualification,
  touchTurnLease,
  turnRaceHooks,
} from "./turn-command";
import { emitObs, newRequestId } from "@/lib/observability";
import { StudioError } from "@/lib/http-errors";
import {
  applyConversationalAuthority,
  conversationalCommandKey,
  reconstituteConversationalAuthority,
  type ConversationalAuthorityOutcome,
} from "@/domains/pilotage/conversation-authority";
import { buildNoraPilotageContext } from "@/domains/pilotage/nora-context";
import { assertPilotTurnNotBlockedByQualification } from "@/domains/pilotage/initial-qualification";
import {
  isTechnicalMissionAssistantContent,
  pilotageEffectActivityFacts,
} from "@/domains/conversation/pilotage-effect-restitution";
import { knowledgeEffectActivityFacts } from "@/domains/conversation/knowledge-effect-restitution";
import { ownerSubjectTitleForIntent } from "@/domains/knowledge/service";
import {
  ambiguousPilotageEffectRecord,
  crossCapOutcomeFromCapitalisations,
  dependencyBlockedPilotageEffectRecord,
  dependencyPreconditionBlockReason,
  intentIdsFromPilotageBindings,
  ownershipLostPilotageEffectRecord,
  pickPrimaryPilotageEffect,
  pilotageEffectFromAuthority,
  unknownPilotageEffectRecord,
  knowledgeEffectFromCapitalisation,
  knowledgeEffectNotExecuted,
  type TurnPilotageEffect,
  type TurnKnowledgeEffect,
} from "@/domains/conversation/pilotage-effect-aggregate";
import {
  extractContractualDocumentProposal,
  resolveHistoricalConfirmation,
  resolveReviseTarget,
  stripContractualDocumentFences,
  type DocumentEffectSummary,
  type DocumentProposalExtract,
} from "./document-act";
import {
  admittedIntentByCapability,
  deriveThreadTurnKind,
  documentaryMaterializeIntents,
  refuseUnestablishedHumanActs,
  documentProposalIsolationReason,
  effectIntents,
  extractKnowledgeProposals,
  structuredEffectCondition,
  summarizeKnowledgeProposals,
  extractKnowledgeSelectionHints,
  listPilotageEffectBindings,
  projectStudioEffects,
  unavailableQualification,
  type NoraTurnQualification,
} from "./semantic-qualification";
import { loadLatestMissionsByIntentKey } from "./intent-conduction";
import {
  integratedEffectFamily,
  listIntegratedEffectIntents,
  orderIntegratedEffectIntents,
  partitionWaveByFamily,
  planIntegratedEffectWave,
  rewriteConfirmedAcquisRefs,
  rewriteKnowledgeProposalLocalRefs,
  unresolvedAcquisRefBlockReason,
  unresolvedLocalSubjectRefBlockReason,
} from "./qualified-effect-conduction";
import {
  buildTurnCorrelationKeys,
  evaluateS05SiblingPolicy,
  parseSiblingResultEvidence,
  type S05SiblingEvidence,
} from "./s05-pending-policy";
import type { ThreadTurnKind } from "@/domains/pilotage/thread-recovery";
import {
  applicativeFactsForNora,
  pilotFacingApplicativeFacts,
  ownerRestitutionStance,
  cognitiveContinueFromFacts,
  isPublicationPathClarificationResume,
  missionCorrelationKeys,
  gitNativePlanMatchesQualification,
  listGitNativePublicationAttemptsForTurn,
  preparePublicationForMission,
  publicationPreparedFromExistingAttempt,
  publicationRefsFromClarifyingMission,
  recoverAuthorizedNoraMissions,
  resolvePublicationPathAfterClarification,
  type MissionProjection,
} from "./mission-continuity";
import { admitConversationalPublicationMandate } from "./conversation-publication-authority";
import { admitConversationalMergeMandate } from "./conversation-merge-authority";
import {
  type PublicationEffectView,
} from "./publication-effect-restitution";
import {
  buildPublicationEffectViewFromAttempt,
  formatPublicationOwnerFactsSnippets,
  loadLatestCompletedPublicationSnippet,
} from "./publication-effect-view";
import { listProjectPublications } from "@/domains/integrations/publication-projection-service";
import {
  confirmPublicationDocumentWithD4,
  resolvePublicationDocumentTarget,
} from "./publication-document-target";
import {
  advanceMissionAfterProjectCreated,
  buildD2AwaitingStep,
  buildD2OwnerActBinding,
  buildPendingDocumentStep,
  emptyMission,
  loadPriorMissionProjection,
  mergeMissionSteps,
  recoverPendingMissionContinuation,
} from "./intent-conduction";
import { draftProjectionFromQualification } from "@/domains/preparation/projection";
import { readStampedActivityClock } from "./activity-projection";
import {
  applyPersistedContractProvenance,
  attachProducedContractReferences,
  buildTurnProjection,
  choicesAfterContractResult,
  extractTurnProjectionFromResultJson,
  interruptionActivityNotice,
  bilanEffectLabel,
  storedBilanEffect,
  type TurnProjection,
} from "./turn-projection";

function humanActRefusalText(code: string): string {
  switch (code) {
    case "HUMAN_ACT_REQUIRED":
      return "La qualification de cet acte est absente. Aucune décision n'a été enregistrée.";
    case "HUMAN_ACT_POSTURE":
    case "HUMAN_ACT_NOT_ESTABLISHED":
      return "Cet acte n'est pas établi. Aucune décision n'a été enregistrée.";
    case "HUMAN_ACT_AMBIGUOUS":
      return "Plusieurs lectures restent possibles. Aucune décision n'a été enregistrée.";
    case "HUMAN_ACT_CONDITIONAL":
      return "Le choix reste conditionnel. Aucune décision inconditionnelle n'a été enregistrée.";
    case "HUMAN_ACT_REJECTION":
      return "Ce refus n'a pas été converti en validation. Aucune décision inverse n'a été enregistrée.";
    case "HUMAN_ACT_REFERENT_STALE":
      return "La version désignée n'est plus en vigueur. Aucune décision n'a été enregistrée.";
    case "HUMAN_ACT_OPERATION":
      return "Cette opération n'est pas un acte humain admissible. Aucun effet n'a été enregistré.";
    default:
      if (code.startsWith("HUMAN_ACT_REFERENT")) {
        return "La cible désignée n'est pas utilisable. Aucune décision n'a été enregistrée.";
      }
      return "La qualification structurée ne permet pas cet effet. Aucune décision n'a été enregistrée.";
  }
}

/**
 * S05 R-01 — gather owner-side evidence for one unresolved sibling.
 * true = correlated owner row found; false = applicable owners probed empty;
 * null = incomplete / errored / identity insufficient.
 * Never derives absence of effect from resultJson alone.
 */
export async function probeSiblingOwnerEffects(input: {
  pilotId: string;
  preparationId: string;
  projectId: string | null;
  sibling: {
    commandId: string;
    clientTurnKey: string;
    userMessageId: string | null;
    operationId: string | null;
    bindingCorrelationKeys: string[];
  };
}): Promise<boolean | null> {
  const { sibling } = input;
  const missionKeys = missionCorrelationKeys(sibling.clientTurnKey);
  const corrKeys = [
    ...new Set(
      [
        ...sibling.bindingCorrelationKeys,
        missionKeys.document,
        missionKeys.publication,
        sibling.clientTurnKey.trim() || null,
      ].filter((k): k is string => Boolean(k && k.trim())),
    ),
  ];

  try {
    // DEV/E2E seam only — never set in RECETTE/STABLE; forces conservative null.
    if (process.env.STUDIO_S05_PROBE_FORCE_ERROR === "1") {
      throw new Error("STUDIO_S05_PROBE_FORCE_ERROR");
    }

    if (corrKeys.length > 0) {
      const docs = await db
        .select({ id: documents.id })
        .from(documents)
        .where(
          and(
            eq(documents.preparationId, input.preparationId),
            eq(documents.ownerPilotId, input.pilotId),
            inArray(documents.creationCorrelationKey, corrKeys),
          ),
        )
        .limit(1);
      if (docs.length > 0) return true;

      const revs = await db
        .select({ id: documentRevisions.id })
        .from(documentRevisions)
        .innerJoin(documents, eq(documentRevisions.documentId, documents.id))
        .where(
          and(
            eq(documents.preparationId, input.preparationId),
            eq(documents.ownerPilotId, input.pilotId),
            inArray(documentRevisions.correlationKey, corrKeys),
          ),
        )
        .limit(1);
      if (revs.length > 0) return true;
    }

    const cmdNeedle = sibling.commandId;
    const provenanceHits = await db
      .select({ id: documentRevisions.id })
      .from(documentRevisions)
      .innerJoin(documents, eq(documentRevisions.documentId, documents.id))
      .where(
        and(
          eq(documents.preparationId, input.preparationId),
          eq(documents.ownerPilotId, input.pilotId),
          sql`${documentRevisions.provenanceJson} like ${"%" + cmdNeedle + "%"}`,
        ),
      )
      .limit(1);
    if (provenanceHits.length > 0) return true;

    const d2 = await db
      .select({ id: createProjectCommands.id })
      .from(createProjectCommands)
      .where(
        and(
          eq(createProjectCommands.pilotId, input.pilotId),
          eq(createProjectCommands.preparationId, input.preparationId),
          eq(createProjectCommands.idempotencyKey, sibling.clientTurnKey),
        ),
      )
      .limit(1);
    if (d2.length > 0) return true;

    if (input.projectId) {
      const bizKey = conversationalCommandKey(sibling.clientTurnKey);
      const bizByKey = await db
        .select({ id: businessCommands.id })
        .from(businessCommands)
        .where(
          and(
            eq(businessCommands.projectId, input.projectId),
            eq(businessCommands.actorPilotId, input.pilotId),
            eq(businessCommands.clientCommandKey, bizKey),
          ),
        )
        .limit(1);
      if (bizByKey.length > 0) return true;

      if (sibling.userMessageId) {
        const bizByMsg = await db
          .select({ id: businessCommands.id })
          .from(businessCommands)
          .where(
            and(
              eq(businessCommands.projectId, input.projectId),
              eq(businessCommands.actorPilotId, input.pilotId),
              eq(businessCommands.sourceKind, "USER_MESSAGE"),
              eq(businessCommands.sourceRef, sibling.userMessageId),
            ),
          )
          .limit(1);
        if (bizByMsg.length > 0) return true;

        const hd = await db
          .select({ id: humanDecisions.id })
          .from(humanDecisions)
          .where(
            and(
              eq(humanDecisions.projectId, input.projectId),
              eq(humanDecisions.pilotId, input.pilotId),
              eq(humanDecisions.sourceRef, sibling.userMessageId),
            ),
          )
          .limit(1);
        if (hd.length > 0) return true;
      }

      const eaKeys = [
        ...new Set(
          [missionKeys.publication, ...sibling.bindingCorrelationKeys].filter(
            (k): k is string => Boolean(k && k.trim()),
          ),
        ),
      ];
      if (eaKeys.length > 0) {
        const ea = await db
          .select({ id: effectAttempts.id })
          .from(effectAttempts)
          .where(
            and(
              eq(effectAttempts.pilotId, input.pilotId),
              eq(effectAttempts.projectId, input.projectId),
              inArray(effectAttempts.correlationKey, eaKeys),
            ),
          )
          .limit(1);
        if (ea.length > 0) return true;
      }
    }

    // D4 knowledge — use provenance keys actually written by maybeCapitalizeFromExchange:
    // { sourceKind: "message", sourceId: userMessageId, generationId }.
    // commandId is NOT written into knowledge provenance; LIKE(commandId) is not exhaustive.
    // knowledge_subjects has no turn provenance — never attribute by title/createdAt/prep alone.
    const msgId = sibling.userMessageId?.trim() || null;
    let generationId: string | null = null;
    const turnMeta = (
      await db
        .select({ generationId: conversationTurnCommands.generationId })
        .from(conversationTurnCommands)
        .where(eq(conversationTurnCommands.id, sibling.commandId))
        .limit(1)
    )[0];
    generationId = turnMeta?.generationId?.trim() || null;

    if (!msgId && !generationId) {
      // Knowledge negative proof requires durable message/generation identity.
      return null;
    }

    const acquisProv = generationId
      ? sql`(
          ${knowledgeAcquis.provenanceJson}::jsonb->>'generationId' = ${generationId}
          or (
            coalesce(${knowledgeAcquis.provenanceJson}::jsonb->>'generationId', '') = ''
            and ${msgId}::text is not null
            and ${knowledgeAcquis.provenanceJson}::jsonb->>'sourceKind' = 'message'
            and ${knowledgeAcquis.provenanceJson}::jsonb->>'sourceId' = ${msgId}
          )
        )`
      : sql`(
          ${knowledgeAcquis.provenanceJson}::jsonb->>'sourceKind' = 'message'
          and ${knowledgeAcquis.provenanceJson}::jsonb->>'sourceId' = ${msgId}
        )`;
    const openProv = generationId
      ? sql`(
          ${knowledgeOpenPoints.provenanceJson}::jsonb->>'generationId' = ${generationId}
          or (
            coalesce(${knowledgeOpenPoints.provenanceJson}::jsonb->>'generationId', '') = ''
            and ${msgId}::text is not null
            and ${knowledgeOpenPoints.provenanceJson}::jsonb->>'sourceKind' = 'message'
            and ${knowledgeOpenPoints.provenanceJson}::jsonb->>'sourceId' = ${msgId}
          )
        )`
      : sql`(
          ${knowledgeOpenPoints.provenanceJson}::jsonb->>'sourceKind' = 'message'
          and ${knowledgeOpenPoints.provenanceJson}::jsonb->>'sourceId' = ${msgId}
        )`;

    const acquisHit = await db
      .select({ id: knowledgeAcquis.id })
      .from(knowledgeAcquis)
      .where(
        and(
          eq(knowledgeAcquis.preparationId, input.preparationId),
          eq(knowledgeAcquis.ownerPilotId, input.pilotId),
          acquisProv,
        ),
      )
      .limit(1);
    if (acquisHit.length > 0) return true;

    const openHit = await db
      .select({ id: knowledgeOpenPoints.id })
      .from(knowledgeOpenPoints)
      .where(
        and(
          eq(knowledgeOpenPoints.preparationId, input.preparationId),
          eq(knowledgeOpenPoints.ownerPilotId, input.pilotId),
          openProv,
        ),
      )
      .limit(1);
    if (openHit.length > 0) return true;

    // Historical / non-canonical formats: positive-only commandId needle (never sole negative proof).
    if (cmdNeedle) {
      const acquisLegacy = await db
        .select({ id: knowledgeAcquis.id })
        .from(knowledgeAcquis)
        .where(
          and(
            eq(knowledgeAcquis.preparationId, input.preparationId),
            eq(knowledgeAcquis.ownerPilotId, input.pilotId),
            sql`${knowledgeAcquis.provenanceJson} like ${"%" + cmdNeedle + "%"}`,
          ),
        )
        .limit(1);
      if (acquisLegacy.length > 0) return true;
      const openLegacy = await db
        .select({ id: knowledgeOpenPoints.id })
        .from(knowledgeOpenPoints)
        .where(
          and(
            eq(knowledgeOpenPoints.preparationId, input.preparationId),
            eq(knowledgeOpenPoints.ownerPilotId, input.pilotId),
            sql`${knowledgeOpenPoints.provenanceJson} like ${"%" + cmdNeedle + "%"}`,
          ),
        )
        .limit(1);
      if (openLegacy.length > 0) return true;
    }

    // Subjects: no command provenance on schema — do not invent attribution.
    // Negative false here means acquis/open_points probes completed empty with durable
    // message/generation identity. Subject-only writes remain unattributable; QUALIFIED
    // REQUEST_EFFECT knowledge paths stay blocked by classifySiblingEffectRisk via effectIntents.
    // UNAVAILABLE turns cannot produce extractKnowledgeProposals → knowledge write path closed.
    return false;
  } catch {
    return null;
  }
}

async function projectConversationMessages(
  pilotId: string,
  preparationId: string,
  options: { activityClocks: boolean },
) {
  // READ ≠ COMMAND: listing must not dispatch Git or mutate effects.
  const ctx = await getPreparationContext(pilotId, preparationId);
  if (!ctx.conversation) return [];
  const rows = await db
    .select()
    .from(messages)
    .where(eq(messages.conversationId, ctx.conversation.id))
    .orderBy(asc(messages.ordinal));
  const turns = await loadConversationTurnSnapshots(ctx.conversation.id);
  const turnByAssistant = new Map(
    turns
      .filter((turn) => turn.assistantMessageId)
      .map((turn) => [turn.assistantMessageId as string, turn]),
  );
  let messageCloses = new Map<string, string>();
  if (options.activityClocks && turnByAssistant.size > 0) {
    try {
      for (const turn of turnByAssistant.values()) {
        const clock = readStampedActivityClock(turn.resultJson);
        if (clock.closedAt) messageCloses.set(turn.id, clock.closedAt);
      }
    } catch {
      messageCloses = new Map();
    }
  }
  // E07 — project technical mission dumps as métier text (no DB rewrite).
  const hidden = await withheldDerivedStatements(pilotId, preparationId);
  const masked = await withheldAssistantMessageIds(pilotId, ctx.conversation.id);
  return rows.map((m) => {
    const turn = turnByAssistant.get(m.id);
    const activity = {
      turnCommandId: turn?.id ?? null,
      activityStartedAt: turn ? turn.createdAt.toISOString() : null,
      activityClosedAt:
        turn && ["COMPLETE", "FAILED", "INTERRUPTED", "CANCELLED", "UNKNOWN"].includes(turn.status)
          ? messageCloses.get(turn.id) ??
            readStampedActivityClock(turn.resultJson).closedAt ??
            turn.updatedAt.toISOString()
          : null,
      turnStatus: turn?.status ?? null,
    };
    if (masked.has(m.id)) {
      return {
        ...m,
        content: "",
        withheld: true as const,
        systemNotice: WITHHELD_DERIVED_RESPONSE,
        ...activity,
      };
    }
    if (
      m.role === "assistant" &&
      !m.content.trim() &&
      (m.status === "INTERRUPTED" || m.status === "UNKNOWN" || m.status === "FAILED")
    ) {
      return {
        ...m,
        content: "",
        systemNotice: (() => {
          try {
            const parsed = turn?.resultJson
              ? (JSON.parse(turn.resultJson) as { activityNotice?: unknown })
              : null;
            if (typeof parsed?.activityNotice === "string" && parsed.activityNotice.trim()) {
              return parsed.activityNotice;
            }
          } catch {
            /* keep the honest fallback */
          }
          return m.status === "INTERRUPTED"
            ? "La réponse de Nora a été interrompue. Vous pouvez reprendre votre échange."
            : "Nora n'a pas pu produire de réponse utilisable. Vous pouvez reprendre votre échange.";
        })(),
        ...activity,
      };
    }
    if (m.role === "assistant" && isTechnicalMissionAssistantContent(m.content, m.generationId)) {
      return {
        ...m,
        content: "",
        systemNotice:
          "Cette entrée est un suivi de mission. Ce n'est pas une réponse de Nora.",
        ...activity,
      };
    }
    return {
      ...m,
      content: redactRestrictedText(m.content, hidden),
      ...activity,
    };
  });
}

/** Display projection: messages, restriction masking and activity clocks. */
export async function listMessages(pilotId: string, preparationId: string) {
  const projected = await projectConversationMessages(pilotId, preparationId, { activityClocks: true });
  const { listSourcesForMessages } = await import("@/domains/imported-sources/service");
  const links = await listSourcesForMessages(projected.map((message) => message.id));
  const byMessage = new Map<string, typeof links>();
  for (const link of links) {
    const list = byMessage.get(link.messageId) ?? [];
    list.push(link);
    byMessage.set(link.messageId, list);
  }
  return projected.map((message) => ({
    ...message,
    importedSources: (byMessage.get(message.id) ?? []).map((link) => ({
      sourceId: link.sourceId,
      filename: link.filename,
      family: link.family,
      status: link.status,
      userStatusLabel: link.userStatusLabel,
    })),
  }));
}

/**
 * Messages eligible for the cognitive selection.
 * Historical restrictions still run on every turn: an old restricted source can mask
 * a recent reply. Redaction runs before selection because it changes token cost.
 * Activity clocks and display-only columns are not loaded.
 */
export async function listMessagesForCognitiveContext(pilotId: string, preparationId: string) {
  const ctx = await getPreparationContext(pilotId, preparationId);
  if (!ctx.conversation) return [];
  const rows = await db
    .select({
      id: messages.id,
      role: messages.role,
      content: messages.content,
      status: messages.status,
      ordinal: messages.ordinal,
      generationId: messages.generationId,
    })
    .from(messages)
    .where(eq(messages.conversationId, ctx.conversation.id))
    .orderBy(asc(messages.ordinal));
  const hidden = await withheldDerivedStatements(pilotId, preparationId);
  const masked = await withheldAssistantMessageIds(pilotId, ctx.conversation.id);
  const { listSourcesForMessages } = await import("@/domains/imported-sources/service");
  const { cognitiveMessageWithImportedSources } = await import("@/domains/imported-sources/turn-binding");
  const links = await listSourcesForMessages(rows.map((message) => message.id));
  const sourcesByMessage = new Map<string, typeof links>();
  for (const link of links) {
    const list = sourcesByMessage.get(link.messageId) ?? [];
    list.push(link);
    sourcesByMessage.set(link.messageId, list);
  }
  return rows.map((message) => {
    if (masked.has(message.id)) {
      return {
        ...message,
        content: "",
        withheld: true as const,
        systemNotice: WITHHELD_DERIVED_RESPONSE,
        activityClosedAt: null,
      };
    }
    if (
      message.role === "assistant" &&
      !message.content.trim() &&
      (message.status === "INTERRUPTED" || message.status === "UNKNOWN" || message.status === "FAILED")
    ) {
      return { ...message, content: "", activityClosedAt: null };
    }
    if (
      message.role === "assistant" &&
      isTechnicalMissionAssistantContent(message.content, message.generationId)
    ) {
      return { ...message, content: "", activityClosedAt: null };
    }
    const attached = (sourcesByMessage.get(message.id) ?? []).map((link) => ({
      filename: link.filename,
      family: link.family,
      userStatusLabel: link.userStatusLabel,
    }));
    return {
      ...message,
      content: cognitiveMessageWithImportedSources(
        redactRestrictedText(message.content, hidden),
        attached,
      ),
      activityClosedAt: null,
    };
  });
}

/**
 * Identity of a durable turn for the live activity follower.
 * Session, pilot, preparation and conversation stay in scope.
 * No business payload, no restitution, no external call, no write.
 */
export async function lookupTurnIdentityByClientKey(
  pilotId: string,
  preparationId: string,
  clientTurnKey: string,
): Promise<{ found: boolean; turnCommandId: string | null; status: string | null }> {
  const key = clientTurnKey.trim();
  const absent = { found: false as const, turnCommandId: null, status: null };
  if (!key) return absent;
  const preparation = (
    await db
      .select({ id: preparations.id })
      .from(preparations)
      .where(and(eq(preparations.id, preparationId), eq(preparations.ownerPilotId, pilotId)))
      .limit(1)
  )[0];
  if (!preparation) return absent;
  const conversation = (
    await db
      .select({ id: conversations.id })
      .from(conversations)
      .where(
        and(eq(conversations.preparationId, preparationId), eq(conversations.ownerPilotId, pilotId)),
      )
      .limit(1)
  )[0];
  if (!conversation) return absent;
  const row = (
    await db
      .select({
        id: conversationTurnCommands.id,
        status: conversationTurnCommands.status,
      })
      .from(conversationTurnCommands)
      .where(
        and(
          eq(conversationTurnCommands.conversationId, conversation.id),
          eq(conversationTurnCommands.ownerPilotId, pilotId),
          eq(conversationTurnCommands.clientTurnKey, key),
        ),
      )
      .limit(1)
  )[0];
  if (!row) return absent;
  return { found: true, turnCommandId: row.id, status: row.status };
}

/**
 * R05 — READ-ONLY durable turn lookup by clientTurnKey.
 * Never reserves, never calls Nora, never mutates. Used by cognitive recovery
 * so UI pending clear is grounded in server state (not a bare D7 404).
 * The live follower must use lookupTurnIdentityByClientKey instead: this
 * recovery also reconstitutes effects and current restitution rights.
 */
export async function lookupDurableTurnByClientKey(
  pilotId: string,
  preparationId: string,
  clientTurnKey: string,
): Promise<{
  found: boolean;
  turnCommandId: string | null;
  status: string | null;
  generationId: string | null;
  operationId: string | null;
  userMessageId: string | null;
  assistantMessageId: string | null;
  pilotageEffect: TurnResult["pilotageEffect"];
  pilotageEffects?: TurnPilotageEffect[];
  knowledgeEffects?: TurnKnowledgeEffect[];
  idempotentReplay: true;
  noraMode: "durable-lookup";
}> {
  const key = clientTurnKey.trim();
  const empty = {
    found: false as const,
    turnCommandId: null,
    status: null,
    generationId: null,
    operationId: null,
    userMessageId: null,
    assistantMessageId: null,
    pilotageEffect: null,
    pilotageEffects: undefined as TurnPilotageEffect[] | undefined,
    knowledgeEffects: undefined as TurnKnowledgeEffect[] | undefined,
    idempotentReplay: true as const,
    noraMode: "durable-lookup" as const,
  };
  if (!key) return empty;

  const ctx = await getPreparationContext(pilotId, preparationId);
  if (!ctx.conversation) return empty;

  const row = (
    await db
      .select({
        id: conversationTurnCommands.id,
        status: conversationTurnCommands.status,
        generationId: conversationTurnCommands.generationId,
        operationId: conversationTurnCommands.operationId,
        userMessageId: conversationTurnCommands.userMessageId,
        assistantMessageId: conversationTurnCommands.assistantMessageId,
        resultJson: conversationTurnCommands.resultJson,
        clientTurnKey: conversationTurnCommands.clientTurnKey,
      })
      .from(conversationTurnCommands)
      .where(
        and(
          eq(conversationTurnCommands.conversationId, ctx.conversation.id),
          eq(conversationTurnCommands.clientTurnKey, key),
        ),
      )
      .limit(1)
  )[0];

  if (!row) return empty;

  let fromJson: TurnResult["pilotageEffect"] = null;
  let fromJsonEffects: TurnResult["pilotageEffects"] = undefined;
  let fromJsonKnowledgeEffects: TurnResult["knowledgeEffects"] = undefined;
  let humanDecisionCreated = false;
  if (row.resultJson) {
    try {
      const parsed = JSON.parse(row.resultJson) as TurnResult;
      fromJson = parsed.pilotageEffect ?? null;
      fromJsonEffects = parsed.pilotageEffects;
      fromJsonKnowledgeEffects = Array.isArray(parsed.knowledgeEffects)
        ? parsed.knowledgeEffects
        : undefined;
      humanDecisionCreated = Boolean(parsed.humanDecisionCreated);
    } catch {
      /* ignore corrupt payload — status row still authoritative for D3 */
    }
  }

  const resolved = await resolvePilotageEffectForReplay({
    pilotId,
    projectId: ctx.project?.id,
    clientTurnKey: row.clientTurnKey,
    userMessageId: row.userMessageId,
    fromJson,
    fromJsonEffects,
    humanDecisionCreated,
    resultJson: row.resultJson,
    semanticIntentIds: extractDurablePilotageIntentIds({
      fromJsonEffects,
      resultJson: row.resultJson,
    }),
  });

  const knowledgeEffects = await recoverKnowledgeEffectsForReadPath({
    pilotId,
    preparationId,
    generationId: row.generationId,
    userMessageId: row.userMessageId,
    resultJson: row.resultJson,
    fromJsonEffects: fromJsonKnowledgeEffects,
  });

  const hidden = await withheldDerivedStatements(pilotId, preparationId);
  const restricted = await dependentSelectionRestricted(pilotId, row.resultJson);
  const projected = scrubRestrictedValue(
    {
      found: true,
      turnCommandId: row.id,
      status: row.status,
      generationId: row.generationId,
      operationId: row.operationId,
      userMessageId: row.userMessageId,
      assistantMessageId: row.assistantMessageId,
      pilotageEffect: resolved.pilotageEffect,
      pilotageEffects: resolved.pilotageEffects,
      knowledgeEffects,
      idempotentReplay: true as const,
      noraMode: "durable-lookup" as const,
    },
    hidden,
  );
  return restricted ? maskDependentTurn(projected) : projected;
}

/**
 * Ensemble 05 / M1 — reload projections from existing result_json (no new table).
 * READ ≠ COMMAND.
 */
export async function listTurnProjections(pilotId: string, preparationId: string) {
  const ctx = await getPreparationContext(pilotId, preparationId);
  if (!ctx.conversation) return [];
  const rows = (await loadConversationTurnSnapshots(ctx.conversation.id)).filter(
    (row) => row.ownerPilotId === pilotId,
  );
  await preloadTurnRealizationReads(pilotId, rows);
  const out = [];
  for (const row of rows) {
    if (!row.assistantMessageId || !row.resultJson) continue;
    const proj = extractTurnProjectionFromResultJson(row.resultJson);
    if (!proj) continue;
    const bilanRestricted = await dependentSelectionRestricted(pilotId, row.resultJson);
    // E07 — surface durable Studio effect alongside turnProjection (sibling in resultJson).
    let pilotageEffect: TurnResult["pilotageEffect"] = null;
    let knowledgeEffects: TurnResult["knowledgeEffects"] = undefined;
    let contractPreparation: TurnProjection["contractPreparation"] = null;
    const bilanEffect = bilanRestricted ? null : storedBilanEffect(row.resultJson);
    try {
      const parsed = JSON.parse(row.resultJson) as {
        pilotageEffect?: TurnResult["pilotageEffect"];
        knowledgeEffects?: TurnResult["knowledgeEffects"];
        contractPreparation?: TurnProjection["contractPreparation"];
      };
      pilotageEffect = parsed.pilotageEffect ?? null;
      knowledgeEffects = Array.isArray(parsed.knowledgeEffects)
        ? parsed.knowledgeEffects
        : undefined;
      const preparation = parsed.contractPreparation;
      if (preparation && typeof preparation.recorded === "boolean") {
        contractPreparation = preparation;
      }
    } catch {
      pilotageEffect = null;
      knowledgeEffects = undefined;
      contractPreparation = null;
    }
    out.push({
      ...proj,
      references: bilanRestricted ? proj.references.filter((reference) => reference.kind !== "bilan") : proj.references,
      messageId: proj.messageId ?? row.assistantMessageId,
      turnCommandId: proj.turnCommandId ?? row.id,
      finalized: proj.finalized || row.status === "COMPLETE",
      status: proj.status || row.status,
      activityStartedAt: proj.activityStartedAt ?? row.createdAt.toISOString(),
      activityClosedAt:
        ["COMPLETE", "FAILED", "INTERRUPTED", "CANCELLED", "UNKNOWN"].includes(row.status)
          ? proj.activityClosedAt ??
            readStampedActivityClock(row.resultJson).closedAt ??
            row.updatedAt.toISOString()
          : null,
      pilotageEffect,
      ...(bilanEffect ? { bilanEffect } : {}),
      ...(contractPreparation && !bilanRestricted ? { contractPreparation } : {}),
      ...(knowledgeEffects && !bilanRestricted ? { knowledgeEffects } : {}),
    });
  }
  if (!ctx.project) return out;
  const produced = await db
    .select({
      id: technicalContracts.id,
      version: technicalContracts.version,
      title: technicalContracts.title,
      sourceTurnCommandId: technicalContracts.sourceTurnCommandId,
    })
    .from(technicalContracts)
    .where(
      and(
        eq(technicalContracts.projectId, ctx.project.id),
        eq(technicalContracts.pilotId, pilotId),
      ),
    );
  return attachProducedContractReferences(out, produced);
}

/** Qualification decision before extract/D4 — metadata only, never blocks D4. */
function emitDocumentActQualificationObs(args: {
  requestId: string;
  operationId: string;
  generationId?: string | null;
  qualificationKind: "CREATE" | "REVISE" | "NONE";
  qualificationReason?: string | null;
  documentaryIntentSignal: boolean;
  d4Attempted: boolean;
  d4Effect?: string | null;
}) {
  emitObs({
    event_name: "d3.turn.document_act_qualification",
    component: "d3.conversation",
    request_id: args.requestId,
    operation_id: args.operationId,
    generation_id: args.generationId ?? undefined,
    outcome:
      args.qualificationKind === "NONE"
        ? "PARTIAL"
        : args.d4Effect === "AVAILABLE"
          ? "SUCCESS"
          : args.d4Attempted
            ? "PARTIAL"
            : "PARTIAL",
    meta: {
      qualification_kind: args.qualificationKind,
      qualification_reason: args.qualificationReason ?? null,
      documentary_intent_signal: args.documentaryIntentSignal,
      d4_attempted: args.d4Attempted,
      d4_effect: args.d4Effect ?? null,
    },
  });
}

function emitDocumentProposalObs(args: {
  requestId: string;
  operationId: string;
  generationId: string | null | undefined;
  act: "CREATE" | "REVISE";
  extracted: DocumentProposalExtract;
  scopeVerdict?: string | null;
  refuseCode?: string | null;
  d4Attempted: boolean;
  d4Effect?: string | null;
}) {
  emitObs({
    event_name: "d3.turn.document_proposal",
    component: "d3.conversation",
    request_id: args.requestId,
    operation_id: args.operationId,
    generation_id: args.generationId ?? undefined,
    outcome: args.extracted.ok
      ? args.refuseCode
        ? "FAILED"
        : args.d4Effect === "AVAILABLE"
          ? "SUCCESS"
          : args.d4Attempted
            ? "FAILED"
            : "PARTIAL"
      : "FAILED",
    meta: {
      act: args.act,
      extract_path: args.extracted.path,
      proposal_present: args.extracted.ok,
      fence_count: args.extracted.fenceCount,
      section_count: args.extracted.sectionCount,
      proposal_chars: args.extracted.proposalChars,
      proposal_digest16: args.extracted.proposalDigest16,
      body_ends_with_nl: args.extracted.bodyEndsWithNewline,
      scope_verdict: args.scopeVerdict ?? null,
      refuse_code: args.refuseCode ?? (args.extracted.ok ? null : args.extracted.reason),
      d4_attempted: args.d4Attempted,
      d4_effect: args.d4Effect ?? null,
    },
  });
}

export type TurnResult = {
  userMessageId?: string | null;
  assistantMessageId?: string | null;
  operationId: string;
  requestId: string;
  noraMode?: string;
  status?: string;
  generationId?: string | null;
  policy?: {
    version: string;
    profileType: string;
    profile: string;
    modelRequested: string;
    modelApplied: string | null;
    effortRequested: string;
    effortApplied: string | null;
    reasonCodes: string[];
  };
  attempts?: unknown[];
  toolCallsObserved?: number;
  d4CharsReturned?: number;
  streaming?: { attempted: boolean; delivered: boolean; notes: string | null };
  /** System interruption text. Not Nora's reply. */
  activityNotice?: string | null;
  knowledgeSelection?: unknown;
  /** Post-qualification preferred listing — resume hint only, not cognition of current reply. */
  knowledgeResumeHints?: unknown;
  capitalisation?: unknown;
  capitalisationAttempted?: unknown;
  capitalisationLimit?: string;
  documentSave?: {
    status?: string;
    documentId?: string;
    revisionId?: string;
    revisionNumber?: number;
    baseRevisionId?: string;
    reason?: string;
    act?: "CREATE" | "REVISE";
    idempotentReplay?: boolean;
  } | null;
  /** F1 — sealed proposal candidate awaiting explicit conservation (no D4 yet). */
  pendingDocumentCandidate?: {
    candidateId: string;
    contentSha256: string;
    documentId: string;
    sourceRevisionId: string;
    observedHeadRevisionId: string;
    title: string;
    /** Exact merged markdown for visionneuse — server-authoritative. */
    contentMarkdown?: string;
  } | null;
  /** F2 — server-issued historical base authorization from an explicit Pilot choice. */
  historicalAuthorization?: {
    authorizationId: string;
    documentId: string;
    sourceRevisionId: string;
    observedHeadRevisionId: string;
    choice: "USE_SOURCE" | "USE_HEAD";
  } | null;
  idempotentReplay: boolean;
  /**
   * True only when a HumanDecision id was actually produced (APPLIED/ALREADY_APPLIED).
   * Never conflated with "intent detected" or "command attempted".
   */
  humanDecisionCreated: boolean;
  /** Honest D5/D6 bridge outcome for this USER turn (absent when no project / no act). */
  pilotageEffect?: TurnPilotageEffect | null;
  /** MP-09 — every admissible binding outcome on the turn (primary kept in pilotageEffect). */
  pilotageEffects?: TurnPilotageEffect[];
  /**
   * Option B — every integrated d4.record_knowledge intent outcome on the turn,
   * including NOT_EXECUTED / SKIPPED (never a fabricated knowledge mutation).
   */
  knowledgeEffects?: TurnKnowledgeEffect[];
  reconciled?: boolean;
  /** Durable turn id — available for mid-turn activity polling (C01/C07). */
  turnCommandId?: string | null;
  /** CA-01 — DRAFT contract prepared this turn (never READY / never D6). */
  preparedContract?: {
    contractId: string;
    contractKey: string;
    version: number;
    fingerprint: string;
    status: string;
  } | null;
  /** Owner result of a requested contract preparation. Independent of Nora's prose. */
  contractPreparation?: {
    recorded: boolean;
    contractId: string | null;
    version: number | null;
    status: string | null;
    reason: string | null;
    /** Established mandate kept on a resume. Not an execution permission. */
    mandateNote?: string | null;
    title?: string | null;
    fingerprint?: string | null;
  } | null;
  /**
   * Canonical bilan recorded this turn, after ownership was confirmed.
   * Absent when Nora did not capture one. A refusal is not a business status.
   */
  realizationBilan?: {
    result: "created" | "already_recorded" | "complemented" | "rectified" | "conflict" | "refused" | "not_written";
    attemptId: string;
    contentFingerprint: string | null;
    reason: string | null;
    /** True when the admitted operation has a durable row. Restriction does not clear it. */
    effectRecorded?: boolean;
    /** True when that row exists and its text is withheld. */
    contentRestricted?: boolean;
    /** Present when the sentence is a projection, not a sentence inside Nora's text. */
    notice?: "projection";
    label?: string | null;
  } | null;
  /** C17 — cognitive work filiation for continuity / READY. */
  cognitiveWork?: {
    workId: string;
    revision: number;
    segmentsRun: number;
    resumed: boolean;
    suspended: boolean;
    suspendReason: string | null;
  } | null;
  /** Refs-only mission projection — never owner truth for D4/D6/D7. */
  missionProjection?: MissionProjection | null;
  /** S05 — server-derived turn kind from Nora qualification (not client lexical). */
  nextTurnKind?: ThreadTurnKind;
  /** Echo of durable qualification status for clients / recovery. */
  semanticQualificationStatus?: string;
  /** D2 living sas projection ack for this turn (never an authority grant). */
  preparationProjection?: {
    status: string;
    revision?: number;
    assessment?: string;
  } | null;
  /** S05 — true when a sibling pending blocked owner effects for this turn. */
  pendingEffectBlocked?: boolean;
  pendingBlockReason?: string;
  unresolvedPendingClientTurnKey?: string | null;
  /**
   * Ensemble 05 / M1 — structured reply projection (choices, refs, activity).
   * Additive in result_json; never an authority grant.
   */
  turnProjection?: TurnProjection | null;
  /** Exact dossier selection of this turn. Replay must not replace it with a later snapshot. */
  realizationSelection?: string | null;
  /**
   * Realizations whose content was actually introduced into this turn.
   * Absence of an attachment does not make the turn independent.
   */
  mobilizedAttemptIds?: string[];
};

/**
 * E2-FINAL-02 / E2-INT — durable pilotage intent ids.
 * Union effect projections with qualification stash so a partial JSON list
 * cannot hide remaining durable intents.
 */
export function extractDurablePilotageIntentIds(input: {
  fromJsonEffects?: TurnResult["pilotageEffects"] | null;
  resultJson?: string | null;
  semanticIntentIds?: string[] | null;
}): string[] {
  const ids = new Set<string>();
  for (const s of input.semanticIntentIds ?? []) {
    const t = s.trim();
    if (t) ids.add(t);
  }
  for (const e of input.fromJsonEffects ?? []) {
    const t = e.semanticIntentId?.trim() || "";
    if (t) ids.add(t);
  }
  const raw = input.resultJson?.trim();
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as {
        pilotageEffects?: TurnPilotageEffect[];
        semanticQualification?: NoraTurnQualification;
      };
      for (const e of parsed.pilotageEffects ?? []) {
        const t = e.semanticIntentId?.trim() || "";
        if (t) ids.add(t);
      }
      for (const i of parsed.semanticQualification?.intents ?? []) {
        if (
          i.mode === "REQUEST_EFFECT" &&
          (i.capabilityId === "d5.pilotage_command" ||
            i.capabilityId === "d6.human_decision")
        ) {
          const t = i.id.trim();
          if (t) ids.add(t);
        }
      }
    } catch {
      /* ignore malformed stash */
    }
  }
  return [...ids];
}

type KnowledgeCapRow = {
  intentId?: string;
  status: string;
  kind?: string;
  id?: string;
  reason?: string;
};

/**
 * E5 — durable knowledge intent ids from effect projections ∪ qualification stash.
 * Never invents effects; only surfaces known d4.record_knowledge intents for recovery.
 */
export function extractDurableKnowledgeIntentIds(input: {
  fromJsonEffects?: TurnKnowledgeEffect[] | null;
  resultJson?: string | null;
}): string[] {
  const ids = new Set<string>();
  for (const e of input.fromJsonEffects ?? []) {
    const t = e.semanticIntentId?.trim() || "";
    if (t) ids.add(t);
  }
  const raw = input.resultJson?.trim();
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as {
        knowledgeEffects?: TurnKnowledgeEffect[];
        semanticQualification?: NoraTurnQualification;
        capitalisationAttempted?: KnowledgeCapRow[];
      };
      for (const e of parsed.knowledgeEffects ?? []) {
        const t = e.semanticIntentId?.trim() || "";
        if (t) ids.add(t);
      }
      for (const row of parsed.capitalisationAttempted ?? []) {
        const t = row.intentId?.trim() || "";
        if (t) ids.add(t);
      }
      for (const i of parsed.semanticQualification?.intents ?? []) {
        if (
          i.mode === "REQUEST_EFFECT" &&
          i.capabilityId === "d4.record_knowledge"
        ) {
          const t = i.id.trim();
          if (t) ids.add(t);
        }
      }
    } catch {
      /* ignore malformed stash */
    }
  }
  return [...ids];
}

/**
 * E5 read-path recovery — promote/reconcile knowledgeEffects from durable info.
 * Lookup/replay never mutate; UNKNOWN when intent known but outcome indeterminate.
 */
export async function recoverKnowledgeEffectsForReadPath(input: {
  pilotId: string;
  preparationId: string;
  generationId?: string | null;
  userMessageId?: string | null;
  resultJson?: string | null;
  fromJsonEffects?: TurnKnowledgeEffect[] | null;
}): Promise<TurnKnowledgeEffect[] | undefined> {
  let fromJson = input.fromJsonEffects;
  let capRows: KnowledgeCapRow[] = [];
  if (input.resultJson?.trim()) {
    try {
      const parsed = JSON.parse(input.resultJson) as {
        knowledgeEffects?: TurnKnowledgeEffect[];
        capitalisationAttempted?: KnowledgeCapRow[];
      };
      if (fromJson === undefined && Array.isArray(parsed.knowledgeEffects)) {
        fromJson = parsed.knowledgeEffects;
      }
      if (Array.isArray(parsed.capitalisationAttempted)) {
        capRows = parsed.capitalisationAttempted;
      }
    } catch {
      /* ignore */
    }
  }
  const intentIds = extractDurableKnowledgeIntentIds({
    fromJsonEffects: fromJson,
    resultJson: input.resultJson,
  });
  const reconstituted = await reconstituteConfirmedD4Effects(
    input.pilotId,
    input.preparationId,
    {
      generationId: input.generationId,
      userMessageId: input.userMessageId,
    },
  );
  const seeded: TurnKnowledgeEffect[] = [...(fromJson ?? [])];
  const capIntentIds = new Set(
    capRows.map((r) => (r.intentId || "").trim()).filter(Boolean),
  );
  for (const intentId of intentIds) {
    if (seeded.some((e) => e.semanticIntentId === intentId)) continue;
    // Intent in semantic stash alone ≠ proprietary call attempted.
    // Only capitalisationAttempted (or later reconstitution) proves an attempt path.
    const attempted = capIntentIds.has(intentId);
    seeded.push(
      knowledgeEffectFromCapitalisation({
        intentId,
        status: "UNKNOWN",
        attempted,
        reason: attempted
          ? "Issue D4 à confirmer — capitalisation durable connue, résultat projection absent ou partiel."
          : "Intention D4 durable connue sans preuve d'appel propriétaire — résultat indéterminé.",
        reasonCode: "RECOVERY_INDETERMINATE",
      }),
    );
  }
  if (seeded.length === 0 && reconstituted.capitalisation.length === 0) {
    return fromJson ?? undefined;
  }
  const reconciled = reconcileKnowledgeEffectsFromDurableInfo({
    effects: seeded,
    capitalisationRows: capRows.length
      ? capRows
      : seeded
          .filter((e) => e.semanticIntentId && e.ownerRef)
          .map((e) => ({
            intentId: e.semanticIntentId,
            status: e.status,
            kind: e.proposalKind ?? undefined,
            id: e.ownerRef ?? undefined,
            reason: e.reason ?? undefined,
          })),
    reconstituted: reconstituted.capitalisation.map((c) => ({
      id: c.id,
      kind: c.kind,
      status: c.status,
    })),
  });
  if (reconciled.length > 0) return reconciled;
  return fromJson ?? undefined;
}

/**
 * E2 residual fidelity (§21.1) — reconcile knowledgeEffects on UNKNOWN / ownership-loss
 * paths from durable capitalisation rows + DB reconstitution. Never invents mutations:
 * upgrades false-negative SKIPPED/NOT_EXECUTED only when an owner row (or DB-confirmed
 * ownerRef) already exists; lookup/replay remain read-only callers.
 */
export function reconcileKnowledgeEffectsFromDurableInfo(input: {
  effects: TurnKnowledgeEffect[];
  capitalisationRows?: KnowledgeCapRow[] | null;
  reconstituted?: Array<{ id: string; kind?: string; status?: string }> | null;
}): TurnKnowledgeEffect[] {
  const byIntent = new Map<string, TurnKnowledgeEffect>();
  for (const e of input.effects) {
    const id = e.semanticIntentId?.trim();
    if (id) byIntent.set(id, { ...e });
  }
  const reconstitutedIds = new Set(
    (input.reconstituted ?? []).map((r) => r.id).filter(Boolean),
  );

  const capRows = input.capitalisationRows ?? [];
  const intentIds = new Set<string>();
  for (const row of capRows) {
    const id = row.intentId?.trim();
    if (id) intentIds.add(id);
  }

  const isOkStatus = (s: string) => {
    const u = (s ?? "").toUpperCase();
    return u === "AVAILABLE" || u === "OK" || u === "SUCCESS" || u === "APPLIED";
  };

  for (const intentId of intentIds) {
    const related = capRows.filter((c) => c.intentId === intentId);
    if (related.length === 0) continue;

    const outcome = crossCapOutcomeFromCapitalisations({
      intentId,
      capitalisations: related,
      hadProposal: true,
      ownershipLost: false,
    });
    const primary = related.find(
      (c) =>
        (c.kind === "subject" ||
          c.kind === "acquis" ||
          c.kind === "open_point" ||
          !c.kind) &&
        isOkStatus(c.status) &&
        typeof c.id === "string" &&
        c.id.length > 0,
    );
    const ownerRef =
      primary && typeof primary.id === "string"
        ? primary.id
        : related.find((c) => typeof c.id === "string" && c.id.length > 0)?.id ??
          null;

    const dbConfirms =
      reconstitutedIds.size === 0 ||
      (ownerRef != null && reconstitutedIds.has(ownerRef)) ||
      related.some((r) => r.id != null && reconstitutedIds.has(r.id));

    // Only materialise / upgrade when we have a real owner outcome — never invent APPLIED.
    const confirmed =
      (outcome === "APPLIED" || outcome === "PARTIAL") &&
      ownerRef != null &&
      dbConfirms;
    if (!confirmed && outcome !== "FAILED") continue;
    if (outcome === "FAILED" && !related.some((r) => isOkStatus(r.status))) {
      // FAILED without any success row: keep existing honest record; do not invent.
      continue;
    }
    if (!confirmed) continue;

    const existing = byIntent.get(intentId);
    const existingStatus = (existing?.status ?? "").toUpperCase();
    const alreadyConfirmed =
      existing?.attempted === true &&
      (existingStatus === "APPLIED" ||
        existingStatus === "AVAILABLE" ||
        existingStatus === "OK" ||
        existingStatus === "PARTIAL");
    if (alreadyConfirmed) {
      if (existing && !existing.ownerRef && ownerRef) {
        byIntent.set(intentId, { ...existing, ownerRef });
      }
      continue;
    }

    // Upgrade false-negative SKIPPED / NOT_EXECUTED / UNKNOWN when durable owner ref exists.
    byIntent.set(
      intentId,
      knowledgeEffectFromCapitalisation({
        intentId,
        status: outcome,
        proposalKind: existing?.proposalKind ?? null,
        ownerRef,
        reason:
          primary && typeof primary.reason === "string"
            ? primary.reason || null
            : (existing?.reason ?? null),
        reasonCode: existing?.reasonCode ?? null,
        attempted: true,
      }),
    );
  }

  // OwnerRef already on an effect and present in DB reconstitution → promote attempted.
  if (reconstitutedIds.size > 0) {
    for (const [intentId, e] of byIntent) {
      if (!e.ownerRef || !reconstitutedIds.has(e.ownerRef)) continue;
      const st = (e.status ?? "").toUpperCase();
      if (
        e.attempted &&
        (st === "APPLIED" || st === "AVAILABLE" || st === "OK" || st === "PARTIAL")
      ) {
        continue;
      }
      if (
        !e.attempted ||
        st === "SKIPPED" ||
        st === "NOT_EXECUTED" ||
        st === "UNKNOWN"
      ) {
        byIntent.set(intentId, {
          ...e,
          attempted: true,
          status:
            st === "SKIPPED" || st === "NOT_EXECUTED" || st === "UNKNOWN"
              ? "APPLIED"
              : e.status,
          reasonCode: e.reasonCode === "OWNERSHIP_LOST" ? null : e.reasonCode,
        });
      }
    }
  }

  return [...byIntent.values()];
}

async function resolvePilotageEffectForReplay(input: {
  pilotId: string;
  projectId: string | null | undefined;
  clientTurnKey?: string | null;
  userMessageId?: string | null;
  fromJson: TurnResult["pilotageEffect"] | null | undefined;
  /** E2-REL-02 — full multi-intent list from stored result_json when present. */
  fromJsonEffects?: TurnResult["pilotageEffects"] | null | undefined;
  humanDecisionCreated: boolean;
  /** Semantic intent ids — preferably from durable qualification, not only result effects. */
  semanticIntentIds?: string[] | null;
  /** Raw turn resultJson (may carry semanticQualification stash without pilotageEffects). */
  resultJson?: string | null;
}): Promise<{
  pilotageEffect: TurnResult["pilotageEffect"];
  pilotageEffects?: TurnPilotageEffect[];
  humanDecisionCreated: boolean;
}> {
  // E2-INT — durable intent set (qualification ∪ projections). A non-empty partial
  // projection must not short-circuit completeness.
  const durableIntentIds = extractDurablePilotageIntentIds({
    fromJsonEffects: input.fromJsonEffects,
    resultJson: input.resultJson,
    semanticIntentIds: input.semanticIntentIds,
  });
  const projectedByIntent = new Map<string, TurnPilotageEffect>();
  for (const e of input.fromJsonEffects ?? []) {
    const id = e.semanticIntentId?.trim();
    if (id) projectedByIntent.set(id, e);
  }
  if (
    input.fromJson?.attempted &&
    input.fromJson.status &&
    input.fromJson.semanticIntentId?.trim()
  ) {
    const id = input.fromJson.semanticIntentId.trim();
    if (!projectedByIntent.has(id)) projectedByIntent.set(id, input.fromJson);
  }

  const projectionComplete =
    durableIntentIds.length > 0 &&
    durableIntentIds.every((id) => projectedByIntent.has(id));

  if (projectionComplete && projectedByIntent.size > 0) {
    const effects = durableIntentIds.map((id) => projectedByIntent.get(id)!);
    const primary =
      effects.find((e) => e.attempted && e.status) ?? effects[0] ?? null;
    return {
      pilotageEffect: input.fromJson ?? primary,
      pilotageEffects: effects,
      humanDecisionCreated:
        input.humanDecisionCreated || effects.some((e) => Boolean(e.decisionId)),
    };
  }

  // Legacy singular projection with no durable multi-intent set.
  if (
    durableIntentIds.length === 0 &&
    input.fromJson?.attempted &&
    input.fromJson.status &&
    projectedByIntent.size <= 1
  ) {
    return {
      pilotageEffect: input.fromJson,
      pilotageEffects: input.fromJson ? [input.fromJson] : undefined,
      humanDecisionCreated: input.humanDecisionCreated || Boolean(input.fromJson.decisionId),
    };
  }

  if (!input.projectId) {
    return {
      pilotageEffect: input.fromJson ?? null,
      pilotageEffects:
        projectedByIntent.size > 0 ? [...projectedByIntent.values()] : undefined,
      humanDecisionCreated: input.humanDecisionCreated,
    };
  }

  // Reconstitute missing durable intents individually (never invent success).
  const intentIds =
    durableIntentIds.length > 0
      ? durableIntentIds
      : [...projectedByIntent.keys()];
  if (intentIds.length > 0 && input.clientTurnKey?.trim()) {
    const effects: TurnPilotageEffect[] = [];
    let human = input.humanDecisionCreated;
    for (const semanticIntentId of intentIds) {
      const projected = projectedByIntent.get(semanticIntentId);
      if (projected) {
        effects.push(projected);
        human = human || Boolean(projected.decisionId);
        continue;
      }
      const reconstituted = await reconstituteConversationalAuthority({
        pilotId: input.pilotId,
        projectId: input.projectId,
        clientTurnKey: input.clientTurnKey,
        userMessageId: input.userMessageId,
        semanticIntentId,
      });
      if (!reconstituted) {
        effects.push(unknownPilotageEffectRecord({ intentId: semanticIntentId }));
        continue;
      }
      const effect = pilotageEffectFromAuthority(reconstituted, semanticIntentId);
      if (effect) effects.push(effect);
      else effects.push(unknownPilotageEffectRecord({ intentId: semanticIntentId }));
      human = human || Boolean(reconstituted.humanDecisionCreated);
    }
    if (effects.length > 0) {
      return {
        pilotageEffect: pickPrimaryPilotageEffect(effects),
        pilotageEffects: effects,
        humanDecisionCreated: human,
      };
    }
  }
  const reconstituted = await reconstituteConversationalAuthority({
    pilotId: input.pilotId,
    projectId: input.projectId,
    clientTurnKey: input.clientTurnKey,
    userMessageId: input.userMessageId,
  });
  if (!reconstituted) {
    return {
      pilotageEffect: input.fromJson ?? null,
      humanDecisionCreated: input.humanDecisionCreated,
    };
  }
  const effect = pilotageEffectFromAuthority(reconstituted);
  return {
    pilotageEffect: effect,
    pilotageEffects: effect ? [effect] : undefined,
    humanDecisionCreated:
      input.humanDecisionCreated || Boolean(reconstituted.humanDecisionCreated),
  };
}

export async function postUserMessageAndNora(
  pilotId: string,
  preparationId: string,
  content: string,
  opts?: {
    correlationKey?: string;
    clientTurnKey?: string;
    requestId?: string;
    /** Client UX hint only — server DB siblings are authoritative for S05. */
    unresolvedPendingClientTurnKey?: string;
    /** Documents→Travail focus: exact source revision (may be historical). */
    documentFocus?: {
      documentId: string;
      sourceRevisionId: string;
      sourceRevisionNumber?: number;
      /** Ignored for drafting authority (R1) — D4 getDocumentRevision is sole source. */
      sourceContentMarkdown?: string;
      observedHeadRevisionId: string;
      observedHeadRevisionNumber?: number;
      confirmedHistoricalSource?: boolean;
      historicalConfirmation?: {
        documentId: string;
        sourceRevisionId: string;
        observedHeadRevisionId: string;
        choice: "USE_SOURCE" | "USE_HEAD" | "REFUSED";
      };
      /** F2 — server-issued id from a prior historical choice turn. */
      historicalAuthorizationId?: string;
      /** F1 — explicit conservation bound to a pending candidate. */
      conserveProposal?: boolean;
      pendingCandidateId?: string;
      pendingCandidateContentSha256?: string;
    } | null;
    /** C17 — continue an explicit cognitive work when the Pilote resumes. */
    cognitiveWorkId?: string | null;
    forceNewCognitiveWork?: boolean;
    /** C3 — selection of a realization. Server re-resolves every identity. */
    realizationAttachment?: {
      attemptId?: string | null;
      observedSnapshotRef?: string | null;
      observedQualificationId?: string | null;
    } | null;
    importedUploadIds?: string[];
    referencedImportedSources?: Array<{
      sourceId: string;
      expectedSha256?: string | null;
      contentSha256?: string | null;
    }>;
    sessionId?: string;
    /**
     * Test seam for the provider boundary. HTTP routes do not pass it.
     * The cognitive conductor, persistence and governed effects stay in place.
     */
    generateReply?: import("./run-nora-cognitive-turn").NoraCognitiveTurnInput["generateReply"];
  },
): Promise<TurnResult> {
  const requestId = opts?.requestId ?? newRequestId();
  const ctx = await getPreparationContext(pilotId, preparationId);
  if (!ctx.conversation) throw new StudioError("NOT_FOUND", "Préparation introuvable");

  // Governed recovery (COMMAND path only — never from listMessages READ).
  // P0-B: next turn recovers AUTHORIZED Nora missions after crash mid-authorize→dispatch.
  // G2: also recover interrupted D2→D4 mission continuation when project already exists.
  if (ctx.project?.id) {
    // Ensemble 07 — RG-CONV-018: refuse pilot turns while initial trajectory qualification is open.
    await assertPilotTurnNotBlockedByQualification(pilotId, ctx.project.id);

    try {
      await recoverAuthorizedNoraMissions({ pilotId, projectId: ctx.project.id });
    } catch {
      /* never block the new turn */
    }
    try {
      await recoverPendingMissionContinuation({ pilotId, projectId: ctx.project.id });
    } catch {
      /* never block the new turn */
    }
  }

  // Multi-domain continuity: prefer intention-anchored load (GAP-04).
  // Primary D2→D4 continuation is continueAfterProjectCreated on create-project COMMAND.
  let carriedMission: MissionProjection | null = null;
  try {
    const awaiting = await loadPriorMissionProjection(ctx.conversation.id, {
      awaitingPilotAct: true,
      preparationId,
    });
    if (awaiting && ctx.project?.id) {
      carriedMission = advanceMissionAfterProjectCreated(awaiting, ctx.project.id);
    } else {
      const priorMission = await loadPriorMissionProjection(ctx.conversation.id, {
        preparationId,
      });
      if (priorMission && priorMission.status !== "COMPLETED") {
        carriedMission = priorMission;
      }
    }
  } catch {
    carriedMission = null;
  }

  let continuity: RealizationContinuityContext | null = null;
  const hintedAttempt =
    opts?.realizationAttachment?.attemptId?.trim() ||
    parseStructuredDossierComposerAttachment(content)?.attemptId ||
    null;
  if (hintedAttempt && ctx.project?.id) {
    const projectId = ctx.project.id;
    continuity = await runWithRequestResolutionCache(() =>
      resolveRealizationContinuityContext({
        pilotId,
        projectId,
        attemptId: hintedAttempt,
        observedSnapshotRef: opts?.realizationAttachment?.observedSnapshotRef ?? null,
        observedQualificationId: opts?.realizationAttachment?.observedQualificationId ?? null,
      }),
    );
  }
  const clientTurnKey =
    opts?.clientTurnKey?.trim() ||
    opts?.correlationKey?.trim() ||
    `turn-${newId("auto")}`;
  const selectionBinding = realizationSelectionBinding(
    hintedAttempt
      ? {
          attemptId: hintedAttempt,
          observedSnapshotRef: opts?.realizationAttachment?.observedSnapshotRef ?? null,
          observedQualificationId: opts?.realizationAttachment?.observedQualificationId ?? null,
          dossierVersion: continuity?.dossierVersion ?? null,
        }
      : null,
  );

  const importedUploadIds = [...new Set((opts?.importedUploadIds ?? []).map((id) => id.trim()).filter(Boolean))];
  const referencedImportedSources = (opts?.referencedImportedSources ?? [])
    .map((ref) => {
      const sourceId = ref.sourceId?.trim();
      if (!sourceId) return null;
      const expectedSha256 = ref.expectedSha256?.trim() || ref.contentSha256?.trim() || null;
      return { sourceId, expectedSha256 };
    })
    .filter((ref): ref is { sourceId: string; expectedSha256: string | null } => Boolean(ref));
  let resolvedUploads: Awaited<ReturnType<typeof import("@/domains/imported-sources/service").resolveUploadsForTurn>> | null =
    null;
  let resolvedReferences: Awaited<
    ReturnType<typeof import("@/domains/imported-sources/turn-binding").resolveReferencedImportedSources>
  > = [];
  const existingTurn = await lookupTurnIdentityByClientKey(pilotId, preparationId, clientTurnKey);
  if (importedUploadIds.length > 0) {
    if (!opts?.sessionId) throw new StudioError("INVALID_REQUEST", "Session requise pour les pièces jointes.");
    const imported = await import("@/domains/imported-sources/service");
    resolvedUploads = await imported.resolveUploadsForTurn({
      pilotId,
      preparationId,
      sessionId: opts.sessionId,
      uploadIds: importedUploadIds,
    });
    if (
      resolvedUploads.admitted.length === 0 &&
      resolvedUploads.replayable.length === 0 &&
      referencedImportedSources.length === 0 &&
      !content.trim()
    ) {
      throw new StudioError("INVALID_REQUEST", "Aucun fichier admissible.");
    }
  }
  let submittedReferenceBinding = "";
  if (referencedImportedSources.length > 0) {
    const binding = await import("@/domains/imported-sources/turn-binding");
    submittedReferenceBinding = binding.referencedSourcesBindingFromDto(referencedImportedSources);
    try {
      resolvedReferences = await binding.resolveReferencedImportedSources({
        pilotId,
        preparationId,
        projectId: ctx.project?.id ?? null,
        refs: referencedImportedSources,
      });
    } catch (error) {
      if (!existingTurn.found) throw error;
      // Compatible replay after a later deletion must not resurrect the source
      // and must not require the live row to recompute the original fingerprint.
      resolvedReferences = [];
    }
  }
  const importBinding = resolvedUploads?.binding ?? "";
  const referenceBinding = resolvedReferences.length
    ? (await import("@/domains/imported-sources/turn-binding")).referencedSourcesBinding(resolvedReferences)
    : submittedReferenceBinding;
  const turnBinding = [selectionBinding, importBinding, referenceBinding].filter(Boolean).join("|") || undefined;

  const reserved = await reserveTurnCommand({
    conversationId: ctx.conversation.id,
    ownerPilotId: pilotId,
    clientTurnKey,
    content,
    binding: turnBinding,
    admitInTx: async (tx, current) => {
      if (!current.userMessageId) {
        throw new StudioError("CONFLICT", "L'admission du message n'a pas pu être confirmée.");
      }
      if (current.kind === "replay") {
        // Reservation and source admission committed together. Replay must not
        // re-admit, re-import, or resurrect a source deleted after the original turn.
        return;
      }
      if (resolvedUploads) {
        const imported = await import("@/domains/imported-sources/service");
        const expectedUploads = [...resolvedUploads.admitted, ...resolvedUploads.replayable];
        if (expectedUploads.length > 0) {
          await imported.admitImportedSourcesInTurn({
            pilotId,
            preparationId,
            projectId: ctx.project?.id ?? null,
            messageId: current.userMessageId,
            uploads: expectedUploads,
            executor: tx,
            failClosed: true,
            afterEachAssociation: turnRaceHooks.afterFirstImportedSourceAssociation,
          });
        }
      }
      if (resolvedReferences.length > 0) {
        const binding = await import("@/domains/imported-sources/turn-binding");
        await binding.linkExistingImportedSourcesToMessage({
          pilotId,
          preparationId,
          projectId: ctx.project?.id ?? null,
          messageId: current.userMessageId,
          sources: resolvedReferences,
          executor: tx,
          afterEachLink: turnRaceHooks.afterFirstImportedSourceAssociation,
        });
      }
    },
  });
  if (resolvedUploads) {
    const imported = await import("@/domains/imported-sources/service");
    void imported.drainImportedSourceJobs().catch(() => undefined);
  }

  if (reserved.kind === "replay") {
    const hiddenDerived = await withheldDerivedStatements(pilotId, preparationId);
    const restrictedReplay = await dependentSelectionRestricted(pilotId, reserved.resultJson);
    const presentReplay = <T,>(value: T) => {
      const scrubbed = scrubRestrictedValue(value, hiddenDerived);
      return restrictedReplay ? maskDependentTurn(scrubbed) : scrubbed;
    };
    emitObs({
      event_name: "d3.turn.replay",
      component: "d3.conversation",
      request_id: requestId,
      operation_id: reserved.operationId,
      outcome: reserved.status === "COMPLETE" ? "SUCCESS" : "UNKNOWN",
      meta: {
        status: reserved.status,
        reconciled: Boolean(reserved.reconciled),
      },
    });
    if (reserved.resultJson && reserved.status === "COMPLETE") {
      try {
        const parsed = JSON.parse(reserved.resultJson) as TurnResult & {
          canonicalBilanOperation?: unknown;
          canonicalBilanOperationStashedAt?: unknown;
        };
        delete parsed.canonicalBilanOperation;
        delete parsed.canonicalBilanOperationStashedAt;
        return presentReplay({
          ...parsed,
          operationId: reserved.operationId,
          turnCommandId: parsed.turnCommandId ?? reserved.commandId,
          requestId,
          idempotentReplay: true,
          // Preserve factual decision flag from the stored terminal payload.
          humanDecisionCreated: Boolean(parsed.humanDecisionCreated),
          reconciled: reserved.reconciled,
        });
      } catch {
        /* fall through */
      }
    }
    // FAILED/UNKNOWN: never fabricate COMPLETE; reconstitute durable D4 + D5/D6 from DB.
    if (reserved.status === "UNKNOWN" || reserved.status === "FAILED") {
      const reconstituted = await reconstituteConfirmedD4Effects(pilotId, preparationId, {
        generationId: reserved.generationId,
        userMessageId: reserved.userMessageId,
      });
      let replayPilotage: TurnResult["pilotageEffect"] = null;
      let replayPilotageEffects: TurnResult["pilotageEffects"] = undefined;
      let replayKnowledgeEffects: TurnResult["knowledgeEffects"] = undefined;
      let replayDecision = false;
      if (reserved.resultJson) {
        try {
          const parsed = JSON.parse(reserved.resultJson) as TurnResult;
          replayPilotage = parsed.pilotageEffect ?? null;
          replayPilotageEffects = parsed.pilotageEffects;
          replayKnowledgeEffects = Array.isArray(parsed.knowledgeEffects)
            ? parsed.knowledgeEffects
            : undefined;
          replayDecision = Boolean(parsed.humanDecisionCreated);
        } catch {
          /* ignore */
        }
      }
      const resolved = await resolvePilotageEffectForReplay({
        pilotId,
        projectId: ctx.project?.id,
        clientTurnKey: reserved.clientTurnKey ?? clientTurnKey,
        userMessageId: reserved.userMessageId,
        fromJson: replayPilotage,
        fromJsonEffects: replayPilotageEffects,
        humanDecisionCreated: replayDecision,
        resultJson: reserved.resultJson,
        semanticIntentIds: extractDurablePilotageIntentIds({
          fromJsonEffects: replayPilotageEffects,
          resultJson: reserved.resultJson,
        }),
      });
      const knowledgeEffects = await recoverKnowledgeEffectsForReadPath({
        pilotId,
        preparationId,
        generationId: reserved.generationId,
        userMessageId: reserved.userMessageId,
        resultJson: reserved.resultJson,
        fromJsonEffects: replayKnowledgeEffects,
      });
      const { findPersistedContractByOperation } = await import("@/domains/execution/realization-continuity");
      const admission = readCanonicalBilanAdmission(reserved.resultJson);
      const recoveredBilan = admission && ctx.project?.id
          ? await (await import("@/domains/proofs/realization-bilan")).recoverPersistedBilan({
            pilotId,
            projectId: ctx.project.id,
            admission: admission as import("@/domains/proofs/realization-bilan").BilanAdmission,
          })
        : null;
      const recoveredContract = ctx.project?.id
        ? await findPersistedContractByOperation({
            pilotId,
            projectId: ctx.project.id,
            operationId: reserved.commandId,
          })
        : null;
      return presentReplay({
        operationId: reserved.operationId,
        turnCommandId: reserved.commandId,
        requestId,
        status: reserved.status,
        preparedContract: recoveredContract
          ? {
              contractId: recoveredContract.contractId,
              contractKey: recoveredContract.contractKey,
              version: recoveredContract.version,
              fingerprint: recoveredContract.fingerprint,
              status: recoveredContract.status,
            }
          : undefined,
        contractPreparation: recoveredContract
          ? {
              recorded: true,
              contractId: recoveredContract.contractId,
              version: recoveredContract.version,
              status: recoveredContract.status,
              reason: null,
            }
          : undefined,
        idempotentReplay: true,
        generationId: reserved.generationId,
        userMessageId: reserved.userMessageId,
        assistantMessageId: reserved.assistantMessageId,
        humanDecisionCreated: resolved.humanDecisionCreated,
        pilotageEffect: resolved.pilotageEffect,
        pilotageEffects: resolved.pilotageEffects,
        reconciled: reserved.reconciled,
        noraMode: "replay-terminal",
        capitalisation: reconstituted.capitalisation,
        capitalisationLimit: reconstituted.capitalisationLimit,
        documentSave: reconstituted.documentSave,
        knowledgeEffects,
        realizationBilan: recoveredBilan
          ? {
              ...recoveredBilan,
              ...(storedBilanEffect(reserved.resultJson)
                ? {
                    notice: "projection" as const,
                    label: storedBilanEffect(reserved.resultJson)?.label ?? null,
                  }
                : {}),
            }
          : null,
      });
    }
    return presentReplay(
      {
        operationId: reserved.operationId,
        turnCommandId: reserved.commandId,
        requestId,
        status: reserved.status,
        idempotentReplay: true,
        generationId: reserved.generationId,
        userMessageId: reserved.userMessageId,
        assistantMessageId: reserved.assistantMessageId,
        humanDecisionCreated: false,
        pilotageEffect: null,
        reconciled: reserved.reconciled,
        noraMode: reserved.status === "COMPLETE" ? "deterministic-fixture" : "replay-terminal",
      });
  }

  emitObs({
    event_name: "d3.turn.accepted",
    component: "d3.conversation",
    request_id: requestId,
    operation_id: reserved.operationId,
    outcome: "PARTIAL",
    meta: { client_turn_key_fp: reserved.requestFingerprint.slice(0, 12) },
  });

  try {
    const { appendActivityEvent } = await import("./activity-projection");
    await appendActivityEvent({
      conversationId: reserved.conversationId,
      turnCommandId: reserved.commandId,
      ownerPilotId: pilotId,
      generationId: null,
      phase: "nora.context.prepare",
      nature: "ANNOUNCED",
      status: "RUNNING",
      summary: "Préparation du contexte du projet",
      detail: { kind: "TECHNICAL_PHASE", activityTitle: "Préparation du contexte du projet" },
      ownerToken: reserved.ownerToken,
    });
  } catch {
    /* activity is observational — turn continues */
  }

  let pendingDocumentCandidateOut: TurnResult["pendingDocumentCandidate"] = null;
  let historicalAuthorizationOut: TurnResult["historicalAuthorization"] = null;
  let continueChoicesOverride: Array<{
    id: string;
    label: string;
    transmitText: string;
  }> | null = null;

  /** SEM/TV: D5/D6 after Nora semantic qualification — not before. */
  let authority: ConversationalAuthorityOutcome | null = null;
  const pilotageEffectRecords: TurnPilotageEffect[] = [];
  let conversationalHumanDecisionCreated = false;

  const refreshContinuity = async () =>
    resolveRealizationContinuityContext({
      pilotId,
      projectId: ctx.project!.id,
      attemptId: hintedAttempt!,
      observedSnapshotRef: opts?.realizationAttachment?.observedSnapshotRef ?? null,
      observedQualificationId: opts?.realizationAttachment?.observedQualificationId ?? null,
    });
  // Preparation boundary covers every pre-conductor read, including knowledge
  // access checks. It closes before the conductor so a long cognitive turn
  // does not keep a stale authorization map.
  // Source admission is bound to the reservation transaction above.
  // Provider work starts only after that admission has committed.

  const prepStarted = Date.now();
  const prepCorr = {
    requestId,
    operationId: reserved.operationId,
    turnCommandId: reserved.commandId,
  };
  const prep = await runWithPrepPhaseCorrelation(prepCorr, () =>
    runWithRequestResolutionCache(async () => {
    const loaded = await measurePrepPhase("messages", () =>
      listMessagesForCognitiveContext(pilotId, preparationId),
    );
    let loadedContinuity = continuity;
    if (hintedAttempt && ctx.project?.id && !continuityMutationHook.beforeRead) {
      loadedContinuity = await refreshContinuity();
    }
    const recent = selectRecentMessagesForContext(loaded, reserved.userMessageId);
    const included = recent.included;
    let contracts = "Vérité contractuelle : aucun contrat enregistré pour ce projet. Une annonce dans le fil n'est pas une preuve.";
    const prepProjectId = ctx.project?.id ?? null;
    if (prepProjectId) {
      contracts = await measurePrepPhase("contracts", async () => {
        try {
          const { listTechnicalContracts } = await import("@/domains/execution/technical-contract");
          const rows = await listTechnicalContracts({ pilotId, projectId: prepProjectId });
          const currents = new Map<string, (typeof rows)[number]>();
          for (const row of rows) {
            const known = currents.get(row.contractKey);
            if (!known || row.version > known.version) currents.set(row.contractKey, row);
          }
          const allCurrents = [...currents.values()];
          const identityOf = (row: (typeof allCurrents)[number]) =>
            `titre « ${row.body.title} » intervention ${row.interventionId ?? "non établie"} clé ${row.contractKey} id ${row.id} version ${row.version} ${row.status}`;
          if (allCurrents.length === 1) {
            const row = allCurrents[0]!;
            return [
              `Vérité contractuelle : ${identityOf(row)} empreinte ${row.fingerprint}.`,
              "Identité et version seulement. read_project_contract relit le texte exact, courant ou historique, sans l'écrire.",
            ].join("\n");
          }
          if (allCurrents.length > 1) {
            const shown = allCurrents.slice(0, 8);
            const rest = allCurrents.length - shown.length;
            return [
              `Vérité contractuelle : index partiel, ${allCurrents.length} contrats courants. Ce n'est pas le registre.`,
              shown.map(identityOf).join("\n"),
              rest > 0 ? `${rest} autres contrats courants sont hors de cet index.` : "",
              "list_project_contracts découvre la suite. read_project_contract relit une version exacte, courante ou historique, sans l'écrire.",
            ]
              .filter(Boolean)
              .join("\n");
          }
          return contracts;
        } catch {
          return "Vérité contractuelle : non relue pendant ce tour.";
        }
      });
    }
    const knowledge = await measurePrepPhase("knowledge", () =>
      selectRelevantKnowledgeContext(pilotId, preparationId, content, {
        projectId: ctx.project?.id ?? null,
      }),
    );
    const assistantIds = new Set(
      included.filter((message) => message.role === "assistant").map((message) => message.id),
    );
    const priorIds: string[] = [];
    if (assistantIds.size > 0) {
      await measurePrepPhase("prior_turns", async () => {
        const priorTurns = await db
          .select({
            assistantMessageId: conversationTurnCommands.assistantMessageId,
            resultJson: conversationTurnCommands.resultJson,
          })
          .from(conversationTurnCommands)
          .where(eq(conversationTurnCommands.conversationId, ctx.conversation.id));
        for (const turn of priorTurns) {
          if (!turn.assistantMessageId || !assistantIds.has(turn.assistantMessageId)) continue;
          const visible = included.find((message) => message.id === turn.assistantMessageId);
          if (!visible || ("withheld" in visible && visible.withheld) || visible.content === WITHHELD_DERIVED_RESPONSE) continue;
          priorIds.push(...attemptIdsIntroducedByStoredTurn(turn.resultJson));
        }
      });
    }
    const docsListed = await measurePrepPhase("documents", async () => {
      const docs = await listDocuments(pilotId, preparationId);
      const snippets: string[] = [];
      for (const d of docs.slice(0, 5)) {
        const rev = d.latestRevision;
        const revisions = await listAvailableRevisionIdentities(d.document.id);
        snippets.push(
          formatDocumentContextSnippet({
            documentId: d.document.id,
            title: d.document.title,
            latestRevisionNumber: rev?.revisionNumber ?? null,
            latestStatus: rev?.status ?? null,
            revisions,
          }),
        );
      }
      return snippets;
    });
    const pilotage = await measurePrepPhase("pilotage", () =>
      buildNoraPilotageContext(pilotId, preparationId),
    );
    const publications: string[] = [];
    if (prepProjectId) {
      await measurePrepPhase("publications", async () => {
        try {
          const listed = await listProjectPublications(pilotId, prepProjectId);
          publications.push(...formatPublicationOwnerFactsSnippets(listed.publications, 3));
          if (publications.length === 0) {
            const latest = await loadLatestCompletedPublicationSnippet({
              pilotId,
              projectId: prepProjectId,
            });
            if (latest) publications.push(latest);
          }
          publications.push(
            "Ces lignes sont les publications récentes seulement. read_project_document_revision restitue les publications enregistrées d'un document, y compris les plus anciennes, avec le SHA de commit complet. Une absence d'enregistrement n'établit pas l'absence d'une publication Git.",
          );
        } catch {
          /* projection unavailable — Nora still has git READ tools when projectId set */
        }
      });
    }
    return {
      loaded,
      continuity: loadedContinuity,
      recent,
      included,
      contracts,
      knowledge,
      priorIds,
      docsListed,
      pilotage,
      publications,
    };
    }),
  );
  try {
    const { appendActivityEvent } = await import("./activity-projection");
    await appendActivityEvent({
      conversationId: reserved.conversationId,
      turnCommandId: reserved.commandId,
      ownerPilotId: pilotId,
      generationId: null,
      phase: "nora.context.prepare",
      nature: "OBSERVED",
      status: "COMPLETED",
      summary: "Préparation du contexte du projet",
      detail: { kind: "TECHNICAL_PHASE", activityTitle: "Préparation du contexte du projet" },
      ownerToken: reserved.ownerToken,
    });
  } catch {
    /* activity is observational — turn continues */
  }
  emitObs({
    event_name: "d3.turn.prep_phase",
    component: "d3.conversation",
    request_id: requestId,
    operation_id: reserved.operationId,
    outcome: "SUCCESS",
    duration_ms: Date.now() - prepStarted,
    meta: { kind: "context_total", phase: "context_total", message_count: prep.loaded.length },
  });
  const existing = prep.loaded;
  if (hintedAttempt && ctx.project?.id && continuityMutationHook.beforeRead) {
    continuity = await runWithRequestResolutionCache(() => refreshContinuity());
    await continuityMutationHook.beforeRead();
    continuity = await runWithRequestResolutionCache(() => refreshContinuity());
  } else {
    continuity = prep.continuity;
  }
  const recentContext = prep.recent;
  const contextMessages = prep.included;
  const contractTruth = prep.contracts;
  const contextSnippets = [
    ...ownedCognitiveIdentitySnippets({
      preparationId,
      preparationTitle: ctx.preparation.title,
      previewName: ctx.preparation.previewName,
      project: ctx.project
        ? { id: ctx.project.id, name: ctx.project.name }
        : null,
      intention: ctx.projection?.intention?.value ?? null,
      desiredOutcome: ctx.projection?.desiredOutcome?.value ?? null,
      initialScope: ctx.projection?.initialScope?.value ?? null,
    }),
    contractTruth,
    "Messages récents complets, du plus ancien au plus récent. Le message courant est transmis à part. search_conversation_history et read_conversation_messages relisent un message ancien non inclus ici.",
    ...contextMessages.map(
      (m) => `${m.role} ${m.id} #${m.ordinal}: ${m.content}`,
    ),
    ...(recentContext.omitted.length > 0
      ? [
          `Messages plus anciens non inclus intégralement : ${recentContext.omitted
            .map((m) => `${m.role} ${m.id} #${m.ordinal}`)
            .join(", ")}. Ils ne sont pas lus. Les outils d'historique les donnent en entier.`,
        ]
      : []),
    ...(continuity ? continuityContextSnippets(continuity) : []),
  ];
  const { listSourcesForMessage } = await import("@/domains/imported-sources/service");
  const { currentTurnImportedSourcesBlock } = await import("@/domains/imported-sources/turn-binding");
  const currentTurnSources = reserved.userMessageId
    ? await listSourcesForMessage(reserved.userMessageId)
    : [];
  const currentTurnBlock = currentTurnImportedSourcesBlock({
    sources: currentTurnSources.map((source) => ({
      filename: source.filename,
      family: source.family,
      userStatusLabel: source.userStatusLabel,
      status: source.status,
    })),
    textualInstruction: Boolean(content.trim()),
    referencedExisting: resolvedReferences.length > 0,
  });
  if (currentTurnBlock) contextSnippets.push(currentTurnBlock);
  if (reserved.userMessageId) {
    contextSnippets.push(
      `Message courant du Pilote : ${reserved.userMessageId}. Le texte de ce message est transmis à part. Cet identifiant est la référence canonique de ce tour. Une recherche historique n'est pas nécessaire pour le retrouver. Une consultation historique reste possible lorsqu'un message antérieur est réellement utile.`,
    );
  }
  const noraUserText = content.trim()
    ? content
    : currentTurnSources.length > 0
      ? "(Le Pilote a transmis des pièces sans instruction textuelle. Voir les pièces attestées de ce tour.)"
      : content;
  continuityConductorObservation.lines = contextSnippets;

  // F4: pre-Nora context ONLY feeds generation. Post-qual preferred ids are resume hints,
  // never claimed as having nourished the reply already produced.
  const knowledgeForNora = prep.knowledge;
  const priorAttemptIds = prep.priorIds;
  const mobilizedAttemptIds = mergeMobilizedAttemptIds({
    directSelection: selectionBinding,
    priorAttemptIds,
    knowledgeAttemptIds: knowledgeForNora.mobilizedRealizationAttemptIds,
  });
  let knowledgeResumeHints: Awaited<ReturnType<typeof selectRelevantKnowledgeContext>> | null =
    null;

  const docSnippets = prep.docsListed;

  // SEM/TV: Nora qualifies first; same-turn D5/D6 runs after structured qualification.
  // Prior-turn D5/D6 facts still arrive via buildNoraPilotageContext projection only.
  const pilotageCtx = prep.pilotage;

  // E08 — owner publication facts for follow-up verification (branch/path/SHA/PR).
  // Read-only D8 projection; never invents merge. Bounded to avoid context bloat.
  const publicationOwnerSnippets = prep.publications;

  let reply;
  let preparedContract: TurnResult["preparedContract"] = null;
  let contractPreparation: TurnResult["contractPreparation"] = null;
  let realizationBilan: TurnResult["realizationBilan"] = null;
  let pendingContractArgs: Record<string, unknown> | null = null;
  let admittedContractFingerprint: string | null = null;
  let admittedContractProduction: import("./cursor-contract-production-tool").CursorContractProductionArgs | null = null;
  let cognitiveWorkMeta: TurnResult["cognitiveWork"] = null;
  try {
    // C1 — announce Nora work (ANNOUNCED ≠ OBSERVED). Best-effort; never blocks the turn.
    try {
      const { appendActivityEvent } = await import("./activity-projection");
      {
        // Neutral provisional objective — never reformulate the Pilote prompt as activity.
        const summary = "Orientation du travail à partir de la demande du Pilote";
        await appendActivityEvent({
          conversationId: reserved.conversationId,
          turnCommandId: reserved.commandId,
          ownerPilotId: pilotId,
          generationId: null,
          phase: "nora.objective",
          nature: "ANNOUNCED",
          status: "RUNNING",
          summary,
          detail: { objective: summary, kind: "OBJECTIVE", provisional: true },
          ownerToken: reserved.ownerToken,
        });
      }
    } catch {
      /* activity is observational — turn continues */
    }
    // Heartbeat during long provider work so stale lease does not falsely orphan an active run.
    const leasePulse = setInterval(() => {
      void touchTurnLease(reserved.commandId, reserved.ownerToken);
    }, 60_000);
    // C16/C17 — cognitive conductor with semantic/technical work attachment.
    let cognitiveWorkId: string | null = null;
    try {
      // C19: expire abandoned RUNNING leases before attachment / generate.
      try {
        const { reconcileStaleRunningCognitiveWorks } = await import("./cognitive-work");
        await reconcileStaleRunningCognitiveWorks({
          pilotId,
          preparationId,
        });
      } catch {
        /* reconciliation best-effort */
      }
      // D2 — conserve of a sealed candidate must not re-run a costly investigation.
      // Body authority remains the pdoc; this path only supplies REVISE qualification.
      const conserveFocus = opts?.documentFocus;
      // Explicit human conserve: exact DOC_CONSERVE_PROPOSAL + sealed candidate on focus.
      // Freeform validation text never enters this path.
      const conserveOnly =
        Boolean(conserveFocus?.pendingCandidateId) &&
        Boolean(conserveFocus?.documentId) &&
        isConserveProposalTransmit(content);
      let turn: Awaited<ReturnType<typeof runNoraCognitiveTurn>>;
      if (conserveOnly && conserveFocus?.documentId) {
        const policy = buildCognitivePolicy(content, undefined, {
          profileHint: "simple",
          effortHint: "low",
        });
        const qualification = buildConserveOnlyQualification({
          documentId: conserveFocus.documentId,
        });
        turn = {
          content: qualification.replyDraft,
          status: "COMPLETE",
          generationId: `conserve-${reserved.commandId}`,
          mode: "deterministic-fixture",
          policy,
          modelRequested: policy.modelRequested,
          modelApplied: null,
          effortRequested: policy.effortRequested,
          effortApplied: null,
          attempts: [
            {
              attemptId: `conserve-${reserved.commandId}`,
              kind: "non_stream",
              outcome: "SUCCESS",
              notes: "CONSERVE_ONLY_NO_PROVIDER",
              providerContacted: "NO",
            },
          ],
          toolCallsObserved: 0,
          d4CharsReturned: 0,
          observedToolSources: [],
          qualification,
          conductor: {
            workId: "",
            revision: 0,
            segmentsRun: 0,
            resumed: false,
            suspended: false,
            suspendReason: null,
            investigation: {
              intentSummary: qualification.goal,
              desiredOutcome: qualification.desiredOutcome,
              constraints: [],
              risks: [],
              profileHint: "simple",
              questions: [],
              sources: [],
              contradictions: [],
              exclusions: [],
              remainingWork: [],
              sufficiency: "SUFFICIENT",
              contractReady: false,
              contractReadyBlockedReason: "CONSERVE_ONLY",
            },
            production: { kind: "REPLY", status: "COMPLETE", parts: [] },
          },
        };
        cognitiveWorkId = null;
      } else {
        turn = await runNoraCognitiveTurn({
          pilotId,
          preparationId,
          projectId: ctx.project?.id ?? null,
          conversationId: reserved.conversationId,
          turnCommandId: reserved.commandId,
          forceNewWork: opts?.forceNewCognitiveWork === true,
          workId: opts?.cognitiveWorkId ?? null,
          objective: noraUserText.slice(0, 2000),
          userText: noraUserText,
          contextSnippets,
          knowledgeSnippets: [
            ...knowledgeForNora.snippets,
            ...docSnippets,
            ...publicationOwnerSnippets,
          ],
          pilotageSnippets: pilotageCtx.snippets,
          ckiDelivery: pilotageCtx.ckiDelivery,
          generateReply: opts?.generateReply,
          toolScope: {
            pilotId,
            preparationId,
            operationId: reserved.operationId,
            projectId: ctx.project?.id,
            attemptId: continuity?.status === "authorized" ? continuity.attemptId : undefined,
            snapshotRef: continuity?.status === "authorized" ? continuity.snapshotRef : undefined,
            activityContext: {
              conversationId: reserved.conversationId,
              turnCommandId: reserved.commandId,
              ownerPilotId: pilotId,
              ownerToken: reserved.ownerToken,
              clientTurnKey,
            },
          },
        });
        cognitiveWorkId = turn.conductor.workId || null;
      }
      reply = turn;
      const isolatedProposal = reply.qualification
        ? documentProposalIsolationReason(reply.qualification)
        : null;
      if (isolatedProposal && reply.qualification) {
        const kept = { ...reply.qualification };
        delete kept.documentProposal;
        reply = {
          ...reply,
          content: stripContractualDocumentFences(reply.content),
          qualification: kept,
        };
      }
      // C20 / ML5 Option B: consolidated cognitive DOCUMENT body is the canonical
      // content when it belongs to the *current* documentary production.
      // Never silently replace a revise/create proposal with an APPEND that still
      // carries a prior completed document from the same cognitive work.
      const consolidated = turn.conductor.production;
      if (
        !isolatedProposal &&
        consolidated?.kind === "DOCUMENT" &&
        consolidated.contentMarkdown?.trim() &&
        reply.qualification
      ) {
        const limits = consolidated.limits ?? [];
        const appendFromPrior =
          limits.includes("MERGE_MODE_APPEND") &&
          !limits.some((l) => String(l).startsWith("DOCUMENTARY_PRODUCTION_NEW:"));
        const noraBody = reply.qualification.documentProposal?.contentMarkdown?.trim() || "";
        const isRevise = (reply.qualification.intents ?? []).some(
          (i) => i.capabilityId === "d4.revise_document",
        );
        const preferNoraProposal = Boolean(noraBody) && isRevise && appendFromPrior;
        if (!preferNoraProposal) {
          const fromProposal = reply.qualification.documentProposal?.title?.trim() || "";
          const fromPart = consolidated.parts[0]?.title?.trim() || "";
          const partIsSynthetic = /^document-part-\d+$/i.test(fromPart);
          const h1 =
            /^#\s+(.+?)(?:\r?\n|$)/.exec(consolidated.contentMarkdown)?.[1]?.trim() || "";
          const title =
            (fromProposal && !/^document-part-\d+$/i.test(fromProposal) ? fromProposal : "") ||
            h1 ||
            (!partIsSynthetic ? fromPart : "") ||
            "Document";
          reply = {
            ...reply,
            qualification: {
              ...reply.qualification,
              documentProposal: {
                title,
                contentMarkdown: consolidated.contentMarkdown,
                ...(reply.qualification.documentProposal?.mergeMode
                  ? { mergeMode: reply.qualification.documentProposal.mergeMode }
                  : {}),
              },
            },
          };
        }
      }
      cognitiveWorkMeta = turn.conductor.workId
        ? {
            workId: turn.conductor.workId,
            revision: turn.conductor.revision,
            segmentsRun: turn.conductor.segmentsRun,
            resumed: turn.conductor.resumed,
            suspended: turn.conductor.suspended,
            suspendReason: turn.conductor.suspendReason,
          }
        : null;
      try {
        const { appendActivityEvent, terminalObjectiveActivity } = await import(
          "./activity-projection"
        );
        const { publicQualificationGoal } = await import("./activity-labels");
        const expressedGoal = publicQualificationGoal(reply.qualification?.goal, content);
        const objectiveTerminal = terminalObjectiveActivity({
          replyStatus: reply.status,
          suspended: turn.conductor.suspended,
          suspendReason: turn.conductor.suspendReason,
        });
        // Close provisional objective — do not announce a redundant « réponse disponible ».
        await appendActivityEvent({
          conversationId: reserved.conversationId,
          turnCommandId: reserved.commandId,
          ownerPilotId: pilotId,
          generationId: reply.generationId ?? null,
          phase: "nora.objective",
          nature: objectiveTerminal.nature,
          status: objectiveTerminal.status,
          summary: expressedGoal ?? objectiveTerminal.summary,
          detail: expressedGoal
            ? { objective: expressedGoal, kind: "OBJECTIVE", provisional: false }
            : undefined,
          ownerToken: reserved.ownerToken,
        });
      } catch {
        /* activity observational */
      }
      // CA-01 / C14 — bridge investigation → DRAFT when semantic qualification asks for it.
      // Never READY here; never lexical intent; never a second preparation engine.
      if (ctx.project?.id && reply.qualification) {
        // Hoisted for catch diagnostics (const inside try is invisible to catch).
        let structuredInstruction = "";
        let structuredCriteria: string[] = [];
        let prepareRequested = false;
        try {
          const { canonicalContractProduction, canonicalContractOperationFingerprint } = await import(
            "./cursor-contract-production-tool"
          );
          // The typed tool is the only preparation. A final-envelope intent
          // does not create a contract, and a failed envelope does not drop
          // a tool call that already satisfies its own schema.
          const canonical = canonicalContractProduction(reply.cursorContractProduction);
          const wantsPrepare = Boolean(canonical);
          prepareRequested = wantsPrepare;
          if (canonical) {
            admittedContractProduction = canonical;
            admittedContractFingerprint = canonicalContractOperationFingerprint(canonical);
          }
          const thisTurnInstruction = canonical?.productionInstruction.trim() ?? "";
          const thisTurnCriteriaRaw = canonical?.acceptanceCriteria ?? [];
          const thisTurnCriteria = Array.isArray(thisTurnCriteriaRaw)
            ? thisTurnCriteriaRaw.filter(
                (c): c is string => typeof c === "string" && c.trim().length > 0,
              )
            : [];
          // Enrichment only after prepare is established for this turn.
          structuredInstruction = thisTurnInstruction;
          structuredCriteria = thisTurnCriteria;
          // RB-16: contract N/A is not LIMITED — only emit prepare diagnostics when
          // a contract was actually requested (wantsPrepare). No parasite DRAFT.
          if (continuityMutationHook.beforeEffect) await continuityMutationHook.beforeEffect();
          if (hintedAttempt && ctx.project?.id) {
            continuity = await resolveRealizationContinuityContext({
              pilotId,
              projectId: ctx.project.id,
              attemptId: hintedAttempt,
              observedSnapshotRef: opts?.realizationAttachment?.observedSnapshotRef ?? null,
              observedQualificationId: opts?.realizationAttachment?.observedQualificationId ?? null,
            });
          }
          if (wantsPrepare) {
            const observedSources = Array.isArray(reply.observedToolSources)
              ? reply.observedToolSources
              : [];
            const production = reply.cursorContractProduction;
            const operation = production?.realizationOperation ?? null;
            const corrective = operation === "corrective";
            const continuityUsable = continuity?.status === "authorized";
            const filiated = Boolean(continuityUsable && corrective);
            pendingContractArgs = {
              pilotId,
              projectId: ctx.project.id,
              preparationId,
              conversationId: reserved.conversationId,
              turnCommandId: reserved.commandId,
              ownerToken: reserved.ownerToken,
              userText: content,
              assistantText: reply.content,
              qualification: reply.qualification,
              observedSources,
              attemptPrepare:
                (!corrective || filiated) &&
                operation !== "discuss" &&
                operation !== "consult" &&
                operation !== "investigate" &&
                production?.applicability !== "unchanged_applicable",
              sourceTurnCommandId: reserved.commandId,
              workId: turn.conductor.workId,
              workRevision: turn.conductor.revision,
              investigationOverride: turn.conductor.investigation,
              productionInstruction:
                filiated && continuity
                  ? `Résultat d'origine ${continuity.attemptId}, contrat ${continuity.contractId ?? "absent"} version ${continuity.contractVersion ?? "absente"}, snapshot ${continuity.snapshotRef ?? "absent"}.\n${structuredInstruction || ""}`.trim()
                  : structuredInstruction || null,
              acceptanceCriteria: structuredCriteria,
              realizationOperation: filiated ? "corrective" : corrective ? null : operation,
              contractKey: production?.contractKey ?? null,
              interventionId: production?.interventionId ?? null,
              originContractId: filiated
                ? (continuity?.contractId ?? null)
                : (production?.originContractId ?? null),
              originAttemptId: filiated
                ? (continuity?.attemptId ?? null)
                : (production?.originAttemptId ?? null),
              title: production?.title ?? null,
              realizationSources: production?.realizationSources ?? null,
              willDo: production?.willDo ?? null,
              willNotDo: production?.willNotDo ?? null,
              expectedResult: production?.expectedResult ?? null,
              pilotControl: production?.pilotControl ?? null,
              mission: production?.mission ?? null,
              perimeter: production?.perimeter ?? null,
              productionExclusions: production?.exclusions ?? null,
              productionRisks: production?.risks ?? null,
              expectedProofs: production?.expectedProofs ?? null,
              capabilitiesNeeded: production?.capabilitiesNeeded ?? null,
              permissionsNeeded: production?.permissionsNeeded ?? null,
              stopConditions: production?.stopConditions ?? null,
              reversibilityLimits: production?.reversibilityLimits ?? null,
              applicability: production?.applicability ?? null,
              contractId: production?.contractId ?? null,
              gitNeed: production?.gitNeed ?? null,
              gitEffect: production?.gitEffect ?? null,
              repositoryFullName: production?.repositoryFullName ?? null,
              baseRef: production?.baseRef ?? null,
              workBranch: production?.workBranch ?? null,
              canonicalProduction: canonical,
            };
          }
        } catch (bridgeErr) {
          if (prepareRequested) {
            contractPreparation = {
              recorded: false,
              contractId: null,
              version: null,
              status: null,
              reason:
                bridgeErr instanceof Error
                  ? bridgeErr.message.slice(0, 400)
                  : "Préparation du contrat interrompue.",
            };
          }
          // C18: never swallow silently — DRAFT failure must be observable.
          try {
            const { appendActivityEvent } = await import("./activity-projection");
            await appendActivityEvent({
              conversationId: reserved.conversationId,
              turnCommandId: reserved.commandId,
              ownerPilotId: pilotId,
              phase: "nora.contract.prepare",
              nature: "UNCERTAIN",
              status: "FAILED",
              summary: "Échec bridge contrat DRAFT — exception propriétaire",
              detail: {
                operation: `contract-prepare:${reserved.commandId}`,
                errorName:
                  bridgeErr instanceof Error ? bridgeErr.name : "unknown",
                errorMessage:
                  bridgeErr instanceof Error
                    ? bridgeErr.message.slice(0, 400)
                    : String(bridgeErr).slice(0, 400),
                hasStructuredInstruction: structuredInstruction.length > 0,
                criteriaCount: structuredCriteria.length,
              },
              ownerToken: reserved.ownerToken,
            });
          } catch {
            /* observational */
          }
        }
        if (continuity?.status === "authorized") {
          try {
            await capitalizeResolvedRealization({
              pilotId,
              preparationId,
              context: continuity,
              turnFence: { commandId: reserved.commandId, ownerToken: reserved.ownerToken },
            });
          } catch {
            /* a capitalization refusal does not invent a decision or block the reply */
          }
        }
      }
    } finally {
      clearInterval(leasePulse);
      // Conductor owns claim/checkpoint/release; no systematic SUSPENDED here.
      void cognitiveWorkId;
    }
  } catch {
    // SEM order: Nora runs before same-turn D5/D6, so a provider failure here
    // cannot have produced a same-turn HumanDecision. Prior-turn recovery stays
    // on the reconstitution path below.
    const unknownPayload: TurnResult = {
      userMessageId: reserved.userMessageId,
      assistantMessageId: null,
      operationId: reserved.operationId,
      requestId,
      status: "UNKNOWN",
      idempotentReplay: false,
      humanDecisionCreated: false,
      pilotageEffect: null,
      noraMode: "provider-exception",
    };
    try {
      await markTurnUnknown(
        reserved.commandId,
        "PROVIDER_EXCEPTION",
        reserved.ownerToken,
        JSON.stringify(unknownPayload),
      );
    } catch {
      /* ownership may already be lost — still return reconstituted truth below */
    }
    emitObs({
      event_name: "d3.turn.unknown",
      component: "d3.conversation",
      request_id: requestId,
      operation_id: reserved.operationId,
      outcome: "UNKNOWN",
      error_category: "PROVIDER_EXCEPTION",
    });
    const unknownRow = (
      await db
        .select({ resultJson: conversationTurnCommands.resultJson })
        .from(conversationTurnCommands)
        .where(eq(conversationTurnCommands.id, reserved.commandId))
        .limit(1)
    )[0];
    const resolved = await resolvePilotageEffectForReplay({
      pilotId,
      projectId: ctx.project?.id,
      clientTurnKey,
      userMessageId: reserved.userMessageId,
      fromJson: unknownPayload.pilotageEffect,
      humanDecisionCreated: unknownPayload.humanDecisionCreated,
      resultJson: unknownRow?.resultJson,
      semanticIntentIds: extractDurablePilotageIntentIds({
        resultJson: unknownRow?.resultJson,
      }),
    });
    return {
      ...unknownPayload,
      humanDecisionCreated: resolved.humanDecisionCreated,
      pilotageEffect: resolved.pilotageEffect,
      pilotageEffects: resolved.pilotageEffects,
    };
  }

  if (turnRaceHooks.afterGenerateBeforeEffects) {
    await turnRaceHooks.afterGenerateBeforeEffects();
  }

  // Test-only injection: swap assistant text before contractual extraction / D4.
  if (turnRaceHooks.replaceNoraAssistantText && reply.status === "COMPLETE") {
    reply = {
      ...reply,
      content: turnRaceHooks.replaceNoraAssistantText(reply.content),
    };
  }

  // Ownership may have been revoked/reconciled during generation — no COMPLETE, no D4.
  if (!(await requireTurnOwnership(reserved.commandId, reserved.ownerToken))) {
    emitObs({
      event_name: "d3.turn.ownership_lost",
      component: "d3.conversation",
      request_id: requestId,
      operation_id: reserved.operationId,
      generation_id: reply.generationId,
      outcome: "UNKNOWN",
      error_category: "OWNERSHIP_LOST_AFTER_GENERATE",
    });
    return {
      operationId: reserved.operationId,
      requestId,
      status: "UNKNOWN",
      generationId: reply.generationId,
      userMessageId: reserved.userMessageId,
      assistantMessageId: null,
      idempotentReplay: false,
      humanDecisionCreated: false,
      noraMode: reply.mode,
    };
  }

  // Bind generationId while ownership holds so D4 provenance + UNKNOWN reconstitution share one key.
  await bindTurnGenerationId(reserved.commandId, reserved.ownerToken, reply.generationId);

  const qualification: NoraTurnQualification =
    reply.qualification ?? unavailableQualification("MISSING_QUALIFICATION", reply.content);

  // TV-04 / T-03 — durable qualification before first owner mutation; applied required.
  const bilanAdmission = await admittedBilanOperation(reply.realizationBilan, reserved.commandId);
  const stashed = await stashTurnQualification({
    commandId: reserved.commandId,
    ownerToken: reserved.ownerToken,
    qualificationJson: JSON.stringify(qualification),
    canonicalContractOperation:
      admittedContractProduction && admittedContractFingerprint
        ? {
            commandId: reserved.commandId,
            fingerprint: admittedContractFingerprint,
            production: admittedContractProduction,
          }
        : null,
    canonicalBilanOperation: reply.status === "COMPLETE" ? bilanAdmission : null,
  });
  if (stashed.applied && pendingContractArgs && admittedContractFingerprint && ctx.project?.id) {
    if (await requireTurnOwnership(reserved.commandId, reserved.ownerToken)) {
      try {
        const { bridgeNoraTurnToContractPreparation } = await import("./nora-contract-bridge");
        const bridge = await bridgeNoraTurnToContractPreparation({
          ...(pendingContractArgs as Parameters<typeof bridgeNoraTurnToContractPreparation>[0]),
          admittedFingerprint: admittedContractFingerprint,
          turnFence: {
            commandId: reserved.commandId,
            ownerToken: reserved.ownerToken,
            beforeFenceCheck: turnRaceHooks.beforeContractFence,
          },
        });
        preparedContract = bridge.prepared;
        let recordedTitle: string | null = null;
        if (preparedContract?.contractId) {
          try {
            const { getTechnicalContract } = await import("@/domains/execution/technical-contract");
            recordedTitle =
              (await getTechnicalContract({
                pilotId,
                projectId: ctx.project.id,
                contractId: preparedContract.contractId,
              })).body.title?.trim() || null;
          } catch {
            recordedTitle = null;
          }
        }
        contractPreparation = {
          recorded: Boolean(preparedContract?.contractId),
          contractId: preparedContract?.contractId ?? null,
          version: preparedContract?.version ?? null,
          status: preparedContract?.status ?? null,
          reason: preparedContract
            ? null
            : bridge.blockedReason ?? "La préparation n'a pas abouti.",
          mandateNote: bridge.mandateNote ?? null,
          title: recordedTitle,
          fingerprint: preparedContract?.fingerprint ?? null,
        };
      } catch (bridgeErr) {
        contractPreparation = {
          recorded: false,
          contractId: null,
          version: null,
          status: null,
          reason: bridgeErr instanceof Error ? bridgeErr.message.slice(0, 400) : "Préparation du contrat interrompue.",
        };
      }
    } else {
      contractPreparation = {
        recorded: false,
        contractId: null,
        version: null,
        status: null,
        reason: "Propriété du tour perdue — aucune matérialisation.",
      };
    }
  }

  if (stashed.applied && reply.status === "COMPLETE" && reply.realizationBilan && ctx.project?.id) {
    const captured = reply.realizationBilan;
    if (await requireTurnOwnership(reserved.commandId, reserved.ownerToken)) {
      try {
        if (!bilanAdmission) {
          realizationBilan = bilanProjection({
            result: "not_written",
            attemptId: captured.attemptId,
            contentFingerprint: null,
            reason: "ADMISSION_ABSENT",
          });
        } else {
        const { writeRealizationBilan } = await import("@/domains/proofs/realization-bilan");
        const keptCoverages = new Set(["CONSULTED", "PARTIAL", "DENIED", "NOT_FOUND", "DISCOVERED", "STALE"]);
        const consulted = (reply.observedToolSources ?? [])
          .filter((source) => keptCoverages.has(source.coverage))
          .map((source) => ({
            ref: source.ref,
            kind: source.kind,
            coverage: source.coverage,
            versionOrSha: source.versionOrSha ?? null,
          }));
        const recorded = await writeRealizationBilan({
          pilotId,
          projectId: ctx.project.id,
          attemptId: bilanAdmission.attemptId,
          write: bilanAdmission.write,
          consulted,
          operationAnchor: reserved.commandId,
          turnFence: {
            commandId: reserved.commandId,
            ownerToken: reserved.ownerToken,
            beforeFenceCheck: turnRaceHooks.beforeBilanFence,
          },
        });
        realizationBilan = bilanProjection({
          result: recorded.result,
          attemptId: bilanAdmission.attemptId,
          contentFingerprint: "bilan" in recorded ? recorded.bilan?.contentFingerprint ?? null : null,
          reason: "reason" in recorded ? recorded.reason ?? null : null,
          operation: bilanAdmission.operation,
        });
        }
      } catch (bilanErr) {
        realizationBilan = bilanProjection({
          result: "not_written",
          attemptId: captured.attemptId,
          contentFingerprint: null,
          reason: bilanErr instanceof Error ? bilanErr.message.slice(0, 400) : "BILAN_WRITE_FAILED",
        });
      }
    } else {
      realizationBilan = bilanProjection({
        result: "not_written",
        attemptId: captured.attemptId,
        contentFingerprint: null,
        reason: "OWNERSHIP_LOST",
      });
    }
  }

  if (!stashed.applied) {
    emitObs({
      event_name: "d3.turn.qualification_stash_failed",
      component: "d3.conversation",
      request_id: requestId,
      operation_id: reserved.operationId,
      outcome: "FAILED",
      error_category: "QUALIFICATION_STASH_NOT_APPLIED",
    });
    try {
      await markTurnUnknown(
        reserved.commandId,
        "QUALIFICATION_STASH_NOT_APPLIED",
        reserved.ownerToken,
        JSON.stringify({
          userMessageId: reserved.userMessageId,
          assistantMessageId: null,
          operationId: reserved.operationId,
          requestId,
          status: "UNKNOWN",
          idempotentReplay: false,
          humanDecisionCreated: false,
          semanticQualificationStatus: "STASH_FAILED",
        }),
      );
    } catch {
      /* ownership may already be lost */
    }
    return {
      operationId: reserved.operationId,
      requestId,
      status: "UNKNOWN",
      generationId: reply.generationId,
      userMessageId: reserved.userMessageId,
      assistantMessageId: null,
      idempotentReplay: false,
      humanDecisionCreated: false,
      noraMode: reply.mode,
      nextTurnKind: "INCERTAIN",
      semanticQualificationStatus: "STASH_FAILED",
    };
  }

  const nextTurnKind = deriveThreadTurnKind(qualification);
  const studioProjection = projectStudioEffects(qualification);

  // F2/F4 — explicit historical base choice: server-issued authorization (not client bool).
  const historicalChoice = isHistoricalSourceChoiceTransmit(content);
  const histFocus = opts?.documentFocus ?? null;
  if (
    historicalChoice &&
    histFocus?.documentId &&
    histFocus.sourceRevisionId &&
    histFocus.observedHeadRevisionId &&
    histFocus.sourceRevisionId !== histFocus.observedHeadRevisionId
  ) {
    const authStash = await stashHistoricalSourceAuthorization({
      commandId: reserved.commandId,
      ownerToken: reserved.ownerToken,
      preparationId,
      pilotId,
      documentId: histFocus.documentId,
      sourceRevisionId: histFocus.sourceRevisionId,
      observedHeadRevisionId: histFocus.observedHeadRevisionId,
      choice: historicalChoice,
    });
    if (authStash.ok) {
      historicalAuthorizationOut = {
        authorizationId: authStash.authorization.id,
        documentId: authStash.authorization.documentId,
        sourceRevisionId: authStash.authorization.sourceRevisionId,
        observedHeadRevisionId: authStash.authorization.observedHeadRevisionId,
        choice: authStash.authorization.choice,
      };
    }
  }

  const pilotageBindings = listPilotageEffectBindings(qualification);
  const knowledgeHints = extractKnowledgeSelectionHints(qualification);
  if (
    knowledgeHints.acquisIds.length ||
    knowledgeHints.openPointIds.length ||
    knowledgeHints.subjectIds.length
  ) {
    // E2 A.4 — pass projectId so resume reactivation / DERIVED_HIT can run (mirror pre-Nora).
    knowledgeResumeHints = await selectRelevantKnowledgeContext(pilotId, preparationId, content, {
      projectId: ctx.project?.id ?? null,
      preferredAcquisIds: knowledgeHints.acquisIds,
      preferredOpenPointIds: knowledgeHints.openPointIds,
      preferredSubjectIds: knowledgeHints.subjectIds,
    });
  }

  // S05 — durable unresolved work (turns + missions). Client hint is UX only.
  const siblings = await findUnresolvedSiblingTurns({
    conversationId: ctx.conversation.id,
    ownerPilotId: pilotId,
    excludeClientTurnKey: clientTurnKey,
  });
  const clientPendingHint = opts?.unresolvedPendingClientTurnKey?.trim() || null;
  const missionsByKey = await loadLatestMissionsByIntentKey(ctx.conversation.id);
  const unresolvedMissions = [...missionsByKey.values()].filter((m) =>
    ["AWAITING_PILOT_ACT", "AWAITING_PILOT_AUTH", "AWAITING_CLARIFICATION", "ACTIVE"].includes(
      m.status,
    ),
  );
  // ACTIVE only blocks when a step is still WAITING/PENDING (real unfinished work).
  const blockingMission =
    unresolvedMissions.find((m) =>
      m.status === "ACTIVE"
        ? m.steps.some((s) => s.status === "WAITING" || s.status === "PENDING")
        : true,
    ) ?? null;

  // UAT-GIT-PUB-01 — clarifying replies (path / go) must resume the open publication
  // AWAITING_CLARIFICATION mission instead of being S05-blocked against it.
  const publicationClarificationResume = isPublicationPathClarificationResume({
    blockingMission,
    wantsPublish: studioProjection.publication.wantsPublish,
  });
  const clarifyingPublicationMission = publicationClarificationResume
    ? blockingMission
    : null;

  const applyPendingGate =
    nextTurnKind === "INTENTION_EFFET" || nextTurnKind === "INCERTAIN";
  // R-02 — durable comparable identities only (never USER text / title / lexical).
  // Clarification resume reuses the awaiting mission key (same publication intention).
  const publicationMissionIntentKey =
    clarifyingPublicationMission?.clientIntentKey?.trim() ||
    carriedMission?.clientIntentKey?.trim() ||
    clientTurnKey;
  const currentMissionKeys = missionCorrelationKeys(publicationMissionIntentKey);
  const currentCorrelationKeys = buildTurnCorrelationKeys({
    commandId: reserved.commandId,
    operationId: reserved.operationId,
    userMessageId: reserved.userMessageId,
    clientTurnKey,
    clientCorrelationSalt: opts?.correlationKey?.trim() || null,
    bindingCorrelationKeys: [],
    businessClientCommandKey: conversationalCommandKey(clientTurnKey),
    missionKeys: [currentMissionKeys.document, currentMissionKeys.publication],
  });
  const siblingEvidence: S05SiblingEvidence[] = await Promise.all(
    siblings.map(async (s) => {
      const parsed = parseSiblingResultEvidence(s.resultJson);
      const siblingMission = missionCorrelationKeys(s.clientTurnKey);
      const ownerEffectsFound = await probeSiblingOwnerEffects({
        pilotId,
        preparationId,
        projectId: ctx.project?.id ?? null,
        sibling: {
          commandId: s.id,
          clientTurnKey: s.clientTurnKey,
          userMessageId: s.userMessageId,
          operationId: s.operationId,
          bindingCorrelationKeys: parsed.bindingCorrelationKeys,
        },
      });
      return {
        id: s.id,
        clientTurnKey: s.clientTurnKey,
        status: s.status,
        createdAtMs: s.createdAt.getTime(),
        qualificationStatus: parsed.qualificationStatus,
        qualification: parsed.qualification,
        documentSaveStatus: parsed.documentSaveStatus,
        pilotageEffectAttempted: parsed.pilotageEffectAttempted,
        humanDecisionCreated: parsed.humanDecisionCreated,
        ownerEffectsFound,
        correlationKeys: buildTurnCorrelationKeys({
          commandId: s.id,
          operationId: s.operationId,
          userMessageId: s.userMessageId,
          clientTurnKey: s.clientTurnKey,
          bindingCorrelationKeys: parsed.bindingCorrelationKeys,
          businessClientCommandKey: conversationalCommandKey(s.clientTurnKey),
          missionKeys: [siblingMission.document, siblingMission.publication],
        }),
      };
    }),
  );
  const siblingPolicy = evaluateS05SiblingPolicy({
    siblings: siblingEvidence,
    current: {
      correlationKeys: currentCorrelationKeys,
      requestsOwnerEffect: applyPendingGate,
    },
    clientPendingHint,
    applyPendingGate,
  });

  let pendingEffectBlocked = false;
  let pendingBlockReason: string | undefined;
  let allowOwnerEffects = true;
  const blockingSiblingKey = siblingPolicy.primaryBlockingKey;
  const blockingSibling =
    siblings.find((s) => s.clientTurnKey === blockingSiblingKey) ?? null;

  if (applyPendingGate) {
    if (siblingPolicy.pendingEffectBlocked) {
      allowOwnerEffects = false;
      pendingEffectBlocked = true;
      pendingBlockReason = siblingPolicy.pendingBlockReason;
    }
    // A mission is continuity for Nora, not a global veto on later authorized effects.
    // In-flight turn commands stay on the sibling policy above. Resource conflicts
    // stay on the owner (correlation, fingerprint, claim). Clarification resume
    // still reuses the same publication intention when the path was the open question.
    if (publicationClarificationResume && clarifyingPublicationMission) {
      emitObs({
        event_name: "d3.mission.publication_clarification_resume",
        component: "d3.mission_continuity",
        request_id: requestId,
        operation_id: reserved.operationId,
        outcome: "PARTIAL",
        meta: {
          resumed_mission_key: clarifyingPublicationMission.clientIntentKey,
          current_turn_key: clientTurnKey,
          has_path: Boolean(studioProjection.publication.targetPath),
        },
      });
    }
  }

  if (pendingEffectBlocked) {
    emitObs({
      event_name: "d3.turn.s05_pending_block",
      component: "d3.conversation",
      request_id: requestId,
      operation_id: reserved.operationId,
      outcome: "PARTIAL",
      meta: {
        pending_client_turn_key: blockingSibling?.clientTurnKey ?? null,
        pending_status: blockingSibling?.status ?? null,
        pending_block_reason: pendingBlockReason ?? null,
        // Primitive summary only — emitObs allowlists scalar meta (QA-19).
        sibling_risks_summary: siblingPolicy.classifications
          .map((c) => `${c.clientTurnKey}:${c.status}:${c.risk}`)
          .join("|")
          .slice(0, 500),
        sibling_blocker_count: siblingPolicy.classifications.filter((c) =>
          ["ACTIVE_EFFECT_RISK", "UNKNOWN_EFFECT_RISK", "SAME_INTENT"].includes(c.risk),
        ).length,
        mission_status: blockingMission?.status ?? null,
        mission_key: blockingMission?.clientIntentKey ?? null,
        next_turn_kind: nextTurnKind,
        client_hint_ignored_as_authority: true,
      },
    });
  }
  // DIALOGUE_INDEPENDANT may answer without métier mutations that bypass A.

  let capitalisation: Awaited<ReturnType<typeof maybeCapitalizeFromExchange>> = {
    capitalisations: [],
    selectionMethod: "semantic-proposals",
    selectionLimit:
      "SEM-02: capitalisation depuis propositions Nora typées (d4.record_knowledge).",
    humanDecisionCreated: false,
    ownershipLost: false,
  };
  let capitalisationError: string | undefined;
  let ownershipLostBeforeD4 = false;

  // Option B (ARCH-01…05) — unified D3 conduction of qualified integrated effects
  // (d4.record_knowledge / d5 / d6): dependency + owner-result waves, not fixed phases.
  const ownerOutcomeByIntentId = new Map<string, string>();
  /** @deprecated alias — kept for crossCapOutcomeFromCapitalisations call sites / OBS. */
  const crossCapOutcomeByIntentId = ownerOutcomeByIntentId;
  const knowledgeEffectRecords: TurnKnowledgeEffect[] = [];
  const knowledgeEffectByIntentId = new Map<string, TurnKnowledgeEffect>();
  const recordKnowledgeEffect = (row: TurnKnowledgeEffect) => {
    knowledgeEffectByIntentId.set(row.semanticIntentId, row);
    const existing = knowledgeEffectRecords.findIndex(
      (r) =>
        r.semanticIntentId === row.semanticIntentId &&
        (r.proposalKind ?? null) === (row.proposalKind ?? null),
    );
    if (existing >= 0) knowledgeEffectRecords[existing] = row;
    else knowledgeEffectRecords.push(row);
  };
  let knowledgeEffectsConducted = false;
  /** IntentId → durable subj_* created earlier this turn (cross-wave continuity). */
  const createdSubjectByIntentId = new Map<string, string>();
  const createdAcquisByIntentId = new Map<string, string>();
  // Mint assistant id before any D4 so provenance can reference the future ASSISTANT message.
  const assistantMessageIdForEffects = newId("msg");
  const pilotageIntentIds = intentIdsFromPilotageBindings(pilotageBindings);
  const intentDependsOn = new Map(
    qualification.intents.map((i) => [i.id, i.dependsOn] as const),
  );
  const bindingByIntentId = new Map(
    pilotageBindings.map((b) => [b.intentId, b] as const),
  );
  refuseUnestablishedHumanActs(qualification);
  let isolatedDocumentRefusal = false;
  for (const refusal of qualification.intentAdmissionRefusals ?? []) {
    ownerOutcomeByIntentId.set(refusal.intentId, "REFUSED");
    if (refusal.reason.startsWith("DOCUMENT_PROPOSAL_INVALID:")) {
      isolatedDocumentRefusal = true;
      continue;
    }
    if (refusal.reason.startsWith("HUMAN_ACT_EXPLICIT:")) {
      pilotageEffectRecords.push({
        attempted: false,
        intentClarity: "AMBIGUOUS",
        status: "NOT_EXECUTED",
        reasonCode: "HUMAN_ACT_EXPLICIT",
        reason:
          "Cet acte modifie une protection de gouvernance. Il se confirme dans le pilotage, sur la cible exacte. Aucune modification n'a été enregistrée.",
        decisionId: null,
        source: "none",
        semanticIntentId: refusal.intentId,
        operation: qualification.intents.find((row) => row.id === refusal.intentId)?.parameters
          .pilotageOperation,
      });
      continue;
    }
    if (refusal.reason.startsWith("HUMAN_ACT_")) {
      const code = refusal.reason.split(":")[0] ?? "HUMAN_ACT_REQUIRED";
      pilotageEffectRecords.push({
        attempted: false,
        intentClarity: code === "HUMAN_ACT_AMBIGUOUS" ? "AMBIGUOUS" : "CLEAR",
        status: "NOT_EXECUTED",
        reasonCode: code,
        reason: humanActRefusalText(code),
        decisionId: null,
        source: "none",
        semanticIntentId: refusal.intentId,
        operation: qualification.intents.find((row) => row.id === refusal.intentId)?.parameters
          .pilotageOperation,
      });
      continue;
    }
    const dependencyBlocked = refusal.reason.startsWith("ADMISSION_DEPENDENCY_BLOCKED:");
    const intent = qualification.intents.find((row) => row.id === refusal.intentId);
    const reason = dependencyBlocked
      ? `Effet non exécuté : il dépend d'une intention non admise (${refusal.reason}).`
      : `Opération de gouvernance absente (${refusal.reason}). Aucune décision n'est déduite du nom de l'intention.`;
    if (dependencyBlocked && intent && integratedEffectFamily(intent.capabilityId) === "knowledge") {
      recordKnowledgeEffect(
        knowledgeEffectNotExecuted({
          intentId: refusal.intentId,
          status: "NOT_EXECUTED",
          reason,
          reasonCode: "ADMISSION_DEPENDENCY_BLOCKED",
          proposalKind: null,
        }),
      );
      continue;
    }
    pilotageEffectRecords.push({
      attempted: false,
      intentClarity: "CLEAR",
      status: "NOT_EXECUTED",
      reasonCode: dependencyBlocked
        ? "ADMISSION_DEPENDENCY_BLOCKED"
        : "PILOTAGE_OPERATION_REQUIRED",
      reason,
      decisionId: null,
      source: "none",
      semanticIntentId: refusal.intentId,
      operation: intent?.parameters.pilotageOperation,
    });
  }
  const integratedHits = listIntegratedEffectIntents(qualification);
  const integratedOrdered = orderIntegratedEffectIntents(qualification, integratedHits);
  const integratedIds = new Set(integratedOrdered.map((i) => i.id));
  const familyById = new Map(
    integratedOrdered.map((i) => [i.id, integratedEffectFamily(i.capabilityId)!] as const),
  );
  const allKnowledgeProposals = extractKnowledgeProposals(qualification);
  const proposalKindByIntentId = new Map(
    allKnowledgeProposals.map((p) => [p.intentId, p.kind] as const),
  );
  const interruptedWithDocumentEarly =
    reply.status === "INTERRUPTED" &&
    Boolean(cognitiveWorkMeta?.suspended) &&
    extractContractualDocumentProposal(reply.content).ok;
  const conversationalRestitutionForEffects =
    Boolean(qualification.replyDraft?.trim()) ||
    extractContractualDocumentProposal(reply.content).ok ||
    interruptedWithDocumentEarly;
  const replyAllowsKnowledgeEffects =
    (reply.status === "COMPLETE" && conversationalRestitutionForEffects) ||
    interruptedWithDocumentEarly;

  if (
    allowOwnerEffects &&
    integratedOrdered.length > 0 &&
    (await requireTurnOwnership(reserved.commandId, reserved.ownerToken))
  ) {
    const pending = new Set<string>();
    for (const intent of integratedOrdered) {
      const family = familyById.get(intent.id);
      if (family === "knowledge") {
        if (replyAllowsKnowledgeEffects) {
          pending.add(intent.id);
        } else {
          ownerOutcomeByIntentId.set(intent.id, "NOT_EXECUTED");
          recordKnowledgeEffect(
            knowledgeEffectNotExecuted({
              intentId: intent.id,
              status: "NOT_EXECUTED",
              reason:
                "Réponse non COMPLETE (et pas de document interrompu admissible) — capitalisation non lancée.",
              reasonCode: "REPLY_NOT_ADMISSIBLE",
              proposalKind: proposalKindByIntentId.get(intent.id) ?? null,
            }),
          );
        }
      } else if (family === "pilotage") {
        if (ctx.project?.id) {
          pending.add(intent.id);
        } else {
          ownerOutcomeByIntentId.set(intent.id, "NOT_EXECUTED");
          // Explicit: absence of project ≠ ownership loss.
          pilotageEffectRecords.push({
            attempted: false,
            intentClarity: "CLEAR",
            status: "NOT_EXECUTED",
            reasonCode: "NO_PROJECT_CONTEXT",
            reason:
              "Aucun projet actif — effet D5/D6 non exécuté (pas une perte d'ownership).",
            decisionId: null,
            source: "none",
            semanticIntentId: intent.id,
            operation:
              bindingByIntentId.get(intent.id) &&
              !("ambiguous" in bindingByIntentId.get(intent.id)!)
                ? (bindingByIntentId.get(intent.id) as { operation: string }).operation
                : undefined,
          });
        }
      }
    }
    const orderedIds = integratedOrdered.map((i) => i.id);
    let waveGuard = 0;
    const maxWaves = pending.size + 2;

    while (pending.size > 0 && !ownershipLostBeforeD4 && waveGuard < maxWaves) {
      waveGuard += 1;
      const plan = planIntegratedEffectWave({
        pendingIds: pending,
        orderedIds,
        dependsOn: intentDependsOn,
        outcomes: ownerOutcomeByIntentId,
        integratedIds,
      });
      for (const b of plan.blocked) {
        pending.delete(b.id);
        const family = familyById.get(b.id);
        if (family === "pilotage") {
          const binding = bindingByIntentId.get(b.id);
          if (binding && !("ambiguous" in binding)) {
            pilotageEffectRecords.push(
              dependencyBlockedPilotageEffectRecord({
                binding,
                blockReason: b.reason,
              }),
            );
          } else if (binding && "ambiguous" in binding) {
            pilotageEffectRecords.push(
              ambiguousPilotageEffectRecord({
                intentId: b.id,
                reason: binding.reason,
              }),
            );
          }
          ownerOutcomeByIntentId.set(b.id, "SKIPPED");
          emitObs({
            event_name: "d3.turn.conversational_authority",
            component: "d3.conversation",
            request_id: requestId,
            operation_id: reserved.operationId,
            outcome: "PARTIAL",
            meta: {
              attempted: false,
              intent_clarity: "CLEAR",
              semantic_gate: true,
              reason_code: "DEPENDENCY_PRECONDITION",
              reason: b.reason,
              semantic_intent_id: b.id,
              operation:
                binding && !("ambiguous" in binding) ? binding.operation : null,
              pilotage_bindings_total: pilotageBindings.length,
              unified_conduction: true,
            },
          });
        } else {
          ownerOutcomeByIntentId.set(b.id, "SKIPPED");
          recordKnowledgeEffect(
            knowledgeEffectNotExecuted({
              intentId: b.id,
              status: "NOT_EXECUTED",
              reason: b.reason,
              reasonCode: "DEPENDENCY_PRECONDITION",
              proposalKind: proposalKindByIntentId.get(b.id) ?? null,
            }),
          );
        }
      }

      if (plan.ready.length === 0) {
        // No admissible progress — fail closed without inventing ownership loss.
        for (const id of pending) {
          ownerOutcomeByIntentId.set(id, "FAILED");
          const family = familyById.get(id);
          if (family === "pilotage") {
            const binding = bindingByIntentId.get(id);
            if (binding && !("ambiguous" in binding)) {
              pilotageEffectRecords.push(
                dependencyBlockedPilotageEffectRecord({
                  binding,
                  blockReason:
                    "Aucune progression admissible restante — préconditions non satisfaites.",
                }),
              );
            }
          } else if (family === "knowledge") {
            recordKnowledgeEffect(
              knowledgeEffectNotExecuted({
                intentId: id,
                status: "FAILED",
                reason:
                  "Aucune progression admissible restante — préconditions non satisfaites.",
                reasonCode: "NO_ADMISSIBLE_PROGRESS",
                proposalKind: proposalKindByIntentId.get(id) ?? null,
              }),
            );
          }
        }
        pending.clear();
        break;
      }

      const { knowledgeIds, pilotageIds } = partitionWaveByFamily(
        plan.ready,
        familyById,
      );

      // D4 knowledge batch — peers ready together share one owner call (parent/enfant).
      if (knowledgeIds.length > 0) {
        try {
          const waveSet = new Set(knowledgeIds);
          let proposalsForWave = rewriteConfirmedAcquisRefs(
            rewriteKnowledgeProposalLocalRefs(
              allKnowledgeProposals.filter((p) => knowledgeIds.includes(p.intentId)),
              createdSubjectByIntentId,
            ),
            createdAcquisByIntentId,
          );
          // Deterministic freshness: drop proposals whose local refs remain unresolved.
          const freshProposals: typeof proposalsForWave = [];
          for (const id of knowledgeIds) {
            const proposalsForIntent = proposalsForWave.filter((p) => p.intentId === id);
            if (proposalsForIntent.length === 0) {
              ownerOutcomeByIntentId.set(id, "SKIPPED");
              pending.delete(id);
              recordKnowledgeEffect(
                knowledgeEffectNotExecuted({
                  intentId: id,
                  status: "NOT_EXECUTED",
                  reason: "Aucune proposition D4 extractible pour cette intention.",
                  reasonCode: "NO_VALID_PROPOSAL",
                  proposalKind: proposalKindByIntentId.get(id) ?? null,
                }),
              );
              continue;
            }
            let blockedFresh: string | null = null;
            for (const p of proposalsForIntent) {
              blockedFresh = unresolvedLocalSubjectRefBlockReason({
                proposal: p,
                sameWaveIntentIds: waveSet,
                integratedIds,
                createdSubjectByIntentId,
              });
              if (!blockedFresh) {
                blockedFresh = unresolvedAcquisRefBlockReason({
                  proposal: p,
                  sameWaveIntentIds: waveSet,
                  integratedIds,
                  confirmedAcquisByIntentId: createdAcquisByIntentId,
                });
              }
              if (blockedFresh) break;
            }
            if (blockedFresh) {
              ownerOutcomeByIntentId.set(id, "SKIPPED");
              pending.delete(id);
              recordKnowledgeEffect(
                knowledgeEffectNotExecuted({
                  intentId: id,
                  status: "NOT_EXECUTED",
                  reason: blockedFresh,
                  reasonCode: "STALE_OR_UNRESOLVED_REF",
                  proposalKind: proposalsForIntent[0]?.kind ?? null,
                }),
              );
              continue;
            }
            freshProposals.push(...proposalsForIntent);
          }
          proposalsForWave = freshProposals;
          const runnableIds = [
            ...new Set(proposalsForWave.map((p) => p.intentId)),
          ];
          if (proposalsForWave.length === 0) {
            // All knowledge in wave already recorded as NOT_EXECUTED above.
          } else {
            const step = await maybeCapitalizeFromExchange(pilotId, preparationId, {
              userText: content,
              assistantText: reply.content,
              generationId: reply.generationId,
              userMessageId: reserved.userMessageId,
              assistantMessageId: assistantMessageIdForEffects,
              proposals: proposalsForWave,
              consultedImportedSources: (reply.observedToolSources ?? [])
                .filter(
                  (source) =>
                    source.executedOperation === "read_imported_source" &&
                    (source.coverage === "CONSULTED" ||
                      source.coverage === "PARTIAL" ||
                      source.coverage === "VERIFIED") &&
                    source.ref.startsWith("imported_source:"),
                )
                .map((source) => ({
                  sourceId: source.ref.slice("imported_source:".length),
                  contentSha256: source.versionOrSha ?? "",
                  filename: source.title ?? source.ref,
                  coverage: source.coverage,
                }))
                .filter((source) => source.sourceId && source.contentSha256),
              priorConfirmedAcquisByIntent: createdAcquisByIntentId,
              turnFence: {
                commandId: reserved.commandId,
                ownerToken: reserved.ownerToken,
                beforeFenceCheck: turnRaceHooks.beforeD4Effect,
              },
            });
            knowledgeEffectsConducted = true;
            const subjectTitleFromOwner = (intentId: string) =>
              ownerSubjectTitleForIntent(intentId, step.capitalisations);
            capitalisation = {
              capitalisations: [
                ...capitalisation.capitalisations,
                ...step.capitalisations,
              ],
              selectionMethod: step.selectionMethod,
              selectionLimit: step.selectionLimit,
              humanDecisionCreated:
                capitalisation.humanDecisionCreated || step.humanDecisionCreated,
              ownershipLost: capitalisation.ownershipLost || step.ownershipLost,
            };
            if (step.ownershipLost) {
              ownershipLostBeforeD4 = true;
              // Preserve confirmed D4 owner outcomes from this step; only mark
              // intents without a confirmed row as SKIPPED (E2 §21.1).
              for (const id of runnableIds) {
                pending.delete(id);
                const proposalsForIntent = proposalsForWave.filter(
                  (p) => p.intentId === id,
                );
                const primary = step.capitalisations.find(
                  (c) =>
                    c.intentId === id &&
                    (c.kind === "subject" ||
                      c.kind === "acquis" ||
                      c.kind === "open_point") &&
                    (c.status === "AVAILABLE" || c.status === "OK"),
                );
                if (primary) {
                  const outcome = crossCapOutcomeFromCapitalisations({
                    intentId: id,
                    capitalisations: step.capitalisations,
                    hadProposal: proposalsForIntent.length > 0,
                    ownershipLost: false,
                    proposalKind: proposalsForIntent[0]?.kind ?? null,
                  });
                  ownerOutcomeByIntentId.set(id, outcome);
                  recordKnowledgeEffect(
                    knowledgeEffectFromCapitalisation({
                      intentId: id,
                      status: outcome,
                      proposalKind: proposalsForIntent[0]?.kind ?? null,
                      ownerRef:
                        typeof primary.id === "string" ? primary.id : null,
                      subjectTitle: subjectTitleFromOwner(id),
                      reason:
                        "reason" in primary
                          ? String((primary as { reason?: string }).reason ?? "") ||
                            null
                          : null,
                      attempted: true,
                    }),
                  );
                  if (
                    primary.kind === "subject" &&
                    typeof primary.id === "string" &&
                    primary.id.startsWith("subj_")
                  ) {
                    createdSubjectByIntentId.set(id, primary.id);
                  }
                } else {
                  ownerOutcomeByIntentId.set(id, "SKIPPED");
                  recordKnowledgeEffect(
                    knowledgeEffectNotExecuted({
                      intentId: id,
                      status: "SKIPPED",
                      reason:
                        "Propriété du tour perdue pendant la capitalisation D4 — effet non exécuté.",
                      reasonCode: "OWNERSHIP_LOST",
                      proposalKind: proposalKindByIntentId.get(id) ?? null,
                    }),
                  );
                }
              }
              for (const id of [...pending]) {
                ownerOutcomeByIntentId.set(id, "SKIPPED");
                pending.delete(id);
                const family = familyById.get(id);
                if (family === "pilotage") {
                  const binding = bindingByIntentId.get(id);
                  if (binding) {
                    pilotageEffectRecords.push(
                      ownershipLostPilotageEffectRecord({ binding }),
                    );
                  }
                } else if (family === "knowledge") {
                  recordKnowledgeEffect(
                    knowledgeEffectNotExecuted({
                      intentId: id,
                      status: "SKIPPED",
                      reason:
                        "Propriété du tour perdue avant cet effet — non exécuté.",
                      reasonCode: "OWNERSHIP_LOST",
                      proposalKind: proposalKindByIntentId.get(id) ?? null,
                    }),
                  );
                }
              }
              pending.clear();
              break;
            }
            for (const row of step.capitalisations) {
              if (
                row.kind === "subject" &&
                row.intentId &&
                (row.status === "AVAILABLE" || row.status === "OK") &&
                typeof row.id === "string" &&
                row.id.startsWith("subj_")
              ) {
                createdSubjectByIntentId.set(row.intentId, row.id);
              }
              if (
                row.kind === "acquis" &&
                row.intentId &&
                (row.status === "AVAILABLE" || row.status === "OK") &&
                typeof row.id === "string" &&
                row.id.startsWith("acq_")
              ) {
                createdAcquisByIntentId.set(row.intentId, row.id);
              }
            }
            for (const id of runnableIds) {
              const proposalsForIntent = proposalsForWave.filter(
                (p) => p.intentId === id,
              );
              const outcome = crossCapOutcomeFromCapitalisations({
                intentId: id,
                capitalisations: step.capitalisations,
                hadProposal: proposalsForIntent.length > 0,
                ownershipLost: false,
                proposalKind: proposalsForIntent[0]?.kind ?? null,
              });
              ownerOutcomeByIntentId.set(id, outcome);
              pending.delete(id);
              const ownerOk = (status: string) => {
                const upper = status.toUpperCase();
                return upper === "AVAILABLE" || upper === "OK" || upper === "APPLIED";
              };
              const primary = step.capitalisations.find(
                (c) =>
                  c.intentId === id &&
                  (c.kind === "subject" ||
                    c.kind === "acquis" ||
                    c.kind === "open_point"),
              );
              const ownerProblem = step.capitalisations.find((c) => {
                if (c.intentId !== id || c.kind === "knowledge_relation" || c.kind === "subject_summary") {
                  return false;
                }
                return !ownerOk(c.status);
              });
              if (primary) {
                const primaryOk = ownerOk(primary.status);
                recordKnowledgeEffect(
                  knowledgeEffectFromCapitalisation({
                    intentId: id,
                    status: primaryOk ? "APPLIED" : primary.status,
                    proposalKind: proposalsForIntent[0]?.kind ?? null,
                    ownerRef: typeof primary.id === "string" ? primary.id : null,
                    subjectTitle: subjectTitleFromOwner(id),
                    reason: primaryOk
                      ? ("reason" in primary ? String(primary.reason ?? "") : "") || null
                      : (ownerProblem?.reason ??
                          ("reason" in primary ? String(primary.reason ?? "") : "")) ||
                        null,
                    attempted: true,
                  }),
                );
              } else if (
                !step.capitalisations.some(
                  (row) => row.intentId === id && row.kind === "knowledge_relation",
                )
              ) {
                recordKnowledgeEffect(
                  knowledgeEffectFromCapitalisation({
                    intentId: id,
                    status: outcome,
                    proposalKind: proposalsForIntent[0]?.kind ?? null,
                    ownerRef: null,
                    subjectTitle: subjectTitleFromOwner(id),
                    reason: null,
                    attempted: true,
                  }),
                );
              }
              for (const relation of step.capitalisations.filter(
                (row) => row.intentId === id && row.kind === "knowledge_relation",
              )) {
                recordKnowledgeEffect(
                  knowledgeEffectFromCapitalisation({
                    intentId: id,
                    status: relation.status,
                    proposalKind: "knowledge_relation",
                    ownerRef: typeof relation.id === "string" ? relation.id : null,
                    subjectTitle: subjectTitleFromOwner(id),
                    reason: relation.reason ?? null,
                    attempted: true,
                  }),
                );
              }
            }
            const written = step.capitalisations.filter(
              (c) => c.status === "AVAILABLE" || c.status === "OK",
            ).length;
            emitObs({
              event_name: "d3.turn.knowledge_capitalisation",
              component: "d3.conversation",
              request_id: requestId,
              operation_id: reserved.operationId,
              generation_id: reply.generationId,
              outcome: written > 0 ? "SUCCESS" : "PARTIAL",
              meta: {
                unified_conduction: true,
                wave_knowledge_intents: runnableIds.length,
                capitalisation_written: written,
              },
            });
            try {
              const { appendActivityEvent } = await import("./activity-projection");
              await appendActivityEvent({
                conversationId: reserved.conversationId,
                turnCommandId: reserved.commandId,
                ownerPilotId: pilotId,
                generationId: reply.generationId,
                phase: "d4.capitalisation",
                nature: written > 0 ? "COMPLETED" : "OBSERVED",
                status: written > 0 ? "COMPLETED" : "LIMITED",
                summary:
                  written > 0
                    ? "Capitalisation exécutée"
                    : "Proposition de capitalisation sans écriture durable",
                detail: {
                  version: 1,
                  operationId: reserved.operationId,
                  proposals: runnableIds.length,
                  written,
                  actor: "NORA",
                  disposition: written > 0 ? "EFFECT_CONFIRMED" : "NO_DURABLE_EFFECT",
                },
              });
            } catch {
              /* activity must not cancel the proprietary effect */
            }
          }
        } catch {
          capitalisationError = "CAPITALISATION_EXCEPTION";
          for (const id of knowledgeIds) {
            if (ownerOutcomeByIntentId.has(id)) continue;
            // Owner call may already have started (knowledgeEffectsConducted) —
            // never claim attempted=false after a launched proprietary call.
            ownerOutcomeByIntentId.set(id, knowledgeEffectsConducted ? "UNKNOWN" : "FAILED");
            pending.delete(id);
            if (knowledgeEffectsConducted) {
              recordKnowledgeEffect(
                knowledgeEffectFromCapitalisation({
                  intentId: id,
                  status: "UNKNOWN",
                  attempted: true,
                  proposalKind: proposalKindByIntentId.get(id) ?? null,
                  reason:
                    "Exception après appel propriétaire D4 — résultat indéterminé.",
                  reasonCode: "CAPITALISATION_EXCEPTION",
                }),
              );
            } else {
              recordKnowledgeEffect(
                knowledgeEffectNotExecuted({
                  intentId: id,
                  status: "FAILED",
                  reason: "Exception pendant la capitalisation D4.",
                  reasonCode: "CAPITALISATION_EXCEPTION",
                  proposalKind: proposalKindByIntentId.get(id) ?? null,
                }),
              );
            }
          }
        }
      }

      // D5/D6 — sequential owner applies within the wave (MP-09 / concurrency rules).
      if (
        pilotageIds.length > 0 &&
        ctx.project?.id &&
        !ownershipLostBeforeD4 &&
        (await requireTurnOwnership(reserved.commandId, reserved.ownerToken))
      ) {
        for (const intentId of pilotageIds) {
          if (!pending.has(intentId)) continue;
          const pilotageBinding = bindingByIntentId.get(intentId);
          if (!pilotageBinding) {
            ownerOutcomeByIntentId.set(intentId, "FAILED");
            pending.delete(intentId);
            continue;
          }
          if ("ambiguous" in pilotageBinding) {
            const ambiguousRecord = ambiguousPilotageEffectRecord({
              intentId,
              reason: pilotageBinding.reason,
            });
            pilotageEffectRecords.push(ambiguousRecord);
            ownerOutcomeByIntentId.set(intentId, "AMBIGUOUS");
            pending.delete(intentId);
            emitObs({
              event_name: "d3.turn.conversational_authority",
              component: "d3.conversation",
              request_id: requestId,
              operation_id: reserved.operationId,
              outcome: "PARTIAL",
              meta: {
                attempted: false,
                intent_clarity: "AMBIGUOUS",
                semantic_gate: true,
                reason: pilotageBinding.reason,
                semantic_intent_id: intentId,
                unified_conduction: true,
              },
            });
            continue;
          }
          // Re-check deps against live outcomes (defence in depth with planner).
          const blockReason = dependencyPreconditionBlockReason({
            dependsOn: intentDependsOn.get(intentId) ?? [],
            pilotageIntentIds,
            outcomeByIntentId: ownerOutcomeByIntentId,
            crossCapOutcomeByIntentId,
          });
          if (blockReason) {
            pilotageEffectRecords.push(
              dependencyBlockedPilotageEffectRecord({
                binding: pilotageBinding,
                blockReason,
              }),
            );
            ownerOutcomeByIntentId.set(intentId, "SKIPPED");
            pending.delete(intentId);
            emitObs({
              event_name: "d3.turn.conversational_authority",
              component: "d3.conversation",
              request_id: requestId,
              operation_id: reserved.operationId,
              outcome: "PARTIAL",
              meta: {
                attempted: false,
                intent_clarity: "CLEAR",
                semantic_gate: true,
                reason_code: "DEPENDENCY_PRECONDITION",
                reason: blockReason,
                semantic_intent_id: intentId,
                operation: pilotageBinding.operation,
                pilotage_bindings_total: pilotageBindings.length,
                unified_conduction: true,
              },
            });
            continue;
          }
          const preQualified = {
            clarity: "CLEAR" as const,
            operation: pilotageBinding.operation,
            objective: pilotageBinding.objective,
            statement: pilotageBinding.statement,
            objectRef: pilotageBinding.objectRef,
            decisionId: pilotageBinding.decisionId,
            methodRef: pilotageBinding.methodRef,
            methodVersion: pilotageBinding.methodVersion,
            restrictionKindHint: pilotageBinding.restrictionKindHint,
            restrictionTargetRefHint: pilotageBinding.restrictionTargetRefHint,
            cycleType: pilotageBinding.cycleType as
              | import("@/domains/pilotage/cki-resolve").CycleType
              | undefined,
            toCycleType: pilotageBinding.toCycleType as
              | import("@/domains/pilotage/cki-resolve").CycleType
              | undefined,
            semanticIntentId: pilotageBinding.intentId,
            semanticSchemaVersion: pilotageBinding.schemaVersion,
          };
          const outcome = await applyConversationalAuthority({
            pilotId,
            projectId: ctx.project.id,
            userMessageId: reserved.userMessageId,
            content,
            clientTurnKey,
            preQualified,
          });
          if (outcome.humanDecisionCreated) conversationalHumanDecisionCreated = true;
          const effectRecord = pilotageEffectFromAuthority(
            outcome,
            pilotageBinding.intentId,
          );
          if (effectRecord) {
            if (pilotageBinding.statement?.trim()) {
              effectRecord.statement = pilotageBinding.statement.trim();
            }
            if (outcome.decisionId) {
              const official = (
                await db
                  .select({ statement: humanDecisions.statement })
                  .from(humanDecisions)
                  .where(
                    and(
                      eq(humanDecisions.id, outcome.decisionId),
                      eq(humanDecisions.projectId, ctx.project.id),
                      eq(humanDecisions.pilotId, pilotId),
                    ),
                  )
                  .limit(1)
              )[0];
              if (official?.statement?.trim()) {
                effectRecord.officialStatement = official.statement.trim();
              }
            }
            pilotageEffectRecords.push(effectRecord);
          }
          const presentation = pilotageBinding.decisionPresentation;
          const hasEditorial = Boolean(
            presentation &&
              (presentation.title?.trim() ||
                presentation.summary?.trim() ||
                presentation.expressedMotivation?.trim() ||
                presentation.contextualAnalysis?.trim()),
          );
          if (outcome.decisionId && outcome.humanDecisionCreated && hasEditorial && presentation) {
            try {
              const { appendDecisionExplanationRevision } = await import(
                "@/domains/knowledge/journal"
              );
              const {
                composeDecisionEditorialDocument,
                editorialSituationNote,
                qualifyDecisionEditorial,
              } = await import("@/domains/knowledge/journal-editorial");
              const qualified = qualifyDecisionEditorial({
                title: presentation.title?.trim() || "",
                summary: presentation.summary?.trim() || "",
                expressedMotivation: presentation.expressedMotivation,
                contextualAnalysis: presentation.contextualAnalysis,
              });
              const humanAttributed = qualified.humanAttributed && Boolean(reserved.userMessageId);
              const written = await appendDecisionExplanationRevision(
                pilotId,
                ctx.project.id,
                outcome.decisionId,
                {
                  explanationMarkdown: composeDecisionEditorialDocument({
                    ...qualified,
                    humanAttributed,
                  }),
                  provenance: humanAttributed
                    ? {
                        sourceKind: "message",
                        sourceId: reserved.userMessageId ?? undefined,
                        epistemic: "observed",
                        contributionKind: "pilot_confirmation",
                      }
                    : {
                        sourceKind: "nora",
                        epistemic: "hypothesized",
                        contributionKind: "nora_analysis",
                      },
                  preparationId,
                  operationId: `${reserved.commandId}:${pilotageBinding.intentId}:editorial`,
                },
              );
              const note = editorialSituationNote({
                hasUsablePresentation: true,
                outcome: qualification.editorialProduction?.find(
                  (row) => row.intentId === pilotageBinding.intentId,
                )?.outcome,
                writeStatus: written.status,
              });
              if (effectRecord && note) effectRecord.editorialNote = note;
            } catch {
              if (effectRecord) {
                effectRecord.editorialNote =
                  "La décision est enregistrée. Son explication n'a pas été conservée.";
              }
            }
          } else if (outcome.decisionId && outcome.humanDecisionCreated && effectRecord) {
            const { editorialSituationNote } = await import(
              "@/domains/knowledge/journal-editorial"
            );
            const produced = qualification.editorialProduction?.find(
              (row) => row.intentId === pilotageBinding.intentId,
            );
            const note = editorialSituationNote({
              hasUsablePresentation: false,
              outcome: produced?.outcome ?? "ABSENT",
            });
            if (note) effectRecord.editorialNote = note;
          }
          ownerOutcomeByIntentId.set(
            intentId,
            outcome.command?.status ??
              (outcome.attempted ? "FAILED" : "NOT_ATTEMPTED"),
          );
          pending.delete(intentId);
          if (!authority?.attempted && outcome.attempted) {
            authority = outcome;
          } else if (!authority) {
            authority = outcome;
          }
          emitObs({
            event_name: "d3.turn.conversational_authority",
            component: "d3.conversation",
            request_id: requestId,
            operation_id: reserved.operationId,
            outcome: outcome.attempted
              ? outcome.command?.status === "APPLIED" ||
                outcome.command?.status === "ALREADY_APPLIED"
                ? "SUCCESS"
                : outcome.command?.status === "UNKNOWN"
                  ? "UNKNOWN"
                  : "FAILED"
              : "PARTIAL",
            meta: {
              attempted: outcome.attempted,
              intent_clarity: outcome.intentClarity,
              operation: outcome.operation ?? null,
              command_status: outcome.command?.status ?? null,
              reason_code: outcome.command?.reasonCode ?? null,
              decision_id: outcome.decisionId,
              source: outcome.source,
              semantic_gate: true,
              semantic_intent_id: pilotageBinding.intentId,
              pilotage_bindings_total: pilotageBindings.length,
              pilotage_outcomes_serial: pilotageEffectRecords.length,
              unified_conduction: true,
            },
          });
          if (!(await requireTurnOwnership(reserved.commandId, reserved.ownerToken))) {
            ownershipLostBeforeD4 = true;
            for (const remId of [...pending]) {
              ownerOutcomeByIntentId.set(remId, "SKIPPED");
              const family = familyById.get(remId);
              if (family === "pilotage") {
                const remaining = bindingByIntentId.get(remId);
                if (remaining) {
                  pilotageEffectRecords.push(
                    ownershipLostPilotageEffectRecord({ binding: remaining }),
                  );
                  emitObs({
                    event_name: "d3.turn.conversational_authority",
                    component: "d3.conversation",
                    request_id: requestId,
                    operation_id: reserved.operationId,
                    outcome: "UNKNOWN",
                    meta: {
                      attempted: false,
                      intent_clarity: "CLEAR",
                      semantic_gate: true,
                      reason_code: "OWNERSHIP_LOST",
                      semantic_intent_id: remId,
                      operation:
                        "ambiguous" in remaining ? null : remaining.operation,
                      pilotage_bindings_total: pilotageBindings.length,
                      unified_conduction: true,
                    },
                  });
                }
              } else if (family === "knowledge") {
                // Explicit D4 pending after mid-wave ownership loss (E2 §21.1).
                recordKnowledgeEffect(
                  knowledgeEffectNotExecuted({
                    intentId: remId,
                    status: "SKIPPED",
                    reason:
                      "Propriété du tour perdue après D5/D6 — effet D4 restant non exécuté.",
                    reasonCode: "OWNERSHIP_LOST",
                    proposalKind: proposalKindByIntentId.get(remId) ?? null,
                  }),
                );
              }
              pending.delete(remId);
            }
            break;
          }
        }
      } else if (pilotageIds.length > 0) {
        for (const id of pilotageIds) {
          if (!pending.has(id)) continue;
          ownerOutcomeByIntentId.set(id, "SKIPPED");
          pending.delete(id);
          const binding = bindingByIntentId.get(id);
          if (binding) {
            pilotageEffectRecords.push(
              ownershipLostPilotageEffectRecord({ binding }),
            );
          }
        }
      }
    }

    if (knowledgeEffectsConducted || [...familyById.values()].includes("knowledge")) {
      const proposalSummary = summarizeKnowledgeProposals(allKnowledgeProposals);
      emitObs({
        event_name: "d3.turn.knowledge_proposals",
        component: "d3.conversation",
        request_id: requestId,
        operation_id: reserved.operationId,
        generation_id: reply.generationId,
        outcome: proposalSummary.proposal_present ? "PARTIAL" : "SUCCESS",
        meta: {
          qualification_status: qualification.status,
          reply_status: reply.status,
          proposal_present: proposalSummary.proposal_present,
          proposal_count: proposalSummary.proposal_count,
          unified_conduction: true,
          knowledge_outcomes: [...ownerOutcomeByIntentId.entries()]
            .filter(([id]) => familyById.get(id) === "knowledge")
            .map(([id, o]) => `${id}:${o}`)
            .join("|")
            .slice(0, 500),
        },
      });
    }
  }

  const primaryPilotageEffect = pickPrimaryPilotageEffect(pilotageEffectRecords);

  // C02 fault injection — AFTER same-turn D5/D6 (SEM/TV order: Nora → qualify → authority).
  // Hook name is historical; it must not run before Nora anymore.
  if (turnRaceHooks.afterAuthorityBeforeNora) {
    try {
      await turnRaceHooks.afterAuthorityBeforeNora();
    } catch {
      const unknownPayload: TurnResult = {
        userMessageId: reserved.userMessageId,
        assistantMessageId: null,
        operationId: reserved.operationId,
        requestId,
        status: "UNKNOWN",
        idempotentReplay: false,
        humanDecisionCreated: conversationalHumanDecisionCreated,
        pilotageEffect: primaryPilotageEffect ?? pilotageEffectFromAuthority(authority),
        pilotageEffects: pilotageEffectRecords.length > 0 ? pilotageEffectRecords : undefined,
        knowledgeEffects:
          knowledgeEffectRecords.length > 0 ? knowledgeEffectRecords : undefined,
        noraMode: reply.mode,
      };
      try {
        await markTurnUnknown(
          reserved.commandId,
          "PROVIDER_EXCEPTION",
          reserved.ownerToken,
          JSON.stringify(unknownPayload),
        );
      } catch {
        /* ownership may already be lost */
      }
      emitObs({
        event_name: "d3.turn.unknown",
        component: "d3.conversation",
        request_id: requestId,
        operation_id: reserved.operationId,
        outcome: "UNKNOWN",
        error_category: "POST_AUTHORITY_FAULT",
      });
      const faultRow = (
        await db
          .select({ resultJson: conversationTurnCommands.resultJson })
          .from(conversationTurnCommands)
          .where(eq(conversationTurnCommands.id, reserved.commandId))
          .limit(1)
      )[0];
      const resolved = await resolvePilotageEffectForReplay({
        pilotId,
        projectId: ctx.project?.id,
        clientTurnKey,
        userMessageId: reserved.userMessageId,
        fromJson: unknownPayload.pilotageEffect,
        fromJsonEffects:
          pilotageEffectRecords.length > 0 ? pilotageEffectRecords : undefined,
        humanDecisionCreated: unknownPayload.humanDecisionCreated,
        resultJson: faultRow?.resultJson,
        semanticIntentIds: extractDurablePilotageIntentIds({
          fromJsonEffects:
            pilotageEffectRecords.length > 0 ? pilotageEffectRecords : undefined,
          resultJson: faultRow?.resultJson,
        }),
      });
      return {
        ...unknownPayload,
        humanDecisionCreated: resolved.humanDecisionCreated,
        pilotageEffect: resolved.pilotageEffect,
        pilotageEffects:
          resolved.pilotageEffects ??
          (pilotageEffectRecords.length > 0 ? pilotageEffectRecords : undefined),
        knowledgeEffects:
          unknownPayload.knowledgeEffects ??
          (knowledgeEffectRecords.length > 0 ? knowledgeEffectRecords : undefined),
      };
    }
  }

  // Reuse id minted for unified conduction (provenance before ASSISTANT persist).
  const assistantId = assistantMessageIdForEffects;

  type DocumentSaveResult = {
    status: string;
    documentId?: string;
    revisionId?: string;
    revisionNumber?: number;
    baseRevisionId?: string;
    reason?: string;
    act?: "CREATE" | "REVISE";
    idempotentReplay?: boolean;
  };
  let documentSave: DocumentSaveResult | null = null;
  let documentSaveUnknown = false;
  const documentAct = studioProjection.documentAct;
  const documentaryIntentSignal = documentAct.kind !== "NONE";
  const missionIntent = studioProjection.publication;
  const studioIntent = studioProjection;
  // Clarification resume reuses awaiting mission key for D7 correlation only.
  const clientIntentKey =
    clarifyingPublicationMission?.clientIntentKey?.trim() || clientTurnKey;
  const missionKeys = missionCorrelationKeys(clientIntentKey);

  let publicationMandateDecisionId: string | null = null;

  let durableProposal: DocumentProposalExact | null = null;
  /** P1: set when concurrent fence diverges / is invalid — block silent strip+reinject. */
  let proposalAuthorityConflict: string | null = null;
  // Documentary autonomy: Nora's full documentProposal is the write body.
  // Studio no longer reconstructs via section/fragment heuristics.
  const sectionScopedConfront = false;
  if (
    reply.status === "COMPLETE" &&
    qualification.documentProposal &&
    !qualification.documentSource
  ) {
    const earlyCanonical = canonicalizeDocumentProposal(qualification.documentProposal);
    if (earlyCanonical.ok) {
      durableProposal = earlyCanonical.proposal;
      proposalAuthorityConflict = null;
    }
  }
  // Semantic qualification visible before extract/D4. Absence of obs must never invent D4.
  emitDocumentActQualificationObs({
    requestId,
    operationId: reserved.operationId,
    generationId: reply.generationId,
    qualificationKind: documentAct.kind,
    qualificationReason: documentAct.kind === "NONE" ? "SEMANTIC_NONE" : null,
    documentaryIntentSignal,
    d4Attempted: false,
    d4Effect: null,
  });

  // C17: segment-limit suspension keeps work SUSPENDED (honest) but may still
  // carry a complete document fence for D4 — do not require conversational COMPLETE.
  const interruptedWithDocument = interruptedWithDocumentEarly;
  const explicitConserveOnlyOwnerCommand = isExplicitConserveOnlyOwnerTurn(reply);
  const replyAllowsOwnerEffects =
    allowOwnerEffects &&
    ((reply.status === "COMPLETE" &&
      (conversationalRestitutionForEffects || explicitConserveOnlyOwnerCommand)) ||
      interruptedWithDocument);

  if (replyAllowsOwnerEffects) {
    if (turnRaceHooks.beforeD4Effect) {
      await turnRaceHooks.beforeD4Effect();
    }
    if (!(await requireTurnOwnership(reserved.commandId, reserved.ownerToken))) {
      ownershipLostBeforeD4 = true;
    }
    // Knowledge REQUEST_EFFECT is solely handled by unified conduction (no parallel fallback).

    if (documentAct.kind === "CREATE" && !ownershipLostBeforeD4) {
        // C-02/C-03: exact proposal from prior message OR canonical documentProposal OR fence.
        type ExactProposal = { title: string; contentMarkdown: string; contentSha256: string };
        let exact: ExactProposal | null = null;
        let source:
          | { kind: "ASSISTANT_MESSAGE"; assistantMessageId: string }
          | { kind: "SAME_TURN_SNAPSHOT"; commandId: string } = {
          kind: "SAME_TURN_SNAPSHOT",
          commandId: reserved.commandId,
        };
        let createBlocked: string | null = null;
        const extracted = extractContractualDocumentProposal(reply.content);

        if (qualification.documentSource?.kind === "PRIOR_ASSISTANT_MESSAGE") {
          const resolved = await resolveAssistantProposal({
            pilotId,
            preparationId,
            assistantMessageId: qualification.documentSource.assistantMessageId,
          });
          if (!resolved.ok) {
            createBlocked = resolved.reason;
          } else {
            const confront = confrontProposalWithFence(resolved.proposal, extracted);
            if (!confront.ok) {
              createBlocked = confront.reason;
              proposalAuthorityConflict = confront.reason;
              durableProposal = null;
            } else {
              exact = resolved.proposal;
              durableProposal = exact;
              source = {
                kind: "ASSISTANT_MESSAGE",
                assistantMessageId: resolved.assistantMessageId,
              };
            }
          }
        } else if (qualification.documentProposal) {
          const canonical = canonicalizeDocumentProposal(qualification.documentProposal);
          if (!canonical.ok) {
            createBlocked = canonical.reason;
          } else {
            exact = canonical.proposal;
            durableProposal = exact;
            proposalAuthorityConflict = null;
          }
        } else if (extracted.ok) {
          const canonical = canonicalizeDocumentProposal({
            title: extracted.title,
            contentMarkdown: extracted.content,
          });
          if (!canonical.ok) createBlocked = canonical.reason;
          else {
            exact = canonical.proposal;
            durableProposal = exact;
          }
        } else {
          createBlocked = extracted.reason;
        }

        if (createBlocked || !exact) {
          // Pre-effect refuse — D4 not attempted (QA-16).
          documentSave = {
            status: "NOT_EXECUTED",
            reason: createBlocked ?? "DOCUMENT_PROPOSAL_MISSING",
            act: "CREATE",
          };
          emitDocumentProposalObs({
            requestId,
            operationId: reserved.operationId,
            generationId: reply.generationId,
            act: "CREATE",
            extracted: extracted.ok
              ? extracted
              : {
                  ok: false,
                  reason: "DOCUMENT_PROPOSAL_MISSING",
                  path: "none",
                  fenceCount: 0,
                  proposalChars: 0,
                  proposalDigest16: null,
                  bodyEndsWithNewline: false,
                  sectionCount: 0,
                },
            refuseCode: createBlocked ?? "DOCUMENT_PROPOSAL_MISSING",
            d4Attempted: false,
            d4Effect: null,
          });
        } else {
          try {
            // PREPARE|REQUEST_EFFECT create both write (Option B / AssetTrack AT-12).
            // Natural « Prépare-moi une note » must not require the Pilote to say
            // « Crée le document D4 ». Inspection-before-conservation remains revise-only
            // (pendingDocumentCandidate requires an existing documentId — no migration).
            const createIntents = documentaryMaterializeIntents(qualification).filter(
              (i) => i.capabilityId === "d4.create_document",
            );
            if (createIntents.length > 1) {
              documentSave = {
                status: "NOT_EXECUTED",
                reason: "AMBIGUOUS_CREATE_INTENT",
                act: "CREATE",
              };
            } else {
              const createIntent =
                (documentAct.kind === "CREATE" &&
                  createIntents.find((i) => i.id === documentAct.intentId)) ||
                createIntents[0];
              if (!createIntent) {
                documentSave = {
                  status: "NOT_EXECUTED",
                  reason: "MISSING_CREATE_INTENT",
                  act: "CREATE",
                };
              } else {
                const clientSalt =
                  opts?.correlationKey?.trim() ||
                  (missionIntent.wantsPublish ? missionKeys.document : null);
                const admitted = admitDocumentCommand({
                  commandId: reserved.commandId,
                  operationId: reserved.operationId,
                  userMessageId: reserved.userMessageId,
                  qualifiedIntentId: createIntent.id,
                  action: "CREATE",
                  preparationId,
                  source,
                  title: exact.title,
                  contentMarkdown: exact.contentMarkdown,
                  clientCorrelationSalt: clientSalt,
                });
                if (!admitted.ok) {
                  documentSave = {
                    status: "NOT_EXECUTED",
                    reason: admitted.reason,
                    act: "CREATE",
                  };
                } else {
                  const sealed = await sealAndApplyDocumentCommand({
                    pilotId,
                    fence: {
                      commandId: reserved.commandId,
                      ownerToken: reserved.ownerToken,
                      beforeFenceCheck: turnRaceHooks.beforeD4Effect,
                    },
                    binding: admitted.binding,
                  });
                  if (!sealed.sealApplied) {
                    documentSave = {
                      status: "NOT_EXECUTED",
                      reason: "BINDING_SEAL_FAILED",
                      act: "CREATE",
                    };
                  } else {
                    documentSave = { ...sealed.effect, act: "CREATE" };
                  }
                }
              }
            }
            if (documentSave.status === "FAILED" && documentSave.reason === "TURN_OWNERSHIP_LOST") {
              ownershipLostBeforeD4 = true;
              documentSave = null;
            } else if (
              documentSave &&
              documentSave.status !== "AVAILABLE" &&
              documentSave.status !== "CONFLICT"
            ) {
              documentSaveUnknown =
                documentSave.status === "UNKNOWN" || documentSave.status === "FAILED";
            }
            emitDocumentProposalObs({
              requestId,
              operationId: reserved.operationId,
              generationId: reply.generationId,
              act: "CREATE",
              extracted: extracted.ok
                ? extracted
                : {
                    ok: true,
                    content: exact.contentMarkdown,
                    title: exact.title,
                    // Obs-only snapshot of authority proposal — explicit title, never LEGACY_UNTITLED.
                    titleProvenance: "STRUCTURED" as const,
                    path: "fence",
                    fenceTag: "sfia-document",
                    fenceCount: 1,
                    proposalChars: exact.contentMarkdown.length,
                    proposalDigest16: exact.contentSha256.slice(0, 16),
                    bodyEndsWithNewline: exact.contentMarkdown.endsWith("\n"),
                    sectionCount: 0,
                  },
              refuseCode:
                documentSave?.status === "AVAILABLE" || documentSave?.status === "CONFLICT"
                  ? null
                  : (documentSave?.reason ?? null),
              d4Attempted: true,
              d4Effect: documentSave?.status ?? null,
            });
          } catch {
            documentSave = { status: "UNKNOWN", reason: "DOCUMENT_SAVE_EXCEPTION", act: "CREATE" };
            documentSaveUnknown = true;
            emitDocumentProposalObs({
              requestId,
              operationId: reserved.operationId,
              generationId: reply.generationId,
              act: "CREATE",
              extracted,
              refuseCode: "DOCUMENT_SAVE_EXCEPTION",
              d4Attempted: true,
              d4Effect: "UNKNOWN",
            });
            emitObs({
              event_name: "d3.turn.document_save_failed",
              component: "d3.conversation",
              request_id: requestId,
              operation_id: reserved.operationId,
              generation_id: reply.generationId,
              outcome: "UNKNOWN",
              error_category: "DOCUMENT_SAVE_EXCEPTION",
            });
          }
        }
      } else if (documentAct.kind === "REVISE" && !ownershipLostBeforeD4) {
        try {
          const docs = await listDocuments(pilotId, preparationId);
          const focus = opts?.documentFocus ?? null;
          let target = resolveReviseTarget(docs, documentAct.documentHint, focus);
          // R1: when Documents focus names a source revision, ALWAYS reload body from D4.
          // Client sourceContentMarkdown is never drafting authority — including when
          // resolveReviseTarget already filled head content from the list payload.
          if (target.ok && focus?.sourceRevisionId) {
            const loaded = await getDocumentRevision(
              pilotId,
              preparationId,
              target.documentId,
              focus.sourceRevisionId,
            );
            if (
              loaded.status === "AVAILABLE" &&
              loaded.revision &&
              loaded.revision.id === focus.sourceRevisionId &&
              typeof loaded.revision.contentMarkdown === "string" &&
              loaded.revision.contentMarkdown.length > 0
            ) {
              target = {
                ...target,
                baseRevisionId: loaded.revision.id,
                baseRevisionNumber: loaded.revision.revisionNumber,
                baseContent: loaded.revision.contentMarkdown,
              };
            } else {
              // No silent fallback to latest / client markdown when exact source is unavailable.
              target = { ok: false, reason: "NOT_FOUND" };
            }
          }
          if (!target.ok) {
            documentSave = {
              status: "FAILED",
              reason: `REVISE_${target.reason}`,
              act: "REVISE",
            };
            emitDocumentProposalObs({
              requestId,
              operationId: reserved.operationId,
              generationId: reply.generationId,
              act: "REVISE",
              extracted: extractContractualDocumentProposal(reply.content),
              refuseCode: `REVISE_${target.reason}`,
              d4Attempted: false,
              d4Effect: null,
            });
          } else {
            // T2 — explicit conserve of sealed pdoc: skip proposal extraction / merge.
            // Body authority is the candidate; no provider regenerates content here.
            if (
              focus?.pendingCandidateId?.trim() &&
              isConserveProposalTransmit(content)
            ) {
              const observedHeadId =
                focus.observedHeadRevisionId?.trim() || target.baseRevisionId;
              const actualHeadId =
                docs.find((d) => d.document.id === target.documentId)?.latestRevision
                  ?.id ?? observedHeadId;
              const sourceIsHistorical =
                Boolean(focus.sourceRevisionId) &&
                focus.sourceRevisionId !== actualHeadId;
              let serverAuth: HistoricalSourceAuthorization | null = null;
              if (sourceIsHistorical && focus.historicalAuthorizationId) {
                const authLoad = await loadHistoricalSourceAuthorization({
                  pilotId,
                  preparationId,
                  authorizationId: focus.historicalAuthorizationId,
                });
                serverAuth = authLoad.ok ? authLoad.authorization : null;
              }
              let conserveBlocked: string | null = null;
              let conserveContent = "";
              let conserveTitle = target.title;
              let conserveSource: {
                kind: "SAME_TURN_SNAPSHOT";
                commandId: string;
              } = { kind: "SAME_TURN_SNAPSHOT", commandId: reserved.commandId };
              const loaded = await loadPendingDocumentCandidate({
                pilotId,
                preparationId,
                candidateId: focus.pendingCandidateId,
                expectedContentSha256: focus.pendingCandidateContentSha256,
              });
              if (!loaded.ok) {
                conserveBlocked = loaded.reason;
              } else {
                const c = loaded.candidate;
                if (
                  c.documentId !== target.documentId ||
                  c.sourceRevisionId !== target.baseRevisionId
                ) {
                  conserveBlocked = "CANDIDATE_IDENTITY_MISMATCH";
                } else if (c.observedHeadRevisionId !== observedHeadId) {
                  conserveBlocked = "CANDIDATE_HEAD_MOVED";
                } else {
                  const bound = assertHistoricalAuthBoundToCandidate({
                    sourceIsHistorical,
                    candidate: c,
                    authorization: serverAuth,
                    actualHeadRevisionId: actualHeadId,
                  });
                  if (!bound.ok) {
                    conserveBlocked = bound.reason;
                  } else {
                    conserveContent = c.contentMarkdown;
                    conserveTitle = c.title;
                    conserveSource = {
                      kind: "SAME_TURN_SNAPSHOT",
                      commandId: c.turnCommandId,
                    };
                  }
                }
              }
              if (conserveBlocked) {
                documentSave = {
                  status: "NOT_EXECUTED",
                  reason: conserveBlocked,
                  documentId: target.documentId,
                  baseRevisionId: target.baseRevisionId,
                  act: "REVISE",
                };
              } else {
                const reviseIntents = effectIntents(qualification).filter(
                  (i) => i.capabilityId === "d4.revise_document",
                );
                const reviseIntent = reviseIntents[0];
                if (!reviseIntent) {
                  documentSave = {
                    status: "NOT_EXECUTED",
                    reason: "MISSING_REVISE_INTENT",
                    documentId: target.documentId,
                    baseRevisionId: target.baseRevisionId,
                    act: "REVISE",
                  };
                } else {
                  const clientSalt =
                    opts?.correlationKey?.trim() ||
                    `conserve-${reserved.commandId}`;
                  const admitted = admitDocumentCommand({
                    commandId: reserved.commandId,
                    operationId: reserved.operationId,
                    userMessageId: reserved.userMessageId,
                    qualifiedIntentId: reviseIntent.id,
                    action: "REVISE",
                    preparationId,
                    documentId: target.documentId,
                    baseRevisionId: target.baseRevisionId,
                    ...(sourceIsHistorical
                      ? {
                          sourceRevisionId: target.baseRevisionId,
                          observedHeadRevisionId: observedHeadId,
                          confirmedHistoricalSource: true,
                        }
                      : focus?.sourceRevisionId
                        ? {
                            sourceRevisionId: target.baseRevisionId,
                            observedHeadRevisionId: observedHeadId,
                            confirmedHistoricalSource: false,
                          }
                        : {}),
                    sectionHint: documentAct.sectionHint,
                    source: conserveSource,
                    title: conserveTitle,
                    contentMarkdown: conserveContent,
                    clientCorrelationSalt: clientSalt,
                  });
                  if (!admitted.ok) {
                    documentSave = {
                      status: "NOT_EXECUTED",
                      reason: admitted.reason,
                      documentId: target.documentId,
                      baseRevisionId: target.baseRevisionId,
                      act: "REVISE",
                    };
                  } else {
                    const sealed = await sealAndApplyDocumentCommand({
                      pilotId,
                      fence: {
                        commandId: reserved.commandId,
                        ownerToken: reserved.ownerToken,
                        beforeFenceCheck: turnRaceHooks.beforeD4Effect,
                      },
                      binding: admitted.binding,
                    });
                    if (!sealed.sealApplied) {
                      documentSave = {
                        status: "NOT_EXECUTED",
                        reason: "BINDING_SEAL_FAILED",
                        documentId: target.documentId,
                        baseRevisionId: target.baseRevisionId,
                        act: "REVISE",
                      };
                    } else {
                      const revised = sealed.effect;
                      documentSave = {
                        ...revised,
                        act: "REVISE",
                        baseRevisionId:
                          "baseRevisionId" in revised &&
                          typeof (revised as { baseRevisionId?: string }).baseRevisionId ===
                            "string"
                            ? (revised as { baseRevisionId: string }).baseRevisionId
                            : target.baseRevisionId,
                      };
                      if (
                        documentSave.status === "AVAILABLE" &&
                        focus.pendingCandidateId
                      ) {
                        await markPendingCandidateConsumed({
                          pilotId,
                          preparationId,
                          candidateId: focus.pendingCandidateId,
                        });
                      }
                    }
                  }
                }
              }
              emitDocumentProposalObs({
                requestId,
                operationId: reserved.operationId,
                generationId: reply.generationId,
                act: "REVISE",
                extracted: extractContractualDocumentProposal(reply.content),
                refuseCode:
                  documentSave?.status === "AVAILABLE"
                    ? null
                    : typeof documentSave?.reason === "string"
                      ? documentSave.reason
                      : "CONSERVE_ONLY",
                d4Attempted: documentSave?.status === "AVAILABLE",
                d4Effect: documentSave?.status ?? null,
              });
            } else {
            const extracted = extractContractualDocumentProposal(reply.content);
            let reviseProposalContent: string | null = null;
            let reviseBlocked: string | null = null;
            let reviseSource:
              | { kind: "ASSISTANT_MESSAGE"; assistantMessageId: string }
              | { kind: "SAME_TURN_SNAPSHOT"; commandId: string } = {
              kind: "SAME_TURN_SNAPSHOT",
              commandId: reserved.commandId,
            };
            if (qualification.documentSource?.kind === "PRIOR_ASSISTANT_MESSAGE") {
              const resolved = await resolveAssistantProposal({
                pilotId,
                preparationId,
                assistantMessageId: qualification.documentSource.assistantMessageId,
              });
              if (!resolved.ok) reviseBlocked = resolved.reason;
              else {
                const confront = confrontProposalWithFence(resolved.proposal, extracted, {
                  sectionScoped: sectionScopedConfront,
                });
                if (!confront.ok) {
                  reviseBlocked = confront.reason;
                  proposalAuthorityConflict = confront.reason;
                  durableProposal = null;
                } else {
                  reviseProposalContent = resolved.proposal.contentMarkdown;
                  durableProposal = resolved.proposal;
                  reviseSource = {
                    kind: "ASSISTANT_MESSAGE",
                    assistantMessageId: resolved.assistantMessageId,
                  };
                }
              }
            } else if (qualification.documentProposal) {
              const canonical = canonicalizeDocumentProposal(qualification.documentProposal);
              if (!canonical.ok) reviseBlocked = canonical.reason;
              else {
                // Single canonical authority: qualification.documentProposal.
                reviseProposalContent = canonical.proposal.contentMarkdown;
                durableProposal = canonical.proposal;
                proposalAuthorityConflict = null;
              }
            } else if (extracted.ok) {
              reviseProposalContent = extracted.content;
              const canonical = canonicalizeDocumentProposal({
                title: extracted.title,
                contentMarkdown: extracted.content,
              });
              if (canonical.ok) durableProposal = canonical.proposal;
            } else {
              reviseBlocked = extracted.reason;
            }
            if (reviseBlocked || !reviseProposalContent) {
              documentSave = {
                status: "NOT_EXECUTED",
                reason: reviseBlocked ?? "DOCUMENT_PROPOSAL_MISSING",
                documentId: target.documentId,
                baseRevisionId: target.baseRevisionId,
                act: "REVISE",
              };
              emitDocumentProposalObs({
                requestId,
                operationId: reserved.operationId,
                generationId: reply.generationId,
                act: "REVISE",
                extracted,
                refuseCode: reviseBlocked ?? "DOCUMENT_PROPOSAL_MISSING",
                d4Attempted: false,
                d4Effect: null,
              });
            } else {
              // Documentary autonomy — seal Nora's complete proposal as-is.
              // No fragment/section reconstruction; D4 persists the exact body.
              const mergedContent = reviseProposalContent;
              const noDelta =
                mergedContent.replace(/\r\n/g, "\n") ===
                target.baseContent.replace(/\r\n/g, "\n");
              if (noDelta) {
                documentSave = {
                  status: "NOT_EXECUTED",
                  reason: "DOCUMENT_NO_DELTA",
                  documentId: target.documentId,
                  baseRevisionId: target.baseRevisionId,
                  act: "REVISE",
                };
                emitDocumentProposalObs({
                  requestId,
                  operationId: reserved.operationId,
                  generationId: reply.generationId,
                  act: "REVISE",
                  extracted,
                  scopeVerdict: "DOCUMENT_NO_DELTA",
                  refuseCode: "DOCUMENT_NO_DELTA",
                  d4Attempted: false,
                  d4Effect: null,
                });
              } else {
                  // PREPARE|REQUEST_EFFECT — pending inspect uses either;
                  // conserve/write further down still requires explicit conserve of sealed pdoc.
                  const reviseIntents = documentaryMaterializeIntents(qualification).filter(
                    (i) => i.capabilityId === "d4.revise_document",
                  );
                  if (reviseIntents.length !== 1) {
                    documentSave = {
                      status: "NOT_EXECUTED",
                      reason:
                        reviseIntents.length === 0
                          ? "MISSING_REVISE_INTENT"
                          : "AMBIGUOUS_REVISE_INTENT",
                      documentId: target.documentId,
                      baseRevisionId: target.baseRevisionId,
                      act: "REVISE",
                    };
                  } else {
                    const reviseIntent =
                      (documentAct.kind === "REVISE" &&
                        reviseIntents.find((i) => i.id === documentAct.intentId)) ||
                      reviseIntents[0]!;
                    const clientSalt =
                      opts?.correlationKey?.trim() ||
                      `${target.documentId}:${target.baseRevisionId}`;
                    const actualHeadId =
                      docs.find((d) => d.document.id === target.documentId)?.latestRevision
                        ?.id ?? target.baseRevisionId;
                    const claimedObservedHeadId =
                      focus?.observedHeadRevisionId ?? actualHeadId;
                    const observedHeadId = claimedObservedHeadId;
                    const sourceIsHistorical = target.baseRevisionId !== actualHeadId;

                    // F2 — load server authorization when client presents an id (never trust client bool alone).
                    let serverAuth: HistoricalSourceAuthorization | null = null;
                    if (focus?.historicalAuthorizationId) {
                      const loadedAuth = await loadHistoricalSourceAuthorization({
                        pilotId,
                        preparationId,
                        authorizationId: focus.historicalAuthorizationId,
                      });
                      if (loadedAuth.ok) serverAuth = loadedAuth.authorization;
                    }
                    const histConfirm = resolveHistoricalConfirmation({
                      focus,
                      documentId: target.documentId,
                      sourceRevisionId: target.baseRevisionId,
                      claimedObservedHeadRevisionId: claimedObservedHeadId,
                      actualHeadRevisionId: actualHeadId,
                      serverAuthorization: serverAuth,
                    });
                    const confirmedHistoricalSource =
                      sourceIsHistorical && histConfirm.confirmed;
                    if (
                      sourceIsHistorical &&
                      !confirmedHistoricalSource &&
                      focus?.sourceRevisionId
                    ) {
                      documentSave = {
                        status: "NOT_EXECUTED",
                        reason:
                          histConfirm.reason === "HEAD_MOVED"
                            ? "HISTORICAL_HEAD_MOVED"
                            : histConfirm.reason === "IDENTITY_MISMATCH"
                              ? "HISTORICAL_CONFIRMATION_IDENTITY_MISMATCH"
                              : histConfirm.reason === "CLIENT_CLAIM_INSUFFICIENT"
                                ? "HISTORICAL_CONFIRMATION_SERVER_REQUIRED"
                                : "HISTORICAL_CONFIRMATION_REQUIRED",
                        documentId: target.documentId,
                        baseRevisionId: target.baseRevisionId,
                        act: "REVISE",
                      };
                      emitDocumentProposalObs({
                        requestId,
                        operationId: reserved.operationId,
                        generationId: reply.generationId,
                        act: "REVISE",
                        extracted,
                        refuseCode:
                          typeof documentSave.reason === "string"
                            ? documentSave.reason
                            : "HISTORICAL_CONFIRMATION_REQUIRED",
                        d4Attempted: false,
                        d4Effect: null,
                      });
                    } else {
                    // P0-A — REVISE via conversation never writes D4 unless explicit conserve of sealed pdoc.
                    // Absence of documentFocus must NOT fall through to admit/seal (prior gap).
                    // Sas manual editor uses documents API directly — out of this branch.
                    // Human conserve authority: exact DOC_CONSERVE_PROPOSAL transmit + sealed
                    // candidate identity on focus (button sets conserveProposal; transmit alone
                    // with bound pdoc is the same explicit choice — freeform text never writes).
                    const conserveRequested =
                      Boolean(focus?.pendingCandidateId) &&
                      Boolean(focus?.documentId) &&
                      isConserveProposalTransmit(content);
                    if (!conserveRequested) {
                      // Métier title only — never promote document-part-N synthetic labels.
                      const rawPropTitle = durableProposal?.title?.trim() || "";
                      const safePropTitle = /^document-part-\d+$/i.test(rawPropTitle)
                        ? ""
                        : rawPropTitle;
                      const proposalTitle =
                        /^#\s+(.+?)(?:\r?\n|$)/.exec(mergedContent)?.[1]?.trim() ||
                        safePropTitle ||
                        target.title;
                      // Historical proposals require a server hauth already bound on focus.
                      if (
                        sourceIsHistorical &&
                        !focus?.historicalAuthorizationId
                      ) {
                        documentSave = {
                          status: "NOT_EXECUTED",
                          reason: "HISTORICAL_CONFIRMATION_SERVER_REQUIRED",
                          documentId: target.documentId,
                          baseRevisionId: target.baseRevisionId,
                          act: "REVISE",
                        };
                        emitDocumentProposalObs({
                          requestId,
                          operationId: reserved.operationId,
                          generationId: reply.generationId,
                          act: "REVISE",
                          extracted,
                          refuseCode: "HISTORICAL_CONFIRMATION_SERVER_REQUIRED",
                          d4Attempted: false,
                          d4Effect: null,
                        });
                      } else {
                      const stashedCandidate = await stashPendingDocumentCandidate({
                        commandId: reserved.commandId,
                        ownerToken: reserved.ownerToken,
                        preparationId,
                        pilotId,
                        documentId: target.documentId,
                        sourceRevisionId: target.baseRevisionId,
                        observedHeadRevisionId: observedHeadId,
                        title: proposalTitle,
                        contentMarkdown: mergedContent,
                        historicalAuthorizationId:
                          focus?.historicalAuthorizationId ?? null,
                      });
                      if (!stashedCandidate.ok) {
                        documentSave = {
                          status: "NOT_EXECUTED",
                          reason: stashedCandidate.reason,
                          documentId: target.documentId,
                          baseRevisionId: target.baseRevisionId,
                          act: "REVISE",
                        };
                      } else {
                        const summary = pendingCandidateSummary(stashedCandidate.candidate);
                        pendingDocumentCandidateOut = {
                          ...summary,
                          contentMarkdown: stashedCandidate.candidate.contentMarkdown,
                        };
                        documentSave = {
                          status: "NOT_EXECUTED",
                          reason: "PROPOSAL_PENDING_CONSERVATION",
                          documentId: target.documentId,
                          baseRevisionId: target.baseRevisionId,
                          act: "REVISE",
                        };
                        continueChoicesOverride = [
                          {
                            id: "conserve-proposal",
                            label: "Conserver comme nouvelle version",
                            transmitText: DOC_CONSERVE_PROPOSAL,
                          },
                        ];
                      }
                      emitDocumentProposalObs({
                        requestId,
                        operationId: reserved.operationId,
                        generationId: reply.generationId,
                        act: "REVISE",
                        extracted,
                        refuseCode: "PROPOSAL_PENDING_CONSERVATION",
                        d4Attempted: false,
                        d4Effect: null,
                      });
                      }
                    } else {
                    // F1/P0-A/B conserve: sealed candidate required — never regenerate; never trust client body.
                    let conserveContent = mergedContent;
                    let conserveTitle = target.title;
                    let conserveSource = reviseSource;
                    let conserveBlocked: string | null = null;
                    const candidateId = focus?.pendingCandidateId?.trim() || "";
                    if (!candidateId) {
                      conserveBlocked = "PENDING_CANDIDATE_REQUIRED";
                    } else {
                      const loaded = await loadPendingDocumentCandidate({
                        pilotId,
                        preparationId,
                        candidateId,
                        expectedContentSha256: focus?.pendingCandidateContentSha256,
                      });
                      if (!loaded.ok) {
                        conserveBlocked = loaded.reason;
                      } else {
                        const c = loaded.candidate;
                        if (
                          c.documentId !== target.documentId ||
                          c.sourceRevisionId !== target.baseRevisionId
                        ) {
                          conserveBlocked = "CANDIDATE_IDENTITY_MISMATCH";
                        } else if (c.observedHeadRevisionId !== observedHeadId) {
                          conserveBlocked = "CANDIDATE_HEAD_MOVED";
                        } else {
                          const bound = assertHistoricalAuthBoundToCandidate({
                            sourceIsHistorical,
                            candidate: c,
                            authorization: serverAuth,
                            actualHeadRevisionId: actualHeadId,
                          });
                          if (!bound.ok) {
                            conserveBlocked = bound.reason;
                          } else {
                            // Exact inspected content — ignore freshly regenerated qualification body.
                            conserveContent = c.contentMarkdown;
                            conserveTitle = c.title;
                            conserveSource = {
                              kind: "SAME_TURN_SNAPSHOT",
                              commandId: c.turnCommandId,
                            };
                          }
                        }
                      }
                    }
                    if (conserveBlocked) {
                      documentSave = {
                        status: "NOT_EXECUTED",
                        reason: conserveBlocked,
                        documentId: target.documentId,
                        baseRevisionId: target.baseRevisionId,
                        act: "REVISE",
                      };
                      emitDocumentProposalObs({
                        requestId,
                        operationId: reserved.operationId,
                        generationId: reply.generationId,
                        act: "REVISE",
                        extracted,
                        refuseCode: conserveBlocked,
                        d4Attempted: false,
                        d4Effect: null,
                      });
                    } else {
                    const admitted = admitDocumentCommand({
                      commandId: reserved.commandId,
                      operationId: reserved.operationId,
                      userMessageId: reserved.userMessageId,
                      qualifiedIntentId: reviseIntent.id,
                      action: "REVISE",
                      preparationId,
                      documentId: target.documentId,
                      baseRevisionId: target.baseRevisionId,
                      ...(sourceIsHistorical
                        ? {
                            sourceRevisionId: target.baseRevisionId,
                            observedHeadRevisionId: observedHeadId,
                            confirmedHistoricalSource,
                          }
                        : focus?.sourceRevisionId
                          ? {
                              sourceRevisionId: target.baseRevisionId,
                              observedHeadRevisionId: observedHeadId,
                              confirmedHistoricalSource: false,
                            }
                          : {}),
                      sectionHint: documentAct.sectionHint,
                      source: conserveSource,
                      title: conserveTitle,
                      contentMarkdown: conserveContent,
                      clientCorrelationSalt: clientSalt,
                    });
                    if (!admitted.ok) {
                      documentSave = {
                        status: "NOT_EXECUTED",
                        reason: admitted.reason,
                        documentId: target.documentId,
                        baseRevisionId: target.baseRevisionId,
                        act: "REVISE",
                      };
                    } else {
                      const sealed = await sealAndApplyDocumentCommand({
                        pilotId,
                        fence: {
                          commandId: reserved.commandId,
                          ownerToken: reserved.ownerToken,
                          beforeFenceCheck: turnRaceHooks.beforeD4Effect,
                        },
                        binding: admitted.binding,
                      });
                      if (!sealed.sealApplied) {
                        documentSave = {
                          status: "NOT_EXECUTED",
                          reason: "BINDING_SEAL_FAILED",
                          documentId: target.documentId,
                          baseRevisionId: target.baseRevisionId,
                          act: "REVISE",
                        };
                      } else {
                        const revised = sealed.effect;
                        documentSave = {
                          ...revised,
                          act: "REVISE",
                          baseRevisionId:
                            "baseRevisionId" in revised &&
                            typeof (revised as { baseRevisionId?: string }).baseRevisionId ===
                              "string"
                              ? (revised as { baseRevisionId: string }).baseRevisionId
                              : target.baseRevisionId,
                        };
                        if (
                          documentSave.status === "AVAILABLE" &&
                          focus?.pendingCandidateId
                        ) {
                          await markPendingCandidateConsumed({
                            pilotId,
                            preparationId,
                            candidateId: focus.pendingCandidateId,
                          });
                        }
                      }
                    }
                    if (
                      documentSave.status !== "AVAILABLE" &&
                      documentSave.status !== "CONFLICT" &&
                      !(documentSave.status === "FAILED" && documentSave.idempotentReplay)
                    ) {
                      documentSaveUnknown =
                        documentSave.status === "UNKNOWN" || documentSave.status === "FAILED";
                    }
                    emitDocumentProposalObs({
                      requestId,
                      operationId: reserved.operationId,
                      generationId: reply.generationId,
                      act: "REVISE",
                      extracted,
                      scopeVerdict: "OK",
                      refuseCode:
                        documentSave.status === "AVAILABLE" || documentSave.status === "CONFLICT"
                          ? null
                          : (documentSave.reason ?? null),
                      d4Attempted: true,
                      d4Effect: documentSave.status ?? null,
                    });
                    } // conserveBlocked else
                    } // conserveRequested else
                    } // historical confirmation gate
                  } // reviseIntents cardinality else
              } // noDelta else — seal Nora proposal as-is
            } // reviseProposalContent present
            } // else: non-conserve proposal path
          }
          emitObs({
            event_name: "d3.turn.document_revise",
            component: "d3.conversation",
            request_id: requestId,
            operation_id: reserved.operationId,
            generation_id: reply.generationId,
            outcome:
              documentSave?.status === "AVAILABLE"
                ? "SUCCESS"
                : documentSave?.status === "CONFLICT"
                  ? "FAILED"
                  : documentSave?.status === "FAILED"
                    ? "FAILED"
                    : "UNKNOWN",
            meta: {
              act: "REVISE",
              status: documentSave?.status ?? null,
              refuse_code: documentSave?.reason ?? null,
              d4_effect: documentSave?.status ?? null,
            },
          });
        } catch {
          documentSave = { status: "UNKNOWN", reason: "DOCUMENT_REVISE_EXCEPTION", act: "REVISE" };
          documentSaveUnknown = true;
          emitObs({
            event_name: "d3.turn.document_revise_failed",
            component: "d3.conversation",
            request_id: requestId,
            operation_id: reserved.operationId,
            generation_id: reply.generationId,
            outcome: "UNKNOWN",
            error_category: "DOCUMENT_REVISE_EXCEPTION",
          });
        }
      }
  }

  const documentEffectForAck: DocumentEffectSummary | null =
    documentSave && !ownershipLostBeforeD4
      ? {
          act: documentSave.act ?? (documentAct.kind === "REVISE" ? "REVISE" : "CREATE"),
          status: documentSave.status,
          documentId: documentSave.documentId,
          revisionId: documentSave.revisionId,
          revisionNumber: documentSave.revisionNumber,
          baseRevisionId: documentSave.baseRevisionId,
          reason: documentSave.reason,
          idempotentReplay: documentSave.idempotentReplay,
        }
      : documentAct.kind !== "NONE" && !ownershipLostBeforeD4
        ? {
            act: documentAct.kind === "REVISE" ? "REVISE" : "CREATE",
            // S05 block / skipped owner path: not a transactional UNKNOWN.
            status: "NOT_EXECUTED",
            reason: pendingBlockReason ?? "NO_EFFECT_OBSERVED",
          }
        : // Loyal pre-effect: plausible write language, not qualified → NOT_EXECUTED (never fake FAILED).
          documentAct.kind === "NONE" &&
            documentaryIntentSignal &&
            !ownershipLostBeforeD4 &&
            reply.status === "COMPLETE"
          ? {
              act: "NONE",
              status: "NOT_EXECUTED",
              reason: "NO_EXPLICIT_WRITE",
            }
          : null;

  let missionProjection: MissionProjection | null = null;
  let continueFailedAfterEffect = false;
  let restitutionPending = false;
  let assistantBody = reply.content;
  const attachmentClarifyDraft =
    qualification.cognitiveWorkRelation === "CLARIFY" &&
    (qualification.continueChoices?.length ?? 0) > 0 &&
    Boolean(qualification.replyDraft?.trim());
  if (!assistantBody.trim() && attachmentClarifyDraft) {
    assistantBody = qualification.replyDraft!.trim();
  }
  if (isolatedDocumentRefusal && documentSave?.status !== "AVAILABLE") {
    const reviseRefused = qualification.intents.some(
      (intent) =>
        intent.capabilityId === "d4.revise_document" &&
        (qualification.intentAdmissionRefusals ?? []).some(
          (row) =>
            row.intentId === intent.id && row.reason.startsWith("DOCUMENT_PROPOSAL_INVALID:"),
        ),
    );
    documentSave = {
      act: reviseRefused ? "REVISE" : "CREATE",
      status: "NOT_EXECUTED",
      reason: "DOCUMENT_PROPOSAL_INVALID",
    };
  }

  // Publication mission: same-turn D4 CREATE/REVISE OR publish-existing (no D4 AVAILABLE gate).
  // Restitution belongs to Nora after Studio outcome — never a fixed pre-effect hedge.
  let publicationEffectView: PublicationEffectView = null;

  // Effective path: qualification path, or root clarification → derived filename.
  const clarifyingRefs = clarifyingPublicationMission
    ? publicationRefsFromClarifyingMission(clarifyingPublicationMission)
    : { documentId: null, revisionId: null };

  if (
    allowOwnerEffects &&
    !ownershipLostBeforeD4 &&
    missionIntent.wantsPublish &&
    ctx.project?.id
  ) {
    const docsForPub = await listDocuments(pilotId, preparationId);
    let pubTarget = resolvePublicationDocumentTarget({
      sameTurnEffect: documentEffectForAck
        ? {
            status: documentEffectForAck.status ?? "UNKNOWN",
            documentId: documentEffectForAck.documentId ?? null,
            revisionId: documentEffectForAck.revisionId ?? null,
            revisionNumber: documentEffectForAck.revisionNumber ?? null,
            title: null,
          }
        : null,
      docs: docsForPub,
      documentHint: missionIntent.documentHint ?? null,
      objectRef:
        missionIntent.objectRef ?? clarifyingRefs.documentId ?? null,
      focus: opts?.documentFocus
        ? {
            documentId: opts.documentFocus.documentId,
            sourceRevisionId: opts.documentFocus.sourceRevisionId,
            sourceRevisionNumber: opts.documentFocus.sourceRevisionNumber,
            observedHeadRevisionId: opts.documentFocus.observedHeadRevisionId,
          }
        : clarifyingRefs.documentId && clarifyingRefs.revisionId
          ? {
              documentId: clarifyingRefs.documentId,
              sourceRevisionId: clarifyingRefs.revisionId,
              observedHeadRevisionId: clarifyingRefs.revisionId,
            }
          : null,
    });

    // D4 owner confirmation before any D7 prepare — never trust client focus alone.
    if (pubTarget.ok) {
      pubTarget = await confirmPublicationDocumentWithD4({
        pilotId,
        preparationId,
        target: pubTarget,
      });
    }

    const steps: MissionProjection["steps"] = [];
    if (pubTarget.ok && pubTarget.source === "same_turn_d4") {
      steps.push({
        id: "d4_create",
        capabilityId: "d4.create_document",
        status: "DONE",
        correlationKey: missionKeys.document,
        documentId: pubTarget.documentId,
        revisionId: pubTarget.revisionId ?? undefined,
      });
    } else if (pubTarget.ok) {
      steps.push({
        id: "d4_source",
        capabilityId: "d4.create_document",
        status: "DONE",
        correlationKey: missionKeys.document,
        documentId: pubTarget.documentId,
        revisionId: pubTarget.revisionId ?? undefined,
        reason: `EXISTING_DOC:${pubTarget.source}${pubTarget.overriddenImplicit ? ":OVERRIDE_IMPLICIT" : ""}`,
      });
    }

    const resolvedPath = resolvePublicationPathAfterClarification({
      userText: content,
      qualifiedPath: missionIntent.targetPath,
      documentTitle: pubTarget.ok
        ? pubTarget.title
        : missionIntent.documentHint,
    });
    const effectiveNeedsExplicitPath =
      Boolean(missionIntent.wantsPublish) && !resolvedPath;
    const effectiveTargetPath = resolvedPath;

    if (!pubTarget.ok) {
      const clarify =
        pubTarget.reason === "AMBIGUOUS" ||
        pubTarget.reason === "NOT_FOUND" ||
        pubTarget.reason === "REVISION_NOT_FOUND" ||
        pubTarget.reason === "NO_AVAILABLE_REVISION" ||
        pubTarget.reason === "EXPLICIT_FOCUS_CONFLICT";
      const refused =
        pubTarget.reason === "FORBIDDEN" || pubTarget.reason === "REVISION_MISMATCH";
      steps.push({
        id: "d7_prepare",
        capabilityId: "d7.prepare_publication",
        status: clarify ? "PENDING" : "FAILED",
        correlationKey: missionKeys.publication,
        reason: `${pubTarget.reason}${pubTarget.detail ? `:${pubTarget.detail}` : ""}`,
      });
      missionProjection = {
        clientIntentKey,
        status: clarify ? "AWAITING_CLARIFICATION" : "PARTIAL_FAILED_STEP",
        goalSummary: refused
          ? "Publication refusée — cible documentaire invalide"
          : "Publication — document ou révision à préciser",
        steps,
        restitution: continueFailedAfterEffect ? "PENDING" : "DELIVERED",
      };
      publicationEffectView = {
        attempted: true,
        outcome: refused ? "REFUSED_AUTHORITY" : "AWAITING_CLARIFICATION",
        reason:
          pubTarget.reason === "AMBIGUOUS"
            ? "Plusieurs documents correspondent — précisez lequel publier."
            : pubTarget.reason === "FORBIDDEN"
              ? "Document inaccessible pour ce Pilote ou ce projet."
              : pubTarget.reason === "REVISION_MISMATCH"
                ? "La révision indiquée n'appartient pas au document demandé."
                : pubTarget.reason === "REVISION_NOT_FOUND"
                  ? "Révision demandée introuvable ou non publiable."
                  : "Document ou révision de publication non déterminé.",
      };
    } else if (!pubTarget.revisionId) {
      steps.push({
        id: "d7_prepare",
        capabilityId: "d7.prepare_publication",
        status: "PENDING",
        correlationKey: missionKeys.publication,
        documentId: pubTarget.documentId,
        reason: "REVISION_REQUIRED",
      });
      missionProjection = {
        clientIntentKey,
        status: "AWAITING_CLARIFICATION",
        goalSummary: "Publication — révision à préciser",
        steps,
        restitution: "DELIVERED",
      };
      publicationEffectView = {
        attempted: true,
        outcome: "AWAITING_CLARIFICATION",
        reason: "Révision de publication non déterminée.",
        documentTitle: pubTarget.title,
        revisionNumber: pubTarget.revisionNumber,
      };
    } else if (effectiveNeedsExplicitPath) {
      // P1-E: no silent path/branch deduction — clarify before D7 prepare.
      steps.push({
        id: "d7_prepare",
        capabilityId: "d7.prepare_publication",
        status: "PENDING",
        correlationKey: missionKeys.publication,
        documentId: pubTarget.documentId,
        revisionId: pubTarget.revisionId,
        reason: missionIntent.clarify ?? "PATH_REQUIRED",
      });
      missionProjection = {
        clientIntentKey,
        status: "AWAITING_CLARIFICATION",
        goalSummary: "Document identifié — chemin Git requis avant préparation",
        steps,
        restitution: continueFailedAfterEffect ? "PENDING" : "DELIVERED",
      };
      publicationEffectView = {
        attempted: true,
        outcome: "AWAITING_CLARIFICATION",
        reason: missionIntent.clarify ?? "Chemin de publication Git manquant.",
        documentTitle: pubTarget.title,
        revisionNumber: pubTarget.revisionNumber,
      };
    } else if (await requireTurnOwnership(reserved.commandId, reserved.ownerToken)) {
      const designatedBase = missionIntent.targetBranch?.trim() || null;
      const explicitPublicationBranch = missionIntent.publicationBranch?.trim() || null;
      const namedDestination =
        explicitPublicationBranch ||
        (missionIntent.openPullRequest !== true ? designatedBase : null);
      const nativeRows = await listGitNativePublicationAttemptsForTurn({
        pilotId,
        projectId: ctx.project.id,
        clientTurnKey: clientIntentKey,
      });
      const qualifiedDocumentId = pubTarget.documentId;
      const qualifiedRevisionId = pubTarget.revisionId ?? "";
      const gitNativePrior =
        nativeRows.find((row) => {
          try {
            return gitNativePlanMatchesQualification(JSON.parse(row.planJson), {
              documentId: qualifiedDocumentId,
              revisionId: qualifiedRevisionId,
              targetPath: effectiveTargetPath,
              namedDestination,
            });
          } catch {
            return false;
          }
        }) ?? null;
      const prepared = gitNativePrior
        ? publicationPreparedFromExistingAttempt(gitNativePrior)
        : await preparePublicationForMission({
            pilotId,
            projectId: ctx.project.id,
            documentId: pubTarget.documentId,
            revisionId: pubTarget.revisionId,
            clientIntentKey,
            targetPath: effectiveTargetPath,
            targetBranch: designatedBase,
            publicationBranch: explicitPublicationBranch,
            openPullRequest: missionIntent.openPullRequest ?? null,
            repositoryFullName: missionIntent.repositoryHint,
          });
      if (prepared.ok) {
        const prepStep: MissionProjection["steps"][number] = {
          id: "d7_prepare",
          capabilityId: "d7.prepare_publication",
          status: prepared.status === "PREPARED" ? "WAITING" : "DONE",
          correlationKey: missionKeys.publication,
          attemptId: prepared.attemptId,
          documentId: pubTarget.documentId,
          revisionId: pubTarget.revisionId,
        };
        steps.push(prepStep);

        let missionStatus: MissionProjection["status"] = "AWAITING_PILOT_AUTH";
        let goalSummary = "Publication Git (attente autorisation Pilote)";
        let authorizeCalled = false;

        if (!missionIntent.mayAuthorize) {
          steps.push({
            id: "d7_prepare",
            capabilityId: "d7.prepare_publication",
            status: "PENDING",
            correlationKey: missionKeys.publication,
            documentId: pubTarget.documentId,
            revisionId: pubTarget.revisionId,
            reason: missionIntent.conditionText ?? missionIntent.conditionStatus,
          });
          missionProjection = {
            clientIntentKey,
            status: "AWAITING_CLARIFICATION",
            goalSummary:
              missionIntent.conditionStatus === "NONE"
                ? "Publication préparée — autorisation d'exécution non qualifiée"
                : "Publication — condition non satisfaite ou non prouvée",
            steps,
            restitution: continueFailedAfterEffect ? "PENDING" : "DELIVERED",
          };
          publicationEffectView = {
            attempted: true,
            outcome: "AWAITING_CLARIFICATION",
            reason:
              missionIntent.conditionText ??
              "La publication n'est pas autorisée tant que sa condition n'est pas prouvée.",
            documentTitle: pubTarget.title,
            revisionNumber: pubTarget.revisionNumber,
          };
        } else {
        const mandateAdmission = await admitConversationalPublicationMandate({
          pilotId,
          projectId: ctx.project.id,
          attemptId: prepared.attemptId,
          userMessageId: reserved.userMessageId,
          userStatement: content,
          // Provenance: reserved turn key. Correlation: mission key (may equal turn key).
          clientTurnKey,
          missionClientIntentKey: clientIntentKey,
          qualifiedPath: effectiveTargetPath,
          qualifiedBranch: namedDestination,
          wantsPublishFromQual: missionIntent.mayAuthorize,
          conditionStatus: missionIntent.conditionStatus,
        });

        if (mandateAdmission.authorized && mandateAdmission.decisionId) {
          publicationMandateDecisionId = mandateAdmission.decisionId;
          authorizeCalled = true;
          prepStep.decisionId = mandateAdmission.decisionId;
          const resumeStatus = mandateAdmission.missionResume?.status ?? "AUTHORIZED";
          if (resumeStatus === "COMPLETED") {
            prepStep.status = "DONE";
            missionStatus = "COMPLETED";
            goalSummary = "Publication Git (mandat conversationnel + effet terminé)";
            publicationEffectView =
              (await buildPublicationEffectViewFromAttempt({
                pilotId,
                projectId: ctx.project.id,
                attemptId: prepared.attemptId,
                outcome: "COMPLETED",
                documentTitle: pubTarget.title,
                revisionNumber: pubTarget.revisionNumber,
                decisionId: mandateAdmission.decisionId,
              })) ?? {
                attempted: true,
                outcome: "COMPLETED",
                documentTitle: pubTarget.title,
                revisionNumber: pubTarget.revisionNumber,
                attemptId: prepared.attemptId,
                decisionId: mandateAdmission.decisionId,
                repositoryFullName: missionIntent.repositoryHint,
                commitSha: mandateAdmission.missionResume?.commitSha ?? null,
                prNumber: mandateAdmission.missionResume?.prNumber ?? null,
              };
          } else if (
            resumeStatus === "DISPATCHED" ||
            resumeStatus === "AMBIGUOUS" ||
            mandateAdmission.missionResume?.dispatched
          ) {
            prepStep.status = "WAITING";
            missionStatus = "ACTIVE";
            goalSummary = "Publication Git (mandat conversationnel — dispatch en cours)";
            publicationEffectView = {
              attempted: true,
              outcome: "UNKNOWN",
              reason: "Dispatch en cours — résultat Studio non encore consolidé.",
              documentTitle: pubTarget.title,
              revisionNumber: pubTarget.revisionNumber,
              attemptId: prepared.attemptId,
              decisionId: mandateAdmission.decisionId,
            };
          } else {
            prepStep.status = "WAITING";
            missionStatus = "AWAITING_PILOT_AUTH";
            goalSummary =
              "Publication Git (mandat enregistré — reprise dispatch en attente)";
            publicationEffectView = {
              attempted: true,
              outcome: "PREPARED_AWAITING_AUTH",
              reason: "Autorisation enregistrée — effet non encore observé.",
              documentTitle: pubTarget.title,
              revisionNumber: pubTarget.revisionNumber,
              attemptId: prepared.attemptId,
              decisionId: mandateAdmission.decisionId,
            };
          }
        } else if (
          mandateAdmission.attempted &&
          mandateAdmission.reasonCode &&
          !["ALREADY_AUTHORIZED", "REFUSED", "MERGE_ONLY", "NO_PUBLISH_QUAL"].includes(
            mandateAdmission.reasonCode,
          ) &&
          (mandateAdmission.reasonCode === "AMBIGUOUS_PATH" ||
            mandateAdmission.reasonCode === "AMBIGUOUS_BRANCH" ||
            mandateAdmission.reasonCode === "PLAN_DRIFT" ||
            mandateAdmission.reasonCode === "AMBIGUOUS")
        ) {
          missionStatus = "AWAITING_CLARIFICATION";
          goalSummary = "Publication préparée — mandat conversationnel ambigu (précision requise)";
          prepStep.reason = mandateAdmission.reason ?? mandateAdmission.reasonCode;
          publicationEffectView = {
            attempted: true,
            outcome: "AWAITING_CLARIFICATION",
            reason: mandateAdmission.reason ?? mandateAdmission.reasonCode,
            documentTitle: pubTarget.title,
            revisionNumber: pubTarget.revisionNumber,
            attemptId: prepared.attemptId,
          };
        } else if (
          mandateAdmission.attempted &&
          (mandateAdmission.reasonCode === "REFUSED" ||
            mandateAdmission.reasonCode === "INSUFFICIENT_PERMISSION")
        ) {
          prepStep.status = "FAILED";
          missionStatus = "PARTIAL_FAILED_STEP";
          goalSummary = "Publication refusée — autorité insuffisante";
          publicationEffectView = {
            attempted: true,
            outcome: "REFUSED_AUTHORITY",
            reason: mandateAdmission.reason ?? mandateAdmission.reasonCode,
            documentTitle: pubTarget.title,
            revisionNumber: pubTarget.revisionNumber,
            attemptId: prepared.attemptId,
          };
        } else {
          publicationEffectView = {
            attempted: true,
            outcome: "PREPARED_AWAITING_AUTH",
            reason: mandateAdmission.reason ?? "Préparation disponible — autorisation Pilote requise.",
            documentTitle: pubTarget.title,
            revisionNumber: pubTarget.revisionNumber,
            attemptId: prepared.attemptId,
          };
        }

        missionProjection = {
          clientIntentKey,
          status: missionStatus,
          goalSummary,
          steps,
          restitution: continueFailedAfterEffect ? "PENDING" : "DELIVERED",
        };
        emitObs({
          event_name: mandateAdmission.authorized
            ? "d3.mission.prepared_conversational_authorize"
            : "d3.mission.prepared_awaiting_auth",
          component: "d3.mission_continuity",
          request_id: requestId,
          operation_id: reserved.operationId,
          generation_id: reply.generationId,
          outcome: mandateAdmission.authorized ? "SUCCESS" : "PARTIAL",
          meta: {
            attempt_id: prepared.attemptId,
            document_id: pubTarget.documentId,
            authorize_called: authorizeCalled,
            mandate_reason: mandateAdmission.reasonCode ?? null,
            decision_id: mandateAdmission.decisionId,
            publish_source: pubTarget.source,
          },
        });
        }
      } else {
        const refusedWrite =
          prepared.code === "WRITE_DISABLED" ||
          /ALLOW_MUTATIONS|écritures GitHub|WRITE/i.test(prepared.message);
        steps.push({
          id: "d7_prepare",
          capabilityId: "d7.prepare_publication",
          status: "FAILED",
          correlationKey: missionKeys.publication,
          documentId: pubTarget.documentId,
          revisionId: pubTarget.revisionId,
          reason: `${prepared.code}:${prepared.message}`,
        });
        missionProjection = {
          clientIntentKey,
          status: "PARTIAL_FAILED_STEP",
          goalSummary: refusedWrite
            ? "Publication refusée — écritures GitHub désactivées"
            : "Document identifié — préparation Git non réalisée",
          steps,
          restitution: continueFailedAfterEffect ? "PENDING" : "CANONICAL",
        };
        publicationEffectView = {
          attempted: true,
          outcome: refusedWrite ? "REFUSED_WRITE_DISABLED" : "DISPATCH_FAILED",
          reason: prepared.message,
          documentTitle: pubTarget.title,
          revisionNumber: pubTarget.revisionNumber,
        };
      }
    }

    if (continueFailedAfterEffect && missionProjection) {
      missionProjection = {
        ...missionProjection,
        restitution: "PENDING",
      };
    }
  }

  if (
    allowOwnerEffects &&
    !ownershipLostBeforeD4 &&
    ctx.project?.id &&
    reserved.userMessageId
  ) {
    const publicationIntents = effectIntents(qualification).filter(
      (intent) =>
        intent.capabilityId === "d7.prepare_publication" ||
        intent.capabilityId === "d7.dispatch_publication",
    );
    if (publicationIntents.length > 1) {
      const siblingDocs = await listDocuments(pilotId, preparationId);
      const claimedAttemptIds = new Set(
        (missionProjection?.steps ?? [])
          .map((step) => step.attemptId)
          .filter((id): id is string => Boolean(id)),
      );
      for (const intent of publicationIntents.slice(1)) {
        const condition = structuredEffectCondition(intent.parameters ?? {});
        if (condition.status !== "NONE") continue;
        const siblingPath =
          intent.parameters.publicationPath?.trim() ||
          intent.parameters.pathHint?.trim() ||
          null;
        if (!siblingPath) continue;
        const siblingTarget = resolvePublicationDocumentTarget({
          sameTurnEffect: null,
          docs: siblingDocs,
          documentHint: intent.parameters.documentHint?.trim() || null,
          objectRef: intent.parameters.objectRef?.trim() || null,
          focus: null,
        });
        if (!siblingTarget.ok || !siblingTarget.documentId || !siblingTarget.revisionId) continue;
        const siblingDocumentId = siblingTarget.documentId;
        const siblingRevisionId = siblingTarget.revisionId;
        const siblingDestination =
          intent.parameters.publicationBranch?.trim() ||
          (intent.parameters.openPullRequest !== "true"
            ? intent.parameters.baseBranch?.trim() || null
            : null);
        const siblingRows = await listGitNativePublicationAttemptsForTurn({
          pilotId,
          projectId: ctx.project.id,
          clientTurnKey: clientIntentKey,
        });
        const sibling = siblingRows.find((row) => {
          if (claimedAttemptIds.has(row.id) || row.status !== "PREPARED") return false;
          try {
            return gitNativePlanMatchesQualification(JSON.parse(row.planJson), {
              documentId: siblingDocumentId,
              revisionId: siblingRevisionId,
              targetPath: siblingPath,
              namedDestination: siblingDestination,
            });
          } catch {
            return false;
          }
        });
        if (!sibling) continue;
        const siblingAdmission = await admitConversationalPublicationMandate({
          pilotId,
          projectId: ctx.project.id,
          attemptId: sibling.id,
          userMessageId: reserved.userMessageId,
          userStatement: content,
          clientTurnKey,
          missionClientIntentKey: clientIntentKey,
          qualifiedPath: siblingPath,
          qualifiedBranch: siblingDestination,
          wantsPublishFromQual: true,
          conditionStatus: "NONE",
        });
        if (siblingAdmission.authorized) claimedAttemptIds.add(sibling.id);
      }
    }
  }

  // Documentary merge — distinct D6 mandate (publication ≠ merge).
  // E08-S02: durable qualification owns métier routing — no closed verb-list gate.
  // Fail-closed: refuse / contradiction / open condition / non-authorizing talk.
  const mergeIntent = studioProjection.merge;
  const mergeRequestedPr =
    mergeIntent.prNumber != null && mergeIntent.prNumber > 0 ? mergeIntent.prNumber : null;
  if (
    allowOwnerEffects &&
    !ownershipLostBeforeD4 &&
    ctx.project?.id &&
    mergeIntent.wantsMerge &&
    mergeIntent.conditionStatus === "NONE"
  ) {
    if (await requireTurnOwnership(reserved.commandId, reserved.ownerToken)) {
      const mergeAdmit = await admitConversationalMergeMandate({
        pilotId,
        projectId: ctx.project.id,
        userMessageId: reserved.userMessageId,
        userStatement: content,
        clientTurnKey: clientIntentKey,
        requestedPrNumber: mergeRequestedPr,
        repositoryFullNameHint: mergeIntent.repositoryHint,
        wantsMergeFromQual: mergeIntent.wantsMerge,
        conditionStatus: mergeIntent.conditionStatus,
        conditionText: mergeIntent.conditionText,
      });
      if (mergeAdmit.authorized && mergeAdmit.attemptId) {
        const mergeStep = {
          id: "d7_merge",
          capabilityId: "d7.merge_publication",
          status:
            mergeAdmit.dispatchStatus === "COMPLETED"
              ? ("DONE" as const)
              : ("WAITING" as const),
          correlationKey: `merge:mission:${clientIntentKey}`,
          attemptId: mergeAdmit.attemptId,
          decisionId: mergeAdmit.decisionId ?? undefined,
          reason: mergeAdmit.reasonCode,
        };
        if (!missionProjection) {
          missionProjection = {
            clientIntentKey,
            status: mergeAdmit.dispatchStatus === "COMPLETED" ? "COMPLETED" : "ACTIVE",
            goalSummary:
              mergeAdmit.dispatchStatus === "COMPLETED"
                ? `Merge documentaire conversationnel terminé (PR #${mergeAdmit.resolvedPrNumber ?? "?"})`
                : `Merge documentaire — mandat D6 (PR #${mergeAdmit.resolvedPrNumber ?? "?"})`,
            steps: [mergeStep],
            restitution: "CANONICAL",
          };
        } else {
          missionProjection = {
            ...missionProjection,
            steps: [...missionProjection.steps, mergeStep],
            status:
              mergeAdmit.dispatchStatus === "COMPLETED"
                ? "COMPLETED"
                : missionProjection.status,
            goalSummary:
              mergeAdmit.dispatchStatus === "COMPLETED"
                ? `${missionProjection.goalSummary} · merge terminé`
                : `${missionProjection.goalSummary} · merge en cours`,
          };
        }
      } else if (
        mergeAdmit.attempted &&
        [
          "AMBIGUOUS_TARGET",
          "AMBIGUOUS_PR",
          "AMBIGUOUS",
          "AMBIGUOUS_REPOSITORY",
          "REPOSITORY_MISMATCH",
          "TARGET_UNRESOLVED",
          "PR_NOT_FOUND",
          "PR_MISMATCH",
          "NO_PUBLICATION",
          "PUBLICATION_NOT_FOUND",
          "PUBLICATION_NOT_COMPLETED",
          "CONDITION_OPEN",
          "CONDITION_UNPROVEN",
        ].includes(mergeAdmit.reasonCode ?? "")
      ) {
        const clarifyStep = {
          id: "d7_merge",
          capabilityId: "d7.merge_publication",
          status: "PENDING" as const,
          correlationKey: `merge:mission:${clientIntentKey}`,
          reason: mergeAdmit.reason ?? mergeAdmit.reasonCode,
        };
        if (!missionProjection) {
          missionProjection = {
            clientIntentKey,
            status: "AWAITING_CLARIFICATION",
            goalSummary:
              mergeAdmit.reasonCode === "CONDITION_OPEN" ||
              mergeAdmit.reasonCode === "CONDITION_UNPROVEN"
                ? "Merge documentaire — condition non satisfaite / non prouvée"
                : "Merge documentaire — précision requise",
            steps: [clarifyStep],
            restitution: "CANONICAL",
          };
        }
      }
      // REFUSED / NON_AUTHORIZING / NO_MERGE_QUAL: no prepare, no HD, no dispatch.
    }
  } else if (
    allowOwnerEffects &&
    !ownershipLostBeforeD4 &&
    ctx.project?.id &&
    mergeIntent.capabilityId === "d7.merge_publication" &&
    (mergeIntent.conditionStatus === "OPEN" ||
      mergeIntent.conditionStatus === "UNVERIFIABLE" ||
      mergeIntent.conditionStatus === "SATISFIED")
  ) {
    // E08-S01 — condition present ⇒ clarification / refuse, never silent drop.
    if (!missionProjection) {
      missionProjection = {
        clientIntentKey,
        status: "AWAITING_CLARIFICATION",
        goalSummary: "Merge documentaire — condition ouverte ou non prouvée",
        steps: [
          {
            id: "d7_merge",
            capabilityId: "d7.merge_publication",
            status: "PENDING",
            correlationKey: `merge:mission:${clientIntentKey}`,
            reason: mergeIntent.clarify ?? "CONDITION_OPEN",
          },
        ],
        restitution: "CANONICAL",
      };
    }
  }

  // D2 projection draft prepared here; persisted only AFTER durable terminal commit (Gap C).
  let preparationProjectionDraft: ReturnType<typeof draftProjectionFromQualification> = null;
  let preparationProjectionAck:
    | { status: string; revision?: number; assessment?: string }
    | null = null;
  if (allowOwnerEffects && !ownershipLostBeforeD4 && !ctx.project?.id) {
    const openFromQual = extractKnowledgeProposals(qualification)
      .filter((p) => p.kind === "OPEN_POINT")
      .map((p) => p.statement)
      .slice(0, 6);
    const proposedName =
      (qualification.proposedProjectName?.trim()
        ? qualification.proposedProjectName.trim()
        : null) ||
      studioIntent.proposedProjectName ||
      (qualification.proposedProjectNameConfirmed === true
        ? ctx.projection?.name?.value?.trim() || null
        : null);
    preparationProjectionDraft = draftProjectionFromQualification({
      preparationId,
      turnKey: clientIntentKey,
      qualificationStatus: qualification.status,
      goal: qualification.goal || "",
      projectIntention: qualification.projectIntention || "",
      desiredOutcome: qualification.desiredOutcome || "",
      initialScope: qualification.initialScope || "",
      // Pass through undefined when envelope omitted clarifications (≠ explicit []).
      clarifications: qualification.clarifications,
      proposedProjectName: proposedName,
      proposedProjectNameConfirmed: qualification.proposedProjectNameConfirmed === true,
      openPointStatements: openFromQual,
      preparationAssessment: qualification.preparationAssessment ?? null,
      preparationAssessmentExplanation:
        qualification.preparationAssessmentExplanation ?? null,
      // Goal→intention bootstrap only when no durable intention exists yet (R1).
      allowGoalIntentionBootstrap: !(ctx.projection?.intention?.value ?? "").trim(),
    });
    if (!preparationProjectionDraft && qualification.status === "UNAVAILABLE") {
      preparationProjectionAck = { status: "UNAVAILABLE" };
    }
  }

  // D2 — accompany project creation; Pilot explicit act remains mandatory (no implicit create).
  if (
    allowOwnerEffects &&
    !ownershipLostBeforeD4 &&
    studioIntent.wantsProjectCreate &&
    !ctx.project?.id
  ) {
    const proposed =
      (studioIntent.proposedProjectName?.trim()
        ? studioIntent.proposedProjectName.trim()
        : null) || "Nouveau projet";
    let d2Mission = emptyMission(
      clientIntentKey,
      `Création de projet «${proposed}» — attente acte Pilote`,
    );
    d2Mission = {
      ...d2Mission,
      originalUserText: content,
      pendingDocumentBrief: studioIntent.pendingDocumentBrief ?? undefined,
      preparationId,
      proposedProjectName: proposed,
      ownerActBinding: buildD2OwnerActBinding(preparationId, clientIntentKey),
    };
    d2Mission = mergeMissionSteps(d2Mission, [buildD2AwaitingStep(proposed)], "AWAITING_PILOT_ACT");
    if (
      studioIntent.wantsFollowOnDocument ||
      studioIntent.documentAct.kind === "CREATE" ||
      studioIntent.publication.wantsPublish
    ) {
      d2Mission = mergeMissionSteps(d2Mission, [
        buildPendingDocumentStep("CREATE", studioIntent.pendingDocumentBrief),
      ]);
    }
    missionProjection = d2Mission;
  } else if (
    !missionProjection &&
    carriedMission &&
    (carriedMission.status === "ACTIVE" || carriedMission.status === "AWAITING_PILOT_ACT")
  ) {
    // Resume carried multi-domain mission after D2 confirmed (or still waiting).
    if (documentEffectForAck?.status === "AVAILABLE" && documentEffectForAck.documentId) {
      const steps = carriedMission.steps.map((s) =>
        s.id === "d4_create" || s.capabilityId === "d4.create_document"
          ? {
              ...s,
              status: "DONE" as const,
              documentId: documentEffectForAck.documentId,
              revisionId: documentEffectForAck.revisionId,
            }
          : s,
      );
      const stillOpen = steps.some((s) => s.status === "WAITING" || s.status === "PENDING");
      missionProjection = {
        ...carriedMission,
        steps,
        status:
          carriedMission.status === "AWAITING_PILOT_ACT"
            ? "AWAITING_PILOT_ACT"
            : stillOpen
              ? "ACTIVE"
              : "COMPLETED",
        restitution: continueFailedAfterEffect ? "PENDING" : "DELIVERED",
      };
    } else {
      missionProjection = carriedMission;
    }
  }

  // P1: PREPARE-only conflict must be observable without D4 mutation or silent rewrite.
  if (
    proposalAuthorityConflict &&
    !documentSave &&
    !ownershipLostBeforeD4 &&
    documentAct.kind === "NONE"
  ) {
    documentSave = {
      status: "NOT_EXECUTED",
      reason: proposalAuthorityConflict,
    };
  }

  // Operational confirmations stay in the durable activity, not the conversational body.
  // A failed append must not cancel an owner result already confirmed.
  let activityMissedCount = 0;
  if (!ownershipLostBeforeD4) {
    const facts = [
      ...knowledgeEffectActivityFacts(knowledgeEffectRecords).map((fact) => ({
        ...fact,
        phase: "nora.effect.knowledge",
        kind: "KNOWLEDGE_EFFECT",
        ownerRef: fact.ownerRef,
        subjectTitle: fact.subjectTitle,
        proposalKind: fact.proposalKind,
      })),
      ...pilotageEffectActivityFacts(pilotageEffectRecords).map((fact) => ({
        ...fact,
        phase: "nora.effect.pilotage",
        kind: "PILOTAGE_EFFECT",
      })),
      ...(isolatedDocumentRefusal
        ? [
            {
              phase: "nora.effect.document",
              kind: "DOCUMENT_EFFECT",
              status: "LIMITED" as const,
              summary:
                "La production documentaire demandée n'a pas été retenue : sa forme n'était pas recevable. Aucun document n'a été créé ou révisé.",
              ownerRef: null as string | null,
            },
          ]
        : []),
    ];
    let missed = facts;
    try {
      const { appendActivityEvent, appendActivityFactsSafely } = await import(
        "./activity-projection"
      );
      const result = await appendActivityFactsSafely(facts, async (fact) => {
        const ownerRef = fact.ownerRef?.trim() || "";
        await appendActivityEvent({
          conversationId: reserved.conversationId,
          turnCommandId: reserved.commandId,
          ownerPilotId: pilotId,
          generationId: reply.generationId ?? null,
          phase: fact.phase,
          nature:
            fact.status === "UNKNOWN"
              ? "UNCERTAIN"
              : fact.status === "COMPLETED"
                ? "COMPLETED"
                : "OBSERVED",
          status: fact.status,
          summary: fact.summary.slice(0, 240),
          detail: {
            kind: fact.kind,
            ...(ownerRef ? { ownerRef } : {}),
            ...("subjectTitle" in fact && fact.subjectTitle
              ? { subjectTitle: fact.subjectTitle }
              : {}),
            ...("proposalKind" in fact && fact.proposalKind
              ? { proposalKind: fact.proposalKind }
              : {}),
          },
          ownerToken: reserved.ownerToken,
        });
      });
      missed = result.missed;
    } catch {
      missed = facts;
    }
    activityMissedCount = missed.length;
  }

  if (ctx.project?.id && !publicationEffectView?.attempted) {
    const nativePrepared = await listGitNativePublicationAttemptsForTurn({
      pilotId,
      projectId: ctx.project.id,
      clientTurnKey,
    });
    const currentPrepared = nativePrepared.find((row) =>
      ["PREPARED", "AUTHORIZED", "DISPATCHED", "AMBIGUOUS", "COMPLETED"].includes(row.status),
    );
    if (currentPrepared) {
      let plan: {
        publicationBranch?: string;
        targetPath?: string;
        targetBranch?: string;
        repositoryFullName?: string;
      } = {};
      try {
        plan = JSON.parse(currentPrepared.planJson) as typeof plan;
      } catch {
        plan = {};
      }
      publicationEffectView = {
        attempted: true,
        outcome:
          currentPrepared.status === "COMPLETED"
            ? "COMPLETED"
            : currentPrepared.status === "AMBIGUOUS" || currentPrepared.status === "DISPATCHED"
              ? "UNKNOWN"
              : "PREPARED_AWAITING_AUTH",
        attemptId: currentPrepared.id,
        publicationBranch: plan.publicationBranch ?? null,
        targetPath: plan.targetPath ?? null,
        baseBranch: plan.targetBranch ?? null,
        repositoryFullName: plan.repositoryFullName ?? null,
        reason:
          currentPrepared.status === "PREPARED"
            ? "Préparation enregistrée — dispatch non commencé"
            : currentPrepared.status,
      };
    }
  }

  const factsBlock = ownershipLostBeforeD4
    ? ""
    : applicativeFactsForNora({
        document: documentSave
          ? {
              act: documentSave.act ?? documentEffectForAck?.act ?? null,
              status: documentSave.status,
              documentId: documentSave.documentId ?? null,
              revisionId: documentSave.revisionId ?? null,
              revisionNumber: documentSave.revisionNumber ?? null,
              reason: documentSave.reason ?? null,
              idempotentReplay: documentSave.idempotentReplay ?? null,
            }
          : documentEffectForAck,
        pilotage: pilotageEffectRecords,
        knowledge: knowledgeEffectRecords,
        publication: publicationEffectView,
        publicationRecognizedWithoutAttempt:
          Boolean(missionIntent.wantsPublish) && !publicationEffectView?.attempted,
        contract: contractPreparation,
        activityMissed: activityMissedCount,
      });
  const restitutionStance = ownerRestitutionStance({
    primaryContent: reply.content,
    primaryStatus: reply.status,
    activityMissed: activityMissedCount,
    ownershipHeld: !ownershipLostBeforeD4,
    document: documentSave
      ? { status: documentSave.status, documentId: documentSave.documentId ?? null }
      : documentEffectForAck
        ? { status: documentEffectForAck.status, documentId: documentEffectForAck.documentId ?? null }
        : null,
    publicationAttempted: Boolean(publicationEffectView?.attempted),
    publicationOutcome: publicationEffectView?.outcome ?? null,
    contractRecorded: Boolean(contractPreparation?.recorded),
    knowledge: knowledgeEffectRecords,
    pilotage: pilotageEffectRecords,
  });
  if (!ownershipLostBeforeD4 && factsBlock.trim()) {
    if (await requireTurnOwnership(reserved.commandId, reserved.ownerToken)) {
      try {
        const workId = cognitiveWorkMeta?.workId ?? null;
        let carriedResources: {
          inputTokens: number;
          outputTokens: number;
          segmentCalls: number;
          unknownUnreconciled: boolean;
          partialUnreconciled: boolean;
          emissionHolds?: CognitiveResources["emissionHolds"];
        } | null = null;
        let carriedOwnerToken: string | null = null;
        if (workId) {
          try {
            const work = await getCognitiveWork({ pilotId, workId });
            const reconciliation = usageReconciliationFlags(work.resources);
            carriedOwnerToken = work.ownerToken;
            carriedResources = {
              inputTokens: work.resources.inputTokens ?? 0,
              outputTokens: work.resources.outputTokens ?? 0,
              segmentCalls: work.resources.segmentCalls ?? 0,
              unknownUnreconciled: reconciliation.unknownUnreconciled,
              partialUnreconciled: reconciliation.partialUnreconciled,
              emissionHolds: work.resources.emissionHolds,
            };
          } catch {
            carriedResources = null;
          }
        }
        if (workId && !carriedResources) {
          continueFailedAfterEffect = true;
          restitutionPending = true;
          if (restitutionStance.continuationStillRequired && !restitutionStance.keepPrimaryWithoutContinuation) {
            const visibleFacts = pilotFacingApplicativeFacts({
              document: documentSave
                ? {
                    act: documentSave.act ?? documentEffectForAck?.act ?? null,
                    status: documentSave.status,
                    documentId: documentSave.documentId ?? null,
                    revisionId: documentSave.revisionId ?? null,
                    revisionNumber: documentSave.revisionNumber ?? null,
                    reason: documentSave.reason ?? null,
                    idempotentReplay: documentSave.idempotentReplay ?? null,
                  }
                : documentEffectForAck,
              pilotage: pilotageEffectRecords,
              knowledge: knowledgeEffectRecords,
              publication: publicationEffectView,
              publicationRecognizedWithoutAttempt:
                Boolean(missionIntent.wantsPublish) && !publicationEffectView?.attempted,
              contract: contractPreparation,
              activityMissed: activityMissedCount,
            }).trim();
            if (visibleFacts) assistantBody = visibleFacts;
          }
        } else {
        const continued = await cognitiveContinueFromFacts({
          userText: content,
          factsBlock,
          contextSnippets,
          primaryReply: reply.content || qualification.replyDraft || null,
          attestedReads: (reply.observedToolSources ?? [])
            .filter(
              (source) =>
                source.executedOperation === "read_imported_source" &&
                (source.coverage === "CONSULTED" ||
                  source.coverage === "PARTIAL" ||
                  source.coverage === "VERIFIED"),
            )
            .map((source) => ({
              filename: source.title ?? source.ref,
              coverage: source.coverage,
            })),
          cognitiveWorkId: workId,
          segmentIndex: carriedResources?.segmentCalls ?? null,
          workResources: carriedResources,
          durableEmission:
            workId && carriedOwnerToken
              ? { pilotId, workId, ownerToken: carriedOwnerToken }
              : null,
          usageIdentity: {
            ownerPilotId: pilotId,
            projectId: ctx.project?.id ?? null,
            preparationId,
            conversationId: reserved.conversationId,
            turnId: reserved.commandId,
          },
          consultation: ctx.project?.id
            ? {
                pilotId,
                projectId: ctx.project.id,
                preparationId,
                operationId: reserved.commandId,
              }
            : null,
        });
        const restitutionUsable =
          continued.status === "COMPLETE" &&
          continued.content.trim().length > 0 &&
          continued.qualification.status !== "UNAVAILABLE";
        if (restitutionUsable) {
          assistantBody = continued.content.trim();
        } else if (
          restitutionStance.keepPrimaryWithoutContinuation &&
          !restitutionStance.technicalGap
        ) {
          continueFailedAfterEffect = false;
          restitutionPending = false;
        } else {
          continueFailedAfterEffect = true;
          restitutionPending = true;
          if (restitutionStance.continuationStillRequired && !restitutionStance.keepPrimaryWithoutContinuation) {
            const visibleFacts = pilotFacingApplicativeFacts({
              document: documentSave
                ? {
                    act: documentSave.act ?? documentEffectForAck?.act ?? null,
                    status: documentSave.status,
                    documentId: documentSave.documentId ?? null,
                    revisionId: documentSave.revisionId ?? null,
                    revisionNumber: documentSave.revisionNumber ?? null,
                    reason: documentSave.reason ?? null,
                    idempotentReplay: documentSave.idempotentReplay ?? null,
                  }
                : documentEffectForAck,
              pilotage: pilotageEffectRecords,
              knowledge: knowledgeEffectRecords,
              publication: publicationEffectView,
              publicationRecognizedWithoutAttempt:
                Boolean(missionIntent.wantsPublish) && !publicationEffectView?.attempted,
              contract: contractPreparation,
              activityMissed: activityMissedCount,
            }).trim();
            if (visibleFacts) {
              assistantBody = visibleFacts;
            }
          }
        }
        if (workId && continued.streamingNotes?.includes("COGNITIVE_USAGE_UNKNOWN")) {
          const persisted = await markCognitiveUsageReconciliation({
            pilotId,
            workId,
            state: "UNKNOWN",
          });
          if (!persisted) {
            continueFailedAfterEffect = true;
            restitutionPending = true;
          }
        } else if (workId && continued.streamingNotes?.includes("COGNITIVE_USAGE_UNRECONCILED")) {
          const persisted = await markCognitiveUsageReconciliation({
            pilotId,
            workId,
            state: "UNRECONCILED",
          });
          if (!persisted) {
            continueFailedAfterEffect = true;
            restitutionPending = true;
          }
        }
        }
      } catch {
        continueFailedAfterEffect = true;
        restitutionPending = true;
        if (restitutionStance.continuationStillRequired && !restitutionStance.keepPrimaryWithoutContinuation) {
          const visibleFacts = pilotFacingApplicativeFacts({
            document: documentSave
              ? {
                  act: documentSave.act ?? documentEffectForAck?.act ?? null,
                  status: documentSave.status,
                  documentId: documentSave.documentId ?? null,
                  revisionId: documentSave.revisionId ?? null,
                  revisionNumber: documentSave.revisionNumber ?? null,
                  reason: documentSave.reason ?? null,
                  idempotentReplay: documentSave.idempotentReplay ?? null,
                }
              : documentEffectForAck,
            pilotage: pilotageEffectRecords,
            knowledge: knowledgeEffectRecords,
            publication: publicationEffectView,
            publicationRecognizedWithoutAttempt:
              Boolean(missionIntent.wantsPublish) && !publicationEffectView?.attempted,
            contract: contractPreparation,
            activityMissed: activityMissedCount,
          }).trim();
          if (visibleFacts) assistantBody = visibleFacts;
        }
      }
    } else {
      continueFailedAfterEffect = true;
      restitutionPending = true;
      if (restitutionStance.continuationStillRequired && !restitutionStance.keepPrimaryWithoutContinuation) {
        const visibleFacts = pilotFacingApplicativeFacts({
          document: documentSave
            ? {
                act: documentSave.act ?? documentEffectForAck?.act ?? null,
                status: documentSave.status,
                documentId: documentSave.documentId ?? null,
                revisionId: documentSave.revisionId ?? null,
                revisionNumber: documentSave.revisionNumber ?? null,
                reason: documentSave.reason ?? null,
                idempotentReplay: documentSave.idempotentReplay ?? null,
              }
            : documentEffectForAck,
          pilotage: pilotageEffectRecords,
          knowledge: knowledgeEffectRecords,
          publication: publicationEffectView,
          publicationRecognizedWithoutAttempt:
            Boolean(missionIntent.wantsPublish) && !publicationEffectView?.attempted,
          contract: contractPreparation,
          activityMissed: activityMissedCount,
        }).trim();
        if (visibleFacts) assistantBody = visibleFacts;
      }
    }
  }
  if (
    continueFailedAfterEffect &&
    missionProjection &&
    missionProjection.restitution === "DELIVERED"
  ) {
    missionProjection = { ...missionProjection, restitution: "PENDING" };
  }

  const assistantContentForCommit = ownershipLostBeforeD4 ? reply.content : assistantBody;

  const confirmedCapitalisations = capitalisation.capitalisations.filter(
    (c) => c.status === "AVAILABLE",
  );

  let turnStatus: "COMPLETE" | "FAILED" | "UNKNOWN" =
    ownershipLostBeforeD4
      ? "UNKNOWN"
      : reply.status === "COMPLETE"
        ? "COMPLETE"
        : reply.status === "INTERRUPTED"
          ? "UNKNOWN" // suspended cognitive work — not a failed turn fabrication
          : reply.status === "UNKNOWN"
            ? "UNKNOWN"
            : "FAILED";

  if (
    !ownershipLostBeforeD4 &&
    reply.status === "COMPLETE" &&
    (documentSaveUnknown || capitalisationError) &&
    documentAct.kind !== "NONE"
  ) {
    turnStatus = "UNKNOWN";
  } else if (
    !ownershipLostBeforeD4 &&
    reply.status === "COMPLETE" &&
    capitalisationError &&
    documentAct.kind === "NONE"
  ) {
    turnStatus = "UNKNOWN";
  }

  // Lost ownership ⇒ never claim COMPLETE even if reply looked complete.
  if (ownershipLostBeforeD4) {
    turnStatus = "UNKNOWN";
  }

  if (
    !ownershipLostBeforeD4 &&
    restitutionPending &&
    restitutionStance.continuationStillRequired &&
    !restitutionStance.keepPrimaryWithoutContinuation
  ) {
    turnStatus = "UNKNOWN";
  }

  // When ownership already lost, prefer DB reconstitution over in-memory lists
  // (local vars may omit effects committed earlier in the turn).
  let unknownCapReconstituted: Awaited<ReturnType<typeof reconstituteConfirmedD4Effects>> | null =
    null;
  if (ownershipLostBeforeD4 || turnStatus === "UNKNOWN") {
    unknownCapReconstituted = await reconstituteConfirmedD4Effects(pilotId, preparationId, {
      generationId: reply.generationId,
      userMessageId: reserved.userMessageId,
    });
  }

  const resultPayload: TurnResult = {
    userMessageId: reserved.userMessageId,
    assistantMessageId: ownershipLostBeforeD4 ? null : assistantId,
    operationId: reserved.operationId,
    requestId,
    turnCommandId: reserved.commandId,
    preparedContract,
    contractPreparation,
    realizationBilan,
    cognitiveWork: cognitiveWorkMeta,
    noraMode: reply.mode,
    status: turnStatus === "COMPLETE" ? reply.status : turnStatus,
    generationId: reply.generationId,
    policy: {
      version: reply.policy.policyVersion,
      profileType: reply.policy.profileType,
      profile: reply.policy.profile,
      modelRequested: reply.modelRequested,
      modelApplied: reply.modelApplied,
      effortRequested: reply.effortRequested,
      effortApplied: reply.effortApplied,
      reasonCodes: reply.policy.reasonCodes,
    },
    attempts: reply.attempts,
    toolCallsObserved: reply.toolCallsObserved,
    d4CharsReturned: reply.d4CharsReturned,
    streaming: {
      attempted: reply.streamingAttempted ?? false,
      delivered: reply.streamingDelivered ?? false,
      notes: reply.streamingNotes ?? null,
    },
    knowledgeSelection: {
      ...knowledgeForNora.counts,
      selectionMethod: knowledgeForNora.selectionMethod,
      selectionLimit: knowledgeForNora.selectionLimit,
      role: "pre_generation_context" as const,
      selectedAcquisIds: knowledgeForNora.selectedAcquisIds,
      selectedOpenPointIds: knowledgeForNora.selectedOpenPointIds,
    },
    knowledgeResumeHints: knowledgeResumeHints
      ? {
          ...knowledgeResumeHints.counts,
          selectionMethod: knowledgeResumeHints.selectionMethod,
          selectionLimit: knowledgeResumeHints.selectionLimit,
          role: "post_qualification_resume_only" as const,
          selectedAcquisIds: knowledgeResumeHints.selectedAcquisIds,
          selectedOpenPointIds: knowledgeResumeHints.selectedOpenPointIds,
          note: "Indice de reprise — n'a pas nourri la réponse déjà générée",
        }
      : null,
    capitalisation: ownershipLostBeforeD4
      ? (unknownCapReconstituted?.capitalisation ?? [])
      : confirmedCapitalisations,
    capitalisationAttempted: ownershipLostBeforeD4 ? [] : capitalisation.capitalisations,
    capitalisationLimit: ownershipLostBeforeD4
      ? (unknownCapReconstituted?.capitalisationLimit ?? "OWNERSHIP_LOST")
      : capitalisationError ?? capitalisation.selectionLimit,
    documentSave: ownershipLostBeforeD4
      ? (unknownCapReconstituted?.documentSave ?? null)
      : documentSave,
    pendingDocumentCandidate: ownershipLostBeforeD4 ? null : pendingDocumentCandidateOut,
    historicalAuthorization: ownershipLostBeforeD4 ? null : historicalAuthorizationOut,
    idempotentReplay: false,
    humanDecisionCreated:
      conversationalHumanDecisionCreated ||
      Boolean(authority?.humanDecisionCreated) ||
      Boolean(publicationMandateDecisionId),
    pilotageEffect: primaryPilotageEffect ?? pilotageEffectFromAuthority(authority),
    pilotageEffects: pilotageEffectRecords.length > 0 ? pilotageEffectRecords : undefined,
    knowledgeEffects:
      knowledgeEffectRecords.length > 0 ? knowledgeEffectRecords : undefined,
    missionProjection,
    nextTurnKind,
    pendingEffectBlocked,
    pendingBlockReason,
    unresolvedPendingClientTurnKey:
      blockingSibling?.clientTurnKey ??
      blockingMission?.clientIntentKey ??
      clientPendingHint,
    semanticQualificationStatus: qualification.status,
    activityNotice:
      reply.status === "COMPLETE" && assistantContentForCommit.trim()
        ? null
        : interruptionActivityNotice(
            reply.streamingNotes,
            assistantContentForCommit.trim().length > 0,
          ),
    preparationProjection: preparationProjectionAck,
    turnProjection: {
      ...buildTurnProjection({
      messageId: ownershipLostBeforeD4 ? null : assistantId,
      turnCommandId: reserved.commandId,
      status: turnStatus === "COMPLETE" ? reply.status : turnStatus,
      finalized: turnStatus === "COMPLETE" && !ownershipLostBeforeD4,
      attachmentRecovery:
        reply.attachmentRecoveryEligible === true &&
        turnStatus !== "COMPLETE" &&
        !ownershipLostBeforeD4,
      // P1-A: never map clarifications[] → continue buttons.
      continueChoices: choicesAfterContractResult(
        continueChoicesOverride ?? qualification.continueChoices ?? null,
        Boolean(contractPreparation?.recorded && contractPreparation.contractId),
      ),
      references: (qualification.resourceReferences ?? []).map((r) => ({
        kind: r.kind,
        label: r.label,
        resourceId: r.resourceId,
        revisionId: r.revisionId,
        repositoryId: r.repositoryId,
        path: r.path,
        ref: r.ref,
        commit: r.commit,
        href: r.href,
        available: true,
      })),
      toolCallsObserved: reply.toolCallsObserved,
      d4CharsReturned: reply.d4CharsReturned,
      documentSave,
      visualComposition: qualification.visualComposition,
      restitutionPending,
      applicativeFacts: restitutionPending
        ? pilotFacingApplicativeFacts({
            document: documentSave
              ? {
                  act: documentSave.act ?? documentEffectForAck?.act ?? null,
                  status: documentSave.status,
                  documentId: documentSave.documentId ?? null,
                  revisionId: documentSave.revisionId ?? null,
                  revisionNumber: documentSave.revisionNumber ?? null,
                  reason: documentSave.reason ?? null,
                  idempotentReplay: documentSave.idempotentReplay ?? null,
                }
              : documentEffectForAck,
            pilotage: pilotageEffectRecords,
            knowledge: knowledgeEffectRecords,
            publication: publicationEffectView,
            publicationRecognizedWithoutAttempt:
              Boolean(missionIntent.wantsPublish) && !publicationEffectView?.attempted,
            contract: contractPreparation,
            activityMissed: activityMissedCount,
          })
        : null,
    }),
    },
    realizationSelection: selectionBinding || null,
    mobilizedAttemptIds: mobilizedAttemptIds.length > 0 ? mobilizedAttemptIds : undefined,
  };

  if (preparedContract?.contractId && resultPayload.turnProjection && ctx.project) {
    const persisted = (
      await db
        .select({
          id: technicalContracts.id,
          version: technicalContracts.version,
          title: technicalContracts.title,
          sourceTurnCommandId: technicalContracts.sourceTurnCommandId,
          projectId: technicalContracts.projectId,
          pilotId: technicalContracts.pilotId,
        })
        .from(technicalContracts)
        .where(
          and(
            eq(technicalContracts.id, preparedContract.contractId),
            eq(technicalContracts.projectId, ctx.project.id),
            eq(technicalContracts.pilotId, pilotId),
          ),
        )
        .limit(1)
    )[0];
    resultPayload.turnProjection = applyPersistedContractProvenance(
      resultPayload.turnProjection,
      persisted ?? null,
      { projectId: ctx.project.id, pilotId },
    );
  }

  if (
    resultPayload.turnProjection &&
    realizationBilan &&
    (realizationBilan.result === "created" ||
      realizationBilan.result === "already_recorded" ||
      realizationBilan.result === "complemented" ||
      realizationBilan.result === "rectified") &&
    realizationBilan.contentRestricted !== true
  ) {
    const already = resultPayload.turnProjection.references.some(
      (reference) => reference.kind === "bilan" && reference.resourceId === realizationBilan.attemptId,
    );
    if (!already) {
      resultPayload.turnProjection = {
        ...resultPayload.turnProjection,
        references: [
          ...resultPayload.turnProjection.references,
          {
            kind: "bilan",
            label: "Bilan de la réalisation",
            resourceId: realizationBilan.attemptId,
            available: true,
          },
        ],
      };
    }
  }

  if (turnRaceHooks.beforeTerminalCommit) {
    await turnRaceHooks.beforeTerminalCommit();
  }

  let applied: { applied: boolean; startedAt?: string; closedAt?: string };
  try {
    applied = await commitTurnTerminal({
      commandId: reserved.commandId,
      ownerToken: reserved.ownerToken,
      status: turnStatus,
      conversationId: ctx.conversation.id,
      assistant: ownershipLostBeforeD4
        ? undefined
        : {
            id: assistantId,
            content: assistantContentForCommit,
            messageStatus: reply.status,
            generationId: reply.generationId,
            ordinal: reserved.ordinalAssistant,
          },
      generationId: reply.generationId,
      resultJson: JSON.stringify(resultPayload),
      errorCategory:
        turnStatus === "COMPLETE"
          ? undefined
          : ownershipLostBeforeD4
            ? "OWNERSHIP_LOST"
            : capitalisationError ?? reply.status,
    });
  } catch (e) {
    // Mid-TX DB failure after attempted assistant write — TX rolled back; never COMPLETE.
    if (e instanceof StudioError && e.code === "CONFLICT") {
      emitObs({
        event_name: "d3.turn.assistant_identity_conflict",
        component: "d3.conversation",
        request_id: requestId,
        operation_id: reserved.operationId,
        generation_id: reply.generationId,
        outcome: "UNKNOWN",
        error_category: "ASSISTANT_IDENTITY_CONFLICT",
      });
    } else {
      emitObs({
        event_name: "d3.turn.terminal_tx_failed",
        component: "d3.conversation",
        request_id: requestId,
        operation_id: reserved.operationId,
        generation_id: reply.generationId,
        outcome: "UNKNOWN",
        error_category: "TERMINAL_TX_EXCEPTION",
      });
    }
    try {
      await markTurnUnknown(reserved.commandId, "TERMINAL_TX_EXCEPTION", reserved.ownerToken);
    } catch {
      /* ownership may already be lost */
    }
    const reconstituted = await reconstituteConfirmedD4Effects(pilotId, preparationId, {
      generationId: reply.generationId,
      userMessageId: reserved.userMessageId,
    });
    // ConfirmedD4Effect has no intentId — promote attempted/ownerRef only; never invent intents.
    const reconciledKnowledge = reconcileKnowledgeEffectsFromDurableInfo({
      effects: resultPayload.knowledgeEffects ?? knowledgeEffectRecords,
      capitalisationRows: knowledgeEffectRecords
        .filter((e) => e.semanticIntentId && e.ownerRef)
        .map((e) => ({
          intentId: e.semanticIntentId,
          status: e.status,
          kind: e.proposalKind ?? undefined,
          id: e.ownerRef ?? undefined,
          reason: e.reason ?? undefined,
        })),
      reconstituted: reconstituted.capitalisation.map((c) => ({
        id: c.id,
        kind: c.kind,
        status: c.status,
      })),
    });
    return {
      ...resultPayload,
      status: "UNKNOWN",
      assistantMessageId: null,
      capitalisation: reconstituted.capitalisation,
      capitalisationLimit: reconstituted.capitalisationLimit,
      documentSave: reconstituted.documentSave,
      knowledgeEffects:
        reconciledKnowledge.length > 0
          ? reconciledKnowledge
          : resultPayload.knowledgeEffects,
    };
  }

  if (!applied.applied) {
    emitObs({
      event_name: "d3.turn.complete_cas_miss",
      component: "d3.conversation",
      request_id: requestId,
      operation_id: reserved.operationId,
      generation_id: reply.generationId,
      outcome: "UNKNOWN",
      error_category: "COMPLETE_CAS_MISSED",
    });
    // Never return COMPLETE when ownership CAS failed — but surface DB-confirmed D4 refs.
    const reconstituted = await reconstituteConfirmedD4Effects(pilotId, preparationId, {
      generationId: reply.generationId,
      userMessageId: reserved.userMessageId,
    });
    const reconciledKnowledge = reconcileKnowledgeEffectsFromDurableInfo({
      effects: resultPayload.knowledgeEffects ?? knowledgeEffectRecords,
      capitalisationRows: knowledgeEffectRecords
        .filter((e) => e.semanticIntentId && e.ownerRef)
        .map((e) => ({
          intentId: e.semanticIntentId,
          status: e.status,
          kind: e.proposalKind ?? undefined,
          id: e.ownerRef ?? undefined,
          reason: e.reason ?? undefined,
        })),
      reconstituted: reconstituted.capitalisation.map((c) => ({
        id: c.id,
        kind: c.kind,
        status: c.status,
      })),
    });
    return {
      ...resultPayload,
      status: "UNKNOWN",
      assistantMessageId: null,
      capitalisation: reconstituted.capitalisation,
      capitalisationLimit: reconstituted.capitalisationLimit,
      documentSave: reconstituted.documentSave,
      knowledgeEffects:
        reconciledKnowledge.length > 0
          ? reconciledKnowledge
          : resultPayload.knowledgeEffects,
      preparationProjection: { status: "SKIPPED_OWNERSHIP" },
    };
  }

  if (applied.applied && applied.closedAt && resultPayload.turnProjection) {
    resultPayload.turnProjection = {
      ...resultPayload.turnProjection,
      activityStartedAt: applied.startedAt ?? resultPayload.turnProjection.activityStartedAt ?? null,
      activityClosedAt: applied.closedAt,
    };
  }

  // Persist living projection only after durable COMPLETE terminal commit (Gap C).
  if (
    turnStatus === "COMPLETE" &&
    preparationProjectionDraft &&
    !ctx.project?.id &&
    !ownershipLostBeforeD4
  ) {
    try {
      const freshPrep = await openOrCreatePreparation(pilotId, preparationId);
      const appliedProj = await applyPreparationProjection({
        pilotId,
        preparationId,
        expectedCreationRevision: freshPrep.creationRevision,
        draft: preparationProjectionDraft,
      });
      preparationProjectionAck = {
        status: appliedProj.status,
        revision: "revision" in appliedProj ? appliedProj.revision : undefined,
        assessment: preparationProjectionDraft.suggestion?.assessment,
      };
    } catch {
      preparationProjectionAck = { status: "UNAVAILABLE" };
    }
    resultPayload.preparationProjection = preparationProjectionAck;
  }

  if (turnStatus === "COMPLETE" && applied.applied && !ctx.project?.id && !ownershipLostBeforeD4) {
    try {
      await applyFirstPreparationTitle({
        pilotId,
        preparationId,
        turnCommandId: reserved.commandId,
        suggested: qualification.suggestedPreparationTitle ?? "",
      });
    } catch {
      emitObs({
        event_name: "d2.preparation_title.apply_failed",
        component: "d3.conversation",
        request_id: requestId,
        operation_id: reserved.operationId,
        generation_id: reply.generationId,
        outcome: "FAILED",
        error_category: "PREPARATION_TITLE_APPLY_FAILED",
        resource_ref: preparationId,
        meta: { kind: "first_title", status: "FAILED" },
      });
    }
  }

  emitObs({
    event_name: "d3.turn.completed",
    component: "d3.conversation",
    request_id: requestId,
    operation_id: reserved.operationId,
    generation_id: reply.generationId,
    outcome:
      turnStatus === "COMPLETE" ? "SUCCESS" : turnStatus === "UNKNOWN" ? "UNKNOWN" : "FAILED",
    policy_version: reply.policy.policyVersion,
    profile_type:
      reply.policy.profileType === "TEST_BOUNDARY" ? "TEST_BOUNDARY" : "OPERATIONAL",
    meta: {
      attempts: reply.attempts.length,
      tool_calls: reply.toolCallsObserved,
      turn_status: turnStatus,
      cas_applied: applied.applied,
    },
  });

  if (continuityMutationHook.beforeProjection) await continuityMutationHook.beforeProjection();
  if (await dependentSelectionRestricted(pilotId, JSON.stringify(resultPayload))) {
    return maskDependentTurn(resultPayload);
  }
  return resultPayload;
}

async function admittedBilanOperation(
  submission: { attemptId: string; operation: "create" | "complement" | "rectify" } | null | undefined,
  commandId: string,
) {
  if (!submission) return null;
  const { fingerprintBilanAdmission } = await import("@/domains/proofs/realization-bilan");
  const { attemptId, result: _ignored, ...write } = submission as {
    attemptId: string;
    operation: "create" | "complement" | "rectify";
    result?: string;
  } & import("@/domains/proofs/realization-bilan").BilanWrite;
  void _ignored;
  return {
    commandId,
    fingerprint: fingerprintBilanAdmission({ attemptId, operation: write.operation, write }),
    attemptId,
    operation: write.operation,
    write,
  };
}

function bilanOutcomeLine(result: string, operation?: string): string | null {
  return bilanEffectLabel(result, operation);
}

function bilanProjection(input: {
  result: NonNullable<TurnResult["realizationBilan"]>["result"];
  attemptId: string;
  contentFingerprint: string | null;
  reason: string | null;
  operation?: string;
}): NonNullable<TurnResult["realizationBilan"]> {
  return {
    result: input.result,
    attemptId: input.attemptId,
    contentFingerprint: input.contentFingerprint,
    reason: input.reason,
    notice: "projection",
    label: bilanOutcomeLine(input.result, input.operation),
  };
}

export async function getConversationId(pilotId: string, preparationId: string) {
  const row = (
    await db
      .select()
      .from(conversations)
      .where(
        and(eq(conversations.preparationId, preparationId), eq(conversations.ownerPilotId, pilotId)),
      )
      .limit(1)
  )[0];
  return row?.id ?? null;
}
