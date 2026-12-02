/**
 * C3 — STOP, observation and a late claim write share one PostgreSQL row.
 * SCRIPTED only. No provider call beyond the scripted adapter.
 */
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { mkdtempSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts } from "@/db/schema";
import {
  authorizeCursorExecution,
  dispatchCursorExecution,
  noteObservationUnavailable,
  prepareCursorExecution,
  requestStopCursorExecution,
  resumeAuthorizedAttemptsWithoutEffect,
} from "@/domains/execution/cursor-attempt-service";
import { persistCursorOwnedResult } from "@/domains/execution/cursor-claim";
import { readClaim } from "@/domains/execution/claim-lease";
import { continuityTestHooks } from "@/domains/execution/realization-continuity";
import { readScriptedDispatchCount, readScriptedTransmission, __setScriptedObservationsLeftForTests } from "@/domains/execution/cursor-sdk-adapter";
import {
  __setCursorSupervisorClockForTests,
  __tickCursorLiveSupervisorForTests,
  getCursorLiveSupervisor,
  stopCursorLiveSupervisor,
} from "@/domains/execution/cursor-live-supervisor";
import { createTechnicalContract } from "@/domains/execution/technical-contract";
import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
import { __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sdk-adapter";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
import { newId } from "@/lib/ids";
import { StudioError } from "@/lib/http-errors";
import type { TechnicalContractBody } from "@/domains/execution/types";

function body(): TechnicalContractBody {
  return withScriptedRestitution({
    title: "Supervision",
    engagements: {
      willDo: "observer",
      willNotDo: "renvoyer",
      expectedResult: "même tentative",
      pilotControl: "STOP",
    },
    volets: {
      mission: "c3",
      perimeter: "sandbox",
      capabilitiesAuthority: "scripted",
      stopConditions: "STOP",
      proofsSources: "handoff",
      integrity: "fp",
    },
    instructionText: "scripted supervision",
    risks: [],
    exclusions: [],
    acceptance: { criteria: ["stop conservé"], expectedProofs: ["handoff"] },
    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
    stopConditions: ["STOP"],
    reversibilityLimits: ["no rollback"],
    gitScope: null,
  });
}

describe("PostgreSQL attempt supervision", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    process.env.SFIA_CURSOR_WORKSPACE_ROOT = mkdtempSync(join(tmpdir(), "sfia-c3-sup-"));
    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
  });

  afterEach(async () => {
    const { continuityTestHooks } = await import("@/domains/execution/realization-continuity");
    continuityTestHooks.beforeProviderCall = null;
    continuityTestHooks.beforeStopOutcomeWrite = null;
    delete process.env.SFIA_CURSOR_SCRIPTED_PHASED;
    delete process.env.SFIA_CURSOR_SCRIPTED_HOLD_OBSERVATIONS;
    delete process.env.SFIA_CURSOR_SCRIPTED_OBSERVE_FAULTS;
    delete process.env.SFIA_CURSOR_SCRIPTED_BLOCKAGE;
    __resetScriptedCursorRunsForTests();
  });

  it("keeps the payload and the STOP when observation and a second STOP run together", async () => {
    process.env.SFIA_CURSOR_SCRIPTED_PHASED = "1";
    process.env.SFIA_CURSOR_SCRIPTED_HOLD_OBSERVATIONS = "20";
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const contract = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: "c3-stop",
      body: body(),
      markReady: true,
      sourcesSufficient: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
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
      statement: "Oui",
      inspectedFingerprint: contract.fingerprint,
      confirmed: true,
    });
    await dispatchCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
    });

    const before = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
    )[0];
    const beforeLive = JSON.parse(before?.resultJson || "{}") as {
      transmissionFingerprint?: string;
      transmissionText?: string;
    };
    expect(before?.status).toBe("DISPATCHED");
    expect(beforeLive.transmissionFingerprint).toBeTruthy();
    expect(beforeLive.transmissionText).toContain(contract.fingerprint);

    const [first, second] = await Promise.all([
      requestStopCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      }),
      requestStopCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      }),
      noteObservationUnavailable({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
        reason: "OBSERVATION_UNAVAILABLE",
      }),
    ]);

    const after = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
    )[0];
    const live = JSON.parse(after?.resultJson || "{}") as {
      transmissionFingerprint?: string;
      transmissionText?: string;
      stopRequestedAt?: string;
      terminalStatus?: string;
      observations?: Array<{ key: string }>;
    };
    expect(after?.id).toBe(prepared.attemptId);
    expect(live.transmissionFingerprint).toBe(beforeLive.transmissionFingerprint);
    expect(live.transmissionText).toBe(beforeLive.transmissionText);
    expect(live.stopRequestedAt).toBeTruthy();
    expect(live.observations?.some((item) => item.key === `stop-requested:${prepared.attemptId}`)).toBe(true);
    const outcomes = [first.limits.join(" "), second.limits.join(" ")].join(" | ");
    expect(outcomes).toMatch(/STOP_ALREADY_REQUESTED|STOP_OBSERVED|STOP_REQUESTED_NOT_CONFIRMED/);

    const claim = readClaim(after?.resultJson);
    if (after?.status === "DISPATCHED" && claim && !claim.releasedAt) {
      await persistCursorOwnedResult({
        attemptId: prepared.attemptId,
        claimToken: claim.claimToken,
        resultJson: JSON.stringify({ terminalStatus: "finished", limits: ["LATE_SNAPSHOT"] }),
        status: "COMPLETED",
        release: true,
      });
      const late = (
        await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
      )[0];
      const lateLive = JSON.parse(late?.resultJson || "{}") as {
        transmissionFingerprint?: string;
        stopRequestedAt?: string;
        terminalStatus?: string;
      };
      expect(lateLive.transmissionFingerprint).toBe(beforeLive.transmissionFingerprint);
      expect(lateLive.stopRequestedAt).toBe(live.stopRequestedAt);
      if (live.terminalStatus === "cancelled" || live.terminalStatus === "finished") {
        expect(lateLive.terminalStatus).toBe(live.terminalStatus);
      }
    } else {
      await expect(
        persistCursorOwnedResult({
          attemptId: prepared.attemptId,
          claimToken: claim?.claimToken ?? "absent",
          resultJson: JSON.stringify({ terminalStatus: "finished", limits: ["LATE_SNAPSHOT"] }),
          status: "COMPLETED",
          release: true,
        }),
      ).rejects.toBeInstanceOf(StudioError);
      const late = (
        await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
      )[0];
      const lateLive = JSON.parse(late?.resultJson || "{}") as { stopRequestedAt?: string };
      expect(lateLive.stopRequestedAt).toBe(live.stopRequestedAt);
    }
    stopCursorLiveSupervisor(prepared.attemptId, "TEST");
  });

  async function authorizedAttempt() {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const contract = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: "c3-gate",
      body: body(),
      markReady: true,
      sourcesSufficient: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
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
      statement: "Oui",
      inspectedFingerprint: contract.fingerprint,
      confirmed: true,
    });
    return { seeded, prepared };
  }

  it("does not call the adapter when STOP is already stored on an authorized attempt", async () => {
    const { seeded, prepared } = await authorizedAttempt();
    await requestStopCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
    });
    await expect(
      dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      }),
    ).rejects.toThrow(/aucun appel fournisseur/);
    expect(readScriptedTransmission(prepared.attemptId)).toBeNull();
    const again = await resumeAuthorizedAttemptsWithoutEffect();
    expect(again.resumed).toBe(0);
    expect(readScriptedTransmission(prepared.attemptId)).toBeNull();
  });

  it("lets a STOP that commits before the provider gate cancel the call", async () => {
    process.env.SFIA_CURSOR_SCRIPTED_PHASED = "1";
    process.env.SFIA_CURSOR_SCRIPTED_HOLD_OBSERVATIONS = "5";
    const { seeded, prepared } = await authorizedAttempt();
    let release: () => void = () => undefined;
    const entered = new Promise<void>((resolve) => {
      continuityTestHooks.beforeProviderCall = async () => {
        resolve();
        await new Promise<void>((done) => {
          release = done;
        });
      };
    });
    const pending = dispatchCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
    });
    await entered;
    await requestStopCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
    });
    release();
    const result = await pending;
    expect(readScriptedTransmission(prepared.attemptId)).toBeNull();
    expect(readScriptedDispatchCount()).toBe(0);
    expect(result.live.stopRequestedAt).toBeTruthy();
    expect(result.limits?.join(" ")).toContain("STOP_WON_BEFORE_PROVIDER");
  });

  it("does not let a late STOP overwrite an observed natural end", async () => {
    process.env.SFIA_CURSOR_SCRIPTED_PHASED = "1";
    process.env.SFIA_CURSOR_SCRIPTED_HOLD_OBSERVATIONS = "5";
    const { seeded, prepared } = await authorizedAttempt();
    await dispatchCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
    });
    continuityTestHooks.beforeStopOutcomeWrite = async () => {
      const row = (
        await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
      )[0];
      const live = JSON.parse(row?.resultJson || "{}") as Record<string, unknown>;
      live.terminalStatus = "finished";
      await db
        .update(effectAttempts)
        .set({ status: "COMPLETED", resultJson: JSON.stringify(live), updatedAt: new Date() })
        .where(eq(effectAttempts.id, prepared.attemptId));
    };
    const stopped = await requestStopCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
    });
    expect(stopped.limits.join(" ")).toContain("NATURAL_END_WINS");
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
    )[0];
    const live = JSON.parse(row?.resultJson || "{}") as {
      terminalStatus?: string;
      transmissionFingerprint?: string;
      stopRequestedAt?: string;
    };
    expect(live.terminalStatus).toBe("finished");
    expect(live.transmissionFingerprint).toBeTruthy();
    expect(live.stopRequestedAt).toBeTruthy();
    stopCursorLiveSupervisor(prepared.attemptId, "TEST");
  });

  it("observes a long scripted run, recovers freshness, and stops on the observed end", async () => {
    process.env.SFIA_CURSOR_SCRIPTED_PHASED = "1";
    process.env.SFIA_CURSOR_SCRIPTED_HOLD_OBSERVATIONS = "900";
    process.env.SFIA_CURSOR_SCRIPTED_OBSERVE_FAULTS = "1";
    let now = 0;
    __setCursorSupervisorClockForTests(() => now);
    const { seeded, prepared } = await authorizedAttempt();
    await dispatchCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
    });
    expect(getCursorLiveSupervisor(prepared.attemptId)?.stopped).toBe(false);
    await new Promise((resolve) => setTimeout(resolve, 50));
    now = 120_000;
    for (let tick = 0; tick < 801; tick += 1) {
      now += 3000;
      await __tickCursorLiveSupervisorForTests(prepared.attemptId);
    }
    const midway = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
    )[0];
    const midLive = JSON.parse(midway?.resultJson || "{}") as {
      observationState?: string;
      observationFreshAt?: string | null;
      observations?: Array<{ kind: string }>;
      terminalStatus?: string | null;
    };
    expect(midway?.status).toBe("DISPATCHED");
    expect(midLive.terminalStatus ?? null).toBeNull();
    expect(midLive.observationState).toBe("current");
    expect(midLive.observationFreshAt).toBeTruthy();
    expect(midLive.observations?.some((item) => item.kind === "transmission")).toBe(true);
    expect(midLive.observations?.some((item) => item.kind === "takeover")).toBe(true);
    __setScriptedObservationsLeftForTests(prepared.attemptId, 0);
    now += 3000;
    await __tickCursorLiveSupervisorForTests(prepared.attemptId);
    const done = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
    )[0];
    const doneLive = JSON.parse(done?.resultJson || "{}") as {
      terminalStatus?: string;
      observations?: Array<{ kind: string }>;
    };
    expect(done?.status).toBe("COMPLETED");
    expect(doneLive.terminalStatus).toBe("finished");
    expect(doneLive.observations?.some((item) => item.kind === "natural_end")).toBe(true);
    expect(getCursorLiveSupervisor(prepared.attemptId)?.stopped).toBe(true);
    await noteObservationUnavailable({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      reason: "LATE",
    });
    const afterGap = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId)).limit(1)
    )[0];
    const afterLive = JSON.parse(afterGap?.resultJson || "{}") as { terminalStatus?: string };
    expect(afterGap?.status).toBe("COMPLETED");
    expect(afterLive.terminalStatus).toBe("finished");
    __setCursorSupervisorClockForTests(null);
  }, 120_000);
});
