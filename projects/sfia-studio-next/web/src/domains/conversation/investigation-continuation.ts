/**
 * Bounded continuation / partial restitution from durable investigation state.
 * Server-side only — never invents business conclusions.
 */

import type { CognitiveProductionState } from "./cognitive-work";
import type { InvestigationState, InvestigationSourceRef } from "./investigation-state";

const DEFAULT_MAX = 4500;

function sourceReach(s: InvestigationSourceRef): string {
  if (s.coverage === "DENIED") {
    return s.historicalCoverage === "CONSULTED" || s.historicalCoverage === "VERIFIED"
      ? "lecture antérieure conservée, accès maintenant refusé"
      : "inaccessible maintenant";
  }
  if (s.coverage === "STALE") return "obsolète — ne pas la présenter comme courante";
  if (s.coverage === "CONTRADICTORY") return "contradiction conservée";
  if (s.coverage === "DISCOVERED") return "découverte, non ouverte";
  if (s.coverage === "PARTIAL") return "extrait ou lecture partielle, pas une lecture intégrale";
  if (s.coverage === "VERIFIED") return "vérifiée";
  if (s.coverage === "CONSULTED" && s.lastAttempt === "PARTIAL") {
    return "lecture antérieure conservée, dernière tentative partielle";
  }
  if (s.coverage === "CONSULTED") return "lecture effectuée";
  return s.coverage;
}

function formatSourceLine(s: InvestigationSourceRef): string {
  const kind =
    s.kind === "WEB"
      ? "Web"
      : s.kind === "GIT"
        ? "Git"
        : s.kind === "D4"
          ? "Document"
          : s.kind;
  const title = s.title?.trim() || s.ref || "(sans titre)";
  const version = s.versionOrSha ? ` · version ${s.versionOrSha}` : "";
  const ranges = s.ranges && s.ranges.length > 0 ? ` · plages ${s.ranges.join(", ")}` : "";
  const note = s.notes?.trim() ? ` — ${s.notes.trim().slice(0, 240)}` : "";
  return `• ${kind} · ${sourceReach(s)} · ${s.coverage} — ${title}${version}${ranges}${note}`;
}

function referencedIds(state: InvestigationState): Set<string> {
  return new Set(state.questions.flatMap((question) => question.sourceRefs ?? []));
}

function takeUseful(sources: InvestigationSourceRef[], limit: number): InvestigationSourceRef[] {
  return sources.slice(0, limit);
}

/**
 * Compact acquis block for the next conductor segment.
 * Prefer CONSULTED/VERIFIED/PARTIAL; include answered determinant questions.
 */
export function formatInvestigationContinuationContext(
  state: InvestigationState,
  opts?: { maxChars?: number },
): string {
  const maxChars = opts?.maxChars ?? DEFAULT_MAX;
  const lines: string[] = ["[Acquis du travail cognitif — réutiliser, ne pas tout relire]"];
  const openDeterminant = state.questions.filter(
    (question) =>
      question.importance === "DETERMINANT" &&
      (question.status === "OPEN" || question.status === "BLOCKED"),
  );
  if (openDeterminant.length > 0) {
    lines.push("Questions déterminantes encore ouvertes (réutiliser l'identifiant indiqué):");
    for (const question of openDeterminant.slice(0, 6)) {
      lines.push(`• id=${question.id} — ${question.text.slice(0, 180)}`);
    }
  }

  const refs = referencedIds(state);
  const rank = (source: InvestigationSourceRef) =>
    refs.has(source.ref) ? 0 : 1;
  const blocked = (source: InvestigationSourceRef) =>
    state.sources.some(
      (item) =>
        item.kind === source.kind &&
        item.coverage === "DENIED" &&
        !(item.versionOrSha ?? "").trim() &&
        source.ref.startsWith(`${item.ref}/`),
    );
  const restricted = state.sources.filter((s) =>
    s.coverage === "DENIED" || s.coverage === "STALE" || s.coverage === "CONTRADICTORY" || blocked(s),
  );
  const consulted = state.sources
    .filter((s) => (s.coverage === "CONSULTED" || s.coverage === "VERIFIED") && !blocked(s))
    .sort((a, b) => rank(a) - rank(b));
  const partial = state.sources.filter((s) => s.coverage === "PARTIAL");
  const discovered = state.sources.filter((s) => s.coverage === "DISCOVERED");
  const answered = state.questions.filter(
    (question) => question.status === "ANSWERED" && (question.answerSummary?.trim() || "").length > 0,
  );
  if (answered.length > 0) {
    lines.push("Acquis établis:");
    for (const question of [...answered.slice(0, 4), ...answered.slice(-2)]) {
      lines.push(`• ${question.text.slice(0, 120)} → ${(question.answerSummary || "").slice(0, 240)}`);
    }
  }
  if (state.remainingWork.length > 0) {
    lines.push(`Travail restant: ${state.remainingWork.slice(0, 6).join("; ")}`);
  }
  const conclusions = (state.conclusions ?? []).filter((line) => line.trim().length > 0);
  if (conclusions.length > 0) {
    lines.push("Conclusions réutilisables:");
    const early = conclusions.slice(0, 4);
    const late = conclusions.slice(-2).filter((line) => !early.includes(line));
    for (const line of [...early, ...late]) lines.push(`• ${line.slice(0, 320)}`);
  }
  if (state.contradictions.length > 0) {
    lines.push("Contradictions:");
    for (const item of state.contradictions.slice(0, 3)) {
      lines.push(`• ${item.a} ↔ ${item.b}: ${item.detail.slice(0, 160)}`);
    }
  }
  const sourceLines: string[] = [];
  if (restricted.length > 0) {
    sourceLines.push("Restrictions et contradictions de source:");
    for (const s of takeUseful(restricted, 6)) sourceLines.push(formatSourceLine(s));
  }
  if (consulted.length > 0) {
    sourceLines.push("Lectures effectuées:");
    for (const s of takeUseful(consulted, 8)) sourceLines.push(formatSourceLine(s));
  }
  if (partial.length > 0) {
    sourceLines.push("Extraits ou lectures partielles:");
    for (const s of takeUseful(partial, 4)) sourceLines.push(formatSourceLine(s));
  }
  if (discovered.length > 0) {
    sourceLines.push("Sources découvertes, non ouvertes:");
    for (const s of takeUseful(discovered, 4)) sourceLines.push(formatSourceLine(s));
  }

  let out = lines.join("\n");
  for (const line of sourceLines) {
    if (out.length + line.length + 1 > maxChars) break;
    out = `${out}\n${line}`;
  }
  return out;
}

/**
 * Honest partial restitution when the conductor suspends or provider fails.
 * Distinguishes consulted vs discovered; never invents conclusions.
 */
function humanizeSuspendReason(reason: string | null | undefined): string | null {
  if (!reason) return null;
  if (
    reason === "GLOBAL_TOKEN_BUDGET_EXHAUSTED" ||
    reason === "GLOBAL_BUDGET_EXHAUSTED" ||
    reason === "GLOBAL_SEGMENT_BUDGET_EXHAUSTED"
  ) {
    return "J’ai atteint la limite de ressources allouée à ce travail cognitif.";
  }
  if (reason === "SEGMENT_INVOCATION_LIMIT") {
    return "J’ai atteint la limite technique de segments pour cette invocation — une reprise bornée reste possible.";
  }
  if (reason === "NO_PROGRESS_DETECTED") {
    return "J’ai suspendu ce travail faute de progression mesurable sur plusieurs segments.";
  }
  if (reason === "TECHNICAL_SEGMENT_BOUNDARY") {
    return "Une limite technique de génération a interrompu l'investigation. Les éléments déjà recueillis sont conservés.";
  }
  if (
    reason === "CAMPAIGN_HTTP_ATTEMPTS_EXHAUSTED" ||
    reason === "RESTITUTION_AFTER_INTERRUPT"
  ) {
    return "La capacité restante sert à restituer. Les lectures déjà obtenues sont conservées.";
  }
  if (reason.startsWith("GLOBAL_") || /BUDGET|EXHAUSTED|LIMIT/i.test(reason)) {
    return "Le travail a été interrompu par une limite technique.";
  }
  return null;
}

/** Readings already journaled must survive an empty later segment. */
export function restitutionAfterEmptyInterrupt(input: {
  incoming: string;
  prior: InvestigationState;
  suspendReason?: string | null;
}): string | null {
  const hasReadings = input.prior.sources.some((s) =>
    s.coverage === "CONSULTED" ||
    s.coverage === "VERIFIED" ||
    s.coverage === "PARTIAL",
  );
  if (!hasReadings) return null;
  if (!/aucun acquis de lecture/i.test(input.incoming || "")) return null;
  return composeInvestigationPartialRestitution({
    state: input.prior,
    suspendReason: input.suspendReason ?? "RESTITUTION_AFTER_INTERRUPT",
  });
}

export function isTechnicalBoundaryNotice(text: string | null | undefined): boolean {
  return /Limite technique de génération atteinte/i.test(text ?? "");
}

export function composeInvestigationPartialRestitution(input: {
  state: InvestigationState;
  production?: CognitiveProductionState | null;
  suspendReason?: string | null;
  sourceFallback?: InvestigationSourceRef[];
}): string {
  const state = input.state;
  const sources =
    state.sources.length > 0 ? state.sources : (input.sourceFallback ?? []);
  const consulted = sources.filter(
    (s) => s.coverage === "CONSULTED" || s.coverage === "VERIFIED",
  );
  const partial = sources.filter((s) => s.coverage === "PARTIAL");
  const discovered = sources.filter((s) => s.coverage === "DISCOVERED");
  const restricted = sources.filter(
    (s) => s.coverage === "DENIED" || s.coverage === "STALE" || s.coverage === "CONTRADICTORY",
  );
  const answered = state.questions.filter(
    (q) => q.status === "ANSWERED" && (q.answerSummary?.trim() || "").length > 0,
  );
  const conclusions = (state.conclusions ?? []).filter((c) => c.trim().length > 0);
  const replyBody =
    input.production?.kind === "REPLY" || input.production?.kind === "SYNTHESIS"
      ? input.production.contentMarkdown?.trim() || ""
      : "";

  const reliable =
    state.sufficiency === "SUFFICIENT" &&
    (conclusions.length > 0 || replyBody.length >= 40 || answered.length > 0);
  const readings = consulted.length + partial.length;
  const lines: string[] = [
    reliable
      ? "Résultat établi pour l'objectif demandé:"
      : readings > 0
        ? "J'ai consulté des références, sans avoir encore consolidé de conclusions fiables sur ce tour."
        : "J’ai avancé sur ce travail, mais je n’ai pas pu livrer une restitution complète et fiable sur ce tour.",
  ];
  const humanLimit = humanizeSuspendReason(input.suspendReason);
  if (!reliable && humanLimit) {
    lines.push(humanLimit);
  } else if (
    !reliable &&
    input.suspendReason &&
    !/^[A-Z][A-Z0-9_]+$/.test(input.suspendReason)
  ) {
    lines.push(`Interruption: ${input.suspendReason}.`);
  }

  if (conclusions.length > 0) {
    lines.push("Conclusions et acquis déjà consolidés:");
    for (const c of conclusions.slice(-8)) {
      lines.push(`• ${c.slice(0, 420)}`);
    }
  } else if (answered.length > 0) {
    lines.push("Acquis métier consolidés:");
    for (const q of answered.slice(-6)) {
      lines.push(`• ${q.text.slice(0, 140)} → ${(q.answerSummary || "").slice(0, 280)}`);
    }
  } else if (replyBody.length >= 40) {
    lines.push("Résultat utile déjà produit sur ce travail:");
    lines.push(replyBody.slice(0, 900));
    if (replyBody.length > 900) lines.push("…");
  } else if (
    input.production?.kind === "DOCUMENT" &&
    input.production.contentMarkdown?.trim()
  ) {
    const excerpt = input.production.contentMarkdown.trim().slice(0, 600);
    lines.push(
      "Production documentaire amorcée (extrait non finalisé):",
      excerpt,
      input.production.contentMarkdown.trim().length > 600 ? "…" : "",
    );
  } else if (readings > 0) {
    lines.push("Je n'invente pas de synthèse au-delà des extraits conservés.");
  } else {
    lines.push(
      "Aucun acquis métier consolidé n’est encore disponible pour ce travail — je n’invente pas de conclusions.",
    );
  }

  if (consulted.length > 0) {
    lines.push("Lectures effectuées:");
    for (const s of consulted.slice(0, 6)) lines.push(formatSourceLine(s));
  }
  if (partial.length > 0) {
    lines.push("Extraits ou lectures partielles, sans lecture intégrale:");
    for (const s of partial.slice(0, 4)) lines.push(formatSourceLine(s));
  }
  if (discovered.length > 0) {
    lines.push("Sources découvertes, non ouvertes:");
    for (const s of discovered.slice(0, 4)) lines.push(formatSourceLine(s));
  }
  if (restricted.length > 0) {
    lines.push("Restrictions actuelles:");
    for (const s of restricted.slice(0, 4)) lines.push(formatSourceLine(s));
  }
  if (state.remainingWork.length > 0) {
    lines.push(`Travail restant: ${state.remainingWork.slice(0, 5).join("; ")}`);
  }
  if (reliable) {
    lines.push(
      "Une limite technique a arrêté la génération suivante. Le résultat déjà établi est conservé.",
    );
  }
  lines.push(
    "Ton message est conservé. Tu peux me demander de reprendre ou de produire une note à partir de ces acquis — aucune relance automatique.",
  );
  return lines.filter(Boolean).join("\n");
}

/**
 * Scale per-segment D4 char budget with remaining global token headroom.
 * Local tool share only — global envelope is 1M reeval / 2M admin max.
 */
export function scaleSegmentCharBudget(input: {
  baseChars: number;
  usedTokens: number;
  maxTokens?: number;
}): { chars: number; reasonCode: string } {
  const maxTokens = input.maxTokens ?? 2_000_000;
  const remaining = Math.max(0, maxTokens - Math.max(0, input.usedTokens));
  const ratio = maxTokens > 0 ? remaining / maxTokens : 1;
  if (ratio >= 0.5) {
    return { chars: input.baseChars, reasonCode: "SEGMENT_BUDGET_FULL" };
  }
  if (ratio >= 0.2) {
    return {
      chars: Math.max(4_000, Math.floor(input.baseChars * 0.55)),
      reasonCode: "SEGMENT_BUDGET_REDUCED",
    };
  }
  return {
    chars: Math.max(2_000, Math.floor(input.baseChars * 0.3)),
    reasonCode: "SEGMENT_BUDGET_MINIMAL_RESTITUTION",
  };
}
