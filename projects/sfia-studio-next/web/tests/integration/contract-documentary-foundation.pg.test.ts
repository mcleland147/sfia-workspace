/**
 * Cycle 1 — recorded document publications beyond the three recent snippets.
 * Isolated e2e database. No GitHub REAL write. No business repository.
 */
import { beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  documentPublicationRefs,
  documentRevisions,
  documents,
  pilots,
  preparations,
} from "@/db/schema";
import { newId } from "@/lib/ids";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { createProjectCommand } from "@/domains/preparation/create-project";
import {
  completeGitHubAuthorization,
  startGitHubAuthorization,
} from "@/domains/integrations/authorization-service";
import { attachRepositoryToProject } from "@/domains/integrations/project-link-service";
import {
  getScriptedGitHubProvider,
  resetScriptedStore,
} from "@/domains/integrations/scripted-github-provider";
import {
  listRecordedDocumentPublications,
  readProjectDocumentRevision,
} from "@/domains/conversation/d4-read-tools";

async function seedProject(label: string) {
  resetScriptedStore();
  const pilotId = newId("pilot");
  await db.insert(pilots).values({ id: pilotId, displayName: label, githubUserId: `gh-${pilotId}` });
  const prep = await openOrCreatePreparation(pilotId);
  await updatePreview(pilotId, prep.id, label, "s");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0];
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: refreshed!.creationRevision,
    projectName: label,
    previewSummary: "s",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED" || !created.projectId) {
    throw new Error(`seed failed: ${created.status}`);
  }
  const sessionId = newId("sid");
  const { state } = await startGitHubAuthorization(pilotId, "/settings/integrations", sessionId);
  const status = await completeGitHubAuthorization({
    pilotId,
    state,
    studioSessionId: sessionId,
  });
  const repositoryId = status.repositories[0]!.id;
  await attachRepositoryToProject(pilotId, created.projectId, repositoryId);
  getScriptedGitHubProvider();
  return { pilotId, projectId: created.projectId, preparationId: prep.id, repositoryId };
}

describe("recorded document publications (PG / scripted)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    expect(process.env.DATABASE_URL).toMatch(/\/sfia_next_e2e(?:\?|$)/);
    process.env.STUDIO_LANE = "DEV";
    process.env.STUDIO_E2E = "1";
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    delete process.env.STUDIO_GITHUB_ALLOW_MUTATIONS;
    delete process.env.OPENAI_API_KEY;
  });

  it("returns older recorded commits, and nothing for another pilot", async () => {
    const owner = await seedProject("socle-doc");
    const other = newId("pilot");
    await db.insert(pilots).values({ id: other, displayName: "autre", githubUserId: `gh-${other}` });
    const documentId = newId("doc");
    const olderRevision = newId("drev");
    const newerRevision = newId("drev");
    await db.insert(documents).values({
      id: documentId,
      preparationId: owner.preparationId,
      projectId: owner.projectId,
      ownerPilotId: owner.pilotId,
      title: "Règles locales",
    });
    await db.insert(documentRevisions).values([
      {
        id: olderRevision,
        documentId,
        revisionNumber: 1,
        contentMarkdown: "version ancienne",
        status: "AVAILABLE",
      },
      {
        id: newerRevision,
        documentId,
        revisionNumber: 2,
        contentMarkdown: "version récente",
        status: "AVAILABLE",
      },
    ]);
    const olderSha = "1111111111111111111111111111111111111111";
    const newerSha = "2222222222222222222222222222222222222222";
    const extra = ["3", "4", "5", "6"].map((n) => ({
      id: newId("dpr"),
      projectId: owner.projectId,
      pilotId: owner.pilotId,
      documentId,
      revisionId: newerRevision,
      repositoryId: owner.repositoryId,
      targetPath: `docs/regles-${n}.md`,
      targetBranch: "main",
      headSha: `${n.repeat(40)}`.slice(0, 40),
      status: "PUBLISHED",
      updatedAt: new Date("2026-12-01T00:00:00Z"),
    }));
    await db.insert(documentPublicationRefs).values([
      {
        id: newId("dpr"),
        projectId: owner.projectId,
        pilotId: owner.pilotId,
        documentId,
        revisionId: olderRevision,
        repositoryId: owner.repositoryId,
        targetPath: "docs/regles.md",
        targetBranch: "main",
        headSha: olderSha,
        status: "PUBLISHED",
        updatedAt: new Date("2026-11-01T00:00:00Z"),
      },
      {
        id: newId("dpr"),
        projectId: owner.projectId,
        pilotId: owner.pilotId,
        documentId,
        revisionId: newerRevision,
        repositoryId: owner.repositoryId,
        targetPath: "docs/regles.md",
        targetBranch: "main",
        headSha: newerSha,
        status: "PUBLISHED",
        updatedAt: new Date("2026-12-02T00:00:00Z"),
      },
      ...extra,
    ]);

    const facts = await listRecordedDocumentPublications(owner.pilotId, documentId);
    expect(facts.observation).toBe("recorded");
    expect(facts.publications.length).toBeGreaterThan(3);
    expect(facts.publications.map((item) => item.commitSha)).toContain(olderSha);
    expect(facts.publications.map((item) => item.commitSha)).toContain(newerSha);
    expect(facts.publications.map((item) => item.revisionId)).toEqual(
      expect.arrayContaining([olderRevision, newerRevision]),
    );
    expect(facts.note).toMatch(/n'établit pas l'absence/);
    expect(olderSha).toHaveLength(40);

    const absent = await listRecordedDocumentPublications(owner.pilotId, newId("doc"));
    expect(absent.observation).toBe("no_recorded_publication");
    expect(absent.publications).toEqual([]);

    const isolated = await listRecordedDocumentPublications(other, documentId);
    expect(isolated.observation).toBe("no_recorded_publication");

    const read = await readProjectDocumentRevision(
      {
        pilotId: owner.pilotId,
        preparationId: owner.preparationId,
        operationId: "op_socle",
        generationId: "gen_socle",
        budget: { remainingCalls: 4, remainingChars: 8000 },
      },
      { documentId, revisionId: newerRevision, maxChars: 200 },
    );
    expect(read.status).toBe("AVAILABLE");
    if (read.status !== "AVAILABLE") return;
    expect(read.publications.observation).toBe("recorded");
    expect(read.publications.publications.map((item) => item.commitSha)).toContain(olderSha);
  });
});
