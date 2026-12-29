# Review Pack FULL — E2-A corrections résiduelles E2A-R01 à E2A-R06

- Date : 2026-12-29 12:40 CET
- Cycle : 08 Delivery / Implémentation
- Profil : Standard
- Typologie : INC
- Mandat : D3
- Review pack : FULL, mono-cycle, réinitialisé au début du cycle

## Git Truth Check initial

- Dépôt : `mcleland147/sfia-workspace`
- Worktree : `/Users/morris/Projects/sfia-wt-next-ml5-e2-a`
- Branche : `fix/next-ml5-consolidation-e2-a`
- HEAD initial : `a693b65f738cef66c7f573c8565099ef8b9c3dde`
- Base `origin/main` : `849d08b26267a615c0f2a285fbb4fd4948cf3dbc`
- Avance / retard : 3 / 0
- Working tree : propre hors `.tmp-sfia-review/`
- Handoff d'entrée : `e9c481829117f1edeec48c68299b43cfcf683454` blob `6bce2a946fcea2052b7fa2b94620dd688ef26cf0`
- Runtime d'entrée : DEV build `xA8-qyNAyAKZhate3A7I_`, RECETTE build `v6borD-EgaAavpEGIPNz9`

## Git Truth Check final

- SHA de construction : `29ceb7e2b87f9b1459583112ba5500de76a2adbd`
- HEAD final : `976271503ebe72782d4284fc87ba8d078db22606`
- Arbre web : `3f0b65ce7a528628b826895ef7600a29fe38eb70` identique au SHA de construction
- Branche distante : `origin/fix/next-ml5-consolidation-e2-a@976271503ebe72782d4284fc87ba8d078db22606`
- `origin/main` inchangé

## Sources consultées

- method/sfia-fast-track/core/sfia-cycle-routing-guide.md blob `3315bbae4757ad42255d16cba47d9e32be2a7842`
- prompts/templates/sfia-cycle-execution-template.md blob `f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1`
- method/sfia-fast-track/core/sfia-chatgpt-cursor-operating-model.md
- method/sfia-fast-track/core/sfia-rules-and-guardrails.md
- method/sfia-fast-track/documentation/capitalization/cycle-knowledge-contracts/02-fifteen-cycles-synthetic-map.md
- governance SEF, roadmap, naming, ENV-01 blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`, versioning blob `8bc93e0fafac0f981c446e978a37f5f93d183875`
- décisions UX 2026-11-07, 2026-11-11, 2026-12-05, 2026-12-06
- recette-e1-d-20261229.md
- contrat E2-A `docs/next-ml5-consolidation-e@84bf77be60bbe4a6eaa53a5ac3d808bfc7706964` §§6.1-6.10 et 9
- handoff E2-A précédent, manifeste E2-A, delivery-history.md

## Causes démontrées

- R01 : `openBilan` n'enregistrait une consultation qu'après lecture du bilan, et en mode exécution avec le kind `result`. La sélection d'une tentative n'alimentait pas les récents. Les sources importées n'avaient ni kind ni raccordement. Les titres étaient coupés à 160 caractères.
- R02 : `searchJournalDecisions` cherchait titre et résumé, mais `matchKind` restait `statement|explanation` et le snippet reprenait le titre.
- R03 : la carte Documents affichait trois familles après le premier candidat ; Morris a arbitré un retour à la synthèse Nora.
- R04 : la carte Cycle et trajectoire restait un bloc de paragraphes sans hiérarchie.
- R05 : le filtre d'états réutilisait les badges en capitales.
- R06 : la carte Décisions applicables affichait `statement` au lieu du titre Journal.

## Résultats R01 à R06

- R01 : consultation d'exécution enregistrée à l'ouverture du suivi ; bilan/résultat/preuve après lecture réussie ; source importée après consultation réussie ; titres complets conservés ; pictogramme et réouverture de la source importée. Contrôle DEV : suivi d'exécution puis récent `Exécution · Version 1`.
- R02 : `matchKind` et snippet suivent le champ réellement correspondant (`title`, `summary`, `statement`, `explanation`). Consommateur unique : route `journal/search`. UI Journal inchangée.
- R03 : carte Documents = compteur Nora, exemples de titres, état vide, lien Consulter. Plus de lignes ni d'appels Sources importées / Sources Git. Rail, onglets et Sources Git conservés.
- R04 : carte En bref hiérarchisée, badge d'état, trajectoire retenue/envisagée, aperçu et dépliage, suite envisagée, accès Trajectoire, état sans cycle.
- R05 : filtre `En vigueur`, `Remplacée` ; badges de cartes inchangés.
- R06 : titre Projet = titre Journal. Contrôle DEV : `Mesures de sauvegarde et suivi du pilote de badges`.

## Fichiers créés

- `projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-r-delivery-manifest-20261229.md`

## Fichiers modifiés

- `projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx`
- `projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx`
- `projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx`
- `projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx`
- `projects/sfia-studio-next/web/src/components/figma/RecentItemIcon.tsx`
- `projects/sfia-studio-next/web/src/components/figma/tokens.css`
- `projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx` — raccordement R01 strictement nécessaire
- `projects/sfia-studio-next/web/src/components/imported-sources/LibraryTabs.tsx` — raccordement R01 strictement nécessaire
- `projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts`
- `projects/sfia-studio-next/web/src/domains/knowledge/journal.ts`
- `projects/sfia-studio-next/web/src/lib/project-recent-consultation.ts`
- `projects/sfia-studio-next/web/src/lib/project-recent-items.ts`
- `projects/sfia-studio-next/web/tests/unit/e2a-ux-finishes.test.ts`
- `projects/sfia-studio-next/web/tests/unit/project-recent-items.test.ts`
- `projects/sfia-studio-next/construction/delivery-history.md`

## Contenu complet du fichier créé

### `projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-r-delivery-manifest-20261229.md`

```
# Manifeste ENV-01 — ML5 E2-A corrections résiduelles — 2026-12-29

`delivery_id`: ML5-E2A-R-20261229

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| SHA de construction | `29ceb7e2b87f9b1459583112ba5500de76a2adbd` | idem |
| `web_tree` | `3f0b65ce7a528628b826895ef7600a29fe38eb70` | idem |
| `build_id` | `l8rDhFDLpwV6fxiKXDHiB` | `aKR3RRYetOoYw7nafHfE5` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e2-a` | `/Users/morris/Projects/sfia-wt-recette-29ceb7e2b` |
| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 035 | 035 |
| Modes | Nora LIVE | Nora LIVE / Git REAL / Cursor LIVE selon lane RECETTE |
| Version package | `0.0.0-dev` | `0.0.0-dev` |

Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e2a-r-20261229T113615Z.dump`
SHA-256 : `d2538526dc15e3f1f9ed58eb595cf32d0ccdac2d8bf2d496e1dc97e693a5f51d`
Restore isolé `postgres:16` : compteurs 39/211/10/1344. Trois GRANT vers des rôles absents de l'instance isolée, données restaurées.
Rollback runtime : worktree `sfia-wt-recette-4b4c19b99`, SHA `a693b65f738cef66c7f573c8565099ef8b9c3dde`, build `v6borD-EgaAavpEGIPNz9`.
Compteurs avant/après cutover : 39 projets / 211 préparations / 10 sources / 1344 messages.
Smoke RECETTE : `/login` 200. Aucun tour métier sur les projets Morris.
Arbitrage R03 : carte Documents de la vue Projet limitée aux documents Nora.
Réserve cookies same-host portée, non aggravée.
E2-A RESIDUAL CORRECTIONS DELIVERED. MORRIS TARGETED RECETTE PENDING. E2-A NOT ACCEPTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
```

## Validations

- TypeScript CI : PASS
- Tests ciblés : 28/28
- CI canonique : 66/66
- Navigateur CI : 13/13
- DEV : Travail En bref, Journal filtre, Projet décisions/documents, Documents onglets, Portefeuille, consultation d'exécution
- RECETTE smoke `/login` 200
- Zoom / responsive / scroll : NOT RUN
- Nora LIVE / Git REAL / Cursor LIVE : NOT RUN

## Captures runtime nominales

- `.tmp-sfia-review/e2a-r-captures/e2a-r04-travail-sans-cycle.png`
- `.tmp-sfia-review/e2a-r-captures/e2a-r04-travail-cycle-trajectoire.png`
- `.tmp-sfia-review/e2a-r-captures/e2a-r01-consultations-execution.png`
- `.tmp-sfia-review/e2a-r-captures/e2a-r05-journal-filtre-etats.png`
- `.tmp-sfia-review/e2a-r-captures/e2a-r03-r06-projet-decisions-documents.png`

## Identités runtime

| Lane | URL | SHA | Build | Worktree |
| --- | --- | --- | --- | --- |
| DEV | http://127.0.0.1:3100 | `976271503ebe72782d4284fc87ba8d078db22606` | `l8rDhFDLpwV6fxiKXDHiB` | `sfia-wt-next-ml5-e2-a` |
| RECETTE | http://127.0.0.1:3200 | `976271503ebe72782d4284fc87ba8d078db22606` | `aKR3RRYetOoYw7nafHfE5` | `sfia-wt-recette-29ceb7e2b` |

## ENV-01

Sauvegarde `recette-pre-ml5-e2a-r-20261229T113615Z.dump` SHA-256 `d2538526dc15e3f1f9ed58eb595cf32d0ccdac2d8bf2d496e1dc97e693a5f51d`. Restore isolé 39/211/10/1344. Compteurs avant/après inchangés. Rollback : `sfia-wt-recette-4b4c19b99` / `a693b65f738cef66c7f573c8565099ef8b9c3dde` / `v6borD-EgaAavpEGIPNz9`.

## Réserves

- Recette ciblée Morris pending
- Zoom / responsive / défilements différés
- Cookies same-host
- 14 échecs unitaires historiques
- Réserves E1 et ML5

## Verdict

READY FOR MORRIS TARGETED RECETTE ACCEPTANCE — E2-A RESIDUAL CORRECTIVE CANDIDATE PUBLISHED AND DEPLOYED — WITH CARRIED RESERVES.

## Diff utile complet a693b65f...HEAD

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 1acb10d6d..95994a5b4 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 29/12/2026 — finitions générales UX/UI E2-A
+## ÉTAT COURANT — 29/12/2026 — corrections résiduelles E2-A R01 à R06
+
+E1 ACCEPTED AND INTEGRATED. Candidat correctif E2-A `29ceb7e2b87f9b1459583112ba5500de76a2adbd`, arbre web `3f0b65ce7a528628b826895ef7600a29fe38eb70`. DEV `http://127.0.0.1:3100` build `l8rDhFDLpwV6fxiKXDHiB`. RECETTE `http://127.0.0.1:3200` build `aKR3RRYetOoYw7nafHfE5`, worktree `sfia-wt-recette-29ceb7e2b`. Schéma 035. Compteurs RECETTE 39/211/10/1344 conservés. Sauvegarde `recette-pre-ml5-e2a-r-20261229T113615Z.dump` SHA-256 `d2538526dc15e3f1f9ed58eb595cf32d0ccdac2d8bf2d496e1dc97e693a5f51d`, restore isolé vérifié. CI 66/66, navigateur 13/13. Arbitrage Morris R03 appliqué : la carte Documents de la vue Projet redevient une synthèse des documents Nora. Recette ciblée Morris pending. Zoom / responsive / défilements non traités. E2-A NOT ACCEPTED. E2 NOT ACCEPTED. E2-B NOT STARTED. NO MERGE FOR E2-A. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 29/12/2026 — finitions générales UX/UI E2-A

 E1 ACCEPTED AND INTEGRATED. Candidat E2-A `9e2be36a86d96af14731899dde3b5f3555cb91d0`, arbre web `c0bbdb4f82de7224def6b7c4859bae16bc6618ab`. DEV `http://127.0.0.1:3100` build `xA8-qyNAyAKZhate3A7I_`. RECETTE `http://127.0.0.1:3200` build `v6borD-EgaAavpEGIPNz9`, worktree `sfia-wt-recette-4b4c19b99`. Schéma 035. Compteurs RECETTE 39/211/10/1344 conservés. Sauvegarde `recette-pre-ml5-e2a-20261229T104020Z.dump` SHA-256 `1d8823b95bede40fb45e287c2034d8525d0975e7fef03db890920ca1ce5450e7`, restore isolé vérifié. CI 66/66, navigateur 13/13. Recette visuelle Morris pending. E2-A IMPLEMENTED — MORRIS RECETTE PENDING. E2 NOT ACCEPTED. E2-B NOT STARTED. NO MERGE FOR E2-A. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-r-delivery-manifest-20261229.md b/projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-r-delivery-manifest-20261229.md
new file mode 100644
index 000000000..02814fb71
--- /dev/null
+++ b/projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-r-delivery-manifest-20261229.md
@@ -0,0 +1,26 @@
+# Manifeste ENV-01 — ML5 E2-A corrections résiduelles — 2026-12-29
+
+`delivery_id`: ML5-E2A-R-20261229
+
+| Champ | DEV | RECETTE |
+| --- | --- | --- |
+| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
+| lane | DEV | RECETTE |
+| SHA de construction | `29ceb7e2b87f9b1459583112ba5500de76a2adbd` | idem |
+| `web_tree` | `3f0b65ce7a528628b826895ef7600a29fe38eb70` | idem |
+| `build_id` | `l8rDhFDLpwV6fxiKXDHiB` | `aKR3RRYetOoYw7nafHfE5` |
+| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e2-a` | `/Users/morris/Projects/sfia-wt-recette-29ceb7e2b` |
+| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
+| Schéma | 035 | 035 |
+| Modes | Nora LIVE | Nora LIVE / Git REAL / Cursor LIVE selon lane RECETTE |
+| Version package | `0.0.0-dev` | `0.0.0-dev` |
+
+Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e2a-r-20261229T113615Z.dump`
+SHA-256 : `d2538526dc15e3f1f9ed58eb595cf32d0ccdac2d8bf2d496e1dc97e693a5f51d`
+Restore isolé `postgres:16` : compteurs 39/211/10/1344. Trois GRANT vers des rôles absents de l'instance isolée, données restaurées.
+Rollback runtime : worktree `sfia-wt-recette-4b4c19b99`, SHA `a693b65f738cef66c7f573c8565099ef8b9c3dde`, build `v6borD-EgaAavpEGIPNz9`.
+Compteurs avant/après cutover : 39 projets / 211 préparations / 10 sources / 1344 messages.
+Smoke RECETTE : `/login` 200. Aucun tour métier sur les projets Morris.
+Arbitrage R03 : carte Documents de la vue Projet limitée aux documents Nora.
+Réserve cookies same-host portée, non aggravée.
+E2-A RESIDUAL CORRECTIONS DELIVERED. MORRIS TARGETED RECETTE PENDING. E2-A NOT ACCEPTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index b5375a899..33aab3502 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -134,6 +134,7 @@ import {
 import {
   recentItemFromAttemptConsultation,
   recentItemFromDocumentConsultation,
+  recentItemFromImportedSourceConsultation,
   recentItemFromTurnReference,
   recentItemMetaLabel,
 } from "@/lib/project-recent-consultation";
@@ -365,7 +366,8 @@ export default function ProjectPage() {
     ready: boolean;
     repositoryIds: string[];
     attemptIds: string[];
-  }>({ ready: false, repositoryIds: [], attemptIds: [] });
+    importedSourceIds: string[];
+  }>({ ready: false, repositoryIds: [], attemptIds: [], importedSourceIds: [] });
   const [surface, setSurface] = useState<Surface>(() => parseSurface(searchParams.get("surface")) ?? "travail");
   const [executionInspecting, setExecutionInspecting] = useState(false);
   const [executionInstruction, setExecutionInstruction] = useState(false);
@@ -493,6 +495,7 @@ export default function ProjectPage() {
   const [journalContinuity, setJournalContinuity] = useState<"loading" | "ready" | "unavailable">(
     "loading",
   );
+  const [orientationExpanded, setOrientationExpanded] = useState(false);
   const journalReqRef = useRef(0);
   const [inspect, setInspect] = useState<Doc | null>(null);
   const [docUi, setDocUi] = useState<DocUiState>("READING");
@@ -617,6 +620,7 @@ export default function ProjectPage() {
         documentIds: docIds,
         repositoryIds: new Set(recentAccessLists.repositoryIds),
         attemptIds: new Set(recentAccessLists.attemptIds),
+        importedSourceIds: new Set(recentAccessLists.importedSourceIds),
         accessListsReady: recentAccessLists.ready,
       }),
     );
@@ -630,18 +634,22 @@ export default function ProjectPage() {

   useEffect(() => {
     if (projectLoadState !== "ready" || !params.projectId) {
-      setRecentAccessLists({ ready: false, repositoryIds: [], attemptIds: [] });
+      setRecentAccessLists({ ready: false, repositoryIds: [], attemptIds: [], importedSourceIds: [] });
       return;
     }
     let cancelled = false;
     void (async () => {
       try {
-        const [linksRes, attemptsRes] = await Promise.all([
+        const [linksRes, attemptsRes, sourcesRes] = await Promise.all([
           fetch(`/api/projects/${params.projectId}/git/links`),
           fetch(`/api/projects/${params.projectId}/realization/attempts`),
+          preparationId
+            ? fetch(`/api/preparations/${preparationId}/imported-sources`)
+            : Promise.resolve(null),
         ]);
         const repoIds: string[] = [];
         const attemptIds: string[] = [];
+        const importedSourceIds: string[] = [];
         if (linksRes.ok) {
           const lj = (await linksRes.json()) as {
             links?: Array<{ repositoryId?: string }>;
@@ -660,24 +668,32 @@ export default function ProjectPage() {
             if (id) attemptIds.push(id);
           }
         }
+        if (sourcesRes && sourcesRes.ok) {
+          const sj = (await sourcesRes.json()) as { sources?: Array<{ id?: string }> };
+          for (const source of sj.sources ?? []) {
+            const id = source.id?.trim();
+            if (id) importedSourceIds.push(id);
+          }
+        }
         if (!cancelled) {
           // Lists ready even if empty — empty means no authorized exposure, not "allow all".
           setRecentAccessLists({
             ready: true,
             repositoryIds: repoIds,
             attemptIds,
+            importedSourceIds,
           });
         }
       } catch {
         if (!cancelled) {
-          setRecentAccessLists({ ready: false, repositoryIds: [], attemptIds: [] });
+          setRecentAccessLists({ ready: false, repositoryIds: [], attemptIds: [], importedSourceIds: [] });
         }
       }
     })();
     return () => {
       cancelled = true;
     };
-  }, [projectLoadState, params.projectId]);
+  }, [projectLoadState, params.projectId, preparationId]);

   useEffect(() => {
     if (surface !== "travail") return;
@@ -4240,7 +4256,8 @@ export default function ProjectPage() {
           initialQualification={initialQualification}
           activity={projectActivity}
           activityFreshness={activityFreshness}
-          noraDocumentCount={documents.length}
+          journalDecisions={journalDecisions}
+          journalReady={journalContinuity === "ready"}
           onOpenTravail={() => selectSurface("travail")}
           onOpenTrajectoire={() => selectSurface("pilotage")}
         />
@@ -4436,31 +4453,91 @@ export default function ProjectPage() {
                 className="fig-inspector-card mt-3"
                 data-testid="travail-aside-cycle"
               >
-                <p className="fig-inspector-card-title">Cycle et trajectoire</p>
-                <p className="fig-inspector-card-body">
-                  {pilotageProjection?.cycle
-                    ? `Cycle en cours : ${cycleTypeDisplay(String(pilotageProjection.cycle.cycleType))}`
-                    : "Aucun cycle ouvert pour le moment."}
-                </p>
                 {pilotageProjection?.cycle ? (
-                  <p className="fig-inspector-card-body mt-1">
-                    État : {cycleStatusDisplay(pilotageProjection.cycle.status)}
-                  </p>
-                ) : null}
-                {pilotageProjection?.trajectory?.retained?.orientation?.trim() ? (
-                  <p className="fig-inspector-card-body mt-1 fig-inspector-orientation">
-                    Trajectoire retenue :{" "}
-                    {pilotageProjection.trajectory.retained.orientation}
-                  </p>
-                ) : null}
-                {pilotageProjection?.trajectory?.proposed?.orientation?.trim() &&
-                pilotageProjection.trajectory.proposed.orientation.trim() !==
-                  pilotageProjection.trajectory.retained?.orientation?.trim() ? (
-                  <p className="fig-inspector-card-body mt-1 fig-inspector-orientation">
-                    Trajectoire envisagée :{" "}
-                    {pilotageProjection.trajectory.proposed.orientation}
-                  </p>
-                ) : null}
+                  <>
+                    <p className="fig-inspector-kicker">Cycle en cours</p>
+                    <p className="fig-inspector-card-title">
+                      {cycleTypeDisplay(String(pilotageProjection.cycle.cycleType))}
+                    </p>
+                    <span className="fig-tag fig-tag-ok mt-2 inline-flex" data-testid="travail-aside-cycle-badge">
+                      {cycleStatusDisplay(pilotageProjection.cycle.status)}
+                    </span>
+                    <div className="fig-inspector-rule mt-3" aria-hidden />
+                    {(() => {
+                      const retained = pilotageProjection.trajectory?.retained?.orientation?.trim() || "";
+                      const proposed = pilotageProjection.trajectory?.proposed?.orientation?.trim() || "";
+                      const orientation = retained || proposed;
+                      const kind = retained ? "Trajectoire retenue" : proposed ? "Trajectoire envisagée" : null;
+                      const previewLimit = 180;
+                      const long = orientation.length > previewLimit;
+                      const shown =
+                        !orientation
+                          ? null
+                          : orientationExpanded || !long
+                            ? orientation
+                            : `${orientation.slice(0, previewLimit).trim()}…`;
+                      const forecast =
+                        pilotageProjection.trajectory?.retained?.forecastSteps ??
+                        pilotageProjection.trajectory?.proposed?.forecastSteps ??
+                        null;
+                      const nextStep = forecast?.find(
+                        (step) => step.cycleType !== pilotageProjection.cycle?.cycleType,
+                      );
+                      return (
+                        <>
+                          {kind && shown ? (
+                            <p className="fig-inspector-card-body fig-inspector-orientation">
+                              {kind} : {shown}
+                            </p>
+                          ) : (
+                            <p className="fig-inspector-card-body">
+                              Aucune orientation de trajectoire n’est encore retenue.
+                            </p>
+                          )}
+                          {retained && proposed && proposed !== retained ? (
+                            <p className="fig-inspector-card-body mt-1 fig-inspector-orientation">
+                              Trajectoire envisagée :{" "}
+                              {orientationExpanded || proposed.length <= previewLimit
+                                ? proposed
+                                : `${proposed.slice(0, previewLimit).trim()}…`}
+                            </p>
+                          ) : null}
+                          {long || (proposed.length > previewLimit && proposed !== retained) ? (
+                            <button
+                              type="button"
+                              className="fig-inspector-link mt-1"
+                              data-testid="travail-aside-orientation-toggle"
+                              onClick={() => setOrientationExpanded((v) => !v)}
+                            >
+                              {orientationExpanded ? "Réduire l’orientation" : "Lire l’orientation complète"}
+                            </button>
+                          ) : null}
+                          {nextStep ? (
+                            <p className="fig-inspector-card-body mt-1">
+                              Suite envisagée : {cycleTypeDisplay(String(nextStep.cycleType))}
+                            </p>
+                          ) : null}
+                        </>
+                      );
+                    })()}
+                    <button
+                      type="button"
+                      className="fig-inspector-link mt-2"
+                      data-testid="travail-aside-open-trajectory"
+                      onClick={() => selectSurface("pilotage")}
+                    >
+                      Voir la trajectoire
+                    </button>
+                  </>
+                ) : (
+                  <>
+                    <p className="fig-inspector-kicker">Cycle en cours</p>
+                    <p className="fig-inspector-card-title">Aucun cycle ouvert</p>
+                    <p className="fig-inspector-card-body mt-1">
+                      Aucun cycle n’est ouvert pour le moment.
+                    </p>
+                  </>
+                )}
               </div>
               <div className="fig-inspector-rule" aria-hidden />
               <p className="fig-inspector-section">Repères</p>
@@ -4476,6 +4553,8 @@ export default function ProjectPage() {
                       const kindLabel =
                         item.kind === "document_nora"
                           ? "Document Nora"
+                          : item.kind === "imported_source"
+                            ? "Source importée"
                           : item.kind === "file_git"
                             ? "Fichier Git"
                             : item.kind === "document_git"
@@ -4529,6 +4608,16 @@ export default function ProjectPage() {
                               });
                               return;
                             }
+                            if (item.kind === "imported_source") {
+                              const sourceId = item.sourceId ?? item.id.replace(/^src:/, "").replace(/:sha:.*$/, "");
+                              if (!sourceId) return;
+                              selectSurface("document");
+                              router.replace(
+                                `/projects/${params.projectId}?surface=document&importedSource=${encodeURIComponent(sourceId)}`,
+                                { scroll: false },
+                              );
+                              return;
+                            }
                             if (item.kind === "file_git" || item.kind === "document_git") {
                               if (
                                 item.repositoryId &&
@@ -4714,6 +4803,15 @@ export default function ProjectPage() {
       {surface === "document" && docView === "library" ? (
         <LibraryTabs
           preparationId={preparationId}
+          onPilotConsulted={(source) => {
+            notePilotConsultation(
+              recentItemFromImportedSourceConsultation({
+                sourceId: source.sourceId,
+                title: source.filename,
+                contentSha256: source.contentSha256 ?? null,
+              }),
+            );
+          }}
           onExchangeWithNora={(source) => {
             if (!preparationId) return;
             offerReferencedImportedSource(preparationId, source);
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index a12e092c1..162bbba29 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -631,6 +631,7 @@ export function CursorRealizationSurface(props: {
     } else {
       setSelectedAttempt(hit);
       setSelectedContract(null);
+      notePilotAttemptConsultation(hit, "execution");
       if (params.get("suivi") === "1" && dismissedFollowupRef.current !== id) setFollowedAttemptId(id);
     }
   }, [mode, attempts]);
@@ -937,6 +938,21 @@ export function CursorRealizationSurface(props: {
     );
   }

+  function notePilotAttemptConsultation(
+    attempt: AttemptRow,
+    kind: "execution" | "result" | "bilan" | "proof",
+  ) {
+    const contract = contracts.find((item) => item.id === attempt.plan.contractId);
+    props.onPilotConsulted?.({
+      kind,
+      attemptId: attempt.attemptId,
+      title: contract?.body.title || "Réalisation",
+      refLabel: contract?.version != null ? `v${contract.version}` : null,
+      resourceKey: kind,
+      resultId: attempt.attemptId,
+    });
+  }
+
   async function openBilan(attempt: AttemptRow) {
     if (props.referencePreview) {
       setSelectedAttempt(attempt);
@@ -985,14 +1001,27 @@ export function CursorRealizationSurface(props: {
       setCanonicalReading(body.reading);
       setBilan(null);
       setStatus(body.reading.found ? "" : "Aucun bilan enregistré pour cette réalisation.");
+      if (!body.reading.found) return;
+      const focus =
+        typeof window !== "undefined"
+          ? new URLSearchParams(window.location.search).get("focus")
+          : null;
+      const kind =
+        mode === "results"
+          ? focus === "proof" || bilanTab === "git"
+            ? "proof"
+            : focus === "result" || bilanTab === "livrables"
+              ? "result"
+              : "bilan"
+          : "bilan";
       props.onPilotConsulted?.({
-        kind: mode === "results" ? "bilan" : "result",
+        kind,
         attemptId: attempt.attemptId,
         title: body.reading.identity.contractTitle || "Bilan de la réalisation",
         refLabel: body.reading.identity.contractVersion != null
           ? `v${body.reading.identity.contractVersion}`
           : null,
-        resourceKey: "bilan",
+        resourceKey: kind,
         resultId: body.reading.identity.attemptId,
       });
       return;
@@ -1823,6 +1852,7 @@ export function CursorRealizationSurface(props: {
                                                     setSelectedAttempt(attempt);
                                                     setSelectedContract(c);
                                                     setInspection(false);
+                                                    notePilotAttemptConsultation(attempt, "execution");
                                                   }}
                                                 >
                                                   <span className="fig-tree-title">
@@ -1847,6 +1877,7 @@ export function CursorRealizationSurface(props: {
                                                       setFollowedAttemptId(attempt.attemptId);
                                                       setFollowPanel("activity");
                                                       onFollowupNavigation?.(attempt.attemptId, true);
+                                                      notePilotAttemptConsultation(attempt, "execution");
                                                     }}
                                                   >
                                                     Suivi
@@ -2035,6 +2066,7 @@ export function CursorRealizationSurface(props: {
                                 setFollowedAttemptId(attempt.attemptId);
                                 setFollowPanel("activity");
                                 onFollowupNavigation?.(attempt.attemptId, true);
+                                notePilotAttemptConsultation(attempt, "execution");
                               }}
                             >
                               {attempt.plan.effectProviderMode === "SCRIPTED" ? "Qualification" : "Réalisation"}
diff --git a/projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx b/projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx
index 2da1e9234..ebb985be9 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx
@@ -9,6 +9,7 @@ import {
   decisionKindDisplayLabel,
   decisionDisplayedTitle,
   decisionMatchesJournalSearch,
+  decisionStateFilterLabel,
   parseDecisionEditorial,
   decisionListMetaLabel,
   decisionPresentation,
@@ -746,7 +747,7 @@ export function ProjectJournal(props: {
                 <option value="all">Tous les états</option>
                 {decisionStateOptions.map((badge) => (
                   <option key={badge} value={badge}>
-                    {badge}
+                    {decisionStateFilterLabel(badge)}
                   </option>
                 ))}
               </select>
diff --git a/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx b/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
index af5a11d33..4e469592c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
@@ -1,7 +1,11 @@
 "use client";

-import { useEffect, useState } from "react";
 import Link from "next/link";
+import {
+  HISTORICAL_DECISION_TITLE,
+  decisionDisplayedTitle,
+} from "@/domains/knowledge/journal-editorial";
+import type { JournalDecision } from "@/components/figma/ProjectJournal";
 import type { PilotageProjection } from "@/domains/pilotage/types";
 import type { InitialQualificationProjection } from "@/domains/pilotage/initial-qualification-types";
 import {
@@ -58,38 +62,11 @@ export function ProjectOverview(props: {
   initialQualification: InitialQualificationProjection | null;
   activity: ActivityBundle | null;
   activityFreshness?: ActivityFreshness;
-  noraDocumentCount?: number;
+  journalDecisions?: JournalDecision[];
+  journalReady?: boolean;
   onOpenTravail: () => void;
   onOpenTrajectoire: () => void;
 }) {
-  const [importedCount, setImportedCount] = useState<number | null>(null);
-  const [gitCount, setGitCount] = useState<number | null>(null);
-  useEffect(() => {
-    let cancelled = false;
-    if (props.preparationId) {
-      void fetch(`/api/preparations/${props.preparationId}/imported-sources`)
-        .then((res) => (res.ok ? res.json() : null))
-        .then((body: { sources?: unknown[] } | null) => {
-          if (!cancelled) setImportedCount(body?.sources?.length ?? 0);
-        })
-        .catch(() => {
-          if (!cancelled) setImportedCount(null);
-        });
-    } else {
-      setImportedCount(0);
-    }
-    void fetch(`/api/projects/${props.projectId}/git/sources`)
-      .then((res) => (res.ok ? res.json() : null))
-      .then((body: { sources?: unknown[] } | null) => {
-        if (!cancelled) setGitCount(body?.sources?.length ?? 0);
-      })
-      .catch(() => {
-        if (!cancelled) setGitCount(null);
-      });
-    return () => {
-      cancelled = true;
-    };
-  }, [props.preparationId, props.projectId]);
   const cycle = props.pilotage?.cycle;
   const activity = props.activity;
   const freshness = props.activityFreshness ?? "loading";
@@ -257,47 +234,33 @@ export function ProjectOverview(props: {
             loaded={showCounts}
             pendingLabel={freshness === "loading" ? "Compteur non chargé." : "Lecture indisponible."}
             empty="Aucune décision applicable."
-            examples={activity?.applicableDecisions.examples.map((e) => e.statement) ?? []}
+            examples={(activity?.applicableDecisions.examples ?? []).map((example) => {
+              const decision = (props.journalDecisions ?? []).find((d) => d.id === example.id);
+              if (!decision) {
+                return props.journalReady ? HISTORICAL_DECISION_TITLE : "Titre en cours de lecture";
+              }
+              return decisionDisplayedTitle({
+                kind: decision.kind,
+                statement: decision.statement,
+                objectRef: decision.objectRef,
+                contractTitle: decision.contractTitle,
+                publicationDocumentTitle: decision.publicationDocumentTitle,
+                explanationMarkdown: decision.explanation?.explanationMarkdown,
+              });
+            })}
             href={`/projects/${props.projectId}?surface=journal`}
           />
-          <section
-            className="fig-panel flex flex-col"
-            data-testid="project-activity-documents"
-            style={{
-              width: 438,
-              minHeight: 278,
-              background: "#151D2C",
-              borderColor: "#2B3850",
-              padding: "24px 28px",
-            }}
-          >
-            <div className="flex items-start justify-between gap-2">
-              <div>
-                <p className="text-[32px] font-semibold leading-none text-[#f3f5ff]">
-                  {props.noraDocumentCount ?? "—"}
-                </p>
-                <h4 className="mt-2 text-lg font-semibold text-[#f3f5ff]">Documents</h4>
-              </div>
-              <span className="text-xs font-medium uppercase tracking-wide text-[#a3b0c7]">
-                Bibliothèque
-              </span>
-            </div>
-            <div className="my-4 h-px shrink-0 bg-[#2b3850]" />
-            <ul className="min-h-[72px] flex-1 space-y-1.5 text-sm text-[#f3f5ff]">
-              <li>Documents Nora · {props.noraDocumentCount ?? "—"}</li>
-              <li>
-                Sources importées · {importedCount == null ? "lecture en cours" : importedCount}
-              </li>
-              <li>Sources Git · {gitCount == null ? "lecture en cours" : gitCount}</li>
-            </ul>
-            <div className="my-4 h-px shrink-0 bg-[#2b3850]" />
-            <Link
-              href={`/projects/${props.projectId}?surface=document`}
-              className="inline-block text-sm font-semibold text-[#7477ed] hover:underline"
-            >
-              Consulter ↗
-            </Link>
-          </section>
+          <ActivityCard
+            testId="project-activity-documents"
+            title="Documents"
+            source="Bibliothèque"
+            count={activity?.documentsInProgress.count ?? 0}
+            loaded={showCounts}
+            pendingLabel={freshness === "loading" ? "Compteur non chargé." : "Lecture indisponible."}
+            empty="Aucun document Nora."
+            examples={activity?.documentsInProgress.examples.map((e) => e.title) ?? []}
+            href={`/projects/${props.projectId}?surface=document`}
+          />
         </div>
       </section>
     </div>
diff --git a/projects/sfia-studio-next/web/src/components/figma/RecentItemIcon.tsx b/projects/sfia-studio-next/web/src/components/figma/RecentItemIcon.tsx
index 38549dec3..c16c558c2 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RecentItemIcon.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RecentItemIcon.tsx
@@ -24,6 +24,7 @@ export function RecentItemIcon({ kind }: { kind: ProjectRecentItemKind }) {
         </svg>
       );
     case "document_nora":
+    case "imported_source":
       return (
         <svg {...COMMON}>
           <path d="M7 3h7l5 5v13H7z" />
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 4c0a61cdf..7bc80295b 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -1600,6 +1600,14 @@
   white-space: pre-wrap;
   overflow-wrap: anywhere;
 }
+.fig-inspector-kicker {
+  margin: 0 0 6px;
+  font-size: 11px;
+  font-weight: 600;
+  letter-spacing: 0.04em;
+  text-transform: uppercase;
+  color: #7477ed;
+}

 .fig-inspector-links {
   display: flex;
diff --git a/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx b/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx
index 45ff035f2..b0d801ae0 100644
--- a/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx
+++ b/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx
@@ -60,6 +60,11 @@ export function ImportedSourcesLibrary(props: {
     contentSha256: string;
     family?: string;
   }) => void;
+  onPilotConsulted?: (source: {
+    sourceId: string;
+    filename: string;
+    contentSha256?: string | null;
+  }) => void;
 }) {
   const [sources, setSources] = useState<SourceItem[]>([]);
   const [selectedId, setSelectedId] = useState<string | null>(null);
@@ -152,6 +157,11 @@ export function ImportedSourcesLibrary(props: {
       return;
     }
     setConsultation(body.consultation ?? null);
+    props.onPilotConsulted?.({
+      sourceId: id,
+      filename: body.source?.originalFilename || selected?.originalFilename || "Source importée",
+      contentSha256: body.source?.contentSha256 ?? body.consultation?.contentSha256 ?? null,
+    });
   }

   function closeViewer() {
diff --git a/projects/sfia-studio-next/web/src/components/imported-sources/LibraryTabs.tsx b/projects/sfia-studio-next/web/src/components/imported-sources/LibraryTabs.tsx
index 0cb1ce588..08c0c6dea 100644
--- a/projects/sfia-studio-next/web/src/components/imported-sources/LibraryTabs.tsx
+++ b/projects/sfia-studio-next/web/src/components/imported-sources/LibraryTabs.tsx
@@ -13,6 +13,11 @@ export function LibraryTabs(props: {
     contentSha256: string;
     family?: string;
   }) => void;
+  onPilotConsulted?: (source: {
+    sourceId: string;
+    filename: string;
+    contentSha256?: string | null;
+  }) => void;
 }) {
   const params = useSearchParams();
   const requestedSource = params.get("importedSource");
@@ -48,6 +53,7 @@ export function LibraryTabs(props: {
           preparationId={props.preparationId}
           initialSourceId={initialSourceId}
           onExchangeWithNora={props.onExchangeWithNora}
+          onPilotConsulted={props.onPilotConsulted}
         />
       ) : null}
     </div>
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts b/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
index ad4af1915..8d95aa67f 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
@@ -198,7 +198,9 @@ export function decisionDisplayedTitle(input: {
   });
 }

-export function decisionMatchesJournalSearch(
+export type DecisionJournalSearchMatchKind = "title" | "summary" | "statement" | "explanation";
+
+export function decisionJournalSearchHit(
   input: {
     kind: string;
     statement: string;
@@ -208,18 +210,42 @@ export function decisionMatchesJournalSearch(
     explanationMarkdown?: string | null;
   },
   query: string,
-): boolean {
+): { matchKind: DecisionJournalSearchMatchKind; snippet: string } | null {
   const q = foldJournalSearchText(query.trim());
-  if (!q) return true;
+  if (!q) return null;
   const title = decisionDisplayedTitle(input);
   const summary = composeDecisionDisplaySummary({
     statement: input.statement,
     explanationMarkdown: input.explanationMarkdown,
   });
-  const haystack = [title, summary, input.statement, input.explanationMarkdown ?? ""]
-    .map(foldJournalSearchText)
-    .join("\n");
-  return haystack.includes(q);
+  const fields: Array<{ matchKind: DecisionJournalSearchMatchKind; value: string }> = [
+    { matchKind: "title", value: title },
+    { matchKind: "summary", value: summary },
+    { matchKind: "statement", value: input.statement },
+    { matchKind: "explanation", value: input.explanationMarkdown ?? "" },
+  ];
+  for (const field of fields) {
+    if (field.value && foldJournalSearchText(field.value).includes(q)) {
+      return { matchKind: field.matchKind, snippet: field.value.slice(0, 280) };
+    }
+  }
+  return null;
+}
+
+export function decisionMatchesJournalSearch(
+  input: {
+    kind: string;
+    statement: string;
+    objectRef?: string | null;
+    contractTitle?: string | null;
+    publicationDocumentTitle?: string | null;
+    explanationMarkdown?: string | null;
+  },
+  query: string,
+): boolean {
+  const q = query.trim();
+  if (!q) return true;
+  return decisionJournalSearchHit(input, q) != null;
 }

 function readableLegacyLabel(value: string | null | undefined): string | null {
@@ -497,6 +523,14 @@ export function decisionScopeDisplayLabel(scope: string): string {
   return scope.trim() || "Portée D6";
 }

+/** Filter presentation only — card badges keep their existing uppercase identity. */
+export function decisionStateFilterLabel(badge: string): string {
+  const raw = badge.trim();
+  if (!raw) return raw;
+  const lower = raw.toLocaleLowerCase("fr-FR");
+  return lower.charAt(0).toLocaleUpperCase("fr-FR") + lower.slice(1);
+}
+
 export function decisionKindDisplayLabel(kind: string): string {
   const k = kind.trim().toUpperCase();
   if (k === "RECORD_DECISION") return "Arbitrage structurant";
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts b/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
index 2453a1f6f..7da706919 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
@@ -32,8 +32,7 @@ import {
   type ExtendedProvenance,
 } from "@/domains/knowledge/journal-cognition";
 import {
-  decisionDisplayedTitle,
-  decisionMatchesJournalSearch,
+  decisionJournalSearchHit,
   linkExecutionContract,
 } from "@/domains/knowledge/journal-editorial";
 import { buildSupersededDecisionIds } from "@/domains/preparation/project-activity-projection";
@@ -1109,7 +1108,7 @@ export async function searchJournalDecisions(
     kind: string;
     state: string;
     statement: string;
-    matchKind: "statement" | "explanation";
+    matchKind: "title" | "summary" | "statement" | "explanation";
     snippet: string;
     explanationStale?: boolean;
   };
@@ -1128,19 +1127,15 @@ export async function searchJournalDecisions(
       publicationDocumentTitle: publicationTitles.get(attemptId) ?? null,
       explanationMarkdown,
     };
-    if (!decisionMatchesJournalSearch(matchInput, q)) continue;
-    const title = decisionDisplayedTitle(matchInput);
-    const statementHit = decisionMatchesJournalSearch(
-      { ...matchInput, explanationMarkdown: null, contractTitle: null, publicationDocumentTitle: null },
-      q,
-    );
+    const hit = decisionJournalSearchHit(matchInput, q);
+    if (!hit) continue;
     results.push({
       decisionId: d.id,
       kind: d.kind,
       state: d.state,
       statement: d.statement,
-      matchKind: statementHit ? "statement" : "explanation",
-      snippet: (title || d.statement).slice(0, 280),
+      matchKind: hit.matchKind,
+      snippet: hit.snippet,
       explanationStale: expl.status === "AVAILABLE" ? expl.explanation?.potentiallyStale : undefined,
     });
     if (results.length >= limit) break;
diff --git a/projects/sfia-studio-next/web/src/lib/project-recent-consultation.ts b/projects/sfia-studio-next/web/src/lib/project-recent-consultation.ts
index e402d1ca3..678f5d219 100644
--- a/projects/sfia-studio-next/web/src/lib/project-recent-consultation.ts
+++ b/projects/sfia-studio-next/web/src/lib/project-recent-consultation.ts
@@ -21,6 +21,8 @@ export function recentItemGlyph(kind: ProjectRecentItemKind): string {
   switch (kind) {
     case "document_nora":
       return "document";
+    case "imported_source":
+      return "imported";
     case "document_git":
       return "git-document";
     case "file_git":
@@ -68,7 +70,7 @@ export function recentItemFromDocumentConsultation(
   return {
     id: rev ? `doc:${documentId}:rev:${rev}` : `doc:${documentId}`,
     kind: "document_nora",
-    title: title.slice(0, 160),
+    title: title.trim(),
     refLabel: displayableRecentRef(refLabel),
     documentId,
     revisionId: rev,
@@ -96,7 +98,7 @@ export function recentItemFromGitConsultation(input: {
   return {
     id: `git:${input.repositoryId}:${input.path}@${input.ref}`,
     kind: (isPdf ? "document_git" : "file_git") as ProjectRecentItemKind,
-    title: input.title.slice(0, 160),
+    title: input.title.trim(),
     refLabel: input.commit?.trim()
       ? `commit ${input.commit.trim().slice(0, 12)}`
       : `réf. ${input.ref}`.slice(0, 40),
@@ -126,13 +128,29 @@ export function recentItemFromAttemptConsultation(input: {
       ? `${input.kind}:${input.attemptId}:${resource}`
       : `${input.kind}:${input.attemptId}`,
     kind: input.kind,
-    title: input.title.slice(0, 160),
+    title: input.title.trim(),
     refLabel: input.refLabel ?? null,
     attemptId: input.attemptId,
     resultId: input.resultId ?? null,
   };
 }

+export function recentItemFromImportedSourceConsultation(input: {
+  sourceId: string;
+  title: string;
+  contentSha256?: string | null;
+}): Pick<ProjectRecentItem, "id" | "kind" | "title" | "refLabel" | "sourceId" | "contentSha256"> {
+  const sha = input.contentSha256?.trim() || null;
+  return {
+    id: sha ? `src:${input.sourceId}:sha:${sha}` : `src:${input.sourceId}`,
+    kind: "imported_source",
+    title: input.title.trim(),
+    refLabel: sha ? `empreinte ${sha.slice(0, 12)}` : null,
+    sourceId: input.sourceId,
+    contentSha256: sha,
+  };
+}
+
 /** Map Nora turn references opened in Travail viewer — null when identity incomplete. */
 export function recentItemFromTurnReference(
   ref: TurnReference,
diff --git a/projects/sfia-studio-next/web/src/lib/project-recent-items.ts b/projects/sfia-studio-next/web/src/lib/project-recent-items.ts
index 7b351d72e..e17a1e7d3 100644
--- a/projects/sfia-studio-next/web/src/lib/project-recent-items.ts
+++ b/projects/sfia-studio-next/web/src/lib/project-recent-items.ts
@@ -9,6 +9,7 @@

 export type ProjectRecentItemKind =
   | "document_nora"
+  | "imported_source"
   | "file_git"
   | "document_git"
   | "execution"
@@ -33,6 +34,8 @@ export type ProjectRecentItem = {
   commit?: string | null;
   attemptId?: string | null;
   resultId?: string | null;
+  sourceId?: string | null;
+  contentSha256?: string | null;
 };

 const STORAGE_PREFIX = "sfia.projectRecent.v1:";
@@ -94,7 +97,7 @@ export function recordProjectRecentItem(input: {
   const nextItem: ProjectRecentItem = {
     id: input.item.id,
     kind: input.item.kind,
-    title: input.item.title.slice(0, 160),
+    title: input.item.title.trim(),
     href: input.item.href ?? null,
     refLabel: input.item.refLabel ?? null,
     consultedAtMs: input.item.consultedAtMs ?? Date.now(),
@@ -106,6 +109,8 @@ export function recordProjectRecentItem(input: {
     commit: input.item.commit ?? null,
     attemptId: input.item.attemptId ?? null,
     resultId: input.item.resultId ?? null,
+    sourceId: input.item.sourceId ?? null,
+    contentSha256: input.item.contentSha256 ?? null,
   };
   const existing = readProjectRecentItems(input.pilotId, input.projectId);
   const merged = mergeProjectRecentItems(existing, nextItem);
@@ -140,6 +145,8 @@ export type ProjectRecentExposureAllowlist = {
   repositoryIds: ReadonlySet<string>;
   /** Realization attempt ids owned by this pilot/project. */
   attemptIds: ReadonlySet<string>;
+  /** Imported source ids visible to the pilot for this project/preparation. */
+  importedSourceIds?: ReadonlySet<string>;
   /**
    * When false, allowlists for git/attempts are not yet known → hide those kinds.
    * Documents still use documentIds once loadReady.
@@ -163,6 +170,10 @@ export function filterProjectRecentItemsForExposure(
         item.id.replace(/^doc:/, "").replace(/:rev:.*$/, "");
       return Boolean(id) && allow.documentIds.has(id);
     }
+    if (item.kind === "imported_source") {
+      const id = item.sourceId?.trim() || item.id.replace(/^src:/, "").replace(/:sha:.*$/, "");
+      return Boolean(id) && Boolean(allow.importedSourceIds?.has(id));
+    }
     if (!allow.accessListsReady) return false;
     if (item.kind === "file_git" || item.kind === "document_git") {
       const repo = item.repositoryId?.trim() || "";
diff --git a/projects/sfia-studio-next/web/tests/unit/e2a-ux-finishes.test.ts b/projects/sfia-studio-next/web/tests/unit/e2a-ux-finishes.test.ts
index 4e0be363d..24b9e4cbe 100644
--- a/projects/sfia-studio-next/web/tests/unit/e2a-ux-finishes.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/e2a-ux-finishes.test.ts
@@ -1,9 +1,13 @@
 import { describe, expect, it } from "vitest";
 import {
   decisionDisplayedTitle,
+  decisionJournalSearchHit,
   decisionMatchesJournalSearch,
+  decisionStateFilterLabel,
   foldJournalSearchText,
 } from "@/domains/knowledge/journal-editorial";
+import { recentItemFromImportedSourceConsultation } from "@/lib/project-recent-consultation";
+import { mergeProjectRecentItems, recordProjectRecentItem } from "@/lib/project-recent-items";
 import { PROJECT_SURFACE_LABELS } from "@/components/shell/studio-rail";
 import { recentItemGlyph } from "@/lib/project-recent-consultation";

@@ -52,4 +56,51 @@ describe("E2-A UX finishes", () => {
     expect(recentItemGlyph("bilan")).not.toBe("Bil");
     expect(recentItemGlyph("document_nora")).not.toBe("Doc");
   });
+
+  it("qualifies the field that actually matched a decision search", () => {
+    const hit = decisionJournalSearchHit(
+      {
+        kind: "CURSOR_EXECUTION_MANDATE",
+        statement: "Le pilote autorise la réalisation.",
+        contractTitle: "Définir le socle opérationnel minimal d’Atlas",
+      },
+      "socle operationnel",
+    );
+    expect(hit?.matchKind).toBe("title");
+    expect(hit?.snippet).toContain("Autorisation de réalisation");
+    const explanationHit = decisionJournalSearchHit(
+      {
+        kind: "RECORD_DECISION",
+        statement: "Choix officiel distinct.",
+        explanationMarkdown: "Les alternatives ont été écartées.",
+      },
+      "alternatives",
+    );
+    expect(explanationHit?.matchKind).toBe("explanation");
+    expect(explanationHit?.snippet).toContain("alternatives");
+  });
+
+  it("presents decision filter states in French sentence case", () => {
+    expect(decisionStateFilterLabel("EN VIGUEUR")).toBe("En vigueur");
+    expect(decisionStateFilterLabel("MANDAT CONSOMMÉ")).toBe("Mandat consommé");
+    expect(decisionStateFilterLabel("PUBLICATION AMBIGUË")).toBe("Publication ambiguë");
+    expect(decisionStateFilterLabel("REMPLACÉE")).toBe("Remplacée");
+  });
+
+  it("keeps full recent titles and imported-source identity", () => {
+    const long = "Titre complet de consultation ".repeat(12).trim();
+    const imported = recentItemFromImportedSourceConsultation({
+      sourceId: "src_1",
+      title: long,
+      contentSha256: "abcdef1234567890",
+    });
+    expect(imported.title).toBe(long);
+    expect(imported.id).toBe("src:src_1:sha:abcdef1234567890");
+    const merged = mergeProjectRecentItems(
+      [],
+      { ...imported, consultedAtMs: 1 },
+    );
+    expect(merged[0]?.title).toBe(long);
+    void recordProjectRecentItem;
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/project-recent-items.test.ts b/projects/sfia-studio-next/web/tests/unit/project-recent-items.test.ts
index 2d23b4120..af66a16ee 100644
--- a/projects/sfia-studio-next/web/tests/unit/project-recent-items.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/project-recent-items.test.ts
@@ -96,4 +96,34 @@ describe("project-recent-items (MP-08)", () => {
     );
     expect(pathless).toEqual([]);
   });
+
+  it("exposes imported sources only when the allowlist contains the source id", () => {
+    const imported = {
+      id: "src:src_1",
+      kind: "imported_source" as const,
+      title: "Note atelier",
+      consultedAtMs: 4,
+      sourceId: "src_1",
+    };
+    expect(
+      filterProjectRecentItemsForExposure([imported], {
+        loadReady: true,
+        documentIds: new Set(),
+        repositoryIds: new Set(),
+        attemptIds: new Set(),
+        importedSourceIds: new Set(["src_1"]),
+        accessListsReady: true,
+      }).map((x) => x.id),
+    ).toEqual(["src:src_1"]);
+    expect(
+      filterProjectRecentItemsForExposure([imported], {
+        loadReady: true,
+        documentIds: new Set(),
+        repositoryIds: new Set(),
+        attemptIds: new Set(),
+        importedSourceIds: new Set(),
+        accessListsReady: true,
+      }),
+    ).toEqual([]);
+  });
 });
```
