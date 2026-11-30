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
import { mergeAttemptProjection } from "./attempt-observation";
import { claimRestitutionPipelineAtomic } from "./cursor-autonomous-restitution";
import { handoffIntegrityHash } from "./handoff-integrity";
import {
  HANDOFF_MAX_BYTES,
  handoffHeadingGaps,
  validateManifestText,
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

const SECRET_RE =
  /BEGIN PRIVATE KEY|\bsk-[A-Za-z0-9]{20,}\b|(?:api[_-]?key|secret|password)\s*[:=]\s*\S+/i;

export const tripleRestitutionTestHooks: { beforeGitRead: (() => Promise<void> | void) | null } = {
  beforeGitRead: null,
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
  mode: "SCRIPTED" | "LIVE";
  agentId?: string | null;
  runId?: string | null;
  receivedAt?: string;
}): SdkOriginalReport | null {
  if (!input.text || !input.text.trim()) return null;
  const receivedAt = input.receivedAt ?? new Date().toISOString();
  const contentFingerprint = fingerprint(input.text);
  const base = {
    contentFingerprint,
    receivedAt,
    provenance: "SDK" as const,
    mode: input.mode,
    attemptId: input.attemptId,
    agentId: input.agentId ?? null,
    runId: input.runId ?? null,
    formatExpected: "sfia.cursor.sdk-report/v1" as const,
  };
  if (SECRET_RE.test(input.text)) {
    return {
      ...base,
      originalText: null,
      secretRestricted: true,
      parseStatus: "rejected",
      parseErrors: ["SECRET_RESTRICTED"],
    };
  }
  const parsed = validateSdkReportText(input.text);
  return {
    ...base,
    originalText: input.text,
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
  if (expected.repository && report.repository && report.repository !== expected.repository) {
    return "REPOSITORY_MISMATCH";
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
}): Promise<{ content: string; blobSha: string | null; error: string | null }> {
  try {
    const commit = await readGitCommit({
      pilotId: input.pilotId,
      projectId: input.projectId,
      repositoryId: input.repositoryId,
      ref: input.commitSha,
    });
    if (commit.sha.toLowerCase() !== input.commitSha.toLowerCase()) {
      return { content: "", blobSha: null, error: "COMMIT_SHA_MISMATCH" };
    }
    const file = await readGitFile({
      pilotId: input.pilotId,
      projectId: input.projectId,
      repositoryId: input.repositoryId,
      path: input.path,
      ref: input.commitSha,
    });
    return { content: file.content, blobSha: file.provenance.blobSha ?? null, error: null };
  } catch (error) {
    const message = error instanceof StudioError ? error.message : "GIT_READ_FAILED";
    return { content: "", blobSha: null, error: message.slice(0, 160) };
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
  if (plan.effectProviderMode !== "SCRIPTED" || resolveConfiguredEffectProviderMode() !== "SCRIPTED") {
    return { ...refused, reason: "CURSOR_OR_GITHUB_REAL_FORBIDDEN" };
  }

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
      mode: "SCRIPTED",
      agentId: fresh.agentId,
      runId: fresh.runId,
    });

  let sdk = state(original ? "received" : "not_received", "SDK", {
    contentFingerprint: original?.contentFingerprint ?? null,
    receivedAt: original?.receivedAt ?? null,
    mode: "SCRIPTED",
    reason: original ? null : "SDK_RESULT_ABSENT",
  });
  let parsed: SdkReportV1 | null = null;
  if (!original) sdk = { ...sdk, availability: "not_received" };
  else if (original.secretRestricted || original.parseStatus === "rejected") {
    sdk = { ...sdk, availability: "rejected", reason: original.parseErrors[0] ?? "REJECTED" };
  } else if (original.parseStatus !== "valid" || !original.originalText) {
    sdk = {
      ...sdk,
      availability: "format_incomplete",
      reason: original.parseErrors[0] ?? original.parseStatus,
    };
  } else {
    const validation = validateSdkReportText(original.originalText);
    if (!validation.ok) {
      sdk = { ...sdk, availability: "format_incomplete", reason: validation.errors[0] ?? "INCOMPLETE" };
    } else {
      const mismatch = correlate(validation.value, {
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
      else parsed = validation.value;
    }
  }

  const prior = fresh.tripleRestitution;
  let handoff = prior?.handoff ?? state("not_received", "GIT", { mode: "SCRIPTED" });
  let productions = prior?.productions ?? state("not_observed", "GIT", { mode: "SCRIPTED", bounded: true });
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
    const source = sources.find((item) => item.fullName === repository);
    if (!repository || !source) {
      handoff = state("rejected", "GIT", {
        mode: "SCRIPTED",
        repository,
        reason: "REPOSITORY_NOT_AUTHORIZED",
      });
      productions = state("rejected", "GIT", {
        mode: "SCRIPTED",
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
        handoff = state("not_received", "GIT", { mode: "SCRIPTED", repository, reason: "HANDOFF_REF_ABSENT" });
      } else if (pathReason) {
        handoff = state("rejected", "GIT", { mode: "SCRIPTED", repository, reason: pathReason });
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
            mode: "SCRIPTED",
            repository,
            commitSha: parsed.handoffCommitSha,
            path: parsed.handoffPath,
            reason: missing ? "PUBLICATION_DECLARED_NOT_OBSERVED" : read.error,
            observedAt: new Date().toISOString(),
          });
        } else if (SECRET_RE.test(read.content)) {
          handoff = state("rejected", "GIT", {
            mode: "SCRIPTED",
            repository,
            commitSha: parsed.handoffCommitSha,
            path: parsed.handoffPath,
            contentFingerprint: fingerprint(read.content),
            reason: "SECRET_RESTRICTED",
          });
        } else {
          const gaps = handoffHeadingGaps(read.content);
          const tooLarge = new TextEncoder().encode(read.content).length > HANDOFF_MAX_BYTES;
          handoffMarkdown = read.content;
          handoff = state(tooLarge || gaps.length > 0 ? "format_incomplete" : "accessible", "GIT", {
            mode: "SCRIPTED",
            repository,
            commitSha: parsed.handoffCommitSha,
            blobSha: read.blobSha,
            path: parsed.handoffPath,
            contentFingerprint: fingerprint(read.content),
            observedAt: new Date().toISOString(),
            reason: tooLarge ? "HANDOFF_TOO_LARGE" : gaps.length ? `MISSING_${gaps[0]}` : null,
          });
          handoffInsert = {
            markdown: read.content,
            manifest: null,
            status: gaps.length > 0 ? "INCOMPLETE" : "RECEIVED",
          };
        }
      }

      const manifestPathReason = unsafePath(parsed.manifestPath);
      if (prior?.manifestText) {
        manifestText = prior.manifestText;
        manifestAvailability = prior.manifestAvailability ?? "received";
        manifestReason = prior.manifestReason ?? null;
        productionRefs = prior.productionRefs ?? [];
      } else if (!parsed.manifestPath || !parsed.handoffCommitSha) {
        manifestAvailability = "not_received";
        manifestReason = "MANIFEST_REF_ABSENT";
      } else if (manifestPathReason) {
        manifestAvailability = "rejected";
        manifestReason = manifestPathReason;
      } else if (parsed.workSha && parsed.workSha === parsed.handoffCommitSha && parsed.manifestPath === parsed.handoffPath) {
        manifestAvailability = "incoherent";
        manifestReason = "MANIFEST_CIRCULAR_REFERENCE";
      } else {
        const manifestRead = await readExact({
          pilotId: input.pilotId,
          projectId: input.projectId,
          repositoryId: source.repositoryId,
          commitSha: parsed.handoffCommitSha,
          path: parsed.manifestPath,
        });
        if (manifestRead.error) {
          manifestAvailability = /NOT_FOUND|COMMIT_NOT_FOUND/i.test(manifestRead.error)
            ? "not_observed"
            : "inaccessible";
          manifestReason = manifestRead.error;
        } else {
          manifestText = manifestRead.content;
          const manifest = validateManifestText(manifestRead.content);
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
              if (entry.path === parsed.manifestPath && entry.commit === parsed.handoffCommitSha) {
                productionRefs.push({
                  path: entry.path ?? "",
                  commitSha: entry.commit,
                  availability: "incoherent",
                  reason: "MANIFEST_SELF_REFERENCE",
                });
                continue;
              }
              if (entry.nativeRef && !entry.commit) {
                productionRefs.push({
                  path: entry.nativeRef,
                  commitSha: null,
                  availability: "not_observed",
                  reason: "EXTERNAL_ARTEFACT_NOT_CONSULTED",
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
              const piece = await readExact({
                pilotId: input.pilotId,
                projectId: input.projectId,
                repositoryId: source.repositoryId,
                commitSha: entry.commit,
                path: entry.path,
              });
              productionRefs.push({
                path: entry.path,
                commitSha: entry.commit,
                availability: piece.error ? "inaccessible" : "accessible",
                reason: piece.error,
              });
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
          mode: "SCRIPTED",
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
              mode: "SCRIPTED",
              repository,
              commitSha: parsed.workSha,
              observedAt: new Date().toISOString(),
              bounded: true,
              reason: "COMPARE_BOUNDED_WITHOUT_HUNKS",
            },
          );
        } catch {
          productions = state("publication_declared", "GIT", {
            mode: "SCRIPTED",
            repository,
            commitSha: parsed.workSha,
            bounded: true,
            reason: "PUBLICATION_DECLARED_NOT_OBSERVED",
          });
        }
      }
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
    productionRefs,
  };
  const stored = await persistCollectionMerge({
    attemptId: row.id,
    ownerToken: claim.ownerToken,
    expectedVersion: claim.version,
    patch: {
      sdkOriginalReport: original,
      restitutionCollectionMode: "C4",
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
          manifestJson: JSON.stringify(input.handoffInsert.manifest ?? { entries: [] }),
          integrityHash: handoffIntegrityHash({
            attemptId: input.attemptId,
            contractFingerprint: input.handoffInsert.contractFingerprint,
            reportMarkdown: input.handoffInsert.markdown,
            manifest: {},
          }),
          sourceKind: "SCRIPTED",
          limitsJson: JSON.stringify(["C4_GIT_HANDOFF", "NOT_A_D8_QUALIFICATION"]),
          createdAt: now,
          updatedAt: now,
        });
      }
    }
    return true;
  });
}
