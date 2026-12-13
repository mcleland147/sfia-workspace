/**
 * Read-only discovery of realizations already stored for the current project.
 * Lists identities. Reads one named attempt through the existing D8 readers.
 * Availability is not conformance and not human acceptance.
 */

import { z } from "zod";
import { tool } from "@openai/agents";
import { listCursorAttempts } from "@/domains/execution/cursor-attempt-service";
import {
  readHeldProduction,
  readRealizationHandoffReport,
  readSdkOriginalReport,
  type D8EvidenceScope,
} from "@/domains/proofs/d8-evidence-read";
import {
  chargeReturnedPayload,
  consumeConsultationCall,
  refundConsultationChars,
  reserveConsultationChars,
} from "./consultation-budget";
import { recordToolSource, type ToolSourceJournal } from "./tool-source-journal";
import { TEXT_READ_MAX_CHARS } from "./text-read-window";

const PAGE = 20;

const NOT_CONFORMANCE =
  "Disponible n'est ni conforme au contrat, ni accepté par le Pilote. Un contrat préparé n'est pas une tentative terminée.";

type ListedAttempt = Awaited<ReturnType<typeof listCursorAttempts>>[number];

export function realizationDiscoveryItem(row: ListedAttempt) {
  const triple = row.live.tripleRestitution;
  const productions = (triple?.productionRefs ?? []).filter(
    (item) =>
      item.reason !== "MANIFEST_SELF_REFERENCE" &&
      item.reason !== "MANIFEST_SELF_REFERENCE_WITHOUT_SHA" &&
      item.reason !== "SDK_NATIVE_REFERENCE" &&
      Boolean(item.path?.trim()),
  );
  return {
    attemptId: row.attemptId,
    status: row.status,
    contractId: row.plan.contractId ?? null,
    contractKey: row.plan.contractKey ?? null,
    contractVersion: row.plan.contractVersion ?? null,
    contractFingerprint: row.plan.contractFingerprint ?? null,
    preparedOnly: row.status === "PREPARED",
    terminal: row.status === "COMPLETED" || row.status === "CANCELLED",
    sdkReportAvailable: Boolean(row.live.sdkOriginalReport?.originalText?.trim()) || triple?.sdk?.availability === "accessible" || triple?.sdk?.availability === "received",
    reviewHandoffAvailable: Boolean(triple?.handoffMarkdown?.trim()) || triple?.handoff?.availability === "accessible" || triple?.handoff?.availability === "received",
    productionPaths: productions.map((item) => item.path),
    updatedAt: row.updatedAt,
    distinction: NOT_CONFORMANCE,
  };
}

export async function listProjectRealizations(input: {
  pilotId: string;
  projectId: string;
  offset?: number;
  budget?: { remainingChars: number; remainingCalls?: number };
  journal?: ToolSourceJournal | null;
}) {
  if (!consumeConsultationCall(input.budget)) {
    return { total: 0, coverage: "DENIED" as const, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
  }
  const rows = await listCursorAttempts({ pilotId: input.pilotId, projectId: input.projectId });
  const ordered = [...rows].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
  const start = Number.isFinite(input.offset) ? Math.max(0, Math.floor(input.offset ?? 0)) : 0;
  const slice = ordered.slice(start, start + PAGE);
  const remaining = Math.max(0, ordered.length - (start + slice.length));
  for (const item of slice) {
    recordToolSource(input.journal, {
      kind: "REPORT",
      ref: item.attemptId,
      coverage: "DISCOVERED",
      versionOrSha: item.plan.contractFingerprint,
      notes: "tentative listée, résultat non lu",
    });
  }
  return chargeReturnedPayload(input.budget, {
    total: ordered.length,
    offset: start,
    returned: slice.length,
    remaining,
    coverage: remaining === 0 ? ("COMPLETE" as const) : ("PAGE" as const),
    ambiguous: ordered.length > 1,
    note: ordered.length > 1
      ? "Plusieurs réalisations existent. La cible du travail et les sources complémentaires sont distinctes. Tu peux lire une tentative pertinente. Demande au Pilote de choisir seulement si plusieurs cibles restent réellement plausibles."
      : ordered.length === 1
        ? "Une seule réalisation est enregistrée pour ce projet."
        : "Aucune réalisation n'est enregistrée pour ce projet.",
    items: slice.map(realizationDiscoveryItem),
  });
}

async function owned(input: { pilotId: string; projectId: string; attemptId: string }) {
  const rows = await listCursorAttempts({ pilotId: input.pilotId, projectId: input.projectId });
  return rows.find((row) => row.attemptId === input.attemptId) ?? null;
}

export async function readRecordedRealization(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
  part: "sdk" | "handoff" | "production";
  path?: string;
  offset?: number;
  maxChars?: number;
  expectedSha256?: string;
  budget?: { remainingChars: number; remainingCalls?: number };
  journal?: ToolSourceJournal | null;
}) {
  const row = await owned(input);
  if (!row) {
    return {
      found: false,
      reason: "ATTEMPT_NOT_IN_PROJECT",
      distinction: NOT_CONFORMANCE,
    };
  }
  const item = realizationDiscoveryItem(row);
  if (input.part === "production" && !input.path?.trim()) {
    return {
      found: true,
      ...item,
      coverage: "INDEX" as const,
      note: item.productionPaths.length > 1
        ? "Plusieurs productions existent. Indique le chemin à lire. Aucun chemin n'est choisi à ta place."
        : item.productionPaths.length === 0
          ? "Aucune production projet n'est enregistrée pour cette tentative."
          : "Indique ce chemin pour en lire le texte.",
    };
  }
  if (input.part === "production" && input.path && !item.productionPaths.includes(input.path)) {
    return {
      found: true,
      attemptId: row.attemptId,
      coverage: "NOT_FOUND" as const,
      reason: "PRODUCTION_NOT_ON_ATTEMPT",
      productionPaths: item.productionPaths,
      distinction: NOT_CONFORMANCE,
    };
  }
  if (!consumeConsultationCall(input.budget)) {
    return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
  }
  const reserved = reserveConsultationChars(input.budget, Math.min(TEXT_READ_MAX_CHARS + 8_000, (input.maxChars ?? TEXT_READ_MAX_CHARS) + 8_000));
  if (input.budget && reserved <= 0) {
    return {
      found: true,
      attemptId: row.attemptId,
      coverage: "DENIED" as const,
      reason: "CONSULTATION_BUDGET_EXHAUSTED",
      distinction: NOT_CONFORMANCE,
    };
  }
  const budget = {
    remainingCalls: 4,
    remainingChars: reserved,
  };
  const scope: D8EvidenceScope = {
    pilotId: input.pilotId,
    projectId: input.projectId,
    attemptId: input.attemptId,
    budget,
  };
  const request = {
    charOffset: input.offset ?? 0,
    maxChars: input.maxChars,
    expectedSha256: input.expectedSha256,
  };
  try {
    const reading =
      input.part === "sdk"
        ? await readSdkOriginalReport(scope, request)
        : input.part === "handoff"
          ? await readRealizationHandoffReport(scope, request)
          : await readHeldProduction(scope, input.path!.trim(), request);
    const payload = {
      found: true,
      attemptId: row.attemptId,
      contractId: item.contractId,
      contractVersion: item.contractVersion,
      part: input.part,
      distinction: NOT_CONFORMANCE,
      sourceRef: `realization:${row.attemptId}:${input.part}`,
      reading,
    };
    const outer = JSON.stringify(payload).length;
    const refund = Math.max(0, reserved - outer);
    refundConsultationChars(input.budget, refund);
    if (input.budget && input.budget.remainingChars <= 0) {
      recordToolSource(input.journal, {
        kind: "REPORT",
        ref: row.attemptId,
        coverage: "PARTIAL",
        versionOrSha: item.contractFingerprint,
        notes: `${input.part} lu jusqu'au solde`,
      });
    } else {
      recordToolSource(input.journal, {
        kind: "REPORT",
        ref: row.attemptId,
        coverage: "CONSULTED",
        versionOrSha: item.contractFingerprint,
        notes: `${input.part} consulté`,
      });
    }
    return { ...payload, charsCharged: Math.max(0, reserved - refund) };
  } catch (error) {
    refundConsultationChars(input.budget, reserved);
    throw error;
  }
}

export function buildRealizationDiscoveryTools(scope: {
  pilotId: string;
  projectId: string;
  budget?: { remainingChars: number; remainingCalls?: number };
  journal?: ToolSourceJournal | null;
}) {
  const listTool = tool({
    name: "list_project_realizations",
    description:
      "List realizations already stored for the current project. Read only. Returns attempt id, status, contract version and whether an SDK report, a Review Handoff or a project production is available. Availability is not conformance and not human acceptance. A prepared contract is not a finished attempt. The target of the current work and complementary sources are distinct. You may read a relevant attempt. Ask the pilot to choose only when several targets remain genuinely plausible. One page is not the whole list.",
    parameters: z.object({
      offset: z.number().int().min(0).optional(),
    }),
    execute: async (args: { offset?: number }) => listProjectRealizations({ ...scope, ...args }),
  });
  const readTool = tool({
    name: "read_recorded_realization",
    description:
      "Read one already stored result of one named attempt in the current project. Read only. part=sdk reads the SDK report, part=handoff reads the Review Handoff, part=production reads one project file and requires path. Does not dispatch, does not collect again, and does not judge conformance or acceptance. A later page repeats attemptId, part and expectedSha256.",
    parameters: z.object({
      attemptId: z.string().min(3).max(200),
      part: z.enum(["sdk", "handoff", "production"]),
      path: z.string().min(1).max(500).optional(),
      offset: z.number().int().min(0).optional(),
      maxChars: z.number().int().min(1).max(TEXT_READ_MAX_CHARS).optional(),
      expectedSha256: z.string().min(16).max(128).optional(),
    }),
    execute: async (args: {
      attemptId: string;
      part: "sdk" | "handoff" | "production";
      path?: string;
      offset?: number;
      maxChars?: number;
      expectedSha256?: string;
    }) => readRecordedRealization({ ...scope, ...args }),
  });
  return [listTool, readTool];
}
