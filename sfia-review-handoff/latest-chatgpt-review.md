# Review Pack FULL — LOT 3 / C4 — FINALISATION

Cycle SFIA STUDIO NEXT — R5 / ML5 / LIVRAISON 2 / LOT 3 — C4 — FINALISATION.
Delivery DELIV-2026-12-01-ML5-L3-C4-FINALIZATION.
Base f7b7d5ce02a037be3962e5e0b976f2ac3b9e9ae7.
Produit publié 28dbc7b6251936b4bf393667037f2d50746c8ab0.
Parent f7b7d5ce02a037be3962e5e0b976f2ac3b9e9ae7.
Arbre d30fd1d33a652ffa510dd508d7eb638ea619298f.
Arbre web 666b5394ae8022d1ffd6409e3f7063b15f257d81.
Branche sfia/next-ml5-integrated-delivery-20261123, avance rapide f7b7d5ce..28dbc7b6.
Message fix(next): complete realization workspace UX convergence.
17 fichiers, +507 / −143. Le diff intégral est en fin de pack.

## Runtime DEV

URL http://127.0.0.1:3100.
Build servi 8RD_x6A59OqI9ERFNbDsa.
Modes cursor=LIVE github=REAL lane=DEV startupHold=historical.
GET / répond 307. GET /login répond 200.
Empreinte historique inchangée : e59b59171ba373ad06121f4698482c6c, 51 tentatives.
Incident efx_44455488-c152-43ea-899d-039f8e2bff7b toujours AMBIGUOUS, 2026-12-01T17:07:54.958Z.
RECETTE 127.0.0.1:3200, PID 68594, non touchée.
Rollback du runtime précédent : 64Dkn-5GRdiXEMwlr1atx, copie complète avec server/pages-manifest.json.
Le rollback YYy1MGYLWHtuS_rb5-myr n'a pas été supprimé.
Build visuel isolé .next-e2e : S3VsJWX-2MRP-kQZ1MiZ0. Il ne sert pas DEV.

## Confidentialité

Une reformulation n'est plus contrôlée par la présence littérale de l'énoncé. Le tour conserve son realizationSelection. Si la tentative liée n'est plus consultable, la réponse entière est masquée à la lecture, au replay et au contexte. Le stockage reste. Un message sans ce lien et une connaissance sans provenance de réalisation restent visibles. S1 : 1 test, exit 0, provider_contacted NO. T1 à T6 rejoués dans la même suite, exit 0.

## Corrections UX

Les cinq surfaces de résultats utilisent les mêmes composants. Le jeton SDK_OBSERVED_FINISHED est traduit par « Exécution observée comme terminée » sur le dossier réel Chantiers360, sans le présenter comme une conformité. Les onglets sont une grille sur la largeur du dossier. Une version historique n'est ouverte que si ses rubriques sont conservées. Un handoff absent n'a pas de lien. Le harness 12.09 rend le panneau de contexte produit à côté de la conversation.

## Mesures

Viewport 1680×970, DPR 1, Inter. Rail 246×970. Liste 437×688 à 284,236. Dossier 903×688 à 739,236. Écart 18. Delta 0 CSS px sur ces rectangles. Onglets : x 761, largeur 859, display grid. Contexte 12.09 : x 974, y 96, w 668, h 858. Archive locale .tmp-sfia-review/c4-visual-final. Empreintes courtes : 12.08 24066a3f0e15, 12.08b 8e11063090d7, 12.11 2c5d8bd6ee49, 12.12 5ffd47ed31f8, 12.13 24dc9ebbf723, 12.09 5c94322f48ea, 12.17 f1716749b459, incomplet 2103bb90062d. Les empreintes complètes sont dans measures.json. Aucun seuil global de Pixel Diff.

## Acceptation

| AC | Correction | Preuve | Verdict | Réserve |
| --- | --- | --- | --- | --- |
| AC-F01 | Masquage d'une reformulation | S1 | DETERMINISTIC PROVEN | Nora LIVE non appelée |
| AC-F02 | Composants communs et registre | captures finales et lecture DEV | BROWSER PROVEN sur le registre réel et F2 PROVEN sur les rectangles stables | intérieur des cartes non pixel-perfect |
| AC-F03 | Historique et handoff détenu | composant et fixture | IMPLEMENTED, consultation historique exercée par le composant | pas de second dossier historique réel ouvert |
| AC-F04 | Composition 12.09 | capture avec panneau de contexte | BROWSER PROVEN sur le harness | envoi réel non déclenché, par mandat |
| AC-F05 | Sept surfaces | archive c4-visual-final | F2 PROVEN sur les rectangles stables | DM Sans des maquettes non comparable à Inter |
| AC-F06 | Livraison | SHA 28dbc7b6, build 8RD_x6A59OqI9ERFNbDsa | publié et servi | handoff consigné par ce pack |

## Réserves

Pas de conformité pixel globale. Les cartes Figma en DM Sans restent en Inter. Nora LIVE non appelée. Les quatre échecs de ml5-c4-triple-restitution ne sont pas dans ce diff et ne sont pas requalifiés ici. CI NOT RUN — BY MANDATE. Classe NO RELEASE. Version 0.0.0-dev. Schéma 031. C5 non ouvert.

## Verdict

LOT 3 / C4 — READY WITH DOCUMENTED RESERVES.
FIGMA TO RUNTIME ALIGNED sur les rectangles stables mesurés et sur la composition 12.09 désormais complète dans le harness. Cette mesure n'est pas une conformité pixel globale.

## Diff intégral

```
commit 28dbc7b6251936b4bf393667037f2d50746c8ab0
Author:     Morris Cleland <morris@Host-004.lan>
AuthorDate: Tue Dec 1 23:20:38 2026 +0100
Commit:     Morris Cleland <morris@Host-004.lan>
CommitDate: Tue Dec 1 23:20:38 2026 +0100

    fix(next): complete realization workspace UX convergence
[blank-context]
    Co-authored-by: Cursor <cursoragent@cursor.com>

diff --git a/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md b/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md
index 42a67ccc..a71acbb2 100644
--- a/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md
+++ b/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md
@@ -216,6 +216,10 @@ Manifeste détaillé : [`ml5-recette-cutover-manifest-20261127.md`](./ml5-recett
 Preuves cutover : `…/web/.sfia-evidence/recette-cutover-20261127/` (gitignored).
 Preuves activation : `…-recette-build-e8e6e06961fa/…/web/.sfia-evidence/recette-op-activation-20261127/` (gitignored).
[blank-context]
+## 14. Finalisation C4 — 1er décembre 2026
+
+S1 montre qu'une reformulation liée à un dossier révoqué n'est plus lisible, alors que le message stocké, le message indépendant et la connaissance indépendante restent. Les captures finales sont dans `.tmp-sfia-review/c4-visual-final`, build visuel `S3VsJWX-2MRP-kQZ1MiZ0`. Elles ne sont pas une qualification RECETTE.
+
 ## 13. Résultats et preuves — preuves différées, 1er décembre 2026
[blank-context]
 La convergence du 1er décembre aligne les sept surfaces sur les composants produit. Les rectangles stables du registre et du dossier sont mesurés à 0 CSS px sur le harness isolé, à 1680×970, DPR 1, en Inter. Elle ne qualifie pas un dossier métier réel ni un avis Nora LIVE. Aucun verdict de ce cahier n'est modifié.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 50b5b923..6e97eaed 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-12-01-ML5-L3-C4-FINALIZATION
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV only — finalisation de la convergence fonctionnelle et UX
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `f7b7d5ce02a037be3962e5e0b976f2ac3b9e9ae7`
+- **commit**: `fix(next): complete realization workspace UX convergence`. Le SHA résultant est consigné dans le handoff.
+- **schema_revision**: inchangé, `031`. Aucune migration.
+- **scope**: une réponse liée à un dossier dont l'accès est révoqué est masquée entièrement, y compris si elle reformule la source. Le registre traduit les jetons d'exécution. Les onglets occupent la largeur du dossier. L'historique conservé se consulte sans requalification. Le handoff détenu s'affiche sans lien fictif. Le retour Nora du harness reprend le panneau de contexte produit.
+- **mesures**: viewport 1680×970, DPR 1, Inter. Rail 246, liste 437×688, dossier 903×688, écart 18, delta 0 CSS px. Onglets en grille sur 859 px. Contexte 12.09 présent. Build visuel `.next-e2e` `S3VsJWX-2MRP-kQZ1MiZ0`. Rollback du runtime `64Dkn-5GRdiXEMwlr1atx` conservé.
+- **reserves**: pas de conformité pixel globale. DM Sans des maquettes non repris. Nora LIVE non appelée. CI NOT RUN — BY MANDATE. NO RELEASE.
+- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-01-ML5-L3-C4-UX-CONVERGENCE
[blank-context]
 - **date_local**: 2026-12-01 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 515db41a..462acac5 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -1,4 +1,8 @@
[blank-context]
+## Résultats et preuves — finalisation C4, 1er décembre 2026
+
+Une réponse de Nora liée à une réalisation n'est plus restituée par correspondance littérale. Si le tour est lié à une tentative dont l'accès courant est refusé, la réponse entière est masquée, le stockage reste, et un message ou une connaissance sans ce lien restent visibles. Le registre n'affiche plus un jeton `SDK_OBSERVED_*` : une fin observée n'est pas une conformité. Les quatre onglets se répartissent sur la largeur du dossier. Une version historique n'est consultable que si ses rubriques ont été conservées, et cette lecture ne relance rien. Un handoff absent ne reçoit pas de lien. Le panneau de contexte du retour Nora est le même composant dans la page et dans le harness.
+
 ## Résultats et preuves — convergence C4, 1er décembre 2026
[blank-context]
 Les bilans consultables sont regroupés par intervention. Le détail reprend l'identité réelle du contrat, trois états distincts (exécution, conformité, analyse Nora) et quatre onglets. Les critères et l'historique restent une variante de la synthèse. Une déclaration n'est pas présentée comme une preuve. Un dossier incomplet dit ce qui n'est pas établi. Le retour vers Nora joint le bilan et le retire sans envoyer de message. Le suivi conserve l'accès au bilan lorsqu'un résultat existe. Le rail reste à 246 CSS px et la police produit reste Inter. Les protections de provenance, de consultation et de snapshot du cycle précédent ne sont pas reprises.
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 0f04d27c..5c70469e 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -1,3 +1,4 @@
+| 2026-12-01 | Finalisation convergence UX | Masquage d'une reformulation, registre métier, onglets répartis, historique consultable, contexte Nora partagé | Revue Morris de la finalisation C4 |
 | 2026-12-01 | Convergence résultats et preuves | Sept références v0.19, registre par intervention, critères en variante, retour Nora retirable, rectangles stables à 0 CSS px | Revue Morris de C4 |
 | 2026-12-01 | Finalisation continuité de projet | Identité de tour stable, snapshot sélectionné relu au point d'effet, lecteurs du dossier sur le tour, acquis étayé sans faux fait | Revue Morris avant C4 |
 | 2026-12-01 | Continuité de projet | Résolution serveur du dossier, tour unique, capitalisation distincte, contrat correctif filié, accès relu avant restitution | Revue Morris avant C4 |
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 84872ee1..1cb34491 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -5,6 +5,7 @@ import { useParams, useRouter, useSearchParams } from "next/navigation";
 import { ProjectChrome } from "@/components/figma/ProjectChrome";
 import { PersonalSpaceOpenSignal } from "@/components/portfolio/PersonalSpaceOpenSignal";
 import { NoraConversation } from "@/components/figma/NoraConversation";
+import { RealizationContextPanel } from "@/components/figma/RealizationContextPanel";
 import { CursorRealizationSurface } from "@/components/figma/CursorRealizationSurface";
 import { TravailViewer, type TravailViewerResource } from "@/components/figma/TravailViewer";
 import { ContractViewer, type ContractViewerModel } from "@/components/figma/ContractViewer";
@@ -4010,79 +4011,7 @@ export default function ProjectPage() {
                 }
               />
             ) : dossierAttachment?.attemptId ? (
-              <div
-                className="fig-inspector fig-dossier-context-panel"
-                data-testid="dossier-context-panel"
-                data-figma-frame="12.09"
-              >
-                <p className="fig-kicker">CONTEXTE JOINT</p>
-                <h2 className="fig-inspector-title">Bilan sélectionné</h2>
-                <p className="fig-travail-viewer-meta">
-                  Bilan, manifeste et références vérifiables accessibles selon les droits.
-                </p>
-                <div className="fig-inspector-rule" aria-hidden />
-                <div className="fig-dossier-context-stack">
-                  <div className="fig-inspector-card">
-                    <p className="fig-inspector-card-title">PROJET</p>
-                    <p className="fig-inspector-card-body">{projectName ?? "Projet"}</p>
-                  </div>
-                  <div className="fig-inspector-card">
-                    <p className="fig-inspector-card-title">BILAN</p>
-                    <p className="fig-inspector-card-body">
-                      {dossierAttachment.attemptId}
-                      {dossierAttachment.verdictD8
-                        ? ` · ${dossierAttachment.verdictD8}`
-                        : ""}
-                    </p>
-                  </div>
-                  <div className="fig-inspector-card">
-                    <p className="fig-inspector-card-title">INTERVENTION</p>
-                    <p className="fig-inspector-card-body">
-                      {dossierAttachment.interventionId ?? "Non établie pour ce contrat"}
-                    </p>
-                  </div>
-                  <div className="fig-inspector-card">
-                    <p className="fig-inspector-card-title">CONTRAT</p>
-                    <p className="fig-inspector-card-body">
-                      {dossierAttachment.contractId ?? "—"}
-                      {dossierAttachment.contractVersion != null
-                        ? ` · version ${dossierAttachment.contractVersion}`
-                        : ""}
-                    </p>
-                  </div>
-                  <div className="fig-inspector-card">
-                    <p className="fig-inspector-card-title">DOSSIER</p>
-                    <p className="fig-inspector-card-body">
-                      {dossierAttachment.dossierVersion != null
-                        ? `version ${dossierAttachment.dossierVersion}`
-                        : "version non établie"}
-                      {dossierAttachment.availability
-                        ? ` · ${
-                            dossierAttachment.availability === "authorized"
-                              ? "disponible"
-                              : dossierAttachment.availability === "requalified"
-                                ? "version sélectionnée obsolète"
-                                : dossierAttachment.availability === "restricted"
-                                  ? "inaccessible"
-                                  : dossierAttachment.availability === "unavailable"
-                                    ? "contenu non disponible"
-                                    : dossierAttachment.availability
-                          }`
-                        : ""}
-                    </p>
-                  </div>
-                </div>
-                <div className="fig-inspector-card" style={{ marginTop: 12 }}>
-                  <p className="fig-inspector-card-title">Toujours sous contrôle du Pilote</p>
-                  <p className="fig-inspector-card-body">
-                    Ce retour n&apos;autorise ni nouveau run ni publication Git ; toute suite
-                    requiert un mandat D6.
-                  </p>
-                </div>
-                <p className="fig-travail-viewer-meta" style={{ marginTop: 12 }}>
-                  Source liée : Résultats &amp; preuves / lecture seule
-                </p>
-              </div>
+              <RealizationContextPanel projectName={projectName} attachment={dossierAttachment} />
             ) : (
             <div className="fig-inspector" data-testid="travail-aside-inspector">
               <p className="fig-kicker">Contexte projet</p>
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 2822aeb0..47894f87 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -16,6 +16,7 @@ import {
   attemptActivityLabel,
   attemptSituation,
   attemptStatusLabel,
+  registerActivityLabel,
   attemptTone,
   authorizationOutcome,
   consultationDismissReleases,
@@ -43,12 +44,20 @@ function displayedSnapshot(limits: string[] | undefined): string | null {
 }
[blank-context]
 function qualificationHistory(
-  history: Array<{ at?: unknown; verdict?: unknown; requalifyReason?: unknown }> | undefined,
-): Array<{ at?: string | null; verdict?: string | null; requalifyReason?: string | null }> {
+  history: Array<{
+    at?: unknown;
+    verdict?: unknown;
+    requalifyReason?: unknown;
+    snapshotRef?: unknown;
+    rubrics?: unknown;
+  }> | undefined,
+) {
   return (history ?? []).map((entry) => ({
     at: typeof entry.at === "string" ? entry.at : null,
     verdict: typeof entry.verdict === "string" ? entry.verdict : null,
     requalifyReason: typeof entry.requalifyReason === "string" ? entry.requalifyReason : null,
+    snapshotRef: typeof entry.snapshotRef === "string" ? entry.snapshotRef : null,
+    rubrics: Array.isArray(entry.rubrics) ? (entry.rubrics as D8Rubric[]) : null,
   }));
 }
 import { assessRealizationDossier, dossierIsListed } from "@/domains/execution/realization-dossier";
@@ -219,7 +228,14 @@ export type ResultsReferencePreview = {
     dossier?: BilanDossierStructured | null;
     qualificationId?: string | null;
     snapshotRef?: string | null;
-    history?: Array<{ at?: string | null; verdict?: string | null; requalifyReason?: string | null }>;
+    history?: Array<{
+      at?: string | null;
+      verdict?: string | null;
+      requalifyReason?: string | null;
+      snapshotRef?: string | null;
+      rubrics?: D8Rubric[] | null;
+    }>;
+    heldHandoff?: string | null;
   };
 };
[blank-context]
@@ -330,7 +346,14 @@ export function CursorRealizationSurface(props: {
     dossier?: BilanDossierStructured | null;
     qualificationId?: string | null;
     snapshotRef?: string | null;
-    history?: Array<{ at?: string | null; verdict?: string | null; requalifyReason?: string | null }>;
+    history?: Array<{
+      at?: string | null;
+      verdict?: string | null;
+      requalifyReason?: string | null;
+      snapshotRef?: string | null;
+      rubrics?: D8Rubric[] | null;
+    }>;
+    heldHandoff?: string | null;
   } | null>(props.referencePreview?.bilan ?? null);
   const [bilanTab, setBilanTab] = useState<BilanTab>(props.referencePreview?.tab ?? "synthese");
   const [status, setStatus] = useState("");
@@ -808,6 +831,7 @@ export function CursorRealizationSurface(props: {
           qualificationId: j.qualification.id ?? null,
           snapshotRef: displayedSnapshot(j.qualification.limits),
           history: qualificationHistory(j.qualification.history),
+          heldHandoff: handoff?.reportMarkdown ?? null,
         });
         setPendingRequalify({
           attemptId: attempt.attemptId,
@@ -830,6 +854,7 @@ export function CursorRealizationSurface(props: {
         qualificationId: j.qualification!.id ?? null,
         snapshotRef: displayedSnapshot(j.qualification!.limits),
         history: qualificationHistory(j.qualification!.history),
+        heldHandoff: handoff?.reportMarkdown ?? null,
       });
       props.onPilotConsulted?.({
         kind: mode === "results" ? "bilan" : "result",
@@ -2121,9 +2146,7 @@ export function CursorRealizationSurface(props: {
                                 )}
                             </span>
                             <span className="fig-results-bilan-meta">
-                              {a.live.lastActivitySummary && a.live.lastActivitySummary.length <= 80
-                                ? a.live.lastActivitySummary
-                                : attemptStatusLabel(a.status)}
+                              {registerActivityLabel(a.live.lastActivitySummary, a.status)}
                             </span>
                           </button>
                         </li>
@@ -2168,6 +2191,7 @@ export function CursorRealizationSurface(props: {
                   });
                 }}
                 history={bilan.history}
+                heldHandoff={bilan.heldHandoff}
                 initialSynthesisVariant={props.referencePreview?.variant}
                 identity={{
                   interventionLabel: focusIntervention,
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
index 92cdfa3c..db4d28ab 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
@@ -108,10 +108,28 @@ const EVALUATION_LABEL: Record<string, string> = {
   unknown: "Non établi",
 };
[blank-context]
+type HeldHistory = {
+  at?: string | null;
+  verdict?: string | null;
+  requalifyReason?: string | null;
+  snapshotRef?: string | null;
+  rubrics?: D8Rubric[] | null;
+};
+
+function businessVerdict(raw: string, fallback: string): string {
+  const text = raw.trim();
+  if (!text || text === "UNKNOWN") return fallback;
+  if (text === "PARTIAL") return "Qualification partielle. La conformité n'est pas établie.";
+  if (text === "PASS") return "Qualification établie sur les preuves détenues.";
+  if (text === "FAIL" || text === "FAILED") return "La qualification constate un écart.";
+  return text;
+}
+
 function CriteriaAndHistory(props: {
   evaluations: NonNullable<D8Rubric["evaluations"]>;
-  history: Array<{ at?: string | null; verdict?: string | null; requalifyReason?: string | null }>;
+  history: HeldHistory[];
 }) {
+  const [open, setOpen] = useState<number | null>(null);
   return (
     <div data-testid="bilan-criteria-history">
       <h3 className="fig-proof-card-rubrique">CRITÈRES DU CONTRAT</h3>
@@ -150,9 +168,22 @@ function CriteriaAndHistory(props: {
           props.history.map((entry, index) => (
             <div key={`${entry.at ?? "historique"}-${index}`} className="fig-bilan-table-row">
               <span>{entry.at ?? "date non établie"}</span>
-              <span>{entry.verdict ?? "verdict non établi"}</span>
-              <span>{entry.requalifyReason ?? "requalification"}</span>
-              <span>snapshot précédent conservé</span>
+              <span>{businessVerdict(entry.verdict ?? "", "verdict non établi")}</span>
+              <span>{entry.snapshotRef ? `Snapshot ${entry.snapshotRef}` : "snapshot non conservé"}</span>
+              <span>
+                {entry.rubrics?.length ? (
+                  <button
+                    type="button"
+                    className="fig-cv-link"
+                    data-testid={`bilan-history-${index}`}
+                    onClick={() => setOpen(open === index ? null : index)}
+                  >
+                    {open === index ? "Fermer la version" : "Consulter cette version"}
+                  </button>
+                ) : (
+                  "Version non conservée"
+                )}
+              </span>
             </div>
           ))
         ) : (
@@ -164,6 +195,19 @@ function CriteriaAndHistory(props: {
           </div>
         )}
       </div>
+      {open != null && props.history[open]?.rubrics?.length ? (
+        <article className="fig-proof-card" data-testid="bilan-history-reading">
+          <p className="fig-proof-card-rubrique">VERSION HISTORIQUE</p>
+          <p className="fig-proof-card-fact">
+            Snapshot {props.history[open]?.snapshotRef ?? "non conservé"}. Cette lecture ne relance aucune qualification.
+          </p>
+          {props.history[open]?.rubrics?.map((rubric) => (
+            <p key={rubric.key} className="fig-proof-card-fact">
+              {rubric.title} — {rubric.content}
+            </p>
+          ))}
+        </article>
+      ) : null}
     </div>
   );
 }
@@ -224,7 +268,8 @@ export function RealizationBilan(props: {
   activeTab: BilanTab;
   onTabChange: (tab: BilanTab) => void;
   onDiscussWithNora?: () => void;
-  history?: Array<{ at?: string | null; verdict?: string | null; requalifyReason?: string | null }>;
+  history?: HeldHistory[];
+  heldHandoff?: string | null;
   initialSynthesisVariant?: "bilan" | "criteres";
   identity?: {
     interventionLabel?: string | null;
@@ -270,10 +315,10 @@ export function RealizationBilan(props: {
       ? "Synthèse Studio"
       : analysis.provenance === "INCOMPLETE"
         ? "Analyse incomplète"
-        : analysis.provenance === "UNAVAILABLE"
+        : analysis.provenance === "UNAVAILABLE" || !analysis.summary?.trim()
           ? "Non produite"
           : analysis.opinion === "reserved"
-        ? "Disponible · avec réserves"
+        ? "Analyse disponible, avec réserves"
         : analysis.opinion === "favorable"
           ? "Avis favorable"
           : `${OPINION_LABEL[analysis.opinion]}${analysis.provenance === "NORA_SUBSTITUTE" ? " · substitution" : ""}`
@@ -480,7 +525,7 @@ export function RealizationBilan(props: {
               testId="bilan-rubric-verdict"
               rubrique="CONCLUSION ET SUITE"
               facts={[
-                rubricText(byKey, "verdict", d8Label),
+                businessVerdict(rubricText(byKey, "verdict", d8Label), d8Label),
                 ...(analysis?.recommendations.length
                   ? analysis.recommendations
                   : [
@@ -634,6 +679,14 @@ export function RealizationBilan(props: {
                 `Intégrité : ${d?.integrityHash ?? "non établie"}`,
               ]}
             />
+            {props.heldHandoff ? (
+              <article className="fig-proof-card" data-testid="bilan-held-handoff">
+                <p className="fig-proof-card-rubrique">HANDOFF DÉTENU</p>
+                <pre className="fig-followup-raw">{props.heldHandoff}</pre>
+              </article>
+            ) : (
+              <p className="fig-cv-meta">Le handoff n&apos;est pas détenu dans cette consultation. Aucun lien n&apos;est proposé.</p>
+            )}
             <ProofCard
               rubrique="PRODUCTIONS GIT"
               facts={[
@@ -725,7 +778,7 @@ export function RealizationBilan(props: {
               IMPACT PROJET / QUALIFICATION D8
             </p>
             <p className="fig-bilan-nora-body">
-              {rubricText(byKey, "verdict", `Verdict : ${props.verdict || "UNKNOWN"}`)}
+              {businessVerdict(rubricText(byKey, "verdict", d8Label), d8Label)}
             </p>
             {props.onDiscussWithNora ? (
               <button
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationContextPanel.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationContextPanel.tsx
new file mode 100644
index 00000000..30e82a17
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationContextPanel.tsx
@@ -0,0 +1,78 @@
+"use client";
+
+import type { DossierComposerAttachment } from "@/domains/conversation/dossier-composer-attachment";
+
+function availabilityLabel(value: string | null | undefined): string {
+  if (value === "authorized") return "disponible";
+  if (value === "requalified") return "version sélectionnée obsolète";
+  if (value === "restricted") return "inaccessible";
+  if (value === "unavailable") return "contenu non disponible";
+  return value ?? "";
+}
+
+/** Shared 12.09 context. The product page and the visual harness use this panel. */
+export function RealizationContextPanel(props: {
+  projectName?: string | null;
+  attachment: DossierComposerAttachment;
+}) {
+  const attachment = props.attachment;
+  const availability = availabilityLabel(attachment.availability);
+  return (
+    <div
+      className="fig-inspector fig-dossier-context-panel"
+      data-testid="dossier-context-panel"
+      data-figma-frame="12.09"
+    >
+      <p className="fig-kicker">CONTEXTE JOINT</p>
+      <h2 className="fig-inspector-title">Bilan sélectionné</h2>
+      <p className="fig-travail-viewer-meta">
+        Bilan, manifeste et références vérifiables accessibles selon les droits.
+      </p>
+      <div className="fig-inspector-rule" aria-hidden />
+      <div className="fig-dossier-context-stack">
+        <div className="fig-inspector-card">
+          <p className="fig-inspector-card-title">PROJET</p>
+          <p className="fig-inspector-card-body">{props.projectName ?? "Projet"}</p>
+        </div>
+        <div className="fig-inspector-card">
+          <p className="fig-inspector-card-title">BILAN</p>
+          <p className="fig-inspector-card-body">
+            {attachment.attemptId}
+            {attachment.verdictD8 ? ` · ${attachment.verdictD8}` : ""}
+          </p>
+        </div>
+        <div className="fig-inspector-card">
+          <p className="fig-inspector-card-title">INTERVENTION</p>
+          <p className="fig-inspector-card-body">
+            {attachment.interventionId ?? "Non établie pour ce contrat"}
+          </p>
+        </div>
+        <div className="fig-inspector-card">
+          <p className="fig-inspector-card-title">CONTRAT</p>
+          <p className="fig-inspector-card-body">
+            {attachment.contractId ?? "—"}
+            {attachment.contractVersion != null ? ` · version ${attachment.contractVersion}` : ""}
+          </p>
+        </div>
+        <div className="fig-inspector-card">
+          <p className="fig-inspector-card-title">DOSSIER</p>
+          <p className="fig-inspector-card-body">
+            {attachment.dossierVersion != null
+              ? `version ${attachment.dossierVersion}`
+              : "version non établie"}
+            {availability ? ` · ${availability}` : ""}
+          </p>
+        </div>
+      </div>
+      <div className="fig-inspector-card" style={{ marginTop: 12 }}>
+        <p className="fig-inspector-card-title">Toujours sous contrôle du Pilote</p>
+        <p className="fig-inspector-card-body">
+          Ce retour n&apos;autorise ni nouveau run ni publication Git ; toute suite requiert un mandat.
+        </p>
+      </div>
+      <p className="fig-travail-viewer-meta" style={{ marginTop: 12 }}>
+        Source liée : Résultats &amp; preuves / lecture seule
+      </p>
+    </div>
+  );
+}
diff --git a/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx b/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx
index 247bf5f5..e7b2ad58 100644
--- a/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx
@@ -6,6 +6,7 @@ import { ProjectChrome } from "./ProjectChrome";
 import { RealizationFollowup, type FollowupProduction } from "./RealizationFollowup";
 import { projectRealizationFollowup, type FollowupAction } from "./realization-followup";
 import { NoraConversation } from "./NoraConversation";
+import { RealizationContextPanel } from "./RealizationContextPanel";
 import { CursorRealizationSurface } from "./CursorRealizationSurface";
 import {
   finishedReferenceIdentity,
@@ -61,7 +62,18 @@ export function VisualReferenceFrame(props: {
   const resultsFrame = ["12.08", "12.08b", "12.11", "12.12", "12.13"].includes(frame);
   if (frame === "12.09") {
     return (
-      <ProjectChrome projectId="visual-reference" projectName={identity.projectName} surface="travail" loadState="ready">
+      <ProjectChrome
+        projectId="visual-reference"
+        projectName={identity.projectName}
+        surface="travail"
+        loadState="ready"
+        travailLayout="split"
+        travailHero={{
+          kicker: "ESPACE PROJET  /  REPRENDRE AVEC NORA",
+          title: "Reprendre avec Nora",
+          sub: "Depuis un bilan, revenir au fil avec une référence jointe au message, sans déclenchement automatique.",
+        }}
+      >
         <NoraConversation
           messages={[
             { id: "m1", role: "assistant", content: "Le bilan joint est un exemple. Je ne lance ni analyse ni réalisation.", status: "complete" },
@@ -71,8 +83,28 @@ export function VisualReferenceFrame(props: {
           onDraft={setDraft}
           onSend={ignore}
           embeddedInStage
-          dossierAttachment={{ attemptId: "res-007", contractId: "ex-007", dossierVersion: 1, verdictD8: "Qualification partielle" }}
+          layoutMode="split"
+          dossierAttachment={{
+            attemptId: "res-007",
+            contractId: "EX-007",
+            dossierVersion: 1,
+            verdictD8: "Qualification partielle",
+          }}
           onRemoveDossierAttachment={ignore}
+          aside={
+            <RealizationContextPanel
+              projectName={identity.projectName}
+              attachment={{
+                attemptId: "res-007",
+                contractId: "EX-007",
+                contractVersion: 2,
+                interventionId: "INT-01 · Fiabiliser les validations",
+                dossierVersion: 1,
+                verdictD8: "Qualification partielle",
+                availability: "authorized",
+              }}
+            />
+          }
         />
       </ProjectChrome>
     );
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
index 1b4ec375..d9284636 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
@@ -99,6 +99,24 @@ export function attemptStatusLabel(status: string | null | undefined): string {
   return ATTEMPT_STATUS[status] ?? "État à confirmer";
 }
[blank-context]
+/** Register line. An observed finish is not a conformity verdict. */
+export function registerActivityLabel(
+  summary: string | null | undefined,
+  status: string | null | undefined,
+): string {
+  const text = (summary ?? "").trim();
+  const observed = text.match(/^SDK_OBSERVED_([A-Za-z0-9_]+)$/);
+  if (observed) {
+    const kind = observed[1].toLowerCase();
+    if (kind === "finished" || kind === "completed") return "Exécution observée comme terminée";
+    if (kind === "failed") return "Exécution observée comme non aboutie";
+    if (kind === "stopped" || kind === "cancelled") return "Exécution observée comme arrêtée";
+    return "Exécution observée";
+  }
+  if (!text || text.length > 80 || /[A-Z]{2,}_/.test(text)) return attemptStatusLabel(status);
+  return text;
+}
+
 export function blockedReasonLabel(reason: string): string {
   if (reason.startsWith("UNKNOWN_RESTRICTIONS:")) {
     return "Une restriction déterminante n'est pas encore levée.";
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 7fd5b485..04d88421 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -6997,9 +6997,8 @@
 }
 .fig-bilan-table-row span {
   min-width: 0;
-  overflow: hidden;
-  text-overflow: ellipsis;
-  white-space: nowrap;
+  overflow-wrap: anywhere;
+  white-space: normal;
 }
 .fig-bilan-table-row.is-empty { color: #a3b0c7; }
[blank-context]
@@ -7995,19 +7994,22 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
 }
 .fig-results-bilan-card.is-selected {
   background: #242c4b;
+  border-color: #7477ed;
 }
 .fig-results-bilan-kicker {
-  font-size: 10px;
+  font-size: 11px;
   font-weight: 600;
   color: #7477ed;
 }
 .fig-results-bilan-title {
-  font-size: 13px;
-  font-weight: 600;
+  font-size: 14px;
+  font-weight: 650;
+  line-height: 1.3;
   color: #f3f5ff;
 }
 .fig-results-bilan-meta {
-  font-size: 11px;
+  font-size: 12px;
+  line-height: 1.35;
   color: #a3b0c7;
 }
[blank-context]
@@ -8041,13 +8043,24 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   -webkit-box-orient: vertical;
 }
[blank-context]
-.fig-bilan-tabs {
+.fig-bilan-tabs:not(.fig-bilan-tabs--spread) {
   display: flex;
   flex-wrap: wrap;
   gap: 20px;
   border-bottom: 1px solid #2b3850;
   padding-bottom: 6px;
 }
+.fig-bilan-tabs--spread {
+  display: grid;
+  grid-template-columns: repeat(4, minmax(0, 1fr));
+  gap: 8px;
+}
+.fig-bilan-tabs--spread .fig-bilan-tab {
+  text-align: center;
+  padding: 8px 4px;
+  font-size: 12px;
+  letter-spacing: 0.04em;
+}
 .fig-bilan-tabs .btn,
 .fig-bilan-tabs .btn.secondary {
   background: transparent;
diff --git a/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts b/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
index a71ca57a..ce13701f 100644
--- a/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
@@ -205,10 +205,10 @@ export function resultsReferencePreview(frame: string, incomplete: boolean): Res
   const tab: BilanTab =
     frame === "12.11" ? "livrables" : frame === "12.12" ? "git" : frame === "12.13" ? "ecarts" : "synthese";
   const attempts = [
-    exampleAttempt("res-007", "ex-007", "EX-007", 2, "Qualification partielle · avis réservé"),
-    exampleAttempt("res-006", "ex-006", "EX-006", 1, "Avis favorable"),
-    exampleAttempt("res-005", "ex-005", "EX-005", 1, "Résultat partiel"),
-    exampleAttempt("res-003", "ex-003", "EX-003", 1, "Avis favorable"),
+    exampleAttempt("res-007", "ex-007", "EX-007", 2, "Exécution terminée · analyse disponible"),
+    exampleAttempt("res-006", "ex-006", "EX-006", 1, "Exécution terminée · analyse disponible"),
+    exampleAttempt("res-005", "ex-005", "EX-005", 1, "Exécution terminée · qualification partielle"),
+    exampleAttempt("res-003", "ex-003", "EX-003", 1, "Exécution terminée · analyse disponible"),
   ];
   const contracts = [
     exampleContract("ex-007", "EX-007", 2, "int-01", "Contrôler les erreurs de validation"),
@@ -248,6 +248,7 @@ export function resultsReferencePreview(frame: string, incomplete: boolean): Res
             testsCapturedState: "unknown",
           },
           history: [],
+          heldHandoff: null,
         }
       : {
           verdict: "PARTIAL",
@@ -268,6 +269,23 @@ export function resultsReferencePreview(frame: string, incomplete: boolean): Res
             },
           ],
           limits: ["STUDIO_SNAPSHOT:exemple"],
+          heldHandoff: "Review Handoff d'exemple. Les tests déclarés ne sont pas une preuve capturée.",
+          history: [
+            {
+              at: "2026-11-30T09:00:00.000Z",
+              verdict: "PARTIAL",
+              requalifyReason: "preuves complémentaires",
+              snapshotRef: "exemple-v1",
+              rubrics: [
+                {
+                  key: "evaluation",
+                  title: "Évaluation précédente",
+                  content: "Version V1 conservée : les traces de tests étaient absentes.",
+                  coverage: "PARTIAL",
+                },
+              ],
+            },
+          ],
           noraAnalysisKind: "NORA_COGNITIVE",
           analysis: {
             opinion: "reserved",
@@ -326,7 +344,6 @@ export function resultsReferencePreview(frame: string, incomplete: boolean): Res
               { reference: "src/validation/rules.ts", operation: "created", source: "git", observation: "observed", proofLevel: "held", limit: null },
             ],
           },
-          history: [{ at: "2026-12-01T08:40:00.000Z", verdict: "PARTIAL", requalifyReason: "preuves incomplètes" }],
         },
   };
 }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/provider-simulated-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/provider-simulated-qualification.ts
index ca449d53..bc15fc60 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/provider-simulated-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/provider-simulated-qualification.ts
@@ -55,6 +55,7 @@ export const SIM_PROMPTS = {
   S11: "Compare deux options simples pour un pilote, avec avantages et limites.",
   S12: "SIM_INVALID_SCHEMA_PROBE",
   C3: "Prépare la suite pour corriger les écarts identifiés dans le bilan joint.",
+  C4S: "Reformule le constat du bilan joint sans recopier son énoncé.",
 } as const;
[blank-context]
 const SCENARIOS: Record<string, NoraTurnQualification> = {
@@ -452,6 +453,13 @@ const SCENARIOS: Record<string, NoraTurnQualification> = {
     },
   }),
[blank-context]
+  [SIM_PROMPTS.C4S]: base({
+    goal: "Reformuler un constat déjà détenu",
+    replyDraft:
+      "Le constat du dossier joint se confirme par la pièce capturée, sans que je reprenne son libellé.",
+    intents: [],
+  }),
+
   [SIM_PROMPTS.C3]: base({
     goal: "Préparer une suite corrective à partir du bilan joint",
     replyDraft:
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 99ccd1ac..d5787ba0 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -40,8 +40,12 @@ import {
   selectRelevantKnowledgeContext,
 } from "@/domains/knowledge/service";
 import {
+  dependentSelectionRestricted,
+  maskDependentTurn,
   redactRestrictedText,
   scrubRestrictedValue,
+  WITHHELD_DERIVED_RESPONSE,
+  withheldAssistantMessageIds,
   withheldDerivedStatements,
 } from "@/domains/knowledge/derived-consultation";
 import { getDocumentRevision, listDocuments } from "@/domains/document/service";
@@ -501,7 +505,9 @@ export async function listMessages(pilotId: string, preparationId: string) {
     .orderBy(asc(messages.ordinal));
   // E07 — project technical mission dumps as métier text (no DB rewrite).
   const hidden = await withheldDerivedStatements(pilotId, preparationId);
+  const masked = await withheldAssistantMessageIds(pilotId, ctx.conversation.id);
   return rows.map((m) => {
+    if (masked.has(m.id)) return { ...m, content: WITHHELD_DERIVED_RESPONSE };
     const projected =
       m.role === "assistant" && isTechnicalMissionAssistantContent(m.content, m.generationId)
         ? projectMetierMissionMessage(m.content)
@@ -620,7 +626,8 @@ export async function lookupDurableTurnByClientKey(
   });
[blank-context]
   const hidden = await withheldDerivedStatements(pilotId, preparationId);
-  return scrubRestrictedValue(
+  const restricted = await dependentSelectionRestricted(pilotId, row.resultJson);
+  const projected = scrubRestrictedValue(
     {
       found: true,
       turnCommandId: row.id,
@@ -637,6 +644,7 @@ export async function lookupDurableTurnByClientKey(
     },
     hidden,
   );
+  return restricted ? maskDependentTurn(projected) : projected;
 }
[blank-context]
 /**
@@ -1499,6 +1507,11 @@ export async function postUserMessageAndNora(
[blank-context]
   if (reserved.kind === "replay") {
     const hiddenDerived = await withheldDerivedStatements(pilotId, preparationId);
+    const restrictedReplay = await dependentSelectionRestricted(pilotId, reserved.resultJson);
+    const presentReplay = <T,>(value: T) => {
+      const scrubbed = scrubRestrictedValue(value, hiddenDerived);
+      return restrictedReplay ? maskDependentTurn(scrubbed) : scrubbed;
+    };
     emitObs({
       event_name: "d3.turn.replay",
       component: "d3.conversation",
@@ -1513,18 +1526,15 @@ export async function postUserMessageAndNora(
     if (reserved.resultJson && reserved.status === "COMPLETE") {
       try {
         const parsed = JSON.parse(reserved.resultJson) as TurnResult;
-        return scrubRestrictedValue(
-          {
-            ...parsed,
-            operationId: reserved.operationId,
-            requestId,
-            idempotentReplay: true,
-            // Preserve factual decision flag from the stored terminal payload.
-            humanDecisionCreated: Boolean(parsed.humanDecisionCreated),
-            reconciled: reserved.reconciled,
-          },
-          hiddenDerived,
-        );
+        return presentReplay({
+          ...parsed,
+          operationId: reserved.operationId,
+          requestId,
+          idempotentReplay: true,
+          // Preserve factual decision flag from the stored terminal payload.
+          humanDecisionCreated: Boolean(parsed.humanDecisionCreated),
+          reconciled: reserved.reconciled,
+        });
       } catch {
         /* fall through */
       }
@@ -1574,29 +1584,26 @@ export async function postUserMessageAndNora(
         resultJson: reserved.resultJson,
         fromJsonEffects: replayKnowledgeEffects,
       });
-      return scrubRestrictedValue(
-        {
-          operationId: reserved.operationId,
-          requestId,
-          status: reserved.status,
-          idempotentReplay: true,
-          generationId: reserved.generationId,
-          userMessageId: reserved.userMessageId,
-          assistantMessageId: reserved.assistantMessageId,
-          humanDecisionCreated: resolved.humanDecisionCreated,
-          pilotageEffect: resolved.pilotageEffect,
-          pilotageEffects: resolved.pilotageEffects,
-          reconciled: reserved.reconciled,
-          noraMode: "replay-terminal",
-          capitalisation: reconstituted.capitalisation,
-          capitalisationLimit: reconstituted.capitalisationLimit,
-          documentSave: reconstituted.documentSave,
-          knowledgeEffects,
-        },
-        hiddenDerived,
-      );
+      return presentReplay({
+        operationId: reserved.operationId,
+        requestId,
+        status: reserved.status,
+        idempotentReplay: true,
+        generationId: reserved.generationId,
+        userMessageId: reserved.userMessageId,
+        assistantMessageId: reserved.assistantMessageId,
+        humanDecisionCreated: resolved.humanDecisionCreated,
+        pilotageEffect: resolved.pilotageEffect,
+        pilotageEffects: resolved.pilotageEffects,
+        reconciled: reserved.reconciled,
+        noraMode: "replay-terminal",
+        capitalisation: reconstituted.capitalisation,
+        capitalisationLimit: reconstituted.capitalisationLimit,
+        documentSave: reconstituted.documentSave,
+        knowledgeEffects,
+      });
     }
-    return scrubRestrictedValue(
+    return presentReplay(
       {
         operationId: reserved.operationId,
         requestId,
@@ -1609,9 +1616,7 @@ export async function postUserMessageAndNora(
         pilotageEffect: null,
         reconciled: reserved.reconciled,
         noraMode: reserved.status === "COMPLETE" ? "deterministic-fixture" : "replay-terminal",
-      },
-      hiddenDerived,
-    );
+      });
   }
[blank-context]
   emitObs({
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts b/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
index cd71047e..46b51817 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
@@ -4,9 +4,13 @@
  */
 import { and, eq } from "drizzle-orm";
 import { db } from "@/db/client";
-import { effectAttempts, knowledgeAcquis } from "@/db/schema";
+import { conversationTurnCommands, effectAttempts, knowledgeAcquis } from "@/db/schema";
 import { resolveStudioRestitutionAccess } from "@/domains/proofs/studio-qualification";
[blank-context]
+/** Shown when a reply depends on a source that can no longer be segmented safely. */
+export const WITHHELD_DERIVED_RESPONSE =
+  "Réponse retirée : elle dépend d'une source dont l'accès courant ne permet plus la restitution.";
+
 function realizationAttemptId(provenanceJson: string): string | null {
   try {
     const parsed = JSON.parse(provenanceJson) as {
@@ -110,6 +114,75 @@ export function scrubRestrictedValue<T>(value: T, hidden: string[]): T {
   return value;
 }
[blank-context]
+export function attemptIdFromRealizationSelection(selection: string | null | undefined): string | null {
+  if (!selection?.startsWith("dossier:")) return null;
+  const attemptId = selection.slice("dossier:".length).split(":")[0]?.trim() ?? "";
+  return attemptId.startsWith("efx_") ? attemptId : null;
+}
+
+function selectionFromResult(resultJson: string | null | undefined): string | null {
+  if (!resultJson) return null;
+  try {
+    const parsed = JSON.parse(resultJson) as { realizationSelection?: unknown };
+    return typeof parsed.realizationSelection === "string" ? parsed.realizationSelection : null;
+  } catch {
+    return null;
+  }
+}
+
+/** A bound realization whose current right is refused. Unbound turns stay independent. */
+export async function dependentSelectionRestricted(
+  pilotId: string,
+  resultJson: string | null | undefined,
+): Promise<boolean> {
+  const attemptId = attemptIdFromRealizationSelection(selectionFromResult(resultJson));
+  if (!attemptId) return false;
+  return !(await attemptStillConsultable(pilotId, attemptId));
+}
+
+/**
+ * Assistant replies of turns bound to a realization that is no longer consultable.
+ * The whole reply is masked: a paraphrase cannot be separated safely from its source.
+ */
+export async function withheldAssistantMessageIds(
+  pilotId: string,
+  conversationId: string,
+): Promise<Set<string>> {
+  const turns = await db
+    .select({
+      assistantMessageId: conversationTurnCommands.assistantMessageId,
+      resultJson: conversationTurnCommands.resultJson,
+    })
+    .from(conversationTurnCommands)
+    .where(eq(conversationTurnCommands.conversationId, conversationId));
+  const verdict = new Map<string, boolean>();
+  const masked = new Set<string>();
+  for (const turn of turns) {
+    const attemptId = attemptIdFromRealizationSelection(selectionFromResult(turn.resultJson));
+    if (!attemptId || !turn.assistantMessageId) continue;
+    let allowed = verdict.get(attemptId);
+    if (allowed === undefined) {
+      allowed = await attemptStillConsultable(pilotId, attemptId);
+      verdict.set(attemptId, allowed);
+    }
+    if (!allowed) masked.add(turn.assistantMessageId);
+  }
+  return masked;
+}
+
+/** Read projection of a turn whose source can no longer be restituted. Storage is unchanged. */
+export function maskDependentTurn<T>(value: T): T {
+  if (!value || typeof value !== "object") return value;
+  return {
+    ...(value as Record<string, unknown>),
+    capitalisation: [],
+    capitalisationAttempted: [],
+    knowledgeEffects: undefined,
+    turnProjection: null,
+    derivedConsultation: "withheld",
+  } as T;
+}
+
 export function redactRestrictedText(text: string, hidden: string[]): string {
   let out = text;
   for (const statement of hidden) {
diff --git a/projects/sfia-studio-next/web/tests/integration/studio-c3-finalization.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/studio-c3-finalization.pg.test.ts
index 16ed352e..84fe6cf3 100644
--- a/projects/sfia-studio-next/web/tests/integration/studio-c3-finalization.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/studio-c3-finalization.pg.test.ts
@@ -17,6 +17,7 @@ import {
   effectAttempts,
   humanDecisions,
   knowledgeAcquis,
+  messages,
   realizationHandoffs,
   realizationQualifications,
   technicalContracts,
@@ -938,4 +939,90 @@ describe("C3 finalisation on the product path", () => {
       .where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
     expect(after.some((row) => row.statement.includes("version un") || row.statement.includes("version deux"))).toBe(false);
   }, 90_000);
+
+  it("S1 hides a reformulated reply after the source is revoked", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation("c4-s1");
+    const criterion =
+      "le critère source exact ne doit pas être recopié dans la reformulation du tour";
+    const paraphrase =
+      "Le constat du dossier joint se confirme par la pièce capturée, sans que je reprenne son libellé.";
+    const origin = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: contractBody("Instruction de la source autorisée"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const qualified = qualifyCursorRealization({
+      contractFingerprint: origin.fingerprint,
+      acceptanceCriteria: [criterion],
+      handoffStatus: "RECEIVED",
+      reportMarkdown: "Rapport qui ne contient pas la reformulation.",
+      manifest: { filesCreated: ["src/reprise.ts"], testsDeclared: ["reprise"], testsCaptured: ["reprise"] },
+      criterionEvidence: { [criterion]: { refs: ["proof:capture-exacte"], verified: true } },
+    });
+    const attempt = await executed({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: origin.contractId,
+      contractKey: origin.contractKey,
+      version: origin.version,
+      fingerprint: origin.fingerprint,
+      rubricsJson: JSON.stringify(qualified.rubrics),
+    });
+    await capitalizeAcquis(seeded.pilotId, seeded.preparationId, {
+      statement: "Connaissance indépendante du pilote, hors dossier.",
+      kind: "HYPOTHESIS",
+      provenance: { sourceKind: "pilot", sourceId: seeded.pilotId, epistemic: "hypothesized" },
+    });
+    const contractsBefore = await db
+      .select({ id: technicalContracts.id })
+      .from(technicalContracts)
+      .where(eq(technicalContracts.projectId, seeded.projectId));
+    const sent = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: `s1-${attempt.attemptId}`,
+      attemptId: attempt.attemptId,
+      snapshot: "snap-origin",
+      qualificationId: attempt.qualificationId,
+      content: SIM_PROMPTS.C4S,
+    });
+    expect(sent.status).toBe(200);
+    const independent = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: `s1-independent-${attempt.attemptId}`,
+      content: SIM_PROMPTS.S1,
+    });
+    expect(independent.status).toBe(200);
+    const before = await listMessages(seeded.pilotId, seeded.preparationId);
+    expect(before.map((message) => message.content).join("\n")).toContain(paraphrase);
+    await db.delete(realizationHandoffs).where(eq(realizationHandoffs.attemptId, attempt.attemptId));
+    const listed = await listMessages(seeded.pilotId, seeded.preparationId);
+    const visible = listed.map((message) => message.content).join("\n");
+    expect(visible).not.toContain(paraphrase);
+    expect(visible).not.toContain(criterion);
+    expect(visible).toContain("déploiement progressif");
+    const stored = await db.select({ content: messages.content }).from(messages);
+    expect(stored.some((row) => row.content.includes(paraphrase))).toBe(true);
+    const replay = await lookup(seeded.pilotId, seeded.preparationId, `s1-${attempt.attemptId}`);
+    expect(JSON.stringify(await replay.json())).not.toContain(paraphrase);
+    const context = await selectRelevantKnowledgeContext(
+      seeded.pilotId,
+      seeded.preparationId,
+      "que retenir",
+      { projectId: seeded.projectId },
+    );
+    expect(context.snippets.join("\n")).not.toContain(paraphrase);
+    expect(context.snippets.join("\n")).not.toContain(criterion);
+    expect(context.snippets.join("\n")).toContain("Connaissance indépendante du pilote");
+    const contractsAfter = await db
+      .select({ id: technicalContracts.id })
+      .from(technicalContracts)
+      .where(eq(technicalContracts.projectId, seeded.projectId));
+    expect(contractsAfter).toHaveLength(contractsBefore.length);
+  }, 90_000);
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts b/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
index 29aab364..f3c4a82b 100644
--- a/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
@@ -1,6 +1,7 @@
 import { describe, expect, it } from "vitest";
 import {
   attemptStatusLabel,
+  registerActivityLabel,
   authorizationOutcome,
   contractStatusLabel,
   attemptTone,
@@ -22,6 +23,10 @@ describe("realization presentation", () => {
     expect(contractStatusLabel("READY")).toBe("Prêt à réaliser");
     expect(attemptStatusLabel("PREPARED")).toBe("En attente de votre décision");
     expect(attemptStatusLabel("REQUIRES_REQUALIFICATION")).toBe("Contrat à réexaminer");
+    expect(registerActivityLabel("SDK_OBSERVED_FINISHED", "COMPLETED")).toBe(
+      "Exécution observée comme terminée",
+    );
+    expect(registerActivityLabel("SDK_OBSERVED_FINISHED", "COMPLETED")).not.toMatch(/conforme|réservé/i);
     expect(contractStatusLabel("DRAFT")).not.toBe("DRAFT");
   });
[blank-context]

```
