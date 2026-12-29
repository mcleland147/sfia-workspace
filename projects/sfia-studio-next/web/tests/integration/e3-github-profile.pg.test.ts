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

  it("updates login and avatar on the same Pilot after reauthentication shape", async () => {
    const githubUserId = `gh-e3-pg-${newId("acct")}`;
    const userId = newId("user");
    await db.insert(users).values({
      id: userId,
      name: "Display Conservé",
      email: `${userId}@e3.local`,
      emailVerified: true,
      githubLogin: "avant-login",
      image: "https://avatars.githubusercontent.com/u/21?v=4",
    });
    await db.insert(accounts).values({
      id: newId("acct"),
      accountId: githubUserId,
      providerId: "github",
      userId,
    });
    const first = await ensurePilotForAuthUser(userId);
    await db
      .update(users)
      .set({
        githubLogin: "apres-login",
        image: "https://avatars.githubusercontent.com/u/21?v=5",
      })
      .where(eq(users.id, userId));
    await refreshGithubProfileFromAttestedAuth(userId);
    const again = await ensurePilotForAuthUser(userId);
    expect(again.pilotId).toBe(first.pilotId);
    const user = (await db.select().from(users).where(eq(users.id, userId)))[0];
    const pilot = (await db.select().from(pilots).where(eq(pilots.id, first.pilotId)))[0];
    expect(user.githubLogin).toBe("apres-login");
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
