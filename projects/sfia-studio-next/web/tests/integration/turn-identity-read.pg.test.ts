/**
 * Live follower identity is a scoped read.
 * Durable recovery keeps effects and restitution. The provider boundary is simulated.
 */
import { beforeAll, describe, expect, it, vi } from "vitest";
import { config } from "dotenv";

config({ path: ".env.local" });
process.env.STUDIO_LANE = "DEV";
process.env.STUDIO_E2E = "1";
process.env.STUDIO_FORCE_NORA_FIXTURE = "1";
process.env.STUDIO_GITHUB_PROVIDER = "scripted";
delete process.env.OPENAI_API_KEY;

vi.mock("@/domains/identity/session", () => ({
  requireStudioSession: vi.fn(),
}));

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { conversationTurnCommands, pilots } from "@/db/schema";
import { GET as getTurnByKey } from "@/app/api/preparations/[preparationId]/turns/by-key/[clientTurnKey]/route";
import { requireStudioSession } from "@/domains/identity/session";
import {
  listMessagesForCognitiveContext,
  lookupDurableTurnByClientKey,
  lookupTurnIdentityByClientKey,
  postUserMessageAndNora,
} from "@/domains/conversation/service";
import { listActivityEvents } from "@/domains/conversation/activity-projection";
import { reserveTurnCommand } from "@/domains/conversation/turn-command";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import type { NoraGenerateResult } from "@/domains/conversation/nora-adapter";
import { getPreparationContext, openOrCreatePreparation } from "@/domains/preparation/service";
import * as derived from "@/domains/knowledge/derived-consultation";
import { newId } from "@/lib/ids";

async function pilot(name: string): Promise<string> {
  const id = newId("pilot");
  await db.insert(pilots).values({
    id,
    displayName: name,
    githubUserId: `gh-${id}`,
  });
  return id;
}

function asSession(pilotId: string) {
  vi.mocked(requireStudioSession).mockResolvedValue({
    pilotId,
    sessionId: "turn-identity",
    authMode: "dev",
  } as never);
}

describe("turn identity read", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) {
      throw new Error("refusing outside sfia_next_e2e");
    }
    if (process.env.DATABASE_URL.includes("5434") || process.env.DATABASE_URL.includes("recette")) {
      throw new Error("refusing RECETTE");
    }
  });

  it("returns the durable id without restitution, and keeps the recovery lookup", async () => {
    const ownerId = await pilot("Identité");
    const strangerId = await pilot("Autre");
    const preparation = await openOrCreatePreparation(ownerId);
    const otherPreparation = await openOrCreatePreparation(ownerId);
    const ctx = await getPreparationContext(ownerId, preparation.id);
    const key = `turn-identity-${Date.now()}`;
    const reserved = await reserveTurnCommand({
      conversationId: ctx.conversation!.id,
      ownerPilotId: ownerId,
      clientTurnKey: key,
      content: "Tour réservé pour le suivi.",
    });
    expect(reserved.kind).toBe("fresh");
    if (reserved.kind !== "fresh") return;
    const [before] = await db
      .select({ updatedAt: conversationTurnCommands.updatedAt, resultJson: conversationTurnCommands.resultJson })
      .from(conversationTurnCommands)
      .where(eq(conversationTurnCommands.id, reserved.commandId));

    const restitution = vi.spyOn(derived, "withheldDerivedStatements");
    const identity = await lookupTurnIdentityByClientKey(ownerId, preparation.id, key);
    expect(restitution).not.toHaveBeenCalled();
    expect(identity).toEqual({ found: true, turnCommandId: reserved.commandId, status: "RUNNING" });

    asSession(ownerId);
    const response = await getTurnByKey(
      new Request(`http://127.0.0.1/turns?view=identity`),
      { params: Promise.resolve({ preparationId: preparation.id, clientTurnKey: key }) },
    );
    expect(response.status).toBe(200);
    const body = (await response.json()) as Record<string, unknown>;
    expect(body.turnCommandId).toBe(reserved.commandId);
    expect(body.status).toBe("RUNNING");
    for (const forbidden of [
      "pilotageEffect",
      "pilotageEffects",
      "knowledgeEffects",
      "resultJson",
      "content",
      "userMessageId",
      "assistantMessageId",
      "generationId",
      "operationId",
    ]) {
      expect(body).not.toHaveProperty(forbidden);
    }

    const missing = await lookupTurnIdentityByClientKey(ownerId, preparation.id, "turn-absent");
    expect(missing.found).toBe(false);
    const stranger = await lookupTurnIdentityByClientKey(strangerId, preparation.id, key);
    expect(stranger).toEqual({ found: false, turnCommandId: null, status: null });
    const otherConversation = await lookupTurnIdentityByClientKey(ownerId, otherPreparation.id, key);
    expect(otherConversation.found).toBe(false);

    asSession(strangerId);
    const denied = await getTurnByKey(
      new Request("http://127.0.0.1/turns?view=identity"),
      { params: Promise.resolve({ preparationId: preparation.id, clientTurnKey: key }) },
    );
    expect(denied.status).toBe(404);
    const deniedBody = (await denied.json()) as Record<string, unknown>;
    expect(deniedBody.turnCommandId).toBeNull();
    expect(deniedBody).not.toHaveProperty("pilotageEffect");

    vi.mocked(requireStudioSession).mockRejectedValue(
      Object.assign(new Error("SESSION_INVALID"), { code: "SESSION_INVALID" }),
    );
    const unsigned = await getTurnByKey(
      new Request("http://127.0.0.1/turns?view=identity"),
      { params: Promise.resolve({ preparationId: preparation.id, clientTurnKey: key }) },
    );
    expect(unsigned.status).toBe(401);

    asSession(ownerId);
    const recovered = await lookupDurableTurnByClientKey(ownerId, preparation.id, key);
    expect(recovered.found).toBe(true);
    expect(recovered.turnCommandId).toBe(reserved.commandId);
    expect(recovered).toHaveProperty("pilotageEffect");
    expect(restitution).toHaveBeenCalled();

    const [after] = await db
      .select({ updatedAt: conversationTurnCommands.updatedAt, resultJson: conversationTurnCommands.resultJson })
      .from(conversationTurnCommands)
      .where(eq(conversationTurnCommands.id, reserved.commandId));
    expect(after?.updatedAt?.toISOString()).toBe(before?.updatedAt?.toISOString());
    expect(after?.resultJson ?? null).toBe(before?.resultJson ?? null);
    restitution.mockRestore();
  });

  it("exposes a persisted activity event before the provider returns", async () => {
    const ownerId = await pilot("Suivi");
    const preparation = await openOrCreatePreparation(ownerId);
    const key = `turn-live-${Date.now()}`;
    const seen: { events: number; startedAt: string | null; status: string | null } = {
      events: 0,
      startedAt: null,
      status: null,
    };
    const result = await postUserMessageAndNora(ownerId, preparation.id, "Dis simplement bonjour.", {
      clientTurnKey: key,
      generateReply: async (input) => {
        const identity = await lookupTurnIdentityByClientKey(ownerId, preparation.id, key);
        const turnCommandId = input.toolScope?.activityContext?.turnCommandId ?? identity.turnCommandId;
        const page = turnCommandId
          ? await listActivityEvents({ ownerPilotId: ownerId, turnCommandId, limit: 20 })
          : null;
        seen.events = page?.events.length ?? 0;
        seen.startedAt = page?.startedAt ?? null;
        seen.status = identity.status;
        const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
        const reply: NoraGenerateResult = {
          content: "Bonjour.",
          status: "COMPLETE",
          generationId: newId("gen"),
          mode: "deterministic-fixture",
          policy,
          modelRequested: policy.modelRequested,
          modelApplied: null,
          effortRequested: policy.effortRequested,
          effortApplied: null,
          attempts: [],
          toolCallsObserved: 0,
          d4CharsReturned: 0,
          observedToolSources: [],
          qualification: {
            schemaVersion: 1,
            status: "QUALIFIED",
            goal: "Saluer",
            replyDraft: "Bonjour.",
            intents: [],
          } as NoraGenerateResult["qualification"],
        };
        return reply;
      },
    });
    expect(seen.status).toBe("RUNNING");
    expect(seen.events).toBeGreaterThan(0);
    expect(seen.startedAt).toBeTruthy();
    expect(result.status === "COMPLETE" || result.status === "UNKNOWN").toBe(true);
    const context = await listMessagesForCognitiveContext(ownerId, preparation.id);
    expect(context.some((message) => message.role === "assistant" && message.content.includes("Bonjour"))).toBe(true);
  });
});
