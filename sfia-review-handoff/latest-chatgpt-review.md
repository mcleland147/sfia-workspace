# Review Pack — Lot 2, qualification technique

Date : 2026-12-01
Cycle : 8 — Delivery
Profil : Critical
Base produit : cb21d99305d398a19487d3af53bb83ec62efabf4
Candidat : non commité. Le GO de ce contrat couvre la préparation et la finalisation technique. Il ne couvre pas le commit ni le push produit.
Arbre de base : 6e7f67f8e7ae5d66fdecc0e12142bae93747cbf5
Branche : sfia/next-ml5-integrated-delivery-20261123
Remote : https://github.com/mcleland147/sfia-workspace.git
origin/main : 997897fd7cf914771e7d08e8030dc7123fab7d25
Branche documentaire, non modifiée : docs/next-openai-studio-convergence-20261126 @ ee20402aff8504f6b6e15024534842e2a485530d
Handoff précédent : a174a7df7ab1347b113b044b7bf88d357a267357
Blob précédent : ebe1fcb4bc7bad6a0bb10c93f49aef3cba82321e

## Git observé

Index propre au départ. Aucune réécriture. Les temporaires historiques restent non suivis : `.tmp-sfia-review/`, `projects/construction/`, `web/.tmp-sfia-review/`. DEV PID 20764, port 3100, build `lWbzC2_NZjm0N90URjlcP`, source cb21d993, cursor=LIVE, inchangé. RECETTE PID 68594, port 3200, source 61976b98, inchangée. Schéma 031. SDK 1.4.2. Version 0.0.0-dev. CI NOT RUN — BY MANDATE.

## Point d'engagement

Le point de linéarisation est la transaction de `commitProviderCall`. Ordre des verrous : verrou consultatif de réalisation (`projectId:realization`), tentative `FOR UPDATE`, décision `FOR UPDATE`, restrictions actives `FOR UPDATE` par identifiant, contrat `FOR UPDATE`, intervention `FOR UPDATE`, liens Git rattachés `FOR UPDATE`. La transaction se termine avant `dispatchCursorRun`.

Sous ce verrou, le même moteur `assertCurrentCursorAuthority` relit la décision et les restrictions. Le contrat doit rester READY, à la même empreinte et à la même qualification. L'intervention, si elle existe, doit être ouverte. Le dépôt déclaré doit rester rattaché sous le même nom. Le mode SCRIPTED ou LIVE est relu. Une reprise pré-effet qualifiée passe par ces contrôles et ne réécrit pas `providerInvokedAt`.

Une insertion de restriction prend le même verrou consultatif avant l'écriture. Une révocation de décision est vue par le `FOR UPDATE` de la ligne de décision. Un claim expiré, relâché ou d'une autre génération que celle lue avant la fenêtre retourne `stopped`. Un STOP déjà demandé retourne `stopped`. Un effet déjà observable retourne `already` et n'envoie rien.

Ce qui n'est pas atomique : l'appel Cursor SDK, et la résolution distante d'un SHA Git. `restitutionAuthorityGap` reste avant la fenêtre parce qu'il interroge le réseau. Le verrou ne promet pas une atomicité entre PostgreSQL et GitHub, ni entre PostgreSQL et le SDK.

## Corrections

CR-UX-C01. `referenceRestitutions(state)` suit l'état simulé. Une transmission, une réalisation en cours, un blocage, un arrêt demandé ou un état à confirmer n'affichent aucune restitution consultable. Un retour partiel, un arrêt et un échec conservent le rapport déjà reçu et ne présentent pas le handoff ni les productions comme collectés. 12.17 conserve les trois restitutions.

CR-UX-C02. Le bouton principal et la ligne de rapport utilisent `consultable`. Le panneau ne rend pas le texte si la ligne n'est pas consultable. `presentLiveForConsultation` retire le texte du rapport quand l'accès courant est inaccessible, non identifié ou non collecté, et conserve l'empreinte. `getCursorAttempt` filtre déjà le pilote, le projet et la tentative. La lecture Git vérifie la session, le lien rattaché, le dépôt du pilote et la référence demandée. Un bouton inactif n'est pas le contrôle.

CR-C5-05. Les refus injectés dans `beforeProviderCall`, donc après le contrôle initial et avant le verrou, produisent zéro appel du simulateur. Le compteur est `readScriptedDispatchCount`, incrémenté à la création d'un run scripté, pas à un rejeu idempotent.

## Matrice PostgreSQL

Base réelle, provider SCRIPTED. Fichier `tests/integration/ml5-cursor-dispatch.pg.test.ts` et `ml5-attempt-supervision.pg.test.ts`.

| Scénario | Appels simulateur | Résultat |
| --- | --- | --- |
| Dispatch autorisé | 1 | COMPLETED |
| Reprise pré-effet qualifiée | 1 | décision d'origine conservée, `providerInvokedAt` historique conservé |
| Deux dispatch concurrents | 1 | un seul engagement |
| Révocation après claim, avant engagement | 0 | AUTHORITY_REFUSED_BEFORE_PROVIDER |
| Restriction ajoutée avant engagement | 0 | AUTHORITY_REFUSED_BEFORE_PROVIDER |
| Contrat passé DRAFT avant engagement | 0 | AUTHORITY_REFUSED_BEFORE_PROVIDER |
| STOP avant engagement | 0 | STOP_WON_BEFORE_PROVIDER |
| Claim expiré, relâché ou génération changée | 0 | pas d'appel |
| ACK déjà possible | 0 | pas de nouvel envoi |
| Réconciliation historique | 0 | pas d'envoi |
| STOP après une fin observée | 1 au dispatch initial, aucun second envoi | la fin naturelle n'est pas écrasée |

Les suites de restitution C1, C4 et la transmission intégrale : 26 tests passés. Le test unitaire des neuf états et des fixtures : passé. TypeScript : 16 diagnostics historiques, aucun nouveau, mêmes fichiers. ESLint des fichiers touchés : aucun nouvel error. `git diff --check` : propre. ux004 n'est pas rejoué : la surface portefeuille n'est pas modifiée, le test n'est pas supprimé.

## Neuf états

Qualification `127.0.0.1:3110`, build `.next-e2e` `0LOQqTYXwPrq-a6UqlXHd`, cursor=SCRIPTED, github=SCRIPTED, lane=DEV, base fermée. Viewport 1680×970, DPR 1. Paires identiques, `duplicateRatio` entre 0,25 et 0,26.

| État | SHA-256 de la capture |
| --- | --- |
| 12.06a | 8f9feae5f4dee31423968747f4cd14e809f4725b848c683ce6bca30071c9c924 |
| 12.06b | 0d634d4c2da7ff771731b134580ec4109a5784a9e4655c027198d6869ddb7bc4 |
| 12.06c | 44f6ee55cfbfdad612dbf05db03a8186976b03aec3577938138e21aa580f0e16 |
| 12.06d | 0a771c2ebbbfe64ab1dabbb45a4715f868833087972dfcb175d3151232c4536b |
| 12.07c | 11aec25c91f197bd0fd5a9c2452532169f97963dfbe0a6a9bb053d0a84f95175 |
| 12.17 | ad4539ccd26f62ec863d9f64b125bef14afb4d5282626c21310ca758e138056b |
| 12.18 | e8c4607e784be30ecbb6d351499b4bce7b730a66fd36bc0e2cfb637b56f01bdd |
| 12.19 | 7f7120d86c1ffc353d532717b668dd07a4859c8e2ed01c464ee68e946ce380f7 |
| 12.20 | 32fdd7270189218ef442455edbb0bf9eae522c0f0b6479c44efea1500d70148e |
| Rapport volumineux | 6ab5abfbeeb588c9fb00ed4288808c8adacf3ccd2e4d62b497fde81754756d45 |

12.17 mesuré : suivi 1357×718, situation 559×130. L'écart de largeur est de 1 px par rapport au 1358 du cycle C, dans la tolérance de 2 px. Le rapport volumineux défile : contenu 1493 px dans un lecteur de 503 px. Le registre avec une version et une tentative sélectionnées n'a pas été rouvert : le serveur isolé n'a pas de base projet, et le composant de registre n'est pas modifié. Cette vérification reste une réserve de consultation, pas une preuve.

## Réserves

C1 à C4 : les suites rejouées passent. Leur qualification LIVE/REAL antérieure n'est pas reprise.
CR-C5-05 : le refus avant engagement est prouvé sur PostgreSQL avec zéro appel scripté. Ce n'est pas une preuve LIVE. Un SHA Git distant peut encore changer hors transaction.
CR-UX-C01 et CR-UX-C02 : qualifiés sur le harness et le contrôle de consultation. Le registre produit n'a pas été recapturé.
ux004 : hors surface, conservé.
Lot 1 non accepté. Lot 2 ouvert jusqu'à la décision Morris. ML5 ouvert. R5 en cours. R6 non commencé. NO RELEASE. NOT ADOPTED.
Chantiers360 n'a pas été relu sur ce candidat parce que DEV n'a pas été remplacé. Aucune reprise, aucune collecte, aucune nouvelle réalisation.

## Actualisations documentaires proposées

A intégrer par ChatGPT sur la branche documentaire, pas dans ce cycle.

Conception v0.17, autour de l'engagement : le contrôle d'autorité opposable est celui tenu sous le verrou de réalisation, au moment de décider l'appel. Il couvre la décision, les restrictions, le contrat, la qualification, l'intervention, le dépôt rattaché, le mode, le claim et STOP. La reprise pré-effet y passe. La transaction ne couvre pas l'appel fournisseur ni la résolution distante d'une référence Git.

Suivi §7.11 : CR-UX-C01 et CR-UX-C02 sont corrigés dans le dispositif existant. CR-C5-05 est qualifié en scripté avec preuve de concurrence et d'absence d'appel. La qualification LIVE/REAL et la consultation du registre sur le candidat publié restent ouvertes. Pas de promotion RECETTE. Pas d'ouverture du lot 3.

## Diff

Diff git de travail, base cb21d993. SHA-256 du diff original : `474bad8af8e696cd39792aa62a7fdb5495a5c648d088d4695f96feb7c20d8285`.
Les lignes de contexte vides du diff, qui ne contiennent qu'une espace, sont écrites `[blank-context]` avec leur numéro. Nombre de ces lignes : 20.
Aucune autre ligne à espace final n'a été retirée : 0.

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index c9959067..5ab13f6c 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1,7 +1,11 @@
[blank-context] 6
+## Point d'engagement — 1er décembre 2026
+
+Le verrou de réalisation et le verrou de la tentative sont le point de linéarisation. Sous ce verrou, le dispatch relit la décision, les restrictions actives, le contrat, l'intervention et le dépôt rattaché. Une révocation, une restriction, un contrat qui n'est plus prêt, un claim expiré, relâché ou d'une autre génération, ou un STOP déjà demandé, refusent l'appel. Une reprise pré-effet qualifiée passe par les mêmes contrôles et ne réécrit pas `providerInvokedAt`. Un effet déjà observable ne déclenche pas un nouvel envoi. La transaction se termine avant l'appel Cursor. La résolution d'un SHA Git distant reste hors de cette transaction : PostgreSQL et le SDK ne forment pas une atomicité distribuée. Une restriction nouvelle prend le même verrou de réalisation avant son insertion.
+
 ## Calque visuel — 1er décembre 2026
[blank-context] 12
-La lecture d'une production est annulée si la tentative ou le projet change avant la réponse. Le verrou de claim reste le point de linéarisation du jeton, de la génération, du bail et de STOP. L'autorisation et le contrat restent contrôlés plus tôt dans le dispatch.
+La lecture d'une production est annulée si la tentative ou le projet change avant la réponse. Le bouton de consultation et la ligne de restitution utilisent la même condition. Un bouton inactif ne remplace pas le contrôle du serveur.
 # SFIA Studio Next — Pré-analyse des écarts : cognition transverse de Nora et réalisation Cursor
[blank-context] 16
 > **Finalisation UX — 29 novembre 2026.** L'arborescence présente l'intervention, le contrat logique et la version. Une préparation dont la qualification a changé passe à `REQUIRES_REQUALIFICATION` sans décision humaine, puis une nouvelle préparation est possible. Les libellés du parcours sont métier. Les enums et les empreintes ne changent pas.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index fdc09024..474e913f 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -1,4 +1,8 @@
[blank-context] 23
+## Engagement fournisseur — 1er décembre 2026
+
+Les contrôles d'autorité sont opposables au moment où l'appel fournisseur est décidé. Le verrou de réalisation sérialise cet instant avec une restriction nouvelle. La transaction ne reste pas ouverte pendant l'appel. Un accusé perdu ou un effet déjà possible ne produit pas un second envoi. La consultation d'un rapport suit la même condition que sa ligne de restitution.
+
 ## Calque visuel — 1er décembre 2026
[blank-context] 29
 La composition interne suit les hauteurs et grilles natives de 12.17, 12.04e et 12.21. Cette expérimentation n'adopte pas un nouveau protocole de fidélité.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index a6f7728d..aa5c7001 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-12-01-ML5-LOT2-QUALIFICATION
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV only — qualification technique du lot 2
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `cb21d99305d398a19487d3af53bb83ec62efabf4`
+- **commit**: non publié. Message préparé : `fix(next): enforce realization authority and complete qualification`. Le GO de ce cycle couvre la préparation, pas le push produit.
+- **schema_revision**: inchangé, `031`. Aucune migration. SDK 1.4.2 inchangé.
+- **runtime**: qualification isolée sur `127.0.0.1:3110`, build `.next-e2e`, base fermée, provider scripté. Publication DEV seulement si le GO de commit est satisfait. RECETTE inchangée.
+- **scope**: relecture d'autorité sous le verrou de réalisation au point d'engagement, fixtures de restitution alignées sur les neuf états, consultation du rapport liée à la même condition que la ligne. 12.17 et les fondations conservées.
+- **reserves**: atomicité PostgreSQL/SDK non promise. Résolution distante d'un SHA Git hors transaction. Qualification LIVE/REAL non reprise. Lot 2 ouvert jusqu'à la décision Morris. ux004 hors surface. NO RELEASE.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-01-ML5-REALIZATION-JOURNEY
[blank-context] 50
 - **date_local**: 2026-12-01 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 8f951345..529b8795 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -1,3 +1,4 @@
+| 2026-12-01 | Lot 2 qualification technique | Autorité au point d'engagement, fixtures des neuf états, consultation du rapport | Revue Morris de sortie ouverte |
 | 2026-12-01 | Calque visuel 12.17 / 12.04e / 12.21 | Overlay et Pixel Diff locaux | Revue Morris ouverte |
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement
[blank-context] 60
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index c72a3818..600cc526 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -113,6 +113,7 @@ export function RealizationFollowup(props: Props) {
   const contractRef = shortRef(props.contractKey, "contrat");
   const limitLine = mandateRestrictionLine(props.source.mandateRestrictions);
   const diagnostics = operationalDiagnosticsOf(props.source);
+  const reportItem = props.restitutions.find((item) => item.key === "report");
   const handoffItem = props.restitutions.find((item) => item.key === "handoff");
   const productionItem = props.restitutions.find((item) => item.key === "productions");
   const sameRepository = props.authorizedRepository && props.repository && props.authorizedRepository === props.repository;
@@ -174,11 +175,11 @@ export function RealizationFollowup(props: Props) {
               {props.interpretation ? <p className="fig-followup-limit">Réserve de format : {props.interpretation}. Le texte ci-dessous reste le texte reçu.</p> : null}
               {props.reportFingerprint ? <p className="fig-followup-meta">Empreinte {props.reportFingerprint}</p> : null}
               <div className="fig-followup-reader">
-                {props.reportText ? <SafeMarkdown content={props.reportText} /> : <p>Le rapport original est indisponible.</p>}
+                {reportItem?.consultable && props.reportText ? <SafeMarkdown content={props.reportText} /> : <p>Le rapport original reste non consultable.</p>}
               </div>
               <details>
                 <summary>Texte original brut</summary>
-                <pre className="fig-followup-raw">{props.reportText ?? ""}</pre>
+                <pre className="fig-followup-raw">{reportItem?.consultable ? props.reportText ?? "" : ""}</pre>
               </details>
               <button type="button" className="fig-followup-quiet" disabled={!handoffItem?.consultable} onClick={() => props.onPanel("handoff")}>Ouvrir le Review Handoff Git</button>
               <button type="button" className="fig-followup-quiet" disabled={!productionItem?.consultable} onClick={() => props.onPanel("productions")}>Consulter les productions</button>
@@ -191,7 +192,7 @@ export function RealizationFollowup(props: Props) {
               <h3 className="fig-followup-mission">Review Handoff</h3>
               <p className="fig-followup-meta">Commit {props.handoffSha ?? "non établi"}</p>
               <div className="fig-followup-reader">
-                {props.handoffText ? <SafeMarkdown content={props.handoffText} /> : <p>Le handoff collecté est indisponible.</p>}
+                {handoffItem?.consultable && props.handoffText ? <SafeMarkdown content={props.handoffText} /> : <p>Le handoff reste non consultable.</p>}
               </div>
               <button type="button" className="fig-followup-button" onClick={() => props.onPanel("activity")}>Retour à la tentative</button>
             </div>
@@ -298,7 +299,7 @@ export function RealizationFollowup(props: Props) {
                   <button type="button" className="fig-followup-button fig-followup-button-accent" data-testid="followup-action-resume" disabled={props.busy} onClick={() => props.onAction("resume")}>Reprendre la réalisation</button>
                 ) : null}
                 {view.action === "report" ? (
-                  <button type="button" className="fig-followup-button fig-followup-button-accent" onClick={() => props.onPanel("report")}>Consulter le rapport</button>
+                  <button type="button" className="fig-followup-button fig-followup-button-accent" data-testid="followup-action-report" disabled={props.busy || !reportItem?.consultable} onClick={() => { if (reportItem?.consultable) props.onPanel("report"); }}>Consulter le rapport</button>
                 ) : null}
               </div>
               <div className="fig-followup-actions fig-followup-actions-secondary">
diff --git a/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx b/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx
index 058aa08a..c2eae3d0 100644
--- a/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx
@@ -7,7 +7,7 @@ import { RealizationFollowup, type FollowupProduction } from "./RealizationFollo
 import { projectRealizationFollowup, type FollowupAction } from "./realization-followup";
 import {
   finishedReferenceIdentity,
-  finishedReferenceRestitutions,
+  referenceRestitutions,
   referenceSource,
 } from "./visual-reference-fixtures";
[blank-context] 117
@@ -17,11 +17,16 @@ import {
  */
 export function VisualReferenceFrame() {
   const [state, setState] = useState("finished_available");
+  const [volume, setVolume] = useState(false);
   useEffect(() => {
-    const requested = new URLSearchParams(window.location.search).get("state");
+    const params = new URLSearchParams(window.location.search);
+    const requested = params.get("state");
     if (requested) setState(requested);
+    if (params.get("volume") === "1") setVolume(true);
   }, []);
   const source = referenceSource(state);
+  const restitutions = referenceRestitutions(state);
+  const reportConsultable = restitutions.some((item) => item.key === "report" && item.consultable);
   const view = projectRealizationFollowup(source);
   const identity = finishedReferenceIdentity;
   const { setInfo } = useProjectSpace();
@@ -67,8 +72,8 @@ export function VisualReferenceFrame() {
         handoffSha={null}
         source={source}
         observations={source.observations ?? []}
-        restitutions={finishedReferenceRestitutions()}
-        reportText={"# Rapport original\n\nTexte illustratif du harness. Le rapport produit reste le texte reçu du SDK, en lecture seule."}
+        restitutions={restitutions}
+        reportText={reportConsultable ? (volume ? `# Rapport original\n\n${"Paragraphe de qualification, sans donnée métier. ".repeat(120)}` : "# Rapport original\n\nTexte illustratif du harness. Le rapport produit reste le texte reçu du SDK, en lecture seule.") : null}
         reportReceivedAt={null}
         reportFingerprint={null}
         handoffText={null}
diff --git a/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts b/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
index 44e9dbf0..a0416e35 100644
--- a/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
@@ -91,26 +91,54 @@ export function referenceSource(state: string | null | undefined): FollowupSourc
     return { ...finished, status: "DISPATCHED", terminalStatus: null, runId: "run-horizon", runObservedAt: "2026-12-01T08:42:02.000Z", terminalObservedAt: null, sdkAvailability: "expected", handoffAvailability: "not_observed", productionsAvailability: "not_observed", observations: [{ observedAt: "2026-12-01T08:43:10.000Z", source: "SDK", kind: "activity", summary: "Prise en charge observée." }], currentAccessAuthorized: false };
   }
   if (state === "blocked" || state === "12.06c") {
-    return { ...finished, status: "DISPATCHED", terminalStatus: null, runId: "run-horizon", terminalObservedAt: null, observations: [{ observedAt: "2026-12-01T08:44:00.000Z", source: "SDK", kind: "blockage", summary: "Blocage constaté par la qualification." }], currentAccessAuthorized: false };
+    return { ...finished, status: "DISPATCHED", terminalStatus: null, runId: "run-horizon", terminalObservedAt: null, sdkAvailability: "expected", handoffAvailability: "not_observed", productionsAvailability: "not_observed", observations: [{ observedAt: "2026-12-01T08:44:00.000Z", source: "SDK", kind: "blockage", summary: "Blocage constaté par la qualification." }], currentAccessAuthorized: false };
   }
   if (state === "stop_requested" || state === "12.06d") {
-    return { ...finished, status: "DISPATCHED", terminalStatus: null, runId: "run-horizon", stopRequestedAt: "2026-12-01T08:45:00.000Z", stopObservedAt: null, terminalObservedAt: null, observations: [], currentAccessAuthorized: false };
+    return { ...finished, status: "DISPATCHED", terminalStatus: null, runId: "run-horizon", stopRequestedAt: "2026-12-01T08:45:00.000Z", stopObservedAt: null, terminalObservedAt: null, sdkAvailability: "expected", handoffAvailability: "not_observed", productionsAvailability: "not_observed", observations: [], currentAccessAuthorized: false };
   }
   if (state === "confirm" || state === "12.07c") {
-    return { ...finished, status: "AMBIGUOUS", terminalStatus: "unknown", observationState: "unavailable", runId: "run-horizon", terminalObservedAt: null, observations: [], currentAccessAuthorized: false };
+    return { ...finished, status: "AMBIGUOUS", terminalStatus: "unknown", observationState: "unavailable", runId: "run-horizon", terminalObservedAt: null, sdkAvailability: "expected", handoffAvailability: "not_observed", productionsAvailability: "not_observed", observations: [], currentAccessAuthorized: false };
   }
   if (state === "finished_partial" || state === "12.18") {
-    return { ...finished, handoffAvailability: "not_received", currentAccessAuthorized: false };
+    return { ...finished, handoffAvailability: "not_received", productionsAvailability: "not_observed", currentAccessAuthorized: false, observations: [{ observedAt: END, source: "SDK", kind: "natural_end", summary: "Fin observée · rapport reçu" }] };
   }
   if (state === "stopped" || state === "12.19") {
-    return { ...finished, status: "CANCELLED", terminalStatus: "cancelled", stopRequestedAt: "2026-12-01T08:50:00.000Z", stopObservedAt: "2026-12-01T08:51:00.000Z" };
+    return { ...finished, status: "CANCELLED", terminalStatus: "cancelled", terminalObservedAt: "2026-12-01T08:51:00.000Z", stopRequestedAt: "2026-12-01T08:50:00.000Z", stopObservedAt: "2026-12-01T08:51:00.000Z", handoffAvailability: "not_received", productionsAvailability: "not_observed", currentAccessAuthorized: false, observations: [{ observedAt: "2026-12-01T08:51:00.000Z", source: "SDK", kind: "stop_confirmed", summary: "Arrêt observé · rapport déjà reçu" }] };
   }
   if (state === "failed" || state === "12.20") {
-    return { ...finished, status: "FAILED", terminalStatus: "error", sdkAvailability: "received" };
+    return { ...finished, status: "FAILED", terminalStatus: "error", terminalObservedAt: "2026-12-01T08:48:00.000Z", sdkAvailability: "received", handoffAvailability: "not_received", productionsAvailability: "not_observed", currentAccessAuthorized: false, observations: [{ observedAt: "2026-12-01T08:48:00.000Z", source: "SDK", kind: "failure", summary: "Erreur terminale observée · rapport reçu" }] };
   }
   return finished;
 }
[blank-context] 180
+const pendingRestitution = (key: FollowupRestitution["key"], label: string): FollowupRestitution => ({
+  key,
+  label,
+  description: "Pas encore reçue",
+  availability: "Non reçue",
+  detail: null,
+  currentAccess: "not_collected",
+  consultable: false,
+});
+
+/** Restitution rows follow the same state as the follow-up source. */
+export function referenceRestitutions(state: string | null | undefined): FollowupRestitution[] {
+  const finished = finishedReferenceRestitutions();
+  if (!state || state === "finished_available" || state === "12.17") return finished;
+  if (state === "finished_partial" || state === "12.18" || state === "stopped" || state === "12.19" || state === "failed" || state === "12.20") {
+    return [
+      { ...finished[0]!, consultable: true, currentAccess: "authorized" },
+      pendingRestitution("handoff", "Review Handoff Git"),
+      pendingRestitution("productions", "Productions Git"),
+    ];
+  }
+  return [
+    pendingRestitution("report", "Rapport SDK"),
+    pendingRestitution("handoff", "Review Handoff Git"),
+    pendingRestitution("productions", "Productions Git"),
+  ];
+}
+
 export const finishedReferenceIdentity = {
   projectName: "Projet Horizon",
   interventionCode: "INT-01",
diff --git a/projects/sfia-studio-next/web/src/domains/decisions/service.ts b/projects/sfia-studio-next/web/src/domains/decisions/service.ts
index dcadf586..61eac99f 100644
--- a/projects/sfia-studio-next/web/src/domains/decisions/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/decisions/service.ts
@@ -1,4 +1,4 @@
-import { and, asc, eq } from "drizzle-orm";
+import { and, asc, eq, sql } from "drizzle-orm";
 import { db } from "@/db/client";
 import { governanceRestrictions, humanDecisions, projects } from "@/db/schema";
 import type { DbTx } from "@/domains/pilotage/command-runner";
@@ -62,6 +62,10 @@ export async function insertRestriction(
     originDecisionId: string;
   },
 ): Promise<string> {
+  // Same advisory key as lockRealization. A new restriction waits for an
+  // engagement that already holds it, and the engagement sees a restriction
+  // that committed first. Locking existing rows cannot block this insert.
+  await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${`${input.projectId}:realization`}))`);
   const id = newId("grs");
   await tx.insert(governanceRestrictions).values({
     id,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 221e920f..8f872932 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -1,6 +1,15 @@
-import { and, desc, eq } from "drizzle-orm";
+import { and, asc, desc, eq } from "drizzle-orm";
 import { db } from "@/db/client";
-import { effectAttempts, projects, technicalContracts } from "@/db/schema";
+import {
+  authorizedRepositories,
+  effectAttempts,
+  governanceRestrictions,
+  humanDecisions,
+  projectGitLinks,
+  projects,
+  realizationInterventions,
+  technicalContracts,
+} from "@/db/schema";
 import { insertHumanDecision } from "@/domains/decisions/service";
 import { StudioError } from "@/lib/http-errors";
 import { newId } from "@/lib/ids";
@@ -16,7 +25,7 @@ import {
 } from "./cursor-sdk-adapter";
 import { historicalPreEffectCorrelation, startupRefusalFromPhase } from "./cursor-pre-effect";
 import { isClaimActive, readClaim } from "./claim-lease";
-import { continuityTestHooks } from "./realization-continuity";
+import { continuityTestHooks, lockRealization } from "./realization-continuity";
 import { mergeAttemptProjection, type AttemptObservation } from "./attempt-observation";
 import { restrictIncomingContent } from "./handoff-integrity";
 import { HANDOFF_MAX_BYTES, MANIFEST_MAX_BYTES, PRODUCTION_MAX_BYTES, SDK_REPORT_MAX_BYTES, canonicalGitHubRepository } from "./restitution-format";
@@ -100,22 +109,32 @@ function effectAlreadyObservable(live: CursorLiveProjection): boolean {
   );
 }
[blank-context] 267
-/** Lock the attempt and allow the provider call only when STOP has not won and no effect is already observable. */
-async function commitProviderCall(
-  attemptId: string,
-  expectedClaimToken: string,
-  expectedGeneration: number,
-): Promise<"call" | "stopped" | "already"> {
+/**
+ * Linearization point for one provider engagement.
+ * Lock order: realization advisory, then the attempt, the decision, the active
+ * restrictions, the contract, the intervention and the attached repository.
+ * The transaction ends before dispatchCursorRun. It does not cover the Cursor
+ * SDK, and it does not resolve a Git ref over the network.
+ */
+async function commitProviderCall(input: {
+  attemptId: string;
+  expectedClaimToken: string;
+  expectedGeneration: number;
+  pilotId: string;
+  projectId: string;
+  plan: CursorExecutionPlan;
+}): Promise<"call" | "stopped" | "already" | "refused"> {
   return db.transaction(async (tx) => {
+    await lockRealization(tx, input.projectId);
     const row = (
       await tx
         .select()
         .from(effectAttempts)
-        .where(eq(effectAttempts.id, attemptId))
+        .where(eq(effectAttempts.id, input.attemptId))
         .for("update")
         .limit(1)
     )[0];
-    if (!row) return "stopped";
+    if (!row || row.projectId !== input.projectId || row.pilotId !== input.pilotId) return "stopped";
     const live = parseLive(row.resultJson);
     const qualifiedResume =
       live.preEffectRefusal?.effectEstablished === false &&
@@ -125,8 +144,8 @@ async function commitProviderCall(
       !live.ackReceivedAt &&
       !live.runObservedAt;
     const claim = readClaim(row.resultJson);
-    const claimHeld = claim?.claimToken === expectedClaimToken
-      && claim.generation === expectedGeneration
+    const claimHeld = claim?.claimToken === input.expectedClaimToken
+      && claim.generation === input.expectedGeneration
       && isClaimActive(claim);
     if (!claimHeld) return "stopped";
     if (live.stopRequestedAt) {
@@ -136,20 +155,212 @@ async function commitProviderCall(
       await tx
         .update(effectAttempts)
         .set({ resultJson: JSON.stringify(next), updatedAt: new Date() })
-        .where(eq(effectAttempts.id, attemptId));
+        .where(eq(effectAttempts.id, input.attemptId));
       return "stopped";
     }
+    if (!qualifiedResume && effectAlreadyObservable(live)) return "already";
+    if (row.decisionId) {
+      await tx
+        .select({ id: humanDecisions.id })
+        .from(humanDecisions)
+        .where(eq(humanDecisions.id, row.decisionId))
+        .for("update");
+    }
+    await tx
+      .select({ id: governanceRestrictions.id })
+      .from(governanceRestrictions)
+      .where(
+        and(
+          eq(governanceRestrictions.projectId, input.projectId),
+          eq(governanceRestrictions.status, "ACTIVE"),
+        ),
+      )
+      .orderBy(asc(governanceRestrictions.id))
+      .for("update");
+    const contract = (
+      await tx
+        .select()
+        .from(technicalContracts)
+        .where(eq(technicalContracts.id, input.plan.contractId))
+        .for("update")
+        .limit(1)
+    )[0];
+    if (contract?.interventionId) {
+      await tx
+        .select({ id: realizationInterventions.id })
+        .from(realizationInterventions)
+        .where(eq(realizationInterventions.id, contract.interventionId))
+        .for("update");
+    }
+    await tx
+      .select({ id: projectGitLinks.id })
+      .from(projectGitLinks)
+      .where(and(eq(projectGitLinks.projectId, input.projectId), eq(projectGitLinks.status, "ATTACHED")))
+      .orderBy(asc(projectGitLinks.id))
+      .for("update");
+    try {
+      await assertEngagementStillAuthorized(tx, {
+        pilotId: input.pilotId,
+        projectId: input.projectId,
+        attemptId: input.attemptId,
+        decisionId: row.decisionId,
+        effectConditions: row.effectConditions,
+        plan: input.plan,
+        contract: contract ?? null,
+        stopRequested: Boolean(live.stopRequestedAt),
+      });
+    } catch (error) {
+      const next = mergeAttemptProjection(live, {
+        limits: [
+          ...(live.limits ?? []),
+          "AUTHORITY_REFUSED_BEFORE_PROVIDER",
+          String((error as Error)?.message ?? "authority").slice(0, 160),
+        ],
+      });
+      await tx
+        .update(effectAttempts)
+        .set({ resultJson: JSON.stringify(next), updatedAt: new Date() })
+        .where(eq(effectAttempts.id, input.attemptId));
+      return "refused";
+    }
     if (qualifiedResume) return "call";
-    if (effectAlreadyObservable(live)) return "already";
     const next = mergeAttemptProjection(live, { providerInvokedAt: new Date().toISOString() });
     await tx
       .update(effectAttempts)
       .set({ resultJson: JSON.stringify(next), updatedAt: new Date() })
-      .where(eq(effectAttempts.id, attemptId));
+      .where(eq(effectAttempts.id, input.attemptId));
     return "call";
   });
 }
[blank-context] 400
+async function assertEngagementStillAuthorized(
+  tx: Parameters<Parameters<typeof db.transaction>[0]>[0],
+  input: {
+    pilotId: string;
+    projectId: string;
+    attemptId: string;
+    decisionId: string | null;
+    effectConditions: string | null;
+    plan: CursorExecutionPlan;
+    contract: typeof technicalContracts.$inferSelect | null;
+    stopRequested: boolean;
+  },
+) {
+  if (!input.contract) throw new StudioError("NOT_FOUND", "Contrat disparu au point d'engagement");
+  const { assertTechnicalContractMandateApplicable, mandateCitesCurrentQualification, qualificationInspectionRef } =
+    await import("./mandate-applicability");
+  const { restitutionBlockedReasons } = await import("./restitution-obligations");
+  let attemptMandateFingerprint: string | null = null;
+  try {
+    attemptMandateFingerprint =
+      (JSON.parse(input.effectConditions || "null") as { fingerprint?: string } | null)?.fingerprint ?? null;
+  } catch {
+    attemptMandateFingerprint = null;
+  }
+  await assertCurrentCursorAuthority(
+    {
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      decisionId: input.decisionId,
+      attemptId: input.attemptId,
+      fingerprint: input.contract.fingerprint,
+      effectConditionsFingerprint: attemptMandateFingerprint,
+    },
+    tx,
+  );
+  await assertTechnicalContractMandateApplicable({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    contractId: input.contract.id,
+    preparationId: input.contract.preparationId,
+  });
+  let readiness: unknown = null;
+  try {
+    readiness = JSON.parse(input.contract.readinessJson || "null");
+  } catch {
+    readiness = null;
+  }
+  const cited = mandateCitesCurrentQualification({
+    readiness,
+    effectConditions: input.effectConditions,
+  });
+  if (!cited.ok) throw new StudioError("REQUIRES_REQUALIFICATION", cited.reason);
+  const freshRef = qualificationInspectionRef({
+    contractId: input.contract.id,
+    version: input.contract.version,
+    fingerprint: input.contract.fingerprint,
+    readinessJson: input.contract.readinessJson,
+  });
+  if (input.plan.qualificationRef && input.plan.qualificationRef !== freshRef) {
+    throw new StudioError("REQUIRES_REQUALIFICATION", "La qualification a changé au point d'engagement");
+  }
+  if (input.contract.fingerprint !== input.plan.contractFingerprint || input.contract.status !== "READY") {
+    throw new StudioError("REQUIRES_REQUALIFICATION", "Le contrat applicable a changé au point d'engagement");
+  }
+  if (input.contract.interventionId) {
+    const intervention = (
+      await tx
+        .select({ status: realizationInterventions.status })
+        .from(realizationInterventions)
+        .where(eq(realizationInterventions.id, input.contract.interventionId))
+        .limit(1)
+    )[0];
+    if (!intervention || intervention.status !== "OPEN") {
+      throw new StudioError("ACCESS_DENIED", "Intervention non ouverte au point d'engagement");
+    }
+  }
+  const body = technicalContractFromRow(input.contract).body;
+  const blocked = restitutionBlockedReasons(body);
+  if (blocked.length > 0) {
+    throw new StudioError("REQUIRES_REQUALIFICATION", blocked.join(", "));
+  }
+  const repositoryId = body.gitScope?.repositoryId;
+  if (repositoryId) {
+    const link = (
+      await tx
+        .select({ fullName: authorizedRepositories.fullName })
+        .from(projectGitLinks)
+        .innerJoin(authorizedRepositories, eq(projectGitLinks.repositoryId, authorizedRepositories.id))
+        .where(
+          and(
+            eq(projectGitLinks.projectId, input.projectId),
+            eq(projectGitLinks.repositoryId, repositoryId),
+            eq(projectGitLinks.status, "ATTACHED"),
+          ),
+        )
+        .limit(1)
+    )[0];
+    if (!link || link.fullName !== body.gitScope?.repositoryFullName) {
+      throw new StudioError("ACCESS_DENIED", "Dépôt non rattaché au point d'engagement");
+    }
+  }
+  const resolved = resolveCursorAdapterMode();
+  if (input.plan.effectProviderMode === "LIVE" || resolved === "LIVE") {
+    if (input.plan.effectProviderMode !== "LIVE" || resolved !== "LIVE") {
+      throw new StudioError("INVALID_REQUEST", "Mode divergent au point d'engagement");
+    }
+    const acceptance = JSON.parse(input.contract.acceptanceJson || "{}") as {
+      commonObligations?: { restitutionFormatText?: string | null };
+    };
+    const gate = evaluateRealQualificationGate({
+      projectId: input.projectId,
+      repositoryFullName: input.plan.gitScope?.repositoryFullName ?? null,
+      workspaceCwd: input.plan.workspaceCwd,
+      restitutionFormatText: acceptance.commonObligations?.restitutionFormatText ?? null,
+      contractId: input.plan.contractId,
+      contractFingerprint: input.plan.contractFingerprint,
+      attemptId: input.attemptId,
+      observedCursorIdentity: readObservedCursorIdentity(),
+      frozen: input.plan.qualificationGate ?? null,
+      requireFrozen: true,
+      stopRequested: input.stopRequested,
+    });
+    if (!gate.allowed) {
+      throw new StudioError("INVALID_REQUEST", `Qualification réelle fermée : ${gate.reasons.join(", ")}`);
+    }
+  }
+}
+
 const PREPARED_RELEASED_WITHOUT_DECISION = "PREPARED_RELEASED_WITHOUT_DECISION";
[blank-context] 530
 async function retirePreparedAttempt(
@@ -1408,13 +1619,20 @@ export async function dispatchCursorExecution(input: {
     throw mandateErr;
   }
[blank-context] 535
-  if (continuityTestHooks.beforeProviderCall) {
-    await continuityTestHooks.beforeProviderCall();
-  }
   const heldClaim = readClaim(
     (await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1))[0]?.resultJson,
   );
-  const gate = await commitProviderCall(row.id, claimToken, heldClaim?.generation ?? -1);
+  if (continuityTestHooks.beforeProviderCall) {
+    await continuityTestHooks.beforeProviderCall();
+  }
+  const gate = await commitProviderCall({
+    attemptId: row.id,
+    expectedClaimToken: claimToken,
+    expectedGeneration: heldClaim?.generation ?? -1,
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    plan,
+  });
   if (gate !== "call") {
     const current = (
       await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
@@ -2418,13 +2636,22 @@ async function presentLiveForConsultation(
   live: CursorLiveProjection,
   includeContent: boolean,
 ): Promise<CursorLiveProjection> {
-  const guardedReport = live.reportMarkdown
+  const reportAccess = live.tripleRestitution?.sdk.currentAccess;
+  const reportDenied =
+    reportAccess === "inaccessible" || reportAccess === "unidentified" || reportAccess === "not_collected";
+  const guardedReport = !reportDenied && live.reportMarkdown
     ? restrictIncomingContent(live.reportMarkdown, SDK_REPORT_MAX_BYTES)
     : null;
   const base = {
     ...live,
     reportMarkdown:
       guardedReport && !guardedReport.restricted && !guardedReport.tooLarge ? guardedReport.text : null,
+    sdkOriginalReport: live.sdkOriginalReport
+      ? {
+          ...live.sdkOriginalReport,
+          originalText: reportDenied ? null : live.sdkOriginalReport.originalText,
+        }
+      : live.sdkOriginalReport,
   };
   const triple = base.tripleRestitution;
   if (!triple) return base;
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts
index 3608fb78..949f823b 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts
@@ -20,15 +20,18 @@ export type CurrentCursorAuthorityContext = {
  * Point-of-effect authority for Cursor execution.
  * Reuses D6 HumanDecision + governanceRestrictions — no second engine.
  */
+type AuthorityReader = Pick<typeof db, "select">;
+
 export async function assertCurrentCursorAuthority(
   ctx: CurrentCursorAuthorityContext,
+  reader: AuthorityReader = db,
 ): Promise<{ decisionId: string }> {
   if (!ctx.decisionId) {
     throw new StudioError("ACCESS_DENIED", "Mandat D6 Cursor absent");
   }
[blank-context] 598
   const decision = (
-    await db
+    await reader
       .select()
       .from(humanDecisions)
       .where(eq(humanDecisions.id, ctx.decisionId))
@@ -67,7 +70,7 @@ export async function assertCurrentCursorAuthority(
     );
   }
[blank-context] 608
-  const restrictionRows = await db
+  const restrictionRows = await reader
     .select()
     .from(governanceRestrictions)
     .where(
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
index 8b3597c4..b7f71660 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
@@ -402,14 +402,21 @@ const scriptedRuns = new Map<
 let scriptedObserveFaultsLeft: number | null = null;
[blank-context] 620
 const scriptedTransmissions = new Map<string, string>();
+let scriptedDispatchCount = 0;
[blank-context] 623
 export function readScriptedTransmission(attemptId: string): string | null {
   return scriptedTransmissions.get(attemptId) ?? null;
 }
[blank-context] 627
+/** New scripted provider engagements. An idempotent replay does not increment it. */
+export function readScriptedDispatchCount(): number {
+  return scriptedDispatchCount;
+}
+
 export function __resetScriptedCursorRunsForTests(): void {
   scriptedRuns.clear();
   scriptedTransmissions.clear();
+  scriptedDispatchCount = 0;
   scriptedObserveFaultsLeft = null;
   scriptedResultFactory = null;
   liveSdkBoundary = null;
@@ -670,6 +677,7 @@ export async function dispatchCursorRun(
         limits: ["SCRIPTED_MODE", "IDEMPOTENT_REPLAY"],
       };
     }
+    scriptedDispatchCount += 1;
     const agentId = `scripted-agent-${input.attemptId}`;
     const runId = `scripted-run-${input.attemptId}`;
     const resultText = scriptedResultFactory
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-attempt-supervision.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-attempt-supervision.pg.test.ts
index 9ac12e9a..75376943 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-attempt-supervision.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-attempt-supervision.pg.test.ts
@@ -23,7 +23,7 @@ import {
 import { persistCursorOwnedResult } from "@/domains/execution/cursor-claim";
 import { readClaim } from "@/domains/execution/claim-lease";
 import { continuityTestHooks } from "@/domains/execution/realization-continuity";
-import { readScriptedTransmission, __setScriptedObservationsLeftForTests } from "@/domains/execution/cursor-sdk-adapter";
+import { readScriptedDispatchCount, readScriptedTransmission, __setScriptedObservationsLeftForTests } from "@/domains/execution/cursor-sdk-adapter";
 import {
   __setCursorSupervisorClockForTests,
   __tickCursorLiveSupervisorForTests,
@@ -288,6 +288,7 @@ describe("PostgreSQL attempt supervision", () => {
     release();
     const result = await pending;
     expect(readScriptedTransmission(prepared.attemptId)).toBeNull();
+    expect(readScriptedDispatchCount()).toBe(0);
     expect(result.live.stopRequestedAt).toBeTruthy();
     expect(result.limits?.join(" ")).toContain("STOP_WON_BEFORE_PROVIDER");
   });
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
index b1f3bd10..dad239fe 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
@@ -22,7 +22,9 @@ import { claimCursorAttempt, claimPreEffectResume, persistCursorOwnedResult } fr
 import { createTechnicalContract } from "@/domains/execution/technical-contract";
 import type { TechnicalContractBody } from "@/domains/execution/types";
 import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
-import { __resetScriptedCursorRunsForTests, __setLocalSdkStoreReaderForTests } from "@/domains/execution/cursor-sdk-adapter";
+import { __resetScriptedCursorRunsForTests, __setLocalSdkStoreReaderForTests, readScriptedDispatchCount } from "@/domains/execution/cursor-sdk-adapter";
+import { continuityTestHooks } from "@/domains/execution/realization-continuity";
+import { insertRestriction, markDecisionState } from "@/domains/decisions/service";
 import { projectCursorTransmission, projectIntegralContract, technicalContractFromRow } from "@/domains/execution/technical-contract";
 import { transmissionFingerprint } from "@/domains/execution/technical-contract-fingerprint";
 import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
@@ -103,6 +105,7 @@ describe("PostgreSQL ML5 Cursor dispatch concurrency (SCRIPTED)", () => {
   });
[blank-context] 686
   afterEach(() => {
+    continuityTestHooks.beforeProviderCall = null;
     __resetScriptedCursorRunsForTests();
     __setLocalSdkStoreReaderForTests(null);
   });
@@ -691,6 +694,7 @@ describe("PostgreSQL ML5 Cursor dispatch concurrency (SCRIPTED)", () => {
       attemptId: prep.attemptId,
     });
     expect(resumed.status).toBe("COMPLETED");
+    expect(readScriptedDispatchCount()).toBe(1);
     const after = (
       await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
     )[0]!;
@@ -763,5 +767,139 @@ describe("PostgreSQL ML5 Cursor dispatch concurrency (SCRIPTED)", () => {
     expect(reconciled.live.sendRequestedAt).toBe("2026-11-30T16:57:02.255Z");
     expect(reconciled.live.observations?.some((item) => item.mode === "SUBSTITUTE")).toBe(true);
     expect(reconciled.live.agentId ?? null).toBeNull();
+    expect(readScriptedDispatchCount()).toBe(0);
+  });
+
+  async function authorizedAttempt(key: string) {
+    const s = await seed();
+    const c = await readyContract(s, key);
+    const prep = await prepareCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      contractId: c.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    const authorized = await authorizeCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+      statement: "mandate",
+      inspectedFingerprint: c.fingerprint,
+      confirmed: true,
+    });
+    return { s, c, prep, authorized };
+  }
+
+  it("engages one scripted provider call for an authorized dispatch", async () => {
+    const { s, prep } = await authorizedAttempt("c-one-call");
+    const result = await dispatchCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+    });
+    expect(result.status).toBe("COMPLETED");
+    expect(readScriptedDispatchCount()).toBe(1);
+  });
+
+  it("keeps a single provider call when two dispatches compete", async () => {
+    const { s, prep } = await authorizedAttempt("c-two-claims");
+    const [first, second] = await Promise.allSettled([
+      dispatchCursorExecution({ pilotId: s.pilotId, projectId: s.projectId, attemptId: prep.attemptId }),
+      dispatchCursorExecution({ pilotId: s.pilotId, projectId: s.projectId, attemptId: prep.attemptId }),
+    ]);
+    const fulfilled = [first, second].filter((item) => item.status === "fulfilled");
+    expect(fulfilled.length).toBeGreaterThan(0);
+    expect(readScriptedDispatchCount()).toBe(1);
+  });
+
+  it("does not call the provider when the decision is revoked in the engagement window", async () => {
+    const { s, prep, authorized } = await authorizedAttempt("c-revoke-window");
+    continuityTestHooks.beforeProviderCall = async () => {
+      await db.transaction(async (tx) => {
+        await markDecisionState(tx, authorized.decisionId, "REVOKED");
+      });
+    };
+    const result = await dispatchCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+    });
+    expect(readScriptedDispatchCount()).toBe(0);
+    expect(result.limits?.join(" ")).toContain("AUTHORITY_REFUSED_BEFORE_PROVIDER");
+  });
+
+  it("does not call the provider when a restriction commits in the engagement window", async () => {
+    const { s, prep, authorized } = await authorizedAttempt("c-restriction-window");
+    continuityTestHooks.beforeProviderCall = async () => {
+      await db.transaction(async (tx) => {
+        await insertRestriction(tx, {
+          projectId: s.projectId,
+          targetKind: "CURSOR",
+          targetRef: "*",
+          originDecisionId: authorized.decisionId,
+        });
+      });
+    };
+    const result = await dispatchCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+    });
+    expect(readScriptedDispatchCount()).toBe(0);
+    expect(result.limits?.join(" ")).toContain("AUTHORITY_REFUSED_BEFORE_PROVIDER");
+  });
+
+  it("does not call the provider when the contract is no longer ready", async () => {
+    const { s, c, prep } = await authorizedAttempt("c-contract-window");
+    continuityTestHooks.beforeProviderCall = async () => {
+      await db.update(technicalContracts).set({ status: "DRAFT" }).where(eq(technicalContracts.id, c.contractId));
+    };
+    const result = await dispatchCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+    });
+    expect(readScriptedDispatchCount()).toBe(0);
+    expect(result.limits?.join(" ")).toContain("AUTHORITY_REFUSED_BEFORE_PROVIDER");
+  });
+
+  it("does not call the provider when the claim expires, is released, or changes generation", async () => {
+    for (const mutation of ["expired", "released", "generation"] as const) {
+      __resetScriptedCursorRunsForTests();
+      const { s, prep } = await authorizedAttempt(`c-claim-${mutation}`);
+      continuityTestHooks.beforeProviderCall = async () => {
+        const row = (await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1))[0]!;
+        const live = JSON.parse(row.resultJson || "{}") as { claim?: { leaseExpiresAt?: string; releasedAt?: string | null; generation?: number } };
+        if (!live.claim) throw new Error("claim missing");
+        if (mutation === "expired") live.claim.leaseExpiresAt = new Date(Date.now() - 1000).toISOString();
+        if (mutation === "released") live.claim.releasedAt = new Date().toISOString();
+        if (mutation === "generation") live.claim.generation = (live.claim.generation ?? 0) + 1;
+        await db.update(effectAttempts).set({ resultJson: JSON.stringify(live), updatedAt: new Date() }).where(eq(effectAttempts.id, prep.attemptId));
+      };
+      await dispatchCursorExecution({
+        pilotId: s.pilotId,
+        projectId: s.projectId,
+        attemptId: prep.attemptId,
+      });
+      expect(readScriptedDispatchCount()).toBe(0);
+      continuityTestHooks.beforeProviderCall = null;
+    }
+  });
+
+  it("does not send again when an acknowledgement was already possible", async () => {
+    const { s, prep } = await authorizedAttempt("c-lost-ack");
+    const row = (await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1))[0]!;
+    const live = JSON.parse(row.resultJson || "{}") as Record<string, unknown>;
+    await db.update(effectAttempts).set({
+      resultJson: JSON.stringify({ ...live, ackReceivedAt: "2026-11-30T16:57:03.541Z", providerInvokedAt: "2026-11-30T16:57:03.541Z" }),
+      updatedAt: new Date(),
+    }).where(eq(effectAttempts.id, prep.attemptId));
+    await dispatchCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+    });
+    expect(readScriptedDispatchCount()).toBe(0);
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts b/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
index f467514d..75352a44 100644
--- a/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
@@ -1,6 +1,7 @@
 import { describe, expect, it } from "vitest";
 import { createHash } from "node:crypto";
 import { followupCollects, mandateRestrictionLine, mandateRestrictionsFromContract, observedDuration, projectFollowupEvents, projectRealizationFollowup, realizationDuration, terminalBound } from "@/components/figma/realization-followup";
+import { referenceRestitutions, referenceSource } from "@/components/figma/visual-reference-fixtures";
 import { validateSdkReportText, readHandoffIdentity } from "@/domains/execution/restitution-format";
 import { VALID_SDK_REPORT_EXAMPLE } from "@/domains/execution/restitution-format";
[blank-context] 851
@@ -178,3 +179,26 @@ describe("restitution reserves", () => {
     expect(Buffer.byteLength(original, "utf8")).not.toBe(original.length);
   });
 });
+
+describe("reference fixtures follow the simulated state", () => {
+  const states = ["12.06a", "12.06b", "12.06c", "12.06d", "12.07c", "12.17", "12.18", "12.19", "12.20"];
+
+  it("gives each state restitutions that match its situation", () => {
+    for (const state of states) {
+      const source = referenceSource(state);
+      const rows = referenceRestitutions(state);
+      const view = projectRealizationFollowup(source);
+      const consultable = rows.filter((item) => item.consultable).map((item) => item.key);
+      if (view.kind === "launch" || view.kind === "running" || view.kind === "blocked" || view.kind === "stop_requested" || view.kind === "confirm") {
+        expect(consultable).toEqual([]);
+        expect(rows.every((item) => item.currentAccess === "not_collected")).toBe(true);
+      }
+      if (view.kind === "finished_available") {
+        expect(consultable).toEqual(["report", "handoff", "productions"]);
+      }
+      if (view.kind === "finished_partial" || view.kind === "stopped" || view.kind === "failed") {
+        expect(consultable).toEqual(["report"]);
+      }
+    }
+  });
+});
```

Instruction ChatGPT : lire ce handoff, le candidat local et le diff depuis cb21d993. Examiner CR-C5-05, les verrous, les preuves PostgreSQL et les neuf états. Distinguer les preuves rapportées des preuves consultées. Produire une synthèse en sept points. Appliquer les verdicts d'incomplétude SFIA. Le produit n'est pas publié.
