/**
 * Deterministic métier restitution for D4 knowledge outcomes (Option B / E3 D.3).
 * Facts come from Studio TurnKnowledgeEffect records — never invent mutations.
 * Primary copy avoids semanticIntentId / reasonCode (detail may keep them elsewhere).
 */

import type { TurnKnowledgeEffect } from "@/domains/conversation/pilotage-effect-aggregate";

/** Owner-proposal subject title only — never derived from Nora reply prose. */
export function attestedSubjectTitleFromProposal(
  proposals: Array<{ intentId: string; subjectTitle?: string }>,
  intentId: string,
): string | null {
  const title = proposals.find((p) => p.intentId === intentId)?.subjectTitle?.trim();
  if (!title || title.length < 3) return null;
  return title.slice(0, 120);
}

export function capitalisationActivityTitle(subjectTitle: string | null | undefined): string {
  const clean = subjectTitle?.trim();
  if (clean && clean.length >= 3) return `Capitalisation — ${clean.slice(0, 120)}`;
  return "Capitalisation";
}

function proposalLabel(kind: string | null | undefined): string {
  switch ((kind ?? "").toUpperCase()) {
    case "ACQUIS":
      return "connaissance capitalisée";
    case "OPEN_POINT":
      return "question ouverte";
    case "SUBJECT":
      return "mise à jour du sujet";
    case "KNOWLEDGE_RELATION":
    case "RELATION":
      return "contradiction";
    case "DECISION":
      return "décision enregistrée";
    default:
      return "élément de connaissance";
  }
}

const OPERATIONAL_SUCCESS = new Set(["AVAILABLE", "APPLIED", "CREATED", "UPDATED"]);

/** Pilot-facing reason. Internal codes stay out of the conversation. */
function pilotFacingReason(reason: string): string {
  if (!reason) return "";
  if (reason === "RELATION_OPEN_ADMITTED") {
    return "la contradiction est enregistrée et reste ouverte";
  }
  if (reason === "RELATION_ALREADY_RECORDED") {
    return "la contradiction était déjà ouverte";
  }
  if (reason === "RELATION_RESOLVED_ADMITTED") {
    return "la contradiction a été résolue sur la source explicitement qualifiée";
  }
  if (reason === "RELATION_RESOLUTION_NOT_QUALIFIED" || reason === "RELATION_RESOLUTION_SOURCE_REQUIRED") {
    return "la résolution n'est pas qualifiée par une source constitutive";
  }
  if (reason === "RELATION_RESOLUTION_SOURCE_UNVERIFIED" || reason === "RELATION_REF_UNRESOLVED") {
    return "la référence citée pour la contradiction n'est pas accessible dans le projet";
  }
  if (reason === "RELATION_SUBJECT_MISMATCH") {
    return "ces informations n'appartiennent pas au même sujet";
  }
  if (reason === "RELATION_FOREIGN_PROJECT") {
    return "ces informations appartiennent à un autre projet";
  }
  if (reason === "RELATION_PROJECT_UNATTACHED") {
    return "le rattachement de ces informations au projet n'est pas établi";
  }
  if (reason === "RELATION_RESOLUTION_SOURCE_UNKNOWN") {
    return "la provenance de la révision citée n'est pas établie";
  }
  if (reason === "RELATION_RESOLUTION_SOURCE_NOT_INDEPENDENT") {
    return "une contribution de Nora ne suffit pas à résoudre la contradiction";
  }
  if (reason === "RELATION_RESOLUTION_SOURCE_DERIVED") {
    return "un document produit par Nora ne suffit pas à résoudre la contradiction";
  }
  if (reason === "RELATION_AUTHORITY_REQUIRES_D6") {
    return "ce conflit relève d'une décision du Pilote";
  }
  if (reason.startsWith("SYNTHESIS_OVERCLAIMS")) {
    return "la synthèse présentait une certitude que les sources ne permettent pas";
  }
  if (reason.startsWith("UNRESOLVED_CONTRADICTION")) {
    return "une contradiction du sujet n'était pas visible dans la synthèse";
  }
  if (reason === "NO_SIGNIFICANT_CHANGE") {
    return "la synthèse proposée reprenait déjà la synthèse actuelle";
  }
  if (reason === "EXPECTED_REVISION_MISMATCH") {
    return "une révision plus récente du sujet a été conservée";
  }
  if (/^[A-Z0-9_]+$/.test(reason)) return "";
  return reason;
}

function isOperationalKnowledgeSuccess(effect: TurnKnowledgeEffect): boolean {
  const st = (effect.status ?? "UNKNOWN").toUpperCase();
  return Boolean(effect.attempted) && OPERATIONAL_SUCCESS.has(st);
}

/**
 * Natural lines for knowledge outcomes.
 * Success lines are operational confirmations (Journal). They stay available
 * for the activity history and are omitted from the conversational body.
 */
export function knowledgeEffectFactLines(
  effects: TurnKnowledgeEffect[],
): string[] {
  const lines: string[] = [];
  // No hard drop of confirmed outcomes — structure/fold in UI if needed; keep all facts.
  for (const k of effects) {
    const st = (k.status ?? "UNKNOWN").toUpperCase();
    const label = proposalLabel(k.proposalKind);
    const why = pilotFacingReason((k.reason ?? "").trim()).slice(0, 220);

    switch (st) {
      case "AVAILABLE":
      case "APPLIED":
      case "CREATED":
      case "UPDATED":
        if (k.attempted) {
          const relation = (k.proposalKind ?? "").toUpperCase();
          if (relation === "KNOWLEDGE_RELATION" || relation === "RELATION") {
            lines.push(
              why
                ? `La contradiction du Journal : ${why}.`
                : "La contradiction a été prise en compte dans le Journal.",
            );
          } else {
            lines.push(
              k.ownerRef
                ? `La ${label} a bien été enregistrée dans le Journal.`
                : `La ${label} a bien été prise en compte.`,
            );
          }
        }
        break;
      case "NOT_EXECUTED":
      case "SKIPPED":
        lines.push(
          why
            ? `Aucun nouvel enregistrement de ${label} n'a été effectué — ${why}`
            : `Aucun nouvel enregistrement de ${label} n'a été effectué (dépendance ou condition non remplie).`,
        );
        break;
      case "REJECTED":
      case "FORBIDDEN":
        lines.push(
          why
            ? `Je n'ai pas pu enregistrer la ${label} : ${why}`
            : `Je n'ai pas pu enregistrer la ${label} (refus d'autorité ou d'état).`,
        );
        break;
      case "FAILED":
        lines.push(
          why
            ? `L'enregistrement de la ${label} a échoué : ${why}`
            : `L'enregistrement de la ${label} a échoué.`,
        );
        break;
      case "PARTIAL":
        lines.push(
          why
            ? `Résultat partiel pour la ${label} : ${why}`
            : `Résultat partiel pour la ${label} — le travail peut être poursuivi.`,
        );
        break;
      case "UNKNOWN":
        lines.push(
          `L'issue de la ${label} reste à confirmer — je ne déclare ni succès ni absence d'effet.`,
        );
        break;
      default:
        if (!k.attempted) {
          lines.push(
            why
              ? `La ${label} n'a pas été exécutée — ${why}`
              : `La ${label} n'a pas été exécutée.`,
          );
        }
        break;
    }
  }
  return lines;
}

/** Operational confirmations — activity and history, not the conversational body. */
export function knowledgeEffectActivityLines(effects: TurnKnowledgeEffect[]): string[] {
  return knowledgeEffectFactLines(effects.filter(isOperationalKnowledgeSuccess));
}

export type KnowledgeActivityFact = {
  summary: string;
  status: "COMPLETED" | "FAILED" | "LIMITED" | "UNKNOWN";
  /** Present only when the owner returned a reference. */
  ownerRef: string | null;
  subjectTitle: string | null;
  proposalKind: string | null;
};

export function knowledgeEffectActivityFacts(
  effects: TurnKnowledgeEffect[],
): KnowledgeActivityFact[] {
  return effects.flatMap((effect) => {
    const lines = knowledgeEffectFactLines([effect]);
    if (lines.length === 0) return [];
    const st = (effect.status ?? "UNKNOWN").toUpperCase();
    const status: KnowledgeActivityFact["status"] = OPERATIONAL_SUCCESS.has(st)
      ? "COMPLETED"
      : st === "FAILED" || st === "REJECTED" || st === "FORBIDDEN"
        ? "FAILED"
        : st === "PARTIAL" || st === "NOT_EXECUTED" || st === "SKIPPED"
          ? "LIMITED"
          : "UNKNOWN";
    return lines.map((summary) => ({
      summary,
      status,
      ownerRef: effect.ownerRef?.trim() || null,
      subjectTitle: effect.subjectTitle?.trim() ? effect.subjectTitle.trim().slice(0, 120) : null,
      proposalKind: effect.proposalKind?.trim() || null,
    }));
  });
}
