import { expect, test } from "@playwright/test";
import { eq } from "drizzle-orm";
import { db } from "../../src/db/client";
import { importedSources, preparations } from "../../src/db/schema";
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
