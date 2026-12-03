/**
 * Bounded DEV live proof for the initial context consolidation.
 * Refuses every database other than the local DEV database.
 * Prints project identifiers and durable results, never credentials or the provider prompt.
 *
 * Run only with SFIA_CONTEXT_CONSOLIDATION_LIVE=1.
 */
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { conversations, humanDecisions, messages, preparations, pilots } from "@/db/schema";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation } from "@/domains/preparation/service";
import {
  ensureInitialQualification,
  processInitialQualification,
} from "@/domains/pilotage/initial-qualification";
import { listProjectKnowledge } from "@/domains/knowledge/journal";
import { postUserMessageAndNora } from "@/domains/conversation/service";
import { newId } from "@/lib/ids";

function assertDevTarget(): void {
  if (process.env.SFIA_CONTEXT_CONSOLIDATION_LIVE !== "1") {
    throw new Error("LIVE_FLAG_REQUIRED");
  }
  if (process.env.STUDIO_FORCE_NORA_FIXTURE === "1" || process.env.STUDIO_NORA_SIMULATED_PROVIDER === "1") {
    throw new Error("SUBSTITUTED_PROVIDER_FORBIDDEN");
  }
  if (!process.env.OPENAI_API_KEY) throw new Error("PROVIDER_KEY_ABSENT");
  const raw = process.env.DATABASE_URL;
  if (!raw) throw new Error("DATABASE_URL_ABSENT");
  const url = new URL(raw);
  if (url.hostname !== "127.0.0.1" || url.port !== "5433" || url.pathname !== "/sfia_next_dev") {
    throw new Error(`DATABASE_TARGET_REFUSED ${url.hostname}:${url.port}${url.pathname}`);
  }
  process.env.STUDIO_LANE = "DEV";
}

async function main(): Promise<void> {
  assertDevTarget();
  const pilotId = newId("pilot");
  await db.insert(pilots).values({
    id: pilotId,
    displayName: "Pilote consolidation live",
    githubUserId: `gh-${pilotId}`,
  });
  const prep = await openOrCreatePreparation(pilotId);
  const preparationId = prep.id;
  const conversation = (
    await db
      .select({ id: conversations.id })
      .from(conversations)
      .where(eq(conversations.preparationId, preparationId))
      .limit(1)
  )[0];
  if (!conversation) throw new Error("CONVERSATION_ABSENT");
  const thread = [
    "Je veux un suivi commun pour le réseau de bibliothèques municipales de Valclaire. Il y a quatre sites : Centre, Gare, Collège et Médiathèque du Parc. Environ 35 000 documents, douze agents et des bénévoles le samedi.",
    "Je retiens quatre sites et un fonds déjà important. Les équipes ne voient pas aujourd'hui le même catalogue.",
    "Les prêts et les retards sont suivis dans un tableur du site Centre. Les réservations d'ouvrages arrivent par téléphone et ne sont pas reliées au prêt. Chaque site gère ses rayons, mais les achats sont décidés par l'équipe du Centre.",
    "Le catalogue, les prêts et les réservations sont donc trois sujets liés, avec des responsabilités différentes.",
    "Le libraire partenaire livre le jeudi, une fois par semaine. Les nouveautés sont mises en rayon le lendemain par le site qui les reçoit. Les horaires d'ouverture diffèrent : le Centre est ouvert jusqu'à 19 h, les autres ferment à 18 h.",
    "La livraison hebdomadaire du jeudi et les horaires font partie du fonctionnement actuel.",
    "On ne sait pas encore qui valide une acquisition exceptionnelle. Le budget annuel des achats est voté en mars, mais le circuit de signature au-dessus d'un certain montant n'est pas fixé. Ce point reste ouvert.",
    "Le budget de mars est un cadre. La signature des achats exceptionnels reste à définir.",
    "Le premier résultat utile serait de savoir où est un document, qui l'a emprunté, et quelles réservations sont en attente. Le projet s'appelle Réseau Valclaire.",
  ];
  const messageIds: string[] = [];
  for (let i = 0; i < thread.length; i += 1) {
    const id = newId("msg");
    messageIds.push(id);
    await db.insert(messages).values({
      id,
      conversationId: conversation.id,
      role: i % 2 === 0 ? "user" : "assistant",
      content: thread[i],
      status: "COMPLETE",
      ordinal: i + 1,
    });
  }
  await db
    .update(preparations)
    .set({
      previewName: "Réseau Valclaire",
      previewSummary:
        "Suivre le réseau de quatre bibliothèques : catalogue, prêts, réservations, livraisons et achats. La signature des acquisitions exceptionnelles reste ouverte.",
      projectionJson: {
        schemaVersion: 1,
        preparationId,
        revision: 1,
        updatedFromTurnKey: "live-thread",
        observedAt: new Date().toISOString(),
        name: {
          value: "Réseau Valclaire",
          status: "NEEDS_CONFIRMATION",
          source: { kind: "PILOT_TURN", ref: "live" },
          isCurrent: true,
        },
        intention: {
          value: "Donner une vue commune du réseau de bibliothèques de Valclaire.",
          status: "NEEDS_CONFIRMATION",
          source: { kind: "PILOT_TURN", ref: "live" },
          isCurrent: true,
        },
        desiredOutcome: {
          value: "Savoir où est un document, qui l'a emprunté et quelles réservations attendent.",
          status: "NEEDS_CONFIRMATION",
          source: { kind: "PILOT_TURN", ref: "live" },
          isCurrent: true,
        },
        initialScope: {
          value: "Quatre bibliothèques, prêts, réservations, livraisons et achats.",
          status: "NEEDS_CONFIRMATION",
          source: { kind: "PILOT_TURN", ref: "live" },
          isCurrent: true,
        },
        openQuestions: [
          {
            value: "Qui valide une acquisition exceptionnelle ?",
            status: "NEEDS_CONFIRMATION",
            source: { kind: "PILOT_TURN", ref: "live" },
            isCurrent: true,
          },
        ],
        assessment: "BASE_SUFFICIENTE",
      },
    })
    .where(eq(preparations.id, preparationId));

  const created = await createProjectCommand({
    pilotId,
    preparationId,
    expectedCreationRevision: prep.creationRevision,
    projectName: "Réseau Valclaire",
    previewSummary:
      "Suivre le réseau de quatre bibliothèques : catalogue, prêts, réservations, livraisons et achats.",
    idempotencyKey: `live-consol-${preparationId}`,
    expectInitialQualification: true,
  });
  if (created.status !== "CREATED") throw new Error(`CREATE_${created.status}`);

  const before = await listProjectKnowledge(pilotId, created.projectId);
  await ensureInitialQualification({ projectId: created.projectId, preparationId, pilotId });
  const started = Date.now();
  const projection = await processInitialQualification(created.projectId, { pilotId });
  const elapsedMs = Date.now() - started;
  const after = await listProjectKnowledge(pilotId, created.projectId);
  const replayStarted = Date.now();
  const replay = await processInitialQualification(created.projectId, { pilotId });
  const replayMs = Date.now() - replayStarted;
  const decisions = await db
    .select({ id: humanDecisions.id })
    .from(humanDecisions)
    .where(eq(humanDecisions.projectId, created.projectId));

  const followUpStarted = Date.now();
  const followUp = await postUserMessageAndNora(
    pilotId,
    preparationId,
    "Je corrige la livraison : le libraire ne passe plus le jeudi. Il livre deux fois par semaine, le mardi et le vendredi. Le réseau compte toujours quatre bibliothèques. Pour les achats exceptionnels, le budget voté en mars reste le cadre, mais personne n'a encore décidé qui signe au-dessus de 2 000 euros.",
    { clientTurnKey: `live-follow-${preparationId}` },
  );
  const followUpMs = Date.now() - followUpStarted;
  const assistant = followUp.assistantMessageId
    ? (
        await db
          .select({ content: messages.content })
          .from(messages)
          .where(eq(messages.id, followUp.assistantMessageId))
          .limit(1)
      )[0]
    : null;
  const replyText = assistant?.content ?? "";
  const enriched = await listProjectKnowledge(pilotId, created.projectId);
  const priorAcquis = new Set(after.acquis.map((row) => row.id));
  const newAcquis = enriched.acquis
    .filter((row) => row.status === "CURRENT" && !priorAcquis.has(row.id))
    .map((row) => row.statement);
  const journalText = [
    ...after.acquis.map((row) => row.statement),
    ...Object.values(after.summariesBySubjectId).map((summary) => summary?.summaryMarkdown ?? ""),
    ...after.openPoints.map((row) => row.statement),
  ].join("\n");

  const report = {
    pilotId,
    preparationId,
    projectId: created.projectId,
    elapsedMs,
    replayMs,
    qualificationStatus: projection?.status ?? null,
    contextConsolidation: projection?.contextConsolidation ?? null,
    replayStatus: replay?.status ?? null,
    operationId: projection?.operationId ?? null,
    before: {
      subjects: before.subjects.map((subject) => ({ id: subject.id, title: subject.title })),
      acquis: before.acquis.filter((row) => row.status === "CURRENT").map((row) => row.statement),
      openPoints: before.openPoints.filter((row) => row.status === "OPEN").map((row) => row.statement),
      summaries: Object.values(before.summariesBySubjectId).filter(Boolean).length,
    },
    after: {
      subjects: after.subjects.map((subject) => ({
        id: subject.id,
        title: subject.title,
        parentSubjectId: subject.parentSubjectId,
        summary: after.summariesBySubjectId[subject.id]?.summaryMarkdown ?? null,
      })),
      acquis: after.acquis
        .filter((row) => row.status === "CURRENT")
        .map((row) => {
          const provenance = JSON.parse(row.provenanceJson || "{}") as {
            sourceKind?: string;
            sourceId?: string;
            relatedMessageIds?: string[];
          };
          return {
            id: row.id,
            kind: row.kind,
            subjectId: row.subjectId,
            statement: row.statement,
            sourceKind: provenance.sourceKind ?? null,
            sourceId: provenance.sourceId ?? null,
            relatedMessageIds: provenance.relatedMessageIds ?? [],
          };
        }),
      openPoints: after.openPoints
        .filter((row) => row.status === "OPEN")
        .map((row) => ({ id: row.id, subjectId: row.subjectId, statement: row.statement })),
    },
    humanDecisions: decisions.length,
    forecastSteps: projection?.forecastSteps ?? null,
    thread: {
      length: thread.join("\n").length,
      messageIds,
    },
    markersInJournal: {
      fourSites: /quatre|Centre|Gare/.test(journalText),
      thursdayDelivery: /jeudi/.test(journalText),
      exceptionalPurchase: /exceptionnel/.test(journalText),
    },
    followUp: {
      elapsedMs: followUpMs,
      status: followUp.status ?? null,
      noraMode: followUp.noraMode ?? null,
      toolCallsObserved: followUp.toolCallsObserved ?? null,
      modelRequested: followUp.policy?.modelRequested ?? null,
      effortRequested: followUp.policy?.effortRequested ?? null,
      replyExcerpt: replyText.slice(0, 800),
      newAcquis,
      subjectsAfter: enriched.subjects.map((subject) => ({
        id: subject.id,
        title: subject.title,
        parentSubjectId: subject.parentSubjectId,
        summary: enriched.summariesBySubjectId[subject.id]?.summaryMarkdown ?? null,
      })),
      currentAcquis: enriched.acquis
        .filter((row) => row.status === "CURRENT")
        .map((row) => ({ id: row.id, subjectId: row.subjectId, statement: row.statement })),
      openPoints: enriched.openPoints
        .filter((row) => row.status === "OPEN")
        .map((row) => ({ id: row.id, subjectId: row.subjectId, statement: row.statement })),
    },
  };
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  if (projection?.contextConsolidation !== "confirmed") {
    process.exitCode = 2;
  }
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : "LIVE_FAILED";
  process.stderr.write(`${message}\n`);
  process.exit(1);
});
