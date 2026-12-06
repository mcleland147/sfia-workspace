# Review pack — continuité d'investigation et finalisation contractuelle

Date : 2026-12-06 13:01 CET.
Cycle 8, profil Critical, typologie INC. NO RELEASE.
Commit précédent conservé : b0744e4842b498f3a680d08b0442c98cebf0cb56. Non amendé. Non poussé.

Verdict : INVESTIGATION CONTINUITY CORRECTED — CONTRACT FINALIZATION SECURED — READY FOR CHATGPT REVIEW AND MORRIS DEV QA.
Statut : READY WITH RESERVES. N05 non reçu. N06 non autorisé.

## Git

Worktree /Users/morris/Projects/sfia-wt-next-contract-readiness-20261206.
Branche fix/next-contract-readiness-continuity, en avance d'un commit sur origin.
HEAD local af03c6fbc75caa8abae0b361e28c4c33b394a0f5.
Parent b0744e48. Base documentaire 984e5101. Main 48314eb3.
Arbres web eb65b001, web/src a8b76d9c.
Handoff de départ 87c2b340, blob 2f4bd554.

## EquipLoans

Projet proj_154814aa-efa1-4ac8-b9fa-400d93ac2e61, EquipLoans Cap 595564f0.
Préparation prep_15ae7b43-bbf8-4399-8fa4-8ea1c437fdbb.
Conversation conv_9a8a79d0-bed3-4574-b182-865bdd0a71ef.
Travail cgw_b7fdea06-a97d-4a90-a17f-e68f420abcd8, OPEN, CONTINUE, révision 10.
Aucun contrat technique sur ce projet.

Tour 1 tcmd_0ec56ff1, message msg_9b4db7aa, UNKNOWN, qualification UNAVAILABLE. Lectures conservées : deux documents CONSULTED et le dépôt découvert. Le tour suivant reprend le même travail.

Tour 2 tcmd_c0c132b4, message msg_ec2fe30d, COMPLETE, d7.prepare_cursor_contract, PREPARE, realizationOperation first, clé proposée equiploans-loan-eligibility. prepared null, blockedReason null. Questions structurées reprises avec les mêmes identifiants, toujours OPEN.

Tour 3 tcmd_5866c735, message msg_0b1c49cb, COMPLETE, même capacité, first, clé equiploans-loan-eligibility-limited. prepared null. blockedReason : Une mission existe déjà. Nora a émis de nouveaux identifiants : q-repo-target ANSWERED, q-rm01-scope ANSWERED, q-rm03-document-conflict DEFERRED. Les identifiants d'origine target-repository, rm01-confirmation et rm03-document-inconsistency restent OPEN.

## Causes

A. Le contexte d'investigation listait le texte des questions ouvertes sans leur identifiant. La fusion ne met à jour une question que par identifiant. Les nouvelles réponses n'ont donc pas clos les anciennes. La contradiction RM-03 reste DEFERRED : elle n'est pas arbitrée. Aucun rapprochement par le texte n'est ajouté.

B. resolvePreparationContractKey renvoyait la clé demandée même sans ligne. Avec realizationOperation first, le bridge concluait qu'une mission existait. Aucun DRAFT n'était écrit, et la réponse de Nora n'était pas corrigée par ce résultat. Le tour 2 a un blockedReason null : la qualification persistée ne contient pas applicability. Cette cause précise du null reste non observée dans le JSON stocké. Le refus est maintenant explicite, et une clé sans ligne n'est plus une mission existante.

C. La reprise verrouille le contrat puis le travail, contrôle la version applicable et la trace, puis écrit seulement si la révision verrouillée est encore la cause perdue. Pas d'écriture suivie d'un refus.

Le panneau Points à clarifier lit les points ouverts du Journal. Ce n'est pas le registre des questions d'investigation. Aucune synchronisation n'est ajoutée.

## Tests

sfia_next_e2e : 19 tests PASS, dont la continuité précédente, l'identifiant stable dans le contexte, et une clé proposée qui n'est pas une mission existante. TypeScript CI exit 0.

NOT RUN : rejeu naturel des trois tours, capture navigateur, Git réel. Transférés à Morris. Les données EquipLoans n'ont pas été modifiées.

## DEV

http://127.0.0.1:3100
PID 27355
Build kud7rbvuvwkfDkX3pkTF4
SHA af03c6fbc75caa8abae0b361e28c4c33b394a0f5
Login 200, lane DEV
Rollback : worktree structured-output, build ld6No00XZuQl2atvhv3_B, SHA c37b3026.

## RECETTE

PID 3712, build SOI04SIZu7eLTtxuYaeT2.
tctr_d95e2453 toujours DRAFT. cgw_0e0a5d66 toujours révision 10.

## À exercer

En DEV, sur EquipLoans Cap 595564f0 : reprendre la préparation. Les questions ouvertes doivent pouvoir être mises à jour par leur identifiant. Si un DRAFT est refusé, la réponse doit le dire. S'il est créé, il doit apparaître dans Exécution, encore distinct de READY et de l'autorisation. RM-03 peut rester bloquante tant que la contradiction n'est pas qualifiée comme résolue.

## Diff depuis b0744e48

```
diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
index 928d279e..5a541bd4 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
@@ -14,7 +14,7 @@

 > **Suivi as-built — 03/12/2026, continuité du lot B.** La révision transmise avec une qualification est celle qui l'a produite. Un échec technique ne crée pas `AWAIT_PILOT`. Une attente déjà établie reste opposable à une relance autonome, et un nouvel acte du Pilote peut la lever. Ce suivi ne modifie pas SEM-01–08.
 >
-> **Suivi as-built — 06/12/2026, attente après un DRAFT.** Une sauvegarde technique conserve la cause capturée avant le claim et ne change pas une suspension en travail ouvert. Un nouveau DRAFT dont le travail est ouvert sans attente, ou en `CONTINUE`, est aligné sur `OPEN` / `AWAIT_PILOT` à partir de l'état relu après le claim. Si le DRAFT n'est pas conservé, cette attente est retirée. Un DRAFT applicable déjà produit dans l'état perdu, à la révision d'origine et avec une trace de sauvegarde ou de continuation, se reprend par un geste explicite, sans changer la version ni l'empreinte. Le serveur indique si la reprise est disponible. `CONTINUE` et une cause vide restent refusés par READY. Aucune capacité conversationnelle READY n'est ajoutée.
+> **Suivi as-built — 06/12/2026, attente après un DRAFT.** Une sauvegarde technique conserve la cause capturée avant le claim et ne change pas une suspension en travail ouvert. Un nouveau DRAFT dont le travail est ouvert sans attente, ou en `CONTINUE`, est aligné sur `OPEN` / `AWAIT_PILOT` à partir de l'état relu après le claim. Si le DRAFT n'est pas conservé, cette attente est retirée. Un DRAFT applicable déjà produit dans l'état perdu, à la révision d'origine et avec une trace de sauvegarde ou de continuation, se reprend sous verrou sur cette révision, sans changer la version ni l'empreinte. Une clé proposée sans ligne existante n'est pas une mission déjà créée. Le contexte d'investigation donne l'identifiant stable des questions ouvertes. Le serveur indique si la reprise est disponible. `CONTINUE` et une cause vide restent refusés par READY. Aucune capacité conversationnelle READY n'est ajoutée.

 > **Suivi as-built — 03/12/2026.** La réutilisation d'une qualification après une frontière technique dépend de la filiation du travail courant (`proposedCognitiveWorkId`, relation structurée, révision du checkpoint). L'inclusion entre formulations n'est plus une preuve. Ce suivi ne modifie pas SEM-01–08 ni le contrat validé.

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 44f8f162..2c94286c 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## Complément DEV — 06/12/2026 — continuité d'investigation EquipLoans
+
+Parent du candidat précédent `b0744e48`. Sur EquipLoans Cap 595564f0, les questions ouvertes étaient présentées sans identifiant, donc une réponse structurée avec un nouvel identifiant ne les mettait pas à jour. Une clé de contrat proposée sans ligne existante était traitée comme une mission déjà créée, d'où « prepared null » alors que l'exécution n'avait aucun contrat. La réponse annonçait un contrat sans production propriétaire. La reprise READY verrouille maintenant le contrat et le travail avant d'écrire, sur la révision évaluée. Huit tests de continuité plus le cas de clé proposée, et le contexte d'investigation, PASS sur `sfia_next_e2e`. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note. N05 non reçu. RECETTE non modifiée. Les questions RM-03 encore ouvertes restent une contradiction non arbitrée.
+
 ## Complément DEV — 06/12/2026 — cohérence de la reprise READY

 Parent `23897a3a`. L'attente du Pilote n'est conservée que si le DRAFT reste applicable ; sinon la cause précédente est restituée. L'alignement relit l'état après le claim. Une sauvegarde technique ne transforme plus une suspension en travail ouvert. La reprise exige la version applicable, la même révision que le contrat, et une trace `INVESTIGATION_SAVE` ou `CONTINUE`. Le bouton de reprise suit `resumeAvailable`, pas le libellé. Huit tests sur `sfia_next_e2e`. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note. N05 non reçu. RECETTE non modifiée.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
index a383a7c7..ada38cff 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
@@ -36,7 +36,7 @@ IN : état/filiation cognitive, reprise existante, contrôles et restitution REA

 Contrôler le gate complet en DEV avec adaptateurs existants et bases isolées : identité et droits, filiation, confirmation exacte, restrictions/questions déterminantes, sufficiency, obligations, format, empreinte, destination/autorité Git, concurrence, READY distinct de toute autorisation. Tester refus et succès, nouveaux et historiques, non-régression des autres travaux et contrats. Un refus ultérieur légitime doit être rendu visible et conservé ; ne pas le masquer pour obtenir READY. La recette Procura reste protégée jusqu'à un GO de livraison distinct.

-Complément après revue : l'attente est retirée si le DRAFT n'est pas conservé ; la reprise exige la version applicable, la révision d'origine et une trace durable ; l'interface lit `resumeAvailable`. Candidat construit. La sauvegarde conserve la cause d'avant le claim. Un nouveau DRAFT dont le travail est `OPEN` sans attente, ou `CONTINUE`, est aligné sur `AWAIT_PILOT` avant la version. Un DRAFT déjà `OPEN` / cause vide ou `CONTINUE` se reprend par « Reprendre la qualification », même révision, même empreinte, puis le bouton READY relance le service complet. Le motif serveur s'affiche à côté du bouton. `CONTINUE`, une cause vide, une suspension et un échec ne deviennent pas admissibles par le prédicat. Aucune capacité conversationnelle. Preuves sur `sfia_next_e2e`, pas sur Procura. N05 non reçu. N06 non autorisé. R14 n'est pas BEHAVIOR PROVEN sur Procura. R15–R18 et R01–R13 restent ouverts.
+N05-R19 : les questions ouvertes étaient montrées sans identifiant. Nora a répondu avec de nouveaux identifiants (`q-repo-target`, `q-rm01-scope`) sans clôturer `target-repository` et `rm01-confirmation`. Le contexte transmet maintenant l'identifiant stable. Pas de rapprochement lexical. N05-R20 : les deux formulations RM-03 coexistent (`rm03-document-inconsistency` OPEN et `q-rm03-document-conflict` DEFERRED). La contradiction documentaire n'est pas arbitrée. N05-R21 : « Points à clarifier » lit les points ouverts du Journal, pas les questions d'investigation. Distinction conservée. N05-R22 : le premier tour EquipLoans est UNKNOWN, qualification UNAVAILABLE ; les lectures sont conservées et le tour suivant reprend le même travail. R11/R12 : EquipLoans reproduit un bridge sans DRAFT. Cause supplémentaire démontrée : une clé proposée sans contrat existant était lue comme une mission déjà là. R14 : la reprise écrit sous verrou, sur la révision évaluée, sans mutation puis refus. Complément après revue : l'attente est retirée si le DRAFT n'est pas conservé ; la reprise exige la version applicable, la révision d'origine et une trace durable ; l'interface lit `resumeAvailable`. Candidat construit. La sauvegarde conserve la cause d'avant le claim. Un nouveau DRAFT dont le travail est `OPEN` sans attente, ou `CONTINUE`, est aligné sur `AWAIT_PILOT` avant la version. Un DRAFT déjà `OPEN` / cause vide ou `CONTINUE` se reprend par « Reprendre la qualification », même révision, même empreinte, puis le bouton READY relance le service complet. Le motif serveur s'affiche à côté du bouton. `CONTINUE`, une cause vide, une suspension et un échec ne deviennent pas admissibles par le prédicat. Aucune capacité conversationnelle. Preuves sur `sfia_next_e2e`, pas sur Procura. N05 non reçu. N06 non autorisé. R14 n'est pas BEHAVIOR PROVEN sur Procura. R15–R18 et R01–R13 restent ouverts.


 | Champ | Valeur |
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/[contractId]/ready/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/[contractId]/ready/route.ts
index ca9e055f..f0b86f81 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/[contractId]/ready/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/[contractId]/ready/route.ts
@@ -2,9 +2,8 @@ import { NextResponse } from "next/server";
 import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
 import { assessLostPilotWait } from "@/domains/execution/contract-pilot-wait";
 import { getTechnicalContract } from "@/domains/execution/technical-contract";
-import { PILOT_WAIT_NOT_ESTABLISHED } from "@/domains/conversation/investigation-state";
 import { requireStudioSession } from "@/domains/identity/session";
-import { studioErrorResponse } from "@/lib/http-errors";
+import { isStudioError, studioErrorResponse } from "@/lib/http-errors";

 export async function POST(
   _req: Request,
@@ -30,9 +29,9 @@ export async function POST(
     return NextResponse.json(result);
   } catch (e) {
     const mapped = studioErrorResponse(e);
-    const body: { error: string; errorCategory: string; message?: string; resumeAvailable?: boolean } =
+    const body: { error: string; errorCategory: string; message?: string; hint?: string; resumeAvailable?: boolean } =
       { ...mapped.body };
-    if (body.message === PILOT_WAIT_NOT_ESTABLISHED) {
+    if (isStudioError(e) && e.hint === "lost_pilot_wait") {
       const session = await requireStudioSession().catch(() => null);
       if (session) {
         const assessed = await assessLostPilotWait({
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts b/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts
index 31ff510a..4b1f12e1 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts
@@ -66,9 +66,9 @@ export function formatInvestigationContinuationContext(
       (question.status === "OPEN" || question.status === "BLOCKED"),
   );
   if (openDeterminant.length > 0) {
-    lines.push("Questions déterminantes encore ouvertes:");
+    lines.push("Questions déterminantes encore ouvertes (réutiliser l'identifiant indiqué):");
     for (const question of openDeterminant.slice(0, 6)) {
-      lines.push(`• ${question.text.slice(0, 180)}`);
+      lines.push(`• id=${question.id} — ${question.text.slice(0, 180)}`);
     }
   }

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index 524a5391..9e4aad99 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -535,12 +535,17 @@ export async function bridgeNoraTurnToContractPreparation(
   // C16: DRAFT may be prepared incomplete (inspectable). READY stays blocked elsewhere.
   // remainingWork is NOT acceptance criteria — never slice(0,8) into businessCriteria.
   if (!input.attemptPrepare || !intentDetected || input.applicability === "unchanged_applicable") {
+    const blockedReason = !intentDetected
+      ? null
+      : input.applicability === "unchanged_applicable"
+        ? "Le contrat courant est confirmé inchangé — aucune nouvelle version."
+        : evaluated.contractReadyBlockedReason ?? "Préparation non engagée.";
     return {
       intentDetected,
       correctiveIntent,
       investigation: evaluated,
       prepared: null,
-      blockedReason: null,
+      blockedReason,
       cursorRedispatch: false,
     };
   }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 567286d7..c91e1c3f 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -2154,6 +2154,17 @@ export async function postUserMessageAndNora(
               workBranch: production?.workBranch ?? null,
             });
             preparedContract = bridge.prepared;
+            if (wantsPrepare && !preparedContract) {
+              const reason =
+                bridge.blockedReason ??
+                turn.conductor.investigation.contractReadyBlockedReason ??
+                "La préparation n'a pas abouti.";
+              const note = `Le contrat technique n'a pas été enregistré. ${reason}`;
+              reply = {
+                ...reply,
+                content: `${reply.content.trimEnd()}\n\n${note}`,
+              };
+            }
             if (!preparedContract) {
               try {
                 const { appendActivityEvent } = await import("./activity-projection");
diff --git a/projects/sfia-studio-next/web/src/domains/execution/contract-pilot-wait.ts b/projects/sfia-studio-next/web/src/domains/execution/contract-pilot-wait.ts
index 01c4da21..c446d463 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/contract-pilot-wait.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/contract-pilot-wait.ts
@@ -6,7 +6,7 @@

 import { and, eq, sql } from "drizzle-orm";
 import { db } from "@/db/client";
-import { cognitiveWorkCheckpoints, cognitiveWorks } from "@/db/schema";
+import { cognitiveWorkCheckpoints, cognitiveWorks, technicalContracts } from "@/db/schema";
 import {
   checkpointCognitiveWork,
   getCognitiveWork,
@@ -238,54 +238,154 @@ export async function restoreLostPilotWaitForDraft(input: {
   interruptCause: "AWAIT_PILOT";
   alreadyAdmissible: boolean;
 }> {
-  const assessed = await assessLostPilotWait(input);
-  if (!assessed.available) {
-    throw new StudioError("REQUIRES_REQUALIFICATION", assessed.reason, { exposeMessage: true });
-  }
-  const work = await getCognitiveWork({
-    pilotId: input.pilotId,
-    workId: assessed.workId,
-  });
-  if (work.ownerToken) {
-    throw new StudioError("CONFLICT", "Reprise refusée — un travail est déjà en cours", {
-      exposeMessage: true,
-    });
-  }
-  if (work.status === "OPEN" && work.interruptCause === "AWAIT_PILOT") {
+  return db.transaction(async (tx) => {
+    const contract = (
+      await tx
+        .select()
+        .from(technicalContracts)
+        .where(
+          and(
+            eq(technicalContracts.id, input.contractId),
+            eq(technicalContracts.projectId, input.projectId),
+            eq(technicalContracts.pilotId, input.pilotId),
+          ),
+        )
+        .for("update")
+        .limit(1)
+    )[0];
+    if (!contract) throw new StudioError("NOT_FOUND", "Contrat technique introuvable");
+    if (contract.status !== "DRAFT" && contract.status !== "NEEDS_REVISION") {
+      throw new StudioError(
+        "REQUIRES_REQUALIFICATION",
+        "Seule une version encore en préparation peut être reprise",
+        { exposeMessage: true },
+      );
+    }
+    if (!contract.cognitiveWorkId || contract.cognitiveRevision == null || !contract.preparationId) {
+      throw new StudioError(
+        "REQUIRES_REQUALIFICATION",
+        "Filiation du contrat incomplète — reprise impossible",
+        { exposeMessage: true },
+      );
+    }
+    const versions = await tx
+      .select({ id: technicalContracts.id, version: technicalContracts.version })
+      .from(technicalContracts)
+      .where(
+        and(
+          eq(technicalContracts.projectId, input.projectId),
+          eq(technicalContracts.pilotId, input.pilotId),
+          eq(technicalContracts.contractKey, contract.contractKey),
+        ),
+      );
+    const latest = versions.reduce((best, item) => (item.version > best.version ? item : best));
+    if (latest.id !== contract.id) {
+      throw new StudioError("REQUIRES_REQUALIFICATION", "Version historique — reprise refusée", {
+        exposeMessage: true,
+      });
+    }
+    const work = (
+      await tx
+        .select()
+        .from(cognitiveWorks)
+        .where(
+          and(
+            eq(cognitiveWorks.id, contract.cognitiveWorkId),
+            eq(cognitiveWorks.ownerPilotId, input.pilotId),
+          ),
+        )
+        .for("update")
+        .limit(1)
+    )[0];
+    if (!work) {
+      throw new StudioError("REQUIRES_REQUALIFICATION", "Travail cognitif introuvable", {
+        exposeMessage: true,
+      });
+    }
+    if (work.projectId && work.projectId !== input.projectId) {
+      throw new StudioError("ACCESS_DENIED", "Travail hors projet");
+    }
+    if (work.preparationId !== contract.preparationId) {
+      throw new StudioError(
+        "REQUIRES_REQUALIFICATION",
+        "Préparation du travail différente de celle du contrat",
+        { exposeMessage: true },
+      );
+    }
+    if (work.revision !== contract.cognitiveRevision) {
+      throw new StudioError(
+        "REQUIRES_REQUALIFICATION",
+        "Le travail a évolué après le contrat — la reprise ne court-circuite pas cette révision",
+        { exposeMessage: true },
+      );
+    }
+    if (work.ownerToken) {
+      throw new StudioError("CONFLICT", "Reprise refusée — un travail est déjà en cours", {
+        exposeMessage: true,
+      });
+    }
+    if (work.status === "OPEN" && work.interruptCause === "AWAIT_PILOT") {
+      return {
+        contractId: contract.id,
+        workId: work.id,
+        revision: work.revision,
+        interruptCause: "AWAIT_PILOT" as const,
+        alreadyAdmissible: true,
+      };
+    }
+    if (!lostPilotWait(work.status, work.interruptCause)) {
+      throw new StudioError(
+        "REQUIRES_REQUALIFICATION",
+        "Cet état n'est pas une attente perdue. Il n'est pas converti en attente du Pilote.",
+        { exposeMessage: true },
+      );
+    }
+    const checkpoint = (
+      await tx
+        .select({ cause: cognitiveWorkCheckpoints.cause })
+        .from(cognitiveWorkCheckpoints)
+        .where(
+          and(
+            eq(cognitiveWorkCheckpoints.workId, work.id),
+            eq(cognitiveWorkCheckpoints.revision, work.revision),
+          ),
+        )
+        .limit(1)
+    )[0];
+    if (!checkpoint || !LOST_WAIT_CHECKPOINT.has(checkpoint.cause)) {
+      throw new StudioError(
+        "REQUIRES_REQUALIFICATION",
+        "Aucune trace durable d'une attente perdue sur cette révision",
+        { exposeMessage: true },
+      );
+    }
+    const updated = await tx
+      .update(cognitiveWorks)
+      .set({ interruptCause: "AWAIT_PILOT", updatedAt: new Date() })
+      .where(
+        and(
+          eq(cognitiveWorks.id, work.id),
+          eq(cognitiveWorks.ownerPilotId, input.pilotId),
+          eq(cognitiveWorks.revision, work.revision),
+          eq(cognitiveWorks.status, "OPEN"),
+          sql`${cognitiveWorks.ownerToken} IS NULL`,
+          sql`(${cognitiveWorks.interruptCause} IS NULL OR ${cognitiveWorks.interruptCause} = 'CONTINUE')`,
+        ),
+      )
+      .returning({ id: cognitiveWorks.id, revision: cognitiveWorks.revision });
+    if (!updated[0] || updated[0].revision !== work.revision) {
+      throw new StudioError(
+        "CONFLICT",
+        "Reprise refusée — le travail a changé ou il est déjà repris",
+        { exposeMessage: true },
+      );
+    }
     return {
-      contractId: input.contractId,
+      contractId: contract.id,
       workId: work.id,
-      revision: work.revision,
-      interruptCause: "AWAIT_PILOT",
-      alreadyAdmissible: true,
+      revision: updated[0].revision,
+      interruptCause: "AWAIT_PILOT" as const,
+      alreadyAdmissible: false,
     };
-  }
-  const updated = await db
-    .update(cognitiveWorks)
-    .set({ interruptCause: "AWAIT_PILOT", updatedAt: new Date() })
-    .where(
-      and(
-        eq(cognitiveWorks.id, work.id),
-        eq(cognitiveWorks.ownerPilotId, input.pilotId),
-        eq(cognitiveWorks.revision, work.revision),
-        eq(cognitiveWorks.status, "OPEN"),
-        sql`${cognitiveWorks.ownerToken} IS NULL`,
-        sql`(${cognitiveWorks.interruptCause} IS NULL OR ${cognitiveWorks.interruptCause} = 'CONTINUE')`,
-      ),
-    )
-    .returning({ id: cognitiveWorks.id, revision: cognitiveWorks.revision });
-  if (!updated[0] || updated[0].revision !== assessed.revision) {
-    throw new StudioError(
-      "CONFLICT",
-      "Reprise refusée — le travail a changé ou il est déjà repris",
-      { exposeMessage: true },
-    );
-  }
-  return {
-    contractId: input.contractId,
-    workId: work.id,
-    revision: updated[0].revision,
-    interruptCause: "AWAIT_PILOT",
-    alreadyAdmissible: false,
-  };
+  });
 }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
index 29289367..15388830 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
@@ -616,12 +616,15 @@ export async function resolvePreparationContractKey(input: {
         .where(eq(technicalContracts.contractKey, input.contractKey.trim()))
         .limit(1)
     )[0];
-    if (row && (row.projectId !== input.projectId || row.pilotId !== input.pilotId)) {
+    if (!row) {
+      return { contractKey: null, interventionId: null, ambiguous: false };
+    }
+    if (row.projectId !== input.projectId || row.pilotId !== input.pilotId) {
       throw new StudioError("NOT_FOUND", "Contrat technique introuvable");
     }
     return {
-      contractKey: input.contractKey.trim(),
-      interventionId: row?.interventionId ?? null,
+      contractKey: row.contractKey,
+      interventionId: row.interventionId ?? null,
       ambiguous: false,
     };
   }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts
index 2b94881d..75a200fd 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts
@@ -14,6 +14,7 @@ import {
   evaluateContractReadiness as evaluateInvestigation,
   investigationAdmitsContractPreparation,
   openCognitiveWorkAdmitsPreparation,
+  PILOT_WAIT_NOT_ESTABLISHED,
 } from "@/domains/conversation/investigation-state";
 import {
   evaluateContractReadiness,
@@ -70,6 +71,9 @@ export async function qualifyTechnicalContractReadyServerSide(input: {
     if (!workAdmission.ok) {
       throw new StudioError("REQUIRES_REQUALIFICATION", workAdmission.reason, {
         exposeMessage: true,
+        ...(workAdmission.reason === PILOT_WAIT_NOT_ESTABLISHED
+          ? { hint: "lost_pilot_wait" }
+          : {}),
       });
     }
     // Origin revision stays on the contract. A later revision of the same work
diff --git a/projects/sfia-studio-next/web/src/lib/http-errors.ts b/projects/sfia-studio-next/web/src/lib/http-errors.ts
index 481ea9f5..26a2a858 100644
--- a/projects/sfia-studio-next/web/src/lib/http-errors.ts
+++ b/projects/sfia-studio-next/web/src/lib/http-errors.ts
@@ -23,17 +23,19 @@ export class StudioError extends Error {
   readonly code: StudioErrorCode;
   readonly httpStatus: number;
   readonly exposeMessage: boolean;
+  readonly hint?: string;

   constructor(
     code: StudioErrorCode,
     message: string,
-    opts?: { httpStatus?: number; exposeMessage?: boolean; cause?: unknown },
+    opts?: { httpStatus?: number; exposeMessage?: boolean; cause?: unknown; hint?: string },
   ) {
     super(message, opts?.cause !== undefined ? { cause: opts.cause } : undefined);
     this.name = "StudioError";
     this.code = code;
     this.httpStatus = opts?.httpStatus ?? defaultStatus(code);
     this.exposeMessage = opts?.exposeMessage ?? code !== "INTERNAL";
+    if (opts?.hint) this.hint = opts.hint;
   }
 }

@@ -122,7 +124,7 @@ export function toStudioError(e: unknown): StudioError {

 export function studioErrorResponse(e: unknown): {
   status: number;
-  body: { error: string; errorCategory: string; message?: string };
+  body: { error: string; errorCategory: string; message?: string; hint?: string };
 } {
   const err = toStudioError(e);
   return {
@@ -131,6 +133,7 @@ export function studioErrorResponse(e: unknown): {
       error: err.code,
       errorCategory: err.code,
       ...(err.exposeMessage ? { message: err.message } : {}),
+      ...(err.hint ? { hint: err.hint } : {}),
     },
   };
 }
diff --git a/projects/sfia-studio-next/web/tests/integration/contract-readiness-continuity.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/contract-readiness-continuity.pg.test.ts
index 41d2a33a..4caca347 100644
--- a/projects/sfia-studio-next/web/tests/integration/contract-readiness-continuity.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/contract-readiness-continuity.pg.test.ts
@@ -12,6 +12,7 @@ import {
   restoreLostPilotWaitForDraft,
   revertUnproducedPilotWait,
 } from "@/domains/execution/contract-pilot-wait";
+import { resolvePreparationContractKey } from "@/domains/execution/realization-continuity";
 import {
   createTechnicalContract,
   getTechnicalContract,
@@ -358,4 +359,16 @@ describe("contract readiness continuity", () => {
       }),
     ).rejects.toThrow(/évolué/i);
   });
+
+  it("does not treat a proposed contract key as an existing mission", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    const resolved = await resolvePreparationContractKey({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+    });
+    expect(resolved.contractKey).toBeNull();
+    expect(resolved.ambiguous).toBe(false);
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts b/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts
index 469f6b6e..0cfd2aac 100644
--- a/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts
@@ -4,6 +4,8 @@ import {
   technicalSaveStatus,
 } from "@/domains/conversation/investigation-persistence";
 import { lostPilotWait } from "@/domains/execution/contract-pilot-wait";
+import { formatInvestigationContinuationContext } from "@/domains/conversation/investigation-continuation";
+import { createEmptyInvestigation } from "@/domains/conversation/investigation-state";

 describe("technical save keeps the cause captured before claim", () => {
   it("drops the cause only when the durable work is complete", () => {
@@ -29,4 +31,20 @@ describe("technical save keeps the cause captured before claim", () => {
     expect(lostPilotWait("COMPLETE", null)).toBe(false);
     expect(lostPilotWait("RUNNING", null)).toBe(false);
   });
+
+  it("shows the stable question id to the next segment", () => {
+    const state = createEmptyInvestigation("préparer");
+    state.desiredOutcome = "un contrat";
+    state.questions = [
+      {
+        id: "target-repository",
+        text: "Quel dépôt ?",
+        status: "OPEN",
+        importance: "DETERMINANT",
+      },
+    ];
+    const block = formatInvestigationContinuationContext(state);
+    expect(block).toContain("id=target-repository");
+    expect(block).toContain("Quel dépôt ?");
+  });
 });
```
