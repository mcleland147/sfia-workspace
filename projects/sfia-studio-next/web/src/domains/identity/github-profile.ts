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

export type AttestedGithubProfile = {
  id: string;
  login: string;
  avatarUrl: string | null;
};

export type GithubProfileFetcher = (
  accessToken: string,
) => Promise<AttestedGithubProfile | null>;

/**
 * Better Auth 1.7.16 drops additionalFields marked input:false from the OAuth
 * provider profile parser. Capture therefore reads the attested GitHub user
 * with the server-side OAuth token at session creation only.
 */
export async function fetchAttestedGithubProfile(
  accessToken: string,
): Promise<AttestedGithubProfile | null> {
  const response = await fetch("https://api.github.com/user", {
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${accessToken}`,
      "User-Agent": "sfia-studio-next",
    },
    cache: "no-store",
  });
  if (!response.ok) return null;
  const body = (await response.json()) as {
    id?: unknown;
    login?: unknown;
    avatar_url?: unknown;
  };
  const id = body.id == null ? "" : String(body.id);
  const login = sanitizeGithubLogin(body.login);
  if (!id || !login) return null;
  return {
    id,
    login,
    avatarUrl: sanitizeAvatarUrl(body.avatar_url),
  };
}

/**
 * After a successful GitHub authentication, persist the attested login/avatar
 * on the same numeric GitHub identity. Never recreate the Pilot or rewrite displayName.
 */
export async function refreshGithubProfileFromAttestedAuth(
  userId: string,
  fetchProfile: GithubProfileFetcher = fetchAttestedGithubProfile,
): Promise<void> {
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

  const accessToken = githubAccount.accessToken?.trim() ?? "";
  if (!accessToken) return;

  const attested = await fetchProfile(accessToken);
  if (!attested) return;
  if (attested.id !== githubAccount.accountId) {
    throw Object.assign(new Error("PILOT_GITHUB_LINK_CONFLICT"), {
      code: "PILOT_GITHUB_LINK_CONFLICT",
    });
  }

  const githubLogin = sanitizeGithubLogin(attested.login);
  const avatarUrl = sanitizeAvatarUrl(attested.avatarUrl);
  if (!githubLogin) return;

  await db
    .update(users)
    .set({
      githubLogin,
      image: avatarUrl,
      updatedAt: new Date(),
    })
    .where(eq(users.id, userId));
}
