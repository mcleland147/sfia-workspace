import { and, eq, isNull, gt } from "drizzle-orm";
import { headers } from "next/headers";
import { db } from "@/db/client";
import { pilots, sessions, users } from "@/db/schema";
import { auth } from "@/lib/auth";
import { newId } from "@/lib/ids";
import { cookies } from "next/headers";
import { ensurePilotForAuthUser } from "@/domains/identity/provision-pilot";
import { sanitizeAvatarUrl, sanitizeGithubLogin } from "@/domains/identity/github-profile-visual";
import { isDependencyFailure, StudioError } from "@/lib/http-errors";

export type AuthMode = "github-oauth" | "dev-test-login" | "unknown";

export type StudioSession = {
  pilotId: string;
  displayName: string;
  sessionId: string;
  authMode: AuthMode;
  githubLogin: string | null;
  avatarUrl: string | null;
};

/**
 * Lane-scoped session cookie name to avoid cross-lane collision on the same host
 * (ENV-01 réserve A: 127.0.0.1:3100 vs :3200 share host-only cookies if names collide).
 * Better Auth cookies remain separately configured via BETTER_AUTH_URL per lane.
 */
function studioSessionCookieName(): string {
  const lane = (process.env.STUDIO_LANE ?? "UNKNOWN").trim().toUpperCase() || "UNKNOWN";
  const safe = lane.replace(/[^A-Z0-9]+/g, "_").slice(0, 24);
  return `sfia_studio_session__${safe}`;
}

const COOKIE = studioSessionCookieName();

/**
 * Single Studio session resolver.
 * Authority order:
 * 1. Better Auth session cookie (GitHub OAuth) → Pilot via users.pilotId / provision
 * 2. DEV-only lane-scoped `sfia_studio_session__*` cookie (explicit test adapter, not OAuth proof)
 */
export async function resolveStudioSession(): Promise<StudioSession | null> {
  const fromBetterAuth = await resolveBetterAuthStudioSession();
  if (fromBetterAuth) return fromBetterAuth;
  return resolveDevAdapterSession();
}

async function resolveBetterAuthStudioSession(): Promise<StudioSession | null> {
  try {
    const h = await headers();
    const result = await auth.api.getSession({ headers: h });
    if (!result?.session?.id || !result.user?.id) return null;

    const sessionRow = (
      await db
        .select({
          id: sessions.id,
          revokedAt: sessions.revokedAt,
          expiresAt: sessions.expiresAt,
          authMode: sessions.authMode,
        })
        .from(sessions)
        .where(eq(sessions.id, result.session.id))
        .limit(1)
    )[0];

    if (!sessionRow) return null;
    if (sessionRow.revokedAt) return null;
    if (sessionRow.expiresAt <= new Date()) return null;

    const linked = await ensurePilotForAuthUser(result.user.id);
    const authMode = (sessionRow.authMode as AuthMode) || "github-oauth";
    const profile = (
      await db
        .select({
          githubLogin: users.githubLogin,
          image: users.image,
        })
        .from(users)
        .where(eq(users.id, result.user.id))
        .limit(1)
    )[0];
    return {
      pilotId: linked.pilotId,
      displayName: linked.displayName,
      sessionId: sessionRow.id,
      authMode: authMode === "dev-test-login" ? "dev-test-login" : "github-oauth",
      githubLogin: sanitizeGithubLogin(profile?.githubLogin),
      avatarUrl: sanitizeAvatarUrl(profile?.image),
    };
  } catch (e) {
    // Dependency/DB failures must not be silently converted into "no session".
    // Callers map DEPENDENCY_UNAVAILABLE → 503; true auth miss stays null → 401.
    if (isDependencyFailure(e)) {
      throw new StudioError("DEPENDENCY_UNAVAILABLE", "Dépendance session indisponible", {
        httpStatus: 503,
        exposeMessage: false,
        cause: e,
      });
    }
    // Better Auth misconfig / missing secret must not crash every API — fall through to DEV adapter.
    return null;
  }
}

/**
 * Consume-time gate for DEV test sessions.
 * A cookie issued earlier must not remain valid once the lane leaves DEV or the adapter is disabled.
 */
export function isDevAdapterConsumeAllowed(): boolean {
  if (process.env.STUDIO_DEV_TEST_LOGIN !== "1") return false;
  const lane = (process.env.STUDIO_LANE ?? "").trim().toUpperCase();
  // DEV construction + RECETTE Morris essai only — never STABLE/PROD.
  return lane === "DEV" || lane === "RECETTE";
}

/**
 * Consume path for a DEV adapter token (shared by cookie resolver and tests).
 * Fail-closed when lane/adapter flags leave DEV — even if the row is unexpired.
 */
export async function resolveDevAdapterSessionByToken(
  token: string,
): Promise<StudioSession | null> {
  if (!isDevAdapterConsumeAllowed()) return null;
  if (!token) return null;

  const rows = await db
    .select({
      sessionId: sessions.id,
      revokedAt: sessions.revokedAt,
      expiresAt: sessions.expiresAt,
      authMode: sessions.authMode,
      pilotId: pilots.id,
      displayName: pilots.displayName,
    })
    .from(sessions)
    .innerJoin(users, eq(sessions.userId, users.id))
    .innerJoin(pilots, eq(users.pilotId, pilots.id))
    .where(and(eq(sessions.token, token), isNull(sessions.revokedAt), gt(sessions.expiresAt, new Date())))
    .limit(1);

  const row = rows[0];
  if (!row?.pilotId) return null;

  // DEV adapter cookie must never be treated as GitHub OAuth.
  if (row.authMode !== "dev-test-login") return null;

  return {
    pilotId: row.pilotId,
    displayName: row.displayName,
    sessionId: row.sessionId,
    authMode: "dev-test-login",
    githubLogin: null,
    avatarUrl: null,
  };
}

async function resolveDevAdapterSession(): Promise<StudioSession | null> {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return null;
  return resolveDevAdapterSessionByToken(token);
}

export async function requireStudioSession(): Promise<StudioSession> {
  const s = await resolveStudioSession();
  if (!s) {
    const err = new Error("SESSION_INVALID");
    (err as Error & { code: string }).code = "SESSION_INVALID";
    throw err;
  }
  return s;
}

export async function revokeSession(sessionId: string): Promise<void> {
  await db
    .update(sessions)
    .set({ revokedAt: new Date(), updatedAt: new Date() })
    .where(eq(sessions.id, sessionId));
}

export type DevLoginGateInput = {
  host?: string | null;
  /** Reject when any of these proxy headers are present — Host alone is forgeable. */
  forwardedHost?: string | null;
  forwardedFor?: string | null;
  realIp?: string | null;
};

/**
 * Exact loopback authority check — no prefix/suffix tricks (e.g. localhost.attacker.example).
 * Allows: localhost[:port], 127.0.0.1[:port], [::1][:port], ::1.
 * Rejects: commas/multi-value, userinfo, empty, non-loopback, invalid ports.
 */
export function isApprovedLoopbackAuthority(value: string | null | undefined): boolean {
  if (value == null) return false;
  const raw = value.trim().toLowerCase();
  if (!raw) return false;
  // Ambiguous multi-value header — never trust a partial first element.
  if (raw.includes(",")) return false;
  if (raw.includes("@")) return false;
  if (/\s/.test(raw)) return false;

  if (raw === "::1") return true;

  const v4 = /^(127\.0\.0\.1)(?::(\d{1,5}))?$/.exec(raw);
  if (v4) return isValidPort(v4[2]);

  const local = /^(localhost)(?::(\d{1,5}))?$/.exec(raw);
  if (local) return isValidPort(local[2]);

  const v6 = /^\[::1\](?::(\d{1,5}))?$/.exec(raw);
  if (v6) return isValidPort(v6[1]);

  return false;
}

function isValidPort(port: string | undefined): boolean {
  if (port === undefined) return true;
  const n = Number(port);
  return Number.isInteger(n) && n >= 1 && n <= 65535;
}

/**
 * X-Forwarded-For / client IP: exactly one loopback address, no ports, no chain.
 */
export function isApprovedLoopbackClientIp(value: string | null | undefined): boolean {
  if (value == null || value.trim() === "") return false;
  const raw = value.trim().toLowerCase();
  if (raw.includes(",") || raw.includes("@") || /\s/.test(raw)) return false;
  return raw === "127.0.0.1" || raw === "::1" || raw === "[::1]";
}

function assertDevTestLoginAllowed(gate: DevLoginGateInput) {
  if (process.env.STUDIO_DEV_TEST_LOGIN !== "1") {
    throw new Error("DEV_TEST_LOGIN_DISABLED");
  }
  // Fail-closed: explicit lane DEV or RECETTE only (absent ≠ DEV; STABLE/PROD forbidden).
  const lane = (process.env.STUDIO_LANE ?? "").trim().toUpperCase();
  if (lane !== "DEV" && lane !== "RECETTE") {
    throw new Error("DEV_TEST_LOGIN_LANE_FORBIDDEN");
  }
  // Host alone is forgeable. Next DEV may set x-forwarded-* to loopback — allow only if
  // every present forwarding signal is itself an exact loopback authority.
  if (!isApprovedLoopbackAuthority(gate.host)) {
    throw new Error("DEV_TEST_LOGIN_HOST_FORBIDDEN");
  }
  if (gate.forwardedHost != null && gate.forwardedHost !== "" && !isApprovedLoopbackAuthority(gate.forwardedHost)) {
    throw new Error("DEV_TEST_LOGIN_PROXY_FORBIDDEN");
  }
  if (gate.forwardedFor != null && gate.forwardedFor !== "" && !isApprovedLoopbackClientIp(gate.forwardedFor)) {
    throw new Error("DEV_TEST_LOGIN_PROXY_FORBIDDEN");
  }
  if (gate.realIp != null && gate.realIp !== "" && !isApprovedLoopbackClientIp(gate.realIp)) {
    throw new Error("DEV_TEST_LOGIN_PROXY_FORBIDDEN");
  }
}

/**
 * CP-02 — server listen confinement for auto-session.
 * Headers alone are forgeable; bind address must be explicitly loopback.
 * Expected: next started with `-H 127.0.0.1` and `STUDIO_DEV_BIND=127.0.0.1`.
 */
export function isDevListenConfined(
  env: NodeJS.ProcessEnv | Record<string, string | undefined> = process.env,
): boolean {
  // CP-02 — require explicit STUDIO_DEV_BIND. HOSTNAME alone is not confinement proof
  // (Next may set HOSTNAME independently of listen bind).
  const bind = (env.STUDIO_DEV_BIND ?? "").trim().toLowerCase();
  if (!bind) return false;
  // Exact bind host only — no ports here (ports are in STUDIO_PORT).
  return (
    bind === "127.0.0.1" ||
    bind === "localhost" ||
    bind === "::1" ||
    bind === "[::1]"
  );
}

/**
 * DÉC-ML5-DEV — auto-session gate (stricter than manual DEV test login).
 * DEV lane only — never RECETTE/STABLE. Explicit flag + loopback Host + bind.
 */
export function isDevAutoSessionAllowed(gate: DevLoginGateInput): boolean {
  if (process.env.STUDIO_DEV_AUTO_SESSION !== "1") return false;
  if (process.env.STUDIO_DEV_TEST_LOGIN !== "1") return false;
  const lane = (process.env.STUDIO_LANE ?? "").trim().toUpperCase();
  if (lane !== "DEV") return false;
  if (!isDevListenConfined()) return false;
  try {
    assertDevTestLoginAllowed({
      ...gate,
      // assertDevTestLoginAllowed already checks DEV|RECETTE; we force DEV above.
    });
    return true;
  } catch {
    return false;
  }
}

function assertDevAutoSessionAllowed(gate: DevLoginGateInput) {
  if (process.env.STUDIO_DEV_AUTO_SESSION !== "1") {
    throw new Error("DEV_AUTO_SESSION_DISABLED");
  }
  if (process.env.STUDIO_DEV_TEST_LOGIN !== "1") {
    throw new Error("DEV_TEST_LOGIN_DISABLED");
  }
  const lane = (process.env.STUDIO_LANE ?? "").trim().toUpperCase();
  if (lane !== "DEV") {
    throw new Error("DEV_AUTO_SESSION_LANE_FORBIDDEN");
  }
  if (!isDevListenConfined()) {
    throw new Error("DEV_AUTO_SESSION_BIND_NOT_LOOPBACK");
  }
  assertDevTestLoginAllowed(gate);
}

/**
 * DÉC-ML5-DEV — automatic Pilot A test session for BROWSER/F2 on DEV local.
 * Never chooses an arbitrary real pilot. Same deterministic identity as manual Pilote A.
 */
export async function createDevAutoSession(
  gate: DevLoginGateInput | string | null = null,
): Promise<{ token: string; pilotId: string; sessionId: string; which: "a" }> {
  const normalized: DevLoginGateInput =
    typeof gate === "string" || gate == null ? { host: gate } : gate;
  assertDevAutoSessionAllowed(normalized);
  const created = await createDevTestSession("a", normalized);
  return { ...created, which: "a" };
}

/** DEV-ONLY test login — Fake/Real: NOT GitHub OAuth proof. Loopback + DEV lane only. */
export async function createDevTestSession(
  which: "a" | "b",
  gate: DevLoginGateInput | string | null = null,
): Promise<{ token: string; pilotId: string; sessionId: string }> {
  const normalized: DevLoginGateInput =
    typeof gate === "string" || gate == null ? { host: gate } : gate;
  assertDevTestLoginAllowed(normalized);

  const label = which === "a" ? "Pilot A (DEV)" : "Pilot B (DEV)";
  const email = which === "a" ? "dev+pilot-a@studio.local" : "dev+pilot-b@studio.local";
  const githubMarker = which === "a" ? "dev-github-a" : "dev-github-b";

  let pilot = (
    await db.select().from(pilots).where(eq(pilots.githubUserId, githubMarker)).limit(1)
  )[0];
  if (!pilot) {
    const pilotId = newId("pilot");
    await db.insert(pilots).values({
      id: pilotId,
      githubUserId: githubMarker,
      displayName: label,
    });
    pilot = (await db.select().from(pilots).where(eq(pilots.id, pilotId)).limit(1))[0];
  }

  let user = (await db.select().from(users).where(eq(users.email, email)).limit(1))[0];
  if (!user) {
    const userId = newId("user");
    await db.insert(users).values({
      id: userId,
      name: label,
      email,
      emailVerified: true,
      pilotId: pilot.id,
    });
    user = (await db.select().from(users).where(eq(users.id, userId)).limit(1))[0];
  } else if (!user.pilotId) {
    await db.update(users).set({ pilotId: pilot.id }).where(eq(users.id, user.id));
  }

  const token = newId("sess");
  const sessionId = newId("sid");
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7);
  await db.insert(sessions).values({
    id: sessionId,
    token,
    userId: user.id,
    expiresAt,
    authMode: "dev-test-login",
  });

  return { token, pilotId: pilot.id, sessionId };
}

export { COOKIE as STUDIO_SESSION_COOKIE };
