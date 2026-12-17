/**
 * Transverse Git access — owner/repo resolution without project attachment (N07 corrective).
 */
import { afterAll, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  authorizedRepositories,
  documentRevisions,
  documents,
  effectAttempts,
  integrationAuthorizations,
  pilots,
  preparations,
  projectGitLinks,
  projects,
} from "@/db/schema";
import { preparePublicationForMission } from "@/domains/conversation/mission-continuity";
import { buildNoraGitReadTools } from "@/domains/conversation/git-read-tools";
import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
import { listProjectGitSources, readGitFile } from "@/domains/integrations/resource-service";
import { resolvePilotGitRepository } from "@/domains/integrations/git-repository-resolve";
import { resetScriptedStore, scriptedPutFile } from "@/domains/integrations/scripted-github-provider";
import { newId } from "@/lib/ids";

const pilotId = newId("pilot");
const projectId = newId("proj");
const preparationId = newId("prep");
const documentId = newId("doc");
const revisionId = newId("rev");
const authorizationId = newId("auth");
const repositoryId = newId("arepo");
const fullName = "mcleland147/sfia-workspace";
const filePath = "atlas/architecture/systeme-documentaire/cycle-publication-git.md";
const branchRef = "main";
const publicationPath = "docs/publish/transverse-test.md";

describe("git transverse access", () => {
  const previousProvider = process.env.STUDIO_GITHUB_PROVIDER;

  afterAll(async () => {
    process.env.STUDIO_GITHUB_PROVIDER = previousProvider;
    resetScriptedStore(pilotId);
    await db.delete(effectAttempts).where(eq(effectAttempts.projectId, projectId));
    await db.delete(documentRevisions).where(eq(documentRevisions.id, revisionId));
    await db.delete(documents).where(eq(documents.id, documentId));
    await db.delete(preparations).where(eq(preparations.id, preparationId));
    await db.delete(authorizedRepositories).where(eq(authorizedRepositories.id, repositoryId));
    await db.delete(integrationAuthorizations).where(eq(integrationAuthorizations.id, authorizationId));
    await db.delete(projects).where(eq(projects.id, projectId));
    await db.delete(pilots).where(eq(pilots.id, pilotId));
  });

  it("T01 — read_git_file accepts owner/repo without prior list or attachment", async () => {
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    resetScriptedStore(pilotId);
    scriptedPutFile(pilotId, fullName, filePath, branchRef, "# cycle publication");

    await db.insert(pilots).values({
      id: pilotId,
      githubUserId: `trx-${pilotId.slice(-6)}`,
      displayName: "Pilote",
    });
    await db.insert(preparations).values({ id: preparationId, ownerPilotId: pilotId });
    await db.insert(projects).values({ id: projectId, ownerPilotId: pilotId, name: "Atlas" });
    await db.insert(documents).values({
      id: documentId,
      preparationId,
      projectId,
      ownerPilotId: pilotId,
      title: "Doc transverse",
    });
    await db.insert(documentRevisions).values({
      id: revisionId,
      documentId,
      revisionNumber: 1,
      contentMarkdown: "# test",
      status: "AVAILABLE",
    });
    await db.insert(integrationAuthorizations).values({
      id: authorizationId,
      pilotId,
      provider: "github",
      status: "CONNECTED",
      installationId: "scripted-install-trx",
      accountLogin: "trx-pilot",
    });
    await db.insert(authorizedRepositories).values({
      id: repositoryId,
      pilotId,
      authorizationId,
      owner: "mcleland147",
      name: "sfia-workspace",
      fullName,
      status: "ACTIVE",
    });

    const file = await readGitFile({
      pilotId,
      projectId,
      repositoryId: fullName,
      path: filePath,
      ref: branchRef,
    });
    expect(String(file.content)).toContain("cycle publication");

    const journal = createToolSourceJournal();
    const tools = await buildNoraGitReadTools({
      pilotId,
      projectId,
      operationId: "op-t01",
      generationId: "gen-t01",
      budget: { remainingChars: 200_000, remainingGitCalls: 4 },
      sourceJournal: journal,
    });
    const read = tools.find((t) => (t as { name?: string }).name === "read_git_file") as {
      invoke: (context: unknown, input: string) => Promise<unknown>;
    };
    const raw = await read.invoke(
      {},
      JSON.stringify({
        repositoryId: fullName,
        path: filePath,
        ref: branchRef,
      }),
    );
    const payload = (typeof raw === "string" ? JSON.parse(raw) : raw) as { status: string };
    expect(payload.status).toBe("AVAILABLE");
  });

  it("T05/T06 — discovery lists accessible repos and contextual attachment separately", async () => {
    const sources = await listProjectGitSources(pilotId, projectId);
    expect(sources.some((s) => s.fullName === fullName && s.access === "current")).toBe(true);
    expect(sources.find((s) => s.fullName === fullName)?.projectAttachment).toBe("none");

    const linkId = newId("pgl");
    await db.insert(projectGitLinks).values({
      id: linkId,
      projectId,
      pilotId,
      repositoryId,
      status: "ATTACHED",
    });
    const withLink = await listProjectGitSources(pilotId, projectId);
    expect(withLink.find((s) => s.fullName === fullName)?.projectAttachment).toBe("attached");
    await db.delete(projectGitLinks).where(eq(projectGitLinks.id, linkId));
  });

  it("T08 — internal repository id remains valid", async () => {
    const resolved = await resolvePilotGitRepository({
      pilotId,
      projectId,
      repositoryRef: repositoryId,
    });
    expect(resolved.repo.fullName).toBe(fullName);
  });

  it("D7 — prepare publication accepts owner/repo without project attachment", async () => {
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    const prepared = await preparePublicationForMission({
      pilotId,
      projectId,
      documentId,
      revisionId,
      clientIntentKey: "intent-d7-transverse",
      targetPath: publicationPath,
      targetBranch: "main",
      repositoryFullName: fullName,
    });
    expect(prepared.ok, prepared.ok ? "" : JSON.stringify(prepared)).toBe(true);
    if (prepared.ok) {
      expect(prepared.repositoryId).toBe(repositoryId);
    }
    const links = await db.select().from(projectGitLinks).where(eq(projectGitLinks.projectId, projectId));
    expect(links.length).toBe(0);
  });

  it("D7 — refuses ambiguous destination when several repos are accessible", async () => {
    const secondRepoId = newId("arepo");
    await db.insert(authorizedRepositories).values({
      id: secondRepoId,
      pilotId,
      authorizationId,
      owner: "mcleland147",
      name: "chantiers360",
      fullName: "mcleland147/chantiers360",
      status: "ACTIVE",
    });
    const out = await preparePublicationForMission({
      pilotId,
      projectId,
      documentId,
      revisionId,
      clientIntentKey: "intent-d7-ambiguous",
      targetPath: publicationPath,
      targetBranch: "main",
      repositoryFullName: null,
    });
    expect(out.ok).toBe(false);
    if (!out.ok) expect(out.code).toBe("AMBIGUOUS_REPOSITORY");
    await db.delete(authorizedRepositories).where(eq(authorizedRepositories.id, secondRepoId));
  });
});