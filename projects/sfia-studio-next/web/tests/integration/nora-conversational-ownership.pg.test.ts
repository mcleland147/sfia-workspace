/**
 * Nora owns the persisted conversational body.
 * Studio still materializes operations. Their facts return through the existing
 * continuation. The substituted transport is not a LIVE cognitive proof.
 */
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { pilots, preparations } from "@/db/schema";
import { newId } from "@/lib/ids";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { listDocuments } from "@/domains/document/service";
import { listMessages, postUserMessageAndNora } from "@/domains/conversation/service";
import { registerExplicitFixture } from "../helpers/semantic-fixture-envelopes";

async function seedPilot(label: string) {
  const id = newId("pilot");
  await db.insert(pilots).values({ id, displayName: label, githubUserId: `gh-${id}` });
  return id;
}

async function seedProject(label: string) {
  const pilotId = await seedPilot(label);
  const prep = await openOrCreatePreparation(pilotId);
  await updatePreview(pilotId, prep.id, label, "s");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0];
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: refreshed!.creationRevision,
    projectName: label,
    previewSummary: "s",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED" || !created.projectId) {
    throw new Error(`seed failed: ${created.status}`);
  }
  return { pilotId, projectId: created.projectId, preparationId: prep.id };
}

describe("Nora conversational ownership", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    delete process.env.OPENAI_API_KEY;
    process.env.STUDIO_LANE = "DEV";
    process.env.STUDIO_E2E = "1";
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
  });

  afterEach(() => {
    delete process.env.STUDIO_NORA_FACTS_CONTINUE;
  });

  it("keeps a simple reply exactly as the cognitive transport produced it", async () => {
    const pilotId = await seedPilot("nora-voice-simple");
    const prep = await openOrCreatePreparation(pilotId);
    const ask = "Dis simplement bonjour pour le contrôle de voix.";
    const reply = "Bonjour. Je suis là pour poursuivre avec vous.";
    registerExplicitFixture(ask, { kind: "dialogue", reply });
    const turn = await postUserMessageAndNora(pilotId, prep.id, ask, {
      clientTurnKey: `simple-${prep.id}`,
    });
    expect(turn.status).toBe("COMPLETE");
    expect(turn.turnProjection?.restitutionPending).toBeUndefined();
    const msgs = await listMessages(pilotId, prep.id);
    const assistant = msgs.filter((m) => m.role === "assistant").at(-1);
    expect(assistant?.content).toBe(reply);
    expect(assistant?.content).not.toMatch(
      /Résultat applicatif|Résultat d'enregistrement|J'ai enregistré|Nouvelle version disponible/,
    );
    expect(msgs.some((m) => m.role === "user" && m.content === ask)).toBe(true);
  });

  it("returns the persisted document identity to Nora before the reply is stored", async () => {
    const seeded = await seedProject("nora-voice-doc");
    const ask = "Prépare le document de cadrage pour le contrôle de voix.";
    registerExplicitFixture(ask, {
      kind: "d4_create",
      title: "Cadrage voix",
      summary: "Document de cadrage",
      notes: "Première version du cadrage.",
    });
    const turn = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, ask, {
      clientTurnKey: `doc-${seeded.projectId}`,
    });
    expect(turn.documentSave?.status).toBe("AVAILABLE");
    expect(turn.documentSave?.revisionNumber).toBe(1);
    const docs = await listDocuments(seeded.pilotId, seeded.preparationId);
    expect(docs).toHaveLength(1);
    expect(docs[0]!.document.id).toBe(turn.documentSave?.documentId);
    const msgs = await listMessages(seeded.pilotId, seeded.preparationId);
    const assistant = msgs.filter((m) => m.role === "assistant").at(-1);
    expect(assistant?.content).toContain("restitution à partir des faits reçus");
    expect(assistant?.content).toContain(`documentId=${turn.documentSave?.documentId}`);
    expect(assistant?.content).toContain(`revisionId=${turn.documentSave?.revisionId}`);
    expect(assistant?.content).toContain("revisionNumber=1");
    expect(assistant?.content).toContain("status=AVAILABLE");
    expect(assistant?.content).not.toMatch(
      /Résultat applicatif|Résultat d'enregistrement|Nouvelle version disponible/,
    );
    expect(assistant?.content).not.toContain("```sfia-document");
    expect(turn.turnProjection?.restitutionPending).toBeUndefined();
  });

  it("keeps the document when Nora cannot account for it, without a Studio reply", async () => {
    process.env.STUDIO_NORA_FACTS_CONTINUE = "fail";
    const seeded = await seedProject("nora-voice-gap");
    const ask = "Prépare le document qui doit rester si la restitution manque.";
    registerExplicitFixture(ask, {
      kind: "d4_create",
      title: "Cadrage interrompu",
      summary: "Document conservé",
      notes: "Le document existe même si Nora ne conclut pas.",
    });
    const turn = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, ask, {
      clientTurnKey: `gap-${seeded.projectId}`,
    });
    expect(turn.documentSave?.status).toBe("AVAILABLE");
    expect(turn.turnProjection?.restitutionPending).toBe(true);
    const docs = await listDocuments(seeded.pilotId, seeded.preparationId);
    expect(docs).toHaveLength(1);
    const again = await postUserMessageAndNora(
      seeded.pilotId,
      seeded.preparationId,
      "Dis simplement que le document précédent reste là.",
      { clientTurnKey: `gap-next-${seeded.projectId}` },
    );
    expect(again.documentSave?.documentId ?? null).not.toBe(turn.documentSave?.documentId);
    const still = await listDocuments(seeded.pilotId, seeded.preparationId);
    expect(still.filter((d) => d.document.id === turn.documentSave?.documentId)).toHaveLength(1);
    const msgs = await listMessages(seeded.pilotId, seeded.preparationId);
    const firstAssistant = msgs.filter((m) => m.role === "assistant")[0];
    expect(firstAssistant?.content).toContain("```sfia-document");
    expect(firstAssistant?.content).not.toMatch(
      /Résultat applicatif|Résultat d'enregistrement|Nouvelle version disponible|restitution à partir des faits/,
    );
    expect(msgs.some((m) => m.role === "user" && m.content === ask)).toBe(true);
  });

  it("returns a governance outcome to Nora without a composed decision sentence", async () => {
    const seeded = await seedProject("nora-voice-pilotage");
    const ask = "Ouvre le cycle de cadrage pour le contrôle de voix.";
    registerExplicitFixture(ask, {
      kind: "d5",
      operation: "OPEN_CYCLE",
      cycleType: "CADRAGE",
      objective: "Ouvrir le cadrage",
    });
    const turn = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, ask, {
      clientTurnKey: `pilotage-${seeded.projectId}`,
    });
    const msgs = await listMessages(seeded.pilotId, seeded.preparationId);
    const assistant = msgs.filter((m) => m.role === "assistant").at(-1);
    expect(assistant?.content).toContain("restitution à partir des faits reçus");
    expect(assistant?.content).toContain("pilotage");
    expect(assistant?.content).not.toMatch(/J'ai enregistré|Résultat applicatif|C'est enregistré/);
    expect(turn.turnProjection?.restitutionPending).toBeUndefined();
  });

  it("returns a publication that was not launched without a Studio sentence", async () => {
    const seeded = await seedProject("nora-voice-pub");
    const ask = "Publie le document de cadrage sur le dépôt nommé.";
    registerExplicitFixture(ask, {
      kind: "d4_publish",
      title: "Cadrage à publier",
      publicationPath: "cadrage-voix.md",
    });
    const turn = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, ask, {
      clientTurnKey: `pub-${seeded.projectId}`,
    });
    const msgs = await listMessages(seeded.pilotId, seeded.preparationId);
    const assistant = msgs.filter((m) => m.role === "assistant").at(-1);
    expect(assistant?.content).toContain("restitution à partir des faits reçus");
    expect(assistant?.content).toMatch(/publication /);
    expect(assistant?.content).not.toMatch(
      /a été publié|La publication n'a pas été effectuée|Résultat applicatif/,
    );
    expect(turn.turnProjection?.restitutionPending).toBeUndefined();
  });
});
