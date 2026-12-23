import { beforeAll, describe, expect, it, vi } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

vi.mock("@/domains/proofs/realization-bilan", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/domains/proofs/realization-bilan")>();
  return {
    ...actual,
    observeAttemptBusinessTitle: vi.fn(actual.observeAttemptBusinessTitle),
  };
});

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  conversationTurnCommands,
  conversations,
  effectAttempts,
  pilots,
  preparations,
  realizationHandoffs,
  realizationInterventions,
  technicalContracts,
} from "@/db/schema";
import { newId } from "@/lib/ids";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { listProjectRealizations, readRecordedRealization } from "@/domains/conversation/realization-discovery-tools";
import { readRealizationBilanPage } from "@/domains/conversation/realization-bilan-tool";
import {
  fingerprintBilanAdmission,
  observeAttemptBusinessTitle,
  readAttemptBusinessTitle,
  writeRealizationBilan,
} from "@/domains/proofs/realization-bilan";
import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
import { sourceActivityRecord, projectActivityPresentation } from "@/domains/conversation/activity-labels";
import { appendActivityEvent, listActivityEvents } from "@/domains/conversation/activity-projection";
import type { InvestigationSourceRef } from "@/domains/conversation/investigation-state";

const TITLE = "Investigation de la chaîne d'autorité";
const OTHER_TITLE = "Investigation des situations dégradées";

async function seedPilot(label: string) {
  const id = newId("pilot");
  await db.insert(pilots).values({ id, displayName: label, githubUserId: `gh-${id}` });
  return id;
}

async function seedWorld(title: string) {
  const pilotId = await seedPilot(title);
  const prep = await openOrCreatePreparation(pilotId);
  const projectName = `Projet ${newId("p")}`;
  await updatePreview(pilotId, prep.id, projectName, "Titre métier");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: refreshed.creationRevision,
    projectName,
    previewSummary: "Titre métier",
    idempotencyKey: newId("idem"),
  });
  if (!created.projectId) throw new Error(`project ${created.status}`);
  const conversation = (
    await db.select().from(conversations).where(eq(conversations.projectId, created.projectId))
  )[0];
  if (!conversation) throw new Error("conversation missing");
  const interventionId = newId("rint");
  await db.insert(realizationInterventions).values({
    id: interventionId,
    projectId: created.projectId,
    ownerPilotId: pilotId,
    title: "Intervention",
    objective: "Titre métier",
  });
  const contractId = newId("tctr");
  const fingerprint = "c".repeat(64);
  await db.insert(technicalContracts).values({
    id: contractId,
    projectId: created.projectId,
    pilotId,
    interventionId,
    contractKey: newId("rctr"),
    version: 1,
    fingerprint,
    status: "READY",
    title,
    instructionText: "Lire le contrat.",
  });
  const attemptId = newId("efx");
  await db.insert(effectAttempts).values({
    id: attemptId,
    pilotId,
    projectId: created.projectId,
    kind: "CURSOR_EXECUTION",
    status: "COMPLETED",
    correlationKey: newId("corr"),
    fingerprint: "f".repeat(16),
    planJson: JSON.stringify({
      kind: "CURSOR_EXECUTION",
      effectProviderMode: "SCRIPTED",
      contractId,
      contractVersion: 1,
      contractFingerprint: fingerprint,
    }),
    resultJson: JSON.stringify({
      sdkOriginalReport: { originalText: "Rapport SDK de qualification.", parseStatus: "ok" },
    }),
  });
  await db.insert(realizationHandoffs).values({
    id: newId("rho"),
    attemptId,
    projectId: created.projectId,
    pilotId,
    contractId,
    contractVersion: 1,
    contractFingerprint: fingerprint,
    status: "RECEIVED",
    reportMarkdown: "Review Handoff de qualification.",
    manifestJson: JSON.stringify({ filesCreated: [] }),
    integrityHash: "hash-handoff",
  });
  return {
    pilotId,
    projectId: created.projectId,
    preparationId: prep.id,
    conversationId: conversation.id,
    attemptId,
    contractId,
  };
}

async function recordBilan(world: Awaited<ReturnType<typeof seedWorld>>) {
  const commandId = newId("tcmd");
  const ownerToken = newId("own");
  const write = {
    operation: "create" as const,
    synthesis: "Synthèse courte.",
    analysis: "Analyse détaillée.",
    gaps: "Une réserve.",
    impact: "Impact limité.",
    recommendation: "Poursuivre.",
  };
  await db.insert(conversationTurnCommands).values({
    id: commandId,
    conversationId: world.conversationId,
    ownerPilotId: world.pilotId,
    clientTurnKey: commandId,
    requestFingerprint: commandId,
    operationId: newId("op"),
    status: "RUNNING",
    ownerToken,
    resultJson: JSON.stringify({
      canonicalBilanOperation: {
        commandId,
        attemptId: world.attemptId,
        operation: write.operation,
        write,
        fingerprint: fingerprintBilanAdmission({
          attemptId: world.attemptId,
          operation: write.operation,
          write,
        }),
      },
    }),
  });
  const written = await writeRealizationBilan({
    pilotId: world.pilotId,
    projectId: world.projectId,
    attemptId: world.attemptId,
    write,
    turnFence: { commandId, ownerToken },
    operationAnchor: commandId,
  });
  if (written.result !== "created") throw new Error(`bilan ${written.result}`);
}

async function consult(world: Awaited<ReturnType<typeof seedWorld>>, journal: ReturnType<typeof createToolSourceJournal>) {
  const budget = { remainingCalls: 12, remainingChars: 40_000 };
  const listed = await listProjectRealizations({
    pilotId: world.pilotId,
    projectId: world.projectId,
    journal,
    budget,
  });
  const index = await readRealizationBilanPage({
    pilotId: world.pilotId,
    projectId: world.projectId,
    attemptId: world.attemptId,
    section: "index",
    journal,
    budget,
  });
  const synthesis = await readRealizationBilanPage({
    pilotId: world.pilotId,
    projectId: world.projectId,
    attemptId: world.attemptId,
    section: "synthesis",
    journal,
    budget,
  });
  const analysis = await readRealizationBilanPage({
    pilotId: world.pilotId,
    projectId: world.projectId,
    attemptId: world.attemptId,
    section: "analysis",
    journal,
    budget,
  });
  const sdk = await readRecordedRealization({
    pilotId: world.pilotId,
    projectId: world.projectId,
    attemptId: world.attemptId,
    part: "sdk",
    journal,
    budget,
  });
  const handoff = await readRecordedRealization({
    pilotId: world.pilotId,
    projectId: world.projectId,
    attemptId: world.attemptId,
    part: "handoff",
    journal,
    budget,
  });
  return { listed, index, synthesis, analysis, sdk, handoff, budget };
}

function untitled(entries: InvestigationSourceRef[]): InvestigationSourceRef[] {
  return entries.map((entry) => ({ ...entry, title: undefined }));
}

describe("business title chain (PG)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
  });

  it("keeps owner titles from a real bilan, SDK report and handoff after a prior untitled observation", async () => {
    const world = await seedWorld(TITLE);
    const other = await seedWorld(OTHER_TITLE);
    await db.update(effectAttempts).set({ projectId: world.projectId, pilotId: world.pilotId }).where(eq(effectAttempts.id, other.attemptId));
    await db.update(technicalContracts).set({ projectId: world.projectId, pilotId: world.pilotId }).where(eq(technicalContracts.id, other.contractId));
    await recordBilan(world);

    await expect(
      readAttemptBusinessTitle({ pilotId: world.pilotId, projectId: world.projectId, attemptId: world.attemptId }),
    ).resolves.toBe(TITLE);

    const dry = createToolSourceJournal();
    const first = await consult(world, dry);
    expect(first.index.found).toBe(true);
    expect(first.synthesis.found).toBe(true);
    expect(first.sdk.found).toBe(true);
    expect(first.handoff.found).toBe(true);

    const journal = createToolSourceJournal({ initialSources: untitled(dry.entries) });
    const before = 40_000;
    const again = await consult(world, journal);
    expect(again.index.found).toBe(true);
    expect(again.synthesis.found).toBe(true);
    expect(again.analysis.found).toBe(true);
    expect(again.sdk.found).toBe(true);
    expect(again.handoff.found).toBe(true);
    expect(again.budget.remainingChars).toBeLessThanOrEqual(before);
    expect(again.budget.remainingChars).toBeGreaterThanOrEqual(0);

    const titles = journal.entries.map((entry) => entry.title ?? null);
    expect(titles).toContain(TITLE);
    expect(titles).toContain(OTHER_TITLE);
    expect(titles).toContain(`rapport SDK — ${TITLE}`);
    expect(titles).toContain(`Review Handoff — ${TITLE}`);

    const turnId = newId("tcmd");
    await db.insert(conversationTurnCommands).values({
      id: turnId,
      conversationId: world.conversationId,
      ownerPilotId: world.pilotId,
      clientTurnKey: turnId,
      requestFingerprint: turnId,
      operationId: newId("op"),
      status: "COMPLETE",
      ownerToken: newId("own"),
    });
    for (const entry of journal.observedThisTurn ?? []) {
      const recorded = sourceActivityRecord(entry);
      await appendActivityEvent({
        conversationId: world.conversationId,
        turnCommandId: turnId,
        ownerPilotId: world.pilotId,
        phase: `nora.source.${entry.kind.toLowerCase()}`,
        nature: "OBSERVED",
        status: recorded.status,
        summary: recorded.summary,
        detail: {
          kind: entry.kind,
          coverage: entry.coverage,
          title: recorded.title,
          ref: entry.ref,
          operation: recorded.operation,
          operationId: `${recorded.operation}:${entry.ref.startsWith("bilan:") ? "bilan" : entry.ref}`,
        },
        sourceRef: entry.ref,
      });
    }
    const listedEvents = await listActivityEvents({ ownerPilotId: world.pilotId, turnCommandId: turnId });
    const publicTitles = listedEvents.events.map((event) => event.detail.title ?? null);
    expect(publicTitles).toContain(TITLE);
    expect(publicTitles).toContain(`rapport SDK — ${TITLE}`);
    expect(publicTitles).toContain(`Review Handoff — ${TITLE}`);

    const presentation = projectActivityPresentation({
      active: false,
      events: listedEvents.events.map((event) => ({
        sequence: event.sequence,
        phase: event.phase,
        status: event.status,
        summary: event.summary,
        detail: event.detail,
        sourceRef: event.sourceRef,
        createdAt: event.createdAt,
      })),
    });
    const stepTitles = presentation.steps.map((step) => step.title);
    expect(stepTitles.some((title) => title.includes(`Consultation du bilan — ${TITLE}`))).toBe(true);
    expect(stepTitles.some((title) => title.includes(`Consultation du rapport SDK — ${TITLE}`))).toBe(true);
    expect(stepTitles.some((title) => title.includes(`Consultation du Review Handoff — ${TITLE}`))).toBe(true);
    const details = presentation.steps.flatMap((step) => step.details.map((detail) => detail.title));
    expect(details.some((title) => title.includes("synthèse"))).toBe(true);
    expect(details.some((title) => title.includes("analyse"))).toBe(true);
    expect(details).toContain(OTHER_TITLE);

    await expect(
      listActivityEvents({ ownerPilotId: other.pilotId, turnCommandId: turnId }),
    ).rejects.toThrow();
  });


  it("keeps a real bilan readable when title enrichment fails", async () => {
    const world = await seedWorld(TITLE);
    await recordBilan(world);
    vi.mocked(observeAttemptBusinessTitle).mockRejectedValueOnce(new Error("title lookup failed"));
    const journal = createToolSourceJournal();
    const page = await readRealizationBilanPage({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId: world.attemptId,
      section: "synthesis",
      journal,
      budget: { remainingCalls: 2, remainingChars: 20_000 },
    });
    expect(page.found).toBe(true);
    expect(journal.entries[0]?.title ?? null).toBeNull();
    const recorded = sourceActivityRecord(journal.entries[0]!);
    expect(recorded.summary).toBe("Consultation du bilan");
  });

  it("does not reveal a foreign attempt title", async () => {
    const owner = await seedWorld(TITLE);
    const stranger = await seedPilot("Title-stranger");
    await expect(
      readAttemptBusinessTitle({
        pilotId: stranger,
        projectId: owner.projectId,
        attemptId: owner.attemptId,
      }),
    ).resolves.toBeNull();
  });
});