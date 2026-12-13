/**
 * Deterministic activity grammar for one Cursor realization.
 * Tool events are declarations. They are not independent proof.
 * Thinking text, raw output and secrets are not retained.
 */

export type ActivityCategory =
  | "source_consultation"
  | "project_exploration"
  | "file_creation"
  | "file_modification"
  | "command_execution"
  | "test_execution"
  | "git_operation"
  | "difficulty"
  | "state_change"
  | "unrecognized";

export type ActivityPhase = "started" | "completed" | "failed";

export type MappedActivity = {
  key: string;
  category: ActivityCategory;
  phase: ActivityPhase;
  label: string;
  icon: string;
  detail: string | null;
  kind: "activity" | "blockage";
  summary: string;
  /** Tool name from the SDK update. Absent when the update did not name one. */
  toolType?: string;
  /** Studio clock at native reception. Absent on a conversation snapshot. */
  receivedAt?: string;
};

type ToolShape = {
  type?: string;
  args?: Record<string, unknown> | null;
  result?: { status?: string; error?: { message?: string } | null } | null;
};

export type InteractionLike = {
  type?: string;
  callId?: string;
  toolCall?: ToolShape | null;
  status?: string;
  name?: string;
};

const ICONS: Record<ActivityCategory, string> = {
  source_consultation: "file-search",
  project_exploration: "search",
  file_creation: "file-plus",
  file_modification: "file-code",
  command_execution: "terminal",
  test_execution: "flask",
  git_operation: "git-branch",
  difficulty: "alert",
  state_change: "activity",
  unrecognized: "circle",
};

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function clip(value: string, max = 140): string {
  const clean = value.replace(/\s+/g, " ").trim();
  return clean.length <= max ? clean : `${clean.slice(0, max - 1)}…`;
}

const GIT_VERBS = new Set([
  "status",
  "diff",
  "log",
  "show",
  "add",
  "commit",
  "push",
  "pull",
  "fetch",
  "checkout",
  "switch",
  "branch",
  "rev-parse",
  "stash",
  "tag",
]);

/** Classifies a command without retaining its text. */
export function commandClass(command: string): "git" | "test" | "command" {
  const trimmed = command.trim();
  if (/^(?:\/usr\/bin\/)?git\s+[a-z]/i.test(trimmed)) return "git";
  if (
    /\b(vitest|jest|pytest|phpunit)\b/i.test(trimmed) ||
    /\b(npm|pnpm|yarn|bun)\s+(?:run\s+)?test\b/i.test(trimmed) ||
    /\b(cargo|go)\s+test\b/i.test(trimmed)
  ) {
    return "test";
  }
  return "command";
}

function gitVerb(command: string): string | null {
  const match = /^(?:\/usr\/bin\/)?git\s+([a-z][\w-]*)/i.exec(command.trim());
  const verb = match?.[1]?.toLowerCase() ?? "";
  return GIT_VERBS.has(verb) ? verb : null;
}

function toolFailed(tool: ToolShape | null | undefined): boolean {
  return tool?.result?.status === "error";
}

function shellActivity(command: string, phase: ActivityPhase, failed: boolean): Omit<MappedActivity, "key"> {
  const kind = commandClass(command);
  if (kind === "git") {
    const verb = gitVerb(command);
    const remote = verb === "push" || verb === "fetch" || verb === "pull";
    return {
      category: "git_operation",
      phase: failed ? "failed" : phase,
      label: "Opération Git",
      icon: ICONS.git_operation,
      detail: remote
        ? "Publication déclarée. Elle n'est pas prouvée par cet appel."
        : verb
          ? `Action ${verb}.`
          : null,
      kind: failed ? "blockage" : "activity",
      summary: "Opération Git",
    };
  }
  if (kind === "test") {
    return {
      category: "test_execution",
      phase: failed ? "failed" : phase,
      label: "Exécution des tests",
      icon: ICONS.test_execution,
      detail: "Le succès des tests n'est pas établi.",
      kind: failed ? "blockage" : "activity",
      summary: "Exécution des tests",
    };
  }
  return {
    category: "command_execution",
    phase: failed ? "failed" : phase,
    label: "Exécution d'une commande",
    icon: ICONS.command_execution,
    detail: null,
    kind: failed ? "blockage" : "activity",
    summary: "Exécution d'une commande",
  };
}

function fromTool(tool: ToolShape, phase: ActivityPhase, callId: string, ordinal: number): MappedActivity | null {
  const type = text(tool.type) || "unknown";
  const failed = phase === "completed" && toolFailed(tool);
  const actualPhase: ActivityPhase = failed ? "failed" : phase;
  const args = tool.args ?? {};
  let body: Omit<MappedActivity, "key">;
  if (type === "read" || type === "grep" || type === "glob" || type === "semSearch") {
    body = {
      category: "source_consultation",
      phase: actualPhase,
      label: "Consultation des sources",
      icon: ICONS.source_consultation,
      detail: null,
      kind: failed ? "blockage" : "activity",
      summary: "Consultation des sources",
    };
  } else if (type === "ls") {
    body = {
      category: "project_exploration",
      phase: actualPhase,
      label: "Exploration du projet",
      icon: ICONS.project_exploration,
      detail: null,
      kind: failed ? "blockage" : "activity",
      summary: "Exploration du projet",
    };
  } else if (type === "write") {
    body = {
      category: "file_creation",
      phase: actualPhase,
      label: "Création de fichier",
      icon: ICONS.file_creation,
      detail: null,
      kind: failed ? "blockage" : "activity",
      summary: "Création de fichier",
    };
  } else if (type === "edit" || type === "delete") {
    body = {
      category: "file_modification",
      phase: actualPhase,
      label: type === "delete" ? "Suppression de fichier" : "Modification de fichier",
      icon: ICONS.file_modification,
      detail: null,
      kind: failed ? "blockage" : "activity",
      summary: type === "delete" ? "Suppression de fichier" : "Modification de fichier",
    };
  } else if (type === "shell") {
    body = shellActivity(text(args.command), actualPhase, failed);
  } else {
    body = {
      category: "unrecognized",
      phase: actualPhase,
      label: "Événement non reconnu",
      icon: ICONS.unrecognized,
      detail: clip(type, 40),
      kind: failed ? "blockage" : "activity",
      summary: "Événement non reconnu",
    };
  }
  if (failed) {
    body = {
      ...body,
      category: "difficulty",
      icon: ICONS.difficulty,
      label: "Difficulté rencontrée",
      summary: "Difficulté rencontrée",
      detail: null,
      kind: "blockage",
    };
  }
  void args;
  return {
    ...body,
    toolType: type,
    key: callId ? `sdk:${callId}:${actualPhase}` : `sdk:replay:${type}:${actualPhase}:${ordinal}`,
  };
}

/**
 * SDK 1.4.2 conversation steps carry no call id, so a snapshot cannot be
 * paired with a native `sdk:<callId>:<phase>` key. Replay rows are kept only
 * when no unmatched native event of the same tool type and phase remains.
 * Same label alone never merges two native events. Unmatched snapshot steps
 * stay, marked as reconstructed.
 */
export function complementReplayActivities(
  native: Array<{ toolType?: string | null; phase?: string | null }>,
  replay: MappedActivity[],
): MappedActivity[] {
  const pool = native
    .filter((item) => item.toolType && item.phase)
    .map((item) => `${item.toolType}:${item.phase}`);
  const used = new Set<number>();
  const extra: MappedActivity[] = [];
  for (const item of replay) {
    const token = `${item.toolType ?? ""}:${item.phase}`;
    const index = pool.findIndex((candidate, position) => candidate === token && !used.has(position));
    if (index >= 0) {
      used.add(index);
      continue;
    }
    extra.push({
      ...item,
      detail:
        item.detail ??
        "Reconstitué depuis l'instantané de conversation. Le SDK n'expose pas d'identifiant d'appel dans cet instantané.",
    });
  }
  return extra;
}

/** Maps one native interaction update. Text, thinking and token deltas are dropped. */
export function mapInteractionUpdate(update: InteractionLike | null | undefined): MappedActivity | null {
  const type = text(update?.type);
  if (type !== "tool-call-started" && type !== "tool-call-completed") return null;
  const tool = update?.toolCall;
  if (!tool?.type) return null;
  const phase: ActivityPhase = type === "tool-call-started" ? "started" : "completed";
  return fromTool(tool, phase, text(update?.callId), 0);
}

type ConversationTurnLike = {
  type?: string;
  turn?: {
    steps?: Array<{ type?: string; message?: ToolShape }>;
  };
};

/** Recovery snapshot. A missing call id does not invent one. */
export function mapConversationTurns(turns: ConversationTurnLike[] | null | undefined): MappedActivity[] {
  const mapped: MappedActivity[] = [];
  let ordinal = 0;
  for (const turn of turns ?? []) {
    if (turn?.type !== "agentConversationTurn") continue;
    for (const step of turn.turn?.steps ?? []) {
      ordinal += 1;
      if (step?.type !== "toolCall" || !step.message?.type) continue;
      const activity = fromTool(step.message, "completed", "", ordinal);
      if (activity) mapped.push(activity);
    }
  }
  return mapped;
}

/** Same call and phase only. Two similar activities with different identities both stay. */
export function dedupeActivities(items: MappedActivity[]): MappedActivity[] {
  const seen = new Set<string>();
  const out: MappedActivity[] = [];
  for (const item of items) {
    if (seen.has(item.key)) continue;
    seen.add(item.key);
    out.push(item);
  }
  return out;
}

function restitutionKnown(value: string | null | undefined): boolean {
  const normalized = (value ?? "").trim().toLowerCase();
  return (
    normalized === "received" ||
    normalized === "reçu" ||
    normalized === "accessible" ||
    normalized === "publié" ||
    normalized === "publication_observed" ||
    normalized === "publication distante observée" ||
    normalized === "format_incomplete"
  );
}

function publicationEstablished(value: string | null | undefined): boolean {
  const normalized = (value ?? "").trim().toLowerCase();
  return normalized === "publication_observed" || normalized === "publication distante observée" || normalized === "publié";
}

export function cockpitSynthesis(input: {
  terminalStatus?: string | null;
  stopRequestedAt?: string | null;
  stopObservedAt?: string | null;
  observationState?: string | null;
  observations?: Array<{ kind?: string | null; summary?: string | null; phase?: string | null }> | null;
  sdkAvailability?: string | null;
  handoffAvailability?: string | null;
  productionsAvailability?: string | null;
  handoffExpectation?: "expected" | "not_planned" | "unknown" | null;
  productionsExpectation?: "expected" | "not_planned" | "unknown" | null;
}): string[] {
  if (input.stopRequestedAt && !input.stopObservedAt && input.terminalStatus !== "finished" && input.terminalStatus !== "cancelled") {
    return ["L'arrêt est demandé. Sa confirmation n'est pas établie. Les effets déjà produits restent."];
  }
  if (input.stopObservedAt && input.terminalStatus === "cancelled") {
    return ["L'arrêt est confirmé. Les effets déjà produits restent. Ce n'est pas un rollback."];
  }
  if (input.terminalStatus === "error") {
    return ["La réalisation s'est arrêtée sur une erreur. Les effets partiels restent et rien n'est relancé."];
  }
  if (input.terminalStatus === "unknown") {
    return ["L'état de la réalisation n'est pas établi. Aucun nouvel envoi n'est lancé."];
  }
  const last = [...(input.observations ?? [])].reverse().find((item) => item.kind === "activity" || item.kind === "blockage");
  if (last?.kind === "blockage" && input.terminalStatus !== "finished") {
    return ["Une difficulté est enregistrée. La réalisation n'est pas terminée."];
  }
  const sdk = restitutionKnown(input.sdkAvailability);
  const handoff = restitutionKnown(input.handoffAvailability);
  const published = publicationEstablished(input.productionsAvailability);
  const handoffPlan = input.handoffExpectation ?? "expected";
  const productionsPlan = input.productionsExpectation ?? "expected";
  const anyReturn = sdk || handoff || restitutionKnown(input.productionsAvailability);
  if (
    input.terminalStatus === "finished" &&
    sdk &&
    handoffPlan === "not_planned" &&
    productionsPlan === "not_planned"
  ) {
    return [
      "La réalisation est terminée. Le rapport Cursor est disponible. Les pièces Git n'étaient pas attendues.",
      "Qualification des résultats à poursuivre.",
    ];
  }
  if (input.terminalStatus === "finished" && sdk && handoff && published && handoffPlan === "expected" && productionsPlan === "expected") {
    return [
      "La réalisation est terminée. Le rapport, le Review Handoff et les productions attendus sont disponibles.",
      "Qualification des résultats à poursuivre.",
    ];
  }
  if (input.terminalStatus === "finished" && anyReturn) {
    return ["La réalisation est terminée. Le retour technique reflète les pièces réellement reçues."];
  }
  if (input.terminalStatus === "finished") {
    return ["La réalisation est terminée. Les restitutions techniques ne sont pas encore établies."];
  }
  if (input.observationState === "unavailable") {
    return ["L'activité est momentanément indisponible. Aucun nouvel envoi n'est lancé."];
  }
  if (last?.summary) return [`La réalisation est en cours. ${last.summary}`];
  if (input.terminalStatus == null) return ["La réalisation est en cours. Aucune activité d'outil n'est encore enregistrée."];
  return ["Les faits enregistrés suffisent pour cette lecture."];
}

export function operationalRealizationFacts(
  live: {
    terminalStatus?: string | null;
    stopRequestedAt?: string | null;
    stopObservedAt?: string | null;
    runId?: string | null;
    observations?: Array<{ kind?: string | null; summary?: string | null }> | null;
    tripleRestitution?: {
      sdk?: { availability?: string | null } | null;
      handoff?: { availability?: string | null } | null;
      productions?: { availability?: string | null } | null;
    } | null;
    appliedModelId?: string | null;
  },
  context?: { requestedModelId?: string | null },
): string[] {
  const facts: string[] = [];
  if (live.stopRequestedAt && !live.stopObservedAt && live.terminalStatus !== "finished") {
    facts.push("Interruption demandée. Sa confirmation n'est pas établie. Les effets déjà produits restent.");
  } else if (live.stopObservedAt && live.terminalStatus === "cancelled") {
    facts.push("Interruption confirmée. Ce n'est pas un rollback.");
  } else if (live.terminalStatus === "finished") {
    facts.push("Fin du run observée. Elle ne qualifie pas la conformité métier.");
  } else if (live.terminalStatus === "error") {
    facts.push("Échec terminal observé. Les effets partiels restent.");
  } else if (live.terminalStatus === "unknown") {
    facts.push("État fournisseur non établi. Aucun nouvel envoi n'en découle.");
  } else if (live.runId) {
    facts.push("Prise en charge observée.");
  } else {
    facts.push("Aucune prise en charge n'est encore observée.");
  }
  const noticed = (live.observations ?? []).filter(
    (item) => item.kind === "activity" || item.kind === "blockage",
  );
  const last = noticed.at(-1);
  if (last?.summary) {
    facts.push(
      last.kind === "blockage"
        ? `Difficulté observée : ${last.summary}`
        : `Dernière activité observée : ${last.summary}`,
    );
  } else if (live.runId && live.terminalStatus !== "finished") {
    facts.push("Aucune activité d'outil n'est encore enregistrée.");
  }
  const triple = live.tripleRestitution;
  if (triple) {
    const phrase = (value: string | null | undefined) => {
      if (!value || value === "expected" || value === "not_received" || value === "not_observed") return "non reçu";
      if (value === "received" || value === "accessible" || value === "publication_observed") return "reçu";
      if (value === "format_incomplete" || value === "publication_declared") return "partiel";
      if (value === "inaccessible" || value === "rejected") return "inaccessible";
      return "non établi";
    };
    const report = phrase(triple.sdk?.availability);
    const handoff = phrase(triple.handoff?.availability);
    const productions = phrase(triple.productions?.availability);
    const productionsLabel = productions === "non reçu" ? "non reçues" : productions === "reçu" ? "reçues" : productions;
    facts.push(`Restitutions techniques : rapport ${report}, handoff ${handoff}, productions ${productionsLabel}.`);
  }
  const requested = context?.requestedModelId?.trim() || "";
  const applied = live.appliedModelId?.trim() || "";
  if (requested && applied) {
    facts.push(
      requested === applied
        ? `Modèle demandé et observé : ${applied}.`
        : `Modèle demandé : ${requested}. Modèle observé : ${applied}.`,
    );
  } else if (requested) {
    facts.push(`Modèle demandé : ${requested}. Modèle servi non établi.`);
  } else if (applied) {
    facts.push(`Modèle observé : ${applied}. Le modèle demandé n'est pas repris ici.`);
  } else {
    facts.push("Modèle servi non établi.");
  }
  return facts.slice(0, 8);
}
