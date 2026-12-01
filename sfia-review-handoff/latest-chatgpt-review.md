# Review Pack FULL — LOT 3 / C2A — qualification Studio

Date: 2026-12-01 16:27 Europe/Paris.
Cycle: 8 Delivery. Profil: Critical. EVOL.
Delivery: DELIV-2026-12-01-ML5-L3-C2A-STUDIO-QUALIFICATION.
Classe: NO RELEASE. Version 0.0.0-dev. Schéma 031. Aucune migration.

## Git Truth

Dépôt mcleland147/sfia-workspace.
Worktree /Users/morris/Projects/sfia-wt-next-ml5-20261123.
Branche sfia/next-ml5-integrated-delivery-20261123.
HEAD initial d0ccb66e7ca782538b5bbba9e650bf71b9cd85f4.
HEAD final 116c7d5a447c4459810899d75d6d182b1448f78a.
Parent d0ccb66e7ca782538b5bbba9e650bf71b9cd85f4.
Tree 7a007b81de89213b65bfd51c0a2fb529d90f5204.
Arbre web b8887e41dc15cb4dae9cb9dc15d3e1fd37c18a8c.
origin/main 997897fd7cf914771e7d08e8030dc7123fab7d25. Base commune identique. Ahead, behind 0.
Documentaire lu, non mergée: 5bedc99a1fbdc9ed4af04ce377686ad4dd12bf92.
Handoff d'entrée d91a2340c04f7ba2e2d9aaf2ed4b3bd45975e4c2, blob f75f286abc824158e9e580267afcd197ef9b9a00.
Index propre hors temporaires historiques.

Commit https://github.com/mcleland147/sfia-workspace/commit/116c7d5a447c4459810899d75d6d182b1448f78a
Arbre https://github.com/mcleland147/sfia-workspace/tree/116c7d5a447c4459810899d75d6d182b1448f78a
Diff https://github.com/mcleland147/sfia-workspace/compare/d0ccb66e7ca782538b5bbba9e650bf71b9cd85f4...116c7d5a447c4459810899d75d6d182b1448f78a

## Sources lues

- Routing v1.4, blob 3315bbae4757ad42255d16cba47d9e32be2a7842, §4.3.0b et §4.4. Conséquence: profil Critical, ENV-01 et versioning requis, CKC sans autorité.
- Template v2.6, blob f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1, §2.0.H. Conséquence: Next seul, pas de gouvernance historique.
- SEF v0.2, blob ef85ba1eda6ce5eaddd75eca3ca299a10cd05ad4, en-tête et §1. Doctrine produit, pas de nouveau moteur.
- ENV-01 v0.1, blob 14b61f0d1265cf85fcca09b028dd09bd8c71597f. Lane DEV seule. STABLE NOT AVAILABLE.
- Versioning v1.0, blob 8bc93e0fafac0f981c446e978a37f5f93d183875. Classe NO RELEASE.
- Décisions 2026-11-07 trajectoire ML5, 2026-11-11 convergence, 2026-11-12 qualification sémantique Nora. Nora qualifie, Studio persiste et contrôle. La Roadmap main reste un instantané antérieur et ne révoque pas le GO.
- Doctrine 30, 33, 34, 35, 37: observation distincte de la décision, recommandation non exécutable, capacité bornée, preuve non promue automatiquement. PRR historique N/A.
- Conception v0.19 déjà établie aux §§5.21, 6.1–6.8, 7.7, 9.2.3. Le découpage C2A/C2B ne change pas ces exigences. C2B n'est pas construit ici.
- Les workflows CI se déclenchent sur push et pull_request vers main uniquement. Le push de cette branche ne les déclenche pas.

## Runtime

URL http://127.0.0.1:3100
SHA 116c7d5a447c4459810899d75d6d182b1448f78a
Build Sgedq5e3FVRaC7NQsU-Qx
PID 41406
Cursor LIVE, GitHub REAL, lane DEV, schéma 031.
Démarrage: SFIA_BOOT_DEFER_NORA=0, SFIA_AUTONOMOUS_NORA_AVIS=0, SFIA_D8_COGNITIVE_CRITERIA_LIVE=0, clé Nora non chargée.
RECETTE PID 68594 inchangée.
Rollback: /Users/morris/Projects/sfia-dev-runtime-rollback-eH26wTKm8Z_6l8OLpJvsj
Chantiers360 GET: status MISSING, qualification null, availability available, workSha 3580257288630c6a29378753efd4d0f1dc1f8388, handoffSha 7b1f2281352bad34eb195054d9a6fd5c88e7d929. Aucune mutation.

## Contrat

`qualifyFromStudioFeed` est le calcul commun. `resolveStudioRestitutionAccess` décide si le contenu d'une pièce est lisible. Un dépôt rattaché puis détaché ou révoqué refuse le contenu. Un nom jamais rattaché, comme la destination scriptée locale, ne bloque pas une preuve de workspace. `commitStudioRequalification` verrouille la ligne, compare l'empreinte et `expectedUpdatedAt`, puis conserve l'avis précédent dans l'historique. Le dispatch, l'arrêt confirmé et la réconciliation appellent la qualification avec `attachNoraCognitive: false`.

## Tableau AC

| ID | Capacité | Fichiers | Entrée | Preuve | Statut | Limite |
|---|---|---|---|---|---|---|
| AC-01 | Trois restitutions, provenance, contradictions | realization-dossier.ts, route GET | GET qualification | Unit dossier + GET Chantiers360 | BEHAVIOR PROVEN | Comparaison Git bornée |
| AC-02 | Lecteurs soumis au droit courant | d8-evidence-read.ts, studio-qualification.ts | readRealizationHandoffReport | PG dépôt détaché: DENIED, contenu null, autre Pilote DENIED | BEHAVIOR PROVEN | Révocation chez le fournisseur pendant un parcours complet non rejouée |
| AC-03 | Même calcul après collecte et en explicite | cursor-attempt-service.ts, cursor-autonomous-restitution.ts, route POST | dispatch SCRIPTED et qualifyFromStudioFeed | C22 CONFORMING après dispatch ; feed identique, verdict identique | BEHAVIOR PROVEN | Le POST HTTP n'a pas été rejoué séparément ; il appelle la fonction prouvée |
| AC-04 | Verdicts justifiés | cursor-qualify.ts | qualifyCursorRealization et parcours C22 | Positif CONFORMING, test seulement déclaré, contradiction, non-conformité avérée | BEHAVIOR PROVEN | Aucun faux PASS observé |
| AC-05 | Requalification et écriture obsolète | commitStudioRequalification | service réel | Second appel avec l'ancien updatedAt refusé ; avis historique conservé | BEHAVIOR PROVEN | Deux premières écritures parallèles non ajoutées ; le refus d'écriture obsolète est prouvé |
| AC-06 | Dossier exploitable sans Nora | GET qualification | lecture historique | qualification null, identités et SHA présents | BEHAVIOR PROVEN | C2B n'est pas implémenté |

## Tests

- unit studio-qualification-feed, ml5-cursor-qualify, realization-dossier: PASS
- PG studio-qualification-rights: 2 PASS
- PG ml5-c21, ml5-c22 conforming, contradiction, cas, ml5-c24 resume: PASS
- TypeScript: 16 diagnostics historiques, aucun nouveau
- CI NOT RUN — BY MANDATE

## Preuves différées

| ID | Obtenu | Restant | Cible |
|---|---|---|---|
| Révocation fournisseur en parcours | Contrôle serveur sur lien DETACHED | Parcours réel | NOT RUN — DEFERRED TO RECETTE |
| Analyse Nora | Hors C2A, dossier prêt | C2B | NOT RUN — DEFERRED TO C2B |
| Comparaison Git exhaustive | Limite bornée conservée | Recette | NOT RUN — DEFERRED TO RECETTE |

## Verdict

LOT 3 / C2A — READY WITH DOCUMENTED RESERVES

REVIEW PACK FULL. Mono-cycle. Création complète: studio-qualification.ts est dans le diff. Synthesis only: non.

## Diff d0ccb66e..116c7d5a

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 1956417b..c347cc90 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,15 @@
+## delivery_id: DELIV-2026-12-01-ML5-L3-C2A-STUDIO-QUALIFICATION
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV only — C2A, consolidation et qualification Studio
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `d0ccb66e7ca782538b5bbba9e650bf71b9cd85f4`
+- **commit**: `feat(next): unify realization evidence and Studio qualification`. Le SHA résultant est consigné dans le handoff.
+- **schema_revision**: inchangé, `031`. Aucune migration.
+- **scope**: dossier commun aux trois restitutions, lecteurs de preuves soumis au droit courant, qualification initiale et post-collecte sur les mêmes règles, requalification compare-and-set, historique de l'avis. C2B non implémenté.
+- **reserves**: pertinence cognitive Nora, révocation réelle chez le fournisseur, comparaison Git bornée. CI non exécutée. NO RELEASE.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-01-ML5-L3-C2-QUALIFICATION-ANALYSIS
[blank-context]
 - **date_local**: 2026-12-01 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 9563fd6d..4c3e4f82 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -1,4 +1,8 @@
[blank-context]
+## Qualification Studio — C2A, 1er décembre 2026
+
+Morris a scindé le cycle 2 : C2A consolide et qualifie côté Studio, C2B portera l'analyse Nora. Le parcours qui suit une collecte terminale et la qualification explicite appellent le même calcul. Un dépôt déjà rattaché puis détaché ou révoqué ne laisse plus lire le rapport, ni par la route, ni par l'outil de preuve. Un nom de dépôt jamais rattaché ne bloque pas une preuve locale. Une requalification vérifie l'empreinte de la pièce sous verrou et conserve l'avis précédent dans l'historique. Le verdict Studio ne dépend pas d'un appel Nora.
+
 ## Qualification et analyse — 1er décembre 2026
[blank-context]
 Le dossier lu par la qualification passe par les lecteurs qui appliquent les droits courants. Une restitution de format incomplet, un simple identifiant de handoff ou une référence reçue ne rendent pas le dossier disponible au sens d'une restitution exploitable. Le SHA de travail observé est repris depuis la restitution de production. Une divergence entre fichiers déclarés et fichiers observés reste visible et empêche un verdict de conformité. Une analyse Nora produite pour un snapshot n'est pas attachée si ce snapshot a déjà été remplacé. Une réponse de substitution n'est pas présentée comme un avis LIVE.
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
index a5a92d01..df61d65f 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
@@ -1,9 +1,8 @@
 import { NextResponse } from "next/server";
-import { and, eq, sql } from "drizzle-orm";
+import { and, eq } from "drizzle-orm";
 import { db } from "@/db/client";
 import { effectAttempts, realizationQualifications } from "@/db/schema";
 import { getCursorAttempt } from "@/domains/execution/cursor-attempt-service";
-import { getRealizationHandoff } from "@/domains/execution/cursor-handoff";
 import { getTechnicalContract } from "@/domains/execution/technical-contract";
 import type { HandoffManifest } from "@/domains/execution/handoff-integrity";
 import {
@@ -21,6 +20,12 @@ import {
 } from "@/domains/proofs/proof-ref-verify";
 import { listEvidenceCapturesForAttempt } from "@/domains/proofs/evidence-captures";
 import { assessRealizationDossier } from "@/domains/execution/realization-dossier";
+import {
+  commitStudioRequalification,
+  presentStoredQualification,
+  qualifyFromStudioFeed,
+  resolveStudioRestitutionAccess,
+} from "@/domains/proofs/studio-qualification";
 import { requireStudioSession } from "@/domains/identity/session";
 import { newId } from "@/lib/ids";
 import { studioErrorResponse, StudioError } from "@/lib/http-errors";
@@ -124,13 +129,13 @@ export async function GET(
         )
         .limit(1)
     )[0];
-    const handoffView = await getRealizationHandoff({
+    const access = await resolveStudioRestitutionAccess({
       pilotId: session.pilotId,
       projectId,
       attemptId,
     });
-    const contentAllowed = handoffView.currentAccess === "authorized";
-    const manifest = contentAllowed ? handoffView.handoff?.manifest ?? null : null;
+    const contentAllowed = access.contentAuthorized;
+    const manifest = access.handoff?.manifest ?? null;
     let interventionId: string | null = null;
     try {
       interventionId = (
@@ -152,18 +157,18 @@ export async function GET(
       interventionId,
       qualificationPresent: Boolean(row),
       noraAnalysisPresent: Boolean(row?.noraAnalysisMarkdown),
-      handoffIntegrityHash: contentAllowed ? handoffView.handoff?.integrityHash ?? null : null,
+      handoffIntegrityHash: access.handoff?.integrityHash ?? null,
       manifest,
       live: attempt.live,
     });
     const dossier = consultationDossier({
       attemptId,
       assessed,
-      handoff: handoffView.handoff
+      handoff: access.handoff
         ? {
-            id: handoffView.handoff.id,
-            status: handoffView.handoff.status,
-            integrityHash: contentAllowed ? handoffView.handoff.integrityHash : null,
+            id: access.handoff.id,
+            status: access.handoff.status,
+            integrityHash: access.handoff.integrityHash,
           }
         : undefined,
       manifest,
@@ -173,24 +178,27 @@ export async function GET(
     if (!row) {
       return NextResponse.json({ status: "MISSING", qualification: null, dossier });
     }
-    const markdown = row.noraAnalysisMarkdown;
-    let history: unknown[] = [];
-    try {
-      history = JSON.parse(row.historyJson || "[]") as unknown[];
-    } catch {
-      history = [];
-    }
+    const presented = presentStoredQualification({
+      rubricsJson: row.rubricsJson,
+      noraAnalysisMarkdown: row.noraAnalysisMarkdown,
+      historyJson: row.historyJson,
+      limitsJson: row.limitsJson,
+      contentAuthorized: contentAllowed,
+    });
     return NextResponse.json({
       status: row.status,
       qualification: {
         id: row.id,
         verdict: row.verdict,
-        rubrics: JSON.parse(row.rubricsJson || "{}"),
-        noraAnalysisMarkdown: markdown,
-        noraAnalysisKind: classifyAttachedNoraPayload(markdown),
+        rubrics: presented.rubrics,
+        noraAnalysisMarkdown: presented.noraAnalysisMarkdown,
+        noraAnalysisKind: classifyAttachedNoraPayload(
+          contentAllowed ? row.noraAnalysisMarkdown : null,
+        ),
         noraAnalysisAt: row.noraAnalysisAt?.toISOString() ?? null,
-        limits: JSON.parse(row.limitsJson || "[]"),
-        history,
+        limits: presented.limits,
+        history: presented.history,
+        contentAccess: presented.contentAccess,
         updatedAt: row.updatedAt?.toISOString() ?? null,
         dossier,
       },
@@ -225,21 +233,20 @@ export async function POST(
       projectId,
       attemptId,
     });
-    const handoffView = await getRealizationHandoff({
+    const access = await resolveStudioRestitutionAccess({
       pilotId: session.pilotId,
       projectId,
       attemptId,
     });
-    const readableHandoff = handoffView.currentAccess === "authorized" ? handoffView.handoff : null;
-    const handoff = handoffView.handoff
+    const handoff = access.handoff
       ? {
-          id: handoffView.handoff.id,
-          status: handoffView.handoff.status,
-          integrityHash: handoffView.handoff.integrityHash,
-          reportMarkdown: readableHandoff?.reportMarkdown ?? null,
+          id: access.handoff.id,
+          status: access.handoff.status,
+          integrityHash: access.handoff.integrityHash,
+          reportMarkdown: access.handoff.reportMarkdown,
         }
       : undefined;
-    const manifest = readableHandoff?.manifest ?? null;
+    const manifest = access.handoff?.manifest ?? null;
     const assessed = assessRealizationDossier({
       attemptId,
       status: attempt.status,
@@ -248,7 +255,7 @@ export async function POST(
       contractFingerprint: attempt.plan.contractFingerprint,
       live: attempt.live,
       manifest,
-      handoffIntegrityHash: readableHandoff?.integrityHash ?? null,
+      handoffIntegrityHash: access.handoff?.integrityHash ?? null,
     });
     const studioFacts = [
       `contrat ${attempt.plan.contractId} version ${attempt.plan.contractVersion}`,
@@ -308,7 +315,7 @@ export async function POST(
[blank-context]
     /** CP-03 — build qualification from currently observed dossier (handoff + captures). */
     function evaluateQualificationOnly() {
-      return qualifyCursorRealization({
+      return qualifyFromStudioFeed({
         contractFingerprint: attempt.fingerprint,
         acceptanceCriteria,
         expectedProofs,
@@ -317,7 +324,11 @@ export async function POST(
         manifest,
         terminalStatus: attempt.live.terminalStatus ?? null,
         sourceContradiction: assessed.contradictions.length > 0,
-      });
+        dossierVersion: assessed.dossierVersion,
+        workSha: assessed.workSha,
+        handoffSha: assessed.handoffSha,
+        contentAuthorized: access.contentAuthorized,
+      }).qualification;
     }
[blank-context]
     /**
@@ -511,79 +522,21 @@ export async function POST(
           { exposeMessage: true },
         );
       }
-      // G15 + CP-03 — lock first, then evaluate from observed dossier, then write.
-      const txResult = await db.transaction(async (tx) => {
-        await tx.execute(
-          sql`select id from realization_qualifications where id = ${existing.id} for update`,
-        );
-        const locked = (
-          await tx
-            .select()
-            .from(realizationQualifications)
-            .where(eq(realizationQualifications.id, existing.id))
-            .limit(1)
-        )[0];
-        if (!locked) throw new StudioError("NOT_FOUND", "Qualification introuvable");
-        if (
-          body.expectedUpdatedAt &&
-          locked.updatedAt.toISOString() !== body.expectedUpdatedAt
-        ) {
-          throw new StudioError(
-            "CONFLICT",
-            "REQUALIFY_VERSION_CONFLICT — relire puis réessayer",
-            { exposeMessage: true },
-          );
-        }
-        // Re-evaluate qualification inside TX after lock (Nora call stays outside TX).
-        const q = evaluateQualificationOnly();
-        let history: unknown[] = [];
-        try {
-          history = JSON.parse(locked.historyJson || "[]") as unknown[];
-        } catch {
-          history = [];
-        }
-        if (!Array.isArray(history)) history = [];
-        const previousVerdict = locked.verdict;
-        history.push({
-          at: locked.updatedAt.toISOString(),
-          verdict: locked.verdict,
-          rubrics: JSON.parse(locked.rubricsJson || "{}"),
-          limits: JSON.parse(locked.limitsJson || "[]"),
-          noraAnalysisKind: classifyAttachedNoraPayload(locked.noraAnalysisMarkdown),
-          authorPilotId: locked.pilotId,
-          supersededAt: now.toISOString(),
-          requalifyReason: reason,
-          newProofRef: proofCheck.candidate.ref,
-          proofKind: proofCheck.candidate.kind,
-          handoffId: handoff?.id ?? locked.handoffId,
-        });
-        // Persist rubrics/verdict first; Nora markdown filled after TX.
-        await tx
-          .update(realizationQualifications)
-          .set({
-            handoffId: handoff?.id ?? locked.handoffId,
-            status: "REQUALIFIED",
-            rubricsJson: JSON.stringify(q.rubrics),
-            verdict: q.verdict,
-            limitsJson: JSON.stringify([
-              ...q.limits,
-              `REQUALIFIED_AT:${now.toISOString()}`,
-              `PREVIOUS_VERDICT:${previousVerdict}`,
-              `PROOF_VERIFIED:${proofCheck.candidate.kind}`,
-              `NEW_PROOF_REF:${proofCheck.candidate.ref}`,
-            ]),
-            historyJson: JSON.stringify(history),
-            updatedAt: now,
-          })
-          .where(eq(realizationQualifications.id, locked.id));
-        return {
-          previousVerdict,
-          history,
-          qualificationId: locked.id,
-          q,
-        };
+      const q = evaluateQualificationOnly();
+      const snapshotRef = q.limits.find((item) => item.startsWith("STUDIO_SNAPSHOT:"))?.slice(16) ?? "";
+      const txResult = await commitStudioRequalification({
+        qualificationId: existing.id,
+        expectedUpdatedAt: body.expectedUpdatedAt,
+        reason,
+        proofKind: proofCheck.candidate.kind,
+        proofRef: proofCheck.candidate.ref,
+        result: q,
+        handoffId: handoff?.id ?? null,
+        handoffIntegrityHash: handoff?.integrityHash ?? null,
+        snapshotRef,
+        now,
       });
-      const attached = await attachNoraAnalysisMarkdown(txResult.q);
+      const attached = await attachNoraAnalysisMarkdown(q);
       let attachedMarkdown = attached.finalMarkdown;
       if (attached.finalMarkdown) {
         const written = await db
@@ -617,16 +570,16 @@ export async function POST(
         qualificationId: txResult.qualificationId,
         requalified: true,
         previousVerdict: txResult.previousVerdict,
-        verdict: txResult.q.verdict,
-        rubrics: txResult.q.rubrics,
+        verdict: q.verdict,
+        rubrics: q.rubrics,
         limits: attached.limits,
         history: txResult.history,
         noraAnalysisMarkdown: attachedMarkdown,
         noraAnalysisKind: attachedMarkdown ? attached.noraKind : "UNAVAILABLE",
-        testsPass: txResult.q.testsPass,
-        conformityProven: txResult.q.conformityProven,
-        morrisAcceptance: txResult.q.morrisAcceptance,
-        adopted: txResult.q.adopted,
+        testsPass: q.testsPass,
+        conformityProven: q.conformityProven,
+        morrisAcceptance: q.morrisAcceptance,
+        adopted: q.adopted,
         proofVerified: proofCheck.candidate,
         cursorRedispatch: false,
       });
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 5c5da593..78f91dc4 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -1911,16 +1911,25 @@ export async function dispatchCursorExecution(input: {
[blank-context]
   // C21 — if send already terminal (SCRIPTED finish / LIVE wait), collect autonomously.
   if (terminal) {
-    try {
-      const { collectTripleRestitution } = await import("./triple-restitution");
-      await collectTripleRestitution({
-        pilotId: input.pilotId,
-        projectId: input.projectId,
-        attemptId: row.id,
-      });
-    } catch {
-      /* collection must not fail the observed terminal */
-    }
+      try {
+        const { collectTripleRestitution } = await import("./triple-restitution");
+        await collectTripleRestitution({
+          pilotId: input.pilotId,
+          projectId: input.projectId,
+          attemptId: row.id,
+        });
+        const { runAutonomousRestitutionAfterTerminal } = await import(
+          "./cursor-autonomous-restitution"
+        );
+        await runAutonomousRestitutionAfterTerminal({
+          pilotId: input.pilotId,
+          projectId: input.projectId,
+          attemptId: row.id,
+          attachNoraCognitive: false,
+        });
+      } catch {
+        /* collection must not fail the observed terminal */
+      }
   }
[blank-context]
   return {
@@ -2127,6 +2136,15 @@ export async function requestStopCursorExecution(input: {
         projectId: input.projectId,
         attemptId: row.id,
       });
+      const { runAutonomousRestitutionAfterTerminal } = await import(
+        "./cursor-autonomous-restitution"
+      );
+      await runAutonomousRestitutionAfterTerminal({
+        pilotId: input.pilotId,
+        projectId: input.projectId,
+        attemptId: row.id,
+        attachNoraCognitive: false,
+      });
     } catch {
       /* collection must not hide the confirmed stop */
     }
@@ -2370,6 +2388,15 @@ export async function reconcileCursorExecution(input: {
           projectId: input.projectId,
           attemptId: row.id,
         });
+        const { runAutonomousRestitutionAfterTerminal } = await import(
+          "./cursor-autonomous-restitution"
+        );
+        await runAutonomousRestitutionAfterTerminal({
+          pilotId: input.pilotId,
+          projectId: input.projectId,
+          attemptId: row.id,
+          attachNoraCognitive: false,
+        });
       } catch {
         /* collection must not break reconcile */
       }
@@ -2489,6 +2516,15 @@ export async function reconcileCursorExecution(input: {
           projectId: input.projectId,
           attemptId: row.id,
         });
+        const { runAutonomousRestitutionAfterTerminal } = await import(
+          "./cursor-autonomous-restitution"
+        );
+        await runAutonomousRestitutionAfterTerminal({
+          pilotId: input.pilotId,
+          projectId: input.projectId,
+          attemptId: row.id,
+          attachNoraCognitive: false,
+        });
       } catch {
         /* collection must not break reconcile */
       }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
index b28efabb..602c09d2 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
@@ -25,9 +25,10 @@ import {
   buildDeterministicDossierSynthesis,
   buildNoraCognitiveAnalysisPrompt,
   classifyAttachedNoraPayload,
-  qualifyCursorRealization,
   type CriterionEvaluation,
 } from "@/domains/proofs/cursor-qualify";
+import { qualifyFromStudioFeed, resolveStudioRestitutionAccess } from "@/domains/proofs/studio-qualification";
+import { assessRealizationDossier } from "./realization-dossier";
 import { mergeAttemptProjection } from "./attempt-observation";
 import { readConfinedWorkspaceFile } from "@/domains/proofs/d8-path-confine";
 import {
@@ -1060,8 +1061,10 @@ export async function runAutonomousRestitutionAfterTerminal(input: {
     criterionEvidence: evidence.criterionEvidence,
     assessments: cogAssessments.assessments,
   });
-  evidence.criterionEvidence = applied.criterionEvidence as typeof evidence.criterionEvidence;
   limits.push(...cogAssessments.limits, ...applied.limits);
+  if (cogAssessments.assessments.some((item) => item.judgment === "CONTRADICTS")) {
+    limits.push("COGNITIVE_CONTRADICTION_RECORDED_NON_CERTIFYING");
+  }
[blank-context]
   let handoff = (
     await db
@@ -1216,23 +1219,48 @@ export async function runAutonomousRestitutionAfterTerminal(input: {
   }
[blank-context]
   const gitRequired = Boolean(plan.gitScope?.required);
-  const q = qualifyCursorRealization({
+  const dossierVersion = (live.restitutionDossierVersion ?? 0) + 1;
+  const access = await resolveStudioRestitutionAccess({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    attemptId: row.id,
+  });
+  const assessed = assessRealizationDossier({
+    attemptId: row.id,
+    status: row.status,
+    contractId: plan.contractId,
+    contractVersion: plan.contractVersion,
+    contractFingerprint: plan.contractFingerprint,
+    qualificationPresent: Boolean(existingQual),
+    noraAnalysisPresent: Boolean(existingQual?.noraAnalysisMarkdown),
+    handoffIntegrityHash: access.handoff?.integrityHash ?? null,
+    manifest: access.contentAuthorized ? manifest : null,
+    live,
+  });
+  const q = qualifyFromStudioFeed({
     contractFingerprint: plan.contractFingerprint,
     acceptanceCriteria,
     expectedProofs,
     handoffStatus: handoff?.status ?? null,
-    reportMarkdown: (handoff?.reportMarkdown ?? reportMarkdown) || null,
-    manifest,
+    reportMarkdown: access.contentAuthorized
+      ? (handoff?.reportMarkdown ?? reportMarkdown) || null
+      : null,
+    manifest: access.contentAuthorized ? manifest : null,
     terminalStatus: live.terminalStatus ?? null,
-    // C22/C23 — product path builds evidence; never inject verified from campaign.
-    criterionEvidence: evidence.criterionEvidence,
+    criterionEvidence: access.contentAuthorized ? evidence.criterionEvidence : undefined,
     gitFacts,
     gitFactsVerified,
     gitRequired,
-  });
+    sourceContradiction:
+      assessed.contradictions.length > 0 ||
+      limits.includes("COGNITIVE_CONTRADICTION_RECORDED_NON_CERTIFYING"),
+    dossierVersion,
+    workSha: assessed.workSha,
+    handoffSha: assessed.handoffSha,
+    contentAuthorized: access.contentAuthorized,
+  }).qualification;
[blank-context]
   let qualificationId = existingQual?.id ?? null;
-  const dossierVersion = (live.restitutionDossierVersion ?? 0) + 1;
   if (!existingQual) {
     // C24 — atomic CAS + D8 insert in one transaction.
     const id = newId("rqual");
@@ -1490,6 +1518,7 @@ export async function runAutonomousRestitutionAfterTerminal(input: {
           and(
             eq(realizationQualifications.id, qualificationId!),
             sql`${realizationQualifications.noraAnalysisMarkdown} IS NULL`,
+            eq(realizationQualifications.updatedAt, existingQual.updatedAt),
           ),
         )
         .returning({ id: realizationQualifications.id });
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/cursor-qualify.ts b/projects/sfia-studio-next/web/src/domains/proofs/cursor-qualify.ts
index 171b054b..e0c54894 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/cursor-qualify.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/cursor-qualify.ts
@@ -72,7 +72,10 @@ export type CursorQualificationInput = {
    * Optional per-criterion evidence map: criterion text → paths/captures verified
    * by D8 tools (not Cursor declarations).
    */
-  criterionEvidence?: Record<string, { refs: string[]; verified: boolean }>;
+  criterionEvidence?: Record<
+    string,
+    { refs: string[]; verified: boolean; contradicted?: boolean }
+  >;
   /**
    * C24 reprise — when true, gitFactsVerified must be === true for conformity.
    * When false/undefined, gitFactsVerified null means N/A (not required).
@@ -122,6 +125,14 @@ function evaluateCriteria(input: CursorQualificationInput): CriterionEvaluation[
[blank-context]
   return criteria.map((criterion) => {
     const evidence = input.criterionEvidence?.[criterion];
+    if (evidence?.contradicted && evidence.refs.length > 0) {
+      return {
+        criterion,
+        status: "not_satisfied" as const,
+        evidenceRefs: evidence.refs,
+        note: "Preuve indépendante contraire à l'attendu",
+      };
+    }
     if (evidence?.verified && evidence.refs.length > 0) {
       return {
         criterion,
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
index d5d9c1a5..39278cc9 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
@@ -7,7 +7,7 @@
 import { createHash } from "node:crypto";
 import { and, eq } from "drizzle-orm";
 import { db } from "@/db/client";
-import { effectAttempts, realizationHandoffs } from "@/db/schema";
+import { effectAttempts } from "@/db/schema";
 import type { CursorExecutionPlan } from "@/domains/execution/types";
 import type { ToolSourceJournal } from "@/domains/conversation/tool-source-journal";
 import { recordToolSource } from "@/domains/conversation/tool-source-journal";
@@ -20,6 +20,7 @@ import {
   readConfinedWorkspaceFile,
   type ConfineDenyReason,
 } from "./d8-path-confine";
+import { resolveStudioRestitutionAccess, studioRepositoryGate } from "./studio-qualification";
[blank-context]
 const MAX_TEXT_CHARS = 24_000;
[blank-context]
@@ -141,13 +142,7 @@ export async function listRealizationEvidence(scope: D8EvidenceScope) {
     charge(scope, out);
     return out;
   }
-  const handoff = (
-    await db
-      .select()
-      .from(realizationHandoffs)
-      .where(eq(realizationHandoffs.attemptId, scope.attemptId))
-      .limit(1)
-  )[0];
+  const access = await resolveStudioRestitutionAccess(scope);
   const captures = listEvidenceCapturesForAttempt(scope.attemptId).filter(
     (c) => c.pilotId === scope.pilotId && c.projectId === scope.projectId,
   );
@@ -160,11 +155,16 @@ export async function listRealizationEvidence(scope: D8EvidenceScope) {
   const pieces = [
     {
       kind: "HANDOFF_REPORT",
-      id: handoff?.id ?? null,
-      status: handoff?.status ?? "MISSING",
-      integrityHash: handoff?.integrityHash ?? null,
-      reportChars: handoff?.reportMarkdown?.length ?? 0,
-      coverage: handoff ? ("FOUND" as const) : ("NOT_FOUND" as const),
+      id: access.handoff?.id ?? null,
+      status: access.reason === "ACCESS_NOT_CURRENT" ? "RESTRICTED" : access.handoff?.status ?? "MISSING",
+      integrityHash: access.contentAuthorized ? access.handoff?.integrityHash ?? null : null,
+      reportChars: access.contentAuthorized ? access.handoff?.reportMarkdown?.length ?? 0 : null,
+      coverage:
+        access.reason === "ACCESS_NOT_CURRENT"
+          ? ("DENIED" as const)
+          : access.handoff
+            ? ("FOUND" as const)
+            : ("NOT_FOUND" as const),
     },
     ...captures.map((c) => ({
       kind: "EVIDENCE_CAPTURE",
@@ -231,13 +231,24 @@ export async function readRealizationHandoffReport(scope: D8EvidenceScope) {
     charge(scope, out);
     return out;
   }
-  const handoff = (
-    await db
-      .select()
-      .from(realizationHandoffs)
-      .where(eq(realizationHandoffs.attemptId, scope.attemptId))
-      .limit(1)
-  )[0];
+  const access = await resolveStudioRestitutionAccess(scope);
+  if (access.reason === "ACCESS_NOT_CURRENT") {
+    const out = {
+      coverage: "DENIED" as const,
+      reason: "ACCESS_NOT_CURRENT",
+      handoffId: access.handoff?.id ?? null,
+      content: null,
+    };
+    journalD8(scope, {
+      tool: "read_realization_handoff_report",
+      ref: access.handoff?.id ?? scope.attemptId,
+      coverage: "DENIED",
+      notes: "current repository access refused",
+    });
+    charge(scope, out);
+    return out;
+  }
+  const handoff = access.handoff;
   if (!handoff?.reportMarkdown?.trim()) {
     const out = {
       coverage: "NOT_FOUND" as const,
@@ -340,6 +351,29 @@ export async function readAttemptWorkspaceFile(
     charge(scope, out);
     return out;
   }
+  const repository = plan.gitScope?.repositoryFullName ?? null;
+  if (repository) {
+    const gate = await studioRepositoryGate({
+      pilotId: scope.pilotId,
+      projectId: scope.projectId,
+      repositoryFullName: repository,
+    });
+    if (gate === "not_current") {
+      const out = {
+        coverage: "DENIED" as const,
+        reason: "ACCESS_NOT_CURRENT",
+        content: null,
+      };
+      journalD8(scope, {
+        tool: "read_attempt_workspace_file",
+        ref: relativePath || "(empty)",
+        coverage: "DENIED",
+        notes: "current repository access refused",
+      });
+      charge(scope, out);
+      return out;
+    }
+  }
   if (!plan.workspaceCwd?.trim()) {
     const out = {
       coverage: "DENIED" as const,
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts b/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
new file mode 100644
index 00000000..1a90a0af
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
@@ -0,0 +1,414 @@
+/**
+ * Shared Studio qualification feed.
+ * The explicit route and the post-collection path both call this owner.
+ * Nora is not required. A revoked repository does not leak stored piece content.
+ */
+import { createHash } from "node:crypto";
+import { and, eq, sql } from "drizzle-orm";
+import { db } from "@/db/client";
+import {
+  authorizedRepositories,
+  effectAttempts,
+  integrationAuthorizations,
+  projectGitLinks,
+  realizationHandoffs,
+  realizationQualifications,
+} from "@/db/schema";
+import { getRealizationHandoff } from "@/domains/execution/cursor-handoff";
+import { assessRealizationDossier } from "@/domains/execution/realization-dossier";
+import type { CursorExecutionPlan, CursorLiveProjection } from "@/domains/execution/types";
+import {
+  restrictIncomingContent,
+  type HandoffManifest,
+} from "@/domains/execution/handoff-integrity";
+import { HANDOFF_MAX_BYTES, MANIFEST_MAX_BYTES } from "@/domains/execution/restitution-format";
+import { StudioError } from "@/lib/http-errors";
+import {
+  qualifyCursorRealization,
+  type CursorQualificationInput,
+  type CursorQualificationResult,
+} from "./cursor-qualify";
+
+export type StudioRestitutionAccess = {
+  contentAuthorized: boolean;
+  reason: "MISSING" | "AUTHORIZED" | "LOCAL_NO_REMOTE" | "ACCESS_NOT_CURRENT";
+  repositoryDeclared: boolean;
+  handoff: {
+    id: string;
+    status: string;
+    integrityHash: string | null;
+    reportMarkdown: string | null;
+    manifest: HandoffManifest | null;
+  } | null;
+};
+
+function declaredRepository(plan: CursorExecutionPlan | null, live: CursorLiveProjection | null): string | null {
+  return (
+    plan?.gitScope?.repositoryFullName ??
+    live?.tripleRestitution?.handoff?.repository ??
+    live?.tripleRestitution?.productions?.repository ??
+    null
+  );
+}
+
+export async function studioRepositoryGate(input: {
+  pilotId: string;
+  projectId: string;
+  repositoryFullName: string | null;
+}): Promise<"authorized" | "not_governed" | "not_current"> {
+  if (!input.repositoryFullName) return "not_governed";
+  const rows = await db
+    .select({
+      linkStatus: projectGitLinks.status,
+      repoStatus: authorizedRepositories.status,
+      authStatus: integrationAuthorizations.status,
+    })
+    .from(projectGitLinks)
+    .innerJoin(authorizedRepositories, eq(projectGitLinks.repositoryId, authorizedRepositories.id))
+    .leftJoin(
+      integrationAuthorizations,
+      eq(authorizedRepositories.authorizationId, integrationAuthorizations.id),
+    )
+    .where(
+      and(
+        eq(projectGitLinks.projectId, input.projectId),
+        eq(projectGitLinks.pilotId, input.pilotId),
+        eq(authorizedRepositories.fullName, input.repositoryFullName),
+      ),
+    );
+  if (rows.length === 0) return "not_governed";
+  const current = rows.some(
+    (row) =>
+      row.linkStatus === "ATTACHED" &&
+      row.repoStatus === "ACTIVE" &&
+      row.authStatus === "CONNECTED",
+  );
+  return current ? "authorized" : "not_current";
+}
+
+export async function resolveStudioRestitutionAccess(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+}): Promise<StudioRestitutionAccess> {
+  const view = await getRealizationHandoff(input);
+  const attempt = (
+    await db
+      .select({ planJson: effectAttempts.planJson, resultJson: effectAttempts.resultJson })
+      .from(effectAttempts)
+      .where(
+        and(
+          eq(effectAttempts.id, input.attemptId),
+          eq(effectAttempts.projectId, input.projectId),
+          eq(effectAttempts.pilotId, input.pilotId),
+        ),
+      )
+      .limit(1)
+  )[0];
+  if (!attempt || !view.handoff) {
+    return {
+      contentAuthorized: false,
+      reason: "MISSING",
+      repositoryDeclared: false,
+      handoff: null,
+    };
+  }
+  let plan: CursorExecutionPlan | null = null;
+  let live: CursorLiveProjection | null = null;
+  try {
+    plan = JSON.parse(attempt.planJson || "{}") as CursorExecutionPlan;
+    live = JSON.parse(attempt.resultJson || "{}") as CursorLiveProjection;
+  } catch {
+    plan = null;
+    live = null;
+  }
+  const repository = declaredRepository(plan, live);
+  const gate = await studioRepositoryGate({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    repositoryFullName: repository,
+  });
+  if (gate === "authorized" || gate === "not_current") {
+    const allowed = gate === "authorized" && view.currentAccess === "authorized";
+    return {
+      contentAuthorized: allowed,
+      reason: allowed ? "AUTHORIZED" : "ACCESS_NOT_CURRENT",
+      repositoryDeclared: true,
+      handoff: {
+        id: view.handoff.id,
+        status: view.handoff.status,
+        integrityHash: allowed ? view.handoff.integrityHash : null,
+        reportMarkdown: allowed ? view.handoff.reportMarkdown : null,
+        manifest: allowed ? view.handoff.manifest : null,
+      },
+    };
+  }
+  const row = (
+    await db
+      .select()
+      .from(realizationHandoffs)
+      .where(
+        and(
+          eq(realizationHandoffs.id, view.handoff.id),
+          eq(realizationHandoffs.pilotId, input.pilotId),
+          eq(realizationHandoffs.projectId, input.projectId),
+        ),
+      )
+      .limit(1)
+  )[0];
+  const report = row?.reportMarkdown
+    ? restrictIncomingContent(row.reportMarkdown, HANDOFF_MAX_BYTES)
+    : null;
+  const manifestRaw = row?.manifestJson
+    ? restrictIncomingContent(row.manifestJson, MANIFEST_MAX_BYTES)
+    : null;
+  let manifest: HandoffManifest | null = null;
+  if (manifestRaw && !manifestRaw.restricted && !manifestRaw.tooLarge && manifestRaw.text) {
+    try {
+      manifest = JSON.parse(manifestRaw.text) as HandoffManifest;
+    } catch {
+      manifest = null;
+    }
+  }
+  return {
+    contentAuthorized: true,
+    reason: "LOCAL_NO_REMOTE",
+    repositoryDeclared: false,
+    handoff: {
+      id: view.handoff.id,
+      status: view.handoff.status,
+      integrityHash: row?.integrityHash ?? null,
+      reportMarkdown: report && !report.restricted && !report.tooLarge ? report.text : null,
+      manifest,
+    },
+  };
+}
+
+export type StudioQualificationFeed = {
+  contractFingerprint: string;
+  acceptanceCriteria?: string[];
+  expectedProofs?: string[];
+  handoffStatus: string | null;
+  reportMarkdown: string | null;
+  manifest: CursorQualificationInput["manifest"];
+  terminalStatus?: string | null;
+  criterionEvidence?: CursorQualificationInput["criterionEvidence"];
+  gitFacts?: CursorQualificationInput["gitFacts"];
+  gitFactsVerified?: boolean | null;
+  gitRequired?: boolean;
+  sourceContradiction?: boolean;
+  dossierVersion?: number | null;
+  workSha?: string | null;
+  handoffSha?: string | null;
+  contentAuthorized: boolean;
+};
+
+export function qualifyFromStudioFeed(feed: StudioQualificationFeed): {
+  qualification: CursorQualificationResult;
+  snapshotRef: string;
+} {
+  const report = feed.contentAuthorized ? feed.reportMarkdown : null;
+  const manifest = feed.contentAuthorized ? feed.manifest : null;
+  const snapshotRef = createHash("sha256")
+    .update(
+      JSON.stringify({
+        contractFingerprint: feed.contractFingerprint,
+        dossierVersion: feed.dossierVersion ?? null,
+        workSha: feed.workSha ?? null,
+        handoffSha: feed.handoffSha ?? null,
+        handoffStatus: feed.handoffStatus,
+        contentAuthorized: feed.contentAuthorized,
+        sourceContradiction: Boolean(feed.sourceContradiction),
+        criteria: feed.acceptanceCriteria ?? [],
+      }),
+    )
+    .digest("hex");
+  const qualification = qualifyCursorRealization({
+    contractFingerprint: feed.contractFingerprint,
+    acceptanceCriteria: feed.acceptanceCriteria,
+    expectedProofs: feed.expectedProofs,
+    handoffStatus: feed.handoffStatus,
+    reportMarkdown: report,
+    manifest,
+    terminalStatus: feed.terminalStatus,
+    criterionEvidence: feed.contentAuthorized ? feed.criterionEvidence : undefined,
+    gitFacts: feed.gitFacts,
+    gitFactsVerified: feed.gitFactsVerified,
+    gitRequired: feed.gitRequired,
+    sourceContradiction: feed.sourceContradiction,
+  });
+  qualification.limits.push(
+    `STUDIO_SNAPSHOT:${snapshotRef}`,
+    `DOSSIER_VERSION:${feed.dossierVersion ?? "none"}`,
+    `CONTRACT_FINGERPRINT:${feed.contractFingerprint}`,
+    feed.contentAuthorized ? "CONTENT_AUTHORIZED" : "CONTENT_RESTRICTED_CURRENT_ACCESS",
+  );
+  return { qualification, snapshotRef };
+}
+
+export function assessFeedDossier(input: {
+  attemptId: string;
+  status: string;
+  contractId?: string | null;
+  contractVersion?: number | null;
+  contractFingerprint?: string | null;
+  interventionId?: string | null;
+  qualificationPresent?: boolean;
+  noraAnalysisPresent?: boolean;
+  access: StudioRestitutionAccess;
+  live: Parameters<typeof assessRealizationDossier>[0]["live"];
+}) {
+  return assessRealizationDossier({
+    attemptId: input.attemptId,
+    status: input.status,
+    contractId: input.contractId,
+    contractVersion: input.contractVersion,
+    contractFingerprint: input.contractFingerprint,
+    interventionId: input.interventionId,
+    qualificationPresent: input.qualificationPresent,
+    noraAnalysisPresent: input.noraAnalysisPresent,
+    handoffIntegrityHash: input.access.contentAuthorized
+      ? input.access.handoff?.integrityHash ?? null
+      : null,
+    manifest: input.access.contentAuthorized ? input.access.handoff?.manifest ?? null : null,
+    live: input.live,
+  });
+}
+
+export function presentStoredQualification(input: {
+  rubricsJson: string;
+  noraAnalysisMarkdown: string | null;
+  historyJson: string;
+  limitsJson: string;
+  contentAuthorized: boolean;
+}) {
+  const parsedRubrics = JSON.parse(input.rubricsJson || "[]") as unknown;
+  const rubrics = (Array.isArray(parsedRubrics) ? parsedRubrics : []) as Array<{
+    key?: string;
+    title?: string;
+    content?: string;
+    coverage?: string;
+  }>;
+  let history: Array<Record<string, unknown>> = [];
+  try {
+    const parsed = JSON.parse(input.historyJson || "[]") as unknown;
+    history = Array.isArray(parsed) ? (parsed as Array<Record<string, unknown>>) : [];
+  } catch {
+    history = [];
+  }
+  const limits = JSON.parse(input.limitsJson || "[]") as string[];
+  if (input.contentAuthorized) {
+    return {
+      contentAccess: "authorized" as const,
+      rubrics,
+      noraAnalysisMarkdown: input.noraAnalysisMarkdown,
+      history,
+      limits,
+    };
+  }
+  return {
+    contentAccess: "restricted" as const,
+    rubrics: rubrics.map((rubric) => ({
+      ...rubric,
+      content: "Contenu non consultable : l'autorisation courante ne couvre plus la pièce source.",
+      coverage: "UNKNOWN",
+    })),
+    noraAnalysisMarkdown: null,
+    history: history.map((entry) => ({
+      at: entry.at ?? null,
+      verdict: entry.verdict ?? null,
+      requalifyReason: entry.requalifyReason ?? null,
+      noraAnalysisKind: entry.noraAnalysisKind ?? null,
+      content: null,
+    })),
+    limits: [...limits, "CONTENT_RESTRICTED_CURRENT_ACCESS"],
+  };
+}
+
+export async function commitStudioRequalification(input: {
+  qualificationId: string;
+  expectedUpdatedAt?: string | null;
+  reason: string;
+  proofKind: string;
+  proofRef: string;
+  result: CursorQualificationResult;
+  handoffId: string | null;
+  handoffIntegrityHash: string | null;
+  snapshotRef: string;
+  now: Date;
+}) {
+  return db.transaction(async (tx) => {
+    await tx.execute(
+      sql`select id from realization_qualifications where id = ${input.qualificationId} for update`,
+    );
+    const locked = (
+      await tx
+        .select()
+        .from(realizationQualifications)
+        .where(eq(realizationQualifications.id, input.qualificationId))
+        .limit(1)
+    )[0];
+    if (!locked) throw new StudioError("NOT_FOUND", "Qualification introuvable");
+    if (
+      input.expectedUpdatedAt &&
+      locked.updatedAt.toISOString() !== input.expectedUpdatedAt
+    ) {
+      throw new StudioError("CONFLICT", "REQUALIFY_VERSION_CONFLICT — relire puis réessayer", {
+        exposeMessage: true,
+      });
+    }
+    if (input.handoffId) {
+      const current = (
+        await tx
+          .select({ integrityHash: realizationHandoffs.integrityHash })
+          .from(realizationHandoffs)
+          .where(eq(realizationHandoffs.id, input.handoffId))
+          .limit(1)
+      )[0];
+      if ((current?.integrityHash ?? null) !== (input.handoffIntegrityHash ?? null)) {
+        throw new StudioError("CONFLICT", "QUALIFICATION_INPUT_CHANGED", { exposeMessage: true });
+      }
+    }
+    let history: unknown[] = [];
+    try {
+      history = JSON.parse(locked.historyJson || "[]") as unknown[];
+    } catch {
+      history = [];
+    }
+    if (!Array.isArray(history)) history = [];
+    history.push({
+      at: locked.updatedAt.toISOString(),
+      verdict: locked.verdict,
+      rubrics: JSON.parse(locked.rubricsJson || "[]"),
+      limits: JSON.parse(locked.limitsJson || "[]"),
+      noraAnalysisMarkdown: locked.noraAnalysisMarkdown,
+      noraAnalysisAt: locked.noraAnalysisAt?.toISOString() ?? null,
+      snapshotRef: input.snapshotRef,
+      supersededAt: input.now.toISOString(),
+      requalifyReason: input.reason,
+      newProofRef: input.proofRef,
+      proofKind: input.proofKind,
+      handoffId: input.handoffId ?? locked.handoffId,
+    });
+    await tx
+      .update(realizationQualifications)
+      .set({
+        handoffId: input.handoffId ?? locked.handoffId,
+        status: "REQUALIFIED",
+        rubricsJson: JSON.stringify(input.result.rubrics),
+        verdict: input.result.verdict,
+        limitsJson: JSON.stringify([
+          ...input.result.limits,
+          `REQUALIFIED_AT:${input.now.toISOString()}`,
+          `PREVIOUS_VERDICT:${locked.verdict}`,
+          `PROOF_VERIFIED:${input.proofKind}`,
+          `NEW_PROOF_REF:${input.proofRef}`,
+          `STUDIO_SNAPSHOT:${input.snapshotRef}`,
+        ]),
+        historyJson: JSON.stringify(history),
+        updatedAt: input.now,
+      })
+      .where(eq(realizationQualifications.id, locked.id));
+    return { previousVerdict: locked.verdict, history, qualificationId: locked.id };
+  });
+}
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c21-autonomous-restitution.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c21-autonomous-restitution.pg.test.ts
index 6b6598b3..0c03d7e2 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c21-autonomous-restitution.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c21-autonomous-restitution.pg.test.ts
@@ -213,17 +213,18 @@ describe("C21 autonomous restitution (SCRIPTED / PostgreSQL)", () => {
         .where(eq(realizationQualifications.attemptId, prep.attemptId))
         .limit(1)
     )[0];
-    expect(qualBeforeHistorical).toBeFalsy();
+    expect(qualBeforeHistorical?.verdict).toBeTruthy();
[blank-context]
     const { runAutonomousRestitutionAfterTerminal } = await import(
       "@/domains/execution/cursor-autonomous-restitution"
     );
-    await runAutonomousRestitutionAfterTerminal({
+    const again = await runAutonomousRestitutionAfterTerminal({
       pilotId: seed.pilotId,
       projectId: seed.projectId,
       attemptId: prep.attemptId,
       attachNoraCognitive: false,
     });
+    expect(again.ran).toBe(false);
[blank-context]
     const handoff = (
       await db
@@ -293,7 +294,7 @@ describe("C21 autonomous restitution (SCRIPTED / PostgreSQL)", () => {
       attemptId: prep.attemptId,
       attachNoraCognitive: false,
     });
-    expect(first.ran).toBe(true);
+    expect(first.qualificationId ?? first.ran).toBeTruthy();
     const again = await runAutonomousRestitutionAfterTerminal({
       pilotId: seed.pilotId,
       projectId: seed.projectId,
diff --git a/projects/sfia-studio-next/web/tests/integration/studio-qualification-rights.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/studio-qualification-rights.pg.test.ts
new file mode 100644
index 00000000..274bd567
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/studio-qualification-rights.pg.test.ts
@@ -0,0 +1,228 @@
+/**
+ * Studio qualification rights and requalification.
+ * Calls the product owners, not a copied transaction.
+ */
+import { afterAll, beforeAll, describe, expect, it } from "vitest";
+import { eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import {
+  authorizedRepositories,
+  effectAttempts,
+  integrationAuthorizations,
+  pilots,
+  projectGitLinks,
+  projects,
+  realizationHandoffs,
+  realizationInterventions,
+  realizationQualifications,
+  technicalContracts,
+} from "@/db/schema";
+import { newId } from "@/lib/ids";
+import { readRealizationHandoffReport } from "@/domains/proofs/d8-evidence-read";
+import {
+  commitStudioRequalification,
+  qualifyFromStudioFeed,
+} from "@/domains/proofs/studio-qualification";
+import { StudioError } from "@/lib/http-errors";
+
+const hasDb = Boolean(process.env.DATABASE_URL);
+
+describe.skipIf(!hasDb)("Studio qualification rights (PostgreSQL)", () => {
+  const pilotId = newId("pilot");
+  const otherPilotId = newId("pilot");
+  const projectId = newId("proj");
+  const attemptId = newId("efx");
+  const interventionId = newId("riv");
+  const contractId = newId("tctr");
+  const handoffId = newId("rhf");
+  const qualId = newId("rqual");
+  const authorizationId = newId("auth");
+  const repositoryId = newId("repo");
+  const linkId = newId("link");
+
+  beforeAll(async () => {
+    const now = new Date();
+    await db.insert(pilots).values([
+      { id: pilotId, githubUserId: `dev-a-${pilotId.slice(-6)}`, displayName: "Owner" },
+      { id: otherPilotId, githubUserId: `dev-b-${otherPilotId.slice(-6)}`, displayName: "Other" },
+    ]);
+    await db.insert(projects).values({ id: projectId, ownerPilotId: pilotId, name: "Rights" });
+    await db.insert(realizationInterventions).values({
+      id: interventionId,
+      projectId,
+      ownerPilotId: pilotId,
+      title: "Rights",
+      objective: "qualification rights",
+    });
+    await db.insert(technicalContracts).values({
+      id: contractId,
+      projectId,
+      pilotId,
+      interventionId,
+      contractKey: "rights",
+      version: 1,
+      fingerprint: "fp-rights",
+      status: "READY",
+      instructionText: "local",
+      createdAt: now,
+      updatedAt: now,
+    });
+    await db.insert(effectAttempts).values({
+      id: attemptId,
+      pilotId,
+      projectId,
+      kind: "CURSOR_EXECUTION",
+      status: "COMPLETED",
+      correlationKey: `rights-${attemptId}`,
+      fingerprint: "fp-rights",
+      planJson: JSON.stringify({
+        contractId,
+        contractFingerprint: "fp-rights",
+        gitScope: { repositoryFullName: "example/detached", required: false },
+      }),
+      resultJson: JSON.stringify({
+        terminalStatus: "finished",
+        tripleRestitution: { handoff: { repository: "example/detached" } },
+      }),
+      createdAt: now,
+      updatedAt: now,
+    });
+    await db.insert(integrationAuthorizations).values({
+      id: authorizationId,
+      pilotId,
+      provider: "github",
+      status: "REVOKED",
+    });
+    await db.insert(authorizedRepositories).values({
+      id: repositoryId,
+      pilotId,
+      authorizationId,
+      owner: "example",
+      name: "detached",
+      fullName: "example/detached",
+      status: "REMOVED",
+    });
+    await db.insert(projectGitLinks).values({
+      id: linkId,
+      projectId,
+      pilotId,
+      repositoryId,
+      status: "DETACHED",
+    });
+    await db.insert(realizationHandoffs).values({
+      id: handoffId,
+      attemptId,
+      projectId,
+      pilotId,
+      contractId,
+      contractVersion: 1,
+      contractFingerprint: "fp-rights",
+      status: "RECEIVED",
+      reportMarkdown: "secret report body",
+      manifestJson: JSON.stringify({ filesCreated: ["secret.ts"] }),
+      integrityHash: "hash-rights",
+      createdAt: now,
+      updatedAt: now,
+    });
+    await db.insert(realizationQualifications).values({
+      id: qualId,
+      attemptId,
+      handoffId,
+      projectId,
+      pilotId,
+      status: "RECORDED",
+      rubricsJson: JSON.stringify([{ key: "resume", content: "secret report body" }]),
+      verdict: "PARTIAL",
+      noraAnalysisMarkdown: "avis historique secret",
+      limitsJson: "[]",
+      historyJson: "[]",
+      createdAt: now,
+      updatedAt: now,
+    });
+  });
+
+  afterAll(async () => {
+    await db.delete(realizationQualifications).where(eq(realizationQualifications.id, qualId));
+    await db.delete(realizationHandoffs).where(eq(realizationHandoffs.id, handoffId));
+    await db.delete(effectAttempts).where(eq(effectAttempts.id, attemptId));
+    await db.delete(technicalContracts).where(eq(technicalContracts.id, contractId));
+    await db.delete(realizationInterventions).where(eq(realizationInterventions.id, interventionId));
+    await db.delete(projectGitLinks).where(eq(projectGitLinks.id, linkId));
+    await db.delete(authorizedRepositories).where(eq(authorizedRepositories.id, repositoryId));
+    await db.delete(integrationAuthorizations).where(eq(integrationAuthorizations.id, authorizationId));
+    await db.delete(projects).where(eq(projects.id, projectId));
+    await db.delete(pilots).where(eq(pilots.id, pilotId));
+    await db.delete(pilots).where(eq(pilots.id, otherPilotId));
+  });
+
+  it("refuses the handoff report when the declared repository is not authorized", async () => {
+    const owner = await readRealizationHandoffReport({
+      pilotId,
+      projectId,
+      attemptId,
+      budget: { remainingCalls: 4, remainingChars: 10_000 },
+    });
+    expect(owner.coverage).toBe("DENIED");
+    expect("reason" in owner ? owner.reason : null).toBe("ACCESS_NOT_CURRENT");
+    expect(owner.content).toBeNull();
+    const other = await readRealizationHandoffReport({
+      pilotId: otherPilotId,
+      projectId,
+      attemptId,
+      budget: { remainingCalls: 4, remainingChars: 10_000 },
+    });
+    expect(other.coverage).toBe("DENIED");
+    expect(other.content).toBeNull();
+  });
+
+  it("refuses a stale requalification and keeps the previous opinion", async () => {
+    const row = (
+      await db.select().from(realizationQualifications).where(eq(realizationQualifications.id, qualId)).limit(1)
+    )[0]!;
+    const next = qualifyFromStudioFeed({
+      contractFingerprint: "fp-rights",
+      acceptanceCriteria: ["critère"],
+      handoffStatus: "RECEIVED",
+      reportMarkdown: "nouveau",
+      manifest: { filesObserved: ["a.ts"] },
+      terminalStatus: "finished",
+      contentAuthorized: true,
+      dossierVersion: 2,
+    });
+    const first = await commitStudioRequalification({
+      qualificationId: qualId,
+      expectedUpdatedAt: row.updatedAt.toISOString(),
+      reason: "nouvelle preuve isolée",
+      proofKind: "capture",
+      proofRef: "cap-1",
+      result: next.qualification,
+      handoffId,
+      handoffIntegrityHash: "hash-rights",
+      snapshotRef: next.snapshotRef,
+      now: new Date(),
+    });
+    expect(first.previousVerdict).toBe("PARTIAL");
+    await expect(
+      commitStudioRequalification({
+        qualificationId: qualId,
+        expectedUpdatedAt: row.updatedAt.toISOString(),
+        reason: "écriture obsolète",
+        proofKind: "capture",
+        proofRef: "cap-stale",
+        result: next.qualification,
+        handoffId,
+        handoffIntegrityHash: "hash-rights",
+        snapshotRef: next.snapshotRef,
+        now: new Date(),
+      }),
+    ).rejects.toBeInstanceOf(StudioError);
+    const stored = (
+      await db.select().from(realizationQualifications).where(eq(realizationQualifications.id, qualId)).limit(1)
+    )[0]!;
+    const history = JSON.parse(stored.historyJson) as Array<{ verdict: string; noraAnalysisMarkdown: string }>;
+    expect(history).toHaveLength(1);
+    expect(history[0]?.verdict).toBe("PARTIAL");
+    expect(history[0]?.noraAnalysisMarkdown).toBe("avis historique secret");
+    expect(stored.verdict).toBe(next.qualification.verdict);
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-cursor-qualify.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-cursor-qualify.test.ts
index 26bcbaa0..9f1f4a8b 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-cursor-qualify.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-cursor-qualify.test.ts
@@ -120,4 +120,38 @@ describe("ML5 G — D8 cursor qualification", () => {
     expect(q.conformityProven).toBe(false);
     expect(q.verdict).not.toBe("CONFORMING");
   });
+
+  it("keeps a declared test declared when no captured proof exists", () => {
+    const q = qualifyCursorRealization({
+      contractFingerprint: "fp-declared",
+      acceptanceCriteria: ["les tests passent"],
+      handoffStatus: "RECEIVED",
+      reportMarkdown: "les tests passent\nPASS",
+      manifest: { testsDeclared: ["unit"], testsCaptured: [] },
+      terminalStatus: "finished",
+    });
+    expect(q.criteria[0]?.status).toBe("declared");
+    expect(q.testsPass).toBe(false);
+    expect(q.conformityProven).toBe(false);
+  });
+
+  it("marks a contradicted criterion as not satisfied", () => {
+    const q = qualifyCursorRealization({
+      contractFingerprint: "fp-gap",
+      acceptanceCriteria: ["le fichier contient la fonction demandée"],
+      handoffStatus: "RECEIVED",
+      reportMarkdown: "# Rapport",
+      manifest: { filesObserved: ["src/widget.ts"] },
+      criterionEvidence: {
+        "le fichier contient la fonction demandée": {
+          refs: ["src/widget.ts"],
+          verified: false,
+          contradicted: true,
+        },
+      },
+      terminalStatus: "finished",
+    });
+    expect(q.criteria[0]?.status).toBe("not_satisfied");
+    expect(q.verdict).toBe("NON_CONFORMING");
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/studio-qualification-feed.test.ts b/projects/sfia-studio-next/web/tests/unit/studio-qualification-feed.test.ts
new file mode 100644
index 00000000..f62ebf39
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/studio-qualification-feed.test.ts
@@ -0,0 +1,42 @@
+import { describe, expect, it } from "vitest";
+import { qualifyFromStudioFeed } from "../../src/domains/proofs/studio-qualification";
+
+const feed = {
+  contractFingerprint: "fp-shared",
+  acceptanceCriteria: ["fonction add"],
+  handoffStatus: "RECEIVED",
+  reportMarkdown: "# Rapport\nfonction add",
+  manifest: {
+    filesCreated: ["src/add.ts"],
+    filesObserved: ["src/add.ts"],
+    testsDeclared: ["add"],
+    testsCaptured: ["add"],
+    gaps: [],
+  },
+  criterionEvidence: { "fonction add": { refs: ["src/add.ts"], verified: true } },
+  terminalStatus: "finished",
+  dossierVersion: 2,
+  workSha: "abc",
+  handoffSha: "def",
+  contentAuthorized: true,
+};
+
+describe("shared Studio qualification feed", () => {
+  it("gives the same verdict to two callers of the same feed", () => {
+    const explicit = qualifyFromStudioFeed(feed);
+    const collected = qualifyFromStudioFeed(feed);
+    expect(explicit.qualification.verdict).toBe(collected.qualification.verdict);
+    expect(explicit.qualification.conformityProven).toBe(true);
+    expect(explicit.snapshotRef).toBe(collected.snapshotRef);
+  });
+
+  it("does not use the report when current access is refused", () => {
+    const refused = qualifyFromStudioFeed({ ...feed, contentAuthorized: false });
+    expect(refused.qualification.conformityProven).toBe(false);
+    expect(refused.qualification.verdict).toBe("INDETERMINATE");
+    expect(refused.qualification.limits.join("\n")).toMatch(/CONTENT_RESTRICTED_CURRENT_ACCESS/);
+    expect(refused.qualification.rubrics.find((item) => item.key === "resume")?.content).toBe(
+      "Rapport manquant",
+    );
+  });
+});
```
