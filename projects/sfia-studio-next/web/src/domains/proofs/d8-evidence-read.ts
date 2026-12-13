/**
 * C12 / CA-08 — read-only access to D8 realization pieces for Nora.
 * Owner remains D8; Nora never invents paths or reads outside attempt scope.
 * C13: physical confinement (realpath + lstat + O_NOFOLLOW) — no symlink escape.
 */

import { createHash } from "node:crypto";
import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, realizationQualifications, technicalContracts } from "@/db/schema";
import type { CursorExecutionPlan, CursorLiveProjection } from "@/domains/execution/types";
import type { ToolSourceJournal } from "@/domains/conversation/tool-source-journal";
import { recordToolSource } from "@/domains/conversation/tool-source-journal";
import {
  listEvidenceCapturesForAttempt,
  type EvidenceCaptureMeta,
} from "./evidence-captures";
import {
  D8_MAX_FILE_BYTES,
  readConfinedWorkspaceFile,
  type ConfineDenyReason,
} from "./d8-path-confine";
import { restrictIncomingContent } from "@/domains/execution/handoff-integrity";
import { PRODUCTION_MAX_BYTES } from "@/domains/execution/restitution-format";
import {
  fitTextPayload,
  pageTextRead,
  utf8Bytes,
  type TextReadRequest,
} from "@/domains/conversation/text-read-window";
import {
  localProvenanceEstablished,
  resolveStudioRestitutionAccess,
  studioRepositoryGate,
} from "./studio-qualification";

export type D8ReadCoverage =
  | "FOUND"
  | "OPENED"
  | "CONSULTED"
  | "PARTIAL"
  | "DENIED"
  | "NOT_FOUND"
  | "INTEGRITY_FAIL";

export type D8EvidenceScope = {
  pilotId: string;
  projectId: string;
  attemptId: string;
  budget: { remainingCalls: number; remainingChars: number };
  /** Selected qualification snapshot. A later snapshot cannot replace it. */
  snapshotRef?: string | null;
  /** C13 — per-tool provenance journal (not mere toolCallsObserved). */
  sourceJournal?: ToolSourceJournal | null;
};

function durableD8Ref(scope: D8EvidenceScope, tool: string, ref: string): string {
  if (tool === "read_authorized_contract" && /^tctr_[A-Za-z0-9-]+$/.test(ref)) return `technical-contract:${ref}`;
  if (tool === "read_sdk_original_report" && ref === scope.attemptId) return `sdk-report:${scope.attemptId}`;
  if (tool === "read_realization_handoff_report" && /^rhf_[A-Za-z0-9-]+$/.test(ref)) return `handoff-report:${ref}`;
  if (tool === "read_studio_qualification") return `studio-qualification:${scope.attemptId}`;
  if (tool === "list_realization_evidence" && ref === scope.attemptId) return `realization-inventory:${scope.attemptId}`;
  if (tool === "read_attempt_workspace_file" && ref && !ref.startsWith("/") && !ref.startsWith("~") && !ref.split("/").includes("..")) {
    return `workspace-file:${scope.attemptId}:${ref}`;
  }
  return `d8:${tool}:${ref}`;
}

function journalD8(
  scope: D8EvidenceScope,
  entry: {
    tool: string;
    ref: string;
    coverage: string;
    title?: string;
    versionOrSha?: string | null;
    notes?: string;
    durableRef?: string | null;
  },
): void {
  recordToolSource(scope.sourceJournal, {
    kind: "REPORT",
    ref: entry.durableRef?.trim() || durableD8Ref(scope, entry.tool, entry.ref),
    coverage: entry.coverage,
    title: entry.title ?? entry.tool,
    versionOrSha: entry.versionOrSha,
    notes: entry.notes,
  });
}

function confineReasonToCoverage(reason: ConfineDenyReason): {
  coverage: D8ReadCoverage;
  reason: string;
} {
  switch (reason) {
    case "FILE_ABSENT":
      return { coverage: "NOT_FOUND", reason: "FILE_ABSENT" };
    case "FILE_TOO_LARGE":
      return { coverage: "DENIED", reason: "FILE_TOO_LARGE" };
    case "SYMLINK_ESCAPE":
    case "SYMLINK_COMPONENT":
      return { coverage: "DENIED", reason: "SYMLINK_REFUSED" };
    case "ROOT_UNRESOLVABLE":
      return { coverage: "DENIED", reason: "WORKSPACE_INVALID" };
    case "NOT_REGULAR_FILE":
      return { coverage: "DENIED", reason: "NOT_REGULAR_FILE" };
    case "OPEN_FAILED":
      return { coverage: "INTEGRITY_FAIL", reason: "OPEN_FAILED" };
    default:
      return { coverage: "DENIED", reason };
  }
}

function charge(scope: D8EvidenceScope, payload: unknown): void {
  const n = JSON.stringify(payload).length;
  scope.budget.remainingChars = Math.max(0, scope.budget.remainingChars - n);
}

function deliverPagedText<T extends Record<string, unknown>>(
  scope: D8EvidenceScope,
  text: string,
  request: TextReadRequest | undefined,
  identity: (page: {
    excerpt: string;
    charOffset: number;
    charsReturned: number;
    totalChars: number;
    nextCharOffset: number | null;
    coverage: "CONSULTED" | "PARTIAL";
    charLength: number;
    utf8Bytes: number;
  }) => T,
): { ok: true; value: T & { charsCharged: number } } | { ok: false; reason: string } {
  const page = pageTextRead({
    content: text,
    charOffset: request?.charOffset,
    maxChars: request?.maxChars,
    remainingChars: scope.budget.remainingChars,
  });
  if (!page.ok) return { ok: false, reason: page.reason };
  const fitted = fitTextPayload({
    remainingChars: scope.budget.remainingChars,
    excerpt: page.excerpt,
    compose: (excerpt) => {
      const end = page.charOffset + excerpt.length;
      const finished = end >= text.length;
      return identity({
        excerpt,
        charOffset: page.charOffset,
        charsReturned: excerpt.length,
        totalChars: text.length,
        nextCharOffset: finished ? null : end,
        coverage: page.charOffset === 0 && finished ? "CONSULTED" : "PARTIAL",
        charLength: text.length,
        utf8Bytes: utf8Bytes(text),
      });
    },
  });
  if (!fitted.ok) return { ok: false, reason: fitted.reason };
  scope.budget.remainingChars = Math.max(0, scope.budget.remainingChars - fitted.charsCharged);
  return { ok: true, value: fitted.payload as T & { charsCharged: number } };
}

function refusedPage(reason: string) {
  const budget = reason === "BUDGET_EXHAUSTED";
  return {
    coverage: "DENIED" as const,
    reason: budget ? "D8_TOOL_BUDGET_EXHAUSTED" : reason,
    content: null as string | null,
  };
}

function recordedSnapshot(limitsJson: string | null): string {
  try {
    const limits = JSON.parse(limitsJson || "[]") as unknown[];
    const found = Array.isArray(limits)
      ? limits.find((item) => typeof item === "string" && item.startsWith("STUDIO_SNAPSHOT:"))
      : null;
    return typeof found === "string" ? found.slice("STUDIO_SNAPSHOT:".length) : "";
  } catch {
    return "";
  }
}

/** The selected snapshot is the only readable one. A newer row is not a substitute. */
async function refuseDivergentSnapshot(
  scope: D8EvidenceScope,
  tool: string,
): Promise<{ coverage: "DENIED"; reason: "SNAPSHOT_DIVERGED"; content: null } | null> {
  const selected = scope.snapshotRef?.trim() ?? "";
  if (!selected) return null;
  const row = (
    await db
      .select({ limitsJson: realizationQualifications.limitsJson })
      .from(realizationQualifications)
      .where(
        and(
          eq(realizationQualifications.attemptId, scope.attemptId),
          eq(realizationQualifications.projectId, scope.projectId),
          eq(realizationQualifications.pilotId, scope.pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (recordedSnapshot(row?.limitsJson ?? null) === selected) return null;
  const out = {
    coverage: "DENIED" as const,
    reason: "SNAPSHOT_DIVERGED" as const,
    content: null,
  };
  journalD8(scope, {
    tool,
    ref: scope.attemptId,
    coverage: "DENIED",
    notes: "selected snapshot refused",
  });
  charge(scope, out);
  return out;
}

async function loadAttempt(scope: D8EvidenceScope) {
  const row = (
    await db
      .select()
      .from(effectAttempts)
      .where(
        and(
          eq(effectAttempts.id, scope.attemptId),
          eq(effectAttempts.projectId, scope.projectId),
          eq(effectAttempts.pilotId, scope.pilotId),
          eq(effectAttempts.kind, "CURSOR_EXECUTION"),
        ),
      )
      .limit(1)
  )[0];
  return row ?? null;
}

/** List authorized pieces for an attempt — metadata only (FOUND ≠ CONSULTED). */
export async function listRealizationEvidence(scope: D8EvidenceScope) {
  if (scope.budget.remainingCalls <= 0 || scope.budget.remainingChars <= 0) {
    journalD8(scope, {
      tool: "list_realization_evidence",
      ref: scope.attemptId,
      coverage: "DENIED",
      notes: "budget exhausted",
    });
    return {
      coverage: "DENIED" as const,
      reason: "D8_TOOL_BUDGET_EXHAUSTED",
      pieces: [] as unknown[],
    };
  }
  scope.budget.remainingCalls -= 1;
  const attempt = await loadAttempt(scope);
  if (!attempt) {
    const out = { coverage: "DENIED" as const, reason: "ATTEMPT_NOT_IN_SCOPE", pieces: [] };
    journalD8(scope, {
      tool: "list_realization_evidence",
      ref: scope.attemptId,
      coverage: "DENIED",
      notes: "out of scope",
    });
    charge(scope, out);
    return out;
  }
  const access = await resolveStudioRestitutionAccess(scope);
  const captures = listEvidenceCapturesForAttempt(scope.attemptId).filter(
    (c) => c.pilotId === scope.pilotId && c.projectId === scope.projectId,
  );
  let plan: CursorExecutionPlan | null = null;
  try {
    plan = JSON.parse(attempt.planJson) as CursorExecutionPlan;
  } catch {
    plan = null;
  }
  const pieces = [
    {
      kind: "HANDOFF_REPORT",
      id: access.handoff?.id ?? null,
      status:
        access.reason === "ACCESS_NOT_CURRENT" || access.reason === "ORIGIN_UNDETERMINED"
          ? "RESTRICTED"
          : access.handoff?.status ?? "MISSING",
      integrityHash: access.contentAuthorized ? access.handoff?.integrityHash ?? null : null,
      reportChars: access.contentAuthorized ? access.handoff?.reportMarkdown?.length ?? 0 : null,
      coverage:
        access.reason === "ACCESS_NOT_CURRENT" || access.reason === "ORIGIN_UNDETERMINED"
          ? ("DENIED" as const)
          : access.handoff
            ? ("FOUND" as const)
            : ("NOT_FOUND" as const),
    },
    ...captures.map((c) => ({
      kind: "EVIDENCE_CAPTURE",
      id: c.id,
      label: c.label,
      mimeType: c.mimeType,
      contentSha256: c.contentSha256,
      byteLength: c.byteLength,
      coverage: "FOUND" as const,
    })),
    {
      kind: "WORKSPACE",
      id: plan?.workspaceKey ?? "default",
      workspaceCwdPresent: Boolean(plan?.workspaceCwd),
      coverage: plan?.workspaceCwd ? ("FOUND" as const) : ("NOT_FOUND" as const),
      note: "Lecture fichier uniquement via read_attempt_workspace_file + chemin relatif",
    },
    ...identifiedRestitutions(attempt.resultJson),
  ];
  const out = {
    coverage: "OPENED" as const,
    attemptId: scope.attemptId,
    attemptStatus: attempt.status,
    pieces,
  };
  journalD8(scope, {
    tool: "list_realization_evidence",
    ref: scope.attemptId,
    coverage: "DISCOVERED",
    notes: `pieces=${pieces.length} metadata only — content not consulted`,
  });
  charge(scope, out);
  return out;
}

/** Read full handoff report markdown when authorized. */
export async function readRealizationHandoffReport(scope: D8EvidenceScope, request?: TextReadRequest) {
  if (scope.budget.remainingCalls <= 0 || scope.budget.remainingChars <= 0) {
    journalD8(scope, {
      tool: "read_realization_handoff_report",
      ref: scope.attemptId,
      coverage: "DENIED",
      notes: "budget exhausted",
    });
    return {
      coverage: "DENIED" as const,
      reason: "D8_TOOL_BUDGET_EXHAUSTED",
      content: null as string | null,
    };
  }
  scope.budget.remainingCalls -= 1;
  const handoffSnapshot = await refuseDivergentSnapshot(scope, "read_realization_handoff_report");
  if (handoffSnapshot) return handoffSnapshot;
  const attempt = await loadAttempt(scope);
  if (!attempt) {
    const out = {
      coverage: "DENIED" as const,
      reason: "ATTEMPT_NOT_IN_SCOPE",
      content: null,
    };
    journalD8(scope, {
      tool: "read_realization_handoff_report",
      ref: scope.attemptId,
      coverage: "DENIED",
      notes: "out of scope",
    });
    charge(scope, out);
    return out;
  }
  const access = await resolveStudioRestitutionAccess(scope);
  if (access.reason === "ACCESS_NOT_CURRENT" || access.reason === "ORIGIN_UNDETERMINED") {
    const out = {
      coverage: "DENIED" as const,
      reason: access.reason,
      handoffId: access.handoff?.id ?? null,
      content: null,
    };
    journalD8(scope, {
      tool: "read_realization_handoff_report",
      ref: access.handoff?.id ?? scope.attemptId,
      coverage: "DENIED",
      notes: "current repository access refused",
    });
    charge(scope, out);
    return out;
  }
  const handoff = access.handoff;
  if (!handoff?.reportMarkdown?.trim()) {
    const out = {
      coverage: "NOT_FOUND" as const,
      reason: "HANDOFF_REPORT_ABSENT",
      handoffId: handoff?.id ?? null,
      content: null,
    };
    journalD8(scope, {
      tool: "read_realization_handoff_report",
      ref: handoff?.id ?? "absent",
      coverage: "NOT_FOUND",
    });
    charge(scope, out);
    return out;
  }
  const sha = createHash("sha256")
    .update(handoff.reportMarkdown, "utf8")
    .digest("hex");
  if (request?.charOffset && request.charOffset > 0) {
    const expected = request.expectedSha256;
    if (!expected) {
      const out = { coverage: "DENIED" as const, reason: "CONTINUATION_IDENTITY_REQUIRED", handoffId: handoff.id, contentSha256: sha, content: null };
      journalD8(scope, { tool: "read_realization_handoff_report", ref: handoff.id, coverage: "DENIED", notes: "continuation without sha" });
      charge(scope, out);
      return out;
    }
    if (expected.toLowerCase() !== sha.toLowerCase()) {
      const out = { coverage: "DENIED" as const, reason: "VERSION_DIVERGED", handoffId: handoff.id, contentSha256: sha, content: null };
      journalD8(scope, { tool: "read_realization_handoff_report", ref: handoff.id, coverage: "DENIED", notes: "sha diverged" });
      charge(scope, out);
      return out;
    }
  }
  const delivered = deliverPagedText(scope, handoff.reportMarkdown, request, (page) => ({
    coverage: page.coverage,
    handoffId: handoff.id,
    status: handoff.status,
    integrityHash: handoff.integrityHash,
    contentSha256: sha,
    content: page.excerpt,
    charOffset: page.charOffset,
    charsReturned: page.charsReturned,
    totalChars: page.totalChars,
    nextCharOffset: page.nextCharOffset,
    charLength: page.charLength,
    byteLength: page.utf8Bytes,
    consulted: page.coverage === "CONSULTED",
    limits: [
      "D8_HANDOFF_READ — contenu original consulté",
      page.coverage === "PARTIAL" ? "REPORT_PAGE" : null,
    ].filter(Boolean),
  }));
  if (!delivered.ok) {
    const out = { ...refusedPage(delivered.reason), handoffId: handoff.id, contentSha256: sha };
    journalD8(scope, {
      tool: "read_realization_handoff_report",
      ref: handoff.id,
      coverage: "DENIED",
      notes: delivered.reason,
    });
    charge(scope, out);
    return out;
  }
  const out = delivered.value;
  journalD8(scope, {
    tool: "read_realization_handoff_report",
    ref: handoff.id,
    coverage: out.coverage === "PARTIAL" ? "PARTIAL" : "CONSULTED",
    versionOrSha: sha,
    notes: out.coverage === "PARTIAL" ? "content partial" : "content consulted",
  });
  return out;
}

/**
 * Read a text file under the attempt's server-resolved workspaceCwd.
 * relativePath only — physical confinement via readConfinedWorkspaceFile (C13).
 */
export async function readAttemptWorkspaceFile(
  scope: D8EvidenceScope,
  relativePath: string,
  request?: TextReadRequest,
) {
  if (scope.budget.remainingCalls <= 0 || scope.budget.remainingChars <= 0) {
    journalD8(scope, {
      tool: "read_attempt_workspace_file",
      ref: relativePath || "(empty)",
      coverage: "DENIED",
      notes: "budget exhausted",
    });
    return {
      coverage: "DENIED" as const,
      reason: "D8_TOOL_BUDGET_EXHAUSTED",
      content: null as string | null,
    };
  }
  scope.budget.remainingCalls -= 1;
  const workspaceSnapshot = await refuseDivergentSnapshot(scope, "read_attempt_workspace_file");
  if (workspaceSnapshot) return workspaceSnapshot;
  const attempt = await loadAttempt(scope);
  if (!attempt) {
    const out = {
      coverage: "DENIED" as const,
      reason: "ATTEMPT_NOT_IN_SCOPE",
      content: null,
    };
    journalD8(scope, {
      tool: "read_attempt_workspace_file",
      ref: relativePath || "(empty)",
      coverage: "DENIED",
      notes: "out of scope",
    });
    charge(scope, out);
    return out;
  }
  let plan: CursorExecutionPlan;
  try {
    plan = JSON.parse(attempt.planJson) as CursorExecutionPlan;
  } catch {
    const out = {
      coverage: "DENIED" as const,
      reason: "PLAN_UNPARSEABLE",
      content: null,
    };
    journalD8(scope, {
      tool: "read_attempt_workspace_file",
      ref: relativePath || "(empty)",
      coverage: "DENIED",
      notes: "plan unparseable",
    });
    charge(scope, out);
    return out;
  }
  const access = await resolveStudioRestitutionAccess(scope);
  if (
    access.reason === "ACCESS_NOT_CURRENT" ||
    access.reason === "ORIGIN_UNDETERMINED" ||
    access.reason === "SDK_ONLY"
  ) {
    const out = {
      coverage: "DENIED" as const,
      reason: access.reason,
      content: null,
    };
    journalD8(scope, {
      tool: "read_attempt_workspace_file",
      ref: relativePath || "(empty)",
      coverage: "DENIED",
      notes: "current repository access refused",
    });
    charge(scope, out);
    return out;
  }
  if (access.reason === "MISSING") {
    const repository = plan.gitScope?.repositoryFullName?.trim() || null;
    const gate = await studioRepositoryGate({
      pilotId: scope.pilotId,
      projectId: scope.projectId,
      repositoryFullName: repository,
    });
    const local = localProvenanceEstablished({
      effectProviderMode: plan.effectProviderMode,
      repository,
      mandatedRepository: repository,
    });
    if (gate === "not_current" || (gate !== "authorized" && !local)) {
      const out = {
        coverage: "DENIED" as const,
        reason: gate === "not_current" ? "ACCESS_NOT_CURRENT" : "ORIGIN_UNDETERMINED",
        content: null,
      };
      journalD8(scope, {
        tool: "read_attempt_workspace_file",
        ref: relativePath || "(empty)",
        coverage: "DENIED",
        notes: "repository authority required even without a handoff",
      });
      charge(scope, out);
      return out;
    }
  }
  if (!plan.workspaceCwd?.trim()) {
    const out = {
      coverage: "DENIED" as const,
      reason: "WORKSPACE_ABSENT",
      content: null,
    };
    journalD8(scope, {
      tool: "read_attempt_workspace_file",
      ref: relativePath || "(empty)",
      coverage: "DENIED",
      notes: "workspace absent",
    });
    charge(scope, out);
    return out;
  }

  // Absolute client paths refused before confinement (contract: relative only).
  const rawPath = (relativePath || "").trim();
  if (rawPath.startsWith("/") || rawPath.startsWith("~")) {
    const out = {
      coverage: "DENIED" as const,
      reason: "ABSOLUTE_PATH_REFUSED",
      content: null,
    };
    journalD8(scope, {
      tool: "read_attempt_workspace_file",
      ref: rawPath.slice(0, 80),
      coverage: "DENIED",
      notes: "absolute path refused",
    });
    charge(scope, out);
    return out;
  }

  const confined = readConfinedWorkspaceFile(plan.workspaceCwd, rawPath, {
    maxBytes: D8_MAX_FILE_BYTES,
  });
  if (!confined.ok) {
    const mapped = confineReasonToCoverage(confined.reason);
    const out = {
      coverage: mapped.coverage,
      reason: mapped.reason,
      path: rawPath,
      content: null as string | null,
      detail: confined.detail,
    };
    journalD8(scope, {
      tool: "read_attempt_workspace_file",
      ref: rawPath || "(empty)",
      coverage: mapped.coverage,
      notes: `${mapped.reason}${confined.detail ? `:${confined.detail}` : ""}`,
    });
    charge(scope, out);
    return out;
  }

  const buf = confined.bytes;
  if (buf.includes(0)) {
    const out = {
      coverage: "DENIED" as const,
      reason: "BINARY_FILE_REFUSED",
      path: rawPath,
      content: null as string | null,
      contentSha256: createHash("sha256").update(buf).digest("hex"),
      byteLength: buf.length,
    };
    journalD8(scope, {
      tool: "read_attempt_workspace_file",
      ref: rawPath,
      coverage: "DENIED",
      versionOrSha: out.contentSha256,
      notes: "binary refused — content not disclosed",
    });
    charge(scope, out);
    return out;
  }
  const raw = buf.toString("utf8");
  if (/BEGIN (RSA |OPENSSH )?PRIVATE KEY|\bsk-[A-Za-z0-9]{20,}\b/.test(raw)) {
    const out = {
      coverage: "DENIED" as const,
      reason: "SECRET_MATERIAL_REFUSED",
      path: rawPath,
      content: null as string | null,
    };
    journalD8(scope, {
      tool: "read_attempt_workspace_file",
      ref: rawPath,
      coverage: "DENIED",
      notes: "secret material refused — content not disclosed",
    });
    charge(scope, out);
    return out;
  }
  const guardedWorkspace = restrictIncomingContent(raw, D8_MAX_FILE_BYTES);
  if (guardedWorkspace.restricted || guardedWorkspace.tooLarge || !guardedWorkspace.text) {
    const out = {
      coverage: "DENIED" as const,
      reason: guardedWorkspace.reason ?? "CONTENT_RESTRICTED",
      path: rawPath,
      content: null as string | null,
    };
    journalD8(scope, {
      tool: "read_attempt_workspace_file",
      ref: rawPath,
      coverage: "DENIED",
      notes: "common content filter refused the file before restitution",
    });
    charge(scope, out);
    return out;
  }
  const sha = createHash("sha256").update(buf).digest("hex");
  if (request?.charOffset && request.charOffset > 0 && !request.expectedSha256) {
    const out = { coverage: "DENIED" as const, reason: "CONTINUATION_IDENTITY_REQUIRED", path: rawPath, contentSha256: sha, content: null };
    journalD8(scope, { tool: "read_attempt_workspace_file", ref: rawPath, coverage: "DENIED", notes: "continuation without sha" });
    charge(scope, out);
    return out;
  }
  if (request?.expectedSha256 && request.charOffset && request.charOffset > 0 && request.expectedSha256.toLowerCase() !== sha.toLowerCase()) {
    const out = { coverage: "DENIED" as const, reason: "VERSION_DIVERGED", path: rawPath, contentSha256: sha, content: null };
    journalD8(scope, { tool: "read_attempt_workspace_file", ref: rawPath, coverage: "DENIED", notes: "sha diverged" });
    charge(scope, out);
    return out;
  }
  const delivered = deliverPagedText(scope, guardedWorkspace.text, request, (page) => ({
    coverage: page.coverage,
    path: rawPath,
    contentSha256: sha,
    byteLength: buf.length,
    charLength: page.charLength,
    content: page.excerpt,
    charOffset: page.charOffset,
    charsReturned: page.charsReturned,
    totalChars: page.totalChars,
    nextCharOffset: page.nextCharOffset,
    consulted: page.coverage === "CONSULTED",
    limits: [
      "D8_WORKSPACE_FILE_READ — contenu original consulté sous cwd tentative",
      "D8_PATH_CONFINED — realpath+lstat+O_NOFOLLOW (C13)",
      page.coverage === "PARTIAL" ? "CONTENT_PAGE" : null,
    ].filter(Boolean),
  }));
  if (!delivered.ok) {
    const out = { ...refusedPage(delivered.reason), path: rawPath };
    journalD8(scope, { tool: "read_attempt_workspace_file", ref: rawPath, coverage: "DENIED", notes: delivered.reason });
    charge(scope, out);
    return out;
  }
  journalD8(scope, {
    tool: "read_attempt_workspace_file",
    ref: rawPath,
    coverage: delivered.value.coverage === "PARTIAL" ? "PARTIAL" : "CONSULTED",
    versionOrSha: sha,
    notes: delivered.value.coverage === "PARTIAL" ? "content partial" : "content consulted",
  });
  return delivered.value;
}

/** Capture metadata — image bytes not inlined into Nora text. */
export async function readEvidenceCaptureMeta(
  scope: D8EvidenceScope,
  captureId: string,
): Promise<{
  coverage: D8ReadCoverage;
  reason?: string;
  capture?: EvidenceCaptureMeta;
  note?: string;
}> {
  if (scope.budget.remainingCalls <= 0 || scope.budget.remainingChars <= 0) {
    journalD8(scope, {
      tool: "read_evidence_capture_meta",
      ref: captureId,
      coverage: "DENIED",
      notes: "budget exhausted",
    });
    return { coverage: "DENIED", reason: "D8_TOOL_BUDGET_EXHAUSTED" };
  }
  scope.budget.remainingCalls -= 1;
  const attempt = await loadAttempt(scope);
  if (!attempt) {
    const out = { coverage: "DENIED" as const, reason: "ATTEMPT_NOT_IN_SCOPE" };
    journalD8(scope, {
      tool: "read_evidence_capture_meta",
      ref: captureId,
      coverage: "DENIED",
      notes: "out of scope",
    });
    charge(scope, out);
    return out;
  }
  const cap = listEvidenceCapturesForAttempt(scope.attemptId).find(
    (c) =>
      c.id === captureId &&
      c.pilotId === scope.pilotId &&
      c.projectId === scope.projectId,
  );
  if (!cap) {
    const out = { coverage: "NOT_FOUND" as const, reason: "CAPTURE_NOT_FOUND" };
    journalD8(scope, {
      tool: "read_evidence_capture_meta",
      ref: captureId,
      coverage: "NOT_FOUND",
    });
    charge(scope, out);
    return out;
  }
  const out = {
    coverage: "OPENED" as const,
    capture: cap,
    note: "Capture image — métadonnées + SHA uniquement (pas d'inline binaire dans Nora)",
  };
  journalD8(scope, {
    tool: "read_evidence_capture_meta",
    ref: captureId,
    coverage: "DISCOVERED",
    versionOrSha: cap.contentSha256,
    notes: "metadata opened — binary content not consulted",
  });
  charge(scope, out);
  return out;
}

function identifiedRestitutions(resultJson: string | null): Array<Record<string, unknown>> {
  let live: CursorLiveProjection = {};
  try {
    live = JSON.parse(resultJson || "{}") as CursorLiveProjection;
  } catch {
    live = {};
  }
  const pieces: Array<Record<string, unknown>> = [
    {
      kind: "SDK_ORIGINAL_REPORT",
      coverage: live.sdkOriginalReport?.originalText ? "FOUND" : "NOT_FOUND",
      byteLength: live.sdkOriginalReport?.originalText?.length ?? 0,
      note: "Identifié — le contenu n'est pas consulté par cette liste",
    },
    {
      kind: "AUTHORIZED_CONTRACT",
      coverage: "FOUND",
      note: "Le contrat est celui de la tentative — identifiant non choisi par le modèle",
    },
  ];
  for (const ref of live.tripleRestitution?.productionRefs ?? []) {
    pieces.push({
      kind: "GIT_PRODUCTION",
      path: ref.path,
      commitSha: ref.commitSha,
      coverage: "FOUND",
      contentHeld: typeof ref.content === "string" && ref.content.trim().length > 0,
      note: "Identifié — le contenu n'est pas consulté par cette liste",
    });
  }
  return pieces;
}

function parseAttemptLive(resultJson: string | null): CursorLiveProjection {
  try {
    return JSON.parse(resultJson || "{}") as CursorLiveProjection;
  } catch {
    return {};
  }
}

/** Original SDK report of this attempt. The model cannot name another report. */
export async function readSdkOriginalReport(scope: D8EvidenceScope, request?: TextReadRequest) {
  if (scope.budget.remainingCalls <= 0 || scope.budget.remainingChars <= 0) {
    journalD8(scope, {
      tool: "read_sdk_original_report",
      ref: scope.attemptId,
      coverage: "DENIED",
      notes: "budget exhausted",
    });
    return { coverage: "DENIED" as const, reason: "D8_TOOL_BUDGET_EXHAUSTED", content: null };
  }
  scope.budget.remainingCalls -= 1;
  const sdkSnapshot = await refuseDivergentSnapshot(scope, "read_sdk_original_report");
  if (sdkSnapshot) return sdkSnapshot;
  const attempt = await loadAttempt(scope);
  if (!attempt) {
    const out = { coverage: "DENIED" as const, reason: "ATTEMPT_NOT_IN_SCOPE", content: null };
    journalD8(scope, {
      tool: "read_sdk_original_report",
      ref: scope.attemptId,
      coverage: "DENIED",
      notes: "out of scope",
    });
    charge(scope, out);
    return out;
  }
  const access = await resolveStudioRestitutionAccess(scope);
  const live = parseAttemptLive(attempt.resultJson);
  if (!access.sdkAuthorized) {
    const availability = live.tripleRestitution?.sdk?.availability;
    const restricted =
      availability === "rejected" ||
      availability === "incoherent" ||
      live.sdkOriginalReport?.secretRestricted === true ||
      live.sdkOriginalReport?.parseStatus === "too_large" ||
      live.sdkOriginalReport?.parseStatus === "rejected";
    const absent = !live.sdkOriginalReport?.originalText?.trim();
    const out = {
      coverage: (restricted ? "DENIED" : absent ? "NOT_FOUND" : "DENIED") as "DENIED" | "NOT_FOUND",
      reason: restricted ? "SDK_CONTENT_RESTRICTED" : absent ? "SDK_REPORT_ABSENT" : access.reason,
      content: null,
    };
    journalD8(scope, {
      tool: "read_sdk_original_report",
      ref: scope.attemptId,
      coverage: out.coverage,
      notes: restricted ? "sdk content restricted" : absent ? "absent" : "sdk access refused",
    });
    charge(scope, out);
    return out;
  }
  const sdkAccess = live.tripleRestitution?.sdk.currentAccess;
  if (
    sdkAccess === "inaccessible" ||
    sdkAccess === "unidentified" ||
    sdkAccess === "not_collected"
  ) {
    const out = { coverage: "DENIED" as const, reason: "SDK_ACCESS_REFUSED", content: null };
    journalD8(scope, {
      tool: "read_sdk_original_report",
      ref: scope.attemptId,
      coverage: "DENIED",
      notes: "sdk consultation rule refused",
    });
    charge(scope, out);
    return out;
  }
  const text = live.sdkOriginalReport?.originalText?.trim() ?? "";
  if (!text) {
    const out = { coverage: "NOT_FOUND" as const, reason: "SDK_REPORT_ABSENT", content: null };
    journalD8(scope, {
      tool: "read_sdk_original_report",
      ref: scope.attemptId,
      coverage: "NOT_FOUND",
      notes: "absent",
    });
    charge(scope, out);
    return out;
  }
  const sha = createHash("sha256").update(text, "utf8").digest("hex");
  if (request?.charOffset && request.charOffset > 0 && !request.expectedSha256) {
    const out = { coverage: "DENIED" as const, reason: "CONTINUATION_IDENTITY_REQUIRED", contentSha256: sha, content: null };
    journalD8(scope, { tool: "read_sdk_original_report", ref: scope.attemptId, coverage: "DENIED", notes: "continuation without sha" });
    charge(scope, out);
    return out;
  }
  if (request?.expectedSha256 && request.charOffset && request.charOffset > 0 && request.expectedSha256.toLowerCase() !== sha.toLowerCase()) {
    const out = { coverage: "DENIED" as const, reason: "VERSION_DIVERGED", contentSha256: sha, content: null };
    journalD8(scope, { tool: "read_sdk_original_report", ref: scope.attemptId, coverage: "DENIED", notes: "sha diverged" });
    charge(scope, out);
    return out;
  }
  const delivered = deliverPagedText(scope, text, request, (page) => ({
    coverage: page.coverage,
    content: page.excerpt,
    contentSha256: sha,
    charOffset: page.charOffset,
    charsReturned: page.charsReturned,
    totalChars: page.totalChars,
    nextCharOffset: page.nextCharOffset,
    charLength: page.charLength,
    byteLength: page.utf8Bytes,
    consulted: page.coverage === "CONSULTED",
  }));
  if (!delivered.ok) {
    const out = refusedPage(delivered.reason);
    journalD8(scope, { tool: "read_sdk_original_report", ref: scope.attemptId, coverage: "DENIED", notes: delivered.reason });
    charge(scope, out);
    return out;
  }
  journalD8(scope, {
    tool: "read_sdk_original_report",
    ref: scope.attemptId,
    coverage: delivered.value.coverage === "PARTIAL" ? "PARTIAL" : "CONSULTED",
    versionOrSha: sha,
    notes: delivered.value.coverage === "PARTIAL" ? "content partial" : "content consulted",
  });
  return delivered.value;
}

/**
 * Production held on this attempt at its stored path and commit.
 * A model-supplied repository, SHA or attempt cannot widen the scope.
 */
export async function readHeldProduction(scope: D8EvidenceScope, path: string, request?: TextReadRequest) {
  const relativePath = (path || "").trim();
  if (
    !relativePath ||
    relativePath.startsWith("/") ||
    relativePath.includes("..") ||
    relativePath.includes("\0")
  ) {
    journalD8(scope, {
      tool: "read_held_production",
      ref: relativePath || "(empty)",
      coverage: "DENIED",
      notes: "path rejected",
    });
    return { coverage: "DENIED" as const, reason: "PATH_REJECTED", content: null };
  }
  if (scope.budget.remainingCalls <= 0 || scope.budget.remainingChars <= 0) {
    journalD8(scope, {
      tool: "read_held_production",
      ref: relativePath,
      coverage: "DENIED",
      notes: "budget exhausted",
    });
    return { coverage: "DENIED" as const, reason: "D8_TOOL_BUDGET_EXHAUSTED", content: null };
  }
  scope.budget.remainingCalls -= 1;
  const productionSnapshot = await refuseDivergentSnapshot(scope, "read_held_production");
  if (productionSnapshot) return productionSnapshot;
  const attempt = await loadAttempt(scope);
  if (!attempt) {
    const out = { coverage: "DENIED" as const, reason: "ATTEMPT_NOT_IN_SCOPE", content: null };
    journalD8(scope, {
      tool: "read_held_production",
      ref: relativePath,
      coverage: "DENIED",
      notes: "out of scope",
    });
    charge(scope, out);
    return out;
  }
  const access = await resolveStudioRestitutionAccess(scope);
  if (!access.contentAuthorized) {
    const out = { coverage: "DENIED" as const, reason: access.reason, content: null };
    journalD8(scope, {
      tool: "read_held_production",
      ref: relativePath,
      coverage: "DENIED",
      notes: "repository authority refused",
    });
    charge(scope, out);
    return out;
  }
  const live = parseAttemptLive(attempt.resultJson);
  const matches = (live.tripleRestitution?.productionRefs ?? []).filter((ref) => ref.path === relativePath);
  const explicit = matches.filter((ref) => ref.repository?.trim());
  const readable = (items: typeof matches) =>
    items.filter(
      (ref) => ref.availability === "accessible" || ref.availability === "publication_observed",
    );
  const chosenPool = explicit.length > 0 ? explicit : matches;
  const readableChosen = readable(chosenPool);
  const repositories = new Set(readableChosen.map((ref) => (ref.repository ?? "").trim().toLowerCase()));
  const commits = new Set(readableChosen.map((ref) => (ref.commitSha ?? "").trim().toLowerCase()));
  if (readableChosen.length > 1 && (repositories.size > 1 || commits.size > 1)) {
    const out = {
      coverage: "DENIED" as const,
      reason: "AMBIGUOUS_PRODUCTION_IDENTITY",
      content: null,
    };
    journalD8(scope, {
      tool: "read_held_production",
      ref: relativePath,
      coverage: "DENIED",
      notes: "same path in distinct repositories",
    });
    charge(scope, out);
    return out;
  }
  const held = readableChosen[0] ?? chosenPool[0] ?? null;
  if (!held) {
    const out = { coverage: "NOT_FOUND" as const, reason: "PRODUCTION_NOT_IN_ATTEMPT", content: null };
    journalD8(scope, {
      tool: "read_held_production",
      ref: relativePath,
      coverage: "NOT_FOUND",
      notes: "not a production of this attempt",
    });
    charge(scope, out);
    return out;
  }
  if (
    held.currentAccess === "inaccessible" ||
    held.currentAccess === "unidentified" ||
    held.currentAccess === "not_collected" ||
    held.availability === "rejected" ||
    held.availability === "incoherent" ||
    held.availability === "inaccessible"
  ) {
    const out = {
      coverage: "DENIED" as const,
      reason: "PRODUCTION_NOT_PROVABLE",
      commitSha: held.commitSha,
      content: null,
    };
    journalD8(scope, {
      tool: "read_held_production",
      ref: relativePath,
      coverage: "DENIED",
      versionOrSha: held.commitSha,
      notes: "production refused — stored content is not probative",
    });
    charge(scope, out);
    return out;
  }
  const commitSha = (held.commitSha ?? "").trim();
  if (!commitSha) {
    const out = {
      coverage: "FOUND" as const,
      reason: "COMMIT_NOT_IDENTIFIED",
      content: null,
      consulted: false,
    };
    journalD8(scope, {
      tool: "read_held_production",
      ref: relativePath,
      coverage: "FOUND",
      notes: "reference identified — commit absent",
    });
    charge(scope, out);
    return out;
  }
  let plan: CursorExecutionPlan | null = null;
  try {
    plan = JSON.parse(attempt.planJson) as CursorExecutionPlan;
  } catch {
    plan = null;
  }
  const siblingRepos = new Set(
    matches.map((ref) => ref.repository?.trim()).filter((value): value is string => Boolean(value)),
  );
  const repository =
    held.repository?.trim() ||
    (siblingRepos.size === 0
      ? plan?.gitScope?.repositoryFullName?.trim() ||
        live.tripleRestitution?.productions?.repository?.trim() ||
        ""
      : "");
  if (!repository) {
    const out = {
      coverage: "FOUND" as const,
      reason: "REPOSITORY_UNRESOLVED",
      commitSha,
      content: null,
      consulted: false,
    };
    journalD8(scope, {
      tool: "read_held_production",
      ref: relativePath,
      coverage: "FOUND",
      versionOrSha: commitSha,
      notes: "reference identified — repository unresolved",
    });
    charge(scope, out);
    return out;
  }
  try {
    const { listProjectGitSources, readGitCommit, readGitFile } = await import(
      "@/domains/integrations/resource-service"
    );
    const sources = await listProjectGitSources(scope.pilotId, scope.projectId);
    const source = sources.find((item) => item.fullName === repository && item.access === "current");
    if (!source) {
      const out = {
        coverage: "DENIED" as const,
        reason: "REPOSITORY_NOT_ATTACHED",
        commitSha,
        content: null,
      };
      journalD8(scope, {
        tool: "read_held_production",
        ref: relativePath,
        coverage: "DENIED",
        versionOrSha: commitSha,
        notes: "repository not attached",
      });
      charge(scope, out);
      return out;
    }
    const commit = await readGitCommit({
      pilotId: scope.pilotId,
      projectId: scope.projectId,
      repositoryId: source.repositoryId,
      ref: commitSha,
    });
    if (commit.sha.toLowerCase() !== commitSha.toLowerCase()) {
      const out = {
        coverage: "DENIED" as const,
        reason: "COMMIT_MISMATCH",
        commitSha,
        content: null,
      };
      journalD8(scope, {
        tool: "read_held_production",
        ref: relativePath,
        coverage: "DENIED",
        versionOrSha: commitSha,
        notes: "exact commit refused",
      });
      charge(scope, out);
      return out;
    }
    const file = await readGitFile({
      pilotId: scope.pilotId,
      projectId: scope.projectId,
      repositoryId: source.repositoryId,
      path: relativePath,
      ref: commit.sha,
    });
    const text = typeof file.content === "string" ? file.content.trim() : "";
    if (!text || file.contentKind === "too_large" || file.contentKind === "binary") {
      const out = {
        coverage: "FOUND" as const,
        reason: file.contentKind === "binary" || file.contentKind === "too_large"
          ? "CONTENT_PRESENT_NOT_CONSULTABLE"
          : "CONTENT_EMPTY",
        commitSha: commit.sha,
        content: null,
        consulted: false,
      };
      journalD8(scope, {
        tool: "read_held_production",
        ref: relativePath,
        coverage: "FOUND",
        versionOrSha: commit.sha,
        notes: "content identified — not consulted",
      });
      charge(scope, out);
      return out;
    }
    const guarded = restrictIncomingContent(text, PRODUCTION_MAX_BYTES);
    if (guarded.restricted || guarded.tooLarge || !guarded.text) {
      const out = {
        coverage: "DENIED" as const,
        reason: guarded.reason ?? "CONTENT_RESTRICTED",
        commitSha: commit.sha,
        content: null,
      };
      journalD8(scope, {
        tool: "read_held_production",
        ref: relativePath,
        coverage: "DENIED",
        versionOrSha: commit.sha,
        notes: "content restricted before model restitution",
      });
      charge(scope, out);
      return out;
    }
    const contentSha = createHash("sha256").update(guarded.text, "utf8").digest("hex");
    if ((request?.charOffset ?? 0) > 0 && !request?.expectedSha256) {
      const out = { coverage: "DENIED" as const, reason: "CONTINUATION_IDENTITY_REQUIRED", commitSha: commit.sha, contentSha256: contentSha, content: null };
      journalD8(scope, { tool: "read_held_production", ref: relativePath, coverage: "DENIED", versionOrSha: commit.sha, notes: "continuation without sha" });
      charge(scope, out);
      return out;
    }
    if (request?.expectedSha256 && request.charOffset && request.charOffset > 0 && request.expectedSha256.toLowerCase() !== contentSha.toLowerCase()) {
      const out = { coverage: "DENIED" as const, reason: "VERSION_DIVERGED", commitSha: commit.sha, contentSha256: contentSha, content: null };
      journalD8(scope, { tool: "read_held_production", ref: relativePath, coverage: "DENIED", versionOrSha: commit.sha, notes: "sha diverged" });
      charge(scope, out);
      return out;
    }
    const delivered = deliverPagedText(scope, guarded.text, request, (page) => ({
      coverage: page.coverage,
      commitSha: commit.sha,
      content: page.excerpt,
      charOffset: page.charOffset,
      charsReturned: page.charsReturned,
      totalChars: page.totalChars,
      nextCharOffset: page.nextCharOffset,
      charLength: page.charLength,
      byteLength: page.utf8Bytes,
      contentSha256: contentSha,
      consulted: page.coverage === "CONSULTED",
    }));
    if (!delivered.ok) {
      const out = { ...refusedPage(delivered.reason), commitSha: commit.sha };
      journalD8(scope, { tool: "read_held_production", ref: relativePath, coverage: "DENIED", versionOrSha: commit.sha, notes: delivered.reason });
      charge(scope, out);
      return out;
    }
    journalD8(scope, {
      tool: "read_held_production",
      ref: relativePath,
      durableRef: `git-file:${source.repositoryId}:${relativePath}@${commit.sha}`,
      coverage: delivered.value.coverage === "PARTIAL" ? "PARTIAL" : "CONSULTED",
      versionOrSha: commit.sha,
      notes: delivered.value.coverage === "PARTIAL" ? "content partial" : "content consulted at exact commit",
    });
    return delivered.value;
  } catch {
    const out = {
      coverage: "DENIED" as const,
      reason: "GIT_READ_REFUSED",
      commitSha,
      content: null,
    };
    journalD8(scope, {
      tool: "read_held_production",
      ref: relativePath,
      coverage: "DENIED",
      versionOrSha: commitSha,
      notes: "exact read refused",
    });
    charge(scope, out);
    return out;
  }
}

/** Contract stored on this attempt. The model cannot substitute another contract. */
export async function readAuthorizedContract(scope: D8EvidenceScope, request?: TextReadRequest) {
  if (scope.budget.remainingCalls <= 0 || scope.budget.remainingChars <= 0) {
    journalD8(scope, {
      tool: "read_authorized_contract",
      ref: scope.attemptId,
      coverage: "DENIED",
      notes: "budget exhausted",
    });
    return { coverage: "DENIED" as const, reason: "D8_TOOL_BUDGET_EXHAUSTED", content: null };
  }
  scope.budget.remainingCalls -= 1;
  const contractSnapshot = await refuseDivergentSnapshot(scope, "read_authorized_contract");
  if (contractSnapshot) return contractSnapshot;
  const attempt = await loadAttempt(scope);
  if (!attempt) {
    const out = { coverage: "DENIED" as const, reason: "ATTEMPT_NOT_IN_SCOPE", content: null };
    journalD8(scope, {
      tool: "read_authorized_contract",
      ref: scope.attemptId,
      coverage: "DENIED",
    });
    charge(scope, out);
    return out;
  }
  let plan: CursorExecutionPlan | null = null;
  try {
    plan = JSON.parse(attempt.planJson) as CursorExecutionPlan;
  } catch {
    plan = null;
  }
  const contractId = plan?.contractId ?? "";
  const row = contractId
    ? (
        await db
          .select({
            id: technicalContracts.id,
            title: technicalContracts.title,
            version: technicalContracts.version,
            fingerprint: technicalContracts.fingerprint,
            instructionText: technicalContracts.instructionText,
            exclusionsJson: technicalContracts.exclusionsJson,
            acceptanceJson: technicalContracts.acceptanceJson,
          })
          .from(technicalContracts)
          .where(
            and(
              eq(technicalContracts.id, contractId),
              eq(technicalContracts.projectId, scope.projectId),
              eq(technicalContracts.pilotId, scope.pilotId),
            ),
          )
          .limit(1)
      )[0]
    : null;
  if (!row) {
    const out = { coverage: "NOT_FOUND" as const, reason: "CONTRACT_NOT_IN_SCOPE", content: null };
    journalD8(scope, {
      tool: "read_authorized_contract",
      ref: contractId || "absent",
      coverage: "NOT_FOUND",
    });
    charge(scope, out);
    return out;
  }
  const text = [
    `Titre: ${row.title}`,
    `Version: ${row.version}`,
    `Empreinte: ${row.fingerprint}`,
    `Instruction: ${row.instructionText}`,
    `Exclusions: ${row.exclusionsJson}`,
    `Acceptation: ${row.acceptanceJson}`,
  ].join("\n");
  if ((request?.charOffset ?? 0) > 0 && !request?.expectedSha256) {
    const out = { coverage: "DENIED" as const, reason: "CONTINUATION_IDENTITY_REQUIRED", contractId: row.id, fingerprint: row.fingerprint, content: null };
    journalD8(scope, { tool: "read_authorized_contract", ref: row.id, coverage: "DENIED", notes: "continuation without fingerprint" });
    charge(scope, out);
    return out;
  }
  if (request?.expectedSha256 && request.expectedSha256 !== row.fingerprint) {
    const out = { coverage: "DENIED" as const, reason: "VERSION_DIVERGED", contractId: row.id, fingerprint: row.fingerprint, content: null };
    journalD8(scope, { tool: "read_authorized_contract", ref: row.id, coverage: "DENIED", notes: "fingerprint diverged" });
    charge(scope, out);
    return out;
  }
  const delivered = deliverPagedText(scope, text, request, (page) => ({
    coverage: page.coverage,
    contractId: row.id,
    fingerprint: row.fingerprint,
    version: row.version,
    content: page.excerpt,
    charOffset: page.charOffset,
    charsReturned: page.charsReturned,
    totalChars: page.totalChars,
    nextCharOffset: page.nextCharOffset,
    charLength: page.charLength,
    byteLength: page.utf8Bytes,
    consulted: page.coverage === "CONSULTED",
  }));
  if (!delivered.ok) {
    const out = { ...refusedPage(delivered.reason), contractId: row.id, fingerprint: row.fingerprint };
    journalD8(scope, { tool: "read_authorized_contract", ref: row.id, coverage: "DENIED", notes: delivered.reason });
    charge(scope, out);
    return out;
  }
  journalD8(scope, {
    tool: "read_authorized_contract",
    ref: row.id,
    coverage: delivered.value.coverage === "PARTIAL" ? "PARTIAL" : "CONSULTED",
    versionOrSha: row.fingerprint,
    notes: delivered.value.coverage === "PARTIAL" ? "content partial" : "content consulted",
  });
  return delivered.value;
}

/** Current Studio qualification of this attempt. Facts stay Studio's. */
export async function readStudioQualification(scope: D8EvidenceScope, request?: TextReadRequest) {
  if (scope.budget.remainingCalls <= 0 || scope.budget.remainingChars <= 0) {
    journalD8(scope, {
      tool: "read_studio_qualification",
      ref: scope.attemptId,
      coverage: "DENIED",
      notes: "budget exhausted",
    });
    return { coverage: "DENIED" as const, reason: "D8_TOOL_BUDGET_EXHAUSTED", content: null };
  }
  scope.budget.remainingCalls -= 1;
  const qualificationSnapshot = await refuseDivergentSnapshot(scope, "read_studio_qualification");
  if (qualificationSnapshot) return qualificationSnapshot;
  const access = await resolveStudioRestitutionAccess(scope);
  if (!access.sdkAuthorized && !access.contentAuthorized) {
    const out = { coverage: "DENIED" as const, reason: access.reason, content: null };
    journalD8(scope, {
      tool: "read_studio_qualification",
      ref: scope.attemptId,
      coverage: "DENIED",
      notes: "attempt access refused",
    });
    charge(scope, out);
    return out;
  }
  const row = (
    await db
      .select({
        id: realizationQualifications.id,
        verdict: realizationQualifications.verdict,
        limitsJson: realizationQualifications.limitsJson,
      })
      .from(realizationQualifications)
      .where(
        and(
          eq(realizationQualifications.attemptId, scope.attemptId),
          eq(realizationQualifications.projectId, scope.projectId),
          eq(realizationQualifications.pilotId, scope.pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (!row) {
    const out = { coverage: "NOT_FOUND" as const, reason: "QUALIFICATION_ABSENT", content: null };
    journalD8(scope, {
      tool: "read_studio_qualification",
      ref: scope.attemptId,
      coverage: "NOT_FOUND",
    });
    charge(scope, out);
    return out;
  }
  const limits = (() => {
    try {
      const parsed = JSON.parse(row.limitsJson || "[]") as unknown;
      return Array.isArray(parsed)
        ? parsed.filter((item) => typeof item === "string" && !item.startsWith("REALIZATION_ANALYSIS:"))
        : [];
    } catch {
      return [];
    }
  })();
  const exposed = access.contentAuthorized;
  const judgmentAbsent = limits.includes("STUDIO_JUDGMENT:ABSENT");
  const text = !exposed
    ? "Qualification enregistrée. Le verdict et les limites dérivées ne sont pas consultables."
    : judgmentAbsent
      ? "Aucun verdict Studio. Le bilan Nora, s'il existe, se lit par son lecteur propre."
      : limits.includes("BILAN_CANONICAL_NO_STUDIO_VERDICT")
        ? `Verdict Studio: ${row.verdict}\nLe texte associé est un bilan Nora, lu par son lecteur propre.\nLimites: ${limits.join(" | ")}`
        : `Verdict Studio: ${row.verdict}\nLimites: ${limits.join(" | ")}`;
  if (!exposed) {
    const out = {
      coverage: "FOUND" as const,
      qualificationId: row.id,
      verdict: null,
      content: text,
      consulted: false,
    };
    journalD8(scope, {
      tool: "read_studio_qualification",
      ref: row.id,
      coverage: "FOUND",
      notes: "verdict not consultable",
    });
    charge(scope, out);
    return out;
  }
  const delivered = deliverPagedText(scope, text, request, (page) => ({
    coverage: page.coverage,
    qualificationId: row.id,
    verdict: row.verdict,
    content: page.excerpt,
    charOffset: page.charOffset,
    charsReturned: page.charsReturned,
    totalChars: page.totalChars,
    nextCharOffset: page.nextCharOffset,
    charLength: page.charLength,
    byteLength: page.utf8Bytes,
    consulted: page.coverage === "CONSULTED",
  }));
  if (!delivered.ok) {
    const out = { ...refusedPage(delivered.reason), qualificationId: row.id, verdict: null };
    journalD8(scope, { tool: "read_studio_qualification", ref: row.id, coverage: "DENIED", notes: delivered.reason });
    charge(scope, out);
    return out;
  }
  journalD8(scope, {
    tool: "read_studio_qualification",
    ref: row.id,
    coverage: delivered.value.coverage === "PARTIAL" ? "PARTIAL" : "CONSULTED",
    notes: "studio facts consulted — not a Nora opinion",
  });
  return delivered.value;
}
