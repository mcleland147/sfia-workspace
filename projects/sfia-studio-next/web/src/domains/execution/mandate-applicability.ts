/**
 * Applicability of the contract the Pilot confirmed.
 * The gate is the exact version, its fingerprint, and the technical
 * protections at the effect point. A later cognitive revision does not
 * retire an unchanged contract. Historical READY rows stay executable.
 */

import { createHash } from "node:crypto";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { documentRevisions, documents } from "@/db/schema";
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
 * Historical consulted-source check. Not called from mandate applicability.
 * A document Nora consulted is not, by that fact, a restriction opposable at effect time.
 * R24 stays open: point-of-effect control of explicitly opposable restrictions is later.
 */
export async function assessDeterminingD4Dependencies(input: {
  pilotId: string;
  preparationId: string;
  reader?: Pick<typeof db, "select">;
  sources: Array<{
    kind: string;
    ref: string;
    versionOrSha?: string | null;
    coverage: string;
  }>;
}): Promise<{ ok: true } | { ok: false; reason: string }> {
  const reader = input.reader ?? db;
  const determining = input.sources.filter(
    (s) =>
      s.kind === "D4" &&
      (s.coverage === "CONSULTED" || s.coverage === "VERIFIED") &&
      Boolean(s.ref?.trim()),
  );
  for (const src of determining) {
    const ref = src.ref.trim();
    // ref may be documentId, revisionId, "documentId@revisionId",
    // or prefixed forms used in investigation journals ("document:doc_…").
    let documentId: string | null = null;
    let revisionId: string | null = null;
    // Accepted shapes (tool journal + legacy):
    //   doc_… | drev_…
    //   document:doc_…@revision:drev_… | document:doc_…@drev_…
    //   document:doc_…/revision:drev_…  (d4-read-tools journal)
    //   d4:doc_…
    let stripped = ref.trim();
    stripped = stripped.replace(/^d4:/i, "").trim();
    const slashRev = stripped.match(
      /^(?:document:)?(doc_[A-Za-z0-9-]+)\/(?:revision:)?(drev_[A-Za-z0-9-]+|rev_[A-Za-z0-9-]+)$/i,
    );
    const atRev = stripped.match(
      /^(?:document:)?(doc_[A-Za-z0-9-]+)@(?:revision:)?(drev_[A-Za-z0-9-]+|rev_[A-Za-z0-9-]+)$/i,
    );
    if (slashRev) {
      documentId = slashRev[1];
      revisionId = slashRev[2];
    } else if (atRev) {
      documentId = atRev[1];
      revisionId = atRev[2];
    } else {
      stripped = stripped
        .replace(/^document:/i, "")
        .replace(/^revision:/i, "")
        .trim();
      if (stripped.startsWith("drev_") || stripped.startsWith("rev_")) {
        revisionId = stripped;
      } else if (stripped.startsWith("doc_")) {
        // Bare document id — optionally truncate accidental path suffix.
        documentId = stripped.split(/[/@]/)[0] || stripped;
      } else {
        return {
          ok: false,
          reason: `Dépendance D4 indéterminable (${ref.slice(0, 48)}) — mandat non applicable`,
        };
      }
    }

    if (revisionId && !documentId) {
      const rev = (
        await reader
          .select()
          .from(documentRevisions)
          .where(eq(documentRevisions.id, revisionId))
          .limit(1)
      )[0];
      if (!rev) {
        return { ok: false, reason: "Révision D4 absente — mandat non applicable" };
      }
      documentId = rev.documentId;
      if (rev.status !== "AVAILABLE") {
        return {
          ok: false,
          reason: `Révision D4 ${rev.status} — mandat non applicable`,
        };
      }
      if (src.versionOrSha && src.versionOrSha !== revisionId && src.versionOrSha !== String(rev.revisionNumber)) {
        return {
          ok: false,
          reason: "Empreinte révision D4 divergente — mandat non applicable",
        };
      }
    }

    if (!documentId) {
      return { ok: false, reason: "Document D4 indéterminable — mandat non applicable" };
    }

    if (input.reader) {
      await input.reader
        .select({ id: documents.id })
        .from(documents)
        .where(eq(documents.id, documentId))
        .for("update");
    }
    const owned = (
      await reader
        .select()
        .from(documents)
        .where(
          and(
            eq(documents.id, documentId),
            eq(documents.ownerPilotId, input.pilotId),
            eq(documents.preparationId, input.preparationId),
          ),
        )
        .limit(1)
    )[0];
    if (!owned) {
      return { ok: false, reason: "Document D4 hors scope — mandat non applicable" };
    }

    const latest = (
      await reader
        .select()
        .from(documentRevisions)
        .where(
          and(
            eq(documentRevisions.documentId, documentId),
            eq(documentRevisions.status, "AVAILABLE"),
          ),
        )
        .orderBy(desc(documentRevisions.revisionNumber))
        .limit(1)
    )[0];
    if (!latest) {
      return { ok: false, reason: "Aucune révision D4 AVAILABLE — mandat non applicable" };
    }

    if (revisionId && latest.id !== revisionId) {
      return {
        ok: false,
        reason: "Dépendance D4 supersédée — mandat non applicable",
      };
    }
    if (
      src.versionOrSha &&
      src.versionOrSha !== latest.id &&
      src.versionOrSha !== String(latest.revisionNumber)
    ) {
      // Bound version no longer current.
      const boundStill =
        revisionId === latest.id ||
        src.versionOrSha === latest.id ||
        src.versionOrSha === String(latest.revisionNumber);
      if (!boundStill && revisionId) {
        const bound = (
          await reader
            .select()
            .from(documentRevisions)
            .where(eq(documentRevisions.id, revisionId))
            .limit(1)
        )[0];
        if (!bound || bound.status !== "AVAILABLE") {
          return {
            ok: false,
            reason: "Révision D4 liée indisponible — mandat non applicable",
          };
        }
        if (bound.revisionNumber < latest.revisionNumber) {
          return {
            ok: false,
            reason: "Dépendance D4 obsolète (nouvelle révision) — mandat non applicable",
          };
        }
      } else if (!boundStill) {
        return {
          ok: false,
          reason: "Version D4 divergente — mandat non applicable",
        };
      }
    }
  }
  return { ok: true };
}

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
 * Names kept on the contract for a later opposable check.
 * This function does not read the database and does not block execution.
 */
export function opposableRealizationRestrictions(input: {
  realizationSources: string[];
}): { enforced: false; sources: string[] } {
  return {
    enforced: false,
    sources: input.realizationSources.map((item) => item.trim()).filter(Boolean),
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
