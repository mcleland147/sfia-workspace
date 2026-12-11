# Review Pack FULL — finition graphique et préparation RECETTE

Cycle 8. Profil Standard. Typologie EVOL. Date : 11/12/2026, 15:05 Europe/Paris.

Verdict : GOVERNED REALIZATION — RECETTE PREPARATION WITH RESERVES.

Ce pack est mono-cycle. Il régularise le contenu manquant du cycle précédent et décrit le cycle courant. Il n'est pas une synthèse seule. Le code publié ne remplace pas ces diffs.

Dépassement indicatif §7.6 : le diff de régularisation fait environ mille lignes. Il est inclus parce que le handoff précédent a été jugé incomplet pour absence de contenu modifié. Purge proposée après validation Morris et ChatGPT. Le pack n'est pas commité dans la branche projet.

## Git Truth

Initial : dépôt `mcleland147/sfia-workspace`, worktree `/Users/morris/Projects/sfia-wt-next-governed-realization`, branche `fix/next-governed-realization`, HEAD local et distant `22b41f95a7baad3770cf1f8643379cb20739af6e`, arbre web `bb75645d1146bd7c954ace2428b18eb9907c96d4`, base main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Quatre commits d'avance, zéro retard, 30 fichiers. Seul non suivi : `.tmp-sfia-review/`. Commit documentaire `2d617d9d` conservé. Pas de reset, stash ni rebase.

Final : HEAD local et distant `5ab19bb0af61fccbb7aaf7fa71834be919083f83`. Arbre web `2cb63f46ff2778c11b308e8c20e7d162eb209b6b`. Push `22b41f95..5ab19bb0`. Lien : https://github.com/mcleland147/sfia-workspace/commit/5ab19bb0af61fccbb7aaf7fa71834be919083f83

## Sources

Lues à `22b41f95` : suivi §6, §8, §13 et §14. Définitions CA01–CA12 reprises du §8. Handoff précédent `3fa644d3dd5bc7e67a78e8a0572e48f8b807e0a7`, blob `a36c5d238f18abebe22c8c9aab6c1136fe550e11`, réserve `REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING`. Handoff de consolidation `f447d9f1`. Gouvernance d'environnement et de version rappelées par leurs blobs `5d5fa3e5` et `8bc93e0f`. Décisions du 06/12 et du 09/12 non rouvertes.

## Cycle courant

Cinq fichiers, +172 / −39. Aucune création. Aucun changement du mandat canonique, de T1/T2, du SDK ni du schéma.

- `RealizationFollowup.tsx` : glyphes GitHub, git-branch, git-fork, commit horizontal, document, liste, chevron.
- `tokens.css` : couleurs locales `#a3acc2` et `#959cf5`, séparateurs, lien 12 px.
- `suivi-macro-lot.md` : §15.
- `delivery-history.md` et le registre de couverture : entrées de préparation.

## REGULARIZATION OF PREVIOUS REVIEW — 22b41f95

Base `2d617d9d135df936816604a22409bdfb3d7c0bb0`. Head `22b41f95a7baad3770cf1f8643379cb20739af6e`. Douze fichiers, +620 / −134. Les espaces de fin de ligne du diff sont retirés pour le contrôle du publisher. Le commit distant reste l'autorité d'octets.

Correspondance :

1. `suivi-macro-lot.md` — §14 ajouté.
2. `delivery-history.md` — entrée de finalisation.
3. registre de couverture — checkpoint T1/T2.
4. `RealizationFollowup.tsx` — icône, lignes Git, synthèse.
5. `tokens.css` — bouton, alignement, lignes Git.
6. `attempt-observation.ts` — `observationFacts`, `restitutionCollectionConcluded`.
7. `cursor-attempt-service.ts` — `ensureTerminalRestitution` et delta d'observation.
8. `cursor-claim.ts` — observation indisponible ignorée sur terminal établi.
9. `git-mandate.ts` — `gitMandatePresentation`.
10. `realization-activity.ts` — synthèse contextualisée.
11. `ml5-c4-triple-restitution.pg.test.ts` — deux tests PostgreSQL.
12. `governed-realization-remediation.test.ts` — faits, synthèse, présentation.

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index f76a88fe..e36f951b 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -308,3 +308,36 @@ Publication : nouveau candidat de code et documentation sur la même branche dé
 Réserves conservées : CA04, CA05 LIVE, CA07 LIVE et CA12 LIVE ; fraîcheur réelle de getRun/conversation sur run détaché ; possible réapparition d'une activité sans identifiant après redémarrage ; modèle servi non établi (A11) ; rendu final à revoir. Les réserves de preuve LIVE ne bloquent pas à elles seules la mise à disposition pour qualification. L'interruption réelle demeure un critère de réception. Aucun nouveau run ni GO REAL dans la finalisation. Après revue du candidat final : GO RECETTE distinct, puis qualification réelle sous mandats spécifiques et réception Morris.

 **Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED ; CANDIDATE 90a5385c REVIEWED — TARGETED CORRECTION VALIDATED, NOT IMPLEMENTED ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. Roadmap main et décisions historiques inchangées ; synchronisation structurante à traiter sous mandat approprié.
+
+## 14. Checkpoint de finalisation ciblée — 11/12/2026
+
+**Mandat :** finalisation technique T1–T2 et finitions UX1–UX4 sur le candidat documentaire `2d617d9d135df936816604a22409bdfb3d7c0bb0`. DEV seulement. Aucun dispatch réel. Aucune promotion RECETTE. Version `0.0.0-dev`. SDK `@cursor/sdk` 1.4.2 inchangé.
+
+### 14.1 Corrections
+
+- T1. Les deux issues terminales de l'observation LIVE, avec claim actif et sans claim, appellent `ensureTerminalRestitution`. Une collecte déjà conclue (`COMPLETE`, ou `PARTIAL`/`FAILED` horodatée, ou `FAILED` déjà qualifiée) n'est pas rejouée. Une collecte inachevée peut reprendre. Aucun appel Nora. La réponse relit la ligne persistée.
+- T2. `observationFacts` ne transmet que les faits nouveaux. L'écriture sous verrou, avec ou sans claim, ne réinjecte pas l'instantané pré-lecture : STOP, arrêt confirmé, terminal déjà établi, transmission, rapport, restitution et horodatages restent ceux de la ligne relue. Un échec d'observation ne rafraîchit pas l'horodatage de fraîcheur.
+
+### 14.2 Finitions UX
+
+- UX1. Le rafraîchissement est un bouton icône de 32 px. Nom accessible et infobulle : « Actualiser l'activité ».
+- UX2. Les statuts et chevrons occupent la fin de la ligne, dans la zone de contenu du panneau. Les états non consultables restent lisibles.
+- UX3. Le périmètre Git est une liste de lignes icônées : dépôt et effet, branche proposée, imposée ou déclarée, base, opérations. Le mandat canonique n'est pas modifié. Une branche observée n'est pas inventée à partir de la branche prévue.
+- UX4. Le titre est « Synthèse opérationnelle ». Le texte dépend des faits : en cours, indisponible, arrêt demandé, arrêt confirmé, erreur, incertitude, retour partiel, ou fin avec publication et restitutions établies.
+
+### 14.3 Validations
+
+- Unitaires du lot : mandat, faits d'observation, synthèse, présentation Git, suivi. 22 tests passés.
+- PostgreSQL : collecte terminale sans claim, sans second passage ; observation avec claim qui conserve STOP, transmission et rapport, puis collecte. Les deux tests nouveaux passent.
+- La suite historique C4 « collects the three objects after Oui without D8 » échoue aussi sur le commit `2d617d9d`, avant ces corrections : la restitution autonome insère déjà une qualification déterministe. Dette préexistante, non traitée ici.
+- Navigateur DEV 3100, harness visuel, Cursor et GitHub scriptés. Desktop : terminée, en cours, arrêt demandé, retour partiel. Largeur 390 : terminée, sans débordement de document. Clic du rapport ouvre la lecture. Le rail mobile mesure 0×0 ; aucun élément fixe ne recouvre le périmètre Git.
+- Captures : `/var/folders/b9/5c00r70d7_l8kjth6vpfmn8m0000gn/T/cursor/screenshots/finalization-finished-desktop.png`, `finalization-running-desktop.png`, `finalization-stop-desktop.png`, `finalization-partial-desktop.png`, `finalization-finished-390.png`.
+- RECETTE 3200 non modifiée. Port 3100 inchangé de processus au moment du contrôle initial.
+
+### 14.4 Critères et réserves
+
+CA01, CA02, CA03, CA06, CA08, CA09, CA10 et CA11 restent couverts au niveau déterministe déjà établi, avec T1 et T2 en renforcement de CA06 et CA08. CA04, CA05 LIVE, CA07 LIVE et CA12 LIVE restent ouverts. Ils ne bloquent pas ce candidat DEV.
+
+N05 et N06 ne sont pas réceptionnés. N07 reste différé. N08 n'est pas lancé. Aucune release. Le SHA du candidat est celui du commit `fix(next): finalize realization collection and cockpit` sur `fix/next-governed-realization`, reporté dans le Review Pack après publication.
+
+**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED ; N05–N06 FINAL CANDIDATE SUBJECT TO REVIEW ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO NEW REAL DISPATCH ; NO RECETTE PROMOTION ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index e3e8ffdf..4624e696 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 11/12/2026 — finalisation ciblée N05–N06, candidat DEV à publier
+
+Delivery de finalisation sur `fix/next-governed-realization`, base documentaire `2d617d9d135df936816604a22409bdfb3d7c0bb0`, main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Version technique `0.0.0-dev`. Schéma inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA du candidat est le commit `fix(next): finalize realization collection and cockpit`. RECETTE reste `c664fdd9eb7a8e8fc25da61b16bee6eb739e551a`, BUILD_ID `bSNjwhFFCJnGOdOop14uv`, port 3200. Aucun dispatch réel. Aucune PR, aucun merge. T1 collecte terminale sans claim, T2 faits d'observation sous verrou, UX1 à UX4. N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS. N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED. N05–N06 FINAL CANDIDATE SUBJECT TO REVIEW.
+
 ## ÉTAT COURANT — 11/12/2026 — candidat N05–N06 consolidé, publication de branche autorisée

 Delivery consolidé sur `fix/next-governed-realization`. Version technique `0.0.0-dev`. Schéma inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA du candidat est celui du commit de ce cycle. RECETTE reste `c664fdd9eb7a8e8fc25da61b16bee6eb739e551a`, BUILD_ID `bSNjwhFFCJnGOdOop14uv`, port 3200. Aucun dispatch réel. Aucune PR, aucun merge. N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS. N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index 4bf5599f..6f9d2231 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement

+## Checkpoint — 11/12/2026 — finalisation ciblée T1, T2 et UX1–UX4
+
+La collecte terminale ne dépend plus du claim de dispatch. L'observation n'écrit que les faits nouveaux sur l'état relu. Le cockpit conserve sa structure : rafraîchissement par icône, statuts alignés, périmètre Git en lignes, synthèse opérationnelle contextualisée. Preuves de ce cycle : tests unitaires du lot, deux tests PostgreSQL de collecte et de concurrence, navigateur DEV desktop et 390 px. CA04, CA05 LIVE, CA07 LIVE et CA12 LIVE restent ouverts. La suite C4 historique qui attend l'absence de qualification D8 échoue déjà sur `2d617d9d` ; ce n'est pas une régression de cette finalisation. Pas de promotion RECETTE. Pas de réception N05 ou N06.
+
 ## Checkpoint — 11/12/2026 — consolidation du candidat N05–N06

 Le candidat consolidé corrige la confidentialité de l'activité, la concurrence STOP à la persistance, les phases d'activité et la finition UX validée par Morris. Le test PG `ml5-c1-restitution-destination` est passé (6). Les preuves LIVE CA04, CA05, CA07 et CA12 restent hors de ce cycle et sont préparées comme qualification manuelle. Publication Git de la branche dédiée autorisée. Pas de promotion RECETTE.
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index 00433794..8ef732db 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -1,7 +1,7 @@
 "use client";

 import { SafeMarkdown } from "@/components/SafeMarkdown";
-import { gitMandateReading } from "@/domains/execution/git-mandate";
+import { gitMandatePresentation, gitMandateReading } from "@/domains/execution/git-mandate";
 import { cockpitSynthesis } from "@/domains/execution/realization-activity";
 import {
   durationCaption,
@@ -129,6 +129,21 @@ function ActivityGlyph({ name }: { name: string }) {
       <svg {...common}><circle cx="8" cy="8" r="5.25" stroke="currentColor" strokeWidth="1.4" /><path d="M5.4 8.2 7.1 9.9 10.7 6.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
     );
   }
+  if (name === "repository") {
+    return (
+      <svg {...common}><path d="M8 2.2 13.2 5.1v5.8L8 13.8 2.8 10.9V5.1L8 2.2Z" stroke="currentColor" strokeWidth="1.3" /><circle cx="8" cy="8" r="1.5" fill="currentColor" /></svg>
+    );
+  }
+  if (name === "base") {
+    return (
+      <svg {...common}><path d="M3 5.2 8 3l5 2.2L8 7.4 3 5.2Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /><path d="M3 8 8 10.2 13 8M3 10.8 8 13l5-2.2" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /></svg>
+    );
+  }
+  if (name === "commit") {
+    return (
+      <svg {...common}><circle cx="8" cy="8" r="2.1" stroke="currentColor" strokeWidth="1.3" /><path d="M8 3.2v2.4M8 10.4v2.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
+    );
+  }
   if (name === "refresh") {
     return (
       <svg {...common}><path d="M13 8a5 5 0 1 1-1.2-3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /><path d="M13 2.8V5.2H10.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
@@ -178,12 +193,16 @@ export function RealizationFollowup(props: Props) {
   const repositoryLine = sameRepository
     ? props.repository
     : `Autorisé ${props.authorizedRepository ?? "non établi"} · observé ${props.repository ?? "non observé"}`;
-  const gitReading = gitMandateReading(props.gitScope);
+  const gitReading = gitMandatePresentation(props.gitScope, props.observedBranch);
   const synthesis = cockpitSynthesis({
     terminalStatus: props.source.terminalStatus,
     stopRequestedAt: props.source.stopRequestedAt,
     stopObservedAt: props.source.stopObservedAt,
+    observationState: props.source.observationState,
     observations: props.source.observations,
+    sdkAvailability: props.restitutions.find((item) => item.key === "report")?.availability,
+    handoffAvailability: props.restitutions.find((item) => item.key === "handoff")?.availability,
+    productionsAvailability: props.restitutions.find((item) => item.key === "productions")?.availability,
   });
   const refreshKind = view.action === "reconcile" || view.kind === "running" || view.kind === "blocked" || view.kind === "stop_requested"
     ? "reconcile"
@@ -211,9 +230,18 @@ export function RealizationFollowup(props: Props) {
           </section>
           <section className="fig-followup-card" data-testid="followup-git">
             <h4>Périmètre Git</h4>
-            {gitReading.lines.map((line) => <p key={line}>{line}</p>)}
-            {props.observedBranch ? <p>Branche déclarée : {props.observedBranch}.</p> : null}
-            {repositoryLine !== props.repository ? <p>{repositoryLine}</p> : null}
+            {gitReading.rows.map((row) => (
+              <p className="fig-followup-git-row" key={`${row.icon}-${row.title}`}>
+                <span className="fig-followup-glyph" data-icon={row.icon === "operations" ? "commit" : row.icon}>
+                  <ActivityGlyph name={row.icon === "operations" ? "commit" : row.icon} />
+                </span>
+                <span>
+                  <strong>{row.title}</strong>
+                  {row.detail ? <span>{row.detail}</span> : null}
+                </span>
+              </p>
+            ))}
+            {repositoryLine !== props.repository ? <p className="fig-followup-meta">{repositoryLine}</p> : null}
             {gitReading.alert ? <p className="fig-followup-alert" data-testid="followup-git-alert">{gitReading.alert}</p> : null}
             <details className="fig-followup-limits" data-testid="followup-limits">
               <summary>Consulter les limites</summary>
@@ -221,7 +249,7 @@ export function RealizationFollowup(props: Props) {
             </details>
           </section>
           <section className="fig-followup-card" data-testid="followup-reminder">
-            <h4 className="fig-followup-note-title">À retenir</h4>
+            <h4 className="fig-followup-note-title">Synthèse opérationnelle</h4>
             {synthesis.map((line) => <p key={line}>{line}</p>)}
           </section>
           </div>
@@ -312,11 +340,11 @@ export function RealizationFollowup(props: Props) {
                   className="fig-followup-refresh"
                   data-testid="followup-refresh"
                   aria-label="Actualiser l'activité"
+                  title="Actualiser l'activité"
                   disabled={props.busy}
                   onClick={() => props.onAction(refreshKind)}
                 >
                   <ActivityGlyph name="refresh" />
-                  <span>Actualiser</span>
                 </button>
               </div>
               <div className="fig-followup-activity" data-testid="followup-events" aria-live="polite">
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 21245d01..13dbed24 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -7814,15 +7814,15 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
 .fig-followup-refresh {
   display: inline-flex;
   align-items: center;
-  gap: 6px;
+  justify-content: center;
   flex: 0 0 auto;
-  min-height: 32px;
-  padding: 0 10px;
+  width: 32px;
+  height: 32px;
+  padding: 0;
   border: 1px solid #2b3850;
   border-radius: 8px;
   background: #1b2639;
   color: #d5dcf0;
-  font-size: 12px;
   cursor: pointer;
 }
 .fig-followup-refresh:disabled { opacity: 0.55; cursor: default; }
@@ -7862,13 +7862,19 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
 .fig-followup-event span:nth-child(2) { color: #a3b0c7; font-size: 12px; font-weight: 500; }
 .fig-followup-event span:nth-child(3) { color: #f3f5ff; font-size: 13px; }
 .fig-followup-restitutions { list-style: none; margin: 8px 0 0; padding: 0; }
+.fig-followup-git-row {
+  display: grid;
+  grid-template-columns: 18px minmax(0, 1fr);
+  gap: 8px;
+  margin: 10px 0 0;
+}
+.fig-followup-git-row strong { display: block; color: #f3f5ff; font-size: 13px; font-weight: 600; }
+.fig-followup-git-row span span { display: block; color: #a3b0c7; font-size: 12px; }
 .fig-cursor-realization .fig-followup-restitutions > li,
 .fig-followup-restitutions > li {
-  display: grid;
-  grid-template-columns: minmax(0, 1fr) 163px;
-  gap: 12px;
+  display: block;
   min-height: 62px;
-  padding: 9px 15px 0 0;
+  padding: 9px 0 0;
   border-top: 1px solid #2b3850;
 }
 .fig-followup-restitution-access {
@@ -7883,7 +7889,14 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
 .fig-followup-restitution-copy strong { color: #f3f5ff; font-size: 14px; font-weight: 600; }
 .fig-followup-restitution-copy span { color: #a3b0c7; font-size: 12px; }
 .fig-followup-restitution-row > span[data-tone],
-.fig-followup-restitution-access > span { color: #a3b0c7; font-size: 12px; font-weight: 600; text-align: right; }
+.fig-followup-restitution-access > span {
+  color: #a3b0c7;
+  font-size: 12px;
+  font-weight: 600;
+  text-align: right;
+  justify-self: end;
+  white-space: nowrap;
+}
 .fig-followup-restitution-access > span[data-tone="ready"],
 .fig-followup-restitution-row > span[data-tone="ready"] { color: #6cdbba; }
 .fig-followup-restitution-access > span[data-tone="partial"],
@@ -7995,7 +8008,7 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
 @media (max-width: 640px) {
   .fig-followup-event { grid-template-columns: 16px minmax(0, 1fr); }
   .fig-followup-event span:nth-child(2) { grid-column: 2; }
-  .fig-followup-restitution-row { grid-template-columns: 16px minmax(0, 1fr); }
+  .fig-followup-restitution-row { grid-template-columns: 16px minmax(0, 1fr) auto 12px; }
 }

 .fig-cursor-realization {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts b/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
index 74662801..b6d0e845 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
@@ -116,6 +116,53 @@ export function mergeAttemptProjection(
   };
 }

+const OBSERVATION_FACT_KEYS = [
+  "terminalStatus",
+  "lastActivitySummary",
+  "reportStatus",
+  "limits",
+  "observationState",
+  "observationFreshAt",
+  "observationSuspensionReason",
+  "appliedModelId",
+  "providerDurationMs",
+  "observations",
+  "reportMarkdown",
+  "sdkOriginalReport",
+] as const;
+
+/**
+ * Facts a provider read may add. Identity, STOP, transmission, restitution and
+ * timestamps already stored are absent, so a stale snapshot cannot put them back.
+ */
+export function observationFacts(patch: Partial<CursorLiveProjection>): Partial<CursorLiveProjection> {
+  const out: Partial<CursorLiveProjection> = {};
+  for (const key of OBSERVATION_FACT_KEYS) {
+    const value = patch[key];
+    if (value === undefined) continue;
+    (out as Record<string, unknown>)[key] = value;
+  }
+  if (out.observationState === "unavailable") {
+    out.observationFreshAt = null;
+  }
+  return out;
+}
+
+/** A concluded collection is not replayed. An unfinished one may resume. */
+export function restitutionCollectionConcluded(live: {
+  restitutionPipelineStatus?: string | null;
+  restitutionCompletedAt?: string | null;
+  restitutionQualificationId?: string | null;
+  tripleRestitution?: { collectedAt?: string | null } | null;
+}): boolean {
+  const status = live.restitutionPipelineStatus ?? null;
+  if (status === "COMPLETE") return true;
+  const stamped = Boolean(live.tripleRestitution?.collectedAt || live.restitutionCompletedAt);
+  if ((status === "PARTIAL" || status === "FAILED") && stamped) return true;
+  if (status === "FAILED" && live.restitutionQualificationId) return true;
+  return false;
+}
+
 const STRONG_AVAILABILITY = new Set([
   "received",
   "accessible",
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 59000251..4d3fb028 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -25,7 +25,13 @@ import { historicalPreEffectCorrelation, startupRefusalFromPhase } from "./curso
 import { isClaimActive, readClaim, releaseClaim, writeClaimInto } from "./claim-lease";
 import { contractStatusAdmitsExecution } from "./contract-execution-admission";
 import { continuityTestHooks, lockRealization } from "./realization-continuity";
-import { executionRefusalRecorded, mergeAttemptProjection, type AttemptObservation } from "./attempt-observation";
+import {
+  executionRefusalRecorded,
+  mergeAttemptProjection,
+  observationFacts,
+  restitutionCollectionConcluded,
+  type AttemptObservation,
+} from "./attempt-observation";
 import { restrictIncomingContent } from "./handoff-integrity";
 import { HANDOFF_MAX_BYTES, MANIFEST_MAX_BYTES, PRODUCTION_MAX_BYTES, SDK_REPORT_MAX_BYTES, canonicalGitHubRepository } from "./restitution-format";
 import { sdkOriginalFromAdapterText } from "./triple-restitution";
@@ -123,19 +129,24 @@ async function persistObservedProjection(
     )[0];
     if (!row) return null;
     const current = parseLive(row.resultJson);
-    const {
-      stopRequestedAt: _ignoredStop,
-      transmissionText: _ignoredText,
-      transmissionFingerprint: _ignoredFp,
-      limits: incomingLimits,
-      ...safePatch
-    } = patch;
+    const facts = observationFacts(patch);
+    const established =
+      current.terminalStatus === "finished" ||
+      current.terminalStatus === "cancelled" ||
+      current.terminalStatus === "error";
+    if (facts.observationState === "unavailable" && established) {
+      delete facts.observationState;
+      delete facts.observationFreshAt;
+    } else if (facts.observationState === "unavailable") {
+      facts.observationFreshAt = null;
+    }
+    const incomingLimits = facts.limits;
     const stopConfirmed =
-      safePatch.terminalStatus === "cancelled" && current.stopRequestedAt && !current.stopObservedAt
+      facts.terminalStatus === "cancelled" && current.stopRequestedAt && !current.stopObservedAt
         ? new Date().toISOString()
         : undefined;
     const live = mergeAttemptProjection(current, {
-      ...safePatch,
+      ...facts,
       limits: [...new Set([...(current.limits ?? []), ...(incomingLimits ?? [])])],
       ...(stopConfirmed ? { stopObservedAt: stopConfirmed } : {}),
     });
@@ -157,6 +168,37 @@ async function persistObservedProjection(
   });
 }

+/** Collects a terminal restitution once. A concluded collection is left as stored. */
+export async function ensureTerminalRestitution(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+}): Promise<void> {
+  const current = (
+    await db.select().from(effectAttempts).where(eq(effectAttempts.id, input.attemptId)).limit(1)
+  )[0];
+  if (!current) return;
+  const live = parseLive(current.resultJson);
+  const terminal =
+    live.terminalStatus === "finished" ||
+    live.terminalStatus === "error" ||
+    live.terminalStatus === "cancelled";
+  if (!terminal || restitutionCollectionConcluded(live)) return;
+  const { collectTripleRestitution } = await import("./triple-restitution");
+  await collectTripleRestitution({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    attemptId: input.attemptId,
+  });
+  const { runAutonomousRestitutionAfterTerminal } = await import("./cursor-autonomous-restitution");
+  await runAutonomousRestitutionAfterTerminal({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    attemptId: input.attemptId,
+    attachNoraCognitive: false,
+  });
+}
+
 function effectAlreadyObservable(live: CursorLiveProjection): boolean {
   return Boolean(
     live.providerInvokedAt || live.ackReceivedAt || live.runObservedAt || live.agentId || live.runId,
@@ -2338,120 +2380,79 @@ export async function reconcileCursorExecution(input: {
               },
             ]
           : [];
-    const nextLive: CursorLiveProjection = mergeAttemptProjection(live, {
-      terminalStatus: observed.terminalStatus ?? live.terminalStatus,
-      lastActivitySummary: observed.lastActivitySummary ?? live.lastActivitySummary,
-      reportStatus: observed.terminalStatus === "finished" ? "EXPECTED" : live.reportStatus,
-      limits: [...new Set([...limits, ...(observed.limits ?? [])])],
-      ...(observed.observationRead
-        ? { observationState: "current" as const, observationFreshAt: observedAt, observationSuspensionReason: null }
+    const observedOriginal = observed.resultText
+      ? sdkOriginalFromAdapterText({
+          text: observed.resultText,
+          attemptId: row.id,
+          mode: effectObservationMode(plan.effectProviderMode, observed.limits),
+          agentId: live.agentId,
+          runId: live.runId,
+        })
+      : null;
+    const observedReport =
+      observedOriginal?.secretRestricted || observedOriginal?.parseStatus === "too_large"
+        ? null
+        : observed.resultText ?? null;
+    const terminal =
+      observed.terminalStatus === "finished" ||
+      observed.terminalStatus === "error" ||
+      observed.terminalStatus === "cancelled";
+    const facts = observationFacts({
+      ...(observed.terminalStatus ? { terminalStatus: observed.terminalStatus } : {}),
+      ...(observed.observationRead && observed.lastActivitySummary
+        ? { lastActivitySummary: observed.lastActivitySummary }
         : {}),
+      limits: observed.limits ?? [],
+      ...(observed.observationRead
+        ? {
+            observationState: "current" as const,
+            observationFreshAt: observedAt,
+            observationSuspensionReason: null,
+          }
+        : { observationState: "unavailable" as const }),
       ...(observed.appliedModelId ? { appliedModelId: observed.appliedModelId } : {}),
       ...(typeof observed.providerDurationMs === "number"
         ? { providerDurationMs: observed.providerDurationMs }
         : {}),
-      ...(observed.terminalStatus === "cancelled" && live.stopRequestedAt && !live.stopObservedAt
-        ? { stopObservedAt: observedAt }
-        : {}),
       observations: [...activityRows, ...terminalRows],
+      ...(observed.resultText
+        ? { reportMarkdown: observedReport, sdkOriginalReport: observedOriginal }
+        : {}),
     });
-    const terminal =
-      nextLive.terminalStatus === "finished" ||
-      nextLive.terminalStatus === "error" ||
-      nextLive.terminalStatus === "cancelled";
-    if (terminal) {
-      const observedOriginal = observed.resultText
-        ? sdkOriginalFromAdapterText({
-            text: observed.resultText,
-            attemptId: row.id,
-            mode: effectObservationMode(plan.effectProviderMode, observed.limits),
-            agentId: nextLive.agentId,
-            runId: nextLive.runId,
-          })
-        : null;
-      const observedReport =
-        observedOriginal?.secretRestricted || observedOriginal?.parseStatus === "too_large"
-          ? null
-          : observed.resultText ?? null;
-      const payload = {
-        ...nextLive,
-        ...(observed.resultText
-          ? { reportMarkdown: observedReport, sdkOriginalReport: observedOriginal }
-          : {}),
-      };
-      if (claim && isClaimActive(claim)) {
-        try {
-          await persistCursorOwnedResult({
-            attemptId: row.id,
-            claimToken: claim.claimToken,
-            resultJson: JSON.stringify(payload),
-            status: "COMPLETED",
-            release: true,
-          });
-        } catch (error) {
-          if (!(error instanceof StudioError) || !error.message.includes("DISPATCHED perdu")) throw error;
-          const current = (
-            await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
-          )[0];
-          if (!current) throw error;
-          return {
-            attemptId: row.id,
-            status: current.status,
-            live: parseLive(current.resultJson),
-            limits: parseLive(current.resultJson).limits ?? [],
-          };
-        }
-      } else {
-        const persisted = await persistObservedProjection(row.id, payload, { completeIfDispatched: true });
-        if (persisted) {
-          return {
-            attemptId: row.id,
-            status: persisted.status as "COMPLETED",
-            live: persisted.live,
-            limits: persisted.live.limits ?? [],
-            scriptedReportMarkdown: observedReport,
-          };
-        }
-      }
-      // C21 — autonomous restitution after LIVE terminal.
+    if (terminal && claim && isClaimActive(claim)) {
       try {
-        const { collectTripleRestitution } = await import("./triple-restitution");
-        await collectTripleRestitution({
-          pilotId: input.pilotId,
-          projectId: input.projectId,
-          attemptId: row.id,
-        });
-        const { runAutonomousRestitutionAfterTerminal } = await import(
-          "./cursor-autonomous-restitution"
-        );
-        await runAutonomousRestitutionAfterTerminal({
-          pilotId: input.pilotId,
-          projectId: input.projectId,
+        await persistCursorOwnedResult({
           attemptId: row.id,
-          attachNoraCognitive: false,
+          claimToken: claim.claimToken,
+          resultJson: JSON.stringify(facts),
+          status: "COMPLETED",
+          release: true,
         });
-      } catch {
-        /* collection must not break reconcile */
+      } catch (error) {
+        if (!(error instanceof StudioError) || !error.message.includes("DISPATCHED perdu")) throw error;
       }
-      return {
+    } else {
+      await persistObservedProjection(row.id, facts, { completeIfDispatched: terminal });
+    }
+    try {
+      await ensureTerminalRestitution({
+        pilotId: input.pilotId,
+        projectId: input.projectId,
         attemptId: row.id,
-        status: "COMPLETED" as const,
-        live: nextLive,
-        limits: nextLive.limits ?? [],
-        scriptedReportMarkdown: observedReport,
-      };
+      });
+    } catch {
+      /* collection must not break reconcile */
     }
-    const failedObservation = { ...nextLive, observationState: "unavailable" as const };
-    delete failedObservation.observationFreshAt;
-    const persisted = await persistObservedProjection(
-      row.id,
-      observed.observationRead ? nextLive : failedObservation,
-    );
+    const current = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
+    )[0];
+    const persistedLive = current ? parseLive(current.resultJson) : live;
     return {
       attemptId: row.id,
-      status: (persisted?.status ?? "DISPATCHED") as "DISPATCHED",
-      live: persisted?.live ?? nextLive,
-      limits: persisted?.live.limits ?? nextLive.limits ?? [],
+      status: current?.status ?? row.status,
+      live: persistedLive,
+      limits: persistedLive.limits ?? [],
+      ...(observedReport ? { scriptedReportMarkdown: observedReport } : {}),
     };
   }

diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
index 086232ce..e3ab5ecb 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-claim.ts
@@ -304,6 +304,14 @@ export async function persistCursorOwnedResult(input: {
     }
     const previous = parseProjection(fresh.resultJson);
     const incoming = parseProjection(input.resultJson);
+    const previousTerminal =
+      previous.terminalStatus === "finished" ||
+      previous.terminalStatus === "cancelled" ||
+      previous.terminalStatus === "error";
+    if (previousTerminal && incoming.observationState === "unavailable") {
+      delete incoming.observationState;
+      delete incoming.observationFreshAt;
+    }
     let merged = mergeAttemptProjection(previous, incoming);
     if (previous.terminalStatus === "finished" || previous.terminalStatus === "cancelled") {
       merged = { ...merged, terminalStatus: previous.terminalStatus };
diff --git a/projects/sfia-studio-next/web/src/domains/execution/git-mandate.ts b/projects/sfia-studio-next/web/src/domains/execution/git-mandate.ts
index 59dff2ec..b7ccf876 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/git-mandate.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/git-mandate.ts
@@ -220,6 +220,78 @@ export function gitMandateReading(scope: {
   };
 }

+export type GitPresentationRow = {
+  icon: "repository" | "branch" | "base" | "operations";
+  title: string;
+  detail: string | null;
+};
+
+function effectDetail(effect: "read" | "mutate" | "none" | null | undefined): string | null {
+  if (effect === "read") return "Consultation";
+  if (effect === "mutate") return "Modification du dépôt";
+  if (effect === "none") return "Aucun effet Git";
+  return null;
+}
+
+/** Visual rows for the cockpit. They do not change the canonical mandate. */
+export function gitMandatePresentation(
+  scope: Parameters<typeof gitMandateReading>[0],
+  observedBranch?: string | null,
+): { rows: GitPresentationRow[]; alert: string | null } {
+  const reading = gitMandateReading(scope);
+  if (!scope) return { rows: [{ icon: "repository", title: "Besoin Git non indiqué", detail: null }], alert: null };
+  if (scope.determinantUnknown) {
+    return { rows: [{ icon: "repository", title: "Besoin Git non établi", detail: null }], alert: reading.alert };
+  }
+  if (!scope.required) {
+    return { rows: [{ icon: "repository", title: "Git n'est pas nécessaire", detail: effectDetail(scope.gitEffect) }], alert: reading.alert };
+  }
+  const rows: GitPresentationRow[] = [];
+  const repo = scope.repositoryFullName?.trim() || "Dépôt non nommé";
+  rows.push({ icon: "repository", title: repo, detail: effectDetail(scope.gitEffect) ?? "Effet non établi" });
+  const mandated = scope.workBranch?.trim() || "";
+  const observed = observedBranch?.trim() || "";
+  if (scope.branchChoice === "delegated") {
+    rows.push({
+      icon: "branch",
+      title: mandated || "Choix délégué",
+      detail: mandated ? "Branche proposée · Choix délégué" : "Nom non indiqué",
+    });
+  } else if (scope.branchChoice === "imposed") {
+    rows.push({
+      icon: "branch",
+      title: mandated || "Branche imposée",
+      detail: mandated ? "Branche imposée" : "Nom absent",
+    });
+  } else if (mandated) {
+    rows.push({ icon: "branch", title: mandated, detail: "Branche prévue" });
+  }
+  if (observed && observed !== mandated) {
+    rows.push({ icon: "branch", title: observed, detail: "Branche déclarée" });
+  } else if (observed && mandated) {
+    const branch = rows.find((row) => row.icon === "branch");
+    if (branch?.detail) branch.detail = `${branch.detail} · déclarée`;
+  }
+  const base = scope.baseRef?.trim();
+  if (base) rows.push({ icon: "base", title: `Base : ${base}`, detail: null });
+  if (scope.gitEffect !== "read" && scope.gitEffect !== "none") {
+    if (scope.publicationOps == null) {
+      rows.push({ icon: "operations", title: "Opérations non établies", detail: null });
+    } else if (scope.publicationOps.length === 0) {
+      rows.push({ icon: "operations", title: "Aucune opération de publication", detail: null });
+    } else {
+      rows.push({
+        icon: "operations",
+        title: scope.publicationOps.map(publicationLabel).join(" · "),
+        detail: scope.excludedPublicationOps && scope.excludedPublicationOps.length > 0
+          ? `Exclues : ${scope.excludedPublicationOps.join(", ")}`
+          : null,
+      });
+    }
+  }
+  return { rows, alert: reading.alert };
+}
+
 export function gitMandateInstructionNote(scope: TechnicalContractBody["gitScope"]): string | null {
   if (!scope) return null;
   const issues = gitMandateInconsistencies(scope);
diff --git a/projects/sfia-studio-next/web/src/domains/execution/realization-activity.ts b/projects/sfia-studio-next/web/src/domains/execution/realization-activity.ts
index d6252cb0..589cbb3a 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/realization-activity.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/realization-activity.ts
@@ -270,24 +270,70 @@ export function dedupeActivities(items: MappedActivity[]): MappedActivity[] {
   return out;
 }

+function restitutionKnown(value: string | null | undefined): boolean {
+  const normalized = (value ?? "").trim().toLowerCase();
+  return (
+    normalized === "received" ||
+    normalized === "reçu" ||
+    normalized === "accessible" ||
+    normalized === "publié" ||
+    normalized === "publication_observed" ||
+    normalized === "publication distante observée"
+  );
+}
+
+function publicationEstablished(value: string | null | undefined): boolean {
+  const normalized = (value ?? "").trim().toLowerCase();
+  return normalized === "publication_observed" || normalized === "publication distante observée" || normalized === "publié";
+}
+
 export function cockpitSynthesis(input: {
   terminalStatus?: string | null;
   stopRequestedAt?: string | null;
   stopObservedAt?: string | null;
+  observationState?: string | null;
   observations?: Array<{ kind?: string | null; summary?: string | null; phase?: string | null }> | null;
+  sdkAvailability?: string | null;
+  handoffAvailability?: string | null;
+  productionsAvailability?: string | null;
 }): string[] {
   if (input.stopRequestedAt && !input.stopObservedAt && input.terminalStatus !== "finished" && input.terminalStatus !== "cancelled") {
-    return ["La confirmation de l'arrêt n'est pas établie. Les effets déjà produits restent."];
+    return ["L'arrêt est demandé. Sa confirmation n'est pas établie. Les effets déjà produits restent."];
   }
   if (input.stopObservedAt && input.terminalStatus === "cancelled") {
-    return ["Les effets déjà produits restent. Ce n'est pas un rollback."];
+    return ["L'arrêt est confirmé. Les effets déjà produits restent. Ce n'est pas un rollback."];
+  }
+  if (input.terminalStatus === "error") {
+    return ["La réalisation s'est arrêtée sur une erreur. Les effets partiels restent et rien n'est relancé."];
+  }
+  if (input.terminalStatus === "unknown") {
+    return ["L'état de la réalisation n'est pas établi. Aucun nouvel envoi n'est lancé."];
   }
-  if (input.terminalStatus === "error") return ["Les effets partiels restent. Rien n'est relancé."];
-  if (input.terminalStatus === "unknown") return ["Aucune résolution n'est établie. Aucun nouvel envoi n'est lancé."];
   const last = [...(input.observations ?? [])].reverse().find((item) => item.kind === "activity" || item.kind === "blockage");
-  if (last?.kind === "blockage") return ["Une difficulté est enregistrée."];
-  if (last?.summary && input.terminalStatus !== "finished") return [last.summary];
-  if (input.terminalStatus === "finished") return ["La conformité métier n'est pas établie."];
+  if (last?.kind === "blockage" && input.terminalStatus !== "finished") {
+    return ["Une difficulté est enregistrée. La réalisation n'est pas terminée."];
+  }
+  const sdk = restitutionKnown(input.sdkAvailability);
+  const handoff = restitutionKnown(input.handoffAvailability);
+  const published = publicationEstablished(input.productionsAvailability);
+  const anyReturn = sdk || handoff || restitutionKnown(input.productionsAvailability);
+  if (input.terminalStatus === "finished" && sdk && handoff && published) {
+    return [
+      "La réalisation est terminée. Les livrables sont publiés et les restitutions techniques sont disponibles pour analyse.",
+      "Qualification des résultats à poursuivre.",
+    ];
+  }
+  if (input.terminalStatus === "finished" && anyReturn) {
+    return ["La réalisation est terminée. Le retour technique est partiel."];
+  }
+  if (input.terminalStatus === "finished") {
+    return ["La réalisation est terminée. Les restitutions techniques ne sont pas encore établies."];
+  }
+  if (input.observationState === "unavailable") {
+    return ["L'activité est momentanément indisponible. Aucun nouvel envoi n'est lancé."];
+  }
+  if (last?.summary) return [`La réalisation est en cours. ${last.summary}`];
+  if (input.terminalStatus == null) return ["La réalisation est en cours. Aucune activité d'outil n'est encore enregistrée."];
   return ["Les faits enregistrés suffisent pour cette lecture."];
 }

diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
index a3d12d65..52fd313a 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
@@ -19,10 +19,14 @@ import { continuityTestHooks } from "@/domains/execution/realization-continuity"
 import {
   authorizeCursorExecution,
   dispatchCursorExecution,
+  ensureTerminalRestitution,
   getCursorAttempt,
   prepareCursorExecution,
   requestStopCursorExecution,
 } from "@/domains/execution/cursor-attempt-service";
+import { persistCursorOwnedResult } from "@/domains/execution/cursor-claim";
+import { mintClaim, writeClaimInto } from "@/domains/execution/claim-lease";
+import { observationFacts } from "@/domains/execution/attempt-observation";
 import { getRealizationHandoff } from "@/domains/execution/cursor-handoff";
 import {
   __resetScriptedCursorRunsForTests,
@@ -1116,4 +1120,105 @@ describe("C4 triple restitution", () => {
     expect(piece?.reason).toBe("SECRET_RESTRICTED");
     expect(JSON.stringify(consulted)).not.toContain("supersecretvalue");
   });
+
+  it("collects a terminal attempt without an active claim and does not collect twice", async () => {
+    const attached = await attachedProject();
+    const ready = await readyContract(attached);
+    const row = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
+    )[0]!;
+    const live = JSON.parse(row.resultJson) as CursorLiveProjection & { claim?: { releasedAt?: string | null } };
+    if (live.claim) live.claim.releasedAt = "2026-12-11T10:00:00.000Z";
+    live.terminalStatus = "finished";
+    live.runId = `run-${ready.attemptId}`;
+    live.agentId = `agent-${ready.attemptId}`;
+    live.transmissionFingerprint = "fp-kept";
+    live.transmissionText = "texte conservé";
+    live.stopRequestedAt = "2026-12-11T10:00:00.000Z";
+    await db.update(effectAttempts).set({
+      status: "COMPLETED",
+      resultJson: JSON.stringify(live),
+      updatedAt: new Date(),
+    }).where(eq(effectAttempts.id, ready.attemptId));
+    await ensureTerminalRestitution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: ready.attemptId,
+    });
+    const collected = JSON.parse(
+      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!.resultJson,
+    ) as CursorLiveProjection;
+    expect(collected.transmissionFingerprint).toBe("fp-kept");
+    expect(collected.stopRequestedAt).toBe("2026-12-11T10:00:00.000Z");
+    expect(collected.tripleRestitution?.collectedAt ?? collected.restitutionPipelineStatus).toBeTruthy();
+    const stamp = collected.tripleRestitution?.collectedAt ?? null;
+    const handoffs = await db.select().from(realizationHandoffs).where(eq(realizationHandoffs.attemptId, ready.attemptId));
+    await ensureTerminalRestitution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: ready.attemptId,
+    });
+    const again = JSON.parse(
+      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!.resultJson,
+    ) as CursorLiveProjection;
+    expect(again.tripleRestitution?.collectedAt ?? null).toBe(stamp);
+    const handoffsAgain = await db.select().from(realizationHandoffs).where(eq(realizationHandoffs.attemptId, ready.attemptId));
+    expect(handoffsAgain).toHaveLength(handoffs.length);
+  });
+
+  it("keeps a concurrent stop when a claimed observation writes only new facts", async () => {
+    const attached = await attachedProject();
+    const ready = await readyContract(attached);
+    const row = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
+    )[0]!;
+    const live = JSON.parse(row.resultJson) as CursorLiveProjection;
+    const claim = mintClaim(null);
+    live.runId = `run-${ready.attemptId}`;
+    live.agentId = `agent-${ready.attemptId}`;
+    live.transmissionFingerprint = "fp-kept";
+    live.transmissionText = "texte conservé";
+    live.stopRequestedAt = "2026-12-11T10:00:00.000Z";
+    live.reportMarkdown = "rapport original";
+    await db.update(effectAttempts).set({
+      status: "DISPATCHED",
+      resultJson: writeClaimInto(JSON.stringify(live), claim),
+      updatedAt: new Date(),
+    }).where(eq(effectAttempts.id, ready.attemptId));
+    const stale = {
+      ...live,
+      stopRequestedAt: null,
+      transmissionText: "remplacé",
+      transmissionFingerprint: "autre",
+      reportMarkdown: null,
+      terminalStatus: "finished" as const,
+      observations: [{ key: "natural-end:test", kind: "natural_end" as const, source: "SDK" as const, observedAt: "t", summary: "fin" }],
+    };
+    await persistCursorOwnedResult({
+      attemptId: ready.attemptId,
+      claimToken: claim.claimToken,
+      resultJson: JSON.stringify(observationFacts(stale)),
+      status: "COMPLETED",
+      release: true,
+    });
+    const stored = JSON.parse(
+      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!.resultJson,
+    ) as CursorLiveProjection;
+    expect(stored.terminalStatus).toBe("finished");
+    expect(stored.stopRequestedAt).toBe("2026-12-11T10:00:00.000Z");
+    expect(stored.transmissionFingerprint).toBe("fp-kept");
+    expect(stored.transmissionText).toBe("texte conservé");
+    expect(stored.reportMarkdown).toBe("rapport original");
+    expect(stored.observations?.some((item) => item.key === "natural-end:test")).toBe(true);
+    await ensureTerminalRestitution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: ready.attemptId,
+    });
+    const after = JSON.parse(
+      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!.resultJson,
+    ) as CursorLiveProjection;
+    expect(after.transmissionFingerprint).toBe("fp-kept");
+    expect(after.tripleRestitution?.collectedAt ?? after.restitutionPipelineStatus).toBeTruthy();
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/governed-realization-remediation.test.ts b/projects/sfia-studio-next/web/tests/unit/governed-realization-remediation.test.ts
index 9f87e7bd..39365f2b 100644
--- a/projects/sfia-studio-next/web/tests/unit/governed-realization-remediation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/governed-realization-remediation.test.ts
@@ -2,6 +2,7 @@ import { describe, expect, it } from "vitest";
 import { technicalContractFingerprint } from "@/domains/execution/technical-contract-fingerprint";
 import {
   gitMandateInconsistencies,
+  gitMandatePresentation,
   gitMandateProjectionLines,
   gitScopeFromStatedMandate,
   publicationOpsPhrase,
@@ -17,7 +18,11 @@ import {
 import { assessHandoffIdentity } from "@/domains/execution/triple-restitution";
 import { readHandoffIdentity } from "@/domains/execution/restitution-format";
 import { restitutionBootAction } from "@/domains/execution/cursor-autonomous-restitution";
-import { mergeAttemptProjection } from "@/domains/execution/attempt-observation";
+import {
+  mergeAttemptProjection,
+  observationFacts,
+  restitutionCollectionConcluded,
+} from "@/domains/execution/attempt-observation";
 import type { TechnicalContractBody } from "@/domains/execution/types";

 const body = (gitScope: TechnicalContractBody["gitScope"]): TechnicalContractBody => ({
@@ -290,4 +295,124 @@ describe("observation integrity", () => {
     expect(facts.join(" ")).toMatch(/non établi/);
     expect(facts.join(" ")).not.toMatch(/composer-2.5.*observé/);
   });
+
+  it("applies only new observation facts onto the locked state", () => {
+    const stale = {
+      stopRequestedAt: null,
+      stopObservedAt: null,
+      transmissionText: "ancien",
+      transmissionFingerprint: "ancien",
+      terminalStatus: "finished" as const,
+      reportMarkdown: null,
+      restitutionPipelineStatus: null,
+      observationState: "unavailable" as const,
+      observationFreshAt: "2099-01-01T00:00:00.000Z",
+      observations: [{ key: "late", kind: "activity" as const, source: "SDK" as const, observedAt: "t", summary: "tardif" }],
+    };
+    const facts = observationFacts(stale);
+    expect(facts).not.toHaveProperty("stopRequestedAt");
+    expect(facts).not.toHaveProperty("transmissionFingerprint");
+    expect(facts).not.toHaveProperty("restitutionPipelineStatus");
+    expect(facts.observationFreshAt).toBeNull();
+    const merged = mergeAttemptProjection(
+      {
+        stopRequestedAt: "2026-12-11T10:00:00.000Z",
+        stopObservedAt: "2026-12-11T10:01:00.000Z",
+        transmissionText: "texte",
+        transmissionFingerprint: "fp",
+        terminalStatus: "cancelled",
+        reportMarkdown: "rapport",
+        reportStatus: "RECEIVED",
+        restitutionPipelineStatus: "PARTIAL",
+        restitutionHandoffId: "rh_1",
+        observationFreshAt: "2026-12-11T09:00:00.000Z",
+        observations: [{ key: "stop", kind: "stop_requested", source: "PILOT", observedAt: "t", summary: "arrêt" }],
+      },
+      facts,
+    );
+    expect(merged.stopRequestedAt).toBe("2026-12-11T10:00:00.000Z");
+    expect(merged.stopObservedAt).toBe("2026-12-11T10:01:00.000Z");
+    expect(merged.transmissionFingerprint).toBe("fp");
+    expect(merged.transmissionText).toBe("texte");
+    expect(merged.terminalStatus).toBe("cancelled");
+    expect(merged.reportMarkdown).toBe("rapport");
+    expect(merged.reportStatus).toBe("RECEIVED");
+    expect(merged.restitutionPipelineStatus).toBe("PARTIAL");
+    expect(merged.restitutionHandoffId).toBe("rh_1");
+    expect(merged.observations?.map((item) => item.key)).toEqual(["stop", "late"]);
+  });
+
+  it("does not replay a concluded collection and resumes an unfinished one", () => {
+    expect(restitutionCollectionConcluded({ restitutionPipelineStatus: "COMPLETE" })).toBe(true);
+    expect(restitutionCollectionConcluded({
+      restitutionPipelineStatus: "PARTIAL",
+      tripleRestitution: { collectedAt: "t" },
+    })).toBe(true);
+    expect(restitutionCollectionConcluded({ restitutionPipelineStatus: "PARTIAL" })).toBe(false);
+    expect(restitutionCollectionConcluded({ restitutionPipelineStatus: "COLLECTING" })).toBe(false);
+    expect(restitutionCollectionConcluded({})).toBe(false);
+  });
+});
+
+describe("cockpit finish", () => {
+  it("names the operational synthesis from known facts", () => {
+    expect(cockpitSynthesis({
+      terminalStatus: "finished",
+      sdkAvailability: "received",
+      handoffAvailability: "accessible",
+      productionsAvailability: "publication_observed",
+    }).join(" ")).toMatch(/terminée/);
+    expect(cockpitSynthesis({
+      terminalStatus: "finished",
+      sdkAvailability: "received",
+      handoffAvailability: "accessible",
+      productionsAvailability: "publication_observed",
+    }).join(" ")).toMatch(/publiés/);
+    expect(cockpitSynthesis({
+      terminalStatus: "finished",
+      sdkAvailability: "received",
+    }).join(" ")).toMatch(/partiel/);
+    expect(cockpitSynthesis({
+      terminalStatus: "finished",
+    }).join(" ")).not.toMatch(/publiés/);
+    expect(cockpitSynthesis({
+      terminalStatus: null,
+      observationState: "unavailable",
+    }).join(" ")).toMatch(/indisponible/);
+    expect(cockpitSynthesis({
+      stopRequestedAt: "t",
+      terminalStatus: null,
+    }).join(" ")).toMatch(/confirmation/);
+  });
+
+  it("renders the git scope as structured rows without authorizing an observed branch", () => {
+    const presented = gitMandatePresentation({
+      required: true,
+      repositoryFullName: "horizon/app",
+      baseRef: "main",
+      workBranch: "qual/ex-008-v2",
+      branchChoice: "delegated",
+      gitEffect: "mutate",
+      publicationOps: ["create_branch", "commit", "push"],
+    }, null);
+    expect(presented.rows.map((row) => row.title)).toEqual([
+      "horizon/app",
+      "qual/ex-008-v2",
+      "Base : main",
+      "Création de branche · Commit · Publication",
+    ]);
+    expect(presented.rows.map((row) => row.detail)).toContain("Modification du dépôt");
+    expect(presented.rows.map((row) => row.detail)).toContain("Branche proposée · Choix délégué");
+    expect(presented.rows.map((row) => `${row.title} ${row.detail ?? ""}`).join(" ")).not.toMatch(/Git est nécessaire/);
+    const declared = gitMandatePresentation({
+      required: true,
+      repositoryFullName: "horizon/app",
+      workBranch: "qual/ex-008-v2",
+      branchChoice: "imposed",
+      gitEffect: "read",
+    }, "qual/other");
+    expect(declared.rows.some((row) => row.title === "qual/other" && row.detail === "Branche déclarée")).toBe(true);
+    expect(declared.rows.some((row) => row.title === "qual/ex-008-v2" && row.detail === "Branche imposée")).toBe(true);
+    expect(gitMandatePresentation(null).rows[0]?.title).toBe("Besoin Git non indiqué");
+  });
 });

```

## Diff du cycle courant

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index e36f951b..f1df8961 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -341,3 +341,65 @@ CA01, CA02, CA03, CA06, CA08, CA09, CA10 et CA11 restent couverts au niveau dét
 N05 et N06 ne sont pas réceptionnés. N07 reste différé. N08 n'est pas lancé. Aucune release. Le SHA du candidat est celui du commit `fix(next): finalize realization collection and cockpit` sur `fix/next-governed-realization`, reporté dans le Review Pack après publication.

 **Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED ; N05–N06 FINAL CANDIDATE SUBJECT TO REVIEW ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO NEW REAL DISPATCH ; NO RECETTE PROMOTION ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+
+## 15. Checkpoint de finition graphique et préparation RECETTE — 11/12/2026
+
+Morris confirme le rendu général du candidat `22b41f95`. Les corrections T1/T2 ont une revue favorable avec réserves de qualification. Le handoff `3fa644d3` est publié mais incomplet au sens du template : il ne contient pas les diffs des douze fichiers. Ce cycle régularise ce contenu dans le Review Pack, sans rouvrir le code T1/T2.
+
+### 15.1 Finition graphique
+
+Iconographie retenue, locale au cockpit, sans nouvelle dépendance :
+
+- dépôt : marque GitHub, 20 px, `#a3acc2` ;
+- branche : `git-branch`, 18 px, `#959cf5` ;
+- base : `git-fork`, 18 px, `#959cf5` ;
+- opérations : commit horizontal, 18 px, `#959cf5` ;
+- limites : chevron 12 px, libellé 12 px, poids 500, `#959cf5`, rotation à l'ouverture ;
+- restitutions : document, liste de dossier, branche Git, 18 px, `#959cf5`. Les couleurs de statut restent vert, ambre et neutre.
+
+Deux séparateurs `#2b3850` séparent le dépôt, les références et les limites. Un groupe absent ne laisse pas de séparateur orphelin. La synthèse, le rafraîchissement et le layout ne sont pas repris.
+
+Captures non versionnées : `cockpit-final-desktop.png`, `cockpit-limits-open-desktop.png`, `cockpit-final-390.png` dans `/var/folders/b9/5c00r70d7_l8kjth6vpfmn8m0000gn/T/cursor/screenshots/`. À 390 px le document ne déborde pas. L'avatar de compte peut recouvrir le bouton « Consulter le bilan » : réserve de shell mobile préexistante, hors de cette finition.
+
+### 15.2 Critères canoniques
+
+Le §8 reste la définition. Le rattachement du §14.4 est corrigé ici, sans créer de preuve nouvelle.
+
+| ID | Définition | Preuve existante | Niveau | Réserve |
+|---|---|---|---|---|
+| CA01 | Contrat préparé/révisé sans contradiction matérielle | Production et révision des cycles N05, contrat inspectable | Déterministe partiel | Nora LIVE non requalifié |
+| CA02 | Mandat Git complet et fidèle | Tests unitaires du mandat et empreinte stable | Déterministe | Aucune permission automatique prouvée en LIVE |
+| CA03 | Version exacte autorisée et transmise | Empreinte et texte persistés des cycles précédents | Déterministe | Réception fournisseur distincte de la preuve locale |
+| CA04 | Parcours nominal LIVE réel | Run Procura historique observé, GO du 09/12 consommé | Non repris | Nouveau run interdit dans ce cycle |
+| CA05 | Suivi automatique et activité pendant la réalisation | Collecte scriptée et navigateur harness | Déterministe | Activité LIVE significative non éprouvée |
+| CA06 | États, chronologie et données techniques | T2, ordre et déduplication | Déterministe | Fraîcheur fournisseur réelle ouverte |
+| CA07 | Interruption réellement éprouvée | Demande d'arrêt en harness seulement | Non éprouvé en LIVE | Essai dédié après S2 |
+| CA08 | Échec, incertitude et retours partiels | États harness et tests de projection | Déterministe | Complément REAL seulement sous GO |
+| CA09 | Reprise et idempotence | Boot et absence de second envoi scripté | Déterministe | Le reconcile LIVE sans claim n'est pas couvert de bout en bout |
+| CA10 | Démarrage sans réécriture injustifiée | `restitutionBootAction` unitaire | Déterministe | Pas de dossier historique réel rejoué ici |
+| CA11 | Restitutions reçues, corrélées, droits | Collecte scriptée C4, original conservé | Déterministe | Distinct du verdict N07 |
+| CA12 | Nora et cockpit lisibles | Cockpit harness de ce cycle | Navigateur scripté | Interaction cognitive LIVE ouverte |
+
+### 15.3 Écart C4
+
+Le test « collects the three objects after Oui without D8 » attend l'absence de qualification. Le pipeline autonome insère une qualification déterministe. L'échec est reproduit sur `2d617d9d`, avant T1/T2. Cette qualification ne crée pas d'ADOPTED, de HumanDecision d'acceptation ni de merge. La frontière collecte/qualification est réservée à N07. L'oracle n'est pas modifié dans ce cycle.
+
+Les tests PostgreSQL T1/T2 appellent les fonctions de persistance et `ensureTerminalRestitution`. Ils ne traversent pas `reconcileCursorExecution` en mode LIVE. Ce parcours est inscrit au scénario manuel S2. Aucun nouveau harness n'est construit. T1/T2 ne sont pas rouverts.
+
+### 15.4 Préparation RECETTE
+
+Inspection non mutante. RECETTE actuelle : processus 90663, parent `npm exec next start -H 127.0.0.1 -p 3200`, worktree `/Users/morris/Projects/sfia-wt-next-n05-integration`, HEAD `c664fdd9eb7a8e8fc25da61b16bee6eb739e551a`, BUILD_ID `bSNjwhFFCJnGOdOop14uv`, port 3200, base `sfia-next-recette-pg` sur 5434. DEV : processus 64071, worktree de ce candidat, port 3100, base `sfia-next-dev-pg` sur 5433. Racine de workspace Cursor RECETTE présente : `/Users/morris/.config/sfia-studio-next/recette/workspaces/cursor`. Aucun secret lu. Aucun appel fournisseur.
+
+Entre `c664fdd9` et ce candidat : `package.json`, `package-lock.json` et les dossiers de schéma comparés ne changent pas. SDK `@cursor/sdk` 1.4.2. Aucune migration indiquée par ce diff. Version `0.0.0-dev`. Les dossiers Procura historiques ne sont pas réécrits.
+
+Le build isolé et son BUILD_ID sont produits après le commit technique et reportés dans le Review Pack. Ils ne changent pas le SHA du code. Le basculement n'est pas exécuté.
+
+Rollback préparé, non exécuté : conserver le worktree `c664fdd9` et le BUILD_ID `bSNjwhFFCJnGOdOop14uv` ; ne pas remplacer `.next` de ce worktree ; redémarrer 3200 seulement sous GO, avec la commande historique ; smoke `/login` sans nouvel envoi Cursor. Pas de rollback automatique des données.
+
+### 15.5 Campagne préparée
+
+S1 contrat. S2 run nominal LIVE, incluant l'observation terminale sans claim et l'absence de second envoi. S3 interruption après S2, mandat dédié. S4 erreurs et retours partiels. S5 reprise sans duplication. S6 Nora, combinable. Le GO REAL du 09/12 est consommé. Aucun dispatch dans ce cycle.
+
+La Roadmap distante reste antérieure à A1–A13. Elle n'est pas réécrite.
+
+**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED ; FINAL CANDIDATE SUBJECT TO REVIEW ; RECETTE DELIVERY PREPARATION ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RECETTE SWITCHOVER ; NO NEW REAL DISPATCH ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 4624e696..635086fe 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 11/12/2026 — finition graphique et préparation RECETTE, sans basculement
+
+Delivery de finition sur `fix/next-governed-realization`, base technique `22b41f95a7baad3770cf1f8643379cb20739af6e`, main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Version `0.0.0-dev`. Schéma inchangé par rapport à RECETTE `c664fdd9`. SDK `@cursor/sdk` 1.4.2. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA de cette note est le commit `fix(next): refine realization cockpit and prepare recette candidate`. RECETTE servie inchangée : port 3200, BUILD_ID `bSNjwhFFCJnGOdOop14uv`, processus 90663. Aucun basculement. Aucun dispatch réel. Le BUILD_ID du candidat préparé est celui du build isolé reporté dans le Review Pack, distinct du runtime actif.
+
 ## ÉTAT COURANT — 11/12/2026 — finalisation ciblée N05–N06, candidat DEV à publier

 Delivery de finalisation sur `fix/next-governed-realization`, base documentaire `2d617d9d135df936816604a22409bdfb3d7c0bb0`, main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Version technique `0.0.0-dev`. Schéma inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA du candidat est le commit `fix(next): finalize realization collection and cockpit`. RECETTE reste `c664fdd9eb7a8e8fc25da61b16bee6eb739e551a`, BUILD_ID `bSNjwhFFCJnGOdOop14uv`, port 3200. Aucun dispatch réel. Aucune PR, aucun merge. T1 collecte terminale sans claim, T2 faits d'observation sous verrou, UX1 à UX4. N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS. N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED. N05–N06 FINAL CANDIDATE SUBJECT TO REVIEW.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index 6f9d2231..3b2f2d7b 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement

+## Checkpoint — 11/12/2026 — finition graphique et matrice CA01–CA12 réalignée
+
+Les définitions du §8 de `suivi-macro-lot.md` priment. Le rattachement du checkpoint précédent, qui avait décalé plusieurs identifiants, est corrigé au §15 sans nouvelle preuve technique. CA04 et CA07 restent non éprouvés en LIVE. CA12 navigateur est observé en harness ; l'interaction cognitive LIVE reste ouverte. L'écart C4, qualification déterministe contre un oracle qui attend l'absence de D8, est antérieur à T1/T2 et réservé à N07. Il ne produit pas d'ADOPTED. Préparation RECETTE documentée, basculement non exécuté.
+
 ## Checkpoint — 11/12/2026 — finalisation ciblée T1, T2 et UX1–UX4

 La collecte terminale ne dépend plus du claim de dispatch. L'observation n'écrit que les faits nouveaux sur l'état relu. Le cockpit conserve sa structure : rafraîchissement par icône, statuts alignés, périmètre Git en lignes, synthèse opérationnelle contextualisée. Preuves de ce cycle : tests unitaires du lot, deux tests PostgreSQL de collecte et de concurrence, navigateur DEV desktop et 390 px. CA04, CA05 LIVE, CA07 LIVE et CA12 LIVE restent ouverts. La suite C4 historique qui attend l'absence de qualification D8 échoue déjà sur `2d617d9d` ; ce n'est pas une régression de cette finalisation. Pas de promotion RECETTE. Pas de réception N05 ou N06.
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index 8ef732db..2d4db77b 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -97,61 +97,79 @@ function statusTone(item: FollowupRestitution): "ready" | "partial" | "missing"
   return "ready";
 }

-function ActivityGlyph({ name }: { name: string }) {
-  const common = { width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", "aria-hidden": true as const };
-  if (name === "file-search" || name === "search") {
+function ActivityGlyph({ name, size = 16 }: { name: string; size?: number }) {
+  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", "aria-hidden": true as const };
+  if (name === "github") {
     return (
-      <svg {...common}><circle cx="7" cy="7" r="4.25" stroke="currentColor" strokeWidth="1.4" /><path d="M10.2 10.2 13 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
+      <svg {...common} viewBox="0 0 24 24" fill="currentColor">
+        <path d="M12 .5C5.73.5.7 5.53.7 11.8c0 4.99 3.24 9.22 7.73 10.71.57.1.77-.25.77-.55 0-.27-.01-.98-.02-1.93-3.15.68-3.81-1.52-3.81-1.52-.51-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.51-.29-5.16-1.26-5.16-5.59 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.99 0 0 .95-.3 3.11 1.16a10.8 10.8 0 0 1 5.66 0c2.16-1.46 3.11-1.16 3.11-1.16.61 1.56.23 2.71.11 2.99.72.79 1.16 1.8 1.16 3.03 0 4.34-2.65 5.3-5.18 5.58.41.35.77 1.04.77 2.1 0 1.52-.01 2.74-.01 3.11 0 .3.2.65.78.54A11.32 11.32 0 0 0 23.3 11.8C23.3 5.53 18.27.5 12 .5Z" />
+      </svg>
     );
   }
-  if (name === "file-plus" || name === "file-code") {
+  if (name === "git-fork") {
     return (
-      <svg {...common}><path d="M4 2.5h5l3 3V13.5H4v-11Z" stroke="currentColor" strokeWidth="1.4" /><path d="M9 2.5V6h3.2" stroke="currentColor" strokeWidth="1.4" /></svg>
+      <svg {...common}><circle cx="6" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.6" /><circle cx="18" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.6" /><circle cx="12" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.6" /><path d="M6 8.2v1.3A2.5 2.5 0 0 0 8.5 12h7A2.5 2.5 0 0 0 18 9.5V8.2M12 12v3.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
     );
   }
-  if (name === "flask") {
+  if (name === "git-commit") {
     return (
-      <svg {...common}><path d="M6.5 2.5h3M7.2 2.5v3.2L4.2 12a1.6 1.6 0 0 0 1.4 2.3h4.8A1.6 1.6 0 0 0 11.8 12L8.8 5.7V2.5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg>
+      <svg {...common}><circle cx="12" cy="12" r="2.4" stroke="currentColor" strokeWidth="1.6" /><path d="M3.5 12h6.1M14.4 12h6.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
     );
   }
-  if (name === "git-branch") {
+  if (name === "file-text") {
     return (
-      <svg {...common}><circle cx="4.5" cy="3.5" r="1.4" stroke="currentColor" strokeWidth="1.3" /><circle cx="4.5" cy="12.5" r="1.4" stroke="currentColor" strokeWidth="1.3" /><circle cx="11.5" cy="6.5" r="1.4" stroke="currentColor" strokeWidth="1.3" /><path d="M4.5 4.9v6.2M4.5 8.2c0-1 .8-1.7 1.8-1.7H10" stroke="currentColor" strokeWidth="1.3" /></svg>
+      <svg {...common}><path d="M14 3H7.5A1.5 1.5 0 0 0 6 4.5v15A1.5 1.5 0 0 0 7.5 21h9a1.5 1.5 0 0 0 1.5-1.5V7.5L14 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M14 3v4.5h4.5M9 12h6M9 16h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
     );
   }
-  if (name === "alert") {
+  if (name === "clipboard-list") {
     return (
-      <svg {...common}><circle cx="8" cy="8" r="5.25" stroke="currentColor" strokeWidth="1.4" /><path d="M8 5.2v3.4M8 11h.01" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
+      <svg {...common}><rect x="8" y="2.5" width="8" height="3.5" rx="1" stroke="currentColor" strokeWidth="1.6" /><path d="M9 4.2H7.2A1.5 1.5 0 0 0 5.7 5.7v13.1A1.5 1.5 0 0 0 7.2 20.3h9.6a1.5 1.5 0 0 0 1.5-1.5V5.7a1.5 1.5 0 0 0-1.5-1.5H15" stroke="currentColor" strokeWidth="1.6" /><path d="M9 11h.01M12 11h4M9 15.5h.01M12 15.5h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
     );
   }
-  if (name === "check") {
+  if (name === "chevron") {
+    return (
+      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M4.2 2.4 7.8 6 4.2 9.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
+    );
+  }
+  if (name === "file-search" || name === "search") {
+    return (
+      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="4.25" stroke="currentColor" strokeWidth="1.4" /><path d="M10.2 10.2 13 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
+    );
+  }
+  if (name === "file-plus" || name === "file-code") {
     return (
-      <svg {...common}><circle cx="8" cy="8" r="5.25" stroke="currentColor" strokeWidth="1.4" /><path d="M5.4 8.2 7.1 9.9 10.7 6.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
+      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 2.5h5l3 3V13.5H4v-11Z" stroke="currentColor" strokeWidth="1.4" /><path d="M9 2.5V6h3.2" stroke="currentColor" strokeWidth="1.4" /></svg>
     );
   }
-  if (name === "repository") {
+  if (name === "flask") {
     return (
-      <svg {...common}><path d="M8 2.2 13.2 5.1v5.8L8 13.8 2.8 10.9V5.1L8 2.2Z" stroke="currentColor" strokeWidth="1.3" /><circle cx="8" cy="8" r="1.5" fill="currentColor" /></svg>
+      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6.5 2.5h3M7.2 2.5v3.2L4.2 12a1.6 1.6 0 0 0 1.4 2.3h4.8A1.6 1.6 0 0 0 11.8 12L8.8 5.7V2.5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg>
     );
   }
-  if (name === "base") {
+  if (name === "git-branch") {
     return (
-      <svg {...common}><path d="M3 5.2 8 3l5 2.2L8 7.4 3 5.2Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /><path d="M3 8 8 10.2 13 8M3 10.8 8 13l5-2.2" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /></svg>
+      <svg {...common}><circle cx="6" cy="5" r="2.1" stroke="currentColor" strokeWidth="1.6" /><circle cx="6" cy="19" r="2.1" stroke="currentColor" strokeWidth="1.6" /><circle cx="18" cy="9" r="2.1" stroke="currentColor" strokeWidth="1.6" /><path d="M6 7.1v9.8M6 12.2c0-1.6 1.3-2.8 2.9-2.8H15.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
     );
   }
-  if (name === "commit") {
+  const legacy = { width: size, height: size, viewBox: "0 0 16 16", fill: "none", "aria-hidden": true as const };
+  if (name === "alert") {
+    return (
+      <svg {...legacy}><circle cx="8" cy="8" r="5.25" stroke="currentColor" strokeWidth="1.4" /><path d="M8 5.2v3.4M8 11h.01" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
+    );
+  }
+  if (name === "check") {
     return (
-      <svg {...common}><circle cx="8" cy="8" r="2.1" stroke="currentColor" strokeWidth="1.3" /><path d="M8 3.2v2.4M8 10.4v2.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
+      <svg {...legacy}><circle cx="8" cy="8" r="5.25" stroke="currentColor" strokeWidth="1.4" /><path d="M5.4 8.2 7.1 9.9 10.7 6.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
     );
   }
   if (name === "refresh") {
     return (
-      <svg {...common}><path d="M13 8a5 5 0 1 1-1.2-3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /><path d="M13 2.8V5.2H10.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
+      <svg {...legacy}><path d="M13 8a5 5 0 1 1-1.2-3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /><path d="M13 2.8V5.2H10.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
     );
   }
   if (name === "terminal") {
     return (
-      <svg {...common}><rect x="2.5" y="3.5" width="11" height="9" rx="1.4" stroke="currentColor" strokeWidth="1.4" /><path d="M5 6.5 7 8l-2 1.5M8.2 9.5H11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
+      <svg {...legacy}><rect x="2.5" y="3.5" width="11" height="9" rx="1.4" stroke="currentColor" strokeWidth="1.4" /><path d="M5 6.5 7 8l-2 1.5M8.2 9.5H11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
     );
   }
   return (
@@ -166,6 +184,15 @@ function phaseLabel(phase: string): string {
   return "Phase non établie";
 }

+function gitGroups(rows: ReturnType<typeof gitMandatePresentation>["rows"]) {
+  const repository = rows.filter((row) => row.icon === "repository");
+  const references = rows.filter((row) => row.icon !== "repository");
+  return [
+    repository.length > 0 ? { key: "repository", rows: repository } : null,
+    references.length > 0 ? { key: "references", rows: references } : null,
+  ].filter((group): group is { key: string; rows: typeof rows } => group !== null);
+}
+
 function shortRef(value: string | null, empty: string): string {
   if (!value) return empty;
   return value.length > 12 ? value.slice(0, 12) : value;
@@ -230,21 +257,34 @@ export function RealizationFollowup(props: Props) {
           </section>
           <section className="fig-followup-card" data-testid="followup-git">
             <h4>Périmètre Git</h4>
-            {gitReading.rows.map((row) => (
-              <p className="fig-followup-git-row" key={`${row.icon}-${row.title}`}>
-                <span className="fig-followup-glyph" data-icon={row.icon === "operations" ? "commit" : row.icon}>
-                  <ActivityGlyph name={row.icon === "operations" ? "commit" : row.icon} />
-                </span>
-                <span>
-                  <strong>{row.title}</strong>
-                  {row.detail ? <span>{row.detail}</span> : null}
-                </span>
-              </p>
+            {gitGroups(gitReading.rows).map((group, index, groups) => (
+              <div key={group.key}>
+                {index > 0 ? <hr className="fig-followup-git-rule" /> : null}
+                {group.rows.map((row) => {
+                  const glyph = row.icon === "repository" ? "github" : row.icon === "branch" ? "git-branch" : row.icon === "base" ? "git-fork" : "git-commit";
+                  const size = row.icon === "repository" ? 20 : 18;
+                  return (
+                    <p className="fig-followup-git-row" data-icon={row.icon} key={`${row.icon}-${row.title}`}>
+                      <span className="fig-followup-glyph" data-icon={glyph}>
+                        <ActivityGlyph name={glyph} size={size} />
+                      </span>
+                      <span>
+                        <strong>{row.title}</strong>
+                        {row.detail ? <span>{row.detail}</span> : null}
+                      </span>
+                    </p>
+                  );
+                })}
+                {index === groups.length - 1 ? <hr className="fig-followup-git-rule" /> : null}
+              </div>
             ))}
             {repositoryLine !== props.repository ? <p className="fig-followup-meta">{repositoryLine}</p> : null}
             {gitReading.alert ? <p className="fig-followup-alert" data-testid="followup-git-alert">{gitReading.alert}</p> : null}
             <details className="fig-followup-limits" data-testid="followup-limits">
-              <summary>Consulter les limites</summary>
+              <summary>
+                <span className="fig-followup-limit-chevron" aria-hidden="true"><ActivityGlyph name="chevron" /></span>
+                Consulter les limites
+              </summary>
               <p>{limitLine}</p>
             </details>
           </section>
@@ -365,12 +405,12 @@ export function RealizationFollowup(props: Props) {
               <ul className="fig-followup-restitutions" data-testid="followup-restitutions">
                 {props.restitutions.map((item) => {
                   const panel = item.key === "report" ? "report" : item.key;
-                  const icon = item.key === "report" ? "file-code" : item.key === "handoff" ? "file-search" : "git-branch";
+                  const icon = item.key === "report" ? "file-text" : item.key === "handoff" ? "clipboard-list" : "git-branch";
                   if (!item.consultable) {
                     return (
                       <li key={item.key}>
                         <div className="fig-followup-restitution-row" aria-disabled="true">
-                          <ActivityGlyph name={icon} />
+                          <span className="fig-followup-restitution-glyph"><ActivityGlyph name={icon} size={18} /></span>
                           <span className="fig-followup-restitution-copy">
                             <strong>{item.label}</strong>
                             <span>{item.description}</span>
@@ -390,7 +430,7 @@ export function RealizationFollowup(props: Props) {
                         aria-label={`${item.label}. ${item.description}. ${accessLabel(item)}`}
                         onClick={() => props.onPanel(panel)}
                       >
-                        <ActivityGlyph name={icon} />
+                        <span className="fig-followup-restitution-glyph"><ActivityGlyph name={icon} size={18} /></span>
                         <span className="fig-followup-restitution-copy">
                           <strong>{item.label}</strong>
                           <span>{item.description}</span>
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 13dbed24..955a21a2 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -7828,11 +7828,33 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
 .fig-followup-refresh:disabled { opacity: 0.55; cursor: default; }
 .fig-followup-refresh:focus-visible { outline: 2px solid #7477ed; outline-offset: 2px; }
 .fig-followup-glyph { color: #8ea0c0; display: inline-flex; margin-top: 2px; }
+.fig-followup-git-row[data-icon="repository"] { color: #a3acc2; }
+.fig-followup-git-row[data-icon="branch"],
+.fig-followup-git-row[data-icon="base"],
+.fig-followup-git-row[data-icon="operations"] { color: #959cf5; }
+.fig-followup-git-row .fig-followup-glyph { color: inherit; }
+.fig-followup-restitution-glyph { color: #959cf5; display: inline-flex; }
+.fig-followup-restitution-glyph svg { width: 18px; height: 18px; }
 .fig-followup-event[data-significant="true"] .fig-followup-glyph { color: #6cdbba; }
 .fig-followup-event-detail { display: block; color: #a3b0c7; font-style: normal; font-size: 12px; margin-top: 2px; }
 .fig-followup-alert { color: #e6ba76; }
-.fig-followup-limits { margin-top: 8px; color: #a3b0c7; }
-.fig-followup-limits summary { cursor: pointer; }
+.fig-followup-git-rule { border: 0; border-top: 1px solid #2b3850; margin: 12px 0 4px; }
+.fig-followup-limits { margin-top: 4px; color: #a3b0c7; }
+.fig-followup-limits summary {
+  display: flex;
+  align-items: center;
+  gap: 6px;
+  min-height: 32px;
+  cursor: pointer;
+  color: #959cf5;
+  font-size: 12px;
+  font-weight: 500;
+  list-style: none;
+}
+.fig-followup-limits summary::-webkit-details-marker { display: none; }
+.fig-followup-limits summary::marker { content: none; }
+.fig-followup-limit-chevron { display: inline-flex; color: #959cf5; }
+.fig-followup-limits[open] .fig-followup-limit-chevron { transform: rotate(90deg); }
 .fig-followup-restitution-row {
   width: 100%;
   display: grid;
@@ -7864,8 +7886,9 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
 .fig-followup-restitutions { list-style: none; margin: 8px 0 0; padding: 0; }
 .fig-followup-git-row {
   display: grid;
-  grid-template-columns: 18px minmax(0, 1fr);
+  grid-template-columns: 20px minmax(0, 1fr);
   gap: 8px;
+  align-items: start;
   margin: 10px 0 0;
 }
 .fig-followup-git-row strong { display: block; color: #f3f5ff; font-size: 13px; font-weight: 600; }

```

## Contrat visuel observé

Desktop terminé : marque GitHub 20 px grise, branche, fourche et commit 18 px lavande, deux séparateurs, lien 12 px. Limites ouvertes : chevron tourné, texte « Publication bornée · aucune PR ni merge ». Restitutions : document, liste, branche, statuts à droite. Synthèse et rafraîchissement inchangés. En cours : même périmètre, restitutions non collectées, synthèse « La réalisation est en cours. Prise en charge observée. » Largeur 390 : pas de débordement du document. L'avatar de compte peut recouvrir « Consulter le bilan » ; réserve de shell, hors de la carte Git.

Captures :

- `/var/folders/b9/5c00r70d7_l8kjth6vpfmn8m0000gn/T/cursor/screenshots/cockpit-final-desktop.png`
- `/var/folders/b9/5c00r70d7_l8kjth6vpfmn8m0000gn/T/cursor/screenshots/cockpit-limits-open-desktop.png`
- `/var/folders/b9/5c00r70d7_l8kjth6vpfmn8m0000gn/T/cursor/screenshots/cockpit-final-390.png`

## Matrice CA01–CA12

Les identifiants suivent le §8. Le rattachement du handoff `3fa644d3` est retiré.

| ID | Définition | Niveau | Réserve |
|---|---|---|---|
| CA01 | Contrat sans contradiction matérielle | Déterministe partiel | Nora LIVE non requalifié |
| CA02 | Mandat Git fidèle | Déterministe | Pas de permission LIVE nouvelle |
| CA03 | Version exacte transmise | Déterministe | Réception fournisseur distincte |
| CA04 | Parcours nominal LIVE | Non repris | GO du 09/12 consommé |
| CA05 | Suivi automatique et activité | Déterministe | Activité LIVE non éprouvée |
| CA06 | États et chronologie | Déterministe | Fraîcheur réelle ouverte |
| CA07 | Interruption réelle | Non éprouvée | Après S2, mandat dédié |
| CA08 | Échec et retours partiels | Déterministe | Complément REAL sous GO |
| CA09 | Reprise et idempotence | Déterministe | Reconcile LIVE sans claim inscrit en S2 |
| CA10 | Démarrage sans réécriture | Déterministe | Dossiers historiques non rejoués |
| CA11 | Restitutions et droits | Déterministe | Distinct de N07 |
| CA12 | Nora et cockpit | Navigateur scripté | Cognition LIVE ouverte |

## C4

Le test attend l'absence de qualification D8. Le pipeline insère une qualification déterministe. Échec déjà présent sur `2d617d9d`. Pas d'ADOPTED, pas de HumanDecision d'acceptation, pas de merge. Oracle non modifié. Sujet N07.

Les tests PostgreSQL T1/T2 appellent les fonctions directement. Ils ne sont pas rejoués dans ce cycle. Le parcours `reconcileCursorExecution` LIVE sans claim reste le scénario manuel S2. T1/T2 non rouverts.

## Tests exécutés dans ce cycle

- 22/22 unitaires de présentation, mandat et suivi, rejoués.
- Navigateur DEV 3100 : terminé, limites ouvertes, en cours, 390 px.
- Build de production isolé : succès après fourniture du DSN DEV déjà présent, sans l'imprimer.
- Non rejoués : 2/2 PostgreSQL T1/T2, 9/9 suivi et 6/6 destination du cycle précédent. Ils restent des résultats antérieurs.

## Manifeste de préparation RECETTE

- delivery_id : `2026-12-11-next-governed-realization-recette-prep`
- candidat : `5ab19bb0af61fccbb7aaf7fa71834be919083f83`
- base main : `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`
- arbre web : `2cb63f46ff2778c11b308e8c20e7d162eb209b6b`
- build : `61NmwndRLiTq0Cj7v3_Oi`
- artefact : `/tmp/sfia-candidate-build-5ab19bb0/projects/sfia-studio-next/web/.next`
- commande : worktree détaché au SHA, `npm run build` dans `projects/sfia-studio-next/web`, avec le DSN DEV déjà configuré pour satisfaire le garde de démarrage. Le premier essai sans DSN s'arrête sur `DATABASE_URL missing`, après compilation réussie.
- lane cible : RECETTE, `http://127.0.0.1:3200`, non basculée
- schéma : aucun diff de `package.json`, du lockfile ni des dossiers de schéma entre `c664fdd9` et ce candidat
- dataset à préserver : base RECETTE sur 5434, conteneur `sfia-next-recette-pg`
- modes attendus au futur démarrage : ceux déjà portés par l'environnement RECETTE, Nora LIVE, GitHub REAL, Cursor LIVE. Ne pas démarrer cet artefact avec l'environnement scripté DEV.
- runtime actuel conservé : processus 90663, `npm exec next start -H 127.0.0.1 -p 3200`, worktree `/Users/morris/Projects/sfia-wt-next-n05-integration`, SHA `c664fdd9`, BUILD_ID `bSNjwhFFCJnGOdOop14uv`
- DEV : processus 64071, worktree du candidat, port 3100, base sur 5433
- workspace Cursor RECETTE : `/Users/morris/.config/sfia-studio-next/recette/workspaces/cursor`, présent, non modifié
- basculement préparé, non exécuté : ne pas écraser `.next` du worktree `c664fdd9`. Sous GO seulement, arrêter 90663, démarrer le nouvel artefact avec l'environnement RECETTE existant, même hôte et même port. Smoke : `/login` répond, session réelle, données historiques lisibles, aucun dispatch Cursor.
- rollback préparé, non exécuté : relancer le worktree `c664fdd9` avec la même commande. BUILD_ID attendu au retour : `bSNjwhFFCJnGOdOop14uv`. Pas de restauration de données.
- décision encore requise : GO Morris de mise à disposition. Ce manifeste n'est pas ce GO.

## Contrôles manuels préparés

S1 contrat. S2 run nominal, y compris observation terminale sans claim et absence de second envoi. S3 interruption sous mandat dédié. S4 erreurs et retours partiels. S5 reprise. S6 Nora, combinable. Aucun dispatch dans ce cycle.

## Review Handoff

Source de ce fichier. Branche `sfia/review-handoff`. Fichier `sfia-review-handoff/latest-chatgpt-review.md`. Le SHA de publication est vérifié après le push et reporté dans le rapport Cursor.
