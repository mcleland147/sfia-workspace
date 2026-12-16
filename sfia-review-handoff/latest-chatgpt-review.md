# ATLAS-007 — Finition après revue ChatGPT

Date et heure : 2026-12-16 12:08 CET
delivery_id : ATLAS-007-ROBUSTNESS-FINISH-2026-12-16
Verdict : READY WITH RESERVES

## Instruction ChatGPT

Relire le code exact `2fae956852b876e4c48da47c5970b2464420c946`, le diff depuis `c09d195c6`, le manifeste r2 et les extraits historiques. Vérifier que `ownerRestitutionStance` ne masque pas un écart technique, que le garde SDK ne reprend pas un conflit documentaire ni une autorité mélangée, et que les effets ne sont plus libellés « Consultée ». Le test navigateur Playwright a échoué au chargement du contexte projet : ne pas le compter comme une preuve Q3. Arbitrer ensuite un GO RECETTE distinct. Branche projet non poussée.

## Git

| Élément | SHA |
| --- | --- |
| Départ finition | c09d195c6cff0189082e989a58f1f1d01a0aed41 |
| Candidat servi | 2fae956852b876e4c48da47c5970b2464420c946 |
| origin/fix | 70da6d640cef16777e5cbf213da026b785ae75f2 (non poussé, ahead 3) |
| main | c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4 |
| Revue r1 intacte | 485eec7976671a876a5ee5e5bd5e4d4fd6cd65c0 |
| Revue r2 artefacts | 2fb04f8a84475c70351857f48526a9a83634d781 |
| DEV | http://127.0.0.1:3100 BUILD XzMqFLH4YHGexY0nmMINa login 200 |
| RECETTE | http://127.0.0.1:3200 BUILD ZfDbVYkDQaOrtoquAX_p2 inchangée |

Arbres : repo c6bb24c28ad1f12898ce6705a212cf6bbadfee7c, web 3b355eaa207097ab0650660c62f83372004f2bff.

## Écarts traités

- E1 : objet replyDraft accepté seulement s'il a une seule clé markdown, text ou content. Le garde SDK ne republie une sortie que si les refus sont SCHEMA_INVALID ou DOCUMENT_PROPOSAL_INVALID. Conflit source/proposition : refus. Les tests C01 et C03 de structured-output-isolation passent.
- E2 : la décision de laisser la réponse primaire s'appuie sur les états propriétaires (`ownerRestitutionStance`), plus sur le texte du factsBlock. Ownership perdu, activité non inscrite, ressources illisibles, exception et réconciliation non persistée maintiennent restitutionPending. La continuation reste appelée quand elle réussit (non-régression ownership PG).
- E3 : le rendu sans bulle conserve le lien d'historique. Preuve composant PASS. Playwright sur :3101 : échec, l'écran reste sur « Chargement du contexte projet ».
- E4 : couverture CONFIRMED / LIMITED / REFUSED / UNKNOWN. Libellé effet « Enregistré », pas « Consultée ». Déduplication par ownerRef. Deux résumés identiques avec deux ownerRef restent deux lignes.

Le Journal et ses règles de capitalisation ne sont pas modifiés.

## Qualification

- Suites nommées rejouées après correction, dont structured-output-isolation, conduct, ownership PG : PASS sur le dernier passage ciblé (105 tests sur le lot resserré).
- Build production : PASS, BUILD XzMqFLH4YHGexY0nmMINa.
- Q3 navigateur : NOT PASS.
- Lignes PG après correction : absentes, les tests annulés par rollback.
- Fenêtre D6 Atlas 09:40–10:00 UTC : aucune human_decisions. Ce n'est pas une preuve d'absence sur toute la journée.

## Liens

- Code : https://github.com/mcleland147/sfia-workspace/commit/2fae956852b876e4c48da47c5970b2464420c946
- Manifeste r2 : https://github.com/mcleland147/sfia-workspace/blob/2fb04f8a84475c70351857f48526a9a83634d781/sfia-review-evidence/atlas-007/manifest.json
- Index : https://github.com/mcleland147/sfia-workspace/blob/2fb04f8a84475c70351857f48526a9a83634d781/sfia-review-evidence/atlas-007/data-index.json
- Acquis historiques : https://github.com/mcleland147/sfia-workspace/blob/2fb04f8a84475c70351857f48526a9a83634d781/sfia-review-evidence/atlas-007/historical-acquis.json
- Synthèses : https://github.com/mcleland147/sfia-workspace/blob/2fb04f8a84475c70351857f48526a9a83634d781/sfia-review-evidence/atlas-007/historical-synthesis.json
- Décisions de la fenêtre : https://github.com/mcleland147/sfia-workspace/blob/2fb04f8a84475c70351857f48526a9a83634d781/sfia-review-evidence/atlas-007/historical-decisions-window.json
- JSON r1 inchangés : https://github.com/mcleland147/sfia-workspace/tree/485eec7976671a876a5ee5e5bd5e4d4fd6cd65c0/sfia-review-evidence/atlas-007

## Diff c09d195c6..2fae956

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 9fc31c394..0628d8881 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 16/12/2026 — macro-lot robustesse ATLAS-007 (DEV)
+## ÉTAT COURANT — 16/12/2026 — finition ATLAS-007 après revue ChatGPT
+
+delivery_id ATLAS-007-ROBUSTNESS-FINISH-2026-12-16. Base `c09d195c6`. Finition : `recoverReplyDraftField` n'accepte qu'un objet à une seule propriété `markdown|text|content` ; le garde SDK ne reprend une sortie rejetée que si les refus sont `SCHEMA_INVALID` ou `DOCUMENT_PROPOSAL_INVALID` ; un conflit source/proposition documentaire n'est pas effacé ; `ownerRestitutionStance` décide sur les états propriétaires, et un écart technique (ownership, activité non inscrite, ressources, réconciliation) maintient `restitutionPending` ; l'activité distingue un effet enregistré d'une source consultée et déduplique par `ownerRef`. Journal inchangé. NO RELEASE. RECETTE non mutée.
+
+## ÉTAT HISTORIQUE — 16/12/2026 — macro-lot robustesse ATLAS-007 (DEV)

 delivery_id ATLAS-007-ROBUSTNESS-2026-12-16. Branche `fix/next-cognitive-production-continuity`, base `70da6d640cef16777e5cbf213da026b785ae75f2`. Quatre axes, sans modification des règles de capitalisation ni du Journal : récupération bornée de `replyDraft` (champ prose unique) et conservation des intents valides indépendants ; si la continuation post-effets échoue alors que la réponse primaire est utilisable et que les faits attestés sont knowledge/pilotage (pas une identité documentaire absente), la réponse primaire reste et `restitutionPending` n'est pas levé ; l'historique d'activité reste accessible sans bulle assistant ; la présentation d'activité regroupe `d4.capitalisation` / `nora.effect.knowledge` sous « Capitalisation ». PATCH `0.0.0-dev`, NO RELEASE. RECETTE `70da6d640` / `ZfDbVYkDQaOrtoquAX_p2` non mutée. ATLAS-007 OPEN jusqu'au retest.

diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
index fd6adbbd8..67ff29fd7 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
@@ -17,8 +17,16 @@ export type NoraLiveActivityEvent = ActivityLabelInput & {
   createdAt?: string;
 };

-function coverageLabel(coverage: string): string {
+function coverageLabel(coverage: string, kind?: string): string {
   const value = coverage.toUpperCase();
+  if (kind === "EFFECT") {
+    if (value === "CONFIRMED" || value === "COMPLETED" || value === "COMPLETE") return "Enregistré";
+    if (value === "REFUSED" || value === "FAILED") return "Refusé";
+    if (value === "LIMITED" || value === "PARTIAL") return "Partiel";
+    if (value === "NOT_EXECUTED" || value === "SKIPPED") return "Non exécuté";
+    if (value === "UNKNOWN") return "Inconnu";
+    return "Observé";
+  }
   if (value === "DISCOVERED") return "Identifiée";
   if (value === "PARTIAL" || value === "LIMITED" || value === "STALE") return "Partielle";
   if (value === "DENIED" || value === "FAILED") return "Inaccessible";
@@ -113,7 +121,7 @@ export function ActivityChronology(props: {
                     <ul className="fig-nora-activity-step-sources">
                       {step.details.slice(0, shown[step.key] ?? 8).map((detail) => (
                         <li key={detail.key}>
-                          <span className="fig-nora-activity-coverage">{coverageLabel(detail.coverage)}</span>
+                          <span className="fig-nora-activity-coverage">{coverageLabel(detail.coverage, detail.kind)}</span>
                           <span className="fig-nora-activity-source-title">{detail.title}</span>
                         </li>
                       ))}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index 23392d3a3..a491fc554 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -1028,6 +1028,16 @@ function allocationFactFromAdmission(
   return fact;
 }

+function effectCoverage(status: string | null | undefined): string {
+  const value = (status || "").toUpperCase();
+  if (value === "COMPLETED" || value === "AVAILABLE" || value === "APPLIED") return "CONFIRMED";
+  if (value === "FAILED" || value === "REJECTED" || value === "FORBIDDEN") return "REFUSED";
+  if (value === "LIMITED" || value === "PARTIAL") return "LIMITED";
+  if (value === "NOT_EXECUTED" || value === "SKIPPED") return "NOT_EXECUTED";
+  if (value === "UNKNOWN") return "UNKNOWN";
+  return "UNKNOWN";
+}
+
 function stepState(status: string | null | undefined): ActivityPresentationStep["state"] {
   const value = (status || "").toUpperCase();
   if (value === "FAILED" || value === "DENIED") return "failed";
@@ -1241,6 +1251,8 @@ export function projectActivityPresentation(input: {
       const stepKey = `owner-effect:${family}`;
       const summary = (event.summary || "").trim();
       const generic = /capitalisation d4 exécutée/i.test(summary);
+      const ownerRef = detailString(event.detail, "ownerRef");
+      const identity = ownerRef || `${phase}:${event.sequence}`;
       let step = steps.find((item) => item.key === stepKey);
       if (!step) {
         step = {
@@ -1255,17 +1267,19 @@ export function projectActivityPresentation(input: {
         };
         steps.push(step);
       }
-      if (summary && !generic && !step.details.some((detail) => detail.title === summary)) {
+      const coverage = effectCoverage(event.status);
+      if (summary && !generic && !step.details.some((detail) => detail.key.endsWith(`:${identity}`))) {
         step.details.push({
-          key: `${stepKey}:${event.sequence}`,
+          key: `${stepKey}:${identity}`,
           title: summary.slice(0, 180),
-          coverage: (event.status || "").toUpperCase() === "FAILED" ? "FAILED" : "COMPLETE",
+          coverage,
           kind: "EFFECT",
         });
+        if (!step.description) step.description = summary.slice(0, 180);
       }
       const status = (event.status || "").toUpperCase();
-      if (status === "FAILED" || status === "UNKNOWN" || status === "LIMITED") {
-        step.state = stepState(event.status);
+      if (status === "FAILED" || status === "UNKNOWN" || status === "LIMITED" || status === "REJECTED") {
+        step.state = stepState(status === "REJECTED" ? "FAILED" : event.status);
       }
       continue;
     }
@@ -1324,6 +1338,11 @@ export function projectActivityPresentation(input: {
     }
   }

+  for (const step of steps) {
+    if (!step.key.startsWith("owner-effect:") || step.details.length > 0 || step.description) continue;
+    step.description = "Effet propriétaire signalé — détail métier non fourni.";
+  }
+
   const ambiguous = ambiguousSourceNames([...factsByStep.values()].flat());
   for (const step of steps) {
     const facts = factsByStep.get(step.key) ?? [];
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
index b28f6eab9..c4f4b662f 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
@@ -23,31 +23,81 @@ import { getDocumentRevision } from "@/domains/document/service";
 /** Marker the substituted transport recognizes. Not a sentence shown to the Pilote. */
 export const APPLICATIVE_FACTS_MARKER = "### Faits applicatifs confirmés";

+const OWNER_TERMINAL = new Set([
+  "AVAILABLE",
+  "APPLIED",
+  "CREATED",
+  "UPDATED",
+  "REJECTED",
+  "FORBIDDEN",
+  "FAILED",
+  "NOT_EXECUTED",
+  "SKIPPED",
+]);
+
+const PUBLICATION_CLOSED = new Set(["REFUSED", "NOT_EXECUTED", "FAILED", "REJECTED", "REFUSED_WRITE_DISABLED"]);
+
 /**
- * When continuation fails, a usable primary reply can stand if the only
- * attested facts are knowledge or pilotage outcomes already projected in
- * activity. A new document, publication or contract identity still requires
- * the continuation (or an explicit pending) so the Pilot sees that identity.
+ * Decide from structured owner results whether a further Nora generation is
+ * required. A non-empty primary reply is not enough. Technical gaps (ownership,
+ * missed activity inscription) stay visible and never clear a pending state.
  */
-export function primaryReplyStandsWithoutContinuation(input: {
-  factsBlock: string;
+export function ownerRestitutionStance(input: {
   primaryContent: string;
-}): boolean {
+  primaryStatus: string;
+  activityMissed: number;
+  ownershipHeld: boolean;
+  document?: { status?: string | null; documentId?: string | null } | null;
+  publicationAttempted?: boolean;
+  publicationOutcome?: string | null;
+  contractRecorded?: boolean;
+  knowledge?: Array<{ status?: string | null; attempted?: boolean } | null> | null;
+  pilotage?: Array<{ status?: string | null; attempted?: boolean } | null> | null;
+}): {
+  keepPrimaryWithoutContinuation: boolean;
+  continuationStillRequired: boolean;
+  technicalGap: boolean;
+} {
+  const technicalGap = !input.ownershipHeld || input.activityMissed > 0;
   const primary = input.primaryContent.trim();
-  if (!primary) return false;
-  if (/status=UNKNOWN/i.test(input.factsBlock)) return false;
-  if (/activityInscription status=MISSED/.test(input.factsBlock)) return false;
-  for (const line of input.factsBlock.split("\n")) {
-    if (line.startsWith("document ") && /status=(AVAILABLE|CREATED|SAVING)/.test(line)) {
-      const id = line.match(/documentId=(\S+)/)?.[1];
-      if (!id || !primary.includes(id)) return false;
-    }
-    if (line.startsWith("publication ") && /outcome=/.test(line)) {
-      if (!/outcome=(REFUSED|NOT_EXECUTED|FAILED|REJECTED)/.test(line)) return false;
-    }
-    if (line.startsWith("contract ") && /recorded=true/.test(line)) return false;
-  }
-  return true;
+  const primaryComplete = input.primaryStatus === "COMPLETE" && primary.length > 0;
+  const unsettled = (status: string | null | undefined, attempted: boolean | undefined) => {
+    if (attempted === false && !status) return false;
+    const st = (status ?? "").toUpperCase();
+    if (!st) return Boolean(attempted);
+    return !OWNER_TERMINAL.has(st);
+  };
+  const knowledgeOpen = (input.knowledge ?? []).some(
+    (row) => row && unsettled(row.status, row.attempted),
+  );
+  const pilotageOpen = (input.pilotage ?? []).some(
+    (row) => row && unsettled(row.status, row.attempted),
+  );
+  const docStatus = (input.document?.status ?? "").toUpperCase();
+  const documentNeedsVoice =
+    (docStatus === "AVAILABLE" || docStatus === "CREATED" || docStatus === "SAVING") &&
+    Boolean(input.document?.documentId) &&
+    !primary.includes(input.document?.documentId ?? "");
+  const publicationOutcome = (input.publicationOutcome ?? "").toUpperCase();
+  const publicationNeedsVoice =
+    Boolean(input.publicationAttempted) &&
+    publicationOutcome.length > 0 &&
+    !PUBLICATION_CLOSED.has(publicationOutcome);
+  const continuationStillRequired =
+    documentNeedsVoice ||
+    publicationNeedsVoice ||
+    Boolean(input.contractRecorded) ||
+    knowledgeOpen ||
+    pilotageOpen;
+  const hasTerminalOwnerEffect = [...(input.knowledge ?? []), ...(input.pilotage ?? [])].some(
+    (row) => row && row.attempted !== false && OWNER_TERMINAL.has((row.status ?? "").toUpperCase()),
+  );
+  return {
+    technicalGap,
+    continuationStillRequired,
+    keepPrimaryWithoutContinuation:
+      primaryComplete && !technicalGap && !continuationStillRequired && hasTerminalOwnerEffect,
+  };
 }

 export type MissionStatus =
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 79a70fdd8..721fdb0c5 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1196,7 +1196,15 @@ export function bindLiveStructuredOutputGuard(agent: {
         salvagedRaw = null;
       }
       const salvaged = acceptConversationalOutput(salvagedRaw);
-      if (salvaged.ok && salvaged.value.replyDraft.trim()) {
+      const salvageReasons = salvaged.ok
+        ? (salvaged.value.intentAdmissionRefusals ?? []).map((row) => row.reason)
+        : [];
+      const salvageIsBounded =
+        salvaged.ok &&
+        salvageReasons.every(
+          (reason) => reason === "SCHEMA_INVALID" || reason.startsWith("DOCUMENT_PROPOSAL_INVALID"),
+        );
+      if (salvaged.ok && salvaged.value.replyDraft.trim() && salvageIsBounded) {
         capture.recoveredLocallyValid = true;
         capture.locallyValid = false;
         capture.rule = salvaged.droppedEffects
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index 1a9d59694..6019d6949 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -726,8 +726,9 @@ function rejectMissingPilotRestitution(

 /**
  * Recover replyDraft only when the prose is already a string.
- * A one-field object { markdown|text|content: string } is the only non-string
- * form treated as deterministic. Numbers, arrays and multi-field objects are refused.
+ * The only non-string form accepted is an object whose single own property
+ * is markdown, text or content, and whose value is a non-empty string.
+ * Extra fields, numbers, arrays and multi-field objects are refused.
  */
 export function recoverReplyDraftField(value: unknown):
   | { ok: true; text: string; recovered: boolean }
@@ -739,14 +740,18 @@ export function recoverReplyDraftField(value: unknown):
   if (value == null) return { ok: false, reason: "REPLY_ABSENT" };
   if (typeof value === "object" && !Array.isArray(value)) {
     const obj = value as Record<string, unknown>;
-    const keys = (["markdown", "text", "content"] as const).filter(
-      (key) => typeof obj[key] === "string" && (obj[key] as string).trim().length > 0,
-    );
-    if (keys.length === 1) {
-      const text = obj[keys[0]!] as string;
-      if (text.length > REPLY_DRAFT_MAX_CHARS) return { ok: false, reason: "REPLY_ABSENT" };
-      return { ok: true, text, recovered: true };
+    const ownKeys = Object.keys(obj);
+    if (ownKeys.length !== 1) return { ok: false, reason: "REPLY_NON_STRING" };
+    const key = ownKeys[0]!;
+    if (key !== "markdown" && key !== "text" && key !== "content") {
+      return { ok: false, reason: "REPLY_NON_STRING" };
+    }
+    const text = obj[key];
+    if (typeof text !== "string" || text.trim().length === 0) {
+      return { ok: false, reason: "REPLY_NON_STRING" };
     }
+    if (text.length > REPLY_DRAFT_MAX_CHARS) return { ok: false, reason: "REPLY_ABSENT" };
+    return { ok: true, text, recovered: true };
   }
   return { ok: false, reason: "REPLY_NON_STRING" };
 }
@@ -784,6 +789,9 @@ export function acceptConversationalOutput(raw: unknown):
   if ("documentProposal" in record && record.documentProposal != null) {
     const parsed = DocumentProposalSchema.safeParse(record.documentProposal);
     if (!parsed.success) {
+      if (record.documentSource != null) {
+        return { ok: false, reason: "DOCUMENT_SOURCE_AND_PROPOSAL_CONFLICT" };
+      }
       delete record.documentProposal;
       refused.set("documentProposal", "DOCUMENT_PROPOSAL_INVALID");
     }
@@ -791,16 +799,11 @@ export function acceptConversationalOutput(raw: unknown):
   if (!record.schemaVersion) record.schemaVersion = SEMANTIC_QUALIFICATION_SCHEMA_VERSION;
   if (!record.status) record.status = "QUALIFIED";
   record.intentAdmissionRefusals = refusalRows(refused);
-  let validated = validateNoraTurnQualification(record, {
+  const validated = validateNoraTurnQualification(record, {
     preserveServerEditorialNotes: true,
   });
   if (!validated.ok && validated.reason === "DOCUMENT_SOURCE_AND_PROPOSAL_CONFLICT") {
-    delete record.documentProposal;
-    refused.set("documentProposal", validated.reason);
-    record.intentAdmissionRefusals = refusalRows(refused);
-    validated = validateNoraTurnQualification(record, {
-      preserveServerEditorialNotes: true,
-    });
+    return { ok: false, reason: validated.reason };
   }
   if (validated.ok) {
     dropUndiagnosedRefusals(validated.value, refused.keys());
@@ -833,8 +836,8 @@ export function acceptConversationalOutput(raw: unknown):
     intentAdmissionRefusals: refusalRows(refused),
   });
   if (!replyOnly.ok) return { ok: false, reason: "REPLY_UNUSABLE" };
-  const restitution = rejectMissingPilotRestitution(replyOnly.value);
-  if (!restitution.ok) return { ok: false, reason: restitution.reason };
+  const replyRestitution = rejectMissingPilotRestitution(replyOnly.value);
+  if (!replyRestitution.ok) return { ok: false, reason: replyRestitution.reason };
   return { ok: true, value: replyOnly.value, droppedEffects: refused.size > 0 };
 }

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 97493d0f4..009af74ee 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -172,7 +172,7 @@ import {
 import type { ThreadTurnKind } from "@/domains/pilotage/thread-recovery";
 import {
   applicativeFactsForNora,
-  primaryReplyStandsWithoutContinuation,
+  ownerRestitutionStance,
   cognitiveContinueFromFacts,
   isPublicationPathClarificationResume,
   missionCorrelationKeys,
@@ -5863,6 +5863,22 @@ export async function postUserMessageAndNora(
         contract: contractPreparation,
         activityMissed: activityMissedCount,
       });
+  const restitutionStance = ownerRestitutionStance({
+    primaryContent: reply.content,
+    primaryStatus: reply.status,
+    activityMissed: activityMissedCount,
+    ownershipHeld: !ownershipLostBeforeD4,
+    document: documentSave
+      ? { status: documentSave.status, documentId: documentSave.documentId ?? null }
+      : documentEffectForAck
+        ? { status: documentEffectForAck.status, documentId: documentEffectForAck.documentId ?? null }
+        : null,
+    publicationAttempted: Boolean(publicationEffectView?.attempted),
+    publicationOutcome: publicationEffectView?.outcome ?? null,
+    contractRecorded: Boolean(contractPreparation?.recorded),
+    knowledge: knowledgeEffectRecords,
+    pilotage: pilotageEffectRecords,
+  });
   if (!ownershipLostBeforeD4 && factsBlock.trim()) {
     if (await requireTurnOwnership(reserved.commandId, reserved.ownerToken)) {
       try {
@@ -5893,19 +5909,9 @@ export async function postUserMessageAndNora(
             carriedResources = null;
           }
         }
-        const primaryStands = () =>
-          primaryReplyStandsWithoutContinuation({
-            factsBlock,
-            primaryContent: reply.content,
-          });
         if (workId && !carriedResources) {
-          if (primaryStands()) {
-            continueFailedAfterEffect = false;
-            restitutionPending = false;
-          } else {
-            continueFailedAfterEffect = true;
-            restitutionPending = true;
-          }
+          continueFailedAfterEffect = true;
+          restitutionPending = true;
         } else {
         const continued = await cognitiveContinueFromFacts({
           userText: content,
@@ -5940,8 +5946,10 @@ export async function postUserMessageAndNora(
           continued.qualification.status !== "UNAVAILABLE";
         if (restitutionUsable) {
           assistantBody = continued.content.trim();
-        } else if (primaryStands()) {
-          // Owner facts stay in durable activity. The primary cognitive reply remains.
+        } else if (
+          restitutionStance.keepPrimaryWithoutContinuation &&
+          !restitutionStance.technicalGap
+        ) {
           continueFailedAfterEffect = false;
           restitutionPending = false;
         } else {
@@ -5954,7 +5962,7 @@ export async function postUserMessageAndNora(
             workId,
             state: "UNKNOWN",
           });
-          if (!persisted && !primaryStands()) {
+          if (!persisted) {
             continueFailedAfterEffect = true;
             restitutionPending = true;
           }
@@ -5964,32 +5972,17 @@ export async function postUserMessageAndNora(
             workId,
             state: "UNRECONCILED",
           });
-          if (!persisted && !primaryStands()) {
+          if (!persisted) {
             continueFailedAfterEffect = true;
             restitutionPending = true;
           }
         }
         }
       } catch {
-        if (
-          primaryReplyStandsWithoutContinuation({
-            factsBlock,
-            primaryContent: reply.content,
-          })
-        ) {
-          continueFailedAfterEffect = false;
-          restitutionPending = false;
-        } else {
-          continueFailedAfterEffect = true;
-          restitutionPending = true;
-        }
+        continueFailedAfterEffect = true;
+        restitutionPending = true;
       }
-    } else if (
-      !primaryReplyStandsWithoutContinuation({
-        factsBlock,
-        primaryContent: reply.content,
-      })
-    ) {
+    } else {
       continueFailedAfterEffect = true;
       restitutionPending = true;
     }
diff --git a/projects/sfia-studio-next/web/tests/e2e/atlas-007-activity-without-bubble.spec.ts b/projects/sfia-studio-next/web/tests/e2e/atlas-007-activity-without-bubble.spec.ts
new file mode 100644
index 000000000..60faac2ee
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/e2e/atlas-007-activity-without-bubble.spec.ts
@@ -0,0 +1,126 @@
+import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
+
+/**
+ * Isolated :3101. Empty assistant with a durable turn still exposes activity history.
+ * The fulfilled payload is a fixture shaped like the interrupted Atlas turn, not a RECETTE replay.
+ */
+
+async function login(page: Page) {
+  await page.goto("/login");
+  await page.getByRole("button", { name: "Pilote A (DEV)" }).click();
+  await page.waitForURL("**/portfolio");
+}
+
+async function createProject(request: APIRequestContext) {
+  const prep = await request.post("/api/preparations");
+  expect(prep.ok()).toBeTruthy();
+  const prepBody = (await prep.json()) as { preparationId: string; creationRevision: number };
+  const name = `Activite sans bulle ${Date.now()}`;
+  const patch = await request.patch(`/api/preparations/${prepBody.preparationId}`, {
+    data: {
+      previewName: name,
+      previewSummary: "Qualification de l'historique sans bulle.",
+      expectedCreationRevision: prepBody.creationRevision,
+    },
+  });
+  expect(patch.ok()).toBeTruthy();
+  const patched = (await patch.json()) as {
+    creationRevision?: number;
+    preparation?: { creationRevision?: number };
+  };
+  const revision =
+    patched.creationRevision ?? patched.preparation?.creationRevision ?? prepBody.creationRevision + 1;
+  const created = await request.post(`/api/preparations/${prepBody.preparationId}/create-project`, {
+    data: {
+      projectName: name,
+      expectedCreationRevision: revision,
+      idempotencyKey: `e2e-activity-${Date.now()}`,
+    },
+  });
+  expect(created.ok()).toBeTruthy();
+  const body = (await created.json()) as { projectId?: string };
+  expect(body.projectId).toBeTruthy();
+  return body.projectId!;
+}
+
+test("an empty assistant keeps the activity history", async ({ page }) => {
+  test.setTimeout(120_000);
+  await login(page);
+  const projectId = await createProject(page.request);
+  const turnCommandId = "tcmd_fixture_empty_assistant";
+  await page.route("**/api/projects/*/turns/*/activity**", async (route) => {
+    await route.fulfill({
+      status: 200,
+      contentType: "application/json",
+      body: JSON.stringify({
+        turnCommandId,
+        turnStatus: "UNKNOWN",
+        complete: true,
+        startedAt: "2026-12-16T09:43:03.000Z",
+        closedAt: "2026-12-16T09:44:09.000Z",
+        events: [
+          {
+            sequence: 1,
+            phase: "nora.effect.knowledge",
+            nature: "COMPLETED",
+            status: "COMPLETED",
+            summary: "La connaissance capitalisée a bien été enregistrée dans le Journal.",
+            detail: { kind: "KNOWLEDGE_EFFECT", ownerRef: "acq_fixture" },
+            createdAt: "2026-12-16T09:45:28.000Z",
+          },
+        ],
+      }),
+    });
+  });
+  await page.route("**/api/preparations/*/messages", async (route) => {
+    if (route.request().method() !== "POST") {
+      await route.continue();
+      return;
+    }
+    const sent = route.request().postDataJSON() as { content?: string };
+    await route.fulfill({
+      status: 200,
+      contentType: "application/json",
+      body: JSON.stringify({
+        status: "UNKNOWN",
+        messages: [
+          { id: "msg_pilot_empty", role: "user", content: sent.content ?? "", status: "COMPLETE" },
+          { id: "msg_nora_empty", role: "assistant", content: "", status: "INTERRUPTED" },
+        ],
+        turnProjection: {
+          messageId: "msg_nora_empty",
+          turnCommandId,
+          status: "UNKNOWN",
+          finalized: true,
+          continueChoices: [],
+          references: [],
+        },
+      }),
+    });
+  });
+  await page.goto(`/projects/${projectId}?surface=travail`);
+  const draft = page.getByTestId("thread-draft");
+  await expect(draft).toBeVisible({ timeout: 30_000 });
+  await draft.evaluate((el) => {
+    const field = el as HTMLTextAreaElement;
+    field.disabled = false;
+    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
+    setter?.call(field, "Montre l'historique sans bulle.");
+    field.dispatchEvent(new Event("input", { bubbles: true }));
+  });
+  await page.getByTestId("thread-send").evaluate((el) => {
+    (el as HTMLButtonElement).disabled = false;
+  });
+  await page.getByTestId("thread-send").click({ force: true });
+  const history = page.getByTestId("nora-activity-history");
+  await expect(history).toBeVisible();
+  await expect(page.getByTestId("nora-msg-assistant")).toHaveCount(0);
+  await history.locator("summary").click();
+  await expect(page.getByText("Capitalisation")).toBeVisible();
+  await expect(page.getByText("Enregistré")).toBeVisible();
+  await expect(page.getByText("Consultée")).toHaveCount(0);
+  await page.screenshot({
+    path: "tests/e2e/artifacts/atlas-007/01-history-without-bubble.png",
+    fullPage: false,
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
index b163a622a..cdd204fe8 100644
--- a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
@@ -2,6 +2,7 @@ import { createElement } from "react";
 import { renderToStaticMarkup } from "react-dom/server";
 import { describe, expect, it } from "vitest";
 import { ActivityChronology } from "@/components/figma/NoraLiveActivity";
+import { NoraConversation } from "@/components/figma/NoraConversation";
 import {
   buildActivityGroups,
   projectNoraActivityBadge,
@@ -1098,22 +1099,50 @@ describe("contextual operation titles", () => {
           phase: "nora.effect.knowledge",
           status: "COMPLETED",
           summary: "La connaissance capitalisée a bien été enregistrée dans le Journal.",
-          detail: { kind: "KNOWLEDGE_EFFECT" },
+          detail: { kind: "KNOWLEDGE_EFFECT", ownerRef: "acq_1" },
         },
         {
           sequence: 3,
           phase: "nora.effect.knowledge",
-          status: "COMPLETED",
-          summary: "La mise à jour du sujet a bien été enregistrée dans le Journal.",
-          detail: { kind: "KNOWLEDGE_EFFECT" },
+          status: "LIMITED",
+          summary: "La connaissance capitalisée a bien été enregistrée dans le Journal.",
+          detail: { kind: "KNOWLEDGE_EFFECT", ownerRef: "acq_2" },
         },
       ],
     });
     const step = view.steps.find((item) => item.title === "Capitalisation");
     expect(step).toBeTruthy();
-    expect(step?.details.map((detail) => detail.title)).toEqual([
-      "La connaissance capitalisée a bien été enregistrée dans le Journal.",
-      "La mise à jour du sujet a bien été enregistrée dans le Journal.",
-    ]);
+    expect(step?.description).toContain("Journal");
+    expect(step?.details.map((detail) => detail.coverage)).toEqual(["CONFIRMED", "LIMITED"]);
+    expect(step?.details).toHaveLength(2);
+  });
+
+  it("keeps the activity history link when the assistant bubble is empty", () => {
+    const html = renderToStaticMarkup(
+      createElement(NoraConversation, {
+        messages: [
+          { id: "msg_user", role: "user", content: "Bonjour", status: "COMPLETE" },
+          { id: "msg_nora", role: "assistant", content: "", status: "INTERRUPTED" },
+        ],
+        draft: "",
+        onDraft: () => undefined,
+        onSend: () => undefined,
+        activityHistoryBase: "/api/projects/proj_test/turns",
+        projections: [
+          {
+            messageId: "msg_nora",
+            turnCommandId: "tcmd_empty",
+            status: "UNKNOWN",
+            finalized: true,
+            actionable: false,
+            choices: [],
+            references: [],
+          },
+        ],
+      }),
+    );
+    expect(html).toContain("data-testid=\"nora-activity-history\"");
+    expect(html).toContain("Activité de cette réponse");
+    expect(html).not.toContain("nora-msg-assistant");
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/atlas-007-reply-restitution.test.ts b/projects/sfia-studio-next/web/tests/unit/atlas-007-reply-restitution.test.ts
index 5c9073a9a..7a78d1c7f 100644
--- a/projects/sfia-studio-next/web/tests/unit/atlas-007-reply-restitution.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/atlas-007-reply-restitution.test.ts
@@ -10,7 +10,7 @@ import {
 } from "@/domains/conversation/semantic-qualification";
 import { REPLY_DRAFT_MAX_CHARS } from "@/domains/conversation/conversational-composition/derive-text";
 import { isExplicitConserveOnlyOwnerTurn } from "@/domains/conversation/document-candidate";
-import { enrichStreamingNotesWithValidationDiagnostics } from "@/domains/conversation/nora-adapter";
+import { bindLiveStructuredOutputGuard, enrichStreamingNotesWithValidationDiagnostics } from "@/domains/conversation/nora-adapter";
 import { interruptionActivityNotice } from "@/domains/conversation/turn-projection";
 import { readFileSync } from "node:fs";
 import { join } from "node:path";
@@ -129,9 +129,9 @@ describe("ATLAS-007 pilot restitution admission", () => {
     expect(accepted.value.replyDraft).toBe("Les orientations sont retenues.");
   });

-  it("refuses a non-string replyDraft that is not a single prose field", () => {
+  it("refuses a replyDraft object that carries any extra field", () => {
     const accepted = acceptConversationalOutput({
-      replyDraft: { markdown: "A", text: "B" },
+      replyDraft: { markdown: "Texte déjà produit.", note: "" },
       intents: [],
     });
     expect(accepted.ok).toBe(false);
@@ -139,6 +139,24 @@ describe("ATLAS-007 pilot restitution admission", () => {
     expect(accepted.reason).toBe("REPLY_NON_STRING");
   });

+  it("recovers a single-field replyDraft at the SDK output guard", () => {
+    const agent = {
+      processFinalOutput(_output: string): unknown {
+        throw new Error("Invalid output type");
+      },
+    };
+    bindLiveStructuredOutputGuard(agent);
+    const value = agent.processFinalOutput(
+      JSON.stringify({
+        schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
+        status: "QUALIFIED",
+        replyDraft: { markdown: "Texte déjà produit par Nora." },
+        intents: [],
+      }),
+    ) as { replyDraft?: string };
+    expect(value.replyDraft).toBe("Texte déjà produit par Nora.");
+  });
+
   it("keeps a valid intent when a later intent has an invalid type", () => {
     const accepted = acceptConversationalOutput({
       replyDraft: "Voici les exemples demandés.",
diff --git a/projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts b/projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts
index 98f585c1a..6ed831596 100644
--- a/projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts
@@ -4,7 +4,7 @@ import {
   attemptIsNoraMission,
   isNoraMissionPublicationKey,
   missionCorrelationKeys,
-  primaryReplyStandsWithoutContinuation,
+  ownerRestitutionStance,
 } from "@/domains/conversation/mission-continuity";

 describe("mission-continuity helpers", () => {
@@ -37,46 +37,58 @@ describe("mission-continuity helpers", () => {
     expect(facts).not.toMatch(/Résultat applicatif|J'ai |### Restitution/);
   });

-  it("keeps a usable primary reply when only knowledge facts are attested", () => {
-    const facts = applicativeFactsForNora({
-      knowledge: [
-        {
-          attempted: true,
-          status: "APPLIED",
-          proposalKind: "ACQUIS",
-          ownerRef: "acq_1",
-        },
-      ],
+  it("keeps a usable primary reply when knowledge effects are terminal and inscribed", () => {
+    const stance = ownerRestitutionStance({
+      primaryContent: "Voici les exemples.",
+      primaryStatus: "COMPLETE",
+      activityMissed: 0,
+      ownershipHeld: true,
+      knowledge: [{ attempted: true, status: "APPLIED" }],
     });
+    expect(stance.keepPrimaryWithoutContinuation).toBe(true);
+    expect(stance.technicalGap).toBe(false);
+    expect(stance.continuationStillRequired).toBe(false);
+  });
+
+  it("does not hide a technical gap or an unknown owner result behind the primary reply", () => {
     expect(
-      primaryReplyStandsWithoutContinuation({
-        factsBlock: facts,
+      ownerRestitutionStance({
         primaryContent: "Voici les exemples.",
-      }),
+        primaryStatus: "COMPLETE",
+        activityMissed: 1,
+        ownershipHeld: true,
+        knowledge: [{ attempted: true, status: "APPLIED" }],
+      }).keepPrimaryWithoutContinuation,
+    ).toBe(false);
+    expect(
+      ownerRestitutionStance({
+        primaryContent: "Voici les exemples.",
+        primaryStatus: "COMPLETE",
+        activityMissed: 0,
+        ownershipHeld: false,
+        knowledge: [{ attempted: true, status: "APPLIED" }],
+      }).technicalGap,
     ).toBe(true);
     expect(
-      primaryReplyStandsWithoutContinuation({
-        factsBlock: facts,
-        primaryContent: "",
-      }),
-    ).toBe(false);
+      ownerRestitutionStance({
+        primaryContent: "Voici les exemples.",
+        primaryStatus: "COMPLETE",
+        activityMissed: 0,
+        ownershipHeld: true,
+        knowledge: [{ attempted: true, status: "UNKNOWN" }],
+      }).continuationStillRequired,
+    ).toBe(true);
   });

   it("still requires continuation when a new document identity is absent from the reply", () => {
-    const facts = applicativeFactsForNora({
-      document: {
-        act: "CREATE",
-        status: "AVAILABLE",
-        documentId: "doc_9",
-        revisionId: "rev_9",
-        revisionNumber: 1,
-      },
+    const stance = ownerRestitutionStance({
+      primaryContent: "```sfia-document\n# Cadrage\n```",
+      primaryStatus: "COMPLETE",
+      activityMissed: 0,
+      ownershipHeld: true,
+      document: { status: "AVAILABLE", documentId: "doc_9" },
     });
-    expect(
-      primaryReplyStandsWithoutContinuation({
-        factsBlock: facts,
-        primaryContent: "```sfia-document\n# Cadrage\n```",
-      }),
-    ).toBe(false);
+    expect(stance.keepPrimaryWithoutContinuation).toBe(false);
+    expect(stance.continuationStillRequired).toBe(true);
   });
 });
```

## Programme

ATLAS-007 OPEN. N04 suspendu. N08 IN PROGRESS. NO RELEASE. NOT MERGED. NOT ADOPTED. Pas de GO RECETTE dans ce cycle.
