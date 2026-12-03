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
import { capitalizeAcquis, ensureSubject } from "@/domains/knowledge/service";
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
  const longAccess = `${"Le fonctionnement quotidien des sites est déjà connu du Pilote et ne change pas l'organisation. ".repeat(70)}Le code d'accès atelier du site Belvédère est Atelier-Bleu-17.`;
  const thread = [
    "Je veux centraliser les interventions de maintenance technique. Nous avons trois sites, Rivage, Belvédère et Aurore-Centre, douze techniciens, et environ deux cents demandes par mois, aujourd'hui reçues par mail et par téléphone.",
    "Je retiens une organisation multisite et un volume déjà significatif. Le canal actuel est dispersé.",
    longAccess,
    "Je note le complément sur le fonctionnement quotidien.",
    "Le technicien de nuit du site Rivage s'appelle Hélène Marcadet. Cette précision ne change pas l'organisation des files.",
    "Souhaitez-vous une seule file de demandes pour les trois sites ?",
    "Non. Cette question est tranchée : chaque site conserve sa file. Il ne faut pas la rouvrir. Il reste à définir comment combiner l'urgence et l'impact, qui peut saisir une demande, et quels indicateurs le responsable de site doit voir.",
    "Je retiens des files séparées. La saisie, les indicateurs et la règle d'urgence restent ouverts.",
    "L'objectif est que le responsable suive l'avancement et que le technicien clôture avec un compte rendu. Le premier résultat utile serait le parcours de traitement, de la demande jusqu'à la clôture.",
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
      previewName: "Interventions multisites live",
      previewSummary:
        "Centraliser les interventions techniques de trois sites. Les files restent séparées. La règle d'urgence et d'impact, la saisie et les indicateurs restent à préciser.",
      projectionJson: {
        schemaVersion: 1,
        preparationId,
        revision: 1,
        updatedFromTurnKey: "live-thread",
        observedAt: new Date().toISOString(),
        name: {
          value: "Interventions multisites live",
          status: "NEEDS_CONFIRMATION",
          source: { kind: "PILOT_TURN", ref: "live" },
          isCurrent: true,
        },
        intention: {
          value: "Centraliser le suivi des interventions techniques multisites.",
          status: "NEEDS_CONFIRMATION",
          source: { kind: "PILOT_TURN", ref: "live" },
          isCurrent: true,
        },
        desiredOutcome: {
          value: "Un parcours de la demande jusqu'à la clôture, avec un compte rendu.",
          status: "NEEDS_CONFIRMATION",
          source: { kind: "PILOT_TURN", ref: "live" },
          isCurrent: true,
        },
        initialScope: {
          value: "Trois sites, douze techniciens, demandes par mail et téléphone.",
          status: "NEEDS_CONFIRMATION",
          source: { kind: "PILOT_TURN", ref: "live" },
          isCurrent: true,
        },
        openQuestions: [
          {
            value: "Comment combiner l'urgence et l'impact ?",
            status: "NEEDS_CONFIRMATION",
            source: { kind: "PILOT_TURN", ref: "live" },
            isCurrent: true,
          },
        ],
        assessment: "BASE_SUFFICIENTE",
      },
    })
    .where(eq(preparations.id, preparationId));

  const seeded = await ensureSubject(pilotId, preparationId, "Organisation des sites");
  if (seeded.status !== "AVAILABLE") throw new Error(`SEED_SUBJECT_${seeded.status}`);
  const seededAcquis = await capitalizeAcquis(pilotId, preparationId, {
    statement: "Le service couvre trois sites et douze techniciens.",
    kind: "HYPOTHESIS",
    subjectId: seeded.subjectId,
    provenance: { sourceKind: "message", epistemic: "hypothesized" },
  });
  if (seededAcquis.status !== "AVAILABLE") throw new Error(`SEED_ACQUIS_${seededAcquis.status}`);

  const created = await createProjectCommand({
    pilotId,
    preparationId,
    expectedCreationRevision: prep.creationRevision,
    projectName: "Interventions multisites live",
    previewSummary:
      "Centraliser les interventions techniques de trois sites. Les files restent séparées.",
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
    "Je prépare la consigne de nuit. De quoi ai-je besoin pour le Belvédère et pour le Rivage, et les trois sites mettent-ils leurs demandes dans la même file ?",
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
      longMessageId: messageIds[2],
      longMessageChars: longAccess.length,
      middleMessageId: messageIds[4],
      correctionMessageId: messageIds[6],
    },
    markersInJournal: {
      accessCode: journalText.includes("Atelier-Bleu-17"),
      nightTechnician: journalText.includes("Hélène Marcadet"),
      separateQueues: /file/i.test(journalText),
    },
    followUp: {
      elapsedMs: followUpMs,
      status: followUp.status ?? null,
      noraMode: followUp.noraMode ?? null,
      toolCallsObserved: followUp.toolCallsObserved ?? null,
      modelRequested: followUp.policy?.modelRequested ?? null,
      effortRequested: followUp.policy?.effortRequested ?? null,
      replyContainsAccessCode: replyText.includes("Atelier-Bleu-17"),
      replyContainsNightTechnician: replyText.includes("Hélène Marcadet"),
      replyContainsSeparateQueues: /s[eé]par/i.test(replyText) || /propre file|chaque site/i.test(replyText),
      replyExcerpt: replyText.slice(0, 1200),
      newAcquis,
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
