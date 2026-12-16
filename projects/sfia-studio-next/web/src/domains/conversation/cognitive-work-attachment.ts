/**
 * Exclusive attachment probe.
 * It qualifies the relation between a new request and existing works.
 * It does not answer the request and it does not carry investigation tools.
 */
import { z } from "zod";
import {
  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
  unavailableQualification,
  type NoraTurnQualification,
} from "./semantic-qualification";

export const ATTACHMENT_RELATIONS = [
  "CONTINUE",
  "INDEPENDENT",
  "CLARIFY",
  "MATERIAL_CHANGE",
  "UNRELATED",
] as const;

export type AttachmentRelation = (typeof ATTACHMENT_RELATIONS)[number];

export const AttachmentDecisionSchema = z.object({
  relation: z.enum(ATTACHMENT_RELATIONS),
  proposedCognitiveWorkId: z.string().min(1).max(128).nullish(),
});

export const ATTACHMENT_PROBE_INSTRUCTIONS = [
  "Tu qualifies uniquement la relation entre la demande du Pilote et les travaux candidats.",
  "Tu ne réponds pas à la demande. Tu ne recherches rien. Tu ne lis aucun document ni dépôt.",
  "Tu ne proposes pas de traitement, de synthèse, de lien, ni de reprise métier.",
  "Tu n'as aucun outil. Leur absence ne signifie pas que la capacité est indisponible pour le traitement ultérieur.",
  "Le seul champ de relation est relation.",
  "relation=CONTINUE si la demande poursuit clairement un travail candidat sans exiger une nouvelle enveloppe.",
  "relation=INDEPENDENT si c'est une demande nouvelle.",
  "relation=MATERIAL_CHANGE si l'objectif change assez pour une nouvelle enveloppe, y compris une production documentaire gouvernée capitalisant des acquis antérieurs.",
  "relation=UNRELATED si la demande ne concerne pas les travaux candidats.",
  "relation=CLARIFY seulement si la relation reste réellement ambiguë.",
  "proposedCognitiveWorkId : pour CONTINUE, le travail à poursuivre ; pour MATERIAL_CHANGE, le travail source dont capitaliser les acquis sans reprendre son enveloppe.",
  "Si aucun identifiant ne s'applique, omets proposedCognitiveWorkId ou envoie null. N'invente pas d'identifiant.",
  "N'émets pas cognitiveWorkRelation. Ce nom appartient à un autre contrat.",
].join("\n");

export const ATTACHMENT_PROBE_CANDIDATE_CONTRACT = [
  "Contrat exclusif : relation=CONTINUE|INDEPENDENT|CLARIFY|MATERIAL_CHANGE|UNRELATED.",
  "proposedCognitiveWorkId pour relation=CONTINUE ou MATERIAL_CHANGE (source d'acquis), jamais pour INDEPENDENT ni UNRELATED.",
  "Omets proposedCognitiveWorkId, ou envoie null, s'il n'y a pas d'identifiant.",
  "N'émets pas cognitiveWorkRelation.",
].join("\n");

export const ATTACHMENT_TECHNICAL_LIMIT =
  "Je n'ai pas pu qualifier le rattachement de cette demande, pour une raison technique. Aucun travail ouvert n'a été modifié. Aucune recherche ni lecture n'a été lancée. Vous pouvez reprendre la demande telle quelle.";

export const ATTACHMENT_SEMANTIC_CLARIFY =
  "Je ne peux pas déterminer si cette demande poursuit un travail déjà ouvert ou si elle est indépendante. Aucun travail n'a été modifié. Choisissez une poursuite, ou un traitement indépendant.";

export function attachmentDecisionFromOutput(value: unknown): {
  relation: AttachmentRelation;
  proposedCognitiveWorkId?: string;
} | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const record = value as Record<string, unknown>;
  if ("cognitiveWorkRelation" in record && !("relation" in record)) return null;
  const parsed = AttachmentDecisionSchema.safeParse(value);
  if (!parsed.success) return null;
  const proposed = parsed.data.proposedCognitiveWorkId;
  if (proposed == null || proposed === "") {
    return { relation: parsed.data.relation };
  }
  return { relation: parsed.data.relation, proposedCognitiveWorkId: proposed };
}

export function qualifiedAttachment(input: {
  relation: AttachmentRelation;
  proposedCognitiveWorkId?: string;
}): NoraTurnQualification {
  return {
    ...unavailableQualification("ATTACHMENT_RELATION"),
    status: "QUALIFIED",
    clarifications: [],
    replyDraft: "",
    cognitiveWorkRelation: input.relation,
    proposedCognitiveWorkId: input.proposedCognitiveWorkId,
    intents: [],
  };
}

export type AttachmentResumeContext = {
  projectId?: string | null;
  preparationId?: string | null;
  /** Set from full preparation catalog — COMPLETE project works count even if not in an active slice. */
  hasProjectScopedWork?: boolean;
};

/**
 * Prep-only OPEN works without project_id stay valid while the preparation is still sas-only.
 * Once at least one project-scoped work exists for the active project, stale prep-only OPEN
 * orphans must not be offered as resume targets (Atlas cgw_6705c715 class).
 */
export function preparationHasProjectScopedWork(
  works: Array<{ projectId?: string | null; preparationId?: string }>,
  projectId: string | null | undefined,
  preparationId?: string | null,
): boolean {
  const project = projectId?.trim() || null;
  if (!project) return false;
  return works.some(
    (work) =>
      work.projectId === project &&
      (!preparationId || !work.preparationId || work.preparationId === preparationId),
  );
}

export function buildAttachmentResumeContext(
  works: Array<{ projectId?: string | null; preparationId?: string }>,
  input: { projectId?: string | null; preparationId: string },
): AttachmentResumeContext {
  const projectId = input.projectId?.trim() || null;
  return {
    projectId,
    preparationId: input.preparationId,
    hasProjectScopedWork: preparationHasProjectScopedWork(works, projectId, input.preparationId),
  };
}

const ACTIVE_ATTACHMENT_STATUSES = new Set(["OPEN", "RUNNING", "SUSPENDED"]);

/** Active-only slice, with project orphan rule computed from the full preparation catalog. */
export function activeWorksEligibleForAttachmentResume<
  T extends { id: string; status: string; projectId?: string | null },
>(catalogWorks: T[], ctx: AttachmentResumeContext): T[] {
  const active = catalogWorks.filter((work) => ACTIVE_ATTACHMENT_STATUSES.has(work.status));
  return filterWorksEligibleForAttachmentResume(active, ctx) as T[];
}

export function filterWorksEligibleForAttachmentResume(
  works: Array<{ id: string; status: string; projectId?: string | null }>,
  ctx: AttachmentResumeContext,
): Array<{ id: string; status: string; objective?: string | null; projectId?: string | null }> {
  const projectId = ctx.projectId?.trim() || null;
  if (!projectId) return works;
  const hasProjectScoped =
    ctx.hasProjectScopedWork ?? works.some((work) => work.projectId === projectId);
  return works.filter((work) => {
    if (work.projectId === projectId) return true;
    if (work.projectId && work.projectId !== projectId) return false;
    if (!hasProjectScoped) return true;
    return work.status !== "OPEN";
  });
}

/** Resume / claim target must pass project-scoped eligibility, not only id equality. */
export function findWorkEligibleForAttachmentResume<
  T extends { id: string; status: string; projectId?: string | null; preparationId?: string },
>(
  works: T[],
  workId: string,
  ctx: AttachmentResumeContext,
): T | null {
  const hit = works.find((work) => work.id === workId);
  if (!hit) return null;
  if (ctx.preparationId && hit.preparationId !== ctx.preparationId) return null;
  const eligible = filterWorksEligibleForAttachmentResume(works, ctx);
  if (!eligible.some((work) => work.id === workId)) return null;
  return hit;
}

/** B4 provenance parent must stay inside preparation and project scope. */
export function resolveProvenanceParentId(
  works: Array<{ id: string; preparationId?: string; projectId?: string | null }>,
  parentId: string | null | undefined,
  ctx: AttachmentResumeContext,
): string | null {
  const trimmed = parentId?.trim() || null;
  if (!trimmed) return null;
  const hit = works.find((work) => work.id === trimmed);
  if (!hit) return null;
  if (ctx.preparationId && hit.preparationId !== ctx.preparationId) return null;
  if (ctx.projectId && hit.projectId && hit.projectId !== ctx.projectId) return null;
  return hit.id;
}

/** Full qualification overrides probe-only relation fields when both exist. */
export function mergeQualificationForAttachment(
  probe: NoraTurnQualification | null | undefined,
  full: NoraTurnQualification | null | undefined,
): NoraTurnQualification | null {
  if (!full && !probe) return null;
  if (!probe) return full ?? null;
  if (!full) return probe;
  return {
    ...full,
    cognitiveWorkRelation: full.cognitiveWorkRelation ?? probe.cognitiveWorkRelation,
    proposedCognitiveWorkId: full.proposedCognitiveWorkId ?? probe.proposedCognitiveWorkId,
  };
}

export function attachmentResumeChoices(input: {
  userText: string;
  works: Array<{ id: string; status: string; objective?: string | null; projectId?: string | null }>;
  catalogWorks?: Array<{ id: string; status: string; projectId?: string | null; preparationId?: string }>;
  projectId?: string | null;
  preparationId?: string | null;
}): NonNullable<NoraTurnQualification["continueChoices"]> {
  const text = input.userText.trim();
  if (!text) return [];
  const catalog = input.catalogWorks ?? input.works;
  const ctx = buildAttachmentResumeContext(catalog, {
    projectId: input.projectId,
    preparationId: input.preparationId ?? "",
  });
  const eligible = filterWorksEligibleForAttachmentResume(input.works, ctx);
  const choices: NonNullable<NoraTurnQualification["continueChoices"]> = [
    {
      id: "attach_independent",
      label: "Traiter cette demande indépendamment",
      transmitText: text,
      forceNewCognitiveWork: true,
    },
  ];
  for (const work of eligible) {
    if (choices.length >= 6) break;
    if (work.status !== "OPEN" && work.status !== "RUNNING" && work.status !== "SUSPENDED") {
      continue;
    }
    const title = (work.objective || "Travail ouvert").trim().replace(/\s+/g, " ");
    choices.push({
      id: `attach_${work.id.slice(-12)}`,
      label: `Poursuivre : ${title.slice(0, 80)}`,
      transmitText: text,
      cognitiveWorkId: work.id,
    });
  }
  return choices;
}

export function attachmentLimitQualification(input: {
  userText: string;
  works: Array<{ id: string; status: string; objective?: string | null; projectId?: string | null }>;
  catalogWorks?: Array<{ id: string; status: string; projectId?: string | null; preparationId?: string }>;
  projectId?: string | null;
  preparationId?: string | null;
  kind: "technical" | "clarify";
}): NoraTurnQualification {
  return {
    ...unavailableQualification(
      input.kind === "clarify" ? "ATTACHMENT_CLARIFY" : "ATTACHMENT_TECHNICAL",
    ),
    status: input.kind === "clarify" ? "NEEDS_CLARIFICATION" : "UNAVAILABLE",
    schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
    workDisposition: "AWAIT_PILOT",
    cognitiveWorkRelation: input.kind === "clarify" ? "CLARIFY" : undefined,
    intents: [],
    replyDraft:
      input.kind === "clarify"
        ? ATTACHMENT_SEMANTIC_CLARIFY
        : ATTACHMENT_TECHNICAL_LIMIT,
    continueChoices: attachmentResumeChoices({
      userText: input.userText,
      works: input.works,
      catalogWorks: input.catalogWorks,
      projectId: input.projectId,
      preparationId: input.preparationId,
    }),
  };
}
