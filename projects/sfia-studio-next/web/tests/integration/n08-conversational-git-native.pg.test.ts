/**
 * N08 R01 — conversational chain: authenticated turn, scripted Nora,
 * real git_native tool, post-turn mandate admission, D7 dispatch, SCRIPTED Git.
 */
import { beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  conversationTurnCommands,
  conversations,
  documentPublicationRefs,
  effectAttempts,
  pilots,
  preparations,
} from "@/db/schema";
import { newId } from "@/lib/ids";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { savePreparationDocument } from "@/domains/document/service";
import {
  completeGitHubAuthorization,
  startGitHubAuthorization,
} from "@/domains/integrations/authorization-service";
import { attachRepositoryToProject } from "@/domains/integrations/project-link-service";
import { resolveGitHubProvider } from "@/domains/integrations/github-provider";
import {
  getScriptedMutationCounts,
  resetScriptedMutationCounts,
  resetScriptedStore,
} from "@/domains/integrations/scripted-github-provider";
import { executeGitNativePublishDocument } from "@/domains/conversation/git-native-tool";
import { postUserMessageAndNora } from "@/domains/conversation/service";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import type { NoraGenerateInput, NoraGenerateResult } from "@/domains/conversation/nora-adapter";
import { asNoraQualification } from "../helpers/semantic-fixture-envelopes";

const FULL_NAME = "acme/docs-projet";
const BRANCH = "docs/atlas-documentation";

async function seed() {
  resetScriptedStore();
  const pilotId = newId("pilot");
  await db.insert(pilots).values({ id: pilotId, displayName: "n08-chain", githubUserId: `gh-${pilotId}` });
  const prep = await openOrCreatePreparation(pilotId);
  await updatePreview(pilotId, prep.id, "n08-chain", "s");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: refreshed.creationRevision,
    projectName: "n08-chain",
    previewSummary: "s",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED" || !created.projectId) throw new Error(created.status);
  const sessionId = newId("sid");
  const { state } = await startGitHubAuthorization(pilotId, "/settings/integrations", sessionId);
  const status = await completeGitHubAuthorization({ pilotId, state, studioSessionId: sessionId });
  const repoId = status.repositories.find((repo) => repo.fullName === FULL_NAME)?.id ?? status.repositories[0]!.id;
  await attachRepositoryToProject(pilotId, created.projectId, repoId);
  const provider = resolveGitHubProvider();
  const mainSha = await provider.getRefSha(pilotId, FULL_NAME, "main");
  await provider.createBranch(pilotId, FULL_NAME, BRANCH, mainSha);
  const saved = await savePreparationDocument(
    pilotId,
    prep.id,
    "Système documentaire",
    "# V1\n",
    undefined,
    { correlationKey: newId("ck") },
  );
  if (saved.status !== "AVAILABLE" || !("documentId" in saved) || !saved.documentId || !saved.revisionId) {
    throw new Error("document unavailable");
  }
  return {
    pilotId,
    projectId: created.projectId,
    preparationId: prep.id,
    repositoryId: repoId,
    documentId: saved.documentId,
    revisionId: saved.revisionId,
  };
}

function scriptedReply(
  input: NoraGenerateInput,
  qualification: NoraGenerateResult["qualification"],
): NoraGenerateResult {
  const policy = input.policyOverride ?? buildCognitivePolicy(input.userText);
  return {
    content: qualification.replyDraft,
    status: "COMPLETE",
    generationId: newId("gen"),
    mode: "deterministic-fixture",
    policy,
    modelRequested: policy.modelRequested,
    modelApplied: null,
    effortRequested: policy.effortRequested,
    effortApplied: null,
    attempts: [],
    toolCallsObserved: 1,
    d4CharsReturned: 0,
    observedToolSources: [],
    qualification,
  };
}

describe("N08 conversational git_native chain (PG / SCRIPTED)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) {
      throw new Error("refusing outside sfia_next_e2e");
    }
    process.env.STUDIO_LANE = "DEV";
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    delete process.env.OPENAI_API_KEY;
  });

  it("R01: turn authentifié → git_native → mandat → COMMITTED sur la branche qualifiée", async () => {
    const world = await seed();
    const clientTurnKey = newId("turn-r01");
    const path = "atlas/architecture/systeme-documentaire/v1.md";
    let toolCalls = 0;
    const qualification = asNoraQualification({
      status: "QUALIFIED",
      goal: "Publier le système documentaire V1",
      replyDraft: "Publication demandée sur la branche documentaire.",
      intents: [
        {
          id: "pub",
          capabilityId: "d7.prepare_publication",
          mode: "REQUEST_EFFECT",
          summary: "Publier la révision V1",
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
          parameters: {
            documentHint: "Système documentaire",
            objectRef: world.documentId,
            publicationPath: path,
            baseBranch: BRANCH,
            publicationBranch: BRANCH,
            openPullRequest: "false",
            effectConditionStatus: "NONE",
            repositoryFullName: FULL_NAME,
          },
        },
      ],
    });

    const turn = await postUserMessageAndNora(
      world.pilotId,
      world.preparationId,
      "Publie le système documentaire V1 sur docs/atlas-documentation. Je t'autorise à le faire.",
      {
        clientTurnKey,
        generateReply: async (input) => {
          const turnKey = input.toolScope?.activityContext?.clientTurnKey;
          if (turnKey && toolCalls === 0) {
            toolCalls += 1;
            await executeGitNativePublishDocument(
              {
                pilotId: world.pilotId,
                projectId: world.projectId,
                operationId: input.toolScope?.operationId ?? "op-r01",
                generationId: "gen-r01",
                budget: { remainingChars: 4000, remainingGitCalls: 4, remainingCalls: 4 },
                clientTurnKey: turnKey,
              },
              {
                repositoryId: world.repositoryId,
                branch: BRANCH,
                head: null,
                path,
                documentId: world.documentId,
                revisionId: world.revisionId,
                openPullRequest: "false",
              },
            );
          }
          return scriptedReply(input, qualification);
        },
      },
    );

    expect(toolCalls).toBe(1);
    expect(turn.missionProjection?.status).toBe("COMPLETED");
    const rows = await db
      .select()
      .from(effectAttempts)
      .where(and(eq(effectAttempts.pilotId, world.pilotId), eq(effectAttempts.projectId, world.projectId)));
    const native = rows.filter((row) => row.correlationKey.startsWith(`git-native-pub:${clientTurnKey}:`));
    const mission = rows.filter((row) => row.correlationKey.startsWith("pub:mission:"));
    expect(native).toHaveLength(1);
    expect(native[0]!.status).toBe("COMPLETED");
    expect(mission).toHaveLength(0);
    const plan = JSON.parse(native[0]!.planJson) as { publicationBranch: string; steps: string[] };
    expect(plan.publicationBranch).toBe(BRANCH);
    expect(plan.steps).toEqual(["PUBLISH_FILE"]);
    const refs = await db
      .select()
      .from(documentPublicationRefs)
      .where(eq(documentPublicationRefs.effectAttemptId, native[0]!.id));
    expect(refs).toHaveLength(1);
    expect(refs[0]!.status).toBe("COMMITTED");
    expect(refs[0]!.targetBranch).toBe(BRANCH);
    expect(refs[0]!.prNumber).toBeNull();
  }, 30_000);

  it("M01: mission AMBIGUOUS active ne bloque pas une publication directe nouvelle", async () => {
    const world = await seed();
    const conversation = (
      await db.select().from(conversations).where(eq(conversations.projectId, world.projectId)).limit(1)
    )[0]!;
    const oldAttemptId = newId("efx");
    const oldKey = "turn-45336cd5-9782-46e6-8414-ed4367472055";
    await db.insert(effectAttempts).values({
      id: oldAttemptId,
      pilotId: world.pilotId,
      projectId: world.projectId,
      kind: "GIT_PUBLICATION",
      status: "AMBIGUOUS",
      correlationKey: `pub:mission:${oldKey}`,
      fingerprint: "f".repeat(32),
      planJson: JSON.stringify({
        documentId: world.documentId,
        revisionId: world.revisionId,
        targetBranch: "main",
        publicationBranch: "docs/atlas-documentation",
        targetPath: "atlas/architecture/systeme-documentaire/v1.md",
        steps: ["CREATE_BRANCH", "PUBLISH_FILE", "OPEN_PR"],
      }),
      resultJson: "{}",
    });
    await db.insert(conversationTurnCommands).values({
      id: newId("tcmd"),
      conversationId: conversation.id,
      ownerPilotId: world.pilotId,
      clientTurnKey: oldKey,
      requestFingerprint: oldKey,
      operationId: newId("op"),
      status: "COMPLETE",
      resultJson: JSON.stringify({
        missionProjection: {
          clientIntentKey: oldKey,
          status: "ACTIVE",
          goalSummary: "Publication Git (mandat conversationnel — dispatch en cours)",
          restitution: "DELIVERED",
          steps: [
            {
              id: "d7_prepare",
              capabilityId: "d7.prepare_publication",
              status: "WAITING",
              attemptId: oldAttemptId,
              documentId: world.documentId,
              revisionId: world.revisionId,
            },
          ],
        },
      }),
    });

    const clientTurnKey = newId("turn-m01");
    const path = "atlas/architecture/systeme-documentaire/v1.md";
    const qualification = asNoraQualification({
      status: "QUALIFIED",
      goal: "Publier sur la branche existante",
      replyDraft: "Publication demandée.",
      intents: [
        {
          id: "dispatch-publication-v1",
          capabilityId: "d7.dispatch_publication",
          mode: "REQUEST_EFFECT",
          summary: "Publier sans branche dédiée ni PR",
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
          parameters: {
            objectRef: world.documentId,
            publicationPath: path,
            publicationBranch: BRANCH,
            openPullRequest: "false",
            repositoryFullName: FULL_NAME,
            effectConditionStatus: "NONE",
          },
        },
      ],
    });
    resetScriptedMutationCounts(world.pilotId);
    const turn = await postUserMessageAndNora(
      world.pilotId,
      world.preparationId,
      "Publie la V1 sur docs/atlas-documentation sans nouvelle branche ni pull request. Je t'autorise.",
      {
        clientTurnKey,
        generateReply: async (input) => {
          const turnKey = input.toolScope?.activityContext?.clientTurnKey;
          if (turnKey) {
            await executeGitNativePublishDocument(
              {
                pilotId: world.pilotId,
                projectId: world.projectId,
                operationId: input.toolScope?.operationId ?? "op-m01",
                generationId: "gen-m01",
                budget: { remainingChars: 4000, remainingGitCalls: 4, remainingCalls: 4 },
                clientTurnKey: turnKey,
              },
              {
                repositoryId: world.repositoryId,
                branch: BRANCH,
                head: null,
                path,
                documentId: world.documentId,
                revisionId: world.revisionId,
                openPullRequest: "false",
              },
            );
          }
          return scriptedReply(input, qualification);
        },
      },
    );

    expect(String(turn.pendingBlockReason ?? "")).not.toMatch(/S05_MISSION_BLOCKS/);
    expect(turn.missionProjection?.status).toBe("COMPLETED");
    const counts = getScriptedMutationCounts(world.pilotId);
    expect(counts.createBranch).toBe(0);
    expect(counts.createPR).toBe(0);
    expect(counts.putFileContents).toBe(1);
    const old = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, oldAttemptId)).limit(1)
    )[0]!;
    expect(old.status).toBe("AMBIGUOUS");
    const native = (
      await db
        .select()
        .from(effectAttempts)
        .where(eq(effectAttempts.correlationKey, `git-native-pub:${clientTurnKey}:doc:${world.documentId}:${world.revisionId}:${path}`))
    )[0]!;
    expect(native.status).toBe("COMPLETED");
    const refs = await db
      .select()
      .from(documentPublicationRefs)
      .where(eq(documentPublicationRefs.effectAttemptId, native.id));
    expect(refs[0]?.status).toBe("COMMITTED");
    expect(refs[0]?.prNumber).toBeNull();
  }, 30_000);
});
