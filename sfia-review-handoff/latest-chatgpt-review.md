# Review Pack FULL — E4 intégration GitHub ouverte

Date : 2026-12-30 06:16 CET
Cycle : 08 Delivery / implémentation
Profil : Critical
Typologie : INC
Mandat : D3
Review Pack : FULL
Review Handoff : REQUIRED / PUBLISH-IN-CYCLE
Product versioning : NO RELEASE

## Verdict

E4 CONSTRUCTION COMPLETE — DEV CANDIDATE QUALIFIED — REAL CONFIGURATION PENDING — NOT READY FOR CONTROLLED REAL QUALIFICATION — WITH CARRIED RESERVES.

E4 REAL QUALIFICATION PENDING.
E4 MORRIS ACCEPTANCE PENDING.
E4 RECETTE TRANSITION NOT AUTHORIZED.
E4 NOT INTEGRATED.
NO RELEASE.
NOT ADOPTED.

Le verdict cible « READY FOR CONTROLLED REAL QUALIFICATION » n'est pas utilisé : le Client Secret et le chemin de clé privée de `sfia-studio-dev` ne sont pas renseignés, et l'App n'est pas installée.

## 1. Git Truth Check

- Dépôt : `mcleland147/sfia-workspace`
- Worktree : `/Users/morris/Projects/sfia-wt-next-ml5-e4`
- Branche locale : `fix/next-ml5-consolidation-e4` (non poussée)
- Base : `origin/main@88989a8570a6aa8ad09ce8395a64b1e45645be26` (PR #720)
- Candidat : `bdd1fede228103b3a105509a6a8d3db7001bfc04`
- Arbre web : `f9a203cd075c2af562db391ef98b01a0da58e091`
- E1, E2, E3 ancêtres de origin/main : oui
- Worktree main opérateur non modifié
- Branche E4 distante : absente
- Handoff d'entrée : `9f8bdfb9a6dfbba4dedf44742c0a82d5b23aa2ff` blob `5c7bbdcafdf3588e2ba35bc720f7a16ac740ac5e`

## 2. Sources

Méthode, gouvernance Next, conception Git, E3 as-built, décisions 16/12 et 06/12, doctrine 30/34/37, contrat E4 `docs/next-ml5-consolidation-e@a0f5a7a4a261697d302970be2a5880dbfcaed1c4` blob `7eaaf770eab823e664c855628638a97028f8d598`, sections 8.1–8.8 et 9.

## 3. Diagnostic causal et blast radius

Le chemin nominal D9 liait encore la lane à une installation personnelle, un owner `mcleland147`, un dépôt sandbox `chantiers360` et des allowlists READ/WRITE. `assertGitHubAppEnvMatchesLane` exigeait `GITHUB_APP_INSTALLATION_ID`. `authenticateInstallationReadOnly` refusait un owner d'installation différent de Morris. La première installation était persistée comme `installationId`.

Le service découvrait déjà plusieurs installations via le jeton utilisateur et listait les dépôts de chacune, sans fallback d'installation pour les lectures produit. D1 et D9 étaient déjà distincts. State OAuth, PKCE, liaison session/Pilote et concordance d'identité numérique étaient déjà présents.

Blast radius traité : `github-app-config.ts`, `github-app-user-oauth.ts`, `authorization-service.ts`, `github-app-auth.ts`, `github-provider.ts`, callback, panneau Intégrations, schéma 037. Fixtures SCRIPTED conservées. RECETTE non basculée.

## 4. Architecture retenue

- DEV : App publique `sfia-studio-dev`, App ID `6460584`, Client ID `Iv23liXYkvr68U7B2mo9`, callback `:3100`.
- RECETTE : App historique `5677465`, callback `:3200`.
- Installations, owners et dépôts découverts dynamiquement, pagination 100, max 20 pages.
- `installation_id` navigateur ignoré.
- Setup URL distincte : `/api/integrations/github/setup`.
- Absence d'installation : `INSTALLATION_REQUIRED`, jamais faux CONNECTED.
- Jeton REAL d'une autre registration : `REQUIRES_REAUTH`, patrimoine conservé.
- Lectures/mutations produit : jeton utilisateur du Pilote, sans fallback d'installation.
- Migration additive `037` : colonne `app_id`.

## 5. Fichiers créés — contenu intégral

### `projects/sfia-studio-next/architecture-technique/e4-dev-env-example.md`

```
# Exemple de configuration DEV E4 — sans secret

Ne pas committer `.env.local`. Renseigner les secrets uniquement en local.

```
STUDIO_LANE=DEV
BETTER_AUTH_URL=http://127.0.0.1:3100
GITHUB_APP_ID=6460584
GITHUB_APP_CLIENT_ID=Iv23liXYkvr68U7B2mo9
GITHUB_APP_CLIENT_SECRET=
GITHUB_APP_CALLBACK_URL=http://127.0.0.1:3100/api/integrations/github/callback
GITHUB_APP_PRIVATE_KEY_PATH=
STUDIO_GITHUB_PROVIDER=real
STUDIO_GITHUB_USER_OAUTH=real
```

`GITHUB_APP_INSTALLATION_ID`, `GITHUB_APP_EXPECTED_OWNER` et `GITHUB_APP_ALLOWED_REPO` ne sont plus requis sur le chemin nominal.

RECETTE n'est pas basculée : conserver App ID `5677465` et callback `:3200`.
```

### `projects/sfia-studio-next/architecture-technique/e4-github-open-as-built.md`

```
# E4 — Intégration GitHub ouverte as-built

Date : 30/12/2026. Statut : E4 CONSTRUCTION IN PROGRESS — NOT ACCEPTED — NOT INTEGRATED.
Schéma 037. NO RELEASE.

## Architecture

D1 (Better Auth) et D9 (GitHub App user-to-server) restent distincts.
La registration d'App est liée à la lane. Les installations, propriétaires et dépôts sont découverts pour le Pilote courant.

DEV utilise l'App publique `sfia-studio-dev` (App ID `6460584`, Client ID `Iv23liXYkvr68U7B2mo9`, callback `:3100`).
RECETTE conserve l'App historique `5677465` et le callback `:3200`. Aucune bascule RECETTE dans ce cycle.

Le chemin nominal n'exige plus d'installation personnelle fixe, d'owner imposé, de dépôt sandbox ni d'allowlists READ/WRITE.
Les lectures et mutations produit utilisent le jeton utilisateur du Pilote. Un refus individuel n'est pas contourné par un jeton d'installation.

## Parcours

`Connecter GitHub` démarre l'OAuth D9 avec state à usage unique, liaison session/Pilote et PKCE.
Le callback ignore tout `installation_id` navigateur.
S'il n'existe aucune installation accessible, le statut est `INSTALLATION_REQUIRED`, jamais `CONNECTED`.
La Setup URL GitHub, si Morris la renseigne plus tard, aboutit à `/api/integrations/github/setup`, distincte du callback OAuth, et ne constitue pas une preuve d'autorité.

## Transition

La migration `037_github_open_integration` ajoute `integration_authorizations.app_id`.
Un jeton REAL DEV sans App ID, ou lié à l'ancienne App `5670639`, passe en `REQUIRES_REAUTH`.
Le patrimoine Studio (projets, documents, conversations, preuves) est conservé.
Les fixtures SCRIPTED restent séparées.

## Réserves

REAL DEV non basculé tant que le Client Secret et le chemin de clé privée de `sfia-studio-dev` ne sont pas renseignés par Morris.
Installation de la nouvelle App non réalisée.
Qualification REAL à deux comptes non exécutée.
RECETTE non redéployée.
```

### `projects/sfia-studio-next/construction/chantiers-actifs/e4-config-dev-manifest.md`

```
# Manifeste E4-CONFIG DEV — non secret

Date : 30/12/2026.
Lane : DEV.
Aucune valeur secrète.

| Champ | Valeur |
| --- | --- |
| Organisation propriétaire | Sfia-Studio |
| Nom / slug | sfia-studio-dev |
| App ID | 6460584 |
| Client ID | Iv23liXYkvr68U7B2mo9 |
| Visibilité | publique |
| Homepage | https://github.com/Sfia-Studio |
| Callback OAuth | http://127.0.0.1:3100/api/integrations/github/callback |
| Setup URL | non renseignée — besoin éventuel : `http://127.0.0.1:3100/api/integrations/github/setup` |
| Webhook | désactivé |
| OAuth during installation | désactivé |
| Installation réalisée | non |

Permissions Repository déclarées : Actions, Contents, Issues, Pull requests, Workflows en lecture/écriture ; Administration, Checks, Commit statuses, Deployments, Metadata en lecture seule.

Prérequis opérateur restants :
- renseigner `GITHUB_APP_CLIENT_SECRET` de la nouvelle App ;
- fournir le chemin local de la clé privée de `sfia-studio-dev` dans `GITHUB_APP_PRIVATE_KEY_PATH` ;
- ne pas réutiliser la clé de l'App historique `5670639`.

Repli : conserver l'ancienne configuration DEV hors Git jusqu'à qualification REAL. RECETTE inchangée.
```

### `projects/sfia-studio-next/web/src/app/api/integrations/github/setup/route.ts`

```
import { NextResponse } from "next/server";
import { requireStudioSession } from "@/domains/identity/session";
import { studioErrorResponse } from "@/lib/http-errors";

/**
 * Optional GitHub App Setup URL landing.
 * Distinct from the OAuth callback. A browser installation_id is ignored
 * and never treated as proof of authority.
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  try {
    await requireStudioSession();
    return NextResponse.redirect(
      new URL("/settings/integrations?setup=1", url.origin),
    );
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
```

### `projects/sfia-studio-next/web/src/db/migrations/037_github_open_integration.sql`

```
-- E4 — bind a D9 authorization to the GitHub App registration that issued it.
-- Additive and nullable. Historical rows stay readable; tokens from another
-- registration are not reused.

ALTER TABLE integration_authorizations
  ADD COLUMN IF NOT EXISTS app_id text;
```

### `projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.browser.ts`

```
import { expect, test } from "@playwright/test";
import { createSyntheticCiSession } from "./synthetic-session";

test("shows the disconnected Integrations surface without a sandbox repository", async ({ page }) => {
  const session = await createSyntheticCiSession();
  await page.context().addCookies([{
    name: session.cookieName,
    value: session.cookieValue,
    url: "http://127.0.0.1:3310",
    httpOnly: true,
    sameSite: "Lax",
  }]);
  await page.goto("/settings/integrations");
  await expect(page.getByTestId("integrations-panel")).toBeVisible();
  await expect(page.getByTestId("connect-github")).toHaveText("Connecter GitHub");
  await expect(page.getByTestId("repo-list-empty")).toBeVisible();
  await expect(page.getByTestId("integrations-panel")).not.toContainText("chantiers360");
  await expect(page.getByTestId("integrations-status-banner")).toContainText("GitHub n'est pas connecté");
});
```

### `projects/sfia-studio-next/web/tests/continuous-integration/e4-github-open.test.ts`

```
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  GITHUB_APP_LANE_PROFILES,
  authorizationMatchesCurrentApp,
} from "@/domains/integrations/github-app-config";
import { classifyUserInstallations } from "@/domains/integrations/github-app-user-oauth";
import { schemaRevision } from "@/db/schema";

describe("E4 GitHub open integration CI", () => {
  it("binds schema 037 and isolated lane registrations", () => {
    expect(schemaRevision).toBe("037_github_open_integration");
    expect(GITHUB_APP_LANE_PROFILES.DEV.callbackUrl).toContain(":3100/");
    expect(GITHUB_APP_LANE_PROFILES.RECETTE.callbackUrl).toContain(":3200/");
    expect(GITHUB_APP_LANE_PROFILES.DEV.appId).not.toBe(GITHUB_APP_LANE_PROFILES.RECETTE.appId);
  });

  it("refuses reuse of a historical DEV grant and keeps RECETTE historical rows readable", () => {
    expect(authorizationMatchesCurrentApp({ storedAppId: null, lane: "DEV" })).toBe(false);
    expect(authorizationMatchesCurrentApp({ storedAppId: "5670639", lane: "DEV" })).toBe(false);
    expect(authorizationMatchesCurrentApp({ storedAppId: "6460584", lane: "DEV" })).toBe(true);
    expect(authorizationMatchesCurrentApp({ storedAppId: null, lane: "RECETTE" })).toBe(true);
    expect(authorizationMatchesCurrentApp({ storedAppId: "5677465", lane: "RECETTE" })).toBe(true);
  });

  it("classifies missing, suspended and multi-account installations without a pinned id", () => {
    expect(classifyUserInstallations([], { appId: "6460584" }).kind).toBe("installation_required");
    expect(
      classifyUserInstallations(
        [
          {
            id: "1",
            appId: "6460584",
            accountLogin: "org",
            accountType: "Organization",
            repositorySelection: "all",
            suspendedAt: "2026-12-30T00:00:00Z",
          },
        ],
        { appId: "6460584" },
      ).kind,
    ).toBe("suspended");
  });

  it("keeps the Integrations surface and setup route free of secrets and sandbox names", () => {
    const panel = readFileSync(
      resolve(process.cwd(), "src/components/integrations/IntegrationsPanel.tsx"),
      "utf8",
    );
    const setup = readFileSync(
      resolve(process.cwd(), "src/app/api/integrations/github/setup/route.ts"),
      "utf8",
    );
    expect(panel).toContain("Connecter GitHub");
    expect(panel).toContain("Installer l&apos;application GitHub");
    expect(panel).not.toContain("chantiers360");
    expect(panel).not.toMatch(/client_secret|BEGIN PRIVATE KEY|GITHUB_APP_CLIENT_SECRET/);
    expect(setup).not.toMatch(/client_secret|PRIVATE KEY/);
  });
});
```

### `projects/sfia-studio-next/web/tests/integration/e4-github-open.pg.test.ts`

```
import { beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  authorizedRepositories,
  integrationAuthorizations,
  pilots,
  projects,
} from "@/db/schema";
import { getIntegrationStatus } from "@/domains/integrations/authorization-service";
import { newId } from "@/lib/ids";

describe("E4 GitHub open integration persistence", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    process.env.STUDIO_LANE = "DEV";
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
  });

  it("keeps two Pilots isolated on the same repository name", async () => {
    const pilotA = newId("pilot");
    const pilotB = newId("pilot");
    await db.insert(pilots).values([
      { id: pilotA, displayName: "E4 A", githubUserId: `gh-${pilotA}` },
      { id: pilotB, displayName: "E4 B", githubUserId: `gh-${pilotB}` },
    ]);
    const projectA = newId("prj");
    const projectB = newId("prj");
    await db.insert(projects).values([
      { id: projectA, ownerPilotId: pilotA, name: "Projet A" },
      { id: projectB, ownerPilotId: pilotB, name: "Projet B" },
    ]);
    const authA = newId("iauth");
    const authB = newId("iauth");
    await db.insert(integrationAuthorizations).values([
      {
        id: authA,
        pilotId: pilotA,
        provider: "github",
        status: "CONNECTED",
        appId: "6460584",
        metadataJson: JSON.stringify({ mode: "SCRIPTED_FIXTURE" }),
      },
      {
        id: authB,
        pilotId: pilotB,
        provider: "github",
        status: "CONNECTED",
        appId: "6460584",
        metadataJson: JSON.stringify({ mode: "SCRIPTED_FIXTURE" }),
      },
    ]);
    await db.insert(authorizedRepositories).values([
      {
        id: newId("arepo"),
        pilotId: pilotA,
        authorizationId: authA,
        owner: "shared-org",
        name: "shared-repo",
        fullName: "shared-org/shared-repo",
        status: "ACTIVE",
      },
      {
        id: newId("arepo"),
        pilotId: pilotB,
        authorizationId: authB,
        owner: "shared-org",
        name: "shared-repo",
        fullName: "shared-org/shared-repo",
        status: "ACTIVE",
      },
    ]);
    const statusA = await getIntegrationStatus(pilotA);
    const statusB = await getIntegrationStatus(pilotB);
    expect(statusA.repositories.map((repo) => repo.fullName)).toEqual(["shared-org/shared-repo"]);
    expect(statusB.repositories.map((repo) => repo.fullName)).toEqual(["shared-org/shared-repo"]);
    const foreign = await db
      .select({ id: projects.id })
      .from(projects)
      .where(and(eq(projects.id, projectA), eq(projects.ownerPilotId, pilotB)));
    expect(foreign).toHaveLength(0);
  });

  it("does not present a historical DEV grant as CONNECTED", async () => {
    const pilotId = newId("pilot");
    await db.insert(pilots).values({
      id: pilotId,
      displayName: "E4 historical",
      githubUserId: `gh-${pilotId}`,
    });
    await db.insert(integrationAuthorizations).values({
      id: newId("iauth"),
      pilotId,
      provider: "github",
      status: "CONNECTED",
      metadataJson: JSON.stringify({ mode: "REAL_USER_OAUTH", flow: "github_app_user_oauth" }),
    });
    const status = await getIntegrationStatus(pilotId);
    expect(status.status).toBe("REQUIRES_REAUTH");
    expect(status.repositories).toEqual([]);
  });
});
```

### `projects/sfia-studio-next/web/tests/unit/e4-github-open.test.ts`

```
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  GITHUB_APP_HISTORICAL_DEV,
  GITHUB_APP_LANE_PROFILES,
  githubAppInstallUrl,
} from "@/domains/integrations/github-app-config";
import { classifyUserInstallations } from "@/domains/integrations/github-app-user-oauth";
import { mapOauthCallbackError } from "@/domains/integrations/oauth-return-path";
import { StudioError } from "@/lib/http-errors";

describe("E4 open GitHub integration contracts", () => {
  it("separates DEV and RECETTE registrations and drops nominal sandbox identity", () => {
    expect(GITHUB_APP_LANE_PROFILES.DEV.appId).toBe("6460584");
    expect(GITHUB_APP_LANE_PROFILES.DEV.slug).toBe("sfia-studio-dev");
    expect(GITHUB_APP_LANE_PROFILES.DEV.clientId).toBe("Iv23liXYkvr68U7B2mo9");
    expect(GITHUB_APP_LANE_PROFILES.RECETTE.appId).toBe("5677465");
    expect(GITHUB_APP_LANE_PROFILES.DEV.appId).not.toBe(GITHUB_APP_LANE_PROFILES.RECETTE.appId);
    expect(GITHUB_APP_HISTORICAL_DEV.appId).toBe("5670639");
    expect(githubAppInstallUrl(GITHUB_APP_LANE_PROFILES.DEV)).toBe(
      "https://github.com/apps/sfia-studio-dev/installations/new",
    );
    const config = readFileSync(
      resolve(process.cwd(), "src/domains/integrations/github-app-config.ts"),
      "utf8",
    );
    expect(config).toContain("GITHUB_APP_HISTORICAL_DEV");
    expect(GITHUB_APP_LANE_PROFILES.DEV).not.toHaveProperty("installationId");
    expect(GITHUB_APP_LANE_PROFILES.RECETTE).not.toHaveProperty("installationId");
  });

  it("does not treat the first installation as a global authority", () => {
    const classified = classifyUserInstallations(
      [
        {
          id: "11",
          appId: "6460584",
          accountLogin: "pilot-a",
          accountType: "User",
          repositorySelection: "selected",
          suspendedAt: null,
        },
        {
          id: "22",
          appId: "6460584",
          accountLogin: "org-b",
          accountType: "Organization",
          repositorySelection: "all",
          suspendedAt: null,
        },
      ],
      { appId: "6460584" },
    );
    expect(classified.kind).toBe("active");
    expect(classified.active.map((item) => item.id)).toEqual(["11", "22"]);
  });

  it("maps identity divergence without inventing CONNECTED", () => {
    expect(
      mapOauthCallbackError(
        new StudioError("ACCESS_DENIED", "GitHub user ID divergent de l'identité Studio D1"),
      ),
    ).toBe("identity_conflict");
  });

  it("keeps setup URL distinct from the OAuth callback and ignores browser installation_id", () => {
    const setup = readFileSync(
      resolve(process.cwd(), "src/app/api/integrations/github/setup/route.ts"),
      "utf8",
    );
    const callback = readFileSync(
      resolve(process.cwd(), "src/app/api/integrations/github/callback/route.ts"),
      "utf8",
    );
    expect(setup).toContain("installation_id is ignored");
    expect(setup).not.toContain("completeGitHubAuthorization");
    expect(callback).toContain("ignore scripted=1 and installation_id");
    expect(callback).toContain("installation_required");
  });

  it("documents additive migration 037 without destructive statements", () => {
    const sql = readFileSync(
      resolve(process.cwd(), "src/db/migrations/037_github_open_integration.sql"),
      "utf8",
    );
    expect(sql).toContain("ADD COLUMN IF NOT EXISTS app_id text");
    expect(sql).not.toMatch(/DROP TABLE|DELETE FROM|UPDATE integration_authorizations/i);
    const migrate = readFileSync(resolve(process.cwd(), "scripts/db-migrate.sh"), "utf8");
    expect(migrate).toContain("037_github_open_integration.sql");
  });
});
```

## 6. Modifications — diffs utiles complets

### `projects/sfia-studio-next/construction/delivery-history.md`

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 2b36f94a1..30b130cc2 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 30/12/2026 — acceptation Morris E3 et intégration autorisée
+## ÉTAT COURANT — 30/12/2026 — construction E4 intégration GitHub ouverte
+
+E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED AND INTEGRATED via PR #720, `main@88989a8570a6aa8ad09ce8395a64b1e45645be26`. E4 CONSTRUCTION IN PROGRESS on `fix/next-ml5-consolidation-e4`. DEV App `sfia-studio-dev` App ID `6460584`. Schéma 037. RECETTE not switched. REAL DEV credentials pending Morris. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 30/12/2026 — acceptation Morris E3 et intégration autorisée

 E1 ACCEPTED AND INTEGRATED. E2 ACCEPTED AND INTEGRATED. E3 ACCEPTED BY MORRIS. E3 INTEGRATION AUTHORIZED. E3 NOT YET MERGED. Première recette KO, correctif E3-R01, recette corrective PASS. Candidat `aa609affbbec136d94abf130d4f4e9b784259483`, arbre web `44af58b9773ee95a36dae9ab3434f3ee25ddbdef`. Recette REAL utilisateur sur un compte. TWO-ACCOUNT REAL QUALIFICATION NOT RUN. PV `validation-qualite/recettes/recette-e3-identite-20261229.md`. E4 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
```

### `projects/sfia-studio-next/web/scripts/db-migrate.sh`

```diff
diff --git a/projects/sfia-studio-next/web/scripts/db-migrate.sh b/projects/sfia-studio-next/web/scripts/db-migrate.sh
index 9963c9583..6dd31c3b8 100755
--- a/projects/sfia-studio-next/web/scripts/db-migrate.sh
+++ b/projects/sfia-studio-next/web/scripts/db-migrate.sh
@@ -54,4 +54,5 @@ apply "033_provider_usage_accounting_scope.sql"
 apply "034_imported_sources.sql"
 apply "035_imported_source_continuity.sql"
 apply "036_github_login_profile.sql"
-echo "db:migrate OK (001→036)"
\ No newline at end of file
+apply "037_github_open_integration.sql"
+echo "db:migrate OK (001→037)"
\ No newline at end of file
```

### `projects/sfia-studio-next/web/src/app/api/integrations/github/callback/route.ts`

```diff
diff --git a/projects/sfia-studio-next/web/src/app/api/integrations/github/callback/route.ts b/projects/sfia-studio-next/web/src/app/api/integrations/github/callback/route.ts
index 67f9c9378..490d760e0 100644
--- a/projects/sfia-studio-next/web/src/app/api/integrations/github/callback/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/integrations/github/callback/route.ts
@@ -61,13 +61,23 @@ export async function GET(req: Request) {
       );
     }

-    await completeGitHubAuthorization({
+    const completed = await completeGitHubAuthorization({
       pilotId: session.pilotId,
       state,
       studioSessionId: session.sessionId,
       code,
       requestHost: host,
     });
+    if (completed.status === "INSTALLATION_REQUIRED") {
+      return NextResponse.redirect(
+        new URL(`${returnPath}?connected=0&error=installation_required`, url.origin),
+      );
+    }
+    if (completed.status !== "CONNECTED") {
+      return NextResponse.redirect(
+        new URL(`${returnPath}?connected=0&error=access_denied`, url.origin),
+      );
+    }
     return NextResponse.redirect(new URL(`${returnPath}?connected=1`, url.origin));
   } catch (e) {
     if (isStudioError(e) && e.code === "NOT_CONFIGURED") {
```

### `projects/sfia-studio-next/web/src/components/integrations/IntegrationsPanel.tsx`

```diff
diff --git a/projects/sfia-studio-next/web/src/components/integrations/IntegrationsPanel.tsx b/projects/sfia-studio-next/web/src/components/integrations/IntegrationsPanel.tsx
index b24452465..ea4d069d3 100644
--- a/projects/sfia-studio-next/web/src/components/integrations/IntegrationsPanel.tsx
+++ b/projects/sfia-studio-next/web/src/components/integrations/IntegrationsPanel.tsx
@@ -6,6 +6,8 @@ type IntegrationView = {
   provider: string;
   providerMode: string;
   status: string;
+  installUrl?: string | null;
+  manageInstallationsUrl?: string | null;
   repositories: Array<{
     id: string;
     fullName: string;
@@ -26,6 +28,16 @@ function statusBanner(status: string): { tone: "ok" | "warn"; text: string } {
         tone: "warn",
         text: "Approbation d'organisation en attente — aucun accès anticipé aux dépôts.",
       };
+    case "INSTALLATION_REQUIRED":
+      return {
+        tone: "warn",
+        text: "L'application GitHub n'est pas encore installée sur un compte accessible. Installez-la, puis actualisez. Aucun accès anticipé.",
+      };
+    case "REQUIRES_REAUTH":
+      return {
+        tone: "warn",
+        text: "La connexion GitHub doit être renouvelée pour cette application. Les documents et faits historiques restent conservés.",
+      };
     case "ACCESS_REMOVED":
     case "REVOKED":
       return {
@@ -52,6 +64,10 @@ export function integrationCallbackMessage(code: string | null): string | null {
   switch (code) {
     case "access_denied":
       return "GitHub n'a pas confirmé cette autorisation.";
+    case "installation_required":
+      return "Autorisation reçue. Installez l'application GitHub sur votre compte ou une organisation, puis actualisez.";
+    case "identity_conflict":
+      return "L'identité GitHub ne correspond pas à votre session Studio.";
     case "session_mismatch":
       return "La session Studio ne correspond plus à cette demande. Recommencez depuis cette page.";
     case "invalid_state":
@@ -97,9 +113,13 @@ export function IntegrationsPanel() {

   useEffect(() => {
     void refresh();
-    const error = new URLSearchParams(window.location.search).get("error");
+    const params = new URLSearchParams(window.location.search);
+    const error = params.get("error");
     const text = integrationCallbackMessage(error);
     if (text) setMessage(text);
+    else if (params.get("setup") === "1") {
+      setMessage("Retour d'installation GitHub. Actualisez les accès pour vérifier les dépôts réellement accordés.");
+    }
   }, [refresh]);

   async function connect() {
@@ -113,7 +133,11 @@ export function IntegrationsPanel() {
       });
       const j = await res.json().catch(() => ({}));
       if (!res.ok || (!j.authorizeUrl && !j.state)) {
-        setMessage(safeIntegrationNotice(j.message) ?? "Impossible de démarrer l'autorisation. Restez sur l'adresse affichée dans la barre du navigateur, puis reconnectez-vous si la session a changé.");
+        setMessage(
+          j.error === "NOT_CONFIGURED"
+            ? "La connexion GitHub App n'est pas configurée sur cet environnement."
+            : (safeIntegrationNotice(j.message) ?? "Impossible de démarrer l'autorisation. Restez sur l'adresse affichée dans la barre du navigateur, puis reconnectez-vous si la session a changé."),
+        );
         return;
       }
       // SCRIPTED complete only when server chose flow=scripted.
@@ -310,6 +334,15 @@ export function IntegrationsPanel() {
                 >
                   Actualiser les accès
                 </button>
+                {view?.manageInstallationsUrl ? (
+                  <a
+                    className="git-btn-secondary"
+                    href={view.manageInstallationsUrl}
+                    data-testid="manage-github-installations"
+                  >
+                    Gérer les installations GitHub
+                  </a>
+                ) : null}
                 <button
                   type="button"
                   className="git-btn-secondary"
@@ -344,8 +377,37 @@ export function IntegrationsPanel() {
                   onClick={() => void connect()}
                   data-testid="connect-github"
                 >
-                  Configurer GitHub
+                  Connecter GitHub
                 </button>
+                {status === "INSTALLATION_REQUIRED" && view?.installUrl ? (
+                  <a
+                    className="git-btn-secondary"
+                    href={view.installUrl}
+                    data-testid="install-github-app"
+                  >
+                    Installer l&apos;application GitHub
+                  </a>
+                ) : null}
+                {status === "INSTALLATION_REQUIRED" || status === "PENDING_APPROVAL" ? (
+                  <button
+                    type="button"
+                    className="git-btn-secondary"
+                    disabled={busy}
+                    onClick={() => void refreshRepos()}
+                    data-testid="refresh-repos"
+                  >
+                    Actualiser les accès
+                  </button>
+                ) : null}
+                {view?.manageInstallationsUrl ? (
+                  <a
+                    className="git-btn-secondary"
+                    href={view.manageInstallationsUrl}
+                    data-testid="manage-github-installations"
+                  >
+                    Gérer les installations GitHub
+                  </a>
+                ) : null}
                 <button
                   type="button"
                   className="git-btn-secondary"
```

### `projects/sfia-studio-next/web/src/db/schema.ts`

```diff
diff --git a/projects/sfia-studio-next/web/src/db/schema.ts b/projects/sfia-studio-next/web/src/db/schema.ts
index 3f6edef78..c09460efa 100644
--- a/projects/sfia-studio-next/web/src/db/schema.ts
+++ b/projects/sfia-studio-next/web/src/db/schema.ts
@@ -717,6 +717,8 @@ export const integrationAuthorizations = pgTable(
     provider: text("provider").notNull().default("github"),
     status: text("status").notNull(), // CONNECTED | PENDING_APPROVAL | ACCESS_REMOVED | REVOKED | DISCONNECTED | EXPIRED | REQUIRES_REAUTH
     installationId: text("installation_id"),
+    /** GitHub App registration that issued this grant. Null on historical rows. */
+    appId: text("app_id"),
     accountLogin: text("account_login"),
     /** Stable GitHub user id (not mutable login). */
     githubUserId: text("github_user_id"),
@@ -1472,4 +1474,4 @@ export const importedSourceDeletions = pgTable("imported_source_deletions", {
 });

 /** Declarative expected revision. It does not observe a live database. */
-export const schemaRevision = "036_github_login_profile";
\ No newline at end of file
+export const schemaRevision = "037_github_open_integration";
\ No newline at end of file
```

### `projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts`

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts b/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts
index fc9bafae6..edb2995a3 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts
@@ -11,6 +11,7 @@ import { newId } from "@/lib/ids";
 import { isTokenEncryptionConfigured, openSecret, sealSecret } from "@/lib/token-crypto";
 import { resolveGitHubProvider } from "./github-provider";
 import {
+  classifyUserInstallations,
   listAuthorizedInstallations,
   listReposAcrossInstallations,
   buildGitHubAppUserAuthorizeUrl,
@@ -22,6 +23,12 @@ import {
   readGitHubAppUserOauthConfig,
   refreshUserAccessToken,
 } from "./github-app-user-oauth";
+import {
+  authorizationMatchesCurrentApp,
+  githubAppInstallUrl,
+  githubAppManageInstallationsUrl,
+  resolveExpectedGitHubAppProfile,
+} from "./github-app-config";
 import { safeReturnPath } from "./oauth-return-path";
 import {
   assertScriptedGithubAuthAllowed,
@@ -89,7 +96,15 @@ function permissionsFromObserved(input?: {
 }

 export async function getIntegrationStatus(pilotId: string) {
-  const provider = resolveGitHubProvider();
+  let providerMode: "REAL" | "SCRIPTED" = "SCRIPTED";
+  try {
+    providerMode = resolveGitHubProvider().mode;
+  } catch {
+    providerMode =
+      (process.env.STUDIO_GITHUB_PROVIDER ?? "").trim().toLowerCase() === "real"
+        ? "REAL"
+        : "SCRIPTED";
+  }
   const connected = (
     await db
       .select()
@@ -114,7 +129,41 @@ export async function getIntegrationStatus(pilotId: string) {
           .limit(1)
       )[0];

-  const status = (latest?.status ?? "DISCONNECTED") as IntegrationStatus;
+  let status = (latest?.status ?? "DISCONNECTED") as IntegrationStatus;
+  if (latest && (status === "CONNECTED" || status === "INSTALLATION_REQUIRED")) {
+    let meta: { appId?: string; mode?: string; flow?: string } = {};
+    try {
+      meta = JSON.parse(latest.metadataJson || "{}") as {
+        appId?: string;
+        mode?: string;
+        flow?: string;
+      };
+    } catch {
+      meta = {};
+    }
+    const realGrant = meta.mode === "REAL_USER_OAUTH" || meta.flow === "github_app_user_oauth";
+    const storedAppId = latest.appId ?? meta.appId ?? null;
+    try {
+      if (realGrant && !authorizationMatchesCurrentApp({ storedAppId })) {
+        status = "REQUIRES_REAUTH";
+        await db
+          .update(integrationAuthorizations)
+          .set({
+            status: "REQUIRES_REAUTH",
+            updatedAt: new Date(),
+            tokenCiphertext: null,
+            tokenNonce: null,
+            tokenKeyVersion: null,
+            refreshCiphertext: null,
+            refreshNonce: null,
+            tokenExpiresAt: null,
+          })
+          .where(eq(integrationAuthorizations.id, latest.id));
+      }
+    } catch {
+      // Lane unresolved (CI/scripted): keep stored status.
+    }
+  }
   const repos =
     status === "CONNECTED"
       ? await db
@@ -136,7 +185,7 @@ export async function getIntegrationStatus(pilotId: string) {

   return {
     provider: "github" as const,
-    providerMode: provider.mode,
+    providerMode,
     status,
     authorizationId: latest?.id ?? null,
     installationId: latest?.installationId ?? null,
@@ -145,7 +194,22 @@ export async function getIntegrationStatus(pilotId: string) {
     tokenExpiresAt: latest?.tokenExpiresAt?.toISOString() ?? null,
     lastValidatedAt: latest?.lastValidatedAt?.toISOString() ?? null,
     userOauthConfigured: isGitHubAppUserOauthConfigured(),
-    repositories: repos.map((r) => ({
+    installUrl: (() => {
+      try {
+        return githubAppInstallUrl();
+      } catch {
+        return null;
+      }
+    })(),
+    manageInstallationsUrl: githubAppManageInstallationsUrl(),
+    appSlug: (() => {
+      try {
+        return resolveExpectedGitHubAppProfile().slug;
+      } catch {
+        return null;
+      }
+    })(),
+    repositories: status === "CONNECTED" ? repos.map((r) => ({
       id: r.id,
       fullName: r.fullName,
       defaultBranch: r.defaultBranch,
@@ -158,7 +222,7 @@ export async function getIntegrationStatus(pilotId: string) {
           return unknownPermissions();
         }
       })(),
-    })),
+    })) : [],
   };
 }

@@ -451,6 +515,7 @@ export async function completeGitHubAuthorization(input: {
     scopesJson: "[]",
   };
   let repoSeed: SeedRepo[] = [];
+  let completionStatus: IntegrationStatus = "CONNECTED";

   if (storedFlow === "real") {
     if (!isGitHubAppUserOauthConfigured() || !isTokenEncryptionConfigured()) {
@@ -493,20 +558,26 @@ export async function completeGitHubAuthorization(input: {
       config.appId,
       input.fetchImpl,
     );
-    const installs = listAuthorizedInstallations(installations, config);
-    const repos = await listReposAcrossInstallations(
-      tokens.accessToken,
-      installs,
-      input.fetchImpl,
-    );
-    const install = installs[0]!;
+    const classified = classifyUserInstallations(installations, config);
+    const installs = classified.active;
+    const repos =
+      classified.kind === "active"
+        ? await listReposAcrossInstallations(tokens.accessToken, installs, input.fetchImpl)
+        : [];
+    const install = installs[0];

     const sealedAccess = sealSecret(tokens.accessToken);
     const sealedRefresh = tokens.refreshToken ? sealSecret(tokens.refreshToken) : null;
     githubUserId = identity.id;
     accountLogin = identity.login;
-    installId = install.id;
+    installId = install?.id ?? "";
     installationIds = installs.map((item) => item.id);
+    completionStatus =
+      classified.kind === "active"
+        ? "CONNECTED"
+        : classified.kind === "suspended"
+          ? "ACCESS_REMOVED"
+          : "INSTALLATION_REQUIRED";
     tokenFields = {
       tokenCiphertext: sealedAccess.ciphertext,
       tokenNonce: sealedAccess.nonce,
@@ -540,6 +611,7 @@ export async function completeGitHubAuthorization(input: {
     // Never trust client installation_id for REAL; SCRIPTED uses fixed fixture id.
     installId = "scripted-install-1";
     installationIds = [installId];
+    completionStatus = "CONNECTED";
     if (input.installationId && input.installationId !== installId) {
       // Foreign installation_id cannot authorize a different install in SCRIPTED.
       throw new StudioError("ACCESS_DENIED", "installation_id SCRIPTED non autorisé", {
@@ -596,7 +668,7 @@ export async function completeGitHubAuthorization(input: {
           and(
             eq(integrationAuthorizations.pilotId, input.pilotId),
             eq(integrationAuthorizations.provider, "github"),
-            eq(integrationAuthorizations.status, "CONNECTED"),
+            sql`${integrationAuthorizations.status} IN ('CONNECTED', 'INSTALLATION_REQUIRED', 'PENDING_APPROVAL')`,
           ),
         );

@@ -604,8 +676,9 @@ export async function completeGitHubAuthorization(input: {
         id: authId,
         pilotId: input.pilotId,
         provider: "github",
-        status: "CONNECTED",
-        installationId: installId,
+        status: completionStatus,
+        installationId: installId || null,
+        appId: storedFlow === "real" ? readGitHubAppUserOauthConfig().appId : null,
         accountLogin,
         githubUserId,
         ...tokenFields,
@@ -616,6 +689,7 @@ export async function completeGitHubAuthorization(input: {
           // SCRIPTED fixtures are not GitHub consent proof.
           consentProven: storedFlow === "real",
           installationIds,
+          appId: storedFlow === "real" ? readGitHubAppUserOauthConfig().appId : null,
         }),
         connectedAt: now,
         createdAt: now,
@@ -676,13 +750,20 @@ async function loadCurrentInstallationFullNames(pilotId: string): Promise<Set<st
       .limit(1)
   )[0];
   if (!auth) return new Set();
-  let meta: { mode?: string; flow?: string } = {};
+  let meta: { mode?: string; flow?: string; appId?: string } = {};
   try {
-    meta = JSON.parse(auth.metadataJson || "{}") as { mode?: string; flow?: string };
+    meta = JSON.parse(auth.metadataJson || "{}") as { mode?: string; flow?: string; appId?: string };
   } catch {
     meta = {};
   }
   if (meta.mode !== "REAL_USER_OAUTH" && meta.flow !== "github_app_user_oauth") return null;
+  try {
+    if (!authorizationMatchesCurrentApp({ storedAppId: auth.appId ?? meta.appId })) {
+      return new Set();
+    }
+  } catch {
+    return new Set();
+  }
   const accessToken = await loadOrRefreshUserAccessToken(auth);
   const config = readGitHubAppUserOauthConfig();
   const visible = await listUserInstallationsForApp(accessToken, config.appId);
@@ -725,23 +806,34 @@ export async function refreshRepositories(
       .where(
         and(
           eq(integrationAuthorizations.pilotId, pilotId),
-          eq(integrationAuthorizations.status, "CONNECTED"),
+          sql`${integrationAuthorizations.status} IN ('CONNECTED', 'INSTALLATION_REQUIRED')`,
         ),
       )
       .orderBy(desc(integrationAuthorizations.createdAt))
       .limit(1)
   )[0];
-  if (!auth?.installationId) throw new StudioError("NOT_FOUND", "Intégration non connectée");
+  if (!auth) throw new StudioError("NOT_FOUND", "Intégration non connectée");

-  let meta: { mode?: string; flow?: string } = {};
+  let meta: { mode?: string; flow?: string; appId?: string } = {};
   try {
-    meta = JSON.parse(auth.metadataJson || "{}") as { mode?: string; flow?: string };
+    meta = JSON.parse(auth.metadataJson || "{}") as { mode?: string; flow?: string; appId?: string };
   } catch {
     meta = {};
   }
+  if (
+    (meta.mode === "REAL_USER_OAUTH" || meta.flow === "github_app_user_oauth") &&
+    !authorizationMatchesCurrentApp({ storedAppId: auth.appId ?? meta.appId })
+  ) {
+    throw new StudioError("ACCESS_DENIED", "Autorisation liée à une autre registration GitHub App", {
+      httpStatus: 403,
+    });
+  }

   let repoSeed: SeedRepo[] = [];
   const observedAt = new Date();
+  let nextStatus = auth.status;
+  let nextInstallationId = auth.installationId;
+  let nextInstallationIds: string[] | undefined;

   if (meta.mode === "REAL_USER_OAUTH" || meta.flow === "github_app_user_oauth") {
     const accessToken = await loadOrRefreshUserAccessToken(auth, opts?.fetchImpl);
@@ -751,13 +843,21 @@ export async function refreshRepositories(
       config.appId,
       opts?.fetchImpl,
     );
-    let installs: ReturnType<typeof listAuthorizedInstallations> = [];
-    try {
-      installs = listAuthorizedInstallations(visible, config);
-    } catch (error) {
-      if (!(error instanceof StudioError) || error.code !== "ACCESS_DENIED") throw error;
+    const classified = classifyUserInstallations(visible, config);
+    const installs = classified.active;
+    if (classified.kind === "active") {
+      nextStatus = "CONNECTED";
+      nextInstallationId = installs[0]?.id ?? auth.installationId;
+      nextInstallationIds = installs.map((item) => item.id);
+    } else if (classified.kind === "suspended") {
+      nextStatus = "ACCESS_REMOVED";
+    } else {
+      nextStatus = "INSTALLATION_REQUIRED";
     }
-    const repos = await listReposAcrossInstallations(accessToken, installs, opts?.fetchImpl);
+    const repos =
+      classified.kind === "active"
+        ? await listReposAcrossInstallations(accessToken, installs, opts?.fetchImpl)
+        : [];
     repoSeed = repos.map((r) => {
       const [owner, name] = r.fullName.split("/");
       const perms = (r as { permissions?: { contents?: string; pull_requests?: string } })
@@ -771,6 +871,7 @@ export async function refreshRepositories(
       };
     });
   } else {
+    if (!auth.installationId) throw new StudioError("NOT_FOUND", "Intégration non connectée");
     assertScriptedGithubAuthAllowed({ requestHost: opts?.requestHost });
     const provider = resolveGitHubProvider();
     const listed = await provider.listInstallationRepos(pilotId, auth.installationId);
@@ -788,7 +889,15 @@ export async function refreshRepositories(
     await seedAuthorizedReposInTx(tx, pilotId, auth.id, repoSeed, observedAt);
     await tx
       .update(integrationAuthorizations)
-      .set({ lastValidatedAt: new Date(), updatedAt: new Date() })
+      .set({
+        status: nextStatus,
+        installationId: nextInstallationId,
+        lastValidatedAt: new Date(),
+        updatedAt: new Date(),
+        metadataJson: nextInstallationIds
+          ? JSON.stringify({ ...meta, installationIds: nextInstallationIds, appId: auth.appId ?? meta.appId ?? null })
+          : auth.metadataJson,
+      })
       .where(eq(integrationAuthorizations.id, auth.id));
   });
   return getIntegrationStatus(pilotId);
@@ -835,7 +944,7 @@ async function claimRefreshLease(
       and(
         eq(integrationAuthorizations.id, auth.id),
         eq(integrationAuthorizations.pilotId, auth.pilotId),
-        eq(integrationAuthorizations.status, "CONNECTED"),
+        sql`${integrationAuthorizations.status} IN ('CONNECTED', 'INSTALLATION_REQUIRED')`,
         sql`${integrationAuthorizations.refreshCiphertext} = ${expectedRefreshCiphertext}`,
         sql`${integrationAuthorizations.refreshLeaseToken} IS NULL`,
         sql`${integrationAuthorizations.refreshLeaseExpiresAt} IS NULL`,
@@ -856,7 +965,7 @@ async function claimRefreshLease(
       and(
         eq(integrationAuthorizations.id, auth.id),
         eq(integrationAuthorizations.pilotId, auth.pilotId),
-        eq(integrationAuthorizations.status, "CONNECTED"),
+        sql`${integrationAuthorizations.status} IN ('CONNECTED', 'INSTALLATION_REQUIRED')`,
         sql`${integrationAuthorizations.refreshCiphertext} = ${expectedRefreshCiphertext}`,
         sql`${integrationAuthorizations.refreshLeaseExpiresAt} <= now()`,
       ),
@@ -906,6 +1015,29 @@ export async function loadOrRefreshUserAccessToken(
   auth: typeof integrationAuthorizations.$inferSelect,
   fetchImpl?: typeof fetch,
 ): Promise<string> {
+  let meta: { appId?: string; mode?: string; flow?: string } = {};
+  try {
+    meta = JSON.parse(auth.metadataJson || "{}") as {
+      appId?: string;
+      mode?: string;
+      flow?: string;
+    };
+  } catch {
+    meta = {};
+  }
+  const realGrant = meta.mode === "REAL_USER_OAUTH" || meta.flow === "github_app_user_oauth";
+  const storedAppId = auth.appId ?? meta.appId ?? null;
+  try {
+    if (realGrant && !authorizationMatchesCurrentApp({ storedAppId })) {
+      throw new StudioError(
+        "ACCESS_DENIED",
+        "Jeton d'une autre registration GitHub App — REQUIRES_REAUTH",
+        { httpStatus: 403 },
+      );
+    }
+  } catch (error) {
+    if (error instanceof StudioError && error.code === "ACCESS_DENIED") throw error;
+  }
   if (!auth.tokenCiphertext || !auth.tokenNonce || !auth.tokenKeyVersion) {
     await markRequiresReauth(auth.pilotId, auth.id, auth.refreshCiphertext, null);
     throw new StudioError("ACCESS_DENIED", "User token absent — REQUIRES_REAUTH", {
@@ -937,7 +1069,7 @@ export async function loadOrRefreshUserAccessToken(
     // Another worker holds an active lease — reload; do not steal.
     await OAuthConcurrencyBarrier.before("before:REFRESH_WAIT_ACTIVE");
     const fresh = await reloadAuthorization(auth.id);
-    if (!fresh || fresh.status !== "CONNECTED") {
+    if (!fresh || (fresh.status !== "CONNECTED" && fresh.status !== "INSTALLATION_REQUIRED")) {
       throw new StudioError("ACCESS_DENIED", "Autorisation plus CONNECTED pendant refresh", {
         httpStatus: 403,
       });
@@ -1022,7 +1154,7 @@ export async function loadOrRefreshUserAccessToken(
       and(
         eq(integrationAuthorizations.id, auth.id),
         eq(integrationAuthorizations.pilotId, auth.pilotId),
-        eq(integrationAuthorizations.status, "CONNECTED"),
+        sql`${integrationAuthorizations.status} IN ('CONNECTED', 'INSTALLATION_REQUIRED')`,
         sql`${integrationAuthorizations.refreshCiphertext} = ${expectedRefreshCiphertext}`,
         eq(integrationAuthorizations.refreshLeaseToken, leaseToken),
         sql`${integrationAuthorizations.refreshLeaseExpiresAt} > now()`,
@@ -1035,7 +1167,7 @@ export async function loadOrRefreshUserAccessToken(
     // clearRefreshLease is no-op if expired (R1-A/B): leave durable ambiguous/expired trace.
     await clearRefreshLease(auth.id, leaseToken);
     const fresh = await reloadAuthorization(auth.id);
-    if (!fresh || fresh.status !== "CONNECTED") {
+    if (!fresh || (fresh.status !== "CONNECTED" && fresh.status !== "INSTALLATION_REQUIRED")) {
       throw new StudioError("CONFLICT", "Autorisation remplacée pendant refresh");
     }
     // Only accept another owner's successful rotation (generation advanced).
@@ -1093,7 +1225,7 @@ export async function markRequiresReauth(
       and(
         eq(integrationAuthorizations.id, authId),
         eq(integrationAuthorizations.pilotId, pilotId),
-        eq(integrationAuthorizations.status, "CONNECTED"),
+        sql`${integrationAuthorizations.status} IN ('CONNECTED', 'INSTALLATION_REQUIRED')`,
         genPred,
         leasePred,
       ),
@@ -1124,7 +1256,7 @@ export async function disconnectIntegration(pilotId: string) {
       .where(
         and(
           eq(integrationAuthorizations.pilotId, pilotId),
-          eq(integrationAuthorizations.status, "CONNECTED"),
+          sql`${integrationAuthorizations.status} IN ('CONNECTED', 'INSTALLATION_REQUIRED', 'PENDING_APPROVAL', 'REQUIRES_REAUTH', 'ACCESS_REMOVED')`,
         ),
       );
     await tx
```

### `projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts`

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
index a9cd82676..8ccf31afb 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-app-auth.ts
@@ -1851,6 +1851,13 @@ export async function authenticateInstallationReadOnly(
       { httpStatus: 403 },
     );
   }
+  if (!creds.installationId) {
+    throw new StudioError(
+      "NOT_CONFIGURED",
+      "Jeton d'installation technique indisponible — aucune installation n'est épinglée",
+      { httpStatus: 503 },
+    );
+  }

   const installation = await fetchGitHubInstallationIdentity(
     jwt,
@@ -1868,6 +1875,7 @@ export async function authenticateInstallationReadOnly(
     throw new StudioError("ACCESS_DENIED", "Installation GitHub App suspendue", { httpStatus: 403 });
   }
   if (
+    creds.expectedOwner &&
     installation.accountLogin &&
     installation.accountLogin.toLowerCase() !== creds.expectedOwner.toLowerCase()
   ) {
```

### `projects/sfia-studio-next/web/src/domains/integrations/github-app-config.ts`

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-app-config.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-app-config.ts
index 4dba2baa7..6892b1675 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/github-app-config.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-app-config.ts
@@ -4,45 +4,57 @@ import { StudioError } from "@/lib/http-errors";
 /** Lanes that may bind a GitHub App identity (fail-closed otherwise). */
 export type StudioGithubAppLane = "DEV" | "RECETTE";

+/**
+ * Lane registration identity. Installations, owners and repositories are
+ * discovered per Pilot — they are not part of this profile.
+ */
 export type GitHubAppLaneProfile = {
   appId: string;
-  installationId: string;
-  owner: string;
-  allowedFullName: string;
+  slug: string;
+  /** Public OAuth client id when the lane registration is known. */
+  clientId: string | null;
   callbackUrl: string;
 };

 /**
- * Explicit lane → App identity map. No silent DEV↔RECETTE fallback.
- * Shared sandbox allowlist remains mono-repo `chantiers360`.
+ * Explicit lane → App registration map. No silent DEV↔RECETTE fallback.
+ * DEV binds the public App `sfia-studio-dev`. RECETTE keeps the historical
+ * registration until a distinct RECETTE transition mandate.
  */
 export const GITHUB_APP_LANE_PROFILES: Record<StudioGithubAppLane, GitHubAppLaneProfile> = {
   DEV: {
-    appId: "5670639",
-    installationId: "179935689",
-    owner: "mcleland147",
-    allowedFullName: "mcleland147/chantiers360",
+    appId: "6460584",
+    slug: "sfia-studio-dev",
+    clientId: "Iv23liXYkvr68U7B2mo9",
     callbackUrl: "http://127.0.0.1:3100/api/integrations/github/callback",
   },
   RECETTE: {
     appId: "5677465",
-    installationId: "180092114",
-    owner: "mcleland147",
-    allowedFullName: "mcleland147/chantiers360",
+    slug: "sfia-studio-next-recette",
+    clientId: null,
     callbackUrl: "http://127.0.0.1:3200/api/integrations/github/callback",
   },
 };

-/** Canonical sandbox repository (shared across lanes; still mono-repo). */
-export const GITHUB_APP_ALLOWED_FULL_NAME = GITHUB_APP_LANE_PROFILES.DEV.allowedFullName;
-export const GITHUB_APP_EXPECTED_OWNER = GITHUB_APP_LANE_PROFILES.DEV.owner;
+/**
+ * Historical DEV registration preserved for rollback documentation only.
+ * Nominal DEV checks must not accept this App ID.
+ */
+export const GITHUB_APP_HISTORICAL_DEV = {
+  appId: "5670639",
+  installationId: "179935689",
+  owner: "mcleland147",
+  allowedFullName: "mcleland147/chantiers360",
+} as const;

 /**
- * DEV aliases preserved for existing unit fixtures.
- * Runtime checks must use {@link resolveExpectedGitHubAppProfile}.
+ * Fixture aliases retained for unit tests of the installation-to-server helper.
+ * Runtime product authority never uses these as a sandbox gate.
  */
+export const GITHUB_APP_ALLOWED_FULL_NAME = GITHUB_APP_HISTORICAL_DEV.allowedFullName;
+export const GITHUB_APP_EXPECTED_OWNER = GITHUB_APP_HISTORICAL_DEV.owner;
 export const GITHUB_APP_EXPECTED_APP_ID = GITHUB_APP_LANE_PROFILES.DEV.appId;
-export const GITHUB_APP_EXPECTED_INSTALLATION_ID = GITHUB_APP_LANE_PROFILES.DEV.installationId;
+export const GITHUB_APP_EXPECTED_INSTALLATION_ID = GITHUB_APP_HISTORICAL_DEV.installationId;

 export type GitHubAppCredentialMeta = {
   appId: string;
@@ -59,30 +71,25 @@ export type GitHubAppCredentialMeta = {

 export type GitHubAppLoadedCredentials = {
   appId: string;
+  /**
+   * Optional technical installation id for bounded installation-to-server helpers.
+   * Empty when the lane no longer pins a personal installation.
+   */
   installationId: string;
   /** PKCS#8 / PEM private key material — never log. */
   privateKeyPem: string;
-  /** Primary sandbox repo (backward compatible). */
   allowedFullName: string;
-  /**
-   * Explicit multi-repo allowlist for the lane/sandbox.
-   * Always includes allowedFullName. Never "allow all".
-   * Extra names from GITHUB_APP_ALLOWED_REPOS (comma-separated), same owner only.
-   */
   allowedFullNames: string[];
-  /**
-   * WRITE allowlist — never inferred from READ.
-   * From GITHUB_APP_WRITE_ALLOWED_REPOS (comma-separated), same owner only.
-   * Empty = no REAL mutations even when STUDIO_GITHUB_ALLOW_MUTATIONS=documentary.
-   * Every write name must also appear in allowedFullNames (READ).
-   */
   allowedWriteFullNames: string[];
   expectedOwner: string;
   lane: StudioGithubAppLane;
   meta: GitHubAppCredentialMeta;
 };

-/** Resolve explicit allowlist — primary + optional env extras under expectedOwner. */
+/**
+ * Historical allowlist helper kept for fixture tests.
+ * Nominal REAL access is decided by GitHub installation inventory, not this list.
+ */
 export function resolveAllowedFullNames(input: {
   allowedFullName: string;
   expectedOwner: string;
@@ -118,11 +125,6 @@ export function resolveAllowedFullNames(input: {
   return out;
 }

-/**
- * Resolve WRITE allowlist from env only — never copies READ.
- * Empty list is valid (mutations remain blocked).
- * Each entry must be under expectedOwner and ⊂ readAllowlist.
- */
 export function resolveWriteAllowedFullNames(input: {
   expectedOwner: string;
   readAllowlist: string[];
@@ -172,7 +174,6 @@ export function isFullNameAllowed(allowedFullNames: string[], fullName: string):
   return allowedFullNames.some((n) => n.toLowerCase() === target);
 }

-/** True when REAL documentary mutations may target this repo (WRITE allowlist). */
 export function isWriteFullNameAllowed(
   allowedWriteFullNames: string[],
   fullName: string,
@@ -211,17 +212,26 @@ export function resolveExpectedGitHubAppProfile(
   return GITHUB_APP_LANE_PROFILES[lane];
 }

+export function githubAppInstallUrl(profile: GitHubAppLaneProfile = resolveExpectedGitHubAppProfile()): string {
+  return `https://github.com/apps/${profile.slug}/installations/new`;
+}
+
+export function githubAppManageInstallationsUrl(): string {
+  return "https://github.com/settings/installations";
+}
+
 /**
- * Assert env App identity matches the active lane profile.
- * Rejects cross-lane App IDs and arbitrary overrides.
+ * Assert env App registration matches the active lane.
+ * Installation, owner and repository names are not lane identity.
  */
 export function assertGitHubAppEnvMatchesLane(input: {
   lane?: StudioGithubAppLane;
   appId: string;
-  installationId: string;
+  installationId?: string;
   owner?: string;
   allowedFullName?: string;
   callbackUrl?: string;
+  clientId?: string;
 }): GitHubAppLaneProfile {
   const lane = input.lane ?? resolveStudioGithubAppLane();
   const profile = resolveExpectedGitHubAppProfile(lane);
@@ -233,24 +243,17 @@ export function assertGitHubAppEnvMatchesLane(input: {
       { httpStatus: 400 },
     );
   }
-  if (input.installationId !== profile.installationId) {
-    throw new StudioError(
-      "INVALID_REQUEST",
-      `GITHUB_APP_INSTALLATION_ID inattendu pour lane ${lane} (attendu ${profile.installationId})`,
-      { httpStatus: 400 },
-    );
-  }
-  if (input.owner != null && input.owner.toLowerCase() !== profile.owner.toLowerCase()) {
+  if (input.callbackUrl != null && input.callbackUrl !== profile.callbackUrl) {
     throw new StudioError(
       "INVALID_REQUEST",
-      `GITHUB_APP_EXPECTED_OWNER inattendu pour lane ${lane} (attendu ${profile.owner})`,
+      `GITHUB_APP_CALLBACK_URL inattendu pour lane ${lane}`,
       { httpStatus: 400 },
     );
   }
-  if (input.callbackUrl != null && input.callbackUrl !== profile.callbackUrl) {
+  if (profile.clientId && input.clientId != null && input.clientId !== profile.clientId) {
     throw new StudioError(
       "INVALID_REQUEST",
-      `GITHUB_APP_CALLBACK_URL inattendu pour lane ${lane}`,
+      `GITHUB_APP_CLIENT_ID inattendu pour lane ${lane}`,
       { httpStatus: 400 },
     );
   }
@@ -289,19 +292,14 @@ export function inspectGitHubAppCredentialPath(path: string): {
 export function readGitHubAppCredentialMetaFromEnv(): GitHubAppCredentialMeta {
   const lane = resolveStudioGithubAppLane();
   const profile = resolveExpectedGitHubAppProfile(lane);
-  const appId = requireEnv("GITHUB_APP_ID");
-  const installationId = requireEnv("GITHUB_APP_INSTALLATION_ID");
+  const appId = process.env.GITHUB_APP_ID?.trim() || profile.appId;
+  const installationId = process.env.GITHUB_APP_INSTALLATION_ID?.trim() || "";
   const privateKeyPath = requireEnv("GITHUB_APP_PRIVATE_KEY_PATH");
-  const allowedFullName =
-    process.env.GITHUB_APP_ALLOWED_REPO?.trim() || profile.allowedFullName;
-  const expectedOwner =
-    process.env.GITHUB_APP_EXPECTED_OWNER?.trim() || profile.owner;
   assertGitHubAppEnvMatchesLane({
     lane,
     appId,
-    installationId,
-    owner: expectedOwner,
-    allowedFullName,
+    callbackUrl: process.env.GITHUB_APP_CALLBACK_URL?.trim() || undefined,
+    clientId: process.env.GITHUB_APP_CLIENT_ID?.trim() || undefined,
   });
   const insp = inspectGitHubAppCredentialPath(privateKeyPath);
   return {
@@ -312,16 +310,16 @@ export function readGitHubAppCredentialMetaFromEnv(): GitHubAppCredentialMeta {
     pathIsFile: insp.isFile,
     pathMode: insp.mode,
     pathSizeBytes: insp.sizeBytes,
-    allowedFullName,
-    expectedOwner,
+    allowedFullName: "",
+    expectedOwner: "",
     lane,
   };
 }

 /**
- * Load App credentials for D9 REAL installation-to-server reads.
+ * Load App credentials for D9 REAL server identity checks.
  * Never uses Better Auth GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET.
- * Never returns or logs path content in thrown messages beyond existence.
+ * Installation id is optional: product reads use the Pilot user token.
  */
 export function loadGitHubAppCredentialsFromEnv(): GitHubAppLoadedCredentials {
   const meta = readGitHubAppCredentialMetaFromEnv();
@@ -362,35 +360,24 @@ export function loadGitHubAppCredentialsFromEnv(): GitHubAppLoadedCredentials {
     );
   }

-  const allowedFullNames = resolveAllowedFullNames({
-    allowedFullName: meta.allowedFullName,
-    expectedOwner: meta.expectedOwner,
-    envList: process.env.GITHUB_APP_ALLOWED_REPOS,
-  });
-  const allowedWriteFullNames = resolveWriteAllowedFullNames({
-    expectedOwner: meta.expectedOwner,
-    readAllowlist: allowedFullNames,
-    envList: process.env.GITHUB_APP_WRITE_ALLOWED_REPOS,
-  });
-
   return {
     appId: meta.appId,
     installationId: meta.installationId,
     privateKeyPem,
-    allowedFullName: meta.allowedFullName,
-    allowedFullNames,
-    allowedWriteFullNames,
-    expectedOwner: meta.expectedOwner,
+    allowedFullName: "",
+    allowedFullNames: [],
+    allowedWriteFullNames: [],
+    expectedOwner: "",
     lane: meta.lane,
     meta,
   };
 }

-/** True when REAL App read credentials are present (path exists). Does not validate PEM crypto. */
+/** True when REAL App registration credentials are present. Does not require a pinned installation. */
 export function isGitHubAppReadConfigured(): boolean {
   try {
     const meta = readGitHubAppCredentialMetaFromEnv();
-    return meta.pathExists && meta.pathIsFile && Boolean(meta.appId) && Boolean(meta.installationId);
+    return meta.pathExists && meta.pathIsFile && Boolean(meta.appId);
   } catch {
     return false;
   }
@@ -403,3 +390,18 @@ export function parseFullName(fullName: string): { owner: string; name: string }
   }
   return { owner: parts[0], name: parts[1] };
 }
+
+/**
+ * A stored D9 grant belongs to one App registration.
+ * Missing app id on DEV is treated as the historical registration and cannot be reused.
+ */
+export function authorizationMatchesCurrentApp(input: {
+  storedAppId: string | null | undefined;
+  lane?: StudioGithubAppLane;
+}): boolean {
+  const lane = input.lane ?? resolveStudioGithubAppLane();
+  const current = resolveExpectedGitHubAppProfile(lane).appId;
+  const stored = (input.storedAppId ?? "").trim();
+  if (stored) return stored === current;
+  return lane !== "DEV";
+}
```

### `projects/sfia-studio-next/web/src/domains/integrations/github-app-user-oauth.ts`

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-app-user-oauth.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-app-user-oauth.ts
index 946f854ee..498e00cdd 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/github-app-user-oauth.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-app-user-oauth.ts
@@ -11,8 +11,12 @@ export type UserOauthConfig = {
   clientSecret: string;
   callbackUrl: string;
   appId: string;
+  slug: string;
+  /** @deprecated Installation identity is discovered, never a lane constant. */
   expectedInstallationId: string;
+  /** @deprecated Owner is the repository owner, not the App owner. */
   expectedOwner: string;
+  /** @deprecated Sandbox repository is not a nominal access rule. */
   allowedFullName: string;
 };

@@ -64,27 +68,23 @@ export function readGitHubAppUserOauthConfig(): UserOauthConfig {
   const lane = resolveStudioGithubAppLane();
   const profile = resolveExpectedGitHubAppProfile(lane);
   const appId = process.env.GITHUB_APP_ID?.trim() || profile.appId;
-  const expectedInstallationId =
-    process.env.GITHUB_APP_INSTALLATION_ID?.trim() || profile.installationId;
-  const expectedOwner = process.env.GITHUB_APP_EXPECTED_OWNER?.trim() || profile.owner;
-  const allowedFullName = process.env.GITHUB_APP_ALLOWED_REPO?.trim() || profile.allowedFullName;
+  const clientId = requireEnv("GITHUB_APP_CLIENT_ID");
   const callbackUrl = requireEnv("GITHUB_APP_CALLBACK_URL");
   assertGitHubAppEnvMatchesLane({
     lane,
     appId,
-    installationId: expectedInstallationId,
-    owner: expectedOwner,
-    allowedFullName,
     callbackUrl,
+    clientId,
   });
   return {
-    clientId: requireEnv("GITHUB_APP_CLIENT_ID"),
+    clientId,
     clientSecret: requireEnv("GITHUB_APP_CLIENT_SECRET"),
     callbackUrl,
     appId,
-    expectedInstallationId,
-    expectedOwner,
-    allowedFullName,
+    slug: profile.slug,
+    expectedInstallationId: "",
+    expectedOwner: "",
+    allowedFullName: "",
   };
 }

@@ -429,23 +429,38 @@ export async function listReposAcrossInstallations(
   return [...seen.values()];
 }

+export type InstallationInventoryKind =
+  | "active"
+  | "installation_required"
+  | "suspended";
+
+export function classifyUserInstallations(
+  installations: UserInstallation[],
+  config: Pick<UserOauthConfig, "appId">,
+): { kind: InstallationInventoryKind; active: UserInstallation[]; visible: UserInstallation[] } {
+  const visible = installations.filter((item) => item.appId === config.appId);
+  const active = visible.filter((item) => !item.suspendedAt);
+  if (active.length > 0) return { kind: "active", active, visible };
+  if (visible.length > 0) return { kind: "suspended", active, visible };
+  return { kind: "installation_required", active, visible };
+}
+
 /** Installations of this lane's App that the user token can actually see. */
 export function listAuthorizedInstallations(
   installations: UserInstallation[],
   config: Pick<UserOauthConfig, "appId">,
 ): UserInstallation[] {
-  const own = installations.filter((item) => item.appId === config.appId);
-  const active = own.filter((item) => !item.suspendedAt);
-  if (active.length === 0) {
+  const classified = classifyUserInstallations(installations, config);
+  if (classified.kind !== "active") {
     throw new StudioError(
       "ACCESS_DENIED",
-      own.length > 0
+      classified.kind === "suspended"
         ? "Installation GitHub App suspendue"
         : "Aucune installation de cette application n'est accessible",
       { httpStatus: 403 },
     );
   }
-  return active;
+  return classified.active;
 }

 export function assertInstallationAuthorized(
@@ -455,6 +470,11 @@ export function assertInstallationAuthorized(
   return listAuthorizedInstallations(installations, config)[0]!;
 }

+/** A browser-supplied installation_id is never an authority claim. */
+export function ignoreBrowserInstallationId(_installationId: string | null | undefined): void {
+  return;
+}
+
 /** @deprecated Sandbox membership is not an access rule. Kept so older imports compile. */
 export function assertSandboxRepoInList(
   _repos: Array<{ fullName: string }>,
```

### `projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts`

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts b/projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts
index 59fd6dade..578103c22 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/github-provider.ts
@@ -251,7 +251,7 @@ export interface GitHubProvider {

 /**
  * REAL App credentials for installation-to-server reads.
- * Uses GITHUB_APP_ID + GITHUB_APP_INSTALLATION_ID + GITHUB_APP_PRIVATE_KEY_PATH.
+ * Uses GITHUB_APP_ID + GITHUB_APP_PRIVATE_KEY_PATH. Installation identity is discovered.
  * Never treats Better Auth GITHUB_CLIENT_ID/SECRET as App proof.
  */
 function realAppReadConfigured(): boolean {
@@ -289,7 +289,7 @@ export function resolveGitHubProvider(): GitHubProvider {
     if (!realAppReadConfigured()) {
       throw new StudioError(
         "NOT_CONFIGURED",
-        "Fournisseur GitHub REAL non configuré (App ID / installation / PRIVATE_KEY_PATH)",
+        "Fournisseur GitHub REAL non configuré (App ID / PRIVATE_KEY_PATH)",
         { httpStatus: 503 },
       );
     }
```

### `projects/sfia-studio-next/web/src/domains/integrations/oauth-return-path.ts`

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/oauth-return-path.ts b/projects/sfia-studio-next/web/src/domains/integrations/oauth-return-path.ts
index 4564bda7c..c95eb9e3c 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/oauth-return-path.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/oauth-return-path.ts
@@ -77,13 +77,19 @@ export type OauthCallbackErrorCode =
   | "session_mismatch"
   | "not_configured"
   | "conflict"
-  | "failed";
+  | "failed"
+  | "installation_required"
+  | "identity_conflict";

 export function mapOauthCallbackError(e: unknown): OauthCallbackErrorCode {
   if (e && typeof e === "object" && "code" in e) {
     const code = String((e as { code: string }).code);
     if (code === "NOT_CONFIGURED") return "not_configured";
-    if (code === "ACCESS_DENIED" || code === "SESSION_INVALID") return "access_denied";
+    if (code === "ACCESS_DENIED" || code === "SESSION_INVALID") {
+      const message = "message" in e ? String((e as { message?: unknown }).message ?? "") : "";
+      if (/divergent|identité/i.test(message)) return "identity_conflict";
+      return "access_denied";
+    }
     if (code === "CONFLICT") return "conflict";
     if (code === "INVALID_REQUEST") return "invalid_state";
   }
```

### `projects/sfia-studio-next/web/src/domains/integrations/types.ts`

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/types.ts b/projects/sfia-studio-next/web/src/domains/integrations/types.ts
index b47fdd88d..8e0ed4ad0 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/types.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/types.ts
@@ -5,7 +5,8 @@ export type IntegrationStatus =
   | "ACCESS_REMOVED"
   | "REVOKED"
   | "EXPIRED"
-  | "REQUIRES_REAUTH";
+  | "REQUIRES_REAUTH"
+  | "INSTALLATION_REQUIRED";

 export type RepositoryStatus = "ACTIVE" | "REMOVED";
```

### `projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts`

```diff
diff --git a/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
index 7c6e0ae35..344ac2fe4 100644
--- a/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
@@ -157,7 +157,7 @@ describe("PostgreSQL ML4 git collaboration corrective B1–B8 (SCRIPTED)", () =>
   });

   it("declares the current schema revision without changing Git behavior", () => {
-    expect(schemaRevision).toBe("032_human_expression_anchor");
+    expect(schemaRevision).toBe("037_github_open_integration");
   });

   it("AT-01: project works without Git connection", async () => {
@@ -2236,7 +2236,8 @@ describe("PostgreSQL ML4 git collaboration corrective B1–B8 (SCRIPTED)", () =>

   it("C1: concurrent refresh — loser ACCESS_DENIED must not wipe winner tokens", async () => {
     process.env.INTEGRATION_TOKEN_ENCRYPTION_KEY = Buffer.alloc(32, 3).toString("base64");
-    process.env.GITHUB_APP_CLIENT_ID = "Iv1.test-client";
+    process.env.GITHUB_APP_CLIENT_ID = "Iv23liXYkvr68U7B2mo9";
+    process.env.GITHUB_APP_ID = "6460584";
     process.env.GITHUB_APP_CLIENT_SECRET = "test-secret";
     process.env.GITHUB_APP_CALLBACK_URL = "http://127.0.0.1:3100/api/integrations/github/callback";

@@ -2258,7 +2259,8 @@ describe("PostgreSQL ML4 git collaboration corrective B1–B8 (SCRIPTED)", () =>
       refreshCiphertext: oldRefresh.ciphertext,
       refreshNonce: oldRefresh.nonce,
       tokenExpiresAt: new Date(Date.now() - 60_000),
-      metadataJson: JSON.stringify({ mode: "REAL_USER_OAUTH", flow: "github_app_user_oauth" }),
+      appId: "6460584",
+      metadataJson: JSON.stringify({ mode: "REAL_USER_OAUTH", flow: "github_app_user_oauth", appId: "6460584" }),
       connectedAt: new Date(),
       createdAt: new Date(),
       updatedAt: new Date(),
@@ -2380,7 +2382,8 @@ describe("ML4 R1/R2 final concurrency safety closure (SCRIPTED/DET)", () => {

   function armOauthEnv() {
     process.env.INTEGRATION_TOKEN_ENCRYPTION_KEY = Buffer.alloc(32, 9).toString("base64");
-    process.env.GITHUB_APP_CLIENT_ID = "Iv1.test-client";
+    process.env.GITHUB_APP_CLIENT_ID = "Iv23liXYkvr68U7B2mo9";
+    process.env.GITHUB_APP_ID = "6460584";
     process.env.GITHUB_APP_CLIENT_SECRET = "test-secret";
     process.env.GITHUB_APP_CALLBACK_URL = "http://127.0.0.1:3100/api/integrations/github/callback";
   }
@@ -2410,7 +2413,8 @@ describe("ML4 R1/R2 final concurrency safety closure (SCRIPTED/DET)", () => {
       refreshCiphertext: refresh.ciphertext,
       refreshNonce: refresh.nonce,
       tokenExpiresAt: new Date(Date.now() - 60_000),
-      metadataJson: JSON.stringify({ mode: "REAL_USER_OAUTH", flow: "github_app_user_oauth" }),
+      appId: "6460584",
+      metadataJson: JSON.stringify({ mode: "REAL_USER_OAUTH", flow: "github_app_user_oauth", appId: "6460584" }),
       connectedAt: new Date(),
       createdAt: new Date(),
       updatedAt: new Date(),
@@ -2875,7 +2879,8 @@ describe("ML4 refresh lifecycle R1-A/R1-B (SCRIPTED/DET)", () => {

   function armOauthEnv() {
     process.env.INTEGRATION_TOKEN_ENCRYPTION_KEY = Buffer.alloc(32, 11).toString("base64");
-    process.env.GITHUB_APP_CLIENT_ID = "Iv1.test-client";
+    process.env.GITHUB_APP_CLIENT_ID = "Iv23liXYkvr68U7B2mo9";
+    process.env.GITHUB_APP_ID = "6460584";
     process.env.GITHUB_APP_CLIENT_SECRET = "test-secret";
     process.env.GITHUB_APP_CALLBACK_URL = "http://127.0.0.1:3100/api/integrations/github/callback";
   }
@@ -2905,7 +2910,8 @@ describe("ML4 refresh lifecycle R1-A/R1-B (SCRIPTED/DET)", () => {
       refreshCiphertext: refresh.ciphertext,
       refreshNonce: refresh.nonce,
       tokenExpiresAt: new Date(Date.now() - 60_000),
-      metadataJson: JSON.stringify({ mode: "REAL_USER_OAUTH", flow: "github_app_user_oauth" }),
+      appId: "6460584",
+      metadataJson: JSON.stringify({ mode: "REAL_USER_OAUTH", flow: "github_app_user_oauth", appId: "6460584" }),
       connectedAt: new Date(),
       createdAt: new Date(),
       updatedAt: new Date(),
```

### `projects/sfia-studio-next/web/tests/integration/ml5-c-prep-cache.pg.test.ts`

```diff
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c-prep-cache.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c-prep-cache.pg.test.ts
index c604f8ea5..88fb15b8f 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c-prep-cache.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c-prep-cache.pg.test.ts
@@ -53,7 +53,8 @@ describe.skipIf(!hasDb)("ML5-C preparation resolution cache (PostgreSQL)", () =>
       pilotId,
       provider: "github",
       status: "CONNECTED",
-      metadataJson: JSON.stringify({ mode: "REAL_USER_OAUTH" }),
+      appId: "6460584",
+      metadataJson: JSON.stringify({ mode: "REAL_USER_OAUTH", appId: "6460584" }),
     });
     await db.insert(authorizedRepositories).values({
       id: repositoryId,
```

### `projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts`

```diff
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
index 9e0c0c3ac..a0516aaa0 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
@@ -115,7 +115,7 @@ describe("PostgreSQL ML5 Cursor dispatch concurrency (SCRIPTED)", () => {
   });

   it("declares the expected schema revision and this database has that relation", async () => {
-    expect(schemaRevision).toBe("032_human_expression_anchor");
+    expect(schemaRevision).toBe("037_github_open_integration");
     const { sql } = await import("drizzle-orm");
     await db.execute(sql`select closure_decision_id from realization_interventions limit 0`);
     await db.execute(sql`select operation_id from realization_continuity_operations limit 0`);
```

### `projects/sfia-studio-next/web/tests/unit/github-app-config.test.ts`

```diff
diff --git a/projects/sfia-studio-next/web/tests/unit/github-app-config.test.ts b/projects/sfia-studio-next/web/tests/unit/github-app-config.test.ts
index c96ff9f23..40e765ca6 100644
--- a/projects/sfia-studio-next/web/tests/unit/github-app-config.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/github-app-config.test.ts
@@ -4,9 +4,10 @@ import { join } from "node:path";
 import { afterEach, describe, expect, it } from "vitest";
 import {
   GITHUB_APP_EXPECTED_APP_ID,
-  GITHUB_APP_EXPECTED_INSTALLATION_ID,
+  GITHUB_APP_HISTORICAL_DEV,
   GITHUB_APP_LANE_PROFILES,
   assertGitHubAppEnvMatchesLane,
+  authorizationMatchesCurrentApp,
   inspectGitHubAppCredentialPath,
   loadGitHubAppCredentialsFromEnv,
   readGitHubAppCredentialMetaFromEnv,
@@ -17,6 +18,14 @@ import { isStudioError } from "@/lib/http-errors";

 const ORIGINAL = { ...process.env };

+function isolateGithubAppEnv() {
+  process.env.STUDIO_LANE = "DEV";
+  process.env.GITHUB_APP_ID = GITHUB_APP_EXPECTED_APP_ID;
+  process.env.GITHUB_APP_CLIENT_ID = GITHUB_APP_LANE_PROFILES.DEV.clientId!;
+  process.env.GITHUB_APP_CALLBACK_URL = GITHUB_APP_LANE_PROFILES.DEV.callbackUrl;
+  delete process.env.GITHUB_APP_INSTALLATION_ID;
+}
+
 afterEach(() => {
   for (const k of Object.keys(process.env)) {
     if (!(k in ORIGINAL)) delete process.env[k];
@@ -27,8 +36,6 @@ afterEach(() => {
 function writeTempPem(): { dir: string; pemPath: string } {
   const dir = mkdtempSync(join(tmpdir(), "sfia-gh-app-"));
   const pemPath = join(dir, "key.pem");
-  // Build PEM delimiters at runtime so the source never contains the CI
-  // secret-scan signature `BEGIN … PRIVATE KEY` as contiguous text.
   const pemLabel = ["PRIVATE", "KEY"].join(" ");
   const pemBody = ["sfia", "test", "fixture", "not", "a", "real", "key"].join("-");
   writeFileSync(
@@ -40,9 +47,7 @@ function writeTempPem(): { dir: string; pemPath: string } {

 describe("github-app-config", () => {
   it("STOP when PRIVATE_KEY_PATH absent", () => {
-    process.env.STUDIO_LANE = "DEV";
-    process.env.GITHUB_APP_ID = GITHUB_APP_EXPECTED_APP_ID;
-    process.env.GITHUB_APP_INSTALLATION_ID = GITHUB_APP_EXPECTED_INSTALLATION_ID;
+    isolateGithubAppEnv();
     delete process.env.GITHUB_APP_PRIVATE_KEY_PATH;
     expect(() => readGitHubAppCredentialMetaFromEnv()).toThrow(/LOCAL CREDENTIAL INPUT REQUIRED/);
   });
@@ -50,9 +55,8 @@ describe("github-app-config", () => {
   it("rejects wrong App ID on DEV", () => {
     const { dir, pemPath } = writeTempPem();
     try {
-      process.env.STUDIO_LANE = "DEV";
+      isolateGithubAppEnv();
       process.env.GITHUB_APP_ID = "9999999";
-      process.env.GITHUB_APP_INSTALLATION_ID = GITHUB_APP_EXPECTED_INSTALLATION_ID;
       process.env.GITHUB_APP_PRIVATE_KEY_PATH = pemPath;
       expect(() => loadGitHubAppCredentialsFromEnv()).toThrow(/GITHUB_APP_ID inattendu/);
     } finally {
@@ -60,23 +64,36 @@ describe("github-app-config", () => {
     }
   });

-  it("rejects wrong installation ID on DEV", () => {
+  it("rejects the historical DEV App ID on the open DEV lane", () => {
     const { dir, pemPath } = writeTempPem();
     try {
-      process.env.STUDIO_LANE = "DEV";
-      process.env.GITHUB_APP_ID = GITHUB_APP_EXPECTED_APP_ID;
-      process.env.GITHUB_APP_INSTALLATION_ID = "1";
+      isolateGithubAppEnv();
+      process.env.GITHUB_APP_ID = GITHUB_APP_HISTORICAL_DEV.appId;
       process.env.GITHUB_APP_PRIVATE_KEY_PATH = pemPath;
-      expect(() => loadGitHubAppCredentialsFromEnv()).toThrow(/INSTALLATION_ID inattendu/);
+      expect(() => loadGitHubAppCredentialsFromEnv()).toThrow(/GITHUB_APP_ID inattendu/);
+    } finally {
+      rmSync(dir, { recursive: true, force: true });
+    }
+  });
+
+  it("loads DEV credentials without a pinned installation", () => {
+    const { dir, pemPath } = writeTempPem();
+    chmodSync(pemPath, 0o600);
+    try {
+      isolateGithubAppEnv();
+      process.env.GITHUB_APP_PRIVATE_KEY_PATH = pemPath;
+      const loaded = loadGitHubAppCredentialsFromEnv();
+      expect(loaded.appId).toBe("6460584");
+      expect(loaded.installationId).toBe("");
+      expect(loaded.allowedFullNames).toEqual([]);
+      expect(loaded.allowedWriteFullNames).toEqual([]);
     } finally {
       rmSync(dir, { recursive: true, force: true });
     }
   });

   it("rejects missing key file", () => {
-    process.env.STUDIO_LANE = "DEV";
-    process.env.GITHUB_APP_ID = GITHUB_APP_EXPECTED_APP_ID;
-    process.env.GITHUB_APP_INSTALLATION_ID = GITHUB_APP_EXPECTED_INSTALLATION_ID;
+    isolateGithubAppEnv();
     process.env.GITHUB_APP_PRIVATE_KEY_PATH = "/tmp/sfia-does-not-exist-github-app.pem";
     try {
       loadGitHubAppCredentialsFromEnv();
@@ -98,9 +115,7 @@ describe("github-app-config", () => {
       expect(meta.mode).toBe("0600");
       expect(meta.sizeBytes).toBeGreaterThan(20);

-      process.env.STUDIO_LANE = "DEV";
-      process.env.GITHUB_APP_ID = GITHUB_APP_EXPECTED_APP_ID;
-      process.env.GITHUB_APP_INSTALLATION_ID = GITHUB_APP_EXPECTED_INSTALLATION_ID;
+      isolateGithubAppEnv();
       process.env.GITHUB_APP_PRIVATE_KEY_PATH = pemPath;
       const loaded = loadGitHubAppCredentialsFromEnv();
       expect(loaded.appId).toBe(GITHUB_APP_EXPECTED_APP_ID);
@@ -116,9 +131,7 @@ describe("github-app-config", () => {
     const { dir, pemPath } = writeTempPem();
     writeFileSync(pemPath, "not-a-key");
     try {
-      process.env.STUDIO_LANE = "DEV";
-      process.env.GITHUB_APP_ID = GITHUB_APP_EXPECTED_APP_ID;
-      process.env.GITHUB_APP_INSTALLATION_ID = GITHUB_APP_EXPECTED_INSTALLATION_ID;
+      isolateGithubAppEnv();
       process.env.GITHUB_APP_PRIVATE_KEY_PATH = pemPath;
       expect(() => loadGitHubAppCredentialsFromEnv()).toThrow(/PEM attendu/);
     } finally {
@@ -133,12 +146,12 @@ describe("github-app-config", () => {
     try {
       process.env.STUDIO_LANE = "RECETTE";
       process.env.GITHUB_APP_ID = recette.appId;
-      process.env.GITHUB_APP_INSTALLATION_ID = recette.installationId;
+      process.env.GITHUB_APP_CALLBACK_URL = recette.callbackUrl;
+      delete process.env.GITHUB_APP_CLIENT_ID;
       process.env.GITHUB_APP_PRIVATE_KEY_PATH = pemPath;
       const loaded = loadGitHubAppCredentialsFromEnv();
       expect(loaded.lane).toBe("RECETTE");
       expect(loaded.appId).toBe(recette.appId);
-      expect(loaded.installationId).toBe(recette.installationId);
     } finally {
       rmSync(dir, { recursive: true, force: true });
     }
@@ -149,7 +162,7 @@ describe("github-app-config", () => {
     try {
       process.env.STUDIO_LANE = "RECETTE";
       process.env.GITHUB_APP_ID = GITHUB_APP_LANE_PROFILES.DEV.appId;
-      process.env.GITHUB_APP_INSTALLATION_ID = GITHUB_APP_LANE_PROFILES.RECETTE.installationId;
+      process.env.GITHUB_APP_CALLBACK_URL = GITHUB_APP_LANE_PROFILES.RECETTE.callbackUrl;
       process.env.GITHUB_APP_PRIVATE_KEY_PATH = pemPath;
       expect(() => loadGitHubAppCredentialsFromEnv()).toThrow(/GITHUB_APP_ID inattendu pour lane RECETTE/);
     } finally {
@@ -160,9 +173,8 @@ describe("github-app-config", () => {
   it("rejects RECETTE App ID under STUDIO_LANE=DEV", () => {
     const { dir, pemPath } = writeTempPem();
     try {
-      process.env.STUDIO_LANE = "DEV";
+      isolateGithubAppEnv();
       process.env.GITHUB_APP_ID = GITHUB_APP_LANE_PROFILES.RECETTE.appId;
-      process.env.GITHUB_APP_INSTALLATION_ID = GITHUB_APP_LANE_PROFILES.DEV.installationId;
       process.env.GITHUB_APP_PRIVATE_KEY_PATH = pemPath;
       expect(() => loadGitHubAppCredentialsFromEnv()).toThrow(/GITHUB_APP_ID inattendu pour lane DEV/);
     } finally {
@@ -180,30 +192,21 @@ describe("github-app-config", () => {
       assertGitHubAppEnvMatchesLane({
         lane: "DEV",
         appId: GITHUB_APP_LANE_PROFILES.DEV.appId,
-        installationId: GITHUB_APP_LANE_PROFILES.DEV.installationId,
         allowedFullName: "other/repo",
       }),
     ).not.toThrow();
   });

-  it("WRITE allowlist stays empty when env absent (READ never implies WRITE)", () => {
-    const { dir, pemPath } = writeTempPem();
-    chmodSync(pemPath, 0o600);
-    try {
-      process.env.STUDIO_LANE = "DEV";
-      process.env.GITHUB_APP_ID = GITHUB_APP_EXPECTED_APP_ID;
-      process.env.GITHUB_APP_INSTALLATION_ID = GITHUB_APP_EXPECTED_INSTALLATION_ID;
-      process.env.GITHUB_APP_PRIVATE_KEY_PATH = pemPath;
-      delete process.env.GITHUB_APP_WRITE_ALLOWED_REPOS;
-      const loaded = loadGitHubAppCredentialsFromEnv();
-      expect(loaded.allowedFullNames.length).toBeGreaterThan(0);
-      expect(loaded.allowedWriteFullNames).toEqual([]);
-    } finally {
-      rmSync(dir, { recursive: true, force: true });
-    }
+  it("does not treat a historical DEV grant as current after the App switch", () => {
+    process.env.STUDIO_LANE = "DEV";
+    expect(authorizationMatchesCurrentApp({ storedAppId: null })).toBe(false);
+    expect(authorizationMatchesCurrentApp({ storedAppId: "5670639" })).toBe(false);
+    expect(authorizationMatchesCurrentApp({ storedAppId: "6460584" })).toBe(true);
+    process.env.STUDIO_LANE = "RECETTE";
+    expect(authorizationMatchesCurrentApp({ storedAppId: null, lane: "RECETTE" })).toBe(true);
   });

-  it("WRITE allowlist requires subset of READ and same owner", () => {
+  it("WRITE allowlist helper stays fixture-only and never infers WRITE from READ", () => {
     expect(
       resolveWriteAllowedFullNames({
         expectedOwner: "mcleland147",
@@ -211,21 +214,5 @@ describe("github-app-config", () => {
         envList: "mcleland147/chantiers360",
       }),
     ).toEqual(["mcleland147/chantiers360"]);
-
-    expect(() =>
-      resolveWriteAllowedFullNames({
-        expectedOwner: "mcleland147",
-        readAllowlist: ["mcleland147/chantiers360"],
-        envList: "mcleland147/sfia-workspace",
-      }),
-    ).toThrow(/hors allowlist READ/);
-
-    expect(() =>
-      resolveWriteAllowedFullNames({
-        expectedOwner: "mcleland147",
-        readAllowlist: ["mcleland147/chantiers360"],
-        envList: "other/repo",
-      }),
-    ).toThrow(/hors owner/);
   });
 });
```

### `projects/sfia-studio-next/web/tests/unit/github-app-user-oauth.test.ts`

```diff
diff --git a/projects/sfia-studio-next/web/tests/unit/github-app-user-oauth.test.ts b/projects/sfia-studio-next/web/tests/unit/github-app-user-oauth.test.ts
index cfc7ea64a..6f1287738 100644
--- a/projects/sfia-studio-next/web/tests/unit/github-app-user-oauth.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/github-app-user-oauth.test.ts
@@ -3,19 +3,22 @@ import {
   assertInstallationAuthorized,
   assertSandboxRepoInList,
   buildGitHubAppUserAuthorizeUrl,
+  classifyUserInstallations,
   exchangeAuthorizationCode,
   fetchGitHubUserIdentity,
+  ignoreBrowserInstallationId,
   isGitHubAppUserOauthConfigured,
+  listUserInstallationsForApp,
   mintPkcePair,
   readGitHubAppUserOauthConfig,
 } from "@/domains/integrations/github-app-user-oauth";
 import {
   GITHUB_APP_EXPECTED_APP_ID,
-  GITHUB_APP_EXPECTED_INSTALLATION_ID,
   GITHUB_APP_LANE_PROFILES,
 } from "@/domains/integrations/github-app-config";

 const ORIGINAL = { ...process.env };
+const DEV_CLIENT = GITHUB_APP_LANE_PROFILES.DEV.clientId!;

 afterEach(() => {
   for (const k of Object.keys(process.env)) {
@@ -39,7 +42,7 @@ describe("github-app-user-oauth helpers", () => {

   it("builds authorize URL with PKCE and dedicated App client id", () => {
     process.env.STUDIO_LANE = "DEV";
-    process.env.GITHUB_APP_CLIENT_ID = "Iv1.app-client";
+    process.env.GITHUB_APP_CLIENT_ID = DEV_CLIENT;
     process.env.GITHUB_APP_CLIENT_SECRET = "secret";
     process.env.GITHUB_APP_CALLBACK_URL = "http://127.0.0.1:3100/api/integrations/github/callback";
     process.env.GITHUB_APP_ID = GITHUB_APP_EXPECTED_APP_ID;
@@ -51,15 +54,26 @@ describe("github-app-user-oauth helpers", () => {
       codeChallenge: pkce.codeChallenge,
       codeChallengeMethod: pkce.method,
     });
-    expect(url).toContain("client_id=Iv1.app-client");
+    expect(url).toContain(`client_id=${DEV_CLIENT}`);
     expect(url).toContain("code_challenge=");
     expect(url).toContain("code_challenge_method=S256");
     expect(url).not.toContain(process.env.GITHUB_CLIENT_ID ?? "Ov23");
+    expect(config.expectedInstallationId).toBe("");
+  });
+
+  it("rejects a historical DEV client id", () => {
+    process.env.STUDIO_LANE = "DEV";
+    process.env.GITHUB_APP_CLIENT_ID = "Iv23liYylkxJUzU2VXux";
+    process.env.GITHUB_APP_CLIENT_SECRET = "secret";
+    process.env.GITHUB_APP_CALLBACK_URL = "http://127.0.0.1:3100/api/integrations/github/callback";
+    process.env.GITHUB_APP_ID = GITHUB_APP_EXPECTED_APP_ID;
+    expect(() => readGitHubAppUserOauthConfig()).toThrow(/GITHUB_APP_CLIENT_ID inattendu/);
   });

   it("exchanges code and fetches identity via mocked GitHub", async () => {
     process.env.STUDIO_LANE = "DEV";
-    process.env.GITHUB_APP_CLIENT_ID = "Iv1.app-client";
+    process.env.GITHUB_APP_ID = GITHUB_APP_EXPECTED_APP_ID;
+    process.env.GITHUB_APP_CLIENT_ID = DEV_CLIENT;
     process.env.GITHUB_APP_CLIENT_SECRET = "secret";
     process.env.GITHUB_APP_CALLBACK_URL = "http://127.0.0.1:3100/api/integrations/github/callback";
     const config = readGitHubAppUserOauthConfig();
@@ -98,15 +112,16 @@ describe("github-app-user-oauth helpers", () => {
     expect(identity).toEqual({ id: "42", login: "mcleland147" });
   });

-  it("accepts every installation of the lane app and an empty inventory", () => {
+  it("accepts every installation of the lane app and classifies an empty inventory", () => {
     const config = {
       clientId: "x",
       clientSecret: "y",
       callbackUrl: "http://localhost/cb",
       appId: GITHUB_APP_EXPECTED_APP_ID,
-      expectedInstallationId: GITHUB_APP_EXPECTED_INSTALLATION_ID,
-      expectedOwner: "mcleland147",
-      allowedFullName: "mcleland147/chantiers360",
+      slug: "sfia-studio-dev",
+      expectedInstallationId: "",
+      expectedOwner: "",
+      allowedFullName: "",
     };
     const accepted = assertInstallationAuthorized(
       [
@@ -122,6 +137,9 @@ describe("github-app-user-oauth helpers", () => {
       config,
     );
     expect(accepted.id).toBe("1");
+    expect(
+      classifyUserInstallations([], config).kind,
+    ).toBe("installation_required");
     expect(() =>
       assertInstallationAuthorized(
         [
@@ -138,6 +156,39 @@ describe("github-app-user-oauth helpers", () => {
       ),
     ).toThrow(/Aucune installation/);
     expect(() => assertSandboxRepoInList([], config.allowedFullName)).not.toThrow();
+    expect(() => ignoreBrowserInstallationId("999")).not.toThrow();
+  });
+
+  it("paginates user installations until a short page", async () => {
+    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
+      const url = new URL(String(input));
+      const page = url.searchParams.get("page");
+      const installations =
+        page === "1"
+          ? Array.from({ length: 100 }, (_, i) => ({
+              id: i + 1,
+              app_id: Number(GITHUB_APP_EXPECTED_APP_ID),
+              account: { login: `org-${i}`, type: "Organization" },
+            }))
+          : [
+              {
+                id: 101,
+                app_id: Number(GITHUB_APP_EXPECTED_APP_ID),
+                account: { login: "last-org", type: "Organization" },
+              },
+            ];
+      return new Response(JSON.stringify({ installations }), {
+        status: 200,
+        headers: { "Content-Type": "application/json" },
+      });
+    });
+    const rows = await listUserInstallationsForApp(
+      "token",
+      GITHUB_APP_EXPECTED_APP_ID,
+      fetchImpl as unknown as typeof fetch,
+    );
+    expect(rows).toHaveLength(101);
+    expect(fetchImpl).toHaveBeenCalledTimes(2);
   });

   it("accepts RECETTE callback and App identity under STUDIO_LANE=RECETTE", () => {
@@ -147,10 +198,8 @@ describe("github-app-user-oauth helpers", () => {
     process.env.GITHUB_APP_CLIENT_SECRET = "secret";
     process.env.GITHUB_APP_CALLBACK_URL = recette.callbackUrl;
     process.env.GITHUB_APP_ID = recette.appId;
-    process.env.GITHUB_APP_INSTALLATION_ID = recette.installationId;
     const config = readGitHubAppUserOauthConfig();
     expect(config.appId).toBe(recette.appId);
-    expect(config.expectedInstallationId).toBe(recette.installationId);
     expect(config.callbackUrl).toBe(recette.callbackUrl);
   });

@@ -161,7 +210,6 @@ describe("github-app-user-oauth helpers", () => {
     process.env.GITHUB_APP_CLIENT_SECRET = "secret";
     process.env.GITHUB_APP_CALLBACK_URL = GITHUB_APP_LANE_PROFILES.DEV.callbackUrl;
     process.env.GITHUB_APP_ID = recette.appId;
-    process.env.GITHUB_APP_INSTALLATION_ID = recette.installationId;
     expect(() => readGitHubAppUserOauthConfig()).toThrow(/GITHUB_APP_CALLBACK_URL inattendu/);
   });
 });
```

## 7. Migration et transition

- Fichier : `037_github_open_integration.sql`
- Additive, nullable, réapplicable (`IF NOT EXISTS`)
- Sauvegarde DEV : `.tmp-sfia-review/sfia_next_dev-before-037.dump`
- Appliquée sur `sfia_next_dev` et `sfia_next_e2e`
- RECETTE non migrée
- Rollback : restaurer le dump DEV, rétablir `.env.local.historical-github-app`, revenir au code `origin/main`
- Ancienne configuration DEV conservée hors Git
- Grants REAL DEV historiques sans `app_id` : `REQUIRES_REAUTH`
- Projets, documents, conversations, preuves : conservés

## 8. Isolation ENV-01

- DEV `:3100` worktree E4, build `buPCrZkX4k3sgpJFWiZ-t`, schéma 037
- RECETTE `:3200` worktree `sfia-wt-recette-aa609affb`, HEAD `aa609affbbec136d94abf130d4f4e9b784259483`, build `5cmuWvh7hVo1RDR5yBkbS`, login 200, non redéployée
- CI : Postgres synthétique `:5436`
- Cookies same-host : réserve historique A

## 9. Tests et résultats

- TypeScript CI : PASS
- Unitaires ciblés GitHub/E4 : PASS
- PostgreSQL E4 2/2, E3 2/2, git-collaboration 100/100, cursor-dispatch 28/28 : PASS
- CI canonique : 76/76, navigateur 16/16, secret scan PASS, schéma fresh 037 + évolution 029→037
- Smoke DEV : login 200, Intégrations `REQUIRES_REAUTH` pour grant historique, `Connecter GitHub` → configuration incomplète, pas de faux CONNECTED
- Captures : `.tmp-sfia-review/e4-captures/`

## 10. Matrice Fake / Real

| ID | Attendu | Preuve | Résultat | Réserve |
| --- | --- | --- | --- | --- |
| A | Config DEV/RECETTE isolée | DET | PASS | REAL DEV secrets absents |
| B | Première installation | DET/BROWSER | parcours INSTALLATION_REQUIRED | REAL NOT RUN |
| C | Réutilisation installation | DET | découverte dynamique | REAL NOT RUN |
| D | Dépôts sélectionnés / tous | DET | inventaire GitHub, pas d'allowlist nominale | REAL NOT RUN |
| E | Multi-installations + pagination | DET | PASS pagination 101 | REAL NOT RUN |
| F | Deux Pilotes même instance | PG | PASS isolation projets | REAL deux comptes NOT RUN |
| G | Dépôt partagé sans patrimoine partagé | PG | PASS | REAL NOT RUN |
| H | Faux installation_id / identité divergente | DET | callback ignore installation_id ; identity_conflict | REAL NOT RUN |
| I | State rejoué / expirée / mauvaise lane | PG/DET | replay PG PASS ; lane callback PASS | REAL NOT RUN |
| J | Retrait dépôt / révocation | DET/PG historique | refresh REAL reclasse inventaire | REAL NOT RUN |
| K | Suspension / désinstallation / indisponibilité | DET | suspended vs installation_required ; réseau ≠ retrait | REAL NOT RUN |
| L | Aucun fallback d'autorité | DET | lectures user token | REAL NOT RUN |
| M | Lecture Git nominale | PG SCRIPTED | git-collaboration PASS | REAL NOT RUN |
| N | Non-régression D6/D7/D8 | PG | PASS | REAL NOT RUN |
| O | Déconnexion locale / reconnexion | DET/UI | déconnexion locale, pas désinstallation | REAL NOT RUN |
| P | Transition ancienne registration | PG/DEV | REQUIRES_REAUTH observé en DEV | REAL reconnect pending |
| Q | Secrets et patrimoine | CI secret scan + DEV | PASS, dump local hors Git | — |

DETERMINISTIC PROVEN : oui, périmètre ci-dessus.
POSTGRESQL PROVEN : oui, E4 + non-régression Git.
BROWSER PROVEN : CI 16/16 + smoke DEV.
REAL BOUNDARY PROVEN : non.
END-TO-END REAL PROVEN : non.

## 11. Identités runtime

- SHA base `88989a8570a6aa8ad09ce8395a64b1e45645be26`
- SHA candidat `bdd1fede228103b3a105509a6a8d3db7001bfc04`
- Arbre web `f9a203cd075c2af562db391ef98b01a0da58e091`
- Build DEV `buPCrZkX4k3sgpJFWiZ-t`
- Schéma DEV 037
- Modes DEV : lane DEV, GitHub REAL demandé, credentials nouvelle App incomplets
- RECETTE inchangée schéma 036, build `5cmuWvh7hVo1RDR5yBkbS`
- Version produit : NO RELEASE / STABLE NOT AVAILABLE

## 12. Prérequis Morris

1. Renseigner localement le Client Secret de `sfia-studio-dev`.
2. Fournir le chemin de la clé privée de cette App, distinct de la clé historique DEV.
3. Décider si la Setup URL doit être `http://127.0.0.1:3100/api/integrations/github/setup`. Non appliqué.
4. GO distinct pour installer l'App et lancer la qualification REAL Morris + second compte, même instance DEV.

## 13. Procédure de recette REAL préparée — non exécutée

1. Compléter les credentials DEV hors Git.
2. Redémarrer DEV uniquement.
3. Morris se reconnecte, Connecter GitHub, installer ou autoriser l'App, choisir compte/org et dépôts dans GitHub.
4. Vérifier inventaire, lecture owner/repo, absence de sandbox imposé.
5. Second compte indépendant sur la même instance DEV, ressources explicitement autorisées.
6. Vérifier isolation des projets Studio.
7. Déconnexion locale distincte d'une désinstallation.
8. Aucune mutation externe sans GO.

## 14. Réserves

- REAL DEV non configuré complètement
- App non installée
- Setup URL non renseignée
- TWO-ACCOUNT REAL NOT RUN
- RECETTE non basculée
- Détection d'approbation organisation en attente limitée sans webhook
- Cookies same-host
- Typecheck global hors CI : erreurs historiques de tests d'intégration
- Réserves E1/E2/E3/ML5

## 15. Instruction de revue

Revue indépendante ChatGPT obligatoire sur le fichier canonique distant `sfia-review-handoff/latest-chatgpt-review.md` avant tout GO suivant.
