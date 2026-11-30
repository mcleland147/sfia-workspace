/**
 * Browser authority on one isolated DEV fixture.
 * SCRIPTED server only. Does not touch the historical campaign.
 */
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.SFIA_CAPTURE_BASE ?? "http://127.0.0.1:3100";
const PROJECT = "proj_0c650c93-e450-4585-a55d-4bf117f5ef56";
const CONTRACT = "tctr_29ed1d5d-623b-4015-8279-5859eab8a259";
const OUT = path.resolve(
  process.cwd(),
  "../construction/evidence/realization-contract-ux/runtime/calibrated",
);

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1680, height: 970 },
    deviceScaleFactor: 1,
    baseURL: BASE,
  });
  const page = await context.newPage();
  const posts = [];
  page.on("request", (request) => {
    if (request.method() === "POST" && request.url().includes("/realization/attempts")) {
      posts.push(request.url().replace(BASE, ""));
    }
  });
  page.on("response", async (response) => {
    if (response.request().method() === "POST" && response.url().includes("/realization/attempts")) {
      const body = await response.text().catch(() => "");
      posts.push(`RES ${response.status()} ${response.url().replace(BASE, "")} ${body.slice(0, 500)}`);
    }
  });
  const session = await page.request.post("/api/dev/auto-session", { data: {} });
  if (!session.ok()) throw new Error(`auto-session ${session.status()}`);
  const proof = { projectId: PROJECT, contractId: CONTRACT, steps: [] };

  async function status() {
    const node = page.getByTestId("realization-status");
    if (!(await node.count())) return "";
    return (await node.innerText()).trim();
  }
  async function openExecution() {
    await page.goto(`/projects/${PROJECT}?surface=execution`, { waitUntil: "domcontentloaded" });
    await page.locator('[data-project-load-state="ready"]').waitFor({ timeout: 30_000 });
    await page.getByTestId("execution-split").waitFor();
  }
  async function openSas() {
    const select = page.getByTestId(`contract-select-${CONTRACT}`);
    if (await select.count()) {
      if (!(await select.isVisible())) {
        await select
          .locator("xpath=ancestor::details[contains(@class,'fig-exec-contract')]")
          .locator("summary")
          .click();
      }
      await select.click();
    }
    await page.getByTestId("contract-consult").click();
    await page.getByTestId("contract-viewer").waitFor();
    await page.getByTestId("contract-request-execute").click();
    const modal = page.getByTestId("d6-confirm-launch");
    const appeared = await modal.waitFor({ timeout: 15_000 }).then(() => true).catch(() => false);
    if (!appeared) {
      proof.steps.push({ name: "sas-not-opened", status: await status(), posts: [...posts] });
      fs.writeFileSync(path.join(OUT, "authority-browser.json"), JSON.stringify(proof, null, 2));
      console.log(JSON.stringify(proof, null, 2));
      throw new Error(`sas absent: ${await status()}`);
    }
  }

  await openExecution();
  await openSas();
  await page.screenshot({
    path: path.join(OUT, "12.03-authorization.png"),
    fullPage: false,
    animations: "disabled",
  });
  proof.steps.push({ name: "sas-open", status: await status() });

  const attempts = await (await page.request.get(`/api/projects/${PROJECT}/realization/attempts`)).json();
  const prepared = (attempts.attempts ?? []).find((attempt) => attempt.status === "PREPARED");
  const released = await page.request.post(
    `/api/projects/${PROJECT}/realization/attempts/${prepared.attemptId}/release`,
  );
  proof.steps.push({
    name: "close-without-decision",
    attemptId: prepared.attemptId,
    http: released.status(),
    body: await released.json(),
  });
  await page.keyboard.press("Escape");
  await page.getByTestId("realization-status").waitFor();
  proof.steps.push({ name: "release-failure-presented", status: await status(), modalStillOpen: await page.getByTestId("d6-confirm-launch").isVisible() });

  await openExecution();
  await openSas();
  const refusalPosts = posts.length;
  await page.getByTestId("d6-confirm-no").click();
  await page.getByTestId("d6-confirm-launch").waitFor({ state: "hidden", timeout: 15_000 });
  proof.steps.push({ name: "refusal", status: await status(), authorizePosts: posts.length - refusalPosts });

  await openExecution();
  await openSas();
  const current = (await (await page.request.get(`/api/projects/${PROJECT}/realization/attempts`)).json()).attempts.find(
    (attempt) => attempt.status === "PREPARED",
  );
  const stale = await page.request.post(
    `/api/projects/${PROJECT}/realization/attempts/${current.attemptId}/authorize`,
    {
      data: {
        statement: "Je mandate l'exécution Cursor du contrat inspecté",
        inspectedFingerprint: "stale-fingerprint",
        inspectedQualificationRef: "stale-qualification",
        confirmed: true,
      },
    },
  );
  proof.steps.push({
    name: "obsolete-qualification",
    attemptId: current.attemptId,
    http: stale.status(),
    body: await stale.json(),
  });
  const beforeYes = posts.filter((url) => url.includes("/dispatch")).length;
  await page.getByTestId("d6-confirm-yes").click();
  await page.getByTestId("realization-status").filter({ hasText: /.+/ }).waitFor({ timeout: 15_000 });
  proof.steps.push({
    name: "yes-after-obsolete",
    status: await status(),
    newDispatch: posts.filter((url) => url.includes("/dispatch")).length - beforeYes,
  });

  await openExecution();
  const executeVisible = await page.getByTestId("contract-request-execute").isVisible().catch(() => false);
  if (executeVisible) {
    const before = posts.filter((url) => url.includes("/authorize")).length;
    await openSas();
    await page.getByTestId("d6-confirm-yes").click();
    await page.getByTestId("d6-confirm-launch").waitFor({ state: "hidden", timeout: 20_000 });
    proof.steps.push({
      name: "new-decision",
      status: await status(),
      authorizePosts: posts.filter((url) => url.includes("/authorize")).length - before,
    });
  } else {
    proof.steps.push({ name: "new-decision", skipped: true, reason: "Exécuter absent après la qualification obsolète" });
  }

  const finalAttempts = await (await page.request.get(`/api/projects/${PROJECT}/realization/attempts`)).json();
  proof.attempts = (finalAttempts.attempts ?? []).map((attempt) => ({
    attemptId: attempt.attemptId,
    status: attempt.status,
    mode: attempt.plan?.effectProviderMode ?? null,
  }));
  proof.posts = posts;
  fs.writeFileSync(path.join(OUT, "authority-browser.json"), JSON.stringify(proof, null, 2));
  console.log(JSON.stringify(proof, null, 2));
  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
