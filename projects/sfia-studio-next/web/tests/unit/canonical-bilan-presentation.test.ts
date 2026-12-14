import { describe, expect, it } from "vitest";
import { consultationIdentity, coverageCaption, matchPieceConsultation } from "@/domains/proofs/piece-consultation";
import {
  consultationCoverageLabel,
  fileFactsForInventory,
  gitTargetForReference,
  observationLabel,
  observedFileCount,
  ownerListCaption,
  productionReadDecision,
  proofLimitLabel,
  shortSha,
  sourceTitle,
  uniqueConsultedSources,
} from "@/components/figma/CanonicalBilanReading";

const design = "git-file:repo_1:procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md@900750a8175a703578b1013754236b80039f26ac";
const designLater = "git-file:repo_1:procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
const otherRepo = "git-file:repo_2:procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md@900750a8175a703578b1013754236b80039f26ac";

describe("bilan presentation", () => {
  it("resolves one exact git identity and refuses ambiguity", () => {
    expect(gitTargetForReference(design, [])?.ref).toBe("900750a8175a703578b1013754236b80039f26ac");
    expect(gitTargetForReference("procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md", [{ ref: design }])?.repositoryId).toBe("repo_1");
    expect(gitTargetForReference("procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md", [{ ref: design }, { ref: designLater }])).toBeNull();
    expect(gitTargetForReference("procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md", [{ ref: design }, { ref: otherRepo }])).toBeNull();
    expect(gitTargetForReference("DESIGN.md", [{ ref: design }])).toBeNull();
    expect(gitTargetForReference("autre.md", [{ ref: design }])).toBeNull();
    expect(gitTargetForReference("git-file:not-a-production", [{ ref: design }])).toBeNull();
  });

  it("does not present a file when the read commit is missing or different", () => {
    expect(productionReadDecision({ requestedRef: "900750a8", httpOk: true, content: "texte", commitSha: "900750a8175a" }).accepted).toBe(true);
    expect(productionReadDecision({ requestedRef: "900750a8", httpOk: true, content: "texte", commitSha: null }).accepted).toBe(false);
    expect(productionReadDecision({ requestedRef: "900750a8", httpOk: true, content: "texte", commitSha: "bbbbbbbb" }).text).toContain("ne correspond pas");
    expect(productionReadDecision({ requestedRef: "900750a8", httpOk: false, content: null, commitSha: "900750a8" }).accepted).toBe(false);
  });

  it("counts observed files without calling them business documents", () => {
    const facts = [
      { reference: "src/app.ts", source: "git", observation: "observed" },
      { reference: "collection-manifest.json", source: "manifest", observation: "declared" },
      { reference: "REVIEW-HANDOFF.md", source: "git", observation: "observed" },
      { reference: "vitest", source: "sdk", observation: "declared" },
    ];
    expect(fileFactsForInventory(facts).map((fact) => fact.reference)).toEqual(["src/app.ts", "collection-manifest.json", "REVIEW-HANDOFF.md"]);
    expect(observedFileCount(facts)).toBe(2);
    expect(observedFileCount([])).toBeNull();
  });

  it("distinguishes an unknown test list from an empty one", () => {
    expect(ownerListCaption(undefined, "declared")).toBe("Aucune déclaration structurée recensée");
    expect(ownerListCaption({ state: "unknown", items: [] }, "declared")).toBe("Aucune déclaration structurée recensée");
    expect(ownerListCaption({ state: "empty", items: [] }, "captured")).toBe("Aucune preuve capturée");
    expect(ownerListCaption({ state: "not_applicable", items: [] }, "declared")).toBe("Non applicable");
    expect(ownerListCaption({ state: "listed", items: ["vitest"] }, "declared")).toBe("vitest");
    const target = { attemptId: "efx_target", contractId: "tctr_target", contractFingerprint: "a".repeat(64), handoffId: "rhf_target" };
    expect(matchPieceConsultation({ ...target, kind: "contract" }, [
      { ref: "technical-contract:tctr_target", coverage: "PARTIAL", versionOrSha: "a".repeat(64) },
    ]).coverage).toBe("partial");
    expect(matchPieceConsultation({ ...target, kind: "contract" }, [
      { ref: "technical-contract:tctr_other", coverage: "CONSULTED", versionOrSha: "a".repeat(64) },
    ]).matched).toBe(false);
    expect(matchPieceConsultation({ ...target, kind: "contract" }, [
      { ref: "technical-contract:tctr_target", coverage: "CONSULTED", versionOrSha: "b".repeat(64) },
    ]).matched).toBe(false);
    expect(matchPieceConsultation({ ...target, kind: "sdk" }, [
      { ref: "sdk-report:efx_target", coverage: "CONSULTED" },
    ]).coverage).toBe("consulted");
    expect(matchPieceConsultation({ ...target, kind: "sdk" }, [
      { ref: "sdk-report:efx_other", coverage: "CONSULTED" },
    ]).matched).toBe(false);
    expect(matchPieceConsultation({ ...target, kind: "handoff" }, [
      { ref: "handoff-report:rhf_target", coverage: "CONSULTED" },
    ]).coverage).toBe("consulted");
    expect(matchPieceConsultation({ ...target, kind: "handoff" }, [
      { ref: "handoff-report:rhf_other", coverage: "CONSULTED" },
    ]).matched).toBe(false);
    expect(matchPieceConsultation({ ...target, kind: "handoff", handoffId: null }, [
      { ref: "handoff-report:rhf_target", coverage: "CONSULTED" },
    ]).matched).toBe(false);
    expect(matchPieceConsultation({ ...target, kind: "handoff" }, [
      { ref: "realization:efx_target:handoff", coverage: "PARTIAL" },
    ]).coverage).toBe("partial");
    expect(matchPieceConsultation({ ...target, kind: "handoff" }, [
      { ref: "realization:efx_other:handoff", coverage: "CONSULTED" },
    ]).matched).toBe(false);
    expect(matchPieceConsultation({ ...target, kind: "handoff" }, [
      { ref: "handoff-report:rhf_target", coverage: "PARTIAL" },
      { ref: "handoff-report:rhf_target", coverage: "PARTIAL" },
    ]).coverage).toBe("partial");
    expect(coverageCaption("partial")).toBe("consultation partielle");
    expect(sourceTitle("d8:read_studio_qualification:efx_1")).toBe("Qualification Studio historique");
  });

  it("keeps a different fingerprint when the reference text is the same", () => {
    const sha = "a".repeat(64);
    const other = "b".repeat(64);
    const items = [
      { ref: "sdk-report:efx_target", coverage: "CONSULTED", versionOrSha: sha },
      { ref: "sdk-report:efx_target", coverage: "PARTIAL", versionOrSha: other },
      { ref: "sdk-report:efx_target", coverage: "CONSULTED", versionOrSha: null },
    ];
    const piece = matchPieceConsultation({ kind: "sdk", attemptId: "efx_target", contentFingerprint: sha }, items);
    expect(piece.coverage).toBe("consulted");
    expect(piece.identities).toEqual([consultationIdentity(items[0]), consultationIdentity(items[2])]);
    const kept = items.filter((item) => !piece.identities.includes(consultationIdentity(item)));
    expect(kept).toEqual([items[1]]);
    expect(matchPieceConsultation({ kind: "sdk", attemptId: "efx_target" }, [items[0]]).matched).toBe(false);
    expect(matchPieceConsultation({ kind: "sdk", attemptId: "efx_target", contentFingerprint: sha }, [
      { ref: "sdk-report:efx_other", coverage: "CONSULTED", versionOrSha: sha },
    ]).matched).toBe(false);
    expect(matchPieceConsultation({ kind: "handoff", attemptId: "efx_target", handoffId: "rhf_target", contentFingerprint: sha }, [
      { ref: "handoff-report:rhf_target", coverage: "CONSULTED", versionOrSha: other },
    ]).matched).toBe(false);
    expect(matchPieceConsultation({ kind: "handoff", attemptId: "efx_target", handoffId: "rhf_target", contentFingerprint: sha }, [
      { ref: "handoff-report:rhf_target", coverage: "CONSULTED", versionOrSha: sha },
      { ref: "handoff-report:rhf_target", coverage: "PARTIAL", versionOrSha: sha },
    ]).coverage).toBe("consulted");
    expect(matchPieceConsultation({ kind: "handoff", attemptId: "efx_target", handoffId: "rhf_target", contentFingerprint: sha }, [
      { ref: "realization:efx_target:handoff", coverage: "PARTIAL" },
    ]).coverage).toBe("partial");
    expect(matchPieceConsultation({ kind: "sdk", attemptId: "efx_target", contentFingerprint: sha }, [
      { ref: "sdk-report:efx_target", coverage: "DENIED", versionOrSha: sha },
    ]).matched).toBe(false);
    expect(consultationCoverageLabel("DENIED")).toBe("consultation refusée");
    expect(consultationCoverageLabel("NOT_FOUND")).toBe("non trouvée");
    expect(consultationCoverageLabel("OPENED")).toBe("portée non établie");
    expect(uniqueConsultedSources([
      { ref: "sdk-report:efx_target", coverage: "CONSULTED", versionOrSha: sha },
      { ref: "sdk-report:efx_target", coverage: "CONSULTED", versionOrSha: other },
    ])).toHaveLength(2);
  });

  it("keeps Nora references out of the owner test facts", () => {
    const owner = { testsDeclared: "Non établi", testsCaptured: "Non établi" };
    const nora = [{ label: "15 tests déclarés réussis", origin: "cursor_declaration" }, { label: "Contrat V2", origin: "nora_consultation" }];
    expect(owner.testsDeclared).toBe("Non établi");
    expect(nora.every((item) => item.origin !== "verified")).toBe(true);
    expect(observationLabel("observed")).toBe("Observé");
    expect(observationLabel("unknown")).toBe("Non établi");
    expect(proofLimitLabel("GIT_COMPARISON_BOUNDED")).toBe("Comparaison Git bornée");
    expect(shortSha("900750a8175a703578b1013754236b80039f26ac")).toBe("900750a8175a");
  });

  it("drops a repeated display of the same consulted source", () => {
    expect(uniqueConsultedSources([
      { ref: "document:doc_1", coverage: "CONSULTED", versionOrSha: null },
      { ref: "document:doc_1", coverage: "CONSULTED", versionOrSha: null },
    ])).toHaveLength(1);
  });
});
