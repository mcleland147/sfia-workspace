/**
 * Typed capture of a Nora realization bilan.
 * The call records arguments. Studio writes the canonical bilan after it still owns the turn.
 */

import { z } from "zod";
import { tool } from "@openai/agents";
import { defineObservedReadTool } from "./activity-purpose";
import { createHash } from "node:crypto";
import { observeAttemptBusinessTitle, readRealizationBilan, type BilanOrigin, type BilanWrite, type RealizationBilan } from "@/domains/proofs/realization-bilan";
import { chargeReturnedPayload, consumeConsultationCall, settleTextConsultation, type ConsultationBudget } from "./consultation-budget";
import { recordToolSource, type ToolSourceJournal } from "./tool-source-journal";

const ORIGINS = [
  "cursor_declaration",
  "studio_observation",
  "nora_consultation",
  "executed_check",
  "held_proof",
  "not_established",
  "not_applicable",
] as const satisfies readonly BilanOrigin[];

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
      "Capture the canonical bilan of one realization attempt after Nora has conducted the investigation. Five texts. synthesis is a short orientation. analysis is the substantive appreciation: distinguish Cursor declarations, observed facts, partial consultations and verification limits. Write short paragraphs. Use a Markdown heading when a part of the reasoning changes, a list when several findings, gaps or consequences are enumerable, and a table when comparing several items is clearer than prose. Do not add a heading, list or table that does not help. Do not impose a fixed number of sections, bullets or words. A simple realization may stay short. A complex one must not be reduced to a paraphrase of the synthesis. gaps, impact and recommendation stay separate. references may carry declared checks with their origin; a declaration is not a Studio verification. operation=create captures the first bilan. operation=complement adds a dated note. operation=rectify replaces the current appreciation when the Pilot asks to deepen or correct it, with expectedStateFingerprint from read_realization_bilan. Do not call this tool for an ordinary message that does not ask for the bilan. This call does not write. Do not tell the pilot that the bilan is recorded or not recorded. Studio states that durable result once, after it still owns the turn. Do not use this tool for a contract, a human decision, or a Cursor dispatch. A consultation does not call it.",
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
      expectedStateFingerprint: z.string().min(16).max(128).optional(),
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
        note: "Arguments captured. Do not announce recording or failure. Studio states the durable result after it still owns the turn.",
      };
    },
  });
}

export function buildRealizationBilanReadTool(input: {
  pilotId: string;
  projectId: string;
  budget?: ConsultationBudget;
  journal?: ToolSourceJournal | null;
}) {
  return defineObservedReadTool({
    name: "read_realization_bilan",
    description:
      "Read the canonical Nora bilan of one attempt, including complements and the rectification trace. Read only. A historical studio qualification is not this bilan. Availability is not conformance.",
    parameters: z.object({
      attemptId: z.string().min(3).max(200),
      section: z.enum(["index", "synthesis", "analysis", "gaps", "impact", "recommendation", "complements", "rectifications"]).optional(),
      offset: z.number().int().min(0).optional(),
      maxChars: z.number().int().min(1).max(64_000).optional(),
      expectedSha256: z.string().min(16).max(128).optional(),
    }),
    execute: async (args) => readRealizationBilanPage({ ...input, ...args }),
  });
}

export async function readRealizationBilanPage(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
  budget?: ConsultationBudget;
  journal?: ToolSourceJournal | null;
  section?: "index" | "synthesis" | "analysis" | "gaps" | "impact" | "recommendation" | "complements" | "rectifications";
  offset?: number;
  maxChars?: number;
  expectedSha256?: string;
}): Promise<Record<string, unknown>> {
      if (!consumeConsultationCall(input.budget)) {
        return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
      }
      const read = await readRealizationBilan({
        pilotId: input.pilotId,
        projectId: input.projectId,
        attemptId: input.attemptId,
      });
      if (!read.found) {
        recordToolSource(input.journal, { kind: "REPORT", ref: `bilan:${input.attemptId}`, coverage: "DISCOVERED", notes: read.reason, executedOperation: "read_realization_bilan" });
        return chargeReturnedPayload(input.budget, { found: false, reason: read.reason });
      }
      if (read.restricted) {
        recordToolSource(input.journal, { kind: "REPORT", ref: `bilan:${input.attemptId}`, coverage: "DENIED", notes: read.reason, executedOperation: "read_realization_bilan" });
        return chargeReturnedPayload(input.budget, {
          found: true,
          restricted: true,
          reason: read.reason,
          contentFingerprint: read.contentFingerprint,
        });
      }
      let businessTitle: string | null = null;
      if (input.journal) {
        try {
          businessTitle = await observeAttemptBusinessTitle({
            pilotId: input.pilotId,
            projectId: input.projectId,
            attemptId: input.attemptId,
          });
        } catch {
          businessTitle = null;
        }
      }
      const section = input.section ?? "index";
      if (section === "index") {
        recordToolSource(input.journal, {
          kind: "REPORT",
          ref: `bilan:${input.attemptId}`,
          coverage: "DISCOVERED",
          title: businessTitle ?? undefined,
          notes: "INDEX",
          executedOperation: "read_realization_bilan",
        });
        return chargeReturnedPayload(input.budget, {
          found: true,
          section: "index",
          contentFingerprint: read.bilan.contentFingerprint,
          stateFingerprint: read.bilan.stateFingerprint,
          contractId: read.bilan.contractId,
          contractVersion: read.bilan.contractVersion,
          lengths: {
            synthesis: read.bilan.synthesis.length,
            analysis: read.bilan.analysis.length,
            gaps: read.bilan.gaps.length,
            impact: read.bilan.impact.length,
            recommendation: read.bilan.recommendation.length,
            complements: read.bilan.complements.length,
            rectifications: read.bilan.rectifications.length,
          },
        });
      }
      const text = sectionText(read.bilan, section);
      const fingerprint = createHash("sha256").update(text, "utf8").digest("hex");
      if (input.expectedSha256 && input.expectedSha256 !== fingerprint) {
        recordToolSource(input.journal, { kind: "REPORT", ref: `bilan:${input.attemptId}:${section}`, coverage: "CONTRADICTORY", title: businessTitle ?? undefined, notes: "BILAN_CHANGED", executedOperation: "read_realization_bilan" });
        return chargeReturnedPayload(input.budget, {
          found: true,
          section,
          coverage: "DIVERGED",
          reason: "BILAN_CHANGED",
          contentFingerprint: read.bilan.contentFingerprint,
        });
      }
      const page = settleTextConsultation({
        budget: input.budget,
        content: text,
        offset: input.offset,
        maxChars: input.maxChars,
        sourceRef: `bilan:${input.attemptId}:${section}`,
        fingerprint,
        compose: (view) => ({
          found: true,
          section,
          contentFingerprint: read.bilan.contentFingerprint,
          stateFingerprint: read.bilan.stateFingerprint,
          sectionFingerprint: fingerprint,
          ...view,
        }),
      });
      const coverage = page.coverage === "COMPLETE" ? "CONSULTED" : page.coverage === "PARTIAL" ? "PARTIAL" : "DENIED";
      if (page.coverage === "DENIED") {
        recordToolSource(input.journal, { kind: "REPORT", ref: `bilan:${input.attemptId}:${section}`, coverage: "DENIED", notes: "reason" in page ? String(page.reason) : "DENIED", executedOperation: "read_realization_bilan" });
      } else {
        recordToolSource(input.journal, {
          kind: "REPORT",
          ref: `bilan:${input.attemptId}:${section}`,
          coverage,
          title: businessTitle ?? undefined,
          versionOrSha: fingerprint,
          ranges: typeof page.charOffset === "number" && typeof page.charsReturned === "number"
            ? [`c:${page.charOffset}-${page.charOffset + page.charsReturned}`]
            : undefined,
          executedOperation: "read_realization_bilan",
        });
      }
      return page;
}

function sectionText(bilan: RealizationBilan, section: string): string {
  if (section === "synthesis") return bilan.synthesis;
  if (section === "analysis") return bilan.analysis;
  if (section === "gaps") return bilan.gaps;
  if (section === "impact") return bilan.impact;
  if (section === "recommendation") return bilan.recommendation;
  if (section === "complements") return JSON.stringify(bilan.complements);
  return JSON.stringify(bilan.rectifications.map((item) => ({
    at: item.at,
    previousFingerprint: item.previousFingerprint,
    previousStateFingerprint: item.previousStateFingerprint,
  })));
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
  expectedStateFingerprint?: string;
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
    ...(args.operation === "rectify"
      ? { sourceMessageId: args.sourceMessageId ?? null, expectedStateFingerprint: args.expectedStateFingerprint ?? null }
      : {}),
  } as BilanWrite;
}

const scriptedBilans = new Map<string, RealizationBilanJournal["submissions"][number]>();

export function registerScriptedRealizationBilan(
  userText: string,
  submission: RealizationBilanJournal["submissions"][number] | null,
) {
  if (submission) scriptedBilans.set(userText, submission);
  else scriptedBilans.delete(userText);
}

export function clearScriptedRealizationBilans() {
  scriptedBilans.clear();
}

export function scriptedRealizationBilanFor(userText: string) {
  return scriptedBilans.get(userText) ?? null;
}
