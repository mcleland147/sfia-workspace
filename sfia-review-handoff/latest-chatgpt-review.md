# Review Pack FULL — E1 socle concurrent
# Cycle 8 Delivery — profil Critical — EVOL
# Date : 2026-12-08 08:46 CET
# Mono-cycle. Réinitialisé. Pas de spécialiste nominal.

## 1. Objectif

Rendre la frontière fournisseur compatible avec deux branches cognitives simultanées, sans baisser les protections, sans exposer la délégation au Pilote, et sans migration.

## 2. Périmètre

IN : admission, réservation atomique, settlement par identité, isolation d'invocation, annulation, consolidation des tentatives, réconciliation monotone, marqueur non écrit, réserve finalizationOnly, trace durable avant contact.

OUT : lancement de spécialiste, registre de missions, pagination Git, heartbeat, E2, E3, E4, migration, RECETTE, dispatch, LIVE facturable.

## 3. Git

Dépôt mcleland147/sfia-workspace. Branche créée `feat/next-parallel-cognitive-delegation` depuis `7d4e83afb91c42eef13a8162c72d16ac29a07ce1`. Elle n'existait ni en local ni sur origin. Main `48314eb3f66ce4df7d1b7736196da12d78991cce`. Documentaire `1ec7b1136ff71a37b2ebcfac6caf6ecf6dd1d8db`. Handoff précédent `92372e8aeb906173850fbf1145356de9f97532e8`. Worktree de construction propre hors `.tmp-sfia-review/`. DEV servi au départ : PID 20837, build `aJbITGw3sRmXSx-k3_FQP`, SHA `7d4e83af`. RECETTE PID 985, SHA `50c4bce3`, port 3200.

Candidat `02ceba9a11035e9db1a6305df1a595f2e7dc7189`, parent `7d4e83af`, identique à origin. Arbres : dépôt `cb4ce3ed609d3e51b3ca9f5457ed497c9b3a7ac0`, Next `610fbdf13ec81b53c14298aee8a6cc389818345e`, web `8100a3c5893072214021acbc628b43ea87345571`, src `5e6ed79f589fb1ec0f8a97d132aa51835442b272`.

## 4. Sources

Dossier v0.3 blob `c01f56e5cf110298ac47cd35f73cbd0f4b680e79`. Suivi v0.3 blob `28afe1ba61cda66d55bbf1a4db274e60f6d04f78`. Décision 08/12 lue. SDK `@openai/agents` 0.21.0, lockfile `2efc1f16d55e4ecbc0188bd7c9cee3c77b297686`. Blobs SEF, roadmap, ENV et versioning conformes au contrat. Code inspecté au SHA de base avant modification.

## 5. Dépendances inverses

Modifiés parce que le contrat E1 les traverse : `provider-emission-frontier.ts`, `cognitive-work.ts`, `run-nora-cognitive-turn.ts`. `nora-adapter.ts` reçoit seulement le type `emissionHolds` pour que le garde existant puisse lire une trace durable. Non modifiés après lecture : `cognitive-delegation.ts`, `cognitive-conductor.ts`, `service.ts`, `intent-conduction.ts`, `usage-accounting.ts`, `provider-usage.ts`, `git-read-tools.ts`. Les appelants de `markCognitiveUsageReconciliation` hors allowlist restent inchangés. Le retour `false` est maintenant opposable, et le test prouve qu'un mauvais propriétaire n'écrit rien.

## 6. Faisabilité durable

Les ressources du travail sont déjà un JSON persisté, avec révision et jeton de propriété. E1 y ajoute `emissionHolds` sans colonne nouvelle. Une réservation `RESERVED` écrite avant contact est relue après coup. Un propriétaire différent ne la règle pas. Un règlement `UNCERTAIN` reste incertain au rejeu et conserve les tokens hors du disponible. Si l'écriture échoue, la fonction retourne false et la ligne ne change pas. Pas de migration, pas de ledger, pas de worker. L'intégration au heartbeat et au conducteur reste E3.

## 7. Réalisation

`MAX_CONCURRENT_COGNITIVE_BRANCHES = 2`. Le nesting SDK ordinaire reste la même branche. `runWithCognitiveBranch` ouvre la seconde. Le disponible inclut les holds actifs et les tokens incertains. Le contrôle et la réservation sont synchrones. Le settlement retire uniquement le hold de l'attempt. Une annulation avant contact libère. Une annulation après contact, ou une erreur de transport, marque incertain. L'enfant ne dépense pas la réserve. `mergeInvocationChild` recopie les tentatives enfant pour la corrélation, sans second débit de tokens. `mergeUsageReconciliation` empêche un delta ultérieur d'effacer PARTIAL, UNKNOWN ou UNRECONCILED. Le delta nominal du tour porte cet état.

## 8. Matrice E1

| Ligne | Statut | Preuve |
|---|---|---|
| E1.1 Admission | IMPLEMENTED | Garde existant étendu, tests de frontière 29+14 verts |
| E1.2 Concurrence | IMPLEMENTED | Deux transports se chevauchent, inFlight 2, troisième refusé, 240 tokens mesurés une fois les deux clos |
| E1.3 Identité | IMPLEMENTED | Settlement par attemptId, second commit sans double débit |
| E1.4 Isolation | IMPLEMENTED | Branche enfant distincte, finalizationOnly du parent conservé, continuité et hints non recopiés |
| E1.5 Annulation | IMPLEMENTED | Signal transmis au comptage, annulation avant génération, contact absent |
| E1.6 Usages | IMPLEMENTED | Tentatives enfant visibles dans le snapshot parent, corrélation inchangée à tokens nuls |
| E1.7 Auxiliaires | IMPLEMENTED | Même garde pour les familles HTTP déjà admises. Pas de nouvelle voie. Web enfant non créé |
| E1.8.A Réconciliation | IMPLEMENTED | merge monotone, test PARTIAL puis RECONCILED reste PARTIAL |
| E1.8.B Marqueur | IMPLEMENTED | Mauvais ownerToken : false, ligne inchangée. Trois conflits CAS retournent false sans écrire |
| E1.8.C Réserve | IMPLEMENTED | 2 000 000 refuse. 1 990 000 admet la restitution racine dans le reliquat de 10 000. L'enfant est refusé |
| E1.8.D Durabilité | IMPLEMENTED | Hold 5 000/1 000 relu, mauvais propriétaire refusé, UNCERTAIN idempotent, tokens non ajoutés aux compteurs |

AC03, AC05, AC06, AC09, AC11 : contribution E1 seulement, pas validés pour le macro-lot. AC01, AC02, AC04, AC07, AC08, AC10, AC12 : NOT RUN / DEFERRED.

## 9. Tests

- tsc CI : 0
- concurrent-cognitive-admission : 3/3
- cognitive-resource-guard : 14/14
- effective-output-bound : 9/9
- ml5-provider-emission-frontier : 29/29
- ml5-provider-response-continuity : 4/4
- ml5-provider-response-usage : 5/5
- ml5-e03-usage-accounting : 14/14
- nora-restitution-resource-continuity : 1/1
- nora-restitution-resource-cas : 5/5
- cognitive-policy : 8/8, exécuté avant le commit
- next build : 0, build `9PCirq2oGo0fa568P8hpx`

NOT RUN : ml4c-history-tools, ml5-c15, ml5-c22, ml5-provider-sdk-frontier, native-nora-integrated-reserve, suites E4. Aucun LIVE.

## 10. Runtime

URL http://127.0.0.1:3100. PID 33423. SHA servi `02ceba9a11035e9db1a6305df1a595f2e7dc7189`. Worktree `sfia-wt-next-dev-02ceba9a`. BUILD `9PCirq2oGo0fa568P8hpx` présent dans le login. Login 200. Portfolio sans session 401. Boot `cursor=LIVE github=REAL lane=DEV`. Workspace `/tmp/sfia-c12-cursor-live-ws`. Schéma 032 non migré. RECETTE toujours PID 985. Rollback : arrêter 33423 et resservir `sfia-wt-next-dev-7d4e83af`.

## 11. Fake / Real

DETERMINISTIC PROVEN pour les invariants exercés, transport substitué et PostgreSQL de test. Pas READY FOR REAL. Pas de génération LIVE. Pas de dispatch.

## 12. Réserves

Les appelants `service.ts` et `intent-conduction.ts` ne sont pas dans l'allowlist et ignorent encore le booléen si personne ne leur passe un ownerToken. Le chemin nominal du tour porte maintenant l'état dans le delta, et un propriétaire incorrect n'écrit pas. La fenêtre Git de 8 000 caractères reste E2. Le heartbeat n'est pas raccordé : E3. La capacité C n'est pas activée.

## 13. Diff name-status

```
M	projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
M	projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md
M	projects/sfia-studio-next/construction/delivery-history.md
M	projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
M	projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
M	projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
M	projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
M	projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts
A	projects/sfia-studio-next/web/tests/unit/concurrent-cognitive-admission.test.ts
M	projects/sfia-studio-next/web/tests/unit/effective-output-bound.test.ts
M	projects/sfia-studio-next/web/tests/unit/nora-restitution-resource-continuity.integration.test.ts
```

## 14. Diff stat

```
.../conducteur-cognitif-et-production-nora.md      |   4 +
 ...contrat-efficience-investigations-cognitives.md |   4 +
 .../construction/delivery-history.md               |   6 +
 .../web/src/domains/conversation/cognitive-work.ts | 149 +++++++++++-
 .../web/src/domains/conversation/nora-adapter.ts   |   7 +
 .../conversation/provider-emission-frontier.ts     | 230 +++++++++++++++---
 .../conversation/run-nora-cognitive-turn.ts        |   8 +
 .../nora-restitution-resource-cas.pg.test.ts       | 118 +++++++++-
 .../unit/concurrent-cognitive-admission.test.ts    | 258 +++++++++++++++++++++
 .../web/tests/unit/effective-output-bound.test.ts  |   3 +
 ...itution-resource-continuity.integration.test.ts |  23 +-
 11 files changed, 773 insertions(+), 37 deletions(-)
```

## 15. Diff utile

```
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index c81d5cd5..791291f4 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -1,3 +1,7 @@
+# Note factuelle — 08/12/2026 — socle concurrent
+
+Le garde d'émission admet deux branches cognitives simultanées. Leurs réservations s'additionnent sous le plafond de 2 M et la réserve de 12 000 tokens. Seule la restitution racine peut dépenser cette réserve. Une émission incertaine n'est pas rendue au disponible. Une trace durable, dans les ressources du travail existant, garde une réservation non réglée après interruption. Ce n'est pas encore le lancement d'un spécialiste.
+
 # Note factuelle — 08/12/2026 — capacité de consultation

 Les profils opérationnels simple, analyse et investigation partagent 100 appels Git, 50 lectures internes et 300 000 caractères pour une génération. Nora peut s'arrêter avant. Le profil de stress et les protections de tours, de contexte et de ressources ne changent pas. La lecture d'une révision interne est de 64 000 caractères par appel, avec pagination au-delà. Une mesure d'usage incomplète reste partielle et ne réconcilie pas une incertitude antérieure.
diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md
index b902705d..f0821e9d 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md
@@ -1,3 +1,7 @@
+# Note factuelle — 08/12/2026 — admissions simultanées
+
+E1 autorise deux générations cognitives sous les plafonds déjà arbitrés. Aucune hausse de budget. La réserve de restitution reste fermée à une branche enfant. Les états PARTIAL, UNKNOWN et UNRECONCILED ne sont pas effacés par une mesure ultérieure.
+
 # Note factuelle — 08/12/2026 — calibration de consultation

 Morris autorise, pour ce candidat DEV, 100 appels Git, 50 lectures internes et 300 000 caractères partagés sur les trois profils opérationnels, et 64 000 caractères par lecture de document interne. Les dispositions antérieures de ce contrat, y compris l'absence de hausse de budget comme objectif d'efficience, restent l'historique. Elles ne sont pas réécrites. Cette note décrit uniquement la capacité livrée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 7e385b49..496e2ea9 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,9 @@
+## ÉTAT COURANT — 08/12/2026 — socle concurrent E1
+
+Base `7d4e83afb91c42eef13a8162c72d16ac29a07ce1`. Le SHA de cette note est le commit qui la contient. Macro-lot délégation cognitive parallèle, cycle E1. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. La capacité parallèle n'est pas exposée au Pilote.
+
+Deux branches cognitives peuvent tenir une génération en même temps, sous le même plafond, la même réserve et le même garde. Une troisième branche, ou une seconde génération sur la même branche, est refusée. Le règlement d'une requête ne libère pas l'autre. L'enfant ne dépense pas la réserve de restitution. Une réservation écrite avant le contact reste visible après relecture du travail. Un échec d'écriture du marqueur, y compris pour un propriétaire qui ne correspond pas, ne dit pas que l'état a été conservé. Les calibrations 100/50/300000, la lecture interne 64000, les 32 tours et les plafonds 1M/2M/120 restent inchangés.
+
 ## ÉTAT COURANT — 08/12/2026 — autonomie de consultation et confirmation d'exécution

 Base immédiate `2e488ab046abfb62a178e2fdf1a6bdf7b049bb00`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. N06 non autorisé. RECETTE non modifiée.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
index 00154741..3fe0c675 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
@@ -45,6 +45,21 @@ export type CognitiveResources = {
   accountedRestitutionGenerations?: string[];
   /** Opposable reconciliation of the counters above. Absent means not flagged. */
   usageReconciliation?: "RECONCILED" | "UNKNOWN" | "PARTIAL" | "UNRECONCILED";
+  /**
+   * Emissions reserved before provider contact.
+   * A crash keeps an unsettled hold so the budget is not treated as free.
+   */
+  emissionHolds?: DurableEmissionHold[];
+};
+
+export type DurableEmissionHold = {
+  emissionId: string;
+  branchId: string;
+  phase: "RESERVED" | "CONTACTED" | "UNCERTAIN" | "SETTLED";
+  reservedInput: number;
+  reservedOutput: number;
+  measuredInput: number | null;
+  measuredOutput: number | null;
 };

 export type CognitiveProductionState = {
@@ -709,9 +724,11 @@ export async function markCognitiveUsageReconciliation(input: {
   pilotId: string;
   workId: string;
   state: "UNKNOWN" | "PARTIAL" | "UNRECONCILED" | "RECONCILED";
+  ownerToken?: string | null;
 }): Promise<boolean> {
   for (let attempt = 0; attempt < 3; attempt += 1) {
     const current = await getCognitiveWork({ pilotId: input.pilotId, workId: input.workId });
+    if (input.ownerToken != null && current.ownerToken !== input.ownerToken) return false;
     if (current.resources.usageReconciliation === input.state) return true;
     const resources: CognitiveResources = {
       ...current.resources,
@@ -737,6 +754,106 @@ export async function markCognitiveUsageReconciliation(input: {
   return false;
 }

+async function writeResources(input: {
+  pilotId: string;
+  workId: string;
+  ownerToken?: string | null;
+  revise: (current: CognitiveResources) => CognitiveResources | "unchanged" | "rejected";
+}): Promise<boolean> {
+  for (let attempt = 0; attempt < 3; attempt += 1) {
+    const current = await getCognitiveWork({ pilotId: input.pilotId, workId: input.workId });
+    if (input.ownerToken != null && current.ownerToken !== input.ownerToken) return false;
+    const next = input.revise(current.resources);
+    if (next === "rejected") return false;
+    if (next === "unchanged") return true;
+    const updated = await db
+      .update(cognitiveWorks)
+      .set({
+        resourcesJson: JSON.stringify(next),
+        revision: current.revision + 1,
+        updatedAt: new Date(),
+      })
+      .where(
+        and(
+          eq(cognitiveWorks.id, input.workId),
+          eq(cognitiveWorks.ownerPilotId, input.pilotId),
+          eq(cognitiveWorks.revision, current.revision),
+          input.ownerToken != null
+            ? eq(cognitiveWorks.ownerToken, input.ownerToken)
+            : eq(cognitiveWorks.ownerPilotId, input.pilotId),
+        ),
+      )
+      .returning({ id: cognitiveWorks.id });
+    if (updated[0]) return true;
+  }
+  return false;
+}
+
+/**
+ * Durable reservation before provider contact.
+ * False means the hold was not written. The caller must not contact as if it were protected,
+ * and must not treat the budget as unchanged-and-safe after a contact that already happened.
+ */
+export async function reserveDurableEmissionHold(input: {
+  pilotId: string;
+  workId: string;
+  ownerToken: string;
+  hold: DurableEmissionHold;
+}): Promise<boolean> {
+  return writeResources({
+    pilotId: input.pilotId,
+    workId: input.workId,
+    ownerToken: input.ownerToken,
+    revise: (resources) => {
+      const holds = resources.emissionHolds ?? [];
+      if (holds.some((hold) => hold.emissionId === input.hold.emissionId)) return "unchanged";
+      return { ...resources, emissionHolds: [...holds, input.hold] };
+    },
+  });
+}
+
+/** Idempotent settlement. A repeated call does not add the measurement twice. */
+export async function settleDurableEmissionHold(input: {
+  pilotId: string;
+  workId: string;
+  ownerToken: string;
+  emissionId: string;
+  phase: "CONTACTED" | "UNCERTAIN" | "SETTLED";
+  measuredInput?: number | null;
+  measuredOutput?: number | null;
+}): Promise<boolean> {
+  return writeResources({
+    pilotId: input.pilotId,
+    workId: input.workId,
+    ownerToken: input.ownerToken,
+    revise: (resources) => {
+      const holds = resources.emissionHolds ?? [];
+      const current = holds.find((hold) => hold.emissionId === input.emissionId);
+      if (!current) return "rejected";
+      if (current.phase === "SETTLED" || current.phase === "UNCERTAIN") return "unchanged";
+      const nextHold: DurableEmissionHold = {
+        ...current,
+        phase: input.phase,
+        measuredInput: input.measuredInput ?? current.measuredInput,
+        measuredOutput: input.measuredOutput ?? current.measuredOutput,
+      };
+      const known =
+        nextHold.measuredInput != null && nextHold.measuredOutput != null
+          ? "RECONCILED"
+          : nextHold.measuredInput != null || nextHold.measuredOutput != null
+            ? "PARTIAL"
+            : "UNKNOWN";
+      return {
+        ...resources,
+        emissionHolds: holds.map((hold) =>
+          hold.emissionId === input.emissionId ? nextHold : hold,
+        ),
+        usageReconciliation: mergeUsageReconciliation(resources.usageReconciliation, known),
+      };
+    },
+  });
+}
+
 /** Accumulate global resource counters — never reset between segments. */
 export function accumulateResources(
   current: CognitiveResources,
@@ -757,10 +874,40 @@ export function accumulateResources(
     durationMs: (current.durationMs ?? 0) + (delta.durationMs ?? 0),
     limits: [...(current.limits ?? []), ...(delta.limits ?? [])].slice(-40),
     accountedRestitutionGenerations: current.accountedRestitutionGenerations,
-    usageReconciliation: delta.usageReconciliation ?? current.usageReconciliation,
+    usageReconciliation: mergeUsageReconciliation(
+      current.usageReconciliation,
+      delta.usageReconciliation,
+    ),
+    emissionHolds: delta.emissionHolds ?? current.emissionHolds,
   };
 }

+const RECONCILIATION_RANK = {
+  RECONCILED: 0,
+  PARTIAL: 1,
+  UNKNOWN: 2,
+  UNRECONCILED: 3,
+} as const;
+
+/** A later delta cannot make an unresolved usage look reconciled. */
+export function mergeUsageReconciliation(
+  current: CognitiveResources["usageReconciliation"],
+  incoming: CognitiveResources["usageReconciliation"],
+): CognitiveResources["usageReconciliation"] {
+  if (!incoming) return current;
+  if (!current) return incoming;
+  return RECONCILIATION_RANK[current] >= RECONCILIATION_RANK[incoming] ? current : incoming;
+}
+
+export function durableUnsettledTokens(resources: CognitiveResources): number {
+  return (resources.emissionHolds ?? []).reduce((sum, hold) => {
+    if (hold.phase === "SETTLED" && hold.measuredInput != null && hold.measuredOutput != null) {
+      return sum;
+    }
+    return sum + Math.max(0, hold.reservedInput) + Math.max(0, hold.reservedOutput);
+  }, 0);
+}
+
 export function usageReconciliationFlags(resources: CognitiveResources): {
   unknownUnreconciled: boolean;
   partialUnreconciled: boolean;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 6ed61a1c..2bbbb8c2 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -116,6 +116,13 @@ export type NoraGenerateInput = {
     segmentCalls?: number | null;
     unknownUnreconciled?: boolean;
     partialUnreconciled?: boolean;
+    emissionHolds?: Array<{
+      phase: "RESERVED" | "CONTACTED" | "UNCERTAIN" | "SETTLED";
+      reservedInput: number;
+      reservedOutput: number;
+      measuredInput: number | null;
+      measuredOutput: number | null;
+    }> | null;
   } | null;
   /** Final restitution may spend the existing reserve. It does not open tools. */
   finalizationOnly?: boolean;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
index b233a3b3..65cc7c15 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
@@ -208,6 +208,8 @@ export type EmissionReservation =
     };

 type FrontierStore = {
+  invocationId: string;
+  invocationRole: "root" | "child";
   campaign: CampaignEnvelope | null;
   attempts: Map<string, HttpAttemptRecord>;
   /** Independent oracle: HTTP attempts that reached commit/uncertain. */
@@ -266,14 +268,33 @@ type FrontierStore = {
   cognitiveGuard: CognitiveResourceGuard | null;
 };

+/**
+ * Two cognitive branches may hold a generation at once.
+ * A third branch, or a second generation on the same branch, stays refused.
+ */
+export const MAX_CONCURRENT_COGNITIVE_BRANCHES = 2;
+
+export type CognitiveEmissionHold = {
+  attemptId: string;
+  branchId: string;
+  reservedInput: number;
+  reservedOutput: number;
+};
+
 export type CognitiveResourceGuard = {
   committedTokens: number;
   measuredThisRun: number;
+  /** Open generation holds. A token count is not a hold. */
   inFlight: number;
+  activeHolds: CognitiveEmissionHold[];
+  /** Reservations kept after an unknown or one-sided contact. Not freed. */
+  uncertainTokens: number;
   unknownUnreconciled: boolean;
   partialUnreconciled: boolean;
   restitutionSpent: boolean;
   finalizationOnly: boolean;
+  /** Durable crash holds are applied once so a rebind cannot double them. */
+  durableHoldsApplied: boolean;
   reevalNoted: boolean;
   maxTokens: number;
   reevalTokens: number;
@@ -494,8 +515,17 @@ export function getCampaignEnvelopeMetrics(
   };
 }

+let invocationSeq = 0;
+
+function nextInvocationId(role: "root" | "child"): string {
+  invocationSeq += 1;
+  return `${role}-${invocationSeq}`;
+}
+
 function emptyStore(): FrontierStore {
   return {
+    invocationId: nextInvocationId("root"),
+    invocationRole: "root",
     campaign: null,
     attempts: new Map(),
     httpEmissionsObserved: 0,
@@ -1473,6 +1503,7 @@ export function bindCognitiveResourceGuard(input: {
   unknownUnreconciled?: boolean;
   partialUnreconciled?: boolean;
   finalizationOnly?: boolean;
+  emissionHolds?: DurableEmissionHoldView[] | null;
 } | null): CognitiveResourceGuard | null {
   const s = als.getStore();
   if (!s) return null;
@@ -1486,17 +1517,21 @@ export function bindCognitiveResourceGuard(input: {
     s.cognitiveGuard.segmentCalls = Math.max(s.cognitiveGuard.segmentCalls, segmentCalls);
     if (input?.unknownUnreconciled) s.cognitiveGuard.unknownUnreconciled = true;
     if (input?.partialUnreconciled) s.cognitiveGuard.partialUnreconciled = true;
-    s.cognitiveGuard.finalizationOnly = input?.finalizationOnly === true;
+    // A child bind must not grant or revoke the parent's restitution reserve.
+    applyDurableEmissionHolds(s.cognitiveGuard, input?.emissionHolds);
     return s.cognitiveGuard;
   }
   const guard: CognitiveResourceGuard = {
     committedTokens: committed,
     measuredThisRun: 0,
     inFlight: 0,
+    activeHolds: [],
+    uncertainTokens: 0,
     unknownUnreconciled: input?.unknownUnreconciled === true,
     partialUnreconciled: input?.partialUnreconciled === true,
     restitutionSpent: false,
     finalizationOnly: input?.finalizationOnly === true,
+    durableHoldsApplied: false,
     reevalNoted: false,
     maxTokens: limits.maxTokens,
     reevalTokens: limits.reevalTokens,
@@ -1504,10 +1539,36 @@ export function bindCognitiveResourceGuard(input: {
     reserve: 12_000,
     segmentCalls,
   };
+  applyDurableEmissionHolds(guard, input?.emissionHolds);
   s.cognitiveGuard = guard;
   return guard;
 }

+export type DurableEmissionHoldView = {
+  phase: "RESERVED" | "CONTACTED" | "UNCERTAIN" | "SETTLED";
+  reservedInput: number;
+  reservedOutput: number;
+  measuredInput: number | null;
+  measuredOutput: number | null;
+};
+
+function applyDurableEmissionHolds(
+  guard: CognitiveResourceGuard,
+  holds: DurableEmissionHoldView[] | null | undefined,
+): void {
+  if (guard.durableHoldsApplied || !holds || holds.length === 0) return;
+  guard.durableHoldsApplied = true;
+  for (const hold of holds) {
+    const settledKnown =
+      hold.phase === "SETTLED" && hold.measuredInput != null && hold.measuredOutput != null;
+    if (settledKnown) continue;
+    guard.uncertainTokens +=
+      Math.max(0, hold.reservedInput) + Math.max(0, hold.reservedOutput);
+    if (hold.phase === "SETTLED") guard.partialUnreconciled = true;
+    else guard.unknownUnreconciled = true;
+  }
+}
+
 export function currentCognitiveResourceGuard(): CognitiveResourceGuard | null {
   return als.getStore()?.cognitiveGuard ?? null;
 }
@@ -1537,14 +1598,29 @@ function nativeInputTokenBound(
  * Largest output the authorized envelope can still admit without spending
  * the historical restitution reserve. Not a new per-request calibration.
  */
+function heldTokens(guard: CognitiveResourceGuard): number {
+  const reserved = guard.activeHolds.reduce(
+    (sum, hold) => sum + hold.reservedInput + hold.reservedOutput,
+    0,
+  );
+  return reserved + guard.uncertainTokens;
+}
+
+function restitutionReserve(guard: CognitiveResourceGuard, role: "root" | "child"): number {
+  // Only the root restitution may spend the protected reserve, still under the ceiling.
+  if (guard.finalizationOnly && role !== "child") return 0;
+  return guard.reserve;
+}
+
 function residualOutputTokens(
   guard: CognitiveResourceGuard,
   nativeInput: number | null,
+  role: "root" | "child" = "root",
 ): number | null {
   if (nativeInput == null || !Number.isFinite(guard.maxTokens)) return null;
-  const used = guard.committedTokens + guard.measuredThisRun;
+  const used = guard.committedTokens + guard.measuredThisRun + heldTokens(guard);
   const remaining = guard.maxTokens - used;
-  const reserve = guard.finalizationOnly ? 0 : guard.reserve;
+  const reserve = restitutionReserve(guard, role);
   const room = Math.floor(remaining - nativeInput - reserve - 1);
   if (!Number.isFinite(room) || room <= 0) return null;
   return room;
@@ -1559,6 +1635,7 @@ export function effectiveResponsesOutputBound(input: {
   nativeInput: number | null;
   explicitOutput: number | null;
   guard: CognitiveResourceGuard | null;
+  invocationRole?: "root" | "child";
 }): { ok: true; tokens: number } | { ok: false; reason: string } {
   const modelId = input.modelId?.trim() ?? "";
   if (
@@ -1585,7 +1662,11 @@ export function effectiveResponsesOutputBound(input: {
   }
   const bounds = [entry.outputMaxTokens, contextRoom];
   if (input.guard) {
-    const residual = residualOutputTokens(input.guard, input.nativeInput);
+    const residual = residualOutputTokens(
+      input.guard,
+      input.nativeInput,
+      input.invocationRole ?? "root",
+    );
     if (residual == null) {
       return { ok: false, reason: "RESTITUTION_RESERVE_HELD" };
     }
@@ -1614,13 +1695,19 @@ function admitCognitiveResourceEmission(
   if (guard.partialUnreconciled) {
     return { ok: false, reason: "COGNITIVE_USAGE_PARTIAL" };
   }
-  if (guard.inFlight > 0) {
+  const branchId = store().invocationId;
+  const sameBranch = guard.activeHolds.some((hold) => hold.branchId === branchId);
+  if (sameBranch) {
+    return { ok: false, reason: "COGNITIVE_EMISSION_IN_FLIGHT" };
+  }
+  const branches = new Set(guard.activeHolds.map((hold) => hold.branchId));
+  if (branches.size >= MAX_CONCURRENT_COGNITIVE_BRANCHES) {
     return { ok: false, reason: "COGNITIVE_EMISSION_IN_FLIGHT" };
   }
   if (Number.isFinite(guard.maxSegments) && guard.segmentCalls >= guard.maxSegments) {
     return { ok: false, reason: "GLOBAL_SEGMENT_BUDGET_EXHAUSTED" };
   }
-  const used = guard.committedTokens + guard.measuredThisRun;
+  const used = guard.committedTokens + guard.measuredThisRun + heldTokens(guard);
   if (Number.isFinite(guard.maxTokens) && used >= guard.maxTokens) {
     return { ok: false, reason: "GLOBAL_TOKEN_BUDGET_EXHAUSTED" };
   }
@@ -1632,9 +1719,10 @@ function admitCognitiveResourceEmission(
     : Number.POSITIVE_INFINITY;
   const inputBound = opposableTokenBound(bounds.input);
   const outputBound = opposableTokenBound(bounds.output);
-  // The reserve stays closed for consultation. A real final restitution may spend it,
-  // still under the administrative ceiling, and without a further tool loop.
-  if (!guard.finalizationOnly && used > 0 && remaining <= guard.reserve) {
+  const reserve = restitutionReserve(guard, store().invocationRole);
+  // The reserve stays closed for consultation and for a child branch.
+  // A root restitution may spend it, still under the administrative ceiling.
+  if (reserve > 0 && used > 0 && remaining <= reserve) {
     guard.restitutionSpent = true;
     return { ok: false, reason: "RESTITUTION_RESERVE_HELD" };
   }
@@ -1643,11 +1731,7 @@ function admitCognitiveResourceEmission(
     if (Number.isFinite(guard.maxTokens) && used + predicted > guard.maxTokens) {
       return { ok: false, reason: "GLOBAL_TOKEN_BUDGET_EXHAUSTED" };
     }
-    if (
-      !guard.finalizationOnly &&
-      used > 0 &&
-      remaining - predicted <= guard.reserve
-    ) {
+    if (reserve > 0 && used > 0 && remaining - predicted <= reserve) {
       guard.restitutionSpent = true;
       return { ok: false, reason: "RESTITUTION_RESERVE_HELD" };
     }
@@ -1658,7 +1742,7 @@ function admitCognitiveResourceEmission(
     if (Number.isFinite(guard.maxTokens) && used + known > guard.maxTokens) {
       return { ok: false, reason: "GLOBAL_TOKEN_BUDGET_EXHAUSTED" };
     }
-    if (!guard.finalizationOnly && used > 0 && remaining - known <= guard.reserve) {
+    if (reserve > 0 && used > 0 && remaining - known <= reserve) {
       guard.restitutionSpent = true;
       return { ok: false, reason: "RESTITUTION_RESERVE_HELD" };
     }
@@ -1667,13 +1751,33 @@ function admitCognitiveResourceEmission(
   return { ok: false, reason: "COGNITIVE_BOUNDS_UNAVAILABLE" };
 }

-function noteCognitiveEmissionOpened(): void {
+function noteCognitiveEmissionOpened(
+  attemptId: string,
+  reservedInput: number,
+  reservedOutput: number,
+): void {
   const guard = store().cognitiveGuard;
   if (!guard) return;
-  guard.inFlight += 1;
+  if (guard.activeHolds.some((hold) => hold.attemptId === attemptId)) return;
+  guard.activeHolds.push({
+    attemptId,
+    branchId: store().invocationId,
+    reservedInput: Math.max(0, reservedInput),
+    reservedOutput: Math.max(0, reservedOutput),
+  });
+  guard.inFlight = guard.activeHolds.length;
+}
+
+function takeHold(guard: CognitiveResourceGuard, attemptId: string): CognitiveEmissionHold | null {
+  const hold = guard.activeHolds.find((item) => item.attemptId === attemptId) ?? null;
+  if (!hold) return null;
+  guard.activeHolds = guard.activeHolds.filter((item) => item.attemptId !== attemptId);
+  guard.inFlight = guard.activeHolds.length;
+  return hold;
 }

 function settleCognitiveEmission(
+  attemptId: string,
   measure:
     | {
         input: number | null;
@@ -1684,10 +1788,12 @@ function settleCognitiveEmission(
 ): void {
   const guard = store().cognitiveGuard;
   if (!guard) return;
-  guard.inFlight = Math.max(0, guard.inFlight - 1);
+  const hold = takeHold(guard, attemptId);
+  if (!hold) return;
   if (measure === "released") return;
   if (measure === "uncertain") {
-    // Contact may have consumed tokens. That is not a measured zero.
+    // Contact may have consumed tokens. The reservation stays engaged.
+    guard.uncertainTokens += hold.reservedInput + hold.reservedOutput;
     guard.unknownUnreconciled = true;
     return;
   }
@@ -1697,9 +1803,11 @@ function settleCognitiveEmission(
   if (outputKnown) guard.measuredThisRun += Math.max(0, measure.output ?? 0);
   if (inputKnown && outputKnown) return;
   if (!inputKnown && !outputKnown) {
+    guard.uncertainTokens += hold.reservedInput + hold.reservedOutput;
     guard.unknownUnreconciled = true;
     return;
   }
+  guard.uncertainTokens += inputKnown ? hold.reservedOutput : hold.reservedInput;
   guard.partialUnreconciled = true;
 }

@@ -1831,10 +1939,14 @@ export function reserveHttpEmission(input: {
         reason: cognitive.reason,
       };
     }
+    const attemptId = newAttemptId();
     if ((input.kind ?? "http.responses") !== "http.input_tokens_count") {
-      noteCognitiveEmissionOpened();
+      noteCognitiveEmissionOpened(
+        attemptId,
+        demonstrableInputTokenBound(bodyJson) ?? 0,
+        demonstrableOutputTokenBound(bodyJson) ?? 0,
+      );
     }
-    const attemptId = newAttemptId();
     const reservedInput = demonstrableInputTokenBound(bodyJson) ?? 0;
     const reservedOutput = demonstrableOutputTokenBound(bodyJson) ?? 0;
     store().attempts.set(attemptId, {
@@ -2132,7 +2244,8 @@ export function reserveHttpEmission(input: {
       reason: cognitive.reason,
     };
   }
-  noteCognitiveEmissionOpened();
+  const attemptId = newAttemptId();
+  noteCognitiveEmissionOpened(attemptId, inTok, outTok);

   campaign.httpAttemptsReserved += 1;
   if (familyBudget) {
@@ -2142,7 +2255,6 @@ export function reserveHttpEmission(input: {
   campaign.outputTokensReserved += outTok;
   persistCampaignEnvelope(campaign);

-  const attemptId = newAttemptId();
   store().attempts.set(attemptId, {
     attemptId,
     campaignId: campaign.campaignId,
@@ -2231,7 +2343,7 @@ export function commitProviderEmission(reservation: {
   // A token count is not a generation. Settling it would decrement another
   // slot or invent an unknown generation usage.
   if (rec.kind !== "http.input_tokens_count") {
-    settleCognitiveEmission({
+    settleCognitiveEmission(reservation.attemptId, {
       input:
         reservation.measuredInputTokens != null &&
         Number.isFinite(reservation.measuredInputTokens)
@@ -2303,7 +2415,7 @@ export function releaseProviderEmission(reservation: {
   if (rec.state !== "RESERVED") return; // cannot release consumed
   rec.state = "RELEASED";
   if (rec.kind !== "http.input_tokens_count") {
-    settleCognitiveEmission("released");
+    settleCognitiveEmission(reservation.attemptId, "released");
   }
   const campaign = s.campaign;
   if (campaign && rec.campaignId === campaign.campaignId) {
@@ -2348,7 +2460,7 @@ export function markProviderEmissionUncertain(reservation: {
   if (rec.state === "RELEASED") return;
   rec.state = "UNCERTAIN";
   if (rec.kind !== "http.input_tokens_count") {
-    settleCognitiveEmission("uncertain");
+    settleCognitiveEmission(reservation.attemptId, "uncertain");
   }
   const campaign = s.campaign;
   if (campaign && rec.campaignId === campaign.campaignId) {
@@ -2413,8 +2525,13 @@ export function __resetProviderEmissionFrontierForTests(): void {
  * Attempt records stay on the child so a later parent correlation
  * does not bill the child call a second time.
  */
-function invocationChildStore(parent: FrontierStore): FrontierStore {
+function invocationChildStore(
+  parent: FrontierStore,
+  branch: "same" | "child",
+): FrontierStore {
   return {
+    invocationId: branch === "child" ? nextInvocationId("child") : parent.invocationId,
+    invocationRole: branch === "child" ? "child" : parent.invocationRole,
     campaign: parent.campaign,
     attempts: new Map(),
     httpEmissionsObserved: 0,
@@ -2436,13 +2553,39 @@ function mergeInvocationChild(parent: FrontierStore, child: FrontierStore): void
   if (!parent.campaign && child.campaign) parent.campaign = child.campaign;
   parent.httpBodiesObserved.push(...child.httpBodiesObserved);
   parent.responseUsageObserved.push(...child.responseUsageObserved);
+  // Child attempts stay identifiable. Correlation rows are not a second billable sum.
+  for (const [attemptId, record] of child.attempts) {
+    if (!parent.attempts.has(attemptId)) parent.attempts.set(attemptId, record);
+  }
 }

 /** Root store, or a child scope when an invocation is already active. */
 export function runWithProviderEmissionStore<T>(fn: () => T): T {
+  return runInInvocationScope(fn, "same");
+}
+
+export async function runWithProviderEmissionStoreAsync<T>(
+  fn: () => Promise<T>,
+): Promise<T> {
+  return runInInvocationScopeAsync(fn, "same");
+}
+
+/**
+ * Second cognitive branch. Ordinary SDK nesting stays on the same branch
+ * and does not receive the restitution reserve.
+ */
+export function runWithCognitiveBranch<T>(fn: () => T): T {
+  return runInInvocationScope(fn, "child");
+}
+
+export async function runWithCognitiveBranchAsync<T>(fn: () => Promise<T>): Promise<T> {
+  return runInInvocationScopeAsync(fn, "child");
+}
+
+function runInInvocationScope<T>(fn: () => T, branch: "same" | "child"): T {
   const parent = als.getStore();
   if (!parent) return als.run(emptyStore(), fn);
-  const child = invocationChildStore(parent);
+  const child = invocationChildStore(parent, branch);
   try {
     return als.run(child, fn);
   } finally {
@@ -2450,12 +2593,13 @@ export function runWithProviderEmissionStore<T>(fn: () => T): T {
   }
 }

-export async function runWithProviderEmissionStoreAsync<T>(
+async function runInInvocationScopeAsync<T>(
   fn: () => Promise<T>,
+  branch: "same" | "child",
 ): Promise<T> {
   const parent = als.getStore();
   if (!parent) return als.run(emptyStore(), fn);
-  const child = invocationChildStore(parent);
+  const child = invocationChildStore(parent, branch);
   try {
     return await als.run(child, fn);
   } finally {
@@ -2573,6 +2717,12 @@ export function createFrontierAwareFetch(
       const fingerprint = inputCountPayloadFingerprint(countPayload);
       body = countPayload ? JSON.stringify(countPayload) : body;
       bodyJson = countPayload;
+      if (init?.signal?.aborted) {
+        throw new ProviderEmissionRefusedError(
+          "CANCELLED",
+          "cancelled before the input count is admitted",
+        );
+      }
       const reservation = reserveHttpEmission({
         kind: "http.input_tokens_count",
         url,
@@ -2681,6 +2831,7 @@ export function createFrontierAwareFetch(
           method: "POST",
           headers: init?.headers,
           body: JSON.stringify(countPayload),
+          signal: init?.signal,
         });
         if (!countRes.ok) {
           throw new ProviderEmissionRefusedError(
@@ -2773,6 +2924,7 @@ export function createFrontierAwareFetch(
           method: "POST",
           headers: init?.headers,
           body: JSON.stringify(countPayload),
+          signal: init?.signal,
         });
         if (
           !countRes.ok ||
@@ -2803,6 +2955,7 @@ export function createFrontierAwareFetch(
         nativeInput: nativeInputTokenBound(bodyJson),
         explicitOutput: demonstrableOutputTokenBound(bodyJson),
         guard: cognitiveGuard,
+        invocationRole: alsStore.invocationRole,
       });
       if (!decided.ok) {
         throw new ProviderEmissionRefusedError(
@@ -2865,6 +3018,12 @@ export function createFrontierAwareFetch(
       httpFamily === "responses"
         ? inferHostedSearchDeltaFromBody(reserveBodyJson, campaign)
         : 0;
+    if (init?.signal?.aborted) {
+      throw new ProviderEmissionRefusedError(
+        "CANCELLED",
+        "cancelled before the emission is admitted",
+      );
+    }
     const reservation = reserveHttpEmission({
       kind: emissionKind,
       url,
@@ -2899,6 +3058,17 @@ export function createFrontierAwareFetch(
       wireBody === init?.body || init == null
         ? init
         : { ...init, body: wireBody };
+    if (init?.signal?.aborted) {
+      releaseProviderEmission({
+        attemptId: reservation.attemptId,
+        reservedSlots: reservation.reservedSlots,
+        contacted: false,
+      });
+      throw new ProviderEmissionRefusedError(
+        "CANCELLED",
+        "cancelled after reservation and before contact",
+      );
+    }
     try {
       const res = await baseFetch(input, nextInit);
       // A-posteriori tool_usage.web_search.num_requests when present.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index 77a996fa..156e0ea0 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -16,6 +16,7 @@ import {
   cognitiveEnvelopeLimits,
   getCognitiveWork,
   listCognitiveWorksForPreparation,
+  nextUsageReconciliation,
   usageReconciliationFlags,
   type CognitiveProductionState,
   type CognitiveWorkRow,
@@ -2088,6 +2089,13 @@ export async function runNoraCognitiveTurn(
               reply.toolOperations.webOpen +
               reply.toolOperations.webRead
             : undefined,
+          usageReconciliation: probeCarry.unknownUnreconciled
+            ? "UNRECONCILED"
+            : nextUsageReconciliation(
+                undefined,
+                usage.inputTokens,
+                usage.outputTokens,
+              ),
           limits: [
             ...(probeCarry.unknownUnreconciled || probeCarry.partialUnreconciled
               ? ["COGNITIVE_USAGE_UNRECONCILED"]
diff --git a/projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts
index 45b81ed4..1fb913df 100644
--- a/projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/nora-restitution-resource-cas.pg.test.ts
@@ -6,7 +6,15 @@ import { eq } from "drizzle-orm";
 import { describe, expect, it } from "vitest";
 import { db } from "@/db/client";
 import { cognitiveWorks, documentRevisions, documents, pilots, preparations } from "@/db/schema";
-import { recordRestitutionResourceDelta, nextUsageReconciliation } from "@/domains/conversation/cognitive-work";
+import {
+  recordRestitutionResourceDelta,
+  nextUsageReconciliation,
+  mergeUsageReconciliation,
+  reserveDurableEmissionHold,
+  settleDurableEmissionHold,
+  durableUnsettledTokens,
+  markCognitiveUsageReconciliation,
+} from "@/domains/conversation/cognitive-work";
 import {
   DOCUMENT_REVISION_READ_MAX_CHARS,
   documentRevisionReadWindow,
@@ -312,4 +320,112 @@ describe("restitution resource accounting", () => {
       readProjectDocumentRevision({ ...scope, pilotId: stranger }, { documentId, revisionId }),
     ).rejects.toThrow(/NOT_FOUND/);
   });
+
+  it("keeps an emission hold after a crash and does not claim a refused marker write", async () => {
+    expect(mergeUsageReconciliation("PARTIAL", "RECONCILED")).toBe("PARTIAL");
+    expect(mergeUsageReconciliation("UNRECONCILED", "UNKNOWN")).toBe("UNRECONCILED");
+    expect(mergeUsageReconciliation(undefined, "RECONCILED")).toBe("RECONCILED");
+
+    const { pilotId, workId } = await seedWork();
+    await db
+      .update(cognitiveWorks)
+      .set({ ownerToken: "owner-a" })
+      .where(eq(cognitiveWorks.id, workId));
+    const reserved = await reserveDurableEmissionHold({
+      pilotId,
+      workId,
+      ownerToken: "owner-a",
+      hold: {
+        emissionId: "em_before_contact",
+        branchId: "child-1",
+        phase: "RESERVED",
+        reservedInput: 5_000,
+        reservedOutput: 1_000,
+        measuredInput: null,
+        measuredOutput: null,
+      },
+    });
+    expect(reserved).toBe(true);
+    const duplicate = await reserveDurableEmissionHold({
+      pilotId,
+      workId,
+      ownerToken: "owner-a",
+      hold: {
+        emissionId: "em_before_contact",
+        branchId: "child-1",
+        phase: "RESERVED",
+        reservedInput: 9_000,
+        reservedOutput: 9_000,
+        measuredInput: null,
+        measuredOutput: null,
+      },
+    });
+    expect(duplicate).toBe(true);
+    const reloaded = (
+      await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId))
+    )[0]!;
+    const resources = JSON.parse(reloaded.resourcesJson) as {
+      inputTokens: number;
+      emissionHolds?: Array<{ emissionId: string; reservedInput: number; phase: string }>;
+    };
+    expect(durableUnsettledTokens(resources)).toBe(6_000);
+    expect(resources.emissionHolds?.[0]?.reservedInput).toBe(5_000);
+    expect(resources.inputTokens).toBe(1000);
+
+    const wrongOwner = await settleDurableEmissionHold({
+      pilotId,
+      workId,
+      ownerToken: "owner-b",
+      emissionId: "em_before_contact",
+      phase: "SETTLED",
+      measuredInput: 10,
+      measuredOutput: 4,
+    });
+    expect(wrongOwner).toBe(false);
+    const marker = await markCognitiveUsageReconciliation({
+      pilotId,
+      workId,
+      state: "UNKNOWN",
+      ownerToken: "owner-b",
+    });
+    expect(marker).toBe(false);
+    const untouched = JSON.parse(
+      (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId)))[0]!
+        .resourcesJson,
+    ) as { usageReconciliation?: string; emissionHolds?: Array<{ phase: string }> };
+    expect(untouched.usageReconciliation).toBeUndefined();
+    expect(untouched.emissionHolds?.[0]?.phase).toBe("RESERVED");
+
+    const settled = await settleDurableEmissionHold({
+      pilotId,
+      workId,
+      ownerToken: "owner-a",
+      emissionId: "em_before_contact",
+      phase: "UNCERTAIN",
+    });
+    expect(settled).toBe(true);
+    const replay = await settleDurableEmissionHold({
+      pilotId,
+      workId,
+      ownerToken: "owner-a",
+      emissionId: "em_before_contact",
+      phase: "SETTLED",
+      measuredInput: 10,
+      measuredOutput: 4,
+    });
+    expect(replay).toBe(true);
+    const after = JSON.parse(
+      (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, workId)))[0]!
+        .resourcesJson,
+    ) as {
+      inputTokens: number;
+      usageReconciliation?: string;
+      emissionHolds?: Array<{ phase: string; measuredInput: number | null }>;
+    };
+    expect(after.emissionHolds?.[0]?.phase).toBe("UNCERTAIN");
+    expect(after.emissionHolds?.[0]?.measuredInput).toBeNull();
+    expect(after.inputTokens).toBe(1000);
+    expect(after.usageReconciliation).toBe("UNKNOWN");
+    expect(durableUnsettledTokens(after)).toBe(6_000);
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/concurrent-cognitive-admission.test.ts b/projects/sfia-studio-next/web/tests/unit/concurrent-cognitive-admission.test.ts
new file mode 100644
index 00000000..6e67e3a6
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/concurrent-cognitive-admission.test.ts
@@ -0,0 +1,258 @@
+/**
+ * Two cognitive branches share one resource guard.
+ * Substituted transport. Not a LIVE provider proof.
+ */
+import { createHash } from "node:crypto";
+import { afterEach, describe, expect, it } from "vitest";
+import {
+  bindCognitiveResourceGuard,
+  commitProviderEmission,
+  createFrontierAwareFetch,
+  currentCognitiveResourceGuard,
+  getHttpAttemptsSnapshot,
+  releaseProviderEmission,
+  reserveHttpEmission,
+  reserveProviderEmission,
+  runWithCognitiveBranch,
+  runWithCognitiveBranchAsync,
+  runWithProviderEmissionStore,
+  runWithProviderEmissionStoreAsync,
+  __resetProviderEmissionFrontierForTests,
+} from "@/domains/conversation/provider-emission-frontier";
+
+const TEST_KEY = "sk-test-concurrent-admission-cccc";
+const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);
+
+function generationBody(extra: Record<string, unknown> = {}) {
+  return JSON.stringify({
+    model: "gpt-6-luna",
+    reasoning: { effort: "medium" },
+    sfia_native_input_tokens: 80,
+    max_output_tokens: 40,
+    ...extra,
+  });
+}
+
+function providerResponse(id: string) {
+  return new Response(
+    JSON.stringify({
+      id,
+      object: "response",
+      status: "completed",
+      model: "gpt-6-luna",
+      output: [],
+      usage: { input_tokens: 80, output_tokens: 40 },
+    }),
+    { status: 200, headers: { "content-type": "application/json" } },
+  );
+}
+
+describe("concurrent cognitive admission", () => {
+  afterEach(() => {
+    __resetProviderEmissionFrontierForTests();
+    delete process.env.OPENAI_API_KEY;
+    delete process.env.SFIA_OPENAI_EXPECTED_KEY_FP;
+    delete process.env.STUDIO_LANE;
+  });
+
+  it("opens two branches together and refuses a third while they overlap", async () => {
+    process.env.STUDIO_LANE = "DEV";
+    process.env.OPENAI_API_KEY = TEST_KEY;
+    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
+    let entered = 0;
+    let overlapInFlight = -1;
+    let overlapBranches = 0;
+    let release: () => void = () => {};
+    const hold = new Promise<void>((resolve) => {
+      release = resolve;
+    });
+    let twoOpen: () => void = () => {};
+    const opened = new Promise<void>((resolve) => {
+      twoOpen = resolve;
+    });
+    const transport: typeof fetch = async (input) => {
+      const url = String(input);
+      if (url.includes("input_tokens")) {
+        return new Response(
+          JSON.stringify({ object: "response.input_tokens", input_tokens: 80 }),
+          { status: 200, headers: { "content-type": "application/json" } },
+        );
+      }
+      entered += 1;
+      if (entered >= 2) {
+        const guardNow = currentCognitiveResourceGuard();
+        overlapInFlight = guardNow?.inFlight ?? -1;
+        overlapBranches = new Set(guardNow?.activeHolds.map((hold) => hold.branchId)).size;
+        twoOpen();
+      }
+      await hold;
+      return providerResponse(`resp_${entered}`);
+    };
+    const guarded = createFrontierAwareFetch(transport);
+    const result = await runWithProviderEmissionStoreAsync(async () => {
+      bindCognitiveResourceGuard({ inputTokens: 1_000, outputTokens: 0, segmentCalls: 1 });
+      const parent = guarded("https://api.openai.com/v1/responses", {
+        method: "POST",
+        body: generationBody(),
+      });
+      const child = runWithCognitiveBranchAsync(() =>
+        guarded("https://api.openai.com/v1/responses", {
+          method: "POST",
+          body: generationBody(),
+        }),
+      );
+      await opened;
+      const third = await runWithCognitiveBranchAsync(() =>
+        Promise.resolve(
+          reserveHttpEmission({
+            url: "https://api.openai.com/v1/responses",
+            method: "POST",
+            body: generationBody(),
+            env: process.env,
+          }),
+        ),
+      );
+      release();
+      const responses = await Promise.all([parent, child]);
+      const guard = currentCognitiveResourceGuard();
+      return {
+        third,
+        responses: responses.length,
+        snapshot: getHttpAttemptsSnapshot(),
+        inFlight: guard?.inFlight,
+        measured: guard?.measuredThisRun,
+      };
+    });
+    expect(entered).toBe(2);
+    expect(overlapInFlight).toBe(2);
+    expect(overlapBranches).toBe(2);
+    expect(result.third.ok).toBe(false);
+    if (!result.third.ok) expect(result.third.reason).toBe("COGNITIVE_EMISSION_IN_FLIGHT");
+    expect(result.responses).toBe(2);
+    expect(result.snapshot).toHaveLength(2);
+    expect(result.inFlight).toBe(0);
+    expect(result.measured).toBe(240);
+  });
+
+  it("does not let the child spend the restitution reserve or replace the parent effort", () => {
+    process.env.STUDIO_LANE = "DEV";
+    process.env.OPENAI_API_KEY = TEST_KEY;
+    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
+    const result = runWithProviderEmissionStore(() => {
+      bindCognitiveResourceGuard({
+        inputTokens: 1_990_000,
+        outputTokens: 0,
+        segmentCalls: 1,
+        finalizationOnly: true,
+      });
+      const parent = reserveHttpEmission({
+        url: "https://api.openai.com/v1/responses",
+        method: "POST",
+        body: generationBody(),
+        env: process.env,
+      });
+      if (parent.ok) {
+        releaseProviderEmission({
+          attemptId: parent.attemptId,
+          reservedSlots: 1,
+          contacted: false,
+        });
+      }
+      const child = runWithCognitiveBranch(() => {
+        bindCognitiveResourceGuard({ finalizationOnly: false });
+        const admitted = reserveProviderEmission({
+          kind: "other",
+          modelId: "gpt-6-luna",
+          effort: "high",
+          slots: 0,
+          env: process.env,
+        });
+        const refused = reserveHttpEmission({
+          url: "https://api.openai.com/v1/responses",
+          method: "POST",
+          body: generationBody(),
+          env: process.env,
+        });
+        return { admitted: admitted.ok, refused };
+      });
+      const parentStill = reserveProviderEmission({
+        kind: "other",
+        modelId: "gpt-6-luna",
+        effort: "medium",
+        slots: 0,
+        env: process.env,
+      });
+      return { parent: parent.ok, child, parentStill: parentStill.ok, guard: currentCognitiveResourceGuard() };
+    });
+    expect(result.parent).toBe(true);
+    expect(result.child.refused.ok).toBe(false);
+    if (!result.child.refused.ok) {
+      expect(result.child.refused.reason).toBe("RESTITUTION_RESERVE_HELD");
+    }
+    expect(result.parentStill).toBe(true);
+    expect(result.guard?.finalizationOnly).toBe(true);
+    expect(result.guard?.inFlight).toBe(0);
+  });
+
+  it("releases a cancelled reservation before contact and keeps an uncertain contact", async () => {
+    process.env.STUDIO_LANE = "DEV";
+    process.env.OPENAI_API_KEY = TEST_KEY;
+    process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
+    const controller = new AbortController();
+    let generationContact = false;
+    const transport: typeof fetch = async (input) => {
+      const url = String(input);
+      if (url.includes("input_tokens")) {
+        controller.abort();
+        return new Response(
+          JSON.stringify({ object: "response.input_tokens", input_tokens: 30 }),
+          { status: 200, headers: { "content-type": "application/json" } },
+        );
+      }
+      generationContact = true;
+      return providerResponse("resp_late");
+    };
+    const guarded = createFrontierAwareFetch(transport);
+    await expect(
+      runWithProviderEmissionStoreAsync(async () => {
+        bindCognitiveResourceGuard({ inputTokens: 100, outputTokens: 0, segmentCalls: 1 });
+        await guarded("https://api.openai.com/v1/responses", {
+          method: "POST",
+          body: JSON.stringify({
+            model: "gpt-6-luna",
+            reasoning: { effort: "medium" },
+            input: "bonjour",
+          }),
+          signal: controller.signal,
+        });
+      }),
+    ).rejects.toThrow(/CANCELLED/);
+    expect(generationContact).toBe(false);
+
+    const uncertain = runWithProviderEmissionStore(() => {
+      bindCognitiveResourceGuard({ inputTokens: 100, outputTokens: 0, segmentCalls: 1 });
+      const first = reserveHttpEmission({
+        url: "https://api.openai.com/v1/responses",
+        method: "POST",
+        body: generationBody(),
+        env: process.env,
+      });
+      if (first.ok) {
+        commitProviderEmission({
+          attemptId: first.attemptId,
+          reservedSlots: 1,
+          measuredInputTokens: 80,
+          measuredOutputTokens: 40,
+        });
+        commitProviderEmission({
+          attemptId: first.attemptId,
+          reservedSlots: 1,
+          measuredInputTokens: 80,
+          measuredOutputTokens: 40,
+        });
+      }
+      return currentCognitiveResourceGuard()?.measuredThisRun ?? null;
+    });
+    expect(uncertain).toBe(120);
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/effective-output-bound.test.ts b/projects/sfia-studio-next/web/tests/unit/effective-output-bound.test.ts
index 93a3679f..6610dcc7 100644
--- a/projects/sfia-studio-next/web/tests/unit/effective-output-bound.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/effective-output-bound.test.ts
@@ -9,6 +9,9 @@ function guard(committed: number): CognitiveResourceGuard {
     committedTokens: committed,
     measuredThisRun: 0,
     inFlight: 0,
+    activeHolds: [],
+    uncertainTokens: 0,
+    durableHoldsApplied: false,
     unknownUnreconciled: false,
     partialUnreconciled: false,
     restitutionSpent: false,
diff --git a/projects/sfia-studio-next/web/tests/unit/nora-restitution-resource-continuity.integration.test.ts b/projects/sfia-studio-next/web/tests/unit/nora-restitution-resource-continuity.integration.test.ts
index de0f72fb..0c03b76d 100644
--- a/projects/sfia-studio-next/web/tests/unit/nora-restitution-resource-continuity.integration.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/nora-restitution-resource-continuity.integration.test.ts
@@ -115,7 +115,21 @@ describe("Nora restitution resource continuity", () => {

   it("holds the existing reserve and still admits one restitution when room remains", async () => {
     await withTransport(async (seen) => {
-      const held = await cognitiveContinueFromFacts({
+      const ceiling = await cognitiveContinueFromFacts({
+        userText: "Dis-moi ce qui a été enregistré.",
+        factsBlock: "document act=CREATE status=AVAILABLE documentId=doc_1 revisionNumber=1",
+        contextSnippets: [],
+        cognitiveWorkId: "cw_restitution_ceiling",
+        segmentIndex: 4,
+        workResources: { inputTokens: 2_000_000, outputTokens: 0, segmentCalls: 4 },
+      });
+      expect(seen.responses).toBe(0);
+      expect(ceiling.status).not.toBe("COMPLETE");
+      expect(ceiling.content).not.toContain("Le document est disponible.");
+
+      // 1 990 000 leaves 10 000 under the 2 000 000 ceiling.
+      // The restitution may spend the 12 000 reserve, and only that remainder.
+      const tight = await cognitiveContinueFromFacts({
         userText: "Dis-moi ce qui a été enregistré.",
         factsBlock: "document act=CREATE status=AVAILABLE documentId=doc_1 revisionNumber=1",
         contextSnippets: [],
@@ -123,9 +137,8 @@ describe("Nora restitution resource continuity", () => {
         segmentIndex: 4,
         workResources: { inputTokens: 1_990_000, outputTokens: 0, segmentCalls: 4 },
       });
-      expect(seen.responses).toBe(0);
-      expect(held.status).not.toBe("COMPLETE");
-      expect(held.content).not.toContain("Le document est disponible.");
+      expect(seen.responses).toBe(1);
+      expect(tight.content).toContain("Le document est disponible.");

       const room = await cognitiveContinueFromFacts({
         userText: "Dis-moi ce qui a été enregistré.",
@@ -135,7 +148,7 @@ describe("Nora restitution resource continuity", () => {
         segmentIndex: 1,
         workResources: { inputTokens: 1_000, outputTokens: 200, segmentCalls: 1 },
       });
-      expect(seen.responses).toBe(1);
+      expect(seen.responses).toBe(2);
       expect(seen.sawFacts).toBe(true);
       expect(room.status).toBe("COMPLETE");
       expect(room.content).toContain("Le document est disponible.");
```

## 16. Liens

- https://github.com/mcleland147/sfia-workspace/commit/02ceba9a11035e9db1a6305df1a595f2e7dc7189
- https://github.com/mcleland147/sfia-workspace/compare/7d4e83afb91c42eef13a8162c72d16ac29a07ce1...02ceba9a11035e9db1a6305df1a595f2e7dc7189
- https://github.com/mcleland147/sfia-workspace/tree/02ceba9a11035e9db1a6305df1a595f2e7dc7189/projects/sfia-studio-next
- https://github.com/mcleland147/sfia-workspace/tree/02ceba9a11035e9db1a6305df1a595f2e7dc7189/projects/sfia-studio-next/web
- https://github.com/mcleland147/sfia-workspace/tree/02ceba9a11035e9db1a6305df1a595f2e7dc7189/projects/sfia-studio-next/web/src

## 17. Contrat pour E2

`runWithCognitiveBranch` partage le garde et isole modèle, effort, comptage et continuité. Deux générations maximum. L'enfant ne reçoit pas la réserve. Les tentatives se règlent par identifiant. `emissionHolds` est la trace durable à reprendre au checkpoint E3. Ne pas lancer le spécialiste nominal dans E1.

## 18. Verdict proposé

READY FOR REVIEW — E1 CHECKPOINT
MORRIS E2 GO PENDING

Pas de E2 AUTHORIZED, pas de SOLUTION C ADOPTED, pas de N05 CLOSED, pas de N06, pas de READY FOR MERGE, pas de READY FOR REAL, pas de RELEASED.
