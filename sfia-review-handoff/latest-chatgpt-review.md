# TRA-01 — Intégrité comptable C1 C2 C3

Date : 14/12/2026, 16:16 Europe/Paris.
Cycle : 8 — Delivery. Typologie EVOL. Profil Critical.
Verdict : **READY FOR CHATGPT REVIEW — TRA-01 FOUNDATION ACCOUNTING INTEGRITY VERIFIED WITH DOCUMENTED RESERVES**.

P1, P2 et P3 sont inchangés. Aucune nouvelle migration. Activité LIVE et la refonte Consommation ne sont pas construites. B1 et B2 restent ouverts. N08 NOT RUN. NO RELEASE. NOT ADOPTED.

## 1. Git Truth

| Élément | Valeur |
| --- | --- |
| Branche | `feat/next-observability-finops` |
| Départ | `16e43be011d52d8b4a4dc4e37d013e40d5b91652` |
| Commit technique | `5fa6c1630fddbf1404d42a002cb04209a70c0c6d` |
| Pointe | `cc34b9deebb2eabc7f08ce96105671cfea378fbe` |
| Arbre web servi | `4378f64b99db0d3e6a2ed04989082224e1cab6db` |
| Baseline main | `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d` |
| SDK installé | `@openai/agents` 0.21.0, `openai` 7.50.0 |

Le runtime est construit depuis `5fa6c1630`. La pointe ne change que le suivi et l'historique. L'arbre web est le même.

## 2. Préflight

C1 confirmé : une requête `NATIVE_BRANCH_MEASURE` de 150 déclassait un agrégat contributif de 500, et le test acceptait 150 connu ou partiel.

C2 confirmé : Nora ne liait `gen:` qu'au writer. Le WEB faisait `bindAccountingScope(null)` et effaçait le scope parent. Une tentative sans scope restait rattachée à la branche.

C3 confirmé : `aggregateEstimatedCost` ignorait les limites des détails. La liste des travaux ne gardait que les lignes additives avant le calcul de qualité.

## 3. C1 — représentation

`decideAccountingRepresentation` choisit avant d'écrire, et ne déclasse qu'après une insertion réussie.

- Un détail partiel devient `DETAIL` / `PARTIAL_NOT_REPLACEMENT`. L'agrégat fiable reste la contribution. 500 + 150 ne font pas 650, et ne deviennent pas 150.
- `EXHAUSTIVE_REQUEST_COVERAGE` remplace l'agrégat. L'agrégat passe en détail. Une seule addition.
- Un agrégat fiable arrivé après des mesures partielles devient la contribution. Les mesures partielles passent en détail.
- Un second agrégat reste un détail.
- Un agrégat `OVERLAP_UNRESOLVED` n'est pas une contribution.
- Le filtre des frères respecte la lane.

PostgreSQL : agrégat puis détail partiel = 500 known. Remplacement exhaustif = 200 known. Agrégat après détail partiel = 500 known. Course de deux agrégats = une contribution de 11.

## 4. C2 — propagation

`bindAccountingScope` rend le scope précédent. Nora lie `gen:<generationId>` dans le store d'émission, avant les appels, et le restaure ensuite. Le WEB restaure le scope du parent au lieu de le mettre à null.

`selectAccountingAttempts` n'attribue plus une tentative sans scope à un périmètre nommé. Un scope étranger déjà lié, WEB ou spécialiste, ne fait pas à lui seul de l'agrégat parent un détail. Seule une tentative sans scope sur une autre branche laisse le chevauchement non résolu.

## 5. C3 — lecteurs

Les valeurs viennent des contributions. La qualité lit aussi les détails. `SUPERSEDED_REPRESENTATION` ne dégrade pas une couverture fiable. `OVERLAP_UNRESOLVED` laisse tokens et coût partiels. La liste des travaux et le détail du travail passent toutes les lignes du périmètre aux agrégations. Le résumé faisait déjà cela.

Exemple : détail ambigu 500000, contributions 200000 et 150000. Total 350000, kind partial. Le coût des contributions n'est pas présenté comme complet si cette limite est présente.

## 6. AC-C1 à AC-C5

| Critère | Statut |
| --- | --- |
| AC-C1 | PASS. PostgreSQL et helper. |
| AC-C2 | PASS sur la liaison Nora, la restauration WEB et le filtre de scope. Pas de double runner LIVE. |
| AC-C3 | PASS. Tokens et coût partagent la règle. Liste et détail lisent les limites. |
| AC-C4 | PASS sur le schéma 033, l'idempotence et l'attribution des sondes. |
| AC-C5 | PASS. Candidat publié et handoff de ce cycle. |

AC03 du socle : PASS dans le périmètre PostgreSQL exercé. Pas de preuve LIVE.
AC09 : PARTIAL pour les restitutions UX futures. Les agrégations existantes sont cohérentes.
AC12 : PARTIAL. La mesure SQL 4,718 ms vers 3,036 ms reste celle du cycle précédent. Ce correctif n'ajoute pas de verrou global ni d'appel IA.

## 7. Runtime

| Champ | Valeur |
| --- | --- |
| URL | `http://127.0.0.1:3100` |
| PID | 47397 |
| BUILD_ID | `l4s5Yf2ZMEcOvLze2Oaqr` |
| Source servie | `5fa6c1630fddbf1404d42a002cb04209a70c0c6d` |
| RECETTE | pid 39419, port 3200, HTTP 200, non migrée |

## 8. Réserves transférées

B1 et B2 ouverts. Tarif dictée non revérifié. Modèle appliqué non attesté quand le fournisseur ne le dit pas. Test historique « 0 tentative tant que réservée » toujours en échec, non modifié. Pas de parcours navigateur authentifié. Performance de bout en bout reportée à la qualification intégrée.

## 9. Fichiers

Aucun fichier créé. Modifiés : writer, frontière, Nora, WEB, projections, tests, contrat §18, suivi, historique. Le diff suit.

## 10. Diff 16e43be01..5fa6c1630

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-physique-donnees-observabilite-et-finops.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-physique-donnees-observabilite-et-finops.md
index ac2327901..86bbc3520 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-physique-donnees-observabilite-et-finops.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-physique-donnees-observabilite-et-finops.md
@@ -598,3 +598,14 @@ Cette section constate l'implémentation. Elle ne modifie pas P1, P2 ou P3.
 - `observedAt` n'est renseigné que lorsqu'un instant d'occurrence est connu. L'heure d'insertion reste `createdAt`.
 - Les totaux FinOps ignorent `DETAIL`. Les limites de couverture portées par ces lignes, dont `OVERLAP_UNRESOLVED`, maintiennent un total partiel.
 - Aucune nouvelle table et aucune modification de la migration 033.
+
+## 18. As-built — intégrité comptable du 14/12/2026
+
+Cette section constate le correctif C1–C3. Elle ne modifie pas P1, P2 ou P3.
+
+- Un détail partiel ne remplace pas un agrégat fiable du même périmètre. Il est enregistré en `DETAIL` avec `PARTIAL_NOT_REPLACEMENT`.
+- Un ensemble de requêtes ne remplace l'agrégat que s'il porte `EXHAUSTIVE_REQUEST_COVERAGE`. Le déclassement a lieu après une insertion réussie.
+- Un agrégat fiable arrivé après des mesures partielles devient la contribution. Les mesures partielles deviennent des détails.
+- Nora lie `gen:<generationId>` avant ses émissions. Une recherche WEB restaure le périmètre précédent, y compris après erreur.
+- Une tentative sans périmètre n'est pas attribuée à un scope nommé par sa seule branche.
+- Les totaux de tokens et de coût lisent les limites des observations non additives. Une représentation remplacée (`SUPERSEDED_REPRESENTATION`) ne dégrade pas une couverture fiable. `OVERLAP_UNRESOLVED` la laisse partielle.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
index 4896137ec..8f354c8fd 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
@@ -61,6 +61,14 @@ Sur le tour le plus chargé de DEV, 291 événements : lire toutes les séquence

 La sauvegarde `/tmp/tra01-dev-before-033-20261214-140227.dump` a été restaurée sur `tra01_restore_check`, puis cette base a été supprimée. 2398 observations, colonne 033 absente. DEV n'a pas été écrasé.

+## Intégrité comptable du 14/12/2026
+
+| Écart | Correction |
+| --- | --- |
+| C1 | Un agrégat fiable de 500 reste la contribution si un détail de 150 n'est pas attesté exhaustif. Le remplacement n'a lieu qu'avec `EXHAUSTIVE_REQUEST_COVERAGE`, et seulement après insertion réussie. |
+| C2 | Nora lie `gen:<generationId>` avant ses émissions. Le WEB restaure le scope précédent. Une tentative sans scope n'entre pas dans un périmètre nommé. |
+| C3 | Le coût estimé et les listes de travaux lisent les limites des détails. Une représentation remplacée ne dégrade pas la couverture. `OVERLAP_UNRESOLVED` la laisse partielle. |
+
 ## Réserves

 Le modèle appliqué reste non vérifié lorsque le fournisseur ne l'atteste pas. Le chevauchement parent/enfant non résolu exclut l'agrégat ambigu des totaux : le total peut être partiel plutôt que doublé. B1 et B2 ne sont pas qualifiés LIVE. Le test unitaire qui attend zéro tentative HTTP tant que l'émission est seulement réservée échouait déjà sur le code d'origine de la branche. Le tarif dictée 0,017 USD/min n'est pas revérifié.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 40a2b973a..52da2349d 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 14/12/2026 — TRA-01 intégrité comptable
+
+Correctif C1–C3 sur `feat/next-observability-finops`. Un détail partiel ne remplace plus un agrégat fiable. Nora lie son périmètre avant l'émission. Une recherche WEB restaure le périmètre du parent. Les totaux de tokens et de coût restent partiels lorsqu'une limite non résolue est portée par un détail. Schéma 033 inchangé. Version `0.0.0-dev`. NO RELEASE. RECETTE non modifiée. B1 et B2 restent ouverts. N08 NOT RUN. Le BUILD_ID est consigné après construction.
+
 ## ÉTAT COURANT — 14/12/2026 — TRA-01 ensemble 1, consolidation

 Consolidation des écarts E1 à E6 sur `feat/next-observability-finops`. Source construite `32e9c79acb8e46af00a231175170e7f2b8bf2bb8`. Arbre web `5fab1ebff0a26ced34d85ce6741acc30ab7236c3`. BUILD_ID `o07HSRYd0P7Sa0hxMq3FB`. DEV `http://127.0.0.1:3100`, pid 27908. Schéma `033_provider_usage_accounting_scope`, aucune nouvelle migration. Version `0.0.0-dev`. NO RELEASE. Chaque recherche WEB a son propre périmètre. Une seule représentation additive par périmètre, écrite sous verrou de transaction. Un agrégat ambigu reste hors des totaux, et sa limite reste visible. La sauvegarde d'avant migration a été restaurée sur une base isolée puis supprimée : 2398 observations, schéma sans les colonnes 033. DEV et RECETTE n'ont pas été restaurés. RECETTE pid 39419, port 3200. B1 et B2 restent ouverts. Activité LIVE et refonte Consommation non construites. N08 NOT RUN.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 29af907fe..1e8a5b335 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -35,6 +35,7 @@ import {
   getActiveCampaignEnvelope,
   getFrontierAlsStore,
   getHttpAttemptsSnapshot,
+  bindAccountingScope,
   runWithProviderEmissionStoreAsync,
   summarizeFailedEmissionUsage,
 } from "./provider-emission-frontier";
@@ -3123,7 +3124,9 @@ export async function generateNoraReply(input: NoraGenerateInput): Promise<NoraG
     // When SFIA_G_LIVE_API / SFIA_G_WEB_PUBLIC is set (DEV qualify), attach the process
     // campaign envelope so multi-request LIVE stays under opposable §12 limits.
     return stampCkiDelivery(
-      await runWithProviderEmissionStoreAsync(() => {
+      await runWithProviderEmissionStoreAsync(async () => {
+        const previousScope = bindAccountingScope(`gen:${generationId}`);
+        try {
         attachConfiguredLiveCampaignFromEnv();
         // D3 remains SoT — bind work/checkpoint into frontier ALS.
         // Native previous_response_id stays OFF unless mode=native + compatible chain.
@@ -3165,9 +3168,12 @@ export async function generateNoraReply(input: NoraGenerateInput): Promise<NoraG
           void plan;
         }
         if (input.attachmentQualificationOnly === true) {
-          return runAttachmentQualification(input, generationId, policy);
+          return await runAttachmentQualification(input, generationId, policy);
+        }
+        return await runLiveWithTools(input, generationId, policy);
+        } finally {
+          bindAccountingScope(previousScope);
         }
-        return runLiveWithTools(input, generationId, policy);
       }),
       input.ckiDelivery,
       true,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
index 2e2e88215..4c8121c82 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
@@ -1398,11 +1398,13 @@ function attemptBranchIdentity(): { branchId: string; accountingScopeId?: string
   };
 }

-/** Bind the financial scope for attempts opened from this invocation. */
-export function bindAccountingScope(scopeId: string | null): void {
+/** Bind the financial scope. Returns the previous scope so a caller can restore it. */
+export function bindAccountingScope(scopeId: string | null): string | null {
   const current = getFrontierAlsStore();
-  if (!current) return;
+  if (!current) return null;
+  const previous = current.accountingScopeId;
   current.accountingScopeId = scopeId?.trim() || null;
+  return previous;
 }

 export type EmissionObservation = {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts b/projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts
index 5774e329a..a9e29f383 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts
@@ -654,7 +654,7 @@ async function executeDirectPublicWebSearch(
     }
     const { bindAccountingScope } = await import("./provider-emission-frontier");
     const webScope = `web:${generationId}`;
-    bindAccountingScope(webScope);
+    const previousScope = bindAccountingScope(webScope);
     try {
       response = await client.responses.create({
         model: modelRequested,
@@ -668,7 +668,7 @@ async function executeDirectPublicWebSearch(
         input: query,
       });
     } finally {
-      bindAccountingScope(null);
+      bindAccountingScope(previousScope);
     }
   } catch (e) {
     // FinOps — record failed attempt (uncertain usage when SDK has none).
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
index 27564a13e..b14f6363d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
@@ -186,10 +186,9 @@ export function selectAccountingAttempts(
     const branch = invocationOrScope.invocationId?.trim() || "";
     return attempts.filter((attempt) => {
       const attemptScope = attempt.accountingScopeId?.trim() || "";
-      if (scope && attemptScope) return attemptScope === scope;
-      if (attemptScope && scope && attemptScope !== scope) return false;
-      if (attemptScope && !scope) return false;
-      if (!branch) return !attemptScope;
+      if (scope) return attemptScope === scope;
+      if (attemptScope) return false;
+      if (!branch) return false;
       return !attempt.branchId || attempt.branchId === branch;
     });
   }
@@ -207,6 +206,97 @@ export function attemptsIncludeForeignBranch(
   return attempts.some((attempt) => Boolean(attempt.branchId) && attempt.branchId !== current);
 }

+/**
+ * A foreign accounting scope is its own emission. It does not, by itself,
+ * mean the parent SDK aggregate includes those tokens.
+ * An unscoped attempt on another branch can. That overlap stays unresolved.
+ */
+export function attemptsImplyUnresolvedOverlap(
+  attempts: readonly HttpAttemptSnapshot[],
+  input: { invocationId?: string | null; accountingScopeId?: string | null },
+): boolean {
+  const branch = input.invocationId?.trim() || "";
+  return attempts.some((attempt) => {
+    if (attempt.accountingScopeId?.trim()) return false;
+    return Boolean(branch) && Boolean(attempt.branchId) && attempt.branchId !== branch;
+  });
+}
+
+export const EXHAUSTIVE_REQUEST_COVERAGE = "EXHAUSTIVE_REQUEST_COVERAGE";
+
+type ScopeSibling = {
+  id: string;
+  granularity: string | null;
+  accountingRole: string | null;
+  limitsJson: string[] | null;
+  lane: string | null;
+};
+
+function isAdditiveContribution(row: {
+  accountingRole?: string | null;
+  limitsJson?: string[] | null;
+}): boolean {
+  return (
+    row.accountingRole === "CONTRIBUTION" &&
+    !row.limitsJson?.includes("HTTP_ATTEMPT_CORRELATION_ONLY") &&
+    !row.limitsJson?.includes("GENERATION_DURATION_ONLY")
+  );
+}
+
+/**
+ * Pick the representation that is actually covered.
+ * A partial request does not replace a reliable aggregate.
+ * An exhaustive attested request set does. A reliable aggregate
+ * replaces earlier partial requests. Nothing is demoted before insert.
+ */
+export function decideAccountingRepresentation(input: {
+  granularity: string;
+  limits: readonly string[];
+  lane?: string | null;
+  siblings: ScopeSibling[];
+}): { role: "CONTRIBUTION" | "DETAIL"; demoteIds: string[]; detailReason: string | null } {
+  const limits = input.limits;
+  const lane = input.lane?.trim() || "";
+  const siblings = input.siblings.filter(
+    (row) => !lane || !row.lane || row.lane === lane,
+  );
+  const additive = siblings.filter(isAdditiveContribution);
+  const aggregates = additive.filter((row) => row.granularity === "GENERATION_AGGREGATE");
+  const requests = additive.filter((row) => row.granularity === "REQUEST");
+  const addingRequests =
+    input.granularity === "REQUEST" && !limits.includes("HTTP_ATTEMPT_CORRELATION_ONLY");
+  const addingAggregate =
+    input.granularity === "GENERATION_AGGREGATE" &&
+    !limits.includes("GENERATION_DURATION_ONLY");
+  const exhaustive = limits.includes(EXHAUSTIVE_REQUEST_COVERAGE);
+  const ambiguous = limits.includes("OVERLAP_UNRESOLVED");
+  const keep: { role: "CONTRIBUTION" | "DETAIL"; demoteIds: string[]; detailReason: string | null } =
+    { role: "CONTRIBUTION", demoteIds: [], detailReason: null };
+
+  if (addingAggregate && ambiguous) {
+    return { role: "DETAIL", demoteIds: [], detailReason: "OVERLAP_UNRESOLVED" };
+  }
+  if (addingAggregate && aggregates.length > 0) {
+    return { role: "DETAIL", demoteIds: [], detailReason: "SUPERSEDED_REPRESENTATION" };
+  }
+  if (
+    addingAggregate &&
+    requests.some((row) => row.limitsJson?.includes(EXHAUSTIVE_REQUEST_COVERAGE))
+  ) {
+    return { role: "DETAIL", demoteIds: [], detailReason: "SUPERSEDED_REPRESENTATION" };
+  }
+  if (addingAggregate && requests.length > 0) {
+    return { role: "CONTRIBUTION", demoteIds: requests.map((row) => row.id), detailReason: null };
+  }
+  if (addingRequests && exhaustive && aggregates.length > 0) {
+    return { role: "CONTRIBUTION", demoteIds: aggregates.map((row) => row.id), detailReason: null };
+  }
+  if (addingRequests && aggregates.length > 0 && !exhaustive) {
+    return { role: "DETAIL", demoteIds: [], detailReason: "PARTIAL_NOT_REPLACEMENT" };
+  }
+  return keep;
+}
+
 /**
  * A replay that learns the work or the segment must update the original row.
  * The historical key formula stays unchanged, so an already attributed row is not rewritten.
@@ -790,55 +880,34 @@ export async function recordProviderUsageObservation(

   let accountingRole = input.accountingRole ?? null;
   let limitsForRow = mergedLimits;
+  let demoteIds: string[] = [];
   if (input.accountingScopeId && accountingRole === "CONTRIBUTION") {
+    const lane = input.lane ?? (process.env.STUDIO_LANE?.trim().toUpperCase() || "UNKNOWN");
     const siblings = await activeDb()
       .select({
         id: providerUsageObservations.id,
         granularity: providerUsageObservations.granularity,
         accountingRole: providerUsageObservations.accountingRole,
         limitsJson: providerUsageObservations.limitsJson,
+        lane: providerUsageObservations.lane,
       })
       .from(providerUsageObservations)
       .where(eq(providerUsageObservations.accountingScopeId, input.accountingScopeId));
-    const additive = siblings.filter(
-      (row) =>
-        row.accountingRole === "CONTRIBUTION" &&
-        !row.limitsJson?.includes("HTTP_ATTEMPT_CORRELATION_ONLY") &&
-        !row.limitsJson?.includes("GENERATION_DURATION_ONLY"),
-    );
-    const addingRequests =
-      input.granularity === "REQUEST" && !limitsForRow.includes("HTTP_ATTEMPT_CORRELATION_ONLY");
-    const addingAggregate =
-      input.granularity === "GENERATION_AGGREGATE" &&
-      !limitsForRow.includes("GENERATION_DURATION_ONLY");
-    if (
-      addingAggregate &&
-      additive.some(
-        (row) => row.granularity === "REQUEST" || row.granularity === "GENERATION_AGGREGATE",
-      )
-    ) {
-      accountingRole = "DETAIL";
+    const decision = decideAccountingRepresentation({
+      granularity: input.granularity,
+      limits: limitsForRow,
+      lane,
+      siblings,
+    });
+    accountingRole = decision.role;
+    demoteIds = decision.demoteIds;
+    if (decision.role === "DETAIL" && decision.detailReason) {
       limitsForRow = uniqueLimits([
         ...limitsForRow,
         "HTTP_ATTEMPT_CORRELATION_ONLY",
-        "SUPERSEDED_REPRESENTATION",
+        decision.detailReason,
       ]);
     }
-    if (addingRequests) {
-      for (const row of additive.filter((item) => item.granularity === "GENERATION_AGGREGATE")) {
-        await activeDb()
-          .update(providerUsageObservations)
-          .set({
-            accountingRole: "DETAIL",
-            limitsJson: uniqueLimits([
-              ...(row.limitsJson ?? []),
-              "HTTP_ATTEMPT_CORRELATION_ONLY",
-              "SUPERSEDED_REPRESENTATION",
-            ]),
-          })
-          .where(eq(providerUsageObservations.id, row.id));
-      }
-    }
   }

   const inserted = await activeDb()
@@ -890,6 +959,31 @@ export async function recordProviderUsageObservation(
     .returning({ id: providerUsageObservations.id });

   if (inserted.length > 0) {
+    if (demoteIds.length > 0) {
+      const current = await activeDb()
+        .select({
+          id: providerUsageObservations.id,
+          limitsJson: providerUsageObservations.limitsJson,
+          lane: providerUsageObservations.lane,
+        })
+        .from(providerUsageObservations)
+        .where(inArray(providerUsageObservations.id, demoteIds));
+      const lane = input.lane ?? null;
+      for (const row of current) {
+        if (lane && row.lane && row.lane !== lane) continue;
+        await activeDb()
+          .update(providerUsageObservations)
+          .set({
+            accountingRole: "DETAIL",
+            limitsJson: uniqueLimits([
+              ...(row.limitsJson ?? []),
+              "HTTP_ATTEMPT_CORRELATION_ONLY",
+              "SUPERSEDED_REPRESENTATION",
+            ]),
+          })
+          .where(eq(providerUsageObservations.id, row.id));
+      }
+    }
     return { inserted: true, id: inserted[0]!.id };
   }
   // Conflict / no-op: never return a fabricated UUID that was not persisted.
@@ -1385,7 +1479,10 @@ async function recordNoraProviderUsageWithHttpCorrelationBody(
       httpAttempts,
     );
   }
-  const foreignBranch = attemptsIncludeForeignBranch(visible, invocationId);
+  const foreignBranch = attemptsImplyUnresolvedOverlap(visible, {
+    invocationId,
+    accountingScopeId: resolvedAccountingScopeId(input),
+  });
   if (foreignBranch) {
     input = {
       ...input,
diff --git a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
index 32e50e96f..b399e73c0 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
@@ -299,6 +299,7 @@ export type CostRow = {
   estimatedCostUsd: string | null;
   costCoverage: string;
   limitsJson?: string[] | null;
+  accountingRole?: string | null;
 };

 export type TokenRow = {
@@ -325,7 +326,12 @@ export function aggregateEstimatedCost(rows: CostRow[]): MeasuredValue<number> {
   const billable = filterBillableFinOpsRows(rows).filter(
     (row) => !row.limitsJson?.includes("GENERATION_DURATION_ONLY"),
   );
-  if (billable.length === 0) return { kind: "empty" };
+  const coverageLimits = finOpsCoverageLimits(rows);
+  if (billable.length === 0) {
+    return coverageLimits.length
+      ? { kind: "unknown", reason: coverageLimits.join(", ") }
+      : { kind: "empty" };
+  }
   let sum = 0;
   let hasKnown = false;
   let hasUnknown = false;
@@ -347,13 +353,17 @@ export function aggregateEstimatedCost(rows: CostRow[]): MeasuredValue<number> {
     hasKnown = true;
   }
   if (!hasKnown) return { kind: "unknown", reason: "Aucun coût mesuré" };
-  if (hasUnknown || hasPartial) {
+  if (hasUnknown || hasPartial || coverageLimits.length) {
     return {
       kind: "partial",
       value: sum,
-      note: hasUnknown
-        ? "Certains coûts restent inconnus"
-        : "Certains coûts sont partiels",
+      note: [
+        hasUnknown ? "Certains coûts restent inconnus" : "",
+        !hasUnknown && hasPartial ? "Certains coûts sont partiels" : "",
+        ...coverageLimits,
+      ]
+        .filter(Boolean)
+        .join(", "),
     };
   }
   return { kind: "known", value: sum };
@@ -365,16 +375,24 @@ const COVERAGE_LIMITS = [
   "EMISSION_COLLECTION_INCOMPLETE",
   "USAGE_UNCERTAIN",
   "PER_REQUEST_USAGE_UNAVAILABLE",
+  "PER_REQUEST_USAGE_INCOMPLETE",
   "REQUEST_COUNT_UNKNOWN",
 ];

-/** Limits that must survive exclusion of non-additive rows. */
+/** Limits that must survive exclusion of non-additive rows. A replaced row does not. */
 export function finOpsCoverageLimits(
   rows: Array<{ limitsJson?: string[] | null }>,
 ): string[] {
   const found = new Set<string>();
   for (const row of rows) {
-    for (const limit of row.limitsJson ?? []) {
+    const limits = row.limitsJson ?? [];
+    if (
+      limits.includes("SUPERSEDED_REPRESENTATION") &&
+      !limits.includes("OVERLAP_UNRESOLVED")
+    ) {
+      continue;
+    }
+    for (const limit of limits) {
       if (COVERAGE_LIMITS.includes(limit)) found.add(limit);
     }
   }
diff --git a/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts b/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
index a030d1812..b79a358d2 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
@@ -16,6 +16,7 @@ import {
   effectiveFinOpsProjectId,
   effectiveFinOpsProjectIdForWork,
   filterBillableFinOpsRows,
+  isBillableFinOpsObservationRow,
   projectFinOpsWorkMeasures,
   finOpsConfirmedValueLabel,
   finOpsModelDisplayLabel,
@@ -710,7 +711,7 @@ export async function loadFinOpsWorks(
   };
   const rows = await loadObservations(pilotId, input);
   const byWork = new Map<string, ObservationRow[]>();
-  for (const r of filterBillableFinOpsRows(rows)) {
+  for (const r of rows) {
     if (!r.cognitiveWorkId) continue;
     const list = byWork.get(r.cognitiveWorkId) ?? [];
     list.push(r);
@@ -894,16 +895,16 @@ export async function loadFinOpsWorkDetail(
   const title = work.objective?.trim() || "Travail cognitif";
   const bySegment = new Map<number, ObservationRow[]>();
   const unattributed: ObservationRow[] = [];
-  for (const r of billableRows) {
+  for (const r of rows) {
     if (r.segmentIndex == null) {
-      unattributed.push(r);
+      if (isBillableFinOpsObservationRow(r)) unattributed.push(r);
       continue;
     }
     const list = bySegment.get(r.segmentIndex) ?? [];
     list.push(r);
     bySegment.set(r.segmentIndex, list);
   }
-  const measures = projectFinOpsWorkMeasures(billableRows);
+  const measures = projectFinOpsWorkMeasures(rows);
   const segments: FinOpsWorkSegment[] = [...bySegment.entries()]
     .sort(([a], [b]) => a - b)
     .map(([segmentIndex, slice]) => {
@@ -949,8 +950,8 @@ export async function loadFinOpsWorkDetail(
     projectName,
     statusLabel: mapCognitiveWorkStatusLabel(work.status),
     kpis: {
-      estimatedCostUsd: aggregateEstimatedCost(billableRows),
-      totalTokens: aggregateTokenTotal(billableRows),
+      estimatedCostUsd: aggregateEstimatedCost(rows),
+      totalTokens: aggregateTokenTotal(rows),
       providerRequests,
       segmentCount,
     },
diff --git a/projects/sfia-studio-next/web/tests/integration/tra01-accounting-consolidation.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/tra01-accounting-consolidation.pg.test.ts
index 3985171b3..18ea047e7 100644
--- a/projects/sfia-studio-next/web/tests/integration/tra01-accounting-consolidation.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/tra01-accounting-consolidation.pg.test.ts
@@ -98,8 +98,8 @@ describe("TRA-01 accounting consolidation (PostgreSQL)", () => {
     if (total.kind === "known" || total.kind === "partial") expect(total.value).toBe(11);
   });

-  it("replaces an aggregate with request detail without adding both", async () => {
-    const scope = `gen:transition-${Date.now()}`;
+  it("keeps a reliable aggregate when a later detail covers only part of it", async () => {
+    const scope = `gen:partial-${Date.now()}`;
     const lane = "DEV";
     await recordProviderUsageObservation({
       lane,
@@ -141,10 +141,105 @@ describe("TRA-01 accounting consolidation (PostgreSQL)", () => {
       .where(eq(providerUsageObservations.accountingScopeId, scope));
     const aggregate = rows.find((row) => row.granularity === "GENERATION_AGGREGATE");
     const request = rows.find((row) => row.granularity === "REQUEST");
-    expect(aggregate?.accountingRole).toBe("DETAIL");
-    expect(request?.accountingRole).toBe("CONTRIBUTION");
+    expect(aggregate?.accountingRole).toBe("CONTRIBUTION");
+    expect(request?.accountingRole).toBe("DETAIL");
     const total = aggregateTokenTotal(rows);
-    expect(total.kind === "known" || total.kind === "partial").toBe(true);
-    if (total.kind === "known" || total.kind === "partial") expect(total.value).toBe(150);
+    expect(total).toEqual({ kind: "known", value: 500 });
+  });
+
+  it("replaces an aggregate only when the request set is attested exhaustive", async () => {
+    const scope = `gen:exhaustive-${Date.now()}`;
+    const lane = "DEV";
+    await recordProviderUsageObservation({
+      lane,
+      operation: "nora.generate_reply",
+      accountingScopeId: scope,
+      accountingRole: "CONTRIBUTION",
+      status: "succeeded",
+      granularity: "GENERATION_AGGREGATE",
+      modelRequested: "gpt-6-luna",
+      inputTokens: 500,
+      outputTokens: 0,
+      idempotencyKey: buildAccountingIdempotencyKey({
+        lane,
+        accountingScopeId: scope,
+        slot: "contribution:aggregate",
+      }),
+      limits: [],
+    });
+    await recordProviderUsageObservation({
+      lane,
+      operation: "nora.generate_reply",
+      accountingScopeId: scope,
+      accountingRole: "CONTRIBUTION",
+      status: "succeeded",
+      granularity: "REQUEST",
+      modelRequested: "gpt-6-luna",
+      inputTokens: 200,
+      outputTokens: 0,
+      idempotencyKey: buildAccountingIdempotencyKey({
+        lane,
+        accountingScopeId: scope,
+        slot: "contribution:request:covered",
+      }),
+      limits: ["EXHAUSTIVE_REQUEST_COVERAGE"],
+    });
+    const rows = await db
+      .select()
+      .from(providerUsageObservations)
+      .where(eq(providerUsageObservations.accountingScopeId, scope));
+    expect(rows.find((row) => row.granularity === "GENERATION_AGGREGATE")?.accountingRole).toBe(
+      "DETAIL",
+    );
+    expect(rows.find((row) => row.granularity === "REQUEST")?.accountingRole).toBe("CONTRIBUTION");
+    expect(aggregateTokenTotal(rows)).toEqual({ kind: "known", value: 200 });
+  });
+
+  it("lets a later reliable aggregate replace earlier partial requests", async () => {
+    const scope = `gen:later-${Date.now()}`;
+    const lane = "DEV";
+    await recordProviderUsageObservation({
+      lane,
+      operation: "nora.generate_reply",
+      accountingScopeId: scope,
+      accountingRole: "CONTRIBUTION",
+      status: "succeeded",
+      granularity: "REQUEST",
+      modelRequested: "gpt-6-luna",
+      inputTokens: 150,
+      outputTokens: 0,
+      idempotencyKey: buildAccountingIdempotencyKey({
+        lane,
+        accountingScopeId: scope,
+        slot: "contribution:request:early",
+      }),
+      limits: ["NATIVE_BRANCH_MEASURE"],
+    });
+    await recordProviderUsageObservation({
+      lane,
+      operation: "nora.generate_reply",
+      accountingScopeId: scope,
+      accountingRole: "CONTRIBUTION",
+      status: "succeeded",
+      granularity: "GENERATION_AGGREGATE",
+      modelRequested: "gpt-6-luna",
+      inputTokens: 500,
+      outputTokens: 0,
+      idempotencyKey: buildAccountingIdempotencyKey({
+        lane,
+        accountingScopeId: scope,
+        slot: "contribution:aggregate",
+      }),
+      limits: [],
+    });
+    const rows = await db
+      .select()
+      .from(providerUsageObservations)
+      .where(eq(providerUsageObservations.accountingScopeId, scope));
+    expect(rows.find((row) => row.granularity === "REQUEST")?.accountingRole).toBe("DETAIL");
+    expect(rows.find((row) => row.granularity === "GENERATION_AGGREGATE")?.accountingRole).toBe(
+      "CONTRIBUTION",
+    );
+    expect(aggregateTokenTotal(rows)).toEqual({ kind: "known", value: 500 });
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-http-attempt-finops-correlation.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-http-attempt-finops-correlation.test.ts
index 05bcf8b23..162450d88 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-http-attempt-finops-correlation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-http-attempt-finops-correlation.test.ts
@@ -2,6 +2,7 @@ import { createHash } from "node:crypto";
 import { afterEach, describe, expect, it, vi } from "vitest";
 import {
   beginCampaignEnvelope,
+  bindAccountingScope,
   commitProviderEmission,
   getHttpAttemptsSnapshot,
   reserveHttpEmission,
@@ -128,6 +129,7 @@ describe("ML5 Contract D — HTTP attempt FinOps correlation", () => {
       "@/domains/conversation/provider-emission-frontier"
     );
     await runWithProviderEmissionStoreAsync(async () => {
+      bindAccountingScope("gen:gen-single");
       beginCampaignEnvelope({ maxHttpAttempts: 2, required: true });
       const http = reserveHttpEmission({
         url: "https://api.openai.com/v1/responses",
@@ -183,6 +185,7 @@ describe("ML5 Contract D — HTTP attempt FinOps correlation", () => {
       "@/domains/conversation/provider-emission-frontier"
     );
     await runWithProviderEmissionStoreAsync(async () => {
+      bindAccountingScope("gen:gen-multi");
       beginCampaignEnvelope({ maxHttpAttempts: 3, required: true });
       const h1 = reserveHttpEmission({ url: "https://api.openai.com/v1/responses", body, effort: "medium", env });
       const h2 = reserveHttpEmission({ url: "https://api.openai.com/v1/responses", body, effort: "medium", env });
diff --git a/projects/sfia-studio-next/web/tests/unit/tra01-accounting-scope.test.ts b/projects/sfia-studio-next/web/tests/unit/tra01-accounting-scope.test.ts
index 6ba3943c1..543b7c551 100644
--- a/projects/sfia-studio-next/web/tests/unit/tra01-accounting-scope.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/tra01-accounting-scope.test.ts
@@ -2,8 +2,14 @@ import { describe, expect, it } from "vitest";
 import {
   attemptsIncludeForeignBranch,
   buildAccountingIdempotencyKey,
+  decideAccountingRepresentation,
   selectAccountingAttempts,
 } from "@/domains/conversation/usage-accounting";
+import {
+  bindAccountingScope,
+  runWithProviderEmissionStore,
+} from "@/domains/conversation/provider-emission-frontier";
+import { aggregateEstimatedCost } from "@/domains/finops/usage-projection";
 import { parseObservationContext } from "@/domains/conversation/observation-context";
 import {
   aggregateTokenTotal,
@@ -157,5 +163,59 @@ describe("TRA-01 accounting scope", () => {
     ]);
     expect(total.kind).toBe("partial");
     if (total.kind === "partial") expect(total.value).toBe(350_000);
+    const cost = aggregateEstimatedCost([
+      {
+        accountingRole: "DETAIL",
+        estimatedCostUsd: "9",
+        costCoverage: "KNOWN",
+        limitsJson: ["OVERLAP_UNRESOLVED", "HTTP_ATTEMPT_CORRELATION_ONLY"],
+      },
+      {
+        accountingRole: "CONTRIBUTION",
+        estimatedCostUsd: "1.5",
+        costCoverage: "KNOWN",
+        limitsJson: [],
+      },
+    ]);
+    expect(cost.kind).toBe("partial");
+    if (cost.kind === "partial") expect(cost.value).toBe(1.5);
+  });
+
+  it("does not let a partial request replace a reliable aggregate", () => {
+    const decision = decideAccountingRepresentation({
+      granularity: "REQUEST",
+      limits: ["NATIVE_BRANCH_MEASURE"],
+      lane: "DEV",
+      siblings: [
+        {
+          id: "agg",
+          granularity: "GENERATION_AGGREGATE",
+          accountingRole: "CONTRIBUTION",
+          limitsJson: [],
+          lane: "DEV",
+        },
+      ],
+    });
+    expect(decision).toEqual({
+      role: "DETAIL",
+      demoteIds: [],
+      detailReason: "PARTIAL_NOT_REPLACEMENT",
+    });
+  });
+
+  it("restores the parent accounting scope after a nested bind", () => {
+    runWithProviderEmissionStore(() => {
+      expect(bindAccountingScope("gen:parent")).toBeNull();
+      expect(bindAccountingScope("web:child")).toBe("gen:parent");
+      expect(bindAccountingScope("gen:parent")).toBe("web:child");
+    });
+  });
+
+  it("does not attribute an unscoped attempt to a named accounting scope", () => {
+    const selected = selectAccountingAttempts(
+      [attempt({ attemptId: "bare", branchId: "root-1" })],
+      { invocationId: "root-1", accountingScopeId: "gen:parent" },
+    );
+    expect(selected).toEqual([]);
   });
 });
```

## 11. Diff documentaire 5fa6c1630..cc34b9dee

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
index 8f354c8fd..4ecb2f08c 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
@@ -12,6 +12,9 @@
 | Source construite | `eb6b5c916bdefb3b32ddead6566fd05c85e73d3e` |
 | Arbre web | `d5185ecca386564925c44621b2e8b31581dcd162` |
 | BUILD_ID consolidé | `o07HSRYd0P7Sa0hxMq3FB` |
+| Source intégrité | `5fa6c1630fddbf1404d42a002cb04209a70c0c6d` |
+| Arbre web intégrité | `4378f64b99db0d3e6a2ed04989082224e1cab6db` |
+| BUILD_ID intégrité | `l4s5Yf2ZMEcOvLze2Oaqr` |
 | Source consolidée | `32e9c79acb8e46af00a231175170e7f2b8bf2bb8` |
 | Arbre web consolidé | `5fab1ebff0a26ced34d85ce6741acc30ab7236c3` |
 | DEV | `http://127.0.0.1:3100` pid 27908 |
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 52da2349d..8796707af 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,6 +1,6 @@
 ## ÉTAT COURANT — 14/12/2026 — TRA-01 intégrité comptable

-Correctif C1–C3 sur `feat/next-observability-finops`. Un détail partiel ne remplace plus un agrégat fiable. Nora lie son périmètre avant l'émission. Une recherche WEB restaure le périmètre du parent. Les totaux de tokens et de coût restent partiels lorsqu'une limite non résolue est portée par un détail. Schéma 033 inchangé. Version `0.0.0-dev`. NO RELEASE. RECETTE non modifiée. B1 et B2 restent ouverts. N08 NOT RUN. Le BUILD_ID est consigné après construction.
+Correctif C1–C3 sur `feat/next-observability-finops`. Source construite `5fa6c1630fddbf1404d42a002cb04209a70c0c6d`. Arbre web `4378f64b99db0d3e6a2ed04989082224e1cab6db`. BUILD_ID `l4s5Yf2ZMEcOvLze2Oaqr`. DEV `http://127.0.0.1:3100`, pid 47397. Un détail partiel ne remplace plus un agrégat fiable. Nora lie son périmètre avant l'émission. Une recherche WEB restaure le périmètre du parent. Les totaux de tokens et de coût restent partiels lorsqu'une limite non résolue est portée par un détail. Schéma 033 inchangé. Version `0.0.0-dev`. NO RELEASE. RECETTE pid 39419, port 3200. B1 et B2 restent ouverts. N08 NOT RUN.

 ## ÉTAT COURANT — 14/12/2026 — TRA-01 ensemble 1, consolidation

```
