import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

/**
 * Isolated :3101. Test login stays off on the nominal DEV :3100.
 * Oui is exercised only after the prepare response says SCRIPTED.
 */

const ART = path.join("tests/e2e/artifacts/execution-confirmation");

function contractBody(git: boolean) {
  return {
    title: git ? "Mission avec depot indique" : "Corpus markdown local",
    engagements: {
      willDo: "Produire le resultat demande",
      willNotDo: "Ne pas elargir le perimetre",
      expectedResult: "Un resultat verifiable",
      pilotControl: "Le Pilote decide",
    },
    volets: {
      mission: git ? "Consulter le depot indique" : "Produire un corpus local",
      perimeter: "Perimetre du contrat",
      capabilitiesAuthority: "Cursor",
      stopConditions: "STOP",
      proofsSources: "Preuves du contrat",
      integrity: "Empreinte",
    },
    instructionText: "Instruction technique assez longue pour le contrat de qualification.",
    risks: ["reserve"],
    exclusions: ["hors perimetre"],
    acceptance: { criteria: ["critere present"], expectedProofs: ["preuve attendue"] },
    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: ["lire"], permissionsNeeded: [] },
    stopConditions: ["STOP"],
    reversibilityLimits: ["pas de rollback automatique"],
    gitScope: git
      ? {
          required: true,
          gitEffect: "read",
          repositoryFullName: "exemple/depot",
          businessMutation: false,
        }
      : { required: false, gitEffect: "none", businessMutation: false },
  };
}

async function login(page: Page) {
  await page.goto("/login");
  await page.getByRole("button", { name: "Pilote A (DEV)" }).click();
  await page.waitForURL("**/portfolio");
}

async function createProject(request: APIRequestContext) {
  const prep = await request.post("/api/preparations");
  expect(prep.ok()).toBeTruthy();
  const prepBody = (await prep.json()) as { preparationId: string; creationRevision: number };
  const name = `Qualification execution ${Date.now()}`;
  const patch = await request.patch(`/api/preparations/${prepBody.preparationId}`, {
    data: {
      previewName: name,
      previewSummary: "Qualification isolee du parcours Executer.",
      expectedCreationRevision: prepBody.creationRevision,
    },
  });
  const patchRaw = await patch.text();
  expect(patch.ok(), `${patch.status()} ${patchRaw.slice(0, 300)}`).toBeTruthy();
  const patched = JSON.parse(patchRaw) as { creationRevision?: number; preparation?: { creationRevision?: number } };
  const revision = patched.creationRevision ?? patched.preparation?.creationRevision ?? prepBody.creationRevision + 1;
  const created = await request.post(`/api/preparations/${prepBody.preparationId}/create-project`, {
    data: {
      projectName: name,
      expectedCreationRevision: revision,
      idempotencyKey: `e2e-exec-${Date.now()}`,
    },
  });
  const raw = await created.text();
  expect(created.ok(), `${created.status()} ${raw.slice(0, 400)}`).toBeTruthy();
  const body = JSON.parse(raw) as { projectId?: string };
  expect(body.projectId).toBeTruthy();
  return body.projectId!;
}

async function createContract(request: APIRequestContext, projectId: string, git: boolean) {
  const res = await request.post(`/api/projects/${projectId}/realization/contracts`, {
    data: { contractKey: `e2e-exec-${git ? "git" : "local"}-${Date.now()}`, body: contractBody(git) },
  });
  expect(res.ok(), await res.text()).toBeTruthy();
  const body = (await res.json()) as { contractId?: string; id?: string; fingerprint?: string };
  const contractId = body.contractId ?? body.id;
  expect(contractId).toBeTruthy();
  return { contractId: contractId!, fingerprint: body.fingerprint ?? "" };
}

test.describe("execution confirmation", () => {
  test.beforeAll(() => {
    fs.mkdirSync(ART, { recursive: true });
  });

  test("shows the decision, the refusal, a visible prepare error, and a scripted yes", async ({ page }) => {
    test.setTimeout(180_000);
    const dispatchCalls: string[] = [];
    page.on("request", (req) => {
      if (req.method() === "POST" && /\/realization\/attempts\/[^/]+\/dispatch$/.test(req.url())) {
        dispatchCalls.push(req.url());
      }
    });

    await login(page);
    const projectId = await createProject(page.request);
    const local = await createContract(page.request, projectId, false);
    const before = await page.request.get(`/api/projects/${projectId}/realization/contracts`);
    const beforeBody = (await before.json()) as { contracts: Array<{ id: string; fingerprint: string }> };
    const stored = beforeBody.contracts.find((item) => item.id === local.contractId);
    expect(stored?.fingerprint).toBeTruthy();

    await page.route("**/realization/attempts/prepare", async (route) => {
      if (route.request().method() !== "POST") {
        await route.continue();
        return;
      }
      await route.fulfill({
        status: 400,
        contentType: "application/json",
        body: JSON.stringify({
          error: "INVALID_REQUEST",
          message: "Racine workspace Cursor absente",
        }),
      });
    });

    await page.goto(`/projects/${projectId}?surface=execution&contract=${local.contractId}`);
    await page.getByTestId("contract-consult").click();
    const execute = page.getByTestId("contract-request-execute");
    await expect(execute).toBeVisible({ timeout: 30_000 });
    await execute.click();
    await expect(page.getByTestId("contract-action-notice")).toContainText(/espace de travail/i);
    await expect(page.getByTestId("d6-confirm-launch")).toHaveCount(0);
    await expect(execute).toBeEnabled();
    expect(dispatchCalls).toEqual([]);
    await page.screenshot({ path: path.join(ART, "01-prepare-error.png") });
    await page.unroute("**/realization/attempts/prepare");

    const prepareResponse = page.waitForResponse(
      (res) => res.url().includes("/realization/attempts/prepare") && res.request().method() === "POST",
    );
    await execute.click();
    const prepared = await prepareResponse;
    expect(prepared.ok()).toBeTruthy();
    const preparedBody = (await prepared.json()) as {
      attemptId?: string;
      plan?: { effectProviderMode?: string };
    };
    expect(preparedBody.attemptId).toBeTruthy();
    expect(preparedBody.plan?.effectProviderMode).toBe("SCRIPTED");
    await expect(page.getByTestId("d6-confirm-launch")).toBeVisible();
    expect(dispatchCalls).toEqual([]);
    await page.screenshot({ path: path.join(ART, "02-confirmation.png") });

    const authorizeResponse = page.waitForResponse(
      (res) => res.url().includes("/authorize") && res.request().method() === "POST",
    );
    await page.getByTestId("d6-confirm-no").click();
    const refused = await authorizeResponse;
    expect(refused.ok()).toBeTruthy();
    const refusedPayload = refused.request().postDataJSON() as { confirmed?: boolean };
    expect(refusedPayload.confirmed).toBe(false);
    await expect(page.getByTestId("d6-confirm-launch")).toHaveCount(0);
    await expect(page.getByTestId("contract-action-notice")).toContainText(/refusé/i);
    expect(dispatchCalls).toEqual([]);
    await page.screenshot({ path: path.join(ART, "03-refusal.png") });

    const attempts = await page.request.get(`/api/projects/${projectId}/realization/attempts`);
    const attemptBody = (await attempts.json()) as {
      attempts: Array<{
        attemptId: string;
        status: string;
        refused?: boolean;
        live?: { runId?: string | null; sendRequestedAt?: string | null };
      }>;
    };
    const first = attemptBody.attempts.find((item) => item.attemptId === preparedBody.attemptId);
    expect(first?.status).toBe("CANCELLED");
    expect(first?.refused).toBe(true);
    expect(first?.live?.runId ?? null).toBeFalsy();
    expect(first?.live?.sendRequestedAt ?? null).toBeFalsy();

    await page.reload();
    await expect(page.getByText("Un refus a été enregistré").first()).toBeVisible({ timeout: 30_000 });
    await page.getByTestId("contract-consult").click();
    await expect(page.getByTestId("contract-request-execute")).toBeVisible({ timeout: 30_000 });
    const afterReload = await page.request.get(`/api/projects/${projectId}/realization/contracts`);
    const afterBody = (await afterReload.json()) as { contracts: Array<{ id: string; fingerprint: string }> };
    expect(afterBody.contracts.find((item) => item.id === local.contractId)?.fingerprint).toBe(stored?.fingerprint);
    await page.screenshot({ path: path.join(ART, "04-persisted.png") });

    const secondPrepare = page.waitForResponse(
      (res) => res.url().includes("/realization/attempts/prepare") && res.request().method() === "POST",
    );
    await page.getByTestId("contract-request-execute").click();
    const second = await secondPrepare;
    expect(second.ok()).toBeTruthy();
    const secondBody = (await second.json()) as { attemptId?: string };
    expect(secondBody.attemptId).toBeTruthy();
    expect(secondBody.attemptId).not.toBe(preparedBody.attemptId);
    await expect(page.getByTestId("d6-confirm-launch")).toBeVisible();
    await page.getByTestId("d6-confirm-no").click();
    await expect(page.getByTestId("d6-confirm-launch")).toHaveCount(0);
    const kept = await page.request.get(`/api/projects/${projectId}/realization/attempts`);
    const keptBody = (await kept.json()) as { attempts: Array<{ attemptId: string; status: string }> };
    expect(keptBody.attempts.some((item) => item.attemptId === preparedBody.attemptId && item.status === "CANCELLED")).toBe(
      true,
    );

    const git = await createContract(page.request, projectId, true);
    await page.goto(`/projects/${projectId}?surface=execution&contract=${git.contractId}`);
    await expect(page.getByRole("heading", { name: "Mission avec depot indique" })).toBeVisible({ timeout: 30_000 });
    await page.getByTestId("contract-consult").click();
    await expect(page.getByTestId("contract-request-execute")).toBeVisible({ timeout: 30_000 });
    await page.getByTestId("contract-request-execute").click();
    await expect(page.getByTestId("d6-confirm-launch")).toBeVisible();
    await page.screenshot({ path: path.join(ART, "05-git-confirmation.png") });
    await page.getByTestId("d6-confirm-no").click();

    const yesContract = await createContract(page.request, projectId, false);
    await page.goto(`/projects/${projectId}?surface=execution&contract=${yesContract.contractId}`);
    await expect(page.getByRole("heading", { name: "Corpus markdown local" }).last()).toBeVisible({ timeout: 30_000 });
    await page.getByTestId("contract-consult").click();
    const yesPrepare = page.waitForResponse(
      (res) => res.url().includes("/realization/attempts/prepare") && res.request().method() === "POST",
    );
    await expect(page.getByTestId("contract-request-execute")).toBeVisible({ timeout: 30_000 });
    await page.getByTestId("contract-request-execute").click();
    const yesPrepared = await yesPrepare;
    const yesPreparedBody = (await yesPrepared.json()) as { plan?: { effectProviderMode?: string } };
    expect(yesPreparedBody.plan?.effectProviderMode).toBe("SCRIPTED");
    const yesAuthorize = page.waitForResponse(
      (res) => res.url().includes("/authorize") && res.request().method() === "POST",
    );
    await page.getByTestId("d6-confirm-yes").click();
    const yes = await yesAuthorize;
    const yesRequest = yes.request().postDataJSON() as { confirmed?: boolean };
    expect(yesRequest.confirmed).toBe(true);
    const yesBody = (await yes.json()) as { dispatch?: { status?: string } };
    expect(yesBody.dispatch?.status).toBeTruthy();
    expect(["COMPLETED", "DISPATCHED", "AUTHORIZED"]).toContain(yesBody.dispatch?.status);
    await page.screenshot({ path: path.join(ART, "06-scripted-yes.png") });
  });
});
