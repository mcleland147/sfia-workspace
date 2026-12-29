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
