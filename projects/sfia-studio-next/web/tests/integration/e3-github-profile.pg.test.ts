import { beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { accounts, pilots, users } from "@/db/schema";
import { newId } from "@/lib/ids";
import { ensurePilotForAuthUser } from "@/domains/identity/provision-pilot";
import { refreshGithubProfileFromAttestedAuth } from "@/domains/identity/github-profile";
import { createDevTestSession, resolveDevAdapterSessionByToken } from "@/domains/identity/session";

describe("E3 GitHub profile persistence", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    process.env.STUDIO_DEV_TEST_LOGIN = "1";
    process.env.STUDIO_LANE = "DEV";
  });

  it("captures the attested login and avatar on the same Pilot", async () => {
    const githubUserId = `gh-e3-pg-${newId("acct")}`;
    const userId = newId("user");
    await db.insert(users).values({
      id: userId,
      name: "Display Conservé",
      email: `${userId}@e3.local`,
      emailVerified: true,
    });
    await db.insert(accounts).values({
      id: newId("acct"),
      accountId: githubUserId,
      providerId: "github",
      userId,
      accessToken: "synthetic-oauth-token",
    });
    const first = await ensurePilotForAuthUser(userId);
    await refreshGithubProfileFromAttestedAuth(userId, async () => ({
      id: githubUserId,
      login: "apres-login",
      avatarUrl: "https://avatars.githubusercontent.com/u/21?v=5",
    }));
    const again = await ensurePilotForAuthUser(userId);
    expect(again.pilotId).toBe(first.pilotId);
    const user = (await db.select().from(users).where(eq(users.id, userId)))[0];
    const pilot = (await db.select().from(pilots).where(eq(pilots.id, first.pilotId)))[0];
    expect(user.githubLogin).toBe("apres-login");
    expect(user.image).toBe("https://avatars.githubusercontent.com/u/21?v=5");
    expect(user.name).toBe("Display Conservé");
    expect(pilot.displayName).toBe("Display Conservé");
    expect(pilot.githubUserId).toBe(githubUserId);
  });

  it("keeps the DEV adapter session free of a fabricated GitHub login", async () => {
    const created = await createDevTestSession("a", { host: "127.0.0.1:3100" });
    const resolved = await resolveDevAdapterSessionByToken(created.token);
    expect(resolved?.authMode).toBe("dev-test-login");
    expect(resolved?.githubLogin).toBeNull();
    expect(resolved?.avatarUrl).toBeNull();
  });
});
