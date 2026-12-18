import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, realizationHandoffs, realizationQualifications } from "@/db/schema";
import { getCursorAttempt } from "@/domains/execution/cursor-attempt-service";
import { getTechnicalContract } from "@/domains/execution/technical-contract";
import type { HandoffManifest } from "@/domains/execution/handoff-integrity";
import {
  buildDeterministicDossierSynthesis,
  buildNoraFinalAnalysisBrief,
  classifyAttachedNoraPayload,
  qualifyCursorRealization,
} from "@/domains/proofs/cursor-qualify";
import {
  collectManifestRefs,
  verifyNewProofRef,
} from "@/domains/proofs/proof-ref-verify";
import { listEvidenceCapturesForAttempt } from "@/domains/proofs/evidence-captures";
import { restrictIncomingContent } from "@/domains/execution/handoff-integrity";
import { PRODUCTION_MAX_BYTES } from "@/domains/execution/restitution-format";
import { listProjectGitSources, readGitFile } from "@/domains/integrations/resource-service";
import { assessRealizationDossier } from "@/domains/execution/realization-dossier";
import { contractRestitutionExpectations } from "@/domains/execution/git-mandate";
import {
  commitStudioRequalification,
  integrateConsultedProof,
  loadAttemptLiveRaw,
  loadRetainedObservations,
  observationFingerprint,
  presentStoredQualification,
  qualifyFromStudioFeed,
  resolveStudioRestitutionAccess,
  studioFeedFromSources,
} from "@/domains/proofs/studio-qualification";
import {
  analyzePersistedRealization,
  parseRealizationAnalysis,
} from "@/domains/proofs/realization-analysis";
import { requireStudioSession } from "@/domains/identity/session";
import { newId } from "@/lib/ids";
import { studioErrorResponse, StudioError } from "@/lib/http-errors";

function limitAbsent(limitsJson: string | null | undefined): boolean {
  try {
    const parsed = JSON.parse(limitsJson || "[]") as unknown;
    return Array.isArray(parsed) && parsed.includes("STUDIO_JUDGMENT:ABSENT");
  } catch {
    return false;
  }
}
async function expectationsForAttempt(input: {
  pilotId: string;
  projectId: string;
  contractId: string;
  contractVersion: number;
}) {
  const unknown = {
    handoffExpectation: "unknown" as const,
    productionsExpectation: "unknown" as const,
  };
  try {
    const contract = await getTechnicalContract({
      pilotId: input.pilotId,
      projectId: input.projectId,
      contractId: input.contractId,
    });
    if (contract.version !== input.contractVersion) return unknown;
    return contractRestitutionExpectations(contract.body);
  } catch {
    return unknown;
  }
}

function assessDossierForRow(input: {
  attemptId: string;
  status: string;
  contractId?: string | null;
  contractVersion?: number | null;
  contractFingerprint?: string | null;
  interventionId?: string | null;
  qualificationPresent: boolean;
  noraAnalysisPresent: boolean;
  handoffIntegrityHash?: string | null;
  handoffExpectation?: "expected" | "not_planned" | "unknown";
  productionsExpectation?: "expected" | "not_planned" | "unknown";
  contentAuthorized?: boolean;
  manifest: HandoffManifest | null;
  live: Parameters<typeof assessRealizationDossier>[0]["live"];
}) {
  return assessRealizationDossier(input);
}

function consultationDossier(input: {
  attemptId: string;
  assessed: ReturnType<typeof assessDossierForRow>;
  handoff: { id: string; status: string; integrityHash: string | null } | undefined;
  manifest: HandoffManifest | null;
  live: Record<string, unknown>;
  planContractId: string | null;
}) {
  const listed = (state: string, items: string[] | undefined) =>
    state === "unknown" ? undefined : items ?? [];
  return {
    attemptId: input.attemptId,
    contractId: input.assessed.contractId ?? input.planContractId,
    contractVersion: input.assessed.contractVersion,
    contractFingerprint: input.assessed.contractFingerprint,
    interventionId: input.assessed.interventionId,
    handoffId: input.handoff?.id ?? null,
    handoffStatus: input.handoff?.status ?? "MISSING",
    dossierVersion:
      typeof input.live.restitutionDossierVersion === "number" ? input.live.restitutionDossierVersion : null,
    integrityHash: input.handoff?.integrityHash ?? null,
    filesCreated: listed(input.assessed.filesCreated.state, input.manifest?.filesCreated),
    filesModified: listed(input.assessed.filesModified.state, input.manifest?.filesModified),
    filesObserved: input.manifest?.filesObserved,
    filesConsulted: input.manifest?.filesConsulted,
    testsDeclared: listed(input.assessed.testsDeclared.state, input.manifest?.testsDeclared),
    testsCaptured: listed(input.assessed.testsCaptured.state, input.manifest?.testsCaptured),
    gaps: listed(input.assessed.gaps.state, input.manifest?.gaps),
    sourcesConsulted: input.manifest?.sourcesConsulted,
    git: input.manifest?.git
      ? {
          branch: input.manifest.git.branch ?? null,
          baseRef: input.manifest.git.baseSha ?? null,
          tipSha: input.assessed.workSha ?? input.manifest.git.tipSha ?? null,
          remoteSha: null,
        }
      : null,
    terminalStatus: typeof input.live.terminalStatus === "string" ? input.live.terminalStatus : null,
    pipelineStatus:
      typeof input.live.restitutionPipelineStatus === "string" ? input.live.restitutionPipelineStatus : null,
    availability: input.assessed.availability,
    qualificationState: input.assessed.qualification,
    noraAnalysis: input.assessed.noraAnalysis,
    restitutions: input.assessed.restitutions,
    workSha: input.assessed.workSha,
    handoffSha: input.assessed.handoffSha,
    contradictions: input.assessed.contradictions,
    filesDeleted: listed(input.assessed.filesDeleted.state, input.manifest?.filesDeleted),
    filesDeletedState: input.assessed.filesDeleted.state,
    filesMoved: listed(input.assessed.filesMoved.state, input.assessed.filesMoved.items),
    filesMovedState: input.assessed.filesMoved.state,
    filesCreatedState: input.assessed.filesCreated.state,
    filesModifiedState: input.assessed.filesModified.state,
    testsDeclaredState: input.assessed.testsDeclared.state,
    testsCapturedState: input.assessed.testsCaptured.state,
    limits: input.assessed.limits,
    facts: input.assessed.facts,
  };
}

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ projectId: string; attemptId: string }> },
) {
  try {
    const session = await requireStudioSession();
    const { projectId, attemptId } = await ctx.params;
    const attempt = await getCursorAttempt({
      pilotId: session.pilotId,
      projectId,
      attemptId,
    });
    const row = (
      await db
        .select()
        .from(realizationQualifications)
        .where(
          and(
            eq(realizationQualifications.attemptId, attemptId),
            eq(realizationQualifications.projectId, projectId),
            eq(realizationQualifications.pilotId, session.pilotId),
          ),
        )
        .limit(1)
    )[0];
    const access = await resolveStudioRestitutionAccess({
      pilotId: session.pilotId,
      projectId,
      attemptId,
    });
    const contentAllowed = access.contentAuthorized;
    const manifest = access.handoff?.manifest ?? null;
    let interventionId: string | null = null;
    try {
      interventionId = (
        await getTechnicalContract({
          pilotId: session.pilotId,
          projectId,
          contractId: attempt.plan.contractId,
        })
      ).interventionId;
    } catch {
      interventionId = null;
    }
    const expectations = await expectationsForAttempt({
      pilotId: session.pilotId,
      projectId,
      contractId: attempt.plan.contractId,
      contractVersion: attempt.plan.contractVersion,
    });
    const assessed = assessDossierForRow({
      attemptId,
      status: attempt.status,
      contractId: attempt.plan.contractId,
      contractVersion: attempt.plan.contractVersion,
      contractFingerprint: attempt.plan.contractFingerprint,
      interventionId,
      qualificationPresent: Boolean(row) && !limitAbsent(row?.limitsJson),
      noraAnalysisPresent: Boolean(row?.noraAnalysisMarkdown) && !row?.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n"),
      handoffIntegrityHash: access.handoff?.integrityHash ?? null,
      handoffExpectation: expectations.handoffExpectation,
      productionsExpectation: expectations.productionsExpectation,
      contentAuthorized: contentAllowed,
      manifest,
      live: attempt.live,
    });
    const dossier = consultationDossier({
      attemptId,
      assessed,
      handoff: access.handoff
        ? {
            id: access.handoff.id,
            status: access.handoff.status,
            integrityHash: access.handoff.integrityHash,
          }
        : undefined,
      manifest,
      live: attempt.live as unknown as Record<string, unknown>,
      planContractId: attempt.plan.contractId,
    });
    if (!row) {
      return NextResponse.json({ status: "MISSING", qualification: null, dossier });
    }
    const presented = presentStoredQualification({
      rubricsJson: row.rubricsJson,
      noraAnalysisMarkdown: row.noraAnalysisMarkdown,
      historyJson: row.historyJson,
      limitsJson: row.limitsJson,
      contentAuthorized: contentAllowed,
    });
    return NextResponse.json({
      status: row.status,
      qualification: {
        id: row.id,
        verdict: limitAbsent(row.limitsJson) ? null : row.verdict,
        qualificationPresent: !limitAbsent(row.limitsJson),
        canonicalBilanPresent: Boolean(row.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n")),
        rubrics: presented.rubrics,
        noraAnalysisMarkdown: row.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n")
          ? null
          : presented.noraAnalysisMarkdown,
        noraAnalysisKind: row.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n")
          ? "UNAVAILABLE"
          : contentAllowed
          ? parseRealizationAnalysis(row.limitsJson)?.provenance === "NORA_COGNITIVE"
            ? "NORA_COGNITIVE"
            : parseRealizationAnalysis(row.limitsJson)?.provenance === "NORA_SUBSTITUTE"
              ? "NORA_SUBSTITUTE"
              : parseRealizationAnalysis(row.limitsJson)?.provenance === "STUDIO_SYNTHESIS"
                ? "DETERMINISTIC_SYNTHESIS"
                : parseRealizationAnalysis(row.limitsJson)?.provenance === "INCOMPLETE"
                  ? "UNAVAILABLE"
                  : classifyAttachedNoraPayload(row.noraAnalysisMarkdown)
          : "UNAVAILABLE",
        analysis: contentAllowed ? parseRealizationAnalysis(row.limitsJson) : null,
        noraAnalysisAt: contentAllowed ? row.noraAnalysisAt?.toISOString() ?? null : null,
        limits: presented.limits,
        history: presented.history,
        contentAccess: presented.contentAccess,
        updatedAt: row.updatedAt?.toISOString() ?? null,
        dossier,
      },
    });
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}

export async function POST(
  req: Request,
  ctx: { params: Promise<{ projectId: string; attemptId: string }> },
) {
  try {
    const session = await requireStudioSession();
    const { projectId, attemptId } = await ctx.params;
    const body = (await req.json().catch(() => ({}))) as {
      attachNoraAnalysis?: boolean;
      /** Prefer cognitive analysis (CA-08). Technical brief remains available. */
      attachNoraCognitive?: boolean;
      /** G15 — dated requalification on new proofs; never re-dispatches Cursor. */
      requalify?: boolean;
      reason?: string;
      /** Optional optimistic concurrency — ISO updatedAt from GET. */
      expectedUpdatedAt?: string;
      /** Optional — correlate requalify to new proof artifact id/ref. */
      newProofRef?: string;
    };
    const attempt = await getCursorAttempt({
      pilotId: session.pilotId,
      projectId,
      attemptId,
    });
    const access = await resolveStudioRestitutionAccess({
      pilotId: session.pilotId,
      projectId,
      attemptId,
    });
    const handoff = access.handoff
      ? {
          id: access.handoff.id,
          status: access.handoff.status,
          integrityHash: access.handoff.integrityHash,
          reportMarkdown: access.handoff.reportMarkdown,
        }
      : undefined;
    const manifest = access.handoff?.manifest ?? null;
    const expectations = await expectationsForAttempt({
      pilotId: session.pilotId,
      projectId,
      contractId: attempt.plan.contractId,
      contractVersion: attempt.plan.contractVersion,
    });
    const assessed = assessRealizationDossier({
      attemptId,
      status: attempt.status,
      contractId: attempt.plan.contractId,
      contractVersion: attempt.plan.contractVersion,
      contractFingerprint: attempt.plan.contractFingerprint,
      live: attempt.live,
      manifest,
      handoffIntegrityHash: access.handoff?.integrityHash ?? null,
      handoffExpectation: expectations.handoffExpectation,
      productionsExpectation: expectations.productionsExpectation,
    });
    const studioFacts = [
      `contrat ${attempt.plan.contractId} version ${attempt.plan.contractVersion}`,
      `empreinte ${attempt.plan.contractFingerprint}`,
      `workSha ${assessed.workSha ?? "non établi"}`,
      `handoffSha ${assessed.handoffSha ?? "non établi"}`,
      ...assessed.contradictions,
    ];

    let contractTitle: string | null = null;
    let acceptanceCriteria: string[] = [];
    let expectedProofs: string[] = [];
    let preparationId: string | null = null;
    try {
      const contract = await getTechnicalContract({
        pilotId: session.pilotId,
        projectId,
        contractId: attempt.plan.contractId,
      });
      contractTitle = contract.body.title;
      acceptanceCriteria = contract.body.acceptance?.criteria ?? [];
      expectedProofs = contract.body.acceptance?.expectedProofs ?? [];
      preparationId = contract.preparationId ?? null;
    } catch {
      /* contract may be missing — qualify with fingerprint only */
    }

    const existing = (
      await db
        .select()
        .from(realizationQualifications)
        .where(eq(realizationQualifications.attemptId, attemptId))
        .limit(1)
    )[0];
    const requalify =
      Boolean(body.requalify) && Boolean((body.reason ?? "").trim());
    if (existing && !requalify) {
      throw new StudioError("CONFLICT", "Qualification déjà enregistrée pour cette tentative", {
        exposeMessage: true,
      });
    }
    if (existing && body.requalify && !(body.reason ?? "").trim()) {
      throw new StudioError("INVALID_REQUEST", "requalify exige une raison datée", {
        exposeMessage: true,
      });
    }
    const efx = (
      await db
        .select({ id: effectAttempts.id })
        .from(effectAttempts)
        .where(eq(effectAttempts.id, attemptId))
        .limit(1)
    )[0];
    if (!efx) throw new StudioError("NOT_FOUND", "Tentative introuvable");

    const now = new Date();

    const retainedObservations = await loadRetainedObservations(
      attemptId,
      session.pilotId,
      projectId,
    );
    let observationsForEvaluation = retainedObservations;

    /** CP-03 — build qualification from currently observed dossier (handoff + captures). */
    function evaluateQualificationOnly() {
      const observations = observationsForEvaluation;
      return qualifyFromStudioFeed(
        studioFeedFromSources({
          contractFingerprint: attempt.fingerprint,
          acceptanceCriteria,
          expectedProofs,
          handoffStatus: handoff?.status ?? null,
          reportMarkdown: handoff?.reportMarkdown ?? null,
          handoffManifest: manifest,
          observations,
          planGitRequired: Boolean(attempt.plan.gitScope?.required),
          terminalStatus: attempt.live.terminalStatus ?? null,
          dossierContradiction: assessed.contradictions.length > 0,
          dossierVersion: assessed.dossierVersion,
          workSha: assessed.workSha,
          handoffSha: assessed.handoffSha,
          handoffIntegrityHash: handoff?.integrityHash ?? null,
          contentAuthorized: access.contentAuthorized,
        }),
      );
    }

    /**
     * CA-08 — real D3 Nora cognitive analysis when attachNoraCognitive.
     * Never invent NORA_COGNITIVE from the deterministic synthesis alone.
     * Provider failure → deterministic fallback with explicit limit (not silent success).
     */
    async function attachNoraAnalysisMarkdown(
      q: ReturnType<typeof qualifyCursorRealization>,
    ): Promise<{ finalMarkdown: string | null; noraKind: ReturnType<typeof classifyAttachedNoraPayload>; limits: string[] }> {
      const dossierIncomplete =
        q.verdict === "INDETERMINATE" || !handoff || handoff.status !== "RECEIVED";
      const limits: string[] = [...q.limits];

      if (body.attachNoraCognitive) {
        return {
          finalMarkdown: null,
          noraKind: "UNAVAILABLE" as const,
          limits: [...limits, "REALIZATION_ANALYSIS_PENDING_CONDUCTOR"],
        };
      }

      if (body.attachNoraAnalysis) {
        const brief = buildNoraFinalAnalysisBrief(q);
        return {
          finalMarkdown: brief,
          noraKind: classifyAttachedNoraPayload(brief),
          limits: [
            ...limits,
            "NORA_ATTACHMENT_IS_TECHNICAL_BRIEF — avis cognitif Nora non exécuté",
          ],
        };
      }

      return { finalMarkdown: null, noraKind: "UNAVAILABLE", limits };
    }

    if (existing && requalify) {
      const reason = (body.reason ?? "").trim().slice(0, 500);
      const newProofRef = (body.newProofRef ?? "").trim().slice(0, 200);
      const requalifyMode =
        (body as { requalifyMode?: string }).requalifyMode === "judgment_correction"
          ? ("judgment_correction" as const)
          : ("new_proof" as const);
      if (requalifyMode === "new_proof" && !newProofRef) {
        throw new StudioError(
          "INVALID_REQUEST",
          "requalify new_proof exige newProofRef explicite — pas de fallback handoff",
          { exposeMessage: true },
        );
      }
      const captures = listEvidenceCapturesForAttempt(attemptId).filter(
        (c) => c.pilotId === session.pilotId && c.projectId === projectId,
      );
      const proofCheck = verifyNewProofRef({
        newProofRef: newProofRef || (requalifyMode === "judgment_correction" ? handoff?.id || "" : ""),
        attemptId,
        handoffId: handoff?.id ?? null,
        handoffIntegrityHash: handoff?.integrityHash ?? null,
        manifestRefs: collectManifestRefs(manifest),
        captureIds: captures.map((c) => c.id),
        mode: requalifyMode,
        priorHandoffId: existing.handoffId,
      });
      const rawLive = await loadAttemptLiveRaw(attemptId, session.pilotId, projectId);
      const held = (rawLive?.tripleRestitution?.productionRefs ?? []).find(
        (ref) => ref.path === newProofRef,
      );
      if (!proofCheck.ok && !(held && held.path === newProofRef)) {
        throw new StudioError(
          "INVALID_REQUEST",
          `requalify preuve non vérifiée: ${proofCheck.reason}`,
          { exposeMessage: true },
        );
      }
      const proofKind = proofCheck.ok ? proofCheck.candidate.kind : "held_production";
      const proofRef = proofCheck.ok ? proofCheck.candidate.ref : newProofRef;
      let proofLimit: string | null = null;
      if (requalifyMode === "new_proof") {
        let consultedText: string | null = null;
        if (proofKind !== "capture" && access.contentAuthorized && held?.commitSha && held.path) {
          const repository =
            held.repository?.trim() ||
            rawLive?.tripleRestitution?.productions?.repository?.trim() ||
            "";
          const sources = repository
            ? await listProjectGitSources(session.pilotId, projectId)
            : [];
          const source = sources.find((item) => item.fullName === repository && item.access === "current");
          if (source) {
            try {
              const file = await readGitFile({
                pilotId: session.pilotId,
                projectId,
                repositoryId: source.repositoryId,
                path: held.path,
                ref: held.commitSha,
              });
              const text = typeof file.content === "string" ? file.content.trim() : "";
              const guarded = text ? restrictIncomingContent(text, PRODUCTION_MAX_BYTES) : null;
              consultedText = guarded && !guarded.restricted && !guarded.tooLarge ? guarded.text : null;
              if (guarded && (guarded.restricted || guarded.tooLarge)) proofLimit = guarded.reason ?? "CONTENT_RESTRICTED";
            } catch {
              consultedText = null;
            }
          }
        }
        const integrated = integrateConsultedProof({
          observations: retainedObservations,
          criteria: acceptanceCriteria,
          proofRef,
          consultedText,
        });
        observationsForEvaluation = integrated.observations;
        proofLimit = proofLimit ?? integrated.limit;
      }
      const evaluated = evaluateQualificationOnly();
      const q = evaluated.qualification;
      if (proofLimit) q.limits.push(proofLimit);
      const snapshotRef = evaluated.snapshotRef;
      const storedHandoff = handoff?.id
        ? (
            await db
              .select({ integrityHash: realizationHandoffs.integrityHash })
              .from(realizationHandoffs)
              .where(
                and(
                  eq(realizationHandoffs.id, handoff.id),
                  eq(realizationHandoffs.pilotId, session.pilotId),
                  eq(realizationHandoffs.projectId, projectId),
                ),
              )
              .limit(1)
          )[0]
        : null;
      const txResult = await commitStudioRequalification({
        qualificationId: existing.id,
        observedUpdatedAt: existing.updatedAt.toISOString(),
        expectedUpdatedAt: body.expectedUpdatedAt,
        inputFingerprint: observationFingerprint({
          handoffIntegrityHash: storedHandoff?.integrityHash ?? null,
          observations: retainedObservations,
        }),
        nextObservations: requalifyMode === "new_proof" ? observationsForEvaluation : null,
        reason,
        proofKind,
        proofRef,
        result: q,
        handoffId: handoff?.id ?? null,
        handoffIntegrityHash: storedHandoff?.integrityHash ?? null,
        snapshotRef,
        now,
      });
      const attached = await attachNoraAnalysisMarkdown(q);
      let attachedMarkdown = attached.finalMarkdown;
      const keptBilan = existing.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n");
      if (attached.finalMarkdown && !keptBilan) {
        const written = await db
          .update(realizationQualifications)
          .set({
            noraAnalysisMarkdown: attached.finalMarkdown,
            noraAnalysisAt: now,
            limitsJson: JSON.stringify([
              ...attached.limits,
              `REQUALIFIED_AT:${now.toISOString()}`,
              `PREVIOUS_VERDICT:${txResult.previousVerdict}`,
              `PROOF_VERIFIED:${proofKind}`,
              `NEW_PROOF_REF:${proofRef}`,
              `SNAPSHOT:${now.toISOString()}`,
            ]),
            updatedAt: new Date(),
          })
          .where(
            and(
              eq(realizationQualifications.id, txResult.qualificationId),
              eq(realizationQualifications.updatedAt, now),
            ),
          )
          .returning({ id: realizationQualifications.id });
        if (written.length === 0) {
          attachedMarkdown = null;
          attached.limits.push("STALE_ANALYSIS_NOT_ATTACHED");
        }
      }
      if (body.attachNoraCognitive) {
        await analyzePersistedRealization({
          pilotId: session.pilotId,
          projectId,
          attemptId,
        });
      }
      const storedAfterRequalify = (
        await db
          .select()
          .from(realizationQualifications)
          .where(eq(realizationQualifications.id, txResult.qualificationId))
          .limit(1)
      )[0];
      const accessAfterRequalify = await resolveStudioRestitutionAccess({
        pilotId: session.pilotId,
        projectId,
        attemptId,
      });
      const presented = presentStoredQualification({
        rubricsJson: storedAfterRequalify?.rubricsJson ?? JSON.stringify(q.rubrics),
        noraAnalysisMarkdown: storedAfterRequalify?.noraAnalysisMarkdown ?? attachedMarkdown,
        historyJson: storedAfterRequalify?.historyJson ?? JSON.stringify(txResult.history),
        limitsJson: storedAfterRequalify?.limitsJson ?? JSON.stringify(attached.limits),
        contentAuthorized: accessAfterRequalify.contentAuthorized,
      });
      return NextResponse.json({
        qualificationId: txResult.qualificationId,
        requalified: true,
        previousVerdict: txResult.previousVerdict,
        verdict: q.verdict,
        rubrics: presented.rubrics,
        limits: presented.limits,
        history: presented.history,
        noraAnalysisMarkdown: presented.noraAnalysisMarkdown,
        noraAnalysisKind: presented.noraAnalysisMarkdown ? attached.noraKind : "UNAVAILABLE",
        contentAccess: presented.contentAccess,
        testsPass: q.testsPass,
        conformityProven: q.conformityProven,
        morrisAcceptance: q.morrisAcceptance,
        adopted: q.adopted,
        proofVerified: { ...proofCheck.candidate, kind: proofKind, ref: proofRef },
        cursorRedispatch: false,
      });
    }

    const evaluated = evaluateQualificationOnly();
    const attached = await attachNoraAnalysisMarkdown(evaluated.qualification);
    const q = evaluated.qualification;
    const finalMarkdown = attached.finalMarkdown;
    const noraKind = attached.noraKind;
    const limits = attached.limits;

    const id = newId("rqual");
    await db.insert(realizationQualifications).values({
      id,
      attemptId,
      handoffId: handoff?.id ?? null,
      projectId,
      pilotId: session.pilotId,
      status: "RECORDED",
      rubricsJson: JSON.stringify(q.rubrics),
      verdict: q.verdict,
      noraAnalysisMarkdown: finalMarkdown,
      noraAnalysisAt: finalMarkdown ? now : null,
      limitsJson: JSON.stringify(limits),
      historyJson: "[]",
      createdAt: now,
      updatedAt: now,
    });
    if (body.attachNoraCognitive) {
      await analyzePersistedRealization({
        pilotId: session.pilotId,
        projectId,
        attemptId,
      });
    }
    const storedAfterInsert = (
      await db
        .select()
        .from(realizationQualifications)
        .where(eq(realizationQualifications.id, id))
        .limit(1)
    )[0];
    const accessAfterInsert = await resolveStudioRestitutionAccess({
      pilotId: session.pilotId,
      projectId,
      attemptId,
    });
    const presented = presentStoredQualification({
      rubricsJson: storedAfterInsert?.rubricsJson ?? JSON.stringify(q.rubrics),
      noraAnalysisMarkdown: storedAfterInsert?.noraAnalysisMarkdown ?? finalMarkdown,
      historyJson: storedAfterInsert?.historyJson ?? "[]",
      limitsJson: storedAfterInsert?.limitsJson ?? JSON.stringify(limits),
      contentAuthorized: accessAfterInsert.contentAuthorized,
    });
    return NextResponse.json({
      qualificationId: id,
      requalified: false,
      verdict: q.verdict,
      rubrics: presented.rubrics,
      limits: presented.limits,
      history: presented.history,
      noraAnalysisMarkdown: presented.noraAnalysisMarkdown,
      noraAnalysisKind: presented.noraAnalysisMarkdown ? noraKind : "UNAVAILABLE",
      contentAccess: presented.contentAccess,
      testsPass: q.testsPass,
      conformityProven: q.conformityProven,
      morrisAcceptance: q.morrisAcceptance,
      adopted: q.adopted,
      cursorRedispatch: false,
    });
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
