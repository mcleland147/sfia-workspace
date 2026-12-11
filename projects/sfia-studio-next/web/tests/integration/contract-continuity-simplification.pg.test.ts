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
import { effectAttempts, humanDecisions, realizationInterventions, technicalContracts } from "@/db/schema";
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
import { resumeGitMandate } from "@/domains/execution/contract-preparation-decision";
import {
  createTechnicalContract,
  getTechnicalContract,
  listTechnicalContracts,
} from "@/domains/execution/technical-contract";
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

  it("traverses the conversation service: a refused explicit preparation is resumed without repeating the id", async () => {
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

    const resumeText =
      "Reprenons l'enregistrement de ce nouveau contrat dans l'intervention existante, afin de l'examiner.";
    registerScriptedContractTurn(resumeText, {
      production: production({
        interventionId: undefined,
        originContractId: undefined,
        publicationOps: [],
      }),
      continueChoices: [EXAMINE, CLARIFY_CHOICE],
      cognitiveWorkRelation: "CONTINUE",
      proposedCognitiveWorkId: workId,
    });
    const resumed = await send(
      seeded.pilotId,
      seeded.preparationId,
      resumeText,
      "turn-resume",
      workId,
    );
    expect(resumed.status, JSON.stringify(resumed.json)).toBe(200);
    expect(resumed.json.contractPreparation?.recorded).toBe(true);
    expect(resumed.json.contractPreparation?.version).toBe(1);
    expect(resumed.json.contractPreparation?.mandateNote).toMatch(/conservées/);
    expect(resumed.json.turnProjection?.choices?.map((choice) => choice.id)).toEqual([
      "examiner-contrat",
      "preciser-perimetre",
    ]);
    expect(
      resumed.json.turnProjection?.references?.some(
        (ref) => ref.kind === "contract" && ref.resourceId === resumed.json.contractPreparation?.contractId,
      ),
    ).toBe(true);

    const created = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: resumed.json.contractPreparation!.contractId!,
    });
    expect(created.version).toBe(1);
    expect(created.status).toBe("DRAFT");
    expect(created.contractKey).not.toBe(eligibility.contractKey);
    expect(created.interventionId).toBe(eligibility.interventionId);
    expect(created.correctsContractId).toBeNull();
    expect(created.body.gitScope?.publicationOps).toEqual(["create_branch", "commit", "push"]);
    expect(created.body.gitScope?.baseRef).toBe("procura/approval-eligibility-v1");
    expect(created.body.gitScope?.repositoryFullName).toBe("mcleland147/chantiers360");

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
});
