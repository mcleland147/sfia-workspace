import { test, expect } from "@playwright/test";
import fs from "node:fs";

const counterPath = "/tmp/sfia-qa-openai-calls.json";

function generations(): number {
  try {
    return Number(JSON.parse(fs.readFileSync(counterPath, "utf8")).generations ?? 0);
  } catch {
    return 0;
  }
}

test("cognitive ACK loss after persistence is recovered without a second generation", async ({
  page,
}) => {
  test.setTimeout(180_000);
  await page.goto("/login");
  const login = page.getByRole("button", { name: "Pilote A (DEV)" });
  if (await login.isVisible().catch(() => false)) {
    await login.click({ noWaitAfter: true });
  }
  await page.waitForURL("**/portfolio", { timeout: 20_000 });
  const opened = await page.request.post("/api/preparations");
  expect(opened.ok()).toBeTruthy();
  const prep = (await opened.json()) as { preparationId: string; creationRevision: number };
  const name = `QA ACK ${Date.now()}`;
  const patched = await page.request.patch(`/api/preparations/${prep.preparationId}`, {
    data: {
      previewName: name,
      previewSummary: "reprise",
      expectedCreationRevision: prep.creationRevision,
    },
  });
  expect(patched.ok()).toBeTruthy();
  const patchedBody = (await patched.json()) as { creationRevision?: number };
  const created = await page.request.post(
    `/api/preparations/${prep.preparationId}/create-project`,
    {
      data: {
        expectedCreationRevision: patchedBody.creationRevision ?? prep.creationRevision,
        projectName: name,
        idempotencyKey: `qa-ack-${Date.now()}`,
      },
    },
  );
  const createdRaw = await created.text();
  expect(created.ok(), createdRaw).toBeTruthy();
  const project = JSON.parse(createdRaw) as { projectId?: string; project?: { id?: string } };
  const projectId = project.projectId ?? project.project?.id;
  expect(projectId).toBeTruthy();
  await page.goto(`/projects/${projectId}?surface=travail`);
  await expect(page.getByTestId("project-load-state")).toHaveAttribute(
    "data-project-load-state",
    "ready",
    { timeout: 20_000 },
  );

  const before = generations();
  let persisted = false;
  await page.route("**/api/preparations/**/messages", async (route) => {
    if (route.request().method() !== "POST") {
      await route.continue();
      return;
    }
    const response = await route.fetch();
    persisted = response.ok();
    await route.abort("failed");
  });

  const sent = `Demande QA reprise transport ${Date.now()}`;
  await page.getByTestId("thread-draft").fill(sent);
  await page.getByTestId("thread-send").click();
  await expect(page.getByTestId("thread-pending-banner")).toBeVisible({ timeout: 60_000 });
  expect(persisted).toBe(true);
  const afterTurn = generations();
  expect(afterTurn).toBeGreaterThan(before);

  const kept = `brouillon conservé ${Date.now()}`;
  await page.getByTestId("thread-draft").fill(kept);
  await page.getByTestId("thread-reconcile-pending").click();
  await expect(page.getByText("Résultat récupéré après perte du transport")).toBeVisible({
    timeout: 20_000,
  });
  await expect(page.getByTestId("thread-draft")).toHaveValue(kept);
  expect(generations()).toBe(afterTurn);
});
