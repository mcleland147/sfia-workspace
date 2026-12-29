import { describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { accounts, pilots, users } from "@/db/schema";
import { newId } from "@/lib/ids";
import { ensurePilotForAuthUser } from "@/domains/identity/provision-pilot";
import { refreshGithubProfileFromAttestedAuth } from "@/domains/identity/github-profile";
import { projectAccountVisual } from "@/domains/identity/github-profile-visual";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const { parseAdditionalUserInputFromProviderProfile } = (await import(
  pathToFileURL(resolve(process.cwd(), "node_modules/better-auth/dist/db/schema.mjs")).href
)) as {
  parseAdditionalUserInputFromProviderProfile: (
    options: unknown,
    profile: Record<string, unknown>,
    action: "create" | "update",
  ) => Record<string, unknown>;
};

async function insertGithubUser(input: {
  login: string | null;
  image: string | null;
  githubUserId: string;
  token?: string | null;
}) {
  const userId = newId("user");
  await db.insert(users).values({
    id: userId,
    name: "Nom GitHub",
    email: `${userId}@example.invalid`,
    emailVerified: true,
    image: input.image,
    githubLogin: input.login,
  });
  await db.insert(accounts).values({
    id: newId("acct"),
    accountId: input.githubUserId,
    providerId: "github",
    userId,
    accessToken: input.token === undefined ? "synthetic-oauth-token" : input.token,
  });
  return userId;
}

function attested(id: string, login: string, avatarUrl: string | null) {
  return async () => ({ id, login, avatarUrl });
}

describe("E3 attested GitHub identity", () => {
  it("proves Better Auth 1.7.16 drops input:false fields from the OAuth profile parser", () => {
    const dropped = parseAdditionalUserInputFromProviderProfile(
      { user: { additionalFields: { githubLogin: { type: "string", required: false, input: false } } } },
      { githubLogin: "octocat" },
      "update",
    );
    expect(dropped).toEqual({});
  });

  it("captures a complete attested profile on first authentication and keeps the PilotId", async () => {
    const githubUserId = `gh-e3-${newId("acct")}`;
    const userId = await insertGithubUser({
      login: null,
      image: null,
      githubUserId,
    });
    const first = await ensurePilotForAuthUser(userId);
    await refreshGithubProfileFromAttestedAuth(
      userId,
      attested(githubUserId, "first-login", "https://avatars.githubusercontent.com/u/11?v=4"),
    );
    const user = (await db.select().from(users).where(eq(users.id, userId)))[0];
    expect(user.githubLogin).toBe("first-login");
    expect(user.image).toBe("https://avatars.githubusercontent.com/u/11?v=4");
    expect(user.pilotId).toBe(first.pilotId);
  });

  it("completes a historical account and updates login/avatar on the same Pilot", async () => {
    const githubUserId = `gh-hist-${newId("acct")}`;
    const userId = await insertGithubUser({
      login: null,
      image: null,
      githubUserId,
    });
    const first = await ensurePilotForAuthUser(userId);
    await refreshGithubProfileFromAttestedAuth(
      userId,
      attested(githubUserId, "apres-login", "https://avatars.githubusercontent.com/u/12?v=5"),
    );
    const again = await ensurePilotForAuthUser(userId);
    expect(again.pilotId).toBe(first.pilotId);
    const user = (await db.select().from(users).where(eq(users.id, userId)))[0];
    expect(user.githubLogin).toBe("apres-login");
    const found = await db.select().from(pilots).where(eq(pilots.githubUserId, githubUserId));
    expect(found).toHaveLength(1);
  });

  it("leaves a historical account without login when no attested token is available", async () => {
    const userId = await insertGithubUser({
      login: null,
      image: null,
      githubUserId: `gh-notoken-${newId("acct")}`,
      token: null,
    });
    await ensurePilotForAuthUser(userId);
    await refreshGithubProfileFromAttestedAuth(userId, async () => {
      throw new Error("provider must not be called without a token");
    });
    const user = (await db.select().from(users).where(eq(users.id, userId)))[0];
    expect(user.githubLogin).toBeNull();
    expect(
      projectAccountVisual({
        githubLogin: user.githubLogin,
        avatarUrl: user.image,
        authMode: "github-oauth",
      }).primaryLabel,
    ).toBe("Compte GitHub");
  });

  it("isolates two GitHub accounts and refuses a conflicting numeric association", async () => {
    const idA = `gh-a-${newId("acct")}`;
    const idB = `gh-b-${newId("acct")}`;
    const a = await insertGithubUser({ login: null, image: null, githubUserId: idA });
    const b = await insertGithubUser({ login: null, image: null, githubUserId: idB });
    const pilotA = await ensurePilotForAuthUser(a);
    const pilotB = await ensurePilotForAuthUser(b);
    await refreshGithubProfileFromAttestedAuth(a, attested(idA, "compte-a", null));
    await refreshGithubProfileFromAttestedAuth(b, attested(idB, "compte-b", null));
    expect(pilotA.pilotId).not.toBe(pilotB.pilotId);
    const userA = (await db.select().from(users).where(eq(users.id, a)))[0];
    const userB = (await db.select().from(users).where(eq(users.id, b)))[0];
    expect(userA.githubLogin).toBe("compte-a");
    expect(userB.githubLogin).toBe("compte-b");

    await expect(
      refreshGithubProfileFromAttestedAuth(a, attested(idB, "compte-b", null)),
    ).rejects.toMatchObject({ code: "PILOT_GITHUB_LINK_CONFLICT" });
    const stillA = (await db.select().from(users).where(eq(users.id, a)))[0];
    expect(stillA.pilotId).toBe(pilotA.pilotId);
    expect(stillA.githubLogin).toBe("compte-a");
  });

  it("migration 036 is additive and reapplicable", () => {
    const sql = readFileSync(
      resolve(process.cwd(), "src/db/migrations/036_github_login_profile.sql"),
      "utf8",
    );
    expect(sql).toContain("ADD COLUMN IF NOT EXISTS github_login text");
    expect(sql).not.toMatch(/DROP TABLE|DELETE FROM|UPDATE users/i);
  });
});
