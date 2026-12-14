# TRA-01 — Ensemble 1 — Consolidation du socle

Date : 14/12/2026, 15:42 Europe/Paris.
Cycle : 8 — Delivery. Typologie EVOL. Profil Critical.
Verdict : **READY FOR CHATGPT REVIEW — TRA-01 FOUNDATION CONSOLIDATED**.

La structure P1, P2 et P3 est conservée. Aucune nouvelle table. Aucune nouvelle migration. Activité LIVE et la refonte Consommation ne sont pas construites. B1 et B2 restent ouverts sur le comportement cognitif. N08 NOT RUN. NO RELEASE. NOT ADOPTED.

## 1. Git Truth

| Élément | Valeur |
| --- | --- |
| Remote | `https://github.com/mcleland147/sfia-workspace.git` |
| Branche | `feat/next-observability-finops` |
| Départ de ce cycle | `a5f4d3f4d0bb04e8a2573da9a07da3808ff74e36` |
| Commit technique | `2f0da0a795521917bc5eb8f53a429e05304f9d42` |
| Correctif de type | `32e9c79acb8e46af00a231175170e7f2b8bf2bb8` |
| Pointe | `16e43be011d52d8b4a4dc4e37d013e40d5b91652` |
| Arbre web servi | `5fab1ebff0a26ced34d85ce6741acc30ab7236c3` |
| Baseline main | `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-observability-finops` |

Le runtime est construit depuis `32e9c79ac`. La pointe ne change que le suivi et l'historique de livraison. L'arbre web de la pointe est identique.

SDK installés, lus dans `node_modules` : `@openai/agents` 0.21.0, `openai` 7.50.0. Aucun appel fournisseur.

## 2. Préflight des écarts

| Écart | Qualification avant correction |
| --- | --- |
| E1 | CONFIRMED. `resolvedAccountingScopeId` prenait l'invocation ALS avant `generationId`. Le WEB n'envoyait pas de scope propre. `attemptBranchIdentity` posait `inv:<invocation>` sur chaque tentative. |
| E2 | CONFIRMED. Les lignes d'un scope étaient insérées une par une, sans transaction commune ni unicité de la représentation additive. |
| E3 | CONFIRMED. Un `runResult` nul n'exploitait les mesures natives que si une autre branche était déjà détectée. |
| E4 | CONFIRMED. Les totaux filtraient les détails avant de lire leurs limites de couverture. |
| E5 | PARTIAL. Les colonnes existaient. Les lectures ne portaient pas encore le scope, l'acteur ni une page bornée. |
| E6 | PARTIAL. Proposition et admission existaient. Le refus d'allocation revenait avant tout événement. |

## 3. Corrections

E1. Une recherche WEB lie `web:<generationId>` avant l'appel et le retire ensuite. Un spécialiste lie `msn:<missionId>`. Une génération Nora utilise `gen:<generationId>`. `branchId` reste l'invocation ALS. Une tentative ne reçoit un scope financier que si l'opération l'a lié. La sélection retient les tentatives de ce scope, pas toute la branche.

E2. `withAccountingTransaction` prend `pg_advisory_xact_lock(hashtext(scope))` pour la durée de la transaction. S'il existe déjà une contribution de requêtes ou un agrégat, un nouvel agrégat devient `DETAIL` et porte `HTTP_ATTEMPT_CORRELATION_ONLY`. Des requêtes contributives reclassent l'agrégat existant de la même façon. Le verrou est libéré à la fin de la transaction. Aucun appel réseau n'y figure.

E3. Si le résultat n'a ni tokens d'entrée ni tokens de sortie, les mesures natives du scope sont écrites avant l'agrégat. Une erreur d'écriture du spécialiste émet `finops.observation_lost`. Une réservation n'est pas convertie en consommation.

E4. `aggregateTokenTotal` additionne seulement les contributions. Une limite `OVERLAP_UNRESOLVED`, `PROVIDER_USAGE_UNAVAILABLE`, `EMISSION_COLLECTION_INCOMPLETE`, `USAGE_UNCERTAIN`, `PER_REQUEST_USAGE_UNAVAILABLE` ou `REQUEST_COUNT_UNKNOWN`, même portée par un détail, rend le total partiel. L'exemple 500000 ambigu + 200000 + 150000 donne 350000 partiels, pas 700000.

E5. `listActivityEvents` ajoute acteur, opération, invocation, mission, travail, instant d'enregistrement et `hasMore` lorsqu'un plafond est demandé. Sans plafond, la lecture reste complète. Le détail FinOps ajoute `accountingScopes`. `observedAt` n'est plus l'heure d'insertion : il n'est posé que si l'appelant connaît l'instant d'occurrence.

E6. Le refus `RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION` écrit `allocation.refusal` avant de retourner, sans appel fournisseur. La capitalisation distingue `EFFECT_CONFIRMED` et `NO_DURABLE_EFFECT`. La politique et les instructions Nora ne changent pas.

Le jugement borné crée son scope `bj:<id>` avant l'appel fournisseur. Le modèle appliqué n'est toujours pas recopié depuis la demande.

## 4. Preuves

| Contrôle | Résultat |
| --- | --- |
| `tra01-accounting-consolidation.pg.test.ts` | 3 PASS. Deux scopes WEB, course de deux agrégats, transition agrégat vers détail. |
| `tra01-accounting-scope.test.ts` | PASS, y compris l'exclusion WEB du scope parent et le total 350000 partiel. |
| `ml5-e03-usage-idempotence.pg.test.ts` | PASS |
| `finops-probe-attribution.pg.test.ts` | PASS |
| `ml5-finops-usage-projection.test.ts` | PASS |
| `cognitive-mission.test.ts` | PASS |
| Corrélation HTTP | 2 PASS. 1 échec préexistant : zéro tentative attendue tant que l'émission est seulement réservée. Reproduit sur le code d'origine du premier socle. Non modifié pour obtenir un PASS. |
| Agents SDK | 0.21.0 installé. OpenAI 7.50.0. |
| Build | PASS. BUILD_ID `o07HSRYd0P7Sa0hxMq3FB`. |
| DEV `/login` | HTTP 200. PID 27908. |
| RECETTE `/login` | HTTP 200. PID 39419. Colonne 033 absente. |
| Restauration isolée | Dump SHA-256 `1839c52be2747640874994040a9cf9b22e6e01e7a34db7ac074cdd69a9493813`, 4002543 octets. Base `tra01_restore_check` : 2398 observations, ancre humaine présente, colonne 033 absente. Base ensuite supprimée. DEV non restauré, toujours 2398 observations. |

Performance, même tour DEV `tcmd_b026cba4-ef98-4285-a213-e7b6191508d6`, 291 événements, `EXPLAIN ANALYZE` :

- Toutes les séquences triées : exécution 4,718 ms, 291 lignes, 78 buffers.
- Dernière séquence `ORDER BY sequence DESC LIMIT 1` : exécution 3,036 ms, 1 ligne, 4 buffers.

Ce n'est pas une latence applicative de bout en bout, ni un retour au schéma 032 sur DEV. Aucune génération IA n'a été ajoutée pour mesurer.

## 5. AC01–AC12

| Critère | Statut |
| --- | --- |
| AC01 | PASS sur les identités posées avant émission et relues par scope. Pas de parcours LIVE. |
| AC02 | PASS déterministe sur la séparation des scopes. Le spécialiste écrit avant `finalOutput`, y compris si le résultat manque. Pas de double runner LIVE. |
| AC03 | PASS. PostgreSQL : deux WEB distincts, une seule contribution après course, agrégat non additionné à son détail. |
| AC04 | PASS sur l'absence de tokens et les mesures natives du scope. Pas de crash processus injecté. |
| AC05 | PASS sur proposition, admission et refus technique. Comportement cognitif LIVE non qualifié. |
| AC06 | PASS sur effet confirmé ou absence d'effet durable. Pertinence non qualifiée. |
| AC07 | PASS sur dictée, WEB, vision, embeddings et jugement borné dans leur périmètre. Cursor et GitHub restent sans coût inventé. |
| AC08 | PARTIAL. `finops.observation_lost` et `queryObsByCorrelation` existent. Pas de campagne d'incident. |
| AC09 | PASS sur les DTO d'activité et de scopes FinOps. Les interfaces ne sont pas construites. |
| AC10 | PASS. Historique nul conservé. Détails marqués pour un lecteur ancien. Restauration du dump prouvée sur une base isolée, pas sur DEV. |
| AC11 | PARTIAL. Le contexte refuse un identifiant de type secret. Pas de nouveau test inter-projets au-delà des contrôles existants. |
| AC12 | PASS sur les deux formes SQL mesurées. Réserve : pas de latence HTTP avant/après. |

## 6. Matrice de disponibilité

| Information | Producteur | Stockage | Projection | Qualité | LIVE | FinOps |
| --- | --- | --- | --- | --- | --- | --- |
| Scope WEB | public-web-search | ledger `web:` | `accountingScopes` | AVAILABLE | NOT APPLICABLE | AVAILABLE |
| Scope Nora | usage-accounting | ledger `gen:` | `accountingScopes` | AVAILABLE | PARTIAL | AVAILABLE |
| Scope spécialiste | cognitive-mission | ledger `msn:` | `accountingScopes` | AVAILABLE | PARTIAL | AVAILABLE |
| Rôle contribution / détail | writer | `accounting_role` | totaux et scopes | AVAILABLE | NOT APPLICABLE | AVAILABLE |
| Couverture partielle | limites, y compris DETAIL | `limits_json` | `aggregateTokenTotal` | AVAILABLE | NOT APPLICABLE | AVAILABLE |
| Refus d'allocation | run-nora-cognitive-turn | activité | `allocation.refusal` | AVAILABLE | AVAILABLE | PARTIAL |
| Capitalisation | service | activité | disposition | PARTIAL | AVAILABLE | NOT APPLICABLE |
| Instant d'occurrence | appelant | `observed_at` | timeline `createdAt` reste l'insertion | PARTIAL | PARTIAL | PARTIAL |
| Cursor / GitHub coût | non exposé | — | — | UNKNOWN | NOT APPLICABLE | NOT APPLICABLE |
| Lignes historiques | inchangé | rôle null | ancienne sémantique | PARTIAL | NOT APPLICABLE | AVAILABLE |

AVAILABLE signifie que le chemin de test ou de lecture correspondant a été exécuté. Une colonne seule ne suffit pas.

## 7. Runtime

| Champ | Valeur |
| --- | --- |
| URL | `http://127.0.0.1:3100` |
| PID | 27908 |
| BUILD_ID | `o07HSRYd0P7Sa0hxMq3FB` |
| Source servie | `32e9c79acb8e46af00a231175170e7f2b8bf2bb8` |
| Arbre web | `5fab1ebff0a26ced34d85ce6741acc30ab7236c3` |
| Version | `0.0.0-dev` |
| Schéma | 033, non modifié |
| Base DEV | `sfia_next_dev` |
| RECETTE | inchangée, pid 39419, port 3200 |

## 8. Réserves non bloquantes

- Le modèle appliqué reste non attesté quand le fournisseur ne le dit pas.
- Un agrégat parent ambigu est exclu : le total peut être inférieur au coût réel, et il est marqué partiel.
- B1 et B2 ne sont pas qualifiés en LIVE.
- Le tarif dictée 0,017 USD/min n'est pas revérifié.
- Le test « 0 tentative tant que réservée » reste en échec, comme avant cette consolidation.
- Pas de parcours navigateur authentifié des écrans activité et consommation. `/login` répond 200 sur les deux lanes.
- La restauration prouve le dump. Elle n'a pas été rejouée sur DEV.

## 9. Fichiers

Créé : `web/tests/integration/tra01-accounting-consolidation.pg.test.ts`.
Modifiés : writer, frontière, WEB, mission, jugement borné, activité, projections FinOps, tests, suivi, contrat physique §17, historique de livraison.
Aucun fichier de migration modifié.

Le diff complet de `a5f4d3f4d..32e9c79ac` suit. Le commit de pointe `16e43be01` ne contient que le BUILD_ID et le pid DEV dans les documents.

## 10. Suite

Revue ChatGPT du socle consolidé. Réception Morris non prononcée. Conception UX d'Activité LIVE ensuite, par un mandat distinct.

## 11. Diff a5f4d3f4d..32e9c79ac

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-physique-donnees-observabilite-et-finops.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-physique-donnees-observabilite-et-finops.md
index f616497e5..ac2327901 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-physique-donnees-observabilite-et-finops.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-physique-donnees-observabilite-et-finops.md
@@ -587,3 +587,14 @@ Source : validation explicite de Morris dans la conversation TRA-01, sur le cont
 Cette décision lève les arbitrages physiques structurants identifiés au §14, pas les inconnues techniques. Les noms de champs, la transaction, les index, le cutover et les preuves restent à qualifier dans le préflight intégré du premier ensemble, dans les limites du contrat. STOP si une divergence impose une nouvelle table, une autre responsabilité, une refonte cognitive, une mutation historique, une migration différente matériellement ou un risque non couvert. Les mentions « proposé », « candidat » ou « à confirmer » des sections précédentes décrivent la conception détaillée et ses conditions techniques, non un arbitrage P1–P3 encore en attente. Aucun statut IMPLEMENTED, COVERAGE VERIFIED, BEHAVIOR PROVEN ou ADOPTED.

 **Autorisation actuelle :** mise à jour documentaire D2 sur feat/next-observability-finops et préparation du mandat. Construction, exécution de migration, publication de code DEV, tests LIVE, PR, merge, promotion et release NOT AUTHORIZED. Aucun appel Cursor. Conception globale retenue ; trois ensembles de construction séquentiels inchangés (socle, LIVE, Consommation et coûts), avec mandats distincts et qualification intégrée avant N08. B1/B2 OPEN. Roadmap main inchangée.
+
+## 17. As-built — consolidation du 14/12/2026
+
+Cette section constate l'implémentation. Elle ne modifie pas P1, P2 ou P3.
+
+- Le scope financier est distinct de la branche ALS. Une recherche WEB isolée utilise `web:<generationId>`. Un spécialiste utilise `msn:<missionId>`. Une génération Nora utilise `gen:<generationId>` lorsqu'elle existe.
+- Les tentatives HTTP reçoivent ce scope seulement s'il a été lié avant l'émission. `branchId` reste l'invocation ALS.
+- L'écriture d'un scope passe par `pg_advisory_xact_lock`. Une seconde représentation additive du même scope est reclassée en `DETAIL` et porte `HTTP_ATTEMPT_CORRELATION_ONLY`.
+- `observedAt` n'est renseigné que lorsqu'un instant d'occurrence est connu. L'heure d'insertion reste `createdAt`.
+- Les totaux FinOps ignorent `DETAIL`. Les limites de couverture portées par ces lignes, dont `OVERLAP_UNRESOLVED`, maintiennent un total partiel.
+- Aucune nouvelle table et aucune modification de la migration 033.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
index 948193f8d..26401beb3 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
@@ -42,6 +42,23 @@ Le retour de code ancien est sûr pour les nouveaux détails parce qu'ils porten

 `appendActivityEvent` lit la dernière séquence avec `ORDER BY sequence DESC LIMIT 1`. Sur DEV, le plan est un index-only scan backward, coût annoncé 0,28..6,30 pour une ligne. Aucun temps de bout en bout n'a été mesuré avant la modification. Aucune nouvelle génération IA n'est ajoutée pour observer.

+## Consolidation du 14/12/2026
+
+Revue ChatGPT du premier candidat : consolidation ciblée, pas une nouvelle conception. P1, P2 et P3 inchangés. Aucune nouvelle migration.
+
+| Écart | Disposition |
+| --- | --- |
+| E1 scopes | Une recherche WEB porte `web:<generation>`. La branche ALS n'est plus le scope. Les tentatives ne prennent un scope que si l'opération l'a lié. |
+| E2 atomicité | Un verrou transactionnel par scope. Un second agrégat ou un agrégat qui couvre déjà des requêtes devient un détail. |
+| E3 résilience | Si le RunResult n'a pas de tokens, les mesures natives du scope sont conservées. Une perte d'écriture émet `finops.observation_lost`. |
+| E4 qualité | Les totaux ignorent les détails. Une limite `OVERLAP_UNRESOLVED` laisse le total partiel. |
+| E5 lecture | L'activité expose acteur, opération, mission, invocation, et une page bornée quand un plafond est demandé. Le détail FinOps groupe les scopes. |
+| E6 allocation / D4 | Un refus d'allocation est un événement. La capitalisation distingue un effet confirmé d'une absence d'effet durable. |
+
+Sur le tour le plus chargé de DEV, 291 événements : lire toutes les séquences triées a pris 4,718 ms ; lire la dernière avec `LIMIT 1` a pris 3,036 ms. Ce n'est pas une latence de bout en bout.
+
+La sauvegarde `/tmp/tra01-dev-before-033-20261214-140227.dump` a été restaurée sur `tra01_restore_check`, puis cette base a été supprimée. 2398 observations, colonne 033 absente. DEV n'a pas été écrasé.
+
 ## Réserves

-Le modèle appliqué reste non vérifié lorsque le fournisseur ne l'atteste pas. Le chevauchement parent/enfant non résolu exclut l'agrégat ambigu des totaux : le total peut être partiel plutôt que doublé. B1 et B2 ne sont pas qualifiés LIVE. Le test unitaire qui attend zéro tentative HTTP tant que l'émission est seulement réservée échouait déjà sur le code d'origine de la branche.
+Le modèle appliqué reste non vérifié lorsque le fournisseur ne l'atteste pas. Le chevauchement parent/enfant non résolu exclut l'agrégat ambigu des totaux : le total peut être partiel plutôt que doublé. B1 et B2 ne sont pas qualifiés LIVE. Le test unitaire qui attend zéro tentative HTTP tant que l'émission est seulement réservée échouait déjà sur le code d'origine de la branche. Le tarif dictée 0,017 USD/min n'est pas revérifié.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 2f910b7fc..b1bd02fe8 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 14/12/2026 — TRA-01 ensemble 1, consolidation
+
+Consolidation des écarts E1 à E6 sur `feat/next-observability-finops`, sans nouvelle migration. Schéma `033_provider_usage_accounting_scope`. Version `0.0.0-dev`. NO RELEASE. Chaque recherche WEB a son propre périmètre. Une seule représentation additive par périmètre, écrite sous verrou de transaction. Un agrégat ambigu reste hors des totaux, et sa limite reste visible. La sauvegarde d'avant migration a été restaurée sur une base isolée puis supprimée : 2398 observations, schéma sans les colonnes 033. DEV et RECETTE n'ont pas été restaurés. B1 et B2 restent ouverts. Activité LIVE et refonte Consommation non construites. N08 NOT RUN. Le BUILD_ID du runtime consolidé est ajouté après construction.
+
 ## ÉTAT COURANT — 14/12/2026 — TRA-01 ensemble 1, socle

 Socle de traçabilité et de FinOps sur `feat/next-observability-finops`. Source construite `eb6b5c916bdefb3b32ddead6566fd05c85e73d3e`. Arbre web `d5185ecca386564925c44621b2e8b31581dcd162`. BUILD_ID `LDE1upXkEsj2fahHtGYI3`. DEV `http://127.0.0.1:3100`, pid 6738. Migration additive `033_provider_usage_accounting_scope` appliquée à DEV et à `sfia_next_e2e`. 2398 observations DEV conservées, sans rôle inventé. RECETTE non migrée, port 3200, pid 39419. Version `0.0.0-dev`. NO RELEASE. Schéma 033. B1 et B2 restent ouverts. Activité LIVE et refonte Consommation non construites. N08 NOT RUN.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
index 434538ae1..3ab057987 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
@@ -188,6 +188,8 @@ export async function listActivityEvents(input: {
   ownerPilotId: string;
   turnCommandId: string;
   afterSequence?: number;
+  /** When set, return at most this many events and signal continuation. */
+  limit?: number;
 }) {
   const turn = (
     await db
@@ -201,34 +203,54 @@ export async function listActivityEvents(input: {
     throw new StudioError("ACCESS_DENIED", "Tour d'un autre Pilote");
   }

-  const rows = await db
+  const cap =
+    input.limit != null && input.limit > 0 ? Math.min(Math.floor(input.limit), 200) : null;
+  const where = and(
+    eq(noraActivityEvents.turnCommandId, input.turnCommandId),
+    ...(input.afterSequence != null
+      ? [gt(noraActivityEvents.sequence, input.afterSequence)]
+      : []),
+  );
+  const ordered = db
     .select()
     .from(noraActivityEvents)
-    .where(
-      and(
-        eq(noraActivityEvents.turnCommandId, input.turnCommandId),
-        ...(input.afterSequence != null
-          ? [gt(noraActivityEvents.sequence, input.afterSequence)]
-          : []),
-      ),
-    )
+    .where(where)
     .orderBy(asc(noraActivityEvents.sequence));
+  const fetched = cap != null ? await ordered.limit(cap + 1) : await ordered;
+  const hasMore = cap != null && fetched.length > cap;
+  const rows = hasMore ? fetched.slice(0, cap!) : fetched;

   return {
     turnCommandId: turn.id,
     turnStatus: turn.status,
     generationId: turn.generationId,
-    events: rows.map((r) => ({
-      id: r.id,
-      sequence: r.sequence,
-      phase: r.phase,
-      nature: r.nature,
-      status: r.status,
-      summary: r.summary,
-      detail: JSON.parse(r.detailJson || "{}") as Record<string, unknown>,
-      sourceRef: r.sourceRef,
-      createdAt: r.createdAt.toISOString(),
-    })),
+    hasMore,
+    nextAfterSequence: rows.at(-1)?.sequence ?? null,
+    events: rows.map((r) => {
+      const detail = JSON.parse(r.detailJson || "{}") as Record<string, unknown>;
+      const actor = detail.actor;
+      return {
+        id: r.id,
+        sequence: r.sequence,
+        phase: r.phase,
+        nature: r.nature,
+        status: r.status,
+        summary: r.summary,
+        detail,
+        sourceRef: r.sourceRef,
+        createdAt: r.createdAt.toISOString(),
+        recordedAt: r.createdAt.toISOString(),
+        occurredAt: typeof detail.occurredAt === "string" ? detail.occurredAt : null,
+        actor:
+          actor === "NORA" || actor === "SPECIALIST" || actor === "STUDIO" || actor === "UNKNOWN"
+            ? actor
+            : "UNKNOWN",
+        operationRef: typeof detail.operationId === "string" ? detail.operationId : null,
+        invocationRef: typeof detail.invocationId === "string" ? detail.invocationId : null,
+        missionRef: typeof detail.missionId === "string" ? detail.missionId : null,
+        workRef: typeof detail.workId === "string" ? detail.workId : null,
+      };
+    }),
   };
 }

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/bounded-judgment.ts b/projects/sfia-studio-next/web/src/domains/conversation/bounded-judgment.ts
index e1f433e6c..e1b87e000 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/bounded-judgment.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/bounded-judgment.ts
@@ -330,6 +330,9 @@ export async function runBoundedJudgment(input: {
 }): Promise<BoundedJudgmentResult> {
   const req = input.request;
   const band = req.uncertaintyBand ?? { lo: 0.35, hi: 0.65 };
+  const { randomUUID } = await import("node:crypto");
+  const decisionsScopeId = `bj:${randomUUID()}`;
+  const fallbackScopeId = `bj:${randomUUID()}`;
   const inputText = `Evidence:\n${req.evidence}\n\nAnswer only the named question.`;

   let decisionsResult: BoundedJudgmentResult | null = null;
@@ -379,7 +382,7 @@ export async function runBoundedJudgment(input: {
         kind: req.kind,
       })
     ) {
-      await recordBoundedJudgmentFinops(decisionsResult);
+      await recordBoundedJudgmentFinops(decisionsResult, decisionsScopeId);
       return decisionsResult;
     }
   } catch (e) {
@@ -496,7 +499,7 @@ For predicate, value must be boolean true/false — never the strings "true"/"fa
         model: input.modelResponses ?? "gpt-6-luna",
       },
     };
-    await recordBoundedJudgmentFinops(fallbackResult);
+    await recordBoundedJudgmentFinops(fallbackResult, fallbackScopeId);
     return fallbackResult;
   } catch (e) {
     return {
@@ -515,14 +518,17 @@ For predicate, value must be boolean true/false — never the strings "true"/"fa

 async function recordBoundedJudgmentFinops(
   result: BoundedJudgmentResult,
+  accountingScopeId: string,
 ): Promise<void> {
   try {
-    const { randomUUID } = await import("node:crypto");
-    const { recordProviderUsageObservation, buildIdempotencyKey } = await import(
-      "@/domains/conversation/usage-accounting"
-    );
-    const attemptId = randomUUID();
+    const { recordProviderUsageObservation, buildIdempotencyKey, buildAccountingIdempotencyKey } =
+      await import("@/domains/conversation/usage-accounting");
+    const attemptId = accountingScopeId.slice(3);
+    const lane = process.env.STUDIO_LANE || "DEV";
     await recordProviderUsageObservation({
+      accountingScopeId,
+      accountingRole: "CONTRIBUTION",
+      attemptId,
       operation:
         result.source === "decisions"
           ? "bounded_judgment.decisions"
@@ -534,13 +540,20 @@ async function recordBoundedJudgmentFinops(
       status: "succeeded",
       granularity: "REQUEST",
       costCoverage: "PARTIAL",
-      idempotencyKey: buildIdempotencyKey({
-        granularity: "REQUEST",
-        lane: process.env.STUDIO_LANE || "DEV",
-        operation: `bounded_judgment.${result.source}`,
-        attemptId,
-        callOrdinal: 0,
+      idempotencyKey: buildAccountingIdempotencyKey({
+        lane,
+        accountingScopeId,
+        slot: "contribution:request:0",
       }),
+      legacyIdempotencyKeys: [
+        buildIdempotencyKey({
+          granularity: "REQUEST",
+          lane,
+          operation: `bounded_judgment.${result.source}`,
+          attemptId,
+          callOrdinal: 0,
+        }),
+      ],
       limits: [
         "NOT_D6_HUMAN_DECISION",
         "BOUNDED_JUDGMENT",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
index 5601d7db4..48f3444e8 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
@@ -209,6 +209,8 @@ export function launchPreparedSpecialist(input: {
           effort: prepared.effort,
         });
         if (!admission.ok) throw new Error(admission.reason);
+        const { bindAccountingScope } = await import("./provider-emission-frontier");
+        bindAccountingScope(`msn:${missionId}`);
         let result: { finalOutput?: unknown } | null = null;
         const record = async (status: "succeeded" | "failed" | "interrupted") => {
           if (!input.accounting) return;
@@ -223,7 +225,18 @@ export function launchPreparedSpecialist(input: {
               ...input.accounting,
             });
           } catch {
-            /* observation must not hide the mission result */
+            try {
+              const { emitObs } = await import("@/lib/observability");
+              emitObs({
+                event_name: "finops.observation_lost",
+                component: "cognitive_mission",
+                outcome: "DIAGNOSTIC_INCOMPLETE",
+                mission_id: missionId,
+                accounting_scope_id: `msn:${missionId}`,
+              });
+            } catch {
+              /* diagnostic loss stays non-blocking */
+            }
           }
         };
         try {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
index c6adac197..2e2e88215 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
@@ -273,6 +273,8 @@ type FrontierStore = {
    * Shared by reference with child invocations. Not a second ledger.
    */
   cognitiveGuard: CognitiveResourceGuard | null;
+  /** Financial scope of the operation that owns this invocation. Not the branch id. */
+  accountingScopeId: string | null;
 };

 /**
@@ -549,6 +551,7 @@ function emptyStore(): FrontierStore {
     continuity: { studio: null, chain: null },
     durableEmission: null,
     cognitiveGuard: null,
+    accountingScopeId: null,
   };
 }

@@ -1386,14 +1389,22 @@ function snapshotOf(rec: HttpAttemptRecord): HttpAttemptSnapshot {
   };
 }

-function attemptBranchIdentity(): { branchId: string; accountingScopeId: string } {
-  const invocationId = store().invocationId;
+function attemptBranchIdentity(): { branchId: string; accountingScopeId?: string } {
+  const current = store();
+  const scope = current.accountingScopeId?.trim();
   return {
-    branchId: invocationId,
-    accountingScopeId: `inv:${invocationId}`,
+    branchId: current.invocationId,
+    ...(scope ? { accountingScopeId: scope } : {}),
   };
 }

+/** Bind the financial scope for attempts opened from this invocation. */
+export function bindAccountingScope(scopeId: string | null): void {
+  const current = getFrontierAlsStore();
+  if (!current) return;
+  current.accountingScopeId = scopeId?.trim() || null;
+}
+
 export type EmissionObservation = {
   attempts: HttpAttemptSnapshot[];
   /** False while a child branch is still inside its scope. */
@@ -2587,6 +2598,7 @@ export function __resetProviderEmissionFrontierForTests(): void {
     s.nativeInputCount = null;
     s.durableEmission = null;
     s.cognitiveGuard = null;
+    s.accountingScopeId = null;
   }
   processCampaignRegistry.clear();
   // A test reset may delete only the isolated file it created.
@@ -2624,6 +2636,7 @@ function invocationChildStore(
     continuity: { studio: null, chain: null },
     durableEmission: parent.durableEmission,
     cognitiveGuard: parent.cognitiveGuard,
+    accountingScopeId: branch === "child" ? null : parent.accountingScopeId,
   };
 }

@@ -3181,7 +3194,9 @@ export function createFrontierAwareFetch(
           hold: {
             emissionId: reservation.attemptId,
             branchId: alsStore.invocationId,
-            accountingScopeId: `inv:${alsStore.invocationId}`,
+            ...(alsStore.accountingScopeId
+              ? { accountingScopeId: alsStore.accountingScopeId }
+              : {}),
             phase: "RESERVED",
             reservedInput: reservation.reservedInputTokens,
             reservedOutput: reservation.reservedOutputTokens,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts b/projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts
index 46ff86678..5774e329a 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts
@@ -652,17 +652,24 @@ async function executeDirectPublicWebSearch(
         limits: ["WEB_SEARCH_OPENAI_CLIENT_UNAVAILABLE", "WEB_LIVE_SEARCH_BLOCKED"],
       };
     }
-    response = await client.responses.create({
-      model: modelRequested,
-      reasoning: { effort: effortRequested as "low" | "medium" | "high" },
-      tools: [
-        {
-          type: "web_search",
-          search_context_size: PUBLIC_WEB_DIRECT_SEARCH.searchContextSize,
-        },
-      ],
-      input: query,
-    });
+    const { bindAccountingScope } = await import("./provider-emission-frontier");
+    const webScope = `web:${generationId}`;
+    bindAccountingScope(webScope);
+    try {
+      response = await client.responses.create({
+        model: modelRequested,
+        reasoning: { effort: effortRequested as "low" | "medium" | "high" },
+        tools: [
+          {
+            type: "web_search",
+            search_context_size: PUBLIC_WEB_DIRECT_SEARCH.searchContextSize,
+          },
+        ],
+        input: query,
+      });
+    } finally {
+      bindAccountingScope(null);
+    }
   } catch (e) {
     // FinOps — record failed attempt (uncertain usage when SDK has none).
     try {
@@ -672,6 +679,9 @@ async function executeDirectPublicWebSearch(
         status: "failed",
         granularity: "REQUEST",
         operation: "public_web.isolated_search",
+        accountingScopeId: `web:${generationId}`,
+        accountingRole: "CONTRIBUTION",
+        observedAt: new Date(started),
         attemptId,
         generationId,
         cognitiveWorkId: finops?.cognitiveWorkId ?? null,
@@ -728,6 +738,8 @@ async function executeDirectPublicWebSearch(
       runResult: response,
       status: "succeeded",
       operation: "public_web.isolated_search",
+      accountingScopeId: `web:${generationId}`,
+      occurredAt: new Date(started),
       attemptId,
       generationId,
       cognitiveWorkId: finops?.cognitiveWorkId ?? null,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index e1b7563ee..8f56c5503 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -1845,6 +1845,32 @@ export async function runNoraCognitiveTurn(
         const suspendQualification = unavailableQualification(
           "RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION",
         );
+        if (input.conversationId && input.turnCommandId) {
+          try {
+            const { appendActivityEvent } = await import("./activity-projection");
+            await appendActivityEvent({
+              conversationId: input.conversationId,
+              turnCommandId: input.turnCommandId,
+              ownerPilotId: input.pilotId,
+              phase: "allocation.refusal",
+              nature: "OBSERVED",
+              status: "LIMITED",
+              summary: `Allocation refusée ${refusedModel}`,
+              detail: {
+                version: 1,
+                workId: work.id,
+                actor: "STUDIO",
+                proposedModel: work.state.proposedCognitiveModel ?? null,
+                proposedEffort: work.state.proposedCognitiveEffort ?? null,
+                admittedModel: null,
+                reasonCodes: ["RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION"],
+                disposition: "REFUSED",
+              },
+            });
+          } catch {
+            /* a missed refusal fact must not start a provider call */
+          }
+        }
         segmentBox.reply = {
           content: suspendReplyText,
           status: "INTERRUPTED",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 6c3120c34..96a09d6f9 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -3457,6 +3457,7 @@ export async function postUserMessageAndNora(
                   proposals: runnableIds.length,
                   written,
                   actor: "NORA",
+                  disposition: written > 0 ? "EFFECT_CONFIRMED" : "NO_DURABLE_EFFECT",
                 },
               });
             } catch {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
index 892c1ff5a..27564a13e 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
@@ -1,3 +1,4 @@
+import { AsyncLocalStorage } from "node:async_hooks";
 import { createHash, randomUUID } from "node:crypto";
 import { and, eq, inArray, isNull, sql } from "drizzle-orm";
 import { db } from "@/db/client";
@@ -32,6 +33,26 @@ function httpAttemptLimitMarker(attemptId: string): string {
   return `HTTP_ATTEMPT:${attemptId}`;
 }

+type UsageWriter = typeof db;
+const usageWriter = new AsyncLocalStorage<UsageWriter>();
+
+function activeDb(): UsageWriter {
+  return usageWriter.getStore() ?? db;
+}
+
+/** One scope, one additive representation. The lock dies with the transaction. */
+export async function withAccountingTransaction<T>(
+  scopeId: string | null | undefined,
+  fn: () => Promise<T>,
+): Promise<T> {
+  if (!scopeId?.trim() || usageWriter.getStore()) return fn();
+  if (typeof db.transaction !== "function") return usageWriter.run(db, fn);
+  return db.transaction(async (tx) => {
+    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${scopeId}))`);
+    return usageWriter.run(tx as unknown as UsageWriter, fn);
+  });
+}
+
 export type CostCoverage = "KNOWN" | "PARTIAL" | "UNKNOWN";

 export type ProviderUsageObservationStatus =
@@ -154,9 +175,25 @@ export function buildAccountingIdempotencyKey(input: {
  */
 export function selectAccountingAttempts(
   attempts: readonly HttpAttemptSnapshot[],
-  invocationId: string | null | undefined,
+  invocationOrScope:
+    | string
+    | null
+    | undefined
+    | { invocationId?: string | null; accountingScopeId?: string | null },
 ): HttpAttemptSnapshot[] {
-  const current = invocationId?.trim() || "";
+  if (invocationOrScope && typeof invocationOrScope === "object") {
+    const scope = invocationOrScope.accountingScopeId?.trim() || "";
+    const branch = invocationOrScope.invocationId?.trim() || "";
+    return attempts.filter((attempt) => {
+      const attemptScope = attempt.accountingScopeId?.trim() || "";
+      if (scope && attemptScope) return attemptScope === scope;
+      if (attemptScope && scope && attemptScope !== scope) return false;
+      if (attemptScope && !scope) return false;
+      if (!branch) return !attemptScope;
+      return !attempt.branchId || attempt.branchId === branch;
+    });
+  }
+  const current = invocationOrScope?.trim() || "";
   if (!current) return [...attempts];
   return attempts.filter((attempt) => !attempt.branchId || attempt.branchId === current);
 }
@@ -186,7 +223,7 @@ async function reuseStableEmission(
   });
   const keys = attributedKey === stableKey ? [attributedKey] : [stableKey, attributedKey];
   const existing = (
-    await db
+    await activeDb()
       .select({
         id: providerUsageObservations.id,
         cognitiveWorkId: providerUsageObservations.cognitiveWorkId,
@@ -200,7 +237,7 @@ async function reuseStableEmission(
   const nextWork = existing.cognitiveWorkId ?? patch.cognitiveWorkId ?? null;
   const nextSegment = existing.segmentIndex ?? patch.segmentIndex ?? null;
   if (nextWork !== existing.cognitiveWorkId || nextSegment !== existing.segmentIndex) {
-    await db
+    await activeDb()
       .update(providerUsageObservations)
       .set({ cognitiveWorkId: nextWork, segmentIndex: nextSegment })
       .where(
@@ -542,7 +579,7 @@ export async function attributeConsumedProbeUsage(
     segmentIndex: claim.segmentIndex ?? null,
   };
   const work = (
-    await db
+    await activeDb()
       .select({
         id: cognitiveWorks.id,
         ownerPilotId: cognitiveWorks.ownerPilotId,
@@ -600,7 +637,7 @@ export async function attributeConsumedProbeUsage(
       }
     }
     const marker = parentGenerationMarker(generationId).replace(/[\\%_]/g, (char) => `\\${char}`);
-    const childCandidates = await db
+    const childCandidates = await activeDb()
         .select({
           id: providerUsageObservations.id,
           cognitiveWorkId: providerUsageObservations.cognitiveWorkId,
@@ -659,7 +696,7 @@ export async function attributeConsumedProbeUsage(
     let updated = 0;
     for (const row of found) {
       if (row.cognitiveWorkId) continue;
-      const written = await db
+      const written = await activeDb()
         .update(providerUsageObservations)
         .set({
           cognitiveWorkId,
@@ -689,6 +726,11 @@ export async function attributeConsumedProbeUsage(
 export async function recordProviderUsageObservation(
   input: ProviderUsageObservationInput,
 ): Promise<RecordProviderUsageObservationResult> {
+  if (input.accountingScopeId?.trim() && !usageWriter.getStore()) {
+    return withAccountingTransaction(input.accountingScopeId, () =>
+      recordProviderUsageObservation(input),
+    );
+  }
   const { model: modelForTariff, modelAppliedUnverified } = resolveTariffModel(input);
   const usageSlice = {
     inputTokens: input.inputTokens ?? null,
@@ -737,7 +779,7 @@ export async function recordProviderUsageObservation(
   }
   if (input.legacyIdempotencyKeys?.length) {
     const prior = (
-      await db
+      await activeDb()
         .select({ id: providerUsageObservations.id })
         .from(providerUsageObservations)
         .where(inArray(providerUsageObservations.idempotencyKey, input.legacyIdempotencyKeys))
@@ -746,7 +788,60 @@ export async function recordProviderUsageObservation(
     if (prior) return { inserted: false, id: prior.id };
   }

-  const inserted = await db
+  let accountingRole = input.accountingRole ?? null;
+  let limitsForRow = mergedLimits;
+  if (input.accountingScopeId && accountingRole === "CONTRIBUTION") {
+    const siblings = await activeDb()
+      .select({
+        id: providerUsageObservations.id,
+        granularity: providerUsageObservations.granularity,
+        accountingRole: providerUsageObservations.accountingRole,
+        limitsJson: providerUsageObservations.limitsJson,
+      })
+      .from(providerUsageObservations)
+      .where(eq(providerUsageObservations.accountingScopeId, input.accountingScopeId));
+    const additive = siblings.filter(
+      (row) =>
+        row.accountingRole === "CONTRIBUTION" &&
+        !row.limitsJson?.includes("HTTP_ATTEMPT_CORRELATION_ONLY") &&
+        !row.limitsJson?.includes("GENERATION_DURATION_ONLY"),
+    );
+    const addingRequests =
+      input.granularity === "REQUEST" && !limitsForRow.includes("HTTP_ATTEMPT_CORRELATION_ONLY");
+    const addingAggregate =
+      input.granularity === "GENERATION_AGGREGATE" &&
+      !limitsForRow.includes("GENERATION_DURATION_ONLY");
+    if (
+      addingAggregate &&
+      additive.some(
+        (row) => row.granularity === "REQUEST" || row.granularity === "GENERATION_AGGREGATE",
+      )
+    ) {
+      accountingRole = "DETAIL";
+      limitsForRow = uniqueLimits([
+        ...limitsForRow,
+        "HTTP_ATTEMPT_CORRELATION_ONLY",
+        "SUPERSEDED_REPRESENTATION",
+      ]);
+    }
+    if (addingRequests) {
+      for (const row of additive.filter((item) => item.granularity === "GENERATION_AGGREGATE")) {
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
+  }
+
+  const inserted = await activeDb()
     .insert(providerUsageObservations)
     .values({
       id,
@@ -784,9 +879,9 @@ export async function recordProviderUsageObservation(
       providerResponseId: input.providerResponseId ?? null,
       idempotencyKey: input.idempotencyKey,
       errorCategory: input.errorCategory ?? null,
-      limitsJson: mergedLimits,
+      limitsJson: limitsForRow,
       accountingScopeId: input.accountingScopeId ?? null,
-      accountingRole: input.accountingRole ?? null,
+      accountingRole,
       observedAt: input.observedAt ?? null,
       observationContext: parsedContext,
       createdAt: new Date(),
@@ -836,6 +931,8 @@ export type NoraProviderUsageHookInput = {
   parentOperationId?: string | null;
   overlapUnresolved?: boolean;
   observationContext?: ObservationContextV1 | null;
+  /** Occurrence instant when the caller actually measured it. Not the insert time. */
+  occurredAt?: Date | null;
 };

 function currentInvocationId(input: NoraProviderUsageHookInput): string | null {
@@ -844,10 +941,13 @@ function currentInvocationId(input: NoraProviderUsageHookInput): string | null {

 function resolvedAccountingScopeId(input: NoraProviderUsageHookInput): string | null {
   if (input.accountingScopeId?.trim()) return input.accountingScopeId.trim();
-  return (
-    accountingScopeFromInvocation(currentInvocationId(input)) ??
-    (input.generationId?.trim() ? `gen:${input.generationId.trim()}` : null)
-  );
+  const generationId = input.generationId?.trim() || "";
+  if (generationId.startsWith("msn:")) return generationId;
+  if (generationId.startsWith("web-gen-") || input.operation === "public_web.isolated_search") {
+    return generationId ? `web:${generationId}` : null;
+  }
+  if (generationId) return `gen:${generationId}`;
+  return accountingScopeFromInvocation(currentInvocationId(input));
 }

 function accountingWrite(
@@ -919,7 +1019,7 @@ function accountingWrite(
     lane,
     accountingScopeId,
     accountingRole: accountingScopeId ? role : null,
-    observedAt: accountingScopeId ? new Date() : null,
+    observedAt: input.occurredAt ?? null,
     observationContext: context,
     idempotencyKey: accountingScopeId
       ? buildAccountingIdempotencyKey({
@@ -1089,6 +1189,11 @@ async function recordPerRequestUsages(
 export async function recordNoraProviderUsageFromRunResult(
   input: NoraProviderUsageHookInput,
 ): Promise<RecordProviderUsageObservationResult> {
+  if (!usageWriter.getStore()) {
+    return withAccountingTransaction(resolvedAccountingScopeId(input), () =>
+      recordNoraProviderUsageFromRunResult(input),
+    );
+  }
   const snapshot = extractProviderUsageFromRunResult(input.runResult);
   const baseLimits = [
     ...snapshot.limits,
@@ -1210,7 +1315,7 @@ async function recordNativeBranchContributions(
       lane,
       accountingScopeId: parentScope,
       accountingRole: "CONTRIBUTION",
-      observedAt: new Date(),
+      observedAt: input.occurredAt ?? null,
       idempotencyKey: buildAccountingIdempotencyKey({
         lane,
         accountingScopeId: parentScope,
@@ -1240,6 +1345,11 @@ async function recordNativeBranchContributions(
 export async function recordNoraProviderUsageWithHttpCorrelation(
   input: NoraProviderUsageHookInput,
 ): Promise<RecordProviderUsageObservationResult> {
+  if (!usageWriter.getStore()) {
+    return withAccountingTransaction(resolvedAccountingScopeId(input), () =>
+      recordNoraProviderUsageWithHttpCorrelation(input),
+    );
+  }
   const generationId = input.generationId?.trim() ?? "";
   let release: () => void = () => {};
   const gate = new Promise<void>((resolve) => {
@@ -1264,7 +1374,17 @@ async function recordNoraProviderUsageWithHttpCorrelationBody(
   const visible = (
     observation.collectionComplete ? observeOwnAttempts() : getHttpAttemptsSnapshot()
   ).filter((attempt) => attempt.state === "COMMITTED" || attempt.state === "UNCERTAIN");
-  const httpAttempts = selectAccountingAttempts(visible, invocationId);
+  const httpAttempts = selectAccountingAttempts(visible, {
+    invocationId,
+    accountingScopeId: resolvedAccountingScopeId(input),
+  });
+  const usagePreview = extractProviderUsageFromRunResult(input.runResult);
+  if (usagePreview.inputTokens == null && usagePreview.outputTokens == null) {
+    await recordNativeBranchContributions(
+      { ...input, overlapUnresolved: false, accountingRole: "CONTRIBUTION" },
+      httpAttempts,
+    );
+  }
   const foreignBranch = attemptsIncludeForeignBranch(visible, invocationId);
   if (foreignBranch) {
     input = {
diff --git a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
index 48d9a266c..32e50e96f 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
@@ -302,10 +302,11 @@ export type CostRow = {
 };

 export type TokenRow = {
-  totalTokens: number | null;
-  inputTokens: number | null;
-  outputTokens: number | null;
+  totalTokens?: number | null;
+  inputTokens?: number | null;
+  outputTokens?: number | null;
   limitsJson?: string[] | null;
+  accountingRole?: string | null;
 };

 export function tokenTotalForRow(row: TokenRow): number | null {
@@ -358,11 +359,38 @@ export function aggregateEstimatedCost(rows: CostRow[]): MeasuredValue<number> {
   return { kind: "known", value: sum };
 }

+const COVERAGE_LIMITS = [
+  "OVERLAP_UNRESOLVED",
+  "PROVIDER_USAGE_UNAVAILABLE",
+  "EMISSION_COLLECTION_INCOMPLETE",
+  "USAGE_UNCERTAIN",
+  "PER_REQUEST_USAGE_UNAVAILABLE",
+  "REQUEST_COUNT_UNKNOWN",
+];
+
+/** Limits that must survive exclusion of non-additive rows. */
+export function finOpsCoverageLimits(
+  rows: Array<{ limitsJson?: string[] | null }>,
+): string[] {
+  const found = new Set<string>();
+  for (const row of rows) {
+    for (const limit of row.limitsJson ?? []) {
+      if (COVERAGE_LIMITS.includes(limit)) found.add(limit);
+    }
+  }
+  return [...found];
+}
+
 export function aggregateTokenTotal(rows: TokenRow[]): MeasuredValue<number> {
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
   let hasUnknown = false;
   for (const r of billable) {
@@ -376,8 +404,14 @@ export function aggregateTokenTotal(rows: TokenRow[]): MeasuredValue<number> {
   if (sum === 0 && hasUnknown && billable.length > 0) {
     return { kind: "unknown", reason: "Tokens non recensés" };
   }
-  if (hasUnknown) {
-    return { kind: "partial", value: sum, note: "Tokens partiellement recensés" };
+  if (hasUnknown || coverageLimits.length) {
+    const note = [
+      hasUnknown ? "Tokens partiellement recensés" : "",
+      ...coverageLimits,
+    ]
+      .filter(Boolean)
+      .join(", ");
+    return { kind: "partial", value: sum, note };
   }
   return { kind: "known", value: sum };
 }
diff --git a/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts b/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
index fa427167c..a030d1812 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
@@ -829,6 +829,15 @@ export type FinOpsWorkDetailDto = {
     costCoverage: string;
   }>;
   tariffVersion: string | null;
+  /** One entry per accounting scope. DETAIL rows explain quality and are not in kpis. */
+  accountingScopes: Array<{
+    accountingScopeId: string | null;
+    actor: string | null;
+    operation: string | null;
+    role: string | null;
+    tokens: MeasuredValue<number>;
+    limits: string[];
+  }>;
 };

 export async function loadFinOpsWorkDetail(
@@ -962,5 +971,46 @@ export async function loadFinOpsWorkDetail(
       costCoverage: r.costCoverage,
     })),
     tariffVersion: rows.find((r) => r.tariffVersion)?.tariffVersion ?? null,
+    accountingScopes: groupAccountingScopes(rows),
   };
 }
+
+function groupAccountingScopes(
+  rows: Array<{
+    accountingScopeId?: string | null;
+    accountingRole?: string | null;
+    operation?: string | null;
+    observationContext?: unknown;
+    limitsJson?: string[] | null;
+    inputTokens?: number | null;
+    outputTokens?: number | null;
+    totalTokens?: number | null;
+    granularity?: string | null;
+  }>,
+) {
+  const groups = new Map<string, typeof rows>();
+  for (const row of rows) {
+    const key = row.accountingScopeId?.trim() || "";
+    const list = groups.get(key) ?? [];
+    list.push(row);
+    groups.set(key, list);
+  }
+  return [...groups.entries()].map(([scope, slice]) => {
+    const context = slice.find((row) => row.observationContext)?.observationContext;
+    const actor =
+      context && typeof context === "object" && "actor" in context
+        ? String((context as { actor?: unknown }).actor ?? "")
+        : null;
+    const limits = [...new Set(slice.flatMap((row) => row.limitsJson ?? []))];
+    return {
+      accountingScopeId: scope || null,
+      actor,
+      operation: slice.find((row) => row.operation)?.operation ?? null,
+      role: slice.some((row) => row.accountingRole === "CONTRIBUTION")
+        ? "CONTRIBUTION"
+        : slice[0]?.accountingRole ?? null,
+      tokens: aggregateTokenTotal(slice),
+      limits,
+    };
+  });
+}
diff --git a/projects/sfia-studio-next/web/tests/integration/tra01-accounting-consolidation.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/tra01-accounting-consolidation.pg.test.ts
new file mode 100644
index 000000000..3985171b3
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/tra01-accounting-consolidation.pg.test.ts
@@ -0,0 +1,150 @@
+/**
+ * TRA-01 consolidation — persisted scopes, one additive representation, partial coverage.
+ */
+import { beforeAll, describe, expect, it } from "vitest";
+import { config } from "dotenv";
+config({ path: ".env.local" });
+
+import { eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import { providerUsageObservations } from "@/db/schema";
+import { aggregateTokenTotal } from "@/domains/finops/usage-projection";
+import {
+  recordProviderUsageObservation,
+  buildAccountingIdempotencyKey,
+} from "@/domains/conversation/usage-accounting";
+
+describe("TRA-01 accounting consolidation (PostgreSQL)", () => {
+  beforeAll(() => {
+    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
+    process.env.STUDIO_LANE = "DEV";
+  });
+
+  it("keeps two web scopes and does not double a replay", async () => {
+    const stamp = Date.now();
+    const firstScope = `web:web-gen-${stamp}-a`;
+    const secondScope = `web:web-gen-${stamp}-b`;
+    const lane = "DEV";
+    const write = (scope: string, tokens: number) =>
+      recordProviderUsageObservation({
+        lane,
+        operation: "public_web.isolated_search",
+        accountingScopeId: scope,
+        accountingRole: "CONTRIBUTION",
+        status: "succeeded",
+        granularity: "REQUEST",
+        modelRequested: "gpt-6.1-terra",
+        modelApplied: null,
+        inputTokens: tokens,
+        outputTokens: 0,
+        costCoverage: "PARTIAL",
+        idempotencyKey: buildAccountingIdempotencyKey({
+          lane,
+          accountingScopeId: scope,
+          slot: "contribution:request:0",
+        }),
+        limits: ["WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF", "DISJOINT_SERVICE_SCOPE"],
+      });
+
+    await write(firstScope, 20);
+    await write(secondScope, 30);
+    await write(firstScope, 20);
+
+    const rows = await db
+      .select()
+      .from(providerUsageObservations)
+      .where(eq(providerUsageObservations.operation, "public_web.isolated_search"));
+    const mine = rows.filter((row) =>
+      [firstScope, secondScope].includes(row.accountingScopeId ?? ""),
+    );
+    expect(mine).toHaveLength(2);
+    const total = aggregateTokenTotal(mine);
+    expect(total.kind === "known" || total.kind === "partial").toBe(true);
+    if (total.kind === "known" || total.kind === "partial") expect(total.value).toBe(50);
+  });
+
+  it("keeps a single additive aggregate when two finalisations race", async () => {
+    const scope = `gen:race-${Date.now()}`;
+    const lane = "DEV";
+    const write = (slot: string) =>
+      recordProviderUsageObservation({
+        lane,
+        operation: "nora.generate_reply",
+        accountingScopeId: scope,
+        accountingRole: "CONTRIBUTION",
+        status: "succeeded",
+        granularity: "GENERATION_AGGREGATE",
+        modelRequested: "gpt-6-luna",
+        inputTokens: 10,
+        outputTokens: 1,
+        idempotencyKey: buildAccountingIdempotencyKey({
+          lane,
+          accountingScopeId: scope,
+          slot,
+        }),
+        limits: [],
+      });
+    await Promise.all([write("contribution:aggregate"), write("contribution:aggregate:retry")]);
+    const rows = await db
+      .select()
+      .from(providerUsageObservations)
+      .where(eq(providerUsageObservations.accountingScopeId, scope));
+    const additive = rows.filter((row) => row.accountingRole === "CONTRIBUTION");
+    expect(additive).toHaveLength(1);
+    expect(aggregateTokenTotal(rows).kind === "partial" || aggregateTokenTotal(rows).kind === "known").toBe(
+      true,
+    );
+    const total = aggregateTokenTotal(rows);
+    if (total.kind === "known" || total.kind === "partial") expect(total.value).toBe(11);
+  });
+
+  it("replaces an aggregate with request detail without adding both", async () => {
+    const scope = `gen:transition-${Date.now()}`;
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
+      inputTokens: 150,
+      outputTokens: 0,
+      idempotencyKey: buildAccountingIdempotencyKey({
+        lane,
+        accountingScopeId: scope,
+        slot: "contribution:request:a",
+      }),
+      limits: ["NATIVE_BRANCH_MEASURE"],
+    });
+    const rows = await db
+      .select()
+      .from(providerUsageObservations)
+      .where(eq(providerUsageObservations.accountingScopeId, scope));
+    const aggregate = rows.find((row) => row.granularity === "GENERATION_AGGREGATE");
+    const request = rows.find((row) => row.granularity === "REQUEST");
+    expect(aggregate?.accountingRole).toBe("DETAIL");
+    expect(request?.accountingRole).toBe("CONTRIBUTION");
+    const total = aggregateTokenTotal(rows);
+    expect(total.kind === "known" || total.kind === "partial").toBe(true);
+    if (total.kind === "known" || total.kind === "partial") expect(total.value).toBe(150);
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-http-attempt-finops-correlation.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-http-attempt-finops-correlation.test.ts
index de0e2d59b..05bcf8b23 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-http-attempt-finops-correlation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-http-attempt-finops-correlation.test.ts
@@ -27,9 +27,10 @@ vi.mock("@/db/client", () => ({
   db: {
     select: () => ({
       from: () => ({
-        where: () => ({
-          limit: () => Promise.resolve([]),
-        }),
+        where: () => {
+          const rows = Promise.resolve([]);
+          return Object.assign(rows, { limit: () => Promise.resolve([]) });
+        },
       }),
     }),
     insert: () => ({
diff --git a/projects/sfia-studio-next/web/tests/unit/tra01-accounting-scope.test.ts b/projects/sfia-studio-next/web/tests/unit/tra01-accounting-scope.test.ts
index e0afba33b..6ba3943c1 100644
--- a/projects/sfia-studio-next/web/tests/unit/tra01-accounting-scope.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/tra01-accounting-scope.test.ts
@@ -6,6 +6,7 @@ import {
 } from "@/domains/conversation/usage-accounting";
 import { parseObservationContext } from "@/domains/conversation/observation-context";
 import {
+  aggregateTokenTotal,
   finOpsSliceModelLabel,
   isBillableFinOpsObservationRow,
 } from "@/domains/finops/usage-projection";
@@ -123,4 +124,38 @@ describe("TRA-01 accounting scope", () => {
     expect(audio?.serviceMeasures?.audioDurationMs).toBe(60000);
     expect(audio?.serviceMeasures?.audioBytes).toBe(1200);
   });
+
+  it("keeps a web scope out of the parent scope on the same branch", () => {
+    const attempts = [
+      attempt({ attemptId: "nora", branchId: "root-1", accountingScopeId: "gen:parent" }),
+      attempt({ attemptId: "web-a", branchId: "root-1", accountingScopeId: "web:web-gen-a" }),
+      attempt({ attemptId: "web-b", branchId: "root-1", accountingScopeId: "web:web-gen-b" }),
+    ];
+    expect(
+      selectAccountingAttempts(attempts, {
+        invocationId: "root-1",
+        accountingScopeId: "gen:parent",
+      }).map((row) => row.attemptId),
+    ).toEqual(["nora"]);
+    expect(
+      selectAccountingAttempts(attempts, {
+        invocationId: "root-1",
+        accountingScopeId: "web:web-gen-a",
+      }).map((row) => row.attemptId),
+    ).toEqual(["web-a"]);
+  });
+
+  it("does not add an ambiguous aggregate to attested contributions", () => {
+    const total = aggregateTokenTotal([
+      {
+        accountingRole: "DETAIL",
+        totalTokens: 500_000,
+        limitsJson: ["OVERLAP_UNRESOLVED", "HTTP_ATTEMPT_CORRELATION_ONLY"],
+      },
+      { accountingRole: "CONTRIBUTION", inputTokens: 150_000, outputTokens: 0, limitsJson: [] },
+      { accountingRole: "CONTRIBUTION", inputTokens: 200_000, outputTokens: 0, limitsJson: [] },
+    ]);
+    expect(total.kind).toBe("partial");
+    if (total.kind === "partial") expect(total.value).toBe(350_000);
+  });
 });
```

## 12. Diff documentaire 32e9c79ac..16e43be01

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
index 26401beb3..4896137ec 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
@@ -11,8 +11,10 @@
 | Schéma | `033_provider_usage_accounting_scope` |
 | Source construite | `eb6b5c916bdefb3b32ddead6566fd05c85e73d3e` |
 | Arbre web | `d5185ecca386564925c44621b2e8b31581dcd162` |
-| BUILD_ID | `LDE1upXkEsj2fahHtGYI3` |
-| DEV | `http://127.0.0.1:3100` pid 6738 |
+| BUILD_ID consolidé | `o07HSRYd0P7Sa0hxMq3FB` |
+| Source consolidée | `32e9c79acb8e46af00a231175170e7f2b8bf2bb8` |
+| Arbre web consolidé | `5fab1ebff0a26ced34d85ce6741acc30ab7236c3` |
+| DEV | `http://127.0.0.1:3100` pid 27908 |
 | Activité LIVE | NOT IMPLEMENTED dans cet ensemble |
 | Consommation et coûts | refonte NOT STARTED |
 | B1 / B2 | ouverts. L'instrumentation ne prouve pas le comportement cognitif. |
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index b1bd02fe8..40a2b973a 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,6 +1,6 @@
 ## ÉTAT COURANT — 14/12/2026 — TRA-01 ensemble 1, consolidation

-Consolidation des écarts E1 à E6 sur `feat/next-observability-finops`, sans nouvelle migration. Schéma `033_provider_usage_accounting_scope`. Version `0.0.0-dev`. NO RELEASE. Chaque recherche WEB a son propre périmètre. Une seule représentation additive par périmètre, écrite sous verrou de transaction. Un agrégat ambigu reste hors des totaux, et sa limite reste visible. La sauvegarde d'avant migration a été restaurée sur une base isolée puis supprimée : 2398 observations, schéma sans les colonnes 033. DEV et RECETTE n'ont pas été restaurés. B1 et B2 restent ouverts. Activité LIVE et refonte Consommation non construites. N08 NOT RUN. Le BUILD_ID du runtime consolidé est ajouté après construction.
+Consolidation des écarts E1 à E6 sur `feat/next-observability-finops`. Source construite `32e9c79acb8e46af00a231175170e7f2b8bf2bb8`. Arbre web `5fab1ebff0a26ced34d85ce6741acc30ab7236c3`. BUILD_ID `o07HSRYd0P7Sa0hxMq3FB`. DEV `http://127.0.0.1:3100`, pid 27908. Schéma `033_provider_usage_accounting_scope`, aucune nouvelle migration. Version `0.0.0-dev`. NO RELEASE. Chaque recherche WEB a son propre périmètre. Une seule représentation additive par périmètre, écrite sous verrou de transaction. Un agrégat ambigu reste hors des totaux, et sa limite reste visible. La sauvegarde d'avant migration a été restaurée sur une base isolée puis supprimée : 2398 observations, schéma sans les colonnes 033. DEV et RECETTE n'ont pas été restaurés. RECETTE pid 39419, port 3200. B1 et B2 restent ouverts. Activité LIVE et refonte Consommation non construites. N08 NOT RUN.

 ## ÉTAT COURANT — 14/12/2026 — TRA-01 ensemble 1, socle

```
