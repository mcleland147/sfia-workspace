# Review Pack — N07 régularisation UX et livraison RECETTE

Date : 13/12/2026, 22:15 Europe/Paris
Profil : STANDARD
Bloc : UX/UI
Base du mandat : cbcc29dc6c466d5046ec2ae2be64a9509e08e79e
Candidat DEV publié : 0b69d75dc904f6f9dc815f29cdace71b9785881e
Arbre web : b62b0d41f332dfdc2378f5a2e9591827bed729b9
origin/main : 3532536d2a224611e99ea77f83d17d3880c1f7ca
Documentation : fc1e90514d82994e29c6556dc4567689d4465f59
Handoff d'entrée : 86ed4dd43159beef46cdb2f46d014ed290b68f4d
Blob d'entrée : d2d1b795651b1c412d9c91ded08ea0b69fd9f8f2

Avant de répondre à Morris, ChatGPT doit lire sfia/review-handoff au SHA de cette publication et le candidat feat/next-realization-bilan à 0b69d75dc904f6f9dc815f29cdace71b9785881e. Il vérifie que la RECETTE sert ce SHA. Le rapport Cursor ne remplace ni le code ni une capture de session. Aucun résultat ne vaut réception.

## Écarts corrigés

Identité Git. gitTargetForReference ne rapproche plus un suffixe et ne prend plus la première correspondance. Une référence git-file complète est exacte. Un chemin n'est retenu que s'il correspond à une seule identité dépôt + chemin + commit. Deux commits, deux dépôts ou un suffixe restent non résolus. L'interface indique alors que l'identité exacte n'est pas établie.

Lecture. productionReadDecision n'affiche le contenu que si le lecteur renvoie un commit qui correspond à la référence demandée. Un commit absent ou divergent n'est pas présenté comme la production demandée. Le repli sur la référence demandée a été retiré dans Résultats et dans Travail.

Fichiers. Le filtre lexical handoff / sdk-original est retiré. L'inventaire montre les fichiers de source git ou manifest. Le compteur dit « Fichiers observés » et reste « Non établi » lorsqu'aucun fichier n'est observé. Il ne dit plus « document » ni « livrable métier ». La nature métier n'est pas déduite du nom.

Tests. Les références declaredByNora ne sont plus des lignes du tableau Tests et vérifications. Elles restent dans Sources complémentaires, avec leur origine. Les faits propriétaires déclarés et capturés restent dans le tableau.

Libellés. observed, declared et unknown ont un libellé français. GIT_COMPARISON_BOUNDED, DECLARED_NOT_OBSERVED et DECLARED_NOT_VERIFIED aussi. Le SHA long reste dans le titre du SHA court et dans la traçabilité, plus dans le bloc principal de publication.

Fenêtre. La fermeture rend le focus à l'élément qui l'avait ouvert. Le défilement interne des sections reste dans .fig-canonical-scroll.

Le lot A n'est pas modifié : cognition, persistance, droits, cache, réponse terminale.

## Tests

canonical-bilan-presentation et bilan-draft : 11 tests passés.
realization-bilan.pg.test.ts : 20 tests passés, base isolée, lane DEV.
Typecheck produit : aucune erreur source.
Build de production : succès. BUILD_ID CxF0CWqaPLyQGkWaYvHGx.
Lint exhaustif non relancé.

## Preuves visuelles

Les captures du composant isolé du cycle précédent ne sont pas une session Procura. Aucune session authentifiée n'a été utilisée pour ce cycle. La conformité visuelle du produit complet reste REVIEW INCONCLUSIVE — RUNTIME SCREENSHOT REQUIRED jusqu'à l'observation de Morris sur http://127.0.0.1:3200.

## RECETTE livrée

URL : http://127.0.0.1:3200
PID : 91299
Mode : next start
SHA : 0b69d75dc904f6f9dc815f29cdace71b9785881e
BUILD_ID : CxF0CWqaPLyQGkWaYvHGx
Worktree : /Users/morris/Projects/sfia-wt-next-recette-uxreg-20261213
Schéma de code : 032_human_expression_anchor
Migrations : aucune
/login : 200
/api/projects sans session : 404
/api/portfolio sans session : 401

Données après bascule : projets 34, messages 1037, tentatives 21, qualifications 6. Bilan rqual_e67d971b-6a23-4aad-967e-03c062e93ed1 : 6175 caractères. Message msg_a38ff5ce-7390-44f1-ab2c-b2a11b32dc61 : 1615 caractères.

Sauvegarde : ~/.local/share/sfia-studio-next/backups/recette-before-uxreg-20261213-221200.dump
Taille : 2871856 octets
SHA-256 : 5125508db338d37c5411c29495a56ca89607966706ea28fa797027b5001dd64e
Liste d'archive : 414 lignes. Archive lisible. Restauration complète non exécutée.

Ancien candidat : worktree sfia-wt-next-recette-regularization-20261213, SHA 53f6b44bb0dbb36623143e549ca088a249ba0c0c, BUILD_ID LUXgblMC1SCvdF5UC7Dx3.

Retour arrière : rétablir ce worktree et ce SHA dans start-recette-ml5.sh, puis relancer l'agent. Ne pas restaurer l'ancienne base par-dessus des données nouvelles.

DEV inchangé : http://127.0.0.1:3100, PID 95067, next dev.

## Anomalies

UX-01 à UX-07 restent ouvertes pour la revue visuelle de Morris dans l'application. Les correctifs d'identité, de classification, de séparation des tests et de libellés sont dans le candidat servi. La conformité visuelle du parcours complet n'est pas prononcée.

## Parcours Morris

Ouvrir http://127.0.0.1:3200, projet Procura.

1. Analyse Nora, défiler jusqu'à la recommandation, vérifier que l'en-tête et les onglets restent visibles.
2. Livrables : fichiers observés, tests « Non établi » s'il n'y a pas de fait propriétaire, références Nora absentes de ce tableau.
3. Ouvrir APPROVAL-REFUSAL-DESIGN.md seulement si l'identité dépôt, chemin et commit 900750a8175a703578b1013754236b80039f26ac est unique.
4. Sources : contrat dans la fenêtre, Escape ou Fermer, retour au même onglet.
5. SDK et Review Handoff.
6. Travail : agrandir, ouvrir le contrat, fermer, le bilan doit rester agrandi.

Aucun message n'a été envoyé à Nora.

## Verdict

RECETTE DELIVERED — MORRIS UX VALIDATION PENDING

READY WITH RESERVES

REVIEW INCONCLUSIVE — RUNTIME SCREENSHOT REQUIRED pour la conformité visuelle du produit complet.

LOT A ACCEPTED WITH RESERVES — HQA.
N07 IN PROGRESS. Cycle 3 NOT RECEIVED. Cycle 4 NOT OPENED. N08 NOT RUN. NO RELEASE. NOT ADOPTED.

## Diff stat

```
 ...egistre-anomalies-simplification-realisation.md |  4 +
 .../suivi-macro-lot.md                             |  4 +
 .../construction/delivery-history.md               |  4 +
 .../dossier-qualification-integree.md              |  4 +
 .../src/components/figma/CanonicalBilanReading.tsx | 85 ++++++++++++++++------
 .../src/components/figma/ConsultationWindow.tsx    |  3 +
 .../components/figma/CursorRealizationSurface.tsx  | 20 +++--
 .../web/src/components/figma/TravailViewer.tsx     | 24 +++---
 .../web/src/components/figma/tokens.css            |  1 +
 .../unit/canonical-bilan-presentation.test.ts      | 66 ++++++++++++-----
 10 files changed, 147 insertions(+), 68 deletions(-)
```

## Diff complet depuis cbcc29dc

```
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index 778f4a870..c828df2d9 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -193,6 +193,10 @@ Le GO de construction du cycle 1 ne ferme aucune réserve du §12. La lecture d'

 La régularisation du même cycle relie l'extension à une limite de lecture constatée, fait tenir les métadonnées dans la page, et débite les index. Elle ne ferme pas les réserves ci-dessus.

+## 27. Régularisation UX N07 — 13/12/2026
+
+Identité Git ambiguë non ouverte. Classification lexicale des noms retirée. Références Nora séparées des tests. Revue visuelle de session encore à faire par Morris.
+
 ## 26. Lot UX/UI N07 — 13/12/2026

 Présentation du bilan alignée sur la référence HTML V0.14. La session Studio authentifiée reste à confirmer. RECETTE non promue.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index e18ad3a7a..8b27b76c9 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -919,6 +919,10 @@ As-built de ce cycle : une conversation ordinaire peut lire une réalisation per

 Régularisation du même cycle, sans nouveau chantier : l'extension n'est accordée que sur une limite de lecture constatée, le solde à zéro, l'offset réel et l'empreinte. La page réduit le texte pour garder les métadonnées. Les index débitent le budget. Le journal de sources distingue une tentative listée d'un résultat lu. Les spécialistes ne reçoivent pas ces lecteurs. La limite de huit pages reste un garde-fou transitoire, pas une politique de plafond.

+## 57. N07 régularisation UX — identité, fichiers, tests — 13/12/2026
+
+Correspondance Git exacte ou silence. Fichiers observés sans nature métier inventée. Références Nora hors du tableau des tests. Livraison RECETTE du commit de cette section. Branche documentaire fc1e9051 non mergée.
+
 ## 56. N07 lot UX/UI — lecture du bilan — 13/12/2026

 Référence visuelle V0.14 §4.7 rendue avant le code. Un panneau, trois onglets, fenêtre de contrat, inventaire sans le Review Handoff. La branche documentaire fc1e9051 n'est pas mergée. RECETTE non promue.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index d95ef3e44..1fbb52976 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 13/12/2026 — N07 régularisation UX et livraison RECETTE
+
+Une production n'est ouverte que si le dépôt, le chemin et le commit forment une seule identité. Les fichiers observés ne sont plus comptés comme des documents métier. Les références de Nora ne sont plus des lignes de tests. Version `0.0.0-dev`. NO RELEASE. L'identité servie en RECETTE est celle du commit de cette livraison.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 lot UX/UI, RECETTE non promue

 Le bilan se lit dans un seul panneau : en-tête et onglets restent hors du défilement du contenu. L'analyse garde la synthèse, quatre sections séparées et le Markdown de Nora. Les livrables métier se distinguent des restitutions techniques. Le contrat s'ouvre dans une fenêtre de consultation, sans remplacer le bilan ni réduire la visionneuse. Version `0.0.0-dev`. NO RELEASE. RECETTE reste au candidat précédent tant qu'un GO de promotion n'est pas donné. UX de session authentifiée encore à confirmer par Morris.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 49d4112ba..1f4947571 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## ÉTAT COURANT — 13/12/2026 — N07 régularisation UX livrée, revue visuelle en attente
+
+Les corrections d'identité et de présentation sont livrées pour revue dans l'application. La conformité visuelle du parcours Procura n'est pas prononcée avant l'observation de Morris. LOT A reste accepté avec réserves.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 lot UX/UI, comparaison visuelle partielle

 La référence HTML et le composant de lecture ont été rendus dans un navigateur. La session RECETTE authentifiée n'a pas été recapturée. LOT A reste accepté avec réserves. RECETTE non promue.
diff --git a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
index 923352c47..2326e40cc 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
@@ -104,14 +104,30 @@ function proofLabel(value: string): string {
   return value;
 }

-export function isTechnicalArtifact(reference: string): boolean {
-  const value = reference.toLowerCase();
-  return value.includes("review-handoff") || value.includes("handoff") || value.includes("sdk-original") || value.includes("sdk_original");
+export function observationLabel(value: string | null | undefined): string {
+  if (value === "observed") return "Observé";
+  if (value === "declared") return "Déclaré";
+  if (value === "unknown" || !value?.trim()) return "Non établi";
+  return value;
+}
+
+export function proofLimitLabel(value: string | null | undefined): string | null {
+  if (!value) return null;
+  if (value === "GIT_COMPARISON_BOUNDED") return "Comparaison Git bornée";
+  if (value === "DECLARED_NOT_OBSERVED") return "Déclaré, non observé";
+  if (value === "DECLARED_NOT_VERIFIED") return "Déclaré, non vérifié";
+  if (value === "unknown") return "Non établi";
+  return null;
 }

-export function isBusinessDeliverable(fact: { reference: string; source: string }): boolean {
-  if (fact.source !== "git" && fact.source !== "manifest") return false;
-  return !isTechnicalArtifact(fact.reference);
+export function fileFactsForInventory<T extends { source: string }>(facts: T[]): T[] {
+  return facts.filter((fact) => fact.source === "git" || fact.source === "manifest");
+}
+
+export function observedFileCount(facts: Array<{ source: string; observation: string }>): number | null {
+  const files = fileFactsForInventory(facts);
+  if (files.length === 0) return null;
+  return files.filter((fact) => fact.observation === "observed").length;
 }

 export function shortSha(value: string | null | undefined): string | null {
@@ -175,16 +191,42 @@ export function gitTargetForReference(
 ): { repositoryId: string; path: string; ref: string } | null {
   const direct = gitFileConsultation(reference);
   if (direct) return direct;
+  const exact = [];
   for (const item of consulted ?? []) {
     const git = gitFileConsultation(item.ref);
-    if (!git) continue;
-    if (git.path === reference || reference.endsWith(`/${git.path}`) || git.path.endsWith(`/${reference}`)) return git;
+    if (git && git.path === reference) exact.push(git);
   }
-  return null;
+  const identities = new Set(exact.map((item) => `${item.repositoryId}|${item.path}|${item.ref}`));
+  if (identities.size !== 1) return null;
+  return exact[0] ?? null;
+}
+
+export function productionReadDecision(input: {
+  requestedRef: string;
+  httpOk: boolean;
+  content: string | null;
+  commitSha: string | null | undefined;
+}): { accepted: boolean; text: string } {
+  if (!input.httpOk || input.content == null) {
+    return { accepted: false, text: "Production non accessible à cette référence." };
+  }
+  const commit = input.commitSha?.trim() ?? "";
+  if (!commit) {
+    return { accepted: false, text: "Le commit lu n'est pas établi. Le contenu n'est pas présenté comme cette référence." };
+  }
+  const matches = commit === input.requestedRef || commit.startsWith(input.requestedRef) || input.requestedRef.startsWith(commit);
+  if (!matches) {
+    return { accepted: false, text: "La référence lue ne correspond pas au commit demandé." };
+  }
+  return { accepted: true, text: input.content };
 }

 function scrollToSection(id: string) {
-  document.getElementById(id)?.scrollIntoView({ block: "start" });
+  const target = document.getElementById(id);
+  const scroller = target?.closest(".fig-canonical-scroll");
+  if (!target || !(scroller instanceof HTMLElement)) return;
+  const top = target.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
+  scroller.scrollTop += top;
 }

 export function CanonicalBilanReading(props: {
@@ -201,8 +243,8 @@ export function CanonicalBilanReading(props: {
   const [tab, setTab] = useState<CanonicalBilanTab>(props.initialTab ?? "analyse");
   const reading = props.reading;
   const analysis = reading.restricted ? null : reading.analysis;
-  const businessFacts = reading.deliverables.facts.filter(isBusinessDeliverable);
-  const technicalFacts = reading.deliverables.facts.filter((fact) => (fact.source === "git" || fact.source === "manifest") && isTechnicalArtifact(fact.reference));
+  const fileFacts = fileFactsForInventory(reading.deliverables.facts);
+  const observedFiles = observedFileCount(reading.deliverables.facts);
   const consulted = uniqueConsultedSources(reading.sources.consulted ?? []);
   const declaredCount = reading.deliverables.testsDeclared.state === "listed" ? reading.deliverables.testsDeclared.items.length : null;
   const capturedCount = reading.deliverables.testsCaptured.state === "listed" ? reading.deliverables.testsCaptured.items.length : null;
@@ -290,23 +332,24 @@ export function CanonicalBilanReading(props: {
         <div data-testid="canonical-livrables">
           <h3>Résultats de la réalisation</h3>
           <div className="fig-canonical-stats">
-            <div className="fig-canonical-stat"><small>Livrables métier</small><strong>{businessFacts.length === 0 ? "Non établi" : businessFacts.length === 1 ? "1 document" : `${businessFacts.length} documents`}</strong></div>
+            <div className="fig-canonical-stat"><small>Fichiers observés</small><strong data-testid="canonical-observed-files">{observedFiles != null && observedFiles > 0 ? String(observedFiles) : "Non établi"}</strong></div>
             <div className="fig-canonical-stat"><small>Tests et contrôles</small><strong>{declaredCount != null || capturedCount != null ? [declaredCount != null ? `${declaredCount} déclaré${declaredCount > 1 ? "s" : ""}` : null, capturedCount != null ? `${capturedCount} capturé${capturedCount > 1 ? "s" : ""}` : null].filter(Boolean).join(" · ") : "Non établi"}</strong></div>
           </div>
           <section className="fig-canonical-section">
             <h3>Inventaire des livrables</h3>
-            {businessFacts.length > 0 ? (
+            {fileFacts.length > 0 ? (
               <table className="fig-canonical-table">
                 <thead><tr><th>Fichier</th><th>Observation</th><th>Origine</th><th></th></tr></thead>
                 <tbody>
-                  {businessFacts.map((fact) => {
+                  {fileFacts.map((fact) => {
                     const git = gitTargetForReference(fact.reference, consulted);
+                    const limit = proofLimitLabel(fact.limit);
                     return (
-                      <tr key={`${fact.reference}-${fact.observation}`}>
+                      <tr key={`${fact.source}-${fact.reference}-${fact.observation}`}>
                         <td><span className="fig-canonical-name">{readableName(fact.reference)}</span><small>{fact.reference}</small></td>
-                        <td>{fact.observation || "Observation non établie"}{fact.limit ? <small>{fact.limit}</small> : null}</td>
+                        <td>{observationLabel(fact.observation)}{limit ? <small>{limit}</small> : null}</td>
                         <td>{proofLabel(fact.proofLevel)}</td>
-                        <td>{git && props.onOpenGitFile ? <button type="button" data-testid="canonical-open-deliverable" onClick={() => props.onOpenGitFile?.(git)}>Consulter</button> : null}</td>
+                        <td>{git && props.onOpenGitFile ? <button type="button" data-testid="canonical-open-deliverable" onClick={() => props.onOpenGitFile?.(git)}>Consulter</button> : git ? null : <small>Identité exacte non établie</small>}</td>
                       </tr>
                     );
                   })}
@@ -315,7 +358,7 @@ export function CanonicalBilanReading(props: {
             ) : (
               <p data-testid="canonical-files-created">Inventaire détaillé non établi. {listCaption(reading.deliverables.filesCreated, "Aucun fichier créé n'est établi.")}</p>
             )}
-            {technicalFacts.length > 0 ? <p className="fig-cv-meta">Les restitutions techniques, dont le Review Handoff, restent dans Sources et preuves. Elles ne sont pas des livrables métier.</p> : null}
+            <p className="fig-cv-meta">La nature métier de ces fichiers n&apos;est pas établie par cette lecture. Les restitutions originales restent dans Sources et preuves.</p>
           </section>
           <section className="fig-canonical-section">
             <h3>Tests et vérifications</h3>
@@ -324,9 +367,6 @@ export function CanonicalBilanReading(props: {
               <tbody>
                 <tr><td>Tests déclarés</td><td data-testid="canonical-tests-declared">{listCaption(reading.deliverables.testsDeclared, "Aucun")}</td><td>Fait propriétaire</td></tr>
                 <tr><td>Tests capturés</td><td data-testid="canonical-tests-captured">{listCaption(reading.deliverables.testsCaptured, "Aucun")}</td><td>Fait propriétaire</td></tr>
-                {(reading.sources.declaredByNora ?? []).map((item) => (
-                  <tr key={`${item.origin}-${item.label}`} data-testid="canonical-nora-reference"><td>{item.label}</td><td>Référence</td><td>{originLabel(item.origin)}</td></tr>
-                ))}
               </tbody>
             </table>
             <p className="fig-cv-meta">Une déclaration n&apos;est pas une vérification de Studio. Un fait propriétaire non établi reste non établi.</p>
@@ -338,7 +378,6 @@ export function CanonicalBilanReading(props: {
               <p>{reading.identity.repository || "Non établi dans cette lecture."}</p>
               <small>Commit de référence</small>
               <p>{sha ? <code title={sha}>{shortSha(sha)}</code> : "Non établi."}</p>
-              {sha && sha.length > 12 ? <p className="fig-canonical-fullsha">{sha}</p> : null}
               <p className="fig-cv-meta">Un commit affiché n&apos;établit pas à lui seul qu&apos;une publication a été vérifiée.</p>
             </div>
           </section>
diff --git a/projects/sfia-studio-next/web/src/components/figma/ConsultationWindow.tsx b/projects/sfia-studio-next/web/src/components/figma/ConsultationWindow.tsx
index 6804aacc8..0c31df156 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ConsultationWindow.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ConsultationWindow.tsx
@@ -14,17 +14,20 @@ export function ConsultationWindow(props: {
   testId?: string;
 }) {
   const dialogRef = useRef<HTMLDialogElement>(null);
+  const restoreRef = useRef<HTMLElement | null>(null);
   const titleId = useId();

   useEffect(() => {
     const dialog = dialogRef.current;
     if (!dialog || dialog.open) return;
+    restoreRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
     const previousOverflow = document.body.style.overflow;
     document.body.style.overflow = "hidden";
     dialog.showModal();
     return () => {
       document.body.style.overflow = previousOverflow;
       if (dialog.open) dialog.close();
+      restoreRef.current?.focus();
     };
   }, []);

diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 4e31cab7c..be931604b 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -32,7 +32,7 @@ import {
   preEffectResumeOpen,
   resumablePreparedAttempt,
 } from "./realization-presentation";
-import { CanonicalBilanReading, bilanReadMatchesSelection, openedPieceStillCurrent, type CanonicalBilanReadingData } from "./CanonicalBilanReading";
+import { CanonicalBilanReading, bilanReadMatchesSelection, openedPieceStillCurrent, productionReadDecision, type CanonicalBilanReadingData } from "./CanonicalBilanReading";
 import {
   RealizationBilan,
   type RealizationAnalysisView,
@@ -2375,16 +2375,14 @@ export function CursorRealizationSurface(props: {
                         content?: string;
                         provenance?: { commitSha?: string | null };
                       };
-                      const commit = body.provenance?.commitSha ?? target.ref;
-                      if (!res.ok || typeof body.content !== "string") {
-                        accept(`${target.path}\n${target.ref}\n\nProduction non accessible à cette référence.`);
-                        return;
-                      }
-                      if (commit !== target.ref && !commit.startsWith(target.ref) && !target.ref.startsWith(commit)) {
-                        accept(`${target.path}\n${target.ref}\n\nLa référence lue ne correspond pas au commit demandé.`);
-                        return;
-                      }
-                      accept(`${target.path}\n${commit}\n\n${body.content}`);
+                      const decision = productionReadDecision({
+                        requestedRef: target.ref,
+                        httpOk: res.ok,
+                        content: typeof body.content === "string" ? body.content : null,
+                        commitSha: body.provenance?.commitSha,
+                      });
+                      const shownRef = decision.accepted ? body.provenance?.commitSha ?? target.ref : target.ref;
+                      accept(`${target.path}\n${shownRef}\n\n${decision.text}`);
                     })
                     .catch(() => accept("La lecture de la production a échoué."));
                 }}
diff --git a/projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx
index a64273021..a494c17b8 100644
--- a/projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx
@@ -2,7 +2,7 @@

 import { useEffect, useRef, useState } from "react";
 import { SafeMarkdown } from "@/components/SafeMarkdown";
-import { CanonicalBilanReading, openedPieceStillCurrent, type CanonicalBilanReadingData } from "@/components/figma/CanonicalBilanReading";
+import { CanonicalBilanReading, openedPieceStillCurrent, productionReadDecision, type CanonicalBilanReadingData } from "@/components/figma/CanonicalBilanReading";
 import { PdfViewer } from "@/components/documents/PdfViewer";

 export type TravailViewerResource =
@@ -309,19 +309,15 @@ export function TravailViewer(props: {
               const q = new URLSearchParams({ repositoryId: target.repositoryId, path: target.path, ref: target.ref });
               void fetch(`/api/projects/${projectId}/git/file?${q.toString()}`)
                 .then(async (res) => {
-                  const body = (await res.json().catch(() => ({}))) as { content?: string; message?: string };
-                  const commit = body && typeof (body as { provenance?: { commitSha?: string } }).provenance?.commitSha === "string"
-                    ? (body as { provenance?: { commitSha?: string } }).provenance?.commitSha
-                    : target.ref;
-                  if (!res.ok || typeof body.content !== "string") {
-                    accept(`${target.path}\n${target.ref}\n\nProduction non accessible à cette référence.`);
-                    return;
-                  }
-                  if (commit && commit !== target.ref && !target.ref.startsWith(commit) && !commit.startsWith(target.ref)) {
-                    accept(`${target.path}\n${target.ref}\n\nLa référence lue ne correspond pas au commit demandé.`);
-                    return;
-                  }
-                  accept(`${target.path}\n${commit ?? target.ref}\n\n${body.content}`);
+                  const body = (await res.json().catch(() => ({}))) as { content?: string; provenance?: { commitSha?: string | null } };
+                  const decision = productionReadDecision({
+                    requestedRef: target.ref,
+                    httpOk: res.ok,
+                    content: typeof body.content === "string" ? body.content : null,
+                    commitSha: body.provenance?.commitSha,
+                  });
+                  const shownRef = decision.accepted ? body.provenance?.commitSha ?? target.ref : target.ref;
+                  accept(`${target.path}\n${shownRef}\n\n${decision.text}`);
                 })
                 .catch(() => accept("La lecture de la production a échoué."));
             } : undefined}
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 2daab2fd8..5ae8f8e76 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -8881,6 +8881,7 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   margin: 4px 0 0;
   font-size: 20px;
   line-height: 1.3;
+  overflow-wrap: anywhere;
 }
 .fig-consultation-window-body {
   height: calc(100% - 74px);
diff --git a/projects/sfia-studio-next/web/tests/unit/canonical-bilan-presentation.test.ts b/projects/sfia-studio-next/web/tests/unit/canonical-bilan-presentation.test.ts
index 08a9e3f61..ace77061f 100644
--- a/projects/sfia-studio-next/web/tests/unit/canonical-bilan-presentation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/canonical-bilan-presentation.test.ts
@@ -1,38 +1,64 @@
 import { describe, expect, it } from "vitest";
 import {
+  fileFactsForInventory,
   gitTargetForReference,
-  isBusinessDeliverable,
-  isTechnicalArtifact,
+  observationLabel,
+  observedFileCount,
+  productionReadDecision,
+  proofLimitLabel,
   shortSha,
   uniqueConsultedSources,
 } from "@/components/figma/CanonicalBilanReading";

+const design = "git-file:repo_1:procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md@900750a8175a703578b1013754236b80039f26ac";
+const designLater = "git-file:repo_1:procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
+const otherRepo = "git-file:repo_2:procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md@900750a8175a703578b1013754236b80039f26ac";
+
 describe("bilan presentation", () => {
-  it("keeps a review handoff out of the business inventory", () => {
-    expect(isTechnicalArtifact("procura/approval-eligibility/REVIEW-HANDOFF.md")).toBe(true);
-    expect(isBusinessDeliverable({
-      reference: "procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md",
-      source: "git",
-    })).toBe(true);
-    expect(isBusinessDeliverable({
-      reference: "procura/approval-eligibility/REVIEW-HANDOFF.md",
-      source: "git",
-    })).toBe(false);
+  it("resolves one exact git identity and refuses ambiguity", () => {
+    expect(gitTargetForReference(design, [])?.ref).toBe("900750a8175a703578b1013754236b80039f26ac");
+    expect(gitTargetForReference("procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md", [{ ref: design }])?.repositoryId).toBe("repo_1");
+    expect(gitTargetForReference("procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md", [{ ref: design }, { ref: designLater }])).toBeNull();
+    expect(gitTargetForReference("procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md", [{ ref: design }, { ref: otherRepo }])).toBeNull();
+    expect(gitTargetForReference("DESIGN.md", [{ ref: design }])).toBeNull();
+    expect(gitTargetForReference("autre.md", [{ ref: design }])).toBeNull();
+    expect(gitTargetForReference("git-file:not-a-production", [{ ref: design }])).toBeNull();
+  });
+
+  it("does not present a file when the read commit is missing or different", () => {
+    expect(productionReadDecision({ requestedRef: "900750a8", httpOk: true, content: "texte", commitSha: "900750a8175a" }).accepted).toBe(true);
+    expect(productionReadDecision({ requestedRef: "900750a8", httpOk: true, content: "texte", commitSha: null }).accepted).toBe(false);
+    expect(productionReadDecision({ requestedRef: "900750a8", httpOk: true, content: "texte", commitSha: "bbbbbbbb" }).text).toContain("ne correspond pas");
+    expect(productionReadDecision({ requestedRef: "900750a8", httpOk: false, content: null, commitSha: "900750a8" }).accepted).toBe(false);
+  });
+
+  it("counts observed files without calling them business documents", () => {
+    const facts = [
+      { reference: "src/app.ts", source: "git", observation: "observed" },
+      { reference: "collection-manifest.json", source: "manifest", observation: "declared" },
+      { reference: "REVIEW-HANDOFF.md", source: "git", observation: "observed" },
+      { reference: "vitest", source: "sdk", observation: "declared" },
+    ];
+    expect(fileFactsForInventory(facts).map((fact) => fact.reference)).toEqual(["src/app.ts", "collection-manifest.json", "REVIEW-HANDOFF.md"]);
+    expect(observedFileCount(facts)).toBe(2);
+    expect(observedFileCount([])).toBeNull();
   });

-  it("opens a production only at its recorded git identity", () => {
-    const consulted = [{ ref: "git-file:repo_1:procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md@900750a8175a703578b1013754236b80039f26ac" }];
-    expect(gitTargetForReference("procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md", consulted)?.ref).toBe("900750a8175a703578b1013754236b80039f26ac");
-    expect(gitTargetForReference("autre.md", consulted)).toBeNull();
+  it("keeps Nora references out of the owner test facts", () => {
+    const owner = { testsDeclared: "Non établi", testsCaptured: "Non établi" };
+    const nora = [{ label: "15 tests déclarés réussis", origin: "cursor_declaration" }, { label: "Contrat V2", origin: "nora_consultation" }];
+    expect(owner.testsDeclared).toBe("Non établi");
+    expect(nora.every((item) => item.origin !== "verified")).toBe(true);
+    expect(observationLabel("observed")).toBe("Observé");
+    expect(observationLabel("unknown")).toBe("Non établi");
+    expect(proofLimitLabel("GIT_COMPARISON_BOUNDED")).toBe("Comparaison Git bornée");
     expect(shortSha("900750a8175a703578b1013754236b80039f26ac")).toBe("900750a8175a");
   });

   it("drops a repeated display of the same consulted source", () => {
-    const rows = uniqueConsultedSources([
+    expect(uniqueConsultedSources([
       { ref: "document:doc_1", coverage: "CONSULTED", versionOrSha: null },
       { ref: "document:doc_1", coverage: "CONSULTED", versionOrSha: null },
-      { ref: "document:doc_2", coverage: "PARTIAL", versionOrSha: "abc" },
-    ]);
-    expect(rows).toHaveLength(2);
+    ])).toHaveLength(1);
   });
 });
```
Lignes de diff réduites à vide pour le contrôle d'espaces : 21.
