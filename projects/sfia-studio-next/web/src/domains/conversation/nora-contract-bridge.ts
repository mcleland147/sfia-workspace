/**
 * Owner of one canonical contract production.
 * The typed production is the admission. A qualification intent is not.
 * The investigation is not loaded, evaluated, or saved for this write.
 */

import { canonicalContractProduction } from "./cursor-contract-production-tool";
import type { TurnOwnershipFence } from "./turn-command";
import {
  gitMandateInstructionNote,
  gitScopeFromStatedMandate,
  type BranchChoice,
  type PublicationOperation,
} from "@/domains/execution/git-mandate";
import {
  decideSameInterventionAttachment,
  consolidateResumedPreparation,
  loadPriorContractContext,
} from "@/domains/execution/contract-preparation-decision";
import { prepareTechnicalContractFromNora } from "@/domains/execution/nora-contract-prepare";
import { materializeStableRestitution } from "@/domains/execution/restitution-obligations";
import type { TechnicalContractBody } from "@/domains/execution/types";
import {
  createEmptyInvestigation,
  type InvestigationSourceRef,
  type InvestigationState,
} from "./investigation-state";
import { appendActivityEvent } from "./activity-projection";
import type { NoraTurnQualification } from "./semantic-qualification";

/**
 * Filiation boundary, not the attachment decision.
 * same_intervention does not become a corrective filiation.
 * The service passes the admitted references. decideSameInterventionAttachment chooses the place.
 */
export function continuityRefsForContractBridge(input: {
  operation: string | null;
  productionInterventionId?: string | null;
  filiated: boolean;
  continuityInterventionId?: string | null;
  continuityContractId?: string | null;
  continuityAttemptId?: string | null;
}): {
  interventionId: string | null;
  originContractId: string | null;
  originAttemptId: string | null;
} {
  if (input.operation === "same_intervention") {
    return {
      interventionId: input.productionInterventionId ?? null,
      originContractId: null,
      originAttemptId: null,
    };
  }
  if (input.filiated) {
    return {
      interventionId: input.continuityInterventionId ?? null,
      originContractId: input.continuityContractId ?? null,
      originAttemptId: input.continuityAttemptId ?? null,
    };
  }
  return { interventionId: null, originContractId: null, originAttemptId: null };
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
  publicationOps?: PublicationOperation[] | null;
  excludedPublicationOps?: PublicationOperation[] | null;
  branchChoice?: BranchChoice | null;
  baseSha?: string | null;
}): TechnicalContractBody["gitScope"] {
  return gitScopeFromStatedMandate(input);
}

export const STUDIO_STOP_GUARANTEES = [
  "STOP demandé par le Pilote ou observé pendant la réalisation.",
  "Perte de propriété du tour : aucun effet tardif.",
] as const;

export const STUDIO_VOLET_STOP =
  "STOP demandé ou observé. Une interruption avec effet possible reste AMBIGUOUS.";

export const STUDIO_REVERSIBILITY_GUARANTEES = [
  "Pas de rollback automatique des effets Cursor",
] as const;

/** Exact or whitespace-only duplicates. No semantic reading of the clause. */
export function uniqueContractClauses(items: Array<string | null | undefined>): string[] {
  const seen = new Set<string>();
  const kept: string[] = [];
  for (const item of items) {
    const trimmed = item?.trim() ?? "";
    if (!trimmed) continue;
    const key = trimmed.replace(/\s+/g, " ").toLocaleLowerCase("fr");
    if (seen.has(key)) continue;
    seen.add(key);
    kept.push(trimmed);
  }
  return kept;
}

export function draftBodyFromInvestigation(
  inv: InvestigationState,
  opts?: {
    title?: string;
    realizationSources?: string[] | null;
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
    publicationOps?: PublicationOperation[] | null;
    excludedPublicationOps?: PublicationOperation[] | null;
    branchChoice?: BranchChoice | null;
    baseSha?: string | null;
  },
): TechnicalContractBody {
  const title = opts?.title?.trim() || "Contrat de réalisation";
  const consulted = inv.sources.filter(
    (s) => s.coverage === "CONSULTED" || s.coverage === "VERIFIED",
  );
  const partial = inv.sources.filter((s) => s.coverage === "PARTIAL");
  const discovered = inv.sources.filter((s) => s.coverage === "DISCOVERED");
  const describeSource = (s: (typeof inv.sources)[number]) => {
    const title = s.title?.trim() ? ` titre=${s.title.trim()}` : "";
    const version = s.versionOrSha?.trim() ? ` version=${s.versionOrSha.trim()}` : "";
    return `${s.kind}:${s.ref}${title}${version} couverture=${s.coverage}`;
  };
  const sources = consulted.map(describeSource).join(", ");
  const partialLine = partial.length
    ? `Lectures partielles : ${partial.map(describeSource).join(", ")}. Une lecture partielle n'est pas une lecture complète.`
    : "";
  const discoveredLine = discovered.length
    ? `Découvertes non lues : ${discovered.map(describeSource).join(", ")}. Une découverte n'est pas une consultation.`
    : "";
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

  const realizationSources = (opts?.realizationSources ?? [])
    .map((item) => item.trim())
    .filter(Boolean);
  const technicalInstruction = noraInstruction
    ? noraInstruction
    : [
        `## Mission`,
        canonicalMission || "Mission de réalisation non établie",
        canonicalResult ? `\n## Résultat attendu\n${canonicalResult}` : null,
      ]
        .filter(Boolean)
        .join("\n");
  const statedGitNeed = opts?.gitNeed ?? "unknown";
  const statedGitEffect = opts?.gitEffect ?? null;
  const gitLimit =
    statedGitNeed === "not_required"
      ? "Besoin Git : non requis. Ce fait est distinct d'une exclusion de publication. Une obligation commune de restitution n'accorde pas une publication."
      : statedGitNeed === "unknown"
        ? "Besoin Git : non établi. Cette formulation n'autorise aucune publication. Le travail local et la publication distante restent distincts."
        : statedGitEffect === "read"
          ? "Besoin Git : requis pour consulter ou travailler à partir du dépôt. Cet effet n'autorise pas une publication distante. Une opération autorisable n'est pas une autorisation effective."
          : statedGitEffect === "mutate"
            ? "Besoin Git : requis, avec une modification du dépôt métier déclarée. Les opérations autorisables ne sont pas exécutées d'office et ne sont pas une autorisation effective."
            : "Besoin Git : requis. L'effet sur le dépôt n'est pas qualifié. Aucune publication n'est autorisée par cette seule formulation.";
  const statedScope = gitScopeFromNora({
    gitNeed: statedGitNeed,
    gitEffect: statedGitEffect,
    repositoryFullName: opts?.repositoryFullName ?? null,
    baseRef: opts?.baseRef ?? null,
    workBranch: opts?.workBranch ?? null,
    publicationOps: opts?.publicationOps,
    excludedPublicationOps: opts?.excludedPublicationOps,
    branchChoice: opts?.branchChoice,
    baseSha: opts?.baseSha,
  });
  const rejectedSha = Boolean(opts?.baseSha?.trim()) && !statedScope?.baseSha;
  const mandateNote = [
    gitMandateInstructionNote(statedScope),
    rejectedSha ? "Un SHA a été proposé dans un format non retenu. Aucune base exacte n'est établie." : null,
  ]
    .filter(Boolean)
    .join(" ");
  const instruction = [
    `# Instruction technique`,
    ``,
    technicalInstruction,
    openQs ? `\n## Questions encore ouvertes\n- ${openQs}` : null,
    contradictions ? `\n## Contradictions non résolues\n- ${contradictions}` : null,
    `\n## Repères Studio`,
    `Ces repères complètent l'instruction de Nora. Ils ne la remplacent pas et ne modifient pas la mission.`,
    sources
      ? `Sources consultées par Nora : ${sources}. Une source consultée n'est pas une obligation de lecture pour l'exécuteur.`
      : `Sources consultées par Nora : aucune source CONSULTED ou VERIFIED enregistrée sur ce tour. Cela n'établit pas l'absence d'une publication.`,
    partialLine || null,
    discoveredLine || null,
    realizationSources.length
      ? `Sources nécessaires à la réalisation : ${realizationSources.join("; ")}`
      : `Sources nécessaires à la réalisation : non distinguées dans cet appel. L'instruction ci-dessus fait foi.`,
    gitLimit,
    mandateNote,
    `Préparer n'autorise pas. Aucun envoi sans décision du Pilote.`,
    `Une perte de propriété du tour n'autorise aucun effet tardif.`,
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

  return materializeStableRestitution({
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
      perimeter: `### Périmètre\n\n${opts?.perimeter?.trim() || inv.constraints.join("\n") || "Non établi"}`,
      capabilitiesAuthority:
        capabilityNeeds.length > 0
          ? `Besoins techniques déclarés : ${capabilityNeeds.join(", ")}. Une capacité déclarée n'est pas une permission accordée.`
          : "Aucun besoin de capacité déclaré. Une capacité configurée n'est pas une permission accordée.",
      stopConditions: uniqueContractClauses([STUDIO_VOLET_STOP, ...missionStops]).join("\n\n"),
      proofsSources: [
        sources
          ? `Sources consultées par Nora : ${sources}. Une consultation n'oblige pas l'exécuteur.`
          : "Aucune source consultée enregistrée sur ce tour. Cela n'établit pas l'absence d'une publication.",
        partialLine,
        discoveredLine,
        realizationSources.length
          ? "Sources nécessaires à la réalisation : reprises dans le tableau de cette version."
          : "Sources nécessaires à la réalisation : voir l'instruction technique.",
      ]
        .filter(Boolean)
        .join("\n\n"),
      ...(realizationSources.length ? { realizationSources } : {}),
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
    stopConditions: uniqueContractClauses([...STUDIO_STOP_GUARANTEES, ...missionStops]),
    reversibilityLimits: uniqueContractClauses([
      ...STUDIO_REVERSIBILITY_GUARANTEES,
      ...missionReversibility,
    ]),
    gitScope: statedScope,
  });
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
  /** C14 — conversational qualification. It does not admit the contract. */
  qualification?: NoraTurnQualification | null;
  /** Parsed tool call. The only admission of a contract preparation. */
  canonicalProduction?: import("./cursor-contract-production-tool").CursorContractProductionArgs | null;
  /** Server fingerprint of the operation already stored on the turn command. */
  admittedFingerprint?: string | null;
  /** Ownership checked inside the version transaction. */
  turnFence?: TurnOwnershipFence | null;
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
  title?: string | null;
  interventionTitle?: string | null;
  realizationSources?: string[] | null;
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
  publicationOps?: PublicationOperation[] | null;
  excludedPublicationOps?: PublicationOperation[] | null;
  branchChoice?: BranchChoice | null;
  baseSha?: string | null;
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
  /** Set when a resumed preparation kept an established Git mandate. Not a permission. */
  mandateNote?: string | null;
  cursorRedispatch: false;
};

async function resolveStatedContractIdentity(input: {
  pilotId: string;
  projectId: string;
  contractKey: string | null;
  contractId: string | null;
}): Promise<{ ok: true; contractKey: string | null } | { ok: false; blockedReason: string }> {
  if (!input.contractId) return { ok: true, contractKey: input.contractKey };
  try {
    const { getTechnicalContract } = await import("@/domains/execution/technical-contract");
    const found = await getTechnicalContract({
      pilotId: input.pilotId,
      projectId: input.projectId,
      contractId: input.contractId,
    });
    if (input.contractKey && input.contractKey !== found.contractKey) {
      return { ok: false, blockedReason: "Références incompatibles — aucune création" };
    }
    return { ok: true, contractKey: found.contractKey };
  } catch {
    return { ok: false, blockedReason: "Contrat introuvable dans ce projet — aucune création" };
  }
}

export async function bridgeNoraTurnToContractPreparation(
  input: NoraContractBridgeInput,
): Promise<NoraContractBridgeResult> {
  const canonical = canonicalContractProduction(input.canonicalProduction);
  const correctiveIntent = canonical?.realizationOperation === "corrective";
  const intentDetected = Boolean(canonical);
  if (!intentDetected || !canonical) {
    return {
      intentDetected: false,
      correctiveIntent: false,
      investigation: null,
      prepared: null,
      blockedReason: null,
      cursorRedispatch: false,
    };
  }

  const unchanged =
    canonical.applicability === "unchanged_applicable" || input.applicability === "unchanged_applicable";
  if (!input.attemptPrepare && !unchanged) {
    return {
      intentDetected,
      correctiveIntent,
      investigation: null,
      prepared: null,
      blockedReason: "Préparation non engagée.",
      cursorRedispatch: false,
    };
  }
  const stated = await resolveStatedContractIdentity({
    pilotId: input.pilotId,
    projectId: input.projectId,
    contractKey: canonical.contractKey ?? input.contractKey ?? null,
    contractId: canonical.contractId ?? input.contractId ?? null,
  });
  if (!stated.ok) {
    return {
      intentDetected,
      correctiveIntent,
      investigation: null,
      prepared: null,
      blockedReason: stated.blockedReason,
      cursorRedispatch: false,
    };
  }
  if (unchanged) {
    const { listTechnicalContracts } = await import("@/domains/execution/technical-contract");
    const listed = await listTechnicalContracts({
      pilotId: input.pilotId,
      projectId: input.projectId,
      ...(stated.contractKey ? { contractKey: stated.contractKey } : {}),
    });
    const inPreparation = stated.contractKey
      ? listed
      : listed.filter((row) => row.preparationId === input.preparationId);
    const keys = [...new Set(inPreparation.map((row) => row.contractKey))];
    const current = keys.length === 1
      ? inPreparation
          .filter((row) => row.contractKey === keys[0])
          .reduce((best, row) => (row.version > best.version ? row : best))
      : null;
    if (!current) {
      return {
        intentDetected,
        correctiveIntent,
        investigation: null,
        prepared: null,
        blockedReason: "Contrat inchangé non identifié — aucune nouvelle version.",
        cursorRedispatch: false,
      };
    }
    return {
      intentDetected,
      correctiveIntent,
      investigation: null,
      prepared: {
        contractId: current.id,
        contractKey: current.contractKey,
        version: current.version,
        fingerprint: current.fingerprint,
        status: current.status,
      },
      blockedReason: null,
      cursorRedispatch: false,
    };
  }
  const acceptanceCriteria = canonical.acceptanceCriteria.filter((item) => item.trim());
  const productionInstruction = canonical.productionInstruction.trim();
  const investigation = createEmptyInvestigation(canonical.desiredOutcome);
  investigation.sources = (input.observedSources ?? []).filter((source) => source.ref?.trim());
  let body = draftBodyFromInvestigation(investigation, {
    title: canonical.title ?? input.title ?? undefined,
    realizationSources: canonical.realizationSources ?? input.realizationSources ?? null,
    instructionFromNora: productionInstruction || undefined,
    instructionExtra: undefined,
    businessCriteria: acceptanceCriteria,
    willDo: canonical.willDo ?? input.willDo,
    willNotDo: canonical.willNotDo ?? input.willNotDo,
    expectedResult: canonical.expectedResult ?? input.expectedResult,
    pilotControl: canonical.pilotControl ?? input.pilotControl,
    mission: canonical.mission ?? input.mission,
    perimeter: canonical.perimeter ?? input.perimeter,
    productionExclusions: canonical.exclusions ?? input.productionExclusions,
    productionRisks: canonical.risks ?? input.productionRisks,
    expectedProofs: canonical.expectedProofs ?? input.expectedProofs,
    capabilitiesNeeded: canonical.capabilitiesNeeded ?? input.capabilitiesNeeded,
    permissionsNeeded: canonical.permissionsNeeded ?? input.permissionsNeeded,
    stopConditions: canonical.stopConditions ?? input.stopConditions,
    reversibilityLimits: canonical.reversibilityLimits ?? input.reversibilityLimits,
    gitNeed: canonical.gitNeed ?? input.gitNeed,
    gitEffect: canonical.gitEffect ?? input.gitEffect,
    repositoryFullName: canonical.repositoryFullName ?? input.repositoryFullName,
    baseRef: canonical.baseRef ?? input.baseRef,
    workBranch: canonical.workBranch ?? input.workBranch,
    publicationOps: canonical.publicationOps ?? input.publicationOps,
    excludedPublicationOps: canonical.excludedPublicationOps ?? input.excludedPublicationOps,
    branchChoice: canonical.branchChoice ?? input.branchChoice,
    baseSha: canonical.baseSha ?? input.baseSha,
  });
  const { resolvePreparationContractKey } = await import(
    "@/domains/execution/realization-continuity"
  );
  const attachedKey = stated.contractKey;
  let resolved: Awaited<ReturnType<typeof resolvePreparationContractKey>>;
  try {
    resolved = await resolvePreparationContractKey({
      pilotId: input.pilotId,
      projectId: input.projectId,
      preparationId: input.preparationId,
      contractKey: attachedKey,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Rattachement refusé";
    return {
      intentDetected,
      correctiveIntent,
      investigation: null,
      prepared: null,
      blockedReason: message,
      cursorRedispatch: false,
    };
  }
  const operation = canonical.realizationOperation ?? input.realizationOperation ?? null;
  const mintedMission = operation === "new_mission" || operation === "same_intervention" || operation === "first";
  if (resolved.ambiguous && !input.originContractId && !attachedKey && !mintedMission) {
    try {
      await appendActivityEvent({
        conversationId: input.conversationId,
        turnCommandId: input.turnCommandId,
        ownerPilotId: input.pilotId,
        phase: "nora.contract.prepare",
        nature: "UNCERTAIN",
        status: "LIMITED",
        summary: "Contrat non identifié — aucune version écrite",
        detail: { operation: `contract-prepare:${input.turnCommandId}` },
        ownerToken: input.ownerToken,
      });
    } catch {
      /* observational */
    }
    return {
      intentDetected,
      correctiveIntent,
      investigation: null,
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
      investigation: null,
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
        investigation: null,
        prepared: null,
        blockedReason: "Effet incertain ou réservé — réconcilier avant une nouvelle réalisation",
        cursorRedispatch: false,
      };
    }
    if (posture === "EXECUTED") {
      return {
        intentDetected,
        correctiveIntent,
        investigation: null,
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
      investigation: null,
      prepared: null,
      blockedReason: null,
      cursorRedispatch: false,
    };
  }
  if (operation === "ambiguous") {
    return {
      intentDetected,
      correctiveIntent,
      investigation: null,
      prepared: null,
      blockedReason: "Finalité ambiguë — aucune création avant clarification",
      cursorRedispatch: false,
    };
  }
  if (operation === "first" && (resolved.contractKey || resolved.ambiguous)) {
    return {
      intentDetected,
      correctiveIntent,
      investigation: null,
      prepared: null,
      blockedReason: "Une mission existe déjà — précisez révision, nouvelle mission ou même intervention",
      cursorRedispatch: false,
    };
  }
  const statedIntervention = input.interventionId ?? canonical.interventionId ?? null;
  const originContractId = canonical.originContractId ?? input.originContractId ?? null;
  const originAttemptId = canonical.originAttemptId ?? input.originAttemptId ?? null;
  let mandateNote: string | null = null;
  let attachedInterventionId: string | null = statedIntervention ?? resolved.interventionId;
  let interventionAct: "attach" | "create" =
    operation === "new_mission" ||
    operation === "first" ||
    (operation === "revise" && !resolved.contractKey && !attachedKey)
      ? "create"
      : "attach";
  if (operation === "same_intervention") {
    const prior = await loadPriorContractContext({
      pilotId: input.pilotId,
      projectId: input.projectId,
      conversationId: input.conversationId,
      workId: input.workId ?? null,
      currentTurnCommandId: input.turnCommandId,
    });
    const attachment = await decideSameInterventionAttachment({
      pilotId: input.pilotId,
      projectId: input.projectId,
      preparationId: input.preparationId,
      statedInterventionId: statedIntervention,
      originContractId,
      originAttemptId,
      contractKeyInterventionId: attachedKey ? resolved.interventionId : null,
      preparationInterventionId: attachedKey ? null : resolved.interventionId,
      rememberedInterventionId: prior.unresolvedContradiction ? null : prior.interventionId,
      unresolvedContradiction: prior.unresolvedContradiction,
    });
    if (!attachment.ok) {
      return {
        intentDetected,
        correctiveIntent,
        investigation: null,
        prepared: null,
        blockedReason: attachment.reason,
        cursorRedispatch: false,
      };
    }
    attachedInterventionId = attachment.interventionId;
    interventionAct = "attach";
    const consolidated = consolidateResumedPreparation({
      current: canonical,
      prior: prior.production,
      currentInterventionId: attachment.interventionId,
      priorInterventionId: prior.interventionId,
    });
    mandateNote = consolidated.mandateNote;
    if (consolidated.resumed) {
      const source = consolidated.production;
      body = draftBodyFromInvestigation(investigation, {
        title: source.title ?? input.title ?? undefined,
        realizationSources: source.realizationSources ?? null,
        instructionFromNora: source.productionInstruction,
        businessCriteria: source.acceptanceCriteria,
        willDo: source.willDo,
        willNotDo: source.willNotDo,
        expectedResult: source.expectedResult,
        pilotControl: source.pilotControl,
        mission: source.mission,
        perimeter: source.perimeter,
        productionExclusions: source.exclusions,
        productionRisks: source.risks,
        expectedProofs: source.expectedProofs,
        capabilitiesNeeded: source.capabilitiesNeeded,
        permissionsNeeded: source.permissionsNeeded,
        stopConditions: source.stopConditions,
        reversibilityLimits: source.reversibilityLimits,
        gitNeed: source.gitNeed,
        gitEffect: source.gitEffect,
        repositoryFullName: source.repositoryFullName,
        baseRef: source.baseRef,
        workBranch: source.workBranch,
        publicationOps: source.publicationOps,
        excludedPublicationOps: source.excludedPublicationOps,
        branchChoice: source.branchChoice,
        baseSha: source.baseSha,
      });
    }
  }
  if ((operation === "corrective" || correctiveIntent) && input.originContractId && !input.originAttemptId) {
    return {
      intentDetected,
      correctiveIntent,
      investigation: null,
      prepared: null,
      blockedReason: "Tentative d'origine requise — aucune filiation inventée",
      cursorRedispatch: false,
    };
  }
  const mintedKey = `rctr_${input.turnCommandId}`;
  let key = attachedKey
    ? attachedKey
    : operation === "corrective"
      ? mintedKey
      : input.originAttemptId && (correctiveIntent || input.originContractId)
        ? `rctr_${input.originAttemptId}`
        : operation === "new_mission" || operation === "same_intervention"
          ? mintedKey
          : operation === "first" || (operation === "revise" && !resolved.contractKey)
            ? `rctr_${input.workId ?? input.preparationId}`
            : (resolved.contractKey ?? `rctr_${input.preparationId}`);
  if (operation === "revise") {
    const { listTechnicalContracts } = await import("@/domains/execution/technical-contract");
    const versions = await listTechnicalContracts({
      pilotId: input.pilotId,
      projectId: input.projectId,
      contractKey: key,
    });
    if (versions.length === 0 && attachedKey?.trim()) {
      return {
        intentDetected,
        correctiveIntent,
        investigation: null,
        prepared: null,
        blockedReason: "Révision d'une clé inexistante — aucune création",
        cursorRedispatch: false,
      };
    }
  }
  if (operation === "new_mission" || operation === "same_intervention") {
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
      detail: { operation: `contract-prepare:${input.turnCommandId}` },
      ownerToken: input.ownerToken,
    });
  } catch {
    /* observational */
  }

  try {
    const created = await prepareTechnicalContractFromNora({
      pilotId: input.pilotId,
      projectId: input.projectId,
      preparationId: input.preparationId,
      contractKey: key,
      body,
      sourceTurnCommandId: input.sourceTurnCommandId ?? input.turnCommandId,
      recordInvestigation: false,
      cognitiveWorkId: input.workId ?? null,
      cognitiveRevision: input.workRevision ?? null,
      continuityOperationId: input.turnCommandId,
      turnFence: input.turnFence,
      admittedFingerprint: input.admittedFingerprint,
      interventionAct,
      interventionTitle:
        interventionAct === "create"
          ? (canonical.interventionTitle ?? input.interventionTitle ?? null)
          : null,
      interventionId:
        operation === "new_mission" || operation === "first"
          ? null
          : operation === "same_intervention"
            ? attachedInterventionId
            : input.originContractId
              ? null
              : attachedInterventionId,
      correctsContractId: operation === "same_intervention" ? null : (input.originContractId ?? null),
      originAttemptId: operation === "same_intervention" ? null : (input.originAttemptId ?? null),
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
        detail: { operation: `contract-prepare:${input.turnCommandId}` },
        ownerToken: input.ownerToken,
      });
    } catch {
      /* observational */
    }
    if (created.applicable === false) {
      return {
        intentDetected,
        correctiveIntent,
        investigation: null,
        prepared: null,
        blockedReason: `Opération déjà résolue par ${created.contractId} v${created.version}, qui n'est plus la version applicable`,
        cursorRedispatch: false,
      };
    }
    return {
      intentDetected,
      correctiveIntent,
      investigation: null,
      prepared: {
        contractId: created.contractId,
        contractKey: created.contractKey,
        version: created.version,
        fingerprint: created.fingerprint,
        status: created.status,
      },
      blockedReason: null,
      mandateNote,
      cursorRedispatch: false,
    };
  } catch (e) {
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
        detail: { operation: `contract-prepare:${input.turnCommandId}` },
        ownerToken: input.ownerToken,
      });
    } catch {
      /* observational */
    }
    return {
      intentDetected,
      correctiveIntent,
      investigation: null,
      prepared: null,
      blockedReason: msg,
      cursorRedispatch: false,
    };
  }
}
