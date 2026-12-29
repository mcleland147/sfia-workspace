/**
 * Product-facing Nora activity labels (Figma 12.01 / 12.10).
 * Maps durable activity events to métier copy — never exposes SDK/raw tool dumps.
 * ANNOUNCED ≠ OBSERVED ≠ COMPLETED. FAILED/LIMITED/UNCERTAIN are never success.
 */

export type ActivityLabelInput = {
  phase?: string | null;
  nature?: string | null;
  status?: string | null;
  summary?: string | null;
  sourceRef?: string | null;
  detail?: Record<string, unknown> | null;
};

const PHASE_FALLBACKS: Array<{ match: RegExp; label: string }> = [
  { match: /^nora\.generate$/i, label: "Préparation de la réponse" },
  { match: /^nora\.context\.prepare$/i, label: "Préparation du contexte du projet" },
  { match: /^nora\.attachment\.qualify$/i, label: "Détermination du rattachement du travail" },
  { match: /^nora\.investigation\.engaged$/i, label: "Investigation engagée" },
  { match: /^nora\.investigation$/i, label: "Investigation en cours" },
  { match: /^nora\.contract\.prepare$/i, label: "Préparation du contrat" },
  { match: /^nora\.objective$/i, label: "Orientation du travail" },
  { match: /^nora\.purpose$/i, label: "Finalité exprimée" },
  { match: /^nora\.mission/i, label: "Mission spécialisée" },
  { match: /^allocation\./i, label: "Allocation cognitive" },
  { match: /^allocation\.applied$/i, label: "Modèle rapporté par le fournisseur" },
  { match: /^nora\.source\.d4/i, label: "Consultation documentaire" },
  { match: /^nora\.source\.git/i, label: "Consultation Git" },
  { match: /^nora\.source\.web/i, label: "Consultation web publique" },
  { match: /^nora\.source\.history/i, label: "Relecture de l'historique" },
  { match: /^nora\.source\.decision/i, label: "Consultation des décisions" },
  { match: /^nora\.source\.report/i, label: "Consultation d'un rapport" },
  { match: /^nora\.source/i, label: "Consultation de sources" },
];

function looksTechnical(summary: string): boolean {
  return (
    /^(COMPLETE|PARTIAL|DENIED|DISCOVERED|CONSULTED|AVAILABLE|UNAVAILABLE|PAGE_OPENED|STALE|UNKNOWN)\b/i.test(
      summary,
    ) ||
    /\b(doc_|gen_|att_|op_|proj_|prep_|tctr_|efx_|cgw_|nact_|acq_)/i.test(summary) ||
    /^https?:\/\//i.test(summary.trim()) ||
    /OBSERVED:|ANNOUNCED:|COMPLETED:/i.test(summary)
  );
}

const REMOVED_TOOL_ACTIVITY_TITLES = new Set(["read_held_production"]);

export type ObservedSourceActivity = {
  kind: string;
  coverage: string;
  title?: string | null;
  ref?: string | null;
  notes?: string | null;
  /** Set only by the function that executed the operation. */
  executedOperation?: string | null;
};

function trustedExecutedOperation(value: string | null | undefined): string | null {
  const op = value?.trim() || "";
  if (!/^[a-z][a-z0-9_]*$/.test(op)) return null;
  return op;
}

/**
 * Headline when a stored title names a removed tool.
 * A historical d8:read_held_production ref stays unchanged.
 * Notes, a Git ref, or the source kind never supply the operation.
 */
export function sourceActivityHeadline(entry: ObservedSourceActivity): string | null {
  const title = entry.title?.trim() || null;
  const ref = entry.ref?.trim() || "";
  if (!title || !REMOVED_TOOL_ACTIVITY_TITLES.has(title)) return null;
  if (ref.startsWith("d8:read_held_production:")) return null;
  return trustedExecutedOperation(entry.executedOperation) ?? "Opération non établie";
}

/** Durable activity fields for one source observation. Coverage is not upgraded. */
export function sourceActivityRecord(entry: ObservedSourceActivity): {
  summary: string;
  title: string | null;
  operation: string | null;
  status: "FAILED" | "LIMITED" | "COMPLETED";
} {
  const headline = sourceActivityHeadline(entry);
  const human = formatSourceActivitySummary(entry);
  const status =
    entry.coverage === "DENIED"
      ? ("FAILED" as const)
      : entry.coverage === "PARTIAL" || entry.coverage === "STALE"
        ? ("LIMITED" as const)
        : ("COMPLETED" as const);
  return {
    summary: (headline ?? human).slice(0, 200),
    title: headline ?? (entry.title?.trim() || null),
    operation: trustedExecutedOperation(entry.executedOperation),
    status,
  };
}

/** Shared métier copy for tool-source journal → LIVE activity producers. */
export function formatSourceActivitySummary(entry: ObservedSourceActivity): string {
  const headline = sourceActivityHeadline(entry);
  if (headline) {
    return headline.slice(0, 200);
  }
  const title = entry.title?.trim() || null;
  const kind = entry.kind.toUpperCase();
  const cov = entry.coverage.toUpperCase();
  let human: string;
  if (kind === "WEB") {
    human =
      cov === "DISCOVERED"
        ? title
          ? `Source web découverte — ${title}`
          : "Source web découverte"
        : cov === "CONSULTED" || cov === "VERIFIED"
          ? title
            ? `Page web consultée — ${title}`
            : "Page web consultée"
          : title
            ? `Recherche web — ${title}`
            : "Recherche web publique";
  } else if (kind === "GIT") {
    human =
      cov === "DISCOVERED"
        ? title
          ? `Source Git découverte — ${title}`
          : "Source Git découverte"
        : cov === "CONSULTED" || cov === "VERIFIED"
          ? title
            ? `Consultation Git — ${title}`
            : "Consultation Git effectuée"
          : cov === "PARTIAL"
            ? title
              ? `Consultation Git partielle — ${title}`
              : "Consultation Git partielle"
            : cov === "DENIED"
              ? title
                ? `Consultation Git refusée — ${title}`
                : "Consultation Git refusée"
              : title
                ? `Consultation Git — ${title}`
                : "Consultation Git";
  } else if (kind === "D4") {
    const notes = (entry.notes || "").trim();
    if (/^compare_document_proposal\b/i.test(notes)) {
      const added = /added:(\d+)/i.exec(notes);
      const removed = /removed:(\d+)/i.exec(notes);
      const a = added ? Number(added[1]) : 0;
      const r = removed ? Number(removed[1]) : 0;
      const degraded = /\bdegraded\b/i.test(notes);
      // IT-01 — use established line counters, not added+removed as « modifications ».
      const tally =
        a > 0 || r > 0
          ? `+${a} ligne${a > 1 ? "s" : ""} / −${r} ligne${r > 1 ? "s" : ""}`
          : "aucune différence";
      human = degraded
        ? title
          ? `Comparaison documentaire partielle — ${title}`
          : "Comparaison documentaire partielle"
        : title
          ? `Comparaison documentaire — ${tally} — ${title}`
          : `Comparaison documentaire — ${tally}`;
    } else {
      human =
        cov === "DISCOVERED"
          ? title
            ? `Document identifié — ${title}`
            : "Document identifié"
          : cov === "DENIED"
            ? title
              ? `Document non accessible — ${title}`
              : "Document non accessible"
            : cov === "PARTIAL"
              ? title
                ? `Consultation partielle — ${title}. Le document n'a pas été lu en entier.`
                : "Consultation partielle. Le document n'a pas été lu en entier."
            : title
              ? `Document consulté — ${title}`
              : "Document consulté";
    }
  } else if (kind === "HISTORY") {
    human = "Historique conversationnel consulté";
  } else if (kind === "REPORT") {
    const operation = trustedExecutedOperation(entry.executedOperation);
    if (operation === "read_realization_bilan") {
      human = title ? `Consultation du bilan — ${title}` : "Consultation du bilan";
    } else if (operation === "read_recorded_realization") {
      human = title ? `Consultation — ${title}` : "Consultation d'une réalisation";
    } else if (operation === "list_project_realizations") {
      human = title ? `Réalisation identifiée — ${title}` : "Réalisation identifiée";
    } else {
      human = title || "Consultation de source";
    }
    if (cov === "DENIED") human = title ? `Consultation refusée — ${title}` : "Consultation refusée";
    if (cov === "PARTIAL" && title) human = `${human} — lecture partielle`;
  } else if (entry.executedOperation === "read_imported_source") {
    human =
      cov === "DENIED"
        ? title
          ? `Lecture refusée — ${title}`
          : "Lecture d'une pièce refusée"
        : cov === "PARTIAL"
          ? title
            ? `Lecture partielle — ${title}`
            : "Lecture partielle d'une pièce"
          : cov === "CONSULTED" || cov === "VERIFIED"
            ? title
              ? `Pièce lue — ${title}`
              : "Pièce lue"
            : title
              ? `Pièce — ${title}`
              : "Lecture d'une pièce";
  } else if (entry.executedOperation === "list_imported_sources") {
    human = title ? `Pièce inventoriée — ${title}` : "Inventaire des pièces";
  } else if (entry.executedOperation === "search_project_resources" && kind === "OTHER") {
    human = title ? `Pièce découverte — ${title}` : "Recherche documentaire";
  } else {
    human = title || "Consultation de source";
  }
  return human
    .replace(/\b(acq_|cgw_|nact_|gen_|doc_|prep_|proj_)[a-z0-9-]+/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim()
    .slice(0, 200);
}

function detailString(
  detail: Record<string, unknown> | null | undefined,
  key: string,
): string | null {
  const v = detail?.[key];
  if (typeof v === "string" && v.trim()) return v.trim();
  return null;
}

function kindFromDetail(detail: Record<string, unknown> | null | undefined): string | null {
  const kind = detail?.kind;
  if (typeof kind === "string" && kind.trim()) return kind.trim().toUpperCase();
  return null;
}

function coverageFrom(input: ActivityLabelInput): string | null {
  const fromDetail = detailString(input.detail, "coverage");
  if (fromDetail) return fromDetail.toUpperCase();
  const summary = (input.summary || "").trim();
  const m = summary.match(
    /^(DISCOVERED|CONSULTED|COMPLETE|PARTIAL|DENIED|STALE|PAGE_OPENED|UNKNOWN)\b/i,
  );
  return m ? m[1]!.toUpperCase() : null;
}

function humanTitle(input: ActivityLabelInput): string | null {
  return (
    detailString(input.detail, "title") ||
    detailString(input.detail, "objective") ||
    detailString(input.detail, "label") ||
    detailString(input.detail, "path") ||
    null
  );
}

function stripCoveragePrefix(summary: string): string {
  return summary
    .replace(
      /^(DISCOVERED|CONSULTED|COMPLETE|PARTIAL|DENIED|STALE|PAGE_OPENED|UNKNOWN)\s*:\s*/i,
      "",
    )
    .trim();
}

function phaseFallback(phase: string): string | null {
  for (const row of PHASE_FALLBACKS) {
    if (row.match.test(phase)) return row.label;
  }
  return null;
}

/**
 * Single-line métier headline for the live activity block.
 * Prefer contextual title/objective/summary over generic phase maps.
 */
export function projectActivityLabel(input: ActivityLabelInput): string {
  const phase = (input.phase || "").trim();
  const summary = (input.summary || "").trim();
  const kind = kindFromDetail(input.detail);
  const coverage = coverageFrom(input);
  const title = humanTitle(input);
  const failed =
    input.status === "FAILED" ||
    input.nature === "UNCERTAIN" ||
    coverage === "DENIED" ||
    input.status === "LIMITED";

  // Prefer non-technical summary when producers already contextualized the event.
  if (summary && !looksTechnical(summary)) {
    const base = summary.slice(0, 160);
    if (failed && input.nature === "UNCERTAIN") return `${base} — limite ou incertitude`;
    if (input.status === "FAILED" || coverage === "DENIED") return `${base} — non abouti`;
    return base;
  }

  if (kind === "WEB" || /web/i.test(phase)) {
    const name = title || stripCoveragePrefix(summary) || null;
    if (coverage === "DISCOVERED" || (/DISCOVERED/i.test(summary) && !/CONSULTED|PAGE_OPENED/i.test(summary))) {
      return name
        ? `Source web découverte — ${name.slice(0, 100)} (non ouverte)`
        : "Source web découverte — page non encore ouverte";
    }
    if (coverage === "CONSULTED" || coverage === "PAGE_OPENED" || /CONSULTED|PAGE_OPENED/i.test(summary)) {
      return name ? `Page web consultée — ${name.slice(0, 110)}` : "Page web consultée";
    }
    if (failed) {
      return name ? `Consultation web limitée — ${name.slice(0, 100)}` : "Consultation web limitée";
    }
    return name ? `Recherche web — ${name.slice(0, 120)}` : "Recherche web publique";
  }

  if (kind === "GIT" || /git/i.test(phase)) {
    const name = title || stripCoveragePrefix(summary) || null;
    if (failed || coverage === "DENIED") {
      return name ? `Consultation Git limitée — ${name.slice(0, 100)}` : "Consultation Git limitée";
    }
    if (input.nature === "ANNOUNCED") {
      return name ? `Consultation Git — ${name.slice(0, 110)}` : "Consultation Git en cours";
    }
    if (input.nature === "COMPLETED" || coverage === "CONSULTED" || coverage === "COMPLETE") {
      return name ? `Consultation Git — ${name.slice(0, 110)}` : "Consultation Git effectuée";
    }
    return name ? `Consultation Git — ${name.slice(0, 110)}` : "Consultation Git en cours";
  }

  if (kind === "D4" || /d4|document/i.test(phase)) {
    const name = title || stripCoveragePrefix(summary) || null;
    if (failed || coverage === "DENIED") {
      return name ? `Document non accessible — ${name.slice(0, 100)}` : "Document non accessible";
    }
    if (coverage === "PARTIAL") {
      return name
        ? `Consultation partielle — ${name.slice(0, 100)}. Le document n'a pas été lu en entier.`
        : "Consultation partielle. Le document n'a pas été lu en entier.";
    }
    if (input.nature === "ANNOUNCED") {
      return name ? `Consultation du document — ${name.slice(0, 100)}` : "Consultation documentaire";
    }
    return name ? `Document consulté — ${name.slice(0, 110)}` : "Document consulté";
  }

  if (kind === "HISTORY" || /history/i.test(phase)) {
    return "Historique conversationnel consulté";
  }

  const objective = detailString(input.detail, "objective");
  if (objective) {
    if (input.nature === "ANNOUNCED") return objective.slice(0, 160);
    if (failed) return `${objective.slice(0, 140)} — limite`;
  }

  const fromPhase = phase ? phaseFallback(phase) : null;
  if (fromPhase) {
    if (input.nature === "COMPLETED" && fromPhase === "Préparation de la réponse") {
      return "Réponse consolidée";
    }
    if (failed || input.nature === "UNCERTAIN") {
      return `${fromPhase} — limite ou incertitude`;
    }
    if (title && /source|git|document|web/i.test(phase)) {
      return `${fromPhase} — ${title.slice(0, 100)}`;
    }
    return fromPhase;
  }

  if (input.nature === "ANNOUNCED") return "Nora prépare le prochain pas";
  if (input.nature === "OBSERVED") return "Vérification en cours";
  if (input.nature === "COMPLETED") return "Étape terminée";
  if (input.nature === "UNCERTAIN") return "Limite rencontrée";
  return "Activité en cours";
}

export type ActivityStepState = "done" | "current" | "pending" | "limited" | "failed";

export type ActivityStepView = {
  key: string;
  label: string;
  state: ActivityStepState;
  nature: string;
  sequence: number;
  sourceRef?: string | null;
};

function authoritativeState(
  ev: ActivityLabelInput & { nature: string },
): ActivityStepState {
  const coverage = coverageFrom(ev);
  if (ev.status === "FAILED" || coverage === "DENIED") return "failed";
  if (ev.status === "LIMITED" || ev.nature === "UNCERTAIN" || coverage === "PARTIAL" || coverage === "STALE") {
    return "limited";
  }
  if (coverage === "DISCOVERED") return "limited";
  if (ev.nature === "COMPLETED" || (ev.status === "COMPLETED" && ev.nature !== "ANNOUNCED")) {
    return "done";
  }
  if (ev.nature === "OBSERVED" || ev.nature === "ANNOUNCED") return "current";
  if (ev.status === "RUNNING") return "current";
  return "current";
}

/**
 * Identity of one operation across its announced and terminal events.
 * A later terminal event retires the earlier RUNNING of the same operation.
 * Distinct sources and distinct effect ids stay distinct.
 */
function correlationRef(
  ev: ActivityLabelInput & { sequence: number; nature: string },
): string | null {
  const op =
    detailString(ev.detail, "operationId") ||
    detailString(ev.detail, "effectId") ||
    detailString(ev.detail, "ownerRef") ||
    detailString(ev.detail, "operation") ||
    "";
  if (op) return `op:${op}`;
  // One orientation stream per phase. A source reference alone is not an operation identity.
  if (/objective|investigation\.engaged/i.test(ev.phase || "")) return `phase:${ev.phase}`;
  return null;
}

function foldOperationStates(
  list: Array<ActivityLabelInput & { sequence: number; nature: string }>,
): ActivityStepState[] {
  const sorted = [...list].sort((a, b) => a.sequence - b.sequence);
  const open = new Map<string, number>();
  const states: ActivityStepState[] = [];
  for (const ev of sorted) {
    const st = authoritativeState(ev);
    const ref = correlationRef(ev);
    const terminal = st === "done" || st === "failed" || st === "limited";
    if (ref && terminal && open.has(ref)) {
      states[open.get(ref)!] = st;
      open.delete(ref);
      continue;
    }
    if (ref && st === "current" && open.has(ref)) {
      // Repeated announcement of the same operation — do not leave an extra current.
      continue;
    }
    states.push(st);
    if (ref && st === "current") open.set(ref, states.length - 1);
  }
  return states;
}

function worstFoldedState(states: ActivityStepState[]): ActivityStepState {
  let worst: ActivityStepState = states.length === 0 ? "pending" : "done";
  for (const st of states) {
    if (st === "failed") worst = "failed";
    else if (st === "limited" && worst !== "failed") worst = "limited";
    else if (st === "current" && (worst === "done" || worst === "pending")) worst = "current";
    else if (st === "pending" && worst === "done") worst = "pending";
  }
  return worst;
}

function identityKey(ev: ActivityLabelInput & { sequence: number; nature: string }): string {
  const kind = kindFromDetail(ev.detail) || ev.phase || "step";
  const ref = (ev.sourceRef || detailString(ev.detail, "ref") || "").trim();
  const operation = detailString(ev.detail, "operation") || "";
  if (/nora\.contract\.prepare/i.test(ev.phase || "") && operation) {
    return `${kind}:op:${operation}`;
  }
  // RB-23 — distinct consultations of the same source stay distinct operations.
  if (
    (ev.nature === "OBSERVED" || ev.nature === "COMPLETED") &&
    /source\.(git|d4|web)/i.test(ev.phase || "")
  ) {
    const operationId = detailString(ev.detail, "operationId");
    if (operationId) return `${kind}:opid:${operationId}`;
    return `${kind}:${ref || "x"}:${operation || "op"}:seq:${ev.sequence}`;
  }
  if (ref) return `${kind}:${ref}`;
  return `${kind}:seq:${ev.sequence}`;
}

export type ActivitySourceView = {
  key: string;
  kind: string;
  title: string;
  coverage: string;
  openUrl?: string | null;
};

/**
 * Stable source identity: same document across revisions counts as one source.
 * Revision / fragment suffixes stay available on the raw ref for details.
 */
export function normalizeSourceIdentityRef(ref: string): string {
  return ref
    .trim()
    .replace(/\/revision:[^/#?]+/gi, "")
    .replace(/#.*$/, "")
    .replace(/\?.*$/, "");
}

/**
 * Unique sources consulted/discovered — independent of operation step count (RB-23).
 */
export function buildActivitySources(
  events: Array<ActivityLabelInput & { sequence: number; nature: string }>,
): ActivitySourceView[] {
  const byRef = new Map<string, ActivitySourceView>();
  for (const ev of events) {
    if (!/source\./i.test(ev.phase || "")) continue;
    const kind = (kindFromDetail(ev.detail) || "OTHER").toUpperCase();
    const ref = (ev.sourceRef || detailString(ev.detail, "ref") || "").trim();
    if (!ref) continue;
    const key = `${kind}:${normalizeSourceIdentityRef(ref)}`;
    const title =
      humanTitle(ev) ||
      stripCoveragePrefix((ev.summary || "").trim()) ||
      "Source";
    const coverage = (coverageFrom(ev) || "UNKNOWN").toUpperCase();
    const openUrl = detailString(ev.detail, "openUrl");
    const prev = byRef.get(key);
    // Prefer CONSULTED/VERIFIED over DISCOVERED when the same source advances.
    const rank = (c: string) =>
      c === "CONSULTED" || c === "VERIFIED" || c === "COMPLETE"
        ? 3
        : c === "PARTIAL"
          ? 2
          : c === "DISCOVERED"
            ? 1
            : 0;
    if (!prev || rank(coverage) >= rank(prev.coverage)) {
      byRef.set(key, {
        key,
        kind,
        title: title.slice(0, 120),
        coverage,
        openUrl: openUrl || prev?.openUrl || null,
      });
    }
  }
  // No hard drop of known sources — UI folds the list; counters stay truthful.
  return [...byRef.values()];
}

/** Count distinct consultation operations (not unique sources). */
export function countSourceConsultations(
  events: Array<ActivityLabelInput & { sequence: number; nature: string }>,
): number {
  const ops = new Set<string>();
  for (const ev of events) {
    if (!/source\./i.test(ev.phase || "")) continue;
    if (ev.nature !== "OBSERVED" && ev.nature !== "COMPLETED") continue;
    const coverage = coverageFrom(ev);
    if (coverage === "DISCOVERED" || coverage === "DENIED") continue;
    const operationId = detailString(ev.detail, "operationId");
    ops.add(operationId ? `op:${operationId}` : identityKey(ev));
  }
  return ops.size;
}

/**
 * Build a short checklist for the Figma activity card from durable events.
 * Dedupes by source/operation identity — never by human label alone.
 * Does NOT rewrite earlier "current" steps to "done" when a new step appears.
 * Filters generic nora.generate when richer source/objective events exist.
 */
export function buildActivitySteps(
  events: Array<ActivityLabelInput & { sequence: number; nature: string }>,
): ActivityStepView[] {
  const hasRich = events.some(
    (e) =>
      /source\./i.test(e.phase || "") ||
      /objective|investigation/i.test(e.phase || ""),
  );
  const filtered = hasRich
    ? events.filter((e) => !/^nora\.generate$/i.test(e.phase || ""))
    : events;
  const byId = new Map<string, ActivityStepView>();
  for (const ev of filtered) {
    const id = identityKey(ev);
    const label = projectActivityLabel(ev);
    const state = authoritativeState(ev);
    const prev = byId.get(id);
    // Later observation for same identity updates state; never invent success.
    byId.set(id, {
      key: id,
      label,
      state,
      nature: ev.nature,
      sequence: ev.sequence,
      sourceRef: ev.sourceRef ?? null,
    });
    // Preserve earliest sequence for stable ordering when updating same identity.
    if (prev && prev.sequence < ev.sequence) {
      byId.get(id)!.sequence = prev.sequence;
    }
  }
  return [...byId.values()].sort((a, b) => a.sequence - b.sequence);
}

/** Compact API used by pollers — replaces technical `NATURE: summary` headlines. */
export function compactActivitySummary(
  events: Array<{
    nature: string;
    summary: string;
    status: string;
    phase?: string;
    sourceRef?: string | null;
    detail?: Record<string, unknown>;
  }>,
): { headline: string; detailCount: number } {
  if (events.length === 0) return { headline: "", detailCount: 0 };
  const last = events[events.length - 1]!;
  return {
    headline: projectActivityLabel(last).slice(0, 160),
    detailCount: events.length,
  };
}

export type ActivityGroupView = {
  key: string;
  title: string;
  description: string;
  state: ActivityStepState;
  /** Compact count line e.g. « 8 fichiers consultés, dont 2 partiellement » */
  resultSummary: string | null;
  details: Array<{
    key: string;
    title: string;
    coverage: string;
    kind: string;
  }>;
};

function groupKeyForPhase(phase: string): string {
  const name = phase.toLowerCase();
  if (name.startsWith("allocation.")) return "allocation";
  if (name.startsWith("nora.mission")) return "mission";
  if (
    name.startsWith("nora.objective") ||
    name.startsWith("nora.operation") ||
    name === "nora.purpose" ||
    name.startsWith("nora.investigation") ||
    name.startsWith("nora.context.") ||
    name.startsWith("nora.attachment.")
  ) {
    return "understand";
  }
  if (name.startsWith("nora.source.")) return "sources";
  if (/effect\.(knowledge|pilotage|publication)|contract\.prepare|document|d4\.|pending|conserv/i.test(phase)) {
    return "produce";
  }
  if (/generate|restitution|complete/i.test(phase)) return "restitute";
  return "work";
}

/** Structural fallback labels — overridden by contextual event summaries when present.
 * Descriptions stay empty when they would only repeat the group title (IT-01). */
const GROUP_META: Record<string, { title: string; description: string }> = {
  understand: {
    title: "Orientation du travail",
    description: "",
  },
  sources: {
    title: "Consultation des sources",
    description: "",
  },
  produce: {
    title: "Production et validation",
    description: "",
  },
  restitute: {
    title: "Restitution",
    description: "",
  },
  work: {
    title: "Activité observée",
    description: "",
  },
  mission: {
    title: "Mission spécialisée",
    description: "",
  },
  allocation: {
    title: "Allocation cognitive",
    description: "",
  },
};

/** Generic orientation blurbs — durable events may keep them; UI must not echo them. */
function isGenericOrientationSummary(summary: string | null | undefined): boolean {
  const s = (summary || "").trim();
  if (!s) return true;
  return (
    /^Orientation du travail\b/i.test(s) ||
    /^Orientation du travail à partir de la demande du Pilote\.?$/i.test(s) ||
    /^Orientation du travail terminée\.?$/i.test(s) ||
    /^Compréhension du besoin\.?$/i.test(s)
  );
}

function contextualGroupTitle(
  key: string,
  list: Array<ActivityLabelInput & { sequence: number; nature: string; status: string }>,
  fallback: string,
): string {
  // Prefer Nora-produced métier summaries on objective / produce / restitute events.
  const rich = [...list]
    .reverse()
    .find((e) => {
      const label = (e.summary || "").trim();
      if (!label || looksTechnical(label)) return false;
      if (/^Nora engage/i.test(label)) return false;
      if (/^Consultation Git —/i.test(label) && key !== "sources") return false;
      if (detailString(e.detail, "metierTitle")) return true;
      if (/objective|investigation|document|generate|restitution/i.test(e.phase || "")) {
        return label.length >= 12 && label.length <= 160;
      }
      return false;
    });
  if (rich) {
    const metier = detailString(rich.detail, "metierTitle");
    if (metier && !looksTechnical(metier)) return metier.slice(0, 120);
    if (rich.summary && !looksTechnical(rich.summary)) return rich.summary.slice(0, 120);
  }
  return fallback;
}

/**
 * Hierarchical métier groups for LIVE activity (AT-01).
 * Adaptive: only groups with real events appear. Details stay foldable in UI.
 * No silent drop of details — UI paginates display; journal stays complete.
 */
export function buildActivityGroups(
  events: Array<ActivityLabelInput & { sequence: number; nature: string; status: string }>,
): ActivityGroupView[] {
  const sources = buildActivitySources(events);
  const byGroup = new Map<string, typeof events>();
  for (const ev of events) {
    const missionId = detailString(ev.detail, "missionId");
    const phaseName = (ev.phase || "").toLowerCase();
    const gk =
      missionId && phaseName.startsWith("nora.mission")
        ? `mission:${missionId}`
        : groupKeyForPhase(ev.phase || "");
    const list = byGroup.get(gk) || [];
    list.push(ev);
    byGroup.set(gk, list);
  }
  const order = ["understand", "sources", "mission", "allocation", "produce", "restitute", "work"];
  for (const key of byGroup.keys()) {
    if (!order.includes(key)) order.push(key);
  }
  const groups: ActivityGroupView[] = [];
  for (const key of order) {
    const list = byGroup.get(key);
    if (!list?.length) continue;
    const meta = GROUP_META[key] || (key.startsWith("mission:") ? GROUP_META.mission! : GROUP_META.work!);
    let worst = worstFoldedState(foldOperationStates(list));
    if (key === "produce" && worst === "failed") {
      const folded = foldOperationStates(list);
      if (folded.includes("done") && folded.includes("failed")) worst = "limited";
    }
    if (key === "sources") {
      const anyRead = sources.some((s) =>
        ["CONSULTED", "VERIFIED", "COMPLETE", "PARTIAL"].includes(s.coverage),
      );
      const anyDenied = sources.some((s) => s.coverage === "DENIED");
      if (anyRead && anyDenied && worst === "failed") worst = "limited";
    }
    let resultSummary: string | null = null;
    let details: ActivityGroupView["details"] = [];
    if (key === "sources") {
      const consulted = sources.filter((s) =>
        ["CONSULTED", "VERIFIED", "COMPLETE"].includes(s.coverage),
      ).length;
      const partial = sources.filter((s) => s.coverage === "PARTIAL").length;
      const denied = sources.filter((s) => s.coverage === "DENIED").length;
      const discovered = sources.filter((s) => s.coverage === "DISCOVERED").length;
      const consultations = countSourceConsultations(list);
      const bits: string[] = [];
      if (sources.length) bits.push(`${sources.length} source${sources.length > 1 ? "s" : ""}`);
      // IT-01 — distinguish unique sources from consultation operations.
      if (consultations > 0 && consultations !== consulted) {
        bits.push(
          `${consultations} consultation${consultations > 1 ? "s" : ""}`,
        );
      } else if (consulted) {
        bits.push(`${consulted} consultée${consulted > 1 ? "s" : ""}`);
      }
      if (partial) bits.push(`${partial} partielle${partial > 1 ? "s" : ""}`);
      if (denied) bits.push(`${denied} inaccessible${denied > 1 ? "s" : ""}`);
      if (discovered && !consulted && consultations === 0) {
        bits.push(`${discovered} identifiée${discovered > 1 ? "s" : ""}`);
      }
      const comparisons = list
        .filter((e) => /^Comparaison documentaire\b/i.test((e.summary || "").trim()) && !looksTechnical(e.summary || ""))
        .sort((a, b) => a.sequence - b.sequence);
      const bitsLine = bits.join(" · ");
      const compareLine =
        comparisons.length > 1
          ? `${comparisons.length} comparaisons`
          : (comparisons[0]?.summary ?? "").trim().slice(0, 110);
      resultSummary = [compareLine, bitsLine].filter(Boolean).join(" · ") || null;
      details = sources.map((s) => ({
        key: s.key,
        title: s.title,
        coverage: s.coverage,
        kind: s.kind,
      }));
      if (consultations > sources.length) {
        const steps = buildActivitySteps(list).filter(
          (s) => !isGenericOrientationSummary(s.label),
        );
        details = steps.map((step) => ({
          key: step.key,
          title: step.label,
          coverage: step.state.toUpperCase(),
          kind: "STEP",
        }));
      }
      for (const comparison of comparisons) {
        const title = (comparison.summary || "").trim();
        details.push({
          key: `compare:${comparison.sequence}`,
          title,
          coverage: "COMPARE",
          kind: "COMPARE",
        });
      }
    } else if (key === "understand") {
      // IT-01 — keep a single group title; do not echo ANNOUNCED/COMPLETED orientation blurbs.
      resultSummary = null;
      details = [];
    } else {
      const steps = buildActivitySteps(list).filter((s) => !isGenericOrientationSummary(s.label));
      resultSummary =
        steps.length > 1 ? `${steps.length} opérations` : steps[0]?.label || null;
      details = steps.map((s) => ({
        key: s.key,
        title: s.label,
        coverage: s.state.toUpperCase(),
        kind: "STEP",
      }));
    }
    const metierObjective = [...list]
      .reverse()
      .map(
        (e) =>
          detailString(e.detail, "metierTitle") ||
          detailString(e.detail, "objective") ||
          "",
      )
      .find((s) => s && !isGenericOrientationSummary(s) && !looksTechnical(s));
    const expressed = key === "understand" ? latestExpressedPurpose(list) : null;
    const title =
      key === "understand"
        ? (expressed || metierObjective || meta.title).slice(0, 120)
        : key === "sources" && resultSummary && /^Comparaison documentaire\b/i.test(resultSummary)
          ? meta.title
          : contextualGroupTitle(key, list, meta.title);
    const meaningful = list.some((event) => {
      const text =
        detailString(event.detail, "activityPurpose") ||
        detailString(event.detail, "objective") ||
        (event.summary || "");
      return Boolean(text.trim()) && !isGenericOrientationSummary(text);
    });
    if ((key === "understand" || key.startsWith("understand")) && !meaningful) continue;
    groups.push({
      key,
      title,
      description: meta.description,
      state: worst,
      resultSummary,
      details,
    });
  }
  return groups;
}

function isOperationHeadline(text: string): boolean {
  return /^(Consultation Git|Comparaison documentaire|Document consulté|Source web)\b/i.test(
    text.trim(),
  );
}

/**
 * Level-1 title: the structured objective, or an honest generic orientation.
 * A consultation, a file, a comparison or the last polled event is not the objective.
 */
export function projectMissionHeadline(
  events: Array<ActivityLabelInput & { sequence: number; nature: string }>,
): string {
  const objective = [...events].reverse().find((e) => {
    const titled = detailString(e.detail, "metierTitle") || detailString(e.detail, "objective");
    return (
      Boolean(titled) || /objective|investigation\.engaged/i.test(e.phase || "")
    );
  });
  if (objective) {
    const o =
      detailString(objective.detail, "metierTitle") ||
      detailString(objective.detail, "objective") ||
      "";
    if (
      o &&
      !looksTechnical(o) &&
      !isGenericOrientationSummary(o) &&
      !isOperationHeadline(o) &&
      !/^Prise en charge/i.test(o)
    ) {
      return o.slice(0, 160);
    }
  }
  return "Orientation du travail";
}

/** Level-1 title. A polled operation must not replace the objective. */
export function resolveActivityDisplayHeadline(input: {
  active: boolean;
  propsHeadline?: string | null;
  events: Array<ActivityLabelInput & { sequence: number; nature: string }>;
  groupTitles: string[];
}): string | null {
  void input.groupTitles;
  const expressed = latestExpressedPurpose(input.events);
  if (expressed) return expressed.slice(0, 160);
  const mission = input.events.length ? projectMissionHeadline(input.events) : "";
  if (mission && mission !== "Orientation du travail") return mission.slice(0, 160);
  const fromProps = (input.propsHeadline || "").trim();
  if (
    input.events.length === 0 &&
    fromProps &&
    !isOperationHeadline(fromProps) &&
    !isGenericOrientationSummary(fromProps)
  ) {
    return fromProps.slice(0, 160);
  }
  if (input.active) return "Nora prépare sa réponse";
  return null;
}

/**
 * A qualification goal already produced by Nora.
 * The Pilote's own text is never republished as that goal.
 * This value exists only once the current invocation has returned.
 */
export function publicQualificationGoal(
  goal: string | null | undefined,
  userText: string,
): string | null {
  const text = (goal || "").replace(/\s+/g, " ").trim();
  const user = userText.replace(/\s+/g, " ").trim();
  if (text.length < 12 || text.length > 200) return null;
  if (isGenericOrientationSummary(text)) return null;
  if (!user) return text;
  if (text === user) return null;
  const head = user.slice(0, 48);
  if (head.length >= 12 && (text.startsWith(head) || user.startsWith(text))) return null;
  return text;
}

/** Latest purpose Nora actually expressed. A provisional Studio label is not one. */
export function latestExpressedPurpose(
  events: Array<ActivityLabelInput & { sequence: number; status?: string | null }>,
): string | null {
  for (let index = events.length - 1; index >= 0; index -= 1) {
    const event = events[index]!;
    const purpose = detailString(event.detail, "activityPurpose");
    if (purpose && !isGenericOrientationSummary(purpose)) return purpose;
    if (/^nora\.operation\.engaged$/i.test(event.phase || "")) {
      const summary = (event.summary || "").trim();
      if (summary && !isGenericOrientationSummary(summary)) return summary;
    }
  }
  return null;
}

const TOOL_STEP_LABEL: Record<string, string> = {
  search_project_resources: "Recherche dans les ressources",
  list_imported_sources: "Inventaire des pièces importées",
  read_imported_source: "Lecture d'une pièce importée",
  list_project_contracts: "Identification des contrats",
  read_project_contract: "Consultation du contrat",
  list_project_git_sources: "Identification des dépôts",
  read_git_file: "Lecture d'un fichier",
  read_project_document_revision: "Consultation d'un document",
  compare_document_proposal: "Comparaison de versions",
  public_web_search: "Recherche publique",
  list_project_realizations: "Identification des réalisations",
  read_realization_bilan: "Consultation du bilan",
  read_recorded_realization: "Consultation d'une réalisation",
};

const EFFORT_LABEL: Record<string, string> = {
  none: "aucun",
  low: "faible",
  medium: "moyen",
  high: "élevé",
  xhigh: "élevé",
  max: "maximal",
};

export type ActivityPresentationStep = {
  key: string;
  offsetMs: number | null;
  state: "done" | "current" | "failed" | "limited" | "idle";
  title: string;
  description: string | null;
  /** Nora's short title for this operation. A catalog label is not one. */
  cognitiveTitle: string | null;
  cognitivePurpose: string | null;
  details: Array<{ key: string; title: string; coverage: string; kind: string }>;
};

export type ActivityPresentation = {
  title: string;
  description: string | null;
  factSummary: string | null;
  steps: ActivityPresentationStep[];
  resources: {
    proposedModel: string | null;
    admittedModel: string | null;
    requestedModel: string | null;
    appliedModel: string | null;
    effortLabel: string | null;
    proposedEffortLabel: string | null;
    /** Fact about the proposal, not a claim that Nora judged the couple. */
    allocationFact: string | null;
    complementary?: Array<{
      admittedModel: string;
      effortLabel: string | null;
      allocationFact: string | null;
    }>;
  } | null;
};

export const ALLOCATION_FACT = {
  initial: "Ressource initiale, aucune proposition de changement",
  hold: "Maintien de la ressource déjà admise, sans nouvelle proposition",
  admitted: "Proposition admise",
  effort: "Proposition d'effort admise",
  refusedHeld: "Proposition refusée, ressource déjà admise maintenue",
  refused: "Proposition refusée",
  undocumented: "Fait d'allocation insuffisamment documenté",
} as const;

const ALLOCATION_FACT_VALUES = new Set<string>(Object.values(ALLOCATION_FACT));

const CONTINUITY_CODES = new Set([
  "RESOURCE_CONTINUITY_ADMITTED",
  "RESOURCE_CONTINUITY_HOLD",
  "RESOURCE_CONTINUITY_DEFAULT",
  "RESOURCE_CONTINUITY_HOLD_AFTER_REFUSAL",
  "RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION",
  "RESOURCE_CONTINUITY_EFFORT_CHANGE",
  "RESOURCE_CONTINUITY_MODEL_CHANGE",
]);

/**
 * One public sentence derived from attested continuity codes.
 * Raw reason codes and a caller-supplied sentence are not republished.
 */
export function publicAllocationFact(raw: Record<string, unknown> | null | undefined): string | null {
  if (!raw || !Array.isArray(raw.reasonCodes)) return null;
  const codes = raw.reasonCodes.filter((code): code is string => typeof code === "string" && CONTINUITY_CODES.has(code));
  if (codes.length === 0) return null;
  if (codes.includes("RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION")) return ALLOCATION_FACT.refused;
  if (codes.includes("RESOURCE_CONTINUITY_HOLD_AFTER_REFUSAL")) return ALLOCATION_FACT.refusedHeld;
  if (codes.includes("RESOURCE_CONTINUITY_ADMITTED")) {
    if (codes.includes("RESOURCE_CONTINUITY_EFFORT_CHANGE") && !codes.includes("RESOURCE_CONTINUITY_MODEL_CHANGE")) {
      return ALLOCATION_FACT.effort;
    }
    return ALLOCATION_FACT.admitted;
  }
  if (codes.includes("RESOURCE_CONTINUITY_HOLD")) return ALLOCATION_FACT.hold;
  if (codes.includes("RESOURCE_CONTINUITY_DEFAULT")) return ALLOCATION_FACT.initial;
  return null;
}

function isComplementaryAllocation(detail: Record<string, unknown> | null | undefined): boolean {
  return detailString(detail, "allocationRole") === "COMPLEMENTARY";
}

function latestCorrelatedAllocation(
  events: Array<{ sequence: number; phase?: string | null; detail?: Record<string, unknown> | null }>,
) {
  return [...events]
    .filter((event) => {
      const phase = (event.phase || "").toLowerCase();
      if (phase !== "allocation.admission" && phase !== "allocation.refusal") return false;
      return !isComplementaryAllocation(event.detail ?? null);
    })
    .sort((left, right) => left.sequence - right.sequence)
    .at(-1);
}

function complementaryAllocationsFromEvents(
  events: Array<{ sequence: number; phase?: string | null; detail?: Record<string, unknown> | null }>,
) {
  return [...events]
    .filter((event) => {
      const phase = (event.phase || "").toLowerCase();
      return phase === "allocation.admission" && isComplementaryAllocation(event.detail ?? null);
    })
    .sort((left, right) => left.sequence - right.sequence)
    .map((event) => {
      const detail = event.detail ?? {};
      const admittedModel = detailString(detail, "admittedModel") || "non attesté";
      const effortKey = (detailString(detail, "admittedEffort") || "").toLowerCase();
      return {
        admittedModel,
        effortLabel: EFFORT_LABEL[effortKey] || null,
        allocationFact: allocationFactFromAdmission(detail) ?? ALLOCATION_FACT.admitted,
      };
    });
}

function allocationFactFromAdmission(
  detail: Record<string, unknown> | null | undefined,
): string | null {
  const fact = detailString(detail, "allocationFact");
  if (!fact || !ALLOCATION_FACT_VALUES.has(fact) || fact === ALLOCATION_FACT.undocumented) return null;
  return fact;
}

function effectCoverage(status: string | null | undefined): string {
  const value = (status || "").toUpperCase();
  if (value === "COMPLETED" || value === "AVAILABLE" || value === "APPLIED") return "CONFIRMED";
  if (value === "FAILED" || value === "REJECTED" || value === "FORBIDDEN") return "REFUSED";
  if (value === "LIMITED" || value === "PARTIAL") return "LIMITED";
  if (value === "NOT_EXECUTED" || value === "SKIPPED") return "NOT_EXECUTED";
  if (value === "UNKNOWN") return "UNKNOWN";
  return "UNKNOWN";
}

function stepState(status: string | null | undefined): ActivityPresentationStep["state"] {
  const value = (status || "").toUpperCase();
  if (value === "FAILED" || value === "DENIED") return "failed";
  if (value === "LIMITED" || value === "UNKNOWN") return "limited";
  if (value === "RUNNING" || value === "ANNOUNCED") return "current";
  if (value === "COMPLETED") return "done";
  return "idle";
}

function humanContractTitle(summary: string): string | null {
  if (!/contrat/i.test(summary)) return null;
  if (/draft|brouillon|prépar/i.test(summary)) return "Contrat préparé — Brouillon";
  return null;
}

function operationStepTitle(event: ActivityLabelInput & { summary?: string | null }): string {
  const contract = humanContractTitle(event.summary || "");
  if (contract) return contract;
  const tool = detailString(event.detail, "operation") || "";
  const known = TOOL_STEP_LABEL[tool];
  if (known) return known;
  const titled = detailString(event.detail, "activityTitle");
  if (titled && !isGenericOrientationSummary(titled)) return titled;
  const purpose = detailString(event.detail, "activityPurpose");
  if (purpose && !isGenericOrientationSummary(purpose)) return purpose;
  const summary = (event.summary || "").trim();
  if (summary && !isGenericOrientationSummary(summary) && !/rctr_|tcmd_|tctr_/i.test(summary)) {
    return summary.slice(0, 160);
  }
  return known || "Opération";
}

const ACTION_BY_OPERATION: Record<string, string> = {
  read_git_file: "Lecture",
  read_project_document_revision: "Consultation",
  read_project_contract: "Consultation",
  read_subject_knowledge: "Consultation",
  compare_document_proposal: "Comparaison",
  list_project_git_sources: "Identification",
  list_project_contracts: "Identification",
  list_project_realizations: "Identification des réalisations",
  read_realization_bilan: "Consultation du bilan",
  read_recorded_realization: "Consultation d'une réalisation",
  list_git_directory: "Identification",
  public_web_search: "Recherche",
  search_project_resources: "Recherche",
  search_public_web: "Recherche",
  list_imported_sources: "Inventaire des pièces",
  read_imported_source: "Lecture d'une pièce",
};

type SourceFact = {
  name: string | null;
  path: string | null;
  ref: string | null;
  coverage: string;
  kind: string;
  operation: string | null;
};

function gitObjectPath(ref: string): string | null {
  if (!/^git-file:/i.test(ref) && !/^git-pdf:/i.test(ref)) return null;
  const parts = ref.split(":");
  if (parts.length < 3) return null;
  const pathAndVersion = parts.slice(2).join(":");
  const at = pathAndVersion.lastIndexOf("@");
  const path = (at > 0 ? pathAndVersion.slice(0, at) : pathAndVersion).trim();
  if (!path || path.includes("..") || path.startsWith("/")) return null;
  return path;
}

function sourceFactFrom(event: ActivityLabelInput): SourceFact {
  const ref = (event.sourceRef || detailString(event.detail, "ref") || "").trim();
  const path = gitObjectPath(ref);
  const rawTitle = detailString(event.detail, "title");
  const title = rawTitle && !looksTechnical(rawTitle) ? rawTitle : null;
  const basename = path ? path.split("/").filter(Boolean).pop() || path : null;
  return {
    name: title || basename,
    path,
    ref: ref || null,
    coverage: (detailString(event.detail, "coverage") || event.status || "OBSERVED").toUpperCase(),
    kind: (kindFromDetail(event.detail) || "").toUpperCase(),
    operation: detailString(event.detail, "operation"),
  };
}

function actionVerb(operation: string | null, kind: string | null): string {
  if (operation && ACTION_BY_OPERATION[operation]) return ACTION_BY_OPERATION[operation];
  const normalized = (kind || "").toUpperCase();
  if (normalized === "WEB") return "Recherche";
  if (normalized === "D4" || normalized === "DOCUMENT" || normalized === "HISTORY" || normalized === "DECISION") {
    return "Consultation";
  }
  if (normalized === "GIT") return "Lecture";
  return "Opération";
}

function inaccessibleCoverage(coverage: string): boolean {
  return coverage === "DENIED" || coverage === "FAILED";
}

function fitObject(value: string): string {
  const clean = value.replace(/\s+/g, " ").trim();
  if (clean.length <= 90) return clean;
  return `${clean.slice(0, 87).trimEnd()}…`;
}

function bilanSectionLabel(ref: string): string | null {
  const match = /^bilan:[^:]+:(synthesis|analysis|gaps|impact|recommendation|complements|rectifications)$/.exec(ref);
  if (!match) return ref.startsWith("bilan:") ? "index" : null;
  const labels: Record<string, string> = {
    synthesis: "synthèse",
    analysis: "analyse",
    gaps: "écarts",
    impact: "impact",
    recommendation: "recommandation",
    complements: "compléments",
    rectifications: "rectifications",
  };
  return labels[match[1]!] ?? match[1]!;
}

function sourceDetailTitle(fact: SourceFact): string {
  const body = fact.path || fact.name || "Source";
  const kind =
    fact.kind === "GIT" ? "Git" : fact.kind === "WEB" ? "Web" : fact.kind === "D4" ? "Document" : null;
  const section = fact.kind === "REPORT" ? bilanSectionLabel(fact.ref || "") : null;
  const titled = kind ? `${kind} — ${body}` : body;
  return section && fact.name ? `${fact.name} — ${section}` : titled;
}

function ambiguousSourceNames(facts: SourceFact[]): Set<string> {
  const pathsByName = new Map<string, Set<string>>();
  for (const fact of facts) {
    if (!fact.name || !fact.path || fact.path === fact.name) continue;
    const paths = pathsByName.get(fact.name) ?? new Set<string>();
    paths.add(fact.path);
    pathsByName.set(fact.name, paths);
  }
  return new Set(
    [...pathsByName.entries()].filter(([, paths]) => paths.size > 1).map(([name]) => name),
  );
}

function collapsedSourceTitle(
  operation: string | null,
  facts: SourceFact[],
  ambiguous: Set<string>,
): string | null {
  if (facts.length === 0) return null;
  const verb = actionVerb(operation, facts.find((fact) => fact.kind)?.kind ?? null);
  const named = facts
    .map((fact) => {
      const text =
        fact.name && ambiguous.has(fact.name) && fact.path && fact.path !== fact.name ? fact.path : fact.name;
      return text ? { text, blocked: inaccessibleCoverage(fact.coverage) } : null;
    })
    .filter((item): item is { text: string; blocked: boolean } => Boolean(item));
  if (named.length === 0) return null;
  const open = named.filter((item) => !item.blocked);
  const blocked = named.filter((item) => item.blocked);
  if (open.length === 0) {
    return blocked.length === 1
      ? `${verb} inaccessible — ${fitObject(blocked[0]!.text)}`
      : `${verb} inaccessible — ${blocked.length} sources`;
  }
  if (blocked.length === 0 && open.length === 1) {
    const only = fitObject(open[0]!.text);
    if (operation === "read_recorded_realization" && /^(rapport SDK|Review Handoff) — /.test(only)) {
      return `Consultation du ${only}`;
    }
    if (operation === "list_project_realizations") return `Identification de la réalisation — ${only}`;
    return `${verb} — ${only}`;
  }
  if (operation === "read_realization_bilan" && blocked.length === 0) {
    const names = [...new Set(open.map((item) => item.text))];
    if (names.length === 1) return `${verb} — ${fitObject(names[0]!)}`;
  }
  if (blocked.length === 0 && open.length === 2) {
    return `${verb} — ${fitObject(open[0]!.text)}, ${fitObject(open[1]!.text)}`;
  }
  if (blocked.length === 0) return `${verb} — ${fitObject(open[0]!.text)} et ${open.length - 1} autres`;
  return `${verb} — ${fitObject(open[0]!.text)} ; ${blocked.length} inaccessible${blocked.length > 1 ? "s" : ""}`;
}

function toolLessPresentation(objective: string, attested: string | null): { title: string; description: string } {
  const full = objective.replace(/\s+/g, " ").trim();
  const short = attested && attested !== full && !isGenericOrientationSummary(attested) ? attested : null;
  const title = short || (full.length <= 80 ? full : "Travail cognitif");
  const note = "Travail cognitif sans consultation d'outil";
  return {
    title,
    description: title === full ? note : `${full} — ${note}`,
  };
}

/** Collective knowledge step title from effect details — order-independent. */
export function knowledgeCapitalisationCollectiveTitle(
  details: Array<{ kind?: string; title?: string | null }>,
): string {
  const titles = new Set<string>();
  for (const detail of details) {
    if (detail.kind !== "EFFECT") continue;
    const label = detail.title?.trim() ?? "";
    const sep = label.lastIndexOf(" — ");
    if (sep < 0) continue;
    const subject = label.slice(sep + 3).trim();
    if (subject.length >= 3) titles.add(subject.slice(0, 120));
  }
  if (titles.size === 0) return "Capitalisation";
  if (titles.size === 1) return `Capitalisation — ${[...titles][0]}`;
  return "Capitalisation";
}

/**
 * One presentation for the banner, the chronology and the technical footer.
 * The same sentence is not selected again as title, description and step.
 */
export function projectActivityPresentation(input: {
  active: boolean;
  startedAt?: string | null;
  events: Array<ActivityLabelInput & { sequence: number; status?: string | null; summary?: string | null; createdAt?: string | null }>;
}): ActivityPresentation {
  const started = input.startedAt ? Date.parse(input.startedAt) : Number.NaN;
  const events = [...input.events].sort((a, b) => a.sequence - b.sequence);
  const steps: ActivityPresentationStep[] = [];
  const byOperation = new Map<string, ActivityPresentationStep>();
  const factsByStep = new Map<string, SourceFact[]>();
  const actionByStep = new Map<string, string>();
  let orientation: string | null = null;
  let orientationTitle: string | null = null;
  const missionState = new Map<string, string>();

  for (const event of events) {
    const phase = (event.phase || "").toLowerCase();
    if (phase.startsWith("allocation.")) continue;
    const provisional = event.detail?.provisional === true;
    const objective = detailString(event.detail, "objective");
    if (phase.startsWith("nora.objective")) {
      if (!provisional && objective && !isGenericOrientationSummary(objective)) {
        orientation = objective;
        const attested =
          detailString(event.detail, "activityTitle") || detailString(event.detail, "metierTitle");
        if (attested && !isGenericOrientationSummary(attested)) orientationTitle = attested;
      }
      continue;
    }
    if (phase.startsWith("nora.mission")) {
      const missionId = detailString(event.detail, "missionId") || `mission:${event.sequence}`;
      missionState.set(missionId, (event.status || "").toUpperCase());
    }
    if (phase === "nora.context.prepare" || phase === "nora.attachment.qualify") {
      const title =
        detailString(event.detail, "activityTitle") ||
        (event.summary || "").trim() ||
        phaseFallback(phase) ||
        "Préparation du contexte du projet";
      const key = phase;
      const existing = steps.find((step) => step.key === key);
      const nextState = stepState(event.status);
      if (existing) {
        existing.state = nextState;
        existing.title = title;
        existing.cognitiveTitle = title;
        existing.cognitivePurpose = title;
      } else {
        steps.push({
          key,
          offsetMs: offsetFrom(started, detailString(event.detail, "occurredAt") || event.createdAt),
          state: nextState,
          title,
          description: null,
          cognitiveTitle: title,
          cognitivePurpose: title,
          details: [],
        });
      }
      continue;
    }
    if (
      phase === "d4.capitalisation" ||
      phase.startsWith("nora.effect.knowledge") ||
      phase.startsWith("nora.effect.pilotage") ||
      phase.startsWith("nora.effect.document")
    ) {
      const family = phase.startsWith("nora.effect.pilotage")
        ? "pilotage"
        : phase.startsWith("nora.effect.document")
          ? "document"
          : "knowledge";
      const stepKey = `owner-effect:${family}`;
      const summary = (event.summary || "").trim();
      const generic = /capitalisation(?: d4)? exécutée/i.test(summary);
      const ownerRef = detailString(event.detail, "ownerRef");
      const subjectTitle = detailString(event.detail, "subjectTitle");
      const identity = ownerRef || `${phase}:${event.sequence}`;
      const effectLabel =
        family === "knowledge"
          ? phase === "d4.capitalisation"
            ? "Capitalisation"
            : subjectTitle
              ? `Capitalisation — ${subjectTitle.slice(0, 120)}`
              : "Capitalisation"
          : family === "pilotage"
            ? "Pilotage"
            : "Document";
      let step = steps.find((item) => item.key === stepKey);
      if (!step) {
        step = {
          key: stepKey,
          offsetMs: offsetFrom(started, detailString(event.detail, "occurredAt") || event.createdAt),
          state: stepState(event.status),
          title: family === "knowledge" ? "Capitalisation" : effectLabel,
          description: null,
          cognitiveTitle: null,
          cognitivePurpose: null,
          details: [],
        };
        steps.push(step);
      }
      const coverage = effectCoverage(event.status);
      const detailKey = `${stepKey}:${identity}`;
      const existing = step.details.find((detail) => detail.key === detailKey);
      const proposalKind = (detailString(event.detail, "proposalKind") || "").toUpperCase();
      const knowledgeKindLabel =
        proposalKind === "SUBJECT"
          ? "Sujet"
          : proposalKind === "OPEN_POINT"
            ? "Point ouvert"
            : proposalKind === "ACQUIS"
              ? "Acquis"
              : proposalKind === "DECISION"
                ? "Décision"
                : /mise à jour du sujet/i.test(summary)
                  ? "Sujet"
                  : /question ouverte/i.test(summary)
                    ? "Point ouvert"
                    : /connaissance capitalisée|acquis enregistré/i.test(summary)
                      ? "Acquis"
                      : "Capitalisation";
      const detailTitle =
        family === "knowledge" && subjectTitle
          ? `${knowledgeKindLabel} — ${subjectTitle.slice(0, 120)}`
          : summary && !generic
            ? summary.slice(0, 180)
            : null;
      if (existing) {
        existing.coverage = coverage;
        if (detailTitle) existing.title = detailTitle;
      } else if (detailTitle) {
        step.details.push({
          key: detailKey,
          title: detailTitle,
          coverage,
          kind: "EFFECT",
        });
      }
      if (family === "knowledge") {
        step.title = knowledgeCapitalisationCollectiveTitle(step.details);
      }
      if (family === "knowledge" && subjectTitle && !step.description) {
        const failureVisible = summary && !generic && !/enregistrée dans le Journal/i.test(summary);
        if (failureVisible) step.description = summary.slice(0, 180);
      } else if (!step.description && summary && !generic) {
        step.description = summary.slice(0, 180);
      }
      const status = (event.status || "").toUpperCase();
      if (status === "FAILED" || status === "UNKNOWN" || status === "LIMITED" || status === "REJECTED") {
        step.state = stepState(status === "REJECTED" ? "FAILED" : event.status);
      }
      continue;
    }
    if (phase === "nora.operation.settled") {
      const operationId = detailString(event.detail, "operationId");
      const step = operationId ? byOperation.get(operationId) : undefined;
      if (step) step.state = stepState(event.status);
      continue;
    }
    if (phase === "nora.operation.engaged" || phase.startsWith("nora.mission") || phase.includes("contract.prepare") || phase.startsWith("nora.source.")) {
      const operationId = detailString(event.detail, "operationId");
      const purpose = detailString(event.detail, "activityPurpose");
      const shortTitle = detailString(event.detail, "activityTitle");
      const operationTitle = operationStepTitle(event);
      const tool = detailString(event.detail, "operation");
      if (operationId && byOperation.has(operationId) && phase.startsWith("nora.source.")) {
        const step = byOperation.get(operationId)!;
        const fact = sourceFactFrom(event);
        const facts = factsByStep.get(step.key) ?? [];
        facts.push(fact);
        factsByStep.set(step.key, facts);
        if (tool && !actionByStep.has(step.key)) actionByStep.set(step.key, tool);
        step.details.push({
          key: `${operationId}:${event.sequence}`,
          title: sourceDetailTitle(fact),
          coverage: fact.coverage,
          kind: "SOURCE",
        });
        continue;
      }
      const description = purpose && purpose !== operationTitle && purpose !== shortTitle ? purpose : null;
      const stepKey = operationId || `${phase}:${event.sequence}`;
      const step: ActivityPresentationStep = {
        key: stepKey,
        offsetMs: offsetFrom(started, detailString(event.detail, "occurredAt") || event.createdAt),
        state: stepState(event.status),
        title: operationTitle,
        description,
        cognitiveTitle: shortTitle && shortTitle !== purpose ? shortTitle : null,
        cognitivePurpose: purpose,
        details: [],
      };
      if (tool) actionByStep.set(stepKey, tool);
      if (phase.startsWith("nora.source.")) {
        const fact = sourceFactFrom(event);
        factsByStep.set(stepKey, [fact]);
        step.details.push({
          key: `${stepKey}:${event.sequence}`,
          title: sourceDetailTitle(fact),
          coverage: fact.coverage,
          kind: "SOURCE",
        });
      }
      steps.push(step);
      if (operationId) byOperation.set(operationId, step);
    }
  }

  for (const step of steps) {
    if (!step.key.startsWith("owner-effect:") || step.details.length > 0 || step.description) continue;
    step.description = "Effet propriétaire signalé — détail métier non fourni.";
  }

  const ambiguous = ambiguousSourceNames([...factsByStep.values()].flat());
  for (const step of steps) {
    const facts = factsByStep.get(step.key) ?? [];
    const contextual = collapsedSourceTitle(actionByStep.get(step.key) ?? null, facts, ambiguous);
    if (contextual) step.title = contextual;
  }

  const current = [...steps].reverse().find((step) => step.state === "current")
    ?? (!input.active ? [...steps].reverse().find((step) => step.cognitivePurpose || step.cognitiveTitle) : undefined);
  const latestOperation = [...steps].reverse().find((step) => !step.key.startsWith("mission"));
  const currentPurpose = current?.cognitivePurpose || null;
  const currentShort = current?.cognitiveTitle || null;
  let title = "Nora prépare sa réponse";
  let description: string | null = null;
  if (current) {
    if (orientation && orientation !== currentPurpose && orientation !== currentShort) {
      title = orientation;
      description = currentPurpose && currentPurpose !== orientation ? currentPurpose : null;
    } else if (currentShort) {
      title = currentShort;
      description = currentPurpose && currentPurpose !== currentShort ? currentPurpose : null;
    } else if (currentPurpose) {
      title = currentPurpose;
    }
  } else if (input.active && orientation) {
    title = orientation;
    const lastDone = [...steps].reverse().find((step) => step.state === "done");
    description = lastDone ? `Dernier résultat : ${lastDone.title}` : null;
  } else if (input.active && steps.length > 0) {
    title = "Nora poursuit son travail";
    const lastDone = [...steps].reverse().find((step) => step.state === "done");
    description = lastDone ? `Dernier résultat : ${lastDone.title}` : null;
  } else if (!input.active && orientation) {
    title = orientation;
    description = currentPurpose && currentPurpose !== orientation ? currentPurpose : null;
  }

  if (steps.length === 0 && orientation) {
    const presented = toolLessPresentation(orientation, orientationTitle);
    steps.push({
      key: "cognitive-without-tools",
      offsetMs: null,
      state: input.active ? "current" : "done",
      title: presented.title,
      description: presented.description,
      cognitiveTitle: orientationTitle,
      cognitivePurpose: orientation,
      details: [],
    });
  }

  if (!input.active) {
    for (const step of steps) {
      if (step.state !== "current") continue;
      const folded = foldedSourceState(step.details.map((detail) => detail.coverage));
      step.state = step.details.length > 0 && folded !== "current" ? folded : "idle";
    }
  }

  const visible = steps.map((step) => ({
    ...step,
    description: input.active
      ? step.description && step.description !== title && step.description !== description
        ? step.description
        : null
      : step.description && step.description !== step.title
        ? step.description
        : null,
  }));

  const sources = buildActivitySources(events.map((event) => ({ ...event, nature: event.nature || "" })));
  const consulted = sources.filter((source) =>
    ["CONSULTED", "VERIFIED", "COMPLETE", "PARTIAL"].includes(source.coverage),
  ).length;
  const identified = sources.filter((source) => source.coverage === "DISCOVERED").length;
  const inaccessible = sources.filter((source) => source.coverage === "DENIED" || source.coverage === "FAILED").length;
  const missions = input.active
    ? [...missionState.values()].filter((status) => status === "RUNNING").length
    : 0;
  const factBits: string[] = [];
  if (consulted > 0) factBits.push(`${consulted} source${consulted > 1 ? "s" : ""} consultée${consulted > 1 ? "s" : ""}`);
  else if (identified > 0) factBits.push(`${identified} source${identified > 1 ? "s" : ""} identifiée${identified > 1 ? "s" : ""}`);
  if (inaccessible > 0) factBits.push(`${inaccessible} inaccessible${inaccessible > 1 ? "s" : ""}`);
  if (missions > 0) factBits.push(`${missions} mission${missions > 1 ? "s" : ""} en cours`);

  const allocation = latestCorrelatedAllocation(events);
  const allocationWorkId = detailString(allocation?.detail, "workId");
  const appliedFact = [...events]
    .reverse()
    .find((event) => {
      if ((event.phase || "").toLowerCase() !== "allocation.applied") return false;
      const workId = detailString(event.detail, "workId");
      if (allocationWorkId && workId && workId !== allocationWorkId) return false;
      if (allocation && event.sequence < allocation.sequence) return false;
      return true;
    });
  const proposedEffort = detailString(allocation?.detail, "proposedEffort");
  const complementary = complementaryAllocationsFromEvents(events);
  const resources = allocation
    ? {
        proposedModel: detailString(allocation.detail, "proposedModel"),
        admittedModel: detailString(allocation.detail, "admittedModel"),
        requestedModel: detailString(allocation.detail, "modelRequested"),
        appliedModel:
          detailString(appliedFact?.detail, "modelApplied") ||
          detailString(allocation.detail, "modelApplied"),
        effortLabel: EFFORT_LABEL[(detailString(allocation.detail, "admittedEffort") || "").toLowerCase()] || null,
        proposedEffortLabel: EFFORT_LABEL[(proposedEffort || "").toLowerCase()] || null,
        allocationFact: allocationFactFromAdmission(allocation.detail) ?? ALLOCATION_FACT.undocumented,
        ...(complementary.length > 0 ? { complementary } : {}),
      }
    : complementary.length > 0
      ? {
          proposedModel: null,
          admittedModel: null,
          requestedModel: null,
          appliedModel: null,
          effortLabel: null,
          proposedEffortLabel: null,
          allocationFact: ALLOCATION_FACT.undocumented,
          complementary,
        }
      : null;

  return {
    title,
    description,
    factSummary: factBits.length > 0 ? factBits.join(" · ") : null,
    steps: visible,
    resources,
  };
}

function foldedSourceState(coverages: string[]): ActivityPresentationStep["state"] {
  const values = coverages.map((coverage) => coverage.toUpperCase());
  if (values.some((value) => value === "FAILED" || value === "DENIED")) return "failed";
  if (values.some((value) => value === "LIMITED" || value === "PARTIAL" || value === "STALE")) return "limited";
  if (values.length > 0 && values.every((value) => value === "COMPLETED" || value === "CONSULTED" || value === "VERIFIED" || value === "COMPLETE")) {
    return "done";
  }
  return "current";
}

function offsetFrom(startedMs: number, createdAt?: string | null): number | null {
  if (!Number.isFinite(startedMs) || !createdAt) return null;
  const at = Date.parse(createdAt);
  if (!Number.isFinite(at) || at < startedMs) return null;
  return at - startedMs;
}

export function activityReadStillApplies(input: {
  epochAtStart: number;
  epochNow: number;
  scopeAtStart: string;
  scopeNow: string;
  turnExpected: string | null;
  turnReceived: string | null;
}): boolean {
  if (input.epochAtStart !== input.epochNow) return false;
  if (input.scopeAtStart !== input.scopeNow) return false;
  if (
    input.turnExpected &&
    input.turnReceived &&
    input.turnExpected !== input.turnReceived
  ) {
    return false;
  }
  return true;
}

export type NoraActivityBadge = "En cours" | "Terminé" | "Suspendu" | "Partiel" | "Échec" | "Limite";

/**
 * Badge of the whole turn. A completed step is not a completed turn.
 * The durable closure is the nora.objective event written from the turn result.
 */
export function projectNoraActivityBadge(input: {
  active: boolean;
  events: Array<{ phase?: string | null; nature?: string | null; status?: string | null }>;
  groups: Array<{ state: string }>;
}): NoraActivityBadge {
  const objective = [...input.events].reverse().find((event) => event.phase === "nora.objective");
  const anyCurrent = input.groups.some((group) => group.state === "current" || group.state === "pending");
  if (input.active) {
    if (objective?.status === "FAILED") return "Échec";
    if (objective?.status === "UNKNOWN") return "Limite";
    if (objective?.status === "LIMITED") return "Partiel";
    return "En cours";
  }
  if (objective) {
    if (objective.status === "FAILED") return "Échec";
    if (objective.status === "UNKNOWN") return "Limite";
    if (objective.status === "LIMITED" || objective.nature === "UNCERTAIN") return "Partiel";
    if (objective.nature === "COMPLETED" && objective.status === "COMPLETED") return "Terminé";
  }
  if (anyCurrent) return "Suspendu";
  return "Limite";
}

export type ActivityHistoryRead =
  | { kind: "ready"; events: unknown[]; turnStatus: string | null }
  | { kind: "empty"; turnStatus: string | null }
  | { kind: "invalid" };

/** Distinguish a real empty history from an unusable payload. */
export function interpretActivityHistoryPayload(body: unknown): ActivityHistoryRead {
  if (!body || typeof body !== "object" || Array.isArray(body)) return { kind: "invalid" };
  const record = body as { events?: unknown; turnStatus?: unknown };
  if (!Array.isArray(record.events)) return { kind: "invalid" };
  const turnStatus = typeof record.turnStatus === "string" ? record.turnStatus : null;
  if (record.events.length === 0) return { kind: "empty", turnStatus };
  return { kind: "ready", events: record.events, turnStatus };
}
