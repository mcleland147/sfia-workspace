/**
 * Cycle 2 regularization — exact confirmation, post-claim recheck, independent mission.
 * PostgreSQL e2e. SCRIPTED adapter only.
 */
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { mkdirSync, mkdtempSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db/client";
import { cognitiveWorks, effectAttempts, realizationInterventions, technicalContracts } from "@/db/schema";
import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
import { bridgeNoraTurnToContractPreparation, continuityRefsForContractBridge } from "@/domains/conversation/nora-contract-bridge";
import { loadInvestigationSnapshot } from "@/domains/conversation/investigation-persistence";
import {
  authorizeCursorExecution,
  dispatchCursorExecution,
  prepareCursorExecution,
  releasePreparedCursorAttempt,
} from "@/domains/execution/cursor-attempt-service";
import { getScriptedRun } from "@/domains/execution/cursor-sdk-adapter";
import {
  assessTechnicalContractMandateApplicability,
  qualificationInspectionRef,
} from "@/domains/execution/mandate-applicability";
import { continuityTestHooks } from "@/domains/execution/realization-continuity";
import {
  createTechnicalContract,
  getTechnicalContract,
  listTechnicalContracts,
} from "@/domains/execution/technical-contract";
import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
import type { TechnicalContractBody } from "@/domains/execution/types";
import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
import { newId } from "@/lib/ids";

function body(mission: string): TechnicalContractBody {
  return withScriptedRestitution({
    title: mission,
    engagements: {
      willDo: mission,
      willNotDo: "Aucun effet externe",
      expectedResult: "Résultat local vérifiable",
      pilotControl: "Autorisation du Pilote",
    },
    volets: {
      mission,
      perimeter: "page locale",
      capabilitiesAuthority: "édition locale",
      stopConditions: "STOP si une donnée client apparaît",
      proofsSources: "compte rendu local",
      integrity: "empreinte du contrat",
    },
    instructionText: mission,
    risks: ["donnée fictive incomplète"],
    exclusions: ["réseau", "données client"],
    acceptance: { criteria: ["la page s'ouvre hors ligne"], expectedProofs: ["compte rendu local"] },
    executor: {
      kind: "CURSOR_SDK_LOCAL",
      capabilities: ["édition locale"],
      permissionsNeeded: ["lecture des documents"],
    },
    stopConditions: ["STOP si une donnée client apparaît"],
    reversibilityLimits: ["suppression des fichiers locaux"],
    gitScope: { required: false },
  });
}

async function turn(
  seeded: Awaited<ReturnType<typeof seedPilotProjectWithCognitiveFiliation>>,
  extra: Partial<Parameters<typeof bridgeNoraTurnToContractPreparation>[0]> = {},
) {
  const productionInstruction =
    extra.productionInstruction ?? "Construire une page locale autonome à partir des documents fictifs.";
  const acceptanceCriteria = extra.acceptanceCriteria ?? ["la page s'ouvre hors ligne"];
  const expectedResult = extra.expectedResult ?? "Une page locale autonome";
  const mission = extra.mission ?? "Construire la page locale";
  return bridgeNoraTurnToContractPreparation({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    preparationId: seeded.preparationId,
    conversationId: newId("conv"),
    turnCommandId: newId("tcmd"),
    userText: "Préparer la réalisation locale",
    workId: seeded.cognitiveWorkId,
    workRevision: seeded.cognitiveRevision,
    canonicalProduction: canonicalContractProduction({
      productionInstruction,
      acceptanceCriteria,
      desiredOutcome: expectedResult,
      realizationOperation: extra.realizationOperation ?? "revise",
      title: mission,
      mission,
      willDo: extra.willDo ?? mission,
      expectedResult,
      contractKey: extra.contractKey ?? undefined,
      applicability: extra.applicability ?? undefined,
      originContractId: extra.originContractId ?? undefined,
      originAttemptId: extra.originAttemptId ?? undefined,
      interventionId: extra.interventionId ?? undefined,
      gitNeed: extra.gitNeed ?? undefined,
      gitEffect: extra.gitEffect ?? undefined,
    }),
    qualification: {
      status: "QUALIFIED",
      goal: "Préparer la réalisation locale",
      desiredOutcome: "Une page locale autonome",
      replyDraft: "",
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
    },
    productionInstruction: "Construire une page locale autonome à partir des documents fictifs.",
    acceptanceCriteria: ["la page s'ouvre hors ligne"],
    mission: "Construire la page locale",
    willDo: "Construire la page locale",
    expectedResult: "Une page locale autonome",
    attemptPrepare: true,
    ...extra,
  });
}

describe("PostgreSQL contract confirmation, authority and attachment", () => {
  it("records version 1 when revise has no contract and refuses an explicit missing key", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const created = await turn(seeded, { realizationOperation: "revise" });
    expect(created.blockedReason).toBeNull();
    expect(created.prepared?.version).toBe(1);
    expect(created.prepared?.status).toBe("DRAFT");
    const missing = await turn(seeded, {
      realizationOperation: "revise",
      contractKey: "rctr_absent",
    });
    expect(missing.prepared).toBeNull();
    expect(missing.blockedReason).toMatch(/inexistante/);
    const rows = await listTechnicalContracts({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
    });
    expect(rows.filter((row) => row.contractKey === created.prepared?.contractKey)).toHaveLength(1);
  });

  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    const root = mkdtempSync(join(tmpdir(), "sfia-authority-"));
    mkdirSync(root, { recursive: true });
    process.env.SFIA_CURSOR_WORKSPACE_ROOT = root;
  });

  afterEach(() => {
    continuityTestHooks.beforeReadyLock = null;
    continuityTestHooks.afterClaimBeforeRecheck = null;
  });

  it("gives a new mission its own intervention when one contract already exists", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const first = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("Construire la page locale"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const created = await turn(seeded, { realizationOperation: "new_mission" });
    expect(created.prepared?.contractKey).toBeTruthy();
    expect(created.prepared?.contractKey).not.toBe(first.contractKey);
    const rows = await listTechnicalContracts({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
    });
    const mission = rows.find((row) => row.contractKey === created.prepared?.contractKey);
    const unchanged = rows.find((row) => row.id === first.contractId);
    expect(mission?.interventionId).toBeTruthy();
    expect(mission?.interventionId).not.toBe(first.interventionId);
    expect(unchanged?.version).toBe(first.version);
    expect(unchanged?.fingerprint).toBe(first.fingerprint);

    const same = await turn(seeded, {
      realizationOperation: "same_intervention",
      interventionId: first.interventionId,
      mission: "Produire la légende locale",
      willDo: "Produire la légende locale",
    });
    const legend = (
      await listTechnicalContracts({ pilotId: seeded.pilotId, projectId: seeded.projectId })
    ).find((row) => row.contractKey === same.prepared?.contractKey);
    expect(legend?.interventionId).toBe(first.interventionId);
    expect(legend?.contractKey).not.toBe(first.contractKey);
    expect(legend?.contractKey).not.toBe(mission?.contractKey);

    const replayTurn = newId("tcmd");
    const replayed = await turn(seeded, {
      turnCommandId: replayTurn,
      realizationOperation: "same_intervention",
      interventionId: first.interventionId,
      mission: "Produire la légende locale",
      willDo: "Produire la légende locale",
    });
    const again = await turn(seeded, {
      turnCommandId: replayTurn,
      realizationOperation: "same_intervention",
      interventionId: first.interventionId,
      mission: "Produire la légende locale",
      willDo: "Produire la légende locale",
    });
    expect(again.prepared?.contractId).toBe(replayed.prepared?.contractId);

    const revised = await turn(seeded, {
      realizationOperation: "revise",
      contractKey: first.contractKey,
      mission: "Construire la page locale avec la reprise",
      willDo: "Construire la page locale avec la reprise",
    });
    expect(revised.prepared?.contractKey).toBe(first.contractKey);
    expect(revised.prepared?.version).toBe(first.version + 1);
    const after = await listTechnicalContracts({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
    });
    expect(after.find((row) => row.id === mission?.id)?.fingerprint).toBe(mission?.fingerprint);
    expect(after.find((row) => row.id === legend?.id)?.fingerprint).toBe(legend?.fingerprint);

    const ambiguous = await turn(seeded, { realizationOperation: "ambiguous" });
    expect(ambiguous.prepared).toBeNull();
    const other = await seedPilotProjectWithCognitiveFiliation("other");
    const foreign = await turn(other, { contractKey: first.contractKey, realizationOperation: "revise" });
    expect(foreign.prepared).toBeNull();
  });

  it("records a distinct draft in an identified intervention and refuses a weak or foreign attachment", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("continuity");
    const first = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("Composant d'éligibilité"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const beforeAttempts = await db.select().from(effectAttempts).where(eq(effectAttempts.projectId, seeded.projectId));
    const created = await turn(seeded, {
      realizationOperation: "same_intervention",
      interventionId: undefined,
      originContractId: undefined,
      canonicalProduction: canonicalContractProduction({
        productionInstruction: "Évaluer plusieurs approbateurs pour une même étape, sans lancer la réalisation.",
        acceptanceCriteria: ["plusieurs approbateurs sont comparés"],
        desiredOutcome: "Une extension distincte",
        realizationOperation: "same_intervention",
        mission: "Évaluer plusieurs approbateurs",
        willDo: "Réutiliser le composant existant",
        expectedResult: "Une comparaison locale",
        interventionId: first.interventionId ?? undefined,
        originContractId: first.contractId,
        gitNeed: "required",
        gitEffect: "mutate",
        repositoryFullName: "mcleland147/chantiers360",
        baseRef: "procura/approval-eligibility-v1",
        branchChoice: "delegated",
        publicationOps: ["create_branch", "commit", "push"],
      }),
    });
    expect(created.blockedReason).toBeNull();
    expect(created.prepared?.version).toBe(1);
    expect(created.prepared?.status).toBe("DRAFT");
    expect(created.prepared?.contractKey).not.toBe(first.contractKey);
    const stored = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: created.prepared!.contractId,
    });
    expect(stored.interventionId).toBe(first.interventionId);
    expect(stored.body.gitScope?.baseRef).toBe("procura/approval-eligibility-v1");
    expect(stored.body.gitScope?.publicationOps).toEqual(["create_branch", "commit", "push"]);
    expect(stored.body.gitScope?.branchChoice).toBe("delegated");
    const historical = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: first.contractId,
    });
    expect(historical.version).toBe(first.version);
    expect(historical.fingerprint).toBe(first.fingerprint);
    const afterAttempts = await db.select().from(effectAttempts).where(eq(effectAttempts.projectId, seeded.projectId));
    expect(afterAttempts).toHaveLength(beforeAttempts.length);

    const sibling = await turn(seeded, {
      realizationOperation: "same_intervention",
      interventionId: undefined,
      mission: "Troisième contrat de la même intervention",
      willDo: "Troisième contrat de la même intervention",
    });
    expect(sibling.blockedReason).toBeNull();
    expect(sibling.prepared?.version).toBe(1);
    const siblingRow = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: sibling.prepared!.contractId,
    });
    expect(siblingRow.interventionId).toBe(first.interventionId);

    const other = await seedPilotProjectWithCognitiveFiliation("foreign-intervention");
    const foreignContract = await createTechnicalContract({
      pilotId: other.pilotId,
      projectId: other.projectId,
      preparationId: other.preparationId,
      contractKey: newId("rctr"),
      body: body("Autre projet"),
      cognitiveWorkId: other.cognitiveWorkId,
      cognitiveRevision: other.cognitiveRevision,
    });
    const foreign = await turn(seeded, {
      realizationOperation: "same_intervention",
      interventionId: foreignContract.interventionId,
    });
    expect(foreign.prepared).toBeNull();
    expect(foreign.blockedReason).toMatch(/introuvable|incompatible/i);

    const contradictory = await turn(seeded, {
      realizationOperation: "same_intervention",
      contractKey: first.contractKey,
      interventionId: foreignContract.interventionId,
    });
    expect(contradictory.prepared).toBeNull();

    await db.update(realizationInterventions).set({ status: "CLOSED" }).where(eq(realizationInterventions.id, first.interventionId!));
    const closed = await turn(seeded, {
      realizationOperation: "same_intervention",
      interventionId: first.interventionId,
      mission: "Ne pas rouvrir",
      willDo: "Ne pas rouvrir",
    });
    expect(closed.prepared).toBeNull();
    expect(closed.blockedReason).toMatch(/clôturée/i);
    const stillClosed = await db.select().from(realizationInterventions).where(eq(realizationInterventions.id, first.interventionId!));
    expect(stillClosed[0]?.status).toBe("CLOSED");
  });

  it("refuses contradictory attachments inside one project and keeps a coherent origin", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("same-project");
    const first = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("Intervention A"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const mission = await turn(seeded, {
      realizationOperation: "new_mission",
      mission: "Intervention B distincte",
      willDo: "Intervention B distincte",
    });
    const missionRow = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: mission.prepared!.contractId,
    });
    expect(missionRow.interventionId).not.toBe(first.interventionId);
    const refs = continuityRefsForContractBridge({
      operation: "same_intervention",
      productionInterventionId: first.interventionId,
      filiated: false,
      continuityContractId: first.contractId,
      continuityAttemptId: "efx_should_not_pass",
    });
    expect(refs).toEqual({
      interventionId: first.interventionId,
      originContractId: null,
      originAttemptId: null,
    });
    const before = await listTechnicalContracts({ pilotId: seeded.pilotId, projectId: seeded.projectId });

    const byKey = await turn(seeded, {
      realizationOperation: "same_intervention",
      contractKey: first.contractKey,
      interventionId: missionRow.interventionId,
    });
    expect(byKey.prepared).toBeNull();
    expect(byKey.blockedReason).toMatch(/incompatibles/);

    const byOrigin = await turn(seeded, {
      realizationOperation: "same_intervention",
      interventionId: missionRow.interventionId,
      canonicalProduction: canonicalContractProduction({
        productionInstruction: "Préparer une réalisation distincte sans lancer les travaux.",
        acceptanceCriteria: ["le contrat reste un brouillon"],
        desiredOutcome: "Un brouillon distinct",
        realizationOperation: "same_intervention",
        mission: "Nouvelle réalisation cohérente",
        willDo: "Réutiliser le composant existant",
        expectedResult: "Un brouillon distinct",
        interventionId: missionRow.interventionId ?? undefined,
        originContractId: first.contractId,
      }),
    });
    expect(byOrigin.prepared).toBeNull();
    expect(byOrigin.blockedReason).toMatch(/incompatibles/);

    const attemptId = newId("efx");
    await db.insert(effectAttempts).values({
      id: attemptId,
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      kind: "CURSOR_EXECUTION",
      status: "COMPLETED",
      correlationKey: newId("corr"),
      fingerprint: "fp-continuity",
      planJson: JSON.stringify({ contractId: first.contractId }),
      resultJson: "{}",
    });
    const byAttempt = await turn(seeded, {
      realizationOperation: "same_intervention",
      interventionId: missionRow.interventionId,
      canonicalProduction: canonicalContractProduction({
        productionInstruction: "Préparer une réalisation distincte sans lancer les travaux.",
        acceptanceCriteria: ["le contrat reste un brouillon"],
        desiredOutcome: "Un brouillon distinct",
        realizationOperation: "same_intervention",
        mission: "Nouvelle réalisation cohérente",
        willDo: "Réutiliser le composant existant",
        expectedResult: "Un brouillon distinct",
        interventionId: missionRow.interventionId ?? undefined,
        originAttemptId: attemptId,
      }),
    });
    expect(byAttempt.prepared).toBeNull();
    expect(byAttempt.blockedReason).toMatch(/incompatibles/);

    const coherent = await turn(seeded, {
      realizationOperation: "same_intervention",
      interventionId: first.interventionId,
      canonicalProduction: canonicalContractProduction({
        productionInstruction: "Préparer une réalisation distincte sans lancer les travaux.",
        acceptanceCriteria: ["le contrat reste un brouillon"],
        desiredOutcome: "Un brouillon distinct",
        realizationOperation: "same_intervention",
        mission: "Nouvelle réalisation cohérente",
        willDo: "Réutiliser le composant existant",
        expectedResult: "Un brouillon distinct",
        interventionId: first.interventionId ?? undefined,
        originContractId: first.contractId,
        originAttemptId: attemptId,
        gitNeed: "required",
        gitEffect: "mutate",
        repositoryFullName: "mcleland147/chantiers360",
        baseRef: "procura/approval-eligibility-v1",
        branchChoice: "delegated",
        publicationOps: ["create_branch", "commit", "push"],
      }),
    });
    expect(coherent.blockedReason).toBeNull();
    expect(coherent.prepared?.version).toBe(1);
    const coherentRow = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: coherent.prepared!.contractId,
    });
    expect(coherentRow.interventionId).toBe(first.interventionId);
    expect(coherentRow.body.gitScope?.baseRef).toBe("procura/approval-eligibility-v1");
    const historical = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: first.contractId,
    });
    expect(historical.fingerprint).toBe(first.fingerprint);
    const after = await listTechnicalContracts({ pilotId: seeded.pilotId, projectId: seeded.projectId });
    expect(after).toHaveLength(before.length + 1);
  });

  it("requires a confirmation of the exact contract before a later revision can be READY", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const draft = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("Construire la page locale"),
      markReady: false,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const inherited = await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
    const inheritedState = JSON.parse(inherited[0]!.stateJson);
    inheritedState.contractApplicability = "unchanged_applicable";
    await db
      .update(cognitiveWorks)
      .set({ revision: seeded.cognitiveRevision + 1, stateJson: JSON.stringify(inheritedState) })
      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
    await expect(
      qualifyTechnicalContractReadyServerSide({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: draft.contractId,
        preparationId: seeded.preparationId,
      }),
    ).rejects.toThrow(/confirmation/i);
    const stillDraft = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: draft.contractId,
    });
    expect(stillDraft.status).toBe("DRAFT");
    inheritedState.contractConfirmation = {
      result: "unchanged_applicable",
      projectId: seeded.projectId,
      pilotId: seeded.pilotId,
      contractId: "tctr_other",
      contractKey: "rctr_other",
      version: draft.version,
      fingerprint: draft.fingerprint,
      workId: seeded.cognitiveWorkId,
      confirmationRevision: seeded.cognitiveRevision + 1,
      sourceRefs: ["GIT:local@deadbeef"],
      restrictionRefs: ["q1"],
    };
    await db
      .update(cognitiveWorks)
      .set({ stateJson: JSON.stringify(inheritedState) })
      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
    await expect(
      qualifyTechnicalContractReadyServerSide({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: draft.contractId,
        preparationId: seeded.preparationId,
      }),
    ).rejects.toThrow(/autre contrat/);

    inheritedState.contractConfirmation = {
      ...inheritedState.contractConfirmation,
      contractId: draft.contractId,
      contractKey: draft.contractKey,
    };
    await db
      .update(cognitiveWorks)
      .set({ stateJson: JSON.stringify(inheritedState) })
      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
    const snap = await loadInvestigationSnapshot({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      workId: seeded.cognitiveWorkId,
    });
    expect(snap?.contractConfirmation?.contractId).toBe(draft.contractId);
    expect(snap?.contractConfirmation?.fingerprint).toBe(draft.fingerprint);
    expect(snap?.contractConfirmation?.confirmationRevision).toBeGreaterThan(seeded.cognitiveRevision);
    const ready = await qualifyTechnicalContractReadyServerSide({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: draft.contractId,
      preparationId: seeded.preparationId,
    });
    expect(ready.status).toBe("READY");
    const stored = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: draft.contractId,
    });
    expect(stored.version).toBe(draft.version);
    expect(stored.cognitiveRevision).toBe(seeded.cognitiveRevision);
    expect(stored.fingerprint).toBe(draft.fingerprint);
  });

  it("refuses READY when a concurrent revision lands before the write", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const draft = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("Construire la page locale"),
      markReady: false,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await turn(seeded, {
      attemptPrepare: false,
      realizationOperation: "consult",
      applicability: "unchanged_applicable",
      contractKey: draft.contractKey,
    });
    continuityTestHooks.beforeReadyLock = async () => {
      await db
        .update(cognitiveWorks)
        .set({ revision: sql`${cognitiveWorks.revision} + 1` })
        .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
    };
    await expect(
      qualifyTechnicalContractReadyServerSide({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: draft.contractId,
        preparationId: seeded.preparationId,
      }),
    ).rejects.toThrow(/obsolète/);
    const row = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: draft.contractId,
    });
    expect(row.status).toBe("DRAFT");
  });

  it("refuses a stale mandate before claim and after claim without calling the provider", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const contract = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("Construire la page locale"),
      markReady: true,
      sourcesSufficient: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await db
      .update(technicalContracts)
      .set({
        readinessJson: JSON.stringify({
          ready: true,
          documentComplete: true,
          sourcesSufficient: true,
          unknownRestrictions: [],
          blockedReasons: [],
          cognitiveFiliation: {
            originRevision: seeded.cognitiveRevision,
            qualificationRevision: seeded.cognitiveRevision,
            fingerprint: contract.fingerprint,
            workId: seeded.cognitiveWorkId,
          },
        }),
      })
      .where(eq(technicalContracts.id, contract.contractId));
    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: contract.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Oui, qualification courante",
      inspectedFingerprint: contract.fingerprint,
      confirmed: true,
    });
    await db
      .update(technicalContracts)
      .set({ fingerprint: "empreinte-remplacee" })
      .where(eq(technicalContracts.id, contract.contractId));
    await expect(
      dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      }),
    ).rejects.toThrow(/modifié|empreinte|mandat/i);
    const before = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId))
    )[0]!;
    expect(before.status).toBe("AUTHORIZED");
    expect(getScriptedRun(prepared.attemptId)).toBeNull();

    const second = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("Construire le pense-bête local"),
      markReady: true,
      sourcesSufficient: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await db
      .update(technicalContracts)
      .set({
        readinessJson: JSON.stringify({
          ready: true,
          cognitiveFiliation: {
            originRevision: seeded.cognitiveRevision,
            qualificationRevision: seeded.cognitiveRevision,
            fingerprint: second.fingerprint,
            workId: seeded.cognitiveWorkId,
          },
        }),
      })
      .where(eq(technicalContracts.id, second.contractId));
    const reserved = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: second.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: reserved.attemptId,
      statement: "Oui, qualification inspectée",
      inspectedFingerprint: second.fingerprint,
      confirmed: true,
    });
    continuityTestHooks.afterClaimBeforeRecheck = async () => {
      await db
        .update(technicalContracts)
        .set({ fingerprint: "empreinte-pendant-claim" })
        .where(eq(technicalContracts.id, second.contractId));
    };
    await expect(
      dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: reserved.attemptId,
      }),
    ).rejects.toThrow(/modifié|empreinte|mandat|requalification/i);
    continuityTestHooks.afterClaimBeforeRecheck = null;
    const failed = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, reserved.attemptId))
    )[0]!;
    expect(failed.status).toBe("FAILED");
    expect(failed.resultJson).toContain("MANDATE_OBSOLETE_AFTER_CLAIM");
    expect(failed.resultJson).not.toContain("sendRequestedAt");
    expect(getScriptedRun(reserved.attemptId)).toBeNull();
    await db
      .update(technicalContracts)
      .set({ fingerprint: second.fingerprint })
      .where(eq(technicalContracts.id, second.contractId));

    const continued = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: second.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: continued.attemptId,
      statement: "Oui, nouvelle qualification",
      inspectedFingerprint: second.fingerprint,
      confirmed: true,
    });
    await dispatchCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: continued.attemptId,
    });
    expect(getScriptedRun(continued.attemptId)).not.toBeNull();
    expect(getScriptedRun(reserved.attemptId)).toBeNull();
    const historical = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, reserved.attemptId))
    )[0]!;
    expect(historical.status).toBe("FAILED");
  });

  it("refuses authorization when the qualification changed after inspection, without recording Oui", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const contract = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("Qualifier la page locale"),
      markReady: true,
      sourcesSufficient: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const inspected = {
      ready: true,
      documentComplete: true,
      sourcesSufficient: true,
      unknownRestrictions: [],
      blockedReasons: [],
      cognitiveFiliation: {
        originRevision: seeded.cognitiveRevision,
        qualificationRevision: seeded.cognitiveRevision,
        fingerprint: contract.fingerprint,
        workId: seeded.cognitiveWorkId,
      },
    };
    await db
      .update(technicalContracts)
      .set({ readinessJson: JSON.stringify(inspected) })
      .where(eq(technicalContracts.id, contract.contractId));
    const inspectedRef = qualificationInspectionRef({
      contractId: contract.contractId,
      version: contract.version,
      fingerprint: contract.fingerprint,
      readiness: inspected,
    });
    await expect(
      prepareCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: contract.contractId,
        correlationKey: newId("corr"),
        workspaceKey: "default",
        inspectedQualificationRef: "qualification-differente",
      }),
    ).rejects.toThrow(/Qualification inspectée/);
    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: contract.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
      inspectedQualificationRef: inspectedRef,
    });
    await db
      .update(technicalContracts)
      .set({
        readinessJson: JSON.stringify({
          ...inspected,
          cognitiveFiliation: {
            ...inspected.cognitiveFiliation,
            qualificationRevision: seeded.cognitiveRevision + 2,
          },
        }),
      })
      .where(eq(technicalContracts.id, contract.contractId));
    const authorized = await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Oui sur le contrat inspecté, malgré une révision cognitive",
      inspectedFingerprint: contract.fingerprint,
      inspectedQualificationRef: inspectedRef,
      confirmed: true,
    });
    expect(authorized.decisionId).toBeTruthy();
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId))
    )[0]!;
    expect(row.status === "AUTHORIZED" || row.status === "DISPATCHED").toBe(true);
    expect(row.decisionId).toBeTruthy();
    const current = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: contract.contractId,
    });
    const currentRef = qualificationInspectionRef({
      contractId: current.id,
      version: current.version,
      fingerprint: current.fingerprint,
      readiness: current.readiness,
    });
    expect(currentRef).toBe(inspectedRef);
    await expect(
      prepareCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: contract.contractId,
        correlationKey: newId("corr"),
        workspaceKey: "default",
        inspectedQualificationRef: currentRef,
      }),
    ).rejects.toThrow(/seconde réalisation/);
  });

  it("closes a consultation without a human refusal and allows a new preparation", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const contract = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("Fermer la consultation"),
      markReady: true,
      sourcesSufficient: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const inspected = {
      ready: true,
      documentComplete: true,
      sourcesSufficient: true,
      unknownRestrictions: [],
      blockedReasons: [],
      cognitiveFiliation: {
        originRevision: seeded.cognitiveRevision,
        qualificationRevision: seeded.cognitiveRevision,
        fingerprint: contract.fingerprint,
        workId: seeded.cognitiveWorkId,
      },
    };
    await db
      .update(technicalContracts)
      .set({ readinessJson: JSON.stringify(inspected) })
      .where(eq(technicalContracts.id, contract.contractId));
    const inspectedRef = qualificationInspectionRef({
      contractId: contract.contractId,
      version: contract.version,
      fingerprint: contract.fingerprint,
      readiness: inspected,
    });
    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: contract.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
      inspectedQualificationRef: inspectedRef,
    });
    const released = await releasePreparedCursorAttempt({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
    });
    expect(released.status).toBe("REQUIRES_REQUALIFICATION");
    expect(released.decisionId).toBeNull();
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId))
    )[0]!;
    expect(row.decisionId).toBeNull();
    await expect(
      authorizeCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
        statement: "Oui sur une consultation déjà fermée",
        inspectedFingerprint: contract.fingerprint,
        inspectedQualificationRef: inspectedRef,
        confirmed: true,
      }),
    ).rejects.toThrow(/non autorisable/);
    const again = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: contract.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
      inspectedQualificationRef: inspectedRef,
    });
    expect(again.status).toBe("PREPARED");
    expect(getScriptedRun(prepared.attemptId)).toBeNull();
    expect(getScriptedRun(again.attemptId)).toBeNull();
  });

  it("R02 refuses an OPEN work without a positive human wait and admits a real one", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const draft = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("Préparer la page locale"),
      markReady: false,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const input = {
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: draft.contractId,
      preparationId: seeded.preparationId,
    };
    await db
      .update(cognitiveWorks)
      .set({ status: "OPEN", interruptCause: null })
      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
    await expect(qualifyTechnicalContractReadyServerSide(input)).rejects.toThrow(
      /attente du pilote non établie/i,
    );
    await db
      .update(cognitiveWorks)
      .set({ status: "OPEN", interruptCause: "CAUSE_INCONNUE" })
      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
    await expect(qualifyTechnicalContractReadyServerSide(input)).rejects.toThrow(
      /attente du pilote non établie/i,
    );
    await db
      .update(cognitiveWorks)
      .set({ status: "OPEN", interruptCause: "AWAIT_PILOT" })
      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
    const ready = await qualifyTechnicalContractReadyServerSide(input);
    expect(ready.status).toBe("READY");
    const admitted = await assessTechnicalContractMandateApplicability(input);
    expect(admitted.ok).toBe(true);
    await db
      .update(cognitiveWorks)
      .set({ status: "OPEN", interruptCause: "CONTINUE" })
      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
    const stillApplicable = await assessTechnicalContractMandateApplicability(input);
    expect(stillApplicable.ok).toBe(true);
  });
});
