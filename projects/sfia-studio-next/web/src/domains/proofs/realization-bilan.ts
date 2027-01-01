/**
 * Canonical Nora bilan for one realization attempt.
 * Stored in the existing D8 row. The technical verdict column is not a Studio judgment.
 */

import { createHash } from "node:crypto";
import { matchPieceConsultation } from "./piece-consultation";
import { and, eq, inArray, sql } from "drizzle-orm";
import { db } from "@/db/client";
import {
  conversationTurnCommands,
  conversations,
  documentRevisions,
  documents,
  effectAttempts,
  importedSources,
  knowledgeAcquis,
  knowledgeOpenPoints,
  knowledgeSubjectSummaryRevisions,
  knowledgeSubjects,
  messages,
  preparationProjectLinks,
  projects,
  humanDecisions,
  trajectoryRevisions,
  realizationInterventions,
  projectGitLinks,
  authorizedRepositories,
  integrationAuthorizations,
  realizationHandoffs,
  realizationQualifications,
  technicalContracts,
} from "@/db/schema";
import { newId } from "@/lib/ids";
import { assertTurnFenceInTx, readCanonicalBilanAdmission, type TurnOwnershipFence } from "@/domains/conversation/turn-command";

export const BILAN_MARKER = "BILAN_CANONICAL_NO_STUDIO_VERDICT";
export const BILAN_PREFIX = "nora-realization-bilan/v1\n";
/** The verdict column is only a technical holder. A historical INDETERMINATE without this marker stays a real judgment. */
export const STUDIO_JUDGMENT_ABSENT = "STUDIO_JUDGMENT:ABSENT";
const REALIZATION_STATUSES = new Set(["COMPLETED", "FAILED", "CANCELLED"]);

export type BilanComplement = {
  id: string;
  at: string;
  title: string;
  content: string;
  sourceMessageId: string | null;
  operationAnchor: string | null;
};

export type BilanRectification = {
  at: string;
  sourceMessageId: string | null;
  operationAnchor: string | null;
  previousStateFingerprint: string;
  previousFingerprint: string;
  previous: {
    synthesis: string;
    analysis: string;
    gaps: string;
    impact: string;
    recommendation: string;
    references?: BilanReference[] | null;
  };
};

export type BilanOrigin =
  | "cursor_declaration"
  | "studio_observation"
  | "nora_consultation"
  | "executed_check"
  | "held_proof"
  | "not_established"
  | "not_applicable";

export type BilanReference = {
  label: string;
  origin: BilanOrigin;
  note: string | null;
};

export type RealizationBilan = {
  kind: "nora-realization-bilan";
  attemptId: string;
  contractId: string | null;
  contractVersion: number | null;
  contractFingerprint: string | null;
  synthesis: string;
  analysis: string;
  gaps: string;
  impact: string;
  recommendation: string;
  complements: BilanComplement[];
  rectifications: BilanRectification[];
  /** Null means the reference list was not established. An empty array is a stated empty list. */
  references: BilanReference[] | null;
  contentFingerprint: string;
  stateFingerprint: string;
  productionCommandId: string | null;
  sourceMessageId: string | null;
  producedAt: string | null;
  /** Null when this bilan was stored before consulted sources were kept. An empty array was established and empty. */
  consulted: Array<{ ref: string; kind: string; coverage: string; versionOrSha: string | null; operationAnchor?: string | null }> | null;
};

export type BilanWrite =
  | {
      operation: "create";
      synthesis: string;
      analysis: string;
      gaps: string;
      impact: string;
      recommendation: string;
      references?: BilanReference[] | null;
    }
  | { operation: "complement"; title: string; content: string; sourceMessageId?: string | null }
  | {
      operation: "rectify";
      synthesis: string;
      analysis: string;
      gaps: string;
      impact: string;
      recommendation: string;
      sourceMessageId?: string | null;
      references?: BilanReference[] | null;
      expectedStateFingerprint?: string | null;
    };

export function bilanFingerprint(parts: {
  synthesis: string;
  analysis: string;
  gaps: string;
  impact: string;
  recommendation: string;
}): string {
  return createHash("sha256")
    .update(JSON.stringify([parts.synthesis, parts.analysis, parts.gaps, parts.impact, parts.recommendation]), "utf8")
    .digest("hex");
}

export function encodeBilan(bilan: RealizationBilan): string {
  return `${BILAN_PREFIX}${JSON.stringify(bilan)}`;
}

export function parseBilan(markdown: string | null | undefined): RealizationBilan | null {
  if (!markdown?.startsWith(BILAN_PREFIX)) return null;
  try {
    const parsed = JSON.parse(markdown.slice(BILAN_PREFIX.length)) as RealizationBilan;
    if (parsed?.kind !== "nora-realization-bilan") return null;
    const complements = Array.isArray(parsed.complements) ? parsed.complements : [];
    const rectifications = Array.isArray(parsed.rectifications) ? parsed.rectifications : [];
    const references = Array.isArray(parsed.references) ? parsed.references : null;
    const normalized: RealizationBilan = {
      ...parsed,
      complements,
      rectifications,
      references,
      productionCommandId: parsed.productionCommandId ?? null,
      sourceMessageId: parsed.sourceMessageId ?? null,
      producedAt: parsed.producedAt ?? null,
      consulted: Array.isArray(parsed.consulted) ? parsed.consulted : null,
      stateFingerprint: "",
    };
    normalized.stateFingerprint = parsed.stateFingerprint || bilanStateFingerprint(normalized);
    return normalized;
  } catch {
    return null;
  }
}

export function limitList(limitsJson: string | null | undefined): string[] {
  try {
    const parsed = JSON.parse(limitsJson || "[]") as unknown;
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

/** One reading of a D8 row. A bilan holder is not a Studio judgment. A historical INDETERMINATE without the absence marker remains one. */
export function interpretD8Row(row: {
  verdict: string;
  status: string;
  limitsJson: string | null;
  noraAnalysisMarkdown: string | null;
} | null | undefined) {
  if (!row) {
    return {
      rowPresent: false,
      canonicalBilan: null as RealizationBilan | null,
      studioJudgment: null as { verdict: string; status: string } | null,
      analysisMarkdown: null as string | null,
    };
  }
  const limits = limitList(row.limitsJson);
  const canonicalBilan = parseBilan(row.noraAnalysisMarkdown);
  const requalified = limits.some((item) => item.startsWith("REQUALIFIED_AT:"));
  const legacyHolder =
    !requalified &&
    row.verdict === "INDETERMINATE" &&
    Boolean(canonicalBilan) &&
    limits.includes(BILAN_MARKER) &&
    limits.includes("EXPLICIT_ANALYSIS_HOLDER_NO_BUSINESS_VERDICT");
  const judgmentAbsent = limits.includes(STUDIO_JUDGMENT_ABSENT) || legacyHolder;
  return {
    rowPresent: true,
    canonicalBilan,
    studioJudgment: judgmentAbsent ? null : { verdict: row.verdict, status: row.status },
    analysisMarkdown: canonicalBilan ? null : row.noraAnalysisMarkdown,
  };
}

export function bilanStateFingerprint(bilan: Pick<RealizationBilan, "contentFingerprint" | "complements" | "references" | "rectifications">): string {
  return createHash("sha256")
    .update(JSON.stringify({
      contentFingerprint: bilan.contentFingerprint,
      complements: bilan.complements.map((item) => item.id),
      references: bilan.references,
      rectifications: bilan.rectifications.map((item) => item.operationAnchor ?? item.previousFingerprint),
    }), "utf8")
    .digest("hex");
}

export function limitsCarryBilan(limitsJson: string | null | undefined): boolean {
  try {
    const parsed = JSON.parse(limitsJson || "[]") as unknown;
    return Array.isArray(parsed) && parsed.includes(BILAN_MARKER);
  } catch {
    return false;
  }
}

function planContract(planJson: string): { contractId: string | null; contractVersion: number | null; contractFingerprint: string | null } {
  try {
    const plan = JSON.parse(planJson) as { contractId?: string; contractVersion?: number; contractFingerprint?: string };
    return {
      contractId: plan.contractId ?? null,
      contractVersion: typeof plan.contractVersion === "number" ? plan.contractVersion : null,
      contractFingerprint: plan.contractFingerprint ?? null,
    };
  } catch {
    return { contractId: null, contractVersion: null, contractFingerprint: null };
  }
}

type BilanIdentity =
  | { present: false; qualificationId: string | null }
  | {
      present: true;
      qualificationId: string;
      bilan: RealizationBilan;
      studioVerdict: string | null;
    };

/**
 * Row identity only. A non-canonical body is not parsed.
 * Fingerprints and consulted sources live inside the canonical JSON, so a present
 * bilan is parsed once. Access checks and source walks are separate.
 */
function identityFromQualificationRow(row: {
  id: string;
  verdict: string;
  status: string;
  limitsJson: string | null;
  noraAnalysisMarkdown: string | null;
} | undefined): BilanIdentity {
  if (!row) return { present: false, qualificationId: null };
  if (!row.noraAnalysisMarkdown?.startsWith(BILAN_PREFIX)) {
    return { present: false, qualificationId: row.id };
  }
  const view = interpretD8Row(row);
  if (!view.canonicalBilan) return { present: false, qualificationId: row.id };
  return {
    present: true,
    qualificationId: row.id,
    bilan: view.canonicalBilan,
    studioVerdict: view.studioJudgment?.verdict ?? null,
  };
}

function bilanIdentityCacheKey(pilotId: string, projectId: string, attemptId: string): string {
  return `bilan-identity:${pilotId}:${projectId}:${attemptId}`;
}

/**
 * One qualification query and one handoff-existence query per project.
 * Individual readers reuse these rows inside the current phase only.
 * An attempt that is not owned by this pilot is not loaded.
 */
export async function preloadRealizationReads(input: { pilotId: string; attemptIds: string[] }): Promise<void> {
  const ids = [...new Set(input.attemptIds.filter((id) => id.startsWith("efx_")))];
  if (ids.length === 0) return;
  const { cachedResolution, primeResolution } = await import("@/domains/integrations/request-resolution-cache");
  const batchKey = `realization-read-batch:${input.pilotId}:${[...ids].sort().join(",")}`;
  await cachedResolution(batchKey, async () => {
    const attempts = await db
      .select({
        id: effectAttempts.id,
        projectId: effectAttempts.projectId,
        planJson: effectAttempts.planJson,
        resultJson: effectAttempts.resultJson,
      })
      .from(effectAttempts)
      .where(and(eq(effectAttempts.pilotId, input.pilotId), inArray(effectAttempts.id, ids)));
    const owned = new Map(attempts.map((row) => [row.id, row]));
    for (const id of ids) {
      const row = owned.get(id);
      primeResolution(
        `attempt-owner:${input.pilotId}:${id}`,
        row ? { projectId: row.projectId } : null,
      );
      if (!row) continue;
      primeResolution(`attempt-plan:${input.pilotId}:${row.projectId}:${id}`, {
        planJson: row.planJson,
        resultJson: row.resultJson,
      });
    }
    const byProject = new Map<string, string[]>();
    for (const row of attempts) {
      const list = byProject.get(row.projectId) ?? [];
      list.push(row.id);
      byProject.set(row.projectId, list);
    }
    for (const [projectId, projectAttemptIds] of byProject) {
      const qualifications = await db
        .select({
          id: realizationQualifications.id,
          attemptId: realizationQualifications.attemptId,
          verdict: realizationQualifications.verdict,
          status: realizationQualifications.status,
          limitsJson: realizationQualifications.limitsJson,
          noraAnalysisMarkdown: realizationQualifications.noraAnalysisMarkdown,
        })
        .from(realizationQualifications)
        .where(and(
          eq(realizationQualifications.pilotId, input.pilotId),
          eq(realizationQualifications.projectId, projectId),
          inArray(realizationQualifications.attemptId, projectAttemptIds),
        ));
      const qualificationByAttempt = new Map(qualifications.map((row) => [row.attemptId, row]));
      const handoffs = await db
        .select({ attemptId: realizationHandoffs.attemptId })
        .from(realizationHandoffs)
        .where(and(
          eq(realizationHandoffs.pilotId, input.pilotId),
          eq(realizationHandoffs.projectId, projectId),
          inArray(realizationHandoffs.attemptId, projectAttemptIds),
        ));
      const withHandoff = new Set(handoffs.map((row) => row.attemptId));
      for (const attemptId of projectAttemptIds) {
        primeResolution(
          bilanIdentityCacheKey(input.pilotId, projectId, attemptId),
          identityFromQualificationRow(qualificationByAttempt.get(attemptId)),
        );
        if (!withHandoff.has(attemptId)) {
          primeResolution(`handoff-view:${input.pilotId}:${projectId}:${attemptId}`, {
            status: "MISSING" as const,
            handoff: null,
            limits: ["REPORT_MISSING"],
          });
        }
      }
    }
    return true;
  });
}

async function loadBilanIdentity(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}): Promise<BilanIdentity> {
  const { cachedResolution } = await import("@/domains/integrations/request-resolution-cache");
  return cachedResolution(
    bilanIdentityCacheKey(input.pilotId, input.projectId, input.attemptId),
    async () => {
      const row = (
        await db
          .select({
            id: realizationQualifications.id,
            verdict: realizationQualifications.verdict,
            status: realizationQualifications.status,
            limitsJson: realizationQualifications.limitsJson,
            noraAnalysisMarkdown: realizationQualifications.noraAnalysisMarkdown,
          })
          .from(realizationQualifications)
          .where(and(
            eq(realizationQualifications.attemptId, input.attemptId),
            eq(realizationQualifications.projectId, input.projectId),
            eq(realizationQualifications.pilotId, input.pilotId),
          ))
          .limit(1)
      )[0];
      return identityFromQualificationRow(row);
    },
  );
}

async function assessBilanRestriction(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
  bilan: RealizationBilan;
}): Promise<{ restricted: boolean; reason: string | null }> {
  const { cachedResolution } = await import("@/domains/integrations/request-resolution-cache");
  return cachedResolution(
    `bilan-restriction:${input.pilotId}:${input.projectId}:${input.attemptId}:${input.bilan.stateFingerprint}`,
    async () => {
      const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
      const access = await resolveStudioRestitutionAccess(input);
      const derived = await derivedSourcesRestricted(input.bilan, input.pilotId, input.projectId, input.attemptId);
      if (derived) {
        return { restricted: true, reason: "DERIVED_SOURCE_RESTRICTED" };
      }
      if (access.contentAuthorized) return { restricted: false, reason: null };
      // Historical bilans without recorded consultation stay restricted when Git content is not authorized.
      if (input.bilan.consulted == null) {
        return { restricted: true, reason: access.reason };
      }
      const { derivedRestitutionConsultable } = await import("./studio-qualification");
      if (derivedRestitutionConsultable(access)) return { restricted: false, reason: null };
      return { restricted: true, reason: access.reason };
    },
  );
}

async function readRealizationBilanUncached(input: { pilotId: string; projectId: string; attemptId: string }) {
  const identity = await loadBilanIdentity(input);
  if (!identity.present) {
    return identity.qualificationId
      ? { found: false as const, reason: "BILAN_ABSENT" as const, qualificationId: identity.qualificationId }
      : { found: false as const, reason: "BILAN_ABSENT" as const };
  }
  const restriction = await assessBilanRestriction({ ...input, bilan: identity.bilan });
  if (restriction.restricted) {
    return {
      found: true as const,
      restricted: true as const,
      qualificationId: identity.qualificationId,
      reason: restriction.reason ?? "DERIVED_SOURCE_RESTRICTED",
      studioVerdict: identity.studioVerdict,
      contentFingerprint: identity.bilan.contentFingerprint,
      stateFingerprint: identity.bilan.stateFingerprint,
    };
  }
  return {
    found: true as const,
    restricted: false as const,
    qualificationId: identity.qualificationId,
    bilan: identity.bilan,
    studioVerdict: identity.studioVerdict,
  };
}

/**
 * Canonical read. Within one request-resolution boundary the same attempt is assessed once.
 * A later request starts empty, so a revoked right is seen again. This is not a durable cache.
 */
export async function readRealizationBilan(input: { pilotId: string; projectId: string; attemptId: string }) {
  const { cachedResolution } = await import("@/domains/integrations/request-resolution-cache");
  return cachedResolution(
    `bilan-read:${input.pilotId}:${input.projectId}:${input.attemptId}`,
    () => readRealizationBilanUncached(input),
  );
}

/**
 * Metadata for continuity: existence, restriction and fingerprints.
 * Does not call the content-returning read. A missing or non-canonical row stops
 * before access resolution and source walks. Fingerprints require the canonical JSON.
 */
/** True when the owner row holds a canonical bilan. Restriction does not erase that record. */
export async function isCanonicalBilanRecorded(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}): Promise<boolean> {
  const identity = await loadBilanIdentity(input);
  return identity.present && Boolean(identity.bilan);
}

export async function readRealizationBilanAvailability(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}): Promise<{ bilanAvailable: boolean; bilanFingerprint: string | null; bilanStateFingerprint: string | null }> {
  const identity = await loadBilanIdentity(input);
  if (!identity.present) {
    return { bilanAvailable: false, bilanFingerprint: null, bilanStateFingerprint: null };
  }
  const restriction = await assessBilanRestriction({ ...input, bilan: identity.bilan });
  if (restriction.restricted) {
    return {
      bilanAvailable: false,
      bilanFingerprint: identity.bilan.contentFingerprint,
      bilanStateFingerprint: null,
    };
  }
  return {
    bilanAvailable: true,
    bilanFingerprint: identity.bilan.contentFingerprint,
    bilanStateFingerprint: identity.bilan.stateFingerprint,
  };
}

/** True when the canonical bilan exists and its text must not be restituted. The row stays. */
export async function isCanonicalBilanRestricted(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}): Promise<boolean> {
  const identity = await loadBilanIdentity(input);
  if (!identity.present) return false;
  const restriction = await assessBilanRestriction({ ...input, bilan: identity.bilan });
  return restriction.restricted;
}

function operationWasRecorded(bilan: RealizationBilan, admission: BilanAdmission): boolean {
  const write = admission.write;
  if (write.operation === "create") return bilan.productionCommandId === admission.commandId;
  if (write.operation === "complement") {
    return bilan.complements.some((item) => item.operationAnchor === admission.commandId && item.title === write.title && item.content === write.content);
  }
  return bilan.rectifications.some((item) => item.operationAnchor === rectifyOperationAnchor(admission.commandId, write));
}

/** Read-only recovery of an admitted operation. A terminal replay must not write. Restriction hides the text; it does not erase the effect. */
export async function recoverPersistedBilan(input: {
  pilotId: string;
  projectId: string;
  admission: BilanAdmission;
}) {
  const row = (
    await db
      .select()
      .from(realizationQualifications)
      .where(and(
        eq(realizationQualifications.attemptId, input.admission.attemptId),
        eq(realizationQualifications.projectId, input.projectId),
        eq(realizationQualifications.pilotId, input.pilotId),
      ))
      .limit(1)
  )[0];
  const bilan = row ? parseBilan(row.noraAnalysisMarkdown) : null;
  if (!bilan || !operationWasRecorded(bilan, input.admission)) {
    return {
      result: "not_written" as const,
      effectRecorded: false as const,
      contentRestricted: false as const,
      attemptId: input.admission.attemptId,
      contentFingerprint: null,
      reason: "ADMITTED_NOT_MATERIALIZED",
    };
  }
  const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
  const access = await resolveStudioRestitutionAccess({
    pilotId: input.pilotId,
    projectId: input.projectId,
    attemptId: input.admission.attemptId,
  });
  const derived = await derivedSourcesRestricted(bilan, input.pilotId, input.projectId, input.admission.attemptId);
  const { derivedRestitutionConsultable } = await import("./studio-qualification");
  const readable =
    !derived &&
    (access.contentAuthorized || (bilan.consulted != null && derivedRestitutionConsultable(access)));
  if (!readable) {
    return {
      result: "already_recorded" as const,
      effectRecorded: true as const,
      contentRestricted: true as const,
      attemptId: input.admission.attemptId,
      contentFingerprint: null,
      reason: "CONTENT_RESTRICTED",
    };
  }
  return {
    result: "already_recorded" as const,
    effectRecorded: true as const,
    contentRestricted: false as const,
    attemptId: input.admission.attemptId,
    contentFingerprint: bilan.contentFingerprint,
    reason: null,
  };
}

export type BilanAdmission = {
  commandId: string;
  fingerprint: string;
  attemptId: string;
  operation: BilanWrite["operation"];
  write: BilanWrite;
};

function rectifyOperationAnchor(commandId: string, write: Extract<BilanWrite, { operation: "rectify" }>): string {
  const fingerprint = bilanFingerprint(write);
  const material = write.references === undefined ? fingerprint : `${fingerprint}|${JSON.stringify(write.references)}`;
  return createHash("sha256").update(`${commandId}|${material}`, "utf8").digest("hex").slice(0, 24);
}

function appendConsulted(
  current: RealizationBilan["consulted"],
  incoming: RealizationBilan["consulted"],
  operationAnchor: string,
): RealizationBilan["consulted"] {
  if (current == null && incoming == null) return null;
  const prior = current ?? [];
  const seen = new Set(prior.map((item) => `${item.operationAnchor ?? ""}|${item.ref}|${item.coverage}|${item.versionOrSha ?? ""}`));
  const merged = [...prior];
  for (const item of incoming ?? []) {
    const tagged = { ...item, operationAnchor };
    const key = `${tagged.operationAnchor ?? ""}|${tagged.ref}|${tagged.coverage}|${tagged.versionOrSha ?? ""}`;
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(tagged);
  }
  return merged;
}

function consultedAttemptId(ref: string): string | null {
  const match = /^(?:realization|bilan):([^:]+)/.exec(ref.trim());
  return match?.[1] ?? null;
}

function isPublicSourceRef(ref: string): boolean {
  return /^(?:https?:|web:)/i.test(ref.trim());
}

async function projectPreparationId(projectId: string): Promise<string | null> {
  const link = (
    await db
      .select({ preparationId: preparationProjectLinks.preparationId })
      .from(preparationProjectLinks)
      .where(eq(preparationProjectLinks.projectId, projectId))
      .limit(1)
  )[0];
  return link?.preparationId ?? null;
}

async function d4SubjectRestricted(
  subjectId: string,
  pilotId: string,
  projectId: string,
): Promise<boolean> {
  const { cachedResolution } = await import("@/domains/integrations/request-resolution-cache");
  return cachedResolution(`d4-subject:${pilotId}:${projectId}:${subjectId}`, async () => {
    if (!/^subj_[A-Za-z0-9-]+$/.test(subjectId)) return true;
    const preparationId = await projectPreparationId(projectId);
    if (!preparationId) return true;
    const subject = (
      await db
        .select({
          id: knowledgeSubjects.id,
          preparationId: knowledgeSubjects.preparationId,
          projectId: knowledgeSubjects.projectId,
        })
        .from(knowledgeSubjects)
        .where(and(
          eq(knowledgeSubjects.id, subjectId),
          eq(knowledgeSubjects.ownerPilotId, pilotId),
        ))
        .limit(1)
    )[0];
    if (!subject) return true;
    if (subject.preparationId !== preparationId) return true;
    if (subject.projectId && subject.projectId !== projectId) return true;
    const { derivedProvenanceRestricted } = await import("@/domains/knowledge/derived-consultation");
    const acquis = await db
      .select({ provenanceJson: knowledgeAcquis.provenanceJson })
      .from(knowledgeAcquis)
      .where(and(
        eq(knowledgeAcquis.subjectId, subjectId),
        eq(knowledgeAcquis.preparationId, preparationId),
        eq(knowledgeAcquis.ownerPilotId, pilotId),
        eq(knowledgeAcquis.status, "CURRENT"),
      ));
    for (const row of acquis) {
      if (await derivedProvenanceRestricted(pilotId, row.provenanceJson)) return true;
    }
    const opens = await db
      .select({ provenanceJson: knowledgeOpenPoints.provenanceJson })
      .from(knowledgeOpenPoints)
      .where(and(
        eq(knowledgeOpenPoints.subjectId, subjectId),
        eq(knowledgeOpenPoints.preparationId, preparationId),
        eq(knowledgeOpenPoints.ownerPilotId, pilotId),
        eq(knowledgeOpenPoints.status, "OPEN"),
      ));
    for (const row of opens) {
      if (await derivedProvenanceRestricted(pilotId, row.provenanceJson)) return true;
    }
    const summary = (
      await db
        .select({ provenanceJson: knowledgeSubjectSummaryRevisions.provenanceJson })
        .from(knowledgeSubjectSummaryRevisions)
        .where(and(
          eq(knowledgeSubjectSummaryRevisions.subjectId, subjectId),
          eq(knowledgeSubjectSummaryRevisions.ownerPilotId, pilotId),
        ))
        .orderBy(sql`${knowledgeSubjectSummaryRevisions.revisionNumber} desc`)
        .limit(1)
    )[0];
    if (summary && await derivedProvenanceRestricted(pilotId, summary.provenanceJson)) return true;
    return false;
  });
}

async function d4AcquisRestricted(
  acquisId: string,
  pilotId: string,
  projectId: string,
): Promise<boolean> {
  if (!/^acq_[A-Za-z0-9-]+$/.test(acquisId)) return true;
  const preparationId = await projectPreparationId(projectId);
  if (!preparationId) return true;
  const row = (
    await db
      .select({ provenanceJson: knowledgeAcquis.provenanceJson, projectId: knowledgeAcquis.projectId })
      .from(knowledgeAcquis)
      .where(and(
        eq(knowledgeAcquis.id, acquisId),
        eq(knowledgeAcquis.preparationId, preparationId),
        eq(knowledgeAcquis.ownerPilotId, pilotId),
      ))
      .limit(1)
  )[0];
  if (!row) return true;
  if (row.projectId && row.projectId !== projectId) return true;
  const { derivedProvenanceRestricted } = await import("@/domains/knowledge/derived-consultation");
  return derivedProvenanceRestricted(pilotId, row.provenanceJson);
}

async function d4OpenPointRestricted(
  openPointId: string,
  pilotId: string,
  projectId: string,
): Promise<boolean> {
  if (!/^opn_[A-Za-z0-9-]+$/.test(openPointId)) return true;
  const preparationId = await projectPreparationId(projectId);
  if (!preparationId) return true;
  const row = (
    await db
      .select({ provenanceJson: knowledgeOpenPoints.provenanceJson, projectId: knowledgeOpenPoints.projectId })
      .from(knowledgeOpenPoints)
      .where(and(
        eq(knowledgeOpenPoints.id, openPointId),
        eq(knowledgeOpenPoints.preparationId, preparationId),
        eq(knowledgeOpenPoints.ownerPilotId, pilotId),
      ))
      .limit(1)
  )[0];
  if (!row) return true;
  if (row.projectId && row.projectId !== projectId) return true;
  const { derivedProvenanceRestricted } = await import("@/domains/knowledge/derived-consultation");
  return derivedProvenanceRestricted(pilotId, row.provenanceJson);
}

async function importedSourceRestricted(
  sourceId: string,
  versionOrSha: string | null | undefined,
  pilotId: string,
  projectId: string,
): Promise<boolean> {
  const preparationId = await projectPreparationId(projectId);
  if (!preparationId) return true;
  const row = (
    await db
      .select({
        contentSha256: importedSources.contentSha256,
        projectId: importedSources.projectId,
        status: importedSources.status,
      })
      .from(importedSources)
      .where(and(
        eq(importedSources.id, sourceId),
        eq(importedSources.preparationId, preparationId),
        eq(importedSources.ownerPilotId, pilotId),
      ))
      .limit(1)
  )[0];
  if (!row) return true;
  if (row.projectId && row.projectId !== projectId) return true;
  if (row.status === "DELETED") return true;
  return !fingerprintMatches(row.contentSha256, versionOrSha);
}

async function documentSourceAuthorized(
  pilotId: string,
  projectId: string,
  documentId: string,
  revisionId: string | null,
): Promise<boolean> {
  const link = (
    await db
      .select({ preparationId: preparationProjectLinks.preparationId })
      .from(preparationProjectLinks)
      .where(eq(preparationProjectLinks.projectId, projectId))
      .limit(1)
  )[0];
  const doc = (
    await db
      .select({ id: documents.id })
      .from(documents)
      .where(and(
        eq(documents.id, documentId),
        eq(documents.ownerPilotId, pilotId),
        sql`(${documents.projectId} = ${projectId} OR ${documents.preparationId} = ${link?.preparationId ?? ""})`,
      ))
      .limit(1)
  )[0];
  if (!doc) return false;
  if (!revisionId) return true;
  const revision = (
    await db
      .select({ id: documentRevisions.id })
      .from(documentRevisions)
      .where(and(eq(documentRevisions.id, revisionId), eq(documentRevisions.documentId, doc.id)))
      .limit(1)
  )[0];
  return Boolean(revision);
}

function fingerprintMatches(stored: string | null | undefined, observed: string | null | undefined): boolean {
  if (!observed || !/^[0-9a-f]{64}$/i.test(observed)) return true;
  if (!stored) return false;
  return stored.toLowerCase() === observed.toLowerCase();
}

async function contractRefRestricted(
  contractId: string,
  version: number | null,
  versionOrSha: string | null | undefined,
  pilotId: string,
  projectId: string,
): Promise<boolean> {
  const { cachedResolution } = await import("@/domains/integrations/request-resolution-cache");
  return cachedResolution(
    `contract-ref:${pilotId}:${projectId}:${contractId}:${version ?? ""}:${versionOrSha ?? ""}`,
    () => contractRefRestrictedNow(contractId, version, versionOrSha, pilotId, projectId),
  );
}

async function contractRefRestrictedNow(
  contractId: string,
  version: number | null,
  versionOrSha: string | null | undefined,
  pilotId: string,
  projectId: string,
): Promise<boolean> {
  const row = (
    await db
      .select({ version: technicalContracts.version, fingerprint: technicalContracts.fingerprint })
      .from(technicalContracts)
      .where(and(
        eq(technicalContracts.id, contractId),
        eq(technicalContracts.projectId, projectId),
        eq(technicalContracts.pilotId, pilotId),
      ))
      .limit(1)
  )[0];
  if (!row) return true;
  if (version != null && row.version !== version) return true;
  return !fingerprintMatches(row.fingerprint, versionOrSha);
}

async function attemptOwned(attemptId: string, pilotId: string, projectId: string) {
  const row = (
    await db
      .select({ planJson: effectAttempts.planJson, resultJson: effectAttempts.resultJson })
      .from(effectAttempts)
      .where(and(
        eq(effectAttempts.id, attemptId),
        eq(effectAttempts.projectId, projectId),
        eq(effectAttempts.pilotId, pilotId),
      ))
      .limit(1)
  )[0];
  return row ?? null;
}

async function sdkReportRestricted(
  attemptId: string,
  versionOrSha: string | null | undefined,
  pilotId: string,
  projectId: string,
): Promise<boolean> {
  const attempt = await attemptOwned(attemptId, pilotId, projectId);
  if (!attempt) return true;
  const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
  const access = await resolveStudioRestitutionAccess({ pilotId, projectId, attemptId });
  if (!access.sdkAuthorized) return true;
  let fingerprint: string | null = null;
  try {
    const live = JSON.parse(attempt.resultJson || "{}") as {
      sdkOriginalReport?: { contentFingerprint?: string | null };
      tripleRestitution?: { sdk?: { contentFingerprint?: string | null } };
    };
    fingerprint = live.sdkOriginalReport?.contentFingerprint ?? live.tripleRestitution?.sdk?.contentFingerprint ?? null;
  } catch {
    fingerprint = null;
  }
  return !fingerprintMatches(fingerprint, versionOrSha);
}

async function handoffReportRestricted(
  handoffId: string,
  versionOrSha: string | null | undefined,
  pilotId: string,
  projectId: string,
): Promise<boolean> {
  const row = (
    await db
      .select({ id: realizationHandoffs.id, attemptId: realizationHandoffs.attemptId })
      .from(realizationHandoffs)
      .where(and(
        eq(realizationHandoffs.id, handoffId),
        eq(realizationHandoffs.projectId, projectId),
        eq(realizationHandoffs.pilotId, pilotId),
      ))
      .limit(1)
  )[0];
  if (!row) return true;
  const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
  const access = await resolveStudioRestitutionAccess({ pilotId, projectId, attemptId: row.attemptId });
  if (!access.contentAuthorized || access.handoff?.id !== row.id) return true;
  if (versionOrSha && /^[0-9a-f]{64}$/i.test(versionOrSha)) {
    const sha = heldHandoffContentFingerprint(access.handoff.reportMarkdown ?? "");
    if (sha?.toLowerCase() !== versionOrSha.toLowerCase()) return true;
  }
  return false;
}

function safeRelativePath(path: string): string | null {
  const trimmed = path.trim();
  if (!trimmed || trimmed.startsWith("/") || trimmed.includes("\\") || trimmed.split("/").includes("..")) return null;
  return trimmed;
}

async function heldProductionRestricted(
  path: string,
  versionOrSha: string | null | undefined,
  pilotId: string,
  projectId: string,
  targetAttemptId: string,
): Promise<boolean> {
  const relative = safeRelativePath(path);
  const attempt = relative ? await attemptOwned(targetAttemptId, pilotId, projectId) : null;
  if (!relative || !attempt) return true;
  let repository = "";
  let commitSha = "";
  try {
    const plan = JSON.parse(attempt.planJson || "{}") as { gitScope?: { repositoryFullName?: string } };
    const live = JSON.parse(attempt.resultJson || "{}") as {
      tripleRestitution?: {
        productions?: { path?: string; repository?: string; commitSha?: string };
        productionRefs?: Array<{ path?: string; repository?: string; commitSha?: string }>;
      };
    };
    const productions = live.tripleRestitution?.productions;
    const observed = (versionOrSha ?? "").trim().toLowerCase();
    if (
      productions?.path === relative &&
      productions.repository &&
      productions.commitSha &&
      (!observed || productions.commitSha.toLowerCase() === observed)
    ) {
      repository = productions.repository;
      commitSha = productions.commitSha;
    } else {
      const hit = (live.tripleRestitution?.productionRefs ?? []).find((item) =>
        item.path === relative &&
        item.repository &&
        item.commitSha &&
        (!observed || item.commitSha.toLowerCase() === observed),
      );
      repository = hit?.repository ?? "";
      commitSha = hit?.commitSha ?? "";
    }
    if (plan.gitScope?.repositoryFullName && repository && plan.gitScope.repositoryFullName !== repository) return true;
  } catch {
    return true;
  }
  if (!repository || !commitSha) return true;
  if (versionOrSha && /^[0-9a-f]{40}$/i.test(versionOrSha) && commitSha.toLowerCase() !== versionOrSha.toLowerCase()) return true;
  const { gitRepositoryReadAuthorized } = await import("@/domains/integrations/resource-service");
  return !(await gitRepositoryReadAuthorized({ pilotId, projectId, repositoryId: repository }));
}

/** Historical D8 tool refs name an operation. The right is resolved on the object, never on the prefix. */
async function d8SourceRestricted(
  ref: string,
  versionOrSha: string | null | undefined,
  pilotId: string,
  projectId: string,
  targetAttemptId: string,
): Promise<boolean> {
  const match = /^d8:([a-z0-9_]+):([\s\S]+)$/.exec(ref.trim());
  if (!match) return true;
  const tool = match[1]!;
  const objectRef = match[2]!.trim();
  if (tool === "read_authorized_contract") {
    if (!/^tctr_[A-Za-z0-9-]+$/.test(objectRef)) return true;
    return contractRefRestricted(objectRef, null, versionOrSha, pilotId, projectId);
  }
  if (tool === "read_sdk_original_report") {
    if (!/^efx_[A-Za-z0-9-]+$/.test(objectRef)) return true;
    return sdkReportRestricted(objectRef, versionOrSha, pilotId, projectId);
  }
  if (tool === "read_realization_handoff_report") {
    if (!/^rhf_[A-Za-z0-9-]+$/.test(objectRef)) return true;
    return handoffReportRestricted(objectRef, versionOrSha, pilotId, projectId);
  }
  if (tool === "read_held_production") {
    return heldProductionRestricted(objectRef, versionOrSha, pilotId, projectId, targetAttemptId);
  }
  if (tool === "list_realization_evidence") {
    return !(await attemptOwned(objectRef, pilotId, projectId));
  }
  if (tool === "read_attempt_workspace_file") {
    // Historical journals omit the source attempt. Ownership of the bilan target is not that identity.
    return true;
  }
  if (tool === "read_studio_qualification") {
    const attemptId = objectRef.startsWith("efx_") ? objectRef : targetAttemptId;
    const attempt = await attemptOwned(attemptId, pilotId, projectId);
    if (!attempt) return true;
    const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
    const access = await resolveStudioRestitutionAccess({ pilotId, projectId, attemptId });
    return !(access.sdkAuthorized || access.contentAuthorized);
  }
  return true;
}

async function workspaceFileRestricted(
  sourceAttemptId: string,
  path: string,
  versionOrSha: string | null | undefined,
  pilotId: string,
  projectId: string,
): Promise<boolean> {
  const relative = safeRelativePath(path);
  if (!relative) return true;
  const attempt = await attemptOwned(sourceAttemptId, pilotId, projectId);
  if (!attempt) return true;
  let plan: {
    workspaceCwd?: string;
    effectProviderMode?: string;
    gitScope?: { repositoryFullName?: string };
  };
  try {
    plan = JSON.parse(attempt.planJson || "{}") as typeof plan;
  } catch {
    return true;
  }
  if (!plan.workspaceCwd?.trim()) return true;
  const {
    resolveStudioRestitutionAccess,
    studioRepositoryGate,
    localProvenanceEstablished,
  } = await import("./studio-qualification");
  const access = await resolveStudioRestitutionAccess({ pilotId, projectId, attemptId: sourceAttemptId });
  if (access.reason === "ACCESS_NOT_CURRENT" || access.reason === "ORIGIN_UNDETERMINED" || access.reason === "SDK_ONLY") {
    return true;
  }
  if (access.reason === "MISSING") {
    const repository = plan.gitScope?.repositoryFullName?.trim() || null;
    const gate = await studioRepositoryGate({ pilotId, projectId, repositoryFullName: repository });
    const local = localProvenanceEstablished({
      effectProviderMode: plan.effectProviderMode ?? null,
      repository,
      mandatedRepository: repository,
    });
    if (gate === "not_current" || (gate !== "authorized" && !local)) return true;
  }
  if (versionOrSha && !/^[0-9a-f]{64}$/i.test(versionOrSha)) return true;
  const { readConfinedWorkspaceFile } = await import("./d8-path-confine");
  const confined = readConfinedWorkspaceFile(plan.workspaceCwd, relative);
  if (!confined.ok) {
    return !(confined.reason === "FILE_ABSENT" && Boolean(versionOrSha));
  }
  if (confined.bytes.includes(0)) return true;
  if (versionOrSha) {
    const sha = createHash("sha256").update(confined.bytes).digest("hex");
    if (sha.toLowerCase() !== versionOrSha.toLowerCase()) return true;
  }
  return false;
}

async function decisionSourceRestricted(
  decisionId: string,
  versionOrSha: string | null | undefined,
  pilotId: string,
  projectId: string,
): Promise<boolean> {
  const row = (
    await db
      .select({ statement: humanDecisions.statement })
      .from(humanDecisions)
      .where(and(
        eq(humanDecisions.id, decisionId),
        eq(humanDecisions.projectId, projectId),
        eq(humanDecisions.pilotId, pilotId),
      ))
      .limit(1)
  )[0];
  if (!row) return true;
  if (versionOrSha && /^[0-9a-f]{64}$/i.test(versionOrSha)) {
    const sha = createHash("sha256").update(row.statement, "utf8").digest("hex");
    if (sha.toLowerCase() !== versionOrSha.toLowerCase()) return true;
  }
  return false;
}

async function trajectorySourceRestricted(
  trajectoryId: string,
  revisionNumber: number,
  pilotId: string,
  projectId: string,
): Promise<boolean> {
  const project = (
    await db
      .select({ id: projects.id })
      .from(projects)
      .where(and(eq(projects.id, projectId), eq(projects.ownerPilotId, pilotId)))
      .limit(1)
  )[0];
  if (!project) return true;
  const row = (
    await db
      .select({ revisionNumber: trajectoryRevisions.revisionNumber })
      .from(trajectoryRevisions)
      .where(and(eq(trajectoryRevisions.id, trajectoryId), eq(trajectoryRevisions.projectId, projectId)))
      .limit(1)
  )[0];
  return !row || row.revisionNumber !== revisionNumber;
}

type SourceWalk = {
  /** Bilans whose consulted list is already being walked. Prevents cycles. */
  walkedBilans: Set<string>;
  /**
   * One in-flight verdict per attempt and piece kind.
   * A content check does not satisfy an SDK check, and the reverse is also true.
   */
  pieceChecks: Map<string, Promise<boolean>>;
};

function pieceCheckKey(attemptId: string, sdkPiece: boolean): string {
  return `${attemptId}|${sdkPiece ? "sdk" : "content"}`;
}

async function linkedAttemptRestricted(
  ref: string,
  attemptId: string,
  pilotId: string,
  projectId: string,
  targetAttemptId: string,
  walk: SourceWalk,
): Promise<boolean> {
  if (attemptId === targetAttemptId) return false;
  const sdkPiece = /:(?:sdk)(?:$|[:@])/.test(ref);
  const key = pieceCheckKey(attemptId, sdkPiece);
  const existing = walk.pieceChecks.get(key);
  if (existing) return existing;
  const job = (async () => {
    const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
    const access = await resolveStudioRestitutionAccess({ pilotId, projectId, attemptId });
    if (sdkPiece ? !access.sdkAuthorized : !access.contentAuthorized) return true;
    if (walk.walkedBilans.has(attemptId)) return false;
    walk.walkedBilans.add(attemptId);
    const identity = await loadBilanIdentity({ pilotId, projectId, attemptId });
    const nested = identity.present ? identity.bilan : null;
    if (!nested) return false;
    return consultedSourcesRestricted(nested, pilotId, projectId, attemptId, walk, true);
  })();
  walk.pieceChecks.set(key, job);
  return job;
}

async function sourceRefRestricted(
  ref: string,
  pilotId: string,
  projectId: string,
  targetAttemptId: string,
  walk: SourceWalk,
  versionOrSha?: string | null,
): Promise<boolean> {
  const trimmed = ref.trim();
  if (!trimmed || isPublicSourceRef(trimmed)) return false;
  if (trimmed.startsWith("d8:")) {
    return d8SourceRestricted(trimmed, versionOrSha, pilotId, projectId, targetAttemptId);
  }
  const sdkReport = /^sdk-report:([^:@]+)$/.exec(trimmed);
  if (sdkReport?.[1]) return sdkReportRestricted(sdkReport[1], versionOrSha, pilotId, projectId);
  const handoffReport = /^handoff-report:(rhf_[A-Za-z0-9-]+)$/.exec(trimmed);
  if (handoffReport?.[1]) return handoffReportRestricted(handoffReport[1], versionOrSha, pilotId, projectId);
  const qualification = /^studio-qualification:(efx_[A-Za-z0-9-]+)$/.exec(trimmed);
  if (qualification?.[1]) {
    const attempt = await attemptOwned(qualification[1], pilotId, projectId);
    if (!attempt) return true;
    const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
    const access = await resolveStudioRestitutionAccess({ pilotId, projectId, attemptId: qualification[1] });
    return !(access.sdkAuthorized || access.contentAuthorized);
  }
  const inventory = /^realization-inventory:(efx_[A-Za-z0-9-]+)$/.exec(trimmed);
  if (inventory?.[1]) return !(await attemptOwned(inventory[1], pilotId, projectId));
  const attemptId = consultedAttemptId(trimmed);
  if (attemptId) {
    return linkedAttemptRestricted(trimmed, attemptId, pilotId, projectId, targetAttemptId, walk);
  }
  const git = /^git-(?:file|pdf|pr|pr-files|commit|repo):([^:@]+)/.exec(trimmed);
  if (git?.[1]) {
    const { gitRepositoryReadAuthorized } = await import("@/domains/integrations/resource-service");
    return !(await gitRepositoryReadAuthorized({ pilotId, projectId, repositoryId: git[1] }));
  }
  const document = /^document:([^/]+)/.exec(trimmed);
  if (document?.[1]) {
    const revision = /\/revision:([^@#]+)/.exec(trimmed);
    return !(await documentSourceAuthorized(pilotId, projectId, document[1], revision?.[1] ?? null));
  }
  const decision = /^(?:decision:)?(dec_[A-Za-z0-9-]+)$/.exec(trimmed);
  if (decision?.[1] && (trimmed.startsWith("decision:") || trimmed.startsWith("dec_"))) {
    return decisionSourceRestricted(decision[1], versionOrSha, pilotId, projectId);
  }
  const trajectory = /^trajectory:([^@]+)@(\d+)$/.exec(trimmed);
  if (trajectory?.[1] && trajectory[2]) {
    return trajectorySourceRestricted(trajectory[1], Number(trajectory[2]), pilotId, projectId);
  }
  const workspace = /^workspace-file:(efx_[A-Za-z0-9-]+):(.+)$/.exec(trimmed);
  if (workspace?.[1] && workspace[2]) {
    return workspaceFileRestricted(workspace[1], workspace[2], versionOrSha, pilotId, projectId);
  }
  const contract = /^(?:contract|technical-contract):([^@]+)(?:@(\d+))?$/.exec(trimmed);
  if (contract?.[1]) {
    const version = contract[2] ? Number(contract[2]) : null;
    return contractRefRestricted(contract[1], version, versionOrSha, pilotId, projectId);
  }
  const subject = /^subject:(subj_[A-Za-z0-9-]+)$/.exec(trimmed);
  if (subject?.[1]) return d4SubjectRestricted(subject[1], pilotId, projectId);
  const acquis = /^acquis:(acq_[A-Za-z0-9-]+)$/.exec(trimmed);
  if (acquis?.[1]) return d4AcquisRestricted(acquis[1], pilotId, projectId);
  const openPoint = /^open_point:(opn_[A-Za-z0-9-]+)$/.exec(trimmed);
  if (openPoint?.[1]) return d4OpenPointRestricted(openPoint[1], pilotId, projectId);
  const imported = /^imported_source:([^:@]+)$/.exec(trimmed);
  if (imported?.[1]) return importedSourceRestricted(imported[1], versionOrSha, pilotId, projectId);
  return true;
}

const SOURCE_CHECK_CONCURRENCY = 8;

async function consultedSourcesRestricted(
  bilan: RealizationBilan,
  pilotId: string,
  projectId: string,
  targetAttemptId: string,
  walk: SourceWalk,
  alreadyClaimed: boolean,
): Promise<boolean> {
  if (bilan.consulted == null) return false;
  if (!alreadyClaimed) {
    if (walk.walkedBilans.has(targetAttemptId)) return false;
    walk.walkedBilans.add(targetAttemptId);
  }
  const sources = bilan.consulted.filter(
    (source) => source.coverage === "CONSULTED" || source.coverage === "PARTIAL",
  );
  if (sources.length === 0) return false;
  const verdicts = new Array<boolean>(sources.length);
  let cursor = 0;
  const workers = Array.from(
    { length: Math.min(SOURCE_CHECK_CONCURRENCY, sources.length) },
    async () => {
      while (cursor < sources.length) {
        const index = cursor;
        cursor += 1;
        const source = sources[index]!;
        verdicts[index] = await sourceRefRestricted(
          source.ref,
          pilotId,
          projectId,
          targetAttemptId,
          walk,
          source.versionOrSha,
        );
      }
    },
  );
  await Promise.all(workers);
  return verdicts.some(Boolean);
}

async function derivedSourcesRestricted(
  bilan: RealizationBilan,
  pilotId: string,
  projectId: string,
  targetAttemptId: string,
  visited: Set<string> = new Set(),
): Promise<boolean> {
  const walk: SourceWalk = { walkedBilans: visited, pieceChecks: new Map() };
  return consultedSourcesRestricted(bilan, pilotId, projectId, targetAttemptId, walk, false);
}

export function heldSdkContentFingerprint(live: Record<string, unknown> | null | undefined): string | null {
  const report = live?.sdkOriginalReport as { contentFingerprint?: string | null } | null | undefined;
  const triple = live?.tripleRestitution as { sdk?: { contentFingerprint?: string | null } | null } | null | undefined;
  const stored = report?.contentFingerprint?.trim() ?? "";
  const held = triple?.sdk?.contentFingerprint?.trim() ?? "";
  if (stored && held && stored.toLowerCase() !== held.toLowerCase()) return null;
  const chosen = stored || held;
  return /^[0-9a-f]{64}$/i.test(chosen) ? chosen.toLowerCase() : null;
}

export function heldHandoffContentFingerprint(markdown: string | null | undefined): string | null {
  if (markdown == null) return null;
  return createHash("sha256").update(markdown, "utf8").digest("hex");
}

export function handoffPieceConsulted(
  bilan: RealizationBilan | null,
  attemptId: string,
  handoffId?: string | null,
  contentFingerprint?: string | null,
): boolean {
  return matchPieceConsultation({
    kind: "handoff",
    attemptId,
    handoffId,
    contentFingerprint,
  }, bilan?.consulted ?? []).matched;
}

export function fingerprintBilanAdmission(input: {
  attemptId: string;
  operation: BilanWrite["operation"];
  write: BilanWrite;
}): string {
  return createHash("sha256").update(JSON.stringify({
    attemptId: input.attemptId,
    operation: input.operation,
    write: input.write,
  }), "utf8").digest("hex");
}

export async function writeRealizationBilan(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
  write: BilanWrite;
  turnFence: TurnOwnershipFence;
  operationAnchor?: string | null;
  consulted?: RealizationBilan["consulted"];
}) {
  return db.transaction(async (tx) => {
    const owned = await assertTurnFenceInTx(tx, input.turnFence);
    if (!owned) return { result: "not_written" as const, reason: "OWNERSHIP_LOST" };
    const command = (
      await tx
        .select({
          id: conversationTurnCommands.id,
          resultJson: conversationTurnCommands.resultJson,
          conversationId: conversationTurnCommands.conversationId,
          ownerPilotId: conversationTurnCommands.ownerPilotId,
        })
        .from(conversationTurnCommands)
        .where(eq(conversationTurnCommands.id, input.turnFence.commandId))
        .limit(1)
    )[0];
    const stored = command ? readCanonicalBilanAdmission(command.resultJson) : null;
    const conversation = command
      ? (
          await tx
            .select({ ownerPilotId: conversations.ownerPilotId, projectId: conversations.projectId })
            .from(conversations)
            .where(eq(conversations.id, command.conversationId))
            .limit(1)
        )[0]
      : null;
    if (!stored || stored.commandId !== input.turnFence.commandId) {
      return { result: "refused" as const, reason: "ADMISSION_ABSENT" };
    }
    if (
      !conversation ||
      conversation.ownerPilotId !== input.pilotId ||
      command?.ownerPilotId !== input.pilotId ||
      conversation.projectId !== input.projectId
    ) {
      return { result: "refused" as const, reason: "ADMISSION_SCOPE" };
    }
    const storedFingerprint = fingerprintBilanAdmission({
      attemptId: stored.attemptId,
      operation: stored.operation,
      write: stored.write as BilanWrite,
    });
    const callerFingerprint = fingerprintBilanAdmission({
      attemptId: input.attemptId,
      operation: input.write.operation,
      write: input.write,
    });
    if (
      stored.attemptId !== input.attemptId ||
      stored.operation !== input.write.operation ||
      stored.fingerprint !== storedFingerprint ||
      stored.fingerprint !== callerFingerprint
    ) {
      return { result: "refused" as const, reason: "ADMISSION_DIVERGED" };
    }
    const attempt = (
      await tx
        .select()
        .from(effectAttempts)
        .where(and(
          eq(effectAttempts.id, input.attemptId),
          eq(effectAttempts.projectId, input.projectId),
          eq(effectAttempts.pilotId, input.pilotId),
        ))
        .limit(1)
    )[0];
    if (!attempt) return { result: "refused" as const, reason: "ATTEMPT_NOT_IN_PROJECT" };
    if (attempt.kind !== "CURSOR_EXECUTION" || !REALIZATION_STATUSES.has(attempt.status)) {
      return { result: "refused" as const, reason: "NOT_A_REALIZATION" };
    }
    const contract = planContract(attempt.planJson);
    if (!contract.contractId || contract.contractVersion == null || !contract.contractFingerprint) {
      return { result: "refused" as const, reason: "CONTRACT_NOT_ESTABLISHED" };
    }
    const contractRow = (
      await tx
        .select({
          id: technicalContracts.id,
          version: technicalContracts.version,
          fingerprint: technicalContracts.fingerprint,
        })
        .from(technicalContracts)
        .where(and(
          eq(technicalContracts.id, contract.contractId),
          eq(technicalContracts.projectId, input.projectId),
          eq(technicalContracts.pilotId, input.pilotId),
        ))
        .limit(1)
    )[0];
    if (!contractRow) return { result: "refused" as const, reason: "CONTRACT_NOT_ESTABLISHED" };
    if (contractRow.version !== contract.contractVersion || contractRow.fingerprint !== contract.contractFingerprint) {
      return { result: "refused" as const, reason: "CONTRACT_NOT_CORRELATED" };
    }
    const anchor = await resolveOperationAnchor(tx, input);
    if (!anchor.ok) return { result: "refused" as const, reason: anchor.reason };
    const locked = (
      await tx.execute(sql`select id from realization_qualifications where attempt_id = ${input.attemptId} for update`)
    );
    void locked;
    const row = (
      await tx
        .select()
        .from(realizationQualifications)
        .where(eq(realizationQualifications.attemptId, input.attemptId))
        .limit(1)
    )[0];
    const now = new Date().toISOString();
    const current = row ? parseBilan(row.noraAnalysisMarkdown) : null;

    if (input.write.operation === "create") {
      const fingerprint = bilanFingerprint(input.write);
      if (current && current.contentFingerprint === fingerprint) {
        return { result: "already_recorded" as const, bilan: current };
      }
      if (current) return { result: "conflict" as const, reason: "BILAN_ALREADY_PRESENT" };
      const bilan: RealizationBilan = {
        kind: "nora-realization-bilan",
        attemptId: input.attemptId,
        contractId: contractRow.id,
        contractVersion: contractRow.version,
        contractFingerprint: contractRow.fingerprint,
        synthesis: input.write.synthesis,
        analysis: input.write.analysis,
        gaps: input.write.gaps,
        impact: input.write.impact,
        recommendation: input.write.recommendation,
        complements: [],
        rectifications: [],
        references: input.write.references ?? null,
        contentFingerprint: fingerprint,
        stateFingerprint: "",
        productionCommandId: input.turnFence.commandId,
        sourceMessageId: anchor.sourceMessageId,
        producedAt: now,
        consulted: appendConsulted(null, input.consulted ?? null, input.turnFence.commandId),
      };
      bilan.stateFingerprint = bilanStateFingerprint(bilan);
      const encoded = encodeBilan(bilan);
      if (!row) {
        const id = newId("rqual");
        const inserted = await tx.insert(realizationQualifications).values({
          id,
          attemptId: input.attemptId,
          projectId: input.projectId,
          pilotId: input.pilotId,
          status: "RECORDED",
          verdict: "INDETERMINATE",
          noraAnalysisMarkdown: encoded,
          noraAnalysisAt: new Date(),
          limitsJson: JSON.stringify([BILAN_MARKER, STUDIO_JUDGMENT_ABSENT, "EXPLICIT_ANALYSIS_HOLDER_NO_BUSINESS_VERDICT"]),
          historyJson: "[]",
          rubricsJson: "{}",
        }).onConflictDoNothing({ target: realizationQualifications.attemptId }).returning({ id: realizationQualifications.id });
        if (inserted.length === 0) {
          const raced = (await tx.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, input.attemptId)).limit(1))[0];
          const racedBilan = raced ? parseBilan(raced.noraAnalysisMarkdown) : null;
          if (racedBilan?.contentFingerprint === fingerprint) return { result: "already_recorded" as const, bilan: racedBilan };
          return { result: "conflict" as const, reason: "BILAN_ALREADY_PRESENT" };
        }
        return { result: "created" as const, bilan };
      }
      const history = snapshotHistory(row);
      const limits = mergeMarker(row.limitsJson);
      await tx.update(realizationQualifications).set({
        noraAnalysisMarkdown: encoded,
        noraAnalysisAt: new Date(),
        limitsJson: JSON.stringify(limits),
        historyJson: JSON.stringify(history),
        updatedAt: new Date(),
      }).where(eq(realizationQualifications.id, row.id));
      return { result: "created" as const, bilan };
    }

    if (!current) return { result: "refused" as const, reason: "BILAN_ABSENT" };

    if (input.write.operation === "complement") {
      const id = createHash("sha256")
        .update(`${input.attemptId}|${anchor.anchor}|${input.write.title}|${input.write.content}`, "utf8")
        .digest("hex")
        .slice(0, 24);
      if (current.complements.some((item) => item.id === id)) {
        return { result: "already_recorded" as const, bilan: current };
      }
      const next: RealizationBilan = {
        ...current,
        consulted: appendConsulted(current.consulted, input.consulted ?? null, anchor.anchor),
        complements: [...current.complements, {
          id,
          at: now,
          title: input.write.title,
          content: input.write.content,
          sourceMessageId: anchor.sourceMessageId,
          operationAnchor: anchor.anchor,
        }],
      };
      next.stateFingerprint = bilanStateFingerprint(next);
      await tx.update(realizationQualifications).set({
        noraAnalysisMarkdown: encodeBilan(next),
        noraAnalysisAt: new Date(),
        updatedAt: new Date(),
      }).where(eq(realizationQualifications.id, row!.id));
      return { result: "complemented" as const, bilan: next };
    }

    const fingerprint = bilanFingerprint(input.write);
    const rectifyAnchor = rectifyOperationAnchor(input.turnFence.commandId, input.write);
    const referencesChanged = input.write.references !== undefined
      && JSON.stringify(input.write.references) !== JSON.stringify(current.references ?? null);
    if (current.rectifications.some((item) => item.operationAnchor === rectifyAnchor)) {
      return { result: "already_recorded" as const, bilan: current };
    }
    if (!input.write.expectedStateFingerprint || input.write.expectedStateFingerprint !== current.stateFingerprint) {
      return { result: "conflict" as const, reason: "STATE_DIVERGED" };
    }
    if (fingerprint === current.contentFingerprint && !referencesChanged) {
      return { result: "already_recorded" as const, bilan: current };
    }
    const next: RealizationBilan = {
      ...current,
      consulted: appendConsulted(current.consulted, input.consulted ?? null, rectifyAnchor),
      synthesis: input.write.synthesis,
      analysis: input.write.analysis,
      gaps: input.write.gaps,
      impact: input.write.impact,
      recommendation: input.write.recommendation,
      contentFingerprint: fingerprint,
      references: input.write.references === undefined ? current.references : input.write.references,
      rectifications: [...current.rectifications, {
        at: now,
        sourceMessageId: anchor.sourceMessageId,
        operationAnchor: rectifyAnchor,
        previousStateFingerprint: current.stateFingerprint,
        previousFingerprint: current.contentFingerprint,
        previous: {
          synthesis: current.synthesis,
          analysis: current.analysis,
          gaps: current.gaps,
          impact: current.impact,
          recommendation: current.recommendation,
          references: current.references,
        },
      }],
    };
    next.stateFingerprint = bilanStateFingerprint(next);
    await tx.update(realizationQualifications).set({
      noraAnalysisMarkdown: encodeBilan(next),
      noraAnalysisAt: new Date(),
      updatedAt: new Date(),
    }).where(eq(realizationQualifications.id, row!.id));
    return { result: "rectified" as const, bilan: next };
  });
}

/** Owner read. The caller names the pilot, the project and the attempt. Studio resolves the dossier. */
export async function consultRealizationBilan(input: { pilotId: string; projectId: string; attemptId: string }) {
  const read = await readRealizationBilan(input);
  const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
  const { assessRealizationDossier } = await import("@/domains/execution/realization-dossier");
  const access = await resolveStudioRestitutionAccess(input);
  const attempt = (
    await db
      .select({ status: effectAttempts.status, planJson: effectAttempts.planJson, resultJson: effectAttempts.resultJson })
      .from(effectAttempts)
      .where(and(
        eq(effectAttempts.id, input.attemptId),
        eq(effectAttempts.projectId, input.projectId),
        eq(effectAttempts.pilotId, input.pilotId),
      ))
      .limit(1)
  )[0];
  let live: Record<string, unknown> = {};
  let plan: { contractId?: string; contractVersion?: number; contractFingerprint?: string } = {};
  try {
    live = JSON.parse(attempt?.resultJson || "{}") as Record<string, unknown>;
    plan = JSON.parse(attempt?.planJson || "{}") as typeof plan;
  } catch {
    live = {};
  }
  const manifest = access.contentAuthorized ? access.handoff?.manifest ?? null : null;
  const knownManifest = manifest != null;
  const dossier = attempt
    ? assessRealizationDossier({
        attemptId: input.attemptId,
        status: attempt.status,
        contractId: plan.contractId ?? null,
        contractVersion: plan.contractVersion ?? null,
        contractFingerprint: plan.contractFingerprint ?? null,
        qualificationPresent: Boolean(read.found && read.studioVerdict),
        noraAnalysisPresent: read.found,
        handoffIntegrityHash: access.handoff?.integrityHash ?? null,
        contentAuthorized: access.contentAuthorized,
        manifest: knownManifest ? manifest : null,
        live: live as never,
      })
    : null;
  const contractRow = plan.contractId
    ? (
        await db
          .select({
            title: technicalContracts.title,
            contractKey: technicalContracts.contractKey,
            version: technicalContracts.version,
            interventionId: technicalContracts.interventionId,
          })
          .from(technicalContracts)
          .where(and(
            eq(technicalContracts.id, plan.contractId),
            eq(technicalContracts.projectId, input.projectId),
            eq(technicalContracts.pilotId, input.pilotId),
          ))
          .limit(1)
      )[0]
    : null;
  const intervention = contractRow?.interventionId
    ? (
        await db
          .select({ title: realizationInterventions.title })
          .from(realizationInterventions)
          .where(eq(realizationInterventions.id, contractRow.interventionId))
          .limit(1)
      )[0]
    : null;
  const restricted = Boolean(read.found && read.restricted);
  const bilan = read.found && !restricted && "bilan" in read ? read.bilan : null;
  const surfaces = bilan
    ? projectBilanSurfaces({
        bilan,
        dossierFacts: dossier ? dossier.facts : null,
      })
    : null;
  const handoffContentFingerprint = access.contentAuthorized
    ? heldHandoffContentFingerprint(access.handoff?.reportMarkdown)
    : null;
  return {
    found: read.found,
    restricted,
    reason: "reason" in read ? read.reason ?? null : null,
    studioVerdict: read.found ? read.studioVerdict : null,
    identity: {
      attemptId: input.attemptId,
      interventionTitle: intervention?.title ?? null,
      contractTitle: contractRow?.title ?? null,
      contractKey: contractRow?.contractKey ?? null,
      contractId: plan.contractId ?? null,
      contractVersion: contractRow?.version ?? plan.contractVersion ?? null,
      contractFingerprint: plan.contractFingerprint ?? null,
      sdkContentFingerprint: access.sdkAuthorized ? heldSdkContentFingerprint(live) : null,
      status: attempt?.status ?? null,
      workSha: dossier?.workSha ?? null,
      repository: (() => {
        try {
          const parsed = JSON.parse(attempt?.planJson || "{}") as { gitScope?: { repositoryFullName?: string } };
          return parsed.gitScope?.repositoryFullName ?? null;
        } catch {
          return null;
        }
      })(),
      bilanFingerprint: bilan?.contentFingerprint ?? (read.found ? read.contentFingerprint : null),
    },
    analysis: surfaces?.analysis ?? null,
    deliverables: dossier
      ? {
          filesCreated: dossier.filesCreated,
          filesModified: dossier.filesModified,
          filesDeleted: dossier.filesDeleted,
          filesMoved: dossier.filesMoved,
          filesObserved: dossier.filesObserved,
          testsDeclared: dossier.testsDeclared,
          testsCaptured: dossier.testsCaptured,
          facts: dossier.facts,
        }
      : { filesCreated: { state: "unknown" as const, items: [] }, filesModified: { state: "unknown" as const, items: [] }, filesDeleted: { state: "unknown" as const, items: [] }, filesMoved: { state: "unknown" as const, items: [] }, filesObserved: { state: "unknown" as const, items: [] }, testsDeclared: { state: "unknown" as const, items: [] }, testsCaptured: { state: "unknown" as const, items: [] }, facts: [] },
    sources: {
      sdkAvailable: access.sdkAuthorized,
      handoffStatus: access.handoff?.status ?? null,
      handoffId: access.handoff?.id ?? null,
      handoffContentFingerprint,
      handoffDetained: Boolean(access.handoff),
      handoffConsulted: handoffPieceConsulted(
        bilan ?? null,
        input.attemptId,
        access.handoff?.id ?? null,
        handoffContentFingerprint,
      ),
      consulted: restricted ? null : bilan?.consulted ?? null,
      declaredByNora: bilan?.references ?? null,
      provenanceLimit: bilan && bilan.consulted == null ? "CONSULTED_SOURCES_NOT_RECORDED" : null,
    },
  };
}

export function projectBilanSurfaces(input: {
  bilan: RealizationBilan;
  dossierFacts?: Array<{ reference: string; source: string; observation: string; proofLevel: string; limit: string | null }> | null;
  consultedSources?: Array<{ ref: string; coverage: string; versionOrSha?: string | null; kind?: string | null }> | null;
}) {
  const factsKnown = input.dossierFacts != null;
  const sourcesKnown = input.consultedSources != null;
  const visibleCoverages = new Set(["CONSULTED", "PARTIAL", "DENIED", "NOT_FOUND", "DISCOVERED", "STALE"]);
  const consulted = (input.consultedSources ?? []).filter((item) => visibleCoverages.has(item.coverage));
  return {
    analysis: {
      synthesis: input.bilan.synthesis,
      analysis: input.bilan.analysis,
      gaps: input.bilan.gaps,
      impact: input.bilan.impact,
      recommendation: input.bilan.recommendation,
      complements: input.bilan.complements,
      rectificationCount: input.bilan.rectifications.length,
    },
    deliverables: {
      state: factsKnown ? (input.dossierFacts!.length > 0 ? "listed" as const : "empty" as const) : "unknown" as const,
      facts: input.dossierFacts ?? [],
    },
    sources: {
      consulted: {
        state: sourcesKnown
          ? (consulted.length > 0 ? "listed" as const : "empty" as const)
          : input.bilan.consulted == null
            ? "unknown" as const
            : input.bilan.consulted.length > 0
              ? "listed" as const
              : "empty" as const,
        items: sourcesKnown ? consulted : (input.bilan.consulted ?? []),
      },
      declaredByNora: input.bilan.references,
    },
  };
}

function snapshotHistory(row: {
  historyJson: string;
  noraAnalysisMarkdown: string | null;
  verdict: string;
  status: string;
  rubricsJson: string;
  limitsJson: string;
}): unknown[] {
  let history: unknown[] = [];
  try {
    const parsed = JSON.parse(row.historyJson || "[]") as unknown;
    history = Array.isArray(parsed) ? parsed : [];
  } catch {
    history = [];
  }
  if (row.noraAnalysisMarkdown && !row.noraAnalysisMarkdown.startsWith(BILAN_PREFIX)) {
    history.push({
      at: new Date().toISOString(),
      verdict: row.verdict,
      status: row.status,
      rubricsJson: row.rubricsJson,
      limitsJson: row.limitsJson,
      preservedMarkdown: row.noraAnalysisMarkdown,
    });
  }
  return history;
}

async function resolveOperationAnchor(
  tx: { select: typeof db.select },
  input: {
    pilotId: string;
    write: BilanWrite;
    turnFence: TurnOwnershipFence;
    operationAnchor?: string | null;
  },
): Promise<{ ok: true; anchor: string; sourceMessageId: string | null } | { ok: false; reason: string }> {
  const command = (
    await tx
      .select({ conversationId: conversationTurnCommands.conversationId })
      .from(conversationTurnCommands)
      .where(eq(conversationTurnCommands.id, input.turnFence.commandId))
      .limit(1)
  )[0];
  if (!command) return { ok: false, reason: "TURN_NOT_FOUND" };
  const requested = input.write.operation === "create" ? null : input.write.sourceMessageId ?? null;
  if (requested) {
    const message = (
      await tx
        .select({ id: messages.id, conversationId: messages.conversationId })
        .from(messages)
        .where(eq(messages.id, requested))
        .limit(1)
    )[0];
    const conversation = message
      ? (
          await tx
            .select({ ownerPilotId: conversations.ownerPilotId })
            .from(conversations)
            .where(eq(conversations.id, message.conversationId))
            .limit(1)
        )[0]
      : null;
    if (!message || message.conversationId !== command.conversationId || conversation?.ownerPilotId !== input.pilotId) {
      return { ok: false, reason: "SOURCE_MESSAGE_NOT_OWNED" };
    }
    return { ok: true, anchor: input.operationAnchor?.trim() || message.id, sourceMessageId: message.id };
  }
  const anchor = input.operationAnchor?.trim() || input.turnFence.commandId;
  return { ok: true, anchor, sourceMessageId: null };
}

function mergeMarker(limitsJson: string): string[] {
  let limits: string[] = [];
  try {
    const parsed = JSON.parse(limitsJson || "[]") as unknown;
    limits = Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    limits = [];
  }
  if (!limits.includes(BILAN_MARKER)) limits.push(BILAN_MARKER);
  return limits;
}

/**
 * Owner title of the contract attached to one attempt.
 * A missing, foreign or blank title stays absent. The project name is not a substitute.
 */
export async function readAttemptBusinessTitle(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}): Promise<string | null> {
  const titles = await readAttemptBusinessTitles({
    pilotId: input.pilotId,
    projectId: input.projectId,
    attemptIds: [input.attemptId],
  });
  return titles.get(input.attemptId) ?? null;
}

export async function readAttemptBusinessTitles(input: {
  pilotId: string;
  projectId: string;
  attemptIds: string[];
}): Promise<Map<string, string>> {
  const found = new Map<string, string>();
  const ids = [...new Set(input.attemptIds.map((id) => id.trim()).filter(Boolean))];
  if (ids.length === 0) return found;
  const attempts = await db
    .select({
      id: effectAttempts.id,
      planJson: effectAttempts.planJson,
    })
    .from(effectAttempts)
    .where(
      and(
        eq(effectAttempts.pilotId, input.pilotId),
        eq(effectAttempts.projectId, input.projectId),
        inArray(effectAttempts.id, ids),
      ),
    );
  const contractByAttempt = new Map<string, string>();
  for (const attempt of attempts) {
    try {
      const plan = JSON.parse(attempt.planJson || "{}") as { contractId?: string };
      if (plan.contractId?.trim()) contractByAttempt.set(attempt.id, plan.contractId.trim());
    } catch {
      /* an unreadable plan has no attested title */
    }
  }
  const contractIds = [...new Set(contractByAttempt.values())];
  if (contractIds.length === 0) return found;
  const contracts = await db
    .select({
      id: technicalContracts.id,
      title: technicalContracts.title,
    })
    .from(technicalContracts)
    .where(
      and(
        eq(technicalContracts.pilotId, input.pilotId),
        eq(technicalContracts.projectId, input.projectId),
        inArray(technicalContracts.id, contractIds),
      ),
    );
  const titleByContract = new Map(
    contracts
      .map((row) => [row.id, row.title.replace(/\s+/g, " ").trim()] as const)
      .filter(([, title]) => title.length > 0),
  );
  for (const [attemptId, contractId] of contractByAttempt) {
    const title = titleByContract.get(contractId);
    if (title) found.set(attemptId, title);
  }
  return found;
}

/** Observability only. A title lookup failure must not fail the owner read. */
export async function observeAttemptBusinessTitle(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}): Promise<string | null> {
  try {
    return await readAttemptBusinessTitle(input);
  } catch {
    return null;
  }
}

export async function observeAttemptBusinessTitles(input: {
  pilotId: string;
  projectId: string;
  attemptIds: string[];
}): Promise<Map<string, string>> {
  try {
    return await readAttemptBusinessTitles(input);
  } catch {
    return new Map();
  }
}
