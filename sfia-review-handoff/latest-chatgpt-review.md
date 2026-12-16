# ATLAS-007 — Sécurisation avant RECETTE

Date et heure : 2026-12-16 13:08 CET
delivery_id : ATLAS-007-ROBUSTNESS-FINALIZATION-20261216
Verdict : READY WITH RESERVES

## Instruction ChatGPT

Relire le code exact dea88e489d082ebcb68a5d1204a408dcb8af4068, le diff depuis 2fae956, et le manifeste r3. Vérifier qu'un effet knowledge APPLIED ne lève plus restitutionPending lorsqu'un document ou une publication reste non établi, et que ownerRef survit à projectPublicActivityDetail. Ne pas compter cela comme une preuve navigateur ni comme un GO RECETTE. La branche projet n'est pas poussée.

## Git

| Élément | SHA |
| --- | --- |
| Départ | 2fae956852b876e4c48da47c5970b2464420c946 |
| Candidat servi | dea88e489d082ebcb68a5d1204a408dcb8af4068 |
| origin/fix | 70da6d640cef16777e5cbf213da026b785ae75f2 (ahead 4, non poussé) |
| main | c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4 |
| r1 | 485eec7976671a876a5ee5e5bd5e4d4fd6cd65c0 |
| r2 | 2fb04f8a84475c70351857f48526a9a83634d781 |
| r3 artefacts | eea30aa81c3fa0b02975c2b1b2c0dac58e1b414c |
| Arbre repo / web | cc620176bfbceb040e02bece56097801a3aad77b / 45add213e44f86b6bacb6f6e50154cdfba8b9727 |

DEV http://127.0.0.1:3100 login 200, BUILD WWfxR0tbFwMWDKNa0lvrt.
RECETTE http://127.0.0.1:3200 login 200, BUILD ZfDbVYkDQaOrtoquAX_p2, SHA 70da6d640.

## E1

ownerRestitutionStance traite désormais un document UNKNOWN, FAILED, SAVING, PARTIAL, ou sans statut, et une publication tentée sans résultat établi, comme une suite non résolue. Un knowledge APPLIED ne suffit plus à lever restitutionPending. La prose primaire n'est remplacée que si la continuation réussit. Ownership, activité non inscrite et réconciliation non persistée restent des écarts techniques.

## E2

projectPublicActivityDetail laisse passer ownerRef seulement s'il a la forme acq_, subj_, ksr_, dec_, doc_, rev_ ou opn_, et subjectTitle comme texte court. ownerToken est rejeté. La présentation déduplique sur cette identité projetée et une mise à jour ultérieure remplace le statut. Le titre de sujet s'affiche lorsqu'il est dans le détail public.

## Tests

109 PASS, 0 échec, sur ce SHA :

- tests/unit/mission-continuity.test.ts
- tests/unit/activity-labels.test.ts
- tests/unit/atlas-007-reply-restitution.test.ts
- tests/unit/structured-output-isolation.test.ts
- tests/unit/nora-conversational-conduct.test.ts
- tests/integration/nora-conversational-ownership.pg.test.ts

Build production PASS. Navigateur : NOT RE-RUN. La réserve Playwright du candidat précédent est conservée. Les tests PG s'annulent : aucune ligne durable E1/E2 n'a été exportée. Le JSON publié est une fixture des assertions, pas une observation RECETTE.

## Liens

- Code : https://github.com/mcleland147/sfia-workspace/commit/dea88e489d082ebcb68a5d1204a408dcb8af4068
- Manifeste : https://github.com/mcleland147/sfia-workspace/blob/eea30aa81c3fa0b02975c2b1b2c0dac58e1b414c/sfia-review-evidence/atlas-007/manifest.json
- Index : https://github.com/mcleland147/sfia-workspace/blob/eea30aa81c3fa0b02975c2b1b2c0dac58e1b414c/sfia-review-evidence/atlas-007/data-index.json
- Observations : https://github.com/mcleland147/sfia-workspace/blob/eea30aa81c3fa0b02975c2b1b2c0dac58e1b414c/sfia-review-evidence/atlas-007/e1-e2-observed.json
- SHA-256 du JSON d'observations : 133c0f77d5bdca631df0965374224709a0b1932237f26c394d55748f55eb99d3

## Diff 2fae956..dea88e489

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 0628d8881..3616e771a 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 16/12/2026 — finition ATLAS-007 après revue ChatGPT
+## ÉTAT COURANT — 16/12/2026 — sécurisation ATLAS-007 avant RECETTE
+
+delivery_id ATLAS-007-ROBUSTNESS-FINALIZATION-20261216. Base `2fae956`. Un document, une publication ou un contrat non établi empêche de lever `restitutionPending` même si un effet knowledge est déjà APPLIED. `ownerRef` et `subjectTitle` passent l'allowlist publique sous contrôle de forme ; la déduplication suit cette identité projetée et une mise à jour ultérieure remplace le statut. Journal inchangé. NO RELEASE. RECETTE non mutée.
+
+## ÉTAT HISTORIQUE — 16/12/2026 — finition ATLAS-007 après revue ChatGPT

 delivery_id ATLAS-007-ROBUSTNESS-FINISH-2026-12-16. Base `c09d195c6`. Finition : `recoverReplyDraftField` n'accepte qu'un objet à une seule propriété `markdown|text|content` ; le garde SDK ne reprend une sortie rejetée que si les refus sont `SCHEMA_INVALID` ou `DOCUMENT_PROPOSAL_INVALID` ; un conflit source/proposition documentaire n'est pas effacé ; `ownerRestitutionStance` décide sur les états propriétaires, et un écart technique (ownership, activité non inscrite, ressources, réconciliation) maintient `restitutionPending` ; l'activité distingue un effet enregistré d'une source consultée et déduplique par `ownerRef`. Journal inchangé. NO RELEASE. RECETTE non mutée.

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index a491fc554..a1e33be18 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -1252,6 +1252,7 @@ export function projectActivityPresentation(input: {
       const summary = (event.summary || "").trim();
       const generic = /capitalisation d4 exécutée/i.test(summary);
       const ownerRef = detailString(event.detail, "ownerRef");
+      const subjectTitle = detailString(event.detail, "subjectTitle");
       const identity = ownerRef || `${phase}:${event.sequence}`;
       let step = steps.find((item) => item.key === stepKey);
       if (!step) {
@@ -1268,15 +1269,21 @@ export function projectActivityPresentation(input: {
         steps.push(step);
       }
       const coverage = effectCoverage(event.status);
-      if (summary && !generic && !step.details.some((detail) => detail.key.endsWith(`:${identity}`))) {
+      const detailKey = `${stepKey}:${identity}`;
+      const existing = step.details.find((detail) => detail.key === detailKey);
+      if (existing) {
+        existing.coverage = coverage;
+        if (summary && !generic) existing.title = summary.slice(0, 180);
+      } else if (summary && !generic) {
         step.details.push({
-          key: `${stepKey}:${identity}`,
+          key: detailKey,
           title: summary.slice(0, 180),
           coverage,
           kind: "EFFECT",
         });
-        if (!step.description) step.description = summary.slice(0, 180);
       }
+      if (subjectTitle && !step.description) step.description = subjectTitle.slice(0, 160);
+      else if (!step.description && summary && !generic) step.description = summary.slice(0, 180);
       const status = (event.status || "").toUpperCase();
       if (status === "FAILED" || status === "UNKNOWN" || status === "LIMITED" || status === "REJECTED") {
         step.state = stepState(status === "REJECTED" ? "FAILED" : event.status);
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
index e88834cc4..a7c1efe10 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
@@ -217,8 +217,12 @@ const PUBLIC_DETAIL_KEYS = [
   "recovered",
   "limit",
   "allocationRole",
+  "ownerRef",
+  "subjectTitle",
 ] as const;

+const OWNER_REF_PUBLIC = /^(acq|subj|ksr|dec|doc|rev|opn)_[A-Za-z0-9-]{8,80}$/;
+
 const TERMINAL_TURN = new Set([
   "COMPLETE",
   "COMPLETED",
@@ -282,6 +286,17 @@ export function projectPublicActivityDetail(raw: Record<string, unknown>): Recor
       if (value === "PRIMARY" || value === "COMPLEMENTARY") detail.allocationRole = value;
       continue;
     }
+    if (key === "ownerRef") {
+      if (typeof value === "string" && OWNER_REF_PUBLIC.test(value)) detail.ownerRef = value;
+      continue;
+    }
+    if (key === "subjectTitle" && typeof value === "string") {
+      const title = redactPublicText(value).trim().slice(0, 160);
+      if (title && !/^(acq|subj|ksr|tcmd|op)_/i.test(title) && !/token|secret/i.test(title)) {
+        detail.subjectTitle = title;
+      }
+      continue;
+    }
     if (typeof value === "string") detail[key] = redactPublicText(value).slice(0, 500);
     else if (typeof value === "number" && Number.isFinite(value)) detail[key] = value;
     else if (typeof value === "boolean") detail[key] = value;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
index c4f4b662f..4b556fc97 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
@@ -74,17 +74,28 @@ export function ownerRestitutionStance(input: {
     (row) => row && unsettled(row.status, row.attempted),
   );
   const docStatus = (input.document?.status ?? "").toUpperCase();
-  const documentNeedsVoice =
-    (docStatus === "AVAILABLE" || docStatus === "CREATED" || docStatus === "SAVING") &&
+  const documentPresent = Boolean(input.document && (input.document.status || input.document.documentId));
+  const documentUnsettled =
+    documentPresent &&
+    (docStatus === "UNKNOWN" ||
+      docStatus === "FAILED" ||
+      docStatus === "SAVING" ||
+      docStatus === "PARTIAL" ||
+      docStatus === "");
+  const documentIdentityMissing =
+    (docStatus === "AVAILABLE" || docStatus === "CREATED") &&
     Boolean(input.document?.documentId) &&
     !primary.includes(input.document?.documentId ?? "");
   const publicationOutcome = (input.publicationOutcome ?? "").toUpperCase();
   const publicationNeedsVoice =
     Boolean(input.publicationAttempted) &&
-    publicationOutcome.length > 0 &&
-    !PUBLICATION_CLOSED.has(publicationOutcome);
+    (publicationOutcome.length === 0 ||
+      publicationOutcome === "UNKNOWN" ||
+      publicationOutcome === "PARTIAL" ||
+      !PUBLICATION_CLOSED.has(publicationOutcome));
   const continuationStillRequired =
-    documentNeedsVoice ||
+    documentUnsettled ||
+    documentIdentityMissing ||
     publicationNeedsVoice ||
     Boolean(input.contractRecorded) ||
     knowledgeOpen ||
diff --git a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
index cdd204fe8..4435976e1 100644
--- a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
@@ -2,6 +2,7 @@ import { createElement } from "react";
 import { renderToStaticMarkup } from "react-dom/server";
 import { describe, expect, it } from "vitest";
 import { ActivityChronology } from "@/components/figma/NoraLiveActivity";
+import { projectPublicActivityDetail } from "@/domains/conversation/activity-projection";
 import { NoraConversation } from "@/components/figma/NoraConversation";
 import {
   buildActivityGroups,
@@ -1117,6 +1118,69 @@ describe("contextual operation titles", () => {
     expect(step?.details).toHaveLength(2);
   });

+  it("keeps distinct owner effects after the public projection allowlist", () => {
+    const raw = [
+      {
+        sequence: 1,
+        phase: "nora.effect.knowledge",
+        status: "COMPLETED",
+        summary: "Nouvel acquis enregistré.",
+        detail: {
+          kind: "KNOWLEDGE_EFFECT",
+          ownerRef: "acq_acc9e86f-136d-4dad-998c",
+          subjectTitle: "Objectif et périmètre d’Atlas",
+          ownerToken: "secret-token",
+        },
+      },
+      {
+        sequence: 2,
+        phase: "nora.effect.knowledge",
+        status: "COMPLETED",
+        summary: "Nouvel acquis enregistré.",
+        detail: {
+          kind: "KNOWLEDGE_EFFECT",
+          ownerRef: "acq_93922a58-2143-4910-a66f",
+          subjectTitle: "Objectif et périmètre d’Atlas",
+        },
+      },
+      {
+        sequence: 3,
+        phase: "nora.effect.knowledge",
+        status: "COMPLETED",
+        summary: "Nouvel acquis enregistré.",
+        detail: {
+          kind: "KNOWLEDGE_EFFECT",
+          ownerRef: "acq_acc9e86f-136d-4dad-998c",
+          subjectTitle: "Objectif et périmètre d’Atlas",
+        },
+      },
+      {
+        sequence: 4,
+        phase: "nora.effect.knowledge",
+        status: "UNKNOWN",
+        summary: "L'issue de la connaissance capitalisée reste à confirmer.",
+        detail: {
+          kind: "KNOWLEDGE_EFFECT",
+          ownerRef: "acq_acc9e86f-136d-4dad-998c",
+        },
+      },
+    ];
+    const events = raw.map((event) => ({
+      ...event,
+      detail: projectPublicActivityDetail(event.detail),
+    }));
+    expect(events[0]?.detail.ownerToken).toBeUndefined();
+    expect(events[0]?.detail.ownerRef).toBe("acq_acc9e86f-136d-4dad-998c");
+    expect(events[0]?.detail.subjectTitle).toBe("Objectif et périmètre d’Atlas");
+    const view = projectActivityPresentation({ active: false, events });
+    const step = view.steps.find((item) => item.title === "Capitalisation");
+    expect(step?.description).toBe("Objectif et périmètre d’Atlas");
+    expect(step?.details).toHaveLength(2);
+    expect(step?.details.find((detail) => detail.key.endsWith("acq_acc9e86f-136d-4dad-998c"))?.coverage).toBe(
+      "UNKNOWN",
+    );
+  });
+
   it("keeps the activity history link when the assistant bubble is empty", () => {
     const html = renderToStaticMarkup(
       createElement(NoraConversation, {
diff --git a/projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts b/projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts
index 6ed831596..8608592b0 100644
--- a/projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts
@@ -80,6 +80,34 @@ describe("mission-continuity helpers", () => {
     ).toBe(true);
   });

+  it("does not let a confirmed knowledge effect hide a document UNKNOWN", () => {
+    const stance = ownerRestitutionStance({
+      primaryContent: "Voici les exemples demandés.",
+      primaryStatus: "COMPLETE",
+      activityMissed: 0,
+      ownershipHeld: true,
+      knowledge: [{ attempted: true, status: "APPLIED" }],
+      document: { status: "UNKNOWN", documentId: null },
+    });
+    expect(stance.keepPrimaryWithoutContinuation).toBe(false);
+    expect(stance.continuationStillRequired).toBe(true);
+    expect(stance.technicalGap).toBe(false);
+  });
+
+  it("treats an attempted publication without an established outcome as unresolved", () => {
+    const stance = ownerRestitutionStance({
+      primaryContent: "Voici les exemples demandés.",
+      primaryStatus: "COMPLETE",
+      activityMissed: 0,
+      ownershipHeld: true,
+      knowledge: [{ attempted: true, status: "APPLIED" }],
+      publicationAttempted: true,
+      publicationOutcome: "",
+    });
+    expect(stance.keepPrimaryWithoutContinuation).toBe(false);
+    expect(stance.continuationStillRequired).toBe(true);
+  });
+
   it("still requires continuation when a new document identity is absent from the reply", () => {
     const stance = ownerRestitutionStance({
       primaryContent: "```sfia-document\n# Cadrage\n```",
```

## Programme

ATLAS-007 OPEN. N04 suspendu. N08 IN PROGRESS. NO RELEASE. NOT MERGED. NOT ADOPTED. Pas de GO RECETTE.
