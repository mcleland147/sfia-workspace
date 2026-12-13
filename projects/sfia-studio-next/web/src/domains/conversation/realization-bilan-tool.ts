/**
 * Typed capture of a Nora realization bilan.
 * The call records arguments. Studio writes the canonical bilan after it still owns the turn.
 */

import { z } from "zod";
import { tool } from "@openai/agents";
import { readRealizationBilan, type BilanOrigin, type BilanWrite } from "@/domains/proofs/realization-bilan";

const ORIGINS = [
  "cursor_declaration",
  "studio_observation",
  "nora_consultation",
  "executed_check",
  "held_proof",
  "not_established",
  "not_applicable",
] as const satisfies readonly BilanOrigin[];
import { chargeReturnedPayload, type ConsultationBudget } from "./consultation-budget";

export type RealizationBilanJournal = {
  submissions: Array<BilanWrite & { attemptId: string; result?: string }>;
};

export function latestRealizationBilan(
  journal: RealizationBilanJournal | null | undefined,
): RealizationBilanJournal["submissions"][number] | null {
  if (!journal?.submissions.length) return null;
  return journal.submissions[journal.submissions.length - 1] ?? null;
}

export function buildRealizationBilanTool(input: { pilotId: string; projectId: string; journal: RealizationBilanJournal }) {
  return tool({
    name: "submit_realization_bilan",
    description:
      "Capture the canonical bilan of one realization attempt. Five free texts: synthesis, analysis, gaps, impact, recommendation. operation=create captures the first bilan. operation=complement captures a dated note without changing the recommendation. operation=rectify captures a replacement of the current appreciation. This call does not write. Studio records it after it still owns the turn. Do not tell the pilot that the bilan is already available. Do not use this tool for a contract, a human decision, or a Cursor dispatch. A consultation does not call it.",
    parameters: z.object({
      attemptId: z.string().min(3).max(200),
      operation: z.enum(["create", "complement", "rectify"]),
      synthesis: z.string().max(20_000).optional(),
      analysis: z.string().max(80_000).optional(),
      gaps: z.string().max(20_000).optional(),
      impact: z.string().max(20_000).optional(),
      recommendation: z.string().max(20_000).optional(),
      complementTitle: z.string().max(200).optional(),
      complementContent: z.string().max(20_000).optional(),
      sourceMessageId: z.string().max(200).optional(),
      references: z.array(z.object({
        label: z.string().min(1).max(300),
        origin: z.enum(ORIGINS),
        note: z.string().max(1_000).optional(),
      })).max(40).optional(),
    }),
    execute: async (args) => {
      const write = toWrite(args);
      if (!write) return { result: "refused", recorded: false, reason: "BILAN_CONTENT_REQUIRED" };
      input.journal.submissions.push({ ...write, attemptId: args.attemptId });
      return {
        result: "captured",
        recorded: false,
        attemptId: args.attemptId,
        note: "Arguments captured. No bilan was written by this call. Studio records it after it still owns the turn.",
      };
    },
  });
}

export function buildRealizationBilanReadTool(input: { pilotId: string; projectId: string; budget?: ConsultationBudget }) {
  return tool({
    name: "read_realization_bilan",
    description:
      "Read the canonical Nora bilan of one attempt, including complements and the rectification trace. Read only. A historical studio qualification is not this bilan. Availability is not conformance.",
    parameters: z.object({
      attemptId: z.string().min(3).max(200),
    }),
    execute: async (args: { attemptId: string }) => {
      const read = await readRealizationBilan({
        pilotId: input.pilotId,
        projectId: input.projectId,
        attemptId: args.attemptId,
      });
      if (!read.found) return chargeReturnedPayload(input.budget, { found: false, reason: read.reason });
      return chargeReturnedPayload(input.budget, {
        found: true,
        attemptId: read.bilan.attemptId,
        contractId: read.bilan.contractId,
        contractVersion: read.bilan.contractVersion,
        contentFingerprint: read.bilan.contentFingerprint,
        synthesis: read.bilan.synthesis,
        analysis: read.bilan.analysis,
        gaps: read.bilan.gaps,
        impact: read.bilan.impact,
        recommendation: read.bilan.recommendation,
        complements: read.bilan.complements,
        rectifications: read.bilan.rectifications.map((item) => ({
          at: item.at,
          previousFingerprint: item.previousFingerprint,
        })),
      });
    },
  });
}

function toWrite(args: {
  operation: "create" | "complement" | "rectify";
  synthesis?: string;
  analysis?: string;
  gaps?: string;
  impact?: string;
  recommendation?: string;
  complementTitle?: string;
  complementContent?: string;
  sourceMessageId?: string;
  references?: Array<{ label: string; origin: BilanOrigin; note?: string }>;
}): BilanWrite | null {
  if (args.operation === "complement") {
    if (!args.complementTitle?.trim() || !args.complementContent?.trim()) return null;
    return {
      operation: "complement",
      title: args.complementTitle.trim(),
      content: args.complementContent.trim(),
      sourceMessageId: args.sourceMessageId ?? null,
    };
  }
  if (!args.synthesis?.trim() || !args.analysis?.trim() || !args.gaps?.trim() || !args.impact?.trim() || !args.recommendation?.trim()) {
    return null;
  }
  return {
    operation: args.operation,
    synthesis: args.synthesis.trim(),
    analysis: args.analysis.trim(),
    gaps: args.gaps.trim(),
    impact: args.impact.trim(),
    recommendation: args.recommendation.trim(),
    ...(args.references
      ? { references: args.references.map((item) => ({ label: item.label, origin: item.origin, note: item.note ?? null })) }
      : {}),
    ...(args.operation === "rectify" ? { sourceMessageId: args.sourceMessageId ?? null } : {}),
  } as BilanWrite;
}
