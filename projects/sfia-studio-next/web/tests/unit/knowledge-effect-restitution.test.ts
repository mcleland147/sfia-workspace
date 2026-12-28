import { describe, expect, it } from "vitest";
import {
  knowledgeEffectActivityFacts,
  knowledgeEffectFactLines,
} from "@/domains/conversation/knowledge-effect-restitution";
import { applicativeFactsForNora, pilotFacingApplicativeFacts } from "@/domains/conversation/mission-continuity";
import type { TurnKnowledgeEffect } from "@/domains/conversation/pilotage-effect-aggregate";

function ke(
  partial: Partial<TurnKnowledgeEffect> & Pick<TurnKnowledgeEffect, "status">,
): TurnKnowledgeEffect {
  return {
    attempted: partial.attempted ?? true,
    capabilityId: "d4.record_knowledge",
    semanticIntentId: partial.semanticIntentId ?? "intent_x",
    status: partial.status,
    reasonCode: partial.reasonCode ?? null,
    reason: partial.reason ?? null,
    ownerRef: partial.ownerRef ?? null,
    proposalKind: partial.proposalKind ?? "ACQUIS",
  };
}

describe("knowledge-effect-restitution (E3 D.3)", () => {
  it("avoids semanticIntentId in primary copy", () => {
    const lines = knowledgeEffectFactLines([
      ke({
        status: "NOT_EXECUTED",
        attempted: false,
        semanticIntentId: "si_secret_should_not_appear",
        reason: "dépendance non satisfaite",
      }),
    ]);
    expect(lines.join(" ")).not.toMatch(/si_secret/);
    expect(lines.join(" ")).not.toMatch(/DEPENDENCY/);
    expect(lines[0]).toMatch(/connaissance capitalisée/);
  });

  it("returns knowledge facts without appending them to Nora", () => {
    const out = applicativeFactsForNora({
      knowledge: [
        ke({ status: "AVAILABLE", ownerRef: "acq_1", proposalKind: "ACQUIS" }),
        ke({
          status: "UNKNOWN",
          proposalKind: "OPEN_POINT",
        }),
      ],
    });
    expect(out).toContain("ownerRef=acq_1");
    expect(out).toContain("status=UNKNOWN");
    const presented = pilotFacingApplicativeFacts({
      knowledge: [
        ke({ status: "AVAILABLE", ownerRef: "acq_1", proposalKind: "ACQUIS" }),
        ke({
          status: "UNKNOWN",
          proposalKind: "OPEN_POINT",
        }),
      ],
    });
    expect(presented).toContain("connaissance : enregistré");
    expect(presented).toContain("point ouvert : à confirmer");
    expect(presented).not.toContain("acq_1");
    expect(presented).not.toContain("ownerRef");
    expect(out).not.toContain("Voici ce que je retiens.");
    expect(out).not.toMatch(/Résultat Studio|Je transmets/);
    const activity = knowledgeEffectActivityFacts([
      ke({ status: "AVAILABLE", ownerRef: "acq_1", proposalKind: "ACQUIS" }),
    ]);
    expect(activity.some((fact) => fact.ownerRef === "acq_1")).toBe(true);
  });

  it("QA-01 a written subject stays successful beside a refused relation", () => {
    const lines = knowledgeEffectFactLines([
      ke({
        status: "APPLIED",
        proposalKind: "SUBJECT",
        ownerRef: "subj_parent",
        semanticIntentId: "parent-subject",
      }),
      ke({
        status: "FAILED",
        proposalKind: "knowledge_relation",
        semanticIntentId: "parent-subject",
        reason: "RELATION_SUBJECT_MISMATCH",
      }),
      ke({
        status: "AVAILABLE",
        proposalKind: "knowledge_relation",
        semanticIntentId: "transfer-subject",
        ownerRef: "krel:acq_a:acq_b",
        reason: "RELATION_OPEN_ADMITTED",
      }),
    ]);
    const text = lines.join("\n");
    expect(text).toMatch(/mise à jour du sujet a bien été enregistrée/);
    expect(text).toMatch(/n'appartiennent pas au même sujet/);
    expect(text).toMatch(/reste ouverte/);
    expect(text).not.toMatch(/Résultat partiel pour la mise à jour du sujet/);
    expect(text).not.toMatch(/subj_|krel:|acq_/);
  });
});
