/**
 * Corrective consolidation of realization continuity.
 * Real PostgreSQL e2e and the real READY route handler. SCRIPTED only.
 */
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { mkdirSync, mkdtempSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, humanDecisions, realizationHandoffs, technicalContracts } from "@/db/schema";
import {
  authorizeCursorExecution,
  dispatchCursorExecution,
  prepareCursorExecution,
  refuseCursorExecution,
} from "@/domains/execution/cursor-attempt-service";
import {
  closeRealizationIntervention,
  continuityTestHooks,
} from "@/domains/execution/realization-continuity";
import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
import { createTechnicalContract, getTechnicalContract } from "@/domains/execution/technical-contract";
import type { TechnicalContractBody } from "@/domains/execution/types";
import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
import { __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sdk-adapter";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
import { newId } from "@/lib/ids";
import { StudioError } from "@/lib/http-errors";

vi.mock("@/domains/identity/session", () => ({
  requireStudioSession: vi.fn(),
}));

import { requireStudioSession } from "@/domains/identity/session";
import { POST as postReady } from "@/app/api/projects/[projectId]/realization/contracts/[contractId]/ready/route";
import { POST as postClose } from "@/app/api/projects/[projectId]/realization/interventions/[interventionId]/route";

function body(instruction: string, title = "Réalisation"): TechnicalContractBody {
  return withScriptedRestitution({
    title,
    engagements: { willDo: "qualifier", willNotDo: "effet", expectedResult: "version", pilotControl: "D6" },
    volets: { mission: "continuité", perimeter: "sandbox", capabilitiesAuthority: "scripted", stopConditions: "STOP", proofsSources: "empreinte", integrity: "fingerprint" },
    instructionText: instruction,
    risks: [],
    exclusions: [],
    acceptance: { criteria: ["stable"], expectedProofs: ["empreinte"] },
    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
    stopConditions: ["STOP"],
    reversibilityLimits: ["pas de rollback automatique"],
    gitScope: null,
  });
}

async function executedAttempt(input: {
  pilotId: string;
  projectId: string;
  contractId: string;
  contractKey: string;
  version: number;
  fingerprint: string;
  kind?: string;
  status?: string;
}) {
  const id = newId("efx");
  await db.insert(effectAttempts).values({
    id,
    pilotId: input.pilotId,
    projectId: input.projectId,
    kind: input.kind ?? "CURSOR_EXECUTION",
    status: input.status ?? "COMPLETED",
    correlationKey: newId("corr"),
    fingerprint: input.fingerprint,
    planJson: JSON.stringify({
      kind: "CURSOR_EXECUTION",
      contractId: input.contractId,
      contractKey: input.contractKey,
      contractVersion: input.version,
      contractFingerprint: input.fingerprint,
    }),
    resultJson: JSON.stringify({ sendRequestedAt: "2026-11-29T00:00:00.000Z", reportStatus: "DONE" }),
  });
  return id;
}

describe("realization continuity corrective", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    const root = mkdtempSync(join(tmpdir(), "sfia-continuity-corrective-"));
    mkdirSync(root, { recursive: true });
    process.env.SFIA_CURSOR_WORKSPACE_ROOT = root;
  });

  afterEach(() => {
    continuityTestHooks.beforeReadyLock = null;
    continuityTestHooks.beforeVersionLock = null;
    continuityTestHooks.beforeCloseLock = null;
    continuityTestHooks.beforePrepareLock = null;
    continuityTestHooks.beforeAuthorityLock = null;
    __resetScriptedCursorRunsForTests();
  });

  it("refuses a historical version on the real READY route and keeps its status", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const first = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("A"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const before = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: first.contractId,
    });
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("B"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId: seeded.pilotId,
      displayName: "owner",
      sessionId: "sess",
      authMode: "dev-test-login",
    });
    const response = await postReady(new Request("http://127.0.0.1/ready", { method: "POST", body: "{}" }), {
      params: Promise.resolve({ projectId: seeded.projectId, contractId: first.contractId }),
    });
    expect(response.status).toBeGreaterThanOrEqual(400);
    const after = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: first.contractId,
    });
    expect(after.status).toBe("DRAFT");
    expect(after.readiness).toEqual(before.readiness);

    const current = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("courant"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const promoted = await postReady(new Request("http://127.0.0.1/ready", { method: "POST", body: "{}" }), {
      params: Promise.resolve({ projectId: seeded.projectId, contractId: current.contractId }),
    });
    expect(promoted.status).toBe(200);
    const ready = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: current.contractId,
    });
    expect(ready.status).toBe("READY");
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: current.contractKey,
      body: body("après ready"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await expect(
      qualifyTechnicalContractReadyServerSide({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: current.contractId,
        preparationId: seeded.preparationId,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    const still = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: current.contractId,
    });
    expect(still.status).toBe("READY");
    expect(still.readiness).toEqual(ready.readiness);
  });

  it("lets a READY promotion lose to a concurrent new version", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const first = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("course ready"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    let release: () => void = () => undefined;
    let entered: () => void = () => undefined;
    const enteredPromise = new Promise<void>((resolve) => {
      entered = resolve;
    });
    continuityTestHooks.beforeReadyLock = () => {
      entered();
      return new Promise<void>((resolve) => {
        release = resolve;
      });
    };
    const pending = qualifyTechnicalContractReadyServerSide({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: first.contractId,
      preparationId: seeded.preparationId,
    });
    await enteredPromise;
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("version pendant ready"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    release();
    await expect(pending).rejects.toBeInstanceOf(StudioError);
    const stored = await db
      .select({ status: technicalContracts.status })
      .from(technicalContracts)
      .where(eq(technicalContracts.id, first.contractId));
    expect(stored).toEqual([{ status: "DRAFT" }]);
  });

  it("replays an unchanged operation after a later version without creating one", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const operationX = newId("op");
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("A"),
    });
    const unchanged = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("A"),
      continuityOperationId: operationX,
    });
    expect(unchanged.outcome).toBe("UNCHANGED");
    expect(unchanged.applicable).toBe(true);
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("B"),
      continuityOperationId: newId("op"),
    });
    const late = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("A"),
      continuityOperationId: operationX,
    });
    expect(late.outcome).toBe("REPLAYED");
    expect(late.version).toBe(1);
    expect(late.applicable).toBe(false);
    await expect(
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: key,
        body: body("autre"),
        continuityOperationId: operationX,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    await expect(
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: newId("rctr"),
        body: body("A"),
        continuityOperationId: operationX,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    const rows = await db
      .select({ version: technicalContracts.version })
      .from(technicalContracts)
      .where(eq(technicalContracts.contractKey, key));
    expect(rows.map((row) => row.version).sort()).toEqual([1, 2]);
  });

  it("binds a corrective contract to the executed attempt and refuses a foreign one", async () => {
    const owner = await seedPilotProjectWithCognitiveFiliation("owner");
    const other = await seedPilotProjectWithCognitiveFiliation("other");
    const origin = await createTechnicalContract({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      preparationId: owner.preparationId,
      contractKey: newId("rctr"),
      body: body("exécuté"),
      markReady: true,
      cognitiveWorkId: owner.cognitiveWorkId,
      cognitiveRevision: owner.cognitiveRevision,
    });
    const attemptId = await executedAttempt({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
    });
    const missingDossier = await createTechnicalContract({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      preparationId: owner.preparationId,
      contractKey: newId("rctr"),
      body: body("correctif sans dossier"),
      correctsContractId: origin.contractId,
      originAttemptId: attemptId,
    });
    expect(missingDossier.version).toBe(1);
    expect(missingDossier.interventionId).toBe(origin.interventionId);
    expect(missingDossier.originDossier).toBe("ABSENT");
    await expect(
      createTechnicalContract({
        pilotId: owner.pilotId,
        projectId: owner.projectId,
        preparationId: owner.preparationId,
        contractKey: missingDossier.contractKey,
        body: body("correctif changé"),
        correctsContractId: origin.contractId,
        originAttemptId: newId("efx"),
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });

    const foreign = await executedAttempt({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractId: missingDossier.contractId,
      contractKey: missingDossier.contractKey,
      version: 1,
      fingerprint: missingDossier.fingerprint,
    });
    await expect(
      createTechnicalContract({
        pilotId: owner.pilotId,
        projectId: owner.projectId,
        preparationId: owner.preparationId,
        contractKey: newId("rctr"),
        body: body("mauvaise tentative"),
        correctsContractId: origin.contractId,
        originAttemptId: foreign,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    const gitAttempt = await executedAttempt({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
      kind: "GIT_PUBLICATION",
    });
    await expect(
      createTechnicalContract({
        pilotId: owner.pilotId,
        projectId: owner.projectId,
        preparationId: owner.preparationId,
        contractKey: newId("rctr"),
        body: body("tentative git"),
        correctsContractId: origin.contractId,
        originAttemptId: gitAttempt,
      }),
    ).rejects.toMatchObject({ code: "INVALID_REQUEST" });
    await expect(
      createTechnicalContract({
        pilotId: other.pilotId,
        projectId: other.projectId,
        preparationId: other.preparationId,
        contractKey: newId("rctr"),
        body: body("autre projet"),
        correctsContractId: origin.contractId,
        originAttemptId: attemptId,
      }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });

    await db.insert(realizationHandoffs).values({
      id: newId("rho"),
      attemptId,
      projectId: owner.projectId,
      pilotId: owner.pilotId,
      contractId: origin.contractId,
      contractVersion: origin.version,
      contractFingerprint: origin.fingerprint,
      status: "DELIVERED",
    });
    const verified = await createTechnicalContract({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      preparationId: owner.preparationId,
      contractKey: newId("rctr"),
      body: body("correctif avec dossier"),
      correctsContractId: origin.contractId,
      originAttemptId: attemptId,
    });
    expect(verified.originDossier).toBe("PRESENT");
    const dossierCount = await db
      .select({ id: realizationHandoffs.id })
      .from(realizationHandoffs)
      .where(eq(realizationHandoffs.attemptId, attemptId));
    expect(dossierCount).toHaveLength(1);
  });

  it("closes only by a pilot decision and refuses an open attempt", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const created = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("à clôturer"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: created.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await expect(
      closeRealizationIntervention({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        interventionId: created.interventionId!,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    await refuseCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Non",
      inspectedFingerprint: created.fingerprint,
    });
    const [first, second] = await Promise.all([
      closeRealizationIntervention({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        interventionId: created.interventionId!,
        note: "clôture",
      }),
      closeRealizationIntervention({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        interventionId: created.interventionId!,
        note: "clôture",
      }),
    ]);
    expect([first.idempotent, second.idempotent].sort()).toEqual([false, true]);
    const decisions = await db
      .select({ id: humanDecisions.id })
      .from(humanDecisions)
      .where(eq(humanDecisions.objectRef, created.interventionId!));
    expect(decisions).toHaveLength(1);
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId: seeded.pilotId,
      displayName: "owner",
      sessionId: "sess",
      authMode: "dev-test-login",
    });
    const other = await seedPilotProjectWithCognitiveFiliation("outsider");
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId: other.pilotId,
      displayName: "other",
      sessionId: "sess2",
      authMode: "dev-test-login",
    });
    const denied = await postClose(
      new Request("http://127.0.0.1/close", { method: "POST", body: JSON.stringify({ action: "close" }) }),
      { params: Promise.resolve({ projectId: seeded.projectId, interventionId: created.interventionId! }) },
    );
    expect(denied.status).toBe(404);
  });

  it("does not dispatch a version that was replaced after authorization", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const current = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("autorisé"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: current.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Oui",
      inspectedFingerprint: current.fingerprint,
      confirmed: true,
    });
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("remplace le mandat"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await expect(
      dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      }),
    ).rejects.toBeInstanceOf(StudioError);
    const attempts = await db
      .select({ status: effectAttempts.status })
      .from(effectAttempts)
      .where(eq(effectAttempts.id, prepared.attemptId));
    expect(attempts).toEqual([{ status: "AUTHORIZED" }]);
    const executed = await executedAttempt({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: current.contractId,
      contractKey: key,
      version: current.version,
      fingerprint: current.fingerprint,
    });
    await expect(
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: key,
        body: body("substitution après réalisation"),
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    const versions = await db
      .select({ version: technicalContracts.version })
      .from(technicalContracts)
      .where(eq(technicalContracts.contractKey, key));
    expect(versions.map((row) => row.version).sort()).toEqual([1, 2]);
    expect(executed).toBeTruthy();
    const currentVersion = (
      await db
        .select({ id: technicalContracts.id })
        .from(technicalContracts)
        .where(eq(technicalContracts.contractKey, key))
        .orderBy(technicalContracts.version)
    ).at(-1);
    await expect(
      prepareCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: currentVersion!.id,
        correlationKey: newId("corr"),
        workspaceKey: "default",
      }),
    ).rejects.toThrow(/seconde réalisation/);
  });

  it("refuses a version whose transaction starts after the intervention is closed", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const first = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("avant clôture"),
    });
    let entered = false;
    let release = () => {};
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    continuityTestHooks.beforeVersionLock = async () => {
      entered = true;
      await gate;
    };
    const pending = createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("après clôture"),
    });
    for (let i = 0; i < 50 && !entered; i += 1) {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    expect(entered).toBe(true);
    await closeRealizationIntervention({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      interventionId: first.interventionId!,
      note: "La mission est close",
    });
    release();
    await expect(pending).rejects.toMatchObject({ code: "CONFLICT" });
    const versions = await db
      .select({ version: technicalContracts.version })
      .from(technicalContracts)
      .where(eq(technicalContracts.contractKey, key));
    expect(versions.map((row) => row.version)).toEqual([1]);
  });

  it("refuses a new effect on a closed intervention and still returns the contract", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const ready = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("clos"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const draft = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("brouillon clos"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await closeRealizationIntervention({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      interventionId: ready.interventionId!,
      note: "clôture",
    });
    await closeRealizationIntervention({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      interventionId: draft.interventionId!,
      note: "clôture",
    });
    const readable = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: ready.contractId,
    });
    expect(readable.status).toBe("READY");
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId: seeded.pilotId,
      displayName: "owner",
      sessionId: "sess",
      authMode: "dev-test-login",
    });
    const refused = await postReady(new Request("http://127.0.0.1/ready", { method: "POST", body: "{}" }), {
      params: Promise.resolve({ projectId: seeded.projectId, contractId: draft.contractId }),
    });
    expect(refused.status).toBeGreaterThanOrEqual(400);
    const stillDraft = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: draft.contractId,
    });
    expect(stillDraft.status).toBe("DRAFT");
    await expect(
      prepareCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: ready.contractId,
        correlationKey: newId("corr"),
        workspaceKey: "default",
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    const attempts = await db
      .select({ id: effectAttempts.id })
      .from(effectAttempts)
      .where(eq(effectAttempts.projectId, seeded.projectId));
    expect(attempts).toEqual([]);
  });

  it("orders closure ahead of a preparation that has not taken the lock", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const ready = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("course clôture"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    let entered = false;
    let release = () => {};
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    continuityTestHooks.beforePrepareLock = async () => {
      entered = true;
      await gate;
    };
    const pending = prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: ready.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    for (let i = 0; i < 50 && !entered; i += 1) {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    expect(entered).toBe(true);
    await closeRealizationIntervention({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      interventionId: ready.interventionId!,
      note: "clôture pendant la préparation",
    });
    release();
    await expect(pending).rejects.toMatchObject({ code: "CONFLICT" });
    const attempts = await db
      .select({ id: effectAttempts.id })
      .from(effectAttempts)
      .where(eq(effectAttempts.projectId, seeded.projectId));
    expect(attempts).toEqual([]);
  });

  it("refuses preparation of a version that became historical before the lock", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const first = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("v1"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    let entered = false;
    let release = () => {};
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    continuityTestHooks.beforePrepareLock = async () => {
      entered = true;
      await gate;
    };
    const pending = prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: first.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    for (let i = 0; i < 50 && !entered; i += 1) {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    expect(entered).toBe(true);
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("v2"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    release();
    await expect(pending).rejects.toMatchObject({ code: "CONFLICT" });
    const attempts = await db
      .select({ id: effectAttempts.id })
      .from(effectAttempts)
      .where(eq(effectAttempts.projectId, seeded.projectId));
    expect(attempts).toEqual([]);
  });

  it("keeps a single decision when refusal and authorization race", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const ready = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("oui ou non"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: ready.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    let entered = false;
    let release = () => {};
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    continuityTestHooks.beforeAuthorityLock = async () => {
      entered = true;
      await gate;
    };
    const pending = authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Oui",
      inspectedFingerprint: ready.fingerprint,
      confirmed: true,
    });
    for (let i = 0; i < 50 && !entered; i += 1) {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    expect(entered).toBe(true);
    continuityTestHooks.beforeAuthorityLock = null;
    const refused = await refuseCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Non",
      inspectedFingerprint: ready.fingerprint,
    });
    release();
    await expect(pending).rejects.toMatchObject({ code: "CONFLICT" });
    const again = await refuseCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Non",
      inspectedFingerprint: ready.fingerprint,
    });
    expect(again.decisionId).toBe(refused.decisionId);
    expect(again.idempotent).toBe(true);
    const decisions = await db
      .select({ id: humanDecisions.id })
      .from(humanDecisions)
      .where(eq(humanDecisions.sourceRef, prepared.attemptId));
    expect(decisions).toHaveLength(1);
    await expect(
      dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      }),
    ).rejects.toBeInstanceOf(StudioError);
    const attempts = await db
      .select({ status: effectAttempts.status })
      .from(effectAttempts)
      .where(eq(effectAttempts.id, prepared.attemptId));
    expect(attempts).toEqual([{ status: "CANCELLED" }]);
  });

  it("keeps the mandate when authorization wins the race", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const ready = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("le oui gagne"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: ready.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    let entered = false;
    let release = () => {};
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    continuityTestHooks.beforeAuthorityLock = async () => {
      entered = true;
      await gate;
    };
    const pending = refuseCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Non",
      inspectedFingerprint: ready.fingerprint,
    });
    for (let i = 0; i < 50 && !entered; i += 1) {
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
    expect(entered).toBe(true);
    continuityTestHooks.beforeAuthorityLock = null;
    const authorized = await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Oui",
      inspectedFingerprint: ready.fingerprint,
      confirmed: true,
    });
    release();
    await expect(pending).rejects.toMatchObject({ code: "CONFLICT" });
    const replay = await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Oui",
      inspectedFingerprint: ready.fingerprint,
      confirmed: true,
    });
    expect(replay.decisionId).toBe(authorized.decisionId);
    expect(replay.idempotent).toBe(true);
    const decisions = await db
      .select({ kind: humanDecisions.kind })
      .from(humanDecisions)
      .where(eq(humanDecisions.sourceRef, prepared.attemptId));
    expect(decisions.map((row) => row.kind)).toEqual(["CURSOR_EXECUTION_MANDATE"]);
    const attempts = await db
      .select({ status: effectAttempts.status })
      .from(effectAttempts)
      .where(eq(effectAttempts.id, prepared.attemptId));
    expect(attempts).toEqual([{ status: "AUTHORIZED" }]);
  });

  it("rejects an unchanged body when the business references differ", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const first = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("identique"),
    });
    const other = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("autre mission"),
    });
    await expect(
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: first.contractKey,
        body: body("identique"),
        interventionId: other.interventionId,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    await expect(
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: first.contractKey,
        body: body("identique"),
        supersedesContractId: other.contractId,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    const originAttempt = await executedAttempt({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: other.contractId,
      contractKey: other.contractKey,
      version: other.version,
      fingerprint: other.fingerprint,
    });
    const corrective = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("correctif"),
      correctsContractId: other.contractId,
      originAttemptId: originAttempt,
    });
    const foreignAttempt = await executedAttempt({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: first.contractId,
      contractKey: first.contractKey,
      version: first.version,
      fingerprint: first.fingerprint,
    });
    await expect(
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: corrective.contractKey,
        body: body("correctif"),
        originAttemptId: foreignAttempt,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    const operationId = newId("rcop");
    const unchanged = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: first.contractKey,
      body: body("identique"),
      continuityOperationId: operationId,
    });
    expect(unchanged.outcome).toBe("UNCHANGED");
    expect(unchanged.applicable).toBe(true);
    expect(unchanged.version).toBe(1);
    await closeRealizationIntervention({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      interventionId: first.interventionId!,
      note: "clôture après identité",
    });
    const replay = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: first.contractKey,
      body: body("identique"),
      continuityOperationId: operationId,
    });
    expect(replay.outcome).toBe("REPLAYED");
    expect(replay.applicable).toBe(false);
    expect(replay.contractId).toBe(first.contractId);
    const versions = await db
      .select({ version: technicalContracts.version })
      .from(technicalContracts)
      .where(eq(technicalContracts.contractKey, first.contractKey));
    expect(versions.map((row) => row.version)).toEqual([1]);
    const readable = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: first.contractId,
    });
    expect(readable.status).toBe("DRAFT");
  });

  it("continues the current version after an obsolete mandate and blocks an uncertain attempt", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const first = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("mandat initial"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: first.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Oui, version 1",
      inspectedFingerprint: first.fingerprint,
      confirmed: true,
    });
    const second = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("version suivante"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await expect(
      dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      }),
    ).rejects.toBeInstanceOf(StudioError);
    const next = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: second.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    const mandate = await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: next.attemptId,
      statement: "Oui, version 2",
      inspectedFingerprint: second.fingerprint,
      confirmed: true,
    });
    expect(mandate.status).toBe("AUTHORIZED");
    const sent = await dispatchCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: next.attemptId,
    });
    expect(sent.status).toBe("COMPLETED");
    const old = await db
      .select({ status: effectAttempts.status })
      .from(effectAttempts)
      .where(eq(effectAttempts.id, prepared.attemptId));
    expect(old).toEqual([{ status: "AUTHORIZED" }]);
    await expect(
      dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      }),
    ).rejects.toBeInstanceOf(StudioError);

    const blocked = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("effet incertain"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await executedAttempt({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: blocked.contractId,
      contractKey: blocked.contractKey,
      version: blocked.version,
      fingerprint: blocked.fingerprint,
      status: "DISPATCHED",
    });
    await expect(
      prepareCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: blocked.contractId,
        correlationKey: newId("corr"),
        workspaceKey: "default",
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    await expect(
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: blocked.contractKey,
        body: body("contournement"),
        cognitiveWorkId: seeded.cognitiveWorkId,
        cognitiveRevision: seeded.cognitiveRevision,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
  });

  it("closes after an unsent historical mandate once the current version has no effect", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const first = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("première version"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: first.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Oui, ancienne version",
      inspectedFingerprint: first.fingerprint,
      confirmed: true,
    });
    const second = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: first.contractKey,
      body: body("version applicable"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const finished = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: second.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: finished.attemptId,
      statement: "Oui, version applicable",
      inspectedFingerprint: second.fingerprint,
      confirmed: true,
    });
    await dispatchCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: finished.attemptId,
    });
    const closed = await closeRealizationIntervention({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      interventionId: second.interventionId!,
      note: "La version applicable est terminée",
    });
    expect(closed.status).toBe("CLOSED");
    const historical = await db
      .select({ status: effectAttempts.status })
      .from(effectAttempts)
      .where(eq(effectAttempts.id, prepared.attemptId));
    expect(historical).toEqual([{ status: "AUTHORIZED" }]);
  });

  it("opens a new corrective contract after FAILED without reusing the executed key", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const origin = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("mission échouée"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const attemptId = await executedAttempt({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: origin.contractId,
      contractKey: origin.contractKey,
      version: origin.version,
      fingerprint: origin.fingerprint,
      status: "FAILED",
    });
    const corrective = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: `rctr_${attemptId}`,
      body: body("correction distincte"),
      correctsContractId: origin.contractId,
      originAttemptId: attemptId,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    expect(corrective.contractKey).not.toBe(origin.contractKey);
    expect(corrective.correctsContractId).toBe(origin.contractId);
    expect(corrective.originAttemptId).toBe(attemptId);
    expect(corrective.originDossier).toBe("ABSENT");
  });
});
