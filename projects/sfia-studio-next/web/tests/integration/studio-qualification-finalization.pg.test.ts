/**
 * Discriminant proofs for the four C2A residual corrections.
 * The HTTP qualification route and the post-collection owner are both exercised.
 */
import { beforeAll, describe, expect, it, vi } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

vi.mock("@/domains/identity/session", () => ({
  requireStudioSession: vi.fn(),
}));

import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  effectAttempts,
  realizationHandoffs,
  realizationInterventions,
  realizationQualifications,
  technicalContracts,
} from "@/db/schema";
import { POST, GET } from "@/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route";
import { requireStudioSession } from "@/domains/identity/session";
import {
  authorizeCursorExecution,
  dispatchCursorExecution,
  prepareCursorExecution,
} from "@/domains/execution/cursor-attempt-service";
import { createTechnicalContract } from "@/domains/execution/technical-contract";
import { __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sdk-adapter";
import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
import type { TechnicalContractBody } from "@/domains/execution/types";
import { readRealizationHandoffReport } from "@/domains/proofs/d8-evidence-read";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
import { newId } from "@/lib/ids";

const hasDb = Boolean(process.env.DATABASE_URL);

function contractBody(gitRequired: boolean): TechnicalContractBody {
  return withScriptedRestitution({
    title: "C2A finalization",
    engagements: {
      willDo: "qualify from retained observations",
      willNotDo: "rescan a changed workspace",
      expectedResult: "same verdict",
      pilotControl: "D6",
    },
    volets: {
      mission: "c2a",
      perimeter: "sandbox",
      capabilitiesAuthority: "scripted",
      stopConditions: "STOP",
      proofsSources: "workspace",
      integrity: "fp",
    },
    instructionText: "scripted retained observations",
    risks: [],
    exclusions: [],
    acceptance: {
      criteria: ["src/widget.ts export processWidget"],
      expectedProofs: ["fichier"],
    },
    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
    stopConditions: ["STOP"],
    reversibilityLimits: ["no rollback"],
    gitScope: { required: gitRequired, gitEffect: "read" },
  });
}

async function runScripted(gitRequired: boolean) {
  __resetScriptedCursorRunsForTests();
  const seed = await seedPilotProjectWithCognitiveFiliation();
  const contract = await createTechnicalContract({
    pilotId: seed.pilotId,
    projectId: seed.projectId,
    preparationId: seed.preparationId,
    contractKey: `c2a-fin-${gitRequired ? "git" : "local"}-${newId("k")}`,
    body: contractBody(gitRequired),
    markReady: true,
    sourcesSufficient: true,
    cognitiveWorkId: seed.cognitiveWorkId,
    cognitiveRevision: seed.cognitiveRevision,
  });
  const prep = await prepareCursorExecution({
    pilotId: seed.pilotId,
    projectId: seed.projectId,
    contractId: contract.contractId,
    correlationKey: newId("corr"),
    workspaceKey: "default",
  });
  const attempt = (
    await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
  )[0]!;
  const cwd = (JSON.parse(attempt.planJson) as { workspaceCwd: string }).workspaceCwd;
  mkdirSync(join(cwd, "src"), { recursive: true });
  mkdirSync(join(cwd, ".sfia", "attempts", prep.attemptId), { recursive: true });
  writeFileSync(
    join(cwd, "src/widget.ts"),
    "export function processWidget(input: string) { return input.trim(); }\n",
  );
  writeFileSync(
    join(cwd, `.sfia/attempts/${prep.attemptId}/realization-report.md`),
    [`# Rapport`, `attemptId: ${prep.attemptId}`, `contractFingerprint: ${contract.fingerprint}`, `filesCreated: src/widget.ts`].join("\n"),
  );
  await authorizeCursorExecution({
    pilotId: seed.pilotId,
    projectId: seed.projectId,
    attemptId: prep.attemptId,
    statement: "ok",
    inspectedFingerprint: contract.fingerprint,
    confirmed: true,
  });
  await dispatchCursorExecution({
    pilotId: seed.pilotId,
    projectId: seed.projectId,
    attemptId: prep.attemptId,
  });
  return { seed, prep, cwd };
}

describe.skipIf(!hasDb)("C2A finalization discriminants", () => {
  beforeAll(() => {
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    delete process.env.SFIA_CURSOR_SCRIPTED_PHASED;
    process.env.SFIA_CURSOR_WORKSPACE_ROOT = mkdtempSync(join(tmpdir(), "sfia-c2a-fin-"));
    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
    process.env.SFIA_D8_COGNITIVE_CRITERIA_LIVE = "0";
  });

  it("keeps the explicit route on the observations retained by collection", async () => {
    const { seed, prep, cwd } = await runScripted(false);
    const stored = (
      await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, prep.attemptId)).limit(1)
    )[0];
    const handoff = (
      await db.select().from(realizationHandoffs).where(eq(realizationHandoffs.attemptId, prep.attemptId)).limit(1)
    )[0];
    expect(stored?.verdict).toBe("CONFORMING");
    rmSync(join(cwd, "src/widget.ts"));
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId: seed.pilotId,
      sessionId: "c2a",
      authMode: "dev",
    } as never);
    const response = await POST(
      new Request("http://127.0.0.1/qualification", {
        method: "POST",
        body: JSON.stringify({
          requalify: true,
          reason: "parité des entrées retenues",
          requalifyMode: "judgment_correction",
          newProofRef: handoff?.id,
        }),
      }),
      { params: Promise.resolve({ projectId: seed.projectId, attemptId: prep.attemptId }) },
    );
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body.verdict).toBe(stored?.verdict);
    expect(body.limits.join("\n")).toMatch(/OBSERVATIONS_RETAINED/);
    expect(body.conformityProven).toBe(true);
  });

  it("applies a required Git observation on both entry points", async () => {
    const { seed, prep } = await runScripted(true);
    const stored = (
      await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, prep.attemptId)).limit(1)
    )[0];
    const handoff = (
      await db.select().from(realizationHandoffs).where(eq(realizationHandoffs.attemptId, prep.attemptId)).limit(1)
    )[0];
    expect(stored?.verdict).not.toBe("CONFORMING");
    expect(stored?.limitsJson).toMatch(/Git requis|Git D9/);
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId: seed.pilotId,
      sessionId: "c2a",
      authMode: "dev",
    } as never);
    const response = await POST(
      new Request("http://127.0.0.1/qualification", {
        method: "POST",
        body: JSON.stringify({
          requalify: true,
          reason: "même observation Git",
          requalifyMode: "judgment_correction",
          newProofRef: handoff?.id,
        }),
      }),
      { params: Promise.resolve({ projectId: seed.projectId, attemptId: prep.attemptId }) },
    );
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body.verdict).toBe(stored?.verdict);
    expect(body.conformityProven).toBe(false);
    expect(body.limits.join("\n")).toMatch(/Git/);
  });

  it("refuses an unlinked repository and still reads a mandated local proof", async () => {
    const now = new Date();
    const pilotId = newId("pilot");
    const otherPilotId = newId("pilot");
    const projectId = newId("proj");
    const interventionId = newId("riv");
    const contractId = newId("tctr");
    const attemptId = newId("efx");
    const localAttemptId = newId("efx");
    const handoffId = newId("rhf");
    const localHandoffId = newId("rhf");
    const qualId = newId("rqual");
    const { pilots, projects } = await import("@/db/schema");
    await db.insert(pilots).values([
      { id: pilotId, githubUserId: `dev-a-${pilotId.slice(-6)}`, displayName: "Owner" },
      { id: otherPilotId, githubUserId: `dev-b-${otherPilotId.slice(-6)}`, displayName: "Other" },
    ]);
    await db.insert(projects).values({ id: projectId, ownerPilotId: pilotId, name: "Access" });
    await db.insert(realizationInterventions).values({
      id: interventionId,
      projectId,
      ownerPilotId: pilotId,
      title: "Access",
      objective: "rights",
    });
    await db.insert(technicalContracts).values({
      id: contractId,
      projectId,
      pilotId,
      interventionId,
      contractKey: "access",
      version: 1,
      fingerprint: "fp-access",
      status: "READY",
      instructionText: "local",
      createdAt: now,
      updatedAt: now,
    });
    await db.insert(effectAttempts).values([
      {
        id: attemptId,
        pilotId,
        projectId,
        kind: "CURSOR_EXECUTION",
        status: "COMPLETED",
        correlationKey: `unlinked-${attemptId}`,
        fingerprint: "fp-access",
        planJson: JSON.stringify({
          contractId,
          contractFingerprint: "fp-access",
          effectProviderMode: "LIVE",
          gitScope: { repositoryFullName: "example/never-linked", required: true },
        }),
        resultJson: "{}",
        createdAt: now,
        updatedAt: now,
      },
      {
        id: localAttemptId,
        pilotId,
        projectId,
        kind: "CURSOR_EXECUTION",
        status: "COMPLETED",
        correlationKey: `local-${localAttemptId}`,
        fingerprint: "fp-access",
        planJson: JSON.stringify({
          contractId,
          contractFingerprint: "fp-access",
          effectProviderMode: "SCRIPTED",
          gitScope: { repositoryFullName: "local-bare/scripted-restitution", required: false },
        }),
        resultJson: "{}",
        createdAt: now,
        updatedAt: now,
      },
    ]);
    await db.insert(realizationHandoffs).values([
      {
        id: handoffId,
        attemptId,
        projectId,
        pilotId,
        contractId,
        contractVersion: 1,
        contractFingerprint: "fp-access",
        status: "RECEIVED",
        reportMarkdown: "secret report body",
        manifestJson: "{}",
        integrityHash: "hash-unlinked",
        sourceKind: "CURSOR",
        createdAt: now,
        updatedAt: now,
      },
      {
        id: localHandoffId,
        attemptId: localAttemptId,
        projectId,
        pilotId,
        contractId,
        contractVersion: 1,
        contractFingerprint: "fp-access",
        status: "RECEIVED",
        reportMarkdown: "local proof body",
        manifestJson: "{}",
        integrityHash: "hash-local",
        sourceKind: "CURSOR",
        createdAt: now,
        updatedAt: now,
      },
    ]);
    await db.insert(realizationQualifications).values({
      id: qualId,
      attemptId,
      handoffId,
      projectId,
      pilotId,
      status: "RECORDED",
      rubricsJson: JSON.stringify([{ key: "resume", content: "secret report body" }]),
      verdict: "PARTIAL",
      noraAnalysisMarkdown: "avis secret dérivé",
      limitsJson: "[]",
      historyJson: JSON.stringify([{ verdict: "PARTIAL", noraAnalysisMarkdown: "avis secret dérivé", content: "secret report body" }]),
      createdAt: now,
      updatedAt: now,
    });
    const denied = await readRealizationHandoffReport({
      pilotId,
      projectId,
      attemptId,
      budget: { remainingCalls: 3, remainingChars: 4000 },
    });
    expect(denied.coverage).toBe("DENIED");
    expect(denied.content).toBeNull();
    expect("reason" in denied ? denied.reason : null).toBe("ORIGIN_UNDETERMINED");
    const other = await readRealizationHandoffReport({
      pilotId: otherPilotId,
      projectId,
      attemptId,
      budget: { remainingCalls: 3, remainingChars: 4000 },
    });
    expect(other.content).toBeNull();
    const local = await readRealizationHandoffReport({
      pilotId,
      projectId,
      attemptId: localAttemptId,
      budget: { remainingCalls: 3, remainingChars: 4000 },
    });
    expect(local.content).toContain("local proof body");
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId,
      sessionId: "c2a",
      authMode: "dev",
    } as never);
    const listed = await GET(
      new Request("http://127.0.0.1/qualification"),
      { params: Promise.resolve({ projectId, attemptId }) },
    );
    const listedBody = await listed.json();
    expect(JSON.stringify(listedBody)).not.toContain("secret report body");
    expect(JSON.stringify(listedBody)).not.toContain("avis secret dérivé");
    const posted = await POST(
      new Request("http://127.0.0.1/qualification", {
        method: "POST",
        body: JSON.stringify({
          requalify: true,
          reason: "projection restreinte",
          requalifyMode: "judgment_correction",
          newProofRef: handoffId,
        }),
      }),
      { params: Promise.resolve({ projectId, attemptId }) },
    );
    const postedBody = await posted.json();
    expect(JSON.stringify(postedBody)).not.toContain("secret report body");
    expect(JSON.stringify(postedBody)).not.toContain("avis secret dérivé");
  });
});
