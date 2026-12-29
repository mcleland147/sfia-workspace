/**
 * Initial project-context consolidation.
 *
 * Nora re-reads the preparation thread and the knowledge already capitalised,
 * then proposes typed D4 records. Studio validates and persists them through
 * the existing knowledge owner. A successful provider response without a
 * confirmed durable write is not a completed consolidation.
 *
 * No second journal, no keyword subject picker, no HumanDecision.
 */

import { and, asc, eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  conversations,
  documents,
  humanDecisions,
  messages,
} from "@/db/schema";
import { generateNoraReply } from "@/domains/conversation/nora-adapter";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import { extractKnowledgeProposals } from "@/domains/conversation/semantic-qualification";
import { listProjectKnowledge } from "@/domains/knowledge/journal";
import { maybeCapitalizeFromExchange } from "@/domains/knowledge/service";

export type ContextConsolidationStatus =
  | "pending"
  | "running"
  | "confirmed"
  | "partial"
  | "failed";

export type ContextConsolidationRecord = {
  status: ContextConsolidationStatus;
  coverage: "complete" | "limited" | "none";
  providerMode: "live" | "substituted" | "unavailable";
  reason: string;
  writes: {
    subjects: number;
    summaries: number;
    acquis: number;
    openPoints: number;
    durable: number;
  };
  proposalCount: number;
  messageCount: number;
  omittedMessages: number;
  modelRequested: string | null;
  effortRequested: string | null;
  durationMs: number | null;
  usage: {
    inputTokens: number | null;
    outputTokens: number | null;
    totalTokens: number | null;
  } | null;
  contextBrief: string;
  humanDecisionCreated: false;
};

/** Technical size of one provider call. Whole messages are never cut to fit it. */
export const TECHNICAL_SEGMENT_CHARS = 48_000;

export type PreparationThreadRow = {
  id: string;
  role: string;
  content: string;
  ordinal: number;
};

export function renderPreparationMessage(row: PreparationThreadRow): string {
  return `[${row.role} #${row.ordinal} id=${row.id}]\n${row.content.trim()}`;
}

/**
 * Full preparation thread. Message bodies are not sliced, and the middle of
 * the thread is not dropped. A long thread stays complete here; the caller
 * splits it into whole-message segments when one call cannot hold it.
 */
export function selectPreparationThread(rows: PreparationThreadRow[]): {
  text: string;
  coverage: "complete" | "limited" | "none";
  omitted: number;
  anchorMessageId: string | null;
  messages: PreparationThreadRow[];
} {
  const usable = rows.filter((row) => row.role === "user" || row.role === "assistant");
  if (usable.length === 0) {
    return { text: "", coverage: "none", omitted: 0, anchorMessageId: null, messages: [] };
  }
  const anchorMessageId =
    [...usable].reverse().find((row) => row.role === "user")?.id ?? usable[usable.length - 1].id;
  return {
    text: usable.map((row) => renderPreparationMessage(row)).join("\n"),
    coverage: "complete",
    omitted: 0,
    anchorMessageId,
    messages: usable,
  };
}

/** Split a complete thread into provider calls without cutting or dropping a message. */
export function packPreparationSegments(rows: PreparationThreadRow[]): PreparationThreadRow[][] {
  const usable = rows.filter((row) => row.role === "user" || row.role === "assistant");
  const segments: PreparationThreadRow[][] = [];
  let current: PreparationThreadRow[] = [];
  let size = 0;
  for (const row of usable) {
    const line = renderPreparationMessage(row).length + 1;
    if (current.length > 0 && size + line > TECHNICAL_SEGMENT_CHARS) {
      segments.push(current);
      current = [];
      size = 0;
    }
    current.push(row);
    size += line;
  }
  if (current.length > 0) segments.push(current);
  return segments;
}

/** Keep only message ids that belong to the authorized thread. Never invent one. */
export function retainAuthorizedSourceIds(
  cited: string[] | undefined,
  allowed: ReadonlySet<string>,
): string[] {
  const kept: string[] = [];
  for (const raw of cited ?? []) {
    const id = raw.trim();
    if (!id || !allowed.has(id) || kept.includes(id)) continue;
    kept.push(id);
  }
  return kept;
}

export function consolidationTrajectorySnippet(brief: string | null | undefined): string {
  const text = brief?.trim() ?? "";
  if (text.length < 40) {
    return "Contexte consolidé: indisponible — ne pas présenter la trajectoire comme fondée sur un journal consolidé.";
  }
  if (text.includes("[brief partiel")) {
    return `Contexte consolidé partiel (ne pas le présenter comme exhaustif):\n${text}`;
  }
  return `Contexte consolidé (résultat durable de l'étape 2, à utiliser pour qualifier la trajectoire):\n${text}`;
}

export function resolveConsolidationStatus(input: {
  providerMode: "live" | "substituted" | "unavailable";
  coverage: "complete" | "limited" | "none";
  proposalCount: number;
  durableWrites: number;
}): { status: Exclude<ContextConsolidationStatus, "pending" | "running">; reason: string } {
  if (input.providerMode === "unavailable") {
    return { status: "failed", reason: "PROVIDER_UNAVAILABLE" };
  }
  if (input.providerMode === "substituted") {
    return { status: "partial", reason: "SUBSTITUTED_PROVIDER" };
  }
  if (input.coverage === "none") {
    return { status: "partial", reason: "NO_PREPARATION_THREAD" };
  }
  if (input.proposalCount === 0) {
    return { status: "partial", reason: "NO_QUALIFIED_PROPOSALS" };
  }
  if (input.durableWrites === 0) {
    return { status: "partial", reason: "NO_DURABLE_WRITES" };
  }
  if (input.coverage === "limited") {
    return { status: "partial", reason: "COVERAGE_LIMITED" };
  }
  return { status: "confirmed", reason: "DURABLE_WRITES_CONFIRMED" };
}

function emptyWrites(): ContextConsolidationRecord["writes"] {
  return { subjects: 0, summaries: 0, acquis: 0, openPoints: 0, durable: 0 };
}

function blankRecord(
  status: ContextConsolidationStatus,
  reason: string,
  coverage: ContextConsolidationRecord["coverage"] = "none",
): ContextConsolidationRecord {
  return {
    status,
    coverage,
    providerMode: status === "failed" ? "unavailable" : "substituted",
    reason,
    writes: emptyWrites(),
    proposalCount: 0,
    messageCount: 0,
    omittedMessages: 0,
    modelRequested: null,
    effortRequested: null,
    durationMs: null,
    usage: null,
    contextBrief: "",
    humanDecisionCreated: false,
  };
}

async function knowledgeBrief(
  pilotId: string,
  projectId: string,
): Promise<string> {
  const knowledge = await listProjectKnowledge(pilotId, projectId);
  const lines: string[] = [];
  for (const subject of knowledge.subjects) {
    const summary = knowledge.summariesBySubjectId[subject.id];
    lines.push(
      `Sujet ${subject.id}${subject.parentSubjectId ? ` (parent ${subject.parentSubjectId})` : ""}: ${subject.title}`,
    );
    if (summary?.summaryMarkdown) {
      lines.push(`Synthèse: ${summary.summaryMarkdown.trim()}`);
    }
  }
  for (const acquis of knowledge.acquis) {
    if (acquis.status !== "CURRENT") continue;
    lines.push(
      `Acquis ${acquis.id} [${acquis.kind}] sujet ${acquis.subjectId ?? "aucun"}: ${acquis.statement.trim()}`,
    );
  }
  for (const point of knowledge.openPoints) {
    if (point.status !== "OPEN") continue;
    lines.push(
      `Point ouvert ${point.id} sujet ${point.subjectId ?? "aucun"}: ${point.statement.trim()}`,
    );
  }
  const text = lines.join("\n");
  if (text.length <= 16_000) return text;
  return `${text.slice(0, 16_000)}\n[brief partiel : le Journal contient la suite, cet extrait ne couvre pas tout]`;
}

export async function consolidateInitialProjectContext(input: {
  pilotId: string;
  projectId: string;
  preparationId: string;
  projectName: string;
  intention: string;
  desiredOutcome: string;
  initialScope: string;
  openQuestions: string[];
  previewSummary: string;
  operationId: string;
  /** Rechecked after each provider call, before any durable write. */
  assertStillOwner?: () => Promise<boolean>;
  /** Checked again inside each D4 write transaction. */
  ownerFence?: { operationId: string; ownerToken: string };
}): Promise<ContextConsolidationRecord> {
  const conversation = (
    await db
      .select({ id: conversations.id })
      .from(conversations)
      .where(
        and(
          eq(conversations.preparationId, input.preparationId),
          eq(conversations.ownerPilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  const threadRows = conversation
    ? await db
        .select({
          id: messages.id,
          role: messages.role,
          content: messages.content,
          ordinal: messages.ordinal,
        })
        .from(messages)
        .where(eq(messages.conversationId, conversation.id))
        .orderBy(asc(messages.ordinal))
    : [];
  const thread = selectPreparationThread(threadRows);
  const knowledge = await listProjectKnowledge(input.pilotId, input.projectId);
  const documentRows = await db
    .select({ id: documents.id, title: documents.title })
    .from(documents)
    .where(
      and(eq(documents.preparationId, input.preparationId), eq(documents.ownerPilotId, input.pilotId)),
    );
  const decisionRows = await db
    .select({ id: humanDecisions.id, statement: humanDecisions.statement, state: humanDecisions.state })
    .from(humanDecisions)
    .where(and(eq(humanDecisions.projectId, input.projectId), eq(humanDecisions.pilotId, input.pilotId)));

  const journalView = (bundle: Awaited<ReturnType<typeof listProjectKnowledge>>) => {
    const revisions: Record<string, number> = {};
    const subjectLines = bundle.subjects.map((subject) => {
      const summary = bundle.summariesBySubjectId[subject.id];
      if (summary) revisions[subject.id] = summary.revisionNumber;
      return [
        `- ${subject.id} | ${subject.title}`,
        subject.parentSubjectId ? `  parent: ${subject.parentSubjectId}` : null,
        summary?.summaryMarkdown
          ? `  synthèse actuelle: ${summary.summaryMarkdown.trim()}`
          : "  synthèse actuelle: aucune",
      ]
        .filter(Boolean)
        .join("\n");
    });
    return {
      revisions,
      subjectLines,
      acquisLines: bundle.acquis
        .filter((row) => row.status === "CURRENT")
        .map(
          (row) =>
            `- ${row.id} | ${row.kind} | sujet ${row.subjectId ?? "aucun"} | ${row.statement.trim()}`,
        ),
      openLines: bundle.openPoints
        .filter((row) => row.status === "OPEN")
        .map((row) => `- ${row.id} | sujet ${row.subjectId ?? "aucun"} | ${row.statement.trim()}`),
    };
  };
  let journal = journalView(knowledge);

  const policy = buildCognitivePolicy(
    `Consolidation du contexte ${input.projectName}`,
    undefined,
    { profileHint: "analyse", effortHint: "medium" },
  );
  const readPolicy = {
    ...policy,
    toolAllowlist: [
      "search_project_resources",
      "read_subject_knowledge",
      "read_project_document_revision",
      "search_conversation_history",
      "read_conversation_messages",
    ] as typeof policy.toolAllowlist,
    budgets: {
      ...policy.budgets,
      maxProviderCalls: Math.min(policy.budgets.maxProviderCalls, 6),
      maxD4ToolCalls: 8,
      maxGitToolCalls: 0,
      maxD4CharsReturned: 48_000,
    },
  };
  const segments = packPreparationSegments(thread.messages);
  const allowedIds = new Set(thread.messages.map((row) => row.id));
  const started = Date.now();
  if (segments.length === 0) {
    return {
      ...blankRecord("partial", "NO_PREPARATION_THREAD", "none"),
      providerMode: "unavailable",
      messageCount: threadRows.length,
      durationMs: Date.now() - started,
    };
  }

  const writes = emptyWrites();
  let proposalCount = 0;
  let omittedMessages = 0;
  let coverage: ContextConsolidationRecord["coverage"] = "complete";
  let providerMode: ContextConsolidationRecord["providerMode"] = "unavailable";
  let modelRequested: string | null = null;
  let effortRequested: string | null = null;
  let inputTokens = 0;
  let outputTokens = 0;
  let totalTokens = 0;
  let sawUsage = false;
  let interrupted = false;

  const inventoryFor = () => [
    `Identité: ${input.projectName}`,
    `Intention: ${input.intention || "(non précisée)"}`,
    `Résultat envisagé: ${input.desiredOutcome || "(non précisé)"}`,
    `Périmètre initial: ${input.initialScope || "(non précisé)"}`,
    input.previewSummary ? `Aperçu final: ${input.previewSummary}` : "Aperçu final: (vide)",
    input.openQuestions.length
      ? `Questions présentes dans l'aperçu, à réévaluer et non à recopier mécaniquement:\n- ${input.openQuestions.join("\n- ")}`
      : "Questions présentes dans l'aperçu: aucune",
    journal.subjectLines.length
      ? `Sujets déjà capitalisés:\n${journal.subjectLines.join("\n")}`
      : "Sujets déjà capitalisés: aucun",
    journal.acquisLines.length
      ? `Acquis déjà capitalisés:\n${journal.acquisLines.join("\n")}`
      : "Acquis déjà capitalisés: aucun",
    journal.openLines.length
      ? `Points ouverts D4 déjà capitalisés:\n${journal.openLines.join("\n")}`
      : "Points ouverts D4 déjà capitalisés: aucun",
    documentRows.length
      ? `Documents rattachés (lis le contenu utile avec read_project_document_revision, le titre ne suffit pas):\n- ${documentRows.map((row) => `${row.id} | ${row.title}`).join("\n- ")}`
      : "Documents rattachés: aucun",
    decisionRows.length
      ? `Décisions humaines admissibles:\n- ${decisionRows.map((row) => `${row.state}: ${row.statement.trim()}`).join("\n- ")}`
      : "Décisions humaines admissibles: aucune. N'en crée pas.",
  ];

  const writeFence = input.ownerFence
    ? {
        commandId: "",
        ownerToken: "",
        qualification: input.ownerFence,
      }
    : undefined;

  for (let index = 0; index < segments.length; index += 1) {
    if (index > 0) {
      journal = journalView(await listProjectKnowledge(input.pilotId, input.projectId));
    }
    const segment = segments[index];
    const segmentNote =
      segments.length === 1
        ? "Le fil ci-dessous est complet. Analyse chaque message."
        : `Segment ${index + 1}/${segments.length}. Les autres messages sont analysés dans les autres segments. N'omets pas ceux-ci et ne présente pas ce segment comme tout le fil.`;
    let reply: Awaited<ReturnType<typeof generateNoraReply>>;
    try {
      reply = await generateNoraReply({
        userText: [
          `Le projet « ${input.projectName} » vient d'être créé.`,
          "Consolide son contexte initial à partir de l'intégralité des échanges de préparation.",
          segmentNote,
          "Émets des intents QUALIFIED d4.record_knowledge, et seulement ceux-là :",
          "- SUBJECT : statement = synthèse rédigée du sujet, distincte du titre. subjectTitle = titre court. Plusieurs sujets et des sous-sujets sont possibles dans le même travail lorsque la matière le justifie. Un sujet unique reste juste si la matière est simple. subjectId pour enrichir un sujet existant. parentSubjectId pour un enfant, y compris un parent proposé dans le même travail. Ne force ni le nombre ni la profondeur.",
          "- ACQUIS : connaissance significative, identifiable, réutilisable et sourcée. Elle est distincte de la synthèse. N'enfouis pas une information utile uniquement dans la synthèse. Une information équivalente à un acquis existant l'enrichit ou le remplace via supersedesAcquisId. Une déclaration du Pilote reste hypothesized tant qu'aucune source indépendante ne la vérifie. Une décision humaine applicable n'est pas une déclaration à rétrograder faute de source externe.",
          "- OPEN_POINT : question encore ouverte à la fin de la préparation. Réévalue les questions de l'aperçu : celles qui restent significatives deviennent des OPEN_POINT. Ne les recopie pas mécaniquement, et n'omets pas une question encore ouverte. Ne rouvre pas une question déjà résolue. revisesOpenPointId pour reformuler un point existant sans le fermer. resolvesOpenPointId seulement si une source du fil le résout entièrement. Une réponse partielle laisse la question ouverte.",
          "- sourceMessageIds : les identifiants msg_* réellement constitutifs de CETTE proposition. Un acquis peut citer plusieurs messages. N'utilise pas un seul message comme source de toutes les connaissances. N'invente aucun identifiant.",
          "Le nombre de sujets et d'acquis n'est pas imposé. N'invente aucune décision humaine et n'ouvre aucun cycle.",
          "N'assemble pas une synthèse en juxtaposant les acquis. Si une information manque, conserve-la comme point ouvert.",
          "Si une évolution rend la synthèse d'un sujet parent actuellement fausse, révise ce parent. Ne réécris pas chaque parent à chaque segment et ne concatène pas les synthèses enfants dans le parent.",
          "Si un document est nécessaire, lis-le. Le titre ne remplace pas son contenu.",
          "Un message long se lit jusqu'au bout. Une information en fin de message compte autant qu'une information au début.",
        ].join("\n"),
        contextSnippets: [
          ...inventoryFor(),
          `Fil de préparation:\n${segment.map((row) => renderPreparationMessage(row)).join("\n")}`,
        ],
        policyOverride: readPolicy,
        toolScope: {
          pilotId: input.pilotId,
          preparationId: input.preparationId,
          operationId: input.operationId,
        },
      });
    } catch {
      coverage = "limited";
      omittedMessages = segments.slice(index).reduce((sum, part) => sum + part.length, 0);
      interrupted = true;
      if (writes.durable === 0 && proposalCount === 0) {
        return {
          ...blankRecord("failed", "PROVIDER_UNAVAILABLE", "limited"),
          messageCount: thread.messages.length,
          omittedMessages,
          durationMs: Date.now() - started,
        };
      }
      break;
    }

    providerMode =
      reply.mode === "openai-agents-sdk-live" && reply.status === "COMPLETE"
        ? "live"
        : reply.mode === "deterministic-fixture" || reply.mode === "provider-simulated"
          ? "substituted"
          : "unavailable";
    modelRequested = reply.modelRequested ?? modelRequested;
    effortRequested = reply.effortRequested ?? effortRequested;
    if (reply.usage) {
      sawUsage = true;
      inputTokens += reply.usage.inputTokens ?? 0;
      outputTokens += reply.usage.outputTokens ?? 0;
      totalTokens += reply.usage.totalTokens ?? 0;
    }
    if (providerMode !== "live") {
      coverage = "limited";
      omittedMessages = segments.slice(index).reduce((sum, part) => sum + part.length, 0);
      interrupted = true;
      break;
    }

    const proposals = extractKnowledgeProposals(reply.qualification).map((proposal) => ({
      ...proposal,
      sourceMessageIds: retainAuthorizedSourceIds(proposal.sourceMessageIds, allowedIds),
    }));
    proposalCount += proposals.length;
    if (proposals.length === 0) continue;
    if (input.assertStillOwner && !(await input.assertStillOwner())) {
      coverage = "limited";
      omittedMessages = segments.slice(index).reduce((sum, part) => sum + part.length, 0);
      const brief = writes.durable > 0 ? await knowledgeBrief(input.pilotId, input.projectId) : "";
      return {
        status: writes.durable > 0 ? "partial" : "failed",
        coverage,
        providerMode,
        reason: "OWNERSHIP_LOST",
        writes,
        proposalCount,
        messageCount: thread.messages.length,
        omittedMessages,
        modelRequested,
        effortRequested,
        durationMs: Date.now() - started,
        usage: sawUsage
          ? { inputTokens, outputTokens, totalTokens }
          : null,
        contextBrief: brief,
        humanDecisionCreated: false,
      };
    }
    const capitalised = await maybeCapitalizeFromExchange(input.pilotId, input.preparationId, {
      userText: "Consolidation initiale du contexte projet",
      assistantText: reply.content || "",
      generationId: segments.length === 1 ? `consol:${input.operationId}` : `consol:${input.operationId}:s${index + 1}`,
      userMessageId: segment[0].id,
      citedSourcesOnly: true,
      allowedMessageIds: [...allowedIds],
      proposals,
      turnFence: writeFence,
      summaryRevisionBySubjectId: journal.revisions,
    });
    if (capitalised.humanDecisionCreated) {
      return {
        ...blankRecord("failed", "HUMAN_DECISION_FORBIDDEN", coverage),
        providerMode,
        proposalCount,
        messageCount: thread.messages.length,
        omittedMessages,
        modelRequested,
        effortRequested,
        durationMs: Date.now() - started,
      };
    }
    for (const row of capitalised.capitalisations) {
      if (row.status !== "AVAILABLE") continue;
      writes.durable += 1;
      if (row.kind === "subject") writes.subjects += 1;
      else if (row.kind === "subject_summary") writes.summaries += 1;
      else if (row.kind === "acquis") writes.acquis += 1;
      else if (row.kind === "open_point") writes.openPoints += 1;
    }
  }

  if (segments.length > 1 && !interrupted && providerMode === "live") {
    journal = journalView(await listProjectKnowledge(input.pilotId, input.projectId));
    const messageIndex = thread.messages
      .map((row) => `${row.id} | ${row.role} | ordinal ${row.ordinal} | ${row.content.length} caractères`)
      .join("\n");
    try {
      const reply = await generateNoraReply({
        userText: [
          `Les ${segments.length} segments du fil de « ${input.projectName} » ont été lus.`,
          "Réconcilie les connaissances déjà écrites. Ne relis pas le fil en entier : l'index donne les identifiants, le Journal donne l'état courant.",
          "Corrige une information devenue fausse, retire un doublon par supersedesAcquisId, révise une synthèse parent devenue inexacte, et reformule un point ouvert partiellement répondu sans le fermer.",
          "N'émets une proposition que si le Journal courant doit changer. Zéro proposition est un résultat valide.",
        ].join("\n"),
        contextSnippets: [
          ...inventoryFor(),
          `Index des messages:\n${messageIndex}`,
        ],
        policyOverride: readPolicy,
        toolScope: {
          pilotId: input.pilotId,
          preparationId: input.preparationId,
          operationId: input.operationId,
        },
      });
      if (reply.mode !== "openai-agents-sdk-live") {
        coverage = "limited";
        interrupted = true;
      } else if (input.assertStillOwner && !(await input.assertStillOwner())) {
        coverage = "limited";
        const brief = writes.durable > 0 ? await knowledgeBrief(input.pilotId, input.projectId) : "";
        return {
          status: writes.durable > 0 ? "partial" : "failed",
          coverage,
          providerMode,
          reason: "OWNERSHIP_LOST",
          writes,
          proposalCount,
          messageCount: thread.messages.length,
          omittedMessages,
          modelRequested,
          effortRequested,
          durationMs: Date.now() - started,
          usage: sawUsage ? { inputTokens, outputTokens, totalTokens } : null,
          contextBrief: brief,
          humanDecisionCreated: false,
        };
      } else {
        const proposals = extractKnowledgeProposals(reply.qualification).map((proposal) => ({
          ...proposal,
          sourceMessageIds: retainAuthorizedSourceIds(proposal.sourceMessageIds, allowedIds),
        }));
        proposalCount += proposals.length;
        if (proposals.length > 0) {
          const capitalised = await maybeCapitalizeFromExchange(input.pilotId, input.preparationId, {
            userText: "Réconciliation de la consolidation initiale",
            assistantText: reply.content || "",
            generationId: `consol:${input.operationId}:reconcile`,
            userMessageId: thread.messages[0]?.id ?? input.operationId,
            citedSourcesOnly: true,
            allowedMessageIds: [...allowedIds],
            proposals,
            turnFence: writeFence,
            summaryRevisionBySubjectId: journal.revisions,
          });
          if (capitalised.ownershipLost) {
            coverage = "limited";
            const brief = writes.durable > 0 ? await knowledgeBrief(input.pilotId, input.projectId) : "";
            return {
              status: writes.durable > 0 ? "partial" : "failed",
              coverage,
              providerMode,
              reason: "OWNERSHIP_LOST",
              writes,
              proposalCount,
              messageCount: thread.messages.length,
              omittedMessages,
              modelRequested,
              effortRequested,
              durationMs: Date.now() - started,
              usage: sawUsage ? { inputTokens, outputTokens, totalTokens } : null,
              contextBrief: brief,
              humanDecisionCreated: false,
            };
          }
          for (const row of capitalised.capitalisations) {
            if (row.status !== "AVAILABLE") continue;
            writes.durable += 1;
            if (row.kind === "subject") writes.subjects += 1;
            else if (row.kind === "subject_summary") writes.summaries += 1;
            else if (row.kind === "acquis") writes.acquis += 1;
            else if (row.kind === "open_point") writes.openPoints += 1;
          }
        }
      }
    } catch {
      coverage = "limited";
      interrupted = true;
    }
  }

  const decision = resolveConsolidationStatus({
    providerMode,
    coverage,
    proposalCount,
    durableWrites: writes.durable,
  });
  const reason =
    interrupted && providerMode === "live" && coverage === "limited"
      ? "COVERAGE_LIMITED"
      : decision.reason;
  const brief =
    writes.durable > 0 || knowledge.subjects.length > 0 || knowledge.acquis.length > 0
      ? await knowledgeBrief(input.pilotId, input.projectId)
      : "";
  return {
    status: decision.status,
    coverage,
    providerMode,
    reason,
    writes,
    proposalCount,
    messageCount: thread.messages.length,
    omittedMessages,
    modelRequested,
    effortRequested,
    durationMs: Date.now() - started,
    usage: sawUsage ? { inputTokens, outputTokens, totalTokens } : null,
    contextBrief: brief,
    humanDecisionCreated: false,
  };
}
