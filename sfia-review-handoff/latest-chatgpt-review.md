# Review Pack FULL — usage réel RECETTE sans gate de campagne

Date : 2026-12-06 18:31 CET
Cycle : 8 — Delivery / implémentation
Typologie : EVOL / CONFORMANCE / DEPLOY
Profil : Critical
Version : 0.0.0-dev
NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
N05 non reçu. N06–N08 NOT RUN. R5 IN PROGRESS. ML5 OPEN.

## Mandat

Décision Morris `34363bcb75be9b4c0d50b0988cab367a25706af1`.
Politique ENV-01 `5d5fa3e50b10060bf9161bac5d22e6650819c477` au commit `f9545e8c`.
Contrat d'architecture natif inchangé : `231922657a68c45b462f5e3f2d404fef9743076b`.

## Git

Branche : `fix/next-recette-operational-authority`
Base : `f9545e8c89163a4a2d91ec3dc254fe4494819ce4`
Candidat : `d73083369d622f2b01e1cd879d8fe8a784e7c33f`
Parent : `f9545e8c89163a4a2d91ec3dc254fe4494819ce4`
Main : `48314eb3f66ce4df7d1b7736196da12d78991cce`
Arbre dépôt : `d84c81d5e1e62faeac75691bcb35c9223f07377d`
Arbre web : `286e736147b037dec1036fac0aebd356e625e488`
Arbre web/src : `cbcf286a0ecf5c80526efc307adc7d47f0a9c5b6`
Push fast-forward. Aucun workflow CI observé sur la branche.
Aucun secret, dump ou `.next` publié.

https://github.com/mcleland147/sfia-workspace/commit/d73083369d622f2b01e1cd879d8fe8a784e7c33f

## Matrice

| Mécanisme | Sort |
|---|---|
| `evaluateRealQualificationGate` | SUPPRIMÉ. Plus aucun appel. |
| Lane DEV, dépôt Chantiers360 imposé, projet/contrat/tentative/identité/workspace de campagne | SUPPRIMÉS du parcours nominal |
| `SFIA_C5_QUALIFICATION_SDK` | SUPPRIMÉ. Une clé absente reste `CURSOR_SDK_UNAVAILABLE`. |
| Unicité artificielle d'une tentative de qualification | SUPPRIMÉE. Une seconde préparation est refusée seulement tant qu'une préparation du même contrat est ouverte. |
| Préflight MCP bloquant | SUPPRIMÉ. `mcpRequired` reste sur le plan. |
| `qualificationGate` historique | CONSERVÉ comme forme lisible. Les nouveaux plans ne l'écrivent pas. |
| `assertCurrentCursorAuthority` | CONSERVÉ |
| Version, empreinte, STOP, mode divergent, restitution | CONSERVÉS |
| Restriction de restitution au seul dépôt Chantiers360 | SUPPRIMÉE. Git REAL ou SCRIPTED reste exigé. |
| Nora LIVE et Git REAL | CONSERVÉS. Déjà configurés durablement. Pas d'enveloppe `SFIA_G_LIVE_API` au démarrage. |
| Authentification Cursor réelle | CONSERVÉE. Un refus de login reste une erreur technique. |

## Preuves

`npx tsc -p tsconfig.continuous-integration.json` : exit 0.
Tests : `ml5-c5-qualification-gate` unitaire et PostgreSQL, plus l'autorité contractuelle. 19 tests PASS sur `sfia_next_e2e`.
Une préparation LIVE sans variable C5 aboutit. L'envoi substitué transmet le contrat. Une annulation de consultation ne crée pas de décision d'exécution dans ces tests. Aucun appel fournisseur réel n'a été lancé depuis ce cycle.

## Runtime RECETTE

Avant : SHA `f1bdbc68`, build `LEYT1l8lHbAayxYWR85J5`, PID 34882.
Après : SHA `d7308336`, build `9wEaE4oJwCrvn1ofMhYSS`, PID 49313.
cwd : `/Users/morris/Projects/sfia-wt-next-recette-d7308336/projects/sfia-studio-next/web`
URL : http://127.0.0.1:3200
Login 200. Route contrat sans session 401.
Mode Cursor : LIVE. Git : provider real, mutations documentary. Nora : drapeaux LIVE déjà présents, sans latch de campagne.
Workspace durable : `/Users/morris/Projects/sfia-recette-cursor-workspaces`, présent, hors `/tmp` et hors arbre produit.
Ancienne racine `/tmp/sfia-ml5-recette-cursor-live-ws` laissée en place. Aucune tentative n'y était rattachée.

DEV inchangé : PID 18472, build `GjCl8X5La9zB_2Rgl2eFk`, port 3100, login 200.

## Procura

Avant et après : contrat `tctr_d95e2453` DRAFT version 1, empreinte préfixe `86aa7becb7e55989`, travail OPEN révision 10, 0 tentative, 6 décisions, 51 messages.
Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/ml5-20261206T173027Z-pre-d7308336-from-f1bdbc68.sql.gz`
Rollback build `f1bdbc68` : `/Users/morris/Projects/sfia-recette-rollback-f1bdbc68/.next`, `LEYT1l8lHbAayxYWR85J5`
Rollback historique `c37b3026` : `SOI04SIZu7eLTtxuYaeT2` toujours présent.

## Réserves

D4 reste ouverte. Le contrôle MCP n'est plus un gate Studio ; une indisponibilité réelle sera celle que Cursor restitue. Aucune exécution REAL n'a été lancée par l'intégrateur. La qualification naturelle N05 reste à Morris.

## Diff depuis f9545e8c

diff --git a/projects/sfia-studio-next/construction/as-built/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/as-built/ml5-as-built-cursor-realization.md
index 6042d226..4f275789 100644
--- a/projects/sfia-studio-next/construction/as-built/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/as-built/ml5-as-built-cursor-realization.md
@@ -1,6 +1,8 @@


-> **Écart courant — 06/12/2026.** [Décision Morris du 06/12/2026 — usage réel RECETTE](../../governance/decisions/2026-12-06-recette-usage-reel-et-frontiere-autorite.md). Le gate C5 décrit dans les sections historiques est toujours observé au SHA f1bdbc68 en RECETTE et bloque N05. La cible retire ses restrictions de campagne du parcours ordinaire, sans retirer les contrôles propriétaires. Ce document conserve l'as-built historique ; la cible n'est pas encore implémentée. Cursor devra synchroniser l'as-built sur preuves après réalisation.
+> **As-built — 06/12/2026.** Le parcours nominal ne consulte plus `evaluateRealQualificationGate` ni `SFIA_C5_QUALIFICATION_SDK`. Une préparation LIVE n'exige ni lane DEV, ni dépôt imposé, ni identité de campagne. Le préflight MCP ne bloque plus l'envoi. `assertCurrentCursorAuthority`, la version, l'empreinte, le STOP et le mode effectif restent. Les paragraphes historiques ci-dessous décrivent le gate retiré. Une absence réelle de clé SDK reste `CURSOR_SDK_UNAVAILABLE`.
+
+> **Écart historique — 06/12/2026, SHA f1bdbc68.** [Décision Morris du 06/12/2026 — usage réel RECETTE](../../governance/decisions/2026-12-06-recette-usage-reel-et-frontiere-autorite.md). Le gate C5 bloquait alors N05. Ce constat reste daté.

 ## Consultation et registre — correction C4, 2 décembre 2026

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index daa174fe..4426b223 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## Livraison RECETTE — 06/12/2026 — usage réel sans gate de campagne
+
+Base documentaire `f9545e8c`. Le SHA servi est le commit de cette note. Lane RECETTE uniquement. Schéma 032. Version `0.0.0-dev`. NO RELEASE. Le parcours Exécuter n'exige plus le gate C5 ni un préflight MCP. Nora LIVE et Git REAL restent sur leur configuration durable, sans enveloppe de campagne au démarrage. Racine workspace RECETTE dédiée, hors `/tmp` et hors arbre produit. DEV non reconstruit. N05 non reçu. N06 non autorisé.
+
 ## Complément DEV — 06/12/2026 — admission durable et fencing du contrat

 Parent `a97a9c57`. Objectif : persister l'opération canonique avant l'écriture, vérifier la propriété dans la transaction de version, et retrouver le contrat si le résultat terminal est perdu. Base `a97a9c57`. Le SHA servi est le commit de cette note. Lane DEV. Schéma 032. Version `0.0.0-dev`. NO RELEASE. L'opération est stockée sur la commande du tour, distincte de la qualification conversationnelle. Le verrou de propriété est pris avant le verrou de réalisation. Une perte de propriété dans cette transaction n'écrit rien. Une commande redevenue UNKNOWN après un contrat déjà commité restitue le même identifiant, la même version et la même empreinte. Une sortie finale rejetée laisse le tour UNKNOWN et conserve le contrat. `canonicalProductionFromExplicitFields` est retiré. L'investigation n'est pas évaluée pour cette écriture. Un contrat inchangé n'est annoncé que si son identité est établie. Réserve D4 ouverte : aucune nouvelle liste de dépendances, aucun effet REAL. N05 non reçu. RECETTE non modifiée. Rollback du build `d7_W6B2vH8gKBpVR0EacU` conservé avant compilation.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
index 6f2193cb..1770f758 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Rapport de qualification N05 : préparation gouvernée d'une réalisation technique

+## As-built — 06/12/2026 — gate C5 retiré du parcours nominal
+
+La préparation LIVE n'est plus refusée par LANE_NOT_DEV ni par les identifiants de campagne. La confirmation et l'annulation restent sans appel fournisseur. Le mandat, la version et l'empreinte restent au point d'effet. N05 n'est pas reçu par ce delivery. La qualification naturelle reprend avec Morris.
+
 ## Checkpoint prioritaire — 06/12/2026 — usage réel RECETTE et retrait des gates de campagne

 [Décision Morris du 06/12/2026 — usage réel RECETTE](../../governance/decisions/2026-12-06-recette-usage-reel-et-frontiere-autorite.md).
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 48c23e49..466a4c3e 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -15,13 +15,12 @@ import {
 import { insertHumanDecision } from "@/domains/decisions/service";
 import { StudioError } from "@/lib/http-errors";
 import { newId } from "@/lib/ids";
-import { assertCurrentCursorAuthority, evaluateRealQualificationGate } from "./cursor-authority";
+import { assertCurrentCursorAuthority } from "./cursor-authority";
 import { claimCursorAttempt, claimPreEffectResume, persistCursorOwnedResult, priorSendMayHaveOccurred } from "./cursor-claim";
 import {
   assertLiveCursorIdentityReady,
   dispatchCursorRun,
   readLocalSdkStoreObservation,
-  readObservedCursorIdentity,
   resolveCursorAdapterMode,
   stopCursorRun,
 } from "./cursor-sdk-adapter";
@@ -393,24 +392,8 @@ async function assertEngagementStillAuthorized(
     if (input.plan.effectProviderMode !== "LIVE" || resolved !== "LIVE") {
       throw new StudioError("INVALID_REQUEST", "Mode divergent au point d'engagement");
     }
-    const acceptance = JSON.parse(input.contract.acceptanceJson || "{}") as {
-      commonObligations?: { restitutionFormatText?: string | null };
-    };
-    const gate = evaluateRealQualificationGate({
-      projectId: input.projectId,
-      repositoryFullName: input.plan.gitScope?.repositoryFullName ?? null,
-      workspaceCwd: input.plan.workspaceCwd,
-      restitutionFormatText: acceptance.commonObligations?.restitutionFormatText ?? null,
-      contractId: input.plan.contractId,
-      contractFingerprint: input.plan.contractFingerprint,
-      attemptId: input.attemptId,
-      observedCursorIdentity: readObservedCursorIdentity(),
-      frozen: input.plan.qualificationGate ?? null,
-      requireFrozen: true,
-      stopRequested: input.stopRequested,
-    });
-    if (!gate.allowed) {
-      throw new StudioError("INVALID_REQUEST", `Qualification réelle fermée : ${gate.reasons.join(", ")}`);
+    if (input.stopRequested) {
+      throw new StudioError("INVALID_REQUEST", "STOP opposé — aucun appel fournisseur");
     }
   }
 }
@@ -576,47 +559,8 @@ export async function prepareCursorExecution(input: {
       );
     }
   }
-  // E12 / C8 A3 — MCP fail-closed: UNKNOWN blocks; SCRIPTED may simulate explicitly.
+  // MCP needs stay on the contract. Cursor reports a real absence. Studio does not inventory them first.
   const mcpRequired = input.mcpRequired ?? [];
-  if (mcpRequired.length > 0) {
-    const { assertMcpReadyForDispatch, checkRequiredMcpCapabilities } = await import(
-      "./mcp-capability-check"
-    );
-    const scriptedSimulation = mode === "SCRIPTED";
-    const mcpResults = checkRequiredMcpCapabilities(mcpRequired, process.env, {
-      scriptedSimulation,
-    });
-    const mcpGate = assertMcpReadyForDispatch(mcpResults, {
-      allowScriptedSimulation: scriptedSimulation,
-    });
-    if (!mcpGate.ok) {
-      throw new StudioError(
-        "INVALID_REQUEST",
-        `Préflight MCP refusé: ${mcpGate.reason}`,
-        { exposeMessage: true },
-      );
-    }
-  }
-  const liveGate = mode === "LIVE"
-    ? evaluateRealQualificationGate({
-        projectId: input.projectId,
-        repositoryFullName: gitScope?.repositoryFullName ?? null,
-        workspaceCwd: workspace.workspaceCwd,
-        restitutionFormatText: restitutionBody.acceptance?.commonObligations?.restitutionFormatText ?? null,
-        contractId: contract.id,
-        contractFingerprint: contract.fingerprint,
-        observedCursorIdentity: readObservedCursorIdentity(),
-        frozen: null,
-        requireFrozen: false,
-      })
-    : null;
-  if (mode === "LIVE" && !liveGate?.allowed) {
-    throw new StudioError(
-      "INVALID_REQUEST",
-      `Qualification réelle fermée : ${(liveGate?.reasons ?? ["QUALIFICATION_GATE_CLOSED"]).join(", ")}. Aucun appel fournisseur.`,
-      { exposeMessage: true },
-    );
-  }
   const modelId = (process.env.SFIA_CURSOR_MODEL_ID || "").trim() || undefined;
   const { qualificationInspectionRef } = await import("./mandate-applicability");
   const qualificationRef = qualificationInspectionRef({
@@ -645,7 +589,6 @@ export async function prepareCursorExecution(input: {
     workspaceCwd: workspace.workspaceCwd,
     workspaceKey: workspace.workspaceKey,
     effectProviderMode: mode,
-    ...(liveGate?.freeze ? { qualificationGate: liveGate.freeze } : {}),
     ...(modelId ? { modelId } : {}),
     gitScope,
     mcpRequired,
@@ -767,32 +710,6 @@ export async function prepareCursorExecution(input: {
       );
     }
     const attemptId = newId("efx");
-    if (mode === "LIVE" && plan.qualificationGate) {
-      const siblings = await tx
-        .select({ planJson: effectAttempts.planJson })
-        .from(effectAttempts)
-        .where(
-          and(
-            eq(effectAttempts.projectId, input.projectId),
-            eq(effectAttempts.kind, "CURSOR_EXECUTION"),
-          ),
-        );
-      for (const sibling of siblings) {
-        try {
-          const siblingPlan = JSON.parse(sibling.planJson) as CursorExecutionPlan;
-          if (siblingPlan.qualificationGate) {
-            throw new StudioError(
-              "CONFLICT",
-              "QUALIFICATION_ATTEMPT_ALREADY_BOUND — un seul engagement pour ce projet",
-              { exposeMessage: true },
-            );
-          }
-        } catch (error) {
-          if (error instanceof StudioError) throw error;
-        }
-      }
-      plan.qualificationGate = { ...plan.qualificationGate, attemptId };
-    }
     const now = new Date();
     await tx.insert(effectAttempts).values({
       id: attemptId,
@@ -1276,19 +1193,10 @@ export async function dispatchCursorExecution(input: {
     if (plan.effectProviderMode !== "LIVE" || resolvedMode !== "LIVE") {
       throw new StudioError("INVALID_REQUEST", "Mode divergent — aucun envoi fournisseur.", { exposeMessage: true });
     }
-    const gate = await realQualificationDecision({
-      projectId: input.projectId,
-      plan,
-      attemptId: row.id,
-      stopRequested: Boolean(live.stopRequestedAt),
-      requireFrozen: true,
-    });
-    if (!gate.allowed) {
-      throw new StudioError(
-        "INVALID_REQUEST",
-        `Qualification réelle fermée : ${gate.reasons.join(", ")}. Aucun appel fournisseur.`,
-        { exposeMessage: true },
-      );
+    if (live.stopRequestedAt) {
+      throw new StudioError("INVALID_REQUEST", "STOP opposé — aucun envoi fournisseur.", {
+        exposeMessage: true,
+      });
     }
   }
   if (plan.contractFingerprint !== row.fingerprint) {
@@ -1595,19 +1503,10 @@ export async function dispatchCursorExecution(input: {
       if (plan.effectProviderMode !== "LIVE" || resolvedAfterClaim !== "LIVE") {
         throw new StudioError("INVALID_REQUEST", "Mode divergent après le claim — aucun envoi", { exposeMessage: true });
       }
-      const gate = await realQualificationDecision({
-        projectId: input.projectId,
-        plan,
-        attemptId: row.id,
-        stopRequested: Boolean(parseLive(freshAttempt?.resultJson).stopRequestedAt),
-        requireFrozen: true,
-      });
-      if (!gate.allowed) {
-        throw new StudioError(
-          "INVALID_REQUEST",
-          `Qualification réelle fermée après le claim : ${gate.reasons.join(", ")}. Aucun appel fournisseur.`,
-          { exposeMessage: true },
-        );
+      if (Boolean(parseLive(freshAttempt?.resultJson).stopRequestedAt)) {
+        throw new StudioError("INVALID_REQUEST", "STOP opposé après le claim — aucun envoi", {
+          exposeMessage: true,
+        });
       }
       realEffectAuthorized = true;
     }
@@ -2043,25 +1942,6 @@ export async function requestStopCursorExecution(input: {
       stopObserved: false,
     };
   }
-  if (liveStop) {
-    const gate = await realQualificationDecision({
-      projectId: input.projectId,
-      plan,
-      attemptId: row.id,
-      stopRequested: false,
-      requireFrozen: true,
-    });
-    if (!gate.allowed) {
-      return {
-        attemptId: row.id,
-        status: row.status,
-        live,
-        limits: ["CURSOR_LIVE_STOP_FORBIDDEN", "STOP_REQUEST_PERSISTED_BEFORE_CALL"],
-        stopRequested: true as const,
-        stopObserved: false,
-      };
-    }
-  }
   const stop = await stopCursorRun({
     attemptId: row.id,
     agentId: live.agentId ?? null,
@@ -2418,14 +2298,7 @@ export async function reconcileCursorExecution(input: {
   }

   if (row.status === "DISPATCHED" && plan.effectProviderMode === "LIVE") {
-    const gate = await realQualificationDecision({
-      projectId: input.projectId,
-      plan,
-      attemptId: row.id,
-      stopRequested: false,
-      requireFrozen: true,
-    });
-    if (!gate.allowed || resolveCursorAdapterMode() !== "LIVE") {
+    if (!liveOwnerEffectPermitted({ plan, stopRequested: false }) || resolveCursorAdapterMode() !== "LIVE") {
       return {
         attemptId: row.id,
         status: row.status,
@@ -2493,13 +2366,27 @@ export async function reconcileCursorExecution(input: {
           : {}),
       };
       if (claim && isClaimActive(claim)) {
-        await persistCursorOwnedResult({
-          attemptId: row.id,
-          claimToken: claim.claimToken,
-          resultJson: JSON.stringify(payload),
-          status: "COMPLETED",
-          release: true,
-        });
+        try {
+          await persistCursorOwnedResult({
+            attemptId: row.id,
+            claimToken: claim.claimToken,
+            resultJson: JSON.stringify(payload),
+            status: "COMPLETED",
+            release: true,
+          });
+        } catch (error) {
+          if (!(error instanceof StudioError) || !error.message.includes("DISPATCHED perdu")) throw error;
+          const current = (
+            await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
+          )[0];
+          if (!current) throw error;
+          return {
+            attemptId: row.id,
+            status: current.status,
+            live: parseLive(current.resultJson),
+            limits: parseLive(current.resultJson).limits ?? [],
+          };
+        }
       } else {
         await db
           .update(effectAttempts)
@@ -2672,47 +2559,25 @@ export async function resumeAuthorizedAttemptsWithoutEffect(): Promise<{ resumed
   return { resumed, skipped };
 }

-async function realQualificationDecision(input: {
-  projectId: string;
-  plan: CursorExecutionPlan;
-  attemptId: string;
+/** LIVE transmission is allowed by the stored mode and an absent STOP. A campaign record is not required. */
+export function liveOwnerEffectPermitted(input: {
+  plan: Pick<CursorExecutionPlan, "effectProviderMode">;
   stopRequested: boolean;
-  requireFrozen: boolean;
-}) {
-  const contract = (
-    await db
-      .select({ acceptanceJson: technicalContracts.acceptanceJson })
-      .from(technicalContracts)
-      .where(eq(technicalContracts.id, input.plan.contractId))
-      .limit(1)
-  )[0];
-  const acceptance = JSON.parse(contract?.acceptanceJson || "{}") as {
-    commonObligations?: { restitutionFormatText?: string | null };
-  };
-  return evaluateRealQualificationGate({
-    projectId: input.projectId,
-    repositoryFullName: input.plan.gitScope?.repositoryFullName ?? null,
-    workspaceCwd: input.plan.workspaceCwd,
-    restitutionFormatText: acceptance.commonObligations?.restitutionFormatText ?? null,
-    contractId: input.plan.contractId,
-    contractFingerprint: input.plan.contractFingerprint,
-    attemptId: input.attemptId,
-    observedCursorIdentity: readObservedCursorIdentity(),
-    frozen: input.plan.qualificationGate ?? null,
-    requireFrozen: input.requireFrozen,
-    stopRequested: input.stopRequested,
-  });
+}): boolean {
+  return (
+    input.plan.effectProviderMode === "LIVE" &&
+    resolveCursorAdapterMode() === "LIVE" &&
+    !input.stopRequested
+  );
 }

 export async function realQualificationAllows(
   plan: CursorExecutionPlan,
-  projectId: string,
+  _projectId: string,
   stopRequested: boolean,
-  attemptId: string,
+  _attemptId: string,
 ): Promise<boolean> {
-  return (
-    await realQualificationDecision({ projectId, plan, attemptId, stopRequested, requireFrozen: true })
-  ).allowed;
+  return liveOwnerEffectPermitted({ plan, stopRequested });
 }

 /** HTTP projection. Internal callers keep the unfiltered service result. */
@@ -2731,7 +2596,7 @@ async function presentLiveForConsultation(
   live: CursorLiveProjection,
   includeContent: boolean,
 ): Promise<CursorLiveProjection> {
-  const reportAccess = live.tripleRestitution?.sdk.currentAccess;
+  const reportAccess = live.tripleRestitution?.sdk?.currentAccess;
   const reportDenied =
     reportAccess === "inaccessible" || reportAccess === "unidentified" || reportAccess === "not_collected";
   const guardedReport = !reportDenied && live.reportMarkdown
@@ -2774,6 +2639,10 @@ async function presentLiveForConsultation(
     const currentAccess = !declared ? "not_collected" as const : !repository ? "unidentified" as const : "inaccessible" as const;
     return {
       ...base,
+      reportMarkdown: null,
+      sdkOriginalReport: base.sdkOriginalReport
+        ? { ...base.sdkOriginalReport, originalText: null }
+        : base.sdkOriginalReport,
       tripleRestitution: {
         ...visibleTriple,
         handoffMarkdown: null,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts
index 949f823b..391a68f8 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts
@@ -1,4 +1,3 @@
-import { realpathSync } from "node:fs";
 import { and, eq } from "drizzle-orm";
 import { db } from "@/db/client";
 import { governanceRestrictions, humanDecisions } from "@/db/schema";
@@ -111,9 +110,10 @@ export async function assertCurrentCursorAuthority(
   return { decisionId: decision.id };
 }

-/** Morris designated this repository as the only C5 qualification sandbox. */
-export const C5_QUALIFICATION_REPOSITORY = "mcleland147/chantiers360";
-
+/**
+ * Shape still present on historical attempt plans.
+ * It is not consulted to authorize a new LIVE effect.
+ */
 export type QualificationGateRecord = {
   repository: string;
   projectId: string;
@@ -123,85 +123,3 @@ export type QualificationGateRecord = {
   cursorIdentity: string;
   attemptId: string;
 };
-
-/**
- * One qualification gate over the existing authority facts.
- * No single environment variable opens it. A Morris GO does not replace the Pilot's Oui,
- * which remains assertCurrentCursorAuthority. Historical plans have no frozen record.
- */
-export function evaluateRealQualificationGate(input: {
-  env?: NodeJS.ProcessEnv;
-  projectId: string;
-  repositoryFullName: string | null;
-  workspaceCwd: string;
-  restitutionFormatText: string | null;
-  contractId: string;
-  contractFingerprint: string;
-  attemptId?: string;
-  /** Identity read from the credential store. A non-empty environment value is not this proof. */
-  observedCursorIdentity?: string | null;
-  frozen: QualificationGateRecord | null;
-  requireFrozen: boolean;
-  stopRequested?: boolean;
-}): { allowed: boolean; reasons: string[]; freeze: QualificationGateRecord | null } {
-  const env = input.env ?? process.env;
-  const reasons: string[] = [];
-  const lane = (env.STUDIO_LANE || "").trim();
-  const gateRepository = (env.SFIA_C5_QUALIFICATION_GATE || "").trim();
-  const gateProjectId = (env.SFIA_C5_QUALIFICATION_PROJECT_ID || "").trim();
-  const gateContractId = (env.SFIA_C5_QUALIFICATION_CONTRACT_ID || "").trim();
-  const gateAttemptId = (env.SFIA_C5_QUALIFICATION_ATTEMPT_ID || "").trim();
-  const cursorIdentity = (env.SFIA_C5_CURSOR_IDENTITY || "").trim();
-  const observedIdentity = (input.observedCursorIdentity || "").trim();
-  const workspace = (env.SFIA_C5_QUALIFICATION_WORKSPACE || "").trim();
-  const attemptId = (input.attemptId || "").trim();
-  if (lane !== "DEV") reasons.push("LANE_NOT_DEV");
-  if (gateRepository !== C5_QUALIFICATION_REPOSITORY) reasons.push("QUALIFICATION_GATE_CLOSED");
-  if (!gateProjectId || gateProjectId !== input.projectId) reasons.push("QUALIFICATION_PROJECT_MISMATCH");
-  if (!gateContractId || gateContractId !== input.contractId) reasons.push("QUALIFICATION_CONTRACT_MISMATCH");
-  if (!observedIdentity) reasons.push("CURSOR_IDENTITY_UNOBSERVED");
-  if (!cursorIdentity || cursorIdentity !== observedIdentity) reasons.push("CURSOR_IDENTITY_UNQUALIFIED");
-  if (gateAttemptId && gateAttemptId !== attemptId) reasons.push("QUALIFICATION_ATTEMPT_MISMATCH");
-  if (input.repositoryFullName !== C5_QUALIFICATION_REPOSITORY) reasons.push("REPOSITORY_NOT_SANDBOX");
-  if (!input.restitutionFormatText?.trim()) reasons.push("RESTITUTION_FORMAT_NOT_FROZEN");
-  let workspaceReal: string | null = null;
-  if (!workspace) reasons.push("WORKSPACE_NOT_QUALIFIED");
-  else {
-    try {
-      workspaceReal = realpathSync(workspace);
-    } catch {
-      workspaceReal = null;
-    }
-    if (!workspaceReal || workspaceReal !== input.workspaceCwd) reasons.push("WORKSPACE_NOT_QUALIFIED");
-  }
-  if (input.stopRequested) reasons.push("STOP_OPPOSED");
-  const freeze: QualificationGateRecord | null =
-    reasons.length === 0 && cursorIdentity && workspaceReal
-      ? {
-          repository: C5_QUALIFICATION_REPOSITORY,
-          projectId: input.projectId,
-          contractId: input.contractId,
-          contractFingerprint: input.contractFingerprint,
-          workspaceCwd: workspaceReal,
-          cursorIdentity,
-          attemptId,
-        }
-      : null;
-  if (input.requireFrozen) {
-    const frozen = input.frozen;
-    if (!frozen) reasons.push("QUALIFICATION_GATE_NOT_FROZEN");
-    else if (
-      !freeze ||
-      frozen.repository !== freeze.repository ||
-      frozen.projectId !== freeze.projectId ||
-      frozen.contractId !== freeze.contractId ||
-      frozen.contractFingerprint !== freeze.contractFingerprint ||
-      frozen.workspaceCwd !== freeze.workspaceCwd ||
-      frozen.cursorIdentity !== freeze.cursorIdentity ||
-      frozen.attemptId !== freeze.attemptId
-    ) {
-      reasons.push("QUALIFICATION_GATE_DIVERGED");
-    }
-  }
-  return { allowed: reasons.length === 0, reasons, freeze };
-}
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
index 49eaf18e..0f1d1480 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
@@ -204,9 +204,21 @@ export function resolveCursorAdapterMode(
  * Resolve Cursor SDK API key: env first, then FileCredentialStore (~/.cursor/sdk/auth.json).
  * Never logs or returns the secret to callers beyond Agent.create.
  */
+let apiKeyResolverForTests: ((
+  env: NodeJS.ProcessEnv,
+) => Promise<{ apiKey: string | null; source: "ENV" | "FILE_CREDENTIAL_STORE" | "NONE" }>) | null = null;
+
+/** Test seam. Production resolves the env or the local credential store. */
+export function __setCursorApiKeyResolverForTests(
+  resolver: typeof apiKeyResolverForTests,
+): void {
+  apiKeyResolverForTests = resolver;
+}
+
 export async function resolveCursorApiKey(
   env: NodeJS.ProcessEnv = process.env,
 ): Promise<{ apiKey: string | null; source: "ENV" | "FILE_CREDENTIAL_STORE" | "NONE" }> {
+  if (apiKeyResolverForTests) return apiKeyResolverForTests(env);
   const { visualReferenceAllowed } = await import("@/lib/visual-reference-gate");
   if (visualReferenceAllowed(env)) return { apiKey: null, source: "NONE" };
   const fromEnv = (env.CURSOR_API_KEY || "").trim();
@@ -274,14 +286,6 @@ export async function observeLiveCursorRun(input: {
         limits: ["LIVE_PATH_SUBSTITUTED", "NOT_A_PROVIDER_PROOF", "OBSERVE_NO_RESEND"],
       };
     }
-    if ((process.env.SFIA_C5_QUALIFICATION_SDK || "").trim() !== "sdk") {
-      return {
-        terminalStatus: null,
-        lastActivitySummary: null,
-        resultText: null,
-        limits: ["LIVE_SDK_NOT_ARMED", "OBSERVE_NO_RESEND"],
-      };
-    }
   }
   const limits: string[] = ["LIVE_SDK", "OBSERVE_NO_RESEND"];
   try {
@@ -807,15 +811,7 @@ export async function dispatchCursorRun(
       limits,
     };
   }
-  if ((process.env.SFIA_C5_QUALIFICATION_SDK || "").trim() !== "sdk") {
-    throw phaseErrorForDispatchFailure({
-      error: new Error("LIVE_SDK_NOT_ARMED — aucun appel fournisseur"),
-      agentId: null,
-      runId: null,
-    });
-  }
-
-  // Armed SDK path. Reached only after the qualification gate. Tests substitute the boundary above.
+  // Owner-authorized LIVE path. Tests substitute the boundary above. A missing key stays a technical refusal.
   const keyResolved = await resolveCursorApiKey();
   if (!keyResolved.apiKey) {
     throw phaseErrorForDispatchFailure({
@@ -978,14 +974,6 @@ export async function stopCursorRun(input: {
           limits: ["LIVE_PATH_SUBSTITUTED", "CANCEL_IS_NOT_CONFIRMATION", "CANCEL_IS_NOT_ROLLBACK"],
         };
       }
-      if ((process.env.SFIA_C5_QUALIFICATION_SDK || "").trim() !== "sdk") {
-        return {
-          stopRequestedAt,
-          stopObservedAt: null,
-          terminalStatus: "unknown",
-          limits: ["LIVE_SDK_NOT_ARMED", "STOP_REQUEST_PERSISTED", "CANCEL_IS_NOT_ROLLBACK"],
-        };
-      }
       const keyResolved = await resolveCursorApiKey();
       if (!keyResolved.apiKey) {
         return {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
index 92dfa34b..58e8a1b7 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
@@ -285,8 +285,7 @@ export async function collectTripleRestitution(input: {
     const { realQualificationAllows } = await import("./cursor-attempt-service");
     const githubMode = resolveConfiguredEffectProviderMode();
     const allowed = await realQualificationAllows(plan, input.projectId, false, row.id);
-    const repository = plan.gitScope?.repositoryFullName ?? null;
-    if (!allowed || (githubMode === "REAL" && repository !== "mcleland147/chantiers360") || (githubMode !== "SCRIPTED" && githubMode !== "REAL")) {
+    if (!allowed || (githubMode !== "SCRIPTED" && githubMode !== "REAL")) {
       return { ...refused, reason: "CURSOR_OR_GITHUB_REAL_FORBIDDEN" };
     }
   } else if (plan.effectProviderMode !== "SCRIPTED" || resolveConfiguredEffectProviderMode() !== "SCRIPTED") {
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c5-qualification-gate.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c5-qualification-gate.pg.test.ts
index d38c9a16..802f8e1e 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c5-qualification-gate.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c5-qualification-gate.pg.test.ts
@@ -200,19 +200,21 @@ describe("C5 qualification gate", () => {
     __setCursorIdentityReaderForTests(() => "cursor-qualification");
   }

-  it("refuses a live preparation while the gate is closed", async () => {
+  it("prepares a live attempt without a campaign gate", async () => {
     const ready = await qualificationProject();
     process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
     delete process.env.SFIA_C5_QUALIFICATION_GATE;
-    await expect(
-      prepareCursorExecution({
-        pilotId: ready.seeded.pilotId,
-        projectId: ready.seeded.projectId,
-        contractId: ready.contract.id,
-        correlationKey: newId("corr"),
-        workspaceKey: "default",
-      }),
-    ).rejects.toThrow(/QUALIFICATION_GATE_CLOSED/);
+    delete process.env.SFIA_C5_QUALIFICATION_PROJECT_ID;
+    delete process.env.SFIA_C5_QUALIFICATION_CONTRACT_ID;
+    const prepared = await prepareCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      contractId: ready.contract.id,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    expect(prepared.status).toBe("PREPARED");
+    expect(prepared.plan.qualificationGate).toBeUndefined();
   });

   it("sends the integral contract once through the substitute when the gate is open", async () => {
@@ -366,9 +368,9 @@ describe("C5 qualification gate", () => {
     stopCursorLiveSupervisor(prepared.attemptId, "TEST");
   });

-  it("refuses another project and a second qualified attempt", async () => {
+  it("refuses a second preparatory attempt and allows another after release", async () => {
     const ready = await qualificationProject();
-    openGate(ready.seeded.projectId, ready.workspace.workspaceCwd, ready.contract.id);
+    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
     await prepareCursorExecution({
       pilotId: ready.seeded.pilotId,
       projectId: ready.seeded.projectId,
@@ -376,7 +378,6 @@ describe("C5 qualification gate", () => {
       correlationKey: newId("corr"),
       workspaceKey: "default",
     });
-    process.env.SFIA_C5_QUALIFICATION_PROJECT_ID = "prj_other";
     await expect(
       prepareCursorExecution({
         pilotId: ready.seeded.pilotId,
@@ -385,21 +386,19 @@ describe("C5 qualification gate", () => {
         correlationKey: newId("corr"),
         workspaceKey: "default",
       }),
-    ).rejects.toThrow(/QUALIFICATION_PROJECT_MISMATCH/);
-    process.env.SFIA_C5_QUALIFICATION_PROJECT_ID = ready.seeded.projectId;
+    ).rejects.toThrow(/préparatoire/);
     await db
       .update(effectAttempts)
       .set({ status: "CANCELLED" })
       .where(eq(effectAttempts.projectId, ready.seeded.projectId));
-    await expect(
-      prepareCursorExecution({
-        pilotId: ready.seeded.pilotId,
-        projectId: ready.seeded.projectId,
-        contractId: ready.contract.id,
-        correlationKey: newId("corr"),
-        workspaceKey: "default",
-      }),
-    ).rejects.toThrow(/QUALIFICATION_ATTEMPT_ALREADY_BOUND/);
+    const next = await prepareCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      contractId: ready.contract.id,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    expect(next.status).toBe("PREPARED");
   });

   it("hides a JSON secret from the stop response after revocation", async () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c5-qualification-gate.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c5-qualification-gate.test.ts
index 0dd9e464..23a148f9 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c5-qualification-gate.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c5-qualification-gate.test.ts
@@ -1,8 +1,9 @@
 import { createHash } from "node:crypto";
 import { afterEach, describe, expect, it } from "vitest";
-import { evaluateRealQualificationGate } from "@/domains/execution/cursor-authority";
+import { liveOwnerEffectPermitted } from "@/domains/execution/cursor-attempt-service";
 import {
   __resetScriptedCursorRunsForTests,
+  __setCursorApiKeyResolverForTests,
   __setLiveSdkBoundaryForTests,
   dispatchCursorRun,
 } from "@/domains/execution/cursor-sdk-adapter";
@@ -22,70 +23,12 @@ afterEach(() => {
   else process.env.SFIA_C5_QUALIFICATION_SDK = previous.sdk;
 });

-describe("C5 qualification gate", () => {
-  it("stays closed when only the provider mode is LIVE", () => {
-    const decision = evaluateRealQualificationGate({
-      env: { SFIA_CURSOR_EFFECT_MODE: "LIVE", STUDIO_LANE: "DEV" } as unknown as NodeJS.ProcessEnv,
-      projectId: "prj_qual",
-      repositoryFullName: "mcleland147/chantiers360",
-      workspaceCwd: "/tmp/unused",
-      restitutionFormatText: "format figé",
-      contractId: "ctr_new",
-      contractFingerprint: "fp",
-      frozen: null,
-      requireFrozen: false,
-    });
-    expect(decision.allowed).toBe(false);
-    expect(decision.reasons).toContain("QUALIFICATION_GATE_CLOSED");
-    expect(decision.reasons).toContain("CURSOR_IDENTITY_UNQUALIFIED");
-  });
-
-  it("refuses another repository, another project and a historical plan", () => {
-    const env = {
-      STUDIO_LANE: "DEV",
-      SFIA_C5_QUALIFICATION_GATE: "mcleland147/chantiers360",
-      SFIA_C5_QUALIFICATION_PROJECT_ID: "prj_qual",
-      SFIA_C5_CURSOR_IDENTITY: "cursor-identity",
-      SFIA_C5_QUALIFICATION_WORKSPACE: process.cwd(),
-    } as unknown as NodeJS.ProcessEnv;
-    const otherRepo = evaluateRealQualificationGate({
-      env,
-      projectId: "prj_qual",
-      repositoryFullName: "acme/docs-projet",
-      workspaceCwd: process.cwd(),
-      restitutionFormatText: "format figé",
-      contractId: "ctr_new",
-      contractFingerprint: "fp",
-      frozen: null,
-      requireFrozen: false,
-    });
-    expect(otherRepo.reasons).toContain("REPOSITORY_NOT_SANDBOX");
-    const otherProject = evaluateRealQualificationGate({
-      env,
-      projectId: "prj_other",
-      repositoryFullName: "mcleland147/chantiers360",
-      workspaceCwd: process.cwd(),
-      restitutionFormatText: "format figé",
-      contractId: "ctr_new",
-      contractFingerprint: "fp",
-      frozen: null,
-      requireFrozen: false,
-    });
-    expect(otherProject.reasons).toContain("QUALIFICATION_PROJECT_MISMATCH");
-    const historical = evaluateRealQualificationGate({
-      env,
-      projectId: "prj_qual",
-      repositoryFullName: "mcleland147/chantiers360",
-      workspaceCwd: process.cwd(),
-      restitutionFormatText: null,
-      contractId: "ctr_old",
-      contractFingerprint: "fp",
-      frozen: null,
-      requireFrozen: true,
-    });
-    expect(historical.allowed).toBe(false);
-    expect(historical.reasons).toContain("RESTITUTION_FORMAT_NOT_FROZEN");
-    expect(historical.reasons).toContain("QUALIFICATION_GATE_NOT_FROZEN");
+describe("owner LIVE boundary", () => {
+  it("allows a LIVE plan without a campaign record and refuses STOP or a scripted plan", () => {
+    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
+    expect(liveOwnerEffectPermitted({ plan: { effectProviderMode: "LIVE" }, stopRequested: false })).toBe(true);
+    expect(liveOwnerEffectPermitted({ plan: { effectProviderMode: "LIVE" }, stopRequested: true })).toBe(false);
+    expect(liveOwnerEffectPermitted({ plan: { effectProviderMode: "SCRIPTED" }, stopRequested: false })).toBe(false);
   });

   it("does not call the provider when the gate flag is absent", async () => {
@@ -185,10 +128,10 @@ describe("C5 qualification gate", () => {
     expect(sent.provenance).toBe("SUBSTITUTE");
   });

-  it("refuses an authorized live send when the SDK is not armed and no substitute is installed", async () => {
+  it("refuses an authorized live send when no key and no substitute are available", async () => {
     process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
-    delete process.env.SFIA_C5_QUALIFICATION_SDK;
     __setLiveSdkBoundaryForTests(null);
+    __setCursorApiKeyResolverForTests(async () => ({ apiKey: null, source: "NONE" }));
     await expect(
       dispatchCursorRun(
         {
@@ -203,6 +146,7 @@ describe("C5 qualification gate", () => {
         },
         "LIVE",
       ),
-    ).rejects.toThrow(/LIVE_SDK_NOT_ARMED/);
+    ).rejects.toThrow(/CURSOR_SDK_UNAVAILABLE/);
+    __setCursorApiKeyResolverForTests(null);
   });
 });
