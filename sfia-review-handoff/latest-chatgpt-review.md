Revue ChatGPT — exclusivité conversationnelle de Nora

Date : 07/12/2026 18:12 CET.
Mandat Morris : Nora est la seule voix de la conversation. Studio exécute et rend les résultats. Studio n'écrit pas à la place de Nora.

Git Truth
Branche fix/next-contract-reliability-experience.
Base db69c4e39a87b8b9f06b7c99bb48d4e849fcb5a6.
Candidat 085283aa65fc13ae2d8bc2c76ac4ccc3d5a4760c. Parent db69c4e3.
Poussée fast-forward vérifiée.
Arbre b9f044bf39da4db1b534d6eac145e9caec60e777.
Arbre web 787bf25fd4f421f126ef24b29e5f625f45f1b60b.
Arbre web/src 5efcd5ad4f7b35cfdbfae6c18e170e997b0fa7f9.
origin/main 48314eb3f66ce4df7d1b7736196da12d78991cce.
RECETTE d73083369d622f2b01e1cd879d8fe8a784e7c33f.
Handoff précédent b4583ecb1460fb2373f6ebad543c22def9f47d13, blob f396f0f4a5fe292c808a46d67fab07899b7f1967.

Parcours
Avant : si la sortie structurée échouait ou si le tour était interrompu, Studio rédigeait une bulle à la première personne (« J'ai avancé », « Je n'ai pas pu terminer », « Réponse structurée indisponible », « Je ne peux pas qualifier »).
Après : ces textes ne sont plus le contenu de Nora. Le contenu conversationnel de ces issues est vide. Les lectures restent dans le journal d'outils. Le bandeau système dit : « La réponse de Nora a été interrompue. Vous pouvez reprendre votre échange. »
La mention « Contrat enregistré, version N » est sortie de la bulle. Elle reste une information factuelle à côté.
Quand un document est bien enregistré, cognitiveContinueFromFacts existe toujours : Nora reçoit les faits et peut écrire elle-même. Si cette poursuite n'aboutit pas, Studio ne la remplace plus par une restitution rédigée. Le texte précédent de Nora est conservé.
Les annexes documentaires et de publication déjà composées dans le message ne sont pas toutes retirées dans ce cycle. Elles ne parlent pas à la première personne. Réserve explicite.

Runtime DEV
http://127.0.0.1:3100
SHA 085283aa65fc13ae2d8bc2c76ac4ccc3d5a4760c
BUILD_ID XixpfpCg7rGJNXl7WwGH8
PID 19449
cwd /Users/morris/Projects/sfia-wt-next-dev-085283aa/projects/sfia-studio-next/web
Modes cursor=LIVE github=REAL lane=DEV
Sessions de test 0/0. Login 200. Portefeuille 401.
RECETTE PID 49313, build 9wEaE4oJwCrvn1ofMhYSS.
Rollback : arrêter 19449 et servir /Users/morris/Projects/sfia-wt-next-dev-db69c4e3, SHA db69c4e3, build KyN8QyAYsWktvmSL5TWaO.

Preuves
DETERMINISTIC : 92 tests unitaires sur les frontières de qualification. Le contenu de frontière technique est vide. La qualification reste UNAVAILABLE.
BROWSER isolé :3101, session de test, tour substitué au statut UNKNOWN. Le message du Pilote reste. Aucune bulle « J'ai avancé » ou « Je n'ai pas pu terminer ». Le bandeau d'interruption est visible.
Aucun essai Nora LIVE lancé par l'intégrateur. La qualité de la formulation LIVE reste le retest de Morris.
Les conversations historiques ne sont pas réécrites.

Réserves
Les annexes « Résultat applicatif » et de publication peuvent encore suivre le texte de Nora dans le même message. Ce n'est pas une voix à la première personne. Les décisions du 04/12 et du 05/12 ne sont pas modifiées. N06 non autorisé. Axe E et D06 différés. NO RELEASE.

Retest Morris
Quelques échanges naturels sur http://127.0.0.1:3100. Une lecture Git doit être expliquée par Nora. Une interruption doit apparaître dans le bandeau, pas dans une bulle qui dit « je ».

Diff db69c4e3..085283aa
diff --git a/projects/sfia-studio-next/construction/as-built/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/as-built/ml5-as-built-cursor-realization.md
index b894b233..960d83a6 100644
--- a/projects/sfia-studio-next/construction/as-built/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/as-built/ml5-as-built-cursor-realization.md
@@ -10,6 +10,8 @@ La dernière revue confirme retrait du gate C5 et armement SDK, pas de nouveau m



+> **As-built — 07/12/2026, voix Nora.** Les replis « J'ai avancé », « Je n'ai pas pu terminer » et « Réponse structurée indisponible » ne sont plus des bulles Nora. Le contenu conversationnel vide n'affiche pas de bulle. Le bandeau dit que la réponse a été interrompue. `cognitiveContinueFromFacts` reste le retour des faits confirmés vers Nora. Les décisions normatives du 04/12 et du 05/12 ne sont pas réécrites.
+
 > **As-built — 07/12/2026, confirmation.** Un échec de préparation n'est plus silencieux : la phrase est affichée à côté d'Exécuter, dans la conversation et dans Exécution. L'absence du répertoire configuré `SFIA_CURSOR_WORKSPACE_ROOT` empêche la confirmation et n'est pas un refus de périmètre. Le contrat historique n'est pas réécrit.

 > **As-built — 07/12/2026.** Arbitrage Morris : le contrat inspecté est la référence unique de la réalisation déléguée. Studio ne requalifie plus son périmètre Git ou local, n'exige plus une application GitHub ni un rattachement pour Cursor, et n'ajoute plus d'opérations de publication. La décision humaine, l'empreinte, le STOP et l'envoi exact restent. Les lectures Git natives restent sous l'autorité D9. Les lignes historiques ci-dessous qui décrivent un préflight ou un mandat Git de Cursor sont datées.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/suivi-remediation-disponibilite-autorite-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/suivi-remediation-disponibilite-autorite-realisation.md
index a6769bbb..b5352e17 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/suivi-remediation-disponibilite-autorite-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/suivi-remediation-disponibilite-autorite-realisation.md
@@ -2,6 +2,10 @@

 Date : 07/12/2026. Version 0.3. Document opérationnel, non normatif.

+## Voix de Nora — 07/12/2026
+
+Les replis à la première personne ne sont plus le texte de la bulle. Une interruption affiche « La réponse de Nora a été interrompue. Vous pouvez reprendre votre échange. » hors de la bulle. Les lectures observées restent dans le journal d'outils. Après un document enregistré, Nora peut encore recevoir les faits par la poursuite existante. Si cette poursuite n'aboutit pas, Studio ne la remplace plus par une restitution rédigée.
+
 ## Confirmation Exécuter — 07/12/2026

 Le bouton Exécuter du contrat V1 `tctr_9781d6d5-bcb4-4432-8adb-2c2c44955c71` ne montrait pas Oui/Non. Le contrat reste en `DRAFT`, empreinte inchangée, sans tentative Cursor, et ses obligations ne bloquent pas. La préparation échoue parce que `SFIA_CURSOR_WORKSPACE_ROOT` (`/tmp/sfia-c12-cursor-live-ws`) est absent. Dans la conversation, le message était écrit dans un état jamais affiché. Il est maintenant montré à côté du bouton. Le répertoire configuré est rétabli au moment de la livraison DEV. Aucun refus n'a été enregistré sur ce contrat.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 2320cebd..540ece0e 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,10 @@
-## ÉTAT COURANT — 07/12/2026 — confirmation Exécuter
+## ÉTAT COURANT — 07/12/2026 — voix conversationnelle de Nora
+
+Base immédiate `db69c4e39a87b8b9f06b7c99bb48d4e849fcb5a6`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE.
+
+Studio n'écrit plus de réponse à la première personne à la place de Nora. Une interruption s'affiche dans un bandeau système. Les faits d'outils restent dans le journal. La poursuite après un effet documentaire confirmé reste un appel de Nora, pas une phrase Studio. RECETTE n'est pas modifiée.
+
+## Checkpoint — 07/12/2026 — confirmation Exécuter

 Base immédiate `aa67009e62a2d73f75d04a8fa2ad089617597da5`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE.

diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 483acf19..8af5cabb 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -2107,7 +2107,7 @@ export default function ProjectPage() {
     // Cognitive terminal without D7 — exit loop; never claim success; keep draft.
     if (status === "UNKNOWN" || status === "INTERRUPTED" || status === "FAILED") {
       setStatus(
-        "Réponse Nora non aboutie — historique conservé. Vous pouvez formuler une nouvelle demande. Aucune relance automatique.",
+        "La réponse de Nora a été interrompue. Vous pouvez reprendre votre échange.",
       );
       setNoraActivity("error");
       setChoiceFrozen(false);
@@ -3657,7 +3657,7 @@ export default function ProjectPage() {
           setNoraActivity("error");
           if (shouldClearDraft) {
             setStatus(
-              "Réponse Nora non aboutie — historique conservé. Vous pouvez formuler une nouvelle demande. Aucune relance automatique.",
+              "La réponse de Nora a été interrompue. Vous pouvez reprendre votre échange.",
             );
           }
         }
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
index fdd21550..645f084c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
@@ -1,6 +1,6 @@
 "use client";

-import { useEffect, useLayoutEffect, useRef, useState } from "react";
+import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
 import { SafeMarkdown } from "@/components/SafeMarkdown";
 import { NoraComposition } from "@/components/figma/NoraComposition";
 import { useNoraThreadScroll } from "@/hooks/useNoraThreadScroll";
@@ -191,9 +191,10 @@ export function NoraConversation(props: {
           {props.messages.map((m) => {
             const isNora = m.role === "assistant";
             const proj = isNora ? projectionByMessage.get(m.id) : undefined;
+            if (isNora && !m.content.trim() && !proj?.contractPreparation) return null;
             return (
+              <Fragment key={m.id}>
               <article
-                key={m.id}
                 className={`fig-msg ${isNora ? "fig-msg-nora" : "fig-msg-pilot"}`}
                 data-message-id={m.id}
                 data-testid={isNora ? "nora-msg-assistant" : "nora-msg-pilot"}
@@ -255,13 +256,6 @@ export function NoraConversation(props: {
                 ) : (
                   <div className="fig-msg-body whitespace-pre-wrap">{m.content}</div>
                 )}
-                {proj?.contractPreparation ? (
-                  <p className="fig-msg-meta" data-testid="contract-preparation-result">
-                    {proj.contractPreparation.recorded
-                      ? `Contrat enregistré, version ${proj.contractPreparation.version ?? "?"}.`
-                      : `Contrat non enregistré. ${proj.contractPreparation.reason ?? "La préparation n'a pas abouti."}`}
-                  </p>
-                ) : null}
                 {proj?.turnCommandId && props.activityHistoryBase ? (
                   <NoraTurnActivityHistory
                     href={`${props.activityHistoryBase}/${encodeURIComponent(proj.turnCommandId)}/activity`}
@@ -328,6 +322,14 @@ export function NoraConversation(props: {
                   </ul>
                 ) : null}
               </article>
+              {proj?.contractPreparation ? (
+                <p className="fig-msg-meta" data-testid="contract-preparation-result">
+                  {proj.contractPreparation.recorded
+                    ? `Contrat enregistré, version ${proj.contractPreparation.version ?? "?"}.`
+                    : `Contrat non enregistré. ${proj.contractPreparation.reason ?? "La préparation n'a pas abouti."}`}
+                </p>
+              ) : null}
+              </Fragment>
             );
           })}
           {props.qualificationBanner ? (
@@ -382,9 +384,7 @@ export function NoraConversation(props: {
           ) : null}
           {props.activity === "error" ? (
             <div className="fig-alert" role="alert" data-testid="nora-activity-error">
-              La dernière réponse n&apos;a pas pu être consolidée entièrement. Le texte saisi est
-              conservé. Aucune mutation n&apos;est relancée automatiquement — reformulez, ou
-              réconciliez seulement si une intention d&apos;effet reste ouverte.
+              La réponse de Nora a été interrompue. Vous pouvez reprendre votre échange.
             </div>
           ) : null}
         </div>
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
index c2418ed4..6c8707f6 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
@@ -245,9 +245,15 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
       </div>
       <div ref={setDictationErrorSlot} className="fig-dictation-error-slot" />
       {props.status ? (
-        <p className="sr-only" data-testid="thread-nora-status" role="status">
-          {props.status}
-        </p>
+        /interrompue|échec|erreur|indisponible|délai|reprise/i.test(props.status) ? (
+          <p className="fig-nora-activity" data-testid="thread-system-notice" role="status">
+            {props.status}
+          </p>
+        ) : (
+          <p className="sr-only" data-testid="thread-nora-status" role="status">
+            {props.status}
+          </p>
+        )
       ) : null}
     </div>
   );
diff --git a/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx b/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx
index b398d427..7f50b37e 100644
--- a/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx
@@ -128,8 +128,8 @@ export function PreparationConversation(props: {
           </div>
         ) : null}
         {props.noraActivity === "error" ? (
-          <div className="sas-thread-status sas-thread-status-error" role="alert">
-            Échec de génération — votre message Pilote est conservé. Vous pouvez renvoyer.
+          <div className="sas-thread-status sas-thread-status-error" role="alert" data-testid="nora-activity-error">
+            La réponse de Nora a été interrompue. Vous pouvez reprendre votre échange.
           </div>
         ) : null}
       </div>
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index f6f8ebe0..15ee8573 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -377,30 +377,19 @@ export function isTechnicalSegmentBoundaryCategory(
 }

 export function composeTechnicalBoundaryReply(
-  acquisLines: string[],
-  excerpts: string[] = [],
-  cause: "limit" | "schema" = "limit",
+  _acquisLines: string[],
+  _excerpts: string[] = [],
+  _cause: "limit" | "schema" = "limit",
 ): {
   content: string;
   qualification: ReturnType<typeof unavailableQualification>;
 } {
-  const readable = excerpts
-    .map((line) => line.replace(/\s+/g, " ").trim())
-    .filter((line) => line.length > 0)
-    .slice(0, 4)
-    .map((line) => (line.length > 500 ? `${line.slice(0, 500)}…` : line));
-  const lead =
-    cause === "schema"
-      ? "La sortie structurée n’est pas conforme. Aucun plafond de génération n’a été atteint."
-      : "Limite technique de génération atteinte. La qualification structurée n’a pas pu être produite.";
+  // Observed reads stay on the tool journal. Studio does not author a Nora reply.
+  void _acquisLines;
+  void _excerpts;
+  void _cause;
   return {
-    content: [
-      lead,
-      "Ce qui suit reprend uniquement les lectures déjà obtenues. Ce n’est pas une nouvelle investigation.",
-      ...acquisLines,
-      ...(readable.length > 0 ? ["Extraits disponibles :", ...readable] : []),
-      "Je ne conclus pas au-delà de ces éléments.",
-    ].join("\n"),
+    content: "",
     qualification: unavailableQualification("TECHNICAL_SEGMENT_BOUNDARY"),
   };
 }
@@ -1774,42 +1763,7 @@ async function runLiveWithToolsInner(
         // TV-05: no lexical fallback on invalid structured output.
         // A4 — when tools already ran, still surface observed acquis (not a bare UNKNOWN).
         qualification = unavailableQualification(validated.reason);
-        const turnSources = partitionTurnSources(sourceJournal);
-        const consultedFail = turnSources.consulted;
-        const discoveredFail = turnSources.discovered;
-        const inheritedFail = inheritedContextLine(turnSources.inheritedUnread.length);
-        if (consultedFail.length > 0 || discoveredFail.length > 0 || inheritedFail) {
-          const fmt = (s: (typeof consultedFail)[number]) => {
-            const kind =
-              s.kind === "WEB"
-                ? "Web"
-                : s.kind === "GIT"
-                  ? "Git"
-                  : s.kind === "D4"
-                    ? "Document"
-                    : s.kind;
-            return `• ${kind} · ${s.coverage}${s.title ? ` — ${s.title}` : s.ref ? ` — ${s.ref}` : ""}`;
-          };
-          content = [
-            "J’ai avancé sur ce travail, mais la sortie structurée n’a pas pu être validée.",
-            consultedFail.length
-              ? ["Lectures effectuées pendant ce tour :", ...consultedFail.slice(-6).map(fmt)].join("\n")
-              : null,
-            discoveredFail.length
-              ? [
-                  "Sources découvertes pendant ce tour, non ouvertes :",
-                  ...discoveredFail.slice(-4).map(fmt),
-                ].join("\n")
-              : null,
-            inheritedFail,
-            "Aucune conclusion métier n’est affirmée au-delà de ces acquis observés.",
-            "Votre message est conservé. Vous pouvez me demander de reprendre — aucune relance automatique.",
-          ]
-            .filter(Boolean)
-            .join("\n");
-        } else {
-          content = qualification.replyDraft;
-        }
+        content = "";
         streamingNotes = `${streamingNotes}|QUALIFICATION_${validated.reason}`;
       }

@@ -2019,9 +1973,7 @@ async function runLiveWithToolsInner(
         );
       }
       if (inheritedOnErr) acquisLines.push(inheritedOnErr);
-      // A technical ceiling is not a Nora qualification. Acquis stay on the reply
-      // so the conductor can checkpoint them. Continuation, if any, comes from
-      // the previous real qualification — never from a synthetic question.
+      // A technical ceiling is not a Nora reply. Observed reads stay on the tool journal.
       const technicalSegmentBoundary = isTechnicalSegmentBoundaryCategory(
         cat.category,
         String(streamingNotes || ""),
@@ -2064,15 +2016,6 @@ async function runLiveWithToolsInner(
         };
       }
       const status = cat.interrupted ? ("INTERRUPTED" as const) : ("UNKNOWN" as const);
-      const honestPartial =
-        acquisLines.length > 0
-          ? [
-              "J’ai avancé sur ce travail, mais je n’ai pas pu livrer une restitution complète et fiable sur ce tour.",
-              ...acquisLines,
-              "Aucune conclusion métier n’est affirmée au-delà de ces acquis observés.",
-              "Votre message est conservé. Vous pouvez me demander de reprendre — aucune relance automatique.",
-            ].join("\n")
-          : "Je n’ai pas pu terminer cette réponse et aucun acquis de lecture n’a été consolidé. Votre message est conservé ; vous pouvez reformuler ou reprendre. Aucune relance automatique.";
       return {
         generationId,
         mode: "openai-agents-sdk-live",
@@ -2081,7 +2024,7 @@ async function runLiveWithToolsInner(
         streamingAttempted,
         streamingDelivered,
         streamingNotes,
-        content: honestPartial,
+        content: "",
         cursorContractProduction: submitted,
         policy,
         modelRequested: policy.modelRequested,
@@ -2109,45 +2052,6 @@ async function runLiveWithToolsInner(
   const d4CharsReturned = policy.budgets.maxD4CharsReturned - initialBudget.remainingChars;

   if (!content || qualification.status === "UNAVAILABLE") {
-    const turnSourcesEmpty = partitionTurnSources(sourceJournal);
-    const consultedEmpty = turnSourcesEmpty.consulted;
-    const discoveredEmpty = turnSourcesEmpty.discovered;
-    const inheritedEmpty = inheritedContextLine(turnSourcesEmpty.inheritedUnread.length);
-    let emptyContent = content;
-    if (
-      (!emptyContent || qualification.status === "UNAVAILABLE") &&
-      (consultedEmpty.length > 0 || discoveredEmpty.length > 0 || inheritedEmpty)
-    ) {
-      const fmt = (s: (typeof consultedEmpty)[number]) => {
-        const kind =
-          s.kind === "WEB"
-            ? "Web"
-            : s.kind === "GIT"
-              ? "Git"
-              : s.kind === "D4"
-                ? "Document"
-                : s.kind;
-        return `• ${kind} · ${s.coverage}${s.title ? ` — ${s.title}` : s.ref ? ` — ${s.ref}` : ""}`;
-      };
-      emptyContent = [
-        consultedEmpty.length || discoveredEmpty.length
-          ? "Réponse structurée indisponible — acquis observés uniquement."
-          : "Réponse structurée indisponible.",
-        consultedEmpty.length
-          ? ["Lectures effectuées pendant ce tour :", ...consultedEmpty.slice(-6).map(fmt)].join("\n")
-          : null,
-        discoveredEmpty.length
-          ? [
-              "Sources découvertes pendant ce tour, non ouvertes :",
-              ...discoveredEmpty.slice(-4).map(fmt),
-            ].join("\n")
-          : null,
-        inheritedEmpty,
-        "Aucun effet métier inventé. Votre message est conservé.",
-      ]
-        .filter(Boolean)
-        .join("\n");
-    }
     return {
       generationId,
       mode: "openai-agents-sdk-live",
@@ -2156,9 +2060,7 @@ async function runLiveWithToolsInner(
       streamingAttempted,
       streamingDelivered,
       streamingNotes,
-      content:
-        emptyContent ||
-        "Réponse Agents SDK vide ou qualification indisponible — état UNKNOWN, aucun effet métier inventé.",
+      content: "",
       policy,
       modelRequested: policy.modelRequested,
       modelApplied: null,
@@ -2917,7 +2819,7 @@ export async function generateNoraReply(input: NoraGenerateInput): Promise<NoraG
       streamingAttempted: true,
       streamingDelivered: false,
       streamingNotes: cat.category,
-      content: `Nora LIVE ${cat.interrupted ? "INTERRUPTED" : "UNKNOWN"}: erreur fournisseur catégorisée (${cat.category}). Message utilisateur déjà persisté. Détail technique non exposé.`,
+      content: "",
       policy,
       modelRequested: policy.modelRequested,
       modelApplied: null,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index 4628c609..9964409c 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -1284,9 +1284,7 @@ export function unavailableQualification(reason: string, replyDraft = ""): NoraT
     proposedProjectName: "",
     intents: [],
     clarifications: [reason.slice(0, LIVE_PROSE_HARD_MAX)],
-    replyDraft:
-      replyDraft ||
-      "Je ne peux pas qualifier cette intention de façon fiable pour le moment. Aucun effet n'a été engagé.",
+    replyDraft,
   };
 }

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 9aaea4b5..7703f0a7 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -169,7 +169,6 @@ import type { ThreadTurnKind } from "@/domains/pilotage/thread-recovery";
 import {
   appendMissionAck,
   cognitiveContinueFromFacts,
-  composeCanonicalMissionRestitution,
   isPublicationPathClarificationResume,
   missionCorrelationKeys,
   preparePublicationForMission,
@@ -4863,19 +4862,9 @@ export async function postUserMessageAndNora(
           assistantBody = continued.content;
         } else {
           continueFailedAfterEffect = true;
-          assistantBody = composeCanonicalMissionRestitution({
-            documentEffect: documentEffectForAck,
-            restitutionNote:
-              "Continuation cognitive incomplète — faits D4 conservés (RESTITUTION_PENDING).",
-          });
         }
       } catch {
         continueFailedAfterEffect = true;
-        assistantBody = composeCanonicalMissionRestitution({
-          documentEffect: documentEffectForAck,
-          restitutionNote:
-            "Continuation cognitive indisponible — faits D4 conservés (RESTITUTION_PENDING).",
-        });
       }
     }
   }
diff --git a/projects/sfia-studio-next/web/tests/e2e/nora-voice-boundary.spec.ts b/projects/sfia-studio-next/web/tests/e2e/nora-voice-boundary.spec.ts
new file mode 100644
index 00000000..9d998808
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/e2e/nora-voice-boundary.spec.ts
@@ -0,0 +1,92 @@
+import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
+
+/**
+ * Isolated :3101. Proves a technical interruption is a system notice,
+ * not a Nora bubble written by Studio.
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
+  const name = `Voix Nora ${Date.now()}`;
+  const patch = await request.patch(`/api/preparations/${prepBody.preparationId}`, {
+    data: {
+      previewName: name,
+      previewSummary: "Qualification isolee de la voix conversationnelle.",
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
+      idempotencyKey: `e2e-voice-${Date.now()}`,
+    },
+  });
+  expect(created.ok()).toBeTruthy();
+  const body = (await created.json()) as { projectId?: string };
+  expect(body.projectId).toBeTruthy();
+  return body.projectId!;
+}
+
+test("an interrupted turn stays a system notice", async ({ page }) => {
+  test.setTimeout(120_000);
+  await login(page);
+  const projectId = await createProject(page.request);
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
+          {
+            id: "msg_pilot_voice",
+            role: "user",
+            content: sent.content ?? "",
+            status: "COMPLETE",
+          },
+        ],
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
+    setter?.call(field, "Dis simplement bonjour.");
+    field.dispatchEvent(new Event("input", { bubbles: true }));
+  });
+  await page.getByTestId("thread-send").evaluate((el) => {
+    (el as HTMLButtonElement).disabled = false;
+  });
+  await page.getByTestId("thread-send").click({ force: true });
+  await expect(page.getByTestId("nora-activity-error")).toContainText(/interrompue/i);
+  await expect(page.getByText(/J'ai avancé sur ce travail|Je n'ai pas pu terminer/)).toHaveCount(0);
+  await page.screenshot({
+    path: "tests/e2e/artifacts/nora-voice/01-system-notice.png",
+    fullPage: false,
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/cognitive-conduct-boundaries.test.ts b/projects/sfia-studio-next/web/tests/unit/cognitive-conduct-boundaries.test.ts
index 9ca53afc..cc1645dd 100644
--- a/projects/sfia-studio-next/web/tests/unit/cognitive-conduct-boundaries.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/cognitive-conduct-boundaries.test.ts
@@ -584,7 +584,7 @@ describe("finalization of continuation, termination and admission", () => {
     expect(built.qualification.status).toBe("UNAVAILABLE");
     expect(built.qualification.workDisposition).toBeUndefined();
     expect(built.qualification.determiningQuestions ?? []).toEqual([]);
-    expect(built.content).toContain("article 278-0 bis");
+    expect(built.content).toBe("");
     expect(built.content).not.toMatch(/seg-boundary-remaining/);
   });

@@ -596,7 +596,7 @@ describe("finalization of continuation, termination and admission", () => {
     expect(isTechnicalSegmentBoundaryCategory(cat.category, "")).toBe(true);
     const built = composeTechnicalBoundaryReply(["• Web · PARTIAL — page déjà lue"]);
     expect(built.qualification.status).toBe("UNAVAILABLE");
-    expect(built.content).toContain("page déjà lue");
+    expect(built.content).toBe("");
     expect(built.content).not.toMatch(/seg-boundary-remaining/);
   });

@@ -611,7 +611,7 @@ describe("finalization of continuation, termination and admission", () => {
       ["Lectures effectuées :", "• Document · CONSULTED — Règles"],
       ["Règles : une urgence est prise en charge le jour même."],
     );
-    expect(withExcerpt.content).toContain("une urgence est prise en charge le jour même");
+    expect(withExcerpt.content).toBe("");
     expect(withExcerpt.qualification.status).toBe("UNAVAILABLE");
   });

diff --git a/projects/sfia-studio-next/web/tests/unit/cognitive-final-reception.test.ts b/projects/sfia-studio-next/web/tests/unit/cognitive-final-reception.test.ts
index bf7d1184..285b0566 100644
--- a/projects/sfia-studio-next/web/tests/unit/cognitive-final-reception.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/cognitive-final-reception.test.ts
@@ -222,7 +222,7 @@ describe("final reception checks", () => {
       ["Lectures effectuées :", "• Document · CONSULTED — Règles"],
       [ignored, kept].filter(Boolean),
     );
-    expect(built.content).toContain("le jour même");
+    expect(built.content).toBe("");
     expect(built.content).not.toContain("read_project_document_revision :");
     expect(built.qualification.status).toBe("UNAVAILABLE");
   });
diff --git a/projects/sfia-studio-next/web/tests/unit/structured-output-isolation.test.ts b/projects/sfia-studio-next/web/tests/unit/structured-output-isolation.test.ts
index 2f778fc4..45863689 100644
--- a/projects/sfia-studio-next/web/tests/unit/structured-output-isolation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/structured-output-isolation.test.ts
@@ -399,8 +399,8 @@ describe("structured output documentary isolation", () => {

   it("C05 names an unrecoverable structured output without calling it a generation ceiling", () => {
     const boundary = composeTechnicalBoundaryReply([], [], "schema");
-    expect(boundary.content).toContain("sortie structurée");
-    expect(boundary.content).not.toMatch(/Limite technique de génération atteinte/i);
+    expect(boundary.content).toBe("");
+    expect(boundary.content).not.toMatch(/Je /);
     expect(boundary.qualification.status).toBe("UNAVAILABLE");
   });
