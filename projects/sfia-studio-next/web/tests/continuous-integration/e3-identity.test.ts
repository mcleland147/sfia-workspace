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

async function insertGithubUser(input: {
  login: string | null;
  image: string | null;
  githubUserId: string;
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
  });
  return userId;
}

describe("E3 attested GitHub identity", () => {
  it("creates one Pilot from the numeric GitHub id and keeps it after a login change", async () => {
    const githubUserId = `gh-e3-${newId("acct")}`;
    const userId = await insertGithubUser({
      login: "first-login",
      image: "https://avatars.githubusercontent.com/u/11?v=4",
      githubUserId,
    });
    const first = await ensurePilotForAuthUser(userId);
    await refreshGithubProfileFromAttestedAuth(userId);
    await db
      .update(users)
      .set({ githubLogin: "second-login", image: "https://avatars.githubusercontent.com/u/11?v=5" })
      .where(eq(users.id, userId));
    await refreshGithubProfileFromAttestedAuth(userId);
    const again = await ensurePilotForAuthUser(userId);
    expect(again.pilotId).toBe(first.pilotId);
    const user = (await db.select().from(users).where(eq(users.id, userId)))[0];
    expect(user.githubLogin).toBe("second-login");
    expect(user.pilotId).toBe(first.pilotId);
    const found = await db.select().from(pilots).where(eq(pilots.githubUserId, githubUserId));
    expect(found).toHaveLength(1);
  });

  it("leaves a historical account without login until the next attested authentication", async () => {
    const userId = await insertGithubUser({
      login: null,
      image: null,
      githubUserId: `gh-hist-${newId("acct")}`,
    });
    await ensurePilotForAuthUser(userId);
    const user = (await db.select().from(users).where(eq(users.id, userId)))[0];
    expect(user.githubLogin).toBeNull();
    const visual = projectAccountVisual({
      githubLogin: user.githubLogin,
      avatarUrl: user.image,
      authMode: "github-oauth",
    });
    expect(visual.primaryLabel).toBe("Compte GitHub");
  });

  it("isolates two GitHub accounts and refuses a conflicting numeric association", async () => {
    const a = await insertGithubUser({
      login: "compte-a",
      image: null,
      githubUserId: `gh-a-${newId("acct")}`,
    });
    const b = await insertGithubUser({
      login: "compte-b",
      image: null,
      githubUserId: `gh-b-${newId("acct")}`,
    });
    const pilotA = await ensurePilotForAuthUser(a);
    const pilotB = await ensurePilotForAuthUser(b);
    expect(pilotA.pilotId).not.toBe(pilotB.pilotId);
    const userA = (await db.select().from(users).where(eq(users.id, a)))[0];
    const userB = (await db.select().from(users).where(eq(users.id, b)))[0];
    expect(userA.githubLogin).toBe("compte-a");
    expect(userB.githubLogin).toBe("compte-b");

    await db
      .update(accounts)
      .set({ accountId: `gh-conflict-${newId("acct")}` })
      .where(eq(accounts.userId, a));
    await expect(refreshGithubProfileFromAttestedAuth(a)).rejects.toMatchObject({
      code: "PILOT_GITHUB_LINK_CONFLICT",
    });
    const stillA = (await db.select().from(users).where(eq(users.id, a)))[0];
    expect(stillA.pilotId).toBe(pilotA.pilotId);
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
