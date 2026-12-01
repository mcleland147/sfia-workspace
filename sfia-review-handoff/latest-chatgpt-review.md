# Review Pack FULL — LOT 3 / C2 — qualification et analyse cognitive

Date: 2026-12-01 15:53 Europe/Paris.
Cycle: 8 Delivery / implémentation. Profil: Critical. EVOL.
Delivery: DELIV-2026-12-01-ML5-L3-C2-QUALIFICATION-ANALYSIS.
Classe: NO RELEASE. Version 0.0.0-dev. Schéma 031. Aucune migration.

## Git Truth

Dépôt mcleland147/sfia-workspace.
Worktree /Users/morris/Projects/sfia-wt-next-ml5-20261123.
Branche sfia/next-ml5-integrated-delivery-20261123.
HEAD initial cc8a429b04c8934249a7bb979bad9890f16f0ad2.
HEAD final d0ccb66e7ca782538b5bbba9e650bf71b9cd85f4.
Parent 60c6da8a7faa8c481ce1955402ef440b1015f225.
Tree f1bf884ab42e5b62484b608d84130330e1d8aac5.
Arbre web a6b5a68f713126fd32e590af0ed038b48403353c.
origin/main 997897fd7cf914771e7d08e8030dc7123fab7d25.
Branche documentaire lue, non mergée: 5bedc99a1fbdc9ed4af04ce377686ad4dd12bf92.
Diff publié SHA-256 45ebfb3faac664a3b62f75fec358e4d80cf8272356e435f1dc5657f2a0783cba.
Commit https://github.com/mcleland147/sfia-workspace/commit/d0ccb66e7ca782538b5bbba9e650bf71b9cd85f4
Arbre https://github.com/mcleland147/sfia-workspace/tree/d0ccb66e7ca782538b5bbba9e650bf71b9cd85f4
Diff https://github.com/mcleland147/sfia-workspace/compare/cc8a429b04c8934249a7bb979bad9890f16f0ad2...d0ccb66e7ca782538b5bbba9e650bf71b9cd85f4

Index produit propre. Non suivis historiques exclus.

## Sources réellement lues

- Conception v0.19, blob 1896938ba4fa64d7330f558983f8d39e167805c6, sections 5.21, 6.1 à 6.8, 7.1 à 7.7, 9.2.3, 9.3 et le début du §10. Conséquence: quatre onglets, faits Studio distincts de l'avis Nora, pas de second moteur, pas de migration, qualification sans faux PASS, continuité C3 non implémentée.
- Suivi, blob 516d1bb24af85b27993079dedaa70d36dea1adb2, §7.13 et §8.1. Conséquence: les cinq cycles restent séquentiels et les réserves du lot 2 restent ouvertes.
- Code propriétaire au SHA d'entrée: realization-dossier, qualification route, getRealizationHandoff, qualifyCursorRealization, reprise autonome.
- Non relues dans ce cycle: template v2.6 intégral, SEF, doctrine 30/33/34/35/37, registre des 99 exigences. Elles ne sont pas déclarées lues.

## Runtime

URL http://127.0.0.1:3100
SHA servi d0ccb66e7ca782538b5bbba9e650bf71b9cd85f4
Build eH26wTKm8Z_6l8OLpJvsj
Lane DEV, Cursor LIVE, GitHub REAL, schéma 031.
Démarrage: SFIA_BOOT_DEFER_NORA=0 et SFIA_AUTONOMOUS_NORA_AVIS=0, clé fournisseur Nora non chargée dans le processus. Aucune analyse différée au boot.
RECETTE http://127.0.0.1:3200 PID 68594 inchangée.
Rollback du build précédent: /Users/morris/Projects/sfia-dev-runtime-rollback-SnUrGdSh18XXn7xz1e5bs

## Corrections C1

CR-C1-01. Le SHA de travail vient de la restitution de production, pas seulement de l'ancien manifeste. Les fichiers déclarés et observés restent séparés. Preuve: GET Chantiers360 workSha 3580257288630c6a29378753efd4d0f1dc1f8388 et handoffSha 7b1f2281352bad34eb195054d9a6fd5c88e7d929. Statut corrigé pour ces références. Limite: la comparaison Git reste bornée.

CR-C1-02. Le GET et le POST passent par getCursorAttempt et getRealizationHandoff. Le manifeste et le rapport ne sont projetés que si l'accès courant est authorized. Statut corrigé sur le chemin de qualification. Limite: la révocation réelle pendant un parcours complet reste différée.

CR-C1-03. format_incomplete, un identifiant de handoff seul et une référence seulement reçue ne rendent pas une restitution exploitable. Le dossier peut rester partiel. Preuve unitaire. Statut corrigé.

CR-C1-04. Le dossier expose contrat, version 1, empreinte ec8eb2dc5ad7966dfae66dce4537d482d80289028b879ccd576a70309d389ec0 et intervention riv_d2655efd-2aec-487b-9afe-649fb96355b9. L'attachement Nora après requalification ne s'écrit que si updatedAt est encore celui du snapshot. Statut corrigé pour l'identité et le refus d'attachement obsolète.

CR-C1-05. Les sections v0.19 citées ont été lues avant les modifications de ce cycle. Statut corrigé pour ces sections.

## Qualification et Nora

qualifyCursorRealization refuse la conformité lorsqu'une contradiction déclaré/observé est fournie. Un critère n'est pas satisfait par la seule présence du texte. Nora reçoit les faits Studio dans le prompt et ne doit pas les régénérer. Une réponse de fixture est marquée ANALYSE DE SUBSTITUTION, pas un avis LIVE. Une synthèse déterministe reste attribuée à Studio. Aucune qualification n'a été écrite sur le dossier historique Chantiers360: le GET reste MISSING, qualification en attente, analyse non produite.

Le chemin HTTP cognitif de substitution n'a pas été exécuté dans ce cycle. La pertinence LIVE n'est pas prouvée.

## Tests

npx vitest run tests/unit/realization-dossier.test.ts tests/unit/ml5-cursor-qualify.test.ts tests/unit/realization-presentation.test.ts tests/unit/realization-followup.test.ts tests/unit/ml5-nora-contract-bridge.test.ts
5 fichiers, 42 PASS, 0 FAIL.
npx vitest run tests/integration/ml5-qualification-requalify.pg.test.ts
1 PASS.
TypeScript: 16 diagnostics historiques, aucun nouveau après correction du type de consultation.
Build Next.js compilé.
CI NOT RUN — BY MANDATE.

## Preuves différées

| ID | Attendu | Obtenu | Restant | Motif | Impact C3 | Cible | Clôture |
|---|---|---|---|---|---|---|---|
| C2-I LIVE | Avis Nora sur pièces réelles | Chemin et garde de snapshot | Appel cognitif réel | GO LIVE non donné | C3 ne doit pas traiter un avis comme prouvé | RECETTE | NOT RUN — DEFERRED TO RECETTE |
| C2-C révocation parcours | Contenu retiré après révocation réelle | Lecteur canonique sur GET/POST | Parcours utilisateur complet | Mieux qualifié avec le fournisseur | Le lecteur existe | RECETTE | NOT RUN — DEFERRED TO RECETTE |
| C2-L course réelle | Deux requalifications simultanées | Garde updatedAt | Deux sessions concurrentes | Le sleep n'est pas une preuve | La garde est dans le code | C5 ou RECETTE | NOT RUN — DEFERRED TO RECETTE |
| F2 | Finition graphique | Consultation fonctionnelle | Cycle 4 | Réservé | Aucun sur le contrat | C4 | NOT RUN — DEFERRED TO C4 |

## Contrat C3

Le consommateur peut résoudre, côté serveur, la tentative, le contrat, sa version, son empreinte, l'intervention, le SHA de travail, le SHA de handoff et l'état d'analyse. C3 n'est pas implémenté. Aucune capitalisation, aucun journal, aucune décision.

## Verdict

LOT 3 / C2 — READY WITH DOCUMENTED RESERVES

REVIEW PACK FULL. Mono-cycle: oui. Réinitialisé: oui. Créations nouvelles: non, les modules existants sont étendus. Diff utile: oui. Synthesis only: non.

## Diff publié cc8a429b..d0ccb66e

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 9733b592..1956417b 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,15 @@
+## delivery_id: DELIV-2026-12-01-ML5-L3-C2-QUALIFICATION-ANALYSIS
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV only — cycle 2, qualification et analyse cognitive
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `cc8a429b04c8934249a7bb979bad9890f16f0ad2`
+- **commit**: `feat(next): qualify realization evidence and contextualize Nora analysis`. Le SHA résultant est consigné dans le handoff.
+- **schema_revision**: inchangé, `031`. Aucune migration.
+- **scope**: corrections CR-C1-01 à CR-C1-04, qualification sur le dossier autorisé, contradiction bloquante, attachement Nora refusé s'il ne correspond plus au snapshot, substitution cognitive distincte d'un avis LIVE.
+- **reserves**: pertinence cognitive LIVE non prouvée. Comparaison Git bornée. CI non exécutée. NO RELEASE.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-01-ML5-L3-C1-REALIZATION-DOSSIER
[blank-context]
 - **date_local**: 2026-12-01 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 99c97925..9563fd6d 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -1,4 +1,8 @@
[blank-context]
+## Qualification et analyse — 1er décembre 2026
+
+Le dossier lu par la qualification passe par les lecteurs qui appliquent les droits courants. Une restitution de format incomplet, un simple identifiant de handoff ou une référence reçue ne rendent pas le dossier disponible au sens d'une restitution exploitable. Le SHA de travail observé est repris depuis la restitution de production. Une divergence entre fichiers déclarés et fichiers observés reste visible et empêche un verdict de conformité. Une analyse Nora produite pour un snapshot n'est pas attachée si ce snapshot a déjà été remplacé. Une réponse de substitution n'est pas présentée comme un avis LIVE.
+
 ## Dossier de réalisation — 1er décembre 2026
[blank-context]
 Le dossier consultable est une projection des restitutions déjà conservées. Une tentative préparée ou seulement autorisée n'apparaît pas comme bilan. Une tentative terminée, arrêtée ou échouée dont l'état est établi reste consultable même si la qualification D8 et l'analyse Nora sont absentes. Un inventaire absent n'est pas affiché comme un zéro constaté. Aucune nouvelle table. Le cycle 2 n'est pas implémenté.
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
index 42a872e5..a5a92d01 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
@@ -1,8 +1,9 @@
 import { NextResponse } from "next/server";
 import { and, eq, sql } from "drizzle-orm";
 import { db } from "@/db/client";
-import { effectAttempts, realizationHandoffs, realizationQualifications } from "@/db/schema";
+import { effectAttempts, realizationQualifications } from "@/db/schema";
 import { getCursorAttempt } from "@/domains/execution/cursor-attempt-service";
+import { getRealizationHandoff } from "@/domains/execution/cursor-handoff";
 import { getTechnicalContract } from "@/domains/execution/technical-contract";
 import type { HandoffManifest } from "@/domains/execution/handoff-integrity";
 import {
@@ -23,39 +24,20 @@ import { assessRealizationDossier } from "@/domains/execution/realization-dossie
 import { requireStudioSession } from "@/domains/identity/session";
 import { newId } from "@/lib/ids";
 import { studioErrorResponse, StudioError } from "@/lib/http-errors";
-import type { CursorLiveProjection } from "@/domains/execution/types";
-
-function assessDossierForRow(
-  attemptId: string,
-  row: { status: string; planJson: string; resultJson: string } | undefined,
-  qualificationPresent: boolean,
-  noraAnalysisPresent: boolean,
-  manifest: HandoffManifest | null,
-) {
-  let live: CursorLiveProjection = {};
-  let plan: { contractId?: string; contractVersion?: number; contractFingerprint?: string; interventionId?: string } = {};
-  try {
-    live = JSON.parse(row?.resultJson || "{}") as CursorLiveProjection;
-  } catch {
-    live = {};
-  }
-  try {
-    plan = JSON.parse(row?.planJson || "{}") as typeof plan;
-  } catch {
-    plan = {};
-  }
-  return assessRealizationDossier({
-    attemptId,
-    status: row?.status ?? "UNKNOWN",
-    contractId: plan.contractId ?? null,
-    contractVersion: plan.contractVersion ?? null,
-    contractFingerprint: plan.contractFingerprint ?? null,
-    interventionId: plan.interventionId ?? null,
-    qualificationPresent,
-    noraAnalysisPresent,
-    manifest,
-    live,
-  });
+function assessDossierForRow(input: {
+  attemptId: string;
+  status: string;
+  contractId?: string | null;
+  contractVersion?: number | null;
+  contractFingerprint?: string | null;
+  interventionId?: string | null;
+  qualificationPresent: boolean;
+  noraAnalysisPresent: boolean;
+  handoffIntegrityHash?: string | null;
+  manifest: HandoffManifest | null;
+  live: Parameters<typeof assessRealizationDossier>[0]["live"];
+}) {
+  return assessRealizationDossier(input);
 }
[blank-context]
 function consultationDossier(input: {
@@ -70,7 +52,10 @@ function consultationDossier(input: {
     state === "unknown" ? undefined : items ?? [];
   return {
     attemptId: input.attemptId,
-    contractId: input.planContractId,
+    contractId: input.assessed.contractId ?? input.planContractId,
+    contractVersion: input.assessed.contractVersion,
+    contractFingerprint: input.assessed.contractFingerprint,
+    interventionId: input.assessed.interventionId,
     handoffId: input.handoff?.id ?? null,
     handoffStatus: input.handoff?.status ?? "MISSING",
     dossierVersion:
@@ -88,7 +73,7 @@ function consultationDossier(input: {
       ? {
           branch: input.manifest.git.branch ?? null,
           baseRef: input.manifest.git.baseSha ?? null,
-          tipSha: input.manifest.git.tipSha ?? null,
+          tipSha: input.assessed.workSha ?? input.manifest.git.tipSha ?? null,
           remoteSha: null,
         }
       : null,
@@ -99,6 +84,13 @@ function consultationDossier(input: {
     qualificationState: input.assessed.qualification,
     noraAnalysis: input.assessed.noraAnalysis,
     restitutions: input.assessed.restitutions,
+    workSha: input.assessed.workSha,
+    handoffSha: input.assessed.handoffSha,
+    contradictions: input.assessed.contradictions,
+    filesDeleted: listed(input.assessed.filesDeleted.state, input.manifest?.filesDeleted),
+    filesDeletedState: input.assessed.filesDeleted.state,
+    filesMoved: listed(input.assessed.filesMoved.state, input.assessed.filesMoved.items),
+    filesMovedState: input.assessed.filesMoved.state,
     filesCreatedState: input.assessed.filesCreated.state,
     filesModifiedState: input.assessed.filesModified.state,
     testsDeclaredState: input.assessed.testsDeclared.state,
@@ -114,7 +106,7 @@ export async function GET(
   try {
     const session = await requireStudioSession();
     const { projectId, attemptId } = await ctx.params;
-    await getCursorAttempt({
+    const attempt = await getCursorAttempt({
       pilotId: session.pilotId,
       projectId,
       attemptId,
@@ -132,64 +124,51 @@ export async function GET(
         )
         .limit(1)
     )[0];
-    const attemptRow = (
-      await db
-        .select()
-        .from(effectAttempts)
-        .where(
-          and(
-            eq(effectAttempts.id, attemptId),
-            eq(effectAttempts.projectId, projectId),
-            eq(effectAttempts.pilotId, session.pilotId),
-          ),
-        )
-        .limit(1)
-    )[0];
-    const handoff = (
-      await db
-        .select()
-        .from(realizationHandoffs)
-        .where(
-          and(
-            eq(realizationHandoffs.attemptId, attemptId),
-            eq(realizationHandoffs.projectId, projectId),
-            eq(realizationHandoffs.pilotId, session.pilotId),
-          ),
-        )
-        .limit(1)
-    )[0];
-    let manifest: HandoffManifest | null = null;
+    const handoffView = await getRealizationHandoff({
+      pilotId: session.pilotId,
+      projectId,
+      attemptId,
+    });
+    const contentAllowed = handoffView.currentAccess === "authorized";
+    const manifest = contentAllowed ? handoffView.handoff?.manifest ?? null : null;
+    let interventionId: string | null = null;
     try {
-      manifest = handoff ? (JSON.parse(handoff.manifestJson || "{}") as HandoffManifest) : null;
+      interventionId = (
+        await getTechnicalContract({
+          pilotId: session.pilotId,
+          projectId,
+          contractId: attempt.plan.contractId,
+        })
+      ).interventionId;
     } catch {
-      manifest = null;
+      interventionId = null;
     }
-    const assessed = assessDossierForRow(
+    const assessed = assessDossierForRow({
       attemptId,
-      attemptRow,
-      Boolean(row),
-      Boolean(row?.noraAnalysisMarkdown),
+      status: attempt.status,
+      contractId: attempt.plan.contractId,
+      contractVersion: attempt.plan.contractVersion,
+      contractFingerprint: attempt.plan.contractFingerprint,
+      interventionId,
+      qualificationPresent: Boolean(row),
+      noraAnalysisPresent: Boolean(row?.noraAnalysisMarkdown),
+      handoffIntegrityHash: contentAllowed ? handoffView.handoff?.integrityHash ?? null : null,
       manifest,
-    );
-    let live: Record<string, unknown> = {};
-    let planContractId: string | null = null;
-    try {
-      live = JSON.parse(attemptRow?.resultJson || "{}") as Record<string, unknown>;
-    } catch {
-      live = {};
-    }
-    try {
-      planContractId = (JSON.parse(attemptRow?.planJson || "{}") as { contractId?: string }).contractId ?? null;
-    } catch {
-      planContractId = null;
-    }
+      live: attempt.live,
+    });
     const dossier = consultationDossier({
       attemptId,
       assessed,
-      handoff,
+      handoff: handoffView.handoff
+        ? {
+            id: handoffView.handoff.id,
+            status: handoffView.handoff.status,
+            integrityHash: contentAllowed ? handoffView.handoff.integrityHash : null,
+          }
+        : undefined,
       manifest,
-      live,
-      planContractId,
+      live: attempt.live as unknown as Record<string, unknown>,
+      planContractId: attempt.plan.contractId,
     });
     if (!row) {
       return NextResponse.json({ status: "MISSING", qualification: null, dossier });
@@ -246,16 +225,38 @@ export async function POST(
       projectId,
       attemptId,
     });
-    const handoff = (
-      await db
-        .select()
-        .from(realizationHandoffs)
-        .where(eq(realizationHandoffs.attemptId, attemptId))
-        .limit(1)
-    )[0];
-    const manifest = handoff
-      ? (JSON.parse(handoff.manifestJson || "{}") as HandoffManifest)
-      : null;
+    const handoffView = await getRealizationHandoff({
+      pilotId: session.pilotId,
+      projectId,
+      attemptId,
+    });
+    const readableHandoff = handoffView.currentAccess === "authorized" ? handoffView.handoff : null;
+    const handoff = handoffView.handoff
+      ? {
+          id: handoffView.handoff.id,
+          status: handoffView.handoff.status,
+          integrityHash: handoffView.handoff.integrityHash,
+          reportMarkdown: readableHandoff?.reportMarkdown ?? null,
+        }
+      : undefined;
+    const manifest = readableHandoff?.manifest ?? null;
+    const assessed = assessRealizationDossier({
+      attemptId,
+      status: attempt.status,
+      contractId: attempt.plan.contractId,
+      contractVersion: attempt.plan.contractVersion,
+      contractFingerprint: attempt.plan.contractFingerprint,
+      live: attempt.live,
+      manifest,
+      handoffIntegrityHash: readableHandoff?.integrityHash ?? null,
+    });
+    const studioFacts = [
+      `contrat ${attempt.plan.contractId} version ${attempt.plan.contractVersion}`,
+      `empreinte ${attempt.plan.contractFingerprint}`,
+      `workSha ${assessed.workSha ?? "non établi"}`,
+      `handoffSha ${assessed.handoffSha ?? "non établi"}`,
+      ...assessed.contradictions,
+    ];
[blank-context]
     let contractTitle: string | null = null;
     let acceptanceCriteria: string[] = [];
@@ -315,6 +316,7 @@ export async function POST(
         reportMarkdown: handoff?.reportMarkdown ?? null,
         manifest,
         terminalStatus: attempt.live.terminalStatus ?? null,
+        sourceContradiction: assessed.contradictions.length > 0,
       });
     }
[blank-context]
@@ -337,6 +339,7 @@ export async function POST(
             contractTitle,
             attemptId,
             sourcesAccessible: manifest?.sourcesConsulted,
+            studioFacts,
           }),
           "",
           "OUTILS D8 OBLIGATOIRES pour cette analyse:",
@@ -390,6 +393,16 @@ export async function POST(
                 ],
               });
           const raw = (reply.content ?? "").trim();
+          if (
+            (reply.mode === "deterministic-fixture" || reply.mode === "provider-simulated") &&
+            raw.length > 0
+          ) {
+            return {
+              finalMarkdown: `[ANALYSE DE SUBSTITUTION — pas un avis Nora LIVE]\n\n${raw}`,
+              noraKind: "NORA_SUBSTITUTE" as const,
+              limits: [...limits, `NORA_SUBSTITUTE_${reply.mode}`, "NORA_LIVE_NOT_RUN"],
+            };
+          }
           const prefixed = raw.includes("ANALYSE COGNITIVE NORA (D3)")
             ? raw
             : `[ANALYSE COGNITIVE NORA (D3)]\n\n${raw}`;
@@ -571,8 +584,9 @@ export async function POST(
         };
       });
       const attached = await attachNoraAnalysisMarkdown(txResult.q);
+      let attachedMarkdown = attached.finalMarkdown;
       if (attached.finalMarkdown) {
-        await db
+        const written = await db
           .update(realizationQualifications)
           .set({
             noraAnalysisMarkdown: attached.finalMarkdown,
@@ -583,10 +597,21 @@ export async function POST(
               `PREVIOUS_VERDICT:${txResult.previousVerdict}`,
               `PROOF_VERIFIED:${proofCheck.candidate.kind}`,
               `NEW_PROOF_REF:${proofCheck.candidate.ref}`,
+              `SNAPSHOT:${now.toISOString()}`,
             ]),
             updatedAt: new Date(),
           })
-          .where(eq(realizationQualifications.id, txResult.qualificationId));
+          .where(
+            and(
+              eq(realizationQualifications.id, txResult.qualificationId),
+              eq(realizationQualifications.updatedAt, now),
+            ),
+          )
+          .returning({ id: realizationQualifications.id });
+        if (written.length === 0) {
+          attachedMarkdown = null;
+          attached.limits.push("STALE_ANALYSIS_NOT_ATTACHED");
+        }
       }
       return NextResponse.json({
         qualificationId: txResult.qualificationId,
@@ -596,8 +621,8 @@ export async function POST(
         rubrics: txResult.q.rubrics,
         limits: attached.limits,
         history: txResult.history,
-        noraAnalysisMarkdown: attached.finalMarkdown,
-        noraAnalysisKind: attached.noraKind,
+        noraAnalysisMarkdown: attachedMarkdown,
+        noraAnalysisKind: attachedMarkdown ? attached.noraKind : "UNAVAILABLE",
         testsPass: txResult.q.testsPass,
         conformityProven: txResult.q.conformityProven,
         morrisAcceptance: txResult.q.morrisAcceptance,
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
index dd4c70db..d5ed12fd 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
@@ -46,6 +46,11 @@ export type BilanDossierStructured = {
   };
   terminalStatus?: string | null;
   pipelineStatus?: string | null;
+  workSha?: string | null;
+  handoffSha?: string | null;
+  contradictions?: string[];
+  contractVersion?: number | null;
+  contractFingerprint?: string | null;
   availability?: "none" | "forming" | "partial" | "available";
   qualificationState?: "present" | "pending";
   noraAnalysis?: "present" | "not_produced";
@@ -139,7 +144,9 @@ export function RealizationBilan(props: {
       ? "Réservé · consultatif"
       : props.noraAnalysisKind === "DETERMINISTIC_SYNTHESIS"
         ? "Synthèse déterministe (≠ Nora LIVE)"
-        : d?.noraAnalysis === "not_produced"
+        : props.noraAnalysisKind === "NORA_SUBSTITUTE"
+        ? "Substitution, pas un avis LIVE"
+      : d?.noraAnalysis === "not_produced"
         ? "Non produite"
         : "Analyse absente";
[blank-context]
@@ -247,8 +254,8 @@ export function RealizationBilan(props: {
               rubrique="GIT ET CONTINUITÉ"
               facts={[
                 `Branche / base : ${d?.git?.branch ?? "N/A"} / ${d?.git?.baseRef ?? "N/A"}`,
-                `SHA de travail : ${d?.git?.tipSha ?? "non établi"}`,
-                `Handoff : ${d?.restitutions?.handoff?.commitSha ?? "non établi"}`,
+                `SHA de travail : ${d?.workSha ?? d?.git?.tipSha ?? "non établi"}`,
+                `Handoff : ${d?.handoffSha ?? d?.restitutions?.handoff?.commitSha ?? "non établi"}`,
                 `SHA distant vérifié : ${d?.git?.remoteSha ?? "non constaté"}`,
                 "Aucun PR, merge ni promotion induits",
               ]}
@@ -445,10 +452,24 @@ export function RealizationBilan(props: {
       {props.activeTab === "ecarts" ? (
         <div data-testid="bilan-structured" data-tab="ecarts">
           <div className="fig-proof-grid" data-testid="bilan-structured-ecarts">
+            {(d?.contradictions ?? []).map((item, i) => (
+              <ProofCard
+                key={`contradiction-${i}`}
+                rubrique="CONTRADICTION"
+                facts={[
+                  "Attendu : déclaration et observation concordantes",
+                  `Constaté : ${item}`,
+                  "Impact : conformité non conclue",
+                  "Suite : confronter les deux sources, sans choisir l'une en silence",
+                ]}
+              />
+            ))}
             {(d?.gaps && d.gaps.length > 0
               ? d.gaps
+              : d?.contradictions?.length
+                ? []
               : [
-                  "Aucun écart inventorié — état UNKNOWN (≠ absence d'écart démontrée)",
+                  "Aucun écart inventorié — information non établie, pas une absence démontrée",
                 ]
             ).map((g, i) => (
               <ProofCard
diff --git a/projects/sfia-studio-next/web/src/domains/execution/realization-dossier.ts b/projects/sfia-studio-next/web/src/domains/execution/realization-dossier.ts
index 0d58fbfe..a3205ff2 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/realization-dossier.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/realization-dossier.ts
@@ -1,15 +1,22 @@
+type Access = string | null;
+
 type DossierLive = {
   terminalStatus?: string | null;
   restitutionPipelineStatus?: string | null;
+  restitutionDossierVersion?: number | null;
   restitutionHandoffId?: string | null;
-  sdkOriginalReport?: { contentFingerprint?: string | null } | null;
+  sdkOriginalReport?: { contentFingerprint?: string | null; originalText?: string | null } | null;
   tripleRestitution?: {
-    sdk?: { availability?: string | null; contentFingerprint?: string | null } | null;
-    handoff?: { availability?: string | null; commitSha?: string | null } | null;
-    productions?: { availability?: string | null; bounded?: boolean | null } | null;
-    productionRefs?: Array<{ availability?: string | null }> | null;
+    sdk?: { availability?: string | null; contentFingerprint?: string | null; currentAccess?: Access } | null;
+    handoff?: { availability?: string | null; commitSha?: string | null; currentAccess?: Access } | null;
+    productions?: {
+      availability?: string | null;
+      commitSha?: string | null;
+      bounded?: boolean | null;
+      currentAccess?: Access;
+    } | null;
+    productionRefs?: Array<{ availability?: string | null; commitSha?: string | null }> | null;
   } | null;
-  providerInvokedAt?: string | null;
 };
[blank-context]
 /** Consultable realization dossier. Distinct from a D8 qualification and from Nora's avis. */
@@ -22,6 +29,14 @@ export type FactList<T> = {
   items: T[];
 };
[blank-context]
+export type RestitutionReading = {
+  availability: string;
+  detained: boolean;
+  usable: boolean;
+  integrity: "verified" | "unverified" | "absent";
+  currentAccess: Access;
+};
+
 export type RealizationDossier = {
   attemptId: string;
   availability: RealizationDossierAvailability;
@@ -29,26 +44,33 @@ export type RealizationDossier = {
   contractVersion: number | null;
   contractFingerprint: string | null;
   interventionId: string | null;
+  dossierVersion: number | null;
   terminalStatus: string | null;
   pipelineStatus: string | null;
   qualification: "present" | "pending";
   noraAnalysis: "present" | "not_produced";
+  workSha: string | null;
+  handoffSha: string | null;
   restitutions: {
-    sdk: { availability: string; fingerprint: string | null };
-    handoff: { availability: string; commitSha: string | null };
-    productions: { availability: string; bounded: boolean };
+    sdk: RestitutionReading & { fingerprint: string | null };
+    handoff: RestitutionReading & { commitSha: string | null };
+    productions: RestitutionReading & { bounded: boolean; commitSha: string | null };
   };
   filesCreated: FactList<string>;
   filesModified: FactList<string>;
   filesDeleted: FactList<string>;
   filesMoved: FactList<string>;
+  filesDeclared: FactList<string>;
+  filesObserved: FactList<string>;
   testsDeclared: FactList<string>;
   testsCaptured: FactList<string>;
   gaps: FactList<string>;
+  contradictions: string[];
   limits: string[];
 };
[blank-context]
-const HELD = new Set(["received", "accessible", "publication_observed", "format_incomplete"]);
+const DETAINED = new Set(["received", "accessible", "publication_observed", "publication_declared", "format_incomplete"]);
+const USABLE = new Set(["received", "accessible", "publication_observed"]);
 const ESTABLISHED_TERMINAL = new Set(["finished", "error", "cancelled"]);
[blank-context]
 function factList<T>(value: T[] | null | undefined, known: boolean): FactList<T> {
@@ -57,8 +79,8 @@ function factList<T>(value: T[] | null | undefined, known: boolean): FactList<T>
   return { state: "listed", items: value };
 }
[blank-context]
-function held(availability: string | null | undefined): boolean {
-  return HELD.has(availability ?? "");
+function accessBlocks(access: Access | undefined): boolean {
+  return access === "inaccessible" || access === "unidentified" || access === "not_collected";
 }
[blank-context]
 export function assessRealizationDossier(input: {
@@ -70,14 +92,18 @@ export function assessRealizationDossier(input: {
   interventionId?: string | null;
   qualificationPresent?: boolean;
   noraAnalysisPresent?: boolean;
+  handoffIntegrityHash?: string | null;
   manifest?: {
     filesCreated?: string[];
     filesModified?: string[];
     filesDeleted?: string[];
+    filesDeclared?: string[];
+    filesObserved?: string[];
     filesMoved?: Array<string | { from: string; to: string }>;
     testsDeclared?: string[];
     testsCaptured?: string[];
     gaps?: string[];
+    git?: { tipSha?: string | null; baseSha?: string | null };
   } | null;
   live: DossierLive;
 }): RealizationDossier {
@@ -87,22 +113,71 @@ export function assessRealizationDossier(input: {
     ESTABLISHED_TERMINAL.has(terminal ?? "") ||
     input.status === "COMPLETED" ||
     input.status === "FAILED";
-  const sdkHeld =
-    held(triple?.sdk?.availability) || Boolean(input.live.sdkOriginalReport?.contentFingerprint);
-  const handoffHeld = held(triple?.handoff?.availability) || Boolean(input.live.restitutionHandoffId);
-  const productionsHeld =
-    held(triple?.productions?.availability) ||
-    (triple?.productionRefs ?? []).some((item) => held(item.availability));
-  const heldCount = [sdkHeld, handoffHeld, productionsHeld].filter(Boolean).length;
+  const fingerprint =
+    input.live.sdkOriginalReport?.contentFingerprint ?? triple?.sdk?.contentFingerprint ?? null;
+  const sdkAccess = triple?.sdk?.currentAccess ?? null;
+  const handoffAccess = triple?.handoff?.currentAccess ?? null;
+  const productionAccess = triple?.productions?.currentAccess ?? null;
+  const sdkDetained = DETAINED.has(triple?.sdk?.availability ?? "") || Boolean(fingerprint);
+  const handoffDetained =
+    DETAINED.has(triple?.handoff?.availability ?? "") || Boolean(input.live.restitutionHandoffId);
+  const productionDetained =
+    DETAINED.has(triple?.productions?.availability ?? "") ||
+    (triple?.productionRefs ?? []).some((item) => DETAINED.has(item.availability ?? ""));
+  const sdkUsable =
+    USABLE.has(triple?.sdk?.availability ?? "") &&
+    Boolean(fingerprint) &&
+    Boolean(input.live.sdkOriginalReport?.originalText || sdkAccess === "authorized") &&
+    !accessBlocks(sdkAccess);
+  const handoffUsable =
+    USABLE.has(triple?.handoff?.availability ?? "") &&
+    Boolean(input.handoffIntegrityHash) &&
+    !accessBlocks(handoffAccess);
+  const workSha =
+    triple?.productions?.commitSha ??
+    input.manifest?.git?.tipSha ??
+    (triple?.productionRefs ?? []).find((item) => item.commitSha)?.commitSha ??
+    null;
+  const productionUsable =
+    (triple?.productions?.availability === "publication_observed" ||
+      (triple?.productions?.availability === "accessible" && Boolean(workSha))) &&
+    !accessBlocks(productionAccess);
   const forming =
     !established &&
     (input.live.restitutionPipelineStatus === "COLLECTING" ||
       input.live.restitutionPipelineStatus === "QUALIFYING");
   let availability: RealizationDossierAvailability = "none";
   if (forming) availability = "forming";
-  else if (established && heldCount === 3) availability = "available";
+  else if (established && sdkUsable && handoffUsable && productionUsable) availability = "available";
   else if (established) availability = "partial";
   const knownManifest = input.manifest != null;
+  const declared = factList(input.manifest?.filesDeclared, knownManifest);
+  const observed = factList(input.manifest?.filesObserved, knownManifest);
+  const contradictions: string[] = [];
+  if (declared.state === "listed" && observed.state === "listed") {
+    const declaredSet = new Set(declared.items);
+    const observedSet = new Set(observed.items);
+    const onlyDeclared = declared.items.filter((item) => !observedSet.has(item));
+    const onlyObserved = observed.items.filter((item) => !declaredSet.has(item));
+    if (onlyDeclared.length || onlyObserved.length) {
+      contradictions.push(
+        `Déclaré ${declared.items.length}, observé ${observed.items.length}.`,
+      );
+    }
+  }
+  const reading = (
+    availabilityValue: string,
+    detained: boolean,
+    usable: boolean,
+    integrity: RestitutionReading["integrity"],
+    currentAccess: Access,
+  ): RestitutionReading => ({
+    availability: availabilityValue,
+    detained,
+    usable,
+    integrity,
+    currentAccess,
+  });
   return {
     attemptId: input.attemptId,
     availability,
@@ -110,22 +185,44 @@ export function assessRealizationDossier(input: {
     contractVersion: input.contractVersion ?? null,
     contractFingerprint: input.contractFingerprint ?? null,
     interventionId: input.interventionId ?? null,
+    dossierVersion: input.live.restitutionDossierVersion ?? null,
     terminalStatus: terminal,
     pipelineStatus: input.live.restitutionPipelineStatus ?? null,
     qualification: input.qualificationPresent ? "present" : "pending",
     noraAnalysis: input.noraAnalysisPresent ? "present" : "not_produced",
+    workSha,
+    handoffSha: triple?.handoff?.commitSha ?? null,
     restitutions: {
       sdk: {
-        availability: triple?.sdk?.availability ?? (sdkHeld ? "received" : "not_received"),
-        fingerprint: input.live.sdkOriginalReport?.contentFingerprint ?? triple?.sdk?.contentFingerprint ?? null,
+        ...reading(
+          triple?.sdk?.availability ?? (sdkDetained ? "received" : "not_received"),
+          sdkDetained,
+          sdkUsable,
+          fingerprint ? "unverified" : "absent",
+          sdkAccess,
+        ),
+        fingerprint,
       },
       handoff: {
-        availability: triple?.handoff?.availability ?? (handoffHeld ? "received" : "not_received"),
+        ...reading(
+          triple?.handoff?.availability ?? (handoffDetained ? "received" : "not_received"),
+          handoffDetained,
+          handoffUsable,
+          input.handoffIntegrityHash ? "verified" : "absent",
+          handoffAccess,
+        ),
         commitSha: triple?.handoff?.commitSha ?? null,
       },
       productions: {
-        availability: triple?.productions?.availability ?? (productionsHeld ? "accessible" : "not_observed"),
+        ...reading(
+          triple?.productions?.availability ?? (productionDetained ? "received" : "not_observed"),
+          productionDetained,
+          productionUsable,
+          productionUsable ? "unverified" : "absent",
+          productionAccess,
+        ),
         bounded: triple?.productions?.bounded === true,
+        commitSha: workSha,
       },
     },
     filesCreated: factList(input.manifest?.filesCreated, knownManifest),
@@ -137,13 +234,16 @@ export function assessRealizationDossier(input: {
       ),
       knownManifest,
     ),
+    filesDeclared: declared,
+    filesObserved: observed,
     testsDeclared: factList(input.manifest?.testsDeclared, knownManifest),
     testsCaptured: factList(input.manifest?.testsCaptured, knownManifest),
     gaps: factList(input.manifest?.gaps, knownManifest),
+    contradictions,
     limits: [
-      "QUALIFICATION_D8_NOT_THIS_CYCLE",
-      "NORA_ANALYSIS_NOT_THIS_CYCLE",
       ...(triple?.productions?.bounded ? ["GIT_COMPARISON_BOUNDED"] : []),
+      ...(triple?.sdk?.availability === "format_incomplete" ? ["SDK_FORMAT_INCOMPLETE"] : []),
+      ...contradictions.map(() => "DECLARED_OBSERVED_DIVERGENCE"),
     ],
   };
 }
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/cursor-qualify.ts b/projects/sfia-studio-next/web/src/domains/proofs/cursor-qualify.ts
index 0d425250..171b054b 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/cursor-qualify.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/cursor-qualify.ts
@@ -78,6 +78,8 @@ export type CursorQualificationInput = {
    * When false/undefined, gitFactsVerified null means N/A (not required).
    */
   gitRequired?: boolean;
+  /** Declared inventory and observed inventory diverge. Blocks a positive conformity verdict. */
+  sourceContradiction?: boolean;
 };
[blank-context]
 export type CursorQualificationResult = {
@@ -267,12 +269,16 @@ export function qualifyCursorRealization(
   const gitOkForConformity = gitRequired
     ? input.gitFactsVerified === true
     : input.gitFactsVerified !== false;
+  if (input.sourceContradiction) {
+    limits.push("DECLARED_OBSERVED_DIVERGENCE — conformité non conclue");
+  }
   const conformityProven =
     handoffOk &&
     hasReport &&
     testsPass &&
     allCriteriaSatisfied &&
     gitOkForConformity &&
+    !input.sourceContradiction &&
     !(manifest.gaps ?? []).length;
[blank-context]
   const rubrics: D8Rubric[] = [
@@ -362,6 +368,8 @@ export function qualifyCursorRealization(
     input.gitFactsVerified === false
   ) {
     verdict = "NON_CONFORMING";
+  } else if (input.sourceContradiction) {
+    verdict = "PARTIAL";
   } else if (conformityProven && noCriterionFailed) {
     verdict = "CONFORMING";
     limits.push("CONFORMITY_PROVEN — critères satisfaits avec preuves vérifiées");
@@ -413,12 +421,14 @@ export type NoraAnalysisKind =
   | "TECHNICAL_BRIEF"
   | "DETERMINISTIC_SYNTHESIS"
   | "NORA_COGNITIVE"
+  | "NORA_SUBSTITUTE"
   | "UNAVAILABLE";
[blank-context]
 export function classifyAttachedNoraPayload(markdown: string | null | undefined): NoraAnalysisKind {
   if (!markdown?.trim()) return "UNAVAILABLE";
   if (markdown.includes("BRIEF TECHNIQUE DÉTERMINISTE")) return "TECHNICAL_BRIEF";
   if (markdown.includes("SYNTHÈSE DÉTERMINISTE CONSULTATIVE")) return "DETERMINISTIC_SYNTHESIS";
+  if (markdown.includes("ANALYSE DE SUBSTITUTION")) return "NORA_SUBSTITUTE";
   if (markdown.includes("ANALYSE COGNITIVE NORA (D3)")) return "NORA_COGNITIVE";
   // Legacy mislabel from cycle 3 — treat as deterministic synthesis, not Nora cognitive.
   if (markdown.includes("ANALYSE COGNITIVE NORA — consultative")) {
@@ -500,6 +510,8 @@ export function buildNoraCognitiveAnalysisPrompt(input: {
   contractTitle?: string | null;
   attemptId: string;
   sourcesAccessible?: string[];
+  /** Facts owned by Studio. Nora must not regenerate them. */
+  studioFacts?: string[];
 }): string {
   const syn = buildDeterministicDossierSynthesis({
     ...input,
@@ -509,8 +521,11 @@ export function buildNoraCognitiveAnalysisPrompt(input: {
     "Analyse cognitive finale unique pour la tentative suivante.",
     "Lis le dossier D8 ci-dessous. Produis un avis sourcé, consultatif, sans HumanDecision.",
     "Si le dossier est incomplet, dis-le explicitement. Ne fabrique pas de conformité.",
+    "Ne réécris pas les SHA, compteurs et états fournis par Studio.",
+    "Une déclaration PASS n'est pas une preuve vérifiée.",
     "Préfixe ta réponse par: [ANALYSE COGNITIVE NORA (D3)]",
     "",
+    ...(input.studioFacts?.length ? ["Faits Studio:", ...input.studioFacts.map((fact) => `- ${fact}`), ""] : []),
     syn,
   ].join("\n");
 }
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-cursor-qualify.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-cursor-qualify.test.ts
index 01b79bbf..26bcbaa0 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-cursor-qualify.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-cursor-qualify.test.ts
@@ -95,4 +95,29 @@ describe("ML5 G — D8 cursor qualification", () => {
     expect(q.adopted).toBe(false);
     expect(q.morrisAcceptance).toBe(false);
   });
+
+  it("does not conclude conformity when declared and observed inventories diverge", () => {
+    const q = qualifyCursorRealization({
+      contractFingerprint: "fp-ok",
+      acceptanceCriteria: ["fonction add(a,b) retourne a+b"],
+      handoffStatus: "RECEIVED",
+      reportMarkdown: "# Rapport\nPASS",
+      manifest: {
+        filesCreated: ["src/add.ts"],
+        filesObserved: ["src/add.ts"],
+        testsDeclared: ["add.test.ts"],
+        testsExecuted: ["add.test.ts"],
+        testsCaptured: ["add.test.ts:stdout"],
+        gaps: [],
+      },
+      criterionEvidence: {
+        "fonction add(a,b) retourne a+b": { refs: ["src/add.ts"], verified: true },
+      },
+      gitFactsVerified: true,
+      sourceContradiction: true,
+      terminalStatus: "finished",
+    });
+    expect(q.conformityProven).toBe(false);
+    expect(q.verdict).not.toBe("CONFORMING");
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/realization-dossier.test.ts b/projects/sfia-studio-next/web/tests/unit/realization-dossier.test.ts
index cf68c558..7722e929 100644
--- a/projects/sfia-studio-next/web/tests/unit/realization-dossier.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/realization-dossier.test.ts
@@ -2,9 +2,9 @@ import { describe, expect, it } from "vitest";
 import { assessRealizationDossier, dossierIsListed } from "../../src/domains/execution/realization-dossier";
[blank-context]
 const held = {
-  sdk: { availability: "received" },
-  handoff: { availability: "accessible", commitSha: "abc" },
-  productions: { availability: "accessible", bounded: true },
+  sdk: { availability: "received", contentFingerprint: "sha", currentAccess: "authorized" as const },
+  handoff: { availability: "accessible", commitSha: "abc", currentAccess: "authorized" as const },
+  productions: { availability: "accessible", commitSha: "3580257288630c6a", bounded: true, currentAccess: "authorized" as const },
 };
[blank-context]
 describe("realization dossier", () => {
@@ -51,7 +51,12 @@ describe("realization dossier", () => {
       contractId: "tctr_b",
       contractVersion: 2,
       contractFingerprint: "fp",
-      live: { terminalStatus: "finished", tripleRestitution: held },
+      handoffIntegrityHash: "hash",
+      live: {
+        terminalStatus: "finished",
+        sdkOriginalReport: { contentFingerprint: "sha", originalText: "rapport" },
+        tripleRestitution: held,
+      },
       manifest: { filesCreated: ["a.ts"], filesModified: [], testsDeclared: ["vitest"], testsCaptured: [] },
     });
     expect(dossier.availability).toBe("available");
@@ -59,6 +64,39 @@ describe("realization dossier", () => {
     expect(dossier.filesModified.state).toBe("empty");
     expect(dossier.testsCaptured.state).toBe("empty");
     expect(dossier.qualification).toBe("pending");
+    expect(dossier.workSha).toBe("3580257288630c6a");
+  });
+
+  it("does not treat an incomplete report or a bare handoff id as a usable restitution", () => {
+    const dossier = assessRealizationDossier({
+      attemptId: "efx_incomplete",
+      status: "COMPLETED",
+      live: {
+        terminalStatus: "finished",
+        restitutionHandoffId: "rhf_only",
+        tripleRestitution: {
+          sdk: { availability: "format_incomplete" },
+          handoff: { availability: "not_received" },
+          productions: { availability: "received" },
+        },
+      },
+    });
+    expect(dossier.availability).toBe("partial");
+    expect(dossier.restitutions.sdk.usable).toBe(false);
+    expect(dossier.restitutions.handoff.usable).toBe(false);
+    expect(dossier.restitutions.productions.usable).toBe(false);
+  });
+
+  it("keeps a declared inventory distinct from a divergent observation", () => {
+    const dossier = assessRealizationDossier({
+      attemptId: "efx_conflict",
+      status: "COMPLETED",
+      live: { terminalStatus: "finished" },
+      manifest: { filesDeclared: ["a.ts", "b.ts"], filesObserved: ["a.ts", "c.ts"] },
+    });
+    expect(dossier.contradictions.length).toBe(1);
+    expect(dossier.filesDeclared.state).toBe("listed");
+    expect(dossier.filesObserved.items).toEqual(["a.ts", "c.ts"]);
   });
[blank-context]
   it("does not treat an ambiguous run as a finished or failed dossier", () => {
@@ -81,7 +119,7 @@ describe("realization dossier", () => {
   });
[blank-context]
   it("does not merge two attempts", () => {
-    const first = assessRealizationDossier({ attemptId: "efx_1", status: "COMPLETED", contractId: "tctr_1", contractVersion: 1, live: { terminalStatus: "finished", tripleRestitution: held } });
+    const first = assessRealizationDossier({ attemptId: "efx_1", status: "COMPLETED", contractId: "tctr_1", contractVersion: 1, handoffIntegrityHash: "hash", live: { terminalStatus: "finished", sdkOriginalReport: { contentFingerprint: "sha", originalText: "rapport" }, tripleRestitution: held } });
     const second = assessRealizationDossier({ attemptId: "efx_2", status: "COMPLETED", contractId: "tctr_1", contractVersion: 2, live: { terminalStatus: "finished" } });
     expect(first.attemptId).not.toBe(second.attemptId);
     expect(first.contractVersion).toBe(1);
```
