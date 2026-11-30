/**
 * Calibrated viewport capture for the realization journey.
 * Native Playwright screenshot at 1680×970, device scale 1.
 * Does not resize the PNG after capture.
 */
import { chromium } from "@playwright/test";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.SFIA_CAPTURE_BASE ?? "http://127.0.0.1:3100";
const PROJECT =
  process.env.SFIA_CAPTURE_PROJECT ??
  "proj_94c48d63-7490-43a1-aa5d-0b516820eda5";
const OUT = path.resolve(
  process.cwd(),
  "../construction/evidence/realization-contract-ux/runtime/calibrated",
);

function pngSize(file) {
  const buf = fs.readFileSync(file);
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20), bytes: buf.length };
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1680, height: 970 },
    deviceScaleFactor: 1,
    baseURL: BASE,
  });
  const page = await context.newPage();
  await page.emulateMedia({ reducedMotion: "reduce" });
  const session = await page.request.post("/api/dev/auto-session", { data: {} });
  if (!session.ok()) {
    throw new Error(`auto-session ${session.status()} ${await session.text()}`);
  }
  await page.goto(`/projects/${PROJECT}?surface=execution`, { waitUntil: "domcontentloaded" });
  await page.getByTestId("execution-split").waitFor({ timeout: 30_000 });
  await page.locator("[data-testid^=intervention-]").first().waitFor({ timeout: 15_000 });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.scrollTo(0, 0));
  const metrics = await page.evaluate(() => {
    const box = (selector) => {
      const el = document.querySelector(selector);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      const s = getComputedStyle(el);
      return {
        selector,
        x: Math.round(r.x * 100) / 100,
        y: Math.round(r.y * 100) / 100,
        w: Math.round(r.width * 100) / 100,
        h: Math.round(r.height * 100) / 100,
        fontSize: s.fontSize,
        color: s.color,
        background: s.backgroundColor,
        overflow: s.overflow,
      };
    };
    const header = document.querySelector("[data-testid=project-space-header]");
    const split = document.querySelector("[data-testid=execution-split]");
    const headerBox = header?.getBoundingClientRect();
    const splitBox = split?.getBoundingClientRect();
    return {
      innerWidth: window.innerWidth,
      innerHeight: window.innerHeight,
      devicePixelRatio: window.devicePixelRatio,
      visualViewport: {
        width: window.visualViewport?.width ?? null,
        height: window.visualViewport?.height ?? null,
        scale: window.visualViewport?.scale ?? null,
      },
      scrollX: window.scrollX,
      scrollY: window.scrollY,
      fonts: document.fonts.status,
      headerCoversSplit: Boolean(
        headerBox && splitBox && headerBox.bottom > splitBox.top + 1 && headerBox.top < splitBox.top,
      ),
      regions: [
        box("[data-testid=studio-rail]"),
        box("[data-testid=project-space-header]"),
        box("[data-testid=execution-split]"),
        box("[data-testid=realization-attempts]"),
        box("[data-testid=execution-detail]"),
        box(".fig-exec-contract"),
        box(".fig-exec-situation"),
      ].filter(Boolean),
    };
  });
  const shots = [];
  async function shot(name) {
    const file = path.join(OUT, `${name}.png`);
    await page.screenshot({ path: file, fullPage: false, animations: "disabled" });
    const size = pngSize(file);
    const hash = createHash("sha256").update(fs.readFileSync(file)).digest("hex");
    const probe = await page.evaluate(() => ({
      innerWidth: window.innerWidth,
      innerHeight: window.innerHeight,
      devicePixelRatio: window.devicePixelRatio,
      visualScale: window.visualViewport?.scale ?? null,
      scrollY: window.scrollY,
    }));
    const entry = { name, png: { ...size, sha256: hash }, probe };
    shots.push(entry);
    if (size.width !== 1680 || size.height !== 970) {
      throw new Error(`${name} PNG ${size.width}x${size.height}`);
    }
    return entry;
  }

  async function boxes(selectors) {
    return page.evaluate((names) => {
      return names.map((selector) => {
        const el = document.querySelector(selector);
        if (!el) return { selector, missing: true };
        const r = el.getBoundingClientRect();
        const s = getComputedStyle(el);
        return {
          selector,
          x: Math.round(r.x),
          y: Math.round(r.y),
          w: Math.round(r.width),
          h: Math.round(r.height),
          fontSize: s.fontSize,
          fontWeight: s.fontWeight,
          lineHeight: s.lineHeight,
          color: s.color,
          overflow: s.overflow,
        };
      });
    }, selectors);
  }

  async function readySurface(url) {
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await page.locator("[data-unavailable-kind=loading]").waitFor({ state: "detached", timeout: 30_000 }).catch(() => undefined);
    await page.locator('[data-project-load-state="ready"]').waitFor({ timeout: 30_000 });
    await page.evaluate(() => document.fonts.ready);
  }

  const openBranches = page.locator("details[open] > summary");
  const openCount = await openBranches.count();
  for (let index = openCount - 1; index >= 0; index -= 1) {
    await openBranches.nth(index).click();
  }
  await shot("12.04b-collapsed");
  const listedEarly = await page.request.get(`/api/projects/${PROJECT}/realization/contracts`);
  const earlyBody = await listedEarly.json();
  const readyEarly = (earlyBody.contracts ?? []).find((contract) => contract.status === "READY");
  const versionTarget = readyEarly
    ? page.getByTestId(`contract-select-${readyEarly.id}`)
    : page.locator(".fig-tree-row-version").first();
  if (!(await versionTarget.isVisible().catch(() => false))) {
    await versionTarget.locator("xpath=ancestor::details[contains(@class,'fig-exec-intervention')]").locator("> summary").click();
    await versionTarget.locator("xpath=ancestor::details[contains(@class,'fig-exec-contract')]").locator("summary").click();
  }
  await versionTarget.click();
  await page.locator(".fig-tree-row-attempt").first().waitFor({ timeout: 10_000 }).catch(() => undefined);
  await shot("12.04-execution");
  shots[shots.length - 1].indents = await page.evaluate(() => {
    const x = (selector) => {
      const el = document.querySelector(selector);
      return el ? Math.round(el.getBoundingClientRect().x) : null;
    };
    return {
      intervention: x(".fig-tree-row-intervention .fig-tree-title"),
      contract: x(".fig-tree-row-contract .fig-tree-title"),
      version: x(".fig-tree-row-version .fig-tree-title"),
      attempt: x(".fig-tree-row-attempt .fig-tree-title"),
    };
  });
  shots[shots.length - 1].styles = await page.evaluate(() => {
    const pick = (selector) => {
      const el = document.querySelector(selector);
      if (!el) return null;
      const s = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return {
        x: Math.round(r.x),
        y: Math.round(r.y),
        w: Math.round(r.width),
        h: Math.round(r.height),
        margin: s.margin,
        padding: s.padding,
        display: s.display,
        fontSize: s.fontSize,
        fontWeight: s.fontWeight,
        lineHeight: s.lineHeight,
        color: s.color,
        background: s.backgroundColor,
        borderLeft: `${s.borderLeftWidth} ${s.borderLeftStyle} ${s.borderLeftColor}`,
        boxShadow: s.boxShadow,
      };
    };
    return {
      branch: pick("ul.fig-tree-branch"),
      item: pick("li.fig-tree-item"),
      intervention: pick(".fig-tree-row-intervention"),
      contract: pick(".fig-tree-row-contract"),
      version: pick(".fig-tree-row-version.is-selected"),
      attempt: pick(".fig-tree-row-attempt"),
      refusedBullet: pick("[data-attempt-tone=refused] .fig-tree-bullet"),
      doneBullet: pick("[data-attempt-tone=done] .fig-tree-bullet"),
    };
  });
  if (readyEarly) {
    await page.getByTestId("execution-status-filter").selectOption("draft");
    const parent = page.getByTestId(`contract-key-${readyEarly.contractKey}`);
    if (!(await parent.locator("[data-historical='1']").isVisible().catch(() => false))) {
      await parent.locator("summary").click();
    }
    const filter = {
      contractKey: readyEarly.contractKey,
      currentId: readyEarly.id,
      parent: (await parent.locator("summary").innerText()).replace(/\s+/g, " ").trim(),
      readyVisible: await page.getByTestId(`contract-select-${readyEarly.id}`).isVisible(),
      historical: await parent.locator("[data-historical='1']").innerText(),
      executeCount: await page.getByTestId("execution-request-execute").count(),
    };
    shots[shots.length - 1].filter = filter;
    await page.getByTestId("execution-status-filter").selectOption("all");
  }
  shots[shots.length - 1].boxes = await boxes([
    "[data-testid=studio-rail]",
    "[data-testid=project-space-header]",
    "[data-testid=execution-split]",
    "[data-testid=realization-attempts]",
    "[data-testid=execution-detail]",
    "[data-testid=execution-situation]",
    ".fig-exec-contract",
    ".fig-exec-filter-select",
    "[data-testid=project-surface-title]",
    "[data-testid=contract-consult]",
  ]);
  const versionToggle = page.locator("details[open] [data-testid^=version-toggle-]:not([disabled])").first();
  if (await versionToggle.isVisible().catch(() => false)) {
    await versionToggle.click();
    await page.locator("[data-testid^=attempt-row-]").first().waitFor({ state: "hidden", timeout: 5_000 }).catch(() => {});
    await shot("12.04-version-collapsed");
    await versionToggle.click();
    await page.locator("[data-testid^=attempt-row-]").first().waitFor({ timeout: 5_000 });
  }
  for (const viewport of [
    { name: "12.04-viewport-1200", width: 1680, height: 1200 },
    { name: "12.04-viewport-narrow", width: 1280, height: 900 },
  ]) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.evaluate(() => window.scrollTo(0, 0));
    const file = path.join(OUT, `${viewport.name}.png`);
    await page.screenshot({ path: file, fullPage: false, animations: "disabled" });
    const size = pngSize(file);
    const hash = createHash("sha256").update(fs.readFileSync(file)).digest("hex");
    const split = await page.locator("[data-testid=execution-split]").evaluate((node) => {
      const rect = node.getBoundingClientRect();
      return { h: Math.round(rect.height), w: Math.round(rect.width) };
    });
    shots.push({ name: viewport.name, png: { ...size, sha256: hash }, split });
  }
  await page.setViewportSize({ width: 1680, height: 970 });
  const listed = await page.request.get(`/api/projects/${PROJECT}/realization/contracts`);
  const listedBody = await listed.json();
  const readyContract = (listedBody.contracts ?? []).find((contract) => contract.status === "READY");
  if (readyContract) {
    const readySelect = page.getByTestId(`contract-select-${readyContract.id}`);
    if (!(await readySelect.isVisible().catch(() => false))) {
      await readySelect.locator("xpath=ancestor::details[contains(@class,'fig-exec-intervention')]").locator("> summary").click();
      await readySelect.locator("xpath=ancestor::details[contains(@class,'fig-exec-contract')]").locator("summary").click();
    }
    await readySelect.click();
  }
  const consult = page.getByTestId("contract-consult");
  if (await consult.isVisible().catch(() => false)) {
    await consult.click();
    await page.getByTestId("contract-viewer").waitFor({ timeout: 10_000 });
    await page.getByTestId("execution-mandate").waitFor({ timeout: 10_000 });
    await page.getByRole("heading", { name: "Contrat d'exécution" }).waitFor({ timeout: 10_000 });
    await shot("12.05-realized");
    shots[shots.length - 1].contractId = readyContract?.id ?? null;
    shots[shots.length - 1].executeButtons = await page.getByTestId("execution-request-execute").count();
    shots[shots.length - 1].heading = await page.getByTestId("project-surface-title").innerText();
    shots[shots.length - 1].frames = await page.evaluate(() => {
      const box = (selector) => {
        const el = document.querySelector(selector);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { y: Math.round(r.y), h: Math.round(r.height), bottom: Math.round(r.bottom), client: el.clientHeight, scroll: el.scrollHeight };
      };
      return { stage: box("[data-testid=project-ml5-realization-stage]"), split: box("[data-testid=execution-split]"), mandate: box("[data-testid=execution-mandate]"), detail: box("[data-testid=execution-detail]") };
    });
    shots[shots.length - 1].boxes = await boxes([
      "[data-testid=execution-mandate]",
      "[data-testid=execution-detail]",
      "[data-testid=contract-viewer]",
      "[data-testid=contract-engagements]",
      "[data-testid=contract-volets]",
    ]);
    const toggle = page.getByTestId("contract-instruction-toggle");
    if (await toggle.isVisible().catch(() => false)) {
      await toggle.click();
      await page.locator(".fig-contract-viewer.is-instruction-open").waitFor({ timeout: 5_000 });
      await page.getByRole("heading", { name: "Instruction intégrale du contrat" }).waitFor({ timeout: 10_000 });
      await page.getByTestId("contract-instruction-canonical").locator("summary").click();
      await shot("12.14-instruction");
      shots[shots.length - 1].heading = await page.getByTestId("project-surface-title").innerText();
      shots[shots.length - 1].contractId = readyContract?.id ?? null;
      shots[shots.length - 1].type = await page.evaluate(() => {
        const md = document.querySelector(".fig-cv-instruction-read .safe-md");
        const heading = md?.querySelector("h1, h2, h3");
        const paragraph = md?.querySelector("p");
        const canonical = document.querySelector(".fig-contract-instruction-full");
        const read = (el) => el ? getComputedStyle(el).fontSize : null;
        const title = document.querySelector("[data-testid=project-surface-title]");
        return {
          titleY: title ? Math.round(title.getBoundingClientRect().y) : null,
          markdown: read(md),
          section: read(heading),
          paragraph: read(paragraph),
          canonical: read(canonical),
        };
      });
      shots[shots.length - 1].boxes = await boxes([
        "[data-testid=contract-instruction]",
        "[data-testid=contract-instruction-full]",
      ]);
      await page.getByRole("button", { name: "Retour au contrat" }).click();
      await page.getByRole("heading", { name: "Contrat d'exécution" }).waitFor();
      shots[shots.length - 1].returnedHeading = await page.getByTestId("project-surface-title").innerText();
      shots[shots.length - 1].returnedContract = await page.getByTestId("contract-viewer").getAttribute("data-contract-id");
    }
  }
  await page.getByTestId("execution-back-to-interventions").click();
  await page.locator("[data-situation=contract]").waitFor({ timeout: 5_000 });
  const attempt = page.locator("[data-testid^=attempt-row-]").first();
  if (await attempt.isVisible().catch(() => false)) {
    await attempt.click();
    await page.locator("[data-situation=attempt]").waitFor({ timeout: 5_000 });
    const attemptText = await page.locator("[data-situation=attempt] .fig-cv-meta").innerText();
    await attempt.locator("xpath=ancestor::li[contains(@class,'fig-tree-item')][2]").locator("[data-testid^=contract-select-]").click();
    await page.locator("[data-situation=contract]").waitFor({ timeout: 5_000 });
    shots.push({ name: "attempt-situation", text: attemptText });
  }
  const historicalButton = page.locator("[data-historical='1']").first();
  if (await historicalButton.count()) {
    if (!(await historicalButton.isVisible().catch(() => false))) {
      const intervention = historicalButton.locator("xpath=ancestor::details[contains(@class,'fig-exec-intervention')]");
      await intervention.locator("> summary").click();
      await historicalButton
        .locator("xpath=ancestor::details[contains(@class,'fig-exec-contract')]")
        .locator("summary")
        .click();
      await historicalButton.waitFor({ state: "visible", timeout: 5_000 });
    }
    await historicalButton.click();
    await page.locator("[data-situation=contract]").waitFor();
    const situation = await page.locator("[data-situation=contract] .fig-cv-meta").innerText();
    await page.getByTestId("contract-consult").click();
    await page.getByTestId("contract-execution-availability").waitFor();
    const availability = await page.getByTestId("contract-execution-availability").innerText();
    const executeCount = await page.getByTestId("contract-request-execute").count();
    await shot("12.15-execution-historical");
    Object.assign(shots[shots.length - 1], { situation, availability, executeCount });
  }
  const contractsResponse = await page.request.get(`/api/projects/${PROJECT}/realization/contracts`);
  const contractsJson = await contractsResponse.json();
  const contracts = contractsJson.contracts ?? [];
  const byKey = new Map();
  for (const contract of contracts) {
    const list = byKey.get(contract.contractKey) ?? [];
    list.push(contract);
    byKey.set(contract.contractKey, list);
  }
  const historicalContracts = [];
  const currentContracts = [];
  for (const list of byKey.values()) {
    const max = Math.max(...list.map((contract) => contract.version));
    for (const contract of list) {
      (contract.version < max ? historicalContracts : currentContracts).push(contract);
    }
  }
  const draft = contracts.find((contract) => contract.status === "DRAFT");
  async function revealVersion(contractId) {
    const select = page.getByTestId(`contract-select-${contractId}`);
    if (!(await select.isVisible().catch(() => false))) {
      const intervention = select.locator("xpath=ancestor::details[contains(@class,'fig-exec-intervention')]");
      const interventionSummary = intervention.locator("> summary");
      if (await interventionSummary.isVisible().catch(() => false)) await interventionSummary.click();
      const card = select.locator("xpath=ancestor::details[contains(@class,'fig-exec-contract')]");
      await card.locator("summary").click();
      await select.waitFor({ state: "visible", timeout: 5_000 });
    }
    await select.click();
  }
  if (draft) {
    await readySurface(`/projects/${PROJECT}?surface=execution`);
    await revealVersion(draft.id);
    await page.locator("[data-situation=contract]").waitFor();
    await page.getByTestId("contract-consult").click();
    await page.getByTestId("contract-viewer").waitFor();
    await page.getByTestId("contract-execution-availability").waitFor();
    const executeCount = await page.getByTestId("contract-request-execute").count();
    const availability = await page.getByTestId("contract-execution-availability").innerText();
    await shot("12.16-blocked");
    shots[shots.length - 1].executeButtons = executeCount;
    shots[shots.length - 1].availability = availability;
    shots[shots.length - 1].contractId = draft.id;
  }
  await readySurface(`/projects/${PROJECT}?surface=travail`);
  await page.getByTestId("nora-thread").waitFor({ timeout: 30_000 });
  await page.locator("[data-testid=nora-ref-link][data-ref-kind=contract]").first().waitFor({ timeout: 30_000 });
  await page.locator("[data-testid=nora-ref-link][data-ref-kind=contract]").first().scrollIntoViewIfNeeded();
  const loadingLeft = await page.locator("[data-unavailable-kind=loading]").count();
  await shot("12.01-travail");
  const refs = await page.locator("[data-testid=nora-ref-link][data-ref-kind=contract]").evaluateAll((nodes) =>
    nodes.map((node) => ({
      id: node.getAttribute("data-ref-id"),
      label: node.textContent?.trim() ?? "",
    })),
  );
  shots[shots.length - 1].loadingLeft = loadingLeft;
  shots[shots.length - 1].contractReferences = refs;
  const currentIds = new Set(currentContracts.map((contract) => contract.id));
  const historicalIds = new Set(historicalContracts.map((contract) => contract.id));
  const currentRef = refs.find((ref) => currentIds.has(ref.id));
  const historicalRef = refs.find((ref) => historicalIds.has(ref.id));
  if (currentRef) {
    await page.locator(`[data-ref-id="${currentRef.id}"]`).first().click();
    await page.getByTestId("contract-viewer").waitFor({ timeout: 15_000 });
    await page.getByTestId("nora-conversation-panel").waitFor();
    await shot("12.02-viewer");
    shots[shots.length - 1].boxes = await boxes([
      "[data-testid=nora-conversation-panel]",
      "[data-testid=contract-viewer]",
      "[data-testid=nora-composer-stack]",
      "[data-testid=contract-viewer-title]",
      "[data-testid=contract-engagements]",
      "[data-testid=contract-volets]",
    ]);
    shots[shots.length - 1].contractId = currentRef.id;
    const openedId = await page.getByTestId("contract-viewer").getAttribute("data-contract-id");
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.locator('[data-project-load-state="ready"]').waitFor({ timeout: 30_000 });
    await page.locator(`[data-ref-id="${currentRef.id}"]`).first().click();
    await page.getByTestId("contract-viewer").waitFor({ timeout: 15_000 });
    const reopenedId = await page.getByTestId("contract-viewer").getAttribute("data-contract-id");
    shots[shots.length - 1].reopenedSameContract = openedId === reopenedId && openedId === currentRef.id;
  }
  if (historicalRef) {
    if (!currentRef) {
      await page.locator(`[data-ref-id="${historicalRef.id}"]`).first().click();
    } else {
      await page.getByTestId("contract-viewer-close").click();
      await page.locator(`[data-ref-id="${historicalRef.id}"]`).first().click();
    }
    await page.getByTestId("contract-viewer").waitFor({ timeout: 15_000 });
    await page.getByTestId("contract-execution-availability").waitFor();
    const availability = await page.getByTestId("contract-execution-availability").innerText();
    const executeCount = await page.getByTestId("contract-request-execute").count();
    await shot("12.15-travail-historical");
    shots[shots.length - 1].availability = availability;
    shots[shots.length - 1].executeButtons = executeCount;
    shots[shots.length - 1].contractId = historicalRef.id;
  } else {
    shots.push({
      name: "12.15-travail-historical",
      missing: true,
      reason: "Aucune référence de la conversation ne désigne une version conservée.",
      historicalContractIds: [...historicalIds],
    });
  }
  const draftIds = new Set(contracts.filter((contract) => contract.status === "DRAFT").map((contract) => contract.id));
  const blockedRef = refs.find((ref) => draftIds.has(ref.id) && currentIds.has(ref.id));
  if (blockedRef) {
    if (await page.getByTestId("contract-viewer").isVisible().catch(() => false)) {
      await page.getByTestId("contract-viewer-close").click();
      await page.getByTestId("contract-viewer").waitFor({ state: "hidden", timeout: 15_000 });
    }
    await page.locator(`[data-ref-id="${blockedRef.id}"]`).first().click();
    await page.locator(`[data-testid=contract-viewer][data-contract-id="${blockedRef.id}"]`).waitFor({ timeout: 15_000 });
    await page.getByTestId("contract-execution-availability").waitFor();
    const availability = await page.getByTestId("contract-execution-availability").innerText();
    const executeCount = await page.getByTestId("contract-request-execute").count();
    const openedId = await page.getByTestId("contract-viewer").getAttribute("data-contract-id");
    await shot("12.16-travail-blocked");
    Object.assign(shots[shots.length - 1], { availability, executeButtons: executeCount, contractId: openedId });
  }
  const sasProject = "proj_62e2e92c-f57a-498b-a36c-6f4be9cf0523";
  const sasContract = "tctr_19033e86-5362-409c-bfdf-89bf27c3a901";
  await readySurface(`/projects/${sasProject}?surface=travail`);
  await page.locator(`[data-ref-id="${sasContract}"]`).first().click();
  await page.getByTestId("contract-viewer").waitFor({ timeout: 15_000 });
  await page.getByTestId("nora-conversation-panel").waitFor();
  await page.getByTestId("contract-request-execute").click();
  await page.getByTestId("d6-confirm-launch").waitFor({ timeout: 15_000 });
  await shot("12.03-travail");
  shots[shots.length - 1].contractId = await page.getByTestId("contract-viewer").getAttribute("data-contract-id");
  const modalBox = await page.locator(".fig-d6-confirm-card").evaluate((node) => {
    const rect = node.getBoundingClientRect();
    return { x: Math.round(rect.x), y: Math.round(rect.y), w: Math.round(rect.width), h: Math.round(rect.height) };
  });
  shots[shots.length - 1].modalBox = modalBox;
  await page.keyboard.press("Escape");
  await page.getByTestId("d6-confirm-launch").waitFor({ state: "hidden", timeout: 15_000 });
  const reportContracts = contracts.map((contract) => ({
    id: contract.id,
    contractKey: contract.contractKey,
    version: contract.version,
    status: contract.status,
    createdAt: contract.createdAt ?? null,
  }));
  const eligibleProject = "proj_62e2e92c-f57a-498b-a36c-6f4be9cf0523";
  const eligibleContract = "tctr_19033e86-5362-409c-bfdf-89bf27c3a901";
  await readySurface(`/projects/${eligibleProject}?surface=execution`);
  const eligibleSelect = page.getByTestId(`contract-select-${eligibleContract}`);
  if (!(await eligibleSelect.isVisible().catch(() => false))) {
    await eligibleSelect.locator("xpath=ancestor::details[contains(@class,'fig-exec-intervention')]").locator("> summary").click();
    await eligibleSelect.locator("xpath=ancestor::details[contains(@class,'fig-exec-contract')]").locator("summary").click();
  }
  await eligibleSelect.click();
  await page.getByTestId("contract-consult").click();
  await page.getByTestId("execution-request-execute").waitFor();
  await page.getByRole("heading", { name: "Contrat d'exécution" }).waitFor();
  await shot("12.05-inspection");
  shots[shots.length - 1].contractId = eligibleContract;
  shots[shots.length - 1].executeButtons = await page.getByTestId("execution-request-execute").count();
  shots[shots.length - 1].viewerExecuteButtons = await page.getByTestId("contract-request-execute").count();
  shots[shots.length - 1].heading = await page.getByTestId("project-surface-title").innerText();
  shots[shots.length - 1].frames = await page.evaluate(() => {
    const box = (selector) => {
      const el = document.querySelector(selector);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { y: Math.round(r.y), h: Math.round(r.height), bottom: Math.round(r.bottom), client: el.clientHeight, scroll: el.scrollHeight };
    };
    return { split: box("[data-testid=execution-split]"), mandate: box("[data-testid=execution-mandate]"), detail: box("[data-testid=execution-detail]"), titleY: Math.round(document.querySelector("[data-testid=project-surface-title]").getBoundingClientRect().y) };
  });
  await readySurface(`/projects/${PROJECT}?surface=projet`);
  const shell = await page.locator("[data-testid=studio-shell-main]").getAttribute("data-realization-layout");
  shots.push({ name: "shell-projet", realizationLayout: shell });

  const report = { metrics, contracts: reportContracts, shots };
  fs.writeFileSync(path.join(OUT, "capture-report.json"), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
