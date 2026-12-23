/**
 * C4 — collect the SDK report, the Git Review Handoff and the Git productions.
 * This is the same restitution owner, limited to reception and consultation.
 * It does not qualify D8 and it does not call Nora.
 */
import { createHash } from "crypto";
import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, realizationHandoffs, technicalContracts } from "@/db/schema";
import { newId } from "@/lib/ids";
import { StudioError } from "@/lib/http-errors";
import { resolveConfiguredEffectProviderMode } from "@/domains/integrations/github-provider";
import { normalizeGitReadPath } from "@/domains/integrations/path-policy";
import {
  compareGitRefs,
  listProjectGitSources,
  readGitCommit,
  readGitFile,
} from "@/domains/integrations/resource-service";
import { mergeAttemptProjection, productionRefIdentity } from "./attempt-observation";
import { claimRestitutionPipelineAtomic } from "./cursor-autonomous-restitution";
import { handoffIntegrityHash, restrictIncomingContent } from "./handoff-integrity";
import {
  HANDOFF_MAX_BYTES,
  MANIFEST_MAX_BYTES,
  SDK_REPORT_MAX_BYTES,
  canonicalGitHubRepository,
  readHandoffIdentity,
  validateManifestText,
  parseDeclaredGitPieces,
  parseMinimalGitPieces,
  validateSdkReportText,
  type ManifestV1,
  type SdkReportV1,
} from "./restitution-format";
import type {
  CursorExecutionPlan,
  CursorLiveProjection,
  RestitutionAvailability,
  RestitutionObjectState,
  SdkOriginalReport,
  TripleRestitution,
} from "./types";

export function assessHandoffIdentity(
  markdown: string,
  expected: {
    attemptId: string;
    projectId: string;
    contractId: string;
    contractVersion: number;
    contractFingerprint: string;
    interventionId: string | null;
    runId: string | null;
    repository: string | null;
  },
): { kind: "absent" | "incomplete" | "contradictory" | "coherent"; reason: string | null } {
  const read = readHandoffIdentity(markdown);
  if (!read) return { kind: "absent", reason: "HANDOFF_IDENTITY_ABSENT" };
  if (read.duplicateKeys.length > 0) return { kind: "contradictory", reason: "HANDOFF_IDENTITY_DUPLICATED" };
  const identity = read.identity;
  if (identity.attemptId && identity.attemptId !== expected.attemptId) {
    return { kind: "contradictory", reason: "HANDOFF_ATTEMPT_MISMATCH" };
  }
  if (identity.projectId && identity.projectId !== expected.projectId) {
    return { kind: "contradictory", reason: "HANDOFF_PROJECT_MISMATCH" };
  }
  if (identity.contractId && identity.contractId !== expected.contractId) {
    return { kind: "contradictory", reason: "HANDOFF_CONTRACT_MISMATCH" };
  }
  if (identity.contractVersion && identity.contractVersion !== String(expected.contractVersion)) {
    return { kind: "contradictory", reason: "HANDOFF_VERSION_MISMATCH" };
  }
  if (identity.contractFingerprint && identity.contractFingerprint !== expected.contractFingerprint) {
    return { kind: "contradictory", reason: "HANDOFF_FINGERPRINT_MISMATCH" };
  }
  if (identity.interventionId && expected.interventionId && identity.interventionId !== expected.interventionId) {
    return { kind: "contradictory", reason: "HANDOFF_INTERVENTION_MISMATCH" };
  }
  if (identity.sdkRunId && expected.runId && identity.sdkRunId !== expected.runId) {
    return { kind: "contradictory", reason: "HANDOFF_SDK_MISMATCH" };
  }
  if (identity.repository && expected.repository) {
    const declared = canonicalGitHubRepository(identity.repository);
    const authorized = canonicalGitHubRepository(expected.repository);
    if (declared.refused || !declared.canonical || declared.canonical !== authorized.canonical) {
      return { kind: "contradictory", reason: "HANDOFF_REPOSITORY_MISMATCH" };
    }
  }
  const missing = ["projectId", "contractId", "contractVersion", "contractFingerprint", "attemptId", "repository"].filter(
    (key) => !identity[key as keyof typeof identity],
  );
  if (expected.interventionId && !identity.interventionId) missing.push("interventionId");
  if (missing.length > 0) return { kind: "incomplete", reason: "HANDOFF_IDENTITY_INCOMPLETE" };
  if (expected.runId && read.sdkRunDisposition === "absent_declared") {
    return { kind: "coherent", reason: "SDK_RUN_DECLARED_ABSENT" };
  }
  if (expected.runId && !identity.sdkRunId) {
    return { kind: "incomplete", reason: "SDK_RUN_OMITTED" };
  }
  return { kind: "coherent", reason: null };
}

export const tripleRestitutionTestHooks: {
  beforeGitRead: (() => Promise<void> | void) | null;
  failPieceReads: number;
} = {
  beforeGitRead: null,
  failPieceReads: 0,
};

function fingerprint(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

function state(
  availability: RestitutionAvailability,
  provenance: string,
  extra: Partial<RestitutionObjectState> = {},
): RestitutionObjectState {
  return { availability, provenance, ...extra };
}

export function sdkOriginalFromAdapterText(input: {
  text: string | null | undefined;
  attemptId: string;
  mode: "SCRIPTED" | "LIVE" | "SUBSTITUTE";
  agentId?: string | null;
  runId?: string | null;
  receivedAt?: string;
}): SdkOriginalReport | null {
  if (!input.text || !input.text.trim()) return null;
  const receivedAt = input.receivedAt ?? new Date().toISOString();
  const restricted = restrictIncomingContent(input.text, SDK_REPORT_MAX_BYTES);
  const base = {
    contentFingerprint: restricted.fingerprint,
    receivedAt,
    provenance: "SDK" as const,
    mode: input.mode,
    attemptId: input.attemptId,
    agentId: input.agentId ?? null,
    runId: input.runId ?? null,
    formatExpected: "sfia.cursor.sdk-report/v1" as const,
  };
  if (restricted.restricted || restricted.tooLarge || !restricted.text) {
    return {
      ...base,
      originalText: null,
      secretRestricted: restricted.restricted,
      parseStatus: restricted.tooLarge ? "too_large" : "rejected",
      parseErrors: [restricted.reason ?? "REJECTED"],
    };
  }
  const parsed = validateSdkReportText(restricted.text);
  return {
    ...base,
    originalText: restricted.text,
    parseStatus: parsed.ok
      ? "valid"
      : parsed.kind === "too_large"
        ? "too_large"
        : parsed.kind === "not_json"
          ? "not_json"
          : parsed.kind === "rejected"
            ? "rejected"
            : "incomplete",
    parseErrors: parsed.ok ? [] : parsed.errors,
  };
}

function unsafePath(path: string | null | undefined): string | null {
  if (!path) return null;
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(path)) return "EXTERNAL_URL_REFUSED";
  if (path.includes("..") || path.startsWith("/") || path.includes("\\")) return "UNSAFE_PATH";
  const normalized = normalizeGitReadPath(path);
  if (!normalized.allowed) return normalized.reason;
  return null;
}

function correlate(report: SdkReportV1, expected: {
  attemptId: string;
  projectId: string;
  contractId: string;
  contractVersion: number;
  contractFingerprint: string;
  interventionId: string | null;
  runId: string | null;
  repository: string | null;
}): string | null {
  if (report.attemptId !== expected.attemptId) return "ATTEMPT_MISMATCH";
  if (report.projectId !== expected.projectId) return "PROJECT_MISMATCH";
  if (report.contractId !== expected.contractId) return "CONTRACT_MISMATCH";
  if (report.contractVersion !== expected.contractVersion) return "VERSION_MISMATCH";
  if (report.contractFingerprint !== expected.contractFingerprint) return "FINGERPRINT_MISMATCH";
  if (expected.interventionId && report.interventionId !== expected.interventionId) {
    return "INTERVENTION_MISMATCH";
  }
  if (expected.runId && report.sdkRunId && report.sdkRunId !== expected.runId) {
    return "SDK_IDENTITY_MISMATCH";
  }
  if (expected.repository && report.repository) {
    const declared = canonicalGitHubRepository(report.repository);
    const authorized = canonicalGitHubRepository(expected.repository);
    if (declared.refused || declared.canonical !== authorized.canonical) return "REPOSITORY_MISMATCH";
  }
  return null;
}

function establishedTerminal(status: string, live: CursorLiveProjection): boolean {
  return (
    status === "COMPLETED" ||
    status === "FAILED" ||
    live.terminalStatus === "finished" ||
    live.terminalStatus === "cancelled" ||
    live.terminalStatus === "error"
  );
}

async function readExact(input: {
  pilotId: string;
  projectId: string;
  repositoryId: string;
  commitSha: string;
  path: string;
}): Promise<{ content: string; blobSha: string | null; error: string | null; contentKind: string | null }> {
  try {
    const commit = await readGitCommit({
      pilotId: input.pilotId,
      projectId: input.projectId,
      repositoryId: input.repositoryId,
      ref: input.commitSha,
    });
    if (commit.sha.toLowerCase() !== input.commitSha.toLowerCase()) {
      return { content: "", blobSha: null, error: "COMMIT_SHA_MISMATCH", contentKind: null };
    }
    const file = await readGitFile({
      pilotId: input.pilotId,
      projectId: input.projectId,
      repositoryId: input.repositoryId,
      path: input.path,
      ref: input.commitSha,
    });
    return {
      content: file.content,
      blobSha: file.provenance.blobSha ?? null,
      error: null,
      contentKind: file.contentKind ?? "text",
    };
  } catch (error) {
    const message = error instanceof StudioError ? error.message : "GIT_READ_FAILED";
    return { content: "", blobSha: null, error: message.slice(0, 160), contentKind: null };
  }
}

export async function collectTripleRestitution(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}): Promise<{
  ran: boolean;
  reason: string;
  dispatchCalls: 0;
  qualificationId: null;
  noraCalled: false;
}> {
  const refused = {
    ran: false,
    dispatchCalls: 0 as const,
    qualificationId: null,
    noraCalled: false as const,
  };
  const row = (
    await db
      .select()
      .from(effectAttempts)
      .where(
        and(
          eq(effectAttempts.id, input.attemptId),
          eq(effectAttempts.projectId, input.projectId),
          eq(effectAttempts.pilotId, input.pilotId),
          eq(effectAttempts.kind, "CURSOR_EXECUTION"),
        ),
      )
      .limit(1)
  )[0];
  if (!row) return { ...refused, reason: "ATTEMPT_NOT_FOUND" };
  const live = JSON.parse(row.resultJson || "{}") as CursorLiveProjection;
  if (!establishedTerminal(row.status, live)) return { ...refused, reason: "NOT_TERMINAL" };
  const plan = JSON.parse(row.planJson) as CursorExecutionPlan;
  if (plan.effectProviderMode === "LIVE") {
    const { realQualificationAllows } = await import("./cursor-attempt-service");
    const githubMode = resolveConfiguredEffectProviderMode();
    const allowed = await realQualificationAllows(plan, input.projectId, false, row.id);
    if (!allowed || (githubMode !== "SCRIPTED" && githubMode !== "REAL")) {
      return { ...refused, reason: "CURSOR_OR_GITHUB_REAL_FORBIDDEN" };
    }
  } else if (plan.effectProviderMode !== "SCRIPTED" || resolveConfiguredEffectProviderMode() !== "SCRIPTED") {
    return { ...refused, reason: "CURSOR_OR_GITHUB_REAL_FORBIDDEN" };
  }
  const githubMode = resolveConfiguredEffectProviderMode();
  const liveLimits = live.limits ?? [];
  const sdkMode: "SCRIPTED" | "LIVE" | "SUBSTITUTE" = liveLimits.includes("LIVE_SDK")
    ? "LIVE"
    : plan.effectProviderMode === "LIVE" || liveLimits.includes("LIVE_PATH_SUBSTITUTED")
      ? "SUBSTITUTE"
      : "SCRIPTED";
  const gitMode: "SCRIPTED" | "SUBSTITUTE" | "REAL" =
    githubMode === "REAL" ? "REAL" : plan.effectProviderMode === "LIVE" ? "SUBSTITUTE" : "SCRIPTED";

  const claim = await claimRestitutionPipelineAtomic({ attemptId: row.id });
  if (!claim.claimed || !claim.ownerToken || claim.version == null) {
    return { ...refused, reason: "COLLECTION_CLAIM_HELD" };
  }

  const contract = (
    await db
      .select({
        interventionId: technicalContracts.interventionId,
        version: technicalContracts.version,
      })
      .from(technicalContracts)
      .where(eq(technicalContracts.id, plan.contractId))
      .limit(1)
  )[0];
  const fresh = JSON.parse(
    (
      await db
        .select({ resultJson: effectAttempts.resultJson })
        .from(effectAttempts)
        .where(eq(effectAttempts.id, row.id))
        .limit(1)
    )[0]?.resultJson || "{}",
  ) as CursorLiveProjection;
  const original =
    fresh.sdkOriginalReport ??
    sdkOriginalFromAdapterText({
      text: fresh.reportMarkdown,
      attemptId: row.id,
      mode: sdkMode,
      agentId: fresh.agentId,
      runId: fresh.runId,
    });

  let sdk = state(original ? "received" : "not_received", "SDK", {
    contentFingerprint: original?.contentFingerprint ?? null,
    receivedAt: original?.receivedAt ?? null,
    mode: sdkMode,
    reason: original ? null : "SDK_RESULT_ABSENT",
  });
  let parsed: SdkReportV1 | null = null;
  let interpretation: TripleRestitution["interpretation"] = null;
  if (!original) sdk = { ...sdk, availability: "not_received" };
  else if (original.secretRestricted || original.parseStatus === "too_large" || !original.originalText) {
    sdk = { ...sdk, availability: "rejected", reason: original.parseErrors[0] ?? original.parseStatus };
  } else {
    const validation = validateSdkReportText(original.originalText);
    const candidate = validation.ok ? validation.value : validation.partial;
    const refsUsable = Boolean(
      candidate?.attemptId &&
        candidate.repository &&
        (candidate.handoffCommitSha || candidate.workSha),
    );
    const explicitRejection =
      original.parseStatus === "rejected" ||
      (!validation.ok && (validation.kind === "rejected" || validation.kind === "too_large"));
    if (explicitRejection) {
      sdk = {
        ...sdk,
        availability: "rejected",
        reason: (!validation.ok ? validation.errors[0] : original.parseErrors[0]) ?? original.parseStatus,
      };
    } else if (!candidate || (!validation.ok && (validation.kind !== "incomplete" || !refsUsable))) {
      sdk = {
        ...sdk,
        availability: "format_incomplete",
        reason: (validation.ok ? null : validation.errors[0]) ?? original.parseStatus,
      };
    } else {
      const mismatch = correlate(candidate, {
        attemptId: row.id,
        projectId: row.projectId,
        contractId: plan.contractId,
        contractVersion: plan.contractVersion,
        contractFingerprint: plan.contractFingerprint,
        interventionId: contract?.interventionId ?? null,
        runId: fresh.runId ?? null,
        repository: plan.gitScope?.repositoryFullName ?? null,
      });
      if (mismatch) sdk = { ...sdk, availability: "incoherent", reason: mismatch };
      else {
        parsed = candidate;
        interpretation = {
          sourceFingerprint: original.contentFingerprint,
          previousParseStatus: original.parseStatus,
          conformance: validation.ok ? validation.conformance : "normalized",
          normalizedFields: validation.ok ? validation.normalizedFields : validation.errors,
          interpretedAt: new Date().toISOString(),
        };
        if (!validation.ok) {
          sdk = { ...sdk, availability: "format_incomplete", reason: validation.errors[0] ?? "INCOMPLETE" };
        } else if (validation.conformance === "normalized") {
          sdk = { ...sdk, availability: "received", reason: `NORMALIZED:${validation.normalizedFields.join(",")}` };
        }
      }
    }
  }

  const prior = fresh.tripleRestitution;
  let handoff = prior?.handoff ?? state("not_received", "GIT", { mode: gitMode });
  let productions = prior?.productions ?? state("not_observed", "GIT", { mode: gitMode, bounded: true });
  let manifestAvailability: RestitutionAvailability = prior?.manifestAvailability ?? "not_received";
  let manifestReason = prior?.manifestReason ?? null;
  let handoffMarkdown = prior?.handoffMarkdown ?? null;
  let manifestText = prior?.manifestText ?? null;
  let productionRefs = prior?.productionRefs ?? [];
  let handoffInsert: {
    markdown: string;
    manifest: ManifestV1 | null;
    status: "RECEIVED" | "INCOMPLETE" | "REJECTED";
  } | null = null;

  if (parsed) {
    const repository = parsed.repository;
    const sources = repository
      ? await listProjectGitSources(input.pilotId, input.projectId)
      : [];
    const source = sources.find((item) => item.fullName === repository && item.access === "current");
    if (!repository || !source) {
      handoff = state("rejected", "GIT", {
        mode: gitMode,
        repository,
        reason: "REPOSITORY_NOT_AUTHORIZED",
      });
      productions = state("rejected", "GIT", {
        mode: gitMode,
        repository,
        reason: "REPOSITORY_NOT_AUTHORIZED",
        bounded: true,
      });
    } else {
      if (tripleRestitutionTestHooks.beforeGitRead) await tripleRestitutionTestHooks.beforeGitRead();
      const pathReason = unsafePath(parsed.handoffPath);
      if (prior?.handoffMarkdown) {
        handoff = prior.handoff;
        handoffMarkdown = prior.handoffMarkdown;
      } else if (!parsed.handoffCommitSha || !parsed.handoffPath) {
        handoff = state("not_received", "GIT", { mode: gitMode, repository, reason: "HANDOFF_REF_ABSENT" });
      } else if (pathReason) {
        handoff = state("rejected", "GIT", { mode: gitMode, repository, reason: pathReason });
      } else {
        const read = await readExact({
          pilotId: input.pilotId,
          projectId: input.projectId,
          repositoryId: source.repositoryId,
          commitSha: parsed.handoffCommitSha,
          path: parsed.handoffPath,
        });
        if (read.error) {
          const missing = /NOT_FOUND|COMMIT_NOT_FOUND|introuvable/i.test(read.error);
          handoff = state(missing ? "not_observed" : "inaccessible", "GIT", {
            mode: gitMode,
            repository,
            commitSha: parsed.handoffCommitSha,
            path: parsed.handoffPath,
            reason: missing ? "PUBLICATION_DECLARED_NOT_OBSERVED" : read.error,
            observedAt: new Date().toISOString(),
          });
        } else {
          const guarded = restrictIncomingContent(read.content, HANDOFF_MAX_BYTES);
          if (guarded.restricted || guarded.tooLarge || !guarded.text) {
            handoff = state("rejected", "GIT", {
              mode: gitMode,
              repository,
              commitSha: parsed.handoffCommitSha,
              path: parsed.handoffPath,
              contentFingerprint: guarded.fingerprint,
              reason: guarded.reason,
            });
          } else {
          const assessment = assessHandoffIdentity(guarded.text, {
            attemptId: row.id,
            projectId: row.projectId,
            contractId: plan.contractId,
            contractVersion: plan.contractVersion,
            contractFingerprint: plan.contractFingerprint,
            interventionId: contract?.interventionId ?? null,
            runId: fresh.runId ?? null,
            repository,
          });
          if (assessment.kind === "contradictory") {
            handoff = state("incoherent", "GIT", {
              mode: gitMode,
              repository,
              commitSha: parsed.handoffCommitSha,
              path: parsed.handoffPath,
              contentFingerprint: guarded.fingerprint,
              reason: assessment.reason,
              observedAt: new Date().toISOString(),
            });
          } else {
          const incomplete = assessment.kind !== "coherent";
          handoffMarkdown = guarded.text;
          handoff = state(incomplete ? "format_incomplete" : "accessible", "GIT", {
            mode: gitMode,
            repository,
            commitSha: parsed.handoffCommitSha,
            blobSha: read.blobSha,
            path: parsed.handoffPath,
            contentFingerprint: guarded.fingerprint,
            observedAt: new Date().toISOString(),
            reason: assessment.reason ?? null,
          });
          handoffInsert = {
            markdown: guarded.text,
            manifest: null,
            status: incomplete ? "INCOMPLETE" : "RECEIVED",
          };
          }
          }
        }
      }

      const manifestPathReason = unsafePath(parsed.manifestPath);
      if (prior?.manifestText && !(prior.productionRefs ?? []).some((item) =>
        item.availability === "inaccessible" || item.availability === "not_observed" || item.availability === "not_received")) {
        manifestText = prior.manifestText;
        manifestAvailability = prior.manifestAvailability ?? "received";
        manifestReason = prior.manifestReason ?? null;
        productionRefs = prior.productionRefs ?? [];
      } else if (!parsed.manifestPath || (!parsed.workSha && !parsed.handoffCommitSha)) {
        manifestAvailability = "not_received";
        manifestReason = "MANIFEST_REF_ABSENT";
      } else if (manifestPathReason) {
        manifestAvailability = "rejected";
        manifestReason = manifestPathReason;
      } else if (parsed.workSha && parsed.workSha === parsed.handoffCommitSha && parsed.manifestPath === parsed.handoffPath) {
        manifestAvailability = "incoherent";
        manifestReason = "MANIFEST_CIRCULAR_REFERENCE";
      } else {
        let manifestCommit = parsed.workSha ?? parsed.handoffCommitSha;
        let manifestRead = await readExact({
          pilotId: input.pilotId,
          projectId: input.projectId,
          repositoryId: source.repositoryId,
          commitSha: manifestCommit ?? "",
          path: parsed.manifestPath,
        });
        if (
          manifestRead.error &&
          /NOT_FOUND|COMMIT_NOT_FOUND/i.test(manifestRead.error) &&
          parsed.handoffCommitSha &&
          parsed.handoffCommitSha !== manifestCommit
        ) {
          manifestCommit = parsed.handoffCommitSha;
          manifestRead = await readExact({
            pilotId: input.pilotId,
            projectId: input.projectId,
            repositoryId: source.repositoryId,
            commitSha: parsed.handoffCommitSha,
            path: parsed.manifestPath,
          });
        }
        if (manifestRead.error) {
          manifestAvailability = /NOT_FOUND|COMMIT_NOT_FOUND/i.test(manifestRead.error)
            ? "not_observed"
            : "inaccessible";
          manifestReason = manifestRead.error;
        } else {
          const guardedManifest = restrictIncomingContent(manifestRead.content, MANIFEST_MAX_BYTES);
          if (guardedManifest.restricted || guardedManifest.tooLarge || !guardedManifest.text) {
            manifestAvailability = "rejected";
            manifestReason = guardedManifest.reason;
          } else {
          manifestText = prior?.manifestText ?? guardedManifest.text;
          const manifest = validateManifestText(prior?.manifestText ?? guardedManifest.text);
          if (!manifest.ok) {
            manifestAvailability = "format_incomplete";
            manifestReason = manifest.errors[0] ?? "MANIFEST_INCOMPLETE";
          } else if (manifest.value.entries.some((entry) => entry.attemptId !== row.id)) {
            manifestAvailability = "incoherent";
            manifestReason = "MANIFEST_ATTEMPT_MISMATCH";
          } else {
            manifestAvailability = "received";
            manifestReason = null;
            if (handoffInsert) handoffInsert.manifest = manifest.value;
            productionRefs = [];
            for (const entry of manifest.value.entries) {
              if (entry.repository && entry.repository !== repository) {
                productionRefs.push({
                  path: entry.path ?? entry.nativeRef ?? "",
                  commitSha: entry.commit,
                  availability: "rejected",
                  reason: "OTHER_REPOSITORY",
                });
                continue;
              }
              if (entry.path === parsed.manifestPath && !entry.commit && entry.absenceReason) {
                productionRefs.push({
                  path: entry.path,
                  commitSha: null,
                  availability: "received",
                  reason: "MANIFEST_SELF_REFERENCE_WITHOUT_SHA",
                });
                continue;
              }
              if (entry.path === parsed.manifestPath && entry.commit === manifestCommit) {
                productionRefs.push({
                  path: entry.path ?? "",
                  commitSha: entry.commit,
                  availability: "incoherent",
                  reason: "MANIFEST_SELF_REFERENCE",
                });
                continue;
              }
              if (entry.nativeRef && !entry.commit && !entry.path) {
                productionRefs.push({
                  path: entry.nativeRef,
                  commitSha: null,
                  availability: "received",
                  reason: "SDK_NATIVE_REFERENCE",
                });
                continue;
              }
              if (entry.repository && entry.repository !== repository) {
                productionRefs.push({
                  path: entry.path ?? entry.nativeRef ?? "",
                  commitSha: entry.commit,
                  availability: "rejected",
                  reason: "OTHER_REPOSITORY",
                });
                continue;
              }
              const entryPathReason = unsafePath(entry.path);
              if (!entry.commit || !entry.path || entryPathReason) {
                productionRefs.push({
                  path: entry.path ?? entry.nativeRef ?? "",
                  commitSha: entry.commit,
                  availability: "rejected",
                  reason: entryPathReason ?? "UNADDRESSABLE",
                });
                continue;
              }
              if (tripleRestitutionTestHooks.failPieceReads > 0) {
                tripleRestitutionTestHooks.failPieceReads -= 1;
                productionRefs.push({
                  path: entry.path,
                  commitSha: entry.commit,
                  availability: "inaccessible",
                  reason: "READ_FAILED",
                });
                continue;
              }
              const piece = await readExact({
                pilotId: input.pilotId,
                projectId: input.projectId,
                repositoryId: source.repositoryId,
                commitSha: entry.commit,
                path: entry.path,
              });
              const pieceFingerprint = piece.content ? fingerprint(piece.content) : null;
              const fingerprintMismatch =
                Boolean(entry.contentFingerprint) && pieceFingerprint !== entry.contentFingerprint;
              productionRefs.push({
                path: entry.path,
                commitSha: entry.commit,
                availability: piece.error ? "inaccessible" : fingerprintMismatch ? "incoherent" : "accessible",
                reason: piece.error ?? (fingerprintMismatch ? "PIECE_FINGERPRINT_MISMATCH" : null),
              });
            }
          }
          }
        }
      }

      if (
        prior?.productions.availability === "publication_observed" ||
        prior?.productions.availability === "rejected"
      ) {
        productions = prior.productions;
      } else if (!parsed.workSha) {
        productions = state("not_received", "GIT", {
          mode: gitMode,
          repository,
          bounded: true,
          reason: parsed.absences[0] ?? "WORK_SHA_ABSENT",
        });
      } else {
        try {
          const commit = await readGitCommit({
            pilotId: input.pilotId,
            projectId: input.projectId,
            repositoryId: source.repositoryId,
            ref: parsed.workSha,
          });
          if (parsed.baseSha) {
            await compareGitRefs({
              pilotId: input.pilotId,
              projectId: input.projectId,
              repositoryId: source.repositoryId,
              base: parsed.baseSha,
              head: parsed.workSha,
            });
          }
          productions = state(
            commit.sha.toLowerCase() === parsed.workSha.toLowerCase()
              ? "publication_observed"
              : "not_observed",
            "GIT",
            {
              mode: gitMode,
              repository,
              commitSha: parsed.workSha,
              observedAt: new Date().toISOString(),
              bounded: true,
              reason: "COMPARE_BOUNDED_WITHOUT_HUNKS",
            },
          );
        } catch {
          productions = state("publication_declared", "GIT", {
            mode: gitMode,
            repository,
            commitSha: parsed.workSha,
            bounded: true,
            reason: "PUBLICATION_DECLARED_NOT_OBSERVED",
          });
        }
      }
    }
  }

  const mandateRepository = canonicalGitHubRepository(
    plan.gitScope?.repositoryFullName ?? null,
  ).canonical;
  const reportRejected = sdk.availability === "rejected" || sdk.availability === "incoherent";
  const priorRefs = prior?.productionRefs ?? [];
  if (original?.originalText && !original.secretRestricted && !reportRejected) {
    const pieces = parseMinimalGitPieces(original.originalText);
    if (pieces.length > 0) {
      const sources = await listProjectGitSources(input.pilotId, input.projectId);
      const seeded: NonNullable<TripleRestitution["productionRefs"]> = [...productionRefs];
      for (const earlier of priorRefs) {
        if (!seeded.some((item) => productionRefIdentity(item) === productionRefIdentity(earlier))) {
          seeded.push(earlier);
        }
      }
      const kept = seeded.filter(
        (item) => item.availability !== "inaccessible" && item.availability !== "not_observed",
      );
      const nextRefs: NonNullable<TripleRestitution["productionRefs"]> = [...kept];
      const handoffPiece = pieces.find((piece) => piece.role === "review-handoff") ?? null;
      if (handoffPiece && !handoffMarkdown) {
        const canonicalPiece = canonicalGitHubRepository(handoffPiece.repository).canonical;
        const pathReason = unsafePath(handoffPiece.path);
        if (!mandateRepository || !canonicalPiece || canonicalPiece !== mandateRepository) {
          handoff = state("rejected", "GIT", {
            mode: gitMode,
            repository: canonicalPiece,
            commitSha: handoffPiece.commit,
            path: handoffPiece.path,
            reason: "MANDATE_REPOSITORY_MISMATCH",
          });
        } else if (pathReason) {
          handoff = state("rejected", "GIT", {
            mode: gitMode,
            repository: canonicalPiece,
            path: handoffPiece.path,
            reason: pathReason,
          });
        } else {
          const source = sources.find((item) => item.fullName === canonicalPiece && item.access === "current");
          if (!source) {
            handoff = state("rejected", "GIT", {
              mode: gitMode,
              repository: canonicalPiece,
              commitSha: handoffPiece.commit,
              path: handoffPiece.path,
              reason: "REPOSITORY_NOT_AUTHORIZED",
            });
          } else {
            const read = await readExact({
              pilotId: input.pilotId,
              projectId: input.projectId,
              repositoryId: source.repositoryId,
              commitSha: handoffPiece.commit,
              path: handoffPiece.path,
            });
            if (read.error) {
              const missing = /NOT_FOUND|COMMIT_NOT_FOUND|introuvable/i.test(read.error);
              handoff = state(missing ? "not_observed" : "inaccessible", "GIT", {
                mode: gitMode,
                repository: canonicalPiece,
                commitSha: handoffPiece.commit,
                path: handoffPiece.path,
                reason: missing ? "PUBLICATION_DECLARED_NOT_OBSERVED" : read.error,
                observedAt: new Date().toISOString(),
              });
            } else {
              const guarded = restrictIncomingContent(read.content, HANDOFF_MAX_BYTES);
              if (guarded.restricted || guarded.tooLarge || !guarded.text) {
                handoff = state("rejected", "GIT", {
                  mode: gitMode,
                  repository: canonicalPiece,
                  commitSha: handoffPiece.commit,
                  path: handoffPiece.path,
                  contentFingerprint: guarded.fingerprint,
                  reason: guarded.reason,
                });
              } else {
                const assessment = assessHandoffIdentity(guarded.text, {
                  attemptId: row.id,
                  projectId: row.projectId,
                  contractId: plan.contractId,
                  contractVersion: plan.contractVersion,
                  contractFingerprint: plan.contractFingerprint,
                  interventionId: contract?.interventionId ?? null,
                  runId: fresh.runId ?? null,
                  repository: canonicalPiece,
                });
                if (assessment.kind === "contradictory") {
                  handoff = state("incoherent", "GIT", {
                    mode: gitMode,
                    repository: canonicalPiece,
                    commitSha: handoffPiece.commit,
                    path: handoffPiece.path,
                    contentFingerprint: guarded.fingerprint,
                    reason: assessment.reason,
                    observedAt: new Date().toISOString(),
                  });
                } else {
                  const incomplete = assessment.kind !== "coherent";
                  handoffMarkdown = guarded.text;
                  handoff = state(incomplete ? "format_incomplete" : "accessible", "GIT", {
                    mode: gitMode,
                    repository: canonicalPiece,
                    commitSha: handoffPiece.commit,
                    blobSha: read.blobSha,
                    path: handoffPiece.path,
                    contentFingerprint: guarded.fingerprint,
                    observedAt: new Date().toISOString(),
                    reason: assessment.reason ?? null,
                  });
                  handoffInsert = {
                    markdown: guarded.text,
                    manifest: null,
                    status: incomplete ? "INCOMPLETE" : "RECEIVED",
                  };
                }
              }
            }
          }
        }
      }
      for (const piece of pieces.filter((item) => item.role !== "review-handoff")) {
        const canonicalPiece = canonicalGitHubRepository(piece.repository).canonical;
        const already = kept.find(
          (item) =>
            productionRefIdentity(item) ===
            productionRefIdentity({
              repository: canonicalPiece,
              commitSha: piece.commit,
              path: piece.path,
            }),
        );
        if (already) continue;
        if (!mandateRepository) {
          nextRefs.push({
            path: piece.path,
            commitSha: piece.commit,
            repository: canonicalPiece,
            availability: "received",
            reason: "MANDATE_REPOSITORY_UNSTATED",
          });
          continue;
        }
        if (!canonicalPiece || canonicalPiece !== mandateRepository) {
          nextRefs.push({
            path: piece.path,
            commitSha: piece.commit,
            repository: canonicalPiece,
            availability: "rejected",
            reason: "MANDATE_REPOSITORY_MISMATCH",
          });
          continue;
        }
        const source = sources.find((item) => item.fullName === canonicalPiece && item.access === "current");
        if (!source) {
          nextRefs.push({
            path: piece.path,
            commitSha: piece.commit,
            repository: canonicalPiece,
            availability: "rejected",
            reason: "REPOSITORY_NOT_AUTHORIZED",
          });
          continue;
        }
        const pieceRead = await readExact({
          pilotId: input.pilotId,
          projectId: input.projectId,
          repositoryId: source.repositoryId,
          commitSha: piece.commit,
          path: piece.path,
        });
        const notConsultable =
          !pieceRead.error &&
          (pieceRead.contentKind === "binary" || pieceRead.contentKind === "too_large");
        nextRefs.push({
          path: piece.path,
          commitSha: piece.commit,
          repository: canonicalPiece,
          availability: pieceRead.error ? "inaccessible" : notConsultable ? "received" : "accessible",
          reason: pieceRead.error
            ? pieceRead.error
            : notConsultable
              ? "CONTENT_PRESENT_NOT_CONSULTABLE"
              : "CONTENT_ACCESSIBLE_ATTRIBUTION_UNPROVEN",
        });
      }
      for (const piece of parseDeclaredGitPieces(original.originalText)) {
        if (piece.role === "review-handoff" || piece.commit) continue;
        const canonicalPiece = canonicalGitHubRepository(piece.repository).canonical;
        if (nextRefs.some((item) => item.path === piece.path)) continue;
        nextRefs.push({
          path: piece.path,
          commitSha: null,
          repository: canonicalPiece,
          availability: "rejected",
          reason: "COMMIT_SHA_INCOMPLETE",
        });
      }
      productionRefs = nextRefs;
      const accessible = nextRefs.find((item) => item.availability === "accessible");
      if (accessible) {
        productions = state("publication_observed", "GIT", {
          mode: gitMode,
          repository: accessible.repository ?? null,
          commitSha: accessible.commitSha,
          path: accessible.path,
          bounded: true,
          reason: "MINIMAL_GIT_PIECE_ATTRIBUTION_UNPROVEN",
        });
      }
    }
  } else if (original?.originalText && !original.secretRestricted && !reportRejected) {
    for (const piece of parseDeclaredGitPieces(original.originalText)) {
      if (piece.role === "review-handoff" || piece.commit) continue;
      if (productionRefs.some((item) => item.path === piece.path)) continue;
      productionRefs.push({
        path: piece.path,
        commitSha: null,
        repository: canonicalGitHubRepository(piece.repository).canonical,
        availability: "rejected",
        reason: "COMMIT_SHA_INCOMPLETE",
      });
    }
  }

  const triple: TripleRestitution = {
    collectedAt: new Date().toISOString(),
    sdk,
    handoff,
    productions,
    manifestAvailability,
    manifestReason,
    handoffMarkdown,
    manifestText,
    interpretation,
    productionRefs,
  };
  const stored = await persistCollectionMerge({
    attemptId: row.id,
    ownerToken: claim.ownerToken,
    expectedVersion: claim.version,
    patch: {
      restitutionCollectionMode:
        plan.effectProviderMode !== "LIVE"
          ? "C4"
          : resolveConfiguredEffectProviderMode() === "REAL"
            ? "C5"
            : "C5_SUBSTITUTE",
      restitutionPipelineStatus: "PARTIAL",
      tripleRestitution: triple,
    },
    handoffInsert:
      handoffInsert && plan.contractFingerprint === row.fingerprint
        ? {
            pilotId: input.pilotId,
            projectId: input.projectId,
            contractId: plan.contractId,
            contractVersion: plan.contractVersion,
            contractFingerprint: plan.contractFingerprint,
            markdown: handoffInsert.markdown,
            status: handoffInsert.status,
            manifest: handoffInsert.manifest,
            sourceKind: gitMode === "REAL" ? "GITHUB_REAL" : gitMode === "SUBSTITUTE" ? "SUBSTITUTE" : "SCRIPTED",
          }
        : null,
  });
  return {
    ran: stored,
    reason: stored ? "COLLECTED" : "OWNERSHIP_LOST",
    dispatchCalls: 0,
    qualificationId: null,
    noraCalled: false,
  };
}

export async function persistCollectionMerge(input: {
  attemptId: string;
  ownerToken: string;
  expectedVersion: number;
  patch: Partial<CursorLiveProjection>;
  handoffInsert?: {
    pilotId: string;
    projectId: string;
    contractId: string;
    contractVersion: number;
    contractFingerprint: string;
    markdown: string;
    status: "RECEIVED" | "INCOMPLETE" | "REJECTED";
    manifest: ManifestV1 | null;
    sourceKind?: "SCRIPTED" | "SUBSTITUTE" | "GITHUB_REAL";
  } | null;
}): Promise<boolean> {
  const leaseExpiresAt = new Date(Date.now() + 120_000).toISOString();
  return db.transaction(async (tx) => {
    const locked = (
      await tx
        .select()
        .from(effectAttempts)
        .where(eq(effectAttempts.id, input.attemptId))
        .for("update")
        .limit(1)
    )[0];
    if (!locked) return false;
    const fresh = JSON.parse(locked.resultJson || "{}") as CursorLiveProjection & {
      restitutionOwnerToken?: string;
      restitutionVersion?: number;
      restitutionLeaseExpiresAt?: string;
    };
    const leaseOpen =
      Boolean(fresh.restitutionLeaseExpiresAt) &&
      new Date(fresh.restitutionLeaseExpiresAt as string).getTime() > Date.now();
    if (
      fresh.restitutionOwnerToken !== input.ownerToken ||
      (fresh.restitutionVersion ?? 0) !== input.expectedVersion ||
      !leaseOpen
    ) {
      return false;
    }
    const merged = {
      ...mergeAttemptProjection(fresh, input.patch),
      restitutionOwnerToken: input.ownerToken,
      restitutionVersion: input.expectedVersion,
      restitutionLeaseExpiresAt: leaseExpiresAt,
    };
    const updated = await tx
      .update(effectAttempts)
      .set({ resultJson: JSON.stringify(merged), updatedAt: new Date() })
      .where(eq(effectAttempts.id, input.attemptId))
      .returning({ id: effectAttempts.id });
    if (!updated[0]) return false;
    if (input.handoffInsert && input.handoffInsert.status !== "REJECTED") {
      const existing = (
        await tx
          .select({ id: realizationHandoffs.id })
          .from(realizationHandoffs)
          .where(eq(realizationHandoffs.attemptId, input.attemptId))
          .limit(1)
      )[0];
      if (!existing) {
        const now = new Date();
        const manifestJson = JSON.stringify(input.handoffInsert.manifest ?? { entries: [] });
        await tx.insert(realizationHandoffs).values({
          id: newId("rhf"),
          attemptId: input.attemptId,
          projectId: input.handoffInsert.projectId,
          pilotId: input.handoffInsert.pilotId,
          contractId: input.handoffInsert.contractId,
          contractVersion: input.handoffInsert.contractVersion,
          contractFingerprint: input.handoffInsert.contractFingerprint,
          status: input.handoffInsert.status,
          reportMarkdown: input.handoffInsert.markdown,
          manifestJson,
          integrityHash: handoffIntegrityHash({
            attemptId: input.attemptId,
            contractFingerprint: input.handoffInsert.contractFingerprint,
            reportMarkdown: input.handoffInsert.markdown,
            manifest: JSON.parse(manifestJson) as import("./handoff-integrity").HandoffManifest,
          }),
          sourceKind: input.handoffInsert.sourceKind ?? "SCRIPTED",
          limitsJson: JSON.stringify(["C4_GIT_HANDOFF", "NOT_A_D8_QUALIFICATION"]),
          createdAt: now,
          updatedAt: now,
        });
      }
    }
    return true;
  });
}
