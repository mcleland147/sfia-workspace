import { describe, expect, it } from "vitest";
import { continuationConsultationAccess } from "@/domains/conversation/continuation-access";
import { buildCursorContractProductionTool } from "@/domains/conversation/cursor-contract-production-tool";
import { realizationDiscoveryItem } from "@/domains/conversation/realization-discovery-tools";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import type { CursorLiveProjection } from "@/domains/execution/types";

describe("post-persistence contract access", () => {
  it("lets a continuation read the recorded contract and refuses another version", () => {
    expect(continuationConsultationAccess({
      projectId: "prj_1",
      allowRecord: false,
    })).toEqual({ readContract: true, recordContract: false });
    expect(continuationConsultationAccess({
      projectId: "prj_1",
      allowRecord: true,
    })).toEqual({ readContract: true, recordContract: true });
    expect(continuationConsultationAccess({
      projectId: "  ",
      allowRecord: true,
    })).toEqual({ readContract: false, recordContract: false });
  });

  it("tells preparation that the handoff stays required", () => {
    const tool = buildCursorContractProductionTool({ submissions: [] });
    expect(tool.description).toContain("Review Handoff");
    expect(tool.description).toContain("projectDeliverables=false");
    expect(tool.description).not.toContain("Do not add generic restitution obligations");
  });
});

describe("recorded realization discovery", () => {
  it("exposes availability without the report text, a manifest, or a conformance verdict", () => {
    process.env.STUDIO_LANE = "DEV";
    const policy = buildCognitivePolicy("Que dit la réalisation précédente ?");
    expect(policy.toolAllowlist).toContain("list_project_realizations");
    expect(policy.toolAllowlist).toContain("read_recorded_realization");

    const live = {
      sdkOriginalReport: { originalText: "RAPPORT-SECRET-S4" },
      tripleRestitution: {
        sdk: { availability: "accessible", provenance: "sdk" },
        handoff: { availability: "received", provenance: "git" },
        productions: { availability: "accessible", provenance: "git" },
        handoffMarkdown: "HANDOFF-SECRET",
        productionRefs: [
          { path: "procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md", repository: "mcleland147/chantiers360", commitSha: "a".repeat(40), availability: "accessible" },
          { path: "manifest.json", commitSha: "b".repeat(40), availability: "received", reason: "MANIFEST_SELF_REFERENCE" },
        ],
      },
    } as CursorLiveProjection;
    const item = realizationDiscoveryItem({
      attemptId: "efx_f0794e2e",
      status: "COMPLETED",
      fingerprint: "fp",
      correlationKey: "ck",
      decisionId: null,
      refused: false,
      plan: {
        kind: "CURSOR_EXECUTION",
        contractId: "tctr_1",
        contractKey: "approval",
        contractVersion: 2,
        contractFingerprint: "c".repeat(64),
        instructionFingerprint: "d".repeat(64),
        workspaceCwd: "/tmp/none",
        effectProviderMode: "SCRIPTED",
        mcpRequired: [],
      },
      live,
      createdAt: "2026-12-12T00:00:00.000Z",
      updatedAt: "2026-12-12T00:00:00.000Z",
    });
    expect(item.sdkReportAvailable).toBe(true);
    expect(item.reviewHandoffAvailable).toBe(true);
    expect(item.productionPaths).toEqual(["procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md"]);
    expect(item.preparedOnly).toBe(false);
    expect(item.terminal).toBe(true);
    const serialized = JSON.stringify(item);
    expect(serialized).not.toContain("RAPPORT-SECRET-S4");
    expect(serialized).not.toContain("HANDOFF-SECRET");
    expect(serialized).not.toContain("manifest.json");
    expect(item.distinction).toMatch(/ni conforme/);
  });
});
