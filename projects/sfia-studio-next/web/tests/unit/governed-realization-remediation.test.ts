import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ContractViewer, type ContractViewerModel } from "@/components/figma/ContractViewer";
import { technicalContractFingerprint } from "@/domains/execution/technical-contract-fingerprint";
import {
  gitMandateInconsistencies,
  gitMandatePresentation,
  gitMandateProjectionLines,
  gitScopeFromStatedMandate,
  publicationOpsPhrase,
} from "@/domains/execution/git-mandate";
import { presentInstructionReading } from "@/components/figma/realization-presentation";
import { gitArtifactExpectation, gitProductionsExpectation, reviewHandoffExpectation } from "@/domains/execution/git-mandate";
import { COMMON_RESTITUTION_OBLIGATIONS } from "@/domains/execution/restitution-obligations";
import { duplicateContractTitle } from "@/domains/execution/realization-continuity";
import { projectRealizationFollowup } from "@/components/figma/realization-followup";
import { restitutionBlockedReasons } from "@/domains/execution/restitution-obligations";
import {
  cockpitSynthesis,
  commandClass,
  complementReplayActivities,
  dedupeActivities,
  mapConversationTurns,
  mapInteractionUpdate,
  operationalRealizationFacts,
} from "@/domains/execution/realization-activity";
import { assessHandoffIdentity } from "@/domains/execution/triple-restitution";
import { readHandoffIdentity } from "@/domains/execution/restitution-format";
import { restitutionBootAction } from "@/domains/execution/cursor-autonomous-restitution";
import {
  mergeAttemptProjection,
  observationFacts,
  restitutionCollectionConcluded,
} from "@/domains/execution/attempt-observation";
import type { TechnicalContractBody } from "@/domains/execution/types";

const body = (gitScope: TechnicalContractBody["gitScope"]): TechnicalContractBody => ({
  title: "Contrat",
  engagements: { willDo: "faire", willNotDo: "ne pas", expectedResult: "résultat", pilotControl: "pilote" },
  volets: {
    mission: "mission",
    perimeter: "périmètre",
    capabilitiesAuthority: "capacité",
    stopConditions: "STOP",
    proofsSources: "preuves",
    integrity: "intégrité",
  },
  instructionText: "instruction stable",
  risks: [],
  exclusions: [],
  acceptance: { criteria: ["critère"], expectedProofs: ["preuve"] },
  executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
  stopConditions: ["STOP"],
  reversibilityLimits: ["pas de rollback"],
  gitScope,
});

describe("git mandate", () => {
  it("keeps an omitted operation list distinct from an explicit empty list", () => {
    const omitted = gitScopeFromStatedMandate({
      gitNeed: "required",
      gitEffect: "mutate",
      repositoryFullName: "acme/app",
      baseRef: "main",
      workBranch: null,
    });
    const none = gitScopeFromStatedMandate({
      gitNeed: "required",
      gitEffect: "mutate",
      repositoryFullName: "acme/app",
      baseRef: "main",
      workBranch: null,
      publicationOps: [],
    });
    const published = gitScopeFromStatedMandate({
      gitNeed: "required",
      gitEffect: "mutate",
      repositoryFullName: "acme/app",
      baseRef: "main",
      workBranch: null,
      publicationOps: ["create_branch", "commit", "push"],
      branchChoice: "delegated",
    });
    expect(omitted?.publicationOps).toBeUndefined();
    expect(publicationOpsPhrase(omitted)).toBe("non établies");
    expect(publicationOpsPhrase(none)).toBe("aucune, explicitement");
    expect(published?.publicationOps).toEqual(["create_branch", "commit", "push"]);
    expect(published?.branchChoice).toBe("delegated");
    expect(gitMandateProjectionLines(omitted).join("\n")).toContain("Opérations indiquées : non établies");
    expect(gitMandateProjectionLines(published).join("\n")).toContain("choix délégué");
  });

  it("does not grant a publication from a read effect and keeps the historical fingerprint", () => {
    const read = gitScopeFromStatedMandate({
      gitNeed: "required",
      gitEffect: "read",
      repositoryFullName: "acme/app",
      baseRef: "main",
      workBranch: null,
      publicationOps: ["push"],
    });
    expect(gitMandateInconsistencies(read).join(" ")).toMatch(/consultation/);
    const historical = body({ required: true, repositoryFullName: "acme/app", businessMutation: false });
    const same = body({ required: true, repositoryFullName: "acme/app", businessMutation: false });
    expect(technicalContractFingerprint(historical)).toBe(technicalContractFingerprint(same));
    expect(technicalContractFingerprint(body({ ...historical.gitScope, publicationOps: ["commit"] }))).not.toBe(
      technicalContractFingerprint(historical),
    );
  });

  it("retains a full SHA and drops a short one without echoing it", () => {
    const known = gitScopeFromStatedMandate({
      gitNeed: "required",
      gitEffect: "mutate",
      repositoryFullName: "acme/app",
      baseRef: "main",
      workBranch: "topic",
      branchChoice: "imposed",
      baseSha: "a".repeat(40),
      publicationOps: ["commit"],
    });
    expect(known?.baseSha).toBe("a".repeat(40));
    const rejected = gitScopeFromStatedMandate({
      gitNeed: "required",
      gitEffect: "mutate",
      repositoryFullName: "acme/app",
      baseRef: "main",
      workBranch: "topic",
      baseSha: "abc",
    });
    expect(rejected?.baseSha).toBeUndefined();
    expect(JSON.stringify(rejected)).not.toContain("abc");
  });
});

describe("activity grammar", () => {
  it("maps native tool updates and drops thinking, text and secrets", () => {
    expect(mapInteractionUpdate({ type: "thinking-delta", text: "raisonnement secret" })).toBeNull();
    expect(mapInteractionUpdate({ type: "text-delta", text: "brouillon" })).toBeNull();
    const read = mapInteractionUpdate({
      type: "tool-call-started",
      callId: "c1",
      toolCall: { type: "read", args: { path: "/repo/src/module.ts" } },
    });
    expect(read?.label).toBe("Consultation des sources");
    expect(read?.detail).toBeNull();
    expect(read?.phase).toBe("started");
    const tests = mapInteractionUpdate({
      type: "tool-call-completed",
      callId: "c2",
      toolCall: { type: "shell", args: { command: "npm test --token super-secret" }, result: { status: "success" } },
    });
    expect(tests?.category).toBe("test_execution");
    expect(tests?.phase).toBe("completed");
    expect(JSON.stringify(tests)).not.toContain("super-secret");
    expect(JSON.stringify(tests)).not.toContain("npm");
    const git = mapInteractionUpdate({
      type: "tool-call-completed",
      callId: "c3",
      toolCall: { type: "shell", args: { command: "git push origin topic --token secret" }, result: { status: "success" } },
    });
    expect(git?.category).toBe("git_operation");
    expect(git?.detail).toMatch(/pas prouvée/);
    expect(JSON.stringify(git)).not.toContain("topic");
    expect(JSON.stringify(git)).not.toContain("secret");
    const unknown = mapInteractionUpdate({
      type: "tool-call-started",
      callId: "c4",
      toolCall: { type: "mcp", args: { query: "mot de passe caché" } },
    });
    expect(unknown?.category).toBe("unrecognized");
    expect(JSON.stringify(unknown)).not.toContain("mot de passe");
    expect(commandClass("npm test --token secret")).toBe("test");
  });

  it("keeps two similar calls distinct and does not invent a replay identity", () => {
    const first = mapInteractionUpdate({
      type: "tool-call-completed",
      callId: "c1",
      toolCall: { type: "edit", args: { path: "src/a.ts" }, result: { status: "success" } },
    });
    const second = mapInteractionUpdate({
      type: "tool-call-completed",
      callId: "c2",
      toolCall: { type: "edit", args: { path: "src/a.ts" }, result: { status: "success" } },
    });
    expect(dedupeActivities([first!, second!])).toHaveLength(2);
    const replay = mapConversationTurns([
      {
        type: "agentConversationTurn",
        turn: {
          steps: [
            { type: "toolCall", message: { type: "edit", args: { path: "secret/a.ts" } } },
            { type: "toolCall", message: { type: "edit", args: { path: "secret/b.ts" } } },
          ],
        },
      },
    ]);
    expect(replay).toHaveLength(2);
    expect(replay[0]?.key).not.toBe(replay[1]?.key);
    expect(JSON.stringify(replay)).not.toContain("secret");
    const covered = complementReplayActivities(
      [{ toolType: "edit", phase: "completed" }, { toolType: "edit", phase: "completed" }],
      replay,
    );
    expect(covered).toHaveLength(0);
    const extra = complementReplayActivities([{ toolType: "edit", phase: "completed" }], replay);
    expect(extra).toHaveLength(1);
    expect(extra[0]?.detail).toMatch(/instantané/);
    expect(extra[0]?.key).not.toBe(first?.key);
  });
});

describe("instruction reading", () => {
  it("folds labeled source lines and keeps a rule that mentions a source", () => {
    const raw = [
      "# Mission",
      "Évaluer plusieurs approbateurs.",
      "La source de vérité reste le dépôt métier.",
      "## Repères Studio",
      "Préparer n'autorise pas. Aucun envoi sans décision du Pilote.",
      "Sources consultées par Nora : D4:subject:subj_example",
      "Sources nécessaires à la réalisation : `acme/app`, branche base",
    ].join("\n");
    const reading = presentInstructionReading(raw);
    expect(reading.mission).toContain("Évaluer plusieurs approbateurs.");
    expect(reading.mission).toContain("La source de vérité reste le dépôt métier.");
    expect(reading.mission).toContain("Préparer n'autorise pas.");
    expect(reading.mission).not.toContain("D4:subject");
    expect(reading.references.map((item) => item.group)).toEqual(["context", "required"]);
    expect(raw).toContain("D4:subject:subj_example");
    const plain = "Instruction historique sans inventaire de sources.";
    expect(presentInstructionReading(plain)).toEqual({ mission: plain, references: [] });
  });

  it("renders the source inventory folded and keeps the canonical text exact", () => {
    const instructionText = [
      "# Mission",
      "Évaluer plusieurs approbateurs.",
      "Préparer n'autorise pas.",
      "Sources nécessaires à la réalisation : `acme/app`",
    ].join("\n");
    const contract: ContractViewerModel = {
      contractId: "tctr_view",
      contractKey: "rctr_view",
      version: 1,
      fingerprint: "abc123",
      title: "Lecture",
      engagements: { willDo: "faire", willNotDo: "ne pas faire", expectedResult: "résultat", pilotControl: "contrôle" },
      volets: {
        mission: "mission",
        perimeter: "périmètre",
        capabilitiesAuthority: "autorité",
        stopConditions: "arrêt",
        proofsSources: "preuves",
        integrity: "intégrité",
      },
      instructionText,
      risks: [],
      exclusions: [],
    };
    const html = renderToStaticMarkup(
      createElement(ContractViewer, {
        contract,
        instructionExpanded: true,
        onToggleInstruction: () => undefined,
        onClose: () => undefined,
      }),
    );
    expect(html).toContain("Évaluer plusieurs approbateurs.");
    expect(html).toContain("Préparer n'autorise pas.");
    expect(html).toContain('data-testid="contract-instruction-references"');
    expect(html).not.toMatch(/<details[^>]*\sopen[\s>]/);
    expect(html).toContain("Texte canonique exact");
    expect(html).toContain(instructionText.split("\n")[0] ?? "");
    expect(html).toContain("Sources nécessaires à la réalisation : `acme/app`");
  });
});

describe("handoff identity", () => {
  const markdown = [
    "## Identification",
    "",
    "- **projectId** : `prj_example`",
    "- **interventionId** : `itv_example`",
    "- **contractId** : `tctr_example`",
    "- **contractVersion** : `3`",
    "- **contractFingerprint** : `fp`",
    "- **attemptId** : `efx_example`",
    "- **sdkRunId** : *(non fourni)*",
    "- **repository** : `acme/app`",
  ].join("\n");

  it("reads a bold list and treats a declared-absent run as coherent", () => {
    const read = readHandoffIdentity(markdown);
    expect(read?.identity.projectId).toBe("prj_example");
    expect(read?.identity.sdkRunId).toBeUndefined();
    expect(read?.sdkRunDisposition).toBe("absent_declared");
    const assessment = assessHandoffIdentity(markdown, {
      attemptId: "efx_example",
      projectId: "prj_example",
      contractId: "tctr_example",
      contractVersion: 3,
      contractFingerprint: "fp",
      interventionId: "itv_example",
      runId: "run-known-by-studio",
      repository: "acme/app",
    });
    expect(assessment.kind).toBe("coherent");
    expect(assessment.reason).toBe("SDK_RUN_DECLARED_ABSENT");
    expect(JSON.stringify(assessment)).not.toContain("run-known-by-studio");
  });

  it("rejects a contradictory bold identity", () => {
    const duplicated = `${markdown}\n- **projectId** : prj_other`;
    expect(readHandoffIdentity(duplicated)?.duplicateKeys).toContain("projectId");
    expect(
      assessHandoffIdentity(duplicated, {
        attemptId: "efx_example",
        projectId: "prj_example",
        contractId: "tctr_example",
        contractVersion: 3,
        contractFingerprint: "fp",
        interventionId: "itv_example",
        runId: null,
        repository: "acme/app",
      }).kind,
    ).toBe("contradictory");
  });
});

describe("restitution boot", () => {
  it("does not replay a collected PARTIAL dossier and still resumes an unfinished collection", () => {
    expect(restitutionBootAction({
      status: "COMPLETED",
      live: { restitutionPipelineStatus: "PARTIAL", restitutionStartedAt: "t0", restitutionCompletedAt: "t1" },
    })).toBe("skip");
    expect(restitutionBootAction({
      status: "COMPLETED",
      live: { restitutionPipelineStatus: "PARTIAL" },
    })).toBe("collect");
    expect(restitutionBootAction({
      status: "COMPLETED",
      live: {
        restitutionPipelineStatus: "PARTIAL",
        tripleRestitution: { collectedAt: "t", sdk: { availability: "received", provenance: "SDK" }, handoff: { availability: "not_received", provenance: "GIT" }, productions: { availability: "not_observed", provenance: "GIT" } },
      },
    })).toBe("qualify");
    expect(restitutionBootAction({
      status: "FAILED",
      live: { restitutionPipelineStatus: "FAILED", restitutionQualificationId: "rq_1" },
    })).toBe("skip");
    expect(restitutionBootAction({
      status: "COMPLETED",
      live: { restitutionPipelineStatus: "COLLECTING" },
    })).toBe("collect");
    expect(restitutionBootAction({
      status: "DISPATCHED",
      live: { terminalStatus: null, restitutionPipelineStatus: null },
    })).toBe("skip");
  });
});

describe("observation integrity", () => {
  it("does not replace an established natural end and does not invent a served model", () => {
    const merged = mergeAttemptProjection(
      { terminalStatus: "finished", observations: [] },
      { terminalStatus: "cancelled", observations: [] },
    );
    expect(merged.terminalStatus).toBe("finished");
    const kept = mergeAttemptProjection(
      { stopRequestedAt: "2026-12-11T10:00:00.000Z", observations: [], transmissionFingerprint: "fp" },
      { terminalStatus: "finished", observations: [], transmissionFingerprint: undefined },
    );
    expect(kept.stopRequestedAt).toBe("2026-12-11T10:00:00.000Z");
    expect(kept.transmissionFingerprint).toBe("fp");
    expect(cockpitSynthesis({
      stopRequestedAt: "t",
      terminalStatus: null,
      observations: [],
    }).join(" ")).toMatch(/confirmation/);
    const facts = operationalRealizationFacts({ runId: "run-1", terminalStatus: null, observations: [] }, {
      requestedModelId: "composer-2.5",
    });
    expect(facts.join(" ")).toMatch(/Modèle demandé : composer-2.5/);
    expect(facts.join(" ")).toMatch(/non établi/);
    expect(facts.join(" ")).not.toMatch(/composer-2.5.*observé/);
  });

  it("applies only new observation facts onto the locked state", () => {
    const stale = {
      stopRequestedAt: null,
      stopObservedAt: null,
      transmissionText: "ancien",
      transmissionFingerprint: "ancien",
      terminalStatus: "finished" as const,
      reportMarkdown: null,
      restitutionPipelineStatus: null,
      observationState: "unavailable" as const,
      observationFreshAt: "2099-01-01T00:00:00.000Z",
      observations: [{ key: "late", kind: "activity" as const, source: "SDK" as const, observedAt: "t", summary: "tardif" }],
    };
    const facts = observationFacts(stale);
    expect(facts).not.toHaveProperty("stopRequestedAt");
    expect(facts).not.toHaveProperty("transmissionFingerprint");
    expect(facts).not.toHaveProperty("restitutionPipelineStatus");
    expect(facts.observationFreshAt).toBeNull();
    const merged = mergeAttemptProjection(
      {
        stopRequestedAt: "2026-12-11T10:00:00.000Z",
        stopObservedAt: "2026-12-11T10:01:00.000Z",
        transmissionText: "texte",
        transmissionFingerprint: "fp",
        terminalStatus: "cancelled",
        reportMarkdown: "rapport",
        reportStatus: "RECEIVED",
        restitutionPipelineStatus: "PARTIAL",
        restitutionHandoffId: "rh_1",
        observationFreshAt: "2026-12-11T09:00:00.000Z",
        observations: [{ key: "stop", kind: "stop_requested", source: "PILOT", observedAt: "t", summary: "arrêt" }],
      },
      facts,
    );
    expect(merged.stopRequestedAt).toBe("2026-12-11T10:00:00.000Z");
    expect(merged.stopObservedAt).toBe("2026-12-11T10:01:00.000Z");
    expect(merged.transmissionFingerprint).toBe("fp");
    expect(merged.transmissionText).toBe("texte");
    expect(merged.terminalStatus).toBe("cancelled");
    expect(merged.reportMarkdown).toBe("rapport");
    expect(merged.reportStatus).toBe("RECEIVED");
    expect(merged.restitutionPipelineStatus).toBe("PARTIAL");
    expect(merged.restitutionHandoffId).toBe("rh_1");
    expect(merged.observations?.map((item) => item.key)).toEqual(["stop", "late"]);
  });

  it("does not replay a concluded collection and resumes an unfinished one", () => {
    expect(restitutionCollectionConcluded({ restitutionPipelineStatus: "COMPLETE" })).toBe(true);
    expect(restitutionCollectionConcluded({
      restitutionPipelineStatus: "PARTIAL",
      tripleRestitution: { collectedAt: "t" },
    })).toBe(false);
    expect(restitutionCollectionConcluded({
      restitutionPipelineStatus: "PARTIAL",
      restitutionCompletedAt: "t",
    })).toBe(true);
    expect(restitutionCollectionConcluded({ restitutionPipelineStatus: "PARTIAL" })).toBe(false);
    expect(restitutionCollectionConcluded({ restitutionPipelineStatus: "COLLECTING" })).toBe(false);
    expect(restitutionCollectionConcluded({})).toBe(false);
  });
});

describe("cockpit finish", () => {
  it("names the operational synthesis from known facts", () => {
    expect(cockpitSynthesis({
      terminalStatus: "finished",
      sdkAvailability: "received",
      handoffAvailability: "accessible",
      productionsAvailability: "publication_observed",
    }).join(" ")).toMatch(/terminée/);
    expect(cockpitSynthesis({
      terminalStatus: "finished",
      sdkAvailability: "format_incomplete",
      handoffExpectation: "not_planned",
      productionsExpectation: "not_planned",
    }).join(" ")).toMatch(/n'étaient pas attendues/);
    expect(cockpitSynthesis({
      terminalStatus: "finished",
      sdkAvailability: "received",
    }).join(" ")).toMatch(/réellement reçues/);
    expect(cockpitSynthesis({
      terminalStatus: "finished",
    }).join(" ")).not.toMatch(/publiés/);
    expect(cockpitSynthesis({
      terminalStatus: null,
      observationState: "unavailable",
    }).join(" ")).toMatch(/indisponible/);
    expect(cockpitSynthesis({
      stopRequestedAt: "t",
      terminalStatus: null,
    }).join(" ")).toMatch(/confirmation/);
  });

  it("renders the git scope as structured rows without authorizing an observed branch", () => {
    const presented = gitMandatePresentation({
      required: true,
      repositoryFullName: "horizon/app",
      baseRef: "main",
      workBranch: "qual/ex-008-v2",
      branchChoice: "delegated",
      gitEffect: "mutate",
      publicationOps: ["create_branch", "commit", "push"],
    }, null);
    expect(presented.rows.map((row) => row.title)).toEqual([
      "horizon/app",
      "qual/ex-008-v2",
      "Base : main",
      "Création de branche · Commit · Publication",
    ]);
    expect(presented.rows.map((row) => row.detail)).toContain("Modification du dépôt");
    expect(presented.rows.map((row) => row.detail)).toContain("Branche proposée · Choix délégué");
    expect(presented.rows.map((row) => `${row.title} ${row.detail ?? ""}`).join(" ")).not.toMatch(/Git est nécessaire/);
    const declared = gitMandatePresentation({
      required: true,
      repositoryFullName: "horizon/app",
      workBranch: "qual/ex-008-v2",
      branchChoice: "imposed",
      gitEffect: "read",
    }, "qual/other");
    expect(declared.rows.some((row) => row.title === "qual/other" && row.detail === "Branche déclarée")).toBe(true);
    expect(declared.rows.some((row) => row.title === "qual/ex-008-v2" && row.detail === "Branche imposée")).toBe(true);
    expect(gitMandatePresentation(null).rows[0]?.title).toBe("Besoin Git non indiqué");
  });
});

describe("finalization rules", () => {
  it("treats explicit exclusions as no planned git artifact and keeps a planned push", () => {
    const excluded = {
      gitEffect: "read" as const,
      excludedPublicationOps: ["create_branch", "commit", "push"] as const,
    };
    expect(gitProductionsExpectation(excluded)).toBe("not_planned");
    expect(reviewHandoffExpectation({ gitScope: excluded })).toBe("not_planned");
    expect(gitArtifactExpectation({ gitEffect: "read" })).toBe("unknown");
    expect(reviewHandoffExpectation({ gitScope: { gitEffect: "read" } })).toBe("unknown");
    expect(gitProductionsExpectation({ publicationOps: ["push"] })).toBe("expected");
    expect(reviewHandoffExpectation({ gitScope: { publicationOps: ["push"] } })).toBe("unknown");
    expect(reviewHandoffExpectation({
      acceptance: { commonObligations: COMMON_RESTITUTION_OBLIGATIONS },
      gitScope: excluded,
    })).toBe("expected");
  });

  it("refuses only another contract key with the same current title", () => {
    const rows = [
      { contractKey: "same", title: "Ancien", version: 1 },
      { contractKey: "same", title: "Analyse", version: 2 },
      { contractKey: "other", title: "Analyse", version: 1 },
    ];
    expect(duplicateContractTitle({ contractKey: "same", title: "Analyse", rows })).toBe(true);
    expect(duplicateContractTitle({ contractKey: "other", title: "Analyse", rows })).toBe(true);
    expect(duplicateContractTitle({ contractKey: "same", title: "Ancien", rows })).toBe(false);
    expect(duplicateContractTitle({ contractKey: "third", title: "Autre", rows })).toBe(false);
  });

  it("does not treat a missing boilerplate as a blocked restitution", () => {
    expect(restitutionBlockedReasons({
      title: "t",
      engagements: { willDo: "a", willNotDo: "b", expectedResult: "c", pilotControl: "d" },
      volets: { mission: "m", perimeter: "p", capabilitiesAuthority: "c", stopConditions: "s", proofsSources: "ps", integrity: "i" },
      instructionText: "instruction assez longue pour le corps",
      risks: [],
      exclusions: [],
      acceptance: { criteria: ["un"], expectedProofs: [] },
      executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
      stopConditions: [],
    } as never)).toEqual([]);
  });

  it("keeps a readable report from making a read-only mission look partial", () => {
    const view = projectRealizationFollowup({
      status: "COMPLETED",
      terminalStatus: "finished",
      sdkAvailability: "format_incomplete",
      handoffAvailability: "not_received",
      productionsAvailability: "not_observed",
      handoffExpectation: "not_planned",
      productionsExpectation: "not_planned",
    });
    expect(view.kind).toBe("finished_available");
    expect(view.badge).toBe("Terminée");
    expect(view.description).toMatch(/non prévu/);
    expect(view.description).not.toMatch(/trois/);
  });
});
