/**
 * One bounded Nora LIVE turn, then the browser Q1 to Q2 authority path.
 * The historical campaign, proj_0c650c93 and proj_62e2e92c are not used.
 * Cursor stays on the SCRIPTED server. This script does not rewrite qualifications.
 */
import { chromium } from "@playwright/test";
if (process.env.SFIA_Q1Q2_BROWSER !== "1") {
  console.error("Parcours réservé. Aucun tour Nora n'est lancé.");
  process.exit(2);
}

import { createRequire } from "node:module";
import { config } from "dotenv";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.SFIA_CAPTURE_BASE ?? "http://127.0.0.1:3100";
const PROJECT = "proj_5df7937b-744f-4a7c-90d1-364e7ce0c140";
const CONTRACT = "tctr_7cf7c447-cf52-493e-b1c1-82c85b81e05e";
const WORK = "cgw_fa8d757b-75b1-440f-8a54-14996b10d06a";
const PREP = "prep_b1622bf2-439a-4a0d-b37f-7fc762b8b874";
const OUT = path.resolve(
  process.cwd(),
  "../construction/evidence/realization-contract-ux/runtime/calibrated",
);
const MESSAGE = [
  "Réexamine l'applicabilité du contrat déjà persisté",
  "« Un contrat technique Cursor DRAFT comportant une instruction structurée d'au moins 500 caractères et au moins neuf critères d'acceptation, sans dispatch. »,",
  "version 1, identifiant tctr_7cf7c447-cf52-493e-b1c1-82c85b81e05e.",
  "Ne change pas sa mission ni son contenu.",
  "Ne crée pas une nouvelle version, un nouveau contrat, une nouvelle intervention, une réalisation, un effet Git, ni une recherche externe.",
  "Conclus librement : le contrat reste applicable tel quel, il doit changer, ou l'examen est insuffisant.",
  "Enregistre cette conclusion dans la production structurée du contrat.",
].join(" ");

config({ path: ".env.local", quiet: true });
const require = createRequire(new URL("./package.json", import.meta.url));
const postgres = require("postgres");

async function readState(sql) {
  const [contract] = await sql`
    select id, version, status, fingerprint, cognitive_revision, cognitive_work_id, readiness_json
    from technical_contracts where id = ${CONTRACT}
  `;
  const versions = await sql`
    select id, version, fingerprint, status
    from technical_contracts
    where project_id = ${PROJECT}
    order by version
  `;
  const [work] = await sql`
    select id, revision, status, resources_json, state_json
    from cognitive_works where id = ${WORK}
  `;
  const attempts = await sql`
    select id, status, decision_id, plan_json, result_json, created_at
    from effect_attempts
    where project_id = ${PROJECT} and kind = 'CURSOR_EXECUTION'
    order by created_at
  `;
  const usage = await sql`
    select model_requested, model_applied, operation, input_tokens, output_tokens,
           total_tokens, duration_ms, estimated_cost_usd, provider_requests, created_at
    from provider_usage_observations
    where cognitive_work_id = ${WORK}
    order by created_at
  `;
  const state = JSON.parse(work?.state_json || "{}");
  const confirmation = state.contractConfirmation ?? null;
  return {
    contract: contract
      ? {
          id: contract.id,
          version: contract.version,
          status: contract.status,
          fingerprint: contract.fingerprint,
          cognitiveRevision: contract.cognitive_revision,
          cognitiveWorkId: contract.cognitive_work_id,
        }
      : null,
    versions: versions.map((row) => ({
      id: row.id,
      version: row.version,
      fingerprint: row.fingerprint,
      status: row.status,
    })),
    work: work
      ? {
          id: work.id,
          revision: work.revision,
          status: work.status,
          resources: JSON.parse(work.resources_json || "{}"),
        }
      : null,
    confirmation,
    attempts: attempts.map((row) => {
      const plan = JSON.parse(row.plan_json || "{}");
      const result = JSON.parse(row.result_json || "{}");
      return {
        id: row.id,
        status: row.status,
        decisionId: row.decision_id,
        mode: plan.effectProviderMode ?? null,
        contractId: plan.contractId ?? null,
        qualificationRef: plan.qualificationRef ?? null,
        dispatchStatus: result.status ?? result.dispatch?.status ?? null,
      };
    }),
    usage: usage.map((row) => ({
      modelRequested: row.model_requested,
      modelApplied: row.model_applied,
      operation: row.operation,
      inputTokens: row.input_tokens,
      outputTokens: row.output_tokens,
      totalTokens: row.total_tokens,
      durationMs: row.duration_ms,
      estimatedCostUsd: row.estimated_cost_usd,
      providerRequests: row.provider_requests,
      createdAt: row.created_at,
    })),
  };
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const sql = postgres(process.env.DATABASE_URL, { max: 1 });
  const proof = { projectId: PROJECT, contractId: CONTRACT, workId: WORK, steps: [] };
  const before = await readState(sql);
  proof.before = before;
  const browser = await chromium.launch({ headless: true });
  const q1 = await browser.newContext({
    viewport: { width: 1680, height: 970 },
    deviceScaleFactor: 1,
    baseURL: BASE,
  });
  const page = await q1.newPage();
  const session = await page.request.post("/api/dev/auto-session", { data: {} });
  if (!session.ok()) throw new Error(`auto-session ${session.status()}`);

  async function releaseIfOpen() {
    if (await page.getByTestId("d6-confirm-launch").isVisible().catch(() => false)) {
      await page.keyboard.press("Escape");
      await page.getByTestId("d6-confirm-launch").waitFor({ state: "hidden", timeout: 15_000 });
    }
  }

  try {
    await page.goto(`/projects/${PROJECT}?surface=travail`, { waitUntil: "domcontentloaded" });
    await page.locator('[data-project-load-state="ready"]').waitFor({ timeout: 30_000 });
    await page.locator(`[data-ref-id="${CONTRACT}"]`).first().click();
    await page.locator(`[data-testid=contract-viewer][data-contract-id="${CONTRACT}"]`).waitFor({ timeout: 15_000 });
    const identity = await page.getByTestId("contract-viewer").evaluate((node) => ({
      contractId: node.getAttribute("data-contract-id"),
      fingerprint: node.getAttribute("data-fingerprint"),
      identity: node.querySelector("[data-testid=contract-viewer-identity]")?.textContent?.trim() ?? "",
    }));
    proof.steps.push({ name: "inspection", identity, persisted: before.contract });
    const listedBefore = await page.request.get(`/api/projects/${PROJECT}/realization/contracts`);
    const listedBeforeBody = await listedBefore.json();
    const q1Ref =
      (listedBeforeBody.contracts ?? []).find((row) => row.id === CONTRACT)?.qualificationRef ?? "";
    await page.getByTestId("contract-request-execute").click();
    await page.getByTestId("d6-confirm-launch").waitFor({ timeout: 15_000 });
    const modalBox = await page.getByTestId("d6-confirm-launch").evaluate((node) => {
      const card = node.querySelector(".fig-d6-confirm-card");
      const target = card ?? node;
      const rect = target.getBoundingClientRect();
      return { x: Math.round(rect.x), y: Math.round(rect.y), w: Math.round(rect.width), h: Math.round(rect.height) };
    });
    proof.steps.push({ name: "q1-sas-open", qualificationText: q1Ref, modalBox });
    await page.screenshot({ path: path.join(OUT, "q1-sas-open.png"), fullPage: false });

    const live = await browser.newContext({ baseURL: BASE });
    const livePage = await live.newPage();
    const liveSession = await livePage.request.post("/api/dev/auto-session", { data: {} });
    if (!liveSession.ok()) throw new Error(`live session ${liveSession.status()}`);
    const started = Date.now();
    const response = await livePage.request.post(`/api/preparations/${PREP}/messages`, {
      data: {
        content: MESSAGE,
        cognitiveWorkId: WORK,
        clientTurnKey: `q2-reexam-${Date.now()}`,
      },
      timeout: 600_000,
    });
    const body = await response.json().catch(() => ({}));
    proof.steps.push({
      name: "nora-live-turn",
      http: response.status(),
      durationMs: Date.now() - started,
      preparedContract: body.preparedContract ?? null,
      status: body.status ?? body.turnStatus ?? null,
      message: typeof body.message === "string" ? body.message.slice(0, 500) : null,
      error: body.error ?? null,
    });
    await live.close();
    const afterTurn = await readState(sql);
    proof.afterTurn = {
      contract: afterTurn.contract,
      versions: afterTurn.versions,
      work: afterTurn.work,
      confirmation: afterTurn.confirmation,
      usage: afterTurn.usage.filter((row) => new Date(row.createdAt).getTime() >= started - 1000),
    };
    const sameContract =
      afterTurn.versions.length === before.versions.length &&
      afterTurn.contract?.fingerprint === before.contract?.fingerprint &&
      afterTurn.contract?.version === before.contract?.version;
    const confirmed =
      afterTurn.confirmation?.result === "unchanged_applicable" &&
      afterTurn.confirmation?.contractId === CONTRACT &&
      afterTurn.confirmation?.version === before.contract?.version &&
      afterTurn.confirmation?.fingerprint === before.contract?.fingerprint &&
      afterTurn.work?.revision > before.work?.revision;
    if (!response.ok() || !sameContract || !confirmed) {
      proof.stopped = "Confirmation absente ou contrat modifié. Aucun second tour LIVE.";
      await releaseIfOpen();
      return;
    }
    const ready = await page.request.post(
      `/api/projects/${PROJECT}/realization/contracts/${CONTRACT}/ready`,
      { data: {} },
    );
    const readyBody = await ready.json().catch(() => ({}));
    const listed = await page.request.get(`/api/projects/${PROJECT}/realization/contracts`);
    const listedBody = await listed.json();
    const current = (listedBody.contracts ?? []).find((row) => row.id === CONTRACT);
    proof.steps.push({
      name: "q2-ready",
      http: ready.status(),
      body: readyBody,
      qualificationRef: current?.qualificationRef ?? null,
      version: current?.version ?? null,
      fingerprint: current?.fingerprint ?? null,
    });
    if (!ready.ok() || !current?.qualificationRef || current.qualificationRef === q1Ref) {
      proof.stopped = "Q2 n'est pas une qualification distincte. Le Oui Q1 n'est pas envoyé.";
      await releaseIfOpen();
      return;
    }
    await page.getByTestId("d6-confirm-yes").click();
    await page.getByTestId("thread-nora-status").waitFor({ timeout: 20_000 });
    const refused = (await page.getByTestId("thread-nora-status").innerText()).trim();
    const afterRefusal = await readState(sql);
    const q1Attempt = afterRefusal.attempts.find((row) => !before.attempts.some((prior) => prior.id === row.id));
    proof.steps.push({
      name: "q1-yes-refused",
      message: refused,
      newAttempt: q1Attempt ?? null,
    });
    await page.screenshot({ path: path.join(OUT, "q1-yes-refused.png"), fullPage: false });
    if (q1Attempt?.status === "AUTHORIZED" || q1Attempt?.status === "COMPLETED" || q1Attempt?.status === "DISPATCHED") {
      proof.stopped = "Q1 a produit une autorisation. Q2 n'est pas lancé.";
      return;
    }
    await page.getByTestId("contract-viewer-close").click();
    await page.locator(`[data-ref-id="${CONTRACT}"]`).first().click();
    await page.locator(`[data-testid=contract-viewer][data-contract-id="${CONTRACT}"]`).waitFor();
    await page.getByTestId("contract-request-execute").click();
    await page.getByTestId("d6-confirm-launch").waitFor({ timeout: 15_000 });
    const q2Text = current?.qualificationRef ?? "";
    proof.steps.push({ name: "q2-sas", qualificationText: q2Text });
    await page.getByTestId("d6-confirm-yes").click();
    await page.getByTestId("thread-nora-status").waitFor({ timeout: 20_000 });
    const accepted = (await page.getByTestId("thread-nora-status").innerText()).trim();
    const finalState = await readState(sql);
    const created = finalState.attempts.filter((row) => !before.attempts.some((prior) => prior.id === row.id));
    proof.steps.push({ name: "q2-yes", message: accepted, attempts: created });
    proof.final = {
      contract: finalState.contract,
      versions: finalState.versions,
      attempts: created,
    };
    await page.screenshot({ path: path.join(OUT, "q2-decision.png"), fullPage: false });
  } finally {
    fs.writeFileSync(path.join(OUT, "q1-q2-authority.json"), JSON.stringify(proof, null, 2));
    console.log(JSON.stringify(proof, null, 2));
    await sql.end();
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
