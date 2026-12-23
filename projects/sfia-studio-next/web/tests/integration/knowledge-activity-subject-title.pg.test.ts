/**
 * Owner D4 title → public activity facts (subjectId-only proposal).
 */
import { describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { knowledgeAcquis, knowledgeSubjects, pilots, preparations } from "@/db/schema";
import { projectPublicActivityDetail } from "@/domains/conversation/activity-projection";
import { projectActivityPresentation } from "@/domains/conversation/activity-labels";
import {
  capitalisationActivityTitle,
  knowledgeEffectActivityFacts,
} from "@/domains/conversation/knowledge-effect-restitution";
import {
  crossCapOutcomeFromCapitalisations,
  knowledgeEffectFromCapitalisation,
} from "@/domains/conversation/pilotage-effect-aggregate";
import {
  maybeCapitalizeFromExchange,
  ownerSubjectTitleForIntent,
} from "@/domains/knowledge/service";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { newId } from "@/lib/ids";

async function seedLinkedProject(label: string) {
  const pilotId = newId("pilot");
  await db.insert(pilots).values({ id: pilotId, displayName: label, githubUserId: `gh-${pilotId}` });
  const prep = await openOrCreatePreparation(pilotId);
  await updatePreview(pilotId, prep.id, label, "Capitalisation titre");
  const row = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: row.creationRevision,
    projectName: label,
    previewSummary: "Capitalisation titre",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED" || !created.projectId) throw new Error(created.status);
  return { pilotId, prep, projectId: created.projectId };
}

describe("knowledge activity subject title from owner D4", () => {
  it("C03 — resolves title from an existing subject referenced only by subjectId", async () => {
    const { pilotId, prep } = await seedLinkedProject("Owner title");
    const subjectId = newId("subj");
    const title = "Objectif et périmètre d'Atlas";
    await db.insert(knowledgeSubjects).values({
      id: subjectId,
      preparationId: prep.id,
      ownerPilotId: pilotId,
      title,
      status: "ACTIVE",
    });

    const intentId = "intent_atlas_acquis";
    const step = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Confirmation Pilote",
      assistantText: "Enregistrement proposé.",
      generationId: "gen-owner-title",
      userMessageId: "msg-user",
      assistantMessageId: "msg-nora",
      proposals: [
        {
          intentId,
          kind: "ACQUIS",
          statement: "Le périmètre Atlas inclut la fiabilisation Git et l'activité LIVE.",
          epistemic: "recommended",
          subjectId,
        },
      ],
    });

    expect(ownerSubjectTitleForIntent(intentId, step.capitalisations)).toBe(title);

    const outcome = crossCapOutcomeFromCapitalisations({
      intentId,
      capitalisations: step.capitalisations,
      hadProposal: true,
      ownershipLost: false,
      proposalKind: "ACQUIS",
    });
    const primary = step.capitalisations.find((c) => c.intentId === intentId && c.kind === "acquis");
    const effect = knowledgeEffectFromCapitalisation({
      intentId,
      status: outcome === "APPLIED" ? "APPLIED" : primary?.status ?? outcome,
      proposalKind: "ACQUIS",
      ownerRef: typeof primary?.id === "string" ? primary.id : null,
      subjectTitle: ownerSubjectTitleForIntent(intentId, step.capitalisations),
      reason: null,
      attempted: true,
    });
    const facts = knowledgeEffectActivityFacts([effect]);
    expect(facts[0]?.subjectTitle).toBe(title);
    expect(capitalisationActivityTitle(facts[0]?.subjectTitle)).toBe(
      "Capitalisation — Objectif et périmètre d'Atlas",
    );
    const view = projectActivityPresentation({
      active: false,
      events: facts.map((fact, index) => ({
        sequence: index + 1,
        phase: "nora.effect.knowledge",
        status: fact.status === "COMPLETED" ? "COMPLETED" : fact.status,
        summary: fact.summary,
        detail: projectPublicActivityDetail({
          kind: "KNOWLEDGE_EFFECT",
          ownerRef: fact.ownerRef,
          subjectTitle: fact.subjectTitle,
        }),
      })),
    });
    expect(view.steps.find((s) => s.key === "owner-effect:knowledge")?.title).toBe(
      "Capitalisation — Objectif et périmètre d'Atlas",
    );
  });

  it("keeps Beta as implicit subject after explicit subjectId switch in one wave", async () => {
    const { pilotId, prep } = await seedLinkedProject("Alpha Beta wave");
    const alphaIntent = "intent_alpha_subject";
    const betaSubjectId = newId("subj");
    const betaTitle = "Beta";
    await db.insert(knowledgeSubjects).values({
      id: betaSubjectId,
      preparationId: prep.id,
      ownerPilotId: pilotId,
      title: betaTitle,
      status: "ACTIVE",
    });
    const betaIntent = "intent_beta_explicit";
    const implicitIntent = "intent_implicit_after_beta";
    const wave = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Trois capitalisations",
      assistantText: "Alpha, Beta explicite, puis implicite",
      generationId: "gen-alpha-beta",
      userMessageId: "msg-a",
      assistantMessageId: "msg-nora-a",
      proposals: [
        {
          intentId: alphaIntent,
          kind: "SUBJECT",
          statement: "Création du sujet Alpha",
          epistemic: "recommended",
          subjectTitle: "Alpha",
        },
        {
          intentId: betaIntent,
          kind: "ACQUIS",
          statement: "Acquis rattaché explicitement à Beta",
          epistemic: "recommended",
          subjectId: betaSubjectId,
        },
        {
          intentId: implicitIntent,
          kind: "ACQUIS",
          statement: "Acquis implicite sur le sujet courant de la vague",
          epistemic: "recommended",
        },
      ],
    });
    expect(ownerSubjectTitleForIntent(betaIntent, wave.capitalisations)).toBe(betaTitle);
    expect(ownerSubjectTitleForIntent(implicitIntent, wave.capitalisations)).toBe(betaTitle);
    const implicitCap = wave.capitalisations.find(
      (c) => c.intentId === implicitIntent && c.kind === "acquis",
    );
    expect(implicitCap?.status).toBe("AVAILABLE");
    const outcome = crossCapOutcomeFromCapitalisations({
      intentId: implicitIntent,
      capitalisations: wave.capitalisations,
      hadProposal: true,
      ownershipLost: false,
      proposalKind: "ACQUIS",
    });
    const effect = knowledgeEffectFromCapitalisation({
      intentId: implicitIntent,
      status: outcome === "APPLIED" ? "APPLIED" : implicitCap?.status ?? outcome,
      proposalKind: "ACQUIS",
      ownerRef: typeof implicitCap?.id === "string" ? implicitCap.id : null,
      subjectTitle: ownerSubjectTitleForIntent(implicitIntent, wave.capitalisations),
      reason: null,
      attempted: true,
    });
    const facts = knowledgeEffectActivityFacts([effect]);
    expect(facts[0]?.subjectTitle).toBe(betaTitle);
    const view = projectActivityPresentation({
      active: false,
      events: facts.map((fact, index) => ({
        sequence: index + 1,
        phase: "nora.effect.knowledge",
        status: fact.status === "COMPLETED" ? "COMPLETED" : fact.status,
        summary: fact.summary,
        detail: projectPublicActivityDetail({
          kind: "KNOWLEDGE_EFFECT",
          ownerRef: fact.ownerRef,
          subjectTitle: fact.subjectTitle,
        }),
      })),
    });
    expect(view.steps.find((s) => s.key === "owner-effect:knowledge")?.title).toBe(
      "Capitalisation — Beta",
    );
  });

  it("does not reuse Alpha title after switching to a non-restituable subject", async () => {
    const { pilotId, prep } = await seedLinkedProject("Alpha IA wave");
    const iaSubjectId = newId("subj");
    await db.insert(knowledgeSubjects).values({
      id: iaSubjectId,
      preparationId: prep.id,
      ownerPilotId: pilotId,
      title: "IA",
      status: "ACTIVE",
    });
    const implicitIntent = "intent_implicit_after_ia";
    const wave = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Alpha puis IA explicite",
      assistantText: "Vague sujet + bascule IA",
      generationId: "gen-alpha-ia",
      userMessageId: "msg-ia-1",
      assistantMessageId: "msg-nora-ia-1",
      proposals: [
        {
          intentId: "intent_alpha",
          kind: "SUBJECT",
          statement: "Création Alpha",
          epistemic: "recommended",
          subjectTitle: "Alpha",
        },
        {
          intentId: "intent_ia_explicit",
          kind: "ACQUIS",
          statement: "Acquis sur le sujet IA par subjectId",
          epistemic: "recommended",
          subjectId: iaSubjectId,
        },
        {
          intentId: implicitIntent,
          kind: "ACQUIS",
          statement: "Acquis implicite après IA",
          epistemic: "recommended",
        },
      ],
    });
    expect(ownerSubjectTitleForIntent(implicitIntent, wave.capitalisations)).toBeNull();
    const implicitCap = wave.capitalisations.find(
      (c) => c.intentId === implicitIntent && c.kind === "acquis",
    );
    expect(implicitCap?.status).toBe("AVAILABLE");
    expect(implicitCap?.subjectTitle).toBeFalsy();
    const rows = await db
      .select({ subjectId: knowledgeAcquis.subjectId, id: knowledgeAcquis.id })
      .from(knowledgeAcquis)
      .where(eq(knowledgeAcquis.preparationId, prep.id));
    const implicitRow = rows.find((row) => row.id === implicitCap?.id);
    expect(implicitRow?.subjectId).toBe(iaSubjectId);
    const effect = knowledgeEffectFromCapitalisation({
      intentId: implicitIntent,
      status: "APPLIED",
      proposalKind: "ACQUIS",
      ownerRef: implicitCap?.id ?? null,
      subjectTitle: ownerSubjectTitleForIntent(implicitIntent, wave.capitalisations),
      reason: null,
      attempted: true,
    });
    const facts = knowledgeEffectActivityFacts([effect]);
    expect(facts[0]?.subjectTitle).toBeFalsy();
    expect(capitalisationActivityTitle(facts[0]?.subjectTitle)).toBe("Capitalisation");
  });

  it("C04 — reuses the last resolved subject title on implicit attachment in one wave", async () => {
    const { pilotId, prep } = await seedLinkedProject("Implicit attach");
    const firstIntent = "intent_subject_create";
    const secondIntent = "intent_implicit_acquis";
    const wave = await maybeCapitalizeFromExchange(pilotId, prep.id, {
      userText: "Création puis acquis",
      assistantText: "Deux propositions dans la même vague",
      generationId: "gen-wave",
      userMessageId: "msg-1",
      assistantMessageId: "msg-nora-1",
      proposals: [
        {
          intentId: firstIntent,
          kind: "SUBJECT",
          statement: "Sujet de continuité pour la capitalisation",
          epistemic: "recommended",
          subjectTitle: "Continuité Atlas",
        },
        {
          intentId: secondIntent,
          kind: "ACQUIS",
          statement: "Point capitalisé sur le même sujet",
          epistemic: "recommended",
        },
      ],
    });
    expect(ownerSubjectTitleForIntent(secondIntent, wave.capitalisations)).toBe("Continuité Atlas");
  });
});