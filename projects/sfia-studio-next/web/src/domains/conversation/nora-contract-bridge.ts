/**
 * CA-01 / C14 bridge — after a Nora turn, persist investigation facts and optionally
 * prepare a DRAFT technical contract. Reuses nora-contract-prepare + investigation
 * persistence — no second preparation engine.
 *
 * C14: contract-prepare intent is semantic (qualification intents), never lexical.
 */

import { prepareTechnicalContractFromNora } from "@/domains/execution/nora-contract-prepare";
import type { TechnicalContractBody } from "@/domains/execution/types";
import {
  createEmptyInvestigation,
  evaluateContractReadiness,
  type ContractContentConfirmation,
  type InvestigationSourceRef,
  type InvestigationState,
} from "./investigation-state";
import {
  loadInvestigationSnapshot,
  saveInvestigationSnapshot,
} from "./investigation-persistence";
import { appendActivityEvent } from "./activity-projection";
import type { NoraTurnQualification } from "./semantic-qualification";

/** C16 — current observation wins for same ref; history kept as notes, not authority. */
function mergeSourcesPreferCurrent(
  prior: InvestigationSourceRef[],
  observed: InvestigationSourceRef[],
): InvestigationSourceRef[] {
  const byKey = new Map<string, InvestigationSourceRef>();
  for (const s of prior) {
    byKey.set(`${s.kind}:${s.ref}`, { ...s });
  }
  for (const s of observed) {
    const key = `${s.kind}:${s.ref}`;
    const prev = byKey.get(key);
    if (!prev) {
      byKey.set(key, { ...s });
      continue;
    }
    const noteBits = [prev.notes, prev.coverage !== s.coverage ? `${prev.coverage}->${s.coverage}` : null, s.notes]
      .filter(Boolean)
      .join("; ");
    byKey.set(key, {
      ...prev,
      ...s,
      notes: noteBits || s.notes,
      versionOrSha: s.versionOrSha ?? prev.versionOrSha,
    });
  }
  return [...byKey.values()];
}


/** C14 — semantic prepare signal from structured qualification (not user-text regex). */
export function semanticWantsCursorContractPrepare(
  qualification: NoraTurnQualification | null | undefined,
): boolean {
  if (!qualification || qualification.status === "UNAVAILABLE") return false;
  const blocked = new Set(
    (qualification.intentAdmissionRefusals ?? []).map((row) => row.intentId),
  );
  return qualification.intents.some(
    (i) =>
      i.capabilityId === "d7.prepare_cursor_contract" &&
      (i.mode === "PREPARE" || i.mode === "REQUEST_EFFECT") &&
      !blocked.has(i.id),
  );
}

/**
 * Applicable D7 intention. Structured production fields and a typed tool
 * submission supply the contract content. They never authorize it.
 */
export function contractPreparationAdmitted(
  qualification: NoraTurnQualification | null | undefined,
): boolean {
  return (
    semanticWantsCursorContractPrepare(qualification) ||
    semanticWantsCorrectiveDraft(qualification)
  );
}

/** C14 — corrective draft within existing mandate (A04); never implies dispatch. */
export function semanticWantsCorrectiveDraft(
  qualification: NoraTurnQualification | null | undefined,
): boolean {
  if (!qualification || qualification.status === "UNAVAILABLE") return false;
  const blocked = new Set(
    (qualification.intentAdmissionRefusals ?? []).map((row) => row.intentId),
  );
  return qualification.intents.some(
    (i) =>
      i.capabilityId === "d7.prepare_cursor_contract" &&
      !blocked.has(i.id) &&
      (i.parameters?.correctiveDraft === "true" ||
        // legacy boolean if ever present in persisted JSON
        (i.parameters as { correctiveDraft?: unknown })?.correctiveDraft === true),
  );
}

function gitScopeFromNora(input: {
  gitNeed: "required" | "not_required" | "unknown";
  gitEffect: "read" | "mutate" | "none" | null;
  repositoryFullName: string | null;
  baseRef: string | null;
  workBranch: string | null;
}): TechnicalContractBody["gitScope"] {
  const stated = {
    ...(input.repositoryFullName ? { repositoryFullName: input.repositoryFullName } : {}),
    ...(input.baseRef ? { baseRef: input.baseRef } : {}),
    ...(input.workBranch ? { workBranch: input.workBranch } : {}),
  };
  if (input.gitNeed === "unknown") {
    return { required: false, determinantUnknown: true, ...stated };
  }
  if (input.gitNeed === "not_required") {
    return { required: false, determinantUnknown: false, gitEffect: "none", businessMutation: false, ...stated };
  }
  if (input.gitEffect === "read" || input.gitEffect === "mutate") {
    return {
      required: true,
      determinantUnknown: false,
      gitEffect: input.gitEffect,
      businessMutation: input.gitEffect === "mutate",
      ...stated,
    };
  }
  return { required: true, determinantUnknown: false, ...stated };
}

export function draftBodyFromInvestigation(
  inv: InvestigationState,
  opts?: {
    title?: string;
    instructionExtra?: string;
    /** Full assistant prose when available — not silently truncated to a toy budget. */
    instructionFromNora?: string;
    businessCriteria?: string[];
    willDo?: string | null;
    willNotDo?: string | null;
    expectedResult?: string | null;
    pilotControl?: string | null;
    mission?: string | null;
    perimeter?: string | null;
    productionExclusions?: string[] | null;
    productionRisks?: string[] | null;
    expectedProofs?: string[] | null;
    capabilitiesNeeded?: string[] | null;
    permissionsNeeded?: string[] | null;
    stopConditions?: string[] | null;
    reversibilityLimits?: string[] | null;
    gitNeed?: "required" | "not_required" | "unknown" | null;
    gitEffect?: "read" | "mutate" | "none" | null;
    repositoryFullName?: string | null;
    baseRef?: string | null;
    workBranch?: string | null;
  },
): TechnicalContractBody {
  const title =
    opts?.title?.trim() ||
    inv.desiredOutcome.trim() ||
    inv.intentSummary.trim().slice(0, 120) ||
    "Contrat technique préparé par Nora";
  const consulted = inv.sources.filter(
    (s) => s.coverage === "CONSULTED" || s.coverage === "VERIFIED",
  );
  const sources = consulted.map((s) => `${s.kind}:${s.ref}`).join(", ");
  const openQs = inv.questions
    .filter((q) => q.status === "OPEN" || q.status === "BLOCKED")
    .map((q) => `[${q.importance}] ${q.text}`)
    .join("\n- ");
  const contradictions = inv.contradictions
    .map((c) => `${c.a} ↔ ${c.b}: ${c.detail}`)
    .join("\n- ");
  // C15: no silent 24k truncation of Nora technical elaboration.
  // Transport/security limits remain elsewhere; business instruction stays integral.
  const noraInstruction =
    opts?.instructionFromNora?.trim() || opts?.instructionExtra?.trim() || "";
  const canonicalMission = opts?.mission?.trim() || opts?.willDo?.trim() || "";
  const canonicalResult = opts?.expectedResult?.trim() || "";

  const instruction = [
    `# Instruction technique (issue de l'investigation Nora)`,
    ``,
    `## Mission`,
    canonicalMission || "Mission de réalisation non établie",
    canonicalResult ? `\n## Résultat attendu\n${canonicalResult}` : null,
    inv.constraints.length
      ? `\n## Contraintes / restrictions\n- ${inv.constraints.join("\n- ")}`
      : null,
    inv.exclusions.length
      ? `\n## Exclusions (OUT)\n- ${inv.exclusions.join("\n- ")}`
      : null,
    inv.risks.length ? `\n## Risques\n- ${inv.risks.join("\n- ")}` : null,
    sources
      ? `\n## Sources consultées (CONSULTED/VERIFIED)\n${sources}`
      : `\n## Sources\nAucune source CONSULTED/VERIFIED au moment de la préparation.`,
    openQs ? `\n## Questions encore ouvertes\n- ${openQs}` : null,
    contradictions ? `\n## Contradictions non résolues\n- ${contradictions}` : null,
    noraInstruction
      ? `\n## Élaboration Nora (contexte technique)\n${noraInstruction}`
      : null,
    `\n## Exécuteur`,
    `Cursor SDK local — aucune publication Git sans mandat D6/D9 distinct.`,
    `Préparer ≠ autoriser. Aucun dispatch sans HumanDecision D6.`,
  ]
    .filter(Boolean)
    .join("\n");

  // C15: keep all business criteria — no artificial cap of 8.
  const businessCriteria = Array.isArray(opts?.businessCriteria)
    ? opts.businessCriteria.filter((c) => c.trim())
    : inv.remainingWork.filter((w) => w.trim());
  const missionExclusions = [
    ...(opts?.productionExclusions?.filter((item) => item.trim()) ?? []),
    ...inv.exclusions.filter((item) => !item.startsWith("DRAFT_INCOMPLETE")),
  ];
  const missionRisks = [
    ...(opts?.productionRisks?.filter((item) => item.trim()) ?? []),
    ...inv.risks,
  ];
  const gitNeed = opts?.gitNeed ?? "unknown";
  const willDo = opts?.willDo?.trim() || canonicalMission || "Non établi";
  const expectedResult = canonicalResult || "Non établi";
  const proofs = opts?.expectedProofs?.filter((item) => item.trim()) ?? [];
  const capabilityNeeds = opts?.capabilitiesNeeded?.filter((item) => item.trim()) ?? [];
  const permissionNeeds = opts?.permissionsNeeded?.filter((item) => item.trim()) ?? [];
  const missionStops = opts?.stopConditions?.filter((item) => item.trim()) ?? [];
  const missionReversibility = opts?.reversibilityLimits?.filter((item) => item.trim()) ?? [];

  return {
    title,
    engagements: {
      willDo,
      willNotDo: opts?.willNotDo?.trim() || missionExclusions.join("; ") || "Non établi",
      expectedResult,
      pilotControl:
        opts?.pilotControl?.trim() ||
        "Le Pilote autorise séparément. Préparer n'autorise pas et ne déclenche pas Cursor. STOP observé n'est pas un rollback.",
    },
    volets: {
      mission: canonicalMission || "Non établi",
      perimeter: opts?.perimeter?.trim() || inv.constraints.join("; ") || "Non établi",
      capabilitiesAuthority:
        capabilityNeeds.length > 0
          ? `Besoins techniques déclarés : ${capabilityNeeds.join(", ")}. Une capacité déclarée n'est pas une permission accordée.`
          : "Aucun besoin de capacité déclaré. Une capacité configurée n'est pas une permission accordée.",
      stopConditions: [
        "STOP demandé ou observé. Une interruption avec effet possible reste AMBIGUOUS.",
        ...missionStops,
      ].join(" "),
      proofsSources: sources || "Aucune source CONSULTED ou VERIFIED enregistrée.",
      integrity: "Empreinte du contenu canonique. Les métadonnées ne sont pas dans cette empreinte.",
    },
    instructionText: instruction,
    risks: missionRisks,
    exclusions: missionExclusions,
    acceptance: {
      criteria: businessCriteria,
      expectedProofs: proofs,
    },
    executor: {
      kind: "CURSOR_SDK_LOCAL",
      capabilities: capabilityNeeds,
      permissionsNeeded: permissionNeeds,
    },
    stopConditions: ["STOP", "claim fence invalid", ...missionStops],
    reversibilityLimits: [
      "Pas de rollback automatique des effets Cursor",
      ...missionReversibility,
    ],
    gitScope: gitScopeFromNora({
      gitNeed,
      gitEffect: opts?.gitEffect ?? null,
      repositoryFullName: opts?.repositoryFullName ?? null,
      baseRef: opts?.baseRef ?? null,
      workBranch: opts?.workBranch ?? null,
    }),
  };
}

export type NoraContractBridgeInput = {
  pilotId: string;
  projectId: string;
  preparationId: string;
  conversationId: string;
  turnCommandId: string;
  ownerToken?: string | null;
  userText: string;
  assistantText?: string;
  /** C14 — structured qualification drives prepare/corrective (required for intent). */
  qualification?: NoraTurnQualification | null;
  observedSources?: InvestigationSourceRef[];
  attemptPrepare?: boolean;
  contractKey?: string | null;
  sourceTurnCommandId?: string | null;
  /** Verified origin of a distinct corrective contract. Not inferred from prose. */
  originContractId?: string | null;
  originAttemptId?: string | null;
  /** C17 — exact cognitive work filiation (server-resolved). */
  workId?: string | null;
  workRevision?: number | null;
  investigationOverride?: InvestigationState | null;
  productionInstruction?: string | null;
  acceptanceCriteria?: string[] | null;
  realizationOperation?:
    | "discuss"
    | "investigate"
    | "first"
    | "new_mission"
    | "same_intervention"
    | "revise"
    | "corrective"
    | "consult"
    | "ambiguous"
    | null;
  willDo?: string | null;
  willNotDo?: string | null;
  expectedResult?: string | null;
  pilotControl?: string | null;
  mission?: string | null;
  perimeter?: string | null;
  productionExclusions?: string[] | null;
  productionRisks?: string[] | null;
  expectedProofs?: string[] | null;
  capabilitiesNeeded?: string[] | null;
  permissionsNeeded?: string[] | null;
  stopConditions?: string[] | null;
  reversibilityLimits?: string[] | null;
  applicability?: "unchanged_applicable" | "changed" | "insufficient" | null;
  /** Existing version Nora asks to confirm. Studio verifies it; it creates nothing. */
  contractId?: string | null;
  gitNeed?: "required" | "not_required" | "unknown" | null;
  gitEffect?: "read" | "mutate" | "none" | null;
  repositoryFullName?: string | null;
  baseRef?: string | null;
  workBranch?: string | null;
  interventionId?: string | null;
};

export type NoraContractBridgeResult = {
  intentDetected: boolean;
  correctiveIntent: boolean;
  investigation: InvestigationState | null;
  prepared: {
    contractId: string;
    contractKey: string;
    version: number;
    fingerprint: string;
    status: string;
  } | null;
  blockedReason: string | null;
  cursorRedispatch: false;
};

async function bindContractConfirmation(
  input: NoraContractBridgeInput,
  state: InvestigationState,
): Promise<ContractContentConfirmation> {
  const sourceRefs = state.sources
    .filter((source) => source.coverage === "CONSULTED" || source.coverage === "VERIFIED")
    .map((source) =>
      source.versionOrSha ? `${source.kind}:${source.ref}@${source.versionOrSha}` : `${source.kind}:${source.ref}`,
    );
  const restrictionRefs = state.questions
    .filter((question) => question.importance === "DETERMINANT")
    .map((question) => question.id);
  const refused = (result: ContractContentConfirmation["result"]): ContractContentConfirmation => ({
    result,
    projectId: input.projectId,
    pilotId: input.pilotId,
    contractId: "",
    contractKey: "",
    version: 0,
    fingerprint: "",
    workId: input.workId ?? "",
    confirmationRevision: null,
    sourceRefs,
    restrictionRefs,
  });
  if (input.applicability !== "unchanged_applicable") return refused(input.applicability ?? "insufficient");
  const { listTechnicalContracts } = await import("@/domains/execution/technical-contract");
  const listed = await listTechnicalContracts({
    pilotId: input.pilotId,
    projectId: input.projectId,
    ...(input.contractKey ? { contractKey: input.contractKey } : {}),
  });
  const inPreparation = input.contractKey
    ? listed
    : listed.filter((row) => row.preparationId === input.preparationId);
  const keys = [...new Set(inPreparation.map((row) => row.contractKey))];
  if (keys.length !== 1) return refused("insufficient");
  const versions = inPreparation.filter((row) => row.contractKey === keys[0]);
  const current = versions.reduce((best, row) => (row.version > best.version ? row : best));
  const examined = input.contractId
    ? versions.find((row) => row.id === input.contractId) ?? null
    : current;
  if (!examined) return refused("insufficient");
  if (examined.cognitiveWorkId && input.workId && examined.cognitiveWorkId !== input.workId) {
    return refused("insufficient");
  }
  return {
    result: "unchanged_applicable",
    projectId: input.projectId,
    pilotId: input.pilotId,
    contractId: examined.id,
    contractKey: examined.contractKey,
    version: examined.version,
    fingerprint: examined.fingerprint,
    workId: input.workId ?? examined.cognitiveWorkId ?? "",
    confirmationRevision: null,
    sourceRefs,
    restrictionRefs,
  };
}

/**
 * Persist investigation progress and optionally prepare a DRAFT contract.
 * READY is never granted here. A04 corrective drafts never dispatch Cursor.
 */
export async function bridgeNoraTurnToContractPreparation(
  input: NoraContractBridgeInput,
): Promise<NoraContractBridgeResult> {
  const correctiveIntent = semanticWantsCorrectiveDraft(input.qualification);
  // Content fields never establish the intention. A prior investigation
  // snapshot does not either: the caller passes them only after admission.
  const intentDetected = contractPreparationAdmitted(input.qualification);
  if (!intentDetected && !correctiveIntent && !(input.observedSources?.length)) {
    return {
      intentDetected: false,
      correctiveIntent: false,
      investigation: null,
      prepared: null,
      blockedReason: null,
      cursorRedispatch: false,
    };
  }

  const prior =
    input.investigationOverride ??
    (await loadInvestigationSnapshot({
      pilotId: input.pilotId,
      preparationId: input.preparationId,
      intentFallback: input.userText,
      workId: input.workId,
    })) ??
    createEmptyInvestigation(input.userText);

  const q = input.qualification;
  const merged: InvestigationState = {
    ...prior,
    contractApplicability: null,
    contractConfirmation: null,
    intentSummary:
      (q?.goal?.trim() || prior.intentSummary || input.userText).slice(0, 800),
    desiredOutcome:
      (q?.desiredOutcome?.trim() || prior.desiredOutcome || "").slice(0, 800),
    sources: mergeSourcesPreferCurrent(prior.sources, input.observedSources ?? []),
    constraints: correctiveIntent
      ? [
          ...prior.constraints.filter((c) => !c.startsWith("A04:")),
          "A04: brouillon correctif dans mandat existant — aucun nouveau dispatch Cursor",
        ]
      : prior.constraints,
    exclusions: prior.exclusions,
    profileHint:
      prior.profileHint === "simple" && (intentDetected || correctiveIntent)
        ? "investigation"
        : prior.profileHint === "simple"
          ? "analyse"
          : prior.profileHint,
  };
  const evaluated = evaluateContractReadiness({
    ...merged,
    cognitiveWorkId: input.workId ?? merged.cognitiveWorkId ?? null,
    cognitiveRevision: input.workRevision ?? merged.cognitiveRevision ?? null,
    productionInstruction:
      input.productionInstruction?.trim() ||
      merged.productionInstruction ||
      null,
    acceptanceCriteria:
      input.acceptanceCriteria?.filter((c) => c.trim()) ??
      merged.acceptanceCriteria ??
      [],
  });
  evaluated.cognitiveWorkId = input.workId ?? evaluated.cognitiveWorkId ?? null;
  evaluated.cognitiveRevision = input.workRevision ?? evaluated.cognitiveRevision ?? null;
  if (input.applicability) {
    evaluated.contractConfirmation = await bindContractConfirmation(input, evaluated);
  }
  const persisted = await saveInvestigationSnapshot({
    pilotId: input.pilotId,
    preparationId: input.preparationId,
    state: evaluated,
    workId: input.workId,
    projectId: input.projectId,
    conversationId: input.conversationId,
  });
  // Contract filiation uses the immutable checkpoint revision actually written.
  // Do not re-save solely to rewrite cognitiveRevision inside state_json (would bump again).
  evaluated.cognitiveWorkId = persisted.workId;
  evaluated.cognitiveRevision = persisted.revision;
  if (evaluated.contractConfirmation && evaluated.contractConfirmation.confirmationRevision == null) {
    evaluated.contractConfirmation = {
      ...evaluated.contractConfirmation,
      confirmationRevision: persisted.revision,
    };
  }

  try {
    await appendActivityEvent({
      conversationId: input.conversationId,
      turnCommandId: input.turnCommandId,
      ownerPilotId: input.pilotId,
      phase: "nora.investigation",
      nature: "OBSERVED",
      status: evaluated.contractReady ? "COMPLETED" : "LIMITED",
      summary: evaluated.contractReady
        ? "Investigation suffisante pour préparer un contrat DRAFT"
        : evaluated.contractReadyBlockedReason ?? "Investigation en cours",
      detail: {
        sufficiency: evaluated.sufficiency,
        sourceCount: evaluated.sources.length,
        contractReady: evaluated.contractReady,
        semanticPrepare: intentDetected,
        semanticCorrective: correctiveIntent,
      },
      ownerToken: input.ownerToken,
    });
  } catch {
    /* observational */
  }

  // C16: DRAFT may be prepared incomplete (inspectable). READY stays blocked elsewhere.
  // remainingWork is NOT acceptance criteria — never slice(0,8) into businessCriteria.
  if (!input.attemptPrepare || !intentDetected || input.applicability === "unchanged_applicable") {
    const blockedReason = !intentDetected
      ? null
      : input.applicability === "unchanged_applicable"
        ? "Le contrat courant est confirmé inchangé — aucune nouvelle version."
        : evaluated.contractReadyBlockedReason ?? "Préparation non engagée.";
    return {
      intentDetected,
      correctiveIntent,
      investigation: evaluated,
      prepared: null,
      blockedReason,
      cursorRedispatch: false,
    };
  }
  // C18: acceptanceCriteria / productionInstruction only from structured production.
  // No generic fallback criteria that could become READY. DRAFT may be incomplete.
  const structuredCriteria =
    (evaluated.acceptanceCriteria?.filter((c) => c.trim()).length
      ? evaluated.acceptanceCriteria.filter((c) => c.trim())
      : null) ??
    (input.acceptanceCriteria?.filter((c) => c.trim()).length
      ? input.acceptanceCriteria.filter((c) => c.trim())
      : null);
  const acceptanceCriteria = structuredCriteria ?? [];
  const productionInstruction =
    evaluated.productionInstruction?.trim() ||
    input.productionInstruction?.trim() ||
    "";
  evaluated.acceptanceCriteria = acceptanceCriteria;
  evaluated.productionInstruction =
    productionInstruction || evaluated.productionInstruction || null;
  const body = draftBodyFromInvestigation(evaluated, {
    instructionFromNora: productionInstruction || undefined,
    instructionExtra: undefined,
    businessCriteria: acceptanceCriteria,
    willDo: input.willDo,
    willNotDo: input.willNotDo,
    expectedResult: input.expectedResult,
    pilotControl: input.pilotControl,
    mission: input.mission,
    perimeter: input.perimeter,
    productionExclusions: input.productionExclusions,
    productionRisks: input.productionRisks,
    expectedProofs: input.expectedProofs,
    capabilitiesNeeded: input.capabilitiesNeeded,
    permissionsNeeded: input.permissionsNeeded,
    stopConditions: input.stopConditions,
    reversibilityLimits: input.reversibilityLimits,
    gitNeed: input.gitNeed,
    gitEffect: input.gitEffect,
    repositoryFullName: input.repositoryFullName,
    baseRef: input.baseRef,
    workBranch: input.workBranch,
  });
  const { resolvePreparationContractKey } = await import(
    "@/domains/execution/realization-continuity"
  );
  let resolved: Awaited<ReturnType<typeof resolvePreparationContractKey>>;
  try {
    resolved = await resolvePreparationContractKey({
      pilotId: input.pilotId,
      projectId: input.projectId,
      preparationId: input.preparationId,
      contractKey: input.contractKey,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Rattachement refusé";
    return {
      intentDetected,
      correctiveIntent,
      investigation: evaluated,
      prepared: null,
      blockedReason: message,
      cursorRedispatch: false,
    };
  }
  const operation = input.realizationOperation ?? null;
  const mintedMission = operation === "new_mission" || operation === "same_intervention" || operation === "first";
  if (resolved.ambiguous && !input.originContractId && !input.contractKey && !mintedMission) {
    return {
      intentDetected,
      correctiveIntent,
      investigation: evaluated,
      prepared: null,
      blockedReason:
        "Rattachement contractuel ambigu — aucune création. Précisez le contrat à poursuivre.",
      cursorRedispatch: false,
    };
  }
  if (correctiveIntent && input.originContractId) {
    /* A distinct corrective contract is created below from the verified origin. */
  } else if (correctiveIntent && !resolved.contractKey) {
    return {
      intentDetected,
      correctiveIntent,
      investigation: evaluated,
      prepared: null,
      blockedReason:
        "Contrat correctif sans référence d'origine ni contrat courant — rattachement non inventé",
      cursorRedispatch: false,
    };
  }
  if (resolved.contractKey && !input.originContractId && !mintedMission) {
    const { contractRealizationPosture } = await import(
      "@/domains/execution/realization-continuity"
    );
    const posture = await contractRealizationPosture({
      pilotId: input.pilotId,
      projectId: input.projectId,
      contractKey: resolved.contractKey,
    });
    if (posture === "UNCERTAIN" || posture === "RESERVED") {
      return {
        intentDetected,
        correctiveIntent,
        investigation: evaluated,
        prepared: null,
        blockedReason: "Effet incertain ou réservé — réconcilier avant une nouvelle réalisation",
        cursorRedispatch: false,
      };
    }
    if (posture === "EXECUTED") {
      return {
        intentDetected,
        correctiveIntent,
        investigation: evaluated,
        prepared: null,
        blockedReason:
          "Contrat déjà réalisé — nouveau contrat correctif requis, aucune version ajoutée",
        cursorRedispatch: false,
      };
    }
  }
  if (operation === "discuss" || operation === "consult" || operation === "investigate") {
    return {
      intentDetected,
      correctiveIntent,
      investigation: evaluated,
      prepared: null,
      blockedReason: null,
      cursorRedispatch: false,
    };
  }
  if (operation === "ambiguous") {
    return {
      intentDetected,
      correctiveIntent,
      investigation: evaluated,
      prepared: null,
      blockedReason: "Finalité ambiguë — aucune création avant clarification",
      cursorRedispatch: false,
    };
  }
  if (operation === "first" && (resolved.contractKey || resolved.ambiguous)) {
    return {
      intentDetected,
      correctiveIntent,
      investigation: evaluated,
      prepared: null,
      blockedReason: "Une mission existe déjà — précisez révision, nouvelle mission ou même intervention",
      cursorRedispatch: false,
    };
  }
  if (operation === "same_intervention" && !input.interventionId && (resolved.ambiguous || !resolved.interventionId)) {
    return {
      intentDetected,
      correctiveIntent,
      investigation: evaluated,
      prepared: null,
      blockedReason: "Intervention non établie — aucune nouvelle mission rattachée par déduction",
      cursorRedispatch: false,
    };
  }
  if (operation === "revise" && !input.contractKey && !resolved.contractKey) {
    return {
      intentDetected,
      correctiveIntent,
      investigation: evaluated,
      prepared: null,
      blockedReason: "Révision sans contrat courant",
      cursorRedispatch: false,
    };
  }
  if ((operation === "corrective" || correctiveIntent) && input.originContractId && !input.originAttemptId) {
    return {
      intentDetected,
      correctiveIntent,
      investigation: evaluated,
      prepared: null,
      blockedReason: "Tentative d'origine requise — aucune filiation inventée",
      cursorRedispatch: false,
    };
  }
  const mintedKey = `rctr_${input.turnCommandId}`;
  let key = input.contractKey
    ? input.contractKey
    : operation === "corrective"
      ? mintedKey
      : input.originAttemptId && (correctiveIntent || input.originContractId)
        ? `rctr_${input.originAttemptId}`
        : operation === "new_mission" || operation === "same_intervention"
          ? mintedKey
          : operation === "first"
            ? `rctr_${input.workId ?? input.preparationId}`
            : (resolved.contractKey ?? `rctr_${input.preparationId}`);
  if (operation === "revise") {
    const { listTechnicalContracts } = await import("@/domains/execution/technical-contract");
    const versions = await listTechnicalContracts({
      pilotId: input.pilotId,
      projectId: input.projectId,
      contractKey: key,
    });
    if (versions.length === 0) {
      return {
        intentDetected,
        correctiveIntent,
        investigation: evaluated,
        prepared: null,
        blockedReason: "Révision d'une clé inexistante — aucune création",
        cursorRedispatch: false,
      };
    }
    const current = versions.reduce((best, item) => (item.version > best.version ? item : best));
    const established = (value: string) => value.trim() !== "" && value.trim() !== "Non établi";
    if (!established(body.volets.mission) && established(current.body.volets.mission)) {
      body.volets.mission = current.body.volets.mission;
      body.engagements.willDo = current.body.engagements.willDo;
      body.instructionText = body.instructionText.replace(
        "Mission de réalisation non établie",
        current.body.volets.mission,
      );
    }
    if (!established(body.engagements.expectedResult)) {
      body.engagements.expectedResult = current.body.engagements.expectedResult;
    }
    if (body.acceptance.criteria.length === 0) body.acceptance.criteria = current.body.acceptance.criteria;
    if (body.acceptance.expectedProofs.length === 0) {
      body.acceptance.expectedProofs = current.body.acceptance.expectedProofs;
    }
  }
  if (operation === "same_intervention") {
    input = { ...input, interventionId: input.interventionId ?? resolved.interventionId };
  }
  if (operation === "new_mission" || operation === "same_intervention") {
    input = {
      ...input,
      interventionId: operation === "new_mission" ? null : (input.interventionId ?? resolved.interventionId),
    };
    key = mintedKey;
  }

  try {
    await appendActivityEvent({
      conversationId: input.conversationId,
      turnCommandId: input.turnCommandId,
      ownerPilotId: input.pilotId,
      phase: "nora.contract.prepare",
      nature: "ANNOUNCED",
      status: "RUNNING",
      summary: "Nora prépare un contrat technique DRAFT",
      ownerToken: input.ownerToken,
    });
  } catch {
    /* observational */
  }

  const boundWorkId = evaluated.cognitiveWorkId ?? input.workId ?? null;
  let aligned: {
    changed: boolean;
    revision: number;
    previousInterrupt: string | null;
  } | null = null;
  if (boundWorkId) {
    const { alignDraftProductionWait } = await import(
      "@/domains/execution/contract-pilot-wait"
    );
    aligned = await alignDraftProductionWait({
      pilotId: input.pilotId,
      preparationId: input.preparationId,
      projectId: input.projectId,
      workId: boundWorkId,
    });
    evaluated.cognitiveWorkId = boundWorkId;
    evaluated.cognitiveRevision = aligned.revision;
  }
  const dropUnproducedWait = async () => {
    if (!aligned?.changed || !boundWorkId) return;
    const { revertUnproducedPilotWait } = await import(
      "@/domains/execution/contract-pilot-wait"
    );
    await revertUnproducedPilotWait({
      pilotId: input.pilotId,
      workId: boundWorkId,
      revision: aligned.revision,
      previousInterrupt: aligned.previousInterrupt,
    }).catch(() => false);
  };

  try {
    const created = await prepareTechnicalContractFromNora({
      pilotId: input.pilotId,
      projectId: input.projectId,
      preparationId: input.preparationId,
      contractKey: key,
      body,
      sourceTurnCommandId: input.sourceTurnCommandId ?? input.turnCommandId,
      investigationOverride: evaluated,
      cognitiveWorkId: evaluated.cognitiveWorkId ?? input.workId ?? null,
      cognitiveRevision: evaluated.cognitiveRevision ?? input.workRevision ?? null,
      continuityOperationId: input.turnCommandId,
      interventionId:
        operation === "new_mission" || input.originContractId
          ? null
          : (input.interventionId ?? resolved.interventionId),
      correctsContractId: input.originContractId ?? null,
      originAttemptId: input.originAttemptId ?? null,
    });
    try {
      await appendActivityEvent({
        conversationId: input.conversationId,
        turnCommandId: input.turnCommandId,
        ownerPilotId: input.pilotId,
        phase: "nora.contract.prepare",
        nature: "COMPLETED",
        status: "COMPLETED",
        summary: `Contrat DRAFT ${created.contractKey} v${created.version} préparé`,
        sourceRef: created.contractId,
        ownerToken: input.ownerToken,
      });
    } catch {
      /* observational */
    }
    if (created.applicable === false) {
      await dropUnproducedWait();
      return {
        intentDetected,
        correctiveIntent,
        investigation: evaluated,
        prepared: null,
        blockedReason: `Opération déjà résolue par ${created.contractId} v${created.version}, qui n'est plus la version applicable`,
        cursorRedispatch: false,
      };
    }
    return {
      intentDetected,
      correctiveIntent,
      investigation: evaluated,
      prepared: {
        contractId: created.contractId,
        contractKey: created.contractKey,
        version: created.version,
        fingerprint: created.fingerprint,
        status: created.status,
      },
      blockedReason: null,
      cursorRedispatch: false,
    };
  } catch (e) {
    await dropUnproducedWait();
    const msg = e instanceof Error ? e.message : "Préparation contrat refusée";
    try {
      await appendActivityEvent({
        conversationId: input.conversationId,
        turnCommandId: input.turnCommandId,
        ownerPilotId: input.pilotId,
        phase: "nora.contract.prepare",
        nature: "UNCERTAIN",
        status: "FAILED",
        summary: msg.slice(0, 200),
        ownerToken: input.ownerToken,
      });
    } catch {
      /* observational */
    }
    return {
      intentDetected,
      correctiveIntent,
      investigation: evaluated,
      prepared: null,
      blockedReason: msg,
      cursorRedispatch: false,
    };
  }
}
