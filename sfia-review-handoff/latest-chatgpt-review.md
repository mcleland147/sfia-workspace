# Review Pack FULL — capacités Git natives

**Date/heure (Europe/Paris)** : 2026-12-16 21:49:58 CET
**Cycle** : 8 — Delivery / implémentation
**Profil** : Critical
**Typologie** : EVOL
**delivery_id** : GIT-NATIVE-CAPABILITIES-20261216
**Branche** : fix/next-git-native-capabilities
**Base** : bd519c686e979dd443af065a58e191be86b9f1c1
**HEAD local** : f8c48b8e7 (chemin Git natif ; correctif de fermeture du test d'intégration)
**origin/main** : c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4
**RECETTE** : non mutée — a70fcb6c1 / UCNiZ_XNCEfUsNgBIYwdL / :3200 / schéma 033
**Push branche projet** : non effectué

## Verdict

**READY WITH RESERVES**

Le refus `MARKDOWN_OUTSIDE_DOCUMENTARY_ZONE` est retiré. Un chemin Git valide, y compris `atlas/…/v2.md`, `README.md`, le code et les workflows, passe `classifyPublicationPath`. Les mutations REAL restent armées explicitement (`documentary` ou `native`). GitHub reste l'autorité de permission.

## Instruction ChatGPT obligatoire

> **Instruction ChatGPT obligatoire :**
>
> Avant de répondre à Morris, consulter `sfia/review-handoff` · `sfia-review-handoff/latest-chatgpt-review.md`.
> Vérifier cycle, profil Critical, branche `fix/next-git-native-capabilities`, HEAD `191732a9e`, base `bd519c686`, main `c4fdfe4b6`, fichiers créés (décision 16/12), diff, tests, réserves, absence de push projet et de promotion RECETTE.
> Produire la synthèse Morris en 7 points. Ne pas transformer ce candidat en réception N08 ni en GO RECETTE.
> Handoff incomplet : **REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING**.
> Distant non à jour : **REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED**.

## Cartographie

| Avant | Après |
| --- | --- |
| Zone `docs/`, `documentation/`, `notes/` | Chemin normalisé valide |
| `README.md`, `src/`, `.github/`, extensions code refusés | Autorisés |
| `MARKDOWN_OUTSIDE_DOCUMENTARY_ZONE` | Supprimé |
| Branche `main`/`master` refusée par Studio | Forme de branche seulement ; protection GitHub |
| Gate publication exige `GITHUB_APP_WRITE_ALLOWED_REPOS` | Armement `documentary\|native` suffit |
| Secrets / traversée / `.git` | Conservés |

## Réserves

- `assertAllowedRepo` / `assertWritableRepo` dans `real-github-provider.ts` filtrent encore les dépôts chargés dans les credentials. Ce n'est pas une nouvelle allowlist, mais le câblage historique d'identité n'a pas été reconstruit dans ce lot.
- Issues, Actions, Deployments, reviews de PR : pas de nouvelle surface d'outils Nora dans ce lot. Les lecteurs Git déjà livrés restent en place.
- Le merge conversationnel documentaire n'a pas été élargi à toute PR accessible.
- Aucune mutation GitHub REAL exécutée. Preuve déterministe unitaire seulement (26 tests).
- RECETTE non livrée. N08 non repris.

## Décision créée

```markdown
# Décision — Git natif selon les permissions GitHub (16/12/2026)

Morris, 16 décembre 2026, dans le cadre de la qualification N08 Atlas.

Le refus `MARKDOWN_OUTSIDE_DOCUMENTARY_ZONE` sur `atlas/architecture/dossier-architecture-fonctionnelle/v2.md` est une restriction applicative Studio, pas une règle GitHub.

## Arbitrage

- Le Pilote définit le besoin.
- Nora qualifie et conduit les opérations Git.
- Studio exécute et restitue.
- GitHub applique les permissions de l'App et les accès aux dépôts accordés.

Studio n'ajoute pas de zone documentaire, d'allowlist de chemins, ni d'interdiction de `README.md`, de code, de workflows ou de branches `main`/`master` en supplément de GitHub.

Conservé : forme technique du chemin (pas de traversée), refus des noms à caractère de secret, armement explicite des mutations REAL (`STUDIO_GITHUB_ALLOW_MUTATIONS=documentary|native`), identité de l'intégration du Pilote.

Les décisions historiques ML4 ne sont pas réécrites. Elles décrivent le périmètre de qualification d'alors. Ce document les supplante pour le fonctionnement nominal Git.

Profil GitHub App inchangé (Contents, Pull requests, Actions, Workflows, Issues en écriture ; Administration, Checks, Commit statuses, Deployments, Metadata en lecture).
```

## Validations

`npx vitest run tests/unit/path-policy.test.ts tests/unit/real-github-mutations-gate.test.ts tests/unit/publication-effect-restitution.test.ts` → 3 files, 26 tests PASS.

Lint et build du worktree non rejoués (node_modules non installés dans ce worktree ; pas de changement de dépendances).

## Diff bd519c686..HEAD

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index fefcac271..fdeef5328 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 16/12/2026 — ATLAS Git/capitalisation RECETTE (FINAL)
+## ÉTAT COURANT — 16/12/2026 — capacités Git natives (DEV, non livré RECETTE)
+
+delivery_id GIT-NATIVE-CAPABILITIES-20261216. Branche `fix/next-git-native-capabilities` depuis `bd519c686`. `classifyPublicationPath` n'impose plus de zone documentaire : un chemin Git valide (dont `atlas/…/v2.md`, `README.md`, sources, workflows) est publiable. Refus conservés : traversée, `.git/`, noms secret/`.env`. Mutations REAL armées par `documentary` ou `native`, sans liste `GITHUB_APP_WRITE_ALLOWED_REPOS` comme condition du gate de publication. Les protections de branche `main`/`master` ne sont plus dupliquées dans Studio. RECETTE `a70fcb6c1` / `UCNiZ_XNCEfUsNgBIYwdL` non mutée. NO RELEASE. Réception DEV Morris requise avant toute promotion.
+
+## ÉTAT HISTORIQUE — 16/12/2026 — ATLAS Git/capitalisation RECETTE (FINAL)

 delivery_id **ATLAS-GIT-CAPITALISATION-FINAL-20261216**. Candidat consolidé [`a70fcb6c1`](https://github.com/mcleland147/sfia-workspace/commit/a70fcb6c1f0ca8a3a584de9fcfd8a9e11046c3a9) sur branche review [`sfia/review-atlas-007-dev-20261216-final`](https://github.com/mcleland147/sfia-workspace/tree/sfia/review-atlas-007-dev-20261216-final) ; commit local identique sur `fix/next-cognitive-production-continuity` (**non poussé**). Arbre web `cca2676f0c5c…`. Corrections finales : extension Git raccordée à la **surface d’outils réelle** (`consultationExtensionExposedForInvoker` + liste `tools`, pas l’allowlist seule) ; paires sujet/titre D4 via `lastResolvedSubjectId` (Alpha→IA→implicite sans titre Alpha périmé). Tests ciblés **73 PASS** ; build DEV/RECETTE worktree `UCNiZ_XNCEfUsNgBIYwdL`. **RECETTE livrée** : `http://127.0.0.1:3200`, worktree `sfia-wt-atlas-git-cap-final-20261216`, `SFIA_SOURCE_SHA=a70fcb6c1`, schéma 033, sauvegarde `recette-pre-atlas-git-cap-a70fcb6c1-20261216T173200Z.dump` (SHA-256 `b30cfffe…`). RECETTE précédente `dea88e489` / `tVc2L6H_8zUojuf9J1Diq`. Playwright capitalisation : réserve `project-unavailable`. N04 reprise Morris ; ATLAS-007/008/009 non clôturés. NO RELEASE / NOT MERGED.

diff --git a/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md b/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md
new file mode 100644
index 000000000..06567cbe6
--- /dev/null
+++ b/projects/sfia-studio-next/governance/decisions/2026-12-16-git-natif-permissions-github.md
@@ -0,0 +1,20 @@
+# Décision — Git natif selon les permissions GitHub (16/12/2026)
+
+Morris, 16 décembre 2026, dans le cadre de la qualification N08 Atlas.
+
+Le refus `MARKDOWN_OUTSIDE_DOCUMENTARY_ZONE` sur `atlas/architecture/dossier-architecture-fonctionnelle/v2.md` est une restriction applicative Studio, pas une règle GitHub.
+
+## Arbitrage
+
+- Le Pilote définit le besoin.
+- Nora qualifie et conduit les opérations Git.
+- Studio exécute et restitue.
+- GitHub applique les permissions de l'App et les accès aux dépôts accordés.
+
+Studio n'ajoute pas de zone documentaire, d'allowlist de chemins, ni d'interdiction de `README.md`, de code, de workflows ou de branches `main`/`master` en supplément de GitHub.
+
+Conservé : forme technique du chemin (pas de traversée), refus des noms à caractère de secret, armement explicite des mutations REAL (`STUDIO_GITHUB_ALLOW_MUTATIONS=documentary|native`), identité de l'intégration du Pilote.
+
+Les décisions historiques ML4 ne sont pas réécrites. Elles décrivent le périmètre de qualification d'alors. Ce document les supplante pour le fonctionnement nominal Git.
+
+Profil GitHub App inchangé (Contents, Pull requests, Actions, Workflows, Issues en écriture ; Administration, Checks, Commit statuses, Deployments, Metadata en lecture).
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/publication-effect-restitution.ts b/projects/sfia-studio-next/web/src/domains/conversation/publication-effect-restitution.ts
index 860ea16cc..438c67f1f 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/publication-effect-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/publication-effect-restitution.ts
@@ -43,23 +43,11 @@ export function publicationWriteGate():
   const mode = (process.env.STUDIO_GITHUB_PROVIDER ?? "scripted").toLowerCase();
   if (mode !== "real") return { allowed: true };
   const flag = (process.env.STUDIO_GITHUB_ALLOW_MUTATIONS ?? "").toLowerCase().trim();
-  if (flag !== "documentary") {
+  if (flag !== "documentary" && flag !== "native") {
     return {
       allowed: false,
       reason:
-        "STUDIO_GITHUB_ALLOW_MUTATIONS≠documentary — écritures GitHub REAL désactivées",
-    };
-  }
-  // READ allowlist never implies WRITE — empty WRITE list keeps mutations OFF.
-  const writeList = (process.env.GITHUB_APP_WRITE_ALLOWED_REPOS ?? "")
-    .split(",")
-    .map((s) => s.trim())
-    .filter(Boolean);
-  if (writeList.length === 0) {
-    return {
-      allowed: false,
-      reason:
-        "GITHUB_APP_WRITE_ALLOWED_REPOS vide — aucune cible WRITE REAL éligible",
+        "STUDIO_GITHUB_ALLOW_MUTATIONS absent (documentary|native) — écritures GitHub REAL non armées",
     };
   }
   return { allowed: true };
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/path-policy.ts b/projects/sfia-studio-next/web/src/domains/integrations/path-policy.ts
index 2f1fcd2c4..66dccd8d9 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/path-policy.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/path-policy.ts
@@ -7,54 +7,8 @@ export type PathPolicyResult = {
   normalizedPath?: string;
 };

-const DOC_PREFIXES = ["docs/", "documentation/", "notes/"] as const;
-const DOC_EXTENSIONS = [".md", ".txt", ".adoc"] as const;
-
-const DENY_PREFIXES = [
-  ".github/",
-  "src/",
-  "scripts/",
-  "migrations/",
-  "infra/",
-  "workflows/",
-  "node_modules/",
-  ".git/",
-] as const;
-
-const DENY_BASENAME_SUBSTR = ["secret", ".env", "credential", "private-key", "private_key"] as const;
-
-const DENY_EXACT_BASENAMES = new Set([
-  "dockerfile",
-  "package.json",
-  "package-lock.json",
-  "pnpm-lock.yaml",
-  "yarn.lock",
-  "tsconfig.json",
-  "next.config.ts",
-  "next.config.js",
-  "next.config.mjs",
-  "vitest.config.ts",
-  "playwright.config.ts",
-  "readme.md",
-]);
-
-const DENY_EXTENSIONS = new Set([
-  ".ts",
-  ".tsx",
-  ".js",
-  ".jsx",
-  ".mjs",
-  ".cjs",
-  ".py",
-  ".sql",
-  ".sh",
-  ".bash",
-  ".zsh",
-  ".yml",
-  ".yaml",
-  ".toml",
-  ".env",
-]);
+/** Integrity only — not a documentary or repository policy. GitHub remains the permission authority. */
+const SECRET_NAME_TOKENS = ["secret", ".env", "credential", "private-key", "private_key"] as const;

 function reject(reason: string, classification: PathClassification = "UNKNOWN"): PathPolicyResult {
   return { allowed: false, reason, classification };
@@ -110,10 +64,6 @@ export function normalizePublicationPath(rawPath: string): PathPolicyResult & {
   };
 }

-function underDocAllowlist(norm: string): boolean {
-  return DOC_PREFIXES.some((p) => norm === p.slice(0, -1) || norm.startsWith(p));
-}
-
 function basenameOf(norm: string): string {
   const i = norm.lastIndexOf("/");
   return i >= 0 ? norm.slice(i + 1) : norm;
@@ -174,8 +124,10 @@ export function normalizeGitReadPath(
 }

 /**
- * Classify whether a repository path may be targeted for documentary ML4 publication.
- * Markdown alone never grants allowance. Fail closed on any ambiguous path.
+ * Publication path validity for native Git operations.
+ * Studio checks path shape and refuses secret-like names.
+ * It does not impose a documentary zone, extension allowlist, or repository layout.
+ * GitHub permissions and branch protection remain the effective authority.
  */
 export function classifyPublicationPath(rawPath: string): PathPolicyResult {
   const normResult = normalizePublicationPath(rawPath);
@@ -187,45 +139,16 @@ export function classifyPublicationPath(rawPath: string): PathPolicyResult {
     };
   }
   const norm = normResult.normalizedPath;
-  const lower = norm.toLowerCase();
-  const base = basenameOf(lower);
-
-  if (base === "readme.md" || (base.startsWith("readme.") && base.endsWith(".md"))) {
-    // Root README protected; also deny README under non-doc zones.
-    if (!underDocAllowlist(norm) || base === "readme.md") {
-      // Allow docs/readme.md? Mandate adversarial includes README.md at root only.
-      // Keep root README protected; docs/readme.md treated as documentary if under allowlist.
-      if (!underDocAllowlist(norm)) {
-        return {
-          allowed: false,
-          reason: "ROOT_README_PROTECTED",
-          classification: "PROTECTED",
-          normalizedPath: norm,
-        };
-      }
-    }
-    if (norm === "README.md" || lower === "readme.md") {
-      return {
-        allowed: false,
-        reason: "ROOT_README_PROTECTED",
-        classification: "PROTECTED",
-        normalizedPath: norm,
-      };
-    }
-  }
-
-  for (const p of DENY_PREFIXES) {
-    if (lower === p.replace(/\/$/, "") || lower.startsWith(p)) {
-      return {
-        allowed: false,
-        reason: `DENIED_PREFIX:${p}`,
-        classification: "TECHNICAL",
-        normalizedPath: norm,
-      };
-    }
+  const base = basenameOf(norm.toLowerCase());
+  if (base === ".git" || norm.toLowerCase().startsWith(".git/")) {
+    return {
+      allowed: false,
+      reason: "DENIED_GIT_METADATA",
+      classification: "PROTECTED",
+      normalizedPath: norm,
+    };
   }
-
-  for (const token of DENY_BASENAME_SUBSTR) {
+  for (const token of SECRET_NAME_TOKENS) {
     if (base.includes(token)) {
       return {
         allowed: false,
@@ -235,70 +158,17 @@ export function classifyPublicationPath(rawPath: string): PathPolicyResult {
       };
     }
   }
-
-  if (DENY_EXACT_BASENAMES.has(base)) {
-    return {
-      allowed: false,
-      reason: `DENIED_BASENAME:${base}`,
-      classification: base.includes("readme") ? "PROTECTED" : "TECHNICAL",
-      normalizedPath: norm,
-    };
-  }
-
-  const extIdx = base.lastIndexOf(".");
-  const ext = extIdx >= 0 ? base.slice(extIdx) : "";
-  if (ext && DENY_EXTENSIONS.has(ext)) {
-    return {
-      allowed: false,
-      reason: `DENIED_EXTENSION:${ext}`,
-      classification: "TECHNICAL",
-      normalizedPath: norm,
-    };
-  }
-
-  // Compound tricks: Dockerfile.md, .env.local.md under docs still denied by basename substr / exact.
-  if (base.startsWith("dockerfile") || base.startsWith(".env")) {
+  if (base.startsWith(".env")) {
     return {
       allowed: false,
-      reason: "DENIED_TECHNICAL_DISGUISE",
-      classification: "TECHNICAL",
-      normalizedPath: norm,
-    };
-  }
-
-  const inDocZone = underDocAllowlist(norm);
-  const docExt = (DOC_EXTENSIONS as readonly string[]).includes(ext);
-  if (inDocZone && docExt) {
-    return {
-      allowed: true,
-      reason: "DOCUMENTARY_ALLOWLIST",
-      classification: "DOCUMENTARY",
-      normalizedPath: norm,
-    };
-  }
-
-  // Repo-root documentary file (single segment) — UAT "à la racine" without README/deny.
-  if (docExt && !norm.includes("/")) {
-    return {
-      allowed: true,
-      reason: "DOCUMENTARY_ROOT",
-      classification: "DOCUMENTARY",
-      normalizedPath: norm,
-    };
-  }
-
-  if (docExt) {
-    return {
-      allowed: false,
-      reason: "MARKDOWN_OUTSIDE_DOCUMENTARY_ZONE",
-      classification: "UNKNOWN",
+      reason: "DENIED_SECRET_NAME:.env",
+      classification: "PROTECTED",
       normalizedPath: norm,
     };
   }
-
   return {
-    allowed: false,
-    reason: "UNSUPPORTED_OR_UNKNOWN",
+    allowed: true,
+    reason: "GIT_PATH_VALID",
     classification: "UNKNOWN",
     normalizedPath: norm,
   };
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/real-github-provider.ts b/projects/sfia-studio-next/web/src/domains/integrations/real-github-provider.ts
index cb7ef0687..b3a638f53 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/real-github-provider.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/real-github-provider.ts
@@ -44,15 +44,14 @@ import type {
 } from "./github-provider";

 /**
- * Bounded REAL documentary mutations (create branch / new file / open PR / merge PR).
- * Requires explicit operator flag — never inferred from OAuth CONNECTED alone.
- * Merge uses the same documentary gate plus SHA preconditions at the provider.
- * WRITE allowlist emptiness is enforced per-repo via {@link assertWritableRepo}.
+ * Lane arming for REAL GitHub mutations (branch, file, PR, merge).
+ * Not a documentary path policy. `documentary` remains accepted so existing
+ * lane configs keep working; `native` is the same gate.
+ * Never inferred from OAuth CONNECTED alone.
  */
 export function isBoundedRealMutationAllowed(): boolean {
   const v = (process.env.STUDIO_GITHUB_ALLOW_MUTATIONS ?? "").toLowerCase().trim();
-  // Contract: only `documentary` opens the gate. `1`/`bounded` are rejected.
-  return v === "documentary";
+  return v === "documentary" || v === "native";
 }

 /** Exact line match for publication marker — substring/prefix matches refuse. */
@@ -65,18 +64,18 @@ export function prBodyHasPublicationMarker(body: string | null | undefined, mark
 function mutationBlocked(op: string): never {
   throw new StudioError(
     "ACCESS_DENIED",
-    `Mutation GitHub REAL interdite (${op}) — STUDIO_GITHUB_ALLOW_MUTATIONS≠documentary ou merge hors périmètre`,
+    `Mutation GitHub REAL non armée (${op}) — STUDIO_GITHUB_ALLOW_MUTATIONS absent (documentary|native)`,
     { httpStatus: 403 },
   );
 }

 function assertMutableBranch(branch: string, op: string) {
-  const b = branch.replace(/^refs\/heads\//, "").toLowerCase();
-  if (!b || b === "main" || b === "master") {
+  const b = branch.replace(/^refs\/heads\//, "").trim();
+  if (!b || b.includes("..") || /\s/.test(b)) {
     throw new StudioError(
-      "ACCESS_DENIED",
-      `Branche protégée refusée pour ${op}`,
-      { httpStatus: 403 },
+      "INVALID_REQUEST",
+      `Référence de branche invalide pour ${op}`,
+      { httpStatus: 400 },
     );
   }
 }
diff --git a/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
index 64b661fe4..ef8500bb2 100644
--- a/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
@@ -620,22 +620,24 @@ describe("PostgreSQL ML4 git collaboration corrective B1–B8 (SCRIPTED)", () =>
     ).rejects.toMatchObject({ code: "NOT_FOUND" });
   });

-  it("AT-17/B5: technical and traversal paths refused", async () => {
+  it("AT-17/B5: traversal and secret paths refused; native paths allowed", async () => {
     const denied = [
       "docs/../src/secret.md",
       "docs/%2e%2e/src/secret.md",
       "docs/secret-notes.md",
       "docs/.env.local.md",
       "docs/x/../../.github/workflows/x.md",
-      "docs/Dockerfile.md",
-      ".github/workflows/ci.md",
-      "src/README.md",
-      "README.md",
     ];
     for (const p of denied) {
       expect(classifyPublicationPath(p).allowed, p).toBe(false);
     }
     expect(classifyPublicationPath("docs/architecture.md").allowed).toBe(true);
+    expect(classifyPublicationPath("README.md").allowed).toBe(true);
+    expect(
+      classifyPublicationPath("atlas/architecture/dossier-architecture-fonctionnelle/v2.md").allowed,
+    ).toBe(true);
+    expect(classifyPublicationPath(".github/workflows/ci.md").allowed).toBe(true);
+  });

     const { pilotId, projectId, preparationId } = await seedProject("git-path");
     const { repoId } = await connectAndAttach(pilotId, projectId);
diff --git a/projects/sfia-studio-next/web/tests/unit/path-policy.test.ts b/projects/sfia-studio-next/web/tests/unit/path-policy.test.ts
index d67688894..45a33c7e2 100644
--- a/projects/sfia-studio-next/web/tests/unit/path-policy.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/path-policy.test.ts
@@ -5,18 +5,21 @@ import {
   normalizePublicationPath,
 } from "@/domains/integrations/path-policy";

-describe("path-policy fail-closed (B5)", () => {
-  it("allows documentary paths under docs/", () => {
-    const r = classifyPublicationPath("docs/spec.md");
-    expect(r.allowed).toBe(true);
-    expect(r.classification).toBe("DOCUMENTARY");
-    expect(r.normalizedPath).toBe("docs/spec.md");
-  });
-
-  it("denies root README as protected", () => {
-    const r = classifyPublicationPath("README.md");
-    expect(r.allowed).toBe(false);
-    expect(r.classification).toBe("PROTECTED");
+describe("path-policy — valid Git path, no documentary zone", () => {
+  it("allows atlas, root README, source and workflows", () => {
+    for (const path of [
+      "docs/spec.md",
+      "README.md",
+      "atlas/architecture/dossier-architecture-fonctionnelle/v2.md",
+      "src/app/page.tsx",
+      ".github/workflows/ci.yml",
+      "notes-at-root.md",
+    ]) {
+      const r = classifyPublicationPath(path);
+      expect(r.allowed, path).toBe(true);
+      expect(r.reason).toBe("GIT_PATH_VALID");
+      expect(r.normalizedPath).toBe(path);
+    }
   });

   it("denies adversarial traversal and encodings", () => {
@@ -28,33 +31,13 @@ describe("path-policy fail-closed (B5)", () => {
     expect(normalizePublicationPath("docs/\0x.md").allowed).toBe(false);
   });

-  it("denies secret/technical disguises even under docs/", () => {
+  it("denies secret-like names without imposing a file-type policy", () => {
     expect(classifyPublicationPath("docs/secret-notes.md").allowed).toBe(false);
     expect(classifyPublicationPath("docs/.env.local.md").allowed).toBe(false);
-    expect(classifyPublicationPath("docs/Dockerfile.md").allowed).toBe(false);
-    expect(classifyPublicationPath(".github/workflows/ci.md").allowed).toBe(false);
-    expect(classifyPublicationPath("src/README.md").allowed).toBe(false);
-  });
-
-  it("denies src and secrets and case variants", () => {
-    expect(classifyPublicationPath("src/index.ts").allowed).toBe(false);
-    expect(classifyPublicationPath("SRC/index.ts").allowed).toBe(false);
     expect(classifyPublicationPath("config/production.env").allowed).toBe(false);
-    expect(classifyPublicationPath(".github/workflows/ci.yml").allowed).toBe(false);
-  });
-
-  it("allows repo-root documentary markdown (DOCUMENTARY_ROOT)", () => {
-    const r = classifyPublicationPath("notes-at-root.md");
-    expect(r.allowed).toBe(true);
-    expect(r.reason).toBe("DOCUMENTARY_ROOT");
-    expect(r.classification).toBe("DOCUMENTARY");
-  });
-
-  it("still denies markdown under non-documentary nested zones", () => {
-    expect(classifyPublicationPath("random/notes.md").allowed).toBe(false);
-    expect(classifyPublicationPath("random/notes.md").reason).toBe(
-      "MARKDOWN_OUTSIDE_DOCUMENTARY_ZONE",
-    );
+    expect(classifyPublicationPath(".git/config").allowed).toBe(false);
+    expect(classifyPublicationPath("README.md").allowed).toBe(true);
+    expect(classifyPublicationPath("src/README.md").allowed).toBe(true);
   });
 });

diff --git a/projects/sfia-studio-next/web/tests/unit/publication-effect-restitution.test.ts b/projects/sfia-studio-next/web/tests/unit/publication-effect-restitution.test.ts
index 363076bfb..885586047 100644
--- a/projects/sfia-studio-next/web/tests/unit/publication-effect-restitution.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/publication-effect-restitution.test.ts
@@ -27,21 +27,20 @@ const docs = [
 ] as never;

 describe("publication write gate", () => {
-  it("publicationWriteGate refuses REAL without documentary + WRITE allowlist", () => {
+  it("publicationWriteGate arms REAL on documentary or native without a repo allowlist", () => {
     process.env.STUDIO_GITHUB_PROVIDER = "real";
     delete process.env.STUDIO_GITHUB_ALLOW_MUTATIONS;
     delete process.env.GITHUB_APP_WRITE_ALLOWED_REPOS;
     expect(publicationWriteGate().allowed).toBe(false);

     process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "documentary";
-    expect(publicationWriteGate().allowed).toBe(false);
+    expect(publicationWriteGate().allowed).toBe(true);

-    process.env.GITHUB_APP_WRITE_ALLOWED_REPOS = "mcleland147/chantiers360";
+    process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "native";
     expect(publicationWriteGate().allowed).toBe(true);

     process.env.STUDIO_GITHUB_PROVIDER = "scripted";
     delete process.env.STUDIO_GITHUB_ALLOW_MUTATIONS;
-    delete process.env.GITHUB_APP_WRITE_ALLOWED_REPOS;
     expect(publicationWriteGate().allowed).toBe(true);
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/real-github-mutations-gate.test.ts b/projects/sfia-studio-next/web/tests/unit/real-github-mutations-gate.test.ts
index 270ecf88e..5fa4b493d 100644
--- a/projects/sfia-studio-next/web/tests/unit/real-github-mutations-gate.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/real-github-mutations-gate.test.ts
@@ -15,33 +15,33 @@ describe("REAL bounded mutation gate", () => {
     expect(isBoundedRealMutationAllowed()).toBe(false);
   });

-  it("allows documentary flag only", () => {
+  it("allows documentary and native arming flags", () => {
     process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "documentary";
     expect(isBoundedRealMutationAllowed()).toBe(true);
+    process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "native";
+    expect(isBoundedRealMutationAllowed()).toBe(true);
   });

-  it("rejects non-documentary aliases", () => {
+  it("rejects unrelated aliases", () => {
     process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "1";
     expect(isBoundedRealMutationAllowed()).toBe(false);
     process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "bounded";
     expect(isBoundedRealMutationAllowed()).toBe(false);
   });

-  it("allows sandbox documentary path", () => {
-    const p = classifyPublicationPath("docs/studio-next/publication-e2e.md");
-    expect(p.allowed).toBe(true);
-    expect(p.classification).toBe("DOCUMENTARY");
-  });
-
-  it("refuses code/CI paths for ML4 publication", () => {
-    expect(classifyPublicationPath("src/app/page.tsx").allowed).toBe(false);
-    expect(classifyPublicationPath(".github/workflows/ci.yml").allowed).toBe(false);
-    expect(classifyPublicationPath("scripts/publish.sh").allowed).toBe(false);
+  it("allows atlas and source paths once the path is technically valid", () => {
+    expect(classifyPublicationPath("docs/studio-next/publication-e2e.md").allowed).toBe(true);
+    expect(
+      classifyPublicationPath("atlas/architecture/dossier-architecture-fonctionnelle/v2.md").allowed,
+    ).toBe(true);
+    expect(classifyPublicationPath("src/app/page.tsx").allowed).toBe(true);
+    expect(classifyPublicationPath(".github/workflows/ci.yml").allowed).toBe(true);
+    expect(classifyPublicationPath("README.md").allowed).toBe(true);
   });
 });

-describe("REAL WRITE allowlist separation", () => {
-  it("documentary flag alone does not open publicationWriteGate without WRITE list", async () => {
+describe("REAL WRITE follows GitHub access, not a Studio repo list", () => {
+  it("arms REAL writes without GITHUB_APP_WRITE_ALLOWED_REPOS", async () => {
     const { publicationWriteGate } = await import(
       "@/domains/conversation/publication-effect-restitution"
     );
@@ -50,10 +50,8 @@ describe("REAL WRITE allowlist separation", () => {
     const prevW = process.env.GITHUB_APP_WRITE_ALLOWED_REPOS;
     try {
       process.env.STUDIO_GITHUB_PROVIDER = "real";
-      process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "documentary";
+      process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "native";
       delete process.env.GITHUB_APP_WRITE_ALLOWED_REPOS;
-      expect(publicationWriteGate().allowed).toBe(false);
-      process.env.GITHUB_APP_WRITE_ALLOWED_REPOS = "mcleland147/chantiers360";
       expect(publicationWriteGate().allowed).toBe(true);
     } finally {
       if (prevP === undefined) delete process.env.STUDIO_GITHUB_PROVIDER;
```
