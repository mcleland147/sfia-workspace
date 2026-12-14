# Review Pack FULL — TRA-01 ensemble 2 — Activité LIVE de Nora

Date : 14/12/2026, 17:10 Europe/Paris.
Cycle : 8 — Delivery / implémentation. Profil Critical. Review Handoff FULL, publish-in-cycle.

## 1. Git Truth

Repository `mcleland147/sfia-workspace`. Worktree `/Users/morris/Projects/sfia-wt-next-observability-finops`. Branche `feat/next-observability-finops`.

HEAD initial de ce cycle, après fast-forward documentaire : `de79332ff40472484448959a49e8212aeae890e4`.
Commit technique : `538fcc04beaa9b7e96c5a4bba78eb64044d63412`.
HEAD distant final : `536ae4042a57e5e1d4bb25e9ae7e3f5d9293b840`.
Arbre web des deux commits : `9d210c898282f2cf2b508350b4a25e29485e6d48`.
Main de référence : `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`.
Handoff précédent : `42cbb153c622d052c9d130ffe0d23110923cd18d`, blob `3281b5d1539d8861abef7032acdd5c4f36bc70db`.

Push fast-forward `de79332ff..536ae4042`. Aucun reset, stash, rebase ou force push. Seul untracked hors commit : `.tmp-sfia-review/`.

## 2. Sources

Dossier `contrat-ux-activite-live.md` lu au blob `78c2cf92043a4dc8a667ccf78e75f771b1ed1827`. Le correctif C1, le bandeau, l'historique commun et la pagination ont été appliqués. Le champ `activityPurpose` et une nouvelle instrumentation de mission n'ont pas été ajoutés : voir les réserves.

## 3. Préflight

SDK installés inchangés : `@openai/agents` 0.21.0, `openai` 7.50.0. Aucune dépendance modifiée. Schéma 033 inchangé. Aucune migration.

## 4. Correctif C1

`decideAccountingRepresentation` refuse de remplacer des contributions `REQUEST` lorsqu'un agrégat entrant n'a ni `inputTokens`, ni `outputTokens`, ni `totalTokens`. Rôle `DETAIL`, motif `AGGREGATE_USAGE_UNAVAILABLE`, `demoteIds` vide. Le déclassement n'intervient qu'après insertion, comme avant.

Preuve PostgreSQL, `tests/integration/tra01-accounting-consolidation.pg.test.ts`, chemin `recordProviderUsageObservation` puis `recordNoraProviderUsageFromRunResult({})` :

- contribution native 150 reste `CONTRIBUTION` ;
- agrégat `DETAIL` ;
- total `{ kind: "partial", value: 150 }` parce que la limite de couverture de l'agrégat reste visible.

La suite de consolidation, y compris le total connu 500 lorsqu'un détail partiel ne remplace pas un agrégat mesuré, passe. 13 tests sur les deux fichiers consolidation et hiérarchie, exit 0.

## 5. Contrats d'outils

Aucun schéma d'outil n'a reçu `activityPurpose`. Les outils restent des `z.object` séparés, sans fabrique commune. Sans finalité déclarée, le libellé reste le résumé factuel déjà écrit par le journal de sources. Aucune invocation supplémentaire.

## 6. Producteurs

`nora-adapter` : une couverture `DISCOVERED` n'est plus traduite en statut `LIMITED`. Elle reste `COMPLETED` avec la couverture `DISCOVERED` dans le détail, donc « Identifiée » et non une limite. Les deux sites du journal ont été alignés.

Aucun nouveau fait de mission, d'allocation ou d'effet n'a été ajouté dans ce cycle. Les événements déjà produits restent lus.

## 7. Exemple observé

Tour historique `tcmd_b026cba4-ef98-4285-a213-e7b6191508d6`, projet `proj_60b7e0d2-acec-4cb0-9411-707467469aaa`, 291 événements déjà en base. Après ouverture de l'historique : « 81 sources · 81 consultées », puis le détail « Consultation des sources — 53 sources · 90 consultations · 2 partielles · 1 inaccessible ». Données réelles de DEV, pas une fixture injectée pour la capture.

## 8. Contrat de données

Aucune colonne ni table. `detailJson` inchangé dans sa forme. La pagination réutilise `limit`, `hasMore` et `nextAfterSequence` déjà présents dans `listActivityEvents`. Défaut de route : 100, plafond de service 200.

## 9. Missions

Pas de nouveau producteur. L'affichage simultané n'est pas déduit de deux états ouverts. Le registre volatile et la décision du 08/12/2026 ne sont pas modifiés.

## 10. Projection

`projectNoraActivityBadge` ne fait plus d'un groupe `limited` un badge global « Partiel » lorsque l'objectif du tour est `COMPLETED`. Un objectif lui-même `LIMITED`, `UNKNOWN` ou `FAILED` conserve « Partiel », « Limite » ou « Échec ». Les deux oracles qui exigeaient l'ancien badge global ont été alignés sur « Terminé », le groupe limité restant local.

LIVE et historique passent par `NoraLiveActivity`. L'historique ne reconstruit plus sa propre liste.

## 11. API

Les deux routes ajoutent `limit` (défaut 100). Le poll du projet et du sas envoie `limit=100` et `afterSequence`. Au terminal, le client enchaîne jusqu'à 20 pages tant que `hasMore` est vrai. Aucun nouveau transport.

## 12. Bandeau

Fermé par défaut : signal, titre, résumé de sources, bouton « Activité détaillée ». Les groupes ne s'affichent qu'après le clic. Le temps écoulé n'est pas affiché : les événements du client ne portent pas de bornes fiables dans ce rendu.

## 13. Historique

Sous la réponse : « Activité de cette réponse ». Au clic, le même composant en `mode="history"`, sans pulse. Le chargement reste paresseux. Un tour dont le statut durable est `UNKNOWN` affiche « Issue du tour : UNKNOWN » et le badge « Suspendu ». Ce n'est pas présenté comme terminé.

## 14. KEEP / ADAPT / REPLACE / REMOVE

KEEP : table, append, list, protections de route, groupes existants, fil et tokens.
ADAPT : bandeau, badge global, statut de découverte, pagination des pages.
REPLACE : liste brute de `NoraTurnActivityHistory`.
REMOVE : aucun fichier. Les consommateurs de `buildActivityGroups` restent `NoraLiveActivity` et les tests.

## 15. Fichiers

Aucun fichier créé. Douze fichiers de code et de tests dans `538fcc04b`. Trois documents dans `536ae4042` : le contrat LIVE, le suivi, `delivery-history.md`.

## 16. Fichiers créés

Aucun.

## 17. Diff technique

Le diff `de79332ff..538fcc04b` est reproduit à la fin de ce pack.

## 18. Tests

- `tra01-accounting-consolidation.pg.test.ts` et `ml5-activity-hierarchy.test.ts` : 13 tests, exit 0.
- `activity-labels.test.ts`, hiérarchie, granularité des sources, `project-activity-projection.test.ts` : 37 tests, exit 0.
- `nora-activity-error-banner.test.ts` : échec préexistant. Le fichier attend la phrase « Aucune mutation n'est relancée automatiquement ». HEAD avant ce cycle contenait déjà « La réponse de Nora a été interrompue. Vous pouvez reprendre votre échange. » L'oracle n'a pas été modifié.
- Build Next : exit 0. BUILD_ID `gR4nS-ryerTiE0_G3HkCW`.
- Pas de test d'intégration nouveau au-delà de 200 événements. Le drain terminal est dans le client, borné à 20 pages.

## 19. Captures

Session Pilote A sur DEV, espace Travail complet, projet Adaptive S3, tour historique réel.

- Bandeau d'historique replié : `tra01-live-history-collapsed.png`.
- Même projection compacte ouverte : `tra01-live-history-compact.png`.
- Chronologie dépliée : `tra01-live-history-detail.png`.
- Largeur 390 : `tra01-live-history-narrow.png`.

Fichiers locaux : `/var/folders/b9/5c00r70d7_l8kjth6vpfmn8m0000gn/T/cursor/screenshots/`.

Non capturé : bandeau pendant une activité en cours, mission dans une chronologie fraîche, visionneuse ouverte. Aucun appel OpenAI. Les scénarios A à D du mandat, qui exigent un tour en exécution, ne sont pas observés.

## 20. Mesures

Non reprises dans ce cycle au-delà du plafond de page 100 et du drain terminal. AC12 global reste PARTIAL.

## 21. Sécurité

Les contrôles de session, projet, préparation, tour et lane des routes n'ont pas été retirés. Aucun `detailJson` brut nouveau n'est exposé au-delà du DTO déjà renvoyé. RECETTE non migrée, pid 39419, port 3200, login 200.

## 22. LIVE-Q

| Critère | Disposition |
| --- | --- |
| LIVE-Q01 | NOT PROVEN. Aucun tour simple lancé. |
| LIVE-Q02 | NOT IMPLEMENTED. Pas de `activityPurpose`. Repli factuel existant. |
| LIVE-Q03 | PARTIAL. Découverte distincte d'une limite. Chaîne consultation non rejouée. |
| LIVE-Q04 | NOT PROVEN. |
| LIVE-Q05 | NOT PROVEN. |
| LIVE-Q06 | NOT PROVEN. Aucun fait de mission ajouté. |
| LIVE-Q07 | NOT PROVEN. |
| LIVE-Q08 | NOT PROVEN. |
| LIVE-Q09 | PARTIAL. Badge global unit-testé. |
| LIVE-Q10 | NOT PROVEN. |
| LIVE-Q11 | PARTIAL. Drain codé, pas de fixture >200. |
| LIVE-Q12 | PARTIAL. Historique navigateur d'un tour réel, même composant. |
| LIVE-Q13 | NOT RE-TESTED. Protections conservées. |
| LIVE-Q14 | PARTIAL. Desktop et 390 observés sur l'historique. Visionneuse et tour vivant absents. |
| LIVE-Q15 | PROVEN pour C1 sur le writer PostgreSQL. Sobriété du poll non mesurée. |
| LIVE-Q16 | PARTIAL. Lecture d'un historique réel. Pas une investigation nouvelle. |

## 23. Documentation

Section 17 du contrat LIVE, en-tête du suivi, entrée de `delivery-history.md`. Commit documentaire `536ae4042`. Arbre web identique à `538fcc04b`.

## 24. Réserves

- `activityPurpose` absent.
- Faits de mission et d'allocation non enrichis dans ce cycle.
- Durée non affichée.
- Tour LIVE en cours non capturé.
- Test d'erreur de bannière déjà rouge avant le cycle.
- Performance intégrée et N08 non faits.
- B1 et B2 ouverts.

## 25. Candidat DEV

Source servie : `538fcc04beaa9b7e96c5a4bba78eb64044d63412`.
Pointe de branche : `536ae4042a57e5e1d4bb25e9ae7e3f5d9293b840`.
Arbre web : `9d210c898282f2cf2b508350b4a25e29485e6d48`.
BUILD_ID : `gR4nS-ryerTiE0_G3HkCW`.
URL : `http://127.0.0.1:3100`.
PID d'écoute : 94325. PID qualify : 94276.
Lane DEV. Base `sfia_next_dev`. Schéma 033. Version `0.0.0-dev`.
Login DEV 200. Worktree du serveur : `/tmp/sfia-c12-cursor-live-ws`, mode LIVE, valeur déjà présente, non modifiée.

## 26. Environnements protégés

RECETTE : port 3200, pid 39419, login 200. Aucune migration, aucun redémarrage. STABLE non disponible. Aucune PR, aucun merge, aucune release.

## 27. Décision Morris

Réception de l'activité LIVE : NOT PRONOUNCED. Le champ de finalité et l'instrumentation des missions restent à trancher si Morris les exige avant la revue d'acceptation.

## 28. Verdict

NOT READY — TRA-01 LIVE ACTIVITY PARTIAL CANDIDATE PUBLISHED.

Le correctif C1, le bandeau compact, l'historique commun et la pagination sont sur le candidat DEV. Les garanties de finalité métier, de corrélation de mission et d'observation d'un tour en cours ne sont pas établies. Ne pas prononcer l'acceptation de l'ensemble 2 sur ce pack.

## Diff de79332ff..538fcc04b

```
diff --git a/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/turns/[turnCommandId]/activity/route.ts b/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/turns/[turnCommandId]/activity/route.ts
index e2dabce3f..4d20923f7 100644
--- a/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/turns/[turnCommandId]/activity/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/turns/[turnCommandId]/activity/route.ts
@@ -60,10 +60,13 @@ export async function GET(
     const url = new URL(req.url);
     const afterRaw = url.searchParams.get("afterSequence");
     const afterSequence = afterRaw != null ? Number(afterRaw) : undefined;
+    const limitRaw = url.searchParams.get("limit");
+    const limit = limitRaw != null ? Number(limitRaw) : 100;
     const result = await listActivityEvents({
       ownerPilotId: session.pilotId,
       turnCommandId,
       afterSequence: Number.isFinite(afterSequence) ? afterSequence : undefined,
+      limit: Number.isFinite(limit) ? limit : 100,
     });
     return NextResponse.json(result);
   } catch (e) {
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/turns/[turnCommandId]/activity/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/turns/[turnCommandId]/activity/route.ts
index bc46cddd8..281d0dec9 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/turns/[turnCommandId]/activity/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/turns/[turnCommandId]/activity/route.ts
@@ -22,10 +22,13 @@ export async function GET(
     const url = new URL(req.url);
     const afterRaw = url.searchParams.get("afterSequence");
     const afterSequence = afterRaw != null ? Number(afterRaw) : undefined;
+    const limitRaw = url.searchParams.get("limit");
+    const limit = limitRaw != null ? Number(limitRaw) : 100;
     const result = await listActivityEvents({
       ownerPilotId: session.pilotId,
       turnCommandId,
       afterSequence: Number.isFinite(afterSequence) ? afterSequence : undefined,
+      limit: Number.isFinite(limit) ? limit : 100,
     });
     return NextResponse.json(result);
   } catch (e) {
diff --git a/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx b/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
index fb00e4001..b6d212e95 100644
--- a/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
@@ -515,13 +515,13 @@ export default function PreparationPage() {
         if (!knownTurnCommandId) return;
         if (!still(null)) return;
         const q =
-          opts?.terminal || lastActivitySeq <= 0 ? "" : `?afterSequence=${lastActivitySeq}`;
+          `?limit=100${opts?.terminal || lastActivitySeq <= 0 ? "" : `&afterSequence=${lastActivitySeq}`}`;
         const act = await fetch(
           `/api/preparations/${preparationId}/turns/${knownTurnCommandId}/activity${q}`,
         );
         if (!still(null)) return;
         if (!act.ok) return;
-        const aj = (await act.json()) as {
+        type ActivityPage = {
           events?: Array<{
             sequence: number;
             nature: string;
@@ -532,11 +532,28 @@ export default function PreparationPage() {
             detail?: Record<string, unknown> | null;
           }>;
           turnCommandId?: string;
+          hasMore?: boolean;
+          nextAfterSequence?: number | null;
         };
+        const aj = (await act.json()) as ActivityPage;
         if (!still(aj.turnCommandId ?? null)) return;
         if (!Array.isArray(aj.events)) return;
         if (opts?.terminal) {
-          setLiveActivityEvents(aj.events);
+          const collected = [...aj.events];
+          let more = aj.hasMore === true;
+          let cursor = aj.nextAfterSequence;
+          for (let page = 0; more && cursor != null && page < 20; page += 1) {
+            const nextRes = await fetch(
+              `/api/preparations/${preparationId}/turns/${knownTurnCommandId}/activity?limit=100&afterSequence=${cursor}`,
+            );
+            if (!still(null) || !nextRes.ok) break;
+            const next = (await nextRes.json()) as ActivityPage;
+            if (!still(next.turnCommandId ?? null) || !Array.isArray(next.events)) break;
+            collected.push(...next.events);
+            more = next.hasMore === true;
+            cursor = next.nextAfterSequence;
+          }
+          setLiveActivityEvents(collected);
           return;
         }
         const batch = aj.events;
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 69ba92f3a..1e5bf37a0 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -3334,14 +3334,15 @@ export default function ProjectPage() {
         }
         if (!knownTurnCommandId) return;
         if (!still(null)) return;
-        const q =
-          opts?.terminal || lastActivitySeq <= 0 ? "" : `?afterSequence=${lastActivitySeq}`;
+        const q = `?limit=100${
+          opts?.terminal || lastActivitySeq <= 0 ? "" : `&afterSequence=${lastActivitySeq}`
+        }`;
         const act = await fetch(
           `/api/projects/${params.projectId}/turns/${knownTurnCommandId}/activity${q}`,
         );
         if (!still(null)) return;
         if (!act.ok) return;
-        const aj = (await act.json()) as {
+        type ActivityPage = {
           events?: Array<{
             sequence: number;
             nature: string;
@@ -3352,11 +3353,28 @@ export default function ProjectPage() {
             detail?: Record<string, unknown> | null;
           }>;
           turnCommandId?: string;
+          hasMore?: boolean;
+          nextAfterSequence?: number | null;
         };
+        const aj = (await act.json()) as ActivityPage;
         if (!still(aj.turnCommandId ?? null)) return;
         if (!Array.isArray(aj.events)) return;
         if (opts?.terminal) {
-          setLiveActivityEvents(aj.events);
+          const collected = [...aj.events];
+          let more = aj.hasMore === true;
+          let cursor = aj.nextAfterSequence;
+          for (let page = 0; more && cursor != null && page < 20; page += 1) {
+            const nextRes = await fetch(
+              `/api/projects/${params.projectId}/turns/${knownTurnCommandId}/activity?limit=100&afterSequence=${cursor}`,
+            );
+            if (!still(null) || !nextRes.ok) break;
+            const next = (await nextRes.json()) as ActivityPage;
+            if (!still(next.turnCommandId ?? null) || !Array.isArray(next.events)) break;
+            collected.push(...next.events);
+            more = next.hasMore === true;
+            cursor = next.nextAfterSequence;
+          }
+          setLiveActivityEvents(collected);
           return;
         }
         const batch = aj.events;
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
index e7485a70a..223189443 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
@@ -15,10 +15,7 @@ import {
   compositionAnchorsReferences,
 } from "@/domains/conversation/visual-composition";
 import { NoraLiveActivity } from "@/components/figma/NoraLiveActivity";
-import {
-  buildActivityGroups,
-  interpretActivityHistoryPayload,
-} from "@/domains/conversation/activity-labels";
+import { interpretActivityHistoryPayload } from "@/domains/conversation/activity-labels";
 import { NoraSharedComposer } from "@/components/figma/NoraSharedComposer";

 export type NoraMsg = {
@@ -473,14 +470,6 @@ export function NoraConversation(props: {
   );
 }

-const ACTIVITY_STATE_LABEL: Record<string, string> = {
-  done: "Terminé",
-  current: "En cours",
-  pending: "En attente",
-  limited: "Limité",
-  failed: "Non abouti",
-};
-
 type HistoryEvent = {
   sequence: number;
   nature: string;
@@ -496,7 +485,6 @@ function NoraTurnActivityHistory(props: { href: string; fallback?: string | null
   const [turnStatus, setTurnStatus] = useState<string | null>(null);
   const [error, setError] = useState<string | null>(null);
   const [phase, setPhase] = useState<"idle" | "loading" | "ready" | "empty" | "error">("idle");
-  const [visible, setVisible] = useState(40);
   const hrefRef = useRef(props.href);
   hrefRef.current = props.href;

@@ -505,7 +493,6 @@ function NoraTurnActivityHistory(props: { href: string; fallback?: string | null
     setTurnStatus(null);
     setError(null);
     setPhase("idle");
-    setVisible(40);
   }, [props.href]);

   async function load() {
@@ -544,16 +531,6 @@ function NoraTurnActivityHistory(props: { href: string; fallback?: string | null
     }
   }

-  const groups =
-    phase === "ready" && events
-      ? buildActivityGroups(
-          events.map((ev) => ({
-            ...ev,
-            detail: ev.detail ?? undefined,
-          })),
-        )
-      : [];
-
   return (
     <details
       className="fig-nora-activity-history"
@@ -573,28 +550,16 @@ function NoraTurnActivityHistory(props: { href: string; fallback?: string | null
         </p>
       ) : null}
       {phase === "idle" && props.fallback ? <p>{props.fallback}</p> : null}
-      {phase === "empty" ? <p>Aucun événement durable pour ce tour.</p> : null}
-      {groups.map((group) => (
-        <div key={group.key} data-testid={`nora-activity-group-${group.key}`}>
-          <p>
-            {group.title} — {ACTIVITY_STATE_LABEL[group.state] ?? group.state}
-          </p>
-          {group.resultSummary ? <p>{group.resultSummary}</p> : null}
-          {group.details.length > 0 ? (
-            <ul>
-              {group.details.slice(0, visible).map((detail) => (
-                <li key={detail.key}>
-                  {detail.title} · {detail.coverage}
-                </li>
-              ))}
-            </ul>
-          ) : null}
-        </div>
-      ))}
-      {groups.some((group) => group.details.length > visible) ? (
-        <button type="button" onClick={() => setVisible((count) => count + 40)}>
-          Afficher la suite
-        </button>
+      {phase === "empty" ? <p>Aucun événement enregistré pour ce tour.</p> : null}
+      {phase === "ready" && events ? (
+        <NoraLiveActivity
+          mode="history"
+          active={false}
+          events={events.map((event) => ({
+            ...event,
+            detail: event.detail ?? undefined,
+          }))}
+        />
       ) : null}
     </details>
   );
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
index 40438d39b..13282b86b 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
@@ -38,6 +38,8 @@ export function NoraLiveActivity(props: {
   headline?: string;
   /** When false, card is historical / idle — no « En cours » badge or pulse (RB-01/02). */
   active?: boolean;
+  /** History keeps the same projection without the live pulse. */
+  mode?: "live" | "history";
   /** Figma frame id for evidence. */
   figmaFrame?: "12.01" | "12.10" | "12.01-12.10";
   className?: string;
@@ -45,6 +47,7 @@ export function NoraLiveActivity(props: {
   const events = props.events ?? [];
   const active = props.active !== false;
   const groups = buildActivityGroups(events);
+  const [detailOpen, setDetailOpen] = useState(false);
   const [open, setOpen] = useState<Record<string, boolean>>({});
   const [visible, setVisible] = useState<Record<string, number>>({});

@@ -66,13 +69,30 @@ export function NoraLiveActivity(props: {
     });
   }, [groups.map((g) => g.key).join("|")]);

-  if (!active) {
+  if (!active && props.mode !== "history") {
     const richHistory =
       groups.filter((g) => g.state === "done" || g.state === "failed" || g.state === "limited")
         .length >= 1;
     if (!richHistory && groups.length < 2) return null;
   }

+  const identified = groups.reduce(
+    (count, group) => count + group.details.filter((detail) => detail.coverage === "DISCOVERED").length,
+    0,
+  );
+  const consulted = groups.reduce(
+    (count, group) =>
+      count +
+      group.details.filter((detail) =>
+        ["CONSULTED", "VERIFIED", "COMPLETE", "DONE", "PARTIAL"].includes(detail.coverage),
+      ).length,
+    0,
+  );
+  const factSummary =
+    identified + consulted > 0
+      ? `${identified + consulted} source${identified + consulted > 1 ? "s" : ""} · ${consulted} consultée${consulted > 1 ? "s" : ""}`
+      : null;
+
   const headline = resolveActivityDisplayHeadline({
     active,
     propsHeadline: props.headline,
@@ -121,7 +141,23 @@ export function NoraLiveActivity(props: {
         </p>
       ) : null}
       {lead ? <p className="fig-nora-live-activity-lead">{lead}</p> : null}
+      {factSummary ? (
+        <p className="fig-nora-live-activity-facts" data-testid="nora-live-activity-facts">
+          {factSummary}
+        </p>
+      ) : null}
       {groups.length > 0 ? (
+        <button
+          type="button"
+          className="fig-nora-live-activity-detail-toggle"
+          aria-expanded={detailOpen}
+          data-testid="nora-live-activity-detail-toggle"
+          onClick={() => setDetailOpen((value) => !value)}
+        >
+          Activité détaillée {detailOpen ? "▴" : "▾"}
+        </button>
+      ) : null}
+      {detailOpen && groups.length > 0 ? (
         <ul className="fig-nora-live-activity-groups" data-testid="nora-live-activity-groups">
           {groups.map((g) => {
             const expanded = open[g.key] === true;
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 302d8cd74..17f3cde02 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -999,6 +999,19 @@
   color: #e08a8a;
 }

+.fig-nora-live-activity-facts,
+.fig-nora-live-activity-detail-toggle {
+  margin: 4px 0 0;
+  color: var(--fig-muted, #8b95a8);
+  font-size: 12px;
+}
+.fig-nora-live-activity-detail-toggle {
+  background: none;
+  border: 0;
+  padding: 0;
+  cursor: pointer;
+  color: var(--fig-accent, #7477ed);
+}
 .fig-nora-live-activity-headline {
   margin: 0;
   font-size: 15px;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index 001568044..63a17bf3e 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -847,24 +847,20 @@ export function projectNoraActivityBadge(input: {
 }): NoraActivityBadge {
   const objective = [...input.events].reverse().find((event) => event.phase === "nora.objective");
   const anyFailed = input.groups.some((group) => group.state === "failed");
-  const anyLimited = input.groups.some((group) => group.state === "limited");
   const anyCurrent = input.groups.some((group) => group.state === "current" || group.state === "pending");
   if (input.active) {
     if (objective?.status === "FAILED" || anyFailed) return "Échec";
     if (objective?.status === "UNKNOWN") return "Limite";
-    if (objective?.status === "LIMITED" || anyLimited) return "Partiel";
+    if (objective?.status === "LIMITED") return "Partiel";
     return "En cours";
   }
   if (objective) {
     if (objective.status === "FAILED" || anyFailed) return "Échec";
     if (objective.status === "UNKNOWN") return "Limite";
-    if (objective.status === "LIMITED" || objective.nature === "UNCERTAIN" || anyLimited) return "Partiel";
-    if (objective.nature === "COMPLETED" && objective.status === "COMPLETED") {
-      return anyLimited ? "Partiel" : "Terminé";
-    }
+    if (objective.status === "LIMITED" || objective.nature === "UNCERTAIN") return "Partiel";
+    if (objective.nature === "COMPLETED" && objective.status === "COMPLETED") return "Terminé";
   }
   if (anyFailed) return "Échec";
-  if (anyLimited) return "Partiel";
   if (anyCurrent) return "Suspendu";
   return "Terminé";
 }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 1e8a5b335..5ad00de96 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -751,9 +751,7 @@ async function fixtureReply(
           ? ("FAILED" as const)
           : entry.coverage === "PARTIAL" || entry.coverage === "STALE"
             ? ("LIMITED" as const)
-            : entry.coverage === "DISCOVERED"
-              ? ("LIMITED" as const)
-              : ("COMPLETED" as const);
+            : ("COMPLETED" as const);
       activityFlushQueue.push(
         appendActivityEvent({
           conversationId: ctx.conversationId,
@@ -1272,9 +1270,7 @@ async function runLiveWithToolsInner(
           ? ("FAILED" as const)
           : entry.coverage === "PARTIAL" || entry.coverage === "STALE"
             ? ("LIMITED" as const)
-            : entry.coverage === "DISCOVERED"
-              ? ("LIMITED" as const)
-              : ("COMPLETED" as const);
+            : ("COMPLETED" as const);
       liveActivityFlushQueue.push(
         appendLiveActivity({
           conversationId: ctx.conversationId,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
index b14f6363d..34df54a46 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
@@ -253,6 +253,8 @@ export function decideAccountingRepresentation(input: {
   granularity: string;
   limits: readonly string[];
   lane?: string | null;
+  /** False when the incoming aggregate has no measured tokens. */
+  hasMeasuredUsage?: boolean;
   siblings: ScopeSibling[];
 }): { role: "CONTRIBUTION" | "DETAIL"; demoteIds: string[]; detailReason: string | null } {
   const limits = input.limits;
@@ -286,6 +288,13 @@ export function decideAccountingRepresentation(input: {
     return { role: "DETAIL", demoteIds: [], detailReason: "SUPERSEDED_REPRESENTATION" };
   }
   if (addingAggregate && requests.length > 0) {
+    if (input.hasMeasuredUsage !== true) {
+      return {
+        role: "DETAIL",
+        demoteIds: [],
+        detailReason: "AGGREGATE_USAGE_UNAVAILABLE",
+      };
+    }
     return { role: "CONTRIBUTION", demoteIds: requests.map((row) => row.id), detailReason: null };
   }
   if (addingRequests && exhaustive && aggregates.length > 0) {
@@ -897,6 +906,8 @@ export async function recordProviderUsageObservation(
       granularity: input.granularity,
       limits: limitsForRow,
       lane,
+      hasMeasuredUsage:
+        input.inputTokens != null || input.outputTokens != null || input.totalTokens != null,
       siblings,
     });
     accountingRole = decision.role;
diff --git a/projects/sfia-studio-next/web/tests/integration/tra01-accounting-consolidation.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/tra01-accounting-consolidation.pg.test.ts
index 18ea047e7..e93c6ac21 100644
--- a/projects/sfia-studio-next/web/tests/integration/tra01-accounting-consolidation.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/tra01-accounting-consolidation.pg.test.ts
@@ -11,6 +11,7 @@ import { providerUsageObservations } from "@/db/schema";
 import { aggregateTokenTotal } from "@/domains/finops/usage-projection";
 import {
   recordProviderUsageObservation,
+  recordNoraProviderUsageFromRunResult,
   buildAccountingIdempotencyKey,
 } from "@/domains/conversation/usage-accounting";

@@ -242,4 +243,45 @@ describe("TRA-01 accounting consolidation (PostgreSQL)", () => {
     );
     expect(aggregateTokenTotal(rows)).toEqual({ kind: "known", value: 500 });
   });
+
+  it("does not let an unmeasured aggregate replace a certain native contribution", async () => {
+    const scope = `gen:unknown-agg-${Date.now()}`;
+    const lane = "DEV";
+    await recordProviderUsageObservation({
+      lane,
+      operation: "nora.generate_reply",
+      accountingScopeId: scope,
+      accountingRole: "CONTRIBUTION",
+      status: "uncertain",
+      granularity: "REQUEST",
+      modelRequested: "gpt-6-luna",
+      inputTokens: 150,
+      outputTokens: 0,
+      idempotencyKey: buildAccountingIdempotencyKey({
+        lane,
+        accountingScopeId: scope,
+        slot: "contribution:request:native",
+      }),
+      limits: ["NATIVE_BRANCH_MEASURE"],
+    });
+    await recordNoraProviderUsageFromRunResult({
+      runResult: {},
+      status: "uncertain",
+      operation: "nora.generate_reply",
+      accountingScopeId: scope,
+      generationId: scope.slice(4),
+      modelRequested: "gpt-6-luna",
+    });
+    const rows = await db
+      .select()
+      .from(providerUsageObservations)
+      .where(eq(providerUsageObservations.accountingScopeId, scope));
+    const native = rows.find((row) => row.limitsJson?.includes("NATIVE_BRANCH_MEASURE"));
+    const aggregate = rows.find((row) => row.granularity === "GENERATION_AGGREGATE");
+    expect(native?.accountingRole).toBe("CONTRIBUTION");
+    expect(aggregate?.accountingRole).toBe("DETAIL");
+    const total = aggregateTokenTotal(rows);
+    expect(total.kind).toBe("partial");
+    if (total.kind === "partial") expect(total.value).toBe(150);
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
index 588f6997e..e38a89458 100644
--- a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
@@ -438,14 +438,14 @@ describe("projectNoraActivityBadge", () => {
     ).toBe("Échec");
   });

-  it("keeps a limited step visible when the objective itself is complete", () => {
+  it("keeps a limited step local when the objective itself is complete", () => {
     expect(
       projectNoraActivityBadge({
         active: false,
         events: [objective("COMPLETED")],
         groups: [{ state: "limited" }],
       }),
-    ).toBe("Partiel");
+    ).toBe("Terminé");
   });

   it("reconciles a contract announcement with its recorded result", () => {
@@ -494,6 +494,6 @@ describe("projectNoraActivityBadge", () => {
         events: [{ phase: "nora.objective", nature: "COMPLETED", status: "COMPLETED" }],
         groups,
       }),
-    ).toBe("Partiel");
+    ).toBe("Terminé");
   });
 });

```
