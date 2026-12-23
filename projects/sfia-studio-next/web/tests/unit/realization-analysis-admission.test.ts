import { describe, expect, it } from "vitest";
import {
  classifyCognitiveAvisAdmission,
  interpretRealizationReply,
} from "@/domains/proofs/realization-analysis";

const base = {
  snapshotRef: "snap_1",
  qualificationId: "rqual_1",
  attemptId: "efx_1",
  contractFingerprint: "fp",
  provenance: "NORA_COGNITIVE" as const,
};

const opinion = {
  opinion: "reserved",
  objective: "Publier",
  summary: "Avis consultatif.",
  works: [],
  appreciation: "",
  gaps: [],
  impacts: [],
  recommendations: [],
};

describe("cognitive avis admission", () => {
  it("keeps provider absence distinct from a contacted interruption or suspension", () => {
    expect(classifyCognitiveAvisAdmission({ mode: "provider-offline", status: "FAILED", content: "" }).reason).toBe(
      "COGNITIVE_PROVIDER_UNAVAILABLE",
    );
    expect(
      classifyCognitiveAvisAdmission({
        mode: "deterministic-fixture",
        status: "COMPLETE",
        content: "{}",
      }).reason,
    ).toBe("COGNITIVE_PROVIDER_UNAVAILABLE");
    expect(
      classifyCognitiveAvisAdmission({
        mode: "openai-agents-sdk-live",
        status: "INTERRUPTED",
        content: "partiel",
        attempts: [{ providerContacted: "YES", outcome: "INTERRUPTED" }],
      }).reason,
    ).toBe("COGNITIVE_TURN_INTERRUPTED");
    expect(
      classifyCognitiveAvisAdmission({
        mode: "openai-agents-sdk-live",
        status: "COMPLETE",
        content: "{}",
        conductor: { suspended: true, suspendReason: "PILOT", production: { status: "IN_PROGRESS" } },
        attempts: [{ providerContacted: "YES" }],
      }).reason,
    ).toBe("COGNITIVE_WORK_SUSPENDED");
    expect(
      classifyCognitiveAvisAdmission({
        mode: "openai-agents-sdk-live",
        status: "FAILED",
        content: "",
        attempts: [{ providerContacted: "YES", outcome: "FAILED" }],
      }).reason,
    ).toBe("COGNITIVE_TURN_FAILED");
    expect(
      classifyCognitiveAvisAdmission({
        mode: "openai-agents-sdk-live",
        status: "COMPLETE",
        content: "  ",
        attempts: [{ providerContacted: "YES" }],
        conductor: { suspended: false, production: { status: "COMPLETE" } },
      }).reason,
    ).toBe("COGNITIVE_REPLY_EMPTY");
    expect(
      classifyCognitiveAvisAdmission({
        mode: "openai-agents-sdk-live",
        status: "COMPLETE",
        content: "{\"opinion\":\"reserved\"}",
        attempts: [{ providerContacted: "YES" }],
        conductor: { suspended: false, production: { status: "COMPLETE" } },
      }),
    ).toEqual({ admit: true });
  });

  it("does not treat a claimed ref as consulted, and keeps an unmentioned observation out of the opinion", () => {
    const journal = [
      { ref: "technical-contract:proof", kind: "REPORT", coverage: "CONSULTED", executedOperation: "read_authorized_contract" },
      { ref: "git-file:arepo:docs/a.md@abc", kind: "GIT", coverage: "DENIED", executedOperation: "read_git_file" },
    ];
    const claimed = interpretRealizationReply({
      ...base,
      replyText: JSON.stringify({ ...opinion, consultedRefs: ["git-file:arepo:docs/missing.md@abc"] }),
      journal,
    });
    expect(claimed.reason).toBe("NO_ESTABLISHED_CONSULTATION");
    const sourced = interpretRealizationReply({
      ...base,
      replyText: JSON.stringify({ ...opinion, consultedRefs: ["technical-contract:proof"] }),
      journal,
    });
    expect(sourced.reason).toBe("SOURCED");
    expect(sourced.analysis?.consultedRefs).toEqual(["technical-contract:proof"]);
    expect(sourced.analysis?.consultedRefs).not.toContain("git-file:arepo:docs/a.md@abc");
    const invalid = interpretRealizationReply({
      ...base,
      replyText: "pas un json",
      journal,
    });
    expect(invalid.reason).toBe("REPLY_NOT_STRUCTURED");
  });
});
