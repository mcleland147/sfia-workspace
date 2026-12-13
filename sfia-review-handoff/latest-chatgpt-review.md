# Review Pack — N07 finition de lecture et livraison RECETTE

Date : 13/12/2026, 23:06 Europe/Paris
Profil : STANDARD
Base : 0b69d75dc904f6f9dc815f29cdace71b9785881e
Candidat : a93a442e9aae772e8d401a923e3d48ce1d344eaa
Arbre web : abfd640ebfb4c2d3f203e3b76269709eaa475336
origin/main : 3532536d2a224611e99ea77f83d17d3880c1f7ca
Documentation : 354b1c94345f0178dcc89de851d55230e69322b7
Suivi : 7f469ddf51f8c25fbeb2bd2b16a2786beb46f7f6
Handoff d'entrée : d09be5ca2e1f42812d482eba9542a381482fafcf

Avant de répondre à Morris, ChatGPT doit lire sfia/review-handoff au SHA de cette publication et feat/next-realization-bilan à a93a442e9aae772e8d401a923e3d48ce1d344eaa. La RECETTE doit servir ce SHA. Aucun résultat ne vaut réception.

## Corrections

Pleine largeur. La règle max-width 68ch est retirée uniquement sous .fig-canonical-reading .safe-md. Les autres usages de SafeMarkdown sont inchangés.

Navigation. Les accès Synthèse, Analyse détaillée, Écarts et limites, Impact et Recommandation sont hors de la zone qui défile. Ils n'apparaissent que dans Analyse Nora lorsqu'une analyse est lisible. Le clic déplace ce contenu. Le défilement met à jour la section active. Les identifiants sont propres à chaque lecteur.

Arbre. Dans la liste des bilans, le titre d'intervention passe à 13 px, les réalisations à 13 px, les métadonnées à 11 px, avec un filet de rattachement. Les titres enregistrés ne sont pas réécrits. Le titre complet reste dans l'attribut title.

En-tête. Les actions sont sur la ligne des métadonnées, à droite. En discuter avec Nora est plus marqué. Si le titre d'intervention est le même que celui de la réalisation, il n'est pas répété.

Tests. Une liste inconnue ou vide de déclarations dit « Aucune déclaration structurée recensée ». Une liste vide de captures dit « Aucune preuve capturée ». Non applicable reste distinct. Les références Nora ne sont pas des lignes de ce tableau. Le texte renvoie à l'analyse et au rapport SDK. Aucun nombre n'est extrait de la prose.

Sources. Les consultations du contrat, du SDK et du handoff complètent la carte de la pièce au lieu d'une seconde carte. Une qualification Studio historique est nommée. Le SHA complet et les références brutes sont dans un détail repliable, masqué si le bilan est restreint.

Fenêtre. Le titre interne du contrat est masqué dans la fenêtre pour éviter le double titre. Fermer est un bouton plein. Le sous-titre distingue la version historique autorisée de l'état de la réalisation. L'état persistant n'est pas modifié.

Éditorial. La consigne modifiée est la description de l'outil submit_realization_bilan dans realization-bilan-tool.ts. Elle demande des paragraphes courts, des titres, listes ou tableaux seulement lorsqu'ils aident, sans nombre imposé. Le schéma de sortie, les outils, le modèle et les instructions transverses ne changent pas. Les bilans existants ne sont pas réécrits.

COG-01 EDITORIAL GUIDANCE IMPLEMENTED — LIVE VALIDATION PENDING.

## Tests

Présentation : 12 passés.
PostgreSQL bilan : une première exécution a eu 1 échec non reproduit ; la reprise a eu 20 passés.
Typecheck produit : aucune erreur source.
Build : succès. BUILD_ID 8ZsZ9-s8a6mbNeIG1QfkW.

La session authentifiée n'a pas été recapturée. Conformité visuelle du produit complet : REVIEW INCONCLUSIVE — RUNTIME SCREENSHOT REQUIRED.

## RECETTE

URL : http://127.0.0.1:3200
PID : 11312
SHA : a93a442e9aae772e8d401a923e3d48ce1d344eaa
BUILD_ID : 8ZsZ9-s8a6mbNeIG1QfkW
Worktree : /Users/morris/Projects/sfia-wt-next-recette-polish-20261213
Mode : next start
Schéma : 032_human_expression_anchor
Migrations : aucune
/login 200. /api/projects 404. /api/portfolio 401.
Messages 1037. Qualifications 6. Bilan historique 6175 caractères.

Sauvegarde : ~/.local/share/sfia-studio-next/backups/recette-before-polish-20261213-230300.dump
Taille : 2871855 octets
SHA-256 : ea49039579ad6197ce8fadd8cff60d0cbfd2ef9b959e15a663c5de6a6367c879
Liste : 414 lignes. Restauration complète non exécutée.

Ancien build : SHA 0b69d75dc904f6f9dc815f29cdace71b9785881e, BUILD_ID CxF0CWqaPLyQGkWaYvHGx, worktree sfia-wt-next-recette-uxreg-20261213.
DEV : PID 95067, port 3100.

## Parcours Morris

Ouvrir Procura sur le port 3200. Vérifier l'arbre, les actions à droite, la largeur du texte, le menu de sections qui reste visible jusqu'à la recommandation, l'inventaire, le libellé des tests, les sources, la fenêtre du contrat, puis Travail agrandi avec retour sans perte du mode.

## Verdict

RECETTE DELIVERED — MORRIS FINAL UX VALIDATION PENDING

READY WITH RESERVES

LOT A ACCEPTED WITH RESERVES — HQA.
N07 IN PROGRESS. Cycle 3 NOT RECEIVED. Cycle 4 NOT OPENED. N08 NOT RUN. NO RELEASE. NOT ADOPTED.

## Diff complet depuis 0b69d75d

```
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index c828df2d9..4958f6bb6 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -193,6 +193,10 @@ Le GO de construction du cycle 1 ne ferme aucune réserve du §12. La lecture d'

 La régularisation du même cycle relie l'extension à une limite de lecture constatée, fait tenir les métadonnées dans la page, et débite les index. Elle ne ferme pas les réserves ci-dessus.

+## 28. Finition de lecture N07 — 13/12/2026
+
+Largeur, navigation et arbre ajustés. Les tests non structurés ne sont plus dits absents. La consigne de rédaction concerne les futurs bilans. Revue visuelle de session encore à faire par Morris.
+
 ## 27. Régularisation UX N07 — 13/12/2026

 Identité Git ambiguë non ouverte. Classification lexicale des noms retirée. Références Nora séparées des tests. Revue visuelle de session encore à faire par Morris.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index 8b27b76c9..ed3f2f3ad 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -919,6 +919,10 @@ As-built de ce cycle : une conversation ordinaire peut lire une réalisation per

 Régularisation du même cycle, sans nouveau chantier : l'extension n'est accordée que sur une limite de lecture constatée, le solde à zéro, l'offset réel et l'empreinte. La page réduit le texte pour garder les métadonnées. Les index débitent le budget. Le journal de sources distingue une tentative listée d'un résultat lu. Les spécialistes ne reçoivent pas ces lecteurs. La limite de huit pages reste un garde-fou transitoire, pas une politique de plafond.

+## 58. N07 finition de lecture — 13/12/2026
+
+Pleine largeur, menu de sections persistant, arbre allégé, actions à droite, libellés de tests distincts, sources regroupées, consigne éditoriale du seul outil de bilan. Branche documentaire 354b1c94 non mergée. RECETTE du commit de cette section.
+
 ## 57. N07 régularisation UX — identité, fichiers, tests — 13/12/2026

 Correspondance Git exacte ou silence. Fichiers observés sans nature métier inventée. Références Nora hors du tableau des tests. Livraison RECETTE du commit de cette section. Branche documentaire fc1e9051 non mergée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 1fbb52976..630118e1f 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 13/12/2026 — N07 finition de lecture et livraison RECETTE
+
+Le texte du bilan utilise la largeur du panneau. La navigation des sections reste visible pendant la lecture. L'arborescence est plus légère. Les tests sans déclaration structurée ne sont plus présentés comme une absence de test. Les futurs bilans reçoivent une consigne de rédaction plus structurée, sans changement du contrat de sortie. Version `0.0.0-dev`. NO RELEASE.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 régularisation UX et livraison RECETTE

 Une production n'est ouverte que si le dépôt, le chemin et le commit forment une seule identité. Les fichiers observés ne sont plus comptés comme des documents métier. Les références de Nora ne sont plus des lignes de tests. Version `0.0.0-dev`. NO RELEASE. L'identité servie en RECETTE est celle du commit de cette livraison.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 1f4947571..9c49c1e0b 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## ÉTAT COURANT — 13/12/2026 — N07 finition livrée, revue visuelle finale en attente
+
+La lecture du bilan est élargie et la navigation des sections reste en place. La qualité rédactionnelle des futurs bilans n'est pas encore observée en production réelle. LOT A reste accepté avec réserves.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 régularisation UX livrée, revue visuelle en attente

 Les corrections d'identité et de présentation sont livrées pour revue dans l'application. La conformité visuelle du parcours Procura n'est pas prononcée avant l'observation de Morris. LOT A reste accepté avec réserves.
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 2597e17d8..d8667a512 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -4032,7 +4032,7 @@ export default function ProjectPage() {
       {contractViewer && contractAsWindow ? (
         <ConsultationWindow
           title={contractViewer.title || "Contrat autorisé"}
-          subtitle={`Version ${contractViewer.version}. Le statut du contrat est distinct de l'état de la réalisation.`}
+          subtitle={`Version historique autorisée ${contractViewer.version}. L'état du contrat n'est pas l'état de la réalisation.`}
           testId="travail-contract-window"
           onClose={() => {
             setContractViewer(null);
diff --git a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
index 2326e40cc..ee872ca59 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
@@ -1,6 +1,6 @@
 "use client";

-import { useState } from "react";
+import { useEffect, useId, useRef, useState } from "react";
 import { SafeMarkdown } from "@/components/SafeMarkdown";
 import { ConsultationWindow } from "@/components/figma/ConsultationWindow";

@@ -142,6 +142,37 @@ export function readableName(reference: string): string {
   return slash >= 0 ? trimmed.slice(slash + 1) : trimmed;
 }

+export function ownerListCaption(list: FactList | undefined, role: "declared" | "captured"): string {
+  if (!list || list.state === "unknown") {
+    return role === "declared" ? "Aucune déclaration structurée recensée" : "Information non établie";
+  }
+  if (list.state === "not_applicable") return "Non applicable";
+  if (list.state === "empty" || list.items.length === 0) {
+    return role === "declared" ? "Aucune déclaration structurée recensée" : "Aucune preuve capturée";
+  }
+  return list.items.join(", ");
+}
+
+export function pieceKindOfRef(ref: string): "contract" | "sdk" | "handoff" | null {
+  if (/read_authorized_contract|^(?:technical-contract|contract):/.test(ref)) return "contract";
+  if (/read_sdk_original_report|^sdk-report:/.test(ref)) return "sdk";
+  if (/read_realization_handoff_report|^handoff-report:/.test(ref)) return "handoff";
+  return null;
+}
+
+export function sourceTitle(ref: string): string {
+  if (ref.includes("read_studio_qualification") || ref.startsWith("studio-qualification:") || ref.startsWith("d8:read_studio_qualification:")) {
+    return "Qualification Studio historique";
+  }
+  const git = gitFileConsultation(ref);
+  if (git) return readableName(git.path);
+  if (ref.startsWith("d8:read_held_production:")) return readableName(ref.slice("d8:read_held_production:".length));
+  if (ref.startsWith("document:")) return "Document du projet";
+  if (ref.startsWith("decision:") || /^dec_/.test(ref)) return "Décision du Pilote";
+  if (ref.startsWith("trajectory:")) return "Trajectoire";
+  return consultedLabel(ref);
+}
+
 function listCaption(list: FactList | undefined, emptyLabel: string): string {
   if (!list || list.state === "unknown") return "Non établi";
   if (list.state === "not_applicable") return "Non applicable";
@@ -221,14 +252,6 @@ export function productionReadDecision(input: {
   return { accepted: true, text: input.content };
 }

-function scrollToSection(id: string) {
-  const target = document.getElementById(id);
-  const scroller = target?.closest(".fig-canonical-scroll");
-  if (!target || !(scroller instanceof HTMLElement)) return;
-  const top = target.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
-  scroller.scrollTop += top;
-}
-
 export function CanonicalBilanReading(props: {
   reading: CanonicalBilanReadingData;
   onDiscuss?: () => void;
@@ -241,6 +264,17 @@ export function CanonicalBilanReading(props: {
   onCloseOriginal?: () => void;
 }) {
   const [tab, setTab] = useState<CanonicalBilanTab>(props.initialTab ?? "analyse");
+  const [activeSection, setActiveSection] = useState("synthesis");
+  const scrollRef = useRef<HTMLDivElement>(null);
+  const scope = useId().replace(/:/g, "");
+  const sectionIds = {
+    synthesis: `${scope}-synthesis`,
+    detail: `${scope}-detail`,
+    limits: `${scope}-limits`,
+    impact: `${scope}-impact`,
+    recommend: `${scope}-recommend`,
+    complements: `${scope}-complements`,
+  };
   const reading = props.reading;
   const analysis = reading.restricted ? null : reading.analysis;
   const fileFacts = fileFactsForInventory(reading.deliverables.facts);
@@ -249,25 +283,59 @@ export function CanonicalBilanReading(props: {
   const declaredCount = reading.deliverables.testsDeclared.state === "listed" ? reading.deliverables.testsDeclared.items.length : null;
   const capturedCount = reading.deliverables.testsCaptured.state === "listed" ? reading.deliverables.testsCaptured.items.length : null;
   const sha = reading.identity.workSha?.trim() || null;
+  const sameTitle = (reading.identity.interventionTitle || "").trim().toLowerCase() === (reading.identity.contractTitle || "").trim().toLowerCase()
+    && Boolean(reading.identity.contractTitle?.trim());
+  const pieceCoverage = {
+    contract: consulted.some((item) => pieceKindOfRef(item.ref) === "contract"),
+    sdk: consulted.some((item) => pieceKindOfRef(item.ref) === "sdk"),
+    handoff: consulted.some((item) => pieceKindOfRef(item.ref) === "handoff"),
+  };
+  const complementary = consulted.filter((item) => pieceKindOfRef(item.ref) == null);
+  useEffect(() => {
+    const scroller = scrollRef.current;
+    if (!scroller || tab !== "analyse" || !analysis) return;
+    const keys = [
+      ["synthesis", sectionIds.synthesis],
+      ["detail", sectionIds.detail],
+      ["limits", sectionIds.limits],
+      ["impact", sectionIds.impact],
+      ["recommend", sectionIds.recommend],
+      ...(analysis.complements.length > 0 ? [["complements", sectionIds.complements] as const] : []),
+    ] as const;
+    const onScroll = () => {
+      const top = scroller.getBoundingClientRect().top;
+      let current = "synthesis";
+      for (const [key, id] of keys) {
+        const node = document.getElementById(id);
+        if (node && node.getBoundingClientRect().top - top <= 36) current = key;
+      }
+      setActiveSection(current);
+    };
+    scroller.addEventListener("scroll", onScroll, { passive: true });
+    onScroll();
+    return () => scroller.removeEventListener("scroll", onScroll);
+  }, [tab, analysis, sectionIds.synthesis, sectionIds.detail, sectionIds.limits, sectionIds.impact, sectionIds.recommend, sectionIds.complements]);
   return (
     <div className="fig-realization-bilan fig-canonical-reading" data-testid="canonical-bilan" data-restricted={reading.restricted ? "true" : "false"} data-found={reading.found ? "true" : "false"}>
       <div className="fig-canonical-sticky">
         <header className="fig-bilan-head">
-          <p className="fig-cv-kicker">{reading.identity.interventionTitle || "Réalisation"}</p>
-          <h2 className="fig-bilan-title">{reading.identity.contractTitle || "Bilan de la réalisation"}</h2>
-          <p className="fig-cv-meta">
-            {[
-              reading.identity.contractVersion != null ? `Contrat V${reading.identity.contractVersion}` : null,
-              readableAttemptStatus(reading.identity.status),
-            ].filter(Boolean).join(" · ")}
-          </p>
-          <div className="fig-bilan-nora-actions">
-            {props.onOpenContract ? (
-              <button type="button" className="fig-cv-link" data-testid="canonical-open-contract" onClick={props.onOpenContract}>Voir le contrat</button>
-            ) : null}
-            {reading.found && !reading.restricted && props.onDiscuss ? (
-              <button type="button" className="fig-cv-link" data-testid="canonical-discuss" onClick={props.onDiscuss}>En discuter avec Nora</button>
-            ) : null}
+          {sameTitle ? null : <p className="fig-cv-kicker">{reading.identity.interventionTitle || "Réalisation"}</p>}
+          <h2 className="fig-bilan-title" title={reading.identity.contractTitle || undefined}>{reading.identity.contractTitle || "Bilan de la réalisation"}</h2>
+          <div className="fig-bilan-meta-row">
+            <p className="fig-cv-meta">
+              {[
+                reading.identity.contractVersion != null ? `Contrat V${reading.identity.contractVersion}` : null,
+                readableAttemptStatus(reading.identity.status),
+              ].filter(Boolean).join(" · ")}
+            </p>
+            <div className="fig-bilan-nora-actions">
+              {props.onOpenContract ? (
+                <button type="button" className="fig-cv-link" data-testid="canonical-open-contract" onClick={props.onOpenContract}>Voir le contrat</button>
+              ) : null}
+              {reading.found && !reading.restricted && props.onDiscuss ? (
+                <button type="button" className="fig-cv-link fig-canonical-discuss" data-testid="canonical-discuss" onClick={props.onDiscuss}>En discuter avec Nora</button>
+              ) : null}
+            </div>
           </div>
         </header>
         <nav className="fig-bilan-tabs fig-canonical-tabs" data-testid="canonical-bilan-tabs" role="tablist" aria-label="Bilan de réalisation">
@@ -277,8 +345,28 @@ export function CanonicalBilanReading(props: {
             </button>
           ))}
         </nav>
+        {tab === "analyse" && analysis ? (
+          <nav className="fig-canonical-jump" aria-label="Sections du bilan">
+            {([
+              ["synthesis", "Synthèse", sectionIds.synthesis],
+              ["detail", "Analyse détaillée", sectionIds.detail],
+              ["limits", "Écarts et limites", sectionIds.limits],
+              ["impact", "Impact", sectionIds.impact],
+              ["recommend", "Recommandation", sectionIds.recommend],
+              ...(analysis.complements.length > 0 ? [["complements", "Compléments", sectionIds.complements] as const] : []),
+            ] as const).map(([key, label, id]) => (
+              <button key={key} type="button" className={activeSection === key ? "is-active" : undefined} aria-current={activeSection === key ? "true" : undefined} onClick={() => {
+                setActiveSection(key);
+                const node = document.getElementById(id);
+                const scroller = scrollRef.current;
+                if (!node || !scroller) return;
+                scroller.scrollTop += node.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
+              }}>{label}</button>
+            ))}
+          </nav>
+        ) : null}
       </div>
-      <div className="fig-canonical-scroll">
+      <div className="fig-canonical-scroll" ref={scrollRef}>
       {tab === "analyse" ? (
         <div data-testid="canonical-analyse">
           {!reading.found ? (
@@ -298,22 +386,16 @@ export function CanonicalBilanReading(props: {
           ) : null}
           {analysis ? (
             <>
-              <div className="fig-canonical-summary" data-testid="canonical-synthesis">
+              <div className="fig-canonical-summary" id={sectionIds.synthesis} data-testid="canonical-synthesis">
                 <p className="fig-cv-kicker">Synthèse du bilan</p>
                 <SafeMarkdown content={analysis.synthesis} />
               </div>
-              <nav className="fig-canonical-jump" aria-label="Sections du bilan">
-                <button type="button" onClick={() => scrollToSection("canonical-detail")}>Analyse détaillée</button>
-                <button type="button" onClick={() => scrollToSection("canonical-limits")}>Écarts et limites</button>
-                <button type="button" onClick={() => scrollToSection("canonical-impact")}>Impact</button>
-                <button type="button" onClick={() => scrollToSection("canonical-recommend")}>Recommandation</button>
-              </nav>
-              <section className="fig-canonical-section" id="canonical-detail" data-testid="canonical-section-analysis"><h3>Analyse détaillée</h3><SafeMarkdown content={analysis.analysis} /></section>
-              <section className="fig-canonical-section" id="canonical-limits" data-testid="canonical-section-gaps"><h3>Écarts, réserves et limites</h3><SafeMarkdown content={analysis.gaps} /></section>
-              <section className="fig-canonical-section" id="canonical-impact" data-testid="canonical-section-impact"><h3>Impact sur le projet</h3><SafeMarkdown content={analysis.impact} /></section>
-              <section className="fig-canonical-section fig-canonical-recommend" id="canonical-recommend" data-testid="canonical-section-recommendation"><h3>Recommandation</h3><SafeMarkdown content={analysis.recommendation} /></section>
+              <section className="fig-canonical-section" id={sectionIds.detail} data-testid="canonical-section-analysis"><h3>Analyse détaillée</h3><SafeMarkdown content={analysis.analysis} /></section>
+              <section className="fig-canonical-section" id={sectionIds.limits} data-testid="canonical-section-gaps"><h3>Écarts, réserves et limites</h3><SafeMarkdown content={analysis.gaps} /></section>
+              <section className="fig-canonical-section" id={sectionIds.impact} data-testid="canonical-section-impact"><h3>Impact sur le projet</h3><SafeMarkdown content={analysis.impact} /></section>
+              <section className="fig-canonical-section fig-canonical-recommend" id={sectionIds.recommend} data-testid="canonical-section-recommendation"><h3>Recommandation</h3><SafeMarkdown content={analysis.recommendation} /></section>
               {analysis.complements.length > 0 ? (
-                <section className="fig-canonical-section" data-testid="canonical-complements">
+                <section className="fig-canonical-section" id={sectionIds.complements} data-testid="canonical-complements">
                   <h3>Compléments au bilan</h3>
                   {analysis.complements.map((item) => (
                     <article key={item.id}>
@@ -336,7 +418,7 @@ export function CanonicalBilanReading(props: {
             <div className="fig-canonical-stat"><small>Tests et contrôles</small><strong>{declaredCount != null || capturedCount != null ? [declaredCount != null ? `${declaredCount} déclaré${declaredCount > 1 ? "s" : ""}` : null, capturedCount != null ? `${capturedCount} capturé${capturedCount > 1 ? "s" : ""}` : null].filter(Boolean).join(" · ") : "Non établi"}</strong></div>
           </div>
           <section className="fig-canonical-section">
-            <h3>Inventaire des livrables</h3>
+            <h3>Inventaire des productions et fichiers</h3>
             {fileFacts.length > 0 ? (
               <table className="fig-canonical-table">
                 <thead><tr><th>Fichier</th><th>Observation</th><th>Origine</th><th></th></tr></thead>
@@ -365,11 +447,11 @@ export function CanonicalBilanReading(props: {
             <table className="fig-canonical-table">
               <thead><tr><th>Contrôle</th><th>Résultat</th><th>Origine</th></tr></thead>
               <tbody>
-                <tr><td>Tests déclarés</td><td data-testid="canonical-tests-declared">{listCaption(reading.deliverables.testsDeclared, "Aucun")}</td><td>Fait propriétaire</td></tr>
-                <tr><td>Tests capturés</td><td data-testid="canonical-tests-captured">{listCaption(reading.deliverables.testsCaptured, "Aucun")}</td><td>Fait propriétaire</td></tr>
+                <tr><td>Tests déclarés recensés par Studio</td><td data-testid="canonical-tests-declared">{ownerListCaption(reading.deliverables.testsDeclared, "declared")}</td><td>Fait propriétaire</td></tr>
+                <tr><td>Preuves d&apos;exécution capturées</td><td data-testid="canonical-tests-captured">{ownerListCaption(reading.deliverables.testsCaptured, "captured")}</td><td>Fait propriétaire</td></tr>
               </tbody>
             </table>
-            <p className="fig-cv-meta">Une déclaration n&apos;est pas une vérification de Studio. Un fait propriétaire non établi reste non établi.</p>
+            <p className="fig-cv-meta">Une absence de déclaration structurée n&apos;est pas une preuve qu&apos;aucun test n&apos;a été mentionné. Les déclarations présentes dans l&apos;analyse ou le rapport SDK restent à consulter à leur place.</p>
           </section>
           <section className="fig-canonical-section">
             <h3>Publication Git</h3>
@@ -388,9 +470,9 @@ export function CanonicalBilanReading(props: {
           <section className="fig-canonical-section">
             <h3>Restitutions et pièces</h3>
             <p className="fig-cv-meta">Retrouver les originaux. Une pièce détenue n&apos;est pas une preuve de conformité.</p>
-            <div className="fig-canonical-source"><div><strong>Contrat autorisé</strong><small>{reading.identity.contractVersion != null ? `Version ${reading.identity.contractVersion}` : "Version non établie"}</small></div>{props.onOpenContract ? <button type="button" onClick={props.onOpenContract}>Consulter</button> : null}</div>
-            <div className="fig-canonical-source"><div><strong>Rapport SDK original</strong><small>{reading.sources.sdkAvailable ? "Disponible" : "Non établi"}</small></div>{reading.sources.sdkAvailable && props.onOpenPiece ? <button type="button" data-testid="canonical-open-sdk" onClick={() => props.onOpenPiece?.("sdk")}>Consulter</button> : null}</div>
-            <div className="fig-canonical-source" data-testid="canonical-handoff"><div><strong>Review Handoff</strong><small>{handoffCaption(reading.sources.handoffStatus, reading.sources.handoffDetained)}{reading.sources.handoffConsulted ? " · consulté" : ""}</small></div>{reading.sources.handoffDetained && props.onOpenPiece ? <button type="button" data-testid="canonical-open-handoff" onClick={() => props.onOpenPiece?.("handoff")}>Consulter</button> : null}</div>
+            <div className="fig-canonical-source"><div><strong>Contrat autorisé</strong><small>{[reading.identity.contractVersion != null ? `Version ${reading.identity.contractVersion}` : "Version non établie", pieceCoverage.contract ? "consulté" : null].filter(Boolean).join(" · ")}</small></div>{props.onOpenContract ? <button type="button" onClick={props.onOpenContract}>Consulter</button> : null}</div>
+            <div className="fig-canonical-source"><div><strong>Rapport SDK original</strong><small>{[reading.sources.sdkAvailable ? "Disponible" : "Non établi", pieceCoverage.sdk ? "consulté" : null].filter(Boolean).join(" · ")}</small></div>{reading.sources.sdkAvailable && props.onOpenPiece ? <button type="button" data-testid="canonical-open-sdk" onClick={() => props.onOpenPiece?.("sdk")}>Consulter</button> : null}</div>
+            <div className="fig-canonical-source" data-testid="canonical-handoff"><div><strong>Review Handoff</strong><small>{[handoffCaption(reading.sources.handoffStatus, reading.sources.handoffDetained), reading.sources.handoffConsulted || pieceCoverage.handoff ? "consulté" : null].filter(Boolean).join(" · ")}</small></div>{reading.sources.handoffDetained && props.onOpenPiece ? <button type="button" data-testid="canonical-open-handoff" onClick={() => props.onOpenPiece?.("handoff")}>Consulter</button> : null}</div>
           </section>
           <section className="fig-canonical-section">
             <h3>Sources complémentaires</h3>
@@ -399,9 +481,9 @@ export function CanonicalBilanReading(props: {
             {(reading.sources.declaredByNora ?? []).map((item) => (
               <div className="fig-canonical-source" key={`${item.origin}-${item.label}`}><div><strong>{item.label}</strong><small>{originLabel(item.origin)}</small></div></div>
             ))}
-            {reading.restricted ? <p>Les sources devenues inaccessibles ne sont pas détaillées.</p> : consulted.map((item) => {
+            {reading.restricted ? <p>Les sources devenues inaccessibles ne sont pas détaillées.</p> : complementary.map((item) => {
               const git = gitFileConsultation(item.ref);
-              const title = git ? readableName(git.path) : consultedLabel(item.ref);
+              const title = sourceTitle(item.ref);
               const detail = [git ? git.path : item.ref, item.coverage === "PARTIAL" ? "consultation partielle" : "consultée", git ? shortSha(git.ref) : item.versionOrSha ? shortSha(item.versionOrSha) : null].filter(Boolean).join(" · ");
               return (
                 <div className="fig-canonical-source" key={`${item.ref}-${item.versionOrSha ?? ""}-${item.coverage}`}>
@@ -417,8 +499,16 @@ export function CanonicalBilanReading(props: {
               <small>Dépôt</small>
               <p>{reading.identity.repository || "Non établi"}</p>
               <small>Commit</small>
-              <p>{sha || "Non établi"}</p>
+              <p>{sha ? <code title={sha}>{shortSha(sha)}</code> : "Non établi"}</p>
             </div>
+            {reading.restricted ? null : (
+              <details className="fig-canonical-trace">
+                <summary>Détail technique</summary>
+                <p>Tentative {reading.identity.attemptId}</p>
+                {sha ? <p>{sha}</p> : null}
+                {consulted.map((item) => <p key={`${item.ref}-${item.versionOrSha ?? ""}`}><code>{item.ref}</code></p>)}
+              </details>
+            )}
           </section>
         </div>
       ) : null}
diff --git a/projects/sfia-studio-next/web/src/components/figma/ConsultationWindow.tsx b/projects/sfia-studio-next/web/src/components/figma/ConsultationWindow.tsx
index 0c31df156..db2173887 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ConsultationWindow.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ConsultationWindow.tsx
@@ -47,7 +47,7 @@ export function ConsultationWindow(props: {
           {props.subtitle ? <p className="fig-cv-kicker">{props.subtitle}</p> : null}
           <h2 id={titleId}>{props.title}</h2>
         </div>
-        <button type="button" className="fig-cv-link" data-testid="consultation-window-close" autoFocus onClick={props.onClose}>
+        <button type="button" className="fig-consultation-close" data-testid="consultation-window-close" autoFocus onClick={props.onClose}>
           Fermer
         </button>
       </header>
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index be931604b..0e0d8fb98 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -2298,7 +2298,7 @@ export function CursorRealizationSurface(props: {
                             <span className="fig-results-bilan-kicker">
                               {contract?.version != null ? `Contrat V${contract.version}` : "Contrat"}
                             </span>
-                            <span className="fig-results-bilan-title">
+                            <span className="fig-results-bilan-title" title={contract?.body.title || undefined}>
                               {contract?.body.title ||
                                 attemptActivityLabel(
                                   a.live.lastActivitySummary,
@@ -2323,7 +2323,7 @@ export function CursorRealizationSurface(props: {
           {inspecting && selectedAttempt ? (
             <ConsultationWindow
               title={viewerModel?.title || "Contrat autorisé"}
-              subtitle={selectedAttempt.plan.contractVersion != null ? `Version autorisée ${selectedAttempt.plan.contractVersion}. Le statut du contrat est distinct de l'état de la réalisation.` : "Le statut du contrat est distinct de l'état de la réalisation."}
+              subtitle={selectedAttempt.plan.contractVersion != null ? `Version historique autorisée ${selectedAttempt.plan.contractVersion}. L'état du contrat n'est pas l'état de la réalisation.` : "Version historique autorisée. L'état du contrat n'est pas l'état de la réalisation."}
               onClose={() => setInspection(false)}
               testId="results-contract-window"
             >
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 5ae8f8e76..91b16be6a 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -8730,14 +8730,89 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   gap: 12px;
   margin: 10px 0 0;
 }
+.fig-canonical-jump {
+  padding: 8px 18px 10px;
+  border-bottom: 1px solid #2b3850;
+}
 .fig-canonical-jump button {
   background: none;
   border: 0;
-  color: #a9a2ff;
-  padding: 0;
+  border-bottom: 2px solid transparent;
+  color: #a3b0c7;
+  padding: 4px 0;
   font-size: 12px;
   cursor: pointer;
 }
+.fig-canonical-jump button.is-active {
+  color: #f3f5ff;
+  border-bottom-color: #7477ed;
+}
+.fig-canonical-jump button:focus-visible {
+  outline: 2px solid #a9a2ff;
+  outline-offset: 3px;
+}
+.fig-bilan-meta-row {
+  display: flex;
+  align-items: flex-start;
+  justify-content: space-between;
+  gap: 12px;
+  flex-wrap: wrap;
+}
+.fig-bilan-meta-row .fig-bilan-nora-actions {
+  margin-left: auto;
+}
+.fig-canonical-discuss {
+  background: #7477ed !important;
+  color: #0f1420 !important;
+  font-weight: 700;
+}
+.fig-results-bilans-list .fig-tree-title {
+  font-size: 13px;
+  font-weight: 600;
+  line-height: 1.35;
+}
+.fig-results-bilans-list .fig-results-bilan-card {
+  padding: 6px 8px;
+  gap: 2px;
+  border-radius: 6px;
+}
+.fig-results-bilans-list .fig-results-bilan-title {
+  font-size: 13px;
+  font-weight: 550;
+}
+.fig-results-bilans-list .fig-results-bilan-meta,
+.fig-results-bilans-list .fig-results-bilan-kicker {
+  font-size: 11px;
+}
+.fig-results-bilans-list ul.fig-results-bilans-ul {
+  margin-left: 12px;
+  padding-left: 12px;
+  border-left: 1px solid #2b3850;
+}
+.fig-canonical-trace {
+  margin-top: 10px;
+}
+.fig-canonical-trace summary {
+  cursor: pointer;
+  color: #a3b0c7;
+  font-size: 12px;
+}
+.fig-canonical-trace p,
+.fig-canonical-trace code {
+  overflow-wrap: anywhere;
+  font-size: 12px;
+}
+.fig-consultation-close {
+  background: #7477ed;
+  color: #0f1420;
+  border: 0;
+  border-radius: 8px;
+  padding: 8px 14px;
+  font-weight: 700;
+}
+.fig-consultation-window .fig-cv-title {
+  display: none;
+}
 .fig-canonical-stats {
   display: grid;
   grid-template-columns: 1fr 1fr;
@@ -8782,7 +8857,6 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   font-weight: 650;
 }
 .fig-canonical-reading .safe-md {
-  max-width: 68ch;
   overflow-wrap: anywhere;
 }
 .fig-canonical-reading .safe-md h1,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
index 043ce5999..669316101 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
@@ -35,7 +35,7 @@ export function buildRealizationBilanTool(input: { pilotId: string; projectId: s
   return tool({
     name: "submit_realization_bilan",
     description:
-      "Capture the canonical bilan of one realization attempt. Five texts. synthesis is a short orientation. analysis is the substantive examination: confront the authorized contract with the restitutions actually consulted, explain the findings, distinguish declarations from observed facts, and use Markdown headings, lists or tables only when they make the reasoning clearer. A simple realization may stay short. A complex one must not be reduced to a paraphrase of the synthesis. gaps, impact and recommendation stay separate. references may carry declared checks with their origin; a declaration is not a Studio verification. operation=create captures the first bilan. operation=complement adds a dated note. operation=rectify replaces the current appreciation. This call does not write. Do not tell the pilot that the bilan is recorded or not recorded. Studio states that durable result once, after it still owns the turn. Do not use this tool for a contract, a human decision, or a Cursor dispatch. A consultation does not call it.",
+      "Capture the canonical bilan of one realization attempt. Five texts. synthesis is a short orientation. analysis is the substantive examination: confront the authorized contract with the restitutions actually consulted, explain the findings, and distinguish declarations from observed facts. Write short paragraphs. Use a Markdown heading when a part of the reasoning changes, a list when several findings, gaps or consequences are enumerable, and a table when comparing several items is clearer than prose. Do not add a heading, list or table that does not help. Do not impose a fixed number of sections, bullets or words. A simple realization may stay short. A complex one must not be reduced to a paraphrase of the synthesis. gaps, impact and recommendation stay separate. references may carry declared checks with their origin; a declaration is not a Studio verification. operation=create captures the first bilan. operation=complement adds a dated note. operation=rectify replaces the current appreciation. This call does not write. Do not tell the pilot that the bilan is recorded or not recorded. Studio states that durable result once, after it still owns the turn. Do not use this tool for a contract, a human decision, or a Cursor dispatch. A consultation does not call it.",
     parameters: z.object({
       attemptId: z.string().min(3).max(200),
       operation: z.enum(["create", "complement", "rectify"]),
diff --git a/projects/sfia-studio-next/web/tests/unit/canonical-bilan-presentation.test.ts b/projects/sfia-studio-next/web/tests/unit/canonical-bilan-presentation.test.ts
index ace77061f..cea28d6ab 100644
--- a/projects/sfia-studio-next/web/tests/unit/canonical-bilan-presentation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/canonical-bilan-presentation.test.ts
@@ -4,9 +4,12 @@ import {
   gitTargetForReference,
   observationLabel,
   observedFileCount,
+  ownerListCaption,
+  pieceKindOfRef,
   productionReadDecision,
   proofLimitLabel,
   shortSha,
+  sourceTitle,
   uniqueConsultedSources,
 } from "@/components/figma/CanonicalBilanReading";

@@ -44,6 +47,17 @@ describe("bilan presentation", () => {
     expect(observedFileCount([])).toBeNull();
   });

+  it("distinguishes an unknown test list from an empty one", () => {
+    expect(ownerListCaption(undefined, "declared")).toBe("Aucune déclaration structurée recensée");
+    expect(ownerListCaption({ state: "unknown", items: [] }, "declared")).toBe("Aucune déclaration structurée recensée");
+    expect(ownerListCaption({ state: "empty", items: [] }, "captured")).toBe("Aucune preuve capturée");
+    expect(ownerListCaption({ state: "not_applicable", items: [] }, "declared")).toBe("Non applicable");
+    expect(ownerListCaption({ state: "listed", items: ["vitest"] }, "declared")).toBe("vitest");
+    expect(pieceKindOfRef("d8:read_authorized_contract:tctr_1")).toBe("contract");
+    expect(pieceKindOfRef("d8:read_studio_qualification:efx_1")).toBeNull();
+    expect(sourceTitle("d8:read_studio_qualification:efx_1")).toBe("Qualification Studio historique");
+  });
+
   it("keeps Nora references out of the owner test facts", () => {
     const owner = { testsDeclared: "Non établi", testsCaptured: "Non établi" };
     const nora = [{ label: "15 tests déclarés réussis", origin: "cursor_declaration" }, { label: "Contrat V2", origin: "nora_consultation" }];
```
Lignes de diff réduites à vide pour le contrôle d'espaces : 15.
