# Review Pack — Finalisation UX et langage métier

Date : 29 novembre 2026, Europe/Paris.
Profil : Critical. Type 8, typologie EVOL.
Produit : `5254c2f07288a73c2028c7dc9cc1d082539fcd1e`
Parent : `de3f7d32070331891c999fc0179824966e0eccf3`
Tree : `e224a4a4b79ef76b975555f7ffe449462d3cd74a`
Branche : `sfia/next-ml5-integrated-delivery-20261123`
Build servi : `0PA57cbSYK-39OIEIJBMm`
Processus DEV : 20300, port 3100, mode SCRIPTED par surcharge.
RECETTE : processus 68594, port 3200, non touchée.
Schéma : `031_realization_continuity_operations`. Version `0.0.0-dev`. NO RELEASE.

## Git Truth

HEAD de départ local et distant : `de3f7d32`. Aucun fichier suivi modifié avant ce cycle. Publication fast-forward `de3f7d32..5254c2f0`. Aucune PR. Aucun run sur le commit. CI NOT RUN — BY MANDATE.

## Arborescence

Intervention, puis contrat logique, puis version. Sur le projet historique : 2 interventions, 3 contrats, 4 versions. La version actuelle et la version historique sont distinguées. La version historique n'offre pas Exécuter.

## Visionneuse

La visionneuse partagée affiche les quatre engagements, les six volets, les listes canoniques lorsqu'elles existent, l'instruction exacte et les détails de traçabilité. Le contenu du contrat n'est pas réécrit.

## Reprise

Si la qualification change après la préparation, la tentative passe à `REQUIRES_REQUALIFICATION` sans décision humaine et sans envoi. Une nouvelle préparation sous la qualification courante est alors possible. Fermer la consultation libère la préparation de la même façon, toujours sans refus humain. Preuve PostgreSQL : 6 tests d'autorité, dont ces deux parcours, et 30 tests de continuité et de dispatch. Le clic navigateur de ce cas n'a pas été refait sur un second contrat.

## Langage

Les statuts principaux deviennent « En préparation », « Prêt à réaliser », « En attente de votre décision », « Réalisation refusée », « Réalisation terminée ». Le sas dit « Lancer cette réalisation ? » et signale la simulation. L'empreinte reste dans les détails.

## Figma

Viewport CSS : 1680 × 970. PNG capturés : 2918 × 1642. Rectangle des engagements : x 781, y 324, largeur 818, hauteur 205. La borne de 2 CSS px n'est pas établie. Les captures distinctes de ce build couvrent la conversation, l'arborescence, l'inspection actuelle et la version historique. Le sas, le 50/50 Travail et le contrat bloqué seul n'ont pas de nouvelle capture.

## Anti-stub

created files full content : yes
modified sections complete : yes
useful diff included : yes
synthesis only : no
review pack verdict : complete

Les diffs utiles suivent. Les PNG ne sont pas reproduits.


## Diffs utiles

diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index 538661e7..829b627f 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Pré-analyse des écarts : cognition transverse de Nora et réalisation Cursor

+> **Finalisation UX — 29 novembre 2026.** L'arborescence présente l'intervention, le contrat logique et la version. Une préparation dont la qualification a changé passe à `REQUIRES_REQUALIFICATION` sans décision humaine, puis une nouvelle préparation est possible. Les libellés du parcours sont métier. Les enums et les empreintes ne changent pas.
+
 > **Cycle 3 — 29 novembre 2026.** La préparation enregistre `qualificationRef`, empreinte de la qualification inspectée, dans le plan existant. L'autorisation compare cette référence à la qualification relue. Si elle a changé, aucun Oui n'est enregistré. Le claim et le recontrôle avant fournisseur font la même comparaison. Le navigateur transmet la référence affichée ; le serveur ne la prend pas pour une autorité.

 > **Régularisation finale du 29 novembre 2026.** READY relit la révision cognitive sous le verrou d'écriture. Après claim, la qualification comparée au mandat est celle relue, pas le snapshot d'avant la réservation. Un refus avant appel n'est pas une exécution.


diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 3365b2bd..6527adb4 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,15 @@
+## delivery_id: DELIV-2026-11-29-ML5-REALIZATION-LANGUAGE-UX-DEV
+
+- **date_local**: 2026-11-29 (Europe/Paris)
+- **lane**: DEV only — finalisation UX et langage métier du cycle 3
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `de3f7d32070331891c999fc0179824966e0eccf3`
+- **commit**: `fix(next): complete realization experience and business language` — SHA exact consigné dans le Review Pack
+- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration.
+- **runtime**: DEV `127.0.0.1:3100`, build `0PA57cbSYK-39OIEIJBMm`. Cursor SCRIPTED par surcharge de processus. Racine `/tmp/sfia-next-contract-qualification-ws`. `.env.local` non modifié. RECETTE inchangée.
+- **scope**: arborescence intervention, contrat logique et version ; visionneuse des données canoniques ; reprise d'une préparation dont la qualification a changé, sans décision humaine fictive ; libellés métier du parcours
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée
+
 ## delivery_id: DELIV-2026-11-29-ML5-CONTRACT-INSPECTION-UX-DEV

 - **date_local**: 2026-11-29 (Europe/Paris)


diff --git a/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md
index 203f2a66..ecdc6e08 100644
--- a/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md
+++ b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md
@@ -1,20 +1,32 @@
-# Comparaison runtime — cycle 3
+# Comparaison runtime — finalisation UX

-Build servi : `EPAvkLkLw77H9RdhzhQ0k`. Viewport demandé : 1680 × 970. Projet fictif `proj_94c48d63-7490-43a1-aa5d-0b516820eda5`.
+Build servi : `0PA57cbSYK-39OIEIJBMm`.
+Viewport CSS mesuré dans la page : 1680 × 970, `devicePixelRatio` 1.
+PNG produits par l'outil de capture : 2918 × 1642. Ces dimensions ne sont pas celles des frames Figma 1680 × 970. Aucune conformité F2 n'est déduite de ce rapport d'échelle.

-## Captures
+Projet historique relu, non modifié : `proj_94c48d63-7490-43a1-aa5d-0b516820eda5`.

-| État | Frame | Capture | SHA-256 |
+## Captures de ce build
+
+| État | Frame | Fichier | SHA-256 |
 |---|---|---|---|
-| Version historique, lecture seule | 12.15 `1517:1173` | `runtime/12.15-historical.png` | `dac2b7a4382ceefa7ce9faf4ab44b99ea33330cb431de4c10a07ce2eea72127a` |
-| Sas Oui/Non | 12.03 `1211:676` | `runtime/12.03-d6.png` | `431a7de19832946fcada58a1e583aeab96b0930b7f0e0c624423f505078f7377` |
+| Conversation Nora | 12.01 `1210:233` | `runtime/12.01-nora.png` | `08b0210a2090f3db52f58e47a5f3b0262737b6b10492d188157bcc5049e37dda` |
+| Arborescence | 12.04 `1211:277` | `runtime/12.04-tree.png` | `22e735db453db50b964501e1375f49f84397c0504980368e4eb6cf8064c0aa18` |
+| Inspection version actuelle | 12.05 `1211:424` | `runtime/12.05-inspection.png` | `a3cfb36f0e616743dd35fdd8eaa43b3bf0122f7bb3ac65d3b3d0239f299dae25` |
+| Version historique | 12.15 `1517:1173` | `runtime/12.15-historical.png` | `a25e471d2e8923e9bb87170b850ad298cec653f8ec02ee5c72dfda77887a304e` |
+
+Rectangle des quatre engagements, version actuelle, CSS px : x 781, y 324, largeur 818, hauteur 205. Cette mesure n'a pas été rapprochée d'un rectangle natif Figma à 2 CSS px.
+
+## Ce qui est visible
+
+L'arborescence affiche 2 interventions, 3 contrats et 4 versions. Chaque contrat logique regroupe ses versions. La version 2 est « actuelle · Prêt à réaliser ». La version 1 du même contrat est « historique · En préparation » et n'a pas d'action Exécuter. Les quatre engagements et les six volets sont présents. L'empreinte reste dans les détails de traçabilité.

-## Ce qui correspond
+## Delta éditorial

-La surface Exécution montre deux interventions, trois contrats et quatre versions. Le contrat V1 historique affiche les quatre engagements, les six volets fermés et l'absence d'exécution. Le sas affiche le contrat V2, l'empreinte `589a04ec3f0c0b1f` et la qualification `9e77f24d7808f85d`, avec Annuler, Non et Oui.
+Les libellés Figma techniques (READY, D6, SDK, empreinte en lecture principale) sont remplacés par le langage métier demandé. Cette différence de texte est voulue. Elle n'est pas comptée comme un défaut de fidélité. Elle peut déplacer les rectangles.

-## Limite F2
+## États non établis par une capture distincte

-Les frames Figma sont des compositions de page. Le runtime conserve le shell Studio existant et les données réelles du projet. Les rectangles stables de la visionneuse n'ont pas été réduits à un écart mesuré inférieur ou égal à 2 CSS px sur l'ensemble de la frame. Cette comparaison ne vaut pas une conformité F2 globale des 16 états.
+Le sas d'autorisation, l'inspection 50/50 depuis Travail, le contrat bloqué seul et l'instruction développée n'ont pas de PNG distinct sur ce build. L'ouverture de l'instruction n'a pas changé l'image visible. Le sas n'a pas été rouvert sur le contrat déjà réalisé, pour ne pas créer une seconde réalisation.

-Les états 12.06 à 12.13 restent hors construction de ce cycle.
+La borne F2 de 2 CSS px sur les rectangles stables de la frame entière n'est pas établie.



# binaire projects/sfia-studio-next/construction/evidence/realization-contract-ux/runtime/12.01-nora.png


# binaire projects/sfia-studio-next/construction/evidence/realization-contract-ux/runtime/12.04-tree.png


# binaire projects/sfia-studio-next/construction/evidence/realization-contract-ux/runtime/12.05-inspection.png


# binaire projects/sfia-studio-next/construction/evidence/realization-contract-ux/runtime/12.15-historical.png

diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/release/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/release/route.ts
new file mode 100644
index 00000000..ac946937
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/release/route.ts
@@ -0,0 +1,24 @@
+import { NextResponse } from "next/server";
+import { releasePreparedCursorAttempt } from "@/domains/execution/cursor-attempt-service";
+import { requireStudioSession } from "@/domains/identity/session";
+import { studioErrorResponse } from "@/lib/http-errors";
+
+/** Closes a consultation. No human decision is recorded. */
+export async function POST(
+  _req: Request,
+  ctx: { params: Promise<{ projectId: string; attemptId: string }> },
+) {
+  try {
+    const session = await requireStudioSession();
+    const { projectId, attemptId } = await ctx.params;
+    const result = await releasePreparedCursorAttempt({
+      pilotId: session.pilotId,
+      projectId,
+      attemptId,
+    });
+    return NextResponse.json(result);
+  } catch (e) {
+    const mapped = studioErrorResponse(e);
+    return NextResponse.json(mapped.body, { status: mapped.status });
+  }
+}


diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index fb3ba0fa..f9b5c0cc 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -9,6 +9,10 @@ import { CursorRealizationSurface } from "@/components/figma/CursorRealizationSu
 import { TravailViewer, type TravailViewerResource } from "@/components/figma/TravailViewer";
 import { ContractViewer, type ContractViewerModel } from "@/components/figma/ContractViewer";
 import { D6ConfirmLaunch } from "@/components/figma/D6ConfirmLaunch";
+import {
+  authorizationOutcome,
+  pilotRealizationMessage,
+} from "@/components/figma/realization-presentation";
 import {
   mergeDraftWithDossierAttachment,
   type DossierComposerAttachment,
@@ -1065,8 +1069,15 @@ export default function ProjectPage() {
                 instructionText: string;
                 risks: string[];
                 exclusions: string[];
+                acceptance?: ContractViewerModel["acceptance"];
+                executor?: ContractViewerModel["executor"];
+                stopConditions?: string[];
+                reversibilityLimits?: string[];
+                gitScope?: ContractViewerModel["gitScope"];
               }
             : never;
+          readiness?: { blockedReasons?: string[] } | null;
+          supersedesContractId?: string | null;
         }>;
       };
       const row = (j.contracts ?? []).find((c) => c.id === contractId);
@@ -1101,6 +1112,13 @@ export default function ProjectPage() {
         instructionText: row.body.instructionText,
         risks: row.body.risks ?? [],
         exclusions: row.body.exclusions ?? [],
+        acceptance: row.body.acceptance,
+        executor: row.body.executor,
+        stopConditions: row.body.stopConditions,
+        reversibilityLimits: row.body.reversibilityLimits,
+        gitScope: row.body.gitScope,
+        blockedReasons: row.readiness?.blockedReasons,
+        supersedesContractId: row.supersedesContractId,
       });
     } catch {
       setStatus("Impossible d'ouvrir le contrat dans Travail");
@@ -1132,7 +1150,7 @@ export default function ProjectPage() {
         message?: string;
       };
       if (!res.ok || !j.attemptId) {
-        setStatus(j.message ?? j.error ?? "Préparation refusée");
+        setStatus(pilotRealizationMessage(j.message ?? j.error));
         return;
       }
       setTravailD6AttemptId(j.attemptId);
@@ -1165,14 +1183,15 @@ export default function ProjectPage() {
         dispatch?: { status?: string; message?: string; error?: string };
       };
       if (!auth.ok) {
-        setStatus(aj.message ?? aj.error ?? "Autorisation refusée");
+        setStatus(pilotRealizationMessage(aj.message ?? aj.error));
         setTravailD6AttemptId(null);
         return;
       }
       setStatus(
-        aj.dispatch?.status
-          ? `D6 Oui (Travail) — décision ${aj.decisionId ?? "—"} — ${aj.dispatch.status}`
-          : `D6 Oui (Travail) — décision ${aj.decisionId ?? "—"}`,
+        authorizationOutcome({
+          simulated: true,
+          completed: aj.dispatch?.status === "COMPLETED",
+        }),
       );
       setTravailD6AttemptId(null);
       selectSurface("execution");
@@ -1209,8 +1228,8 @@ export default function ProjectPage() {
       };
       setStatus(
         auth.ok
-          ? `Refus D6 (Travail) ${aj.status ?? "CANCELLED"} — ${aj.decisionId ?? "—"} — aucun dispatch`
-          : aj.message ?? aj.error ?? "Refus D6 non enregistré",
+          ? authorizationOutcome({ refused: true })
+          : pilotRealizationMessage(aj.message ?? aj.error),
       );
       setTravailD6AttemptId(null);
     } finally {
@@ -4094,12 +4113,21 @@ export default function ProjectPage() {
             fingerprint={contractViewer.fingerprint}
             qualificationRef={contractViewer.qualificationRef}
             title={contractViewer.title}
+            expectedResult={contractViewer.engagements.expectedResult}
+            simulated
             busy={travailD6Busy}
             onYes={() => void confirmTravailD6Yes()}
             onNo={() => void confirmTravailD6No()}
             onCancel={() => {
+              const attemptId = travailD6AttemptId;
               setTravailD6AttemptId(null);
-              setStatus("Dialogue D6 annulé (Travail) — aucun acte");
+              setStatus("La consultation est fermée. Aucune décision n'a été enregistrée.");
+              if (attemptId) {
+                void fetch(
+                  `/api/projects/${params.projectId}/realization/attempts/${attemptId}/release`,
+                  { method: "POST" },
+                );
+              }
             }}
           />
         ) : null}


diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index 4c63ef8c..e36773c5 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -7,6 +7,11 @@
  */

 import { useState } from "react";
+import {
+  blockedReasonLabel,
+  contractStatusLabel,
+  gitScopeLabel,
+} from "./realization-presentation";

 export type ContractViewerModel = {
   contractId: string;
@@ -14,8 +19,9 @@ export type ContractViewerModel = {
   version: number;
   fingerprint: string;
   title: string;
-  /** DRAFT | READY | … — D6 only when READY */
+  /** DRAFT | READY | … — authorization only when READY */
   status?: string;
+  historical?: boolean;
   /** Server reference of the qualification shown with this version. */
   qualificationRef?: string;
   engagements: {
@@ -35,20 +41,49 @@ export type ContractViewerModel = {
   instructionText: string;
   risks: string[];
   exclusions: string[];
+  acceptance?: { criteria: string[]; expectedProofs: string[] };
+  executor?: { capabilities: string[]; permissionsNeeded: string[] };
+  stopConditions?: string[];
+  reversibilityLimits?: string[];
+  gitScope?: {
+    required: boolean;
+    determinantUnknown?: boolean;
+    repositoryFullName?: string | null;
+  } | null;
+  blockedReasons?: string[];
+  supersedesContractId?: string | null;
 };

 const VOLET_META: Array<{
   key: keyof ContractViewerModel["volets"];
   label: string;
 }> = [
-  { key: "mission", label: "1 · Mission et résultats" },
-  { key: "perimeter", label: "2 · Périmètre et effets" },
-  { key: "capabilitiesAuthority", label: "3 · Cursor, outils et autorité" },
-  { key: "stopConditions", label: "4 · Limites, STOP et réversibilité" },
-  { key: "proofsSources", label: "5 · Tests, Git, handoff et preuves" },
-  { key: "integrity", label: "6 · Version et transmission exacte" },
+  { key: "mission", label: "1 · Mission et résultat attendu" },
+  { key: "perimeter", label: "2 · Périmètre et exclusions" },
+  { key: "capabilitiesAuthority", label: "3 · Outils, capacités et permissions" },
+  { key: "stopConditions", label: "4 · Conditions d'arrêt et limites" },
+  { key: "proofsSources", label: "5 · Critères, preuves et dépôt" },
+  { key: "integrity", label: "6 · Version et filiation" },
 ];

+function Lines(props: { title: string; items: string[] | undefined; empty: string; testId: string }) {
+  const items = (props.items ?? []).map((item) => item.trim()).filter(Boolean);
+  return (
+    <div data-testid={props.testId}>
+      <p className="fig-cv-engagement-label">{props.title}</p>
+      {items.length === 0 ? (
+        <p>{props.empty}</p>
+      ) : (
+        <ul>
+          {items.map((item) => (
+            <li key={item}>{item}</li>
+          ))}
+        </ul>
+      )}
+    </div>
+  );
+}
+
 export function ContractViewer(props: {
   contract: ContractViewerModel;
   instructionExpanded: boolean;
@@ -88,9 +123,19 @@ export function ContractViewer(props: {
         </h2>
         <p className="fig-cv-meta" data-testid="contract-viewer-identity">
           Version {c.version}
-          {c.status ? ` · ${c.status}` : ""} · {c.contractKey} · Cursor SDK ·
-          mandat distinct
+          {c.historical ? " · version conservée" : " · version actuelle"}
+          {c.status ? ` · ${contractStatusLabel(c.status)}` : ""}
         </p>
+        {c.blockedReasons && c.blockedReasons.length > 0 ? (
+          <div data-testid="contract-diagnostics">
+            <p>Ce contrat ne peut pas encore être réalisé.</p>
+            <ul>
+              {c.blockedReasons.map((reason) => (
+                <li key={reason}>{blockedReasonLabel(reason)}</li>
+              ))}
+            </ul>
+          </div>
+        ) : null}
       </header>

       <section
@@ -148,17 +193,78 @@ export function ContractViewer(props: {
               </button>
               {open ? (
                 <div className="fig-cv-volet-body">
-                  <p>{body || "Contenu non renseigné."}</p>
-                  {v.key === "integrity" ? (
-                    <p className="fig-cv-meta">
-                      Empreinte : {c.fingerprint}
-                    </p>
+                  <p>{body || "Cette rubrique n'est pas encore établie."}</p>
+                  {v.key === "perimeter" ? (
+                    <Lines
+                      title="Exclusions"
+                      items={c.exclusions}
+                      empty="Aucune exclusion n'est indiquée."
+                      testId="contract-exclusions"
+                    />
+                  ) : null}
+                  {v.key === "capabilitiesAuthority" ? (
+                    <>
+                      <Lines
+                        title="Capacités nécessaires"
+                        items={c.executor?.capabilities}
+                        empty="Aucune capacité nécessaire n'est indiquée."
+                        testId="contract-capabilities"
+                      />
+                      <Lines
+                        title="Permissions nécessaires"
+                        items={c.executor?.permissionsNeeded}
+                        empty="Aucune permission nécessaire n'est indiquée."
+                        testId="contract-permissions"
+                      />
+                      <p data-testid="contract-permissions-granted">
+                        Permissions accordées : non indiquées dans ce contrat.
+                      </p>
+                    </>
+                  ) : null}
+                  {v.key === "stopConditions" ? (
+                    <>
+                      <Lines
+                        title="Conditions d'arrêt"
+                        items={c.stopConditions}
+                        empty="Aucune condition d'arrêt n'est indiquée."
+                        testId="contract-stop"
+                      />
+                      <Lines
+                        title="Risques"
+                        items={c.risks}
+                        empty="Aucun risque n'est indiqué."
+                        testId="contract-risks"
+                      />
+                      <Lines
+                        title="Limites de réversibilité"
+                        items={c.reversibilityLimits}
+                        empty="Aucune limite de réversibilité n'est indiquée."
+                        testId="contract-reversibility"
+                      />
+                    </>
                   ) : null}
-                  {v.key === "stopConditions" &&
-                  (c.risks.length > 0 || c.exclusions.length > 0) ? (
-                    <p className="fig-cv-meta" data-testid="contract-risks">
-                      Risques : {c.risks.join("; ") || "—"} · Exclusions :{" "}
-                      {c.exclusions.join("; ") || "—"}
+                  {v.key === "proofsSources" ? (
+                    <>
+                      <Lines
+                        title="Critères d'acceptation"
+                        items={c.acceptance?.criteria}
+                        empty="Aucun critère d'acceptation n'est indiqué."
+                        testId="contract-criteria"
+                      />
+                      <Lines
+                        title="Preuves attendues"
+                        items={c.acceptance?.expectedProofs}
+                        empty="Aucune preuve attendue n'est indiquée."
+                        testId="contract-proofs"
+                      />
+                      <p data-testid="contract-git">{gitScopeLabel(c.gitScope)}</p>
+                    </>
+                  ) : null}
+                  {v.key === "integrity" ? (
+                    <p data-testid="contract-filiation">
+                      {c.supersedesContractId
+                        ? "Cette version succède à une version précédente du même contrat."
+                        : "Cette version n'indique pas de version précédente."}
                     </p>
                   ) : null}
                 </div>
@@ -178,8 +284,7 @@ export function ContractViewer(props: {
           data-testid="contract-instruction-toggle"
           onClick={props.onToggleInstruction}
         >
-          INSTRUCTION EXACTE V{c.version}&nbsp;&nbsp;/&nbsp;&nbsp;LIRE LE TEXTE
-          INTÉGRAL →
+          Lire l&apos;instruction exacte de la version {c.version}
         </button>
         {props.instructionExpanded ? (
           <pre
@@ -190,8 +295,7 @@ export function ContractViewer(props: {
           </pre>
         ) : (
           <p data-testid="contract-instruction-preview" className="fig-cv-meta">
-            Aperçu non contractuel · consulter le texte complet avant
-            autorisation.
+            Aperçu. L&apos;instruction exacte reste le texte autorisé.
             {c.instructionText
               ? ` ${c.instructionText.slice(0, 160)}${
                   c.instructionText.length > 160 ? "…" : ""
@@ -202,9 +306,13 @@ export function ContractViewer(props: {
       </section>

       <footer className="fig-cv-footer">
-        <p className="fig-cv-meta">
-          Version v{c.version} · empreinte {c.fingerprint.slice(0, 16)}…
-        </p>
+        <details data-testid="contract-trace">
+          <summary>Détails de traçabilité</summary>
+          <p>Version {c.version}</p>
+          <p>Empreinte {c.fingerprint}</p>
+          {c.qualificationRef ? <p>Référence de qualification {c.qualificationRef}</p> : null}
+          <p>Identité {c.contractKey}</p>
+        </details>
         <div className="fig-cv-footer-actions">
           <button
             type="button"


diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 130d016c..55614ad0 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -9,6 +9,14 @@
 import { useCallback, useEffect, useRef, useState } from "react";
 import { ContractViewer, type ContractViewerModel } from "./ContractViewer";
 import { D6ConfirmLaunch } from "./D6ConfirmLaunch";
+import {
+  attemptActivityLabel,
+  attemptStatusLabel,
+  authorizationOutcome,
+  contractStatusLabel,
+  pilotRealizationMessage,
+  terminalLabel,
+} from "./realization-presentation";
 import {
   RealizationBilan,
   type BilanDossierStructured,
@@ -29,6 +37,7 @@ type AttemptRow = {
     agentId?: string | null;
     runId?: string | null;
     limits?: string[];
+    restitutionHandoffId?: string | null;
   };
   plan: {
     contractId: string;
@@ -55,7 +64,14 @@ type ContractRow = {
     instructionText: string;
     risks: string[];
     exclusions: string[];
+    acceptance?: ContractViewerModel["acceptance"];
+    executor?: ContractViewerModel["executor"];
+    stopConditions?: string[];
+    reversibilityLimits?: string[];
+    gitScope?: ContractViewerModel["gitScope"];
   };
+  readiness?: { blockedReasons?: string[] } | null;
+  supersedesContractId?: string | null;
 };

 export function CursorRealizationSurface(props: {
@@ -89,7 +105,7 @@ export function CursorRealizationSurface(props: {
   const mode = props.mode ?? "execution";
   const [contracts, setContracts] = useState<ContractRow[]>([]);
   const [interventions, setInterventions] = useState<
-    Array<{ id: string; title: string; status: string }>
+    Array<{ id: string; title: string; objective?: string | null; status: string }>
   >([]);
   const [attempts, setAttempts] = useState<AttemptRow[]>([]);
   const [selectedContract, setSelectedContract] = useState<ContractRow | null>(null);
@@ -273,10 +289,12 @@ export function CursorRealizationSurface(props: {
         message?: string;
       };
       if (!res.ok) {
-        setStatus(j.message ?? j.error ?? "Qualification READY refusée");
+        setStatus(pilotRealizationMessage(j.message ?? j.error));
         return;
       }
-      setStatus(`Contrat ${contract.contractKey} → ${j.status ?? "READY"} (serveur)`);
+      setStatus(
+        "Le contrat est prêt à être réalisé. Vous pouvez le consulter avant de donner votre autorisation.",
+      );
       await reload();
     } finally {
       setBusy(false);
@@ -304,7 +322,7 @@ export function CursorRealizationSurface(props: {
         message?: string;
       };
       if (!res.ok || !j.attemptId) {
-        setStatus(j.message ?? j.error ?? "Préparation refusée");
+        setStatus(pilotRealizationMessage(j.message ?? j.error));
         return;
       }
       setPendingAttemptId(j.attemptId);
@@ -343,8 +361,10 @@ export function CursorRealizationSurface(props: {
         dispatch?: { status?: string; error?: string; message?: string };
       };
       if (!auth.ok) {
-        setStatus(aj.message ?? aj.error ?? "Autorisation refusée");
+        setStatus(pilotRealizationMessage(aj.message ?? aj.error));
         setConfirmOpen(false);
+        setPendingAttemptId(null);
+        await reload();
         return;
       }
       if (!aj.dispatch && aj.status === "AUTHORIZED") {
@@ -358,15 +378,21 @@ export function CursorRealizationSurface(props: {
           status?: string;
         };
         if (!disp.ok) {
-          setStatus(dj.message ?? dj.error ?? "Dispatch refusé après autorisation D6");
+          setStatus(pilotRealizationMessage(dj.message ?? dj.error));
         } else {
           setStatus(
-            `Dispatch accepté (${dj.status ?? "ok"}) — observations LIVE/SCRIPTED à réconcilier`,
+            authorizationOutcome({
+              simulated: true,
+              completed: dj.status === "COMPLETED",
+            }),
           );
         }
       } else {
         setStatus(
-          `Dispatch accepté (${aj.dispatch?.status ?? aj.status ?? "ok"}) — observations LIVE/SCRIPTED à réconcilier`,
+          authorizationOutcome({
+            simulated: true,
+            completed: (aj.dispatch?.status ?? aj.status) === "COMPLETED",
+          }),
         );
       }
       setConfirmOpen(false);
@@ -376,11 +402,39 @@ export function CursorRealizationSurface(props: {
     }
   }

+  async function cancelConsultation() {
+    if (!pendingAttemptId) {
+      setConfirmOpen(false);
+      setStatus("La consultation est fermée. Aucune décision n'a été enregistrée.");
+      return;
+    }
+    setBusy(true);
+    try {
+      const res = await fetch(
+        `/api/projects/${props.projectId}/realization/attempts/${pendingAttemptId}/release`,
+        { method: "POST" },
+      );
+      const j = (await res.json().catch(() => ({}))) as { message?: string; error?: string };
+      setStatus(
+        res.ok
+          ? "La consultation est fermée. Aucune décision n'a été enregistrée."
+          : pilotRealizationMessage(j.message ?? j.error),
+      );
+      if (res.ok) {
+        setConfirmOpen(false);
+        setPendingAttemptId(null);
+      }
+      await reload();
+    } finally {
+      setBusy(false);
+    }
+  }
+
   async function confirmNo() {
     if (!pendingAttemptId || !selectedContract) {
       setConfirmOpen(false);
       setPendingAttemptId(null);
-      setStatus("Confirmation Non — dialogue fermé sans acte");
+      setStatus("La consultation est fermée. Aucune décision n'a été enregistrée.");
       return;
     }
     setBusy(true);
@@ -406,11 +460,9 @@ export function CursorRealizationSurface(props: {
         refused?: boolean;
       };
       if (!auth.ok) {
-        setStatus(aj.message ?? aj.error ?? "Refus D6 non enregistré");
+        setStatus(pilotRealizationMessage(aj.message ?? aj.error));
       } else {
-        setStatus(
-          `Refus D6 enregistré (${aj.status ?? "CANCELLED"}) — décision ${aj.decisionId ?? "—"} — aucun dispatch`,
-        );
+        setStatus(authorizationOutcome({ refused: true }));
       }
       setConfirmOpen(false);
       setPendingAttemptId(null);
@@ -598,6 +650,16 @@ export function CursorRealizationSurface(props: {
     }
   }

+  const currentVersionByKey = new Map<string, number>();
+  for (const contract of contracts) {
+    currentVersionByKey.set(
+      contract.contractKey,
+      Math.max(currentVersionByKey.get(contract.contractKey) ?? 0, contract.version),
+    );
+  }
+  const selectedIsHistorical = selectedContract
+    ? selectedContract.version < (currentVersionByKey.get(selectedContract.contractKey) ?? selectedContract.version)
+    : false;
   const viewerModel: ContractViewerModel | null = selectedContract
     ? {
         contractId: selectedContract.id,
@@ -610,26 +672,24 @@ export function CursorRealizationSurface(props: {
         instructionText: selectedContract.body.instructionText,
         risks: selectedContract.body.risks,
         exclusions: selectedContract.body.exclusions,
+        acceptance: selectedContract.body.acceptance,
+        executor: selectedContract.body.executor,
+        stopConditions: selectedContract.body.stopConditions,
+        reversibilityLimits: selectedContract.body.reversibilityLimits,
+        gitScope: selectedContract.body.gitScope,
+        blockedReasons: selectedContract.readiness?.blockedReasons,
+        supersedesContractId: selectedContract.supersedesContractId,
         status: selectedContract.status,
+        historical: selectedIsHistorical,
       }
     : null;
-  const currentVersionByKey = new Map<string, number>();
-  for (const contract of contracts) {
-    currentVersionByKey.set(
-      contract.contractKey,
-      Math.max(currentVersionByKey.get(contract.contractKey) ?? 0, contract.version),
-    );
-  }
-  const selectedIsHistorical = selectedContract
-    ? selectedContract.version < (currentVersionByKey.get(selectedContract.contractKey) ?? selectedContract.version)
-    : false;
   const selectedExecutable =
     !!selectedContract && selectedContract.status === "READY" && !selectedIsHistorical;
   const interventionCount = new Set(
     contracts.map((contract) => contract.interventionId).filter((id): id is string => !!id),
   ).size;
   const logicalContractCount = new Set(contracts.map((contract) => contract.contractKey)).size;
-  const bilanCount = attempts.filter((attempt) => attempt.status === "COMPLETED").length;
+  const dossierCount = attempts.filter((attempt) => !!attempt.live.restitutionHandoffId).length;
   const interventionTitle = new Map(interventions.map((item) => [item.id, item.title]));
   const contractGroups = new Map<string, ContractRow[]>();
   for (const contract of contracts) {
@@ -651,7 +711,7 @@ export function CursorRealizationSurface(props: {
     return true;
   });

-  const focusAttempt = selectedAttempt ?? filteredAttempts[0] ?? null;
+  const focusAttempt = selectedAttempt;

   return (
     <div
@@ -689,14 +749,12 @@ export function CursorRealizationSurface(props: {
           fingerprint={selectedContract.fingerprint}
           qualificationRef={selectedContract.qualificationRef}
           title={selectedContract.body.title}
+          expectedResult={selectedContract.body.engagements.expectedResult}
+          simulated
           busy={busy}
           onYes={() => void confirmYes()}
           onNo={() => void confirmNo()}
-          onCancel={() => {
-            setConfirmOpen(false);
-            setPendingAttemptId(null);
-            setStatus("Dialogue D6 annulé — aucun acte");
-          }}
+          onCancel={() => void cancelConsultation()}
         />
       ) : null}

@@ -735,39 +793,70 @@ export function CursorRealizationSurface(props: {
               <ul className="fig-exec-cards">
                 {[...contractGroups.entries()].map(([interventionId, rows]) => (
                   <li key={`iv-${interventionId}`}>
-                    <p className="fig-exec-card-kicker" data-testid={`intervention-${interventionId}`}>
+                      <p className="fig-exec-card-kicker" data-testid={`intervention-${interventionId}`}>
                       {interventionId === "unattached"
                         ? "Contrats sans intervention identifiée"
-                        : interventionTitle.get(interventionId) || interventionId}
+                        : interventionTitle.get(interventionId) || "Intervention"}
                     </p>
+                    {interventionId !== "unattached" && interventions.find((item) => item.id === interventionId)?.objective ? (
+                      <p>{interventions.find((item) => item.id === interventionId)?.objective}</p>
+                    ) : null}
                     <ul className="fig-exec-cards">
-                      {rows.map((c) => {
-                  const selected = selectedContract?.id === c.id && !selectedAttempt;
-                  return (
-                    <li key={`c-${c.id}`}>
-                      <button
-                        type="button"
-                        className={
-                          selected ? "fig-exec-card is-selected" : "fig-exec-card"
-                        }
-                        data-testid={`contract-select-${c.id}`}
-                        disabled={busy}
-                        onClick={() => {
-                          setSelectedContract(c);
-                          setSelectedAttempt(null);
-                          setBilan(null);
-                          setInstructionExpanded(false);
-                        }}
-                      >
-                        <span className="fig-exec-card-kicker">
-                          CONTRAT · {c.status} · v{c.version}
-                        </span>
-                        <span className="fig-exec-card-title">{c.body.title}</span>
-                        <span className="fig-exec-card-meta">{c.contractKey}</span>
-                      </button>
-                    </li>
-                  );
-                })}
+                      {Object.entries(
+                        rows.reduce<Record<string, ContractRow[]>>((groups, contract) => {
+                          groups[contract.contractKey] = [
+                            ...(groups[contract.contractKey] ?? []),
+                            contract,
+                          ];
+                          return groups;
+                        }, {}),
+                      ).map(([contractKey, versions]) => {
+                        const ordered = [...versions].sort((a, b) => b.version - a.version);
+                        const current = ordered[0];
+                        return (
+                          <li key={contractKey}>
+                            <details open data-testid={`contract-key-${contractKey}`}>
+                              <summary>
+                                {current?.body.title || "Contrat"}
+                              </summary>
+                              <ul className="fig-exec-cards">
+                                {ordered.map((c) => {
+                                  const currentVersion = currentVersionByKey.get(c.contractKey) ?? c.version;
+                                  const historical = c.version < currentVersion;
+                                  const selected = selectedContract?.id === c.id && !selectedAttempt;
+                                  return (
+                                    <li key={`c-${c.id}`}>
+                                      <button
+                                        type="button"
+                                        className={
+                                          selected ? "fig-exec-card is-selected" : "fig-exec-card"
+                                        }
+                                        data-testid={`contract-select-${c.id}`}
+                                        data-historical={historical ? "1" : "0"}
+                                        disabled={busy}
+                                        onClick={() => {
+                                          setSelectedContract(c);
+                                          setSelectedAttempt(null);
+                                          setBilan(null);
+                                          setInstructionExpanded(false);
+                                        }}
+                                      >
+                                        <span className="fig-exec-card-kicker">
+                                          Version {c.version}
+                                          {historical ? " · historique" : " · actuelle"}
+                                          {" · "}
+                                          {contractStatusLabel(c.status)}
+                                        </span>
+                                        <span className="fig-exec-card-title">{c.body.title}</span>
+                                      </button>
+                                    </li>
+                                  );
+                                })}
+                              </ul>
+                            </details>
+                          </li>
+                        );
+                      })}
                     </ul>
                   </li>
                 ))}
@@ -795,15 +884,17 @@ export function CursorRealizationSurface(props: {
                         }}
                       >
                         <span className="fig-exec-card-kicker">
-                          {a.attemptId.slice(0, 12)} · {a.status}
+                          {attemptStatusLabel(a.status)}
                         </span>
                         <span className="fig-exec-card-title">
-                          {a.live.lastActivitySummary ||
-                            `${a.plan.contractKey} v${a.plan.contractVersion}`}
+                          {attemptActivityLabel(
+                            a.live.lastActivitySummary,
+                            a.plan.contractVersion,
+                          )}
                         </span>
                         <span className="fig-exec-card-meta">
-                          {a.live.terminalStatus ?? "—"}
-                          {a.status === "AMBIGUOUS" ? " · à réconcilier" : ""}
+                          {terminalLabel(a.live.terminalStatus)}
+                          {a.status === "AMBIGUOUS" ? " · à confirmer" : ""}
                         </span>
                       </button>
                     </li>
@@ -840,12 +931,12 @@ export function CursorRealizationSurface(props: {
                       disabled={busy}
                       onClick={() => void qualifyReady(selectedContract)}
                     >
-                      Qualifier READY (serveur)
+                      Vérifier si le contrat est prêt
                     </button>
                   ) : null}
                   {selectedIsHistorical ? (
                     <p className="fig-travail-viewer-meta" data-testid="contract-historical">
-                      Version historique en lecture seule. Aucune exécution.
+                      Cette version est conservée. Elle ne peut plus être réalisée.
                     </p>
                   ) : null}
                   {selectedExecutable ? (
@@ -856,7 +947,7 @@ export function CursorRealizationSurface(props: {
                       disabled={busy}
                       onClick={() => void prepareFromContract(selectedContract)}
                     >
-                      Préparer exécution
+                      Préparer l&apos;autorisation
                     </button>
                   ) : null}
                 </div>
@@ -864,36 +955,24 @@ export function CursorRealizationSurface(props: {
             ) : focusAttempt ? (
               <>
                 <div className="fig-exec-detail-head">
-                  <p className="fig-cv-kicker">
-                    INTERVENTION&nbsp;&nbsp;{focusAttempt.attemptId.slice(0, 12).toUpperCase()}
-                  </p>
+                  <p className="fig-cv-kicker">Réalisation</p>
                   <span
                     className={
                       focusAttempt.status === "COMPLETED"
                         ? "fig-tag fig-tag-ok"
-                        : focusAttempt.status === "FAILED"
+                        : focusAttempt.status === "FAILED" || focusAttempt.status === "AMBIGUOUS"
                           ? "fig-tag fig-tag-warn"
-                          : focusAttempt.status === "AMBIGUOUS"
-                            ? "fig-tag fig-tag-warn"
-                            : "fig-tag"
+                          : "fig-tag"
                     }
                   >
-                    {focusAttempt.status === "AUTHORIZED"
-                      ? "À autoriser"
-                      : focusAttempt.status === "DISPATCHED"
-                        ? "En cours"
-                        : focusAttempt.status === "COMPLETED"
-                          ? "Terminée"
-                          : focusAttempt.status === "FAILED"
-                            ? "Échec"
-                            : focusAttempt.status === "AMBIGUOUS"
-                              ? "À réconcilier"
-                              : focusAttempt.status}
+                    {attemptStatusLabel(focusAttempt.status)}
                   </span>
                 </div>
                 <h3 className="fig-cv-title">
-                  {focusAttempt.live.lastActivitySummary ||
-                    `${focusAttempt.plan.contractKey} v${focusAttempt.plan.contractVersion}`}
+                  {attemptActivityLabel(
+                    focusAttempt.live.lastActivitySummary,
+                    focusAttempt.plan.contractVersion,
+                  )}
                 </h3>
                 <p className="fig-cv-meta">
                   Une intervention conserve un contrat, ses versions et ses tentatives.
@@ -915,22 +994,21 @@ export function CursorRealizationSurface(props: {
                   <div className="fig-exec-detail-card">
                     <p className="fig-exec-detail-card-label">VERSION</p>
                     <p className="fig-exec-detail-card-value">
-                      {focusAttempt.plan.contractKey} v{focusAttempt.plan.contractVersion}
+                      Version {focusAttempt.plan.contractVersion}
                     </p>
                   </div>
                 </div>
                 <section className="fig-exec-situation" data-testid="execution-situation">
                   <p className="fig-cv-kicker">SITUATION ACTUELLE</p>
                   <p className="fig-cv-meta">
-                    {focusAttempt.status === "DISPATCHED"
-                      ? "Réalisation LIVE en cours — observations Cursor SDK ci-dessous."
-                      : focusAttempt.status === "AUTHORIZED"
-                        ? "Contrat prêt : aucun run Cursor SDK lancé, aucune preuve de résultat."
+                    {attemptStatusLabel(focusAttempt.status)}.{" "}
+                    {focusAttempt.status === "COMPLETED"
+                      ? "Cet achèvement ne prouve pas que le résultat est conforme."
+                      : focusAttempt.status === "CANCELLED"
+                        ? "Aucune réalisation n'a été lancée."
                         : focusAttempt.status === "AMBIGUOUS"
-                          ? "État observé incertain — réconciliation requise avant conclusion."
-                          : focusAttempt.live.terminalStatus
-                            ? `Signal observé : ${focusAttempt.live.terminalStatus}.`
-                            : `Statut ${focusAttempt.status}.`}
+                          ? "Vérifiez l'avancement avant de décider de la suite."
+                          : "Aucune conformité n'est établie par cet état."}
                   </p>
                   <div className="fig-exec-filters">
                     <button
@@ -975,19 +1053,21 @@ export function CursorRealizationSurface(props: {
                 focusAttempt.live.lastActivitySummary ? (
                   <div className="fig-exec-live-panel" data-testid="ml5-live-panel">
                     <p className="fig-cv-kicker">
-                      CURSOR SDK&nbsp;&nbsp;/&nbsp;&nbsp;ACTIVITÉ OBSERVÉE
+                      Activité observée
                     </p>
                     <h4 className="fig-cv-title" style={{ fontSize: 16 }}>
-                      Faits runtime
+                      Ce qui a été constaté
                     </h4>
                     <p className="fig-cv-meta">
-                      STOP demandé ≠ arrêté · tests lancés ≠ tests PASS · changement local ≠
-                      publication distante
+                      Une demande d&apos;arrêt ne prouve pas l&apos;arrêt. Une activité observée ne prouve pas la conformité.
                     </p>
                     <ul className="fig-exec-live-events">
                       <li>
                         Dernière activité :{" "}
-                        {focusAttempt.live.lastActivitySummary ?? "aucune observation"}
+                        {attemptActivityLabel(
+                          focusAttempt.live.lastActivitySummary,
+                          focusAttempt.plan.contractVersion,
+                        )}
                       </li>
                       <li>
                         Agent : {focusAttempt.live.agentId ?? "non observé"} · Run :{" "}
@@ -1069,7 +1149,7 @@ export function CursorRealizationSurface(props: {
             <div className="fig-results-bilans-head">
               <h3>Bilans disponibles</h3>
               <span className="fig-results-bilans-count" data-testid="bilans-count">
-                {bilanCount} bilan{bilanCount === 1 ? "" : "s"}
+                {dossierCount} dossier{dossierCount === 1 ? "" : "s"} de réalisation
               </span>
             </div>
             <p className="fig-travail-viewer-meta">
@@ -1098,15 +1178,17 @@ export function CursorRealizationSurface(props: {
                         onClick={() => void openBilan(a)}
                       >
                         <span className="fig-results-bilan-kicker">
-                          {a.attemptId.slice(0, 12)} · {a.status}
+                          {attemptStatusLabel(a.status)}
                         </span>
                         <span className="fig-results-bilan-title">
-                          {a.live.lastActivitySummary ||
-                            `${a.plan.contractKey} v${a.plan.contractVersion}`}
+                          {attemptActivityLabel(
+                            a.live.lastActivitySummary,
+                            a.plan.contractVersion,
+                          )}
                         </span>
                         <span className="fig-results-bilan-meta">
-                          {a.live.terminalStatus ?? "—"}
-                          {a.status === "AMBIGUOUS" ? " · à réconcilier" : ""}
+                          {terminalLabel(a.live.terminalStatus)}
+                          {a.status === "AMBIGUOUS" ? " · à confirmer" : ""}
                         </span>
                       </button>
                     </li>


diff --git a/projects/sfia-studio-next/web/src/components/figma/D6ConfirmLaunch.tsx b/projects/sfia-studio-next/web/src/components/figma/D6ConfirmLaunch.tsx
index f4ef95d8..8bf51bf1 100644
--- a/projects/sfia-studio-next/web/src/components/figma/D6ConfirmLaunch.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/D6ConfirmLaunch.tsx
@@ -11,6 +11,8 @@ export function D6ConfirmLaunch(props: {
   fingerprint: string;
   qualificationRef?: string;
   title?: string;
+  expectedResult?: string;
+  simulated?: boolean;
   busy?: boolean;
   onYes: () => void;
   onNo: () => void;
@@ -25,30 +27,33 @@ export function D6ConfirmLaunch(props: {
       className="fig-d6-confirm"
     >
       <div className="fig-d6-confirm-card">
-        <p className="fig-kicker !mb-0">Autoriser l&apos;exécution dans Cursor</p>
-        <h3 id="d6-confirm-title">
-          Transmettre le contrat inspecté et lancer une tentative ?
-        </h3>
+        <h3 id="d6-confirm-title">Lancer cette réalisation ?</h3>
         <p data-testid="d6-confirm-scope">
-          Contrat{" "}
-          <strong>
-            {props.contractKey} v{props.version}
-          </strong>
-          {props.title ? ` — ${props.title}` : ""}. Aucun copier-coller : Studio
-          transmettra l&apos;instruction figée à Cursor SDK.
+          Vous autorisez Cursor à réaliser les travaux définis dans la version{" "}
+          {props.version}
+          {props.title ? ` du contrat « ${props.title} »` : " de ce contrat"}.
         </p>
-        <p className="fig-travail-viewer-meta" data-testid="d6-confirm-fingerprint">
-          Empreinte inspectée : {props.fingerprint.slice(0, 16)}…
-        </p>
-        {props.qualificationRef ? (
-          <p className="fig-travail-viewer-meta" data-testid="d6-confirm-qualification">
-            Qualification inspectée : {props.qualificationRef.slice(0, 16)}…
+        {props.expectedResult ? (
+          <p data-testid="d6-confirm-result">Résultat attendu : {props.expectedResult}</p>
+        ) : null}
+        {props.simulated ? (
+          <p data-testid="d6-confirm-simulated">
+            Cette qualification utilise une simulation. Ce n&apos;est pas une réalisation réelle.
           </p>
         ) : null}
-        <p className="fig-travail-viewer-meta">
-          Oui = HumanDecision D6 (mandat). Non = refus explicite, aucun dispatch.
-          {props.onCancel ? " Annuler = fermer sans acte." : ""}
-        </p>
+        <p>Oui autorise cette réalisation précise.</p>
+        <p>Non enregistre votre refus. Aucune réalisation n&apos;est lancée.</p>
+        {props.onCancel ? <p>Annuler ferme cette consultation, sans décision.</p> : null}
+        <details data-testid="d6-confirm-trace">
+          <summary>Détails de traçabilité</summary>
+          <p data-testid="d6-confirm-fingerprint">Empreinte {props.fingerprint}</p>
+          {props.qualificationRef ? (
+            <p data-testid="d6-confirm-qualification">
+              Référence de qualification {props.qualificationRef}
+            </p>
+          ) : null}
+          <p>{props.contractKey}</p>
+        </details>
         <div className="fig-d6-confirm-actions">
           {props.onCancel ? (
             <button


diff --git a/projects/sfia-studio-next/web/src/components/figma/ProjectChrome.tsx b/projects/sfia-studio-next/web/src/components/figma/ProjectChrome.tsx
index 2b4313a1..5504b812 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ProjectChrome.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ProjectChrome.tsx
@@ -44,7 +44,7 @@ const HERO: Record<
   execution: {
     kicker: "ESPACE PROJET  /  EXÉCUTION",
     title: "Exécution",
-    sub: "Retrouver contrats, tentatives et réalisations ; une intervention en cours conserve son suivi LIVE.",
+    sub: "Retrouver les interventions, les contrats et leurs versions.",
   },
   publication: {
     kicker: "ESPACE PROJET  /  RÉSULTATS & PREUVES",


diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
new file mode 100644
index 00000000..c4dbf25a
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
@@ -0,0 +1,123 @@
+/**
+ * Business wording for the realization journey.
+ * Presentation only: enums, persistence and authority stay unchanged.
+ */
+
+const CONTRACT_STATUS: Record<string, string> = {
+  DRAFT: "En préparation",
+  READY: "Prêt à réaliser",
+  NEEDS_REVISION: "À compléter",
+};
+
+const ATTEMPT_STATUS: Record<string, string> = {
+  PREPARED: "En attente de votre décision",
+  AUTHORIZED: "Autorisation donnée",
+  DISPATCHED: "Lancement demandé",
+  COMPLETED: "Réalisation terminée",
+  CANCELLED: "Réalisation refusée",
+  FAILED: "La réalisation n'a pas abouti",
+  AMBIGUOUS: "État à confirmer",
+  CONFLICT: "Une autre action a déjà été engagée",
+  REQUIRES_REQUALIFICATION: "Contrat à réexaminer",
+};
+
+const BLOCKED_REASON: Record<string, string> = {
+  DOCUMENT_INCOMPLETE: "Le contrat n'est pas encore complet.",
+  CONTRACT_NOT_ESTABLISHED: "La mission de réalisation n'est pas encore établie.",
+  CRITERIA_ABSENT: "Les critères d'acceptation ne sont pas encore établis.",
+  GIT_UNKNOWN: "Le besoin d'un dépôt n'est pas encore établi.",
+  SOURCES_INSUFFICIENT: "Les sources ne suffisent pas encore à préparer la réalisation.",
+};
+
+export function contractStatusLabel(status: string | null | undefined): string {
+  if (!status) return "État non indiqué";
+  return CONTRACT_STATUS[status] ?? "État à confirmer";
+}
+
+export function attemptStatusLabel(status: string | null | undefined): string {
+  if (!status) return "État non indiqué";
+  return ATTEMPT_STATUS[status] ?? "État à confirmer";
+}
+
+export function blockedReasonLabel(reason: string): string {
+  if (reason.startsWith("UNKNOWN_RESTRICTIONS:")) {
+    return "Une restriction déterminante n'est pas encore levée.";
+  }
+  return BLOCKED_REASON[reason] ?? "Un élément nécessaire n'est pas encore établi.";
+}
+
+export function gitScopeLabel(scope: {
+  required: boolean;
+  determinantUnknown?: boolean;
+  repositoryFullName?: string | null;
+} | null | undefined): string {
+  if (!scope) return "Le besoin d'un dépôt n'a pas été indiqué.";
+  if (scope.determinantUnknown) return "Le besoin d'un dépôt n'est pas encore établi.";
+  if (!scope.required) return "Aucun dépôt n'est requis pour cette réalisation.";
+  const name = scope.repositoryFullName?.trim();
+  return name
+    ? `Un dépôt est nécessaire : ${name}.`
+    : "Un dépôt est nécessaire. Son identité n'est pas encore précisée.";
+}
+
+/** Maps a known technical message to a sentence the Pilot can act on. */
+export function pilotRealizationMessage(raw: string | null | undefined): string {
+  const text = (raw ?? "").trim();
+  if (!text) {
+    return "Cette action n'a pas pu être menée. Consultez le contrat, puis recommencez si vous souhaitez décider.";
+  }
+  if (/qualification a changé|Qualification inspectée|nouvel examen|REQUIRES_REQUALIFICATION/i.test(text)) {
+    return "Le contrat doit être réexaminé. De nouveaux éléments ont été pris en compte depuis votre dernière consultation.";
+  }
+  if (/tentative préparatoire existe déjà/i.test(text)) {
+    return "Une décision est déjà en attente sur ce contrat. Terminez-la, ou fermez la consultation, avant d'en préparer une autre.";
+  }
+  if (/Version historique/i.test(text)) {
+    return "Cette version est conservée pour consultation. Elle ne peut plus être réalisée.";
+  }
+  if (/workspace|Racine workspace/i.test(text)) {
+    return "L'espace de travail nécessaire à cette réalisation n'est pas disponible pour le moment.";
+  }
+  if (/D\d|SDK|dispatch|fingerprint|correlationKey|PAYLOAD|READY/i.test(text)) {
+    return "Cette action n'a pas pu être menée. Consultez le contrat, puis recommencez si vous souhaitez décider.";
+  }
+  return text;
+}
+
+export function attemptActivityLabel(
+  summary: string | null | undefined,
+  version: number,
+): string {
+  if (!summary || /SCRIPTED|LIVE|fingerprint|rctr_|efx_/i.test(summary)) {
+    return `Version ${version}`;
+  }
+  return summary;
+}
+
+export function terminalLabel(status: string | null | undefined): string {
+  if (status === "finished") return "Terminée";
+  if (status === "error") return "Interrompue";
+  if (status === "cancelled") return "Annulée";
+  if (!status) return "En attente";
+  return "État à confirmer";
+}
+
+export function authorizationOutcome(input: {
+  refused?: boolean;
+  simulated?: boolean;
+  completed?: boolean;
+}): string {
+  if (input.refused) {
+    return "Vous avez refusé cette réalisation. Aucune action n'a été lancée.";
+  }
+  if (input.simulated && input.completed) {
+    return "La simulation de cette réalisation est terminée. Ce n'est pas une réalisation réelle.";
+  }
+  if (input.completed) {
+    return "La réalisation est terminée. Sa conformité n'est pas établie par ce seul achèvement.";
+  }
+  if (input.simulated) {
+    return "L'autorisation est enregistrée. La réalisation lancée est une simulation.";
+  }
+  return "Votre autorisation est enregistrée.";
+}


diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 5c98c812..20611130 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -36,6 +36,37 @@ function parseLive(resultJson: string | null | undefined): CursorLiveProjection
   }
 }

+const PREPARED_RELEASED_WITHOUT_DECISION = "PREPARED_RELEASED_WITHOUT_DECISION";
+
+async function retirePreparedAttempt(
+  tx: Pick<typeof db, "update">,
+  row: { id: string; resultJson: string | null },
+  reason: "QUALIFICATION_CHANGED" | "CONSULTATION_CLOSED",
+) {
+  const live = parseLive(row.resultJson);
+  const limits = [...(live.limits ?? [])];
+  if (!limits.includes(PREPARED_RELEASED_WITHOUT_DECISION)) {
+    limits.push(PREPARED_RELEASED_WITHOUT_DECISION);
+  }
+  if (!limits.includes(reason)) limits.push(reason);
+  const updated = await tx
+    .update(effectAttempts)
+    .set({
+      status: "REQUIRES_REQUALIFICATION",
+      resultJson: JSON.stringify({ ...live, limits }),
+      updatedAt: new Date(),
+    })
+    .where(and(eq(effectAttempts.id, row.id), eq(effectAttempts.status, "PREPARED")))
+    .returning({ id: effectAttempts.id });
+  if (!updated[0]) {
+    throw new StudioError(
+      "CONFLICT",
+      "Cette préparation a déjà reçu une décision",
+      { exposeMessage: true },
+    );
+  }
+}
+
 function planFingerprintPayload(plan: CursorExecutionPlan): string {
   return JSON.stringify({
     kind: plan.kind,
@@ -466,7 +497,7 @@ export async function authorizeCursorExecution(input: {
   const { assertInterventionAllowsNewEffect, continuityTestHooks, lockRealization } =
     await import("./realization-continuity");
   if (continuityTestHooks.beforeAuthorityLock) await continuityTestHooks.beforeAuthorityLock();
-  return db.transaction(async (tx) => {
+  const outcome = await db.transaction(async (tx) => {
     await lockRealization(tx, input.projectId);
     const row = (
       await tx
@@ -494,11 +525,14 @@ export async function authorizeCursorExecution(input: {
         );
       }
       return {
-        attemptId: row.id,
-        status: "AUTHORIZED" as const,
-        decisionId: row.decisionId,
-        idempotent: true as const,
-        fingerprint: row.fingerprint,
+        obsolete: false as const,
+        result: {
+          attemptId: row.id,
+          status: "AUTHORIZED" as const,
+          decisionId: row.decisionId,
+          idempotent: true as const,
+          fingerprint: row.fingerprint,
+        },
       };
     }
     if (row.status !== "PREPARED") {
@@ -574,11 +608,8 @@ export async function authorizeCursorExecution(input: {
       readinessJson: contract.readinessJson,
     });
     if (planForLock.qualificationRef && planForLock.qualificationRef !== currentRef) {
-      throw new StudioError(
-        "REQUIRES_REQUALIFICATION",
-        "La qualification a changé depuis la préparation — nouvel examen requis",
-        { exposeMessage: true },
-      );
+      await retirePreparedAttempt(tx, row, "QUALIFICATION_CHANGED");
+      return { obsolete: true as const, attemptId: row.id };
     }
     if (
       input.inspectedQualificationRef &&
@@ -633,12 +664,85 @@ export async function authorizeCursorExecution(input: {
       });
     }

+    return {
+      obsolete: false as const,
+      result: {
+        attemptId: row.id,
+        status: "AUTHORIZED" as const,
+        decisionId,
+        idempotent: false as const,
+        fingerprint: row.fingerprint,
+      },
+    };
+  });
+  if (outcome.obsolete) {
+    throw new StudioError(
+      "REQUIRES_REQUALIFICATION",
+      "La qualification a changé depuis la préparation — nouvel examen requis",
+      { exposeMessage: true },
+    );
+  }
+  return outcome.result;
+}
+
+/**
+ * Closes a consultation that never became a human decision.
+ * The prepared attempt stays in history and cannot be authorized later.
+ */
+export async function releasePreparedCursorAttempt(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+}) {
+  const { lockRealization } = await import("./realization-continuity");
+  return db.transaction(async (tx) => {
+    await lockRealization(tx, input.projectId);
+    const row = (
+      await tx
+        .select()
+        .from(effectAttempts)
+        .where(
+          and(
+            eq(effectAttempts.id, input.attemptId),
+            eq(effectAttempts.projectId, input.projectId),
+            eq(effectAttempts.pilotId, input.pilotId),
+          ),
+        )
+        .limit(1)
+    )[0];
+    if (!row) throw new StudioError("NOT_FOUND", "Tentative introuvable");
+    if (row.kind !== "CURSOR_EXECUTION") {
+      throw new StudioError("INVALID_REQUEST", "Tentative non Cursor");
+    }
+    if (row.status === "REQUIRES_REQUALIFICATION" && !row.decisionId) {
+      return {
+        attemptId: row.id,
+        status: "REQUIRES_REQUALIFICATION" as const,
+        decisionId: null,
+        idempotent: true as const,
+      };
+    }
+    if (row.status !== "PREPARED" || row.decisionId) {
+      throw new StudioError(
+        "CONFLICT",
+        "Cette préparation a déjà reçu une décision",
+        { exposeMessage: true },
+      );
+    }
+    const live = parseLive(row.resultJson);
+    if (live.sendRequestedAt || live.runId || live.agentId) {
+      throw new StudioError(
+        "CONFLICT",
+        "Une réalisation a déjà été engagée",
+        { exposeMessage: true },
+      );
+    }
+    await retirePreparedAttempt(tx, row, "CONSULTATION_CLOSED");
     return {
       attemptId: row.id,
-      status: "AUTHORIZED" as const,
-      decisionId,
+      status: "REQUIRES_REQUALIFICATION" as const,
+      decisionId: null,
       idempotent: false as const,
-      fingerprint: row.fingerprint,
     };
   });
 }


diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
index a174c870..b2abfff6 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
@@ -18,6 +18,7 @@ import {
   authorizeCursorExecution,
   dispatchCursorExecution,
   prepareCursorExecution,
+  releasePreparedCursorAttempt,
 } from "@/domains/execution/cursor-attempt-service";
 import { getScriptedRun } from "@/domains/execution/cursor-sdk-adapter";
 import { qualificationInspectionRef } from "@/domains/execution/mandate-applicability";
@@ -562,8 +563,109 @@ describe("PostgreSQL contract confirmation, authority and attachment", () => {
     const row = (
       await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId))
     )[0]!;
-    expect(row.status).toBe("PREPARED");
+    expect(row.status).toBe("REQUIRES_REQUALIFICATION");
     expect(row.decisionId).toBeNull();
     expect(getScriptedRun(prepared.attemptId)).toBeNull();
+    const current = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: contract.contractId,
+    });
+    const currentRef = qualificationInspectionRef({
+      contractId: current.id,
+      version: current.version,
+      fingerprint: current.fingerprint,
+      readiness: current.readiness,
+    });
+    const again = await prepareCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: contract.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+      inspectedQualificationRef: currentRef,
+    });
+    expect(again.status).toBe("PREPARED");
+    expect(again.attemptId).not.toBe(prepared.attemptId);
+    expect(getScriptedRun(again.attemptId)).toBeNull();
+  });
+
+  it("closes a consultation without a human refusal and allows a new preparation", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    const contract = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("Fermer la consultation"),
+      markReady: true,
+      sourcesSufficient: true,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const inspected = {
+      ready: true,
+      documentComplete: true,
+      sourcesSufficient: true,
+      unknownRestrictions: [],
+      blockedReasons: [],
+      cognitiveFiliation: {
+        originRevision: seeded.cognitiveRevision,
+        qualificationRevision: seeded.cognitiveRevision,
+        fingerprint: contract.fingerprint,
+        workId: seeded.cognitiveWorkId,
+      },
+    };
+    await db
+      .update(technicalContracts)
+      .set({ readinessJson: JSON.stringify(inspected) })
+      .where(eq(technicalContracts.id, contract.contractId));
+    const inspectedRef = qualificationInspectionRef({
+      contractId: contract.contractId,
+      version: contract.version,
+      fingerprint: contract.fingerprint,
+      readiness: inspected,
+    });
+    const prepared = await prepareCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: contract.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+      inspectedQualificationRef: inspectedRef,
+    });
+    const released = await releasePreparedCursorAttempt({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+    });
+    expect(released.status).toBe("REQUIRES_REQUALIFICATION");
+    expect(released.decisionId).toBeNull();
+    const row = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId))
+    )[0]!;
+    expect(row.decisionId).toBeNull();
+    await expect(
+      authorizeCursorExecution({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        attemptId: prepared.attemptId,
+        statement: "Oui sur une consultation déjà fermée",
+        inspectedFingerprint: contract.fingerprint,
+        inspectedQualificationRef: inspectedRef,
+        confirmed: true,
+      }),
+    ).rejects.toThrow(/non autorisable/);
+    const again = await prepareCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: contract.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+      inspectedQualificationRef: inspectedRef,
+    });
+    expect(again.status).toBe("PREPARED");
+    expect(getScriptedRun(prepared.attemptId)).toBeNull();
+    expect(getScriptedRun(again.attemptId)).toBeNull();
   });
 });


diff --git a/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts b/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
new file mode 100644
index 00000000..0f5bdbcb
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
@@ -0,0 +1,24 @@
+import { describe, expect, it } from "vitest";
+import {
+  attemptStatusLabel,
+  contractStatusLabel,
+  pilotRealizationMessage,
+} from "@/components/figma/realization-presentation";
+
+describe("realization presentation", () => {
+  it("names contract and attempt states in the Pilot's language", () => {
+    expect(contractStatusLabel("DRAFT")).toBe("En préparation");
+    expect(contractStatusLabel("READY")).toBe("Prêt à réaliser");
+    expect(attemptStatusLabel("PREPARED")).toBe("En attente de votre décision");
+    expect(attemptStatusLabel("REQUIRES_REQUALIFICATION")).toBe("Contrat à réexaminer");
+    expect(contractStatusLabel("DRAFT")).not.toBe("DRAFT");
+  });
+
+  it("explains an obsolete qualification without internal codes", () => {
+    const message = pilotRealizationMessage(
+      "La qualification a changé depuis la préparation — nouvel examen requis",
+    );
+    expect(message).toContain("réexaminé");
+    expect(message).not.toMatch(/D6|SDK|dispatch|fingerprint/);
+  });
+});
