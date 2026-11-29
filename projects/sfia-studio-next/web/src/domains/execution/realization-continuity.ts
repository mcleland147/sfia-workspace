/**
 * D7 — intervention identity and contract version continuity.
 * One transaction covers the intervention, the version and its filiation.
 * A browser or model reference is checked, never trusted as authority.
 */

import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db/client";
import {
  effectAttempts,
  realizationInterventions,
  technicalContracts,
} from "@/db/schema";
import { StudioError } from "@/lib/http-errors";
import { newId } from "@/lib/ids";
import type { TechnicalContractBody } from "./types";
import { instructionFingerprint } from "./technical-contract-fingerprint";
import type { ContractReadiness } from "./technical-contract";

export type ContinuityOutcome = "CREATED" | "UNCHANGED" | "REPLAYED";

export type PersistedContractVersion = {
  contractId: string;
  contractKey: string;
  version: number;
  fingerprint: string;
  instructionFingerprint: string;
  status: "READY" | "DRAFT";
  readiness: ContractReadiness | null;
  cognitiveWorkId: string | null;
  cognitiveRevision: number | null;
  interventionId: string | null;
  correctsContractId: string | null;
  originAttemptId: string | null;
  outcome: ContinuityOutcome;
};

type ContractRow = typeof technicalContracts.$inferSelect;

function isUniqueViolation(error: unknown): boolean {
  const seen = new Set<unknown>();
  let current: unknown = error;
  while (current && typeof current === "object" && !seen.has(current)) {
    seen.add(current);
    const code = (current as { code?: string }).code;
    if (code === "23505") return true;
    current = (current as { cause?: unknown }).cause;
  }
  return false;
}

function readinessOf(row: ContractRow): ContractReadiness | null {
  if (!row.readinessJson) return null;
  try {
    return JSON.parse(row.readinessJson) as ContractReadiness;
  } catch {
    return null;
  }
}

function toPersisted(row: ContractRow, outcome: ContinuityOutcome): PersistedContractVersion {
  return {
    contractId: row.id,
    contractKey: row.contractKey,
    version: row.version,
    fingerprint: row.fingerprint,
    instructionFingerprint: instructionFingerprint(row.instructionText),
    status: row.status === "READY" ? "READY" : "DRAFT",
    readiness: readinessOf(row),
    cognitiveWorkId: row.cognitiveWorkId ?? null,
    cognitiveRevision: row.cognitiveRevision ?? null,
    interventionId: row.interventionId ?? null,
    correctsContractId: row.correctsContractId ?? null,
    originAttemptId: row.originAttemptId ?? null,
    outcome,
  };
}

async function latestVersion(
  tx: Pick<typeof db, "select">,
  projectId: string,
  contractKey: string,
) {
  const row = (
    await tx
      .select({ version: technicalContracts.version })
      .from(technicalContracts)
      .where(
        and(
          eq(technicalContracts.projectId, projectId),
          eq(technicalContracts.contractKey, contractKey),
        ),
      )
      .orderBy(desc(technicalContracts.version))
      .limit(1)
  )[0];
  return row?.version ?? null;
}

export async function contractVersionIsCurrent(input: {
  projectId: string;
  contractKey: string;
  version: number;
}) {
  const current = await latestVersion(db, input.projectId, input.contractKey);
  return current != null && current === input.version;
}

export async function assertCurrentContractVersion(input: {
  projectId: string;
  contractKey: string;
  version: number;
}) {
  const current = await contractVersionIsCurrent(input);
  if (!current) {
    throw new StudioError(
      "CONFLICT",
      "Version historique — elle ne peut plus être qualifiée ni exécutée",
      { exposeMessage: true },
    );
  }
}

export async function resolvePreparationContractKey(input: {
  pilotId: string;
  projectId: string;
  preparationId: string;
  contractKey?: string | null;
}): Promise<{ contractKey: string | null; interventionId: string | null; ambiguous: boolean }> {
  if (input.contractKey?.trim()) {
    const row = (
      await db
        .select({
          contractKey: technicalContracts.contractKey,
          interventionId: technicalContracts.interventionId,
          projectId: technicalContracts.projectId,
          pilotId: technicalContracts.pilotId,
        })
        .from(technicalContracts)
        .where(eq(technicalContracts.contractKey, input.contractKey.trim()))
        .limit(1)
    )[0];
    if (row && (row.projectId !== input.projectId || row.pilotId !== input.pilotId)) {
      throw new StudioError("NOT_FOUND", "Contrat technique introuvable");
    }
    return {
      contractKey: input.contractKey.trim(),
      interventionId: row?.interventionId ?? null,
      ambiguous: false,
    };
  }
  const rows = await db
    .select({
      contractKey: technicalContracts.contractKey,
      interventionId: technicalContracts.interventionId,
    })
    .from(technicalContracts)
    .where(
      and(
        eq(technicalContracts.projectId, input.projectId),
        eq(technicalContracts.pilotId, input.pilotId),
        eq(technicalContracts.preparationId, input.preparationId),
      ),
    );
  const keys = [...new Set(rows.map((row) => row.contractKey))];
  if (keys.length > 1) return { contractKey: null, interventionId: null, ambiguous: true };
  if (keys.length === 0) return { contractKey: null, interventionId: null, ambiguous: false };
  return {
    contractKey: keys[0]!,
    interventionId: rows.find((row) => row.contractKey === keys[0])?.interventionId ?? null,
    ambiguous: false,
  };
}

export async function persistRealizationContractVersion(input: {
  pilotId: string;
  projectId: string;
  preparationId?: string | null;
  contractKey: string;
  body: TechnicalContractBody;
  fingerprint: string;
  status: "DRAFT" | "READY";
  readiness: ContractReadiness;
  sourceTurnCommandId?: string | null;
  cognitiveWorkId?: string | null;
  cognitiveRevision?: number | null;
  continuityOperationId?: string | null;
  basedOnContractId?: string | null;
  interventionId?: string | null;
  interventionTitle?: string | null;
  interventionObjective?: string | null;
  correctsContractId?: string | null;
  originAttemptId?: string | null;
}): Promise<PersistedContractVersion> {
  const lockKey = `${input.projectId}:${input.contractKey}`;
  try {
    return await writeVersion(input, lockKey);
  } catch (error) {
    if (!isUniqueViolation(error)) throw error;
    return await writeVersion(input, lockKey);
  }
}

async function writeVersion(
  input: {
    pilotId: string;
    projectId: string;
    preparationId?: string | null;
    contractKey: string;
    body: TechnicalContractBody;
    fingerprint: string;
    status: "DRAFT" | "READY";
    readiness: ContractReadiness;
    sourceTurnCommandId?: string | null;
    cognitiveWorkId?: string | null;
    cognitiveRevision?: number | null;
    continuityOperationId?: string | null;
    basedOnContractId?: string | null;
    interventionId?: string | null;
    interventionTitle?: string | null;
    interventionObjective?: string | null;
    correctsContractId?: string | null;
    originAttemptId?: string | null;
  },
  lockKey: string,
): Promise<PersistedContractVersion> {
  return db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${lockKey}))`);

    if (input.continuityOperationId) {
      const replay = (
        await tx
          .select()
          .from(technicalContracts)
          .where(
            and(
              eq(technicalContracts.projectId, input.projectId),
              eq(technicalContracts.pilotId, input.pilotId),
              eq(technicalContracts.continuityOperationId, input.continuityOperationId),
            ),
          )
          .limit(1)
      )[0];
      if (replay) return toPersisted(replay, "REPLAYED");
    }

    const latest = (
      await tx
        .select()
        .from(technicalContracts)
        .where(
          and(
            eq(technicalContracts.projectId, input.projectId),
            eq(technicalContracts.contractKey, input.contractKey),
          ),
        )
        .orderBy(desc(technicalContracts.version))
        .limit(1)
    )[0];

    if (latest && latest.pilotId !== input.pilotId) {
      throw new StudioError("NOT_FOUND", "Contrat technique introuvable");
    }

    if (latest && latest.fingerprint === input.fingerprint) {
      return toPersisted(latest, "UNCHANGED");
    }

    if (latest && input.basedOnContractId && input.basedOnContractId !== latest.id) {
      throw new StudioError(
        "CONFLICT",
        "Révision demandée depuis une version qui n'est plus la version courante",
        { exposeMessage: true },
      );
    }

    let interventionId = input.interventionId ?? latest?.interventionId ?? null;
    let correctsContractId = input.correctsContractId ?? latest?.correctsContractId ?? null;
    const originAttemptId = input.originAttemptId ?? latest?.originAttemptId ?? null;

    if (input.correctsContractId && !latest) {
      const origin = (
        await tx
          .select()
          .from(technicalContracts)
          .where(
            and(
              eq(technicalContracts.id, input.correctsContractId),
              eq(technicalContracts.projectId, input.projectId),
              eq(technicalContracts.pilotId, input.pilotId),
            ),
          )
          .limit(1)
      )[0];
      if (!origin) throw new StudioError("NOT_FOUND", "Contrat d'origine introuvable");
      if (origin.contractKey === input.contractKey) {
        throw new StudioError(
          "INVALID_REQUEST",
          "Un contrat correctif est un nouveau contrat, pas une version du même",
          { exposeMessage: true },
        );
      }
      if (!origin.interventionId) {
        throw new StudioError(
          "AMBIGUOUS",
          "Le contrat d'origine n'a pas d'intervention qualifiée",
          { exposeMessage: true },
        );
      }
      if (input.interventionId && input.interventionId !== origin.interventionId) {
        throw new StudioError(
          "CONFLICT",
          "Le contrat correctif doit rester dans l'intervention d'origine",
          { exposeMessage: true },
        );
      }
      interventionId = origin.interventionId;
      correctsContractId = origin.id;
    }

    if (latest && !latest.interventionId) {
      throw new StudioError(
        "AMBIGUOUS",
        "Contrat historique sans intervention — rattachement non inventé",
        { exposeMessage: true },
      );
    }

    if (input.originAttemptId) {
      const attempt = (
        await tx
          .select({ id: effectAttempts.id })
          .from(effectAttempts)
          .where(
            and(
              eq(effectAttempts.id, input.originAttemptId),
              eq(effectAttempts.projectId, input.projectId),
              eq(effectAttempts.pilotId, input.pilotId),
            ),
          )
          .limit(1)
      )[0];
      if (!attempt) throw new StudioError("NOT_FOUND", "Tentative d'origine introuvable");
    }

    if (!interventionId) {
      interventionId = newId("riv");
      const now = new Date();
      await tx.insert(realizationInterventions).values({
        id: interventionId,
        projectId: input.projectId,
        ownerPilotId: input.pilotId,
        title: (input.interventionTitle || input.body.title || "Réalisation").slice(0, 200),
        objective: (
          input.interventionObjective ||
          input.body.volets.mission ||
          input.body.engagements.willDo
        ).slice(0, 2000),
        status: "OPEN",
        createdAt: now,
        updatedAt: now,
      });
    } else {
      const intervention = (
        await tx
          .select()
          .from(realizationInterventions)
          .where(eq(realizationInterventions.id, interventionId))
          .limit(1)
      )[0];
      if (
        !intervention ||
        intervention.projectId !== input.projectId ||
        intervention.ownerPilotId !== input.pilotId
      ) {
        throw new StudioError("NOT_FOUND", "Intervention introuvable");
      }
      if (intervention.status !== "OPEN") {
        throw new StudioError("CONFLICT", "Intervention clôturée", { exposeMessage: true });
      }
      if (latest?.interventionId && latest.interventionId !== intervention.id) {
        throw new StudioError(
          "CONFLICT",
          "Les versions d'un contrat restent dans la même intervention",
          { exposeMessage: true },
        );
      }
    }

    const id = newId("tctr");
    const now = new Date();
    await tx.insert(technicalContracts).values({
      id,
      projectId: input.projectId,
      pilotId: input.pilotId,
      preparationId: input.preparationId ?? latest?.preparationId ?? null,
      contractKey: input.contractKey,
      version: (latest?.version ?? 0) + 1,
      fingerprint: input.fingerprint,
      status: input.status,
      title: input.body.title,
      engagementsJson: JSON.stringify(input.body.engagements),
      voletsJson: JSON.stringify(input.body.volets),
      instructionText: input.body.instructionText,
      risksJson: JSON.stringify(input.body.risks),
      exclusionsJson: JSON.stringify(input.body.exclusions),
      acceptanceJson: JSON.stringify(input.body.acceptance),
      executorJson: JSON.stringify(input.body.executor),
      stopConditionsJson: JSON.stringify(input.body.stopConditions),
      reversibilityLimitsJson: JSON.stringify(input.body.reversibilityLimits ?? []),
      gitScopeJson: input.body.gitScope ? JSON.stringify(input.body.gitScope) : null,
      readinessJson: JSON.stringify({
        ...input.readiness,
        cognitiveFiliation: {
          workId: input.cognitiveWorkId ?? null,
          revision: input.cognitiveRevision ?? null,
          preparationId: input.preparationId ?? null,
        },
      }),
      sourceTurnCommandId: input.sourceTurnCommandId ?? null,
      supersedesContractId: latest?.id ?? null,
      cognitiveWorkId: input.cognitiveWorkId ?? null,
      cognitiveRevision: input.cognitiveRevision ?? null,
      interventionId,
      continuityOperationId: input.continuityOperationId ?? null,
      correctsContractId,
      originAttemptId,
      createdAt: now,
      updatedAt: now,
    });

    const stored = (
      await tx.select().from(technicalContracts).where(eq(technicalContracts.id, id)).limit(1)
    )[0];
    if (!stored) throw new StudioError("INTERNAL", "Version contractuelle non relue");
    return toPersisted(stored, "CREATED");
  });
}

export async function listRealizationInterventions(input: {
  pilotId: string;
  projectId: string;
}) {
  const interventions = await db
    .select()
    .from(realizationInterventions)
    .where(
      and(
        eq(realizationInterventions.projectId, input.projectId),
        eq(realizationInterventions.ownerPilotId, input.pilotId),
      ),
    )
    .orderBy(desc(realizationInterventions.createdAt));
  const contracts = await db
    .select({
      id: technicalContracts.id,
      contractKey: technicalContracts.contractKey,
      version: technicalContracts.version,
      status: technicalContracts.status,
      fingerprint: technicalContracts.fingerprint,
      interventionId: technicalContracts.interventionId,
      supersedesContractId: technicalContracts.supersedesContractId,
      correctsContractId: technicalContracts.correctsContractId,
      originAttemptId: technicalContracts.originAttemptId,
    })
    .from(technicalContracts)
    .where(
      and(
        eq(technicalContracts.projectId, input.projectId),
        eq(technicalContracts.pilotId, input.pilotId),
      ),
    )
    .orderBy(desc(technicalContracts.version));
  return interventions.map((intervention) => ({
    id: intervention.id,
    title: intervention.title,
    objective: intervention.objective,
    status: intervention.status,
    closedAt: intervention.closedAt?.toISOString() ?? null,
    closedByPilotId: intervention.closedByPilotId,
    closureNote: intervention.closureNote,
    contracts: contracts.filter((contract) => contract.interventionId === intervention.id),
  }));
}

export async function closeRealizationIntervention(input: {
  pilotId: string;
  projectId: string;
  interventionId: string;
  note?: string | null;
}) {
  const current = (
    await db
      .select()
      .from(realizationInterventions)
      .where(
        and(
          eq(realizationInterventions.id, input.interventionId),
          eq(realizationInterventions.projectId, input.projectId),
          eq(realizationInterventions.ownerPilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (!current) throw new StudioError("NOT_FOUND", "Intervention introuvable");
  if (current.status === "CLOSED") {
    return { interventionId: current.id, status: "CLOSED" as const, idempotent: true };
  }
  const now = new Date();
  await db
    .update(realizationInterventions)
    .set({
      status: "CLOSED",
      closedAt: now,
      closedByPilotId: input.pilotId,
      closureNote: input.note?.slice(0, 500) ?? null,
      updatedAt: now,
    })
    .where(eq(realizationInterventions.id, current.id));
  return { interventionId: current.id, status: "CLOSED" as const, idempotent: false };
}
