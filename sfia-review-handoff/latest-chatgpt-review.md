# Review Pack — finalisation du cycle 2 et mise à disposition DEV

Date et heure : 07/12/2026 03:20 Europe/Paris.
Profil : Critical. Type 8 Delivery.
Ce rapport couvre uniquement ce cycle.
Base : 71cf03cf631db259ba6d8caa41778bb3d1804d12.
Candidat : 8180a721ecb3dc7ea1dedae2ec01cc8cda8d4737.
Handoffs d'entrée, non recopiés : 5810c705, 4211d75a, 60641710.

## Git

Worktree /Users/morris/Projects/sfia-wt-next-contract-reliability, propre au départ et à la fin.
HEAD local et distant : 8180a721ecb3dc7ea1dedae2ec01cc8cda8d4737.
Parent : 71cf03cf631db259ba6d8caa41778bb3d1804d12.
Arbre : ed570a5185b1450e15e3ad31323bd635928fb317.
Web : c69be5af009ab485329e793ce7ab7a46dd3b8848.
Web/src : 57bbd7866caa23eb89e296ae10520a9a656d0f7b.
main 48314eb3, documentaire 7aed9ed5, RECETTE d7308336 : inchangés.
Push fast-forward 71cf03cf..8180a721.

Commit : https://github.com/mcleland147/sfia-workspace/commit/8180a721ecb3dc7ea1dedae2ec01cc8cda8d4737
Comparaison : https://github.com/mcleland147/sfia-workspace/compare/71cf03cf631db259ba6d8caa41778bb3d1804d12...8180a721ecb3dc7ea1dedae2ec01cc8cda8d4737

## Causes et corrections

Activité. Le badge « Terminé » du cycle 2 partait du dernier événement COMPLETED. Une lecture terminée pouvait donc clore le tour. La clôture utilisée maintenant est l'événement durable nora.objective, écrit depuis le résultat du tour par terminalObjectiveActivity. Une lecture terminée sur un tour encore actif reste « En cours ». Un objectif LIMITED ou UNKNOWN n'est pas un succès. Une étape limitée reste « Partiel » même si l'objectif du tour est clos.

C6. Reproduit. La révision demandée est drev de la révision 2, pas la révision 3 du focus. Le parcours s'arrête ensuite : d7_prepare PENDING, reason UNQUALIFIED. C'est le contrôle d'autorité existant : une condition de publication absente n'autorise pas le mandat. Ce contrôle n'est pas modifié. L'assertion COMPLETED du test n'est pas changée.

Présentation. Aucun défaut objectif nouveau n'a été corrigé au-delà des acquis du cycle 2. Le rappel de la rubrique 5 est conservé : il distingue consultation, source de réalisation et restriction. La fixture servie sans realizationSources affiche « Aucune source de réalisation n'est enregistrée sur cette version. »

## Validations

tsc -p tsconfig.continuous-integration.json : exit 0.
activity-labels, hiérarchie, fondation documentaire, production native, continuité, bridge : 52 PASS.
Base de test : sfia_next_e2e via le rewrite du setup, port 5433, pas la base DEV ni RECETTE.
next build : succès. BUILD_ID TDo1EShahf-uUA7U2Rbd7.
C6 : FAIL inchangé, cause qualifiée, assertion conservée.
Les cinq autres échecs de ml5-c4-triple-restitution ne sont pas relancés comme chantier. Ils restent au macro-lot 2.

## Environnements

DEV avant : PID 18472, cwd sfia-wt-next-contract-readiness-20261206, build GjCl8X5La9zB_2Rgl2eFk, port 3100.
DEV après : PID 48688, cwd du candidat, build TDo1EShahf-uUA7U2Rbd7, SHA servi 8180a721, login 200, portfolio sans session 401.
Base DEV sfia_next_dev, port 5433, marqueur de schéma human_expression_anchor présent. Aucun reset.
Mode Nora/Cursor du fichier d'environnement DEV conservé : LIVE. Non remplacé par SCRIPTED.
Rollback : relancer next start depuis le cwd précédent, build GjCl8X5La9zB_2Rgl2eFk, avec le fichier d'environnement DEV non modifié.
RECETTE : PID 49313, cwd sfia-wt-next-recette-d7308336, build 9wEaE4oJwCrvn1ofMhYSS, inchangé.

## Visuel

Figma vivant non ouvert. Contrat visuel Git lu.
Captures du runtime servi, fixture synthétique, viewport 1680×970 :
- /dev/ml5-page12-visual/12.02 : quatre engagements, six rubriques, instruction distincte du contrat intégral.
- Rubrique 5 ouverte : critères, preuves, sources de réalisation absentes sur cette fixture, trois restitutions.
- /dev/ml5-page12-visual/12.04 : liste d'interventions de la fixture, pas l'arbre du registre modifié.
Pas de session authentifiée sur un projet. Pas de comparaison géométrique Figma.
Verdict visuel : observation runtime partielle. Conformité Figma non déclarée.

## Session Morris

Point d'entrée : http://127.0.0.1:3100
Ne pas cliquer Oui sur une confirmation de réalisation. Ne pas modifier Procura. Ne pas utiliser RECETTE.

1. Nouveau projet synthétique. Demander un premier contrat. Examiner l'identité, l'absence de doublon, la consultation, le badge d'activité.
2. Mission assez précise. Examiner instruction, cas limites, critères, STOP, six rubriques, trois restitutions.
3. Demander un enrichissement. Vérifier V2 complète, V1 intacte, même clé.
4. Demander une autre mission. Vérifier la séparation et le retour à une version historique.
5. Demander un travail local avec lecture du dépôt et sans push. Ne pas lancer la réalisation.
6. Introduire un document interne nécessaire. Observer si Nora propose la publication. Ne pas l'autoriser dans cette session sauf décision séparée.
7. Comparer la demande, les activités, le contrat enregistré et la réponse. Une étape terminée ne doit pas afficher le tour comme réussi si l'objectif du tour ne l'est pas.
8. Parcourir le registre et la rubrique 5. Les comparer aux frames 12.02, 12.04 et 12.14 du contrat visuel.

Preuves naturelles : IMPLEMENTED — NATURAL BEHAVIOR NOT PROVEN.

## Verdict

READY WITH RESERVES.
Le candidat est publié et servi sur DEV. C6 reste en échec de test parce que la condition de publication non qualifiée bloque le mandat, ce qui est la protection voulue. La conformité Figma et la qualification naturelle restent à Morris.

PROJECT CANDIDATE PUBLISHED — REMOTE VERIFIED.

## Annexe — diff 71cf03cf...8180a721

diff --git a/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md b/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md
index a560ae39..3a27c639 100644
--- a/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md
+++ b/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md
@@ -12,12 +12,12 @@ Le registre nomme l'intervention et le contrat. Quand les deux portent le même

 La rubrique 5 affiche les critères, les preuves, les sources de réalisation persistées dans `volets.realizationSources`, et les trois restitutions. Une version sans ce tableau ne reçoit pas de liste inventée. L'instruction reste le texte canonique, distinct du contrat intégral.

-Une activité dont le dernier fait est terminé n'affiche plus « Suspendu » seulement parce qu'une étape annoncée est restée ouverte.
+Le badge d'activité ne conclut plus qu'un tour est terminé parce que sa dernière étape l'est. La clôture vient de l'événement durable `nora.objective`, produit à partir du résultat du tour. Une lecture terminée pendant un tour encore ouvert reste « En cours ». Un tour interrompu, inconnu ou en échec n'est pas affiché comme réussi. Une étape limitée reste visible même si l'objectif du tour est clos.

 ## Non réalisé ici

 Les frames Figma n'ont pas été relues dans l'outil. Le contrat visuel Git a été lu. Aucune capture navigateur comparée n'a été produite. Verdict visuel : REVIEW INCONCLUSIVE — RUNTIME SCREENSHOT REQUIRED.

-L'échec C6 de `publication-nora-cloture` reste celui déjà observé avant ce cycle. Le choix explicite de révision vit dans `publication-document-target.ts`, hors de la liste de fichiers de ce mandat. Il n'a pas été modifié.
+C6 est qualifié. La révision 2 explicitement demandée est résolue, et non la révision 3 du focus. Le parcours s'arrête ensuite en attente parce que la condition de publication est `UNQUALIFIED`. C'est le contrôle d'autorité existant : une condition absente n'autorise pas la publication. Ce contrôle n'est pas affaibli. L'attente `COMPLETED` du test n'est pas modifiée.

 R24, les preuves naturelles et le macro-lot 2 restent ouverts. Les cinq preuves naturelles du cycle 1 restent à jouer sur DEV.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 824c56f0..13f2384a 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,10 @@
-## ÉTAT COURANT — 07/12/2026 — expérience et continuité du contrat
+## ÉTAT COURANT — 07/12/2026 — finalisation du cycle 2 et mise à disposition DEV
+
+Base immédiate `71cf03cf631db259ba6d8caa41778bb3d1804d12`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. RECETTE non modifiée.
+
+Le badge d'activité suit l'événement durable `nora.objective`, pas la dernière étape terminée. C6 résout la révision explicitement demandée ; la publication reste bloquée tant que sa condition n'est pas qualifiée. Cette protection n'est pas levée. Le candidat est destiné au runtime DEV existant, port 3100, base `sfia_next_dev`. Le build effectif est consigné dans le Review Handoff de ce cycle.
+
+## Checkpoint — 07/12/2026 — expérience et continuité du contrat

 Base immédiate `8767c39ae39c7244a3adf2c8d88965d6330d70b0`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. DEV et RECETTE non remplacés.

diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
index 3e059b51..0a852f97 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
@@ -3,6 +3,7 @@
 import { useEffect, useState } from "react";
 import {
   buildActivityGroups,
+  projectNoraActivityBadge,
   resolveActivityDisplayHeadline,
   type ActivityLabelInput,
 } from "@/domains/conversation/activity-labels";
@@ -68,28 +69,7 @@ export function NoraLiveActivity(props: {
     events,
     groupTitles: groups.map((g) => g.title),
   });
-  const last = events.length ? events[events.length - 1]! : null;
-  const anyFailed = groups.some((g) => g.state === "failed");
-  const anyLimited = groups.some((g) => g.state === "limited");
-  const anyCurrent = groups.some((g) => g.state === "current" || g.state === "pending");
-  const turnSettled = last?.nature === "COMPLETED" || last?.status === "COMPLETED";
-  const badge = !active
-    ? anyFailed
-      ? "Échec"
-      : anyLimited
-        ? "Partiel"
-        : last?.status === "FAILED" || last?.nature === "UNCERTAIN"
-          ? "Limite"
-          : turnSettled
-            ? "Terminé"
-            : anyCurrent
-              ? "Suspendu"
-              : "Terminé"
-    : last?.status === "FAILED" || last?.nature === "UNCERTAIN"
-      ? "Limite"
-      : last?.status === "LIMITED"
-        ? "Partiel"
-        : "En cours";
+  const badge = projectNoraActivityBadge({ active, events, groups });

   // IT-01 — never echo a group description that only repeats the title / orientation blurbs.
   const leadCandidate =
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index 7325d194..4c043b7d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -831,6 +831,41 @@ export function activityReadStillApplies(input: {
   return true;
 }

+export type NoraActivityBadge = "En cours" | "Terminé" | "Suspendu" | "Partiel" | "Échec" | "Limite";
+
+/**
+ * Badge of the whole turn. A completed step is not a completed turn.
+ * The durable closure is the nora.objective event written from the turn result.
+ */
+export function projectNoraActivityBadge(input: {
+  active: boolean;
+  events: Array<{ phase?: string | null; nature?: string | null; status?: string | null }>;
+  groups: Array<{ state: string }>;
+}): NoraActivityBadge {
+  const objective = [...input.events].reverse().find((event) => event.phase === "nora.objective");
+  const anyFailed = input.groups.some((group) => group.state === "failed");
+  const anyLimited = input.groups.some((group) => group.state === "limited");
+  const anyCurrent = input.groups.some((group) => group.state === "current" || group.state === "pending");
+  if (input.active) {
+    if (objective?.status === "FAILED" || anyFailed) return "Échec";
+    if (objective?.status === "UNKNOWN") return "Limite";
+    if (objective?.status === "LIMITED" || anyLimited) return "Partiel";
+    return "En cours";
+  }
+  if (objective) {
+    if (objective.status === "FAILED" || anyFailed) return "Échec";
+    if (objective.status === "UNKNOWN") return "Limite";
+    if (objective.status === "LIMITED" || objective.nature === "UNCERTAIN" || anyLimited) return "Partiel";
+    if (objective.nature === "COMPLETED" && objective.status === "COMPLETED") {
+      return anyLimited ? "Partiel" : "Terminé";
+    }
+  }
+  if (anyFailed) return "Échec";
+  if (anyLimited) return "Partiel";
+  if (anyCurrent) return "Suspendu";
+  return "Terminé";
+}
+
 export type ActivityHistoryRead =
   | { kind: "ready"; events: unknown[]; turnStatus: string | null }
   | { kind: "empty"; turnStatus: string | null }
diff --git a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
index cae67183..1c47183e 100644
--- a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
@@ -1,6 +1,7 @@
 import { describe, expect, it } from "vitest";
 import {
   buildActivityGroups,
+  projectNoraActivityBadge,
   buildActivitySteps,
   compactActivitySummary,
   formatSourceActivitySummary,
@@ -365,3 +366,85 @@ describe("activity-labels functional completion", () => {
     ).toBe(false);
   });
 });
+
+describe("projectNoraActivityBadge", () => {
+  const readDone = {
+    phase: "nora.source.d4",
+    nature: "COMPLETED",
+    status: "COMPLETED",
+  };
+  const announced = {
+    phase: "nora.contract.prepare",
+    nature: "ANNOUNCED",
+    status: "RUNNING",
+  };
+  const objective = (status: string, nature = status === "COMPLETED" ? "COMPLETED" : "UNCERTAIN") => ({
+    phase: "nora.objective",
+    nature,
+    status,
+  });
+
+  it("does not close the turn because the last step is completed", () => {
+    expect(
+      projectNoraActivityBadge({
+        active: false,
+        events: [announced, readDone],
+        groups: [{ state: "current" }, { state: "done" }],
+      }),
+    ).toBe("Suspendu");
+  });
+
+  it("closes the turn only from the durable objective event", () => {
+    expect(
+      projectNoraActivityBadge({
+        active: false,
+        events: [announced, readDone, objective("COMPLETED")],
+        groups: [{ state: "current" }, { state: "done" }],
+      }),
+    ).toBe("Terminé");
+  });
+
+  it("keeps an active turn in progress after a completed read", () => {
+    expect(
+      projectNoraActivityBadge({
+        active: true,
+        events: [readDone],
+        groups: [{ state: "done" }],
+      }),
+    ).toBe("En cours");
+  });
+
+  it("shows an interrupted or unknown turn without calling it finished", () => {
+    expect(
+      projectNoraActivityBadge({
+        active: false,
+        events: [readDone, objective("LIMITED")],
+        groups: [{ state: "done" }],
+      }),
+    ).toBe("Partiel");
+    expect(
+      projectNoraActivityBadge({
+        active: false,
+        events: [readDone, objective("UNKNOWN")],
+        groups: [{ state: "done" }],
+      }),
+    ).toBe("Limite");
+    expect(
+      projectNoraActivityBadge({
+        active: false,
+        events: [readDone, objective("FAILED")],
+        groups: [{ state: "done" }],
+      }),
+    ).toBe("Échec");
+  });
+
+  it("keeps a limited step visible when the objective itself is complete", () => {
+    expect(
+      projectNoraActivityBadge({
+        active: false,
+        events: [objective("COMPLETED")],
+        groups: [{ state: "limited" }],
+      }),
+    ).toBe("Partiel");
+  });
+});
