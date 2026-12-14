/**
 * Read-only consultation of project decisions.
 * The initial prompt stays a short applicable excerpt.
 * This reader opens one decision, historical or current, without writing one.
 */

import { createHash } from "node:crypto";
import { defineObservedReadTool } from "./activity-purpose";
import { z } from "zod";
import { listDecisionJournal } from "@/domains/decisions/service";
import { StudioError } from "@/lib/http-errors";
import {
  chargeReturnedPayload,
  consumeConsultationCall,
  settleTextConsultation,
  type ConsultationBudget,
} from "./consultation-budget";
import { recordToolSource, type ToolSourceJournal } from "./tool-source-journal";
import { TEXT_READ_MAX_CHARS } from "./text-read-window";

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
  journal?: ToolSourceJournal | null;
}) {
  if (!consumeConsultationCall(input.budget)) {
    return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
  }
  const rows = await journal(input.pilotId, input.projectId);
  if (!rows) return chargeReturnedPayload(input.budget, { found: false, reason: "PROJECT_NOT_FOUND" });
  const page = pageDecisionIndex(rows, input.offset ?? 0);
  recordToolSource(input.journal, {
    kind: "DECISION",
    ref: `decision-index:${input.projectId}`,
    coverage: "DISCOVERED",
    notes: `${page.returned} décisions listées, pas lues`,
  });
  return chargeReturnedPayload(input.budget, { found: true, ...page });
}

export async function readProjectDecision(input: {
  pilotId: string;
  projectId: string;
  decisionId: string;
  offset?: number;
  maxChars?: number;
  expectedSha256?: string;
  budget?: ConsultationBudget;
  journal?: ToolSourceJournal | null;
}) {
  if (!consumeConsultationCall(input.budget)) {
    return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
  }
  const rows = await journal(input.pilotId, input.projectId);
  if (!rows) return chargeReturnedPayload(input.budget, { found: false, reason: "PROJECT_NOT_FOUND" });
  const row = rows.find((item) => item.id === input.decisionId);
  if (!row) return chargeReturnedPayload(input.budget, { found: false, reason: "DECISION_NOT_IN_PROJECT" });
  const fingerprint = decisionStatementFingerprint(row.statement);
  const offset = input.offset ?? 0;
  if (offset > 0 && input.expectedSha256 !== fingerprint) {
    return chargeReturnedPayload(input.budget, {
      found: true,
      decisionId: row.id,
      coverage: "DENIED",
      reason: "DECISION_IDENTITY_REQUIRED",
      fingerprint,
    });
  }
  const identity = decisionIndexItem(row);
  const sourceRef = `decision:${row.id}`;
  const payload = settleTextConsultation({
    budget: input.budget,
    content: row.statement,
    offset,
    maxChars: input.maxChars,
    sourceRef,
    fingerprint,
    compose: (view) => ({
      found: true,
      ...identity,
      fingerprint,
      sourceRef,
      ...view,
    }),
  });
  const coverage = payload.coverage === "COMPLETE" ? "CONSULTED" : payload.coverage === "PARTIAL" ? "PARTIAL" : "DENIED";
  recordToolSource(input.journal, {
    kind: "DECISION",
    ref: sourceRef,
    coverage,
    versionOrSha: fingerprint,
    title: row.state,
    ranges: typeof payload.charOffset === "number" && typeof payload.charsReturned === "number"
      ? [`c:${payload.charOffset}-${payload.charOffset + payload.charsReturned}`]
      : undefined,
    notes: row.state === "APPLICABLE" ? "décision applicable" : "décision historique",
  });
  return payload;
}

export function buildProjectDecisionReadTools(scope: {
  pilotId: string;
  projectId: string;
  budget?: ConsultationBudget;
  journal?: ToolSourceJournal | null;
}) {
  const listTool = defineObservedReadTool({
    name: "list_project_decisions",
    description:
      "List decisions of the current project. Read only. Returns identity, state, scope, origin and relations, not the full text. APPLICABLE is current. REVISED, REVOKED and SUPERSEDED are historical and are not the applicable decision. One page is not the whole journal. Does not record a decision.",
    parameters: z.object({
      offset: z.number().int().min(0).optional(),
    }),
    execute: async (args: { offset?: number }) => listProjectDecisions({ ...scope, ...args }),
  });
  const readTool = defineObservedReadTool({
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
