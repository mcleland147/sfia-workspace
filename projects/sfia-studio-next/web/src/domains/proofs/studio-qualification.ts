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
import { getRealizationHandoff, isRuntimeSdkCopyNotGitHandoff } from "@/domains/execution/cursor-handoff";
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
import { staticEvaluateContentAgainstCriterion } from "./studio-isolated-verify";

export type StudioRestitutionAccess = {
  /** Git handoff, manifest and productions. Not the SDK report. */
  contentAuthorized: boolean;
  /** Original SDK report. Independent of a Git handoff and of current Git rights. */
  sdkAuthorized: boolean;
  reason: "MISSING" | "AUTHORIZED" | "LOCAL_PROVENANCE" | "ORIGIN_UNDETERMINED" | "ACCESS_NOT_CURRENT" | "SDK_ONLY";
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
  const { gitRepositoryReadAuthorized } = await import("@/domains/integrations/resource-service");
  const ok = await gitRepositoryReadAuthorized({
    pilotId: input.pilotId,
    projectId: input.projectId,
    repositoryId: input.repositoryFullName,
  });
  return ok ? "authorized" : "not_current";
}

/** A local restitution is allowed only when the mandate and the stored source agree. */
export function localProvenanceEstablished(input: {
  effectProviderMode: string | null;
  repository: string | null;
  mandatedRepository: string | null;
}): boolean {
  if (input.effectProviderMode !== "SCRIPTED") return false;
  return (input.repository ?? null) === (input.mandatedRepository ?? null);
}

export { isRuntimeSdkCopyNotGitHandoff };

/**
 * Derived conversation and bilan restitution may use still-authorized sources.
 * This does not grant Git, workspace, production or Review Handoff rights.
 * A real Git revocation stays restrictive.
 */
export function derivedRestitutionConsultable(access: {
  contentAuthorized: boolean;
  sdkAuthorized: boolean;
  reason: StudioRestitutionAccess["reason"];
}): boolean {
  if (access.contentAuthorized) return true;
  if (access.reason === "ACCESS_NOT_CURRENT") return false;
  if (!access.sdkAuthorized) return false;
  return (
    access.reason === "SDK_ONLY" ||
    access.reason === "ORIGIN_UNDETERMINED" ||
    access.reason === "MISSING"
  );
}

function sdkReportAuthorized(live: CursorLiveProjection | null): boolean {
  const report = live?.sdkOriginalReport;
  const text = report?.originalText?.trim() ?? "";
  if (!text) return false;
  if (report?.secretRestricted || report?.parseStatus === "too_large" || report?.parseStatus === "rejected") {
    return false;
  }
  const sdk = live?.tripleRestitution?.sdk;
  if (sdk?.availability === "rejected" || sdk?.availability === "incoherent") return false;
  const access = sdk?.currentAccess;
  if (access === "inaccessible" || access === "unidentified" || access === "not_collected") return false;
  const stored = report?.contentFingerprint?.trim() ?? "";
  const held = sdk?.contentFingerprint?.trim() ?? "";
  if (stored && held && stored !== held) return false;
  return true;
}

function deniedAccess(input: {
  reason: StudioRestitutionAccess["reason"];
  repositoryDeclared: boolean;
  sdkAuthorized: boolean;
  handoff?: StudioRestitutionAccess["handoff"];
}): StudioRestitutionAccess {
  return {
    contentAuthorized: false,
    sdkAuthorized: input.sdkAuthorized,
    reason: input.sdkAuthorized && input.reason === "MISSING" ? "SDK_ONLY" : input.reason,
    repositoryDeclared: input.repositoryDeclared,
    handoff: input.handoff ?? null,
  };
}

export async function resolveStudioRestitutionAccess(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}): Promise<StudioRestitutionAccess> {
  const { cachedResolution } = await import("@/domains/integrations/request-resolution-cache");
  return cachedResolution(
    `restitution:${input.pilotId}:${input.projectId}:${input.attemptId}`,
    () => resolveStudioRestitutionAccessNow(input),
  );
}

async function resolveStudioRestitutionAccessNow(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}): Promise<StudioRestitutionAccess> {
  const view = await getRealizationHandoff(input);
  const { cachedResolution } = await import("@/domains/integrations/request-resolution-cache");
  const attempt = await cachedResolution(
    `attempt-plan:${input.pilotId}:${input.projectId}:${input.attemptId}`,
    async () =>
      (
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
      )[0] ?? null,
  );
  if (!attempt) {
    return deniedAccess({ reason: "MISSING", repositoryDeclared: false, sdkAuthorized: false });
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
  const sdkAuthorized = sdkReportAuthorized(live);
  let gitHandoff = view.handoff;
  if (gitHandoff) {
    const stored = (
      await db
        .select({
          reportMarkdown: realizationHandoffs.reportMarkdown,
          manifestJson: realizationHandoffs.manifestJson,
        })
        .from(realizationHandoffs)
        .where(
          and(
            eq(realizationHandoffs.id, gitHandoff.id),
            eq(realizationHandoffs.pilotId, input.pilotId),
            eq(realizationHandoffs.projectId, input.projectId),
          ),
        )
        .limit(1)
    )[0];
    let storedManifest: HandoffManifest | null = null;
    try {
      storedManifest = stored?.manifestJson ? (JSON.parse(stored.manifestJson) as HandoffManifest) : null;
    } catch {
      storedManifest = null;
    }
    if (
      isRuntimeSdkCopyNotGitHandoff({
        live,
        reportMarkdown: stored?.reportMarkdown ?? null,
        manifest: storedManifest,
      })
    ) {
      gitHandoff = null;
    }
  }
  if (!gitHandoff) {
    const repository = declaredRepository(plan, live);
    const gate = await studioRepositoryGate({
      pilotId: input.pilotId,
      projectId: input.projectId,
      repositoryFullName: repository,
    });
    if (gate === "not_current") {
      return deniedAccess({
        reason: "ACCESS_NOT_CURRENT",
        repositoryDeclared: Boolean(repository),
        sdkAuthorized,
      });
    }
    const local = localProvenanceEstablished({
      effectProviderMode: plan?.effectProviderMode ?? null,
      repository,
      mandatedRepository: plan?.gitScope?.repositoryFullName ?? null,
    });
    if (gate === "authorized" || local) {
      return {
        contentAuthorized: true,
        sdkAuthorized,
        reason: gate === "authorized" ? "AUTHORIZED" : "LOCAL_PROVENANCE",
        repositoryDeclared: Boolean(repository),
        handoff: null,
      };
    }
    return deniedAccess({
      reason: "MISSING",
      repositoryDeclared: Boolean(repository),
      sdkAuthorized,
    });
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
      sdkAuthorized,
      reason: allowed ? "AUTHORIZED" : "ACCESS_NOT_CURRENT",
      repositoryDeclared: true,
      handoff: {
        id: gitHandoff.id,
        status: gitHandoff.status,
        integrityHash: allowed ? gitHandoff.integrityHash : null,
        reportMarkdown: allowed ? gitHandoff.reportMarkdown : null,
        manifest: allowed ? gitHandoff.manifest : null,
      },
    };
  }
  const local = localProvenanceEstablished({
    effectProviderMode: plan?.effectProviderMode ?? null,
    repository,
    mandatedRepository: plan?.gitScope?.repositoryFullName ?? null,
  });
  if (!local) {
    return {
      contentAuthorized: false,
      sdkAuthorized,
      reason: "ORIGIN_UNDETERMINED",
      repositoryDeclared: Boolean(repository),
      handoff: {
        id: gitHandoff.id,
        status: gitHandoff.status,
        integrityHash: null,
        reportMarkdown: null,
        manifest: null,
      },
    };
  }
  const row = (
    await db
      .select()
      .from(realizationHandoffs)
      .where(
        and(
          eq(realizationHandoffs.id, gitHandoff.id),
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
    sdkAuthorized,
    reason: "LOCAL_PROVENANCE",
    repositoryDeclared: Boolean(repository),
    handoff: {
      id: gitHandoff.id,
      status: gitHandoff.status,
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
  handoffIntegrityHash?: string | null;
  observationsRetained?: boolean;
  contentAuthorized: boolean;
};

export type StudioRetainedObservations = {
  retained: boolean;
  criterionEvidence?: CursorQualificationInput["criterionEvidence"];
  gitFacts?: CursorQualificationInput["gitFacts"];
  gitFactsVerified?: boolean | null;
  gitRequired?: boolean;
  sourceContradiction?: boolean;
  manifest?: CursorQualificationInput["manifest"] | null;
};

export function observationFingerprint(input: {
  handoffIntegrityHash: string | null;
  observations: StudioRetainedObservations | null;
}): string {
  return createHash("sha256")
    .update(
      JSON.stringify({
        handoffIntegrityHash: input.handoffIntegrityHash,
        retained: Boolean(input.observations?.retained),
        criterionEvidence: input.observations?.criterionEvidence ?? null,
        gitFacts: input.observations?.gitFacts ?? null,
        gitFactsVerified: input.observations?.gitFactsVerified ?? null,
        gitRequired: Boolean(input.observations?.gitRequired),
        sourceContradiction: Boolean(input.observations?.sourceContradiction),
        manifest: input.observations?.manifest ?? null,
      }),
    )
    .digest("hex");
}

export async function loadAttemptLiveRaw(
  attemptId: string,
  pilotId: string,
  projectId: string,
): Promise<CursorLiveProjection | null> {
  const row = (
    await db
      .select({ resultJson: effectAttempts.resultJson })
      .from(effectAttempts)
      .where(
        and(
          eq(effectAttempts.id, attemptId),
          eq(effectAttempts.pilotId, pilotId),
          eq(effectAttempts.projectId, projectId),
        ),
      )
      .limit(1)
  )[0];
  if (!row) return null;
  try {
    return JSON.parse(row.resultJson || "{}") as CursorLiveProjection;
  } catch {
    return {};
  }
}

export async function loadRetainedObservations(
  attemptId: string,
  pilotId: string,
  projectId: string,
): Promise<StudioRetainedObservations | null> {
  const live = await loadAttemptLiveRaw(attemptId, pilotId, projectId);
  return live?.studioQualificationObservations ?? null;
}

/**
 * A new proof changes the evaluated observations only when its content was read.
 * A reference, a manifest entry or capture metadata does not count as consulted.
 */
export function integrateConsultedProof(input: {
  observations: StudioRetainedObservations | null;
  criteria: string[];
  proofRef: string;
  consultedText: string | null;
}): { observations: StudioRetainedObservations; upgraded: boolean; limit: string } {
  const base: StudioRetainedObservations = {
    retained: true,
    criterionEvidence: { ...(input.observations?.criterionEvidence ?? {}) },
    gitFacts: input.observations?.gitFacts,
    gitFactsVerified: input.observations?.gitFactsVerified,
    gitRequired: input.observations?.gitRequired,
    sourceContradiction: input.observations?.sourceContradiction,
    manifest: input.observations?.manifest ?? null,
  };
  const evidence = { ...(base.criterionEvidence ?? {}) };
  if (!input.consultedText?.trim()) {
    const targets = Object.keys(evidence).length > 0 ? Object.keys(evidence) : input.criteria.slice(0, 1);
    for (const criterion of targets) {
      if (!criterion) continue;
      const current = evidence[criterion];
      if (current?.verified) continue;
      evidence[criterion] = {
        refs: [...new Set([...(current?.refs ?? []), input.proofRef])],
        verified: false,
        contradicted: current?.contradicted,
      };
    }
    return {
      observations: { ...base, criterionEvidence: evidence },
      upgraded: false,
      limit: "NEW_PROOF_NOT_CONSULTED",
    };
  }
  let upgraded = false;
  let runtimeRefused = false;
  for (const criterion of input.criteria) {
    const current = evidence[criterion];
    if (current?.verified) continue;
    const check = staticEvaluateContentAgainstCriterion(criterion, input.consultedText);
    if (!check.ok) continue;
    if (/runtime|exécut|execution|comportement observ/i.test(criterion)) {
      runtimeRefused = true;
      evidence[criterion] = {
        refs: [...new Set([...(current?.refs ?? []), input.proofRef])],
        verified: false,
        contradicted: current?.contradicted,
      };
      continue;
    }
    evidence[criterion] = {
      refs: [...new Set([...(current?.refs ?? []), input.proofRef])],
      verified: true,
      contradicted: false,
    };
    upgraded = true;
  }
  return {
    observations: { ...base, criterionEvidence: evidence },
    upgraded,
    limit: upgraded
      ? "NEW_PROOF_INTEGRATED"
      : runtimeRefused
        ? "STATIC_CONTENT_IS_NOT_RUNTIME"
        : "NEW_PROOF_CONSULTED_NOT_RELEVANT",
  };
}

/** One input assembly for the automatic path and the explicit path. */
export function studioFeedFromSources(input: {
  contractFingerprint: string;
  acceptanceCriteria?: string[];
  expectedProofs?: string[];
  handoffStatus: string | null;
  reportMarkdown: string | null;
  handoffManifest: CursorQualificationInput["manifest"] | null;
  observations: StudioRetainedObservations | null;
  planGitRequired: boolean;
  terminalStatus?: string | null;
  dossierContradiction?: boolean;
  dossierVersion?: number | null;
  workSha?: string | null;
  handoffSha?: string | null;
  handoffIntegrityHash?: string | null;
  contentAuthorized: boolean;
}): StudioQualificationFeed {
  const retained = input.observations?.retained === true;
  const gitRequired = retained ? Boolean(input.observations?.gitRequired) : input.planGitRequired;
  return {
    contractFingerprint: input.contractFingerprint,
    acceptanceCriteria: input.acceptanceCriteria,
    expectedProofs: input.expectedProofs,
    handoffStatus: input.handoffStatus,
    reportMarkdown: input.contentAuthorized ? input.reportMarkdown : null,
    manifest: input.contentAuthorized
      ? retained
        ? input.observations?.manifest ?? null
        : input.handoffManifest
      : null,
    terminalStatus: input.terminalStatus,
    criterionEvidence:
      input.contentAuthorized && retained ? input.observations?.criterionEvidence : undefined,
    gitFacts: input.contentAuthorized && retained ? input.observations?.gitFacts : undefined,
    gitFactsVerified:
      input.contentAuthorized && retained ? input.observations?.gitFactsVerified ?? null : null,
    gitRequired,
    sourceContradiction: retained
      ? Boolean(input.observations?.sourceContradiction) || Boolean(input.dossierContradiction)
      : Boolean(input.dossierContradiction),
    dossierVersion: input.dossierVersion,
    workSha: input.workSha,
    handoffSha: input.handoffSha,
    handoffIntegrityHash: input.handoffIntegrityHash,
    observationsRetained: retained,
    contentAuthorized: input.contentAuthorized,
  };
}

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
        handoffIntegrityHash: feed.handoffIntegrityHash ?? null,
        reportSha256: report ? createHash("sha256").update(report).digest("hex") : null,
        contentAuthorized: feed.contentAuthorized,
        observationsRetained: Boolean(feed.observationsRetained),
        sourceContradiction: Boolean(feed.sourceContradiction),
        criteria: feed.acceptanceCriteria ?? [],
        expectedProofs: feed.expectedProofs ?? [],
        criterionEvidence: feed.contentAuthorized ? feed.criterionEvidence ?? null : null,
        gitFacts: feed.contentAuthorized ? feed.gitFacts ?? null : null,
        gitFactsVerified: feed.gitFactsVerified ?? null,
        gitRequired: Boolean(feed.gitRequired),
        manifest: manifest
          ? {
              filesCreated: manifest.filesCreated ?? [],
              filesModified: manifest.filesModified ?? [],
              filesDeleted: manifest.filesDeleted ?? [],
              filesMoved: manifest.filesMoved ?? [],
              filesObserved: manifest.filesObserved ?? [],
              testsDeclared: manifest.testsDeclared ?? [],
              testsCaptured: manifest.testsCaptured ?? [],
              gaps: manifest.gaps ?? [],
              git: manifest.git ?? null,
            }
          : null,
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
    feed.observationsRetained ? "OBSERVATIONS_RETAINED" : "OBSERVATIONS_NOT_RETAINED",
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
  handoffExpectation?: "expected" | "not_planned" | "unknown";
  productionsExpectation?: "expected" | "not_planned" | "unknown";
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
    handoffExpectation: input.handoffExpectation,
    productionsExpectation: input.productionsExpectation,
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
  const limits = (JSON.parse(input.limitsJson || "[]") as string[]).filter(
    (item) => typeof item === "string" && !item.startsWith("REALIZATION_ANALYSIS:"),
  );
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
      key: rubric.key,
      title: rubric.title,
      content: "Contenu non consultable : l'autorisation courante ne couvre plus la pièce source.",
      coverage: "UNKNOWN" as const,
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

function snapshotRecordedOn(limitsJson: string): string | null {
  try {
    const limits = JSON.parse(limitsJson || "[]") as unknown;
    if (!Array.isArray(limits)) return null;
    const found = limits.find(
      (item) => typeof item === "string" && item.startsWith("STUDIO_SNAPSHOT:"),
    );
    return typeof found === "string" ? found.slice("STUDIO_SNAPSHOT:".length) : null;
  } catch {
    return null;
  }
}

export async function commitStudioRequalification(input: {
  qualificationId: string;
  observedUpdatedAt: string;
  expectedUpdatedAt?: string | null;
  inputFingerprint: string;
  reason: string;
  proofKind: string;
  proofRef: string;
  result: CursorQualificationResult;
  handoffId: string | null;
  handoffIntegrityHash: string | null;
  snapshotRef: string;
  now: Date;
  nextObservations?: StudioRetainedObservations | null;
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
    if (locked.updatedAt.toISOString() !== input.observedUpdatedAt) {
      throw new StudioError("CONFLICT", "REQUALIFY_VERSION_CONFLICT — relire puis réessayer", {
        exposeMessage: true,
      });
    }
    if (input.expectedUpdatedAt && input.expectedUpdatedAt !== input.observedUpdatedAt) {
      throw new StudioError("CONFLICT", "REQUALIFY_VERSION_CONFLICT — relire puis réessayer", {
        exposeMessage: true,
      });
    }
    const currentHandoff = input.handoffId
      ? (
          await tx
            .select({ integrityHash: realizationHandoffs.integrityHash })
            .from(realizationHandoffs)
            .where(eq(realizationHandoffs.id, input.handoffId))
            .limit(1)
        )[0]
      : null;
    if (
      input.handoffId &&
      (currentHandoff?.integrityHash ?? null) !== (input.handoffIntegrityHash ?? null)
    ) {
      throw new StudioError("CONFLICT", "QUALIFICATION_INPUT_CHANGED", { exposeMessage: true });
    }
    const attemptRow = (
      await tx
        .select({ resultJson: effectAttempts.resultJson })
        .from(effectAttempts)
        .where(eq(effectAttempts.id, locked.attemptId))
        .limit(1)
    )[0];
    let retained: StudioRetainedObservations | null = null;
    try {
      const live = JSON.parse(attemptRow?.resultJson || "{}") as {
        studioQualificationObservations?: StudioRetainedObservations;
      };
      retained = live.studioQualificationObservations ?? null;
    } catch {
      retained = null;
    }
    const currentFingerprint = observationFingerprint({
      handoffIntegrityHash: currentHandoff?.integrityHash ?? null,
      observations: retained,
    });
    if (currentFingerprint !== input.inputFingerprint) {
      throw new StudioError("CONFLICT", "QUALIFICATION_INPUT_CHANGED", { exposeMessage: true });
    }
    if (input.nextObservations && attemptRow) {
      let stored: Record<string, unknown> = {};
      try {
        stored = JSON.parse(attemptRow.resultJson || "{}") as Record<string, unknown>;
      } catch {
        stored = {};
      }
      stored.studioQualificationObservations = input.nextObservations;
      await tx
        .update(effectAttempts)
        .set({ resultJson: JSON.stringify(stored) })
        .where(eq(effectAttempts.id, locked.attemptId));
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
      snapshotRef: snapshotRecordedOn(locked.limitsJson),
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
        noraAnalysisMarkdown: locked.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n")
          ? locked.noraAnalysisMarkdown
          : null,
        noraAnalysisAt: locked.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n")
          ? locked.noraAnalysisAt
          : null,
        limitsJson: JSON.stringify([
          ...input.result.limits.filter((item) => item !== "STUDIO_JUDGMENT:ABSENT"),
          `REQUALIFIED_AT:${input.now.toISOString()}`,
          `PREVIOUS_VERDICT:${locked.verdict}`,
          `PROOF_VERIFIED:${input.proofKind}`,
          `NEW_PROOF_REF:${input.proofRef}`,
          `STUDIO_SNAPSHOT:${input.snapshotRef}`,
          ...(locked.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n")
            ? ["BILAN_CANONICAL_NO_STUDIO_VERDICT"]
            : []),
        ]),
        historyJson: JSON.stringify(history),
        updatedAt: input.now,
      })
      .where(eq(realizationQualifications.id, locked.id));
    return { previousVerdict: locked.verdict, history, qualificationId: locked.id };
  });
}
