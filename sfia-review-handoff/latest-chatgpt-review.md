# Review Pack — TRA-01 ensemble 2 — correctifs résiduels

Cycle 8. Critical. SEF v0.2. SFIA v2.6. Review Pack FULL. Mono-cycle.

Verdict :

LOCAL CANDIDATE READY — PROJECT PUBLICATION GATE PENDING.

Le GO de ce cycle construit et documente le candidat. Il ne renouvelle pas le GO de publication. La branche n'a pas été poussée. DEV reste le build déjà reçu par Morris.

TRA-01 ensemble 2 OPEN. Ensemble 3 NOT STARTED. N08 NOT RUN. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. NOT ADOPTED. Version 0.0.0-dev. Schéma 033.

## Git

HEAD distant `d6bb57353d37d23e7688d949441e0e6e84cd9eb1`.
Candidat local `e558643714aaefdb327cf8a0fe63e875dfa03182`.
Arbre web local `bf2e609a6224e18ddfbc70b4a0e0a0a0a35c1afc`.
Branche `feat/next-observability-finops`, ahead 1.
DEV servi inchangé : source `2ebe9c7ec2a4b38f0df1afe102f900aab227817c`, arbre `fc0cd01a0eea4a301ef64600c3f2c52d812f4db9`, BUILD `1h6RG4XpOvrNKDfa2gFVf`, http://127.0.0.1:3100, pid 59956.
RECETTE pid 39419.

## Corrections

Le producteur écrit `admittedModel` et `admittedEffort`. Le DTO public ne laissait passer que `modelAdmitted`. Ces quatre champs produit — proposé, admis, et leurs efforts — sont maintenant dans l'allowlist. Le composant affiche « Ressource admise » et « Effort admis ». « Modèle appliqué » reste non attesté s'il n'y a pas de `modelApplied`. Il n'est pas déduit.

En historique, la description d'une opération n'est plus retirée parce qu'elle servait de description au bandeau LIVE, qui n'est pas affiché. Les deux finalités de `tcmd_ba310e9c-363c-4988-8368-ab8d878fac84` restent distinctes. Leurs faits n'ont pas été modifiés.

Entre deux opérations, l'objectif attesté du tour reste le titre. « Nora poursuit son travail » ne remplace cet objectif. Un refus n'est pas présenté comme dernier résultat réussi.

Plus de huit sources s'ouvrent par « Afficher la suite ». Un appel d'outil sans statut ni couverture n'est plus enregistré comme réussi. Une source terminée ne clôt pas l'opération pendant le tour ; à l'historique, elle peut l'établir si toutes les sources enregistrées sont terminales.

`COMPLETE` est une fin de tour pour la durée. La clôture affichée est la date de l'objectif terminal, pas `updatedAt` du bail. Cette date est posée sur la projection du message au moment de la réponse et à la relecture.

Une page dégradée reste dégradée même si la page suivante est saine. Une continuation vide avec fin attestée termine la lecture sans effacer les faits.

## Preuves

R1 R2 R3 R4 R6 : DETERMINISTIC. `activity-labels.test.ts` et `activity-purpose.test.ts`, avec `thread-pending-turn-in-progress.test.ts` : 39 tests, exit 0.
R5 : le bouton « Afficher la suite » est dans `NoraLiveActivity`. Pas de parcours navigateur du candidat, parce qu'il n'est pas servi.
R7 : la projection immédiate et la relecture lisent la même clôture d'objectif. Pas observé dans le navigateur sur ce candidat.
R8 : `degraded` est mémorisé sur tout le drain. DETERMINISTIC par lecture du client. Timeout navigateur NOT EXERCISED.
R9 : le rendu précédemment reçu n'est pas recomposé. Anneau et historique extérieur inchangés dans ce delta.
R10 : les tests de reprise passent. Aucun POST ajouté.
R11 : NOT EXERCISED sur ce candidat. Le DEV servi n'a pas été remplacé.
LIVE NOT EXERCISED.

## Instruction ChatGPT

SOURCE 1 : handoff de ce cycle, commit et blob publiés.

SOURCE 2 : le distant `feat/next-observability-finops` est encore `d6bb57353d37d23e7688d949441e0e6e84cd9eb1`. Ce n'est pas le candidat. Le diff est la section suivante, `d6bb57353..e55864371`. DEV servi reste `2ebe9c7ec` / BUILD `1h6RG4XpOvrNKDfa2gFVf`.

Vérifier l'allowlist `admittedModel`, la conservation des descriptions en historique, `COMPLETE` dans les fins de tour, et l'absence de publication projet. Ne pas déclarer le DEV aligné sur ce correctif.

## Diff

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
index 433bb40b4..2b15c0f5b 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
@@ -405,6 +405,12 @@ Choix de conception proposés dans l'enveloppe fonctionnelle validée : enrichir

 Points à fermer au préflight technique : compatibilité réelle des schemas strict SDK avec une finalité optionnelle/null, identités producteur et contexte enfant, disponibilité des temps de début/fin du tour et des opérations, relation durable message/tour dans le sas, comportement de reprise/lecture tardive, couverture des effets et producteurs actifs, coûts des nouveaux faits et seuils de pagination ; oracle C1 préalable. Si le champ métier ne peut être fourni sans nouvelle génération, si une donnée exige une nouvelle table ou si une opération ne peut être attribuée honnêtement, préférer la limite explicite et soumettre uniquement l'arbitrage structurant nécessaire. Ne pas prétendre résoudre ces inconnues en documentation.

+## 23. As-built — correctifs résiduels, candidat local, 14/12/2026
+
+La section 22 reste le runtime DEV servi. Ce correctif n'y est pas encore déployé.
+
+Le détail public laisse passer `admittedModel` et `admittedEffort`, les noms réellement écrits par l'admission. L'historique garde la finalité de chaque opération. Entre deux opérations, l'objectif attesté du tour reste le titre. Plus de huit sources se poursuivent par « Afficher la suite ». Un résultat sans statut connu n'est plus une réussite. La durée terminale vient du fait d'objectif, pas de l'horodatage de bail. `COMPLETE` est reconnu comme fin de tour. Aucune invocation ajoutée. Le rendu accepté par Morris est conservé.
+
 ## 22. As-built — consolidation UX livrée sur DEV, 14/12/2026

 La section 21 décrit le candidat local non servi. Cette section est l'état livré.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
index 5d30313c3..97a83313a 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
@@ -18,7 +18,7 @@
 | Source consolidée | `32e9c79acb8e46af00a231175170e7f2b8bf2bb8` |
 | Arbre web consolidé | `5fab1ebff0a26ced34d85ce6741acc30ab7236c3` |
 | DEV | `http://127.0.0.1:3100` pid 27908 |
-| Activité LIVE | Livrée sur DEV. Source `2ebe9c7ec2a4b38f0df1afe102f900aab227817c`, arbre `fc0cd01a0eea4a301ef64600c3f2c52d812f4db9`, BUILD `1h6RG4XpOvrNKDfa2gFVf`. |
+| Activité LIVE | DEV servi inchangé : `2ebe9c7ec2a4b38f0df1afe102f900aab227817c`, BUILD `1h6RG4XpOvrNKDfa2gFVf`. Correctifs résiduels en candidat local, publication en attente de GO. |
 | Consommation et coûts | refonte NOT STARTED |
 | B1 / B2 | ouverts. L'instrumentation ne prouve pas le comportement cognitif. |
 | N08 | NOT RUN |
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index fce6eb5e1..cf9c01c45 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 14/12/2026 — correctifs résiduels, candidat local
+
+Le modèle admis redevient visible dans le détail public. L'historique conserve les finalités successives. La durée terminale s'appuie sur l'objectif clos, pas sur le bail. Candidat local, non poussé. DEV servi inchangé : source `2ebe9c7ec2a4b38f0df1afe102f900aab227817c`, BUILD `1h6RG4XpOvrNKDfa2gFVf`. RECETTE pid 39419. Aucune invocation. Schéma 033. Version `0.0.0-dev`. NO RELEASE. Ensemble 3 NOT STARTED. Réception Morris NOT PRONOUNCED.
+
 ## ÉTAT COURANT — 14/12/2026 — consolidation UX livrée sur DEV

 Le bandeau n'affiche qu'une fois la finalité courante. La chronologie garde les opérations précédentes. L'historique fermé, hors de la bulle, indique la durée et l'état du tour avant son ouverture. Source servie `2ebe9c7ec2a4b38f0df1afe102f900aab227817c`. Arbre web `fc0cd01a0eea4a301ef64600c3f2c52d812f4db9`. BUILD_ID `1h6RG4XpOvrNKDfa2gFVf`. DEV `http://127.0.0.1:3100`. Aucune invocation ajoutée. `stream: false`. Schéma 033. Version `0.0.0-dev`. NO RELEASE. RECETTE non modifiée. Tours Notion non modifiés. Réception Morris NOT PRONOUNCED.
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
index e77f5bf8d..1600fef84 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
@@ -68,6 +68,7 @@ export function ActivityChronology(props: {
   startedAt?: string | null;
   live?: boolean;
 }) {
+  const [shown, setShown] = useState<Record<string, number>>({});
   const view = projectActivityPresentation({
     active: Boolean(props.live),
     startedAt: props.startedAt,
@@ -91,13 +92,28 @@ export function ActivityChronology(props: {
                 ) : null}
                 {step.details.length > 0 ? (
                   <ul className="fig-nora-activity-step-sources">
-                    {step.details.slice(0, 8).map((detail) => (
+                    {step.details.slice(0, shown[step.key] ?? 8).map((detail) => (
                       <li key={detail.key}>
                         <span className="fig-nora-activity-coverage">{coverageLabel(detail.coverage)}</span>
                         {detail.title}
                       </li>
                     ))}
-                    {step.details.length > 8 ? <li>{step.details.length - 8} sources suivantes</li> : null}
+                    {step.details.length > (shown[step.key] ?? 8) ? (
+                      <li>
+                        <button
+                          type="button"
+                          className="fig-nora-live-activity-more"
+                          onClick={() =>
+                            setShown((current) => ({
+                              ...current,
+                              [step.key]: (current[step.key] ?? 8) + 8,
+                            }))
+                          }
+                        >
+                          Afficher la suite ({step.details.length - (shown[step.key] ?? 8)})
+                        </button>
+                      </li>
+                    ) : null}
                   </ul>
                 ) : null}
               </span>
@@ -111,10 +127,10 @@ export function ActivityChronology(props: {
             <p><span>Ressource proposée</span><span>{view.resources.proposedModel}</span></p>
           ) : null}
           {view.resources.admittedModel ? (
-            <p>
-              <span>Ressource admise</span>
-              <span>{[view.resources.admittedModel, view.resources.effortLabel].filter(Boolean).join(" · ")}</span>
-            </p>
+            <p><span>Ressource admise</span><span>{view.resources.admittedModel}</span></p>
+          ) : null}
+          {view.resources.effortLabel ? (
+            <p><span>Effort admis</span><span>{view.resources.effortLabel}</span></p>
           ) : null}
           {view.resources.requestedModel ? (
             <p><span>Ressource demandée</span><span>{view.resources.requestedModel}</span></p>
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-client.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-client.ts
index 5b5fb1b96..686510d93 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-client.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-client.ts
@@ -73,6 +73,7 @@ export async function drainActivityPages(
   let closedAt: string | null = null;
   let turnStatus: string | null = null;
   let turnCommandId: string | null = null;
+  let degraded = false;
   for (let page = 0; page < 40; page += 1) {
     let body: ActivityClientPage | null = null;
     try {
@@ -87,11 +88,12 @@ export async function drainActivityPages(
     closedAt = body.closedAt ?? closedAt;
     turnStatus = typeof body.turnStatus === "string" ? body.turnStatus : turnStatus;
     turnCommandId = body.turnCommandId ?? turnCommandId;
+    if (body.degraded === true) degraded = true;
     const batch = body.events ?? [];
     if (batch.length === 0 && after > 0) {
       return {
         events,
-        complete: body.hasMore !== true && body.degraded !== true,
+        complete: body.hasMore !== true && !degraded,
         startedAt,
         closedAt,
         turnStatus,
@@ -102,7 +104,7 @@ export async function drainActivityPages(
     if (body.hasMore !== true || body.nextAfterSequence == null) {
       return {
         events,
-        complete: body.hasMore !== true && body.degraded !== true,
+        complete: body.hasMore !== true && !degraded,
         startedAt,
         closedAt,
         turnStatus,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index e9d11fc38..7a9901de4 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -897,12 +897,12 @@ const TOOL_STEP_LABEL: Record<string, string> = {
 };

 const EFFORT_LABEL: Record<string, string> = {
-  none: "Sans effort de raisonnement",
-  low: "Effort faible",
-  medium: "Effort moyen",
-  high: "Effort élevé",
-  xhigh: "Effort élevé",
-  max: "Effort maximal",
+  none: "aucun",
+  low: "faible",
+  medium: "moyen",
+  high: "élevé",
+  xhigh: "élevé",
+  max: "maximal",
 };

 export type ActivityPresentationStep = {
@@ -1011,9 +1011,6 @@ export function projectActivityPresentation(input: {
           coverage: detailString(event.detail, "coverage") || (event.status || "OBSERVED").toUpperCase(),
           kind: "SOURCE",
         });
-        if (!events.some((later) => (later.phase || "").toLowerCase() === "nora.operation.settled" && detailString(later.detail, "operationId") === operationId)) {
-          step.state = foldedSourceState(step.details.map((detail) => detail.coverage));
-        }
         continue;
       }
       const description = purpose && purpose !== operationTitle && purpose !== shortTitle ? purpose : null;
@@ -1049,9 +1046,14 @@ export function projectActivityPresentation(input: {
     } else if (currentPurpose) {
       title = currentPurpose;
     }
+  } else if (input.active && orientation) {
+    title = orientation;
+    const lastDone = [...steps].reverse().find((step) => step.state === "done");
+    description = lastDone ? `Dernier résultat : ${lastDone.title}` : null;
   } else if (input.active && steps.length > 0) {
     title = "Nora poursuit son travail";
-    description = latestOperation ? `Dernier résultat : ${latestOperation.title}` : null;
+    const lastDone = [...steps].reverse().find((step) => step.state === "done");
+    description = lastDone ? `Dernier résultat : ${lastDone.title}` : null;
   } else if (!input.active && orientation) {
     title = orientation;
     description = currentPurpose && currentPurpose !== orientation ? currentPurpose : null;
@@ -1059,13 +1061,21 @@ export function projectActivityPresentation(input: {

   if (!input.active) {
     for (const step of steps) {
-      if (step.state === "current") step.state = "idle";
+      if (step.state !== "current") continue;
+      const folded = foldedSourceState(step.details.map((detail) => detail.coverage));
+      step.state = step.details.length > 0 && folded !== "current" ? folded : "idle";
     }
   }

   const visible = steps.map((step) => ({
     ...step,
-    description: step.description && step.description !== title && step.description !== description ? step.description : null,
+    description: input.active
+      ? step.description && step.description !== title && step.description !== description
+        ? step.description
+        : null
+      : step.description && step.description !== step.title
+        ? step.description
+        : null,
   }));

   const sources = buildActivitySources(events.map((event) => ({ ...event, nature: event.nature || "" })));
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
index 9e534819c..6e5f67a1b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
@@ -207,6 +207,10 @@ const PUBLIC_DETAIL_KEYS = [
   "modelRequested",
   "modelAdmitted",
   "modelApplied",
+  "proposedModel",
+  "proposedEffort",
+  "admittedModel",
+  "admittedEffort",
   "effort",
   "parentMissionId",
   "recovered",
@@ -214,6 +218,7 @@ const PUBLIC_DETAIL_KEYS = [
 ] as const;

 const TERMINAL_TURN = new Set([
+  "COMPLETE",
   "COMPLETED",
   "FAILED",
   "INTERRUPTED",
@@ -402,5 +407,30 @@ export async function listActivityEvents(input: {
   };
 }

+/** Owner close of a turn: the terminal objective fact, not the lease timestamp. */
+export async function terminalObjectiveCloses(turnIds: string[]): Promise<Map<string, string>> {
+  if (turnIds.length === 0) return new Map();
+  const rows = await db
+    .select({
+      turnCommandId: noraActivityEvents.turnCommandId,
+      createdAt: noraActivityEvents.createdAt,
+    })
+    .from(noraActivityEvents)
+    .where(
+      and(
+        inArray(noraActivityEvents.turnCommandId, turnIds),
+        eq(noraActivityEvents.phase, "nora.objective"),
+        inArray(noraActivityEvents.status, ["COMPLETED", "FAILED", "LIMITED", "UNKNOWN"]),
+      ),
+    );
+  const closes = new Map<string, string>();
+  for (const row of rows) {
+    const iso = row.createdAt.toISOString();
+    const previous = closes.get(row.turnCommandId);
+    if (!previous || iso > previous) closes.set(row.turnCommandId, iso);
+  }
+  return closes;
+}
+
 /** Compact projection for UI — delegated to product labels (no SDK dumps). */
 export { compactActivitySummary, projectActivityLabel, buildActivitySteps } from "./activity-labels";
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-purpose.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-purpose.ts
index 1e0455dd6..6fc241290 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-purpose.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-purpose.ts
@@ -81,23 +81,31 @@ export function normalizeActivityTitle(value: unknown): string | null {
   return normalizeActivityText(value, TITLE_MAX);
 }

-function settlementStatus(result: unknown): "COMPLETED" | "FAILED" | "LIMITED" {
-  if (!result || typeof result !== "object") return "COMPLETED";
+function settlementStatus(result: unknown): "COMPLETED" | "FAILED" | "LIMITED" | "UNKNOWN" {
+  if (typeof result === "string") return result.trim() ? "COMPLETED" : "UNKNOWN";
+  if (!result || typeof result !== "object") return "UNKNOWN";
   const record = result as { status?: unknown; coverage?: unknown };
   const status = typeof record.status === "string" ? record.status.toUpperCase() : "";
   const coverage = typeof record.coverage === "string" ? record.coverage.toUpperCase() : "";
   if (status === "DENIED" || status === "FAILED" || coverage === "DENIED" || coverage === "FAILED") {
     return "FAILED";
   }
-  if (status === "LIMITED" || coverage === "PARTIAL" || coverage === "STALE" || coverage === "LIMITED") {
-    return "LIMITED";
+  if (status === "LIMITED" || status === "UNKNOWN" || coverage === "PARTIAL" || coverage === "STALE" || coverage === "LIMITED") {
+    return status === "UNKNOWN" && !coverage ? "UNKNOWN" : "LIMITED";
   }
-  return "COMPLETED";
+  if (
+    status === "COMPLETED" || status === "COMPLETE" || status === "OK" || status === "SUCCESS" ||
+    coverage === "CONSULTED" || coverage === "COMPLETE" || coverage === "VERIFIED"
+  ) {
+    return "COMPLETED";
+  }
+  if (!status && !coverage) return "UNKNOWN";
+  return "UNKNOWN";
 }

 async function recordSettlement(
   frame: OperationFrame,
-  status: "COMPLETED" | "FAILED" | "LIMITED",
+  status: "COMPLETED" | "FAILED" | "LIMITED" | "UNKNOWN",
 ): Promise<void> {
   const observation = observationStore.getStore();
   if (!observation) return;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 6fe3b69ac..397ccdd22 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -534,7 +534,6 @@ export async function listMessages(pilotId: string, preparationId: string) {
       assistantMessageId: conversationTurnCommands.assistantMessageId,
       status: conversationTurnCommands.status,
       createdAt: conversationTurnCommands.createdAt,
-      updatedAt: conversationTurnCommands.updatedAt,
     })
     .from(conversationTurnCommands)
     .where(eq(conversationTurnCommands.conversationId, ctx.conversation.id));
@@ -543,6 +542,8 @@ export async function listMessages(pilotId: string, preparationId: string) {
       .filter((turn) => turn.assistantMessageId)
       .map((turn) => [turn.assistantMessageId as string, turn]),
   );
+  const { terminalObjectiveCloses: messageObjectiveCloses } = await import("./activity-projection");
+  const messageCloses = await messageObjectiveCloses([...turnByAssistant.values()].map((turn) => turn.id));
   // E07 — project technical mission dumps as métier text (no DB rewrite).
   const hidden = await withheldDerivedStatements(pilotId, preparationId);
   const masked = await withheldAssistantMessageIds(pilotId, ctx.conversation.id);
@@ -553,7 +554,7 @@ export async function listMessages(pilotId: string, preparationId: string) {
       activityStartedAt: turn ? turn.createdAt.toISOString() : null,
       activityClosedAt:
         turn && ["COMPLETE", "FAILED", "INTERRUPTED", "CANCELLED"].includes(turn.status)
-          ? turn.updatedAt.toISOString()
+          ? messageCloses.get(turn.id) ?? null
           : null,
       turnStatus: turn?.status ?? null,
     };
@@ -740,7 +741,6 @@ export async function listTurnProjections(pilotId: string, preparationId: string
       assistantMessageId: conversationTurnCommands.assistantMessageId,
       status: conversationTurnCommands.status,
       createdAt: conversationTurnCommands.createdAt,
-      updatedAt: conversationTurnCommands.updatedAt,
       resultJson: conversationTurnCommands.resultJson,
     })
     .from(conversationTurnCommands)
@@ -750,6 +750,8 @@ export async function listTurnProjections(pilotId: string, preparationId: string
         eq(conversationTurnCommands.ownerPilotId, pilotId),
       ),
     );
+  const { terminalObjectiveCloses } = await import("./activity-projection");
+  const objectiveCloseByTurn = await terminalObjectiveCloses(rows.map((row) => row.id));
   const out = [];
   for (const row of rows) {
     if (!row.assistantMessageId || !row.resultJson) continue;
@@ -789,7 +791,7 @@ export async function listTurnProjections(pilotId: string, preparationId: string
       status: proj.status || row.status,
       activityStartedAt: row.createdAt.toISOString(),
       activityClosedAt: ["COMPLETE", "FAILED", "INTERRUPTED", "CANCELLED"].includes(row.status)
-        ? row.updatedAt.toISOString()
+        ? objectiveCloseByTurn.get(row.id) ?? null
         : null,
       pilotageEffect,
       ...(bilanEffect ? { bilanEffect } : {}),
@@ -5986,6 +5988,24 @@ export async function postUserMessageAndNora(
     });
   }

+  const { terminalObjectiveCloses } = await import("./activity-projection");
+  const [turnStamp] = await db
+    .select({
+      createdAt: conversationTurnCommands.createdAt,
+      status: conversationTurnCommands.status,
+    })
+    .from(conversationTurnCommands)
+    .where(eq(conversationTurnCommands.id, reserved.commandId))
+    .limit(1);
+  const objectiveCloses = await terminalObjectiveCloses([reserved.commandId]);
+  const activityClock = {
+    activityStartedAt: turnStamp?.createdAt.toISOString() ?? null,
+    activityClosedAt:
+      turnStamp && ["COMPLETE", "FAILED", "INTERRUPTED", "CANCELLED"].includes(turnStamp.status)
+        ? objectiveCloses.get(reserved.commandId) ?? null
+        : null,
+  };
+
   const resultPayload: TurnResult = {
     userMessageId: reserved.userMessageId,
     assistantMessageId: ownershipLostBeforeD4 ? null : assistantId,
@@ -6074,7 +6094,8 @@ export async function postUserMessageAndNora(
             assistantContentForCommit.trim().length > 0,
           ),
     preparationProjection: preparationProjectionAck,
-    turnProjection: buildTurnProjection({
+    turnProjection: {
+      ...buildTurnProjection({
       messageId: ownershipLostBeforeD4 ? null : assistantId,
       turnCommandId: reserved.commandId,
       status: turnStatus === "COMPLETE" ? reply.status : turnStatus,
@@ -6106,6 +6127,8 @@ export async function postUserMessageAndNora(
       visualComposition: qualification.visualComposition,
       restitutionPending,
     }),
+      ...activityClock,
+    },
     realizationSelection: selectionBinding || null,
     mobilizedAttemptIds: mobilizedAttemptIds.length > 0 ? mobilizedAttemptIds : undefined,
   };
diff --git a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
index e73fa4c2e..e3496efb7 100644
--- a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
@@ -395,10 +395,11 @@ describe("activity-labels functional completion", () => {
       false,
     );
     expect(view.steps.some((step) => step.title.includes("rctr_"))).toBe(false);
+    expect(view.steps[1]?.description).toBe("Relire le contrat courant");
     expect(view.resources?.admittedModel).toBe("gpt-6-luna");
     expect(view.resources?.requestedModel).toBeNull();
     expect(view.resources?.appliedModel).toBeNull();
-    expect(view.resources?.effortLabel).toBe("Effort moyen");
+    expect(view.resources?.effortLabel).toBe("moyen");
     expect(view.steps.some((step) => /mission/i.test(step.title))).toBe(false);
   });

@@ -446,9 +447,12 @@ describe("activity-labels functional completion", () => {
       "Identification des contrats",
       "Consultation du contrat",
     ]);
-    expect(view.steps[0]?.state).toBe("done");
+    expect(view.steps[0]?.state).toBe("current");
     expect(view.steps[1]?.state).toBe("current");
-    expect(view.steps[0]?.description).toBe("Identifier le contrat Cursor révisé");
+    const history = projectActivityPresentation({ active: false, events });
+    expect(history.steps[0]?.state).toBe("done");
+    expect(history.steps[0]?.description).toBe("Identifier le contrat Cursor révisé");
+    expect(history.steps[1]?.description).toBe("Lire la version actuelle du contrat");
   });

   it("keeps a Nora qualification goal and drops an echo of the request", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/activity-purpose.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-purpose.test.ts
index dd84137c7..0d6c72a4c 100644
--- a/projects/sfia-studio-next/web/tests/unit/activity-purpose.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/activity-purpose.test.ts
@@ -120,6 +120,13 @@ describe("activity read contract", () => {
     });
     expect(detail.coverage).toBe("CONSULTED");
     expect(detail.ownerToken).toBeUndefined();
+    expect(
+      projectPublicActivityDetail({
+        admittedModel: "gpt-6-luna",
+        admittedEffort: "medium",
+        ownerToken: "secret",
+      }),
+    ).toEqual({ admittedModel: "gpt-6-luna", admittedEffort: "medium" });
     expect(detail.ranges).toBeUndefined();
     expect(detail.openUrl).toBeUndefined();
     const safe = projectPublicActivityDetail({
```
