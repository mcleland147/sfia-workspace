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

const THREAD_BUDGET = 24_000;

export function selectPreparationThread(
  rows: Array<{ id: string; role: string; content: string; ordinal: number }>,
): {
  text: string;
  coverage: "complete" | "limited" | "none";
  omitted: number;
  anchorMessageId: string | null;
} {
  const usable = rows.filter((row) => row.role === "user" || row.role === "assistant");
  if (usable.length === 0) {
    return { text: "", coverage: "none", omitted: 0, anchorMessageId: null };
  }
  const rendered = usable.map((row) => ({
    ...row,
    line: `[${row.role} #${row.ordinal}] ${row.content.trim().slice(0, 4000)}`,
  }));
  const total = rendered.reduce((sum, row) => sum + row.line.length + 1, 0);
  const anchorMessageId = [...rendered].reverse().find((row) => row.role === "user")?.id ?? rendered[rendered.length - 1].id;
  if (total <= THREAD_BUDGET) {
    return {
      text: rendered.map((row) => row.line).join("\n"),
      coverage: "complete",
      omitted: 0,
      anchorMessageId,
    };
  }
  const headBudget = Math.floor(THREAD_BUDGET * 0.35);
  const tailBudget = THREAD_BUDGET - headBudget;
  const head: typeof rendered = [];
  const tail: typeof rendered = [];
  let headSize = 0;
  let tailSize = 0;
  for (const row of rendered) {
    if (headSize + row.line.length + 1 > headBudget) break;
    head.push(row);
    headSize += row.line.length + 1;
  }
  for (let i = rendered.length - 1; i >= 0; i -= 1) {
    const row = rendered[i];
    if (head.some((kept) => kept.id === row.id)) break;
    if (tailSize + row.line.length + 1 > tailBudget) break;
    tail.unshift(row);
    tailSize += row.line.length + 1;
  }
  const kept = new Set([...head, ...tail].map((row) => row.id));
  const omitted = rendered.filter((row) => !kept.has(row.id)).length;
  const text = [
    ...head.map((row) => row.line),
    omitted > 0 ? `[couverture limitée : ${omitted} message(s) intermédiaire(s) non repris dans cette analyse]` : "",
    ...tail.map((row) => row.line),
  ]
    .filter(Boolean)
    .join("\n");
  return { text, coverage: "limited", omitted, anchorMessageId };
}

export function consolidationTrajectorySnippet(brief: string | null | undefined): string {
  const text = brief?.trim() ?? "";
  if (text.length < 40) {
    return "Contexte consolidé: indisponible — ne pas présenter la trajectoire comme fondée sur un journal consolidé.";
  }
  return `Contexte consolidé (résultat durable de l'étape 2, à utiliser pour qualifier la trajectoire):\n${text.slice(0, 4000)}`;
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
      lines.push(`Synthèse: ${summary.summaryMarkdown.trim().slice(0, 700)}`);
    }
  }
  for (const acquis of knowledge.acquis) {
    if (acquis.status !== "CURRENT") continue;
    lines.push(
      `Acquis ${acquis.id} [${acquis.kind}] sujet ${acquis.subjectId ?? "aucun"}: ${acquis.statement.trim().slice(0, 320)}`,
    );
  }
  for (const point of knowledge.openPoints) {
    if (point.status !== "OPEN") continue;
    lines.push(
      `Point ouvert ${point.id} sujet ${point.subjectId ?? "aucun"}: ${point.statement.trim().slice(0, 320)}`,
    );
  }
  return lines.join("\n").slice(0, 6000);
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
    .select({ title: documents.title })
    .from(documents)
    .where(
      and(eq(documents.preparationId, input.preparationId), eq(documents.ownerPilotId, input.pilotId)),
    )
    .limit(12);
  const decisionRows = await db
    .select({ id: humanDecisions.id, statement: humanDecisions.statement, state: humanDecisions.state })
    .from(humanDecisions)
    .where(and(eq(humanDecisions.projectId, input.projectId), eq(humanDecisions.pilotId, input.pilotId)))
    .limit(8);

  const subjectLines = knowledge.subjects.map((subject) => {
    const summary = knowledge.summariesBySubjectId[subject.id];
    return [
      `- ${subject.id} | ${subject.title}`,
      subject.parentSubjectId ? `  parent: ${subject.parentSubjectId}` : null,
      summary?.summaryMarkdown ? `  synthèse actuelle: ${summary.summaryMarkdown.trim().slice(0, 500)}` : "  synthèse actuelle: aucune",
    ]
      .filter(Boolean)
      .join("\n");
  });
  const acquisLines = knowledge.acquis
    .filter((row) => row.status === "CURRENT")
    .map(
      (row) =>
        `- ${row.id} | ${row.kind} | sujet ${row.subjectId ?? "aucun"} | ${row.statement.trim().slice(0, 400)}`,
    );
  const openLines = knowledge.openPoints
    .filter((row) => row.status === "OPEN")
    .map((row) => `- ${row.id} | sujet ${row.subjectId ?? "aucun"} | ${row.statement.trim().slice(0, 400)}`);

  const policy = buildCognitivePolicy(
    `Consolidation du contexte ${input.projectName}`,
    undefined,
    { profileHint: "analyse", effortHint: "medium" },
  );
  const slimPolicy = {
    ...policy,
    toolAllowlist: [] as typeof policy.toolAllowlist,
    budgets: {
      ...policy.budgets,
      maxProviderCalls: Math.min(policy.budgets.maxProviderCalls, 2),
      maxD4ToolCalls: 0,
      maxGitToolCalls: 0,
      maxD4CharsReturned: 0,
    },
  };

  const started = Date.now();
  let reply: Awaited<ReturnType<typeof generateNoraReply>>;
  try {
    reply = await generateNoraReply({
      userText: [
        `Le projet « ${input.projectName} » vient d'être créé.`,
        "Consolide son contexte initial. Relis le fil, l'aperçu et les connaissances déjà capitalisées, puis construis une représentation cohérente.",
        "Émets des intents QUALIFIED d4.record_knowledge, et seulement ceux-là :",
        "- SUBJECT : statement = synthèse rédigée du sujet, distincte du titre. subjectTitle = titre court. subjectId si tu enrichis un sujet existant. parentSubjectId si tu le rattaches à un sujet existant.",
        "- ACQUIS : information établie par les sources, rattachée par subjectId ou subjectTitle. Une déclaration du Pilote reste une hypothèse tant qu'aucune source indépendante ne la vérifie.",
        "- OPEN_POINT : question encore ouverte à la fin de la préparation. Ne rouvre pas une question déjà résolue. resolvesOpenPointId seulement si une source du fil résout un point existant.",
        "Le nombre de sujets n'est pas imposé. N'invente aucune décision humaine et n'ouvre aucun cycle.",
        "N'assemble pas une synthèse en juxtaposant les acquis. Si une information manque, conserve-la comme point ouvert.",
        thread.coverage === "limited"
          ? "La couverture du fil est limitée : les messages signalés comme omis ne font pas partie de ton analyse. Ne présente pas cette consolidation comme complète."
          : "Le fil fourni est celui qui doit être analysé.",
      ].join("\n"),
      contextSnippets: [
        `Identité: ${input.projectName}`,
        `Intention: ${input.intention || "(non précisée)"}`,
        `Résultat envisagé: ${input.desiredOutcome || "(non précisé)"}`,
        `Périmètre initial: ${input.initialScope || "(non précisé)"}`,
        input.previewSummary ? `Aperçu final: ${input.previewSummary.slice(0, 2000)}` : "Aperçu final: (vide)",
        input.openQuestions.length
          ? `Questions présentes dans l'aperçu, à réévaluer et non à recopier mécaniquement:\n- ${input.openQuestions.slice(0, 12).join("\n- ")}`
          : "Questions présentes dans l'aperçu: aucune",
        subjectLines.length ? `Sujets déjà capitalisés:\n${subjectLines.join("\n")}` : "Sujets déjà capitalisés: aucun",
        acquisLines.length ? `Acquis déjà capitalisés:\n${acquisLines.join("\n")}` : "Acquis déjà capitalisés: aucun",
        openLines.length ? `Points ouverts D4 déjà capitalisés:\n${openLines.join("\n")}` : "Points ouverts D4 déjà capitalisés: aucun",
        documentRows.length
          ? `Documents rattachés: ${documentRows.map((row) => row.title).join(" · ")}`
          : "Documents rattachés: aucun",
        decisionRows.length
          ? `Décisions humaines admissibles:\n- ${decisionRows.map((row) => `${row.state}: ${row.statement.trim().slice(0, 240)}`).join("\n- ")}`
          : "Décisions humaines admissibles: aucune. N'en crée pas.",
        thread.text ? `Fil de préparation:\n${thread.text}` : "Fil de préparation: vide",
      ],
      policyOverride: slimPolicy,
    });
  } catch {
    return {
      ...blankRecord("failed", "PROVIDER_UNAVAILABLE", thread.coverage),
      messageCount: threadRows.length,
      omittedMessages: thread.omitted,
      durationMs: Date.now() - started,
    };
  }

  const providerMode =
    reply.mode === "openai-agents-sdk-live" && reply.status === "COMPLETE"
      ? "live"
      : reply.mode === "deterministic-fixture" || reply.mode === "provider-simulated"
        ? "substituted"
        : "unavailable";
  const proposals = providerMode === "live" ? extractKnowledgeProposals(reply.qualification) : [];
  const writes = emptyWrites();
  if (providerMode === "live" && proposals.length > 0 && thread.anchorMessageId) {
    const capitalised = await maybeCapitalizeFromExchange(input.pilotId, input.preparationId, {
      userText: "Consolidation initiale du contexte projet",
      assistantText: (reply.content || "").slice(0, 2000),
      generationId: `consol:${input.operationId}`,
      userMessageId: thread.anchorMessageId,
      proposals,
    });
    if (capitalised.humanDecisionCreated) {
      return {
        ...blankRecord("failed", "HUMAN_DECISION_FORBIDDEN", thread.coverage),
        providerMode,
        proposalCount: proposals.length,
        messageCount: threadRows.length,
        omittedMessages: thread.omitted,
        modelRequested: reply.modelRequested,
        effortRequested: reply.effortRequested,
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

  const decision = resolveConsolidationStatus({
    providerMode,
    coverage: thread.coverage,
    proposalCount: proposals.length,
    durableWrites: writes.durable,
  });
  const brief =
    writes.durable > 0 || knowledge.subjects.length > 0 || knowledge.acquis.length > 0
      ? await knowledgeBrief(input.pilotId, input.projectId)
      : "";
  return {
    status: decision.status,
    coverage: thread.coverage,
    providerMode,
    reason: decision.reason,
    writes,
    proposalCount: proposals.length,
    messageCount: threadRows.length,
    omittedMessages: thread.omitted,
    modelRequested: reply.modelRequested ?? null,
    effortRequested: reply.effortRequested ?? null,
    durationMs: Date.now() - started,
    usage: reply.usage
      ? {
          inputTokens: reply.usage.inputTokens,
          outputTokens: reply.usage.outputTokens,
          totalTokens: reply.usage.totalTokens,
        }
      : null,
    contextBrief: brief,
    humanDecisionCreated: false,
  };
}
