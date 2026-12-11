# Review Pack FULL — livraison RECETTE de la continuité contractuelle

Cycle 7. Profil Standard. Date : 11/12/2026, 16:40 Europe/Paris.

Verdict : CONTRACT CONTINUITY — RECETTE DELIVERED WITH RESERVES.

Pack mono-cycle. Les anciens packs ne sont pas recopiés. RECETTE sert le correctif. Aucun dispatch.

## Git Truth

Initial : HEAD `6f41a699beec97342330414f1a135bd6a66a2860`, arbre web `950a2ad125f5536cfd2247e6a67dac162d5a815a`, base main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Huit commits d'avance, zéro retard, 33 fichiers. RECETTE servait `2aada527`, BUILD_ID `aIIdLpVuseL4pscFzyZ0Y`, processus 34351.

Candidat servi : `0292433622c2609fbbbdab8408e0cb5f4de4285d`. Arbre web `0f5b0664be4f66179ab8ed24d609c23b37cef604`. Lien : https://github.com/mcleland147/sfia-workspace/commit/0292433622c2609fbbbdab8408e0cb5f4de4285d

HEAD documentaire : `3f9ab72fae38fd5912d600f71fb3692f168b58f8`. Son arbre web est identique à celui du candidat servi. Lien : https://github.com/mcleland147/sfia-workspace/commit/3f9ab72fae38fd5912d600f71fb3692f168b58f8

## Contrôles complémentaires

Propagation : `continuityRefsForContractBridge` est la fonction appelée par le service de conversation. Pour `same_intervention`, elle renvoie l'intervention nommée et des origines nulles. Le bridge lit ensuite les origines sur la production canonique, sans en faire une filiation corrective.

Contradiction dans un même projet, prouvée en PostgreSQL :

- clé du contrat de A et intervention B : aucune écriture ;
- contrat d'origine de A et intervention B : aucune écriture ;
- tentative dont le contrat est en A et intervention B : aucune écriture ;
- origines et intervention toutes en A : V1 DRAFT dans A, base `procura/approval-eligibility-v1`, empreinte historique intacte.

La suite d'autorité passe : 10/10. Les 31 tests du cycle précédent ne sont pas rejoués. C4 reste réservé à N07.

## Diff du correctif servi

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index 2d869bdb..2872dbd6 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -22,6 +22,74 @@ import {
 import { appendActivityEvent } from "./activity-projection";
 import type { NoraTurnQualification } from "./semantic-qualification";

+/**
+ * What the conversation service may copy onto the bridge.
+ * A same-intervention production keeps its stated intervention and does not
+ * become a corrective filiation because an origin was also named.
+ */
+export function continuityRefsForContractBridge(input: {
+  operation: string | null;
+  productionInterventionId?: string | null;
+  filiated: boolean;
+  continuityInterventionId?: string | null;
+  continuityContractId?: string | null;
+  continuityAttemptId?: string | null;
+}): {
+  interventionId: string | null;
+  originContractId: string | null;
+  originAttemptId: string | null;
+} {
+  if (input.operation === "same_intervention") {
+    return {
+      interventionId: input.productionInterventionId ?? null,
+      originContractId: null,
+      originAttemptId: null,
+    };
+  }
+  if (input.filiated) {
+    return {
+      interventionId: input.continuityInterventionId ?? null,
+      originContractId: input.continuityContractId ?? null,
+      originAttemptId: input.continuityAttemptId ?? null,
+    };
+  }
+  return { interventionId: null, originContractId: null, originAttemptId: null };
+}
+
+async function ownedContractIntervention(
+  pilotId: string,
+  projectId: string,
+  contractId: string,
+): Promise<string | "missing"> {
+  const { getTechnicalContract } = await import("@/domains/execution/technical-contract");
+  try {
+    const found = await getTechnicalContract({ pilotId, projectId, contractId });
+    return found.interventionId ?? "missing";
+  } catch {
+    return "missing";
+  }
+}
+
+async function ownedAttemptIntervention(
+  pilotId: string,
+  projectId: string,
+  attemptId: string,
+): Promise<string | "missing"> {
+  const { db } = await import("@/db/client");
+  const { effectAttempts } = await import("@/db/schema");
+  const { eq } = await import("drizzle-orm");
+  const row = (await db.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1))[0];
+  if (!row || row.pilotId !== pilotId || row.projectId !== projectId) return "missing";
+  let contractId: string | null = null;
+  try {
+    contractId = (JSON.parse(row.planJson || "{}") as { contractId?: string }).contractId ?? null;
+  } catch {
+    return "missing";
+  }
+  if (!contractId) return "missing";
+  return ownedContractIntervention(pilotId, projectId, contractId);
+}
+
 /** C14 — semantic prepare signal from structured qualification (not user-text regex). */
 export function semanticWantsCursorContractPrepare(
   qualification: NoraTurnQualification | null | undefined,
@@ -650,20 +718,50 @@ export async function bridgeNoraTurnToContractPreparation(
     };
   }
   const statedIntervention = input.interventionId ?? canonical.interventionId ?? null;
-  if (
-    operation === "same_intervention" &&
-    statedIntervention &&
-    resolved.interventionId &&
-    statedIntervention !== resolved.interventionId
-  ) {
-    return {
-      intentDetected,
-      correctiveIntent,
-      investigation: null,
-      prepared: null,
-      blockedReason: "Références incompatibles — aucune création",
-      cursorRedispatch: false,
-    };
+  if (operation === "same_intervention") {
+    const determinants = new Set<string>();
+    if (statedIntervention) determinants.add(statedIntervention);
+    if (resolved.interventionId) determinants.add(resolved.interventionId);
+    const originContractId = canonical.originContractId ?? null;
+    if (originContractId) {
+      const found = await ownedContractIntervention(input.pilotId, input.projectId, originContractId);
+      if (found === "missing") {
+        return {
+          intentDetected,
+          correctiveIntent,
+          investigation: null,
+          prepared: null,
+          blockedReason: "Contrat d'origine introuvable dans ce projet — aucune création",
+          cursorRedispatch: false,
+        };
+      }
+      determinants.add(found);
+    }
+    const originAttemptId = canonical.originAttemptId ?? null;
+    if (originAttemptId) {
+      const found = await ownedAttemptIntervention(input.pilotId, input.projectId, originAttemptId);
+      if (found === "missing") {
+        return {
+          intentDetected,
+          correctiveIntent,
+          investigation: null,
+          prepared: null,
+          blockedReason: "Tentative d'origine introuvable — aucune création",
+          cursorRedispatch: false,
+        };
+      }
+      determinants.add(found);
+    }
+    if (determinants.size > 1) {
+      return {
+        intentDetected,
+        correctiveIntent,
+        investigation: null,
+        prepared: null,
+        blockedReason: "Références incompatibles — aucune création",
+        cursorRedispatch: false,
+      };
+    }
   }
   if (operation === "same_intervention" && !statedIntervention && !resolved.interventionId) {
     return {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 57882c52..836f53ea 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -2177,6 +2177,7 @@ export async function postUserMessageAndNora(
             });
           }
           if (wantsPrepare) {
+            const { continuityRefsForContractBridge } = await import("./nora-contract-bridge");
             const observedSources = Array.isArray(reply.observedToolSources)
               ? reply.observedToolSources
               : [];
@@ -2213,14 +2214,14 @@ export async function postUserMessageAndNora(
               acceptanceCriteria: structuredCriteria,
               realizationOperation: filiated ? "corrective" : corrective ? null : operation,
               contractKey: production?.contractKey ?? null,
-              originContractId: filiated && continuity ? continuity.contractId : null,
-              originAttemptId: filiated && continuity ? continuity.attemptId : null,
-              interventionId:
-                operation === "same_intervention"
-                  ? (production?.interventionId ?? null)
-                  : filiated && continuity
-                    ? continuity.interventionId
-                    : null,
+              ...continuityRefsForContractBridge({
+                operation,
+                productionInterventionId: production?.interventionId ?? null,
+                filiated,
+                continuityInterventionId: continuity?.interventionId ?? null,
+                continuityContractId: continuity?.contractId ?? null,
+                continuityAttemptId: continuity?.attemptId ?? null,
+              }),
               title: production?.title ?? null,
               realizationSources: production?.realizationSources ?? null,
               willDo: production?.willDo ?? null,
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
index 358ad9a3..a0134798 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
@@ -13,7 +13,7 @@ import { eq, sql } from "drizzle-orm";
 import { db } from "@/db/client";
 import { cognitiveWorks, effectAttempts, realizationInterventions, technicalContracts } from "@/db/schema";
 import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
-import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
+import { bridgeNoraTurnToContractPreparation, continuityRefsForContractBridge } from "@/domains/conversation/nora-contract-bridge";
 import { loadInvestigationSnapshot } from "@/domains/conversation/investigation-persistence";
 import {
   authorizeCursorExecution,
@@ -267,7 +267,6 @@ describe("PostgreSQL contract confirmation, authority and attachment", () => {
         expectedResult: "Une comparaison locale",
         interventionId: first.interventionId ?? undefined,
         originContractId: first.contractId,
-        originAttemptId: "efx_historical",
         gitNeed: "required",
         gitEffect: "mutate",
         repositoryFullName: "mcleland147/chantiers360",
@@ -351,6 +350,139 @@ describe("PostgreSQL contract confirmation, authority and attachment", () => {
     expect(stillClosed[0]?.status).toBe("CLOSED");
   });

+  it("refuses contradictory attachments inside one project and keeps a coherent origin", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation("same-project");
+    const first = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("Intervention A"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const mission = await turn(seeded, {
+      realizationOperation: "new_mission",
+      mission: "Intervention B distincte",
+      willDo: "Intervention B distincte",
+    });
+    const missionRow = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: mission.prepared!.contractId,
+    });
+    expect(missionRow.interventionId).not.toBe(first.interventionId);
+    const refs = continuityRefsForContractBridge({
+      operation: "same_intervention",
+      productionInterventionId: first.interventionId,
+      filiated: false,
+      continuityContractId: first.contractId,
+      continuityAttemptId: "efx_should_not_pass",
+    });
+    expect(refs).toEqual({
+      interventionId: first.interventionId,
+      originContractId: null,
+      originAttemptId: null,
+    });
+    const before = await listTechnicalContracts({ pilotId: seeded.pilotId, projectId: seeded.projectId });
+
+    const byKey = await turn(seeded, {
+      realizationOperation: "same_intervention",
+      contractKey: first.contractKey,
+      interventionId: missionRow.interventionId,
+    });
+    expect(byKey.prepared).toBeNull();
+    expect(byKey.blockedReason).toMatch(/incompatibles/);
+
+    const byOrigin = await turn(seeded, {
+      realizationOperation: "same_intervention",
+      interventionId: missionRow.interventionId,
+      canonicalProduction: canonicalContractProduction({
+        productionInstruction: "Préparer une réalisation distincte sans lancer les travaux.",
+        acceptanceCriteria: ["le contrat reste un brouillon"],
+        desiredOutcome: "Un brouillon distinct",
+        realizationOperation: "same_intervention",
+        mission: "Nouvelle réalisation cohérente",
+        willDo: "Réutiliser le composant existant",
+        expectedResult: "Un brouillon distinct",
+        interventionId: missionRow.interventionId ?? undefined,
+        originContractId: first.contractId,
+      }),
+    });
+    expect(byOrigin.prepared).toBeNull();
+    expect(byOrigin.blockedReason).toMatch(/incompatibles/);
+
+    const attemptId = newId("efx");
+    await db.insert(effectAttempts).values({
+      id: attemptId,
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      kind: "CURSOR_EXECUTION",
+      status: "COMPLETED",
+      correlationKey: newId("corr"),
+      fingerprint: "fp-continuity",
+      planJson: JSON.stringify({ contractId: first.contractId }),
+      resultJson: "{}",
+    });
+    const byAttempt = await turn(seeded, {
+      realizationOperation: "same_intervention",
+      interventionId: missionRow.interventionId,
+      canonicalProduction: canonicalContractProduction({
+        productionInstruction: "Préparer une réalisation distincte sans lancer les travaux.",
+        acceptanceCriteria: ["le contrat reste un brouillon"],
+        desiredOutcome: "Un brouillon distinct",
+        realizationOperation: "same_intervention",
+        mission: "Nouvelle réalisation cohérente",
+        willDo: "Réutiliser le composant existant",
+        expectedResult: "Un brouillon distinct",
+        interventionId: missionRow.interventionId ?? undefined,
+        originAttemptId: attemptId,
+      }),
+    });
+    expect(byAttempt.prepared).toBeNull();
+    expect(byAttempt.blockedReason).toMatch(/incompatibles/);
+
+    const coherent = await turn(seeded, {
+      realizationOperation: "same_intervention",
+      interventionId: first.interventionId,
+      canonicalProduction: canonicalContractProduction({
+        productionInstruction: "Préparer une réalisation distincte sans lancer les travaux.",
+        acceptanceCriteria: ["le contrat reste un brouillon"],
+        desiredOutcome: "Un brouillon distinct",
+        realizationOperation: "same_intervention",
+        mission: "Nouvelle réalisation cohérente",
+        willDo: "Réutiliser le composant existant",
+        expectedResult: "Un brouillon distinct",
+        interventionId: first.interventionId ?? undefined,
+        originContractId: first.contractId,
+        originAttemptId: attemptId,
+        gitNeed: "required",
+        gitEffect: "mutate",
+        repositoryFullName: "mcleland147/chantiers360",
+        baseRef: "procura/approval-eligibility-v1",
+        branchChoice: "delegated",
+        publicationOps: ["create_branch", "commit", "push"],
+      }),
+    });
+    expect(coherent.blockedReason).toBeNull();
+    expect(coherent.prepared?.version).toBe(1);
+    const coherentRow = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: coherent.prepared!.contractId,
+    });
+    expect(coherentRow.interventionId).toBe(first.interventionId);
+    expect(coherentRow.body.gitScope?.baseRef).toBe("procura/approval-eligibility-v1");
+    const historical = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: first.contractId,
+    });
+    expect(historical.fingerprint).toBe(first.fingerprint);
+    const after = await listTechnicalContracts({ pilotId: seeded.pilotId, projectId: seeded.projectId });
+    expect(after).toHaveLength(before.length + 1);
+  });
+
   it("requires a confirmation of the exact contract before a later revision can be READY", async () => {
     const seeded = await seedPilotProjectWithCognitiveFiliation();
     const draft = await createTechnicalContract({

```

## Diff documentaire post-livraison

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index 1d2a52c4..e97c9776 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -455,3 +455,21 @@ Preuve PostgreSQL : nouveau contrat V1 DRAFT dans l'intervention identifiée, ma
 CA01 n'est pas un PASS LIVE. CA02 reste à inspecter sur le contrat réel après livraison. S2 n'est pas autorisé. RECETTE n'est pas basculée.

 **Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; S1 CONTRACT CONTINUITY FAILURE OBSERVED ; CA01 NOT SATISFIED ON THE CURRENT REAL SCENARIO ; CA02 LIVE CONTRACT VERIFICATION PENDING ; NEW S2 NOT AUTHORIZED ; N07 DEFERRED ; N08 NOT RUN ; NO RECETTE SWITCHOVER ; NO NEW REAL DISPATCH ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+
+## 18. Checkpoint de livraison RECETTE — continuité contractuelle — 11/12/2026
+
+Deux contrôles complémentaires ont précédé le basculement.
+
+La propagation suit `continuityRefsForContractBridge`, la même fonction que le service de conversation. Pour `same_intervention`, elle transmet l'intervention nommée et n'en fait pas une filiation corrective, même si un contrat ou une tentative d'origine sont aussi nommés.
+
+Dans un même projet, un contrat, une tentative ou une clé qui désignent l'intervention A, avec un `interventionId` de l'intervention B, n'écrivent rien. Le motif est « Références incompatibles — aucune création ». Le cas cohérent, origines et intervention identiques, crée un V1 DRAFT dans cette intervention, avec la base Git `procura/approval-eligibility-v1`, sans modifier l'empreinte historique. La suite d'autorité PostgreSQL passe, 10 tests.
+
+Candidat servi : `0292433622c2609fbbbdab8408e0cb5f4de4285d`. Arbre web `0f5b0664be4f66179ab8ed24d609c23b37cef604`. BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`. Worktree `/Users/morris/Projects/sfia-wt-next-recette-continuity-20261211`. Processus 59032. URL `http://127.0.0.1:3200`. `/login` 200. `/api/portfolio` sans session 401. Lane RECETTE, Cursor LIVE, GitHub réel, base 5434. SDK 1.4.2.
+
+Avant et après : 13 tentatives, 0 en cours, 9 contrats, 2 interventions, 28 décisions, 2 handoffs. Intervention `riv_f592bd8e` ouverte. Contrat `tctr_1a22778c` version 3, empreinte `29ae888a8bc8`. Tentative `efx_4b0c0345` terminée. Les deux tours refusés restent COMPLETE. Aucun rejeu.
+
+Sauvegarde : `~/.config/sfia-studio-next/sfia-recette-backups/continuity-20261211T1630Z`. Rollback non exécuté. Il restaurerait `2aada527` et le BUILD_ID `aIIdLpVuseL4pscFzyZ0Y`. DEV 3100, processus 64071, inchangé.
+
+Le GO de livraison de ce mandat est consommé. S1 sera repris par Morris dans la conversation existante. CA01 et CA02 LIVE restent ouverts. S2 n'est pas autorisé.
+
+**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; S1 REAL REPLAY PENDING ; CA01 AND CA02 LIVE QUALIFICATION PENDING ; NEW S2 NOT AUTHORIZED ; N07 DEFERRED ; N08 NOT RUN ; NO NEW REAL DISPATCH ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 43bb7b52..b464fd88 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 11/12/2026 — RECETTE sert le correctif de continuité 02924336
+
+Le runtime RECETTE sert `0292433622c2609fbbbdab8408e0cb5f4de4285d`, arbre web `0f5b0664be4f66179ab8ed24d609c23b37cef604`, BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`, port 3200, worktree `/Users/morris/Projects/sfia-wt-next-recette-continuity-20261211`. Version `0.0.0-dev`. Les comptes Procura sont inchangés. Smoke `/login` 200. Le candidat précédent `2aada527`, BUILD_ID `aIIdLpVuseL4pscFzyZ0Y`, reste le retour arrière, non exécuté. Cette note ne change pas l'arbre web servi. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
 ## ÉTAT COURANT — 11/12/2026 — continuité d'intervention, candidat DEV non livré en RECETTE

 Le correctif transmet la référence d'intervention explicite lors d'une nouvelle réalisation dans l'intervention existante. Version `0.0.0-dev`. RECETTE reste servie par `2aada52783fb04e147b317a0df55679d30fa8b4d`, BUILD_ID `aIIdLpVuseL4pscFzyZ0Y`. Aucun basculement. Aucun dispatch. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA de cette note est le commit `fix(next): preserve intervention continuity during contract preparation`.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index 67e3a3bc..f55b2a91 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement

+## Checkpoint — 11/12/2026 — correctif de continuité livré en RECETTE
+
+Le candidat `02924336`, BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`, est servi sur le port 3200. Les références contradictoires d'un même projet n'écrivent pas. Le cas cohérent enregistre un V1. CA01 et CA02 LIVE restent à qualifier par la reprise manuelle de S1. S2 n'est pas autorisé. Les définitions du §8 ne changent pas.
+
 ## Checkpoint — 11/12/2026 — continuité contractuelle, CA01 réel non satisfait

 Deux tours RECETTE ont refusé l'enregistrement alors que l'intervention était explicitement fournie. La correction DEV conserve le refus lorsqu'aucune intervention n'est établie, et enregistre un nouveau contrat V1 lorsqu'elle l'est. CA01 et CA02 LIVE restent ouverts. S2 n'est pas autorisé. RECETTE n'est pas mise à jour par ce correctif.

```

## Manifeste

- delivery_id : `2026-12-11-next-contract-continuity-recette`
- candidat_sha : `0292433622c2609fbbbdab8408e0cb5f4de4285d`
- base main : `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`
- branche : `fix/next-governed-realization`
- arbre web : `0f5b0664be4f66179ab8ed24d609c23b37cef604`
- BUILD_ID : `0sXH5Cts_LeEQFCxuBhfo`
- version : `0.0.0-dev`
- worktree : `/Users/morris/Projects/sfia-wt-next-recette-continuity-20261211`
- artefact : `.next` de ce worktree
- URL : `http://127.0.0.1:3200`
- processus : node 59032, launchd `com.sfia.studio.next.recette.ml4d-ux004`
- script : `cd` vers le nouveau worktree, `SFIA_SOURCE_SHA=0292433622c2609fbbbdab8408e0cb5f4de4285d`
- configuration non secrète : lane RECETTE, Cursor LIVE, GitHub réel, base 5434, test login désactivé, workspace Cursor durable inchangé
- SDK : `@cursor/sdk` 1.4.2
- build : `npm ci` puis `npm run build` avec l'environnement RECETTE, pas celui de DEV
- smoke : `/login` 200, `/api/portfolio` sans session 401
- comptes avant et après : 13 tentatives, 0 en cours, 9 contrats, 2 interventions, 28 décisions, 2 handoffs
- V3 `tctr_1a22778c` empreinte `29ae888a8bc8`, intervention `riv_f592bd8e` ouverte, tentative `efx_4b0c0345` terminée, tours `tcmd_c00dcf60` et `tcmd_bd526798` toujours COMPLETE
- sauvegarde : `~/.config/sfia-studio-next/sfia-recette-backups/continuity-20261211T1630Z`
- rollback non exécuté : restaurer ces fichiers et relancer le service. SHA `2aada527`, BUILD_ID `aIIdLpVuseL4pscFzyZ0Y`
- DEV : processus 64071, port 3100, inchangé

## Suite

Morris reprend S1 dans la conversation existante. CA01 et CA02 LIVE restent ouverts jusqu'à cette reprise. S2 attend un GO REAL distinct. Aucun contrat n'a été créé à la place de Morris.

## Review Handoff

Source de ce fichier. Branche `sfia/review-handoff`. Fichier `sfia-review-handoff/latest-chatgpt-review.md`.
