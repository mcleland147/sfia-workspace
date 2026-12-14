# Fiabilisation du produit avant N08

Date : 2026-12-14 10:00 CET
Cycle : 8 — Delivery. Profil Critical. Typologie RUN. SFIA v2.6. SEF v0.2.
Jalon R5. Macro-lot ML5. Branche fix/next-product-reliability.
Version 0.0.0-dev. NO RELEASE. Aucune PR, aucun merge, aucune promotion RECETTE.

## Git Truth

Entrée locale du worktree N07 : feat/next-realization-bilan @ 6bf977389, non modifié.
Branche candidate distante : c963b5db78faaaee7f8b1ec068b80f108709fc96.
Base main : 42c5cbb3a637e584b91f9a89e55130768c02fdc9, ancêtre.
Document de cadrage : blob abb1b9bfe28ac65b608960981987ed139e352f45, un commit devant main.
Worktree de travail : /Users/morris/Projects/sfia-wt-next-product-reliability, créé sans checkout forcé du worktree N07.
HEAD publié : 4e6afccbc30df5895b9ae2e92d77736de1f239ff.
Arbre web : c07382d343adebc66e71a984086f8e388144e7fe.
Distant vérifié au même SHA. 0 commit derrière main, 2 devant.
Push fast-forward c963b5db7..4e6afccbc. Aucun force push, amend, rebase, PR ou merge.

## Sources

Cadrage fiabilisation-produit-pre-n08.md lu intégralement. Code des projections, du conducteur, de l'admission des ressources et de la conduction D4. Agrégats RECETTE en lecture seule. ENV-01 et versioning déjà établis sur main. Pas de modification de Roadmap, SEF ou décisions.

## Diagnostic

B1 — KEEP. Révisions de synthèse : dernière le 6 décembre. Nouveaux sujets : dernier le 5 décembre. Acquis : 5 écritures le 13 décembre, statut CURRENT. La conduction applique toujours d4.record_knowledge dans le tour nominal. Le passage après persistance est continuationReadOnly, frontière de restitution, pas le tour d'écriture. L'arrêt des synthèses n'est pas une panne de persistance. Le choix cognitif de Nora n'a pas été rejoué. LIVE NOT RUN.

B2 — KEEP. Observations fournisseur : Terra demandé le 6 décembre (24) et le 9 (51), puis uniquement Luna les 11 (206), 12 (276) et 13 (179). Les travaux des 11 au 13 ne conservent aucune proposition Terra. Le conducteur admet une proposition à l'invocation suivante du même travail. continueWork reste faux : pas de second segment dans le Runner. Aucune nouvelle frontière. La couverture incomplète des coûts est DEFER vers TRA-01.

A1 — FIX. composeDecisionDisplayTitle prenait un objectRef efx_ pour un titre. Les décisions d'exécution sont rattachées au contrat de la tentative du même projet et de la même version. Un mandat COMPLETED, FAILED ou CANCELLED n'est plus dit en vigueur. Les lignes D6 ne sont pas réécrites.

A2 — FIX. Le cycle ne montrait que les acquis ACTIVE ou CONFIRMED. Les acquis propriétaires sont CURRENT. Un suffixe de type de cycle connu est retiré de l'affichage. Le texte métier restant est conservé. SUPERSEDED reste masqué.

A3 — FIX. displayableRecentRef masque rctr_, efx_ et les préfixes techniques équivalents. La consultation d'un bilan retient vN lorsque la version du contrat est connue. L'identifiant de tentative reste la clé interne de navigation.

## Corrections

13 fichiers, +208 / −10. Aucun fichier créé hors tests existants. Aucune migration. Aucun changement du conducteur, des budgets ou des politiques.

## Validations

Tests unitaires des trois projections : 19 passés.
Typecheck source : aucune erreur sur les fichiers du delta.
Lint des fichiers de logique : exit 0. CursorRealizationSurface conserve 6 avertissements historiques non liés à la ligne modifiée.
Build de production : exit 0. BUILD_ID CAOoR_o4Va4rM8fBZGdRQ.
Runtime DEV : http://127.0.0.1:3100, PID 15106, next start, lane=DEV, base sfia_next_dev port 5433, /login 200, /api/projects 404.
RECETTE inchangée : PID 48544, port 3200, /login 200.
Les trois surfaces métier n'ont pas été ouvertes sans session. REVIEW INCONCLUSIVE — RUNTIME SCREENSHOT REQUIRED pour Procura. Les tests déterministes couvrent les libellés.

## Réserves

B1-SYNTH : les synthèses de sujets ne bougent plus après le 6 décembre alors que des acquis sont encore écrits. Propriétaire : Morris pour un scénario LIVE, pas un correctif Studio non démontré.
B2-LUNA : à partir du 11 décembre les demandes observées sont Luna, sans proposition Terra conservée. Propriétaire : qualification N08. TRA-01 pour la couverture des coûts.
VIS-DEV : captures authentifiées des trois écrans non produites. Sortie : regard Morris en DEV sur une décision d'exécution, le cycle actif et les consultations récentes.
N08 NOT RUN. TRA-01 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Verdict

READY WITH RESERVES.

## Diff complet

```
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-produit-pre-n08.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-produit-pre-n08.md
index abb1b9bfe..d83bb438f 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-produit-pre-n08.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-produit-pre-n08.md
@@ -97,4 +97,18 @@ B1 et B2 sont prioritaires en diagnostic car ils peuvent invalider l'interpréta
 - [Handoff N07 cycle 4](https://github.com/mcleland147/sfia-workspace/blob/0caebb1cbb4a0da763ce09e74c87c00296e52da6/sfia-review-handoff/latest-chatgpt-review.md) ; [CI intégrée N07](https://github.com/mcleland147/sfia-workspace/actions/runs/49183305639).
 - Code : web/src/components/figma/{ProjectJournal,TrajectoryBoard}.tsx ; web/src/app/projects/[projectId]/page.tsx ; web/src/lib/project-recent-consultation.ts ; web/src/domains/knowledge/journal.ts ; web/src/domains/conversation/{service,nora-adapter,run-nora-cognitive-turn,cognitive-policy,semantic-qualification,realization-bilan-tool}.ts et cognitive-resources/. Examiner les tests et propriétaires connexes depuis Git local.

-Pré-check distant ciblé ChatGPT : état local, DB et runtime actuels NON OBSERVÉS directement ; lecture statique et historique non exhaustive. Les sources de vision PNG ne sont pas invoquées comme preuve visuelle ; ce lot corrige l'existant sans redéfinir la vision. Ce document est une trace de cadrage non normative ; les solutions structurantes nécessitent arbitrage Morris.
\ No newline at end of file
+Pré-check distant ciblé ChatGPT : état local, DB et runtime actuels NON OBSERVÉS directement ; lecture statique et historique non exhaustive. Les sources de vision PNG ne sont pas invoquées comme preuve visuelle ; ce lot corrige l'existant sans redéfinir la vision. Ce document est une trace de cadrage non normative ; les solutions structurantes nécessitent arbitrage Morris.
+
+## 10. As-built du 14/12/2026
+
+Diagnostic en lecture seule sur la base RECETTE, sans export de contenu. Les comptages sont des agrégats.
+
+B1 — KEEP. Les révisions de synthèse s'arrêtent le 6 décembre, et aucun nouveau sujet n'est créé après le 5. Cinq acquis sont néanmoins écrits le 13 décembre. La conduction du tour applique toujours `d4.record_knowledge` à côté des autres effets. Le passage de restitution après persistance est en lecture seule, ce qui est sa frontière. L'absence de nouvelles synthèses n'est pas une panne de persistance. La qualité du choix cognitif de Nora reste LIVE NOT RUN.
+
+B2 — KEEP. Les observations de fournisseur demandent Terra jusqu'au 9 décembre, puis seulement Luna les 11, 12 et 13 décembre. Les travaux de ces trois jours ne portent pas de proposition Terra conservée. Le conducteur admet encore une proposition à l'invocation suivante du même travail. `continueWork` reste faux dans la conduite native : une proposition ne change pas le modèle au milieu du Runner. Aucune nouvelle frontière n'est ajoutée. La couverture incomplète des coûts reste pour TRA-01.
+
+A1 — FIX. Le titre prenait l'identifiant `efx_` pour un libellé. La projection rattache le contrat de la tentative du même projet lorsque la version correspond, et un mandat terminé n'est plus présenté comme réutilisable. Les décisions historiques ne sont pas réécrites.
+
+A2 — FIX. Le cycle filtrait les statuts ACTIVE et CONFIRMED, alors que les acquis propriétaires sont CURRENT. Le code de type de cycle en suffixe de finalité n'est plus affiché. Un objectif absent n'est pas inventé.
+
+A3 — FIX. Une métadonnée `rctr_`, `efx_` ou équivalente n'est plus un sous-titre. Une consultation de bilan retient la version du contrat lorsqu'elle est connue. L'identifiant de tentative reste la clé de navigation.
\ No newline at end of file
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index fa8728f28..5c94c68a8 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 14/12/2026 — Fiabilisation du produit avant N08
+
+Les trois projections métier sont corrigées sur la branche `fix/next-product-reliability`. Une autorisation d'exécution affiche le contrat réellement décidé, et un mandat déjà réalisé n'est plus dit en vigueur. Les acquis courants du Journal apparaissent dans le cycle actif. Les consultations récentes ne montrent plus d'identifiant technique. La capitalisation D4 et l'allocation Terra ne sont pas des pannes de persistance : des acquis ont encore été écrits le 13 décembre, et Terra a été demandé jusqu'au 9 décembre. Version `0.0.0-dev`. NO RELEASE. Schéma `032_human_expression_anchor`. Aucune migration. RECETTE non modifiée. N08 NOT RUN. TRA-01 NOT STARTED.
+
 ## ÉTAT COURANT — 14/12/2026 — N07 intégration Git et CI post-merge

 **N07 ACCEPTED WITH RESERVES — MORRIS FINAL ACCEPTANCE — INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED.** [PR #705](https://github.com/mcleland147/sfia-workspace/pull/705), merge `565bf7a3826eb83959bd39c48cf08c2925111487`, HEAD PR `6bf97738929a7dbb7f1e84958a97ff472133fab5`, ancien main `3532536d2a224611e99ea77f83d17d3880c1f7ca`. 39 commits, 62 fichiers Next ; zéro fichier différent HEAD PR/merge. [CI PR Next](https://github.com/mcleland147/sfia-workspace/actions/runs/49182756030) et [CI historique](https://github.com/mcleland147/sfia-workspace/actions/runs/49182755896) SUCCESS ; [CI post-merge Next](https://github.com/mcleland147/sfia-workspace/actions/runs/49183305639) SUCCESS, 5/5 jobs, Required Gate inclus. RECETTE reçue b32517a5 / BUILD_ID 0s1_WdjA4fo4UekEBeRZ2 / port 3200 / schéma 032, version 0.0.0-dev ; seuls 11 documents diffèrent du merge. Aucun nouveau LIVE, aucune modification runtime/DB, aucune promotion. Git local post-merge NON OBSERVÉ. N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index d8667a512..69ba92f3a 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -706,6 +706,10 @@ export default function ProjectPage() {
           supersededByDecisionId?: string | null;
           sourceKind?: string;
           sourceRef?: string;
+          contractId?: string | null;
+          contractTitle?: string | null;
+          contractVersion?: number | null;
+          attemptStatus?: string | null;
           explanation?: JournalDecision["explanation"];
           originSources?: JournalSourceLink[];
           sourcedMotivationExcerpt?: string | null;
@@ -738,6 +742,10 @@ export default function ProjectPage() {
           supersededByDecisionId: d.supersededByDecisionId ?? null,
           sourceKind: d.sourceKind,
           sourceRef: d.sourceRef,
+          contractId: d.contractId ?? null,
+          contractTitle: d.contractTitle ?? null,
+          contractVersion: d.contractVersion ?? null,
+          attemptStatus: d.attemptStatus ?? null,
           explanation: d.explanation ?? null,
           originSources: d.originSources ?? [],
           sourcedMotivationExcerpt: d.sourcedMotivationExcerpt ?? null,
@@ -4774,6 +4782,10 @@ export default function ProjectPage() {
           contradictions={journalContradictions}
           initialNav={journalNav}
           onNavChange={setJournalNav}
+          onOpenContract={(contractId) => {
+            setExecutionContractId(contractId);
+            selectSurface("execution");
+          }}
           onOpenMessage={(messageId) => {
             // The message id is in the URL and in state before Travail paints, so end-scroll cannot win.
             selectSurface("travail", messageId);
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 0e0d8fb98..d31678c2d 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -989,7 +989,9 @@ export function CursorRealizationSurface(props: {
         kind: mode === "results" ? "bilan" : "result",
         attemptId: attempt.attemptId,
         title: body.reading.identity.contractTitle || "Bilan de la réalisation",
-        refLabel: body.reading.identity.contractKey ?? null,
+        refLabel: body.reading.identity.contractVersion != null
+          ? `v${body.reading.identity.contractVersion}`
+          : null,
         resourceKey: "bilan",
         resultId: body.reading.identity.attemptId,
       });
diff --git a/projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx b/projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx
index 84627e8c4..991e3d2d7 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx
@@ -7,6 +7,7 @@ import {
   composeDecisionDisplaySummary,
   composeDecisionDisplayTitle,
   decisionExplanationBody,
+  executionDecisionDisplayTitle,
   parseDecisionEditorial,
   decisionKindDisplayLabel,
   decisionListMetaLabel,
@@ -56,6 +57,10 @@ export type JournalDecision = {
   supersededByDecisionId?: string | null;
   sourceKind?: string;
   sourceRef?: string;
+  contractId?: string | null;
+  contractTitle?: string | null;
+  contractVersion?: number | null;
+  attemptStatus?: string | null;
   explanation?: {
     revisionNumber: number;
     explanationMarkdown: string;
@@ -282,6 +287,11 @@ function subjectBlurb(
 }

 function decisionTitle(d: JournalDecision): string {
+  const fromContract = executionDecisionDisplayTitle({
+    kind: d.kind,
+    contractTitle: d.contractTitle,
+  });
+  if (fromContract) return fromContract;
   const editorial = parseDecisionEditorial(d.explanation?.explanationMarkdown);
   return composeDecisionDisplayTitle({
     statement: d.statement,
@@ -292,11 +302,14 @@ function decisionTitle(d: JournalDecision): string {

 function decisionBlurb(d: JournalDecision): string {
   const editorial = parseDecisionEditorial(d.explanation?.explanationMarkdown);
-  return composeDecisionDisplaySummary({
+  const summary = composeDecisionDisplaySummary({
     statement: d.statement,
     explanationMarkdown: d.explanation?.explanationMarkdown,
     editorialSummary: editorial?.summary,
   });
+  if (summary) return summary;
+  if (d.contractVersion != null) return `Contrat V${d.contractVersion}`;
+  return "";
 }

 function decisionAuthorityLine(d: JournalDecision): string {
@@ -308,6 +321,10 @@ function decisionScopeValidityLine(d: JournalDecision): string {
   const scope = decisionScopeDisplayLabel(d.scope);
   if (d.applicable === false) return `${scope} · non applicable / historique`;
   if (d.supersededByDecisionId) return `${scope} · remplacée`;
+  const attempt = (d.attemptStatus ?? "").toUpperCase();
+  const execution = d.kind === "CURSOR_EXECUTION_MANDATE" || d.kind === "CURSOR_EXECUTION_REFUSAL";
+  if (execution && attempt === "COMPLETED") return `${scope} · mandat consommé`;
+  if (execution && (attempt === "FAILED" || attempt === "CANCELLED")) return `${scope} · mandat clos`;
   return `${scope} · en vigueur`;
 }

@@ -346,6 +363,7 @@ export function ProjectJournal(props: {
   onNavChange?: (nav: JournalNavState) => void;
   onOpenMessage?: (messageId: string) => void;
   onOpenDocument?: (documentId: string, revisionId?: string | null) => void;
+  onOpenContract?: (contractId: string) => void;
   onBackToThread?: () => void;
   /** True while the project continuity read has not completed. Empty is not unloaded. */
   continuityLoading?: boolean;
@@ -1136,6 +1154,16 @@ export function ProjectJournal(props: {
                   <p className="journal-viewer-lede" data-testid="journal-decision-viewer-summary">
                     {decisionBlurb(selectedDecision)}
                   </p>
+                  {selectedDecision.contractId && props.onOpenContract ? (
+                    <button
+                      type="button"
+                      className="journal-viewer-btn"
+                      data-testid="journal-open-contract"
+                      onClick={() => props.onOpenContract?.(selectedDecision.contractId!)}
+                    >
+                      Voir le contrat
+                    </button>
+                  ) : null}
                   <span className={`journal-status journal-status-${decisionStatusLabel(selectedDecision).tone}`}>
                     {decisionStatusLabel(selectedDecision).label}
                   </span>
diff --git a/projects/sfia-studio-next/web/src/components/figma/TrajectoryBoard.tsx b/projects/sfia-studio-next/web/src/components/figma/TrajectoryBoard.tsx
index 89ef4cdba..f07372e54 100644
--- a/projects/sfia-studio-next/web/src/components/figma/TrajectoryBoard.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/TrajectoryBoard.tsx
@@ -7,6 +7,7 @@ import type { InitialQualificationProjection } from "@/domains/pilotage/initial-
 import type { PilotageProjection } from "@/domains/pilotage/types";
 import {
   CYCLE_OBJECTIVE_PENDING_LABEL,
+  cycleAcquisIsShown,
   displayableCycleObjective,
 } from "@/domains/pilotage/cycle-objective-display";
 import { cycleTypeSentenceLabel } from "@/domains/pilotage/cycle-type-labels";
@@ -574,16 +575,15 @@ function ParcoursPrincipal(props: {
   const activeCount = props.cycle ? 1 : 0;
   const cycleCount = cards.length;
   const acquisItems = (props.knowledge?.acquis ?? [])
-    .filter((a) => a.status === "ACTIVE" || a.status === "CONFIRMED" || !a.status)
+    .filter((a) => cycleAcquisIsShown(a.status))
     .slice(0, 2);
   const clarifierItems = (props.knowledge?.openPoints ?? [])
     .filter((o) => o.status === "OPEN")
     .slice(0, 2);
   const acquisExtra = Math.max(
     0,
-    (props.knowledge?.acquis ?? []).filter(
-      (a) => a.status === "ACTIVE" || a.status === "CONFIRMED" || !a.status,
-    ).length - acquisItems.length,
+    (props.knowledge?.acquis ?? []).filter((a) => cycleAcquisIsShown(a.status)).length -
+      acquisItems.length,
   );
   const clarifierExtra = Math.max(
     0,
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts b/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
index fad5ed363..f53970d8e 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
@@ -154,11 +154,25 @@ export const HISTORICAL_DECISION_TITLE = "Arbitrage sans titre éditorial";
 function readableLegacyLabel(value: string | null | undefined): string | null {
   const ref = (value ?? "").trim();
   if (!ref || ref.length > 80 || wordCount(ref) > 12) return null;
-  if (/^(dec_|msg_|proj_|cmd_|trj_|cyc_|grs_|meth_)/i.test(ref)) return null;
+  if (/^(dec_|msg_|proj_|cmd_|trj_|cyc_|grs_|meth_|efx_|tctr_|rqual_|rctr_|tcmd_|rhf_|acq_|subj_)/i.test(ref)) return null;
+  if (/^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(ref)) return null;
   if (/^[A-Z][A-Z0-9_]+$/.test(ref)) return null;
   return ref;
 }

+/** Business title when the execution decision is tied to the contract that was actually decided. */
+export function executionDecisionDisplayTitle(input: {
+  kind: string;
+  contractTitle?: string | null;
+}): string | null {
+  const title = input.contractTitle?.trim();
+  if (!title) return null;
+  const kind = input.kind.trim().toUpperCase();
+  if (kind === "CURSOR_EXECUTION_REFUSAL") return `Refus de réalisation — ${title}`;
+  if (kind === "CURSOR_EXECUTION_MANDATE") return `Autorisation de réalisation — ${title}`;
+  return null;
+}
+
 /**
  * Display title. Never mutates the official D6 statement.
  * A Nora title proposed in the same turn wins. A short human objectRef remains
@@ -322,6 +336,8 @@ export function decisionKindDisplayLabel(kind: string): string {
   if (k === "REVOKE_DECISION") return "Révocation";
   if (k === "APPLY_RESTRICTION") return "Restriction";
   if (k === "LIFT_RESTRICTION") return "Levée de restriction";
+  if (k === "CURSOR_EXECUTION_MANDATE") return "Autorisation de réalisation";
+  if (k === "CURSOR_EXECUTION_REFUSAL") return "Refus de réalisation";
   if (k.includes("CYCLE")) return "Cycle";
   if (k.includes("METHOD")) return "Méthode";
   if (k.includes("TRAJECTORY")) return "Trajectoire";
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts b/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
index d1e20b82f..6ac2568a9 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
@@ -7,7 +7,9 @@ import {
   documentRevisions,
   documents,
   governanceRestrictions,
+  effectAttempts,
   humanDecisions,
+  technicalContracts,
   knowledgeAcquis,
   knowledgeDecisionExplanationRevisions,
   knowledgeOpenPointEvents,
@@ -1135,6 +1137,77 @@ export async function searchJournalDecisions(
   };
 }

+async function executionDecisionContext(
+  pilotId: string,
+  projectId: string,
+  decisions: Array<{ kind: string; sourceRef: string | null; objectRef: string }>,
+) {
+  const attemptIds = [...new Set(
+    decisions
+      .filter((row) => row.kind === "CURSOR_EXECUTION_MANDATE" || row.kind === "CURSOR_EXECUTION_REFUSAL")
+      .map((row) => (row.sourceRef || row.objectRef || "").trim())
+      .filter((id) => id.startsWith("efx_")),
+  )];
+  const empty = new Map<string, {
+    attemptStatus: string;
+    contractId: string | null;
+    contractTitle: string | null;
+    contractVersion: number | null;
+  }>();
+  if (attemptIds.length === 0) return empty;
+  const attempts = await db
+    .select({
+      id: effectAttempts.id,
+      status: effectAttempts.status,
+      planJson: effectAttempts.planJson,
+    })
+    .from(effectAttempts)
+    .where(and(
+      eq(effectAttempts.projectId, projectId),
+      eq(effectAttempts.pilotId, pilotId),
+      inArray(effectAttempts.id, attemptIds),
+    ));
+  const plans = new Map<string, { status: string; contractId: string | null; contractVersion: number | null }>();
+  const contractIds: string[] = [];
+  for (const row of attempts) {
+    let contractId: string | null = null;
+    let contractVersion: number | null = null;
+    try {
+      const plan = JSON.parse(row.planJson || "{}") as { contractId?: string; contractVersion?: number };
+      contractId = plan.contractId?.trim() || null;
+      contractVersion = typeof plan.contractVersion === "number" ? plan.contractVersion : null;
+    } catch {
+      contractId = null;
+    }
+    plans.set(row.id, { status: row.status, contractId, contractVersion });
+    if (contractId) contractIds.push(contractId);
+  }
+  const contracts = contractIds.length === 0 ? [] : await db
+    .select({
+      id: technicalContracts.id,
+      title: technicalContracts.title,
+      version: technicalContracts.version,
+    })
+    .from(technicalContracts)
+    .where(and(
+      eq(technicalContracts.projectId, projectId),
+      eq(technicalContracts.pilotId, pilotId),
+      inArray(technicalContracts.id, [...new Set(contractIds)]),
+    ));
+  const byContract = new Map(contracts.map((row) => [row.id, row]));
+  for (const [attemptId, plan] of plans) {
+    const contract = plan.contractId ? byContract.get(plan.contractId) : null;
+    const sameVersion = Boolean(contract) && (plan.contractVersion == null || contract!.version === plan.contractVersion);
+    empty.set(attemptId, {
+      attemptStatus: plan.status,
+      contractId: sameVersion ? contract!.id : null,
+      contractTitle: sameVersion ? contract!.title : null,
+      contractVersion: sameVersion ? contract!.version : plan.contractVersion,
+    });
+  }
+  return empty;
+}
+
 export async function getJournalProjection(pilotId: string, projectId: string) {
   const knowledge = await listProjectKnowledge(pilotId, projectId);
   const decisionRows = await db
@@ -1155,6 +1228,7 @@ export async function getJournalProjection(pilotId: string, projectId: string) {
     .where(eq(humanDecisions.projectId, projectId))
     .orderBy(desc(humanDecisions.createdAt));

+  const executionContext = await executionDecisionContext(pilotId, projectId, decisionRows);
   const supersededDecisionIds = buildSupersededDecisionIds(decisionRows);
   const supersededBy = new Map<string, string>();
   for (const d of decisionRows) {
@@ -1205,8 +1279,14 @@ export async function getJournalProjection(pilotId: string, projectId: string) {
         contributionKind: q.contributionKind,
       });
     }
+    const attemptId = (d.sourceRef || d.objectRef || "").trim();
+    const execution = executionContext.get(attemptId);
     decisions.push({
       ...d,
+      contractId: execution?.contractId ?? null,
+      contractTitle: execution?.contractTitle ?? null,
+      contractVersion: execution?.contractVersion ?? null,
+      attemptStatus: execution?.attemptStatus ?? null,
       applicable,
       supersededByDecisionId: supersededBy.get(d.id) ?? null,
       explanation:
diff --git a/projects/sfia-studio-next/web/src/domains/pilotage/cycle-objective-display.ts b/projects/sfia-studio-next/web/src/domains/pilotage/cycle-objective-display.ts
index 2e21417ae..a4fdac095 100644
--- a/projects/sfia-studio-next/web/src/domains/pilotage/cycle-objective-display.ts
+++ b/projects/sfia-studio-next/web/src/domains/pilotage/cycle-objective-display.ts
@@ -1,7 +1,10 @@
+import { isCycleTypeLabelKey } from "@/domains/pilotage/cycle-type-labels";
+
 /**
  * Cycle objective display.
  * Nora qualifies the business finality. Studio only distinguishes a present
- * value from the exact absence marker. It does not read the wording.
+ * value from the exact absence marker. A trailing cycle-type code is not part
+ * of that finality.
  */

 /** Stored when no cycle objective was qualified. Exact token, not a sentence match. */
@@ -21,7 +24,18 @@ export function persistableCycleObjective(raw: string | null | undefined): strin

 /** Present objective, or null when the value is empty or the exact absence marker. */
 export function displayableCycleObjective(raw: string | null | undefined): string | null {
-  const text = (raw ?? "").trim();
+  let text = (raw ?? "").trim();
+  if (!text || text === CYCLE_OBJECTIVE_ABSENT) return null;
+  const suffix = text.match(/ — ([A-Z][A-Z0-9_]+)$/);
+  if (suffix?.[1] && isCycleTypeLabelKey(suffix[1])) {
+    text = text.slice(0, text.length - suffix[0].length).trim();
+  }
   if (!text || text === CYCLE_OBJECTIVE_ABSENT) return null;
   return text;
 }
+
+/** Owner acquis stay CURRENT. Older projections also used ACTIVE or CONFIRMED. */
+export function cycleAcquisIsShown(status: string | null | undefined): boolean {
+  const value = (status ?? "").trim();
+  return !value || value === "CURRENT" || value === "ACTIVE" || value === "CONFIRMED";
+}
diff --git a/projects/sfia-studio-next/web/src/lib/project-recent-consultation.ts b/projects/sfia-studio-next/web/src/lib/project-recent-consultation.ts
index c5b07374b..0eba0daae 100644
--- a/projects/sfia-studio-next/web/src/lib/project-recent-consultation.ts
+++ b/projects/sfia-studio-next/web/src/lib/project-recent-consultation.ts
@@ -12,6 +12,8 @@ export function displayableRecentRef(refLabel?: string | null): string | null {
   if (!raw) return null;
   if (/^v\d+$/.test(raw)) return raw;
   if (/^rev:/i.test(raw) || /^v:/i.test(raw)) return null;
+  if (/^(efx_|tctr_|rqual_|rctr_|tcmd_|rhf_|dec_|msg_|proj_|acq_|subj_)/i.test(raw)) return null;
+  if (/^[0-9a-f]{8}-[0-9a-f]{4}-/i.test(raw)) return null;
   return raw;
 }

diff --git a/projects/sfia-studio-next/web/tests/unit/cycle-objective-display.test.ts b/projects/sfia-studio-next/web/tests/unit/cycle-objective-display.test.ts
index a90e4e825..33e1b9861 100644
--- a/projects/sfia-studio-next/web/tests/unit/cycle-objective-display.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/cycle-objective-display.test.ts
@@ -2,6 +2,7 @@ import { describe, expect, it } from "vitest";
 import {
   CYCLE_OBJECTIVE_ABSENT,
   CYCLE_OBJECTIVE_PENDING_LABEL,
+  cycleAcquisIsShown,
   displayableCycleObjective,
   persistableCycleObjective,
 } from "@/domains/pilotage/cycle-objective-display";
@@ -20,5 +21,11 @@ describe("cycle objective without wording interpretation", () => {
     expect(displayableCycleObjective(CYCLE_OBJECTIVE_ABSENT)).toBeNull();
     expect(displayableCycleObjective("   ")).toBeNull();
     expect(CYCLE_OBJECTIVE_PENDING_LABEL.length).toBeGreaterThan(10);
+    expect(displayableCycleObjective("Finalité métier à préciser — CONCEPTION_FONCTIONNELLE")).toBe(
+      "Finalité métier à préciser",
+    );
+    expect(displayableCycleObjective("Ouvrir l'accès — STOP")).toBe("Ouvrir l'accès — STOP");
+    expect(cycleAcquisIsShown("CURRENT")).toBe(true);
+    expect(cycleAcquisIsShown("SUPERSEDED")).toBe(false);
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts b/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts
index f2682afe4..c8427ea91 100644
--- a/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/journal-decision-editorial.test.ts
@@ -14,6 +14,7 @@ import {
   editorialSituationNote,
   decisionExplanationBody,
   decisionKindDisplayLabel,
+  executionDecisionDisplayTitle,
   decisionListMetaLabel,
   decisionScopeDisplayLabel,
   parseDecisionEditorial,
@@ -209,6 +210,21 @@ describe("Journal decision editorial (D6 display-only)", () => {
         objectRef: "CONCEPTION_FONCTIONNELLE",
       }),
     ).toBe(HISTORICAL_DECISION_TITLE);
+    expect(
+      composeDecisionDisplayTitle({
+        statement: "Je mandate l'exécution Cursor du contrat inspecté",
+        objectRef: "efx_f0794e2e-6c6b-45eb-b894-858eef5239da",
+      }),
+    ).toBe(HISTORICAL_DECISION_TITLE);
+    expect(executionDecisionDisplayTitle({
+      kind: "CURSOR_EXECUTION_MANDATE",
+      contractTitle: "Traitement des refus d'approbation",
+    })).toBe("Autorisation de réalisation — Traitement des refus d'approbation");
+    expect(executionDecisionDisplayTitle({
+      kind: "CURSOR_EXECUTION_REFUSAL",
+      contractTitle: "Traitement des refus d'approbation",
+    })).toBe("Refus de réalisation — Traitement des refus d'approbation");
+    expect(decisionKindDisplayLabel("CURSOR_EXECUTION_MANDATE")).toBe("Autorisation de réalisation");
   });

   it("keeps the official choice intact and the summary separate", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/project-recent-consultation.test.ts b/projects/sfia-studio-next/web/tests/unit/project-recent-consultation.test.ts
index 2a2d809c1..ffeb20a8a 100644
--- a/projects/sfia-studio-next/web/tests/unit/project-recent-consultation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/project-recent-consultation.test.ts
@@ -120,6 +120,9 @@ describe("B.8 — pilot consultation identities (MP-08)", () => {
   it("keeps a known version and hides a truncated revision id", () => {
     expect(displayableRecentRef("v3")).toBe("v3");
     expect(displayableRecentRef("rev:abc12345")).toBeNull();
+    expect(displayableRecentRef("rctr_tcmd_9f3a")).toBeNull();
+    expect(recentItemMetaLabel({ kind: "bilan", refLabel: "v2" })).toBe("Version 2");
+    expect(recentItemMetaLabel({ kind: "bilan", refLabel: "efx_f0794e2e-6c6b-45eb-b894-858eef5239da" })).toBeNull();
     expect(recentItemFromDocumentConsultation("d1", "Plan", "rev:abc12345", "rev_abc").refLabel).toBeNull();
     expect(
       recentItemMetaLabel({ kind: "document_nora", refLabel: "v3" }),
```
