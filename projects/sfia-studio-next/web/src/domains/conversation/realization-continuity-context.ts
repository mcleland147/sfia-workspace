/**
 * C3 — server resolution of a realization selected by the Pilot.
 * Browser fields select a dossier. They do not prove a right or an identity.
 */

import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, realizationQualifications, technicalContracts } from "@/db/schema";
import { operationalRealizationFacts } from "@/domains/execution/realization-activity";
import { capitalizeAcquis } from "@/domains/knowledge/service";
import type { TurnOwnershipFence } from "@/domains/conversation/turn-command";
import {
  loadRealizationAnalysisForContinuity,
  type RealizationAnalysis,
} from "@/domains/proofs/realization-analysis";
import { resolveStudioRestitutionAccess } from "@/domains/proofs/studio-qualification";

export const continuityMutationHook: {
  beforeEffect: (() => Promise<void>) | null;
  beforeRead: (() => Promise<void>) | null;
  beforeProjection: (() => Promise<void>) | null;
} = {
  beforeEffect: null,
  beforeRead: null,
  beforeProjection: null,
};

/** Lines actually handed to the conductor for the latest resolved turn. Not a store. */
export const continuityConductorObservation: { lines: string[] | null } = { lines: null };

export type ContinuityCriterion = {
  status: "satisfied" | "not_satisfied";
  text: string;
  evidenceRefs: string[];
};
export type ContinuityGap = { nature: string; title: string; finding: string; refs: string[] };

export type RealizationContinuityStatus =
  | "authorized"
  | "restricted"
  | "requalified"
  | "unavailable"
  | "denied";

export type RealizationContinuityContext = {
  status: RealizationContinuityStatus;
  attemptId: string;
  interventionId: string | null;
  contractId: string | null;
  contractVersion: number | null;
  contractFingerprint: string | null;
  qualificationId: string | null;
  dossierVersion: number | null;
  snapshotRef: string | null;
  observedSnapshotRef: string | null;
  analysisAvailable: boolean;
  bilanAvailable: boolean;
  /** Owner record of a canonical bilan. Not a structured Nora analysis, and not a readability grant. */
  canonicalBilanRecorded: boolean;
  bilanFingerprint: string | null;
  bilanStateFingerprint: string | null;
  referenceLines: string[];
  opinion: string | null;
  summary: string | null;
  gaps: string[];
  recommendations: string[];
  criteria: ContinuityCriterion[];
  establishedGaps: ContinuityGap[];
  declarations: string[];
  operationalFacts: string[];
};

export async function resolveRealizationContinuityContext(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
  observedSnapshotRef?: string | null;
  observedQualificationId?: string | null;
}): Promise<RealizationContinuityContext> {
  const attempt = (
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
  if (!attempt) {
    return empty(input.attemptId, "denied", input.observedSnapshotRef ?? null);
  }
  type AttemptPlan = {
    contractId?: string;
    contractVersion?: number;
    contractFingerprint?: string;
    modelId?: string;
    gitScope?: {
      repositoryFullName?: string | null;
      workBranch?: string | null;
      baseRef?: string | null;
    } | null;
  };
  type AttemptLive = {
    restitutionDossierVersion?: number;
    terminalStatus?: string | null;
    stopRequestedAt?: string | null;
    stopObservedAt?: string | null;
    runId?: string | null;
    appliedModelId?: string | null;
    observations?: Array<{ kind?: string; summary?: string }> | null;
    tripleRestitution?: {
      sdk?: { availability?: string | null } | null;
      handoff?: { availability?: string | null; path?: string | null; commitSha?: string | null; repository?: string | null } | null;
      productions?: { availability?: string | null; repository?: string | null; path?: string | null; commitSha?: string | null } | null;
      productionRefs?: Array<{
        path?: string | null;
        repository?: string | null;
        commitSha?: string | null;
        availability?: string | null;
      }> | null;
    } | null;
  };
  let plan: AttemptPlan | null = null;
  let live: AttemptLive | null = null;
  try {
    plan = JSON.parse(attempt.planJson) as AttemptPlan;
  } catch {
    plan = null;
  }
  try {
    live = JSON.parse(attempt.resultJson) as AttemptLive;
  } catch {
    live = null;
  }
  const contract = plan?.contractId
    ? (
        await db
          .select({
            id: technicalContracts.id,
            version: technicalContracts.version,
            fingerprint: technicalContracts.fingerprint,
            interventionId: technicalContracts.interventionId,
          })
          .from(technicalContracts)
          .where(
            and(
              eq(technicalContracts.id, plan.contractId),
              eq(technicalContracts.projectId, input.projectId),
              eq(technicalContracts.pilotId, input.pilotId),
            ),
          )
          .limit(1)
      )[0]
    : null;
  const [continuity, access] = await Promise.all([
    loadRealizationAnalysisForContinuity({
      pilotId: input.pilotId,
      projectId: input.projectId,
      attemptId: input.attemptId,
    }),
    resolveStudioRestitutionAccess({
      pilotId: input.pilotId,
      projectId: input.projectId,
      attemptId: input.attemptId,
    }),
  ]);
  const observed = input.observedSnapshotRef?.trim() || null;
  const currentSnapshot = continuity?.snapshotRef ?? null;
  const qualificationDiverged = Boolean(
    input.observedQualificationId &&
      continuity?.qualificationId &&
      input.observedQualificationId !== continuity.qualificationId,
  );
  const requalified = Boolean((observed && currentSnapshot && observed !== currentSnapshot) || qualificationDiverged);
  const factualOpen = access.sdkAuthorized || access.contentAuthorized;
  const missingDossier = !factualOpen && access.reason === "MISSING";
  const restricted = !factualOpen && !missingDossier;
  const gitRevoked = access.reason === "ACCESS_NOT_CURRENT" && !access.contentAuthorized;
  const analysis =
    !restricted && !requalified && !gitRevoked ? continuity?.analysis ?? null : null;
  const status: RealizationContinuityStatus = restricted
    ? "restricted"
    : requalified
      ? "requalified"
      : factualOpen
        ? "authorized"
        : "unavailable";
  const structured = status === "authorized"
    ? await structuredReading(input, analysis, access.contentAuthorized)
    : emptyReading();
  return {
    status,
    attemptId: attempt.id,
    interventionId: contract?.interventionId ?? null,
    contractId: contract?.id ?? plan?.contractId ?? null,
    contractVersion: contract?.version ?? plan?.contractVersion ?? null,
    contractFingerprint: contract?.fingerprint ?? plan?.contractFingerprint ?? null,
    qualificationId: continuity?.qualificationId ?? null,
    dossierVersion: live?.restitutionDossierVersion ?? null,
    snapshotRef: requalified ? observed : currentSnapshot,
    observedSnapshotRef: observed,
    analysisAvailable: Boolean(analysis),
    canonicalBilanRecorded: await canonicalBilanRecorded(input),
    ...(await canonicalBilanAvailability(input)),
    referenceLines:
      status === "authorized"
        ? realizationReferenceLines({
            attemptId: attempt.id,
            contractId: contract?.id ?? plan?.contractId ?? null,
            contractVersion: contract?.version ?? plan?.contractVersion ?? null,
            contractFingerprint: contract?.fingerprint ?? plan?.contractFingerprint ?? null,
            repository:
              plan?.gitScope?.repositoryFullName ??
              live?.tripleRestitution?.productions?.repository ??
              live?.tripleRestitution?.handoff?.repository ??
              null,
            workBranch: plan?.gitScope?.workBranch ?? null,
            baseRef: plan?.gitScope?.baseRef ?? null,
            sdkIdentified: access.sdkAuthorized,
            handoffId: access.handoff?.id ?? null,
            handoffStatus: access.handoff?.status ?? null,
            handoffPath: live?.tripleRestitution?.handoff?.path ?? null,
            handoffCommit: live?.tripleRestitution?.handoff?.commitSha ?? null,
            declaredBranch: access.handoff?.manifest?.git?.branch ?? null,
            productions: (live?.tripleRestitution?.productionRefs ?? [])
              .filter((item) => Boolean(item.path?.trim()))
              .map((item) => ({
                path: item.path!.trim(),
                repository: item.repository ?? null,
                commitSha: item.commitSha ?? null,
                availability: item.availability ?? null,
              })),
          })
        : [],
    opinion: analysis?.opinion ?? null,
    summary: analysis?.summary ?? null,
    gaps: analysis ? analysis.gaps.map((gap) => `${gap.nature}: ${gap.title}: ${gap.finding}`) : [],
    recommendations: analysis?.recommendations ?? [],
    criteria: structured.criteria,
    establishedGaps: structured.establishedGaps,
    declarations: structured.declarations,
    operationalFacts:
      status === "authorized" || status === "unavailable"
        ? operationalRealizationFacts(live ?? {}, { requestedModelId: plan?.modelId ?? null })
        : [],
  };
}

export function realizationSelectionBinding(input: {
  attemptId?: string | null;
  observedSnapshotRef?: string | null;
  observedQualificationId?: string | null;
  dossierVersion?: number | null;
} | null): string {
  const attemptId = input?.attemptId?.trim() ?? "";
  if (!attemptId) return "";
  return [
    "dossier",
    attemptId,
    input?.observedSnapshotRef?.trim() ?? "",
    input?.observedQualificationId?.trim() ?? "",
    input?.dossierVersion == null ? "" : String(input.dossierVersion),
  ].join(":");
}

function emptyReading(): {
  criteria: ContinuityCriterion[];
  establishedGaps: ContinuityGap[];
  declarations: string[];
} {
  return { criteria: [], establishedGaps: [], declarations: [] };
}

type StoredEvaluation = {
  criterion?: unknown;
  status?: unknown;
  evidenceRefs?: unknown;
};

function corroboratedCriterion(evaluation: StoredEvaluation): ContinuityCriterion | null {
  const text = typeof evaluation.criterion === "string" ? evaluation.criterion.trim() : "";
  const refs = Array.isArray(evaluation.evidenceRefs)
    ? evaluation.evidenceRefs.filter((ref): ref is string => typeof ref === "string" && ref.trim().length > 0)
    : [];
  if (!text || refs.length === 0) return null;
  if (evaluation.status === "satisfied" || evaluation.status === "not_satisfied") {
    return { status: evaluation.status, text, evidenceRefs: refs };
  }
  return null;
}

async function structuredReading(
  input: { pilotId: string; projectId: string; attemptId: string },
  analysis: RealizationAnalysis | null,
  gitAuthorized: boolean,
): Promise<{ criteria: ContinuityCriterion[]; establishedGaps: ContinuityGap[]; declarations: string[] }> {
  if (!gitAuthorized) return emptyReading();
  const row = (
    await db
      .select({ rubricsJson: realizationQualifications.rubricsJson })
      .from(realizationQualifications)
      .where(
        and(
          eq(realizationQualifications.attemptId, input.attemptId),
          eq(realizationQualifications.projectId, input.projectId),
          eq(realizationQualifications.pilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  const criteria: ContinuityCriterion[] = [];
  let structured = false;
  try {
    const rubrics = JSON.parse(row?.rubricsJson || "[]") as Array<{
      key?: string;
      evaluations?: StoredEvaluation[];
    }>;
    const evaluation = rubrics.find((rubric) => rubric.key === "evaluation");
    if (Array.isArray(evaluation?.evaluations)) {
      structured = true;
      for (const item of evaluation.evaluations) {
        const criterion = corroboratedCriterion(item);
        if (criterion) criteria.push(criterion);
      }
    }
  } catch {
    structured = false;
  }
  if (!structured) {
    const attempt = (
      await db
        .select({ resultJson: effectAttempts.resultJson })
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
    try {
      const live = JSON.parse(attempt?.resultJson || "{}") as {
        studioQualificationObservations?: {
          criterionEvidence?: Record<string, { refs?: unknown; verified?: unknown; contradicted?: unknown }>;
        };
      };
      const evidence = live.studioQualificationObservations?.criterionEvidence ?? {};
      for (const [criterion, item] of Object.entries(evidence)) {
        const refs = Array.isArray(item?.refs) ? item.refs.filter((ref): ref is string => typeof ref === "string") : [];
        if (refs.length === 0) continue;
        if (item?.contradicted === true) {
          criteria.push({ status: "not_satisfied", text: criterion, evidenceRefs: refs });
        } else if (item?.verified === true) {
          criteria.push({ status: "satisfied", text: criterion, evidenceRefs: refs });
        }
      }
    } catch {
      /* retained observations that cannot be read stay observations, not facts */
    }
  }
  const establishedGaps: ContinuityGap[] = (analysis?.gaps ?? []).map((gap) => ({
    nature: gap.nature,
    title: gap.title,
    finding: gap.finding,
    refs: gap.refs,
  }));
  return { criteria, establishedGaps, declarations: analysis?.works ?? [] };
}

export async function authorizedReaderLines(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
  snapshotRef?: string | null;
}): Promise<string[]> {
  const context = await resolveRealizationContinuityContext({
    pilotId: input.pilotId,
    projectId: input.projectId,
    attemptId: input.attemptId,
    observedSnapshotRef: input.snapshotRef ?? null,
  });
  return context.referenceLines;
}

export function realizationReferenceLines(input: {
  attemptId: string;
  contractId: string | null;
  contractVersion: number | null;
  contractFingerprint: string | null;
  repository: string | null;
  workBranch: string | null;
  baseRef: string | null;
  sdkIdentified: boolean;
  handoffId: string | null;
  handoffStatus: string | null;
  handoffPath: string | null;
  handoffCommit: string | null;
  declaredBranch: string | null;
  productions: Array<{ path: string; repository: string | null; commitSha: string | null; availability: string | null }>;
}): string[] {
  const lines = [
    "Références structurées de la réalisation. Elles identifient les objets. Elles ne sont pas une lecture déjà faite, ni un ordre de consultation.",
    `Contrat autorisé : ${input.contractId ?? "non établi"} version ${input.contractVersion ?? "non établie"} empreinte ${input.contractFingerprint ?? "non établie"}.`,
    `Rapport SDK : ${input.sdkIdentified ? `identifié, sdk-report:${input.attemptId}` : "non identifié"}.`,
    `Review Handoff : ${input.handoffId ? `identifié, handoff-report:${input.handoffId}, statut ${input.handoffStatus ?? "non établi"}` : "non identifié"}${input.handoffPath ? `, chemin de fichier ${input.handoffPath}` : ""}${input.handoffCommit ? `, commit ${input.handoffCommit}` : ""}.`,
  ];
  if (input.repository) lines.push(`Dépôt : ${input.repository}.`);
  if (input.workBranch) lines.push(`Branche de travail : ${input.workBranch}. Une branche n'est pas un chemin de fichier.`);
  if (input.declaredBranch && input.declaredBranch !== input.workBranch) {
    lines.push(`Branche déclarée au manifeste : ${input.declaredBranch}. Une branche n'est pas un chemin de fichier.`);
  }
  if (input.baseRef) lines.push(`Référence de base : ${input.baseRef}.`);
  if (input.productions.length === 0) {
    lines.push("Production Git structurée : aucune référence de fichier enregistrée sur cette tentative.");
  } else {
    for (const item of input.productions.slice(0, 12)) {
      lines.push(
        `Production Git structurée : dépôt ${item.repository ?? "non établi"}, chemin de fichier ${item.path}, commit ${item.commitSha ?? "non établi"}, disponibilité ${item.availability ?? "non établie"}.`,
      );
    }
  }
  lines.push(
    "Le contenu d'un fichier se consulte avec les capacités Git autorisées, en nommant le dépôt, le chemin et le commit. Une ressource absente de ces références peut être consultée si les droits le permettent. Cette consultation ne l'inscrit pas comme production de la tentative.",
  );
  return lines;
}

async function canonicalBilanAvailability(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}): Promise<{ bilanAvailable: boolean; bilanFingerprint: string | null; bilanStateFingerprint: string | null }> {
  const { readRealizationBilanAvailability } = await import("@/domains/proofs/realization-bilan");
  return readRealizationBilanAvailability(input);
}

async function canonicalBilanRecorded(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}): Promise<boolean> {
  const { isCanonicalBilanRecorded } = await import("@/domains/proofs/realization-bilan");
  return isCanonicalBilanRecorded(input);
}

function empty(
  attemptId: string,
  status: RealizationContinuityStatus,
  observedSnapshotRef: string | null,
): RealizationContinuityContext {
  return {
    status,
    attemptId,
    interventionId: null,
    contractId: null,
    contractVersion: null,
    contractFingerprint: null,
    qualificationId: null,
    dossierVersion: null,
    snapshotRef: null,
    observedSnapshotRef,
    analysisAvailable: false,
    bilanAvailable: false,
    canonicalBilanRecorded: false,
    bilanFingerprint: null,
    bilanStateFingerprint: null,
    referenceLines: [],
    opinion: null,
    summary: null,
    gaps: [],
    recommendations: [],
    criteria: [],
    establishedGaps: [],
    declarations: [],
    operationalFacts: [],
  };
}

export function continuityContextSnippets(context: RealizationContinuityContext): string[] {
  if (context.status === "denied") {
    return ["Continuité de réalisation refusée. Aucun contenu de dossier n'est transmis."];
  }
  if (context.status === "restricted") {
    return [
      `Continuité de réalisation : tentative ${context.attemptId} inaccessible aux droits courants. Ne pas reconstituer son contenu.`,
    ];
  }
  if (context.status === "requalified") {
    return [
      `Continuité de réalisation : le snapshot sélectionné ${context.observedSnapshotRef} n'est plus le snapshot courant. Ne pas substituer le nouveau dossier.`,
    ];
  }
  if (context.status === "unavailable") {
    return [
      "Continuité de réalisation : le contenu du dossier n'est pas disponible. Ne pas inventer de bilan ni d'avis.",
      `intervention=${context.interventionId ?? "non établie"} contrat=${context.contractId ?? "absent"} tentative=${context.attemptId}`,
    ];
  }
  const lines = [
    "Continuité de réalisation autorisée. Lorsque le Pilote demande le bilan de cette réalisation, Nora en organise l'investigation et l'analyse avec les capacités autorisées, puis restitue une appréciation argumentée.",
    `intervention=${context.interventionId ?? "non établie"}`,
    `contrat=${context.contractId ?? "absent"} version=${context.contractVersion ?? "absente"} empreinte=${context.contractFingerprint ?? "absente"}`,
    `tentative=${context.attemptId} dossier=${context.dossierVersion ?? "absente"} qualification=${context.qualificationId ?? "absente"} snapshot=${context.snapshotRef ?? "absent"}`,
    ...context.referenceLines,
  ];
  if (context.bilanAvailable) {
    lines.push(
      `Bilan canonique déjà enregistré, empreinte ${context.bilanFingerprint ?? "non établie"}, état ${context.bilanStateFingerprint ?? "non établi"}. Le relire n'empêche pas de l'approfondir. L'actualiser seulement si le Pilote demande de compléter ou de corriger ce bilan. Un message ordinaire n'enregistre pas un nouveau bilan.`,
    );
  } else if (context.analysisAvailable && context.summary) {
    lines.push(`Avis historique (${context.opinion ?? "indéterminé"}) : ${context.summary}. Un avis historique n'est pas un bilan canonique.`);
  } else {
    lines.push("Aucun bilan canonique enregistré.");
  }
  for (const criterion of context.criteria) {
    const proofs = criterion.evidenceRefs.join(", ");
    lines.push(
      criterion.status === "satisfied"
        ? `Critère satisfait, acquis de cette tentative : ${criterion.text} (preuves : ${proofs})`
        : `Critère non satisfait, écart établi : ${criterion.text} (preuves : ${proofs})`,
    );
  }
  for (const gap of context.establishedGaps) {
    lines.push(`Écart ${gap.nature} : ${gap.title}. ${gap.finding}`);
  }
  for (const declaration of context.declarations) {
    lines.push(`Déclaration non vérifiée : ${declaration}`);
  }
  for (const item of context.recommendations) lines.push(`Recommandation, non décidée : ${item}`);
  lines.push("Faits opérationnels Studio, distincts de l'avis Nora et de la conformité :");
  if (context.operationalFacts.length === 0) {
    lines.push("Aucun fait opérationnel supplémentaire n'est enregistré.");
  } else {
    for (const fact of context.operationalFacts) lines.push(fact);
  }
  return lines;
}

/** Records the already produced reading. A Nora opinion never becomes a fact or a decision. */
export async function capitalizeResolvedRealization(input: {
  pilotId: string;
  preparationId: string;
  context: RealizationContinuityContext;
  turnFence?: TurnOwnershipFence;
}): Promise<{ written: number; deduplicated: number }> {
  if (input.context.status !== "authorized") return { written: 0, deduplicated: 0 };
  const proofRef = input.context.snapshotRef ?? input.context.qualificationId ?? input.context.attemptId;
  const provenanceBase = {
    sourceKind: "nora" as const,
    sourceId: input.context.attemptId,
    note: `tentative ${input.context.attemptId} contrat ${input.context.contractId ?? "absent"} version ${input.context.contractVersion ?? "absente"} qualification ${input.context.qualificationId ?? "absente"} snapshot ${input.context.snapshotRef ?? "absent"} preuve ${proofRef}`,
    contributionKind: "nora_analysis" as const,
  };
  const items: Array<{
    statement: string;
    kind: "FACT" | "HYPOTHESIS" | "RECOMMENDATION" | "LIMIT";
    epistemic: "established" | "hypothesized" | "recommended" | "limited";
  }> = [];
  if (!input.context.analysisAvailable && !input.context.canonicalBilanRecorded) {
    items.push({
      statement: `Analyse Nora absente pour la tentative ${input.context.attemptId}.`,
      kind: "LIMIT",
      epistemic: "limited",
    });
  }
  for (const criterion of input.context.criteria) {
    const proofs = criterion.evidenceRefs.join(", ");
    if (criterion.status === "satisfied") {
      items.push({
        statement: `Acquis étayé de la tentative ${input.context.attemptId} : ${criterion.text} (preuves : ${proofs})`,
        kind: "FACT",
        epistemic: "established",
      });
    } else {
      items.push({
        statement: `Écart établi de la tentative ${input.context.attemptId} : ${criterion.text} (preuves : ${proofs})`,
        kind: "FACT",
        epistemic: "established",
      });
    }
  }
  for (const gap of input.context.establishedGaps) {
    const insufficient = gap.nature === "insufficient_proof" || gap.nature === "reserve" || gap.nature === "risk";
    items.push({
      statement: insufficient
        ? `Preuve insuffisante, non une non-conformité avérée : ${gap.title}`
        : `Écart signalé, non corroboré : ${gap.title}`,
      kind: insufficient ? "LIMIT" : "HYPOTHESIS",
      epistemic: insufficient ? "limited" : "hypothesized",
    });
  }
  for (const declaration of input.context.declarations) {
    items.push({
      statement: `Déclaration non vérifiée : ${declaration}`,
      kind: "HYPOTHESIS",
      epistemic: "hypothesized",
    });
  }
  for (const item of input.context.recommendations) {
    items.push({
      statement: `Recommandation de suite, non une trajectoire approuvée : ${item}`,
      kind: "RECOMMENDATION",
      epistemic: "recommended",
    });
  }
  let written = 0;
  let deduplicated = 0;
  for (const item of items) {
    const saved = await capitalizeAcquis(input.pilotId, input.preparationId, {
      statement: item.statement,
      kind: item.kind,
      provenance: { ...provenanceBase, epistemic: item.epistemic },
      turnFence: input.turnFence,
    });
    if (saved.status === "AVAILABLE" && "deduplicated" in saved && saved.deduplicated) deduplicated += 1;
    else if (saved.status === "AVAILABLE") written += 1;
  }
  return { written, deduplicated };
}

export function analysisIdentity(analysis: RealizationAnalysis | null): string | null {
  return analysis ? `${analysis.qualificationId}:${analysis.snapshotRef}` : null;
}
