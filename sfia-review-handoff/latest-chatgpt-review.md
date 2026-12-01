# Review Pack FULL — convergence visuelle par calque

Date : 2026-12-01
GO : Morris explicite, transposition par calque, overlay et pixel diff
Cycle : 8
Profil : Critical
Niveau : FULL
Mono-cycle : oui

Verdict graphique :

FIGMA TO RUNTIME PARTIAL — DELIVERY REQUIRED

Périmètre aligné : panneaux 607/733, activité haute de 191 px, troisième restitution visible, groupes d'état larges de 163 px.

Verdict technique :

REALIZATION UX CONVERGENCE VERIFIED — READY FOR MORRIS DEV REVIEW WITH DOCUMENTED RESERVES

Verdict utilisateur :

MORRIS DEV VISUAL REVIEW PENDING

## Git Truth

HEAD initial 9d1bfe4cdfa7d7bff9d6670bf750b26376705fd1
Tree initial 12f175a977ddfd4e150d021aaf056bf77bad5a17
HEAD final fc9867dd0e9d813f35683d4fe940fe6238be9ce3
Tree final a978063abc45e517c225cfb337affdd6685076be
origin/main 997897fd7cf914771e7d08e8030dc7123fab7d25
Documentaire 9c93abc916c8db191d3127c8279bc0575ca99711
Handoff initial e90b180b2a941c56d8c6b814e6bc579333a808ed
Blob initial bcd762b80695a4408a01d59c0826815a41877e98
Distant produit vérifié égal au HEAD final.
Commits : 3711176b fix(next): complete overlay-verified realization UI ; fc9867dd fix(next): pin restitution status to a shared column.

## Sources lues

Méthode Figma et protocole de fidélité déjà extraits au cycle précédent ont été réappliqués. Les PNG natifs 1680×970 ont été relus. Conception §5.15 conserve les frames. Le handoff e90b180b a été la base. SEF, roadmap et décisions n'ont pas été relus intégralement : réserve documentaire, aucun texte de gouvernance modifié.

## Outillage

Pillow 11.3.0 local. Pas de pixelmatch produit, pas de nouvelle dépendance. Capture CDP Page.captureScreenshot à 1680×970, DPR 1. Superposition alpha 50 %. Pixel diff : canal absolu supérieur à 18, surligné en rouge. Script local sous .tmp-sfia-review, non runtime.

Gate A : FIGMA CONTRACT READY pour les trois PNG natifs et l'outillage. Oracle de texte strictement identique : indisponible sans route de démonstration, interdite. Le harness /dev/ml5-page12-visual ne rend pas RealizationFollowup. Comparaison pixel globale donc non interprétable comme fidélité de contenu.

## Mesures

Avant : activité à hauteur variable. Après, sur le build final :

- Activité : 191 × 685, scroll interne vrai, x933 y351.
- Panneaux : 607 et 733, hauteur 718.
- Troisième restitution visible dans le panneau.
- Trois groupes d'état : largeur 163. Origines x 1081, 1071, 1070. Écart résiduel 11 px sur le premier groupe.
- Rapport : h1 Rapport de réalisation Cursor, lecteur 448 px, aucune balise code littérale.
- Registre : trois lignes et carte Publication autorisée.

## Pixel diff global, seuil 18

Ces pourcentages mélangent le chrome, les textes fictifs Figma et les textes Chantiers360. Ils ne sont pas un score de conformité.

- 12.17 avant 8,7831 % ; après 8,8206 %.
- 12.04e avant 9,3139 % ; après 9,3802 %.
- 12.21 avant 10,2723 % ; après 10,0342 %.

## VIS-01 à VIS-15

- VIS-01 : activité 191 px, scroll interne. Corrigé et mesuré.
- VIS-02 : colonne 163 px. Largeur exacte. Origine du premier groupe encore à 11 px.
- VIS-03 : troisième restitution visible sans défilement du panneau. Mesuré.
- VIS-04 : commandes dans fig-followup-dock, hors du journal. Mesuré à y886, hauteur 40.
- VIS-05 : registre en identification, situation, restitutions, publication.
- VIS-06 : carte Publication autorisée distincte, mandat et publication observée séparés.
- VIS-07 : kicker intervention / contrat court / version / tentative courte. Valeur intégrale dans la traçabilité.
- VIS-08 : mandat hiérarchisé, titre de contrat non répété dans la carte.
- VIS-09 : pied de page réduit au compte. Le rappel métier conserve l'avertissement de conformité une fois.
- VIS-10 : vert seulement pour l'état ready, ambre pour partiel, gris pour absent.
- VIS-11 : marges Markdown bornées à .fig-followup-reader .safe-md.
- VIS-12 : le lecteur du rapport est la zone flexible. Original non modifié.
- VIS-13 : rapport, handoff et productions partagent la pile et le retour.
- VIS-14 : les consultations restent des liens discrets. Le violet est réservé à l'action contextuelle.
- VIS-15 : hauteur min(718px, 100dvh - 250px). Sous 860 px de haut, l'activité passe à 140 px. 1680×1200 et 1280×900 non recapturés.

## UX, CV, CR-UX, CR-C5

UX-01 à UX-09 et CV-01 à CV-10 restent ceux du candidat 9d1bfe4c, avec la composition interne corrigée. Les deux Oui n'ont pas été recliqués. La consultation Git d'une production n'a pas été cliquée. Une lecture tardive est ignorée si la tentative change : jeton local productionReadToken. CR-C5-01 à CR-C5-04 non rouverts. CR-C5-05 : le verrou de claim reste le point de linéarisation du jeton, de la génération, du bail et de STOP. L'autorisation, le contrat, la révocation et l'obsolescence restent contrôlés plus tôt. Aucun nouveau moteur. Cette réserve bloque une préparation RECETTE, pas la revue DEV.

## Tests

realization-followup.test.ts : 1 fichier, 7 tests, passed. next build final réussi. TypeScript : aucun nouveau diagnostic signalé par le build. PostgreSQL non rejoué : les services d'autorité et de collecte n'ont pas été modifiés. CI NOT RUN — BY MANDATE.

## Archive

Chemin local : .tmp-sfia-review/visual-comparison.zip
Taille : 4 271 008 octets
SHA-256 : 1a81678804b890c014b14261bcdf99d0161f6f50eeae2e58d3be826220e2a45f
Non publiée sur Git. Non consultable par ChatGPT tant que Morris ne la transmet pas.
SHA produit : fc9867dd0e9d813f35683d4fe940fe6238be9ce3
BUILD_ID : wiiWwK3djYJmq_dkx4XgO

## Publication et runtime

URL http://127.0.0.1:3100
PID 21375
Mode cursor=LIVE github=REAL lane=DEV
Schéma 031
RECETTE PID 68594, source 61976b98be2dfdfb92e9639e2fb10c51caa3276f, port 3200, inchangée.
Chantiers360 : tentative unique, rapport 4697 octets, empreinte 261571ec9439590f22d4e35558ef660033cae5dcc099ffa99d435063aa0f508c, non relancée.

## Diff

Base 9d1bfe4cdfa7d7bff9d6670bf750b26376705fd1
Cible fc9867dd0e9d813f35683d4fe940fe6238be9ce3
SHA-256 brut 37a5629b8edbd8ebd9a409469fb4642b1bd5bd38930ee6d2545b4756142973bb
Lignes 400
git diff --check OK

~~~~~DIFF
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index 945692e0..c9959067 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1,3 +1,7 @@
+
+## Calque visuel — 1er décembre 2026
+
+La lecture d'une production est annulée si la tentative ou le projet change avant la réponse. Le verrou de claim reste le point de linéarisation du jeton, de la génération, du bail et de STOP. L'autorisation et le contrat restent contrôlés plus tôt dans le dispatch.
 # SFIA Studio Next — Pré-analyse des écarts : cognition transverse de Nora et réalisation Cursor

 > **Finalisation UX — 29 novembre 2026.** L'arborescence présente l'intervention, le contrat logique et la version. Une préparation dont la qualification a changé passe à `REQUIRES_REQUALIFICATION` sans décision humaine, puis une nouvelle préparation est possible. Les libellés du parcours sont métier. Les enums et les empreintes ne changent pas.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 33b08c24..fdc09024 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -1,3 +1,7 @@
+
+## Calque visuel — 1er décembre 2026
+
+La composition interne suit les hauteurs et grilles natives de 12.17, 12.04e et 12.21. Cette expérimentation n'adopte pas un nouveau protocole de fidélité.
 # SFIA Studio Next — Préparation cognitive transverse de Nora et réalisation technique gouvernée

 > **Régularisation finale du 29 novembre 2026.** Une confirmation ancienne ne requalifie pas une révision plus récente. Le mandat inspecté est relu après la réservation et avant l'appel. Une nouvelle mission ne reprend pas l'intervention existante.
diff --git a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
index 41e0783a..2f09dcf9 100644
--- a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
+++ b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
@@ -1,3 +1,7 @@
+
+## 20. Calque visuel
+
+VIS-01 à VIS-15 sont traités sur la surface existante. La comparaison pixel porte sur des contenus réels, distincts des textes fictifs des maquettes. La revue Morris reste ouverte.
 # SFIA Studio Next — Contrat d'acceptation intégré : cognition et réalisation gouvernée

 > **Document de construction candidat approuvé pour publication documentaire par Morris le 23/11/2026 — NON NORMATIF / NOT MERGED / NOT ADOPTED.** Il assemble des oracles de qualification, sans créer de nouvelles règles R2, d'autorités ni de gates autonomes. Une réception ML5 exige une décision Morris distincte.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 83a5a39a..9a52448a 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-12-01-ML5-REALIZATION-OVERLAY
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV only — convergence visuelle par calque
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `9d1bfe4cdfa7d7bff9d6670bf750b26376705fd1`
+- **commit**: `fix(next): complete overlay-verified realization UI` — SHA exact consigné dans le Review Pack
+- **schema_revision**: inchangé, `031`. Aucune migration. SDK 1.4.2 inchangé.
+- **runtime**: DEV `127.0.0.1:3100`. RECETTE inchangée.
+- **scope**: activité bornée à 191 px avec scroll interne, restitutions alignées, commandes hors du flux défilant, couleurs d'état, registre en quatre blocs, lecture Markdown bornée au rapport.
+- **reserves**: Pixel Diff entre maquette fictive et données réelles. Revue Morris ouverte. CR-C5-05 hors verrou de claim non restructuré. Lot 2 non clos.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-01-ML5-REALIZATION-FIGMA-TRANSPOSITION

 - **date_local**: 2026-12-01 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 77f328a1..a64028b2 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -1,3 +1,7 @@
+
+## Calque visuel — 1er décembre 2026
+
+Le conteneur d'activité est fixé à 191 px et défile en interne. Les trois restitutions partagent une colonne d'état. Les commandes restent dans une zone distincte. Le vert n'est plus appliqué à tous les états. Le lot 2 n'est pas clos.
 # ML5 as-built — Cursor realization (2026-11-23)

 | Champ | Valeur |
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 35b5ff6e..8f951345 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -1,3 +1,4 @@
+| 2026-12-01 | Calque visuel 12.17 / 12.04e / 12.21 | Overlay et Pixel Diff locaux | Revue Morris ouverte |
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement

 > **Régularisation finale du 29 novembre 2026.** La confirmation opposable désigne le contrat exact et la révision qui l'a produite. Le contrôle après claim relit cette qualification. Une mission indépendante reçoit une intervention nouvelle. NO RELEASE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 347f2f06..4c7691d1 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -239,6 +239,7 @@ export function CursorRealizationSurface(props: {
   const [followPanel, setFollowPanel] = useState<"activity" | "report" | "handoff" | "productions">("activity");
   const [productionReading, setProductionReading] = useState<string | null>(null);
   const dismissedFollowupRef = useRef<string | null>(null);
+  const productionReadToken = useRef(0);
   const [contractOpen, setContractOpen] = useState<Record<string, boolean>>({});
   const [interventionOpen, setInterventionOpen] = useState<Record<string, boolean>>({});
   const [versionOpen, setVersionOpen] = useState<Record<string, boolean>>({});
@@ -894,6 +895,17 @@ export function CursorRealizationSurface(props: {
   const followedAttempt = followedAttemptId
     ? attempts.find((attempt) => attempt.attemptId === followedAttemptId) ?? null
     : null;
+  const focusContract = focusAttempt
+    ? contracts.find((item) => item.id === focusAttempt.plan.contractId) ?? null
+    : null;
+  const focusIntervention = focusContract?.interventionId
+    ? interventionTitle.get(focusContract.interventionId) ?? null
+    : null;
+
+  useEffect(() => {
+    productionReadToken.current += 1;
+    setProductionReading(null);
+  }, [followedAttemptId, props.projectId]);

   useEffect(() => {
     const id = followupAttemptId;
@@ -1050,18 +1062,24 @@ export function CursorRealizationSurface(props: {
           onPanel={setFollowPanel}
           onReadProduction={(item: FollowupProduction) => {
             void (async () => {
-              if (!item.commitSha) return;
+              if (!item.commitSha || item.currentAccess !== "authorized") return;
+              const token = productionReadToken.current + 1;
+              productionReadToken.current = token;
+              const attemptId = followedAttempt.attemptId;
+              const projectId = props.projectId;
               setProductionReading("Lecture du fichier au commit immuable.");
-              const linksResponse = await fetch(`/api/projects/${props.projectId}/git/links`);
+              const linksResponse = await fetch(`/api/projects/${projectId}/git/links`);
               const linksBody = await linksResponse.json().catch(() => ({})) as { links?: Array<{ repositoryId?: string; fullName?: string }> };
+              if (productionReadToken.current !== token) return;
               const link = (linksBody.links ?? []).find((candidate) => candidate.fullName === repository);
               if (!linksResponse.ok || !link?.repositoryId) {
                 setProductionReading(`Référence conservée : ${item.path} @ ${item.commitSha}. Aucun dépôt lié ne permet la lecture.`);
                 return;
               }
               const query = new URLSearchParams({ repositoryId: link.repositoryId, path: item.path, ref: item.commitSha });
-              const fileResponse = await fetch(`/api/projects/${props.projectId}/git/file?${query.toString()}`);
-              const fileBody = await fileResponse.json().catch(() => ({})) as { content?: string; message?: string };
+              const fileResponse = await fetch(`/api/projects/${projectId}/git/file?${query.toString()}`);
+              const fileBody = await fileResponse.json().catch(() => ({})) as { content?: string };
+              if (productionReadToken.current !== token || followedAttemptId !== attemptId) return;
               setProductionReading(fileResponse.ok && fileBody.content ? fileBody.content : `Lecture refusée pour ${item.path} @ ${item.commitSha}.`);
             })();
           }}
@@ -1702,7 +1720,7 @@ export function CursorRealizationSurface(props: {
               </>
             ) : focusAttempt ? (
               <>
-                <p className="fig-followup-kicker">Version {focusAttempt.plan.contractVersion}</p>
+                <p className="fig-followup-kicker">{focusIntervention ?? "Intervention"} / {focusAttempt.plan.contractKey.slice(0, 12)} / Version {focusAttempt.plan.contractVersion} / {focusAttempt.attemptId.slice(0, 12)}</p>
                 <h3 className="fig-followup-mission">
                   {contracts.find((item) => item.id === focusAttempt.plan.contractId)?.body.title ?? focusAttempt.plan.contractKey}
                 </h3>
@@ -1804,35 +1822,24 @@ export function CursorRealizationSurface(props: {
                         Reprendre la réalisation
                       </button>
                     ) : null}
-                    <ul className="fig-followup-files">
+                    <ul className="fig-followup-restitutions">
                       <li data-testid="restitution-sdk">
-                        Rapport SDK · {restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.sdk.availability)}
-                        {restitutionAccessLabel(focusAttempt.live.tripleRestitution?.sdk.currentAccess) ? ` · ${restitutionAccessLabel(focusAttempt.live.tripleRestitution?.sdk.currentAccess)}` : ""}
+                        <span className="fig-followup-restitution-copy"><strong>Rapport SDK</strong><span>Synthèse originale</span></span>
+                        <span className="fig-followup-restitution-access"><span data-tone={focusAttempt.live.tripleRestitution?.sdk.availability === "received" ? "ready" : "partial"}>{restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.sdk.availability)}</span></span>
                       </li>
                       <li data-testid="restitution-handoff">
-                        Review Handoff Git · {restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.handoff.availability)}
-                        {focusAttempt.live.tripleRestitution?.handoff.commitSha
-                          ? ` · ${focusAttempt.live.tripleRestitution.handoff.commitSha.slice(0, 12)}`
-                          : ""}
-                        {restitutionAccessLabel(focusAttempt.live.tripleRestitution?.handoff.currentAccess) ? ` · ${restitutionAccessLabel(focusAttempt.live.tripleRestitution?.handoff.currentAccess)}` : ""}
+                        <span className="fig-followup-restitution-copy"><strong>Review Handoff Git</strong><span>{focusAttempt.live.tripleRestitution?.handoff.commitSha?.slice(0, 12) ?? "Référence non établie"}</span></span>
+                        <span className="fig-followup-restitution-access"><span data-tone={focusAttempt.live.tripleRestitution?.handoff.currentAccess === "authorized" ? "ready" : "missing"}>{restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.handoff.availability)}</span></span>
                       </li>
                       <li data-testid="restitution-productions">
-                        Productions Git · {restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.productions.availability)}
-                        {focusAttempt.live.tripleRestitution?.productions.commitSha
-                          ? ` · ${focusAttempt.live.tripleRestitution.productions.commitSha.slice(0, 12)}`
-                          : ""}
-                        {restitutionAccessLabel(focusAttempt.live.tripleRestitution?.productions.currentAccess) ? ` · ${restitutionAccessLabel(focusAttempt.live.tripleRestitution?.productions.currentAccess)}` : ""}
+                        <span className="fig-followup-restitution-copy"><strong>Productions Git</strong><span>{focusAttempt.live.tripleRestitution?.productions.commitSha?.slice(0, 12) ?? "Référence non observée"}</span></span>
+                        <span className="fig-followup-restitution-access"><span data-tone={focusAttempt.live.tripleRestitution?.productions.currentAccess === "authorized" ? "ready" : "missing"}>{restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.productions.availability)}</span></span>
                       </li>
                     </ul>
-                    <section className="fig-followup-card">
+                    <section className="fig-followup-card" data-testid="authorized-publication">
                       <h4>Publication autorisée</h4>
-                      <p>
-                        {contracts.find((item) => item.id === focusAttempt.plan.contractId)?.body.gitScope?.repositoryFullName ?? "Dépôt non établi"}
-                        {" · "}
-                        {contracts.find((item) => item.id === focusAttempt.plan.contractId)?.body.gitScope?.workBranch ?? "branche non établie"}
-                        {" · base "}
-                        {contracts.find((item) => item.id === focusAttempt.plan.contractId)?.body.gitScope?.baseSha?.slice(0, 12) ?? "non établie"}
-                      </p>
+                      <p>Mandat · {focusContract?.body.gitScope?.repositoryFullName ?? "dépôt non établi"} · {focusContract?.body.gitScope?.workBranch ?? "branche non établie"} · base {focusContract?.body.gitScope?.baseSha?.slice(0, 12) ?? "non établie"}</p>
+                      <p className="fig-followup-meta">Publication observée · {focusAttempt.live.tripleRestitution?.productions.commitSha?.slice(0, 12) ?? "non observée"}</p>
                     </section>
                     <button
                       type="button"
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index 597fcbfe..5503d87b 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -79,6 +79,13 @@ function accessLabel(item: FollowupRestitution): string {
   return item.availability;
 }

+function statusTone(item: FollowupRestitution): "ready" | "partial" | "missing" {
+  if (item.currentAccess === "inaccessible" || item.currentAccess === "unidentified" || item.currentAccess === "not_collected") return "missing";
+  if (["non reçu", "inaccessible", "rejeté", "non observé"].includes(item.availability)) return "missing";
+  if (["format incomplet", "publication déclarée", "collecte en cours", "attendu", "incohérent"].includes(item.availability)) return "partial";
+  return "ready";
+}
+
 function shortRef(value: string | null, empty: string): string {
   if (!value) return empty;
   return value.length > 12 ? value.slice(0, 12) : value;
@@ -100,7 +107,7 @@ export function RealizationFollowup(props: Props) {
     <section className="fig-followup-screen" data-testid="realization-followup" data-followup-kind={view.kind}>
       <div className="fig-followup">
         <article className="fig-followup-panel" data-testid="followup-identity">
-          <p className="fig-followup-kicker">Version {props.contractVersion}</p>
+          <p className="fig-followup-kicker">{props.interventionTitle ?? "Intervention"} / {shortRef(props.contractKey, "contrat")} / Version {props.contractVersion} / {shortRef(props.technical.attemptId, "tentative")}</p>
           <h3 className="fig-followup-mission">{props.contractTitle}</h3>
           <p className="fig-followup-badge-row">
             <span className="fig-followup-badge" data-tone={view.tone} data-testid="followup-badge">{view.badge}</span>
@@ -121,14 +128,15 @@ export function RealizationFollowup(props: Props) {
           </section>
           <p className="fig-followup-kicker">Mandat et corrélation</p>
           <section className="fig-followup-card">
-            <p className="fig-followup-mandate-title">{props.projectName}{props.interventionTitle ? `  /  ${props.interventionTitle}` : ""}</p>
-            <p>{props.contractTitle} · version {props.contractVersion}</p>
-            <p className="fig-followup-meta">{repositoryLine} · {props.branch ?? "branche non établie"} · base {shortRef(props.baseSha, "non établie")}</p>
+            <p className="fig-followup-mandate-title">{props.projectName}</p>
+            <p>Version {props.contractVersion} · tentative {shortRef(props.technical.attemptId, "non établie")}</p>
+            <p className="fig-followup-meta">{repositoryLine}</p>
+            <p className="fig-followup-meta">{props.branch ?? "branche non établie"} · base {shortRef(props.baseSha, "non établie")}</p>
             <p className="fig-followup-limit">{props.source.limits?.length ? "Restrictions enregistrées, détail dans la traçabilité" : "Limites de publication non établies"}</p>
           </section>
           <section className="fig-followup-card" data-testid="followup-reminder">
             <h4>À retenir</h4>
-            <p>{view.reminder}{props.interpretation ? ` ${props.interpretation}.` : ""}</p>
+            <p>{view.reminder}</p>
           </section>
           <div className="fig-followup-actions">
             <button type="button" className="fig-followup-button" onClick={props.onContract}>Voir le contrat</button>
@@ -136,10 +144,10 @@ export function RealizationFollowup(props: Props) {
           </div>
           <button type="button" className="fig-followup-quiet" data-testid="followup-back-registry" onClick={props.onRegistry}>Retour au registre</button>
         </article>
-        <article className="fig-followup-panel">
+        <article className="fig-followup-panel is-split">
           {props.panel === "report" ? (
-            <div data-testid="followup-report">
-              <p className="fig-followup-kicker">Rapport SDK · {props.contractKey} · version {props.contractVersion}</p>
+            <div className="fig-followup-stack" data-testid="followup-report">
+              <p className="fig-followup-kicker">Rapport SDK / {shortRef(props.contractKey, "contrat")} / Version {props.contractVersion}</p>
               <h3 className="fig-followup-mission">Rapport original</h3>
               <p className="fig-followup-observed">
                 {props.reportReceivedAt ? `Reçu à ${formatFollowupTime(props.reportReceivedAt)}` : "Date de réception non établie"}
@@ -160,7 +168,7 @@ export function RealizationFollowup(props: Props) {
             </div>
           ) : null}
           {props.panel === "handoff" ? (
-            <div data-testid="followup-handoff">
+            <div className="fig-followup-stack" data-testid="followup-handoff">
               <p className="fig-followup-kicker">Review Handoff · commit immuable</p>
               <h3 className="fig-followup-mission">Review Handoff</h3>
               <p className="fig-followup-meta">Commit {props.handoffSha ?? "non établi"}</p>
@@ -171,7 +179,7 @@ export function RealizationFollowup(props: Props) {
             </div>
           ) : null}
           {props.panel === "productions" ? (
-            <div data-testid="followup-productions">
+            <div className="fig-followup-stack" data-testid="followup-productions">
               <p className="fig-followup-kicker">Productions · commit immuable</p>
               <h3 className="fig-followup-mission">Productions Git</h3>
               <p className="fig-followup-meta">Référence de travail {props.workSha ?? "non observée"}</p>
@@ -204,7 +212,7 @@ export function RealizationFollowup(props: Props) {
             </div>
           ) : null}
           {props.panel === "activity" ? (
-            <div>
+            <div className="fig-followup-stack">
               <p className="fig-followup-kicker">Tentative / observations Cursor</p>
               <h3 className="fig-followup-mission">Activité de la réalisation</h3>
               <p className="fig-followup-meta">Derniers événements significatifs · provenance explicite</p>
@@ -227,7 +235,7 @@ export function RealizationFollowup(props: Props) {
                       <span>{item.description}</span>
                     </span>
                     <span className="fig-followup-restitution-access">
-                      <span data-testid={`followup-restitution-${item.key}`}>{accessLabel(item)}</span>
+                      <span data-testid={`followup-restitution-${item.key}`} data-tone={statusTone(item)}>{accessLabel(item)}</span>
                       <button
                         type="button"
                         className="fig-followup-quiet"
@@ -240,6 +248,7 @@ export function RealizationFollowup(props: Props) {
                   </li>
                 ))}
               </ul>
+              <div className="fig-followup-dock">
               <div className="fig-followup-trace-row">
                 <details data-testid="followup-trace">
                   <summary>Traçabilité technique</summary>
@@ -274,7 +283,8 @@ export function RealizationFollowup(props: Props) {
                 <button type="button" className="fig-followup-button" data-testid="followup-action-refresh" disabled={props.busy} onClick={() => props.onAction("refresh")}>Actualiser la collecte</button>
                 <button type="button" className="fig-followup-button" data-testid="followup-results" onClick={props.onResults}>Voir les résultats</button>
               </div>
-              <p className="fig-followup-observed">{view.availableCount}/3 disponibles. La conformité reste à qualifier.</p>
+              <p className="fig-followup-observed">{view.availableCount}/3 disponibles.</p>
+              </div>
             </div>
           ) : null}
         </article>
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 0103d033..bf27cc51 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -7539,6 +7539,19 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   border-radius: 10px;
   background: #151d2c;
 }
+.fig-followup-panel.is-split {
+  display: flex;
+  flex-direction: column;
+  overflow: hidden;
+}
+.fig-followup-stack {
+  display: flex;
+  flex-direction: column;
+  min-height: 0;
+  height: 100%;
+}
+.fig-followup-dock { flex: 0 0 auto; }
+.fig-followup-dock .fig-followup-raw { max-height: 120px; overflow: auto; }
 .fig-followup-kicker {
   margin: 18px 0 0;
   color: #7477ed;
@@ -7588,8 +7601,11 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
 .fig-followup-observed { margin: 12px 0 0; color: #6cdbba; font-size: 11px; font-weight: 500; }
 .fig-followup-limit { margin: 8px 0 0; color: #e6ba76; font-size: 11px; }
 .fig-followup-activity {
+  flex: 0 0 191px;
+  height: 191px;
   margin-top: 12px;
   padding: 4px 13px;
+  overflow: auto;
   border: 1px solid #2b3850;
   border-radius: 8px;
   background: #1b2639;
@@ -7616,11 +7632,20 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   padding: 9px 0 0;
   border-top: 1px solid #2b3850;
 }
+.fig-followup-restitution-access {
+  width: 163px;
+  min-width: 0;
+  justify-self: end;
+  align-items: flex-end;
+}
 .fig-followup-restitution-copy,
 .fig-followup-restitution-access { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
 .fig-followup-restitution-copy strong { color: #f3f5ff; font-size: 14px; font-weight: 600; }
 .fig-followup-restitution-copy span { color: #a3b0c7; font-size: 12px; }
-.fig-followup-restitution-access > span { color: #6cdbba; font-size: 12px; font-weight: 600; text-align: right; }
+.fig-followup-restitution-access > span { color: #a3b0c7; font-size: 12px; font-weight: 600; text-align: right; }
+.fig-followup-restitution-access > span[data-tone="ready"] { color: #6cdbba; }
+.fig-followup-restitution-access > span[data-tone="partial"] { color: #e6ba76; }
+.fig-followup-restitution-access > span[data-tone="missing"] { color: #7787a4; }
 .fig-followup-quiet {
   border: 0;
   background: transparent;
@@ -7658,7 +7683,9 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   overflow-wrap: anywhere;
 }
 .fig-followup-reader {
-  max-height: min(52vh, 520px);
+  flex: 1 1 auto;
+  min-height: 0;
+  max-height: none;
   overflow: auto;
   margin-top: 12px;
   padding: 14px;
@@ -7666,6 +7693,12 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   border-radius: 8px;
   background: #1b2639;
 }
+.fig-followup-reader .safe-md p,
+.fig-followup-reader .safe-md li { margin: 4px 0; }
+.fig-followup-reader .safe-md h1,
+.fig-followup-reader .safe-md h2,
+.fig-followup-reader .safe-md h3 { margin: 10px 0 4px; }
+.fig-followup-reader .safe-md table { margin: 6px 0; }
 .fig-followup-reader table { display: block; overflow-x: auto; }
 .fig-followup-badge {
   display: inline-flex;
@@ -7685,6 +7718,10 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
 .fig-followup-files li { display: grid; gap: 2px; padding: 8px 0; border-top: 1px solid #2b3850; }
 @media (max-width: 1100px) {
   .fig-followup { grid-template-columns: 1fr; height: auto; }
+  .fig-followup-panel.is-split { overflow: auto; }
+}
+@media (max-height: 860px) {
+  .fig-followup-activity { flex-basis: 140px; height: 140px; }
 }

 .fig-cursor-realization {
~~~~~

Carte de restauration, ligne relative, nombre, caractères :

11 1 ' '
23 1 ' '
35 1 ' '
56 1 ' '
68 1 ' '
77 1 ' '
106 1 ' '
200 1 ' '
399 1 ' '

Empreinte restaurée vérifiée : 37a5629b8edbd8ebd9a409469fb4642b1bd5bd38930ee6d2545b4756142973bb

## Verdict

FIGMA TO RUNTIME PARTIAL — DELIVERY REQUIRED

REALIZATION UX CONVERGENCE VERIFIED — READY FOR MORRIS DEV REVIEW WITH DOCUMENTED RESERVES

MORRIS DEV VISUAL REVIEW PENDING

LOT 2 IN PROGRESS. NO RELEASE. NOT ADOPTED. STOP avant le lot 3.
