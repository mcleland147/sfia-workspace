import { expect, test } from "@playwright/test";
import { eq } from "drizzle-orm";
import { db } from "../../src/db/client";
import { importedSourceMessageLinks, importedSources, preparations } from "../../src/db/schema";
import { createProjectCommand } from "../../src/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "../../src/domains/preparation/service";
import { newId } from "../../src/lib/ids";
import { createSyntheticCiSession } from "./synthetic-session";

test("F10 transports the selected source fingerprint through the real composer and API", async ({
  page,
}) => {
  test.setTimeout(120_000);
  const session = await createSyntheticCiSession();
  const preparation = await openOrCreatePreparation(session.pilotId);
  const marker = `Projet ref ${newId("mark").slice(-8)}`;
  await updatePreview(session.pilotId, preparation.id, marker, "Référence synthétique");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
  const created = await createProjectCommand({
    pilotId: session.pilotId,
    preparationId: preparation.id,
    expectedCreationRevision: refreshed?.creationRevision ?? 0,
    projectName: marker,
    previewSummary: "Référence synthétique",
    idempotencyKey: newId("idem"),
  });
  expect(created.status).toBe("CREATED");
  if (created.status !== "CREATED") return;

  await page.context().addCookies([
    {
      name: session.cookieName,
      value: session.cookieValue,
      url: "http://127.0.0.1:3310",
      httpOnly: true,
      sameSite: "Lax",
    },
  ]);

  const upload = await page.request.post(
    `/api/preparations/${preparation.id}/imported-sources/uploads`,
    {
      multipart: {
        file: {
          name: "note-synthetique.txt",
          mimeType: "text/plain",
          buffer: Buffer.from("Note synthetique de reference.", "utf8"),
        },
      },
    },
  );
  expect(upload.ok()).toBe(true);
  const staged = (await upload.json()) as { uploadId?: string };
  expect(staged.uploadId).toBeTruthy();

  await page.request.post(`/api/preparations/${preparation.id}/messages`, {
    data: {
      content: "",
      clientTurnKey: newId("turn"),
      importedUploadIds: [staged.uploadId],
    },
  });

  let source: { id: string; contentSha256: string } | undefined;
  for (let i = 0; i < 20; i += 1) {
    const rows = await db
      .select()
      .from(importedSources)
      .where(eq(importedSources.preparationId, preparation.id));
    if (rows[0]?.contentSha256) {
      source = { id: rows[0].id, contentSha256: rows[0].contentSha256 };
      break;
    }
    await page.waitForTimeout(250);
  }
  expect(source?.contentSha256).toMatch(/^[a-f0-9]{64}$/);

  await page.goto(`/projects/${created.projectId}`);
  await expect(page.getByTestId("nora-composer")).toBeVisible({ timeout: 20_000 });
  await page.getByTestId("nav-documents").click();
  await page.getByTestId("library-tab-imported").click();
  await page.getByTestId(`imported-source-card-${source!.id}`).click();
  await page.getByTestId("imported-source-exchange-nora").click();
  await expect(page.getByTestId("composer-referenced-sources")).toContainText("note-synthetique.txt");
  await expect(page.getByTestId("thread-send")).toBeEnabled();

  const postPromise = page.waitForRequest(
    (request) =>
      request.method() === "POST" &&
      request.url().includes(`/api/preparations/${preparation.id}/messages`),
  );
  await page.getByTestId("thread-send").click();
  const posted = await postPromise;
  const payload = posted.postDataJSON() as {
    content?: string;
    referencedImportedSources?: Array<{
      sourceId?: string;
      expectedSha256?: string;
      contentSha256?: string;
    }>;
    importedUploadIds?: string[];
  };
  expect(payload.content ?? "").toBe("");
  expect(payload.importedUploadIds ?? []).toEqual([]);
  expect(payload.referencedImportedSources).toEqual([
    { sourceId: source!.id, expectedSha256: source!.contentSha256 },
  ]);

  const missing = await page.request.post(`/api/preparations/${preparation.id}/messages`, {
    data: {
      content: "Lis",
      clientTurnKey: newId("turn"),
      referencedImportedSources: [{ sourceId: source!.id }],
    },
  });
  expect(missing.status()).toBe(400);

  const wrong = await page.request.post(`/api/preparations/${preparation.id}/messages`, {
    data: {
      content: "Lis",
      clientTurnKey: newId("turn"),
      referencedImportedSources: [{ sourceId: source!.id, expectedSha256: "e".repeat(64) }],
    },
  });
  expect(wrong.status()).toBe(409);

  const remaining = await db
    .select()
    .from(importedSources)
    .where(eq(importedSources.preparationId, preparation.id));
  expect(remaining).toHaveLength(1);
  expect(remaining[0]?.id).toBe(source!.id);
});

test("F10 keeps the Travail draft and reference when admission is rejected", async ({ page }) => {
  test.setTimeout(120_000);
  const session = await createSyntheticCiSession();
  const preparation = await openOrCreatePreparation(session.pilotId);
  const marker = `Projet ack ${newId("mark").slice(-8)}`;
  await updatePreview(session.pilotId, preparation.id, marker, "Admission synthétique");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
  const created = await createProjectCommand({
    pilotId: session.pilotId,
    preparationId: preparation.id,
    expectedCreationRevision: refreshed?.creationRevision ?? 0,
    projectName: marker,
    previewSummary: "Admission synthétique",
    idempotencyKey: newId("idem"),
  });
  expect(created.status).toBe("CREATED");
  if (created.status !== "CREATED") return;

  await page.context().addCookies([
    {
      name: session.cookieName,
      value: session.cookieValue,
      url: "http://127.0.0.1:3310",
      httpOnly: true,
      sameSite: "Lax",
    },
  ]);

  const upload = await page.request.post(
    `/api/preparations/${preparation.id}/imported-sources/uploads`,
    {
      multipart: {
        file: {
          name: "note-ack.txt",
          mimeType: "text/plain",
          buffer: Buffer.from("Note synthetique admission.", "utf8"),
        },
      },
    },
  );
  const staged = (await upload.json()) as { uploadId?: string };
  await page.request.post(`/api/preparations/${preparation.id}/messages`, {
    data: { content: "", clientTurnKey: newId("turn"), importedUploadIds: [staged.uploadId] },
  });
  let sourceId = "";
  for (let i = 0; i < 20; i += 1) {
    const rows = await db
      .select()
      .from(importedSources)
      .where(eq(importedSources.preparationId, preparation.id));
    if (rows[0]?.id) {
      sourceId = rows[0].id;
      break;
    }
    await page.waitForTimeout(250);
  }
  expect(sourceId).toBeTruthy();

  await page.goto(`/projects/${created.projectId}`);
  await expect(page.getByTestId("nora-composer")).toBeVisible({ timeout: 20_000 });
  await page.getByTestId("nav-documents").click();
  await page.getByTestId("library-tab-imported").click();
  await page.getByTestId(`imported-source-card-${sourceId}`).click();
  await page.getByTestId("imported-source-exchange-nora").click();
  await expect(page.getByTestId("composer-referenced-sources")).toContainText("note-ack.txt");
  await page.getByTestId("thread-draft").fill("Brouillon à conserver");

  await page.route(`**/api/preparations/${preparation.id}/messages`, async (route) => {
    if (route.request().method() === "POST") {
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ error: "ADMISSION_FAILED", errorCategory: "DEPENDENCY_UNAVAILABLE" }),
      });
      return;
    }
    await route.continue();
  });
  await page.getByTestId("thread-send").click();
  await expect(page.getByTestId("composer-referenced-sources")).toContainText("note-ack.txt");
  await expect(page.getByTestId("thread-draft")).toHaveValue("Brouillon à conserver");
});

test("E-ANO-014.b keeps a piece added during a pending Travail turn", async ({ page }) => {
  test.setTimeout(120_000);
  const session = await createSyntheticCiSession();
  const preparation = await openOrCreatePreparation(session.pilotId);
  const marker = `Projet rec ${newId("mark").slice(-8)}`;
  await updatePreview(session.pilotId, preparation.id, marker, "Reprise synthétique");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
  const created = await createProjectCommand({
    pilotId: session.pilotId,
    preparationId: preparation.id,
    expectedCreationRevision: refreshed?.creationRevision ?? 0,
    projectName: marker,
    previewSummary: "Reprise synthétique",
    idempotencyKey: newId("idem"),
  });
  expect(created.status).toBe("CREATED");
  if (created.status !== "CREATED") return;
  await page.context().addCookies([
    {
      name: session.cookieName,
      value: session.cookieValue,
      url: "http://127.0.0.1:3310",
      httpOnly: true,
      sameSite: "Lax",
    },
  ]);
  await page.goto(`/projects/${created.projectId}`);
  await expect(page.getByTestId("nora-composer")).toBeVisible({ timeout: 20_000 });
  await page.getByTestId("composer-file-input").setInputFiles({
    name: "piece-a.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("Piece A synthetique.", "utf8"),
  });
  await expect(page.getByTestId("composer-imported-uploads")).toContainText("piece-a.txt");
  await page.getByTestId("thread-draft").fill("Tour A");
  let release: (() => void) | undefined;
  const held = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route(`**/api/preparations/${preparation.id}/messages`, async (route) => {
    if (route.request().method() === "POST") {
      await held;
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ error: "ADMISSION_FAILED", errorCategory: "DEPENDENCY_UNAVAILABLE" }),
      });
      return;
    }
    await route.continue();
  });
  await page.getByTestId("thread-send").click();
  release?.();
  await expect(page.getByTestId("composer-imported-uploads")).toContainText("piece-a.txt");
  await expect(page.getByTestId("thread-send")).toBeEnabled({ timeout: 10_000 });
  await page.getByTestId("composer-file-input").setInputFiles({
    name: "piece-b.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("Piece B synthetique.", "utf8"),
  });
  await expect(page.getByTestId("composer-imported-uploads")).toContainText("piece-b.txt", { timeout: 15_000 });
  await page.getByTestId("thread-draft").fill("Brouillon concurrent");
  await expect
    .poll(async () =>
      page.evaluate(
        (id) => sessionStorage.getItem(`sfia.composer.imported-upload-items:v1:${id}`) ?? "",
        preparation.id,
      ),
    )
    .toContain("piece-b.txt");
  await page.reload();
  await expect(page.getByTestId("composer-imported-uploads")).toContainText("piece-a.txt", { timeout: 20_000 });
  await expect(page.getByTestId("composer-imported-uploads")).toContainText("piece-b.txt");
  await expect(page.getByTestId("thread-draft")).toHaveValue("Brouillon concurrent");
});

test("F10 sends a SAS reference alone and confirms admission", async ({ page }) => {
  test.setTimeout(120_000);
  const session = await createSyntheticCiSession();
  const preparation = await openOrCreatePreparation(session.pilotId);
  await page.context().addCookies([
    {
      name: session.cookieName,
      value: session.cookieValue,
      url: "http://127.0.0.1:3310",
      httpOnly: true,
      sameSite: "Lax",
    },
  ]);
  const upload = await page.request.post(
    `/api/preparations/${preparation.id}/imported-sources/uploads`,
    {
      multipart: {
        file: {
          name: "note-sas.txt",
          mimeType: "text/plain",
          buffer: Buffer.from("Note synthetique SAS.", "utf8"),
        },
      },
    },
  );
  const staged = (await upload.json()) as { uploadId?: string };
  await page.request.post(`/api/preparations/${preparation.id}/messages`, {
    data: { content: "", clientTurnKey: newId("turn"), importedUploadIds: [staged.uploadId] },
  });
  let source: { id: string; contentSha256: string } | undefined;
  for (let i = 0; i < 20; i += 1) {
    const rows = await db
      .select()
      .from(importedSources)
      .where(eq(importedSources.preparationId, preparation.id));
    if (rows[0]?.contentSha256) {
      source = { id: rows[0].id, contentSha256: rows[0].contentSha256 };
      break;
    }
    await page.waitForTimeout(250);
  }
  expect(source?.id).toBeTruthy();

  await page.goto(`/preparations/${preparation.id}`);
  const composer = page.getByRole("main").getByTestId("prep-composer");
  await expect(composer).toBeVisible({ timeout: 20_000 });
  await page.evaluate(
    ({ scope, sourceId, sha }) => {
      sessionStorage.setItem(
        `sfia.composer.imported-refs:v1:${scope}`,
        JSON.stringify([{ sourceId, filename: "note-sas.txt", contentSha256: sha }]),
      );
      window.dispatchEvent(new Event("sfia-reference-imported-source"));
    },
    { scope: preparation.id, sourceId: source!.id, sha: source!.contentSha256 },
  );
  await expect(composer.getByTestId("composer-referenced-sources")).toContainText("note-sas.txt");
  await expect(composer.getByTestId("prep-send")).toBeEnabled();
  const postPromise = page.waitForResponse(
    (response) =>
      response.request().method() === "POST" &&
      response.url().includes(`/api/preparations/${preparation.id}/messages`),
  );
  await composer.getByTestId("prep-send").click();
  const posted = await postPromise;
  expect(posted.ok()).toBe(true);
  const body = (await posted.json()) as {
    admission?: { status?: string; userMessageId?: string | null };
    userMessageId?: string | null;
  };
  expect(body.admission?.status ?? (body.userMessageId ? "ADMITTED" : "")).toBe("ADMITTED");
  expect(
    (body as { admission?: { turnCommandId?: string | null }; operationId?: string | null }).admission
      ?.turnCommandId,
  ).toBeTruthy();
  expect(
    (body as { admission?: { turnCommandId?: string | null }; operationId?: string | null }).admission
      ?.turnCommandId,
  ).not.toBe((body as { operationId?: string | null }).operationId);
  await expect(composer.getByTestId("composer-referenced-sources")).toHaveCount(0);
});

async function seedTravailReference(page: import("@playwright/test").Page, filename: string) {
  const session = await createSyntheticCiSession();
  const preparation = await openOrCreatePreparation(session.pilotId);
  const marker = `Projet rec ${newId("mark").slice(-8)}`;
  await updatePreview(session.pilotId, preparation.id, marker, "Reprise synthétique");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
  const created = await createProjectCommand({
    pilotId: session.pilotId,
    preparationId: preparation.id,
    expectedCreationRevision: refreshed?.creationRevision ?? 0,
    projectName: marker,
    previewSummary: "Reprise synthétique",
    idempotencyKey: newId("idem"),
  });
  expect(created.status).toBe("CREATED");
  if (created.status !== "CREATED") throw new Error("project not created");
  await page.context().addCookies([
    {
      name: session.cookieName,
      value: session.cookieValue,
      url: "http://127.0.0.1:3310",
      httpOnly: true,
      sameSite: "Lax",
    },
  ]);
  const upload = await page.request.post(
    `/api/preparations/${preparation.id}/imported-sources/uploads`,
    {
      multipart: {
        file: {
          name: filename,
          mimeType: "text/plain",
          buffer: Buffer.from("Note synthetique de reprise.", "utf8"),
        },
      },
    },
  );
  const staged = (await upload.json()) as { uploadId?: string };
  await page.request.post(`/api/preparations/${preparation.id}/messages`, {
    data: { content: "", clientTurnKey: newId("turn"), importedUploadIds: [staged.uploadId] },
  });
  let source: { id: string; contentSha256: string } | undefined;
  for (let i = 0; i < 20; i += 1) {
    const rows = await db
      .select()
      .from(importedSources)
      .where(eq(importedSources.preparationId, preparation.id));
    if (rows[0]?.contentSha256) {
      source = { id: rows[0].id, contentSha256: rows[0].contentSha256 };
      break;
    }
    await page.waitForTimeout(250);
  }
  expect(source?.id).toBeTruthy();
  await page.goto(`/projects/${created.projectId}`);
  await expect(page.getByTestId("nora-composer")).toBeVisible({ timeout: 20_000 });
  await page.getByTestId("nav-documents").click();
  await page.getByTestId("library-tab-imported").click();
  await page.getByTestId(`imported-source-card-${source!.id}`).click();
  await page.getByTestId("imported-source-exchange-nora").click();
  await expect(page.getByTestId("composer-referenced-sources")).toContainText(filename);
  return { preparation, source: source!, projectId: created.projectId };
}

test("F10 replays the real Travail recovery path with the original documentary payload", async ({
  page,
}) => {
  test.setTimeout(120_000);
  const seeded = await seedTravailReference(page, "note-reprise.txt");
  await page.getByTestId("thread-draft").fill("Relis cette note");
  await page.route(`**/api/preparations/${seeded.preparation.id}/messages`, async (route) => {
    if (route.request().method() === "POST") {
      await route.abort("failed");
      return;
    }
    await route.continue();
  });
  await page.getByTestId("thread-send").click();
  await expect(page.getByTestId("thread-reconcile-pending")).toBeVisible({ timeout: 20_000 });
  await page.unroute(`**/api/preparations/${seeded.preparation.id}/messages`);
  const replayPromise = page.waitForRequest(
    (request) =>
      request.method() === "POST" &&
      request.url().includes(`/api/preparations/${seeded.preparation.id}/messages`),
  );
  await page.getByTestId("thread-reconcile-pending").click();
  const replay = await replayPromise;
  const payload = replay.postDataJSON() as {
    content?: string;
    clientTurnKey?: string;
    referencedImportedSources?: Array<{ sourceId?: string; expectedSha256?: string }>;
  };
  expect(payload.content).toBe("Relis cette note");
  expect(payload.clientTurnKey).toBeTruthy();
  expect(payload.referencedImportedSources).toEqual([
    { sourceId: seeded.source.id, expectedSha256: seeded.source.contentSha256 },
  ]);
  await expect
    .poll(async () => {
      const links = await db
        .select()
        .from(importedSourceMessageLinks)
        .where(eq(importedSourceMessageLinks.sourceId, seeded.source.id));
      return links.length;
    })
    .toBeGreaterThan(1);
});

test("F10 restores the Travail documentary turn after reload and replays the same key", async ({
  page,
}) => {
  test.setTimeout(120_000);
  const seeded = await seedTravailReference(page, "note-travail-reload.txt");
  await page.getByTestId("thread-draft").fill("Relis après rechargement Travail");
  await page.route(`**/api/preparations/${seeded.preparation.id}/messages`, async (route) => {
    if (route.request().method() === "POST") {
      await route.abort("failed");
      return;
    }
    await route.continue();
  });
  const firstPromise = page.waitForRequest(
    (request) =>
      request.method() === "POST" &&
      request.url().includes(`/api/preparations/${seeded.preparation.id}/messages`),
  );
  await page.getByTestId("thread-send").click();
  const first = await firstPromise;
  const firstPayload = first.postDataJSON() as { clientTurnKey?: string };
  await expect(page.getByTestId("thread-reconcile-pending")).toBeVisible({ timeout: 20_000 });
  await page.unroute(`**/api/preparations/${seeded.preparation.id}/messages`);
  await page.reload();
  await expect(page.getByTestId("thread-reconcile-pending")).toBeVisible({ timeout: 20_000 });
  await expect(page.getByTestId("thread-draft")).toHaveValue("Relis après rechargement Travail");
  await expect(page.getByTestId("composer-referenced-sources")).toContainText("note-travail-reload.txt");
  const replayPromise = page.waitForRequest(
    (request) =>
      request.method() === "POST" &&
      request.url().includes(`/api/preparations/${seeded.preparation.id}/messages`),
  );
  await page.getByTestId("thread-reconcile-pending").click();
  const replay = await replayPromise;
  const payload = replay.postDataJSON() as {
    content?: string;
    clientTurnKey?: string;
    referencedImportedSources?: Array<{ sourceId?: string; expectedSha256?: string }>;
  };
  expect(payload.clientTurnKey).toBe(firstPayload.clientTurnKey);
  expect(payload.content).toBe("Relis après rechargement Travail");
  expect(payload.referencedImportedSources).toEqual([
    { sourceId: seeded.source.id, expectedSha256: seeded.source.contentSha256 },
  ]);
  await expect
    .poll(async () => {
      const links = await db
        .select()
        .from(importedSourceMessageLinks)
        .where(eq(importedSourceMessageLinks.sourceId, seeded.source.id));
      return links.length;
    })
    .toBeGreaterThan(1);
});

test("F10 reconciles a lost ACK after admission without dropping the source link", async ({ page }) => {
  test.setTimeout(120_000);
  const seeded = await seedTravailReference(page, "note-ack-perdu.txt");
  await page.getByTestId("thread-draft").fill("Relis après acquittement perdu");
  await page.route(`**/api/preparations/${seeded.preparation.id}/messages`, async (route) => {
    if (route.request().method() === "POST") {
      await route.fetch();
      await route.abort("failed");
      return;
    }
    await route.continue();
  });
  await page.getByTestId("thread-send").click();
  await expect(page.getByTestId("thread-reconcile-pending")).toBeVisible({ timeout: 20_000 });
  await page.unroute(`**/api/preparations/${seeded.preparation.id}/messages`);
  await page.getByTestId("thread-reconcile-pending").click();
  await expect
    .poll(async () => {
      const links = await db
        .select()
        .from(importedSourceMessageLinks)
        .where(eq(importedSourceMessageLinks.sourceId, seeded.source.id));
      return links.length;
    })
    .toBeGreaterThan(1);
  const remaining = await db
    .select()
    .from(importedSources)
    .where(eq(importedSources.preparationId, seeded.preparation.id));
  expect(remaining).toHaveLength(1);
});

test("F10 retries a preparation send with the original documentary payload", async ({ page }) => {
  test.setTimeout(120_000);
  const session = await createSyntheticCiSession();
  const preparation = await openOrCreatePreparation(session.pilotId);
  await page.context().addCookies([
    {
      name: session.cookieName,
      value: session.cookieValue,
      url: "http://127.0.0.1:3310",
      httpOnly: true,
      sameSite: "Lax",
    },
  ]);
  const upload = await page.request.post(
    `/api/preparations/${preparation.id}/imported-sources/uploads`,
    {
      multipart: {
        file: {
          name: "note-sas-reprise.txt",
          mimeType: "text/plain",
          buffer: Buffer.from("Note synthetique SAS reprise.", "utf8"),
        },
      },
    },
  );
  const staged = (await upload.json()) as { uploadId?: string };
  await page.request.post(`/api/preparations/${preparation.id}/messages`, {
    data: { content: "", clientTurnKey: newId("turn"), importedUploadIds: [staged.uploadId] },
  });
  let source: { id: string; contentSha256: string } | undefined;
  for (let i = 0; i < 20; i += 1) {
    const rows = await db
      .select()
      .from(importedSources)
      .where(eq(importedSources.preparationId, preparation.id));
    if (rows[0]?.contentSha256) {
      source = { id: rows[0].id, contentSha256: rows[0].contentSha256 };
      break;
    }
    await page.waitForTimeout(250);
  }
  expect(source?.id).toBeTruthy();
  await page.goto(`/preparations/${preparation.id}`);
  const composer = page.getByRole("main").getByTestId("prep-composer");
  await expect(composer).toBeVisible({ timeout: 20_000 });
  await page.evaluate(
    ({ scope, sourceId, sha }) => {
      sessionStorage.setItem(
        `sfia.composer.imported-refs:v1:${scope}`,
        JSON.stringify([{ sourceId, filename: "note-sas-reprise.txt", contentSha256: sha }]),
      );
      window.dispatchEvent(new Event("sfia-reference-imported-source"));
    },
    { scope: preparation.id, sourceId: source!.id, sha: source!.contentSha256 },
  );
  await expect(composer.getByTestId("composer-referenced-sources")).toContainText("note-sas-reprise.txt");
  await composer.getByTestId("prep-draft").fill("Relis la note du sas");
  await page.route(`**/api/preparations/${preparation.id}/messages`, async (route) => {
    if (route.request().method() === "POST") {
      await route.abort("failed");
      return;
    }
    await route.continue();
  });
  await composer.getByTestId("prep-send").click();
  await expect(composer.getByTestId("composer-referenced-sources")).toContainText("note-sas-reprise.txt");
  await page.unroute(`**/api/preparations/${preparation.id}/messages`);
  const retryPromise = page.waitForRequest(
    (request) =>
      request.method() === "POST" &&
      request.url().includes(`/api/preparations/${preparation.id}/messages`),
  );
  await composer.getByTestId("prep-send").click();
  const retry = await retryPromise;
  const payload = retry.postDataJSON() as {
    referencedImportedSources?: Array<{ sourceId?: string; expectedSha256?: string }>;
  };
  expect(payload.referencedImportedSources).toEqual([
    { sourceId: source!.id, expectedSha256: source!.contentSha256 },
  ]);
});

test("F10 restores the SAS documentary turn after reload and replays the same key", async ({ page }) => {
  test.setTimeout(120_000);
  const session = await createSyntheticCiSession();
  const preparation = await openOrCreatePreparation(session.pilotId);
  await page.context().addCookies([
    {
      name: session.cookieName,
      value: session.cookieValue,
      url: "http://127.0.0.1:3310",
      httpOnly: true,
      sameSite: "Lax",
    },
  ]);
  const upload = await page.request.post(
    `/api/preparations/${preparation.id}/imported-sources/uploads`,
    {
      multipart: {
        file: {
          name: "note-sas-reload.txt",
          mimeType: "text/plain",
          buffer: Buffer.from("Note synthetique SAS reload.", "utf8"),
        },
      },
    },
  );
  const staged = (await upload.json()) as { uploadId?: string };
  await page.request.post(`/api/preparations/${preparation.id}/messages`, {
    data: { content: "", clientTurnKey: newId("turn"), importedUploadIds: [staged.uploadId] },
  });
  let source: { id: string; contentSha256: string } | undefined;
  for (let i = 0; i < 20; i += 1) {
    const rows = await db
      .select()
      .from(importedSources)
      .where(eq(importedSources.preparationId, preparation.id));
    if (rows[0]?.contentSha256) {
      source = { id: rows[0].id, contentSha256: rows[0].contentSha256 };
      break;
    }
    await page.waitForTimeout(250);
  }
  expect(source?.id).toBeTruthy();
  await page.goto(`/preparations/${preparation.id}`);
  const composer = page.getByRole("main").getByTestId("prep-composer");
  await expect(composer).toBeVisible({ timeout: 20_000 });
  await page.evaluate(
    ({ scope, sourceId, sha }) => {
      sessionStorage.setItem(
        `sfia.composer.imported-refs:v1:${scope}`,
        JSON.stringify([{ sourceId, filename: "note-sas-reload.txt", contentSha256: sha }]),
      );
      window.dispatchEvent(new Event("sfia-reference-imported-source"));
    },
    { scope: preparation.id, sourceId: source!.id, sha: source!.contentSha256 },
  );
  await composer.getByTestId("prep-draft").click();
  await composer.getByTestId("prep-draft").pressSequentially("Relis après rechargement");
  await expect(composer.getByTestId("prep-draft")).toHaveValue("Relis après rechargement");
  await page.route(`**/api/preparations/${preparation.id}/messages`, async (route) => {
    if (route.request().method() === "POST") {
      await route.abort("failed");
      return;
    }
    await route.continue();
  });
  const firstPromise = page.waitForRequest(
    (request) =>
      request.method() === "POST" &&
      request.url().includes(`/api/preparations/${preparation.id}/messages`),
  );
  await composer.getByTestId("prep-send").click();
  const first = await firstPromise;
  const firstPayload = first.postDataJSON() as { clientTurnKey?: string };
  await expect
    .poll(async () =>
      page.evaluate(
        (id) => sessionStorage.getItem(`sfia.prep.pending:${id}`),
        preparation.id,
      ),
    )
    .toBeTruthy();
  await page.unroute(`**/api/preparations/${preparation.id}/messages`);
  await page.reload();
  const restored = page.getByRole("main").getByTestId("prep-composer");
  await expect(restored.getByTestId("prep-draft")).toHaveValue("Relis après rechargement", {
    timeout: 15_000,
  });
  await expect(restored.getByTestId("composer-referenced-sources")).toContainText("note-sas-reload.txt");
  const retryPromise = page.waitForRequest(
    (request) =>
      request.method() === "POST" &&
      request.url().includes(`/api/preparations/${preparation.id}/messages`),
  );
  await restored.getByTestId("prep-send").click();
  const retry = await retryPromise;
  const payload = retry.postDataJSON() as {
    clientTurnKey?: string;
    content?: string;
    referencedImportedSources?: Array<{ sourceId?: string; expectedSha256?: string }>;
  };
  expect(payload.clientTurnKey).toBe(firstPayload.clientTurnKey);
  expect(payload.content).toBe("Relis après rechargement");
  expect(payload.referencedImportedSources).toEqual([
    { sourceId: source!.id, expectedSha256: source!.contentSha256 },
  ]);
  await expect
    .poll(async () => {
      const links = await db
        .select()
        .from(importedSourceMessageLinks)
        .where(eq(importedSourceMessageLinks.sourceId, source!.id));
      return links.length;
    })
    .toBeGreaterThan(1);
});

test("E1 UX opens, switches, closes imported sources and cancels deletion", async ({ page }) => {
  test.setTimeout(120_000);
  const session = await createSyntheticCiSession();
  const preparation = await openOrCreatePreparation(session.pilotId);
  const marker = `Projet ux ${newId("mark").slice(-8)}`;
  await updatePreview(session.pilotId, preparation.id, marker, "UX synthétique");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
  const created = await createProjectCommand({
    pilotId: session.pilotId,
    preparationId: preparation.id,
    expectedCreationRevision: refreshed?.creationRevision ?? 0,
    projectName: marker,
    previewSummary: "UX synthétique",
    idempotencyKey: newId("idem"),
  });
  expect(created.status).toBe("CREATED");
  if (created.status !== "CREATED") return;
  await page.context().addCookies([
    {
      name: session.cookieName,
      value: session.cookieValue,
      url: "http://127.0.0.1:3310",
      httpOnly: true,
      sameSite: "Lax",
    },
  ]);
  for (const name of ["ux-a.txt", "ux-b.md"]) {
    const upload = await page.request.post(
      `/api/preparations/${preparation.id}/imported-sources/uploads`,
      {
        multipart: {
          file: {
            name,
            mimeType: "text/plain",
            buffer: Buffer.from(name.endsWith(".md") ? "# Titre UX\n\nParagraphe." : "Texte UX.", "utf8"),
          },
        },
      },
    );
    const staged = (await upload.json()) as { uploadId?: string };
    await page.request.post(`/api/preparations/${preparation.id}/messages`, {
      data: { content: "", clientTurnKey: newId("turn"), importedUploadIds: [staged.uploadId] },
    });
  }
  await expect
    .poll(async () => {
      const rows = await db
        .select()
        .from(importedSources)
        .where(eq(importedSources.preparationId, preparation.id));
      return rows.length;
    })
    .toBe(2);
  const rows = await db
    .select()
    .from(importedSources)
    .where(eq(importedSources.preparationId, preparation.id));
  await page.goto(`/projects/${created.projectId}`);
  await page.getByTestId("nav-documents").click();
  await page.getByTestId("library-tab-imported").click();
  await expect(page.getByTestId("imported-sources-library")).toHaveAttribute("data-open", "0");
  await page.getByTestId(`imported-source-card-${rows[0]!.id}`).click();
  await expect(page.getByTestId("imported-source-detail")).toBeVisible();
  await expect(page.getByTestId("imported-source-detail")).toContainText(rows[0]!.originalFilename);
  await page.getByTestId(`imported-source-card-${rows[1]!.id}`).click();
  await expect(page.getByTestId("imported-source-detail")).toContainText(rows[1]!.originalFilename);
  await page.getByTestId("imported-source-close").click();
  await expect(page.getByTestId("imported-sources-library")).toHaveAttribute("data-open", "0");
  await page.getByTestId(`imported-source-menu-${rows[0]!.id}`).click();
  await page.getByTestId("imported-source-delete").click();
  await expect(page.getByTestId("imported-source-delete-confirm")).toBeVisible();
  await page.getByRole("button", { name: "Annuler" }).click();
  await expect(page.getByTestId(`imported-source-card-${rows[0]!.id}`)).toBeVisible();
});

const PNG_1X1 = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64",
);
const PDF_MIN = Buffer.from(
  `%PDF-1.4
1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj
2 0 obj<</Type/Pages/Count 1/Kids[3 0 R]>>endobj
3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 300 144]/Contents 4 0 R>>endobj
4 0 obj<</Length 44>>stream
BT /F1 12 Tf 20 100 Td (Guide synthetique) Tj ET
endstream
endobj
trailer<</Size 5/Root 1 0 R>>
startxref
0
%%EOF
`,
  "utf8",
);
const DOCX_MIN = Buffer.from(
  "UEsDBBQAAAAAAF1hnF0S/wjaoQEAAKEBAAATAAAAW0NvbnRlbnRfVHlwZXNdLnhtbDw/eG1sIHZlcnNpb249IjEuMCIgZW5jb2Rpbmc9IlVURi04Ij8+CjxUeXBlcyB4bWxucz0iaHR0cDovL3NjaGVtYXMub3BlbnhtbGZvcm1hdHMub3JnL3BhY2thZ2UvMjAwNi9jb250ZW50LXR5cGVzIj4KPERlZmF1bHQgRXh0ZW5zaW9uPSJyZWxzIiBDb250ZW50VHlwZT0iYXBwbGljYXRpb24vdm5kLm9wZW54bWxmb3JtYXRzLXBhY2thZ2UucmVsYXRpb25zaGlwcyt4bWwiLz4KPERlZmF1bHQgRXh0ZW5zaW9uPSJ4bWwiIENvbnRlbnRUeXBlPSJhcHBsaWNhdGlvbi94bWwiLz4KPE92ZXJyaWRlIFBhcnROYW1lPSIvd29yZC9kb2N1bWVudC54bWwiIENvbnRlbnRUeXBlPSJhcHBsaWNhdGlvbi92bmQub3BlbnhtbGZvcm1hdHMtb2ZmaWNlZG9jdW1lbnQud29yZHByb2Nlc3NpbmdtbC5kb2N1bWVudC5tYWluK3htbCIvPgo8L1R5cGVzPlBLAwQUAAAAAABdYZxdqwqpbdEAAADRAAAAEQAAAHdvcmQvZG9jdW1lbnQueG1sPD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHc6ZG9jdW1lbnQgeG1sbnM6dz0iaHR0cDovL3NjaGVtYXMub3BlbnhtbGZvcm1hdHMub3JnL3dvcmRwcm9jZXNzaW5nbWwvMjAwNi9tYWluIj48dzpib2R5Pjx3OnA+PHc6cj48dzp0PkNvbXB0ZSByZW5kdSBzeW50aGV0aXF1ZTwvdzp0PjwvdzpyPjwvdzpib2R5Pjwvdzpkb2N1bWVudD5QSwMEFAAAAAAAXWGcXYVtYKYbAQAAGwEAAAsAAABfcmVscy8ucmVsczw/eG1sIHZlcnNpb249IjEuMCIgZW5jb2Rpbmc9IlVURi04Ij8+CjxSZWxhdGlvbnNoaXBzIHhtbG5zPSJodHRwOi8vc2NoZW1hcy5vcGVueG1sZm9ybWF0cy5vcmcvcGFja2FnZS8yMDA2L3JlbGF0aW9uc2hpcHMiPgo8UmVsYXRpb25zaGlwIElkPSJySWQxIiBUeXBlPSJodHRwOi8vc2NoZW1hcy5vcGVueG1sZm9ybWF0cy5vcmcvb2ZmaWNlRG9jdW1lbnQvMjAwNi9yZWxhdGlvbnNoaXBzL29mZmljZURvY3VtZW50IiBUYXJnZXQ9IndvcmQvZG9jdW1lbnQueG1sIi8+CjwvUmVsYXRpb25zaGlwcz5QSwECFAMUAAAAAABdYZxdEv8I2qEBAAChAQAAEwAAAAAAAAAAAAAAgAEAAAAAW0NvbnRlbnRfVHlwZXNdLnhtbFBLAQIUAxQAAAAAAF1hnF2rCqlt0QAAANEAAAARAAAAAAAAAAAAAACAAdIBAAB3b3JkL2RvY3VtZW50LnhtbFBLAQIUAxQAAAAAAF1hnF2FbWCmGwEAABsBAAALAAAAAAAAAAAAAACAAdICAABfcmVscy8ucmVsc1BLBQYAAAAAAwADALkAAAAWBAAAAAA=",
  "base64",
);
const MD_RICH = `# Note de projet

## Objectif

Préparer un dossier.

- Identifier les contraintes
- Confirmer les interlocuteurs

| Étape | Résultat |
| --- | --- |
| Cadrage | Périmètre partagé |

\`\`\`ts
const ready = true;
\`\`\`
`;

async function admitNamedFile(
  page: import("@playwright/test").Page,
  preparationId: string,
  name: string,
  mimeType: string,
  buffer: Buffer,
) {
  const upload = await page.request.post(`/api/preparations/${preparationId}/imported-sources/uploads`, {
    multipart: { file: { name, mimeType, buffer } },
  });
  const staged = (await upload.json()) as { uploadId?: string };
  await page.request.post(`/api/preparations/${preparationId}/messages`, {
    data: { content: "", clientTurnKey: newId("turn"), importedUploadIds: [staged.uploadId] },
  });
}

test("U01-U16 documentary library, viewer, menu, chips and deletion", async ({ page }) => {
  test.setTimeout(240_000);
  const session = await createSyntheticCiSession();
  const preparation = await openOrCreatePreparation(session.pilotId);
  const marker = `Projet u ${newId("mark").slice(-8)}`;
  await updatePreview(session.pilotId, preparation.id, marker, "UX synthétique");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
  const created = await createProjectCommand({
    pilotId: session.pilotId,
    preparationId: preparation.id,
    expectedCreationRevision: refreshed?.creationRevision ?? 0,
    projectName: marker,
    previewSummary: "UX synthétique",
    idempotencyKey: newId("idem"),
  });
  expect(created.status).toBe("CREATED");
  if (created.status !== "CREATED") return;
  await page.context().addCookies([
    {
      name: session.cookieName,
      value: session.cookieValue,
      url: "http://127.0.0.1:3310",
      httpOnly: true,
      sameSite: "Lax",
    },
  ]);
  await admitNamedFile(page, preparation.id, "guide.pdf", "application/pdf", PDF_MIN);
  await admitNamedFile(page, preparation.id, "schema.png", "image/png", PNG_1X1);
  await admitNamedFile(
    page,
    preparation.id,
    "compte.docx",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    DOCX_MIN,
  );
  await admitNamedFile(page, preparation.id, "note.md", "text/markdown", Buffer.from(MD_RICH, "utf8"));
  await admitNamedFile(
    page,
    preparation.id,
    "nom-de-fichier-synthetique-volontairement-tres-long-pour-le-menu.pdf",
    "application/pdf",
    PDF_MIN,
  );
  await expect
    .poll(async () => {
      const rows = await db
        .select()
        .from(importedSources)
        .where(eq(importedSources.preparationId, preparation.id));
      return rows.filter((row) => row.status === "AVAILABLE" || row.status === "PARTIAL").length;
    }, { timeout: 30_000 })
    .toBe(5);
  const rows = await db
    .select()
    .from(importedSources)
    .where(eq(importedSources.preparationId, preparation.id));
  const byName = Object.fromEntries(rows.map((row) => [row.originalFilename, row]));

  await page.goto(`/projects/${created.projectId}`);
  await page.getByTestId("nav-documents").click();
  const noraTab = page.getByTestId("library-tab-nora");
  const importedTab = page.getByTestId("library-tab-imported");
  await importedTab.click();
  const importedStyles = await importedTab.evaluate((el) => {
    const style = getComputedStyle(el);
    const after = getComputedStyle(el, "::after");
    return { color: style.color, afterHeight: after.height, afterBg: after.backgroundColor };
  });
  const noraStyles = await noraTab.evaluate((el) => getComputedStyle(el).color);
  expect(importedStyles.afterHeight).toBe("3px");
  expect(importedStyles.color).not.toBe(noraStyles);

  await expect(page.getByTestId("imported-sources-library")).toHaveAttribute("data-open", "0");
  for (const name of ["guide.pdf", "schema.png", "compte.docx", "note.md"]) {
    await expect(page.getByTestId(`imported-source-card-${byName[name]!.id}`)).toContainText(name);
  }
  const shortMenu = await page.getByTestId(`imported-source-menu-${byName["guide.pdf"]!.id}`).boundingBox();
  const longMenu = await page
    .getByTestId(`imported-source-menu-${byName["nom-de-fichier-synthetique-volontairement-tres-long-pour-le-menu.pdf"]!.id}`)
    .boundingBox();
  expect(Math.round(shortMenu?.width ?? 0)).toBe(Math.round(longMenu?.width ?? -1));
  expect(Math.round(shortMenu?.height ?? 0)).toBe(Math.round(longMenu?.height ?? -1));
  expect(Math.round(shortMenu?.x ?? 0)).toBe(Math.round(longMenu?.x ?? -1));
  const menuBoxes = await page.locator("[data-imported-source-menu-trigger]").evaluateAll((nodes) =>
    nodes.map((node) => {
      const box = node.getBoundingClientRect();
      return { x: Math.round(box.x), w: Math.round(box.width), h: Math.round(box.height) };
    }),
  );
  expect(new Set(menuBoxes.map((box) => box.x)).size).toBe(1);
  expect(new Set(menuBoxes.map((box) => `${box.w}x${box.h}`)).size).toBe(1);
  await expect(page.getByTestId(`imported-source-card-${byName["guide.pdf"]!.id}`).locator("[data-format='pdf']")).toHaveCount(1);
  const closedBox = await page.getByTestId("imported-sources-panel").boundingBox();
  expect(closedBox?.width ?? 0).toBeGreaterThan(500);

  await page.getByTestId(`imported-source-card-${byName["note.md"]!.id}`).click();
  await expect(page.getByTestId("imported-source-detail")).toBeVisible();
  const listBox = await page.getByTestId("imported-sources-panel").boundingBox();
  const viewerBox = await page.getByTestId("imported-source-detail").boundingBox();
  expect(viewerBox?.width ?? 0).toBeGreaterThan(listBox?.width ?? 0);
  await expect(page.getByTestId("imported-source-markdown")).toContainText("Note de projet");
  await expect(page.getByTestId("imported-source-markdown")).toContainText("Identifier les contraintes");
  await expect(page.getByTestId("imported-source-markdown")).not.toContainText("[Ligne");
  await expect(page.getByTestId("imported-source-markdown").locator("table")).toHaveCount(1);

  await page.getByTestId(`imported-source-card-${byName["guide.pdf"]!.id}`).click();
  await expect(page.getByTestId("imported-source-pdf")).toBeVisible();
  await expect(page.getByTestId("pdf-canvas")).toBeVisible({ timeout: 15_000 });
  await expect(page.getByTestId("imported-source-zoom-in")).toHaveCount(0);
  await expect(page.getByTestId("imported-source-zoom-out")).toHaveCount(0);
  const pdfMetrics = await page.getByTestId("pdf-canvas").evaluate((el) => {
    const canvas = el as HTMLCanvasElement;
    return { width: canvas.width, clientWidth: canvas.clientWidth, dpr: canvas.dataset.dpr };
  });
  expect(pdfMetrics.width).toBeGreaterThanOrEqual(pdfMetrics.clientWidth);
  const pdfBefore = pdfMetrics.clientWidth;
  const viewerBody = await page.getByTestId("imported-source-detail").locator(".git-preview-body").boundingBox();
  expect(viewerBody?.height ?? 0).toBeGreaterThan(280);
  await page.getByRole("button", { name: "Augmenter le zoom" }).click();
  await expect
    .poll(async () => page.getByTestId("pdf-canvas").evaluate((el) => (el as HTMLCanvasElement).clientWidth))
    .toBeGreaterThan(pdfBefore);
  await page.getByTestId("imported-source-zoom-fit").click();
  await page.getByTestId(`imported-source-card-${byName["schema.png"]!.id}`).click();
  await expect(page.getByTestId("imported-source-image")).toBeVisible();
  const imageFrame = await page.getByTestId("imported-source-image-frame").boundingBox();
  const imageBody = await page.getByTestId("imported-source-detail").locator(".git-preview-body").boundingBox();
  expect(imageFrame?.height ?? 0).toBeGreaterThan((imageBody?.height ?? 0) * 0.8);
  const imageRatio = await page.getByTestId("imported-source-image").evaluate((el) => {
    const img = el as HTMLImageElement;
    return { cw: img.clientWidth, ch: img.clientHeight, nw: img.naturalWidth, nh: img.naturalHeight };
  });
  expect(Math.abs(imageRatio.cw / imageRatio.ch - imageRatio.nw / imageRatio.nh)).toBeLessThan(0.05);
  const actionTops = await page.getByTestId("imported-source-detail").locator(".git-preview-actions button, .git-preview-actions a").evaluateAll((nodes) =>
    nodes.map((node) => Math.round(node.getBoundingClientRect().top)),
  );
  expect(Math.max(...actionTops) - Math.min(...actionTops)).toBeLessThanOrEqual(2);
  const imageBefore = await page.getByTestId("imported-source-image").evaluate((el) => (el as HTMLImageElement).clientWidth);
  await page.getByTestId("imported-source-zoom-in").click();
  await expect
    .poll(async () => page.getByTestId("imported-source-image").evaluate((el) => (el as HTMLImageElement).clientWidth))
    .toBeGreaterThan(imageBefore);
  await page.getByTestId("imported-source-zoom-fit").click();
  await page.getByTestId(`imported-source-card-${byName["compte.docx"]!.id}`).click();
  await expect(page.getByTestId("imported-source-preview-unavailable")).toContainText("Aperçu indisponible");
  await expect(page.getByTestId("imported-source-preview-unavailable").getByRole("link", { name: "Télécharger l'original" })).toBeVisible();

  await page.evaluate((pdfId) => {
    const original = window.fetch.bind(window);
    window.fetch = async (input, init) => {
      const url = typeof input === "string" ? input : input instanceof Request ? input.url : String(input);
      if (url.includes(pdfId) && url.includes("view=consultation")) {
        await new Promise((resolve) => setTimeout(resolve, 700));
      }
      return original(input, init);
    };
  }, byName["guide.pdf"]!.id);
  await page.getByTestId(`imported-source-card-${byName["guide.pdf"]!.id}`).click();
  await page.getByTestId(`imported-source-card-${byName["note.md"]!.id}`).click();
  await expect(page.getByTestId("imported-source-detail")).toContainText("note.md");
  await expect(page.getByTestId("imported-source-markdown")).toBeVisible();
  await page.waitForTimeout(900);
  await expect(page.getByTestId("imported-source-detail")).toContainText("note.md");
  await expect(page.getByTestId("imported-source-detail")).not.toContainText("guide.pdf");
  await page.getByTestId("imported-source-close").click();
  await page.getByTestId(`imported-source-card-${byName["guide.pdf"]!.id}`).click();
  await page.getByTestId("imported-source-close").click();
  await expect(page.getByTestId("imported-sources-library")).toHaveAttribute("data-open", "0");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);

  await page.getByTestId(`imported-source-card-${byName["note.md"]!.id}`).click();
  await page.getByTestId(`imported-source-menu-${byName["schema.png"]!.id}`).click();
  const menu = page.getByTestId(`imported-source-actions-${byName["schema.png"]!.id}`);
  await expect(menu).toBeVisible({ timeout: 5_000 });
  const menuBox = await menu.boundingBox();
  expect(menuBox?.width ?? 0).toBeGreaterThan(100);
  await page.keyboard.press("Escape");
  await expect(menu).toHaveCount(0);

  await page.goto(`/projects/${created.projectId}`);
  await page.getByTestId("thread-draft").fill("Brouillon conservé");
  await page.getByTestId("nav-documents").click();
  await page.getByTestId("library-tab-imported").click();
  await page.getByTestId(`imported-source-menu-${byName["schema.png"]!.id}`).click();
  await page.getByTestId(`imported-source-actions-${byName["schema.png"]!.id}`).getByTestId("imported-source-exchange-nora").click();
  await expect(page.getByTestId("thread-draft")).toHaveValue("Brouillon conservé");
  await expect(page.getByTestId("composer-referenced-sources")).toContainText("schema.png");
  await expect(page.getByTestId("composer-referenced-sources")).not.toContainText("Image · IMAGE");
  await page.getByTestId("nav-documents").click();
  await page.getByTestId("library-tab-imported").click();
  await page.getByTestId(`imported-source-menu-${byName["guide.pdf"]!.id}`).click();
  await page.getByTestId(`imported-source-actions-${byName["guide.pdf"]!.id}`).getByTestId("imported-source-exchange-nora").click();
  await expect(page.getByTestId("composer-referenced-sources")).toContainText("guide.pdf");
  await expect(
    page.getByTestId("composer-referenced-sources").locator(".imported-source-chip[data-format='pdf']"),
  ).toHaveCount(1);

  await page.getByTestId("nav-documents").click();
  await page.getByTestId("library-tab-imported").click();
  await page.getByTestId(`imported-source-menu-${byName["compte.docx"]!.id}`).click();
  await page.getByTestId("imported-source-delete").click();
  await expect(page.getByTestId("imported-source-delete-confirm")).toContainText("compte.docx");
  await page.getByRole("button", { name: "Annuler" }).click();
  await page.getByTestId(`imported-source-menu-${byName["compte.docx"]!.id}`).click();
  await page.getByTestId("imported-source-delete").click();
  await page.getByRole("button", { name: "Supprimer définitivement" }).click();
  await expect(page.getByTestId(`imported-source-card-${byName["compte.docx"]!.id}`)).toHaveCount(0);
  await page.reload();
  await page.getByTestId("nav-documents").click();
  await page.getByTestId("library-tab-imported").click();
  await expect(page.getByTestId(`imported-source-card-${byName["compte.docx"]!.id}`)).toHaveCount(0);

  await page.goto(`/preparations/${preparation.id}?importedSource=${byName["note.md"]!.id}`);
  await expect(page.getByTestId("imported-source-detail")).toContainText("note.md");

  await page.goto(`/projects/${created.projectId}?surface=journal`);
  await expect(page.getByTestId("journal-tabs")).toBeVisible();
  await page.getByTestId("nav-sources-git").click();
  await expect(page.getByTestId("git-split").or(page.getByTestId("nav-sources-git"))).toBeVisible();
});
