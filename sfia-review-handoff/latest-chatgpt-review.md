# Review Pack FULL — E3 identité utilisateur GitHub

- Date : 2026-12-29 22:06 CET
- Cycle : 08 Delivery / Implémentation
- Profil : Critical
- Typologie : INC
- Mandat : D3
- Review pack : FULL, mono-cycle, réinitialisé au début du cycle
- Review Handoff Git : REQUIRED / PUBLISH-IN-CYCLE
- Versioning : NO RELEASE

## Verdict

READY FOR MORRIS E3 RECETTE ACCEPTANCE — CANDIDATE DELIVERED TO DEV AND RECETTE — WITH CARRIED RESERVES.

Niveau de preuve OAuth :
- DETERMINISTIC PROVEN
- POSTGRESQL PROVEN
- BROWSER PROVEN sur CI `Compte GitHub` et DEV mode test
- REAL BOUNDARY PROVEN : non exécuté, réservé à Morris
- END-TO-END REAL PROVEN : non exécuté
- TWO-ACCOUNT REAL QUALIFICATION NOT RUN

États : E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 IMPLEMENTED. E3 MORRIS RECETTE PENDING. E3 NOT ACCEPTED. E3 NOT MERGED. E4 NOT STARTED. E4-CONFIG NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO PR FOR E3. NO MERGE FOR E3. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Git Truth Check initial

- Baseline `origin/main` : `626cbc390805e5fafce6b93362d376c6ca82147d`
- PR E2 #719 MERGED
- Arbre web E2 : `af0a0e2d032d98444d6bbd0fef8cc7930858770d`
- Branche E3 absente avant création
- Worktree créé : `/Users/morris/Projects/sfia-wt-next-ml5-e3`
- Worktree local `main` sale et divergé : non utilisé, non nettoyé
- E1 et E2 ancêtres de main
- Handoff E2 : `c265cf5488bd088769503fd197012521bc430a47` blob `dd5213ed0e08f4a456dcfd561b59f32299cda047`

## Git Truth Check final

- HEAD local : `1abe04877aa31f6f7ce581cc4c7624ecf86d0e3d`
- SHA de construction : `d487ec9c920c498b6b2166173b8548a565ce0b3a`
- Arbre web E3 : `1880729eb598c7dae4752877329a3c12889cece7`
- Branche projet non poussée
- `origin/main` inchangé

## Sources

SEF, roadmap, delivery-history, accès et portefeuille, ENV-01, méthode SFIA, contrat E3 `dossier-architecture.md` blob `7eaaf770eab823e664c855628638a97028f8d598` sections 7.1 à 7.5, `suivi-travaux.md` E3-01 à E3-03, PV E2, manifeste E2-B. Branche documentaire non mergée.

## Diagnostic initial confirmé

Better Auth déjà autorité OAuth. Association par ID GitHub numérique. Session sans login/avatar canoniques. `users.image` existant. Shell P / Pilote en dur. D9 distinct de D1.

## Contrats E3-01 à E3-07

| ID | État |
| --- | --- |
| E3-01 login visuel principal | IMPLEMENTED |
| E3-02 avatar ou initiale | IMPLEMENTED |
| E3-03 Pilote rôle métier | PRESERVED |
| E3-04 PilotId et patrimoine | PRESERVED |
| E3-05 actualisation à l'authentification | IMPLEMENTED |
| E3-06 OAuth distinct de GitHub App | PRESERVED |
| E3-07 pas de gestion de comptes | PRESERVED |

## Mécanisme de capture

Better Auth 1.7.16. `mapProfileToUser(profile.login)`, `users.image` = `avatar_url`, `additionalFields.githubLogin` `input: false`, `overrideUserInfoOnSignIn: true`. Hooks : `user.create.after` puis `session.create.after` pour le premier login. Aucun scope dépôt ajouté.

## Persistance

Champ nullable `users.github_login`. Pas de seconde table. Pas de backfill.

## Projection

`GET /api/session/profile`, session canonique, `private, no-store`. Pas de chargement portefeuille.

## UI

Rail portefeuille, rail projet, bandeau, paramètres via le même shell. Mode test distinct. Fallback `Compte GitHub`.

## Diff stat

```
 .../e3-identite-github-as-built.md                 |  60 +++++++++++
 .../construction/delivery-history.md               |  10 +-
 .../ml5-e3-identity-delivery-manifest-20261229.md  |  29 +++++
 projects/sfia-studio-next/governance/roadmap.md    |  10 +-
 .../recettes/recette-e3-identite-20261229.md       |  20 ++++
 .../sfia-studio-next/web/scripts/db-migrate.sh     |   3 +-
 .../web/src/app/api/session/profile/route.ts       |  36 +++++++
 .../web/src/components/shell/AccountIdentity.tsx   | 119 +++++++++++++++++++++
 .../web/src/components/shell/StudioShell.tsx       |  38 ++++---
 .../web/src/components/shell/studio-shell.css      |  11 ++
 .../src/db/migrations/036_github_login_profile.sql |   5 +
 projects/sfia-studio-next/web/src/db/schema.ts     |   3 +-
 .../src/domains/identity/github-profile-visual.ts  |  73 +++++++++++++
 .../web/src/domains/identity/github-profile.ts     |  62 +++++++++++
 .../web/src/domains/identity/session.ts            |  17 +++
 projects/sfia-studio-next/web/src/lib/auth.ts      |  18 ++++
 .../continuous-integration/e3-identity.browser.ts  |  28 +++++
 .../continuous-integration/e3-identity.test.ts     | 114 ++++++++++++++++++++
 .../tests/integration/e3-github-profile.pg.test.ts |  63 +++++++++++
 .../web/tests/unit/e3-github-profile.test.ts       |  63 +++++++++++
 20 files changed, 763 insertions(+), 19 deletions(-)
```

## Contenu intégral des fichiers créés

### `projects/sfia-studio-next/web/src/db/migrations/036_github_login_profile.sql`

```
-- E3 — attested GitHub login on the canonical user profile.
-- Additive and nullable. No backfill from email, display name, or D9 identity.

ALTER TABLE users
  ADD COLUMN IF NOT EXISTS github_login text;
```
### `projects/sfia-studio-next/web/src/domains/identity/github-profile-visual.ts`

```
const GITHUB_LOGIN_MAX = 39;

export type AccountVisualKind = "github-login" | "github-unknown" | "dev-test";

export type AccountVisualProjection = {
  githubLogin: string | null;
  avatarUrl: string | null;
  authMode: "github-oauth" | "dev-test-login" | "unknown";
  visualKind: AccountVisualKind;
  primaryLabel: string;
  initial: string;
};

/** Persist only an attested GitHub login. Never derive it from email or display name. */
export function sanitizeGithubLogin(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const login = value.trim();
  if (!login || login.length > GITHUB_LOGIN_MAX) return null;
  if (!/^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/.test(login)) return null;
  return login;
}

/** Keep a usable https avatar URL. Drop anything else so the UI can fall back. */
export function sanitizeAvatarUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const raw = value.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:") return null;
    if (url.username || url.password) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function projectAccountVisual(input: {
  githubLogin: string | null;
  avatarUrl: string | null;
  authMode: "github-oauth" | "dev-test-login" | "unknown";
}): AccountVisualProjection {
  const githubLogin = sanitizeGithubLogin(input.githubLogin);
  const avatarUrl = sanitizeAvatarUrl(input.avatarUrl);
  if (input.authMode === "dev-test-login") {
    return {
      githubLogin: null,
      avatarUrl: null,
      authMode: "dev-test-login",
      visualKind: "dev-test",
      primaryLabel: "Accès de test",
      initial: "T",
    };
  }
  if (githubLogin) {
    return {
      githubLogin,
      avatarUrl,
      authMode: input.authMode === "github-oauth" ? "github-oauth" : "unknown",
      visualKind: "github-login",
      primaryLabel: githubLogin,
      initial: githubLogin.slice(0, 1).toUpperCase(),
    };
  }
  return {
    githubLogin: null,
    avatarUrl,
    authMode: input.authMode === "github-oauth" ? "github-oauth" : "unknown",
    visualKind: "github-unknown",
    primaryLabel: "Compte GitHub",
    initial: "?",
  };
}
```
### `projects/sfia-studio-next/web/src/domains/identity/github-profile.ts`

```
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
```
### `projects/sfia-studio-next/web/src/app/api/session/profile/route.ts`

```
import { NextResponse } from "next/server";
import { requireStudioSession } from "@/domains/identity/session";
import { projectAccountVisual } from "@/domains/identity/github-profile-visual";
import { studioErrorResponse } from "@/lib/http-errors";

export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "cache-control": "private, no-store" },
  });
}

/** Minimal private projection of the authenticated account. Not an authority check. */
export async function GET() {
  try {
    const session = await requireStudioSession();
    const visual = projectAccountVisual({
      githubLogin: session.githubLogin,
      avatarUrl: session.avatarUrl,
      authMode: session.authMode,
    });
    return json({
      githubLogin: visual.githubLogin,
      avatarUrl: visual.avatarUrl,
      authMode: visual.authMode,
      visualKind: visual.visualKind,
      primaryLabel: visual.primaryLabel,
      initial: visual.initial,
    });
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return json(mapped.body, mapped.status);
  }
}
```
### `projects/sfia-studio-next/web/src/components/shell/AccountIdentity.tsx`

```
"use client";

import { useEffect, useRef, useState } from "react";

export type AccountIdentityView = {
  githubLogin: string | null;
  avatarUrl: string | null;
  authMode: "github-oauth" | "dev-test-login" | "unknown";
  visualKind: "github-login" | "github-unknown" | "dev-test";
  primaryLabel: string;
  initial: string;
};

const EMPTY_VIEW: AccountIdentityView = {
  githubLogin: null,
  avatarUrl: null,
  authMode: "unknown",
  visualKind: "github-unknown",
  primaryLabel: "Compte GitHub",
  initial: "?",
};

export function useAccountIdentity(refreshKey: string) {
  const [view, setView] = useState<AccountIdentityView>(EMPTY_VIEW);
  const generation = useRef(0);

  useEffect(() => {
    const current = ++generation.current;
    const controller = new AbortController();
    setView(EMPTY_VIEW);
    void (async () => {
      try {
        const response = await fetch("/api/session/profile", {
          cache: "no-store",
          credentials: "same-origin",
          signal: controller.signal,
        });
        if (current !== generation.current) return;
        if (!response.ok) {
          setView(EMPTY_VIEW);
          return;
        }
        const body = (await response.json()) as Partial<AccountIdentityView>;
        if (current !== generation.current) return;
        setView({
          githubLogin: typeof body.githubLogin === "string" ? body.githubLogin : null,
          avatarUrl: typeof body.avatarUrl === "string" ? body.avatarUrl : null,
          authMode:
            body.authMode === "dev-test-login" || body.authMode === "github-oauth"
              ? body.authMode
              : "unknown",
          visualKind:
            body.visualKind === "github-login" || body.visualKind === "dev-test"
              ? body.visualKind
              : "github-unknown",
          primaryLabel:
            typeof body.primaryLabel === "string" && body.primaryLabel.trim()
              ? body.primaryLabel
              : "Compte GitHub",
          initial:
            typeof body.initial === "string" && body.initial.trim()
              ? body.initial.slice(0, 1)
              : "?",
        });
      } catch {
        if (current !== generation.current) return;
        setView(EMPTY_VIEW);
      }
    })();
    return () => {
      controller.abort();
    };
  }, [refreshKey]);

  return view;
}

export function AccountIdentityMark({
  view,
  size,
}: {
  view: AccountIdentityView;
  size: 25 | 32;
}) {
  const [broken, setBroken] = useState(false);
  useEffect(() => {
    setBroken(false);
  }, [view.avatarUrl]);
  const showImage = Boolean(view.avatarUrl) && !broken && view.visualKind === "github-login";
  return (
    <span
      aria-hidden
      className="studio-account-mark inline-flex items-center justify-center rounded-full text-xs font-bold shrink-0 overflow-hidden"
      style={{
        width: size,
        height: size,
        background: "rgba(101,111,225,0.25)",
        color: "var(--fig-accent-soft)",
        fontSize: size === 25 ? 12 : undefined,
      }}
      data-testid="studio-account-mark"
      data-visual-kind={view.visualKind}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={view.avatarUrl ?? ""}
          alt=""
          width={size}
          height={size}
          className="studio-account-avatar"
          onError={() => setBroken(true)}
        />
      ) : (
        view.initial
      )}
    </span>
  );
}
```
### `projects/sfia-studio-next/web/tests/unit/e3-github-profile.test.ts`

```
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  projectAccountVisual,
  sanitizeAvatarUrl,
  sanitizeGithubLogin,
} from "@/domains/identity/github-profile-visual";

describe("E3 GitHub profile projection", () => {
  it("keeps an attested login and derives the initial from that login", () => {
    expect(sanitizeGithubLogin("  octocat  ")).toBe("octocat");
    const visual = projectAccountVisual({
      githubLogin: "octocat",
      avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
      authMode: "github-oauth",
    });
    expect(visual.primaryLabel).toBe("octocat");
    expect(visual.initial).toBe("O");
    expect(visual.visualKind).toBe("github-login");
  });

  it("does not invent a login from an incomplete GitHub session", () => {
    const visual = projectAccountVisual({
      githubLogin: null,
      avatarUrl: null,
      authMode: "github-oauth",
    });
    expect(visual.primaryLabel).toBe("Compte GitHub");
    expect(visual.initial).toBe("?");
    expect(visual.githubLogin).toBeNull();
  });

  it("keeps the DEV test adapter distinct from GitHub OAuth", () => {
    const visual = projectAccountVisual({
      githubLogin: "should-not-surface",
      avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
      authMode: "dev-test-login",
    });
    expect(visual.primaryLabel).toBe("Accès de test");
    expect(visual.visualKind).toBe("dev-test");
    expect(visual.githubLogin).toBeNull();
    expect(visual.avatarUrl).toBeNull();
  });

  it("rejects email-like, oversized, or unsafe identity values", () => {
    expect(sanitizeGithubLogin("user@example.com")).toBeNull();
    expect(sanitizeGithubLogin("a".repeat(40))).toBeNull();
    expect(sanitizeAvatarUrl("http://avatars.githubusercontent.com/u/1")).toBeNull();
    expect(sanitizeAvatarUrl("javascript:alert(1)")).toBeNull();
  });

  it("wires Better Auth 1.7.16 mapping without extra Git scopes", () => {
    const auth = readFileSync(resolve(process.cwd(), "src/lib/auth.ts"), "utf8");
    expect(auth).toContain("mapProfileToUser");
    expect(auth).toContain("overrideUserInfoOnSignIn: true");
    expect(auth).toContain("githubLogin");
    expect(auth).toContain("input: false");
    expect(auth).not.toMatch(/scope:\s*\[/);
    const migrate = readFileSync(resolve(process.cwd(), "scripts/db-migrate.sh"), "utf8");
    expect(migrate).toContain("036_github_login_profile.sql");
  });
});
```
### `projects/sfia-studio-next/web/tests/integration/e3-github-profile.pg.test.ts`

```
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
```
### `projects/sfia-studio-next/web/tests/continuous-integration/e3-identity.test.ts`

```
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
```
### `projects/sfia-studio-next/web/tests/continuous-integration/e3-identity.browser.ts`

```
import { expect, test } from "@playwright/test";
import { createSyntheticCiSession } from "./synthetic-session";

test("shows a neutral GitHub account on the shell without inventing a login", async ({ page }) => {
  const session = await createSyntheticCiSession();
  await page.context().addCookies([{
    name: session.cookieName,
    value: session.cookieValue,
    url: "http://127.0.0.1:3310",
    httpOnly: true,
    sameSite: "Lax",
  }]);
  await page.goto("/portfolio");
  await expect(page.getByTestId("studio-rail-account-login")).toHaveText("Compte GitHub");
  await expect(page.getByTestId("studio-topbar-account-login")).toHaveText("Compte GitHub");
  await expect(page.getByTestId("studio-rail-account")).toContainText("Espace personnel");
  const profile = await page.request.get("/api/session/profile");
  expect(profile.ok()).toBe(true);
  expect(profile.headers()["cache-control"]).toContain("no-store");
  const body = await profile.json() as { githubLogin: string | null; primaryLabel: string; authMode: string };
  expect(body.githubLogin).toBeNull();
  expect(body.primaryLabel).toBe("Compte GitHub");
  expect(body.authMode).toBe("github-oauth");
  expect(JSON.stringify(body)).not.toMatch(/@|token|secret|email/i);
  await page.context().clearCookies();
  const refused = await page.request.get("/api/session/profile");
  expect(refused.status()).toBe(401);
});
```
### `projects/sfia-studio-next/architecture-technique/e3-identite-github-as-built.md`

```
# E3 — Identité utilisateur GitHub as-built

Date : 29/12/2026. Statut : IMPLEMENTED — MORRIS RECETTE PENDING — NOT ACCEPTED — NOT MERGED.
Candidat de construction `d487ec9c920c498b6b2166173b8548a565ce0b3a`, arbre web `1880729eb598c7dae4752877329a3c12889cece7`.
Schéma 036. NO RELEASE.

## Capture OAuth

Better Auth 1.7.16 reste l'autorité de session. Le fournisseur GitHub conserve les scopes par défaut `read:user` et `user:email`. Aucun scope dépôt n'est demandé.

À chaque authentification GitHub :

1. `mapProfileToUser` lit `profile.login` attesté par GitHub et le sanitise.
2. `users.image` continue de recevoir `avatar_url`.
3. `user.additionalFields.githubLogin` persiste le login, avec `input: false` pour interdire une écriture client.
4. `overrideUserInfoOnSignIn: true` actualise login et avatar à la réauthentification.
5. `user.create.after` provisionne le Pilote. L'ordre historique peut précéder la ligne `accounts`.
6. `session.create.after` rappelle `ensurePilotForAuthUser`, puis `refreshGithubProfileFromAttestedAuth`.

L'identité numérique `accounts.account_id` / `pilots.github_user_id` reste la clé d'association. Un changement de login ou d'avatar ne recrée pas le Pilote et ne réécrit pas `displayName`. Un conflit d'association échoue sans reliaison.

Aucun backfill par e-mail, nom complet, propriétaire de dépôt ou identité D9.

## Persistance

Migration additive `036_github_login_profile.sql` : `users.github_login text` nullable. Les comptes historiques restent sans login jusqu'à la prochaine authentification GitHub.

## Projection

`GET /api/session/profile` réutilise `requireStudioSession`. Réponse privée `cache-control: private, no-store` :

- `githubLogin`
- `avatarUrl`
- `authMode`
- `visualKind`
- `primaryLabel`
- `initial`

Aucun token, e-mail, identifiant GitHub numérique ou profil tiers.

Le shell charge cette projection seule. Il ne charge pas le portefeuille pour afficher le compte. Une génération de requête ignore une réponse tardive après changement de surface ou de session.

## Affichage

- Login attesté, sinon `Compte GitHub`.
- Avatar https, sinon initiale du login, sinon `?`.
- Mode `dev-test-login` : `Accès de test` et `Mode test — non OAuth`.
- `Pilote` reste le rôle métier dans le fil, le Journal et les décisions.

## Preuves de ce cycle

DETERMINISTIC PROVEN : sanitisation, fallback, mode test, mapping Better Auth.
POSTGRESQL PROVEN : même PilotId après changement de login, isolation de deux comptes, conflit d'association, migration 036.
BROWSER PROVEN : CI shell `Compte GitHub` sans login inventé ; DEV rail, bandeau et paramètres en mode test distinct.
REAL BOUNDARY PROVEN : non exécuté. Réservé à Morris.
TWO-ACCOUNT REAL QUALIFICATION NOT RUN.

## Réserves

Cookies same-host. REAL OAuth Morris pending. Second compte REAL indisponible. Comptes RECETTE encore sans login persisté jusqu'à réauthentification.
```
### `projects/sfia-studio-next/exploitation/manifestes/ml5-e3-identity-delivery-manifest-20261229.md`

```
# Manifeste ENV-01 — ML5 E3 identité GitHub — 2026-12-29

`delivery_id`: ML5-E3-IDENTITY-20261229

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| SHA de construction | `d487ec9c920c498b6b2166173b8548a565ce0b3a` | idem |
| `web_tree` | `1880729eb598c7dae4752877329a3c12889cece7` | idem |
| `build_id` | `MslmmPxbX11uEXQPGHNNC` | `g427jhaKpHRNyhEpkgxXz` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e3` | `/Users/morris/Projects/sfia-wt-recette-d487ec9c9` |
| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 036 | 036 |
| Version package | `0.0.0-dev` | `0.0.0-dev` |

Sauvegarde DEV : `/Users/morris/Projects/sfia-recette-backups/dev-pre-ml5-e3-20261229T210017Z.dump`
SHA-256 : `682ffb1f2d7376869e57e3cd41d0f9203000dff622750170c19c5206b5e8276d`

Sauvegarde RECETTE : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e3-20261229T210517Z.dump`
SHA-256 : `b1d27d86936377297b9cdec7a980dfa6268286494c4cd1d250aeb983fd31e7d4`
Restore isolé : compteurs 39/211/10/1346, 4 users, 170 pilots. Après 036 isolé : mêmes compteurs, 4 logins nuls. Lecture E2 des colonnes historiques OK.

Rollback runtime RECETTE : worktree `sfia-wt-recette-3388b5789`, SHA `3388b578973f82f3a2182ca0e8ed0f87aa2c03fd`, build `XHJAHUWlgYOFaTrjSfkJp`.
Rollback runtime DEV : worktree `sfia-wt-next-ml5-e2-b`, build `8inVO95or4bKmogw7WiAZ`.

Smoke DEV et RECETTE : `/login` 200. `/api/session/profile` sans session : 401.
Branche projet locale uniquement. Pas de push. Pas de PR. Pas de merge.
E3 IMPLEMENTED. E3 MORRIS RECETTE PENDING. E3 NOT ACCEPTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
```
### `projects/sfia-studio-next/validation-qualite/recettes/recette-e3-identite-20261229.md`

```
# Recette Morris — E3 identité GitHub

Candidat livré DEV et RECETTE. E3 NOT ACCEPTED.

## Parcours REAL à exécuter par Morris

1. Se connecter à RECETTE `http://127.0.0.1:3200` avec le compte GitHub habituel.
2. Vérifier le login GitHub et l'avatar, ou l'initiale, dans le rail Portefeuille, le rail Projet et le bandeau.
3. Vérifier que `Pilote` reste le rôle dans le fil et le Journal.
4. Se déconnecter si un chemin existe, ou expirer la session, puis vérifier l'absence du profil précédent.
5. Se reconnecter et vérifier la conservation du portefeuille.

Les comptes RECETTE n'ont pas encore de login persisté. Avant la première réauthentification, l'affichage attendu est `Compte GitHub`.

## Second compte

TWO-ACCOUNT REAL QUALIFICATION NOT RUN.
Préparer un second compte GitHub réellement disponible et autorisé, puis vérifier deux profils et deux portefeuilles distincts sur la même instance RECETTE.

Ne pas utiliser une fixture comme preuve REAL.
```


## Diff utile des fichiers modifiés

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 6cdf031fa..25e173293 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,12 @@
-## ÉTAT COURANT — 29/12/2026 — acceptation Morris E2 et intégration autorisée
+## ÉTAT COURANT — 29/12/2026 — E3 identité GitHub livré DEV et RECETTE
+
+E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. PR #719, `main@626cbc390805e5fafce6b93362d376c6ca82147d`, CI post-merge `52608570975` SUCCESS. E3 IMPLEMENTED. E3 MORRIS RECETTE PENDING. E3 NOT ACCEPTED. E3 NOT MERGED. Candidat `d487ec9c920c498b6b2166173b8548a565ce0b3a`, arbre web `1880729eb598c7dae4752877329a3c12889cece7`. DEV `http://127.0.0.1:3100` build `MslmmPxbX11uEXQPGHNNC`. RECETTE `http://127.0.0.1:3200` build `g427jhaKpHRNyhEpkgxXz`, worktree `sfia-wt-recette-d487ec9c9`. Schéma 036. Login GitHub et avatar projetés. REAL OAuth Morris pending. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. NO PR FOR E3. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 29/12/2026 — E2 intégré sur main
+
+E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. PR #719 MERGED. `main@626cbc390805e5fafce6b93362d376c6ca82147d`. CI post-merge run `52608570975` SUCCESS. Arbre web `af0a0e2d032d98444d6bbd0fef8cc7930858770d`.
+
+## ÉTAT PRÉCÉDENT — 29/12/2026 — acceptation Morris E2 et intégration autorisée

 E1 ACCEPTED AND INTEGRATED. E2-A ACCEPTED BY MORRIS. E2-B ACCEPTED BY MORRIS. E2 FUNCTIONALLY ACCEPTED BY MORRIS. E2 INTEGRATION AUTHORIZED. E2 NOT YET MERGED. Candidat de construction E2-B `3388b578973f82f3a2182ca0e8ed0f87aa2c03fd`, arbre web `af0a0e2d032d98444d6bbd0fef8cc7930858770d`. HEAD avant consolidation documentaire `87a7c993e084171ef57c5e552400a2755beaef8e`. E2-A `850afe2b327ed955b2b9c10b654b8960fb5da88d` ancêtre. DEV `http://127.0.0.1:3100` build `8inVO95or4bKmogw7WiAZ`. RECETTE `http://127.0.0.1:3200` build `XHJAHUWlgYOFaTrjSfkJp`, worktree `sfia-wt-recette-3388b5789`. Schéma 035. Morris a déclaré M01 à M06 PASS et fourni une capture de dictée naturelle de 38 secondes, recette humaine déclarée. PV `validation-qualite/recettes/recette-e2-20261229.md`. Réserves portées. E3 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index a375cc14b..c3cb0e62b 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,14 @@
 # SFIA Studio Next — Living Roadmap

-## Checkpoint courant sur branche candidate — 29/12/2026 — acceptation Morris de l'Ensemble 2 et intégration autorisée
+## Checkpoint courant sur branche candidate — 29/12/2026 — E3 identité GitHub livré DEV et RECETTE
+
+**E3 IMPLEMENTED. E3 MORRIS RECETTE PENDING. E3 NOT ACCEPTED. E3 NOT MERGED.** Candidat `d487ec9c920c498b6b2166173b8548a565ce0b3a`, arbre web `1880729eb598c7dae4752877329a3c12889cece7`, schéma 036. DEV build `MslmmPxbX11uEXQPGHNNC`. RECETTE build `g427jhaKpHRNyhEpkgxXz`, worktree `sfia-wt-recette-d487ec9c9`. Login GitHub attesté et avatar projetés dans le shell. PilotId et patrimoine conservés. REAL OAuth Morris pending. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. [As-built](../architecture-technique/e3-identite-github-as-built.md). **E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E4 NOT STARTED. E4-CONFIG NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO PR FOR E3. NO MERGE FOR E3. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.**
+
+## Checkpoint précédent — 29/12/2026 — E2 intégré sur main
+
+**E2 ACCEPTED AND INTEGRATED.** PR #719 MERGED. `main@626cbc390805e5fafce6b93362d376c6ca82147d`. CI post-merge run `52608570975` SUCCESS. Arbre web E2 `af0a0e2d032d98444d6bbd0fef8cc7930858770d`. [PV consolidé](../validation-qualite/recettes/recette-e2-20261229.md).
+
+## Checkpoint précédent sur branche candidate — 29/12/2026 — acceptation Morris de l'Ensemble 2 et intégration autorisée

 **E2-A ACCEPTED BY MORRIS. E2-B ACCEPTED BY MORRIS. E2 FUNCTIONALLY ACCEPTED BY MORRIS. E2 INTEGRATION AUTHORIZED. E2 NOT YET MERGED.** [PV consolidé](../validation-qualite/recettes/recette-e2-20261229.md). Morris a accepté les finitions E2-A, y compris E2A-ZR01 et E2A-ZR02, le compositeur et la dictée E2-B, et les scénarios microphone M01 à M06 déclarés PASS. Candidat de construction E2-B `3388b578973f82f3a2182ca0e8ed0f87aa2c03fd`, arbre web `af0a0e2d032d98444d6bbd0fef8cc7930858770d`, HEAD avant consolidation documentaire `87a7c993e084171ef57c5e552400a2755beaef8e`. E2-A `850afe2b327ed955b2b9c10b654b8960fb5da88d` est ancêtre. RECETTE build `XHJAHUWlgYOFaTrjSfkJp`. La capture Morris de dictée naturelle de 38 secondes est une recette humaine déclarée, non une preuve automatisée. Réserves portées : cookies same-host, 14 échecs unitaires historiques, limites zoom extrême, corpus synthétique, noms propres et identifiants techniques, `delay` non ré-échoié. Le checkpoint E1 ci-dessous est historique : `origin/main` contient déjà le merge E1 PR #718. **E1 ACCEPTED AND INTEGRATED. E3 NOT STARTED. E4 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.**

diff --git a/projects/sfia-studio-next/web/scripts/db-migrate.sh b/projects/sfia-studio-next/web/scripts/db-migrate.sh
index ac59aa2a6..9963c9583 100755
--- a/projects/sfia-studio-next/web/scripts/db-migrate.sh
+++ b/projects/sfia-studio-next/web/scripts/db-migrate.sh
@@ -53,4 +53,5 @@ apply "032_human_expression_anchor.sql"
 apply "033_provider_usage_accounting_scope.sql"
 apply "034_imported_sources.sql"
 apply "035_imported_source_continuity.sql"
-echo "db:migrate OK (001→035)"
\ No newline at end of file
+apply "036_github_login_profile.sql"
+echo "db:migrate OK (001→036)"
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx b/projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx
index 96fd10842..862100472 100644
--- a/projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx
+++ b/projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx
@@ -27,6 +27,7 @@ import {
 import "./studio-shell.css";
 import { PersonalRailFavorites, PersonalRailSearch } from "@/components/portfolio/PersonalRailFavorites";
 import { StudioNavIcon } from "./StudioNavIcon";
+import { AccountIdentityMark, useAccountIdentity } from "./AccountIdentity";

 export function StudioShell({ children }: { children: React.ReactNode }) {
   return (
@@ -70,6 +71,7 @@ function StudioShellInner({ children }: { children: React.ReactNode }) {
   const onSasPreparation = Boolean(preparationId) || onSasVisual;
   const [openingPrep, setOpeningPrep] = useState(false);
   const [personalNavOpen, setPersonalNavOpen] = useState(false);
+  const accountIdentity = useAccountIdentity(pathname);
   const personalDrawerRef = useRef<HTMLDivElement | null>(null);
   useEffect(() => {
     if (!personalNavOpen) return;
@@ -412,16 +414,22 @@ function StudioShellInner({ children }: { children: React.ReactNode }) {

           <div className="studio-shell-rail-foot" data-testid="studio-rail-account">
             <div className="studio-account-row">
-              <span
-                aria-hidden
-                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold shrink-0"
-                style={{ background: "rgba(101,111,225,0.25)", color: "var(--fig-accent-soft)" }}
-              >
-                P
-              </span>
+              <AccountIdentityMark view={accountIdentity} size={32} />
               <div className="text-xs min-w-0 flex-1">
-                <div className="font-semibold text-[14px]">Pilote</div>
-                <div className="muted">{inProductSpace ? "Connecté" : "Espace personnel"}</div>
+                <div
+                  className="font-semibold text-[14px] truncate"
+                  title={accountIdentity.primaryLabel}
+                  data-testid="studio-rail-account-login"
+                >
+                  {accountIdentity.primaryLabel}
+                </div>
+                <div className="muted">
+                  {accountIdentity.visualKind === "dev-test"
+                    ? "Mode test — non OAuth"
+                    : inProductSpace
+                      ? "Connecté"
+                      : "Espace personnel"}
+                </div>
               </div>
               {/* ML5 MP-17 — settings foot on every authenticated rail variant */}
               <PersonalRailSettingsMenu pathname={pathname} />
@@ -465,16 +473,16 @@ function StudioShellInner({ children }: { children: React.ReactNode }) {
               <div
                 className="studio-account-link shrink-0"
                 data-testid="nav-account-top"
-                aria-label="Pilote"
+                aria-label={accountIdentity.primaryLabel}
+                title={accountIdentity.primaryLabel}
               >
+                <AccountIdentityMark view={accountIdentity} size={25} />
                 <span
-                  aria-hidden
-                  className="inline-flex h-[25px] w-[25px] items-center justify-center rounded-full text-[12px] font-bold"
-                  style={{ background: "rgba(101,111,225,0.25)", color: "var(--fig-accent-soft)" }}
+                  className="hidden sm:inline text-[13px] text-[var(--muted)] truncate max-w-[12rem]"
+                  data-testid="studio-topbar-account-login"
                 >
-                  P
+                  {accountIdentity.primaryLabel}
                 </span>
-                <span className="hidden sm:inline text-[13px] text-[var(--muted)]">Pilote</span>
               </div>
             )}
           </header>
diff --git a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
index f211b2e36..e7c5d7442 100644
--- a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
+++ b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
@@ -80,6 +80,17 @@ html.studio-shell-lock body {
   gap: 0.65rem;
 }

+.studio-account-avatar {
+  width: 100%;
+  height: 100%;
+  object-fit: cover;
+  display: block;
+}
+
+.studio-account-mark {
+  flex-shrink: 0;
+}
+
 .studio-rail-settings-wrap {
   position: relative;
   margin-left: auto;
diff --git a/projects/sfia-studio-next/web/src/db/schema.ts b/projects/sfia-studio-next/web/src/db/schema.ts
index 19ea9a692..3f6edef78 100644
--- a/projects/sfia-studio-next/web/src/db/schema.ts
+++ b/projects/sfia-studio-next/web/src/db/schema.ts
@@ -39,6 +39,7 @@ export const users = pgTable("users", {
   email: text("email").notNull().unique(),
   emailVerified: boolean("email_verified").notNull().default(false),
   image: text("image"),
+  githubLogin: text("github_login"),
   createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
   updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
   pilotId: text("pilot_id").references(() => pilots.id),
@@ -1471,4 +1472,4 @@ export const importedSourceDeletions = pgTable("imported_source_deletions", {
 });

 /** Declarative expected revision. It does not observe a live database. */
-export const schemaRevision = "035_imported_source_continuity";
\ No newline at end of file
+export const schemaRevision = "036_github_login_profile";
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/domains/identity/session.ts b/projects/sfia-studio-next/web/src/domains/identity/session.ts
index dfbfb6df8..401ab13c2 100644
--- a/projects/sfia-studio-next/web/src/domains/identity/session.ts
+++ b/projects/sfia-studio-next/web/src/domains/identity/session.ts
@@ -6,6 +6,7 @@ import { auth } from "@/lib/auth";
 import { newId } from "@/lib/ids";
 import { cookies } from "next/headers";
 import { ensurePilotForAuthUser } from "@/domains/identity/provision-pilot";
+import { sanitizeAvatarUrl, sanitizeGithubLogin } from "@/domains/identity/github-profile-visual";
 import { isDependencyFailure, StudioError } from "@/lib/http-errors";

 export type AuthMode = "github-oauth" | "dev-test-login" | "unknown";
@@ -15,6 +16,8 @@ export type StudioSession = {
   displayName: string;
   sessionId: string;
   authMode: AuthMode;
+  githubLogin: string | null;
+  avatarUrl: string | null;
 };

 /**
@@ -67,11 +70,23 @@ async function resolveBetterAuthStudioSession(): Promise<StudioSession | null> {

     const linked = await ensurePilotForAuthUser(result.user.id);
     const authMode = (sessionRow.authMode as AuthMode) || "github-oauth";
+    const profile = (
+      await db
+        .select({
+          githubLogin: users.githubLogin,
+          image: users.image,
+        })
+        .from(users)
+        .where(eq(users.id, result.user.id))
+        .limit(1)
+    )[0];
     return {
       pilotId: linked.pilotId,
       displayName: linked.displayName,
       sessionId: sessionRow.id,
       authMode: authMode === "dev-test-login" ? "dev-test-login" : "github-oauth",
+      githubLogin: sanitizeGithubLogin(profile?.githubLogin),
+      avatarUrl: sanitizeAvatarUrl(profile?.image),
     };
   } catch (e) {
     // Dependency/DB failures must not be silently converted into "no session".
@@ -135,6 +150,8 @@ export async function resolveDevAdapterSessionByToken(
     displayName: row.displayName,
     sessionId: row.sessionId,
     authMode: "dev-test-login",
+    githubLogin: null,
+    avatarUrl: null,
   };
 }

diff --git a/projects/sfia-studio-next/web/src/lib/auth.ts b/projects/sfia-studio-next/web/src/lib/auth.ts
index 85b4de76f..057811838 100644
--- a/projects/sfia-studio-next/web/src/lib/auth.ts
+++ b/projects/sfia-studio-next/web/src/lib/auth.ts
@@ -3,6 +3,10 @@ import { drizzleAdapter } from "better-auth/adapters/drizzle";
 import { db } from "@/db/client";
 import * as schema from "@/db/schema";
 import { ensurePilotForAuthUser } from "@/domains/identity/provision-pilot";
+import {
+  refreshGithubProfileFromAttestedAuth,
+  sanitizeGithubLogin,
+} from "@/domains/identity/github-profile";
 import { eq } from "drizzle-orm";

 /**
@@ -33,9 +37,22 @@ export const auth = betterAuth({
           clientId: process.env.GITHUB_CLIENT_ID!,
           clientSecret: process.env.GITHUB_CLIENT_SECRET!,
           // Studio identity only — no repo scopes requested.
+          overrideUserInfoOnSignIn: true,
+          mapProfileToUser: (profile) => ({
+            githubLogin: sanitizeGithubLogin(profile.login),
+          }),
         },
       }
     : {},
+  user: {
+    additionalFields: {
+      githubLogin: {
+        type: "string",
+        required: false,
+        input: false,
+      },
+    },
+  },
   databaseHooks: {
     user: {
       create: {
@@ -59,6 +76,7 @@ export const auth = betterAuth({
           // Ensure Pilot exists even if user.create hook already ran before account link.
           if (session.userId) {
             await ensurePilotForAuthUser(session.userId);
+            await refreshGithubProfileFromAttestedAuth(session.userId);
             // Belt: persist authMode if adapter dropped the before hook field.
             await db
               .update(schema.sessions)
```

## Migration

036 additive, réapplicable. Fresh install CI 36 fichiers, latest `036_github_login_profile.sql`. Evolution 029→current PASS. Restore isolé RECETTE puis 036 : compteurs inchangés, logins nuls, lecture E2 OK.

## Qualification

| Id | Résultat |
| --- | --- |
| Q01 | DET/PG PASS sur association et capture simulée. REAL pending Morris |
| Q02 | PG PASS même PilotId après changement login/avatar |
| Q03 | PG/CI BROWSER PASS login absent → Compte GitHub |
| Q04 | PG PASS changement de login simulé |
| Q05 | DET PASS fallback, URL unsafe, login invalide |
| Q06 | DEV BROWSER PASS rail, bandeau, paramètres en mode test |
| Q07 | PG PASS deux comptes isolés ; REAL deux comptes NOT RUN |
| Q08 | CI BROWSER PASS profil 401 après perte de session |
| Q09 | DEV PASS Accès de test / non OAuth |
| Q10 | scopes Git inchangés ; D9 settings distinct |
| Q11 | 036 fresh, evolution, restore, rollback lecture E2 |
| Q12 | CI 70/70, navigateur 14/14 |

TypeScript PASS. Unitaires E3 5/5. PG identité 8/8. CI identité 4/4. Les 14 échecs unitaires historiques hors CI restent distincts et n'ont pas été rejoués comme baseline verte.

## Captures runtime

- `.tmp-sfia-review/e3-captures/e3-dev-portfolio-identity.png`
- `.tmp-sfia-review/e3-captures/e3-dev-project-rail-identity.png`
- `.tmp-sfia-review/e3-captures/e3-dev-settings-identity.png`
- `.tmp-sfia-review/e3-captures/e3-recette-login.png`

DEV montre `Accès de test`. RECETTE login GitHub disponible. Aucune capture REAL du login Morris.

## Identités runtime

- DEV `:3100` build `MslmmPxbX11uEXQPGHNNC`, worktree E3, login 200
- RECETTE `:3200` build `g427jhaKpHRNyhEpkgxXz`, worktree `sfia-wt-recette-d487ec9c9`, login 200
- Schéma 036
- Compteurs RECETTE observés 39/211/10/1346 après cutover

## Sauvegarde et rollback

DEV dump `dev-pre-ml5-e3-20261229T210017Z.dump` SHA-256 `682ffb1f2d7376869e57e3cd41d0f9203000dff622750170c19c5206b5e8276d`
RECETTE dump `recette-pre-ml5-e3-20261229T210517Z.dump` SHA-256 `b1d27d86936377297b9cdec7a980dfa6268286494c4cd1d250aeb983fd31e7d4`
Rollback RECETTE : `sfia-wt-recette-3388b5789` / `XHJAHUWlgYOFaTrjSfkJp`

## Réserves

Cookies same-host. REAL OAuth Morris pending. Second compte REAL NOT RUN. Comptes RECETTE sans login jusqu'à réauthentification. 14 échecs unitaires historiques hors CI.

## Décisions Morris attendues

Recette E3 REAL. Éventuelle qualification deux comptes. Pas d'acceptation anticipée.

## Handoff

Publication canonique dans ce cycle.
