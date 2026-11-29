# Review Pack FULL — Cycle 3, qualification UX

Verdict : NOT READY

Le produit publié reste 5254c2f07288a73c2028c7dc9cc1d082539fcd1e. Il n'est pas republié. Le lot 2 n'est pas ouvert. DEV sert le build RaOgPmbhk6GJipWGsRzcQ sur 127.0.0.1:3100, en SCRIPTED, avec la racine isolée /tmp/sfia-next-contract-qualification-ws. .env.local n'a pas été modifié et contient toujours le mode LIVE : seul le processus lancé avec env -i impose SCRIPTED.

## Pourquoi ce n'est pas une sortie

La campagne historique proj_94c48d63-7490-43a1-aa5d-0b516820eda5 n'a aucune référence de contrat dans la conversation Nora. Les boutons « Consulter » visibles pointent vers des documents. Le produit n'ouvre la visionneuse depuis Travail que par une référence de kind contract. 12.02 et 12.15 dans la disposition 50/50 de Travail ne peuvent donc pas être exercés sans inventer un lien ou appeler Nora. Cette campagne n'a pas été mutée.

12.16 et la version conservée ont été exercés depuis Exécution, pas depuis Travail. Le sas 12.03 a été exercé sur un contrat distinct, pas sur la campagne historique.

## Cause de la capture 12.01 précédente

L'écran « Chargement du contexte projet » porte data-testid=project-load-state avec data-project-load-state=loading. L'ancien script attendait ce repère, donc il photographiait le chargement. La session et les API répondaient déjà : la surface Exécution venait de se charger dans le même navigateur. Le script attend maintenant data-project-load-state=ready, la disparition de data-unavailable-kind=loading, puis le fil Nora. Aucun délai arbitraire.

La nouvelle capture 12.01 fait 1680×970, DPR 1, loadingLeft 0. Elle montre la conversation du projet, ses documents consultables et le contexte. Elle ne montre pas de référence de contrat. SHA-256 27971d90802436338d4044736342aa96353711cabd154a9433733bba103328bc.

## États exercés

Toutes les images sont des PNG Playwright 1680×970, deviceScaleFactor 1, sans redimensionnement. Dossier : projects/sfia-studio-next/construction/evidence/realization-contract-ux/runtime/calibrated/.

| État | Résultat | Preuve |
| --- | --- | --- |
| 12.01 Préparation Nora | Conversation chargée, aucun lien de contrat | 12.01-travail.png, 27971d90… |
| 12.02 Visionneuse 50/50 | Non exercé depuis Travail | aucune référence contract |
| 12.03 Sas | Oui, Non et Annuler visibles, simulation annoncée | 12.03-authorization.png, fixture proj_0c650c93 |
| 12.04 Exécution | Cinq rectangles extérieurs à 0 CSS px | 12.04-execution.png, f23be17e… |
| 12.05 Inspection | Mandat 596 et panneau 744 à 0 CSS px | 12.05-inspection.png, d838fd12… |
| 12.14 Instruction | Lecteur à droite, engagements masqués, hauteur 445 | 12.14-instruction.png, e540b541… |
| 12.15 Historique | Depuis Exécution : Lecture seule, 0 bouton Exécuter. Depuis Travail : impossible | 12.15-execution-historical.png, 25c722e3… |
| 12.16 Bloqué | Depuis Exécution : Non exécutable, 0 bouton Exécuter | 12.16-blocked.png, f82977f3… |

## Manifeste natif Figma

Fichier itgvCulInEnFY6DvgIegvP, page 1209:2. Cadre 1680×970. Aucune écriture Figma.

| Frame | Nœud | Géométrie retenue |
| --- | --- | --- |
| 12.01 | 1210:233 | rail 246 ; conversation et contexte sous le bandeau, hauteur 688 |
| 12.02 | 1211:117 | deux panneaux 50/50, y 166, hauteur 688, conversation 666, visionneuse 674, écart 18 |
| 12.03 | 1211:676 | même partage, plus le sas Oui / Non |
| 12.04 | 1211:277 | rail 0,0,246,970 ; bandeau 246,0,1434,70 ; identité 284,100,1358,118 ; liste 284,236,553,688 ; détail 855,236,787,688 |
| 12.05 | 1211:424 | mandat 284,236,596,688 ; contrat 898,236,744,688 |
| 12.14 | 1250:815 | même partage que 12.05 ; liste de clauses haute de 445 |
| 12.15 | 1517:1173 | Travail 50/50, Exécuter absent, Lecture seule |
| 12.16 | 1517:1255 | Travail 50/50, Exécuter absent, Non exécutable |

Rails distincts : personnel 246, projet 246, conversation 240, inspection 244. Le produit ne force pas une seule largeur.

## Mesures runtime

12.04, reprises et identiques :

- studio-rail 0,0,246,970
- project-space-header 246,0,1434,70
- execution-split 284,236,1358,688
- realization-attempts 284,236,553,688
- execution-detail 855,236,787,688

Éléments internes de 12.04, mesurés et non retirés de la liste :

- titre de surface 284,121, 33 px, graisse 700, interligne 40
- filtre 305,300,252×42, texte 12 px
- carte de contrat 305,378,411×62
- situation 876,454,745×129
- action Consulter le contrat 891,514,179×42, graisse 600

Ces éléments internes n'ont pas de rectangle contractuel plus fin que le cadre déjà retenu. Ils ne sont pas déclarés à 0 CSS px contre une cote interne absente. Les cinq rectangles extérieurs restent le contrat tenu, à 0 CSS px.

12.05 :

- execution-mandate 284,236,596,688
- execution-detail 898,236,744,688
- écart 898 − (284 + 596) = 18

Les deux panneaux sont à 0 CSS px. La visionneuse interne est à 919,261,702×646 : c'est le contenu dans le panneau de 744, pas un second rectangle de structure.

12.14 : la zone d'instruction fait 445 px de haut, comme la liste native. Largeur interne 634 dans le panneau de 744. Les engagements et les volets sont masqués pendant la lecture. Le texte lisible remplace chaque D4:document:… par « Document de référence — titre indisponible ». Le texte canonique exact reste dans le détail « Texte canonique exact ».

## Dates

Les quatre contrats historiques ont createdAt les 29 novembre 2026 entre 18:29 et 18:32 UTC. La date est bien renvoyée par GET /realization/contracts et affichée par les filtres « Date : Toutes », « Date : 30 derniers jours » et « Date : Antérieures ». « Antérieures » est vide parce que les quatre dates ont moins de 30 jours, pas parce que la date est absente.

## Robustesse

Le bandeau de réalisation garde 688 px à la taille de référence. La scène a overflow:auto, donc une fenêtre plus basse peut atteindre le bas des panneaux. Le dépliage des interventions et des contrats est un details conservé par l'état local : la version en préparation était repliée, le script a ouvert son résumé, puis la version. Sélectionner « Simulation · Réalisation refusée » ouvre la situation de cette tentative : « Réalisation refusée. Aucune réalisation n'a été lancée. » La situation du contrat, elle, dit qu'un refus a été enregistré puis qu'une réalisation a été engagée. La surface Projet n'a pas data-realization-layout. Publication partage cet attribut avec Exécution ; elle n'a pas été recapturée dans cette passe.

## Autorité navigateur

Contrat distinct, fixture DEV déjà présente, zéro tentative avant l'exercice : proj_0c650c93-e450-4585-a55d-4bf117f5ef56, contrat tctr_29ed1d5d-623b-4015-8279-5859eab8a259. Révision cognitive 5 = provenance r5. Mode SCRIPTED. Aucun appel Nora. La campagne historique, proj_3f49152b et proj_6ec6ddcc n'ont pas été touchés.

Une première fixture, proj_93d7c21d, a refusé la préparation : HTTP 409, « Révision cognitive 10 ≠ provenance r5 — mandat non réactivé ». Le message principal est la phrase générique. Le motif exact est conservé dans « Motif exact ».

Sur le contrat dont la révision correspond :

- Préparation efx_52f525a6, sas ouvert.
- Libération HTTP 200, statut REQUIRES_REQUALIFICATION, decisionId null. La seconde libération est idempotente et réussit aussi. L'interface dit : « La consultation est fermée. Aucune décision n'a été enregistrée. » Ce n'est pas un échec.
- Refus : efx_2a50e23c CANCELLED, decision dec_dbcca1d6, une autorisation, aucun dispatch. Texte : « Vous avez refusé cette réalisation. Aucune action n'a été lancée. »
- Oui périmé : authorize avec une empreinte fausse sur efx_f319f18a retourne HTTP 409, « Empreinte inspectée ≠ tentative — relire le contrat ». Aucun dispatch.
- Nouvelle décision : le Oui suivant, empreinte courante, termine efx_f319f18a en COMPLETED, decision dec_a85f796b, un objet dispatch SCRIPTED, limites SCRIPTED_MODE et NO_REAL_SIDE_EFFECT. Le bouton Exécuter disparaît ensuite. Pas de second effet.
- Libération de cette tentative déjà décidée : HTTP 409, « Cette préparation a déjà reçu une décision ». Ce refus vient de la route réelle. Il n'existe pas de bouton qui relance cette libération, donc l'écran n'a pas eu à l'afficher pendant le clic.

Les trois tentatives finales sont SCRIPTED : COMPLETED, REQUIRES_REQUALIFICATION, CANCELLED.

## Tests

La suite de présentation a été rejouée : 4 PASS. Les services d'autorité n'ont pas été modifiés. Les 40 PASS précédents restent la dernière exécution complète des suites d'autorité, de dispatch et de continuité. Le build de production passe. Les avertissements de lint présents avant ce cycle sont inchangés.

## Arbitrage

Il n'est pas demandé de trancher un choix de conception. L'obstacle restant est factuel : la conversation historique ne contient pas de référence de contrat, et créer un projet pour en obtenir une déclenche une qualification initiale qui appelle Nora. Les deux sont hors du mandat. La visionneuse, le sas, la version conservée et le contrat bloqué sont exercés par les routes réelles là où l'interface les expose.

## Scripts

Les deux scripts sont non suivis. Ils sont reproduits intégralement.

### page12-viewport-capture.mjs

```javascript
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

  await shot("12.04-execution");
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
  const consult = page.getByTestId("contract-consult");
  if (await consult.isVisible().catch(() => false)) {
    await consult.click();
    await page.getByTestId("contract-viewer").waitFor({ timeout: 10_000 });
    await page.getByTestId("execution-mandate").waitFor({ timeout: 10_000 });
    await shot("12.05-inspection");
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
      await shot("12.14-instruction");
      shots[shots.length - 1].boxes = await boxes([
        "[data-testid=contract-instruction]",
        "[data-testid=contract-instruction-full]",
      ]);
    }
  }
  await page.getByTestId("execution-back-to-interventions").click();
  await page.locator("[data-situation=contract]").waitFor({ timeout: 5_000 });
  const attempt = page.locator("[data-testid^=attempt-row-]").first();
  if (await attempt.isVisible().catch(() => false)) {
    await attempt.click();
    await page.locator("[data-situation=attempt]").waitFor({ timeout: 5_000 });
    const attemptText = await page.locator("[data-situation=attempt] .fig-cv-meta").innerText();
    await attempt.locator("xpath=ancestor::li[2]/button").click();
    await page.locator("[data-situation=contract]").waitFor({ timeout: 5_000 });
    shots.push({ name: "attempt-situation", text: attemptText });
  }
  const historicalButton = page.locator("[data-historical='1']").first();
  if (await historicalButton.count()) {
    if (!(await historicalButton.isVisible().catch(() => false))) {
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
  await page.locator("[data-testid=nora-thread] article, [data-testid=nora-first-empty]").first().waitFor({ timeout: 30_000 });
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
    ]);
    shots[shots.length - 1].contractId = currentRef.id;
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
  const reportContracts = contracts.map((contract) => ({
    id: contract.id,
    contractKey: contract.contractKey,
    version: contract.version,
    status: contract.status,
    createdAt: contract.createdAt ?? null,
  }));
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

```

### page12-authority-browser.mjs

```javascript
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
  await page.getByTestId("d6-confirm-cancel").click();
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

```
