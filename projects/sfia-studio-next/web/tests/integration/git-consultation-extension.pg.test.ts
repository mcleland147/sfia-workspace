/**
 * Production read_git_file + request_consultation_extension on one shared budget.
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
import { buildConsultationExtensionTool } from "@/domains/conversation/consultation-extension-tool";
import {
  createSharedToolBudget,
  OPERATIONAL_CONSULTATION_CAPACITY,
} from "@/domains/conversation/cognitive-policy";
import { buildNoraGitReadTools } from "@/domains/conversation/git-read-tools";
import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
import { consultationCharsConsumed } from "@/domains/conversation/consultation-budget";
import { resetScriptedStore, scriptedPutFile } from "@/domains/integrations/scripted-github-provider";
import { newId } from "@/lib/ids";

const pilotId = newId("pilot");
const projectId = newId("proj");
const authorizationId = newId("auth");
const repositoryId = newId("repo");
const linkId = newId("link");
const fullName = "example/extension";

async function gitReader(budget: ReturnType<typeof createSharedToolBudget>) {
  const journal = createToolSourceJournal();
  const gitTools = await buildNoraGitReadTools({
    pilotId,
    projectId,
    operationId: "op-git-ext",
    generationId: "gen-git-ext",
    budget,
    sourceJournal: journal,
  });
  const readTool = gitTools.find((item) => (item as { name?: string }).name === "read_git_file") as {
    invoke: (context: unknown, input: string) => Promise<unknown>;
  };
  const extension = buildConsultationExtensionTool(budget);
  const initialCeiling = budget.remainingChars;
  return {
    journal,
    initialCeiling,
    read: async (args: Record<string, unknown>) => {
      const raw = await readTool.invoke({}, JSON.stringify(args));
      return (typeof raw === "string" ? JSON.parse(raw) : raw) as Record<string, unknown>;
    },
    extend: async (args: { chars: number; sourceRef: string; offset: number; fingerprint: string }) => {
      const invoke = (extension as { invoke?: (ctx: unknown, input: string) => Promise<unknown> }).invoke;
      if (!invoke) throw new Error("extension tool missing invoke");
      const raw = await invoke({}, JSON.stringify(args));
      return (typeof raw === "string" ? JSON.parse(raw) : raw) as Record<string, unknown>;
    },
  };
}

describe("Git consultation extension on isolated PostgreSQL", () => {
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

  it("admits extension after a real read exhausts balance, then completes the file", async () => {
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    resetScriptedStore(pilotId);
    await db.insert(pilots).values({
      id: pilotId,
      githubUserId: `git-ext-${pilotId.slice(-6)}`,
      displayName: "Pilote",
    });
    await db.insert(projects).values({ id: projectId, ownerPilotId: pilotId, name: "GitExt" });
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
      name: "extension",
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

    const large = "q".repeat(100_000);
    const commitA = scriptedPutFile(pilotId, fullName, "notes/large.txt", "main", large);

    const budget = createSharedToolBudget({
      maxProviderCalls: 8,
      maxD4ToolCalls: OPERATIONAL_CONSULTATION_CAPACITY.maxD4ToolCalls,
      maxGitToolCalls: 12,
      wallClockMs: 600_000,
      maxD4CharsReturned: 65_200,
    });
    const { read, extend, initialCeiling, journal } = await gitReader(budget);

    const first = await read({
      repositoryId,
      path: "notes/large.txt",
      ref: "main",
    });
    expect(first.status).toBe("AVAILABLE");
    expect(first.coverage).toBe("PARTIAL");
    expect(first.nextCharOffset).toBe(64_000);
    const firstProv = first.provenance as { commitSha: string; blobSha: string };
    expect(firstProv.commitSha).toBe(commitA);

    const blocked = await read({
      repositoryId,
      path: "notes/large.txt",
      ref: "main",
      charOffset: 64_000,
      continuationCommitSha: firstProv.commitSha,
    });
    expect(blocked.reason).toBe("CONSULTATION_BUDGET_EXHAUSTED");
    expect(blocked.sourceRef).toBeTruthy();
    expect(blocked.fingerprint).toBe(firstProv.blobSha.toLowerCase());
    expect(blocked.nextCharOffset).toBe(64_000);
    const suggested = Number(blocked.suggestedExtensionChars);
    expect(suggested).toBeGreaterThan(0);
    expect(suggested).toBeLessThanOrEqual(64_000);

    const admitted = await extend({
      chars: suggested,
      sourceRef: String(blocked.sourceRef),
      offset: 64_000,
      fingerprint: String(blocked.fingerprint),
    });
    expect(admitted).toMatchObject({ admitted: true });

    const tail = await read({
      repositoryId,
      path: "notes/large.txt",
      ref: "main",
      charOffset: 64_000,
      continuationCommitSha: firstProv.commitSha,
    });
    expect(tail.status).toBe("AVAILABLE");
    expect(tail.coverage).toBe("COMPLETE");
    expect(tail.nextCharOffset).toBeNull();
    const head = String(first.excerpt);
    const rest = String(tail.excerpt);
    expect(head.length + rest.length).toBe(100_000);
    expect(head + rest).toBe(large);

    const observed = journal.entries.find((entry) => entry.ref.includes("notes/large.txt"));
    expect(observed?.coverage).toBe("CONSULTED");
    expect(consultationCharsConsumed(budget, initialCeiling)).toBeGreaterThan(64_000);
  });
});