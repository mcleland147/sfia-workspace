import { expect, test } from "@playwright/test";
import { eq } from "drizzle-orm";
import { db } from "../../src/db/client";
import { preparations } from "../../src/db/schema";
import { createProjectCommand } from "../../src/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "../../src/domains/preparation/service";
import { newId } from "../../src/lib/ids";
import { createSyntheticCiSession } from "./synthetic-session";

test("serves the entry page and refuses operator login on the CI lane", async ({ page, request }) => {
  const response = await page.goto("/login");
  expect(response?.ok()).toBe(true);
  await expect(page.locator("body")).toBeVisible();
  const login = await request.post("/api/dev/login", { data: { pilot: "a" } });
  expect(login.status()).toBe(403);
});

test("opens a synthetic project with a signed session and refuses it once the session is gone", async ({ page }) => {
  const session = await createSyntheticCiSession();
  const preparation = await openOrCreatePreparation(session.pilotId);
  const marker = `Projet CI ${newId("mark").slice(-8)}`;
  await updatePreview(session.pilotId, preparation.id, marker, "Donnée persistée de qualification");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
  const created = await createProjectCommand({
    pilotId: session.pilotId,
    preparationId: preparation.id,
    expectedCreationRevision: refreshed?.creationRevision ?? 0,
    projectName: marker,
    previewSummary: "Donnée persistée de qualification",
    idempotencyKey: newId("idem"),
  });
  expect(created.status).toBe("CREATED");
  if (created.status !== "CREATED") return;
  await page.context().addCookies([{
    name: session.cookieName,
    value: session.cookieValue,
    url: "http://127.0.0.1:3310",
    httpOnly: true,
    sameSite: "Lax",
  }]);
  await page.goto("/portfolio");
  await expect(page.getByTestId("portfolio-page")).toBeVisible();
  await expect(page.getByText(marker)).toBeVisible();
  await page.getByTestId(`open-project-${created.projectId}`).getByRole("link", { name: marker }).click();
  await expect(page).toHaveURL(new RegExp(`/projects/${created.projectId}`), { timeout: 15_000 });
  await expect(page.getByText(marker).first()).toBeVisible();
  await page.reload();
  await expect(page.getByText(marker).first()).toBeVisible();
  const owned = await page.request.get("/api/portfolio");
  expect(owned.ok()).toBe(true);
  const board = await owned.json() as { board?: { items?: Array<{ id?: string }> } };
  expect((board.board?.items ?? []).some((space) => space.id === created.projectId)).toBe(true);
  await page.context().clearCookies();
  const refused = await page.request.get("/api/portfolio");
  expect(refused.status()).toBe(401);
});
