# Revue ChatGPT — retrait R24 et mire nominale DEV

Date : 07/12/2026 11:46 CET.
Cycle : 8 — Delivery. Profil : Critical. Typologie : RUN.
Périmètre : `projects/sfia-studio-next/`.
Ce cycle ne reçoit pas le macro-lot 2 et n'autorise pas N06.

## Git

Branche `fix/next-contract-reliability-experience`.
Base `c1d7707068cdfd3624ef9e2fac2d0fa3ccfd20e2`.
HEAD local et distant `701a6e9e2ff88c7f8b61d8c169d16630d3f6f00b`.
Parent `c1d7707068cdfd3624ef9e2fac2d0fa3ccfd20e2`.
Publication fast-forward `c1d77070..701a6e9e`.
Arbre `2073ec2e87e3697240c5d47d7cf600523ea51d74`.
Arbre web `d838b130938b8c3c140ed3b2be7833f483b1c88d`.
Arbre web/src `3b2b3f78163d984b101a700c8808dca3146b27e3`.
URL : https://github.com/mcleland147/sfia-workspace/commit/701a6e9e2ff88c7f8b61d8c169d16630d3f6f00b
`origin/main` `48314eb3`. Documentaire `d5684df4`. RECETTE `d7308336`.

## R24

Décision Morris du 07/12/2026 : une révision documentaire postérieure ne rend pas un contrat inapplicable. Nora peut conseiller. Studio ne bloque pas.

Mécanisme retiré : `assessDeterminingD4Dependencies` dans `mandate-applicability.ts`. Aucun autre appelant TypeScript. La fonction comparait les révisions D4 consultées à la dernière révision AVAILABLE et refusait le mandat si une révision plus récente existait.

Conservé : `assessTechnicalContractMandateApplicability`, empreinte, version courante du contrat, `assertTechnicalContractMandateApplicable`, droits documentaires de consultation, décisions D6, restrictions Git, STOP.

Preuves : la fonction n'est plus exportée. L'empreinte change seulement si le corps du contrat change. Huit tests PostgreSQL d'autorité de contrat passent, dont le refus d'un mandat périmé et d'une confirmation qui ne porte plus sur la version inspectée. Aucune donnée historique réécrite. Aucune migration.

Documents as-built mis à jour : la conception de la préparation et le socle contractuel. Le SEF, la Roadmap et les décisions normatives ne sont pas modifiés. Leur alignement formel reste un acte documentaire ultérieur.

## Authentification DEV

Avant : `STUDIO_DEV_TEST_LOGIN=1`, `STUDIO_DEV_AUTO_SESSION=1`.
Après, dans la configuration locale du runtime, non publiée : les deux valeurs sont `0`.
Le code des routes `/api/dev/login` et `/api/dev/auto-session` est inchangé. La réactivation consiste à remettre les deux valeurs à `1` et à redémarrer ce même build.

Présents, valeurs non affichées : `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `BETTER_AUTH_SECRET`, `GITHUB_APP_CLIENT_ID`, `GITHUB_APP_CLIENT_SECRET`, clé privée de l'App, clé de chiffrement des jetons.
`BETTER_AUTH_URL=http://127.0.0.1:3100`.
Callback D9 `http://127.0.0.1:3100/api/integrations/github/callback`.
App id source DEV `5670639`, identique à la configuration chargée. Lane DEV. `STUDIO_GITHUB_USER_OAUTH=real`.

Contrôles observés sur le runtime :
- `/login` 200, la page reste sur la mire.
- Bouton visible : Continuer avec GitHub.
- `/api/auth/status` : configured true, testLoginAvailable false, autoSessionAvailable false.
- `/api/portfolio` 401.
- `/api/dev/auto-session` GET et POST 403.
- `/api/dev/login` POST 403.
Le callback OAuth n'a pas été exercé. CONFIGURED n'est pas BEHAVIOR PROVEN.

## GitHub App

Application `sfia-studio-next-dev`, privée, non ouverte au public. Le consentement OAuth pendant l'installation n'a pas été activé. Aucun dépôt n'a été sélectionné automatiquement. Aucune autorisation CONNECTED n'a été créée.

Morris, dans un profil navigateur qui n'est pas celui de RECETTE :
1. Ouvrir http://127.0.0.1:3100/login.
2. Choisir Continuer avec GitHub et terminer l'identité Studio.
3. Ouvrir Paramètres, puis Intégrations.
4. Lancer la connexion de l'application DEV.
5. Choisir sur GitHub les dépôts à exposer.
6. Revenir dans Studio et actualiser l'inventaire.
7. Vérifier les permissions réellement acceptées sur l'installation.

## DEV et RECETTE

SOURCE_SHA `701a6e9e2ff88c7f8b61d8c169d16630d3f6f00b`.
BUILD `UH6FkGezccYAvo5tHsO2C`.
PID 23530. Port 3100.
Cwd `/Users/morris/Projects/sfia-wt-next-dev-701a6e9e/projects/sfia-studio-next/web`.
Journal : `cursor=LIVE github=REAL lane=DEV`.
Schéma 032. Version `0.0.0-dev`. NO RELEASE.

Rollback code : arrêter 23530 et servir `/Users/morris/Projects/sfia-wt-next-dev-c1d77070`, SHA `c1d77070`, build `ljVhwEnoZBNfM_chLR-U4`.
Rollback configuration : remettre les deux drapeaux de session de test à `1` avant ce redémarrage si la construction automatique doit revenir.

RECETTE : PID 49313, build `9wEaE4oJwCrvn1ofMhYSS`, SHA `d7308336`, port 3200, login 200. Non modifiée.

## Verdict

R24 — SUPERSEDED BY MORRIS DECISION.
R24 RESIDUAL IMPLEMENTATION REMOVED.
DEV NOMINAL AUTHENTICATION RESTORED.
GITHUB APP READY FOR MORRIS AUTHENTICATED QUALIFICATION.
DEV SOURCE CANDIDATE PUBLISHED — REMOTE VERIFIED.
DEV CANDIDATE DELIVERED — BUILD IDENTITY VERIFIED.
N05 reste reçu avec réserves. La réception du macro-lot 2 reste en attente. N06 reste non autorisé. NO RELEASE. NOT ADOPTED.
GITHUB REAL BEHAVIOR n'est pas prouvé.

## Diff c1d77070..701a6e9e

```diff
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index add61622..57ab2825 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -22,7 +22,7 @@ Nora distingue le sujet de l'intervention et la réalisation confiée. Une révi

 Nora choisit le titre et l'instruction technique. Le titre nomme le travail. L'instruction décrit ce que Cursor doit réaliser. Studio la conserve telle quelle, puis ajoute des repères distincts : sources consultées, lectures partielles, découvertes, sources nécessaires à la réalisation, et le besoin Git. Un besoin de Git pour lire ou travailler localement n'autorise pas une publication distante. Une source consultée n'oblige pas Cursor. Le texte affiché comme instruction exacte est le champ d'instruction, pas le contrat intégral ni les métadonnées de lancement. La rubrique des preuves lit le tableau `volets.realizationSources` lorsqu'il existe. Une version historique sans ce tableau ne reçoit pas de liste inventée.

-Nora peut relire les publications enregistrées d'un document, y compris les plus anciennes, avec le SHA de commit. L'absence d'enregistrement n'est pas la preuve qu'aucune publication n'existe. Elle propose la publication native existante lorsque le Pilote doit la décider. Aucun gate documentaire n'est ajouté avant Exécuter. `assessDeterminingD4Dependencies` n'est pas rappelée sur le parcours d'exécution. R24 reste ouverte pour le contrôle au point d'effet.
+Nora peut relire les publications enregistrées d'un document, y compris les plus anciennes, avec le SHA de commit. L'absence d'enregistrement n'est pas la preuve qu'aucune publication n'existe. Elle propose la publication native existante lorsque le Pilote doit la décider. Aucun gate documentaire n'est ajouté avant Exécuter. Le contrôle de fraîcheur documentaire `assessDeterminingD4Dependencies` a été retiré le 07/12/2026. Une révision documentaire postérieure ne rend pas un contrat inapplicable. La version et l'empreinte du contrat restent opposables.



diff --git a/projects/sfia-studio-next/construction/as-built/as-built-socle-contractuel-documentaire.md b/projects/sfia-studio-next/construction/as-built/as-built-socle-contractuel-documentaire.md
index 19cab3ee..4c43b19b 100644
--- a/projects/sfia-studio-next/construction/as-built/as-built-socle-contractuel-documentaire.md
+++ b/projects/sfia-studio-next/construction/as-built/as-built-socle-contractuel-documentaire.md
@@ -22,7 +22,7 @@ L'admission, le fencing, l'empreinte et l'idempotence ne sont pas remplacés.

 ## Ce qui n'est pas livré

-Cycle 2 : présentation du registre, répétitions restantes, parcours multi-contrats. Macro-lot 2 : autorité au point d'effet. R24 : `assessDeterminingD4Dependencies` n'est pas réactivée et n'est pas déclarée résolue. Aucun dispatch Cursor LIVE. Aucune publication Git métier réelle. Aucune preuve naturelle Nora LIVE dans ce cycle. Aucune modification de DEV, de RECETTE, du schéma ou de Figma.
+Cycle 2 : présentation du registre, répétitions restantes, parcours multi-contrats. Macro-lot 2 : autorité au point d'effet. R24 : décision Morris du 07/12/2026, mécanisme résiduel retiré. Une nouvelle révision documentaire ne bloque plus le contrat. Les droits d'accès aux documents restent distincts. Aucun dispatch Cursor LIVE. Aucune publication Git métier réelle. Aucune preuve naturelle Nora LIVE dans ce cycle. Aucune modification de DEV, de RECETTE, du schéma ou de Figma.

 ## Interface laissée au cycle 2

diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/suivi-remediation-disponibilite-autorite-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/suivi-remediation-disponibilite-autorite-realisation.md
index 3f8c0230..58854ba8 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/suivi-remediation-disponibilite-autorite-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/suivi-remediation-disponibilite-autorite-realisation.md
@@ -1,6 +1,14 @@
 # Suivi — disponibilité et autorité de réalisation

-Date : 07/12/2026. Version 0.2. Document opérationnel, non normatif.
+Date : 07/12/2026. Version 0.3. Document opérationnel, non normatif.
+
+## Arbitrage R24 — 07/12/2026
+
+Décision Morris : une révision documentaire postérieure ne rend pas un contrat inapplicable. Le Pilote décide, avec le conseil de Nora. Le contrôle résiduel `assessDeterminingD4Dependencies` est retiré. Il n'avait plus d'appelant sur le parcours nominal. Les droits d'accès aux documents, l'empreinte du contrat, sa version courante et les contrôles D6 non documentaires restent. R24 : SUPERSEDED BY MORRIS DECISION. Les décisions normatives et le SEF ne sont pas réécrits dans ce cycle.
+
+## Authentification DEV
+
+Pour la qualification GitHub par Morris, le runtime DEV est démarré avec `STUDIO_DEV_TEST_LOGIN=0` et `STUDIO_DEV_AUTO_SESSION=0`. Le code des sessions de test reste en place. Le retour arrière de configuration est de remettre ces deux valeurs à `1` et de redémarrer DEV. Cela ne constitue pas une preuve du callback OAuth.

 Référentiel : `cadrage-remediation-disponibilite-autorite-realisation.md`, ref `d5684df4c72b8ea75f23f1cf2cbe8226bf44f6b9`, blob `02449c9a3c66a7087d0fd92ebce06b5768054432`.

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 5e1290d6..7dd7f2d0 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,10 @@
-## ÉTAT COURANT — 07/12/2026 — complétion disponibilité et autorité
+## ÉTAT COURANT — 07/12/2026 — retrait R24 et mire nominale DEV
+
+Base immédiate `c1d7707068cdfd3624ef9e2fac2d0fa3ccfd20e2`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE.
+
+Le contrôle de fraîcheur documentaire des contrats est retiré. L'applicabilité reste celle de la version et de l'empreinte du contrat. La configuration DEV de qualification désactive la session de test automatique sans supprimer son implémentation. L'OAuth GitHub réel reste à qualifier par Morris. RECETTE n'est pas modifiée. N06 n'est pas autorisé.
+
+## Checkpoint — 07/12/2026 — complétion disponibilité et autorité

 Base immédiate `422b0ff0bbf078c9da3f3a6901b753c38ab5dbf4`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts b/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
index 9e3b452e..b57503ed 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
@@ -6,9 +6,7 @@
  */

 import { createHash } from "node:crypto";
-import { and, desc, eq } from "drizzle-orm";
 import { db } from "@/db/client";
-import { documentRevisions, documents } from "@/db/schema";
 import { StudioError } from "@/lib/http-errors";

 /** Stable reference of the exact contract version the Pilot inspected. */
@@ -67,190 +65,6 @@ export type MandateApplicability = {
   reason: string;
 };

-/**
- * Historical consulted-source check. Not called from mandate applicability.
- * A document Nora consulted is not, by that fact, a restriction opposable at effect time.
- * R24 stays open: point-of-effect control of explicitly opposable restrictions is later.
- */
-export async function assessDeterminingD4Dependencies(input: {
-  pilotId: string;
-  preparationId: string;
-  reader?: Pick<typeof db, "select">;
-  sources: Array<{
-    kind: string;
-    ref: string;
-    versionOrSha?: string | null;
-    coverage: string;
-  }>;
-}): Promise<{ ok: true } | { ok: false; reason: string }> {
-  const reader = input.reader ?? db;
-  const determining = input.sources.filter(
-    (s) =>
-      s.kind === "D4" &&
-      (s.coverage === "CONSULTED" || s.coverage === "VERIFIED") &&
-      Boolean(s.ref?.trim()),
-  );
-  for (const src of determining) {
-    const ref = src.ref.trim();
-    // ref may be documentId, revisionId, "documentId@revisionId",
-    // or prefixed forms used in investigation journals ("document:doc_…").
-    let documentId: string | null = null;
-    let revisionId: string | null = null;
-    // Accepted shapes (tool journal + legacy):
-    //   doc_… | drev_…
-    //   document:doc_…@revision:drev_… | document:doc_…@drev_…
-    //   document:doc_…/revision:drev_…  (d4-read-tools journal)
-    //   d4:doc_…
-    let stripped = ref.trim();
-    stripped = stripped.replace(/^d4:/i, "").trim();
-    const slashRev = stripped.match(
-      /^(?:document:)?(doc_[A-Za-z0-9-]+)\/(?:revision:)?(drev_[A-Za-z0-9-]+|rev_[A-Za-z0-9-]+)$/i,
-    );
-    const atRev = stripped.match(
-      /^(?:document:)?(doc_[A-Za-z0-9-]+)@(?:revision:)?(drev_[A-Za-z0-9-]+|rev_[A-Za-z0-9-]+)$/i,
-    );
-    if (slashRev) {
-      documentId = slashRev[1];
-      revisionId = slashRev[2];
-    } else if (atRev) {
-      documentId = atRev[1];
-      revisionId = atRev[2];
-    } else {
-      stripped = stripped
-        .replace(/^document:/i, "")
-        .replace(/^revision:/i, "")
-        .trim();
-      if (stripped.startsWith("drev_") || stripped.startsWith("rev_")) {
-        revisionId = stripped;
-      } else if (stripped.startsWith("doc_")) {
-        // Bare document id — optionally truncate accidental path suffix.
-        documentId = stripped.split(/[/@]/)[0] || stripped;
-      } else {
-        return {
-          ok: false,
-          reason: `Dépendance D4 indéterminable (${ref.slice(0, 48)}) — mandat non applicable`,
-        };
-      }
-    }
-
-    if (revisionId && !documentId) {
-      const rev = (
-        await reader
-          .select()
-          .from(documentRevisions)
-          .where(eq(documentRevisions.id, revisionId))
-          .limit(1)
-      )[0];
-      if (!rev) {
-        return { ok: false, reason: "Révision D4 absente — mandat non applicable" };
-      }
-      documentId = rev.documentId;
-      if (rev.status !== "AVAILABLE") {
-        return {
-          ok: false,
-          reason: `Révision D4 ${rev.status} — mandat non applicable`,
-        };
-      }
-      if (src.versionOrSha && src.versionOrSha !== revisionId && src.versionOrSha !== String(rev.revisionNumber)) {
-        return {
-          ok: false,
-          reason: "Empreinte révision D4 divergente — mandat non applicable",
-        };
-      }
-    }
-
-    if (!documentId) {
-      return { ok: false, reason: "Document D4 indéterminable — mandat non applicable" };
-    }
-
-    if (input.reader) {
-      await input.reader
-        .select({ id: documents.id })
-        .from(documents)
-        .where(eq(documents.id, documentId))
-        .for("update");
-    }
-    const owned = (
-      await reader
-        .select()
-        .from(documents)
-        .where(
-          and(
-            eq(documents.id, documentId),
-            eq(documents.ownerPilotId, input.pilotId),
-            eq(documents.preparationId, input.preparationId),
-          ),
-        )
-        .limit(1)
-    )[0];
-    if (!owned) {
-      return { ok: false, reason: "Document D4 hors scope — mandat non applicable" };
-    }
-
-    const latest = (
-      await reader
-        .select()
-        .from(documentRevisions)
-        .where(
-          and(
-            eq(documentRevisions.documentId, documentId),
-            eq(documentRevisions.status, "AVAILABLE"),
-          ),
-        )
-        .orderBy(desc(documentRevisions.revisionNumber))
-        .limit(1)
-    )[0];
-    if (!latest) {
-      return { ok: false, reason: "Aucune révision D4 AVAILABLE — mandat non applicable" };
-    }
-
-    if (revisionId && latest.id !== revisionId) {
-      return {
-        ok: false,
-        reason: "Dépendance D4 supersédée — mandat non applicable",
-      };
-    }
-    if (
-      src.versionOrSha &&
-      src.versionOrSha !== latest.id &&
-      src.versionOrSha !== String(latest.revisionNumber)
-    ) {
-      // Bound version no longer current.
-      const boundStill =
-        revisionId === latest.id ||
-        src.versionOrSha === latest.id ||
-        src.versionOrSha === String(latest.revisionNumber);
-      if (!boundStill && revisionId) {
-        const bound = (
-          await reader
-            .select()
-            .from(documentRevisions)
-            .where(eq(documentRevisions.id, revisionId))
-            .limit(1)
-        )[0];
-        if (!bound || bound.status !== "AVAILABLE") {
-          return {
-            ok: false,
-            reason: "Révision D4 liée indisponible — mandat non applicable",
-          };
-        }
-        if (bound.revisionNumber < latest.revisionNumber) {
-          return {
-            ok: false,
-            reason: "Dépendance D4 obsolète (nouvelle révision) — mandat non applicable",
-          };
-        }
-      } else if (!boundStill) {
-        return {
-          ok: false,
-          reason: "Version D4 divergente — mandat non applicable",
-        };
-      }
-    }
-  }
-  return { ok: true };
-}
-
 /**
  * Positive check used at prepare / authorize / dispatch effect points.
  * Does not rewrite historical READY rows.
diff --git a/projects/sfia-studio-next/web/tests/unit/mandate-documentary-freshness-removed.test.ts b/projects/sfia-studio-next/web/tests/unit/mandate-documentary-freshness-removed.test.ts
new file mode 100644
index 00000000..de4705c9
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/mandate-documentary-freshness-removed.test.ts
@@ -0,0 +1,57 @@
+import { describe, expect, it } from "vitest";
+import * as mandate from "@/domains/execution/mandate-applicability";
+import { technicalContractFingerprint } from "@/domains/execution/technical-contract-fingerprint";
+import type { TechnicalContractBody } from "@/domains/execution/types";
+
+function body(title: string): TechnicalContractBody {
+  return {
+    title,
+    engagements: {
+      willDo: "Observer le module",
+      willNotDo: "Ne pas élargir le mandat",
+      expectedResult: "Un constat",
+      pilotControl: "Le Pilote autorise",
+    },
+    volets: {
+      mission: "Observer",
+      perimeter: "borné",
+      capabilitiesAuthority: "Cursor",
+      stopConditions: "STOP",
+      proofsSources: "sources",
+      integrity: "empreinte",
+    },
+    instructionText: "Observer.",
+    risks: [],
+    exclusions: [],
+    acceptance: { criteria: ["constat"], expectedProofs: ["note"] },
+    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
+    stopConditions: ["STOP"],
+    reversibilityLimits: [],
+    gitScope: { required: false },
+  };
+}
+
+describe("documentary freshness is no longer a contract gate", () => {
+  it("no longer exports the consulted-source freshness check", () => {
+    expect("assessDeterminingD4Dependencies" in mandate).toBe(false);
+    expect(typeof mandate.assessTechnicalContractMandateApplicability).toBe("function");
+    expect(typeof mandate.assertTechnicalContractMandateApplicable).toBe("function");
+  });
+
+  it("changes the contract fingerprint when the contract itself changes", () => {
+    const prepared = technicalContractFingerprint(body("Mission V2"));
+    const same = technicalContractFingerprint(body("Mission V2"));
+    const changed = technicalContractFingerprint(body("Mission modifiée"));
+    expect(same).toBe(prepared);
+    expect(changed).not.toBe(prepared);
+  });
+
+  it("does not treat a cognitive revision as a second confirmation", () => {
+    expect(
+      mandate.mandateCitesCurrentQualification({
+        readiness: { cognitiveFiliation: { qualificationRevision: 3 } },
+        effectConditions: JSON.stringify({ fingerprint: "unchanged" }),
+      }).ok,
+    ).toBe(true);
+  });
+});
```
