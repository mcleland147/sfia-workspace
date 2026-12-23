# Review Pack FULL — titres métier de l'activité Nora

Date : 2026-12-23 15:42 Europe/Paris.
Mandat : t347u.
Cycle : C08 Delivery / implémentation, qualification C09 intégrée.
Typologie : INC.
Profil : Critical.
Review Pack : FULL.
Review Handoff : required / publish-in-cycle.

## Git

- Dépôt : mcleland147/sfia-workspace
- Branche : fix/next-ml5-consolidation-a
- HEAD initial : 875fa8dfaabd7f08d8d91a6d86fdf52b497f5630
- SHA de construction : 1aa496310009f208c995245c77d03e225379da78
- SHA documentaire final : 97666e5ffbeb9bb92d9dfba08bc794e3453e05ff
- origin/main : a0f13d4ed805bed14b976f136f99fcaa4e52e417
- Arbre web initial : 7634254c88433f07d02f19e82b9e5d181cbad06e
- Arbre web final : 601e5a8c49ab6d0ba83453c2a7958a954bab2de9
- Handoff précédent : 24a4dd2ec6f256a3acecf03469cdf6d28400295c
- Ascendance : 875fa8df est ancêtre du candidat.
- Fichiers staged initiaux : aucun.
- Untracked initiaux : .tmp-sfia-review/ et projects/.tmp-sfia-review/

## Sources consultées

- method/sfia-fast-track/core/sfia-cycle-routing-guide.md
- prompts/templates/sfia-cycle-execution-template.md
- method/sfia-fast-track/core/sfia-chatgpt-cursor-operating-model.md
- method/sfia-fast-track/core/sfia-rules-and-guardrails.md
- method/sfia-fast-track/documentation/capitalization/sfia-v2/sfia-v2.5-project-cycles-method-candidate.md
- projects/sfia-studio-next/governance/SEF.md
- projects/sfia-studio-next/governance/roadmap.md
- projects/sfia-studio-next/governance/environnements-recette-et-promotions.md
- projects/sfia-studio-next/governance/product-versioning.md
- projects/sfia-studio-next/governance/product-naming-conventions.md
- projects/sfia-studio-next/governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md
- projects/sfia-studio-next/governance/decisions/2026-12-05-exclusivite-cognitive-nora.md
- projects/sfia-studio-next/governance/decisions/2026-12-06-recette-usage-reel-et-frontiere-autorite.md
- projects/sfia-studio-next/governance/decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md
- projects/sfia-studio-next/architecture-technique/contrat-observabilite-transverse.md
- projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/contrat-architecture-simplification-realisation.md
- projects/sfia-studio-next/construction/delivery-history.md
- projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
- projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
- projects/sfia-studio-next/exploitation/manifestes/ml5-a-activity-robustness-recette-manifest-20261223.md
- Code de la chaîne listé au mandat, runtime RECETTE 875fa8df / build eQgPVokLNX4r5eR5Jbs9z

## Tour RECETTE

Tour nouveau, distinct de tcmd_d3dfee57 :
- turn : tcmd_623ba413-621c-4855-abeb-7023bd9a756b
- operation : op_a1e58495-29a3-446b-8d32-843e641ea707
- conversation : conv_69fe437e-1820-4546-bb72-31e324109a8e
- work : cgw_801a718f-3cec-4071-8814-1f774b1215ad
- projet : Atlas / proj_c1cb3e41-24d3-4991-8418-2a6942d0863f
- pilote : pilot_98a7a89e-ba00-42c6-84d5-680eff67b73c
- début : 2026-12-23 13:51:02 UTC
- durée : 65,63 s
- tentative consultée : efx_52ba341a-a4cc-489c-addf-d5e06eb467e5
- contrat : tctr_2ec32c0a-d1c8-41a6-926b-df94b062e2df version 1
- titre propriétaire : Investigation de la chaîne d’autorité et des effets externes

## Diagnostic causal

Premier maillon de perte : F, observation enregistrée dans le journal.

A. Tentative : efx_52ba341a. OK.
B. Contrat : tctr_2ec32c0a v1. OK.
C. Titre propriétaire présent. OK.
D. Pièces : liste, bilan index et sections, rapport SDK, Review Handoff. OK.
E. Résolution : readAttemptBusinessTitle retourne le titre propriétaire sur les données RECETTE. Le build servi contenait cette résolution. Rejeu des lecteurs sur un journal vide : titres présents.
F. Journal du travail après le tour : title null sur bilan, SDK, handoff et liste. Premier écart.
G. Événements persistés : detail.title null, summary « Consultation du bilan » / « Consultation d'une réalisation » / « Réalisation identifiée ».
H. Payload public : title absent parce que persisté null.
I. Projection client : sans nom de source.
J. Interface Morris : « Consultation du bilan », « Consultée — Source ».

Cause : mergeSourceObservations retournait l'observation antérieure inchangée lorsque couverture, notes, opération et version étaient identiques, même si un titre venait d'être attesté. Le travail cognitif Atlas reprenait des sources déjà enregistrées sans titre. onRecord persistait alors l'entrée fusionnée sans titre.

Reproduction avant correction : tests/unit/source-title-merge.test.ts, 2 échecs, titre reçu undefined.

## Matrice avant / après

| Maillon | Attendu | Avant | Après, preuve déterministe |
| --- | --- | --- | --- |
| A tentative | efx_52ba341a | consultée | consultée |
| B contrat | tctr_2ec32c0a v1 | associé | associé |
| C titre propriétaire | Investigation de la chaîne d’autorité et des effets externes | présent | présent |
| D pièce | bilan, SDK, handoff | consultées | consultées |
| E résolution | titre exact | le résolveur retourne le titre | inchangé |
| F journal | titre attesté | null après fusion | titre conservé |
| G persistance | detail.title | null | titre persisté |
| H API publique | title | absent | titre projeté |
| I projection client | Consultation du bilan — titre | Consultation du bilan | titre nominal |
| J interface | titre métier | Consultée — Source | historique et rechargement montrent le titre |

## Correction

- investigation-state.ts : la fusion n'ignore plus un titre nouvellement attesté.
- activity-labels.ts : plusieurs sections du même bilan gardent un seul titre métier.
- nora-adapter.ts : parcours déterministe DEV/CI qui appelle les lecteurs propriétaires et le journal d'activité réel. Il ne s'exécute que si STUDIO_NORA_SIMULATED_PROVIDER=1 et STUDIO_LANE=DEV. Une fenêtre de 1,6 s laisse le poll d'activité observer le tour encore RUNNING. Ce n'est pas le chemin LIVE de RECETTE.

## Tests

- Reproduction avant correction : source-title-merge FAIL, titre undefined.
- T01-T07, T09-T11 : activity-business-title-chain.pg.test.ts PASS ; attempt-business-title.pg.test.ts PASS.
- T05 : activity-bilan-sections.test.ts PASS.
- T08 : activity-business-titles.spec.ts PASS, fournisseur simulé, preuve DETERMINISTIC PROVEN. Activité RUNNING, historique et rechargement.
- T09 : bilan réel found=true si la résolution de titre échoue ; fallback « Consultation du bilan ».
- T10 : activity-title-budget.pg.test.ts PASS.
- T12 : activity-labels.test.ts 48 PASS ; realization-bilan.pg.test.ts 25 PASS au rejeu complet du candidat.
- CI : npm run ci:qualify PASS, schéma 033, :5436. Snapshot synthétique 91bcc60e9f950456efe827200556a39510fa94a6.
- Typecheck CI PASS.
- ATLAS-007 : FAIL préexistant, nora-activity-history absent. Même symptôme que le cycle précédent.
- Un premier passage de realization-bilan a vu 2 échecs pendant que la base e2e était recréée. Le rejeu isolé du candidat est vert. Sur 875fa8df, le fichier complet a aussi échoué une fois sur le test d8 historique. Ce n'est pas retenu comme régression du correctif.

## Captures

- .tmp-sfia-review/activity-business-titles/01-history.png
- .tmp-sfia-review/activity-business-titles/02-reload.png

Les deux captures montrent « Consultation du bilan — Investigation de la chaîne d'autorité », « Consultation du rapport SDK — Investigation de la chaîne d'autorité » et « Consultation du Review Handoff — Investigation de la chaîne d'autorité ».

## Identités servies

- DEV :3100, SHA de construction 1aa49631, build dabUsEfqBjQ1jvHsNiAo_, login 200.
- RECETTE :3200, worktree détaché sur 1aa49631, build jSjfPBdOmRG3eTzHw-2J9, login 200. Le commentaire HTML remplace le tiret par un underscore.
- Compteurs RECETTE inchangés : projects 35, messages 1237, documents 132, publication refs 6.
- Aucun appel Nora LIVE par Cursor.
- SHA documentaire 97666e5f publié. RECETTE sert le build de construction.

## Réserves

- Latence CAUSE PARTIALLY ESTABLISHED. Tour 65,6 s, première activité détaillée observée par Morris à 00:28. Pas de comparaison contrôlée. Pas d'optimisation.
- ATLAS-005, ATLAS-011, ATLAS-018, inventaire historique 2/3, réserves LIVE/REAL.
- ATLAS-007 Playwright non vert.
- Réception LIVE Morris en attente.
- ML5 OPEN. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Verdict

READY FOR MORRIS FINAL RECETTE ACCEPTANCE — BUSINESS TITLES QUALIFIED — CANDIDATE PUBLISHED AND DEPLOYED — WITH CARRIED RESERVES.

Décision suivante attendue de Morris : rejouer le test LIVE RECETTE sur Atlas et accepter ou refuser la nomenclature des titres métier.

## Diff investigation-state.ts et activity-labels.ts

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts b/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
index f5d3e87be..be2c0a135 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
@@ -124,7 +124,8 @@ export function mergeSourceObservations(
     (prior.executedOperation ?? "") === (incoming.executedOperation ?? "") &&
     (prior.historicalCoverage ?? null) === (incoming.historicalCoverage ?? prior.historicalCoverage ?? null) &&
     JSON.stringify(prior.ranges ?? []) ===
-      JSON.stringify(unionObservedRanges(prior.ranges, incoming.ranges))
+      JSON.stringify(unionObservedRanges(prior.ranges, incoming.ranges)) &&
+    (prior.title ?? "") === (incoming.title || prior.title || "")
   ) {
     return sources;
   }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index 4092a9c0b..424f9011b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -1279,6 +1279,10 @@ function collapsedSourceTitle(
     if (operation === "list_project_realizations") return `Identification de la réalisation — ${only}`;
     return `${verb} — ${only}`;
   }
+  if (operation === "read_realization_bilan" && blocked.length === 0) {
+    const names = [...new Set(open.map((item) => item.text))];
+    if (names.length === 1) return `${verb} — ${fitObject(names[0]!)}`;
+  }
   if (blocked.length === 0 && open.length === 2) {
     return `${verb} — ${fitObject(open[0]!.text)}, ${fitObject(open[1]!.text)}`;
   }
```

## Diff nora-adapter.ts

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 442b1133e..244e62fc2 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -2791,6 +2791,102 @@ async function runAttachmentQualification(
   };
 }
 
+/** DEV/CI deterministic consultation. It calls the owner readers and the live activity journal. */
+export const TITLE_QUALIFICATION_PROMPT =
+  "Consulte le bilan, le rapport SDK et le Review Handoff déjà enregistrés.";
+
+async function runTitleQualificationConsultation(
+  input: NoraGenerateInput,
+  generationId: string,
+  policy: CognitivePolicy,
+): Promise<import("./investigation-state").InvestigationSourceRef[]> {
+  const scope = input.toolScope;
+  if (!scope?.projectId || !scope.activityContext) return [];
+  const { createToolSourceJournal } = await import("./tool-source-journal");
+  const { appendActivityEvent } = await import("./activity-projection");
+  const { sourceActivityRecord } = await import("./activity-labels");
+  const { listProjectRealizations, readRecordedRealization } = await import("./realization-discovery-tools");
+  const { readRealizationBilanPage } = await import("./realization-bilan-tool");
+  const { listCursorAttempts } = await import("@/domains/execution/cursor-attempt-service");
+  const queue: Promise<unknown>[] = [];
+  const journal = createToolSourceJournal({
+    initialSources: input.priorSourceObservations,
+    onRecord: (entry) => {
+      const ctx = scope.activityContext;
+      if (!ctx) return;
+      const recorded = sourceActivityRecord(entry);
+      queue.push(
+        appendActivityEvent({
+          conversationId: ctx.conversationId,
+          turnCommandId: ctx.turnCommandId,
+          ownerPilotId: ctx.ownerPilotId,
+          generationId,
+          phase: `nora.source.${entry.kind.toLowerCase()}`,
+          nature: "OBSERVED",
+          status: recorded.status,
+          summary: recorded.summary,
+          detail: {
+            kind: entry.kind,
+            coverage: entry.coverage,
+            title: recorded.title,
+            ref: entry.ref,
+            operation: recorded.operation,
+            operationId: `${recorded.operation ?? "source"}:${entry.ref}`,
+            actor: "NORA",
+          },
+          sourceRef: entry.ref,
+          ownerToken: ctx.ownerToken,
+        }).catch(() => {
+          /* observational */
+        }),
+      );
+    },
+  });
+  const budget = createSharedToolBudget(policy.budgets);
+  const attempts = await listCursorAttempts({ pilotId: scope.pilotId, projectId: scope.projectId });
+  const attemptId = attempts[0]?.attemptId;
+  if (!attemptId) {
+    await Promise.all(queue);
+    return journal.observedThisTurn ?? [];
+  }
+  await listProjectRealizations({
+    pilotId: scope.pilotId,
+    projectId: scope.projectId,
+    journal,
+    budget,
+  });
+  for (const section of ["index", "synthesis", "analysis", "gaps", "impact", "recommendation"] as const) {
+    await readRealizationBilanPage({
+      pilotId: scope.pilotId,
+      projectId: scope.projectId,
+      attemptId,
+      section,
+      journal,
+      budget,
+    });
+  }
+  await readRecordedRealization({
+    pilotId: scope.pilotId,
+    projectId: scope.projectId,
+    attemptId,
+    part: "sdk",
+    journal,
+    budget,
+  });
+  await readRecordedRealization({
+    pilotId: scope.pilotId,
+    projectId: scope.projectId,
+    attemptId,
+    part: "handoff",
+    journal,
+    budget,
+  });
+  await Promise.all(queue);
+  // Keep the qualification turn open long enough for the browser activity poll.
+  await new Promise((resolve) => setTimeout(resolve, 1600));
+  return journal.observedThisTurn ?? [];
+}
+
 export async function generateNoraReply(input: NoraGenerateInput): Promise<NoraGenerateResult> {
   const generationId = newId("gen");
 
@@ -2878,7 +2974,38 @@ export async function generateNoraReply(input: NoraGenerateInput): Promise<NoraG
   if (isDevLane() && process.env.STUDIO_NORA_SIMULATED_PROVIDER === "1") {
     const { scriptedRealizationBilanFor } = await import("./realization-bilan-tool");
     const scriptedTurn = scriptedContractTurnFor(input.userText);
+    const titleQualification =
+      input.userText.trim() === TITLE_QUALIFICATION_PROMPT
+        ? {
+            schemaVersion: "ml4c-sem-qual-v1" as const,
+            status: "QUALIFIED" as const,
+            goal: "Restituer les pièces déjà enregistrées",
+            projectIntention: "",
+            desiredOutcome: "",
+            initialScope: "",
+            proposedProjectName: "",
+            clarifications: [] as string[],
+            replyDraft: "Les pièces enregistrées ont été consultées. Le titre métier vient du contrat propriétaire.",
+            intents: [
+              {
+                id: "sim-title",
+                capabilityId: "d3.converse" as const,
+                mode: "EXPLAIN" as const,
+                summary: "Consultation",
+                parameters: {},
+                constraints: ["NO_EFFECT"],
+                dependsOn: [] as string[],
+                sourceEvidence: [] as string[],
+              },
+            ],
+            workDisposition: "COMPLETE" as const,
+          }
+        : null;
+    const observedTitleSources = titleQualification
+      ? await runTitleQualificationConsultation(input, generationId, policy)
+      : [];
     const sim =
+      titleQualification ??
       resolveProviderSimulatedQualification(input.userText) ??
       (scriptedTurn
         ? {
@@ -3041,8 +3168,9 @@ export async function generateNoraReply(input: NoraGenerateInput): Promise<NoraG
               providerContacted: "NO",
             },
           ],
-          toolCallsObserved: scriptedTurn?.production ? 1 : 0,
+          toolCallsObserved: titleQualification ? observedTitleSources.length : scriptedTurn?.production ? 1 : 0,
           d4CharsReturned: 0,
+          observedToolSources: titleQualification ? observedTitleSources : undefined,
           qualification: validated.value,
           ...(scriptedTurn?.production
             ? { cursorContractProduction: scriptedTurn.production }
```

## Diff documentaire

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 0084bffb8..b26fbcb55 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 23/12/2026 — Robustesse de la nomenclature LIVE
+## ÉTAT COURANT — 23/12/2026 — Titres métier de l'activité Nora
+
+delivery_id ML5-A-BUSINESS-TITLES-RECETTE-20261223. SHA de construction `1aa496310009f208c995245c77d03e225379da78`, arbre web `601e5a8c49ab6d0ba83453c2a7958a954bab2de9`. DEV build `dabUsEfqBjQ1jvHsNiAo_`. RECETTE build de construction `jSjfPBdOmRG3eTzHw-2J9`. Manifeste `exploitation/manifestes/ml5-a-business-titles-recette-manifest-20261223.md`. Le handoff constate le SHA documentaire servi. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 23/12/2026 — Robustesse de la nomenclature LIVE
 
 delivery_id ML5-A-ACTIVITY-ROBUSTNESS-RECETTE-20261223. SHA de construction `1b8c0315678b612243a4e9ebcb321cc53f997efb`, arbre web `7634254c88433f07d02f19e82b9e5d181cbad06e`. DEV build `iZSI3LydRQ9mFD7Z6I7v9`. RECETTE build de construction `btFkqZx4A_TlUev0gv5RQ`. Manifeste `exploitation/manifestes/ml5-a-activity-robustness-recette-manifest-20261223.md`. Le handoff constate le SHA documentaire servi. NO RELEASE. NOT ADOPTED.
 
diff --git a/projects/sfia-studio-next/exploitation/manifestes/ml5-a-business-titles-recette-manifest-20261223.md b/projects/sfia-studio-next/exploitation/manifestes/ml5-a-business-titles-recette-manifest-20261223.md
new file mode 100644
index 000000000..778430118
--- /dev/null
+++ b/projects/sfia-studio-next/exploitation/manifestes/ml5-a-business-titles-recette-manifest-20261223.md
@@ -0,0 +1,58 @@
+# Manifeste ENV-01 — ML5 A titres métier — RECETTE — 2026-12-23
+
+`delivery_id`: ML5-A-BUSINESS-TITLES-RECETTE-20261223
+
+| Champ | DEV | RECETTE |
+| --- | --- | --- |
+| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
+| lane | DEV | RECETTE |
+| `source_branch` | `fix/next-ml5-consolidation-a` | idem |
+| SHA de construction | `1aa496310009f208c995245c77d03e225379da78` | idem |
+| `web_tree` de construction | `601e5a8c49ab6d0ba83453c2a7958a954bab2de9` | idem |
+| `build_id` observé à cette construction | `dabUsEfqBjQ1jvHsNiAo_` | `jSjfPBdOmRG3eTzHw-2J9` |
+| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-a` | `/Users/morris/Projects/sfia-wt-recette-96cad73c5` |
+| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
+| Schéma | 033 | 033 |
+| Version | `0.0.0-dev` | `0.0.0-dev` |
+
+`source_repository`: `mcleland147/sfia-workspace`  
+`base_main_sha`: `a0f13d4ed805bed14b976f136f99fcaa4e52e417`  
+NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+Le SHA documentaire qui contient ce manifeste peut être servi ensuite. L'arbre web doit rester `601e5a8c49ab6d0ba83453c2a7958a954bab2de9`. Le Review Handoff constate le SHA et le `build_id` réellement servis.
+
+## Rollback RECETTE
+
+| Objet | Valeur |
+| --- | --- |
+| SHA précédent | `875fa8dfaabd7f08d8d91a6d86fdf52b497f5630` |
+| BUILD précédent | `eQgPVokLNX4r5eR5Jbs9z` |
+| Sauvegarde PG | `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-a-titles-20261223T144136Z.dump` |
+| SHA-256 dump | `f7322286241c5b5bc8da43871c1654873c41bd2849d1efe5be5cbdc48e3df4a6` |
+| Script start sauvegardé | `/Users/morris/Projects/sfia-recette-backups/start-recette-ml5.sh.pre-1aa49631-20261223T144136Z` |
+
+## Compteurs RECETTE
+
+| Entité | Avant | Après |
+| --- | ---: | ---: |
+| projects | 35 | 35 |
+| messages | 1237 | 1237 |
+| documents | 132 | 132 |
+| document_publication_refs | 6 | 6 |
+
+Aucune migration. Aucune mutation métier. Aucun appel Nora LIVE déclenché par Cursor. Le compteur messages était déjà 1237 avant ce cutover, après le test LIVE de Morris.
+
+## Contrôles
+
+- `/login` RECETTE HTTP 200, build `jSjfPBdOmRG3eTzHw-2J9`, SHA `1aa496310009f208c995245c77d03e225379da78`.
+- `cursor=LIVE github=REAL lane=RECETTE`.
+- DEV :3100, build `dabUsEfqBjQ1jvHsNiAo_`.
+- CI locale :5436 PASS, schéma 033.
+- Démarrage DEV vérifié avec `STUDIO_LANE=DEV` et port 3100. RECETTE est restée sur :3200.
+
+## Réserves
+
+- Latence : CAUSE PARTIALLY ESTABLISHED.
+- Playwright ATLAS-007 non vert : `nora-activity-history` absent après envoi.
+- Réception LIVE Morris en attente.
+- Inventaire historique Atlas 2/3.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index cc28eec23..2c8dd83a0 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Living Roadmap
 
-## Checkpoint courant — 23/12/2026 — robustesse de la nomenclature LIVE
+## Checkpoint courant — 23/12/2026 — titres métier de l'activité Nora
+
+**CORRECTIF CANDIDAT — RÉCEPTION FINALE MORRIS EN ATTENTE.** Le tour Atlas `tcmd_623ba413` a consulté le bilan, le rapport SDK et le Review Handoff de `efx_52ba341a`. Le contrat `tctr_2ec32c0a` porte le titre « Investigation de la chaîne d’autorité et des effets externes ». Les événements persistés avaient `title` nul. La fusion des sources ignorait un titre nouvellement attesté lorsque la même observation existait déjà sans titre. Après correction, une relecture restitue le titre propriétaire. CI locale PASS. Le parcours navigateur déterministe des titres est vert. Playwright ATLAS-007 reste non vert.
+
+## Checkpoint précédent — 23/12/2026 — robustesse de la nomenclature LIVE
 
 **CORRECTIF CANDIDAT — RÉCEPTION FINALE MORRIS EN ATTENTE.** L'enrichissement du titre ne bloque plus une consultation autorisée. Le budget n'est plus recrédité après une lecture déjà réglée. Sans titre propriétaire, la projection affiche la nature de l'opération, pas le libellé générique de Nora. Le diagnostic de latence reste CAUSE PARTIALLY ESTABLISHED. CI locale PASS. Playwright ATLAS-007 non vert : l'historique d'activité n'est pas apparu.
 
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
index 644ac16ed..d042c00ca 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
@@ -1,6 +1,10 @@
 # Atlas — Campagne de qualification intégrée finale
 
-## Checkpoint courant — 23/12/2026 — robustesse de la nomenclature LIVE
+## Checkpoint courant — 23/12/2026 — titres métier de l'activité
+
+**CORRECTIF CANDIDAT — RÉCEPTION FINALE MORRIS EN ATTENTE.** Les statuts du registre restent inchangés. Le tour `tcmd_623ba413` n'a pas restitué le titre du contrat de `efx_52ba341a`. La cause est la fusion d'une observation déjà connue sans titre. Le correctif conserve le titre propriétaire lors de la relecture. Inventaire historique 2/3 conservé.
+
+## Checkpoint précédent — 23/12/2026 — robustesse de la nomenclature LIVE
 
 **CORRECTIF CANDIDAT — RÉCEPTION FINALE MORRIS EN ATTENTE.** Les statuts du registre restent inchangés. Une consultation autorisée reste restituable si le titre propriétaire est indisponible. Le budget de consultation n'est pas augmenté. Sans titre attesté, l'activité nomme l'opération sans reprendre le libellé générique de Nora.
 
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 3c80a81cd..cdc799438 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5
 
-## ÉTAT COURANT — 23/12/2026 — robustesse de la nomenclature LIVE
+## ÉTAT COURANT — 23/12/2026 — titres métier de l'activité Nora
+
+**CORRIGÉ — TESTÉ — RÉCEPTION FINALE MORRIS EN ATTENTE.** Tour RECETTE `tcmd_623ba413`, durée 65,6 s. Le titre propriétaire existait et la résolution le retrouve. Le premier maillon de perte est la fusion du journal : une source déjà observée sans titre rejetait le titre attesté. Tests unitaires, PostgreSQL et navigateur déterministe PASS. CI locale PASS. Playwright ATLAS-007 non vert. Réception LIVE Morris en attente.
+
+## ÉTAT PRÉCÉDENT — 23/12/2026 — robustesse de la nomenclature LIVE
 
 **CORRIGÉ — TESTÉ — RÉCEPTION FINALE MORRIS EN ATTENTE.** Sur `b353fa0b`, une exception de titre faisait échouer la lecture et portait le budget de 20000 à 39319. Après correction, la lecture SDK reste restituée et le budget ne dépasse plus la valeur initiale. Sans titre, la projection affiche « Consultation du bilan ». CI locale PASS. Playwright ATLAS-007 non vert.
 
```

## Fichier créé : projects/sfia-studio-next/web/tests/unit/source-title-merge.test.ts

```
import { describe, expect, it } from "vitest";
import { mergeSourceObservations } from "@/domains/conversation/investigation-state";
import { createToolSourceJournal, recordToolSource } from "@/domains/conversation/tool-source-journal";

describe("source title merge", () => {
  it("keeps a newly attested title when the prior observation is otherwise identical", () => {
    const prior = {
      kind: "REPORT" as const,
      ref: "bilan:efx_1",
      coverage: "DISCOVERED" as const,
      notes: "INDEX",
      executedOperation: "read_realization_bilan",
      versionOrSha: null,
    };
    const merged = mergeSourceObservations([prior], {
      ...prior,
      title: "Investigation de la chaîne d'autorité",
    });
    expect(merged[0]?.title).toBe("Investigation de la chaîne d'autorité");
  });

  it("records the attested title on a journal seeded with the same untitled source", () => {
    const journal = createToolSourceJournal({
      initialSources: [
        {
          kind: "REPORT",
          ref: "bilan:efx_1",
          coverage: "DISCOVERED",
          notes: "INDEX",
          executedOperation: "read_realization_bilan",
        },
      ],
    });
    const seen: Array<string | null | undefined> = [];
    journal.onRecord = (entry) => seen.push(entry.title);
    recordToolSource(journal, {
      kind: "REPORT",
      ref: "bilan:efx_1",
      coverage: "DISCOVERED",
      title: "Investigation de la chaîne d'autorité",
      notes: "INDEX",
      executedOperation: "read_realization_bilan",
    });
    expect(journal.entries[0]?.title).toBe("Investigation de la chaîne d'autorité");
    expect(seen).toEqual(["Investigation de la chaîne d'autorité"]);
  });
});

```

## Fichier créé : projects/sfia-studio-next/web/tests/unit/activity-bilan-sections.test.ts

```
import { describe, expect, it } from "vitest";
import { projectActivityPresentation } from "@/domains/conversation/activity-labels";

const title = "Investigation de la chaîne d'autorité";

function section(sequence: number, name: string) {
  return {
    sequence,
    phase: "nora.source.report",
    status: "COMPLETED",
    summary: `Consultation du bilan — ${title}`,
    detail: {
      kind: "REPORT",
      coverage: "CONSULTED",
      title,
      ref: `bilan:efx_1:${name}`,
      operation: "read_realization_bilan",
      operationId: "read_realization_bilan:same",
    },
  };
}

describe("bilan section presentation", () => {
  it("keeps one business title and names each consulted section", () => {
    const view = projectActivityPresentation({
      active: false,
      events: [section(1, "synthesis"), section(2, "analysis"), section(3, "gaps")],
    });
    expect(view.steps).toHaveLength(1);
    expect(view.steps[0]?.title).toBe(`Consultation du bilan — ${title}`);
    expect(view.steps[0]?.details.map((detail) => detail.title)).toEqual([
      `${title} — synthèse`,
      `${title} — analyse`,
      `${title} — écarts`,
    ]);
  });
});

```

## Fichier créé : projects/sfia-studio-next/web/tests/integration/activity-business-title-chain.pg.test.ts

```
import { beforeAll, describe, expect, it, vi } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

vi.mock("@/domains/proofs/realization-bilan", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/domains/proofs/realization-bilan")>();
  return {
    ...actual,
    observeAttemptBusinessTitle: vi.fn(actual.observeAttemptBusinessTitle),
  };
});

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  conversationTurnCommands,
  conversations,
  effectAttempts,
  pilots,
  preparations,
  realizationHandoffs,
  realizationInterventions,
  technicalContracts,
} from "@/db/schema";
import { newId } from "@/lib/ids";
import { createProjectCommand } from "@/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { listProjectRealizations, readRecordedRealization } from "@/domains/conversation/realization-discovery-tools";
import { readRealizationBilanPage } from "@/domains/conversation/realization-bilan-tool";
import {
  fingerprintBilanAdmission,
  observeAttemptBusinessTitle,
  readAttemptBusinessTitle,
  writeRealizationBilan,
} from "@/domains/proofs/realization-bilan";
import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
import { sourceActivityRecord, projectActivityPresentation } from "@/domains/conversation/activity-labels";
import { appendActivityEvent, listActivityEvents } from "@/domains/conversation/activity-projection";
import type { InvestigationSourceRef } from "@/domains/conversation/investigation-state";

const TITLE = "Investigation de la chaîne d'autorité";
const OTHER_TITLE = "Investigation des situations dégradées";

async function seedPilot(label: string) {
  const id = newId("pilot");
  await db.insert(pilots).values({ id, displayName: label, githubUserId: `gh-${id}` });
  return id;
}

async function seedWorld(title: string) {
  const pilotId = await seedPilot(title);
  const prep = await openOrCreatePreparation(pilotId);
  const projectName = `Projet ${newId("p")}`;
  await updatePreview(pilotId, prep.id, projectName, "Titre métier");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: refreshed.creationRevision,
    projectName,
    previewSummary: "Titre métier",
    idempotencyKey: newId("idem"),
  });
  if (!created.projectId) throw new Error(`project ${created.status}`);
  const conversation = (
    await db.select().from(conversations).where(eq(conversations.projectId, created.projectId))
  )[0];
  if (!conversation) throw new Error("conversation missing");
  const interventionId = newId("rint");
  await db.insert(realizationInterventions).values({
    id: interventionId,
    projectId: created.projectId,
    ownerPilotId: pilotId,
    title: "Intervention",
    objective: "Titre métier",
  });
  const contractId = newId("tctr");
  const fingerprint = "c".repeat(64);
  await db.insert(technicalContracts).values({
    id: contractId,
    projectId: created.projectId,
    pilotId,
    interventionId,
    contractKey: newId("rctr"),
    version: 1,
    fingerprint,
    status: "READY",
    title,
    instructionText: "Lire le contrat.",
  });
  const attemptId = newId("efx");
  await db.insert(effectAttempts).values({
    id: attemptId,
    pilotId,
    projectId: created.projectId,
    kind: "CURSOR_EXECUTION",
    status: "COMPLETED",
    correlationKey: newId("corr"),
    fingerprint: "f".repeat(16),
    planJson: JSON.stringify({
      kind: "CURSOR_EXECUTION",
      effectProviderMode: "SCRIPTED",
      contractId,
      contractVersion: 1,
      contractFingerprint: fingerprint,
    }),
    resultJson: JSON.stringify({
      sdkOriginalReport: { originalText: "Rapport SDK de qualification.", parseStatus: "ok" },
    }),
  });
  await db.insert(realizationHandoffs).values({
    id: newId("rho"),
    attemptId,
    projectId: created.projectId,
    pilotId,
    contractId,
    contractVersion: 1,
    contractFingerprint: fingerprint,
    status: "RECEIVED",
    reportMarkdown: "Review Handoff de qualification.",
    manifestJson: JSON.stringify({ filesCreated: [] }),
    integrityHash: "hash-handoff",
  });
  return {
    pilotId,
    projectId: created.projectId,
    preparationId: prep.id,
    conversationId: conversation.id,
    attemptId,
    contractId,
  };
}

async function recordBilan(world: Awaited<ReturnType<typeof seedWorld>>) {
  const commandId = newId("tcmd");
  const ownerToken = newId("own");
  const write = {
    operation: "create" as const,
    synthesis: "Synthèse courte.",
    analysis: "Analyse détaillée.",
    gaps: "Une réserve.",
    impact: "Impact limité.",
    recommendation: "Poursuivre.",
  };
  await db.insert(conversationTurnCommands).values({
    id: commandId,
    conversationId: world.conversationId,
    ownerPilotId: world.pilotId,
    clientTurnKey: commandId,
    requestFingerprint: commandId,
    operationId: newId("op"),
    status: "RUNNING",
    ownerToken,
    resultJson: JSON.stringify({
      canonicalBilanOperation: {
        commandId,
        attemptId: world.attemptId,
        operation: write.operation,
        write,
        fingerprint: fingerprintBilanAdmission({
          attemptId: world.attemptId,
          operation: write.operation,
          write,
        }),
      },
    }),
  });
  const written = await writeRealizationBilan({
    pilotId: world.pilotId,
    projectId: world.projectId,
    attemptId: world.attemptId,
    write,
    turnFence: { commandId, ownerToken },
    operationAnchor: commandId,
  });
  if (written.result !== "created") throw new Error(`bilan ${written.result}`);
}

async function consult(world: Awaited<ReturnType<typeof seedWorld>>, journal: ReturnType<typeof createToolSourceJournal>) {
  const budget = { remainingCalls: 12, remainingChars: 40_000 };
  const listed = await listProjectRealizations({
    pilotId: world.pilotId,
    projectId: world.projectId,
    journal,
    budget,
  });
  const index = await readRealizationBilanPage({
    pilotId: world.pilotId,
    projectId: world.projectId,
    attemptId: world.attemptId,
    section: "index",
    journal,
    budget,
  });
  const synthesis = await readRealizationBilanPage({
    pilotId: world.pilotId,
    projectId: world.projectId,
    attemptId: world.attemptId,
    section: "synthesis",
    journal,
    budget,
  });
  const analysis = await readRealizationBilanPage({
    pilotId: world.pilotId,
    projectId: world.projectId,
    attemptId: world.attemptId,
    section: "analysis",
    journal,
    budget,
  });
  const sdk = await readRecordedRealization({
    pilotId: world.pilotId,
    projectId: world.projectId,
    attemptId: world.attemptId,
    part: "sdk",
    journal,
    budget,
  });
  const handoff = await readRecordedRealization({
    pilotId: world.pilotId,
    projectId: world.projectId,
    attemptId: world.attemptId,
    part: "handoff",
    journal,
    budget,
  });
  return { listed, index, synthesis, analysis, sdk, handoff, budget };
}

function untitled(entries: InvestigationSourceRef[]): InvestigationSourceRef[] {
  return entries.map((entry) => ({ ...entry, title: undefined }));
}

describe("business title chain (PG)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
  });

  it("keeps owner titles from a real bilan, SDK report and handoff after a prior untitled observation", async () => {
    const world = await seedWorld(TITLE);
    const other = await seedWorld(OTHER_TITLE);
    await db.update(effectAttempts).set({ projectId: world.projectId, pilotId: world.pilotId }).where(eq(effectAttempts.id, other.attemptId));
    await db.update(technicalContracts).set({ projectId: world.projectId, pilotId: world.pilotId }).where(eq(technicalContracts.id, other.contractId));
    await recordBilan(world);

    await expect(
      readAttemptBusinessTitle({ pilotId: world.pilotId, projectId: world.projectId, attemptId: world.attemptId }),
    ).resolves.toBe(TITLE);

    const dry = createToolSourceJournal();
    const first = await consult(world, dry);
    expect(first.index.found).toBe(true);
    expect(first.synthesis.found).toBe(true);
    expect(first.sdk.found).toBe(true);
    expect(first.handoff.found).toBe(true);

    const journal = createToolSourceJournal({ initialSources: untitled(dry.entries) });
    const before = 40_000;
    const again = await consult(world, journal);
    expect(again.index.found).toBe(true);
    expect(again.synthesis.found).toBe(true);
    expect(again.analysis.found).toBe(true);
    expect(again.sdk.found).toBe(true);
    expect(again.handoff.found).toBe(true);
    expect(again.budget.remainingChars).toBeLessThanOrEqual(before);
    expect(again.budget.remainingChars).toBeGreaterThanOrEqual(0);

    const titles = journal.entries.map((entry) => entry.title ?? null);
    expect(titles).toContain(TITLE);
    expect(titles).toContain(OTHER_TITLE);
    expect(titles).toContain(`rapport SDK — ${TITLE}`);
    expect(titles).toContain(`Review Handoff — ${TITLE}`);

    const turnId = newId("tcmd");
    await db.insert(conversationTurnCommands).values({
      id: turnId,
      conversationId: world.conversationId,
      ownerPilotId: world.pilotId,
      clientTurnKey: turnId,
      requestFingerprint: turnId,
      operationId: newId("op"),
      status: "COMPLETE",
      ownerToken: newId("own"),
    });
    for (const entry of journal.observedThisTurn ?? []) {
      const recorded = sourceActivityRecord(entry);
      await appendActivityEvent({
        conversationId: world.conversationId,
        turnCommandId: turnId,
        ownerPilotId: world.pilotId,
        phase: `nora.source.${entry.kind.toLowerCase()}`,
        nature: "OBSERVED",
        status: recorded.status,
        summary: recorded.summary,
        detail: {
          kind: entry.kind,
          coverage: entry.coverage,
          title: recorded.title,
          ref: entry.ref,
          operation: recorded.operation,
          operationId: `${recorded.operation}:${entry.ref.startsWith("bilan:") ? "bilan" : entry.ref}`,
        },
        sourceRef: entry.ref,
      });
    }
    const listedEvents = await listActivityEvents({ ownerPilotId: world.pilotId, turnCommandId: turnId });
    const publicTitles = listedEvents.events.map((event) => event.detail.title ?? null);
    expect(publicTitles).toContain(TITLE);
    expect(publicTitles).toContain(`rapport SDK — ${TITLE}`);
    expect(publicTitles).toContain(`Review Handoff — ${TITLE}`);

    const presentation = projectActivityPresentation({
      active: false,
      events: listedEvents.events.map((event) => ({
        sequence: event.sequence,
        phase: event.phase,
        status: event.status,
        summary: event.summary,
        detail: event.detail,
        sourceRef: event.sourceRef,
        createdAt: event.createdAt,
      })),
    });
    const stepTitles = presentation.steps.map((step) => step.title);
    expect(stepTitles.some((title) => title.includes(`Consultation du bilan — ${TITLE}`))).toBe(true);
    expect(stepTitles.some((title) => title.includes(`Consultation du rapport SDK — ${TITLE}`))).toBe(true);
    expect(stepTitles.some((title) => title.includes(`Consultation du Review Handoff — ${TITLE}`))).toBe(true);
    const details = presentation.steps.flatMap((step) => step.details.map((detail) => detail.title));
    expect(details.some((title) => title.includes("synthèse"))).toBe(true);
    expect(details.some((title) => title.includes("analyse"))).toBe(true);
    expect(details).toContain(OTHER_TITLE);

    await expect(
      listActivityEvents({ ownerPilotId: other.pilotId, turnCommandId: turnId }),
    ).rejects.toThrow();
  });


  it("keeps a real bilan readable when title enrichment fails", async () => {
    const world = await seedWorld(TITLE);
    await recordBilan(world);
    vi.mocked(observeAttemptBusinessTitle).mockRejectedValueOnce(new Error("title lookup failed"));
    const journal = createToolSourceJournal();
    const page = await readRealizationBilanPage({
      pilotId: world.pilotId,
      projectId: world.projectId,
      attemptId: world.attemptId,
      section: "synthesis",
      journal,
      budget: { remainingCalls: 2, remainingChars: 20_000 },
    });
    expect(page.found).toBe(true);
    expect(journal.entries[0]?.title ?? null).toBeNull();
    const recorded = sourceActivityRecord(journal.entries[0]!);
    expect(recorded.summary).toBe("Consultation du bilan");
  });

  it("does not reveal a foreign attempt title", async () => {
    const owner = await seedWorld(TITLE);
    const stranger = await seedPilot("Title-stranger");
    await expect(
      readAttemptBusinessTitle({
        pilotId: stranger,
        projectId: owner.projectId,
        attemptId: owner.attemptId,
      }),
    ).resolves.toBeNull();
  });
});
```

## Fichier créé : projects/sfia-studio-next/web/tests/e2e/activity-business-titles.spec.ts

```
import { execFileSync } from "node:child_process";
import path from "node:path";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";

const TITLE = "Investigation de la chaîne d'autorité";
const PROMPT = "Consulte le bilan, le rapport SDK et le Review Handoff déjà enregistrés.";

async function login(page: Page) {
  await page.goto("/login");
  if (!page.url().includes("/portfolio")) {
    const button = page.getByRole("button", { name: "Pilote A (DEV)" });
    if (await button.isVisible().catch(() => false)) await button.click();
  }
  await page.waitForURL("**/portfolio");
}

async function createProject(request: APIRequestContext) {
  const prep = await request.post("/api/preparations");
  expect(prep.ok()).toBeTruthy();
  const prepBody = (await prep.json()) as { preparationId: string; creationRevision: number };
  const name = `Titres metier ${Date.now()}`;
  const patch = await request.patch(`/api/preparations/${prepBody.preparationId}`, {
    data: {
      previewName: name,
      previewSummary: "Qualification des titres métier.",
      expectedCreationRevision: prepBody.creationRevision,
    },
  });
  expect(patch.ok()).toBeTruthy();
  const patched = (await patch.json()) as {
    creationRevision?: number;
    preparation?: { creationRevision?: number };
  };
  const revision =
    patched.creationRevision ?? patched.preparation?.creationRevision ?? prepBody.creationRevision + 1;
  const created = await request.post(`/api/preparations/${prepBody.preparationId}/create-project`, {
    data: {
      projectName: name,
      expectedCreationRevision: revision,
      idempotencyKey: `e2e-titles-${Date.now()}`,
    },
  });
  expect(created.ok()).toBeTruthy();
  const body = (await created.json()) as { projectId?: string };
  expect(body.projectId).toBeTruthy();
  return { projectId: body.projectId!, preparationId: prepBody.preparationId };
}

test("business titles stay visible during the turn, in history, and after reload", async ({ page }) => {
  test.skip(process.env.STUDIO_NORA_SIMULATED_PROVIDER !== "1", "requires the simulated provider lane");
  test.setTimeout(180_000);
  await login(page);
  const { projectId, preparationId } = await createProject(page.request);
  const seeded = execFileSync("npx", ["tsx", "scripts/seed-activity-business-titles.ts", projectId], {
    cwd: path.resolve(__dirname, "../.."),
    encoding: "utf8",
  });
  expect(seeded).toContain(TITLE);

  await page.goto(`/projects/${projectId}?surface=travail`);
  await expect(page.getByText("Chargement du contexte projet")).toHaveCount(0, { timeout: 60_000 });
  const draft = page.getByTestId("thread-draft");
  await expect(draft).toBeVisible({ timeout: 60_000 });
  await draft.fill(PROMPT);
  let clientTurnKey = "";
  page.on("request", (request) => {
    if (request.method() !== "POST" || !request.url().includes("/messages")) return;
    const body = request.postDataJSON() as { clientTurnKey?: string };
    if (body.clientTurnKey) clientTurnKey = body.clientTurnKey;
  });
  await page.getByTestId("thread-send").click();
  const liveTitles: string[] = [];
  const deadline = Date.now() + 20_000;
  while (Date.now() < deadline && !liveTitles.includes(TITLE)) {
    if (clientTurnKey) {
      const identity = await page.request.get(
        `/api/preparations/${preparationId}/turns/by-key/${encodeURIComponent(clientTurnKey)}?view=identity`,
      );
      if (identity.ok()) {
        const body = (await identity.json()) as { status?: string; turnCommandId?: string };
        if (body.status === "RUNNING" && body.turnCommandId) {
          const activity = await page.request.get(
            `/api/projects/${projectId}/turns/${body.turnCommandId}/activity?limit=100`,
          );
          if (activity.ok()) {
            const payload = (await activity.json()) as {
              turnStatus?: string;
              events?: Array<{ detail?: { title?: string } }>;
            };
            if (payload.turnStatus === "RUNNING") {
              for (const event of payload.events ?? []) {
                if (event.detail?.title) liveTitles.push(event.detail.title);
              }
            }
          }
        }
      }
    }
    await page.waitForTimeout(40);
  }
  await expect(page.getByText("Les pièces enregistrées ont été consultées.")).toBeVisible({ timeout: 60_000 });
  expect(liveTitles).toContain(TITLE);

  const history = page.getByTestId("nora-activity-history").last();
  await expect(history).toBeVisible({ timeout: 30_000 });
  await history.locator("summary").click();
  await expect(history.getByText(`Consultation du bilan — ${TITLE}`).first()).toBeVisible();
  await expect(history.getByText(`Consultation du rapport SDK — ${TITLE}`)).toBeVisible();
  await expect(history.getByText(`Consultation du Review Handoff — ${TITLE}`)).toBeVisible();
  await history.getByTestId(/nora-activity-step-read_realization_bilan:bilan:[^:]+:synthesis/).click();
  await expect(history.getByText(`${TITLE} — synthèse`)).toBeVisible();
  await history.getByText(`Consultation du Review Handoff — ${TITLE}`).scrollIntoViewIfNeeded();
  await page.screenshot({ path: "tests/e2e/artifacts/activity-business-titles/01-history.png", fullPage: true });

  await page.reload();
  await expect(page.getByText("Chargement du contexte projet")).toHaveCount(0, { timeout: 60_000 });
  const reloaded = page.getByTestId("nora-activity-history").last();
  await expect(reloaded).toBeVisible({ timeout: 30_000 });
  await reloaded.locator("summary").click();
  await expect(reloaded.getByText(`Consultation du bilan — ${TITLE}`).first()).toBeVisible();
  await expect(reloaded.getByText(`Consultation du rapport SDK — ${TITLE}`)).toBeVisible();
  await expect(reloaded.getByText(`Consultation du Review Handoff — ${TITLE}`)).toBeVisible();
  await reloaded.getByText(`Consultation du Review Handoff — ${TITLE}`).scrollIntoViewIfNeeded();
  await expect(reloaded.locator("summary")).toBeVisible();
  await page.screenshot({ path: "tests/e2e/artifacts/activity-business-titles/02-reload.png", fullPage: true });
});

```

## Fichier créé : projects/sfia-studio-next/web/scripts/seed-activity-business-titles.ts

```
/**
 * Seed one project with a real bilan, SDK report and handoff, plus a prior
 * untitled observation of those same sources. Prints ids only.
 */
import { config } from "dotenv";
import path from "node:path";
import { prepareVitestMutativeDatabaseUrl } from "../src/lib/e2e-pg-gate";

config({ path: path.resolve(__dirname, "../.env.local") });
process.env.DATABASE_URL = prepareVitestMutativeDatabaseUrl(process.env.DATABASE_URL);
process.env.STUDIO_LANE = "DEV";

const projectId = process.argv[2]?.trim();
if (!projectId) {
  console.error("project id required");
  process.exit(2);
}

const TITLE = "Investigation de la chaîne d'autorité";

async function main() {
  const { eq } = await import("drizzle-orm");
  const { db } = await import("../src/db/client");
  const {
    cognitiveWorks,
    conversations,
    effectAttempts,
    projects,
    realizationHandoffs,
    realizationInterventions,
    technicalContracts,
    conversationTurnCommands,
  } = await import("../src/db/schema");
  const { newId } = await import("../src/lib/ids");
  const { fingerprintBilanAdmission, writeRealizationBilan } = await import("../src/domains/proofs/realization-bilan");
  const { createEmptyInvestigation } = await import("../src/domains/conversation/investigation-state");
  const { createToolSourceJournal } = await import("../src/domains/conversation/tool-source-journal");
  const { listProjectRealizations, readRecordedRealization } = await import("../src/domains/conversation/realization-discovery-tools");
  const { readRealizationBilanPage } = await import("../src/domains/conversation/realization-bilan-tool");

  const project = (await db.select().from(projects).where(eq(projects.id, projectId)))[0];
  if (!project) throw new Error("project missing");
  const conversation = (await db.select().from(conversations).where(eq(conversations.projectId, projectId)))[0];
  if (!conversation) throw new Error("conversation missing");

  const interventionId = newId("rint");
  await db.insert(realizationInterventions).values({
    id: interventionId,
    projectId,
    ownerPilotId: project.ownerPilotId,
    title: "Intervention",
    objective: "Titre métier",
  });
  const contractId = newId("tctr");
  const fingerprint = "c".repeat(64);
  await db.insert(technicalContracts).values({
    id: contractId,
    projectId,
    pilotId: project.ownerPilotId,
    interventionId,
    contractKey: newId("rctr"),
    version: 1,
    fingerprint,
    status: "READY",
    title: TITLE,
    instructionText: "Lire le contrat.",
  });
  const attemptId = newId("efx");
  await db.insert(effectAttempts).values({
    id: attemptId,
    pilotId: project.ownerPilotId,
    projectId,
    kind: "CURSOR_EXECUTION",
    status: "COMPLETED",
    correlationKey: newId("corr"),
    fingerprint: "f".repeat(16),
    planJson: JSON.stringify({
      kind: "CURSOR_EXECUTION",
      effectProviderMode: "SCRIPTED",
      contractId,
      contractVersion: 1,
      contractFingerprint: fingerprint,
    }),
    resultJson: JSON.stringify({
      sdkOriginalReport: { originalText: "Rapport SDK de qualification.", parseStatus: "ok" },
    }),
  });
  await db.insert(realizationHandoffs).values({
    id: newId("rho"),
    attemptId,
    projectId,
    pilotId: project.ownerPilotId,
    contractId,
    contractVersion: 1,
    contractFingerprint: fingerprint,
    status: "RECEIVED",
    reportMarkdown: "Review Handoff de qualification.",
    manifestJson: JSON.stringify({ filesCreated: [] }),
    integrityHash: "hash-handoff",
  });

  const commandId = newId("tcmd");
  const ownerToken = newId("own");
  const write = {
    operation: "create" as const,
    synthesis: "Synthèse courte.",
    analysis: "Analyse détaillée.",
    gaps: "Une réserve.",
    impact: "Impact limité.",
    recommendation: "Poursuivre.",
  };
  await db.insert(conversationTurnCommands).values({
    id: commandId,
    conversationId: conversation.id,
    ownerPilotId: project.ownerPilotId,
    clientTurnKey: commandId,
    requestFingerprint: commandId,
    operationId: newId("op"),
    status: "RUNNING",
    ownerToken,
    resultJson: JSON.stringify({
      canonicalBilanOperation: {
        commandId,
        attemptId,
        operation: write.operation,
        write,
        fingerprint: fingerprintBilanAdmission({ attemptId, operation: write.operation, write }),
      },
    }),
  });
  const written = await writeRealizationBilan({
    pilotId: project.ownerPilotId,
    projectId,
    attemptId,
    write,
    turnFence: { commandId, ownerToken },
    operationAnchor: commandId,
  });
  if (written.result !== "created") {
    throw new Error(`bilan ${written.result}${"reason" in written ? ` ${written.reason}` : ""}`);
  }
  await db.update(conversationTurnCommands).set({ status: "COMPLETE" }).where(eq(conversationTurnCommands.id, commandId));

  const journal = createToolSourceJournal();
  const budget = { remainingCalls: 16, remainingChars: 40_000 };
  await listProjectRealizations({ pilotId: project.ownerPilotId, projectId, journal, budget });
  for (const section of ["index", "synthesis", "analysis", "gaps", "impact", "recommendation"] as const) {
    await readRealizationBilanPage({
      pilotId: project.ownerPilotId,
      projectId,
      attemptId,
      section,
      journal,
      budget,
    });
  }
  await readRecordedRealization({ pilotId: project.ownerPilotId, projectId, attemptId, part: "sdk", journal, budget });
  await readRecordedRealization({ pilotId: project.ownerPilotId, projectId, attemptId, part: "handoff", journal, budget });

  const state = createEmptyInvestigation("Consultation des pièces enregistrées");
  state.sources = journal.entries.map((entry) => ({ ...entry, title: undefined }));
  await db.insert(cognitiveWorks).values({
    id: newId("cgw"),
    ownerPilotId: project.ownerPilotId,
    preparationId: conversation.preparationId,
    projectId,
    conversationId: conversation.id,
    status: "OPEN",
    revision: 1,
    objective: "Consultation des pièces enregistrées",
    expectedOutcome: "",
    stateJson: JSON.stringify(state),
    resourcesJson: JSON.stringify({ segmentCalls: 0, webCalls: 0, durationMs: 0, limits: [] }),
    productionJson: JSON.stringify({ kind: "NONE", status: "IDLE", parts: [] }),
  });

  console.log(JSON.stringify({ projectId, attemptId, title: TITLE, priorSources: state.sources.length }));
}

main().then(() => process.exit(0)).catch((error) => {
  console.error(error instanceof Error ? error.message : "seed failed");
  process.exit(1);
});

```

## Fichier créé : projects/sfia-studio-next/exploitation/manifestes/ml5-a-business-titles-recette-manifest-20261223.md

```
# Manifeste ENV-01 — ML5 A titres métier — RECETTE — 2026-12-23

`delivery_id`: ML5-A-BUSINESS-TITLES-RECETTE-20261223

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| `source_branch` | `fix/next-ml5-consolidation-a` | idem |
| SHA de construction | `1aa496310009f208c995245c77d03e225379da78` | idem |
| `web_tree` de construction | `601e5a8c49ab6d0ba83453c2a7958a954bab2de9` | idem |
| `build_id` observé à cette construction | `dabUsEfqBjQ1jvHsNiAo_` | `jSjfPBdOmRG3eTzHw-2J9` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-a` | `/Users/morris/Projects/sfia-wt-recette-96cad73c5` |
| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 033 | 033 |
| Version | `0.0.0-dev` | `0.0.0-dev` |

`source_repository`: `mcleland147/sfia-workspace`  
`base_main_sha`: `a0f13d4ed805bed14b976f136f99fcaa4e52e417`  
NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

Le SHA documentaire qui contient ce manifeste peut être servi ensuite. L'arbre web doit rester `601e5a8c49ab6d0ba83453c2a7958a954bab2de9`. Le Review Handoff constate le SHA et le `build_id` réellement servis.

## Rollback RECETTE

| Objet | Valeur |
| --- | --- |
| SHA précédent | `875fa8dfaabd7f08d8d91a6d86fdf52b497f5630` |
| BUILD précédent | `eQgPVokLNX4r5eR5Jbs9z` |
| Sauvegarde PG | `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-a-titles-20261223T144136Z.dump` |
| SHA-256 dump | `f7322286241c5b5bc8da43871c1654873c41bd2849d1efe5be5cbdc48e3df4a6` |
| Script start sauvegardé | `/Users/morris/Projects/sfia-recette-backups/start-recette-ml5.sh.pre-1aa49631-20261223T144136Z` |

## Compteurs RECETTE

| Entité | Avant | Après |
| --- | ---: | ---: |
| projects | 35 | 35 |
| messages | 1237 | 1237 |
| documents | 132 | 132 |
| document_publication_refs | 6 | 6 |

Aucune migration. Aucune mutation métier. Aucun appel Nora LIVE déclenché par Cursor. Le compteur messages était déjà 1237 avant ce cutover, après le test LIVE de Morris.

## Contrôles

- `/login` RECETTE HTTP 200, build `jSjfPBdOmRG3eTzHw-2J9`, SHA `1aa496310009f208c995245c77d03e225379da78`.
- `cursor=LIVE github=REAL lane=RECETTE`.
- DEV :3100, build `dabUsEfqBjQ1jvHsNiAo_`.
- CI locale :5436 PASS, schéma 033.
- Démarrage DEV vérifié avec `STUDIO_LANE=DEV` et port 3100. RECETTE est restée sur :3200.

## Réserves

- Latence : CAUSE PARTIALLY ESTABLISHED.
- Playwright ATLAS-007 non vert : `nora-activity-history` absent après envoi.
- Réception LIVE Morris en attente.
- Inventaire historique Atlas 2/3.

```
