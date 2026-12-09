import { expect, test, type APIRequestContext, type Page } from "@playwright/test";

/**
 * Isolated :3101. Proves a technical interruption is a system notice,
 * not a Nora bubble written by Studio.
 */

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
      previewSummary: "Qualification isolee de la voix conversationnelle.",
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

test("an interrupted turn stays a system notice", async ({ page }) => {
  test.setTimeout(120_000);
  await login(page);
  const projectId = await createProject(page.request);
  await page.route("**/api/preparations/*/messages", async (route) => {
    if (route.request().method() !== "POST") {
      await route.continue();
      return;
    }
    const sent = route.request().postDataJSON() as { content?: string };
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        status: "UNKNOWN",
        messages: [
          {
            id: "msg_pilot_voice",
            role: "user",
            content: sent.content ?? "",
            status: "COMPLETE",
          },
        ],
      }),
    });
  });
  await page.goto(`/projects/${projectId}?surface=travail`);
  const draft = page.getByTestId("thread-draft");
  await expect(draft).toBeVisible({ timeout: 30_000 });
  await draft.evaluate((el) => {
    const field = el as HTMLTextAreaElement;
    field.disabled = false;
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
    setter?.call(field, "Dis simplement bonjour.");
    field.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await page.getByTestId("thread-send").evaluate((el) => {
    (el as HTMLButtonElement).disabled = false;
  });
  await page.getByTestId("thread-send").click({ force: true });
  await expect(page.getByTestId("nora-activity-error")).toContainText(/interrompue/i);
  await expect(page.getByText(/J'ai avancé sur ce travail|Je n'ai pas pu terminer/)).toHaveCount(0);
  await page.screenshot({
    path: "tests/e2e/artifacts/nora-voice/01-system-notice.png",
    fullPage: false,
  });
});
