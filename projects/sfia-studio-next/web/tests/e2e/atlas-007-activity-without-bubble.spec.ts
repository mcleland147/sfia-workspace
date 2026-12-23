import { expect, test, type APIRequestContext, type Page } from "@playwright/test";

/**
 * Isolated :3101. Empty assistant with a durable turn still exposes activity history.
 * The fulfilled payload is a fixture shaped like the interrupted Atlas turn, not a RECETTE replay.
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
  const name = `Activite sans bulle ${Date.now()}`;
  const patch = await request.patch(`/api/preparations/${prepBody.preparationId}`, {
    data: {
      previewName: name,
      previewSummary: "Qualification de l'historique sans bulle.",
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
      idempotencyKey: `e2e-activity-${Date.now()}`,
    },
  });
  expect(created.ok()).toBeTruthy();
  const body = (await created.json()) as { projectId?: string };
  expect(body.projectId).toBeTruthy();
  return body.projectId!;
}

test("an empty assistant keeps the activity history", async ({ page }) => {
  test.setTimeout(120_000);
  await login(page);
  const projectId = await createProject(page.request);
  const turnCommandId = "tcmd_fixture_empty_assistant";
  await page.route("**/api/projects/*/turns/*/activity**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        turnCommandId,
        turnStatus: "UNKNOWN",
        complete: true,
        startedAt: "2026-12-16T09:43:03.000Z",
        closedAt: "2026-12-16T09:44:09.000Z",
        events: [
          {
            sequence: 1,
            phase: "nora.effect.knowledge",
            nature: "COMPLETED",
            status: "COMPLETED",
            summary: "La connaissance capitalisée a bien été enregistrée dans le Journal.",
            detail: { kind: "KNOWLEDGE_EFFECT", ownerRef: "acq_fixture" },
            createdAt: "2026-12-16T09:45:28.000Z",
          },
        ],
      }),
    });
  });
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
          { id: "msg_pilot_empty", role: "user", content: sent.content ?? "", status: "COMPLETE" },
          { id: "msg_nora_empty", role: "assistant", content: "", status: "INTERRUPTED" },
        ],
        turnProjection: {
          messageId: "msg_nora_empty",
          turnCommandId,
          status: "UNKNOWN",
          finalized: true,
          continueChoices: [],
          references: [],
        },
      }),
    });
  });
  await page.goto(`/projects/${projectId}?surface=travail`);
  await expect(page.getByText("Chargement du contexte projet")).toHaveCount(0, { timeout: 60_000 });
  const draft = page.getByTestId("thread-draft");
  await expect(draft).toBeVisible({ timeout: 60_000 });
  await draft.evaluate((el) => {
    const field = el as HTMLTextAreaElement;
    field.disabled = false;
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
    setter?.call(field, "Montre l'historique sans bulle.");
    field.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await page.getByTestId("thread-send").evaluate((el) => {
    (el as HTMLButtonElement).disabled = false;
  });
  await page.getByTestId("thread-send").click({ force: true });
  const history = page.getByTestId("nora-activity-history");
  await expect(history).toBeVisible({ timeout: 15_000 });
  await expect(page.getByTestId("nora-msg-assistant")).toHaveCount(0);
  await history.locator("summary").click();
  await expect(page.getByText("Capitalisation")).toBeVisible();
  await expect(page.getByText("Enregistré")).toBeVisible();
  await expect(page.getByText("Consultée")).toHaveCount(0);
  await page.screenshot({
    path: "tests/e2e/artifacts/atlas-007/01-history-without-bubble.png",
    fullPage: false,
  });
});
