/**
 * Option B — one attachment decision, resumed preparation, real conversation service.
 * Scripted provider. No Nora LIVE call. Isolated e2e database.
 */
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

vi.mock("@/domains/identity/session", () => ({
  requireStudioSession: vi.fn(),
}));

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  conversationTurnCommands,
  conversations,
  effectAttempts,
  humanDecisions,
  realizationInterventions,
  technicalContracts,
} from "@/db/schema";
import { POST as postMessage } from "@/app/api/preparations/[preparationId]/messages/route";
import {
  clearScriptedContractTurns,
  registerScriptedContractTurn,
  type CursorContractProductionArgs,
} from "@/domains/conversation/cursor-contract-production-tool";
import { requireStudioSession } from "@/domains/identity/session";
import {
  bridgeNoraTurnToContractPreparation,
} from "@/domains/conversation/nora-contract-bridge";
import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
import {
  consolidateResumedPreparation,
  isSameOpenPreparation,
  resumeGitMandate,
} from "@/domains/execution/contract-preparation-decision";
import {
  createTechnicalContract,
  getTechnicalContract,
  listTechnicalContracts,
} from "@/domains/execution/technical-contract";
import { technicalContractFingerprint } from "@/domains/execution/technical-contract-fingerprint";
import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
import type { TechnicalContractBody } from "@/domains/execution/types";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
import { newId } from "@/lib/ids";

const EXAMINE = {
  id: "examiner-contrat",
  label: "Examiner le contrat préparé",
  transmitText: "Je souhaite examiner le brouillon du contrat préparé avant toute décision.",
};
const CLARIFY_CHOICE = {
  id: "preciser-perimetre",
  label: "Préciser le périmètre",
  transmitText: "Je souhaite préciser le périmètre de cette préparation.",
};

function contractBody(mission: string): TechnicalContractBody {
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

function production(
  overrides: Partial<CursorContractProductionArgs> & { omitPublicationOps?: boolean } = {},
): CursorContractProductionArgs {
  const { omitPublicationOps, ...rest } = overrides;
  const value: CursorContractProductionArgs = {
    productionInstruction:
      "Évaluer plusieurs approbateurs potentiels pour une même étape de validation, sans lancer la réalisation.",
    acceptanceCriteria: ["plusieurs approbateurs sont comparés"],
    desiredOutcome: "Un brouillon distinct",
    realizationOperation: "same_intervention",
    mission: "Évaluer plusieurs approbateurs",
    willDo: "Réutiliser le composant existant",
    expectedResult: "Une comparaison locale",
    gitNeed: "required",
    gitEffect: "mutate",
    repositoryFullName: "mcleland147/chantiers360",
    baseRef: "procura/approval-eligibility-v1",
    branchChoice: "delegated",
    publicationOps: ["create_branch", "commit", "push"],
    ...rest,
  };
  if (omitPublicationOps) delete value.publicationOps;
  return value;
}

async function bridgeTurn(
  seeded: Awaited<ReturnType<typeof seedPilotProjectWithCognitiveFiliation>>,
  args: CursorContractProductionArgs,
) {
  return bridgeNoraTurnToContractPreparation({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    preparationId: seeded.preparationId,
    conversationId: newId("conv"),
    turnCommandId: newId("tcmd"),
    userText: "Préparer le contrat",
    workId: seeded.cognitiveWorkId,
    workRevision: seeded.cognitiveRevision,
    canonicalProduction: canonicalContractProduction(args),
    qualification: {
      schemaVersion: "ml4c-sem-qual-v1",
      status: "QUALIFIED",
      goal: "Préparer le contrat",
      projectIntention: "",
      desiredOutcome: "Un brouillon",
      initialScope: "",
      proposedProjectName: "",
      replyDraft: "",
      intents: [],
    },
    attemptPrepare: true,
    productionInstruction: args.productionInstruction,
    acceptanceCriteria: args.acceptanceCriteria,
    realizationOperation: args.realizationOperation,
  });
}

async function send(pilotId: string, preparationId: string, content: string, key: string, workId?: string) {
  vi.mocked(requireStudioSession).mockResolvedValue({
    pilotId,
    sessionId: "continuity-simplification",
    authMode: "dev",
  } as never);
  const response = await postMessage(
    new Request("http://127.0.0.1/messages", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        content,
        clientTurnKey: key,
        ...(workId ? { cognitiveWorkId: workId } : {}),
      }),
    }),
    { params: Promise.resolve({ preparationId }) },
  );
  const json = (await response.json()) as {
    status?: string;
    contractPreparation?: {
      recorded?: boolean;
      contractId?: string | null;
      version?: number | null;
      reason?: string | null;
      mandateNote?: string | null;
    };
    cognitiveWork?: { workId?: string };
    turnProjection?: {
      choices?: Array<{ id: string; label: string }>;
      references?: Array<{ kind: string; resourceId?: string }>;
    };
    error?: string;
    message?: string;
  };
  return { status: response.status, json };
}

describe("contract continuity simplification", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
    process.env.STUDIO_LANE = "DEV";
    process.env.STUDIO_NORA_SIMULATED_PROVIDER = "1";
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    delete process.env.OPENAI_API_KEY;
  });

  afterEach(() => {
    clearScriptedContractTurns();
  });

  it("keeps an established publication list when a resume sends an empty list without a pilot change", () => {
    const prior = production();
    const resumed = resumeGitMandate({
      current: production({ publicationOps: [] }),
      prior,
    });
    expect(resumed.publicationOps).toEqual(["create_branch", "commit", "push"]);
    expect(resumed.mandateNote).toMatch(/conservées/);
    const omitted = resumeGitMandate({
      current: production({ omitPublicationOps: true }),
      prior,
    });
    expect(omitted.publicationOps).toEqual(["create_branch", "commit", "push"]);
    expect(omitted.mandateNote).toBeNull();
    const removed = resumeGitMandate({
      current: production({
        publicationOps: [],
        excludedPublicationOps: ["create_branch", "commit", "push"],
      }),
      prior,
    });
    expect(removed.publicationOps).toEqual([]);
    expect(removed.mandateNote).toBeNull();
    const independent = resumeGitMandate({
      current: production({ publicationOps: [] }),
      prior: null,
    });
    expect(independent.publicationOps).toEqual([]);
    expect(independent.baseRef).toBe("procura/approval-eligibility-v1");
    const changed = resumeGitMandate({
      current: production({ publicationOps: [], applicability: "changed" }),
      prior,
    });
    expect(changed.publicationOps).toEqual(["create_branch", "commit", "push"]);
    const priorSha = production({
      baseSha: "a".repeat(40),
      productionInstruction:
        "Évaluer plusieurs approbateurs potentiels pour une même étape de validation, sans lancer la réalisation.",
    });
    const kept = consolidateResumedPreparation({
      current: production({
        productionInstruction:
          "Reprendre l'enregistrement de la préparation déjà établie, sans lancer la réalisation.",
        publicationOps: [],
      }),
      prior: priorSha,
      currentInterventionId: "riv_same",
      priorInterventionId: "riv_same",
    });
    expect(kept.resumed).toBe(true);
    expect(kept.production.productionInstruction).toMatch(/Évaluer plusieurs approbateurs/);
    expect(kept.production.baseSha).toBe("a".repeat(40));
    const revised = consolidateResumedPreparation({
      current: production({
        preparationContinuity: "revise",
        baseRef: "procura/other-base",
        omitPublicationOps: true,
        productionInstruction: "Comparer les approbateurs sur la nouvelle base demandée.",
      }),
      prior: priorSha,
    });
    expect(revised.resumed).toBe(false);
    expect(revised.production.baseRef).toBe("procura/other-base");
    expect(revised.production.baseSha).toBeUndefined();
    expect(revised.production.productionInstruction).toMatch(/nouvelle base/);
    expect(
      consolidateResumedPreparation({
        current: production({ omitPublicationOps: true }),
        prior: priorSha,
        currentInterventionId: "riv_other",
        priorInterventionId: "riv_same",
      }).resumed,
    ).toBe(false);
    expect(
      isSameOpenPreparation(
        production({
          preparationContinuity: "new",
          repositoryFullName: "other/repo",
          omitPublicationOps: true,
        }),
        prior,
      ),
    ).toBe(false);
  });

  it("does not choose among two open interventions and does not mint one", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("two-open");
    const eligibility = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Éligibilité des approbateurs"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Cadrage fonctionnel"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const before = await listTechnicalContracts({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
    });
    const refused = await bridgeTurn(seeded, production({ interventionId: undefined }));
    expect(refused.prepared).toBeNull();
    expect(refused.blockedReason).toMatch(/Intervention non établie/);
    expect(refused.blockedReason).toMatch(/Éligibilité des approbateurs/);
    const after = await listTechnicalContracts({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
    });
    expect(after).toHaveLength(before.length);
    const historical = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: eligibility.contractId,
    });
    expect(historical.fingerprint).toBe(eligibility.fingerprint);
  });

  it("uses an origin contract as context without corrective filiation, and refuses a foreign or closed id", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("origin-context");
    const eligibility = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Éligibilité des approbateurs"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const fromOrigin = await bridgeTurn(
      seeded,
      production({
        interventionId: undefined,
        originContractId: eligibility.contractId,
      }),
    );
    expect(fromOrigin.blockedReason).toBeNull();
    const created = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: fromOrigin.prepared!.contractId,
    });
    expect(created.version).toBe(1);
    expect(created.interventionId).toBe(eligibility.interventionId);
    expect(created.contractKey).not.toBe(eligibility.contractKey);
    expect(created.correctsContractId).toBeNull();

    const attemptOnly = await bridgeTurn(
      seeded,
      production({ interventionId: undefined, originAttemptId: newId("efx"), originContractId: undefined }),
    );
    expect(attemptOnly.prepared).toBeNull();
    expect(attemptOnly.blockedReason).toMatch(/introuvable|Intervention non établie/);

    const foreign = await bridgeTurn(
      seeded,
      production({ interventionId: newId("riv") }),
    );
    expect(foreign.prepared).toBeNull();
    expect(foreign.blockedReason).toMatch(/introuvable/);

    await db
      .update(realizationInterventions)
      .set({ status: "CLOSED" })
      .where(eq(realizationInterventions.id, eligibility.interventionId!));
    const closed = await bridgeTurn(
      seeded,
      production({ interventionId: eligibility.interventionId ?? undefined }),
    );
    expect(closed.prepared).toBeNull();
    expect(closed.blockedReason).toMatch(/clôturée/);
  });

  it("does not resume a contradictory production, then accepts a coherent reference", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("service-resume");
    const eligibility = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Éligibilité des approbateurs"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const cadrage = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Cadrage fonctionnel"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const interventionsBefore = await db
      .select()
      .from(realizationInterventions)
      .where(eq(realizationInterventions.projectId, seeded.projectId));
    const attemptsBefore = await db
      .select()
      .from(effectAttempts)
      .where(eq(effectAttempts.projectId, seeded.projectId));
    const decisionsBefore = await db
      .select()
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, seeded.projectId));

    const refusalText =
      "Prépare le nouveau contrat dans l'intervention d'éligibilité, avec les références indiquées.";
    registerScriptedContractTurn(refusalText, {
      production: production({
        interventionId: eligibility.interventionId ?? undefined,
        originContractId: cadrage.contractId,
      }),
      continueChoices: [EXAMINE, CLARIFY_CHOICE],
    });
    const refused = await send(seeded.pilotId, seeded.preparationId, refusalText, "turn-refusal");
    expect(refused.status).toBe(200);
    expect(refused.json.contractPreparation?.recorded).toBe(false);
    expect(refused.json.contractPreparation?.reason).toMatch(/incompatibles/);
    expect(refused.json.turnProjection?.choices?.map((choice) => choice.id)).toEqual(["preciser-perimetre"]);
    expect(refused.json.turnProjection?.references?.some((ref) => ref.kind === "contract")).toBe(false);
    const workId = refused.json.cognitiveWork?.workId;
    expect(workId).toBeTruthy();

    const contractsAfterRefusal = await listTechnicalContracts({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
    });
    const omissionText =
      "Reprenons l'enregistrement sans nouvelle référence structurée.";
    registerScriptedContractTurn(omissionText, {
      production: production({
        interventionId: undefined,
        originContractId: undefined,
        publicationOps: [],
      }),
      continueChoices: [EXAMINE, CLARIFY_CHOICE],
      cognitiveWorkRelation: "CONTINUE",
      proposedCognitiveWorkId: workId,
    });
    const omitted = await send(
      seeded.pilotId,
      seeded.preparationId,
      omissionText,
      "turn-omission",
      workId,
    );
    expect(omitted.status, JSON.stringify(omitted.json)).toBe(200);
    expect(omitted.json.contractPreparation?.recorded).toBe(false);
    expect(omitted.json.contractPreparation?.reason).toMatch(/Intervention non établie/);
    expect(omitted.json.turnProjection?.choices?.map((choice) => choice.id)).not.toContain(
      "examiner-contrat",
    );
    const stillTwo = await listTechnicalContracts({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
    });
    expect(stillTwo).toHaveLength(contractsAfterRefusal.length);

    const coherentText =
      "Le nouveau contrat est bien dans l'intervention d'éligibilité, sans l'origine du cadrage.";
    registerScriptedContractTurn(coherentText, {
      production: production({
        interventionId: eligibility.interventionId ?? undefined,
        originContractId: undefined,
      }),
      continueChoices: [EXAMINE, CLARIFY_CHOICE],
      cognitiveWorkRelation: "CONTINUE",
      proposedCognitiveWorkId: workId,
    });
    const recorded = await send(
      seeded.pilotId,
      seeded.preparationId,
      coherentText,
      "turn-coherent",
      workId,
    );
    expect(recorded.status, JSON.stringify(recorded.json)).toBe(200);
    expect(recorded.json.contractPreparation?.recorded).toBe(true);
    expect(recorded.json.contractPreparation?.version).toBe(1);
    expect(recorded.json.turnProjection?.choices?.map((choice) => choice.id)).toContain(
      "examiner-contrat",
    );
    expect(
      recorded.json.turnProjection?.references?.some(
        (ref) => ref.kind === "contract" && ref.resourceId === recorded.json.contractPreparation?.contractId,
      ),
    ).toBe(true);
    const replay = await send(
      seeded.pilotId,
      seeded.preparationId,
      coherentText,
      "turn-coherent",
      workId,
    );
    expect(replay.json.contractPreparation?.contractId).toBe(recorded.json.contractPreparation?.contractId);

    const created = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: recorded.json.contractPreparation!.contractId!,
    });
    expect(created.version).toBe(1);
    expect(created.status).toBe("DRAFT");
    expect(created.contractKey).not.toBe(eligibility.contractKey);
    expect(created.interventionId).toBe(eligibility.interventionId);
    expect(created.correctsContractId).toBeNull();
    const afterReplay = await listTechnicalContracts({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
    });
    expect(afterReplay.filter((row) => row.contractKey === created.contractKey)).toHaveLength(1);

    const historical = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: eligibility.contractId,
    });
    expect(historical.version).toBe(eligibility.version);
    expect(historical.fingerprint).toBe(eligibility.fingerprint);
    const cadrageRow = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: cadrage.contractId,
    });
    expect(cadrageRow.fingerprint).toBe(cadrage.fingerprint);

    const interventionsAfter = await db
      .select()
      .from(realizationInterventions)
      .where(eq(realizationInterventions.projectId, seeded.projectId));
    expect(interventionsAfter).toHaveLength(interventionsBefore.length);
    const attemptsAfter = await db
      .select()
      .from(effectAttempts)
      .where(eq(effectAttempts.projectId, seeded.projectId));
    expect(attemptsAfter).toHaveLength(attemptsBefore.length);
    const decisionsAfter = await db
      .select()
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, seeded.projectId));
    expect(decisionsAfter).toHaveLength(decisionsBefore.length);
  });

  it("resumes a coherent unrecorded preparation through the conversation service", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("procura-shape");
    const eligibility = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Éligibilité des approbateurs"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const cadrage = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Cadrage fonctionnel"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const setupText = "Ouvrons le travail sans écrire de contrat pour l'instant.";
    registerScriptedContractTurn(setupText, {
      production: production({ realizationOperation: "discuss", omitPublicationOps: true }),
    });
    const setup = await send(seeded.pilotId, seeded.preparationId, setupText, "turn-setup");
    expect(setup.status).toBe(200);
    const workId = setup.json.cognitiveWork?.workId;
    expect(workId).toBeTruthy();
    const conversation = (
      await db.select().from(conversations).where(eq(conversations.preparationId, seeded.preparationId))
    )[0];
    expect(conversation?.id).toBeTruthy();
    const draft = production({
      interventionId: eligibility.interventionId ?? undefined,
      originContractId: eligibility.contractId,
      perimeter: "comparer plusieurs approbateurs sur la même étape",
      stopConditions: ["STOP si le composant historique est modifié"],
      exclusions: ["ne pas réviser le contrat historique"],
      baseSha: "ab".repeat(20),
    });
    await db.insert(conversationTurnCommands).values({
      id: newId("tcmd"),
      conversationId: conversation!.id,
      ownerPilotId: seeded.pilotId,
      clientTurnKey: "historical-coherent",
      requestFingerprint: "historical-coherent",
      operationId: newId("op"),
      status: "COMPLETE",
      resultJson: JSON.stringify({
        canonicalContractOperation: {
          commandId: "historical",
          fingerprint: "historical",
          production: draft,
        },
        contractPreparation: {
          recorded: false,
          contractId: null,
          version: null,
          status: null,
          reason: "Intervention non établie — aucune nouvelle mission rattachée par déduction",
        },
        cognitiveWork: { workId },
      }),
    });
    const before = await listTechnicalContracts({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
    });
    const attemptsBefore = await db
      .select()
      .from(effectAttempts)
      .where(eq(effectAttempts.projectId, seeded.projectId));
    const decisionsBefore = await db
      .select()
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, seeded.projectId));
    const resumeText =
      "Reprenons l'enregistrement de cette préparation, afin de l'examiner avant toute réalisation.";
    registerScriptedContractTurn(resumeText, {
      production: {
        productionInstruction:
          "Reprendre l'enregistrement de la préparation déjà établie, sans lancer la réalisation.",
        acceptanceCriteria: ["le brouillon reste inspectable"],
        desiredOutcome: "Le brouillon déjà préparé",
        realizationOperation: "same_intervention",
        publicationOps: [],
      },
      continueChoices: [EXAMINE],
      cognitiveWorkRelation: "CONTINUE",
      proposedCognitiveWorkId: workId,
    });
    const resumed = await send(
      seeded.pilotId,
      seeded.preparationId,
      resumeText,
      "turn-procura-resume",
      workId,
    );
    expect(resumed.status, JSON.stringify(resumed.json)).toBe(200);
    expect(resumed.json.contractPreparation?.recorded).toBe(true);
    expect(resumed.json.contractPreparation?.mandateNote).toMatch(/conservé/);
    const created = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: resumed.json.contractPreparation!.contractId!,
    });
    expect(created.version).toBe(1);
    expect(created.status).toBe("DRAFT");
    expect(created.interventionId).toBe(eligibility.interventionId);
    expect(created.contractKey).not.toBe(eligibility.contractKey);
    expect(created.correctsContractId).toBeNull();
    expect(created.body.gitScope?.publicationOps).toEqual(["create_branch", "commit", "push"]);
    expect(created.body.gitScope?.repositoryFullName).toBe("mcleland147/chantiers360");
    expect(created.body.gitScope?.baseRef).toBe("procura/approval-eligibility-v1");
    expect(created.body.gitScope?.baseSha).toBe("ab".repeat(20));
    expect(created.body.instructionText).toMatch(/Évaluer plusieurs approbateurs potentiels/);
    expect(created.body.instructionText).not.toMatch(/Reprendre l'enregistrement de la préparation/);
    expect(created.body.acceptance.criteria.join(" ")).toMatch(/plusieurs approbateurs sont comparés/);
    expect(created.body.engagements.expectedResult).toMatch(/Une comparaison locale/);
    expect(created.body.volets.perimeter).toMatch(/comparer plusieurs approbateurs/);
    expect(technicalContractFingerprint(created.body)).toBe(created.fingerprint);
    expect(created.body.stopConditions.join(" ")).toMatch(/composant historique/);
    expect(created.body.exclusions.join(" ")).toMatch(/contrat historique/);
    const historical = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: eligibility.contractId,
    });
    expect(historical.fingerprint).toBe(eligibility.fingerprint);
    const cadrageRow = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: cadrage.contractId,
    });
    expect(cadrageRow.fingerprint).toBe(cadrage.fingerprint);
    const after = await listTechnicalContracts({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
    });
    expect(after).toHaveLength(before.length + 1);
    const attemptsAfter = await db
      .select()
      .from(effectAttempts)
      .where(eq(effectAttempts.projectId, seeded.projectId));
    expect(attemptsAfter).toHaveLength(attemptsBefore.length);
    const decisionsAfter = await db
      .select()
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, seeded.projectId));
    expect(decisionsAfter).toHaveLength(decisionsBefore.length);
    const interventions = await db
      .select()
      .from(realizationInterventions)
      .where(eq(realizationInterventions.projectId, seeded.projectId));
    expect(interventions).toHaveLength(2);
  });

  it("applies an explicit revision without freezing the previous draft", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("revise-draft");
    const eligibility = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Éligibilité des approbateurs"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const setupText = "Contexte avant une modification explicite du brouillon.";
    registerScriptedContractTurn(setupText, {
      production: production({ realizationOperation: "discuss", omitPublicationOps: true }),
    });
    const setup = await send(seeded.pilotId, seeded.preparationId, setupText, "turn-revise-setup");
    const workId = setup.json.cognitiveWork?.workId;
    expect(workId).toBeTruthy();
    const conversation = (
      await db.select().from(conversations).where(eq(conversations.preparationId, seeded.preparationId))
    )[0];
    await db.insert(conversationTurnCommands).values({
      id: newId("tcmd"),
      conversationId: conversation!.id,
      ownerPilotId: seeded.pilotId,
      clientTurnKey: "draft-before-revise",
      requestFingerprint: "draft-before-revise",
      operationId: newId("op"),
      status: "COMPLETE",
      resultJson: JSON.stringify({
        canonicalContractOperation: {
          commandId: "draft-before-revise",
          fingerprint: "draft-before-revise",
          production: production({
            interventionId: eligibility.interventionId ?? undefined,
            productionInstruction:
              "Évaluer plusieurs approbateurs potentiels pour une même étape de validation, sans lancer la réalisation.",
            baseSha: "ef".repeat(20),
          }),
        },
        contractPreparation: { recorded: false, reason: "écriture non aboutie" },
        cognitiveWork: { workId },
      }),
    });
    const reviseText = "Modifier la préparation : nouvelle base, sans publication distante.";
    registerScriptedContractTurn(reviseText, {
      production: production({
        preparationContinuity: "revise",
        interventionId: eligibility.interventionId ?? undefined,
        productionInstruction:
          "Comparer les approbateurs sur la base procura/approval-eligibility-v2, sans publication distante.",
        acceptanceCriteria: ["la comparaison utilise la nouvelle base"],
        desiredOutcome: "Une comparaison sur la nouvelle base",
        baseRef: "procura/approval-eligibility-v2",
        publicationOps: [],
        excludedPublicationOps: ["create_branch", "commit", "push"],
      }),
      cognitiveWorkRelation: "CONTINUE",
      proposedCognitiveWorkId: workId,
    });
    const revised = await send(seeded.pilotId, seeded.preparationId, reviseText, "turn-revise", workId);
    expect(revised.status, JSON.stringify(revised.json)).toBe(200);
    expect(revised.json.contractPreparation?.recorded).toBe(true);
    const created = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: revised.json.contractPreparation!.contractId!,
    });
    expect(created.interventionId).toBe(eligibility.interventionId);
    expect(created.body.instructionText).toMatch(/approval-eligibility-v2/);
    expect(created.body.instructionText).not.toMatch(/Évaluer plusieurs approbateurs potentiels pour une même étape/);
    expect(created.body.gitScope?.baseRef).toBe("procura/approval-eligibility-v2");
    expect(created.body.gitScope?.baseSha).toBeUndefined();
    expect(created.body.gitScope?.publicationOps).toEqual([]);
    expect(technicalContractFingerprint(created.body)).toBe(created.fingerprint);
  });

  it("does not resume a draft whose contract key points at another intervention", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("key-conflict");
    const eligibility = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Éligibilité des approbateurs"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const cadrage = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Cadrage fonctionnel"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const setupText = "Contexte avant une référence de clé contradictoire.";
    registerScriptedContractTurn(setupText, {
      production: production({ realizationOperation: "discuss", omitPublicationOps: true }),
    });
    const setup = await send(seeded.pilotId, seeded.preparationId, setupText, "turn-key-setup");
    const workId = setup.json.cognitiveWork?.workId;
    const conversation = (
      await db.select().from(conversations).where(eq(conversations.preparationId, seeded.preparationId))
    )[0];
    await db.insert(conversationTurnCommands).values({
      id: newId("tcmd"),
      conversationId: conversation!.id,
      ownerPilotId: seeded.pilotId,
      clientTurnKey: "draft-key-conflict",
      requestFingerprint: "draft-key-conflict",
      operationId: newId("op"),
      status: "COMPLETE",
      resultJson: JSON.stringify({
        canonicalContractOperation: {
          commandId: "draft-key-conflict",
          fingerprint: "draft-key-conflict",
          production: production({
            interventionId: eligibility.interventionId ?? undefined,
            contractKey: cadrage.contractKey,
          }),
        },
        contractPreparation: { recorded: false, reason: "écriture non aboutie" },
        cognitiveWork: { workId },
      }),
    });
    const before = await listTechnicalContracts({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
    });
    const resumeText = "Reprendre l'enregistrement sans répéter les références.";
    registerScriptedContractTurn(resumeText, {
      production: {
        productionInstruction:
          "Reprendre l'enregistrement de la préparation déjà établie, sans lancer la réalisation.",
        acceptanceCriteria: ["le brouillon reste inspectable"],
        desiredOutcome: "Le brouillon déjà préparé",
        realizationOperation: "same_intervention",
        publicationOps: [],
      },
      cognitiveWorkRelation: "CONTINUE",
      proposedCognitiveWorkId: workId,
    });
    const resumed = await send(seeded.pilotId, seeded.preparationId, resumeText, "turn-key-resume", workId);
    expect(resumed.json.contractPreparation?.recorded).toBe(false);
    const after = await listTechnicalContracts({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
    });
    expect(after).toHaveLength(before.length);
  });

  it("does not copy one preparation into another contract of the same work", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("two-drafts");
    const eligibility = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Éligibilité des approbateurs"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const cadrage = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Cadrage fonctionnel"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const setupText = "Préparer le contexte de deux brouillons distincts.";
    registerScriptedContractTurn(setupText, {
      production: production({ realizationOperation: "discuss", omitPublicationOps: true }),
    });
    const setup = await send(seeded.pilotId, seeded.preparationId, setupText, "turn-two-setup");
    const workId = setup.json.cognitiveWork?.workId;
    expect(workId).toBeTruthy();
    const conversation = (
      await db.select().from(conversations).where(eq(conversations.preparationId, seeded.preparationId))
    )[0];
    await db.insert(conversationTurnCommands).values({
      id: newId("tcmd"),
      conversationId: conversation!.id,
      ownerPilotId: seeded.pilotId,
      clientTurnKey: "draft-a",
      requestFingerprint: "draft-a",
      operationId: newId("op"),
      status: "COMPLETE",
      resultJson: JSON.stringify({
        canonicalContractOperation: {
          commandId: "draft-a",
          fingerprint: "draft-a",
          production: production({
            interventionId: eligibility.interventionId ?? undefined,
            perimeter: "comparer plusieurs approbateurs sur la même étape",
            baseSha: "cd".repeat(20),
          }),
        },
        contractPreparation: { recorded: false, reason: "écriture non aboutie" },
        cognitiveWork: { workId },
      }),
    });
    const otherText = "Préparer un autre contrat, dans le cadrage, sur un autre dépôt.";
    registerScriptedContractTurn(otherText, {
      production: {
        productionInstruction:
          "Préparer un contrat distinct pour le cadrage, sans reprendre le brouillon d'éligibilité.",
        acceptanceCriteria: ["le cadrage reste un sujet séparé"],
        desiredOutcome: "Un brouillon de cadrage",
        realizationOperation: "same_intervention",
        preparationContinuity: "new",
        interventionId: cadrage.interventionId ?? undefined,
        repositoryFullName: "other/repository",
        gitNeed: "required",
        gitEffect: "mutate",
      },
      cognitiveWorkRelation: "CONTINUE",
      proposedCognitiveWorkId: workId,
    });
    const other = await send(seeded.pilotId, seeded.preparationId, otherText, "turn-other", workId);
    expect(other.status, JSON.stringify(other.json)).toBe(200);
    expect(other.json.contractPreparation?.recorded).toBe(true);
    const created = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: other.json.contractPreparation!.contractId!,
    });
    expect(created.interventionId).toBe(cadrage.interventionId);
    expect(created.body.gitScope?.repositoryFullName).toBe("other/repository");
    expect(created.body.gitScope?.publicationOps).toBeUndefined();
    expect(created.body.gitScope?.baseSha).toBeUndefined();
    expect(created.body.volets.perimeter).not.toMatch(/comparer plusieurs approbateurs/);
  });

  it("refuses a duplicate title for another contract in the same intervention", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("title-unique");
    const sharedTitle = "Évaluer plusieurs approbateurs potentiels";
    const first = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: "c-title-a",
      body: contractBody(sharedTitle),
    });
    expect(first.interventionId).toBeTruthy();
    await expect(
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: "c-title-b",
        body: contractBody(sharedTitle),
        interventionId: first.interventionId,
        interventionAct: "attach",
      }),
    ).rejects.toThrow(/titre/);
    const revision = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: first.contractKey,
      body: contractBody(`${sharedTitle} — révision`),
      basedOnContractId: first.contractId,
      interventionId: first.interventionId,
      interventionAct: "attach",
    });
    expect(revision.version).toBe(2);
    expect(revision.interventionId).toBe(first.interventionId);
  });
});
