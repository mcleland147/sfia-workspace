/**
 * Read-only page of a trajectory orientation already stored by D5.
 * Retained and proposed stay distinct. Nothing is retained or proposed here.
 */

import { createHash } from "node:crypto";
import { z } from "zod";
import { tool } from "@openai/agents";
import { getPilotageProjection } from "@/domains/pilotage/service";
import { StudioError } from "@/lib/http-errors";
import {
  refundConsultationChars,
  reserveConsultationChars,
  type ConsultationBudget,
} from "./consultation-budget";
import { TEXT_READ_MAX_CHARS, pageTextRead } from "./text-read-window";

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
  const text = view.orientation ?? "";
  const digest = fingerprint(text);
  const offset = input.offset ?? 0;
  if (offset > 0 && input.expectedSha256 !== digest) {
    return {
      found: true,
      trajectoryId: view.id,
      status: view.status,
      revisionNumber: view.revisionNumber,
      coverage: "DENIED" as const,
      reason: "TRAJECTORY_IDENTITY_REQUIRED",
      fingerprint: digest,
    };
  }
  const reserved = reserveConsultationChars(input.budget, input.maxChars ?? TEXT_READ_MAX_CHARS);
  const page = pageTextRead({
    content: text,
    charOffset: offset,
    maxChars: input.maxChars,
    remainingChars: reserved,
  });
  if (!page.ok) {
    refundConsultationChars(input.budget, reserved);
    return {
      found: true,
      trajectoryId: view.id,
      status: view.status,
      revisionNumber: view.revisionNumber,
      fingerprint: digest,
      coverage: "DENIED" as const,
      reason: page.reason,
    };
  }
  const payload = {
    found: true,
    trajectoryId: view.id,
    status: view.status,
    revisionNumber: view.revisionNumber,
    decisionId: view.decisionId,
    fingerprint: digest,
    excerpt: page.excerpt,
    charOffset: page.charOffset,
    charsReturned: page.charsReturned,
    totalChars: page.totalChars,
    nextCharOffset: page.nextCharOffset,
    coverage: page.coverage,
    note: view.status === "RETAINED"
      ? "Trajectoire retenue. Ce n'est pas une proposition."
      : "Trajectoire proposée. Elle n'est pas retenue.",
  };
  const size = JSON.stringify(payload).length;
  if (size > reserved) {
    refundConsultationChars(input.budget, reserved);
    return {
      found: true,
      trajectoryId: view.id,
      status: view.status,
      coverage: "DENIED" as const,
      reason: "CONSULTATION_BUDGET_EXHAUSTED",
    };
  }
  refundConsultationChars(input.budget, reserved - size);
  return payload;
}

export function buildProjectTrajectoryReadTool(scope: {
  pilotId: string;
  projectId: string;
  budget?: ConsultationBudget;
}) {
  return tool({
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
