import { expect, test, type APIRequestContext, type Page } from "@playwright/test";

async function login(page: Page) {
  await page.goto("/login");
  await page.getByRole("button", { name: "Pilote A (DEV)" }).click();
  await page.waitForURL("**/portfolio");
}

async function createProject(request: APIRequestContext) {
  const prep = await request.post("/api/preparations");
  expect(prep.ok()).toBeTruthy();
  const prepBody = (await prep.json()) as { preparationId: string; creationRevision: number };
  const name = `Capitalisation titre ${Date.now()}`;
  const patch = await request.patch(`/api/preparations/${prepBody.preparationId}`, {
    data: {
      previewName: name,
      previewSummary: "Preuve navigateur des titres de capitalisation.",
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
      idempotencyKey: `e2e-cap-title-${Date.now()}`,
    },
  });
  expect(created.ok()).toBeTruthy();
  const body = (await created.json()) as { projectId?: string };
  expect(body.projectId).toBeTruthy();
  return body.projectId!;
}

async function sendFixtureTurn(page: Page, turnCommandId: string) {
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
        status: "COMPLETE",
        messages: [
          { id: "msg_pilot", role: "user", content: sent.content ?? "", status: "COMPLETE" },
          { id: "msg_nora", role: "assistant", content: "Réponse fixture.", status: "COMPLETE" },
        ],
        turnProjection: {
          messageId: "msg_nora",
          turnCommandId,
          status: "COMPLETE",
          finalized: true,
          continueChoices: [],
          references: [],
        },
      }),
    });
  });
  const draft = page.getByTestId("thread-draft");
  await expect(draft).toBeVisible({ timeout: 30_000 });
  await draft.evaluate((el) => {
    const field = el as HTMLTextAreaElement;
    field.disabled = false;
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
    setter?.call(field, "Affiche l'activité de capitalisation.");
    field.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await page.getByTestId("thread-send").evaluate((el) => {
    (el as HTMLButtonElement).disabled = false;
  });
  await page.getByTestId("thread-send").click({ force: true });
}

const singleTitleEvents = [
  {
    sequence: 1,
    phase: "nora.effect.knowledge",
    nature: "COMPLETED",
    status: "COMPLETED",
    summary: "La connaissance capitalisée a bien été enregistrée dans le Journal.",
    detail: {
      kind: "KNOWLEDGE_EFFECT",
      ownerRef: "acq_alpha",
      subjectTitle: "Objectif et périmètre d’Atlas",
    },
    createdAt: "2026-12-16T15:00:00.000Z",
  },
];

const multiSubjectEvents = [
  {
    sequence: 1,
    phase: "nora.effect.knowledge",
    nature: "COMPLETED",
    status: "COMPLETED",
    summary: "La connaissance capitalisée a bien été enregistrée dans le Journal.",
    detail: { kind: "KNOWLEDGE_EFFECT", ownerRef: "acq_a", subjectTitle: "Alpha" },
    createdAt: "2026-12-16T15:00:01.000Z",
  },
  {
    sequence: 2,
    phase: "nora.effect.knowledge",
    nature: "COMPLETED",
    status: "COMPLETED",
    summary: "La connaissance capitalisée a bien été enregistrée dans le Journal.",
    detail: { kind: "KNOWLEDGE_EFFECT", ownerRef: "acq_b", subjectTitle: "Beta" },
    createdAt: "2026-12-16T15:00:02.000Z",
  },
];

test.describe("knowledge activity subject titles (DEV E2E)", () => {
  test("shows a single attested subject title in history", async ({ page }) => {
    test.setTimeout(120_000);
    await login(page);
    const projectId = await createProject(page.request);
    const turnCommandId = "tcmd_e2e_cap_single";
    await page.route("**/api/projects/*/turns/*/activity**", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          turnCommandId,
          turnStatus: "COMPLETE",
          complete: true,
          startedAt: "2026-12-16T15:00:00.000Z",
          closedAt: "2026-12-16T15:00:05.000Z",
          events: singleTitleEvents,
        }),
      });
    });
    await page.goto(`/projects/${projectId}?surface=travail`);
    await expect(page.locator('[data-unavailable-kind="loading"]')).toHaveCount(0, { timeout: 60_000 });
    await expect(page.getByTestId("project-unavailable")).toHaveCount(0, { timeout: 15_000 });
    await sendFixtureTurn(page, turnCommandId);
    const history = page.getByTestId("nora-activity-history");
    await expect(history).toBeVisible();
    await history.locator("summary").click();
    await expect(page.getByText("Capitalisation — Objectif et périmètre d’Atlas")).toBeVisible();
    await page.screenshot({
      path: "test-results/knowledge-activity-single-title.png",
      fullPage: true,
    });
  });

  test("keeps a collective label with distinct detail titles", async ({ page }) => {
    test.setTimeout(120_000);
    await login(page);
    const projectId = await createProject(page.request);
    const turnCommandId = "tcmd_e2e_cap_multi";
    await page.route("**/api/projects/*/turns/*/activity**", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          turnCommandId,
          turnStatus: "COMPLETE",
          complete: true,
          startedAt: "2026-12-16T15:00:00.000Z",
          closedAt: "2026-12-16T15:00:05.000Z",
          events: multiSubjectEvents,
        }),
      });
    });
    await page.goto(`/projects/${projectId}?surface=travail`);
    await expect(page.locator('[data-unavailable-kind="loading"]')).toHaveCount(0, { timeout: 60_000 });
    await expect(page.getByTestId("project-unavailable")).toHaveCount(0, { timeout: 15_000 });
    await sendFixtureTurn(page, turnCommandId);
    const history = page.getByTestId("nora-activity-history");
    await expect(history).toBeVisible();
    await history.locator("summary").click();
    await expect(page.getByText("Capitalisation", { exact: true })).toBeVisible();
    await expect(page.getByText("Capitalisation — Alpha")).toBeVisible();
    await expect(page.getByText("Capitalisation — Beta")).toBeVisible();
    await page.screenshot({
      path: "test-results/knowledge-activity-multi-subject.png",
      fullPage: true,
    });
  });
});