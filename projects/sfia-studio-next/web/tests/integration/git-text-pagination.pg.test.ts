/**
 * read_git_file through the owner service and the scripted GitHub provider.
 * Continuation stays on the commit observed at the first page.
 */
import { afterAll, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  authorizedRepositories,
  integrationAuthorizations,
  pilots,
  projectGitLinks,
  projects,
} from "@/db/schema";
import { buildNoraGitReadTools } from "@/domains/conversation/git-read-tools";
import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
import { resetScriptedStore, scriptedPutFile } from "@/domains/integrations/scripted-github-provider";
import { newId } from "@/lib/ids";

const pilotId = newId("pilot");
const projectId = newId("proj");
const authorizationId = newId("auth");
const repositoryId = newId("repo");
const linkId = newId("link");
const fullName = "example/notes";

async function reader(remainingChars = 300_000) {
  const journal = createToolSourceJournal();
  const tools = await buildNoraGitReadTools({
    pilotId,
    projectId,
    operationId: "op-git-page",
    generationId: "gen-git-page",
    budget: { remainingChars, remainingGitCalls: 8 },
    sourceJournal: journal,
  });
  const read = tools.find((item) => (item as { name?: string }).name === "read_git_file") as {
    invoke: (context: unknown, input: string) => Promise<unknown>;
  };
  return {
    journal,
    read: {
      execute: async (args: Record<string, unknown>) => {
        const raw = await read.invoke({}, JSON.stringify(args));
        return (typeof raw === "string" ? JSON.parse(raw) : raw) as Record<string, unknown>;
      },
    },
  };
}

describe("git text pagination through the owner service", () => {
  const previousProvider = process.env.STUDIO_GITHUB_PROVIDER;

  afterAll(async () => {
    process.env.STUDIO_GITHUB_PROVIDER = previousProvider;
    resetScriptedStore(pilotId);
    await db.delete(projectGitLinks).where(eq(projectGitLinks.id, linkId));
    await db.delete(authorizedRepositories).where(eq(authorizedRepositories.id, repositoryId));
    await db.delete(integrationAuthorizations).where(eq(integrationAuthorizations.id, authorizationId));
    await db.delete(projects).where(eq(projects.id, projectId));
    await db.delete(pilots).where(eq(pilots.id, pilotId));
  });

  it("pages a file, keeps the first commit when the branch moves, and fits the serialized budget", async () => {
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    resetScriptedStore(pilotId);
    await db.insert(pilots).values({
      id: pilotId,
      githubUserId: `git-page-${pilotId.slice(-6)}`,
      displayName: "Pilote",
    });
    await db.insert(projects).values({ id: projectId, ownerPilotId: pilotId, name: "Pages" });
    await db.insert(integrationAuthorizations).values({
      id: authorizationId,
      pilotId,
      provider: "github",
      status: "CONNECTED",
    });
    await db.insert(authorizedRepositories).values({
      id: repositoryId,
      pilotId,
      authorizationId,
      owner: "example",
      name: "notes",
      fullName,
      status: "ACTIVE",
    });
    await db.insert(projectGitLinks).values({
      id: linkId,
      projectId,
      pilotId,
      repositoryId,
      status: "ATTACHED",
    });

    const shortCommit = scriptedPutFile(pilotId, fullName, "notes/short.txt", "main", "abcd");
    const { read, journal } = await reader();
    const short = await read.execute({
      repositoryId,
      path: "notes/short.txt",
      ref: "main",
    });
    expect(short.status).toBe("AVAILABLE");
    expect(short.excerpt).toBe("abcd");
    expect(short.coverage).toBe("COMPLETE");
    expect(short.nextCharOffset).toBeNull();
    expect(short.commitSha ?? (short.provenance as { commitSha?: string }).commitSha).toBeTruthy();
    const shortProvenance = short.provenance as { commitSha: string; blobSha: string };
    expect(shortProvenance.commitSha).toBe(shortCommit);
    expect(shortProvenance.blobSha).not.toBe(shortProvenance.commitSha);
    const invalid = await read.execute({
      repositoryId,
      path: "notes/short.txt",
      ref: "main",
      charOffset: 50,
    });
    expect(invalid.status).toBe("INVALID_REQUEST");
    expect(invalid.excerpt).toBeUndefined();
    const wrongBlob = await read.execute({
      repositoryId,
      path: "notes/short.txt",
      ref: "main",
      expectedBlobSha: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
    });
    expect(wrongBlob.reason).toBe("BLOB_MISMATCH");
    expect(wrongBlob.excerpt).toBeUndefined();

    const medium = "z".repeat(20_000);
    scriptedPutFile(pilotId, fullName, "notes/medium.txt", "main", medium);
    const mediumPage = await read.execute({
      repositoryId,
      path: "notes/medium.txt",
      ref: "main",
    });
    expect(mediumPage.coverage).toBe("COMPLETE");
    expect(mediumPage.charsReturned).toBe(20_000);
    const askedReader = await reader();
    const asked = await askedReader.read.execute({
      repositoryId,
      path: "notes/medium.txt",
      ref: "main",
      maxChars: 10_000,
    });
    expect(asked.charsReturned).toBe(10_000);
    expect(asked.coverage).toBe("PARTIAL");

    const large = "x".repeat(100_000);
    const commitA = scriptedPutFile(pilotId, fullName, "notes/large.txt", "main", large);
    const first = await read.execute({
      repositoryId,
      path: "notes/large.txt",
      ref: "main",
    });
    expect(first.coverage).toBe("PARTIAL");
    expect(first.charsReturned).toBe(64_000);
    expect(first.nextCharOffset).toBe(64_000);
    expect(String(first.excerpt).startsWith("x")).toBe(true);
    scriptedPutFile(pilotId, fullName, "notes/large.txt", "main", "y".repeat(100_000));
    const second = await read.execute({
      repositoryId,
      path: "notes/large.txt",
      ref: "main",
      charOffset: 64_000,
    });
    expect(String(second.excerpt).startsWith("x")).toBe(true);
    expect(String(second.excerpt).includes("y")).toBe(false);
    const secondProvenance = second.provenance as { commitSha: string; blobSha: string };
    expect(secondProvenance.commitSha).toBe(commitA);
    expect(second.coverage).toBe("COMPLETE");
    expect(second.nextCharOffset).toBeNull();
    const observed = journal.entries.find((entry) => entry.ref.includes("notes/large.txt"));
    expect(observed?.coverage).toBe("CONSULTED");
    expect(observed?.ranges).toEqual(["0-100000"]);

    const isolated = await reader();
    const tail = await isolated.read.execute({
      repositoryId,
      path: "notes/large.txt",
      ref: "main",
      charOffset: 64_000,
    });
    expect(tail.coverage).toBe("PARTIAL");
    expect(tail.nextCharOffset).toBeNull();

    const unproven = await read.execute({
      repositoryId,
      path: "notes/large.txt",
      ref: "main",
      charOffset: 64_000,
      continuationCommitSha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    });
    expect(unproven.reason).toBe("CONTINUITY_UNPROVEN");
    expect(unproven.excerpt).toBeUndefined();

    const otherPath = await read.execute({
      repositoryId,
      path: "notes/other.txt",
      ref: "main",
      continuationCommitSha: commitA,
    });
    expect(otherPath.reason).toBe("CONTINUITY_UNPROVEN");

    const quoted = `"`.repeat(4_000);
    scriptedPutFile(pilotId, fullName, "notes/quoted.txt", "main", quoted);
    const tight = await reader(1_200);
    const fitted = await tight.read.execute({
      repositoryId,
      path: "notes/quoted.txt",
      ref: "main",
    });
    expect(fitted.status).toBe("AVAILABLE");
    const serialized = JSON.stringify(fitted).length;
    expect(serialized).toBe(fitted.charsCharged);
    expect(serialized).toBeLessThanOrEqual(1_200);
    expect(Number(fitted.charsReturned)).toBeGreaterThan(0);
    expect(Number(fitted.charsReturned)).toBeLessThan(4_000);
    expect(Number(fitted.nextCharOffset)).toBeGreaterThan(0);

    scriptedPutFile(pilotId, fullName, "notes/blob.bin", "main", "BINARY:xyz");
    const binaryRead = await read.execute({
      repositoryId,
      path: "notes/blob.bin",
      ref: "main",
    });
    expect(binaryRead.status).toBe("UNPREVIEWABLE");

    scriptedPutFile(pilotId, fullName, "notes/scan.pdf", "main", "PDF_BASE64:AAAA");
    const pdf = await read.execute({
      repositoryId,
      path: "notes/scan.pdf",
      ref: "main",
    });
    expect(pdf.contentKind).toBe("pdf");
    expect(pdf.excerpt).toBeUndefined();
  });
});
