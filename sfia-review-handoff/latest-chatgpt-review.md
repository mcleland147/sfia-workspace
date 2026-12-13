# Review Pack — N07 consolidation des cycles 1 à 3

Date : 13/12/2026, 18:00 Europe/Paris
Profil : CRITICAL
Type : 8 — Delivery
Base : 166cac5466f0bc07aa97f96d12329681d6e2436d
Candidat : 7aab6522bdfcfccadf0812ab7b030ec2f1fb58e4
Arbre web : a945b8a2d7b09d6c69dd795f2b938b73d927baf4
Main : 3532536d2a224611e99ea77f83d17d3880c1f7ca
Documentation V0.14 : cb95352e22750b1c415cad589781715ea3d4b9b0
Blob dossier : f3f97cb6c5bd4bbba132236d8070c032b2f0037e
Blob suivi : 27a9b3587c6a772e7c4a48c232a2ce8a6cef5506
Handoff précédent : 09f55c527b72fef39c514aa5e4ee7587d0122bc0

Avant de répondre à Morris, ChatGPT doit lire sfia/review-handoff, fichier sfia-review-handoff/latest-chatgpt-review.md, au SHA de cette publication, et le candidat feat/next-realization-bilan à 7aab6522bdfcfccadf0812ab7b030ec2f1fb58e4 servi en DEV. Le rapport Cursor ne remplace pas cette lecture.

## Git Truth

Branche feat/next-realization-bilan. HEAD local et distant identiques après fast-forward. Merge-base avec origin/main : 3532536d. Aucun rebase, amend ou merge. La branche documentaire n'a pas été modifiée. Worktree de construction propre hors .tmp-sfia-review/.

## Environnements

RECETTE inchangée : http://127.0.0.1:3200, SHA 166cac5466f0bc07aa97f96d12329681d6e2436d, PID 42378, worktree sfia-wt-next-recette-restitution-20261213. Aucune écriture, aucun reset.

DEV : http://127.0.0.1:3100, next dev, PID 95067, lane=DEV, cursor=LIVE, github=REAL, /login 200. Le serveur charge le worktree de construction au SHA publié. Pas de BUILD_ID de production : c'est next dev, pas next start.

Un premier démarrage a hérité STUDIO_LANE=RECETTE du shell de l'agent. Il a été arrêté avant usage. Le second démarrage utilise un environnement vierge et .env.local de construction. La base RECETTE n'a pas été la cible de ce second processus.

Version technique 0.0.0-dev. NO RELEASE.

## Architecture

Chemin de lecture : GET bilan appelle consultRealizationBilan dans un cache de requête. readRealizationBilan résout l'accès et les sources dérivées une fois. consult ne relance plus derivedSourcesRestricted. Si la lecture est restreinte, analysis et consulted sont absents du JSON. Test : après détachement du lien Git, le JSON de consultation ne contient pas la synthèse.

Cache : listCurrentInstallationFullNames et resolveStudioRestitutionAccess réutilisent la promesse de la requête. La requête suivante repart à vide. Test unitaire : deux appels dans le même cache chargent une fois ; hors cache, le second charge encore. Aucune durée murale avant/après n'a été chronométrée. RECETTE n'a pas été instrumentée. Protocole Morris : ouvrir la même réalisation avec bilan, relever le temps jusqu'à l'affichage, puis recommencer immédiatement. Le second affichage de la même requête n'est pas un second appel HTTP.

Provenance ajoutée :

- decision:dec_… et l'ancien ref nu dec_… : décision du projet et du pilote, empreinte du texte si elle est enregistrée.
- trajectory:id@revision : révision du projet du pilote, numéro exact.
- workspace-file et d8:read_attempt_workspace_file : chemin relatif sans remontée, tentative cible possédée.
- document:…/revision:…#compare : le fragment ne fait plus échouer l'identité de révision.

Le préfixe ne suffit pas. Une décision ou une trajectoire absente reste restreinte. Les références d8 des quatre familles de l'incident restent celles du lot précédent.

## Anomalies

ARCH-01 PARTIAL. Décisions, trajectoires, fichiers d'espace et fragment documentaire sont raccordés. Tous les journaux du dépôt n'ont pas été rejoués en LIVE.

ARCH-02 CORRECTED AND VERIFIED. Le JSON restreint ne contient pas la synthèse. Test PostgreSQL.

ARCH-03 IMPLEMENTED — PROOF PENDING. La visionneuse Travail reçoit la projection et rend CanonicalBilanReading. Pas de capture.

ARCH-04 IMPLEMENTED — PROOF PENDING. Même composant, même enveloppe.

FCT-01 CORRECTED AND VERIFIED sur le contrat d'enveloppe. `{ reading: { found: true } }` vaut recorded. `{ found: true }` sans reading vaut unknown, plus absent. Pas encore observé dans le navigateur.

FCT-02 IMPLEMENTED — PROOF PENDING. Voir le contrat ouvre la version dont l'identifiant et le numéro correspondent à la tentative. Sinon un texte dit que la version courante n'est pas substituée. Le bilan reste affiché.

FCT-03 PARTIAL. Les lecteurs existants sont inchangés dans leur politique. Les libellés observed et held sont traduits. Pas de nouveau moteur de faits.

FCT-04 PARTIAL. Le compteur dit Réalisations, pas bilans. Aucun compteur de bilans n'a été inventé sans lecture par tentative.

UX-01 à UX-05 PARTIAL. En-tête et onglets collants, panneau de contrat, visionneuse complète. Aucune capture runtime comparée au HTML V0.14. REVIEW INCONCLUSIVE — RUNTIME SCREENSHOT REQUIRED pour un verdict fort de conformité visuelle.

PERF-01 PARTIAL. Cause statique : double résolution et inventaire GitHub répété. Correctif : une résolution par requête. Preuve déterministe du cache. Mesure murale NON FAITE. Pas de chiffre de secondes inventé.

TRA-01 DEFERRED. Chantier transverse non ouvert.

S6 / CA07 LIVE : DEFERRED BY MORRIS — NOT RUN.

## Preuves

23 tests passés : bilan PostgreSQL, brouillon, enveloppe du suivi, cache de résolution. Typecheck produit sans nouvelle erreur dans src. RECETTE non utilisée comme banc d'essai.

Fake / Real : DETERMINISTIC PROVEN pour l'enveloppe, le masque du JSON et le cache. BROWSER OBSERVED : non. REAL BOUNDARY PROVEN : non pour le délai Morris. END-TO-END REAL PROVEN : non.

## Entrée proposée pour le cahier de suivi N07

13/12/2026. Candidat 7aab6522b. DEV 3100, PID 95067, lane DEV. RECETTE reste 166cac546. Anomalies traitées : enveloppe du suivi, fuite de projection restreinte, décisions, trajectoires, cache de requête, visionneuse commune. Restantes : captures visuelles, chronométrage réel, LIVE complément et rectification, CA07. Décision Morris : qualification du candidat DEV, puis GO distinct si une nouvelle RECETTE est souhaitée.

## Qualification humaine

Procura, efx_f0794e2e, contrat tctr_1ae64eff version 2. Ne pas modifier les données. Sur le DEV publié, les données Procura ne sont pas celles de RECETTE. La vérification du bilan historique reste sur RECETTE seulement après un GO de promotion. Ce mandat ne livre pas RECETTE.

## Verdict

READY WITH RESERVES

Cycle 4 NOT OPENED. N08 NOT RUN. N07 non reçu. NO RELEASE. NOT ADOPTED.

## Fichier créé

request-resolution-cache.ts

```
import { AsyncLocalStorage } from "node:async_hooks";

/**
 * One map for the current request. A later request starts empty, so a revoked
 * right is seen again. This is not a durable permission cache.
 */
const store = new AsyncLocalStorage<Map<string, Promise<unknown>>>();

export function runWithRequestResolutionCache<T>(work: () => Promise<T>): Promise<T> {
  return store.run(new Map(), work);
}

export async function cachedResolution<T>(key: string, load: () => Promise<T>): Promise<T> {
  const current = store.getStore();
  if (!current) return load();
  const hit = current.get(key) as Promise<T> | undefined;
  if (hit) return hit;
  const job = load();
  current.set(key, job);
  return job;
}

```

## Diff stat

```
 .../resultats-et-preuves.md                        |  2 +
 ...egistre-anomalies-simplification-realisation.md |  4 ++
 .../suivi-macro-lot.md                             |  4 ++
 .../construction/delivery-history.md               |  4 ++
 .../dossier-qualification-integree.md              |  4 ++
 .../attempts/[attemptId]/bilan/route.ts            |  5 +-
 .../web/src/app/projects/[projectId]/page.tsx      | 27 +++-----
 .../src/components/figma/CanonicalBilanReading.tsx | 11 ++-
 .../components/figma/CursorRealizationSurface.tsx  | 42 ++++++++----
 .../src/components/figma/RealizationFollowup.tsx   | 10 +++
 .../web/src/components/figma/TravailViewer.tsx     |  4 ++
 .../web/src/components/figma/tokens.css            |  7 ++
 .../domains/conversation/decision-read-tools.ts    |  2 +-
 .../domains/integrations/authorization-service.ts  |  5 ++
 .../integrations/request-resolution-cache.ts       | 21 ++++++
 .../web/src/domains/proofs/realization-bilan.ts    | 80 ++++++++++++++++++++--
 .../web/src/domains/proofs/studio-qualification.ts | 12 ++++
 .../tests/integration/realization-bilan.pg.test.ts |  4 ++
 .../web/tests/unit/bilan-draft.test.ts             | 24 +++++++
 19 files changed, 232 insertions(+), 40 deletions(-)

```

## Diff complet depuis 166cac546

```
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md b/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
index b45a9f9ea..95cbb03b0 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Spécification fonctionnelle R2

+> As-built 13/12/2026 : la lecture restreinte ne contient pas l'analyse. Le suivi et Travail lisent la même enveloppe. Voir le suivi §52.
+>
 > As-built 13/12/2026 : une référence d8 est résolue vers son objet et son droit. Le panneau reprend la hiérarchie du wireframe. Voir le suivi §51.
 >
 > As-built 13/12/2026 : une seule surface de résultats. Les pièces originales restent listées sans bilan. Un handoff incomplet n'est pas une absence. Le masquage d'une réponse dont les sources sont des références `d8:` est diagnostiqué, non corrigé. Voir le suivi §50.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index 77298f2f4..c2301fdeb 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -193,6 +193,10 @@ Le GO de construction du cycle 1 ne ferme aucune réserve du §12. La lecture d'

 La régularisation du même cycle relie l'extension à une limite de lecture constatée, fait tenir les métadonnées dans la page, et débite les index. Elle ne ferme pas les réserves ci-dessus.

+## 22. Consolidation N07 — 13/12/2026
+
+Le suivi confondait une enveloppe `{ reading }` avec une absence. Une lecture restreinte ne renvoie plus l'analyse. Décisions, trajectoires et fichiers d'espace sûrs ont un propriétaire. TRA-01 reste hors de ce lot. CA07 LIVE NOT RUN.
+
 ## 21. Restitution des références D8 — 13/12/2026

 Le repli restrictif reste. Les quatre familles de l'incident sont résolues vers leurs objets et leurs droits. Une production dont le chemin n'est pas celui de la tentative, une empreinte divergente ou un outil inconnu restent restreints. CA07 reste LIVE NOT RUN.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index d7ac0436c..40ee6b9c3 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -919,6 +919,10 @@ As-built de ce cycle : une conversation ordinaire peut lire une réalisation per

 Régularisation du même cycle, sans nouveau chantier : l'extension n'est accordée que sur une limite de lecture constatée, le solde à zéro, l'offset réel et l'empreinte. La page réduit le texte pour garder les métadonnées. Les index débitent le budget. Le journal de sources distingue une tentative listée d'un résultat lu. Les spécialistes ne reçoivent pas ces lecteurs. La limite de huit pages reste un garde-fou transitoire, pas une politique de plafond.

+## 52. N07 consolidation des cycles 1 à 3 — 13/12/2026
+
+Le suivi lisait `found` à la racine alors que la route renvoie `{ reading }`. Un bilan existant était donc traité comme absent. La projection restreinte ne transporte plus l'analyse. Les décisions `decision:` et `dec_`, les trajectoires `trajectory:id@revision` et les fichiers d'espace de travail sûrs sont résolus par leur propriétaire. L'inventaire GitHub et l'accès de restitution sont réutilisés dans la requête, sans cache durable. La visionneuse Travail rend la lecture canonique. Le contrat ouvert est la version de la tentative. RECETTE non touchée. Cycle 4 non ouvert. TRA-01 reste reporté.
+
 ## 51. N07 restitution des références D8 et intégration visuelle — 13/12/2026

 Le masque de `tcmd_8d159254` venait des références `d8:` journalisées par les lecteurs. La lecture résout maintenant l'objet : contrat et empreinte, rapport SDK, handoff exact, production dont le chemin et le commit sont ceux de la tentative, puis le droit Git du dépôt. Les prochains journaux écrivent ces identités directement. Le bilan `rqual_e67d971b` n'est pas réécrit. Le panneau droit, le registre et le brouillon de demande sont ajustés. Cycle 4 non ouvert.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 19ac8235c..f183b1e5b 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 13/12/2026 — N07 consolidation des cycles 1 à 3
+
+La lecture d'un bilan ne recalcule plus deux fois les sources dérivées et ne renvoie pas le texte lorsqu'elle est restreinte. Une même requête réutilise la résolution GitHub. Le suivi lit l'enveloppe `{ reading }` : un bilan existant propose Consulter, pas Demander. Travail ouvre la même projection que Résultats. Une décision et une trajectoire consultées ne sont plus des références inconnues. Version `0.0.0-dev`. NO RELEASE. RECETTE non modifiée. Cycle 4 non ouvert.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 restitution du bilan et intégration visuelle

 Les références `d8:` déjà enregistrées sont résolues vers le contrat, le rapport SDK, le Review Handoff ou la production détenue, avec les contrôles existants. Le préfixe n'autorise rien. Une référence inconnue reste restreinte. Le panneau de résultats reprend la hiérarchie du wireframe. Le registre n'a plus Consulter le bilan. Le suivi place une seule action bilan à droite. Demander le bilan prépare un brouillon éditable, sans envoi. Version `0.0.0-dev`. NO RELEASE. Cycle 3 non reçu.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 7cd1f494b..4a784b179 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## ÉTAT COURANT — 13/12/2026 — N07 consolidation, validation visuelle encore ouverte
+
+Le candidat technique corrige l'enveloppe du suivi, la fuite possible d'un texte restreint, et les références de décision et de trajectoire. La mesure murale RECETTE n'a pas été refaite : RECETTE est protégée. Le gain déterministe est la réutilisation d'une résolution par requête. UX VALIDATED n'est pas déclaré. S6 / CA07 LIVE reste DEFERRED. Réception N07 non prononcée.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 restitution D8, validation visuelle encore à Morris

 Les lecteurs D8 journalisent une identité contrôlable. Un bilan historique au format `d8:` redevient lisible lorsque le contrat, le rapport, le handoff et la production restent autorisés. Le retrait du lien Git masque à nouveau la réponse et son rejeu. La validation visuelle du panneau reste à Morris. Réception du cycle 3 non prononcée.
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/bilan/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/bilan/route.ts
index f717cadfc..5096f6c20 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/bilan/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/bilan/route.ts
@@ -1,4 +1,5 @@
 import { NextResponse } from "next/server";
+import { runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";
 import { consultRealizationBilan } from "@/domains/proofs/realization-bilan";
 import { requireStudioSession } from "@/domains/identity/session";
 import { studioErrorResponse } from "@/lib/http-errors";
@@ -11,11 +12,11 @@ export async function GET(
   try {
     const session = await requireStudioSession();
     const { projectId, attemptId } = await ctx.params;
-    const reading = await consultRealizationBilan({
+    const reading = await runWithRequestResolutionCache(() => consultRealizationBilan({
       pilotId: session.pilotId,
       projectId,
       attemptId,
-    });
+    }));
     return NextResponse.json({ reading });
   } catch (error) {
     const mapped = studioErrorResponse(error);
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index a63cc5071..ad1e728eb 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -7,6 +7,7 @@ import { PersonalSpaceOpenSignal } from "@/components/portfolio/PersonalSpaceOpe
 import { NoraConversation } from "@/components/figma/NoraConversation";
 import { CursorRealizationSurface } from "@/components/figma/CursorRealizationSurface";
 import { offerComposerDraft, realizationBilanDraft } from "@/components/figma/bilan-draft";
+import type { CanonicalBilanReadingData } from "@/components/figma/CanonicalBilanReading";
 import { TravailViewer, type TravailViewerResource } from "@/components/figma/TravailViewer";
 import { ContractViewer, type ContractViewerModel } from "@/components/figma/ContractViewer";
 import { D6ConfirmLaunch } from "@/components/figma/D6ConfirmLaunch";
@@ -1400,34 +1401,22 @@ export default function ProjectPage() {
       try {
         const res = await fetch(`/api/projects/${params.projectId}/realization/attempts/${ref.resourceId}/bilan`);
         const body = (await res.json().catch(() => ({}))) as {
-          reading?: {
-            found?: boolean;
-            restricted?: boolean;
-            analysis?: { synthesis?: string; analysis?: string } | null;
-            identity?: { contractTitle?: string | null };
-          };
+          reading?: CanonicalBilanReadingData;
         };
         if (seq !== viewerRequestSeqRef.current || projectIdAtStart !== params.projectId) return;
-        const reading = body.reading;
-        const available = Boolean(res.ok && reading?.found && !reading.restricted && reading.analysis);
-        const markdown = available
-          ? [reading?.analysis?.synthesis, reading?.analysis?.analysis].filter(Boolean).join("\n\n")
-          : null;
+        const reading = body.reading ?? null;
         applyViewerIfCurrent(
           seq,
           {
             kind: "bilan",
-            title: reading?.identity?.contractTitle || ref.label,
+            title: reading?.identity.contractTitle || ref.label,
             attemptId: ref.resourceId,
-            markdown,
-            available,
+            markdown: null,
+            reading,
+            available: Boolean(res.ok && reading),
             unavailableReason: !res.ok
               ? "La lecture du bilan a échoué."
-              : reading?.restricted
-                ? "Le bilan est enregistré. Son texte reste inaccessible."
-                : reading?.found
-                  ? "Bilan sans texte accessible."
-                  : "Aucun bilan enregistré pour cette réalisation.",
+              : "La lecture du bilan n'a pas abouti.",
           },
           projectIdAtStart,
         );
diff --git a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
index d85bcdca3..cf11ab2b5 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
@@ -82,6 +82,15 @@ function readableAttemptStatus(status: string | null | undefined): string | null
   return null;
 }

+function proofLabel(value: string): string {
+  if (value === "observed") return "Observé";
+  if (value === "held") return "Détenu";
+  if (value === "declared") return "Déclaré";
+  if (value === "verified") return "Vérifié";
+  if (value === "GIT_COMPARISON_BOUNDED") return "Comparaison Git bornée";
+  return value;
+}
+
 function listCaption(list: FactList | undefined, emptyLabel: string): string {
   if (!list || list.state === "unknown") return "Non établi";
   if (list.state === "not_applicable") return "Non applicable";
@@ -197,7 +206,7 @@ export function CanonicalBilanReading(props: {
               <thead><tr><th>Référence</th><th>Observation</th><th>Origine</th><th>Limite</th></tr></thead>
               <tbody>
                 {reading.deliverables.facts.filter((fact) => fact.source === "manifest" || fact.source === "git").map((fact) => (
-                  <tr key={`${fact.reference}-${fact.observation}`}><td>{fact.reference}</td><td>{fact.observation}</td><td>{fact.proofLevel}</td><td>{fact.limit ?? ""}</td></tr>
+                  <tr key={`${fact.reference}-${fact.observation}`}><td>{fact.reference}</td><td>{fact.observation}</td><td>{proofLabel(fact.proofLevel)}</td><td>{fact.limit ?? ""}</td></tr>
                 ))}
               </tbody>
             </table>
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 26358a65d..db4da8e5c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -9,7 +9,7 @@
 import { useCallback, useEffect, useRef, useState } from "react";
 import { contractStatusAdmitsExecution } from "@/domains/execution/contract-execution-admission";
 import { ContractViewer, type ContractViewerModel } from "./ContractViewer";
-import { RealizationFollowup } from "./RealizationFollowup";
+import { RealizationFollowup, bilanPresenceFromApiBody } from "./RealizationFollowup";
 import { contractRestitutionExpectations as sharedContractRestitutionExpectations } from "@/domains/execution/git-mandate";
 import { mandateRestrictionGroups, mandateRestrictionsFromContract, projectRealizationFollowup, terminalBound, type FollowupAction } from "./realization-followup";
 import type { FollowupProduction } from "./RealizationFollowup";
@@ -564,12 +564,12 @@ export function CursorRealizationSurface(props: {
     let cancel = false;
     setFollowBilan("unknown");
     void fetch(`/api/projects/${props.projectId}/realization/attempts/${followedAttemptId}/bilan`)
-      .then((res) => (res.ok ? res.json() : null))
-      .then((body: { found?: boolean; restricted?: boolean } | null) => {
-        if (cancel || !body) return;
-        if (body.found && body.restricted) setFollowBilan("restricted");
-        else if (body.found) setFollowBilan("recorded");
-        else setFollowBilan("absent");
+      .then(async (res) => {
+        if (!res.ok) return "unknown" as const;
+        return bilanPresenceFromApiBody(await res.json());
+      })
+      .then((presence) => {
+        if (!cancel) setFollowBilan(presence);
       })
       .catch(() => {
         if (!cancel) setFollowBilan("unknown");
@@ -2316,15 +2316,33 @@ export function CursorRealizationSurface(props: {
             </p>
           </section>
           <div className="fig-results-dossier" data-testid="results-dossier">
+            {inspecting && selectedAttempt ? (
+              <section className="fig-canonical-git" data-testid="results-contract">
+                <p>Contrat V{selectedAttempt.plan.contractVersion}</p>
+                {selectedContract ? (
+                  <>
+                    <h3>{selectedContract.body.title}</h3>
+                    <p>{selectedContract.body.instructionText}</p>
+                  </>
+                ) : (
+                  <p>La version autorisée de ce contrat n&apos;est pas ouverte. La version courante n&apos;est pas substituée.</p>
+                )}
+                <button type="button" className="fig-cv-link" onClick={() => setInspection(false)}>Fermer le contrat</button>
+              </section>
+            ) : null}
             {canonicalReading && selectedAttempt && canonicalReading.identity.attemptId === selectedAttempt.attemptId ? (
               <CanonicalBilanReading
                 reading={canonicalReading}
                 onOpenContract={() => {
-                  const c = contracts.find((item) => item.id === selectedAttempt.plan.contractId);
-                  if (c) {
-                    setSelectedContract(c);
-                    setInspection(true);
-                  }
+                  const exact = contracts.find((item) =>
+                    item.id === selectedAttempt.plan.contractId &&
+                    item.version === selectedAttempt.plan.contractVersion,
+                  ) ?? contracts.find((item) =>
+                    item.contractKey === selectedAttempt.plan.contractKey &&
+                    item.version === selectedAttempt.plan.contractVersion,
+                  ) ?? null;
+                  setSelectedContract(exact);
+                  setInspection(true);
                 }}
                 onOpenPiece={(piece) => {
                   const attemptId = selectedAttempt.attemptId;
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index 6eff17e3c..2be85742f 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -85,6 +85,16 @@ type Props = {
   bilanPresence?: "absent" | "recorded" | "restricted" | "unknown";
 };

+export function bilanPresenceFromApiBody(body: {
+  reading?: { found?: boolean; restricted?: boolean };
+} | null): "absent" | "recorded" | "restricted" | "unknown" {
+  const reading = body?.reading;
+  if (!reading || typeof reading.found !== "boolean") return "unknown";
+  if (reading.found && reading.restricted) return "restricted";
+  if (reading.found) return "recorded";
+  return "absent";
+}
+
 function accessLabel(item: FollowupRestitution): string {
   if (item.availability === "Non prévu" || item.availability === "Attente non établie") {
     return item.availability;
diff --git a/projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx
index 584d29dcf..abbb7f318 100644
--- a/projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx
@@ -1,6 +1,7 @@
 "use client";

 import { SafeMarkdown } from "@/components/SafeMarkdown";
+import { CanonicalBilanReading, type CanonicalBilanReadingData } from "@/components/figma/CanonicalBilanReading";
 import { PdfViewer } from "@/components/documents/PdfViewer";

 export type TravailViewerResource =
@@ -42,6 +43,7 @@ export type TravailViewerResource =
       title: string;
       attemptId: string;
       markdown: string | null;
+      reading?: CanonicalBilanReadingData | null;
       available: boolean;
       unavailableReason?: string;
     }
@@ -268,6 +270,8 @@ export function TravailViewer(props: {
               </p>
             ) : null}
           </div>
+        ) : resource.kind === "bilan" && resource.reading ? (
+          <CanonicalBilanReading reading={resource.reading} />
         ) : resource.kind === "bilan" ? (
           resource.markdown ? (
             <SafeMarkdown content={resource.markdown} />
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index c8a245bec..41f67ad94 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -8591,6 +8591,13 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   border-radius: 12px;
   overflow: hidden;
 }
+.fig-canonical-reading .fig-bilan-head,
+.fig-canonical-reading .fig-canonical-tabs {
+  position: sticky;
+  top: 0;
+  z-index: 2;
+  background: #121826;
+}
 .fig-canonical-reading .fig-bilan-head {
   padding: 22px 26px 18px;
 }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/decision-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/decision-read-tools.ts
index 681766075..bd578d5b5 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/decision-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/decision-read-tools.ts
@@ -139,7 +139,7 @@ export async function readProjectDecision(input: {
   const coverage = payload.coverage === "COMPLETE" ? "CONSULTED" : payload.coverage === "PARTIAL" ? "PARTIAL" : "DENIED";
   recordToolSource(input.journal, {
     kind: "DECISION",
-    ref: row.id,
+    ref: sourceRef,
     coverage,
     versionOrSha: fingerprint,
     title: row.state,
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts b/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts
index 68859fcba..c7f89ebbf 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts
@@ -648,6 +648,11 @@ const installationNamesInflight = new Map<string, Promise<Set<string> | null>>()
  * An empty set is a valid withdrawal. A provider failure is thrown and must not be treated as a withdrawal.
  */
 export async function listCurrentInstallationFullNames(pilotId: string): Promise<Set<string> | null> {
+  const { cachedResolution } = await import("./request-resolution-cache");
+  return cachedResolution(`github-installations:${pilotId}`, () => loadInstallationNames(pilotId));
+}
+
+async function loadInstallationNames(pilotId: string): Promise<Set<string> | null> {
   const existing = installationNamesInflight.get(pilotId);
   if (existing) return existing;
   const job = loadCurrentInstallationFullNames(pilotId).finally(() => {
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/request-resolution-cache.ts b/projects/sfia-studio-next/web/src/domains/integrations/request-resolution-cache.ts
new file mode 100644
index 000000000..66dd25705
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/integrations/request-resolution-cache.ts
@@ -0,0 +1,21 @@
+import { AsyncLocalStorage } from "node:async_hooks";
+
+/**
+ * One map for the current request. A later request starts empty, so a revoked
+ * right is seen again. This is not a durable permission cache.
+ */
+const store = new AsyncLocalStorage<Map<string, Promise<unknown>>>();
+
+export function runWithRequestResolutionCache<T>(work: () => Promise<T>): Promise<T> {
+  return store.run(new Map(), work);
+}
+
+export async function cachedResolution<T>(key: string, load: () => Promise<T>): Promise<T> {
+  const current = store.getStore();
+  if (!current) return load();
+  const hit = current.get(key) as Promise<T> | undefined;
+  if (hit) return hit;
+  const job = load();
+  current.set(key, job);
+  return job;
+}
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
index 576e32cba..443bbbc5e 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
@@ -14,6 +14,9 @@ import {
   effectAttempts,
   messages,
   preparationProjectLinks,
+  projects,
+  humanDecisions,
+  trajectoryRevisions,
   realizationInterventions,
   projectGitLinks,
   authorizedRepositories,
@@ -622,6 +625,10 @@ async function d8SourceRestricted(
   if (tool === "list_realization_evidence") {
     return !(await attemptOwned(objectRef, pilotId, projectId));
   }
+  if (tool === "read_attempt_workspace_file") {
+    if (!safeRelativePath(objectRef)) return true;
+    return !(await attemptOwned(targetAttemptId, pilotId, projectId));
+  }
   if (tool === "read_studio_qualification") {
     const attemptId = objectRef.startsWith("efx_") ? objectRef : targetAttemptId;
     const attempt = await attemptOwned(attemptId, pilotId, projectId);
@@ -633,6 +640,55 @@ async function d8SourceRestricted(
   return true;
 }

+async function decisionSourceRestricted(
+  decisionId: string,
+  versionOrSha: string | null | undefined,
+  pilotId: string,
+  projectId: string,
+): Promise<boolean> {
+  const row = (
+    await db
+      .select({ statement: humanDecisions.statement })
+      .from(humanDecisions)
+      .where(and(
+        eq(humanDecisions.id, decisionId),
+        eq(humanDecisions.projectId, projectId),
+        eq(humanDecisions.pilotId, pilotId),
+      ))
+      .limit(1)
+  )[0];
+  if (!row) return true;
+  if (versionOrSha && /^[0-9a-f]{64}$/i.test(versionOrSha)) {
+    const sha = createHash("sha256").update(row.statement, "utf8").digest("hex");
+    if (sha.toLowerCase() !== versionOrSha.toLowerCase()) return true;
+  }
+  return false;
+}
+
+async function trajectorySourceRestricted(
+  trajectoryId: string,
+  revisionNumber: number,
+  pilotId: string,
+  projectId: string,
+): Promise<boolean> {
+  const project = (
+    await db
+      .select({ id: projects.id })
+      .from(projects)
+      .where(and(eq(projects.id, projectId), eq(projects.ownerPilotId, pilotId)))
+      .limit(1)
+  )[0];
+  if (!project) return true;
+  const row = (
+    await db
+      .select({ revisionNumber: trajectoryRevisions.revisionNumber })
+      .from(trajectoryRevisions)
+      .where(and(eq(trajectoryRevisions.id, trajectoryId), eq(trajectoryRevisions.projectId, projectId)))
+      .limit(1)
+  )[0];
+  return !row || row.revisionNumber !== revisionNumber;
+}
+
 async function sourceRefRestricted(
   ref: string,
   pilotId: string,
@@ -690,9 +746,22 @@ async function sourceRefRestricted(
   }
   const document = /^document:([^/]+)/.exec(trimmed);
   if (document?.[1]) {
-    const revision = /\/revision:([^@]+)/.exec(trimmed);
+    const revision = /\/revision:([^@#]+)/.exec(trimmed);
     return !(await documentSourceAuthorized(pilotId, projectId, document[1], revision?.[1] ?? null));
   }
+  const decision = /^(?:decision:)?(dec_[A-Za-z0-9-]+)$/.exec(trimmed);
+  if (decision?.[1] && (trimmed.startsWith("decision:") || trimmed.startsWith("dec_"))) {
+    return decisionSourceRestricted(decision[1], versionOrSha, pilotId, projectId);
+  }
+  const trajectory = /^trajectory:([^@]+)@(\d+)$/.exec(trimmed);
+  if (trajectory?.[1] && trajectory[2]) {
+    return trajectorySourceRestricted(trajectory[1], Number(trajectory[2]), pilotId, projectId);
+  }
+  const workspace = /^workspace-file:(efx_[A-Za-z0-9-]+):(.+)$/.exec(trimmed);
+  if (workspace?.[1] && workspace[2]) {
+    if (workspace[1] !== targetAttemptId || !safeRelativePath(workspace[2])) return true;
+    return !(await attemptOwned(targetAttemptId, pilotId, projectId));
+  }
   const contract = /^(?:contract|technical-contract):([^@]+)(?:@(\d+))?$/.exec(trimmed);
   if (contract?.[1]) {
     const version = contract[2] ? Number(contract[2]) : null;
@@ -1070,7 +1139,8 @@ export async function consultRealizationBilan(input: { pilotId: string; projectI
           .limit(1)
       )[0]
     : null;
-  const bilan = read.found && !read.restricted && "bilan" in read ? read.bilan : null;
+  const restricted = Boolean(read.found && read.restricted);
+  const bilan = read.found && !restricted && "bilan" in read ? read.bilan : null;
   const surfaces = bilan
     ? projectBilanSurfaces({
         bilan,
@@ -1079,7 +1149,7 @@ export async function consultRealizationBilan(input: { pilotId: string; projectI
     : null;
   return {
     found: read.found,
-    restricted: read.found ? read.restricted || Boolean(bilan && await derivedSourcesRestricted(bilan, input.pilotId, input.projectId, input.attemptId)) : false,
+    restricted,
     reason: "reason" in read ? read.reason ?? null : null,
     studioVerdict: read.found ? read.studioVerdict : null,
     identity: {
@@ -1119,8 +1189,8 @@ export async function consultRealizationBilan(input: { pilotId: string; projectI
       sdkAvailable: access.sdkAuthorized,
       handoffStatus: access.handoff?.status ?? null,
       handoffDetained: Boolean(access.handoff),
-      handoffConsulted: handoffPieceConsulted(bilan, input.attemptId),
-      consulted: bilan?.consulted ?? null,
+      handoffConsulted: handoffPieceConsulted(bilan ?? null, input.attemptId),
+      consulted: restricted ? null : bilan?.consulted ?? null,
       declaredByNora: bilan?.references ?? null,
       provenanceLimit: bilan && bilan.consulted == null ? "CONSULTED_SOURCES_NOT_RECORDED" : null,
     },
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts b/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
index d11f5eb84..0d12ce06f 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
@@ -140,6 +140,18 @@ export async function resolveStudioRestitutionAccess(input: {
   pilotId: string;
   projectId: string;
   attemptId: string;
+}): Promise<StudioRestitutionAccess> {
+  const { cachedResolution } = await import("@/domains/integrations/request-resolution-cache");
+  return cachedResolution(
+    `restitution:${input.pilotId}:${input.projectId}:${input.attemptId}`,
+    () => resolveStudioRestitutionAccessNow(input),
+  );
+}
+
+async function resolveStudioRestitutionAccessNow(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
 }): Promise<StudioRestitutionAccess> {
   const view = await getRealizationHandoff(input);
   const attempt = (
diff --git a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
index 904d1b106..7e0763460 100644
--- a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
@@ -1322,6 +1322,10 @@ describe("canonical realization bilan", () => {
     const visible = await listMessages(world.pilotId, world.preparationId);
     expect(visible.find((item) => item.id === messageId)?.content).toContain(paraphrase);
     await db.update(projectGitLinks).set({ status: "DETACHED" }).where(eq(projectGitLinks.repositoryId, repositoryId));
+    const withheldView = await consultRealizationBilan(world);
+    expect(withheldView.restricted).toBe(true);
+    expect(withheldView.analysis).toBeNull();
+    expect(JSON.stringify(withheldView)).not.toContain(body.synthesis);
     const hidden = await listMessages(world.pilotId, world.preparationId);
     expect(hidden.find((item) => item.id === messageId)?.content ?? "").not.toContain(paraphrase);
     const replay = await postUserMessageAndNora(world.pilotId, world.preparationId, "Reprendre le bilan", {
diff --git a/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts b/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts
index 3109c3845..ca66a267a 100644
--- a/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts
@@ -1,5 +1,7 @@
 import { describe, expect, it } from "vitest";
 import { offerComposerDraft, realizationBilanDraft } from "@/components/figma/bilan-draft";
+import { bilanPresenceFromApiBody } from "@/components/figma/RealizationFollowup";
+import { cachedResolution, runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";

 describe("realization bilan draft", () => {
   it("prepares an editable ask without sending it", () => {
@@ -33,4 +35,26 @@ describe("realization bilan draft", () => {
     expect(offerComposerDraft("Mon texte", first, second)).toBe("Mon texte");
     expect(offerComposerDraft(first, first, second)).toBe(second);
   });
+
+  it("reads the bilan envelope instead of a bare found flag", () => {
+    expect(bilanPresenceFromApiBody({ reading: { found: true, restricted: false } })).toBe("recorded");
+    expect(bilanPresenceFromApiBody({ reading: { found: true, restricted: true } })).toBe("restricted");
+    expect(bilanPresenceFromApiBody({ reading: { found: false } })).toBe("absent");
+    expect(bilanPresenceFromApiBody({ found: true } as never)).toBe("unknown");
+  });
+
+  it("reuses one resolution inside the same request and not across requests", async () => {
+    let calls = 0;
+    const load = async () => {
+      calls += 1;
+      return "current";
+    };
+    await runWithRequestResolutionCache(async () => {
+      await cachedResolution("github-installations:pilot", load);
+      await cachedResolution("github-installations:pilot", load);
+    });
+    expect(calls).toBe(1);
+    await cachedResolution("github-installations:pilot", load);
+    expect(calls).toBe(2);
+  });
 });
```
Lignes de diff réduites à vide pour le contrôle d'espaces : 16.
