import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { accounts, users } from "@/db/schema";
import { ensurePilotForAuthUser } from "@/domains/identity/provision-pilot";
import {
  sanitizeAvatarUrl,
  sanitizeGithubLogin,
} from "@/domains/identity/github-profile-visual";

export {
  projectAccountVisual,
  sanitizeAvatarUrl,
  sanitizeGithubLogin,
} from "@/domains/identity/github-profile-visual";
export type {
  AccountVisualKind,
  AccountVisualProjection,
} from "@/domains/identity/github-profile-visual";

/**
 * After a successful GitHub authentication, keep the attested login/avatar
 * on the same numeric GitHub identity. Never recreate the Pilot or rewrite displayName.
 */
export async function refreshGithubProfileFromAttestedAuth(userId: string): Promise<void> {
  const user = (await db.select().from(users).where(eq(users.id, userId)).limit(1))[0];
  if (!user) {
    throw new Error("AUTH_USER_MISSING");
  }

  const githubAccount = (
    await db
      .select()
      .from(accounts)
      .where(and(eq(accounts.userId, userId), eq(accounts.providerId, "github")))
      .limit(1)
  )[0];
  if (!githubAccount) return;

  const linked = await ensurePilotForAuthUser(userId);
  if (
    linked.githubUserId &&
    githubAccount.accountId &&
    linked.githubUserId !== githubAccount.accountId
  ) {
    throw Object.assign(new Error("PILOT_GITHUB_LINK_CONFLICT"), {
      code: "PILOT_GITHUB_LINK_CONFLICT",
    });
  }

  const githubLogin = sanitizeGithubLogin(user.githubLogin);
  const avatarUrl = sanitizeAvatarUrl(user.image);
  if (githubLogin === user.githubLogin && avatarUrl === user.image) return;

  await db
    .update(users)
    .set({
      githubLogin,
      image: avatarUrl,
      updatedAt: new Date(),
    })
    .where(eq(users.id, userId));
}
