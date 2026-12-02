/**
 * ML5 P0-01 — PostgreSQL concurrent Cursor dispatch + fencing + workspace payload mismatch.
 * Requires DATABASE_URL (DEV/e2e). SCRIPTED adapter only — no LIVE SDK.
 */
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { mkdirSync, mkdtempSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, schemaRevision, technicalContracts } from "@/db/schema";
import {
  authorizeCursorExecution,
  dispatchCursorExecution,
  prepareCursorExecution,
  reconcileCursorExecution,
} from "@/domains/execution/cursor-attempt-service";
import { claimCursorAttempt, claimPreEffectResume, persistCursorOwnedResult } from "@/domains/execution/cursor-claim";
import { createTechnicalContract } from "@/domains/execution/technical-contract";
import type { TechnicalContractBody } from "@/domains/execution/types";
import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
import { __resetScriptedCursorRunsForTests, __setLocalSdkStoreReaderForTests, readScriptedAdapterInvocations, readScriptedDispatchCount, readScriptedIdempotentReplayCount } from "@/domains/execution/cursor-sdk-adapter";
import { continuityTestHooks } from "@/domains/execution/realization-continuity";
import { insertRestriction, markDecisionState } from "@/domains/decisions/service";
import { projectCursorTransmission, projectIntegralContract, technicalContractFromRow } from "@/domains/execution/technical-contract";
import { transmissionFingerprint } from "@/domains/execution/technical-contract-fingerprint";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
import { newId } from "@/lib/ids";
import { StudioError } from "@/lib/http-errors";
import { readClaim, writeClaimInto, mintClaim } from "@/domains/execution/claim-lease";

function sampleBody(): TechnicalContractBody {
  return withScriptedRestitution({
    title: "PG concurrent",
    engagements: {
      willDo: "noop",
      willNotDo: "git",
      expectedResult: "scripted finish",
      pilotControl: "D6",
    },
    volets: {
      mission: "test",
      perimeter: "sandbox",
      capabilitiesAuthority: "scripted",
      stopConditions: "STOP",
      proofsSources: "handoff",
      integrity: "fp",
    },
    instructionText: "scripted only",
    risks: [],
    exclusions: [],
    acceptance: { criteria: ["scripted finish observed"], expectedProofs: [] },
    executor: {
      kind: "CURSOR_SDK_LOCAL",
      capabilities: [],
      permissionsNeeded: [],
    },
    stopConditions: ["STOP"],
    reversibilityLimits: ["no rollback"],
    gitScope: null,
  });
}

async function seed(label = `ml5-${newId("nm").slice(-8)}`) {
  return seedPilotProjectWithCognitiveFiliation(label);
}

type Seeded = {
  pilotId: string;
  projectId: string;
  preparationId: string;
  cognitiveWorkId: string;
  cognitiveRevision: number;
};

async function readyContract(
  s: Seeded,
  contractKey: string,
  body: TechnicalContractBody = sampleBody(),
) {
  return createTechnicalContract({
    pilotId: s.pilotId,
    projectId: s.projectId,
    preparationId: s.preparationId,
    contractKey,
    body,
    markReady: true,
    sourcesSufficient: true,
    cognitiveWorkId: s.cognitiveWorkId,
    cognitiveRevision: s.cognitiveRevision,
  });
}

describe("PostgreSQL ML5 Cursor dispatch concurrency (SCRIPTED)", () => {
  let workspaceRoot = "";

  beforeAll(() => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    workspaceRoot = mkdtempSync(join(tmpdir(), "sfia-ml5-ws-"));
    process.env.SFIA_CURSOR_WORKSPACE_ROOT = workspaceRoot;
  });

  afterEach(() => {
    continuityTestHooks.beforeProviderCall = null;
    continuityTestHooks.duringEngagementLock = null;
    continuityTestHooks.afterAuthorityHeld = null;
    continuityTestHooks.engagementClock = null;
    continuityTestHooks.afterProviderEngagement = null;
    __resetScriptedCursorRunsForTests();
    __setLocalSdkStoreReaderForTests(null);
  });

  it("declares the expected schema revision and this database has that relation", async () => {
    expect(schemaRevision).toBe("031_realization_continuity_operations");
    const { sql } = await import("drizzle-orm");
    await db.execute(sql`select closure_decision_id from realization_interventions limit 0`);
    await db.execute(sql`select operation_id from realization_continuity_operations limit 0`);
  });

  it("persists reversibilityLimits round-trip and DRAFT≠READY without markReady", async () => {
    const s = await seed();
    const draft = await createTechnicalContract({
      pilotId: s.pilotId,
      projectId: s.projectId,
      preparationId: s.preparationId,
      contractKey: "c-draft",
      body: sampleBody(),
      markReady: false,
    });
    expect(draft.status).toBe("DRAFT");
    const ready = await readyContract(s, "c-ready");
    expect(ready.status).toBe("READY");
    const { getTechnicalContract } = await import("@/domains/execution/technical-contract");
    const got = await getTechnicalContract({
      pilotId: s.pilotId,
      projectId: s.projectId,
      contractId: ready.contractId,
    });
    expect(got.body.reversibilityLimits).toEqual(["no rollback"]);
    expect(got.fingerprint).toBe(ready.fingerprint);
  });

  it("refuses a new effect on a historical READY contract that has no restitution", async () => {
    const s = await seed();
    const historical = sampleBody();
    delete historical.acceptance.commonObligations;
    historical.gitScope = null;
    await expect(
      createTechnicalContract({
        pilotId: s.pilotId,
        projectId: s.projectId,
        preparationId: s.preparationId,
        contractKey: "c-historical-ready",
        body: historical,
        markReady: true,
        sourcesSufficient: true,
        cognitiveWorkId: s.cognitiveWorkId,
        cognitiveRevision: s.cognitiveRevision,
      }),
    ).rejects.toBeInstanceOf(StudioError);
    const draft = await createTechnicalContract({
      pilotId: s.pilotId,
      projectId: s.projectId,
      preparationId: s.preparationId,
      contractKey: "c-historical-kept",
      body: historical,
      markReady: false,
      sourcesSufficient: true,
    });
    await db
      .update(technicalContracts)
      .set({ status: "READY" })
      .where(eq(technicalContracts.id, draft.contractId));
    await expect(
      prepareCursorExecution({
        pilotId: s.pilotId,
        projectId: s.projectId,
        contractId: draft.contractId,
        correlationKey: newId("corr"),
        workspaceKey: "default",
      }),
    ).rejects.toThrow(/COMMON_OBLIGATIONS_ABSENT/);
  });

  it("concurrent dispatch: at most one send wins claim", async () => {
    const s = await seed();
    const { pilotId, projectId } = s;
    const c = await readyContract(s, "c-race");
    const prep = await prepareCursorExecution({
      pilotId,
      projectId,
      contractId: c.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId,
      projectId,
      attemptId: prep.attemptId,
      statement: "mandate",
      inspectedFingerprint: c.fingerprint,
      confirmed: true,
    });

    const results = await Promise.allSettled([
      dispatchCursorExecution({ pilotId, projectId, attemptId: prep.attemptId }),
      dispatchCursorExecution({ pilotId, projectId, attemptId: prep.attemptId }),
    ]);
    const fulfilled = results.filter((r) => r.status === "fulfilled");
    const rejected = results.filter((r) => r.status === "rejected");
    // At most one non-idempotent send. A second call may REJECT (claim lost) or
    // fulfill as idempotent if SCRIPTED already reached COMPLETED.
    const primary = fulfilled.filter(
      (r) => r.status === "fulfilled" && r.value.idempotent !== true,
    );
    const idempotent = fulfilled.filter(
      (r) => r.status === "fulfilled" && r.value.idempotent === true,
    );
    expect(primary.length).toBe(1);
    expect(primary.length + rejected.length + idempotent.length).toBe(2);
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
    )[0]!;
    expect(["COMPLETED", "DISPATCHED"]).toContain(row.status);
  });

  it("same correlationKey with different workspaceKey → CONFLICT", async () => {
    const s = await seed();
    const { pilotId, projectId } = s;
    const c = await readyContract(s, "c-corr");
    const corr = newId("corr");
    await prepareCursorExecution({
      pilotId,
      projectId,
      contractId: c.contractId,
      correlationKey: corr,
      workspaceKey: "default",
    });
    await expect(
      prepareCursorExecution({
        pilotId,
        projectId,
        contractId: c.contractId,
        correlationKey: corr,
        workspaceKey: "other",
      }),
    ).rejects.toBeInstanceOf(StudioError);
  });

  it("rejects absolute client workspaceCwd", async () => {
    const s = await seed();
    const { pilotId, projectId } = s;
    const c = await readyContract(s, "c-cwd");
    await expect(
      prepareCursorExecution({
        pilotId,
        projectId,
        contractId: c.contractId,
        correlationKey: newId("corr"),
        workspaceCwd: "/tmp/evil",
      }),
    ).rejects.toBeInstanceOf(StudioError);
  });

  it("stale claimToken cannot overwrite after fencing", async () => {
    const s = await seed();
    const { pilotId, projectId } = s;
    const c = await readyContract(s, "c-fence");
    const prep = await prepareCursorExecution({
      pilotId,
      projectId,
      contractId: c.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId,
      projectId,
      attemptId: prep.attemptId,
      statement: "mandate",
      inspectedFingerprint: c.fingerprint,
      confirmed: true,
    });
    const claimed = await claimCursorAttempt(prep.attemptId, "AUTHORIZED", {
      stampSendIntent: false,
    });
    expect(claimed).toBeTruthy();
    const staleToken = claimed!.claim.claimToken;

    // Simulate lease renewal / new owner by minting a new claim into resultJson while DISPATCHED.
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
    )[0]!;
    const freshClaim = mintClaim(readClaim(row.resultJson));
    await db
      .update(effectAttempts)
      .set({
        resultJson: writeClaimInto(row.resultJson || "{}", freshClaim),
        updatedAt: new Date(),
      })
      .where(eq(effectAttempts.id, prep.attemptId));

    await expect(
      persistCursorOwnedResult({
        attemptId: prep.attemptId,
        claimToken: staleToken,
        resultJson: JSON.stringify({ terminalStatus: "finished", forged: true }),
        status: "COMPLETED",
        release: true,
      }),
    ).rejects.toBeInstanceOf(StudioError);
  });

  it("reconcile does not redispatch", async () => {
    const s = await seed();
    const { pilotId, projectId } = s;
    const c = await readyContract(s, "c-rec");
    const prep = await prepareCursorExecution({
      pilotId,
      projectId,
      contractId: c.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId,
      projectId,
      attemptId: prep.attemptId,
      statement: "mandate",
      inspectedFingerprint: c.fingerprint,
      confirmed: true,
    });
    await dispatchCursorExecution({ pilotId, projectId, attemptId: prep.attemptId });
    const before = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
    )[0]!;
    await reconcileCursorExecution({ pilotId, projectId, attemptId: prep.attemptId });
    const after = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
    )[0]!;
    expect(after.status).toBe(before.status);
  });

  it("CF-03/T-04: first send → ACK lost → claim expired → no AMBIGUOUS redispatch", async () => {
    const s = await seed();
    const { pilotId, projectId } = s;
    const c = await readyContract(s, "c-ack-lost");
    const prep = await prepareCursorExecution({
      pilotId,
      projectId,
      contractId: c.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId,
      projectId,
      attemptId: prep.attemptId,
      statement: "mandate",
      inspectedFingerprint: c.fingerprint,
      confirmed: true,
    });

    // Simulate: claim+sendIntent, SDK "called", ACK lost, lease expired, AMBIGUOUS.
    const claimed = await claimCursorAttempt(prep.attemptId, "AUTHORIZED", {
      stampSendIntent: true,
    });
    expect(claimed).toBeTruthy();
    expect(claimed!.sendRequestedAt).toBeTruthy();
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
    )[0]!;
    const live = JSON.parse(row.resultJson || "{}") as Record<string, unknown>;
    expect(live.sendRequestedAt).toBeTruthy();
    const expiredClaim = {
      ...(live.claim as object),
      leaseExpiresAt: new Date(Date.now() - 60_000).toISOString(),
      releasedAt: null,
    };
    const ambiguousJson = JSON.stringify({
      ...live,
      claim: expiredClaim,
      agentId: "agent-sim-1",
      runId: "run-sim-1",
      // ackReceivedAt intentionally absent — ACK lost
    });
    await db
      .update(effectAttempts)
      .set({ status: "AMBIGUOUS", resultJson: ambiguousJson, updatedAt: new Date() })
      .where(eq(effectAttempts.id, prep.attemptId));

    // Reclaim must refuse — prior send may have produced an effect.
    const reclaim = await claimCursorAttempt(prep.attemptId, "AMBIGUOUS");
    expect(reclaim).toBeNull();

    await expect(
      dispatchCursorExecution({ pilotId, projectId, attemptId: prep.attemptId }),
    ).rejects.toBeInstanceOf(StudioError);

    const after = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
    )[0]!;
    expect(after.status).toBe("AMBIGUOUS");
    const afterLive = JSON.parse(after.resultJson || "{}") as {
      sendRequestedAt?: string;
      agentId?: string;
    };
    expect(afterLive.sendRequestedAt).toBeTruthy();
    expect(afterLive.agentId).toBe("agent-sim-1");
  });

  it("P0: claim stamps sendRequestedAt before SDK — crash window covered", async () => {
    const s = await seed();
    const { pilotId, projectId } = s;
    const c = await readyContract(s, "c-pre-send");
    const prep = await prepareCursorExecution({
      pilotId,
      projectId,
      contractId: c.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId,
      projectId,
      attemptId: prep.attemptId,
      statement: "mandate",
      inspectedFingerprint: c.fingerprint,
      confirmed: true,
    });
    const claimed = await claimCursorAttempt(prep.attemptId, "AUTHORIZED", {
      stampSendIntent: true,
    });
    expect(claimed?.sendRequestedAt).toBeTruthy();
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
    )[0]!;
    expect(row.status).toBe("DISPATCHED");
    expect(JSON.parse(row.resultJson || "{}").sendRequestedAt).toBeTruthy();
    // Simulate crash before SDK: force AMBIGUOUS with expired claim, keep sendRequestedAt.
    const live = JSON.parse(row.resultJson || "{}") as Record<string, unknown>;
    await db
      .update(effectAttempts)
      .set({
        status: "AMBIGUOUS",
        resultJson: JSON.stringify({
          ...live,
          claim: {
            ...(live.claim as object),
            leaseExpiresAt: new Date(Date.now() - 60_000).toISOString(),
            releasedAt: null,
          },
        }),
        updatedAt: new Date(),
      })
      .where(eq(effectAttempts.id, prep.attemptId));
    expect(await claimCursorAttempt(prep.attemptId, "AMBIGUOUS")).toBeNull();
  });

  it("does not reclaim an ambiguous attempt that only carries the authentication text", async () => {
    const s = await seed();
    const c = await readyContract(s, "c-text-only");
    const prep = await prepareCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      contractId: c.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      attemptId: prep.attemptId,
      statement: "mandate",
      inspectedFingerprint: c.fingerprint,
      confirmed: true,
    });
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
    )[0]!;
    const live = JSON.parse(row.resultJson || "{}") as Record<string, unknown>;
    await db
      .update(effectAttempts)
      .set({
        status: "AMBIGUOUS",
        resultJson: JSON.stringify({
          ...live,
          sendRequestedAt: new Date().toISOString(),
          limits: ["DISPATCH_SEND_FAILED", "Invalid User API Key"],
          terminalStatus: "unknown",
        }),
        updatedAt: new Date(),
      })
      .where(eq(effectAttempts.id, prep.attemptId));
    expect(await claimPreEffectResume(prep.attemptId)).toBeNull();
    const reconciled = await reconcileCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      attemptId: prep.attemptId,
    });
    expect(reconciled.live.preEffectRefusal ?? null).toBeNull();
    expect(reconciled.status).toBe("AMBIGUOUS");
  });

  it("resumes one qualified pre-effect attempt and refuses the concurrent claim", async () => {
    const s = await seed();
    const c = await readyContract(s, "c-pre-effect-resume");
    const prep = await prepareCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      contractId: c.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      attemptId: prep.attemptId,
      statement: "mandate",
      inspectedFingerprint: c.fingerprint,
      confirmed: true,
    });
    const before = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
    )[0]!;
    const contract = (
      await db.select().from(technicalContracts).where(eq(technicalContracts.id, c.contractId)).limit(1)
    )[0]!;
    const plan = JSON.parse(before.planJson) as {
      effectProviderMode: string;
      workspaceCwd: string;
      qualificationRef?: string | null;
    };
    const fingerprint = transmissionFingerprint(
      projectCursorTransmission({
        contractMarkdown: projectIntegralContract({
          contractId: contract.id,
          contractKey: contract.contractKey,
          version: contract.version,
          fingerprint: contract.fingerprint,
          status: contract.status,
          interventionId: contract.interventionId,
          correctsContractId: contract.correctsContractId,
          originAttemptId: contract.originAttemptId,
          body: technicalContractFromRow(contract).body,
        }),
        attemptId: prep.attemptId,
        pilotId: s.pilotId,
        projectId: s.projectId,
        mode: plan.effectProviderMode,
        workspaceCwd: plan.workspaceCwd,
        decisionId: before.decisionId,
        qualificationRef: plan.qualificationRef ?? null,
      }),
    );
    const originalSend = "2026-11-30T16:57:02.255Z";
    await db
      .update(effectAttempts)
      .set({
        status: "AMBIGUOUS",
        resultJson: JSON.stringify({
          sendRequestedAt: originalSend,
          providerInvokedAt: "2026-11-30T16:57:03.541Z",
          transmissionFingerprint: fingerprint,
          terminalStatus: "error",
          limits: ["DISPATCH_SEND_FAILED", "Invalid User API Key"],
          preEffectRefusal: {
            phase: "before_agent",
            code: "AUTHENTICATION_REJECTED",
            source: "SDK_PHASE",
            effectEstablished: false,
            resumeOpen: true,
            qualifiedAt: "2026-11-30T17:00:00.000Z",
            evidence: ["SDK_PHASE"],
            resumeConsumedAt: null,
          },
          observations: [
            {
              key: "historical-failure",
              kind: "failure",
              source: "STUDIO",
              observedAt: "2026-11-30T16:57:04.277Z",
              summary: "Premier refus conservé",
              mode: "STUDIO",
            },
          ],
        }),
        updatedAt: new Date(),
      })
      .where(eq(effectAttempts.id, prep.attemptId));

    const [first, second] = await Promise.all([
      claimPreEffectResume(prep.attemptId),
      claimPreEffectResume(prep.attemptId),
    ]);
    const winners = [first, second].filter(Boolean);
    expect(winners).toHaveLength(1);
    expect(winners[0]?.sendRequestedAt).toBe(originalSend);

    const claimed = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
    )[0]!;
    expect(claimed.status).toBe("DISPATCHED");
    expect(claimed.decisionId).toBe(before.decisionId);
    const claimedLive = JSON.parse(claimed.resultJson) as {
      sendRequestedAt: string;
      providerInvokedAt: string;
      preEffectRefusal: { resumeOpen: boolean };
      observations: Array<{ key: string }>;
    };
    expect(claimedLive.sendRequestedAt).toBe(originalSend);
    expect(claimedLive.providerInvokedAt).toBe("2026-11-30T16:57:03.541Z");
    expect(claimedLive.preEffectRefusal.resumeOpen).toBe(false);
    expect(claimedLive.observations.some((item) => item.key === "historical-failure")).toBe(true);
  });

  it("dispatches a qualified resume once and keeps the original decision", async () => {
    const s = await seed();
    const c = await readyContract(s, "c-resume-dispatch");
    const prep = await prepareCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      contractId: c.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    const authorized = await authorizeCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      attemptId: prep.attemptId,
      statement: "mandate",
      inspectedFingerprint: c.fingerprint,
      confirmed: true,
    });
    const before = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
    )[0]!;
    const contract = (
      await db.select().from(technicalContracts).where(eq(technicalContracts.id, c.contractId)).limit(1)
    )[0]!;
    const plan = JSON.parse(before.planJson) as {
      effectProviderMode: string;
      workspaceCwd: string;
      qualificationRef?: string | null;
    };
    const fingerprint = transmissionFingerprint(
      projectCursorTransmission({
        contractMarkdown: projectIntegralContract({
          contractId: contract.id,
          contractKey: contract.contractKey,
          version: contract.version,
          fingerprint: contract.fingerprint,
          status: contract.status,
          interventionId: contract.interventionId,
          correctsContractId: contract.correctsContractId,
          originAttemptId: contract.originAttemptId,
          body: technicalContractFromRow(contract).body,
        }),
        attemptId: prep.attemptId,
        pilotId: s.pilotId,
        projectId: s.projectId,
        mode: plan.effectProviderMode,
        workspaceCwd: plan.workspaceCwd,
        decisionId: before.decisionId,
        qualificationRef: plan.qualificationRef ?? null,
      }),
    );
    await db
      .update(effectAttempts)
      .set({
        status: "AMBIGUOUS",
        resultJson: JSON.stringify({
          sendRequestedAt: "2026-11-30T16:57:02.255Z",
          providerInvokedAt: "2026-11-30T16:57:03.541Z",
          transmissionFingerprint: fingerprint,
          terminalStatus: "error",
          preEffectRefusal: {
            phase: "before_agent",
            code: "CONFIGURATION_INVALID",
            source: "SDK_PHASE",
            effectEstablished: false,
            resumeOpen: true,
            qualifiedAt: "2026-11-30T17:00:00.000Z",
            evidence: ["SDK_PHASE"],
            resumeConsumedAt: null,
          },
        }),
        updatedAt: new Date(),
      })
      .where(eq(effectAttempts.id, prep.attemptId));
    const resumed = await dispatchCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      attemptId: prep.attemptId,
    });
    expect(resumed.status).toBe("COMPLETED");
    expect(readScriptedDispatchCount()).toBe(1);
    const after = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
    )[0]!;
    expect(after.decisionId).toBe(authorized.decisionId);
    expect(JSON.parse(after.resultJson).sendRequestedAt).toBe("2026-11-30T16:57:02.255Z");
    const again = await dispatchCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      attemptId: prep.attemptId,
    });
    expect(again.status).toBe("COMPLETED");
    expect("idempotent" in again && again.idempotent).toBe(true);
  });

  it("records a historical correlation only when the empty store is observed", async () => {
    const s = await seed();
    const c = await readyContract(s, "c-historical");
    const prep = await prepareCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      contractId: c.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      attemptId: prep.attemptId,
      statement: "mandate",
      inspectedFingerprint: c.fingerprint,
      confirmed: true,
    });
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
    )[0]!;
    const live = JSON.parse(row.resultJson || "{}") as Record<string, unknown>;
    await db
      .update(effectAttempts)
      .set({
        status: "AMBIGUOUS",
        resultJson: JSON.stringify({
          ...live,
          sendRequestedAt: "2026-11-30T16:57:02.255Z",
          providerInvokedAt: "2026-11-30T16:57:03.541Z",
          terminalStatus: "unknown",
          limits: ["DISPATCH_SEND_FAILED", "Invalid User API Key"],
          observations: [
            {
              key: "old-substitute",
              kind: "transmission",
              source: "STUDIO",
              observedAt: "2026-11-30T16:57:03.527Z",
              summary: "Le contrat intégral est persisté avant l'appel.",
              mode: "SUBSTITUTE",
            },
          ],
        }),
        updatedAt: new Date(),
      })
      .where(eq(effectAttempts.id, prep.attemptId));
    __setLocalSdkStoreReaderForTests(async () => ({ exists: true, agents: 0, runs: 0, events: 0 }));
    const reconciled = await reconcileCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      attemptId: prep.attemptId,
    });
    expect(reconciled.status).toBe("AMBIGUOUS");
    expect(reconciled.live.preEffectRefusal?.source).toBe("HISTORICAL_STORE_CORRELATION");
    expect(reconciled.live.preEffectRefusal?.resumeOpen).toBe(true);
    expect(reconciled.live.sendRequestedAt).toBe("2026-11-30T16:57:02.255Z");
    expect(reconciled.live.observations?.some((item) => item.mode === "SUBSTITUTE")).toBe(true);
    expect(reconciled.live.agentId ?? null).toBeNull();
    expect(readScriptedDispatchCount()).toBe(0);
  });

  async function authorizedAttempt(key: string) {
    const s = await seed();
    const c = await readyContract(s, key);
    const prep = await prepareCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      contractId: c.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    const authorized = await authorizeCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      attemptId: prep.attemptId,
      statement: "mandate",
      inspectedFingerprint: c.fingerprint,
      confirmed: true,
    });
    return { s, c, prep, authorized };
  }

  it("engages one scripted provider call for an authorized dispatch", async () => {
    const { s, prep } = await authorizedAttempt("c-one-call");
    const result = await dispatchCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      attemptId: prep.attemptId,
    });
    expect(result.status).toBe("COMPLETED");
    expect(readScriptedDispatchCount()).toBe(1);
    expect(readScriptedAdapterInvocations()).toBe(1);
  });

  it("keeps a single provider call when two dispatches compete", async () => {
    const { s, prep } = await authorizedAttempt("c-two-claims");
    const [first, second] = await Promise.allSettled([
      dispatchCursorExecution({ pilotId: s.pilotId, projectId: s.projectId, attemptId: prep.attemptId }),
      dispatchCursorExecution({ pilotId: s.pilotId, projectId: s.projectId, attemptId: prep.attemptId }),
    ]);
    const fulfilled = [first, second].filter((item) => item.status === "fulfilled");
    expect(fulfilled.length).toBeGreaterThan(0);
    expect(readScriptedDispatchCount()).toBe(1);
    expect(readScriptedAdapterInvocations()).toBe(1);
  });

  it("does not call the provider when the decision is revoked in the engagement window", async () => {
    const { s, prep, authorized } = await authorizedAttempt("c-revoke-window");
    continuityTestHooks.beforeProviderCall = async () => {
      await db.transaction(async (tx) => {
        await markDecisionState(tx, authorized.decisionId, "REVOKED");
      });
    };
    const result = await dispatchCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      attemptId: prep.attemptId,
    });
    expect(readScriptedAdapterInvocations()).toBe(0);
    expect(result.limits?.join(" ")).toContain("AUTHORITY_REFUSED_BEFORE_PROVIDER");
    const stored = (await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1))[0]!;
    expect(stored.status).toBe("REQUIRES_REQUALIFICATION");
    expect(stored.decisionId).toBe(authorized.decisionId);
    expect(JSON.parse(stored.resultJson).claim.releasedAt).toBeTruthy();
    expect(JSON.parse(stored.resultJson).providerInvokedAt ?? null).toBeNull();
  });

  it("does not call the provider when a restriction commits in the engagement window", async () => {
    const { s, prep, authorized } = await authorizedAttempt("c-restriction-window");
    continuityTestHooks.beforeProviderCall = async () => {
      await db.transaction(async (tx) => {
        await insertRestriction(tx, {
          projectId: s.projectId,
          targetKind: "CURSOR",
          targetRef: "*",
          originDecisionId: authorized.decisionId,
        });
      });
    };
    const result = await dispatchCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      attemptId: prep.attemptId,
    });
    expect(readScriptedAdapterInvocations()).toBe(0);
    expect(result.limits?.join(" ")).toContain("AUTHORITY_REFUSED_BEFORE_PROVIDER");
  });

  it("does not call the provider when the contract is no longer ready", async () => {
    const { s, c, prep } = await authorizedAttempt("c-contract-window");
    continuityTestHooks.beforeProviderCall = async () => {
      await db.update(technicalContracts).set({ status: "DRAFT" }).where(eq(technicalContracts.id, c.contractId));
    };
    const result = await dispatchCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      attemptId: prep.attemptId,
    });
    expect(readScriptedAdapterInvocations()).toBe(0);
    expect(result.limits?.join(" ")).toContain("AUTHORITY_REFUSED_BEFORE_PROVIDER");
  });

  it("does not call the provider when the claim expires, is released, or changes generation", async () => {
    for (const mutation of ["expired", "released", "generation"] as const) {
      __resetScriptedCursorRunsForTests();
      const { s, prep } = await authorizedAttempt(`c-claim-${mutation}`);
      continuityTestHooks.beforeProviderCall = async () => {
        const row = (await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1))[0]!;
        const live = JSON.parse(row.resultJson || "{}") as { claim?: { leaseExpiresAt?: string; releasedAt?: string | null; generation?: number } };
        if (!live.claim) throw new Error("claim missing");
        if (mutation === "expired") live.claim.leaseExpiresAt = new Date(Date.now() - 1000).toISOString();
        if (mutation === "released") live.claim.releasedAt = new Date().toISOString();
        if (mutation === "generation") live.claim.generation = (live.claim.generation ?? 0) + 1;
        await db.update(effectAttempts).set({ resultJson: JSON.stringify(live), updatedAt: new Date() }).where(eq(effectAttempts.id, prep.attemptId));
      };
      await dispatchCursorExecution({
        pilotId: s.pilotId,
        projectId: s.projectId,
        attemptId: prep.attemptId,
      });
      expect(readScriptedAdapterInvocations()).toBe(0);
      continuityTestHooks.beforeProviderCall = null;
    }
  });

  it("does not send again when an acknowledgement was already possible", async () => {
    const { s, prep } = await authorizedAttempt("c-lost-ack");
    const row = (await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1))[0]!;
    const live = JSON.parse(row.resultJson || "{}") as Record<string, unknown>;
    await db.update(effectAttempts).set({
      resultJson: JSON.stringify({ ...live, ackReceivedAt: "2026-11-30T16:57:03.541Z", providerInvokedAt: "2026-11-30T16:57:03.541Z" }),
      updatedAt: new Date(),
    }).where(eq(effectAttempts.id, prep.attemptId));
    await dispatchCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      attemptId: prep.attemptId,
    });
    expect(readScriptedAdapterInvocations()).toBe(0);
  });

  async function attachRepository(s: { pilotId: string; projectId: string }, permissions = { contents: "write" }) {
    const { integrationAuthorizations, authorizedRepositories, projectGitLinks } = await import("@/db/schema");
    const authorizationId = newId("iauth");
    const repositoryId = newId("arepo");
    const now = new Date();
    await db.insert(integrationAuthorizations).values({
      id: authorizationId,
      pilotId: s.pilotId,
      provider: "github",
      status: "CONNECTED",
      metadataJson: "{}",
      createdAt: now,
      updatedAt: now,
    });
    await db.insert(authorizedRepositories).values({
      id: repositoryId,
      pilotId: s.pilotId,
      authorizationId,
      owner: "local-bare",
      name: "scripted-restitution",
      fullName: "local-bare/scripted-restitution",
      status: "ACTIVE",
      permissionsJson: JSON.stringify(permissions),
      syncedAt: now,
      createdAt: now,
    });
    await db.insert(projectGitLinks).values({
      id: newId("pgl"),
      projectId: s.projectId,
      pilotId: s.pilotId,
      repositoryId,
      status: "ATTACHED",
      attachedAt: now,
      createdAt: now,
    });
    return { authorizationId, repositoryId };
  }

  it("does not call the provider when the repository is detached, disconnected, or loses write", async () => {
    const previous = process.env.STUDIO_GITHUB_PROVIDER;
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    try {
      for (const mutation of ["detach", "disconnect", "rights"] as const) {
        __resetScriptedCursorRunsForTests();
        const s = await seed();
        const attached = await attachRepository(s);
        const body = sampleBody();
        body.gitScope = {
          ...(body.gitScope ?? { required: true }),
          repositoryId: attached.repositoryId,
          repositoryFullName: "local-bare/scripted-restitution",
          gitEffect: "mutate",
        };
        const c = await readyContract(s, `c-git-${mutation}`, body);
        const prep = await prepareCursorExecution({
          pilotId: s.pilotId,
          projectId: s.projectId,
          contractId: c.contractId,
          correlationKey: newId("corr"),
          workspaceKey: "default",
        });
        await authorizeCursorExecution({
          pilotId: s.pilotId,
          projectId: s.projectId,
          attemptId: prep.attemptId,
          statement: "mandate",
          inspectedFingerprint: c.fingerprint,
          confirmed: true,
        });
        continuityTestHooks.beforeProviderCall = async () => {
          if (mutation === "detach") {
            const { projectGitLinks } = await import("@/db/schema");
            const { eq } = await import("drizzle-orm");
            await db.update(projectGitLinks).set({ status: "DETACHED", detachedAt: new Date() }).where(eq(projectGitLinks.repositoryId, attached.repositoryId));
          }
          if (mutation === "disconnect") {
            const { disconnectIntegration } = await import("@/domains/integrations/authorization-service");
            await disconnectIntegration(s.pilotId);
          }
          if (mutation === "rights") {
            const { authorizedRepositories } = await import("@/db/schema");
            const { eq } = await import("drizzle-orm");
            await db.update(authorizedRepositories).set({ permissionsJson: JSON.stringify({ contents: "none" }) }).where(eq(authorizedRepositories.id, attached.repositoryId));
          }
        };
        const result = await dispatchCursorExecution({
          pilotId: s.pilotId,
          projectId: s.projectId,
          attemptId: prep.attemptId,
        });
        expect(readScriptedAdapterInvocations()).toBe(0);
        expect(result.limits?.join(" ")).toContain("AUTHORITY_REFUSED_BEFORE_PROVIDER");
        continuityTestHooks.beforeProviderCall = null;
      }
    } finally {
      if (previous === undefined) delete process.env.STUDIO_GITHUB_PROVIDER;
      else process.env.STUDIO_GITHUB_PROVIDER = previous;
    }
  });

  it("does not call the provider when the cognitive revision or a D4 dependency changes", async () => {
    const { s, prep } = await authorizedAttempt("c-cognitive-revision");
    const { cognitiveWorks } = await import("@/db/schema");
    continuityTestHooks.beforeProviderCall = async () => {
      await db.update(cognitiveWorks).set({ revision: 99 }).where(eq(cognitiveWorks.id, s.cognitiveWorkId));
    };
    const revised = await dispatchCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      attemptId: prep.attemptId,
    });
    expect(readScriptedAdapterInvocations()).toBe(0);
    expect(revised.limits?.join(" ")).toContain("AUTHORITY_REFUSED_BEFORE_PROVIDER");

    __resetScriptedCursorRunsForTests();
    continuityTestHooks.beforeProviderCall = null;
    const second = await authorizedAttempt("c-d4-revision");
    const { documents, documentRevisions } = await import("@/db/schema");
    const documentId = newId("doc");
    const oldRevision = newId("drev");
    const newRevision = newId("drev");
    await db.insert(documents).values({
      id: documentId,
      preparationId: second.s.preparationId,
      projectId: second.s.projectId,
      ownerPilotId: second.s.pilotId,
      title: "Pièce",
    });
    await db.insert(documentRevisions).values([
      { id: oldRevision, documentId, revisionNumber: 1, contentMarkdown: "v1", status: "AVAILABLE", provenanceJson: "{}" },
      { id: newRevision, documentId, revisionNumber: 2, contentMarkdown: "v2", status: "AVAILABLE", provenanceJson: "{}" },
    ]);
    const work = (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, second.s.cognitiveWorkId)).limit(1))[0]!;
    const state = JSON.parse(work.stateJson || "{}") as { sources?: unknown[] };
    state.sources = [...(state.sources ?? []), { kind: "D4", ref: `${documentId}@${oldRevision}`, versionOrSha: oldRevision, coverage: "CONSULTED" }];
    continuityTestHooks.beforeProviderCall = async () => {
      await db.update(cognitiveWorks).set({ stateJson: JSON.stringify(state) }).where(eq(cognitiveWorks.id, second.s.cognitiveWorkId));
    };
    const obsolete = await dispatchCursorExecution({
      pilotId: second.s.pilotId,
      projectId: second.s.projectId,
      attemptId: second.prep.attemptId,
    });
    expect(readScriptedAdapterInvocations()).toBe(0);
    expect(obsolete.limits?.join(" ")).toContain("AUTHORITY_REFUSED_BEFORE_PROVIDER");
  });

  async function applicableD4(key: string) {
    const s = await seed();
    const { savePreparationDocument } = await import("@/domains/document/service");
    const created = await savePreparationDocument(
      s.pilotId,
      s.preparationId,
      "Pièce déterminante",
      "version une",
      undefined,
      { correlationKey: newId("corr") },
    );
    expect(created.status).toBe("AVAILABLE");
    if (created.status !== "AVAILABLE") throw new Error("D4 V1 unavailable");
    const { cognitiveWorks } = await import("@/db/schema");
    const work = (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, s.cognitiveWorkId)).limit(1))[0]!;
    const state = JSON.parse(work.stateJson || "{}") as { sources?: unknown[] };
    state.sources = [
      ...(state.sources ?? []),
      { kind: "D4", ref: `${created.documentId}@${created.revisionId}`, versionOrSha: created.revisionId, coverage: "CONSULTED" },
    ];
    await db.update(cognitiveWorks).set({ stateJson: JSON.stringify(state) }).where(eq(cognitiveWorks.id, s.cognitiveWorkId));
    const c = await readyContract(s, key);
    const prep = await prepareCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      contractId: c.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    const authorized = await authorizeCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      attemptId: prep.attemptId,
      statement: "mandate",
      inspectedFingerprint: c.fingerprint,
      confirmed: true,
    });
    return { s, prep, authorized, documentId: created.documentId, revisionId: created.revisionId };
  }

  async function documentWriteIsWaiting(): Promise<boolean> {
    const { sql } = await import("drizzle-orm");
    for (let attempt = 0; attempt < 50; attempt += 1) {
      const found = await db.execute(sql`
        select pid
        from pg_stat_activity
        where wait_event_type = 'Lock'
          and query ilike '%from documents%'
          and pid <> pg_backend_pid()
      `);
      const rows = Array.isArray(found) ? found : (found as { rows?: unknown[] }).rows ?? [];
      if (rows.length > 0) return true;
      await new Promise((resolve) => setTimeout(resolve, 20));
    }
    return false;
  }

  it("refuses when the real document owner publishes a newer revision before engagement", async () => {
    const linked = await applicableD4("c-d4-before");
    const { reviseDocument } = await import("@/domains/document/service");
    continuityTestHooks.beforeProviderCall = async () => {
      const next = await reviseDocument(linked.s.pilotId, linked.s.preparationId, {
        documentId: linked.documentId,
        baseRevisionId: linked.revisionId,
        contentMarkdown: "version deux",
        correlationKey: newId("corr"),
      });
      expect(next.status).toBe("AVAILABLE");
    };
    const result = await dispatchCursorExecution({
      pilotId: linked.s.pilotId,
      projectId: linked.s.projectId,
      attemptId: linked.prep.attemptId,
    });
    expect(readScriptedAdapterInvocations()).toBe(0);
    expect(readScriptedDispatchCount()).toBe(0);
    expect(readScriptedIdempotentReplayCount()).toBe(0);
    expect(result.limits?.join(" ")).toContain("AUTHORITY_REFUSED_BEFORE_PROVIDER");
    const stored = (await db.select().from(effectAttempts).where(eq(effectAttempts.id, linked.prep.attemptId)).limit(1))[0]!;
    expect(stored.status).toBe("REQUIRES_REQUALIFICATION");
    expect(stored.decisionId).toBe(linked.authorized.decisionId);
    expect(JSON.parse(stored.resultJson).claim.releasedAt).toBeTruthy();
    const { documentRevisions } = await import("@/db/schema");
    const revisions = await db.select().from(documentRevisions).where(eq(documentRevisions.documentId, linked.documentId));
    expect(revisions.map((row) => row.revisionNumber).sort()).toEqual([1, 2]);
    expect(revisions.every((row) => row.status === "AVAILABLE")).toBe(true);
  });

  it("keeps the engagement when the real document owner waits on the same row", async () => {
    const linked = await applicableD4("c-d4-during");
    const { reviseDocument } = await import("@/domains/document/service");
    let waiting = false;
    let revisionWrite: Promise<{ status: string; revisionNumber?: number }> = Promise.resolve({ status: "PENDING" });
    continuityTestHooks.afterAuthorityHeld = async () => {
      revisionWrite = reviseDocument(linked.s.pilotId, linked.s.preparationId, {
        documentId: linked.documentId,
        baseRevisionId: linked.revisionId,
        contentMarkdown: "version deux après engagement",
        correlationKey: newId("corr"),
      }) as Promise<{ status: string; revisionNumber?: number }>;
      waiting = await documentWriteIsWaiting();
    };
    await dispatchCursorExecution({
      pilotId: linked.s.pilotId,
      projectId: linked.s.projectId,
      attemptId: linked.prep.attemptId,
    });
    const saved = await revisionWrite;
    expect(waiting).toBe(true);
    expect(saved.status).toBe("AVAILABLE");
    expect(saved.revisionNumber).toBe(2);
    expect(readScriptedAdapterInvocations()).toBe(1);
    expect(readScriptedDispatchCount()).toBe(1);
    expect(readScriptedIdempotentReplayCount()).toBe(0);
  });

  it("keeps the locked decision when the cognitive revision changes during the check", async () => {
    const { s, prep } = await authorizedAttempt("c-revision-during-lock");
    const { cognitiveWorks } = await import("@/db/schema");
    let pending: Promise<unknown> = Promise.resolve();
    continuityTestHooks.duringEngagementLock = async () => {
      pending = db.update(cognitiveWorks).set({ revision: 99 }).where(eq(cognitiveWorks.id, s.cognitiveWorkId));
      await new Promise((resolve) => setTimeout(resolve, 50));
    };
    await dispatchCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      attemptId: prep.attemptId,
    });
    await pending;
    expect(readScriptedAdapterInvocations()).toBe(1);
    expect(readScriptedDispatchCount()).toBe(1);
    const work = (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, s.cognitiveWorkId)).limit(1))[0]!;
    expect(work.revision).toBe(99);
  });

  it("refuses when the lease clock passes during the engagement checks", async () => {
    const { s, prep } = await authorizedAttempt("c-lease-clock");
    continuityTestHooks.engagementClock = () => Date.now() + 120_000;
    const result = await dispatchCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      attemptId: prep.attemptId,
    });
    expect(readScriptedAdapterInvocations()).toBe(0);
    expect(result.limits?.join(" ")).toContain("CLAIM_LEASE_EXPIRED_BEFORE_PROVIDER");
    const stored = (await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1))[0]!;
    expect(JSON.parse(stored.resultJson).claim.releasedAt).toBeTruthy();
  });

  it("still performs the decided call when authority changes after the engagement stamp", async () => {
    const { s, prep, authorized } = await authorizedAttempt("c-after-stamp");
    continuityTestHooks.afterProviderEngagement = async () => {
      await db.transaction(async (tx) => {
        await markDecisionState(tx, authorized.decisionId, "REVOKED");
      });
    };
    await dispatchCursorExecution({
      pilotId: s.pilotId,
      projectId: s.projectId,
      attemptId: prep.attemptId,
    });
    expect(readScriptedAdapterInvocations()).toBe(1);
    expect(readScriptedDispatchCount()).toBe(1);
  });
});
