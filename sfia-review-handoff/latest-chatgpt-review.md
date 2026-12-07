# Review Pack Full — grammaire visuelle du contrat

Date : 07/12/2026, 06:25 Europe/Paris
Cycle : 8 — Delivery / implémentation
Profil : Critical
Typologie : INC
Autorité : Morris
Réalisation : Cursor

Verdict : READY FOR MORRIS DEV QUALIFICATION — WITH RESERVES

NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
Macro-lot 1 non reçu. Axe D non corrigé. Macro-lot 2 non ouvert. N06 non autorisé.

## Mandat

Uniformiser toute la visionneuse sur la typographie des quatre engagements. Conserver le rattachement déjà prouvé. Ne pas réécrire les contrats enregistrés. Publier le candidat et le servir sur DEV.

## Git Truth Check

Workspace : `/Users/morris/Projects/sfia-wt-next-contract-reliability`
Branche : `fix/next-contract-reliability-experience`
Base : `1f803c0a212cad446e86c9371eda27db3845421d`
Candidat : `0718ebf7951180f9c3806527febb8e5f0ed0a4f7`
Parent : `1f803c0a212cad446e86c9371eda27db3845421d`
Arbre : `e117fe6e7d60bbea4db5a040b124579131c91e8b`
Arbre web : `66f6f150a26d212574e23df059430fc78430881e`
Arbre web/src : `24e1da6f5c6dd9c0f31c22680b6a7517f4b953fc`
Distant : le même SHA, fast-forward `1f803c0a..0718ebf7`
Main : `48314eb3`. RECETTE : `d7308336`. Docs : `99d0028e`. Handoff d'entrée : `a2bc69e2`.
État initial propre. Aucun reset.

## Contrat visuel mesuré avant modification

Runtime `1f803c0a`, build `U2vGdXMIPBxyi05vkIOog`, fixture `12.02`.

| Rôle | Taille | Graisse | Couleur | Liste |
|---|---|---|---|---|
| Sous-titre d'engagement | 11 px | 600 | rgb(116, 119, 237) | — |
| Texte d'engagement | 12 px | 500 | rgb(243, 245, 255) | — |
| Paragraphe Markdown de rubrique | 14 px | 400 | rgb(243, 245, 255) | — |
| Puce structurée | 12 px | 400 | rgb(163, 176, 199) | list-style-type: none |
| Item d'instruction | 13 px | 400 | rgb(243, 245, 255) | decimal |

Cause : trois chemins. Les engagements ont leurs classes. Le Markdown porte `text-sm` et les règles globales `.safe-md`. Les listes `Lines` héritent du gris de la rubrique et du `list-style: none` de la base, sans restauration.

Référence retenue, celle des engagements : Inter, sous-titre 11 px / 600 / #7477ed, texte 12 px / 500 / #f3f5ff, interligne 1,35. Figma vivant non ouvert. Aucune conformité Figma revendiquée.

## Après modification, mêmes mesures sur le build servi

Build `8Ri_VkgZ8dZmOmCS3KmWM`, SHA `0718ebf7`.

| Rôle | Taille | Graisse | Couleur | Liste |
|---|---|---|---|---|
| Sous-titre d'engagement | 11 px | 600 | rgb(116, 119, 237) | inchangé |
| Texte d'engagement | 12 px | 500 | rgb(243, 245, 255) | inchangé |
| Sous-titre de rubrique « Exclusions » | 11 px | 600 | rgb(116, 119, 237) | — |
| Paragraphe de rubrique | 12 px | 500 | rgb(243, 245, 255) | — |
| Puce structurée | 12 px | 500 | rgb(243, 245, 255) | disc, list-item |
| Titre d'instruction | 11 px | 600 | rgb(116, 119, 237) | — |
| Item numéroté d'instruction | 12 px | 500 | rgb(243, 245, 255) | decimal |

Les engagements n'ont pas changé. Les rôles équivalents coïncident. Les puces sont visibles sur la capture de la rubrique 2 et du risque de la rubrique 4.

## Rubriques observées sur la fixture servie

La fixture `12.02` n'est pas le projet de Morris. Elle n'a pas les obligations canoniques. Les six rubriques ont été ouvertes :

1. Mission : paragraphe blanc 12 px.
2. Périmètre : paragraphe et liste d'exclusions à puce visible, sous-titre bleu.
3. Exécuteur : sous-titres bleus, états vides en texte courant, texte canonique replié.
4. Limites : conditions, risques avec puce, réversibilité, texte canonique replié.
5. Critères, preuves, sources, synthèse des restitutions, détail technique avec Rapport SDK, Review Handoff produit, Productions Git, format. Cette fixture affiche « n'est pas au contrat » faute d'obligations enregistrées. Sur un contrat qui les porte, la lecture en puces et le texte enregistré sont dans ce détail.
6. Identité : texte courant blanc.

L'instruction numérotée est dans le même gabarit. La session Morris n'a pas été ouverte : la V3 réelle n'a pas été capturée. Le composant est le même pour une version historique. Aucune V4 n'a été créée. Aucun contrat de qualification n'a été modifié.

## Rubrique 5 et réserves

La lecture des trois restitutions est une aide de présentation. Le texte enregistré reste dans « Texte enregistré ». Les constantes `COMMON_RESTITUTION_OBLIGATIONS`, `obligationsMatchCanonical`, `publicationOps` et les empreintes ne sont pas modifiées.

R33 : la consigne demande que les engagements et l'instruction décrivent la mission finale, pas l'acte de révision. La V3 déjà enregistrée n'est pas réécrite. IMPLEMENTED — NATURAL BEHAVIOR NOT PROVEN.

REV-01 : la lecture complète inclut `executor`.
REV-02 : au-delà du budget, une fenêtre indique `nextOffset`. La suite reprend le même contrat et la même partie. Pas d'augmentation illimitée du budget.
REV-03 : un numéro de version qui contredit l'identifiant est refusé, comme une clé contradictoire.
Pagination : toujours après le chargement propriétaire. Dette de performance, pas une refonte. Sortie : si le registre d'un projet dépasse un volume qui ralentit le tour, paginer dans la requête. Pas le cas de la qualification actuelle.

## Axe D

DEFERRED BY MORRIS — NO BUILD GO. Aucune modification de la finalisation, de l'admission ou des activités. `versionWritten: false` est conservé.

## Preuves techniques

Répertoire `projects/sfia-studio-next/web`. Base de test réécrite vers `sfia_next_e2e`, port 5433.

- Suites de continuité, production native, fondation, activité, bridge : passées dans le même passage, 65 tests.
- `tests/unit/contract-read-tools.test.ts` : 5 tests, exit 0, après correction d'une assertion qui comparait deux objets différents.
- `tsc -p tsconfig.continuous-integration.json --noEmit`, exit 0.
- `next build` isolé, exit 0. BUILD_ID `8Ri_VkgZ8dZmOmCS3KmWM`.
- `git diff --check` sans écart.

Non exécuté : dispatch Cursor, publication Git métier, rejeu Nora LIVE, ouverture authentifiée du projet de Morris.

## Environnements

Avant : DEV 91378, build `U2vGdXMIPBxyi05vkIOog`, SHA `1f803c0a`, worktree `sfia-wt-next-dev-1f803c0a`.
Après : DEV 11848, build `8Ri_VkgZ8dZmOmCS3KmWM`, SHA `0718ebf7951180f9c3806527febb8e5f0ed0a4f7`, répertoire `/Users/morris/Projects/sfia-wt-next-dev-0718ebf7/projects/sfia-studio-next/web`.
Login 200. Portefeuille 401. Base `sfia_next_dev`, port 5433. Aucune migration. Modes non modifiés.
Rollback : arrêter 11848, relancer depuis `sfia-wt-next-dev-1f803c0a`, build `U2vGdXMIPBxyi05vkIOog`, SHA `1f803c0a`. Ce build est resté en place.
RECETTE : 49313, `d7308336`, build `9wEaE4oJwCrvn1ofMhYSS`, login 200. Non touchée.

## Instruction ChatGPT

Avant de répondre à Morris, consulter depuis Git :

1. Le Review Handoff de ce cycle, branche `sfia/review-handoff`, fichier `sfia-review-handoff/latest-chatgpt-review.md`.
2. Le candidat `0718ebf7951180f9c3806527febb8e5f0ed0a4f7`, branche `fix/next-contract-reliability-experience`.
3. La comparaison `1f803c0a212cad446e86c9371eda27db3845421d..0718ebf7951180f9c3806527febb8e5f0ed0a4f7`.

Vérifier le NO GO de l'axe D, le DEV 11848 / build `8Ri_VkgZ8dZmOmCS3KmWM`, et la RECETTE 49313 / `d7308336`.

## DIFF UTILE

Le diff `1f803c0a..0718ebf7` suit.

```
diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md
index 456a5022..4679b87e 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-production-contractuelle-native.md
@@ -8,6 +8,10 @@ Preuves techniques bornées : [handoff natif](https://github.com/mcleland147/sfi

 [Rapport N05 — consolidation et registre de réserves](../../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md). Les sections et checkpoints antérieurs ci-dessous sont historiques à leurs refs ; en cas de divergence d'état, ce checkpoint prime. Aucun nouveau choix de conception ou de réalisation implicite.

+## Présentation — 7 décembre 2026
+
+La visionneuse applique aux rubriques, aux listes et à l'instruction la typographie des quatre engagements. Les obligations canoniques et les empreintes ne changent pas. Une lecture annoncée complète inclut l'exécuteur. Une lecture trop longue se poursuit par fenêtres. Une version incompatible avec l'identifiant est refusée.
+
 ## Lecture contractuelle — 7 décembre 2026

 Deux lectures natives, sans écriture : `list_project_contracts` et `read_project_contract`. Elles réutilisent `listTechnicalContracts` et `getTechnicalContract`, limitées au Pilote et au projet. `read_authorized_contract` reste la lecture D8 d'une tentative autorisée. La confirmation `unchanged_applicable` passe par la même résolution d'identité que la révision. Un id historique désigne la ligne logique ; la version courante est confirmée ; la version historique n'est pas écrasée. Les obligations canoniques ne changent pas. L'axe de restitution conversationnelle est différé par Morris.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index f6285ee1..add61622 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -6,6 +6,10 @@ L'expérience nominale reste la consultation libre, la correction par Nora et le

 [Rapport N05 — consolidation et registre de réserves](../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md). Les sections et checkpoints antérieurs ci-dessous sont historiques à leurs refs ; en cas de divergence d'état, ce checkpoint prime. Aucun nouveau choix de conception ou de réalisation implicite.

+## Présentation commune — 7 décembre 2026
+
+Les engagements, les rubriques et l'instruction partagent la même hiérarchie visuelle. Nora est invitée à décrire la mission finale, pas l'acte de révision. Le contenu déjà enregistré n'est pas réécrit pour cela.
+
 ## Lecture avant révision — 7 décembre 2026

 Nora peut découvrir le registre et relire le contrat courant avant de le réviser. La lecture n'est pas une investigation obligatoire. Studio ne choisit pas le contrat à sa place. La restitution conversationnelle du résultat applicatif reste un chantier distinct, différé par Morris après les deux macro-lots de réserves N05.
diff --git a/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md b/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md
index 863b5bae..80cfc9cf 100644
--- a/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md
+++ b/projects/sfia-studio-next/construction/as-built/as-built-experience-continuite-contrat.md
@@ -1,5 +1,9 @@
 # As-built — expérience et continuité du contrat

+## Grammaire visuelle — 07/12/2026
+
+Base immédiate `1f803c0a212cad446e86c9371eda27db3845421d`. Les sous-titres du contrat reprennent le bleu, le 11 px et la graisse 600 des engagements. Le texte courant et les listes reprennent le blanc, le 12 px et la graisse 500. Les puces des collections et du Markdown sont rétablies dans la visionneuse. La rubrique 5 sépare une lecture des trois restitutions et le texte enregistré. Une lecture trop longue se poursuit par fenêtres, avec l'exécuteur inclus lorsque le volume tient dans le budget. Une version qui contredit l'identifiant est refusée. Le contenu historique n'est pas modifié.
+
 ## Découverte et lecture — 07/12/2026

 Base immédiate `aa24112b81ceb8a0d978cb02ed8b76b233e89721`. `list_project_contracts` pagine le registre du projet. `read_project_contract` relit une version exacte. Une page incomplète indique le reste. Un volume au-dessus du budget n'est pas tronqué en silence. Ces lectures n'écrivent rien. Un identifiant historique confirme le contrat logique courant sans créer de version et sans modifier la version lue. L'axe conversationnel reste différé.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index c3cef08a..1f6af0e3 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,10 @@
-## ÉTAT COURANT — 07/12/2026 — découverte contractuelle et livraison DEV
+## ÉTAT COURANT — 07/12/2026 — grammaire visuelle du contrat
+
+Base immédiate `1f803c0a212cad446e86c9371eda27db3845421d`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+La visionneuse aligne les rubriques, les listes et l'instruction sur la typographie des quatre engagements. Les contrats déjà enregistrés ne sont pas réécrits. L'axe D reste différé. RECETTE n'est pas modifiée.
+
+## Checkpoint — 07/12/2026 — découverte contractuelle et livraison DEV

 Base immédiate `aa24112b81ceb8a0d978cb02ed8b76b233e89721`. Le SHA de cette note est le commit qui la contient. Version technique `0.0.0-dev`. Schéma 032 inchangé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index 01996005..23ad6fbe 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -14,6 +14,7 @@ import {
   contractStatusLabel,
   gitScopeLabel,
   presentPilotProse,
+  restitutionReading,
 } from "./realization-presentation";

 export type ContractViewerModel = {
@@ -240,7 +241,7 @@ export function ContractViewer(props: {
               </button>
               {open ? (
                 <div className="fig-cv-volet-body">
-                  {v.key === "stopConditions" ? (
+                  {v.key === "stopConditions" || v.key === "capabilitiesAuthority" || v.key === "proofsSources" ? (
                     <details data-testid={`contract-volet-exact-${v.key}`}>
                       <summary>Texte canonique de la rubrique</summary>
                       <SafeMarkdown content={presentPilotProse(body) || "Cette rubrique n'est pas encore établie."} />
@@ -325,7 +326,8 @@ export function ContractViewer(props: {
                         empty="Aucune source de réalisation n'est enregistrée sur cette version."
                         testId="contract-realization-sources"
                       />
-                      <p data-testid="contract-restitution-roles">
+                      <p className="fig-cv-engagement-label">Restitutions</p>
+                      <p className="fig-cv-engagement-body" data-testid="contract-restitution-roles">
                         {"Trois restitutions restent distinctes : le rapport de réalisation, la revue détaillée, et les productions Git. Elles n'élargissent pas le mandat."}
                       </p>
                       <details data-testid="contract-technical-details">
@@ -333,29 +335,49 @@ export function ContractViewer(props: {
                         <p data-testid="contract-source-limit">
                           {"Une source consultée par Nora n'est pas une obligation de lecture pour Cursor. Une source nécessaire n'est pas une restriction opposable."}
                         </p>
-                        <Lines
-                          title="Rapport SDK"
-                          items={c.acceptance?.commonObligations ? [c.acceptance.commonObligations.sdkReport] : []}
-                          empty="Le rapport SDK n'est pas au contrat."
-                          testId="contract-restitution-sdk"
-                        />
-                        <Lines
-                          title="Review Handoff"
-                          items={c.acceptance?.commonObligations ? [c.acceptance.commonObligations.reviewHandoff] : []}
-                          empty="Le Review Handoff n'est pas au contrat."
-                          testId="contract-restitution-handoff"
-                        />
-                        <Lines
-                          title="Productions Git"
-                          items={c.acceptance?.commonObligations ? [c.acceptance.commonObligations.gitProductions] : []}
-                          empty="Les productions Git ne sont pas au contrat."
-                          testId="contract-restitution"
-                        />
+                        {(["sdk", "handoff", "git"] as const).map((kind) => {
+                          const reading = restitutionReading(kind);
+                          const exact =
+                            kind === "sdk"
+                              ? c.acceptance?.commonObligations?.sdkReport
+                              : kind === "handoff"
+                                ? c.acceptance?.commonObligations?.reviewHandoff
+                                : c.acceptance?.commonObligations?.gitProductions;
+                          const testId =
+                            kind === "sdk"
+                              ? "contract-restitution-sdk"
+                              : kind === "handoff"
+                                ? "contract-restitution-handoff"
+                                : "contract-restitution";
+                          return (
+                            <div key={kind} data-testid={testId}>
+                              <p className="fig-cv-engagement-label">{reading.title}</p>
+                              {exact ? (
+                                <ul>
+                                  {reading.points.map((point) => (
+                                    <li key={point}>{point}</li>
+                                  ))}
+                                </ul>
+                              ) : (
+                                <p>Cette restitution n&apos;est pas au contrat.</p>
+                              )}
+                              {exact ? (
+                                <details>
+                                  <summary>Texte enregistré</summary>
+                                  <p>{exact}</p>
+                                </details>
+                              ) : null}
+                            </div>
+                          );
+                        })}
+                        <p className="fig-cv-engagement-label">Format et manifeste</p>
                         {c.acceptance?.commonObligations ? (
                           <p data-testid="contract-restitution-format">
                             {inspectedRestitutionFormat(c.acceptance.commonObligations.restitutionFormatText)}
                           </p>
-                        ) : null}
+                        ) : (
+                          <p data-testid="contract-restitution-format">Le format technique n&apos;est pas au contrat.</p>
+                        )}
                       </details>
                       <p data-testid="contract-git">{gitScopeLabel(c.gitScope)}</p>
                       <p data-testid="contract-git-ops">
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
index 4f0d78c3..7c205013 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
@@ -158,6 +158,45 @@ export function gitScopeLabel(scope: {
   return `Dépôt indiqué : ${name}. Aucune publication distante n'est autorisée.`;
 }

+/** Reading aid for the three known restitutions. The stored sentence remains the opposable text. */
+export function restitutionReading(kind: "sdk" | "handoff" | "git"): { title: string; points: string[] } {
+  if (kind === "sdk") {
+    return {
+      title: "Rapport SDK",
+      points: [
+        "Résultat de la réalisation, avec le retour original.",
+        "Identification du projet, du contrat, de la version, de l'empreinte et de la tentative.",
+        "Réalisé, non réalisé, verdict et atteinte du résultat attendu.",
+        "Tests exécutés, échecs, tests non exécutés et motifs.",
+        "Blocages, écarts, réserves et limites des preuves.",
+        "Ne pas inventer un test, une preuve ou une publication.",
+      ],
+    };
+  }
+  if (kind === "handoff") {
+    return {
+      title: "Review Handoff produit",
+      points: [
+        "Revue détaillée proportionnée à la mission.",
+        "Objectif, périmètre, sources, travaux réalisés et non réalisés.",
+        "Fichiers, diffs, commandes, tests et preuves.",
+        "Écarts, blocages, réserves et dette.",
+        "Une rubrique absente ou non applicable est indiquée.",
+      ],
+    };
+  }
+  return {
+    title: "Productions Git",
+    points: [
+      "Productions versionnables dans le périmètre autorisé.",
+      "Référence exacte d'un artefact qui reste dans son outil.",
+      "Branche, commit et push sont autorisables, pas exécutés d'office.",
+      "Aucun autre distant, aucune branche protégée, aucune pull request, aucun merge, aucun force-push.",
+      "Le manifeste identifie chaque élément. Le rapport porte sa référence.",
+    ],
+  };
+}
+
 /** Maps a known technical message to a sentence the Pilot can act on. */
 export function pilotRealizationMessage(raw: string | null | undefined): string {
   const text = (raw ?? "").trim();
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 487e588e..fab964cf 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -6933,33 +6933,85 @@
 .fig-cv-volet-plus { font-size: 13px; font-weight: 600; color: #a3b0c7; }
 .fig-cv-volet-body {
   padding: 0 13px 12px;
+  font-family: inter, ui-sans-serif, system-ui, sans-serif;
   font-size: 12px;
-  color: #a3b0c7;
-  line-height: 1.5;
+  font-weight: 500;
+  color: #f3f5ff;
+  line-height: 1.35;
 }
-.fig-cv-volet-body ul {
-  margin: 6px 0 8px;
+.fig-cv-volet-body .safe-md,
+.fig-cv-volet-body .safe-md.text-sm,
+.fig-cv-instruction-read .safe-md,
+.fig-cv-instruction-read .safe-md.text-sm,
+.fig-cv-volet-body .safe-md p,
+.fig-cv-volet-body .safe-md li,
+.fig-cv-instruction-read .safe-md p,
+.fig-cv-instruction-read .safe-md li,
+.fig-cv-instruction-read .safe-md td,
+.fig-cv-instruction-read .safe-md th,
+.fig-cv-volet-body p,
+.fig-cv-volet-body li {
+  font-family: inter, ui-sans-serif, system-ui, sans-serif;
+  font-size: 12px;
+  font-weight: 500;
+  color: #f3f5ff;
+  line-height: 1.35;
+}
+.fig-cv-volet-body .safe-md h1,
+.fig-cv-volet-body .safe-md h2,
+.fig-cv-volet-body .safe-md h3,
+.fig-cv-volet-body .safe-md h4,
+.fig-cv-instruction-read .safe-md h1,
+.fig-cv-instruction-read .safe-md h2,
+.fig-cv-instruction-read .safe-md h3,
+.fig-cv-instruction-read .safe-md h4,
+.fig-cv-volet-body .fig-cv-engagement-label {
+  font-family: inter, ui-sans-serif, system-ui, sans-serif;
+  font-size: 11px;
+  font-weight: 600;
+  color: #7477ed;
+  line-height: 1.5;
+  margin: 12px 0 4px;
+}
+.fig-cv-volet-body ul,
+.fig-cv-volet-body ol,
+.fig-cv-volet-body .safe-md ul,
+.fig-cv-volet-body .safe-md ol,
+.fig-cv-instruction-read .safe-md ul,
+.fig-cv-instruction-read .safe-md ol {
+  list-style-position: outside;
+  margin: 6px 0 10px;
   padding-left: 18px;
 }
+.fig-cv-volet-body ul,
+.fig-cv-volet-body .safe-md ul,
+.fig-cv-instruction-read .safe-md ul {
+  list-style-type: disc;
+}
+.fig-cv-volet-body ol,
+.fig-cv-volet-body .safe-md ol,
+.fig-cv-instruction-read .safe-md ol {
+  list-style-type: decimal;
+}
+.fig-cv-volet-body li,
+.fig-cv-instruction-read .safe-md li {
+  display: list-item;
+}
 .fig-cv-volet-body li + li {
   margin-top: 4px;
 }
 .fig-cv-volet-body .safe-md p,
-.fig-cv-volet-body .safe-md h3 {
+.fig-cv-instruction-read .safe-md p {
   margin: 0 0 8px;
 }
-.fig-cv-volet-body .safe-md h3 {
-  margin-top: 12px;
-  font-size: 12px;
-  font-weight: 600;
-  color: #d5deee;
-}
 .fig-cv-volet-body details {
   margin-top: 10px;
 }
 .fig-cv-volet-body summary {
   cursor: pointer;
-  color: #d5deee;
+  font-size: 11px;
+  font-weight: 500;
+  color: #a3b0c7;
 }
 .fig-cv-instruction {
   padding: 12px;
@@ -7422,38 +7474,10 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   font-size: 13px;
   line-height: 40px;
 }
-.fig-cv-instruction-read .safe-md {
-  font-size: 13px;
-  line-height: 1.55;
-}
-.fig-cv-instruction-read .safe-md h1 {
-  font-size: 16px;
-  font-weight: 600;
-  line-height: 1.35;
-  margin: 0 0 8px;
-}
-.fig-cv-instruction-read .safe-md h2 {
-  font-size: 14px;
-  font-weight: 600;
-  line-height: 1.35;
-  margin: 12px 0 6px;
-}
-.fig-cv-instruction-read .safe-md h3,
-.fig-cv-instruction-read .safe-md h4 {
-  font-size: 13px;
-  font-weight: 600;
-  line-height: 1.4;
-  margin: 10px 0 4px;
-}
-.fig-cv-instruction-read .safe-md p,
-.fig-cv-instruction-read .safe-md li,
-.fig-cv-instruction-read .safe-md td,
-.fig-cv-instruction-read .safe-md th {
-  font-size: 13px;
-  line-height: 1.55;
-}
 .fig-cv-instruction-read .safe-md pre,
-.fig-cv-instruction-read .safe-md code {
+.fig-cv-instruction-read .safe-md code,
+.fig-cv-volet-body .safe-md pre,
+.fig-cv-volet-body .safe-md code {
   font-size: 12px;
   line-height: 1.45;
 }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts
index b5fb87b4..bd49d268 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts
@@ -10,6 +10,7 @@ import { getTechnicalContract, listTechnicalContracts } from "@/domains/executio

 export const CONTRACT_INDEX_PAGE = 20;
 export const CONTRACT_READ_BUDGET = 12_000;
+export const CONTRACT_READ_WINDOW = 8_000;

 type ContractRow = Awaited<ReturnType<typeof getTechnicalContract>>;

@@ -50,14 +51,29 @@ export function contractIdentity(row: ContractRow, currentVersion: number) {
   };
 }

+export function contractReferenceConflict(
+  row: { contractKey: string; version: number },
+  input: { contractKey?: string | null; version?: number | null },
+): string | null {
+  if (input.contractKey && input.contractKey !== row.contractKey) {
+    return "Références incompatibles — aucune lecture.";
+  }
+  if (input.version != null && input.version !== row.version) {
+    return "Références incompatibles — aucune lecture.";
+  }
+  return null;
+}
+
 export function projectContractReading(
   row: ContractRow,
   part: "full" | "instruction" | "volets" | "acceptance",
   budget = CONTRACT_READ_BUDGET,
+  offset = 0,
 ) {
   const currentNote = "Lecture demandée. Aucune version n'est écrite.";
   const sections = {
     engagements: row.body.engagements,
+    executor: row.body.executor,
     volets: row.body.volets,
     instruction: row.body.instructionText,
     acceptance: row.body.acceptance,
@@ -71,25 +87,38 @@ export function projectContractReading(
     part === "instruction"
       ? { instruction: sections.instruction }
       : part === "volets"
-        ? { volets: sections.volets, exclusions: sections.exclusions, stopConditions: sections.stopConditions }
+        ? {
+            volets: sections.volets,
+            executor: sections.executor,
+            exclusions: sections.exclusions,
+            stopConditions: sections.stopConditions,
+          }
         : part === "acceptance"
           ? { acceptance: sections.acceptance, risks: sections.risks, reversibilityLimits: sections.reversibilityLimits }
           : sections;
   const serialized = JSON.stringify(requested);
-  if (serialized.length > budget) {
+  const start = Math.max(0, Math.min(offset, serialized.length));
+  if (serialized.length <= budget && start === 0) {
     return {
-      coverage: "PARTIAL" as const,
+      coverage: "COMPLETE" as const,
       chars: serialized.length,
       budget,
-      note: "Le volume demandé dépasse le budget. Aucun extrait partiel n'est renvoyé. Choisir part=instruction, part=volets ou part=acceptance.",
+      offset: 0,
+      nextOffset: null,
+      note: currentNote,
+      ...requested,
     };
   }
+  const excerpt = serialized.slice(start, start + CONTRACT_READ_WINDOW);
+  const nextOffset = start + excerpt.length < serialized.length ? start + excerpt.length : null;
   return {
-    coverage: "COMPLETE" as const,
+    coverage: "PAGE" as const,
     chars: serialized.length,
     budget,
-    note: currentNote,
-    ...requested,
+    offset: start,
+    nextOffset,
+    excerpt,
+    note: "Fenêtre de lecture du même contrat et de la même partie. Reprendre avec offset égal à nextOffset. Aucun passage n'est abandonné.",
   };
 }

@@ -120,6 +149,7 @@ export async function readProjectContract(input: {
   contractKey?: string | null;
   version?: number | null;
   part?: "full" | "instruction" | "volets" | "acceptance" | null;
+  offset?: number | null;
 }) {
   const part = input.part ?? "full";
   if (input.contractId && input.contractKey) {
@@ -128,7 +158,7 @@ export async function readProjectContract(input: {
       projectId: input.projectId,
       contractId: input.contractId,
     }).catch(() => null);
-    if (!exact || exact.contractKey !== input.contractKey) {
+    if (!exact || contractReferenceConflict(exact, input)) {
       return {
         found: false,
         coverage: "DENIED" as const,
@@ -158,8 +188,8 @@ export async function readProjectContract(input: {
   } else {
     return { found: false, coverage: "DENIED" as const, note: "Aucune référence de contrat — aucune lecture." };
   }
-  if (!row) {
-    return { found: false, coverage: "DENIED" as const, note: "Contrat introuvable dans ce projet — aucune lecture." };
+  if (!row || contractReferenceConflict(row, input)) {
+    return { found: false, coverage: "DENIED" as const, note: row ? "Références incompatibles — aucune lecture." : "Contrat introuvable dans ce projet — aucune lecture." };
   }
   const versions = await listTechnicalContracts({
     pilotId: input.pilotId,
@@ -167,7 +197,7 @@ export async function readProjectContract(input: {
     contractKey: row.contractKey,
   });
   const currentVersion = versions.reduce((max, item) => Math.max(max, item.version), row.version);
-  const reading = projectContractReading(row, part);
+  const reading = projectContractReading(row, part, CONTRACT_READ_BUDGET, input.offset ?? 0);
   return {
     found: true,
     ...contractIdentity(row, currentVersion),
@@ -190,18 +220,20 @@ export function buildProjectContractReadTools(scope: { pilotId: string; projectI
   const readTool = tool({
     name: "read_project_contract",
     description:
-      "Read one contract version of the current project. Read only. contractId reads that exact version. contractKey without version reads the current version. A historical version stays readable and is not modified. part=full returns the contract when it fits the budget; otherwise request instruction, volets or acceptance. This tool never writes a version.",
+      "Read one contract version of the current project. Read only. contractId reads that exact version. contractKey without version reads the current version. contractKey with version reads that historical version. Combined references that disagree are refused. If coverage is PAGE, call again with the same contract, the same part and offset=nextOffset. This tool never writes a version.",
     parameters: z.object({
       contractId: z.string().min(3).max(200).optional(),
       contractKey: z.string().min(3).max(200).optional(),
       version: z.number().int().positive().optional(),
       part: z.enum(["full", "instruction", "volets", "acceptance"]).optional(),
+      offset: z.number().int().min(0).optional(),
     }),
     execute: async (args: {
       contractId?: string;
       contractKey?: string;
       version?: number;
       part?: "full" | "instruction" | "volets" | "acceptance";
+      offset?: number;
     }) => readProjectContract({ ...scope, ...args }),
   });
   return [listTool, readTool];
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index b4ce8e26..ec0c3c61 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1475,7 +1475,7 @@ async function runLiveWithToolsInner(
     "- Contrat technique Cursor : appeler submit_cursor_contract_production lorsque le Pilote demande de préparer ou d'actualiser un contrat d'exécution. Ne pas répéter cette demande comme intent d7.prepare_cursor_contract. Pas pour une discussion, une explication, une négation, un conseil ou un document interne. Préparer n'autorise pas et ne lance pas Cursor.",
     "- L'outil porte l'instruction intégrale, les critères, le résultat attendu et, s'il y a lieu, l'opération et la clé. Sans cet appel, Studio ne crée pas de contrat. replyDraft seul ne crée rien. Un document interne reste d4.create_document ou d4.revise_document. Une publication Git reste d7.prepare_publication, d7.dispatch_publication ou d7.merge_publication.",
     "- Titre : le titre d'intervention nomme le sujet du travail. Le titre du contrat nomme la réalisation confiée. Une révision qui complète le même travail conserve les deux titres. Studio affiche les titres produits et n'en substitue pas un autre.",
-    "- productionInstruction décrit ce que Cursor doit réaliser. Tu choisis les chapitres, les listes et la profondeur : objectif, comportements, entrées et sorties, cas limites, tests et livrables. Une révision ponctuelle conserve les exigences, les cas limites, les tests et les limites qui restent applicables, et y ajoute la demande. Tu peux restructurer lorsque la mission change vraiment. Ce n'est pas le récit de la préparation du contrat.",
+    "- productionInstruction et les engagements décrivent la mission finale que Cursor doit réaliser. Ils ne racontent pas l'acte de compléter ou de réviser ce contrat : la filiation porte cette trace. Tu choisis les chapitres utiles, avec des paragraphes courts, des sous-titres et des listes pour les énumérations ou les étapes. Une mission simple reste courte. Une mission complexe ne devient pas un seul paragraphe. Une révision ponctuelle conserve les exigences, les cas limites, les tests, les exclusions et les limites encore applicables, puis ajoute la demande. Tu peux restructurer lorsque la mission change vraiment.",
     "- Lorsqu'il existe plusieurs contrats, list_project_contracts découvre le registre et read_project_contract relit une version exacte, y compris hors de l'index du contexte et y compris une version historique. Ces lectures n'écrivent rien et ne sont pas une investigation obligatoire. Avant une révision dont le texte n'est pas déjà connu, relire le contrat courant. Transmettre ensuite son contractId ou sa contractKey. Sans cette référence, Studio ne choisit pas et n'écrit pas de version. Le retour de l'outil de préparation capture les arguments seulement : ne pas dire au Pilote qu'une version est enregistrée. Décrire la préparation. Le résultat d'enregistrement est un fait distinct.",
     "- realizationSources cite les références que Cursor doit pouvoir consulter, avec le dépôt, le chemin et le SHA exacts lorsqu'ils sont établis. Une source que tu as seulement consultée n'y figure pas. Ne pas inventer un chemin, un commit ou un contenu. Un SHA de commit n'est pas un SHA de blob.",
     "- Si un document interne est nécessaire à Cursor et qu'aucune publication enregistrée ne le rend disponible, dis-le et propose une publication au Pilote. Utilise la capacité native seulement s'il l'autorise, puis reprends les références réellement produites. Les trois publications récentes du contexte ne sont pas l'historique : read_project_document_revision donne les enregistrements du document, y compris les plus anciens. Une absence d'enregistrement n'est pas la preuve qu'aucune publication n'existe. Une nouvelle révision interne n'invalide pas à elle seule un contrat.",
diff --git a/projects/sfia-studio-next/web/tests/unit/contract-read-tools.test.ts b/projects/sfia-studio-next/web/tests/unit/contract-read-tools.test.ts
index 84257e31..ccdb3cda 100644
--- a/projects/sfia-studio-next/web/tests/unit/contract-read-tools.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/contract-read-tools.test.ts
@@ -1,5 +1,5 @@
 import { describe, expect, it } from "vitest";
-import { pageContractIndex, projectContractReading } from "@/domains/conversation/contract-read-tools";
+import { contractReferenceConflict, pageContractIndex, projectContractReading } from "@/domains/conversation/contract-read-tools";
 import { renderSafeMarkdownHtml } from "@/components/SafeMarkdown";
 import { gitScopeLabel } from "@/components/figma/realization-presentation";

@@ -17,8 +17,7 @@ describe("contract discovery presentation", () => {
   });

   it("refuses a silent excerpt when the requested contract exceeds the budget", () => {
-    const reading = projectContractReading(
-      {
+    const row = {
         id: "tctr_1",
         contractKey: "rctr_1",
         version: 1,
@@ -56,13 +55,65 @@ describe("contract discovery presentation", () => {
         readiness: null,
         createdAt: "2026-12-07T00:00:00.000Z",
         updatedAt: "2026-12-07T00:00:00.000Z",
+      };
+    const reading = projectContractReading(row, "full", 200);
+    expect(reading.coverage).toBe("PAGE");
+    expect(reading).not.toHaveProperty("instruction");
+    expect(reading.nextOffset).toBeGreaterThan(0);
+    expect(reading.note).toMatch(/nextOffset/);
+    const rest = projectContractReading(row, "full", 200, reading.nextOffset ?? 0);
+    expect(rest.offset).toBe(reading.nextOffset);
+    expect((reading.excerpt?.length ?? 0) + (rest.excerpt?.length ?? 0)).toBe(reading.chars);
+  });
+
+  it("returns the executor when the contract fits the budget and refuses a conflicting version", () => {
+    const reading = projectContractReading(
+      {
+        id: "tctr_1",
+        contractKey: "rctr_1",
+        version: 2,
+        fingerprint: "fp",
+        instructionFingerprint: "ifp",
+        status: "DRAFT",
+        preparationId: "prep",
+        cognitiveWorkId: null,
+        cognitiveRevision: null,
+        interventionId: null,
+        interventionAttachment: "QUALIFIED",
+        supersedesContractId: null,
+        correctsContractId: null,
+        originAttemptId: null,
+        body: {
+          title: "Contrat",
+          engagements: { willDo: "x", willNotDo: "y", expectedResult: "z", pilotControl: "p" },
+          volets: {
+            mission: "m",
+            perimeter: "p",
+            capabilitiesAuthority: "c",
+            stopConditions: "s",
+            proofsSources: "q",
+            integrity: "i",
+          },
+          instructionText: "Instruction assez longue pour le contrat.",
+          risks: [],
+          exclusions: [],
+          acceptance: { criteria: ["critere suffisant"], expectedProofs: [] },
+          executor: { kind: "CURSOR_SDK_LOCAL", capabilities: ["tests"], permissionsNeeded: ["lecture"] },
+          stopConditions: [],
+          reversibilityLimits: [],
+          gitScope: null,
+        },
+        readiness: null,
+        createdAt: "2026-12-07T00:00:00.000Z",
+        updatedAt: "2026-12-07T00:00:00.000Z",
       },
       "full",
-      200,
     );
-    expect(reading.coverage).toBe("PARTIAL");
-    expect(reading).not.toHaveProperty("instruction");
-    expect(reading.note).toMatch(/budget/);
+    expect(reading.coverage).toBe("COMPLETE");
+    expect(reading).toMatchObject({ executor: { capabilities: ["tests"], permissionsNeeded: ["lecture"] } });
+    expect(contractReferenceConflict({ contractKey: "rctr_1", version: 2 }, { version: 1 })).toMatch(/incompatibles/);
+    expect(contractReferenceConflict({ contractKey: "rctr_1", version: 2 }, { contractKey: "rctr_2" })).toMatch(/incompatibles/);
+    expect(contractReferenceConflict({ contractKey: "rctr_1", version: 2 }, { contractKey: "rctr_1", version: 2 })).toBeNull();
   });

   it("keeps markdown headings and lists", () => {
```
