Revue ChatGPT — confirmation Exécuter

Date : 07/12/2026 17:30 CET.
Mandat Morris : rétablir Exécuter et la confirmation Oui/Non. Ne pas remettre en cause la simplification de la délégation. Ne pas modifier le contrat V1. Ne pas enregistrer de refus à la place de Morris.

Git Truth
Branche fix/next-contract-reliability-experience.
Base aa67009e62a2d73f75d04a8fa2ad089617597da5.
Candidat db69c4e39a87b8b9f06b7c99bb48d4e849fcb5a6. Parent aa67009e.
Poussée fast-forward vérifiée.
Arbre 15fcb949466af4133a745839f8c0867280c5b040.
Arbre web 4a71234adc041b538be5dc78e6e6c83abc05e67d.
Arbre web/src 54ceda9c2222a4ac875023576586def202287f2e.
origin/main 48314eb3f66ce4df7d1b7736196da12d78991cce.
RECETTE d73083369d622f2b01e1cd879d8fe8a784e7c33f.
Handoff précédent 670ec66f52e7638d362a5c5c34ecbe2715b97970, blob 420ea6f8daf5b8b73e3021f5b5a497f0a431dedf.

Cause racine
Contrat V1 tctr_9781d6d5-bcb4-4432-8adb-2c2c44955c71, version 1, statut DRAFT, empreinte début 4fccf318ae3d, obligations non bloquantes, gitEffect none, aucune tentative Cursor. Lecture seule. Aucune écriture sur ce contrat.
La préparation appelle resolveCursorWorkspace. SFIA_CURSOR_WORKSPACE_ROOT vaut /tmp/sfia-c12-cursor-live-ws. Ce répertoire était absent. L'appel lève INVALID_REQUEST « Racine workspace Cursor absente » avant toute tentative.
Dans la conversation, prepareTravailD6 écrivait le message dans l'état status, qui n'est affiché nulle part. Le bouton redevenait actif. Aucune confirmation. Aucun dispatch.
Sur Exécution, la même erreur était déjà écrite dans la barre du haut. Elle est maintenant aussi à côté du bouton.

Correction
ContractViewer affiche actionNotice à côté d'Exécuter.
La conversation et Exécution y placent l'échec de préparation et le refus.
Le répertoire configuré a été recréé en 0700 au moment de la livraison. Aucun nouveau contrôle de périmètre. Aucune réécriture du contrat V1.

Runtime DEV
http://127.0.0.1:3100
SHA db69c4e39a87b8b9f06b7c99bb48d4e849fcb5a6
BUILD_ID KyN8QyAYsWktvmSL5TWaO
PID 3819
cwd /Users/morris/Projects/sfia-wt-next-dev-db69c4e3/projects/sfia-studio-next/web
Modes cursor=LIVE github=REAL lane=DEV
Sessions de test 0/0. Login 200. Portefeuille 401.
localhost:3100 ramène vers 127.0.0.1:3100.
RECETTE PID 49313, build 9wEaE4oJwCrvn1ofMhYSS, login 200.
Rollback code : arrêter 3819 et servir /Users/morris/Projects/sfia-wt-next-dev-aa67009e, SHA aa67009e, build rse6lehsddanDs0-7l0qm.
Rollback configuration : le répertoire /tmp/sfia-c12-cursor-live-ws peut être retiré. La préparation redevient alors impossible et le message est visible.

Preuve navigateur
Serveur isolé 127.0.0.1:3101, base sfia_next_e2e recréée, STUDIO_DEV_TEST_LOGIN=1 seulement sur ce serveur, Cursor SCRIPTED, workspace /tmp/sfia-e2e-cursor-ws-confirm.
Playwright tests/e2e/execution-confirmation-flow.spec.ts : 1 passed.
Captures locales, non publiées dans Git :
01 erreur visible « L'espace de travail nécessaire à cette réalisation n'est pas disponible pour le moment. », pas de dialogue, pas de dispatch.
02 dialogue « Lancer cette réalisation ? » avec Non et Oui, pas de dispatch.
03 « Vous avez refusé cette réalisation. Aucune action n'a été lancée. »
04 après actualisation, le refus reste et le contrat aussi.
Puis une seconde préparation, une mission qui nomme un dépôt sans GitHub App, et un Oui dont la réponse de préparation est SCRIPTED.
Le contrat V1 de Morris n'a toujours aucune tentative.

Réserves
Le Oui du test isolé est un transport substitué. Le Oui sur le DEV servi lancerait Cursor LIVE. Morris peut s'arrêter au dialogue, ou choisir Non.
N06 non autorisé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

Reprise Morris
Ouvrir le contrat V1 sur http://127.0.0.1:3100 et cliquer Exécuter. Le dialogue Oui/Non doit apparaître. Non enregistre le refus et ne lance rien. Oui transmettrait réellement à Cursor.

Diff aa67009e..db69c4e3
diff --git a/projects/sfia-studio-next/construction/as-built/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/as-built/ml5-as-built-cursor-realization.md
index 1e75bea5..b894b233 100644
--- a/projects/sfia-studio-next/construction/as-built/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/as-built/ml5-as-built-cursor-realization.md
@@ -10,6 +10,8 @@ La dernière revue confirme retrait du gate C5 et armement SDK, pas de nouveau m



+> **As-built — 07/12/2026, confirmation.** Un échec de préparation n'est plus silencieux : la phrase est affichée à côté d'Exécuter, dans la conversation et dans Exécution. L'absence du répertoire configuré `SFIA_CURSOR_WORKSPACE_ROOT` empêche la confirmation et n'est pas un refus de périmètre. Le contrat historique n'est pas réécrit.
+
 > **As-built — 07/12/2026.** Arbitrage Morris : le contrat inspecté est la référence unique de la réalisation déléguée. Studio ne requalifie plus son périmètre Git ou local, n'exige plus une application GitHub ni un rattachement pour Cursor, et n'ajoute plus d'opérations de publication. La décision humaine, l'empreinte, le STOP et l'envoi exact restent. Les lectures Git natives restent sous l'autorité D9. Les lignes historiques ci-dessous qui décrivent un préflight ou un mandat Git de Cursor sont datées.

 > **As-built — 06/12/2026.** Le parcours nominal ne consulte plus `evaluateRealQualificationGate` ni `SFIA_C5_QUALIFICATION_SDK`. Une préparation LIVE n'exige ni lane DEV, ni dépôt imposé, ni identité de campagne. Le préflight MCP ne bloque plus l'envoi. `assertCurrentCursorAuthority`, la version, l'empreinte, le STOP et le mode effectif restent. Les paragraphes historiques ci-dessous décrivent le gate retiré. Une absence réelle de clé SDK reste `CURSOR_SDK_UNAVAILABLE`.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/suivi-remediation-disponibilite-autorite-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/suivi-remediation-disponibilite-autorite-realisation.md
index 8e2c79ec..a6769bbb 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/suivi-remediation-disponibilite-autorite-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/suivi-remediation-disponibilite-autorite-realisation.md
@@ -2,6 +2,10 @@

 Date : 07/12/2026. Version 0.3. Document opérationnel, non normatif.

+## Confirmation Exécuter — 07/12/2026
+
+Le bouton Exécuter du contrat V1 `tctr_9781d6d5-bcb4-4432-8adb-2c2c44955c71` ne montrait pas Oui/Non. Le contrat reste en `DRAFT`, empreinte inchangée, sans tentative Cursor, et ses obligations ne bloquent pas. La préparation échoue parce que `SFIA_CURSOR_WORKSPACE_ROOT` (`/tmp/sfia-c12-cursor-live-ws`) est absent. Dans la conversation, le message était écrit dans un état jamais affiché. Il est maintenant montré à côté du bouton. Le répertoire configuré est rétabli au moment de la livraison DEV. Aucun refus n'a été enregistré sur ce contrat.
+
 ## Délégation Cursor — arbitrage Morris du 07/12/2026

 Le contrat inspecté et autorisé par le Pilote est la référence de réalisation. Studio ne résout plus un second mandat Git ou local pour Cursor. Le périmètre indiqué par Nora est conservé tel quel : aucun dépôt n'est substitué, et `create_branch`, `commit` ou `push` ne sont plus ajoutés. La préparation, la confirmation et l'envoi ne consultent plus le rattachement D9, l'application GitHub, la branche, l'origine, le SHA de base ni un préflight de workspace. L'écran n'affiche plus « Le mandat Git de cette version n'est plus applicable. »
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 56cc3b4a..2320cebd 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,10 @@
-## ÉTAT COURANT — 07/12/2026 — délégation Cursor simplifiée
+## ÉTAT COURANT — 07/12/2026 — confirmation Exécuter
+
+Base immédiate `aa67009e62a2d73f75d04a8fa2ad089617597da5`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE.
+
+Le clic Exécuter affiche l'erreur de préparation à côté du bouton, puis la confirmation Oui/Non lorsque l'espace de travail configuré est disponible. Le contrat V1 Markdown n'est pas modifié. RECETTE n'est pas modifiée.
+
+## Checkpoint — 07/12/2026 — délégation Cursor simplifiée

 Base immédiate `4a6a5df5c747b8ee205ee7b4369fba4813e322f4`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE.

diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index a34e85e5..483acf19 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -411,6 +411,7 @@ export default function ProjectPage() {
   const [travailD6Origin, setTravailD6Origin] = useState<"fresh" | "resume" | null>(null);
   const [travailD6Mode, setTravailD6Mode] = useState<string | null>(null);
   const [travailD6Busy, setTravailD6Busy] = useState(false);
+  const [contractActionNotice, setContractActionNotice] = useState("");
   const [contractAttempts, setContractAttempts] = useState<DecisionAttempt[]>([]);
   useEffect(() => {
     if (!contractViewer) {
@@ -1211,7 +1212,7 @@ export default function ProjectPage() {
     if (!contractViewer || !contractStatusAdmitsExecution(contractViewer.status ?? "") || contractViewer.historical) return;
     if (contractLaunchBlocked(contractViewer)) return;
     setTravailD6Busy(true);
-    setStatus("");
+    setContractActionNotice("");
     try {
       const correlationKey = `ml5-travail-${contractViewer.contractId}-${Date.now()}`;
       const res = await fetch(
@@ -1234,12 +1235,15 @@ export default function ProjectPage() {
         plan?: { effectProviderMode?: string | null };
       };
       if (!res.ok || !j.attemptId) {
-        setStatus(pilotRealizationMessage(j.message ?? j.error));
+        setContractActionNotice(pilotRealizationMessage(j.message ?? j.error));
         return;
       }
+      setContractActionNotice("");
       setTravailD6AttemptId(j.attemptId);
       setTravailD6Origin("fresh");
       setTravailD6Mode(j.plan?.effectProviderMode ?? null);
+    } catch {
+      setContractActionNotice(pilotRealizationMessage(""));
     } finally {
       setTravailD6Busy(false);
     }
@@ -1319,7 +1323,7 @@ export default function ProjectPage() {
         decisionId?: string;
         status?: string;
       };
-      setStatus(
+      setContractActionNotice(
         auth.ok
           ? authorizationOutcome({ refused: true })
           : pilotRealizationMessage(aj.message ?? aj.error),
@@ -3993,6 +3997,7 @@ export default function ProjectPage() {
                 onClose={() => {
                   setContractViewer(null);
                   setContractInstructionExpanded(false);
+                  setContractActionNotice("");
                   setTravailD6AttemptId(null);
                   setTravailD6Origin(null);
                   setTravailD6Mode(null);
@@ -4053,6 +4058,7 @@ export default function ProjectPage() {
                 executeDisabled={
                   travailD6Busy || !contractStatusAdmitsExecution(contractViewer.status ?? "")
                 }
+                actionNotice={contractActionNotice}
               />
             ) : viewer ? (
               <TravailViewer
diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index ebf1f1b7..f36abce5 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -122,6 +122,8 @@ export function ContractViewer(props: {
   onRequestExecute?: () => void;
   requestLabel?: string;
   executeDisabled?: boolean;
+  /** Shown beside Exécuter. A failed preparation must not stay silent. */
+  actionNotice?: string | null;
   transmissionNote?: string;
 }) {
   const c = props.contract;
@@ -472,6 +474,11 @@ export function ContractViewer(props: {
           {c.qualificationRef ? <p>Référence de qualification {c.qualificationRef}</p> : null}
           <p>Identité {c.contractKey}</p>
         </details>
+        {props.actionNotice ? (
+          <p role="status" data-testid="contract-action-notice" className="fig-cv-footer-note">
+            {props.actionNotice}
+          </p>
+        ) : null}
         <div className="fig-cv-footer-actions">
           <button
             type="button"
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index d92853c2..53f202af 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -443,6 +443,7 @@ export function CursorRealizationSurface(props: {
   const [bilanTab, setBilanTab] = useState<BilanTab>(props.referencePreview?.tab ?? "synthese");
   const [status, setStatus] = useState("");
   const [statusExact, setStatusExact] = useState("");
+  const [executeNotice, setExecuteNotice] = useState("");
   function showPilot(raw: string | null | undefined, fallback?: string) {
     const shown = fallback ?? pilotRealizationMessage(raw);
     setStatus(shown);
@@ -662,6 +663,7 @@ export function CursorRealizationSurface(props: {
     setBusy(true);
     setStatus("");
     setStatusExact("");
+    setExecuteNotice("");
     try {
       const correlationKey = `ml5-${contract.id}-${Date.now()}`;
       const res = await fetch(`/api/projects/${props.projectId}/realization/attempts/prepare`, {
@@ -681,15 +683,22 @@ export function CursorRealizationSurface(props: {
         plan?: { effectProviderMode?: string | null };
       };
       if (!res.ok || !j.attemptId) {
+        const shown = pilotRealizationMessage(j.message ?? j.error);
         showPilot(j.message ?? j.error);
+        setExecuteNotice(shown);
         return;
       }
+      setExecuteNotice("");
       setPendingAttemptId(j.attemptId);
       setPendingOrigin("fresh");
       setPendingMode(j.plan?.effectProviderMode ?? null);
       setSelectedContract(contract);
       setConfirmOpen(true);
       await reload();
+    } catch {
+      const shown = pilotRealizationMessage("");
+      showPilot("");
+      setExecuteNotice(shown);
     } finally {
       setBusy(false);
     }
@@ -821,10 +830,14 @@ export function CursorRealizationSurface(props: {
         refused?: boolean;
       };
       if (!auth.ok) {
+        const shown = pilotRealizationMessage(aj.message ?? aj.error);
         showPilot(aj.message ?? aj.error);
+        setExecuteNotice(shown);
       } else {
+        const shown = authorizationOutcome({ refused: true });
         setStatusExact("");
-        setStatus(authorizationOutcome({ refused: true }));
+        setStatus(shown);
+        setExecuteNotice(shown);
       }
       setConfirmOpen(false);
       setPendingAttemptId(null);
@@ -1505,6 +1518,11 @@ export function CursorRealizationSurface(props: {
                   !selectedIsHistorical ? (
                     <p data-testid="execution-not-applicable">{launchBlock}</p>
                   ) : null}
+                  {executeNotice ? (
+                    <p role="status" data-testid="execution-action-notice" className="fig-cv-meta">
+                      {executeNotice}
+                    </p>
+                  ) : null}
                   {selectedExecutable ? (
                     <button
                       type="button"
@@ -1840,6 +1858,7 @@ export function CursorRealizationSurface(props: {
                   }
                   requestLabel={resumeDecision ? "Reprendre la décision" : "Exécuter"}
                   executeDisabled={busy || (!selectedExecutable && !resumeDecision)}
+                  actionNotice={executeNotice}
                   transmissionNote={contractTransmissionNote(Boolean(resumeDecision))}
                 />
               </>
diff --git a/projects/sfia-studio-next/web/tests/e2e/execution-confirmation-flow.spec.ts b/projects/sfia-studio-next/web/tests/e2e/execution-confirmation-flow.spec.ts
new file mode 100644
index 00000000..190e9e1d
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/e2e/execution-confirmation-flow.spec.ts
@@ -0,0 +1,248 @@
+import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
+import fs from "node:fs";
+import path from "node:path";
+
+/**
+ * Isolated :3101. Test login stays off on the nominal DEV :3100.
+ * Oui is exercised only after the prepare response says SCRIPTED.
+ */
+
+const ART = path.join("tests/e2e/artifacts/execution-confirmation");
+
+function contractBody(git: boolean) {
+  return {
+    title: git ? "Mission avec depot indique" : "Corpus markdown local",
+    engagements: {
+      willDo: "Produire le resultat demande",
+      willNotDo: "Ne pas elargir le perimetre",
+      expectedResult: "Un resultat verifiable",
+      pilotControl: "Le Pilote decide",
+    },
+    volets: {
+      mission: git ? "Consulter le depot indique" : "Produire un corpus local",
+      perimeter: "Perimetre du contrat",
+      capabilitiesAuthority: "Cursor",
+      stopConditions: "STOP",
+      proofsSources: "Preuves du contrat",
+      integrity: "Empreinte",
+    },
+    instructionText: "Instruction technique assez longue pour le contrat de qualification.",
+    risks: ["reserve"],
+    exclusions: ["hors perimetre"],
+    acceptance: { criteria: ["critere present"], expectedProofs: ["preuve attendue"] },
+    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: ["lire"], permissionsNeeded: [] },
+    stopConditions: ["STOP"],
+    reversibilityLimits: ["pas de rollback automatique"],
+    gitScope: git
+      ? {
+          required: true,
+          gitEffect: "read",
+          repositoryFullName: "exemple/depot",
+          businessMutation: false,
+        }
+      : { required: false, gitEffect: "none", businessMutation: false },
+  };
+}
+
+async function login(page: Page) {
+  await page.goto("/login");
+  await page.getByRole("button", { name: "Pilote A (DEV)" }).click();
+  await page.waitForURL("**/portfolio");
+}
+
+async function createProject(request: APIRequestContext) {
+  const prep = await request.post("/api/preparations");
+  expect(prep.ok()).toBeTruthy();
+  const prepBody = (await prep.json()) as { preparationId: string; creationRevision: number };
+  const name = `Qualification execution ${Date.now()}`;
+  const patch = await request.patch(`/api/preparations/${prepBody.preparationId}`, {
+    data: {
+      previewName: name,
+      previewSummary: "Qualification isolee du parcours Executer.",
+      expectedCreationRevision: prepBody.creationRevision,
+    },
+  });
+  const patchRaw = await patch.text();
+  expect(patch.ok(), `${patch.status()} ${patchRaw.slice(0, 300)}`).toBeTruthy();
+  const patched = JSON.parse(patchRaw) as { creationRevision?: number; preparation?: { creationRevision?: number } };
+  const revision = patched.creationRevision ?? patched.preparation?.creationRevision ?? prepBody.creationRevision + 1;
+  const created = await request.post(`/api/preparations/${prepBody.preparationId}/create-project`, {
+    data: {
+      projectName: name,
+      expectedCreationRevision: revision,
+      idempotencyKey: `e2e-exec-${Date.now()}`,
+    },
+  });
+  const raw = await created.text();
+  expect(created.ok(), `${created.status()} ${raw.slice(0, 400)}`).toBeTruthy();
+  const body = JSON.parse(raw) as { projectId?: string };
+  expect(body.projectId).toBeTruthy();
+  return body.projectId!;
+}
+
+async function createContract(request: APIRequestContext, projectId: string, git: boolean) {
+  const res = await request.post(`/api/projects/${projectId}/realization/contracts`, {
+    data: { contractKey: `e2e-exec-${git ? "git" : "local"}-${Date.now()}`, body: contractBody(git) },
+  });
+  expect(res.ok(), await res.text()).toBeTruthy();
+  const body = (await res.json()) as { contractId?: string; id?: string; fingerprint?: string };
+  const contractId = body.contractId ?? body.id;
+  expect(contractId).toBeTruthy();
+  return { contractId: contractId!, fingerprint: body.fingerprint ?? "" };
+}
+
+test.describe("execution confirmation", () => {
+  test.beforeAll(() => {
+    fs.mkdirSync(ART, { recursive: true });
+  });
+
+  test("shows the decision, the refusal, a visible prepare error, and a scripted yes", async ({ page }) => {
+    test.setTimeout(180_000);
+    const dispatchCalls: string[] = [];
+    page.on("request", (req) => {
+      if (req.method() === "POST" && /\/realization\/attempts\/[^/]+\/dispatch$/.test(req.url())) {
+        dispatchCalls.push(req.url());
+      }
+    });
+
+    await login(page);
+    const projectId = await createProject(page.request);
+    const local = await createContract(page.request, projectId, false);
+    const before = await page.request.get(`/api/projects/${projectId}/realization/contracts`);
+    const beforeBody = (await before.json()) as { contracts: Array<{ id: string; fingerprint: string }> };
+    const stored = beforeBody.contracts.find((item) => item.id === local.contractId);
+    expect(stored?.fingerprint).toBeTruthy();
+
+    await page.route("**/realization/attempts/prepare", async (route) => {
+      if (route.request().method() !== "POST") {
+        await route.continue();
+        return;
+      }
+      await route.fulfill({
+        status: 400,
+        contentType: "application/json",
+        body: JSON.stringify({
+          error: "INVALID_REQUEST",
+          message: "Racine workspace Cursor absente",
+        }),
+      });
+    });
+
+    await page.goto(`/projects/${projectId}?surface=execution&contract=${local.contractId}`);
+    await page.getByTestId("contract-consult").click();
+    const execute = page.getByTestId("contract-request-execute");
+    await expect(execute).toBeVisible({ timeout: 30_000 });
+    await execute.click();
+    await expect(page.getByTestId("contract-action-notice")).toContainText(/espace de travail/i);
+    await expect(page.getByTestId("d6-confirm-launch")).toHaveCount(0);
+    await expect(execute).toBeEnabled();
+    expect(dispatchCalls).toEqual([]);
+    await page.screenshot({ path: path.join(ART, "01-prepare-error.png") });
+    await page.unroute("**/realization/attempts/prepare");
+
+    const prepareResponse = page.waitForResponse(
+      (res) => res.url().includes("/realization/attempts/prepare") && res.request().method() === "POST",
+    );
+    await execute.click();
+    const prepared = await prepareResponse;
+    expect(prepared.ok()).toBeTruthy();
+    const preparedBody = (await prepared.json()) as {
+      attemptId?: string;
+      plan?: { effectProviderMode?: string };
+    };
+    expect(preparedBody.attemptId).toBeTruthy();
+    expect(preparedBody.plan?.effectProviderMode).toBe("SCRIPTED");
+    await expect(page.getByTestId("d6-confirm-launch")).toBeVisible();
+    expect(dispatchCalls).toEqual([]);
+    await page.screenshot({ path: path.join(ART, "02-confirmation.png") });
+
+    const authorizeResponse = page.waitForResponse(
+      (res) => res.url().includes("/authorize") && res.request().method() === "POST",
+    );
+    await page.getByTestId("d6-confirm-no").click();
+    const refused = await authorizeResponse;
+    expect(refused.ok()).toBeTruthy();
+    const refusedPayload = refused.request().postDataJSON() as { confirmed?: boolean };
+    expect(refusedPayload.confirmed).toBe(false);
+    await expect(page.getByTestId("d6-confirm-launch")).toHaveCount(0);
+    await expect(page.getByTestId("contract-action-notice")).toContainText(/refusé/i);
+    expect(dispatchCalls).toEqual([]);
+    await page.screenshot({ path: path.join(ART, "03-refusal.png") });
+
+    const attempts = await page.request.get(`/api/projects/${projectId}/realization/attempts`);
+    const attemptBody = (await attempts.json()) as {
+      attempts: Array<{
+        attemptId: string;
+        status: string;
+        refused?: boolean;
+        live?: { runId?: string | null; sendRequestedAt?: string | null };
+      }>;
+    };
+    const first = attemptBody.attempts.find((item) => item.attemptId === preparedBody.attemptId);
+    expect(first?.status).toBe("CANCELLED");
+    expect(first?.refused).toBe(true);
+    expect(first?.live?.runId ?? null).toBeFalsy();
+    expect(first?.live?.sendRequestedAt ?? null).toBeFalsy();
+
+    await page.reload();
+    await expect(page.getByText("Un refus a été enregistré").first()).toBeVisible({ timeout: 30_000 });
+    await page.getByTestId("contract-consult").click();
+    await expect(page.getByTestId("contract-request-execute")).toBeVisible({ timeout: 30_000 });
+    const afterReload = await page.request.get(`/api/projects/${projectId}/realization/contracts`);
+    const afterBody = (await afterReload.json()) as { contracts: Array<{ id: string; fingerprint: string }> };
+    expect(afterBody.contracts.find((item) => item.id === local.contractId)?.fingerprint).toBe(stored?.fingerprint);
+    await page.screenshot({ path: path.join(ART, "04-persisted.png") });
+
+    const secondPrepare = page.waitForResponse(
+      (res) => res.url().includes("/realization/attempts/prepare") && res.request().method() === "POST",
+    );
+    await page.getByTestId("contract-request-execute").click();
+    const second = await secondPrepare;
+    expect(second.ok()).toBeTruthy();
+    const secondBody = (await second.json()) as { attemptId?: string };
+    expect(secondBody.attemptId).toBeTruthy();
+    expect(secondBody.attemptId).not.toBe(preparedBody.attemptId);
+    await expect(page.getByTestId("d6-confirm-launch")).toBeVisible();
+    await page.getByTestId("d6-confirm-no").click();
+    await expect(page.getByTestId("d6-confirm-launch")).toHaveCount(0);
+    const kept = await page.request.get(`/api/projects/${projectId}/realization/attempts`);
+    const keptBody = (await kept.json()) as { attempts: Array<{ attemptId: string; status: string }> };
+    expect(keptBody.attempts.some((item) => item.attemptId === preparedBody.attemptId && item.status === "CANCELLED")).toBe(
+      true,
+    );
+
+    const git = await createContract(page.request, projectId, true);
+    await page.goto(`/projects/${projectId}?surface=execution&contract=${git.contractId}`);
+    await expect(page.getByRole("heading", { name: "Mission avec depot indique" })).toBeVisible({ timeout: 30_000 });
+    await page.getByTestId("contract-consult").click();
+    await expect(page.getByTestId("contract-request-execute")).toBeVisible({ timeout: 30_000 });
+    await page.getByTestId("contract-request-execute").click();
+    await expect(page.getByTestId("d6-confirm-launch")).toBeVisible();
+    await page.screenshot({ path: path.join(ART, "05-git-confirmation.png") });
+    await page.getByTestId("d6-confirm-no").click();
+
+    const yesContract = await createContract(page.request, projectId, false);
+    await page.goto(`/projects/${projectId}?surface=execution&contract=${yesContract.contractId}`);
+    await expect(page.getByRole("heading", { name: "Corpus markdown local" }).last()).toBeVisible({ timeout: 30_000 });
+    await page.getByTestId("contract-consult").click();
+    const yesPrepare = page.waitForResponse(
+      (res) => res.url().includes("/realization/attempts/prepare") && res.request().method() === "POST",
+    );
+    await expect(page.getByTestId("contract-request-execute")).toBeVisible({ timeout: 30_000 });
+    await page.getByTestId("contract-request-execute").click();
+    const yesPrepared = await yesPrepare;
+    const yesPreparedBody = (await yesPrepared.json()) as { plan?: { effectProviderMode?: string } };
+    expect(yesPreparedBody.plan?.effectProviderMode).toBe("SCRIPTED");
+    const yesAuthorize = page.waitForResponse(
+      (res) => res.url().includes("/authorize") && res.request().method() === "POST",
+    );
+    await page.getByTestId("d6-confirm-yes").click();
+    const yes = await yesAuthorize;
+    const yesRequest = yes.request().postDataJSON() as { confirmed?: boolean };
+    expect(yesRequest.confirmed).toBe(true);
+    const yesBody = (await yes.json()) as { dispatch?: { status?: string } };
+    expect(yesBody.dispatch?.status).toBeTruthy();
+    expect(["COMPLETED", "DISPATCHED", "AUTHORIZED"]).toContain(yesBody.dispatch?.status);
+    await page.screenshot({ path: path.join(ART, "06-scripted-yes.png") });
+  });
+});
