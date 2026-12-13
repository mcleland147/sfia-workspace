/**
 * Progressive LIVE observation. The provider read is probed.
 * Buffer, supervisor, persistence and the consultation projection stay real.
 */
import { afterEach, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts } from "@/db/schema";
import { getCursorAttempt, reconcileCursorExecution, __failNextBufferedPublishForTests } from "@/domains/execution/cursor-attempt-service";
import {
  __resetLiveActivityBuffersForTests,
  __setCursorProviderReadProbeForTests,
  holdLiveActivity,
  peekLiveActivities,
} from "@/domains/execution/cursor-sdk-adapter";
import {
  __tickCursorLiveSupervisorForTests,
  ensureCursorLiveSupervisor,
  stopCursorLiveSupervisor,
} from "@/domains/execution/cursor-live-supervisor";
import { mapInteractionUpdate } from "@/domains/execution/realization-activity";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
import { newId } from "@/lib/ids";

const g = globalThis as { __sfiaCursorLiveSupervisorResumeOnce?: boolean };

function tool(callId: string) {
  const mapped = mapInteractionUpdate({
    type: "tool-call-completed",
    callId,
    toolCall: { type: "read", args: { path: "src/a.ts" }, result: { status: "success" } },
  });
  if (!mapped) throw new Error("mapping failed");
  return mapped;
}

describe("live supervision publishes before the provider read", () => {
  const previousMode = process.env.SFIA_CURSOR_EFFECT_MODE;

  afterEach(() => {
    __setCursorProviderReadProbeForTests(null);
    __resetLiveActivityBuffersForTests();
    __failNextBufferedPublishForTests(false);
    if (previousMode === undefined) delete process.env.SFIA_CURSOR_EFFECT_MODE;
    else process.env.SFIA_CURSOR_EFFECT_MODE = previousMode;
    delete g.__sfiaCursorLiveSupervisorResumeOnce;
  });

  it("persists tool activity before a slow getRun and a slow conversation, without a second read", async () => {
    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
    g.__sfiaCursorLiveSupervisorResumeOnce = true;
    const seeded = await seedPilotProjectWithCognitiveFiliation("supervision");
    const attemptId = newId("efx");
    const runId = `run-${attemptId}`;
    let getCalls = 0;
    let conversationCalls = 0;
    let releaseGet: () => void = () => undefined;
    let releaseConversation: () => void = () => undefined;
    const getGate = new Promise<void>((resolve) => {
      releaseGet = resolve;
    });
    const conversationGate = new Promise<void>((resolve) => {
      releaseConversation = resolve;
    });
    __setCursorProviderReadProbeForTests(async () => {
      getCalls += 1;
      const call = getCalls;
      if (call === 1) {
        await getGate;
        return {
          status: "running",
          conversation: async () => {
            conversationCalls += 1;
            await conversationGate;
            return [
              {
                type: "agentConversationTurn",
                turn: { steps: [{ type: "toolCall", message: { type: "read" } }] },
              },
            ];
          },
        };
      }
      return {
        status: "finished",
        durationMs: 1200,
        conversation: async () => {
          conversationCalls += 1;
          return [];
        },
      };
    });
    await db.insert(effectAttempts).values({
      id: attemptId,
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      kind: "CURSOR_EXECUTION",
      status: "DISPATCHED",
      correlationKey: newId("corr"),
      fingerprint: "fp-supervision",
      planJson: JSON.stringify({
        kind: "CURSOR_EXECUTION",
        contractId: "tctr_supervision",
        contractKey: "rctr_supervision",
        contractVersion: 1,
        contractFingerprint: "fp",
        instructionFingerprint: "ifp",
        workspaceCwd: "/tmp",
        effectProviderMode: "LIVE",
        mcpRequired: [],
      }),
      resultJson: JSON.stringify({ runId, agentId: "agent-supervision" }),
    });
    holdLiveActivity(runId, tool("c1"));
    holdLiveActivity("run-other", tool("other"));
    ensureCursorLiveSupervisor({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId,
    });
    await waitFor(async () => {
      const row = await getCursorAttempt({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId,
      });
      return row.live.observations?.some((item) => item.key === "sdk:c1:completed") === true;
    });
    const first = await getCursorAttempt({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId,
    });
    const firstRow = first.live.observations?.find((item) => item.key === "sdk:c1:completed");
    expect(first.status).toBe("DISPATCHED");
    expect(firstRow?.summary).toBe("Consultation des sources");
    expect(first.live.terminalStatus ?? null).toBeNull();
    expect(getCalls).toBe(1);
    expect(conversationCalls).toBe(0);
    expect(peekLiveActivities("run-other")).toHaveLength(1);
    const receivedAt = firstRow?.observedAt;

    holdLiveActivity(runId, tool("c2"));
    await __tickCursorLiveSupervisorForTests(attemptId);
    const second = await getCursorAttempt({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId,
    });
    expect(second.live.observations?.some((item) => item.key === "sdk:c2:completed")).toBe(true);
    expect(second.live.observations?.find((item) => item.key === "sdk:c1:completed")?.observedAt).toBe(receivedAt);
    expect(getCalls).toBe(1);

    releaseGet();
    await waitFor(() => conversationCalls === 1);
    holdLiveActivity(runId, tool("c3"));
    await __tickCursorLiveSupervisorForTests(attemptId);
    const duringConversation = await getCursorAttempt({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId,
    });
    expect(duringConversation.live.observations?.some((item) => item.key === "sdk:c3:completed")).toBe(true);
    expect(getCalls).toBe(1);
    releaseConversation();
    await waitFor(async () => {
      const row = await getCursorAttempt({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId,
      });
      return typeof row.live.supervisionTrace?.lastGetRunDurationMs === "number";
    });
    const afterCatchUp = await getCursorAttempt({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId,
    });
    expect(afterCatchUp.live.observations?.some((item) => item.key.startsWith("sdk:replay:"))).toBe(false);
    expect(afterCatchUp.live.observations?.find((item) => item.key === "sdk:c1:completed")?.observedAt).toBe(receivedAt);
    expect(afterCatchUp.status).toBe("DISPATCHED");

    stopCursorLiveSupervisor(attemptId, "TEST");
    await reconcileCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId,
    });
    const finished = await getCursorAttempt({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId,
    });
    expect(finished.status).toBe("COMPLETED");
    expect(finished.live.observations?.find((item) => item.key === "sdk:c1:completed")?.observedAt).toBe(receivedAt);
    expect(finished.live.supervisionTrace?.lastConversationDurationMs).toEqual(expect.any(Number));
    expect(getCalls).toBe(2);
    stopCursorLiveSupervisor(attemptId, "TEST");
    await db.delete(effectAttempts).where(eq(effectAttempts.id, attemptId));
  });

  it("keeps a buffered event when publication fails, then publishes it once", async () => {
    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
    g.__sfiaCursorLiveSupervisorResumeOnce = true;
    const seeded = await seedPilotProjectWithCognitiveFiliation("supervision-retry");
    const attemptId = newId("efx");
    const runId = `run-${attemptId}`;
    __setCursorProviderReadProbeForTests(async () => ({ status: "running" }));
    await db.insert(effectAttempts).values({
      id: attemptId,
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      kind: "CURSOR_EXECUTION",
      status: "DISPATCHED",
      correlationKey: newId("corr"),
      fingerprint: "fp-retry",
      planJson: JSON.stringify({
        kind: "CURSOR_EXECUTION",
        contractId: "tctr_retry",
        contractKey: "rctr_retry",
        contractVersion: 1,
        contractFingerprint: "fp",
        instructionFingerprint: "ifp",
        workspaceCwd: "/tmp",
        effectProviderMode: "LIVE",
        mcpRequired: [],
      }),
      resultJson: JSON.stringify({ runId, agentId: "agent-retry" }),
    });
    holdLiveActivity(runId, tool("retry"));
    __failNextBufferedPublishForTests(true);
    await expect(
      reconcileCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId,
      }),
    ).rejects.toThrow(/BUFFERED_PUBLISH_FAILED/);
    expect(peekLiveActivities(runId).map((item) => item.activity.key)).toEqual(["sdk:retry:completed"]);
    await reconcileCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId,
    });
    expect(peekLiveActivities(runId)).toHaveLength(0);
    const seen = await getCursorAttempt({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId,
    });
    expect(seen.live.observations?.some((item) => item.key === "sdk:retry:completed")).toBe(true);
    expect(seen.status).toBe("DISPATCHED");
    stopCursorLiveSupervisor(attemptId, "TEST");
    await db.delete(effectAttempts).where(eq(effectAttempts.id, attemptId));
  });
});

async function waitFor(ready: () => boolean | Promise<boolean>) {
  const deadline = Date.now() + 4_000;
  while (Date.now() < deadline) {
    if (await ready()) return;
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
  throw new Error("condition not met");
}
