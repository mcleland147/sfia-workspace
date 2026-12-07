# Review Pack Full — puces du contrat dans l'exécution

Date : 07/12/2026, 07:05 Europe/Paris
Cycle : 8 — Delivery
Profil : Standard
Autorité : Morris
Réalisation : Cursor

Verdict : READY FOR MORRIS DEV VISUAL QUALIFICATION — WITH RESERVES

NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
Macro-lot 1 non reçu. Axe D non corrigé. Macro-lot 2 non ouvert.

## Cause des puces absentes

Observé sur le runtime `0718ebf7`, fixture 12.02, rubrique 2.

Sans le parent Exécution : `display: list-item`, `list-style-type: disc`.
Avec la classe `fig-cursor-realization` sur le parent : `display: flex`, `list-style-type: none`.

La règle générale `.fig-cursor-realization ul/li`, déclarée après les styles du contrat, gagnait à spécificité égale. L'instruction restait en `decimal` parce que son sélecteur `.fig-cv-instruction-read .safe-md li` est plus spécifique. C'est le défaut vu par Morris : puces dans l'instruction, pas dans les collections des rubriques. La fixture 12.02 seule ne porte pas cette classe, donc le correctif précédent ne l'avait pas montré.

## Correction

Après les règles générales, les listes `.fig-contract-viewer` reprises dans la surface Exécution ont une spécificité plus haute : `display: list-item`, `list-style-type: disc` ou `decimal`, `list-style-position: inside`. Aucun caractère « • » ajouté au texte. Aucun `!important`.

La police des textes du contrat est `var(--font-sans)`, la variable déjà définie par `next/font` dans `layout.tsx`. La valeur calculée de `--font-sans` commence par `"inter"`. Les engagements restent 11 px / 600 / `rgb(116, 119, 237)` et le texte 12 px / 500 / `rgb(243, 245, 255)`.

Après correction, le même parent `fig-cursor-realization` laisse la puce d'exclusion en `disc` / `list-item` / `inside`. L'item d'instruction reste `decimal`. Sur la fixture 12.04, une ligne de tentative reste `display: flex` et `list-style-type: none`.

La capture locale montre la puce « Publication Git distante » avec ce parent. Elle n'est pas dans Git. Le projet réel de Morris n'a pas été ouvert.

## Format, prose, lecture

Si le texte de format enregistré est exactement le format v1 courant, la rubrique le présente en sections : rapport, champs obligatoires, champs optionnels, références Git, listes, manifeste, Review Handoff, limites. Le texte enregistré reste dessous. Un texte différent est affiché tel quel, sans lui attribuer le format actuel. La fixture 12.02 n'a pas ce texte : la preuve de structure est le test unitaire, pas cette fixture.

`AMBIGUOUS` au milieu d'une phrase devient « non confirmé », sans insérer une seconde phrase. Le bloc intitulé texte canonique affiche le corps enregistré, sans cette substitution.

Une page de lecture suivante exige l'identifiant ou la clé avec la version, plus l'empreinte. Une clé seule avec un offset est refusée. Le test PostgreSQL ouvre la version 1, crée la version 2, puis reprend la lecture de la version 1 par son identifiant et son empreinte. La lecture courante par clé seule voit la version 2. Aucune version n'est réécrite pour l'affichage.

## Preuves

- `vitest` : fondation documentaire 6 tests dont la lecture ancrée, continuité 5, production native 9, activité 21, présentation 12, lecture 5. Exit 0 après correction de l'assertion d'empreinte.
- `tsc -p tsconfig.continuous-integration.json --noEmit`, exit 0.
- `next build` isolé, exit 0. BUILD_ID `1ctxm3g5iYvFYrZFTa9Vf`.
- Aucun prompt Nora modifié. Aucun fichier d'admission modifié.

## Environnements

DEV : processus 27051, SHA `4902f21a7abcff0e896206729a29cc6f724e9ee9`, build `1ctxm3g5iYvFYrZFTa9Vf`, répertoire `/Users/morris/Projects/sfia-wt-next-dev-4902f21a/projects/sfia-studio-next/web`. Login 200. Portefeuille 401.
Rollback : arrêter 27051, relancer depuis `/Users/morris/Projects/sfia-wt-next-dev-0718ebf7`, build `8Ri_VkgZ8dZmOmCS3KmWM`, SHA `0718ebf7`.
RECETTE : 49313, `d7308336`, build `9wEaE4oJwCrvn1ofMhYSS`, login 200. Non touchée.

Candidat : parent `0718ebf7`, arbre `3342d637aa295d2ff0f79f049a4614149392d70c`, web `1ddf804961cc7b6635d4ca9a4452fdfb66c4bf78`, web/src `4a76aeffa31a9e1e7ed10ba73677b4dc5bd769b1`.
Comparaison : `0718ebf7951180f9c3806527febb8e5f0ed0a4f7..4902f21a7abcff0e896206729a29cc6f724e9ee9`.

## Instruction ChatGPT

Consulter le Review Handoff de ce cycle, le candidat `4902f21a7abcff0e896206729a29cc6f724e9ee9`, et le diff depuis `0718ebf7`. Vérifier la cascade, la police, le format, la lecture ancrée, l'absence de changement cognitif, le DEV 27051 et la RECETTE 49313.

## DIFF UTILE

Le diff suit.

```
diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md
index 4679b87e..b84593f7 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md
@@ -8,6 +8,10 @@ Preuves techniques bornées : [handoff natif](https://github.com/mcleland147/sfi

 [Rapport N05 — consolidation et registre de réserves](../../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md). Les sections et checkpoints antérieurs ci-dessous sont historiques à leurs refs ; en cas de divergence d'état, ce checkpoint prime. Aucun nouveau choix de conception ou de réalisation implicite.

+## Lecture paginée — 7 décembre 2026
+
+Une page suivante de `read_project_contract` exige l'identifiant, la version et l'empreinte de la page ouverte. Une clé seule ne poursuit pas la lecture après l'apparition d'une version plus récente.
+
 ## Présentation — 7 décembre 2026

 La visionneuse applique aux rubriques, aux listes et à l'instruction la typographie des quatre engagements. Les obligations canoniques et les empreintes ne changent pas. Une lecture annoncée complète inclut l'exécuteur. Une lecture trop longue se poursuit par fenêtres. Une version incompatible avec l'identifiant est refusée.
diff --git a/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md b/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md
index 80cfc9cf..c4af862f 100644
--- a/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md
+++ b/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md
@@ -1,5 +1,9 @@
 # As-built — expérience et continuité du contrat

+## Puces dans la surface Exécution — 07/12/2026
+
+Base immédiate `0718ebf7951180f9c3806527febb8e5f0ed0a4f7`. La règle générale des listes de la surface Exécution ne s'applique plus aux listes du contrat. Elles gardent leurs puces et la police `var(--font-sans)`. Le format v1 reconnu est présenté en sections. Un texte de format différent reste affiché tel quel. Le mot technique AMBIGUOUS, dans une phrase, devient « non confirmé » sans casser la phrase. Le texte canonique affiché n'est pas substitué. Une page de lecture suivante exige l'identifiant, la version et l'empreinte de la page ouverte.
+
 ## Grammaire visuelle — 07/12/2026

 Base immédiate `1f803c0a212cad446e86c9371eda27db3845421d`. Les sous-titres du contrat reprennent le bleu, le 11 px et la graisse 600 des engagements. Le texte courant et les listes reprennent le blanc, le 12 px et la graisse 500. Les puces des collections et du Markdown sont rétablies dans la visionneuse. La rubrique 5 sépare une lecture des trois restitutions et le texte enregistré. Une lecture trop longue se poursuit par fenêtres, avec l'exécuteur inclus lorsque le volume tient dans le budget. Une version qui contredit l'identifiant est refusée. Le contenu historique n'est pas modifié.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 1f6af0e3..32598482 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,10 @@
-## ÉTAT COURANT — 07/12/2026 — grammaire visuelle du contrat
+## ÉTAT COURANT — 07/12/2026 — puces du contrat dans l'exécution
+
+Base immédiate `0718ebf7951180f9c3806527febb8e5f0ed0a4f7`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+Les listes du contrat restent des listes à l'intérieur de la surface Exécution. La police est celle déjà chargée par Studio. Une lecture paginée reste attachée à la version et à l'empreinte ouvertes. Les contrats enregistrés ne sont pas réécrits. RECETTE n'est pas modifiée.
+
+## Checkpoint — 07/12/2026 — grammaire visuelle du contrat

 Base immédiate `1f803c0a212cad446e86c9371eda27db3845421d`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index 23ad6fbe..2878e535 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -14,6 +14,7 @@ import {
   contractStatusLabel,
   gitScopeLabel,
   presentPilotProse,
+  restitutionFormatReading,
   restitutionReading,
 } from "./realization-presentation";

@@ -244,7 +245,7 @@ export function ContractViewer(props: {
                   {v.key === "stopConditions" || v.key === "capabilitiesAuthority" || v.key === "proofsSources" ? (
                     <details data-testid={`contract-volet-exact-${v.key}`}>
                       <summary>Texte canonique de la rubrique</summary>
-                      <SafeMarkdown content={presentPilotProse(body) || "Cette rubrique n'est pas encore établie."} />
+                      <SafeMarkdown content={body || "Cette rubrique n'est pas encore établie."} />
                     </details>
                   ) : (
                     <>
@@ -370,14 +371,38 @@ export function ContractViewer(props: {
                             </div>
                           );
                         })}
-                        <p className="fig-cv-engagement-label">Format et manifeste</p>
-                        {c.acceptance?.commonObligations ? (
-                          <p data-testid="contract-restitution-format">
-                            {inspectedRestitutionFormat(c.acceptance.commonObligations.restitutionFormatText)}
-                          </p>
-                        ) : (
-                          <p data-testid="contract-restitution-format">Le format technique n&apos;est pas au contrat.</p>
-                        )}
+                        <div data-testid="contract-restitution-format">
+                          <p className="fig-cv-engagement-label">Format et manifeste</p>
+                          {(() => {
+                            const stored = c.acceptance?.commonObligations?.restitutionFormatText ?? "";
+                            const reading = restitutionFormatReading(stored);
+                            if (!stored.trim()) {
+                              return <p>{inspectedRestitutionFormat(stored)}</p>;
+                            }
+                            return (
+                              <>
+                                {reading ? (
+                                  reading.sections.map((section) => (
+                                    <div key={section.title}>
+                                      <p className="fig-cv-engagement-label">{section.title}</p>
+                                      <ul>
+                                        {section.points.map((point) => (
+                                          <li key={point}>{point}</li>
+                                        ))}
+                                      </ul>
+                                    </div>
+                                  ))
+                                ) : (
+                                  <p>{stored}</p>
+                                )}
+                                <details>
+                                  <summary>Texte enregistré</summary>
+                                  <p>{stored}</p>
+                                </details>
+                              </>
+                            );
+                          })()}
+                        </div>
                       </details>
                       <p data-testid="contract-git">{gitScopeLabel(c.gitScope)}</p>
                       <p data-testid="contract-git-ops">
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
index 7c205013..27198510 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
@@ -3,6 +3,16 @@
  * Presentation only: enums, persistence and authority stay unchanged.
  */

+import {
+  HANDOFF_MAX_BYTES,
+  MANIFEST_MAX_BYTES,
+  RESTITUTION_HANDOFF_HEADINGS,
+  RESTITUTION_MANIFEST_SHAPE,
+  RESTITUTION_SDK_REPORT_SHAPE,
+  SDK_REPORT_MAX_BYTES,
+  restitutionFormatMarkdown,
+} from "@/domains/execution/restitution-format";
+
 const CONTRACT_STATUS: Record<string, string> = {
   DRAFT: "En préparation",
   READY: "Prêt à réaliser",
@@ -197,6 +207,48 @@ export function restitutionReading(kind: "sdk" | "handoff" | "git"): { title: st
   };
 }

+/** Structured reading of the current v1 format only. A different stored text is not rewritten. */
+export function restitutionFormatReading(text: string | null | undefined): {
+  sections: Array<{ title: string; points: string[] }>;
+} | null {
+  if (!text?.trim() || text.trim() !== restitutionFormatMarkdown().trim()) return null;
+  return {
+    sections: [
+      {
+        title: "Rapport SDK",
+        points: [
+          `${RESTITUTION_SDK_REPORT_SHAPE.format} ${RESTITUTION_SDK_REPORT_SHAPE.version}`,
+          "Le SDK ne garantit pas une sortie JSON native. Le retour original est conservé.",
+        ],
+      },
+      { title: "Champs obligatoires", points: [...RESTITUTION_SDK_REPORT_SHAPE.required] },
+      { title: "Champs optionnels", points: [...RESTITUTION_SDK_REPORT_SHAPE.optional] },
+      {
+        title: "Références Git",
+        points: ["repository", "branchUsed", "workSha", "handoffCommitSha", "handoffPath", "manifestPath"],
+      },
+      {
+        title: "Listes",
+        points: ["done", "notDone", "testsRun", "testsFailed", "testsNotRun", "blockers", "reserves", "limits", "absences"],
+      },
+      {
+        title: "Manifeste",
+        points: [`${RESTITUTION_MANIFEST_SHAPE.format} ${RESTITUTION_MANIFEST_SHAPE.version}`, ...RESTITUTION_MANIFEST_SHAPE.entry],
+      },
+      { title: "Review Handoff", points: [...RESTITUTION_HANDOFF_HEADINGS] },
+      {
+        title: "Limites",
+        points: [
+          `Rapport ${SDK_REPORT_MAX_BYTES} octets`,
+          `Manifeste ${MANIFEST_MAX_BYTES} octets`,
+          `Handoff ${HANDOFF_MAX_BYTES} octets`,
+          "Un dépassement refuse le texte. Il ne le tronque pas.",
+        ],
+      },
+    ],
+  };
+}
+
 /** Maps a known technical message to a sentence the Pilot can act on. */
 export function pilotRealizationMessage(raw: string | null | undefined): string {
   const text = (raw ?? "").trim();
@@ -230,10 +282,7 @@ export function presentPilotProse(raw: string | null | undefined): string {
       /claim fence invalid/gi,
       "Studio ne peut plus garantir que cette action correspond à la réalisation autorisée. La réalisation doit être arrêtée.",
     )
-    .replace(
-      /\bAMBIGUOUS\b/g,
-      "L'état de la réalisation ne peut pas encore être confirmé. Une vérification est nécessaire.",
-    )
+    .replace(/\bAMBIGUOUS\b/g, "non confirmé")
     .replace(
       /pas de rollback automatique[^.]*/gi,
       "Les modifications réalisées ne seront pas automatiquement annulées",
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index fab964cf..0a8edf3c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -6933,7 +6933,7 @@
 .fig-cv-volet-plus { font-size: 13px; font-weight: 600; color: #a3b0c7; }
 .fig-cv-volet-body {
   padding: 0 13px 12px;
-  font-family: inter, ui-sans-serif, system-ui, sans-serif;
+  font-family: var(--font-sans);
   font-size: 12px;
   font-weight: 500;
   color: #f3f5ff;
@@ -6951,7 +6951,7 @@
 .fig-cv-instruction-read .safe-md th,
 .fig-cv-volet-body p,
 .fig-cv-volet-body li {
-  font-family: inter, ui-sans-serif, system-ui, sans-serif;
+  font-family: var(--font-sans);
   font-size: 12px;
   font-weight: 500;
   color: #f3f5ff;
@@ -6966,7 +6966,7 @@
 .fig-cv-instruction-read .safe-md h3,
 .fig-cv-instruction-read .safe-md h4,
 .fig-cv-volet-body .fig-cv-engagement-label {
-  font-family: inter, ui-sans-serif, system-ui, sans-serif;
+  font-family: var(--font-sans);
   font-size: 11px;
   font-weight: 600;
   color: #7477ed;
@@ -7982,6 +7982,34 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   min-width: 0;
 }

+/* Contract lists stay editorial inside the execution surface. */
+.fig-cursor-realization .fig-contract-viewer ul,
+.fig-cursor-realization .fig-contract-viewer ol {
+  display: block;
+  margin: 6px 0 10px;
+  padding-left: 1.25em;
+  gap: 0;
+  list-style-position: inside;
+}
+.fig-cursor-realization .fig-contract-viewer ul {
+  list-style-type: disc;
+}
+.fig-cursor-realization .fig-contract-viewer ol {
+  list-style-type: decimal;
+}
+.fig-cursor-realization .fig-contract-viewer li {
+  display: list-item;
+  flex-wrap: nowrap;
+  gap: 0;
+  align-items: start;
+  margin-top: 4px;
+  font-family: var(--font-sans);
+  font-size: 12px;
+  font-weight: 500;
+  color: #f3f5ff;
+  line-height: 1.35;
+}
+
 /* The generic list rules above must not flatten the execution tree. */
 .fig-cursor-realization ul.fig-tree-branch {
   display: block;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts
index bd49d268..3d510de4 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts
@@ -51,6 +51,21 @@ export function contractIdentity(row: ContractRow, currentVersion: number) {
   };
 }

+export function readContinuationRefusal(input: {
+  offset?: number | null;
+  contractId?: string | null;
+  contractKey?: string | null;
+  version?: number | null;
+  fingerprint?: string | null;
+}): string | null {
+  if ((input.offset ?? 0) <= 0) return null;
+  if (!input.fingerprint?.trim()) return "Poursuite sans empreinte — aucune lecture.";
+  if (!input.contractId && (input.version == null || !input.contractKey)) {
+    return "Poursuite sans version exacte — aucune lecture.";
+  }
+  return null;
+}
+
 export function contractReferenceConflict(
   row: { contractKey: string; version: number },
   input: { contractKey?: string | null; version?: number | null },
@@ -97,7 +112,18 @@ export function projectContractReading(
           ? { acceptance: sections.acceptance, risks: sections.risks, reversibilityLimits: sections.reversibilityLimits }
           : sections;
   const serialized = JSON.stringify(requested);
-  const start = Math.max(0, Math.min(offset, serialized.length));
+  const start = Math.max(0, offset);
+  if (start > serialized.length) {
+    return {
+      coverage: "PAGE" as const,
+      chars: serialized.length,
+      budget,
+      offset: start,
+      nextOffset: null,
+      excerpt: "",
+      note: "Offset hors du texte de cette version. Aucune suite et aucune autre version n'est lue.",
+    };
+  }
   if (serialized.length <= budget && start === 0) {
     return {
       coverage: "COMPLETE" as const,
@@ -118,7 +144,7 @@ export function projectContractReading(
     offset: start,
     nextOffset,
     excerpt,
-    note: "Fenêtre de lecture du même contrat et de la même partie. Reprendre avec offset égal à nextOffset. Aucun passage n'est abandonné.",
+    note: "Fenêtre de cette version. La poursuite exige le contractId, la version, l'empreinte, la même partie et offset égal à nextOffset.",
   };
 }

@@ -148,9 +174,14 @@ export async function readProjectContract(input: {
   contractId?: string | null;
   contractKey?: string | null;
   version?: number | null;
+  fingerprint?: string | null;
   part?: "full" | "instruction" | "volets" | "acceptance" | null;
   offset?: number | null;
 }) {
+  const continuation = readContinuationRefusal(input);
+  if (continuation) {
+    return { found: false, coverage: "DENIED" as const, note: continuation };
+  }
   const part = input.part ?? "full";
   if (input.contractId && input.contractKey) {
     const exact = await getTechnicalContract({
@@ -188,7 +219,7 @@ export async function readProjectContract(input: {
   } else {
     return { found: false, coverage: "DENIED" as const, note: "Aucune référence de contrat — aucune lecture." };
   }
-  if (!row || contractReferenceConflict(row, input)) {
+  if (!row || contractReferenceConflict(row, input) || (input.fingerprint && input.fingerprint !== row.fingerprint)) {
     return { found: false, coverage: "DENIED" as const, note: row ? "Références incompatibles — aucune lecture." : "Contrat introuvable dans ce projet — aucune lecture." };
   }
   const versions = await listTechnicalContracts({
@@ -220,11 +251,12 @@ export function buildProjectContractReadTools(scope: { pilotId: string; projectI
   const readTool = tool({
     name: "read_project_contract",
     description:
-      "Read one contract version of the current project. Read only. contractId reads that exact version. contractKey without version reads the current version. contractKey with version reads that historical version. Combined references that disagree are refused. If coverage is PAGE, call again with the same contract, the same part and offset=nextOffset. This tool never writes a version.",
+      "Read one contract version of the current project. Read only. contractId reads that exact version. contractKey without version reads the current version. A later page must repeat contractId, version and fingerprint from the first response. A key alone must not continue a page. This tool never writes a version.",
     parameters: z.object({
       contractId: z.string().min(3).max(200).optional(),
       contractKey: z.string().min(3).max(200).optional(),
       version: z.number().int().positive().optional(),
+      fingerprint: z.string().min(16).max(128).optional(),
       part: z.enum(["full", "instruction", "volets", "acceptance"]).optional(),
       offset: z.number().int().min(0).optional(),
     }),
@@ -232,6 +264,7 @@ export function buildProjectContractReadTools(scope: { pilotId: string; projectI
       contractId?: string;
       contractKey?: string;
       version?: number;
+      fingerprint?: string;
       part?: "full" | "instruction" | "volets" | "acceptance";
       offset?: number;
     }) => readProjectContract({ ...scope, ...args }),
diff --git a/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts
index 422dcb44..1b8cd2b1 100644
--- a/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/contract-documentary-foundation.pg.test.ts
@@ -701,4 +701,81 @@ describe("recorded document publications (PG / scripted)", () => {
     });
     expect(denied.found).toBe(false);
   });
+
+  it("keeps a paged read on the version that was opened", async () => {
+    const owner = await seedProject("socle-page");
+    const production = {
+      productionInstruction:
+        "Construire le composant de lecture, avec ses cas limites et ses tests, sans publication distante.",
+      acceptanceCriteria: ["La lecture reste sur la version ouverte"],
+      desiredOutcome: "Lecture stable",
+      title: "Composant de lecture",
+      mission: "Lire sans mélanger les versions",
+      willDo: "Lire la version ouverte",
+      expectedResult: "Version stable",
+      realizationOperation: "first" as const,
+    };
+    const first = await bridgeNoraTurnToContractPreparation({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      preparationId: owner.preparationId,
+      conversationId: newId("conv"),
+      turnCommandId: newId("tcmd"),
+      userText: "Première version",
+      attemptPrepare: true,
+      canonicalProduction: canonicalContractProduction(production),
+    });
+    const opened = await readProjectContract({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      contractKey: first.prepared!.contractKey,
+    });
+    expect(opened.found).toBe(true);
+    if (!opened.found) return;
+    expect(opened.version).toBe(1);
+    const revised = await bridgeNoraTurnToContractPreparation({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      preparationId: owner.preparationId,
+      conversationId: newId("conv"),
+      turnCommandId: newId("tcmd"),
+      userText: "Deuxième version",
+      attemptPrepare: true,
+      canonicalProduction: canonicalContractProduction({
+        ...production,
+        contractId: first.prepared!.contractId,
+        productionInstruction:
+          "Construire le composant de lecture, avec ses cas limites, ses tests et la règle ajoutée, sans publication distante.",
+        realizationOperation: "revise",
+      }),
+    });
+    expect(revised.prepared?.version).toBe(2);
+    const drifted = await readProjectContract({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      contractKey: first.prepared!.contractKey,
+      offset: 40,
+    });
+    expect(drifted.found).toBe(false);
+    const stayed = await readProjectContract({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      contractId: opened.contractId,
+      version: opened.version,
+      fingerprint: opened.fingerprint,
+      offset: 40,
+    });
+    expect(stayed.found).toBe(true);
+    if (!stayed.found) return;
+    expect(stayed.version).toBe(1);
+    expect(stayed.fingerprint).toBe(opened.fingerprint);
+    const current = await readProjectContract({
+      pilotId: owner.pilotId,
+      projectId: owner.projectId,
+      contractKey: first.prepared!.contractKey,
+    });
+    expect(current.found).toBe(true);
+    if (!current.found) return;
+    expect(current.version).toBe(2);
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/contract-read-tools.test.ts b/projects/sfia-studio-next/web/tests/unit/contract-read-tools.test.ts
index ccdb3cda..de140180 100644
--- a/projects/sfia-studio-next/web/tests/unit/contract-read-tools.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/contract-read-tools.test.ts
@@ -1,5 +1,7 @@
 import { describe, expect, it } from "vitest";
-import { contractReferenceConflict, pageContractIndex, projectContractReading } from "@/domains/conversation/contract-read-tools";
+import { contractReferenceConflict, pageContractIndex, projectContractReading, readContinuationRefusal } from "@/domains/conversation/contract-read-tools";
+import { restitutionFormatMarkdown } from "@/domains/execution/restitution-format";
+import { restitutionFormatReading } from "@/components/figma/realization-presentation";
 import { renderSafeMarkdownHtml } from "@/components/SafeMarkdown";
 import { gitScopeLabel } from "@/components/figma/realization-presentation";

@@ -114,6 +116,12 @@ describe("contract discovery presentation", () => {
     expect(contractReferenceConflict({ contractKey: "rctr_1", version: 2 }, { version: 1 })).toMatch(/incompatibles/);
     expect(contractReferenceConflict({ contractKey: "rctr_1", version: 2 }, { contractKey: "rctr_2" })).toMatch(/incompatibles/);
     expect(contractReferenceConflict({ contractKey: "rctr_1", version: 2 }, { contractKey: "rctr_1", version: 2 })).toBeNull();
+    expect(readContinuationRefusal({ offset: 8000, contractKey: "rctr_1", fingerprint: "a".repeat(64) })).toMatch(/version exacte/);
+    expect(readContinuationRefusal({ offset: 8000, contractId: "tctr_1", version: 1 })).toMatch(/empreinte/);
+    expect(readContinuationRefusal({ offset: 0, contractKey: "rctr_1" })).toBeNull();
+    const format = restitutionFormatReading(restitutionFormatMarkdown());
+    expect(format?.sections.map((section) => section.title)).toContain("Champs obligatoires");
+    expect(restitutionFormatReading("Format historique différent.")).toBeNull();
   });

   it("keeps markdown headings and lists", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts b/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
index f3c4a82b..c26483ef 100644
--- a/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
@@ -52,6 +52,9 @@ describe("realization presentation", () => {
     expect(presentPilotProse("D4:document:doc_1/revision:drev_2")).toBe(
       "Document de référence — titre indisponible",
     );
+    expect(presentPilotProse("Une interruption avec effet possible reste AMBIGUOUS.")).toBe(
+      "Une interruption avec effet possible reste non confirmé.",
+    );
   });

   it("keeps the current version when a filter hides it", () => {
```
