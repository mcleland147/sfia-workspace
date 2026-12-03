/**
 * CF-02 — READY qualification is server-owned.
 * Client `sourcesSufficient` / `unknownRestrictions` are never authoritative.
 */

import { StudioError } from "@/lib/http-errors";
import {
  evaluateGlobalResourceEnvelope,
  getCognitiveWork,
} from "@/domains/conversation/cognitive-work";
import { loadInvestigationSnapshot } from "@/domains/conversation/investigation-persistence";
import {
  contractConfirmationApplies,
  evaluateContractReadiness as evaluateInvestigation,
} from "@/domains/conversation/investigation-state";
import {
  evaluateContractReadiness,
  getTechnicalContract,
  technicalContractFingerprint,
} from "./technical-contract";

export async function qualifyTechnicalContractReadyServerSide(input: {
  pilotId: string;
  projectId: string;
  contractId: string;
  preparationId?: string | null;
  /** C16 — exact cognitive work filiation when known. */
  workId?: string | null;
}) {
  const row = await getTechnicalContract(input);
  // C16: existing READY never skips positive requalification of current conditions.
  const wasReady = row.status === "READY";

  // C18: filiation must already be bound on the contract — no client workId fallback.
  const boundWorkId = row.cognitiveWorkId ?? null;
  if (input.workId && boundWorkId && input.workId !== boundWorkId) {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      "workId client ≠ filiation du contrat — READY refusé",
      { exposeMessage: true },
    );
  }
  if (!boundWorkId) {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      "Filiation cognitive_work absente sur le contrat — READY serveur impossible",
      { exposeMessage: true },
    );
  }
  const effectiveWorkId = boundWorkId;

  let unknownRestrictions: string[] = [];
  let sourcesSufficient = false;
  let qualificationRevision = row.cognitiveRevision ?? null;

  if (input.preparationId) {
    // C17: READY when bound work is COMPLETE.
    // C24: OPEN (AWAIT_PILOT) is also admissible — READY is the Pilote act that
    // proceeds once investigation is sufficient; SUSPENDED/RUNNING stay refused.
    const boundWork = await getCognitiveWork({
      pilotId: input.pilotId,
      workId: effectiveWorkId,
    });
    if (boundWork.status === "SUSPENDED" || boundWork.status === "RUNNING") {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        `Travail cognitif ${boundWork.status}${boundWork.interruptCause ? ` (${boundWork.interruptCause})` : ""} — READY refusé`,
        { exposeMessage: true },
      );
    }
    if (boundWork.status !== "COMPLETE" && boundWork.status !== "OPEN") {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        `Travail cognitif non COMPLETE (${boundWork.status}) — READY refusé`,
        { exposeMessage: true },
      );
    }
    // Origin revision stays on the contract. A later revision of the same work
    // may requalify the same canonical content; it does not rewrite provenance.
    if (
      row.cognitiveRevision != null &&
      boundWork.revision < row.cognitiveRevision
    ) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        `Révision cognitive ${boundWork.revision} antérieure à la provenance r${row.cognitiveRevision}`,
        { exposeMessage: true },
      );
    }
    qualificationRevision = boundWork.revision;
    const envelope = evaluateGlobalResourceEnvelope(boundWork.resources);
    if (!envelope.ok) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        envelope.reason ?? "Budget cognitif global épuisé",
        { exposeMessage: true },
      );
    }
    const snap = await loadInvestigationSnapshot({
      pilotId: input.pilotId,
      preparationId: input.preparationId,
      intentFallback: row.body.title,
      workId: effectiveWorkId,
    });
    if (!snap) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        "Investigation absente ou ambiguë (multi-travaux) — READY serveur impossible",
        { exposeMessage: true },
      );
    }
    const inv = evaluateInvestigation(snap);
    if (row.cognitiveRevision != null && boundWork.revision > row.cognitiveRevision) {
      const confirmed = contractConfirmationApplies({
        confirmation: snap.contractConfirmation,
        projectId: input.projectId,
        pilotId: input.pilotId,
        contractId: row.id,
        version: row.version,
        fingerprint: row.fingerprint,
        workId: effectiveWorkId,
        revision: boundWork.revision,
      });
      if (!confirmed.ok) {
        throw new StudioError("REQUIRES_REQUALIFICATION", confirmed.reason, { exposeMessage: true });
      }
    }
    if (inv.cognitiveWorkId && inv.cognitiveWorkId !== effectiveWorkId) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        "Investigation d'un autre travail cognitif — READY refusé",
        { exposeMessage: true },
      );
    }
    // Cognitive sufficiency and contract readiness are distinct.
    // Nora's explicit insufficiency, a blocked restriction, or an exhausted
    // budget still refuse the effect. A missing Nora judgment does not.
    // The contract itself must be ready: sources, outcome, determinants.
    if (
      inv.sufficiency === "INSUFFICIENT" ||
      inv.sufficiency === "BUDGET_EXHAUSTED" ||
      inv.sufficiency === "BLOCKED_BY_UNKNOWN_RESTRICTION"
    ) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        inv.contractReadyBlockedReason ?? `Suffisance ${inv.sufficiency} — effet refusé`,
        { exposeMessage: true },
      );
    }
    if (!inv.contractReady) {
      throw new StudioError(
        "REQUIRES_REQUALIFICATION",
        inv.contractReadyBlockedReason ?? `Suffisance ${inv.sufficiency} — READY refusé`,
        { exposeMessage: true },
      );
    }
    sourcesSufficient = true;
    unknownRestrictions = inv.questions
      .filter((q) => q.importance === "DETERMINANT" && q.status !== "ANSWERED")
      .map((q) => q.id);
  } else {
    // Without preparation linkage, refuse READY — no client substitute.
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      "preparationId requis pour qualification READY serveur",
      { exposeMessage: true },
    );
  }

  const readiness = evaluateContractReadiness({
    body: row.body,
    unknownRestrictions,
    sourcesSufficient,
  });
  if (!readiness.ready) {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      `Promotion READY refusée: ${readiness.blockedReasons.join("; ")}`,
      { exposeMessage: true },
    );
  }
  const { restitutionAuthorityGap } = await import("./restitution-obligations");
  const authorityGap = await restitutionAuthorityGap({
    pilotId: input.pilotId,
    projectId: input.projectId,
    body: row.body,
  });
  if (authorityGap) {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      `Promotion READY refusée: ${authorityGap}`,
      { exposeMessage: true },
    );
  }

  const recomputed = technicalContractFingerprint(row.body);
  if (recomputed !== row.fingerprint) {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      "Empreinte ≠ représentation persistée — nouvelle version requise",
      { exposeMessage: true },
    );
  }

  const readinessWithFiliation = {
    ...readiness,
    cognitiveFiliation: {
      preparationId: input.preparationId ?? null,
      workId: effectiveWorkId,
      originRevision: row.cognitiveRevision ?? null,
      qualificationRevision,
      revision: row.cognitiveRevision ?? null,
      contractId: input.contractId,
      fingerprint: row.fingerprint,
      requalifiedAt: new Date().toISOString(),
    },
  };

  const { commitContractReady } = await import("./realization-continuity");
  const committed = await commitContractReady({
    pilotId: input.pilotId,
    projectId: input.projectId,
    contractId: input.contractId,
    expectedFingerprint: row.fingerprint,
    readinessJson: JSON.stringify(readinessWithFiliation),
    wasReady,
    qualificationGuard: {
      workId: effectiveWorkId,
      qualificationRevision,
      originRevision: row.cognitiveRevision ?? null,
    },
  });
  return { ...committed, readiness: readinessWithFiliation };
}
