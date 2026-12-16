import { describe, expect, it } from "vitest";
import {
  capitalisationActivityTitle,
  knowledgeEffectActivityFacts,
} from "@/domains/conversation/knowledge-effect-restitution";
import { knowledgeEffectFromCapitalisation } from "@/domains/conversation/pilotage-effect-aggregate";
import { ownerSubjectTitleForIntent } from "@/domains/knowledge/service";

describe("knowledge activity subject title", () => {
  it("reads owner-resolved subjectTitle from capitalisation rows", () => {
    expect(
      ownerSubjectTitleForIntent("intent_1", [
        {
          intentId: "intent_1",
          kind: "acquis",
          status: "AVAILABLE",
          subjectTitle: "Objectif et périmètre d’Atlas",
        },
      ]),
    ).toBe("Objectif et périmètre d’Atlas");
    expect(
      ownerSubjectTitleForIntent("intent_1", [
        { intentId: "intent_1", kind: "acquis", status: "FAILED" },
      ]),
    ).toBeNull();
  });

  it("formats capitalisation LIVE titles", () => {
    expect(capitalisationActivityTitle("Atlas")).toBe("Capitalisation — Atlas");
    expect(capitalisationActivityTitle(null)).toBe("Capitalisation");
  });

  it("carries subjectTitle into activity facts", () => {
    const facts = knowledgeEffectActivityFacts([
      knowledgeEffectFromCapitalisation({
        intentId: "intent_1",
        status: "APPLIED",
        proposalKind: "ACQUIS",
        ownerRef: "acq_1",
        subjectTitle: "Objectif et périmètre d’Atlas",
      }),
    ]);
    expect(facts[0]?.subjectTitle).toBe("Objectif et périmètre d’Atlas");
  });
});