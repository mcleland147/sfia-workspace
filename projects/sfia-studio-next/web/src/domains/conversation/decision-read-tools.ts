/**
 * Read-only consultation of project decisions.
 * The initial prompt stays a short applicable excerpt.
 * This reader opens one decision, historical or current, without writing one.
 */

import { createHash } from "node:crypto";
import { z } from "zod";
import { tool } from "@openai/agents";
import { listDecisionJournal } from "@/domains/decisions/service";
import { StudioError } from "@/lib/http-errors";
import {
  refundConsultationChars,
  reserveConsultationChars,
  type ConsultationBudget,
} from "./consultation-budget";
import { TEXT_READ_MAX_CHARS, pageTextRead } from "./text-read-window";

const PAGE = 20;

type JournalRow = Awaited<ReturnType<typeof listDecisionJournal>>[number];

export function decisionStatementFingerprint(statement: string): string {
  return createHash("sha256").update(statement, "utf8").digest("hex");
}

export function decisionIndexItem(row: JournalRow) {
  return {
    decisionId: row.id,
    kind: row.kind,
    state: row.state,
    scope: row.scope,
    objectRef: row.objectRef,
    sourceKind: row.sourceKind,
    sourceRef: row.sourceRef,
    supersedesDecisionId: row.supersedesDecisionId,
    revokesDecisionId: row.revokesDecisionId,
    liftsRestrictionId: row.liftsRestrictionId,
    effectiveAt: row.effectiveAt?.toISOString?.() ?? null,
    createdAt: row.createdAt.toISOString(),
    statementChars: row.statement.length,
    applicable: row.state === "APPLICABLE",
  };
}

export function pageDecisionIndex(rows: JournalRow[], offset: number) {
  const start = Number.isFinite(offset) ? Math.max(0, Math.floor(offset)) : 0;
  const slice = rows.slice(start, start + PAGE);
  const remaining = Math.max(0, rows.length - (start + slice.length));
  return {
    total: rows.length,
    offset: start,
    returned: slice.length,
    remaining,
    coverage: remaining === 0 ? ("COMPLETE" as const) : ("PAGE" as const),
    note: "APPLICABLE est la décision courante. REVISED, REVOKED et SUPERSEDED sont historiques. Une décision historique n'est pas applicable.",
    items: slice.map(decisionIndexItem),
  };
}

async function journal(pilotId: string, projectId: string) {
  try {
    return await listDecisionJournal(pilotId, projectId);
  } catch (error) {
    if (error instanceof StudioError && error.code === "NOT_FOUND") return null;
    throw error;
  }
}

export async function listProjectDecisions(input: {
  pilotId: string;
  projectId: string;
  offset?: number;
  budget?: ConsultationBudget;
}) {
  const rows = await journal(input.pilotId, input.projectId);
  if (!rows) return { found: false, reason: "PROJECT_NOT_FOUND" };
  const page = pageDecisionIndex(rows, input.offset ?? 0);
  const reserved = reserveConsultationChars(input.budget, TEXT_READ_MAX_CHARS);
  const size = JSON.stringify(page).length;
  if (input.budget && size > reserved) {
    refundConsultationChars(input.budget, reserved);
    return {
      found: true,
      coverage: "DENIED" as const,
      reason: "CONSULTATION_BUDGET_EXHAUSTED",
      total: rows.length,
    };
  }
  refundConsultationChars(input.budget, reserved - size);
  return { found: true, ...page };
}

export async function readProjectDecision(input: {
  pilotId: string;
  projectId: string;
  decisionId: string;
  offset?: number;
  maxChars?: number;
  expectedSha256?: string;
  budget?: ConsultationBudget;
}) {
  const rows = await journal(input.pilotId, input.projectId);
  if (!rows) return { found: false, reason: "PROJECT_NOT_FOUND" };
  const row = rows.find((item) => item.id === input.decisionId);
  if (!row) return { found: false, reason: "DECISION_NOT_IN_PROJECT" };
  const fingerprint = decisionStatementFingerprint(row.statement);
  const offset = input.offset ?? 0;
  if (offset > 0 && input.expectedSha256 !== fingerprint) {
    return {
      found: true,
      decisionId: row.id,
      coverage: "DENIED" as const,
      reason: "DECISION_IDENTITY_REQUIRED",
      fingerprint,
    };
  }
  const identity = decisionIndexItem(row);
  const reserved = reserveConsultationChars(input.budget, input.maxChars ?? TEXT_READ_MAX_CHARS);
  const page = pageTextRead({
    content: row.statement,
    charOffset: offset,
    maxChars: input.maxChars,
    remainingChars: reserved,
  });
  if (!page.ok) {
    refundConsultationChars(input.budget, reserved);
    return { found: true, ...identity, fingerprint, coverage: "DENIED" as const, reason: page.reason };
  }
  const payload = {
    found: true,
    ...identity,
    fingerprint,
    excerpt: page.excerpt,
    charOffset: page.charOffset,
    charsReturned: page.charsReturned,
    totalChars: page.totalChars,
    nextCharOffset: page.nextCharOffset,
    coverage: page.coverage,
  };
  const size = JSON.stringify(payload).length;
  if (size > reserved) {
    refundConsultationChars(input.budget, reserved);
    return {
      found: true,
      ...identity,
      fingerprint,
      coverage: "DENIED" as const,
      reason: "CONSULTATION_BUDGET_EXHAUSTED",
    };
  }
  refundConsultationChars(input.budget, reserved - size);
  return payload;
}

export function buildProjectDecisionReadTools(scope: {
  pilotId: string;
  projectId: string;
  budget?: ConsultationBudget;
}) {
  const listTool = tool({
    name: "list_project_decisions",
    description:
      "List decisions of the current project. Read only. Returns identity, state, scope, origin and relations, not the full text. APPLICABLE is current. REVISED, REVOKED and SUPERSEDED are historical and are not the applicable decision. One page is not the whole journal. Does not record a decision.",
    parameters: z.object({
      offset: z.number().int().min(0).optional(),
    }),
    execute: async (args: { offset?: number }) => listProjectDecisions({ ...scope, ...args }),
  });
  const readTool = tool({
    name: "read_project_decision",
    description:
      "Read one page of one decision in the current project. Read only. The nominal page is 64 000 characters. A later page repeats decisionId and expectedSha256. Historical state stays historical. This tool never records or revokes a decision.",
    parameters: z.object({
      decisionId: z.string().min(3).max(200),
      offset: z.number().int().min(0).optional(),
      maxChars: z.number().int().min(1).max(TEXT_READ_MAX_CHARS).optional(),
      expectedSha256: z.string().min(16).max(128).optional(),
    }),
    execute: async (args: {
      decisionId: string;
      offset?: number;
      maxChars?: number;
      expectedSha256?: string;
    }) => readProjectDecision({ ...scope, ...args }),
  });
  return [listTool, readTool];
}
