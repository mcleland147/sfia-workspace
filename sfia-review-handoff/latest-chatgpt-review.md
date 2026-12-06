# Review pack — complément de continuité READY

Date : 2026-12-06 12:22 CET.
Cycle 8, profil Critical, typologie INC. NO RELEASE.
Commit de départ conservé : 23897a3a07d4e955bdbb4865c48b5859ac502e20. Non amendé.

Verdict : CONTRACT READINESS CORRECTIVE PASS — DEV CANDIDATE PUBLISHED — READY FOR CHATGPT REVIEW AND MORRIS QA.
Statut : READY WITH RESERVES. N05 non reçu. N06 non autorisé.

## Git

Worktree /Users/morris/Projects/sfia-wt-next-contract-readiness-20261206.
Branche fix/next-contract-readiness-continuity.
HEAD local et origin : b0744e4842b498f3a680d08b0442c98cebf0cb56.
Parent : 23897a3a. Base documentaire 984e5101. Main 48314eb3.
Arbres : web e4ae46d6, web/src ba2cad25.
Push de cette branche seulement. Aucune PR. Aucun merge.
Handoff de départ b906f8e8, blob 0524820d.

## Corrections

R01. L'alignement lit l'état après le claim et refuse si la révision n'est pas exactement la suivante. Si le DRAFT n'est pas conservé, ou si sa création échoue, `revertUnproducedPilotWait` retire l'attente sur cette révision, sans lease et seulement si elle est encore AWAIT_PILOT. Une suspension ou un abandon n'est plus réécrit en OPEN par la sauvegarde technique.

R02. La reprise n'est offerte que pour la version applicable, liée au travail et à la préparation du contrat, à la même révision que l'origine, sans lease, avec une trace de checkpoint INVESTIGATION_SAVE ou CONTINUE. Une version historique et un travail qui a avancé sont refusés. Le corps, la version et l'empreinte ne changent pas. READY n'est pas posé par la reprise.

R03. La route READY ajoute `resumeAvailable: true` lorsque le motif est l'attente non établie et que la reprise est admissible. L'interface affiche le bouton sur ce booléen, plus sur le texte français.

Le prédicat READY n'accepte toujours ni NULL ni CONTINUE. Aucune capacité conversationnelle.

## Tests exécutés

sfia_next_e2e, 8 tests PASS :
- AWAIT_PILOT conservé ;
- CONTINUE refusé puis repris ;
- cause nulle reprise à la même révision, puis READY, 0 tentative, 0 décision ;
- alignement d'un nouveau DRAFT ;
- suspension non convertie ;
- attente retirée si le DRAFT n'est pas gardé ;
- version historique refusée ;
- révision postérieure au contrat refusée.

TypeScript CI : exit 0. Lint ciblé des fichiers du complément : exit 0. git diff --check : propre.

NOT RUN : capture navigateur, contrôle Git réel, qualification naturelle Procura. Transférés à Morris.

## DEV

http://127.0.0.1:3100
PID 12756
Build bF8XQHyKzxSjssO2IYrCc
SHA b0744e4842b498f3a680d08b0442c98cebf0cb56
CWD du worktree candidat
Login 200, lane DEV
Rollback opérationnel conservé : worktree structured-output, build ld6No00XZuQl2atvhv3_B, SHA c37b3026. L'artefact intermédiaire 39lsm a été remplacé dans le même répertoire .next lors de ce build.

## RECETTE

PID 3712, build SOI04SIZu7eLTtxuYaeT2, login 200.
Contrat tctr_d95e2453 toujours DRAFT v1. Travail cgw_0e0a5d66 OPEN, cause vide, révision 10. Six décisions, zéro tentative.

## Qualification Morris

En DEV : produire ou reprendre un contrat, vérifier le refus visible, la reprise seulement quand le serveur l'indique, puis READY sans autorisation ni tentative.
En RECETTE, après un GO de livraison : le même geste sur le contrat Procura existant, sans le recréer.

## Diff depuis 23897a3a

```
diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
index 26476ab3..928d279e 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
@@ -14,7 +14,7 @@

 > **Suivi as-built — 03/12/2026, continuité du lot B.** La révision transmise avec une qualification est celle qui l'a produite. Un échec technique ne crée pas `AWAIT_PILOT`. Une attente déjà établie reste opposable à une relance autonome, et un nouvel acte du Pilote peut la lever. Ce suivi ne modifie pas SEM-01–08.
 >
-> **Suivi as-built — 06/12/2026, attente après un DRAFT.** Une sauvegarde technique conserve la cause capturée avant le claim. Un nouveau DRAFT dont le travail est ouvert sans attente, ou en `CONTINUE`, est aligné sur `OPEN` / `AWAIT_PILOT` avant l'enregistrement de la version, sauf suspension, échec ou exécution en cours. Un DRAFT déjà produit dans l'état perdu se reprend par un geste explicite, à la même révision, sans changer la version ni l'empreinte. `CONTINUE` et une cause vide restent refusés par READY. Aucune capacité conversationnelle READY n'est ajoutée.
+> **Suivi as-built — 06/12/2026, attente après un DRAFT.** Une sauvegarde technique conserve la cause capturée avant le claim et ne change pas une suspension en travail ouvert. Un nouveau DRAFT dont le travail est ouvert sans attente, ou en `CONTINUE`, est aligné sur `OPEN` / `AWAIT_PILOT` à partir de l'état relu après le claim. Si le DRAFT n'est pas conservé, cette attente est retirée. Un DRAFT applicable déjà produit dans l'état perdu, à la révision d'origine et avec une trace de sauvegarde ou de continuation, se reprend par un geste explicite, sans changer la version ni l'empreinte. Le serveur indique si la reprise est disponible. `CONTINUE` et une cause vide restent refusés par READY. Aucune capacité conversationnelle READY n'est ajoutée.

 > **Suivi as-built — 03/12/2026.** La réutilisation d'une qualification après une frontière technique dépend de la filiation du travail courant (`proposedCognitiveWorkId`, relation structurée, révision du checkpoint). L'inclusion entre formulations n'est plus une preuve. Ce suivi ne modifie pas SEM-01–08 ni le contrat validé.

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 3117af81..44f8f162 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## Complément DEV — 06/12/2026 — cohérence de la reprise READY
+
+Parent `23897a3a`. L'attente du Pilote n'est conservée que si le DRAFT reste applicable ; sinon la cause précédente est restituée. L'alignement relit l'état après le claim. Une sauvegarde technique ne transforme plus une suspension en travail ouvert. La reprise exige la version applicable, la même révision que le contrat, et une trace `INVESTIGATION_SAVE` ou `CONTINUE`. Le bouton de reprise suit `resumeAvailable`, pas le libellé. Huit tests sur `sfia_next_e2e`. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note. N05 non reçu. RECETTE non modifiée.
+
 ## Candidat DEV — 06/12/2026 — continuité du contrat et qualification READY

 Branche locale `fix/next-contract-readiness-continuity`, base documentaire `984e5101`. La sauvegarde d'investigation conserve la cause d'avant le claim. Un nouveau DRAFT aligne un travail ouvert sans attente, ou en `CONTINUE`, sur `AWAIT_PILOT` avant d'enregistrer la version. Un DRAFT déjà dans cet état perdu se reprend explicitement, même révision, même empreinte, sans READY automatique. Le motif du serveur s'affiche à côté du bouton. Tests sur `sfia_next_e2e` : attente conservée, `CONTINUE` refusé puis repris, cause nulle reprise, suspension non convertie. Aucune autorisation, aucune tentative. Qualification conversationnelle non implémentée. RECETTE non modifiée. NO RELEASE. `0.0.0-dev`. Le SHA servi en DEV est celui du commit de cette note. N05 non reçu. N06 non autorisé.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 3652e515..a43cf793 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -10,7 +10,7 @@ N04 reçu avec réserves, [PR #700 mergée](https://github.com/mcleland147/sfia-

 Qualification READY par Nora explicitement différée avec les autres réserves non bloquantes (R15–R17 côté conversation) ; accès cognitif au contrat et future mobilisation du même service à traiter ultérieurement, sans second moteur ni lexical. R18 et R01–R13 restent OPEN (premier échec R11 désormais expliqué). Pas de refonte UX générale, ni GitHub App, ni optimisation des instructions dans A/B/C. Voir [rapport N05](../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md) pour constats et exits. La réussite du correctif n'est pas anticipée.

-Candidat local construit : la sauvegarde technique conserve la cause d'avant le claim ; un nouveau DRAFT ouvert sans attente est aligné sur `AWAIT_PILOT` avant sa version ; un DRAFT déjà perdu se reprend explicitement sans changer version ni empreinte ; le motif serveur est visible à côté du bouton. Preuves sur base isolée `sfia_next_e2e`. La qualification par Nora reste différée. N05 n'est pas reçu. Procura RECETTE n'est pas repris dans ce lot. Suite : revue ChatGPT, puis livraison RECETTE et geste du Pilote sous GO distinct. R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+Candidat complété après revue : l'attente n'est gardée que pour un DRAFT applicable, la reprise est limitée à la version courante et à la révision d'origine tracée, et l'interface suit un indicateur serveur. Preuves isolées. Qualification par Nora différée. N05 non reçu. Procura RECETTE non repris. Suite : revue du complément, qualification Morris en DEV, livraison RECETTE sous GO distinct. R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

 Les checkpoints suivants restent historiques.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
index 9b3a60b2..a383a7c7 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
@@ -36,7 +36,7 @@ IN : état/filiation cognitive, reprise existante, contrôles et restitution REA

 Contrôler le gate complet en DEV avec adaptateurs existants et bases isolées : identité et droits, filiation, confirmation exacte, restrictions/questions déterminantes, sufficiency, obligations, format, empreinte, destination/autorité Git, concurrence, READY distinct de toute autorisation. Tester refus et succès, nouveaux et historiques, non-régression des autres travaux et contrats. Un refus ultérieur légitime doit être rendu visible et conservé ; ne pas le masquer pour obtenir READY. La recette Procura reste protégée jusqu'à un GO de livraison distinct.

-Candidat construit. La sauvegarde conserve la cause d'avant le claim. Un nouveau DRAFT dont le travail est `OPEN` sans attente, ou `CONTINUE`, est aligné sur `AWAIT_PILOT` avant la version. Un DRAFT déjà `OPEN` / cause vide ou `CONTINUE` se reprend par « Reprendre la qualification », même révision, même empreinte, puis le bouton READY relance le service complet. Le motif serveur s'affiche à côté du bouton. `CONTINUE`, une cause vide, une suspension et un échec ne deviennent pas admissibles par le prédicat. Aucune capacité conversationnelle. Preuves sur `sfia_next_e2e`, pas sur Procura. N05 non reçu. N06 non autorisé. R14 n'est pas BEHAVIOR PROVEN sur Procura. R15–R18 et R01–R13 restent ouverts.
+Complément après revue : l'attente est retirée si le DRAFT n'est pas conservé ; la reprise exige la version applicable, la révision d'origine et une trace durable ; l'interface lit `resumeAvailable`. Candidat construit. La sauvegarde conserve la cause d'avant le claim. Un nouveau DRAFT dont le travail est `OPEN` sans attente, ou `CONTINUE`, est aligné sur `AWAIT_PILOT` avant la version. Un DRAFT déjà `OPEN` / cause vide ou `CONTINUE` se reprend par « Reprendre la qualification », même révision, même empreinte, puis le bouton READY relance le service complet. Le motif serveur s'affiche à côté du bouton. `CONTINUE`, une cause vide, une suspension et un échec ne deviennent pas admissibles par le prédicat. Aucune capacité conversationnelle. Preuves sur `sfia_next_e2e`, pas sur Procura. N05 non reçu. N06 non autorisé. R14 n'est pas BEHAVIOR PROVEN sur Procura. R15–R18 et R01–R13 restent ouverts.


 | Champ | Valeur |
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/[contractId]/ready/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/[contractId]/ready/route.ts
index 4d7e55cf..ca9e055f 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/[contractId]/ready/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/[contractId]/ready/route.ts
@@ -1,6 +1,8 @@
 import { NextResponse } from "next/server";
 import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
+import { assessLostPilotWait } from "@/domains/execution/contract-pilot-wait";
 import { getTechnicalContract } from "@/domains/execution/technical-contract";
+import { PILOT_WAIT_NOT_ESTABLISHED } from "@/domains/conversation/investigation-state";
 import { requireStudioSession } from "@/domains/identity/session";
 import { studioErrorResponse } from "@/lib/http-errors";

@@ -8,9 +10,9 @@ export async function POST(
   _req: Request,
   ctx: { params: Promise<{ projectId: string; contractId: string }> },
 ) {
+  const { projectId, contractId } = await ctx.params;
   try {
     const session = await requireStudioSession();
-    const { projectId, contractId } = await ctx.params;
     // Body intentionally unused for authority: client preparationId / sufficiency flags ignored.
     await _req.json().catch(() => ({}));
     const existing = await getTechnicalContract({
@@ -28,6 +30,19 @@ export async function POST(
     return NextResponse.json(result);
   } catch (e) {
     const mapped = studioErrorResponse(e);
-    return NextResponse.json(mapped.body, { status: mapped.status });
+    const body: { error: string; errorCategory: string; message?: string; resumeAvailable?: boolean } =
+      { ...mapped.body };
+    if (body.message === PILOT_WAIT_NOT_ESTABLISHED) {
+      const session = await requireStudioSession().catch(() => null);
+      if (session) {
+        const assessed = await assessLostPilotWait({
+          pilotId: session.pilotId,
+          projectId,
+          contractId,
+        }).catch(() => null);
+        if (assessed?.available) body.resumeAvailable = true;
+      }
+    }
+    return NextResponse.json(body, { status: mapped.status });
   }
 }
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index aa6451a5..3ff4cdd0 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -452,6 +452,7 @@ export function CursorRealizationSurface(props: {
     contractId: string;
     tone: "pending" | "success" | "refused" | "error" | "resumed";
     message: string;
+    resumeAvailable?: boolean;
   } | null>(null);
   const [pendingRequalify, setPendingRequalify] = useState<{
     attemptId: string;
@@ -697,6 +698,7 @@ export function CursorRealizationSurface(props: {
         status?: string;
         error?: string;
         message?: string;
+        resumeAvailable?: boolean;
       };
       if (!res.ok) {
         const exact = (j.message ?? j.error ?? "").trim();
@@ -707,6 +709,7 @@ export function CursorRealizationSurface(props: {
           message: technical
             ? "La vérification n'a pas abouti. Vous pouvez la relancer."
             : exact,
+          resumeAvailable: j.resumeAvailable === true,
         });
         return;
       }
@@ -1620,8 +1623,8 @@ export function CursorRealizationSurface(props: {
                   ) : null}
                   {readyNotice(selectedContract.id)}
                   {readyFeedback?.contractId === selectedContract.id &&
-                  readyFeedback.tone === "refused" &&
-                  /attente du pilote non établie/i.test(readyFeedback.message) ? (
+                  readyFeedback.resumeAvailable === true &&
+                  !selectedIsHistorical ? (
                     <button
                       type="button"
                       className="btn secondary"
@@ -2097,8 +2100,8 @@ export function CursorRealizationSurface(props: {
                     ) : null}
                     {readyNotice(selectedContract.id)}
                     {readyFeedback?.contractId === selectedContract.id &&
-                    readyFeedback.tone === "refused" &&
-                    /attente du pilote non établie/i.test(readyFeedback.message) ? (
+                    readyFeedback.resumeAvailable === true &&
+                    !selectedIsHistorical ? (
                       <button
                         type="button"
                         className="btn secondary"
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/investigation-persistence.ts b/projects/sfia-studio-next/web/src/domains/conversation/investigation-persistence.ts
index 5ffe05bb..c192934b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/investigation-persistence.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/investigation-persistence.ts
@@ -18,6 +18,7 @@ import {
   openOrResumeCognitiveWork,
   checkpointCognitiveWork,
   releaseCognitiveWorkLease,
+  type CognitiveWorkStatus,
 } from "./cognitive-work";
 import {
   evaluateContractReadiness,
@@ -49,6 +50,19 @@ export function technicalSaveInterruptCause(
   return preClaimInterrupt;
 }

+/** A technical save releases the claim. It does not turn a suspension or an abandonment into OPEN. */
+export function technicalSaveStatus(durableStatus: string): CognitiveWorkStatus {
+  if (
+    durableStatus === "COMPLETE" ||
+    durableStatus === "FAILED" ||
+    durableStatus === "SUSPENDED" ||
+    durableStatus === "ABANDONED"
+  ) {
+    return durableStatus;
+  }
+  return "OPEN";
+}
+
 /**
  * Persist investigation into dedicated cognitive work (active truth).
  * Optionally keep a non-authoritative legacy mirror for transition diagnostics.
@@ -126,7 +140,7 @@ export async function saveInvestigationSnapshot(input: {
     await releaseCognitiveWorkLease({
       workId: opened.work.id,
       ownerToken: opened.ownerToken,
-      status: durableStatus === "COMPLETE" ? "COMPLETE" : durableStatus === "FAILED" ? "FAILED" : "OPEN",
+      status: technicalSaveStatus(durableStatus),
       interruptCause: technicalSaveInterruptCause(durableStatus, preClaimInterrupt),
     });
     throw new StudioError(
@@ -139,7 +153,7 @@ export async function saveInvestigationSnapshot(input: {
     await releaseCognitiveWorkLease({
       workId: opened.work.id,
       ownerToken: opened.ownerToken,
-      status: durableStatus === "COMPLETE" ? "COMPLETE" : durableStatus === "FAILED" ? "FAILED" : "OPEN",
+      status: technicalSaveStatus(durableStatus),
       interruptCause: technicalSaveInterruptCause(durableStatus, preClaimInterrupt),
     });
     return {
@@ -150,12 +164,7 @@ export async function saveInvestigationSnapshot(input: {
     };
   }
   // C19: restore pre-claim terminal status — claim must not demote COMPLETE→OPEN.
-  const persistStatus =
-    durableStatus === "COMPLETE"
-      ? "COMPLETE"
-      : durableStatus === "FAILED"
-        ? "FAILED"
-        : "OPEN";
+  const persistStatus = technicalSaveStatus(durableStatus);

   // C19: material change → new revision + new immutable checkpoint (CAS).
   const saved = await checkpointCognitiveWork({
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts b/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
index 7e496aed..32c4183b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
@@ -704,6 +704,9 @@ export function investigationAdmitsContractPreparation(
  * unknown cause, a continuation, a technical interrupt or a suspension is not.
  * Historical rows are not rewritten; they must be requalified.
  */
+export const PILOT_WAIT_NOT_ESTABLISHED =
+  "Attente du Pilote non établie — préparation refusée";
+
 export function openCognitiveWorkAdmitsPreparation(
   status: string,
   interruptCause: string | null | undefined,
@@ -715,7 +718,7 @@ export function openCognitiveWorkAdmitsPreparation(
   if (interruptCause === "AWAIT_PILOT") return { ok: true };
   return {
     ok: false,
-    reason: "Attente du Pilote non établie — préparation refusée",
+    reason: PILOT_WAIT_NOT_ESTABLISHED,
   };
 }

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index 1588f7a0..524a5391 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -797,11 +797,16 @@ export async function bridgeNoraTurnToContractPreparation(
   }

   const boundWorkId = evaluated.cognitiveWorkId ?? input.workId ?? null;
+  let aligned: {
+    changed: boolean;
+    revision: number;
+    previousInterrupt: string | null;
+  } | null = null;
   if (boundWorkId) {
     const { alignDraftProductionWait } = await import(
       "@/domains/execution/contract-pilot-wait"
     );
-    const aligned = await alignDraftProductionWait({
+    aligned = await alignDraftProductionWait({
       pilotId: input.pilotId,
       preparationId: input.preparationId,
       projectId: input.projectId,
@@ -810,6 +815,18 @@ export async function bridgeNoraTurnToContractPreparation(
     evaluated.cognitiveWorkId = boundWorkId;
     evaluated.cognitiveRevision = aligned.revision;
   }
+  const dropUnproducedWait = async () => {
+    if (!aligned?.changed || !boundWorkId) return;
+    const { revertUnproducedPilotWait } = await import(
+      "@/domains/execution/contract-pilot-wait"
+    );
+    await revertUnproducedPilotWait({
+      pilotId: input.pilotId,
+      workId: boundWorkId,
+      revision: aligned.revision,
+      previousInterrupt: aligned.previousInterrupt,
+    }).catch(() => false);
+  };

   try {
     const created = await prepareTechnicalContractFromNora({
@@ -846,6 +863,7 @@ export async function bridgeNoraTurnToContractPreparation(
       /* observational */
     }
     if (created.applicable === false) {
+      await dropUnproducedWait();
       return {
         intentDetected,
         correctiveIntent,
@@ -870,6 +888,7 @@ export async function bridgeNoraTurnToContractPreparation(
       cursorRedispatch: false,
     };
   } catch (e) {
+    await dropUnproducedWait();
     const msg = e instanceof Error ? e.message : "Préparation contrat refusée";
     try {
       await appendActivityEvent({
diff --git a/projects/sfia-studio-next/web/src/domains/execution/contract-pilot-wait.ts b/projects/sfia-studio-next/web/src/domains/execution/contract-pilot-wait.ts
index f2e7d455..01c4da21 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/contract-pilot-wait.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/contract-pilot-wait.ts
@@ -1,11 +1,12 @@
 /**
  * A produced DRAFT waits for the Pilot. CONTINUE and a lost cause are not that wait.
  * Claim may clear a cause during a lease. This module does not accept those states as READY.
+ * The wait is recorded only for a draft that remains the applicable version.
  */

 import { and, eq, sql } from "drizzle-orm";
 import { db } from "@/db/client";
-import { cognitiveWorks } from "@/db/schema";
+import { cognitiveWorkCheckpoints, cognitiveWorks } from "@/db/schema";
 import {
   checkpointCognitiveWork,
   getCognitiveWork,
@@ -13,29 +14,47 @@ import {
   releaseCognitiveWorkLease,
 } from "@/domains/conversation/cognitive-work";
 import { StudioError } from "@/lib/http-errors";
-import { getTechnicalContract } from "./technical-contract";
+import { getTechnicalContract, listTechnicalContracts } from "./technical-contract";

 const LOST_AFTER_DRAFT = new Set<string | null>([null, "CONTINUE"]);
+const LOST_WAIT_CHECKPOINT = new Set(["INVESTIGATION_SAVE", "CONTINUE"]);

 export function lostPilotWait(status: string, interruptCause: string | null): boolean {
   return status === "OPEN" && LOST_AFTER_DRAFT.has(interruptCause);
 }

+export type DraftWaitAlignment = {
+  revision: number;
+  status: string;
+  interruptCause: string | null;
+  changed: boolean;
+  previousStatus: string;
+  previousInterrupt: string | null;
+};
+
 /**
- * Before a new DRAFT is stored, leave the bound work admissible when production
- * is finished and the only gap is a non-wait cause. Suspensions, failures and
- * a real running lease are left untouched.
+ * Leave the bound work waiting only when production of a new DRAFT is about to be stored.
+ * The checkpoint uses the state read after the claim, at the revision the claim just fenced.
+ * Suspensions, failures and a live lease are left untouched.
  */
 export async function alignDraftProductionWait(input: {
   pilotId: string;
   preparationId: string;
   projectId: string;
   workId: string;
-}): Promise<{ revision: number; status: string; interruptCause: string | null; changed: boolean }> {
+}): Promise<DraftWaitAlignment> {
   const current = await getCognitiveWork({
     pilotId: input.pilotId,
     workId: input.workId,
   });
+  const unchanged = (changed: boolean): DraftWaitAlignment => ({
+    revision: current.revision,
+    status: current.status,
+    interruptCause: current.interruptCause,
+    changed,
+    previousStatus: current.status,
+    previousInterrupt: current.interruptCause,
+  });
   if (current.preparationId !== input.preparationId) {
     throw new StudioError("ACCESS_DENIED", "Travail hors préparation");
   }
@@ -44,22 +63,10 @@ export async function alignDraftProductionWait(input: {
   }
   if (
     current.status === "COMPLETE" ||
-    (current.status === "OPEN" && current.interruptCause === "AWAIT_PILOT")
+    (current.status === "OPEN" && current.interruptCause === "AWAIT_PILOT") ||
+    !lostPilotWait(current.status, current.interruptCause)
   ) {
-    return {
-      revision: current.revision,
-      status: current.status,
-      interruptCause: current.interruptCause,
-      changed: false,
-    };
-  }
-  if (!lostPilotWait(current.status, current.interruptCause)) {
-    return {
-      revision: current.revision,
-      status: current.status,
-      interruptCause: current.interruptCause,
-      changed: false,
-    };
+    return unchanged(false);
   }
   const opened = await openOrResumeCognitiveWork({
     pilotId: input.pilotId,
@@ -69,15 +76,28 @@ export async function alignDraftProductionWait(input: {
     expectedOutcome: current.expectedOutcome,
     workId: current.id,
   });
+  if (!opened.resumed || opened.work.revision !== current.revision + 1) {
+    await releaseCognitiveWorkLease({
+      workId: opened.work.id,
+      ownerToken: opened.ownerToken,
+      status: current.status,
+      interruptCause: current.interruptCause,
+    });
+    throw new StudioError(
+      "CONFLICT",
+      "Alignement refusé — le travail a changé avant la production du contrat",
+      { exposeMessage: true },
+    );
+  }
   const saved = await checkpointCognitiveWork({
     pilotId: input.pilotId,
     workId: current.id,
     ownerToken: opened.ownerToken,
     expectedRevision: opened.work.revision,
     cause: "AWAIT_PILOT",
-    state: current.state,
-    resources: current.resources,
-    production: current.production,
+    state: opened.work.state,
+    resources: opened.work.resources,
+    production: opened.work.production,
     status: "OPEN",
     interruptCause: "AWAIT_PILOT",
   });
@@ -92,73 +112,154 @@ export async function alignDraftProductionWait(input: {
     status: "OPEN",
     interruptCause: "AWAIT_PILOT",
     changed: true,
+    previousStatus: current.status,
+    previousInterrupt: current.interruptCause,
   };
 }

 /**
- * Explicit requalification of one existing DRAFT whose wait was lost.
- * Same contract, version, fingerprint and origin revision. No READY, no decision.
+ * Drop a wait that was recorded before the DRAFT failed or stopped being applicable.
+ * Refuses to overwrite a newer revision or a lease.
  */
-export async function restoreLostPilotWaitForDraft(input: {
+export async function revertUnproducedPilotWait(input: {
   pilotId: string;
-  projectId: string;
-  contractId: string;
-}): Promise<{
-  contractId: string;
   workId: string;
   revision: number;
-  interruptCause: "AWAIT_PILOT";
-  alreadyAdmissible: boolean;
-}> {
+  previousInterrupt: string | null;
+}): Promise<boolean> {
+  const updated = await db
+    .update(cognitiveWorks)
+    .set({ interruptCause: input.previousInterrupt, updatedAt: new Date() })
+    .where(
+      and(
+        eq(cognitiveWorks.id, input.workId),
+        eq(cognitiveWorks.ownerPilotId, input.pilotId),
+        eq(cognitiveWorks.revision, input.revision),
+        eq(cognitiveWorks.status, "OPEN"),
+        eq(cognitiveWorks.interruptCause, "AWAIT_PILOT"),
+        sql`${cognitiveWorks.ownerToken} IS NULL`,
+      ),
+    )
+    .returning({ id: cognitiveWorks.id });
+  return Boolean(updated[0]);
+}
+
+async function lostWaitIsEvidenced(workId: string, revision: number): Promise<boolean> {
+  const row = (
+    await db
+      .select({ cause: cognitiveWorkCheckpoints.cause })
+      .from(cognitiveWorkCheckpoints)
+      .where(
+        and(
+          eq(cognitiveWorkCheckpoints.workId, workId),
+          eq(cognitiveWorkCheckpoints.revision, revision),
+        ),
+      )
+      .limit(1)
+  )[0];
+  return Boolean(row && LOST_WAIT_CHECKPOINT.has(row.cause));
+}
+
+/**
+ * The resume is available only for the current version of one contract,
+ * bound to the work revision that still carries the lost wait.
+ */
+export async function assessLostPilotWait(input: {
+  pilotId: string;
+  projectId: string;
+  contractId: string;
+}): Promise<{ available: true; workId: string; revision: number } | { available: false; reason: string }> {
   const contract = await getTechnicalContract({
     pilotId: input.pilotId,
     projectId: input.projectId,
     contractId: input.contractId,
   });
   if (contract.status !== "DRAFT" && contract.status !== "NEEDS_REVISION") {
-    throw new StudioError(
-      "REQUIRES_REQUALIFICATION",
-      "Seule une version encore en préparation peut être reprise",
-      { exposeMessage: true },
-    );
+    return { available: false, reason: "Seule une version encore en préparation peut être reprise" };
   }
-  if (!contract.cognitiveWorkId) {
-    throw new StudioError(
-      "REQUIRES_REQUALIFICATION",
-      "Filiation cognitive_work absente sur le contrat — reprise impossible",
-      { exposeMessage: true },
-    );
+  if (!contract.cognitiveWorkId || contract.cognitiveRevision == null || !contract.preparationId) {
+    return { available: false, reason: "Filiation du contrat incomplète — reprise impossible" };
+  }
+  const versions = await listTechnicalContracts({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    contractKey: contract.contractKey,
+  });
+  const latest = versions.reduce((best, item) => (item.version > best.version ? item : best), versions[0]);
+  if (!latest || latest.id !== contract.id) {
+    return { available: false, reason: "Version historique — reprise refusée" };
   }
   const work = await getCognitiveWork({
     pilotId: input.pilotId,
     workId: contract.cognitiveWorkId,
   });
   if (work.projectId && work.projectId !== input.projectId) {
-    throw new StudioError("ACCESS_DENIED", "Travail hors projet");
+    return { available: false, reason: "Travail hors projet" };
+  }
+  if (work.preparationId !== contract.preparationId) {
+    return { available: false, reason: "Préparation du travail différente de celle du contrat" };
+  }
+  if (work.revision !== contract.cognitiveRevision) {
+    return {
+      available: false,
+      reason: "Le travail a évolué après le contrat — la reprise ne court-circuite pas cette révision",
+    };
+  }
+  if (work.status === "OPEN" && work.interruptCause === "AWAIT_PILOT") {
+    return { available: true, workId: work.id, revision: work.revision };
+  }
+  if (!lostPilotWait(work.status, work.interruptCause)) {
+    return {
+      available: false,
+      reason: "Cet état n'est pas une attente perdue. Il n'est pas converti en attente du Pilote.",
+    };
+  }
+  if (!(await lostWaitIsEvidenced(work.id, work.revision))) {
+    return {
+      available: false,
+      reason: "Aucune trace durable d'une attente perdue sur cette révision",
+    };
+  }
+  return { available: true, workId: work.id, revision: work.revision };
+}
+
+/**
+ * Explicit requalification of one existing applicable DRAFT whose wait was lost.
+ * Same contract, version, fingerprint and origin revision. No READY, no decision.
+ */
+export async function restoreLostPilotWaitForDraft(input: {
+  pilotId: string;
+  projectId: string;
+  contractId: string;
+}): Promise<{
+  contractId: string;
+  workId: string;
+  revision: number;
+  interruptCause: "AWAIT_PILOT";
+  alreadyAdmissible: boolean;
+}> {
+  const assessed = await assessLostPilotWait(input);
+  if (!assessed.available) {
+    throw new StudioError("REQUIRES_REQUALIFICATION", assessed.reason, { exposeMessage: true });
+  }
+  const work = await getCognitiveWork({
+    pilotId: input.pilotId,
+    workId: assessed.workId,
+  });
+  if (work.ownerToken) {
+    throw new StudioError("CONFLICT", "Reprise refusée — un travail est déjà en cours", {
+      exposeMessage: true,
+    });
   }
   if (work.status === "OPEN" && work.interruptCause === "AWAIT_PILOT") {
     return {
-      contractId: contract.id,
+      contractId: input.contractId,
       workId: work.id,
       revision: work.revision,
       interruptCause: "AWAIT_PILOT",
       alreadyAdmissible: true,
     };
   }
-  if (work.status === "COMPLETE") {
-    throw new StudioError(
-      "REQUIRES_REQUALIFICATION",
-      "Le travail est déjà terminé. La qualification READY s'applique directement.",
-      { exposeMessage: true },
-    );
-  }
-  if (!lostPilotWait(work.status, work.interruptCause)) {
-    throw new StudioError(
-      "REQUIRES_REQUALIFICATION",
-      "Cet état n'est pas une attente perdue. Il n'est pas converti en attente du Pilote.",
-      { exposeMessage: true },
-    );
-  }
   const updated = await db
     .update(cognitiveWorks)
     .set({ interruptCause: "AWAIT_PILOT", updatedAt: new Date() })
@@ -173,7 +274,7 @@ export async function restoreLostPilotWaitForDraft(input: {
       ),
     )
     .returning({ id: cognitiveWorks.id, revision: cognitiveWorks.revision });
-  if (!updated[0]) {
+  if (!updated[0] || updated[0].revision !== assessed.revision) {
     throw new StudioError(
       "CONFLICT",
       "Reprise refusée — le travail a changé ou il est déjà repris",
@@ -181,7 +282,7 @@ export async function restoreLostPilotWaitForDraft(input: {
     );
   }
   return {
-    contractId: contract.id,
+    contractId: input.contractId,
     workId: work.id,
     revision: updated[0].revision,
     interruptCause: "AWAIT_PILOT",
diff --git a/projects/sfia-studio-next/web/tests/integration/contract-readiness-continuity.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/contract-readiness-continuity.pg.test.ts
index a1aabccb..41d2a33a 100644
--- a/projects/sfia-studio-next/web/tests/integration/contract-readiness-continuity.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/contract-readiness-continuity.pg.test.ts
@@ -5,11 +5,12 @@
 import { eq } from "drizzle-orm";
 import { beforeAll, describe, expect, it } from "vitest";
 import { db } from "@/db/client";
-import { cognitiveWorks, effectAttempts, humanDecisions, technicalContracts } from "@/db/schema";
+import { cognitiveWorkCheckpoints, cognitiveWorks, effectAttempts, humanDecisions, technicalContracts } from "@/db/schema";
 import { saveInvestigationSnapshot } from "@/domains/conversation/investigation-persistence";
 import {
   alignDraftProductionWait,
   restoreLostPilotWaitForDraft,
+  revertUnproducedPilotWait,
 } from "@/domains/execution/contract-pilot-wait";
 import {
   createTechnicalContract,
@@ -228,6 +229,14 @@ describe("contract readiness continuity", () => {
       .update(cognitiveWorks)
       .set({ status: "OPEN", interruptCause: null })
       .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
+    await db.insert(cognitiveWorkCheckpoints).values({
+      id: newId("cgcp"),
+      workId: seeded.cognitiveWorkId,
+      revision: seeded.cognitiveRevision,
+      cause: "INVESTIGATION_SAVE",
+      payloadJson: "{}",
+      resourcesJson: "{}",
+    });
     const draft = await createTechnicalContract({
       pilotId: seeded.pilotId,
       projectId: seeded.projectId,
@@ -265,4 +274,88 @@ describe("contract readiness continuity", () => {
       .where(eq(effectAttempts.projectId, seeded.projectId));
     expect(attempts).toHaveLength(0);
   });
+
+  it("withdraws the pilot wait when the draft is not kept", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    await db
+      .update(cognitiveWorks)
+      .set({ status: "OPEN", interruptCause: "CONTINUE" })
+      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
+    const aligned = await alignDraftProductionWait({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      projectId: seeded.projectId,
+      workId: seeded.cognitiveWorkId,
+    });
+    expect(aligned.changed).toBe(true);
+    const reverted = await revertUnproducedPilotWait({
+      pilotId: seeded.pilotId,
+      workId: seeded.cognitiveWorkId,
+      revision: aligned.revision,
+      previousInterrupt: aligned.previousInterrupt,
+    });
+    expect(reverted).toBe(true);
+    const row = await workRow(seeded.cognitiveWorkId);
+    expect(row.revision).toBe(aligned.revision);
+    expect(row.interruptCause).toBe("CONTINUE");
+    expect(row.status).toBe("OPEN");
+  });
+
+  it("refuses to resume a historical version or a work that moved past the contract", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    const key = newId("rctr");
+    await db
+      .update(cognitiveWorks)
+      .set({ status: "OPEN", interruptCause: null })
+      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
+    await db.insert(cognitiveWorkCheckpoints).values({
+      id: newId("cgcp"),
+      workId: seeded.cognitiveWorkId,
+      revision: seeded.cognitiveRevision,
+      cause: "INVESTIGATION_SAVE",
+      payloadJson: "{}",
+      resourcesJson: "{}",
+    });
+    const first = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: key,
+      body: body("Première version"),
+      markReady: false,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: key,
+      body: body("Deuxième version applicable"),
+      markReady: false,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    await expect(
+      restoreLostPilotWaitForDraft({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        contractId: first.contractId,
+      }),
+    ).rejects.toThrow(/historique/i);
+    await db
+      .update(cognitiveWorks)
+      .set({ revision: seeded.cognitiveRevision + 1 })
+      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
+    const current = (
+      await db.select().from(technicalContracts).where(eq(technicalContracts.contractKey, key))
+    ).sort((a, b) => b.version - a.version)[0]!;
+    await expect(
+      restoreLostPilotWaitForDraft({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        contractId: current.id,
+      }),
+    ).rejects.toThrow(/évolué/i);
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts b/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts
index 0f0b58af..469f6b6e 100644
--- a/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts
@@ -1,5 +1,8 @@
 import { describe, expect, it } from "vitest";
-import { technicalSaveInterruptCause } from "@/domains/conversation/investigation-persistence";
+import {
+  technicalSaveInterruptCause,
+  technicalSaveStatus,
+} from "@/domains/conversation/investigation-persistence";
 import { lostPilotWait } from "@/domains/execution/contract-pilot-wait";

 describe("technical save keeps the cause captured before claim", () => {
@@ -12,6 +15,10 @@ describe("technical save keeps the cause captured before claim", () => {
       "PROCESS_OR_LEASE_INTERRUPT",
     );
     expect(technicalSaveInterruptCause("FAILED", "BUDGET")).toBe("BUDGET");
+    expect(technicalSaveStatus("SUSPENDED")).toBe("SUSPENDED");
+    expect(technicalSaveStatus("ABANDONED")).toBe("ABANDONED");
+    expect(technicalSaveStatus("COMPLETE")).toBe("COMPLETE");
+    expect(technicalSaveStatus("RUNNING")).toBe("OPEN");
   });

   it("treats only an open null or CONTINUE as a lost pilot wait", () => {

```
