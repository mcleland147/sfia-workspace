import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, realizationQualifications } from "@/db/schema";
import { getCursorAttempt } from "@/domains/execution/cursor-attempt-service";
import { getTechnicalContract } from "@/domains/execution/technical-contract";
import type { HandoffManifest } from "@/domains/execution/handoff-integrity";
import {
  buildDeterministicDossierSynthesis,
  buildNoraCognitiveAnalysisPrompt,
  buildNoraFinalAnalysisBrief,
  classifyAttachedNoraPayload,
  qualifyCursorRealization,
} from "@/domains/proofs/cursor-qualify";
import { generateNoraReply } from "@/domains/conversation/nora-adapter";
import { runNoraCognitiveTurn } from "@/domains/conversation/run-nora-cognitive-turn";
import {
  collectManifestRefs,
  verifyNewProofRef,
} from "@/domains/proofs/proof-ref-verify";
import { listEvidenceCapturesForAttempt } from "@/domains/proofs/evidence-captures";
import { assessRealizationDossier } from "@/domains/execution/realization-dossier";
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
  analysisStorageLine,
  interpretRealizationReply,
  parseRealizationAnalysis,
  REALIZATION_ANALYSIS_TOOL_INSTRUCTION,
  renderRealizationAnalysis,
  snapshotFromLimits,
} from "@/domains/proofs/realization-analysis";
import { requireStudioSession } from "@/domains/identity/session";
import { newId } from "@/lib/ids";
import { studioErrorResponse, StudioError } from "@/lib/http-errors";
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
    const assessed = assessDossierForRow({
      attemptId,
      status: attempt.status,
      contractId: attempt.plan.contractId,
      contractVersion: attempt.plan.contractVersion,
      contractFingerprint: attempt.plan.contractFingerprint,
      interventionId,
      qualificationPresent: Boolean(row),
      noraAnalysisPresent: Boolean(row?.noraAnalysisMarkdown),
      handoffIntegrityHash: access.handoff?.integrityHash ?? null,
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
        verdict: row.verdict,
        rubrics: presented.rubrics,
        noraAnalysisMarkdown: presented.noraAnalysisMarkdown,
        noraAnalysisKind: contentAllowed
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
    const assessed = assessRealizationDossier({
      attemptId,
      status: attempt.status,
      contractId: attempt.plan.contractId,
      contractVersion: attempt.plan.contractVersion,
      contractFingerprint: attempt.plan.contractFingerprint,
      live: attempt.live,
      manifest,
      handoffIntegrityHash: access.handoff?.integrityHash ?? null,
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
        const prompt = [
          buildNoraCognitiveAnalysisPrompt({
            qualification: q,
            contractTitle,
            attemptId,
            sourcesAccessible: manifest?.sourcesConsulted,
            studioFacts,
          }),
          "",
          REALIZATION_ANALYSIS_TOOL_INSTRUCTION,
          "Répondre par un objet JSON : objective, summary, works, appreciation, opinion, gaps, impacts, recommendations, consultedRefs, accessLimits.",
          "opinion = favorable | reserved | unfavorable | indeterminate.",
          "Ne pas recopier le verdict Studio comme avis. Ne pas déclarer un test vérifié s'il est seulement annoncé.",
        ].join("\n");
        try {
          const reply = preparationId
            ? await runNoraCognitiveTurn({
                pilotId: session.pilotId,
                preparationId,
                projectId,
                forceNewWork: true,
                objective: `Qualification D8 attempt ${attemptId}`,
                userText: prompt,
                contextSnippets: [
                  `attemptId=${attemptId}`,
                  `contractTitle=${contractTitle ?? ""}`,
                  `handoffStatus=${handoff?.status ?? "NONE"}`,
                  `verdict=${q.verdict}`,
                  `terminalStatus=${attempt.live.terminalStatus ?? "null"}`,
                  `agentId=${attempt.live.agentId ?? "null"}`,
                  `runId=${attempt.live.runId ?? "null"}`,
                  `reportExcerptHint=${(handoff?.reportMarkdown ?? "").slice(0, 500)}`,
                  `workspaceHint=${attempt.plan.workspaceCwd ?? ""}`,
                ],
                toolScope: {
                  pilotId: session.pilotId,
                  preparationId,
                  operationId: `d8-nora-${attemptId}`,
                  projectId,
                  attemptId,
                },
                maxSegmentsThisInvocation: 2,
              })
            : await generateNoraReply({
                userText: prompt,
                contextSnippets: [
                  `attemptId=${attemptId}`,
                  `contractTitle=${contractTitle ?? ""}`,
                  `handoffStatus=${handoff?.status ?? "NONE"}`,
                  `verdict=${q.verdict}`,
                  `terminalStatus=${attempt.live.terminalStatus ?? "null"}`,
                  `agentId=${attempt.live.agentId ?? "null"}`,
                  `runId=${attempt.live.runId ?? "null"}`,
                  `reportExcerptHint=${(handoff?.reportMarkdown ?? "").slice(0, 500)}`,
                  `workspaceHint=${attempt.plan.workspaceCwd ?? ""}`,
                ],
              });
          const raw = (reply.content ?? "").trim();
          if (
            (reply.mode === "deterministic-fixture" || reply.mode === "provider-simulated") &&
            raw.length > 0
          ) {
            return {
              finalMarkdown: `[ANALYSE DE SUBSTITUTION — pas un avis Nora LIVE]\n\n${raw}`,
              noraKind: "NORA_SUBSTITUTE" as const,
              limits: [...limits, `NORA_SUBSTITUTE_${reply.mode}`, "NORA_LIVE_NOT_RUN"],
            };
          }
          const liveOk =
            reply.mode === "openai-agents-sdk-live" &&
            reply.status === "COMPLETE" &&
            raw.length > 0;
          const toolsUsed = reply.toolCallsObserved ?? 0;
          if (liveOk) {
            const interpreted = interpretRealizationReply({
              replyText: raw,
              journal: reply.observedToolSources ?? [],
              snapshotRef: snapshotFromLimits(q.limits),
              qualificationId: existing?.id ?? "pending",
              attemptId,
              contractFingerprint: attempt.fingerprint,
              provenance: "NORA_COGNITIVE",
            });
            limits.push(
              interpreted.status === "sourced"
                ? "NORA_COGNITIVE — run D3 post-tentative"
                : "ANALYSIS_NOT_SOURCED",
              `NORA_MODE_${reply.mode}`,
              reply.modelApplied
                ? `NORA_MODEL_${reply.modelApplied}`
                : "NORA_MODEL_UNVERIFIED",
              `NORA_TOOL_CALLS_${toolsUsed}`,
              toolsUsed > 0
                ? "NORA_D8_TOOLS_OBSERVED"
                : "NORA_D8_TOOLS_NOT_OBSERVED — consultation originale non prouvée par toolCalls",
            );
            if (interpreted.analysis && interpreted.status === "sourced") {
              limits.push(analysisStorageLine(interpreted.analysis));
              return {
                finalMarkdown: renderRealizationAnalysis(interpreted.analysis),
                noraKind: "NORA_COGNITIVE" as const,
                limits,
              };
            }
            limits.push("FALLBACK_DETERMINISTIC_SYNTHESIS");
          }
          limits.push(
            `NORA_COGNITIVE_UNAVAILABLE — mode=${reply.mode} status=${reply.status}`,
            "FALLBACK_DETERMINISTIC_SYNTHESIS",
          );
        } catch (e) {
          limits.push(
            `NORA_COGNITIVE_ERROR:${String((e as Error)?.message ?? e).slice(0, 80)}`,
            "FALLBACK_DETERMINISTIC_SYNTHESIS",
          );
        }
        const syn = buildDeterministicDossierSynthesis({
          qualification: q,
          contractTitle,
          attemptId,
          sourcesAccessible: manifest?.sourcesConsulted,
          dossierIncomplete,
        });
        return {
          finalMarkdown: syn,
          noraKind: classifyAttachedNoraPayload(syn),
          limits: [
            ...limits,
            "DETERMINISTIC_SYNTHESIS — pas un run cognitif Nora D3 ; CA-08 LIVE encore ouvert",
          ],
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
        const consultedText =
          proofKind === "capture" || !access.contentAuthorized
            ? null
            : typeof held?.content === "string" && held.content.trim()
              ? held.content
              : null;
        const integrated = integrateConsultedProof({
          observations: retainedObservations,
          criteria: acceptanceCriteria,
          proofRef,
          consultedText,
        });
        observationsForEvaluation = integrated.observations;
        proofLimit = integrated.limit;
      }
      const evaluated = evaluateQualificationOnly();
      const q = evaluated.qualification;
      if (proofLimit) q.limits.push(proofLimit);
      const snapshotRef = evaluated.snapshotRef;
      const txResult = await commitStudioRequalification({
        qualificationId: existing.id,
        observedUpdatedAt: existing.updatedAt.toISOString(),
        expectedUpdatedAt: body.expectedUpdatedAt,
        inputFingerprint: observationFingerprint({
          handoffIntegrityHash: handoff?.integrityHash ?? null,
          observations: retainedObservations,
        }),
        nextObservations: requalifyMode === "new_proof" ? observationsForEvaluation : null,
        reason,
        proofKind,
        proofRef,
        result: q,
        handoffId: handoff?.id ?? null,
        handoffIntegrityHash: handoff?.integrityHash ?? null,
        snapshotRef,
        now,
      });
      const attached = await attachNoraAnalysisMarkdown(q);
      let attachedMarkdown = attached.finalMarkdown;
      if (attached.finalMarkdown) {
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
      const presented = presentStoredQualification({
        rubricsJson: JSON.stringify(q.rubrics),
        noraAnalysisMarkdown: attachedMarkdown,
        historyJson: JSON.stringify(txResult.history),
        limitsJson: JSON.stringify(attached.limits),
        contentAuthorized: access.contentAuthorized,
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
    const presented = presentStoredQualification({
      rubricsJson: JSON.stringify(q.rubrics),
      noraAnalysisMarkdown: finalMarkdown,
      historyJson: "[]",
      limitsJson: JSON.stringify(limits),
      contentAuthorized: access.contentAuthorized,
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
