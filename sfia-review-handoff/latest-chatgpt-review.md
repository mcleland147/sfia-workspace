# Review Pack FULL — Cycle 3, qualification finale

Verdict : NOT READY

Le produit publié reste 5254c2f07288a73c2028c7dc9cc1d082539fcd1e, parent de3f7d32070331891c999fc0179824966e0eccf3, tree e224a4a4b79ef76b975555f7ffe449462d3cd74a. Il n'est pas republié. Aucune PR, aucune CI distante, aucune fusion, aucune promotion. Le lot 2 n'est pas ouvert.

Le candidat local est conservé. Le diff intégral depuis 5254c2f0 et les trois scripts sont en fin de document. Le handoff d'entrée était 1b0c0142eb75377f528cd6f977c733dd79a599fa, blob 1f1f7ce2d551ada5e44c0932cdb993406ffd7e64.

## Git

Dépôt mcleland147/sfia-workspace. Branche sfia/next-ml5-integrated-delivery-20261123, alignée sur origin au SHA ci-dessus. main 997897fd7cf914771e7d08e8030dc7123fab7d25. Branche documentaire 04c3f57915ff4feda9bbb6fad58ba0d9b1b7c765, non mergée. Aucun fichier staged. Dix-neuf fichiers suivis modifiés, 950 insertions, 174 suppressions. Scripts et preuves non suivis. git diff --check passe. Trois PR ouvertes existent sur d'autres branches. Aucune ne porte ce candidat.

## Environnement

DEV 127.0.0.1:3100, build 72x9rFGh6SMRrkFn3-TjY, lancé avec SFIA_CURSOR_EFFECT_MODE=SCRIPTED et SFIA_CURSOR_WORKSPACE_ROOT=/tmp/sfia-next-contract-qualification-ws. .env.local n'a pas été modifié et contient toujours LIVE. RECETTE reste le processus 68594 sur 127.0.0.1:3200. PostgreSQL 5433 et 5434 écoutent. Schéma 031. Version technique 0.0.0-dev, classe NO RELEASE, STABLE NOT AVAILABLE. Le plan de la préparation fermée efx_901d124c est SCRIPTED.

## Décision Morris sur la composition

La composition runtime est conservée. La page 12 a été corrigée dans Figma par ChatGPT. Cursor n'a pas écrit dans Figma. Ce n'est pas une dérogation F2. F2 reste l'objectif 0 CSS px et le maximum 2 CSS px.

Géométrie relue le 30 novembre, frames 12.02 1211:117, 12.03 1211:676, 12.15 1517:1173, 12.16 1517:1255, coordonnées absolues dans la frame 1680×970 :

- Conversation 284,231,668×614.
- Visionneuse 974,96,668×858.
- Écart 22.
- Compositeur 284,869,668×84.

Les exports PNG du 29 novembre de ces quatre frames restent une trace. Ils ne sont plus la référence.

## Huit états

Captures Playwright 1680×970, DPR 1, polices chargées. Dossier projects/sfia-studio-next/construction/evidence/realization-contract-ux/runtime/calibrated/.

| État | Preuve |
| --- | --- |
| 12.01 | 12.01-travail.png, 2b2faddbe04f7288bb0734fa9f6efcec31690503326703b5e16ddb990751bd5f, quatre références exactes |
| 12.02 | 12.02-viewer.png, 30ffe48023dc263ec61ff149fcbbdac5e1b3f67e0f64aa57c20731f6818cf585, version 2 tctr_172e5fec, même contrat après actualisation |
| 12.03 | 12.03-travail.png, 598931d817cc0dac097d16eea51bc1a9838c886a53d498b1900842d250ce2099 |
| 12.04 | 12.04-execution.png, f23be17ea32df88232ff857d0c478c45ec73fed65d3d86fa8759902ae38c8a26, cinq rectangles à 0 |
| 12.05 | 12.05-inspection.png, d838fd121a464c1a3229125b56b75a6e0789ab1c341ad87014bad9acc6812600, mandat 596 et détail 744 à 0 |
| 12.14 | 12.14-instruction.png, e540b54130f1880152a17fbbc86ea3ca1abc774cfe37230fb70f9123e6cca009, lecteur haut de 445 |
| 12.15 | 12.15-travail-historical.png, 978ea63fa8487f0fe973d6ea522ce04e8bb2d31070647a75082d5c51fdb82ccd, tctr_8d9ab023, Lecture seule |
| 12.16 | 12.16-travail-blocked.png, a6c3ca442d80fa088cc7d900e01323f796dd17baeb37c7b49113ef4c5c538fbc, tctr_77e28a05, Non exécutable |

Runtime du partage contrat : conversation 284,231,668×614 ; visionneuse 974,96,668×858 ; écart 22. Écart 0 sur ces trois rectangles. Compositeur 284,870,668×84 : 1 CSS px sous le natif y 869. Dans la borne de 2, pas à l'objectif 0.

La carte du sas mesure 595,237,490×496. Le natif corrigé est 595,370,490×230. L'origine horizontale et la largeur coïncident. La hauteur suit le résultat attendu, la mention de simulation et Annuler. Cet écart n'est pas déclaré conforme.

Le clic sur une référence documentaire de la campagne n'a pas ouvert la visionneuse documentaire. La surface est restée en composition normale : conversation 965×614 et colonne 368×858. Le partage du contrat n'a pas été étendu à cette surface.

## Provenance UNCHANGED

applyPersistedContractProvenance lit la ligne persistée. Le lien n'est écrit que si sourceTurnCommandId est le tour de la projection, pour le même projet et le même Pilote. Un contrat rendu à l'identique reste sur son tour d'origine. La version de la ligne est conservée. Le JSON historique n'est pas réécrit. Le schéma Nora n'accepte toujours pas kind contract.

Tests ajoutés : UNCHANGED ne rattache pas le tour courant ; la relecture rattache la version 1 à son tour et ne la remplace pas par la version 2 ; une seconde application ne duplique pas ; un autre projet est refusé.

## Tour Nora LIVE

Un seul tour utilisateur. Fixture proj_5df7937b-744f-4a7c-90d1-364e7ce0c140, contrat tctr_7cf7c447-cf52-493e-b1c1-82c85b81e05e, version 1, empreinte 8cc18f2016ee5d4c00a3dbca24665f9aaab0037c2152ac68ac288dc9fc2fa5bb, travail cgw_fa8d757b-75b1-440f-8a54-14996b10d06a. La campagne historique, proj_0c650c93 et le contrat déjà réalisé n'ont pas été utilisés. Le client a nommé le travail propriétaire du contrat. Il n'a pas dicté la conclusion.

HTTP 200 en 37048 ms. Modèle demandé gpt-6.1-terra. Modèle appliqué UNVERIFIED. Quatre appels fournisseur tarifés, coût estimé 0,02786505 USD, 11757+13454+14199+15446 jetons d'entrée et 162+83+1197+646 jetons de sortie. webCalls 0. Aucun effet Git. Aucun dispatch.

Nora a conclu : « Conclusion : examen insuffisant. » Elle a relu SpecFixCP v1, n'a pas confirmé que le contenu exact restait applicable, et n'a pas conclu qu'il devait changer. La confirmation structurée est result insufficient, contractId vide, confirmationRevision 8. La révision du travail est passée de 3 à 8. Le contrat est resté version 1, même empreinte, READY, cognitiveRevision 3.

Aucun second tour n'a été lancé. Q2 n'existe pas. Le Oui du sas Q1 n'a pas été cliqué, parce qu'il n'y avait pas de qualification nouvelle à lui opposer. La préparation Q1 efx_901d124c a été fermée sans décision : REQUIRES_REQUALIFICATION, decisionId null, mode SCRIPTED.

La recapture visuelle a ajouté une fermeture sans décision sur la fixture de sas déjà utilisée : efx_28483c8e, REQUIRES_REQUALIFICATION, decisionId null. Les tentatives de proj_94c48d63 et proj_0c650c93 sont inchangées.

## Tests

Une seule exécution : 7 fichiers, 64 PASS. Projection 16, présentation 4, pont 8, soit 28 tests unitaires, dont les 25 précédents et 3 tests de provenance. PostgreSQL : continuité corrective 16, autorité 6, dispatch 9, continuité de contrat 5, soit 36. Le build Next a vérifié les types. git diff --check passe.

## Sortie

Les critères de publication ne sont pas tenus. Il manque le passage navigateur Q1 vers Q2 : refus du Oui obsolète, réinspection, nouvelle décision et envoi SCRIPTED unique. Nora a librement conclu que l'examen était insuffisant. Le produit reste local.

## Delta local intégral depuis 5254c2f0

Les espaces de fin de ligne du diff ont été retirés pour la publication du handoff.

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index 829b627f..7345f3ca 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1624,3 +1624,11 @@ La page 12 Figma de Studio Next (`itgvCulInEnFY6DvgIegvP`) constitue une **sourc
 - **Gates de transposition** : extraction source Figma L0/L1/L2, oracle PNG natif/empreinte, navigation et défilement contractuels, puis assertions de conformité et captures BROWSER sur le produit effectivement construit.

 **État : DOCUMENTED CANDIDATE / PREPARATION UX VALIDATED IN CONTENT / NO PRODUCT CODE / NO ADOPTED / GATE C OPEN.**
+
+## 18.14.10. Qualification du 30 novembre 2026 — composition et provenance
+
+Morris conserve la composition runtime de Travail. Les frames 12.02, 12.03, 12.15 et 12.16 de la page 12 ont été corrigées dans Figma par ChatGPT. Cursor ne les a pas réécrites. La référence native est conversation 284,231,668×614 et visionneuse 974,96,668×858, écart 22.
+
+La projection d'un tour n'ajoute une référence de contrat que si la ligne persistée a ce tour comme `sourceTurnCommandId`, pour le même projet et le même Pilote. Un retour UNCHANGED ne crée pas de lien de production sur le tour courant. Le JSON historique n'est pas réécrit.
+
+Le tour Nora LIVE unique du 30 novembre, fixture `proj_5df7937b-744f-4a7c-90d1-364e7ce0c140`, a conclu « examen insuffisant ». Le contrat, sa version et son empreinte sont restés inchangés. Aucune qualification Q2 n'a été établie. Aucun second tour n'a été lancé. Le produit n'est pas publié.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 3af5e2b7..49e2a984 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -308,6 +308,7 @@ Un changement matériel de cible, portée, risque ou instruction invalide l'auto
 - Visionneuse du contrat à droite, **en 50/50 horizontal réel**.
 - Nora reste utilisable pendant la préparation et la lecture.
 - Le modèle visuel de référence est la convergence UX Next, notamment Travail, Documents et Exécution ; **wireframe v0.4 retenu comme base D0** dans le brainstorming, sans modification Figma.
+- Décision Morris du 30 novembre 2026 : la visionneuse contractuelle hérite de la composition de Travail déjà définie à la page 5. La page 12 a été corrigée dans Figma pour cette composition. Le runtime n'aligne pas verticalement les deux panneaux. La visionneuse commence plus haut que la conversation.

 ## 8.2. Entrée conversationnelle

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 6527adb4..00d7726b 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -5935,3 +5935,15 @@ Cette synchronisation ne modifie ni code ni RECETTE/STABLE, ne clôt pas les ré
 - **Statut** : DEV CANDIDATE — NOT ACCEPTED — NOT ADOPTED
 - **Complément** : relectures coordonnées par génération et identité courante, erreur de relecture séparée d'un effet déjà confirmé, fenêtre SAS06 alignée sur la frame 1022:164 (702×823, état de chargement du contexte). Le SHA de ce complément est reporté dans le Review Pack.

+## DELIV-2026-11-30-ML5-CYCLE3-UX-AUTHORITY
+
+- **Date** : 2026-11-30
+- **Cycle** : 08 Delivery / Critical · lot 1 · cycle 3
+- **Base** : `5254c2f07288a73c2028c7dc9cc1d082539fcd1e`
+- **Publication** : non effectuée. La qualification Q1 vers Q2 n'est pas tenue.
+- **Nature** : raccordement de la référence contractuelle au tour producteur, conservation de la composition Travail décidée par Morris, un tour Nora LIVE borné.
+- **Schéma** : 031 inchangé · aucune migration
+- **Build DEV** : `72x9rFGh6SMRrkFn3-TjY` · 127.0.0.1:3100 · SCRIPTED
+- **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
+- **Statut** : LOCAL — NOT READY — NOT ACCEPTED — NOT ADOPTED
+
diff --git a/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md
index ecdc6e08..2116e38e 100644
--- a/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md
+++ b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md
@@ -29,4 +29,21 @@ Les libellés Figma techniques (READY, D6, SDK, empreinte en lecture principale)

 Le sas d'autorisation, l'inspection 50/50 depuis Travail, le contrat bloqué seul et l'instruction développée n'ont pas de PNG distinct sur ce build. L'ouverture de l'instruction n'a pas changé l'image visible. Le sas n'a pas été rouvert sur le contrat déjà réalisé, pour ne pas créer une seconde réalisation.

-La borne F2 de 2 CSS px sur les rectangles stables de la frame entière n'est pas établie.
+La borne F2 de 2 CSS px sur les rectangles stables de la frame entière n'est pas établie par les captures de ce premier rapport. Le rapport du 30 novembre 2026, ci-dessous, remplace la référence de qualification des frames de Travail.
+
+## 30 novembre 2026 — composition conservée
+
+Build `72x9rFGh6SMRrkFn3-TjY`. Playwright 1680×970, DPR 1, polices chargées. La géométrie native est celle relue dans Figma après la correction de ChatGPT.
+
+| Rectangle | Natif | Runtime | Écart |
+|---|---|---|---|
+| Conversation | 284,231,668×614 | 284,231,668×614 | 0 |
+| Visionneuse | 974,96,668×858 | 974,96,668×858 | 0 |
+| Écart horizontal | 22 | 22 | 0 |
+| Compositeur | 284,869,668×84 | 284,870,668×84 | 1 CSS px en y |
+
+Le compositeur est dans la borne maximale de 2 CSS px. Il n'est pas à l'objectif 0.
+
+La carte du sas mesure x 595, y 237, largeur 490, hauteur 496. La frame corrigée place la carte à y 370 et hauteur 230. La largeur et l'origine horizontale coïncident. La hauteur suit les phrases métier du produit : résultat attendu, simulation, Annuler. Cet écart est identifié. Il n'est pas présenté comme une conformité.
+
+12.04, 12.05 et 12.14 conservent les rectangles d'Exécution déjà tenus à 0 CSS px sur le même build. Le stage documentaire, après un clic sur une référence de document qui n'a pas ouvert la visionneuse, reste la composition normale : conversation 284,231,965×614 et colonne 1274,96,368×858. Le partage 50/50 du contrat n'a pas été appliqué à cette surface.
diff --git a/projects/sfia-studio-next/construction/evidence/realization-contract-ux/contrat-visuel.md b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/contrat-visuel.md
index 2285be72..3bc2c80e 100644
--- a/projects/sfia-studio-next/construction/evidence/realization-contract-ux/contrat-visuel.md
+++ b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/contrat-visuel.md
@@ -37,3 +37,20 @@ Empreintes SHA-256 des PNG 1680 × 970, dossier `construction/evidence/realizati
 - 12.16 `66f69214be9fb76137bc6058d7682ac0429560f8287c721a4a60b95ed5030e37`

 Les frames 12.06 à 12.13 restent dans l'inventaire Figma. Leurs captures de comparaison appartiennent aux lots de supervision et de résultats.
+
+## Actualisation du 30 novembre 2026
+
+Morris a décidé de conserver la composition runtime de Travail. La page 12 contenait une erreur de conception. ChatGPT a corrigé les frames dans Figma. Cursor n'a pas modifié Figma. Cette correction n'est pas une dérogation F2 : F2 reste 0 CSS px, avec un maximum de 2 CSS px sur les rectangles stables contractés.
+
+Les exports PNG du 29 novembre de 12.02, 12.03, 12.15 et 12.16 sont conservés comme trace. Ils ne sont plus la référence de qualification.
+
+Géométrie relue le 30 novembre par le MCP Figma, coordonnées absolues dans la frame 1680×970. Les quatre frames partagent le même stage :
+
+- Conversation : x 284, y 231, largeur 668, hauteur 614.
+- Visionneuse : x 974, y 96, largeur 668, hauteur 858.
+- Écart horizontal : 22 CSS px.
+- Compositeur : x 284, y 869, largeur 668, hauteur 84.
+
+Source de composition : page 5 `700:38`, visionneuse document `701:363`, visionneuse Git `701:406`. Frames corrigées : 12.02 `1211:117`, 12.03 `1211:676`, 12.15 `1517:1173`, 12.16 `1517:1255`.
+
+12.15 masque Exécuter et affiche « Lecture seule ». 12.16 masque Exécuter et affiche « Non exécutable ». Le sas 12.03 est une carte x 595, y 370, largeur 490, hauteur 230, avec Non et Oui.
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 9094edfa..2ef784d8 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -594,3 +594,13 @@ Addendum **append-only** ; n’altère pas les cycles ni verdicts antérieurs du
 | PDF | Choix technique **`pdfjs-dist@4.x`** retenu pour extraction serveur + rendu visionneuse (`ml5-pdf-capability-choice-20261126.md`) ; compatibilité D4 future sous réserve bytes+provenance (`ml5-pdf-d4-compatibility-20261126.md`) ; **aucun** nouvel import path D4 dans ce lot |
 | Politique cognitive | **v0.2** rendue explicite en construction (succession documentée de v0.1 provisoire) ; admission Terra catalogue WEB alignée `gpt-6.1-terra` — **sans** activation WEB LIVE |
 | WEB | Outils **progressifs** HTML session + dossier gate **`ml5-web-gate-public-dossier-20261126.md`** ; **WEB LIVE=0** ; G-WEB-PUBLIC prêt pour **décision Morris** ; campagne LIVE bornée **proposée, non exécutée** |
+
+## 11. Addendum — cycle 3, 30 novembre 2026
+
+Addendum append-only. Le lot 1 n'est pas accepté. Le produit reste à `5254c2f0` tant que la qualification Q1 vers Q2 n'est pas tenue.
+
+| Sujet | Observation |
+|---|---|
+| Composition | Décision Morris : conserver le runtime. Page 12 corrigée dans Figma. Conversation 668×614 à y 231, visionneuse 668×858 à y 96, écart 22. Compositeur runtime y 870, natif y 869. |
+| Provenance | UNCHANGED ne rattache pas le contrat au tour courant. Test de projection ajouté. |
+| Nora LIVE | Un tour, fixture isolée, conclusion insuffisante, contrat inchangé, sas Q1 fermé sans décision. Pas de Q2. |
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index f9b5c0cc..df298dd6 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -1080,7 +1080,8 @@ export default function ProjectPage() {
           supersedesContractId?: string | null;
         }>;
       };
-      const row = (j.contracts ?? []).find((c) => c.id === contractId);
+      const siblings = j.contracts ?? [];
+      const row = siblings.find((c) => c.id === contractId);
       if (!row) {
         setStatus("Contrat introuvable pour la visionneuse Travail");
         return;
@@ -1105,6 +1106,13 @@ export default function ProjectPage() {
         version: row.version,
         fingerprint: row.fingerprint,
         status: row.status,
+        historical:
+          row.version <
+          Math.max(
+            ...siblings
+              .filter((item) => item.contractKey === row.contractKey)
+              .map((item) => item.version),
+          ),
         qualificationRef: row.qualificationRef,
         title: row.body.title,
         engagements: row.body.engagements,
@@ -1126,7 +1134,7 @@ export default function ProjectPage() {
   }

   async function prepareTravailD6() {
-    if (!contractViewer || contractViewer.status !== "READY") return;
+    if (!contractViewer || contractViewer.status !== "READY" || contractViewer.historical) return;
     setTravailD6Busy(true);
     setStatus("");
     try {
@@ -3783,7 +3791,7 @@ export default function ProjectPage() {
                   selectSurface("execution");
                 }}
                 onRequestExecute={
-                  contractViewer.status === "READY"
+                  contractViewer.status === "READY" && !contractViewer.historical
                     ? () => void prepareTravailD6()
                     : undefined
                 }
@@ -4120,14 +4128,26 @@ export default function ProjectPage() {
             onNo={() => void confirmTravailD6No()}
             onCancel={() => {
               const attemptId = travailD6AttemptId;
-              setTravailD6AttemptId(null);
-              setStatus("La consultation est fermée. Aucune décision n'a été enregistrée.");
-              if (attemptId) {
-                void fetch(
+              if (!attemptId) {
+                setStatus("La consultation est fermée. Aucune décision n'a été enregistrée.");
+                return;
+              }
+              void (async () => {
+                const response = await fetch(
                   `/api/projects/${params.projectId}/realization/attempts/${attemptId}/release`,
                   { method: "POST" },
                 );
-              }
+                if (!response.ok) {
+                  const body = (await response.json().catch(() => ({}))) as {
+                    message?: string;
+                    error?: string;
+                  };
+                  setStatus(pilotRealizationMessage(body.message ?? body.error));
+                  return;
+                }
+                setTravailD6AttemptId(null);
+                setStatus("La consultation est fermée. Aucune décision n'a été enregistrée.");
+              })();
             }}
           />
         ) : null}
diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index e36773c5..9762bbec 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -7,10 +7,12 @@
  */

 import { useState } from "react";
+import { SafeMarkdown } from "@/components/SafeMarkdown";
 import {
   blockedReasonLabel,
   contractStatusLabel,
   gitScopeLabel,
+  presentPilotProse,
 } from "./realization-presentation";

 export type ContractViewerModel = {
@@ -75,9 +77,14 @@ function Lines(props: { title: string; items: string[] | undefined; empty: strin
         <p>{props.empty}</p>
       ) : (
         <ul>
-          {items.map((item) => (
-            <li key={item}>{item}</li>
-          ))}
+          {items.map((item) => {
+            const shown = presentPilotProse(item);
+            return (
+              <li key={item} title={shown === item ? undefined : item}>
+                {shown}
+              </li>
+            );
+          })}
         </ul>
       )}
     </div>
@@ -89,7 +96,7 @@ export function ContractViewer(props: {
   instructionExpanded: boolean;
   onToggleInstruction: () => void;
   onClose: () => void;
-  onOpenInExecution: () => void;
+  onOpenInExecution?: () => void;
   onRequestExecute?: () => void;
   executeDisabled?: boolean;
 }) {
@@ -98,7 +105,11 @@ export function ContractViewer(props: {

   return (
     <div
-      className="fig-contract-viewer fig-contract-viewer--page12"
+      className={
+        props.instructionExpanded
+          ? "fig-contract-viewer fig-contract-viewer--page12 is-instruction-open"
+          : "fig-contract-viewer fig-contract-viewer--page12"
+      }
       data-testid="contract-viewer"
       data-contract-id={c.contractId}
       data-fingerprint={c.fingerprint}
@@ -109,14 +120,16 @@ export function ContractViewer(props: {
           <p className="fig-cv-kicker">
             VISIONNEUSE&nbsp;&nbsp;/&nbsp;&nbsp;CONTRAT V{c.version}
           </p>
-          <button
-            type="button"
-            className="fig-cv-link"
-            data-testid="contract-open-execution"
-            onClick={props.onOpenInExecution}
-          >
-            Ouvrir dans Exécution ↗
-          </button>
+          {props.onOpenInExecution ? (
+            <button
+              type="button"
+              className="fig-cv-link"
+              data-testid="contract-open-execution"
+              onClick={props.onOpenInExecution}
+            >
+              Ouvrir dans Exécution ↗
+            </button>
+          ) : null}
         </div>
         <h2 className="fig-cv-title" data-testid="contract-viewer-title">
           {c.title}
@@ -193,7 +206,13 @@ export function ContractViewer(props: {
               </button>
               {open ? (
                 <div className="fig-cv-volet-body">
-                  <p>{body || "Cette rubrique n'est pas encore établie."}</p>
+                  <p>{presentPilotProse(body) || "Cette rubrique n'est pas encore établie."}</p>
+                  {body && presentPilotProse(body) !== body ? (
+                    <details data-testid={`contract-volet-exact-${v.key}`}>
+                      <summary>Texte exact de la rubrique</summary>
+                      <p>{body}</p>
+                    </details>
+                  ) : null}
                   {v.key === "perimeter" ? (
                     <Lines
                       title="Exclusions"
@@ -286,23 +305,26 @@ export function ContractViewer(props: {
         >
           Lire l&apos;instruction exacte de la version {c.version}
         </button>
+        <div
+          className={
+            props.instructionExpanded
+              ? "fig-cv-instruction-read"
+              : "fig-cv-instruction-read is-collapsed"
+          }
+          data-testid={
+            props.instructionExpanded
+              ? "contract-instruction-full"
+              : "contract-instruction-preview"
+          }
+        >
+          <SafeMarkdown content={presentPilotProse(c.instructionText) || "Instruction non établie."} />
+        </div>
         {props.instructionExpanded ? (
-          <pre
-            className="fig-contract-instruction-full"
-            data-testid="contract-instruction-full"
-          >
-            {c.instructionText}
-          </pre>
-        ) : (
-          <p data-testid="contract-instruction-preview" className="fig-cv-meta">
-            Aperçu. L&apos;instruction exacte reste le texte autorisé.
-            {c.instructionText
-              ? ` ${c.instructionText.slice(0, 160)}${
-                  c.instructionText.length > 160 ? "…" : ""
-                }`
-              : ""}
-          </p>
-        )}
+          <details data-testid="contract-instruction-canonical">
+            <summary>Texte canonique exact</summary>
+            <pre className="fig-contract-instruction-full">{c.instructionText}</pre>
+          </details>
+        ) : null}
       </section>

       <footer className="fig-cv-footer">
@@ -332,7 +354,11 @@ export function ContractViewer(props: {
             >
               Exécuter
             </button>
-          ) : null}
+          ) : (
+            <p className="fig-cv-footer-note" data-testid="contract-execution-availability">
+              {c.historical || c.status === "READY" ? "Lecture seule" : "Non exécutable"}
+            </p>
+          )}
         </div>
       </footer>
     </div>
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 55614ad0..79ec1a9b 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -44,6 +44,7 @@ type AttemptRow = {
     contractKey: string;
     contractVersion: number;
     workspaceKey?: string;
+    effectProviderMode?: string;
   };
   createdAt: string;
   updatedAt: string;
@@ -72,6 +73,7 @@ type ContractRow = {
   };
   readiness?: { blockedReasons?: string[] } | null;
   supersedesContractId?: string | null;
+  createdAt?: string;
 };

 export function CursorRealizationSurface(props: {
@@ -109,10 +111,13 @@ export function CursorRealizationSurface(props: {
   >([]);
   const [attempts, setAttempts] = useState<AttemptRow[]>([]);
   const [selectedContract, setSelectedContract] = useState<ContractRow | null>(null);
+  const [inspecting, setInspecting] = useState(false);
   const [instructionExpanded, setInstructionExpanded] = useState(false);
   const [confirmOpen, setConfirmOpen] = useState(false);
   const [pendingAttemptId, setPendingAttemptId] = useState<string | null>(null);
   const [selectedAttempt, setSelectedAttempt] = useState<AttemptRow | null>(null);
+  const [contractOpen, setContractOpen] = useState<Record<string, boolean>>({});
+  const [interventionOpen, setInterventionOpen] = useState<Record<string, boolean>>({});
   const [bilan, setBilan] = useState<{
     verdict: string;
     rubrics: D8Rubric[];
@@ -123,6 +128,13 @@ export function CursorRealizationSurface(props: {
   } | null>(null);
   const [bilanTab, setBilanTab] = useState<BilanTab>("synthese");
   const [status, setStatus] = useState("");
+  const [statusExact, setStatusExact] = useState("");
+  function showPilot(raw: string | null | undefined, fallback?: string) {
+    const shown = fallback ?? pilotRealizationMessage(raw);
+    setStatus(shown);
+    const exact = (raw ?? "").trim();
+    setStatusExact(exact && exact !== shown ? exact : "");
+  }
   const [busy, setBusy] = useState(false);
   const [pendingRequalify, setPendingRequalify] = useState<{
     attemptId: string;
@@ -164,6 +176,7 @@ export function CursorRealizationSurface(props: {
     if (!hit) return;
     setSelectedContract(hit);
     setSelectedAttempt(null);
+    setInspecting(true);
   }, [props.focusContractId, contracts]);

   useEffect(() => {
@@ -173,6 +186,19 @@ export function CursorRealizationSurface(props: {
     });
   }, [contracts]);

+  useEffect(() => {
+    if (selectedContract || props.focusContractId || contracts.length === 0) return;
+    const byKey = new Map<string, ContractRow[]>();
+    for (const contract of contracts) {
+      byKey.set(contract.contractKey, [...(byKey.get(contract.contractKey) ?? []), contract]);
+    }
+    const currents = [...byKey.values()].map((versions) =>
+      versions.reduce((best, item) => (item.version >= best.version ? item : best)),
+    );
+    const ready = currents.find((item) => item.status === "READY") ?? currents[0];
+    if (ready) setSelectedContract(ready);
+  }, [contracts, selectedContract, props.focusContractId]);
+
   // Deep-link ?attempt= — results opens bilan; execution selects the attempt row.
   const deepLinkedAttemptRef = useRef<string | null>(null);
   useEffect(() => {
@@ -274,6 +300,7 @@ export function CursorRealizationSurface(props: {
   async function qualifyReady(contract: ContractRow) {
     setBusy(true);
     setStatus("");
+    setStatusExact("");
     try {
       const res = await fetch(
         `/api/projects/${props.projectId}/realization/contracts/${contract.id}/ready`,
@@ -289,12 +316,10 @@ export function CursorRealizationSurface(props: {
         message?: string;
       };
       if (!res.ok) {
-        setStatus(pilotRealizationMessage(j.message ?? j.error));
+        showPilot(j.message ?? j.error);
         return;
       }
-      setStatus(
-        "Le contrat est prêt à être réalisé. Vous pouvez le consulter avant de donner votre autorisation.",
-      );
+      showPilot(null, "Le contrat est prêt à être réalisé. Vous pouvez le consulter avant de donner votre autorisation.");
       await reload();
     } finally {
       setBusy(false);
@@ -304,6 +329,7 @@ export function CursorRealizationSurface(props: {
   async function prepareFromContract(contract: ContractRow) {
     setBusy(true);
     setStatus("");
+    setStatusExact("");
     try {
       const correlationKey = `ml5-${contract.id}-${Date.now()}`;
       const res = await fetch(`/api/projects/${props.projectId}/realization/attempts/prepare`, {
@@ -322,7 +348,7 @@ export function CursorRealizationSurface(props: {
         message?: string;
       };
       if (!res.ok || !j.attemptId) {
-        setStatus(pilotRealizationMessage(j.message ?? j.error));
+        showPilot(j.message ?? j.error);
         return;
       }
       setPendingAttemptId(j.attemptId);
@@ -361,7 +387,7 @@ export function CursorRealizationSurface(props: {
         dispatch?: { status?: string; error?: string; message?: string };
       };
       if (!auth.ok) {
-        setStatus(pilotRealizationMessage(aj.message ?? aj.error));
+        showPilot(aj.message ?? aj.error);
         setConfirmOpen(false);
         setPendingAttemptId(null);
         await reload();
@@ -378,8 +404,9 @@ export function CursorRealizationSurface(props: {
           status?: string;
         };
         if (!disp.ok) {
-          setStatus(pilotRealizationMessage(dj.message ?? dj.error));
+          showPilot(dj.message ?? dj.error);
         } else {
+          setStatusExact("");
           setStatus(
             authorizationOutcome({
               simulated: true,
@@ -388,6 +415,7 @@ export function CursorRealizationSurface(props: {
           );
         }
       } else {
+        setStatusExact("");
         setStatus(
           authorizationOutcome({
             simulated: true,
@@ -415,10 +443,9 @@ export function CursorRealizationSurface(props: {
         { method: "POST" },
       );
       const j = (await res.json().catch(() => ({}))) as { message?: string; error?: string };
-      setStatus(
-        res.ok
-          ? "La consultation est fermée. Aucune décision n'a été enregistrée."
-          : pilotRealizationMessage(j.message ?? j.error),
+      showPilot(
+        res.ok ? null : j.message ?? j.error,
+        res.ok ? "La consultation est fermée. Aucune décision n'a été enregistrée." : undefined,
       );
       if (res.ok) {
         setConfirmOpen(false);
@@ -460,8 +487,9 @@ export function CursorRealizationSurface(props: {
         refused?: boolean;
       };
       if (!auth.ok) {
-        setStatus(pilotRealizationMessage(aj.message ?? aj.error));
+        showPilot(aj.message ?? aj.error);
       } else {
+        setStatusExact("");
         setStatus(authorizationOutcome({ refused: true }));
       }
       setConfirmOpen(false);
@@ -684,7 +712,14 @@ export function CursorRealizationSurface(props: {
       }
     : null;
   const selectedExecutable =
-    !!selectedContract && selectedContract.status === "READY" && !selectedIsHistorical;
+    !!selectedContract &&
+    selectedContract.status === "READY" &&
+    !selectedIsHistorical &&
+    !attempts.some(
+      (attempt) =>
+        attempt.plan.contractId === selectedContract.id &&
+        ["COMPLETED", "AUTHORIZED", "DISPATCHED", "PREPARED", "AMBIGUOUS"].includes(attempt.status),
+    );
   const interventionCount = new Set(
     contracts.map((contract) => contract.interventionId).filter((id): id is string => !!id),
   ).size;
@@ -699,17 +734,10 @@ export function CursorRealizationSurface(props: {

   const showExecutionChrome = mode === "execution";
   const showResultsChrome = mode === "results";
-  const [execFilter, setExecFilter] = useState<"all" | "active" | "done">("all");
+  const [dateFilter, setDateFilter] = useState<"all" | "recent" | "older">("all");
+  const [contractStatusFilter, setContractStatusFilter] = useState<"all" | "draft" | "ready">("all");

-  const filteredAttempts = attempts.filter((a) => {
-    if (execFilter === "active") {
-      return a.status === "DISPATCHED" || a.status === "AMBIGUOUS" || a.status === "AUTHORIZED";
-    }
-    if (execFilter === "done") {
-      return a.status === "COMPLETED" || a.status === "FAILED";
-    }
-    return true;
-  });
+  const filteredAttempts = attempts;

   const focusAttempt = selectedAttempt;

@@ -722,9 +750,17 @@ export function CursorRealizationSurface(props: {
       {status || pendingRequalify ? (
         <div className="fig-realization-status-bar" data-testid="realization-status-bar">
           {status ? (
-            <p role="status" data-testid="realization-status" className="fig-cv-meta">
-              {status}
-            </p>
+            <>
+              <p role="status" data-testid="realization-status" className="fig-cv-meta">
+                {status}
+              </p>
+              {statusExact ? (
+                <details data-testid="realization-status-exact">
+                  <summary>Motif exact</summary>
+                  <p>{statusExact}</p>
+                </details>
+              ) : null}
+            </>
           ) : null}
           {pendingRequalify ? (
             <p>
@@ -759,8 +795,57 @@ export function CursorRealizationSurface(props: {
       ) : null}

       {showExecutionChrome ? (
-        <div className="fig-exec-split" data-testid="execution-split">
-          <section className="fig-exec-list-panel" data-testid="realization-attempts">
+        <div
+          className={inspecting ? "fig-exec-split is-inspection" : "fig-exec-split"}
+          data-testid="execution-split"
+        >
+          <section
+            className="fig-exec-list-panel"
+            data-testid={inspecting && selectedContract ? "execution-mandate" : "realization-attempts"}
+          >
+            {inspecting && selectedContract ? (
+              <>
+                <p className="fig-cv-kicker">
+                  Contrat · version {selectedContract.version}
+                  {selectedIsHistorical ? " · historique" : " · actuelle"}
+                </p>
+                <h3 className="fig-cv-title">{selectedContract.body.title}</h3>
+                <p className="fig-cv-meta">{contractStatusLabel(selectedContract.status)}</p>
+                <section className="fig-exec-situation">
+                  <p className="fig-cv-kicker">MANDAT ET PORTÉE</p>
+                  <p className="fig-cv-meta">
+                    {props.projectName?.trim() || "Projet"} · version {selectedContract.version}.
+                    L&apos;autorisation porte sur cette version exacte.
+                  </p>
+                  <p className="fig-cv-meta">
+                    La transmission intégrale vers Cursor n&apos;est pas encore établie.
+                  </p>
+                </section>
+                <section className="fig-exec-situation">
+                  <p className="fig-cv-kicker">CONTRÔLES</p>
+                  <p className="fig-cv-meta">Le contrat et son instruction sont identifiés.</p>
+                  <p className="fig-cv-meta">
+                    Les droits effectifs ne sont pas tous vérifiés à ce stade.
+                  </p>
+                </section>
+                <div className="fig-exec-filters">
+                  <button type="button" className="btn secondary" data-testid="execution-back-to-interventions" onClick={() => setInspecting(false)}>
+                    Retour aux interventions
+                  </button>
+                  {selectedExecutable ? (
+                    <button
+                      type="button"
+                      className="btn"
+                      disabled={busy}
+                      onClick={() => void prepareFromContract(selectedContract)}
+                    >
+                      Exécuter
+                    </button>
+                  ) : null}
+                </div>
+              </>
+            ) : (
+              <>
             <div className="fig-exec-list-head">
               <h3>Interventions du projet</h3>
               <span className="fig-exec-count">
@@ -768,42 +853,83 @@ export function CursorRealizationSurface(props: {
               </span>
             </div>
             <div className="fig-exec-filters" role="group" aria-label="Filtres">
-              {(
-                [
-                  ["all", "Tous"],
-                  ["active", "Actives"],
-                  ["done", "Terminées"],
-                ] as const
-              ).map(([id, label]) => (
-                <button
-                  key={id}
-                  type="button"
-                  className={
-                    execFilter === id ? "fig-exec-filter is-active" : "fig-exec-filter"
+              <label className="fig-exec-filter-field">
+                <span className="sr-only">Date</span>
+                <select
+                  className="fig-exec-filter-select"
+                  data-testid="execution-date-filter"
+                  value={dateFilter}
+                  onChange={(event) =>
+                    setDateFilter(event.target.value as "all" | "recent" | "older")
                   }
-                  onClick={() => setExecFilter(id)}
                 >
-                  {label}
-                </button>
-              ))}
+                  <option value="all">Date : Toutes</option>
+                  <option value="recent">Date : 30 derniers jours</option>
+                  <option value="older">Date : Antérieures</option>
+                </select>
+              </label>
+              <label className="fig-exec-filter-field">
+                <span className="sr-only">Statut</span>
+                <select
+                  className="fig-exec-filter-select"
+                  data-testid="execution-status-filter"
+                  value={contractStatusFilter}
+                  onChange={(event) =>
+                    setContractStatusFilter(event.target.value as "all" | "draft" | "ready")
+                  }
+                >
+                  <option value="all">Statut : Tous</option>
+                  <option value="draft">Statut : En préparation</option>
+                  <option value="ready">Statut : Prêt à réaliser</option>
+                </select>
+              </label>
             </div>
             {filteredAttempts.length === 0 && contracts.length === 0 ? (
               <p className="muted">Aucune intervention Cursor pour ce projet.</p>
             ) : (
               <ul className="fig-exec-cards">
-                {[...contractGroups.entries()].map(([interventionId, rows]) => (
+                {[...contractGroups.entries()].map(([interventionId, rows]) => {
+                  const visibleRows = rows.filter((contract) => {
+                    if (contractStatusFilter === "draft" && contract.status !== "DRAFT" && contract.status !== "NEEDS_REVISION") {
+                      return false;
+                    }
+                    if (contractStatusFilter === "ready" && contract.status !== "READY") return false;
+                    if (dateFilter !== "all" && contract.createdAt) {
+                      const age = Date.now() - Date.parse(contract.createdAt);
+                      const recent = age <= 30 * 24 * 60 * 60 * 1000;
+                      if (dateFilter === "recent" && !recent) return false;
+                      if (dateFilter === "older" && recent) return false;
+                    }
+                    return true;
+                  });
+                  if (visibleRows.length === 0) return null;
+                  const contractCount = new Set(visibleRows.map((contract) => contract.contractKey)).size;
+                  return (
                   <li key={`iv-${interventionId}`}>
-                      <p className="fig-exec-card-kicker" data-testid={`intervention-${interventionId}`}>
-                      {interventionId === "unattached"
-                        ? "Contrats sans intervention identifiée"
-                        : interventionTitle.get(interventionId) || "Intervention"}
-                    </p>
-                    {interventionId !== "unattached" && interventions.find((item) => item.id === interventionId)?.objective ? (
-                      <p>{interventions.find((item) => item.id === interventionId)?.objective}</p>
-                    ) : null}
+                    <details
+                      open={interventionOpen[interventionId] !== false}
+                      className="fig-exec-intervention"
+                      data-testid={`intervention-${interventionId}`}
+                      onToggle={(event) => {
+                        const next = event.currentTarget.open;
+                        setInterventionOpen((prev) =>
+                          prev[interventionId] === next ? prev : { ...prev, [interventionId]: next },
+                        );
+                      }}
+                    >
+                      <summary>
+                        <span className="fig-exec-card-kicker">
+                          {interventionId === "unattached"
+                            ? "Contrats sans intervention identifiée"
+                            : interventionTitle.get(interventionId) || "Intervention"}
+                        </span>
+                        <span className="fig-exec-card-meta">
+                          {contractCount} contrat{contractCount === 1 ? "" : "s"} · {visibleRows.length} version{visibleRows.length === 1 ? "" : "s"}
+                        </span>
+                      </summary>
                     <ul className="fig-exec-cards">
                       {Object.entries(
-                        rows.reduce<Record<string, ContractRow[]>>((groups, contract) => {
+                        visibleRows.reduce<Record<string, ContractRow[]>>((groups, contract) => {
                           groups[contract.contractKey] = [
                             ...(groups[contract.contractKey] ?? []),
                             contract,
@@ -813,42 +939,85 @@ export function CursorRealizationSurface(props: {
                       ).map(([contractKey, versions]) => {
                         const ordered = [...versions].sort((a, b) => b.version - a.version);
                         const current = ordered[0];
+                        const opened = ordered.some((c) => c.id === selectedContract?.id);
+                        const detailsOpen = contractOpen[contractKey] ?? opened;
                         return (
                           <li key={contractKey}>
-                            <details open data-testid={`contract-key-${contractKey}`}>
+                            <details
+                              open={detailsOpen}
+                              className={opened ? "fig-exec-contract is-current" : "fig-exec-contract"}
+                              data-testid={`contract-key-${contractKey}`}
+                              onToggle={(event) => {
+                                const next = event.currentTarget.open;
+                                setContractOpen((prev) =>
+                                  prev[contractKey] === next ? prev : { ...prev, [contractKey]: next },
+                                );
+                              }}
+                            >
                               <summary>
+                              <p className="fig-exec-card-title" title={current?.body.title || "Contrat"}>
                                 {current?.body.title || "Contrat"}
+                              </p>
+                              <p className="fig-exec-card-meta">
+                                Version {current?.version ?? "—"} · {contractStatusLabel(current?.status)}
+                              </p>
                               </summary>
-                              <ul className="fig-exec-cards">
+                              <ul className="fig-exec-versions">
                                 {ordered.map((c) => {
                                   const currentVersion = currentVersionByKey.get(c.contractKey) ?? c.version;
                                   const historical = c.version < currentVersion;
                                   const selected = selectedContract?.id === c.id && !selectedAttempt;
+                                  const linked = filteredAttempts.filter(
+                                    (attempt) => attempt.plan.contractId === c.id,
+                                  );
                                   return (
                                     <li key={`c-${c.id}`}>
                                       <button
                                         type="button"
                                         className={
-                                          selected ? "fig-exec-card is-selected" : "fig-exec-card"
+                                          selected ? "fig-exec-version is-selected" : "fig-exec-version"
                                         }
                                         data-testid={`contract-select-${c.id}`}
                                         data-historical={historical ? "1" : "0"}
                                         disabled={busy}
+                                        title={c.body.title}
                                         onClick={() => {
                                           setSelectedContract(c);
                                           setSelectedAttempt(null);
+                                          setInspecting(false);
                                           setBilan(null);
                                           setInstructionExpanded(false);
                                         }}
                                       >
-                                        <span className="fig-exec-card-kicker">
-                                          Version {c.version}
-                                          {historical ? " · historique" : " · actuelle"}
-                                          {" · "}
-                                          {contractStatusLabel(c.status)}
-                                        </span>
-                                        <span className="fig-exec-card-title">{c.body.title}</span>
+                                        Version {c.version}
+                                        {historical ? " · historique" : " · actuelle"}
+                                        {" · "}
+                                        {contractStatusLabel(c.status)}
                                       </button>
+                                      {linked.length > 0 ? (
+                                        <ul className="fig-exec-versions">
+                                          {linked.map((attempt) => (
+                                            <li key={attempt.attemptId}>
+                                              <button
+                                                type="button"
+                                                className="fig-exec-version"
+                                                data-testid={`attempt-row-${attempt.attemptId}`}
+                                                onClick={() => {
+                                                  setSelectedAttempt(attempt);
+                                                  setSelectedContract(c);
+                                                  setInspecting(false);
+                                                }}
+                                              >
+                                                {attempt.plan.effectProviderMode === "SCRIPTED"
+                                                  ? "Simulation"
+                                                  : "Réalisation"}
+                                                {" · "}
+                                                {attemptStatusLabel(attempt.status)}
+                                              </button>
+                                            </li>
+                                          ))}
+                                        </ul>
+                                      ) : null}
                                     </li>
                                   );
                                 })}
@@ -858,69 +1027,20 @@ export function CursorRealizationSurface(props: {
                         );
                       })}
                     </ul>
+                    </details>
                   </li>
-                ))}
-                {filteredAttempts.map((a) => {
-                  const selected = focusAttempt?.attemptId === a.attemptId && !selectedContract;
-                  return (
-                    <li key={a.attemptId} data-testid={`attempt-row-${a.attemptId}`}>
-                      <button
-                        type="button"
-                        className={
-                          selected ? "fig-exec-card is-selected" : "fig-exec-card"
-                        }
-                        onClick={() => {
-                          setSelectedAttempt(a);
-                          setSelectedContract(null);
-                          setBilan(null);
-                          if (mode === "execution") {
-                            props.onPilotConsulted?.({
-                              kind: "execution",
-                              attemptId: a.attemptId,
-                              title: `Exécution ${a.attemptId.slice(0, 12)}`,
-                              refLabel: a.status,
-                            });
-                          }
-                        }}
-                      >
-                        <span className="fig-exec-card-kicker">
-                          {attemptStatusLabel(a.status)}
-                        </span>
-                        <span className="fig-exec-card-title">
-                          {attemptActivityLabel(
-                            a.live.lastActivitySummary,
-                            a.plan.contractVersion,
-                          )}
-                        </span>
-                        <span className="fig-exec-card-meta">
-                          {terminalLabel(a.live.terminalStatus)}
-                          {a.status === "AMBIGUOUS" ? " · à confirmer" : ""}
-                        </span>
-                      </button>
-                    </li>
                   );
                 })}
               </ul>
             )}
+              </>
+            )}
           </section>

           <section className="fig-exec-detail-panel" data-testid="execution-detail">
-            {viewerModel && selectedContract ? (
+            {viewerModel && selectedContract && inspecting ? (
               <>
-                <ContractViewer
-                  contract={viewerModel}
-                  instructionExpanded={instructionExpanded}
-                  onToggleInstruction={() => setInstructionExpanded((v) => !v)}
-                  onClose={() => setSelectedContract(null)}
-                  onOpenInExecution={() => setSelectedContract(selectedContract)}
-                  onRequestExecute={
-                    selectedExecutable
-                      ? () => void prepareFromContract(selectedContract)
-                      : undefined
-                  }
-                  executeDisabled={busy || !selectedExecutable}
-                />
-                <div className="fig-exec-filters" style={{ marginTop: 12 }}>
+                <div className="fig-exec-detail-head">
                   {!selectedIsHistorical &&
                   (selectedContract.status === "DRAFT" ||
                     selectedContract.status === "NEEDS_REVISION") ? (
@@ -934,23 +1054,110 @@ export function CursorRealizationSurface(props: {
                       Vérifier si le contrat est prêt
                     </button>
                   ) : null}
-                  {selectedIsHistorical ? (
-                    <p className="fig-travail-viewer-meta" data-testid="contract-historical">
-                      Cette version est conservée. Elle ne peut plus être réalisée.
+                </div>
+                <ContractViewer
+                  contract={viewerModel}
+                  instructionExpanded={instructionExpanded}
+                  onToggleInstruction={() => setInstructionExpanded((v) => !v)}
+                  onClose={() => setInspecting(false)}
+                  onRequestExecute={
+                    selectedExecutable
+                      ? () => void prepareFromContract(selectedContract)
+                      : undefined
+                  }
+                  executeDisabled={busy || !selectedExecutable}
+                />
+              </>
+            ) : selectedContract && !selectedAttempt ? (
+              <>
+                <div className="fig-exec-detail-head">
+                  <p className="fig-cv-kicker">
+                    Version {selectedContract.version}
+                    {selectedIsHistorical ? " · historique" : " · actuelle"}
+                  </p>
+                  <span className="fig-tag">{contractStatusLabel(selectedContract.status)}</span>
+                </div>
+                <h3 className="fig-cv-title">{selectedContract.body.title}</h3>
+                <div className="fig-exec-detail-grid fig-exec-detail-grid--3">
+                  <div className="fig-exec-detail-card">
+                    <p className="fig-exec-detail-card-label">PROJET</p>
+                    <p className="fig-exec-detail-card-value">
+                      {props.projectName?.trim() || props.projectId}
                     </p>
-                  ) : null}
-                  {selectedExecutable ? (
+                  </div>
+                  <div className="fig-exec-detail-card">
+                    <p className="fig-exec-detail-card-label">VERSION</p>
+                    <p className="fig-exec-detail-card-value">
+                      Version {selectedContract.version}
+                    </p>
+                  </div>
+                  <div className="fig-exec-detail-card">
+                    <p className="fig-exec-detail-card-label">RÉALISATION</p>
+                    <p className="fig-exec-detail-card-value">
+                      {attempts.filter((a) => a.plan.contractId === selectedContract.id).length === 0
+                        ? "Aucune"
+                        : `${attempts.filter((a) => a.plan.contractId === selectedContract.id).length}`}
+                    </p>
+                  </div>
+                </div>
+                <section className="fig-exec-situation" data-testid="execution-situation" data-situation="contract">
+                  <p className="fig-cv-kicker">SITUATION ACTUELLE</p>
+                  <p className="fig-cv-meta">
+                    {(() => {
+                      const linked = attempts.filter(
+                        (attempt) => attempt.plan.contractId === selectedContract.id,
+                      );
+                      const refused = linked.some((attempt) => attempt.status === "CANCELLED");
+                      const realized = linked.some((attempt) =>
+                        ["COMPLETED", "AUTHORIZED", "DISPATCHED"].includes(attempt.status),
+                      );
+                      const waiting = linked.some((attempt) => attempt.status === "PREPARED");
+                      if (selectedIsHistorical) {
+                        return "Cette version est conservée. Elle ne peut plus être réalisée.";
+                      }
+                      if (waiting) return "Une décision est en attente sur cette version.";
+                      if (refused && realized) {
+                        return "Un refus a été enregistré, puis une réalisation a été engagée. Le refus reste distinct.";
+                      }
+                      if (realized) {
+                        return "Une réalisation a déjà été engagée sur cette version. Cet état ne prouve pas que le résultat est conforme.";
+                      }
+                      if (refused) {
+                        return "Un refus a été enregistré. Cette version peut être proposée de nouveau.";
+                      }
+                      if (selectedContract.status === "READY") {
+                        return "Le contrat est prêt. L'autorisation n'est pas encore donnée.";
+                      }
+                      return "Le contrat n'est pas encore prêt à être réalisé.";
+                    })()}
+                  </p>
+                  <div className="fig-exec-filters">
                     <button
                       type="button"
                       className="btn"
-                      data-testid={`contract-prepare-${selectedContract.id}`}
-                      disabled={busy}
-                      onClick={() => void prepareFromContract(selectedContract)}
+                      data-testid="contract-consult"
+                      onClick={() => {
+                        setInspecting(true);
+                        setInstructionExpanded(false);
+                      }}
                     >
-                      Préparer l&apos;autorisation
+                      Consulter le contrat
                     </button>
-                  ) : null}
-                </div>
+                    {!selectedIsHistorical &&
+                    (selectedContract.status === "DRAFT" ||
+                      selectedContract.status === "NEEDS_REVISION") ? (
+                      <button
+                        type="button"
+                        className="btn secondary"
+                        data-testid={`contract-ready-${selectedContract.id}`}
+                        disabled={busy}
+                        onClick={() => void qualifyReady(selectedContract)}
+                      >
+                        Vérifier si le contrat est prêt
+                      </button>
+                    ) : null}
+                  </div>
+                </section>
               </>
             ) : focusAttempt ? (
               <>
@@ -998,7 +1205,7 @@ export function CursorRealizationSurface(props: {
                     </p>
                   </div>
                 </div>
-                <section className="fig-exec-situation" data-testid="execution-situation">
+                <section className="fig-exec-situation" data-testid="execution-situation" data-situation="attempt">
                   <p className="fig-cv-kicker">SITUATION ACTUELLE</p>
                   <p className="fig-cv-meta">
                     {attemptStatusLabel(focusAttempt.status)}.{" "}
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraComposition.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraComposition.tsx
index ed4fe403..2d2a8a5c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraComposition.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraComposition.tsx
@@ -653,6 +653,7 @@ function RefsCluster(props: {
             className="fig-nora-ref-link"
             data-testid="nora-ref-link"
             data-ref-kind={r.kind}
+            data-ref-id={r.resourceId ?? ""}
             onClick={() => props.onReference?.(r)}
           >
             Consulter · {r.label}
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
index 8af3d7d3..6d82344b 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
@@ -330,6 +330,7 @@ export function NoraConversation(props: {
                           className="fig-nora-ref-link"
                           data-testid="nora-ref-link"
                           data-ref-kind={r.kind}
+                          data-ref-id={r.resourceId ?? ""}
                           onClick={() => props.onReference?.(r)}
                         >
                           Consulter · {r.label}
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
index c4dbf25a..fd1224f2 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
@@ -81,7 +81,27 @@ export function pilotRealizationMessage(raw: string | null | undefined): string
   if (/D\d|SDK|dispatch|fingerprint|correlationKey|PAYLOAD|READY/i.test(text)) {
     return "Cette action n'a pas pu être menée. Consultez le contrat, puis recommencez si vous souhaitez décider.";
   }
-  return text;
+  return "Cette action n'a pas pu être menée. Le motif exact reste dans les détails de diagnostic.";
+}
+
+/** Known technical fragments the Pilot must still be able to understand. */
+export function presentPilotProse(raw: string | null | undefined): string {
+  const text = (raw ?? "").trim();
+  if (!text) return "";
+  return text
+    .replace(
+      /claim fence invalid/gi,
+      "Studio ne peut plus garantir que cette action correspond à la réalisation autorisée. La réalisation doit être arrêtée.",
+    )
+    .replace(
+      /\bAMBIGUOUS\b/g,
+      "L'état de la réalisation ne peut pas encore être confirmé. Une vérification est nécessaire.",
+    )
+    .replace(
+      /pas de rollback automatique[^.]*/gi,
+      "Les modifications réalisées ne seront pas automatiquement annulées",
+    )
+    .replace(/D4:document:\S+/g, "Document de référence — titre indisponible");
 }

 export function attemptActivityLabel(
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index d6fc3a1f..1e26a3ec 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -6993,7 +6993,7 @@
 /* Execution list/detail (12.04) */
 .fig-exec-split {
   display: grid;
-  grid-template-columns: minmax(280px, 437fr) minmax(0, 903fr);
+  grid-template-columns: minmax(280px, 553fr) minmax(0, 787fr);
   gap: 18px;
   align-items: stretch;
   min-width: 0;
@@ -7001,11 +7001,51 @@
 .fig-exec-list-panel,
 .fig-exec-detail-panel {
   min-width: 0;
+  max-height: min(688px, calc(100vh - 220px));
+  overflow: auto;
   padding: 20px;
   border: 1px solid #2b3850;
   border-radius: 10px;
   background: #151d2c;
 }
+.fig-exec-contract {
+  display: flex;
+  flex-direction: column;
+  gap: 4px;
+  padding: 10px 12px;
+  border-radius: 10px;
+  border: 1px solid #2b3850;
+  background: #1b2639;
+}
+.fig-exec-contract.is-current { background: #242c4b; }
+.fig-exec-versions {
+  list-style: none;
+  margin: 4px 0 0;
+  padding: 0 0 0 12px;
+  display: flex;
+  flex-direction: column;
+  gap: 2px;
+}
+.fig-exec-version {
+  display: block;
+  width: 100%;
+  text-align: left;
+  border: 0;
+  background: transparent;
+  color: #a3b0c7;
+  font-size: 12px;
+  padding: 3px 0;
+  cursor: pointer;
+}
+.fig-exec-version.is-selected { color: #f3f5ff; font-weight: 600; }
+.fig-cv-instruction-read.is-collapsed {
+  max-height: 4.5rem;
+  overflow: hidden;
+}
+.project-ml5-realization-stage {
+  max-height: calc(100vh - 150px);
+  overflow: auto;
+}
 .fig-exec-list-head {
   display: flex;
   align-items: center;
@@ -7044,6 +7084,39 @@
   color: #f3f5ff;
   background: #242c4b;
 }
+.fig-exec-filter-field { flex: 1; min-width: 0; }
+.fig-exec-filter-select {
+  width: 100%;
+  height: 42px;
+  border-radius: 10px;
+  border: 1px solid #2b3850;
+  background: #1b2639;
+  color: #a3b0c7;
+  padding: 0 12px;
+  font-size: 12px;
+}
+.fig-exec-intervention > summary,
+.fig-exec-contract > summary {
+  cursor: pointer;
+  list-style: none;
+}
+.fig-exec-intervention > summary::-webkit-details-marker,
+.fig-exec-contract > summary::-webkit-details-marker { display: none; }
+.fig-contract-viewer.is-instruction-open .fig-cv-engagements,
+.fig-contract-viewer.is-instruction-open .fig-cv-volets,
+.fig-contract-viewer.is-instruction-open .fig-cv-section-label {
+  display: none;
+}
+.fig-cv-footer-note {
+  margin: 0;
+  color: #a3b0c7;
+  font-size: 13px;
+  line-height: 40px;
+}
+.fig-contract-viewer.is-instruction-open .fig-cv-instruction-read {
+  max-height: 445px;
+  overflow: auto;
+}
 .fig-exec-cards {
   list-style: none;
   margin: 0;
@@ -7068,7 +7141,15 @@
 }
 .fig-exec-card.is-selected { background: #242c4b; }
 .fig-exec-card-kicker { font-size: 10px; font-weight: 600; color: #7477ed; }
-.fig-exec-card-title { font-size: 13px; font-weight: 600; color: #f3f5ff; }
+.fig-exec-card-title {
+  font-size: 13px;
+  font-weight: 600;
+  color: #f3f5ff;
+  display: -webkit-box;
+  -webkit-line-clamp: 2;
+  -webkit-box-orient: vertical;
+  overflow: hidden;
+}
 .fig-exec-card-meta { font-size: 11px; color: #a3b0c7; }
 .fig-exec-detail-head {
   display: flex;
diff --git a/projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx b/projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx
index 3ec15bf8..107eefab 100644
--- a/projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx
+++ b/projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx
@@ -560,6 +560,13 @@ function StudioShellInner({ children }: { children: React.ReactNode }) {
               ? "1"
               : undefined
           }
+          data-realization-layout={
+            projectId &&
+            !projectSpaceBlocked &&
+            ["execution", "publication"].includes(parseStudioSurface(surface) ?? "")
+              ? "1"
+              : undefined
+          }
         >
           {children}
         </main>
diff --git a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
index 453e4119..d267dbcd 100644
--- a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
+++ b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
@@ -258,6 +258,78 @@ html.studio-shell-lock body {
   width: 100%;
 }

+/* Page 12 — bandeau flush with the rail, panels at the native 688px. */
+.studio-shell-main[data-realization-layout="1"] {
+  padding: 0;
+  display: flex;
+  flex-direction: column;
+  overflow: hidden;
+}
+.studio-shell-main[data-realization-layout="1"] > .project-space-page {
+  flex: 1 1 auto;
+  min-height: 0;
+  overflow: hidden;
+  display: flex;
+  flex-direction: column;
+  gap: 0;
+  width: 100%;
+}
+.studio-shell-main[data-realization-layout="1"] .project-space-header--breadcrumb-only {
+  position: static;
+  flex: 0 0 70px;
+  height: 70px;
+  min-height: 70px;
+  padding: 0 38px;
+  box-sizing: border-box;
+}
+.studio-shell-main[data-realization-layout="1"] .project-ml5-realization-stage {
+  flex: 1 1 auto;
+  min-height: 0;
+  max-height: none;
+  overflow: auto;
+  padding: 30px 38px 26px;
+  gap: 18px;
+  box-sizing: border-box;
+}
+.studio-shell-main[data-realization-layout="1"] .project-space-hero {
+  flex: 0 0 118px;
+  height: 118px;
+  margin: 0;
+  overflow: hidden;
+  display: flex;
+  flex-direction: column;
+  justify-content: flex-start;
+  gap: 8px;
+}
+.studio-shell-main[data-realization-layout="1"] .project-space-hero .fig-kicker {
+  margin: 0;
+  font-size: 11px;
+  line-height: 13px;
+  font-weight: 600;
+}
+.studio-shell-main[data-realization-layout="1"] .project-space-hero .fig-hero-title {
+  font-size: 33px;
+  font-weight: 700;
+  line-height: 40px;
+  height: 40px;
+}
+.studio-shell-main[data-realization-layout="1"] .project-space-hero .fig-hero-sub {
+  margin: 0;
+  font-size: 13px;
+  line-height: 16px;
+}
+.studio-shell-main[data-realization-layout="1"] .fig-exec-split {
+  height: 688px;
+}
+.studio-shell-main[data-realization-layout="1"] .fig-exec-list-panel,
+.studio-shell-main[data-realization-layout="1"] .fig-exec-detail-panel {
+  height: 688px;
+  max-height: 688px;
+}
+.studio-shell-main[data-realization-layout="1"] .fig-exec-split.is-inspection {
+  grid-template-columns: minmax(280px, 596fr) minmax(0, 744fr);
+}
+
 .studio-shell-main-mobile-pad {
   padding-bottom: calc(5.5rem + env(safe-area-inset-bottom, 0px));
 }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 0d267acb..e233f034 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -9,6 +9,7 @@ import {
   documents,
   effectAttempts,
   humanDecisions,
+  technicalContracts,
   knowledgeAcquis,
   knowledgeOpenPoints,
   messages,
@@ -191,6 +192,8 @@ import {
 } from "./intent-conduction";
 import { draftProjectionFromQualification } from "@/domains/preparation/projection";
 import {
+  applyPersistedContractProvenance,
+  attachProducedContractReferences,
   buildTurnProjection,
   extractTurnProjectionFromResultJson,
   type TurnProjection,
@@ -669,7 +672,22 @@ export async function listTurnProjections(pilotId: string, preparationId: string
       ...(knowledgeEffects ? { knowledgeEffects } : {}),
     });
   }
-  return out;
+  if (!ctx.project) return out;
+  const produced = await db
+    .select({
+      id: technicalContracts.id,
+      version: technicalContracts.version,
+      title: technicalContracts.title,
+      sourceTurnCommandId: technicalContracts.sourceTurnCommandId,
+    })
+    .from(technicalContracts)
+    .where(
+      and(
+        eq(technicalContracts.projectId, ctx.project.id),
+        eq(technicalContracts.pilotId, pilotId),
+      ),
+    );
+  return attachProducedContractReferences(out, produced);
 }

 /** Qualification decision before extract/D4 — metadata only, never blocks D4. */
@@ -5300,6 +5318,34 @@ export async function postUserMessageAndNora(
     }),
   };

+  if (preparedContract?.contractId && resultPayload.turnProjection && ctx.project) {
+    const persisted = (
+      await db
+        .select({
+          id: technicalContracts.id,
+          version: technicalContracts.version,
+          title: technicalContracts.title,
+          sourceTurnCommandId: technicalContracts.sourceTurnCommandId,
+          projectId: technicalContracts.projectId,
+          pilotId: technicalContracts.pilotId,
+        })
+        .from(technicalContracts)
+        .where(
+          and(
+            eq(technicalContracts.id, preparedContract.contractId),
+            eq(technicalContracts.projectId, ctx.project.id),
+            eq(technicalContracts.pilotId, pilotId),
+          ),
+        )
+        .limit(1)
+    )[0];
+    resultPayload.turnProjection = applyPersistedContractProvenance(
+      resultPayload.turnProjection,
+      persisted ?? null,
+      { projectId: ctx.project.id, pilotId },
+    );
+  }
+
   if (turnRaceHooks.beforeTerminalCommit) {
     await turnRaceHooks.beforeTerminalCommit();
   }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts b/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
index a8af8deb..c1dca417 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
@@ -190,6 +190,77 @@ export function parseTurnProjection(raw: unknown): TurnProjection | null {
   };
 }

+export type PersistedContractProvenance = {
+  id: string;
+  version: number;
+  title: string;
+  sourceTurnCommandId: string | null;
+  projectId: string;
+  pilotId: string;
+};
+
+/**
+ * Commit-time decision for one persisted contract row.
+ * The row's source turn is the only production link. An UNCHANGED return keeps
+ * the earlier turn: this projection does not gain a contract reference.
+ * A different version is a different row and is never substituted here.
+ */
+export function applyPersistedContractProvenance<T extends TurnProjection>(
+  projection: T,
+  contract: PersistedContractProvenance | null,
+  scope: { projectId: string; pilotId: string },
+): T {
+  if (!contract) return projection;
+  if (contract.projectId !== scope.projectId || contract.pilotId !== scope.pilotId) {
+    return projection;
+  }
+  const [next] = attachProducedContractReferences([projection], [contract]);
+  return next ?? projection;
+}
+
+/**
+ * Expose a contract the turn already produced.
+ * Identity comes only from the persisted contract row and its source turn.
+ * A later version of the same contract is a different row and stays on its own turn.
+ */
+export function attachProducedContractReferences<T extends TurnProjection>(
+  projections: T[],
+  contracts: Array<{
+    id: string;
+    version: number;
+    title: string;
+    sourceTurnCommandId: string | null;
+  }>,
+): T[] {
+  return projections.map((projection) => {
+    const turnId = projection.turnCommandId;
+    if (!turnId) return projection;
+    const produced = contracts.filter((contract) => contract.sourceTurnCommandId === turnId);
+    if (produced.length === 0) return projection;
+    const references = [...projection.references];
+    for (const contract of produced) {
+      const title = contract.title.trim();
+      const label = title ? `${title} · version ${contract.version}` : `Contrat · version ${contract.version}`;
+      const existing = references.findIndex(
+        (reference) => reference.kind === "contract" && reference.resourceId === contract.id,
+      );
+      if (existing >= 0) {
+        if (title && references[existing]?.label !== label) {
+          references[existing] = { ...references[existing], label };
+        }
+        continue;
+      }
+      references.push({
+        kind: "contract",
+        label,
+        resourceId: contract.id,
+        available: true,
+      });
+    }
+    return references === projection.references ? projection : { ...projection, references };
+  });
+}
+
 export function extractTurnProjectionFromResultJson(
   resultJson: string | null | undefined,
 ): TurnProjection | null {
diff --git a/projects/sfia-studio-next/web/tests/unit/ensemble05-turn-projection.test.ts b/projects/sfia-studio-next/web/tests/unit/ensemble05-turn-projection.test.ts
index 1c38cb32..879770e0 100644
--- a/projects/sfia-studio-next/web/tests/unit/ensemble05-turn-projection.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ensemble05-turn-projection.test.ts
@@ -1,5 +1,7 @@
 import { describe, expect, it } from "vitest";
 import {
+  applyPersistedContractProvenance,
+  attachProducedContractReferences,
   buildTurnProjection,
   parseTurnProjection,
   resolveActionableProjections,
@@ -127,6 +129,146 @@ describe("ensemble05 turn projection (M1 / P1-A)", () => {
     expect(parseTurnProjection(built)?.choices[0]?.label).toBe("Go");
     expect(parseTurnProjection({ schemaVersion: "other" })).toBeNull();
   });
+
+  it("attaches only the contract produced by that turn", () => {
+    const current = buildTurnProjection({
+      messageId: "m2",
+      turnCommandId: "turn-v2",
+      status: "COMPLETE",
+      finalized: true,
+    });
+    const historical = buildTurnProjection({
+      messageId: "m1",
+      turnCommandId: "turn-v1",
+      status: "COMPLETE",
+      finalized: true,
+    });
+    const attached = attachProducedContractReferences([current, historical], [
+      {
+        id: "contract-v1",
+        version: 1,
+        title: "Page locale",
+        sourceTurnCommandId: "turn-v1",
+      },
+      {
+        id: "contract-v2",
+        version: 2,
+        title: "Page locale",
+        sourceTurnCommandId: "turn-v2",
+      },
+    ]);
+    expect(attached[0]?.references).toEqual([
+      expect.objectContaining({ kind: "contract", resourceId: "contract-v2" }),
+    ]);
+    expect(attached[1]?.references.map((reference) => reference.resourceId)).toEqual(["contract-v1"]);
+    expect(attached[1]?.references[0]?.label).toContain("version 1");
+  });
+
+  it("does not attach an UNCHANGED contract to the current turn", () => {
+    const current = buildTurnProjection({
+      messageId: "m-now",
+      turnCommandId: "turn-now",
+      status: "COMPLETE",
+      finalized: true,
+    });
+    const unchanged = applyPersistedContractProvenance(
+      current,
+      {
+        id: "contract-v1",
+        version: 1,
+        title: "Page locale",
+        sourceTurnCommandId: "turn-origin",
+        projectId: "proj-a",
+        pilotId: "pilot-a",
+      },
+      { projectId: "proj-a", pilotId: "pilot-a" },
+    );
+    expect(unchanged.references.filter((reference) => reference.kind === "contract")).toEqual([]);
+    const origin = buildTurnProjection({
+      messageId: "m-origin",
+      turnCommandId: "turn-origin",
+      status: "COMPLETE",
+      finalized: true,
+    });
+    const reloaded = attachProducedContractReferences([origin, unchanged], [
+      {
+        id: "contract-v1",
+        version: 1,
+        title: "Page locale",
+        sourceTurnCommandId: "turn-origin",
+      },
+      {
+        id: "contract-v2",
+        version: 2,
+        title: "Page locale reprise",
+        sourceTurnCommandId: "turn-v2",
+      },
+    ]);
+    expect(reloaded[0]?.references.map((reference) => reference.resourceId)).toEqual(["contract-v1"]);
+    expect(reloaded[0]?.references[0]?.label).toContain("version 1");
+    expect(reloaded[1]?.references.filter((reference) => reference.kind === "contract")).toEqual([]);
+  });
+
+  it("attaches the persisted version when this turn produced it", () => {
+    const current = buildTurnProjection({
+      messageId: "m-now",
+      turnCommandId: "turn-now",
+      status: "COMPLETE",
+      finalized: true,
+    });
+    const produced = applyPersistedContractProvenance(
+      current,
+      {
+        id: "contract-v1",
+        version: 1,
+        title: "Page locale",
+        sourceTurnCommandId: "turn-now",
+        projectId: "proj-a",
+        pilotId: "pilot-a",
+      },
+      { projectId: "proj-a", pilotId: "pilot-a" },
+    );
+    const again = applyPersistedContractProvenance(
+      produced,
+      {
+        id: "contract-v1",
+        version: 1,
+        title: "Page locale",
+        sourceTurnCommandId: "turn-now",
+        projectId: "proj-a",
+        pilotId: "pilot-a",
+      },
+      { projectId: "proj-a", pilotId: "pilot-a" },
+    );
+    expect(again.references.filter((reference) => reference.kind === "contract")).toEqual([
+      expect.objectContaining({
+        resourceId: "contract-v1",
+        label: "Page locale · version 1",
+      }),
+    ]);
+  });
+
+  it("refuses a contract from another project or pilot", () => {
+    const current = buildTurnProjection({
+      messageId: "m-now",
+      turnCommandId: "turn-now",
+      status: "COMPLETE",
+      finalized: true,
+    });
+    const foreign = applyPersistedContractProvenance(
+      current,
+      {
+        id: "contract-v1",
+        version: 1,
+        title: "Page locale",
+        sourceTurnCommandId: "turn-now",
+        projectId: "proj-b",
+        pilotId: "pilot-a",
+      },
+      { projectId: "proj-a", pilotId: "pilot-a" },
+    );
+    expect(foreign.references).toEqual([]);
+  });
 });

 describe("ensemble05 composer draft (M3 / P2-B)", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts b/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
index 0f5bdbcb..bab801db 100644
--- a/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/realization-presentation.test.ts
@@ -3,6 +3,7 @@ import {
   attemptStatusLabel,
   contractStatusLabel,
   pilotRealizationMessage,
+  presentPilotProse,
 } from "@/components/figma/realization-presentation";

 describe("realization presentation", () => {
@@ -21,4 +22,20 @@ describe("realization presentation", () => {
     expect(message).toContain("réexaminé");
     expect(message).not.toMatch(/D6|SDK|dispatch|fingerprint/);
   });
+
+  it("does not return an unknown technical message as the main sentence", () => {
+    const message = pilotRealizationMessage("cursor_agent_timeout_efx_unknown");
+    expect(message).not.toContain("efx_unknown");
+    expect(message).toContain("détails de diagnostic");
+  });
+
+  it("translates known limitation fragments without dropping the sentence", () => {
+    const shown = presentPilotProse("STOP demandé. claim fence invalid. Pas de rollback automatique des effets Cursor.");
+    expect(shown).not.toMatch(/claim fence invalid/i);
+    expect(shown).toContain("réalisation autorisée");
+    expect(shown).toContain("ne seront pas automatiquement annulées");
+    expect(presentPilotProse("D4:document:doc_1/revision:drev_2")).toBe(
+      "Document de référence — titre indisponible",
+    );
+  });
 });
```

## Script intégral — web/scripts/page12-viewport-capture.mjs

```javascript
/**
 * Calibrated viewport capture for the realization journey.
 * Native Playwright screenshot at 1680×970, device scale 1.
 * Does not resize the PNG after capture.
 */
import { chromium } from "@playwright/test";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.SFIA_CAPTURE_BASE ?? "http://127.0.0.1:3100";
const PROJECT =
  process.env.SFIA_CAPTURE_PROJECT ??
  "proj_94c48d63-7490-43a1-aa5d-0b516820eda5";
const OUT = path.resolve(
  process.cwd(),
  "../construction/evidence/realization-contract-ux/runtime/calibrated",
);

function pngSize(file) {
  const buf = fs.readFileSync(file);
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20), bytes: buf.length };
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1680, height: 970 },
    deviceScaleFactor: 1,
    baseURL: BASE,
  });
  const page = await context.newPage();
  await page.emulateMedia({ reducedMotion: "reduce" });
  const session = await page.request.post("/api/dev/auto-session", { data: {} });
  if (!session.ok()) {
    throw new Error(`auto-session ${session.status()} ${await session.text()}`);
  }
  await page.goto(`/projects/${PROJECT}?surface=execution`, { waitUntil: "domcontentloaded" });
  await page.getByTestId("execution-split").waitFor({ timeout: 30_000 });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.scrollTo(0, 0));
  const metrics = await page.evaluate(() => {
    const box = (selector) => {
      const el = document.querySelector(selector);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      const s = getComputedStyle(el);
      return {
        selector,
        x: Math.round(r.x * 100) / 100,
        y: Math.round(r.y * 100) / 100,
        w: Math.round(r.width * 100) / 100,
        h: Math.round(r.height * 100) / 100,
        fontSize: s.fontSize,
        color: s.color,
        background: s.backgroundColor,
        overflow: s.overflow,
      };
    };
    const header = document.querySelector("[data-testid=project-space-header]");
    const split = document.querySelector("[data-testid=execution-split]");
    const headerBox = header?.getBoundingClientRect();
    const splitBox = split?.getBoundingClientRect();
    return {
      innerWidth: window.innerWidth,
      innerHeight: window.innerHeight,
      devicePixelRatio: window.devicePixelRatio,
      visualViewport: {
        width: window.visualViewport?.width ?? null,
        height: window.visualViewport?.height ?? null,
        scale: window.visualViewport?.scale ?? null,
      },
      scrollX: window.scrollX,
      scrollY: window.scrollY,
      fonts: document.fonts.status,
      headerCoversSplit: Boolean(
        headerBox && splitBox && headerBox.bottom > splitBox.top + 1 && headerBox.top < splitBox.top,
      ),
      regions: [
        box("[data-testid=studio-rail]"),
        box("[data-testid=project-space-header]"),
        box("[data-testid=execution-split]"),
        box("[data-testid=realization-attempts]"),
        box("[data-testid=execution-detail]"),
        box(".fig-exec-contract"),
        box(".fig-exec-situation"),
      ].filter(Boolean),
    };
  });
  const shots = [];
  async function shot(name) {
    const file = path.join(OUT, `${name}.png`);
    await page.screenshot({ path: file, fullPage: false, animations: "disabled" });
    const size = pngSize(file);
    const hash = createHash("sha256").update(fs.readFileSync(file)).digest("hex");
    const probe = await page.evaluate(() => ({
      innerWidth: window.innerWidth,
      innerHeight: window.innerHeight,
      devicePixelRatio: window.devicePixelRatio,
      visualScale: window.visualViewport?.scale ?? null,
      scrollY: window.scrollY,
    }));
    const entry = { name, png: { ...size, sha256: hash }, probe };
    shots.push(entry);
    if (size.width !== 1680 || size.height !== 970) {
      throw new Error(`${name} PNG ${size.width}x${size.height}`);
    }
    return entry;
  }

  async function boxes(selectors) {
    return page.evaluate((names) => {
      return names.map((selector) => {
        const el = document.querySelector(selector);
        if (!el) return { selector, missing: true };
        const r = el.getBoundingClientRect();
        const s = getComputedStyle(el);
        return {
          selector,
          x: Math.round(r.x),
          y: Math.round(r.y),
          w: Math.round(r.width),
          h: Math.round(r.height),
          fontSize: s.fontSize,
          fontWeight: s.fontWeight,
          lineHeight: s.lineHeight,
          color: s.color,
          overflow: s.overflow,
        };
      });
    }, selectors);
  }

  async function readySurface(url) {
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await page.locator("[data-unavailable-kind=loading]").waitFor({ state: "detached", timeout: 30_000 }).catch(() => undefined);
    await page.locator('[data-project-load-state="ready"]').waitFor({ timeout: 30_000 });
    await page.evaluate(() => document.fonts.ready);
  }

  await shot("12.04-execution");
  shots[shots.length - 1].boxes = await boxes([
    "[data-testid=studio-rail]",
    "[data-testid=project-space-header]",
    "[data-testid=execution-split]",
    "[data-testid=realization-attempts]",
    "[data-testid=execution-detail]",
    "[data-testid=execution-situation]",
    ".fig-exec-contract",
    ".fig-exec-filter-select",
    "[data-testid=project-surface-title]",
    "[data-testid=contract-consult]",
  ]);
  const consult = page.getByTestId("contract-consult");
  if (await consult.isVisible().catch(() => false)) {
    await consult.click();
    await page.getByTestId("contract-viewer").waitFor({ timeout: 10_000 });
    await page.getByTestId("execution-mandate").waitFor({ timeout: 10_000 });
    await shot("12.05-inspection");
    shots[shots.length - 1].boxes = await boxes([
      "[data-testid=execution-mandate]",
      "[data-testid=execution-detail]",
      "[data-testid=contract-viewer]",
      "[data-testid=contract-engagements]",
      "[data-testid=contract-volets]",
    ]);
    const toggle = page.getByTestId("contract-instruction-toggle");
    if (await toggle.isVisible().catch(() => false)) {
      await toggle.click();
      await page.locator(".fig-contract-viewer.is-instruction-open").waitFor({ timeout: 5_000 });
      await shot("12.14-instruction");
      shots[shots.length - 1].boxes = await boxes([
        "[data-testid=contract-instruction]",
        "[data-testid=contract-instruction-full]",
      ]);
    }
  }
  await page.getByTestId("execution-back-to-interventions").click();
  await page.locator("[data-situation=contract]").waitFor({ timeout: 5_000 });
  const attempt = page.locator("[data-testid^=attempt-row-]").first();
  if (await attempt.isVisible().catch(() => false)) {
    await attempt.click();
    await page.locator("[data-situation=attempt]").waitFor({ timeout: 5_000 });
    const attemptText = await page.locator("[data-situation=attempt] .fig-cv-meta").innerText();
    await attempt.locator("xpath=ancestor::li[2]/button").click();
    await page.locator("[data-situation=contract]").waitFor({ timeout: 5_000 });
    shots.push({ name: "attempt-situation", text: attemptText });
  }
  const historicalButton = page.locator("[data-historical='1']").first();
  if (await historicalButton.count()) {
    if (!(await historicalButton.isVisible().catch(() => false))) {
      await historicalButton
        .locator("xpath=ancestor::details[contains(@class,'fig-exec-contract')]")
        .locator("summary")
        .click();
      await historicalButton.waitFor({ state: "visible", timeout: 5_000 });
    }
    await historicalButton.click();
    await page.locator("[data-situation=contract]").waitFor();
    const situation = await page.locator("[data-situation=contract] .fig-cv-meta").innerText();
    await page.getByTestId("contract-consult").click();
    await page.getByTestId("contract-execution-availability").waitFor();
    const availability = await page.getByTestId("contract-execution-availability").innerText();
    const executeCount = await page.getByTestId("contract-request-execute").count();
    await shot("12.15-execution-historical");
    Object.assign(shots[shots.length - 1], { situation, availability, executeCount });
  }
  const contractsResponse = await page.request.get(`/api/projects/${PROJECT}/realization/contracts`);
  const contractsJson = await contractsResponse.json();
  const contracts = contractsJson.contracts ?? [];
  const byKey = new Map();
  for (const contract of contracts) {
    const list = byKey.get(contract.contractKey) ?? [];
    list.push(contract);
    byKey.set(contract.contractKey, list);
  }
  const historicalContracts = [];
  const currentContracts = [];
  for (const list of byKey.values()) {
    const max = Math.max(...list.map((contract) => contract.version));
    for (const contract of list) {
      (contract.version < max ? historicalContracts : currentContracts).push(contract);
    }
  }
  const draft = contracts.find((contract) => contract.status === "DRAFT");
  async function revealVersion(contractId) {
    const select = page.getByTestId(`contract-select-${contractId}`);
    if (!(await select.isVisible().catch(() => false))) {
      const card = select.locator("xpath=ancestor::details[contains(@class,'fig-exec-contract')]");
      await card.locator("summary").click();
      await select.waitFor({ state: "visible", timeout: 5_000 });
    }
    await select.click();
  }
  if (draft) {
    await readySurface(`/projects/${PROJECT}?surface=execution`);
    await revealVersion(draft.id);
    await page.locator("[data-situation=contract]").waitFor();
    await page.getByTestId("contract-consult").click();
    await page.getByTestId("contract-viewer").waitFor();
    await page.getByTestId("contract-execution-availability").waitFor();
    const executeCount = await page.getByTestId("contract-request-execute").count();
    const availability = await page.getByTestId("contract-execution-availability").innerText();
    await shot("12.16-blocked");
    shots[shots.length - 1].executeButtons = executeCount;
    shots[shots.length - 1].availability = availability;
    shots[shots.length - 1].contractId = draft.id;
  }
  await readySurface(`/projects/${PROJECT}?surface=travail`);
  await page.getByTestId("nora-thread").waitFor({ timeout: 30_000 });
  await page.locator("[data-testid=nora-ref-link][data-ref-kind=contract]").first().waitFor({ timeout: 30_000 });
  await page.locator("[data-testid=nora-ref-link][data-ref-kind=contract]").first().scrollIntoViewIfNeeded();
  const loadingLeft = await page.locator("[data-unavailable-kind=loading]").count();
  await shot("12.01-travail");
  const refs = await page.locator("[data-testid=nora-ref-link][data-ref-kind=contract]").evaluateAll((nodes) =>
    nodes.map((node) => ({
      id: node.getAttribute("data-ref-id"),
      label: node.textContent?.trim() ?? "",
    })),
  );
  shots[shots.length - 1].loadingLeft = loadingLeft;
  shots[shots.length - 1].contractReferences = refs;
  const currentIds = new Set(currentContracts.map((contract) => contract.id));
  const historicalIds = new Set(historicalContracts.map((contract) => contract.id));
  const currentRef = refs.find((ref) => currentIds.has(ref.id));
  const historicalRef = refs.find((ref) => historicalIds.has(ref.id));
  if (currentRef) {
    await page.locator(`[data-ref-id="${currentRef.id}"]`).first().click();
    await page.getByTestId("contract-viewer").waitFor({ timeout: 15_000 });
    await page.getByTestId("nora-conversation-panel").waitFor();
    await shot("12.02-viewer");
    shots[shots.length - 1].boxes = await boxes([
      "[data-testid=nora-conversation-panel]",
      "[data-testid=contract-viewer]",
      "[data-testid=nora-composer-stack]",
      "[data-testid=contract-viewer-title]",
      "[data-testid=contract-engagements]",
      "[data-testid=contract-volets]",
    ]);
    shots[shots.length - 1].contractId = currentRef.id;
    const openedId = await page.getByTestId("contract-viewer").getAttribute("data-contract-id");
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.locator('[data-project-load-state="ready"]').waitFor({ timeout: 30_000 });
    await page.locator(`[data-ref-id="${currentRef.id}"]`).first().click();
    await page.getByTestId("contract-viewer").waitFor({ timeout: 15_000 });
    const reopenedId = await page.getByTestId("contract-viewer").getAttribute("data-contract-id");
    shots[shots.length - 1].reopenedSameContract = openedId === reopenedId && openedId === currentRef.id;
  }
  if (historicalRef) {
    if (!currentRef) {
      await page.locator(`[data-ref-id="${historicalRef.id}"]`).first().click();
    } else {
      await page.getByTestId("contract-viewer-close").click();
      await page.locator(`[data-ref-id="${historicalRef.id}"]`).first().click();
    }
    await page.getByTestId("contract-viewer").waitFor({ timeout: 15_000 });
    await page.getByTestId("contract-execution-availability").waitFor();
    const availability = await page.getByTestId("contract-execution-availability").innerText();
    const executeCount = await page.getByTestId("contract-request-execute").count();
    await shot("12.15-travail-historical");
    shots[shots.length - 1].availability = availability;
    shots[shots.length - 1].executeButtons = executeCount;
    shots[shots.length - 1].contractId = historicalRef.id;
  } else {
    shots.push({
      name: "12.15-travail-historical",
      missing: true,
      reason: "Aucune référence de la conversation ne désigne une version conservée.",
      historicalContractIds: [...historicalIds],
    });
  }
  const draftIds = new Set(contracts.filter((contract) => contract.status === "DRAFT").map((contract) => contract.id));
  const blockedRef = refs.find((ref) => draftIds.has(ref.id) && currentIds.has(ref.id));
  if (blockedRef) {
    if (await page.getByTestId("contract-viewer").isVisible().catch(() => false)) {
      await page.getByTestId("contract-viewer-close").click();
      await page.getByTestId("contract-viewer").waitFor({ state: "hidden", timeout: 15_000 });
    }
    await page.locator(`[data-ref-id="${blockedRef.id}"]`).first().click();
    await page.locator(`[data-testid=contract-viewer][data-contract-id="${blockedRef.id}"]`).waitFor({ timeout: 15_000 });
    await page.getByTestId("contract-execution-availability").waitFor();
    const availability = await page.getByTestId("contract-execution-availability").innerText();
    const executeCount = await page.getByTestId("contract-request-execute").count();
    const openedId = await page.getByTestId("contract-viewer").getAttribute("data-contract-id");
    await shot("12.16-travail-blocked");
    Object.assign(shots[shots.length - 1], { availability, executeButtons: executeCount, contractId: openedId });
  }
  const sasProject = "proj_62e2e92c-f57a-498b-a36c-6f4be9cf0523";
  const sasContract = "tctr_19033e86-5362-409c-bfdf-89bf27c3a901";
  await readySurface(`/projects/${sasProject}?surface=travail`);
  await page.locator(`[data-ref-id="${sasContract}"]`).first().click();
  await page.getByTestId("contract-viewer").waitFor({ timeout: 15_000 });
  await page.getByTestId("nora-conversation-panel").waitFor();
  await page.getByTestId("contract-request-execute").click();
  await page.getByTestId("d6-confirm-launch").waitFor({ timeout: 15_000 });
  await shot("12.03-travail");
  shots[shots.length - 1].contractId = await page.getByTestId("contract-viewer").getAttribute("data-contract-id");
  await page.getByTestId("d6-confirm-cancel").click();
  await page.getByTestId("d6-confirm-launch").waitFor({ state: "hidden", timeout: 15_000 });
  const reportContracts = contracts.map((contract) => ({
    id: contract.id,
    contractKey: contract.contractKey,
    version: contract.version,
    status: contract.status,
    createdAt: contract.createdAt ?? null,
  }));
  await readySurface(`/projects/${PROJECT}?surface=projet`);
  const shell = await page.locator("[data-testid=studio-shell-main]").getAttribute("data-realization-layout");
  shots.push({ name: "shell-projet", realizationLayout: shell });

  const report = { metrics, contracts: reportContracts, shots };
  fs.writeFileSync(path.join(OUT, "capture-report.json"), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
```

## Script intégral — web/scripts/page12-authority-browser.mjs

```javascript
/**
 * Browser authority on one isolated DEV fixture.
 * SCRIPTED server only. Does not touch the historical campaign.
 */
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.SFIA_CAPTURE_BASE ?? "http://127.0.0.1:3100";
const PROJECT = "proj_0c650c93-e450-4585-a55d-4bf117f5ef56";
const CONTRACT = "tctr_29ed1d5d-623b-4015-8279-5859eab8a259";
const OUT = path.resolve(
  process.cwd(),
  "../construction/evidence/realization-contract-ux/runtime/calibrated",
);

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1680, height: 970 },
    deviceScaleFactor: 1,
    baseURL: BASE,
  });
  const page = await context.newPage();
  const posts = [];
  page.on("request", (request) => {
    if (request.method() === "POST" && request.url().includes("/realization/attempts")) {
      posts.push(request.url().replace(BASE, ""));
    }
  });
  page.on("response", async (response) => {
    if (response.request().method() === "POST" && response.url().includes("/realization/attempts")) {
      const body = await response.text().catch(() => "");
      posts.push(`RES ${response.status()} ${response.url().replace(BASE, "")} ${body.slice(0, 500)}`);
    }
  });
  const session = await page.request.post("/api/dev/auto-session", { data: {} });
  if (!session.ok()) throw new Error(`auto-session ${session.status()}`);
  const proof = { projectId: PROJECT, contractId: CONTRACT, steps: [] };

  async function status() {
    const node = page.getByTestId("realization-status");
    if (!(await node.count())) return "";
    return (await node.innerText()).trim();
  }
  async function openExecution() {
    await page.goto(`/projects/${PROJECT}?surface=execution`, { waitUntil: "domcontentloaded" });
    await page.locator('[data-project-load-state="ready"]').waitFor({ timeout: 30_000 });
    await page.getByTestId("execution-split").waitFor();
  }
  async function openSas() {
    const select = page.getByTestId(`contract-select-${CONTRACT}`);
    if (await select.count()) {
      if (!(await select.isVisible())) {
        await select
          .locator("xpath=ancestor::details[contains(@class,'fig-exec-contract')]")
          .locator("summary")
          .click();
      }
      await select.click();
    }
    await page.getByTestId("contract-consult").click();
    await page.getByTestId("contract-viewer").waitFor();
    await page.getByTestId("contract-request-execute").click();
    const modal = page.getByTestId("d6-confirm-launch");
    const appeared = await modal.waitFor({ timeout: 15_000 }).then(() => true).catch(() => false);
    if (!appeared) {
      proof.steps.push({ name: "sas-not-opened", status: await status(), posts: [...posts] });
      fs.writeFileSync(path.join(OUT, "authority-browser.json"), JSON.stringify(proof, null, 2));
      console.log(JSON.stringify(proof, null, 2));
      throw new Error(`sas absent: ${await status()}`);
    }
  }

  await openExecution();
  await openSas();
  await page.screenshot({
    path: path.join(OUT, "12.03-authorization.png"),
    fullPage: false,
    animations: "disabled",
  });
  proof.steps.push({ name: "sas-open", status: await status() });

  const attempts = await (await page.request.get(`/api/projects/${PROJECT}/realization/attempts`)).json();
  const prepared = (attempts.attempts ?? []).find((attempt) => attempt.status === "PREPARED");
  const released = await page.request.post(
    `/api/projects/${PROJECT}/realization/attempts/${prepared.attemptId}/release`,
  );
  proof.steps.push({
    name: "close-without-decision",
    attemptId: prepared.attemptId,
    http: released.status(),
    body: await released.json(),
  });
  await page.getByTestId("d6-confirm-cancel").click();
  await page.getByTestId("realization-status").waitFor();
  proof.steps.push({ name: "release-failure-presented", status: await status(), modalStillOpen: await page.getByTestId("d6-confirm-launch").isVisible() });

  await openExecution();
  await openSas();
  const refusalPosts = posts.length;
  await page.getByTestId("d6-confirm-no").click();
  await page.getByTestId("d6-confirm-launch").waitFor({ state: "hidden", timeout: 15_000 });
  proof.steps.push({ name: "refusal", status: await status(), authorizePosts: posts.length - refusalPosts });

  await openExecution();
  await openSas();
  const current = (await (await page.request.get(`/api/projects/${PROJECT}/realization/attempts`)).json()).attempts.find(
    (attempt) => attempt.status === "PREPARED",
  );
  const stale = await page.request.post(
    `/api/projects/${PROJECT}/realization/attempts/${current.attemptId}/authorize`,
    {
      data: {
        statement: "Je mandate l'exécution Cursor du contrat inspecté",
        inspectedFingerprint: "stale-fingerprint",
        inspectedQualificationRef: "stale-qualification",
        confirmed: true,
      },
    },
  );
  proof.steps.push({
    name: "obsolete-qualification",
    attemptId: current.attemptId,
    http: stale.status(),
    body: await stale.json(),
  });
  const beforeYes = posts.filter((url) => url.includes("/dispatch")).length;
  await page.getByTestId("d6-confirm-yes").click();
  await page.getByTestId("realization-status").filter({ hasText: /.+/ }).waitFor({ timeout: 15_000 });
  proof.steps.push({
    name: "yes-after-obsolete",
    status: await status(),
    newDispatch: posts.filter((url) => url.includes("/dispatch")).length - beforeYes,
  });

  await openExecution();
  const executeVisible = await page.getByTestId("contract-request-execute").isVisible().catch(() => false);
  if (executeVisible) {
    const before = posts.filter((url) => url.includes("/authorize")).length;
    await openSas();
    await page.getByTestId("d6-confirm-yes").click();
    await page.getByTestId("d6-confirm-launch").waitFor({ state: "hidden", timeout: 20_000 });
    proof.steps.push({
      name: "new-decision",
      status: await status(),
      authorizePosts: posts.filter((url) => url.includes("/authorize")).length - before,
    });
  } else {
    proof.steps.push({ name: "new-decision", skipped: true, reason: "Exécuter absent après la qualification obsolète" });
  }

  const finalAttempts = await (await page.request.get(`/api/projects/${PROJECT}/realization/attempts`)).json();
  proof.attempts = (finalAttempts.attempts ?? []).map((attempt) => ({
    attemptId: attempt.attemptId,
    status: attempt.status,
    mode: attempt.plan?.effectProviderMode ?? null,
  }));
  proof.posts = posts;
  fs.writeFileSync(path.join(OUT, "authority-browser.json"), JSON.stringify(proof, null, 2));
  console.log(JSON.stringify(proof, null, 2));
  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
```

## Script intégral — web/scripts/page12-q1-q2-browser.mjs

```javascript
/**
 * One bounded Nora LIVE turn, then the browser Q1 to Q2 authority path.
 * The historical campaign, proj_0c650c93 and proj_62e2e92c are not used.
 * Cursor stays on the SCRIPTED server. This script does not rewrite qualifications.
 */
import { chromium } from "@playwright/test";
import { createRequire } from "node:module";
import { config } from "dotenv";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.SFIA_CAPTURE_BASE ?? "http://127.0.0.1:3100";
const PROJECT = "proj_5df7937b-744f-4a7c-90d1-364e7ce0c140";
const CONTRACT = "tctr_7cf7c447-cf52-493e-b1c1-82c85b81e05e";
const WORK = "cgw_fa8d757b-75b1-440f-8a54-14996b10d06a";
const PREP = "prep_b1622bf2-439a-4a0d-b37f-7fc762b8b874";
const OUT = path.resolve(
  process.cwd(),
  "../construction/evidence/realization-contract-ux/runtime/calibrated",
);
const MESSAGE = [
  "Réexamine l'applicabilité du contrat déjà persisté",
  "« Un contrat technique Cursor DRAFT comportant une instruction structurée d'au moins 500 caractères et au moins neuf critères d'acceptation, sans dispatch. »,",
  "version 1, identifiant tctr_7cf7c447-cf52-493e-b1c1-82c85b81e05e.",
  "Ne change pas sa mission ni son contenu.",
  "Ne crée pas une nouvelle version, un nouveau contrat, une nouvelle intervention, une réalisation, un effet Git, ni une recherche externe.",
  "Conclus librement : le contrat reste applicable tel quel, il doit changer, ou l'examen est insuffisant.",
  "Enregistre cette conclusion dans la production structurée du contrat.",
].join(" ");

config({ path: ".env.local", quiet: true });
const require = createRequire(new URL("./package.json", import.meta.url));
const postgres = require("postgres");

async function readState(sql) {
  const [contract] = await sql`
    select id, version, status, fingerprint, cognitive_revision, cognitive_work_id, readiness_json
    from technical_contracts where id = ${CONTRACT}
  `;
  const versions = await sql`
    select id, version, fingerprint, status
    from technical_contracts
    where project_id = ${PROJECT}
    order by version
  `;
  const [work] = await sql`
    select id, revision, status, resources_json, state_json
    from cognitive_works where id = ${WORK}
  `;
  const attempts = await sql`
    select id, status, decision_id, plan_json, result_json, created_at
    from effect_attempts
    where project_id = ${PROJECT} and kind = 'CURSOR_EXECUTION'
    order by created_at
  `;
  const usage = await sql`
    select model_requested, model_applied, operation, input_tokens, output_tokens,
           total_tokens, duration_ms, estimated_cost_usd, provider_requests, created_at
    from provider_usage_observations
    where cognitive_work_id = ${WORK}
    order by created_at
  `;
  const state = JSON.parse(work?.state_json || "{}");
  const confirmation = state.contractConfirmation ?? null;
  return {
    contract: contract
      ? {
          id: contract.id,
          version: contract.version,
          status: contract.status,
          fingerprint: contract.fingerprint,
          cognitiveRevision: contract.cognitive_revision,
          cognitiveWorkId: contract.cognitive_work_id,
        }
      : null,
    versions: versions.map((row) => ({
      id: row.id,
      version: row.version,
      fingerprint: row.fingerprint,
      status: row.status,
    })),
    work: work
      ? {
          id: work.id,
          revision: work.revision,
          status: work.status,
          resources: JSON.parse(work.resources_json || "{}"),
        }
      : null,
    confirmation,
    attempts: attempts.map((row) => {
      const plan = JSON.parse(row.plan_json || "{}");
      const result = JSON.parse(row.result_json || "{}");
      return {
        id: row.id,
        status: row.status,
        decisionId: row.decision_id,
        mode: plan.effectProviderMode ?? null,
        contractId: plan.contractId ?? null,
        qualificationRef: plan.qualificationRef ?? null,
        dispatchStatus: result.status ?? result.dispatch?.status ?? null,
      };
    }),
    usage: usage.map((row) => ({
      modelRequested: row.model_requested,
      modelApplied: row.model_applied,
      operation: row.operation,
      inputTokens: row.input_tokens,
      outputTokens: row.output_tokens,
      totalTokens: row.total_tokens,
      durationMs: row.duration_ms,
      estimatedCostUsd: row.estimated_cost_usd,
      providerRequests: row.provider_requests,
      createdAt: row.created_at,
    })),
  };
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const sql = postgres(process.env.DATABASE_URL, { max: 1 });
  const proof = { projectId: PROJECT, contractId: CONTRACT, workId: WORK, steps: [] };
  const before = await readState(sql);
  proof.before = before;
  const browser = await chromium.launch({ headless: true });
  const q1 = await browser.newContext({
    viewport: { width: 1680, height: 970 },
    deviceScaleFactor: 1,
    baseURL: BASE,
  });
  const page = await q1.newPage();
  const session = await page.request.post("/api/dev/auto-session", { data: {} });
  if (!session.ok()) throw new Error(`auto-session ${session.status()}`);

  async function releaseIfOpen() {
    if (await page.getByTestId("d6-confirm-launch").isVisible().catch(() => false)) {
      await page.getByTestId("d6-confirm-cancel").click();
      await page.getByTestId("d6-confirm-launch").waitFor({ state: "hidden", timeout: 15_000 });
    }
  }

  try {
    await page.goto(`/projects/${PROJECT}?surface=travail`, { waitUntil: "domcontentloaded" });
    await page.locator('[data-project-load-state="ready"]').waitFor({ timeout: 30_000 });
    await page.locator(`[data-ref-id="${CONTRACT}"]`).first().click();
    await page.locator(`[data-testid=contract-viewer][data-contract-id="${CONTRACT}"]`).waitFor({ timeout: 15_000 });
    const identity = await page.getByTestId("contract-viewer").evaluate((node) => ({
      contractId: node.getAttribute("data-contract-id"),
      fingerprint: node.getAttribute("data-fingerprint"),
      identity: node.querySelector("[data-testid=contract-viewer-identity]")?.textContent?.trim() ?? "",
    }));
    proof.steps.push({ name: "inspection", identity, persisted: before.contract });
    await page.getByTestId("contract-request-execute").click();
    await page.getByTestId("d6-confirm-launch").waitFor({ timeout: 15_000 });
    const q1Ref = await page.getByTestId("d6-confirm-qualification").evaluate((node) =>
      (node.textContent ?? "").replace("Référence de qualification", "").trim(),
    );
    const modalBox = await page.getByTestId("d6-confirm-launch").evaluate((node) => {
      const card = node.querySelector(".fig-d6-confirm-card");
      const target = card ?? node;
      const rect = target.getBoundingClientRect();
      return { x: Math.round(rect.x), y: Math.round(rect.y), w: Math.round(rect.width), h: Math.round(rect.height) };
    });
    proof.steps.push({ name: "q1-sas-open", qualificationText: q1Ref, modalBox });
    await page.screenshot({ path: path.join(OUT, "q1-sas-open.png"), fullPage: false });

    const live = await browser.newContext({ baseURL: BASE });
    const livePage = await live.newPage();
    const liveSession = await livePage.request.post("/api/dev/auto-session", { data: {} });
    if (!liveSession.ok()) throw new Error(`live session ${liveSession.status()}`);
    const started = Date.now();
    const response = await livePage.request.post(`/api/preparations/${PREP}/messages`, {
      data: {
        content: MESSAGE,
        cognitiveWorkId: WORK,
        clientTurnKey: `q2-reexam-${Date.now()}`,
      },
      timeout: 600_000,
    });
    const body = await response.json().catch(() => ({}));
    proof.steps.push({
      name: "nora-live-turn",
      http: response.status(),
      durationMs: Date.now() - started,
      preparedContract: body.preparedContract ?? null,
      status: body.status ?? body.turnStatus ?? null,
      message: typeof body.message === "string" ? body.message.slice(0, 500) : null,
      error: body.error ?? null,
    });
    await live.close();
    const afterTurn = await readState(sql);
    proof.afterTurn = {
      contract: afterTurn.contract,
      versions: afterTurn.versions,
      work: afterTurn.work,
      confirmation: afterTurn.confirmation,
      usage: afterTurn.usage.filter((row) => new Date(row.createdAt).getTime() >= started - 1000),
    };
    const sameContract =
      afterTurn.versions.length === before.versions.length &&
      afterTurn.contract?.fingerprint === before.contract?.fingerprint &&
      afterTurn.contract?.version === before.contract?.version;
    const confirmed =
      afterTurn.confirmation?.result === "unchanged_applicable" &&
      afterTurn.confirmation?.contractId === CONTRACT &&
      afterTurn.confirmation?.version === before.contract?.version &&
      afterTurn.confirmation?.fingerprint === before.contract?.fingerprint &&
      afterTurn.work?.revision > before.work?.revision;
    if (!response.ok() || !sameContract || !confirmed) {
      proof.stopped = "Confirmation absente ou contrat modifié. Aucun second tour LIVE.";
      await releaseIfOpen();
      return;
    }
    const ready = await page.request.post(
      `/api/projects/${PROJECT}/realization/contracts/${CONTRACT}/ready`,
      { data: {} },
    );
    const readyBody = await ready.json().catch(() => ({}));
    const listed = await page.request.get(`/api/projects/${PROJECT}/realization/contracts`);
    const listedBody = await listed.json();
    const current = (listedBody.contracts ?? []).find((row) => row.id === CONTRACT);
    proof.steps.push({
      name: "q2-ready",
      http: ready.status(),
      body: readyBody,
      qualificationRef: current?.qualificationRef ?? null,
      version: current?.version ?? null,
      fingerprint: current?.fingerprint ?? null,
    });
    if (!ready.ok() || !current?.qualificationRef || current.qualificationRef === q1Ref) {
      proof.stopped = "Q2 n'est pas une qualification distincte. Le Oui Q1 n'est pas envoyé.";
      await releaseIfOpen();
      return;
    }
    await page.getByTestId("d6-confirm-yes").click();
    await page.getByTestId("thread-nora-status").waitFor({ timeout: 20_000 });
    const refused = (await page.getByTestId("thread-nora-status").innerText()).trim();
    const afterRefusal = await readState(sql);
    const q1Attempt = afterRefusal.attempts.find((row) => !before.attempts.some((prior) => prior.id === row.id));
    proof.steps.push({
      name: "q1-yes-refused",
      message: refused,
      newAttempt: q1Attempt ?? null,
    });
    await page.screenshot({ path: path.join(OUT, "q1-yes-refused.png"), fullPage: false });
    if (q1Attempt?.status === "AUTHORIZED" || q1Attempt?.status === "COMPLETED" || q1Attempt?.status === "DISPATCHED") {
      proof.stopped = "Q1 a produit une autorisation. Q2 n'est pas lancé.";
      return;
    }
    await page.getByTestId("contract-viewer-close").click();
    await page.locator(`[data-ref-id="${CONTRACT}"]`).first().click();
    await page.locator(`[data-testid=contract-viewer][data-contract-id="${CONTRACT}"]`).waitFor();
    await page.getByTestId("contract-request-execute").click();
    await page.getByTestId("d6-confirm-launch").waitFor({ timeout: 15_000 });
    const q2Text = await page.getByTestId("d6-confirm-qualification").evaluate((node) =>
      (node.textContent ?? "").replace("Référence de qualification", "").trim(),
    );
    proof.steps.push({ name: "q2-sas", qualificationText: q2Text });
    await page.getByTestId("d6-confirm-yes").click();
    await page.getByTestId("thread-nora-status").waitFor({ timeout: 20_000 });
    const accepted = (await page.getByTestId("thread-nora-status").innerText()).trim();
    const finalState = await readState(sql);
    const created = finalState.attempts.filter((row) => !before.attempts.some((prior) => prior.id === row.id));
    proof.steps.push({ name: "q2-yes", message: accepted, attempts: created });
    proof.final = {
      contract: finalState.contract,
      versions: finalState.versions,
      attempts: created,
    };
    await page.screenshot({ path: path.join(OUT, "q2-decision.png"), fullPage: false });
  } finally {
    fs.writeFileSync(path.join(OUT, "q1-q2-authority.json"), JSON.stringify(proof, null, 2));
    console.log(JSON.stringify(proof, null, 2));
    await sql.end();
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
```
