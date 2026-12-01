/**
 * Shared Studio qualification feed.
 * The explicit route and the post-collection path both call this owner.
 * Nora is not required. A revoked repository does not leak stored piece content.
 */
import { createHash } from "node:crypto";
import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db/client";
import {
  authorizedRepositories,
  effectAttempts,
  integrationAuthorizations,
  projectGitLinks,
  realizationHandoffs,
  realizationQualifications,
} from "@/db/schema";
import { getRealizationHandoff } from "@/domains/execution/cursor-handoff";
import { assessRealizationDossier } from "@/domains/execution/realization-dossier";
import type { CursorExecutionPlan, CursorLiveProjection } from "@/domains/execution/types";
import {
  restrictIncomingContent,
  type HandoffManifest,
} from "@/domains/execution/handoff-integrity";
import { HANDOFF_MAX_BYTES, MANIFEST_MAX_BYTES } from "@/domains/execution/restitution-format";
import { StudioError } from "@/lib/http-errors";
import {
  qualifyCursorRealization,
  type CursorQualificationInput,
  type CursorQualificationResult,
} from "./cursor-qualify";

export type StudioRestitutionAccess = {
  contentAuthorized: boolean;
  reason: "MISSING" | "AUTHORIZED" | "LOCAL_NO_REMOTE" | "ACCESS_NOT_CURRENT";
  repositoryDeclared: boolean;
  handoff: {
    id: string;
    status: string;
    integrityHash: string | null;
    reportMarkdown: string | null;
    manifest: HandoffManifest | null;
  } | null;
};

function declaredRepository(plan: CursorExecutionPlan | null, live: CursorLiveProjection | null): string | null {
  return (
    plan?.gitScope?.repositoryFullName ??
    live?.tripleRestitution?.handoff?.repository ??
    live?.tripleRestitution?.productions?.repository ??
    null
  );
}

export async function studioRepositoryGate(input: {
  pilotId: string;
  projectId: string;
  repositoryFullName: string | null;
}): Promise<"authorized" | "not_governed" | "not_current"> {
  if (!input.repositoryFullName) return "not_governed";
  const rows = await db
    .select({
      linkStatus: projectGitLinks.status,
      repoStatus: authorizedRepositories.status,
      authStatus: integrationAuthorizations.status,
    })
    .from(projectGitLinks)
    .innerJoin(authorizedRepositories, eq(projectGitLinks.repositoryId, authorizedRepositories.id))
    .leftJoin(
      integrationAuthorizations,
      eq(authorizedRepositories.authorizationId, integrationAuthorizations.id),
    )
    .where(
      and(
        eq(projectGitLinks.projectId, input.projectId),
        eq(projectGitLinks.pilotId, input.pilotId),
        eq(authorizedRepositories.fullName, input.repositoryFullName),
      ),
    );
  if (rows.length === 0) return "not_governed";
  const current = rows.some(
    (row) =>
      row.linkStatus === "ATTACHED" &&
      row.repoStatus === "ACTIVE" &&
      row.authStatus === "CONNECTED",
  );
  return current ? "authorized" : "not_current";
}

export async function resolveStudioRestitutionAccess(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}): Promise<StudioRestitutionAccess> {
  const view = await getRealizationHandoff(input);
  const attempt = (
    await db
      .select({ planJson: effectAttempts.planJson, resultJson: effectAttempts.resultJson })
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
  if (!attempt || !view.handoff) {
    return {
      contentAuthorized: false,
      reason: "MISSING",
      repositoryDeclared: false,
      handoff: null,
    };
  }
  let plan: CursorExecutionPlan | null = null;
  let live: CursorLiveProjection | null = null;
  try {
    plan = JSON.parse(attempt.planJson || "{}") as CursorExecutionPlan;
    live = JSON.parse(attempt.resultJson || "{}") as CursorLiveProjection;
  } catch {
    plan = null;
    live = null;
  }
  const repository = declaredRepository(plan, live);
  const gate = await studioRepositoryGate({
    pilotId: input.pilotId,
    projectId: input.projectId,
    repositoryFullName: repository,
  });
  if (gate === "authorized" || gate === "not_current") {
    const allowed = gate === "authorized" && view.currentAccess === "authorized";
    return {
      contentAuthorized: allowed,
      reason: allowed ? "AUTHORIZED" : "ACCESS_NOT_CURRENT",
      repositoryDeclared: true,
      handoff: {
        id: view.handoff.id,
        status: view.handoff.status,
        integrityHash: allowed ? view.handoff.integrityHash : null,
        reportMarkdown: allowed ? view.handoff.reportMarkdown : null,
        manifest: allowed ? view.handoff.manifest : null,
      },
    };
  }
  const row = (
    await db
      .select()
      .from(realizationHandoffs)
      .where(
        and(
          eq(realizationHandoffs.id, view.handoff.id),
          eq(realizationHandoffs.pilotId, input.pilotId),
          eq(realizationHandoffs.projectId, input.projectId),
        ),
      )
      .limit(1)
  )[0];
  const report = row?.reportMarkdown
    ? restrictIncomingContent(row.reportMarkdown, HANDOFF_MAX_BYTES)
    : null;
  const manifestRaw = row?.manifestJson
    ? restrictIncomingContent(row.manifestJson, MANIFEST_MAX_BYTES)
    : null;
  let manifest: HandoffManifest | null = null;
  if (manifestRaw && !manifestRaw.restricted && !manifestRaw.tooLarge && manifestRaw.text) {
    try {
      manifest = JSON.parse(manifestRaw.text) as HandoffManifest;
    } catch {
      manifest = null;
    }
  }
  return {
    contentAuthorized: true,
    reason: "LOCAL_NO_REMOTE",
    repositoryDeclared: false,
    handoff: {
      id: view.handoff.id,
      status: view.handoff.status,
      integrityHash: row?.integrityHash ?? null,
      reportMarkdown: report && !report.restricted && !report.tooLarge ? report.text : null,
      manifest,
    },
  };
}

export type StudioQualificationFeed = {
  contractFingerprint: string;
  acceptanceCriteria?: string[];
  expectedProofs?: string[];
  handoffStatus: string | null;
  reportMarkdown: string | null;
  manifest: CursorQualificationInput["manifest"];
  terminalStatus?: string | null;
  criterionEvidence?: CursorQualificationInput["criterionEvidence"];
  gitFacts?: CursorQualificationInput["gitFacts"];
  gitFactsVerified?: boolean | null;
  gitRequired?: boolean;
  sourceContradiction?: boolean;
  dossierVersion?: number | null;
  workSha?: string | null;
  handoffSha?: string | null;
  contentAuthorized: boolean;
};

export function qualifyFromStudioFeed(feed: StudioQualificationFeed): {
  qualification: CursorQualificationResult;
  snapshotRef: string;
} {
  const report = feed.contentAuthorized ? feed.reportMarkdown : null;
  const manifest = feed.contentAuthorized ? feed.manifest : null;
  const snapshotRef = createHash("sha256")
    .update(
      JSON.stringify({
        contractFingerprint: feed.contractFingerprint,
        dossierVersion: feed.dossierVersion ?? null,
        workSha: feed.workSha ?? null,
        handoffSha: feed.handoffSha ?? null,
        handoffStatus: feed.handoffStatus,
        contentAuthorized: feed.contentAuthorized,
        sourceContradiction: Boolean(feed.sourceContradiction),
        criteria: feed.acceptanceCriteria ?? [],
      }),
    )
    .digest("hex");
  const qualification = qualifyCursorRealization({
    contractFingerprint: feed.contractFingerprint,
    acceptanceCriteria: feed.acceptanceCriteria,
    expectedProofs: feed.expectedProofs,
    handoffStatus: feed.handoffStatus,
    reportMarkdown: report,
    manifest,
    terminalStatus: feed.terminalStatus,
    criterionEvidence: feed.contentAuthorized ? feed.criterionEvidence : undefined,
    gitFacts: feed.gitFacts,
    gitFactsVerified: feed.gitFactsVerified,
    gitRequired: feed.gitRequired,
    sourceContradiction: feed.sourceContradiction,
  });
  qualification.limits.push(
    `STUDIO_SNAPSHOT:${snapshotRef}`,
    `DOSSIER_VERSION:${feed.dossierVersion ?? "none"}`,
    `CONTRACT_FINGERPRINT:${feed.contractFingerprint}`,
    feed.contentAuthorized ? "CONTENT_AUTHORIZED" : "CONTENT_RESTRICTED_CURRENT_ACCESS",
  );
  return { qualification, snapshotRef };
}

export function assessFeedDossier(input: {
  attemptId: string;
  status: string;
  contractId?: string | null;
  contractVersion?: number | null;
  contractFingerprint?: string | null;
  interventionId?: string | null;
  qualificationPresent?: boolean;
  noraAnalysisPresent?: boolean;
  access: StudioRestitutionAccess;
  live: Parameters<typeof assessRealizationDossier>[0]["live"];
}) {
  return assessRealizationDossier({
    attemptId: input.attemptId,
    status: input.status,
    contractId: input.contractId,
    contractVersion: input.contractVersion,
    contractFingerprint: input.contractFingerprint,
    interventionId: input.interventionId,
    qualificationPresent: input.qualificationPresent,
    noraAnalysisPresent: input.noraAnalysisPresent,
    handoffIntegrityHash: input.access.contentAuthorized
      ? input.access.handoff?.integrityHash ?? null
      : null,
    manifest: input.access.contentAuthorized ? input.access.handoff?.manifest ?? null : null,
    live: input.live,
  });
}

export function presentStoredQualification(input: {
  rubricsJson: string;
  noraAnalysisMarkdown: string | null;
  historyJson: string;
  limitsJson: string;
  contentAuthorized: boolean;
}) {
  const parsedRubrics = JSON.parse(input.rubricsJson || "[]") as unknown;
  const rubrics = (Array.isArray(parsedRubrics) ? parsedRubrics : []) as Array<{
    key?: string;
    title?: string;
    content?: string;
    coverage?: string;
  }>;
  let history: Array<Record<string, unknown>> = [];
  try {
    const parsed = JSON.parse(input.historyJson || "[]") as unknown;
    history = Array.isArray(parsed) ? (parsed as Array<Record<string, unknown>>) : [];
  } catch {
    history = [];
  }
  const limits = JSON.parse(input.limitsJson || "[]") as string[];
  if (input.contentAuthorized) {
    return {
      contentAccess: "authorized" as const,
      rubrics,
      noraAnalysisMarkdown: input.noraAnalysisMarkdown,
      history,
      limits,
    };
  }
  return {
    contentAccess: "restricted" as const,
    rubrics: rubrics.map((rubric) => ({
      ...rubric,
      content: "Contenu non consultable : l'autorisation courante ne couvre plus la pièce source.",
      coverage: "UNKNOWN",
    })),
    noraAnalysisMarkdown: null,
    history: history.map((entry) => ({
      at: entry.at ?? null,
      verdict: entry.verdict ?? null,
      requalifyReason: entry.requalifyReason ?? null,
      noraAnalysisKind: entry.noraAnalysisKind ?? null,
      content: null,
    })),
    limits: [...limits, "CONTENT_RESTRICTED_CURRENT_ACCESS"],
  };
}

export async function commitStudioRequalification(input: {
  qualificationId: string;
  expectedUpdatedAt?: string | null;
  reason: string;
  proofKind: string;
  proofRef: string;
  result: CursorQualificationResult;
  handoffId: string | null;
  handoffIntegrityHash: string | null;
  snapshotRef: string;
  now: Date;
}) {
  return db.transaction(async (tx) => {
    await tx.execute(
      sql`select id from realization_qualifications where id = ${input.qualificationId} for update`,
    );
    const locked = (
      await tx
        .select()
        .from(realizationQualifications)
        .where(eq(realizationQualifications.id, input.qualificationId))
        .limit(1)
    )[0];
    if (!locked) throw new StudioError("NOT_FOUND", "Qualification introuvable");
    if (
      input.expectedUpdatedAt &&
      locked.updatedAt.toISOString() !== input.expectedUpdatedAt
    ) {
      throw new StudioError("CONFLICT", "REQUALIFY_VERSION_CONFLICT — relire puis réessayer", {
        exposeMessage: true,
      });
    }
    if (input.handoffId) {
      const current = (
        await tx
          .select({ integrityHash: realizationHandoffs.integrityHash })
          .from(realizationHandoffs)
          .where(eq(realizationHandoffs.id, input.handoffId))
          .limit(1)
      )[0];
      if ((current?.integrityHash ?? null) !== (input.handoffIntegrityHash ?? null)) {
        throw new StudioError("CONFLICT", "QUALIFICATION_INPUT_CHANGED", { exposeMessage: true });
      }
    }
    let history: unknown[] = [];
    try {
      history = JSON.parse(locked.historyJson || "[]") as unknown[];
    } catch {
      history = [];
    }
    if (!Array.isArray(history)) history = [];
    history.push({
      at: locked.updatedAt.toISOString(),
      verdict: locked.verdict,
      rubrics: JSON.parse(locked.rubricsJson || "[]"),
      limits: JSON.parse(locked.limitsJson || "[]"),
      noraAnalysisMarkdown: locked.noraAnalysisMarkdown,
      noraAnalysisAt: locked.noraAnalysisAt?.toISOString() ?? null,
      snapshotRef: input.snapshotRef,
      supersededAt: input.now.toISOString(),
      requalifyReason: input.reason,
      newProofRef: input.proofRef,
      proofKind: input.proofKind,
      handoffId: input.handoffId ?? locked.handoffId,
    });
    await tx
      .update(realizationQualifications)
      .set({
        handoffId: input.handoffId ?? locked.handoffId,
        status: "REQUALIFIED",
        rubricsJson: JSON.stringify(input.result.rubrics),
        verdict: input.result.verdict,
        limitsJson: JSON.stringify([
          ...input.result.limits,
          `REQUALIFIED_AT:${input.now.toISOString()}`,
          `PREVIOUS_VERDICT:${locked.verdict}`,
          `PROOF_VERIFIED:${input.proofKind}`,
          `NEW_PROOF_REF:${input.proofRef}`,
          `STUDIO_SNAPSHOT:${input.snapshotRef}`,
        ]),
        historyJson: JSON.stringify(history),
        updatedAt: input.now,
      })
      .where(eq(realizationQualifications.id, locked.id));
    return { previousVerdict: locked.verdict, history, qualificationId: locked.id };
  });
}
