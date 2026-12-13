import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { projects, technicalContracts } from "@/db/schema";
import { StudioError } from "@/lib/http-errors";
import { gitMandateProjectionLines } from "./git-mandate";
import type { TechnicalContractBody } from "./types";
import {
  instructionFingerprint,
  technicalContractFingerprint,
} from "./technical-contract-fingerprint";
import { persistRealizationContractVersion } from "./realization-continuity";
import { restitutionBlockedReasons } from "./restitution-obligations";
import { inspectedRestitutionFormat } from "./restitution-format";

export {
  instructionFingerprint,
  isMaterialContractChange,
  technicalContractFingerprint,
} from "./technical-contract-fingerprint";

export type ContractReadiness = {
  documentComplete: boolean;
  sourcesSufficient: boolean;
  unknownRestrictions: string[];
  blockedReasons: string[];
  ready: boolean;
};

export function assertContractBodyComplete(body: TechnicalContractBody): void {
  const e = body.engagements;
  if (!e?.willDo?.trim() || !e.willNotDo?.trim() || !e.expectedResult?.trim() || !e.pilotControl?.trim()) {
    throw new StudioError("INVALID_REQUEST", "Quatre engagements incomplets", { exposeMessage: true });
  }
  const v = body.volets;
  if (
    !v?.mission?.trim() ||
    !v.perimeter?.trim() ||
    !v.capabilitiesAuthority?.trim() ||
    !v.stopConditions?.trim() ||
    !v.proofsSources?.trim() ||
    !v.integrity?.trim()
  ) {
    throw new StudioError("INVALID_REQUEST", "Six volets incomplets", { exposeMessage: true });
  }
  if (!body.instructionText || body.instructionText.length === 0) {
    throw new StudioError("INVALID_REQUEST", "Instruction technique vide", { exposeMessage: true });
  }
  if (body.instructionText.includes("\u0000")) {
    throw new StudioError("INVALID_REQUEST", "Instruction technique invalide", { exposeMessage: true });
  }
  if (!Array.isArray(body.reversibilityLimits)) {
    throw new StudioError("INVALID_REQUEST", "reversibilityLimits requis", { exposeMessage: true });
  }
}

/**
 * Document completeness ≠ authorization readiness.
 * READY requires no unknown determinant restrictions and an explicit readiness gate.
 */
/** Deterministic assembly of one persisted version. It does not call a model. */
export function projectIntegralContract(input: {
  contractId: string;
  contractKey: string;
  version: number;
  fingerprint: string;
  status: string;
  interventionId: string | null;
  correctsContractId?: string | null;
  originAttemptId?: string | null;
  body: TechnicalContractBody;
}): string {
  const gitLines = gitMandateProjectionLines(input.body.gitScope);
  const lines = [
    `# ${input.body.title}`,
    "",
    `- Contrat : ${input.contractId}`,
    `- Clé : ${input.contractKey}`,
    `- Version : ${input.version}`,
    `- Intervention : ${input.interventionId ?? "non rattachée"}`,
    `- Corrige : ${input.correctsContractId ?? "aucune"}`,
    `- Tentative d'origine : ${input.originAttemptId ?? "aucune"}`,
    `- Empreinte : ${input.fingerprint}`,
    `- État : ${input.status}`,
    "",
    "## Engagements",
    "",
    `Ce qui sera fait : ${input.body.engagements.willDo}`,
    `Ce qui ne sera pas fait : ${input.body.engagements.willNotDo}`,
    `Résultat attendu : ${input.body.engagements.expectedResult}`,
    `Contrôle du Pilote : ${input.body.engagements.pilotControl}`,
    "",
    "## Volets",
    "",
    `Mission : ${input.body.volets.mission}`,
    `Périmètre : ${input.body.volets.perimeter}`,
    `Capacités et autorité : ${input.body.volets.capabilitiesAuthority}`,
    `STOP : ${input.body.volets.stopConditions}`,
    `Preuves et sources : ${input.body.volets.proofsSources}`,
    `Intégrité : ${input.body.volets.integrity}`,
    "",
    "## Instruction technique exacte",
    "",
    "Ce chapitre est le champ d'instruction. Il n'est pas, à lui seul, le contrat intégral ni la transmission de la tentative.",
    "",
    input.body.instructionText,
    "",
    "## Critères",
    "",
    ...input.body.acceptance.criteria.map((criterion) => `- ${criterion}`),
    "",
    "## Preuves attendues",
    "",
    ...input.body.acceptance.expectedProofs.map((item) => `- ${item}`),
    "",
    "## Obligations de restitution",
    "",
    ...(input.body.acceptance.commonObligations
      ? [
          `- ${input.body.acceptance.commonObligations.sdkReport}`,
          `- ${input.body.acceptance.commonObligations.reviewHandoff}`,
          `- ${input.body.acceptance.commonObligations.gitProductions}`,
          ...(input.body.acceptance.commonObligations.formatVersion === "v1" ||
          input.body.acceptance.commonObligations.restitutionFormatText
            ? [inspectedRestitutionFormat(input.body.acceptance.commonObligations.restitutionFormatText)]
            : []),
        ]
      : ["- Aucune obligation commune n'est enregistrée sur cette version."]),
    "",
    "## Exclusions",
    "",
    ...input.body.exclusions.map((item) => `- ${item}`),
    "",
    "## Risques",
    "",
    ...input.body.risks.map((item) => `- ${item}`),
    "",
    "## Exécuteur",
    "",
    `Type : ${input.body.executor.kind}`,
    ...input.body.executor.capabilities.map((item) => `- Capacité nécessaire : ${item}`),
    ...input.body.executor.permissionsNeeded.map((item) => `- Permission nécessaire : ${item}`),
    "",
    "## STOP",
    "",
    ...input.body.stopConditions.map((item) => `- ${item}`),
    "",
    "## Réversibilité",
    "",
    ...input.body.reversibilityLimits.map((item) => `- ${item}`),
    "",
    "## Git",
    "",
    ...gitLines,
  ];
  return lines.join("\n");
}

/** Exact bytes handed to the adapter. The fingerprint is stored beside them, not inside them. */
export function projectCursorTransmission(input: {
  contractMarkdown: string;
  attemptId: string;
  pilotId: string;
  projectId: string;
  mode: string;
  workspaceCwd: string;
  decisionId: string | null;
  qualificationRef: string | null;
  /**
   * True only after Studio has verified the human decision for this exact version.
   * The decision identifier alone is not that verification.
   */
  executionConfirmed?: boolean;
}): string {
  const authority = input.executionConfirmed
    ? [
        "Le Pilote a confirmé l'exécution de cette version exacte du contrat.",
        "La condition d'autorisation préalable est satisfaite pour les opérations prévues par ce contrat.",
        "Les exclusions, restrictions et conditions d'arrêt restent applicables.",
        "Cette confirmation n'élargit pas le mandat et n'autorise aucune opération absente du contrat.",
      ].join(" ")
    : "Aucune confirmation d'exécution n'est établie pour cette projection. Elle n'autorise aucun effet.";
  return [
    input.contractMarkdown,
    "",
    "## Lancement",
    "",
    `- Tentative : ${input.attemptId}`,
    `- Pilote : ${input.pilotId}`,
    `- Projet : ${input.projectId}`,
    `- Mode : ${input.mode}`,
    `- Workspace : ${input.workspaceCwd}`,
    `- Décision : ${input.decisionId ?? "non enregistrée"}`,
    `- Qualification : ${input.qualificationRef ?? "non citée"}`,
    "",
    "Ces métadonnées identifient la tentative. Elles ne modifient pas la mission.",
    authority,
    "Publie le Review Handoff sur Git dans le mandat autorisé, même si aucun livrable projet n'est produit. Dans le rapport, indique sa référence réelle dans un bloc ```sfia-git-piece avec repository, commit (40 caractères hexadécimaux), path et role: review-handoff. Pour chaque livrable projet réellement publié, ajoute un bloc distinct avec repository, commit et path, sans role: review-handoff. Ne déclare qu'une référence établie. Un fichier seulement local n'est pas une publication. Si une publication est impossible, n'invente pas de bloc : indique l'impossibilité et son motif.",
  ].join("\n");
}

export function evaluateContractReadiness(input: {
  body: TechnicalContractBody;
  unknownRestrictions?: string[];
  sourcesSufficient?: boolean;
}): ContractReadiness {
  const unknownRestrictions = (input.unknownRestrictions ?? []).filter((r) => r.trim());
  const documentComplete = (() => {
    try {
      assertContractBodyComplete(input.body);
      return true;
    } catch {
      return false;
    }
  })();
  const sourcesSufficient = input.sourcesSufficient !== false;
  const blockedReasons: string[] = [];
  if (!documentComplete) blockedReasons.push("DOCUMENT_INCOMPLETE");
  const established = (value: string | null | undefined) => {
    const text = value?.trim() ?? "";
    return text.length > 0 && text !== "Non établi" && text !== "Mission de réalisation non établie";
  };
  if (
    !established(input.body.engagements.willDo) ||
    !established(input.body.engagements.expectedResult) ||
    !established(input.body.volets.mission)
  ) {
    blockedReasons.push("CONTRACT_NOT_ESTABLISHED");
  }
  if (!input.body.acceptance.criteria.some((criterion) => established(criterion))) {
    blockedReasons.push("CRITERIA_ABSENT");
  }
  if (!sourcesSufficient) blockedReasons.push("SOURCES_INSUFFICIENT");
  blockedReasons.push(...restitutionBlockedReasons(input.body));
  if (unknownRestrictions.length > 0) {
    blockedReasons.push(`UNKNOWN_RESTRICTIONS:${unknownRestrictions.join(",")}`);
  }
  return {
    documentComplete,
    sourcesSufficient,
    unknownRestrictions,
    blockedReasons,
    ready: blockedReasons.length === 0,
  };
}

async function assertProject(pilotId: string, projectId: string) {
  const p = (
    await db
      .select({ id: projects.id })
      .from(projects)
      .where(and(eq(projects.id, projectId), eq(projects.ownerPilotId, pilotId)))
      .limit(1)
  )[0];
  if (!p) throw new StudioError("NOT_FOUND", "Projet introuvable");
}

export async function createTechnicalContract(input: {
  pilotId: string;
  projectId: string;
  preparationId?: string | null;
  contractKey: string;
  body: TechnicalContractBody;
  sourceTurnCommandId?: string | null;
  supersedesContractId?: string | null;
  /** When false or omitted with unknowns → DRAFT even if document is complete. */
  markReady?: boolean;
  unknownRestrictions?: string[];
  sourcesSufficient?: boolean;
  cognitiveWorkId?: string | null;
  cognitiveRevision?: number | null;
  /** Server-owned replay key. The same operation returns the same version. */
  continuityOperationId?: string | null;
  /** Exact predecessor the caller believes is current. Stale ids conflict. */
  basedOnContractId?: string | null;
  interventionId?: string | null;
  interventionTitle?: string | null;
  interventionObjective?: string | null;
  /** Distinct contract being corrected. Not a version successor. */
  correctsContractId?: string | null;
  originAttemptId?: string | null;
  interventionAct?: "attach" | "create";
  turnFence?: import("@/domains/conversation/turn-command").TurnOwnershipFence | null;
  admittedFingerprint?: string | null;
}) {
  await assertProject(input.pilotId, input.projectId);
  assertContractBodyComplete(input.body);
  const readiness = evaluateContractReadiness({
    body: input.body,
    unknownRestrictions: input.unknownRestrictions,
    sourcesSufficient: input.sourcesSufficient,
  });
  // Explicit markReady required for READY — syntax alone never promotes.
  const status = input.markReady === true && readiness.ready ? "READY" : "DRAFT";
  if (input.markReady === true && !readiness.ready) {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      `Contrat non prêt: ${readiness.blockedReasons.join("; ")}`,
      { exposeMessage: true },
    );
  }

  const fingerprint = technicalContractFingerprint(input.body);
  const stored = await persistRealizationContractVersion({
    pilotId: input.pilotId,
    projectId: input.projectId,
    preparationId: input.preparationId,
    contractKey: input.contractKey,
    body: input.body,
    fingerprint,
    status,
    readiness,
    sourceTurnCommandId: input.sourceTurnCommandId,
    cognitiveWorkId: input.cognitiveWorkId,
    cognitiveRevision: input.cognitiveRevision,
    continuityOperationId: input.continuityOperationId,
    basedOnContractId: input.basedOnContractId ?? input.supersedesContractId,
    interventionId: input.interventionId,
    interventionAct: input.interventionAct ?? (input.interventionId ? "attach" : "create"),
    interventionTitle: input.interventionTitle,
    interventionObjective: input.interventionObjective,
    correctsContractId: input.correctsContractId,
    originAttemptId: input.originAttemptId,
    turnFence: input.turnFence,
    admittedFingerprint: input.admittedFingerprint,
  });
  return { ...stored, readiness: stored.readiness ?? readiness };
}

/** Promote DRAFT → READY after D3/D6 sufficiency re-check. */
export async function markTechnicalContractReady(input: {
  pilotId: string;
  projectId: string;
  contractId: string;
  unknownRestrictions?: string[];
  sourcesSufficient?: boolean;
}) {
  const row = await getTechnicalContract(input);
  const readiness = evaluateContractReadiness({
    body: row.body,
    unknownRestrictions: input.unknownRestrictions,
    sourcesSufficient: input.sourcesSufficient,
  });
  if (!readiness.ready) {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      `Promotion READY refusée: ${readiness.blockedReasons.join("; ")}`,
      { exposeMessage: true },
    );
  }
  // Recompute fingerprint from persisted body — refuse if storage drifted.
  const recomputed = technicalContractFingerprint(row.body);
  if (recomputed !== row.fingerprint) {
    throw new StudioError(
      "REQUIRES_REQUALIFICATION",
      "Empreinte ≠ représentation persistée — nouvelle version requise",
      { exposeMessage: true },
    );
  }
  const { commitContractReady } = await import("./realization-continuity");
  await commitContractReady({
    pilotId: input.pilotId,
    projectId: input.projectId,
    contractId: input.contractId,
    expectedFingerprint: row.fingerprint,
    readinessJson: JSON.stringify(readiness),
    wasReady: false,
  });
  return { contractId: input.contractId, status: "READY" as const, readiness, fingerprint: row.fingerprint };
}

export async function getTechnicalContract(input: {
  pilotId: string;
  projectId: string;
  contractId: string;
  reader?: Pick<typeof db, "select">;
}) {
  const reader = input.reader ?? db;
  if (!input.reader) await assertProject(input.pilotId, input.projectId);
  const row = (
    await reader
      .select()
      .from(technicalContracts)
      .where(
        and(
          eq(technicalContracts.id, input.contractId),
          eq(technicalContracts.projectId, input.projectId),
          eq(technicalContracts.pilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (!row) throw new StudioError("NOT_FOUND", "Contrat technique introuvable");
  return technicalContractFromRow(row);
}

export async function listTechnicalContracts(input: {
  pilotId: string;
  projectId: string;
  contractKey?: string;
}) {
  await assertProject(input.pilotId, input.projectId);
  const rows = await db
    .select()
    .from(technicalContracts)
    .where(
      and(
        eq(technicalContracts.projectId, input.projectId),
        eq(technicalContracts.pilotId, input.pilotId),
        ...(input.contractKey
          ? [eq(technicalContracts.contractKey, input.contractKey)]
          : []),
      ),
    )
    .orderBy(desc(technicalContracts.createdAt));
  return rows.map(technicalContractFromRow);
}

export function technicalContractFromRow(row: typeof technicalContracts.$inferSelect) {
  const body: TechnicalContractBody = {
    title: row.title,
    engagements: JSON.parse(row.engagementsJson) as TechnicalContractBody["engagements"],
    volets: JSON.parse(row.voletsJson) as TechnicalContractBody["volets"],
    instructionText: row.instructionText,
    risks: JSON.parse(row.risksJson || "[]") as string[],
    exclusions: JSON.parse(row.exclusionsJson || "[]") as string[],
    acceptance: JSON.parse(row.acceptanceJson || "{}") as TechnicalContractBody["acceptance"],
    executor: JSON.parse(row.executorJson || "{}") as TechnicalContractBody["executor"],
    stopConditions: JSON.parse(row.stopConditionsJson || "[]") as string[],
    reversibilityLimits: JSON.parse(row.reversibilityLimitsJson || "[]") as string[],
    gitScope: row.gitScopeJson
      ? (JSON.parse(row.gitScopeJson) as TechnicalContractBody["gitScope"])
      : null,
  };
  let readiness: ContractReadiness | null = null;
  if (row.readinessJson) {
    try {
      readiness = JSON.parse(row.readinessJson) as ContractReadiness;
    } catch {
      readiness = null;
    }
  }
  return {
    id: row.id,
    contractKey: row.contractKey,
    version: row.version,
    fingerprint: row.fingerprint,
    instructionFingerprint: instructionFingerprint(row.instructionText),
    status: row.status,
    preparationId: row.preparationId,
    cognitiveWorkId: row.cognitiveWorkId ?? null,
    cognitiveRevision: row.cognitiveRevision ?? null,
    interventionId: row.interventionId ?? null,
    interventionAttachment: row.interventionId ? "QUALIFIED" : "UNQUALIFIED_HISTORICAL",
    supersedesContractId: row.supersedesContractId ?? null,
    correctsContractId: row.correctsContractId ?? null,
    originAttemptId: row.originAttemptId ?? null,
    body,
    readiness,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}
