# N07 — Dernières réserves du lot B

Date : 2026-12-14 00:04 CET
Cycle : 8 — Delivery. Profil STANDARD. Typologie RUN. SFIA v2.6. SEF v0.2.
Jalon R5. Macro-lot ML5. Capacité N07. Sous-cycle : finalisation du cycle 3. Lot B.

## Git Truth

Repository mcleland147/sfia-workspace.
Branche technique feat/next-realization-bilan.
Entrée : a93a442e9aae772e8d401a923e3d48ce1d344eaa. Arbre web abfd640ebfb4c2d3f203e3b76269709eaa475336.
Candidat publié : 346376666be3707b059a3799fe61bdcc1157d3f5.
Arbre web : a8cad6cfc52a91f14f6dd50c9697e70872a6a8ef.
origin/main : 3532536d2a224611e99ea77f83d17d3880c1f7ca, ancêtre, non mergé.
Branche documentaire docs/next-realization-bilan : 354b1c94345f0178dcc89de851d55230e69322b7, lue, non mergée.
Handoff d'entrée : 64c724b293c4d7e18109c9756b9ef5723dc4ffd4, blob 6671b9f98fe777c481ebc61d27c60a4cf8232766.
Publication : fast-forward a93a442e9..346376666. Aucun amend, rebase, reset, force push, PR ou merge.
Diff : 9 fichiers, +187 / −41.

## Sources lues

Méthode et gouvernance déjà établies sur main. Documentation N07 au SHA 354b1c94, notamment le contrat de finition §12 et la référence HTML V0.14 §4.7. Dernier handoff 64c724b29. Lecteurs D8 et projection du bilan relus pour les formats réellement produits. Aucune capture d'écran du 13 décembre n'était disponible dans le dépôt : les constats humains sont pris comme donnés par le mandat, sans prétendre les avoir revus.

## Contrat visuel limité

Menu secondaire : cinq accès répartis sur la largeur utile, distincts des trois onglets, marqueur actif conservé, un seul document et un seul défilement.
Section active : le bas du document sélectionne la dernière section ; un clic place le titre sous l'en-tête fixe.
Bouton Consulter : même classe fig-cv-link dans Livrables et dans Sources.
Pièces : contrat, rapport SDK, handoff et productions restent distincts. Le détail technique repliable conserve les références non reprises dans la lecture principale.

## Causes

Le marqueur de section prenait la dernière section dont le haut avait franchi 36 px. Une recommandation courte en bas de page ne franchissait jamais ce seuil.
Le bouton Consulter des livrables était un texte sans la classe déjà utilisée pour les sources.
pieceKindOfRef comparait seulement la catégorie. Toute consultation de contrat, de SDK ou de handoff était attribuée à la pièce affichée, puis retirée des sources complémentaires.
handoffPieceConsulted acceptait les préfixes handoff-report: et d8:read_realization_handoff_report: sans l'identifiant du handoff cible.

## Corrections

Nouveau module pur piece-consultation.ts, sans accès base. La projection et l'interface l'utilisent. Aucune persistance, aucune migration, aucune lecture Git ajoutée.

Contrat : technical-contract:id, d8:read_authorized_contract:id, contract:id, contract:id@…. L'identifiant doit être celui du contrat détenu. Si les deux côtés portent une empreinte hexadécimale d'au moins 16 caractères et qu'aucune n'est préfixe de l'autre, la consultation n'est pas attribuée. Une version courte telle que « 1 » ne rejette pas un contrat identifié. Deux contrats V2 d'identifiants différents restent distincts.

SDK : sdk-report:attemptId, d8:read_sdk_original_report:attemptId, realization:attemptId:sdk et realization:attemptId:sdk@…. Une autre tentative ne correspond pas.

Handoff : realization:attemptId:handoff, ou handoff-report:handoffId et d8:read_realization_handoff_report:handoffId seulement lorsque l'identifiant détenu est connu. Un préfixe seul ne correspond pas. Le statut reçu ou incomplet reste un fait distinct de la consultation.

Couverture : seules CONSULTED et PARTIAL comptent. Une CONSULTED sur la même identité donne « consulté ». Plusieurs PARTIAL restent « consultation partielle ». Une lecture refusée ou introuvable n'est pas une consultation.

Répétitions : une référence est retirée des sources complémentaires seulement si elle a été rattachée à la pièce exacte. Une autre pièce reste visible. Aucun rapprochement par similarité de libellé.

Menu : grille auto-fit sur la largeur. En bas de défilement, la dernière section devient active. Le clic règle le défilement du conteneur interne. L'état actif est une chaîne, réinitialisée avec le bilan affiché par le rendu.

## Identités insuffisantes

Sans identifiant de contrat, aucune consultation n'est attribuée au contrat. Sans identifiant de handoff, seul le rattachement realization:attemptId:handoff est retenu. Une référence historique qui ne porte pas ces identités reste dans les sources complémentaires, avec sa limite. Aucun bilan historique n'est réécrit.

## Formats historiques pris en charge

technical-contract:, d8:read_authorized_contract:, contract: et contract:id@version.
sdk-report:, d8:read_sdk_original_report:, realization:attempt:sdk.
handoff-report:, d8:read_realization_handoff_report:, realization:attempt:handoff.
Les autres références autorisées restent affichées sans être fondues dans ces trois pièces.

## Tests

Présentation : 6 tests passés, dont contrat exact partiel, autre identifiant, empreinte divergente, SDK d'une autre tentative, handoff exact, autre handoff, préfixe sans identifiant, autre tentative, deux lectures partielles.
PostgreSQL realization-bilan : 20 passés au premier passage. Aucun retest.
Typecheck source : 0 erreur après correction du type du marqueur. Les erreurs historiques de tests ne sont pas reprises.
Build de production : exit 0. BUILD_ID t9NOnVhinl6_NDkAgi0SL.

## Preuves visuelles

Aucune session authentifiée de Morris n'a été utilisée. Aucune capture runtime du menu réparti ni du marqueur en bas de document n'a été produite dans ce cycle.
REVIEW INCONCLUSIVE — RUNTIME SCREENSHOT REQUIRED.

## Validation cognitive d'entrée

COG-01 LIVE HQA ACCEPTED — PROCURA OBSERVED SCENARIO.
Ce constat appartient à la recette humaine déjà faite. Il n'est pas rejoué ici et ne prouve pas l'exhaustivité des sources.

## Publication source DEV

SHA 346376666be3707b059a3799fe61bdcc1157d3f5.
Arbre web a8cad6cfc52a91f14f6dd50c9697e70872a6a8ef.
Push fast-forward sur feat/next-realization-bilan.
Le code testé est le code publié. .tmp-sfia-review/ reste non versionné.

## Livraison RECETTE

URL http://127.0.0.1:3200
SHA 346376666be3707b059a3799fe61bdcc1157d3f5
BUILD_ID t9NOnVhinl6_NDkAgi0SL
PID 33407
Worktree /Users/morris/Projects/sfia-wt-next-recette-identity-20261213
Mode next start. Lane RECETTE.
Version technique 0.0.0-dev. Schéma 032_human_expression_anchor. Aucune migration.
/login 200. /api/projects 404. /api/portfolio 401.
DEV inchangé : PID 95067, next dev, port 3100.

Données mesurées avant bascule et inchangées après :
projets 34, messages 1039, tentatives 21, qualifications 7, contrats 22, handoffs 8, liens Git 24.
La qualification historique rqual_e67d971b mesure toujours 6175 caractères.
Le passage de 6 à 7 qualifications et de 1037 à 1039 messages est antérieur à cette bascule. Il est conservé.

Sauvegarde : ~/.local/share/sfia-studio-next/backups/recette-before-identity-20261214-000100.dump
Taille 2883201 octets.
SHA-256 d7809d84c623ea95742eab8980865d4ef1ec379a2dd655c25c72d0d6c77bb1dc
TOC pg_restore -l : 414 lignes. Restauration non exécutée.

Rollback : worktree sfia-wt-next-recette-polish-20261213, SHA a93a442e9aae772e8d401a923e3d48ce1d344eaa, BUILD_ID 8ZsZ9-s8a6mbNeIG1QfkW. Non réactivé.

## Réserves

La conformité visuelle du menu et du marqueur n'est pas observée dans une session Morris.
Le rapport SDK est identifié par la tentative. Le contrat, lui, refuse une empreinte divergente. Cette différence suit les formats détenus : le rapport original est celui de la tentative.
LOT A ACCEPTED WITH RESERVES — HQA.
LOT B non réceptionné. Cycle 3 non réceptionné. Cycle 4 non ouvert.
N08 non exécuté. R6 non démarré. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
TRA-01 et CA07/S6 restent différés.

## Contrôles Morris

R01 menu réparti. R02 recommandation et section active. R03 retour synthèse. R04 boutons Consulter. R05 sources sans fusion injustifiée. R06 pièce exacte et portée. R07 détail technique. R08 Travail agrandi.
Supports déjà produits : refus d'approbation Procura V2, éligibilité des approbateurs V2, composant autonome V3, document technique des refus V2. Aucune nouvelle production.

## Verdict

RECETTE DELIVERED — MORRIS FINAL ACCEPTANCE PENDING.
READY WITH RESERVES.
La réception du lot B et du cycle 3 appartient à Morris.

## Diff complet

```
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index 4958f6bb6..8e86d304f 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -193,6 +193,10 @@ Le GO de construction du cycle 1 ne ferme aucune réserve du §12. La lecture d'

 La régularisation du même cycle relie l'extension à une limite de lecture constatée, fait tenir les métadonnées dans la page, et débite les index. Elle ne ferme pas les réserves ci-dessus.

+## 29. Identité des pièces N07 — 13/12/2026
+
+Une consultation d'une autre pièce n'est plus attribuée à la pièce affichée. COG-01 reste accepté sur le scénario Procura observé. Revue visuelle finale encore à faire par Morris.
+
 ## 28. Finition de lecture N07 — 13/12/2026

 Largeur, navigation et arbre ajustés. Les tests non structurés ne sont plus dits absents. La consigne de rédaction concerne les futurs bilans. Revue visuelle de session encore à faire par Morris.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index ed3f2f3ad..9a50d2a64 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -919,6 +919,10 @@ As-built de ce cycle : une conversation ordinaire peut lire une réalisation per

 Régularisation du même cycle, sans nouveau chantier : l'extension n'est accordée que sur une limite de lecture constatée, le solde à zéro, l'offset réel et l'empreinte. La page réduit le texte pour garder les métadonnées. Les index débitent le budget. Le journal de sources distingue une tentative listée d'un résultat lu. Les spécialistes ne reçoivent pas ces lecteurs. La limite de huit pages reste un garde-fou transitoire, pas une politique de plafond.

+## 59. N07 identité des pièces — 13/12/2026
+
+Rapprochement par identifiant exact. Couverture partielle conservée. Menu de sections réparti. Bouton Consulter commun. Branche documentaire 354b1c94 non mergée.
+
 ## 58. N07 finition de lecture — 13/12/2026

 Pleine largeur, menu de sections persistant, arbre allégé, actions à droite, libellés de tests distincts, sources regroupées, consigne éditoriale du seul outil de bilan. Branche documentaire 354b1c94 non mergée. RECETTE du commit de cette section.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 630118e1f..2f2e0cb05 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 13/12/2026 — N07 identité des pièces et menu de sections
+
+Une consultation n'est rattachée à une pièce que si l'identité détenue correspond. Une lecture partielle reste partielle. Le menu des sections occupe la largeur du panneau, et la dernière section est reconnue en bas du document. Version `0.0.0-dev`. NO RELEASE. La réponse cognitive déjà observée sur Procura n'est pas rejouée.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 finition de lecture et livraison RECETTE

 Le texte du bilan utilise la largeur du panneau. La navigation des sections reste visible pendant la lecture. L'arborescence est plus légère. Les tests sans déclaration structurée ne sont plus présentés comme une absence de test. Les futurs bilans reçoivent une consigne de rédaction plus structurée, sans changement du contrat de sortie. Version `0.0.0-dev`. NO RELEASE.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 9c49c1e0b..86c6699f9 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## ÉTAT COURANT — 13/12/2026 — N07 provenance des pièces, revue finale en attente
+
+La consultation affichée suit l'identité exacte détenue. La qualité cognitive du scénario Procura déjà observé n'est pas rejouée. LOT A reste accepté avec réserves.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 finition livrée, revue visuelle finale en attente

 La lecture du bilan est élargie et la navigation des sections reste en place. La qualité rédactionnelle des futurs bilans n'est pas encore observée en production réelle. LOT A reste accepté avec réserves.
diff --git a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
index ee872ca59..dc7c2361f 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
@@ -3,6 +3,7 @@
 import { useEffect, useId, useRef, useState } from "react";
 import { SafeMarkdown } from "@/components/SafeMarkdown";
 import { ConsultationWindow } from "@/components/figma/ConsultationWindow";
+import { coverageCaption, matchPieceConsultation } from "@/domains/proofs/piece-consultation";

 export const CANONICAL_BILAN_TABS = {
   analyse: "Analyse Nora",
@@ -25,6 +26,7 @@ export type CanonicalBilanReadingData = {
     contractId?: string | null;
     contractKey?: string | null;
     contractVersion?: number | null;
+    contractFingerprint?: string | null;
     status?: string | null;
     workSha?: string | null;
     repository?: string | null;
@@ -52,6 +54,7 @@ export type CanonicalBilanReadingData = {
     handoffStatus?: string | null;
     handoffDetained: boolean;
     handoffConsulted: boolean;
+    handoffId?: string | null;
     consulted: Array<{ ref: string; coverage: string; versionOrSha?: string | null }> | null;
     declaredByNora: Array<{ label: string; origin: string }> | null;
     provenanceLimit: string | null;
@@ -153,13 +156,6 @@ export function ownerListCaption(list: FactList | undefined, role: "declared" |
   return list.items.join(", ");
 }

-export function pieceKindOfRef(ref: string): "contract" | "sdk" | "handoff" | null {
-  if (/read_authorized_contract|^(?:technical-contract|contract):/.test(ref)) return "contract";
-  if (/read_sdk_original_report|^sdk-report:/.test(ref)) return "sdk";
-  if (/read_realization_handoff_report|^handoff-report:/.test(ref)) return "handoff";
-  return null;
-}
-
 export function sourceTitle(ref: string): string {
   if (ref.includes("read_studio_qualification") || ref.startsWith("studio-qualification:") || ref.startsWith("d8:read_studio_qualification:")) {
     return "Qualification Studio historique";
@@ -264,7 +260,7 @@ export function CanonicalBilanReading(props: {
   onCloseOriginal?: () => void;
 }) {
   const [tab, setTab] = useState<CanonicalBilanTab>(props.initialTab ?? "analyse");
-  const [activeSection, setActiveSection] = useState("synthesis");
+  const [activeSection, setActiveSection] = useState<string>("synthesis");
   const scrollRef = useRef<HTMLDivElement>(null);
   const scope = useId().replace(/:/g, "");
   const sectionIds = {
@@ -285,12 +281,23 @@ export function CanonicalBilanReading(props: {
   const sha = reading.identity.workSha?.trim() || null;
   const sameTitle = (reading.identity.interventionTitle || "").trim().toLowerCase() === (reading.identity.contractTitle || "").trim().toLowerCase()
     && Boolean(reading.identity.contractTitle?.trim());
-  const pieceCoverage = {
-    contract: consulted.some((item) => pieceKindOfRef(item.ref) === "contract"),
-    sdk: consulted.some((item) => pieceKindOfRef(item.ref) === "sdk"),
-    handoff: consulted.some((item) => pieceKindOfRef(item.ref) === "handoff"),
-  };
-  const complementary = consulted.filter((item) => pieceKindOfRef(item.ref) == null);
+  const contractPiece = matchPieceConsultation({
+    kind: "contract",
+    attemptId: reading.identity.attemptId,
+    contractId: reading.identity.contractId,
+    contractFingerprint: reading.identity.contractFingerprint,
+  }, consulted);
+  const sdkPiece = matchPieceConsultation({
+    kind: "sdk",
+    attemptId: reading.identity.attemptId,
+  }, consulted);
+  const handoffPiece = matchPieceConsultation({
+    kind: "handoff",
+    attemptId: reading.identity.attemptId,
+    handoffId: reading.sources.handoffId,
+  }, consulted);
+  const absorbed = new Set([...contractPiece.refs, ...sdkPiece.refs, ...handoffPiece.refs]);
+  const complementary = consulted.filter((item) => !absorbed.has(item.ref));
   useEffect(() => {
     const scroller = scrollRef.current;
     if (!scroller || tab !== "analyse" || !analysis) return;
@@ -303,11 +310,17 @@ export function CanonicalBilanReading(props: {
       ...(analysis.complements.length > 0 ? [["complements", sectionIds.complements] as const] : []),
     ] as const;
     const onScroll = () => {
-      const top = scroller.getBoundingClientRect().top;
-      let current = "synthesis";
+      const box = scroller.getBoundingClientRect();
+      const maxScroll = scroller.scrollHeight - scroller.clientHeight;
+      if (maxScroll > 8 && scroller.scrollTop >= maxScroll - 4) {
+        setActiveSection(keys[keys.length - 1][0]);
+        return;
+      }
+      const marker = box.top + 28;
+      let current: string = keys[0][0];
       for (const [key, id] of keys) {
         const node = document.getElementById(id);
-        if (node && node.getBoundingClientRect().top - top <= 36) current = key;
+        if (node && node.getBoundingClientRect().top <= marker) current = key;
       }
       setActiveSection(current);
     };
@@ -431,7 +444,7 @@ export function CanonicalBilanReading(props: {
                         <td><span className="fig-canonical-name">{readableName(fact.reference)}</span><small>{fact.reference}</small></td>
                         <td>{observationLabel(fact.observation)}{limit ? <small>{limit}</small> : null}</td>
                         <td>{proofLabel(fact.proofLevel)}</td>
-                        <td>{git && props.onOpenGitFile ? <button type="button" data-testid="canonical-open-deliverable" onClick={() => props.onOpenGitFile?.(git)}>Consulter</button> : git ? null : <small>Identité exacte non établie</small>}</td>
+                        <td>{git && props.onOpenGitFile ? <button type="button" className="fig-cv-link" data-testid="canonical-open-deliverable" onClick={() => props.onOpenGitFile?.(git)}>Consulter</button> : git ? null : <small>Identité exacte non établie</small>}</td>
                       </tr>
                     );
                   })}
@@ -470,9 +483,9 @@ export function CanonicalBilanReading(props: {
           <section className="fig-canonical-section">
             <h3>Restitutions et pièces</h3>
             <p className="fig-cv-meta">Retrouver les originaux. Une pièce détenue n&apos;est pas une preuve de conformité.</p>
-            <div className="fig-canonical-source"><div><strong>Contrat autorisé</strong><small>{[reading.identity.contractVersion != null ? `Version ${reading.identity.contractVersion}` : "Version non établie", pieceCoverage.contract ? "consulté" : null].filter(Boolean).join(" · ")}</small></div>{props.onOpenContract ? <button type="button" onClick={props.onOpenContract}>Consulter</button> : null}</div>
-            <div className="fig-canonical-source"><div><strong>Rapport SDK original</strong><small>{[reading.sources.sdkAvailable ? "Disponible" : "Non établi", pieceCoverage.sdk ? "consulté" : null].filter(Boolean).join(" · ")}</small></div>{reading.sources.sdkAvailable && props.onOpenPiece ? <button type="button" data-testid="canonical-open-sdk" onClick={() => props.onOpenPiece?.("sdk")}>Consulter</button> : null}</div>
-            <div className="fig-canonical-source" data-testid="canonical-handoff"><div><strong>Review Handoff</strong><small>{[handoffCaption(reading.sources.handoffStatus, reading.sources.handoffDetained), reading.sources.handoffConsulted || pieceCoverage.handoff ? "consulté" : null].filter(Boolean).join(" · ")}</small></div>{reading.sources.handoffDetained && props.onOpenPiece ? <button type="button" data-testid="canonical-open-handoff" onClick={() => props.onOpenPiece?.("handoff")}>Consulter</button> : null}</div>
+            <div className="fig-canonical-source"><div><strong>Contrat autorisé</strong><small>{[reading.identity.contractVersion != null ? `Version ${reading.identity.contractVersion}` : "Version non établie", coverageCaption(contractPiece.coverage)].filter(Boolean).join(" — ")}</small></div>{props.onOpenContract ? <button type="button" className="fig-cv-link" onClick={props.onOpenContract}>Consulter</button> : null}</div>
+            <div className="fig-canonical-source"><div><strong>Rapport SDK original</strong><small>{[reading.sources.sdkAvailable ? "Disponible" : "Non établi", coverageCaption(sdkPiece.coverage)].filter(Boolean).join(" — ")}</small></div>{reading.sources.sdkAvailable && props.onOpenPiece ? <button type="button" className="fig-cv-link" data-testid="canonical-open-sdk" onClick={() => props.onOpenPiece?.("sdk")}>Consulter</button> : null}</div>
+            <div className="fig-canonical-source" data-testid="canonical-handoff"><div><strong>Review Handoff</strong><small>{[handoffCaption(reading.sources.handoffStatus, reading.sources.handoffDetained), coverageCaption(handoffPiece.coverage) ?? (reading.sources.handoffConsulted ? "consulté" : null)].filter(Boolean).join(" — ")}</small></div>{reading.sources.handoffDetained && props.onOpenPiece ? <button type="button" className="fig-cv-link" data-testid="canonical-open-handoff" onClick={() => props.onOpenPiece?.("handoff")}>Consulter</button> : null}</div>
           </section>
           <section className="fig-canonical-section">
             <h3>Sources complémentaires</h3>
@@ -488,7 +501,7 @@ export function CanonicalBilanReading(props: {
               return (
                 <div className="fig-canonical-source" key={`${item.ref}-${item.versionOrSha ?? ""}-${item.coverage}`}>
                   <div><strong>{title}</strong><small>{detail}</small></div>
-                  {git && props.onOpenGitFile ? <button type="button" data-testid="canonical-open-git" onClick={() => props.onOpenGitFile?.(git)}>Consulter</button> : null}
+                  {git && props.onOpenGitFile ? <button type="button" className="fig-cv-link" data-testid="canonical-open-git" onClick={() => props.onOpenGitFile?.(git)}>Consulter</button> : null}
                 </div>
               );
             })}
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 91b16be6a..bce167f51 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -8725,12 +8725,10 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   overscroll-behavior: contain;
 }
 .fig-canonical-jump {
-  display: flex;
-  flex-wrap: wrap;
-  gap: 12px;
-  margin: 10px 0 0;
-}
-.fig-canonical-jump {
+  display: grid;
+  grid-template-columns: repeat(auto-fit, minmax(7.5rem, 1fr));
+  gap: 8px 12px;
+  margin: 0;
   padding: 8px 18px 10px;
   border-bottom: 1px solid #2b3850;
 }
@@ -8739,8 +8737,9 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   border: 0;
   border-bottom: 2px solid transparent;
   color: #a3b0c7;
-  padding: 4px 0;
+  padding: 6px 4px;
   font-size: 12px;
+  text-align: center;
   cursor: pointer;
 }
 .fig-canonical-jump button.is-active {
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/piece-consultation.ts b/projects/sfia-studio-next/web/src/domains/proofs/piece-consultation.ts
new file mode 100644
index 000000000..9916cdd13
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/proofs/piece-consultation.ts
@@ -0,0 +1,80 @@
+/**
+ * Exact piece identity for a consulted reference.
+ * A category prefix is not enough.
+ */
+
+export type ConsultedPieceRef = {
+  ref: string;
+  coverage: string;
+  versionOrSha?: string | null;
+};
+
+export type PieceConsultationTarget = {
+  kind: "contract" | "sdk" | "handoff";
+  attemptId: string;
+  contractId?: string | null;
+  contractFingerprint?: string | null;
+  handoffId?: string | null;
+};
+
+export type PieceConsultation = {
+  matched: boolean;
+  coverage: "consulted" | "partial" | null;
+  refs: string[];
+};
+
+function fingerprintDiverges(recorded: string | null | undefined, expected: string | null | undefined): boolean {
+  const left = recorded?.trim() ?? "";
+  const right = expected?.trim() ?? "";
+  if (!/^[0-9a-f]{16,}$/i.test(left) || !/^[0-9a-f]{16,}$/i.test(right)) return false;
+  const a = left.toLowerCase();
+  const b = right.toLowerCase();
+  return a !== b && !a.startsWith(b) && !b.startsWith(a);
+}
+
+function refMatches(item: ConsultedPieceRef, target: PieceConsultationTarget): boolean {
+  const ref = item.ref.trim();
+  if (target.kind === "contract") {
+    const id = target.contractId?.trim();
+    if (!id) return false;
+    const exact = ref === `technical-contract:${id}`
+      || ref === `d8:read_authorized_contract:${id}`
+      || ref === `contract:${id}`
+      || ref.startsWith(`contract:${id}@`);
+    if (!exact || fingerprintDiverges(item.versionOrSha, target.contractFingerprint)) return false;
+    return true;
+  }
+  if (target.kind === "sdk") {
+    const attemptId = target.attemptId.trim();
+    const exact = ref === `sdk-report:${attemptId}`
+      || ref === `d8:read_sdk_original_report:${attemptId}`
+      || ref === `realization:${attemptId}:sdk`
+      || ref.startsWith(`realization:${attemptId}:sdk@`);
+    return exact;
+  }
+  const attemptId = target.attemptId.trim();
+  const handoffId = target.handoffId?.trim();
+  const attemptScoped = ref === `realization:${attemptId}:handoff` || ref.startsWith(`realization:${attemptId}:handoff@`);
+  const identified = Boolean(handoffId) && (
+    ref === `handoff-report:${handoffId}` || ref === `d8:read_realization_handoff_report:${handoffId}`
+  );
+  return attemptScoped || identified;
+}
+
+export function matchPieceConsultation(
+  target: PieceConsultationTarget,
+  consulted: ConsultedPieceRef[] | null | undefined,
+): PieceConsultation {
+  const hits = (consulted ?? []).filter((item) =>
+    (item.coverage === "CONSULTED" || item.coverage === "PARTIAL") && refMatches(item, target),
+  );
+  if (hits.length === 0) return { matched: false, coverage: null, refs: [] };
+  const coverage = hits.some((item) => item.coverage === "CONSULTED") ? "consulted" : "partial";
+  return { matched: true, coverage, refs: hits.map((item) => item.ref) };
+}
+
+export function coverageCaption(coverage: "consulted" | "partial" | null): string | null {
+  if (coverage === "consulted") return "consulté";
+  if (coverage === "partial") return "consultation partielle";
+  return null;
+}
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
index c69bf012f..71b7735df 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
@@ -4,6 +4,7 @@
  */

 import { createHash } from "node:crypto";
+import { matchPieceConsultation } from "./piece-consultation";
 import { and, eq, sql } from "drizzle-orm";
 import { db } from "@/db/client";
 import {
@@ -841,14 +842,16 @@ async function derivedSourcesRestricted(
   return false;
 }

-export function handoffPieceConsulted(bilan: RealizationBilan | null, attemptId: string): boolean {
-  return Boolean(bilan?.consulted?.some((item) => {
-    if (item.coverage !== "CONSULTED" && item.coverage !== "PARTIAL") return false;
-    return item.ref === `realization:${attemptId}:handoff`
-      || item.ref.startsWith(`realization:${attemptId}:handoff@`)
-      || item.ref.startsWith("handoff-report:")
-      || item.ref.startsWith("d8:read_realization_handoff_report:");
-  }));
+export function handoffPieceConsulted(
+  bilan: RealizationBilan | null,
+  attemptId: string,
+  handoffId?: string | null,
+): boolean {
+  return matchPieceConsultation({
+    kind: "handoff",
+    attemptId,
+    handoffId,
+  }, bilan?.consulted ?? []).matched;
 }

 export function fingerprintBilanAdmission(input: {
@@ -1242,8 +1245,9 @@ export async function consultRealizationBilan(input: { pilotId: string; projectI
     sources: {
       sdkAvailable: access.sdkAuthorized,
       handoffStatus: access.handoff?.status ?? null,
+      handoffId: access.handoff?.id ?? null,
       handoffDetained: Boolean(access.handoff),
-      handoffConsulted: handoffPieceConsulted(bilan ?? null, input.attemptId),
+      handoffConsulted: handoffPieceConsulted(bilan ?? null, input.attemptId, access.handoff?.id ?? null),
       consulted: restricted ? null : bilan?.consulted ?? null,
       declaredByNora: bilan?.references ?? null,
       provenanceLimit: bilan && bilan.consulted == null ? "CONSULTED_SOURCES_NOT_RECORDED" : null,
diff --git a/projects/sfia-studio-next/web/tests/unit/canonical-bilan-presentation.test.ts b/projects/sfia-studio-next/web/tests/unit/canonical-bilan-presentation.test.ts
index cea28d6ab..54d843873 100644
--- a/projects/sfia-studio-next/web/tests/unit/canonical-bilan-presentation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/canonical-bilan-presentation.test.ts
@@ -1,11 +1,11 @@
 import { describe, expect, it } from "vitest";
+import { coverageCaption, matchPieceConsultation } from "@/domains/proofs/piece-consultation";
 import {
   fileFactsForInventory,
   gitTargetForReference,
   observationLabel,
   observedFileCount,
   ownerListCaption,
-  pieceKindOfRef,
   productionReadDecision,
   proofLimitLabel,
   shortSha,
@@ -53,8 +53,42 @@ describe("bilan presentation", () => {
     expect(ownerListCaption({ state: "empty", items: [] }, "captured")).toBe("Aucune preuve capturée");
     expect(ownerListCaption({ state: "not_applicable", items: [] }, "declared")).toBe("Non applicable");
     expect(ownerListCaption({ state: "listed", items: ["vitest"] }, "declared")).toBe("vitest");
-    expect(pieceKindOfRef("d8:read_authorized_contract:tctr_1")).toBe("contract");
-    expect(pieceKindOfRef("d8:read_studio_qualification:efx_1")).toBeNull();
+    const target = { attemptId: "efx_target", contractId: "tctr_target", contractFingerprint: "a".repeat(64), handoffId: "rhf_target" };
+    expect(matchPieceConsultation({ ...target, kind: "contract" }, [
+      { ref: "technical-contract:tctr_target", coverage: "PARTIAL", versionOrSha: "a".repeat(64) },
+    ]).coverage).toBe("partial");
+    expect(matchPieceConsultation({ ...target, kind: "contract" }, [
+      { ref: "technical-contract:tctr_other", coverage: "CONSULTED", versionOrSha: "a".repeat(64) },
+    ]).matched).toBe(false);
+    expect(matchPieceConsultation({ ...target, kind: "contract" }, [
+      { ref: "technical-contract:tctr_target", coverage: "CONSULTED", versionOrSha: "b".repeat(64) },
+    ]).matched).toBe(false);
+    expect(matchPieceConsultation({ ...target, kind: "sdk" }, [
+      { ref: "sdk-report:efx_target", coverage: "CONSULTED" },
+    ]).coverage).toBe("consulted");
+    expect(matchPieceConsultation({ ...target, kind: "sdk" }, [
+      { ref: "sdk-report:efx_other", coverage: "CONSULTED" },
+    ]).matched).toBe(false);
+    expect(matchPieceConsultation({ ...target, kind: "handoff" }, [
+      { ref: "handoff-report:rhf_target", coverage: "CONSULTED" },
+    ]).coverage).toBe("consulted");
+    expect(matchPieceConsultation({ ...target, kind: "handoff" }, [
+      { ref: "handoff-report:rhf_other", coverage: "CONSULTED" },
+    ]).matched).toBe(false);
+    expect(matchPieceConsultation({ ...target, kind: "handoff", handoffId: null }, [
+      { ref: "handoff-report:rhf_target", coverage: "CONSULTED" },
+    ]).matched).toBe(false);
+    expect(matchPieceConsultation({ ...target, kind: "handoff" }, [
+      { ref: "realization:efx_target:handoff", coverage: "PARTIAL" },
+    ]).coverage).toBe("partial");
+    expect(matchPieceConsultation({ ...target, kind: "handoff" }, [
+      { ref: "realization:efx_other:handoff", coverage: "CONSULTED" },
+    ]).matched).toBe(false);
+    expect(matchPieceConsultation({ ...target, kind: "handoff" }, [
+      { ref: "handoff-report:rhf_target", coverage: "PARTIAL" },
+      { ref: "handoff-report:rhf_target", coverage: "PARTIAL" },
+    ]).coverage).toBe("partial");
+    expect(coverageCaption("partial")).toBe("consultation partielle");
     expect(sourceTitle("d8:read_studio_qualification:efx_1")).toBe("Qualification Studio historique");
   });
```
