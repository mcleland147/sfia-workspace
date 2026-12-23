/**
 * Read-only discovery of realizations already stored for the current project.
 * Lists identities. Reads one named attempt through the existing D8 readers.
 * Availability is not conformance and not human acceptance.
 */

import { createHash } from "node:crypto";
import { z } from "zod";
import { defineObservedReadTool } from "./activity-purpose";
import { listCursorAttempts } from "@/domains/execution/cursor-attempt-service";
import { restrictIncomingContent } from "@/domains/execution/handoff-integrity";
import { PRODUCTION_MAX_BYTES } from "@/domains/execution/restitution-format";
import {
  readRealizationHandoffReport,
  readSdkOriginalReport,
  type D8EvidenceScope,
} from "@/domains/proofs/d8-evidence-read";
import { listProjectGitSources, readGitFile } from "@/domains/integrations/resource-service";
import { declaredCommitGap, parseDeclaredGitPieces } from "@/domains/execution/restitution-format";
import { productionRefConsultable, resolveProductionReadTarget } from "@/domains/execution/attempt-observation";
import { observeAttemptBusinessTitle, observeAttemptBusinessTitles } from "@/domains/proofs/realization-bilan";
import {
  chargeReturnedPayload,
  consumeConsultationCall,
  noteConsultationBoundary,
  refundConsultationChars,
  reserveConsultationChars,
  settleTextConsultation,
} from "./consultation-budget";
import { recordToolSource, type ToolSourceJournal } from "./tool-source-journal";
import { TEXT_READ_MAX_CHARS } from "./text-read-window";

const PAGE = 20;

const NOT_CONFORMANCE =
  "Disponible n'est ni conforme au contrat, ni accepté par le Pilote. Un contrat préparé n'est pas une tentative terminée.";

type ListedAttempt = Awaited<ReturnType<typeof listCursorAttempts>>[number];

/** Declared production that the owner could not attest. The commit is not repaired. */
function declaredUnverifiedProductions(row: ListedAttempt): Array<{ path: string; reason: string }> {
  const stored = (row.live.tripleRestitution?.productionRefs ?? [])
    .filter((item) => item.path && (item.availability === "rejected" || !item.commitSha))
    .map((item) => ({ path: item.path, reason: item.reason ?? "COMMIT_SHA_INVALID" }));
  const text = row.live.sdkOriginalReport?.originalText ?? "";
  if (!text.trim() || row.live.sdkOriginalReport?.secretRestricted) return stored;
  const declared = parseDeclaredGitPieces(text)
    .filter((piece) => piece.role === "production" && !piece.commit)
    .map((piece) => ({
      path: piece.path,
      reason: piece.path.includes("..") ? "PATH_UNSAFE" : declaredCommitGap(piece.declaredCommit) ?? "COMMIT_SHA_INVALID",
    }));
  const merged = [...stored];
  for (const item of declared) {
    if (!merged.some((seen) => seen.path === item.path)) merged.push(item);
  }
  return merged;
}

export function realizationDiscoveryItem(row: ListedAttempt) {
  const triple = row.live.tripleRestitution;
  const productions = (triple?.productionRefs ?? []).filter(
    (item) =>
      item.reason !== "MANIFEST_SELF_REFERENCE" &&
      item.reason !== "MANIFEST_SELF_REFERENCE_WITHOUT_SHA" &&
      item.reason !== "SDK_NATIVE_REFERENCE" &&
      Boolean(item.path?.trim()),
  );
  const productionPaths = [...new Set(
    productions.filter((item) => productionRefConsultable(item)).map((item) => item.path),
  )];
  const declaredUnverified = declaredUnverifiedProductions(row);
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
    productionPaths,
    productionIdentities: productions.map((item) => ({
      repository: item.repository ?? null,
      commitSha: item.commitSha ?? null,
      path: item.path,
      availability: item.availability ?? null,
      reason: item.reason ?? null,
      consultable: productionRefConsultable(item),
    })),
    declaredUnverified,
    updatedAt: row.updatedAt,
    distinction: NOT_CONFORMANCE,
  };
}

export async function listProjectRealizations(input: {
  pilotId: string;
  projectId: string;
  offset?: number;
  budget?: { remainingChars: number; remainingCalls?: number; readBoundaries?: Array<{ sourceRef: string; fingerprint: string; nextOffset: number }> };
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
  const charged = chargeReturnedPayload(input.budget, {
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
  if (charged.coverage !== "DENIED") {
    let titles = new Map<string, string>();
    if (input.journal) {
      try {
        titles = await observeAttemptBusinessTitles({
          pilotId: input.pilotId,
          projectId: input.projectId,
          attemptIds: slice.map((item) => item.attemptId),
        });
      } catch {
        titles = new Map();
      }
    }
    for (const item of slice) {
      recordToolSource(input.journal, {
        kind: "REPORT",
        ref: item.attemptId,
        coverage: "DISCOVERED",
        title: titles.get(item.attemptId),
        versionOrSha: item.plan.contractFingerprint,
        notes: "tentative listée, résultat non lu",
        executedOperation: "list_project_realizations",
      });
    }
  }
  return charged;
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
  budget?: { remainingChars: number; remainingCalls?: number; readBoundaries?: Array<{ sourceRef: string; fingerprint: string; nextOffset: number }> };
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
    if (!consumeConsultationCall(input.budget)) {
      return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
    }
    return chargeReturnedPayload(input.budget, {
      found: true,
      attemptId: item.attemptId,
      coverage: "INDEX" as const,
      productionPaths: item.productionPaths,
      note: item.productionPaths.length > 1
        ? "Plusieurs productions existent. Indique le chemin à lire. Aucun chemin n'est choisi à ta place."
        : item.productionPaths.length === 0
          ? "Aucune production projet n'est enregistrée pour cette tentative."
          : "Indique ce chemin pour en lire le texte.",
      distinction: NOT_CONFORMANCE,
    });
  }
  if (input.part === "production" && input.path) {
    const target = resolveProductionReadTarget(
      row.live.tripleRestitution?.productionRefs ?? [],
      input.path,
    );
    if (target.kind !== "ready") {
      if (!consumeConsultationCall(input.budget)) {
        return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
      }
      return chargeReturnedPayload(input.budget, {
        found: true,
        attemptId: row.attemptId,
        coverage: target.kind === "ambiguous" ? "AMBIGUOUS" : "NOT_FOUND",
        reason: target.kind === "ambiguous" ? "PRODUCTION_IDENTITY_AMBIGUOUS" : target.reason,
        path: input.path,
        identities: target.kind === "ambiguous" ? target.identities : undefined,
        consulted: false,
        distinction: NOT_CONFORMANCE,
      });
    }
  }
  if (input.part === "production" && input.path && !item.productionPaths.includes(input.path)) {
    if (!consumeConsultationCall(input.budget)) {
      return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
    }
    return chargeReturnedPayload(input.budget, {
      found: true,
      attemptId: row.attemptId,
      coverage: "NOT_FOUND" as const,
      reason: "PRODUCTION_NOT_ON_ATTEMPT",
      distinction: NOT_CONFORMANCE,
    });
  }
  if (!consumeConsultationCall(input.budget)) {
    return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
  }
  const sourceRefForBudget = input.part === "production" && input.path
    ? `realization:${row.attemptId}:production:${input.path}`
    : `realization:${row.attemptId}:${input.part}`;
  const reserved = reserveConsultationChars(input.budget, Math.min(TEXT_READ_MAX_CHARS + 8_000, (input.maxChars ?? TEXT_READ_MAX_CHARS) + 8_000));
  if (input.budget && reserved <= 0) {
    const prior = input.budget.readBoundaries?.find((item) => item.sourceRef === sourceRefForBudget);
    if (prior) {
      noteConsultationBoundary(input.budget, {
        sourceRef: sourceRefForBudget,
        fingerprint: prior.fingerprint,
        nextOffset: input.offset ?? 0,
      });
    }
    return {
      found: true,
      attemptId: row.attemptId,
      coverage: "DENIED" as const,
      reason: "CONSULTATION_BUDGET_EXHAUSTED",
      sourceRef: sourceRefForBudget,
      fingerprint: prior?.fingerprint ?? null,
      nextCharOffset: input.offset ?? 0,
      charsCharged: 0,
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
  let budgetSettled = false;
  try {
    const reading =
      input.part === "sdk"
        ? await readSdkOriginalReport(scope, request)
        : input.part === "handoff"
          ? await readRealizationHandoffReport(scope, request)
          : await readRecordedProductionFile({
              pilotId: input.pilotId,
              projectId: input.projectId,
              row,
              path: input.path!.trim(),
              request,
            });
    const readingRecord = reading as {
      coverage?: string;
      reason?: string;
      contentSha256?: string;
      nextCharOffset?: number | null;
      charOffset?: number;
      charsReturned?: number;
    };
    if (
      input.budget &&
      readingRecord.coverage === "DENIED" &&
      /BUDGET|EXHAUSTED/i.test(readingRecord.reason ?? "")
    ) {
      const prior = input.budget.readBoundaries?.find((item) => item.sourceRef === sourceRefForBudget);
      const fingerprint = readingRecord.contentSha256 ?? prior?.fingerprint;
      if (fingerprint) {
        noteConsultationBoundary(input.budget, {
          sourceRef: sourceRefForBudget,
          fingerprint,
          nextOffset: input.offset ?? 0,
        });
      }
    }
    const sourceRef = input.part === "production" && input.path
      ? `realization:${row.attemptId}:production:${input.path}`
      : `realization:${row.attemptId}:${input.part}`;
    const payload = {
      found: true,
      attemptId: row.attemptId,
      contractId: item.contractId,
      contractVersion: item.contractVersion,
      part: input.part,
      path: input.path ?? null,
      distinction: NOT_CONFORMANCE,
      sourceRef,
      reading,
    };
    const outer = JSON.stringify(payload).length;
    if (input.budget && outer > reserved) {
      refundConsultationChars(input.budget, reserved);
      budgetSettled = true;
      const nextOffset = input.offset ?? 0;
      if (readingRecord.contentSha256) {
        noteConsultationBoundary(input.budget, {
          sourceRef,
          fingerprint: readingRecord.contentSha256,
          nextOffset,
        });
      }
      return {
        found: true,
        attemptId: row.attemptId,
        coverage: "DENIED" as const,
        reason: "CONSULTATION_BUDGET_EXHAUSTED",
        sourceRef,
        fingerprint: readingRecord.contentSha256 ?? null,
        nextCharOffset: readingRecord.charOffset ?? null,
        charsCharged: 0,
        distinction: NOT_CONFORMANCE,
      };
    }
    const refund = Math.max(0, reserved - outer);
    refundConsultationChars(input.budget, refund);
    budgetSettled = true;
    const observed = readingRecord.coverage === "PARTIAL"
      ? "PARTIAL"
      : readingRecord.coverage === "CONSULTED" || readingRecord.coverage === "COMPLETE"
        ? "CONSULTED"
        : readingRecord.coverage === "NOT_FOUND"
          ? "DISCOVERED"
          : "DENIED";
    let businessTitle: string | null = null;
    if (observed !== "DENIED" && input.journal) {
      try {
        businessTitle = await observeAttemptBusinessTitle({
          pilotId: input.pilotId,
          projectId: input.projectId,
          attemptId: row.attemptId,
        });
      } catch {
        businessTitle = null;
      }
    }
    const partLabel =
      input.part === "sdk"
        ? "rapport SDK"
        : input.part === "handoff"
          ? "Review Handoff"
          : input.path?.trim()
            ? `production ${input.path.trim()}`
            : "réalisation";
    recordToolSource(input.journal, {
      kind: "REPORT",
      ref: sourceRef,
      coverage: observed,
      title: businessTitle ? `${partLabel} — ${businessTitle}` : undefined,
      versionOrSha: readingRecord.contentSha256 ?? item.contractFingerprint,
      ranges: typeof readingRecord.charOffset === "number" && typeof readingRecord.charsReturned === "number"
        ? [`c:${readingRecord.charOffset}-${readingRecord.charOffset + readingRecord.charsReturned}`]
        : undefined,
      notes: readingRecord.coverage ?? "lecture non établie",
      executedOperation: "read_recorded_realization",
    });
    if (
      input.budget &&
      observed === "PARTIAL" &&
      typeof readingRecord.nextCharOffset === "number" &&
      readingRecord.contentSha256 &&
      input.budget.remainingChars < 8_000
    ) {
      noteConsultationBoundary(input.budget, {
        sourceRef,
        fingerprint: readingRecord.contentSha256,
        nextOffset: readingRecord.nextCharOffset,
      });
    }
    return { ...payload, charsCharged: Math.max(0, reserved - refund) };
  } catch (error) {
    if (!budgetSettled) refundConsultationChars(input.budget, reserved);
    throw error;
  }
}

async function readRecordedProductionFile(input: {
  pilotId: string;
  projectId: string;
  row: ListedAttempt;
  path: string;
  request: { charOffset?: number; maxChars?: number; expectedSha256?: string };
}): Promise<Record<string, unknown>> {
  const target = resolveProductionReadTarget(
    input.row.live.tripleRestitution?.productionRefs ?? [],
    input.path,
  );
  if (target.kind !== "ready") {
    return {
      coverage: target.kind === "ambiguous" ? "AMBIGUOUS" : "NOT_FOUND",
      reason: target.kind === "ambiguous" ? "PRODUCTION_IDENTITY_AMBIGUOUS" : target.reason,
      identities: target.kind === "ambiguous" ? target.identities : undefined,
      content: null,
      consulted: false,
    };
  }
  const commitSha = target.commitSha;
  const repository = target.repository;
  try {
    const file = await readGitFile({
      pilotId: input.pilotId,
      projectId: input.projectId,
      repositoryId: repository,
      path: input.path,
      ref: commitSha,
    });
    const text = typeof file.content === "string" ? file.content.trim() : "";
    if (!text || file.contentKind === "too_large" || file.contentKind === "binary") {
      return { coverage: "FOUND", reason: "CONTENT_PRESENT_NOT_CONSULTABLE", commitSha, content: null, consulted: false };
    }
    const guarded = restrictIncomingContent(text, PRODUCTION_MAX_BYTES);
    if (guarded.restricted || guarded.tooLarge || !guarded.text) {
      return { coverage: "DENIED", reason: guarded.reason ?? "CONTENT_RESTRICTED", commitSha, content: null };
    }
    const contentSha = createHash("sha256").update(guarded.text, "utf8").digest("hex");
    if ((input.request.charOffset ?? 0) > 0 && !input.request.expectedSha256) {
      return { coverage: "DENIED", reason: "CONTINUATION_IDENTITY_REQUIRED", commitSha, contentSha256: contentSha, content: null };
    }
    if (
      input.request.expectedSha256 &&
      (input.request.charOffset ?? 0) > 0 &&
      input.request.expectedSha256.toLowerCase() !== contentSha.toLowerCase()
    ) {
      return { coverage: "DENIED", reason: "VERSION_DIVERGED", commitSha, contentSha256: contentSha, content: null };
    }
    return settleTextConsultation({
      content: guarded.text,
      offset: input.request.charOffset,
      maxChars: input.request.maxChars,
      sourceRef: `git-file:${repository}:${input.path}@${commitSha}`,
      fingerprint: contentSha,
      compose: (view) => ({
        coverage: view.coverage === "COMPLETE" ? "CONSULTED" : "PARTIAL",
        content: view.excerpt,
        commitSha,
        contentSha256: contentSha,
        charOffset: view.charOffset,
        charsReturned: view.charsReturned,
        totalChars: view.totalChars,
        nextCharOffset: view.nextCharOffset,
        consulted: true,
      }),
    });
  } catch {
    return { coverage: "DENIED", reason: "GIT_READ_REFUSED", commitSha, content: null };
  }
}

export function buildRealizationDiscoveryTools(scope: {
  pilotId: string;
  projectId: string;
  budget?: { remainingChars: number; remainingCalls?: number; readBoundaries?: Array<{ sourceRef: string; fingerprint: string; nextOffset: number }> };
  journal?: ToolSourceJournal | null;
}) {
  const listTool = defineObservedReadTool({
    name: "list_project_realizations",
    description:
      "List realizations already stored for the current project. Read only. Returns attempt id, status, contract version and whether an SDK report, a Review Handoff or a project production is available. Availability is not conformance and not human acceptance. A prepared contract is not a finished attempt. The target of the current work and complementary sources are distinct. You may read a relevant attempt. Ask the pilot to choose only when several targets remain genuinely plausible. One page is not the whole list.",
    parameters: z.object({
      offset: z.number().int().min(0).optional(),
    }),
    execute: async (args: { offset?: number }) => listProjectRealizations({ ...scope, ...args }),
  });
  const readTool = defineObservedReadTool({
    name: "read_recorded_realization",
    description:
      "Read one already stored result of one named attempt in the current project. Read only. part=sdk reads the SDK report, part=handoff reads the Review Handoff, part=production reads one file registered on that attempt, at its recorded commit, through Git, and requires path. A path absent from that attempt is not its production. Other authorized files are read with the Git tools. Does not dispatch, does not collect again, and does not judge conformance or acceptance. A later page repeats attemptId, part and expectedSha256.",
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
