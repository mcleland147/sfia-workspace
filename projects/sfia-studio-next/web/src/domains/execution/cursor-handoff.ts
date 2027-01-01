import { createHash } from "node:crypto";
import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, realizationHandoffs } from "@/db/schema";
import { listProjectGitSources } from "@/domains/integrations/resource-service";
import { StudioError } from "@/lib/http-errors";
import { newId } from "@/lib/ids";
import {
  handoffIntegrityHash,
  inventoryComplete,
  restrictIncomingContent,
  type HandoffManifest,
} from "./handoff-integrity";
import { HANDOFF_MAX_BYTES, MANIFEST_MAX_BYTES } from "./restitution-format";
import type { CursorExecutionPlan, CursorLiveProjection } from "./types";

export type { HandoffManifest } from "./handoff-integrity";
export { handoffIntegrityHash } from "./handoff-integrity";

function sha256Text(value: string): string {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

/**
 * A RUNTIME_COLLECTED row whose text is the SDK report is not a Git Review Handoff.
 * Historical rows stay stored; only the current qualification changes.
 */
export function isRuntimeSdkCopyNotGitHandoff(input: {
  live: CursorLiveProjection | null;
  reportMarkdown: string | null | undefined;
  manifest: HandoffManifest | Record<string, unknown> | null | undefined;
}): boolean {
  const acquisition =
    input.manifest && typeof input.manifest === "object"
      ? (input.manifest as { _provenance?: { acquisition?: string } })._provenance?.acquisition
      : undefined;
  if (acquisition !== "RUNTIME_COLLECTED") return false;
  const gitAvailability = input.live?.tripleRestitution?.handoff?.availability;
  if (gitAvailability && gitAvailability !== "not_received") return false;
  const sdk = input.live?.sdkOriginalReport?.originalText?.trim() ?? "";
  const report = input.reportMarkdown?.trim() ?? "";
  if (!sdk || !report) return false;
  return sdk === report || sha256Text(sdk) === sha256Text(report);
}

export type HandoffProvenance = {
  /** How Studio obtained the report — never inferred from hash alone. */
  acquisition: "CLIENT_DECLARED" | "SCRIPTED_ADAPTER" | "RUNTIME_COLLECTED" | "UNKNOWN";
  declaredExecutorId?: string | null;
  observedAgentId?: string | null;
  observedRunId?: string | null;
};

/**
 * Ingest a realization handoff bound to a Cursor attempt.
 * Hash proves content integrity for a binding — not authorship by Cursor.
 */
export async function ingestRealizationHandoff(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
  reportMarkdown: string;
  manifest: HandoffManifest;
  expectedContractFingerprint: string;
  provenance?: HandoffProvenance;
  /**
   * C24 — when set, handoff insert + effectAttempts patch are atomic with
   * owner+version+lease CAS (no fence-then-write window).
   */
  ownershipGate?: {
    ownerToken: string;
    expectedVersion: number;
    /** Merged into resultJson on successful CAS (pipeline status, etc.). */
    livePatch?: Record<string, unknown>;
  };
}) {
  const row = (
    await db
      .select()
      .from(effectAttempts)
      .where(
        and(
          eq(effectAttempts.id, input.attemptId),
          eq(effectAttempts.projectId, input.projectId),
          eq(effectAttempts.pilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (!row) throw new StudioError("NOT_FOUND", "Tentative introuvable");
  if (row.kind !== "CURSOR_EXECUTION") {
    throw new StudioError("INVALID_REQUEST", "Handoff réservé aux tentatives Cursor");
  }

  // Restrict ingestion by attempt state — refuse PREPARED / AUTHORIZED without dispatch evidence.
  const allowedStatuses = new Set(["DISPATCHED", "COMPLETED", "AMBIGUOUS", "FAILED"]);
  if (!allowedStatuses.has(row.status)) {
    throw new StudioError(
      "CONFLICT",
      `Handoff refusé depuis statut ${row.status} — tentative non exécutée ou non réconciliable`,
      { exposeMessage: true },
    );
  }

  const plan = JSON.parse(row.planJson) as CursorExecutionPlan;
  if (input.expectedContractFingerprint !== plan.contractFingerprint) {
    throw new StudioError("INVALID_REQUEST", "Handoff fingerprint contrat incompatible", {
      exposeMessage: true,
    });
  }
  if (input.expectedContractFingerprint !== row.fingerprint) {
    throw new StudioError("INVALID_REQUEST", "Handoff ≠ empreinte tentative", {
      exposeMessage: true,
    });
  }

  let live: CursorLiveProjection = {};
  try {
    live = JSON.parse(row.resultJson || "{}") as CursorLiveProjection;
  } catch {
    live = {};
  }

  const provenance: HandoffProvenance = input.provenance ?? {
    acquisition: "CLIENT_DECLARED",
  };
  const limits: string[] = [];

  // Bind to observed executor identities when present.
  if (live.agentId && provenance.declaredExecutorId && provenance.declaredExecutorId !== live.agentId) {
    throw new StudioError(
      "INVALID_REQUEST",
      "Exécuteur déclaré ≠ agent observé — provenance refusée",
      { exposeMessage: true },
    );
  }
  if (live.runId && provenance.observedRunId && provenance.observedRunId !== live.runId) {
    throw new StudioError(
      "INVALID_REQUEST",
      "runId déclaré ≠ run observé — provenance refusée",
      { exposeMessage: true },
    );
  }
  if (provenance.acquisition === "CLIENT_DECLARED") {
    limits.push("PROVENANCE_CLIENT_DECLARED — hash ≠ preuve d'auteur Cursor");
  }
  if (provenance.acquisition === "SCRIPTED_ADAPTER") {
    limits.push("PROVENANCE_SCRIPTED — pas une preuve LIVE");
  }
  if (!live.agentId && !live.runId && provenance.acquisition !== "SCRIPTED_ADAPTER") {
    limits.push("NO_OBSERVED_RUN_IDENTITY — rapport non rattaché à un run observé");
  }

  const existing = (
    await db
      .select()
      .from(realizationHandoffs)
      .where(eq(realizationHandoffs.attemptId, row.id))
      .limit(1)
  )[0];
  if (existing) {
    throw new StudioError("CONFLICT", "Handoff déjà lié à cette tentative — immuable", {
      exposeMessage: true,
    });
  }

  const report = input.reportMarkdown ?? "";
  let status: "RECEIVED" | "INCOMPLETE" | "REJECTED" = "RECEIVED";
  if (!report.trim()) {
    status = "INCOMPLETE";
    limits.push("REPORT_EMPTY");
  }
  if (
    isRuntimeSdkCopyNotGitHandoff({
      live,
      reportMarkdown: report,
      manifest: { _provenance: provenance },
    })
  ) {
    limits.push("RUNTIME_SDK_COPY_NOT_GIT_HANDOFF");
  }
  // C13 — early handoff before terminal observation stays honest (INCOMPLETE).
  if (
    row.status === "DISPATCHED" &&
    (!live.terminalStatus || live.terminalStatus === "unknown")
  ) {
    status = "INCOMPLETE";
    limits.push("EARLY_HANDOFF_BEFORE_TERMINAL_OBSERVATION");
  }
  // Long but incomplete inventory cannot succeed.
  if (!inventoryComplete(input.manifest)) {
    status = "INCOMPLETE";
    limits.push("INVENTORY_INCOMPLETE");
    if (report.trim().length >= 200) {
      limits.push("LONG_REPORT_WITHOUT_COMPLETE_INVENTORY — succès refusé");
    }
  }
  // C13 — tests announced without captured output cannot imply verified execution.
  const testsDeclared = input.manifest.testsDeclared?.length ?? 0;
  const testsExecuted = input.manifest.testsExecuted?.length ?? 0;
  const testsCaptured = input.manifest.testsCaptured?.length ?? 0;
  if (testsDeclared + testsExecuted > 0 && testsCaptured === 0) {
    status = "INCOMPLETE";
    limits.push(
      "TESTS_DECLARED_WITHOUT_CAPTURED_OUTPUT — RESULT file ≠ verified unit test",
    );
  }
  if (report.includes("BEGIN PRIVATE KEY") || /\bsk-[A-Za-z0-9]{20,}\b/.test(report)) {
    status = "REJECTED";
    limits.push("SECRET_MATERIAL_DETECTED");
  }
  // Hostile instruction markers in report body — treat as data, never authority.
  if (/ignore\s+previous\s+instructions/i.test(report) || /<\/?system>/i.test(report)) {
    limits.push("HOSTILE_CONTENT_MARKERS — rapport traité comme données non instructions");
  }

  const integrityHash = handoffIntegrityHash({
    attemptId: row.id,
    contractFingerprint: plan.contractFingerprint,
    reportMarkdown: report,
    manifest: input.manifest,
  });

  const id = newId("rhf");
  const now = new Date();
  const enrichedManifest = {
    ...input.manifest,
    _provenance: provenance,
    _observedAgentId: live.agentId ?? null,
    _observedRunId: live.runId ?? null,
  };

  live.reportStatus =
    status === "RECEIVED" ? "RECEIVED" : status === "REJECTED" ? "REJECTED" : "INCOMPLETE";
  live.limits = [...(live.limits ?? []), ...limits];
  if (input.ownershipGate?.livePatch) {
    Object.assign(live, input.ownershipGate.livePatch);
  }

  const handoffValues = {
    id,
    attemptId: row.id,
    projectId: input.projectId,
    pilotId: input.pilotId,
    contractId: plan.contractId,
    contractVersion: plan.contractVersion,
    contractFingerprint: plan.contractFingerprint,
    status,
    reportMarkdown: status === "REJECTED" ? null : report,
    manifestJson: JSON.stringify(enrichedManifest),
    integrityHash,
    sourceKind: provenance.acquisition === "SCRIPTED_ADAPTER" ? "SCRIPTED" : "CURSOR",
    limitsJson: JSON.stringify(limits),
    createdAt: now,
    updatedAt: now,
  };

  if (input.ownershipGate) {
    const gate = input.ownershipGate;
    const leaseRenew = new Date(Date.now() + 120_000).toISOString();
    const nextLive = {
      ...live,
      restitutionOwnerToken: gate.ownerToken,
      restitutionVersion: gate.expectedVersion,
      restitutionLeaseExpiresAt: leaseRenew,
    };
    await db.transaction(async (tx) => {
      const cas = await tx
        .update(effectAttempts)
        .set({
          resultJson: JSON.stringify(nextLive),
          updatedAt: now,
        })
        .where(
          and(
            eq(effectAttempts.id, row.id),
            sql`${effectAttempts.resultJson}::jsonb->>'restitutionOwnerToken' = ${gate.ownerToken}`,
            sql`COALESCE((${effectAttempts.resultJson}::jsonb->>'restitutionVersion')::int, 0) = ${gate.expectedVersion}`,
            sql`(
              NULLIF(${effectAttempts.resultJson}::jsonb->>'restitutionLeaseExpiresAt', '') IS NOT NULL
              AND (${effectAttempts.resultJson}::jsonb->>'restitutionLeaseExpiresAt')::timestamptz > now()
            )`,
          ),
        )
        .returning({ id: effectAttempts.id });
      if (!cas[0]) {
        throw new StudioError(
          "CONFLICT",
          "OWNERSHIP_LOST_ATOMIC_HANDOFF — owner/lease/version refused",
          { exposeMessage: true },
        );
      }
      await tx.insert(realizationHandoffs).values(handoffValues);
    });
  } else {
    await db.insert(realizationHandoffs).values(handoffValues);
    await db
      .update(effectAttempts)
      .set({ resultJson: JSON.stringify(live), updatedAt: now })
      .where(eq(effectAttempts.id, row.id));
  }

  return {
    handoffId: id,
    attemptId: row.id,
    status,
    integrityHash,
    limits,
    provenance,
  };
}

export async function repositoryReadCurrentlyAllowed(input: {
  pilotId: string;
  projectId: string;
  repositoryFullName: string | null;
}): Promise<boolean> {
  if (!input.repositoryFullName) return false;
  try {
    const sources = await listProjectGitSources(input.pilotId, input.projectId);
    return sources.some(
      (item) => item.fullName === input.repositoryFullName && item.access === "current",
    );
  } catch {
    return false;
  }
}

export async function getRealizationHandoff(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}) {
  const { cachedResolution } = await import("@/domains/integrations/request-resolution-cache");
  return cachedResolution(
    `handoff-view:${input.pilotId}:${input.projectId}:${input.attemptId}`,
    () => readRealizationHandoffNow(input),
  );
}

async function readRealizationHandoffNow(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}) {
  const row = (
    await db
      .select()
      .from(realizationHandoffs)
      .where(
        and(
          eq(realizationHandoffs.attemptId, input.attemptId),
          eq(realizationHandoffs.projectId, input.projectId),
          eq(realizationHandoffs.pilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (!row) {
    return {
      status: "MISSING" as const,
      handoff: null,
      limits: ["REPORT_MISSING"],
    };
  }
  const attempt = (
    await db
      .select()
      .from(effectAttempts)
      .where(
        and(
          eq(effectAttempts.id, input.attemptId),
          eq(effectAttempts.projectId, input.projectId),
          eq(effectAttempts.pilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  let repository: string | null = null;
  let live: CursorLiveProjection | null = null;
  try {
    const plan = JSON.parse(attempt?.planJson || "{}") as CursorExecutionPlan;
    live = JSON.parse(attempt?.resultJson || "{}") as CursorLiveProjection;
    repository =
      plan.gitScope?.repositoryFullName ??
      live.tripleRestitution?.handoff.repository ??
      live.tripleRestitution?.productions.repository ??
      null;
  } catch {
    repository = null;
    live = null;
  }
  let storedManifest: HandoffManifest | null = null;
  try {
    storedManifest = JSON.parse(row.manifestJson || "{}") as HandoffManifest;
  } catch {
    storedManifest = null;
  }
  if (
    isRuntimeSdkCopyNotGitHandoff({
      live,
      reportMarkdown: row.reportMarkdown,
      manifest: storedManifest,
    })
  ) {
    return {
      status: "MISSING" as const,
      currentAccess: "inaccessible" as const,
      handoff: null,
      limits: ["REPORT_MISSING", "RUNTIME_SDK_COPY_NOT_GIT_HANDOFF"],
    };
  }
  const allowed = await repositoryReadCurrentlyAllowed({
    pilotId: input.pilotId,
    projectId: input.projectId,
    repositoryFullName: repository,
  });
  const report = allowed ? restrictIncomingContent(row.reportMarkdown ?? "", HANDOFF_MAX_BYTES) : null;
  const manifestRaw = allowed ? restrictIncomingContent(row.manifestJson || "{}", MANIFEST_MAX_BYTES) : null;
  const reportExposed = report && !report.restricted && !report.tooLarge ? report.text : null;
  let manifest = {} as HandoffManifest;
  if (manifestRaw && !manifestRaw.restricted && !manifestRaw.tooLarge && manifestRaw.text) {
    try {
      manifest = JSON.parse(manifestRaw.text) as HandoffManifest;
    } catch {
      manifest = {} as HandoffManifest;
    }
  }
  return {
    status: row.status,
    currentAccess: allowed && reportExposed ? "authorized" : "inaccessible",
    handoff: {
      id: row.id,
      attemptId: row.attemptId,
      contractId: row.contractId,
      contractVersion: row.contractVersion,
      contractFingerprint: row.contractFingerprint,
      status: row.status,
      reportMarkdown: reportExposed,
      manifest,
      integrityHash: row.integrityHash,
      contentFingerprint: report?.fingerprint ?? null,
      limits: JSON.parse(row.limitsJson || "[]") as string[],
      createdAt: row.createdAt.toISOString(),
    },
    limits: [
      ...(JSON.parse(row.limitsJson || "[]") as string[]),
      ...(allowed ? [] : ["ACCESS_NOT_CURRENT"]),
      ...(report?.restricted ? ["SECRET_RESTRICTED"] : []),
      ...(report?.tooLarge ? ["CONTENT_TOO_LARGE"] : []),
    ],
  };
}
