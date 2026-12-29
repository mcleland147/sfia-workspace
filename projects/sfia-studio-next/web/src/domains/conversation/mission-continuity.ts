/**
 * Mission continuity — logical helpers inside D3 (NOT a parallel engine).
 * Anchors wait on effect_attempts PREPARED; never calls authorize for "waiting".
 * Owner truth remains D4/D6/D7; MissionProjection is refs-only.
 *
 * Git-specific adapters (PUBLISH_RE, pub:mission: keys) stay here as domain
 * adaptations — the cognitive continue helper is capacity-agnostic.
 */
import { and, asc, eq, like, or } from "drizzle-orm";
import { db } from "@/db/client";
import { conversations, effectAttempts, messages } from "@/db/schema";
import {
  dispatchPublication,
  preparePublication,
  reconcileAttempt,
} from "@/domains/execution/effect-service";
import { resolveQualifiedPublicationHead } from "@/domains/execution/publication-steps";
import type { PublicationPlan } from "@/domains/execution/types";
import {
  listProjectGitSources,
  resolvePilotGitRepository,
} from "@/domains/integrations/resource-service";
import { StudioError } from "@/lib/http-errors";
import { emitObs } from "@/lib/observability";
import { generateNoraReply } from "./nora-adapter";
import { getDocumentRevision } from "@/domains/document/service";

/** Marker the substituted transport recognizes. Not a sentence shown to the Pilote. */
export const APPLICATIVE_FACTS_MARKER = "### Faits applicatifs confirmés";

const OWNER_TERMINAL = new Set([
  "AVAILABLE",
  "APPLIED",
  "CREATED",
  "UPDATED",
  "REJECTED",
  "FORBIDDEN",
  "FAILED",
  "NOT_EXECUTED",
  "SKIPPED",
]);

const PUBLICATION_CLOSED = new Set(["REFUSED", "NOT_EXECUTED", "FAILED", "REJECTED", "REFUSED_WRITE_DISABLED"]);

/**
 * Decide from structured owner results whether a further Nora generation is
 * required. A non-empty primary reply is not enough. Technical gaps (ownership,
 * missed activity inscription) stay visible and never clear a pending state.
 */
export function ownerRestitutionStance(input: {
  primaryContent: string;
  primaryStatus: string;
  activityMissed: number;
  ownershipHeld: boolean;
  document?: { status?: string | null; documentId?: string | null } | null;
  publicationAttempted?: boolean;
  publicationOutcome?: string | null;
  contractRecorded?: boolean;
  knowledge?: Array<{ status?: string | null; attempted?: boolean } | null> | null;
  pilotage?: Array<{ status?: string | null; attempted?: boolean } | null> | null;
}): {
  keepPrimaryWithoutContinuation: boolean;
  continuationStillRequired: boolean;
  technicalGap: boolean;
} {
  const technicalGap = !input.ownershipHeld || input.activityMissed > 0;
  const primary = input.primaryContent.trim();
  const primaryComplete = input.primaryStatus === "COMPLETE" && primary.length > 0;
  const unsettled = (status: string | null | undefined, attempted: boolean | undefined) => {
    if (attempted === false && !status) return false;
    const st = (status ?? "").toUpperCase();
    if (!st) return Boolean(attempted);
    return !OWNER_TERMINAL.has(st);
  };
  const knowledgeOpen = (input.knowledge ?? []).some(
    (row) => row && unsettled(row.status, row.attempted),
  );
  const pilotageOpen = (input.pilotage ?? []).some(
    (row) => row && unsettled(row.status, row.attempted),
  );
  const docStatus = (input.document?.status ?? "").toUpperCase();
  const documentPresent = Boolean(input.document && (input.document.status || input.document.documentId));
  const documentUnsettled =
    documentPresent &&
    (docStatus === "UNKNOWN" ||
      docStatus === "FAILED" ||
      docStatus === "SAVING" ||
      docStatus === "PARTIAL" ||
      docStatus === "");
  const documentIdentityMissing =
    (docStatus === "AVAILABLE" || docStatus === "CREATED") &&
    Boolean(input.document?.documentId) &&
    !primary.includes(input.document?.documentId ?? "");
  const publicationOutcome = (input.publicationOutcome ?? "").toUpperCase();
  const publicationNeedsVoice =
    Boolean(input.publicationAttempted) &&
    (publicationOutcome.length === 0 ||
      publicationOutcome === "UNKNOWN" ||
      publicationOutcome === "PARTIAL" ||
      !PUBLICATION_CLOSED.has(publicationOutcome));
  const SUCCESS = new Set(["AVAILABLE", "APPLIED", "CREATED", "UPDATED", "OK", "SUCCESS", "COMPLETED"]);
  const effectNeedsVoice = (status: string | null | undefined, attempted: boolean | undefined) => {
    if (attempted === false && !status) return false;
    const st = (status ?? "").toUpperCase();
    if (!st) return Boolean(attempted);
    return !SUCCESS.has(st);
  };
  const knowledgeNeedsVoice = (input.knowledge ?? []).some(
    (row) => row && effectNeedsVoice(row.status, row.attempted),
  );
  const pilotageNeedsVoice = (input.pilotage ?? []).some(
    (row) => row && effectNeedsVoice(row.status, row.attempted),
  );
  const continuationStillRequired =
    documentUnsettled ||
    documentIdentityMissing ||
    publicationNeedsVoice ||
    Boolean(input.contractRecorded) ||
    knowledgeOpen ||
    pilotageOpen ||
    knowledgeNeedsVoice ||
    pilotageNeedsVoice;
  const hasTerminalOwnerEffect = [...(input.knowledge ?? []), ...(input.pilotage ?? [])].some(
    (row) => row && row.attempted !== false && OWNER_TERMINAL.has((row.status ?? "").toUpperCase()),
  );
  return {
    technicalGap,
    continuationStillRequired,
    keepPrimaryWithoutContinuation:
      primaryComplete &&
      !technicalGap &&
      !continuationStillRequired &&
      hasTerminalOwnerEffect &&
      !knowledgeNeedsVoice &&
      !pilotageNeedsVoice,
  };
}

export type MissionStatus =
  | "ACTIVE"
  | "AWAITING_PILOT_ACT"
  | "AWAITING_PILOT_AUTH"
  | "AWAITING_CLARIFICATION"
  | "RESTITUTION_PENDING"
  | "PARTIAL_FAILED_STEP"
  | "COMPLETED"
  | "STOPPED";

export type MissionStepStatus =
  | "PENDING"
  | "DONE"
  | "FAILED"
  | "WAITING"
  | "SKIPPED";

export type MissionStep = {
  id: string;
  capabilityId: string;
  status: MissionStepStatus;
  correlationKey?: string;
  attemptId?: string;
  documentId?: string;
  revisionId?: string;
  decisionId?: string;
  reason?: string;
};

/**
 * Reflect the owner attempt on a continuity projection.
 * Does not rewrite the attempt, its decision, or its history.
 */
export function alignMissionProjectionWithOwnerStatus(
  mission: MissionProjection,
  attemptStatusById: ReadonlyMap<string, string>,
): MissionProjection {
  let changed = false;
  const steps = mission.steps.map((step) => {
    if (!step.attemptId) return step;
    const owner = attemptStatusById.get(step.attemptId);
    if (!owner) return step;
    changed = true;
    if (owner === "COMPLETED") return { ...step, status: "DONE" as const, reason: "OWNER_COMPLETED" };
    if (owner === "FAILED") return { ...step, status: "FAILED" as const, reason: "OWNER_FAILED" };
    if (owner === "SUPERSEDED") return { ...step, status: "SKIPPED" as const, reason: "OWNER_SUPERSEDED" };
    if (owner === "AMBIGUOUS") return { ...step, status: "WAITING" as const, reason: "OWNER_AMBIGUOUS" };
    if (owner === "PREPARED") return { ...step, status: "WAITING" as const, reason: "PREPARED_AWAITING_AUTH" };
    if (owner === "DISPATCHED") return { ...step, status: "WAITING" as const, reason: "OWNER_DISPATCHED" };
    if (owner === "AUTHORIZED") return { ...step, status: "WAITING" as const, reason: "OWNER_AUTHORIZED" };
    return step;
  });
  if (!changed) return mission;
  const ambiguous = steps.some((step) => step.reason === "OWNER_AMBIGUOUS");
  const failed = steps.some((step) => step.status === "FAILED");
  const open = steps.some((step) => step.status === "WAITING" || step.status === "PENDING");
  return {
    ...mission,
    steps,
    status: ambiguous ? "ACTIVE" : failed ? "PARTIAL_FAILED_STEP" : open ? mission.status : "COMPLETED",
    goalSummary: ambiguous
      ? "Effet — résultat distant incertain, pas un dispatch en cours"
      : mission.goalSummary,
  };
}

export type MissionOwnerActBinding = {
  kind: "D2_CREATE_PROJECT";
  preparationId: string;
  clientIntentKey: string;
  /** Recommended createProjectCommands.idempotencyKey correlation (not a second journal). */
  suggestedIdempotencyKey: string;
};

export type MissionProjection = {
  clientIntentKey: string;
  status: MissionStatus;
  goalSummary: string;
  steps: MissionStep[];
  /** Restitution layer — not owner truth. */
  restitution: "PENDING" | "DELIVERED" | "CANONICAL";
  /** Original Pilot utterance — anchors continuation without a second ask. */
  originalUserText?: string;
  /** Brief of pending document step (if compound intention). */
  pendingDocumentBrief?: string;
  /** Preparation that owns this mission (scope anchor). */
  preparationId?: string;
  /** Exact project name proposed for D2 preview / act correlation. */
  proposedProjectName?: string;
  /** Durable binding of the awaited owner act to this intention. */
  ownerActBinding?: MissionOwnerActBinding;
};

export type PublicationMissionIntent = {
  wantsDocumentCreate: boolean;
  wantsPublish: boolean;
  targetPath: string | null;
  targetBranch: string | null;
  ambiguous: boolean;
  needsExplicitPath: boolean;
  clarify?: string;
};

/** Server-side marker: only attempts prepared with this prefix are Nora missions. */
export const NORA_MISSION_PUB_PREFIX = "pub:mission:";
export const NORA_GIT_NATIVE_PUB_PREFIX = "git-native-pub:";

export function gitNativeTurnCorrelationPrefix(clientTurnKey: string): string {
  return `${NORA_GIT_NATIVE_PUB_PREFIX}${clientTurnKey.trim()}:`;
}

/** Stable per operation, still bound to the authenticated turn. */
export function gitNativePublicationCorrelationKey(input: {
  clientTurnKey: string;
  documentId: string;
  revisionId: string;
  targetPath: string;
  explicitCorrelation?: string | null;
}): string {
  const prefix = gitNativeTurnCorrelationPrefix(input.clientTurnKey);
  const explicit = input.explicitCorrelation?.trim() || "";
  if (explicit.startsWith(prefix)) return explicit;
  const identity = explicit
    ? `op:${explicit}`
    : `doc:${input.documentId.trim()}:${input.revisionId.trim()}:${input.targetPath.replace(/^\/+/, "").trim()}`;
  return `${prefix}${identity}`;
}

export function correlationIsGitNativeTurn(
  correlationKey: string,
  clientTurnKey: string,
): boolean {
  return correlationKey.startsWith(gitNativeTurnCorrelationPrefix(clientTurnKey));
}

export function isGitNativePublicationKey(correlationKey: string): boolean {
  return correlationKey.startsWith(NORA_GIT_NATIVE_PUB_PREFIX);
}

export function gitNativePlanMatchesQualification(
  plan: Pick<PublicationPlan, "documentId" | "revisionId" | "targetPath" | "publicationBranch">,
  qual: {
    documentId: string;
    revisionId: string;
    targetPath: string | null;
    namedDestination: string | null;
  },
): boolean {
  const named = qual.namedDestination?.trim() || "";
  const path = qual.targetPath?.trim() || "";
  if (!named || !path) return false;
  const norm = (value: string) => value.replace(/\\/g, "/").replace(/^\/+/, "").trim();
  return (
    plan.documentId === qual.documentId &&
    plan.revisionId === qual.revisionId &&
    norm(plan.targetPath) === norm(path) &&
    plan.publicationBranch === named
  );
}

export function attemptIsConversationalPublication(row: { correlationKey: string }): boolean {
  return isNoraMissionPublicationKey(row.correlationKey) || isGitNativePublicationKey(row.correlationKey);
}

export function isNoraMissionPublicationKey(correlationKey: string): boolean {
  return correlationKey.startsWith(NORA_MISSION_PUB_PREFIX);
}

export function attemptIsNoraMission(row: { correlationKey: string }): boolean {
  return isNoraMissionPublicationKey(row.correlationKey);
}

/**
 * True when an open AWAITING_CLARIFICATION mission is waiting on a publication path
 * and the current turn continues that same publication (not a competing effect).
 * Used to resume clarification without S05 blocking the clarifying USER act.
 */
export function isPublicationPathClarificationResume(input: {
  blockingMission: MissionProjection | null;
  wantsPublish: boolean;
}): boolean {
  const m = input.blockingMission;
  if (!m || m.status !== "AWAITING_CLARIFICATION") return false;
  if (!input.wantsPublish) return false;
  const prep = m.steps.find(
    (s) =>
      s.id === "d7_prepare" ||
      s.capabilityId === "d7.prepare_publication" ||
      s.capabilityId === "d7.dispatch_publication",
  );
  if (!prep || (prep.status !== "PENDING" && prep.status !== "WAITING")) return false;
  const reason = (prep.reason ?? "").toLowerCase();
  return /path|chemin|path_required/.test(reason);
}

/** Document/revision refs already bound on a clarifying publication mission. */
export function publicationRefsFromClarifyingMission(
  mission: MissionProjection,
): { documentId: string | null; revisionId: string | null } {
  const step =
    mission.steps.find((s) => s.id === "d7_prepare") ??
    mission.steps.find((s) => s.id === "d4_source" || s.id === "d4_create") ??
    null;
  return {
    documentId: step?.documentId ?? null,
    revisionId: step?.revisionId ?? null,
  };
}

/** Slugify a document title into a root-level markdown filename (deterministic). */
export function documentaryRootFilenameFromTitle(title: string): string | null {
  const raw = title.normalize("NFKC").trim().toLowerCase();
  if (!raw) return null;
  const slug = raw
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  if (!slug) return null;
  return `${slug}.md`;
}

/**
 * Use the path Nora qualified. A missing path stays missing.
 */
export function resolvePublicationPathAfterClarification(input: {
  userText?: string;
  qualifiedPath?: string | null;
  documentTitle?: string | null;
}): string | null {
  const explicit = input.qualifiedPath?.trim() || null;
  if (!explicit) return null;
  return explicit.replace(/^\/+/, "");
}

export function missionCorrelationKeys(clientIntentKey: string): {
  document: string;
  publication: string;
} {
  const key = clientIntentKey.trim();
  return {
    document: `doc:mission:${key}`,
    publication: `${NORA_MISSION_PUB_PREFIX}${key}`,
  };
}

export async function listGitNativePublicationAttemptsForTurn(input: {
  pilotId: string;
  projectId: string;
  clientTurnKey: string;
}) {
  const prefix = gitNativeTurnCorrelationPrefix(input.clientTurnKey);
  return db
    .select()
    .from(effectAttempts)
    .where(
      and(
        eq(effectAttempts.pilotId, input.pilotId),
        eq(effectAttempts.projectId, input.projectId),
        eq(effectAttempts.kind, "GIT_PUBLICATION"),
        like(effectAttempts.correlationKey, `${prefix}%`),
      ),
    );
}

export async function findGitPublicationAttemptByCorrelation(input: {
  pilotId: string;
  projectId: string;
  correlationKey: string;
}) {
  return (
    await db
      .select()
      .from(effectAttempts)
      .where(
        and(
          eq(effectAttempts.pilotId, input.pilotId),
          eq(effectAttempts.projectId, input.projectId),
          eq(effectAttempts.correlationKey, input.correlationKey),
          eq(effectAttempts.kind, "GIT_PUBLICATION"),
        ),
      )
      .limit(1)
  )[0];
}

export function publicationPreparedFromExistingAttempt(row: {
  id: string;
  status: string;
  fingerprint: string;
  planJson: string;
}):
  | {
      ok: true;
      attemptId: string;
      status: string;
      fingerprint: string;
      repositoryId: string;
      targetPath: string;
      publicationBranch: string;
    }
  | { ok: false; code: string; message: string } {
  let plan: PublicationPlan;
  try {
    plan = JSON.parse(row.planJson) as PublicationPlan;
  } catch {
    return { ok: false, code: "INVALID_PLAN", message: "Plan publication illisible" };
  }
  return {
    ok: true,
    attemptId: row.id,
    status: row.status,
    fingerprint: row.fingerprint,
    repositoryId: plan.repositoryId,
    targetPath: plan.targetPath,
    publicationBranch: plan.publicationBranch,
  };
}

/**
 * Structured operation results for one cognitive continuation.
 * Key/value lines only — Nora formulates the conversational reply.
 */
export type { ApplicativeFactsInput } from "./applicative-facts-presentation";
export {
  pilotFacingApplicativeFacts,
  pilotFacingApplicativeFactLine,
} from "./applicative-facts-presentation";

export function applicativeFactsForNora(input: {
  document?: {
    act?: string | null;
    status?: string | null;
    documentId?: string | null;
    revisionId?: string | null;
    revisionNumber?: number | null;
    reason?: string | null;
    idempotentReplay?: boolean | null;
  } | null;
  pilotage?: Array<{
    attempted?: boolean;
    operation?: string | null;
    status?: string | null;
    reason?: string | null;
    reasonCode?: string | null;
    decisionId?: string | null;
    intentClarity?: string | null;
  } | null> | null;
  knowledge?: Array<{
    attempted?: boolean;
    status?: string | null;
    proposalKind?: string | null;
    reason?: string | null;
    ownerRef?: string | null;
  } | null> | null;
  publication?: {
    attempted?: boolean;
    outcome?: string | null;
    reason?: string | null;
    documentTitle?: string | null;
    revisionNumber?: number | null;
    repositoryFullName?: string | null;
    publicationBranch?: string | null;
    targetPath?: string | null;
    commitSha?: string | null;
    prNumber?: number | null;
    attemptId?: string | null;
    decisionId?: string | null;
  } | null;
  publicationRecognizedWithoutAttempt?: boolean;
  contract?: {
    recorded: boolean;
    contractId?: string | null;
    version?: number | null;
    status?: string | null;
    reason?: string | null;
    mandateNote?: string | null;
    fingerprint?: string | null;
  } | null;
  activityMissed?: number;
}): string {
  const lines: string[] = [];
  const doc = input.document;
  if (doc && (doc.status || doc.act)) {
    lines.push(
      [
        "document",
        doc.act ? `act=${doc.act}` : null,
        doc.status ? `status=${doc.status}` : null,
        doc.documentId ? `documentId=${doc.documentId}` : null,
        doc.revisionId ? `revisionId=${doc.revisionId}` : null,
        doc.revisionNumber != null ? `revisionNumber=${doc.revisionNumber}` : null,
        doc.reason ? `reason=${doc.reason}` : null,
        doc.idempotentReplay ? "idempotentReplay=true" : null,
      ]
        .filter(Boolean)
        .join(" "),
    );
  }
  for (const effect of input.pilotage ?? []) {
    if (!effect) continue;
    if (!effect.attempted && (effect.status ?? "").toUpperCase() !== "NOT_EXECUTED") continue;
    lines.push(
      [
        "pilotage",
        effect.operation ? `operation=${effect.operation}` : null,
        effect.status ? `status=${effect.status}` : null,
        effect.intentClarity ? `clarity=${effect.intentClarity}` : null,
        effect.decisionId ? `decisionId=${effect.decisionId}` : null,
        effect.reasonCode ? `reasonCode=${effect.reasonCode}` : null,
        effect.reason ? `reason=${effect.reason}` : null,
      ]
        .filter(Boolean)
        .join(" "),
    );
  }
  for (const effect of input.knowledge ?? []) {
    if (!effect) continue;
    lines.push(
      [
        "knowledge",
        effect.proposalKind ? `kind=${effect.proposalKind}` : null,
        effect.status ? `status=${effect.status}` : null,
        effect.ownerRef ? `ownerRef=${effect.ownerRef}` : null,
        effect.reason ? `reason=${effect.reason}` : null,
        effect.attempted === false ? "attempted=false" : null,
      ]
        .filter(Boolean)
        .join(" "),
    );
  }
  const pub = input.publication;
  if (pub?.attempted) {
    lines.push(
      [
        "publication",
        pub.outcome ? `outcome=${pub.outcome}` : null,
        pub.attemptId ? `attemptId=${pub.attemptId}` : null,
        pub.decisionId ? `decisionId=${pub.decisionId}` : null,
        pub.repositoryFullName ? `repository=${pub.repositoryFullName}` : null,
        pub.publicationBranch ? `branch=${pub.publicationBranch}` : null,
        pub.targetPath ? `path=${pub.targetPath}` : null,
        pub.commitSha ? `commitSha=${pub.commitSha}` : null,
        pub.prNumber != null ? `prNumber=${pub.prNumber}` : null,
        pub.revisionNumber != null ? `revisionNumber=${pub.revisionNumber}` : null,
        pub.documentTitle ? `title=${pub.documentTitle}` : null,
        pub.reason ? `reason=${pub.reason}` : null,
      ]
        .filter(Boolean)
        .join(" "),
    );
  } else if (input.publicationRecognizedWithoutAttempt) {
    lines.push("publication outcome=NOT_ATTEMPTED");
  }
  if (input.contract) {
    lines.push(
      [
        "contract",
        `recorded=${input.contract.recorded ? "true" : "false"}`,
        input.contract.contractId ? `contractId=${input.contract.contractId}` : null,
        input.contract.version != null ? `version=${input.contract.version}` : null,
        input.contract.status ? `status=${input.contract.status}` : null,
        input.contract.fingerprint ? `fingerprint=${input.contract.fingerprint}` : null,
        input.contract.reason ? `reason=${input.contract.reason}` : null,
        input.contract.mandateNote ? `mandateNote=${input.contract.mandateNote}` : null,
      ]
        .filter(Boolean)
        .join(" "),
    );
  }
  if ((input.activityMissed ?? 0) > 0) {
    lines.push(`activityInscription status=MISSED count=${input.activityMissed}`);
  }
  return lines.join("\n");
}


/**
 * One continuation after the turn's operations. Reuses generateNoraReply.
 * Contract reading is available. Recording another version is not.
 * When the caller still holds the same cognitive work, its already counted
 * resources bind the existing emission guard. Absent resources mean this
 * invocation is not that work.
 */
export async function cognitiveContinueFromFacts(input: {
  userText: string;
  factsBlock: string;
  contextSnippets: string[];
  primaryReply?: string | null;
  attestedReads?: Array<{ filename: string; coverage?: string | null }>;
  cognitiveWorkId?: string | null;
  segmentIndex?: number | null;
  workResources?: Parameters<typeof generateNoraReply>[0]["workResources"];
  usageIdentity?: Parameters<typeof generateNoraReply>[0]["usageIdentity"];
  durableEmission?: Parameters<typeof generateNoraReply>[0]["durableEmission"];
  /** Server identities. Enables contract reading. Does not enable a new version. */
  consultation?: {
    pilotId: string;
    projectId: string;
    preparationId: string;
    operationId: string;
  } | null;
}): Promise<Awaited<ReturnType<typeof generateNoraReply>>> {
  if (input.cognitiveWorkId && !input.workResources) {
    const { unavailableQualification } = await import("./semantic-qualification");
    const { buildCognitivePolicy } = await import("./cognitive-policy");
    const policy = buildCognitivePolicy(input.userText);
    return {
      content: "",
      status: "INTERRUPTED",
      generationId: `restitution-unreadable-${input.cognitiveWorkId}`,
      mode: "deterministic-fixture",
      streamingNotes: "COGNITIVE_RESOURCES_UNREADABLE",
      policy,
      modelRequested: policy.modelRequested,
      modelApplied: null,
      effortRequested: policy.effortRequested,
      effortApplied: null,
      attempts: [],
      toolCallsObserved: 0,
      d4CharsReturned: 0,
      qualification: unavailableQualification("COGNITIVE_RESOURCES_UNREADABLE"),
    };
  }
  const primary = (input.primaryReply ?? "").trim();
  const attested = (input.attestedReads ?? [])
    .map((row) => `${row.filename}${row.coverage ? ` (${row.coverage})` : ""}`)
    .filter(Boolean);
  const result = await generateNoraReply({
    userText:
      `${input.userText}\n\n` +
      (primary
        ? `Réponse d'analyse déjà produite pendant ce tour — conserve-la, ne la contredis pas et ne prétends pas qu'une lecture attestée n'a pas eu lieu :\n${primary}\n\n`
        : "") +
      (attested.length
        ? `Lectures attestées pendant ce tour : ${attested.join(" ; ")}.\n\n`
        : "") +
      `${APPLICATIVE_FACTS_MARKER} (non négociables — ne pas les contredire)\n` +
      `${input.factsBlock}\n\n` +
      `Produis une restitution fidèle à ces faits, en langage métier. N'affirme aucun effet absent de cette liste. Si un effet est APPLIED, ne le présente plus comme une simple proposition. Si des lectures de ce tour sont attestées, ne dis pas qu'elles n'ont pas été rouvertes. N'expose aucun identifiant interne, UUID ou nom de commande technique. ` +
      `Si contract recorded=true, la version citée est enregistrée : les outils de lecture peuvent l'ouvrir. Ne demande pas de la retransmettre et n'enregistre pas une autre version. ` +
      `Si des étapes restent dans l'intention, propose la suite sans réexécuter les effets confirmés.`,
    contextSnippets: input.contextSnippets,
    cognitiveWorkId: input.cognitiveWorkId ?? null,
    segmentIndex: input.segmentIndex ?? null,
    workResources: input.workResources ?? null,
    usageIdentity: input.usageIdentity,
    durableEmission: input.durableEmission ?? null,
    finalizationOnly: Boolean(input.cognitiveWorkId),
    continuationReadOnly: true,
    boundedSpecialist: true,
    specialistMaxTurns: 2,
    toolScope: input.consultation
      ? {
          pilotId: input.consultation.pilotId,
          projectId: input.consultation.projectId,
          preparationId: input.consultation.preparationId,
          operationId: input.consultation.operationId,
        }
      : undefined,
  });
  if (input.cognitiveWorkId && input.usageIdentity?.ownerPilotId) {
    const usageKnown =
      result.usage != null &&
      (result.usage.inputTokens != null || result.usage.outputTokens != null);
    if (!usageKnown && result.mode !== "deterministic-fixture") {
      return {
        ...result,
        streamingNotes: `${result.streamingNotes ?? ""}|COGNITIVE_USAGE_UNKNOWN`,
      };
    }
    const frontierOwnsKnownUsage =
      Boolean(input.durableEmission) &&
      result.usage != null &&
      (result.usage.inputTokens != null || result.usage.outputTokens != null);
    if (frontierOwnsKnownUsage) return result;
    const { recordRestitutionResourceDelta } = await import("./cognitive-work");
    const accounting = await recordRestitutionResourceDelta({
      pilotId: input.usageIdentity.ownerPilotId,
      workId: input.cognitiveWorkId,
      generationId: result.generationId,
      inputTokens: result.usage?.inputTokens ?? null,
      outputTokens: result.usage?.outputTokens ?? null,
      reasoningTokens: result.usage?.reasoningTokens,
    });
    if (!accounting.recorded) {
      return {
        ...result,
        streamingNotes: `${result.streamingNotes ?? ""}|COGNITIVE_USAGE_UNRECONCILED`,
      };
    }
  }
  return result;
}

export async function preparePublicationForMission(input: {
  pilotId: string;
  projectId: string;
  documentId: string;
  revisionId: string;
  clientIntentKey: string;
  targetPath: string | null;
  targetBranch: string | null;
  /** Explicit publication head when the Pilote named one (never silently replaced). */
  publicationBranch?: string | null;
  openPullRequest?: boolean | null;
  /** Repository Nora designated. Never replaced by the only attached repository. */
  repositoryFullName?: string | null;
}): Promise<
  | {
      ok: true;
      attemptId: string;
      status: string;
      fingerprint: string;
      idempotent?: boolean;
      repositoryId: string;
      targetPath: string;
      publicationBranch: string;
    }
  | { ok: false; code: string; message: string }
> {
  if (!input.targetPath) {
    return {
      ok: false,
      code: "PATH_REQUIRED",
      message:
        "Chemin de publication non précisé — aucune préparation D7 (pas de défaut silencieux).",
    };
  }
  const namedRepository = input.repositoryFullName?.trim() || null;
  const targetPath = input.targetPath;
  let repositoryId: string;
  let defaultBranch: string | null = null;

  if (namedRepository) {
    try {
      const resolved = await resolvePilotGitRepository({
        pilotId: input.pilotId,
        projectId: input.projectId,
        repositoryRef: namedRepository,
      });
      repositoryId = resolved.repo.id;
      defaultBranch = resolved.repo.defaultBranch;
    } catch (e) {
      if (e instanceof StudioError) {
        return { ok: false, code: e.code, message: e.message };
      }
      return {
        ok: false,
        code: "REPOSITORY_UNAVAILABLE",
        message: "Dépôt inaccessible ou hors périmètre GitHub du Pilote",
      };
    }
  } else {
    const sources = await listProjectGitSources(input.pilotId, input.projectId);
    const accessible = sources.filter((s) => s.access === "current");
    const contextual = accessible.filter((s) => s.projectAttachment === "attached");
    const pool = contextual.length > 0 ? contextual : accessible;
    if (pool.length === 0) {
      return {
        ok: false,
        code: "REPOSITORY_REQUIRED",
        message:
          "Dépôt de publication non précisé — indiquer owner/repository ou rattacher un dépôt habituel au projet.",
      };
    }
    if (pool.length > 1) {
      return {
        ok: false,
        code: "AMBIGUOUS_REPOSITORY",
        message: "Plusieurs dépôts accessibles — préciser owner/repository pour la publication.",
      };
    }
    repositoryId = pool[0]!.repositoryId;
    defaultBranch = pool[0]!.defaultBranch;
  }

  const designatedBase = input.targetBranch?.trim() || null;
  const explicitHead = input.publicationBranch?.trim() || null;
  const qualifiedHead = resolveQualifiedPublicationHead({
    explicitHead,
    designatedBase,
    openPullRequest: input.openPullRequest ?? null,
  });
  let targetBranch = designatedBase || defaultBranch?.trim() || "main";
  if (explicitHead && !designatedBase) {
    targetBranch = explicitHead;
  }
  const keys = missionCorrelationKeys(input.clientIntentKey);
  try {
    const prepared = await preparePublication({
      pilotId: input.pilotId,
      projectId: input.projectId,
      documentId: input.documentId,
      revisionId: input.revisionId,
      repositoryId,
      targetPath,
      targetBranch,
      publicationBranch: qualifiedHead,
      openPullRequest: input.openPullRequest ?? null,
      correlationKey: keys.publication,
    });
    return {
      ok: true,
      attemptId: prepared.attemptId,
      status: prepared.status,
      fingerprint: prepared.fingerprint,
      idempotent: "idempotent" in prepared ? Boolean(prepared.idempotent) : false,
      repositoryId,
      targetPath,
      publicationBranch: prepared.plan.publicationBranch,
    };
  } catch (e) {
    if (e instanceof StudioError) {
      return { ok: false, code: e.code, message: e.message };
    }
    return { ok: false, code: "PREPARE_EXCEPTION", message: "Préparation Git échouée" };
  }
}

function missionResumeMessageId(attemptId: string): string {
  return `msg_mresume_${attemptId}`;
}

function missionResumeGenerationId(attemptId: string): string {
  return `mission-resume:${attemptId}`;
}

/**
 * After Pilot authorizePublication — automatic dispatch for Nora missions only.
 * Idempotent: COMPLETED returns without re-dispatch; DISPATCHED → reconcile.
 * Restitution message is unique per attempt (P1-C).
 * Cognitive continue after observed result (P1-D), canonical fallback.
 */
export async function resumeMissionAfterPublicationAuthorize(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
  decisionId?: string | null;
  /**
   * When false, dispatch/reconcile still run but no competing assistant row is
   * inserted — same-turn conversational authorize lets the Nora turn commit
   * métier restitution (avoids ASSISTANT_IDENTITY_CONFLICT).
   * Recovery / post-authorize paths keep the default (true).
   */
  persistAssistantMessage?: boolean;
}): Promise<{
  dispatched: boolean;
  reconciled: boolean;
  status: string;
  restitution: string;
  conversationMessageId: string | null;
  prNumber?: number | null;
  commitSha?: string | null;
  cognitiveContinue?: "DELIVERED" | "CANONICAL" | "SKIPPED";
  error?: string;
}> {
  const row = (
    await db
      .select()
      .from(effectAttempts)
      .where(
        and(
          eq(effectAttempts.id, input.attemptId),
          eq(effectAttempts.projectId, input.projectId),
          eq(effectAttempts.pilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (!row) {
    return {
      dispatched: false,
      reconciled: false,
      status: "NOT_FOUND",
      restitution: "Tentative introuvable — aucune publication.",
      conversationMessageId: null,
      error: "NOT_FOUND",
    };
  }

  if (!attemptIsConversationalPublication(row)) {
    return {
      dispatched: false,
      reconciled: false,
      status: row.status,
      restitution:
        "Tentative hors corrélation conversationnelle — reprise auto refusée (parcours classique authorize→dispatch).",
      conversationMessageId: null,
      error: "NOT_CONVERSATIONAL_PUBLICATION",
      cognitiveContinue: "SKIPPED",
    };
  }

  let status = row.status;
  let dispatched = false;
  let reconciled = false;
  let detail: string | null = null;

  try {
    if (status === "AUTHORIZED" || status === "AMBIGUOUS") {
      const out = await dispatchPublication({
        pilotId: input.pilotId,
        projectId: input.projectId,
        attemptId: input.attemptId,
      });
      status = out.status;
      dispatched = true;
    } else if (status === "DISPATCHED") {
      const rec = await reconcileAttempt(input.pilotId, input.projectId, input.attemptId);
      status = rec.status;
      reconciled = true;
    } else if (status === "COMPLETED") {
      dispatched = false;
    } else {
      return {
        dispatched: false,
        reconciled: false,
        status,
        restitution: `Statut incompatible pour reprise auto: ${status}`,
        conversationMessageId: null,
        error: "CONFLICT",
      };
    }
  } catch (e) {
    const msg = e instanceof StudioError ? e.message : "DISPATCH_FAILED";
    const code = e instanceof StudioError ? e.code : "DISPATCH_FAILED";
    emitObs({
      event_name: "d3.mission.resume_dispatch_failed",
      component: "d3.mission_continuity",
      outcome: "FAILED",
      error_category: code,
      meta: { attempt_id: input.attemptId },
    });
    try {
      const again = (
        await db.select().from(effectAttempts).where(eq(effectAttempts.id, input.attemptId)).limit(1)
      )[0];
      if (again?.status === "DISPATCHED") {
        const rec = await reconcileAttempt(input.pilotId, input.projectId, input.attemptId);
        status = rec.status;
        reconciled = true;
      } else {
        status = again?.status ?? status;
      }
    } catch {
      /* keep */
    }
    detail = msg;
  }

  const plan = JSON.parse(row.planJson || "{}") as {
    preparationId?: string;
    documentId?: string;
    revisionId?: string;
    documentTitle?: string;
    revisionNumber?: number;
    repositoryFullName?: string;
    publicationBranch?: string;
    targetPath?: string;
  };

  const finalRow = (
    await db.select().from(effectAttempts).where(eq(effectAttempts.id, input.attemptId)).limit(1)
  )[0];
  const resultPayload = (() => {
    try {
      return JSON.parse(finalRow?.resultJson || "{}") as {
        prNumber?: number | null;
        commitSha?: string | null;
        sha?: string | null;
        missionResumeMessageId?: string | null;
        repositoryFullName?: string | null;
        publicationBranch?: string | null;
      };
    } catch {
      return {} as {
        prNumber?: number | null;
        commitSha?: string | null;
        sha?: string | null;
        missionResumeMessageId?: string | null;
        repositoryFullName?: string | null;
        publicationBranch?: string | null;
      };
    }
  })();
  const prNumber = resultPayload.prNumber ?? null;
  const commitSha = resultPayload.commitSha ?? resultPayload.sha ?? null;

  // Enrich document identity for métier restitution (D4) when possible.
  let documentTitle = plan.documentTitle?.trim() || null;
  let revisionNumber = plan.revisionNumber ?? null;
  if (plan.preparationId && plan.documentId && plan.revisionId) {
    try {
      const loaded = await getDocumentRevision(
        input.pilotId,
        plan.preparationId,
        plan.documentId,
        plan.revisionId,
      );
      if (loaded.status === "AVAILABLE" && "revision" in loaded && loaded.revision) {
        documentTitle = loaded.document?.title?.trim() || documentTitle;
        revisionNumber = loaded.revision.revisionNumber ?? revisionNumber;
      }
    } catch {
      /* keep plan hints */
    }
  }

  const repoName =
    resultPayload.repositoryFullName?.trim() ||
    plan.repositoryFullName?.trim() ||
    null;
  const branchName =
    resultPayload.publicationBranch?.trim() ||
    plan.publicationBranch?.trim() ||
    null;

  const factsBlock = [
    `publication outcome=${status}`,
    `attemptId=${input.attemptId}`,
    input.decisionId || row.decisionId
      ? `decisionId=${input.decisionId ?? row.decisionId}`
      : null,
    plan.documentId ? `documentId=${plan.documentId}` : null,
    plan.revisionId ? `revisionId=${plan.revisionId}` : null,
    documentTitle ? `title=${documentTitle}` : null,
    revisionNumber != null ? `revisionNumber=${revisionNumber}` : null,
    repoName ? `repository=${repoName}` : null,
    branchName ? `branch=${branchName}` : null,
    plan.targetPath?.trim() ? `path=${plan.targetPath.trim()}` : null,
    prNumber != null ? `prNumber=${prNumber}` : null,
    commitSha ? `commitSha=${commitSha}` : null,
    detail ? `detail=${detail}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  let restitution = "";
  let cognitiveContinue: "DELIVERED" | "CANONICAL" | "SKIPPED" = "SKIPPED";
  try {
    const continued = await cognitiveContinueFromFacts({
      userText:
        "L'autorisation Pilote a été accordée et l'effet de publication a été traité. Restitue le résultat.",
      factsBlock,
      contextSnippets: [],
    });
    if (continued.status === "COMPLETE" && continued.content.trim()) {
      restitution = continued.content.trim();
      cognitiveContinue = "DELIVERED";
    }
  } catch {
    cognitiveContinue = "SKIPPED";
  }

  let conversationMessageId: string | null = resultPayload.missionResumeMessageId ?? null;
  if (plan.preparationId && input.persistAssistantMessage !== false && restitution.trim()) {
    try {
      conversationMessageId = await appendAssistantMissionMessage({
        pilotId: input.pilotId,
        preparationId: plan.preparationId,
        attemptId: input.attemptId,
        content: restitution,
      });
      // Persist message id on attempt for crash/retry idempotence
      const merged = {
        ...resultPayload,
        missionResumeMessageId: conversationMessageId,
      };
      await db
        .update(effectAttempts)
        .set({ resultJson: JSON.stringify(merged), updatedAt: new Date() })
        .where(eq(effectAttempts.id, input.attemptId));
    } catch {
      /* keep prior id if any */
    }
  }

  emitObs({
    event_name: "d3.mission.resume_after_authorize",
    component: "d3.mission_continuity",
    outcome: status === "COMPLETED" ? "SUCCESS" : "PARTIAL",
    meta: {
      attempt_id: input.attemptId,
      decision_id: input.decisionId ?? null,
      status,
      dispatched,
      reconciled,
      cognitive_continue: cognitiveContinue,
      nora_mission: true,
    },
  });

  return {
    dispatched,
    reconciled,
    status,
    restitution,
    conversationMessageId,
    prNumber,
    commitSha,
    cognitiveContinue,
    error: detail ?? undefined,
  };
}

/**
 * P0-B durable recovery: AUTHORIZED (or DISPATCHED) Nora-mission attempts
 * resume on the next nominal event (chat load / new turn / reconcile).
 * No universal scheduler — uses existing D3/D7 entry points.
 */
export async function recoverAuthorizedNoraMissions(input: {
  pilotId: string;
  projectId: string;
}): Promise<
  Array<{
    attemptId: string;
    status: string;
    resumed: boolean;
    error?: string;
  }>
> {
  const rows = await db
    .select()
    .from(effectAttempts)
    .where(
      and(
        eq(effectAttempts.pilotId, input.pilotId),
        eq(effectAttempts.projectId, input.projectId),
        eq(effectAttempts.kind, "GIT_PUBLICATION"),
        or(eq(effectAttempts.status, "AUTHORIZED"), eq(effectAttempts.status, "DISPATCHED")),
        like(effectAttempts.correlationKey, `${NORA_MISSION_PUB_PREFIX}%`),
      ),
    );

  const out: Array<{
    attemptId: string;
    status: string;
    resumed: boolean;
    error?: string;
  }> = [];

  for (const row of rows) {
    const resume = await resumeMissionAfterPublicationAuthorize({
      pilotId: input.pilotId,
      projectId: input.projectId,
      attemptId: row.id,
      decisionId: row.decisionId,
    });
    out.push({
      attemptId: row.id,
      status: resume.status,
      resumed: resume.dispatched || resume.reconciled || resume.status === "COMPLETED",
      error: resume.error,
    });
  }
  if (out.length > 0) {
    emitObs({
      event_name: "d3.mission.recover_authorized",
      component: "d3.mission_continuity",
      outcome: "SUCCESS",
      meta: { project_id: input.projectId, count: out.length },
    });
  }
  return out;
}

/** P1-C — stable message id + generationId per attempt; ordinal unique with conflict recovery. */
async function appendAssistantMissionMessage(input: {
  pilotId: string;
  preparationId: string;
  attemptId: string;
  content: string;
}): Promise<string> {
  const conv = (
    await db
      .select()
      .from(conversations)
      .where(
        and(
          eq(conversations.preparationId, input.preparationId),
          eq(conversations.ownerPilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (!conv) throw new StudioError("NOT_FOUND", "Conversation introuvable");

  const generationId = missionResumeGenerationId(input.attemptId);
  const stableId = missionResumeMessageId(input.attemptId);

  const existingByGen = (
    await db
      .select()
      .from(messages)
      .where(and(eq(messages.conversationId, conv.id), eq(messages.generationId, generationId)))
      .limit(1)
  )[0];
  if (existingByGen) return existingByGen.id;

  const existingById = (
    await db.select().from(messages).where(eq(messages.id, stableId)).limit(1)
  )[0];
  if (existingById) return existingById.id;

  const last = (
    await db
      .select({ ordinal: messages.ordinal })
      .from(messages)
      .where(eq(messages.conversationId, conv.id))
      .orderBy(asc(messages.ordinal))
  ).at(-1);
  const ordinal = (last?.ordinal ?? 0) + 1;

  try {
    await db.insert(messages).values({
      id: stableId,
      conversationId: conv.id,
      role: "assistant",
      content: input.content,
      status: "COMPLETE",
      ordinal,
      generationId,
      createdAt: new Date(),
    });
    return stableId;
  } catch {
    const again = (
      await db
        .select()
        .from(messages)
        .where(and(eq(messages.conversationId, conv.id), eq(messages.generationId, generationId)))
        .limit(1)
    )[0];
    if (again) return again.id;
    const byId = (
      await db.select().from(messages).where(eq(messages.id, stableId)).limit(1)
    )[0];
    if (byId) return byId.id;
    throw new StudioError("CONFLICT", "Restitution mission non persistée (conflit ordinal/id)");
  }
}
