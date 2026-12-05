import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { knowledgeEffectFactLines } from "@/domains/conversation/knowledge-effect-restitution";
import { crossCapOutcomeFromCapitalisations } from "@/domains/conversation/pilotage-effect-aggregate";
import {
  planIntegratedEffectWave,
  rewriteConfirmedAcquisRefs,
  unresolvedAcquisRefBlockReason,
} from "@/domains/conversation/qualified-effect-conduction";
import {
  foldRelationEvents,
  knowledgeRelationAttachmentRefusal,
} from "@/domains/knowledge/knowledge-relations";

const openPayload = (id: string) =>
  JSON.stringify({
    v: 1,
    relationId: "krel:a:b",
    kind: "MATERIAL_CONTRADICTION",
    disposition: "OPEN",
    leftAcquisId: "a",
    rightAcquisId: "b",
    subjectId: "s",
    projectId: "p",
    reason: "Les deux règles ne peuvent pas être vraies ensemble.",
    scope: null,
    provenanceJson: "{}",
    operationId: `op-${id}`,
    generationId: "g",
    resolutionProof: null,
  });

describe("knowledge relation lifecycle", () => {
  it("QA-C15 orders equal timestamps by event id and ignores a resolve without an open relation", () => {
    const same = new Date("2026-12-05T08:00:00Z");
    const assertedLast = foldRelationEvents([
      {
        id: "sev_b",
        eventType: "KNOWLEDGE_RELATION_RESOLVED",
        createdAt: same,
        payloadJson: openPayload("r").replace('"OPEN"', '"RESOLVED"'),
      },
      {
        id: "sev_c",
        eventType: "KNOWLEDGE_RELATION_ASSERTED",
        createdAt: same,
        payloadJson: openPayload("a"),
      },
    ]);
    expect(assertedLast.get("krel:a:b")?.disposition).toBe("OPEN");

    const resolvedLast = foldRelationEvents([
      {
        id: "sev_a",
        eventType: "KNOWLEDGE_RELATION_ASSERTED",
        createdAt: same,
        payloadJson: openPayload("a"),
      },
      {
        id: "sev_b",
        eventType: "KNOWLEDGE_RELATION_RESOLVED",
        createdAt: same,
        payloadJson: openPayload("r").replace('"OPEN"', '"RESOLVED"'),
      },
    ]);
    expect(resolvedLast.get("krel:a:b")?.disposition).toBe("RESOLVED");

    const orphan = foldRelationEvents([
      {
        id: "sev_z",
        eventType: "KNOWLEDGE_RELATION_RESOLVED",
        createdAt: same,
        payloadJson: openPayload("r").replace('"OPEN"', '"RESOLVED"'),
      },
    ]);
    expect(orphan.size).toBe(0);
  });

  it("QA-C06 QA-C07 confirmed acquis refs resolve and a failed intent does not", () => {
    const rewritten = rewriteConfirmedAcquisRefs(
      [
        {
          supersedesAcquisId: "earlier",
          materialContradiction: { leftRef: "earlier", rightRef: "acq_existing" },
        },
      ],
      new Map([["earlier", "acq_confirmed"]]),
    );
    expect(rewritten[0]?.supersedesAcquisId).toBe("acq_confirmed");
    expect(rewritten[0]?.materialContradiction?.leftRef).toBe("acq_confirmed");
    expect(
      unresolvedAcquisRefBlockReason({
        proposal: { materialContradiction: { leftRef: "failed-intent", rightRef: "acq_ok" } },
        sameWaveIntentIds: new Set(),
        integratedIds: new Set(["failed-intent"]),
        confirmedAcquisByIntentId: new Map(),
      }),
    ).toMatch(/pas d'acquis confirmé/);
    const conductor = readFileSync(
      join(__dirname, "../../src/domains/conversation/service.ts"),
      "utf8",
    );
    expect(conductor).toContain("priorConfirmedAcquisByIntent: createdAcquisByIntentId");
    expect(conductor).toContain("unresolvedAcquisRefBlockReason");
  });

  it("QA-C08 QA-C17 a failed relation is partial and blocks a dependent synthesis", () => {
    expect(
      crossCapOutcomeFromCapitalisations({
        intentId: "both",
        hadProposal: true,
        proposalKind: "ACQUIS",
        capitalisations: [
          { intentId: "both", kind: "acquis", status: "AVAILABLE" },
          { intentId: "both", kind: "knowledge_relation", status: "FAILED" },
        ],
      }),
    ).toBe("PARTIAL");
    const plan = planIntegratedEffectWave({
      pendingIds: ["synthesis"],
      orderedIds: ["relation", "synthesis"],
      dependsOn: new Map([["synthesis", ["relation"]]]),
      outcomes: new Map([["relation", "FAILED"]]),
      integratedIds: new Set(["relation", "synthesis"]),
    });
    expect(plan.ready).toEqual([]);
    expect(plan.blocked[0]?.id).toBe("synthesis");
  });

  it("QA-C09 relation restitution states the result without a raw identifier", () => {
    const lines = knowledgeEffectFactLines([
      {
        attempted: true,
        capabilityId: "d4.record_knowledge",
        semanticIntentId: "rel",
        status: "AVAILABLE",
        proposalKind: "RELATION",
        ownerRef: "krel:acq_a:acq_b",
        reason: "RELATION_OPEN_ADMITTED",
      },
      {
        attempted: true,
        capabilityId: "d4.record_knowledge",
        semanticIntentId: "rel-no",
        status: "FAILED",
        proposalKind: "RELATION",
        ownerRef: null,
        reason: "RELATION_RESOLUTION_NOT_QUALIFIED",
      },
    ]);
    expect(lines.join("\n")).toMatch(/reste ouverte/);
    expect(lines.join("\n")).toMatch(/source constitutive/);
    expect(lines.join("\n")).not.toMatch(/acq_|krel:/);
    const refused = knowledgeEffectFactLines([
      {
        attempted: true,
        capabilityId: "d4.record_knowledge",
        semanticIntentId: "rel-nora",
        status: "FAILED",
        proposalKind: "knowledge_relation",
        ownerRef: null,
        reason: "RELATION_RESOLUTION_SOURCE_NOT_INDEPENDENT",
      },
      {
        attempted: true,
        capabilityId: "d4.record_knowledge",
        semanticIntentId: "rel-doc",
        status: "FAILED",
        proposalKind: "knowledge_relation",
        ownerRef: null,
        reason: "RELATION_RESOLUTION_SOURCE_DERIVED",
      },
    ]).join("\n");
    expect(refused).toMatch(/contribution de Nora/);
    expect(refused).toMatch(/document produit par Nora/);
    expect(refused).not.toMatch(/krel:/);
  });

  it("QA-02 a missing project id is not a foreign project when the preparation is linked", () => {
    const row = { projectId: null, preparationId: "prep_1" };
    expect(knowledgeRelationAttachmentRefusal(row, "proj_1", "prep_1", true)).toBeNull();
    expect(knowledgeRelationAttachmentRefusal(row, "proj_1", "prep_1", false)).toBe(
      "RELATION_PROJECT_UNATTACHED",
    );
    expect(
      knowledgeRelationAttachmentRefusal(
        { projectId: "proj_other", preparationId: "prep_1" },
        "proj_1",
        "prep_1",
        true,
      ),
    ).toBe("RELATION_FOREIGN_PROJECT");
    expect(
      knowledgeRelationAttachmentRefusal(
        { projectId: "proj_1", preparationId: "prep_1" },
        "proj_1",
        "prep_1",
        false,
      ),
    ).toBeNull();
  });

  it("QA-S02 the cognitive contract accepts incompatible hypotheses as a possible relation", () => {
    const src = readFileSync(
      join(__dirname, "../../src/domains/conversation/nora-adapter.ts"),
      "utf8",
    );
    expect(src).toMatch(/deux hypothèses peuvent être incompatibles/);
    expect(src).toMatch(/read_subject_knowledge/);
    expect(src).toMatch(/Une contribution ou un document de Nora ne tranche pas/);
  });
});
