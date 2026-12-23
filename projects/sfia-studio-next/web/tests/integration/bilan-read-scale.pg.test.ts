/**
 * Isolated volumetric qualification for canonical bilan reads.
 * PostgreSQL e2e only. GitHub provider is the Vitest scripted boundary.
 * Synthetic data is removed at the end.
 */
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { eq, inArray, sql } from "drizzle-orm";
import { afterAll, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import {
  conversationTurnCommands,
  conversations,
  createProjectCommands,
  documentRevisions,
  documents,
  effectAttempts,
  knowledgeSubjects,
  messages,
  pilots,
  preparationProjectLinks,
  preparations,
  projects,
  realizationInterventions,
  realizationQualifications,
  technicalContracts,
} from "@/db/schema";
import { selectRecentMessagesForContext } from "@/domains/conversation/cognitive-policy";
import { listMessages, listMessagesForCognitiveContext } from "@/domains/conversation/service";
import { resolutionKeys, resolutionStats, runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";
import { getOwnedProjectContext } from "@/domains/preparation/project-context";
import { getPreparationContext } from "@/domains/preparation/service";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import {
  BILAN_MARKER,
  STUDIO_JUDGMENT_ABSENT,
  bilanStateFingerprint,
  encodeBilan,
  readRealizationBilan,
  readRealizationBilanAvailability,
  type RealizationBilan,
} from "@/domains/proofs/realization-bilan";
import { newId } from "@/lib/ids";

const EVIDENCE = path.resolve(
  __dirname,
  "../../../validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-batched-reads",
);
const SIZES = [0, 1, 2, 5, 10, 25, 50, 100, 150] as const;
const SAMPLES = 3;
const FIXED_HISTORY = 40;
const pilotIds: string[] = [];

type Sample = {
  scenario: string;
  operation: string;
  ms: number;
  loads: number;
  reuses: number;
  keys: string[];
};

function fingerprint(label: string): string {
  return createHash("sha256").update(label, "utf8").digest("hex");
}

function canonicalMarkdown(input: {
  attemptId: string;
  contractId: string;
  index: number;
  consulted: RealizationBilan["consulted"];
}): string {
  const contentFingerprint = fingerprint(`content-${input.index}-${input.attemptId}`);
  const draft = {
    kind: "nora-realization-bilan" as const,
    attemptId: input.attemptId,
    contractId: input.contractId,
    contractVersion: 1,
    contractFingerprint: "c".repeat(64),
    synthesis: `Synthèse ${input.index}. ${"Fait établi. ".repeat((input.index % 4) + 1)}`,
    analysis: `Analyse ${input.index}. ${"Observation distincte. ".repeat((input.index % 12) + 2)}`,
    gaps: input.index % 9 === 0 ? "Une réserve documentée." : "Pas de réserve bloquante.",
    impact: "Impact limité au périmètre de la tentative.",
    recommendation: "Poursuivre sans élargir le mandat.",
    complements: input.index % 13 === 0
      ? [{
          id: `cmp-${input.index}`,
          at: "2026-12-18T00:00:00.000Z",
          title: "Complément",
          content: "Précision ajoutée après coup.",
          sourceMessageId: null,
          operationAnchor: null,
        }]
      : [],
    rectifications: [],
    references: [{ label: `Pièce ${input.index}`, origin: "nora_consultation" as const, note: null }],
    contentFingerprint,
    stateFingerprint: "",
    productionCommandId: null,
    sourceMessageId: null,
    producedAt: "2026-12-18T00:00:00.000Z",
    consulted: input.consulted,
  };
  return encodeBilan({ ...draft, stateFingerprint: bilanStateFingerprint(draft) });
}

async function world(name: string) {
  const pilotId = newId("pilot");
  pilotIds.push(pilotId);
  await db.insert(pilots).values({ id: pilotId, displayName: name, githubUserId: `gh-${pilotId}` });
  const prep = await openOrCreatePreparation(pilotId);
  await updatePreview(pilotId, prep.id, name, "Jeu synthétique");
  const preparation = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: preparation.creationRevision,
    projectName: name,
    previewSummary: "Jeu synthétique",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED" || !("projectId" in created)) throw new Error(created.status);
  const projectId = created.projectId;
  const interventionId = newId("rint");
  const contractId = newId("tctr");
  await db.insert(realizationInterventions).values({
    id: interventionId,
    projectId,
    ownerPilotId: pilotId,
    title: name,
    objective: "Qualification isolée",
  });
  await db.insert(technicalContracts).values({
    id: contractId,
    projectId,
    pilotId,
    interventionId,
    contractKey: `ck-${contractId.slice(-6)}`,
    version: 1,
    fingerprint: "c".repeat(64),
    status: "READY",
    instructionText: "Instruction synthétique.",
  });
  const ctx = await getPreparationContext(pilotId, prep.id);
  if (!ctx.conversation) throw new Error("conversation absente");
  return { pilotId, projectId, preparationId: prep.id, contractId, conversationId: ctx.conversation.id };
}

async function seedScenario(bilanCount: number, history: number) {
  const base = await world(`Bilan scale ${bilanCount}`);
  const attemptIds: string[] = [];
  for (let index = 0; index < bilanCount; index += 1) {
    const attemptId = newId("efx");
    attemptIds.push(attemptId);
    const consulted = [
      { ref: `contract:${base.contractId}@1`, kind: "CONTRACT", coverage: "CONSULTED", versionOrSha: null },
    ];
    if (index > 0 && index % 5 === 0) {
      consulted.push({
        ref: `realization:${attemptIds[index - 1]}`,
        kind: "REALIZATION",
        coverage: "PARTIAL",
        versionOrSha: null,
      });
    }
    await db.insert(effectAttempts).values({
      id: attemptId,
      pilotId: base.pilotId,
      projectId: base.projectId,
      kind: "CURSOR_EXECUTION",
      status: "COMPLETED",
      correlationKey: newId("ck"),
      fingerprint: "f".repeat(16),
      planJson: JSON.stringify({
        kind: "CURSOR_EXECUTION",
        effectProviderMode: "SCRIPTED",
        contractId: base.contractId,
        contractVersion: 1,
        contractFingerprint: "c".repeat(64),
      }),
      resultJson: "{}",
    });
    await db.insert(realizationQualifications).values({
      id: newId("rqual"),
      attemptId,
      projectId: base.projectId,
      pilotId: base.pilotId,
      status: "RECORDED",
      verdict: "INDETERMINATE",
      noraAnalysisMarkdown: canonicalMarkdown({
        attemptId,
        contractId: base.contractId,
        index,
        consulted,
      }),
      limitsJson: JSON.stringify([BILAN_MARKER, STUDIO_JUDGMENT_ABSENT]),
    });
  }
  const messageCount = Math.max(history, attemptIds.length);
  for (let index = 0; index < messageCount; index += 1) {
    const userId = newId("msg");
    const assistantId = newId("msg");
    const attemptId = attemptIds.length > 0 ? attemptIds[index % attemptIds.length]! : null;
    await db.insert(messages).values([
      {
        id: userId,
        conversationId: base.conversationId,
        role: "user",
        content: `Question ${index}. ${"contexte ".repeat((index % 6) + 1)}`,
        status: "COMPLETE",
        ordinal: index * 2 + 1,
      },
      {
        id: assistantId,
        conversationId: base.conversationId,
        role: "assistant",
        content: `Réponse ${index}. Elle reste dans le fil.`,
        status: index % 17 === 0 ? "INTERRUPTED" : "COMPLETE",
        ordinal: index * 2 + 2,
      },
    ]);
    if (!attemptId) continue;
    const turnId = newId("turn");
    await db.insert(conversationTurnCommands).values({
      id: turnId,
      conversationId: base.conversationId,
      ownerPilotId: base.pilotId,
      clientTurnKey: turnId,
      requestFingerprint: turnId,
      operationId: newId("op"),
      status: "COMPLETE",
      assistantMessageId: assistantId,
      resultJson: JSON.stringify({
        realizationBilan: { attemptId },
        turnProjection: {
          schemaVersion: "e05-turn-projection-v1",
          messageId: assistantId,
          turnCommandId: turnId,
          finalized: true,
          status: "COMPLETE",
          choices: [],
          references: [],
        },
      }),
    });
  }
  return { ...base, attemptIds, messageCount };
}

async function time(operation: string, scenario: string, work: () => Promise<void>): Promise<Sample> {
  const started = performance.now();
  let loads = 0;
  let reuses = 0;
  let keys: string[] = [];
  await runWithRequestResolutionCache(async () => {
    await work();
    const stats = resolutionStats();
    loads = stats?.loads ?? 0;
    reuses = stats?.reuses ?? 0;
    keys = resolutionKeys() ?? [];
  });
  return { scenario, operation, ms: Math.round(performance.now() - started), loads, reuses, keys };
}

async function deleteOwned(ids: string[]) {
  const ownedProjects = ids.length === 0
    ? []
    : await db.select({ id: projects.id }).from(projects).where(inArray(projects.ownerPilotId, ids));
  const named = await db.select({ id: projects.id, ownerPilotId: projects.ownerPilotId }).from(projects).where(sql`${projects.name} like 'Bilan scale%'`);
  const projectIds = [...new Set([...ownedProjects.map((row) => row.id), ...named.map((row) => row.id)])];
  const owners = [...new Set([...ids, ...named.map((row) => row.ownerPilotId)])];
  if (projectIds.length === 0 && owners.length === 0) return;
  if (projectIds.length > 0) {
    await db.delete(realizationQualifications).where(inArray(realizationQualifications.projectId, projectIds));
    await db.delete(effectAttempts).where(inArray(effectAttempts.projectId, projectIds));
    await db.delete(technicalContracts).where(inArray(technicalContracts.projectId, projectIds));
    await db.delete(realizationInterventions).where(inArray(realizationInterventions.projectId, projectIds));
    const docs = await db.select({ id: documents.id }).from(documents).where(inArray(documents.projectId, projectIds));
    if (docs.length > 0) {
      await db.delete(documentRevisions).where(inArray(documentRevisions.documentId, docs.map((row) => row.id)));
      await db.delete(documents).where(inArray(documents.id, docs.map((row) => row.id)));
    }
    await db.delete(knowledgeSubjects).where(inArray(knowledgeSubjects.projectId, projectIds));
    await db.delete(createProjectCommands).where(inArray(createProjectCommands.projectId, projectIds));
    await db.delete(preparationProjectLinks).where(inArray(preparationProjectLinks.projectId, projectIds));
  }
  const convs = await db.select({ id: conversations.id }).from(conversations).where(inArray(conversations.ownerPilotId, owners));
  if (convs.length > 0) {
    const convIds = convs.map((row) => row.id);
    await db.delete(messages).where(inArray(messages.conversationId, convIds));
    await db.delete(conversationTurnCommands).where(inArray(conversationTurnCommands.conversationId, convIds));
    await db.delete(conversations).where(inArray(conversations.id, convIds));
  }
  if (projectIds.length > 0) await db.delete(projects).where(inArray(projects.id, projectIds));
  await db.delete(preparations).where(inArray(preparations.ownerPilotId, owners));
  await db.delete(pilots).where(inArray(pilots.id, owners));
}

describe("bilan read scale", () => {
  afterAll(async () => {
    await deleteOwned(pilotIds);
  });
  it("measures controlled bilan growth on the isolated database", async () => {
    await deleteOwned([]);
    const samples: Sample[] = [];
    const profiles: Array<Record<string, unknown>> = [];
    for (const count of SIZES) {
      const history = count <= FIXED_HISTORY ? FIXED_HISTORY : count;
      const seeded = await seedScenario(count, history);
      profiles.push({
        bilanCount: count,
        historyMode: count <= FIXED_HISTORY ? "fixed-40-exchanges" : "joint-with-bilans",
        messagePairs: seeded.messageCount,
        projectId: seeded.projectId,
        synthetic: true,
      });
      for (let sample = 0; sample < SAMPLES; sample += 1) {
        samples.push(await time(`cognitive-${count}`, `bilans-${count}`, async () => {
          await listMessagesForCognitiveContext(seeded.pilotId, seeded.preparationId);
        }));
        samples.push(await time(`messages-${count}`, `bilans-${count}`, async () => {
          await listMessages(seeded.pilotId, seeded.preparationId);
          await listMessages(seeded.pilotId, seeded.preparationId);
        }));
        samples.push(await time(`project-${count}`, `bilans-${count}`, async () => {
          await getOwnedProjectContext(seeded.pilotId, seeded.projectId);
        }));
      }
      if (seeded.attemptIds[0]) {
        const availability = await time(`availability-${count}`, `bilans-${count}`, async () => {
          await readRealizationBilanAvailability({
            pilotId: seeded.pilotId,
            projectId: seeded.projectId,
            attemptId: seeded.attemptIds[0]!,
          });
        });
        const detailed = await time(`detail-${count}`, `bilans-${count}`, async () => {
          await readRealizationBilan({
            pilotId: seeded.pilotId,
            projectId: seeded.projectId,
            attemptId: seeded.attemptIds[0]!,
          });
        });
        samples.push(availability, detailed);
      }
      const display = await listMessages(seeded.pilotId, seeded.preparationId);
      const cognitive = await listMessagesForCognitiveContext(seeded.pilotId, seeded.preparationId);
      const current = "current-selection";
      const left = selectRecentMessagesForContext(display, current).included.map((message) => ({
        id: message.id,
        role: message.role,
        ordinal: message.ordinal,
        status: message.status,
        content: message.content,
      }));
      const right = selectRecentMessagesForContext(cognitive, current).included.map((message) => ({
        id: message.id,
        role: message.role,
        ordinal: message.ordinal,
        status: message.status,
        content: message.content,
      }));
      expect(right).toEqual(left);
    }

    const mature = await seedScenario(150, 150);
    for (let index = 0; index < 25; index += 1) {
      const documentId = newId("doc");
      await db.insert(documents).values({
        id: documentId,
        preparationId: mature.preparationId,
        projectId: mature.projectId,
        ownerPilotId: mature.pilotId,
        title: `Document ${index}`,
      });
      await db.insert(documentRevisions).values({
        id: newId("drev"),
        documentId,
        revisionNumber: 1,
        contentMarkdown: `# Document ${index}\n\nContenu synthétique distinct.`,
        status: "AVAILABLE",
      });
      await db.insert(knowledgeSubjects).values({
        id: newId("ksub"),
        preparationId: mature.preparationId,
        projectId: mature.projectId,
        ownerPilotId: mature.pilotId,
        title: `Sujet ${index}`,
        status: "ACTIVE",
      });
    }
    for (let sample = 0; sample < SAMPLES; sample += 1) {
      samples.push(await time("mature-project", "mature-150", async () => {
        await getOwnedProjectContext(mature.pilotId, mature.projectId);
      }));
      samples.push(await time("mature-cognitive", "mature-150", async () => {
        await listMessagesForCognitiveContext(mature.pilotId, mature.preparationId);
      }));
    }
    const planRows = await db.execute(sql`
      EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
      SELECT id, result_json
      FROM conversation_turn_commands
      WHERE conversation_id = ${mature.conversationId}
    `);
    const summary = SIZES.map((count) => {
      const rows = samples.filter((sample) => sample.scenario === `bilans-${count}` && sample.operation.startsWith("cognitive"));
      const values = rows.map((row) => row.ms).sort((a, b) => a - b);
      return {
        bilans: count,
        cognitiveMedianMs: values[Math.floor(values.length / 2)] ?? null,
        cognitiveMinMs: values[0] ?? null,
        cognitiveMaxMs: values.at(-1) ?? null,
      };
    });
    if (process.env.SFIA_WRITE_BILAN_EVIDENCE === "1") {
      mkdirSync(EVIDENCE, { recursive: true });
      writeFileSync(path.join(EVIDENCE, "dataset-profile.json"), JSON.stringify({
        synthetic: true,
        github: "scripted-vitest",
        database: "sfia_next_e2e",
        samples: SAMPLES,
        profiles,
        mature: {
          bilans: 150,
          documents: 25,
          subjects: 25,
          messagePairs: 150,
        },
      }, null, 2));
      writeFileSync(path.join(EVIDENCE, "benchmark-raw.json"), JSON.stringify({ samples }, null, 2));
      writeFileSync(path.join(EVIDENCE, "benchmark-summary.json"), JSON.stringify({ summary, samplesPerPoint: SAMPLES }, null, 2));
      writeFileSync(path.join(EVIDENCE, "sql-plans.json"), JSON.stringify(planRows, null, 2));
      writeFileSync(path.join(EVIDENCE, "resolution-metrics.json"), JSON.stringify({
        note: "Keys are request-boundary resolution names, not durable rights.",
        lastMature: samples.filter((sample) => sample.scenario === "mature-150").at(-1) ?? null,
      }, null, 2));
    }
    expect(summary.find((row) => row.bilans === 0)?.cognitiveMedianMs ?? 99999).toBeLessThan(2000);
    expect(summary.find((row) => row.bilans === 150)?.cognitiveMedianMs ?? 99999).toBeLessThan(2000);
  }, 300_000);
});
