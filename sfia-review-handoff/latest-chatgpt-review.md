# Finition de la fiabilisation avant N08

Date : 2026-12-14 10:25 CET
Cycle : 8 — Delivery. Profil Standard. Typologie RUN. SFIA v2.6. SEF v0.2.
Branche fix/next-product-reliability. Version 0.0.0-dev. NO RELEASE.
Aucune PR, aucun merge, aucune promotion RECETTE.

## Git Truth

Entrée locale après fetch : 4e6afccbc, ancêtre du distant.
HEAD documentaire repris par fast-forward : ae6d3283712b6491c70f2622c1756b8de9c5ba65.
Commits documentaires de ChatGPT : 023b41d03 et ae6d32837. Deux fichiers, +43 / −6. Arbre web inchangé à cette étape : c07382d343adebc66e71a984086f8e388144e7fe.
Main : 42c5cbb3a637e584b91f9a89e55130768c02fdc9, ancêtre.
Candidat de finition : f14ef8ad27d0f66ba702e97932302bc962921b91.
Arbre web : 4ab502da047d2de160f64f8673f2baa2f43a244e.
Distant vérifié au même SHA. Push fast-forward ae6d32837..f14ef8ad2.
Handoff d'entrée : 8b623b85f724b0aedb82f2c3c40477d0dfae7323, blob 10e8fd554fb2157754d971c763313918eb1c7bbe.

## Arbitrages consommés

Section 11 du dossier de fiabilisation, version 0.2. A1 finition des statuts, de la version et du rattachement. A2 suppression de la ligne de finalité. A3 non rouvert. B1 et B2 en stand-by. Roadmap non modifiée.

## A1

Le badge et la ligne de portée viennent de decisionPresentation. Un mandat COMPLETED affiche MANDAT CONSOMMÉ des deux côtés. Un refus reste REFUS ENREGISTRÉ, même si la tentative est close. Une décision ordinaire reste EN VIGUEUR.

La version n'est plus le résumé de repli. Elle est une ligne distincte, y compris lorsqu'un résumé existe.

L'identifiant de contrat est créé une fois par version et n'est pas réécrit. Une version de plan absente lit cette ligne. Une version de plan qui contredit la ligne ne crée pas de lien et n'ouvre pas le bouton. Un contrat d'un autre projet ou d'un autre Pilote n'est pas sélectionné par la requête.

## A2

La ligne trajectory-cycle-objective a été retirée de la carte du cycle actif. Aucun placeholder ne la remplace. Le bilan d'un cycle clôturé conserve son objectif. Les acquis affichés sont ceux du Journal, libellés comme tels. Les points ouverts et le lien Journal restent. Aucune donnée de cycle n'est modifiée.

## A3

Non rouvert. Les tests qui masquent rctr_ et efx_ et qui conservent Version N restent passants.

## B1 et B2

Stand-by. KEEP technique pour B1, comportement cognitif non prouvé. KEEP architecture pour B2, comportement cognitif non prouvé. Aucune modification du conducteur, de Nora, des politiques ou de D4.

## Validations

Tests unitaires de projection : 19 passés, dont mandat consommé, refus, décision ordinaire, versions divergentes et version de plan absente.
Typecheck du delta : aucune erreur.
Lint des fichiers modifiés : exit 0.
Build : exit 0. BUILD_ID Xc8THL_DddXgxf6Gs5BO3.
DEV : http://127.0.0.1:3100, PID 24705, next start, lane DEV, /login 200, /api/projects 404.
RECETTE : PID 48544, port 3200, non redémarrée.
Pas de session authentifiée. REVIEW INCONCLUSIVE — RUNTIME SCREENSHOT REQUIRED.

## Réserves

B1 et B2 restent ouvertes pour TRA-01 puis N08. Les captures authentifiées des trois écrans restent à Morris. N07 reste reçu et mergé. TRA-01 NOT STARTED. N08 NOT RUN. NO RELEASE. NOT ADOPTED.

## Verdict

READY WITH RESERVES.

## Diff de la finition

```
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-produit-pre-n08.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-produit-pre-n08.md
index 1fb39b0de..5e87f600e 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-produit-pre-n08.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-produit-pre-n08.md
@@ -131,4 +131,16 @@ Cycle de finition ciblé du même macro-lot : A1 (statuts, version et rattacheme

 Publication source DEV et Review Handoff FULL obligatoires selon mandat SFIA v2.6. Réception du candidat, promotion RECETTE, PR et merge restent des gates distincts. Aucune clôture ML5/R5 ni adoption.

+## 12. Finition du 14/12/2026
+
+A1. Le badge et la ligne de portée viennent de la même lecture. Un mandat terminé n'est plus « en vigueur ». Un refus reste un refus, même si la tentative est close. La version du contrat est une métadonnée distincte du résumé. L'identifiant de contrat désigne une version immuable : une version de plan absente lit cette ligne, une version divergente ne crée pas de lien.
+
+A2. La ligne de finalité a été retirée de la carte du cycle actif. Les acquis affichés sont ceux du Journal, non un rattachement inventé au cycle. Les points ouverts et le lien Journal restent. L'objectif historique d'un cycle clôturé n'est pas retiré.
+
+A3. Non rouvert. Les tests de métadonnées et d'identifiants techniques restent passants.
+
+B1. KEEP technique. Comportement cognitif non prouvé. Stand-by.
+
+B2. KEEP architecture. Comportement cognitif non prouvé. Stand-by. TRA-01 devra distinguer proposition, admission et invocation.
+
 **Trajectoire Morris validée en contenu le 14/12 :** finir et recevoir la fiabilisation → cadrer/construire/qualifier TRA-01 (activité LIVE, traçabilité, logs, observabilité, FinOps, consommation/coûts/budgets, outils internes/externes, parent/enfant, modèles et corrélation, sans second ledger) → N08 intégré sur un nouveau projet complexe utilisant sfia-workspace. N08 reprend une boucle représentative N01–N08, avec confrontation documentation/code réels, continuité et pertinence cognitive ; Procura préservé. Lecture de projects/sfia-studio-next/ et écritures métier confinées à un dossier dédié à la racine, nom et contrôles à cadrer sous mandat ultérieur. N08 n'est pas R6. La [Roadmap candidate](../../governance/roadmap.md) formalise ce repositionnement sous GO D2 Morris ; intégration sur main non effectuée. TRA-01 NOT STARTED ; N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; NOT ADOPTED.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 5c94c68a8..f6886409b 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 14/12/2026 — Finition de la fiabilisation avant N08
+
+Le badge d'une décision d'exécution suit l'état du mandat, et la version du contrat reste visible à côté du résumé. La carte du cycle actif n'affiche plus de ligne de finalité. Les acquis montrés sont ceux du Journal. B1 et B2 restent en attente, non résolus. Version `0.0.0-dev`. NO RELEASE. Schéma `032_human_expression_anchor`. Aucune migration. RECETTE non modifiée. TRA-01 NOT STARTED. N08 NOT RUN.
+
 ## ÉTAT COURANT — 14/12/2026 — Fiabilisation du produit avant N08

 Les trois projections métier sont corrigées sur la branche `fix/next-product-reliability`. Une autorisation d'exécution affiche le contrat réellement décidé, et un mandat déjà réalisé n'est plus dit en vigueur. Les acquis courants du Journal apparaissent dans le cycle actif. Les consultations récentes ne montrent plus d'identifiant technique. La capitalisation D4 et l'allocation Terra ne sont pas des pannes de persistance : des acquis ont encore été écrits le 13 décembre, et Terra a été demandé jusqu'au 9 décembre. Version `0.0.0-dev`. NO RELEASE. Schéma `032_human_expression_anchor`. Aucune migration. RECETTE non modifiée. N08 NOT RUN. TRA-01 NOT STARTED.
diff --git a/projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx b/projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx
index 991e3d2d7..038d5188b 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx
@@ -11,6 +11,7 @@ import {
   parseDecisionEditorial,
   decisionKindDisplayLabel,
   decisionListMetaLabel,
+  decisionPresentation,
   decisionScopeDisplayLabel,
   editorialDisplayBullet,
   prioritizeAcquisForJournalDisplay,
@@ -302,14 +303,27 @@ function decisionTitle(d: JournalDecision): string {

 function decisionBlurb(d: JournalDecision): string {
   const editorial = parseDecisionEditorial(d.explanation?.explanationMarkdown);
-  const summary = composeDecisionDisplaySummary({
+  return composeDecisionDisplaySummary({
     statement: d.statement,
     explanationMarkdown: d.explanation?.explanationMarkdown,
     editorialSummary: editorial?.summary,
   });
-  if (summary) return summary;
-  if (d.contractVersion != null) return `Contrat V${d.contractVersion}`;
-  return "";
+}
+
+function decisionVersionLabel(d: JournalDecision): string | null {
+  if (d.contractVersion == null) return null;
+  return `Contrat V${d.contractVersion}`;
+}
+
+function presentedDecision(d: JournalDecision) {
+  return decisionPresentation({
+    kind: d.kind,
+    state: d.state,
+    scope: d.scope,
+    applicable: d.applicable,
+    superseded: Boolean(d.supersededByDecisionId),
+    attemptStatus: d.attemptStatus,
+  });
 }

 function decisionAuthorityLine(d: JournalDecision): string {
@@ -318,36 +332,12 @@ function decisionAuthorityLine(d: JournalDecision): string {
 }

 function decisionScopeValidityLine(d: JournalDecision): string {
-  const scope = decisionScopeDisplayLabel(d.scope);
-  if (d.applicable === false) return `${scope} · non applicable / historique`;
-  if (d.supersededByDecisionId) return `${scope} · remplacée`;
-  const attempt = (d.attemptStatus ?? "").toUpperCase();
-  const execution = d.kind === "CURSOR_EXECUTION_MANDATE" || d.kind === "CURSOR_EXECUTION_REFUSAL";
-  if (execution && attempt === "COMPLETED") return `${scope} · mandat consommé`;
-  if (execution && (attempt === "FAILED" || attempt === "CANCELLED")) return `${scope} · mandat clos`;
-  return `${scope} · en vigueur`;
+  return presentedDecision(d).scopeDetail;
 }

 function decisionStatusLabel(d: JournalDecision): { label: string; tone: "ok" | "warn" | "muted" } {
-  // D6 status must not collapse "non applicable" into "REMPLACÉE".
-  if (d.supersededByDecisionId) {
-    return { label: "REMPLACÉE", tone: "muted" };
-  }
-  const st = d.state.toUpperCase();
-  if (st.includes("SUSPEND")) return { label: "SUSPENDUE", tone: "warn" };
-  if (d.applicable === false) {
-    return { label: "SUSPENDUE", tone: "warn" };
-  }
-  if (
-    st.includes("ACTIVE") ||
-    st.includes("EFFECTIVE") ||
-    st.includes("APPLICABLE") ||
-    st === "DECIDED" ||
-    d.applicable === true
-  ) {
-    return { label: "EN VIGUEUR", tone: "ok" };
-  }
-  return { label: st || "D6", tone: "muted" };
+  const presented = presentedDecision(d);
+  return { label: presented.badge, tone: presented.tone };
 }

 export function ProjectJournal(props: {
@@ -1154,6 +1144,11 @@ export function ProjectJournal(props: {
                   <p className="journal-viewer-lede" data-testid="journal-decision-viewer-summary">
                     {decisionBlurb(selectedDecision)}
                   </p>
+                  {decisionVersionLabel(selectedDecision) ? (
+                    <p className="journal-viewer-lede" data-testid="journal-decision-version">
+                      {decisionVersionLabel(selectedDecision)}
+                    </p>
+                  ) : null}
                   {selectedDecision.contractId && props.onOpenContract ? (
                     <button
                       type="button"
@@ -1726,6 +1721,11 @@ function DecisionList(props: {
               <span className="journal-decision-main">
                 <span className="journal-decision-title">{decisionTitle(d)}</span>
                 <span className="journal-row-desc">{decisionBlurb(d)}</span>
+                {decisionVersionLabel(d) ? (
+                  <span className="journal-decision-meta" data-testid={`journal-decision-version-${d.id}`}>
+                    {decisionVersionLabel(d)}
+                  </span>
+                ) : null}
                 <span className="journal-decision-meta">
                   {decisionListMetaLabel({
                     kind: d.kind,
diff --git a/projects/sfia-studio-next/web/src/components/figma/TrajectoryBoard.tsx b/projects/sfia-studio-next/web/src/components/figma/TrajectoryBoard.tsx
index f07372e54..5d0de1a34 100644
--- a/projects/sfia-studio-next/web/src/components/figma/TrajectoryBoard.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/TrajectoryBoard.tsx
@@ -6,7 +6,6 @@ import type { ForecastStep } from "@/domains/pilotage/forecast-builder";
 import type { InitialQualificationProjection } from "@/domains/pilotage/initial-qualification-types";
 import type { PilotageProjection } from "@/domains/pilotage/types";
 import {
-  CYCLE_OBJECTIVE_PENDING_LABEL,
   cycleAcquisIsShown,
   displayableCycleObjective,
 } from "@/domains/pilotage/cycle-objective-display";
@@ -728,13 +727,6 @@ function ParcoursPrincipal(props: {
           <h3 className="mt-1 text-[1.45rem] font-semibold text-[#f3f5ff]">
             {labelCycle(props.cycle.cycleType)}
           </h3>
-          <p
-            className="mt-2 text-sm text-[#a3b0c7]"
-            data-testid="trajectory-cycle-objective"
-          >
-            {displayableCycleObjective(props.cycle.objective) ??
-              CYCLE_OBJECTIVE_PENDING_LABEL}
-          </p>

           {/* Page 10 — Acquis / À clarifier ~50/50 (640/646 + gap 24); minmax(0) avoids content min-size collapse. */}
           <div
@@ -746,10 +738,10 @@ function ParcoursPrincipal(props: {
               style={{ minHeight: 157 }}
               data-testid="trajectory-acquis"
             >
-              <p className="text-[14px] font-semibold text-[#f3f5ff]">Acquis identifiés</p>
+              <p className="text-[14px] font-semibold text-[#f3f5ff]">Acquis du Journal</p>
               {acquisItems.length === 0 ? (
                 <p className="mt-3 text-[13px] text-[#a3b0c7]" data-testid="trajectory-acquis-empty">
-                  Aucun acquis capitalisé pour ce cycle pour le moment.
+                  Aucun acquis courant dans le Journal.
                 </p>
               ) : (
                 <ul className="mt-3 space-y-[6px]">
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts b/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
index f53970d8e..8ccbb8e57 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
@@ -320,6 +320,77 @@ export function decisionExplanationBody(markdown: string | null | undefined): st
   return raw.replace(/^[^\n]*\n?/, "").trim();
 }

+export function linkExecutionContract(input: {
+  contract: { id: string; title: string; version: number } | null;
+  planVersion: number | null;
+}): { contractId: string | null; contractTitle: string | null; contractVersion: number | null } {
+  if (!input.contract) {
+    return { contractId: null, contractTitle: null, contractVersion: input.planVersion };
+  }
+  // Each contract version is its own id. A missing plan version still names that row.
+  // A plan version that disagrees with the row is not a link.
+  if (input.planVersion != null && input.contract.version !== input.planVersion) {
+    return { contractId: null, contractTitle: null, contractVersion: input.planVersion };
+  }
+  return {
+    contractId: input.contract.id,
+    contractTitle: input.contract.title,
+    contractVersion: input.contract.version,
+  };
+}
+
+export type DecisionPresentation = {
+  badge: string;
+  tone: "ok" | "warn" | "muted";
+  scopeDetail: string;
+};
+
+/** One reading for the badge and the scope line. Ordinary decisions stay unchanged. */
+export function decisionPresentation(input: {
+  kind: string;
+  state: string;
+  scope: string;
+  applicable?: boolean;
+  superseded: boolean;
+  attemptStatus?: string | null;
+}): DecisionPresentation {
+  const scope = decisionScopeDisplayLabel(input.scope);
+  if (input.superseded) {
+    return { badge: "REMPLACÉE", tone: "muted", scopeDetail: `${scope} · remplacée` };
+  }
+  const state = input.state.toUpperCase();
+  if (state.includes("SUSPEND") || input.applicable === false) {
+    return { badge: "SUSPENDUE", tone: "warn", scopeDetail: `${scope} · non applicable / historique` };
+  }
+  const kind = input.kind.trim().toUpperCase();
+  const attempt = (input.attemptStatus ?? "").toUpperCase();
+  if (kind === "CURSOR_EXECUTION_REFUSAL") {
+    return { badge: "REFUS ENREGISTRÉ", tone: "warn", scopeDetail: `${scope} · refus enregistré` };
+  }
+  if (kind === "CURSOR_EXECUTION_MANDATE") {
+    if (attempt === "COMPLETED") {
+      return { badge: "MANDAT CONSOMMÉ", tone: "muted", scopeDetail: `${scope} · mandat consommé` };
+    }
+    if (attempt === "FAILED" || attempt === "CANCELLED") {
+      return { badge: "MANDAT CLOS", tone: "muted", scopeDetail: `${scope} · mandat clos` };
+    }
+    if (!attempt) {
+      return { badge: "AUTORISATION ENREGISTRÉE", tone: "ok", scopeDetail: `${scope} · état du mandat non établi` };
+    }
+    return { badge: "AUTORISATION ACCORDÉE", tone: "ok", scopeDetail: `${scope} · autorisation accordée` };
+  }
+  if (
+    state.includes("ACTIVE") ||
+    state.includes("EFFECTIVE") ||
+    state.includes("APPLICABLE") ||
+    state === "DECIDED" ||
+    input.applicable === true
+  ) {
+    return { badge: "EN VIGUEUR", tone: "ok", scopeDetail: `${scope} · en vigueur` };
+  }
+  return { badge: state || "D6", tone: "muted", scopeDetail: `${scope} · ${state || "D6"}` };
+}
+
 export function decisionScopeDisplayLabel(scope: string): string {
   const s = scope.trim().toUpperCase();
   if (s === "PROJECT") return "Projet";
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts b/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
index 6ac2568a9..015cf6102 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
@@ -29,6 +29,7 @@ import {
   qualifyProvenanceSource,
   type ExtendedProvenance,
 } from "@/domains/knowledge/journal-cognition";
+import { linkExecutionContract } from "@/domains/knowledge/journal-editorial";
 import { buildSupersededDecisionIds } from "@/domains/preparation/project-activity-projection";
 import { StudioError } from "@/lib/http-errors";
 import { newId } from "@/lib/ids";
@@ -1196,13 +1197,15 @@ async function executionDecisionContext(
     ));
   const byContract = new Map(contracts.map((row) => [row.id, row]));
   for (const [attemptId, plan] of plans) {
-    const contract = plan.contractId ? byContract.get(plan.contractId) : null;
-    const sameVersion = Boolean(contract) && (plan.contractVersion == null || contract!.version === plan.contractVersion);
+    const linked = linkExecutionContract({
+      contract: plan.contractId ? byContract.get(plan.contractId) ?? null : null,
+      planVersion: plan.contractVersion,
+    });
     empty.set(attemptId, {
       attemptStatus: plan.status,
-      contractId: sameVersion ? contract!.id : null,
-      contractTitle: sameVersion ? contract!.title : null,
-      contractVersion: sameVersion ? contract!.version : plan.contractVersion,
+      contractId: linked.contractId,
+      contractTitle: linked.contractTitle,
+      contractVersion: linked.contractVersion,
     });
   }
   return empty;
diff --git a/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts b/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts
index c8427ea91..0063dc14f 100644
--- a/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts
@@ -14,7 +14,9 @@ import {
   editorialSituationNote,
   decisionExplanationBody,
   decisionKindDisplayLabel,
+  decisionPresentation,
   executionDecisionDisplayTitle,
+  linkExecutionContract,
   decisionListMetaLabel,
   decisionScopeDisplayLabel,
   parseDecisionEditorial,
@@ -225,6 +227,40 @@ describe("Journal decision editorial (D6 display-only)", () => {
       contractTitle: "Traitement des refus d'approbation",
     })).toBe("Refus de réalisation — Traitement des refus d'approbation");
     expect(decisionKindDisplayLabel("CURSOR_EXECUTION_MANDATE")).toBe("Autorisation de réalisation");
+    const consumed = decisionPresentation({
+      kind: "CURSOR_EXECUTION_MANDATE",
+      state: "APPLICABLE",
+      scope: "PROJECT",
+      applicable: true,
+      superseded: false,
+      attemptStatus: "COMPLETED",
+    });
+    expect(consumed.badge).toBe("MANDAT CONSOMMÉ");
+    expect(consumed.scopeDetail).toBe("Projet · mandat consommé");
+    const refusal = decisionPresentation({
+      kind: "CURSOR_EXECUTION_REFUSAL",
+      state: "APPLICABLE",
+      scope: "PROJECT",
+      applicable: true,
+      superseded: false,
+      attemptStatus: "COMPLETED",
+    });
+    expect(refusal.badge).toBe("REFUS ENREGISTRÉ");
+    expect(refusal.scopeDetail).not.toContain("consommé");
+    const ordinary = decisionPresentation({
+      kind: "RECORD_DECISION",
+      state: "APPLICABLE",
+      scope: "PROJECT",
+      applicable: true,
+      superseded: false,
+    });
+    expect(ordinary.badge).toBe("EN VIGUEUR");
+    const v1 = { id: "tctr_v1", title: "Refus d'approbation", version: 1 };
+    const v2 = { id: "tctr_v2", title: "Refus d'approbation", version: 2 };
+    expect(linkExecutionContract({ contract: v1, planVersion: 1 }).contractId).toBe("tctr_v1");
+    expect(linkExecutionContract({ contract: v2, planVersion: 1 }).contractId).toBeNull();
+    expect(linkExecutionContract({ contract: v2, planVersion: null }).contractVersion).toBe(2);
+    expect(linkExecutionContract({ contract: null, planVersion: 2 }).contractTitle).toBeNull();
   });

   it("keeps the official choice intact and the summary separate", () => {
```
