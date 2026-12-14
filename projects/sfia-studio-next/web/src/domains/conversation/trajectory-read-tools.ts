/**
 * Read-only page of a trajectory orientation already stored by D5.
 * Retained and proposed stay distinct. Nothing is retained or proposed here.
 */

import { createHash } from "node:crypto";
import { defineObservedReadTool } from "./activity-purpose";
import { z } from "zod";
import { getPilotageProjection } from "@/domains/pilotage/service";
import { StudioError } from "@/lib/http-errors";
import {
  chargeReturnedPayload,
  consumeConsultationCall,
  settleTextConsultation,
  type ConsultationBudget,
} from "./consultation-budget";
import { recordToolSource, type ToolSourceJournal } from "./tool-source-journal";
import { TEXT_READ_MAX_CHARS } from "./text-read-window";

function fingerprint(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

export async function readProjectTrajectory(input: {
  pilotId: string;
  projectId: string;
  which: "retained" | "proposed";
  offset?: number;
  maxChars?: number;
  expectedSha256?: string;
  budget?: ConsultationBudget;
  journal?: ToolSourceJournal | null;
}) {
  let projection: Awaited<ReturnType<typeof getPilotageProjection>>;
  try {
    projection = await getPilotageProjection(input.pilotId, input.projectId);
  } catch (error) {
    if (error instanceof StudioError && error.code === "NOT_FOUND") {
      return { found: false, reason: "PROJECT_NOT_FOUND" };
    }
    throw error;
  }
  const view = input.which === "retained" ? projection.trajectory.retained : projection.trajectory.proposed;
  if (!view) {
    return {
      found: false,
      which: input.which,
      reason: input.which === "retained" ? "NO_RETAINED_TRAJECTORY" : "NO_PROPOSED_TRAJECTORY",
    };
  }
  if (!consumeConsultationCall(input.budget)) {
    return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
  }
  const text = view.orientation ?? "";
  const digest = fingerprint(text);
  const offset = input.offset ?? 0;
  if (offset > 0 && input.expectedSha256 !== digest) {
    return chargeReturnedPayload(input.budget, {
      found: true,
      trajectoryId: view.id,
      status: view.status,
      revisionNumber: view.revisionNumber,
      coverage: "DENIED",
      reason: "TRAJECTORY_IDENTITY_REQUIRED",
      fingerprint: digest,
    });
  }
  const sourceRef = `trajectory:${view.id}@${view.revisionNumber}`;
  const payload = settleTextConsultation({
    budget: input.budget,
    content: text,
    offset,
    maxChars: input.maxChars,
    sourceRef,
    fingerprint: digest,
    compose: (page) => ({
      found: true,
      trajectoryId: view.id,
      status: view.status,
      revisionNumber: view.revisionNumber,
      decisionId: view.decisionId,
      fingerprint: digest,
      sourceRef,
      note: view.status === "RETAINED"
        ? "Trajectoire retenue. Ce n'est pas une proposition."
        : "Trajectoire proposée. Elle n'est pas retenue.",
      ...page,
    }),
  });
  recordToolSource(input.journal, {
    kind: "OTHER",
    ref: sourceRef,
    coverage: payload.coverage === "COMPLETE" ? "CONSULTED" : payload.coverage === "PARTIAL" ? "PARTIAL" : "DENIED",
    versionOrSha: `${view.status}@${view.revisionNumber}`,
    notes: view.status === "RETAINED" ? "trajectoire retenue" : "trajectoire proposée",
  });
  return payload;
}

export function buildProjectTrajectoryReadTool(scope: {
  pilotId: string;
  projectId: string;
  budget?: ConsultationBudget;
  journal?: ToolSourceJournal | null;
}) {
  return defineObservedReadTool({
    name: "read_project_trajectory",
    description:
      "Read one page of the retained or the current proposed trajectory orientation. Read only. Retained is not proposed. A later page repeats which and expectedSha256. This tool does not retain, propose, or change a trajectory.",
    parameters: z.object({
      which: z.enum(["retained", "proposed"]),
      offset: z.number().int().min(0).optional(),
      maxChars: z.number().int().min(1).max(TEXT_READ_MAX_CHARS).optional(),
      expectedSha256: z.string().min(16).max(128).optional(),
    }),
    execute: async (args: {
      which: "retained" | "proposed";
      offset?: number;
      maxChars?: number;
      expectedSha256?: string;
    }) => readProjectTrajectory({ ...scope, ...args }),
  });
}
