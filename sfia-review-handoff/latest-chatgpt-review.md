# Review Pack FULL — simplification du cycle de vie du contrat d'exécution

Date : 2026-12-06 14:32 CET
Contrat : SFIA v2.6 cycle 8 Delivery, typologie EVOL, profil Critical, N05.
GO : simplification, construction, publication DEV. Pas de RECETTE, pas de N06, pas de PR, pas de merge.
Aucun nouveau modèle de persistance. Aucune migration.

## 1. Git

Initial : worktree sfia-wt-next-contract-readiness-20261206, branche fix/next-contract-readiness-continuity, HEAD et origin 6ed8f3befe5a05ddd980bd0806e5889854a16184, parent af03c6fb, main 48314eb3, arbre propre.
Handoff précédent 1eb60fdb, blob e7655012.

Final publié :
- SHA fba48593bf833f56b3cde65c22a455b3a23669ec
- parent 6ed8f3befe5a05ddd980bd0806e5889854a16184
- arbre 4f702f2b1bdb9ef00726587c44edcd49e767c452
- Next d98a3de73d66a5777492f1d3572214c6010e510f
- web 4408bd714f4b363335d1813435633ec35461aa13
- web/src 0a980cb09792ad3a17769fe482f29dfe52b08b9f
- fast-forward 6ed8f3be..fba48593
- API GitHub : même sha, parent et arbre
- 22 fichiers, +189 −538
- aucun secret, aucun .env, aucun .next

Liens :
- https://github.com/mcleland147/sfia-workspace/commit/fba48593bf833f56b3cde65c22a455b3a23669ec
- https://github.com/mcleland147/sfia-workspace/compare/6ed8f3befe5a05ddd980bd0806e5889854a16184...fba48593bf833f56b3cde65c22a455b3a23669ec

## 2. Parcours

Avant : DRAFT, bouton « Vérifier si le contrat est prêt », parfois « Reprendre la qualification », puis READY, puis Exécuter. L'exécution exigeait le statut READY, une attente AWAIT_PILOT, la révision cognitive courante, la suffisance, le budget et les sources consultées.

Après : Nora prépare un contrat. Le Pilote le consulte. Exécuter apparaît sur la version courante DRAFT, NEEDS_REVISION ou READY historique, si les préconditions techniques ne bloquent pas. La pop-up reste l'unique engagement. Annuler ne déclenche rien. Une version historique reste refusée. Une empreinte divergente est refusée. Une nouvelle version n'hérite pas l'autorisation.

## 3. Cartographie

CONSERVER : versionnement, empreinte, instruction, HumanDecision, tentatives, idempotence, verrou lockRealization, restrictions, intervention, restitution, STOP et états incertains.
SIMPLIFIER : assessTechnicalContractMandateApplicability ne relit plus le travail, le budget, la suffisance ni l'investigation. qualificationInspectionRef ne dépend plus de la révision cognitive. mandateCitesCurrentQualification ne refuse plus sur cette révision. Les points d'entrée prepare, authorize, claim et dispatch acceptent DRAFT, NEEDS_REVISION et READY.
SUPPRIMER du parcours : boutons de vérification et de reprise, routes ready et resume-wait, alignDraftProductionWait au moment de la préparation.
COMPATIBILITÉ : le service qualifyTechnicalContractReadyServerSide et restoreLostPilotWaitForDraft restent dans le code, hors parcours. Les lignes READY historiques ne sont pas réécrites. Exit : ces writers ne sont plus appelés par l'interface.

## 4. Contrôles

Identité, propriété, version applicable, empreinte, intervention ouverte, décision humaine, restrictions, restitution et concurrence restent aux points d'effet.
La fonction assessDeterminingD4Dependencies est conservée et exportée. Elle n'est plus appelée par l'admission d'exécution. Elle traitait chaque source D4 consultée de l'investigation comme une dépendance. Le contrat ne porte pas de liste structurée de dépendances. Aucune nouvelle liste n'a été créée. Une conversation ultérieure ne retire donc plus un contrat inchangé. Réserve : une dépendance documentaire réellement liée au contrat, si elle devait être distinguée d'une simple consultation, n'a pas de champ propre. Le contrôle Git et les restrictions opposables restent.

## 5. R12, R23, R14

R12 : si la préparation est demandée, la réponse porte contractPreparation.recorded, l'identité de version ou le motif. Cette projection n'est pas ajoutée à la prose de Nora. L'exception du bridge renseigne la même projection. L'interface affiche le motif ou « Contrat enregistré, version N ».

R23 : si un item de remainingWorkItems ou determiningQuestions est hors enum, ou si la valeur n'est pas un tableau, la collection entière est omise. Ce n'est pas une liste partielle. Une liste vide explicite reste une absence déclarée. L'omission conserve les questions et le travail antérieurs. Aucun statut n'est inventé.

R14 : lockRealization reste pris par writeVersion, la préparation de tentative, le claim et l'engagement. Le test d'empreinte remplacée avant dispatch, et d'empreinte changée après claim, refuse sans appel fournisseur. Pas de nouvel essai de la reprise READY, dont la route a disparu.

## 6. Preuves

TypeScript CI exit 0.
34 tests PASS sur les fichiers d'autorité, de continuité corrective, de reprise et unitaires, base sfia_next_e2e, port 5433.
Le test d'empreinte divergente refuse le dispatch. Une révision cognitive seule n'empêche plus l'autorisation du même contrat. Un second correlationKey après engagement est refusé.
Pas d'appel LIVE. Pas de dispatch Cursor réel.

Navigateur DEV, Pilote A, sans clic sur Exécuter :
- Equipéo, contrat DRAFT v1 : visionneuse ouverte, instruction lisible, boutons READY et reprise absents. Exécuter absent parce que le mandat Git, les sources et une restriction sont encore indiqués. Ce n'est pas le gate READY.
- reprise-isolee-pre-effet, contrat READY v1 déjà tenté : « Reprendre la réalisation », pas de bouton de vérification READY.

## 7. Environnements

DEV : http://127.0.0.1:3100, PID 60262, SHA fba48593bf833f56b3cde65c22a455b3a23669ec, build 1WRL-RatOvmU6oAihedTQ, login 200.
Rollback immédiat : /Users/morris/Projects/sfia-dev-rollback-6ed8f3be/.next, build CwW1rWk3GvobGOQq5cp88, SHA 6ed8f3be. Le processus précédent 44438 a été arrêté. RECETTE non arrêtée.
RECETTE : PID 3712, SHA c37b3026, build SOI04SIZu7eLTtxuYaeT2. Contrat tctr_d95e2453 DRAFT. Travail cgw_0e0a5d66 révision 10 OPEN.
Version 0.0.0-dev. NO RELEASE. Schéma 032.

## 8. Diff 6ed8f3be..fba48593

```
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index 87d0f130..8ba1cfaf 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -1,3 +1,7 @@
+# As-built — 06/12/2026 — le contrat n'est plus certifié par le cycle cognitif
+
+La préparation enregistre un contrat. Elle ne force plus le travail en attente du Pilote. L'exécution relit la version et l'empreinte, pas la suffisance, le budget ni la révision cognitive. Les sources consultées pendant l'investigation ne sont pas devenues une nouvelle liste de dépendances. Le contrôle documentaire historique reste dans le code et n'est plus une condition d'exécution.
+
 # Arbitrage cible — 05/12/2026 — exclusivité cognitive de Nora et neutralité linguistique de Studio

 **VALIDATED IN CONTENT BY MORRIS.** Construction livrée après `89e6f207`. Voir [décision](../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md) et [cartographie et contrat technique](nora/cartographie-et-contrat-neutralite-linguistique-studio.md).
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index f511ec01..b0c7e0ca 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -1,4 +1,8 @@

+## Parcours d'exécution — 6 décembre 2026
+
+Nora prépare le contrat. Le Pilote le consulte et peut demander une correction dans la conversation. L'exécution part du bouton Exécuter et de la confirmation. Il n'y a plus d'étape « vérifier si le contrat est prêt » ni de reprise d'attente. Une version historique ne s'exécute pas. Une autorisation ne se reporte pas sur une version nouvelle.
+
 ## Retour dans le projet — 1er décembre 2026

 Le retour vers Nora ouvre la conversation déjà ouverte pour le projet. Le Pilote peut retirer la référence avant l'envoi. La suite corrective est un nouveau contrat de la même intervention. Elle ne reprend ni l'autorisation ni l'exécution précédentes. Une recommandation reste une recommandation.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index f2343e91..bb610c7e 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## Complément DEV — 06/12/2026 — parcours d'exécution sans qualification READY
+
+Parent `6ed8f3be`. Arbitrage Morris : le contrat est inspecté puis confirmé, il n'est plus certifié par un gate READY. Un DRAFT ou une version `NEEDS_REVISION` courante peut être exécutée après la pop-up. Les boutons « Vérifier si le contrat est prêt » et « Reprendre la qualification », ainsi que les routes `ready` et `resume-wait`, sortent du parcours. Le statut READY historique reste exécutable et n'est pas réécrit. L'applicabilité au point d'effet contrôle la version, l'empreinte, l'intervention, la décision humaine, les restrictions et la restitution. Une révision cognitive ultérieure ne retire pas un contrat inchangé. Une collection structurée partiellement invalide est écartée entière, les acquis antérieurs restent. Le résultat de préparation est une projection propriétaire, pas une phrase ajoutée à la prose de Nora. NO RELEASE. `0.0.0-dev`. N05 non reçu. RECETTE non modifiée.
+
 ## Complément DEV — 06/12/2026 — sortie structurée et verrou de reprise

 Parent local `af03c6fb`. Tour EquipLoans `tcmd_223f4ddb` : `PROVIDER_SCHEMA_OR_OUTPUT`, chemin `remainingWorkItems.1.status`, règle `invalid_value`, 36448/3880 jetons, aucun plafond. Une instruction technique de 1433 caractères était déjà captée et n'a pas été consolidée. Aucun contrat créé. Le statut hors contrat d'un item facultatif est écarté avant la validation, sans inventer de statut. La reprise d'attente prend le verrou de réalisation du projet avant de relire la version applicable. Tests de continuité PASS sur `sfia_next_e2e`. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note. N05 non reçu. RECETTE non modifiée.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index a43cf793..06230a9b 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Living Roadmap

+## Checkpoint courant — 06/12/2026 — parcours d'exécution simplifié, N05 non reçu
+
+Morris retire la qualification READY manuelle et la reprise d'attente du parcours nominal. Nora prépare un contrat consultable. Le Pilote l'examine, peut demander une correction, puis confirme l'exécution dans la pop-up. Studio transmet la version et l'empreinte exactes. Une conversation ultérieure ne retire pas un contrat inchangé. Les statuts READY historiques restent lisibles et exécutables, sans promotion automatique. N05 non reçu. N06 non autorisé. RECETTE non livrée. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
 ## Checkpoint courant — 06/12/2026 — N05 bloqué au gate READY, GO correctif A/B/C

 N04 reçu avec réserves, [PR #700 mergée](https://github.com/mcleland147/sfia-workspace/pull/700), main `48314eb3f66ce4df7d1b7736196da12d78991cce`, [CI post-merge SUCCESS](https://github.com/mcleland147/sfia-workspace/actions/runs/47629847657). RECETTE et DEV restent au candidat technique `c37b3026` (arbres runtime équivalents à main). N05 Procura : association Git PASS visuel ; préparation DRAFT PASS après clarification avec réserve ; inspection PASS visuel avec réserves ; N05-04 BLOCKED AT READY GATE. N06 NOT AUTHORIZED / NOT RUN, N07–N08 NOT RUN.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
index cc8d9d18..142886af 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Rapport de qualification N05 : préparation gouvernée d'une réalisation technique

+## Addendum courant — 06/12/2026 — simplification du parcours d'exécution
+
+Morris réoriente N05. Le gate READY, le bouton de vérification et la reprise d'attente ne sont plus des obligations du parcours. Le contrat DRAFT courant est consultable et exécutable après confirmation humaine. Les contrôles conservés au point d'effet sont l'identité, la version applicable, l'empreinte, l'intervention, la décision, les restrictions opposables et la restitution. La relecture cognitive de suffisance, de budget et de sources simplement consultées ne conditionne plus l'exécution. Aucune nouvelle liste de dépendances n'est créée. R12 : la projection `contractPreparation` porte le résultat enregistré ou le refus. R23 : une collection partiellement invalide est omise entière. R14 : le verrou de réalisation reste sur le versionnement et l'engagement. N05 non reçu.
+
 ## Addendum courant — 06/12/2026 — diagnostic READY et arbitrage Morris A/B/C

 Statut courant : **N05 BLOCKED AT READY GATE — DIAGNOSTIC ACCEPTED WITH RESERVES — CORRECTIVE ACTION AUTHORIZED**. Le checkpoint §7 antérieur est historique. N05 non reçu ; N06 NON AUTORISÉ. Sources : [handoff diagnostic](https://github.com/mcleland147/sfia-workspace/blob/61c060523194341cf0287f18378312ea03e84cd4/sfia-review-handoff/latest-chatgpt-review.md), revue ChatGPT du code main@48314eb3 et arbitrage Morris du 06/12. Aucun changement de données ou de code dans la présente consolidation documentaire.
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/[contractId]/ready/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/[contractId]/ready/route.ts
deleted file mode 100644
index f0b86f81..00000000
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/[contractId]/ready/route.ts
+++ /dev/null
@@ -1,47 +0,0 @@
-import { NextResponse } from "next/server";
-import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
-import { assessLostPilotWait } from "@/domains/execution/contract-pilot-wait";
-import { getTechnicalContract } from "@/domains/execution/technical-contract";
-import { requireStudioSession } from "@/domains/identity/session";
-import { isStudioError, studioErrorResponse } from "@/lib/http-errors";
-
-export async function POST(
-  _req: Request,
-  ctx: { params: Promise<{ projectId: string; contractId: string }> },
-) {
-  const { projectId, contractId } = await ctx.params;
-  try {
-    const session = await requireStudioSession();
-    // Body intentionally unused for authority: client preparationId / sufficiency flags ignored.
-    await _req.json().catch(() => ({}));
-    const existing = await getTechnicalContract({
-      pilotId: session.pilotId,
-      projectId,
-      contractId,
-    });
-    // CF-02 / CA-04: preparation linkage from persisted contract only.
-    const result = await qualifyTechnicalContractReadyServerSide({
-      pilotId: session.pilotId,
-      projectId,
-      contractId,
-      preparationId: existing.preparationId ?? undefined,
-    });
-    return NextResponse.json(result);
-  } catch (e) {
-    const mapped = studioErrorResponse(e);
-    const body: { error: string; errorCategory: string; message?: string; hint?: string; resumeAvailable?: boolean } =
-      { ...mapped.body };
-    if (isStudioError(e) && e.hint === "lost_pilot_wait") {
-      const session = await requireStudioSession().catch(() => null);
-      if (session) {
-        const assessed = await assessLostPilotWait({
-          pilotId: session.pilotId,
-          projectId,
-          contractId,
-        }).catch(() => null);
-        if (assessed?.available) body.resumeAvailable = true;
-      }
-    }
-    return NextResponse.json(body, { status: mapped.status });
-  }
-}
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/[contractId]/resume-wait/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/[contractId]/resume-wait/route.ts
deleted file mode 100644
index 38976882..00000000
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/[contractId]/resume-wait/route.ts
+++ /dev/null
@@ -1,23 +0,0 @@
-import { NextResponse } from "next/server";
-import { restoreLostPilotWaitForDraft } from "@/domains/execution/contract-pilot-wait";
-import { requireStudioSession } from "@/domains/identity/session";
-import { studioErrorResponse } from "@/lib/http-errors";
-
-export async function POST(
-  _req: Request,
-  ctx: { params: Promise<{ projectId: string; contractId: string }> },
-) {
-  try {
-    const session = await requireStudioSession();
-    const { projectId, contractId } = await ctx.params;
-    const result = await restoreLostPilotWaitForDraft({
-      pilotId: session.pilotId,
-      projectId,
-      contractId,
-    });
-    return NextResponse.json(result);
-  } catch (e) {
-    const mapped = studioErrorResponse(e);
-    return NextResponse.json(mapped.body, { status: mapped.status });
-  }
-}
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/route.ts
index 4a447a5b..d99ee697 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/route.ts
@@ -1,4 +1,5 @@
 import { NextResponse } from "next/server";
+import { contractStatusAdmitsExecution } from "@/domains/execution/contract-execution-admission";
 import { qualificationInspectionRef } from "@/domains/execution/mandate-applicability";
 import {
   createTechnicalContract,
@@ -44,7 +45,7 @@ export async function GET(req: Request, ctx: { params: Promise<{ projectId: stri
             readiness: item.readiness,
           }),
           currentApplicability: {
-            applicable: item.status === "READY" && !reason,
+            applicable: contractStatusAdmitsExecution(item.status) && !reason,
             reason,
           },
         };
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 253dc627..2cc3037f 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -20,6 +20,7 @@ import {
   resumablePreparedAttempt,
   type DecisionAttempt,
 } from "@/components/figma/realization-presentation";
+import { contractStatusAdmitsExecution } from "@/domains/execution/contract-execution-admission";
 import {
   type DossierComposerAttachment,
 } from "@/domains/conversation/dossier-composer-attachment";
@@ -1109,7 +1110,7 @@ export default function ProjectPage() {
       };
       setReadyContracts(
         (j.contracts ?? [])
-          .filter((c) => c.status === "READY")
+          .filter((c) => contractStatusAdmitsExecution(c.status))
           .map((c) => ({
             id: c.id,
             contractKey: c.contractKey,
@@ -1164,7 +1165,7 @@ export default function ProjectPage() {
       setContractInstructionExpanded(false);
       setReadyContracts(
         (j.contracts ?? [])
-          .filter((c) => c.status === "READY")
+          .filter((c) => contractStatusAdmitsExecution(c.status))
           .map((c) => ({
             id: c.id,
             contractKey: c.contractKey,
@@ -1207,7 +1208,7 @@ export default function ProjectPage() {
   }

   async function prepareTravailD6() {
-    if (!contractViewer || contractViewer.status !== "READY" || contractViewer.historical) return;
+    if (!contractViewer || !contractStatusAdmitsExecution(contractViewer.status ?? "") || contractViewer.historical) return;
     if (contractLaunchBlocked(contractViewer)) return;
     setTravailD6Busy(true);
     setStatus("");
@@ -3330,6 +3331,15 @@ export default function ProjectPage() {
         if (travailFocus === "contract" && prepared?.contractId) {
           void openContractViewer(prepared.contractId);
         }
+        const preparation = j.contractPreparation as
+          | { recorded?: boolean; reason?: string | null; version?: number | null }
+          | null
+          | undefined;
+        if (preparation && preparation.recorded === false) {
+          setStatusHint(preparation.reason || "Le contrat technique n'a pas été enregistré.");
+        } else if (preparation?.recorded && preparation.version) {
+          setStatusHint(`Contrat enregistré, version ${preparation.version}.`);
+        }
         const serverKind = (j.nextTurnKind as ThreadTurnKind | undefined) ?? "INCERTAIN";
         const independent = serverKind === "DIALOGUE_INDEPENDANT";
         const effectBlocked = Boolean(j.pendingEffectBlocked);
@@ -3970,7 +3980,7 @@ export default function ProjectPage() {
                   selectSurface("execution");
                 }}
                 onRequestExecute={
-                  contractViewer.status === "READY" &&
+                  contractStatusAdmitsExecution(contractViewer.status ?? "") &&
                   !contractViewer.historical &&
                   !contractLaunchBlocked(contractViewer) &&
                   (Boolean(
@@ -4019,7 +4029,7 @@ export default function ProjectPage() {
                   ),
                 )}
                 executeDisabled={
-                  travailD6Busy || contractViewer.status !== "READY"
+                  travailD6Busy || !contractStatusAdmitsExecution(contractViewer.status ?? "")
                 }
               />
             ) : viewer ? (
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 3ff4cdd0..dc0be1dd 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -7,6 +7,7 @@
  */

 import { useCallback, useEffect, useRef, useState } from "react";
+import { contractStatusAdmitsExecution } from "@/domains/execution/contract-execution-admission";
 import { ContractViewer, type ContractViewerModel } from "./ContractViewer";
 import { RealizationFollowup } from "./RealizationFollowup";
 import { mandateRestrictionsFromContract, projectRealizationFollowup, terminalBound, type FollowupAction } from "./realization-followup";
@@ -448,12 +449,6 @@ export function CursorRealizationSurface(props: {
     setStatusExact(exact && exact !== shown ? exact : "");
   }
   const [busy, setBusy] = useState(false);
-  const [readyFeedback, setReadyFeedback] = useState<{
-    contractId: string;
-    tone: "pending" | "success" | "refused" | "error" | "resumed";
-    message: string;
-    resumeAvailable?: boolean;
-  } | null>(null);
   const [pendingRequalify, setPendingRequalify] = useState<{
     attemptId: string;
     handoffId: string;
@@ -661,114 +656,6 @@ export function CursorRealizationSurface(props: {
     }
   }

-  function readyNotice(contractId: string) {
-    if (!readyFeedback || readyFeedback.contractId !== contractId) return null;
-    return (
-      <p
-        role="status"
-        data-testid="contract-ready-feedback"
-        data-tone={readyFeedback.tone}
-        className="fig-cv-meta"
-      >
-        {readyFeedback.message}
-      </p>
-    );
-  }
-
-  /** CF-02 — READY is a server-owned qualification act (not client sufficiency). */
-  async function qualifyReady(contract: ContractRow) {
-    setBusy(true);
-    setStatus("");
-    setStatusExact("");
-    setReadyFeedback({
-      contractId: contract.id,
-      tone: "pending",
-      message: "Vérification en cours pour cette version.",
-    });
-    try {
-      const res = await fetch(
-        `/api/projects/${props.projectId}/realization/contracts/${contract.id}/ready`,
-        {
-          method: "POST",
-          headers: { "Content-Type": "application/json" },
-          body: JSON.stringify({}),
-        },
-      );
-      const j = (await res.json().catch(() => ({}))) as {
-        status?: string;
-        error?: string;
-        message?: string;
-        resumeAvailable?: boolean;
-      };
-      if (!res.ok) {
-        const exact = (j.message ?? j.error ?? "").trim();
-        const technical = res.status >= 500 || !exact;
-        setReadyFeedback({
-          contractId: contract.id,
-          tone: technical ? "error" : "refused",
-          message: technical
-            ? "La vérification n'a pas abouti. Vous pouvez la relancer."
-            : exact,
-          resumeAvailable: j.resumeAvailable === true,
-        });
-        return;
-      }
-      setReadyFeedback({
-        contractId: contract.id,
-        tone: "success",
-        message:
-          "Le contrat est prêt à être réalisé. L'autorisation reste un geste distinct.",
-      });
-      await reload();
-    } catch {
-      setReadyFeedback({
-        contractId: contract.id,
-        tone: "error",
-        message: "La vérification n'a pas abouti. Vous pouvez la relancer.",
-      });
-    } finally {
-      setBusy(false);
-    }
-  }
-
-  async function resumeLostWait(contract: ContractRow) {
-    setBusy(true);
-    setReadyFeedback({
-      contractId: contract.id,
-      tone: "pending",
-      message: "Reprise de la qualification pour cette version.",
-    });
-    try {
-      const res = await fetch(
-        `/api/projects/${props.projectId}/realization/contracts/${contract.id}/resume-wait`,
-        { method: "POST" },
-      );
-      const j = (await res.json().catch(() => ({}))) as { message?: string; error?: string };
-      if (!res.ok) {
-        setReadyFeedback({
-          contractId: contract.id,
-          tone: "refused",
-          message: (j.message ?? j.error ?? "Reprise refusée").trim(),
-        });
-        return;
-      }
-      setReadyFeedback({
-        contractId: contract.id,
-        tone: "resumed",
-        message:
-          "L'attente du Pilote est rétablie sur cette version. Vous pouvez vérifier si le contrat est prêt. Cela n'autorise pas la réalisation.",
-      });
-      await reload();
-    } catch {
-      setReadyFeedback({
-        contractId: contract.id,
-        tone: "error",
-        message: "La reprise n'a pas abouti. Vous pouvez la relancer.",
-      });
-    } finally {
-      setBusy(false);
-    }
-  }

   async function prepareFromContract(contract: ContractRow) {
     setBusy(true);
@@ -1225,7 +1112,7 @@ export function CursorRealizationSurface(props: {
   const selectedExecutable =
     !!selectedContract &&
     !selectedResume &&
-    selectedContract.status === "READY" &&
+    contractStatusAdmitsExecution(selectedContract.status) &&
     !selectedIsHistorical &&
     !launchBlock &&
     selectedContract.currentApplicability?.applicable !== false &&
@@ -1237,7 +1124,7 @@ export function CursorRealizationSurface(props: {
   const resumeDecision =
     selectedResume &&
     selectedContract &&
-    selectedContract.status === "READY" &&
+    contractStatusAdmitsExecution(selectedContract.status) &&
     !selectedIsHistorical &&
     !launchBlock &&
     selectedContract.currentApplicability?.applicable !== false
@@ -1609,33 +1496,10 @@ export function CursorRealizationSurface(props: {
                   <button type="button" className="btn secondary" data-testid="execution-back-to-interventions" onClick={() => setInspection(false)}>
                     Retour aux interventions
                   </button>
-                  {!selectedIsHistorical &&
-                  (selectedContract.status === "DRAFT" || selectedContract.status === "NEEDS_REVISION") ? (
-                    <button
-                      type="button"
-                      className="btn secondary"
-                      data-testid={`contract-ready-${selectedContract.id}`}
-                      disabled={busy}
-                      onClick={() => void qualifyReady(selectedContract)}
-                    >
-                      Vérifier si le contrat est prêt
-                    </button>
-                  ) : null}
-                  {readyNotice(selectedContract.id)}
-                  {readyFeedback?.contractId === selectedContract.id &&
-                  readyFeedback.resumeAvailable === true &&
+                  {launchBlock &&
+                  selectedContract &&
+                  contractStatusAdmitsExecution(selectedContract.status) &&
                   !selectedIsHistorical ? (
-                    <button
-                      type="button"
-                      className="btn secondary"
-                      data-testid="contract-resume-wait"
-                      disabled={busy}
-                      onClick={() => void resumeLostWait(selectedContract)}
-                    >
-                      Reprendre la qualification
-                    </button>
-                  ) : null}
-                  {launchBlock && selectedContract?.status === "READY" && !selectedIsHistorical ? (
                     <p data-testid="execution-not-applicable">{launchBlock}</p>
                   ) : null}
                   {selectedExecutable ? (
@@ -2038,10 +1902,10 @@ export function CursorRealizationSurface(props: {
                       if (refused) {
                         return "Un refus a été enregistré. Cette version peut être proposée de nouveau.";
                       }
-                      if (selectedContract.status === "READY") {
-                        return "Le contrat est prêt. L'autorisation n'est pas encore donnée.";
+                      if (contractStatusAdmitsExecution(selectedContract.status)) {
+                        return "Le contrat peut être examiné. L'exécution demande une confirmation.";
                       }
-                      return "Le contrat n'est pas encore prêt à être réalisé.";
+                      return "Cette version ne peut pas être réalisée.";
                     })()}
                   </p>
                   <div className="fig-exec-filters">
@@ -2085,33 +1949,6 @@ export function CursorRealizationSurface(props: {
                         </button>
                       );
                     })()}
-                    {!selectedIsHistorical &&
-                    (selectedContract.status === "DRAFT" ||
-                      selectedContract.status === "NEEDS_REVISION") ? (
-                      <button
-                        type="button"
-                        className="btn secondary"
-                        data-testid={`contract-ready-${selectedContract.id}`}
-                        disabled={busy}
-                        onClick={() => void qualifyReady(selectedContract)}
-                      >
-                        Vérifier si le contrat est prêt
-                      </button>
-                    ) : null}
-                    {readyNotice(selectedContract.id)}
-                    {readyFeedback?.contractId === selectedContract.id &&
-                    readyFeedback.resumeAvailable === true &&
-                    !selectedIsHistorical ? (
-                      <button
-                        type="button"
-                        className="btn secondary"
-                        data-testid="contract-resume-wait"
-                        disabled={busy}
-                        onClick={() => void resumeLostWait(selectedContract)}
-                      >
-                        Reprendre la qualification
-                      </button>
-                    ) : null}
                   </div>
                 </section>
                 <section className="fig-exec-situation" data-testid="execution-attempts">
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index 9e4aad99..81ad5425 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -802,36 +802,7 @@ export async function bridgeNoraTurnToContractPreparation(
   }

   const boundWorkId = evaluated.cognitiveWorkId ?? input.workId ?? null;
-  let aligned: {
-    changed: boolean;
-    revision: number;
-    previousInterrupt: string | null;
-  } | null = null;
-  if (boundWorkId) {
-    const { alignDraftProductionWait } = await import(
-      "@/domains/execution/contract-pilot-wait"
-    );
-    aligned = await alignDraftProductionWait({
-      pilotId: input.pilotId,
-      preparationId: input.preparationId,
-      projectId: input.projectId,
-      workId: boundWorkId,
-    });
-    evaluated.cognitiveWorkId = boundWorkId;
-    evaluated.cognitiveRevision = aligned.revision;
-  }
-  const dropUnproducedWait = async () => {
-    if (!aligned?.changed || !boundWorkId) return;
-    const { revertUnproducedPilotWait } = await import(
-      "@/domains/execution/contract-pilot-wait"
-    );
-    await revertUnproducedPilotWait({
-      pilotId: input.pilotId,
-      workId: boundWorkId,
-      revision: aligned.revision,
-      previousInterrupt: aligned.previousInterrupt,
-    }).catch(() => false);
-  };
+  if (boundWorkId) evaluated.cognitiveWorkId = boundWorkId;

   try {
     const created = await prepareTechnicalContractFromNora({
@@ -868,7 +839,6 @@ export async function bridgeNoraTurnToContractPreparation(
       /* observational */
     }
     if (created.applicable === false) {
-      await dropUnproducedWait();
       return {
         intentDetected,
         correctiveIntent,
@@ -893,7 +863,6 @@ export async function bridgeNoraTurnToContractPreparation(
       cursorRedispatch: false,
     };
   } catch (e) {
-    await dropUnproducedWait();
     const msg = e instanceof Error ? e.message : "Préparation contrat refusée";
     try {
       await appendActivityEvent({
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index ea25d910..fea4714e 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -682,7 +682,7 @@ function retainValidLabeledItems(
   value: unknown,
   allowed: Set<string>,
 ): { items: unknown[] | null; dropped: boolean } {
-  if (!Array.isArray(value)) return { items: null, dropped: false };
+  if (!Array.isArray(value)) return { items: null, dropped: true };
   const items = value.filter((item) => {
     if (!item || typeof item !== "object" || Array.isArray(item)) return false;
     const status = (item as { status?: unknown }).status;
@@ -738,8 +738,7 @@ export function prepareLiveStructuredOutput(raw: unknown): {
     const kept = retainValidLabeledItems(record[key], allowed);
     if (!kept.dropped) continue;
     detachedCollections = true;
-    if (kept.items && kept.items.length > 0) record[key] = kept.items;
-    else delete record[key];
+    delete record[key];
   }
   const beforeProposal = record.documentProposal;
   const isolated = isolateInvalidDocumentProposal(record);
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index c91e1c3f..e03f82c9 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -898,6 +898,14 @@ export type TurnResult = {
     fingerprint: string;
     status: string;
   } | null;
+  /** Owner result of a requested contract preparation. Independent of Nora's prose. */
+  contractPreparation?: {
+    recorded: boolean;
+    contractId: string | null;
+    version: number | null;
+    status: string | null;
+    reason: string | null;
+  } | null;
   /** C17 — cognitive work filiation for continuity / READY. */
   cognitiveWork?: {
     workId: string;
@@ -1778,6 +1786,7 @@ export async function postUserMessageAndNora(

   let reply;
   let preparedContract: TurnResult["preparedContract"] = null;
+  let contractPreparation: TurnResult["contractPreparation"] = null;
   let cognitiveWorkMeta: TurnResult["cognitiveWork"] = null;
   try {
     // C1 — announce Nora work (ANNOUNCED ≠ OBSERVED). Best-effort; never blocks the turn.
@@ -2022,6 +2031,7 @@ export async function postUserMessageAndNora(
         // Hoisted for catch diagnostics (const inside try is invisible to catch).
         let structuredInstruction = "";
         let structuredCriteria: string[] = [];
+        let prepareRequested = false;
         try {
           const {
             bridgeNoraTurnToContractPreparation,
@@ -2032,6 +2042,7 @@ export async function postUserMessageAndNora(
           // structured fields only fill the admitted mission. They do not
           // authorize a DRAFT, including on a documentary turn.
           const wantsPrepare = contractPreparationAdmitted(reply.qualification);
+          prepareRequested = wantsPrepare;
           const admittedContract = reply.qualification
             ? admittedIntentByCapability(reply.qualification, "d7.prepare_cursor_contract")
             : undefined;
@@ -2154,15 +2165,18 @@ export async function postUserMessageAndNora(
               workBranch: production?.workBranch ?? null,
             });
             preparedContract = bridge.prepared;
-            if (wantsPrepare && !preparedContract) {
-              const reason =
-                bridge.blockedReason ??
-                turn.conductor.investigation.contractReadyBlockedReason ??
-                "La préparation n'a pas abouti.";
-              const note = `Le contrat technique n'a pas été enregistré. ${reason}`;
-              reply = {
-                ...reply,
-                content: `${reply.content.trimEnd()}\n\n${note}`,
+            if (wantsPrepare) {
+              const reason = preparedContract
+                ? null
+                : bridge.blockedReason ??
+                  turn.conductor.investigation.contractReadyBlockedReason ??
+                  "La préparation n'a pas abouti.";
+              contractPreparation = {
+                recorded: Boolean(preparedContract?.contractId),
+                contractId: preparedContract?.contractId ?? null,
+                version: preparedContract?.version ?? null,
+                status: preparedContract?.status ?? null,
+                reason,
               };
             }
             if (!preparedContract) {
@@ -2190,6 +2204,18 @@ export async function postUserMessageAndNora(
             }
           }
         } catch (bridgeErr) {
+          if (prepareRequested) {
+            contractPreparation = {
+              recorded: false,
+              contractId: null,
+              version: null,
+              status: null,
+              reason:
+                bridgeErr instanceof Error
+                  ? bridgeErr.message.slice(0, 400)
+                  : "Préparation du contrat interrompue.",
+            };
+          }
           // C18: never swallow silently — DRAFT failure must be observable.
           try {
             const { appendActivityEvent } = await import("./activity-projection");
@@ -5696,6 +5722,7 @@ export async function postUserMessageAndNora(
     requestId,
     turnCommandId: reserved.commandId,
     preparedContract,
+    contractPreparation,
     cognitiveWork: cognitiveWorkMeta,
     noraMode: reply.mode,
     status: turnStatus === "COMPLETE" ? reply.status : turnStatus,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/contract-execution-admission.ts b/projects/sfia-studio-next/web/src/domains/execution/contract-execution-admission.ts
new file mode 100644
index 00000000..49fb2568
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/execution/contract-execution-admission.ts
@@ -0,0 +1,4 @@
+/** A persisted contract the Pilot may inspect and confirm. READY stays a historical status, not a required step. */
+export function contractStatusAdmitsExecution(status: string): boolean {
+  return status === "DRAFT" || status === "NEEDS_REVISION" || status === "READY";
+}
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index ed94d97c..48c23e49 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -27,6 +27,7 @@ import {
 } from "./cursor-sdk-adapter";
 import { historicalPreEffectCorrelation, startupRefusalFromPhase } from "./cursor-pre-effect";
 import { isClaimActive, readClaim, releaseClaim, writeClaimInto } from "./claim-lease";
+import { contractStatusAdmitsExecution } from "./contract-execution-admission";
 import { continuityTestHooks, lockRealization } from "./realization-continuity";
 import { mergeAttemptProjection, type AttemptObservation } from "./attempt-observation";
 import { restrictIncomingContent } from "./handoff-integrity";
@@ -333,7 +334,10 @@ async function assertEngagementStillAuthorized(
   if (input.plan.qualificationRef && input.plan.qualificationRef !== freshRef) {
     throw new StudioError("REQUIRES_REQUALIFICATION", "La qualification a changé au point d'engagement");
   }
-  if (input.contract.fingerprint !== input.plan.contractFingerprint || input.contract.status !== "READY") {
+  if (
+    input.contract.fingerprint !== input.plan.contractFingerprint ||
+    !contractStatusAdmitsExecution(input.contract.status)
+  ) {
     throw new StudioError("REQUIRES_REQUALIFICATION", "Le contrat applicable a changé au point d'engagement");
   }
   if (input.contract.interventionId) {
@@ -486,10 +490,10 @@ export async function prepareCursorExecution(input: {
       .limit(1)
   )[0];
   if (!contract) throw new StudioError("NOT_FOUND", "Contrat technique introuvable");
-  if (contract.status !== "READY") {
+  if (!contractStatusAdmitsExecution(contract.status)) {
     throw new StudioError(
       "INVALID_REQUEST",
-      `Contrat non prêt pour tentative: ${contract.status}`,
+      `Contrat non exécutable: ${contract.status}`,
       { exposeMessage: true },
     );
   }
@@ -721,7 +725,7 @@ export async function prepareCursorExecution(input: {
     ) {
       throw new StudioError("CONFLICT", "Version historique — aucune tentative", { exposeMessage: true });
     }
-    if (fresh.status !== "READY" || fresh.fingerprint !== fingerprint) {
+    if (!contractStatusAdmitsExecution(fresh.status) || fresh.fingerprint !== fingerprint) {
       throw new StudioError("REQUIRES_REQUALIFICATION", "Contrat plus applicable à la préparation");
     }
     const freshRef = qualificationInspectionRef({
@@ -1016,8 +1020,8 @@ export async function authorizeCursorExecution(input: {
         { exposeMessage: true },
       );
     }
-    if (!contract || contract.status !== "READY") {
-      throw new StudioError("REQUIRES_REQUALIFICATION", "Contrat non READY au moment D6");
+    if (!contract || !contractStatusAdmitsExecution(contract.status)) {
+      throw new StudioError("REQUIRES_REQUALIFICATION", "Contrat non exécutable au moment de la confirmation");
     }
     if (contract.fingerprint !== row.fingerprint) {
       throw new StudioError("REQUIRES_REQUALIFICATION", "Contrat divergé depuis prepare");
@@ -1334,10 +1338,10 @@ export async function dispatchCursorExecution(input: {
       { exposeMessage: true },
     );
   }
-  if (contract.fingerprint !== row.fingerprint || contract.status !== "READY") {
+  if (contract.fingerprint !== row.fingerprint || !contractStatusAdmitsExecution(contract.status)) {
     throw new StudioError(
       "REQUIRES_REQUALIFICATION",
-      "Contrat modifié ou non READY depuis l'autorisation",
+      "Contrat modifié ou plus exécutable depuis l'autorisation",
       { exposeMessage: true },
     );
   }
@@ -1560,7 +1564,10 @@ export async function dispatchCursorExecution(input: {
         { exposeMessage: true },
       );
     }
-    if (freshContract.fingerprint !== plan.contractFingerprint || freshContract.status !== "READY") {
+    if (
+      freshContract.fingerprint !== plan.contractFingerprint ||
+      !contractStatusAdmitsExecution(freshContract.status)
+    ) {
       throw new StudioError(
         "REQUIRES_REQUALIFICATION",
         "Le contrat applicable a changé après le claim — aucun envoi",
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
index c09a6f53..2f0dff95 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
@@ -16,6 +16,7 @@ import {
   type EffectClaim,
 } from "./claim-lease";
 import { mergeAttemptProjection } from "./attempt-observation";
+import { contractStatusAdmitsExecution } from "./contract-execution-admission";
 import type { CursorLiveProjection } from "./types";
 import type { PreEffectRefusal } from "./cursor-pre-effect";

@@ -115,7 +116,7 @@ export async function claimCursorAttempt(
     )[0];
     if (
       !contract ||
-      contract.status !== "READY" ||
+      !contractStatusAdmitsExecution(contract.status) ||
       contract.fingerprint !== row.fingerprint ||
       latest?.version !== contract.version
     ) {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts b/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
index 3c29aae1..3e6da388 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
@@ -1,8 +1,8 @@
 /**
- * C19/C20 — current applicability of a READY technical mandate.
- * Historical READY status is preserved; effect paths must refuse when
- * cognitive filiation, investigation, or determining D4 dependencies
- * are no longer exact/current.
+ * Applicability of the contract the Pilot confirmed.
+ * The gate is the exact version, its fingerprint, and the technical
+ * protections at the effect point. A later cognitive revision does not
+ * retire an unchanged contract. Historical READY rows stay executable.
  */

 import { createHash } from "node:crypto";
@@ -11,7 +11,7 @@ import { db } from "@/db/client";
 import { documentRevisions, documents } from "@/db/schema";
 import { StudioError } from "@/lib/http-errors";

-/** Stable reference of the qualification the Pilot can inspect. A revision number alone is not enough. */
+/** Stable reference of the exact contract version the Pilot inspected. */
 export function qualificationInspectionRef(input: {
   contractId: string;
   version: number;
@@ -19,24 +19,14 @@ export function qualificationInspectionRef(input: {
   readinessJson?: string | null;
   readiness?: unknown;
 }): string {
-  let readiness: unknown = input.readiness;
-  if (readiness === undefined && input.readinessJson) {
-    try {
-      readiness = JSON.parse(input.readinessJson);
-    } catch {
-      readiness = null;
-    }
-  }
-  const proof = readRequalificationProof(readiness);
+  void input.readinessJson;
+  void input.readiness;
   return createHash("sha256")
     .update(
       JSON.stringify({
         contractId: input.contractId,
         version: input.version,
         fingerprint: input.fingerprint,
-        workId: proof?.workId ?? null,
-        originRevision: proof?.originRevision ?? null,
-        qualificationRevision: proof?.qualificationRevision ?? null,
       }),
     )
     .digest("hex");
@@ -60,16 +50,7 @@ export function readRequalificationProof(readiness: unknown): {
     workId: typeof proof.workId === "string" ? proof.workId : undefined,
   };
 }
-import {
-  evaluateGlobalResourceEnvelope,
-  getCognitiveWork,
-} from "@/domains/conversation/cognitive-work";
-import { loadInvestigationSnapshot } from "@/domains/conversation/investigation-persistence";
-import {
-  evaluateContractReadiness as evaluateInvestigation,
-  investigationAdmitsContractPreparation,
-  openCognitiveWorkAdmitsPreparation,
-} from "@/domains/conversation/investigation-state";
+import { contractStatusAdmitsExecution } from "./contract-execution-admission";
 import {
   getTechnicalContract,
   technicalContractFingerprint,
@@ -90,7 +71,7 @@ export type MandateApplicability = {
  * C20 — revalidate determining D4 dependencies without requiring a cognitive bump.
  * A newer AVAILABLE revision on a CONSULTED document invalidates the mandate.
  */
-async function assessDeterminingD4Dependencies(input: {
+export async function assessDeterminingD4Dependencies(input: {
   pilotId: string;
   preparationId: string;
   reader?: Pick<typeof db, "select">;
@@ -286,8 +267,8 @@ export async function assessTechnicalContractMandateApplicability(input: {
     contractId: input.contractId,
     reader: input.reader,
   });
-  if (row.status !== "READY") {
-    return { ok: false, reason: `Contrat non READY (${row.status})` };
+  if (!contractStatusAdmitsExecution(row.status)) {
+    return { ok: false, reason: `Contrat non exécutable (${row.status})` };
   }
   const recomputed = technicalContractFingerprint(row.body);
   if (recomputed !== row.fingerprint) {
@@ -303,136 +284,23 @@ export async function assessTechnicalContractMandateApplicability(input: {
   if (!current) {
     return { ok: false, reason: "Version historique — mandat non applicable" };
   }
-  const workId = row.cognitiveWorkId ?? null;
-  const boundRevision = row.cognitiveRevision;
-  if (!workId || boundRevision == null) {
-    return { ok: false, reason: "Filiation cognitive absente — mandat non applicable" };
-  }
-  const work = await getCognitiveWork({
-    pilotId: input.pilotId,
-    workId,
-    reader: input.reader,
-  });
-  if (work.projectId && work.projectId !== input.projectId) {
-    return { ok: false, reason: "Travail cognitif hors projet du contrat" };
-  }
-  if (work.revision !== boundRevision) {
-    const proof = readRequalificationProof(row.readiness);
-    const sameContent =
-      proof?.fingerprint === row.fingerprint &&
-      proof.originRevision === boundRevision &&
-      proof.qualificationRevision === work.revision &&
-      proof.workId === workId;
-    if (!sameContent) {
-      return {
-        ok: false,
-        reason: `Révision cognitive ${work.revision} ≠ provenance r${boundRevision} — mandat non réactivé`,
-      };
-    }
-  }
-  // C24: OPEN is admissible only when it is a human wait, and the investigation
-  // below is still contract-ready. Continuation and technical interruption are not.
-  const workAdmission = openCognitiveWorkAdmitsPreparation(
-    work.status,
-    work.interruptCause,
-  );
-  if (!workAdmission.ok) {
-    return { ok: false, reason: workAdmission.reason };
-  }
-  const envelope = evaluateGlobalResourceEnvelope(work.resources);
-  if (!envelope.ok) {
-    return { ok: false, reason: envelope.reason ?? "Budget cognitif global épuisé" };
-  }
-  const preparationId = input.preparationId ?? row.preparationId ?? null;
-  if (!preparationId) {
-    return { ok: false, reason: "preparationId requis pour applicabilité" };
-  }
-  const snap = await loadInvestigationSnapshot({
-    pilotId: input.pilotId,
-    preparationId,
-    intentFallback: row.body.title,
-    workId,
-    reader: input.reader,
-  });
-  if (!snap) {
-    return { ok: false, reason: "Investigation absente ou ambiguë" };
-  }
-  const inv = evaluateInvestigation(snap);
-  if (inv.cognitiveWorkId && inv.cognitiveWorkId !== workId) {
-    return { ok: false, reason: "Investigation d'un autre travail cognitif" };
-  }
-  const admission = investigationAdmitsContractPreparation(inv);
-  if (!admission.ok) {
-    return { ok: false, reason: admission.reason };
-  }
-  const consulted = inv.sources.filter(
-    (s) => s.coverage === "CONSULTED" || s.coverage === "VERIFIED",
-  );
-  if (consulted.length === 0) {
-    return { ok: false, reason: "Aucune source CONSULTED/VERIFIED actuelle" };
-  }
-  const degraded = inv.sources.some(
-    (s) =>
-      s.coverage === "STALE" ||
-      s.coverage === "DENIED" ||
-      s.coverage === "CONTRADICTORY",
-  );
-  if (degraded) {
-    return {
-      ok: false,
-      reason: "Source déterminante dégradée — mandat non applicable",
-    };
-  }
-
-  const d4 = await assessDeterminingD4Dependencies({
-    pilotId: input.pilotId,
-    preparationId,
-    reader: input.reader,
-    sources: inv.sources,
-  });
-  if (!d4.ok) return d4;
-
   return {
     ok: true,
     contractId: input.contractId,
-    workId,
-    revision: boundRevision,
+    workId: row.cognitiveWorkId ?? "",
+    revision: row.cognitiveRevision ?? 0,
     fingerprint: row.fingerprint,
   };
 }

-/** The human mandate must cite the qualification recorded for this exact content. */
-export function mandateCitesCurrentQualification(input: {
+/**
+ * The human act is bound by the contract fingerprint checked at authorize
+ * and at the effect point. A cognitive revision is not a second confirmation.
+ */
+export function mandateCitesCurrentQualification(_input: {
   readiness: unknown;
   effectConditions: string | null;
 }): { ok: true } | { ok: false; reason: string } {
-  const proof = readRequalificationProof(input.readiness);
-  if (proof?.qualificationRevision == null || proof.originRevision == null) return { ok: true };
-  if (proof.qualificationRevision === proof.originRevision) {
-    let cited: number | null = null;
-    try {
-      cited =
-        (JSON.parse(input.effectConditions || "null") as { qualificationRevision?: number } | null)
-          ?.qualificationRevision ?? null;
-    } catch {
-      cited = null;
-    }
-    if (cited != null && cited !== proof.qualificationRevision) {
-      return { ok: false, reason: "Mandat lié à une autre qualification" };
-    }
-    return { ok: true };
-  }
-  let cited: number | null = null;
-  try {
-    cited =
-      (JSON.parse(input.effectConditions || "null") as { qualificationRevision?: number } | null)
-        ?.qualificationRevision ?? null;
-  } catch {
-    cited = null;
-  }
-  if (cited !== proof.qualificationRevision) {
-    return { ok: false, reason: "Mandat antérieur à la requalification — nouvel acte requis" };
-  }
   return { ok: true };
 }

diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
index 8d0ce6e7..9d7299a0 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
@@ -379,17 +379,7 @@ describe("PostgreSQL contract confirmation, authority and attachment", () => {
     });
     await db
       .update(technicalContracts)
-      .set({
-        readinessJson: JSON.stringify({
-          ready: true,
-          cognitiveFiliation: {
-            originRevision: seeded.cognitiveRevision,
-            qualificationRevision: seeded.cognitiveRevision + 4,
-            fingerprint: contract.fingerprint,
-            workId: seeded.cognitiveWorkId,
-          },
-        }),
-      })
+      .set({ fingerprint: "empreinte-remplacee" })
       .where(eq(technicalContracts.id, contract.contractId));
     await expect(
       dispatchCursorExecution({
@@ -397,7 +387,7 @@ describe("PostgreSQL contract confirmation, authority and attachment", () => {
         projectId: seeded.projectId,
         attemptId: prepared.attemptId,
       }),
-    ).rejects.toThrow(/mandat/i);
+    ).rejects.toThrow(/modifié|empreinte|mandat/i);
     const before = (
       await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId))
     )[0]!;
@@ -447,17 +437,7 @@ describe("PostgreSQL contract confirmation, authority and attachment", () => {
     continuityTestHooks.afterClaimBeforeRecheck = async () => {
       await db
         .update(technicalContracts)
-        .set({
-          readinessJson: JSON.stringify({
-            ready: true,
-            cognitiveFiliation: {
-              originRevision: seeded.cognitiveRevision,
-              qualificationRevision: seeded.cognitiveRevision + 7,
-              fingerprint: second.fingerprint,
-              workId: seeded.cognitiveWorkId,
-            },
-          }),
-        })
+        .set({ fingerprint: "empreinte-pendant-claim" })
         .where(eq(technicalContracts.id, second.contractId));
     };
     await expect(
@@ -466,7 +446,7 @@ describe("PostgreSQL contract confirmation, authority and attachment", () => {
         projectId: seeded.projectId,
         attemptId: reserved.attemptId,
       }),
-    ).rejects.toThrow(/requalification|mandat/i);
+    ).rejects.toThrow(/modifié|empreinte|mandat|requalification/i);
     continuityTestHooks.afterClaimBeforeRecheck = null;
     const failed = (
       await db.select().from(effectAttempts).where(eq(effectAttempts.id, reserved.attemptId))
@@ -475,6 +455,10 @@ describe("PostgreSQL contract confirmation, authority and attachment", () => {
     expect(failed.resultJson).toContain("MANDATE_OBSOLETE_AFTER_CLAIM");
     expect(failed.resultJson).not.toContain("sendRequestedAt");
     expect(getScriptedRun(reserved.attemptId)).toBeNull();
+    await db
+      .update(technicalContracts)
+      .set({ fingerprint: second.fingerprint })
+      .where(eq(technicalContracts.id, second.contractId));

     const continued = await prepareCursorExecution({
       pilotId: seeded.pilotId,
@@ -570,23 +554,21 @@ describe("PostgreSQL contract confirmation, authority and attachment", () => {
         }),
       })
       .where(eq(technicalContracts.id, contract.contractId));
-    await expect(
-      authorizeCursorExecution({
-        pilotId: seeded.pilotId,
-        projectId: seeded.projectId,
-        attemptId: prepared.attemptId,
-        statement: "Oui sur une qualification qui n'est plus celle inspectée",
-        inspectedFingerprint: contract.fingerprint,
-        inspectedQualificationRef: inspectedRef,
-        confirmed: true,
-      }),
-    ).rejects.toThrow(/qualification a changé/);
+    const authorized = await authorizeCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+      statement: "Oui sur le contrat inspecté, malgré une révision cognitive",
+      inspectedFingerprint: contract.fingerprint,
+      inspectedQualificationRef: inspectedRef,
+      confirmed: true,
+    });
+    expect(authorized.decisionId).toBeTruthy();
     const row = (
       await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId))
     )[0]!;
-    expect(row.status).toBe("REQUIRES_REQUALIFICATION");
-    expect(row.decisionId).toBeNull();
-    expect(getScriptedRun(prepared.attemptId)).toBeNull();
+    expect(row.status === "AUTHORIZED" || row.status === "DISPATCHED").toBe(true);
+    expect(row.decisionId).toBeTruthy();
     const current = await getTechnicalContract({
       pilotId: seeded.pilotId,
       projectId: seeded.projectId,
@@ -598,17 +580,17 @@ describe("PostgreSQL contract confirmation, authority and attachment", () => {
       fingerprint: current.fingerprint,
       readiness: current.readiness,
     });
-    const again = await prepareCursorExecution({
-      pilotId: seeded.pilotId,
-      projectId: seeded.projectId,
-      contractId: contract.contractId,
-      correlationKey: newId("corr"),
-      workspaceKey: "default",
-      inspectedQualificationRef: currentRef,
-    });
-    expect(again.status).toBe("PREPARED");
-    expect(again.attemptId).not.toBe(prepared.attemptId);
-    expect(getScriptedRun(again.attemptId)).toBeNull();
+    expect(currentRef).toBe(inspectedRef);
+    await expect(
+      prepareCursorExecution({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        contractId: contract.contractId,
+        correlationKey: newId("corr"),
+        workspaceKey: "default",
+        inspectedQualificationRef: currentRef,
+      }),
+    ).rejects.toThrow(/seconde réalisation/);
   });

   it("closes a consultation without a human refusal and allows a new preparation", async () => {
@@ -734,7 +716,7 @@ describe("PostgreSQL contract confirmation, authority and attachment", () => {
       .update(cognitiveWorks)
       .set({ status: "OPEN", interruptCause: "CONTINUE" })
       .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
-    const refused = await assessTechnicalContractMandateApplicability(input);
-    expect(refused.ok).toBe(false);
+    const stillApplicable = await assessTechnicalContractMandateApplicability(input);
+    expect(stillApplicable.ok).toBe(true);
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/integration/realization-continuity-corrective.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/realization-continuity-corrective.pg.test.ts
index 3f9f4884..895f3a6c 100644
--- a/projects/sfia-studio-next/web/tests/integration/realization-continuity-corrective.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/realization-continuity-corrective.pg.test.ts
@@ -33,7 +33,6 @@ vi.mock("@/domains/identity/session", () => ({
 }));

 import { requireStudioSession } from "@/domains/identity/session";
-import { POST as postReady } from "@/app/api/projects/[projectId]/realization/contracts/[contractId]/ready/route";
 import { POST as postClose } from "@/app/api/projects/[projectId]/realization/interventions/[interventionId]/route";

 function body(instruction: string, title = "Réalisation"): TechnicalContractBody {
@@ -127,16 +126,14 @@ describe("realization continuity corrective", () => {
       cognitiveWorkId: seeded.cognitiveWorkId,
       cognitiveRevision: seeded.cognitiveRevision,
     });
-    vi.mocked(requireStudioSession).mockResolvedValue({
-      pilotId: seeded.pilotId,
-      displayName: "owner",
-      sessionId: "sess",
-      authMode: "dev-test-login",
-    });
-    const response = await postReady(new Request("http://127.0.0.1/ready", { method: "POST", body: "{}" }), {
-      params: Promise.resolve({ projectId: seeded.projectId, contractId: first.contractId }),
-    });
-    expect(response.status).toBeGreaterThanOrEqual(400);
+    await expect(
+      qualifyTechnicalContractReadyServerSide({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        contractId: first.contractId,
+        preparationId: seeded.preparationId,
+      }),
+    ).rejects.toBeTruthy();
     const after = await getTechnicalContract({
       pilotId: seeded.pilotId,
       projectId: seeded.projectId,
@@ -154,10 +151,12 @@ describe("realization continuity corrective", () => {
       cognitiveWorkId: seeded.cognitiveWorkId,
       cognitiveRevision: seeded.cognitiveRevision,
     });
-    const promoted = await postReady(new Request("http://127.0.0.1/ready", { method: "POST", body: "{}" }), {
-      params: Promise.resolve({ projectId: seeded.projectId, contractId: current.contractId }),
+    await qualifyTechnicalContractReadyServerSide({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: current.contractId,
+      preparationId: seeded.preparationId,
     });
-    expect(promoted.status).toBe(200);
     const ready = await getTechnicalContract({
       pilotId: seeded.pilotId,
       projectId: seeded.projectId,
@@ -676,16 +675,14 @@ describe("realization continuity corrective", () => {
       contractId: ready.contractId,
     });
     expect(readable.status).toBe("READY");
-    vi.mocked(requireStudioSession).mockResolvedValue({
-      pilotId: seeded.pilotId,
-      displayName: "owner",
-      sessionId: "sess",
-      authMode: "dev-test-login",
-    });
-    const refused = await postReady(new Request("http://127.0.0.1/ready", { method: "POST", body: "{}" }), {
-      params: Promise.resolve({ projectId: seeded.projectId, contractId: draft.contractId }),
-    });
-    expect(refused.status).toBeGreaterThanOrEqual(400);
+    await expect(
+      qualifyTechnicalContractReadyServerSide({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        contractId: draft.contractId,
+        preparationId: seeded.preparationId,
+      }),
+    ).rejects.toBeTruthy();
     const stillDraft = await getTechnicalContract({
       pilotId: seeded.pilotId,
       projectId: seeded.projectId,
diff --git a/projects/sfia-studio-next/web/tests/unit/cognitive-conduct-boundaries.test.ts b/projects/sfia-studio-next/web/tests/unit/cognitive-conduct-boundaries.test.ts
index 0576b4f2..9ca53afc 100644
--- a/projects/sfia-studio-next/web/tests/unit/cognitive-conduct-boundaries.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/cognitive-conduct-boundaries.test.ts
@@ -1146,13 +1146,13 @@ describe("finalization of continuation, termination and admission", () => {
     ).toBe("continue");
   });

-  it("F19 both effect consumers use the admission gate and the resource envelope", () => {
+  it("F19 execution admission does not reuse the cognitive wait, and the historical READY writer still does", () => {
     const root = new URL("../../src/domains/execution/", import.meta.url);
-    for (const file of ["mandate-applicability.ts", "technical-contract-server-ready.ts"]) {
-      const source = readFileSync(new URL(file, root), "utf8");
-      expect(source).toContain("investigationAdmitsContractPreparation");
-      expect(source).toContain("openCognitiveWorkAdmitsPreparation");
-      expect(source).toContain("evaluateGlobalResourceEnvelope");
-    }
+    const mandate = readFileSync(new URL("mandate-applicability.ts", root), "utf8");
+    expect(mandate).not.toContain("openCognitiveWorkAdmitsPreparation");
+    expect(mandate).not.toContain("evaluateGlobalResourceEnvelope");
+    const ready = readFileSync(new URL("technical-contract-server-ready.ts", root), "utf8");
+    expect(ready).toContain("openCognitiveWorkAdmitsPreparation");
+    expect(ready).toContain("evaluateGlobalResourceEnvelope");
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts b/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts
index ecbe1d65..c6d5b101 100644
--- a/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts
@@ -66,8 +66,7 @@ describe("technical save keeps the cause captured before claim", () => {
       ],
     });
     expect(prepared.adjusted).toBe(true);
-    const items = (prepared.value as { remainingWorkItems?: Array<{ id: string }> }).remainingWorkItems;
-    expect(items?.map((item) => item.id)).toEqual(["keep"]);
+    expect((prepared.value as { remainingWorkItems?: unknown }).remainingWorkItems).toBeUndefined();
     expect(NoraTurnQualificationLiveOutputSchema.safeParse(prepared.value).success).toBe(true);
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-contract-readiness.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-contract-readiness.test.ts
index 08fae350..3e4785f5 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-contract-readiness.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-contract-readiness.test.ts
@@ -115,7 +115,7 @@ describe("ML5 P1 — contract readiness + Nora brief distinction", () => {
     expect(contractConfirmationApplies({ ...base, confirmation: null }).ok).toBe(false);
   });

-  it("refuses an old mandate after the qualification revision changes", () => {
+  it("does not refuse a mandate because the cognitive revision moved", () => {
     const cited = mandateCitesCurrentQualification({
       readiness: {
         cognitiveFiliation: {
@@ -127,7 +127,7 @@ describe("ML5 P1 — contract readiness + Nora brief distinction", () => {
       },
       effectConditions: JSON.stringify({ fingerprint: "abc", qualificationRevision: 5 }),
     });
-    expect(cited.ok).toBe(false);
+    expect(cited.ok).toBe(true);
   });

   it("attached payload is technical brief, not Nora cognitive", () => {

```

## 9. Verdict

EXECUTION CONTRACT LIFECYCLE SIMPLIFIED — READY FOR CHATGPT REVIEW AND MORRIS DEV QA
Statut : READY WITH RESERVES

Réserves : la relecture D4 des sources consultées n'est plus une condition d'exécution et n'a pas été remplacée par une liste de dépendances ; le writer READY historique reste dans le code hors parcours ; la qualification naturelle Nora et le clic de confirmation n'ont pas été rejoués ; N05 non reçu ; N06 non autorisé.

Ne pas prononcer N05 ACCEPTED, RECETTE READY, READY FOR N06, READY FOR REAL, READY FOR MERGE, ML5 CLOSED, STABLE, ADOPTED.
