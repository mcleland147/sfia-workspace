/**
 * Contract production wait and recovery of a DRAFT left OPEN without a pilot wait.
 * Synthetic rows on sfia_next_e2e. Not Procura and not RECETTE.
 */
import { eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import { db } from "@/db/client";
import { cognitiveWorkCheckpoints, cognitiveWorks, effectAttempts, humanDecisions, technicalContracts } from "@/db/schema";
import { saveInvestigationSnapshot } from "@/domains/conversation/investigation-persistence";
import {
  alignDraftProductionWait,
  restoreLostPilotWaitForDraft,
  revertUnproducedPilotWait,
} from "@/domains/execution/contract-pilot-wait";
import { resolvePreparationContractKey } from "@/domains/execution/realization-continuity";
import {
  createTechnicalContract,
  getTechnicalContract,
} from "@/domains/execution/technical-contract";
import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
import type { TechnicalContractBody } from "@/domains/execution/types";
import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
import { newId } from "@/lib/ids";

function body(mission: string): TechnicalContractBody {
  return withScriptedRestitution({
    title: mission,
    engagements: {
      willDo: mission,
      willNotDo: "Aucun effet externe",
      expectedResult: "Résultat local vérifiable",
      pilotControl: "Autorisation du Pilote",
    },
    volets: {
      mission,
      perimeter: "page locale",
      capabilitiesAuthority: "édition locale",
      stopConditions: "STOP si une donnée client apparaît",
      proofsSources: "compte rendu local",
      integrity: "empreinte du contrat",
    },
    instructionText: mission,
    risks: ["donnée fictive incomplète"],
    exclusions: ["réseau", "données client"],
    acceptance: { criteria: ["la page s'ouvre hors ligne"], expectedProofs: ["compte rendu local"] },
    executor: {
      kind: "CURSOR_SDK_LOCAL",
      capabilities: ["édition locale"],
      permissionsNeeded: ["lecture des documents"],
    },
    stopConditions: ["STOP si une donnée client apparaît"],
    reversibilityLimits: ["suppression des fichiers locaux"],
    gitScope: { required: false },
  });
}

async function workRow(id: string) {
  return (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, id)))[0]!;
}

describe("contract readiness continuity", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.match(/\/sfia_next_e2e(?:\?|$)/)) {
      throw new Error("refusing tests outside sfia_next_e2e");
    }
  });

  it("keeps AWAIT_PILOT across a technical save and refuses CONTINUE until an explicit resume", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    await db
      .update(cognitiveWorks)
      .set({ status: "OPEN", interruptCause: "AWAIT_PILOT" })
      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
    const current = await workRow(seeded.cognitiveWorkId);
    const state = JSON.parse(current.stateJson) as { desiredOutcome: string };
    const saved = await saveInvestigationSnapshot({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      projectId: seeded.projectId,
      workId: seeded.cognitiveWorkId,
      state: { ...state, desiredOutcome: "contrat applicable, relu" } as never,
    });
    expect(saved.bumped).toBe(true);
    const kept = await workRow(seeded.cognitiveWorkId);
    expect(kept.status).toBe("OPEN");
    expect(kept.interruptCause).toBe("AWAIT_PILOT");

    await db
      .update(cognitiveWorks)
      .set({ status: "OPEN", interruptCause: "CONTINUE" })
      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
    const again = await workRow(seeded.cognitiveWorkId);
    const againState = JSON.parse(again.stateJson) as { desiredOutcome: string };
    await saveInvestigationSnapshot({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      projectId: seeded.projectId,
      workId: seeded.cognitiveWorkId,
      state: { ...againState, desiredOutcome: "contrat applicable, seconde relecture" } as never,
    });
    const continued = await workRow(seeded.cognitiveWorkId);
    expect(continued.interruptCause).toBe("CONTINUE");
    const draft = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("Page locale après une cause CONTINUE"),
      markReady: false,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: continued.revision,
    });
    await expect(
      qualifyTechnicalContractReadyServerSide({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: draft.contractId,
        preparationId: seeded.preparationId,
      }),
    ).rejects.toThrow(/attente du pilote non établie/i);
    const restored = await restoreLostPilotWaitForDraft({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: draft.contractId,
    });
    expect(restored.revision).toBe(continued.revision);
    expect(restored.alreadyAdmissible).toBe(false);
    const after = await workRow(seeded.cognitiveWorkId);
    expect(after.revision).toBe(continued.revision);
    expect(after.interruptCause).toBe("AWAIT_PILOT");
    const row = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: draft.contractId,
    });
    expect(row.status).toBe("DRAFT");
    expect(row.fingerprint).toBe(draft.fingerprint);
    expect(row.version).toBe(1);
    expect(row.cognitiveRevision).toBe(continued.revision);
    const ready = await qualifyTechnicalContractReadyServerSide({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: draft.contractId,
      preparationId: seeded.preparationId,
    });
    expect(ready.status).toBe("READY");
    const attempts = await db
      .select()
      .from(effectAttempts)
      .where(eq(effectAttempts.projectId, seeded.projectId));
    expect(attempts).toHaveLength(0);
    const decisions = await db
      .select()
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, seeded.projectId));
    expect(decisions).toHaveLength(0);
  });

  it("aligns a new draft onto AWAIT_PILOT at the revision stored on the contract", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    await db
      .update(cognitiveWorks)
      .set({ status: "OPEN", interruptCause: "CONTINUE" })
      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
    const aligned = await alignDraftProductionWait({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      projectId: seeded.projectId,
      workId: seeded.cognitiveWorkId,
    });
    expect(aligned.changed).toBe(true);
    expect(aligned.interruptCause).toBe("AWAIT_PILOT");
    expect(aligned.revision).toBeGreaterThan(seeded.cognitiveRevision);
    const draft = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("Page locale d'un nouveau contrat"),
      markReady: false,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: aligned.revision,
    });
    const ready = await qualifyTechnicalContractReadyServerSide({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: draft.contractId,
      preparationId: seeded.preparationId,
    });
    expect(ready.status).toBe("READY");
    const stored = (
      await db.select().from(technicalContracts).where(eq(technicalContracts.id, draft.contractId))
    )[0]!;
    expect(stored.cognitiveRevision).toBe(aligned.revision);
    expect(stored.version).toBe(1);
  });

  it("does not convert a suspended work into a pilot wait", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const draft = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("Page locale suspendue"),
      markReady: false,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await db
      .update(cognitiveWorks)
      .set({ status: "SUSPENDED", interruptCause: "PROCESS_OR_LEASE_INTERRUPT" })
      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
    await expect(
      restoreLostPilotWaitForDraft({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: draft.contractId,
      }),
    ).rejects.toThrow(/n'est pas une attente perdue/i);
    const still = await workRow(seeded.cognitiveWorkId);
    expect(still.status).toBe("SUSPENDED");
    expect(still.interruptCause).toBe("PROCESS_OR_LEASE_INTERRUPT");
  });

  it("restores a null cause without moving the contract revision, as on the diagnosed draft", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    await db
      .update(cognitiveWorks)
      .set({ status: "OPEN", interruptCause: null })
      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
    await db.insert(cognitiveWorkCheckpoints).values({
      id: newId("cgcp"),
      workId: seeded.cognitiveWorkId,
      revision: seeded.cognitiveRevision,
      cause: "INVESTIGATION_SAVE",
      payloadJson: "{}",
      resourcesJson: "{}",
    });
    const draft = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("Page locale dont la cause a été perdue"),
      markReady: false,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await expect(
      qualifyTechnicalContractReadyServerSide({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: draft.contractId,
        preparationId: seeded.preparationId,
      }),
    ).rejects.toThrow(/attente du pilote non établie/i);
    const restored = await restoreLostPilotWaitForDraft({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: draft.contractId,
    });
    expect(restored.revision).toBe(seeded.cognitiveRevision);
    const ready = await qualifyTechnicalContractReadyServerSide({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: draft.contractId,
      preparationId: seeded.preparationId,
    });
    expect(ready.status).toBe("READY");
    const attempts = await db
      .select()
      .from(effectAttempts)
      .where(eq(effectAttempts.projectId, seeded.projectId));
    expect(attempts).toHaveLength(0);
  });

  it("withdraws the pilot wait when the draft is not kept", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    await db
      .update(cognitiveWorks)
      .set({ status: "OPEN", interruptCause: "CONTINUE" })
      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
    const aligned = await alignDraftProductionWait({
      pilotId: seeded.pilotId,
      preparationId: seeded.preparationId,
      projectId: seeded.projectId,
      workId: seeded.cognitiveWorkId,
    });
    expect(aligned.changed).toBe(true);
    const reverted = await revertUnproducedPilotWait({
      pilotId: seeded.pilotId,
      workId: seeded.cognitiveWorkId,
      revision: aligned.revision,
      previousInterrupt: aligned.previousInterrupt,
    });
    expect(reverted).toBe(true);
    const row = await workRow(seeded.cognitiveWorkId);
    expect(row.revision).toBe(aligned.revision);
    expect(row.interruptCause).toBe("CONTINUE");
    expect(row.status).toBe("OPEN");
  });

  it("refuses to resume a historical version or a work that moved past the contract", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    await db
      .update(cognitiveWorks)
      .set({ status: "OPEN", interruptCause: null })
      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
    await db.insert(cognitiveWorkCheckpoints).values({
      id: newId("cgcp"),
      workId: seeded.cognitiveWorkId,
      revision: seeded.cognitiveRevision,
      cause: "INVESTIGATION_SAVE",
      payloadJson: "{}",
      resourcesJson: "{}",
    });
    const first = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("Première version"),
      markReady: false,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("Deuxième version applicable"),
      markReady: false,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await expect(
      restoreLostPilotWaitForDraft({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: first.contractId,
      }),
    ).rejects.toThrow(/historique/i);
    await db
      .update(cognitiveWorks)
      .set({ revision: seeded.cognitiveRevision + 1 })
      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
    const current = (
      await db.select().from(technicalContracts).where(eq(technicalContracts.contractKey, key))
    ).sort((a, b) => b.version - a.version)[0]!;
    await expect(
      restoreLostPilotWaitForDraft({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: current.id,
      }),
    ).rejects.toThrow(/évolué/i);
  });

  it("does not treat a proposed contract key as an existing mission", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const resolved = await resolvePreparationContractKey({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
    });
    expect(resolved.contractKey).toBeNull();
    expect(resolved.ambiguous).toBe(false);
  });
});
