import { describe, expect, it } from "vitest";
import { qualifyObservedToolSettlement } from "@/domains/conversation/activity-purpose";
import {
  alignMissionProjectionWithOwnerStatus,
  applicativeFactsForNora,
  pilotFacingApplicativeFacts,
  type MissionProjection,
} from "@/domains/conversation/mission-continuity";

const mission = (attemptId: string): MissionProjection => ({
  clientIntentKey: "turn-old",
  status: "ACTIVE",
  goalSummary: "Publication Git (mandat conversationnel — dispatch en cours)",
  restitution: "DELIVERED",
  steps: [
    {
      id: "d7_prepare",
      capabilityId: "d7.prepare_publication",
      status: "WAITING",
      attemptId,
    },
  ],
});

describe("mission continuity follows the owner attempt", () => {
  it("does not present an AMBIGUOUS attempt as a dispatch in progress", () => {
    const aligned = alignMissionProjectionWithOwnerStatus(
      mission("efx_old"),
      new Map([["efx_old", "AMBIGUOUS"]]),
    );
    expect(aligned.goalSummary).toContain("pas un dispatch en cours");
    expect(aligned.steps[0]?.reason).toBe("OWNER_AMBIGUOUS");
    expect(aligned.status).toBe("ACTIVE");
  });
});

describe("publication facts and tool settlement", () => {
  it("names a real preparation instead of NOT_ATTEMPTED", () => {
    const facts = applicativeFactsForNora({
      publication: {
        attempted: true,
        outcome: "PREPARED_AWAITING_AUTH",
        attemptId: "efx_new",
        publicationBranch: "docs/atlas-documentation",
        reason: "Préparation enregistrée — dispatch non commencé",
      },
    });
    expect(facts).toContain("outcome=PREPARED_AWAITING_AUTH");
    expect(facts).toContain("branch=docs/atlas-documentation");
    expect(facts).toContain("attemptId=efx_new");
    const presented = pilotFacingApplicativeFacts({
      publication: {
        attempted: true,
        outcome: "PREPARED_AWAITING_AUTH",
        attemptId: "efx_new",
        publicationBranch: "docs/atlas-documentation",
        reason: "Préparation enregistrée — dispatch non commencé",
      },
    });
    expect(presented).toContain("publication : préparé, en attente d'autorisation");
    expect(presented).toContain("docs/atlas-documentation");
    expect(presented).not.toContain("efx_new");
    expect(presented).not.toContain("NOT_ATTEMPTED");
  });

  it("keeps NOT_ATTEMPTED only when no publication view exists", () => {
    const facts = applicativeFactsForNora({ publicationRecognizedWithoutAttempt: true });
    expect(facts).toContain("publication outcome=NOT_ATTEMPTED");
    expect(pilotFacingApplicativeFacts({ publicationRecognizedWithoutAttempt: true })).toContain(
      "publication : non tentée",
    );
  });

  it("settles a successful prepare without calling it unknown or published", () => {
    expect(qualifyObservedToolSettlement({ status: "PREPARED" })).toBe("COMPLETED");
    expect(qualifyObservedToolSettlement({ status: "AMBIGUOUS" })).toBe("LIMITED");
    expect(qualifyObservedToolSettlement({ status: "COMPLETED" })).toBe("COMPLETED");
  });
});
