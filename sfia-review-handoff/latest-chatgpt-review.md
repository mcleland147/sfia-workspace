# Review Pack FULL — LOT 3 / C2A — finalisation ciblée

Date: 2026-12-01 16:57 Europe/Paris.
Cycle: 8 Delivery. Profil: Critical. Typologie: INC.
Delivery: DELIV-2026-12-01-ML5-L3-C2A-FINALIZATION.
Classe: NO RELEASE. Version 0.0.0-dev. Schéma 031. Aucune migration.
Pack précédent effacé au début du cycle. Mono-cycle.

## Git Truth

Dépôt mcleland147/sfia-workspace.
Worktree /Users/morris/Projects/sfia-wt-next-ml5-20261123.
Branche sfia/next-ml5-integrated-delivery-20261123.
HEAD initial 116c7d5a447c4459810899d75d6d182b1448f78a.
Parent d0ccb66e7ca782538b5bbba9e650bf71b9cd85f4.
HEAD final 49b5c2f552b77294d8d9fb9ae636eaf9dacccf1d.
Tree 3e344287dac000767a5ec88814273fc4bb876960.
Arbre web f5760077649cbc6d2937df48e836f3290edd4b86.
origin/main et merge-base 997897fd7cf914771e7d08e8030dc7123fab7d25. Ahead 212, behind 0.
Documentaire 5bedc99a1fbdc9ed4af04ce377686ad4dd12bf92, non mergée.
Handoff d'entrée 472e7061748b4c18b0e532a9fb40a670cdf92f15, blob 9d4e12c1ab4cf87914e6ff3a24d4cd1ed1b56500.

Commit https://github.com/mcleland147/sfia-workspace/commit/49b5c2f552b77294d8d9fb9ae636eaf9dacccf1d
Arbre https://github.com/mcleland147/sfia-workspace/tree/49b5c2f552b77294d8d9fb9ae636eaf9dacccf1d
Diff https://github.com/mcleland147/sfia-workspace/compare/116c7d5a447c4459810899d75d6d182b1448f78a...49b5c2f552b77294d8d9fb9ae636eaf9dacccf1d

## Sources lues

- Routing v1.4, blob 3315bbae, §4.3.0b et §4.4.1. Next avant le routage historique. Profil Critical pour l'intégrité des qualifications.
- Template v2.6, blob f4fdb488, §§9.1 à 9.3. Vingt champs et handoff required.
- Doctrine 33, §§1 à 3. Une contradiction se signale. Une déclaration n'est pas un fait vérifié. Provenance obligatoire.
- Conception fonctionnelle §10.2. Quatre niveaux: déclaré, observé, qualification, décision du Pilote.
- Conception v0.19, SHA 5bedc99a, §§6.2 à 6.5. Le rapport Cursor n'est pas une certification. La requalification conserve l'historique.
- Architecture §4.6. Le bilan reste consultable sans devenir une décision.
- ENV-01 et versioning déjà établis sur cette branche. Lane DEV. Classe NO RELEASE.
- Décisions des 7, 11 et 12 novembre: Nora qualifie, Studio persiste et contrôle. Aucune gouvernance normative modifiée.
- Handoff C2A 472e7061 lu comme état d'entrée, puis remplacé par ce pack.

## Runtime

URL http://127.0.0.1:3100
SHA 49b5c2f552b77294d8d9fb9ae636eaf9dacccf1d
Build OsQ1Dz1KfrUEm-ooBj8t6
PID 52618
Cursor LIVE, GitHub REAL, lane DEV, schéma 031.
Protections: SFIA_BOOT_DEFER_NORA=0, SFIA_AUTONOMOUS_NORA_AVIS=0, SFIA_D8_COGNITIVE_CRITERIA_LIVE=0, clé Nora non chargée.
RECETTE PID 68594 inchangée.
Rollback: /Users/morris/Projects/sfia-dev-runtime-rollback-Sgedq5e3FVRaC7NQsU-Qx
Chantiers360 GET: status MISSING, qualification null, availability available, workSha 3580257288630c6a29378753efd4d0f1dc1f8388, handoffSha 7b1f2281352bad34eb195054d9a6fd5c88e7d929. Aucune mutation.

## Corrections

| CR | Cause | Fonction | Entrée exercée | Test | Résultat | Limite |
|---|---|---|---|---|---|---|
| CR-C2A-01 | La route ne transmettait pas les preuves par critère ni les faits Git | studioFeedFromSources, observations retenues | dispatch puis POST HTTP | studio-qualification-finalization, deux tests | PASS. Verdict identique après suppression du fichier. Git requis: pas CONFORMING des deux côtés | Le POST rejoué est une requalification, pas une première création |
| CR-C2A-02 | L'avis restait sur la ligne courante et le snapshot archivé était le nouveau | commitStudioRequalification | service réel | studio-qualification-rights | PASS. Avis et snapshot v1 dans l'historique. Avis courant null | Pas deux transactions simultanées au premier writer |
| CR-C2A-03 | L'absence de rattachement relisait le rapport | localProvenanceEstablished, lecteurs D8, projection GET/POST | readRealizationHandoffReport, GET, POST | finalization accès + rights détaché | PASS. Origine indéterminée et dépôt détaché: contenu null. Preuve scriptée locale lisible | Révocation chez le fournisseur pendant un parcours réel |
| CR-C2A-04 | Le manifeste seul alimentait les inventaires et l'empreinte ignorait les preuves | assessRealizationDossier, observationFingerprint | dossier unitaire et commit réel | realization-dossier + rights | PASS. Fait Git held, test SDK déclaré, écriture obsolète refusée si les observations changent | Comparaison Git bornée, pas un inventaire exhaustif |

## Réconciliation AC

| AC | Statut après finalisation | Limite |
|---|---|---|
| AC-01 | BEHAVIOR PROVEN | Comparaison Git bornée |
| AC-02 | BEHAVIOR PROVEN | Révocation fournisseur en parcours réel |
| AC-03 | BEHAVIOR PROVEN | Les deux entrées sont exercées sur les observations retenues |
| AC-04 | BEHAVIOR PROVEN | Inchangé, non régressé |
| AC-05 | BEHAVIOR PROVEN | Deux premières écritures parallèles non ajoutées |
| AC-06 | BEHAVIOR PROVEN | L'analyse Nora reste C2B |

## Contrat C2B

Le dossier qualifié porte l'identité du contrat, de la tentative, des SHA, des faits sourcés et du snapshot. `contentAccess` indique si le contenu est lisible. Après requalification, l'avis précédent est dans l'historique et la qualification courante n'a pas d'avis tant qu'une analyse n'est pas rattachée à ce snapshot. Aucun avis Nora n'a été fabriqué.

## Preuves différées

| Scénario | Attendu | Motif | Cible |
|---|---|---|---|
| Révocation chez le fournisseur pendant un parcours | Lecture refusée | Le contrôle serveur est prouvé sur un lien détaché | NOT RUN — DEFERRED TO RECETTE |
| Inventaire Git exhaustif | Toutes les opérations distantes | La comparaison détenue est bornée | NOT RUN — DEFERRED TO RECETTE |
| Analyse Nora | Avis rattaché au snapshot V2 | Hors de cette finalisation | NOT RUN — DEFERRED TO C2B |

## Verdict

LOT 3 / C2A — READY WITH DOCUMENTED RESERVES

REVIEW PACK FULL. Synthesis only: non. Les quatre écarts sont corrigés.

## Diff 116c7d5a..49b5c2f5

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index c347cc90..0f10471b 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,15 @@
+## delivery_id: DELIV-2026-12-01-ML5-L3-C2A-FINALIZATION
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV only — finalisation ciblée C2A
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `116c7d5a447c4459810899d75d6d182b1448f78a`
+- **commit**: `fix(next): finalize qualification inputs and snapshot integrity`. Le SHA résultant est consigné dans le handoff.
+- **schema_revision**: inchangé, `031`. Aucune migration.
+- **scope**: entrées communes retenues, avis historique séparé de l'avis courant, refus des origines indéterminées, faits SDK/Git distincts du manifeste, empreinte des observations sous verrou.
+- **reserves**: révocation réelle chez le fournisseur, comparaison Git exhaustive, analyse Nora. CI non exécutée. NO RELEASE.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-01-ML5-L3-C2A-STUDIO-QUALIFICATION
[blank-context]
 - **date_local**: 2026-12-01 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 4c3e4f82..d857b3b0 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -1,7 +1,7 @@
[blank-context]
 ## Qualification Studio — C2A, 1er décembre 2026
[blank-context]
-Morris a scindé le cycle 2 : C2A consolide et qualifie côté Studio, C2B portera l'analyse Nora. Le parcours qui suit une collecte terminale et la qualification explicite appellent le même calcul. Un dépôt déjà rattaché puis détaché ou révoqué ne laisse plus lire le rapport, ni par la route, ni par l'outil de preuve. Un nom de dépôt jamais rattaché ne bloque pas une preuve locale. Une requalification vérifie l'empreinte de la pièce sous verrou et conserve l'avis précédent dans l'historique. Le verdict Studio ne dépend pas d'un appel Nora.
+Morris a scindé le cycle 2 : C2A consolide et qualifie côté Studio, C2B portera l'analyse Nora. Le parcours qui suit une collecte terminale et la qualification explicite utilisent les observations retenues au moment de la collecte, y compris les preuves par critère et les faits Git. Un dépôt détaché, révoqué ou déclaré sans rattachement ne laisse plus lire son contenu. Une preuve locale reste lisible lorsque le mandat scripté et le dépôt déclaré coïncident. Une requalification archive l'avis et le snapshot précédents, retire l'avis de la qualification courante, et refuse une écriture si les observations ont changé. Le verdict Studio ne dépend pas d'un appel Nora.
[blank-context]
 ## Qualification et analyse — 1er décembre 2026
[blank-context]
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
index df61d65f..375105d6 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
@@ -22,9 +22,11 @@ import { listEvidenceCapturesForAttempt } from "@/domains/proofs/evidence-captur
 import { assessRealizationDossier } from "@/domains/execution/realization-dossier";
 import {
   commitStudioRequalification,
+  observationFingerprint,
   presentStoredQualification,
   qualifyFromStudioFeed,
   resolveStudioRestitutionAccess,
+  studioFeedFromSources,
 } from "@/domains/proofs/studio-qualification";
 import { requireStudioSession } from "@/domains/identity/session";
 import { newId } from "@/lib/ids";
@@ -39,6 +41,7 @@ function assessDossierForRow(input: {
   qualificationPresent: boolean;
   noraAnalysisPresent: boolean;
   handoffIntegrityHash?: string | null;
+  contentAuthorized?: boolean;
   manifest: HandoffManifest | null;
   live: Parameters<typeof assessRealizationDossier>[0]["live"];
 }) {
@@ -101,6 +104,7 @@ function consultationDossier(input: {
     testsDeclaredState: input.assessed.testsDeclared.state,
     testsCapturedState: input.assessed.testsCaptured.state,
     limits: input.assessed.limits,
+    facts: input.assessed.facts,
   };
 }
[blank-context]
@@ -158,6 +162,7 @@ export async function GET(
       qualificationPresent: Boolean(row),
       noraAnalysisPresent: Boolean(row?.noraAnalysisMarkdown),
       handoffIntegrityHash: access.handoff?.integrityHash ?? null,
+      contentAuthorized: contentAllowed,
       manifest,
       live: attempt.live,
     });
@@ -195,7 +200,7 @@ export async function GET(
         noraAnalysisKind: classifyAttachedNoraPayload(
           contentAllowed ? row.noraAnalysisMarkdown : null,
         ),
-        noraAnalysisAt: row.noraAnalysisAt?.toISOString() ?? null,
+        noraAnalysisAt: contentAllowed ? row.noraAnalysisAt?.toISOString() ?? null : null,
         limits: presented.limits,
         history: presented.history,
         contentAccess: presented.contentAccess,
@@ -315,20 +320,26 @@ export async function POST(
[blank-context]
     /** CP-03 — build qualification from currently observed dossier (handoff + captures). */
     function evaluateQualificationOnly() {
-      return qualifyFromStudioFeed({
-        contractFingerprint: attempt.fingerprint,
-        acceptanceCriteria,
-        expectedProofs,
-        handoffStatus: handoff?.status ?? null,
-        reportMarkdown: handoff?.reportMarkdown ?? null,
-        manifest,
-        terminalStatus: attempt.live.terminalStatus ?? null,
-        sourceContradiction: assessed.contradictions.length > 0,
-        dossierVersion: assessed.dossierVersion,
-        workSha: assessed.workSha,
-        handoffSha: assessed.handoffSha,
-        contentAuthorized: access.contentAuthorized,
-      }).qualification;
+      const observations = attempt.live.studioQualificationObservations ?? null;
+      return qualifyFromStudioFeed(
+        studioFeedFromSources({
+          contractFingerprint: attempt.fingerprint,
+          acceptanceCriteria,
+          expectedProofs,
+          handoffStatus: handoff?.status ?? null,
+          reportMarkdown: handoff?.reportMarkdown ?? null,
+          handoffManifest: manifest,
+          observations,
+          planGitRequired: Boolean(attempt.plan.gitScope?.required),
+          terminalStatus: attempt.live.terminalStatus ?? null,
+          dossierContradiction: assessed.contradictions.length > 0,
+          dossierVersion: assessed.dossierVersion,
+          workSha: assessed.workSha,
+          handoffSha: assessed.handoffSha,
+          handoffIntegrityHash: handoff?.integrityHash ?? null,
+          contentAuthorized: access.contentAuthorized,
+        }),
+      );
     }
[blank-context]
     /**
@@ -482,12 +493,6 @@ export async function POST(
       return { finalMarkdown: null, noraKind: "UNAVAILABLE", limits };
     }
[blank-context]
-    async function evaluateFromObserved() {
-      const q = evaluateQualificationOnly();
-      const attached = await attachNoraAnalysisMarkdown(q);
-      return { q, ...attached };
-    }
-
     if (existing && requalify) {
       const reason = (body.reason ?? "").trim().slice(0, 500);
       const newProofRef = (body.newProofRef ?? "").trim().slice(0, 200);
@@ -522,11 +527,17 @@ export async function POST(
           { exposeMessage: true },
         );
       }
-      const q = evaluateQualificationOnly();
-      const snapshotRef = q.limits.find((item) => item.startsWith("STUDIO_SNAPSHOT:"))?.slice(16) ?? "";
+      const evaluated = evaluateQualificationOnly();
+      const q = evaluated.qualification;
+      const snapshotRef = evaluated.snapshotRef;
       const txResult = await commitStudioRequalification({
         qualificationId: existing.id,
+        observedUpdatedAt: existing.updatedAt.toISOString(),
         expectedUpdatedAt: body.expectedUpdatedAt,
+        inputFingerprint: observationFingerprint({
+          handoffIntegrityHash: handoff?.integrityHash ?? null,
+          observations: attempt.live.studioQualificationObservations ?? null,
+        }),
         reason,
         proofKind: proofCheck.candidate.kind,
         proofRef: proofCheck.candidate.ref,
@@ -566,16 +577,24 @@ export async function POST(
           attached.limits.push("STALE_ANALYSIS_NOT_ATTACHED");
         }
       }
+      const presented = presentStoredQualification({
+        rubricsJson: JSON.stringify(q.rubrics),
+        noraAnalysisMarkdown: attachedMarkdown,
+        historyJson: JSON.stringify(txResult.history),
+        limitsJson: JSON.stringify(attached.limits),
+        contentAuthorized: access.contentAuthorized,
+      });
       return NextResponse.json({
         qualificationId: txResult.qualificationId,
         requalified: true,
         previousVerdict: txResult.previousVerdict,
         verdict: q.verdict,
-        rubrics: q.rubrics,
-        limits: attached.limits,
-        history: txResult.history,
-        noraAnalysisMarkdown: attachedMarkdown,
-        noraAnalysisKind: attachedMarkdown ? attached.noraKind : "UNAVAILABLE",
+        rubrics: presented.rubrics,
+        limits: presented.limits,
+        history: presented.history,
+        noraAnalysisMarkdown: presented.noraAnalysisMarkdown,
+        noraAnalysisKind: presented.noraAnalysisMarkdown ? attached.noraKind : "UNAVAILABLE",
+        contentAccess: presented.contentAccess,
         testsPass: q.testsPass,
         conformityProven: q.conformityProven,
         morrisAcceptance: q.morrisAcceptance,
@@ -585,7 +604,12 @@ export async function POST(
       });
     }
[blank-context]
-    const { q, finalMarkdown, noraKind, limits } = await evaluateFromObserved();
+    const evaluated = evaluateQualificationOnly();
+    const attached = await attachNoraAnalysisMarkdown(evaluated.qualification);
+    const q = evaluated.qualification;
+    const finalMarkdown = attached.finalMarkdown;
+    const noraKind = attached.noraKind;
+    const limits = attached.limits;
[blank-context]
     const id = newId("rqual");
     await db.insert(realizationQualifications).values({
@@ -604,14 +628,23 @@ export async function POST(
       createdAt: now,
       updatedAt: now,
     });
+    const presented = presentStoredQualification({
+      rubricsJson: JSON.stringify(q.rubrics),
+      noraAnalysisMarkdown: finalMarkdown,
+      historyJson: "[]",
+      limitsJson: JSON.stringify(limits),
+      contentAuthorized: access.contentAuthorized,
+    });
     return NextResponse.json({
       qualificationId: id,
       requalified: false,
       verdict: q.verdict,
-      rubrics: q.rubrics,
-      limits,
-      noraAnalysisMarkdown: finalMarkdown,
-      noraAnalysisKind: noraKind,
+      rubrics: presented.rubrics,
+      limits: presented.limits,
+      history: presented.history,
+      noraAnalysisMarkdown: presented.noraAnalysisMarkdown,
+      noraAnalysisKind: presented.noraAnalysisMarkdown ? noraKind : "UNAVAILABLE",
+      contentAccess: presented.contentAccess,
       testsPass: q.testsPass,
       conformityProven: q.conformityProven,
       morrisAcceptance: q.morrisAcceptance,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
index 602c09d2..fccf671b 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
@@ -27,7 +27,12 @@ import {
   classifyAttachedNoraPayload,
   type CriterionEvaluation,
 } from "@/domains/proofs/cursor-qualify";
-import { qualifyFromStudioFeed, resolveStudioRestitutionAccess } from "@/domains/proofs/studio-qualification";
+import {
+  qualifyFromStudioFeed,
+  resolveStudioRestitutionAccess,
+  studioFeedFromSources,
+  type StudioRetainedObservations,
+} from "@/domains/proofs/studio-qualification";
 import { assessRealizationDossier } from "./realization-dossier";
 import { mergeAttemptProjection } from "./attempt-observation";
 import { readConfinedWorkspaceFile } from "@/domains/proofs/d8-path-confine";
@@ -1005,13 +1010,23 @@ export async function runAutonomousRestitutionAfterTerminal(input: {
     }
   }
[blank-context]
-  const evidence = await buildVerifiedEvidenceFromWorkspace({
-    workspaceCwd: plan.workspaceCwd,
-    reportMarkdown: reportMarkdown || "",
-    acceptanceCriteria,
-    attemptId: row.id,
-    contractFingerprint: plan.contractFingerprint,
-  });
+  const retainedBefore =
+    live.studioQualificationObservations?.retained === true
+      ? live.studioQualificationObservations
+      : null;
+  const evidence = retainedBefore
+    ? {
+        manifest: retainedBefore.manifest ?? {},
+        criterionEvidence: retainedBefore.criterionEvidence ?? {},
+        limits: ["OBSERVATIONS_REUSED"],
+      }
+    : await buildVerifiedEvidenceFromWorkspace({
+        workspaceCwd: plan.workspaceCwd,
+        reportMarkdown: reportMarkdown || "",
+        acceptanceCriteria,
+        attemptId: row.id,
+        contractFingerprint: plan.contractFingerprint,
+      });
   limits.push(...evidence.limits);
[blank-context]
   // C24 reprise — LIVE Nora cognitive criterion assessment is nominal;
@@ -1021,6 +1036,7 @@ export async function runAutonomousRestitutionAfterTerminal(input: {
     criterionEvidence: evidence.criterionEvidence,
   });
   const wantCriteriaLive =
+    !retainedBefore &&
     input.attachNoraCognitive !== false &&
     (process.env.SFIA_D8_COGNITIVE_CRITERIA_LIVE || "1").trim() !== "0" &&
     (process.env.SFIA_AUTONOMOUS_NORA_AVIS || "1").trim() !== "0";
@@ -1198,9 +1214,9 @@ export async function runAutonomousRestitutionAfterTerminal(input: {
[blank-context]
   // C23 D9 — when Git is required by the contract, observe independently or refuse
   // conformity. Missions without gitScope stay N/A (gitFactsVerified=null).
-  let gitFactsVerified: boolean | null = null;
-  let gitFacts: Array<{ path: string; sha?: string | null }> | undefined;
-  if (plan.gitScope?.required) {
+  let gitFactsVerified: boolean | null = retainedBefore?.gitFactsVerified ?? null;
+  let gitFacts: Array<{ path: string; sha?: string | null }> | undefined = retainedBefore?.gitFacts;
+  if (!retainedBefore && plan.gitScope?.required) {
     const observed = await observeLocalGitFactsForAttempt(plan.workspaceCwd);
     gitFacts = observed.facts;
     gitFactsVerified = observed.verified;
@@ -1237,28 +1253,39 @@ export async function runAutonomousRestitutionAfterTerminal(input: {
     manifest: access.contentAuthorized ? manifest : null,
     live,
   });
-  const q = qualifyFromStudioFeed({
-    contractFingerprint: plan.contractFingerprint,
-    acceptanceCriteria,
-    expectedProofs,
-    handoffStatus: handoff?.status ?? null,
-    reportMarkdown: access.contentAuthorized
-      ? (handoff?.reportMarkdown ?? reportMarkdown) || null
-      : null,
-    manifest: access.contentAuthorized ? manifest : null,
-    terminalStatus: live.terminalStatus ?? null,
-    criterionEvidence: access.contentAuthorized ? evidence.criterionEvidence : undefined,
-    gitFacts,
-    gitFactsVerified,
-    gitRequired,
-    sourceContradiction:
-      assessed.contradictions.length > 0 ||
-      limits.includes("COGNITIVE_CONTRADICTION_RECORDED_NON_CERTIFYING"),
-    dossierVersion,
-    workSha: assessed.workSha,
-    handoffSha: assessed.handoffSha,
-    contentAuthorized: access.contentAuthorized,
-  }).qualification;
+  if (!retainedBefore) {
+    const observations: StudioRetainedObservations = {
+      retained: true,
+      criterionEvidence: evidence.criterionEvidence,
+      gitFacts,
+      gitFactsVerified,
+      gitRequired,
+      sourceContradiction:
+        assessed.contradictions.length > 0 ||
+        limits.includes("COGNITIVE_CONTRADICTION_RECORDED_NON_CERTIFYING"),
+      manifest,
+    };
+    live = { ...live, studioQualificationObservations: observations };
+  }
+  const q = qualifyFromStudioFeed(
+    studioFeedFromSources({
+      contractFingerprint: plan.contractFingerprint,
+      acceptanceCriteria,
+      expectedProofs,
+      handoffStatus: handoff?.status ?? null,
+      reportMarkdown: (handoff?.reportMarkdown ?? reportMarkdown) || null,
+      handoffManifest: manifest,
+      observations: live.studioQualificationObservations ?? null,
+      planGitRequired: gitRequired,
+      terminalStatus: live.terminalStatus ?? null,
+      dossierContradiction: assessed.contradictions.length > 0,
+      dossierVersion,
+      workSha: assessed.workSha,
+      handoffSha: assessed.handoffSha,
+      handoffIntegrityHash: access.handoff?.integrityHash ?? null,
+      contentAuthorized: access.contentAuthorized,
+    }),
+  ).qualification;
[blank-context]
   let qualificationId = existingQual?.id ?? null;
   if (!existingQual) {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/realization-dossier.ts b/projects/sfia-studio-next/web/src/domains/execution/realization-dossier.ts
index a3205ff2..10610f76 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/realization-dossier.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/realization-dossier.ts
@@ -1,3 +1,5 @@
+import { validateSdkReportText } from "./restitution-format";
+
 type Access = string | null;
[blank-context]
 type DossierLive = {
@@ -15,7 +17,11 @@ type DossierLive = {
       bounded?: boolean | null;
       currentAccess?: Access;
     } | null;
-    productionRefs?: Array<{ availability?: string | null; commitSha?: string | null }> | null;
+    productionRefs?: Array<{
+      availability?: string | null;
+      commitSha?: string | null;
+      path?: string | null;
+    }> | null;
   } | null;
 };
[blank-context]
@@ -29,6 +35,15 @@ export type FactList<T> = {
   items: T[];
 };
[blank-context]
+export type DossierFact = {
+  reference: string;
+  operation: "created" | "modified" | "deleted" | "moved" | "referenced";
+  source: "manifest" | "sdk" | "git";
+  observation: "declared" | "observed" | "unknown";
+  proofLevel: "declared" | "held" | "verified";
+  limit: string | null;
+};
+
 export type RestitutionReading = {
   availability: string;
   detained: boolean;
@@ -67,6 +82,7 @@ export type RealizationDossier = {
   gaps: FactList<string>;
   contradictions: string[];
   limits: string[];
+  facts: DossierFact[];
 };
[blank-context]
 const DETAINED = new Set(["received", "accessible", "publication_observed", "publication_declared", "format_incomplete"]);
@@ -93,6 +109,7 @@ export function assessRealizationDossier(input: {
   qualificationPresent?: boolean;
   noraAnalysisPresent?: boolean;
   handoffIntegrityHash?: string | null;
+  contentAuthorized?: boolean;
   manifest?: {
     filesCreated?: string[];
     filesModified?: string[];
@@ -153,7 +170,81 @@ export function assessRealizationDossier(input: {
   const knownManifest = input.manifest != null;
   const declared = factList(input.manifest?.filesDeclared, knownManifest);
   const observed = factList(input.manifest?.filesObserved, knownManifest);
+  const contentAuthorized = input.contentAuthorized !== false;
   const contradictions: string[] = [];
+  const extraLimits: string[] = [];
+  const facts: DossierFact[] = [];
+  const observedPaths = new Set(observed.state === "listed" ? observed.items : []);
+  const addManifest = (
+    paths: string[] | undefined,
+    operation: DossierFact["operation"],
+  ) => {
+    for (const reference of paths ?? []) {
+      const seen = observedPaths.has(reference);
+      facts.push({
+        reference,
+        operation,
+        source: "manifest",
+        observation: seen ? "observed" : "declared",
+        proofLevel: seen ? "held" : "declared",
+        limit: seen ? null : "DECLARED_NOT_OBSERVED",
+      });
+    }
+  };
+  if (knownManifest) {
+    addManifest(input.manifest?.filesCreated, "created");
+    addManifest(input.manifest?.filesModified, "modified");
+    addManifest(input.manifest?.filesDeleted, "deleted");
+    for (const item of input.manifest?.filesMoved ?? []) {
+      const reference = typeof item === "string" ? item : `${item.from} → ${item.to}`;
+      facts.push({
+        reference,
+        operation: "moved",
+        source: "manifest",
+        observation: "declared",
+        proofLevel: "declared",
+        limit: "DECLARED_NOT_OBSERVED",
+      });
+    }
+  }
+  if (contentAuthorized && input.live.sdkOriginalReport?.originalText) {
+    const parsed = validateSdkReportText(input.live.sdkOriginalReport.originalText);
+    const value = parsed.ok ? parsed.value : "partial" in parsed ? parsed.partial : null;
+    if (!value) extraLimits.push("SDK_STRUCTURE_NOT_ESTABLISHED");
+    else {
+      if (!parsed.ok) extraLimits.push("SDK_STRUCTURE_INCOMPLETE");
+      for (const reference of value.testsRun) {
+        facts.push({
+          reference,
+          operation: "referenced",
+          source: "sdk",
+          observation: "declared",
+          proofLevel: "declared",
+          limit: "DECLARED_NOT_VERIFIED",
+        });
+      }
+      if (value.workSha && workSha && value.workSha !== workSha) {
+        contradictions.push("Le SHA annoncé par le rapport SDK diffère de la production Git détenue.");
+      }
+    }
+  }
+  const productionRefs = contentAuthorized ? input.live.tripleRestitution?.productionRefs ?? null : null;
+  if (productionRefs && productionRefs.length > 0) {
+    for (const ref of productionRefs) {
+      if (!ref.path) continue;
+      const seen = ref.availability === "publication_observed" || ref.availability === "accessible";
+      facts.push({
+        reference: ref.path,
+        operation: "referenced",
+        source: "git",
+        observation: seen ? "observed" : "unknown",
+        proofLevel: "held",
+        limit: triple?.productions?.bounded ? "GIT_COMPARISON_BOUNDED" : null,
+      });
+    }
+  } else if (contentAuthorized && productionDetained) {
+    extraLimits.push("GIT_FILE_INVENTORY_NOT_HELD");
+  }
   if (declared.state === "listed" && observed.state === "listed") {
     const declaredSet = new Set(declared.items);
     const observedSet = new Set(observed.items);
@@ -244,7 +335,9 @@ export function assessRealizationDossier(input: {
       ...(triple?.productions?.bounded ? ["GIT_COMPARISON_BOUNDED"] : []),
       ...(triple?.sdk?.availability === "format_incomplete" ? ["SDK_FORMAT_INCOMPLETE"] : []),
       ...contradictions.map(() => "DECLARED_OBSERVED_DIVERGENCE"),
+      ...extraLimits,
     ],
+    facts,
   };
 }
[blank-context]
diff --git a/projects/sfia-studio-next/web/src/domains/execution/types.ts b/projects/sfia-studio-next/web/src/domains/execution/types.ts
index 867cc512..2249af7e 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/types.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/types.ts
@@ -195,6 +195,32 @@ export type CursorLiveProjection = {
   /** C4 collection. Distinct from D8 qualification and from Nora's avis. */
   restitutionCollectionMode?: "C4" | "C5" | "C5_SUBSTITUTE" | null;
   tripleRestitution?: TripleRestitution | null;
+  /**
+   * Observations used by Studio qualification. A later requalification reads this
+   * snapshot instead of scanning a workspace that may have changed.
+   */
+  studioQualificationObservations?: {
+    retained: boolean;
+    criterionEvidence?: Record<string, { refs: string[]; verified: boolean; contradicted?: boolean }>;
+    gitFacts?: Array<{ path: string; sha?: string | null }>;
+    gitFactsVerified?: boolean | null;
+    gitRequired?: boolean;
+    sourceContradiction?: boolean;
+    manifest?: {
+      filesCreated?: string[];
+      filesModified?: string[];
+      filesDeleted?: string[];
+      filesMoved?: Array<{ from: string; to: string }>;
+      filesObserved?: string[];
+      filesConsulted?: Array<{ path: string; sha256?: string }>;
+      testsDeclared?: string[];
+      testsExecuted?: string[];
+      testsCaptured?: string[];
+      sourcesConsulted?: string[];
+      gaps?: string[];
+      git?: { branch?: string | null; baseSha?: string | null; tipSha?: string | null };
+    } | null;
+  } | null;
 };
[blank-context]
 /** One availability vocabulary for the three restitution objects. */
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
index 39278cc9..88667969 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
@@ -20,7 +20,7 @@ import {
   readConfinedWorkspaceFile,
   type ConfineDenyReason,
 } from "./d8-path-confine";
-import { resolveStudioRestitutionAccess, studioRepositoryGate } from "./studio-qualification";
+import { resolveStudioRestitutionAccess } from "./studio-qualification";
[blank-context]
 const MAX_TEXT_CHARS = 24_000;
[blank-context]
@@ -156,11 +156,14 @@ export async function listRealizationEvidence(scope: D8EvidenceScope) {
     {
       kind: "HANDOFF_REPORT",
       id: access.handoff?.id ?? null,
-      status: access.reason === "ACCESS_NOT_CURRENT" ? "RESTRICTED" : access.handoff?.status ?? "MISSING",
+      status:
+        access.reason === "ACCESS_NOT_CURRENT" || access.reason === "ORIGIN_UNDETERMINED"
+          ? "RESTRICTED"
+          : access.handoff?.status ?? "MISSING",
       integrityHash: access.contentAuthorized ? access.handoff?.integrityHash ?? null : null,
       reportChars: access.contentAuthorized ? access.handoff?.reportMarkdown?.length ?? 0 : null,
       coverage:
-        access.reason === "ACCESS_NOT_CURRENT"
+        access.reason === "ACCESS_NOT_CURRENT" || access.reason === "ORIGIN_UNDETERMINED"
           ? ("DENIED" as const)
           : access.handoff
             ? ("FOUND" as const)
@@ -232,10 +235,10 @@ export async function readRealizationHandoffReport(scope: D8EvidenceScope) {
     return out;
   }
   const access = await resolveStudioRestitutionAccess(scope);
-  if (access.reason === "ACCESS_NOT_CURRENT") {
+  if (access.reason === "ACCESS_NOT_CURRENT" || access.reason === "ORIGIN_UNDETERMINED") {
     const out = {
       coverage: "DENIED" as const,
-      reason: "ACCESS_NOT_CURRENT",
+      reason: access.reason,
       handoffId: access.handoff?.id ?? null,
       content: null,
     };
@@ -351,28 +354,21 @@ export async function readAttemptWorkspaceFile(
     charge(scope, out);
     return out;
   }
-  const repository = plan.gitScope?.repositoryFullName ?? null;
-  if (repository) {
-    const gate = await studioRepositoryGate({
-      pilotId: scope.pilotId,
-      projectId: scope.projectId,
-      repositoryFullName: repository,
+  const access = await resolveStudioRestitutionAccess(scope);
+  if (access.reason === "ACCESS_NOT_CURRENT" || access.reason === "ORIGIN_UNDETERMINED") {
+    const out = {
+      coverage: "DENIED" as const,
+      reason: access.reason,
+      content: null,
+    };
+    journalD8(scope, {
+      tool: "read_attempt_workspace_file",
+      ref: relativePath || "(empty)",
+      coverage: "DENIED",
+      notes: "current repository access refused",
     });
-    if (gate === "not_current") {
-      const out = {
-        coverage: "DENIED" as const,
-        reason: "ACCESS_NOT_CURRENT",
-        content: null,
-      };
-      journalD8(scope, {
-        tool: "read_attempt_workspace_file",
-        ref: relativePath || "(empty)",
-        coverage: "DENIED",
-        notes: "current repository access refused",
-      });
-      charge(scope, out);
-      return out;
-    }
+    charge(scope, out);
+    return out;
   }
   if (!plan.workspaceCwd?.trim()) {
     const out = {
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts b/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
index 1a90a0af..cb783dd5 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
@@ -31,7 +31,7 @@ import {
[blank-context]
 export type StudioRestitutionAccess = {
   contentAuthorized: boolean;
-  reason: "MISSING" | "AUTHORIZED" | "LOCAL_NO_REMOTE" | "ACCESS_NOT_CURRENT";
+  reason: "MISSING" | "AUTHORIZED" | "LOCAL_PROVENANCE" | "ORIGIN_UNDETERMINED" | "ACCESS_NOT_CURRENT";
   repositoryDeclared: boolean;
   handoff: {
     id: string;
@@ -86,6 +86,16 @@ export async function studioRepositoryGate(input: {
   return current ? "authorized" : "not_current";
 }
[blank-context]
+/** A local restitution is allowed only when the mandate and the stored source agree. */
+export function localProvenanceEstablished(input: {
+  effectProviderMode: string | null;
+  repository: string | null;
+  mandatedRepository: string | null;
+}): boolean {
+  if (input.effectProviderMode !== "SCRIPTED") return false;
+  return (input.repository ?? null) === (input.mandatedRepository ?? null);
+}
+
 export async function resolveStudioRestitutionAccess(input: {
   pilotId: string;
   projectId: string;
@@ -143,6 +153,25 @@ export async function resolveStudioRestitutionAccess(input: {
       },
     };
   }
+  const local = localProvenanceEstablished({
+    effectProviderMode: plan?.effectProviderMode ?? null,
+    repository,
+    mandatedRepository: plan?.gitScope?.repositoryFullName ?? null,
+  });
+  if (!local) {
+    return {
+      contentAuthorized: false,
+      reason: "ORIGIN_UNDETERMINED",
+      repositoryDeclared: Boolean(repository),
+      handoff: {
+        id: view.handoff.id,
+        status: view.handoff.status,
+        integrityHash: null,
+        reportMarkdown: null,
+        manifest: null,
+      },
+    };
+  }
   const row = (
     await db
       .select()
@@ -172,8 +201,8 @@ export async function resolveStudioRestitutionAccess(input: {
   }
   return {
     contentAuthorized: true,
-    reason: "LOCAL_NO_REMOTE",
-    repositoryDeclared: false,
+    reason: "LOCAL_PROVENANCE",
+    repositoryDeclared: Boolean(repository),
     handoff: {
       id: view.handoff.id,
       status: view.handoff.status,
@@ -200,9 +229,91 @@ export type StudioQualificationFeed = {
   dossierVersion?: number | null;
   workSha?: string | null;
   handoffSha?: string | null;
+  handoffIntegrityHash?: string | null;
+  observationsRetained?: boolean;
   contentAuthorized: boolean;
 };
[blank-context]
+export type StudioRetainedObservations = {
+  retained: boolean;
+  criterionEvidence?: CursorQualificationInput["criterionEvidence"];
+  gitFacts?: CursorQualificationInput["gitFacts"];
+  gitFactsVerified?: boolean | null;
+  gitRequired?: boolean;
+  sourceContradiction?: boolean;
+  manifest?: CursorQualificationInput["manifest"] | null;
+};
+
+export function observationFingerprint(input: {
+  handoffIntegrityHash: string | null;
+  observations: StudioRetainedObservations | null;
+}): string {
+  return createHash("sha256")
+    .update(
+      JSON.stringify({
+        handoffIntegrityHash: input.handoffIntegrityHash,
+        retained: Boolean(input.observations?.retained),
+        criterionEvidence: input.observations?.criterionEvidence ?? null,
+        gitFacts: input.observations?.gitFacts ?? null,
+        gitFactsVerified: input.observations?.gitFactsVerified ?? null,
+        gitRequired: Boolean(input.observations?.gitRequired),
+        sourceContradiction: Boolean(input.observations?.sourceContradiction),
+        manifest: input.observations?.manifest ?? null,
+      }),
+    )
+    .digest("hex");
+}
+
+/** One input assembly for the automatic path and the explicit path. */
+export function studioFeedFromSources(input: {
+  contractFingerprint: string;
+  acceptanceCriteria?: string[];
+  expectedProofs?: string[];
+  handoffStatus: string | null;
+  reportMarkdown: string | null;
+  handoffManifest: CursorQualificationInput["manifest"] | null;
+  observations: StudioRetainedObservations | null;
+  planGitRequired: boolean;
+  terminalStatus?: string | null;
+  dossierContradiction?: boolean;
+  dossierVersion?: number | null;
+  workSha?: string | null;
+  handoffSha?: string | null;
+  handoffIntegrityHash?: string | null;
+  contentAuthorized: boolean;
+}): StudioQualificationFeed {
+  const retained = input.observations?.retained === true;
+  const gitRequired = retained ? Boolean(input.observations?.gitRequired) : input.planGitRequired;
+  return {
+    contractFingerprint: input.contractFingerprint,
+    acceptanceCriteria: input.acceptanceCriteria,
+    expectedProofs: input.expectedProofs,
+    handoffStatus: input.handoffStatus,
+    reportMarkdown: input.contentAuthorized ? input.reportMarkdown : null,
+    manifest: input.contentAuthorized
+      ? retained
+        ? input.observations?.manifest ?? null
+        : input.handoffManifest
+      : null,
+    terminalStatus: input.terminalStatus,
+    criterionEvidence:
+      input.contentAuthorized && retained ? input.observations?.criterionEvidence : undefined,
+    gitFacts: input.contentAuthorized && retained ? input.observations?.gitFacts : undefined,
+    gitFactsVerified:
+      input.contentAuthorized && retained ? input.observations?.gitFactsVerified ?? null : null,
+    gitRequired,
+    sourceContradiction: retained
+      ? Boolean(input.observations?.sourceContradiction) || Boolean(input.dossierContradiction)
+      : Boolean(input.dossierContradiction),
+    dossierVersion: input.dossierVersion,
+    workSha: input.workSha,
+    handoffSha: input.handoffSha,
+    handoffIntegrityHash: input.handoffIntegrityHash,
+    observationsRetained: retained,
+    contentAuthorized: input.contentAuthorized,
+  };
+}
+
 export function qualifyFromStudioFeed(feed: StudioQualificationFeed): {
   qualification: CursorQualificationResult;
   snapshotRef: string;
@@ -217,9 +328,30 @@ export function qualifyFromStudioFeed(feed: StudioQualificationFeed): {
         workSha: feed.workSha ?? null,
         handoffSha: feed.handoffSha ?? null,
         handoffStatus: feed.handoffStatus,
+        handoffIntegrityHash: feed.handoffIntegrityHash ?? null,
+        reportSha256: report ? createHash("sha256").update(report).digest("hex") : null,
         contentAuthorized: feed.contentAuthorized,
+        observationsRetained: Boolean(feed.observationsRetained),
         sourceContradiction: Boolean(feed.sourceContradiction),
         criteria: feed.acceptanceCriteria ?? [],
+        expectedProofs: feed.expectedProofs ?? [],
+        criterionEvidence: feed.contentAuthorized ? feed.criterionEvidence ?? null : null,
+        gitFacts: feed.contentAuthorized ? feed.gitFacts ?? null : null,
+        gitFactsVerified: feed.gitFactsVerified ?? null,
+        gitRequired: Boolean(feed.gitRequired),
+        manifest: manifest
+          ? {
+              filesCreated: manifest.filesCreated ?? [],
+              filesModified: manifest.filesModified ?? [],
+              filesDeleted: manifest.filesDeleted ?? [],
+              filesMoved: manifest.filesMoved ?? [],
+              filesObserved: manifest.filesObserved ?? [],
+              testsDeclared: manifest.testsDeclared ?? [],
+              testsCaptured: manifest.testsCaptured ?? [],
+              gaps: manifest.gaps ?? [],
+              git: manifest.git ?? null,
+            }
+          : null,
       }),
     )
     .digest("hex");
@@ -241,6 +373,7 @@ export function qualifyFromStudioFeed(feed: StudioQualificationFeed): {
     `STUDIO_SNAPSHOT:${snapshotRef}`,
     `DOSSIER_VERSION:${feed.dossierVersion ?? "none"}`,
     `CONTRACT_FINGERPRINT:${feed.contractFingerprint}`,
+    feed.observationsRetained ? "OBSERVATIONS_RETAINED" : "OBSERVATIONS_NOT_RETAINED",
     feed.contentAuthorized ? "CONTENT_AUTHORIZED" : "CONTENT_RESTRICTED_CURRENT_ACCESS",
   );
   return { qualification, snapshotRef };
@@ -325,9 +458,24 @@ export function presentStoredQualification(input: {
   };
 }
[blank-context]
+function snapshotRecordedOn(limitsJson: string): string | null {
+  try {
+    const limits = JSON.parse(limitsJson || "[]") as unknown;
+    if (!Array.isArray(limits)) return null;
+    const found = limits.find(
+      (item) => typeof item === "string" && item.startsWith("STUDIO_SNAPSHOT:"),
+    );
+    return typeof found === "string" ? found.slice("STUDIO_SNAPSHOT:".length) : null;
+  } catch {
+    return null;
+  }
+}
+
 export async function commitStudioRequalification(input: {
   qualificationId: string;
+  observedUpdatedAt: string;
   expectedUpdatedAt?: string | null;
+  inputFingerprint: string;
   reason: string;
   proofKind: string;
   proofRef: string;
@@ -349,25 +497,53 @@ export async function commitStudioRequalification(input: {
         .limit(1)
     )[0];
     if (!locked) throw new StudioError("NOT_FOUND", "Qualification introuvable");
-    if (
-      input.expectedUpdatedAt &&
-      locked.updatedAt.toISOString() !== input.expectedUpdatedAt
-    ) {
+    if (locked.updatedAt.toISOString() !== input.observedUpdatedAt) {
+      throw new StudioError("CONFLICT", "REQUALIFY_VERSION_CONFLICT — relire puis réessayer", {
+        exposeMessage: true,
+      });
+    }
+    if (input.expectedUpdatedAt && input.expectedUpdatedAt !== input.observedUpdatedAt) {
       throw new StudioError("CONFLICT", "REQUALIFY_VERSION_CONFLICT — relire puis réessayer", {
         exposeMessage: true,
       });
     }
-    if (input.handoffId) {
-      const current = (
-        await tx
-          .select({ integrityHash: realizationHandoffs.integrityHash })
-          .from(realizationHandoffs)
-          .where(eq(realizationHandoffs.id, input.handoffId))
-          .limit(1)
-      )[0];
-      if ((current?.integrityHash ?? null) !== (input.handoffIntegrityHash ?? null)) {
-        throw new StudioError("CONFLICT", "QUALIFICATION_INPUT_CHANGED", { exposeMessage: true });
-      }
+    const currentHandoff = input.handoffId
+      ? (
+          await tx
+            .select({ integrityHash: realizationHandoffs.integrityHash })
+            .from(realizationHandoffs)
+            .where(eq(realizationHandoffs.id, input.handoffId))
+            .limit(1)
+        )[0]
+      : null;
+    if (
+      input.handoffId &&
+      (currentHandoff?.integrityHash ?? null) !== (input.handoffIntegrityHash ?? null)
+    ) {
+      throw new StudioError("CONFLICT", "QUALIFICATION_INPUT_CHANGED", { exposeMessage: true });
+    }
+    const attemptRow = (
+      await tx
+        .select({ resultJson: effectAttempts.resultJson })
+        .from(effectAttempts)
+        .where(eq(effectAttempts.id, locked.attemptId))
+        .limit(1)
+    )[0];
+    let retained: StudioRetainedObservations | null = null;
+    try {
+      const live = JSON.parse(attemptRow?.resultJson || "{}") as {
+        studioQualificationObservations?: StudioRetainedObservations;
+      };
+      retained = live.studioQualificationObservations ?? null;
+    } catch {
+      retained = null;
+    }
+    const currentFingerprint = observationFingerprint({
+      handoffIntegrityHash: currentHandoff?.integrityHash ?? null,
+      observations: retained,
+    });
+    if (currentFingerprint !== input.inputFingerprint) {
+      throw new StudioError("CONFLICT", "QUALIFICATION_INPUT_CHANGED", { exposeMessage: true });
     }
     let history: unknown[] = [];
     try {
@@ -383,7 +559,7 @@ export async function commitStudioRequalification(input: {
       limits: JSON.parse(locked.limitsJson || "[]"),
       noraAnalysisMarkdown: locked.noraAnalysisMarkdown,
       noraAnalysisAt: locked.noraAnalysisAt?.toISOString() ?? null,
-      snapshotRef: input.snapshotRef,
+      snapshotRef: snapshotRecordedOn(locked.limitsJson),
       supersededAt: input.now.toISOString(),
       requalifyReason: input.reason,
       newProofRef: input.proofRef,
@@ -397,6 +573,8 @@ export async function commitStudioRequalification(input: {
         status: "REQUALIFIED",
         rubricsJson: JSON.stringify(input.result.rubrics),
         verdict: input.result.verdict,
+        noraAnalysisMarkdown: null,
+        noraAnalysisAt: null,
         limitsJson: JSON.stringify([
           ...input.result.limits,
           `REQUALIFIED_AT:${input.now.toISOString()}`,
diff --git a/projects/sfia-studio-next/web/tests/integration/studio-qualification-finalization.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/studio-qualification-finalization.pg.test.ts
new file mode 100644
index 00000000..f508acc1
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/studio-qualification-finalization.pg.test.ts
@@ -0,0 +1,377 @@
+/**
+ * Discriminant proofs for the four C2A residual corrections.
+ * The HTTP qualification route and the post-collection owner are both exercised.
+ */
+import { beforeAll, describe, expect, it, vi } from "vitest";
+import { config } from "dotenv";
+config({ path: ".env.local" });
+
+vi.mock("@/domains/identity/session", () => ({
+  requireStudioSession: vi.fn(),
+}));
+
+import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "fs";
+import { tmpdir } from "os";
+import { join } from "path";
+import { eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import {
+  effectAttempts,
+  realizationHandoffs,
+  realizationInterventions,
+  realizationQualifications,
+  technicalContracts,
+} from "@/db/schema";
+import { POST, GET } from "@/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route";
+import { requireStudioSession } from "@/domains/identity/session";
+import {
+  authorizeCursorExecution,
+  dispatchCursorExecution,
+  prepareCursorExecution,
+} from "@/domains/execution/cursor-attempt-service";
+import { createTechnicalContract } from "@/domains/execution/technical-contract";
+import { __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sdk-adapter";
+import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
+import type { TechnicalContractBody } from "@/domains/execution/types";
+import { readRealizationHandoffReport } from "@/domains/proofs/d8-evidence-read";
+import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
+import { newId } from "@/lib/ids";
+
+const hasDb = Boolean(process.env.DATABASE_URL);
+
+function contractBody(gitRequired: boolean): TechnicalContractBody {
+  return withScriptedRestitution({
+    title: "C2A finalization",
+    engagements: {
+      willDo: "qualify from retained observations",
+      willNotDo: "rescan a changed workspace",
+      expectedResult: "same verdict",
+      pilotControl: "D6",
+    },
+    volets: {
+      mission: "c2a",
+      perimeter: "sandbox",
+      capabilitiesAuthority: "scripted",
+      stopConditions: "STOP",
+      proofsSources: "workspace",
+      integrity: "fp",
+    },
+    instructionText: "scripted retained observations",
+    risks: [],
+    exclusions: [],
+    acceptance: {
+      criteria: ["src/widget.ts export processWidget"],
+      expectedProofs: ["fichier"],
+    },
+    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: [], permissionsNeeded: [] },
+    stopConditions: ["STOP"],
+    reversibilityLimits: ["no rollback"],
+    gitScope: { required: gitRequired, gitEffect: "read" },
+  });
+}
+
+async function runScripted(gitRequired: boolean) {
+  __resetScriptedCursorRunsForTests();
+  const seed = await seedPilotProjectWithCognitiveFiliation();
+  const contract = await createTechnicalContract({
+    pilotId: seed.pilotId,
+    projectId: seed.projectId,
+    preparationId: seed.preparationId,
+    contractKey: `c2a-fin-${gitRequired ? "git" : "local"}-${newId("k")}`,
+    body: contractBody(gitRequired),
+    markReady: true,
+    sourcesSufficient: true,
+    cognitiveWorkId: seed.cognitiveWorkId,
+    cognitiveRevision: seed.cognitiveRevision,
+  });
+  const prep = await prepareCursorExecution({
+    pilotId: seed.pilotId,
+    projectId: seed.projectId,
+    contractId: contract.contractId,
+    correlationKey: newId("corr"),
+    workspaceKey: "default",
+  });
+  const attempt = (
+    await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
+  )[0]!;
+  const cwd = (JSON.parse(attempt.planJson) as { workspaceCwd: string }).workspaceCwd;
+  mkdirSync(join(cwd, "src"), { recursive: true });
+  mkdirSync(join(cwd, ".sfia", "attempts", prep.attemptId), { recursive: true });
+  writeFileSync(
+    join(cwd, "src/widget.ts"),
+    "export function processWidget(input: string) { return input.trim(); }\n",
+  );
+  writeFileSync(
+    join(cwd, `.sfia/attempts/${prep.attemptId}/realization-report.md`),
+    [`# Rapport`, `attemptId: ${prep.attemptId}`, `contractFingerprint: ${contract.fingerprint}`, `filesCreated: src/widget.ts`].join("\n"),
+  );
+  await authorizeCursorExecution({
+    pilotId: seed.pilotId,
+    projectId: seed.projectId,
+    attemptId: prep.attemptId,
+    statement: "ok",
+    inspectedFingerprint: contract.fingerprint,
+    confirmed: true,
+  });
+  await dispatchCursorExecution({
+    pilotId: seed.pilotId,
+    projectId: seed.projectId,
+    attemptId: prep.attemptId,
+  });
+  return { seed, prep, cwd };
+}
+
+describe.skipIf(!hasDb)("C2A finalization discriminants", () => {
+  beforeAll(() => {
+    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
+    delete process.env.SFIA_CURSOR_SCRIPTED_PHASED;
+    process.env.SFIA_CURSOR_WORKSPACE_ROOT = mkdtempSync(join(tmpdir(), "sfia-c2a-fin-"));
+    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
+    process.env.SFIA_D8_COGNITIVE_CRITERIA_LIVE = "0";
+  });
+
+  it("keeps the explicit route on the observations retained by collection", async () => {
+    const { seed, prep, cwd } = await runScripted(false);
+    const stored = (
+      await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, prep.attemptId)).limit(1)
+    )[0];
+    const handoff = (
+      await db.select().from(realizationHandoffs).where(eq(realizationHandoffs.attemptId, prep.attemptId)).limit(1)
+    )[0];
+    expect(stored?.verdict).toBe("CONFORMING");
+    rmSync(join(cwd, "src/widget.ts"));
+    vi.mocked(requireStudioSession).mockResolvedValue({
+      pilotId: seed.pilotId,
+      sessionId: "c2a",
+      authMode: "dev",
+    } as never);
+    const response = await POST(
+      new Request("http://127.0.0.1/qualification", {
+        method: "POST",
+        body: JSON.stringify({
+          requalify: true,
+          reason: "parité des entrées retenues",
+          requalifyMode: "judgment_correction",
+          newProofRef: handoff?.id,
+        }),
+      }),
+      { params: Promise.resolve({ projectId: seed.projectId, attemptId: prep.attemptId }) },
+    );
+    const body = await response.json();
+    expect(response.status).toBe(200);
+    expect(body.verdict).toBe(stored?.verdict);
+    expect(body.limits.join("\n")).toMatch(/OBSERVATIONS_RETAINED/);
+    expect(body.conformityProven).toBe(true);
+  });
+
+  it("applies a required Git observation on both entry points", async () => {
+    const { seed, prep } = await runScripted(true);
+    const stored = (
+      await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, prep.attemptId)).limit(1)
+    )[0];
+    const handoff = (
+      await db.select().from(realizationHandoffs).where(eq(realizationHandoffs.attemptId, prep.attemptId)).limit(1)
+    )[0];
+    expect(stored?.verdict).not.toBe("CONFORMING");
+    expect(stored?.limitsJson).toMatch(/Git requis|Git D9/);
+    vi.mocked(requireStudioSession).mockResolvedValue({
+      pilotId: seed.pilotId,
+      sessionId: "c2a",
+      authMode: "dev",
+    } as never);
+    const response = await POST(
+      new Request("http://127.0.0.1/qualification", {
+        method: "POST",
+        body: JSON.stringify({
+          requalify: true,
+          reason: "même observation Git",
+          requalifyMode: "judgment_correction",
+          newProofRef: handoff?.id,
+        }),
+      }),
+      { params: Promise.resolve({ projectId: seed.projectId, attemptId: prep.attemptId }) },
+    );
+    const body = await response.json();
+    expect(response.status).toBe(200);
+    expect(body.verdict).toBe(stored?.verdict);
+    expect(body.conformityProven).toBe(false);
+    expect(body.limits.join("\n")).toMatch(/Git/);
+  });
+
+  it("refuses an unlinked repository and still reads a mandated local proof", async () => {
+    const now = new Date();
+    const pilotId = newId("pilot");
+    const otherPilotId = newId("pilot");
+    const projectId = newId("proj");
+    const interventionId = newId("riv");
+    const contractId = newId("tctr");
+    const attemptId = newId("efx");
+    const localAttemptId = newId("efx");
+    const handoffId = newId("rhf");
+    const localHandoffId = newId("rhf");
+    const qualId = newId("rqual");
+    const { pilots, projects } = await import("@/db/schema");
+    await db.insert(pilots).values([
+      { id: pilotId, githubUserId: `dev-a-${pilotId.slice(-6)}`, displayName: "Owner" },
+      { id: otherPilotId, githubUserId: `dev-b-${otherPilotId.slice(-6)}`, displayName: "Other" },
+    ]);
+    await db.insert(projects).values({ id: projectId, ownerPilotId: pilotId, name: "Access" });
+    await db.insert(realizationInterventions).values({
+      id: interventionId,
+      projectId,
+      ownerPilotId: pilotId,
+      title: "Access",
+      objective: "rights",
+    });
+    await db.insert(technicalContracts).values({
+      id: contractId,
+      projectId,
+      pilotId,
+      interventionId,
+      contractKey: "access",
+      version: 1,
+      fingerprint: "fp-access",
+      status: "READY",
+      instructionText: "local",
+      createdAt: now,
+      updatedAt: now,
+    });
+    await db.insert(effectAttempts).values([
+      {
+        id: attemptId,
+        pilotId,
+        projectId,
+        kind: "CURSOR_EXECUTION",
+        status: "COMPLETED",
+        correlationKey: `unlinked-${attemptId}`,
+        fingerprint: "fp-access",
+        planJson: JSON.stringify({
+          contractId,
+          contractFingerprint: "fp-access",
+          effectProviderMode: "LIVE",
+          gitScope: { repositoryFullName: "example/never-linked", required: true },
+        }),
+        resultJson: "{}",
+        createdAt: now,
+        updatedAt: now,
+      },
+      {
+        id: localAttemptId,
+        pilotId,
+        projectId,
+        kind: "CURSOR_EXECUTION",
+        status: "COMPLETED",
+        correlationKey: `local-${localAttemptId}`,
+        fingerprint: "fp-access",
+        planJson: JSON.stringify({
+          contractId,
+          contractFingerprint: "fp-access",
+          effectProviderMode: "SCRIPTED",
+          gitScope: { repositoryFullName: "local-bare/scripted-restitution", required: false },
+        }),
+        resultJson: "{}",
+        createdAt: now,
+        updatedAt: now,
+      },
+    ]);
+    await db.insert(realizationHandoffs).values([
+      {
+        id: handoffId,
+        attemptId,
+        projectId,
+        pilotId,
+        contractId,
+        contractVersion: 1,
+        contractFingerprint: "fp-access",
+        status: "RECEIVED",
+        reportMarkdown: "secret report body",
+        manifestJson: "{}",
+        integrityHash: "hash-unlinked",
+        sourceKind: "CURSOR",
+        createdAt: now,
+        updatedAt: now,
+      },
+      {
+        id: localHandoffId,
+        attemptId: localAttemptId,
+        projectId,
+        pilotId,
+        contractId,
+        contractVersion: 1,
+        contractFingerprint: "fp-access",
+        status: "RECEIVED",
+        reportMarkdown: "local proof body",
+        manifestJson: "{}",
+        integrityHash: "hash-local",
+        sourceKind: "CURSOR",
+        createdAt: now,
+        updatedAt: now,
+      },
+    ]);
+    await db.insert(realizationQualifications).values({
+      id: qualId,
+      attemptId,
+      handoffId,
+      projectId,
+      pilotId,
+      status: "RECORDED",
+      rubricsJson: JSON.stringify([{ key: "resume", content: "secret report body" }]),
+      verdict: "PARTIAL",
+      noraAnalysisMarkdown: "avis secret dérivé",
+      limitsJson: "[]",
+      historyJson: JSON.stringify([{ verdict: "PARTIAL", noraAnalysisMarkdown: "avis secret dérivé", content: "secret report body" }]),
+      createdAt: now,
+      updatedAt: now,
+    });
+    const denied = await readRealizationHandoffReport({
+      pilotId,
+      projectId,
+      attemptId,
+      budget: { remainingCalls: 3, remainingChars: 4000 },
+    });
+    expect(denied.coverage).toBe("DENIED");
+    expect(denied.content).toBeNull();
+    expect("reason" in denied ? denied.reason : null).toBe("ORIGIN_UNDETERMINED");
+    const other = await readRealizationHandoffReport({
+      pilotId: otherPilotId,
+      projectId,
+      attemptId,
+      budget: { remainingCalls: 3, remainingChars: 4000 },
+    });
+    expect(other.content).toBeNull();
+    const local = await readRealizationHandoffReport({
+      pilotId,
+      projectId,
+      attemptId: localAttemptId,
+      budget: { remainingCalls: 3, remainingChars: 4000 },
+    });
+    expect(local.content).toContain("local proof body");
+    vi.mocked(requireStudioSession).mockResolvedValue({
+      pilotId,
+      sessionId: "c2a",
+      authMode: "dev",
+    } as never);
+    const listed = await GET(
+      new Request("http://127.0.0.1/qualification"),
+      { params: Promise.resolve({ projectId, attemptId }) },
+    );
+    const listedBody = await listed.json();
+    expect(JSON.stringify(listedBody)).not.toContain("secret report body");
+    expect(JSON.stringify(listedBody)).not.toContain("avis secret dérivé");
+    const posted = await POST(
+      new Request("http://127.0.0.1/qualification", {
+        method: "POST",
+        body: JSON.stringify({
+          requalify: true,
+          reason: "projection restreinte",
+          requalifyMode: "judgment_correction",
+          newProofRef: handoffId,
+        }),
+      }),
+      { params: Promise.resolve({ projectId, attemptId }) },
+    );
+    const postedBody = await posted.json();
+    expect(JSON.stringify(postedBody)).not.toContain("secret report body");
+    expect(JSON.stringify(postedBody)).not.toContain("avis secret dérivé");
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/integration/studio-qualification-rights.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/studio-qualification-rights.pg.test.ts
index 274bd567..36aca6c0 100644
--- a/projects/sfia-studio-next/web/tests/integration/studio-qualification-rights.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/studio-qualification-rights.pg.test.ts
@@ -21,6 +21,8 @@ import { newId } from "@/lib/ids";
 import { readRealizationHandoffReport } from "@/domains/proofs/d8-evidence-read";
 import {
   commitStudioRequalification,
+  observationFingerprint,
+  presentStoredQualification,
   qualifyFromStudioFeed,
 } from "@/domains/proofs/studio-qualification";
 import { StudioError } from "@/lib/http-errors";
@@ -134,7 +136,7 @@ describe.skipIf(!hasDb)("Studio qualification rights (PostgreSQL)", () => {
       rubricsJson: JSON.stringify([{ key: "resume", content: "secret report body" }]),
       verdict: "PARTIAL",
       noraAnalysisMarkdown: "avis historique secret",
-      limitsJson: "[]",
+      limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:v1snap"]),
       historyJson: "[]",
       createdAt: now,
       updatedAt: now,
@@ -189,9 +191,15 @@ describe.skipIf(!hasDb)("Studio qualification rights (PostgreSQL)", () => {
       contentAuthorized: true,
       dossierVersion: 2,
     });
+    const fingerprint = observationFingerprint({
+      handoffIntegrityHash: "hash-rights",
+      observations: null,
+    });
     const first = await commitStudioRequalification({
       qualificationId: qualId,
+      observedUpdatedAt: row.updatedAt.toISOString(),
       expectedUpdatedAt: row.updatedAt.toISOString(),
+      inputFingerprint: fingerprint,
       reason: "nouvelle preuve isolée",
       proofKind: "capture",
       proofRef: "cap-1",
@@ -205,7 +213,9 @@ describe.skipIf(!hasDb)("Studio qualification rights (PostgreSQL)", () => {
     await expect(
       commitStudioRequalification({
         qualificationId: qualId,
+        observedUpdatedAt: row.updatedAt.toISOString(),
         expectedUpdatedAt: row.updatedAt.toISOString(),
+        inputFingerprint: fingerprint,
         reason: "écriture obsolète",
         proofKind: "capture",
         proofRef: "cap-stale",
@@ -219,10 +229,54 @@ describe.skipIf(!hasDb)("Studio qualification rights (PostgreSQL)", () => {
     const stored = (
       await db.select().from(realizationQualifications).where(eq(realizationQualifications.id, qualId)).limit(1)
     )[0]!;
-    const history = JSON.parse(stored.historyJson) as Array<{ verdict: string; noraAnalysisMarkdown: string }>;
+    const history = JSON.parse(stored.historyJson) as Array<{
+      verdict: string;
+      noraAnalysisMarkdown: string;
+      snapshotRef: string | null;
+    }>;
     expect(history).toHaveLength(1);
     expect(history[0]?.verdict).toBe("PARTIAL");
     expect(history[0]?.noraAnalysisMarkdown).toBe("avis historique secret");
+    expect(history[0]?.snapshotRef).toBe("v1snap");
+    expect(stored.noraAnalysisMarkdown).toBeNull();
     expect(stored.verdict).toBe(next.qualification.verdict);
+    expect(stored.limitsJson).toContain(next.snapshotRef);
+    const presented = presentStoredQualification({
+      rubricsJson: stored.rubricsJson,
+      noraAnalysisMarkdown: stored.noraAnalysisMarkdown,
+      historyJson: stored.historyJson,
+      limitsJson: stored.limitsJson,
+      contentAuthorized: true,
+    });
+    expect(presented.noraAnalysisMarkdown).toBeNull();
+    expect((presented.history[0] as { snapshotRef?: string }).snapshotRef).toBe("v1snap");
+    await db
+      .update(effectAttempts)
+      .set({
+        resultJson: JSON.stringify({
+          terminalStatus: "finished",
+          studioQualificationObservations: {
+            retained: true,
+            criterionEvidence: { critère: { refs: ["b.ts"], verified: true } },
+            gitRequired: false,
+          },
+        }),
+      })
+      .where(eq(effectAttempts.id, attemptId));
+    await expect(
+      commitStudioRequalification({
+        qualificationId: qualId,
+        observedUpdatedAt: stored.updatedAt.toISOString(),
+        inputFingerprint: fingerprint,
+        reason: "preuve déterminante changée",
+        proofKind: "capture",
+        proofRef: "cap-changed",
+        result: next.qualification,
+        handoffId,
+        handoffIntegrityHash: "hash-rights",
+        snapshotRef: next.snapshotRef,
+        now: new Date(),
+      }),
+    ).rejects.toBeInstanceOf(StudioError);
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/realization-dossier.test.ts b/projects/sfia-studio-next/web/tests/unit/realization-dossier.test.ts
index 7722e929..bde5637e 100644
--- a/projects/sfia-studio-next/web/tests/unit/realization-dossier.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/realization-dossier.test.ts
@@ -118,6 +118,66 @@ describe("realization dossier", () => {
     expect(dossier.terminalStatus).toBe("error");
   });
[blank-context]
+  it("uses held git and sdk facts without treating them as verified", () => {
+    const dossier = assessRealizationDossier({
+      attemptId: "efx_facts",
+      status: "COMPLETED",
+      manifest: { filesCreated: ["declared.ts"], filesObserved: [] },
+      live: {
+        terminalStatus: "finished",
+        sdkOriginalReport: {
+          contentFingerprint: "sha",
+          originalText: JSON.stringify({
+            format: "sfia.cursor.sdk-report",
+            version: "v1",
+            projectId: "p",
+            contractId: "c",
+            contractFingerprint: "fp",
+            contractVersion: 1,
+            attemptId: "efx_facts",
+            summary: "s",
+            declaredVerdict: "partial",
+            expectedResult: "e",
+            done: [],
+            notDone: [],
+            testsRun: ["declared-only"],
+            testsFailed: [],
+            testsNotRun: [],
+            blockers: [],
+            reserves: [],
+            limits: [],
+            absences: [],
+            repository: null,
+            branchUsed: null,
+            workSha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
+            handoffCommitSha: null,
+            handoffPath: null,
+            manifestPath: null,
+          }),
+        },
+        tripleRestitution: {
+          ...held,
+          productionRefs: [
+            {
+              path: "observed.ts",
+              commitSha: "3580257288630c6a29378753efd4d0f1dc1f8388",
+              availability: "publication_observed",
+            },
+          ],
+        },
+      },
+    });
+    expect(dossier.filesCreated.items).toEqual(["declared.ts"]);
+    const git = dossier.facts.find((fact) => fact.reference === "observed.ts");
+    expect(git?.source).toBe("git");
+    expect(git?.proofLevel).toBe("held");
+    const sdk = dossier.facts.find((fact) => fact.reference === "declared-only");
+    expect(sdk?.source).toBe("sdk");
+    expect(sdk?.observation).toBe("declared");
+    expect(sdk?.proofLevel).not.toBe("verified");
+    expect(dossier.contradictions.join(" ")).toMatch(/SDK/);
+  });
+
   it("does not merge two attempts", () => {
     const first = assessRealizationDossier({ attemptId: "efx_1", status: "COMPLETED", contractId: "tctr_1", contractVersion: 1, handoffIntegrityHash: "hash", live: { terminalStatus: "finished", sdkOriginalReport: { contentFingerprint: "sha", originalText: "rapport" }, tripleRestitution: held } });
     const second = assessRealizationDossier({ attemptId: "efx_2", status: "COMPLETED", contractId: "tctr_1", contractVersion: 2, live: { terminalStatus: "finished" } });
```
