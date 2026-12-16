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
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
index cc6b16547..32f47750e 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
@@ -406,7 +406,9 @@ export function NoraConversation(props: {
           ) : null}
           {props.activity === "error" ? (
             <div className="fig-alert" role="alert" data-testid="nora-activity-error">
-              La réponse de Nora a été interrompue. Aucune mutation n&apos;est relancée automatiquement. L&apos;intention d&apos;effet reste ouverte.
+              {props.unresolvedPending
+                ? "La réponse de Nora a été interrompue. Aucune mutation n&apos;est relancée automatiquement. L&apos;intention d&apos;effet reste ouverte."
+                : "La réponse de Nora a été interrompue. Aucune mutation n&apos;a été enregistrée. Vous pouvez reprendre votre échange."}
             </div>
           ) : null}
         </div>
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index b179bbf28..00fba42ea 100644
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
@@ -2079,7 +2081,7 @@ async function runLiveWithToolsInner(
             },
           });
         }
-        content = qualification.replyDraft.trim();
+        content = pilotRestitutionText(qualification);
         providerContacted = "YES";
       } else {
         // TV-05: no lexical fallback on invalid structured output.
@@ -2089,13 +2091,44 @@ async function runLiveWithToolsInner(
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
+        const qualificationReason =
+          qualification.status === "UNAVAILABLE"
+            ? qualification.clarifications?.[0] ?? null
+            : pilotRestitutionText(qualification).length === 0
+              ? "REPLY_EMPTY"
+              : "EMPTY_OR_INVALID_OUTPUT";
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
+              tool_calls_observed: 0,
+            },
+          });
+        } catch {
+          /* diagnostic only */
+        }
+      }
     } catch (streamErr) {
       const cat = categorizeProviderError(streamErr);
       streamingNotes = cat.category;
@@ -2382,7 +2415,7 @@ async function runLiveWithToolsInner(
     sourceJournal.operations.delegation;
   const d4CharsReturned = consultationCharsConsumed(initialBudget, policy.budgets.maxD4CharsReturned);

-  if (!content || qualification.status === "UNAVAILABLE") {
+  if (qualification.status === "UNAVAILABLE" || !pilotRestitutionAdmissible(qualification)) {
     return {
       generationId,
       mode: "openai-agents-sdk-live",
@@ -2405,7 +2438,12 @@ async function runLiveWithToolsInner(
       qualification:
         qualification.status === "UNAVAILABLE"
           ? qualification
-          : unavailableQualification("EMPTY_OR_INVALID_OUTPUT"),
+          : unavailableQualification(
+              pilotRestitutionText(qualification).length === 0 &&
+                !qualification.documentProposal?.contentMarkdown?.trim()
+                ? "REPLY_EMPTY"
+                : "EMPTY_OR_INVALID_OUTPUT",
+            ),
     };
   }

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index 6d7aafb50..9ba485b6d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -693,6 +693,36 @@ function peelBrokenDependencies(
   return kept;
 }

+/** Pilot-visible restitution after validation / canonical section derive. */
+export function pilotRestitutionText(q: NoraTurnQualification): string {
+  return (q.replyDraft ?? "").trim();
+}
+
+/** Typed document body may carry the restitution when Studio materializes D4 separately. */
+export function hasMaterializedDocumentRestitution(q: NoraTurnQualification): boolean {
+  const proposal = q.documentProposal;
+  if (!proposal || typeof proposal !== "object") return false;
+  const text = (proposal as { contentMarkdown?: string }).contentMarkdown?.trim() ?? "";
+  return text.length > 0;
+}
+
+export function pilotRestitutionAdmissible(q: NoraTurnQualification): boolean {
+  if (q.status === "UNAVAILABLE") return false;
+  return pilotRestitutionText(q).length > 0 || hasMaterializedDocumentRestitution(q);
+}
+
+function rejectMissingPilotRestitution(
+  q: NoraTurnQualification,
+): { ok: true } | { ok: false; reason: string } {
+  if (pilotRestitutionText(q).length > 0) return { ok: true };
+  if (hasMaterializedDocumentRestitution(q)) return { ok: true };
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
@@ -700,7 +730,6 @@ export function acceptConversationalOutput(raw: unknown):
     return { ok: false, reason: "NOT_OBJECT" };
   }
   const record = { ...(raw as Record<string, unknown>) };
-  delete record.visualComposition;
   delete record.editorialProduction;
   delete record.intentAdmissionRefusals;
   delete record.documentProposalIsolation;
@@ -747,6 +776,8 @@ export function acceptConversationalOutput(raw: unknown):
   }
   if (validated.ok) {
     dropUndiagnosedRefusals(validated.value, refused.keys());
+    const restitution = rejectMissingPilotRestitution(validated.value);
+    if (!restitution.ok) return { ok: false, reason: restitution.reason };
     return {
       ok: true,
       value: validated.value,
@@ -762,6 +793,8 @@ export function acceptConversationalOutput(raw: unknown):
   const blocked = NoraTurnQualificationSchema.safeParse(record);
   if (blocked.success) {
     dropUndiagnosedRefusals(blocked.data, refused.keys());
+    const restitution = rejectMissingPilotRestitution(blocked.data);
+    if (!restitution.ok) return { ok: false, reason: restitution.reason };
     return { ok: true, value: blocked.data, droppedEffects: true };
   }
   const replyOnly = validateNoraTurnQualification({
@@ -772,6 +805,8 @@ export function acceptConversationalOutput(raw: unknown):
     intentAdmissionRefusals: refusalRows(refused),
   });
   if (!replyOnly.ok) return { ok: false, reason: "REPLY_UNUSABLE" };
+  const restitution = rejectMissingPilotRestitution(replyOnly.value);
+  if (!restitution.ok) return { ok: false, reason: restitution.reason };
   return { ok: true, value: replyOnly.value, droppedEffects: refused.size > 0 };
 }

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts b/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
index 91e34dadb..1aef3db08 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
@@ -28,6 +28,12 @@ export function interruptionActivityNotice(
   if (/TECHNICAL_SEGMENT_BOUNDARY/.test(n)) {
     return "La qualification structurée n'a pas pu être achevée pour ce segment. La suite de la conduite s'est interrompue côté Studio ; reprenez ou choisissez une autre poursuite si proposée.";
   }
+  if (/QUALIFICATION_REPLY_EMPTY|REPLY_EMPTY/.test(n)) {
+    return "Nora n'a produit aucune restitution exploitable pour ce tour. Aucune réponse n'a été écrite à sa place.";
+  }
+  if (/QUALIFICATION_REPLY_WHITESPACE_ONLY|REPLY_WHITESPACE_ONLY/.test(n)) {
+    return "La restitution structurée était vide. Aucune réponse n'a été écrite à la place de Nora.";
+  }
   if (/PROVIDER_SCHEMA_OR_OUTPUT|QUALIFICATION_/.test(n)) {
     return "La sortie structurée n'a pas pu être utilisée. Aucune réponse n'a été écrite à la place de Nora.";
   }
```

## 6. Validations exécutées (DEV / test isolés)

```text
vitest: atlas-007-reply-restitution.test.ts (6)
vitest: nora-conversational-conduct.test.ts (15)
vitest: nora-activity-error-banner.test.ts (1)
vitest: ml5-structured-output-failure.test.ts (17)
vitest: cognitive-work-attachment-eligibility (7)
vitest: cognitive-saturated-attachment (2)
vitest: ml5-c24-dossier-attachment-continuity (7)
npm run build → OK (BUILD_ID Vg2w3rm4ijwc6Votg3bHF)
```

**Fake / Real Qualification :** frontière fournisseur + admission structurée couverte par fixtures unitaires ; **DETERMINISTIC PROVEN**, pas BEHAVIOR PROVEN en RECETTE.

## 7. Retour arrière

Rebuild DEV depuis `3ccaeee1b…` ou reset branche locale ; RECETTE candidat `78ab76967` / BUILD `ShxbfWI1hel12IQm8rJ3U` et dump `recette-pre-atlas-continuity-20261216T015753Z` inchangés.

## 8. Prochaine décision Morris

1. Revue ChatGPT sur ce handoff.
2. GO distinct : push branche projet, PR, merge, promotion RECETTE sur nouveau SHA/BUILD.
3. Retest naturel N04 Atlas sur RECETTE (même sollicitation métier) pour fermer ATLAS-007.

## 9. Publication handoff

Commit message attendu : `docs(review-handoff): publish Atlas-007 corrective delivery`

Verdict publication : *(complété après push — voir sortie script)*
