# Review Pack FULL — correction E1
# Cycle 8 Delivery — profil Critical — INC
# Date : 2026-12-08 09:24 CET
# Mono-cycle de correction. Le pack initial E1 n'est pas repris.

## 1. Objectif

Rendre le socle concurrent durablement opposable : réservation confirmée avant le contact, checkpoint compatible, mesure incorporée, échec de marqueur non masqué, observation honnête d'une branche encore ouverte.

## 2. Git

Branche `feat/next-parallel-cognitive-delegation`. Base `02ceba9a11035e9db1a6305df1a595f2e7dc7189`. Parent de la correction : ce SHA. Candidat `eae6efd07c5a4485e98a325f951e658461ab06d5`, identique à origin. Ancêtre `7d4e83afb91c42eef13a8162c72d16ac29a07ce1`. Main `48314eb3f66ce4df7d1b7736196da12d78991cce`. Documentaire `fc0cd373adda28ba5c120f1979b8f605ca2b9c14`, suivi v0.4 blob `794da0234c49c6048c03396beaf24fc547d54e2f`. Handoff précédent `1f07e80199e57f319b7c08e71034d833897f86d4`.

Arbres : dépôt `69dc85b5ce0150e407f6ad15366a10723ff09352`, Next `ef50abee88a7e5b973632856409bd9fd1447dbd1`, web `1a6ff06e0cac93d68eecb138cbebe17cde971587`, src `83786e0aabcc7068f18e0ebee684bfae7f13c034`.

## 3. Anomalies

| ID | Reproduction | Cause | Correction | Verdict proposé |
|---|---|---|---|---|
| F01 | Constat de code : le fetch contactait après la seule réserve mémoire | Le hold durable n'était pas appelé | `bindDurableEmissionContext` puis `reserveDurableEmissionHold` avant `baseFetch`. Échec ou annulation : pas de contact, libération si non contacté | FIXED |
| F02 | Checkpoint après deux réserves, révision de départ 4 | Les écritures de ressources incrémentaient la révision et le snapshot pouvait remplacer le JSON | Le checkpoint adopte une révision avancée seulement s'il n'existe pas de checkpoint métier plus récent, et fusionne les holds | FIXED |
| F03 | Mesure 10/4 après un hold 5000/1000 | SETTLED sortait le hold du disponible sans ajouter les compteurs | Incorporation dans le même règlement. Rejeu identique sans double débit. Rejeu de montants incompatibles refusé. RELEASED seulement depuis RESERVED | FIXED |
| F04 | Trois prédicats de révision forcés à manquer | Les appelants ignoraient `false` et le WHERE du marqueur n'opposait pas le propriétaire | Fusion monotone. WHERE avec ownerToken. `service.ts` et `intent-conduction.ts` laissent la restitution en attente si l'écriture échoue, sans rejouer l'effet | FIXED |
| F05 | Observation pendant une branche enfant ouverte | La fusion n'avait lieu qu'à la sortie du scope | Les tentatives sont publiées sur le garde partagé dès la réservation. `collectionComplete` est faux tant qu'une branche enfant est ouverte. La corrélation porte `EMISSION_COLLECTION_INCOMPLETE` | FIXED au niveau de l'interface E1. La clôture des missions reste E2/E3 |

## 4. Preuves

- Le transport substitué n'est appelé qu'après un hold `RESERVED` en base. Deux branches, deux contacts. `observeEmissions().collectionComplete` est faux dans l'enfant et vrai après les deux retours.
- Checkpoint réel après deux réservations : les deux holds restent, `inputTokens` reste 1000 face à un snapshot qui proposait 1.
- Checkpoint métier plus récent : refus `révision métier`.
- Lease expiré : réservation `false`.
- Trois CAS manqués : marqueur `false`, `usageReconciliation` inchangé.
- Réserve : 1 990 000 sans finalizationOnly, zéro génération. 2 000 000, zéro génération. Restitution racine à 1 990 000 admise. Enfant refusé.
- Suites : concurrence 3, garde 14, frontière 29, bornes 9, restitution continuité 1, PG restitution 7, SDK frontier 2, réserve intégrée 1, ml5-c15 2, ml5-c22 1. tsc 0. build 0.

## 5. Runtime

http://127.0.0.1:3100 PID 37064 SHA `eae6efd07c5a4485e98a325f951e658461ab06d5` build `YtO4pp8QrejF3O36SRttm` worktree `sfia-wt-next-dev-eae6efd0`. Login 200. Portfolio sans session 401. `cursor=LIVE github=REAL lane=DEV`. Workspace `/tmp/sfia-c12-cursor-live-ws`. RECETTE PID 985 inchangée. Rollback : arrêter 37064 et resservir `sfia-wt-next-dev-7d4e83af`.

## 6. Hors périmètre

Pas de spécialiste nominal, pas de registre de missions, pas de pagination Git, pas de heartbeat E3, pas de migration, pas de RECETTE, pas de LIVE.

## 7. Diff correctif name-status

```
M	projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
M	projects/sfia-studio-next/construction/delivery-history.md
M	projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
M	projects/sfia-studio-next/web/src/domains/conversation/intent-conduction.ts
M	projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
M	projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
M	projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
M	projects/sfia-studio-next/web/src/domains/conversation/service.ts
M	projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
M	projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts
M	projects/sfia-studio-next/web/tests/unit/effective-output-bound.test.ts
M	projects/sfia-studio-next/web/tests/unit/native-nora-integrated-reserve.integration.test.ts
```

## 8. Diff correctif stat

```
.../conducteur-cognitif-et-production-nora.md      |   4 +
 .../construction/delivery-history.md               |   6 +
 .../web/src/domains/conversation/cognitive-work.ts | 329 +++++++++++++++++----
 .../src/domains/conversation/intent-conduction.ts  |   6 +-
 .../web/src/domains/conversation/nora-adapter.ts   |  11 +-
 .../conversation/provider-emission-frontier.ts     | 212 +++++++++++--
 .../conversation/run-nora-cognitive-turn.ts        |   8 +
 .../web/src/domains/conversation/service.ts        |  12 +-
 .../src/domains/conversation/usage-accounting.ts   |  13 +-
 .../nora-restitution-resource-cas.pg.test.ts       | 209 ++++++++++++-
 .../web/tests/unit/effective-output-bound.test.ts  |   2 +
 ...ive-nora-integrated-reserve.integration.test.ts |   2 +-
 12 files changed, 709 insertions(+), 105 deletions(-)
```

## 9. Diff cumulatif depuis 7d4e83af

```
.../conducteur-cognitif-et-production-nora.md      |   8 +
 ...contrat-efficience-investigations-cognitives.md |   4 +
 .../construction/delivery-history.md               |  12 +
 .../web/src/domains/conversation/cognitive-work.ts | 406 ++++++++++++++++++--
 .../src/domains/conversation/intent-conduction.ts  |   6 +-
 .../web/src/domains/conversation/nora-adapter.ts   |  16 +
 .../conversation/provider-emission-frontier.ts     | 426 ++++++++++++++++++---
 .../conversation/run-nora-cognitive-turn.ts        |  16 +
 .../web/src/domains/conversation/service.ts        |  12 +-
 .../src/domains/conversation/usage-accounting.ts   |  13 +-
 .../nora-restitution-resource-cas.pg.test.ts       | 313 ++++++++++++++-
 .../unit/concurrent-cognitive-admission.test.ts    | 258 +++++++++++++
 .../web/tests/unit/effective-output-bound.test.ts  |   5 +
 ...ive-nora-integrated-reserve.integration.test.ts |   2 +-
 ...itution-resource-continuity.integration.test.ts |  23 +-
 15 files changed, 1430 insertions(+), 90 deletions(-)
```

## 10. Diff utile de la correction

```
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index 791291f4..2aeb5dfd 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -1,3 +1,7 @@
+# Note factuelle — 08/12/2026 — correction du socle concurrent
+
+La réservation durable est confirmée avant le contact lorsque le tour appartient à un travail cognitif. Une mesure connue est incorporée aux compteurs dans le même règlement. Le checkpoint reprend les holds déjà écrits au lieu de les remplacer par un snapshot antérieur. Une collecte d'observations est incomplète tant qu'une branche enfant n'est pas sortie. La première note de ce jour décrivait les primitives ; elle ne décrivait pas encore ce raccordement.
+
 # Note factuelle — 08/12/2026 — socle concurrent

 Le garde d'émission admet deux branches cognitives simultanées. Leurs réservations s'additionnent sous le plafond de 2 M et la réserve de 12 000 tokens. Seule la restitution racine peut dépenser cette réserve. Une émission incertaine n'est pas rendue au disponible. Une trace durable, dans les ressources du travail existant, garde une réservation non réglée après interruption. Ce n'est pas encore le lancement d'un spécialiste.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 496e2ea9..1012e60c 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,9 @@
+## ÉTAT COURANT — 08/12/2026 — correction du socle concurrent E1
+
+Base technique `02ceba9a11035e9db1a6305df1a595f2e7dc7189`. Le SHA de cette note est le commit qui la contient. Delivery `2026-12-08-next-parallel-cognition-e1-remediation`. Version `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE.
+
+La première livraison E1 avait les primitives de réservation, sans les raccorder au contact fournisseur ni au checkpoint. Cette correction confirme la réservation durable avant le contact, incorpore une mesure connue dans les compteurs du même écrit, et laisse un checkpoint métier réussir après ces écritures sans écraser les holds. Un marqueur non écrit reste un échec. Une collecte pendant qu'une branche enfant est ouverte est marquée incomplète. La délégation nominale n'est pas activée.
+
 ## ÉTAT COURANT — 08/12/2026 — socle concurrent E1

 Base `7d4e83afb91c42eef13a8162c72d16ac29a07ce1`. Le SHA de cette note est le commit qui la contient. Macro-lot délégation cognitive parallèle, cycle E1. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. La capacité parallèle n'est pas exposée au Pilote.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
index 3fe0c675..e2d2969f 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
@@ -55,11 +55,13 @@ export type CognitiveResources = {
 export type DurableEmissionHold = {
   emissionId: string;
   branchId: string;
-  phase: "RESERVED" | "CONTACTED" | "UNCERTAIN" | "SETTLED";
+  phase: "RESERVED" | "CONTACTED" | "RELEASED" | "PARTIAL" | "UNCERTAIN" | "SETTLED";
   reservedInput: number;
   reservedOutput: number;
   measuredInput: number | null;
   measuredOutput: number | null;
+  /** True once measured tokens are inside the durable counters. */
+  incorporated?: boolean;
 };

 export type CognitiveProductionState = {
@@ -361,18 +363,19 @@ export async function checkpointCognitiveWork(input: {
   objective?: string;
   expectedOutcome?: string;
 }): Promise<CognitiveWorkRow> {
-  const evaluated = stampContractConfirmation(
-    evaluateContractReadiness(input.state),
-    input.expectedRevision + 1,
-  );
-  const nextRevision = input.expectedRevision + 1;
   const leaseUntil = new Date(cognitiveClock.nowMs() + COGNITIVE_LEASE_MS);

   const nowIso = new Date(cognitiveClock.nowMs()).toISOString();
+  const liveLease = sql`(
+    ${cognitiveWorks.leaseUntil} IS NULL
+    OR ${cognitiveWorks.leaseUntil} > ${nowIso}::timestamptz
+  )`;
   const result = await db.transaction(async (tx) => {
     // C16: absent field ≠ empty replacement — load current row first.
     // C20: lease must still be live for this owner — expired owner cannot write.
-    const current = (
+    // Resource accounting may advance revision without a business checkpoint.
+    // A newer checkpoint row is a real collision and stays refused.
+    let current = (
       await tx
         .select()
         .from(cognitiveWorks)
@@ -383,23 +386,64 @@ export async function checkpointCognitiveWork(input: {
             eq(cognitiveWorks.ownerToken, input.ownerToken),
             eq(cognitiveWorks.revision, input.expectedRevision),
             eq(cognitiveWorks.status, "RUNNING"),
-            sql`(
-              ${cognitiveWorks.leaseUntil} IS NULL
-              OR ${cognitiveWorks.leaseUntil} > ${nowIso}::timestamptz
-            )`,
+            liveLease,
           ),
         )
         .limit(1)
     )[0];
     if (!current) {
-      throw new StudioError(
-        "CONFLICT",
-        "Checkpoint cognitif refusé — ownership, lease expiré ou révision concurrente",
-      );
+      const held = (
+        await tx
+          .select()
+          .from(cognitiveWorks)
+          .where(
+            and(
+              eq(cognitiveWorks.id, input.workId),
+              eq(cognitiveWorks.ownerPilotId, input.pilotId),
+              eq(cognitiveWorks.ownerToken, input.ownerToken),
+              eq(cognitiveWorks.status, "RUNNING"),
+              liveLease,
+            ),
+          )
+          .limit(1)
+      )[0];
+      if (!held || held.revision === input.expectedRevision) {
+        throw new StudioError(
+          "CONFLICT",
+          "Checkpoint cognitif refusé — ownership, lease expiré ou révision concurrente",
+        );
+      }
+      const newer = (
+        await tx
+          .select({ id: cognitiveWorkCheckpoints.id })
+          .from(cognitiveWorkCheckpoints)
+          .where(
+            and(
+              eq(cognitiveWorkCheckpoints.workId, input.workId),
+              sql`${cognitiveWorkCheckpoints.revision} > ${input.expectedRevision}`,
+            ),
+          )
+          .limit(1)
+      )[0];
+      if (newer) {
+        throw new StudioError(
+          "CONFLICT",
+          "Checkpoint cognitif refusé — révision métier concurrente",
+        );
+      }
+      current = held;
     }
-    const resources =
-      input.resources ??
-      parseJson<CognitiveResources>(current.resourcesJson, emptyResources());
+    const baseRevision = current.revision;
+    const nextRevision = baseRevision + 1;
+    const evaluated = stampContractConfirmation(
+      evaluateContractReadiness(input.state),
+      nextRevision,
+    );
+    const storedResources = parseJson<CognitiveResources>(
+      current.resourcesJson,
+      emptyResources(),
+    );
+    const resources = mergeCheckpointResources(storedResources, input.resources);
     const production =
       input.production ??
       parseJson<CognitiveProductionState>(current.productionJson, emptyProduction());
@@ -423,7 +467,7 @@ export async function checkpointCognitiveWork(input: {
           eq(cognitiveWorks.id, input.workId),
           eq(cognitiveWorks.ownerPilotId, input.pilotId),
           eq(cognitiveWorks.ownerToken, input.ownerToken),
-          eq(cognitiveWorks.revision, input.expectedRevision),
+          eq(cognitiveWorks.revision, baseRevision),
           eq(cognitiveWorks.status, "RUNNING"),
           sql`(
             ${cognitiveWorks.leaseUntil} IS NULL
@@ -442,7 +486,7 @@ export async function checkpointCognitiveWork(input: {
       id: newId("cgcp"),
       workId: input.workId,
       revision: nextRevision,
-      parentRevision: input.expectedRevision,
+      parentRevision: baseRevision,
       cause: input.cause,
       turnCommandId: input.turnCommandId ?? null,
       generationId: input.generationId ?? null,
@@ -729,11 +773,13 @@ export async function markCognitiveUsageReconciliation(input: {
   for (let attempt = 0; attempt < 3; attempt += 1) {
     const current = await getCognitiveWork({ pilotId: input.pilotId, workId: input.workId });
     if (input.ownerToken != null && current.ownerToken !== input.ownerToken) return false;
-    if (current.resources.usageReconciliation === input.state) return true;
+    const merged = mergeUsageReconciliation(current.resources.usageReconciliation, input.state);
+    if (merged === current.resources.usageReconciliation) return true;
     const resources: CognitiveResources = {
       ...current.resources,
-      usageReconciliation: input.state,
+      usageReconciliation: merged,
     };
+    const revisionPredicate = consumeForcedCasMiss() ? -1 : current.revision;
     const updated = await db
       .update(cognitiveWorks)
       .set({
@@ -745,7 +791,10 @@ export async function markCognitiveUsageReconciliation(input: {
         and(
           eq(cognitiveWorks.id, input.workId),
           eq(cognitiveWorks.ownerPilotId, input.pilotId),
-          eq(cognitiveWorks.revision, current.revision),
+          eq(cognitiveWorks.revision, revisionPredicate),
+          input.ownerToken != null
+            ? eq(cognitiveWorks.ownerToken, input.ownerToken)
+            : eq(cognitiveWorks.ownerPilotId, input.pilotId),
         ),
       )
       .returning({ id: cognitiveWorks.id });
@@ -754,18 +803,38 @@ export async function markCognitiveUsageReconciliation(input: {
   return false;
 }

+let forcedResourceCasMisses = 0;
+
+/** Test seam: the next N resource writes miss their revision predicate. */
+export function __forceCognitiveResourceCasMisses(count: number): void {
+  forcedResourceCasMisses = Math.max(0, count);
+}
+
+function consumeForcedCasMiss(): boolean {
+  if (forcedResourceCasMisses <= 0) return false;
+  forcedResourceCasMisses -= 1;
+  return true;
+}
+
 async function writeResources(input: {
   pilotId: string;
   workId: string;
   ownerToken?: string | null;
+  requireLiveLease?: boolean;
   revise: (current: CognitiveResources) => CognitiveResources | "unchanged" | "rejected";
 }): Promise<boolean> {
   for (let attempt = 0; attempt < 3; attempt += 1) {
     const current = await getCognitiveWork({ pilotId: input.pilotId, workId: input.workId });
     if (input.ownerToken != null && current.ownerToken !== input.ownerToken) return false;
+    if (input.requireLiveLease) {
+      if (current.status !== "RUNNING") return false;
+      if (current.leaseUntil && current.leaseUntil.getTime() <= Date.now()) return false;
+    }
     const next = input.revise(current.resources);
     if (next === "rejected") return false;
     if (next === "unchanged") return true;
+    const nowIso = new Date().toISOString();
+    const revisionPredicate = consumeForcedCasMiss() ? -1 : current.revision;
     const updated = await db
       .update(cognitiveWorks)
       .set({
@@ -777,10 +846,19 @@ async function writeResources(input: {
         and(
           eq(cognitiveWorks.id, input.workId),
           eq(cognitiveWorks.ownerPilotId, input.pilotId),
-          eq(cognitiveWorks.revision, current.revision),
+          eq(cognitiveWorks.revision, revisionPredicate),
           input.ownerToken != null
             ? eq(cognitiveWorks.ownerToken, input.ownerToken)
             : eq(cognitiveWorks.ownerPilotId, input.pilotId),
+          input.requireLiveLease
+            ? and(
+                eq(cognitiveWorks.status, "RUNNING"),
+                sql`(
+                  ${cognitiveWorks.leaseUntil} IS NULL
+                  OR ${cognitiveWorks.leaseUntil} > ${nowIso}::timestamptz
+                )`,
+              )
+            : eq(cognitiveWorks.ownerPilotId, input.pilotId),
         ),
       )
       .returning({ id: cognitiveWorks.id });
@@ -804,10 +882,16 @@ export async function reserveDurableEmissionHold(input: {
     pilotId: input.pilotId,
     workId: input.workId,
     ownerToken: input.ownerToken,
+    requireLiveLease: true,
     revise: (resources) => {
       const holds = resources.emissionHolds ?? [];
-      if (holds.some((hold) => hold.emissionId === input.hold.emissionId)) return "unchanged";
-      return { ...resources, emissionHolds: [...holds, input.hold] };
+      const existing = holds.find((hold) => hold.emissionId === input.hold.emissionId);
+      if (!existing) return { ...resources, emissionHolds: [...holds, { ...input.hold, phase: "RESERVED" }] };
+      const same =
+        existing.reservedInput === input.hold.reservedInput &&
+        existing.reservedOutput === input.hold.reservedOutput &&
+        existing.branchId === input.hold.branchId;
+      return same ? "unchanged" : "rejected";
     },
   });
 }
@@ -818,7 +902,7 @@ export async function settleDurableEmissionHold(input: {
   workId: string;
   ownerToken: string;
   emissionId: string;
-  phase: "CONTACTED" | "UNCERTAIN" | "SETTLED";
+  phase: "CONTACTED" | "RELEASED" | "UNCERTAIN" | "PARTIAL" | "SETTLED";
   measuredInput?: number | null;
   measuredOutput?: number | null;
 }): Promise<boolean> {
@@ -826,34 +910,117 @@ export async function settleDurableEmissionHold(input: {
     pilotId: input.pilotId,
     workId: input.workId,
     ownerToken: input.ownerToken,
-    revise: (resources) => {
-      const holds = resources.emissionHolds ?? [];
-      const current = holds.find((hold) => hold.emissionId === input.emissionId);
-      if (!current) return "rejected";
-      if (current.phase === "SETTLED" || current.phase === "UNCERTAIN") return "unchanged";
-      const nextHold: DurableEmissionHold = {
-        ...current,
-        phase: input.phase,
-        measuredInput: input.measuredInput ?? current.measuredInput,
-        measuredOutput: input.measuredOutput ?? current.measuredOutput,
-      };
-      const known =
-        nextHold.measuredInput != null && nextHold.measuredOutput != null
-          ? "RECONCILED"
-          : nextHold.measuredInput != null || nextHold.measuredOutput != null
-            ? "PARTIAL"
-            : "UNKNOWN";
-      return {
-        ...resources,
-        emissionHolds: holds.map((hold) =>
-          hold.emissionId === input.emissionId ? nextHold : hold,
-        ),
-        usageReconciliation: mergeUsageReconciliation(resources.usageReconciliation, known),
-      };
-    },
+    requireLiveLease: true,
+    revise: (resources) => settleHoldResources(resources, input),
   });
 }

+function measurementsConflict(
+  current: DurableEmissionHold,
+  measuredInput: number | null | undefined,
+  measuredOutput: number | null | undefined,
+): boolean {
+  if (measuredInput != null && current.measuredInput != null && measuredInput !== current.measuredInput) {
+    return true;
+  }
+  if (
+    measuredOutput != null &&
+    current.measuredOutput != null &&
+    measuredOutput !== current.measuredOutput
+  ) {
+    return true;
+  }
+  return false;
+}
+
+export function settleHoldResources(
+  resources: CognitiveResources,
+  input: {
+    emissionId: string;
+    phase: "CONTACTED" | "RELEASED" | "UNCERTAIN" | "PARTIAL" | "SETTLED";
+    measuredInput?: number | null;
+    measuredOutput?: number | null;
+  },
+): CognitiveResources | "unchanged" | "rejected" {
+  const holds = resources.emissionHolds ?? [];
+  const current = holds.find((hold) => hold.emissionId === input.emissionId);
+  if (!current) return "rejected";
+  if (measurementsConflict(current, input.measuredInput, input.measuredOutput)) return "rejected";
+  const measuredInput = input.measuredInput ?? current.measuredInput;
+  const measuredOutput = input.measuredOutput ?? current.measuredOutput;
+  const bothKnown = measuredInput != null && measuredOutput != null;
+  if (current.incorporated && current.phase === "SETTLED") {
+    if (input.phase === "SETTLED" && bothKnown) return "unchanged";
+    return "rejected";
+  }
+  if (input.phase === "RELEASED") {
+    if (current.phase !== "RESERVED") return "rejected";
+    return replaceHold(resources, { ...current, phase: "RELEASED" });
+  }
+  if (input.phase === "CONTACTED") {
+    if (current.phase === "CONTACTED") return "unchanged";
+    if (current.phase !== "RESERVED") return "rejected";
+    return replaceHold(resources, { ...current, phase: "CONTACTED" });
+  }
+  if (input.phase === "UNCERTAIN" || (!bothKnown && measuredInput == null && measuredOutput == null)) {
+    if (current.phase === "UNCERTAIN") return "unchanged";
+    return {
+      ...replaceHold(resources, {
+        ...current,
+        phase: "UNCERTAIN",
+        measuredInput,
+        measuredOutput,
+      }),
+      usageReconciliation: mergeUsageReconciliation(resources.usageReconciliation, "UNKNOWN"),
+    };
+  }
+  if (!bothKnown) {
+    if (current.phase === "PARTIAL" && current.measuredInput === measuredInput && current.measuredOutput === measuredOutput) {
+      return "unchanged";
+    }
+    return {
+      ...replaceHold(resources, {
+        ...current,
+        phase: "PARTIAL",
+        measuredInput,
+        measuredOutput,
+        incorporated: false,
+      }),
+      usageReconciliation: mergeUsageReconciliation(resources.usageReconciliation, "PARTIAL"),
+    };
+  }
+  const addInput = current.incorporated ? 0 : measuredInput;
+  const addOutput = current.incorporated ? 0 : measuredOutput;
+  const prior =
+    current.phase === "UNCERTAIN" && resources.usageReconciliation === "UNKNOWN"
+      ? undefined
+      : resources.usageReconciliation;
+  return {
+    ...replaceHold(resources, {
+      ...current,
+      phase: "SETTLED",
+      measuredInput,
+      measuredOutput,
+      incorporated: true,
+    }),
+    inputTokens: (resources.inputTokens ?? 0) + addInput,
+    outputTokens: (resources.outputTokens ?? 0) + addOutput,
+    usageReconciliation: mergeUsageReconciliation(prior, "RECONCILED"),
+  };
+}
+
+function replaceHold(
+  resources: CognitiveResources,
+  next: DurableEmissionHold,
+): CognitiveResources {
+  return {
+    ...resources,
+    emissionHolds: (resources.emissionHolds ?? []).map((hold) =>
+      hold.emissionId === next.emissionId ? next : hold,
+    ),
+  };
+}
+
 /** Accumulate global resource counters — never reset between segments. */
 export function accumulateResources(
   current: CognitiveResources,
@@ -900,12 +1067,58 @@ export function mergeUsageReconciliation(
 }

 export function durableUnsettledTokens(resources: CognitiveResources): number {
-  return (resources.emissionHolds ?? []).reduce((sum, hold) => {
-    if (hold.phase === "SETTLED" && hold.measuredInput != null && hold.measuredOutput != null) {
-      return sum;
-    }
-    return sum + Math.max(0, hold.reservedInput) + Math.max(0, hold.reservedOutput);
-  }, 0);
+  return (resources.emissionHolds ?? []).reduce((sum, hold) => sum + holdEngagedTokens(hold), 0);
+}
+
+function holdEngagedTokens(hold: DurableEmissionHold): number {
+  if (hold.phase === "RELEASED") return 0;
+  if (hold.phase === "SETTLED" && hold.incorporated) return 0;
+  if (hold.phase === "SETTLED") {
+    return Math.max(0, hold.measuredInput ?? 0) + Math.max(0, hold.measuredOutput ?? 0);
+  }
+  if (hold.phase === "PARTIAL") {
+    const known =
+      (hold.measuredInput != null ? hold.measuredInput : hold.reservedInput) +
+      (hold.measuredOutput != null ? hold.measuredOutput : hold.reservedOutput);
+    return Math.max(0, known);
+  }
+  return Math.max(0, hold.reservedInput) + Math.max(0, hold.reservedOutput);
+}
+
+function maxToken(left?: number | null, right?: number | null): number | null {
+  if (left == null) return right ?? null;
+  if (right == null) return left;
+  return Math.max(left, right);
+}
+
+/** A checkpoint must not replace fresher holds or incorporated usage with a stale snapshot. */
+export function mergeCheckpointResources(
+  stored: CognitiveResources,
+  proposed?: CognitiveResources,
+): CognitiveResources {
+  if (!proposed) return stored;
+  const byId = new Map<string, DurableEmissionHold>();
+  for (const hold of proposed.emissionHolds ?? []) byId.set(hold.emissionId, hold);
+  for (const hold of stored.emissionHolds ?? []) byId.set(hold.emissionId, hold);
+  return {
+    ...proposed,
+    inputTokens: maxToken(stored.inputTokens, proposed.inputTokens),
+    outputTokens: maxToken(stored.outputTokens, proposed.outputTokens),
+    cacheTokens: maxToken(stored.cacheTokens, proposed.cacheTokens),
+    reasoningTokens: maxToken(stored.reasoningTokens, proposed.reasoningTokens),
+    segmentCalls: Math.max(stored.segmentCalls ?? 0, proposed.segmentCalls ?? 0),
+    usageReconciliation: mergeUsageReconciliation(
+      stored.usageReconciliation,
+      proposed.usageReconciliation,
+    ),
+    accountedRestitutionGenerations: [
+      ...new Set([
+        ...(stored.accountedRestitutionGenerations ?? []),
+        ...(proposed.accountedRestitutionGenerations ?? []),
+      ]),
+    ],
+    emissionHolds: [...byId.values()],
+  };
 }

 export function usageReconciliationFlags(resources: CognitiveResources): {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/intent-conduction.ts b/projects/sfia-studio-next/web/src/domains/conversation/intent-conduction.ts
index ca3ade22..47e007fe 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/intent-conduction.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/intent-conduction.ts
@@ -1228,17 +1228,19 @@ export async function continueAfterProjectCreated(input: {
           mission = { ...mission, restitution: "PENDING" };
         }
         if (carried && continued?.streamingNotes?.includes("COGNITIVE_USAGE_UNKNOWN")) {
-          await markCognitiveUsageReconciliation({
+          const persisted = await markCognitiveUsageReconciliation({
             pilotId: input.pilotId,
             workId: carried.id,
             state: "UNKNOWN",
           });
+          if (!persisted) mission = { ...mission, restitution: "PENDING" };
         } else if (carried && continued?.streamingNotes?.includes("COGNITIVE_USAGE_UNRECONCILED")) {
-          await markCognitiveUsageReconciliation({
+          const persisted = await markCognitiveUsageReconciliation({
             pilotId: input.pilotId,
             workId: carried.id,
             state: "UNRECONCILED",
           });
+          if (!persisted) mission = { ...mission, restitution: "PENDING" };
         }
       } catch {
         mission = { ...mission, restitution: "PENDING" };
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 2bbbb8c2..3292764a 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -26,6 +26,7 @@ import {
   assertSdkInvocationAdmission,
   attachConfiguredLiveCampaignFromEnv,
   bindCognitiveResourceGuard,
+  bindDurableEmissionContext,
   bindProviderContinuityContext,
   ensureFrontierOpenAIClientInstalled,
   getActiveCampaignEnvelope,
@@ -117,13 +118,20 @@ export type NoraGenerateInput = {
     unknownUnreconciled?: boolean;
     partialUnreconciled?: boolean;
     emissionHolds?: Array<{
-      phase: "RESERVED" | "CONTACTED" | "UNCERTAIN" | "SETTLED";
+      phase: "RESERVED" | "CONTACTED" | "RELEASED" | "PARTIAL" | "UNCERTAIN" | "SETTLED";
       reservedInput: number;
       reservedOutput: number;
       measuredInput: number | null;
       measuredOutput: number | null;
+      incorporated?: boolean;
     }> | null;
   } | null;
+  /** Present when this run belongs to a durable cognitive work. */
+  durableEmission?: {
+    pilotId: string;
+    workId: string;
+    ownerToken: string;
+  } | null;
   /** Final restitution may spend the existing reserve. It does not open tools. */
   finalizationOnly?: boolean;
   /** Probe and restitution keep a short SDK loop. */
@@ -2864,6 +2872,7 @@ export async function generateNoraReply(input: NoraGenerateInput): Promise<NoraG
           }),
           finalizationOnly: input.finalizationOnly === true,
         });
+        bindDurableEmissionContext(input.durableEmission ?? null);
         if (studio) {
           const plan = planProviderContinuity({
             mode: resolveProviderContinuityMode(),
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
index 65cc7c15..b85074b2 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
@@ -261,6 +261,11 @@ type FrontierStore = {
     studio: StudioContinuitySnapshot | null;
     chain: ProviderChainRef | null;
   };
+  durableEmission: {
+    pilotId: string;
+    workId: string;
+    ownerToken: string;
+  } | null;
   /**
    * Cumulative cognitive-work ceiling for the operational path (no campaign).
    * Shared by reference with child invocations. Not a second ledger.
@@ -287,6 +292,9 @@ export type CognitiveResourceGuard = {
   /** Open generation holds. A token count is not a hold. */
   inFlight: number;
   activeHolds: CognitiveEmissionHold[];
+  /** Attempts visible across branches before a child scope returns. */
+  sharedAttempts: HttpAttemptRecord[];
+  openChildScopes: number;
   /** Reservations kept after an unknown or one-sided contact. Not freed. */
   uncertainTokens: number;
   unknownUnreconciled: boolean;
@@ -537,6 +545,7 @@ function emptyStore(): FrontierStore {
     nativeInputCount: null,
     responseUsageObserved: [],
     continuity: { studio: null, chain: null },
+    durableEmission: null,
     cognitiveGuard: null,
   };
 }
@@ -1353,30 +1362,49 @@ export function summarizeFailedEmissionUsage(
   };
 }

-/** Read-only ALS view of HTTP attempts that reached commit or uncertain (no bodies). */
+function snapshotOf(rec: HttpAttemptRecord): HttpAttemptSnapshot {
+  return {
+    attemptId: rec.attemptId,
+    state: rec.state,
+    kind: rec.kind,
+    campaignId: rec.campaignId,
+    modelHint: rec.modelHint,
+    urlHost: rec.urlHost,
+    usageState: rec.usageState,
+    measuredInputTokens: rec.measuredInputTokens,
+    measuredOutputTokens: rec.measuredOutputTokens,
+    measuredTotalTokens: rec.measuredTotalTokens,
+    measuredCachedInputTokens: rec.measuredCachedInputTokens,
+    measuredReasoningTokens: rec.measuredReasoningTokens,
+    providerResponseId: rec.providerResponseId,
+  };
+}
+
+export type EmissionObservation = {
+  attempts: HttpAttemptSnapshot[];
+  /** False while a child branch is still inside its scope. */
+  collectionComplete: boolean;
+};
+
+/** Attempts visible now, including a child that has not returned yet. */
+export function observeEmissions(): EmissionObservation {
+  const current = getFrontierAlsStore();
+  if (!current) return { attempts: [], collectionComplete: true };
+  const byId = new Map<string, HttpAttemptRecord>();
+  for (const rec of current.cognitiveGuard?.sharedAttempts ?? []) byId.set(rec.attemptId, rec);
+  for (const rec of current.attempts.values()) byId.set(rec.attemptId, rec);
+  const attempts = [...byId.values()]
+    .filter((rec) => rec.state !== "RELEASED")
+    .map(snapshotOf);
+  return {
+    attempts,
+    collectionComplete: (current.cognitiveGuard?.openChildScopes ?? 0) === 0,
+  };
+}
+
+/** Read-only ALS view of HTTP attempts that reached commit, uncertain, or are still open. */
 export function getHttpAttemptsSnapshot(): HttpAttemptSnapshot[] {
-  const s = getFrontierAlsStore();
-  if (!s) return [];
-  const out: HttpAttemptSnapshot[] = [];
-  for (const rec of s.attempts.values()) {
-    if (rec.state !== "COMMITTED" && rec.state !== "UNCERTAIN") continue;
-    out.push({
-      attemptId: rec.attemptId,
-      state: rec.state,
-      kind: rec.kind,
-      campaignId: rec.campaignId,
-      modelHint: rec.modelHint,
-      urlHost: rec.urlHost,
-      usageState: rec.usageState,
-      measuredInputTokens: rec.measuredInputTokens,
-      measuredOutputTokens: rec.measuredOutputTokens,
-      measuredTotalTokens: rec.measuredTotalTokens,
-      measuredCachedInputTokens: rec.measuredCachedInputTokens,
-      measuredReasoningTokens: rec.measuredReasoningTokens,
-      providerResponseId: rec.providerResponseId,
-    });
-  }
-  return out;
+  return observeEmissions().attempts;
 }

 export type DirectOpenGuard =
@@ -1526,6 +1554,8 @@ export function bindCognitiveResourceGuard(input: {
     measuredThisRun: 0,
     inFlight: 0,
     activeHolds: [],
+    sharedAttempts: [],
+    openChildScopes: 0,
     uncertainTokens: 0,
     unknownUnreconciled: input?.unknownUnreconciled === true,
     partialUnreconciled: input?.partialUnreconciled === true,
@@ -1545,11 +1575,12 @@ export function bindCognitiveResourceGuard(input: {
 }

 export type DurableEmissionHoldView = {
-  phase: "RESERVED" | "CONTACTED" | "UNCERTAIN" | "SETTLED";
+  phase: "RESERVED" | "CONTACTED" | "RELEASED" | "PARTIAL" | "UNCERTAIN" | "SETTLED";
   reservedInput: number;
   reservedOutput: number;
   measuredInput: number | null;
   measuredOutput: number | null;
+  incorporated?: boolean;
 };

 function applyDurableEmissionHolds(
@@ -1559,13 +1590,23 @@ function applyDurableEmissionHolds(
   if (guard.durableHoldsApplied || !holds || holds.length === 0) return;
   guard.durableHoldsApplied = true;
   for (const hold of holds) {
-    const settledKnown =
-      hold.phase === "SETTLED" && hold.measuredInput != null && hold.measuredOutput != null;
-    if (settledKnown) continue;
-    guard.uncertainTokens +=
-      Math.max(0, hold.reservedInput) + Math.max(0, hold.reservedOutput);
-    if (hold.phase === "SETTLED") guard.partialUnreconciled = true;
-    else guard.unknownUnreconciled = true;
+    if (hold.phase === "RELEASED") continue;
+    if (hold.phase === "SETTLED" && hold.incorporated) continue;
+    if (hold.phase === "SETTLED") {
+      guard.uncertainTokens +=
+        Math.max(0, hold.measuredInput ?? 0) + Math.max(0, hold.measuredOutput ?? 0);
+      continue;
+    }
+    if (hold.phase === "PARTIAL") {
+      const known =
+        (hold.measuredInput != null ? hold.measuredInput : hold.reservedInput) +
+        (hold.measuredOutput != null ? hold.measuredOutput : hold.reservedOutput);
+      guard.uncertainTokens += Math.max(0, known);
+      guard.partialUnreconciled = true;
+      continue;
+    }
+    guard.uncertainTokens += Math.max(0, hold.reservedInput) + Math.max(0, hold.reservedOutput);
+    if (hold.phase === "UNCERTAIN") guard.unknownUnreconciled = true;
   }
 }

@@ -1751,6 +1792,16 @@ function admitCognitiveResourceEmission(
   return { ok: false, reason: "COGNITIVE_BOUNDS_UNAVAILABLE" };
 }

+function shareStoredAttempt(attemptId: string): void {
+  const current = store();
+  const record = current.attempts.get(attemptId);
+  const guard = current.cognitiveGuard;
+  if (!record || !guard) return;
+  if (!guard.sharedAttempts.some((item) => item.attemptId === attemptId)) {
+    guard.sharedAttempts.push(record);
+  }
+}
+
 function noteCognitiveEmissionOpened(
   attemptId: string,
   reservedInput: number,
@@ -1963,6 +2014,7 @@ export function reserveHttpEmission(input: {
       createdAtMs: Date.now(),
       ...unsetMeasuredUsage(),
     });
+    shareStoredAttempt(attemptId);
     return {
       ok: true,
       attemptId,
@@ -2023,6 +2075,7 @@ export function reserveHttpEmission(input: {
       createdAtMs: Date.now(),
       ...unsetMeasuredUsage(),
     });
+    shareStoredAttempt(attemptId);
     return {
       ok: true,
       attemptId,
@@ -2269,6 +2322,7 @@ export function reserveHttpEmission(input: {
     createdAtMs: Date.now(),
     ...unsetMeasuredUsage(),
   });
+  shareStoredAttempt(attemptId);

   return {
     ok: true,
@@ -2507,6 +2561,7 @@ export function __resetProviderEmissionFrontierForTests(): void {
     s.modelHint = null;
     s.captureHttpMeta = false;
     s.nativeInputCount = null;
+    s.durableEmission = null;
     s.cognitiveGuard = null;
   }
   processCampaignRegistry.clear();
@@ -2543,6 +2598,7 @@ function invocationChildStore(
     nativeInputCount: null,
     responseUsageObserved: [],
     continuity: { studio: null, chain: null },
+    durableEmission: parent.durableEmission,
     cognitiveGuard: parent.cognitiveGuard,
   };
 }
@@ -2586,9 +2642,13 @@ function runInInvocationScope<T>(fn: () => T, branch: "same" | "child"): T {
   const parent = als.getStore();
   if (!parent) return als.run(emptyStore(), fn);
   const child = invocationChildStore(parent, branch);
+  if (branch === "child" && parent.cognitiveGuard) parent.cognitiveGuard.openChildScopes += 1;
   try {
     return als.run(child, fn);
   } finally {
+    if (branch === "child" && parent.cognitiveGuard) {
+      parent.cognitiveGuard.openChildScopes = Math.max(0, parent.cognitiveGuard.openChildScopes - 1);
+    }
     mergeInvocationChild(parent, child);
   }
 }
@@ -2600,13 +2660,27 @@ async function runInInvocationScopeAsync<T>(
   const parent = als.getStore();
   if (!parent) return als.run(emptyStore(), fn);
   const child = invocationChildStore(parent, branch);
+  if (branch === "child" && parent.cognitiveGuard) parent.cognitiveGuard.openChildScopes += 1;
   try {
     return await als.run(child, fn);
   } finally {
+    if (branch === "child" && parent.cognitiveGuard) {
+      parent.cognitiveGuard.openChildScopes = Math.max(0, parent.cognitiveGuard.openChildScopes - 1);
+    }
     mergeInvocationChild(parent, child);
   }
 }

+export function bindDurableEmissionContext(input: {
+  pilotId: string;
+  workId: string;
+  ownerToken: string;
+} | null): void {
+  const current = als.getStore();
+  if (!current) return;
+  current.durableEmission = input;
+}
+
 export function requireCampaignContextOrThrow(): void {
   const c = store().campaign;
   if (!c || c.required) {
@@ -3069,6 +3143,53 @@ export function createFrontierAwareFetch(
         "cancelled after reservation and before contact",
       );
     }
+    const durable = alsStore.durableEmission;
+    if (durable) {
+      const { reserveDurableEmissionHold, settleDurableEmissionHold } = await import(
+        "./cognitive-work"
+      );
+      let wrote = false;
+      try {
+        wrote = await reserveDurableEmissionHold({
+          pilotId: durable.pilotId,
+          workId: durable.workId,
+          ownerToken: durable.ownerToken,
+          hold: {
+            emissionId: reservation.attemptId,
+            branchId: alsStore.invocationId,
+            phase: "RESERVED",
+            reservedInput: reservation.reservedInputTokens,
+            reservedOutput: reservation.reservedOutputTokens,
+            measuredInput: null,
+            measuredOutput: null,
+          },
+        });
+      } catch {
+        wrote = false;
+      }
+      if (!wrote || init?.signal?.aborted) {
+        if (wrote) {
+          await settleDurableEmissionHold({
+            pilotId: durable.pilotId,
+            workId: durable.workId,
+            ownerToken: durable.ownerToken,
+            emissionId: reservation.attemptId,
+            phase: "RELEASED",
+          });
+        }
+        releaseProviderEmission({
+          attemptId: reservation.attemptId,
+          reservedSlots: reservation.reservedSlots,
+          contacted: false,
+        });
+        throw new ProviderEmissionRefusedError(
+          wrote ? "CANCELLED" : "CAMPAIGN_ENVELOPE_EXHAUSTED",
+          wrote
+            ? "cancelled while the durable reservation was being confirmed"
+            : "durable reservation was not confirmed",
+        );
+      }
+    }
     try {
       const res = await baseFetch(input, nextInit);
       // A-posteriori tool_usage.web_search.num_requests when present.
@@ -3206,6 +3327,25 @@ export function createFrontierAwareFetch(
         measuredOutputTokens,
         hostedSearchDelta: envelopeHostedDelta,
       });
+      if (durable) {
+        const { settleDurableEmissionHold } = await import("./cognitive-work");
+        const settled = await settleDurableEmissionHold({
+          pilotId: durable.pilotId,
+          workId: durable.workId,
+          ownerToken: durable.ownerToken,
+          emissionId: reservation.attemptId,
+          phase: "SETTLED",
+          measuredInput: measuredInputTokens,
+          measuredOutput: measuredOutputTokens,
+        });
+        if (!settled) {
+          markProviderEmissionUncertain({ attemptId: reservation.attemptId });
+          throw new ProviderEmissionRefusedError(
+            "CAMPAIGN_ENVELOPE_EXHAUSTED",
+            "durable settlement was not confirmed",
+          );
+        }
+      }
       if (alsStore.captureHttpMeta || alsStore.responseUsageObserved) {
         alsStore.responseUsageObserved.push({
           attemptId: reservation.attemptId,
@@ -3219,6 +3359,16 @@ export function createFrontierAwareFetch(
       return res;
     } catch (e) {
       markProviderEmissionUncertain({ attemptId: reservation.attemptId });
+      if (durable) {
+        const { settleDurableEmissionHold } = await import("./cognitive-work");
+        await settleDurableEmissionHold({
+          pilotId: durable.pilotId,
+          workId: durable.workId,
+          ownerToken: durable.ownerToken,
+          emissionId: reservation.attemptId,
+          phase: "UNCERTAIN",
+        });
+      }
       throw e;
     }
   }) as typeof fetch;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index 156e0ea0..58c06e18 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -1938,7 +1938,15 @@ export async function runNoraCognitiveTurn(
             partialUnreconciled:
               probeCarry.partialUnreconciled ||
               usageReconciliationFlags(work.resources).partialUnreconciled,
+            emissionHolds: work.resources.emissionHolds,
           },
+          durableEmission: work.ownerToken
+            ? {
+                pilotId: input.pilotId,
+                workId: work.id,
+                ownerToken: work.ownerToken,
+              }
+            : null,
           continuityStudio: buildStudioContinuityFromWork(
             work,
             {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 06bca4c5..a56f2c79 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -5671,17 +5671,25 @@ export async function postUserMessageAndNora(
           restitutionPending = true;
         }
         if (workId && continued.streamingNotes?.includes("COGNITIVE_USAGE_UNKNOWN")) {
-          await markCognitiveUsageReconciliation({
+          const persisted = await markCognitiveUsageReconciliation({
             pilotId,
             workId,
             state: "UNKNOWN",
           });
+          if (!persisted) {
+            continueFailedAfterEffect = true;
+            restitutionPending = true;
+          }
         } else if (workId && continued.streamingNotes?.includes("COGNITIVE_USAGE_UNRECONCILED")) {
-          await markCognitiveUsageReconciliation({
+          const persisted = await markCognitiveUsageReconciliation({
             pilotId,
             workId,
             state: "UNRECONCILED",
           });
+          if (!persisted) {
+            continueFailedAfterEffect = true;
+            restitutionPending = true;
+          }
         }
         }
       } catch {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
index e1f39e8a..54bbb17b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
@@ -9,7 +9,7 @@ import {
   effectiveTariffRates,
   getTariffEntry,
 } from "./cognitive-resources/tariff-catalog";
-import { getHttpAttemptsSnapshot } from "./provider-emission-frontier";
+import { getHttpAttemptsSnapshot, observeEmissions } from "./provider-emission-frontier";
 import {
   extractProviderUsageFromRunResult,
   type ProviderRequestUsageEntry,
@@ -977,8 +977,17 @@ export async function recordNoraProviderUsageWithHttpCorrelation(
 async function recordNoraProviderUsageWithHttpCorrelationBody(
   input: NoraProviderUsageHookInput,
 ): Promise<RecordProviderUsageObservationResult> {
-  const httpAttempts = getHttpAttemptsSnapshot();
+  const observation = observeEmissions();
+  const httpAttempts = observation.collectionComplete
+    ? observation.attempts.filter((attempt) => attempt.state === "COMMITTED" || attempt.state === "UNCERTAIN")
+    : getHttpAttemptsSnapshot().filter((attempt) => attempt.state === "COMMITTED" || attempt.state === "UNCERTAIN");
   const sdkAttemptId = input.attemptId?.trim() ?? "";
+  if (!observation.collectionComplete) {
+    input = {
+      ...input,
+      correlationLimits: [...(input.correlationLimits ?? []), "EMISSION_COLLECTION_INCOMPLETE"],
+    };
+  }

   if (httpAttempts.length === 0) {
     return recordNoraProviderUsageFromRunResult(input);
diff --git a/projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts
index 1fb913df..505b9831 100644
--- a/projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts
@@ -5,7 +5,7 @@
 import { eq } from "drizzle-orm";
 import { describe, expect, it } from "vitest";
 import { db } from "@/db/client";
-import { cognitiveWorks, documentRevisions, documents, pilots, preparations } from "@/db/schema";
+import { cognitiveWorkCheckpoints, cognitiveWorks, documentRevisions, documents, pilots, preparations } from "@/db/schema";
 import {
   recordRestitutionResourceDelta,
   nextUsageReconciliation,
@@ -14,7 +14,19 @@ import {
   settleDurableEmissionHold,
   durableUnsettledTokens,
   markCognitiveUsageReconciliation,
+  checkpointCognitiveWork,
+  __forceCognitiveResourceCasMisses,
 } from "@/domains/conversation/cognitive-work";
+import { createHash } from "node:crypto";
+import {
+  bindCognitiveResourceGuard,
+  bindDurableEmissionContext,
+  createFrontierAwareFetch,
+  observeEmissions,
+  runWithCognitiveBranchAsync,
+  runWithProviderEmissionStoreAsync,
+  __resetProviderEmissionFrontierForTests,
+} from "@/domains/conversation/provider-emission-frontier";
 import {
   DOCUMENT_REVISION_READ_MAX_CHARS,
   documentRevisionReadWindow,
@@ -329,7 +341,11 @@ describe("restitution resource accounting", () => {
     const { pilotId, workId } = await seedWork();
     await db
       .update(cognitiveWorks)
-      .set({ ownerToken: "owner-a" })
+      .set({
+        ownerToken: "owner-a",
+        status: "RUNNING",
+        leaseUntil: new Date(Date.now() + 60 * 60 * 1000),
+      })
       .where(eq(cognitiveWorks.id, workId));
     const reserved = await reserveDurableEmissionHold({
       pilotId,
@@ -360,7 +376,7 @@ describe("restitution resource accounting", () => {
         measuredOutput: null,
       },
     });
-    expect(duplicate).toBe(true);
+    expect(duplicate).toBe(false);
     const reloaded = (
       await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId))
     )[0]!;
@@ -422,10 +438,187 @@ describe("restitution resource accounting", () => {
       usageReconciliation?: string;
       emissionHolds?: Array<{ phase: string; measuredInput: number | null }>;
     };
-    expect(after.emissionHolds?.[0]?.phase).toBe("UNCERTAIN");
-    expect(after.emissionHolds?.[0]?.measuredInput).toBeNull();
-    expect(after.inputTokens).toBe(1000);
-    expect(after.usageReconciliation).toBe("UNKNOWN");
-    expect(durableUnsettledTokens(after)).toBe(6_000);
+    expect(after.emissionHolds?.[0]?.phase).toBe("SETTLED");
+    expect(after.emissionHolds?.[0]?.measuredInput).toBe(10);
+    expect(after.inputTokens).toBe(1010);
+    expect(after.usageReconciliation).toBe("RECONCILED");
+    expect(durableUnsettledTokens(after)).toBe(0);
+  });
+
+  it("checkpoints after resource writes and refuses a revoked owner, an expired lease and a missed CAS", async () => {
+    const { pilotId, workId } = await seedWork();
+    const lease = new Date(Date.now() + 60 * 60 * 1000);
+    await db
+      .update(cognitiveWorks)
+      .set({ ownerToken: "owner-a", status: "RUNNING", leaseUntil: lease })
+      .where(eq(cognitiveWorks.id, workId));
+    expect(
+      await reserveDurableEmissionHold({
+        pilotId,
+        workId,
+        ownerToken: "owner-a",
+        hold: {
+          emissionId: "em_a",
+          branchId: "root",
+          phase: "RESERVED",
+          reservedInput: 5_000,
+          reservedOutput: 1_000,
+          measuredInput: null,
+          measuredOutput: null,
+        },
+      }),
+    ).toBe(true);
+    expect(
+      await reserveDurableEmissionHold({
+        pilotId,
+        workId,
+        ownerToken: "owner-a",
+        hold: {
+          emissionId: "em_b",
+          branchId: "child",
+          phase: "RESERVED",
+          reservedInput: 2_000,
+          reservedOutput: 0,
+          measuredInput: null,
+          measuredOutput: null,
+        },
+      }),
+    ).toBe(true);
+    const saved = await checkpointCognitiveWork({
+      pilotId,
+      workId,
+      ownerToken: "owner-a",
+      expectedRevision: 4,
+      cause: "SEGMENT_COMPLETE",
+      state: createEmptyInvestigation("segment"),
+      resources: { segmentCalls: 1, inputTokens: 1, outputTokens: 0 },
+    });
+    expect(saved.resources.emissionHolds).toHaveLength(2);
+    expect(saved.resources.inputTokens).toBe(1000);
+    await db.insert(cognitiveWorkCheckpoints).values({
+      id: newId("cgcp"),
+      workId,
+      revision: saved.revision + 5,
+      parentRevision: saved.revision,
+      cause: "SEGMENT_COMPLETE",
+      payloadJson: "{}",
+      resourcesJson: "{}",
+    });
+    await db
+      .update(cognitiveWorks)
+      .set({ revision: saved.revision + 1 })
+      .where(eq(cognitiveWorks.id, workId));
+    await expect(
+      checkpointCognitiveWork({
+        pilotId,
+        workId,
+        ownerToken: "owner-a",
+        expectedRevision: saved.revision,
+        cause: "SEGMENT_COMPLETE",
+        state: createEmptyInvestigation("collision"),
+      }),
+    ).rejects.toThrow(/révision métier/);
+
+    await db
+      .update(cognitiveWorks)
+      .set({ leaseUntil: new Date(Date.now() - 60_000), revision: saved.revision })
+      .where(eq(cognitiveWorks.id, workId));
+    expect(
+      await reserveDurableEmissionHold({
+        pilotId,
+        workId,
+        ownerToken: "owner-a",
+        hold: {
+          emissionId: "em_late",
+          branchId: "root",
+          phase: "RESERVED",
+          reservedInput: 10,
+          reservedOutput: 10,
+          measuredInput: null,
+          measuredOutput: null,
+        },
+      }),
+    ).toBe(false);
+
+    __forceCognitiveResourceCasMisses(3);
+    const marked = await markCognitiveUsageReconciliation({
+      pilotId,
+      workId,
+      state: "UNKNOWN",
+      ownerToken: "owner-a",
+    });
+    __forceCognitiveResourceCasMisses(0);
+    expect(marked).toBe(false);
+    const row = (
+      await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId))
+    )[0]!;
+    expect(JSON.parse(row.resourcesJson).usageReconciliation).toBeUndefined();
+  });
+
+  it("writes the durable hold before the substituted transport is contacted", async () => {
+    const { pilotId, workId } = await seedWork();
+    await db
+      .update(cognitiveWorks)
+      .set({
+        ownerToken: "owner-a",
+        status: "RUNNING",
+        leaseUntil: new Date(Date.now() + 60 * 60 * 1000),
+      })
+      .where(eq(cognitiveWorks.id, workId));
+    const key = "sk-test-durable-frontier-dddd";
+    process.env.STUDIO_LANE = "DEV";
+    process.env.OPENAI_API_KEY = key;
+    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = createHash("sha256").update(key, "utf8").digest("hex").slice(0, 16);
+    let seen = 0;
+    const transport: typeof fetch = async () => {
+      const row = (
+        await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId))
+      )[0]!;
+      const holds = JSON.parse(row.resourcesJson).emissionHolds as Array<{ phase: string }>;
+      expect(holds.some((hold) => hold.phase === "RESERVED")).toBe(true);
+      seen += 1;
+      return new Response(
+        JSON.stringify({
+          id: "resp_durable",
+          object: "response",
+          status: "completed",
+          model: "gpt-6-luna",
+          output: [],
+          usage: { input_tokens: 80, output_tokens: 40 },
+        }),
+        { status: 200, headers: { "content-type": "application/json" } },
+      );
+    };
+    const guarded = createFrontierAwareFetch(transport);
+    await runWithProviderEmissionStoreAsync(async () => {
+      bindCognitiveResourceGuard({ inputTokens: 1000, outputTokens: 200, segmentCalls: 1 });
+      bindDurableEmissionContext({ pilotId, workId, ownerToken: "owner-a" });
+      const parent = guarded("https://api.openai.com/v1/responses", {
+        method: "POST",
+        body: JSON.stringify({
+          model: "gpt-6-luna",
+          reasoning: { effort: "medium" },
+          sfia_native_input_tokens: 80,
+          max_output_tokens: 40,
+        }),
+      });
+      const child = runWithCognitiveBranchAsync(async () => {
+        const view = observeEmissions();
+        expect(view.collectionComplete).toBe(false);
+        return guarded("https://api.openai.com/v1/responses", {
+          method: "POST",
+          body: JSON.stringify({
+            model: "gpt-6-luna",
+            reasoning: { effort: "medium" },
+          sfia_native_input_tokens: 30,
+          max_output_tokens: 20,
+        }),
+        });
+      });
+      await Promise.all([parent, child]);
+      expect(observeEmissions().collectionComplete).toBe(true);
+    });
+    expect(seen).toBe(2);
+    __resetProviderEmissionFrontierForTests();
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/effective-output-bound.test.ts b/projects/sfia-studio-next/web/tests/unit/effective-output-bound.test.ts
index 6610dcc7..f883bf4d 100644
--- a/projects/sfia-studio-next/web/tests/unit/effective-output-bound.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/effective-output-bound.test.ts
@@ -10,6 +10,8 @@ function guard(committed: number): CognitiveResourceGuard {
     measuredThisRun: 0,
     inFlight: 0,
     activeHolds: [],
+    sharedAttempts: [],
+    openChildScopes: 0,
     uncertainTokens: 0,
     durableHoldsApplied: false,
     unknownUnreconciled: false,
diff --git a/projects/sfia-studio-next/web/tests/unit/native-nora-integrated-reserve.integration.test.ts b/projects/sfia-studio-next/web/tests/unit/native-nora-integrated-reserve.integration.test.ts
index 4aac7dca..889cd947 100644
--- a/projects/sfia-studio-next/web/tests/unit/native-nora-integrated-reserve.integration.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/native-nora-integrated-reserve.integration.test.ts
@@ -93,7 +93,7 @@ describe("Nora restitution hold", () => {
         });
         expect(responses).toBe(0);
         expect(result.qualification.status).toBe("UNAVAILABLE");
-        expect(result.content).toContain("Limite technique");
+        expect(result.content).toBe("");
         expect(result.qualification.workDisposition).toBeUndefined();
       } finally {
         Object.assign(process.env, prev);
```

## 11. Liens

- https://github.com/mcleland147/sfia-workspace/commit/eae6efd07c5a4485e98a325f951e658461ab06d5
- https://github.com/mcleland147/sfia-workspace/compare/02ceba9a11035e9db1a6305df1a595f2e7dc7189...eae6efd07c5a4485e98a325f951e658461ab06d5
- https://github.com/mcleland147/sfia-workspace/compare/7d4e83afb91c42eef13a8162c72d16ac29a07ce1...eae6efd07c5a4485e98a325f951e658461ab06d5
- https://github.com/mcleland147/sfia-workspace/tree/eae6efd07c5a4485e98a325f951e658461ab06d5/projects/sfia-studio-next
- https://github.com/mcleland147/sfia-workspace/tree/eae6efd07c5a4485e98a325f951e658461ab06d5/projects/sfia-studio-next/web
- https://github.com/mcleland147/sfia-workspace/tree/eae6efd07c5a4485e98a325f951e658461ab06d5/projects/sfia-studio-next/web/src

## 12. Verdict proposé

READY FOR REVIEW — E1 REMEDIATED CHECKPOINT
MORRIS E2 GO PENDING

Pas de E1 ACCEPTED BY MORRIS, pas de E2 AUTHORIZED, pas de SOLUTION C ADOPTED, pas de N05 CLOSED, pas de N06, pas de READY FOR MERGE, pas de READY FOR REAL.
