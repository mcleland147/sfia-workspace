# ATLAS-007 — Corrective delivery restitution Nora (DEV)

Date du rapport : 2026-12-16 06:42 CET (2026-12-16T05:42:00Z UTC)
Cycle : 8 — Delivery / implémentation (RUN correction bornée)
Profil : Standard · Typologie : RUN
delivery_id : ATLAS-007-CORRECTIVE-2026-12-16

## Instruction ChatGPT (SFIA §9.1 — obligatoire)

Consulter ce handoff distant avant toute synthèse. Vérifier le rapport, les diffs, les sources et les preuves ci-dessous. Produire verdict technique, réserves et prochaine décision Morris. **Ne pas** fermer ATLAS-007 ni B1 sur la seule base des tests déterministes — le retest RECETTE naturel reste requis.

## Verdict delivery

**READY FOR CHATGPT TECHNICAL REVIEW**

| Programme | État |
| --- | --- |
| ATLAS-007 | **OPEN** (correctif DEV livré, retest RECETTE Morris requis) |
| ATLAS-004 | Non rouvert — tests attachment 16/16 PASS |
| B1 | **OPEN** (pas de correction journal forcée dans ce lot) |
| N04 | Scénario Atlas touché **bloqué** jusqu’au retest |
| N08 | IN PROGRESS |
| NO RELEASE · NOT MERGED · NOT ADOPTED · pas de push branche projet |

## 1. Git truth (avant / après)

| Élément | Valeur |
| --- | --- |
| Repository | `mcleland147/sfia-workspace` |
| Worktree DEV | `/Users/morris/Projects/sfia-wt-next-cognitive-production-continuity` |
| Branche | `fix/next-cognitive-production-continuity` |
| HEAD avant correctif | `3ccaeee1b9433cbc167fa125a50023d82afd789d` |
| HEAD candidat (commit local) | `cb00708f2d949de62e2dc7bfc6993c565bd22810` |
| Base main | `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4` |
| RECETTE servie (inchangée) | source `78ab76967c0d4549e08f7fe75f6f50e388ba81ee`, arbre web `5f0855f6d6104061b908b724932ad0de36e9fabb`, BUILD `ShxbfWI1hel12IQm8rJ3U`, :3200 |
| DEV BUILD qualité | `Vg2w3rm4ijwc6Votg3bHF` |
| DEV smoke | `curl http://127.0.0.1:3100/login` → **200** |
| Non suivis (attendus) | `.tmp-sfia-review/`, manifeste RECETTE préexistant |

Handoff investigation précédent : `036d61a1d3d8edfb9d249107f8e5a3bd03c86d86`.

## 2. Corrélation récidive (RECETTE, lecture seule)

Même empreinte texte Pilote (`f62e61cf3b5e2645…`), **deux tours distincts** (nouveaux `turn_command`, messages assistant vides) :

| # | Heure (Paris) | turn_command | Statut tour | Notes `attempts` / `error_category` |
| --- | --- | --- | --- | --- |
| 1 | 06:16:13 | `tcmd_d68d8a32` | UNKNOWN | `structured_non_stream_finalOutput`, `EMPTY_OR_INVALID_OUTPUT` |
| 2 | 06:32:27 | `tcmd_8755ca04` | INTERRUPTED | `PROVIDER_SCHEMA_OR_OUTPUT`, `TECHNICAL_SEGMENT_BOUNDARY` |

Messages : Pilote `msg_74f084e6` / `msg_a7c8b682` ; assistant `msg_4b71f614` / `msg_0398a3ff`. Projet `proj_c1cb3e41-…`, conv `conv_69fe437e-…`, travail `cgw_ed003a43` (OPEN, AWAIT_PILOT).

**Conclusion causale :** incident 1 aligné sur `replyDraft` vide admis puis rejet tardif (`EMPTY_OR_INVALID_OUTPUT` masquant `REPLY_EMPTY`). Incident 2 = frontière schéma / segment technique — **hors mécanisme vide reply** ; ce correctif ne prétend pas le résoudre.

## 3. Mécanisme corrigé

1. **`acceptConversationalOutput`** : après validation Zod / dérivation canonique, rejet explicite `REPLY_EMPTY` et `REPLY_WHITESPACE_ONLY` ; plus de suppression précoce de `visualComposition` (dérivation reply depuis composition visuelle possible).
2. **Pas de `min(1)` global** sur le schéma persistant : restitutions documentaires via `documentProposal.contentMarkdown` préservées (`pilotRestitutionAdmissible`).
3. **`nora-adapter`** : outcome attempt sur `pilotRestitutionAdmissible` ; qualification UNAVAILABLE conserve la raison structurée ; motif `REPLY_EMPTY` au lieu de `EMPTY_OR_INVALID_OUTPUT` générique quand approprié ; `emitObs` `d3.nora.restitution_rejected` (métadonnées bornées, pas de payload brut).
4. **`turn-projection`** : notices Pilote pour `REPLY_EMPTY` / `REPLY_WHITESPACE_ONLY`.
5. **`NoraConversation`** : bannière erreur — message « intention d’effet reste ouverte » **uniquement** si `unresolvedPending`.

Aucune seconde émission fournisseur automatique. Aucune capitalisation inventée sur qualification invalide.

## 4. Blast radius (fichiers modifiés)

- `projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts`
- `projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts`
- `projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts`
- `projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx`
- `projects/sfia-studio-next/web/tests/unit/atlas-007-reply-restitution.test.ts` (nouveau)
- `projects/sfia-studio-next/web/tests/unit/nora-conversational-conduct.test.ts`
- `projects/sfia-studio-next/web/tests/unit/nora-activity-error-banner.test.ts`
- `projects/sfia-studio-next/construction/delivery-history.md`

Hors périmètre respecté : `service.ts`, DB, FinOps sémantique métier, RECETTE runtime.

## 5. Diff code (intégral commit `cb00708f2`)

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index b5c4d0de0..347da59f1 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,11 @@
+## ÉTAT COURANT — 16/12/2026 — finition ATLAS-007 post-revue ChatGPT (DEV candidat)
+
+delivery_id ATLAS-007-FINISH-2026-12-16. Branche `fix/next-cognitive-production-continuity`, base `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4`. Historique : `3ccaeee1b…`, correctif intermédiaire `cb00708f2…`. Finition : gel E05 rétabli (`delete visualComposition` à l’admission) ; `pilotRestitutionAdmissible` = reply pilote uniquement (pas de faux COMPLETE sur `documentProposal`) ; LIVE `replyDraft.min(1)` + soft-troncature `prepareLiveStructuredOutput` ; diagnostics `zod_path` / `validation_hint` / `error_kind` dans `streamingNotes` ; `tool_calls_observed` réel sur `restitution_rejected` ; garde D3 `conversationalRestitutionForEffects` pour capitalisation/D4 ; bannière sans claim « aucune mutation » non prouvé. Incident 2 RECETTE (`tcmd_8755ca04`, ~06:32) : échec post-outils (`PROVIDER_SCHEMA_OR_OUTPUT`, usage `uncertain`, 88k in / ~4,8k out, 3+ lectures D4) — cause racine champ non persistée ; traitement par normalisation reply oversized + traçabilité schéma (re-test requis). Incident 1 : reply vide après succès fournisseur (24k in). PATCH `0.0.0-dev`, NO RELEASE, RECETTE inchangée (`78ab76967…`, BUILD `ShxbfWI1hel12IQm8rJ3U`). ATLAS-007 **OPEN** — retest Morris. READY FOR CHATGPT TECHNICAL REVIEW — NOT MERGED, pas de push projet.
+
+## ÉTAT HISTORIQUE — 16/12/2026 — correctif ATLAS-007 restitution Nora vide (1er candidat)
+
+delivery_id ATLAS-007-CORRECTIVE-2026-12-16 · commit `cb00708f2d949de62e2dc7bfc6993c565bd22810` · handoff `fd1813eef…` · réserves ChatGPT adressées dans la finition ci-dessus.
+
 ## ÉTAT COURANT — 16/12/2026 — correctif continuité cognitive Atlas (3ᵉ finition ciblée)

 delivery_id ATLAS-COGNITIVE-CONTINUITY-FIX-FINISH2-2026-12-16. Branche `fix/next-cognitive-production-continuity`, base `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4`. Écarts résiduels : `hasProjectScopedWork` calculé sur le catalogue complet de préparation (contre-exemple COMPLETE + OPEN orphelin), contrat probe `proposedCognitiveWorkId` pour `MATERIAL_CHANGE`, suppression des fallbacks `provenanceParent ?? proposed`, comptabilisation asTool alignée sur `bindAccountingScope` + `recordSpecialistRunUsage` attendu (comme `launchPreparedSpecialist`). SHA source code `78ab76967c0d4549e08f7fe75f6f50e388ba81ee` ; arbre repo `bd15a230c03f72073f6b9fa0b88ed1bc73c7a0fb` ; arbre web `5f0855f6d6104061b908b724932ad0de36e9fabb` (≠ arbre repo). BUILD qualité `1ZMaGWpCa6piFE0cV_2MS` ; runtime DEV `qualify:start` pid 37849 · `127.0.0.1:3100` · smoke `/login` 200 · `SFIA_SOURCE_SHA=78ab76967…`. Finition précédente doc HEAD `17e72d1e492e4eb9580f9148f466e2bf4118b020`, code `d3e38c87783ab84df76a0a509db44d0b82251d62`. 154 tests ciblés PASS (dont PG attachment 7/7, `STUDIO_DEV_TEST_LOGIN=1`). PATCH `0.0.0-dev`, NO RELEASE, RECETTE non touchée, ATLAS-003 deferred. READY FOR CHATGPT TECHNICAL REVIEW — ATLAS-004 OPEN, N02 BLOCKED.
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
index cc6b16547..3901d61ca 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
@@ -406,7 +406,9 @@ export function NoraConversation(props: {
           ) : null}
           {props.activity === "error" ? (
             <div className="fig-alert" role="alert" data-testid="nora-activity-error">
-              La réponse de Nora a été interrompue. Aucune mutation n&apos;est relancée automatiquement. L&apos;intention d&apos;effet reste ouverte.
+              {props.unresolvedPending
+                ? "La réponse de Nora a été interrompue. Aucune mutation n’est relancée automatiquement. L’intention d’effet reste ouverte."
+                : "La réponse de Nora a été interrompue. Vous pouvez reprendre votre échange."}
             </div>
           ) : null}
         </div>
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index b179bbf28..79a70fdd8 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -58,6 +58,8 @@ import {
   applyDocumentProposalIsolation,
   inspectLiveStructuredOutput,
   acceptConversationalOutput,
+  pilotRestitutionAdmissible,
+  pilotRestitutionText,
   NoraTurnQualificationLiveOutputSchema,
   NoraTurnQualificationSchema,
   prepareLiveStructuredOutput,
@@ -587,6 +589,25 @@ function writeEphemeralNoraDiag(input: {
  * R05 / UAT-03 — bounded extraction of provider/SDK diagnostics for OBS allowlist only.
  * Walks nested `cause` up to depth 4. Survives minified Error.name. Never returns raw bodies.
  */
+export function enrichStreamingNotesWithValidationDiagnostics(
+  base: string,
+  structuredCapture: LiveStructuredOutputCapture | null,
+  diag: ReturnType<typeof extractProviderErrorDiagnostics>,
+): string {
+  const bits = [base];
+  const path = diag.zod_issue_path ?? structuredCapture?.path;
+  const hint =
+    diag.validation_rule_hint ??
+    structuredCapture?.rule ??
+    (structuredCapture?.sdkRedacted ? "sdk_redacted" : null);
+  if (path) bits.push(`zod_path:${path}`);
+  if (hint) bits.push(`validation_hint:${hint}`);
+  if (diag.error_kind && diag.error_kind !== "unclassified") {
+    bits.push(`error_kind:${diag.error_kind}`);
+  }
+  return bits.filter(Boolean).join("|");
+}
+
 export function extractProviderErrorDiagnostics(
   err: unknown,
   opts?: { phase?: string; streamingDelivered?: boolean; toolCallsObserved?: number },
@@ -1699,7 +1720,7 @@ async function runLiveWithToolsInner(
     "",
     "SORTIE : replyDraft est la réponse au Pilote. Une conversation ordinaire n'a pas à remplir le reste.",
     "- Les opérations (intents, documentProposal) ne sont présentes que si un effet est réellement demandé. Un champ omis n'est pas un effet.",
-    "- replyDraft = texte destiné au Pilote (français, Markdown utile). Vise la concision utile (souvent ≤8k) ; plafond technique 20000. GEL E05 (19/11/2026) : n'émets PAS visualComposition — toute la substance dans replyDraft (titres, listes, tableaux Markdown si utiles). Structure textuelle libre et proportionnée à la question — pas un transcript.",
+    "- replyDraft = texte destiné au Pilote (français, Markdown utile). Jamais vide ni uniquement des espaces : la réponse conversationnelle y figure intégralement. Vise la concision utile (souvent ≤8k) ; plafond technique 20000 (au-delà, Studio tronque pour validation). GEL E05 (19/11/2026) : n'émets PAS visualComposition — toute la substance dans replyDraft (titres, listes, tableaux Markdown si utiles). Structure textuelle libre et proportionnée à la question — pas un transcript.",
     "- goal = compréhension du TOUR courant (demande immédiate / reformulation locale), sans invention.",
     "- projectIntention = intention MÉTIER DURABLE du projet. Distincte de goal et de proposedProjectName.",
     "- Demande ordinaire, conseil local, prochaines étapes, renommage ou confirmation ponctuelle : projectIntention = chaîne vide (conserver l'intention antérieure). Ne jamais recopier goal dans projectIntention.",
@@ -2079,7 +2100,7 @@ async function runLiveWithToolsInner(
             },
           });
         }
-        content = qualification.replyDraft.trim();
+        content = pilotRestitutionText(qualification);
         providerContacted = "YES";
       } else {
         // TV-05: no lexical fallback on invalid structured output.
@@ -2089,13 +2110,51 @@ async function runLiveWithToolsInner(
         streamingNotes = `${streamingNotes}|QUALIFICATION_${validated.reason}`;
       }

+      const restitutionAdmissible =
+        validated.ok && pilotRestitutionAdmissible(qualification);
       attempts.push({
         attemptId,
         kind: "non_stream",
-        outcome: validated.ok && content ? "SUCCESS" : "UNKNOWN",
+        outcome: restitutionAdmissible ? "SUCCESS" : "UNKNOWN",
         notes: streamingNotes,
         providerContacted,
       });
+      if (!restitutionAdmissible) {
+        const toolCallsAtRestitution =
+          policy.budgets.maxD4ToolCalls -
+          initialBudget.remainingCalls +
+          sourceJournal.operations.delegation;
+        const qualificationReason =
+          qualification.status === "UNAVAILABLE"
+            ? qualification.clarifications?.[0] ?? null
+            : pilotRestitutionText(qualification).length === 0
+              ? "REPLY_EMPTY"
+              : "EMPTY_OR_INVALID_OUTPUT";
+        if (!validated.ok && "reason" in validated) {
+          streamingNotes = `${streamingNotes}|QUALIFICATION_${validated.reason}`;
+        }
+        try {
+          emitObs({
+            event_name: "d3.nora.restitution_rejected",
+            component: "d3.nora_adapter",
+            operation_id: input.toolScope?.operationId,
+            generation_id: generationId,
+            attempt_id: attemptId,
+            outcome: "UNKNOWN",
+            policy_version: policy.policyVersion,
+            meta: {
+              provider_contacted: providerContacted,
+              qualification_reason:
+                qualificationReason ??
+                (!validated.ok && "reason" in validated ? validated.reason : "REPLY_EMPTY"),
+              has_structured_final_output: maybeResult.finalOutput != null,
+              tool_calls_observed: toolCallsAtRestitution,
+            },
+          });
+        } catch {
+          /* diagnostic only */
+        }
+      }
     } catch (streamErr) {
       const cat = categorizeProviderError(streamErr);
       streamingNotes = cat.category;
@@ -2118,14 +2177,6 @@ async function runLiveWithToolsInner(
           ? "YES"
           : "UNCERTAIN";
       providerContacted = contact;
-      attempts.push({
-        attemptId,
-        kind: "non_stream",
-        outcome: cat.interrupted ? "INTERRUPTED" : "UNKNOWN",
-        notes: cat.category,
-        providerContacted: contact,
-      });
-
       const toolsUsedOnError =
         policy.budgets.maxD4ToolCalls -
         initialBudget.remainingCalls +
@@ -2135,6 +2186,18 @@ async function runLiveWithToolsInner(
         streamingDelivered,
         toolCallsObserved: toolsUsedOnError,
       });
+      streamingNotes = enrichStreamingNotesWithValidationDiagnostics(
+        cat.category,
+        structuredCapture,
+        diag,
+      );
+      attempts.push({
+        attemptId,
+        kind: "non_stream",
+        outcome: cat.interrupted ? "INTERRUPTED" : "UNKNOWN",
+        notes: streamingNotes,
+        providerContacted: contact,
+      });
       // DEV-only ephemeral forensic dump — never OBS / never RECETTE / never handoff.
       writeEphemeralNoraDiag({
         generationId,
@@ -2382,7 +2445,7 @@ async function runLiveWithToolsInner(
     sourceJournal.operations.delegation;
   const d4CharsReturned = consultationCharsConsumed(initialBudget, policy.budgets.maxD4CharsReturned);

-  if (!content || qualification.status === "UNAVAILABLE") {
+  if (qualification.status === "UNAVAILABLE" || !pilotRestitutionAdmissible(qualification)) {
     return {
       generationId,
       mode: "openai-agents-sdk-live",
@@ -2405,7 +2468,9 @@ async function runLiveWithToolsInner(
       qualification:
         qualification.status === "UNAVAILABLE"
           ? qualification
-          : unavailableQualification("EMPTY_OR_INVALID_OUTPUT"),
+          : unavailableQualification(
+              pilotRestitutionText(qualification).length === 0 ? "REPLY_EMPTY" : "EMPTY_OR_INVALID_OUTPUT",
+            ),
     };
   }

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index 6d7aafb50..987e72a43 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -619,6 +619,8 @@ export const NoraTurnQualificationLiveOutputSchema =
   }).extend({
     schemaVersion: z.literal(SEMANTIC_QUALIFICATION_SCHEMA_VERSION).optional(),
     status: QualificationStatusSchema.optional(),
+    /** LIVE contract: conversational tours must carry pilot-visible substance (soft-trimmed in prepare). */
+    replyDraft: z.string().min(1).max(REPLY_DRAFT_MAX_CHARS),
   });

 /**
@@ -693,6 +695,35 @@ function peelBrokenDependencies(
   return kept;
 }

+/** Pilot-visible restitution after validation / canonical section derive. */
+export function pilotRestitutionText(q: NoraTurnQualification): string {
+  return (q.replyDraft ?? "").trim();
+}
+
+/** documentProposal alone is not pilot restitution — D4 admission is separate from conversational COMPLETE. */
+export function hasTypedDocumentProposalBody(q: NoraTurnQualification): boolean {
+  const proposal = q.documentProposal;
+  if (!proposal || typeof proposal !== "object") return false;
+  const text = (proposal as { contentMarkdown?: string }).contentMarkdown?.trim() ?? "";
+  return text.length > 0;
+}
+
+export function pilotRestitutionAdmissible(q: NoraTurnQualification): boolean {
+  if (q.status === "UNAVAILABLE") return false;
+  return pilotRestitutionText(q).length > 0;
+}
+
+function rejectMissingPilotRestitution(
+  q: NoraTurnQualification,
+): { ok: true } | { ok: false; reason: string } {
+  if (pilotRestitutionText(q).length > 0) return { ok: true };
+  const raw = q.replyDraft ?? "";
+  if (typeof raw === "string" && raw.length > 0 && raw.trim().length === 0) {
+    return { ok: false, reason: "REPLY_WHITESPACE_ONLY" };
+  }
+  return { ok: false, reason: "REPLY_EMPTY" };
+}
+
 export function acceptConversationalOutput(raw: unknown):
   | { ok: true; value: NoraTurnQualification; droppedEffects: boolean }
   | { ok: false; reason: string } {
@@ -747,6 +778,8 @@ export function acceptConversationalOutput(raw: unknown):
   }
   if (validated.ok) {
     dropUndiagnosedRefusals(validated.value, refused.keys());
+    const restitution = rejectMissingPilotRestitution(validated.value);
+    if (!restitution.ok) return { ok: false, reason: restitution.reason };
     return {
       ok: true,
       value: validated.value,
@@ -762,6 +795,8 @@ export function acceptConversationalOutput(raw: unknown):
   const blocked = NoraTurnQualificationSchema.safeParse(record);
   if (blocked.success) {
     dropUndiagnosedRefusals(blocked.data, refused.keys());
+    const restitution = rejectMissingPilotRestitution(blocked.data);
+    if (!restitution.ok) return { ok: false, reason: restitution.reason };
     return { ok: true, value: blocked.data, droppedEffects: true };
   }
   const replyOnly = validateNoraTurnQualification({
@@ -772,6 +807,8 @@ export function acceptConversationalOutput(raw: unknown):
     intentAdmissionRefusals: refusalRows(refused),
   });
   if (!replyOnly.ok) return { ok: false, reason: "REPLY_UNUSABLE" };
+  const restitution = rejectMissingPilotRestitution(replyOnly.value);
+  if (!restitution.ok) return { ok: false, reason: restitution.reason };
   return { ok: true, value: replyOnly.value, droppedEffects: refused.size > 0 };
 }

@@ -983,6 +1020,10 @@ export function prepareLiveStructuredOutput(raw: unknown): {
       detachedCollections = true;
     }
   }
+  if (typeof record.replyDraft === "string" && record.replyDraft.length > REPLY_DRAFT_MAX_CHARS) {
+    record.replyDraft = record.replyDraft.slice(0, REPLY_DRAFT_MAX_CHARS);
+    trimmedProse.push("replyDraft");
+  }
   const beforeProposal = record.documentProposal;
   const isolated = isolateInvalidDocumentProposal(record);
   const proposalChanged = record.documentProposal !== beforeProposal;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 29ec48e23..050763c4b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -3044,8 +3044,13 @@ export async function postUserMessageAndNora(
     reply.status === "INTERRUPTED" &&
     Boolean(cognitiveWorkMeta?.suspended) &&
     extractContractualDocumentProposal(reply.content).ok;
+  const conversationalRestitutionForEffects =
+    Boolean(qualification.replyDraft?.trim()) ||
+    extractContractualDocumentProposal(reply.content).ok ||
+    interruptedWithDocumentEarly;
   const replyAllowsKnowledgeEffects =
-    reply.status === "COMPLETE" || interruptedWithDocumentEarly;
+    (reply.status === "COMPLETE" && conversationalRestitutionForEffects) ||
+    interruptedWithDocumentEarly;

   if (
     allowOwnerEffects &&
@@ -4035,7 +4040,7 @@ export async function postUserMessageAndNora(
   const interruptedWithDocument = interruptedWithDocumentEarly;
   const replyAllowsOwnerEffects =
     allowOwnerEffects &&
-    (reply.status === "COMPLETE" || interruptedWithDocument);
+    ((reply.status === "COMPLETE" && conversationalRestitutionForEffects) || interruptedWithDocument);

   if (replyAllowsOwnerEffects) {
     if (turnRaceHooks.beforeD4Effect) {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts b/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
index 91e34dadb..473bffb7b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
@@ -28,7 +28,16 @@ export function interruptionActivityNotice(
   if (/TECHNICAL_SEGMENT_BOUNDARY/.test(n)) {
     return "La qualification structurée n'a pas pu être achevée pour ce segment. La suite de la conduite s'est interrompue côté Studio ; reprenez ou choisissez une autre poursuite si proposée.";
   }
-  if (/PROVIDER_SCHEMA_OR_OUTPUT|QUALIFICATION_/.test(n)) {
+  if (/QUALIFICATION_REPLY_EMPTY|REPLY_EMPTY/.test(n)) {
+    return "Nora n'a produit aucune restitution exploitable pour ce tour. Aucune réponse n'a été écrite à sa place.";
+  }
+  if (/QUALIFICATION_REPLY_WHITESPACE_ONLY|REPLY_WHITESPACE_ONLY/.test(n)) {
+    return "La restitution structurée était vide. Aucune réponse n'a été écrite à la place de Nora.";
+  }
+  if (/zod_path:|validation_hint:/.test(n) || /PROVIDER_SCHEMA_OR_OUTPUT/.test(n)) {
+    return "La sortie structurée n'a pas pu être validée pour ce tour. Aucune réponse n'a été écrite à la place de Nora.";
+  }
+  if (/QUALIFICATION_/.test(n)) {
     return "La sortie structurée n'a pas pu être utilisée. Aucune réponse n'a été écrite à la place de Nora.";
   }
   if (/restitution_reserve|ProviderEmissionRefused|RESTITUTION_RESERVE/.test(n)) {
diff --git a/projects/sfia-studio-next/web/tests/unit/atlas-007-reply-restitution.test.ts b/projects/sfia-studio-next/web/tests/unit/atlas-007-reply-restitution.test.ts
new file mode 100644
index 000000000..10e51f404
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/atlas-007-reply-restitution.test.ts
@@ -0,0 +1,135 @@
+import { describe, expect, it } from "vitest";
+import {
+  acceptConversationalOutput,
+  hasTypedDocumentProposalBody,
+  NoraTurnQualificationLiveOutputSchema,
+  pilotRestitutionAdmissible,
+  pilotRestitutionText,
+  prepareLiveStructuredOutput,
+  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
+} from "@/domains/conversation/semantic-qualification";
+import { REPLY_DRAFT_MAX_CHARS } from "@/domains/conversation/conversational-composition/derive-text";
+import { enrichStreamingNotesWithValidationDiagnostics } from "@/domains/conversation/nora-adapter";
+import { interruptionActivityNotice } from "@/domains/conversation/turn-projection";
+import { readFileSync } from "node:fs";
+import { join } from "node:path";
+
+describe("ATLAS-007 pilot restitution admission", () => {
+  it("rejects an empty replyDraft after provider-shaped output", () => {
+    const accepted = acceptConversationalOutput({
+      replyDraft: "",
+      intents: [],
+    });
+    expect(accepted.ok).toBe(false);
+    if (accepted.ok) return;
+    expect(accepted.reason).toBe("REPLY_EMPTY");
+  });
+
+  it("rejects whitespace-only replyDraft", () => {
+    const accepted = acceptConversationalOutput({
+      replyDraft: "   \n\t  ",
+      intents: [],
+    });
+    expect(accepted.ok).toBe(false);
+    if (accepted.ok) return;
+    expect(accepted.reason).toBe("REPLY_WHITESPACE_ONLY");
+  });
+
+  it("does not treat documentProposal alone as conversational restitution", () => {
+    const q = {
+      schemaVersion: "ml4c-sem-qual-v1" as const,
+      status: "QUALIFIED" as const,
+      replyDraft: "",
+      intents: [],
+      documentProposal: {
+        title: "Brief",
+        contentMarkdown: "# Section\nCorps documentaire.",
+      },
+    };
+    expect(hasTypedDocumentProposalBody(q)).toBe(true);
+    expect(pilotRestitutionAdmissible(q)).toBe(false);
+    const accepted = acceptConversationalOutput({
+      replyDraft: "",
+      documentProposal: q.documentProposal,
+      intents: [],
+    });
+    expect(accepted.ok).toBe(false);
+  });
+
+  it("accepts a valid reply with a receivable knowledge intent", () => {
+    const accepted = acceptConversationalOutput({
+      replyDraft: "Voici l'analyse demandée.",
+      intents: [
+        {
+          id: "cap-1",
+          capabilityId: "d4.create_knowledge_item",
+          mode: "REQUEST_EFFECT",
+          parameters: { title: "Note", bodyMarkdown: "Contenu" },
+          dependsOn: [],
+        },
+      ],
+    });
+    expect(accepted.ok).toBe(true);
+    if (!accepted.ok) return;
+    expect(pilotRestitutionAdmissible(accepted.value)).toBe(true);
+    expect(pilotRestitutionText(accepted.value)).toContain("analyse");
+  });
+
+  it("maps REPLY_EMPTY to a pilot-facing interruption notice", () => {
+    const notice = interruptionActivityNotice("QUALIFICATION_REPLY_EMPTY", false);
+    expect(notice).toMatch(/aucune restitution/i);
+    expect(notice).not.toMatch(/intention d'effet/i);
+  });
+
+  it("LIVE output schema requires non-empty replyDraft", () => {
+    const parsed = NoraTurnQualificationLiveOutputSchema.safeParse({
+      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
+      status: "QUALIFIED",
+      replyDraft: "",
+    });
+    expect(parsed.success).toBe(false);
+  });
+
+  it("prepareLiveStructuredOutput soft-truncates oversized replyDraft", () => {
+    const huge = "x".repeat(REPLY_DRAFT_MAX_CHARS + 500);
+    const prepared = prepareLiveStructuredOutput({
+      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
+      status: "QUALIFIED",
+      replyDraft: huge,
+    });
+    const text = (prepared.value as { replyDraft?: string }).replyDraft ?? "";
+    expect(text.length).toBe(REPLY_DRAFT_MAX_CHARS);
+    const live = NoraTurnQualificationLiveOutputSchema.safeParse(prepared.value);
+    expect(live.success).toBe(true);
+  });
+
+  it("propagates schema diagnostics into streaming notes", () => {
+    const notes = enrichStreamingNotesWithValidationDiagnostics(
+      "PROVIDER_SCHEMA_OR_OUTPUT",
+      { path: "replyDraft", rule: "too_big", sdkRedacted: false } as never,
+      {
+        zod_issue_path: "replyDraft",
+        validation_rule_hint: "max_length",
+        error_kind: "structured_output_schema_validation",
+      } as never,
+    );
+    expect(notes).toContain("zod_path:replyDraft");
+    expect(notes).toContain("validation_hint:max_length");
+    expect(
+      interruptionActivityNotice(notes, false),
+    ).toMatch(/validée pour ce tour/i);
+  });
+});
+
+describe("Nora activity error banner — pending effect copy", () => {
+  it("branches copy on unresolvedPending without unproven mutation claims", () => {
+    const src = readFileSync(
+      join(process.cwd(), "src/components/figma/NoraConversation.tsx"),
+      "utf8",
+    );
+    expect(src).toMatch(/unresolvedPending/);
+    expect(src).toMatch(/intention d’effet reste ouverte/);
+    expect(src).not.toMatch(/mutation n.&apos;a été enregistrée/);
+    expect(src).not.toMatch(/Aucune mutation n&apos;a été enregistrée/);
+  });
+});
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/tests/unit/nora-activity-error-banner.test.ts b/projects/sfia-studio-next/web/tests/unit/nora-activity-error-banner.test.ts
index 7188c4a63..6804898d9 100644
--- a/projects/sfia-studio-next/web/tests/unit/nora-activity-error-banner.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/nora-activity-error-banner.test.ts
@@ -9,8 +9,11 @@ describe("Nora activity error banner copy", () => {
       "utf8",
     );
     expect(src).toMatch(/nora-activity-error/);
-    expect(src).toMatch(/Aucune mutation n&apos;est relancée automatiquement/);
-    expect(src).toMatch(/intention d&apos;effet reste ouverte/);
+    expect(src).toMatch(/unresolvedPending/);
+    expect(src).toMatch(/Aucune mutation n’est relancée automatiquement/);
+    expect(src).toMatch(/intention d’effet reste ouverte/);
+    expect(src).toMatch(/Vous pouvez reprendre votre échange/);
+    expect(src).not.toMatch(/mutation n.&apos;a été enregistrée/);
     // Old mutation-centric wording must not remain as the sole message.
     expect(src).not.toMatch(
       /La dernière tentative n&apos;a pas abouti clairement\. Le texte saisi est conservé ;\s*réessayez ou réconciliez si une intention reste ouverte\./,
diff --git a/projects/sfia-studio-next/web/tests/unit/nora-conversational-conduct.test.ts b/projects/sfia-studio-next/web/tests/unit/nora-conversational-conduct.test.ts
index 56ff838c9..1b0895d8a 100644
--- a/projects/sfia-studio-next/web/tests/unit/nora-conversational-conduct.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/nora-conversational-conduct.test.ts
@@ -108,6 +108,13 @@ describe("proportionate conversational output", () => {
   it("does not invent a reply", () => {
     expect(acceptConversationalOutput({ intents: [] }).ok).toBe(false);
   });
+
+  it("does not qualify an explicit empty string as conversational output", () => {
+    const empty = acceptConversationalOutput({ replyDraft: "", intents: [] });
+    expect(empty.ok).toBe(false);
+    if (empty.ok) return;
+    expect(empty.reason).toBe("REPLY_EMPTY");
+  });
 });

 function intent(id: string, dependsOn: string[] = []) {
```
