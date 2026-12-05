/**
 * Applicable decision facts for Nora, and owner outcome labels for the pilotage panel.
 * Studio does not interpret the pilot's language.
 */

export type DecisionBrief = {
  id: string;
  kind: string;
  objectRef: string;
  scope: string;
  statement: string;
  state: string;
  sourceKind: string;
};

const MAX_APPLICABLE_FOR_CONTEXT = 12;

/** Recent applicable decisions for Nora's context. Bounded display, not a selection of intent. */
export function selectApplicableBriefs(rows: DecisionBrief[]): DecisionBrief[] {
  return rows
    .filter((r) => r.state === "APPLICABLE" && (r.objectRef ?? "").trim().length > 0)
    .slice(-MAX_APPLICABLE_FOR_CONTEXT);
}

/** Full applicable set for an owner lookup. Not a linguistic window. */
export function selectAllApplicableBriefs(rows: DecisionBrief[]): DecisionBrief[] {
  return rows.filter(
    (r) => r.state === "APPLICABLE" && (r.objectRef ?? "").trim().length > 0,
  );
}

export function formatApplicableDecisionSnippets(rows: DecisionBrief[]): string[] {
  const briefs = selectApplicableBriefs(rows);
  if (briefs.length === 0) {
    return ["### Décisions D6 applicables", "(aucune décision applicable avec objectRef)"];
  }
  const lines = [
    "### Décisions D6 applicables (sources — Nora n'en tire aucune autorité)",
  ];
  for (const b of briefs) {
    lines.push(
      `- ${b.id} kind=${b.kind} object=${b.objectRef} scope=${b.scope} state=${b.state} source=${b.sourceKind} « ${b.statement.slice(0, 160)} »`,
    );
  }
  return lines;
}

export type CommandOutcomeKind =
  | "authority_block"
  | "technical_conflict"
  | "d5_state"
  | "business_refusal"
  | "unknown"
  | "applied"
  | "other";

/** Map an owner command status to a panel label. Does not read the pilot's sentence. */
export function qualifyCommandOutcome(input: {
  status: string;
  reasonCode?: string | null;
}): { kind: CommandOutcomeKind; label: string; testId: string } {
  const status = (input.status ?? "").trim().toUpperCase();
  const code = (input.reasonCode ?? "").trim().toUpperCase();

  if (status === "APPLIED" || status === "ALREADY_APPLIED") {
    return { kind: "applied", label: "Effet confirmé.", testId: "outcome-applied" };
  }
  if (status === "UNKNOWN" || status.startsWith("UNKNOWN")) {
    return {
      kind: "unknown",
      label: "Résultat non confirmé — réconcilier avant une nouvelle tentative.",
      testId: "outcome-unknown",
    };
  }
  if (status === "REJECTED" && code === "RESTRICTION") {
    return {
      kind: "authority_block",
      label: "Restriction D6 applicable — refus d'autorité borné au point d'effet.",
      testId: "authority-block-established",
    };
  }
  if (status === "CONFLICT" && (code === "STALE_REVISION" || code === "HUMAN_INTENT" || code === "FINGERPRINT")) {
    const labels: Record<string, string> = {
      STALE_REVISION: "Révision périmée — actualiser / réconcilier.",
      HUMAN_INTENT: "Intention humaine déjà enregistrée — consulter le résultat, pas de double effet.",
      FINGERPRINT: "Clé d'idempotence réutilisée avec paramètres incompatibles.",
    };
    return {
      kind: "technical_conflict",
      label: labels[code] ?? "Conflit technique — pas un blocage d'autorité D6.",
      testId: `outcome-technical-${code.toLowerCase()}`,
    };
  }
  if (status === "CONFLICT" && (code === "ACTIVE_CYCLE" || code === "ALREADY_PRESENT")) {
    return {
      kind: "d5_state",
      label: "Invariant d'état D5 — pas une contradiction entre décisions humaines.",
      testId: "outcome-d5-state",
    };
  }
  if (status === "REJECTED") {
    return {
      kind: "business_refusal",
      label: "Refus métier — pas une décision APPLIED.",
      testId: "authority-refusal",
    };
  }
  if (status === "CONFLICT") {
    return {
      kind: "technical_conflict",
      label: "Conflit technique/état — pas un blocage d'autorité D6 établi.",
      testId: "outcome-technical-other",
    };
  }
  return { kind: "other", label: "", testId: "outcome-other" };
}
