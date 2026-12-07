# Revue ChatGPT — continuité d'origine et autorisation GitHub App

Date : 07/12/2026 12:32 CET.
Cycle : 8 — Delivery. Profil : Critical. Typologie : RUN.
Base : `701a6e9e2ff88c7f8b61d8c169d16630d3f6f00b`.
Candidat : `7fef61d5c91ae75578087acce93fb20c57217840`.
Parent immédiat : `f36cd5549e82833ccc5c0133e3d452469b686d1a`.
Publication : fast-forward `701a6e9e..7fef61d5`.
Arbre `4d53c4f6ad44d702f79f74de335e4644c9a101d8`.
Arbre web `bba7e5e3a8b327ee92265b39051fc0cf15c056ef`.
Arbre web/src `224613cccb52bba4135e0cb004032da125c7fbe0`.
URL : https://github.com/mcleland147/sfia-workspace/commit/7fef61d5c91ae75578087acce93fb20c57217840
`origin/main` `48314eb3`. RECETTE `d7308336`. R24 non rouvert.

## Causes

A. Le journal du runtime `701a6e9e` contient `Invalid origin: http://localhost:3100` à 11:51 CET, puis deux erreurs Better Auth `State mismatch` à 11:52 et 11:53. L'origine configurée est `http://127.0.0.1:3100`. Le cookie de session est lié à cette origine. Une page ouverte sur `localhost:3100` ne l'envoie pas.

B. Le message « Impossible de démarrer l'autorisation » est affiché quand la route `POST /api/integrations/github/authorize` ne renvoie ni URL ni state. Sans session, elle répond 401. Les états OAuth de 11:56 et 12:03 ont été créés et consommés : le démarrage REAL a donc réussi depuis une session valide. À 12:03:27 l'autorisation précédente a été révoquée, et à 12:03:32 une nouvelle autorisation CONNECTED a été enregistrée. Le clic de 12:09 n'a créé aucun état : la demande n'avait pas de session valide. Les deux anomalies sont liées par l'origine, pas par un second moteur OAuth.

## Correction

`localhost:3100` reçoit une page qui envoie le navigateur vers `http://127.0.0.1:3100` en conservant le chemin et la requête. Un port différent n'est pas redirigé. Aucune origine de confiance supplémentaire. Les sessions de test restent désactivées. L'interface affiche le message non sensible de Studio ou le code de retour OAuth. L'application GitHub externe n'est pas modifiée.

Preuve runtime : une requête `Host: localhost:3100` sur `/login?next=/portfolio` renvoie le script `location.replace("http://127.0.0.1:3100/login?next=%2Fportfolio")`. `Host: 127.0.0.1:3100` sert l'application. `Host: localhost:3200` n'est pas renvoyé vers DEV. Portefeuille non authentifié 401. Autorisation sans session 401. Login de test 403. RECETTE login 200, PID 49313.

## DEV

SHA `7fef61d5c91ae75578087acce93fb20c57217840`.
Build `aYwKeupuQOBq-O9U1HDn1`.
PID 41577. Port 3100.
Cwd `/Users/morris/Projects/sfia-wt-next-dev-final/projects/sfia-studio-next/web`.
Journal : `cursor=LIVE github=REAL lane=DEV`.
`STUDIO_DEV_TEST_LOGIN=0`. `STUDIO_DEV_AUTO_SESSION=0`.
Rollback code : `701a6e9e`, build `UH6FkGezccYAvo5tHsO2C`, worktree `sfia-wt-next-dev-701a6e9e`.

## Limite

Le consentement GitHub réel n'a pas été refait par Cursor. CONFIGURED et la navigation d'origine ne sont pas BEHAVIOR PROVEN pour un nouveau consentement. Morris reprend le parcours sur http://127.0.0.1:3100/login.

## Verdict

DEV SESSION AND ORIGIN CONTINUITY FIXED.
GITHUB OAUTH INITIALIZATION FIXED — TECHNICAL EVIDENCE VERIFIED.
READY FOR MORRIS AUTHENTICATED GITHUB QUALIFICATION.
DEV SOURCE CANDIDATE PUBLISHED — REMOTE VERIFIED.
DEV CANDIDATE DELIVERED — BUILD IDENTITY VERIFIED.
GITHUB REAL BEHAVIOR n'est pas déclaré prouvé.
N06 reste non autorisé. NO RELEASE. NOT ADOPTED.

## Diff 701a6e9e..7fef61d5

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/suivi-remediation-disponibilite-autorite-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/suivi-remediation-disponibilite-autorite-realisation.md
index 58854ba8..3e016cf5 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/suivi-remediation-disponibilite-autorite-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/suivi-remediation-disponibilite-autorite-realisation.md
@@ -6,6 +6,12 @@ Date : 07/12/2026. Version 0.3. Document opérationnel, non normatif.

 Décision Morris : une révision documentaire postérieure ne rend pas un contrat inapplicable. Le Pilote décide, avec le conseil de Nora. Le contrôle résiduel `assessDeterminingD4Dependencies` est retiré. Il n'avait plus d'appelant sur le parcours nominal. Les droits d'accès aux documents, l'empreinte du contrat, sa version courante et les contrôles D6 non documentaires restent. R24 : SUPERSEDED BY MORRIS DECISION. Les décisions normatives et le SEF ne sont pas réécrits dans ce cycle.

+## Continuité d'origine — 07/12/2026
+
+Le journal DEV du candidat `701a6e9e` enregistre `Invalid origin: http://localhost:3100` puis un décalage d'état Better Auth. L'origine configurée est `http://127.0.0.1:3100`. Une demande arrivée sur `localhost` ne porte pas le cookie de session de `127.0.0.1`, donc l'autorisation GitHub App ne démarre pas. Le correctif redirige uniquement l'autre nom loopback vers l'origine configurée, à port égal. Il n'ajoute pas d'origine de confiance.
+
+Les états OAuth de 11:56 et 12:03 ont été consommés. Une autorisation `CONNECTED` a été enregistrée à 12:03:32, juste après la révocation de 12:03:27. Le clic de 12:09 n'a pas créé d'état : la demande n'a pas atteint une session valide. Le message d'interface affiche désormais la cause non sensible renvoyée par Studio ou par le retour OAuth.
+
 ## Authentification DEV

 Pour la qualification GitHub par Morris, le runtime DEV est démarré avec `STUDIO_DEV_TEST_LOGIN=0` et `STUDIO_DEV_AUTO_SESSION=0`. Le code des sessions de test reste en place. Le retour arrière de configuration est de remettre ces deux valeurs à `1` et de redémarrer DEV. Cela ne constitue pas une preuve du callback OAuth.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 7dd7f2d0..12c29b2c 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,10 @@
-## ÉTAT COURANT — 07/12/2026 — retrait R24 et mire nominale DEV
+## ÉTAT COURANT — 07/12/2026 — continuité d'origine DEV
+
+Base immédiate `701a6e9e2ff88c7f8b61d8c169d16630d3f6f00b`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE.
+
+`localhost:3100` est ramené vers l'origine configurée `http://127.0.0.1:3100`. Les sessions de test restent désactivées. L'application GitHub externe n'est pas modifiée. RECETTE n'est pas modifiée. Le consentement OAuth réel reste à reprendre par Morris.
+
+## Checkpoint — 07/12/2026 — retrait R24 et mire nominale DEV

 Base immédiate `c1d7707068cdfd3624ef9e2fac2d0fa3ccfd20e2`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE.

diff --git a/projects/sfia-studio-next/web/src/components/integrations/IntegrationsPanel.tsx b/projects/sfia-studio-next/web/src/components/integrations/IntegrationsPanel.tsx
index dc66274c..769fa97a 100644
--- a/projects/sfia-studio-next/web/src/components/integrations/IntegrationsPanel.tsx
+++ b/projects/sfia-studio-next/web/src/components/integrations/IntegrationsPanel.tsx
@@ -40,6 +40,35 @@ function statusBanner(status: string): { tone: "ok" | "warn"; text: string } {
   }
 }

+function safeIntegrationNotice(value: unknown): string | null {
+  if (typeof value !== "string") return null;
+  const text = value.trim().replace(/\s+/g, " ");
+  if (!text || text.length > 180) return null;
+  if (/token|secret|verifier|cookie|bearer|password/i.test(text)) return null;
+  return text;
+}
+
+export function integrationCallbackMessage(code: string | null): string | null {
+  switch (code) {
+    case "access_denied":
+      return "GitHub n'a pas confirmé cette autorisation.";
+    case "session_mismatch":
+      return "La session Studio ne correspond plus à cette demande. Recommencez depuis cette page.";
+    case "invalid_state":
+      return "Cette demande d'autorisation a expiré. Recommencez.";
+    case "missing_code":
+      return "GitHub n'a pas renvoyé de confirmation. Recommencez.";
+    case "not_configured":
+      return "La connexion GitHub App n'est pas configurée sur cet environnement.";
+    case "conflict":
+      return "Cette demande a déjà été utilisée. Recommencez.";
+    case "failed":
+      return "La connexion GitHub n'a pas abouti. Recommencez depuis la même adresse.";
+    default:
+      return null;
+  }
+}
+
 const SCOPE_CARDS: Array<{ title: string; body: string }> = [
   {
     title: "Votre compte GitHub",
@@ -68,6 +97,9 @@ export function IntegrationsPanel() {

   useEffect(() => {
     void refresh();
+    const error = new URLSearchParams(window.location.search).get("error");
+    const text = integrationCallbackMessage(error);
+    if (text) setMessage(text);
   }, [refresh]);

   async function connect() {
@@ -79,9 +111,9 @@ export function IntegrationsPanel() {
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ returnPath: "/settings/integrations" }),
       });
-      const j = await res.json();
-      if (!j.authorizeUrl && !j.state) {
-        setMessage("Impossible de démarrer l'autorisation");
+      const j = await res.json().catch(() => ({}));
+      if (!res.ok || (!j.authorizeUrl && !j.state)) {
+        setMessage(safeIntegrationNotice(j.message) ?? "Impossible de démarrer l'autorisation. Restez sur l'adresse affichée dans la barre du navigateur, puis reconnectez-vous si la session a changé.");
         return;
       }
       // SCRIPTED complete only when server chose flow=scripted.
diff --git a/projects/sfia-studio-next/web/src/instrumentation-node.ts b/projects/sfia-studio-next/web/src/instrumentation-node.ts
new file mode 100644
index 00000000..80219718
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/instrumentation-node.ts
@@ -0,0 +1,72 @@
+/**
+ * Node boot only. The edge runtime must not import this module:
+ * it resumes Cursor supervisors and reads the local SDK credential store.
+ */
+
+export async function registerNode() {
+  if (
+    (process.env.SFIA_G_LIVE_API ?? "").trim() === "1" ||
+    (process.env.SFIA_G_WEB_PUBLIC ?? "").trim() === "1"
+  ) {
+    if ((process.env.SFIA_QA_SUBSTITUTE_OPENAI ?? "").trim() === "1") {
+      throw new Error("SFIA_QA_SUBSTITUTE_OPENAI cannot be combined with a LIVE campaign gate");
+    }
+    if (
+      (process.env.STUDIO_E2E ?? "").trim() === "1" ||
+      (process.env.STUDIO_FORCE_NORA_FIXTURE ?? "").trim() === "1" ||
+      (process.env.STUDIO_NORA_SIMULATED_PROVIDER ?? "").trim() === "1"
+    ) {
+      throw new Error("Nora fixtures cannot be combined with a LIVE campaign gate");
+    }
+  }
+  if ((process.env.SFIA_LIVE_QUALIFICATION ?? "").trim() === "1") {
+    const { assertProvisionalLiveQualificationEnv } = await import(
+      "@/domains/conversation/cognitive-policy"
+    );
+    assertProvisionalLiveQualificationEnv(process.env);
+    console.info("SFIA_LIVE_QUALIFICATION boot; historical supervisors skipped");
+    return;
+  }
+  if (process.env.SFIA_QA_SUBSTITUTE_OPENAI === "1") {
+    const { installQaSubstitutedOpenAI } = await import("@/lib/qa-substituted-openai");
+    installQaSubstitutedOpenAI();
+    console.info("SFIA_QA_SUBSTITUTE_OPENAI installed; live supervisors skipped");
+    return;
+  }
+  try {
+    const { resolveCursorAdapterMode } = await import("@/domains/execution/cursor-sdk-adapter");
+    const { resolveConfiguredEffectProviderMode } = await import("@/domains/integrations/github-provider");
+    console.info(
+      `SFIA_EFFECTIVE_MODE cursor=${resolveCursorAdapterMode()} github=${resolveConfiguredEffectProviderMode()} lane=${process.env.STUDIO_LANE ?? "unset"} startupHold=${(process.env.SFIA_DEV_STARTUP_HOLD ?? "historical").trim() || "historical"}`,
+    );
+  } catch {
+    /* diagnostic must not crash boot */
+  }
+  const { visualReferenceAllowed } = await import("@/lib/visual-reference-gate");
+  if (visualReferenceAllowed(process.env)) {
+    console.info("SFIA_VISUAL_REFERENCE boot resume skipped");
+    return;
+  }
+  try {
+    const { devHistoricalStartupHeld } = await import(
+      "@/domains/execution/cursor-autonomous-restitution"
+    );
+    console.info(
+      `SFIA_DEV_STARTUP_HOLD ${devHistoricalStartupHeld() ? "historical" : "off"}`,
+    );
+    const { ensureLiveSupervisorsResumedOnce } = await import(
+      "@/domains/execution/cursor-live-supervisor"
+    );
+    await ensureLiveSupervisorsResumedOnce();
+  } catch {
+    /* boot must not crash */
+  }
+  try {
+    const { resumeIncompleteRestitutions } = await import(
+      "@/domains/execution/cursor-autonomous-restitution"
+    );
+    await resumeIncompleteRestitutions();
+  } catch {
+    /* boot must not crash */
+  }
+}
diff --git a/projects/sfia-studio-next/web/src/instrumentation.ts b/projects/sfia-studio-next/web/src/instrumentation.ts
index f966e1b2..d97e5eed 100644
--- a/projects/sfia-studio-next/web/src/instrumentation.ts
+++ b/projects/sfia-studio-next/web/src/instrumentation.ts
@@ -1,74 +1,12 @@
 /**
  * C22 — Next.js process boot hook.
- * Resume LIVE Cursor supervisors and incomplete autonomous restitutions.
- * Observation / collect only — never a second SDK send.
+ * The node implementation stays in a separate module so the edge build,
+ * required once middleware exists, does not load Node or the Cursor SDK.
  */

 export async function register() {
-  if (process.env.NEXT_RUNTIME === "edge") return;
-  if (
-    (process.env.SFIA_G_LIVE_API ?? "").trim() === "1" ||
-    (process.env.SFIA_G_WEB_PUBLIC ?? "").trim() === "1"
-  ) {
-    if ((process.env.SFIA_QA_SUBSTITUTE_OPENAI ?? "").trim() === "1") {
-      throw new Error("SFIA_QA_SUBSTITUTE_OPENAI cannot be combined with a LIVE campaign gate");
-    }
-    if (
-      (process.env.STUDIO_E2E ?? "").trim() === "1" ||
-      (process.env.STUDIO_FORCE_NORA_FIXTURE ?? "").trim() === "1" ||
-      (process.env.STUDIO_NORA_SIMULATED_PROVIDER ?? "").trim() === "1"
-    ) {
-      throw new Error("Nora fixtures cannot be combined with a LIVE campaign gate");
-    }
-  }
-  if ((process.env.SFIA_LIVE_QUALIFICATION ?? "").trim() === "1") {
-    const { assertProvisionalLiveQualificationEnv } = await import(
-      "@/domains/conversation/cognitive-policy"
-    );
-    assertProvisionalLiveQualificationEnv(process.env);
-    console.info("SFIA_LIVE_QUALIFICATION boot; historical supervisors skipped");
-    return;
-  }
-  if (process.env.SFIA_QA_SUBSTITUTE_OPENAI === "1") {
-    const { installQaSubstitutedOpenAI } = await import("@/lib/qa-substituted-openai");
-    installQaSubstitutedOpenAI();
-    console.info("SFIA_QA_SUBSTITUTE_OPENAI installed; live supervisors skipped");
-    return;
-  }
-  try {
-    const { resolveCursorAdapterMode } = await import("@/domains/execution/cursor-sdk-adapter");
-    const { resolveConfiguredEffectProviderMode } = await import("@/domains/integrations/github-provider");
-    console.info(
-      `SFIA_EFFECTIVE_MODE cursor=${resolveCursorAdapterMode()} github=${resolveConfiguredEffectProviderMode()} lane=${process.env.STUDIO_LANE ?? "unset"} startupHold=${(process.env.SFIA_DEV_STARTUP_HOLD ?? "historical").trim() || "historical"}`,
-    );
-  } catch {
-    /* diagnostic must not crash boot */
-  }
-  const { visualReferenceAllowed } = await import("@/lib/visual-reference-gate");
-  if (visualReferenceAllowed(process.env)) {
-    console.info("SFIA_VISUAL_REFERENCE boot resume skipped");
-    return;
-  }
-  try {
-    const { devHistoricalStartupHeld } = await import(
-      "@/domains/execution/cursor-autonomous-restitution"
-    );
-    console.info(
-      `SFIA_DEV_STARTUP_HOLD ${devHistoricalStartupHeld() ? "historical" : "off"}`,
-    );
-    const { ensureLiveSupervisorsResumedOnce } = await import(
-      "@/domains/execution/cursor-live-supervisor"
-    );
-    await ensureLiveSupervisorsResumedOnce();
-  } catch {
-    /* boot must not crash */
-  }
-  try {
-    const { resumeIncompleteRestitutions } = await import(
-      "@/domains/execution/cursor-autonomous-restitution"
-    );
-    await resumeIncompleteRestitutions();
-  } catch {
-    /* boot must not crash */
+  if (process.env.NEXT_RUNTIME === "nodejs") {
+    const { registerNode } = await import("./instrumentation-node");
+    await registerNode();
   }
 }
diff --git a/projects/sfia-studio-next/web/src/lib/canonical-dev-origin.ts b/projects/sfia-studio-next/web/src/lib/canonical-dev-origin.ts
new file mode 100644
index 00000000..35c01dd6
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/lib/canonical-dev-origin.ts
@@ -0,0 +1,41 @@
+/**
+ * Fold the other loopback name onto the configured origin when the port matches.
+ * This does not trust a second origin: the browser is sent to the single configured one.
+ * A different port is another lane and is left untouched.
+ */
+export function canonicalLoopbackRedirect(input: {
+  requestHost: string | null | undefined;
+  canonicalUrl: string | null | undefined;
+  pathAndQuery: string;
+}): string | null {
+  const raw = input.canonicalUrl?.trim();
+  if (!raw) return null;
+  let canonical: URL;
+  try {
+    canonical = new URL(raw);
+  } catch {
+    return null;
+  }
+  if (canonical.protocol !== "http:" && canonical.protocol !== "https:") return null;
+  const requestHost = (input.requestHost ?? "").trim().toLowerCase();
+  const canonicalHost = canonical.host.toLowerCase();
+  if (!requestHost || requestHost === canonicalHost) return null;
+
+  const split = (host: string) => {
+    const v6 = /^\[([^\]]+)\](?::(\d+))?$/.exec(host);
+    if (v6) return { name: v6[1], port: v6[2] ?? "" };
+    const idx = host.lastIndexOf(":");
+    if (idx > 0 && /^\d+$/.test(host.slice(idx + 1))) {
+      return { name: host.slice(0, idx), port: host.slice(idx + 1) };
+    }
+    return { name: host, port: "" };
+  };
+  const request = split(requestHost);
+  const target = split(canonicalHost);
+  const loopback = new Set(["localhost", "127.0.0.1", "::1"]);
+  if (!loopback.has(request.name) || !loopback.has(target.name)) return null;
+  if (request.port !== target.port) return null;
+
+  const path = input.pathAndQuery.startsWith("/") ? input.pathAndQuery : `/${input.pathAndQuery}`;
+  return `${canonical.origin}${path}`;
+}
diff --git a/projects/sfia-studio-next/web/src/middleware.ts b/projects/sfia-studio-next/web/src/middleware.ts
new file mode 100644
index 00000000..db656dc1
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/middleware.ts
@@ -0,0 +1,27 @@
+import { NextResponse } from "next/server";
+import type { NextRequest } from "next/server";
+import { canonicalLoopbackRedirect } from "./lib/canonical-dev-origin";
+
+export function middleware(request: NextRequest) {
+  const destination = canonicalLoopbackRedirect({
+    requestHost: request.headers.get("host"),
+    canonicalUrl: process.env.BETTER_AUTH_URL,
+    pathAndQuery: `${request.nextUrl.pathname}${request.nextUrl.search}`,
+  });
+  if (!destination) return NextResponse.next();
+  // Next relativizes a 307 against the socket address, then the browser
+  // resolves it with the original Host. A document navigation keeps the
+  // configured origin and the query, including an OAuth callback.
+  const html = `<!doctype html><meta charset="utf-8"><script>location.replace(${JSON.stringify(destination)})</script>`;
+  return new NextResponse(html, {
+    status: 200,
+    headers: {
+      "content-type": "text/html; charset=utf-8",
+      "cache-control": "no-store",
+    },
+  });
+}
+
+export const config = {
+  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
+};
diff --git a/projects/sfia-studio-next/web/tests/unit/canonical-dev-origin.test.ts b/projects/sfia-studio-next/web/tests/unit/canonical-dev-origin.test.ts
new file mode 100644
index 00000000..72bf8102
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/canonical-dev-origin.test.ts
@@ -0,0 +1,44 @@
+import { describe, expect, it } from "vitest";
+import { canonicalLoopbackRedirect } from "@/lib/canonical-dev-origin";
+import { integrationCallbackMessage } from "@/components/integrations/IntegrationsPanel";
+
+describe("canonical loopback origin", () => {
+  it("sends localhost to the configured loopback origin on the same port", () => {
+    expect(
+      canonicalLoopbackRedirect({
+        requestHost: "localhost:3100",
+        canonicalUrl: "http://127.0.0.1:3100",
+        pathAndQuery: "/api/auth/callback/github?state=opaque",
+      }),
+    ).toBe("http://127.0.0.1:3100/api/auth/callback/github?state=opaque");
+  });
+
+  it("leaves the canonical host and a different lane port unchanged", () => {
+    expect(
+      canonicalLoopbackRedirect({
+        requestHost: "127.0.0.1:3100",
+        canonicalUrl: "http://127.0.0.1:3100",
+        pathAndQuery: "/login",
+      }),
+    ).toBeNull();
+    expect(
+      canonicalLoopbackRedirect({
+        requestHost: "localhost:3200",
+        canonicalUrl: "http://127.0.0.1:3100",
+        pathAndQuery: "/login",
+      }),
+    ).toBeNull();
+    expect(
+      canonicalLoopbackRedirect({
+        requestHost: "example.com:3100",
+        canonicalUrl: "http://127.0.0.1:3100",
+        pathAndQuery: "/login",
+      }),
+    ).toBeNull();
+  });
+
+  it("names a callback failure without exposing a credential", () => {
+    expect(integrationCallbackMessage("session_mismatch")).toMatch(/session Studio/);
+    expect(integrationCallbackMessage("token")).toBeNull();
+  });
+});
```
