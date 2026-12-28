import { describe, expect, it } from "vitest";
import {
  applicativeFactsForNora,
  attemptIsNoraMission,
  isNoraMissionPublicationKey,
  missionCorrelationKeys,
  ownerRestitutionStance,
  pilotFacingApplicativeFacts,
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
    expect(facts).toContain("attemptId=efx_1");
    expect(facts).toContain("contractId=ctr_1");
    expect(facts).toContain("version=2");
    expect(facts).not.toMatch(/Résultat applicatif|J'ai |### Restitution/);
    const presented = pilotFacingApplicativeFacts({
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
    expect(presented).toContain("création documentaire : enregistré");
    expect(presented).toContain("publication : refusé");
    expect(presented).not.toContain("doc_1");
    expect(presented).not.toContain("efx_1");
    expect(presented).not.toContain("ctr_1");
  });

  it("keeps a usable primary reply when knowledge effects are terminal and inscribed", () => {
    const stance = ownerRestitutionStance({
      primaryContent: "Voici les exemples.",
      primaryStatus: "COMPLETE",
      activityMissed: 0,
      ownershipHeld: true,
      knowledge: [{ attempted: true, status: "APPLIED" }],
    });
    expect(stance.keepPrimaryWithoutContinuation).toBe(true);
    expect(stance.technicalGap).toBe(false);
    expect(stance.continuationStillRequired).toBe(false);
  });

  it("requires continuation when a terminal effect was refused, failed, or not executed", () => {
    for (const status of ["REJECTED", "FAILED", "NOT_EXECUTED", "PARTIAL", "UNKNOWN"]) {
      const stance = ownerRestitutionStance({
        primaryContent: "La décision est enregistrée.",
        primaryStatus: "COMPLETE",
        activityMissed: 0,
        ownershipHeld: true,
        knowledge: [{ attempted: true, status }],
      });
      expect(stance.keepPrimaryWithoutContinuation).toBe(false);
      expect(stance.continuationStillRequired).toBe(true);
    }
  });

  it("does not hide a technical gap or an unknown owner result behind the primary reply", () => {
    expect(
      ownerRestitutionStance({
        primaryContent: "Voici les exemples.",
        primaryStatus: "COMPLETE",
        activityMissed: 1,
        ownershipHeld: true,
        knowledge: [{ attempted: true, status: "APPLIED" }],
      }).keepPrimaryWithoutContinuation,
    ).toBe(false);
    expect(
      ownerRestitutionStance({
        primaryContent: "Voici les exemples.",
        primaryStatus: "COMPLETE",
        activityMissed: 0,
        ownershipHeld: false,
        knowledge: [{ attempted: true, status: "APPLIED" }],
      }).technicalGap,
    ).toBe(true);
    expect(
      ownerRestitutionStance({
        primaryContent: "Voici les exemples.",
        primaryStatus: "COMPLETE",
        activityMissed: 0,
        ownershipHeld: true,
        knowledge: [{ attempted: true, status: "UNKNOWN" }],
      }).continuationStillRequired,
    ).toBe(true);
  });

  it("does not let a confirmed knowledge effect hide a document UNKNOWN", () => {
    const stance = ownerRestitutionStance({
      primaryContent: "Voici les exemples demandés.",
      primaryStatus: "COMPLETE",
      activityMissed: 0,
      ownershipHeld: true,
      knowledge: [{ attempted: true, status: "APPLIED" }],
      document: { status: "UNKNOWN", documentId: null },
    });
    expect(stance.keepPrimaryWithoutContinuation).toBe(false);
    expect(stance.continuationStillRequired).toBe(true);
    expect(stance.technicalGap).toBe(false);
  });

  it("treats an attempted publication without an established outcome as unresolved", () => {
    const stance = ownerRestitutionStance({
      primaryContent: "Voici les exemples demandés.",
      primaryStatus: "COMPLETE",
      activityMissed: 0,
      ownershipHeld: true,
      knowledge: [{ attempted: true, status: "APPLIED" }],
      publicationAttempted: true,
      publicationOutcome: "",
    });
    expect(stance.keepPrimaryWithoutContinuation).toBe(false);
    expect(stance.continuationStillRequired).toBe(true);
  });

  it("still requires continuation when a new document identity is absent from the reply", () => {
    const stance = ownerRestitutionStance({
      primaryContent: "```sfia-document\n# Cadrage\n```",
      primaryStatus: "COMPLETE",
      activityMissed: 0,
      ownershipHeld: true,
      document: { status: "AVAILABLE", documentId: "doc_9" },
    });
    expect(stance.keepPrimaryWithoutContinuation).toBe(false);
    expect(stance.continuationStillRequired).toBe(true);
  });
});
