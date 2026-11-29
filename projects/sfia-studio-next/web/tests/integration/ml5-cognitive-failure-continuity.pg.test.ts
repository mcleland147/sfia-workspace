/**
 * Anomaly 04 — a technical qualification failure must not create or complete a work.
 * PostgreSQL is the isolated e2e database. No provider call.
 */
import { describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { pilots, preparations } from "@/db/schema";
import { newId } from "@/lib/ids";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import {
  checkpointCognitiveWork,
  getCognitiveWork,
  listCognitiveWorksForPreparation,
  openOrResumeCognitiveWork,
  releaseCognitiveWorkLease,
} from "@/domains/conversation/cognitive-work";
import { runCognitiveConductor } from "@/domains/conversation/cognitive-conductor";
import {
  isTechnicalQualificationFailure,
  runNoraCognitiveTurn,
} from "@/domains/conversation/run-nora-cognitive-turn";
import { unavailableQualification } from "@/domains/conversation/semantic-qualification";
import type { NoraGenerateResult } from "@/domains/conversation/nora-adapter";
import {
  createEmptyInvestigation,
  evaluateContractReadiness,
} from "@/domains/conversation/investigation-state";

const dockerOk = () =>
  Boolean(process.env.DATABASE_URL?.includes("5433")) &&
  Boolean(process.env.DATABASE_URL?.includes("sfia_next_e2e"));

function failureReply(): NoraGenerateResult {
  const policy = buildCognitivePolicy("cadrage");
  return {
    generationId: `gen_${newId("fail")}`,
    mode: "deterministic-fixture",
    status: "UNKNOWN",
    content:
      "Je n’ai pas pu terminer cette réponse et aucun acquis de lecture n’a été consolidé.",
    policy,
    modelRequested: policy.modelRequested,
    modelApplied: null,
    effortRequested: policy.effortRequested,
    effortApplied: null,
    attempts: [],
    toolCallsObserved: 2,
    d4CharsReturned: 0,
    qualification: unavailableQualification("PROVIDER_SCHEMA_OR_OUTPUT"),
  };
}

describe.skipIf(!dockerOk())("cognitive failure leaves the open work intact", () => {
  it("rejects two failures, then resumes the same work", async () => {
    expect(process.env.DATABASE_URL).toMatch(/\/sfia_next_e2e(?:\?|$)/);
    const pilot = (
      await db.select().from(pilots).where(eq(pilots.githubUserId, "dev-github-a")).limit(1)
    )[0];
    if (!pilot) throw new Error("Pilot A missing");
    const prepId = newId("prep");
    await db.insert(preparations).values({
      id: prepId,
      ownerPilotId: pilot.id,
      previewName: "Anomaly 04 continuity",
      status: "OPEN",
    });
    const opened = await openOrResumeCognitiveWork({
      pilotId: pilot.id,
      preparationId: prepId,
      objective: "Cadrage de l'atelier",
      forceNew: true,
    });
    const state = evaluateContractReadiness({
      ...createEmptyInvestigation("Cadrage de l'atelier"),
      conclusions: ["règle d'attente conservée"],
    });
    const checkpointed = await checkpointCognitiveWork({
      pilotId: pilot.id,
      workId: opened.work.id,
      ownerToken: opened.ownerToken,
      expectedRevision: opened.work.revision,
      cause: "AWAIT_PILOT",
      state,
      status: "OPEN",
      interruptCause: "AWAIT_PILOT",
    });
    await releaseCognitiveWorkLease({
      workId: opened.work.id,
      ownerToken: opened.ownerToken,
      status: "OPEN",
      interruptCause: "AWAIT_PILOT",
    });
    const before = await getCognitiveWork({
      pilotId: pilot.id,
      workId: opened.work.id,
    });

    const fail = async () =>
      runNoraCognitiveTurn({
        pilotId: pilot.id,
        preparationId: prepId,
        userText: "Reprendre le cadrage",
        contextSnippets: [],
        generateReply: async () => failureReply(),
      });

    const first = await fail();
    const second = await fail();
    expect(isTechnicalQualificationFailure(first)).toBe(true);
    expect(first.conductor.workId).toBe("");
    expect(second.conductor.workId).toBe("");
    expect(first.status).toBe("UNKNOWN");

    const afterFailures = await getCognitiveWork({
      pilotId: pilot.id,
      workId: opened.work.id,
    });
    expect(afterFailures.revision).toBe(before.revision);
    expect(afterFailures.status).toBe("OPEN");
    expect(afterFailures.interruptCause).toBe("AWAIT_PILOT");
    expect(afterFailures.objective).toBe("Cadrage de l'atelier");
    expect(afterFailures.state.conclusions).toEqual(["règle d'attente conservée"]);
    const listed = await listCognitiveWorksForPreparation({
      pilotId: pilot.id,
      preparationId: prepId,
    });
    expect(listed).toHaveLength(1);

    const claimed = await runCognitiveConductor({
      pilotId: pilot.id,
      preparationId: prepId,
      objective: "Cadrage de l'atelier",
      workId: opened.work.id,
      runSegment: async () => ({
        replyText: failureReply().content,
        qualification: failureReply().qualification,
        investigation: createEmptyInvestigation("ne pas remplacer"),
        continueWork: false,
        technicalFailure: true,
        resourcesDelta: {},
      }),
    });
    expect(claimed.work.status).toBe("OPEN");
    expect(claimed.work.interruptCause).toBe("AWAIT_PILOT");
    const afterClaim = await getCognitiveWork({
      pilotId: pilot.id,
      workId: opened.work.id,
    });
    expect(afterClaim.status).toBe("OPEN");
    expect(afterClaim.ownerToken).toBeNull();
    expect(afterClaim.objective).toBe("Cadrage de l'atelier");
    expect(afterClaim.state.conclusions).toEqual(["règle d'attente conservée"]);
    expect(afterClaim.revision).toBe(before.revision + 1);

    const resumed = await runNoraCognitiveTurn({
      pilotId: pilot.id,
      preparationId: prepId,
      userText: "Le cadrage peut être formalisé",
      contextSnippets: [],
      generateReply: async () => {
        const policy = buildCognitivePolicy("cadrage");
        return {
          ...failureReply(),
          status: "COMPLETE",
          content: "La base est suffisante.",
          generationId: "gen_continue",
          policy,
          qualification: {
            schemaVersion: "ml4c-sem-qual-v1",
            status: "QUALIFIED",
            goal: "formaliser le cadrage",
            projectIntention: "",
            desiredOutcome: "",
            initialScope: "",
            proposedProjectName: "",
            intents: [],
            replyDraft: "La base est suffisante.",
            cognitiveWorkRelation: "CONTINUE",
            proposedCognitiveWorkId: opened.work.id,
            workDisposition: "AWAIT_PILOT",
          },
        };
      },
    });
    expect(resumed.conductor.workId).toBe(opened.work.id);
    expect(resumed.status).toBe("COMPLETE");
    const afterResume = await getCognitiveWork({
      pilotId: pilot.id,
      workId: opened.work.id,
    });
    expect(afterResume.state.conclusions).toContain("règle d'attente conservée");
    const finalList = await listCognitiveWorksForPreparation({
      pilotId: pilot.id,
      preparationId: prepId,
    });
    expect(finalList.map((work) => work.id)).toEqual([opened.work.id]);
    expect(checkpointed.id).toBe(opened.work.id);
  });
});
