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
  proposedCognitiveWorkId: z.string().min(1).max(128).optional(),
});

export const ATTACHMENT_PROBE_INSTRUCTIONS = [
  "Tu qualifies uniquement la relation entre la demande du Pilote et les travaux candidats.",
  "Tu ne réponds pas à la demande. Tu ne recherches rien. Tu ne lis aucun document ni dépôt.",
  "Tu ne proposes pas de traitement, de synthèse, de lien, ni de reprise métier.",
  "Tu n'as aucun outil. Leur absence ne signifie pas que la capacité est indisponible pour le traitement ultérieur.",
  "Relation : CONTINUE si la demande poursuit clairement un travail candidat.",
  "INDEPENDENT si c'est une demande nouvelle.",
  "MATERIAL_CHANGE si l'objectif change assez pour une nouvelle enveloppe.",
  "UNRELATED si la demande ne concerne pas les travaux candidats.",
  "CLARIFY seulement si la relation reste réellement ambiguë.",
  "proposedCognitiveWorkId : l'identifiant candidat lorsque CONTINUE vise un travail précis. Omettre sinon.",
  "N'invente pas d'identifiant.",
].join("\n");

export const ATTACHMENT_TECHNICAL_LIMIT =
  "Je n'ai pas pu qualifier le rattachement de cette demande, pour une raison technique. Aucun travail ouvert n'a été modifié. Aucune recherche ni lecture n'a été lancée. Vous pouvez reprendre la demande telle quelle.";

export const ATTACHMENT_SEMANTIC_CLARIFY =
  "Je ne peux pas déterminer si cette demande poursuit un travail déjà ouvert ou si elle est indépendante. Aucun travail n'a été modifié. Choisissez une poursuite, ou un traitement indépendant.";

export function attachmentDecisionFromOutput(value: unknown): {
  relation: AttachmentRelation;
  proposedCognitiveWorkId?: string;
} | null {
  const parsed = AttachmentDecisionSchema.safeParse(value);
  if (!parsed.success) return null;
  return parsed.data;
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

export function attachmentResumeChoices(input: {
  userText: string;
  works: Array<{ id: string; status: string; objective?: string | null }>;
}): NonNullable<NoraTurnQualification["continueChoices"]> {
  const text = input.userText.trim().slice(0, 2000);
  if (!text) return [];
  const choices: NonNullable<NoraTurnQualification["continueChoices"]> = [
    {
      id: "attach_independent",
      label: "Traiter cette demande indépendamment",
      transmitText: text,
      forceNewCognitiveWork: true,
    },
  ];
  for (const work of input.works) {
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
  works: Array<{ id: string; status: string; objective?: string | null }>;
  kind: "technical" | "clarify";
}): NoraTurnQualification {
  const text =
    input.kind === "clarify" ? ATTACHMENT_SEMANTIC_CLARIFY : ATTACHMENT_TECHNICAL_LIMIT;
  return {
    ...unavailableQualification(
      input.kind === "clarify" ? "ATTACHMENT_CLARIFY" : "ATTACHMENT_TECHNICAL",
      text,
    ),
    status: input.kind === "clarify" ? "NEEDS_CLARIFICATION" : "UNAVAILABLE",
    schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
    workDisposition: "AWAIT_PILOT",
    cognitiveWorkRelation: input.kind === "clarify" ? "CLARIFY" : undefined,
    intents: [],
    replyDraft: text,
    continueChoices: attachmentResumeChoices(input),
  };
}
