import { expect, test } from "@playwright/test";
import { createSyntheticCiSession } from "./synthetic-session";

test("shows the disconnected Integrations surface without a sandbox repository", async ({ page }) => {
  const session = await createSyntheticCiSession();
  await page.context().addCookies([{
    name: session.cookieName,
    value: session.cookieValue,
    url: "http://127.0.0.1:3310",
    httpOnly: true,
    sameSite: "Lax",
  }]);
  await page.goto("/settings/integrations");
  await expect(page.getByTestId("integrations-panel")).toBeVisible();
  await expect(page.getByTestId("connect-github")).toHaveText("Connecter GitHub");
  await expect(page.getByTestId("repo-list-empty")).toBeVisible();
  await expect(page.getByTestId("integrations-panel")).not.toContainText("chantiers360");
  await expect(page.getByTestId("integrations-status-banner")).toContainText("GitHub n'est pas connecté");
  await expect(page.getByTestId("integrations-panel")).not.toContainText("Plus tard");
});

test("redirects unauthenticated Integrations status to login without projecting repositories", async ({ page }) => {
  await page.goto("/settings/integrations");
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByTestId("repo-list")).toHaveCount(0);
});
