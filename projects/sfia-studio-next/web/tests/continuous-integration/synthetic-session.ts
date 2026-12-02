import { serializeSignedCookie } from "better-call";
import { ensurePilotForAuthUser } from "../../src/domains/identity/provision-pilot";
import { auth } from "../../src/lib/auth";
import { assertApprovedCiDatabaseUrl } from "../../src/lib/ci-database-gate";

/**
 * Test-only Better Auth session on the synthetic CI database.
 * The product authentication policy is not changed.
 */
export async function createSyntheticCiSession(): Promise<{
  cookieName: string;
  cookieValue: string;
  pilotId: string;
}> {
  if ((process.env.STUDIO_LANE ?? "") !== "CI") throw new Error("CI_SESSION_LANE");
  if (process.env.STUDIO_DEV_TEST_LOGIN === "1") throw new Error("CI_SESSION_DEV_LOGIN");
  const secret = process.env.BETTER_AUTH_SECRET ?? "";
  if (!secret.startsWith("synthetic-ci-") || secret.length < 32) throw new Error("CI_SESSION_SECRET");
  assertApprovedCiDatabaseUrl(process.env.DATABASE_URL);
  const ctx = await auth.$context;
  const email = `ci-${crypto.randomUUID()}@example.invalid`;
  const user = await ctx.internalAdapter.createUser({
    name: "Pilote CI",
    email,
    emailVerified: true,
  }, { method: "oauth" });
  const session = await ctx.internalAdapter.createSession(user.id);
  if (!session?.token) throw new Error("CI_SESSION_TOKEN_MISSING");
  const pilot = await ensurePilotForAuthUser(user.id);
  const cookieName = ctx.authCookies.sessionToken.name;
  const serialized = await serializeSignedCookie(cookieName, session.token, secret);
  const raw = serialized.split(";")[0] ?? "";
  const cookieValue = decodeURIComponent(raw.slice(raw.indexOf("=") + 1));
  const resolved = await auth.api.getSession({
    headers: new Headers({ cookie: `${cookieName}=${cookieValue}` }),
  });
  if (!resolved?.user?.id || !resolved.session?.id) throw new Error("CI_SESSION_REJECTED");
  return { cookieName, cookieValue, pilotId: pilot.pilotId };
}
