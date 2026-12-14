# Review Pack — TRA-01 ensemble 2 — clôture conversationnelle livrée

Cycle 8. Critical. SEF v0.2. SFIA v2.6. Review Pack FULL. Mono-cycle.

Verdict :

READY FOR CHATGPT INDEPENDENT REVIEW — TRA-01 LIVE ACTIVITY FINAL CANDIDATE DELIVERED / MORRIS FINAL ACCEPTANCE PENDING.

## Résultat

La durée n'est plus lue pendant que le tour est encore actif. Elle est inscrite dans la même transaction que le statut terminal, et seulement si cette écriture est appliquée. Un CAS manqué ne reçoit pas de durée de succès. Une lecture d'horloge qui échoue ne retire pas la liste des messages.

Le rendu déjà reçu est conservé : historique hors de la bulle, pas de triple répétition, anneau seulement pendant le tour.

Les réponses déjà closes avant cette livraison n'ont pas cette borne. Leur bandeau indique l'état, sans inventer une durée à partir du bail ou de l'objectif cognitif.

## Git et runtime

Entrée distante `d6bb57353d37d23e7688d949441e0e6e84cd9eb1`.
Candidat résiduel préservé `e558643714aaefdb327cf8a0fe63e875dfa03182`.
Source servie `10aba7bcc7dd1a26e491b15fb8e48003daacc3b6`.
HEAD distant `955cb8c5471a42f41d900ac74d3305cb6f63df2d`.
Arbre web `691368e4728b14e5d319baf629447d33107bfd6b`, identique sur le commit documentaire.
BUILD_ID `EVg2G8B15XPmywuvspghK`.
DEV `http://127.0.0.1:3100`, pid qualify 94018, pid d'écoute 94057.
RECETTE pid 39419, port 3200.
Schéma 033. Version 0.0.0-dev. NO RELEASE.
Push `d6bb57353..955cb8c54`. Aucune PR, aucun merge.

Retour arrière : source `2ebe9c7ec2a4b38f0df1afe102f900aab227817c`, BUILD `1h6RG4XpOvrNKDfa2gFVf`.

## Preuves

T1 T3 T4 T5 : la durée est posée dans `commitTurnTerminal` après le CAS appliqué. Le stamp ignore un JSON illisible. Test `stampTurnProjectionClock`, exit 0 avec les suites d'activité : 40 tests.
T2 : les nouvelles réponses portent la borne dans la projection stockée. Les anciennes réponses servies n'ont pas cette borne : le bandeau dit « Terminée » sans durée. BROWSER OBSERVED sur Adaptive S3.
T6 T7 : conservés du candidat `e55864371`, non réécrits. DETERMINISTIC.
T8 : le bouton « Afficher la suite » reste dans le composant. Pas rejoué sur plus de huit sources dans le navigateur.
T9 : BROWSER OBSERVED. L'historique est frère de la bulle, à 390 px. Aucun bandeau LIVE résiduel. Reduced motion : `animation-name` de l'anneau vaut `none` sur le CSS servi.
Sas et visionneuse : NOT EXERCISED.
LIVE NOT EXERCISED. Aucun appel fournisseur.

## Instruction ChatGPT

SOURCE 1 : handoff de ce cycle, commit et blob.

SOURCE 2 : `feat/next-observability-finops`, source servie `10aba7bcc7dd1a26e491b15fb8e48003daacc3b6`, HEAD `955cb8c5471a42f41d900ac74d3305cb6f63df2d`, arbre web `691368e4728b14e5d319baf629447d33107bfd6b`, BUILD `EVg2G8B15XPmywuvspghK`.

Vérifier que `activityClosedAt` est écrit seulement quand `commitTurnTerminal` applique la clôture, que le modèle admis reste dans l'allowlist, et que les descriptions historiques ne sont pas retirées. Ne pas prononcer la réception Morris.

## Diff de sécurisation

`e55864371..10aba7bcc`

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
index 2b15c0f5b..eeebcb320 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
@@ -405,6 +405,12 @@ Choix de conception proposés dans l'enveloppe fonctionnelle validée : enrichir

 Points à fermer au préflight technique : compatibilité réelle des schemas strict SDK avec une finalité optionnelle/null, identités producteur et contexte enfant, disponibilité des temps de début/fin du tour et des opérations, relation durable message/tour dans le sas, comportement de reprise/lecture tardive, couverture des effets et producteurs actifs, coûts des nouveaux faits et seuils de pagination ; oracle C1 préalable. Si le champ métier ne peut être fourni sans nouvelle génération, si une donnée exige une nouvelle table ou si une opération ne peut être attribuée honnêtement, préférer la limite explicite et soumettre uniquement l'arbitrage structurant nécessaire. Ne pas prétendre résoudre ces inconnues en documentation.

+## 24. As-built — clôture conversationnelle, 14/12/2026
+
+La section 23 décrit le candidat avant cette sécurisation.
+
+La durée terminale est écrite dans la même transaction que le statut durable du tour, seulement si cette écriture est appliquée. Elle n'est plus lue pendant que le tour est encore actif, ni prise sur le fait d'objectif, ni sur le bail. Une lecture de ces horloges qui échoue laisse la liste des messages disponible. Un CAS non appliqué ne reçoit pas de durée de succès.
+
 ## 23. As-built — correctifs résiduels, candidat local, 14/12/2026

 La section 22 reste le runtime DEV servi. Ce correctif n'y est pas encore déployé.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index cf9c01c45..fcbee4ac8 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 14/12/2026 — clôture conversationnelle livrée
+
+La durée d'une réponse est posée au moment où le tour est durablement clos, et seulement si cette clôture est appliquée. Le rendu d'activité reçu par Morris est conservé. Schéma 033. Version `0.0.0-dev`. NO RELEASE. RECETTE non modifiée. Ensemble 3 NOT STARTED. Réception finale Morris NOT PRONOUNCED.
+
 ## ÉTAT COURANT — 14/12/2026 — correctifs résiduels, candidat local

 Le modèle admis redevient visible dans le détail public. L'historique conserve les finalités successives. La durée terminale s'appuie sur l'objectif clos, pas sur le bail. Candidat local, non poussé. DEV servi inchangé : source `2ebe9c7ec2a4b38f0df1afe102f900aab227817c`, BUILD `1h6RG4XpOvrNKDfa2gFVf`. RECETTE pid 39419. Aucune invocation. Schéma 033. Version `0.0.0-dev`. NO RELEASE. Ensemble 3 NOT STARTED. Réception Morris NOT PRONOUNCED.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
index 6e5f67a1b..5c57fc9cf 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
@@ -407,6 +407,50 @@ export async function listActivityEvents(input: {
   };
 }

+/**
+ * Stamp the conversational close onto the stored projection.
+ * A malformed payload is left unchanged so the terminal commit can still succeed.
+ */
+export function stampTurnProjectionClock(
+  resultJson: string | null,
+  startedAt: string,
+  closedAt: string,
+): string | null {
+  if (!resultJson) return resultJson;
+  try {
+    const parsed = JSON.parse(resultJson) as Record<string, unknown>;
+    const projection = parsed.turnProjection;
+    if (!projection || typeof projection !== "object" || Array.isArray(projection)) return resultJson;
+    parsed.turnProjection = {
+      ...(projection as Record<string, unknown>),
+      activityStartedAt: startedAt,
+      activityClosedAt: closedAt,
+    };
+    return JSON.stringify(parsed);
+  } catch {
+    return resultJson;
+  }
+}
+
+export function readStampedActivityClock(resultJson: string | null): {
+  startedAt: string | null;
+  closedAt: string | null;
+} {
+  if (!resultJson) return { startedAt: null, closedAt: null };
+  try {
+    const parsed = JSON.parse(resultJson) as {
+      turnProjection?: { activityStartedAt?: unknown; activityClosedAt?: unknown };
+    };
+    const view = parsed.turnProjection;
+    return {
+      startedAt: typeof view?.activityStartedAt === "string" ? view.activityStartedAt : null,
+      closedAt: typeof view?.activityClosedAt === "string" ? view.activityClosedAt : null,
+    };
+  } catch {
+    return { startedAt: null, closedAt: null };
+  }
+}
+
 /** Owner close of a turn: the terminal objective fact, not the lease timestamp. */
 export async function terminalObjectiveCloses(turnIds: string[]): Promise<Map<string, string>> {
   if (turnIds.length === 0) return new Map();
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 397ccdd22..5023cdaf8 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -542,8 +542,26 @@ export async function listMessages(pilotId: string, preparationId: string) {
       .filter((turn) => turn.assistantMessageId)
       .map((turn) => [turn.assistantMessageId as string, turn]),
   );
-  const { terminalObjectiveCloses: messageObjectiveCloses } = await import("./activity-projection");
-  const messageCloses = await messageObjectiveCloses([...turnByAssistant.values()].map((turn) => turn.id));
+  let messageCloses = new Map<string, string>();
+  const messageTurnIds = [...turnByAssistant.values()].map((turn) => turn.id);
+  if (messageTurnIds.length > 0) {
+    try {
+      const { readStampedActivityClock } = await import("./activity-projection");
+      const stamped = await db
+        .select({
+          id: conversationTurnCommands.id,
+          resultJson: conversationTurnCommands.resultJson,
+        })
+        .from(conversationTurnCommands)
+        .where(inArray(conversationTurnCommands.id, messageTurnIds));
+      for (const row of stamped) {
+        const clock = readStampedActivityClock(row.resultJson);
+        if (clock.closedAt) messageCloses.set(row.id, clock.closedAt);
+      }
+    } catch {
+      messageCloses = new Map();
+    }
+  }
   // E07 — project technical mission dumps as métier text (no DB rewrite).
   const hidden = await withheldDerivedStatements(pilotId, preparationId);
   const masked = await withheldAssistantMessageIds(pilotId, ctx.conversation.id);
@@ -750,8 +768,6 @@ export async function listTurnProjections(pilotId: string, preparationId: string
         eq(conversationTurnCommands.ownerPilotId, pilotId),
       ),
     );
-  const { terminalObjectiveCloses } = await import("./activity-projection");
-  const objectiveCloseByTurn = await terminalObjectiveCloses(rows.map((row) => row.id));
   const out = [];
   for (const row of rows) {
     if (!row.assistantMessageId || !row.resultJson) continue;
@@ -789,10 +805,11 @@ export async function listTurnProjections(pilotId: string, preparationId: string
       turnCommandId: proj.turnCommandId ?? row.id,
       finalized: proj.finalized || row.status === "COMPLETE",
       status: proj.status || row.status,
-      activityStartedAt: row.createdAt.toISOString(),
-      activityClosedAt: ["COMPLETE", "FAILED", "INTERRUPTED", "CANCELLED"].includes(row.status)
-        ? objectiveCloseByTurn.get(row.id) ?? null
-        : null,
+      activityStartedAt: proj.activityStartedAt ?? row.createdAt.toISOString(),
+      activityClosedAt:
+        ["COMPLETE", "FAILED", "INTERRUPTED", "CANCELLED"].includes(row.status)
+          ? proj.activityClosedAt ?? null
+          : null,
       pilotageEffect,
       ...(bilanEffect ? { bilanEffect } : {}),
       ...(contractPreparation && !bilanRestricted ? { contractPreparation } : {}),
@@ -5988,24 +6005,6 @@ export async function postUserMessageAndNora(
     });
   }

-  const { terminalObjectiveCloses } = await import("./activity-projection");
-  const [turnStamp] = await db
-    .select({
-      createdAt: conversationTurnCommands.createdAt,
-      status: conversationTurnCommands.status,
-    })
-    .from(conversationTurnCommands)
-    .where(eq(conversationTurnCommands.id, reserved.commandId))
-    .limit(1);
-  const objectiveCloses = await terminalObjectiveCloses([reserved.commandId]);
-  const activityClock = {
-    activityStartedAt: turnStamp?.createdAt.toISOString() ?? null,
-    activityClosedAt:
-      turnStamp && ["COMPLETE", "FAILED", "INTERRUPTED", "CANCELLED"].includes(turnStamp.status)
-        ? objectiveCloses.get(reserved.commandId) ?? null
-        : null,
-  };
-
   const resultPayload: TurnResult = {
     userMessageId: reserved.userMessageId,
     assistantMessageId: ownershipLostBeforeD4 ? null : assistantId,
@@ -6127,7 +6126,6 @@ export async function postUserMessageAndNora(
       visualComposition: qualification.visualComposition,
       restitutionPending,
     }),
-      ...activityClock,
     },
     realizationSelection: selectionBinding || null,
     mobilizedAttemptIds: mobilizedAttemptIds.length > 0 ? mobilizedAttemptIds : undefined,
@@ -6193,7 +6191,7 @@ export async function postUserMessageAndNora(
     await turnRaceHooks.beforeTerminalCommit();
   }

-  let applied: { applied: boolean };
+  let applied: { applied: boolean; startedAt?: string; closedAt?: string };
   try {
     applied = await commitTurnTerminal({
       commandId: reserved.commandId,
@@ -6329,6 +6327,14 @@ export async function postUserMessageAndNora(
     };
   }

+  if (applied.applied && applied.closedAt && resultPayload.turnProjection) {
+    resultPayload.turnProjection = {
+      ...resultPayload.turnProjection,
+      activityStartedAt: applied.startedAt ?? resultPayload.turnProjection.activityStartedAt ?? null,
+      activityClosedAt: applied.closedAt,
+    };
+  }
+
   // Persist living projection only after durable COMPLETE terminal commit (Gap C).
   if (
     turnStatus === "COMPLETE" &&
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts b/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
index 315f7b9ef..58c2dc140 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
@@ -9,6 +9,7 @@ import { conversationTurnCommands, messages, trajectoryQualificationOperations }
 import { newId } from "@/lib/ids";
 import { StudioError } from "@/lib/http-errors";
 import { fingerprintRequest, newOperationId } from "@/lib/observability";
+import { stampTurnProjectionClock } from "./activity-projection";
 import { randomUUID } from "node:crypto";

 export type TurnCommandStatus =
@@ -924,6 +925,7 @@ export async function commitTurnTerminal(args: {
             assistantMessageId: conversationTurnCommands.assistantMessageId,
             generationId: conversationTurnCommands.generationId,
             resultJson: conversationTurnCommands.resultJson,
+            createdAt: conversationTurnCommands.createdAt,
           })
           .from(conversationTurnCommands)
           .where(
@@ -1049,15 +1051,21 @@ export async function commitTurnTerminal(args: {
         await turnRaceHooks.insideTerminalTxAfterInsert(tx as FenceTx);
       }

+      const closedAt = new Date(turnClock.nowMs());
+      const stampedJson = stampTurnProjectionClock(
+        terminalJson,
+        owned.createdAt.toISOString(),
+        closedAt.toISOString(),
+      );
       const updated = await tx
         .update(conversationTurnCommands)
         .set({
           status: args.status,
           assistantMessageId,
           generationId: args.generationId ?? args.assistant?.generationId ?? null,
-          resultJson: terminalJson,
+          resultJson: stampedJson,
           errorCategory: args.errorCategory ?? null,
-          updatedAt: new Date(turnClock.nowMs()),
+          updatedAt: closedAt,
         })
         .where(
           and(
@@ -1072,7 +1080,11 @@ export async function commitTurnTerminal(args: {
         // Must not commit a prior INSERT in this TX.
         throw new TurnTerminalCasMissError();
       }
-      return { applied: true };
+      return {
+        applied: true,
+        startedAt: owned.createdAt.toISOString(),
+        closedAt: closedAt.toISOString(),
+      };
     });
   } catch (e) {
     if (e instanceof TurnTerminalCasMissError) {
diff --git a/projects/sfia-studio-next/web/tests/unit/activity-purpose.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-purpose.test.ts
index 0d6c72a4c..f61f04a42 100644
--- a/projects/sfia-studio-next/web/tests/unit/activity-purpose.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/activity-purpose.test.ts
@@ -6,7 +6,11 @@ import {
   normalizeActivityPurpose,
   runWithActivityObservation,
 } from "@/domains/conversation/activity-purpose";
-import { parseActivityReadQuery, projectPublicActivityDetail } from "@/domains/conversation/activity-projection";
+import {
+  parseActivityReadQuery,
+  projectPublicActivityDetail,
+  stampTurnProjectionClock,
+} from "@/domains/conversation/activity-projection";
 import { followTurnActivity } from "@/domains/conversation/activity-client";
 import { StudioError } from "@/lib/http-errors";

@@ -136,6 +140,22 @@ describe("activity read contract", () => {
     expect(safe.ranges).toEqual([{ start: 0, end: 40 }]);
     expect(safe.openUrl).toBe("https://example.test/doc");
   });
+
+  it("stamps the conversational close without breaking a malformed payload", () => {
+    const stamped = stampTurnProjectionClock(
+      JSON.stringify({ turnProjection: { status: "COMPLETE" }, pilotageEffect: { status: "APPLIED" } }),
+      "2026-12-14T20:40:51.000Z",
+      "2026-12-14T20:41:19.000Z",
+    );
+    const parsed = JSON.parse(stamped!) as {
+      turnProjection: { activityStartedAt: string; activityClosedAt: string };
+      pilotageEffect: { status: string };
+    };
+    expect(parsed.turnProjection.activityClosedAt).toBe("2026-12-14T20:41:19.000Z");
+    expect(parsed.pilotageEffect.status).toBe("APPLIED");
+    expect(stampTurnProjectionClock("not-json", "a", "b")).toBe("not-json");
+    expect(stampTurnProjectionClock(null, "a", "b")).toBeNull();
+  });
 });

 describe("activity follow", () => {
```
