import { beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  conversations,
  governanceRestrictions,
  humanDecisions,
  knowledgeAcquis,
  knowledgeSubjectEvents,
  messages,
  pilots,
  preparations,
} from "@/db/schema";
import { newId } from "@/lib/ids";
import {
  capitalizeAcquis,
  maybeCapitalizeFromExchange,
  reconstituteConfirmedD4Effects,
  selectRelevantKnowledgeContext,
} from "@/domains/knowledge/service";
import { getJournalProjection } from "@/domains/knowledge/journal";
import { loadKnowledgeRelationStates } from "@/domains/knowledge/knowledge-relations";
import { savePreparationDocument } from "@/domains/document/service";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";

async function seedPilot(label: string) {
  const id = newId("pilot");
  await db.insert(pilots).values({ id, displayName: label, githubUserId: `gh-${id}` });
  return id;
}

async function seedLinkedProject(pilotId: string, name: string) {
  const prep = await openOrCreatePreparation(pilotId);
  await updatePreview(pilotId, prep.id, name, "Cycle de vie des relations");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0];
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: refreshed.creationRevision,
    projectName: name,
    previewSummary: "Cycle de vie des relations",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED" && created.status !== "ALREADY_CREATED") {
    throw new Error(`project create failed: ${created.status}`);
  }
  return { prep, projectId: created.projectId! };
}

async function seedMessage(pilotId: string, preparationId: string, projectId: string, content: string) {
  const conversationId = newId("conv");
  const messageId = newId("msg");
  await db.insert(conversations).values({
    id: conversationId,
    preparationId,
    projectId,
    ownerPilotId: pilotId,
  });
  await db.insert(messages).values({
    id: messageId,
    conversationId,
    role: "user",
    content,
    status: "COMPLETE",
    ordinal: 1,
  });
  return messageId;
}

describe("knowledge relation lifecycle (PG)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) {
      throw new Error("refusing lifecycle tests outside sfia_next_e2e");
    }
    delete process.env.OPENAI_API_KEY;
  });

  async function openPair(pilotId: string, prepId: string) {
    const title = `Circuit ${newId("t").slice(-6)}`;
    const created = await maybeCapitalizeFromExchange(pilotId, prepId, {
      userText: "Deux règles incompatibles.",
      assistantText: "Contradiction ouverte.",
      generationId: `gen-open-${newId("g")}`,
      userMessageId: "msg-open",
      assistantMessageId: "msg-open-nora",
      proposals: [
        {
          intentId: "subj",
          kind: "SUBJECT",
          statement: "Le circuit unique du siège porte deux règles qui ne peuvent pas coexister.",
          epistemic: "recommended",
          subjectTitle: title,
          continuityReason: "création",
        },
        {
          intentId: "left",
          kind: "ACQUIS",
          statement: "Le siège impose une validation financière avant tout engagement.",
          epistemic: "hypothesized",
          subjectTitle: title,
          continuityReason: "gauche",
        },
      ],
    });
    const subjectId = created.capitalisations.find((row) => row.kind === "subject")!.id!;
    const leftId = created.capitalisations.find((row) => row.kind === "acquis")!.id!;
    const second = await maybeCapitalizeFromExchange(pilotId, prepId, {
      userText: "Seconde règle.",
      assistantText: "Relation.",
      generationId: `gen-open2-${newId("g")}`,
      userMessageId: "msg-open-2",
      assistantMessageId: "msg-open-2-nora",
      proposals: [
        {
          intentId: "right",
          kind: "ACQUIS",
          statement: "Le siège interdit toute validation financière avant l'engagement.",
          epistemic: "hypothesized",
          subjectId,
          continuityReason: "droite",
          materialContradiction: {
            leftRef: leftId,
            rightRef: "right",
            reason: "Le même circuit ne peut pas imposer et interdire la validation financière.",
            disposition: "OPEN",
          },
        },
      ],
    });
    expect(second.capitalisations.find((row) => row.kind === "knowledge_relation")?.status).toBe(
      "AVAILABLE",
    );
    return { subjectId, leftId, title };
  }

  it("QA-C01 QA-C02 QA-C03 QA-C04 QA-C05 resolution follows an explicit source", async () => {
    const pilotId = await seedPilot("QA-C-resolve");
    const { prep, projectId } = await seedLinkedProject(pilotId, "Résolution");
    const messageId = await seedMessage(
      pilotId,
      prep.id,
      projectId,
      "Le Pilote retient la validation financière avant l'engagement, après lecture du règlement.",
    );
    const incidental = await seedMessage(
      pilotId,
      prep.id,
      projectId,
      "On verra le calendrier plus tard, sans trancher le circuit.",
    );
    await openPair(pilotId, prep.id);
    let projection = await getJournalProjection(pilotId, projectId);
    expect(projection.contradictions).toHaveLength(1);
    const pair = projection.contradictions[0]!;
    const decisionsBefore = await db
      .select({ id: humanDecisions.id })
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, projectId));
    const restrictionsBefore = await db
      .select({ id: governanceRestrictions.id })
      .from(governanceRestrictions)
      .where(eq(governanceRestrictions.projectId, projectId));

    const bare = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Je considère que c'est tranché.",
      assistantText: "Sans source.",
      generationId: "gen-c01",
      userMessageId: messageId,
      assistantMessageId: "msg-c01-nora",
      proposals: [
        {
          intentId: "bare",
          kind: "RELATION",
          statement: "Résolution annoncée sans source constitutive.",
          epistemic: "hypothesized",
          materialContradiction: {
            leftRef: pair.leftAcquisId,
            rightRef: pair.rightAcquisId,
            reason: "Résolution annoncée sans source constitutive.",
            disposition: "RESOLVED",
            resolutionProof: "Nora estime que la question est close.",
            resolutionQualification: "FACTUAL",
          },
        },
      ],
    });
    expect(bare.capitalisations.find((row) => row.intentId === "bare")?.status).toBe("FAILED");
    expect(bare.capitalisations.find((row) => row.intentId === "bare")?.reason).toBe(
      "RELATION_RESOLUTION_SOURCE_REQUIRED",
    );

    const notResolutive = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Message présent mais non résolutif.",
      assistantText: "Qualification limitée.",
      generationId: "gen-c02",
      userMessageId: incidental,
      assistantMessageId: "msg-c02-nora",
      proposals: [
        {
          intentId: "soft",
          kind: "RELATION",
          statement: "Le message existe mais ne tranche pas la règle.",
          epistemic: "limited",
          materialContradiction: {
            leftRef: pair.leftAcquisId,
            rightRef: pair.rightAcquisId,
            reason: "Le message existe mais ne tranche pas la règle.",
            disposition: "RESOLVED",
            resolutionQualification: "NOT_RESOLUTIVE",
            resolutionSourceIds: [incidental],
            resolutionProof: "Le message parle du calendrier, pas du circuit.",
          },
        },
      ],
    });
    expect(notResolutive.capitalisations.find((row) => row.intentId === "soft")?.reason).toBe(
      "RELATION_RESOLUTION_NOT_QUALIFIED",
    );

    const authority = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Conflit de décision.",
      assistantText: "Pas une clôture D4.",
      generationId: "gen-c04",
      userMessageId: messageId,
      assistantMessageId: "msg-c04-nora",
      proposals: [
        {
          intentId: "authority",
          kind: "RELATION",
          statement: "Le conflit oppose deux décisions du Pilote.",
          epistemic: "hypothesized",
          materialContradiction: {
            leftRef: pair.leftAcquisId,
            rightRef: pair.rightAcquisId,
            reason: "Le conflit oppose deux décisions du Pilote.",
            disposition: "RESOLVED",
            resolutionQualification: "AUTHORITY",
            resolutionSourceIds: [messageId],
            resolutionProof: "Une décision humaine serait nécessaire pour trancher.",
          },
        },
      ],
    });
    expect(authority.capitalisations.find((row) => row.intentId === "authority")?.reason).toBe(
      "RELATION_AUTHORITY_REQUIRES_D6",
    );

    const foreign = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Source inventée.",
      assistantText: "Refus.",
      generationId: "gen-c05",
      userMessageId: messageId,
      assistantMessageId: "msg-c05-nora",
      proposals: [
        {
          intentId: "foreign",
          kind: "RELATION",
          statement: "Source absente du projet.",
          epistemic: "established",
          materialContradiction: {
            leftRef: pair.leftAcquisId,
            rightRef: pair.rightAcquisId,
            reason: "Source absente du projet.",
            disposition: "RESOLVED",
            resolutionQualification: "FACTUAL",
            resolutionSourceIds: ["msg_not_in_this_project"],
            resolutionProof: "Une source inexistante ne peut pas clore la relation.",
          },
        },
      ],
    });
    expect(foreign.capitalisations.find((row) => row.intentId === "foreign")?.reason).toBe(
      "RELATION_RESOLUTION_SOURCE_UNVERIFIED",
    );
    projection = await getJournalProjection(pilotId, projectId);
    expect(projection.contradictions).toHaveLength(1);

    const closed = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "La source lue tranche.",
      assistantText: "Résolution factuelle.",
      generationId: "gen-c03",
      userMessageId: incidental,
      assistantMessageId: "msg-c03-nora",
      proposals: [
        {
          intentId: "close",
          kind: "RELATION",
          statement: "Le règlement cité retient la validation financière préalable.",
          epistemic: "hypothesized",
          materialContradiction: {
            leftRef: pair.leftAcquisId,
            rightRef: pair.rightAcquisId,
            reason: "Le règlement cité retient la validation financière préalable.",
            disposition: "RESOLVED",
            resolutionQualification: "FACTUAL",
            resolutionSourceIds: [messageId],
            resolutionProof: "Le message lu retient la validation financière avant l'engagement.",
          },
        },
      ],
    });
    expect(closed.capitalisations.find((row) => row.intentId === "close")?.status).toBe("AVAILABLE");
    projection = await getJournalProjection(pilotId, projectId);
    expect(projection.contradictions).toHaveLength(0);
    const events = await db
      .select({ eventType: knowledgeSubjectEvents.eventType })
      .from(knowledgeSubjectEvents)
      .where(eq(knowledgeSubjectEvents.subjectId, pair.subjectId!));
    expect(events.some((row) => row.eventType === "KNOWLEDGE_RELATION_ASSERTED")).toBe(true);
    expect(events.some((row) => row.eventType === "KNOWLEDGE_RELATION_RESOLVED")).toBe(true);
    const decisionsAfter = await db
      .select({ id: humanDecisions.id })
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, projectId));
    const restrictionsAfter = await db
      .select({ id: governanceRestrictions.id })
      .from(governanceRestrictions)
      .where(eq(governanceRestrictions.projectId, projectId));
    expect(decisionsAfter).toHaveLength(decisionsBefore.length);
    expect(restrictionsAfter).toHaveLength(restrictionsBefore.length);
  });

  it("QA-C06 QA-C10 QA-C11 a later wave reuses a confirmed acquis and the relation stays readable", async () => {
    const pilotId = await seedPilot("QA-C-wave");
    const { prep, projectId } = await seedLinkedProject(pilotId, "Vagues");
    const first = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Première vague.",
      assistantText: "Acquis créé.",
      generationId: "gen-wave-1",
      userMessageId: "msg-wave-1",
      assistantMessageId: "msg-wave-1-nora",
      proposals: [
        {
          intentId: "subj",
          kind: "SUBJECT",
          statement: "Les effectifs par ville restent des connaissances distinctes et compatibles.",
          epistemic: "recommended",
          subjectTitle: "Effectifs par ville",
          continuityReason: "création",
        },
        {
          intentId: "paris",
          kind: "ACQUIS",
          statement: "Paris compte 150 collaborateurs dans cet établissement.",
          epistemic: "hypothesized",
          subjectTitle: "Effectifs par ville",
          continuityReason: "paris",
        },
      ],
    });
    const subjectId = first.capitalisations.find((row) => row.kind === "subject")!.id!;
    const parisId = first.capitalisations.find((row) => row.intentId === "paris")!.id!;
    const confirmed = new Map([["paris", parisId]]);
    const second = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Vague suivante.",
      assistantText: "Relation vers l'acquis confirmé.",
      generationId: "gen-wave-2",
      userMessageId: "msg-wave-2",
      assistantMessageId: "msg-wave-2-nora",
      priorConfirmedAcquisByIntent: confirmed,
      proposals: [
        {
          intentId: "lyon",
          kind: "ACQUIS",
          statement: "Lyon compte 200 collaborateurs dans cet autre établissement.",
          epistemic: "hypothesized",
          subjectId,
          continuityReason: "lyon",
          materialContradiction: {
            leftRef: "paris",
            rightRef: "lyon",
            reason: "Ce rapprochement est une erreur de test : les villes sont compatibles, la relation doit quand même résoudre l'identifiant.",
            disposition: "OPEN",
          },
        },
      ],
    });
    expect(second.capitalisations.find((row) => row.kind === "knowledge_relation")?.status).toBe(
      "AVAILABLE",
    );
    const found = await reconstituteConfirmedD4Effects(pilotId, prep.id, {
      generationId: "gen-wave-2",
      userMessageId: "msg-wave-1",
    });
    expect(found.capitalisation.some((row) => row.kind === "knowledge_relation")).toBe(true);
    const otherGeneration = await reconstituteConfirmedD4Effects(pilotId, prep.id, {
      generationId: "gen-other",
      userMessageId: "msg-wave-2",
    });
    expect(otherGeneration.capitalisation.some((row) => row.kind === "knowledge_relation")).toBe(false);

    const context = await selectRelevantKnowledgeContext(pilotId, prep.id, "effectifs", {
      projectId,
      preferredSubjectIds: [subjectId],
    });
    expect(context.snippets.some((line) => line.startsWith("CONTRADICTION_OUVERTE["))).toBe(true);
  });

  it("QA-C13 QA-C14 QA-C16 concurrent supersession stays coherent and does not resolve a relation", async () => {
    const pilotId = await seedPilot("QA-C-race");
    const { prep, projectId } = await seedLinkedProject(pilotId, "Concurrence");
    const created = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Base.",
      assistantText: "Deux acquis.",
      generationId: "gen-race-1",
      userMessageId: "msg-race-1",
      assistantMessageId: "msg-race-1-nora",
      proposals: [
        {
          intentId: "subj",
          kind: "SUBJECT",
          statement: "Un effectif de référence peut être corrigé explicitement, pas deux fois à la fois.",
          epistemic: "recommended",
          subjectTitle: "Effectif de référence",
          continuityReason: "création",
        },
        {
          intentId: "base",
          kind: "ACQUIS",
          statement: "Le site de référence compte 100 collaborateurs.",
          epistemic: "hypothesized",
          subjectTitle: "Effectif de référence",
          continuityReason: "base",
        },
        {
          intentId: "other",
          kind: "ACQUIS",
          statement: "Le site de référence n'a aucun collaborateur recensé.",
          epistemic: "hypothesized",
          subjectTitle: "Effectif de référence",
          continuityReason: "autre",
        },
      ],
    });
    const subjectId = created.capitalisations.find((row) => row.kind === "subject")!.id!;
    const baseId = created.capitalisations.find((row) => row.intentId === "base")!.id!;
    const otherId = created.capitalisations.find((row) => row.intentId === "other")!.id!;
    const [first, second] = await Promise.all([
      capitalizeAcquis(pilotId, prep.id, {
        statement: "Le site de référence compte 110 collaborateurs après le premier recomptage.",
        kind: "HYPOTHESIS",
        subjectId,
        supersedesAcquisId: baseId,
        provenance: { sourceKind: "message", sourceId: "msg-race-a", epistemic: "hypothesized" },
      }),
      capitalizeAcquis(pilotId, prep.id, {
        statement: "Le site de référence compte 120 collaborateurs après le second recomptage.",
        kind: "HYPOTHESIS",
        subjectId,
        supersedesAcquisId: baseId,
        provenance: { sourceKind: "message", sourceId: "msg-race-b", epistemic: "hypothesized" },
      }),
    ]);
    const outcomes = [first.status, second.status].sort();
    expect(outcomes).toEqual(["AVAILABLE", "FAILED"]);
    expect([first, second].find((row) => row.status === "FAILED")?.reason).toBe("SUPERSEDES_NOT_CURRENT");
    const { admitMaterialContradiction } = await import("@/domains/knowledge/knowledge-relations");
    const survivor = [first, second].find((row) => row.status === "AVAILABLE");
    expect(survivor && "acquisId" in survivor).toBe(true);
    await Promise.all([
      admitMaterialContradiction({
        pilotId,
        preparationId: prep.id,
        projectId,
        generationId: "gen-race-rel",
        proposal: {
          leftRef: baseId,
          rightRef: otherId,
          reason: "Tentative concurrente pendant le remplacement de l'acquis.",
          disposition: "OPEN",
        },
        provenance: { sourceKind: "nora", generationId: "gen-race-rel", epistemic: "hypothesized" },
        intentToAcquisId: new Map(),
      }),
      capitalizeAcquis(pilotId, prep.id, {
        statement: "Le site de référence compte 130 collaborateurs après un troisième recomptage.",
        kind: "HYPOTHESIS",
        subjectId,
        supersedesAcquisId: survivor && "acquisId" in survivor ? survivor.acquisId : baseId,
        provenance: { sourceKind: "message", sourceId: "msg-race-c", epistemic: "hypothesized" },
      }),
    ]);
    const projection = await getJournalProjection(pilotId, projectId);
    const states = await loadKnowledgeRelationStates(
      pilotId,
      [prep.id],
      projection.knowledge.acquis,
    );
    expect(states.every((state) => state.disposition !== "RESOLVED" || state.currency === "HISTORICAL")).toBe(
      true,
    );
    expect(states.filter((state) => state.disposition === "OPEN").every((state) => state.currency !== "CURRENT" || state.leftAcquisId !== baseId)).toBe(
      true,
    );
    const base = projection.knowledge.acquis.find((row) => row.id === baseId);
    expect(base?.status).toBe("SUPERSEDED");
  });

  it("QA-R01 QA-R04 QA-R05 a Nora message or Nora document cannot close a relation", async () => {
    const pilotId = await seedPilot("QA-R-source");
    const { prep, projectId } = await seedLinkedProject(pilotId, "Provenance");
    const pilotMessageId = await seedMessage(
      pilotId,
      prep.id,
      projectId,
      "Le règlement du siège retient la validation financière préalable.",
    );
    const conversationId = (
      await db
        .select({ conversationId: messages.conversationId })
        .from(messages)
        .where(eq(messages.id, pilotMessageId))
    )[0]!.conversationId;
    const noraMessageId = newId("msg");
    await db.insert(messages).values({
      id: noraMessageId,
      conversationId,
      role: "assistant",
      content: "Je recommande de retenir la validation financière, sans pièce indépendante.",
      status: "COMPLETE",
      ordinal: 2,
    });
    await openPair(pilotId, prep.id);
    const projection = await getJournalProjection(pilotId, projectId);
    const pair = projection.contradictions[0]!;

    const noraMessage = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Peux-tu trancher ?",
      assistantText: "Ma recommandation ne constitue pas la preuve.",
      generationId: `gen-r01-${newId("g")}`,
      userMessageId: pilotMessageId,
      assistantMessageId: noraMessageId,
      proposals: [
        {
          intentId: "nora-msg",
          kind: "RELATION",
          statement: "La recommandation de Nora ne constitue pas une preuve indépendante.",
          epistemic: "recommended",
          materialContradiction: {
            leftRef: pair.leftAcquisId,
            rightRef: pair.rightAcquisId,
            reason: "La recommandation de Nora ne constitue pas une preuve indépendante.",
            disposition: "RESOLVED",
            resolutionQualification: "FACTUAL",
            resolutionSourceIds: [noraMessageId],
            resolutionProof: "Nora recommande la validation financière préalable.",
          },
        },
      ],
    });
    expect(noraMessage.capitalisations.find((row) => row.intentId === "nora-msg")?.reason).toBe(
      "RELATION_RESOLUTION_SOURCE_NOT_INDEPENDENT",
    );

    const derived = await savePreparationDocument(
      pilotId,
      prep.id,
      "Synthèse Nora",
      "# Synthèse\n\nNora recommande la validation financière sans pièce primaire.",
      undefined,
      {
        correlationKey: `derived-${newId("k")}`,
        provenance: { sourceKind: "nora", contributionKind: "nora_analysis" },
      },
    );
    expect(derived.status).toBe("AVAILABLE");
    if (derived.status !== "AVAILABLE") return;
    const derivedAttempt = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "La synthèse suffit-elle ?",
      assistantText: "Non.",
      generationId: `gen-r05-${newId("g")}`,
      userMessageId: pilotMessageId,
      assistantMessageId: noraMessageId,
      proposals: [
        {
          intentId: "derived",
          kind: "RELATION",
          statement: "Une synthèse de Nora ne remplace pas la pièce primaire.",
          epistemic: "recommended",
          materialContradiction: {
            leftRef: pair.leftAcquisId,
            rightRef: pair.rightAcquisId,
            reason: "Une synthèse de Nora ne remplace pas la pièce primaire.",
            disposition: "RESOLVED",
            resolutionQualification: "FACTUAL",
            resolutionSourceIds: [derived.revisionId],
            resolutionProof: "La synthèse recommande la validation sans citer de pièce primaire.",
          },
        },
      ],
    });
    expect(derivedAttempt.capitalisations.find((row) => row.intentId === "derived")?.reason).toBe(
      "RELATION_RESOLUTION_SOURCE_DERIVED",
    );

    const unknown = await savePreparationDocument(
      pilotId,
      prep.id,
      "Pièce sans provenance",
      "# Pièce\n\nAucun producteur n'est identifié.",
      undefined,
      { correlationKey: `unknown-${newId("k")}` },
    );
    expect(unknown.status).toBe("AVAILABLE");
    if (unknown.status !== "AVAILABLE") return;
    const unknownAttempt = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Une pièce sans provenance suffit-elle ?",
      assistantText: "Non.",
      generationId: `gen-r-unknown-${newId("g")}`,
      userMessageId: pilotMessageId,
      assistantMessageId: noraMessageId,
      proposals: [
        {
          intentId: "unknown-source",
          kind: "RELATION",
          statement: "Une révision sans provenance établie ne clôt pas la contradiction.",
          epistemic: "recommended",
          materialContradiction: {
            leftRef: pair.leftAcquisId,
            rightRef: pair.rightAcquisId,
            reason: "Une révision sans provenance établie ne clôt pas la contradiction.",
            disposition: "RESOLVED",
            resolutionQualification: "FACTUAL",
            resolutionSourceIds: [unknown.revisionId],
            resolutionProof: "La pièce existe mais son producteur n'est pas établi.",
          },
        },
      ],
    });
    expect(unknownAttempt.capitalisations.find((row) => row.intentId === "unknown-source")?.reason).toBe(
      "RELATION_RESOLUTION_SOURCE_UNKNOWN",
    );

    const primary = await savePreparationDocument(
      pilotId,
      prep.id,
      "Règlement du siège",
      "# Règlement\n\nLa validation financière précède l'engagement.",
      undefined,
      {
        correlationKey: `primary-${newId("k")}`,
        provenance: { sourceKind: "message", sourceId: pilotMessageId },
      },
    );
    expect(primary.status).toBe("AVAILABLE");
    if (primary.status !== "AVAILABLE") return;
    const sourced = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Le règlement tranche.",
      assistantText: "La révision citée est admissible.",
      generationId: `gen-r04-${newId("g")}`,
      userMessageId: pilotMessageId,
      assistantMessageId: noraMessageId,
      proposals: [
        {
          intentId: "primary",
          kind: "RELATION",
          statement: "Le règlement du siège retient la validation financière préalable.",
          epistemic: "hypothesized",
          materialContradiction: {
            leftRef: pair.leftAcquisId,
            rightRef: pair.rightAcquisId,
            reason: "Le règlement du siège retient la validation financière préalable.",
            disposition: "RESOLVED",
            resolutionQualification: "FACTUAL",
            resolutionSourceIds: [primary.revisionId],
            resolutionProof: "La révision du règlement retient la validation financière avant l'engagement.",
          },
        },
      ],
    });
    expect(sourced.capitalisations.find((row) => row.intentId === "primary")?.status).toBe(
      "AVAILABLE",
    );
    const after = await getJournalProjection(pilotId, projectId);
    expect(after.contradictions).toHaveLength(0);
    const states = await loadKnowledgeRelationStates(pilotId, [prep.id], after.knowledge.acquis);
    expect(states.some((state) => state.disposition === "RESOLVED")).toBe(true);
  });

  it("a document id uses only its current revision, and a null project id can still be superseded", async () => {
    const pilotId = await seedPilot("QA-doc-head");
    const { prep, projectId } = await seedLinkedProject(pilotId, "Tête documentaire");
    const messageId = await seedMessage(
      pilotId,
      prep.id,
      projectId,
      "Le règlement du siège retient la validation centrale avant l'engagement.",
    );
    await openPair(pilotId, prep.id);
    const projection = await getJournalProjection(pilotId, projectId);
    const pair = projection.contradictions[0]!;
    const older = await savePreparationDocument(
      pilotId,
      prep.id,
      "Règlement versionné",
      "# v1\n\nVersion antérieure du règlement.",
      undefined,
      {
        correlationKey: `older-${newId("k")}`,
        provenance: { sourceKind: "pilot" },
      },
    );
    expect(older.status).toBe("AVAILABLE");
    if (older.status !== "AVAILABLE") return;
    const head = await savePreparationDocument(
      pilotId,
      prep.id,
      "Règlement versionné",
      "# v2\n\nSynthèse Nora sans pièce primaire.",
      older.documentId,
      {
        correlationKey: `head-${newId("k")}`,
        provenance: { sourceKind: "nora", contributionKind: "nora_analysis" },
        baseRevisionId: older.revisionId,
      },
    );
    expect(head.status).toBe("AVAILABLE");
    const byDocument = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Le document tranche.",
      assistantText: "La tête n'est pas une pièce primaire.",
      generationId: `gen-doc-head-${newId("g")}`,
      userMessageId: messageId,
      assistantMessageId: "msg-doc-head-nora",
      proposals: [
        {
          intentId: "by-document",
          kind: "RELATION",
          statement: "La dernière révision du document ne constitue pas une preuve primaire.",
          epistemic: "recommended",
          materialContradiction: {
            leftRef: pair.leftAcquisId,
            rightRef: pair.rightAcquisId,
            reason: "La dernière révision du document ne constitue pas une preuve primaire.",
            disposition: "RESOLVED",
            resolutionQualification: "FACTUAL",
            resolutionSourceIds: [older.documentId],
            resolutionProof: "La tête du document est une synthèse, pas le règlement initial.",
          },
        },
      ],
    });
    expect(byDocument.capitalisations.find((row) => row.intentId === "by-document")?.reason).toBe(
      "RELATION_RESOLUTION_SOURCE_DERIVED",
    );

    await db
      .update(knowledgeAcquis)
      .set({ projectId: null })
      .where(eq(knowledgeAcquis.id, pair.leftAcquisId));
    const replaced = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Correction de l'acquis historique.",
      assistantText: "Remplacement sans promotion factuelle.",
      generationId: `gen-sup-${newId("g")}`,
      userMessageId: messageId,
      assistantMessageId: "msg-sup-nora",
      proposals: [
        {
          intentId: "replace-historical",
          kind: "ACQUIS",
          statement: "Le siège impose une validation financière avant tout engagement, règle confirmée.",
          epistemic: "hypothesized",
          subjectId: pair.subjectId!,
          supersedesAcquisId: pair.leftAcquisId,
          continuityReason: "correction",
        },
      ],
    });
    expect(replaced.capitalisations.find((row) => row.intentId === "replace-historical")?.status).toBe(
      "AVAILABLE",
    );
    const prior = (
      await db.select({ status: knowledgeAcquis.status }).from(knowledgeAcquis).where(eq(knowledgeAcquis.id, pair.leftAcquisId))
    )[0];
    expect(prior?.status).toBe("SUPERSEDED");
  });
});
