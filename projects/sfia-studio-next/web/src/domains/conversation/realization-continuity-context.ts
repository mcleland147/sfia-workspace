/**
 * C3 — server resolution of a realization selected by the Pilot.
 * Browser fields select a dossier. They do not prove a right or an identity.
 */

import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, technicalContracts } from "@/db/schema";
import { capitalizeAcquis } from "@/domains/knowledge/service";
import type { TurnOwnershipFence } from "@/domains/conversation/turn-command";
import {
  loadRealizationAnalysisForContinuity,
  type RealizationAnalysis,
} from "@/domains/proofs/realization-analysis";
import { resolveStudioRestitutionAccess } from "@/domains/proofs/studio-qualification";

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
  opinion: string | null;
  summary: string | null;
  gaps: string[];
  recommendations: string[];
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
  };
  type AttemptLive = { restitutionDossierVersion?: number };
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
  const missingDossier = access.reason === "MISSING";
  const restricted = !missingDossier && !access.contentAuthorized;
  const analysis = !restricted && !requalified ? continuity?.analysis ?? null : null;
  const status: RealizationContinuityStatus = restricted
    ? "restricted"
    : requalified
      ? "requalified"
      : access.contentAuthorized
        ? "authorized"
        : "unavailable";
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
    opinion: analysis?.opinion ?? null,
    summary: analysis?.summary ?? null,
    gaps: analysis ? analysis.gaps.map((gap) => `${gap.title}: ${gap.finding}`) : [],
    recommendations: analysis?.recommendations ?? [],
  };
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
    opinion: null,
    summary: null,
    gaps: [],
    recommendations: [],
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
    "Continuité de réalisation autorisée. Ne pas demander de recopier les pièces déjà détenues. Ne pas relancer l'analyse initiale.",
    `intervention=${context.interventionId ?? "non établie"}`,
    `contrat=${context.contractId ?? "absent"} version=${context.contractVersion ?? "absente"} empreinte=${context.contractFingerprint ?? "absente"}`,
    `tentative=${context.attemptId} dossier=${context.dossierVersion ?? "absente"} qualification=${context.qualificationId ?? "absente"} snapshot=${context.snapshotRef ?? "absent"}`,
  ];
  if (context.analysisAvailable && context.summary) {
    lines.push(`Avis déjà produit (${context.opinion ?? "indéterminé"}) : ${context.summary}`);
  } else {
    lines.push("Analyse Nora absente. Poursuivre avec les faits accessibles et signaler cette limite. Ne pas inventer d'avis.");
  }
  for (const gap of context.gaps) lines.push(`Écart signalé : ${gap}`);
  for (const item of context.recommendations) lines.push(`Recommandation, non décidée : ${item}`);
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
  const provenanceBase = {
    sourceKind: "nora" as const,
    sourceId: input.context.attemptId,
    note: `tentative ${input.context.attemptId} contrat ${input.context.contractId ?? "absent"} qualification ${input.context.qualificationId ?? "absente"} snapshot ${input.context.snapshotRef ?? "absent"}`,
    contributionKind: "nora_analysis" as const,
  };
  const items: Array<{ statement: string; kind: "HYPOTHESIS" | "RECOMMENDATION" | "LIMIT"; epistemic: "hypothesized" | "recommended" | "limited" | "observed" }> = [];
  if (!input.context.analysisAvailable) {
    items.push({
      statement: `Analyse Nora absente pour la tentative ${input.context.attemptId}.`,
      kind: "LIMIT",
      epistemic: "limited",
    });
  }
  for (const gap of input.context.gaps) {
    const insufficient = /preuve insuffisante|insufficient/i.test(gap);
    items.push({
      statement: insufficient
        ? `Preuve insuffisante, non une non-conformité avérée : ${gap}`
        : `Écart signalé, non une décision : ${gap}`,
      kind: insufficient ? "LIMIT" : "HYPOTHESIS",
      epistemic: insufficient ? "limited" : "hypothesized",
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
