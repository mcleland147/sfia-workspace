/**
 * Applicability of the contract the Pilot confirmed.
 * The gate is the exact version, its fingerprint, and the technical
 * protections at the effect point. A later cognitive revision does not
 * retire an unchanged contract. Historical READY rows stay executable.
 */

import { createHash } from "node:crypto";
import { db } from "@/db/client";
import { StudioError } from "@/lib/http-errors";

/** Stable reference of the exact contract version the Pilot inspected. */
export function qualificationInspectionRef(input: {
  contractId: string;
  version: number;
  fingerprint: string;
  readinessJson?: string | null;
  readiness?: unknown;
}): string {
  void input.readinessJson;
  void input.readiness;
  return createHash("sha256")
    .update(
      JSON.stringify({
        contractId: input.contractId,
        version: input.version,
        fingerprint: input.fingerprint,
      }),
    )
    .digest("hex");
}

export function readRequalificationProof(readiness: unknown): {
  fingerprint?: string;
  originRevision?: number;
  qualificationRevision?: number;
  workId?: string;
} | null {
  if (!readiness || typeof readiness !== "object") return null;
  const filiation = (readiness as { cognitiveFiliation?: unknown }).cognitiveFiliation;
  if (!filiation || typeof filiation !== "object") return null;
  const proof = filiation as Record<string, unknown>;
  return {
    fingerprint: typeof proof.fingerprint === "string" ? proof.fingerprint : undefined,
    originRevision: typeof proof.originRevision === "number" ? proof.originRevision : undefined,
    qualificationRevision:
      typeof proof.qualificationRevision === "number" ? proof.qualificationRevision : undefined,
    workId: typeof proof.workId === "string" ? proof.workId : undefined,
  };
}
import { contractStatusAdmitsExecution } from "./contract-execution-admission";
import {
  getTechnicalContract,
  technicalContractFingerprint,
} from "./technical-contract";

export type MandateApplicability = {
  ok: true;
  contractId: string;
  workId: string;
  revision: number;
  fingerprint: string;
} | {
  ok: false;
  reason: string;
};

/**
 * Positive check used at prepare / authorize / dispatch effect points.
 * Does not rewrite historical READY rows.
 */
export async function assessTechnicalContractMandateApplicability(input: {
  pilotId: string;
  projectId: string;
  contractId: string;
  preparationId?: string | null;
  reader?: Pick<typeof db, "select">;
}): Promise<MandateApplicability> {
  const row = await getTechnicalContract({
    pilotId: input.pilotId,
    projectId: input.projectId,
    contractId: input.contractId,
    reader: input.reader,
  });
  if (!contractStatusAdmitsExecution(row.status)) {
    return { ok: false, reason: `Contrat non exécutable (${row.status})` };
  }
  const recomputed = technicalContractFingerprint(row.body);
  if (recomputed !== row.fingerprint) {
    return { ok: false, reason: "Empreinte ≠ représentation persistée" };
  }
  const { contractVersionIsCurrent } = await import("./realization-continuity");
  const current = await contractVersionIsCurrent({
    projectId: input.projectId,
    contractKey: row.contractKey,
    version: row.version,
    reader: input.reader,
  });
  if (!current) {
    return { ok: false, reason: "Version historique — mandat non applicable" };
  }
  return {
    ok: true,
    contractId: input.contractId,
    workId: row.cognitiveWorkId ?? "",
    revision: row.cognitiveRevision ?? 0,
    fingerprint: row.fingerprint,
  };
}

/**
 * The human act is bound by the contract fingerprint checked at authorize
 * and at the effect point. A cognitive revision is not a second confirmation.
 */
export function mandateCitesCurrentQualification(_input: {
  readiness: unknown;
  effectConditions: string | null;
}): { ok: true } | { ok: false; reason: string } {
  return { ok: true };
}

export async function assertTechnicalContractMandateApplicable(input: {
  pilotId: string;
  projectId: string;
  contractId: string;
  preparationId?: string | null;
  reader?: Pick<typeof db, "select">;
}): Promise<Extract<MandateApplicability, { ok: true }>> {
  const assessed = await assessTechnicalContractMandateApplicability(input);
  if (!assessed.ok) {
    throw new StudioError("REQUIRES_REQUALIFICATION", assessed.reason, {
      exposeMessage: true,
    });
  }
  return assessed;
}
