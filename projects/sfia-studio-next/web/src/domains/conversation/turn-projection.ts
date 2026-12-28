/**
 * Ensemble 05 / M1 — structured D3 turn projection for Nora replies.
 * Stored additively in conversation_turn_commands.result_json (no migration).
 * Never parse markdown to decide mutations; choices are typed here only.
 * Clarifications ≠ continue choices (P1-A corrective).
 * T02 — optional visualComposition is additive; omission = text-only legacy.
 */

import {
  parseVisualComposition,
  type VisualComposition,
} from "./visual-composition";

export const TURN_PROJECTION_SCHEMA = "e05-turn-projection-v1" as const;

/** System text. Never stored as Nora's reply. */
export function interruptionActivityNotice(
  notes: string | null | undefined,
  hasAuthenticText: boolean,
): string {
  if (hasAuthenticText) {
    return "La réponse de Nora est incomplète. Le texte affiché est le sien. Vous pouvez reprendre votre échange.";
  }
  const n = notes ?? "";
  if (/ATTACHMENT_CLARIFY/.test(n)) {
    return "Plusieurs travaux restent ouverts. Le choix se fait parmi les propositions affichées. Nora n'a pas rédigé cette indication.";
  }
  if (/TECHNICAL_SEGMENT_BOUNDARY/.test(n)) {
    return "La qualification structurée n'a pas pu être achevée pour ce segment. La suite de la conduite s'est interrompue côté Studio ; reprenez ou choisissez une autre poursuite si proposée.";
  }
  if (/QUALIFICATION_REPLY_EMPTY|REPLY_EMPTY/.test(n)) {
    return "Nora n'a produit aucune restitution exploitable pour ce tour. Aucune réponse n'a été écrite à sa place.";
  }
  if (/QUALIFICATION_REPLY_WHITESPACE_ONLY|REPLY_WHITESPACE_ONLY/.test(n)) {
    return "La restitution structurée était vide. Aucune réponse n'a été écrite à la place de Nora.";
  }
  if (/zod_path:|validation_hint:/.test(n) || /PROVIDER_SCHEMA_OR_OUTPUT/.test(n)) {
    return "La sortie structurée n'a pas pu être validée pour ce tour. Aucune réponse n'a été écrite à la place de Nora.";
  }
  if (/QUALIFICATION_/.test(n)) {
    return "La sortie structurée n'a pas pu être utilisée. Aucune réponse n'a été écrite à la place de Nora.";
  }
  if (/restitution_reserve|ProviderEmissionRefused|RESTITUTION_RESERVE/.test(n)) {
    return "La limite de restitution de ce travail est atteinte. Aucune nouvelle génération n'a été lancée sur la même enveloppe ; vous pouvez reprendre avec une poursuite explicite.";
  }
  if (/max_turns|SEGMENT_MAX_TURNS/.test(n)) {
    return "Nora a atteint le plafond de tours de sa conduite. Vous pouvez reprendre votre échange.";
  }
  if (/COGNITIVE_RESOURCES_UNREADABLE/.test(n)) {
    return "Les ressources du travail n'ont pas pu être relues. Aucune nouvelle génération n'a été lancée.";
  }
  if (/GLOBAL_TOKEN|GLOBAL_SEGMENT|RESTITUTION_RESERVE|CAMPAIGN_ENVELOPE|RESOURCE_CONTINUITY/.test(n)) {
    return "La limite de ressources de ce travail est atteinte. Vous pouvez reprendre votre échange.";
  }
  if (/timeout|ETIMEDOUT|abort/i.test(n)) {
    return "Le délai de génération est dépassé. Vous pouvez reprendre votre échange.";
  }
  if (/ACCESS_DENIED|DENIED/.test(n)) {
    return "Une source demandée n'est pas accessible. Vous pouvez reprendre votre échange.";
  }
  if (/PROVIDER_|transport/i.test(n)) {
    return "Le service de Nora n'a pas fourni de réponse utilisable. Vous pouvez reprendre votre échange.";
  }
  return "La réponse de Nora a été interrompue. Vous pouvez reprendre votre échange.";
}

export type TurnChoiceKind = "continue";

export type TurnChoice = {
  id: string;
  label: string;
  kind: TurnChoiceKind;
  /** Explicit pilot utterance transmitted on click (new D3 turn). */
  transmitText: string;
  /** Skips a new attachment probe and opens a distinct work. */
  forceNewCognitiveWork?: boolean;
  /** Skips a new attachment probe and resumes this work after a scope check. */
  cognitiveWorkId?: string;
};

export type TurnReference = {
  kind: "document" | "git" | "external" | "contract" | "bilan";
  label: string;
  resourceId?: string;
  revisionId?: string;
  repositoryId?: string;
  path?: string;
  ref?: string;
  commit?: string;
  href?: string;
  available?: boolean;
  /** 1-based PDF page when citing an authorized PDF source. */
  page?: number;
  /** Contract identity (when kind=contract). */
  fingerprint?: string;
};

export type TurnActivitySummary = {
  /** Honest summary of observable facts after terminal commit — never invented mid-flight. */
  kind: "wait" | "sources_consulted" | "interrupted" | "failed" | "uncertain";
  label: string;
  detail?: string;
};

export type TurnProjection = {
  schemaVersion: typeof TURN_PROJECTION_SCHEMA;
  messageId: string | null;
  turnCommandId?: string | null;
  finalized: boolean;
  status: string;
  choices: TurnChoice[];
  references: TurnReference[];
  activity?: TurnActivitySummary | null;
  /**
   * Optional validated visual composition (T02).
   * Absent on historical turns — SafeMarkdown-only remains valid.
   */
  visualComposition?: VisualComposition | null;
  /**
   * Server-owned offer to recover a technical attachment failure.
   * It does not mean the turn itself was finalized.
   */
  attachmentRecovery?: boolean;
  /**
   * Nora did not produce a restitution that accounts for this turn's operations.
   * The conversational body, if any, is her earlier text. Not a second reply.
   */
  restitutionPending?: boolean;
  /** Owner facts shown when cognitive continuation did not complete. */
  applicativeFacts?: string | null;
  /**
   * Owner result of a bilan effect, shown with the terminal reply.
   * Absent until that reply exists. Not a rewrite of Nora's prose.
   */
  bilanEffect?: {
    label: string;
    attemptId: string;
    result: string;
  } | null;
  /** Owner result of a requested contract preparation. Not Nora's prose. */
  activityStartedAt?: string | null;
  activityClosedAt?: string | null;
  contractPreparation?: {
    recorded: boolean;
    contractId: string | null;
    version: number | null;
    status: string | null;
    reason: string | null;
    mandateNote?: string | null;
    title?: string | null;
  } | null;
};

export type MessageProjectionView = TurnProjection & {
  /** Actionable only for the latest finalized Nora turn with no later pilot turn. */
  actionable: boolean;
};

export type ContinueChoiceInput = {
  id: string;
  label: string;
  transmitText: string;
  forceNewCognitiveWork?: boolean;
  cognitiveWorkId?: string;
};

/**
 * Build projection from durable turn facts.
 * Continue choices come ONLY from typed continueChoices — never from clarifications[].
 */
export function buildTurnProjection(input: {
  messageId: string | null;
  turnCommandId?: string | null;
  status: string;
  finalized: boolean;
  /** Typed continuation offers — distinct from open questions (clarifications). */
  continueChoices?: ContinueChoiceInput[] | null;
  references?: TurnReference[] | null;
  toolCallsObserved?: number | null;
  d4CharsReturned?: number | null;
  documentSave?: { documentId?: string; revisionId?: string; status?: string } | null;
  /** Optional T02 visual composition — sanitized; invalid → omitted. */
  visualComposition?: unknown;
  /** Set only by the server for a technical attachment recovery. */
  attachmentRecovery?: boolean;
  restitutionPending?: boolean;
  applicativeFacts?: string | null;
}): TurnProjection {
  const choices: TurnChoice[] = [];
  const seen = new Set<string>();
  for (const raw of input.continueChoices ?? []) {
    const id = String(raw?.id ?? "").trim();
    const label = String(raw?.label ?? "").trim();
    const transmitText = String(raw?.transmitText ?? "").trim();
    if (!id || !label || !transmitText) continue;
    const actionKey =
      raw.forceNewCognitiveWork === true
        ? "force-new"
        : raw.cognitiveWorkId?.trim()
          ? `work:${raw.cognitiveWorkId.trim()}`
          : `text:${transmitText}`;
    if (seen.has(id) || seen.has(actionKey)) continue;
    seen.add(id);
    seen.add(actionKey);
    choices.push({
      id,
      label: label.length > 120 ? `${label.slice(0, 117)}…` : label,
      kind: "continue",
      transmitText,
      ...(raw.forceNewCognitiveWork === true ? { forceNewCognitiveWork: true } : {}),
      ...(raw.cognitiveWorkId?.trim()
        ? { cognitiveWorkId: raw.cognitiveWorkId.trim() }
        : {}),
    });
    if (choices.length >= 6) break;
  }

  const references: TurnReference[] = [...(input.references ?? [])];
  if (input.documentSave?.documentId) {
    const already = references.some(
      (r) => r.kind === "document" && r.resourceId === input.documentSave!.documentId,
    );
    if (!already) {
      references.push({
        kind: "document",
        label: "Document du projet",
        resourceId: input.documentSave.documentId,
        revisionId: input.documentSave.revisionId,
        available: input.documentSave.status !== "FAILED",
      });
    }
  }

  let activity: TurnActivitySummary | null = null;
  const status = (input.status ?? "").toUpperCase();
  if (status === "FAILED") {
    activity = { kind: "failed", label: "Réponse interrompue ou en échec" };
  } else if (status === "UNKNOWN") {
    activity = { kind: "uncertain", label: "État de la réponse encore incertain" };
  } else if ((input.toolCallsObserved ?? 0) > 0 || (input.d4CharsReturned ?? 0) > 0) {
    activity = {
      kind: "sources_consulted",
      label: "Sources consultées pour cette réponse",
      detail:
        (input.toolCallsObserved ?? 0) > 0
          ? `${input.toolCallsObserved} consultation(s) observée(s)`
          : undefined,
    };
  }

  const visualComposition = parseVisualComposition(input.visualComposition);

  return {
    schemaVersion: TURN_PROJECTION_SCHEMA,
    messageId: input.messageId,
    turnCommandId: input.turnCommandId ?? null,
    finalized: input.finalized,
    status: input.status,
    choices,
    references,
    activity,
    ...(visualComposition ? { visualComposition } : {}),
    ...(input.attachmentRecovery === true ? { attachmentRecovery: true } : {}),
    ...(input.restitutionPending === true ? { restitutionPending: true } : {}),
    ...(input.applicativeFacts?.trim() ? { applicativeFacts: input.applicativeFacts.trim() } : {}),
  };
}

function isContinueChoice(c: unknown): c is TurnChoice {
  if (!c || typeof c !== "object") return false;
  const o = c as Record<string, unknown>;
  return (
    typeof o.id === "string" &&
    typeof o.label === "string" &&
    o.kind === "continue" &&
    typeof o.transmitText === "string" &&
    o.transmitText.trim().length > 0
  );
}

export function parseTurnProjection(raw: unknown): TurnProjection | null {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Record<string, unknown>;
  if (o.schemaVersion !== TURN_PROJECTION_SCHEMA) return null;
  if (!Array.isArray(o.choices)) return null;
  const visualComposition = parseVisualComposition(o.visualComposition);
  return {
    schemaVersion: TURN_PROJECTION_SCHEMA,
    messageId: typeof o.messageId === "string" ? o.messageId : null,
    turnCommandId: typeof o.turnCommandId === "string" ? o.turnCommandId : null,
    finalized: Boolean(o.finalized),
    status: typeof o.status === "string" ? o.status : "UNKNOWN",
    choices: (o.choices as unknown[]).filter(isContinueChoice),
    references: Array.isArray(o.references) ? (o.references as TurnReference[]) : [],
    activity: (o.activity as TurnActivitySummary | null | undefined) ?? null,
    ...(visualComposition ? { visualComposition } : {}),
    ...(o.attachmentRecovery === true ? { attachmentRecovery: true } : {}),
    ...(o.restitutionPending === true ? { restitutionPending: true } : {}),
    ...(typeof o.applicativeFacts === "string" && o.applicativeFacts.trim()
      ? { applicativeFacts: o.applicativeFacts.trim() }
      : {}),
    ...(typeof o.activityStartedAt === "string" ? { activityStartedAt: o.activityStartedAt } : {}),
    ...(typeof o.activityClosedAt === "string" ? { activityClosedAt: o.activityClosedAt } : {}),
    ...parseContractPreparation(o.contractPreparation),
  };
}

function parseContractPreparation(raw: unknown): {
  contractPreparation?: TurnProjection["contractPreparation"];
} {
  if (!raw || typeof raw !== "object") return {};
  const value = raw as Record<string, unknown>;
  if (typeof value.recorded !== "boolean") return {};
  return {
    contractPreparation: {
      recorded: value.recorded,
      contractId: typeof value.contractId === "string" ? value.contractId : null,
      version: typeof value.version === "number" ? value.version : null,
      status: typeof value.status === "string" ? value.status : null,
      reason: typeof value.reason === "string" ? value.reason : null,
      mandateNote: typeof value.mandateNote === "string" ? value.mandateNote : null,
      title: typeof value.title === "string" ? value.title : null,
    },
  };
}

/** Studio-owned sentence for a durable bilan effect. It is not part of Nora's prose. */
export function bilanEffectLabel(result: string, operation?: string): string | null {
  if (result === "created") return "Bilan enregistré.";
  if (result === "already_recorded" && operation === "complement") return "Complément déjà enregistré.";
  if (result === "already_recorded" && operation === "rectify") return "Rectification déjà enregistrée.";
  if (result === "already_recorded") return "Bilan déjà enregistré.";
  if (result === "complemented") return "Complément enregistré.";
  if (result === "rectified") return "Bilan rectifié.";
  if (result === "conflict") return "Bilan non modifié.";
  if (result === "refused" || result === "not_written") return "Bilan non enregistré.";
  return null;
}

/** The durable bilan sentence, only when this turn recorded it as a projection. */
export function storedBilanEffect(resultJson: string | null | undefined): TurnProjection["bilanEffect"] {
  if (!resultJson) return null;
  try {
    const parsed = JSON.parse(resultJson) as {
      realizationBilan?: { notice?: unknown; label?: unknown; attemptId?: unknown; result?: unknown };
    };
    const bilan = parsed.realizationBilan;
    if (!bilan || bilan.notice !== "projection") return null;
    if (typeof bilan.label !== "string" || !bilan.label.trim()) return null;
    if (typeof bilan.attemptId !== "string" || !bilan.attemptId.trim()) return null;
    return {
      label: bilan.label.trim(),
      attemptId: bilan.attemptId,
      result: typeof bilan.result === "string" ? bilan.result : "",
    };
  } catch {
    return null;
  }
}

/** A continue choice that promises an inspectable contract. Kept only after a real write. */
export function choicesAfterContractResult<T extends { id: string; label: string }>(
  choices: T[] | null | undefined,
  recorded: boolean,
): T[] | null {
  if (!choices) return null;
  return choices.filter((choice) => {
    const examinesPreparedContract =
      choice.id === "examiner-contrat" ||
      choice.label.trim().toLowerCase() === "examiner le contrat préparé";
    return recorded || !examinesPreparedContract;
  });
}

export type PersistedContractProvenance = {
  id: string;
  version: number;
  title: string;
  sourceTurnCommandId: string | null;
  projectId: string;
  pilotId: string;
};

/**
 * Commit-time decision for one persisted contract row.
 * The row's source turn is the only production link. An UNCHANGED return keeps
 * the earlier turn: this projection does not gain a contract reference.
 * A different version is a different row and is never substituted here.
 */
export function applyPersistedContractProvenance<T extends TurnProjection>(
  projection: T,
  contract: PersistedContractProvenance | null,
  scope: { projectId: string; pilotId: string },
): T {
  if (!contract) return projection;
  if (contract.projectId !== scope.projectId || contract.pilotId !== scope.pilotId) {
    return projection;
  }
  const [next] = attachProducedContractReferences([projection], [contract]);
  return next ?? projection;
}

/**
 * Expose a contract the turn already produced.
 * Identity comes only from the persisted contract row and its source turn.
 * A later version of the same contract is a different row and stays on its own turn.
 */
export function attachProducedContractReferences<T extends TurnProjection>(
  projections: T[],
  contracts: Array<{
    id: string;
    version: number;
    title: string;
    sourceTurnCommandId: string | null;
  }>,
): T[] {
  return projections.map((projection) => {
    const turnId = projection.turnCommandId;
    if (!turnId) return projection;
    const produced = contracts.filter((contract) => contract.sourceTurnCommandId === turnId);
    if (produced.length === 0) return projection;
    const references = [...projection.references];
    for (const contract of produced) {
      const title = contract.title.trim();
      const label = title ? `${title} · version ${contract.version}` : `Contrat · version ${contract.version}`;
      const existing = references.findIndex(
        (reference) => reference.kind === "contract" && reference.resourceId === contract.id,
      );
      if (existing >= 0) {
        if (title && references[existing]?.label !== label) {
          references[existing] = { ...references[existing], label };
        }
        continue;
      }
      references.push({
        kind: "contract",
        label,
        resourceId: contract.id,
        available: true,
      });
    }
    return references === projection.references ? projection : { ...projection, references };
  });
}

export function extractTurnProjectionFromResultJson(
  resultJson: string | null | undefined,
): TurnProjection | null {
  if (!resultJson) return null;
  try {
    const parsed = JSON.parse(resultJson) as Record<string, unknown>;
    return parseTurnProjection(parsed.turnProjection);
  } catch {
    return null;
  }
}

/**
 * Mark which projection groups remain actionable after reload / new pilot turn.
 * Historical choices stay visible but non-actionable.
 * UNKNOWN / frozen attempt → suspendActions keeps groups non-actionable.
 */
export function resolveActionableProjections(input: {
  messages: Array<{ id: string; role: string }>;
  projections: TurnProjection[];
  /** When true (UNKNOWN send / reconcile / in-flight), suspend actionable choices. */
  suspendActions?: boolean;
}): MessageProjectionView[] {
  const lastAssistantId = [...input.messages]
    .reverse()
    .find((m) => m.role === "assistant")?.id;
  const lastAssistantIdx = lastAssistantId
    ? input.messages.findIndex((m) => m.id === lastAssistantId)
    : -1;
  const hasLaterPilot =
    lastAssistantIdx >= 0 &&
    input.messages.slice(lastAssistantIdx + 1).some((m) => m.role === "user");

  return input.projections.map((p) => {
    const isLatest =
      Boolean(p.messageId) && p.messageId === lastAssistantId && !hasLaterPilot;
    const status = (p.status ?? "").toUpperCase();
    const attachmentResume =
      p.choices.length > 0 &&
      p.choices.every(
        (choice) => choice.forceNewCognitiveWork === true || Boolean(choice.cognitiveWorkId),
      );
    const serverRecovery =
      p.attachmentRecovery === true &&
      attachmentResume &&
      (status === "UNKNOWN" || status === "FAILED");
    const finalizedChoice =
      p.finalized &&
      (attachmentResume || (status !== "UNKNOWN" && status !== "FAILED"));
    const actionable =
      !input.suspendActions &&
      isLatest &&
      status !== "INTERRUPTED" &&
      p.choices.length > 0 &&
      (serverRecovery || finalizedChoice);
    return { ...p, actionable };
  });
}
