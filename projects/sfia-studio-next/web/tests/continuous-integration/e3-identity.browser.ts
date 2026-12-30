import { expect, test } from "@playwright/test";
import { eq } from "drizzle-orm";
import { db } from "../../src/db/client";
import { users } from "../../src/db/schema";
import { auth } from "../../src/lib/auth";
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

test("projects a server-attested login and avatar, then clears them after session loss", async ({ page }) => {
  const session = await createSyntheticCiSession();
  const resolved = await auth.api.getSession({
    headers: new Headers({ cookie: `${session.cookieName}=${session.cookieValue}` }),
  });
  expect(resolved?.user?.id).toBeTruthy();
  await db
    .update(users)
    .set({
      githubLogin: "login-ci-e3",
      image: "https://avatars.githubusercontent.com/u/99?v=4",
    })
    .where(eq(users.id, resolved!.user.id));
  await page.context().addCookies([{
    name: session.cookieName,
    value: session.cookieValue,
    url: "http://127.0.0.1:3310",
    httpOnly: true,
    sameSite: "Lax",
  }]);
  await page.goto("/portfolio");
  await expect(page.getByTestId("studio-rail-account-login")).toHaveText("login-ci-e3");
  await expect(page.getByTestId("studio-topbar-account-login")).toHaveText("login-ci-e3");
  await expect(page.getByTestId("studio-account-mark").first()).toHaveAttribute(
    "data-visual-kind",
    "github-login",
  );
  const profile = await page.request.get("/api/session/profile");
  const body = await profile.json() as { githubLogin: string | null; avatarUrl: string | null };
  expect(body.githubLogin).toBe("login-ci-e3");
  expect(body.avatarUrl).toContain("avatars.githubusercontent.com");
  await page.context().clearCookies();
  await page.goto("/portfolio");
  const refused = await page.request.get("/api/session/profile");
  expect(refused.status()).toBe(401);
});
