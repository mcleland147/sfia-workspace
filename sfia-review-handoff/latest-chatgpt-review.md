# N07 — Cycle 4, qualification intégrée

Date : 2026-12-14 00:41 CET
Cycle SFIA : 9 — QA / validation. Profil Critical. Typologie RUN. SFIA v2.6. SEF v0.2.
Jalon R5. Macro-lot ML5. Capacité N07. Ensemble 4 sur 4.

## Décisions d'entrée

Morris a terminé la recette du candidat 346376666be3707b059a3799fe61bdcc1157d3f5.

- LOT A ACCEPTED WITH RESERVES — HQA.
- LOT B ACCEPTED WITH RESERVES — HQA.
- CYCLE 3 ACCEPTED WITH RESERVES — MORRIS HQA.
- COG-01 LIVE HQA ACCEPTED — PROCURA OBSERVED SCENARIO.
- PERF-01 accepté comme usage humain sur Procura, sans durée mesurée dans ce cycle.
- GO pour le cycle 4, les deux réserves UX, et la livraison RECETTE directe.

La réception globale de N07 n'est pas prononcée. N08 n'est pas ouvert.

## Git Truth

Repository mcleland147/sfia-workspace.
Branche technique feat/next-realization-bilan.
Entrée : 346376666be3707b059a3799fe61bdcc1157d3f5. Arbre web a8cad6cfc52a91f14f6dd50c9697e70872a6a8ef.
Candidat publié : b32517a53a0293bb3ca934e330e56790505ecaec.
Arbre web : 4c2ddb9931707913885d31ea20c457b5e9bb6bf9.
origin/main : 3532536d2a224611e99ea77f83d17d3880c1f7ca, ancêtre, non mergé.
Branche documentaire : 354b1c94345f0178dcc89de851d55230e69322b7, lue, non mergée.
Handoff d'entrée : 14fa248ebccc61eb31cfa23f870facdfa7b4cb5b, blob 664e87044c777d93325d9401b0fd6c2f1c44dcc6.
Publication : fast-forward 346376666..b32517a53. Aucun amend, rebase, reset, force push, PR ou merge.
Diff : 9 fichiers, +181 / −23.

## Sources

Méthode sur main : routing guide blob 3315bbae4757ad42255d16cba47d9e32be2a7842, template v2.6 blob f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1.
ENV-01 blob 5d5fa3e50b10060bf9161bac5d22e6650819c477. Versioning blob 8bc93e0fafac0f981c446e978a37f5f93d183875.
Architecture V0.14 au SHA documentaire, notamment §§4, 6.3 à 6.5 et 9. Le dossier V0.14 reste la référence de conception. Aucune doctrine, SEF, Roadmap ou ADR n'est modifié.
suivi-travaux-bilan-realisation.md est absent de la branche technique. Il reste sur la branche documentaire. Cette divergence est conservée : le document n'est pas recopié.

## Preuves HQA capitalisées

La recette Morris des cycles précédents couvre la fluidité de Procura, la consultation des bilans, les pièces, les productions Git, Travail, les trois onglets, la visionneuse, la fenêtre modale et une production cognitive réelle. Ces preuves restent valables pour le socle. Elles ne sont pas rejouées. Elles ne prouvent pas à elles seules le delta de ce cycle.

COG-01 reste accepté sur le scénario observé : analyse technique du traitement des refus d'approbation dans Procura, contrat V2. Aucune consigne cognitive n'est modifiée.

## Causes

Le bouton Consulter de l'inventaire partageait déjà la classe des sources, mais la cellule restait alignée à gauche. Une ligne plus longue élargissait la colonne et décalait les boutons.
La grille du menu imposait 7,5 rem par accès. À la largeur de la visionneuse normale, quatre accès tenaient et Recommandation passait à la ligne.
Le retrait des sources complémentaires utilisait seulement la chaîne ref. Deux consultations de même référence et d'empreintes différentes disparaissaient ensemble.
Le rapport SDK et le handoff étaient rapprochés sans l'empreinte de contenu journalisée par D8.

## Corrections

Menu : flex, libellés sur une ligne, retour à la ligne seulement quand la largeur ne suffit plus. Mesure sur fixture, police du système : une ligne à 620 px et à 1000 px, deux lignes à 360 px, aucun débordement horizontal de la page. Les cinq libellés restent entiers. Le marqueur actif et le focus clavier sont inchangés. Le composant reste unique.
Inventaire : la dernière colonne de ce seul tableau est alignée à droite. Les deux lignes mesurées ont le même bord droit, à 10 px du bord de cellule. Le bouton absent quand l'identité n'est pas établie reste absent. Les autres tableaux ne sont pas modifiés.
Rapprochement : l'identité retenue est la référence, l'empreinte et la couverture. Seule cette identité est retirée des complémentaires.
SDK : l'empreinte retenue est contentFingerprint déjà détenu sur le rapport original, ou celle de la restitution triple si une seule est établie. Si les deux divergent, aucune empreinte n'est établie. Une consultation qui porte une empreinte SHA-256 n'est attribuée que si elle est égale à celle détenue. Sans empreinte détenue, elle n'est pas présentée comme la pièce exacte. Une référence historique sans empreinte reste rattachée à la tentative.
Handoff : l'empreinte est le SHA-256 du texte déjà chargé, la même formule que le contrôle de restriction. L'empreinte d'intégrité n'est pas utilisée. Le statut reçu ou incomplet reste distinct de la consultation. Un handoff incomplet peut être intégralement consulté. Un handoff complet peut n'être que partiel.
Une lecture DENIED ou NOT_FOUND n'est pas affichée comme consultée. Le détail technique montre la référence, l'empreinte ou son absence, et la couverture. Les déclarations Nora restent à part. Un bilan restreint ne détaille pas les sources.

## Tests

Présentation, brouillon et sélection : 15 passés, dont le cas de même référence et d'empreintes différentes, l'empreinte divergente, l'empreinte non établie, le refus, et la conservation de deux versions.
PostgreSQL realization-bilan : 20 passés au premier passage. Aucun retest.
Typecheck source : aucune erreur sur les fichiers du cycle. Les 119 diagnostics historiques de tests ne sont pas repris.
Lint des trois fichiers TypeScript modifiés : exit 0.
Build de production : exit 0. BUILD_ID 0s1_WdjA4fo4UekEBeRZ2.

La campagne ML5 entière n'est pas rejouée. Aucune production Nora LIVE. Aucun dispatch Cursor.

## Fixture visuelle

Mesure locale du CSS publié, hors session Morris.
620 px : une ligne. 1000 px : une ligne répartie. 360 px : Recommandation sur la seconde ligne. Pas de débordement de page.
Les deux actions de la dernière colonne partagent le même bord droit.
REVIEW INCONCLUSIVE — RUNTIME SCREENSHOT REQUIRED pour la session Procura authentifiée. Cette fixture n'est pas une validation de Procura.

## Publication source DEV

SHA b32517a53a0293bb3ca934e330e56790505ecaec.
Arbre web 4c2ddb9931707913885d31ea20c457b5e9bb6bf9.
Distant origin/feat/next-realization-bilan au même SHA.
Le code testé est le code publié. .tmp-sfia-review/ reste non versionné.

## Livraison RECETTE

URL http://127.0.0.1:3200
SHA b32517a53a0293bb3ca934e330e56790505ecaec
BUILD_ID 0s1_WdjA4fo4UekEBeRZ2
PID 48544
Worktree /Users/morris/Projects/sfia-wt-next-recette-qualify-20261214
Mode next start. Lane RECETTE.
Version 0.0.0-dev. Schéma 032_human_expression_anchor. Aucune migration.
/login 200. /api/projects 404. /api/portfolio 401.
DEV inchangé : PID 95067, port 3100.

Données avant et après : projets 34, messages 1039, tentatives 21, qualifications 7, contrats 22, handoffs 8, liens Git 24.
Qualification historique rqual_e67d971b : 6175 caractères.

Sauvegarde : ~/.local/share/sfia-studio-next/backups/recette-before-qualify-20261214-004500.dump
Taille 2883201 octets.
SHA-256 85c7c7601894ee53e7703ffed3206782972161b3904190a9bc6fac345f4095d0
TOC 414 lignes. Restauration non exécutée.

Rollback non activé : worktree sfia-wt-next-recette-identity-20261213, SHA 346376666be3707b059a3799fe61bdcc1157d3f5, BUILD_ID t9NOnVhinl6_NDkAgi0SL.

## Réserves

VIS-04 : conformité visuelle dans la session Morris. Non bloquant pour la livraison. Sortie : regard de Morris sur le menu en Travail normal et les boutons de l'inventaire. Propriétaire : Morris.
COG-LIVE-300K : mobilisation naturelle au-delà de 300 000 caractères. NOT RUN. Sortie : un scénario réel pertinent, sans investigation artificielle. Propriétaire : Morris, capacité ultérieure.
PERF-01 : durées non mesurées. L'usage est accepté. Sortie : mesure si un incident de lenteur réapparaît. Propriétaire : Morris. TRA-01 reste le chantier transverse, non ouvert.
CA07/S6 et TRA-01 restent différés.
N07 : réception globale en attente. N08 NOT RUN. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Dernière recette proportionnée

R01 — cinq accès sur une ligne dans Travail normal.
R02 — boutons Consulter alignés à droite dans l'inventaire, y compris à côté d'une identité non établie.
R03 — une autre empreinte de la même pièce reste visible et n'est pas dite consultée comme la pièce actuelle.
Les autres parcours déjà reçus ne sont pas à refaire. Supports existants : refus d'approbation Procura V2, éligibilité des approbateurs V2, composant autonome V3, document technique des refus V2 au commit 900750a8175a703578b1013754236b80039f26ac. Bilan historique rqual_e67d971b. Aucune régénération.

## Verdict

RECETTE DELIVERED — MORRIS FINAL ACCEPTANCE PENDING.
READY WITH RESERVES — MORRIS FINAL ACCEPTANCE PENDING.
La réception globale de N07 appartient à Morris. N08 n'est pas ouvert.

## Diff complet

```
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index 8e86d304f..e1bbcb31c 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -193,6 +193,12 @@ Le GO de construction du cycle 1 ne ferme aucune réserve du §12. La lecture d'

 La régularisation du même cycle relie l'extension à une limite de lecture constatée, fait tenir les métadonnées dans la page, et débite les index. Elle ne ferme pas les réserves ci-dessus.

+## 30. Cycle 4 N07 — 14/12/2026
+
+Les deux réserves UX du lot B sont traitées : boutons d'inventaire alignés à droite, cinq accès sur une ligne à 620 px, repli sur deux lignes à 360 px sans débordement de page. Le constat visuel est une fixture de mise en page, pas une session Procura.
+
+Une même référence avec une autre empreinte reste visible. Une empreinte de contenu divergente ou non établie n'est pas attribuée au rapport SDK ni au handoff actuellement détenu. Une référence historique sans empreinte reste rattachée par l'identifiant. COG-01 n'est pas rejoué. La réception globale N07 reste à Morris.
+
 ## 29. Identité des pièces N07 — 13/12/2026

 Une consultation d'une autre pièce n'est plus attribuée à la pièce affichée. COG-01 reste accepté sur le scénario Procura observé. Revue visuelle finale encore à faire par Morris.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index 9a50d2a64..79e409639 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -919,6 +919,14 @@ As-built de ce cycle : une conversation ordinaire peut lire une réalisation per

 Régularisation du même cycle, sans nouveau chantier : l'extension n'est accordée que sur une limite de lecture constatée, le solde à zéro, l'offset réel et l'empreinte. La page réduit le texte pour garder les métadonnées. Les index débitent le budget. Le journal de sources distingue une tentative listée d'un résultat lu. Les spécialistes ne reçoivent pas ces lecteurs. La limite de huit pages reste un garde-fou transitoire, pas une politique de plafond.

+## 60. N07 cycle 4 — qualification intégrée — 14/12/2026
+
+Entrée reçue par Morris : LOT A et LOT B ACCEPTED WITH RESERVES — HQA. CYCLE 3 ACCEPTED WITH RESERVES — MORRIS HQA. COG-01 LIVE HQA ACCEPTED sur le scénario Procura observé. PERF-01 accepté comme usage humain, sans métrique de durée inventée.
+
+Le cycle 4 ne redessine pas N07. Il corrige l'alignement des boutons d'inventaire, le retour à la ligne du menu dans Travail, et le retrait d'une consultation sur la seule chaîne de référence. L'empreinte de contenu du SDK est celle déjà détenue. Celle du handoff est l'empreinte SHA-256 du texte déjà chargé, la même que le contrôle de restriction. L'empreinte d'intégrité du handoff n'est pas utilisée comme preuve de consultation.
+
+La branche documentaire `354b1c94` n'est pas mergée. `suivi-travaux-bilan-realisation.md` reste sur cette branche. Le dossier d'architecture V0.14 reste la référence de conception. La réception globale de N07 n'est pas prononcée. N08 NOT RUN. R6 NOT STARTED. NO RELEASE.
+
 ## 59. N07 identité des pièces — 13/12/2026

 Rapprochement par identifiant exact. Couverture partielle conservée. Menu de sections réparti. Bouton Consulter commun. Branche documentaire 354b1c94 non mergée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 2f2e0cb05..714d34224 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 14/12/2026 — N07 cycle 4, qualification intégrée
+
+Morris a reçu le cycle 3 et le lot B avec réserves. Ce cycle aligne les boutons Consulter de l'inventaire et fait tenir les cinq accès de section sur une ligne à la largeur normale de Travail. Une consultation n'est retirée des sources complémentaires que pour l'identité rapprochée, empreinte comprise. Le rapport SDK et le handoff ne sont pas présentés comme la pièce consultée lorsque l'empreinte de contenu détenue diverge. Version `0.0.0-dev`. NO RELEASE. STABLE NOT AVAILABLE. Schéma `032_human_expression_anchor`. Aucune migration.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 identité des pièces et menu de sections

 Une consultation n'est rattachée à une pièce que si l'identité détenue correspond. Une lecture partielle reste partielle. Le menu des sections occupe la largeur du panneau, et la dernière section est reconnue en bas du document. Version `0.0.0-dev`. NO RELEASE. La réponse cognitive déjà observée sur Procura n'est pas rejouée.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 86c6699f9..3ee3ddd46 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,24 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## ÉTAT COURANT — 14/12/2026 — N07 cycle 4, qualification intégrée
+
+LOT A, LOT B et le cycle 3 sont acceptés par Morris avec réserves. Ce cycle qualifie le delta, sans rejouer les productions Nora ni les recettes déjà faites. La réception globale de N07 reste à Morris. N08 n'est pas ouvert.
+
+| Exigence | Oracle | Preuve capitalisée | Contrôle de ce cycle | Résultat | Limite |
+| --- | --- | --- | --- | --- | --- |
+| Demande, activité, bilan durable | V0.14 §§3.5, 6.5, 9.1 | COG-01 HQA, scénario Procura observé | Non rejoué | HQA au périmètre observé | Non généralisé |
+| Un bilan par tentative, sans verdict préalable | V0.14 §9.1 | PostgreSQL des cycles 2 à 3 | 20 tests PostgreSQL, premier passage | PASS | Pas de nouvelle production LIVE |
+| Même projection sur les surfaces | V0.14 §9.4 | Recette Morris des cycles 3 | Composant partagé conservé | HQA + IMPLEMENTED | Session de ce delta non authentifiée |
+| Trois onglets et pièces | V0.14 §4.7 | Recette Morris du lot B | Boutons et menu seulement | HQA antérieur, delta mesuré en fixture | REVIEW INCONCLUSIVE pour Procura |
+| Identité exacte des consultations | V0.14 §9.3 | Cycle 3, candidat 346376666 | Empreinte SDK et handoff, retrait par identité | PASS unitaire | Empreinte absente : pas d'attribution de contenu |
+| Couverture partielle | Décision 12/12 lecture progressive | Cycle 3 | Plusieurs PARTIAL restent partielles ; DENIED n'est pas une consultation | PASS | — |
+| Droits et confinement | V0.14 §§9.3, 9.6 | Cycles 2 et 3, PostgreSQL | Suite PostgreSQL du bilan, dont masque et workspace | PASS | Pas de nouveau retrait GitHub LIVE |
+| Pagination 64 000 | V0.14 §9.2 | Lecture déterministe au-delà de 300 000 | Non rejouée | BEHAVIOR PROVEN en test | LIVE au-delà de 300 000 : NOT RUN |
+| Performance | V0.14 §9.4 | Usage Morris, cache par requête | Aucune lecture Git ajoutée | HQA d'usage | Durées non mesurées |
+| N05/N06 | Contrat exact, trois restitutions | Réceptions antérieures | Suite du bilan, sans campagne ML5 entière | PASS sur le delta | TRA-01 et CA07/S6 différés |
+
+Le fichier `suivi-travaux-bilan-realisation.md` demeure sur `docs/next-realization-bilan` au SHA `354b1c94`. Il n'est pas recopié ici.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 provenance des pièces, revue finale en attente

 La consultation affichée suit l'identité exacte détenue. La qualité cognitive du scénario Procura déjà observé n'est pas rejouée. LOT A reste accepté avec réserves.
diff --git a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
index dc7c2361f..adabb162a 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
@@ -3,7 +3,7 @@
 import { useEffect, useId, useRef, useState } from "react";
 import { SafeMarkdown } from "@/components/SafeMarkdown";
 import { ConsultationWindow } from "@/components/figma/ConsultationWindow";
-import { coverageCaption, matchPieceConsultation } from "@/domains/proofs/piece-consultation";
+import { consultationIdentity, coverageCaption, matchPieceConsultation } from "@/domains/proofs/piece-consultation";

 export const CANONICAL_BILAN_TABS = {
   analyse: "Analyse Nora",
@@ -27,6 +27,7 @@ export type CanonicalBilanReadingData = {
     contractKey?: string | null;
     contractVersion?: number | null;
     contractFingerprint?: string | null;
+    sdkContentFingerprint?: string | null;
     status?: string | null;
     workSha?: string | null;
     repository?: string | null;
@@ -55,6 +56,7 @@ export type CanonicalBilanReadingData = {
     handoffDetained: boolean;
     handoffConsulted: boolean;
     handoffId?: string | null;
+    handoffContentFingerprint?: string | null;
     consulted: Array<{ ref: string; coverage: string; versionOrSha?: string | null }> | null;
     declaredByNora: Array<{ label: string; origin: string }> | null;
     provenanceLimit: string | null;
@@ -133,6 +135,14 @@ export function observedFileCount(facts: Array<{ source: string; observation: st
   return files.filter((fact) => fact.observation === "observed").length;
 }

+export function consultationCoverageLabel(coverage: string): string {
+  if (coverage === "CONSULTED") return "consultée";
+  if (coverage === "PARTIAL") return "consultation partielle";
+  if (coverage === "DENIED") return "consultation refusée";
+  if (coverage === "NOT_FOUND") return "non trouvée";
+  return "portée non établie";
+}
+
 export function shortSha(value: string | null | undefined): string | null {
   const sha = value?.trim();
   if (!sha) return null;
@@ -290,14 +300,16 @@ export function CanonicalBilanReading(props: {
   const sdkPiece = matchPieceConsultation({
     kind: "sdk",
     attemptId: reading.identity.attemptId,
+    contentFingerprint: reading.identity.sdkContentFingerprint,
   }, consulted);
   const handoffPiece = matchPieceConsultation({
     kind: "handoff",
     attemptId: reading.identity.attemptId,
     handoffId: reading.sources.handoffId,
+    contentFingerprint: reading.sources.handoffContentFingerprint,
   }, consulted);
-  const absorbed = new Set([...contractPiece.refs, ...sdkPiece.refs, ...handoffPiece.refs]);
-  const complementary = consulted.filter((item) => !absorbed.has(item.ref));
+  const absorbed = new Set([...contractPiece.identities, ...sdkPiece.identities, ...handoffPiece.identities]);
+  const complementary = consulted.filter((item) => !absorbed.has(consultationIdentity(item)));
   useEffect(() => {
     const scroller = scrollRef.current;
     if (!scroller || tab !== "analyse" || !analysis) return;
@@ -433,7 +445,7 @@ export function CanonicalBilanReading(props: {
           <section className="fig-canonical-section">
             <h3>Inventaire des productions et fichiers</h3>
             {fileFacts.length > 0 ? (
-              <table className="fig-canonical-table">
+              <table className="fig-canonical-table fig-canonical-inventory">
                 <thead><tr><th>Fichier</th><th>Observation</th><th>Origine</th><th></th></tr></thead>
                 <tbody>
                   {fileFacts.map((fact) => {
@@ -485,7 +497,7 @@ export function CanonicalBilanReading(props: {
             <p className="fig-cv-meta">Retrouver les originaux. Une pièce détenue n&apos;est pas une preuve de conformité.</p>
             <div className="fig-canonical-source"><div><strong>Contrat autorisé</strong><small>{[reading.identity.contractVersion != null ? `Version ${reading.identity.contractVersion}` : "Version non établie", coverageCaption(contractPiece.coverage)].filter(Boolean).join(" — ")}</small></div>{props.onOpenContract ? <button type="button" className="fig-cv-link" onClick={props.onOpenContract}>Consulter</button> : null}</div>
             <div className="fig-canonical-source"><div><strong>Rapport SDK original</strong><small>{[reading.sources.sdkAvailable ? "Disponible" : "Non établi", coverageCaption(sdkPiece.coverage)].filter(Boolean).join(" — ")}</small></div>{reading.sources.sdkAvailable && props.onOpenPiece ? <button type="button" className="fig-cv-link" data-testid="canonical-open-sdk" onClick={() => props.onOpenPiece?.("sdk")}>Consulter</button> : null}</div>
-            <div className="fig-canonical-source" data-testid="canonical-handoff"><div><strong>Review Handoff</strong><small>{[handoffCaption(reading.sources.handoffStatus, reading.sources.handoffDetained), coverageCaption(handoffPiece.coverage) ?? (reading.sources.handoffConsulted ? "consulté" : null)].filter(Boolean).join(" — ")}</small></div>{reading.sources.handoffDetained && props.onOpenPiece ? <button type="button" className="fig-cv-link" data-testid="canonical-open-handoff" onClick={() => props.onOpenPiece?.("handoff")}>Consulter</button> : null}</div>
+            <div className="fig-canonical-source" data-testid="canonical-handoff"><div><strong>Review Handoff</strong><small>{[handoffCaption(reading.sources.handoffStatus, reading.sources.handoffDetained), coverageCaption(handoffPiece.coverage)].filter(Boolean).join(" — ")}</small></div>{reading.sources.handoffDetained && props.onOpenPiece ? <button type="button" className="fig-cv-link" data-testid="canonical-open-handoff" onClick={() => props.onOpenPiece?.("handoff")}>Consulter</button> : null}</div>
           </section>
           <section className="fig-canonical-section">
             <h3>Sources complémentaires</h3>
@@ -497,10 +509,10 @@ export function CanonicalBilanReading(props: {
             {reading.restricted ? <p>Les sources devenues inaccessibles ne sont pas détaillées.</p> : complementary.map((item) => {
               const git = gitFileConsultation(item.ref);
               const title = sourceTitle(item.ref);
-              const detail = [git ? git.path : item.ref, item.coverage === "PARTIAL" ? "consultation partielle" : "consultée", git ? shortSha(git.ref) : item.versionOrSha ? shortSha(item.versionOrSha) : null].filter(Boolean).join(" · ");
+              const detail = [git ? git.path : item.ref, consultationCoverageLabel(item.coverage), git ? shortSha(git.ref) : item.versionOrSha ? shortSha(item.versionOrSha) : null].filter(Boolean).join(" · ");
               return (
-                <div className="fig-canonical-source" key={`${item.ref}-${item.versionOrSha ?? ""}-${item.coverage}`}>
-                  <div><strong>{title}</strong><small>{detail}</small></div>
+                <div className="fig-canonical-source" key={consultationIdentity(item)}>
+                  <div><strong>{title}</strong><small title={item.versionOrSha ?? undefined}>{detail}</small></div>
                   {git && props.onOpenGitFile ? <button type="button" className="fig-cv-link" data-testid="canonical-open-git" onClick={() => props.onOpenGitFile?.(git)}>Consulter</button> : null}
                 </div>
               );
@@ -519,7 +531,12 @@ export function CanonicalBilanReading(props: {
                 <summary>Détail technique</summary>
                 <p>Tentative {reading.identity.attemptId}</p>
                 {sha ? <p>{sha}</p> : null}
-                {consulted.map((item) => <p key={`${item.ref}-${item.versionOrSha ?? ""}`}><code>{item.ref}</code></p>)}
+                {consulted.map((item) => (
+                  <p key={consultationIdentity(item)}>
+                    <code>{item.ref}</code>
+                    {` · ${item.versionOrSha?.trim() || "empreinte non établie"} · ${item.coverage}`}
+                  </p>
+                ))}
               </details>
             )}
           </section>
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index bce167f51..302d8cd74 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -8725,23 +8725,35 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   overscroll-behavior: contain;
 }
 .fig-canonical-jump {
-  display: grid;
-  grid-template-columns: repeat(auto-fit, minmax(7.5rem, 1fr));
-  gap: 8px 12px;
+  display: flex;
+  flex-wrap: wrap;
+  align-items: stretch;
+  gap: 2px 8px;
   margin: 0;
-  padding: 8px 18px 10px;
+  padding: 8px 12px 10px;
   border-bottom: 1px solid #2b3850;
+  max-width: 100%;
 }
 .fig-canonical-jump button {
+  flex: 1 1 auto;
+  min-width: max-content;
   background: none;
   border: 0;
   border-bottom: 2px solid transparent;
   color: #a3b0c7;
-  padding: 6px 4px;
+  padding: 6px 2px;
   font-size: 12px;
+  line-height: 1.3;
   text-align: center;
+  white-space: nowrap;
   cursor: pointer;
 }
+.fig-canonical-inventory th:last-child,
+.fig-canonical-inventory td:last-child {
+  text-align: right;
+  white-space: nowrap;
+  width: 1%;
+}
 .fig-canonical-jump button.is-active {
   color: #f3f5ff;
   border-bottom-color: #7477ed;
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/piece-consultation.ts b/projects/sfia-studio-next/web/src/domains/proofs/piece-consultation.ts
index 9916cdd13..d9bb0085f 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/piece-consultation.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/piece-consultation.ts
@@ -15,14 +15,35 @@ export type PieceConsultationTarget = {
   contractId?: string | null;
   contractFingerprint?: string | null;
   handoffId?: string | null;
+  /** Content fingerprint already held for the SDK report or the handoff. Absent means not established. */
+  contentFingerprint?: string | null;
 };

 export type PieceConsultation = {
   matched: boolean;
   coverage: "consulted" | "partial" | null;
   refs: string[];
+  identities: string[];
 };

+export function consultationIdentity(item: ConsultedPieceRef): string {
+  return JSON.stringify([item.ref, item.versionOrSha ?? "", item.coverage]);
+}
+
+function contentFingerprint(value: string | null | undefined): string | null {
+  const trimmed = value?.trim() ?? "";
+  return /^[0-9a-f]{64}$/i.test(trimmed) ? trimmed.toLowerCase() : null;
+}
+
+/** A recorded content hash matches the held piece only when both are established and equal. */
+function heldContentAgrees(recorded: string | null | undefined, held: string | null | undefined): boolean {
+  const recordedFp = contentFingerprint(recorded);
+  if (!recordedFp) return true;
+  const heldFp = contentFingerprint(held);
+  if (!heldFp) return false;
+  return recordedFp === heldFp;
+}
+
 function fingerprintDiverges(recorded: string | null | undefined, expected: string | null | undefined): boolean {
   const left = recorded?.trim() ?? "";
   const right = expected?.trim() ?? "";
@@ -50,7 +71,7 @@ function refMatches(item: ConsultedPieceRef, target: PieceConsultationTarget): b
       || ref === `d8:read_sdk_original_report:${attemptId}`
       || ref === `realization:${attemptId}:sdk`
       || ref.startsWith(`realization:${attemptId}:sdk@`);
-    return exact;
+    return exact && heldContentAgrees(item.versionOrSha, target.contentFingerprint);
   }
   const attemptId = target.attemptId.trim();
   const handoffId = target.handoffId?.trim();
@@ -58,7 +79,7 @@ function refMatches(item: ConsultedPieceRef, target: PieceConsultationTarget): b
   const identified = Boolean(handoffId) && (
     ref === `handoff-report:${handoffId}` || ref === `d8:read_realization_handoff_report:${handoffId}`
   );
-  return attemptScoped || identified;
+  return (attemptScoped || identified) && heldContentAgrees(item.versionOrSha, target.contentFingerprint);
 }

 export function matchPieceConsultation(
@@ -68,9 +89,14 @@ export function matchPieceConsultation(
   const hits = (consulted ?? []).filter((item) =>
     (item.coverage === "CONSULTED" || item.coverage === "PARTIAL") && refMatches(item, target),
   );
-  if (hits.length === 0) return { matched: false, coverage: null, refs: [] };
+  if (hits.length === 0) return { matched: false, coverage: null, refs: [], identities: [] };
   const coverage = hits.some((item) => item.coverage === "CONSULTED") ? "consulted" : "partial";
-  return { matched: true, coverage, refs: hits.map((item) => item.ref) };
+  return {
+    matched: true,
+    coverage,
+    refs: hits.map((item) => item.ref),
+    identities: hits.map((item) => consultationIdentity(item)),
+  };
 }

 export function coverageCaption(coverage: "consulted" | "partial" | null): string | null {
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
index 71b7735df..bcfb4d2cb 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
@@ -519,9 +519,8 @@ async function handoffReportRestricted(
   const access = await resolveStudioRestitutionAccess({ pilotId, projectId, attemptId: row.attemptId });
   if (!access.contentAuthorized || access.handoff?.id !== row.id) return true;
   if (versionOrSha && /^[0-9a-f]{64}$/i.test(versionOrSha)) {
-    const markdown = access.handoff.reportMarkdown ?? "";
-    const sha = createHash("sha256").update(markdown, "utf8").digest("hex");
-    if (sha.toLowerCase() !== versionOrSha.toLowerCase()) return true;
+    const sha = heldHandoffContentFingerprint(access.handoff.reportMarkdown ?? "");
+    if (sha?.toLowerCase() !== versionOrSha.toLowerCase()) return true;
   }
   return false;
 }
@@ -842,15 +841,32 @@ async function derivedSourcesRestricted(
   return false;
 }

+export function heldSdkContentFingerprint(live: Record<string, unknown> | null | undefined): string | null {
+  const report = live?.sdkOriginalReport as { contentFingerprint?: string | null } | null | undefined;
+  const triple = live?.tripleRestitution as { sdk?: { contentFingerprint?: string | null } | null } | null | undefined;
+  const stored = report?.contentFingerprint?.trim() ?? "";
+  const held = triple?.sdk?.contentFingerprint?.trim() ?? "";
+  if (stored && held && stored.toLowerCase() !== held.toLowerCase()) return null;
+  const chosen = stored || held;
+  return /^[0-9a-f]{64}$/i.test(chosen) ? chosen.toLowerCase() : null;
+}
+
+export function heldHandoffContentFingerprint(markdown: string | null | undefined): string | null {
+  if (markdown == null) return null;
+  return createHash("sha256").update(markdown, "utf8").digest("hex");
+}
+
 export function handoffPieceConsulted(
   bilan: RealizationBilan | null,
   attemptId: string,
   handoffId?: string | null,
+  contentFingerprint?: string | null,
 ): boolean {
   return matchPieceConsultation({
     kind: "handoff",
     attemptId,
     handoffId,
+    contentFingerprint,
   }, bilan?.consulted ?? []).matched;
 }

@@ -1204,6 +1220,9 @@ export async function consultRealizationBilan(input: { pilotId: string; projectI
         dossierFacts: dossier ? dossier.facts : null,
       })
     : null;
+  const handoffContentFingerprint = access.contentAuthorized
+    ? heldHandoffContentFingerprint(access.handoff?.reportMarkdown)
+    : null;
   return {
     found: read.found,
     restricted,
@@ -1217,6 +1236,7 @@ export async function consultRealizationBilan(input: { pilotId: string; projectI
       contractId: plan.contractId ?? null,
       contractVersion: contractRow?.version ?? plan.contractVersion ?? null,
       contractFingerprint: plan.contractFingerprint ?? null,
+      sdkContentFingerprint: access.sdkAuthorized ? heldSdkContentFingerprint(live) : null,
       status: attempt?.status ?? null,
       workSha: dossier?.workSha ?? null,
       repository: (() => {
@@ -1246,8 +1266,14 @@ export async function consultRealizationBilan(input: { pilotId: string; projectI
       sdkAvailable: access.sdkAuthorized,
       handoffStatus: access.handoff?.status ?? null,
       handoffId: access.handoff?.id ?? null,
+      handoffContentFingerprint,
       handoffDetained: Boolean(access.handoff),
-      handoffConsulted: handoffPieceConsulted(bilan ?? null, input.attemptId, access.handoff?.id ?? null),
+      handoffConsulted: handoffPieceConsulted(
+        bilan ?? null,
+        input.attemptId,
+        access.handoff?.id ?? null,
+        handoffContentFingerprint,
+      ),
       consulted: restricted ? null : bilan?.consulted ?? null,
       declaredByNora: bilan?.references ?? null,
       provenanceLimit: bilan && bilan.consulted == null ? "CONSULTED_SOURCES_NOT_RECORDED" : null,
diff --git a/projects/sfia-studio-next/web/tests/unit/canonical-bilan-presentation.test.ts b/projects/sfia-studio-next/web/tests/unit/canonical-bilan-presentation.test.ts
index 54d843873..58975e96a 100644
--- a/projects/sfia-studio-next/web/tests/unit/canonical-bilan-presentation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/canonical-bilan-presentation.test.ts
@@ -1,6 +1,7 @@
 import { describe, expect, it } from "vitest";
-import { coverageCaption, matchPieceConsultation } from "@/domains/proofs/piece-consultation";
+import { consultationIdentity, coverageCaption, matchPieceConsultation } from "@/domains/proofs/piece-consultation";
 import {
+  consultationCoverageLabel,
   fileFactsForInventory,
   gitTargetForReference,
   observationLabel,
@@ -92,6 +93,45 @@ describe("bilan presentation", () => {
     expect(sourceTitle("d8:read_studio_qualification:efx_1")).toBe("Qualification Studio historique");
   });

+  it("keeps a different fingerprint when the reference text is the same", () => {
+    const sha = "a".repeat(64);
+    const other = "b".repeat(64);
+    const items = [
+      { ref: "sdk-report:efx_target", coverage: "CONSULTED", versionOrSha: sha },
+      { ref: "sdk-report:efx_target", coverage: "PARTIAL", versionOrSha: other },
+      { ref: "sdk-report:efx_target", coverage: "CONSULTED", versionOrSha: null },
+    ];
+    const piece = matchPieceConsultation({ kind: "sdk", attemptId: "efx_target", contentFingerprint: sha }, items);
+    expect(piece.coverage).toBe("consulted");
+    expect(piece.identities).toEqual([consultationIdentity(items[0]), consultationIdentity(items[2])]);
+    const kept = items.filter((item) => !piece.identities.includes(consultationIdentity(item)));
+    expect(kept).toEqual([items[1]]);
+    expect(matchPieceConsultation({ kind: "sdk", attemptId: "efx_target" }, [items[0]]).matched).toBe(false);
+    expect(matchPieceConsultation({ kind: "sdk", attemptId: "efx_target", contentFingerprint: sha }, [
+      { ref: "sdk-report:efx_other", coverage: "CONSULTED", versionOrSha: sha },
+    ]).matched).toBe(false);
+    expect(matchPieceConsultation({ kind: "handoff", attemptId: "efx_target", handoffId: "rhf_target", contentFingerprint: sha }, [
+      { ref: "handoff-report:rhf_target", coverage: "CONSULTED", versionOrSha: other },
+    ]).matched).toBe(false);
+    expect(matchPieceConsultation({ kind: "handoff", attemptId: "efx_target", handoffId: "rhf_target", contentFingerprint: sha }, [
+      { ref: "handoff-report:rhf_target", coverage: "CONSULTED", versionOrSha: sha },
+      { ref: "handoff-report:rhf_target", coverage: "PARTIAL", versionOrSha: sha },
+    ]).coverage).toBe("consulted");
+    expect(matchPieceConsultation({ kind: "handoff", attemptId: "efx_target", handoffId: "rhf_target", contentFingerprint: sha }, [
+      { ref: "realization:efx_target:handoff", coverage: "PARTIAL" },
+    ]).coverage).toBe("partial");
+    expect(matchPieceConsultation({ kind: "sdk", attemptId: "efx_target", contentFingerprint: sha }, [
+      { ref: "sdk-report:efx_target", coverage: "DENIED", versionOrSha: sha },
+    ]).matched).toBe(false);
+    expect(consultationCoverageLabel("DENIED")).toBe("consultation refusée");
+    expect(consultationCoverageLabel("NOT_FOUND")).toBe("non trouvée");
+    expect(consultationCoverageLabel("OPENED")).toBe("portée non établie");
+    expect(uniqueConsultedSources([
+      { ref: "sdk-report:efx_target", coverage: "CONSULTED", versionOrSha: sha },
+      { ref: "sdk-report:efx_target", coverage: "CONSULTED", versionOrSha: other },
+    ])).toHaveLength(2);
+  });
+
   it("keeps Nora references out of the owner test facts", () => {
     const owner = { testsDeclared: "Non établi", testsCaptured: "Non établi" };
     const nora = [{ label: "15 tests déclarés réussis", origin: "cursor_declaration" }, { label: "Contrat V2", origin: "nora_consultation" }];
```
