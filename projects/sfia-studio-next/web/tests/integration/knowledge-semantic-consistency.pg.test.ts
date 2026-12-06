import { beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { conversations, humanDecisions, knowledgeAcquis, knowledgeSubjectEvents, messages, pilots, preparations } from "@/db/schema";
import { newId } from "@/lib/ids";
import { capitalizeAcquis, maybeCapitalizeFromExchange, mergeSubjects } from "@/domains/knowledge/service";
import { getCurrentSubjectSummary, getJournalProjection } from "@/domains/knowledge/journal";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";

async function seedPilot(label: string) {
  const id = newId("pilot");
  await db.insert(pilots).values({ id, displayName: label, githubUserId: `gh-${id}` });
  return id;
}

async function seedLinkedProject(pilotId: string, name: string) {
  const prep = await openOrCreatePreparation(pilotId);
  await updatePreview(pilotId, prep.id, name, "Cohérence sémantique");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0];
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: refreshed.creationRevision,
    projectName: name,
    previewSummary: "Cohérence sémantique",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED" && created.status !== "ALREADY_CREATED") {
    throw new Error(`project create failed: ${created.status}`);
  }
  return { prep, projectId: created.projectId! };
}

async function seedMessage(pilotId: string, preparationId: string, projectId: string) {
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
    content: "Le Pilote confirme la règle applicable après vérification du circuit.",
    status: "COMPLETE",
    ordinal: 1,
  });
  return messageId;
}

describe("knowledge semantic consistency (PG)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    delete process.env.OPENAI_API_KEY;
    process.env.STUDIO_LANE = "DEV";
    process.env.STUDIO_E2E = "1";
    if (process.env.DATABASE_URL.includes("sfia_next_e2e")) {
      expect(process.env.DATABASE_URL).toMatch(/\/sfia_next_e2e(?:\?|$)/);
    }
    expect(process.env.DATABASE_URL).not.toMatch(/sfia_next_recette/);
    expect(process.env.DATABASE_URL).not.toMatch(/\/sfia_next_dev(?:\?|$)/);
  });

  it("QA-01 QA-02 compatible constraints coexist and the synthesis is revised", async () => {
    const pilotId = await seedPilot("QA-procura");
    const { prep, projectId } = await seedLinkedProject(pilotId, "Procura compatibles");
    const created = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Seuils envisagés.",
      assistantText: "Sujet créé.",
      generationId: "gen-qa01-1",
      userMessageId: "msg-qa01-1",
      assistantMessageId: "msg-qa01-nora-1",
      proposals: [
        {
          intentId: "subj",
          kind: "SUBJECT",
          statement: "Les règles de validation reposent encore sur des seuils financiers envisagés.",
          epistemic: "recommended",
          subjectTitle: "Règles de validation",
          continuityReason: "création",
        },
        {
          intentId: "thresholds",
          kind: "ACQUIS",
          statement:
            "Les seuils envisagés sont une validation du manager sous 1 000 euros et une validation financière à partir de 5 000 euros.",
          epistemic: "hypothesized",
          subjectTitle: "Règles de validation",
          continuityReason: "hypothèse",
        },
      ],
    });
    const subjectId = created.capitalisations.find((row) => row.kind === "subject")!.id!;
    const updated = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Deux contraintes complémentaires.",
      assistantText: "Synthèse révisée.",
      generationId: "gen-qa01-2",
      userMessageId: "msg-qa01-2",
      assistantMessageId: "msg-qa01-nora-2",
      proposals: [
        {
          intentId: "dsi",
          kind: "ACQUIS",
          statement:
            "Toute demande d'achat informatique doit recevoir une validation de la DSI, quel que soit son montant.",
          epistemic: "hypothesized",
          subjectId,
          continuityReason: "complément",
        },
        {
          intentId: "self",
          kind: "ACQUIS",
          statement:
            "Un collaborateur ne doit jamais approuver sa propre demande d'achat, même s'il possède les droits de validation.",
          epistemic: "hypothesized",
          subjectId,
          continuityReason: "complément",
        },
        {
          intentId: "synthesis",
          kind: "SUBJECT",
          statement:
            "Les seuils financiers restent une hypothèse. La validation DSI et l'interdiction d'auto-approbation s'y ajoutent sans se remplacer.",
          epistemic: "recommended",
          subjectId,
          subjectTitle: "Règles de validation",
          continuityReason: "actualisation",
        },
      ],
    });
    const summaryResult = updated.capitalisations.find((row) => row.kind === "subject_summary");
    expect(summaryResult?.status).toBe("AVAILABLE");
    expect(summaryResult?.reason ?? "").not.toMatch(/UNRESOLVED_CONTRADICTION/);
    expect(updated.capitalisations.filter((row) => row.kind === "acquis" && row.status === "AVAILABLE")).toHaveLength(2);
    expect(updated.capitalisations.some((row) => String(row.reason ?? "").startsWith("SUPERSEDES:"))).toBe(false);
    const projection = await getJournalProjection(pilotId, projectId);
    const current = projection.knowledge.acquis.filter(
      (row) => row.subjectId === subjectId && row.status === "CURRENT",
    );
    expect(current).toHaveLength(3);
    expect(projection.contradictions).toHaveLength(0);
    const summary = await getCurrentSubjectSummary(pilotId, projectId, subjectId);
    expect(summary.summary?.revisionNumber).toBe(2);
  });

  it("QA-07 QA-08 QA-09 numeric complements stay current and only an explicit valid ref supersedes", async () => {
    const pilotId = await seedPilot("QA-numbers");
    const { prep, projectId } = await seedLinkedProject(pilotId, "Effectifs");
    const created = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Effectifs.",
      assistantText: "Capitalisé.",
      generationId: "gen-qa07-1",
      userMessageId: "msg-qa07-1",
      assistantMessageId: "msg-qa07-nora-1",
      proposals: [
        {
          intentId: "subj",
          kind: "SUBJECT",
          statement: "Les effectifs sont suivis par établissement, sans total unique encore arrêté.",
          epistemic: "recommended",
          subjectTitle: "Effectifs",
          continuityReason: "création",
        },
        {
          intentId: "paris",
          kind: "ACQUIS",
          statement: "Paris compte 150 collaborateurs.",
          epistemic: "hypothesized",
          subjectTitle: "Effectifs",
          continuityReason: "paris",
        },
      ],
    });
    const subjectId = created.capitalisations.find((row) => row.kind === "subject")!.id!;
    const parisId = created.capitalisations.find((row) => row.kind === "acquis")!.id!;
    const added = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Lyon.",
      assistantText: "Complément.",
      generationId: "gen-qa07-2",
      userMessageId: "msg-qa07-2",
      assistantMessageId: "msg-qa07-nora-2",
      proposals: [
        {
          intentId: "lyon",
          kind: "ACQUIS",
          statement: "Lyon compte 200 collaborateurs.",
          epistemic: "hypothesized",
          subjectId,
          continuityReason: "lyon",
        },
      ],
    });
    expect(added.capitalisations.some((row) => String(row.reason ?? "").startsWith("SUPERSEDES:"))).toBe(false);
    const foreign = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Référence invalide.",
      assistantText: "Refus.",
      generationId: "gen-qa09",
      userMessageId: "msg-qa09",
      assistantMessageId: "msg-qa09-nora",
      proposals: [
        {
          intentId: "bad",
          kind: "ACQUIS",
          statement: "Lyon compte 180 collaborateurs après un recomptage annoncé.",
          epistemic: "hypothesized",
          subjectId,
          supersedesAcquisId: "acq_does_not_exist",
          continuityReason: "référence invalide",
        },
      ],
    });
    expect(foreign.capitalisations.find((row) => row.intentId === "bad")?.status).toBe("FAILED");
    expect(foreign.capitalisations.find((row) => row.intentId === "bad")?.reason).toMatch(/SUPERSEDES_/);
    const corrected = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Correction Paris.",
      assistantText: "Remplacement explicite.",
      generationId: "gen-qa08",
      userMessageId: "msg-qa08",
      assistantMessageId: "msg-qa08-nora",
      proposals: [
        {
          intentId: "paris-2",
          kind: "ACQUIS",
          statement: "Paris compte 160 collaborateurs après le recensement.",
          epistemic: "hypothesized",
          subjectId,
          supersedesAcquisId: parisId,
          continuityReason: "correction explicite",
        },
      ],
    });
    expect(corrected.capitalisations.find((row) => row.intentId === "paris-2")?.reason).toBe(
      `SUPERSEDES:${parisId}`,
    );
    const projection = await getJournalProjection(pilotId, projectId);
    const current = projection.knowledge.acquis.filter(
      (row) => row.subjectId === subjectId && row.status === "CURRENT",
    );
    expect(current.map((row) => row.statement).sort()).toEqual([
      "Lyon compte 200 collaborateurs.",
      "Paris compte 160 collaborateurs après le recensement.",
    ]);
    const prior = projection.knowledge.acquis.find((row) => row.id === parisId);
    expect(prior?.status).toBe("SUPERSEDED");
    expect(projection.contradictions).toHaveLength(0);
  });

  it("QA-03 QA-04 QA-05 QA-13 an admitted contradiction survives silence and resolves only with proof", async () => {
    const pilotId = await seedPilot("QA-relation");
    const { prep, projectId } = await seedLinkedProject(pilotId, "Règle unique");
    const messageId = await seedMessage(pilotId, prep.id, projectId);
    const created = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Deux règles incompatibles.",
      assistantText: "Contradiction qualifiée.",
      generationId: "gen-qa03",
      userMessageId: messageId,
      assistantMessageId: "msg-qa03-nora",
      proposals: [
        {
          intentId: "subj",
          kind: "SUBJECT",
          statement: "Le circuit de validation du siège est encore contradictoire sur le seuil unique.",
          epistemic: "recommended",
          subjectTitle: "Circuit du siège",
          continuityReason: "création",
        },
        {
          intentId: "yes",
          kind: "ACQUIS",
          statement: "Au siège, le manager valide seul toute demande inférieure à 1 000 euros.",
          epistemic: "hypothesized",
          subjectTitle: "Circuit du siège",
          continuityReason: "règle A",
        },
        {
          intentId: "no",
          kind: "ACQUIS",
          statement: "Au siège, le manager ne valide jamais seul une demande inférieure à 1 000 euros.",
          epistemic: "hypothesized",
          subjectTitle: "Circuit du siège",
          continuityReason: "règle B",
          materialContradiction: {
            leftRef: "yes",
            rightRef: "no",
            reason: "Le même circuit du siège ne peut pas à la fois autoriser et interdire la validation seule du manager.",
            scope: "siège, demandes inférieures à 1 000 euros",
            disposition: "OPEN",
          },
        },
      ],
    });
    const relation = created.capitalisations.find((row) => row.kind === "knowledge_relation");
    expect(relation?.status).toBe("AVAILABLE");
    const decisionsBefore = await db
      .select({ id: humanDecisions.id })
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, projectId));
    let projection = await getJournalProjection(pilotId, projectId);
    expect(projection.contradictions).toHaveLength(1);
    expect(projection.contradictions[0]?.scope).toMatch(/siège/);

    const silent = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "On poursuit sans revenir sur ce point.",
      assistantText: "Aucun changement de relation.",
      generationId: "gen-qa04",
      userMessageId: messageId,
      assistantMessageId: "msg-qa04-nora",
      proposals: [
        {
          intentId: "note",
          kind: "ACQUIS",
          statement: "Le calendrier de mise en œuvre du circuit du siège reste à préciser.",
          epistemic: "hypothesized",
          subjectId: created.capitalisations.find((row) => row.kind === "subject")!.id,
          continuityReason: "complément",
        },
      ],
    });
    expect(silent.capitalisations.some((row) => row.kind === "knowledge_relation")).toBe(false);
    projection = await getJournalProjection(pilotId, projectId);
    expect(projection.contradictions).toHaveLength(1);

    const subjectId = projection.contradictions[0]!.subjectId!;
    const replay = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Rejeu.",
      assistantText: "Même contradiction.",
      generationId: "gen-qa03",
      userMessageId: messageId,
      assistantMessageId: "msg-qa03-nora",
      proposals: [
        {
          intentId: "again",
          kind: "RELATION",
          statement: "Le même circuit du siège ne peut pas à la fois autoriser et interdire la validation seule du manager.",
          epistemic: "hypothesized",
          materialContradiction: {
            leftRef: projection.contradictions[0]!.leftAcquisId,
            rightRef: projection.contradictions[0]!.rightAcquisId,
            reason: "Le même circuit du siège ne peut pas à la fois autoriser et interdire la validation seule du manager.",
            disposition: "OPEN",
          },
        },
      ],
    });
    expect(replay.capitalisations.find((row) => row.kind === "knowledge_relation")?.status).toBe("AVAILABLE");
    const asserted = await db
      .select({ eventType: knowledgeSubjectEvents.eventType })
      .from(knowledgeSubjectEvents)
      .where(eq(knowledgeSubjectEvents.subjectId, subjectId));
    expect(asserted.filter((row) => row.eventType === "KNOWLEDGE_RELATION_ASSERTED")).toHaveLength(1);

    const unproven = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Je crois que c'est tranché.",
      assistantText: "Sans preuve.",
      generationId: "gen-qa05-no",
      userMessageId: "msg-not-stored",
      assistantMessageId: "msg-qa05-nora",
      proposals: [
        {
          intentId: "resolve-no",
          kind: "RELATION",
          statement: "Résolution annoncée sans source vérifiable suffisante.",
          epistemic: "hypothesized",
          materialContradiction: {
            leftRef: projection.contradictions[0]!.leftAcquisId,
            rightRef: projection.contradictions[0]!.rightAcquisId,
            reason: "Résolution annoncée sans source vérifiable suffisante.",
            disposition: "RESOLVED",
            resolutionProof: "Nora considère la question close.",
          },
        },
      ],
    });
    expect(unproven.capitalisations.find((row) => row.intentId === "resolve-no")?.status).toBe("FAILED");
    projection = await getJournalProjection(pilotId, projectId);
    expect(projection.contradictions).toHaveLength(1);

    const proven = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Le message source tranche.",
      assistantText: "Résolution sourcée.",
      generationId: "gen-qa05-yes",
      userMessageId: messageId,
      assistantMessageId: "msg-qa05-yes-nora",
      proposals: [
        {
          intentId: "resolve-yes",
          kind: "RELATION",
          statement: "Le message du Pilote retient la validation seule du manager sous 1 000 euros.",
          epistemic: "hypothesized",
          sourceMessageIds: [messageId],
          materialContradiction: {
            leftRef: projection.contradictions[0]!.leftAcquisId,
            rightRef: projection.contradictions[0]!.rightAcquisId,
            reason: "Le message du Pilote retient la validation seule du manager sous 1 000 euros.",
            disposition: "RESOLVED",
            resolutionQualification: "FACTUAL",
            resolutionSourceIds: [messageId],
            resolutionProof: "Le message du Pilote tranche la règle du siège.",
          },
        },
      ],
    });
    expect(proven.capitalisations.find((row) => row.intentId === "resolve-yes")?.status).toBe("AVAILABLE");
    projection = await getJournalProjection(pilotId, projectId);
    expect(projection.contradictions).toHaveLength(0);
    const resolvedEvents = await db
      .select()
      .from(knowledgeSubjectEvents)
      .where(eq(knowledgeSubjectEvents.eventType, "KNOWLEDGE_RELATION_RESOLVED"));
    expect(resolvedEvents.some((row) => row.payloadJson.includes(relation!.id!))).toBe(true);
    const decisionsAfter = await db
      .select({ id: humanDecisions.id })
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, projectId));
    expect(decisionsAfter).toHaveLength(decisionsBefore.length);
  });

  it("QA-11 established without an independent source stays a hypothesis", async () => {
    const pilotId = await seedPilot("QA-fact");
    const { prep, projectId } = await seedLinkedProject(pilotId, "Preuve");
    const created = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Ceci est établi selon moi.",
      assistantText: "Pas une preuve indépendante.",
      generationId: "gen-qa11",
      userMessageId: "msg-qa11",
      assistantMessageId: "msg-qa11-nora",
      proposals: [
        {
          intentId: "subj",
          kind: "SUBJECT",
          statement: "Une affirmation du tour ne devient pas un fait par sa seule qualification.",
          epistemic: "recommended",
          subjectTitle: "Preuve",
          continuityReason: "création",
        },
        {
          intentId: "fact",
          kind: "ACQUIS",
          statement: "Le délai de paiement standard est de trente jours pour tous les fournisseurs.",
          epistemic: "established",
          subjectTitle: "Preuve",
          continuityReason: "déclaré établi",
        },
      ],
    });
    expect(created.capitalisations.find((row) => row.intentId === "fact")?.reason).toBe(
      "FACT_PROMOTION_REFUSED_NO_INDEPENDENT_SOURCE",
    );
    const projection = await getJournalProjection(pilotId, projectId);
    expect(projection.knowledge.acquis.find((row) => row.statement.includes("trente jours"))?.kind).toBe(
      "HYPOTHESIS",
    );
  });

  it("QA-15 QA-16 a relation follows a merge and cannot cross projects", async () => {
    const pilotId = await seedPilot("QA-scope");
    const first = await seedLinkedProject(pilotId, "Projet source");
    const second = await seedLinkedProject(pilotId, "Projet autre");
    const created = await maybeCapitalizeFromExchange(pilotId, first.prep.id, {
      userText: "Contradiction à déplacer.",
      assistantText: "Admise.",
      generationId: "gen-qa15",
      userMessageId: "msg-qa15",
      assistantMessageId: "msg-qa15-nora",
      proposals: [
        {
          intentId: "source",
          kind: "SUBJECT",
          statement: "Sujet source portant deux règles incompatibles sur le même circuit.",
          epistemic: "recommended",
          subjectTitle: "Source",
          continuityReason: "création",
        },
        {
          intentId: "target",
          kind: "SUBJECT",
          statement: "Sujet cible qui absorbera le sujet source et ses relations.",
          epistemic: "recommended",
          subjectTitle: "Cible",
          continuityReason: "création",
        },
        {
          intentId: "left",
          kind: "ACQUIS",
          statement: "Le circuit unique impose une validation financière avant tout engagement.",
          epistemic: "hypothesized",
          subjectTitle: "Source",
          continuityReason: "gauche",
        },
        {
          intentId: "right",
          kind: "ACQUIS",
          statement: "Le circuit unique interdit toute validation financière avant l'engagement.",
          epistemic: "hypothesized",
          subjectTitle: "Source",
          continuityReason: "droite",
          materialContradiction: {
            leftRef: "left",
            rightRef: "right",
            reason: "Le même circuit ne peut pas imposer et interdire la validation financière.",
            disposition: "OPEN",
          },
        },
      ],
    });
    const sourceId = created.capitalisations.find((row) => row.intentId === "source")!.id!;
    const targetId = created.capitalisations.find((row) => row.intentId === "target")!.id!;
    const merged = await mergeSubjects(pilotId, first.prep.id, targetId, sourceId);
    expect(merged.status).toBe("AVAILABLE");
    const projection = await getJournalProjection(pilotId, first.projectId);
    expect(projection.contradictions).toHaveLength(1);
    expect(projection.contradictions[0]?.subjectId).toBe(targetId);

    const otherAcquis = (
      await maybeCapitalizeFromExchange(pilotId, second.prep.id, {
        userText: "Autre projet.",
        assistantText: "Isolé.",
        generationId: "gen-qa16",
        userMessageId: "msg-qa16",
        assistantMessageId: "msg-qa16-nora",
        proposals: [
          {
            intentId: "other-subj",
            kind: "SUBJECT",
            statement: "Sujet d'un autre projet, sans lien avec le circuit précédent.",
            epistemic: "recommended",
            subjectTitle: "Autre",
            continuityReason: "création",
          },
          {
            intentId: "other",
            kind: "ACQUIS",
            statement: "Cet autre projet suit un circuit d'achat entièrement distinct.",
            epistemic: "hypothesized",
            subjectTitle: "Autre",
            continuityReason: "isolé",
          },
        ],
      })
    ).capitalisations.find((row) => row.intentId === "other")!.id!;
    const crossed = await maybeCapitalizeFromExchange(pilotId, first.prep.id, {
      userText: "Référence étrangère.",
      assistantText: "Refus.",
      generationId: "gen-qa16b",
      userMessageId: "msg-qa16b",
      assistantMessageId: "msg-qa16b-nora",
      proposals: [
        {
          intentId: "cross",
          kind: "RELATION",
          statement: "Tentative de relier un acquis d'un autre projet.",
          epistemic: "hypothesized",
          materialContradiction: {
            leftRef: projection.contradictions[0]!.leftAcquisId,
            rightRef: otherAcquis,
            reason: "Tentative de relier un acquis d'un autre projet.",
            disposition: "OPEN",
          },
        },
      ],
    });
    expect(crossed.capitalisations.find((row) => row.intentId === "cross")?.status).toBe("FAILED");
    const still = await getJournalProjection(pilotId, first.projectId);
    expect(still.contradictions).toHaveLength(1);
    const stored = await db
      .select({ projectId: knowledgeAcquis.projectId })
      .from(knowledgeAcquis)
      .where(eq(knowledgeAcquis.id, otherAcquis));
    expect(stored[0]?.projectId).toBe(second.projectId);
  });

  it("keeps both provenance contributions when two equivalences land together", async () => {
    const pilotId = await seedPilot("QA-concurrent");
    const { prep } = await seedLinkedProject(pilotId, "Provenance concurrente");
    const first = await capitalizeAcquis(pilotId, prep.id, {
      statement: "La règle de validation reste unique pour les deux sites.",
      kind: "HYPOTHESIS",
      provenance: { sourceKind: "pilot", sourceId: "msg_origin", epistemic: "hypothesized" },
    });
    expect(first.status).toBe("AVAILABLE");
    const acquisId = "acquisId" in first ? first.acquisId : "";
    const [left, right] = await Promise.all([
      capitalizeAcquis(pilotId, prep.id, {
        statement: "Autre formulation de la même règle de validation.",
        kind: "HYPOTHESIS",
        equivalentAcquisId: acquisId,
        provenance: { sourceKind: "message", sourceId: "msg_left", epistemic: "hypothesized" },
      }),
      capitalizeAcquis(pilotId, prep.id, {
        statement: "Encore une formulation équivalente de la règle.",
        kind: "HYPOTHESIS",
        equivalentAcquisId: acquisId,
        provenance: { sourceKind: "message", sourceId: "msg_right", epistemic: "hypothesized" },
      }),
    ]);
    expect(left.status).toBe("AVAILABLE");
    expect(right.status).toBe("AVAILABLE");
    const row = (
      await db.select().from(knowledgeAcquis).where(eq(knowledgeAcquis.id, acquisId))
    )[0]!;
    const provenance = JSON.parse(row.provenanceJson) as { sourceId?: string; relatedMessageIds?: string[] };
    const ids = new Set([provenance.sourceId, ...(provenance.relatedMessageIds ?? [])]);
    expect(ids.has("msg_origin")).toBe(true);
    expect(ids.has("msg_left")).toBe(true);
    expect(ids.has("msg_right")).toBe(true);
    expect(row.status).toBe("CURRENT");
  });
});
