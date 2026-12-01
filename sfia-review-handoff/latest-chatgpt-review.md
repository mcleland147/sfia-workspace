# Review Pack FULL — Cycle C — parcours de réalisation

Date : 2026-12-01
Cycle : 8 — Delivery
Profil : Standard
Verdict proposé : REALIZATION UX JOURNEY COMPLETED — READY FOR MORRIS DEV REVIEW

## 1. Vérité Git

- Workspace : `/Users/morris/Projects/sfia-wt-next-ml5-20261123`
- Remote : `https://github.com/mcleland147/sfia-workspace.git`
- Branche : `sfia/next-ml5-integrated-delivery-20261123`
- HEAD initial : `cc9cc9205338a26d98ce76115986834043a0cb08`
- HEAD publié : `cb21d99305d398a19487d3af53bb83ec62efabf4`
- Arbre : `6e7f67f8e7ae5d66fdecc0e12142bae93747cbf5`
- Main : `997897fd7cf914771e7d08e8030dc7123fab7d25`
- Base documentaire : `ee20402aff8504f6b6e15024534842e2a485530d`
- Handoff d'entrée : `b1533ecf77d887c320e0eaa31d5873d55570b8cd`, blob `d302f0b0e09af246a15b0e83add632dfd62d428c`
- Commit intermédiaire du même delivery : `2c77721acc9d09d3533fe525b5987a930263065e`
- Distant produit vérifié : `cb21d99305d398a19487d3af53bb83ec62efabf4`

## 2. Sources lues

- Méthodologie v1.2, `ee20402`, sections 4 à 7.
- Conception v0.17, `ee20402`, §§5.15, 5.18 et 5.19.
- Suivi §7.11 localisé sur `ee20402`.
- Propriétaires : `RealizationFollowup.tsx`, `realization-followup.ts`, `CursorRealizationSurface.tsx`, `tokens.css`, `VisualReferenceFrame.tsx`, `visual-reference-fixtures.ts`, `SafeMarkdown.tsx` examiné sans modification.
- Template §9.1 depuis `main@997897fd`.

## 3. Corrections

- Les restrictions affichées au Pilote viennent des champs déjà persistés du contrat : conditions d'arrêt, limites de réversibilité, règle de dossier. Les diagnostics `live.limits` restent dans la trace. Le classement par expression régulière est retiré.
- Les neuf états restent une seule projection. STOP demandé n'a pas d'action de stop. La collecte n'apparaît que pour une fin, un arrêt confirmé ou un échec. Réconcilier reste l'action de l'observation incertaine.
- Le registre distingue le statut de version du statut de tentative. La tentative visible ouvre son suivi sans lancer d'effet.
- Le rapport original reste en lecture seule, avec retour à la tentative. Handoff et productions ne s'ouvrent que si leur accès courant est autorisé.
- 12.17 conserve ses rectangles : panneaux 1358×718, Situation 559×130, activité 683×191.

## 4. Fichiers

Aucun fichier nouveau.

Modifiés :

- `projects/sfia-studio-next/construction/delivery-history.md`
- `projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx`
- `projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx`
- `projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx`
- `projects/sfia-studio-next/web/src/components/figma/realization-followup.ts`
- `projects/sfia-studio-next/web/src/components/figma/tokens.css`
- `projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts`
- `projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts`

Diff stat : 8 fichiers, 189 insertions, 48 suppressions.

Empreinte du patch Git original : `f858b7336e463a3f9f9952e96f561b3d53e7c1494dc44c17d1ca96f7e1a58ee2`.
Neuf lignes de ce patch ont un espace final. La copie ci-dessous retire ces espaces. La commande de contrôle est :

```
git diff cc9cc9205338a26d98ce76115986834043a0cb08..cb21d99305d398a19487d3af53bb83ec62efabf4
```

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 2d312407..a6f7728d 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-12-01-ML5-REALIZATION-JOURNEY
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV only — parcours de réalisation du lot 2
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `cc9cc9205338a26d98ce76115986834043a0cb08`
+- **commit**: `fix(next): complete realization followup experience` — SHA exact consigné dans le Review Pack
+- **schema_revision**: inchangé, `031`. Aucune migration. SDK 1.4.2 inchangé.
+- **runtime**: qualification isolée sur `127.0.0.1:3110`, build `.next-e2e`, base fermée, mode scripté. DEV actualisé ensuite sur `127.0.0.1:3100`. RECETTE inchangée.
+- **scope**: une surface de suivi pour les neuf états, restrictions de mandat lues sur le contrat, diagnostics d'observation conservés dans la trace, accès Suivi depuis le registre, rapport en lecture seule. 12.17 conservée.
+- **reserves**: revue visuelle Morris ouverte. CR-C5-05 ouverte. Lot 2 non clos. ux004 hors surface. NO RELEASE.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-01-ML5-REALIZATION-FOLLOWUP

 - **date_local**: 2026-12-01 (Europe/Paris)
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 27f5ff60..9a3617ed 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -9,7 +9,7 @@
 import { useCallback, useEffect, useRef, useState } from "react";
 import { ContractViewer, type ContractViewerModel } from "./ContractViewer";
 import { RealizationFollowup } from "./RealizationFollowup";
-import { projectRealizationFollowup, terminalBound, type FollowupAction } from "./realization-followup";
+import { mandateRestrictionsFromContract, projectRealizationFollowup, terminalBound, type FollowupAction } from "./realization-followup";
 import type { FollowupProduction } from "./RealizationFollowup";
 import { D6ConfirmLaunch } from "./D6ConfirmLaunch";
 import {
@@ -992,6 +992,8 @@ export function CursorRealizationSurface(props: {
             stopObservedAt: followedAttempt.live.stopObservedAt,
             terminalStatus: followedAttempt.live.terminalStatus,
             observationState: followedAttempt.live.observationState,
+            operationalDiagnostics: followedAttempt.live.limits,
+            mandateRestrictions: mandateRestrictionsFromContract(contract?.body),
             limits: followedAttempt.live.limits,
             observations,
             preEffectResume: preEffectResumeOpen(followedAttempt),
@@ -1497,37 +1499,59 @@ export function CursorRealizationSurface(props: {
                                             {historical ? " · historique" : " · actuelle"}
                                           </span>
                                         </button>
-                                        <span className="fig-tree-status">{contractStatusLabel(c.status)}</span>
+                                        <span className="fig-tree-status" title="Statut de la version du contrat, distinct des tentatives">{contractStatusLabel(c.status)}</span>
                                       </div>
                                       {linked.length > 0 && attemptsOpen ? (
                                         <ul className="fig-tree-branch">
                                           {linked.map((attempt) => (
                                             <li key={attempt.attemptId} className="fig-tree-item">
-                                              <button
-                                                type="button"
+                                              <div
                                                 className={
                                                   selectedAttempt?.attemptId === attempt.attemptId
                                                     ? "fig-tree-row fig-tree-row-attempt is-selected"
                                                     : "fig-tree-row fig-tree-row-attempt"
                                                 }
-                                                data-testid={`attempt-row-${attempt.attemptId}`}
                                                 data-attempt-tone={attemptTone(attempt.status)}
-                                                onClick={() => {
-                                                  setSelectedAttempt(attempt);
-                                                  setSelectedContract(c);
-                                                  setInspection(false);
-                                                }}
                                               >
                                                 <span className={`fig-tree-bullet ${tone(attempt.status)}`} aria-hidden="true">•</span>
-                                                <span className="fig-tree-title">
-                                                  {attempt.plan.effectProviderMode === "SCRIPTED"
-                                                    ? "Qualification"
-                                                    : "Réalisation"}
+                                                <button
+                                                  type="button"
+                                                  className="fig-tree-select"
+                                                  data-testid={`attempt-row-${attempt.attemptId}`}
+                                                  onClick={() => {
+                                                    setSelectedAttempt(attempt);
+                                                    setSelectedContract(c);
+                                                    setInspection(false);
+                                                  }}
+                                                >
+                                                  <span className="fig-tree-title">
+                                                    {attempt.plan.effectProviderMode === "SCRIPTED"
+                                                      ? "Qualification"
+                                                      : "Réalisation"}
+                                                  </span>
+                                                </button>
+                                                <span className="fig-tree-attempt-aside">
+                                                  <span className={`fig-tree-status ${tone(attempt.status)}`} title="Statut de la tentative">
+                                                    {attemptStatusLabel(attempt.status)}
+                                                  </span>
+                                                  <button
+                                                    type="button"
+                                                    className="fig-followup-quiet"
+                                                    data-testid={`attempt-follow-${attempt.attemptId}`}
+                                                    onClick={() => {
+                                                      dismissedFollowupRef.current = null;
+                                                      setSelectedAttempt(attempt);
+                                                      setSelectedContract(c);
+                                                      setInspection(false);
+                                                      setFollowedAttemptId(attempt.attemptId);
+                                                      setFollowPanel("activity");
+                                                      onFollowupNavigation?.(attempt.attemptId, true);
+                                                    }}
+                                                  >
+                                                    Suivi
+                                                  </button>
                                                 </span>
-                                                <span className={`fig-tree-status ${tone(attempt.status)}`}>
-                                                  {attemptStatusLabel(attempt.status)}
-                                                </span>
-                                              </button>
+                                              </div>
                                             </li>
                                           ))}
                                         </ul>
@@ -1710,9 +1734,25 @@ export function CursorRealizationSurface(props: {
                         .filter((attempt) => attempt.plan.contractId === selectedContract.id)
                         .map((attempt) => (
                           <li key={attempt.attemptId}>
-                            {attempt.plan.effectProviderMode === "SCRIPTED" ? "Qualification" : "Réalisation"}
-                            {" · "}
-                            {attemptStatusLabel(attempt.status)}
+                            <button
+                              type="button"
+                              className="fig-tree-select"
+                              data-testid={`attempt-detail-follow-${attempt.attemptId}`}
+                              onClick={() => {
+                                dismissedFollowupRef.current = null;
+                                setSelectedAttempt(attempt);
+                                setSelectedContract(selectedContract);
+                                setInspection(false);
+                                setFollowedAttemptId(attempt.attemptId);
+                                setFollowPanel("activity");
+                                onFollowupNavigation?.(attempt.attemptId, true);
+                              }}
+                            >
+                              {attempt.plan.effectProviderMode === "SCRIPTED" ? "Qualification" : "Réalisation"}
+                              {" · "}
+                              {attemptStatusLabel(attempt.status)}
+                              {" · Suivi"}
+                            </button>
                           </li>
                         ))}
                     </ul>
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index 1b9e2391..c72a3818 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -2,8 +2,10 @@

 import { SafeMarkdown } from "@/components/SafeMarkdown";
 import {
+  followupCollects,
   formatFollowupTime,
   mandateRestrictionLine,
+  operationalDiagnosticsOf,
   projectFollowupEvents,
   projectRealizationFollowup,
   realizationDuration,
@@ -109,7 +111,10 @@ export function RealizationFollowup(props: Props) {
     : null;
   const attemptRef = shortRef(props.technical.attemptId, "1");
   const contractRef = shortRef(props.contractKey, "contrat");
-  const limitLine = mandateRestrictionLine(props.source.limits);
+  const limitLine = mandateRestrictionLine(props.source.mandateRestrictions);
+  const diagnostics = operationalDiagnosticsOf(props.source);
+  const handoffItem = props.restitutions.find((item) => item.key === "handoff");
+  const productionItem = props.restitutions.find((item) => item.key === "productions");
   const sameRepository = props.authorizedRepository && props.repository && props.authorizedRepository === props.repository;
   const repositoryLine = sameRepository
     ? props.repository
@@ -175,8 +180,8 @@ export function RealizationFollowup(props: Props) {
                 <summary>Texte original brut</summary>
                 <pre className="fig-followup-raw">{props.reportText ?? ""}</pre>
               </details>
-              <button type="button" className="fig-followup-quiet" onClick={() => props.onPanel("handoff")}>Ouvrir le Review Handoff Git</button>
-              <button type="button" className="fig-followup-quiet" onClick={() => props.onPanel("productions")}>Consulter les productions</button>
+              <button type="button" className="fig-followup-quiet" disabled={!handoffItem?.consultable} onClick={() => props.onPanel("handoff")}>Ouvrir le Review Handoff Git</button>
+              <button type="button" className="fig-followup-quiet" disabled={!productionItem?.consultable} onClick={() => props.onPanel("productions")}>Consulter les productions</button>
               <button type="button" className="fig-followup-button" data-testid="followup-report-back" onClick={() => props.onPanel("activity")}>Retour à la tentative</button>
             </div>
           ) : null}
@@ -275,7 +280,8 @@ export function RealizationFollowup(props: Props) {
                     <div><dt>Empreinte du rapport</dt><dd><code>{props.technical.fingerprint ?? "non établie"}</code></dd></div>
                     <div><dt>Commit du handoff</dt><dd><code>{props.handoffSha ?? "non établi"}</code></dd></div>
                     <div><dt>Référence du contrat</dt><dd><code>{props.contractKey}</code></dd></div>
-                    <div><dt>Limites</dt><dd>{props.source.limits?.join(" · ") || "non établies"}</dd></div>
+                    <div><dt>Restrictions de mandat</dt><dd>{limitLine}</dd></div>
+                    <div><dt>Diagnostics opérationnels</dt><dd>{diagnostics.join(" · ") || "aucun"}</dd></div>
                     <div><dt>Réserves</dt><dd>{view.reserves.join(" · ") || "aucune réserve enregistrée"}</dd></div>
                   </dl>
                 </details>
@@ -296,7 +302,9 @@ export function RealizationFollowup(props: Props) {
                 ) : null}
               </div>
               <div className="fig-followup-actions fig-followup-actions-secondary">
-                <button type="button" className="fig-followup-button" data-testid="followup-action-refresh" disabled={props.busy} onClick={() => props.onAction("refresh")}>Actualiser la collecte</button>
+                {followupCollects(view.kind) ? (
+                  <button type="button" className="fig-followup-button" data-testid="followup-action-refresh" disabled={props.busy} onClick={() => props.onAction("refresh")}>Actualiser la collecte</button>
+                ) : null}
                 <button type="button" className="fig-followup-button" data-testid="followup-results" onClick={props.onResults}>Voir les résultats</button>
               </div>
               <p className="fig-followup-observed">{view.reminder}</p>
diff --git a/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx b/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx
index 8c198cec..058aa08a 100644
--- a/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx
@@ -8,7 +8,7 @@ import { projectRealizationFollowup, type FollowupAction } from "./realization-f
 import {
   finishedReferenceIdentity,
   finishedReferenceRestitutions,
-  finishedReferenceSource,
+  referenceSource,
 } from "./visual-reference-fixtures";

 /**
@@ -16,7 +16,12 @@ import {
  * Callbacks record nothing and call nothing.
  */
 export function VisualReferenceFrame() {
-  const source = finishedReferenceSource();
+  const [state, setState] = useState("finished_available");
+  useEffect(() => {
+    const requested = new URLSearchParams(window.location.search).get("state");
+    if (requested) setState(requested);
+  }, []);
+  const source = referenceSource(state);
   const view = projectRealizationFollowup(source);
   const identity = finishedReferenceIdentity;
   const { setInfo } = useProjectSpace();
@@ -63,7 +68,7 @@ export function VisualReferenceFrame() {
         source={source}
         observations={source.observations ?? []}
         restitutions={finishedReferenceRestitutions()}
-        reportText={null}
+        reportText={"# Rapport original\n\nTexte illustratif du harness. Le rapport produit reste le texte reçu du SDK, en lecture seule."}
         reportReceivedAt={null}
         reportFingerprint={null}
         handoffText={null}
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts b/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
index fe15d4a5..f4a79af6 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
@@ -46,6 +46,11 @@ export type FollowupSource = {
   stopObservedAt?: string | null;
   terminalStatus?: string | null;
   observationState?: string | null;
+  /** Observation codes. They are never mandate restrictions. */
+  operationalDiagnostics?: string[] | null;
+  /** Texts already stored on the contract. Absent means none was stated. */
+  mandateRestrictions?: string[] | null;
+  /** @deprecated Operational diagnostics kept for existing callers. Not a mandate. */
   limits?: string[] | null;
   observations?: FollowupObservation[] | null;
   preEffectResume?: boolean;
@@ -330,23 +335,37 @@ export function realizationDuration(input: FollowupSource): string | null {
   return observedDuration(start, end);
 }

-/** Machine codes recorded during observation. They are not mandate restrictions. */
-export function isOperationalDiagnostic(value: string): boolean {
-  const trimmed = value.trim();
-  if (!trimmed) return false;
-  const head = trimmed.split(/[:\s—–-]/)[0] ?? trimmed;
-  if (/^[A-Z][A-Z0-9_]{2,}$/.test(head)) return true;
-  const token = trimmed.split(/\s/)[0] ?? trimmed;
-  return /^[A-Z][A-Z0-9]+(?:_[A-Za-z0-9.-]+)+$/.test(token);
+/** Contract texts already persisted. Observation codes are not accepted here. */
+export function mandateRestrictionsFromContract(body: {
+  stopConditions?: string[] | null;
+  reversibilityLimits?: string[] | null;
+  gitScope?: { restitutionFolderRule?: string | null } | null;
+} | null | undefined): string[] {
+  if (!body) return [];
+  const folder = body.gitScope?.restitutionFolderRule?.trim();
+  return [
+    ...(body.stopConditions ?? []),
+    ...(body.reversibilityLimits ?? []),
+    ...(folder ? [folder] : []),
+  ].map((item) => item.trim()).filter(Boolean);
 }

-/** Pilot-facing mandate limits. Operational diagnostics stay in the technical trace. */
-export function mandateRestrictionLine(limits: string[] | null | undefined): string {
-  const business = (limits ?? []).map((item) => item.trim()).filter((item) => item && !isOperationalDiagnostic(item));
+/** Pilot-facing mandate line. The list is selected by provenance, not by spelling. */
+export function mandateRestrictionLine(restrictions: string[] | null | undefined): string {
+  const business = (restrictions ?? []).map((item) => item.trim()).filter(Boolean);
   if (business.length === 0) return "Aucune restriction de mandat distincte des diagnostics opérationnels.";
   return business.join(" · ");
 }

+export function operationalDiagnosticsOf(input: Pick<FollowupSource, "operationalDiagnostics" | "limits">): string[] {
+  return (input.operationalDiagnostics ?? input.limits ?? []).map((item) => item.trim()).filter(Boolean);
+}
+
+/** Collection rereads the same attempt. It is not a launch, a stop, or a reconciliation. */
+export function followupCollects(kind: FollowupKind): boolean {
+  return kind === "finished_available" || kind === "finished_partial" || kind === "stopped" || kind === "failed";
+}
+
 export function significantFollowupEvent(event: FollowupEvent): boolean {
   return event.significant === true || /^(Fin du run|Échec du run|Rapport original reçu|Review Handoff collecté|Productions Git observées)/.test(event.summary);
 }
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index d7e4a8b9..f46bf8ad 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -7175,6 +7175,7 @@
 .fig-tree-row-contract { min-height: 52px; }
 .fig-tree-row-version,
 .fig-tree-row-attempt { min-height: 34px; align-items: center; }
+.fig-tree-attempt-aside { display: flex; align-items: center; gap: 10px; }
 .fig-tree-row-attempt { min-height: 29px; }
 .fig-tree-row.is-context,
 .fig-tree-row.is-selected { background: #242c4b; }
diff --git a/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts b/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
index 6518c021..44e9dbf0 100644
--- a/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
@@ -22,7 +22,8 @@ export function finishedReferenceSource(): FollowupSource {
     sdkAvailability: "received",
     handoffAvailability: "accessible",
     productionsAvailability: "publication_observed",
-    limits: ["Publication bornée · aucune PR ni merge"],
+    mandateRestrictions: ["Publication bornée · aucune PR ni merge"],
+    operationalDiagnostics: ["LIVE_SDK"],
     currentAccessAuthorized: true,
     observations: [
       {
@@ -79,6 +80,37 @@ export function finishedReferenceRestitutions(): FollowupRestitution[] {
   ];
 }

+/** Same component, one source per supervision state. Texts stay illustrative. */
+export function referenceSource(state: string | null | undefined): FollowupSource {
+  const finished = finishedReferenceSource();
+  if (!state || state === "finished_available" || state === "12.17") return finished;
+  if (state === "launch" || state === "12.06a") {
+    return { ...finished, status: "DISPATCHED", terminalStatus: null, runId: null, runObservedAt: null, terminalObservedAt: null, sendRequestedAt: "2026-12-01T08:42:02.000Z", sdkAvailability: "expected", handoffAvailability: "not_observed", productionsAvailability: "not_observed", observations: [], currentAccessAuthorized: false };
+  }
+  if (state === "running" || state === "12.06b") {
+    return { ...finished, status: "DISPATCHED", terminalStatus: null, runId: "run-horizon", runObservedAt: "2026-12-01T08:42:02.000Z", terminalObservedAt: null, sdkAvailability: "expected", handoffAvailability: "not_observed", productionsAvailability: "not_observed", observations: [{ observedAt: "2026-12-01T08:43:10.000Z", source: "SDK", kind: "activity", summary: "Prise en charge observée." }], currentAccessAuthorized: false };
+  }
+  if (state === "blocked" || state === "12.06c") {
+    return { ...finished, status: "DISPATCHED", terminalStatus: null, runId: "run-horizon", terminalObservedAt: null, observations: [{ observedAt: "2026-12-01T08:44:00.000Z", source: "SDK", kind: "blockage", summary: "Blocage constaté par la qualification." }], currentAccessAuthorized: false };
+  }
+  if (state === "stop_requested" || state === "12.06d") {
+    return { ...finished, status: "DISPATCHED", terminalStatus: null, runId: "run-horizon", stopRequestedAt: "2026-12-01T08:45:00.000Z", stopObservedAt: null, terminalObservedAt: null, observations: [], currentAccessAuthorized: false };
+  }
+  if (state === "confirm" || state === "12.07c") {
+    return { ...finished, status: "AMBIGUOUS", terminalStatus: "unknown", observationState: "unavailable", runId: "run-horizon", terminalObservedAt: null, observations: [], currentAccessAuthorized: false };
+  }
+  if (state === "finished_partial" || state === "12.18") {
+    return { ...finished, handoffAvailability: "not_received", currentAccessAuthorized: false };
+  }
+  if (state === "stopped" || state === "12.19") {
+    return { ...finished, status: "CANCELLED", terminalStatus: "cancelled", stopRequestedAt: "2026-12-01T08:50:00.000Z", stopObservedAt: "2026-12-01T08:51:00.000Z" };
+  }
+  if (state === "failed" || state === "12.20") {
+    return { ...finished, status: "FAILED", terminalStatus: "error", sdkAvailability: "received" };
+  }
+  return finished;
+}
+
 export const finishedReferenceIdentity = {
   projectName: "Projet Horizon",
   interventionCode: "INT-01",
diff --git a/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts b/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
index 2006a020..f467514d 100644
--- a/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
@@ -1,6 +1,6 @@
 import { describe, expect, it } from "vitest";
 import { createHash } from "node:crypto";
-import { isOperationalDiagnostic, mandateRestrictionLine, observedDuration, projectFollowupEvents, projectRealizationFollowup, realizationDuration, terminalBound } from "@/components/figma/realization-followup";
+import { followupCollects, mandateRestrictionLine, mandateRestrictionsFromContract, observedDuration, projectFollowupEvents, projectRealizationFollowup, realizationDuration, terminalBound } from "@/components/figma/realization-followup";
 import { validateSdkReportText, readHandoffIdentity } from "@/domains/execution/restitution-format";
 import { VALID_SDK_REPORT_EXAMPLE } from "@/domains/execution/restitution-format";

@@ -13,6 +13,27 @@ const base = {
 };

 describe("realization follow-up projection", () => {
+  it("keeps the nine supervision states and their applicable actions", () => {
+    const cases: Array<{ kind: string; action: string | null; input: Parameters<typeof projectRealizationFollowup>[0] }> = [
+      { kind: "launch", action: "stop", input: { ...base, sendRequestedAt: "t" } },
+      { kind: "running", action: "stop", input: { ...base, runId: "run-1" } },
+      { kind: "blocked", action: "stop", input: { ...base, runId: "run-1", observations: [{ kind: "blockage", summary: "blocage constaté" }] } },
+      { kind: "stop_requested", action: null, input: { ...base, runId: "run-1", stopRequestedAt: "t" } },
+      { kind: "confirm", action: "reconcile", input: { ...base, status: "AMBIGUOUS", observationState: "unavailable" } },
+      { kind: "finished_available", action: "report", input: { ...base, status: "COMPLETED", terminalStatus: "finished", sdkAvailability: "received", handoffAvailability: "accessible", productionsAvailability: "publication_observed", currentAccessAuthorized: true } },
+      { kind: "finished_partial", action: "refresh", input: { ...base, status: "COMPLETED", terminalStatus: "finished", sdkAvailability: "received" } },
+      { kind: "stopped", action: "refresh", input: { ...base, stopObservedAt: "t2", terminalStatus: "cancelled" } },
+      { kind: "failed", action: "refresh", input: { ...base, status: "FAILED", terminalStatus: "error" } },
+    ];
+    for (const item of cases) {
+      const view = projectRealizationFollowup(item.input);
+      expect(view.kind).toBe(item.kind);
+      expect(view.action).toBe(item.action);
+    }
+    expect(projectRealizationFollowup(cases[3].input).headline).toBe("Arrêt demandé");
+    expect(projectRealizationFollowup(cases[5].input).description).toContain("conformité reste à qualifier");
+  });
+
   it("keeps transmission distinct from observed handling", () => {
     expect(projectRealizationFollowup({ ...base, sendRequestedAt: "2026-11-30T17:00:00Z" }).kind).toBe("launch");
     expect(projectRealizationFollowup({ ...base, runId: "run-1", ackReceivedAt: "2026-11-30T17:01:00Z" }).kind).toBe("running");
@@ -73,12 +94,14 @@ describe("realization follow-up projection", () => {
     });
     expect(events[0]?.summary.startsWith("Fin du run")).toBe(true);
     expect(events.at(-1)?.summary).toBe("Ancien refus");
-    expect(mandateRestrictionLine(["LIVE_SDK", "DISPATCH_ACCEPTED_WITHOUT_WAIT", "Publication bornée"])).toBe("Publication bornée");
-    expect(mandateRestrictionLine(["LIVE_SDK"])).toBe("Aucune restriction de mandat distincte des diagnostics opérationnels.");
-    expect(isOperationalDiagnostic("OBSERVE_NO_API_KEY — rester DISPATCHED")).toBe(true);
-    expect(isOperationalDiagnostic("MODEL_composer-2.5")).toBe(true);
-    expect(isOperationalDiagnostic("WAIT_FAILED:Cannot wait on a detached running run")).toBe(true);
-    expect(mandateRestrictionLine(["LIVE_SDK", "MODEL_composer-2.5", "WAIT_FAILED:Cannot wait on a detached running run", "LAST_STATUS_running"])).toBe("Aucune restriction de mandat distincte des diagnostics opérationnels.");
+    expect(mandateRestrictionsFromContract({
+      stopConditions: ["Aucune publication au-delà du dépôt autorisé"],
+      reversibilityLimits: ["LIVE_SDK"],
+    })).toEqual(["Aucune publication au-delà du dépôt autorisé", "LIVE_SDK"]);
+    expect(mandateRestrictionLine(mandateRestrictionsFromContract({ stopConditions: ["Aucune publication au-delà du dépôt autorisé"] }))).toBe("Aucune publication au-delà du dépôt autorisé");
+    expect(mandateRestrictionLine([])).toBe("Aucune restriction de mandat distincte des diagnostics opérationnels.");
+    expect(followupCollects("running")).toBe(false);
+    expect(followupCollects("finished_partial")).toBe(true);
     const led = projectFollowupEvents({
       status: "COMPLETED",
       terminalStatus: "finished",
```

## 5. États

| État | Frame | Preuve |
| --- | --- | --- |
| Transmission | 12.06a | test unitaire, action STOP |
| En cours | 12.06b | test unitaire et navigateur isolé, STOP visible, collecte absente |
| Blocage | 12.06c | test unitaire |
| Arrêt demandé | 12.06d | test unitaire, aucune action de stop |
| Observation incertaine | 12.07c | test unitaire, action Réconcilier |
| Terminée | 12.17 | test, navigateur isolé et consultation Chantiers360 |
| Restitution partielle | 12.18 | test unitaire |
| Arrêt confirmé | 12.19 | test unitaire |
| Échec | 12.20 | test unitaire |
| Rapport | 12.21 | navigateur isolé, lecture seule et retour |
| Registre | 12.04 | consultation Chantiers360, bouton Suivi visible |

Les six états seulement couverts par test unitaire ne sont pas ouverts dans le navigateur. F2 n'est qualifié que sur les rectangles de 12.17 cités.

## 6. Validations

- `tests/unit/realization-followup.test.ts` : 8 tests passés.
- ESLint des fichiers touchés : aucun error. Avertissements préexistants conservés.
- `tsc --noEmit` : 16 diagnostics historiques, aucun nouveau.
- Build qualification `.next-e2e` `dqUOv7-Si20E1QSQR3YsQ`, mode scripté, base fermée.
- Build nominal `lWbzC2_NZjm0N90URjlcP`.
- `git diff --check` : propre.
- CI NOT RUN — BY MANDATE.
- ux004 n'est pas rejoué : il porte le portefeuille, pas ces surfaces.

## 7. Preuves

Archive fraîche : `.tmp-sfia-review/visual-comparison.zip`
SHA-256 : `ad5891e922defd658769a3b9f83b85a18e92188d331207e39aea24b61b8b9442`.
Viewport 1680×970, DPR 1. Paires identiques contrôlées par le vérificateur existant.

- Horizon 12.17 : `684cf1a504c5b9a1d3e80f2b201b40d4e00f14b61ad8c3c0372101d0bdd0ce8b`
- Horizon 12.06b : `47a8028a7657351b9ec5867ed0704961e0d9446171b4282cbbfdd0a0c3304af0`
- Horizon 12.21 : `c3a15d8865eb4f61134d5e993225b009bc14389a887051d6636d46b2ad1177b5`
- Chantiers360 registre : `0c15bc2732e8b4a76857e57027c38f4341251e5434060b5ae3936a371949f3be`
- Chantiers360 suivi : `fa4231c99fe9a8639a6400b5fed6f1dea60777b212c62451ebb9ff5ef4ecfefe`

## 8. Publication

- DEV : `http://127.0.0.1:3100`
- PID : 20764
- BUILD_ID : `lWbzC2_NZjm0N90URjlcP`
- Mode : `cursor=LIVE github=REAL lane=DEV`
- Route de qualification sur DEV : 404
- RECETTE : PID 68594, port 3200, inchangée
- Schéma 031 inchangé. SDK 1.4.2 inchangé. Version `0.0.0-dev`. NO RELEASE.
- Consultation sans reprise ni actualisation. Le rapport, la tentative, le contrat et la décision sont conservés.
- Le mandat affiché sur Chantiers360 est le texte persisté du contrat, pas les codes `LIVE_SDK`. Ces codes restent dans la trace.

## 9. Réserves

- F2 limité aux rectangles de 12.17. Pas de conformité globale.
- Six états de supervision sont prouvés par projection, pas par capture navigateur.
- Horizon est une fixture. DETERMINISTIC PROVEN n'est pas READY FOR REAL.
- Chantiers360 est une consultation historique. Aucun run LIVE nouveau.
- CR-C5-05 reste ouverte. Le lot 2 n'est pas accepté.
- ux004 et les captures non concluantes du cycle A restent des réserves hors de ces surfaces.
- Les sections de routage SFIA hors §9.1 n'ont pas été relues dans ce cycle.

## 10. Verdict

REALIZATION UX JOURNEY COMPLETED — READY FOR MORRIS DEV REVIEW.

MORRIS DEV VISUAL REVIEW PENDING.
LOT 1 NOT ACCEPTED. LOT 2 IN PROGRESS. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED.
NO RELEASE. NOT ADOPTED. CR-C5-05 ouverte.

## Instruction ChatGPT

Consulter le handoff canonique `sfia/review-handoff` : `sfia-review-handoff/latest-chatgpt-review.md`.
Vérifier le SHA et le blob, le diff depuis `cc9cc920`, la complétude, les états, le parcours, l'autorité, les tests et les preuves réellement présentes.
Distinguer le code distant, les preuves locales, la revue visuelle Morris et la qualification RECETTE.
Si le diff ou les modifications manquent, répondre REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING.
