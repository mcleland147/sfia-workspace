import { execFileSync } from "node:child_process";
import path from "node:path";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";

const TITLE = "Investigation de la chaîne d'autorité";
const PROMPT = "Consulte le bilan, le rapport SDK et le Review Handoff déjà enregistrés.";

async function login(page: Page) {
  await page.goto("/login");
  if (!page.url().includes("/portfolio")) {
    const button = page.getByRole("button", { name: "Pilote A (DEV)" });
    if (await button.isVisible().catch(() => false)) await button.click();
  }
  await page.waitForURL("**/portfolio");
}

async function createProject(request: APIRequestContext) {
  const prep = await request.post("/api/preparations");
  expect(prep.ok()).toBeTruthy();
  const prepBody = (await prep.json()) as { preparationId: string; creationRevision: number };
  const name = `Titres metier ${Date.now()}`;
  const patch = await request.patch(`/api/preparations/${prepBody.preparationId}`, {
    data: {
      previewName: name,
      previewSummary: "Qualification des titres métier.",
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
      idempotencyKey: `e2e-titles-${Date.now()}`,
    },
  });
  expect(created.ok()).toBeTruthy();
  const body = (await created.json()) as { projectId?: string };
  expect(body.projectId).toBeTruthy();
  return { projectId: body.projectId!, preparationId: prepBody.preparationId };
}

test("business titles stay visible during the turn, in history, and after reload", async ({ page }) => {
  test.skip(process.env.STUDIO_NORA_SIMULATED_PROVIDER !== "1", "requires the simulated provider lane");
  test.setTimeout(180_000);
  await login(page);
  const { projectId, preparationId } = await createProject(page.request);
  const seeded = execFileSync("npx", ["tsx", "scripts/seed-activity-business-titles.ts", projectId], {
    cwd: path.resolve(__dirname, "../.."),
    encoding: "utf8",
  });
  expect(seeded).toContain(TITLE);

  await page.goto(`/projects/${projectId}?surface=travail`);
  await expect(page.getByText("Chargement du contexte projet")).toHaveCount(0, { timeout: 60_000 });
  const draft = page.getByTestId("thread-draft");
  await expect(draft).toBeVisible({ timeout: 60_000 });
  await draft.fill(PROMPT);
  let clientTurnKey = "";
  page.on("request", (request) => {
    if (request.method() !== "POST" || !request.url().includes("/messages")) return;
    const body = request.postDataJSON() as { clientTurnKey?: string };
    if (body.clientTurnKey) clientTurnKey = body.clientTurnKey;
  });
  await page.getByTestId("thread-send").click();
  const liveTitles: string[] = [];
  const deadline = Date.now() + 20_000;
  while (Date.now() < deadline && !liveTitles.includes(TITLE)) {
    if (clientTurnKey) {
      const identity = await page.request.get(
        `/api/preparations/${preparationId}/turns/by-key/${encodeURIComponent(clientTurnKey)}?view=identity`,
      );
      if (identity.ok()) {
        const body = (await identity.json()) as { status?: string; turnCommandId?: string };
        if (body.status === "RUNNING" && body.turnCommandId) {
          const activity = await page.request.get(
            `/api/projects/${projectId}/turns/${body.turnCommandId}/activity?limit=100`,
          );
          if (activity.ok()) {
            const payload = (await activity.json()) as {
              turnStatus?: string;
              events?: Array<{ detail?: { title?: string } }>;
            };
            if (payload.turnStatus === "RUNNING") {
              for (const event of payload.events ?? []) {
                if (event.detail?.title) liveTitles.push(event.detail.title);
              }
            }
          }
        }
      }
    }
    await page.waitForTimeout(40);
  }
  await expect(page.getByText("Les pièces enregistrées ont été consultées.")).toBeVisible({ timeout: 60_000 });
  expect(liveTitles).toContain(TITLE);

  const history = page.getByTestId("nora-activity-history").last();
  await expect(history).toBeVisible({ timeout: 30_000 });
  await history.locator("summary").click();
  await expect(history.getByText(`Consultation du bilan — ${TITLE}`).first()).toBeVisible();
  await expect(history.getByText(`Consultation du rapport SDK — ${TITLE}`)).toBeVisible();
  await expect(history.getByText(`Consultation du Review Handoff — ${TITLE}`)).toBeVisible();
  await history.getByTestId(/nora-activity-step-read_realization_bilan:bilan:[^:]+:synthesis/).click();
  await expect(history.getByText(`${TITLE} — synthèse`)).toBeVisible();
  await history.getByText(`Consultation du Review Handoff — ${TITLE}`).scrollIntoViewIfNeeded();
  await page.screenshot({ path: "tests/e2e/artifacts/activity-business-titles/01-history.png", fullPage: true });

  await page.reload();
  await expect(page.getByText("Chargement du contexte projet")).toHaveCount(0, { timeout: 60_000 });
  const reloaded = page.getByTestId("nora-activity-history").last();
  await expect(reloaded).toBeVisible({ timeout: 30_000 });
  await reloaded.locator("summary").click();
  await expect(reloaded.getByText(`Consultation du bilan — ${TITLE}`).first()).toBeVisible();
  await expect(reloaded.getByText(`Consultation du rapport SDK — ${TITLE}`)).toBeVisible();
  await expect(reloaded.getByText(`Consultation du Review Handoff — ${TITLE}`)).toBeVisible();
  await reloaded.getByText(`Consultation du Review Handoff — ${TITLE}`).scrollIntoViewIfNeeded();
  await expect(reloaded.locator("summary")).toBeVisible();
  await page.screenshot({ path: "tests/e2e/artifacts/activity-business-titles/02-reload.png", fullPage: true });
});
