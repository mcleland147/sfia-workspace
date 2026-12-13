import { describe, expect, it } from "vitest";
import {
  draftBodyFromInvestigation,
  semanticWantsCorrectiveDraft,
  semanticWantsCursorContractPrepare,
} from "@/domains/conversation/nora-contract-bridge";
import {
  dispatchCursorRun,
  readScriptedTransmission,
  __resetScriptedCursorRunsForTests,
} from "@/domains/execution/cursor-sdk-adapter";
import { transmissionFingerprint } from "@/domains/execution/technical-contract-fingerprint";
import {
  projectCursorTransmission,
  projectIntegralContract,
} from "@/domains/execution/technical-contract";
import { contractRestitutionExpectations } from "@/domains/execution/git-mandate";
import {
  createEmptyInvestigation,
  evaluateContractReadiness,
} from "@/domains/conversation/investigation-state";
import {
  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
  type NoraTurnQualification,
} from "@/domains/conversation/semantic-qualification";
import {
  buildNoraCognitiveAnalysis,
  classifyAttachedNoraPayload,
  qualifyCursorRealization,
} from "@/domains/proofs/cursor-qualify";
import { BILAN_TAB_LABELS } from "@/components/figma/RealizationBilan";

describe("ML5 CA-01 Nora contract bridge helpers", () => {
  it("C14: semantic prepare / corrective from qualification", () => {
    const base: NoraTurnQualification = {
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      goal: "préparer mandat",
      projectIntention: "",
      desiredOutcome: "module",
      initialScope: "",
      proposedProjectName: "",
      intents: [
        {
          id: "p1",
          capabilityId: "d7.prepare_cursor_contract",
          mode: "PREPARE",
          parameters: { correctiveDraft: "true" },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
      clarifications: [],
      continueChoices: [],
      resourceReferences: [],
      replyDraft: "ok",
      preparationAssessment: "PROPOSAL",
      preparationAssessmentExplanation: "",
    };
    expect(semanticWantsCursorContractPrepare(base)).toBe(true);
    expect(semanticWantsCorrectiveDraft(base)).toBe(true);
  });

  it("refuses READY on empty investigation (C15 positive sufficiency)", () => {
    const inv = evaluateContractReadiness(createEmptyInvestigation("mission cursor"));
    expect(inv.contractReady).toBe(false);
    expect(inv.sources.some((s) => s.coverage === "CONSULTED")).toBe(false);
  });

  it("drafts a contract body from investigation with sources + business criteria", () => {
    const base = createEmptyInvestigation("réalisation cursor du module X");
    const inv = evaluateContractReadiness({
      ...base,
      desiredOutcome: "module X livré avec calcul correct",
      remainingWork: ["cas limite TVA 0%", "arrondi centimes"],
      sources: [
        { kind: "GIT", ref: "repo/README.md", coverage: "CONSULTED" },
        { kind: "D4", ref: "doc:spec", coverage: "VERIFIED" },
      ],
      exclusions: ["push GitHub"],
    });
    const body = draftBodyFromInvestigation(inv, {
      instructionFromNora: "Détail technique long de Nora pour le mandat.",
    });
    expect(body.instructionText).toMatch(/Sources consultées/);
    expect(body.instructionText).toMatch(/Détail technique long/);
    expect(body.instructionText).not.toMatch(/Élaboration Nora/);
    expect(body.instructionText).not.toMatch(/claim fence invalid/);
    expect(body.stopConditions.join(" ")).not.toMatch(/claim fence invalid/);
    expect(body.title).toBe("Contrat de réalisation");
    expect(body.acceptance.criteria).toContain("cas limite TVA 0%");
    expect(body.exclusions).toContain("push GitHub");
    expect(body.executor.kind).toBe("CURSOR_SDK_LOCAL");
  });

  it("keeps a missing fact out of the business exclusions", () => {
    const inv = evaluateContractReadiness({
      ...createEmptyInvestigation("mission"),
      desiredOutcome: "prototype visible",
      exclusions: ["DRAFT_INCOMPLETE — diagnostic technique"],
    });
    const body = draftBodyFromInvestigation(inv, {
      willDo: "Construire le prototype local",
      expectedResult: "Un écran affiche les situations",
      businessCriteria: [],
      productionExclusions: ["Pas d'accès au réseau"],
      gitNeed: "not_required",
    });
    expect(body.engagements.willDo).toBe("Construire le prototype local");
    expect(body.engagements.expectedResult).toBe("Un écran affiche les situations");
    expect(body.exclusions).toEqual(["Pas d'accès au réseau"]);
    expect(body.acceptance.criteria).toEqual([]);
    expect(body.gitScope).toEqual({
      required: false,
      determinantUnknown: false,
      gitEffect: "none",
    });
  });

  it("uses the realization mission rather than Nora's preparation objective", () => {
    const inv = evaluateContractReadiness({
      ...createEmptyInvestigation("Réviser le contrat de réalisation"),
      desiredOutcome: "Ajouter seulement la différence",
    });
    const body = draftBodyFromInvestigation(inv, {
      mission: "Construire la page locale à quatre états",
      willDo: "Construire la page locale à quatre états",
      expectedResult: "La page affiche les quatre états hors réseau",
      businessCriteria: ["Quatre états visibles"],
      expectedProofs: ["Page ouverte localement"],
      capabilitiesNeeded: ["édition locale"],
      permissionsNeeded: ["workspace de qualification"],
    });
    expect(body.volets.mission).toBe("Construire la page locale à quatre états");
    expect(body.instructionText).toContain("Construire la page locale à quatre états");
    expect(body.instructionText).not.toContain("Réviser le contrat de réalisation");
    expect(body.volets.proofsSources).toMatch(/source consultée|source observée/i);
    expect(body.volets.proofsSources).toMatch(/Sources nécessaires à la réalisation/);
    expect(body.acceptance.expectedProofs).toEqual(["Page ouverte localement"]);
    expect(body.executor.capabilities).toEqual(["édition locale"]);
    expect(body.executor.permissionsNeeded).toEqual(["workspace de qualification"]);
  });

  it("keeps Nora's instruction, title and realization sources distinct from Studio facts", async () => {
    const body = draftBodyFromInvestigation(createEmptyInvestigation("mission longue qui ne doit pas devenir le titre"), {
      title: "Page locale à quatre états",
      instructionFromNora:
        "## Objectif\nConstruire la page locale.\n\n## Cas limites\n- réseau absent\n- donnée vide",
      mission: "Construire la page locale à quatre états",
      willDo: "Construire la page locale à quatre états",
      expectedResult: "Quatre états visibles hors réseau",
      businessCriteria: ["Quatre états visibles"],
      realizationSources: ["acme/docs@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa path=docs/regles.md"],
      gitNeed: "required",
      gitEffect: "read",
      productionExclusions: ["Pas de publication distante"],
    });
    expect(body.title).toBe("Page locale à quatre états");
    expect(body.volets.realizationSources).toEqual([
      "acme/docs@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa path=docs/regles.md",
    ]);
    expect(body.gitScope?.required).toBe(true);
    expect(body.gitScope?.gitEffect).toBe("read");
    expect(body.gitScope?.businessMutation).toBeUndefined();
    const declared = draftBodyFromInvestigation(createEmptyInvestigation("mission"), {
      instructionFromNora: "Instruction assez longue pour rester le texte de Nora sans être remplacée.",
      gitNeed: "required",
      gitEffect: "read",
      publicationOps: ["commit", "push"],
      projectDeliverables: false,
    });
    expect(declared.gitScope?.businessMutation).toBe(false);
    expect(contractRestitutionExpectations(declared).productionsExpectation).toBe("not_planned");
    expect(body.instructionText.startsWith("# Instruction technique")).toBe(true);
    expect(body.instructionText.indexOf("## Objectif")).toBeLessThan(
      body.instructionText.indexOf("## Repères Studio"),
    );
    expect(body.instructionText).toContain("réseau absent");
    expect(body.instructionText).toContain("Sources nécessaires à la réalisation");
    expect(body.instructionText).toContain("ne deviennent effectives qu'avec la confirmation du Pilote");
    expect(body.instructionText).not.toContain("claim fence invalid");
    expect(body.instructionText).not.toContain("mission longue qui ne doit pas devenir le titre");
    expect(body.volets.mission).toBe("Construire la page locale à quatre états");
    expect(body.engagements.willDo).toBe("Construire la page locale à quatre états");
    expect(body.exclusions).toEqual(["Pas de publication distante"]);
    const integral = projectIntegralContract({
      contractId: "tctr_socle",
      contractKey: "rctr_socle",
      version: 1,
      fingerprint: "fp",
      status: "DRAFT",
      interventionId: "itv_socle",
      body,
    });
    expect(integral).toContain("## Engagements");
    expect(integral).toContain("## Instruction technique exacte");
    expect(integral).toContain("Ce chapitre est le champ d'instruction");
    expect(integral).toContain("## Critères");
    expect(integral).toContain("Quatre états visibles");
    expect(integral).toContain("Pas de publication distante");
    expect(integral).toContain("ne deviennent effectives qu'avec la confirmation du Pilote");
    const sent = projectCursorTransmission({
      contractMarkdown: integral,
      attemptId: "efx_socle",
      pilotId: "plt_socle",
      projectId: "prj_socle",
      mode: "SCRIPTED",
      workspaceCwd: "/tmp/socle",
      decisionId: null,
      qualificationRef: null,
    });
    expect(sent.startsWith(integral)).toBe(true);
    expect(sent).toContain("## Lancement");
    expect(sent).toContain("Elles ne modifient pas la mission.");
    expect(sent).not.toContain("claim fence invalid");
    const previousMode = process.env.SFIA_CURSOR_EFFECT_MODE;
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    const fp = transmissionFingerprint(sent);
    const dispatched = await dispatchCursorRun(
      {
        attemptId: "efx_socle",
        instructionText: body.instructionText,
        transmissionText: sent,
        instructionFingerprint: "fp",
        transmissionFingerprint: fp,
        workspaceCwd: "/tmp/socle",
        idempotencyKey: "efx_socle",
      },
      "SCRIPTED",
    );
    expect(dispatched.mode).toBe("SCRIPTED");
    expect(readScriptedTransmission("efx_socle")).toBe(sent);
    __resetScriptedCursorRunsForTests();
    process.env.SFIA_CURSOR_EFFECT_MODE = previousMode;
  });

  it("keeps a partial reading and a discovery out of the consulted sources", () => {
    const inv = createEmptyInvestigation("mission");
    inv.sources = [
      { kind: "D4", ref: "doc:lu", title: "Règles", versionOrSha: "v2", coverage: "CONSULTED" },
      { kind: "D4", ref: "doc:extrait", coverage: "PARTIAL" },
      { kind: "GIT", ref: "repo/index", coverage: "DISCOVERED" },
    ];
    const body = draftBodyFromInvestigation(inv, {
      instructionFromNora: "Construire le module local à partir des règles déjà lues par Nora.",
      mission: "Construire le module local",
      willDo: "Construire le module local",
      expectedResult: "Module testé localement",
      businessCriteria: ["Le module répond hors publication"],
    });
    expect(body.instructionText).toContain("doc:lu");
    expect(body.instructionText).toContain("titre=Règles");
    expect(body.instructionText).toContain("version=v2");
    expect(body.instructionText).toContain("Lectures partielles");
    expect(body.instructionText).toContain("doc:extrait");
    expect(body.instructionText).toContain("Découvertes non lues");
    expect(body.instructionText).not.toMatch(/Sources consultées par Nora :.*doc:extrait/);
    expect(body.instructionText).not.toMatch(/Sources consultées par Nora :.*repo\/index/);
  });
});

describe("ML5 CA-08 synthesis vs Nora cognitive classification", () => {
  it("classifies deterministic synthesis distinctly from NORA_COGNITIVE", () => {
    const q = qualifyCursorRealization({
      contractFingerprint: "fp",
      acceptanceCriteria: ["handoff RECEIVED"],
      handoffStatus: "RECEIVED",
      reportMarkdown: "# Rapport\nhandoff RECEIVED ok",
      manifest: { filesCreated: ["a.ts"], gaps: ["preuve tardive"] },
      terminalStatus: "finished",
    });
    const syn = buildNoraCognitiveAnalysis({
      qualification: q,
      attemptId: "att-1",
      contractTitle: "Module X",
      dossierIncomplete: true,
    });
    expect(classifyAttachedNoraPayload(syn)).toBe("DETERMINISTIC_SYNTHESIS");
    expect(syn).toMatch(/SYNTHÈSE DÉTERMINISTE CONSULTATIVE/);
    expect(syn).not.toMatch(/BRIEF TECHNIQUE DÉTERMINISTE/);
    expect(
      classifyAttachedNoraPayload(
        "[ANALYSE COGNITIVE NORA (D3)]\nAvis sourcé après run D3.",
      ),
    ).toBe("NORA_COGNITIVE");
  });
});

describe("ML5 CA-09 Figma D8 tab labels", () => {
  it("exposes the four Figma tab labels", () => {
    expect(Object.values(BILAN_TAB_LABELS)).toEqual([
      "SYNTHÈSE",
      "LIVRABLES ET TESTS",
      "GIT & PIÈCES",
      "ÉCARTS",
    ]);
  });
});
