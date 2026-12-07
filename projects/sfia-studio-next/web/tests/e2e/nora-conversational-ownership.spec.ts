import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

/**
 * Isolated :3101. The composer is used only once it is unlocked.
 * The model transport is the e2e fixture, not Nora LIVE.
 */

const ART = path.join("tests/e2e/artifacts/nora-ownership");

async function login(page: Page) {
  await page.goto("/login");
  await page.getByRole("button", { name: "Pilote A (DEV)" }).click();
  await page.waitForURL("**/portfolio");
}

async function createProject(request: APIRequestContext) {
  const prep = await request.post("/api/preparations");
  expect(prep.ok()).toBeTruthy();
  const prepBody = (await prep.json()) as { preparationId: string; creationRevision: number };
  const name = `Voix Nora ${Date.now()}`;
  const patch = await request.patch(`/api/preparations/${prepBody.preparationId}`, {
    data: {
      previewName: name,
      previewSummary: "Qualification isolee de la voix de Nora.",
      expectedCreationRevision: prepBody.creationRevision,
    },
  });
  expect(patch.ok()).toBeTruthy();
  const patched = (await patch.json()) as {
    creationRevision?: number;
    preparation?: { creationRevision?: number };
  };
  const revision =
    patched.creationRevision ?? patched.preparation?.creationRevision ?? prepBody.creationRevision + 1;
  const created = await request.post(`/api/preparations/${prepBody.preparationId}/create-project`, {
    data: {
      projectName: name,
      expectedCreationRevision: revision,
      idempotencyKey: `e2e-voice-${Date.now()}`,
    },
  });
  expect(created.ok()).toBeTruthy();
  const body = (await created.json()) as { projectId?: string };
  expect(body.projectId).toBeTruthy();
  return body.projectId!;
}

test("Nora reply and a technical interruption stay distinct", async ({ page }) => {
  test.setTimeout(120_000);
  fs.mkdirSync(ART, { recursive: true });
  await login(page);
  const projectId = await createProject(page.request);
  await page.goto(`/projects/${projectId}?surface=travail`);
  const composer = page.getByTestId("nora-composer");
  await expect(composer).toBeVisible({ timeout: 45_000 });
  await expect(composer).toHaveAttribute("data-composer-locked", "0", { timeout: 45_000 });
  await expect(page.getByText("Nora prépare une réponse")).toHaveCount(0, { timeout: 45_000 });
  const before = await page.getByTestId("nora-msg-assistant").count();
  await composer.locator("textarea").fill("Dis simplement bonjour.");
  await page.getByTestId("thread-send").click();
  await expect(page.getByTestId("nora-msg-assistant")).toHaveCount(before + 1, { timeout: 45_000 });
  const bubble = page.getByTestId("nora-msg-assistant").last();
  const text = await bubble.innerText();
  expect(text).not.toMatch(/Résultat applicatif|Résultat d'enregistrement|J'ai enregistré/);
  expect(text).not.toMatch(/Nouvelle version disponible/);
  await expect(page.getByText("Nora prépare une réponse")).toHaveCount(0, { timeout: 45_000 });
  await page.screenshot({ path: path.join(ART, "01-nominal.png"), fullPage: true });

  await page.route("**/api/preparations/*/messages", async (route) => {
    if (route.request().method() !== "POST") {
      await route.continue();
      return;
    }
    const posted = route.request().postDataJSON() as { content?: string };
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        status: "UNKNOWN",
        messages: [
          {
            id: "msg_pilot_interrupt",
            role: "user",
            content: posted.content ?? "",
            status: "COMPLETE",
          },
        ],
      }),
    });
  });
  await composer.locator("textarea").fill("Deuxieme message pendant une interruption.");
  await page.getByTestId("thread-send").click();
  await expect(page.getByTestId("nora-activity-error")).toContainText(/interrompue/, {
    timeout: 20_000,
  });
  await expect(page.getByText("Deuxieme message pendant une interruption.")).toBeVisible();
  await expect(page.getByText("Je n'ai pas pu terminer")).toHaveCount(0);
  await page.screenshot({ path: path.join(ART, "02-interrupted.png"), fullPage: true });
});
