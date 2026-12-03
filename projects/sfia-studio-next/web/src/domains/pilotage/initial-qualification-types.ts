import type { ForecastStep } from "@/domains/pilotage/forecast-builder";

export const QUALIFICATION_STATUSES = [
  "PENDING",
  "RUNNING",
  "PROPOSED",
  "CLARIFICATION",
  "FAILED",
  "UNKNOWN",
] as const;

export type QualificationStatus = (typeof QUALIFICATION_STATUSES)[number];

export const QUALIFICATION_PHASES = ["ENGAGED", "ANALYZING", "PUBLISHING", "TERMINAL"] as const;

export type QualificationPhase = (typeof QUALIFICATION_PHASES)[number];

export type InitialQualificationProjection = {
  operationId: string;
  projectId: string;
  preparationId: string;
  status: QualificationStatus;
  phase: QualificationPhase;
  version: number;
  uiStep: 1 | 2 | 3 | null;
  composerLocked: boolean;
  composerLockReason: string;
  trajectoryRevisionId: string | null;
  assistantMessageId: string | null;
  forecastSteps: ForecastStep[] | null;
  clarificationQuestion: string | null;
  errorCode: string | null;
  /** Step 2 of project creation. Absent on operations published before this capability. */
  contextConsolidation?: "pending" | "running" | "confirmed" | "partial" | "failed" | null;
};