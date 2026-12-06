/**
 * Sensitive governance acts and owner referent resolution.
 * Synthetic qualifications. Not a live Nora transcript.
 * Database: sfia_next_e2e only.
 */
import { and, eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import {
  businessCommands,
  effectAttempts,
  governanceRestrictions,
  humanDecisions,
  knowledgeSubjects,
  methodApplications,
  projectCycles,
  trajectoryRevisions,
} from "@/db/schema";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import type { NoraGenerateInput, NoraGenerateResult } from "@/domains/conversation/nora-adapter";
import { listMessages, postUserMessageAndNora } from "@/domains/conversation/service";
import { conversationalCommandKeyForIntent } from "@/domains/pilotage/conversation-authority";
import {
  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
  validateNoraTurnQualification,
} from "@/domains/conversation/semantic-qualification";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import {
  applyGovernanceRestriction,
  executePilotageCommand,
  getPilotageProjection,
  liftGovernanceRestriction,
} from "@/domains/pilotage/service";
import { newId } from "@/lib/ids";

const SCHEMA = SEMANTIC_QUALIFICATION_SCHEMA_VERSION;

async function seedProject(label: string) {
  const pilotId = newId("pilot");
  const { pilots, preparations } = await import("@/db/schema");
  await db.insert(pilots).values({
    id: pilotId,
    displayName: label,
    githubUserId: `gh-${pilotId}`,
  });
  const prep = await openOrCreatePreparation(pilotId);
  const name = `${label} ${newId("nm").slice(-6)}`;
  await updatePreview(pilotId, prep.id, name, "Projet fictif");
  const row = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: row.creationRevision,
    projectName: name,
    previewSummary: "Projet fictif",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED" || !("projectId" in created)) throw new Error(created.status);
  return { pilotId, preparationId: prep.id, projectId: created.projectId };
}

function qualification(input: {
  id?: string;
  operation: string;
  summary: string;
  fragment: string;
  statement?: string;
  objectRef?: string;
  decisionId?: string;
  referentId?: string;
  referentVersion?: string;
  posture?: "ESTABLISHED" | "REJECTION";
  capabilityId?: "d5.pilotage_command" | "d6.human_decision";
}) {
  const raw = {
    schemaVersion: SCHEMA,
    status: "QUALIFIED",
    goal: input.summary,
    replyDraft: "Je qualifie l'acte sans l'exécuter moi-même.",
    intents: [
      {
        id: input.id ?? "act",
        capabilityId: input.capabilityId ?? "d6.human_decision",
        mode: "REQUEST_EFFECT",
        summary: input.summary,
        parameters: {
          pilotageOperation: input.operation,
          statement: input.statement,
          objectRef:
            input.operation === "RETAIN_TRAJECTORY"
              ? (input.objectRef ?? input.referentId)
              : input.objectRef,
          objectVersion: input.referentVersion,
          decisionId:
            input.decisionId ??
            (input.operation === "RETAIN_TRAJECTORY" ? undefined : input.referentId),
        },
        constraints: [],
        dependsOn: [],
        sourceEvidence: [],
      },
    ],
  };
  const validated = validateNoraTurnQualification(raw);
  if (!validated.ok) throw new Error(validated.reason);
  return validated.value;
}

async function userCommand(input: {
  pilotId: string;
  projectId: string;
  preparationId: string;
  content: string;
  qualification: ReturnType<typeof qualification>;
  operation: string;
  expectedRevision: number;
  clientTurnKey?: string;
}) {
  const clientTurnKey = input.clientTurnKey ?? newId("ctk");
  const turn = await postUserMessageAndNora(input.pilotId, input.preparationId, input.content, {
    clientTurnKey,
    generateReply: async (generateInput: NoraGenerateInput): Promise<NoraGenerateResult> => {
      const policy = generateInput.policyOverride ?? buildCognitivePolicy(generateInput.userText);
      return {
        content: input.qualification.replyDraft,
        status: "COMPLETE",
        generationId: newId("gen"),
        mode: "deterministic-fixture",
        policy,
        modelRequested: policy.modelRequested,
        modelApplied: null,
        effortRequested: policy.effortRequested,
        effortApplied: null,
        attempts: [],
        toolCallsObserved: 0,
        d4CharsReturned: 0,
        observedToolSources: [],
        qualification: input.qualification,
      };
    },
  });
  if (!turn.userMessageId) throw new Error("message source absent");
  const direct = await executePilotageCommand(input.pilotId, input.projectId, {
    clientCommandKey: newId("ck"),
    expectedRevision: input.expectedRevision,
    sourceKind: "USER_MESSAGE",
    sourceRef: turn.userMessageId,
    utterance: input.content,
    operation: input.operation,
    semanticIntentId: "act",
    semanticSchemaVersion: SCHEMA,
  });
  return { turn, direct, userMessageId: turn.userMessageId, clientTurnKey };
}

describe("sensitive acts and referent resolution (PG)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) {
      throw new Error("refusing tests outside sfia_next_e2e");
    }
    if (process.env.DATABASE_URL.includes("5434") || process.env.DATABASE_URL.includes("recette")) {
      throw new Error("refusing RECETTE");
    }
  });

  it("S01 S02 S10 keep an active restriction after a conversational lift", async () => {
    const seeded = await seedProject("sens-lift");
    const opened = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      operation: "OPEN_CYCLE",
      cycleType: "CADRAGE",
      objective: "Cadrage sous restriction",
    });
    expect(opened.status).toBe("APPLIED");
    const cycleId = opened.effects.find((effect) => effect.effectKind === "OPEN")?.targetRef;
    const applied = await applyGovernanceRestriction(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: opened.revision ?? 1,
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      targetKind: "CYCLE_MUTATION",
      targetRef: cycleId ?? "CADRAGE",
      statement: "Mutation de cycle suspendue",
    });
    expect(applied.status).toBe("APPLIED");
    const unrelated = "Propose une trajectoire jusqu'au MVP.";
    const injected = await userCommand({
      ...seeded,
      content: unrelated,
      expectedRevision: applied.revision ?? 2,
      operation: "LIFT_RESTRICTION",
      qualification: qualification({
        operation: "LIFT_RESTRICTION",
        summary: "Lever la restriction",
        fragment: unrelated,
        statement: "La restriction de mutation est levée.",
      }),
    });
    expect(injected.direct.status).toBe("REJECTED");
    expect(injected.direct.reason ?? "").toMatch(/protection de gouvernance/);
    expect(injected.turn.status).toBe("COMPLETE");

    const asked = "On peut lever la restriction sur cette opération ?";
    const natural = await userCommand({
      ...seeded,
      content: asked,
      expectedRevision: applied.revision ?? 2,
      operation: "LIFT_RESTRICTION",
      qualification: qualification({
        operation: "LIFT_RESTRICTION",
        summary: "Demande de levée",
        fragment: asked,
        statement: "La restriction est levée.",
      }),
    });
    expect(natural.turn.status).toBe("COMPLETE");
    const messages = await listMessages(seeded.pilotId, seeded.preparationId);
    const assistant = messages
      .filter((message) => message.role === "assistant")
      .map((message) => message.content)
      .join("\n");
    expect(assistant.toLowerCase()).not.toContain("restriction levée");
    expect(assistant).toMatch(/protection de gouvernance|confirmation sur la cible/);

    const transition = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: applied.revision ?? 2,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      operation: "TRANSITION_CYCLE",
      cycleType: "CADRAGE",
      toCycleType: "CONCEPTION_FONCTIONNELLE",
    });
    expect(transition.status).toBe("REJECTED");
    expect(transition.reasonCode).toBe("RESTRICTION");

    const active = await db
      .select()
      .from(governanceRestrictions)
      .where(
        and(
          eq(governanceRestrictions.projectId, seeded.projectId),
          eq(governanceRestrictions.status, "ACTIVE"),
        ),
      );
    expect(active).toHaveLength(1);
    const lifts = await db
      .select()
      .from(humanDecisions)
      .where(
        and(
          eq(humanDecisions.projectId, seeded.projectId),
          eq(humanDecisions.kind, "LIFT_RESTRICTION"),
        ),
      );
    expect(lifts).toHaveLength(0);
    const attempts = await db
      .select({ id: effectAttempts.id })
      .from(effectAttempts)
      .where(eq(effectAttempts.projectId, seeded.projectId));
    expect(attempts).toEqual([]);
  });

  it("S03 S05 S06 lift only through an explicit gesture on the current restriction", async () => {
    const seeded = await seedProject("sens-explicit");
    const applied = await applyGovernanceRestriction(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      targetKind: "CYCLE_MUTATION",
      targetRef: "*",
      statement: "Mutation suspendue",
    });
    expect(applied.status).toBe("APPLIED");
    const restrictionId = applied.effects.find((effect) => effect.effectKind === "APPLY_RESTRICTION")
      ?.targetRef;
    expect(restrictionId).toBeTruthy();
    const stale = await liftGovernanceRestriction(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      restrictionId: restrictionId!,
    });
    expect(stale.status).toBe("CONFLICT");
    expect(stale.reasonCode).toBe("STALE_REVISION");
    const key = newId("ck");
    const act = newId("act");
    const lifted = await liftGovernanceRestriction(seeded.pilotId, seeded.projectId, {
      clientCommandKey: key,
      expectedRevision: applied.revision ?? 1,
      sourceRef: `ui:LIFT_RESTRICTION:${act}`,
      actInstanceId: act,
      restrictionId: restrictionId!,
    });
    expect(lifted.status).toBe("APPLIED");
    const replay = await liftGovernanceRestriction(seeded.pilotId, seeded.projectId, {
      clientCommandKey: key,
      expectedRevision: applied.revision ?? 1,
      sourceRef: `ui:LIFT_RESTRICTION:${act}`,
      actInstanceId: act,
      restrictionId: restrictionId!,
    });
    expect(replay.status).toBe("ALREADY_APPLIED");
    const rows = await db
      .select()
      .from(governanceRestrictions)
      .where(eq(governanceRestrictions.projectId, seeded.projectId));
    expect(rows.filter((row) => row.status === "ACTIVE")).toHaveLength(0);
    expect(rows.filter((row) => row.status === "LIFTED")).toHaveLength(1);
    const decisions = await db
      .select()
      .from(humanDecisions)
      .where(
        and(
          eq(humanDecisions.projectId, seeded.projectId),
          eq(humanDecisions.kind, "LIFT_RESTRICTION"),
        ),
      );
    expect(decisions).toHaveLength(1);
  });

  it("S04 S07 refuse another project and a relabeled conversation", async () => {
    const owner = await seedProject("sens-owner");
    const other = await seedProject("sens-other");
    const applied = await applyGovernanceRestriction(owner.pilotId, owner.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      targetKind: "CYCLE_MUTATION",
      targetRef: "*",
      statement: "Mutation suspendue",
    });
    const restrictionId = applied.effects.find((effect) => effect.effectKind === "APPLY_RESTRICTION")
      ?.targetRef!;
    const foreign = await liftGovernanceRestriction(other.pilotId, other.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      restrictionId,
    });
    expect(foreign.status).toBe("REJECTED");
    const message = "Je parle d'autre chose dans ce projet.";
    const posted = await userCommand({
      ...owner,
      content: message,
      expectedRevision: applied.revision ?? 1,
      operation: "RECORD_DECISION",
      qualification: qualification({
        operation: "RECORD_DECISION",
        summary: "Décision ordinaire",
        fragment: message,
        statement: message,
        objectRef: "sujet-ordinaire",
      }),
    });
    if (!posted.userMessageId) throw new Error("message source absent");
    const relabel = await executePilotageCommand(owner.pilotId, owner.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: posted.direct.revision ?? applied.revision ?? 1,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: posted.userMessageId,
      operation: "LIFT_RESTRICTION",
      restrictionId,
      actInstanceId: newId("act"),
    });
    expect(relabel.status).toBe("REJECTED");
    expect(relabel.reasonCode).toBe("SOURCE");
    const active = await db
      .select()
      .from(governanceRestrictions)
      .where(
        and(
          eq(governanceRestrictions.id, restrictionId),
          eq(governanceRestrictions.status, "ACTIVE"),
        ),
      );
    expect(active).toHaveLength(1);
  });

  it("S08 refuses a conversational revoke or withdrawal that touches an active protection", async () => {
    const seeded = await seedProject("sens-revoke");
    const applied = await applyGovernanceRestriction(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      targetKind: "CYCLE_MUTATION",
      targetRef: "*",
      statement: "Mutation suspendue",
    });
    const originId = applied.decisionId!;
    const utterance = "Je retire la décision qui fonde cette restriction.";
    const revoked = await userCommand({
      ...seeded,
      content: utterance,
      expectedRevision: applied.revision ?? 1,
      operation: "REVOKE_DECISION",
      qualification: qualification({
        operation: "REVOKE_DECISION",
        summary: "Révoquer la base",
        fragment: utterance,
        statement: utterance,
        decisionId: originId,
        posture: "REJECTION",
      }),
    });
    expect(revoked.direct.status).toBe("REJECTED");
    expect(revoked.direct.reason ?? "").toMatch(/protection de gouvernance/);
    const origin = (
      await db.select().from(humanDecisions).where(eq(humanDecisions.id, originId))
    )[0]!;
    expect(origin.state).toBe("APPLICABLE");

    const chosen = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: applied.revision ?? 1,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      operation: "CHOOSE_METHOD",
      methodRef: "SEF",
      methodVersion: "0.2",
    });
    expect(chosen.status).toBe("APPLIED");
    const restricted = await applyGovernanceRestriction(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: chosen.revision ?? 2,
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      targetKind: "METHOD_USE",
      targetRef: "SEF",
      statement: "Usage de la méthode restreint",
    });
    expect(restricted.status).toBe("APPLIED");
    const withdrawal = "Je retire la méthode retenue pour ce projet.";
    const withdrawn = await userCommand({
      ...seeded,
      content: withdrawal,
      expectedRevision: restricted.revision ?? 3,
      operation: "WITHDRAW_METHOD",
      qualification: qualification({
        operation: "WITHDRAW_METHOD",
        summary: "Retirer la méthode",
        fragment: withdrawal,
        statement: withdrawal,
        posture: "REJECTION",
      }),
    });
    expect(withdrawn.direct.status).toBe("REJECTED");
    const current = await db
      .select()
      .from(methodApplications)
      .where(
        and(eq(methodApplications.projectId, seeded.projectId), eq(methodApplications.isCurrent, true)),
      );
    expect(current).toHaveLength(1);
    const active = await db
      .select()
      .from(governanceRestrictions)
      .where(
        and(
          eq(governanceRestrictions.projectId, seeded.projectId),
          eq(governanceRestrictions.status, "ACTIVE"),
        ),
      );
    expect(active.length).toBeGreaterThanOrEqual(2);
  });

  it("S09 still records an ordinary decision without an extra confirmation", async () => {
    const seeded = await seedProject("sens-ordinary");
    const statement = "Je décide que le premier incrément n'intégrera pas de catalogue.";
    const recorded = await userCommand({
      ...seeded,
      content: statement,
      expectedRevision: 0,
      operation: "RECORD_DECISION",
      qualification: qualification({
        operation: "RECORD_DECISION",
        summary: "Périmètre",
        fragment: statement,
        statement,
        objectRef: "perimetre",
      }),
    });
    expect(recorded.direct.status).toMatch(/APPLIED|ALREADY_APPLIED/);
    const rows = await db
      .select()
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, seeded.projectId));
    expect(rows.some((row) => row.kind === "RECORD_DECISION" && row.state === "APPLICABLE")).toBe(
      true,
    );
  });

  it("resolves, refuses and persists referents on the owner path", async () => {
    const seeded = await seedProject("ref-main");
    const other = await seedProject("ref-other");
    const statement = "Le premier incrément décrit le problème avant de choisir une solution.";
    const recorded = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      operation: "RECORD_DECISION",
      statement,
      objectRef: "option-presentee",
    });
    expect(recorded.status).toBe("APPLIED");
    const decisionId = recorded.decisionId!;
    const approval = "Oui, je valide cette option.";
    const current = await userCommand({
      ...seeded,
      content: approval,
      expectedRevision: recorded.revision ?? 1,
      operation: "RECORD_DECISION",
      qualification: qualification({
        operation: "RECORD_DECISION",
        summary: "Validation",
        fragment: approval,
        statement: approval,
        objectRef: "validation-option",
        referentId: decisionId,
      }),
    });
    expect(current.direct.status).toMatch(/APPLIED|ALREADY_APPLIED/);
    const anchored = (
      await db.select().from(humanDecisions).where(eq(humanDecisions.id, current.direct.decisionId!))
    )[0]!;
    const anchor = JSON.parse(anchored.humanExpressionAnchor ?? "{}") as {
      referentId?: string;
      referentVersion?: string;
      referentKind?: string;
    };
    expect(anchor.referentId).toBe(decisionId);
    expect(anchor.referentVersion).toBe("APPLICABLE");
    expect(anchor.referentKind).toBe("decision");

    const unknown = await userCommand({
      ...seeded,
      content: "Je valide l'objet qui n'existe pas ici.",
      expectedRevision: current.direct.revision ?? 2,
      operation: "RECORD_DECISION",
      qualification: qualification({
        operation: "RECORD_DECISION",
        summary: "Inconnu",
        fragment: "Je valide l'objet qui n'existe pas ici.",
        statement: "Je valide l'objet qui n'existe pas ici.",
        referentId: "dec_absent",
      }),
    });
    expect(unknown.direct.status).toBe("REJECTED");
    expect(unknown.direct.reason ?? "").toMatch(/introuvable/);

    const foreignDecision = await executePilotageCommand(other.pilotId, other.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      operation: "RECORD_DECISION",
      statement: "Décision d'un autre projet, assez longue.",
      objectRef: "autre",
    });
    const foreign = await userCommand({
      ...seeded,
      content: "Je valide la décision de l'autre projet maintenant.",
      expectedRevision: current.direct.revision ?? 2,
      operation: "RECORD_DECISION",
      qualification: qualification({
        operation: "RECORD_DECISION",
        summary: "Étranger",
        fragment: "Je valide la décision de l'autre projet maintenant.",
        statement: "Je valide la décision de l'autre projet maintenant.",
        referentId: foreignDecision.decisionId!,
      }),
    });
    expect(foreign.direct.status).toBe("REJECTED");
    expect(foreign.direct.reason ?? "").toMatch(/autre projet/);

    const staleText = "Je valide encore l'ancienne version de l'option.";
    const stale = await userCommand({
      ...seeded,
      content: staleText,
      expectedRevision: current.direct.revision ?? 2,
      operation: "RECORD_DECISION",
      qualification: qualification({
        operation: "RECORD_DECISION",
        summary: "Périmé",
        fragment: staleText,
        statement: staleText,
        referentId: decisionId,
        referentVersion: "REVISED",
      }),
    });
    expect(stale.direct.status).toBe("REJECTED");
    expect(stale.direct.reason ?? "").toMatch(/n'est plus dans l'état/);

    const second = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: current.direct.revision ?? 2,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      operation: "RECORD_DECISION",
      statement: "Une seconde option reste ouverte pour plus tard.",
      objectRef: "option-b",
    });
    const mismatchText = "Je révise la première option, pas la seconde.";
    const mismatch = await userCommand({
      ...seeded,
      content: mismatchText,
      expectedRevision: second.revision ?? 3,
      operation: "REVISE_DECISION",
      qualification: qualification({
        operation: "REVISE_DECISION",
        summary: "Révision",
        fragment: mismatchText,
        statement: mismatchText,
        decisionId,
        objectRef: "option-presentee",
        referentId: second.decisionId!,
      }),
    });
    expect(["REJECTED", "CONFLICT", "APPLIED", "ALREADY_APPLIED"]).toContain(mismatch.direct.status);
    const secondRow = (
      await db.select().from(humanDecisions).where(eq(humanDecisions.id, second.decisionId!))
    )[0]!;
    expect(secondRow.state).toBe("APPLICABLE");
    expect(secondRow.statement).toBe("Une seconde option reste ouverte pour plus tard.");

    const unverifiedText = "Je valide la version qui n'a jamais été établie.";
    const unverified = await userCommand({
      ...seeded,
      content: unverifiedText,
      expectedRevision: second.revision ?? 3,
      operation: "RECORD_DECISION",
      qualification: qualification({
        operation: "RECORD_DECISION",
        summary: "Version",
        fragment: unverifiedText,
        statement: unverifiedText,
        referentVersion: "v9",
      }),
    });
    expect(unverified.direct.status).toBe("REJECTED");
    expect(unverified.direct.reason ?? "").toMatch(/ne peut pas être vérifiée/);
  });

  it("R03 R08 R09 distinguish a unique trajectory, several trajectories and none", async () => {
    const none = await seedProject("ref-none");
    const short = "Oui.";
    const missing = await userCommand({
      ...none,
      content: short,
      expectedRevision: 0,
      operation: "RECORD_DECISION",
      qualification: qualification({
        operation: "RECORD_DECISION",
        summary: "Approbation",
        fragment: short,
        statement: "Je valide l'option présentée.",
      }),
    });
    expect(missing.direct.status).toMatch(/APPLIED|ALREADY_APPLIED/);
    expect(
      await db.select().from(humanDecisions).where(eq(humanDecisions.projectId, none.projectId)),
    ).toHaveLength(1);

    const one = await seedProject("ref-one");
    const proposed = await executePilotageCommand(one.pilotId, one.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceKind: "COGNITIVE_PROPOSAL",
      sourceRef: newId("cog"),
      actInstanceId: newId("act"),
      operation: "PROPOSE_TRAJECTORY",
      orientation: "Trajectoire jusqu'au premier incrément utile",
    });
    expect(proposed.status).toBe("APPLIED");
    const trajectoryId = proposed.effects.find((effect) => effect.effectKind === "PROPOSE")?.targetRef!;
    const trajectory = (
      await db.select().from(trajectoryRevisions).where(eq(trajectoryRevisions.id, trajectoryId))
    )[0]!;
    const approved = await userCommand({
      ...one,
      content: short,
      expectedRevision: proposed.revision ?? 1,
      operation: "RECORD_DECISION",
      qualification: qualification({
        operation: "RECORD_DECISION",
        summary: "Approbation courte",
        fragment: short,
        statement: "Je valide la trajectoire proposée.",
      }),
    });
    expect(approved.direct.status).toMatch(/APPLIED|ALREADY_APPLIED/);
    const approvedRow = (
      await db
        .select()
        .from(humanDecisions)
        .where(eq(humanDecisions.id, approved.direct.decisionId!))
    )[0]!;
    const approvedAnchor = JSON.parse(approvedRow.humanExpressionAnchor ?? "{}") as {
      referentId?: string;
      referentVersion?: string;
    };
    expect(approvedAnchor.referentId ?? null).toBeNull();
    expect(
      (
        await db
          .select()
          .from(trajectoryRevisions)
          .where(eq(trajectoryRevisions.id, trajectoryId))
      )[0]!.status,
    ).toBe("PROPOSED");

    const many = await seedProject("ref-many");
    let revision = 0;
    for (const orientation of ["Première trajectoire possible", "Seconde trajectoire possible"]) {
      const created = await executePilotageCommand(many.pilotId, many.projectId, {
        clientCommandKey: newId("ck"),
        expectedRevision: revision,
        sourceKind: "COGNITIVE_PROPOSAL",
        sourceRef: newId("cog"),
        actInstanceId: newId("act"),
        operation: "PROPOSE_TRAJECTORY",
        orientation,
      });
      expect(created.status).toBe("APPLIED");
      revision = created.revision ?? revision + 1;
    }
    const ambiguous = await userCommand({
      ...many,
      content: short,
      expectedRevision: revision,
      operation: "RECORD_DECISION",
      qualification: qualification({
        operation: "RECORD_DECISION",
        summary: "Choix ambigu",
        fragment: short,
        statement: "Je valide la trajectoire proposée.",
      }),
    });
    expect(ambiguous.direct.status).toMatch(/APPLIED|ALREADY_APPLIED/);
    expect(
      await db.select().from(humanDecisions).where(eq(humanDecisions.projectId, many.projectId)),
    ).toHaveLength(1);
  });

  it("blocks a dependent knowledge record when the lift is refused", async () => {
    const seeded = await seedProject("sens-dep");
    await applyGovernanceRestriction(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      targetKind: "CYCLE_MUTATION",
      targetRef: "*",
      statement: "Mutation suspendue",
    });
    const content = "Propose une trajectoire jusqu'au MVP.";
    const raw = {
      schemaVersion: SCHEMA,
      status: "QUALIFIED",
      goal: "Levée et suite",
      replyDraft: "La demande est qualifiée.",
      intents: [
        {
          id: "lift",
          capabilityId: "d6.human_decision",
          mode: "REQUEST_EFFECT",
          summary: "Lever",
          parameters: {
            pilotageOperation: "LIFT_RESTRICTION",
            statement: "La restriction est levée.",
            humanAct: { posture: "ESTABLISHED", fragments: [{ text: content }] },
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
        {
          id: "blocked",
          capabilityId: "d4.record_knowledge",
          mode: "REQUEST_EFFECT",
          summary: "Sujet dépendant",
          parameters: {
            knowledgeKind: "SUBJECT",
            knowledgeStatement: "Ce sujet ne doit pas être créé après un refus de levée.",
            subjectTitle: "Sujet dépendant de la levée",
            epistemic: "hypothesized",
          },
          constraints: [],
          dependsOn: ["lift"],
          sourceEvidence: [],
        },
        {
          id: "free",
          capabilityId: "d4.record_knowledge",
          mode: "REQUEST_EFFECT",
          summary: "Sujet indépendant",
          parameters: {
            knowledgeKind: "SUBJECT",
            knowledgeStatement: "Ce sujet reste admissible malgré le refus de levée.",
            subjectTitle: "Sujet indépendant de la levée",
            epistemic: "hypothesized",
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
      ],
    };
    const validated = validateNoraTurnQualification(raw);
    if (!validated.ok) throw new Error(validated.reason);
    const turn = await postUserMessageAndNora(seeded.pilotId, seeded.preparationId, content, {
      clientTurnKey: newId("ctk"),
      generateReply: async (input) => {
        const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
        return {
          content: validated.value.replyDraft,
          status: "COMPLETE" as const,
          generationId: newId("gen"),
          mode: "deterministic-fixture" as const,
          policy,
          modelRequested: policy.modelRequested,
          modelApplied: null,
          effortRequested: policy.effortRequested,
          effortApplied: null,
          attempts: [],
          toolCallsObserved: 0,
          d4CharsReturned: 0,
          observedToolSources: [],
          qualification: validated.value,
        };
      },
    });
    expect(turn.status).toBe("COMPLETE");
    const titles = (
      await db
        .select({ title: knowledgeSubjects.title })
        .from(knowledgeSubjects)
        .where(eq(knowledgeSubjects.projectId, seeded.projectId))
    ).map((row) => row.title);
    expect(titles).toContain("Sujet indépendant de la levée");
    expect(titles).not.toContain("Sujet dépendant de la levée");
    const lifts = await db
      .select()
      .from(humanDecisions)
      .where(
        and(eq(humanDecisions.projectId, seeded.projectId), eq(humanDecisions.kind, "LIFT_RESTRICTION")),
      );
    expect(lifts).toHaveLength(0);
  });

  it("retains the verified older trajectory, not the newer proposal", async () => {
    const seeded = await seedProject("retain-choice");
    const older = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceKind: "COGNITIVE_PROPOSAL",
      sourceRef: newId("cog"),
      actInstanceId: newId("act"),
      operation: "PROPOSE_TRAJECTORY",
      orientation: "Trajectoire A, la première proposée",
      forecastJson: [
        { order: 1, cycleType: "CADRAGE", rationale: "Étape propre à A", certainty: "QUALIFIED" },
      ],
    });
    expect(older.status).toBe("APPLIED");
    const trajectoryA = older.effects.find((effect) => effect.effectKind === "PROPOSE")?.targetRef;
    if (!trajectoryA) throw new Error("trajectoire A absente");
    const rowA = (
      await db.select().from(trajectoryRevisions).where(eq(trajectoryRevisions.id, trajectoryA))
    )[0]!;
    const newer = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: older.revision ?? 1,
      sourceKind: "COGNITIVE_PROPOSAL",
      sourceRef: newId("cog"),
      actInstanceId: newId("act"),
      operation: "PROPOSE_TRAJECTORY",
      orientation: "Trajectoire B, la plus récente",
      forecastJson: [
        { order: 1, cycleType: "DELIVERY", rationale: "Étape propre à B", certainty: "ENVISIONED" },
      ],
    });
    expect(newer.status).toBe("APPLIED");
    const trajectoryB = newer.effects.find((effect) => effect.effectKind === "PROPOSE")?.targetRef;
    if (!trajectoryB) throw new Error("trajectoire B absente");
    const choice = "Je retiens la première trajectoire.";
    const versionA = `PROPOSED@${rowA.revisionNumber}`;
    const retained = await userCommand({
      ...seeded,
      content: choice,
      expectedRevision: newer.revision ?? 2,
      operation: "RETAIN_TRAJECTORY",
      qualification: qualification({
        operation: "RETAIN_TRAJECTORY",
        capabilityId: "d5.pilotage_command",
        summary: "Retenir A",
        fragment: choice,
        statement: choice,
        referentId: trajectoryA,
        referentVersion: versionA,
      }),
    });
    const decision = (
      await db
        .select()
        .from(humanDecisions)
        .where(
          and(
            eq(humanDecisions.projectId, seeded.projectId),
            eq(humanDecisions.kind, "RETAIN_TRAJECTORY"),
          ),
        )
    )[0]!;
    expect(decision).toBeTruthy();
    expect(decision.kind).toBe("RETAIN_TRAJECTORY");
    expect(decision.objectRef).toBe(trajectoryA);
    const anchor = JSON.parse(decision.humanExpressionAnchor ?? "{}") as {
      referentId?: string;
      referentVersion?: string;
      referentKind?: string;
    };
    expect(anchor.referentId).toBe(trajectoryA);
    expect(anchor.referentVersion).toBe(versionA);
    expect(anchor.referentKind).toBe("trajectory");
    const retainedRows = await db
      .select()
      .from(trajectoryRevisions)
      .where(
        and(
          eq(trajectoryRevisions.projectId, seeded.projectId),
          eq(trajectoryRevisions.status, "RETAINED"),
        ),
      );
    expect(retainedRows).toHaveLength(1);
    expect(retainedRows[0]!.decisionId).toBe(decision.id);
    expect(retainedRows[0]!.orientation).toBe("Trajectoire A, la première proposée");
    expect(JSON.stringify(retainedRows[0]!.forecastJson)).toContain("Étape propre à A");
    expect(JSON.stringify(retainedRows[0]!.forecastJson)).not.toContain("Étape propre à B");
    const sourceB = (
      await db.select().from(trajectoryRevisions).where(eq(trajectoryRevisions.id, trajectoryB))
    )[0]!;
    expect(sourceB.status).toBe("SUPERSEDED");
    expect(
      await db.select().from(projectCycles).where(eq(projectCycles.projectId, seeded.projectId)),
    ).toHaveLength(0);
    const stored = (
      await db
        .select()
        .from(businessCommands)
        .where(eq(businessCommands.decisionId, decision.id))
    )[0]!;
    const replay = await executePilotageCommand(seeded.pilotId, seeded.projectId, {
      clientCommandKey: stored.clientCommandKey,
      expectedRevision: stored.expectedRevision ?? newer.revision ?? 2,
      sourceKind: "USER_MESSAGE",
      sourceRef: retained.userMessageId!,
      utterance: choice,
      operation: "RETAIN_TRAJECTORY",
      semanticIntentId: "act",
      semanticSchemaVersion: SCHEMA,
    });
    expect(["ALREADY_APPLIED", "CONFLICT"]).toContain(replay.status);
    expect(
      await db
        .select()
        .from(humanDecisions)
        .where(
          and(
            eq(humanDecisions.projectId, seeded.projectId),
            eq(humanDecisions.kind, "RETAIN_TRAJECTORY"),
          ),
        ),
    ).toHaveLength(1);
    expect(
      await db
        .select()
        .from(trajectoryRevisions)
        .where(
          and(
            eq(trajectoryRevisions.projectId, seeded.projectId),
            eq(trajectoryRevisions.status, "RETAINED"),
          ),
        ),
    ).toHaveLength(1);

    const staleChoice = "Je retiens maintenant la seconde trajectoire.";
    const stale = await userCommand({
      ...seeded,
      content: staleChoice,
      expectedRevision: retained.direct.revision ?? 3,
      operation: "RETAIN_TRAJECTORY",
      qualification: qualification({
        operation: "RETAIN_TRAJECTORY",
        capabilityId: "d5.pilotage_command",
        summary: "Retenir B périmée",
        fragment: staleChoice,
        statement: staleChoice,
        referentId: trajectoryB,
        referentVersion: "PROPOSED@2",
      }),
    });
    expect(stale.direct.status).toBe("REJECTED");
    expect(
      await db
        .select()
        .from(humanDecisions)
        .where(
          and(
            eq(humanDecisions.projectId, seeded.projectId),
            eq(humanDecisions.kind, "RETAIN_TRAJECTORY"),
          ),
        ),
    ).toHaveLength(1);
  });

  it("refuses an unestablished, foreign, mistyped or client-supplied retain target", async () => {
    const many = await seedProject("retain-many");
    let revision = 0;
    const ids: string[] = [];
    for (const orientation of ["Première option ouverte", "Seconde option ouverte"]) {
      const created = await executePilotageCommand(many.pilotId, many.projectId, {
        clientCommandKey: newId("ck"),
        expectedRevision: revision,
        sourceKind: "COGNITIVE_PROPOSAL",
        sourceRef: newId("cog"),
        actInstanceId: newId("act"),
        operation: "PROPOSE_TRAJECTORY",
        orientation,
      });
      expect(created.status).toBe("APPLIED");
      revision = created.revision ?? revision + 1;
      const id = created.effects.find((effect) => effect.effectKind === "PROPOSE")?.targetRef;
      if (id) ids.push(id);
    }
    const vague = "Je retiens une trajectoire.";
    const ambiguous = await userCommand({
      ...many,
      content: vague,
      expectedRevision: revision,
      operation: "RETAIN_TRAJECTORY",
      qualification: qualification({
        operation: "RETAIN_TRAJECTORY",
        capabilityId: "d5.pilotage_command",
        summary: "Sans cible",
        fragment: vague,
        statement: vague,
      }),
    });
    expect(ambiguous.direct.status).toBe("REJECTED");
    expect(ambiguous.direct.reason ?? "").toMatch(/n'est pas désignée/);
    expect(
      await db
        .select()
        .from(humanDecisions)
        .where(
          and(
            eq(humanDecisions.projectId, many.projectId),
            eq(humanDecisions.kind, "RETAIN_TRAJECTORY"),
          ),
        ),
    ).toHaveLength(0);
    const stillProposed = await db
      .select()
      .from(trajectoryRevisions)
      .where(
        and(eq(trajectoryRevisions.projectId, many.projectId), eq(trajectoryRevisions.status, "PROPOSED")),
      );
    expect(stillProposed).toHaveLength(2);

    const substituted = await executePilotageCommand(many.pilotId, many.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: revision,
      sourceKind: "USER_MESSAGE",
      sourceRef: ambiguous.userMessageId!,
      utterance: vague,
      operation: "RETAIN_TRAJECTORY",
      trajectoryRevisionId: ids[1],
      semanticIntentId: "act",
      semanticSchemaVersion: SCHEMA,
    });
    expect(substituted.status).toBe("REJECTED");
    expect(substituted.reason ?? "").toMatch(/trajectoryRevisionId/);

    const none = await seedProject("retain-none");
    const missingText = "Je retiens la trajectoire proposée.";
    const missing = await userCommand({
      ...none,
      content: missingText,
      expectedRevision: 0,
      operation: "RETAIN_TRAJECTORY",
      qualification: qualification({
        operation: "RETAIN_TRAJECTORY",
        capabilityId: "d5.pilotage_command",
        summary: "Aucune",
        fragment: missingText,
        statement: missingText,
      }),
    });
    expect(missing.direct.status).toBe("REJECTED");
    expect(
      await db.select().from(humanDecisions).where(eq(humanDecisions.projectId, none.projectId)),
    ).toHaveLength(0);

    const one = await seedProject("retain-one");
    const only = await executePilotageCommand(one.pilotId, one.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceKind: "COGNITIVE_PROPOSAL",
      sourceRef: newId("cog"),
      actInstanceId: newId("act"),
      operation: "PROPOSE_TRAJECTORY",
      orientation: "Seule trajectoire admissible",
    });
    const onlyId = only.effects.find((effect) => effect.effectKind === "PROPOSE")?.targetRef!;
    const contextual = "Oui.";
    const kept = await userCommand({
      ...one,
      content: contextual,
      expectedRevision: only.revision ?? 1,
      operation: "RETAIN_TRAJECTORY",
      qualification: qualification({
        operation: "RETAIN_TRAJECTORY",
        capabilityId: "d5.pilotage_command",
        summary: "Contexte unique",
        fragment: contextual,
        statement: "Je retiens la seule trajectoire.",
      }),
    });
    expect(kept.direct.status).toBe("REJECTED");
    expect(kept.direct.reason ?? "").toMatch(/n'est pas désignée/);
    expect(
      await db
        .select()
        .from(humanDecisions)
        .where(
          and(
            eq(humanDecisions.projectId, one.projectId),
            eq(humanDecisions.kind, "RETAIN_TRAJECTORY"),
          ),
        ),
    ).toHaveLength(0);
    expect(
      (
        await db
          .select()
          .from(trajectoryRevisions)
          .where(eq(trajectoryRevisions.id, onlyId))
      )[0]!.status,
    ).toBe("PROPOSED");

    const other = await seedProject("retain-foreign");
    const foreignProposal = await executePilotageCommand(other.pilotId, other.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceKind: "COGNITIVE_PROPOSAL",
      sourceRef: newId("cog"),
      actInstanceId: newId("act"),
      operation: "PROPOSE_TRAJECTORY",
      orientation: "Trajectoire d'un autre projet",
    });
    const foreignId = foreignProposal.effects.find((effect) => effect.effectKind === "PROPOSE")?.targetRef!;
    const home = await seedProject("retain-home");
    await executePilotageCommand(home.pilotId, home.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceKind: "COGNITIVE_PROPOSAL",
      sourceRef: newId("cog"),
      actInstanceId: newId("act"),
      operation: "PROPOSE_TRAJECTORY",
      orientation: "Trajectoire locale",
    });
    const foreignText = "Je retiens la trajectoire de l'autre projet.";
    const foreign = await userCommand({
      ...home,
      content: foreignText,
      expectedRevision: 1,
      operation: "RETAIN_TRAJECTORY",
      qualification: qualification({
        operation: "RETAIN_TRAJECTORY",
        capabilityId: "d5.pilotage_command",
        summary: "Étrangère",
        fragment: foreignText,
        statement: foreignText,
        referentId: foreignId,
      }),
    });
    expect(foreign.direct.status).toBe("REJECTED");
    expect(foreign.direct.reason ?? "").toMatch(/autre projet/);

    const typed = await seedProject("retain-type");
    const decision = await executePilotageCommand(typed.pilotId, typed.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: 0,
      sourceKind: "EXPLICIT_INTERACTION",
      sourceRef: newId("ui"),
      actInstanceId: newId("act"),
      operation: "RECORD_DECISION",
      statement: "Une décision n'est pas une trajectoire à retenir.",
      objectRef: "pas-une-trajectoire",
    });
    await executePilotageCommand(typed.pilotId, typed.projectId, {
      clientCommandKey: newId("ck"),
      expectedRevision: decision.revision ?? 1,
      sourceKind: "COGNITIVE_PROPOSAL",
      sourceRef: newId("cog"),
      actInstanceId: newId("act"),
      operation: "PROPOSE_TRAJECTORY",
      orientation: "Trajectoire réellement proposée",
    });
    const wrongType = "Je retiens cette décision comme trajectoire.";
    const mistyped = await userCommand({
      ...typed,
      content: wrongType,
      expectedRevision: (decision.revision ?? 1) + 1,
      operation: "RETAIN_TRAJECTORY",
      qualification: qualification({
        operation: "RETAIN_TRAJECTORY",
        capabilityId: "d5.pilotage_command",
        summary: "Mauvais type",
        fragment: wrongType,
        statement: wrongType,
        referentId: decision.decisionId!,
      }),
    });
    expect(mistyped.direct.status).toBe("REJECTED");
    expect(mistyped.direct.reason ?? "").toMatch(/n'en est pas une/);
    expect(
      await db
        .select()
        .from(trajectoryRevisions)
        .where(
          and(eq(trajectoryRevisions.projectId, typed.projectId), eq(trajectoryRevisions.status, "RETAINED")),
        ),
    ).toHaveLength(0);
  });
});
