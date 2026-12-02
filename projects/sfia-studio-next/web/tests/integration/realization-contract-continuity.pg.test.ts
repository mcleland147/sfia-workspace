/**
 * Cycle 1 — intervention identity, contract versions, replay and authority.
 * PostgreSQL e2e only. No Nora LIVE and no Cursor LIVE.
 */
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { mkdirSync, mkdtempSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, technicalContracts } from "@/db/schema";
import {
  prepareCursorExecution,
  refuseCursorExecution,
} from "@/domains/execution/cursor-attempt-service";
import { assessTechnicalContractMandateApplicability } from "@/domains/execution/mandate-applicability";
import { closeRealizationIntervention } from "@/domains/execution/realization-continuity";
import {
  createTechnicalContract,
  getTechnicalContract,
  markTechnicalContractReady,
} from "@/domains/execution/technical-contract";
import type { TechnicalContractBody } from "@/domains/execution/types";
import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
import { __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sdk-adapter";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
import { newId } from "@/lib/ids";
import { StudioError } from "@/lib/http-errors";

function body(instruction: string, title = "Réalisation"): TechnicalContractBody {
  return withScriptedRestitution({
    title,
    engagements: {
      willDo: "qualifier le socle",
      willNotDo: "effet externe",
      expectedResult: "version identifiable",
      pilotControl: "D6",
    },
    volets: {
      mission: "continuité contractuelle",
      perimeter: "sandbox",
      capabilitiesAuthority: "scripted",
      stopConditions: "STOP",
      proofsSources: "empreinte",
      integrity: "fingerprint",
    },
    instructionText: instruction,
    risks: [],
    exclusions: [],
    acceptance: { criteria: ["version stable"], expectedProofs: ["empreinte"] },
    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
    stopConditions: ["STOP"],
    reversibilityLimits: ["pas de rollback automatique"],
    gitScope: null,
  });
}

describe("realization contract continuity", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) {
      throw new Error("refusing continuity tests outside sfia_next_e2e");
    }
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    const root = mkdtempSync(join(tmpdir(), "sfia-contract-continuity-"));
    mkdirSync(root, { recursive: true });
    process.env.SFIA_CURSOR_WORKSPACE_ROOT = root;
  });

  afterEach(() => {
    __resetScriptedCursorRunsForTests();
  });

  it("creates V1, versions V2, keeps V1, and ignores identical content", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const first = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("instruction v1"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
      continuityOperationId: newId("op"),
    });
    expect(first.version).toBe(1);
    expect(first.outcome).toBe("CREATED");
    expect(first.interventionId).toBeTruthy();

    const same = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("instruction v1"),
      continuityOperationId: newId("op"),
    });
    expect(same.outcome).toBe("UNCHANGED");
    expect(same.contractId).toBe(first.contractId);
    expect(same.version).toBe(1);

    const second = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("instruction v2"),
      basedOnContractId: first.contractId,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
      continuityOperationId: newId("op"),
    });
    expect(second.version).toBe(2);
    expect(second.interventionId).toBe(first.interventionId);
    const storedV2 = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: second.contractId,
    });
    expect(storedV2.supersedesContractId).toBe(first.contractId);
    const storedV1 = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: first.contractId,
    });
    expect(storedV1.version).toBe(1);
    expect(storedV1.body.instructionText).toBe("instruction v1");
    expect(storedV1.fingerprint).toBe(first.fingerprint);
  });

  it("replays one operation and orders two different concurrent updates", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const operationId = newId("op");
    const [a, b] = await Promise.all([
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: key,
        body: body("même opération"),
        continuityOperationId: operationId,
      }),
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: key,
        body: body("même opération"),
        continuityOperationId: operationId,
      }),
    ]);
    expect(a.contractId).toBe(b.contractId);
    const rows = await db
      .select({ id: technicalContracts.id })
      .from(technicalContracts)
      .where(eq(technicalContracts.contractKey, key));
    expect(rows).toHaveLength(1);

    const other = newId("rctr");
    const results = await Promise.all([
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: other,
        body: body("course A"),
        continuityOperationId: newId("op"),
      }),
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: other,
        body: body("course B"),
        continuityOperationId: newId("op"),
      }),
    ]);
    const versions = results.map((result) => result.version).sort();
    expect(versions).toEqual([1, 2]);
    expect(new Set(results.map((result) => result.contractId)).size).toBe(2);
  });

  it("refuses a stale predecessor and keeps distinct contracts in one intervention", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const v1 = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("base"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const v2 = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("suite"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await expect(
      createTechnicalContract({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        preparationId: seeded.preparationId,
        contractKey: key,
        body: body("trop tard"),
        basedOnContractId: v1.contractId,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });

    const sibling = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("autre contrat"),
      interventionId: v1.interventionId,
      interventionTitle: "autre titre volontairement proche",
    });
    expect(sibling.interventionId).toBe(v1.interventionId);
    expect(sibling.version).toBe(1);

    const unrelated = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("autre finalité", "Réalisation"),
    });
    expect(unrelated.interventionId).not.toBe(v1.interventionId);
  });

  it("blocks a historical version and a human refusal without a second effect", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation();
    const key = newId("rctr");
    const current = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("autorisable"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: key,
      body: body("version suivante"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const applicability = await assessTechnicalContractMandateApplicability({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: current.contractId,
    });
    expect(applicability.ok).toBe(false);
    await expect(
      prepareCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: current.contractId,
        correlationKey: newId("corr"),
        workspaceKey: "default",
      }),
    ).rejects.toBeInstanceOf(StudioError);

    const draftKey = newId("rctr");
    const draft = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: draftKey,
      body: body("brouillon"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: draftKey,
      body: body("brouillon suivant"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await expect(
      markTechnicalContractReady({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: draft.contractId,
        sourcesSufficient: true,
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });

    const live = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: body("refus"),
      markReady: true,
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: live.contractId,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    const refused = await refuseCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Non",
      inspectedFingerprint: live.fingerprint,
    });
    expect(refused.refused).toBe(true);
    expect(refused.status).toBe("CANCELLED");
    const attempts = await db
      .select({ id: effectAttempts.id, status: effectAttempts.status })
      .from(effectAttempts)
      .where(eq(effectAttempts.projectId, seeded.projectId));
    expect(attempts).toEqual([{ id: prepared.attemptId, status: "CANCELLED" }]);
  });

  it("isolates pilots and projects and refuses a closed intervention", async () => {
    const owner = await seedPilotProjectWithCognitiveFiliation("owner");
    const other = await seedPilotProjectWithCognitiveFiliation("other");
    const created = await createTechnicalContract({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      preparationId: owner.preparationId,
      contractKey: newId("rctr"),
      body: body("privé"),
    });
    await expect(
      getTechnicalContract({
        pilotId: other.pilotId,
        projectId: owner.projectId,
        contractId: created.contractId,
      }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
    await expect(
      getTechnicalContract({
        pilotId: owner.pilotId,
        projectId: other.projectId,
        contractId: created.contractId,
      }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
    await closeRealizationIntervention({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      interventionId: created.interventionId!,
      note: "clôture pilote",
    });
    await expect(
      createTechnicalContract({
        pilotId: owner.pilotId,
        projectId: owner.projectId,
        preparationId: owner.preparationId,
        contractKey: created.contractKey,
        body: body("après clôture"),
      }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
  });
});
