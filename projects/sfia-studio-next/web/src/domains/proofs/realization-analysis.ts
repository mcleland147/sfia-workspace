/**
 * One realization analysis for the qualified dossier.
 * Studio keeps the facts. Nora's reply is an opinion, attached only to the
 * snapshot that was actually read. A Markdown marker never proves a live run.
 */
import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db/client";
import { realizationQualifications } from "@/db/schema";
import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
import { StudioError } from "@/lib/http-errors";
import {
  listRealizationEvidence,
  readAuthorizedContract,
  readHeldProduction,
  readRealizationHandoffReport,
  readSdkOriginalReport,
  readStudioQualification,
  type D8EvidenceScope,
} from "./d8-evidence-read";

export const REALIZATION_ANALYSIS_PREFIX = "REALIZATION_ANALYSIS:";

export const REALIZATION_ANALYSIS_TOOL_INSTRUCTION = [
  "OUTILS DE LECTURE, bornés à cette tentative :",
  "- read_authorized_contract",
  "- read_sdk_original_report",
  "- read_realization_handoff_report",
  "- read_held_production pour une production déjà détenue",
  "- read_studio_qualification",
  "- list_realization_evidence ne consulte pas le contenu",
  "Une pièce listée, une métadonnée de capture ou un fichier non ouvert n'est pas une source consultée.",
  "Ne modifie ni le verdict Studio, ni Git, ni le contrat, ni la trajectoire.",
].join("\n");

export type RealizationOpinion = "favorable" | "reserved" | "unfavorable" | "indeterminate";

export type RealizationGap = {
  title: string;
  nature: "anomaly" | "contradiction" | "reserve" | "insufficient_proof" | "risk";
  criterion: string | null;
  finding: string;
  refs: string[];
  impact: string;
  severity: "blocking" | "significant" | "minor" | null;
  recommendation: string;
  status: string;
};

export type RealizationAnalysis = {
  version: 1;
  snapshotRef: string;
  qualificationId: string;
  attemptId: string;
  contractFingerprint: string;
  opinion: RealizationOpinion;
  objective: string;
  summary: string;
  works: string[];
  appreciation: string;
  criteriaLimits: string[];
  gaps: RealizationGap[];
  impacts: string[];
  recommendations: string[];
  consultedRefs: string[];
  accessLimits: string[];
  provenance: "NORA_COGNITIVE" | "NORA_SUBSTITUTE" | "STUDIO_SYNTHESIS" | "UNAVAILABLE" | "INCOMPLETE";
  mode: "cognitive" | "substitute" | "studio_synthesis" | "unavailable" | "incomplete";
};

export type SourceJournalLike = {
  ref: string;
  coverage: string;
  notes?: string | null;
};

const OPINIONS = new Set<RealizationOpinion>([
  "favorable",
  "reserved",
  "unfavorable",
  "indeterminate",
]);

const NATURES = new Set<RealizationGap["nature"]>([
  "anomaly",
  "contradiction",
  "reserve",
  "insufficient_proof",
  "risk",
]);

function consulted(entry: SourceJournalLike): boolean {
  if (entry.coverage !== "CONSULTED" && entry.coverage !== "PARTIAL" && entry.coverage !== "VERIFIED") {
    return false;
  }
  const notes = entry.notes ?? "";
  if (/not consulted|metadata|métadonnée/i.test(notes)) return false;
  return true;
}

function refEstablished(ref: string, journal: SourceJournalLike[]): SourceJournalLike | null {
  const needle = ref.trim();
  if (!needle) return null;
  return (
    journal.find(
      (entry) =>
        consulted(entry) &&
        (entry.ref === needle || entry.ref.endsWith(`:${needle}`) || entry.ref.includes(needle)),
    ) ?? null
  );
}

function asStringList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
}

export function interpretRealizationReply(input: {
  replyText: string;
  journal: SourceJournalLike[];
  snapshotRef: string;
  qualificationId: string;
  attemptId: string;
  contractFingerprint: string;
  provenance: "NORA_COGNITIVE" | "NORA_SUBSTITUTE";
}): { status: "sourced" | "incomplete" | "invalid"; analysis: RealizationAnalysis | null; reason: string } {
  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(input.replyText) as Record<string, unknown>;
  } catch {
    return { status: "invalid", analysis: null, reason: "REPLY_NOT_STRUCTURED" };
  }
  if (parsed.conformityProven === true || parsed.adopted === true || parsed.morrisAcceptance === true) {
    return {
      status: "incomplete",
      analysis: incomplete(input, ["COGNITIVE_CLAIM_NOT_AUTHORITY"]),
      reason: "COGNITIVE_CLAIM_NOT_AUTHORITY",
    };
  }
  const opinion = parsed.opinion;
  if (typeof opinion !== "string" || !OPINIONS.has(opinion as RealizationOpinion)) {
    return { status: "invalid", analysis: null, reason: "OPINION_INVALID" };
  }
  const consultedRefs = asStringList(parsed.consultedRefs);
  const missing = consultedRefs.filter((ref) => !refEstablished(ref, input.journal));
  const gaps = normalizeGaps(parsed.gaps);
  const gapRefs = gaps.flatMap((gap) => gap.refs);
  const missingGapRefs = gapRefs.filter((ref) => !refEstablished(ref, input.journal));
  const accessLimits = asStringList(parsed.accessLimits);
  if (input.journal.some((entry) => entry.coverage === "PARTIAL" && consulted(entry))) {
    accessLimits.push("PARTIAL_CONSULTATION");
  }
  const claimedSnapshot = typeof parsed.snapshotRef === "string" ? parsed.snapshotRef : "";
  if (claimedSnapshot && claimedSnapshot !== input.snapshotRef) {
    return {
      status: "incomplete",
      analysis: incomplete(input, ["STALE_SNAPSHOT_IN_REPLY"]),
      reason: "STALE_SNAPSHOT_IN_REPLY",
    };
  }
  const analysis: RealizationAnalysis = {
    version: 1,
    snapshotRef: input.snapshotRef,
    qualificationId: input.qualificationId,
    attemptId: input.attemptId,
    contractFingerprint: input.contractFingerprint,
    opinion: opinion as RealizationOpinion,
    objective: typeof parsed.objective === "string" ? parsed.objective : "",
    summary: typeof parsed.summary === "string" ? parsed.summary : "",
    works: asStringList(parsed.works),
    appreciation: typeof parsed.appreciation === "string" ? parsed.appreciation : "",
    criteriaLimits: asStringList(parsed.criteriaLimits),
    gaps,
    impacts: asStringList(parsed.impacts),
    recommendations: asStringList(parsed.recommendations),
    consultedRefs,
    accessLimits,
    provenance: input.provenance,
    mode: input.provenance === "NORA_COGNITIVE" ? "cognitive" : "substitute",
  };
  if (missing.length > 0 || missingGapRefs.length > 0) {
    analysis.provenance = "INCOMPLETE";
    analysis.mode = "incomplete";
    analysis.accessLimits = [
      ...analysis.accessLimits,
      `UNESTABLISHED_REFS:${[...missing, ...missingGapRefs].join(",")}`,
    ];
    return { status: "incomplete", analysis, reason: "UNESTABLISHED_REFS" };
  }
  if (!analysis.summary.trim() || !analysis.objective.trim()) {
    return { status: "invalid", analysis: null, reason: "ANALYSIS_FIELDS_MISSING" };
  }
  return { status: "sourced", analysis, reason: "SOURCED" };
}

function incomplete(
  input: {
    snapshotRef: string;
    qualificationId: string;
    attemptId: string;
    contractFingerprint: string;
  },
  limits: string[],
): RealizationAnalysis {
  return {
    version: 1,
    snapshotRef: input.snapshotRef,
    qualificationId: input.qualificationId,
    attemptId: input.attemptId,
    contractFingerprint: input.contractFingerprint,
    opinion: "indeterminate",
    objective: "",
    summary: "",
    works: [],
    appreciation: "",
    criteriaLimits: [],
    gaps: [],
    impacts: [],
    recommendations: [],
    consultedRefs: [],
    accessLimits: limits,
    provenance: "INCOMPLETE",
    mode: "incomplete",
  };
}

function normalizeGaps(value: unknown): RealizationGap[] {
  if (!Array.isArray(value)) return [];
  const gaps: RealizationGap[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const gap = item as Record<string, unknown>;
    const title = typeof gap.title === "string" ? gap.title.trim() : "";
    const finding = typeof gap.finding === "string" ? gap.finding.trim() : "";
    if (!title || !finding) continue;
    const nature = typeof gap.nature === "string" && NATURES.has(gap.nature as RealizationGap["nature"])
      ? (gap.nature as RealizationGap["nature"])
      : "reserve";
    gaps.push({
      title,
      nature,
      criterion: typeof gap.criterion === "string" ? gap.criterion : null,
      finding,
      refs: asStringList(gap.refs),
      impact: typeof gap.impact === "string" ? gap.impact : "",
      severity:
        gap.severity === "blocking" || gap.severity === "significant" || gap.severity === "minor"
          ? gap.severity
          : null,
      recommendation: typeof gap.recommendation === "string" ? gap.recommendation : "",
      status: typeof gap.status === "string" ? gap.status : "ouvert",
    });
  }
  return gaps;
}

export function renderRealizationAnalysis(analysis: RealizationAnalysis): string {
  const opinion = {
    favorable: "Favorable",
    reserved: "Réservé",
    unfavorable: "Défavorable",
    indeterminate: "Indéterminé",
  }[analysis.opinion];
  const provenance = {
    NORA_COGNITIVE: "Avis consultatif Nora",
    NORA_SUBSTITUTE: "Analyse de substitution",
    STUDIO_SYNTHESIS: "Synthèse Studio",
    UNAVAILABLE: "Analyse indisponible",
    INCOMPLETE: "Analyse incomplète",
  }[analysis.provenance];
  const lines = [
    provenance,
    `Avis : ${opinion}`,
    "",
    "Objectif",
    analysis.objective || "Non établi",
    "",
    "Résultat",
    analysis.summary || "Non établi",
    "",
    "Travaux",
    ...(analysis.works.length ? analysis.works.map((item) => `- ${item}`) : ["- Non établi"]),
    "",
    "Appréciation",
    analysis.appreciation || "Non établie",
    "",
    "Écarts",
    ...(analysis.gaps.length
      ? analysis.gaps.map(
          (gap) =>
            `- ${gap.title} (${gap.nature}) : ${gap.finding} Impact : ${gap.impact || "non établi"}. Suite : ${gap.recommendation || "aucune recommandation établie"}.`,
        )
      : ["- Aucun écart identifié dans cette analyse"]),
    "",
    "Impacts",
    ...(analysis.impacts.length ? analysis.impacts.map((item) => `- ${item}`) : ["- Non établi"]),
    "",
    "Suite proposée",
    ...(analysis.recommendations.length
      ? analysis.recommendations.map((item) => `- ${item}`)
      : ["- Aucune suite proposée"]),
    "",
    "Sources consultées",
    ...(analysis.consultedRefs.length
      ? analysis.consultedRefs.map((item) => `- ${item}`)
      : ["- Aucune source consultée"]),
  ];
  if (analysis.accessLimits.length) {
    lines.push("", "Limites d'accès", ...analysis.accessLimits.map((item) => `- ${item}`));
  }
  return lines.join("\n");
}

export function analysisStorageLine(analysis: RealizationAnalysis): string {
  return `${REALIZATION_ANALYSIS_PREFIX}${JSON.stringify(analysis)}`;
}

export function parseRealizationAnalysis(limitsJson: string | null | undefined): RealizationAnalysis | null {
  try {
    const limits = JSON.parse(limitsJson || "[]") as unknown;
    if (!Array.isArray(limits)) return null;
    const line = [...limits]
      .reverse()
      .find((item) => typeof item === "string" && item.startsWith(REALIZATION_ANALYSIS_PREFIX));
    if (typeof line !== "string") return null;
    const parsed = JSON.parse(line.slice(REALIZATION_ANALYSIS_PREFIX.length)) as RealizationAnalysis;
    if (parsed.version !== 1 || !parsed.snapshotRef || !parsed.attemptId) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function snapshotFromLimits(limits: string[]): string {
  const found = limits.find((item) => item.startsWith("STUDIO_SNAPSHOT:"));
  return found ? found.slice("STUDIO_SNAPSHOT:".length) : "";
}

export async function conductRealizationAnalysis(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
  snapshotRef: string;
  qualificationId: string;
  contractFingerprint: string;
  replyText?: string | null;
  provenance?: "NORA_COGNITIVE" | "NORA_SUBSTITUTE";
}) {
  const journal = createToolSourceJournal();
  const scope: D8EvidenceScope = {
    pilotId: input.pilotId,
    projectId: input.projectId,
    attemptId: input.attemptId,
    budget: { remainingCalls: 16, remainingChars: 200_000 },
    sourceJournal: journal,
  };
  const listed = await listRealizationEvidence(scope);
  const contract = await readAuthorizedContract(scope);
  const sdk = await readSdkOriginalReport(scope);
  const handoff = await readRealizationHandoffReport(scope);
  const qualification = await readStudioQualification(scope);
  const productions = [];
  for (const piece of listed.pieces ?? []) {
    const item = piece as { kind?: string; path?: string };
    if (item.kind === "GIT_PRODUCTION" && item.path) {
      productions.push(await readHeldProduction(scope, item.path));
    }
  }
  const readings = { contract, sdk, handoff, qualification, productions, journal: journal.entries.slice() };
  if (!input.replyText?.trim()) {
    return { status: "unavailable" as const, analysis: null, readings };
  }
  const interpreted = interpretRealizationReply({
    replyText: input.replyText,
    journal: journal.entries,
    snapshotRef: input.snapshotRef,
    qualificationId: input.qualificationId,
    attemptId: input.attemptId,
    contractFingerprint: input.contractFingerprint,
    provenance: input.provenance ?? "NORA_SUBSTITUTE",
  });
  return { ...interpreted, readings };
}

export async function attachValidatedRealizationAnalysis(input: {
  qualificationId: string;
  observedUpdatedAt: string;
  snapshotRef: string;
  analysis: RealizationAnalysis;
}) {
  if (input.analysis.snapshotRef !== input.snapshotRef) {
    throw new StudioError("CONFLICT", "STALE_ANALYSIS_NOT_ATTACHED", { exposeMessage: true });
  }
  if (input.analysis.provenance === "UNAVAILABLE" || input.analysis.provenance === "STUDIO_SYNTHESIS") {
    // A synthesis or an absence must not erase a Nora opinion already attached.
  }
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
      throw new StudioError("CONFLICT", "STALE_ANALYSIS_NOT_ATTACHED", { exposeMessage: true });
    }
    const limits = (() => {
      try {
        const parsed = JSON.parse(locked.limitsJson || "[]") as unknown;
        return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
      } catch {
        return [];
      }
    })();
    const recorded = snapshotFromLimits(limits);
    if (!recorded || recorded !== input.snapshotRef) {
      throw new StudioError("CONFLICT", "STALE_ANALYSIS_NOT_ATTACHED", { exposeMessage: true });
    }
    const current = parseRealizationAnalysis(locked.limitsJson);
    if (
      current &&
      (current.provenance === "NORA_COGNITIVE" || current.provenance === "NORA_SUBSTITUTE") &&
      (input.analysis.provenance === "STUDIO_SYNTHESIS" || input.analysis.provenance === "UNAVAILABLE")
    ) {
      return { attached: false, reason: "NORA_OPINION_PRESERVED" };
    }
    const nextLimits = limits.filter((item) => !item.startsWith(REALIZATION_ANALYSIS_PREFIX));
    nextLimits.push(analysisStorageLine(input.analysis));
    const now = new Date();
    const markdown =
      input.analysis.provenance === "UNAVAILABLE" ? null : renderRealizationAnalysis(input.analysis);
    await tx
      .update(realizationQualifications)
      .set({
        noraAnalysisMarkdown: markdown,
        noraAnalysisAt: markdown ? now : null,
        limitsJson: JSON.stringify(nextLimits),
        updatedAt: now,
      })
      .where(
        and(
          eq(realizationQualifications.id, locked.id),
          eq(realizationQualifications.updatedAt, locked.updatedAt),
        ),
      );
    return { attached: true, reason: "ATTACHED", updatedAt: now.toISOString() };
  });
}

/** C3 reads this record. It does not start another analysis. */
export async function loadRealizationAnalysisForContinuity(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}) {
  const row = (
    await db
      .select()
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
  if (!row) return null;
  const analysis = parseRealizationAnalysis(row.limitsJson);
  const limits = (() => {
    try {
      const parsed = JSON.parse(row.limitsJson || "[]") as unknown;
      return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
    } catch {
      return [];
    }
  })();
  const snapshotRef = snapshotFromLimits(limits);
  return {
    qualificationId: row.id,
    attemptId: row.attemptId,
    snapshotRef,
    verdict: row.verdict,
    analysis:
      analysis && analysis.snapshotRef === snapshotRef && analysis.attemptId === row.attemptId
        ? analysis
        : null,
    historical: analysis && analysis.snapshotRef !== snapshotRef,
  };
}
