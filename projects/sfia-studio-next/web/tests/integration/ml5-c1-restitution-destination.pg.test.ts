/**
 * C1 corrective — nominal Nora production resolves the Git SHA at the provider boundary.
 * The contract body does not receive a prebuilt destination.
 */
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
import {
  authorizeCursorExecution,
  dispatchCursorExecution,
  prepareCursorExecution,
  refuseCursorExecution,
} from "@/domains/execution/cursor-attempt-service";
import { readScriptedTransmission } from "@/domains/execution/cursor-sdk-adapter";
import { continuityTestHooks } from "@/domains/execution/realization-continuity";
import { transmissionFingerprint } from "@/domains/execution/technical-contract-fingerprint";
import { getTechnicalContract } from "@/domains/execution/technical-contract";
import { resolveGitHubProvider } from "@/domains/integrations/github-provider";
import {
  completeGitHubAuthorization,
  disconnectIntegration,
  startGitHubAuthorization,
} from "@/domains/integrations/authorization-service";
import { attachRepositoryToProject, detachProjectLink } from "@/domains/integrations/project-link-service";
import { listGitRefs, listProjectGitSources } from "@/domains/integrations/resource-service";
import { resetScriptedStore } from "@/domains/integrations/scripted-github-provider";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
import { newId } from "@/lib/ids";

async function attachedProject() {
  resetScriptedStore();
  const seeded = await seedPilotProjectWithCognitiveFiliation("c1-destination");
  const sessionId = newId("sid");
  const started = await startGitHubAuthorization(seeded.pilotId, "/settings/integrations", sessionId);
  const status = await completeGitHubAuthorization({
    pilotId: seeded.pilotId,
    state: started.state,
    studioSessionId: sessionId,
  });
  const repo = status.repositories[0]!;
  await attachRepositoryToProject(seeded.pilotId, seeded.projectId, repo.id);
  const listed = await listGitRefs({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    repositoryId: repo.id,
    refPrefix: repo.defaultBranch ?? "main",
  });
  const base = listed.refs.find((ref) => ref.name === (repo.defaultBranch ?? "main"));
  if (!base?.sha) throw new Error("scripted base SHA missing");
  await resolveGitHubProvider().createBranch(
    seeded.pilotId,
    repo.fullName,
    "qualif/restitution",
    base.sha,
  );
  return { seeded, repo, baseSha: base.sha.toLowerCase() };
}

async function produce(
  attached: Awaited<ReturnType<typeof attachedProject>>,
  git: {
    gitNeed: "required" | "not_required";
    gitEffect: "read" | "mutate" | "none";
    mission: string;
    proof: string;
  },
) {
  const { seeded, repo } = attached;
  const produced = await bridgeNoraTurnToContractPreparation({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    preparationId: seeded.preparationId,
    conversationId: newId("conv"),
    turnCommandId: newId("tcmd"),
    userText: git.mission,
    workId: seeded.cognitiveWorkId,
    workRevision: seeded.cognitiveRevision,
    qualification: {
      status: "READY",
      intents: [
        {
          id: "d7-prepare",
          capabilityId: "d7.prepare_cursor_contract",
          mode: "PREPARE",
          parameters: {},
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
      goal: git.mission,
      desiredOutcome: "Un résultat vérifiable",
      replyDraft: "",
    } as never,
    observedSources: [{ kind: "GIT", ref: "acme/docs-projet@main", coverage: "CONSULTED" }],
    productionInstruction: `${git.mission}. Instruction technique assez longue pour le contrat.`,
    acceptanceCriteria: ["le critère Nora reste présent"],
    expectedProofs: [git.proof],
    mission: git.mission,
    willDo: git.mission,
    expectedResult: "Un résultat vérifiable",
    attemptPrepare: true,
    realizationOperation: "first",
    gitNeed: git.gitNeed,
    gitEffect: git.gitEffect,
    repositoryFullName: repo.fullName,
    canonicalProduction: canonicalContractProduction({
      productionInstruction: `${git.mission}. Instruction technique assez longue pour le contrat.`,
      acceptanceCriteria: ["le critère Nora reste présent"],
      desiredOutcome: "Un résultat vérifiable",
      realizationOperation: "first",
      mission: git.mission,
      willDo: git.mission,
      expectedResult: "Un résultat vérifiable",
      expectedProofs: [git.proof],
      gitNeed: git.gitNeed,
      gitEffect: git.gitEffect,
      repositoryFullName: repo.fullName,
    }),
  });
  expect(produced.prepared?.contractId).toBeTruthy();
  const contract = await getTechnicalContract({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    contractId: produced.prepared!.contractId,
  });
  return { seeded, contract };
}

describe("C1 nominal restitution destination", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
    process.env.STUDIO_LANE = "DEV";
    process.env.STUDIO_ALLOW_SCRIPTED_GITHUB = "1";
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    process.env.SFIA_CURSOR_WORKSPACE_ROOT = mkdtempSync(join(tmpdir(), "sfia-c1-ws-"));
  });

  it("reaches READY for a mutation, an audit and an external mission from the provider SHA", async () => {
    for (const git of [
      { gitNeed: "required" as const, gitEffect: "mutate" as const, mission: "Modifier le module local", proof: "diff du module" },
      { gitNeed: "required" as const, gitEffect: "read" as const, mission: "Auditer le module sans le modifier", proof: "note de lecture" },
      { gitNeed: "not_required" as const, gitEffect: "none" as const, mission: "Concevoir hors du dépôt", proof: "référence native de l'outil" },
    ]) {
      const attached = await attachedProject();
      const { seeded, contract } = await produce(attached, git);
      expect(contract.body.acceptance.criteria).toContain("le critère Nora reste présent");
      expect(contract.body.acceptance.expectedProofs).toContain(git.proof);
      expect(contract.body.acceptance.commonObligations?.sdkReport).toMatch(/Rapport SDK/);
      expect(contract.body.acceptance.commonObligations?.reviewHandoff).toMatch(/Review Handoff/);
      expect(contract.body.acceptance.commonObligations?.gitProductions).toMatch(/Productions Git/);
      expect(contract.body.gitScope?.repositoryFullName).toBe(attached.repo.fullName);
      expect(contract.body.gitScope?.workBranch).toBeUndefined();
      expect(contract.body.gitScope?.baseSha).toBeUndefined();
      expect(contract.body.gitScope?.restitutionFolderRule).toBeUndefined();
      expect(contract.body.gitScope?.publicationOps).toBeUndefined();
      expect(contract.body.gitScope?.businessMutation).toBe(git.gitEffect === "mutate");
      expect(contract.body.acceptance.commonObligations?.formatVersion).toBe("v1");
      const ready = await qualifyTechnicalContractReadyServerSide({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: contract.id,
        preparationId: seeded.preparationId,
      });
      expect(ready.status).toBe("READY");
    }
  });

  it("reaches READY without an attached repository and still prepares after detach", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("c1-absent");
    const missing = await bridgeNoraTurnToContractPreparation({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      conversationId: newId("conv"),
      turnCommandId: newId("tcmd"),
      userText: "Préparer sans dépôt",
      workId: seeded.cognitiveWorkId,
      workRevision: seeded.cognitiveRevision,
      qualification: {
        status: "READY",
        intents: [
        {
          id: "d7-prepare",
          capabilityId: "d7.prepare_cursor_contract",
          mode: "PREPARE",
          parameters: {},
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
        goal: "Préparer sans dépôt",
        desiredOutcome: "Un constat",
        replyDraft: "",
      } as never,
      observedSources: [{ kind: "GIT", ref: "acme/docs-projet@main", coverage: "CONSULTED" }],
      productionInstruction: "Préparer sans dépôt. Instruction technique assez longue pour le contrat.",
      acceptanceCriteria: ["le critère Nora reste présent"],
      mission: "Préparer sans dépôt",
      willDo: "Préparer sans dépôt",
      expectedResult: "Un constat",
      attemptPrepare: true,
      realizationOperation: "first",
      gitNeed: "not_required",
      gitEffect: "none",
      canonicalProduction: canonicalContractProduction({
        productionInstruction: "Préparer sans dépôt. Instruction technique assez longue pour le contrat.",
        acceptanceCriteria: ["le critère Nora reste présent"],
        desiredOutcome: "Un constat",
        realizationOperation: "first",
        mission: "Préparer sans dépôt",
        willDo: "Préparer sans dépôt",
        expectedResult: "Un constat",
        gitNeed: "not_required",
        gitEffect: "none",
      }),
    });
    const draft = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: missing.prepared!.contractId,
    });
    expect(draft.status).toBe("DRAFT");
    expect(draft.body.gitScope?.repositoryFullName).toBeUndefined();
    expect(draft.body.gitScope?.publicationOps).toBeUndefined();
    const ready = await qualifyTechnicalContractReadyServerSide({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: draft.id,
      preparationId: seeded.preparationId,
    });
    expect(ready.status).toBe("READY");

    const attached = await attachedProject();
    const { seeded: readySeed, contract } = await produce(attached, {
      gitNeed: "required",
      gitEffect: "read",
      mission: "Auditer puis détacher",
      proof: "note de lecture",
    });
    await qualifyTechnicalContractReadyServerSide({
      pilotId: readySeed.pilotId,
      projectId: readySeed.projectId,
      contractId: contract.id,
      preparationId: readySeed.preparationId,
    });
    const sources = await listProjectGitSources(readySeed.pilotId, readySeed.projectId);
    await detachProjectLink(readySeed.pilotId, readySeed.projectId, sources[0]!.linkId);
    const prepared = await prepareCursorExecution({
      pilotId: readySeed.pilotId,
      projectId: readySeed.projectId,
      contractId: contract.id,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    expect(prepared.attemptId).toBeTruthy();
    expect(prepared.plan.workspaceCwd).toBeTruthy();
    expect(prepared.plan.gitScope?.repositoryFullName).toBe(attached.repo.fullName);
  });

  it("keeps a stated branch and still transmits after GitHub disconnect", async () => {
    const attached = await attachedProject();
    const blocked = await bridgeNoraTurnToContractPreparation({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      preparationId: attached.seeded.preparationId,
      conversationId: newId("conv"),
      turnCommandId: newId("tcmd"),
      userText: "Modifier sur main",
      workId: attached.seeded.cognitiveWorkId,
      workRevision: attached.seeded.cognitiveRevision,
      qualification: {
        status: "READY",
        intents: [
        {
          id: "d7-prepare",
          capabilityId: "d7.prepare_cursor_contract",
          mode: "PREPARE",
          parameters: {},
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
        goal: "Modifier sur main",
        desiredOutcome: "Un résultat vérifiable",
        replyDraft: "",
      } as never,
      observedSources: [{ kind: "GIT", ref: "acme/docs-projet@main", coverage: "CONSULTED" }],
      productionInstruction: "Modifier sur main. Instruction technique assez longue pour le contrat.",
      acceptanceCriteria: ["le critère Nora reste présent"],
      mission: "Modifier sur main",
      willDo: "Modifier sur main",
      expectedResult: "Un résultat vérifiable",
      attemptPrepare: true,
      realizationOperation: "first",
      gitNeed: "required",
      gitEffect: "mutate",
      workBranch: "main",
      repositoryFullName: attached.repo.fullName,
      canonicalProduction: canonicalContractProduction({
        productionInstruction: "Modifier sur main. Instruction technique assez longue pour le contrat.",
        acceptanceCriteria: ["le critère Nora reste présent"],
        desiredOutcome: "Un résultat vérifiable",
        realizationOperation: "first",
        mission: "Modifier sur main",
        willDo: "Modifier sur main",
        expectedResult: "Un résultat vérifiable",
        gitNeed: "required",
        gitEffect: "mutate",
        workBranch: "main",
        repositoryFullName: attached.repo.fullName,
      }),
    });
    const protectedContract = await getTechnicalContract({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      contractId: blocked.prepared!.contractId,
    });
    const qualified = await qualifyTechnicalContractReadyServerSide({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      contractId: protectedContract.id,
      preparationId: attached.seeded.preparationId,
    });
    expect(qualified.status).toBe("READY");
    expect(protectedContract.body.gitScope?.workBranch).toBe("main");
    const mainPrepared = await prepareCursorExecution({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      contractId: protectedContract.id,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId: mainPrepared.attemptId,
      statement: "Oui, cette version",
      inspectedFingerprint: protectedContract.fingerprint,
      confirmed: true,
      inspectedQualificationRef: mainPrepared.plan.qualificationRef ?? null,
    });
    const mainDispatched = await dispatchCursorExecution({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId: mainPrepared.attemptId,
    });
    expect(mainDispatched.live.transmissionText).toContain("Branche indiquée : main");
    expect(mainDispatched.live.transmissionText).toContain("Opérations indiquées : non établies");

    const revokedAttachment = await attachedProject();
    const { seeded, contract } = await produce(revokedAttachment, {
      gitNeed: "required",
      gitEffect: "read",
      mission: "Auditer puis révoquer",
      proof: "note de lecture",
    });
    await qualifyTechnicalContractReadyServerSide({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: contract.id,
      preparationId: seeded.preparationId,
    });
    const ready = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: contract.id,
    });
    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: contract.id,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Oui, cette version",
      inspectedFingerprint: ready.fingerprint,
      confirmed: true,
      inspectedQualificationRef: prepared.plan.qualificationRef ?? null,
    });
    await disconnectIntegration(seeded.pilotId);
    const dispatched = await dispatchCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
    });
    expect(readScriptedTransmission(prepared.attemptId)).toContain(contract.body.instructionText);
    expect(dispatched.live.transmissionText).toContain(revokedAttachment.repo.fullName);
    expect(dispatched.live.transmissionText).toContain("Opérations indiquées : non établies");
    expect(dispatched.idempotent).toBe(false);
  });

  it("hands the integral contract to the scripted adapter for a mutation and an audit", async () => {
    for (const git of [
      { gitNeed: "required" as const, gitEffect: "mutate" as const, mission: "Modifier et restituer", proof: "diff du module" },
      { gitNeed: "required" as const, gitEffect: "read" as const, mission: "Auditer et restituer", proof: "note de lecture" },
    ]) {
      const attached = await attachedProject();
      const { seeded, contract } = await produce(attached, git);
      await qualifyTechnicalContractReadyServerSide({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: contract.id,
        preparationId: seeded.preparationId,
      });
      const ready = await getTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: contract.id,
      });
      const prepared = await prepareCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: contract.id,
        correlationKey: newId("corr"),
        workspaceKey: "default",
      });
      await authorizeCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
        statement: "Oui, cette version",
        inspectedFingerprint: ready.fingerprint,
        confirmed: true,
        inspectedQualificationRef: prepared.plan.qualificationRef ?? null,
      });
      const dispatched = await dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      });
      const payload = readScriptedTransmission(prepared.attemptId);
      expect(payload).toBeTruthy();
      expect(payload).toContain(ready.fingerprint);
      expect(payload).toContain(ready.body.acceptance.commonObligations?.sdkReport);
      expect(payload).toContain(attached.repo.fullName);
      expect(payload).toContain("sfia.cursor.sdk-report");
      expect(payload).toContain(`Tentative : ${prepared.attemptId}`);
      expect(payload).toContain("Mode : SCRIPTED");
      expect(dispatched.live.transmissionFingerprint).toBe(transmissionFingerprint(payload!));
      expect(dispatched.live.transmissionFingerprint).not.toBe(ready.fingerprint);
      expect(dispatched.live.transmissionText).toBe(payload);
      const replay = await dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      });
      expect(replay.idempotent).toBe(true);
      expect(readScriptedTransmission(prepared.attemptId)).toBe(payload);
    }
  });

  it("still transmits when the GitHub integration is disconnected after the claim", async () => {
    const attached = await attachedProject();
    const { seeded, contract } = await produce(attached, {
      gitNeed: "required",
      gitEffect: "read",
      mission: "Auditer puis révoquer après claim",
      proof: "note de lecture",
    });
    await qualifyTechnicalContractReadyServerSide({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: contract.id,
      preparationId: seeded.preparationId,
    });
    const ready = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: contract.id,
    });
    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: contract.id,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Oui, cette version",
      inspectedFingerprint: ready.fingerprint,
      confirmed: true,
      inspectedQualificationRef: prepared.plan.qualificationRef ?? null,
    });
    continuityTestHooks.afterClaimBeforeRecheck = async () => {
      await disconnectIntegration(seeded.pilotId);
    };
    try {
      const dispatched = await dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      });
      expect(readScriptedTransmission(prepared.attemptId)).toContain(ready.fingerprint);
      expect(dispatched.live.transmissionText).toBe(readScriptedTransmission(prepared.attemptId));
    } finally {
      continuityTestHooks.afterClaimBeforeRecheck = null;
    }
  });

  it("does not transmit when the Pilot refuses", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("c1-refuse");
    const missing = await bridgeNoraTurnToContractPreparation({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      conversationId: newId("conv"),
      turnCommandId: newId("tcmd"),
      userText: "Produire un corpus local",
      workId: seeded.cognitiveWorkId,
      workRevision: seeded.cognitiveRevision,
      qualification: {
        status: "READY",
        intents: [
          {
            id: "d7-prepare",
            capabilityId: "d7.prepare_cursor_contract",
            mode: "PREPARE",
            parameters: {},
            constraints: [],
            dependsOn: [],
            sourceEvidence: [],
          },
        ],
        goal: "Produire un corpus local",
        desiredOutcome: "Un dossier markdown",
        replyDraft: "",
      } as never,
      observedSources: [],
      productionInstruction: "Produire un corpus local. Instruction technique assez longue pour le contrat.",
      acceptanceCriteria: ["le critère Nora reste présent"],
      mission: "Produire un corpus local",
      willDo: "Produire un corpus local",
      expectedResult: "Un dossier markdown",
      attemptPrepare: true,
      realizationOperation: "first",
      gitNeed: "not_required",
      gitEffect: "none",
      canonicalProduction: canonicalContractProduction({
        productionInstruction: "Produire un corpus local. Instruction technique assez longue pour le contrat.",
        acceptanceCriteria: ["le critère Nora reste présent"],
        desiredOutcome: "Un dossier markdown",
        realizationOperation: "first",
        mission: "Produire un corpus local",
        willDo: "Produire un corpus local",
        expectedResult: "Un dossier markdown",
        gitNeed: "not_required",
        gitEffect: "none",
      }),
    });
    await qualifyTechnicalContractReadyServerSide({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: missing.prepared!.contractId,
      preparationId: seeded.preparationId,
    });
    const ready = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: missing.prepared!.contractId,
    });
    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: ready.id,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    const refused = await refuseCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Non",
      inspectedFingerprint: ready.fingerprint,
    });
    expect(refused.status).toBe("CANCELLED");
    expect(readScriptedTransmission(prepared.attemptId)).toBeNull();
    await expect(
      dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      }),
    ).rejects.toThrow(/AUTHORIZED|statut|Décision|refus/i);
  });
});
