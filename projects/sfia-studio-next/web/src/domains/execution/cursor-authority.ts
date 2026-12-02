import { realpathSync } from "node:fs";
import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { governanceRestrictions, humanDecisions } from "@/db/schema";
import { evaluateCurrentAuthority } from "@/domains/decisions/authority";
import type { AuthorityRestriction } from "@/domains/decisions/types";
import { StudioError } from "@/lib/http-errors";
import { parseEffectConditionsFingerprint } from "./effect-authority";

export type CurrentCursorAuthorityContext = {
  pilotId: string;
  projectId: string;
  decisionId: string | null;
  attemptId: string;
  fingerprint: string;
  effectConditionsFingerprint?: string | null;
};

/**
 * Point-of-effect authority for Cursor execution.
 * Reuses D6 HumanDecision + governanceRestrictions — no second engine.
 */
type AuthorityReader = Pick<typeof db, "select">;

export async function assertCurrentCursorAuthority(
  ctx: CurrentCursorAuthorityContext,
  reader: AuthorityReader = db,
): Promise<{ decisionId: string }> {
  if (!ctx.decisionId) {
    throw new StudioError("ACCESS_DENIED", "Mandat D6 Cursor absent");
  }

  const decision = (
    await reader
      .select()
      .from(humanDecisions)
      .where(eq(humanDecisions.id, ctx.decisionId))
      .limit(1)
  )[0];
  if (!decision) throw new StudioError("ACCESS_DENIED", "Décision D6 introuvable");
  if (decision.pilotId !== ctx.pilotId) {
    throw new StudioError("ACCESS_DENIED", "Décision D6 d'un autre Pilote");
  }
  if (decision.projectId !== ctx.projectId) {
    throw new StudioError("ACCESS_DENIED", "Décision D6 d'un autre projet");
  }
  if (decision.kind !== "CURSOR_EXECUTION_MANDATE") {
    throw new StudioError("ACCESS_DENIED", "Kind de mandat incompatible");
  }
  if (decision.state !== "APPLICABLE") {
    throw new StudioError("ACCESS_DENIED", `Décision D6 non applicable: ${decision.state}`);
  }
  if (decision.sourceRef !== ctx.attemptId || decision.objectRef !== ctx.attemptId) {
    throw new StudioError("ACCESS_DENIED", "Mandat D6 non lié à cette tentative Cursor");
  }

  const decisionMandateFp = parseEffectConditionsFingerprint(decision.effectConditions);
  const attemptMandateFp = ctx.effectConditionsFingerprint;
  const mandateFp = decisionMandateFp ?? attemptMandateFp;
  if (!mandateFp || mandateFp.length === 0) {
    throw new StudioError("ACCESS_DENIED", "Conditions d'effet D6 absentes — fail-closed");
  }
  if (mandateFp !== ctx.fingerprint) {
    throw new StudioError("REQUIRES_REQUALIFICATION", "Empreinte mandat ≠ contrat courant");
  }
  if (decisionMandateFp && attemptMandateFp && decisionMandateFp !== attemptMandateFp) {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      "Conditions d'effet décision ≠ tentative",
    );
  }

  const restrictionRows = await reader
    .select()
    .from(governanceRestrictions)
    .where(
      and(
        eq(governanceRestrictions.projectId, ctx.projectId),
        eq(governanceRestrictions.status, "ACTIVE"),
      ),
    );
  const restrictions: AuthorityRestriction[] = restrictionRows.map((r) => ({
    id: r.id,
    targetKind: r.targetKind,
    targetRef: r.targetRef,
    status: r.status,
  }));

  const verdict = evaluateCurrentAuthority({
    operation: "PILOTAGE_EFFECT",
    restrictions,
    effectTargetRef: ctx.attemptId,
  });
  if (!verdict.allowed) {
    throw new StudioError("ACCESS_DENIED", `Restriction D6 active: ${verdict.reason ?? "BLOCK"}`);
  }

  const cursorBlocked = restrictions.some(
    (r) =>
      r.status === "ACTIVE" &&
      (r.targetKind === "CURSOR" ||
        r.targetKind === "EFFECT" ||
        r.targetKind === "*" ||
        r.targetRef === "*" ||
        r.targetRef === ctx.attemptId),
  );
  if (cursorBlocked) {
    throw new StudioError("ACCESS_DENIED", "Restriction Cursor active");
  }

  return { decisionId: decision.id };
}

/** Morris designated this repository as the only C5 qualification sandbox. */
export const C5_QUALIFICATION_REPOSITORY = "mcleland147/chantiers360";

export type QualificationGateRecord = {
  repository: string;
  projectId: string;
  contractId: string;
  contractFingerprint: string;
  workspaceCwd: string;
  cursorIdentity: string;
  attemptId: string;
};

/**
 * One qualification gate over the existing authority facts.
 * No single environment variable opens it. A Morris GO does not replace the Pilot's Oui,
 * which remains assertCurrentCursorAuthority. Historical plans have no frozen record.
 */
export function evaluateRealQualificationGate(input: {
  env?: NodeJS.ProcessEnv;
  projectId: string;
  repositoryFullName: string | null;
  workspaceCwd: string;
  restitutionFormatText: string | null;
  contractId: string;
  contractFingerprint: string;
  attemptId?: string;
  /** Identity read from the credential store. A non-empty environment value is not this proof. */
  observedCursorIdentity?: string | null;
  frozen: QualificationGateRecord | null;
  requireFrozen: boolean;
  stopRequested?: boolean;
}): { allowed: boolean; reasons: string[]; freeze: QualificationGateRecord | null } {
  const env = input.env ?? process.env;
  const reasons: string[] = [];
  const lane = (env.STUDIO_LANE || "").trim();
  const gateRepository = (env.SFIA_C5_QUALIFICATION_GATE || "").trim();
  const gateProjectId = (env.SFIA_C5_QUALIFICATION_PROJECT_ID || "").trim();
  const gateContractId = (env.SFIA_C5_QUALIFICATION_CONTRACT_ID || "").trim();
  const gateAttemptId = (env.SFIA_C5_QUALIFICATION_ATTEMPT_ID || "").trim();
  const cursorIdentity = (env.SFIA_C5_CURSOR_IDENTITY || "").trim();
  const observedIdentity = (input.observedCursorIdentity || "").trim();
  const workspace = (env.SFIA_C5_QUALIFICATION_WORKSPACE || "").trim();
  const attemptId = (input.attemptId || "").trim();
  if (lane !== "DEV") reasons.push("LANE_NOT_DEV");
  if (gateRepository !== C5_QUALIFICATION_REPOSITORY) reasons.push("QUALIFICATION_GATE_CLOSED");
  if (!gateProjectId || gateProjectId !== input.projectId) reasons.push("QUALIFICATION_PROJECT_MISMATCH");
  if (!gateContractId || gateContractId !== input.contractId) reasons.push("QUALIFICATION_CONTRACT_MISMATCH");
  if (!observedIdentity) reasons.push("CURSOR_IDENTITY_UNOBSERVED");
  if (!cursorIdentity || cursorIdentity !== observedIdentity) reasons.push("CURSOR_IDENTITY_UNQUALIFIED");
  if (gateAttemptId && gateAttemptId !== attemptId) reasons.push("QUALIFICATION_ATTEMPT_MISMATCH");
  if (input.repositoryFullName !== C5_QUALIFICATION_REPOSITORY) reasons.push("REPOSITORY_NOT_SANDBOX");
  if (!input.restitutionFormatText?.trim()) reasons.push("RESTITUTION_FORMAT_NOT_FROZEN");
  let workspaceReal: string | null = null;
  if (!workspace) reasons.push("WORKSPACE_NOT_QUALIFIED");
  else {
    try {
      workspaceReal = realpathSync(workspace);
    } catch {
      workspaceReal = null;
    }
    if (!workspaceReal || workspaceReal !== input.workspaceCwd) reasons.push("WORKSPACE_NOT_QUALIFIED");
  }
  if (input.stopRequested) reasons.push("STOP_OPPOSED");
  const freeze: QualificationGateRecord | null =
    reasons.length === 0 && cursorIdentity && workspaceReal
      ? {
          repository: C5_QUALIFICATION_REPOSITORY,
          projectId: input.projectId,
          contractId: input.contractId,
          contractFingerprint: input.contractFingerprint,
          workspaceCwd: workspaceReal,
          cursorIdentity,
          attemptId,
        }
      : null;
  if (input.requireFrozen) {
    const frozen = input.frozen;
    if (!frozen) reasons.push("QUALIFICATION_GATE_NOT_FROZEN");
    else if (
      !freeze ||
      frozen.repository !== freeze.repository ||
      frozen.projectId !== freeze.projectId ||
      frozen.contractId !== freeze.contractId ||
      frozen.contractFingerprint !== freeze.contractFingerprint ||
      frozen.workspaceCwd !== freeze.workspaceCwd ||
      frozen.cursorIdentity !== freeze.cursorIdentity ||
      frozen.attemptId !== freeze.attemptId
    ) {
      reasons.push("QUALIFICATION_GATE_DIVERGED");
    }
  }
  return { allowed: reasons.length === 0, reasons, freeze };
}
