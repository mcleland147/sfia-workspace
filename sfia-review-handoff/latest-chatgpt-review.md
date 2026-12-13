# Review Pack — N07 lot technique et cognitif

Date : 13/12/2026, 20:15 Europe/Paris
Profil : CRITICAL
Base : da02885529c4beb4437dfbf21dc7790a1b949f2a
Candidat DEV : 9ceaf2f84921df8296715c0c6a1cfe2f26f68213
Arbre web : 54a588533f21046082810f63b92af5c991f462bc
Documentation : 02aa7fc568e103baf74e411c3bd94b5d67e1de3b
Cahier : 09de57a94e4b228db2382e594dde98c87b93f521
Handoff précédent : 1f5d74835b009b2a6fe3c68364342b2a504caefd

Avant de répondre à Morris, ChatGPT doit lire sfia/review-handoff, fichier sfia-review-handoff/latest-chatgpt-review.md, au SHA de cette publication, et le candidat feat/next-realization-bilan à 9ceaf2f84921df8296715c0c6a1cfe2f26f68213. RECETTE n'a pas été promue. Le rapport Cursor ne remplace pas le code distant.

## Git et environnements

feat/next-realization-bilan fast-forward depuis da0288552. origin/main 3532536d. Branche documentaire non mergée.

DEV : http://127.0.0.1:3100, PID 95067, next dev, worktree de construction. Le processus recharge ce worktree. Pas de BUILD_ID de production.

RECETTE inchangée : http://127.0.0.1:3200, SHA da0288552, BUILD_ID 8vcV0oo16WAcmId1Yp5KD, PID 10496. Aucune écriture. Aucune promotion.

Version 0.0.0-dev. NO RELEASE.

## Performance

Cause établie dans le code, pas chronométrée sur Procura.

GET /api/projects/[id] appelle listMessages puis listTurnProjections. Chaque message lié à un bilan appelait isCanonicalBilanRestricted, donc une lecture complète du bilan et de ses sources. Le cache de requête ne couvrait que GET /bilan.

Correction : la lecture du projet est dans le même cache de requête. Le verdict d'accessibilité d'une tentative et d'un bilan est réutilisé dans cette requête, puis oublié. Consulter le bilan ne fait plus window.location.assign : la surface change sans recharger le contexte.

Preuve déterministe : le test de deux fichiers Git dans une lecture réutilise la résolution ; une seconde requête recharge. 26 tests passent.

Non mesuré : les 30 à 40 secondes rapportées par Morris, ni un avant/après navigateur sur Procura. PERF-01 n'est pas fermé. L'en-tête Server-Timing du GET projet et du GET bilan permet de compter loads et reuses.

## Conversation et cognition

Le message final retire une ligne « Bilan non enregistré » écrite par Nora avant la persistance, puis ajoute une seule ligne « Bilan enregistré. » Test unitaire. Le parcours navigateur de cette séquence n'a pas été filmé.

L'outil submit_realization_bilan demande une synthèse courte et une analyse de fond, distincte, proportionnée, en Markdown utile. Nora ne doit pas annoncer elle-même l'enregistrement. Aucune production LIVE n'a été lancée. COG-01 : IMPLEMENTED / LIVE VALIDATION PENDING.

## Fonctionnel

Les références declaredByNora s'affichent dans Livrables avec leur origine. Une déclaration n'est pas une vérification. Pas d'extraction du texte d'analyse.

L'instruction du contrat peut être ouverte : le bouton n'est plus une fonction vide.

Un fichier d'espace absent avec empreinte historique reste acceptable. Un refus de confinement, un binaire ou une empreinte divergente restent restrictifs. Les références d8 sans tentative source restent refusées.

## Anomalies

PERF-01 PARTIAL. Cause de répétition corrigée. Durée murale NON MESURÉE.
ARCH-01 / ARCH-01a PARTIAL. Contrôles workspace resserrés sur les refus de lecture. Preuve PostgreSQL précédente conservée.
ARCH-02 conservé.
FCT-04 PARTIAL. Une seule annonce dans le texte persisté. Séquence navigateur NON OBSERVÉE.
COG-01 IMPLEMENTED / LIVE VALIDATION PENDING.
FCT-03 PARTIAL. Déclarations affichées avec leur origine. Le cas « 25 tests » n'a pas été rejoué en LIVE.
FCT-02 PARTIAL. L'instruction du contrat est ouvrable. Pas de capture.
UX-01 à UX-05 DEFERRED BY MORRIS — DEDICATED UX/UI LOT PENDING.
TRA-01 DEFERRED. CA07 / S6 LIVE DEFERRED BY MORRIS — NOT RUN.

## Verdict

READY WITH RESERVES

N07 IN PROGRESS. Cycle 3 NOT RECEIVED. Cycle 4 NOT OPENED. N08 NOT RUN. NO RELEASE. NOT ADOPTED. RECETTE NOT PROMOTED.

## Diff stat

```
 .../conception-fonctionnelle/resultats-et-preuves.md    |  2 ++
 .../registre-anomalies-simplification-realisation.md    |  4 ++++
 .../suivi-macro-lot.md                                  |  4 ++++
 .../sfia-studio-next/construction/delivery-history.md   |  4 ++++
 .../dossier-qualification-integree.md                   |  4 ++++
 .../web/src/app/api/projects/[projectId]/route.ts       | 14 +++++++++++++-
 .../web/src/app/projects/[projectId]/page.tsx           | 10 ++++++++++
 .../web/src/components/figma/CanonicalBilanReading.tsx  | 14 ++++++++++++++
 .../src/components/figma/CursorRealizationSurface.tsx   | 12 ++++++++----
 .../src/domains/conversation/realization-bilan-tool.ts  | 13 +++++++++++--
 .../web/src/domains/conversation/service.ts             |  5 ++---
 .../web/src/domains/knowledge/derived-consultation.ts   | 11 +++++++++++
 .../web/src/domains/proofs/realization-bilan.ts         | 17 ++++++++++-------
 .../sfia-studio-next/web/tests/unit/bilan-draft.test.ts |  9 +++++++++
 14 files changed, 106 insertions(+), 17 deletions(-)
```

## Diff complet depuis da0288552

```
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md b/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
index 581b2253d..3d86d7d5e 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Spécification fonctionnelle R2

+> As-built 13/12/2026 : une déclaration jointe au bilan reste une déclaration. La synthèse n'est pas l'analyse. Voir le suivi §54.
+>
 > As-built 13/12/2026 : un fichier d'espace n'est lisible dans le bilan que par la tentative source et le droit de dépôt. Voir le suivi §53.
 >
 > As-built 13/12/2026 : la lecture restreinte ne contient pas l'analyse. Le suivi et Travail lisent la même enveloppe. Voir le suivi §52.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index d1f3a4148..72674d14e 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -193,6 +193,10 @@ Le GO de construction du cycle 1 ne ferme aucune réserve du §12. La lecture d'

 La régularisation du même cycle relie l'extension à une limite de lecture constatée, fait tenir les métadonnées dans la page, et débite les index. Elle ne ferme pas les réserves ci-dessus.

+## 24. Lot technique N07 — 13/12/2026
+
+L'ouverture du projet ne relit plus le bilan une fois par message. Une annonce d'enregistrement prématurée ne reste pas dans la réponse finale. UX-01 à UX-05 ne sont pas fermées. CA07 LIVE NOT RUN.
+
 ## 23. Consolidation finale N07 — 13/12/2026

 Une référence workspace sans tentative source ne devient pas autorisée parce que le bilan appartient au projet. Le fichier identifié suit le droit de dépôt et l'empreinte s'il est encore présent. CA07 LIVE NOT RUN. TRA-01 reste hors lot.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index 2f02cf50e..169d19b7f 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -919,6 +919,10 @@ As-built de ce cycle : une conversation ordinaire peut lire une réalisation per

 Régularisation du même cycle, sans nouveau chantier : l'extension n'est accordée que sur une limite de lecture constatée, le solde à zéro, l'offset réel et l'empreinte. La page réduit le texte pour garder les métadonnées. Les index débitent le budget. Le journal de sources distingue une tentative listée d'un résultat lu. Les spécialistes ne reçoivent pas ces lecteurs. La limite de huit pages reste un garde-fou transitoire, pas une politique de plafond.

+## 54. N07 lot technique — performance, réponse unique, analyse — 13/12/2026
+
+GET projet enveloppe les contrôles dans une requête. Un même bilan n'est plus relu pour chaque message. Consulter le bilan change de surface sans rechargement complet. La ligne d'enregistrement est écrite une fois, après la persistance, et une annonce prématurée de Nora est retirée. Le contrat de l'outil distingue synthèse courte et analyse de fond. Les références déclarées ne sont pas des tests vérifiés. UX-01 à UX-05 restent différés. RECETTE non promue. Cycle 4 non ouvert.
+
 ## 53. N07 consolidation finale — 13/12/2026

 ARCH-01a : `workspace-file:tentative:chemin` reprend les contrôles du lecteur (tentative source, droit de dépôt, workspace, empreinte si le fichier est encore lisible). `d8:read_attempt_workspace_file` sans tentative source reste refusé. Le contrat affiché est celui de la tentative, via ContractViewer. La visionneuse Travail ouvre contrat, SDK et handoff sans quitter le fil. Server-Timing `bilan` et `resolutions` décrivent la requête. TRA-01 et CA07 restent reportés. Cycle 4 non ouvert.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 9c06afa5a..fd5cdf4a0 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 13/12/2026 — N07 lot technique, sans finition visuelle
+
+Ouvrir un projet réutilise les contrôles de bilan dans la même requête, au lieu de relire chaque message séparément. Consulter le bilan ne recharge plus toute la page. La réponse terminale ne cumule plus « non enregistré » et « enregistré ». L'outil de Nora demande une analyse de fond, distincte de la synthèse. Les déclarations jointes au bilan apparaissent à côté des tests, sans être prises pour des vérifications. Version `0.0.0-dev`. NO RELEASE. RECETTE non promue. UX-01 à UX-05 restent ouverts. Cycle 4 non ouvert.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 consolidation finale et livraison RECETTE

 Un fichier d'espace n'est restitué que si la tentative source, le dépôt courant et l'empreinte encore lisible concordent. Une ancienne référence sans tentative source reste restreinte. Résultats ouvre le contrat exact avec le lecteur existant. Travail consulte les mêmes onglets et les mêmes pièces. Une requête réutilise les résolutions et l'indique dans Server-Timing, sans cache durable. Version `0.0.0-dev`. NO RELEASE. Cycle 4 non ouvert.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 5b53490da..cc77d2a4f 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## ÉTAT COURANT — 13/12/2026 — N07 lot technique DEV, UX différée
+
+La lenteur d'ouverture est traitée par la réutilisation des contrôles et par une navigation interne. La qualité cognitive LIVE n'est pas encore observée : le contrat de production est ajusté, pas une nouvelle réponse Nora. UX-01 à UX-05 restent ouverts. RECETTE reste au candidat précédent tant que Morris n'a pas donné un nouveau GO. S6 / CA07 LIVE NOT RUN.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 consolidation finale, validation Morris en RECETTE

 Les contrôles workspace suivent le lecteur propriétaire. Le JSON restreint ne porte pas l'analyse. Le cache de requête est observé par les compteurs loads/reuses, pas par une durée murale RECETTE antérieure. Les captures visuelles restent à Morris. S6 / CA07 LIVE NOT RUN. Réception N07 non prononcée.
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/route.ts
index 65a21943e..eb15d2900 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/route.ts
@@ -1,12 +1,20 @@
 import { NextResponse } from "next/server";
 import { requireStudioSession } from "@/domains/identity/session";
+import { resolutionStats, runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";
 import { getOwnedProjectContext } from "@/domains/preparation/project-context";

 export async function GET(_: Request, ctx: { params: Promise<{ projectId: string }> }) {
   try {
     const session = await requireStudioSession();
     const { projectId } = await ctx.params;
-    const data = await getOwnedProjectContext(session.pilotId, projectId);
+    const started = performance.now();
+    let stats = { loads: 0, reuses: 0 };
+    const data = await runWithRequestResolutionCache(async () => {
+      const value = await getOwnedProjectContext(session.pilotId, projectId);
+      stats = resolutionStats() ?? stats;
+      return value;
+    });
+    const duration = Math.max(0, Math.round(performance.now() - started));
     return NextResponse.json({
       // C3 — authenticated session pilot (not project owner identity alone).
       session: { pilotId: session.pilotId },
@@ -21,6 +29,10 @@ export async function GET(_: Request, ctx: { params: Promise<{ projectId: string
       pilotage: data.pilotage,
       initialQualification: data.initialQualification,
       activity: data.activity,
+    }, {
+      headers: {
+        "Server-Timing": `project;dur=${duration}, resolutions;dur=0;desc="loads=${stats.loads},reuses=${stats.reuses}"`,
+      },
     });
   } catch (e) {
     const code = (e as { code?: string }).code;
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 5f37bf117..af352d2f4 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -4626,6 +4626,11 @@ export default function ProjectPage() {
           <CursorRealizationSurface
             projectId={params.projectId}
             projectName={projectName}
+            onOpenSurface={(next, attemptId) => {
+              if (next === "publication") openRealizationFocus("publication", attemptId, "bilan");
+              else if (next === "execution") openRealizationFollowup(attemptId);
+              else selectSurface("travail");
+            }}
             mode="execution"
             focusContractId={executionContractId}
             onInspectionChange={setExecutionInspecting}
@@ -4669,6 +4674,11 @@ export default function ProjectPage() {
           <CursorRealizationSurface
             projectId={params.projectId}
             projectName={projectName}
+            onOpenSurface={(next, attemptId) => {
+              if (next === "publication") openRealizationFocus("publication", attemptId, "bilan");
+              else if (next === "execution") openRealizationFollowup(attemptId);
+              else selectSurface("travail");
+            }}
             mode="results"
             onDiscussWithNora={(att) => {
               openTravailWithRealization(att);
diff --git a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
index fa8c88e22..e6a0fcaed 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
@@ -83,6 +83,17 @@ function readableAttemptStatus(status: string | null | undefined): string | null
   return null;
 }

+function originLabel(origin: string): string {
+  if (origin === "cursor_declaration") return "Déclaré par Cursor";
+  if (origin === "studio_observation") return "Observé par Studio";
+  if (origin === "nora_consultation") return "Consulté par Nora";
+  if (origin === "executed_check") return "Vérification exécutée";
+  if (origin === "held_proof") return "Preuve détenue";
+  if (origin === "not_applicable") return "Non applicable";
+  if (origin === "not_established") return "Non établi";
+  return origin;
+}
+
 function proofLabel(value: string): string {
   if (value === "observed") return "Observé";
   if (value === "held") return "Détenu";
@@ -219,6 +230,9 @@ export function CanonicalBilanReading(props: {
           <h3>Tests et vérifications</h3>
           <p data-testid="canonical-tests-declared">Déclarés : {listCaption(reading.deliverables.testsDeclared, "Non établi")}</p>
           <p data-testid="canonical-tests-captured">Capturés : {listCaption(reading.deliverables.testsCaptured, "Non établi")}</p>
+          {(reading.sources.declaredByNora ?? []).map((item) => (
+            <p key={`${item.origin}-${item.label}`}>{originLabel(item.origin)} · {item.label}</p>
+          ))}
           <p>Un test déclaré reste distinct d&apos;un test exécuté.</p>
           <h3>Publication Git</h3>
           <div className="fig-canonical-git">
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index fc85a0002..fce7e2254 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -412,6 +412,7 @@ export function CursorRealizationSurface(props: {
   /** Exact contract opened from Travail. Absent means no silent latest-contract selection. */
   focusContractId?: string | null;
   /** Figma 12.09 — structured retirable dossier ref (not free-text draft alone). */
+  onOpenSurface?: (surface: "travail" | "publication" | "execution", attemptId: string) => void;
   onDiscussWithNora?: (attachment: {
     intent?: "ask-bilan" | "discuss-bilan" | "return";
     displayTitle?: string | null;
@@ -468,6 +469,7 @@ export function CursorRealizationSurface(props: {
   );
   const [followedAttemptId, setFollowedAttemptId] = useState<string | null>(null);
   const [followBilan, setFollowBilan] = useState<"absent" | "recorded" | "restricted" | "unknown">("unknown");
+  const [contractInstructionOpen, setContractInstructionOpen] = useState(false);
   const [followPanel, setFollowPanel] = useState<"activity" | "report" | "handoff" | "productions">("activity");
   const [productionReading, setProductionReading] = useState<HeldProductionReading | null>(null);
   const dismissedFollowupRef = useRef<string | null>(null);
@@ -1382,7 +1384,8 @@ export function CursorRealizationSurface(props: {
             setInspection(true);
           }}
           onWork={() => {
-            window.location.assign(`/projects/${props.projectId}?surface=travail&attempt=${followedAttempt.attemptId}`);
+            if (props.onOpenSurface) props.onOpenSurface("travail", followedAttempt.attemptId);
+            else window.location.assign(`/projects/${props.projectId}?surface=travail&attempt=${followedAttempt.attemptId}`);
           }}
           onRegistry={() => {
             dismissedFollowupRef.current = followedAttempt.attemptId;
@@ -1392,7 +1395,8 @@ export function CursorRealizationSurface(props: {
             onFollowupNavigation?.(followedAttempt.attemptId, false);
           }}
           onResults={() => {
-            window.location.assign(
+            if (props.onOpenSurface) props.onOpenSurface("publication", followedAttempt.attemptId);
+            else window.location.assign(
               `/projects/${props.projectId}?surface=publication&attempt=${followedAttempt.attemptId}`,
             );
           }}
@@ -2320,8 +2324,8 @@ export function CursorRealizationSurface(props: {
               viewerModel && selectedContract?.id === selectedAttempt.plan.contractId && selectedContract.version === selectedAttempt.plan.contractVersion ? (
                 <ContractViewer
                   contract={viewerModel}
-                  instructionExpanded={false}
-                  onToggleInstruction={() => undefined}
+                  instructionExpanded={contractInstructionOpen}
+                  onToggleInstruction={() => setContractInstructionOpen((open) => !open)}
                   onClose={() => setInspection(false)}
                 />
               ) : (
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
index 1d2e54e8e..748962c08 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
@@ -24,6 +24,15 @@ export type RealizationBilanJournal = {
   submissions: Array<BilanWrite & { attemptId: string; result?: string }>;
 };

+export function composeTerminalBilanReply(content: string, outcome: string | null): string {
+  const body = content
+    .split("\n")
+    .filter((line) => !/^\s*bilan (non |déjà )?enregistré\.?\s*$/i.test(line) && !/^\s*(complément|rectification) (déjà )?enregistré\.?\s*$/i.test(line))
+    .join("\n")
+    .trim();
+  return outcome ? `${body}\n\n${outcome}`.trim() : body;
+}
+
 export function latestRealizationBilan(
   journal: RealizationBilanJournal | null | undefined,
 ): RealizationBilanJournal["submissions"][number] | null {
@@ -35,7 +44,7 @@ export function buildRealizationBilanTool(input: { pilotId: string; projectId: s
   return tool({
     name: "submit_realization_bilan",
     description:
-      "Capture the canonical bilan of one realization attempt. Five free texts: synthesis, analysis, gaps, impact, recommendation. operation=create captures the first bilan. operation=complement captures a dated note without changing the recommendation. operation=rectify captures a replacement of the current appreciation. This call does not write. Studio records it after it still owns the turn. Do not tell the pilot that the bilan is already available. Do not use this tool for a contract, a human decision, or a Cursor dispatch. A consultation does not call it.",
+      "Capture the canonical bilan of one realization attempt. Five texts. synthesis is a short orientation. analysis is the substantive examination: confront the authorized contract with the restitutions actually consulted, explain the findings, distinguish declarations from observed facts, and use Markdown headings, lists or tables only when they make the reasoning clearer. A simple realization may stay short. A complex one must not be reduced to a paraphrase of the synthesis. gaps, impact and recommendation stay separate. references may carry declared checks with their origin; a declaration is not a Studio verification. operation=create captures the first bilan. operation=complement adds a dated note. operation=rectify replaces the current appreciation. This call does not write. Do not tell the pilot that the bilan is recorded or not recorded. Studio states that durable result once, after it still owns the turn. Do not use this tool for a contract, a human decision, or a Cursor dispatch. A consultation does not call it.",
     parameters: z.object({
       attemptId: z.string().min(3).max(200),
       operation: z.enum(["create", "complement", "rectify"]),
@@ -62,7 +71,7 @@ export function buildRealizationBilanTool(input: { pilotId: string; projectId: s
         result: "captured",
         recorded: false,
         attemptId: args.attemptId,
-        note: "Arguments captured. No bilan was written by this call. Studio records it after it still owns the turn.",
+        note: "Arguments captured. Do not announce recording or failure. Studio states the durable result after it still owns the turn.",
       };
     },
   });
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 9b8ddc21e..b40619532 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -2533,6 +2533,7 @@ export async function postUserMessageAndNora(
           };
         } else {
         const { writeRealizationBilan } = await import("@/domains/proofs/realization-bilan");
+        const { composeTerminalBilanReply } = await import("./realization-bilan-tool");
         const consulted = (reply.observedToolSources ?? [])
           .filter((source) => source.coverage === "CONSULTED" || source.coverage === "PARTIAL")
           .map((source) => ({
@@ -2561,9 +2562,7 @@ export async function postUserMessageAndNora(
           reason: "reason" in recorded ? recorded.reason ?? null : null,
         };
         const outcome = bilanOutcomeLine(recorded.result, bilanAdmission.operation);
-        if (outcome && !reply.content.includes(outcome)) {
-          reply = { ...reply, content: `${reply.content.trim()}\n\n${outcome}`.trim() };
-        }
+        reply = { ...reply, content: composeTerminalBilanReply(reply.content, outcome) };
         }
       } catch (bilanErr) {
         realizationBilan = {
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts b/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
index 627a541c3..a330f9821 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
@@ -33,6 +33,11 @@ function realizationAttemptId(provenanceJson: string): string | null {
 }

 async function attemptStillConsultable(pilotId: string, attemptId: string): Promise<boolean> {
+  const { cachedResolution } = await import("@/domains/integrations/request-resolution-cache");
+  return cachedResolution(`attempt-consultable:${pilotId}:${attemptId}`, () => attemptStillConsultableNow(pilotId, attemptId));
+}
+
+async function attemptStillConsultableNow(pilotId: string, attemptId: string): Promise<boolean> {
   const attempt = (
     await db
       .select({ projectId: effectAttempts.projectId, pilotId: effectAttempts.pilotId })
@@ -201,6 +206,12 @@ function bilanAttemptIdFromResult(resultJson: string | null | undefined): string

 async function recordedBilanRestricted(pilotId: string, resultJson: string | null | undefined): Promise<boolean> {
   const attemptId = bilanAttemptIdFromResult(resultJson);
+  if (!attemptId) return false;
+  const { cachedResolution } = await import("@/domains/integrations/request-resolution-cache");
+  return cachedResolution(`bilan-restricted:${pilotId}:${attemptId}`, () => recordedBilanRestrictedNow(pilotId, attemptId));
+}
+
+async function recordedBilanRestrictedNow(pilotId: string, attemptId: string): Promise<boolean> {
   if (!attemptId) return false;
   const attempt = (
     await db
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
index 536964b32..c69bf012f 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
@@ -681,13 +681,16 @@ async function workspaceFileRestricted(
     });
     if (gate === "not_current" || (gate !== "authorized" && !local)) return true;
   }
-  if (versionOrSha && /^[0-9a-f]{64}$/i.test(versionOrSha)) {
-    const { readConfinedWorkspaceFile } = await import("./d8-path-confine");
-    const confined = readConfinedWorkspaceFile(plan.workspaceCwd, relative);
-    if (confined.ok) {
-      const sha = createHash("sha256").update(confined.bytes).digest("hex");
-      if (sha.toLowerCase() !== versionOrSha.toLowerCase()) return true;
-    }
+  if (versionOrSha && !/^[0-9a-f]{64}$/i.test(versionOrSha)) return true;
+  const { readConfinedWorkspaceFile } = await import("./d8-path-confine");
+  const confined = readConfinedWorkspaceFile(plan.workspaceCwd, relative);
+  if (!confined.ok) {
+    return !(confined.reason === "FILE_ABSENT" && Boolean(versionOrSha));
+  }
+  if (confined.bytes.includes(0)) return true;
+  if (versionOrSha) {
+    const sha = createHash("sha256").update(confined.bytes).digest("hex");
+    if (sha.toLowerCase() !== versionOrSha.toLowerCase()) return true;
   }
   return false;
 }
diff --git a/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts b/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts
index ca66a267a..a20c6c91e 100644
--- a/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts
@@ -1,5 +1,6 @@
 import { describe, expect, it } from "vitest";
 import { offerComposerDraft, realizationBilanDraft } from "@/components/figma/bilan-draft";
+import { composeTerminalBilanReply } from "@/domains/conversation/realization-bilan-tool";
 import { bilanPresenceFromApiBody } from "@/components/figma/RealizationFollowup";
 import { cachedResolution, runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";

@@ -36,6 +37,14 @@ describe("realization bilan draft", () => {
     expect(offerComposerDraft(first, first, second)).toBe(second);
   });

+  it("keeps one durable announcement and drops a premature status", () => {
+    const text = composeTerminalBilanReply("Le travail est fait.\nBilan non enregistré.", "Bilan enregistré.");
+    expect(text).toContain("Le travail est fait.");
+    expect(text).toContain("Bilan enregistré.");
+    expect(text).not.toContain("Bilan non enregistré");
+    expect(text.match(/Bilan enregistré/g)).toHaveLength(1);
+  });
+
   it("reads the bilan envelope instead of a bare found flag", () => {
     expect(bilanPresenceFromApiBody({ reading: { found: true, restricted: false } })).toBe("recorded");
     expect(bilanPresenceFromApiBody({ reading: { found: true, restricted: true } })).toBe("restricted");
```
Lignes de diff réduites à vide pour le contrôle d'espaces : 17.
