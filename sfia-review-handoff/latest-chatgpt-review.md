# Review Pack FULL — Cohérence de trajectoire et défilement du suivi

Date : 2027-01-02 17:50 CET
Cycle : 08 — Delivery / Implémentation
Typologie : RUN / Correctif
Profil : Standard
Mandat : D3
Trajectoire : R6 — Préparation de la qualification finale
Méthode : SFIA v2.6
Review Pack : FULL
Review Handoff engineering : required / publish-in-cycle
ENV-01 : REQUIRED
Product Versioning : REQUIRED, PATCH — NO RELEASE
Modèle demandé : non spécifié autrement que le cycle Standard
Modèle réellement utilisé : Grok 4.7
Effort demandé : non spécifié
Effort attesté : non attesté
Handoff précédent régularisé : `358da0f811173b788e1e9240fcfcd78fa9d66c02`
Handoff R08 initial incomplet : `f4649e1a79dee9caa7cb5d25dde3b6439d24b940`

## Verdict

READY FOR MORRIS TARGETED CORRECTIVE RECETTE
— TRAJECTORY CONSISTENCY AND EXECUTION SCROLL
— CANDIDATE DELIVERED TO DEV AND RECETTE.

R08 PENDING. NOT PASS. NOT EXECUTED IN THIS CYCLE.
TWO-ACCOUNT REAL QUALIFICATION NOT FULLY PROVEN.
R6 QUALIFICATION PREPARATION. R6 NOT CLOSED.
NO PROJECT PUSH. NO PR. NO MERGE. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## 1. Git Truth Check

| Contrôle | Observé |
| --- | --- |
| Dépôt | `mcleland147/sfia-workspace` |
| origin/main | `faa0c1c93047834b6ba301964efa7be4bdc1a65d` |
| Candidat R08 construction | `2a3da20373b230337be4c04285e42b6926ee31bb` |
| HEAD documentaire R08 | `0735a6fa2659bf5c35c9c91b170d23a9d0a241f4` |
| Arbre web R08 | `5ad21611061aaecdc720db52d5099342cf4d3c61` |
| Worktree cumulatif | `/Users/morris/Projects/sfia-wt-next-r6a-trajectory-scroll` |
| Branche | `fix/next-r6a-trajectory-scroll` créée depuis `0735a6fa2` |
| Commit technique | `99c1b2616f966253f6903d427c85ba241f0af3ef` |
| HEAD documentaire | `211f37b63ee8ebf04c552adb1e5b697baf05e871` |
| Arbre web | `2bb077f3c45527cd64db66051f4d4c0a9eb8ca63` |
| Worktree main opérateur | divergé, non modifié |
| Candidats précédents | conservés (`sfia-wt-next-github-installation-entrypoint`, `sfia-wt-recette-2a3da2037`, `sfia-wt-recette-ec1f2775a`) |
| Branche projet distante | non publiée |

DEV initial `:3100` était encore le build R08 `Ny68irpUdJqVcRYHmu8d1`, puis s'est arrêté. Relivré depuis le worktree cumulatif.
RECETTE initiale `:3200` build `T2Vww1wzui30bcRHGxyb8`, worktree `sfia-wt-recette-2a3da2037`.

## 2. Sources consultées

Guide de routage, rules and guardrails, operating model, template v2.6, delivery pipeline, decision engine, SEF, Roadmap, naming, ENV-01, product versioning, delivery-history, as-built Ensemble 07, as-built suivi de réalisation, complément En bref E2A-R04.
Code : `next-envisaged-cycle.ts`, `TrajectoryBoard.tsx`, `ProjectOverview.tsx`, `projects/[projectId]/page.tsx`, `RealizationFollowup.tsx`, `tokens.css`.

## 3. Diagnostic

### Correction 01

`resolveNextEnvisagedCycle` retournait `forecast[0]` lorsqu'aucun cycle n'était actif, alors que `closedCycles` était déjà fourni.
Sur le projet observé, Conception fonctionnelle était clôturée et Delivery était la première étape future. Travail affichait encore Conception fonctionnelle.
Trajectoire consommait déjà les cycles clôturés par occurrence. Travail et Projet utilisaient la projection partagée.

Correctif : sans cycle actif, consommer les occurrences clôturées puis retenir la première étape future non consommée. Types répétés traités par occurrence. Aucune valeur Delivery par défaut. Cycle actif inchangé.

### Correction 02

`.fig-followup-panel.is-split` avait `overflow: hidden` dans une grille de hauteur contrainte. Après dépliage, la traçabilité était coupée.

Correctif : `overflow-y: auto` sur le panneau droit, pile interne capable de grandir, panneau focusable au clavier. Liste d'activité inchangée. Panneau gauche inchangé.

## 4. Fichiers créés — contenu complet

### `projects/sfia-studio-next/exploitation/manifestes/r6a-correctif-trajectoire-suivi-20270102.md`

```
# Manifeste ENV-01 — correctif trajectoire et suivi d'exécution — 2027-01-02

`delivery_id`: R6A-TRAJECTORY-SCROLL-20270102

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| SHA runtime | `99c1b2616f966253f6903d427c85ba241f0af3ef` | `99c1b2616f966253f6903d427c85ba241f0af3ef` |
| `web_tree` runtime | `2bb077f3c45527cd64db66051f4d4c0a9eb8ca63` | `2bb077f3c45527cd64db66051f4d4c0a9eb8ca63` |
| `build_id` | `KOgEQ6c58n8vQqAGf75Gj` | `T9PPn34N6VtMbXtkgEWZP` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-r6a-trajectory-scroll` | `/Users/morris/Projects/sfia-wt-recette-99c1b2616` |
| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 037 | 037 |
| App | `6460584` / `sfia-studio-dev` | `6462862` / `sfia-studio-recette` |
| Version package | `0.0.0-dev` | `0.0.0-dev` |
| product_version | NOT AVAILABLE | NOT AVAILABLE |
| release | NO RELEASE | NO RELEASE |

## Constat

Morris et Ludovic ont observé en RECETTE le 02/01/2027, sur le projet Portail de suivi des demandes internes — Démo express :

- Trajectoire : Conception fonctionnelle clôturée, Delivery envisagée, Validation qualité envisagée.
- Travail / En bref : aucun cycle ouvert, suite envisagée encore Conception fonctionnelle.
- Exécution / Suivi de la réalisation : traçabilité technique partiellement inaccessible après dépliage.

## Correctifs

`resolveNextEnvisagedCycle` consomme les occurrences déjà clôturées lorsqu'aucun cycle n'est actif, puis retient la première étape future non consommée. Les types répétés sont traités par occurrence. Aucune valeur Delivery n'est codée par défaut. Un cycle actif conserve la règle de successeur existante.

Le panneau droit du suivi d'exécution défile verticalement. La liste d'activité conserve son propre défilement. Le panneau gauche n'est pas modifié dans son contrat visuel.

Le correctif R08 d'ajout d'installation GitHub reste présent.

## Preuves techniques

CI locale : TypeScript PASS, Vitest 77/77, browser 23/23, secret scan pass, schéma 037.
Tests ciblés : unit next-envisaged-cycle, unit ProjectOverview, unit overflow suivi, browser Travail/Projet/Trajectoire, browser défilement de traçabilité.
DEV : fixture isolée `R6A qualification trajectoire — fixture` ; suite envisagée Delivery sur Travail, Projet et Trajectoire ; traçabilité dépliée accessible jusqu'au dernier champ.
Smoke : login 200, Setup URL sans session vers `/login`, status 401. RECETTE test login 404.

## Preuves humaines

Restant attendu : recette T01–T02. R08 PENDING. Recette de ces deux correctifs PENDING.

## Sauvegarde et rollback

Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-r6a-trajectory-scroll-20270102T163557Z.dump`
SHA-256 : `d310f15db499d346082238e63f423631eb06aa745fffc07f0adf16ab18440c5c`
Restore isolé : compteurs 170 / 42 / 139 / 20 / 30 / 214 / 1456.
Rollback runtime RECETTE : worktree `sfia-wt-recette-2a3da2037`, SHA `2a3da20373b230337be4c04285e42b6926ee31bb`, build `T2Vww1wzui30bcRHGxyb8`. Start script et plist sauvegardés (`20270102T163819Z`).

## Réserves

R08 PENDING. TWO-ACCOUNT REAL QUALIFICATION NOT FULLY PROVEN.
Réserve D4 OPEN — DEFERRED BY MORRIS — NON-BLOCKING FOR INTERNAL USE.
Autres réserves ML5 conservées.
R6 non clôturé. Roadmap non modifiée.

Aucun push de branche projet. NO PR. NO MERGE. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
```

### `projects/sfia-studio-next/validation-qualite/couverture/r6a-trajectoire-suivi-preuves-20270102.md`

```
# Preuves de qualification — trajectoire et suivi — 02/01/2027

Candidat technique : `99c1b2616f966253f6903d427c85ba241f0af3ef`.
Niveaux : DETERMINISTIC PROVEN et BROWSER PROVEN.
Aucune qualification fournisseur LIVE/REAL n'était requise.

## Correction 01

- aucun cycle ouvert, aucune clôture : première étape ;
- premier cycle clôturé : deuxième étape Delivery ;
- plusieurs cycles clôturés ;
- types répétés consommés par occurrence ;
- trajectoire entièrement clôturée : aucune suite inventée ;
- trajectoire vide : null ;
- cycle actif : successeur existant préservé ;
- navigateur CI : Travail, Projet et Trajectoire affichent Delivery après clôture de Conception fonctionnelle.

## Correction 02

- traçabilité dépliée ;
- contenu plus haut que le panneau ;
- défilement jusqu'au dernier champ ;
- viewport réduit ;
- liste d'activité toujours défilable ;
- panneau gauche conservé.

## CI

`npm run ci:qualify` : exit 0.
Vitest 77/77. Browser 23/23. Secret scan pass. Schéma 037.
```

### `projects/sfia-studio-next/validation-qualite/recettes/recette-r6a-trajectoire-suivi-20270102.md`

```
# Recette ciblée — cohérence de trajectoire et défilement du suivi — 02/01/2027

Lane : RECETTE `http://127.0.0.1:3200`.
Candidat : `99c1b2616f966253f6903d427c85ba241f0af3ef`.
Build : `T9PPn34N6VtMbXtkgEWZP`.
App : `sfia-studio-recette` / `6462862`.
Statut : READY FOR HUMAN RECETTE. NOT PASS. NOT EXECUTED.

Ne pas lancer de réalisation réelle pour cette recette.
Ne pas modifier un autre projet que celui nécessaire à l'observation.

## T01 — Suite envisagée

Ouvrir le projet Portail de suivi des demandes internes — Démo express.
Vérifier dans Trajectoire : Conception fonctionnelle clôturée, Delivery envisagée.
Dans Travail / En bref : Cycle en cours = Aucun cycle ouvert ; Suite envisagée = Delivery.
Dans Projet : Suite envisagée = Delivery.

## T02 — Défilement du suivi

Ouvrir Exécution / Suivi de la réalisation d'une tentative déjà existante.
Déplier Traçabilité technique.
Faire défiler le panneau droit jusqu'au dernier champ et aux actions.
Vérifier le repliage puis un nouveau dépliage.
Vérifier que la liste d'activité reste consultable.

## R08 — statut distinct

La recette R08 d'ajout d'installation GitHub reste PENDING.
Elle n'est ni PASS ni exécutée dans ce cycle.
Le candidat courant conserve l'action Ajouter une installation GitHub.

## Après les essais

R6 n'est pas clôturé. Aucune promotion STABLE.
```

### `projects/sfia-studio-next/web/tests/continuous-integration/followup-panel-scroll.browser.ts`

```
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, test } from "@playwright/test";

const css = readFileSync(resolve(__dirname, "../../src/components/figma/tokens.css"), "utf8");

function followupMarkup() {
  const events = Array.from({ length: 18 }, (_, index) => (
    `<p class="fig-followup-event"><span>${index + 1}</span><span>12:0${index % 10}</span><span>Événement d'activité ${index + 1}</span></p>`
  )).join("");
  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      html, body { margin: 0; background: #0d1420; color: #f3f5ff; font-family: sans-serif; }
      ${css}
    </style>
  </head>
  <body>
    <section class="fig-followup-screen" data-testid="realization-followup">
      <div class="fig-followup">
        <article class="fig-followup-panel" data-testid="followup-identity">
          <div class="fig-followup-identity-body">
            <p class="fig-followup-kicker">Suivi de la réalisation</p>
            <h3 class="fig-followup-mission">Contrat de démonstration</h3>
            <p>Panneau gauche conservé.</p>
          </div>
        </article>
        <article class="fig-followup-panel is-split" data-testid="followup-activity-panel" tabindex="0" aria-label="Activité de la réalisation">
          <div class="fig-followup-stack" data-testid="followup-activity-stack">
            <div class="fig-followup-activity-head">
              <h3 class="fig-followup-mission">Activité de la réalisation</h3>
            </div>
            <div class="fig-followup-activity" data-testid="followup-events">${events}</div>
            <p class="fig-followup-kicker">Restitution de la tentative</p>
            <ul class="fig-followup-restitutions" data-testid="followup-restitutions">
              <li>Rapport SDK</li>
              <li>Review Handoff Git</li>
              <li>Productions Git</li>
            </ul>
            <div class="fig-followup-dock">
              <div class="fig-followup-trace-row">
                <details data-testid="followup-trace">
                  <summary>Traçabilité technique</summary>
                  <dl>
                    <div><dt>Tentative</dt><dd>att-demo</dd></div>
                    <div><dt>Décision</dt><dd>dec-demo</dd></div>
                    <div><dt>Agent</dt><dd>agent-demo</dd></div>
                    <div><dt>Run</dt><dd>run-demo</dd></div>
                    <div><dt>Empreinte du contrat</dt><dd>fp-contract</dd></div>
                    <div><dt>Empreinte de transmission</dt><dd>fp-tx</dd></div>
                    <div><dt>Empreinte du rapport</dt><dd>fp-report</dd></div>
                    <div><dt>Commit du handoff</dt><dd>sha-demo</dd></div>
                    <div><dt>Référence du contrat</dt><dd>contract-demo</dd></div>
                    <div><dt>Modèle demandé</dt><dd>modèle demandé</dd></div>
                    <div><dt>Modèle observé</dt><dd>modèle observé</dd></div>
                    <div><dt>Restrictions de mandat</dt><dd>aucune</dd></div>
                    <div><dt>Diagnostics opérationnels</dt><dd>aucun</dd></div>
                    <div><dt>Réserves</dt><dd data-testid="followup-trace-last">aucune réserve enregistrée</dd></div>
                  </dl>
                </details>
              </div>
              <div class="fig-followup-actions fig-followup-actions-secondary">
                <button type="button" data-testid="followup-bilan">Consulter le bilan</button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  </body>
</html>`;
}

async function lastFieldReachable(page: import("@playwright/test").Page) {
  const panel = page.getByTestId("followup-activity-panel");
  const last = page.getByTestId("followup-trace-last");
  await panel.evaluate((node) => {
    node.scrollTop = node.scrollHeight;
  });
  await expect(last).toBeVisible();
  const box = await last.boundingBox();
  const panelBox = await panel.boundingBox();
  expect(box).toBeTruthy();
  expect(panelBox).toBeTruthy();
  expect(box!.y + box!.height).toBeLessThanOrEqual(panelBox!.y + panelBox!.height + 1);
}

test("scrolls expanded technical traceability to the last field", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.setContent(followupMarkup());
  const panel = page.getByTestId("followup-activity-panel");
  const events = page.getByTestId("followup-events");
  await expect(page.getByTestId("followup-identity")).toContainText("Panneau gauche conservé.");
  await page.getByTestId("followup-trace").locator("summary").click();
  await expect(page.getByTestId("followup-trace")).toHaveAttribute("open", "");
  const overflow = await panel.evaluate((node) => {
    const style = getComputedStyle(node);
    return {
      overflowY: style.overflowY,
      scrollHeight: node.scrollHeight,
      clientHeight: node.clientHeight,
    };
  });
  expect(overflow.overflowY).toBe("auto");
  expect(overflow.scrollHeight).toBeGreaterThan(overflow.clientHeight);
  await lastFieldReachable(page);

  await panel.focus();
  await page.keyboard.press("Home");
  await panel.evaluate((node) => {
    node.scrollTop = 0;
  });
  await panel.press("End");
  await lastFieldReachable(page);

  await page.getByTestId("followup-trace").locator("summary").click();
  await expect(page.getByTestId("followup-trace")).not.toHaveAttribute("open", "");
  await page.getByTestId("followup-trace").locator("summary").click();
  await lastFieldReachable(page);

  const activityScroll = await events.evaluate((node) => ({
    overflowY: getComputedStyle(node).overflowY,
    scrollHeight: node.scrollHeight,
    clientHeight: node.clientHeight,
  }));
  expect(activityScroll.overflowY).toBe("auto");
  expect(activityScroll.scrollHeight).toBeGreaterThan(activityScroll.clientHeight);
});

test("keeps the last traceability field reachable on a reduced viewport", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 640 });
  await page.setContent(followupMarkup());
  await page.getByTestId("followup-trace").locator("summary").click();
  await lastFieldReachable(page);
  await expect(page.getByTestId("followup-bilan")).toBeVisible();
});
```

### `projects/sfia-studio-next/web/tests/continuous-integration/next-envisaged-cycle.browser.ts`

```
import { expect, test } from "@playwright/test";
import { eq } from "drizzle-orm";
import { db } from "../../src/db/client";
import {
  preparations,
  projectCycles,
  projectPilotageState,
  trajectoryRevisions,
} from "../../src/db/schema";
import { createProjectCommand } from "../../src/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "../../src/domains/preparation/service";
import { newId } from "../../src/lib/ids";
import { createSyntheticCiSession } from "./synthetic-session";

async function seedClosedConceptionProject(pilotId: string) {
  const prep = await openOrCreatePreparation(pilotId);
  await updatePreview(pilotId, prep.id, "Portail démo CI", "s");
  const refreshed = (
    await db.select().from(preparations).where(eq(preparations.id, prep.id))
  )[0]!;
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: refreshed.creationRevision,
    projectName: "Portail démo CI",
    previewSummary: "s",
    idempotencyKey: newId("idem"),
  });
  if (
    (created.status !== "CREATED" && created.status !== "ALREADY_CREATED") ||
    !("projectId" in created) ||
    !created.projectId
  ) {
    throw new Error(`seed fail: ${JSON.stringify(created)}`);
  }
  const projectId = created.projectId;
  const trajectoryId = newId("trj");
  await db.insert(trajectoryRevisions).values({
    id: trajectoryId,
    projectId,
    revisionNumber: 1,
    status: "RETAINED",
    orientation: "Orientation retenue pour la démo.",
    sourceKind: "pilot",
    sourceRef: "r6a-next-envisaged",
    forecastJson: [
      { order: 1, cycleType: "CONCEPTION_FONCTIONNELLE", rationale: "", certainty: "QUALIFIED" },
      { order: 2, cycleType: "DELIVERY", rationale: "", certainty: "ENVISIONED" },
      { order: 3, cycleType: "QA_VALIDATION", rationale: "", certainty: "ENVISIONED" },
    ],
  });
  await db.insert(projectPilotageState).values({
    projectId,
    revision: 1,
    currentTrajectoryRevisionId: trajectoryId,
  });
  await db.insert(projectCycles).values({
    id: newId("cyc"),
    projectId,
    cycleType: "CONCEPTION_FONCTIONNELLE",
    objective: "Cadrer le portail",
    status: "CLOSED",
    closedAt: new Date(),
  });
  return projectId;
}

test("shows Delivery as the next envisaged cycle after Conception fonctionnelle is closed", async ({
  page,
}) => {
  const session = await createSyntheticCiSession();
  const projectId = await seedClosedConceptionProject(session.pilotId);
  await page.context().addCookies([{
    name: session.cookieName,
    value: session.cookieValue,
    url: "http://127.0.0.1:3310",
    httpOnly: true,
    sameSite: "Lax",
  }]);

  await page.goto(`/projects/${projectId}?surface=travail`);
  await expect(page.getByTestId("travail-aside-cycle")).toContainText("Aucun cycle ouvert");
  await expect(page.getByTestId("travail-aside-next-envisaged")).toHaveText("Delivery");
  await expect(page.getByTestId("travail-aside-cycle")).not.toContainText("Conception fonctionnelle");

  await page.goto(`/projects/${projectId}?surface=projet`);
  await expect(page.getByTestId("project-overview-no-cycle")).toHaveText("Aucun cycle en cours");
  await expect(page.getByTestId("project-overview-next-envisaged")).toHaveText("Suite envisagée : Delivery");

  await page.goto(`/projects/${projectId}?surface=pilotage`);
  await expect(page.getByTestId("trajectory-board")).toBeVisible();
  await expect(page.getByTestId("trajectory-parcours-panel")).toContainText("Conception fonctionnelle");
  await expect(page.getByTestId("trajectory-parcours-panel")).toContainText("Clôturé");
  await expect(page.getByTestId("trajectory-parcours-panel")).toContainText("Delivery");
  await expect(page.getByTestId("trajectory-parcours-panel")).toContainText("Envisagée");
});
```

### `projects/sfia-studio-next/web/tests/unit/followup-panel-scroll.test.ts`

```
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(resolve(__dirname, "../../src/components/figma/tokens.css"), "utf8");
const followup = readFileSync(
  resolve(__dirname, "../../src/components/figma/RealizationFollowup.tsx"),
  "utf8",
);

describe("execution follow-up right panel scroll", () => {
  it("lets the split activity panel scroll vertically", () => {
    expect(css).toMatch(/\.fig-followup-panel\.is-split \{[^}]*overflow-y:\s*auto;/s);
    expect(css).not.toMatch(/\.fig-followup-panel\.is-split \{[^}]*overflow:\s*hidden;/s);
  });

  it("keeps the activity list independently scrollable", () => {
    expect(css).toMatch(/\.fig-followup-activity \{[^}]*overflow:\s*auto;/s);
  });

  it("keeps the left identity panel on its existing overflow contract", () => {
    expect(css).toMatch(/\.fig-followup-panel:not\(\.is-split\) \{[^}]*overflow:\s*hidden;/s);
    expect(css).toMatch(/\.fig-followup-identity-body \{[^}]*overflow:\s*auto;/s);
  });

  it("exposes a keyboard-focusable activity panel", () => {
    expect(followup).toContain('data-testid="followup-activity-panel"');
    expect(followup).toContain("tabIndex={0}");
    expect(followup).toContain('data-testid="followup-trace"');
  });
});
```

## 5. Fichiers modifiés — diff utile complet

```diff
diff --git a/projects/sfia-studio-next/construction/as-built/convergence-ux-ui-globale/ensemble-07-as-built-initial-qualification.md b/projects/sfia-studio-next/construction/as-built/convergence-ux-ui-globale/ensemble-07-as-built-initial-qualification.md
index 25ac18f56..5ca0b6b51 100644
--- a/projects/sfia-studio-next/construction/as-built/convergence-ux-ui-globale/ensemble-07-as-built-initial-qualification.md
+++ b/projects/sfia-studio-next/construction/as-built/convergence-ux-ui-globale/ensemble-07-as-built-initial-qualification.md
@@ -1,5 +1,7 @@
 # Ensemble 07 — As-built (qualification initiale Projet / Trajectoire / Nora)

+Complément 02/01/2027. Sans cycle actif, `resolveNextEnvisagedCycle` consomme les occurrences déjà clôturées puis retient la première étape future non consommée. Travail, Projet et Trajectoire restent alignés. Les types répétés sont traités par occurrence. Aucune suite n'est inventée lorsque toute la trajectoire est clôturée. Un cycle actif conserve la règle de successeur existante. Aucune ouverture automatique.
+
 Complément 28/11/2026, base `5b9fcfd0`. Une finalité persistée comme « Finalité métier à préciser » n'est plus affichée comme un objectif formulé. Le libellé d'attente existant la remplace à l'écran. Aucun objectif stocké n'est réécrit, et aucun statut D5 ou D6 n'est modifié.

 # Ensemble 07 — As-built (qualification initiale Projet / Trajectoire / Nora)
diff --git a/projects/sfia-studio-next/construction/as-built/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/as-built/ml5-as-built-cursor-realization.md
index 5edec6a3a..68ae9db6c 100644
--- a/projects/sfia-studio-next/construction/as-built/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/as-built/ml5-as-built-cursor-realization.md
@@ -370,6 +370,10 @@ Sans dépôt identifié, la consultation dit que la collecte n'est pas faite. Un

 `commitProviderCall` vérifie désormais, dans la même transaction, que le claim attendu est toujours détenu et qu'aucun STOP n'est enregistré, y compris sur une reprise pré-effet. La reprise ne réécrit pas `providerInvokedAt`. Un claim libéré ou un STOP arrivé avant l'appel ferme l'engagement.

+## Suivi de la réalisation — 02/01/2027
+
+Le panneau droit `Activité de la réalisation` défile verticalement lorsque la traçabilité technique dépliée dépasse la hauteur disponible. Le dernier champ et les actions restent accessibles à la souris, au trackpad et au clavier. La liste d'activité conserve son défilement propre. Le panneau gauche n'est pas modifié. Le moteur d'exécution, les contrats, les tentatives et les preuves restent inchangés.
+
 ## Suivi de la réalisation — 30 novembre 2026

 Une seule surface remplace le registre lorsque le Pilote ouvre le suivi. Elle projette la situation depuis la décision, la transmission, la prise en charge, le STOP, l'observation et les trois restitutions. Les neuf présentations ne sont pas neuf pages ni neuf états persistés. Le rapport original s'affiche dans cette surface, distinct de son interprétation. Revenir au registre, au contrat, à Travail ou aux résultats ne crée ni décision ni run.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index 01e94183b..4f7e815e6 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -2,6 +2,8 @@

 **État courant — 14/12/2026 :** N05–N06 intégrés avec réserves ; N07 reçu globalement avec réserves par Morris (§31), intégré sur main ; CI post-merge PASS (§32). N08 NOT RUN. Les checkpoints précédents sont historiques.

+**Note 02/01/2027 — correctif de défilement du suivi, candidat livré.** En RECETTE, la traçabilité technique du panneau Activité de la réalisation était partiellement inaccessible après dépliage. Le candidat `99c1b2616` rend le panneau droit défilable. Recette humaine PENDING. D4 inchangé.
+
 **Note 01/01/2027 — intégration des restitutions, réserve D4 reportée.** Morris a réceptionné les deux restitutions : bilan Portail sans dépôt Git nommé, et bilan Intune après complément D4. Il autorise leur intégration sur `main` dans une seule PR. Le gate de confidentialité D4 du cycle précédent reste FAIL : 16 observations, 11 fuites sur fixtures isolées `sfia_next_e2e`, invariants 2, 3, 4 et 5 en échec. Ces tests ne sont pas requalifiés PASS. L'anomalie D4 n'est pas supprimée. Statut : OPEN — DEFERRED BY MORRIS — NON-BLOCKING FOR INTERNAL USE. Motif : usage interne actuel par Morris et son associé, droits communs, sans cloisonnement entre eux. Réexamen : évolution vers un usage à droits différenciés, ou qualification avant promotion STABLE. Cette décision n'assouplit pas la doctrine générale de sécurité et n'autorise ni STABLE ni ouverture à des utilisateurs aux droits différenciés. Réserves maintenues : Review Handoff métier Intune INCOMPLETE ; libellé de réalisation terminée avec retour partiel ; réserves fonctionnelles du classeur Excel ; finalisation administrative du projet démonstratif ; qualification REAL complète à deux comptes. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

 **Note 01/01/2027 — restitution transverse, candidat livré.** Deux incidents RECETTE du 01/01/2027. Le premier, réalisation locale sans Git, a reçu le correctif source-aware `bc8f46d63`. Le second, reporting Intune, restreint un bilan complémenté parce que `subject:` consulté n'était pas résolu. Le candidat `ec1f2775a` résout les références D4 et d'import effectivement consultées, sans réécrire les données historiques.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/finition-produit-et-ouverture-utilisateurs/suivi-travaux.md b/projects/sfia-studio-next/construction/chantiers-actifs/finition-produit-et-ouverture-utilisateurs/suivi-travaux.md
index 820721450..55041c631 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/finition-produit-et-ouverture-utilisateurs/suivi-travaux.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/finition-produit-et-ouverture-utilisateurs/suivi-travaux.md
@@ -1,6 +1,14 @@
 # SFIA Studio Next — Macro-lot E : suivi des travaux et anomalies

-## Checkpoint courant — 02/01/2027 — candidat R6-A point d'entrée d'installation GitHub
+## Checkpoint courant — 02/01/2027 — candidat R6-A trajectoire et suivi
+
+**READY FOR MORRIS TARGETED CORRECTIVE RECETTE — TRAJECTORY CONSISTENCY AND EXECUTION SCROLL — CANDIDATE DELIVERED TO DEV AND RECETTE.**
+Candidat `99c1b2616f966253f6903d427c85ba241f0af3ef`, arbre web `2bb077f3c45527cd64db66051f4d4c0a9eb8ca63`.
+DEV `:3100` build `KOgEQ6c58n8vQqAGf75Gj`. RECETTE `:3200` build `T9PPn34N6VtMbXtkgEWZP`.
+Anomalies RECETTE du 02/01/2027 : suite envisagée après clôture, et défilement de la traçabilité technique. Correctifs livrés, recette humaine PENDING.
+R08 reste PENDING. E4 n'est pas rouvert. R6 qualification preparation. NO PROJECT PUSH. NO RELEASE.
+
+## Checkpoint précédent — 02/01/2027 — candidat R6-A point d'entrée d'installation GitHub

 **READY FOR MORRIS TARGETED R08 RECETTE — CANDIDATE DELIVERED TO DEV AND RECETTE — WITH CARRIED RESERVES.**
 Candidat `2a3da20373b230337be4c04285e42b6926ee31bb`, arbre web `5ad21611061aaecdc720db52d5099342cf4d3c61`.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 8e20c12e4..d9eb4923a 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,14 @@
-## ÉTAT COURANT — 02/01/2027 — candidat R6-A point d'entrée d'installation GitHub livré DEV et RECETTE
+## ÉTAT COURANT — 02/01/2027 — candidat R6-A trajectoire et suivi livré DEV et RECETTE
+
+READY FOR MORRIS TARGETED CORRECTIVE RECETTE — TRAJECTORY CONSISTENCY AND EXECUTION SCROLL — CANDIDATE DELIVERED TO DEV AND RECETTE.
+`delivery_id`: R6A-TRAJECTORY-SCROLL-20270102
+Branche locale `fix/next-r6a-trajectory-scroll`. Base `origin/main` `faa0c1c93047834b6ba301964efa7be4bdc1a65d`. Commit technique `99c1b2616f966253f6903d427c85ba241f0af3ef`. Arbre web `2bb077f3c45527cd64db66051f4d4c0a9eb8ca63`.
+DEV `:3100` worktree `sfia-wt-next-r6a-trajectory-scroll`, build `KOgEQ6c58n8vQqAGf75Gj`, base `sfia_next_dev` `:5433`, schéma 037.
+RECETTE `:3200` worktree `sfia-wt-recette-99c1b2616`, build `T9PPn34N6VtMbXtkgEWZP`, base `sfia_next_recette_ml4` `:5434`, schéma 037. Rollback runtime : worktree `sfia-wt-recette-2a3da2037`, SHA `2a3da20373b230337be4c04285e42b6926ee31bb`, build `T2Vww1wzui30bcRHGxyb8`.
+Sauvegarde `/Users/morris/Projects/sfia-recette-backups/recette-pre-r6a-trajectory-scroll-20270102T163557Z.dump`, SHA-256 `d310f15db499d346082238e63f423631eb06aa745fffc07f0adf16ab18440c5c`. Restore isolé : compteurs 170 / 42 / 139 / 20 / 30 / 214 / 1456. Trois GRANT ignorés faute des rôles `sfia_admin_collector*` sur le conteneur de restore.
+Le correctif R08 d'installation GitHub est conservé. R08 PENDING. Recette T01–T02 PENDING. TWO-ACCOUNT REAL QUALIFICATION NOT FULLY PROVEN. Réserve D4 et autres réserves ML5 conservées. Aucun push de branche projet. R6 QUALIFICATION PREPARATION. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 02/01/2027 — candidat R6-A point d'entrée d'installation GitHub livré DEV et RECETTE

 READY FOR MORRIS TARGETED R08 RECETTE — CANDIDATE DELIVERED TO DEV AND RECETTE — WITH CARRIED RESERVES.
 `delivery_id`: R6A-GITHUB-INSTALLATION-ENTRYPOINT-20270102
diff --git a/projects/sfia-studio-next/exploitation/manifestes/r6a-correctif-trajectoire-suivi-20270102.md b/projects/sfia-studio-next/exploitation/manifestes/r6a-correctif-trajectoire-suivi-20270102.md
new file mode 100644
index 000000000..05a69d4f4
--- /dev/null
+++ b/projects/sfia-studio-next/exploitation/manifestes/r6a-correctif-trajectoire-suivi-20270102.md
@@ -0,0 +1,61 @@
+# Manifeste ENV-01 — correctif trajectoire et suivi d'exécution — 2027-01-02
+
+`delivery_id`: R6A-TRAJECTORY-SCROLL-20270102
+
+| Champ | DEV | RECETTE |
+| --- | --- | --- |
+| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
+| lane | DEV | RECETTE |
+| SHA runtime | `99c1b2616f966253f6903d427c85ba241f0af3ef` | `99c1b2616f966253f6903d427c85ba241f0af3ef` |
+| `web_tree` runtime | `2bb077f3c45527cd64db66051f4d4c0a9eb8ca63` | `2bb077f3c45527cd64db66051f4d4c0a9eb8ca63` |
+| `build_id` | `KOgEQ6c58n8vQqAGf75Gj` | `T9PPn34N6VtMbXtkgEWZP` |
+| Worktree | `/Users/morris/Projects/sfia-wt-next-r6a-trajectory-scroll` | `/Users/morris/Projects/sfia-wt-recette-99c1b2616` |
+| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
+| Schéma | 037 | 037 |
+| App | `6460584` / `sfia-studio-dev` | `6462862` / `sfia-studio-recette` |
+| Version package | `0.0.0-dev` | `0.0.0-dev` |
+| product_version | NOT AVAILABLE | NOT AVAILABLE |
+| release | NO RELEASE | NO RELEASE |
+
+## Constat
+
+Morris et Ludovic ont observé en RECETTE le 02/01/2027, sur le projet Portail de suivi des demandes internes — Démo express :
+
+- Trajectoire : Conception fonctionnelle clôturée, Delivery envisagée, Validation qualité envisagée.
+- Travail / En bref : aucun cycle ouvert, suite envisagée encore Conception fonctionnelle.
+- Exécution / Suivi de la réalisation : traçabilité technique partiellement inaccessible après dépliage.
+
+## Correctifs
+
+`resolveNextEnvisagedCycle` consomme les occurrences déjà clôturées lorsqu'aucun cycle n'est actif, puis retient la première étape future non consommée. Les types répétés sont traités par occurrence. Aucune valeur Delivery n'est codée par défaut. Un cycle actif conserve la règle de successeur existante.
+
+Le panneau droit du suivi d'exécution défile verticalement. La liste d'activité conserve son propre défilement. Le panneau gauche n'est pas modifié dans son contrat visuel.
+
+Le correctif R08 d'ajout d'installation GitHub reste présent.
+
+## Preuves techniques
+
+CI locale : TypeScript PASS, Vitest 77/77, browser 23/23, secret scan pass, schéma 037.
+Tests ciblés : unit next-envisaged-cycle, unit ProjectOverview, unit overflow suivi, browser Travail/Projet/Trajectoire, browser défilement de traçabilité.
+DEV : fixture isolée `R6A qualification trajectoire — fixture` ; suite envisagée Delivery sur Travail, Projet et Trajectoire ; traçabilité dépliée accessible jusqu'au dernier champ.
+Smoke : login 200, Setup URL sans session vers `/login`, status 401. RECETTE test login 404.
+
+## Preuves humaines
+
+Restant attendu : recette T01–T02. R08 PENDING. Recette de ces deux correctifs PENDING.
+
+## Sauvegarde et rollback
+
+Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-r6a-trajectory-scroll-20270102T163557Z.dump`
+SHA-256 : `d310f15db499d346082238e63f423631eb06aa745fffc07f0adf16ab18440c5c`
+Restore isolé : compteurs 170 / 42 / 139 / 20 / 30 / 214 / 1456.
+Rollback runtime RECETTE : worktree `sfia-wt-recette-2a3da2037`, SHA `2a3da20373b230337be4c04285e42b6926ee31bb`, build `T2Vww1wzui30bcRHGxyb8`. Start script et plist sauvegardés (`20270102T163819Z`).
+
+## Réserves
+
+R08 PENDING. TWO-ACCOUNT REAL QUALIFICATION NOT FULLY PROVEN.
+Réserve D4 OPEN — DEFERRED BY MORRIS — NON-BLOCKING FOR INTERNAL USE.
+Autres réserves ML5 conservées.
+R6 non clôturé. Roadmap non modifiée.
+
+Aucun push de branche projet. NO PR. NO MERGE. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/r6a-trajectoire-suivi-preuves-20270102.md b/projects/sfia-studio-next/validation-qualite/couverture/r6a-trajectoire-suivi-preuves-20270102.md
new file mode 100644
index 000000000..8b39f02fa
--- /dev/null
+++ b/projects/sfia-studio-next/validation-qualite/couverture/r6a-trajectoire-suivi-preuves-20270102.md
@@ -0,0 +1,30 @@
+# Preuves de qualification — trajectoire et suivi — 02/01/2027
+
+Candidat technique : `99c1b2616f966253f6903d427c85ba241f0af3ef`.
+Niveaux : DETERMINISTIC PROVEN et BROWSER PROVEN.
+Aucune qualification fournisseur LIVE/REAL n'était requise.
+
+## Correction 01
+
+- aucun cycle ouvert, aucune clôture : première étape ;
+- premier cycle clôturé : deuxième étape Delivery ;
+- plusieurs cycles clôturés ;
+- types répétés consommés par occurrence ;
+- trajectoire entièrement clôturée : aucune suite inventée ;
+- trajectoire vide : null ;
+- cycle actif : successeur existant préservé ;
+- navigateur CI : Travail, Projet et Trajectoire affichent Delivery après clôture de Conception fonctionnelle.
+
+## Correction 02
+
+- traçabilité dépliée ;
+- contenu plus haut que le panneau ;
+- défilement jusqu'au dernier champ ;
+- viewport réduit ;
+- liste d'activité toujours défilable ;
+- panneau gauche conservé.
+
+## CI
+
+`npm run ci:qualify` : exit 0.
+Vitest 77/77. Browser 23/23. Secret scan pass. Schéma 037.
diff --git a/projects/sfia-studio-next/validation-qualite/recettes/recette-r6a-trajectoire-suivi-20270102.md b/projects/sfia-studio-next/validation-qualite/recettes/recette-r6a-trajectoire-suivi-20270102.md
new file mode 100644
index 000000000..eeefc8aed
--- /dev/null
+++ b/projects/sfia-studio-next/validation-qualite/recettes/recette-r6a-trajectoire-suivi-20270102.md
@@ -0,0 +1,35 @@
+# Recette ciblée — cohérence de trajectoire et défilement du suivi — 02/01/2027
+
+Lane : RECETTE `http://127.0.0.1:3200`.
+Candidat : `99c1b2616f966253f6903d427c85ba241f0af3ef`.
+Build : `T9PPn34N6VtMbXtkgEWZP`.
+App : `sfia-studio-recette` / `6462862`.
+Statut : READY FOR HUMAN RECETTE. NOT PASS. NOT EXECUTED.
+
+Ne pas lancer de réalisation réelle pour cette recette.
+Ne pas modifier un autre projet que celui nécessaire à l'observation.
+
+## T01 — Suite envisagée
+
+Ouvrir le projet Portail de suivi des demandes internes — Démo express.
+Vérifier dans Trajectoire : Conception fonctionnelle clôturée, Delivery envisagée.
+Dans Travail / En bref : Cycle en cours = Aucun cycle ouvert ; Suite envisagée = Delivery.
+Dans Projet : Suite envisagée = Delivery.
+
+## T02 — Défilement du suivi
+
+Ouvrir Exécution / Suivi de la réalisation d'une tentative déjà existante.
+Déplier Traçabilité technique.
+Faire défiler le panneau droit jusqu'au dernier champ et aux actions.
+Vérifier le repliage puis un nouveau dépliage.
+Vérifier que la liste d'activité reste consultable.
+
+## R08 — statut distinct
+
+La recette R08 d'ajout d'installation GitHub reste PENDING.
+Elle n'est ni PASS ni exécutée dans ce cycle.
+Le candidat courant conserve l'action Ajouter une installation GitHub.
+
+## Après les essais
+
+R6 n'est pas clôturé. Aucune promotion STABLE.
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 505ba0488..e03bcedfe 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -4497,7 +4497,10 @@ export default function ProjectPage() {
                             <span className="fig-inspector-cycle-icon">
                               <CycleTypeIcon type={nextStep.cycleType} />
                             </span>
-                            <span className="fig-inspector-suite-label">
+                            <span
+                              className="fig-inspector-suite-label"
+                              data-testid="travail-aside-next-envisaged"
+                            >
                               {cycleTypeSentenceLabel(String(nextStep.cycleType))}
                             </span>
                           </div>
diff --git a/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx b/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
index d75c224c2..2cb015b0c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
@@ -175,7 +175,10 @@ export function ProjectOverview(props: {
               et poursuivis sans cycle actif.
             </p>
             <div className="my-5 h-px shrink-0 bg-[#2b3850]" data-testid="project-overview-state-sep" />
-            <p className="text-sm leading-relaxed text-[#a3b0c7]">
+            <p
+              className="text-sm leading-relaxed text-[#a3b0c7]"
+              data-testid="project-overview-next-envisaged"
+            >
               {nextEnvisaged
                 ? `Suite envisagée : ${nextEnvisaged}`
                 : "La trajectoire pourra être précisée avec Nora, sans ouverture automatique."}
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index 2be85742f..42f12de53 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -336,7 +336,12 @@ export function RealizationFollowup(props: Props) {
             <button type="button" className="fig-followup-quiet" data-testid="followup-back-registry" onClick={props.onRegistry}>Retour au registre</button>
           </div>
         </article>
-        <article className="fig-followup-panel is-split">
+        <article
+          className="fig-followup-panel is-split"
+          data-testid="followup-activity-panel"
+          tabIndex={0}
+          aria-label="Activité de la réalisation"
+        >
           {props.panel === "report" ? (
             <div className="fig-followup-stack" data-testid="followup-report">
               <p className="fig-followup-kicker">Rapport SDK / {shortRef(props.contractKey, "contrat")} / Version {props.contractVersion}</p>
@@ -408,7 +413,7 @@ export function RealizationFollowup(props: Props) {
             </div>
           ) : null}
           {props.panel === "activity" ? (
-            <div className="fig-followup-stack">
+            <div className="fig-followup-stack" data-testid="followup-activity-stack">
               <div className="fig-followup-activity-head">
                 <h3 className="fig-followup-mission">Activité de la réalisation</h3>
                 <button
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 7614ec063..31a8373b1 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -8052,7 +8052,8 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
 .fig-followup-panel.is-split {
   display: flex;
   flex-direction: column;
-  overflow: hidden;
+  overflow-x: hidden;
+  overflow-y: auto;
   padding: 23px 24px;
 }
 .fig-followup-panel.is-split .fig-followup-mission { line-height: 22px; }
@@ -8061,8 +8062,9 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
 .fig-followup-stack {
   display: flex;
   flex-direction: column;
-  min-height: 0;
-  height: 100%;
+  min-height: 100%;
+  height: auto;
+  flex: 1 0 auto;
 }
 .fig-followup-dock { flex: 0 0 auto; }
 .fig-followup-dock .fig-followup-raw { max-height: 120px; overflow: auto; }
diff --git a/projects/sfia-studio-next/web/src/domains/pilotage/next-envisaged-cycle.ts b/projects/sfia-studio-next/web/src/domains/pilotage/next-envisaged-cycle.ts
index 30b726f6a..a1105b22d 100644
--- a/projects/sfia-studio-next/web/src/domains/pilotage/next-envisaged-cycle.ts
+++ b/projects/sfia-studio-next/web/src/domains/pilotage/next-envisaged-cycle.ts
@@ -48,13 +48,29 @@ function locateCurrentForecastIndex(
   return null;
 }

+function firstUnconsumedForecastStep(
+  forecast: ForecastStepLike[],
+  closedCycles: ClosedCycleLike[],
+): ForecastStepLike | null {
+  const remaining = closedCycles.map((cycle) => cycle.cycleType);
+  for (const step of forecast) {
+    const consumed = remaining.indexOf(step.cycleType);
+    if (consumed >= 0) {
+      remaining.splice(consumed, 1);
+      continue;
+    }
+    return step;
+  }
+  return null;
+}
+
 export function resolveNextEnvisagedCycle(
   input: NextEnvisagedCycleInput,
 ): ForecastStepLike | null {
   const forecast = selectTrajectoryForecast(input);
   if (!forecast?.length) return null;
   const current = input.currentCycleType?.trim() || null;
-  if (!current) return forecast[0] ?? null;
+  if (!current) return firstUnconsumedForecastStep(forecast, input.closedCycles ?? []);
   const index = locateCurrentForecastIndex(forecast, current, input.closedCycles ?? []);
   if (index == null) return null;
   return forecast[index + 1] ?? null;
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/followup-panel-scroll.browser.ts b/projects/sfia-studio-next/web/tests/continuous-integration/followup-panel-scroll.browser.ts
new file mode 100644
index 000000000..cfb78b1fc
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/followup-panel-scroll.browser.ts
@@ -0,0 +1,138 @@
+import { readFileSync } from "node:fs";
+import { resolve } from "node:path";
+import { expect, test } from "@playwright/test";
+
+const css = readFileSync(resolve(__dirname, "../../src/components/figma/tokens.css"), "utf8");
+
+function followupMarkup() {
+  const events = Array.from({ length: 18 }, (_, index) => (
+    `<p class="fig-followup-event"><span>${index + 1}</span><span>12:0${index % 10}</span><span>Événement d'activité ${index + 1}</span></p>`
+  )).join("");
+  return `<!doctype html>
+<html>
+  <head>
+    <meta charset="utf-8" />
+    <style>
+      html, body { margin: 0; background: #0d1420; color: #f3f5ff; font-family: sans-serif; }
+      ${css}
+    </style>
+  </head>
+  <body>
+    <section class="fig-followup-screen" data-testid="realization-followup">
+      <div class="fig-followup">
+        <article class="fig-followup-panel" data-testid="followup-identity">
+          <div class="fig-followup-identity-body">
+            <p class="fig-followup-kicker">Suivi de la réalisation</p>
+            <h3 class="fig-followup-mission">Contrat de démonstration</h3>
+            <p>Panneau gauche conservé.</p>
+          </div>
+        </article>
+        <article class="fig-followup-panel is-split" data-testid="followup-activity-panel" tabindex="0" aria-label="Activité de la réalisation">
+          <div class="fig-followup-stack" data-testid="followup-activity-stack">
+            <div class="fig-followup-activity-head">
+              <h3 class="fig-followup-mission">Activité de la réalisation</h3>
+            </div>
+            <div class="fig-followup-activity" data-testid="followup-events">${events}</div>
+            <p class="fig-followup-kicker">Restitution de la tentative</p>
+            <ul class="fig-followup-restitutions" data-testid="followup-restitutions">
+              <li>Rapport SDK</li>
+              <li>Review Handoff Git</li>
+              <li>Productions Git</li>
+            </ul>
+            <div class="fig-followup-dock">
+              <div class="fig-followup-trace-row">
+                <details data-testid="followup-trace">
+                  <summary>Traçabilité technique</summary>
+                  <dl>
+                    <div><dt>Tentative</dt><dd>att-demo</dd></div>
+                    <div><dt>Décision</dt><dd>dec-demo</dd></div>
+                    <div><dt>Agent</dt><dd>agent-demo</dd></div>
+                    <div><dt>Run</dt><dd>run-demo</dd></div>
+                    <div><dt>Empreinte du contrat</dt><dd>fp-contract</dd></div>
+                    <div><dt>Empreinte de transmission</dt><dd>fp-tx</dd></div>
+                    <div><dt>Empreinte du rapport</dt><dd>fp-report</dd></div>
+                    <div><dt>Commit du handoff</dt><dd>sha-demo</dd></div>
+                    <div><dt>Référence du contrat</dt><dd>contract-demo</dd></div>
+                    <div><dt>Modèle demandé</dt><dd>modèle demandé</dd></div>
+                    <div><dt>Modèle observé</dt><dd>modèle observé</dd></div>
+                    <div><dt>Restrictions de mandat</dt><dd>aucune</dd></div>
+                    <div><dt>Diagnostics opérationnels</dt><dd>aucun</dd></div>
+                    <div><dt>Réserves</dt><dd data-testid="followup-trace-last">aucune réserve enregistrée</dd></div>
+                  </dl>
+                </details>
+              </div>
+              <div class="fig-followup-actions fig-followup-actions-secondary">
+                <button type="button" data-testid="followup-bilan">Consulter le bilan</button>
+              </div>
+            </div>
+          </div>
+        </article>
+      </div>
+    </section>
+  </body>
+</html>`;
+}
+
+async function lastFieldReachable(page: import("@playwright/test").Page) {
+  const panel = page.getByTestId("followup-activity-panel");
+  const last = page.getByTestId("followup-trace-last");
+  await panel.evaluate((node) => {
+    node.scrollTop = node.scrollHeight;
+  });
+  await expect(last).toBeVisible();
+  const box = await last.boundingBox();
+  const panelBox = await panel.boundingBox();
+  expect(box).toBeTruthy();
+  expect(panelBox).toBeTruthy();
+  expect(box!.y + box!.height).toBeLessThanOrEqual(panelBox!.y + panelBox!.height + 1);
+}
+
+test("scrolls expanded technical traceability to the last field", async ({ page }) => {
+  await page.setViewportSize({ width: 1280, height: 720 });
+  await page.setContent(followupMarkup());
+  const panel = page.getByTestId("followup-activity-panel");
+  const events = page.getByTestId("followup-events");
+  await expect(page.getByTestId("followup-identity")).toContainText("Panneau gauche conservé.");
+  await page.getByTestId("followup-trace").locator("summary").click();
+  await expect(page.getByTestId("followup-trace")).toHaveAttribute("open", "");
+  const overflow = await panel.evaluate((node) => {
+    const style = getComputedStyle(node);
+    return {
+      overflowY: style.overflowY,
+      scrollHeight: node.scrollHeight,
+      clientHeight: node.clientHeight,
+    };
+  });
+  expect(overflow.overflowY).toBe("auto");
+  expect(overflow.scrollHeight).toBeGreaterThan(overflow.clientHeight);
+  await lastFieldReachable(page);
+
+  await panel.focus();
+  await page.keyboard.press("Home");
+  await panel.evaluate((node) => {
+    node.scrollTop = 0;
+  });
+  await panel.press("End");
+  await lastFieldReachable(page);
+
+  await page.getByTestId("followup-trace").locator("summary").click();
+  await expect(page.getByTestId("followup-trace")).not.toHaveAttribute("open", "");
+  await page.getByTestId("followup-trace").locator("summary").click();
+  await lastFieldReachable(page);
+
+  const activityScroll = await events.evaluate((node) => ({
+    overflowY: getComputedStyle(node).overflowY,
+    scrollHeight: node.scrollHeight,
+    clientHeight: node.clientHeight,
+  }));
+  expect(activityScroll.overflowY).toBe("auto");
+  expect(activityScroll.scrollHeight).toBeGreaterThan(activityScroll.clientHeight);
+});
+
+test("keeps the last traceability field reachable on a reduced viewport", async ({ page }) => {
+  await page.setViewportSize({ width: 1280, height: 640 });
+  await page.setContent(followupMarkup());
+  await page.getByTestId("followup-trace").locator("summary").click();
+  await lastFieldReachable(page);
+  await expect(page.getByTestId("followup-bilan")).toBeVisible();
+});
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/next-envisaged-cycle.browser.ts b/projects/sfia-studio-next/web/tests/continuous-integration/next-envisaged-cycle.browser.ts
new file mode 100644
index 000000000..11542461a
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/next-envisaged-cycle.browser.ts
@@ -0,0 +1,96 @@
+import { expect, test } from "@playwright/test";
+import { eq } from "drizzle-orm";
+import { db } from "../../src/db/client";
+import {
+  preparations,
+  projectCycles,
+  projectPilotageState,
+  trajectoryRevisions,
+} from "../../src/db/schema";
+import { createProjectCommand } from "../../src/domains/preparation/create-project";
+import { openOrCreatePreparation, updatePreview } from "../../src/domains/preparation/service";
+import { newId } from "../../src/lib/ids";
+import { createSyntheticCiSession } from "./synthetic-session";
+
+async function seedClosedConceptionProject(pilotId: string) {
+  const prep = await openOrCreatePreparation(pilotId);
+  await updatePreview(pilotId, prep.id, "Portail démo CI", "s");
+  const refreshed = (
+    await db.select().from(preparations).where(eq(preparations.id, prep.id))
+  )[0]!;
+  const created = await createProjectCommand({
+    pilotId,
+    preparationId: prep.id,
+    expectedCreationRevision: refreshed.creationRevision,
+    projectName: "Portail démo CI",
+    previewSummary: "s",
+    idempotencyKey: newId("idem"),
+  });
+  if (
+    (created.status !== "CREATED" && created.status !== "ALREADY_CREATED") ||
+    !("projectId" in created) ||
+    !created.projectId
+  ) {
+    throw new Error(`seed fail: ${JSON.stringify(created)}`);
+  }
+  const projectId = created.projectId;
+  const trajectoryId = newId("trj");
+  await db.insert(trajectoryRevisions).values({
+    id: trajectoryId,
+    projectId,
+    revisionNumber: 1,
+    status: "RETAINED",
+    orientation: "Orientation retenue pour la démo.",
+    sourceKind: "pilot",
+    sourceRef: "r6a-next-envisaged",
+    forecastJson: [
+      { order: 1, cycleType: "CONCEPTION_FONCTIONNELLE", rationale: "", certainty: "QUALIFIED" },
+      { order: 2, cycleType: "DELIVERY", rationale: "", certainty: "ENVISIONED" },
+      { order: 3, cycleType: "QA_VALIDATION", rationale: "", certainty: "ENVISIONED" },
+    ],
+  });
+  await db.insert(projectPilotageState).values({
+    projectId,
+    revision: 1,
+    currentTrajectoryRevisionId: trajectoryId,
+  });
+  await db.insert(projectCycles).values({
+    id: newId("cyc"),
+    projectId,
+    cycleType: "CONCEPTION_FONCTIONNELLE",
+    objective: "Cadrer le portail",
+    status: "CLOSED",
+    closedAt: new Date(),
+  });
+  return projectId;
+}
+
+test("shows Delivery as the next envisaged cycle after Conception fonctionnelle is closed", async ({
+  page,
+}) => {
+  const session = await createSyntheticCiSession();
+  const projectId = await seedClosedConceptionProject(session.pilotId);
+  await page.context().addCookies([{
+    name: session.cookieName,
+    value: session.cookieValue,
+    url: "http://127.0.0.1:3310",
+    httpOnly: true,
+    sameSite: "Lax",
+  }]);
+
+  await page.goto(`/projects/${projectId}?surface=travail`);
+  await expect(page.getByTestId("travail-aside-cycle")).toContainText("Aucun cycle ouvert");
+  await expect(page.getByTestId("travail-aside-next-envisaged")).toHaveText("Delivery");
+  await expect(page.getByTestId("travail-aside-cycle")).not.toContainText("Conception fonctionnelle");
+
+  await page.goto(`/projects/${projectId}?surface=projet`);
+  await expect(page.getByTestId("project-overview-no-cycle")).toHaveText("Aucun cycle en cours");
+  await expect(page.getByTestId("project-overview-next-envisaged")).toHaveText("Suite envisagée : Delivery");
+
+  await page.goto(`/projects/${projectId}?surface=pilotage`);
+  await expect(page.getByTestId("trajectory-board")).toBeVisible();
+  await expect(page.getByTestId("trajectory-parcours-panel")).toContainText("Conception fonctionnelle");
+  await expect(page.getByTestId("trajectory-parcours-panel")).toContainText("Clôturé");
+  await expect(page.getByTestId("trajectory-parcours-panel")).toContainText("Delivery");
+  await expect(page.getByTestId("trajectory-parcours-panel")).toContainText("Envisagée");
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/followup-panel-scroll.test.ts b/projects/sfia-studio-next/web/tests/unit/followup-panel-scroll.test.ts
new file mode 100644
index 000000000..372837e0f
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/followup-panel-scroll.test.ts
@@ -0,0 +1,31 @@
+import { readFileSync } from "node:fs";
+import { resolve } from "node:path";
+import { describe, expect, it } from "vitest";
+
+const css = readFileSync(resolve(__dirname, "../../src/components/figma/tokens.css"), "utf8");
+const followup = readFileSync(
+  resolve(__dirname, "../../src/components/figma/RealizationFollowup.tsx"),
+  "utf8",
+);
+
+describe("execution follow-up right panel scroll", () => {
+  it("lets the split activity panel scroll vertically", () => {
+    expect(css).toMatch(/\.fig-followup-panel\.is-split \{[^}]*overflow-y:\s*auto;/s);
+    expect(css).not.toMatch(/\.fig-followup-panel\.is-split \{[^}]*overflow:\s*hidden;/s);
+  });
+
+  it("keeps the activity list independently scrollable", () => {
+    expect(css).toMatch(/\.fig-followup-activity \{[^}]*overflow:\s*auto;/s);
+  });
+
+  it("keeps the left identity panel on its existing overflow contract", () => {
+    expect(css).toMatch(/\.fig-followup-panel:not\(\.is-split\) \{[^}]*overflow:\s*hidden;/s);
+    expect(css).toMatch(/\.fig-followup-identity-body \{[^}]*overflow:\s*auto;/s);
+  });
+
+  it("exposes a keyboard-focusable activity panel", () => {
+    expect(followup).toContain('data-testid="followup-activity-panel"');
+    expect(followup).toContain("tabIndex={0}");
+    expect(followup).toContain('data-testid="followup-trace"');
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/next-envisaged-cycle.test.ts b/projects/sfia-studio-next/web/tests/unit/next-envisaged-cycle.test.ts
index 604bac3ac..fe6960baa 100644
--- a/projects/sfia-studio-next/web/tests/unit/next-envisaged-cycle.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/next-envisaged-cycle.test.ts
@@ -131,6 +131,90 @@ describe("next envisaged cycle projection", () => {
     ).toBe("CADRAGE");
   });

+  it("returns the first future step when no cycle is open and nothing is closed", () => {
+    expect(
+      resolveNextEnvisagedCycle({
+        currentCycleType: null,
+        retainedTrajectoryPresent: true,
+        retainedForecast: STEPS,
+        closedCycles: [],
+      })?.cycleType,
+    ).toBe("CADRAGE");
+  });
+
+  it("selects the second step after the first cycle is closed", () => {
+    expect(
+      resolveNextEnvisagedCycle({
+        currentCycleType: null,
+        retainedTrajectoryPresent: true,
+        retainedForecast: [
+          { order: 1, cycleType: "CONCEPTION_FONCTIONNELLE" },
+          { order: 2, cycleType: "DELIVERY" },
+          { order: 3, cycleType: "QA_VALIDATION" },
+        ],
+        closedCycles: [{ cycleType: "CONCEPTION_FONCTIONNELLE" }],
+      })?.cycleType,
+    ).toBe("DELIVERY");
+  });
+
+  it("selects the next unconsumed step after several closures", () => {
+    expect(
+      resolveNextEnvisagedCycle({
+        currentCycleType: null,
+        retainedTrajectoryPresent: true,
+        retainedForecast: STEPS,
+        closedCycles: [{ cycleType: "CADRAGE" }, { cycleType: "CONCEPTION_FONCTIONNELLE" }],
+      })?.cycleType,
+    ).toBe("ARCHITECTURE_FONCTIONNELLE");
+  });
+
+  it("consumes repeated types by occurrence rather than by global type exclusion", () => {
+    const repeated = [
+      { order: 1, cycleType: "CADRAGE" },
+      { order: 2, cycleType: "CONCEPTION_FONCTIONNELLE" },
+      { order: 3, cycleType: "CADRAGE" },
+      { order: 4, cycleType: "UX_UI" },
+    ];
+    expect(
+      resolveNextEnvisagedCycle({
+        currentCycleType: null,
+        retainedTrajectoryPresent: true,
+        retainedForecast: repeated,
+        closedCycles: [{ cycleType: "CADRAGE" }],
+      })?.cycleType,
+    ).toBe("CONCEPTION_FONCTIONNELLE");
+    expect(
+      resolveNextEnvisagedCycle({
+        currentCycleType: null,
+        retainedTrajectoryPresent: true,
+        retainedForecast: repeated,
+        closedCycles: [{ cycleType: "CADRAGE" }, { cycleType: "CONCEPTION_FONCTIONNELLE" }],
+      })?.cycleType,
+    ).toBe("CADRAGE");
+  });
+
+  it("returns null when the whole trajectory is closed", () => {
+    expect(
+      resolveNextEnvisagedCycle({
+        currentCycleType: null,
+        retainedTrajectoryPresent: true,
+        retainedForecast: STEPS,
+        closedCycles: STEPS.map((step) => ({ cycleType: step.cycleType })),
+      }),
+    ).toBeNull();
+  });
+
+  it("returns null for an empty trajectory", () => {
+    expect(
+      resolveNextEnvisagedCycle({
+        currentCycleType: null,
+        retainedTrajectoryPresent: true,
+        retainedForecast: [],
+        closedCycles: [{ cycleType: "CADRAGE" }],
+      }),
+    ).toBeNull();
+  });
+
   it("returns null when the current cycle is absent from the forecast", () => {
     expect(
       resolveNextEnvisagedCycle({
diff --git a/projects/sfia-studio-next/web/tests/unit/project-overview-next-envisaged.test.ts b/projects/sfia-studio-next/web/tests/unit/project-overview-next-envisaged.test.ts
index 6cccf2f72..0cd210d66 100644
--- a/projects/sfia-studio-next/web/tests/unit/project-overview-next-envisaged.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/project-overview-next-envisaged.test.ts
@@ -38,4 +38,21 @@ describe("ProjectOverview suite envisagée from trajectory", () => {
       })?.cycleType,
     ).toBe("CADRAGE");
   });
+
+  it("selects Delivery after Conception fonctionnelle is closed and no cycle is open", () => {
+    const next = nextEnvisagedCycleFromPilotage({
+      cycleType: null,
+      retained: {
+        forecastSteps: [
+          { order: 1, cycleType: "CONCEPTION_FONCTIONNELLE" },
+          { order: 2, cycleType: "DELIVERY" },
+          { order: 3, cycleType: "QA_VALIDATION" },
+        ],
+      },
+      proposed: null,
+      closedCycles: [{ cycleType: "CONCEPTION_FONCTIONNELLE" }],
+    });
+    expect(cycleTypeSentenceLabel(next?.cycleType ?? "")).toBe("Delivery");
+    expect(cycleTypeSentenceLabel(next?.cycleType ?? "")).not.toBe("Conception fonctionnelle");
+  });
 });
```

## 6. Qualifications observées

| Contrôle | Résultat |
| --- | --- |
| TypeScript CI | PASS |
| Unit ciblés | 26/26 |
| Browser ciblés | 3/3 |
| `npm run ci:qualify` | exit 0 |
| Vitest CI | 77/77, 31/31 suites |
| Browser CI | 23/23 |
| Secret scan | pass |
| Schéma | 037 |
| Smoke DEV | login 200, setup → login, status 401 |
| Smoke RECETTE | login 200, setup → login, status 401, test login 404 |

DEV fixture isolée `R6A qualification trajectoire — fixture` :
- Travail : Aucun cycle ouvert, Suite envisagée Delivery
- Projet : Suite envisagée : Delivery
- Trajectoire : 01 Conception fonctionnelle Clôturé, 02 Delivery Envisagée, 03 Validation qualité Envisagée

DEV suivi, projet synthétique `reprise-isolee-pre-effet`, consultation seule :
- traçabilité dépliée
- overflow-y auto, scrollHeight 1221 > clientHeight 716
- dernier champ Réserves accessible après défilement
- panneau gauche conservé

Captures :
- `.tmp-sfia-review/captures/r6a-dev-travail-suite-delivery.png`
- `.tmp-sfia-review/captures/r6a-dev-projet-suite-delivery.png`
- `.tmp-sfia-review/captures/r6a-dev-trajectoire-delivery-envisagee.png`
- `.tmp-sfia-review/captures/r6a-dev-suivi-trace-repliee.png`
- `.tmp-sfia-review/captures/r6a-dev-suivi-trace-defilee.png`
- `.tmp-sfia-review/captures/r6a-recette-login.png`

Aucun projet métier de Morris ou Ludovic n'a été modifié. Aucune réalisation réelle n'a été lancée.

## 7. ENV-01

DEV `:3100` worktree `sfia-wt-next-r6a-trajectory-scroll`, SHA `99c1b2616f966253f6903d427c85ba241f0af3ef`, build `KOgEQ6c58n8vQqAGf75Gj`, base `sfia_next_dev` `:5433`, App `6460584`.
RECETTE `:3200` worktree `sfia-wt-recette-99c1b2616`, SHA `99c1b2616f966253f6903d427c85ba241f0af3ef`, build `T9PPn34N6VtMbXtkgEWZP`, base `sfia_next_recette_ml4` `:5434`, App `6462862`.
Schéma 037 conservé. Apps DEV et RECETTE conservées. Correctif R08 conservé.
Compteurs RECETTE avant/après : 170 / 42 / 139 / 20 / 30 / 214 / 1456.
Sauvegarde `recette-pre-r6a-trajectory-scroll-20270102T163557Z.dump`, SHA-256 `d310f15db499d346082238e63f423631eb06aa745fffc07f0adf16ab18440c5c`.
Restore isolé vérifié. Rollback RECETTE : `sfia-wt-recette-2a3da2037`, build `T2Vww1wzui30bcRHGxyb8`.

## 8. Réserves

R08 T01–T06 toujours à exécuter par Morris et Ludovic.
Recette T01–T02 de ce correctif à exécuter par Morris.
TWO-ACCOUNT REAL QUALIFICATION NOT FULLY PROVEN.
Réserve D4 OPEN — DEFERRED BY MORRIS — NON-BLOCKING FOR INTERNAL USE.
Autres réserves ML5 conservées.
R6 non clôturé. Roadmap non modifiée.

## 9. Recette Morris

T01 — vérifier que Delivery apparaît comme suite envisagée après clôture de la Conception fonctionnelle.
T02 — vérifier que toute la traçabilité technique est accessible par défilement.

R08 reste distinct et PENDING.

## 10. Git final

- Branche locale : `fix/next-r6a-trajectory-scroll`
- HEAD documentaire : `211f37b63ee8ebf04c552adb1e5b697baf05e871`
- Commit technique / SHA runtime : `99c1b2616f966253f6903d427c85ba241f0af3ef`
- Base main : `faa0c1c93047834b6ba301964efa7be4bdc1a65d`
- Arbre web : `2bb077f3c45527cd64db66051f4d4c0a9eb8ca63`
- Branche projet distante : non publiée

## Instruction ChatGPT obligatoire

Avant de répondre à Morris sur ce rapport, ChatGPT doit consulter le fichier Git suivant :

branche : `sfia/review-handoff`
fichier : `sfia-review-handoff/latest-chatgpt-review.md`

ChatGPT doit vérifier sa cohérence avec le rapport Cursor, notamment le cycle, le profil, la branche projet, le HEAD, la base main, les sources, les fichiers créés ou modifiés, le contenu complet des fichiers créés, le diff utile, les validations, les réserves, les décisions Morris et le verdict.

Après cette vérification, ChatGPT doit produire une synthèse globale du cycle à destination de Morris.
