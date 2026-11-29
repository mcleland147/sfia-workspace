/**
 * C18 — typed tool for Cursor contract production (≠ replyDraft).
 * Nora submits instruction + criteria via tool args; server journals them.
 * Tool observation is opposable; prose alone never creates the contract.
 */

import { z } from "zod";
import { tool } from "@openai/agents";

export const RealizationOperationSchema = z.enum([
  "discuss",
  "investigate",
  "first",
  "new_mission",
  "same_intervention",
  "revise",
  "corrective",
  "consult",
  "ambiguous",
]);

export const CursorContractProductionArgsSchema = z.object({
  productionInstruction: z.string().min(32).max(100_000),
  acceptanceCriteria: z.array(z.string().min(3).max(2000)).min(1).max(40),
  desiredOutcome: z.string().min(3).max(2000),
  title: z.string().min(3).max(200).optional(),
  /** Work Cursor will perform. Not the act of writing the contract. */
  willDo: z.string().min(3).max(4000).optional(),
  willNotDo: z.string().min(3).max(4000).optional(),
  expectedResult: z.string().min(3).max(4000).optional(),
  pilotControl: z.string().min(3).max(2000).optional(),
  mission: z.string().min(3).max(4000).optional(),
  perimeter: z.string().min(3).max(4000).optional(),
  exclusions: z.array(z.string().min(3).max(500)).max(20).optional(),
  risks: z.array(z.string().min(3).max(500)).max(20).optional(),
  gitNeed: z.enum(["required", "not_required", "unknown"]).optional(),
  realizationOperation: RealizationOperationSchema.optional(),
  /** References Studio must verify. They are not creation authority. */
  contractKey: z.string().min(3).max(120).optional(),
  contractId: z.string().min(3).max(120).optional(),
  originContractId: z.string().min(3).max(120).optional(),
  originAttemptId: z.string().min(3).max(120).optional(),
  interventionId: z.string().min(3).max(120).optional(),
});

export type CursorContractProductionArgs = z.infer<
  typeof CursorContractProductionArgsSchema
>;

export type CursorContractProductionJournal = {
  submissions: Array<CursorContractProductionArgs & { submittedAt: string }>;
};

export function createCursorContractProductionJournal(): CursorContractProductionJournal {
  return { submissions: [] };
}

export function buildCursorContractProductionTool(journal: CursorContractProductionJournal) {
  return tool({
    name: "submit_cursor_contract_production",
    description:
      "Record the technical mission Cursor would perform, its boundaries, verifiable result and acceptance criteria. The mission is the requested technical work, not the act of writing this contract. Studio verifies every contract, version and origin reference. Preparing does not authorize and does not dispatch.",
    parameters: CursorContractProductionArgsSchema,
    execute: async (args: CursorContractProductionArgs) => {
      journal.submissions.push({
        ...args,
        submittedAt: new Date().toISOString(),
      });
      return {
        status: "RECORDED",
        criteriaCount: args.acceptanceCriteria.length,
        instructionChars: args.productionInstruction.length,
        note: "Server recorded structured production — DRAFT prepare may follow. Not an authorization.",
      };
    },
  });
}

export function latestContractProduction(
  journal: CursorContractProductionJournal | null | undefined,
): CursorContractProductionArgs | null {
  if (!journal?.submissions.length) return null;
  return journal.submissions[journal.submissions.length - 1]!;
}
