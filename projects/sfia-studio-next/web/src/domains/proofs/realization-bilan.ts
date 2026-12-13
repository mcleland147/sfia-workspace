/**
 * Canonical Nora bilan for one realization attempt.
 * Stored in the existing D8 row. The technical verdict column is not a Studio judgment.
 */

import { createHash } from "node:crypto";
import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, realizationQualifications } from "@/db/schema";
import { newId } from "@/lib/ids";

export const BILAN_MARKER = "BILAN_CANONICAL_NO_STUDIO_VERDICT";
export const BILAN_PREFIX = "nora-realization-bilan/v1\n";

export type BilanComplement = {
  id: string;
  at: string;
  title: string;
  content: string;
  sourceMessageId: string | null;
};

export type BilanRectification = {
  at: string;
  sourceMessageId: string | null;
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
    return {
      ...parsed,
      complements: Array.isArray(parsed.complements) ? parsed.complements : [],
      rectifications: Array.isArray(parsed.rectifications) ? parsed.rectifications : [],
      references: Array.isArray(parsed.references) ? parsed.references : null,
    };
  } catch {
    return null;
  }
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
  const bilan = parseBilan(row.noraAnalysisMarkdown);
  if (!bilan) return { found: false as const, reason: "BILAN_ABSENT", qualificationId: row.id };
  const technicalHolder = limitsCarryBilan(row.limitsJson) && row.verdict === "INDETERMINATE";
  return {
    found: true as const,
    qualificationId: row.id,
    bilan,
    studioVerdict: technicalHolder ? null : row.verdict,
  };
}

export async function writeRealizationBilan(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
  write: BilanWrite;
}) {
  return db.transaction(async (tx) => {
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
    const contract = planContract(attempt.planJson);
    const now = new Date().toISOString();
    const current = row ? parseBilan(row.noraAnalysisMarkdown) : null;

    if (input.write.operation === "create") {
      const fingerprint = bilanFingerprint(input.write);
      if (current && current.contentFingerprint === fingerprint) {
        return { result: "already_recorded" as const, bilan: current };
      }
      if (current) return { result: "conflict" as const, reason: "BILAN_ALREADY_PRESENT", bilan: current };
      const bilan: RealizationBilan = {
        kind: "nora-realization-bilan",
        attemptId: input.attemptId,
        ...contract,
        synthesis: input.write.synthesis,
        analysis: input.write.analysis,
        gaps: input.write.gaps,
        impact: input.write.impact,
        recommendation: input.write.recommendation,
        complements: [],
        rectifications: [],
        references: input.write.references ?? null,
        contentFingerprint: fingerprint,
      };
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
          limitsJson: JSON.stringify([BILAN_MARKER, "EXPLICIT_ANALYSIS_HOLDER_NO_BUSINESS_VERDICT"]),
          historyJson: "[]",
          rubricsJson: "{}",
        }).onConflictDoNothing({ target: realizationQualifications.attemptId }).returning({ id: realizationQualifications.id });
        if (inserted.length === 0) {
          const raced = (await tx.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, input.attemptId)).limit(1))[0];
          const racedBilan = raced ? parseBilan(raced.noraAnalysisMarkdown) : null;
          if (racedBilan?.contentFingerprint === fingerprint) return { result: "already_recorded" as const, bilan: racedBilan };
          if (racedBilan) return { result: "conflict" as const, reason: "BILAN_ALREADY_PRESENT", bilan: racedBilan };
          return { result: "conflict" as const, reason: "BILAN_ALREADY_PRESENT" };
        }
        return { result: "created" as const, bilan };
      }
      const history = snapshotHistory(row.historyJson, row.noraAnalysisMarkdown);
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
      const id = createHash("sha256").update(`${current.contentFingerprint}:${input.write.title}:${input.write.content}`, "utf8").digest("hex").slice(0, 24);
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
          sourceMessageId: input.write.sourceMessageId ?? null,
        }],
      };
      await tx.update(realizationQualifications).set({
        noraAnalysisMarkdown: encodeBilan(next),
        noraAnalysisAt: new Date(),
        updatedAt: new Date(),
      }).where(eq(realizationQualifications.id, row!.id));
      return { result: "complemented" as const, bilan: next };
    }

    const fingerprint = bilanFingerprint(input.write);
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
        sourceMessageId: input.write.sourceMessageId ?? null,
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
    await tx.update(realizationQualifications).set({
      noraAnalysisMarkdown: encodeBilan(next),
      noraAnalysisAt: new Date(),
      updatedAt: new Date(),
    }).where(eq(realizationQualifications.id, row!.id));
    return { result: "rectified" as const, bilan: next };
  });
}

export function projectBilanSurfaces(bilan: RealizationBilan) {
  return {
    analysis: {
      synthesis: bilan.synthesis,
      analysis: bilan.analysis,
      gaps: bilan.gaps,
      impact: bilan.impact,
      recommendation: bilan.recommendation,
      complements: bilan.complements,
      rectificationCount: bilan.rectifications.length,
    },
    deliverables: {
      facts: bilan.complements.map((item) => ({
        at: item.at,
        title: item.title,
        content: item.content,
        origin: "nora_consultation" as const,
      })),
    },
    sources: {
      established: bilan.references !== null,
      references: bilan.references ?? [],
    },
  };
}

function snapshotHistory(historyJson: string, previousMarkdown: string | null): unknown[] {
  let history: unknown[] = [];
  try {
    const parsed = JSON.parse(historyJson || "[]") as unknown;
    history = Array.isArray(parsed) ? parsed : [];
  } catch {
    history = [];
  }
  if (previousMarkdown && !previousMarkdown.startsWith(BILAN_PREFIX)) {
    history.push({ at: new Date().toISOString(), preservedMarkdown: previousMarkdown });
  }
  return history;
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
