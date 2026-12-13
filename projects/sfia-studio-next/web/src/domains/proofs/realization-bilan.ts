/**
 * Canonical Nora bilan for one realization attempt.
 * Stored in the existing D8 row. The technical verdict column is not a Studio judgment.
 */

import { createHash } from "node:crypto";
import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db/client";
import {
  conversationTurnCommands,
  conversations,
  effectAttempts,
  messages,
  realizationQualifications,
  technicalContracts,
} from "@/db/schema";
import { newId } from "@/lib/ids";
import { assertTurnFenceInTx, type TurnOwnershipFence } from "@/domains/conversation/turn-command";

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
  consulted: Array<{ ref: string; kind: string; coverage: string; versionOrSha: string | null }> | null;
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

export async function readRealizationBilan(input: { pilotId: string; projectId: string; attemptId: string }) {
  const row = (
    await db
      .select()
      .from(realizationQualifications)
      .where(and(
        eq(realizationQualifications.attemptId, input.attemptId),
        eq(realizationQualifications.projectId, input.projectId),
        eq(realizationQualifications.pilotId, input.pilotId),
      ))
      .limit(1)
  )[0];
  if (!row) return { found: false as const, reason: "BILAN_ABSENT" };
  const view = interpretD8Row(row);
  if (!view.canonicalBilan) return { found: false as const, reason: "BILAN_ABSENT", qualificationId: row.id };
  const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
  const access = await resolveStudioRestitutionAccess(input);
  if (!access.contentAuthorized) {
    return {
      found: true as const,
      restricted: true as const,
      qualificationId: row.id,
      reason: access.reason,
      studioVerdict: view.studioJudgment?.verdict ?? null,
      contentFingerprint: view.canonicalBilan.contentFingerprint,
      stateFingerprint: view.canonicalBilan.stateFingerprint,
    };
  }
  return {
    found: true as const,
    restricted: false as const,
    qualificationId: row.id,
    bilan: view.canonicalBilan,
    studioVerdict: view.studioJudgment?.verdict ?? null,
  };
}

/** Read-only recovery of an admitted operation. A terminal replay must not write. */
export async function recoverPersistedBilan(input: {
  pilotId: string;
  projectId: string;
  admission: BilanAdmission;
}) {
  const read = await readRealizationBilan({
    pilotId: input.pilotId,
    projectId: input.projectId,
    attemptId: input.admission.attemptId,
  });
  if (!read.found) {
    return {
      result: "not_written" as const,
      attemptId: input.admission.attemptId,
      contentFingerprint: null,
      reason: "ADMITTED_NOT_MATERIALIZED",
    };
  }
  if (read.restricted || !("bilan" in read)) {
    return {
      result: "not_written" as const,
      attemptId: input.admission.attemptId,
      contentFingerprint: read.restricted ? read.contentFingerprint : null,
      reason: "CONTENT_RESTRICTED",
    };
  }
  const bilan = read.bilan;
  const write = input.admission.write;
  const recorded =
    write.operation === "create"
      ? bilan.productionCommandId === input.admission.commandId
      : write.operation === "complement"
        ? bilan.complements.some((item) => item.operationAnchor === input.admission.commandId && item.title === write.title && item.content === write.content)
        : bilan.rectifications.some((item) => item.operationAnchor === createHash("sha256").update(`${input.admission.commandId}|${bilanFingerprint(write)}`, "utf8").digest("hex").slice(0, 24));
  if (!recorded) {
    return {
      result: "not_written" as const,
      attemptId: input.admission.attemptId,
      contentFingerprint: null,
      reason: "ADMITTED_NOT_MATERIALIZED",
    };
  }
  return {
    result: "already_recorded" as const,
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
  admission: BilanAdmission;
  turnFence: TurnOwnershipFence;
  operationAnchor?: string | null;
  consulted?: RealizationBilan["consulted"];
}) {
  return db.transaction(async (tx) => {
    const owned = await assertTurnFenceInTx(tx, input.turnFence);
    if (!owned) return { result: "not_written" as const, reason: "OWNERSHIP_LOST" };
    if (
      input.admission.commandId !== input.turnFence.commandId ||
      input.admission.attemptId !== input.attemptId ||
      input.admission.operation !== input.write.operation ||
      input.admission.fingerprint !== fingerprintBilanAdmission({
        attemptId: input.attemptId,
        operation: input.write.operation,
        write: input.write,
      })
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
        consulted: input.consulted ?? null,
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
    const rectifyAnchor = createHash("sha256")
      .update(`${input.turnFence.commandId}|${fingerprint}`, "utf8")
      .digest("hex")
      .slice(0, 24);
    if (current.rectifications.some((item) => item.operationAnchor === rectifyAnchor)) {
      return { result: "already_recorded" as const, bilan: current };
    }
    if (!input.write.expectedStateFingerprint || input.write.expectedStateFingerprint !== current.stateFingerprint) {
      return { result: "conflict" as const, reason: "STATE_DIVERGED" };
    }
    if (fingerprint === current.contentFingerprint) return { result: "already_recorded" as const, bilan: current };
    const next: RealizationBilan = {
      ...current,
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

export function projectBilanSurfaces(input: {
  bilan: RealizationBilan;
  dossierFacts?: Array<{ reference: string; source: string; observation: string; proofLevel: string; limit: string | null }> | null;
  consultedSources?: Array<{ ref: string; coverage: string; versionOrSha?: string | null; kind?: string | null }> | null;
}) {
  const factsKnown = input.dossierFacts != null;
  const sourcesKnown = input.consultedSources != null;
  const consulted = (input.consultedSources ?? []).filter((item) => item.coverage === "CONSULTED" || item.coverage === "PARTIAL");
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
