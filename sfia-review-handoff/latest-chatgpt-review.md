# Review Pack FULL — E5 continuité conversationnelle / SESSION_INVALID

Date : 14/12/2026, 19:10 Europe/Paris.
Cycle 8, Critical, RUN. GO Morris : correction SESSION_INVALID et continuité conversationnelle.

## Cause

Cause confirmée du message affiché : `reconcilePending` traitait tout échec de lecture, y compris 401 `SESSION_INVALID`, comme un tour absent, puis envoyait `POST /messages`.

Preuve serveur, build `2VT4T-wwt65YvrPUtkcBq`, lane DEV, 17:57:19 UTC (18:57 Paris) :

- `req_b0d60f18-3c8f-44c8-9cfb-5c1e6419b32e` GET by-key `SESSION_INVALID`
- `req_5b4b821f-c3fd-410f-8a38-e03bcd3c8851` POST messages `SESSION_INVALID`, 7 ms plus tard
- `req_14bf5ec3-34a2-4b29-bff4-b9df490d89b0` second GET by-key `SESSION_INVALID`
- 17:57:25 : `req_79deb19a-6633-4f7f-b707-b79d79f8463c` GET, puis `req_77eac4e4-f78a-46fb-bf11-07febd2429f5` POST, encore `SESSION_INVALID`

`requireStudioSession()` a renvoyé une session nulle. Ce n'est pas une panne PostgreSQL : celle-ci serait `DEPENDENCY_UNAVAILABLE` / 503. La cause de l'absence de session n'est pas établie au-delà de cela : cookie Better Auth absent ou illisible, et cookie `sfia_studio_session__DEV` absent ou non valable. Les cookies Better Auth ne sont pas préfixés par la lane. La réserve ENV-01 sur l'hôte partagé entre les ports reste ouverte. Elle n'est pas démontrée comme la cause de cet incident.

`followTurnActivity` ne poste pas. Il n'est pas la cause du POST.

Le défaut de reprise existait avant TRA-01. Le lecteur d'activité n'invalide pas la session.

Certitude : haute sur le rejeu induit. Moyenne sur la raison exacte de l'absence de cookie.

## Incident Morris

Projet : SFIA — Synchronisation Notion, `proj_597aaef0-c38d-49f1-9dbd-46687af9cd31`.
Message : « ok merci du coup qu'est ce que tu proposes pour la suite ? »
Aucune ligne `messages` ni `conversation_turn_commands` pour ce projet le 14/12 après 16:00 UTC. Aucune génération. Aucun effet métier. Aucune consommation fournisseur pour cette tentative.
Le pending est dans le navigateur de Morris, non observé ici. Il n'a pas été effacé.

Disposition : la tentative n'a jamais été acceptée par le serveur. Après reconnexion du même Pilote, « Vérifier et reprendre » relit d'abord. Si la session est valide et que le tour est confirmé absent, ce clic enverra le texte pour la première fois. Ce n'est pas un second appel d'un tour déjà lancé. Ce mandat n'a pas effectué cet envoi.

## Correction

`classifyTurnLookup` dans `thread-recovery.ts`.
401 / SESSION_INVALID : arrêt, message de reconnexion, clé conservée, aucun POST.
403 : arrêt, aucun transfert.
5xx, réseau, autre échec : état inconnu, aucun POST.
404 TURN_NOT_FOUND seulement : la reprise explicite reste possible.
Le bandeau « réponse interrompue » n'est plus utilisé pour un 401 ou un 403.

## Tests

`thread-pending-turn-in-progress.test.ts` : 6 tests, exit 0.
S1 session nominale : non rejouée en navigateur sur le projet Notion.
S2, S5 partiel, S6 : déterministes via `classifyTurnLookup`.
S3, S4, S7 à S11 : non exercés sur la tentative Morris. S7 à S11 restent le comportement existant pour un 200 ou un 404 confirmé.
S12 : le lecteur d'activité ne poste pas.
S13 : les fichiers TRA-01 de finalité, DTO et lecteur ne sont pas modifiés.
S14 : chronologie reconstruite par le journal DEV. La session du navigateur de Morris n'a pas été lue.

## Candidat

HEAD initial : `ee087964978404d8f9f3b078e09f1442b88c8303`.
Source servie : `7c901bbb1c10c618abc81f37c4567a86403cbb76`.
HEAD distant : `a3cf01f1b8d4bad48456933f104472276800a494`.
Arbre web identique : `8f615ba530a77df08be5407a4e46381f591d6df0`.
BUILD_ID : `rVrfpXObe3g4KMWlKNQHs`.
DEV : `http://127.0.0.1:3100`, pid 60860. Version `0.0.0-dev`. Schéma 033.
RECETTE : port 3200, pid 39419, login 200, non relancée.
Diff technique : `ee087964978404d8f9f3b078e09f1442b88c8303..7c901bbb1c10c618abc81f37c4567a86403cbb76`.

Publication : DEV SOURCE PUBLISHED — REMOTE VERIFIED.

## Verdict

READY FOR CHATGPT REVIEW — SESSION RECOVERY FIXED / MORRIS UAT PENDING.

La réception TRA-01 reste suspendue. E1 à E4 restent ouverts. Ensemble 3 NOT STARTED. B1/B2 OPEN. N08 NOT RUN. NO RELEASE. NOT ADOPTED.

## Diff technique

diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index e3f857260..5e3567c46 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -76,7 +76,9 @@ import {
   conversationalClientCommandKey,
   mayClearComposerDraftOnReconcile,
   pendingStorageKey,
+  classifyTurnLookup,
   recoverOrphanPendingFromMessages,
+  SESSION_RECONNECT_STATUS,
   shouldClearThreadPending,
   shouldRememberPendingOnSendHttpError,
   type ThreadPendingTurn,
@@ -2306,6 +2308,25 @@ export default function ProjectPage() {
       const res = await fetch(
         `/api/projects/${params.projectId}/pilotage/commands/by-key/${encodeURIComponent(pending.clientCommandKey)}`,
       );
+      if (!res.ok && res.status !== 404) {
+        const denied = await res.json().catch(() => ({})) as { errorCategory?: string };
+        const gate = classifyTurnLookup({
+          httpStatus: res.status,
+          errorCategory: denied.errorCategory,
+        });
+        if (gate.kind === "reconnect") {
+          setStatus(SESSION_RECONNECT_STATUS);
+        } else if (gate.kind === "denied") {
+          setStatus("Accès refusé. La tentative n'est ni relue ni renvoyée.");
+        } else {
+          setStatus(
+            "Vérification impossible pour le moment. Aucun nouvel envoi. Vous pouvez réessayer « Vérifier et reprendre ».",
+          );
+        }
+        setChoiceFrozen(true);
+        setNoraActivity("idle");
+        return;
+      }
       if (res.ok) {
         const cmd = await res.json();
         setPilotageStatus(
@@ -2349,6 +2370,26 @@ export default function ProjectPage() {
       const lookup = await fetch(
         `/api/preparations/${preparationId}/turns/by-key/${encodeURIComponent(pending.clientTurnKey)}`,
       );
+      if (!lookup.ok) {
+        const denied = await lookup.json().catch(() => ({})) as { errorCategory?: string };
+        const gate = classifyTurnLookup({
+          httpStatus: lookup.status,
+          errorCategory: denied.errorCategory,
+        });
+        if (gate.kind !== "absent") {
+          if (gate.kind === "reconnect") setStatus(SESSION_RECONNECT_STATUS);
+          else if (gate.kind === "denied") {
+            setStatus("Accès refusé. La tentative n'est ni relue ni renvoyée.");
+          } else {
+            setStatus(
+              "Le tour n'a pas pu être relu. Ce n'est pas une absence confirmée. Aucun nouvel envoi.",
+            );
+          }
+          setChoiceFrozen(true);
+          setNoraActivity("idle");
+          return;
+        }
+      }
       if (lookup.ok) {
         const body = (await lookup.json()) as {
           status?: string;
@@ -2426,6 +2467,12 @@ export default function ProjectPage() {
         setNoraActivity("error");
         setStatus(String(j.error ?? j.errorCategory ?? "réconciliation impossible"));
       }
+    } catch {
+      setChoiceFrozen(true);
+      setNoraActivity("idle");
+      setStatus(
+        "Vérification interrompue par le réseau. Le tour n'est pas déclaré absent. Aucun nouvel envoi.",
+      );
     } finally {
       setBusy(false);
     }
@@ -3805,6 +3852,16 @@ export default function ProjectPage() {
         } else if (pendingBefore) {
           rememberPending(pendingBefore);
         }
+        if (res.status === 401 || errCat.toUpperCase() === "SESSION_INVALID") {
+          setNoraActivity("idle");
+          setStatus(SESSION_RECONNECT_STATUS);
+          return;
+        }
+        if (res.status === 403 || errCat.toUpperCase() === "ACCESS_DENIED") {
+          setNoraActivity("idle");
+          setStatus("Accès refusé. La tentative est conservée et n'est pas renvoyée.");
+          return;
+        }
         setNoraActivity("error");
         if (res.status === 409 && errCat.toUpperCase() === "TURN_IN_PROGRESS") {
           setStatus(
diff --git a/projects/sfia-studio-next/web/src/domains/pilotage/thread-recovery.ts b/projects/sfia-studio-next/web/src/domains/pilotage/thread-recovery.ts
index f34f09491..793fe4b5e 100644
--- a/projects/sfia-studio-next/web/src/domains/pilotage/thread-recovery.ts
+++ b/projects/sfia-studio-next/web/src/domains/pilotage/thread-recovery.ts
@@ -138,6 +138,38 @@ export function shouldClearThreadPending(input: {
  * Remembering it as pending creates an orphan key → reconcile lookup found:false
  * and a silent 409 loop on « Vérifier et reprendre ».
  */
+export type TurnLookupRecovery =
+  | { kind: "reconnect" }
+  | { kind: "denied" }
+  | { kind: "unavailable" }
+  | { kind: "absent" }
+  | { kind: "present" };
+
+/**
+ * A failed read is not proof that the turn is absent.
+ * Only a confirmed 404 may authorise an explicit replay.
+ */
+export function classifyTurnLookup(input: {
+  httpStatus: number;
+  errorCategory?: string | null;
+}): TurnLookupRecovery {
+  const category = (input.errorCategory ?? "").trim().toUpperCase();
+  if (
+    input.httpStatus === 401 ||
+    category === "SESSION_INVALID" ||
+    category === "AUTH_UNAUTHENTICATED"
+  ) {
+    return { kind: "reconnect" };
+  }
+  if (input.httpStatus === 403 || category === "ACCESS_DENIED") return { kind: "denied" };
+  if (input.httpStatus === 404 || category === "TURN_NOT_FOUND") return { kind: "absent" };
+  if (input.httpStatus === 200) return { kind: "present" };
+  return { kind: "unavailable" };
+}
+
+export const SESSION_RECONNECT_STATUS =
+  "Session invalide. Reconnectez-vous avec le même Pilote, puis utilisez « Vérifier et reprendre ». Votre message et sa clé sont conservés. Aucun nouvel envoi n'a été fait.";
+
 export function shouldRememberPendingOnSendHttpError(input: {
   httpStatus: number;
   errorCategory?: string | null;
diff --git a/projects/sfia-studio-next/web/tests/unit/thread-pending-turn-in-progress.test.ts b/projects/sfia-studio-next/web/tests/unit/thread-pending-turn-in-progress.test.ts
index 0e597c757..37d354cf9 100644
--- a/projects/sfia-studio-next/web/tests/unit/thread-pending-turn-in-progress.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/thread-pending-turn-in-progress.test.ts
@@ -1,5 +1,6 @@
 import { describe, expect, it } from "vitest";
 import {
+  classifyTurnLookup,
   recoverOrphanPendingFromMessages,
   shouldRememberPendingOnSendHttpError,
 } from "@/domains/pilotage/thread-recovery";
@@ -14,6 +15,22 @@ describe("TURN_IN_PROGRESS pending hygiene (CampusNova reconcile)", () => {
     ).toBe(false);
   });

+  it("does not treat a session failure as a missing turn", () => {
+    expect(classifyTurnLookup({ httpStatus: 401, errorCategory: "SESSION_INVALID" }).kind).toBe(
+      "reconnect",
+    );
+    expect(classifyTurnLookup({ httpStatus: 403, errorCategory: "ACCESS_DENIED" }).kind).toBe(
+      "denied",
+    );
+    expect(classifyTurnLookup({ httpStatus: 503, errorCategory: "DEPENDENCY_UNAVAILABLE" }).kind).toBe(
+      "unavailable",
+    );
+    expect(classifyTurnLookup({ httpStatus: 404, errorCategory: "TURN_NOT_FOUND" }).kind).toBe(
+      "absent",
+    );
+    expect(classifyTurnLookup({ httpStatus: 200 }).kind).toBe("present");
+  });
+
   it("still remembers pending for other failures", () => {
     expect(
       shouldRememberPendingOnSendHttpError({

## Diff documentaire

diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
index 4288b562e..2d855af38 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
@@ -18,7 +18,7 @@
 | Source consolidée | `32e9c79acb8e46af00a231175170e7f2b8bf2bb8` |
 | Arbre web consolidé | `5fab1ebff0a26ced34d85ce6741acc30ab7236c3` |
 | DEV | `http://127.0.0.1:3100` pid 27908 |
-| Activité LIVE | QUALIFIED ON DEV. Source servie `df55e64c4793d43c40c2c9aa201355eb7d582ef1`. Arbre web `a795629634667afbeec51f55dbad483c96c4ef2e`. BUILD_ID `2VT4T-wwt65YvrPUtkcBq`. DEV pid 45200. Deux tours LIVE. Réception Morris NOT PRONOUNCED. |
+| Activité LIVE | QUALIFIED ON DEV, réception suspendue par E5. Correctif session : source `7c901bbb1c10c618abc81f37c4567a86403cbb76`, arbre `8f615ba530a77df08be5407a4e46381f591d6df0`, BUILD `rVrfpXObe3g4KMWlKNQHs`, pid 60860. |
 | Consommation et coûts | refonte NOT STARTED |
 | B1 / B2 | ouverts. L'instrumentation ne prouve pas le comportement cognitif. |
 | N08 | NOT RUN |
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index abf9d2796..07ad4a3a5 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 14/12/2026 — E5 continuité de session
+
+Une lecture en échec de session n'est plus traitée comme un tour absent. Le clic « Vérifier et reprendre » ne renvoie plus le message lorsque la réponse est 401, 403 ou une dépendance indisponible. Source servie `7c901bbb1c10c618abc81f37c4567a86403cbb76`. Arbre web `8f615ba530a77df08be5407a4e46381f591d6df0`. BUILD_ID `rVrfpXObe3g4KMWlKNQHs`. DEV `http://127.0.0.1:3100`, pid 60860. L'incident de 18h57 n'a pas persisté de message ni lancé Nora. Version `0.0.0-dev`. NO RELEASE. Schéma 033. RECETTE pid 39419. Réception Morris NOT PRONOUNCED.
+
 ## ÉTAT COURANT — 14/12/2026 — TRA-01 activité LIVE, qualification bornée

 Finition F1 à F6 sur `feat/next-observability-finops`. Source servie `df55e64c4793d43c40c2c9aa201355eb7d582ef1`. Arbre web `a795629634667afbeec51f55dbad483c96c4ef2e`. BUILD_ID `2VT4T-wwt65YvrPUtkcBq`. DEV `http://127.0.0.1:3100`, pid 45200. La finalité est ajoutée avant la conversion SDK des outils de lecture. Le drainage terminal n'est plus ignoré. Un agrégat incomplet conserve sa limite de couverture. Deux tours LIVE sur le projet Adaptive S3 : `tcmd_eb5245f6-e6d7-4913-80a8-98352349ff27` et `tcmd_3798f73f-54f7-4efd-910c-1f908d04eccb`. Contributions observées : 81590 tokens d'entrée et 2398 tokens de sortie. Aucun plafond monétaire imposé par le ledger. Aucune mission spécialisée exercée. Version `0.0.0-dev`. NO RELEASE. Schéma 033. RECETTE pid 39419. Ensemble 3 NOT STARTED. B1/B2 OPEN. N08 NOT RUN. Réception Morris NOT PRONOUNCED.
