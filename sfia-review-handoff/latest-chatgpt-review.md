# Review Pack FULL — TRA-01 — livraison de la lisibilité d'activité

Date: 15/12/2026
Verdict: LIVE ACTIVITY FINAL UX REFINEMENT — DEV DELIVERED — REMOTE VERIFIED — READY FOR MORRIS FINAL ACCEPTANCE

B1 OPEN. B2 OPEN. TRA-01 IN PROGRESS. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. N08 NOT RUN. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

La réception Morris n'est pas prononcée.

## Instruction pour la revue

Relire ce handoff et le candidat publié. Vérifier les corrections REC-08, REC-09 et REC-10, la corrélation d'allocation, et les preuves de livraison. Préparer la réception visuelle finale Morris. Prochaine capacité : cycle dédié de finition FinOps. La qualification cognitive approfondie reste N08.

## Livraison

Branche feat/next-observability-finops, push fast-forward.
Code servi : `399c9030043cdf7caf8a0c8bb195615aaffffaaf`.
HEAD distant : `9986ebb493ca59159d4ac7c8c8885361b29199e5` (note de build, hors arbre web).
Arbre web : `4b611cf6f46e2749b83bc9d1fccda3cff62b4699`, identique entre le code servi et HEAD.
BUILD_ID : `NRDwm8L8woC0uRTDKcdQa`.
DEV : http://127.0.0.1:3100, schéma 033, pid 21096, démarré 2026-12-15T10:31:40Z.
Version 0.0.0-dev. NO RELEASE.

Base du lot : `b299a9ca7c29a6aae37d453ef4e0dde263acc410`.
Aucune PR. Aucun merge. Aucune migration. Aucun appel fournisseur.

## ENV-01

RECETTE inchangée : source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, BUILD_ID `3gfTFBfm5MbMCKmnkIlks`, port 3200 encore en écoute, schéma 032.
Le répertoire de retour arrière DEV est toujours présent.
Les drapeaux `SFIA_COMPOSER_DICTATION` et `WS_NO_BUFFER_UTIL` restent dans la configuration DEV chargée au démarrage. Aucune enveloppe de qualification n'est armée.
Les lanes, ports et bases ne sont pas croisés.

## Corrections livrées

REC-08. Le titre replié porte l'action et l'objet structuré. Une source inaccessible n'est pas dite consultée. Les homonymes utilisent le chemin. Un objet long est tronqué explicitement, le détail garde le texte.

REC-09. Un objectif long n'est plus coupé à 160 caractères. Le titre est l'intitulé attesté, ou « Travail cognitif ». L'objectif complet est dans le détail.

REC-10. La projection publique dérive une seule phrase d'allocation. Les codes bruts ne sortent pas. Une phrase non autorisée est ignorée.

Corrélation. L'effort proposé affiché est celui de la dernière admission ou du dernier refus. Une proposition antérieure ou ultérieure du tour ne lui est pas associée. Sans relation portée par cet événement, rien n'est inventé.

## Contrôles

Activité et projection publique : 63 tests PASS, dont 38 dans activity-labels.
Lint des fichiers touchés : 0 erreur. Un avertissement préexistant, variable `latestOperation` non lue, déjà présente avant ce lot.
Typecheck : les fichiers touchés sont propres. 114 erreurs TypeScript préexistantes restent dans d'autres tests d'intégration. Elles ne sont pas introduites par ce lot et les oracles n'ont pas été abaissés.
Build de production : réussi, BUILD_ID ci-dessus.

Navigateur authentifié sur le DEV nominal. La session disponible ne peut pas ouvrir le projet de synchronisation Notion : l'écran répond projet introuvable, sans contournement. Le contrôle T1–T3 sur ce projet reste à faire par la session autorisée. Le fil historique accessible montre des lectures nommées, dont une lecture inaccessible, et le fait « Ressource initiale, aucune proposition de changement », avec le modèle appliqué non attesté. Le cas sans outil reste couvert par le test déterministe.

## Réserves

B2 OPEN. N08 NOT RUN. La réception visuelle finale Morris n'est pas faite sur le projet Notion avec la session qui le possède. RECETTE non promue.

## Diff complet publié

Intervalle `b299a9ca7c29a6aae37d453ef4e0dde263acc410..9986ebb493ca59159d4ac7c8c8885361b29199e5`. 7 fichiers, +597 / −54. Espaces de fin retirés pour la publication.

```
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
index b27416ec1..4eb1e498c 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
@@ -16,6 +16,8 @@ Le présent état, consolidé le 15/12/2026 sur la branche candidate sous GO doc

 **Complément de restitution — 15/12/2026.** Chaque opération de la chronologie est repliée par défaut et se déplie seule. Un travail sans consultation d'outil affiche son objectif attesté. Le fait d'allocation distingue une ressource initiale sans proposition, un maintien sans nouvelle proposition, et une proposition admise. Ce complément ne rouvre pas la réception de l'ensemble 2 et ne change pas le contrat validé.

+**Lisibilité repliée — 15/12/2026.** Le titre replié porte l'action et l'objet connu. L'objectif long n'est plus coupé : un intitulé attesté ou le libellé neutre « Travail cognitif » reste visible, et l'objectif complet est dans le détail. Le fait d'allocation publié est une phrase dérivée des codes de continuité, pas la liste brute. L'absence de fait documenté n'est pas présentée comme une absence de proposition. L'effort proposé est celui de l'admission ou du refus affiché.
+
 **Réserves de réception :** cohérence des bornes temporelles API/historique, missions réelles, sas/visionneuse, résilience réseau et couverture LIVE-Q01–16 non exhaustive ; limite non streamée avant tout outil. Le défaut de restitution du brouillon V3 est distinct. Voir [registre et conditions de sortie](suivi-construction.md#registre-des-réserves-et-exits). Le contrat fonctionnel validé reste inchangé ; les sections §17–24 et les mentions NO BUILD GO ci-dessous sont historiques. Aucune nouvelle exigence normative, réouverture UX ou preuve ADOPTED.

 | Champ | Valeur |
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
index edf082122..4641f7983 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
@@ -20,6 +20,8 @@ Projet de synchronisation Notion. Lecture seule, aucune émission. Morris juge l

 Les chiffres affichés de T2 (908 291, 892 661, 15 630, 13 requêtes, 1 segment) concordent avec le ledger additif. Le cache suit le contexte précédent ; le coût reste faible. Une source a été lue en limité puis en complet. Pas de duplication applicative corrigée. Aucune proposition de modèle ou d'effort n'est persistée. L'activité distingue désormais ce fait, replie chaque opération, et montre l'objectif attesté d'un travail sans outil.

+Le titre replié nomme l'objet connu, par exemple une lecture de fichier. Un objectif trop long pour une ligne n'est plus tronqué au milieu d'une phrase. La projection publique dérive une seule phrase d'allocation et ne republie pas les codes bruts. L'effort proposé reste celui de l'admission ou du refus affiché.
+
 | Lane | Source servie rapportée | BUILD_ID / accès | Schéma / dernier PID rapporté |
 |---|---|---|---|
 | DEV | [`8c04f9b9`](https://github.com/mcleland147/sfia-workspace/commit/8c04f9b9cfab7d80ebb3f0902e96fa159750e6bb) ; arbre web `29386db30a50f94b6b655f1a815a0ba1cc955ed1` | `LAgowTj62v4Q-czFB5ZGl` / 3100 | 033 / 55699 |
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 4f43d9b3e..bb94a0aec 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,6 +1,10 @@
+## ÉTAT COURANT — 15/12/2026 — lisibilité de l'activité livrée
+
+Source servie `399c9030043cdf7caf8a0c8bb195615aaffffaaf`. Arbre web `4b611cf6f46e2749b83bc9d1fccda3cff62b4699`. BUILD_ID `NRDwm8L8woC0uRTDKcdQa`. DEV `http://127.0.0.1:3100`, schéma 033. RECETTE non modifiée, port 3200, build `3gfTFBfm5MbMCKmnkIlks`. Version `0.0.0-dev`. NO RELEASE.
+
 ## ÉTAT COURANT — 15/12/2026 — recette naturelle et activité

-Source servie `ce18319298f7d5921a57e88ec8fd2f26e235c14c`. Arbre web `5c55334e0408d9633c4988257a07debd5d543174`. BUILD_ID `3LxvyHa-4vNmgMOPMu-gV`. DEV `http://127.0.0.1:3100`, schéma 033. RECETTE non modifiée. Version `0.0.0-dev`. NO RELEASE.
+Source précédente `ce18319298f7d5921a57e88ec8fd2f26e235c14c`. Arbre web `5c55334e0408d9633c4988257a07debd5d543174`. BUILD_ID `3LxvyHa-4vNmgMOPMu-gV`.

 Trois travaux réels du projet de synchronisation Notion ont été lus sans nouvel appel fournisseur. La qualité des réponses est favorable selon Morris. L'usage exclusif de Luna medium n'est pas un défaut. Les trois admissions n'enregistrent aucune proposition : la première maintient la ressource déjà admise, les deux suivantes appliquent la ressource initiale. L'absence de proposition n'est pas une qualification explicite du maintien. B2 reste OPEN. N08 n'est pas lancé.

@@ -8,6 +12,8 @@ Une continuation avec la même ressource laisse le travail ouvert et la producti

 L'activité replie le détail de chaque opération. Un travail sans outil affiche son objectif attesté et le fait qu'aucune consultation n'a eu lieu. Le fait d'allocation distingue ressource initiale, maintien et proposition admise.

+Le titre replié identifie l'objet lorsque la source est connue. L'objectif cognitif long reste entier dans le détail. Le fait d'allocation visible vient de la projection publique, pas d'un code filtré par l'API. L'effort proposé affiché est celui de l'admission ou du refus concerné. Une autre proposition du tour ne lui est pas associée.
+
 ## ÉTAT COURANT — 15/12/2026 — restitution séparée du rattachement

 La qualification de rattachement n'est plus la réponse au Pilote. Elle reste comptée. Le traitement métier suit, et un COMPLETE sans texte métier n'est plus déclaré réussi. Le détail FinOps reprend la période, le projet et le modèle de la synthèse. Les deux tours LIVE précédents étaient des rattachements à contenu vide, pas une preuve de réponse.
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
index 6e46a52b4..2677a971f 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
@@ -143,12 +143,13 @@ export function ActivityChronology(props: {
       ) : null}
       {view.resources ? (
         <div className="fig-nora-activity-resources" data-testid="nora-activity-resources">
-          {view.resources.allocationFact ? (
-            <p><span>Allocation</span><span>{view.resources.allocationFact}</span></p>
-          ) : null}
+          <p><span>Allocation</span><span>{view.resources.allocationFact}</span></p>
           {view.resources.proposedModel ? (
             <p><span>Ressource proposée</span><span>{view.resources.proposedModel}</span></p>
           ) : null}
+          {view.resources.proposedEffortLabel ? (
+            <p><span>Effort proposé</span><span>{view.resources.proposedEffortLabel}</span></p>
+          ) : null}
           {view.resources.admittedModel ? (
             <p><span>Ressource admise</span><span>{view.resources.admittedModel}</span></p>
           ) : null}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index d25db3bd3..529a9f9c0 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -928,27 +928,73 @@ export type ActivityPresentation = {
     requestedModel: string | null;
     appliedModel: string | null;
     effortLabel: string | null;
+    proposedEffortLabel: string | null;
     /** Fact about the proposal, not a claim that Nora judged the couple. */
     allocationFact: string | null;
   } | null;
 };

+export const ALLOCATION_FACT = {
+  initial: "Ressource initiale, aucune proposition de changement",
+  hold: "Maintien de la ressource déjà admise, sans nouvelle proposition",
+  admitted: "Proposition admise",
+  effort: "Proposition d'effort admise",
+  refusedHeld: "Proposition refusée, ressource déjà admise maintenue",
+  refused: "Proposition refusée",
+  undocumented: "Fait d'allocation insuffisamment documenté",
+} as const;
+
+const ALLOCATION_FACT_VALUES = new Set<string>(Object.values(ALLOCATION_FACT));
+
+const CONTINUITY_CODES = new Set([
+  "RESOURCE_CONTINUITY_ADMITTED",
+  "RESOURCE_CONTINUITY_HOLD",
+  "RESOURCE_CONTINUITY_DEFAULT",
+  "RESOURCE_CONTINUITY_HOLD_AFTER_REFUSAL",
+  "RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION",
+  "RESOURCE_CONTINUITY_EFFORT_CHANGE",
+  "RESOURCE_CONTINUITY_MODEL_CHANGE",
+]);
+
+/**
+ * One public sentence derived from attested continuity codes.
+ * Raw reason codes and a caller-supplied sentence are not republished.
+ */
+export function publicAllocationFact(raw: Record<string, unknown> | null | undefined): string | null {
+  if (!raw || !Array.isArray(raw.reasonCodes)) return null;
+  const codes = raw.reasonCodes.filter((code): code is string => typeof code === "string" && CONTINUITY_CODES.has(code));
+  if (codes.length === 0) return null;
+  if (codes.includes("RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION")) return ALLOCATION_FACT.refused;
+  if (codes.includes("RESOURCE_CONTINUITY_HOLD_AFTER_REFUSAL")) return ALLOCATION_FACT.refusedHeld;
+  if (codes.includes("RESOURCE_CONTINUITY_ADMITTED")) {
+    if (codes.includes("RESOURCE_CONTINUITY_EFFORT_CHANGE") && !codes.includes("RESOURCE_CONTINUITY_MODEL_CHANGE")) {
+      return ALLOCATION_FACT.effort;
+    }
+    return ALLOCATION_FACT.admitted;
+  }
+  if (codes.includes("RESOURCE_CONTINUITY_HOLD")) return ALLOCATION_FACT.hold;
+  if (codes.includes("RESOURCE_CONTINUITY_DEFAULT")) return ALLOCATION_FACT.initial;
+  return null;
+}
+
+function latestCorrelatedAllocation(
+  events: Array<{ sequence: number; phase?: string | null; detail?: Record<string, unknown> | null }>,
+) {
+  return [...events]
+    .filter((event) => {
+      const phase = (event.phase || "").toLowerCase();
+      return phase === "allocation.admission" || phase === "allocation.refusal";
+    })
+    .sort((left, right) => left.sequence - right.sequence)
+    .at(-1);
+}
+
 function allocationFactFromAdmission(
   detail: Record<string, unknown> | null | undefined,
 ): string | null {
-  const codes = Array.isArray(detail?.reasonCodes)
-    ? detail.reasonCodes.filter((code): code is string => typeof code === "string")
-    : [];
-  if (codes.includes("RESOURCE_CONTINUITY_ADMITTED")) return "Proposition admise";
-  if (codes.includes("RESOURCE_CONTINUITY_HOLD")) {
-    return "Maintien de la ressource déjà admise, sans nouvelle proposition";
-  }
-  if (codes.includes("RESOURCE_CONTINUITY_DEFAULT")) {
-    return "Ressource initiale, aucune proposition de changement";
-  }
-  const proposed = detailString(detail, "proposedModel");
-  if (!proposed) return "Aucune proposition de changement enregistrée";
-  return null;
+  const fact = detailString(detail, "allocationFact");
+  if (!fact || !ALLOCATION_FACT_VALUES.has(fact) || fact === ALLOCATION_FACT.undocumented) return null;
+  return fact;
 }

 function stepState(status: string | null | undefined): ActivityPresentationStep["state"] {
@@ -983,6 +1029,136 @@ function operationStepTitle(event: ActivityLabelInput & { summary?: string | nul
   return known || "Opération";
 }

+const ACTION_BY_OPERATION: Record<string, string> = {
+  read_git_file: "Lecture",
+  read_project_document_revision: "Consultation",
+  read_project_contract: "Consultation",
+  read_subject_knowledge: "Consultation",
+  compare_document_proposal: "Comparaison",
+  list_project_git_sources: "Identification",
+  list_project_contracts: "Identification",
+  list_git_directory: "Identification",
+  public_web_search: "Recherche",
+  search_project_resources: "Recherche",
+  search_public_web: "Recherche",
+};
+
+type SourceFact = {
+  name: string | null;
+  path: string | null;
+  coverage: string;
+  kind: string;
+  operation: string | null;
+};
+
+function gitObjectPath(ref: string): string | null {
+  if (!/^git-file:/i.test(ref) && !/^git-pdf:/i.test(ref)) return null;
+  const parts = ref.split(":");
+  if (parts.length < 3) return null;
+  const pathAndVersion = parts.slice(2).join(":");
+  const at = pathAndVersion.lastIndexOf("@");
+  const path = (at > 0 ? pathAndVersion.slice(0, at) : pathAndVersion).trim();
+  if (!path || path.includes("..") || path.startsWith("/")) return null;
+  return path;
+}
+
+function sourceFactFrom(event: ActivityLabelInput): SourceFact {
+  const ref = (event.sourceRef || detailString(event.detail, "ref") || "").trim();
+  const path = gitObjectPath(ref);
+  const rawTitle = detailString(event.detail, "title");
+  const title = rawTitle && !looksTechnical(rawTitle) ? rawTitle : null;
+  const basename = path ? path.split("/").filter(Boolean).pop() || path : null;
+  return {
+    name: title || basename,
+    path,
+    coverage: (detailString(event.detail, "coverage") || event.status || "OBSERVED").toUpperCase(),
+    kind: (kindFromDetail(event.detail) || "").toUpperCase(),
+    operation: detailString(event.detail, "operation"),
+  };
+}
+
+function actionVerb(operation: string | null, kind: string | null): string {
+  if (operation && ACTION_BY_OPERATION[operation]) return ACTION_BY_OPERATION[operation];
+  const normalized = (kind || "").toUpperCase();
+  if (normalized === "WEB") return "Recherche";
+  if (normalized === "D4" || normalized === "DOCUMENT" || normalized === "HISTORY" || normalized === "DECISION") {
+    return "Consultation";
+  }
+  if (normalized === "GIT") return "Lecture";
+  return "Opération";
+}
+
+function inaccessibleCoverage(coverage: string): boolean {
+  return coverage === "DENIED" || coverage === "FAILED";
+}
+
+function fitObject(value: string): string {
+  const clean = value.replace(/\s+/g, " ").trim();
+  if (clean.length <= 90) return clean;
+  return `${clean.slice(0, 87).trimEnd()}…`;
+}
+
+function sourceDetailTitle(fact: SourceFact): string {
+  const body = fact.path || fact.name || "Source";
+  const kind =
+    fact.kind === "GIT" ? "Git" : fact.kind === "WEB" ? "Web" : fact.kind === "D4" ? "Document" : null;
+  return kind ? `${kind} — ${body}` : body;
+}
+
+function ambiguousSourceNames(facts: SourceFact[]): Set<string> {
+  const pathsByName = new Map<string, Set<string>>();
+  for (const fact of facts) {
+    if (!fact.name || !fact.path || fact.path === fact.name) continue;
+    const paths = pathsByName.get(fact.name) ?? new Set<string>();
+    paths.add(fact.path);
+    pathsByName.set(fact.name, paths);
+  }
+  return new Set(
+    [...pathsByName.entries()].filter(([, paths]) => paths.size > 1).map(([name]) => name),
+  );
+}
+
+function collapsedSourceTitle(
+  operation: string | null,
+  facts: SourceFact[],
+  ambiguous: Set<string>,
+): string | null {
+  if (facts.length === 0) return null;
+  const verb = actionVerb(operation, facts.find((fact) => fact.kind)?.kind ?? null);
+  const named = facts
+    .map((fact) => {
+      const text =
+        fact.name && ambiguous.has(fact.name) && fact.path && fact.path !== fact.name ? fact.path : fact.name;
+      return text ? { text, blocked: inaccessibleCoverage(fact.coverage) } : null;
+    })
+    .filter((item): item is { text: string; blocked: boolean } => Boolean(item));
+  if (named.length === 0) return null;
+  const open = named.filter((item) => !item.blocked);
+  const blocked = named.filter((item) => item.blocked);
+  if (open.length === 0) {
+    return blocked.length === 1
+      ? `${verb} inaccessible — ${fitObject(blocked[0]!.text)}`
+      : `${verb} inaccessible — ${blocked.length} sources`;
+  }
+  if (blocked.length === 0 && open.length === 1) return `${verb} — ${fitObject(open[0]!.text)}`;
+  if (blocked.length === 0 && open.length === 2) {
+    return `${verb} — ${fitObject(open[0]!.text)}, ${fitObject(open[1]!.text)}`;
+  }
+  if (blocked.length === 0) return `${verb} — ${fitObject(open[0]!.text)} et ${open.length - 1} autres`;
+  return `${verb} — ${fitObject(open[0]!.text)} ; ${blocked.length} inaccessible${blocked.length > 1 ? "s" : ""}`;
+}
+
+function toolLessPresentation(objective: string, attested: string | null): { title: string; description: string } {
+  const full = objective.replace(/\s+/g, " ").trim();
+  const short = attested && attested !== full && !isGenericOrientationSummary(attested) ? attested : null;
+  const title = short || (full.length <= 80 ? full : "Travail cognitif");
+  const note = "Travail cognitif sans consultation d'outil";
+  return {
+    title,
+    description: title === full ? note : `${full} — ${note}`,
+  };
+}
+
 /**
  * One presentation for the banner, the chronology and the technical footer.
  * The same sentence is not selected again as title, description and step.
@@ -996,7 +1172,10 @@ export function projectActivityPresentation(input: {
   const events = [...input.events].sort((a, b) => a.sequence - b.sequence);
   const steps: ActivityPresentationStep[] = [];
   const byOperation = new Map<string, ActivityPresentationStep>();
+  const factsByStep = new Map<string, SourceFact[]>();
+  const actionByStep = new Map<string, string>();
   let orientation: string | null = null;
+  let orientationTitle: string | null = null;
   const missionState = new Map<string, string>();

   for (const event of events) {
@@ -1005,7 +1184,12 @@ export function projectActivityPresentation(input: {
     const provisional = event.detail?.provisional === true;
     const objective = detailString(event.detail, "objective");
     if (phase.startsWith("nora.objective")) {
-      if (!provisional && objective && !isGenericOrientationSummary(objective)) orientation = objective;
+      if (!provisional && objective && !isGenericOrientationSummary(objective)) {
+        orientation = objective;
+        const attested =
+          detailString(event.detail, "activityTitle") || detailString(event.detail, "metierTitle");
+        if (attested && !isGenericOrientationSummary(attested)) orientationTitle = attested;
+      }
       continue;
     }
     if (phase.startsWith("nora.mission")) {
@@ -1023,19 +1207,26 @@ export function projectActivityPresentation(input: {
       const purpose = detailString(event.detail, "activityPurpose");
       const shortTitle = detailString(event.detail, "activityTitle");
       const operationTitle = operationStepTitle(event);
+      const tool = detailString(event.detail, "operation");
       if (operationId && byOperation.has(operationId) && phase.startsWith("nora.source.")) {
         const step = byOperation.get(operationId)!;
+        const fact = sourceFactFrom(event);
+        const facts = factsByStep.get(step.key) ?? [];
+        facts.push(fact);
+        factsByStep.set(step.key, facts);
+        if (tool && !actionByStep.has(step.key)) actionByStep.set(step.key, tool);
         step.details.push({
           key: `${operationId}:${event.sequence}`,
-          title: (event.summary || operationTitle).slice(0, 160),
-          coverage: detailString(event.detail, "coverage") || (event.status || "OBSERVED").toUpperCase(),
+          title: sourceDetailTitle(fact),
+          coverage: fact.coverage,
           kind: "SOURCE",
         });
         continue;
       }
       const description = purpose && purpose !== operationTitle && purpose !== shortTitle ? purpose : null;
+      const stepKey = operationId || `${phase}:${event.sequence}`;
       const step: ActivityPresentationStep = {
-        key: operationId || `${phase}:${event.sequence}`,
+        key: stepKey,
         offsetMs: offsetFrom(started, detailString(event.detail, "occurredAt") || event.createdAt),
         state: stepState(event.status),
         title: operationTitle,
@@ -1044,11 +1235,29 @@ export function projectActivityPresentation(input: {
         cognitivePurpose: purpose,
         details: [],
       };
+      if (tool) actionByStep.set(stepKey, tool);
+      if (phase.startsWith("nora.source.")) {
+        const fact = sourceFactFrom(event);
+        factsByStep.set(stepKey, [fact]);
+        step.details.push({
+          key: `${stepKey}:${event.sequence}`,
+          title: sourceDetailTitle(fact),
+          coverage: fact.coverage,
+          kind: "SOURCE",
+        });
+      }
       steps.push(step);
       if (operationId) byOperation.set(operationId, step);
     }
   }

+  const ambiguous = ambiguousSourceNames([...factsByStep.values()].flat());
+  for (const step of steps) {
+    const facts = factsByStep.get(step.key) ?? [];
+    const contextual = collapsedSourceTitle(actionByStep.get(step.key) ?? null, facts, ambiguous);
+    if (contextual) step.title = contextual;
+  }
+
   const current = [...steps].reverse().find((step) => step.state === "current")
     ?? (!input.active ? [...steps].reverse().find((step) => step.cognitivePurpose || step.cognitiveTitle) : undefined);
   const latestOperation = [...steps].reverse().find((step) => !step.key.startsWith("mission"));
@@ -1080,13 +1289,14 @@ export function projectActivityPresentation(input: {
   }

   if (steps.length === 0 && orientation) {
+    const presented = toolLessPresentation(orientation, orientationTitle);
     steps.push({
       key: "cognitive-without-tools",
       offsetMs: null,
       state: input.active ? "current" : "done",
-      title: orientation.slice(0, 160),
-      description: "Travail cognitif sans consultation d'outil",
-      cognitiveTitle: null,
+      title: presented.title,
+      description: presented.description,
+      cognitiveTitle: orientationTitle,
       cognitivePurpose: orientation,
       details: [],
     });
@@ -1126,15 +1336,17 @@ export function projectActivityPresentation(input: {
   if (inaccessible > 0) factBits.push(`${inaccessible} inaccessible${inaccessible > 1 ? "s" : ""}`);
   if (missions > 0) factBits.push(`${missions} mission${missions > 1 ? "s" : ""} en cours`);

-  const admission = [...events].reverse().find((event) => (event.phase || "").toLowerCase() === "allocation.admission");
-  const resources = admission
+  const allocation = latestCorrelatedAllocation(events);
+  const proposedEffort = detailString(allocation?.detail, "proposedEffort");
+  const resources = allocation
     ? {
-        proposedModel: detailString(admission.detail, "proposedModel"),
-        admittedModel: detailString(admission.detail, "admittedModel"),
-        requestedModel: detailString(admission.detail, "modelRequested"),
-        appliedModel: detailString(admission.detail, "modelApplied"),
-        effortLabel: EFFORT_LABEL[(detailString(admission.detail, "admittedEffort") || "").toLowerCase()] || null,
-        allocationFact: allocationFactFromAdmission(admission.detail),
+        proposedModel: detailString(allocation.detail, "proposedModel"),
+        admittedModel: detailString(allocation.detail, "admittedModel"),
+        requestedModel: detailString(allocation.detail, "modelRequested"),
+        appliedModel: detailString(allocation.detail, "modelApplied"),
+        effortLabel: EFFORT_LABEL[(detailString(allocation.detail, "admittedEffort") || "").toLowerCase()] || null,
+        proposedEffortLabel: EFFORT_LABEL[(proposedEffort || "").toLowerCase()] || null,
+        allocationFact: allocationFactFromAdmission(allocation.detail) ?? ALLOCATION_FACT.undocumented,
       }
     : null;

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
index 5c57fc9cf..cfb8e9640 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
@@ -3,6 +3,7 @@ import { db } from "@/db/client";
 import { conversationTurnCommands, conversations, noraActivityEvents, projects } from "@/db/schema";
 import { StudioError } from "@/lib/http-errors";
 import { newId } from "@/lib/ids";
+import { publicAllocationFact } from "./activity-labels";

 export type ActivityNature = "ANNOUNCED" | "OBSERVED" | "COMPLETED" | "UNCERTAIN";
 export type ActivityStatus = "RUNNING" | "COMPLETED" | "FAILED" | "LIMITED" | "UNKNOWN";
@@ -280,6 +281,8 @@ export function projectPublicActivityDetail(raw: Record<string, unknown>): Recor
     else if (typeof value === "number" && Number.isFinite(value)) detail[key] = value;
     else if (typeof value === "boolean") detail[key] = value;
   }
+  const allocationFact = publicAllocationFact(raw);
+  if (allocationFact) detail.allocationFact = allocationFact;
   return detail;
 }

diff --git a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
index 33324167a..79f964497 100644
--- a/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
@@ -1,4 +1,7 @@
+import { createElement } from "react";
+import { renderToStaticMarkup } from "react-dom/server";
 import { describe, expect, it } from "vitest";
+import { ActivityChronology } from "@/components/figma/NoraLiveActivity";
 import {
   buildActivityGroups,
   projectNoraActivityBadge,
@@ -13,7 +16,9 @@ import {
   publicQualificationGoal,
   projectMissionHeadline,
   resolveActivityDisplayHeadline,
+  ALLOCATION_FACT,
 } from "@/domains/conversation/activity-labels";
+import { projectPublicActivityDetail } from "@/domains/conversation/activity-projection";

 describe("activity-labels functional completion", () => {
   it("contextualizes WEB discovery without claiming consultation", () => {
@@ -672,43 +677,177 @@ describe("projectNoraActivityBadge", () => {
   });
 });

+function presentPublic(
+  events: Array<{
+    sequence: number;
+    phase: string;
+    nature?: string;
+    status?: string;
+    summary?: string;
+    sourceRef?: string;
+    detail?: Record<string, unknown>;
+  }>,
+) {
+  return projectActivityPresentation({
+    active: false,
+    events: events.map((event) => ({
+      ...event,
+      detail: projectPublicActivityDetail(event.detail ?? {}),
+    })),
+  });
+}
+
 describe("cognitive allocation facts and tool-less work", () => {
   it("states that a default admission is not a qualified hold", () => {
-    const view = projectActivityPresentation({
-      active: false,
-      events: [
-        {
-          sequence: 1,
-          phase: "allocation.admission",
-          nature: "OBSERVED",
-          status: "COMPLETED",
-          detail: {
-            admittedModel: "gpt-6-luna",
-            admittedEffort: "medium",
-            reasonCodes: ["RESOURCE_CONTINUITY_DEFAULT"],
-          },
+    const view = presentPublic([
+      {
+        sequence: 1,
+        phase: "allocation.admission",
+        nature: "OBSERVED",
+        status: "COMPLETED",
+        detail: {
+          admittedModel: "gpt-6-luna",
+          admittedEffort: "medium",
+          reasonCodes: ["RESOURCE_CONTINUITY_DEFAULT", "COG_POLICY_VERSION_v0.2"],
         },
-      ],
-    });
-    expect(view.resources?.allocationFact).toBe(
-      "Ressource initiale, aucune proposition de changement",
-    );
+      },
+    ]);
+    expect(view.resources?.allocationFact).toBe(ALLOCATION_FACT.initial);
   });

   it("states a hold of the already admitted resource", () => {
+    const view = presentPublic([
+      {
+        sequence: 1,
+        phase: "allocation.admission",
+        nature: "OBSERVED",
+        status: "COMPLETED",
+        detail: { admittedModel: "gpt-6-luna", reasonCodes: ["RESOURCE_CONTINUITY_HOLD"] },
+      },
+    ]);
+    expect(view.resources?.allocationFact).toBe(ALLOCATION_FACT.hold);
+  });
+
+  it("states an admitted effort-only proposal and a refused proposal", () => {
+    const effort = presentPublic([
+      {
+        sequence: 1,
+        phase: "allocation.admission",
+        detail: {
+          proposedEffort: "high",
+          admittedModel: "gpt-6-luna",
+          admittedEffort: "high",
+          reasonCodes: ["RESOURCE_CONTINUITY_ADMITTED", "RESOURCE_CONTINUITY_EFFORT_CHANGE"],
+        },
+      },
+    ]);
+    expect(effort.resources?.allocationFact).toBe(ALLOCATION_FACT.effort);
+    expect(effort.resources?.proposedEffortLabel).toBe("élevé");
+    const refused = presentPublic([
+      {
+        sequence: 1,
+        phase: "allocation.admission",
+        detail: { reasonCodes: ["RESOURCE_CONTINUITY_HOLD_AFTER_REFUSAL"] },
+      },
+    ]);
+    expect(refused.resources?.allocationFact).toBe(ALLOCATION_FACT.refusedHeld);
+  });
+
+  it("does not attach another proposal to the admission being shown", () => {
+    const laterProposal = presentPublic([
+      {
+        sequence: 1,
+        phase: "allocation.admission",
+        detail: {
+          proposedEffort: "low",
+          admittedModel: "gpt-6-luna",
+          admittedEffort: "low",
+          reasonCodes: ["RESOURCE_CONTINUITY_ADMITTED", "RESOURCE_CONTINUITY_EFFORT_CHANGE"],
+          workId: "cgw_a",
+        },
+      },
+      {
+        sequence: 2,
+        phase: "allocation.proposal",
+        detail: { proposedEffort: "high", workId: "cgw_a" },
+      },
+    ]);
+    expect(laterProposal.resources?.proposedEffortLabel).toBe("faible");
+    expect(laterProposal.resources?.allocationFact).toBe(ALLOCATION_FACT.effort);
+
+    const freshAdmission = presentPublic([
+      {
+        sequence: 1,
+        phase: "allocation.admission",
+        detail: {
+          proposedEffort: "high",
+          admittedEffort: "high",
+          reasonCodes: ["RESOURCE_CONTINUITY_ADMITTED", "RESOURCE_CONTINUITY_EFFORT_CHANGE"],
+        },
+      },
+      {
+        sequence: 2,
+        phase: "allocation.proposal",
+        detail: { proposedEffort: "high" },
+      },
+      {
+        sequence: 3,
+        phase: "allocation.admission",
+        detail: {
+          admittedModel: "gpt-6-luna",
+          admittedEffort: "medium",
+          reasonCodes: ["RESOURCE_CONTINUITY_DEFAULT"],
+        },
+      },
+    ]);
+    expect(freshAdmission.resources?.proposedEffortLabel).toBeNull();
+    expect(freshAdmission.resources?.allocationFact).toBe(ALLOCATION_FACT.initial);
+    expect(freshAdmission.resources?.effortLabel).toBe("moyen");
+
+    const refused = presentPublic([
+      {
+        sequence: 1,
+        phase: "allocation.admission",
+        detail: {
+          proposedEffort: "low",
+          admittedEffort: "low",
+          reasonCodes: ["RESOURCE_CONTINUITY_HOLD"],
+        },
+      },
+      {
+        sequence: 2,
+        phase: "allocation.refusal",
+        detail: {
+          proposedEffort: "max",
+          reasonCodes: ["RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION"],
+        },
+      },
+    ]);
+    expect(refused.resources?.allocationFact).toBe(ALLOCATION_FACT.refused);
+    expect(refused.resources?.proposedEffortLabel).toBe("maximal");
+    expect(refused.resources?.effortLabel).toBeNull();
+  });
+
+  it("does not publish raw reason codes or an unauthorized allocation sentence", () => {
+    const forged = projectPublicActivityDetail({
+      allocationFact: "Nora a validé la suffisance cognitive",
+      reasonCodes: "RESOURCE_CONTINUITY_DEFAULT",
+      ownerToken: "secret-token",
+    });
+    expect(forged.allocationFact).toBeUndefined();
+    expect(forged.reasonCodes).toBeUndefined();
+    expect(forged.ownerToken).toBeUndefined();
     const view = projectActivityPresentation({
       active: false,
       events: [
         {
           sequence: 1,
           phase: "allocation.admission",
-          nature: "OBSERVED",
-          status: "COMPLETED",
-          detail: { admittedModel: "gpt-6-luna", reasonCodes: ["RESOURCE_CONTINUITY_HOLD"] },
+          detail: forged,
         },
       ],
     });
-    expect(view.resources?.allocationFact).toMatch(/sans nouvelle proposition/);
+    expect(view.resources?.allocationFact).toBe(ALLOCATION_FACT.undocumented);
   });

   it("shows one attested cognitive step when no tool was consulted", () => {
@@ -728,4 +867,182 @@ describe("cognitive allocation facts and tool-less work", () => {
     expect(view.steps[0]?.description).toBe("Travail cognitif sans consultation d'outil");
     expect(view.steps[0]?.title).toMatch(/architecture/);
   });
+
+  it("keeps a long cognitive objective intact behind a neutral title", () => {
+    const objective =
+      "Challenger l'architecture existante de synchronisation, comparer les approches possibles et recommander une trajectoire tenable pour la suite du projet.";
+    const view = presentPublic([
+      {
+        sequence: 1,
+        phase: "nora.objective",
+        status: "COMPLETED",
+        detail: { objective, provisional: false },
+      },
+    ]);
+    expect(objective.length).toBeGreaterThan(80);
+    expect(view.steps[0]?.title).toBe("Travail cognitif");
+    expect(view.steps[0]?.description).toContain(objective);
+    expect(view.steps[0]?.description).toContain("Travail cognitif sans consultation d'outil");
+    expect(view.steps[0]?.title).not.toBe(objective.slice(0, 160));
+  });
+
+  it("uses an attested short title when the objective is long", () => {
+    const view = presentPublic([
+      {
+        sequence: 1,
+        phase: "nora.objective",
+        status: "COMPLETED",
+        detail: {
+          objective: "x".repeat(120),
+          activityTitle: "Recommandation architecturale",
+          provisional: false,
+        },
+      },
+    ]);
+    expect(view.steps[0]?.title).toBe("Recommandation architecturale");
+    expect(view.steps[0]?.description).toContain("x".repeat(120));
+  });
+});
+
+describe("contextual operation titles", () => {
+  const read = (sequence: number, operationId: string, title: string, path: string, coverage = "CONSULTED") => ({
+    sequence,
+    phase: "nora.source.git",
+    status: coverage === "DENIED" ? "FAILED" : "COMPLETED",
+    sourceRef: `git-file:arepo_x:${path}@main`,
+    summary: `Consultation Git — ${title}`,
+    detail: {
+      operation: "read_git_file",
+      operationId,
+      title,
+      ref: `git-file:arepo_x:${path}@main`,
+      coverage,
+      kind: "GIT",
+      activityPurpose: "Comprendre le fichier",
+    },
+  });
+
+  it("names a git read from the structured file, including when the source arrives after engagement", () => {
+    const view = presentPublic([
+      {
+        sequence: 1,
+        phase: "nora.operation.engaged",
+        status: "RUNNING",
+        detail: {
+          operation: "read_git_file",
+          operationId: "op-readme",
+          activityPurpose: "Comprendre les usages déclarés",
+        },
+      },
+      read(2, "op-readme", "README.md", "README.md"),
+    ]);
+    expect(view.steps).toHaveLength(1);
+    expect(view.steps[0]?.key).toBe("op-readme");
+    expect(view.steps[0]?.title).toBe("Lecture — README.md");
+    expect(view.steps[0]?.description).toMatch(/usages/);
+    expect(view.steps[0]?.details[0]?.title).toBe("Git — README.md");
+  });
+
+  it("summarizes several sources and keeps an unknown read generic", () => {
+    const many = presentPublic([
+      read(1, "op", "README.md", "README.md"),
+      read(2, "op", "package.json", "package.json"),
+      read(3, "op", "cli.js", "src/cli.js"),
+    ]);
+    expect(many.steps[0]?.title).toBe("Lecture — README.md et 2 autres");
+    expect(many.steps[0]?.details).toHaveLength(3);
+    const unknown = presentPublic([
+      {
+        sequence: 1,
+        phase: "nora.operation.engaged",
+        status: "RUNNING",
+        detail: { operation: "read_git_file", operationId: "op-unknown" },
+      },
+    ]);
+    expect(unknown.steps[0]?.title).toBe("Lecture d'un fichier");
+  });
+
+  it("does not present an inaccessible source as consulted and disambiguates homonyms", () => {
+    const denied = presentPublic([read(1, "op-denied", "package-lock.json", "package-lock.json", "DENIED")]);
+    expect(denied.steps[0]?.title).toBe("Lecture inaccessible — package-lock.json");
+    expect(denied.steps[0]?.title).not.toMatch(/consult/);
+    const twins = presentPublic([
+      read(1, "op-a", "index.ts", "src/a/index.ts"),
+      read(2, "op-b", "index.ts", "src/b/index.ts"),
+    ]);
+    expect(twins.steps.map((step) => step.title)).toEqual([
+      "Lecture — src/a/index.ts",
+      "Lecture — src/b/index.ts",
+    ]);
+  });
+
+  it("names a document, a web search, and truncates a long object without losing it", () => {
+    const long = `${"Analyse ".repeat(20)}v2`;
+    const view = presentPublic([
+      {
+        sequence: 1,
+        phase: "nora.source.d4",
+        status: "COMPLETED",
+        detail: {
+          operation: "read_project_document_revision",
+          operationId: "op-doc",
+          title: "Analyse d'impact v2",
+          ref: "document:doc_1/revision:drev_1",
+          coverage: "CONSULTED",
+          kind: "D4",
+        },
+      },
+      {
+        sequence: 2,
+        phase: "nora.source.web",
+        status: "COMPLETED",
+        detail: {
+          operation: "public_web_search",
+          operationId: "op-web",
+          title: "Tarif public",
+          coverage: "DISCOVERED",
+          kind: "WEB",
+        },
+      },
+      {
+        sequence: 3,
+        phase: "nora.source.d4",
+        status: "COMPLETED",
+        detail: {
+          operation: "read_project_document_revision",
+          operationId: "op-long",
+          title: long,
+          coverage: "CONSULTED",
+          kind: "D4",
+        },
+      },
+    ]);
+    expect(view.steps[0]?.title).toBe("Consultation — Analyse d'impact v2");
+    expect(view.steps[1]?.title).toBe("Recherche — Tarif public");
+    expect(view.steps[2]?.title.endsWith("…")).toBe(true);
+    expect(view.steps[2]?.title.length).toBeLessThan(long.length);
+    expect(view.steps[2]?.details[0]?.title).toContain(long);
+  });
+
+  it("renders the collapsed contextual title through the chronology component", () => {
+    const view = presentPublic([read(2, "op-readme", "README.md", "README.md")]);
+    const html = renderToStaticMarkup(
+      createElement(ActivityChronology, {
+        events: [
+          {
+            sequence: 2,
+            phase: "nora.source.git",
+            nature: "OBSERVED",
+            status: "COMPLETED",
+            summary: "Consultation Git — README.md",
+            detail: projectPublicActivityDetail(read(2, "op-readme", "README.md", "README.md").detail),
+          },
+        ],
+      }),
+    );
+    expect(view.steps[0]?.title).toBe("Lecture — README.md");
+    expect(html).toContain("Lecture — README.md");
+    expect(html).toContain("aria-expanded=\"false\"");
+    expect(html).not.toContain("Git — README.md");
+  });
 });
```
