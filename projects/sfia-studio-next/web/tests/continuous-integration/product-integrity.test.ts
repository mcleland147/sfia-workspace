import { describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { humanDecisions, pilots } from "@/db/schema";
import { eq } from "drizzle-orm";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { savePreparationDocument } from "@/domains/document/service";
import { insertHumanDecision, markDecisionState } from "@/domains/decisions/service";
import { openCycle } from "@/domains/pilotage/service";
import { prepareCursorExecution } from "@/domains/execution/cursor-attempt-service";
import { dispatchPublication } from "@/domains/execution/effect-service";
import { createDevTestSession } from "@/domains/identity/session";
import { assertOpenAiKeyForLane } from "@/lib/openai-lane-guard";
import { resolveCursorAdapterMode } from "@/domains/execution/cursor-sdk-adapter";
import { resolveConfiguredEffectProviderMode } from "@/domains/integrations/github-provider";
import { devHistoricalStartupHeld } from "@/domains/execution/cursor-autonomous-restitution";
import { attachConfiguredLiveCampaignFromEnv } from "@/domains/conversation/provider-emission-frontier";
import { assertOutboundHasNoPrivateLeak } from "@/domains/conversation/public-web-search-frontier";
import { canAttachWebSearchTool } from "@/domains/conversation/web-search-tools";
import {
  attemptIdsIntroducedByStoredTurn,
  WITHHELD_DERIVED_RESPONSE,
} from "@/domains/knowledge/derived-consultation";
import { newId } from "@/lib/ids";
import postgres from "postgres";

async function pilot(name: string) {
  const id = newId("pilot");
  await db.insert(pilots).values({ id, displayName: name });
  return id;
}

function projectIdOf(created: { status: string; projectId?: string }): string {
  if (created.status !== "CREATED" || !created.projectId) {
    throw new Error(`project was not created: ${created.status}`);
  }
  return created.projectId;
}

async function projectFor(owner: string) {
  const preparation = await openOrCreatePreparation(owner);
  const name = `Atelier ${preparation.id.slice(-8)}`;
  const revision = await updatePreview(owner, preparation.id, name, "Synthèse synthétique", preparation.creationRevision);
  const created = await createProjectCommand({
    pilotId: owner,
    preparationId: preparation.id,
    expectedCreationRevision: revision,
    projectName: name,
    previewSummary: "Synthèse synthétique",
    idempotencyKey: newId("idem"),
  });
  return { preparation, created, name };
}

describe("identity, preparation and project", () => {
  it("keeps a preparation and creates one durable project on replay", async () => {
    const owner = await pilot("Pilote A");
    const preparation = await openOrCreatePreparation(owner);
    const reloaded = await openOrCreatePreparation(owner, preparation.id);
    expect(reloaded.id).toBe(preparation.id);
    const name = `Atelier ${preparation.id.slice(-8)}`;
    const revision = await updatePreview(owner, preparation.id, name, "Synthèse synthétique", preparation.creationRevision);
    const input = {
      pilotId: owner,
      preparationId: preparation.id,
      expectedCreationRevision: revision,
      projectName: name,
      previewSummary: "Synthèse synthétique",
      idempotencyKey: newId("idem"),
    };
    const created = await createProjectCommand(input);
    const replay = await createProjectCommand(input);
    expect(created.status).toBe("CREATED");
    expect(replay.status).toBe("ALREADY_CREATED");
    if (created.status === "CREATED" && replay.status === "ALREADY_CREATED") {
      expect(replay.projectId).toBe(created.projectId);
    }
  });

  it("refuses another pilot access to the preparation", async () => {
    const owner = await pilot("Pilote propriétaire");
    const other = await pilot("Pilote autre");
    const preparation = await openOrCreatePreparation(owner);
    await expect(openOrCreatePreparation(other, preparation.id)).rejects.toThrow("NOT_FOUND");
    await expect(
      updatePreview(other, preparation.id, "Nom", "Résumé", preparation.creationRevision),
    ).rejects.toThrow("FORBIDDEN");
  });
});

describe("documents, decisions and trajectory", () => {
  it("keeps a document revision and refuses the other pilot", async () => {
    const owner = await pilot("Pilote document");
    const other = await pilot("Pilote étranger");
    const preparation = await openOrCreatePreparation(owner);
    const correlationKey = newId("doc");
    const saved = await savePreparationDocument(
      owner,
      preparation.id,
      "Note",
      "Contenu initial",
      undefined,
      { correlationKey },
    );
    expect(saved.status).toBe("AVAILABLE");
    if (saved.status !== "AVAILABLE") return;
    const replay = await savePreparationDocument(
      owner,
      preparation.id,
      "Note",
      "Contenu initial",
      undefined,
      { correlationKey },
    );
    expect("documentId" in replay && replay.documentId).toBe(saved.documentId);
    await expect(
      savePreparationDocument(other, preparation.id, "Note", "Fuite", undefined, {
        correlationKey: newId("leak"),
      }),
    ).rejects.toThrow("NOT_FOUND");
  });

  it("records and revokes a pilot decision without accepting a model as authority", async () => {
    const owner = await pilot("Pilote décideur");
    const { created } = await projectFor(owner);
    expect(created.status).toBe("CREATED");
    const decisionId = await db.transaction((tx) =>
      insertHumanDecision(tx, {
        projectId: projectIdOf(created),
        pilotId: owner,
        sourceKind: "PILOT",
        sourceRef: "synthetic",
        kind: "AUTHORIZATION",
        objectRef: projectIdOf(created),
        statement: "Le Pilote autorise cette version.",
      }),
    );
    const [stored] = await db.select().from(humanDecisions).where(eq(humanDecisions.id, decisionId));
    expect(stored?.pilotId).toBe(owner);
    expect(stored?.state).toBe("APPLICABLE");
    await db.transaction((tx) => markDecisionState(tx, decisionId, "REVOKED"));
    const [revoked] = await db.select().from(humanDecisions).where(eq(humanDecisions.id, decisionId));
    expect(revoked?.state).toBe("REVOKED");
  });

  it("opens a cycle for the owning pilot and refuses the other", async () => {
    const owner = await pilot("Pilote trajectoire");
    const other = await pilot("Pilote hors projet");
    const { created } = await projectFor(owner);
    expect(created.status).toBe("CREATED");
    const opened = await openCycle(owner, projectIdOf(created), {
      clientCommandKey: newId("cmd"),
      expectedRevision: 0,
      sourceRef: "synthetic-cycle",
      cycleType: "CADRAGE",
      objective: "Qualifier le socle",
    });
    expect(opened.status === "APPLIED" || opened.status === "ALREADY_APPLIED").toBe(true);
    await expect(
      openCycle(other, projectIdOf(created), {
        clientCommandKey: newId("cmd"),
        expectedRevision: 0,
        sourceRef: "foreign-cycle",
        cycleType: "CADRAGE",
      }),
    ).rejects.toThrow("Projet introuvable");
  });
});

describe("boundaries and confidentiality", () => {
  it("fails closed without an OpenAI credential and does not admit a live campaign", () => {
    const guard = assertOpenAiKeyForLane({ STUDIO_LANE: "CI" } as unknown as NodeJS.ProcessEnv);
    expect(guard.ok).toBe(false);
    expect(() =>
      attachConfiguredLiveCampaignFromEnv({
        STUDIO_LANE: "CI",
        SFIA_G_LIVE_API: "1",
      } as unknown as NodeJS.ProcessEnv),
    ).toThrow(/DEV-only/);
  });

  it("keeps Cursor and GitHub scripted and does not hold startup for a non-DEV lane", () => {
    expect(resolveCursorAdapterMode()).toBe("SCRIPTED");
    expect(resolveConfiguredEffectProviderMode()).toBe("SCRIPTED");
    expect(devHistoricalStartupHeld()).toBe(false);
    expect(canAttachWebSearchTool({ profile: "operational", profileType: "OPERATIONAL_PROVISIONAL" } as never)).toBe(false);
  });

  it("detects a private marker in an outbound web payload", () => {
    const result = assertOutboundHasNoPrivateLeak(
      { query: "contrat secret-pilote" },
      ["secret-pilote"],
    );
    expect(result.ok).toBe(false);
  });

  it("inherits a stored mobilized attempt and does not invent one for an older turn", () => {
    const inherited = attemptIdsIntroducedByStoredTurn(
      JSON.stringify({ mobilizedAttemptIds: ["efx_inherited"] }),
    );
    const historical = attemptIdsIntroducedByStoredTurn(JSON.stringify({}));
    expect(inherited).toEqual(["efx_inherited"]);
    expect(historical).toEqual([]);
    expect(WITHHELD_DERIVED_RESPONSE.length).toBeGreaterThan(0);
  });

  it("refuses the operator test login on the CI lane", async () => {
    process.env.STUDIO_DEV_TEST_LOGIN = "1";
    await expect(
      createDevTestSession("a", { host: "127.0.0.1:3310" }),
    ).rejects.toThrow("DEV_TEST_LOGIN_LANE_FORBIDDEN");
    delete process.env.STUDIO_DEV_TEST_LOGIN;
  });
});

describe("effect frontiers", () => {
  it("refuses to prepare a Cursor attempt when the contract does not exist", async () => {
    const owner = await pilot("Préparation technique");
    const { created } = await projectFor(owner);
    expect(created.status).toBe("CREATED");
    await expect(
      prepareCursorExecution({
        pilotId: owner,
        projectId: projectIdOf(created),
        contractId: newId("ctr"),
        correlationKey: newId("corr"),
      }),
    ).rejects.toThrow("Contrat technique introuvable");
  });

  it("refuses a publication when no attempt exists", async () => {
    const owner = await pilot("Publication");
    const { created } = await projectFor(owner);
    expect(created.status).toBe("CREATED");
    await expect(
      dispatchPublication({
        pilotId: owner,
        projectId: projectIdOf(created),
        attemptId: newId("efx"),
      }),
    ).rejects.toThrow("Tentative introuvable");
  });
});

describe("schema constraints", () => {
  it("rejects a new technical contract that has no intervention", async () => {
    const owner = await pilot("Pilote contrat");
    const { created } = await projectFor(owner);
    expect(created.status).toBe("CREATED");
    const sql = postgres(process.env.DATABASE_URL!, { max: 1 });
    let rejected = false;
    try {
      await sql.unsafe(
        `insert into technical_contracts (
           id, project_id, pilot_id, contract_key, version, fingerprint, status, instruction_text
         ) values ($1, $2, $3, 'bare', 1, 'fp', 'DRAFT', 'sans intervention')`,
        [newId("ctr"), projectIdOf(created), owner],
      );
    } catch (error) {
      rejected = String(error).includes("realization intervention required");
    }
    await sql.end();
    expect(rejected).toBe(true);
  });
});
