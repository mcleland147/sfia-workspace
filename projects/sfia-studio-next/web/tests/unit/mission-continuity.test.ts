import { describe, expect, it } from "vitest";
import {
  applicativeFactsForNora,
  attemptIsNoraMission,
  isNoraMissionPublicationKey,
  missionCorrelationKeys,
  primaryReplyStandsWithoutContinuation,
} from "@/domains/conversation/mission-continuity";

describe("mission-continuity helpers", () => {
  it("derives stable correlation keys before effects", () => {
    const keys = missionCorrelationKeys("intent-abc");
    expect(keys.document).toBe("doc:mission:intent-abc");
    expect(keys.publication).toBe("pub:mission:intent-abc");
    expect(isNoraMissionPublicationKey(keys.publication)).toBe(true);
    expect(isNoraMissionPublicationKey("pub-project-rev-123")).toBe(false);
    expect(attemptIsNoraMission({ correlationKey: keys.publication })).toBe(true);
    expect(attemptIsNoraMission({ correlationKey: "pub-classic-panel" })).toBe(false);
  });

  it("returns owner facts without drafting Nora", () => {
    const facts = applicativeFactsForNora({
      document: {
        act: "CREATE",
        status: "AVAILABLE",
        documentId: "doc_1",
        revisionId: "rev_1",
        revisionNumber: 1,
      },
      publication: { attempted: true, outcome: "REFUSED_WRITE_DISABLED", attemptId: "efx_1" },
      contract: { recorded: true, contractId: "ctr_1", version: 2, status: "DRAFT" },
    });
    expect(facts).toContain("documentId=doc_1");
    expect(facts).toContain("revisionNumber=1");
    expect(facts).toContain("outcome=REFUSED_WRITE_DISABLED");
    expect(facts).toContain("version=2");
    expect(facts).not.toMatch(/Résultat applicatif|J'ai |### Restitution/);
  });

  it("keeps a usable primary reply when only knowledge facts are attested", () => {
    const facts = applicativeFactsForNora({
      knowledge: [
        {
          attempted: true,
          status: "APPLIED",
          proposalKind: "ACQUIS",
          ownerRef: "acq_1",
        },
      ],
    });
    expect(
      primaryReplyStandsWithoutContinuation({
        factsBlock: facts,
        primaryContent: "Voici les exemples.",
      }),
    ).toBe(true);
    expect(
      primaryReplyStandsWithoutContinuation({
        factsBlock: facts,
        primaryContent: "",
      }),
    ).toBe(false);
  });

  it("still requires continuation when a new document identity is absent from the reply", () => {
    const facts = applicativeFactsForNora({
      document: {
        act: "CREATE",
        status: "AVAILABLE",
        documentId: "doc_9",
        revisionId: "rev_9",
        revisionNumber: 1,
      },
    });
    expect(
      primaryReplyStandsWithoutContinuation({
        factsBlock: facts,
        primaryContent: "```sfia-document\n# Cadrage\n```",
      }),
    ).toBe(false);
  });
});
