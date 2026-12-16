# ATLAS-007 — Macro-lot robustesse Nora–Studio (cycle 8)

Date et heure : 2026-12-16 11:32 CET
delivery_id : ATLAS-007-ROBUSTNESS-2026-12-16
Verdict : READY FOR CHATGPT TECHNICAL REVIEW

## Instruction ChatGPT

Revoir le commit source `c09d195c6cff0189082e989a58f1f1d01a0aed41` (pas le parent `70da6d640`), le runtime DEV `http://127.0.0.1:3100` BUILD `geTGkSep7ghm45Cq2_Hp_`, les tests cités et les JSON historiques RECETTE. Vérifier les quatre axes, l'absence de modification des règles de capitalisation, et que la continuation échouée ne masque plus une réponse primaire utilisable lorsque seuls des faits knowledge/pilotage sont attestés. Arbitrer ensuite un GO RECETTE distinct. Branche projet distante volontairement non poussée.

## Git truth

| Élément | Valeur |
| --- | --- |
| HEAD initial | 70da6d640cef16777e5cbf213da026b785ae75f2 |
| HEAD local final | c09d195c6cff0189082e989a58f1f1d01a0aed41 |
| origin/fix/next-cognitive-production-continuity | 70da6d640 (non poussé) |
| origin/main | c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4 |
| Branche revue | sfia/review-atlas-007-dev-20261216 |
| SHA artefacts | 485eec7976671a876a5ee5e5bd5e4d4fd6cd65c0 |
| Arbre repo / web | ee4fab867e6cc4b36ae3d6b208a0851cee43e8bf / fa15ce4046bdd90c323362b6a73b019a96791992 |

## Quatre axes

1. Sorties structurées : `recoverReplyDraftField` n'accepte un non-string que s'il s'agit d'un seul champ markdown, text ou content. Les intents invalides sont écartés ; un intent valide indépendant est conservé. Pas de prose inventée.
2. Continuation : `primaryReplyStandsWithoutContinuation` laisse la réponse primaire en place si la continuation échoue et que les faits ne portent pas une identité documentaire, une publication ou un contrat encore absents du texte, ni un statut UNKNOWN. Le test documentaire qui exige `restitutionPending` reste vert.
3. Historique : une ligne sans bulle reste rendue dès qu'un `turnCommandId` et une base d'historique existent.
4. Activité : `d4.capitalisation` et `nora.effect.knowledge` forment une étape Capitalisation, sans répéter la ligne technique « Capitalisation D4 exécutée ».

Les règles métier du Journal et de la capitalisation ne sont pas modifiées.

## Preuves

- Unitaires : atlas-007, mission-continuity, activity-labels, knowledge-effect, activity banner : PASS.
- `nora-conversational-conduct` et `nora-conversational-ownership` (PG isolé port 5433) : PASS après correction de la référence `reply`.
- Build DEV : `geTGkSep7ghm45Cq2_Hp_`. Smoke `/login` 200.
- RECETTE inchangée : BUILD `ZfDbVYkDQaOrtoquAX_p2`, login 200.
- BEHAVIOR PROVEN Atlas : NOT RUN. Pas de nouveau tour Nora.

## Limites

- Pas de rejeu navigateur authentifié du fil Atlas (interdit par le mandat, données sur RECETTE).
- La récupération ne couvre pas un payload SDK entièrement redacté : l'échec explicite demeure.
- Campagne unitaire complète des 94 tests historiques non rejouée en bloc ; les suites directement touchées et la non-régression d'ownership le sont.

## Artefacts distants

- Code servi : https://github.com/mcleland147/sfia-workspace/commit/c09d195c6cff0189082e989a58f1f1d01a0aed41
- Manifeste : https://github.com/mcleland147/sfia-workspace/blob/485eec7976671a876a5ee5e5bd5e4d4fd6cd65c0/sfia-review-evidence/atlas-007/manifest.json
- Index : https://github.com/mcleland147/sfia-workspace/blob/485eec7976671a876a5ee5e5bd5e4d4fd6cd65c0/sfia-review-evidence/atlas-007/data-index.json
- Tours : https://github.com/mcleland147/sfia-workspace/blob/485eec7976671a876a5ee5e5bd5e4d4fd6cd65c0/sfia-review-evidence/atlas-007/turns.json
- Activité : https://github.com/mcleland147/sfia-workspace/blob/485eec7976671a876a5ee5e5bd5e4d4fd6cd65c0/sfia-review-evidence/atlas-007/activity.json

## Diff intégral 70da6d640..c09d195c6

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index d79b60405..9fc31c394 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 16/12/2026 — régression CONSERVE_ONLY ATLAS-007 (DEV local, non poussé)
+## ÉTAT COURANT — 16/12/2026 — macro-lot robustesse ATLAS-007 (DEV)
+
+delivery_id ATLAS-007-ROBUSTNESS-2026-12-16. Branche `fix/next-cognitive-production-continuity`, base `70da6d640cef16777e5cbf213da026b785ae75f2`. Quatre axes, sans modification des règles de capitalisation ni du Journal : récupération bornée de `replyDraft` (champ prose unique) et conservation des intents valides indépendants ; si la continuation post-effets échoue alors que la réponse primaire est utilisable et que les faits attestés sont knowledge/pilotage (pas une identité documentaire absente), la réponse primaire reste et `restitutionPending` n'est pas levé ; l'historique d'activité reste accessible sans bulle assistant ; la présentation d'activité regroupe `d4.capitalisation` / `nora.effect.knowledge` sous « Capitalisation ». PATCH `0.0.0-dev`, NO RELEASE. RECETTE `70da6d640` / `ZfDbVYkDQaOrtoquAX_p2` non mutée. ATLAS-007 OPEN jusqu'au retest.
+
+## ÉTAT HISTORIQUE — 16/12/2026 — régression CONSERVE_ONLY ATLAS-007

 delivery_id ATLAS-007-CONSERVE-REGRESSION-2026-12-16. Branche `fix/next-cognitive-production-continuity`. Base distant publiée `08cc4df6d` (cycle 13) — **nouveau commit local uniquement**, pas de push projet dans ce mandat. Cause : `conversationalRestitutionForEffects` bloquait `replyAllowsOwnerEffects` sur le chemin Studio `CONSERVE_ONLY_NO_PROVIDER` (replyDraft vide légitime). Correction : `isExplicitConserveOnlyOwnerTurn` (empreinte `CONSERVE_ONLY_NO_PROVIDER`) borne l’admission D4 REVISE pilote sans affaiblir ATLAS-007. Oracle `structured-output-isolation` aligné sur activité durable `nora.effect.document`. Validations : **94** tests (58 unit + 36 PG cycle 13), build `8UbTKwRNn-8Gy9kQZxoSx`. ATLAS-007 OPEN. READY FOR CHATGPT TECHNICAL REVIEW.

diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
index 3901d61ca..042dd1d08 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
@@ -194,7 +194,8 @@ export function NoraConversation(props: {
           {props.messages.map((m) => {
             const isNora = m.role === "assistant";
             const proj = isNora ? projectionByMessage.get(m.id) : undefined;
-            if (m.systemNotice && !m.content.trim()) {
+            const showHistory = Boolean(proj?.turnCommandId && props.activityHistoryBase);
+            if (m.systemNotice && !m.content.trim() && !showHistory && !proj?.restitutionPending) {
               return (
                 <div
                   key={m.id}
@@ -207,9 +208,14 @@ export function NoraConversation(props: {
               );
             }
             const showBubble = m.content.trim().length > 0 || Boolean(proj?.contractPreparation) || Boolean(proj?.bilanEffect);
-            if (!showBubble && !proj?.restitutionPending) return null;
+            if (!showBubble && !proj?.restitutionPending && !showHistory && !(m.systemNotice && !m.content.trim())) return null;
             return (
               <Fragment key={m.id}>
+              {m.systemNotice && !m.content.trim() ? (
+                <div className="fig-alert" role="status" data-testid="nora-system-notice">
+                  {m.systemNotice}
+                </div>
+              ) : null}
               {showBubble ? (
               <article
                 className={`fig-msg ${isNora ? "fig-msg-nora" : "fig-msg-pilot"}`}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index a7dfa16f2..23392d3a3 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -1227,6 +1227,48 @@ export function projectActivityPresentation(input: {
       const missionId = detailString(event.detail, "missionId") || `mission:${event.sequence}`;
       missionState.set(missionId, (event.status || "").toUpperCase());
     }
+    if (
+      phase === "d4.capitalisation" ||
+      phase.startsWith("nora.effect.knowledge") ||
+      phase.startsWith("nora.effect.pilotage") ||
+      phase.startsWith("nora.effect.document")
+    ) {
+      const family = phase.startsWith("nora.effect.pilotage")
+        ? "pilotage"
+        : phase.startsWith("nora.effect.document")
+          ? "document"
+          : "knowledge";
+      const stepKey = `owner-effect:${family}`;
+      const summary = (event.summary || "").trim();
+      const generic = /capitalisation d4 exécutée/i.test(summary);
+      let step = steps.find((item) => item.key === stepKey);
+      if (!step) {
+        step = {
+          key: stepKey,
+          offsetMs: offsetFrom(started, detailString(event.detail, "occurredAt") || event.createdAt),
+          state: stepState(event.status),
+          title: family === "pilotage" ? "Pilotage" : family === "document" ? "Document" : "Capitalisation",
+          description: null,
+          cognitiveTitle: null,
+          cognitivePurpose: null,
+          details: [],
+        };
+        steps.push(step);
+      }
+      if (summary && !generic && !step.details.some((detail) => detail.title === summary)) {
+        step.details.push({
+          key: `${stepKey}:${event.sequence}`,
+          title: summary.slice(0, 180),
+          coverage: (event.status || "").toUpperCase() === "FAILED" ? "FAILED" : "COMPLETE",
+          kind: "EFFECT",
+        });
+      }
+      const status = (event.status || "").toUpperCase();
+      if (status === "FAILED" || status === "UNKNOWN" || status === "LIMITED") {
+        step.state = stepState(event.status);
+      }
+      continue;
+    }
     if (phase === "nora.operation.settled") {
       const operationId = detailString(event.detail, "operationId");
       const step = operationId ? byOperation.get(operationId) : undefined;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
index fc02afbab..b28f6eab9 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
@@ -23,6 +23,33 @@ import { getDocumentRevision } from "@/domains/document/service";
 /** Marker the substituted transport recognizes. Not a sentence shown to the Pilote. */
 export const APPLICATIVE_FACTS_MARKER = "### Faits applicatifs confirmés";

+/**
+ * When continuation fails, a usable primary reply can stand if the only
+ * attested facts are knowledge or pilotage outcomes already projected in
+ * activity. A new document, publication or contract identity still requires
+ * the continuation (or an explicit pending) so the Pilot sees that identity.
+ */
+export function primaryReplyStandsWithoutContinuation(input: {
+  factsBlock: string;
+  primaryContent: string;
+}): boolean {
+  const primary = input.primaryContent.trim();
+  if (!primary) return false;
+  if (/status=UNKNOWN/i.test(input.factsBlock)) return false;
+  if (/activityInscription status=MISSED/.test(input.factsBlock)) return false;
+  for (const line of input.factsBlock.split("\n")) {
+    if (line.startsWith("document ") && /status=(AVAILABLE|CREATED|SAVING)/.test(line)) {
+      const id = line.match(/documentId=(\S+)/)?.[1];
+      if (!id || !primary.includes(id)) return false;
+    }
+    if (line.startsWith("publication ") && /outcome=/.test(line)) {
+      if (!/outcome=(REFUSED|NOT_EXECUTED|FAILED|REJECTED)/.test(line)) return false;
+    }
+    if (line.startsWith("contract ") && /recorded=true/.test(line)) return false;
+  }
+  return true;
+}
+
 export type MissionStatus =
   | "ACTIVE"
   | "AWAITING_PILOT_ACT"
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index 987e72a43..1a9d59694 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -724,6 +724,33 @@ function rejectMissingPilotRestitution(
   return { ok: false, reason: "REPLY_EMPTY" };
 }

+/**
+ * Recover replyDraft only when the prose is already a string.
+ * A one-field object { markdown|text|content: string } is the only non-string
+ * form treated as deterministic. Numbers, arrays and multi-field objects are refused.
+ */
+export function recoverReplyDraftField(value: unknown):
+  | { ok: true; text: string; recovered: boolean }
+  | { ok: false; reason: "REPLY_ABSENT" | "REPLY_NON_STRING" } {
+  if (typeof value === "string") {
+    if (value.length > REPLY_DRAFT_MAX_CHARS) return { ok: false, reason: "REPLY_ABSENT" };
+    return { ok: true, text: value, recovered: false };
+  }
+  if (value == null) return { ok: false, reason: "REPLY_ABSENT" };
+  if (typeof value === "object" && !Array.isArray(value)) {
+    const obj = value as Record<string, unknown>;
+    const keys = (["markdown", "text", "content"] as const).filter(
+      (key) => typeof obj[key] === "string" && (obj[key] as string).trim().length > 0,
+    );
+    if (keys.length === 1) {
+      const text = obj[keys[0]!] as string;
+      if (text.length > REPLY_DRAFT_MAX_CHARS) return { ok: false, reason: "REPLY_ABSENT" };
+      return { ok: true, text, recovered: true };
+    }
+  }
+  return { ok: false, reason: "REPLY_NON_STRING" };
+}
+
 export function acceptConversationalOutput(raw: unknown):
   | { ok: true; value: NoraTurnQualification; droppedEffects: boolean }
   | { ok: false; reason: string } {
@@ -735,10 +762,9 @@ export function acceptConversationalOutput(raw: unknown):
   delete record.editorialProduction;
   delete record.intentAdmissionRefusals;
   delete record.documentProposalIsolation;
-  const reply = record.replyDraft;
-  if (typeof reply !== "string" || reply.length > REPLY_DRAFT_MAX_CHARS) {
-    return { ok: false, reason: "REPLY_ABSENT" };
-  }
+  const recoveredReply = recoverReplyDraftField(record.replyDraft);
+  if (!recoveredReply.ok) return { ok: false, reason: recoveredReply.reason };
+  record.replyDraft = recoveredReply.text;
   const refused = new Map<string, string>();
   if (Array.isArray(record.intents)) {
     const parsed: QualifiedIntentItem[] = [];
@@ -802,7 +828,7 @@ export function acceptConversationalOutput(raw: unknown):
   const replyOnly = validateNoraTurnQualification({
     schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
     status: "QUALIFIED",
-    replyDraft: reply,
+    replyDraft: recoveredReply.text,
     intents: [],
     intentAdmissionRefusals: refusalRows(refused),
   });
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index e3c618132..97493d0f4 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -172,6 +172,7 @@ import {
 import type { ThreadTurnKind } from "@/domains/pilotage/thread-recovery";
 import {
   applicativeFactsForNora,
+  primaryReplyStandsWithoutContinuation,
   cognitiveContinueFromFacts,
   isPublicationPathClarificationResume,
   missionCorrelationKeys,
@@ -5892,9 +5893,19 @@ export async function postUserMessageAndNora(
             carriedResources = null;
           }
         }
+        const primaryStands = () =>
+          primaryReplyStandsWithoutContinuation({
+            factsBlock,
+            primaryContent: reply.content,
+          });
         if (workId && !carriedResources) {
-          continueFailedAfterEffect = true;
-          restitutionPending = true;
+          if (primaryStands()) {
+            continueFailedAfterEffect = false;
+            restitutionPending = false;
+          } else {
+            continueFailedAfterEffect = true;
+            restitutionPending = true;
+          }
         } else {
         const continued = await cognitiveContinueFromFacts({
           userText: content,
@@ -5929,6 +5940,10 @@ export async function postUserMessageAndNora(
           continued.qualification.status !== "UNAVAILABLE";
         if (restitutionUsable) {
           assistantBody = continued.content.trim();
+        } else if (primaryStands()) {
+          // Owner facts stay in durable activity. The primary cognitive reply remains.
+          continueFailedAfterEffect = false;
+          restitutionPending = false;
         } else {
           continueFailedAfterEffect = true;
           restitutionPending = true;
@@ -5939,7 +5954,7 @@ export async function postUserMessageAndNora(
             workId,
             state: "UNKNOWN",
           });
-          if (!persisted) {
+          if (!persisted && !primaryStands()) {
             continueFailedAfterEffect = true;
             restitutionPending = true;
           }
@@ -5949,17 +5964,32 @@ export async function postUserMessageAndNora(
             workId,
             state: "UNRECONCILED",
           });
-          if (!persisted) {
+          if (!persisted && !primaryStands()) {
             continueFailedAfterEffect = true;
             restitutionPending = true;
           }
         }
         }
       } catch {
-        continueFailedAfterEffect = true;
-        restitutionPending = true;
+        if (
+          primaryReplyStandsWithoutContinuation({
+            factsBlock,
+            primaryContent: reply.content,
+          })
+        ) {
+          continueFailedAfterEffect = false;
+          restitutionPending = false;
+        } else {
+          continueFailedAfterEffect = true;
+          restitutionPending = true;
+        }
       }
-    } else {
+    } else if (
+      !primaryReplyStandsWithoutContinuation({
+        factsBlock,
+        primaryContent: reply.content,
+      })
+    ) {
       continueFailedAfterEffect = true;
       restitutionPending = true;
     }
diff --git a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
index 0626ade17..b163a622a 100644
--- a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
@@ -1081,4 +1081,39 @@ describe("contextual operation titles", () => {
     expect(html).toContain("aria-expanded=\"false\"");
     expect(html).not.toContain("Git — README.md");
   });
+
+  it("surfaces capitalisation in the activity chronology without duplicating internal writes", () => {
+    const view = projectActivityPresentation({
+      active: false,
+      events: [
+        {
+          sequence: 1,
+          phase: "d4.capitalisation",
+          status: "COMPLETED",
+          summary: "Capitalisation D4 exécutée",
+          detail: {},
+        },
+        {
+          sequence: 2,
+          phase: "nora.effect.knowledge",
+          status: "COMPLETED",
+          summary: "La connaissance capitalisée a bien été enregistrée dans le Journal.",
+          detail: { kind: "KNOWLEDGE_EFFECT" },
+        },
+        {
+          sequence: 3,
+          phase: "nora.effect.knowledge",
+          status: "COMPLETED",
+          summary: "La mise à jour du sujet a bien été enregistrée dans le Journal.",
+          detail: { kind: "KNOWLEDGE_EFFECT" },
+        },
+      ],
+    });
+    const step = view.steps.find((item) => item.title === "Capitalisation");
+    expect(step).toBeTruthy();
+    expect(step?.details.map((detail) => detail.title)).toEqual([
+      "La connaissance capitalisée a bien été enregistrée dans le Journal.",
+      "La mise à jour du sujet a bien été enregistrée dans le Journal.",
+    ]);
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/atlas-007-reply-restitution.test.ts b/projects/sfia-studio-next/web/tests/unit/atlas-007-reply-restitution.test.ts
index e7aad32e6..5c9073a9a 100644
--- a/projects/sfia-studio-next/web/tests/unit/atlas-007-reply-restitution.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/atlas-007-reply-restitution.test.ts
@@ -119,6 +119,52 @@ describe("ATLAS-007 pilot restitution admission", () => {
     ).toBe(false);
   });

+  it("recovers a replyDraft that is a single markdown string field", () => {
+    const accepted = acceptConversationalOutput({
+      replyDraft: { markdown: "Les orientations sont retenues." },
+      intents: [],
+    });
+    expect(accepted.ok).toBe(true);
+    if (!accepted.ok) return;
+    expect(accepted.value.replyDraft).toBe("Les orientations sont retenues.");
+  });
+
+  it("refuses a non-string replyDraft that is not a single prose field", () => {
+    const accepted = acceptConversationalOutput({
+      replyDraft: { markdown: "A", text: "B" },
+      intents: [],
+    });
+    expect(accepted.ok).toBe(false);
+    if (accepted.ok) return;
+    expect(accepted.reason).toBe("REPLY_NON_STRING");
+  });
+
+  it("keeps a valid intent when a later intent has an invalid type", () => {
+    const accepted = acceptConversationalOutput({
+      replyDraft: "Voici les exemples demandés.",
+      intents: [
+        {
+          id: "keep-me",
+          capabilityId: "d4.record_knowledge",
+          mode: "REQUEST_EFFECT",
+          summary: "Acquis de maintenance",
+          parameters: {
+            knowledgeKind: "ACQUIS",
+            knowledgeStatement: "La maintenance est intégrée aux interventions ordinaires.",
+          },
+          constraints: [],
+          dependsOn: [],
+          sourceEvidence: [],
+        },
+        { id: "intents.1", capabilityId: 12, mode: "REQUEST_EFFECT" },
+      ],
+    });
+    expect(accepted.ok).toBe(true);
+    if (!accepted.ok) return;
+    expect(accepted.value.intents?.map((item) => item.id)).toEqual(["keep-me"]);
+    expect(accepted.droppedEffects).toBe(true);
+  });
+
   it("propagates schema diagnostics into streaming notes", () => {
     const notes = enrichStreamingNotesWithValidationDiagnostics(
       "PROVIDER_SCHEMA_OR_OUTPUT",
diff --git a/projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts b/projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts
index ceb81e9ae..98f585c1a 100644
--- a/projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts
@@ -4,6 +4,7 @@ import {
   attemptIsNoraMission,
   isNoraMissionPublicationKey,
   missionCorrelationKeys,
+  primaryReplyStandsWithoutContinuation,
 } from "@/domains/conversation/mission-continuity";

 describe("mission-continuity helpers", () => {
@@ -35,4 +36,47 @@ describe("mission-continuity helpers", () => {
     expect(facts).toContain("version=2");
     expect(facts).not.toMatch(/Résultat applicatif|J'ai |### Restitution/);
   });
+
+  it("keeps a usable primary reply when only knowledge facts are attested", () => {
+    const facts = applicativeFactsForNora({
+      knowledge: [
+        {
+          attempted: true,
+          status: "APPLIED",
+          proposalKind: "ACQUIS",
+          ownerRef: "acq_1",
+        },
+      ],
+    });
+    expect(
+      primaryReplyStandsWithoutContinuation({
+        factsBlock: facts,
+        primaryContent: "Voici les exemples.",
+      }),
+    ).toBe(true);
+    expect(
+      primaryReplyStandsWithoutContinuation({
+        factsBlock: facts,
+        primaryContent: "",
+      }),
+    ).toBe(false);
+  });
+
+  it("still requires continuation when a new document identity is absent from the reply", () => {
+    const facts = applicativeFactsForNora({
+      document: {
+        act: "CREATE",
+        status: "AVAILABLE",
+        documentId: "doc_9",
+        revisionId: "rev_9",
+        revisionNumber: 1,
+      },
+    });
+    expect(
+      primaryReplyStandsWithoutContinuation({
+        factsBlock: facts,
+        primaryContent: "```sfia-document\n# Cadrage\n```",
+      }),
+    ).toBe(false);
+  });
 });
```

## Programme

ATLAS-007 OPEN. B1 non modifié. N04 suspendu. N08 IN PROGRESS. NO RELEASE. NOT MERGED. NOT ADOPTED. Branche projet non poussée.
