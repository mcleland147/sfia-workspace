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
} from "@/domains/execution/cursor-attempt-service";
import { persistCursorOwnedResult } from "@/domains/execution/cursor-claim";
import { readClaim } from "@/domains/execution/claim-lease";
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

  afterEach(() => {
    delete process.env.SFIA_CURSOR_SCRIPTED_PHASED;
    __resetScriptedCursorRunsForTests();
  });

  it("keeps the payload and the STOP when observation and a second STOP run together", async () => {
    process.env.SFIA_CURSOR_SCRIPTED_PHASED = "1";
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
  });
});
