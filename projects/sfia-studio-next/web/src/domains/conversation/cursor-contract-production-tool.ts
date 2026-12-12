/**
 * C18 — typed tool for Cursor contract production (≠ replyDraft).
 * Nora submits instruction + criteria via tool args; server journals them.
 * Tool observation is opposable; prose alone never creates the contract.
 */

import { createHash } from "node:crypto";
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
  /** Documents Cursor must be able to read. Distinct from documents Nora only consulted. */
  realizationSources: z.array(z.string().min(3).max(500)).max(20).optional(),
  /** Work Cursor will perform. Not the act of writing the contract. */
  willDo: z.string().min(3).max(4000).optional(),
  willNotDo: z.string().min(3).max(4000).optional(),
  expectedResult: z.string().min(3).max(4000).optional(),
  pilotControl: z.string().min(3).max(2000).optional(),
  mission: z.string().min(3).max(4000).optional(),
  perimeter: z.string().min(3).max(4000).optional(),
  exclusions: z.array(z.string().min(3).max(500)).max(20).optional(),
  risks: z.array(z.string().min(3).max(500)).max(20).optional(),
  expectedProofs: z.array(z.string().min(3).max(500)).max(20).optional(),
  /** Technical needs. Studio does not treat them as granted permissions. */
  capabilitiesNeeded: z.array(z.string().min(3).max(200)).max(20).optional(),
  permissionsNeeded: z.array(z.string().min(3).max(200)).max(20).optional(),
  stopConditions: z.array(z.string().min(3).max(500)).max(20).optional(),
  reversibilityLimits: z.array(z.string().min(3).max(500)).max(20).optional(),
  /**
   * Positive confirmation that the exact persisted content remains applicable.
   * A newer cognitive revision is not confirmation by itself.
   */
  applicability: z.enum(["unchanged_applicable", "changed", "insufficient"]).optional(),
  gitNeed: z.enum(["required", "not_required", "unknown"]).optional(),
  /** Structured effect. Studio does not infer it from the mission wording. */
  gitEffect: z.enum(["read", "mutate", "none"]).optional(),
  repositoryFullName: z.string().min(3).max(200).optional(),
  baseRef: z.string().min(1).max(200).optional(),
  workBranch: z.string().min(1).max(200).optional(),
  /**
   * Planned Git operations. Omit the field only when they are still unknown.
   * Send an empty list when no publication is planned. That empty list is explicit.
   * It is not inferred from prose. Exclusions are separate and must be sent when a write is forbidden.
   */
  publicationOps: z
    .array(z.enum(["create_branch", "commit", "push"]))
    .max(3)
    .optional()
    .describe(
      "Planned Git operations. Omit this field only while they are still unknown. Send an empty array when no publication is planned; that emptiness is explicit and is not inferred from prose.",
    ),
  excludedPublicationOps: z.array(z.enum(["create_branch", "commit", "push"])).max(3).optional(),
  branchChoice: z.enum(["imposed", "delegated", "unspecified"]).optional(),
  /** Full commit SHA only. A short or invalid value is not stored as a base. */
  baseSha: z.string().min(1).max(80).optional(),
  realizationOperation: RealizationOperationSchema.optional(),
  /**
   * resume records the open draft without replacing its content.
   * revise sends a complete replacement of that preparation.
   * new starts another contract, even in the same intervention.
   * Omitted stays compatible with historical productions.
   */
  preparationContinuity: z.enum(["resume", "revise", "new"]).optional(),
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

/** The tool call is the only D7 preparation. An envelope intent does not replace it. */
export function canonicalContractProduction(value: unknown): CursorContractProductionArgs | null {
  const parsed = CursorContractProductionArgsSchema.safeParse(value);
  return parsed.success ? parsed.data : null;
}

function stableCanonicalJson(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableCanonicalJson).join(",")}]`;
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    return `{${Object.keys(record)
      .filter((key) => record[key] !== undefined)
      .sort()
      .map((key) => `${JSON.stringify(key)}:${stableCanonicalJson(record[key])}`)
      .join(",")}}`;
  }
  return JSON.stringify(value);
}

/** Identity of one admitted tool call. The same arguments always yield the same fingerprint. */
export function canonicalContractOperationFingerprint(value: CursorContractProductionArgs): string {
  return createHash("sha256").update(stableCanonicalJson(value), "utf8").digest("hex");
}

export function buildCursorContractProductionTool(journal: CursorContractProductionJournal) {
  return tool({
    name: "submit_cursor_contract_production",
    description:
      "Record the technical mission for Cursor. This call is the only preparation. Do not also emit intent d7.prepare_cursor_contract. The intervention title names the subject. The contract title names the realization. Keep both titles when the same work is only enriched. productionInstruction states what Cursor must do, with the chapters you choose. On a punctual revision, keep the applicable requirements, limits, tests and sources, and add the new demand. It is not a summary of preparing this contract. realizationSources lists references Cursor must consult; documents you only read do not belong there. An internal project document uses documentProposal and d4.create_document or d4.revise_document, not this tool. A file an external executor must create in a repository is a technical mission, distinct from that internal document and from a Git publication. Restate the whole applicable mission, including on an enrichment, not only the delta and not the act of editing this contract. Also record the verifiable result, proofs, needed capabilities, needed permissions, mission-specific stop and reversibility, and whether Git is required. publicationOps lists planned Git operations and must be omitted when they are not established; an empty list means none are planned and is not inferred from prose. excludedPublicationOps lists operations explicitly excluded. branchChoice=delegated lets the executor name the branch; branchChoice=imposed requires workBranch. baseSha is a known 40-hex commit, otherwise omit it. A named branch is not the branch later observed. A needed permission is not a granted permission. gitNeed says whether the mission needs Git. gitEffect=read consults or works from the repository. gitEffect=mutate changes the business repository. gitNeed=not_required means Git is not needed. Excluding a remote publication does not set gitNeed=not_required: state that exclusion in exclusions or willNotDo. An authorizable operation is not an effective authorization. When more than one contract exists, pass contractId or contractKey of the one to revise. Without that reference Studio does not choose a contract. Set realizationOperation to revise when the mission should be recorded or updated. If no contract exists yet, do not invent an identifier: Studio records version 1. An explicit key that does not exist is not turned into a new mission. Use new_mission for an independent mission and same_intervention for a distinct contract in the current intervention. preparationContinuity=resume records the open draft and does not replace its mission. preparationContinuity=revise replaces that preparation with the complete content of this call. preparationContinuity=new starts another contract even in the same intervention. Omit it only when you are not making that distinction. applicability=unchanged_applicable confirms the exact current contract remains applicable and does not create a version. This call captures arguments only and does not write the version. Do not tell the pilot that a version was recorded. Studio records a DRAFT after it still owns the turn. This call does not authorize or dispatch.",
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
        versionWritten: false,
        note: "Arguments captured. No version was written by this call. Studio records the contract after it still owns the turn. Not an authorization.",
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

/**
 * Test-only scripted tool call. Production leaves the map empty.
 * A continuation that appends applicative facts does not submit the tool again.
 */
const scriptedContractTurns = new Map<
  string,
  {
    production: CursorContractProductionArgs;
    continueChoices?: Array<{ id: string; label: string; transmitText: string }>;
    cognitiveWorkRelation?: "CONTINUE" | "INDEPENDENT" | "CLARIFY" | "MATERIAL_CHANGE" | "UNRELATED";
    proposedCognitiveWorkId?: string;
  }
>();

export function registerScriptedContractTurn(
  userText: string,
  turn: {
    production: CursorContractProductionArgs;
    continueChoices?: Array<{ id: string; label: string; transmitText: string }>;
    cognitiveWorkRelation?: "CONTINUE" | "INDEPENDENT" | "CLARIFY" | "MATERIAL_CHANGE" | "UNRELATED";
    proposedCognitiveWorkId?: string;
  } | null,
) {
  if (turn) scriptedContractTurns.set(userText, turn);
  else scriptedContractTurns.delete(userText);
}

export function clearScriptedContractTurns() {
  scriptedContractTurns.clear();
}

export function scriptedContractTurnFor(userText: string): {
  production: CursorContractProductionArgs | null;
  continueChoices?: Array<{ id: string; label: string; transmitText: string }>;
  cognitiveWorkRelation?: "CONTINUE" | "INDEPENDENT" | "CLARIFY" | "MATERIAL_CHANGE" | "UNRELATED";
  proposedCognitiveWorkId?: string;
  continuation: boolean;
} | null {
  const exact = scriptedContractTurns.get(userText);
  if (exact) return { ...exact, continuation: false };
  let bestKey = "";
  let bestTurn: (typeof scriptedContractTurns extends Map<string, infer V> ? V : never) | null = null;
  for (const [key, turn] of scriptedContractTurns) {
    if (!userText.startsWith(key)) continue;
    if (key.length > bestKey.length) {
      bestKey = key;
      bestTurn = turn;
    }
  }
  if (!bestTurn) return null;
  if (userText.includes("Faits applicatifs confirmés")) {
    return {
      production: null,
      continueChoices: bestTurn.continueChoices,
      cognitiveWorkRelation: bestTurn.cognitiveWorkRelation,
      proposedCognitiveWorkId: bestTurn.proposedCognitiveWorkId,
      continuation: true,
    };
  }
  return { ...bestTurn, continuation: false };
}
