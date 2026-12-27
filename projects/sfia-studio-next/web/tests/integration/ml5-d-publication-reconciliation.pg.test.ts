/**
 * ML5-D — historical publication reconciliation on isolated e2e PostgreSQL.
 * Does not republish, does not invent provenance from content equality alone.
 */
import { afterAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  authorizedRepositories,
  documentPublicationRefs,
  documentRevisions,
  documents,
  humanDecisions,
  integrationAuthorizations,
  pilots,
  preparations,
  projects,
} from "@/db/schema";
import { GIT_PUBLICATION_HISTORICAL_ATTACH } from "@/domains/integrations/publication-historical-provenance";
import { resolveGitHubProvider } from "@/domains/integrations/github-provider";
import { gitBlobSha1 } from "@/domains/integrations/publication-reconciliation-proof";
import { reconcilePublicationRef } from "@/domains/integrations/publication-reconciliation-service";
import {
  resetScriptedStore,
  scriptedPutFile,
} from "@/domains/integrations/scripted-github-provider";
import { newId } from "@/lib/ids";

const CONTENT = "# Dossier architecture V2\n\nContenu historique de qualification D.\n";
const PATH = "docs/d-reconciliation/v2.md";
const FULL_NAME = "mcleland147/sfia-workspace";

describe("ML5-D historical publication reconciliation", () => {
  const pilotId = newId("pilot");
  const otherPilotId = newId("pilot");
  const projectId = newId("proj");
  const preparationId = newId("prep");
  const documentId = newId("doc");
  const revisionId = newId("drev");
  const authorizationId = newId("auth");
  const repositoryId = newId("arepo");

  afterAll(async () => {
    await db.delete(documentPublicationRefs).where(eq(documentPublicationRefs.projectId, projectId));
    await db.delete(humanDecisions).where(eq(humanDecisions.projectId, projectId));
    await db.delete(documentRevisions).where(eq(documentRevisions.id, revisionId));
    await db.delete(documents).where(eq(documents.id, documentId));
    await db.delete(preparations).where(eq(preparations.id, preparationId));
    await db.delete(authorizedRepositories).where(eq(authorizedRepositories.id, repositoryId));
    await db.delete(integrationAuthorizations).where(eq(integrationAuthorizations.id, authorizationId));
    await db.delete(projects).where(eq(projects.id, projectId));
    await db.delete(pilots).where(eq(pilots.id, pilotId));
    await db.delete(pilots).where(eq(pilots.id, otherPilotId));
    resetScriptedStore(pilotId);
  });

  it("reconciles a historical publication only with attested provenance, then stays idempotent", async () => {
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    resetScriptedStore(pilotId);
    const headSha = scriptedPutFile(pilotId, FULL_NAME, PATH, "main", CONTENT);

    await db.insert(pilots).values([
      { id: pilotId, githubUserId: `d4-${pilotId.slice(-6)}`, displayName: "Pilote D" },
      { id: otherPilotId, githubUserId: `d4o-${otherPilotId.slice(-6)}`, displayName: "Autre" },
    ]);
    await db.insert(preparations).values({ id: preparationId, ownerPilotId: pilotId });
    await db.insert(projects).values({ id: projectId, ownerPilotId: pilotId, name: "D4 hist" });
    await db.insert(documents).values({
      id: documentId,
      preparationId,
      projectId,
      ownerPilotId: pilotId,
      title: "Dossier architecture V2",
    });
    await db.insert(documentRevisions).values({
      id: revisionId,
      documentId,
      revisionNumber: 2,
      contentMarkdown: CONTENT,
      status: "AVAILABLE",
    });
    await db.insert(integrationAuthorizations).values({
      id: authorizationId,
      pilotId,
      provider: "github",
      status: "CONNECTED",
      installationId: "scripted-install-d4",
      accountLogin: "d4-pilot",
    });
    await db.insert(authorizedRepositories).values({
      id: repositoryId,
      pilotId,
      authorizationId,
      owner: "mcleland147",
      name: "sfia-workspace",
      fullName: FULL_NAME,
      status: "ACTIVE",
    });

    const base = {
      pilotId,
      projectId,
      documentId,
      revisionId,
      repositoryId,
      repositoryFullName: FULL_NAME,
      targetPath: PATH,
      targetBranch: "main",
      headSha,
      correlationKey: `d4-hist-${revisionId}`,
      reconciliationKind: "historical_reconciled" as const,
    };

    const contentOnly = await reconcilePublicationRef(base);
    expect(contentOnly.blocked).toBe(true);
    expect(contentOnly.publicationRefId).toBeNull();
    expect(contentOnly.reason).toMatch(/STUDIO_PROVENANCE_NOT_AVAILABLE|provenance/i);

    const decisionId = newId("hdec");
    await db.insert(humanDecisions).values({
      id: decisionId,
      projectId,
      pilotId,
      sourceKind: "PILOT",
      sourceRef: "d4-historical-attach",
      kind: GIT_PUBLICATION_HISTORICAL_ATTACH,
      objectRef: documentId,
      statement: "Rattacher la publication historique V2 sans republication.",
      state: "APPLICABLE",
      effectConditions: JSON.stringify({
        documentId,
        revisionId,
        repositoryId,
        targetPath: PATH,
        headSha,
      }),
    });

    const preview = await reconcilePublicationRef({
      ...base,
      pilotAttachmentDecisionId: decisionId,
      preview: true,
    });
    expect(preview.blocked).toBe(false);
    expect(preview.wouldInsert).toBe(true);
    expect(preview.publicationRefId).toBeNull();

    const inserted = await reconcilePublicationRef({
      ...base,
      pilotAttachmentDecisionId: decisionId,
    });
    expect(inserted.blocked).toBe(false);
    expect(inserted.publicationRefId).toBeTruthy();
    const row = (
      await db
        .select()
        .from(documentPublicationRefs)
        .where(eq(documentPublicationRefs.id, inserted.publicationRefId!))
    )[0]!;
    expect(row.effectAttemptId).toBeNull();
    expect(row.headSha).toBe(headSha);
    expect(row.targetPath).toBe(PATH);
    expect(gitBlobSha1(CONTENT)).toHaveLength(40);

    const replay = await reconcilePublicationRef({
      ...base,
      pilotAttachmentDecisionId: decisionId,
    });
    expect(replay.idempotent).toBe(true);
    expect(replay.publicationRefId).toBe(inserted.publicationRefId);
    const refs = await db
      .select()
      .from(documentPublicationRefs)
      .where(eq(documentPublicationRefs.projectId, projectId));
    expect(refs).toHaveLength(1);

    await expect(
      reconcilePublicationRef({
        ...base,
        pilotId: otherPilotId,
        pilotAttachmentDecisionId: decisionId,
        correlationKey: `d4-other-${revisionId}`,
      }),
    ).rejects.toThrow();
  });

  it("reconciles a merged pull request only from the publication HEAD, not the merge SHA", async () => {
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    const pilotId = newId("pilot");
    const projectId = newId("proj");
    const preparationId = newId("prep");
    const documentId = newId("doc");
    const revisionId = newId("drev");
    const authorizationId = newId("auth");
    const repositoryId = newId("arepo");
    resetScriptedStore(pilotId);
    scriptedPutFile(pilotId, FULL_NAME, PATH, "main", "# base\n");
    const publicationHead = scriptedPutFile(
      pilotId,
      FULL_NAME,
      PATH,
      "docs/atlas-initial-publication",
      CONTENT,
    );
    const provider = resolveGitHubProvider();
    const pr = await provider.createPullRequest({
      pilotId,
      fullName: FULL_NAME,
      title: "Publish V2",
      head: "docs/atlas-initial-publication",
      base: "main",
    });
    const merged = await provider.mergePullRequest({
      pilotId,
      fullName: FULL_NAME,
      prNumber: pr.number,
      expectedHeadSha: publicationHead,
    });
    expect(pr.headSha).toBe(publicationHead);
    expect(merged.sha).not.toBe(publicationHead);

    await db.insert(pilots).values({
      id: pilotId,
      githubUserId: `d4m-${pilotId.slice(-6)}`,
      displayName: "Pilote D merge",
    });
    await db.insert(preparations).values({ id: preparationId, ownerPilotId: pilotId });
    await db.insert(projects).values({ id: projectId, ownerPilotId: pilotId, name: "D4 merge" });
    await db.insert(documents).values({
      id: documentId,
      preparationId,
      projectId,
      ownerPilotId: pilotId,
      title: "Dossier architecture V2",
    });
    await db.insert(documentRevisions).values({
      id: revisionId,
      documentId,
      revisionNumber: 2,
      contentMarkdown: CONTENT,
      status: "AVAILABLE",
    });
    await db.insert(integrationAuthorizations).values({
      id: authorizationId,
      pilotId,
      provider: "github",
      status: "CONNECTED",
      installationId: "scripted-install-d4-merge",
      accountLogin: "d4-pilot",
    });
    await db.insert(authorizedRepositories).values({
      id: repositoryId,
      pilotId,
      authorizationId,
      owner: "mcleland147",
      name: "sfia-workspace",
      fullName: FULL_NAME,
      status: "ACTIVE",
    });
    const decisionId = newId("hdec");
    await db.insert(humanDecisions).values({
      id: decisionId,
      projectId,
      pilotId,
      sourceKind: "PILOT",
      sourceRef: "d4-historical-attach-merge",
      kind: GIT_PUBLICATION_HISTORICAL_ATTACH,
      objectRef: documentId,
      statement: "Rattacher la publication historique V2 fusionnée.",
      state: "APPLICABLE",
      effectConditions: JSON.stringify({
        documentId,
        revisionId,
        repositoryId,
        targetPath: PATH,
        headSha: publicationHead,
      }),
    });

    const wrongHead = await reconcilePublicationRef({
      pilotId,
      projectId,
      documentId,
      revisionId,
      repositoryId,
      repositoryFullName: FULL_NAME,
      targetPath: PATH,
      targetBranch: "main",
      headSha: merged.sha,
      prNumber: pr.number,
      correlationKey: `d4-wrong-head-${revisionId}`,
      reconciliationKind: "historical_reconciled",
      pilotAttachmentDecisionId: decisionId,
      preview: true,
    });
    expect(wrongHead.blocked).toBe(true);

    const wrongMerge = await reconcilePublicationRef({
      pilotId,
      projectId,
      documentId,
      revisionId,
      repositoryId,
      repositoryFullName: FULL_NAME,
      targetPath: PATH,
      targetBranch: "main",
      headSha: publicationHead,
      prNumber: pr.number,
      mergeCommitSha: "f".repeat(40),
      status: "MERGED",
      correlationKey: `d4-wrong-merge-${revisionId}`,
      reconciliationKind: "historical_reconciled",
      pilotAttachmentDecisionId: decisionId,
      preview: true,
    });
    expect(wrongMerge.blocked).toBe(true);

    const preview = await reconcilePublicationRef({
      pilotId,
      projectId,
      documentId,
      revisionId,
      repositoryId,
      repositoryFullName: FULL_NAME,
      targetPath: PATH,
      targetBranch: "main",
      headSha: publicationHead,
      prNumber: pr.number,
      mergeCommitSha: merged.sha,
      correlationKey: `d4-merge-${revisionId}`,
      reconciliationKind: "historical_reconciled",
      pilotAttachmentDecisionId: decisionId,
      preview: true,
    });
    expect(preview.blocked).toBe(false);
    expect(preview.wouldInsert).toBe(true);

    await db
      .update(authorizedRepositories)
      .set({ status: "REMOVED" })
      .where(eq(authorizedRepositories.id, repositoryId));
    const withdrawn = await reconcilePublicationRef({
      pilotId,
      projectId,
      documentId,
      revisionId,
      repositoryId,
      repositoryFullName: FULL_NAME,
      targetPath: PATH,
      targetBranch: "main",
      headSha: publicationHead,
      prNumber: pr.number,
      correlationKey: `d4-removed-${revisionId}`,
      reconciliationKind: "historical_reconciled",
      pilotAttachmentDecisionId: decisionId,
      preview: true,
    });
    expect(withdrawn.blocked).toBe(true);

    await db.delete(documentPublicationRefs).where(eq(documentPublicationRefs.projectId, projectId));
    await db.delete(humanDecisions).where(eq(humanDecisions.projectId, projectId));
    await db.delete(documentRevisions).where(eq(documentRevisions.id, revisionId));
    await db.delete(documents).where(eq(documents.id, documentId));
    await db.delete(preparations).where(eq(preparations.id, preparationId));
    await db.delete(authorizedRepositories).where(eq(authorizedRepositories.id, repositoryId));
    await db.delete(integrationAuthorizations).where(eq(integrationAuthorizations.id, authorizationId));
    await db.delete(projects).where(eq(projects.id, projectId));
    await db.delete(pilots).where(eq(pilots.id, pilotId));
    resetScriptedStore(pilotId);
  });
});
