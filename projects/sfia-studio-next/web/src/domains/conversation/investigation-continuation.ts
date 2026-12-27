/**
 * Bounded continuation / partial restitution from durable investigation state.
 * Server-side only — never invents business conclusions.
 */

import type { InvestigationState, InvestigationSourceRef } from "./investigation-state";

const DEFAULT_MAX = 4500;

function gitFileResourceKey(source: InvestigationSourceRef): string | null {
  if (source.kind !== "GIT") return null;
  const ref = source.ref.trim();
  if (!ref.startsWith("git-file:")) return null;
  const at = ref.lastIndexOf("@");
  return at > "git-file:".length ? ref.slice(0, at) : ref;
}

function currentObservationNotes(source: InvestigationSourceRef): string {
  const latest = source.lastNotes?.trim();
  if (latest) return latest;
  return source.notes ?? "";
}

function isCurrentAccessDenial(source: InvestigationSourceRef): boolean {
  return /ACCESS_DENIED|FORBIDDEN|UNAUTHORIZED|intégration non connectée|dépôt retiré/i.test(
    currentObservationNotes(source),
  );
}

function isRefResolutionFailure(source: InvestigationSourceRef): boolean {
  if (isCurrentAccessDenial(source)) return false;
  const notes = currentObservationNotes(source);
  if (source.lastNotes?.trim()) {
    return /REF_UNRESOLVED|ref Git inaccessible|référence.*incompl/i.test(notes);
  }
  // Historical rows without lastNotes: concatenated notes are not a current cause
  // when a later access denial is also present.
  if (/ACCESS_DENIED|FORBIDDEN|UNAUTHORIZED/i.test(source.notes ?? "")) return false;
  return /REF_UNRESOLVED|ref Git inaccessible|référence.*incompl/i.test(notes);
}

function successfulGitReadExists(
  sources: InvestigationSourceRef[],
  failed: InvestigationSourceRef,
): boolean {
  const key = gitFileResourceKey(failed);
  if (!key) return false;
  return sources.some((item) => {
    if (item === failed) return false;
    if (gitFileResourceKey(item) !== key) return false;
    if (item.coverage === "DENIED" && isCurrentAccessDenial(item)) return false;
    return (
      item.coverage === "CONSULTED" ||
      item.coverage === "VERIFIED" ||
      item.historicalCoverage === "CONSULTED" ||
      item.historicalCoverage === "VERIFIED"
    );
  });
}

function currentResourceAccessDenied(
  sources: InvestigationSourceRef[],
  source: InvestigationSourceRef,
): boolean {
  const key = gitFileResourceKey(source);
  if (!key) return source.coverage === "DENIED" && isCurrentAccessDenial(source);
  return sources.some(
    (item) =>
      gitFileResourceKey(item) === key &&
      item.coverage === "DENIED" &&
      (isCurrentAccessDenial(item) ||
        item.historicalCoverage === "CONSULTED" ||
        item.historicalCoverage === "VERIFIED"),
  );
}

function sourceReach(s: InvestigationSourceRef, sources: InvestigationSourceRef[] = []): string {
  if (s.coverage === "DENIED") {
    if (s.historicalCoverage === "CONSULTED" || s.historicalCoverage === "VERIFIED") {
      return "lecture antérieure conservée, accès maintenant refusé";
    }
    if (currentResourceAccessDenied(sources, s) && !isRefResolutionFailure(s)) {
      return "inaccessible maintenant";
    }
    if (successfulGitReadExists(sources, s) || isRefResolutionFailure(s)) {
      return successfulGitReadExists(sources, s)
        ? "tentative antérieure échouée — lecture ultérieure réussie conservée"
        : "échec de résolution de référence — pas une révocation du dépôt";
    }
    return "inaccessible maintenant";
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

function formatSourceLine(s: InvestigationSourceRef, sources: InvestigationSourceRef[] = []): string {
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
  return `• ${kind} · ${sourceReach(s, sources)} · ${s.coverage} — ${title}${version}${ranges}${note}`;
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
  const historicalFailures = state.sources.filter(
    (s) =>
      s.coverage === "DENIED" &&
      !(s.historicalCoverage === "CONSULTED" || s.historicalCoverage === "VERIFIED") &&
      (successfulGitReadExists(state.sources, s) || isRefResolutionFailure(s)) &&
      !currentResourceAccessDenied(state.sources, s),
  );
  const restricted = state.sources.filter((s) => {
    if (historicalFailures.includes(s)) return false;
    return s.coverage === "DENIED" || s.coverage === "STALE" || s.coverage === "CONTRADICTORY" || blocked(s);
  });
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
    for (const s of takeUseful(restricted, 6)) sourceLines.push(formatSourceLine(s, state.sources));
  }
  if (historicalFailures.length > 0) {
    sourceLines.push("Tentatives antérieures conservées:");
    for (const s of takeUseful(historicalFailures, 6)) sourceLines.push(formatSourceLine(s, state.sources));
  }
  if (consulted.length > 0) {
    sourceLines.push("Lectures effectuées:");
    for (const s of takeUseful(consulted, 8)) sourceLines.push(formatSourceLine(s, state.sources));
  }
  if (partial.length > 0) {
    sourceLines.push("Extraits ou lectures partielles:");
    for (const s of takeUseful(partial, 4)) sourceLines.push(formatSourceLine(s, state.sources));
  }
  if (discovered.length > 0) {
    sourceLines.push("Sources découvertes, non ouvertes:");
    for (const s of takeUseful(discovered, 4)) sourceLines.push(formatSourceLine(s, state.sources));
  }

  let out = lines.join("\n");
  for (const line of sourceLines) {
    if (out.length + line.length + 1 > maxChars) break;
    out = `${out}\n${line}`;
  }
  return out;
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
