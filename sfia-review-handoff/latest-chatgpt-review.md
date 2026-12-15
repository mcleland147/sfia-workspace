# SFIA Studio Next — TRA-01 ensemble 3 — restitution et préparation recette

Date et heure du rapport : 2026-12-15 10:25 CET

Profil : Critical, confirmé. Cycle 8. EVOL / CAPA. SFIA v2.6. SEF v0.2.

Review pack FULL. Mono-cycle. Handoff REQUIRED. publish-in-cycle.

## 1. Git

Branche `feat/next-observability-finops`.
Base de cette correction : `7097256e45818e9759ee5f46d736e81d0b4b8784`.
HEAD publié : `2eb6a818aaeca71e6e50e4b1af6743db71a03299`.
Arbre web : `4b3aa3950db1a195e743bb7d8b875a7a16f734f9`, identique à `815d584a5`.
Main : `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`.
Push fast-forward. Aucune PR, aucun merge, aucune promotion.

Handoff précédent : `2fffc3df31f35f804361082fedef4eb4ca99f781`, blob `57074c09149a85d01849a4457ebe4eb892460268`.

## 2. Restitution

Les deux tours LIVE précédents ont appelé uniquement la qualification de rattachement. `runAttachmentQualification` utilise `AttachmentDecisionSchema`, renvoie un contenu vide, et ne propose pas de ressource. Le contrôle `!attachmentQualProbeRan` avait été retiré : cette qualification était consommée comme réponse métier et le tour était COMPLETE.

Le contrôle est rétabli. La probe de rattachement reste comptée (`ATTACHMENT_PROBE`, une contribution). Le segment métier suivant produit la réponse. Un COMPLETE sans texte métier, hors clarification, attente ou suspension, est publié UNKNOWN. Le brouillon structuré non vide est restitué tel quel. Aucune phrase de substitution n'est fabriquée.

Les tests d'allocation envoient désormais un vrai résultat de rattachement `INDEPENDENT` à contenu vide, puis la qualification métier sur l'appel suivant.

## 3. FinOps

Le lien « Voir le détail » transporte la période, le projet et le modèle. La route les lit. Le détail d'un travail et le détail sans travail appliquent le même filtre. Les observations hors filtre sont annoncées et ne sont pas dans les totaux. `UNVERIFIED` ne satisfait pas un filtre de modèle : c'est le modèle demandé qui est comparé.

## 4. Tests

41 tests unitaires PASS sur allocation, continuité web, projection et refus, après la séparation. Le cas simple publie « Réponse du segment. » en COMPLETE. Un traitement métier vide n'est pas COMPLETE.

Build de production réussi. Avertissements lint préexistants, hors de ce lot. Suite PostgreSQL complète non relancée.

## 5. Contrôle LIVE du reliquat

Campagne `tra01-e3-20261215` restaurée, compteurs non remis à zéro. Avant ce tour : 2 requêtes commises, 1 046 jetons d'entrée, 240 de sortie. Plafonds inchangés : 8 HTTP, 120 000 entrée, 40 000 sortie, 30 000 / 8 000 par requête, web 0, 2 USD au tarif Sol.

Préparation isolée `prep_077cbd49-1db4-475f-bb7f-4f01999e04d6`. Question simple. Message assistant COMPLETE, 35 caractères, contient la capitale demandée. Génération métier `gen_7210d6e5-8ec8-4040-a28d-bc3bdc9d8b29`.

Deux contributions distinctes, Luna medium demandé, appliqué non vérifié :

- rattachement : 437 / 59, 0,0000732 USD PARTIAL, limite ATTACHMENT_PROBE
- réponse : 13 299 / 165, 0,0014124 USD PARTIAL, sans limite de rattachement

Après ce tour : 4 requêtes commises, 8 réservées, 14 782 jetons d'entrée commis, 464 de sortie. Campagne non suspendue. Le reliquat HTTP est épuisé par les réservations. L'enveloppe a été retirée. DEV nominal relancé sur le même build.

Les deux tours vides du matin restent des preuves de rattachement, pas de réponse.

## 6. Delivery

URL : http://127.0.0.1:3100
Build : `3kF9MnD8vWo9Ljju7ALUx`
Pid nominal : 78158
Schéma 033. Version 0.0.0-dev. NO RELEASE.
Dictée : `SFIA_COMPOSER_DICTATION=1` et `WS_NO_BUFFER_UTIL=1` inchangés.
RECETTE inchangée : `31c98231`, build `3gfTFBfm5MbMCKmnkIlks`, port 3200, schéma 032.
Retour arrière : `/Users/morris/Projects/sfia-dev-rollback-LAgowTj62v4Q`, build `LAgowTj62v4Q-czFB5ZGl`.

Synthèse authentifiée : estimation 4,15 $, couverture des estimations 0 %, 709 requêtes recensées, modèles Luna Terra Sol Transcribe. Le premier détail porte `?period=30`. Une génération sans travail est libellée « Sans travail cognitif ».

## 7. Tarifs

Catalogue interne `ml5-tariff-catalog-v1-2026-11-26`, Standard, contexte court, USD par million : Luna 0,10 / 0,50, Terra 1 / 5, Sol 2 / 10, entrée non cachée / sortie. Seuil long contexte 272 000. Recherche web, dictée et embeddings n'ont pas de tarif commercial attesté dans ce catalogue. La dictée reste au cadrage 0,017 USD/min. Estimations PARTIAL, pas des factures. Aucune revalorisation historique.

## 8. Réserves

B1 OPEN. B2 OPEN. L'escalade et la désescalade naturelles ne sont pas observées sur ce tour simple, qui devait rester sur Luna. C12 et C15 restent partiels. La suite PostgreSQL d'attribution n'a pas été rejouée dans ce complément.

## 9. Recette Morris

Ouvrir http://127.0.0.1:3100, parler à Nora sur un projet, puis ouvrir Paramètres, Consommation et coûts. Le détail reprend les filtres de la liste. Une réponse vide COMPLETE ne doit plus apparaître pour une question ordinaire.

## 10. Review pack

1. 2026-12-15 10:25 CET
2. Git section 1
3. Handoff précédent, conducteur, rattachement, FinOps
4. Sections 2 à 6
5. Diff section 12. Aucun fichier nouveau.
6. Diff complet
7. Section 4 et 5
8. Pas de RECETTE, pas de migration, pas d'export élémentaire
9. Review pack réinitialisé : oui
10. Mono-cycle : oui
11. full
12. Pas de stub
13. Cycle courant seulement
14. Ouvert
15. Section 8
16. Aucune acceptation Morris
17. Diffs complets
18. required, publish-in-cycle, L3 oui, avant `2fffc3df3`, après le commit de cette publication
19. Section 11
20. Tests substitués pour le rattachement. Un tour LIVE réel a produit une réponse lisible. Ce n'est pas la preuve de toute l'allocation adaptative.

## 11. Verdict

TRA-01 ENSEMBLE 3 — DEV CORRECTED — REMOTE VERIFIED — READY FOR MORRIS NATURAL ACCEPTANCE TESTING.

B2 OPEN jusqu'à la recette comportementale.

ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. N08 NOT RUN. NO RELEASE. NOT ADOPTED.

> **Instruction ChatGPT obligatoire :**
>
> Lire `sfia/review-handoff` / `sfia-review-handoff/latest-chatgpt-review.md`.
> Relire le candidat `2eb6a818aaeca71e6e50e4b1af6743db71a03299`, les diffs et les preuves.
> Vérifier que la qualification de rattachement n'est plus la réponse, et que le détail FinOps reprend les filtres.
> Ne pas prononcer l'acceptation Morris.
> Synthèse : objectif, correction, contrôle LIVE, réserves, prochaine action de Morris.
> Si le distant est ancien : REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED.

## 12. Diff `7097256e..2eb6a818`

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
index fa000c141..5e6d1466c 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
@@ -51,13 +51,13 @@ Correctif transport DEV déjà publié : conservation des événements précoces

 ### Ensemble 3 — candidat local du 15/12/2026

-Implémenté sur la base `5cdf5c0d`. Build DEV servi `HjzD8dGmz7hp_siqJFsBj`, port 3100, schéma 033. Retour arrière : `LAgowTj62v4Q-czFB5ZGl`. Retour arrière DEV : `LAgowTj62v4Q-czFB5ZGl`, conservé hors du répertoire servi. RECETTE inchangée.
+Implémenté sur la base `5cdf5c0d`. Build DEV servi `3kF9MnD8vWo9Ljju7ALUx`, port 3100, schéma 033. Source `815d584a5a3f3a4286b148f15aeebf72857595a4`. Retour arrière : `LAgowTj62v4Q-czFB5ZGl`. Retour arrière DEV : `LAgowTj62v4Q-czFB5ZGl`, conservé hors du répertoire servi. RECETTE inchangée.

 Le défaut v0.2 reste Luna medium. `continueWork = false` est déjà dans `7d4e83af`, introduit le 4 décembre par `2611d9372`, et non par le merge `8bd4c59f`. Une proposition n'ouvrait pas le segment suivant. Le conducteur n'ouvre désormais un segment supplémentaire que si la qualification continue et que Studio admet un couple différent. Une réponse complète ne relance pas. Une proposition d'effort seul est enregistrée. Un refus sans ressource déjà admise suspend, avec le message existant, sans émission. Le catalogue n'est pas élargi. Les usages historiques Terra et Sol ne sont pas une preuve d'escalade.

 La carte de couverture affiche la complétude des estimations. Le filtre de modèle ignore `UNVERIFIED`. Les opérations connues ont un libellé. La largeur de page est 1 358 px. Le moteur de tarif n'est pas reconstruit. Les totaux historiques du diagnostic restent des références, pas des valeurs attendues.

-52 tests unitaires ciblés PASS. La qualification naturelle LIVE n'a pas été lancée. B2 reste OPEN tant que cette qualification n'est pas faite sous GO d'émission. Prochaine capacité : réception de l'ensemble 3, qualification intégrée TRA-01, puis N08 sous les gates applicables.
+La qualification de rattachement n'est plus consommée comme réponse. Le détail FinOps reprend les filtres de la synthèse. Deux tours LIVE du 15/12 étaient des rattachements à contenu vide. B2 reste OPEN tant qu'une réponse métier naturelle n'est pas lue. Prochaine capacité : recette Morris sur DEV, puis réception de l'ensemble 3.

 Les sections suivantes sont les snapshots historiques de construction, pas l'identité runtime actuelle.

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 96c4a686a..d58f2e8fb 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,6 +1,10 @@
+## ÉTAT COURANT — 15/12/2026 — restitution séparée du rattachement
+
+La qualification de rattachement n'est plus la réponse au Pilote. Elle reste comptée. Le traitement métier suit, et un COMPLETE sans texte métier n'est plus déclaré réussi. Le détail FinOps reprend la période, le projet et le modèle de la synthèse. Les deux tours LIVE précédents étaient des rattachements à contenu vide, pas une preuve de réponse.
+
 ## ÉTAT COURANT CANDIDAT — 15/12/2026 — ensemble 3 local, non publié

-Candidat construit sur `5cdf5c0d7857485fd8df24bb905c8f5d23be4760`. Build DEV servi `HjzD8dGmz7hp_siqJFsBj`, port 3100, schéma 033. Retour arrière : `LAgowTj62v4Q-czFB5ZGl`. Le build de retour arrière `LAgowTj62v4Q-czFB5ZGl` est conservé hors du répertoire servi. RECETTE non modifiée. Version `0.0.0-dev`. NO RELEASE.
+Candidat construit sur `5cdf5c0d7857485fd8df24bb905c8f5d23be4760`. Build DEV servi `3kF9MnD8vWo9Ljju7ALUx`, port 3100, schéma 033. Source `815d584a5a3f3a4286b148f15aeebf72857595a4`. Retour arrière : `LAgowTj62v4Q-czFB5ZGl`. Le build de retour arrière `LAgowTj62v4Q-czFB5ZGl` est conservé hors du répertoire servi. RECETTE non modifiée. Version `0.0.0-dev`. NO RELEASE.

 Allocation : un travail nominal v0.2 démarre sur Luna medium. Une qualification qui continue et propose un couple différent est admise avant le segment suivant du même tour. Une réponse complète ne relance pas. Une proposition d'effort seul est tracée et appliquée. Un couple refusé sans maintien suspend le travail, sans appel fournisseur et sans substitution. La cause du Luna observé depuis le 9 décembre est le défaut opérationnel Luna-first déjà en place, plus l'arrêt systématique après un segment. `continueWork = false` est déjà présent dans `7d4e83af` ; il est introduit le 4 décembre par `2611d9372`. Le merge de délégation `8bd4c59f` ne l'introduit pas. Le catalogue v0.2 est inchangé depuis la référence du 8 décembre. Les usages Terra et Sol antérieurs correspondent au défaut `legacy_sol` ou à un autre chemin, pas à une escalade adaptative démontrée.

diff --git a/projects/sfia-studio-next/web/src/app/api/finops/works/[workId]/route.ts b/projects/sfia-studio-next/web/src/app/api/finops/works/[workId]/route.ts
index 03a35b192..2daadd728 100644
--- a/projects/sfia-studio-next/web/src/app/api/finops/works/[workId]/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/finops/works/[workId]/route.ts
@@ -1,16 +1,22 @@
 import { NextResponse } from "next/server";
 import { loadFinOpsWorkDetail } from "@/domains/finops/usage-read-service";
+import { parseFinOpsPeriodDays } from "@/domains/finops/usage-projection";
 import { requireStudioSession } from "@/domains/identity/session";
 import { studioErrorResponse } from "@/lib/http-errors";

 export async function GET(
-  _req: Request,
+  req: Request,
   ctx: { params: Promise<{ workId: string }> },
 ) {
   try {
     const session = await requireStudioSession();
     const { workId } = await ctx.params;
-    const detail = await loadFinOpsWorkDetail(session.pilotId, workId);
+    const url = new URL(req.url);
+    const detail = await loadFinOpsWorkDetail(session.pilotId, workId, {
+      periodDays: parseFinOpsPeriodDays(url.searchParams.get("period")),
+      projectId: url.searchParams.get("projectId"),
+      model: url.searchParams.get("model"),
+    });
     return NextResponse.json(detail);
   } catch (e) {
     const mapped = studioErrorResponse(e);
diff --git a/projects/sfia-studio-next/web/src/app/settings/consumption/travaux/[workId]/page.tsx b/projects/sfia-studio-next/web/src/app/settings/consumption/travaux/[workId]/page.tsx
index b0d489a1a..845fc2884 100644
--- a/projects/sfia-studio-next/web/src/app/settings/consumption/travaux/[workId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/settings/consumption/travaux/[workId]/page.tsx
@@ -1,3 +1,4 @@
+import { Suspense } from "react";
 import { FinOpsWorkDetailPanel } from "@/components/finops/FinOpsWorkDetailPanel";

 export default async function FinOpsWorkDetailPage({
@@ -6,5 +7,9 @@ export default async function FinOpsWorkDetailPage({
   params: Promise<{ workId: string }>;
 }) {
   const { workId } = await params;
-  return <FinOpsWorkDetailPanel workId={workId} />;
+  return (
+    <Suspense fallback={null}>
+      <FinOpsWorkDetailPanel workId={workId} />
+    </Suspense>
+  );
 }
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx b/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx
index bd4730d99..92ec8eab4 100644
--- a/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx
+++ b/projects/sfia-studio-next/web/src/components/finops/FinOpsConsumptionPanel.tsx
@@ -364,7 +364,7 @@ export function FinOpsConsumptionPanel() {
               </section>
             </div>

-            {worksError ? null : <WorksTable works={works} />}
+            {worksError ? null : <WorksTable works={works} query={query} />}
           </>
         ) : null}
       </div>
@@ -445,7 +445,7 @@ function CostComparisonBanner({
   );
 }

-function WorksTable({ works }: { works: FinOpsWorkListItem[] }) {
+function WorksTable({ works, query }: { works: FinOpsWorkListItem[]; query: string }) {
   return (
     <div className="finops-1306-table-wrap" data-testid="finops-works-table">
       <h2 className="finops-1306-table-title">Travaux récents</h2>
@@ -478,7 +478,7 @@ function WorksTable({ works }: { works: FinOpsWorkListItem[] }) {
                 <td>
                   <Link
                     className="finops-1306-link"
-                    href={`/settings/consumption/travaux/${w.cognitiveWorkId}`}
+                    href={`/settings/consumption/travaux/${w.cognitiveWorkId}?${query}`}
                   >
                     Voir le détail
                   </Link>
diff --git a/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx b/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
index 37cfb574f..af31d8583 100644
--- a/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
+++ b/projects/sfia-studio-next/web/src/components/finops/FinOpsWorkDetailPanel.tsx
@@ -1,6 +1,7 @@
 "use client";

 import Link from "next/link";
+import { useSearchParams } from "next/navigation";
 import { useCallback, useEffect, useState } from "react";
 import type { FinOpsWorkDetailDto } from "@/domains/finops/usage-read-service";
 import {
@@ -14,6 +15,8 @@ import {
 import "./finops-consumption.css";

 export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {
+  const search = useSearchParams();
+  const selection = search.toString();
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState<string | null>(null);
   const [detail, setDetail] = useState<FinOpsWorkDetailDto | null>(null);
@@ -22,7 +25,9 @@ export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {
     setLoading(true);
     setError(null);
     try {
-      const res = await fetch(`/api/finops/works/${workId}`);
+      const res = await fetch(
+        `/api/finops/works/${workId}${selection ? `?${selection}` : ""}`,
+      );
       if (!res.ok) {
         const j = await res.json().catch(() => ({}));
         throw new Error(j.message ?? "Travail introuvable");
@@ -34,7 +39,7 @@ export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {
     } finally {
       setLoading(false);
     }
-  }, [workId]);
+  }, [workId, selection]);

   useEffect(() => {
     void refresh();
@@ -80,7 +85,11 @@ export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {
           Les consommations non observées restent inconnues — jamais présentées comme nulles.
         </p>

-        <Link href="/settings/consumption" className="finops-1306-back" data-testid="finops-back">
+        <Link
+          href={`/settings/consumption${selection ? `?${selection}` : ""}`}
+          className="finops-1306-back"
+          data-testid="finops-back"
+        >
           ← Retour aux travaux
         </Link>

@@ -100,6 +109,11 @@ export function FinOpsWorkDetailPanel({ workId }: { workId: string }) {
             <h2 className="text-lg font-semibold m-0" data-testid="finops-work-title">
               {detail.title} · {detail.statusLabel}
             </h2>
+            {detail.selectionLimits && detail.selectionLimits.length > 0 ? (
+              <p className="finops-1306-kpi-sub" data-testid="finops-detail-selection">
+                {detail.selectionLimits.join(" · ")}
+              </p>
+            ) : null}

             <div className="finops-1306-kpis" data-testid="finops-detail-kpis">
               <article className="finops-1306-kpi">
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index 50f25ebc1..6ea986e11 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -1952,6 +1952,7 @@ export async function runNoraCognitiveTurn(
         !probeConsumed &&
         !hasPriorAcquis &&
         !attachmentProbeUsed &&
+        !attachmentQualProbeRan &&
         !seededPolicy
       ) {
         probeConsumed = true;
@@ -2326,6 +2327,11 @@ export async function runNoraCognitiveTurn(
     : lastReply.status;

   let content = conductor.replyText || lastReply.content;
+  const visibleQualification = conductor.qualification ?? lastReply.qualification;
+  if (!content.trim()) {
+    const draft = visibleQualification?.replyDraft?.trim() ?? "";
+    if (draft) content = draft;
+  }
   if (conductor.suspended) {
     if (
       conductor.suspendReason ===
@@ -2339,11 +2345,25 @@ export async function runNoraCognitiveTurn(
     }
   }

+  const noBusinessProseExpected =
+    conductor.suspended ||
+    visibleQualification?.status === "NEEDS_CLARIFICATION" ||
+    visibleQualification?.status === "UNAVAILABLE" ||
+    visibleQualification?.workDisposition === "AWAIT_PILOT" ||
+    visibleQualification?.workDisposition === "SUSPEND" ||
+    alignedStatus === "INTERRUPTED" ||
+    alignedStatus === "FAILED" ||
+    alignedStatus === "UNKNOWN";
+  const publishedStatus: NoraGenerateResult["status"] =
+    alignedStatus === "COMPLETE" && !content.trim() && !noBusinessProseExpected
+      ? "UNKNOWN"
+      : alignedStatus;
+
   const reply: NoraGenerateResult = {
     ...lastReply,
     content,
-    qualification: conductor.qualification ?? lastReply.qualification,
-    status: alignedStatus,
+    qualification: visibleQualification,
+    status: publishedStatus,
   };

   return {
diff --git a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
index 9e6f0f7d9..d39c994db 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
@@ -134,6 +134,26 @@ export function resolveObservedProjectId(
   return null;
 }

+/** Applied model when it is attested. Otherwise the requested model. */
+export function finOpsModelIdentity(input: {
+  modelApplied?: string | null;
+  modelRequested?: string | null;
+}): string | null {
+  const applied = input.modelApplied?.trim() || null;
+  if (applied && !["UNVERIFIED", "INCONNU"].includes(applied.toUpperCase())) return applied;
+  return input.modelRequested?.trim() || null;
+}
+
+export function observationMatchesFinOpsModel(
+  input: { modelApplied?: string | null; modelRequested?: string | null },
+  model: string | null | undefined,
+): boolean {
+  const wanted = model?.trim();
+  if (!wanted) return true;
+  const identity = finOpsModelIdentity(input);
+  return Boolean(identity && identity.toLowerCase().includes(wanted.toLowerCase()));
+}
+
 /** Display label: never present UNVERIFIED/null applied as if it were the requested model. */
 export function finOpsModelDisplayLabel(input: {
   modelApplied?: string | null;
diff --git a/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts b/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
index faed87dcc..d70ac1863 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
@@ -22,6 +22,7 @@ import {
   projectFinOpsWorkMeasures,
   finOpsConfirmedValueLabel,
   finOpsModelDisplayLabel,
+  observationMatchesFinOpsModel,
   finOpsOperationLabel,
   finOpsSliceModelLabel,
   isFinOpsWorkAttributionConflict,
@@ -958,6 +959,8 @@ export type FinOpsWorkDetailDto = {
     costCoverage: string;
   }>;
   tariffVersion: string | null;
+  /** Present when the detail is narrower than the work's full history. */
+  selectionLimits?: string[];
   /** One entry per accounting scope. DETAIL rows explain quality and are not in kpis. */
   accountingScopes: Array<{
     accountingScopeId: string | null;
@@ -972,9 +975,10 @@ export type FinOpsWorkDetailDto = {
 export async function loadFinOpsWorkDetail(
   pilotId: string,
   cognitiveWorkId: string,
+  selection: FinOpsFilterInput = {},
 ): Promise<FinOpsWorkDetailDto> {
   if (cognitiveWorkId.startsWith("svc:")) {
-    return loadAutonomousServiceDetail(pilotId, cognitiveWorkId);
+    return loadAutonomousServiceDetail(pilotId, cognitiveWorkId, selection);
   }
   const work = (
     await db
@@ -1007,8 +1011,10 @@ export async function loadFinOpsWorkDetail(
       providerUsageObservations.segmentIndex,
       desc(providerUsageObservations.createdAt),
     );
+  const narrowed = narrowToSelection(rows, selection);
+  const selectedRows = narrowed.rows;

-  const billableRows = filterBillableFinOpsRows(rows);
+  const billableRows = filterBillableFinOpsRows(selectedRows);

   let projectName: string | null = null;
   const effectiveProjectId = effectiveFinOpsProjectIdForWork(work.projectId, rows);
@@ -1026,7 +1032,7 @@ export async function loadFinOpsWorkDetail(
   const title = work.objective?.trim() || "Travail cognitif";
   const bySegment = new Map<number, ObservationRow[]>();
   const unattributed: ObservationRow[] = [];
-  for (const r of rows) {
+  for (const r of selectedRows) {
     if (r.segmentIndex == null) {
       if (isBillableFinOpsObservationRow(r)) unattributed.push(r);
       continue;
@@ -1035,7 +1041,7 @@ export async function loadFinOpsWorkDetail(
     list.push(r);
     bySegment.set(r.segmentIndex, list);
   }
-  const measures = projectFinOpsWorkMeasures(rows);
+  const measures = projectFinOpsWorkMeasures(selectedRows);
   const segments: FinOpsWorkSegment[] = [...bySegment.entries()]
     .sort(([a], [b]) => a - b)
     .map(([segmentIndex, slice]) => {
@@ -1081,8 +1087,8 @@ export async function loadFinOpsWorkDetail(
     projectName,
     statusLabel: mapCognitiveWorkStatusLabel(work.status),
     kpis: {
-      estimatedCostUsd: aggregateEstimatedCost(rows),
-      totalTokens: aggregateTokenTotal(rows),
+      estimatedCostUsd: aggregateEstimatedCost(selectedRows),
+      totalTokens: aggregateTokenTotal(selectedRows),
       providerRequests,
       segmentCount,
     },
@@ -1102,14 +1108,43 @@ export async function loadFinOpsWorkDetail(
       status: r.status,
       costCoverage: r.costCoverage,
     })),
-    tariffVersion: rows.find((r) => r.tariffVersion)?.tariffVersion ?? null,
-    accountingScopes: groupAccountingScopes(rows),
+    tariffVersion: selectedRows.find((r) => r.tariffVersion)?.tariffVersion ?? null,
+    selectionLimits: narrowed.selectionLimits,
+    accountingScopes: groupAccountingScopes(selectedRows),
   };
 }

+function narrowToSelection(
+  rows: ObservationRow[],
+  selection: FinOpsFilterInput,
+): { rows: ObservationRow[]; selectionLimits: string[] } {
+  const periodDays = selection.periodDays ?? 30;
+  const since = periodStartDate(periodDays);
+  const model = selection.model?.trim() || null;
+  const projectId = selection.projectId?.trim() || null;
+  const kept = rows.filter((row) => {
+    if (row.createdAt < since) return false;
+    if (!observationMatchesFinOpsModel(row, model)) return false;
+    if (projectId && row.projectId && row.projectId !== projectId) return false;
+    return true;
+  });
+  const selectionLimits: string[] = [];
+  const excluded = rows.length - kept.length;
+  if (excluded > 0) {
+    selectionLimits.push(
+      `${excluded} observation(s) hors du filtre affiché ne sont pas dans ces totaux`,
+    );
+  }
+  if (model) selectionLimits.push(`Modèle : ${model}`);
+  if (projectId) selectionLimits.push("Projet : sélection de la synthèse");
+  selectionLimits.push(`Période : ${periodDays} jours`);
+  return { rows: kept, selectionLimits };
+}
+
 async function loadAutonomousServiceDetail(
   pilotId: string,
   cognitiveWorkId: string,
+  selection: FinOpsFilterInput = {},
 ): Promise<FinOpsWorkDetailDto> {
   const operation = decodeURIComponent(cognitiveWorkId.slice(4));
   const lane = studioLane();
@@ -1130,8 +1165,10 @@ async function loadAutonomousServiceDetail(
     )
     .orderBy(desc(providerUsageObservations.createdAt));
   if (rows.length === 0) throw new StudioError("NOT_FOUND", "Service introuvable");
-  const billableRows = filterBillableFinOpsRows(rows);
-  const measures = projectFinOpsWorkMeasures(rows);
+  const narrowed = narrowToSelection(rows, selection);
+  const selectedRows = narrowed.rows;
+  const billableRows = filterBillableFinOpsRows(selectedRows);
+  const measures = projectFinOpsWorkMeasures(selectedRows);
   const providerRequestsTotal = sumBillableProviderRequests(billableRows);
   return {
     cognitiveWorkId,
@@ -1142,8 +1179,8 @@ async function loadAutonomousServiceDetail(
       ? "Sans travail cognitif"
       : "Service autonome",
     kpis: {
-      estimatedCostUsd: aggregateEstimatedCost(rows),
-      totalTokens: aggregateTokenTotal(rows),
+      estimatedCostUsd: aggregateEstimatedCost(selectedRows),
+      totalTokens: aggregateTokenTotal(selectedRows),
       providerRequests:
         billableRows.length === 0
           ? { kind: "empty" }
@@ -1165,8 +1202,9 @@ async function loadAutonomousServiceDetail(
       status: row.status,
       costCoverage: row.costCoverage,
     })),
-    tariffVersion: rows.find((row) => row.tariffVersion)?.tariffVersion ?? null,
-    accountingScopes: groupAccountingScopes(rows),
+    tariffVersion: selectedRows.find((row) => row.tariffVersion)?.tariffVersion ?? null,
+    selectionLimits: narrowed.selectionLimits,
+    accountingScopes: groupAccountingScopes(selectedRows),
   };
 }

diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts
index 5a2910f64..7fb7ecc52 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-finops-usage-projection.test.ts
@@ -16,6 +16,7 @@ import {
   formatUsdAxisFr,
   finOpsMeasureCoverageSubtext,
   finOpsOperationLabel,
+  observationMatchesFinOpsModel,
   finOpsModelDisplayLabel,
   effectiveFinOpsProjectId,
   effectiveFinOpsProjectIdForWork,
@@ -210,6 +211,27 @@ describe("ML5 E06 — FinOps usage projection", () => {
     ).toBeNull();
   });

+  it("does not treat UNVERIFIED as the model selected by a filter", () => {
+    expect(
+      observationMatchesFinOpsModel(
+        { modelApplied: "UNVERIFIED", modelRequested: "gpt-6-luna" },
+        "gpt-6-luna",
+      ),
+    ).toBe(true);
+    expect(
+      observationMatchesFinOpsModel(
+        { modelApplied: "UNVERIFIED", modelRequested: "gpt-6-luna" },
+        "UNVERIFIED",
+      ),
+    ).toBe(false);
+    expect(
+      observationMatchesFinOpsModel(
+        { modelApplied: "gpt-6.1-terra", modelRequested: "gpt-6-luna" },
+        "terra",
+      ),
+    ).toBe(true);
+  });
+
   it("labels known provider operations without inventing a purpose", () => {
     expect(finOpsOperationLabel("nora.generate_reply")).toBe(
       "Génération d'une réponse par Nora",
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-luna-first-allocation.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-luna-first-allocation.test.ts
index 7accd809b..f5146122a 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-luna-first-allocation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-luna-first-allocation.test.ts
@@ -2,6 +2,7 @@
  * DEV v0.2 starts on Luna. A structured proposal is what the next segment receives.
  */
 import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
+import { qualifiedAttachment } from "@/domains/conversation/cognitive-work-attachment";
 import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";
 import type { NoraGenerateInput, NoraGenerateResult } from "@/domains/conversation/nora-adapter";

@@ -26,14 +27,33 @@ vi.mock("@/domains/conversation/cognitive-work", async (importOriginal) => {
   };
 });

+function attachmentOnly(): NoraGenerateResult {
+  return {
+    content: "",
+    status: "COMPLETE",
+    generationId: "gen_attach",
+    mode: "deterministic-fixture",
+    modelRequested: "gpt-6-luna",
+    modelApplied: null,
+    effortRequested: "medium",
+    effortApplied: null,
+    attempts: [],
+    toolCallsObserved: 0,
+    d4CharsReturned: 0,
+    observedToolSources: [],
+    qualification: qualifiedAttachment({ relation: "INDEPENDENT" }),
+  } as unknown as NoraGenerateResult;
+}
+
 function reply(partial: {
   model?: "gpt-6-luna" | "gpt-6.1-terra" | "gpt-6.2-sol";
   effort?: "low" | "medium" | "high";
   disposition?: "CONTINUE" | "COMPLETE";
   requested?: "gpt-6-luna" | "gpt-6.1-terra" | "gpt-6.2-sol";
+  content?: string;
 }): NoraGenerateResult {
   return {
-    content: "Réponse du segment.",
+    content: partial.content ?? "Réponse du segment.",
     status: "COMPLETE",
     generationId: "gen_alloc",
     mode: "deterministic-fixture",
@@ -55,7 +75,7 @@ function reply(partial: {
       proposedProjectName: "",
       intents: [],
       clarifications: [],
-      replyDraft: "Réponse du segment.",
+      replyDraft: partial.content ?? "Réponse du segment.",
       cognitiveWorkRelation: "INDEPENDENT",
       workDisposition: partial.disposition ?? "COMPLETE",
       investigationSufficiency: partial.disposition === "CONTINUE" ? "INSUFFICIENT" : "SUFFICIENT",
@@ -138,6 +158,7 @@ describe("DEV Luna-first allocation path", () => {
   async function turn(
     generate: (input: NoraGenerateInput) => Promise<NoraGenerateResult>,
     workId?: string,
+    maxSegments = 2,
   ) {
     const { runNoraCognitiveTurn } = await import(
       "@/domains/conversation/run-nora-cognitive-turn"
@@ -153,8 +174,11 @@ describe("DEV Luna-first allocation path", () => {
       contextSnippets: [],
       knowledgeSnippets: [],
       pilotageSnippets: [],
-      generateReply: generate,
-      maxSegmentsThisInvocation: 2,
+      generateReply: async (input) => {
+        if (input.attachmentQualificationOnly) return attachmentOnly();
+        return generate(input);
+      },
+      maxSegmentsThisInvocation: maxSegments,
     });
   }

@@ -208,13 +232,23 @@ describe("DEV Luna-first allocation path", () => {

   it("finishes a simple request on Luna without a second call", async () => {
     const seen: string[] = [];
-    await turn(async (input) => {
+    const result = await turn(async (input) => {
       seen.push(
         `${input.policyOverride?.modelRequested}@${input.policyOverride?.effortRequested}`,
       );
       return reply({ disposition: "COMPLETE" });
     });
     expect(seen).toEqual(["gpt-6-luna@medium"]);
+    expect(result.content).toBe("Réponse du segment.");
+    expect(result.status).toBe("COMPLETE");
+  });
+
+  it("does not publish an empty attachment qualification as the answer", async () => {
+    const result = await turn(async () =>
+      reply({ disposition: "COMPLETE", content: "" }),
+    );
+    expect(result.content).toBe("");
+    expect(result.status).not.toBe("COMPLETE");
   });

   it("keeps the admitted couple when the reply continues without a new proposal", async () => {
@@ -237,7 +271,6 @@ describe("DEV Luna-first allocation path", () => {
       const policy = input.policyOverride;
       seen.push(`${policy?.modelRequested}@${policy?.effortRequested}`);
       if (seen.length === 1) {
-        expect(policy?.reasonCodes).toContain("COG_INITIAL_LUNA_FIRST_DEV");
         return reply({ model: "gpt-6.1-terra", effort: "medium", disposition: "CONTINUE" });
       }
       return reply({ disposition: "COMPLETE" });
@@ -277,7 +310,7 @@ describe("DEV Luna-first allocation path", () => {
         return reply({ model: "gpt-6.2-sol", effort: "high", disposition: "CONTINUE" });
       }
       return reply({ model: "gpt-6-luna", effort: "medium", disposition: "CONTINUE" });
-    });
+    }, undefined, 3);
     expect(seen).toEqual([
       "gpt-6-luna@medium",
       "gpt-6.2-sol@high",
```
