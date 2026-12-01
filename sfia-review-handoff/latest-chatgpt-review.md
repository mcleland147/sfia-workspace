# Review Pack FULL — C4 finalisation corrective

Cycle : 8 — Delivery / implémentation. Profil Critical. Typologie INC.
Delivery : DELIV-2026-12-02-ML5-L3-C4-FINAL-CORRECTION.
GO Morris du 2 décembre 2026 : corriger C4-R01, C4-R02 et C4-R03, publier le candidat et le handoff.
Dépôt : mcleland147/sfia-workspace. Périmètre : projects/sfia-studio-next/.
Branche produit : sfia/next-ml5-integrated-delivery-20261123.
HEAD initial : c1be74692d3056d666984875edc70210cf8f5acb.
HEAD publié : d265611b19508401df2f53b9808bb6dc04ba4c82.
Parent : c1be74692d3056d666984875edc70210cf8f5acb.
Tree : 1e153f3e0d07b4437e1fa74943e1810a6e3fa68a.
Arbre web : d962f889d8c24a5df30264f94345d75241edc832.
origin/main et merge-base : 997897fd7cf914771e7d08e8030dc7123fab7d25.
Push : fast-forward c1be7469..d265611b. Aucune PR, aucun merge, aucune écriture main.
Classe : NO RELEASE. Version : 0.0.0-dev. Schéma : 031.

## Sources réellement lues

- Conception v0.20, blob 08b04bc8f9205f2e626d6b3305a26c0c60522d20, ref 7cd807f7 : §6.7, §6.8, §7.7 et §9.2.4. Impact : trois restitutions au commit exact, registre par intervention, pas de second lecteur, pas de C5.
- Suivi, blob 3f7cc6f3aeb93e8b08ebb4c50232062247b5bde6 : §§8.2 à 8.4. Impact : préserver les acquis C1 à C4 et ne pas requalifier les quatre échecs historiques.
- Méthode v1.2, blob a983889f. Extraction native ciblée du registre, deux oracles, pas de campagne F2 globale. Le texte intégral avait été lu au cycle précédent sur ce blob.
- Fichier Figma itgvCulInEnFY6DvgIegvP, page 1209:2, frame 1601:2234. Mesures API du registre, sans modification des masters.
- Code du candidat c1be7469 : lecteur readHeldProduction, PieceConsultations, derived-consultation, service conversationnel, tokens du registre.

## Causes

C4-R01. Le résultat de lecture était une chaîne partagée. L'identifiant de tentative reçu n'entrait pas dans le contrôle d'affichage. PieceConsultations montrait cette chaîne sans revérifier le droit du fichier.

C4-R02. La reprise d'une réponse antérieure lisait seulement realizationSelection. Les mobilizedAttemptIds déjà enregistrés étaient ignorés. Le test unitaire décrivait cette perte comme le comportement attendu.

C4-R03. .fig-results-bilans-ul déclarait un padding, mais .fig-cursor-realization ul, plus spécifique, le remettait à 0. Le padding calculé avant correction était 0px. La carte commençait à la même abscisse que l'intervention, au niveau du chevron.

## Corrections et appelants

C4-R01. Propriétaire : CursorRealizationSurface.tsx, readHeldProduction. Appelants : RealizationBilan, PieceConsultations, et RealizationFollowup pour le suivi. Le résultat porte projet, tentative, dépôt, chemin, commit et statut. L'affichage passe par heldProductionVisible. Un changement de projet, de bilan ou de suivi incrémente le jeton et efface la lecture. Une réponse tardive dont le jeton ne correspond plus n'est pas affichée.

C4-R02. Propriétaires : derived-consultation.ts, attemptIdsIntroducedByStoredTurn, et conversation/service.ts. Appelant : le tour conversationnel, puis listMessages, le replay et le contexte. Une réponse visible dans la fenêtre transmet son rattachement direct et sa liste mobilisée. Une réponse déjà remplacée par le texte de retrait ne les transmet pas. Un tour sans le champ ne reçoit pas de filiation inventée.

C4-R03. Propriétaire : tokens.css, sélecteur .fig-cursor-realization ul.fig-results-bilans-ul. Appelant : le registre de CursorRealizationSurface. Le padding effectif est 38px, soit l'origine mesurée du nom après le chevron de 22px, le padding de summary de 8px et l'écart de 8px. La valeur native Figma du groupe enfant 1601:2255 est paddingLeft 14, mesurée depuis un cadre dont le texte commence par le chevron. L'appliquer seule laisserait la carte dans la colonne du chevron. Les cartes sœurs partagent l'abscisse du nom et la largeur restante.

## Preuves

Tests : derived-consultation-mobilized et studio-c3-finalization, 12 tests, code 0, durée 4,87 s, début 2026-12-01T23:41:07Z. provider_contacted NO. R02 : le tour d'origine sort de la fenêtre, le tour suivant conserve l'identifiant, la révocation masque la chaîne, une autre préparation reste visible, le stockage conserve le texte. tsc : 16 diagnostics, aucun dans les fichiers de ce diff.

Navigateur, build visuel El55w0bUG_Roe020mEZMT :

- Corps autorisé simulé : CORPS-VALIDATION au commit 9a7c2d1e4b80, tentative res-007, chemin horizon/app/validation.ts.
- Lecture tardive de ce fichier après sélection de horizon/app/second.ts : le corps affiché reste CORPS-SECOND.
- Changement de bilan : res-006 affiche CORPS-LEGACY au commit ab12cd34ef56. Aucun corps précédent n'est présent avant cette lecture.
- Dépôt non lié : « Référence conservée : horizon/app/validation.ts @ 9a7c2d1e4b80. Aucun dépôt lié ne permet la lecture. »
- Registre 1680×970 : padding 38px, carte x 343,39, titre x 343,39, delta 0, chevron x 313,39, carte sœur à la même abscisse.
- Registre 1280×900 : même delta 0, largeur de carte 226,30.
- Avant correction : padding calculé 0px, carte et intervention à la même abscisse 305,39.

DEV servi : http://127.0.0.1:3100, PID 21264, build DLs9abZnsJOcVhTkY-dAz, SHA d265611b. Chantiers360 en lecture seule : carte et titre à x 343, delta 0, dossier hauteur 718, marge 16. Empreinte 51 tentatives e59b59171ba373ad06121f4698482c6c. Incident efx_44455488-c152-43ea-899d-039f8e2bff7b AMBIGUOUS au 2026-12-01T17:07:54.958Z. RECETTE PID 68594, port 3200, non modifiée.

## Acceptation

| AC | Verdict | Réserve |
| --- | --- | --- |
| AC-R01 | BROWSER PROVEN | corps GitHub réel non ouvert ; le corps prouvé est simulé au SHA exact |
| AC-R02 | DETERMINISTIC PROVEN | Nora LIVE non appelée ; un tour historique sans le champ n'est pas reconstitué |
| AC-R03 | BROWSER PROVEN | le 14px Figma est l'inset depuis le glyphe ; le runtime aligne la carte sur le nom, delta 0 |
| AC-NR | BROWSER PROVEN | hauteur 718 et marge 16 conservées sur le DEV ; pas de campagne des sept compositions |
| AC-DEV | SOURCE VERIFIED et DEV SERVED VERIFIED | CI non exécutée par mandat |
| AC-RH | en attente de la vérification distante de ce pack | |

## Fake / Real

Applicable. Fournisseur simulé, Cursor SCRIPTED et GitHub fictif sur le harness, PostgreSQL isolé pour les tests. Frontières : Nora, Cursor SDK, GitHub. Le corps de fichier prouvé est une réponse simulée du lecteur existant, pas une lecture métier. DETERMINISTIC PROVEN n'est pas READY FOR REAL. Gate Morris REAL non donné.

## Réserves

Corps GitHub réel non ouvert. Nora LIVE non appelée. Tours historiques sans mobilizedAttemptIds non reconstitués. Pas de PNG Figma déposé : la référence native est la mesure API des nodes 1601:2246, 1601:2253, 1601:2255 et 1601:2256. Quatre échecs de ml5-c4-triple-restitution non requalifiés ; leurs fichiers ne sont pas dans le diff. CI NOT RUN — BY MANDATE.

## Rollback

Runtime précédent : blJO5cMXqVEPS3HLDeQkI, copie /Users/morris/Projects/sfia-dev-runtime-rollback-blJO5cMXqVEPS3HLDeQkI/. Rollbacks 8RD, 64Dkn et YYy conservés.

## Archive

/Users/morris/Projects/sfia-wt-next-ml5-20261123/.tmp-sfia-review/c4-final-correction/

- before-12.08.png : 0a8baf89a8b2c089fb66440325ed80e5f885921b8130b7106acfeb9fc8e4b091
- after-12.08.png : beae81af34a2ff0b5c19fd125b17624798de1b2d1802e4f3b7c817fed2ad2e53
- after-12.08-1280.png : 5fbdffcd3d30410401434f4581fc3263ac072e7c2e8ef04dfc52127677717f8f
- after-register-open.png : 0e6dae1573858f8064ae364122c43a63d99c49efaad39c27c845df3bcd0d11ef
- after-12.12-authorized.png : 6b7565bcc289478a8c6112ee6f3883a35150df5d543b7273d07eaf53da36659e
- after-12.12-content.png : a0265d15d2f17e8243c13249e3264f0b549ab078ca9f57b8cd2f9df751345490
- after-12.12-switched.png : a94916100f8cc6a1bf1c96b147330fc9f4f7f79ca713a52b4a4104be1786ec4a
- before-chantiers360.png : e8e7df15d1f117633f8a4e4099ffb0188d4e3ac1cedcecb11bc19ae764af7fac
- after-chantiers360.png : 678932858d4ac5c6a560f8ac0aeaa84157c0dd5bca72532c58a98f96f31e7f97

## Verdict

LOT 3 / C4 — FINAL CORRECTIVE DELIVERY READY FOR MORRIS REVIEW

L'acceptation reste à Morris. Aucun GO C5 ni R6.

## Diff exact depuis c1be7469

12 fichiers, 328 insertions, 53 suppressions. Les lignes de contexte vides sont écrites [blank-context].


```
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 8c8fa70e..d0341f85 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,17 @@
+## delivery_id: DELIV-2026-12-02-ML5-L3-C4-FINAL-CORRECTION
+
+- **date_local**: 2026-12-02 (Europe/Paris)
+- **lane**: DEV only — identité des lectures Git, dépendances transitives, indentation du registre
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `c1be74692d3056d666984875edc70210cf8f5acb`
+- **commit**: `fix(next): finalize realization evidence confidentiality and registry hierarchy`. Le SHA résultant est consigné dans le handoff.
+- **schema_revision**: inchangé, `031`. Aucune migration.
+- **scope**: une lecture de production reste attachée au projet, à la tentative, au dépôt, au chemin et au commit. Une réponse tardive ou un changement de bilan ne réaffiche pas le corps précédent. Une réponse qui a reçu une réponse déjà dépendante conserve ces identifiants, y compris après la sortie du tour d'origine de la fenêtre. Les cartes de bilan commencent au niveau du nom de l'intervention.
+- **preuves**: 12 tests, provider_contacted NO. Corps simulé `CORPS-VALIDATION` au commit `9a7c2d1e4b80`. Bilan suivant `res-006` au commit `ab12cd34ef56`. Carte alignée sur le titre, delta 0 CSS px. Build visuel `.next-e2e` `El55w0bUG_Roe020mEZMT`.
+- **reserves**: Nora LIVE non appelée. Corps GitHub réel non ouvert. Les tours historiques sans `mobilizedAttemptIds` ne reçoivent pas de filiation reconstruite. CI NOT RUN — BY MANDATE. NO RELEASE.
+- **rollback**: conserver le runtime `blJO5cMXqVEPS3HLDeQkI` avant remplacement. Rollbacks antérieurs inchangés.
+- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-01-ML5-L3-C4-WORKSPACE-ERGONOMICS
[blank-context]
 - **date_local**: 2026-12-01 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index a1d30322..43ce6dd5 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -1,4 +1,12 @@
[blank-context]
+## Consultation et registre — correction C4, 2 décembre 2026
+
+Une production lue appartient à une tentative, un dépôt, un chemin et un commit. Le corps n'est affiché que si cette identité est encore la consultation active et si le fichier reste autorisé. Changer de bilan, de tentative ou de projet invalide la lecture en cours. Une réponse réseau tardive est ignorée. Le même lecteur sert le suivi d'exécution et le bilan.
+
+Une réponse antérieure réellement présente dans la fenêtre du conducteur transmet son rattachement direct et les dépendances déjà enregistrées dans `mobilizedAttemptIds`. Le nouveau tour les conserve. Une réponse déjà masquée, dont le texte protégé n'est plus transmis, ne les réintroduit pas. Un tour ancien sans ce champ ne reçoit pas de filiation inventée. Une autre préparation du même projet, qui n'a pas reçu la source, reste visible. Le stockage n'est pas effacé.
+
+La règle générale des listes annule le padding du registre. Le sélecteur corrigé place les cartes au début du nom de l'intervention, après le chevron. Les cartes sœurs partagent cette origine et prennent la largeur restante. Le dépliage, la sélection et la hauteur utile ne sont pas repris.
+
 ## Espaces projet — ergonomie C4, 1er décembre 2026
[blank-context]
 Les panneaux de Résultats & preuves occupent la hauteur restante de l'espace, avec la marge basse de 16 CSS px déjà utilisée par Exécution. Un bandeau d'état réduit cette hauteur au lieu d'ajouter une seconde marge. Le registre reprend le dépliage par intervention : le bilan sélectionné ouvre son groupe, le repli ne change pas la sélection, et un dossier non disponible n'est pas listé. Depuis Livrables et Git, le rapport SDK, le handoff et les productions détenus s'ouvrent dans le bilan. Une production est lue au commit enregistré. Une pièce absente ou retirée n'a pas de lien. Un tour sans pièce jointe reste dépendant si son contexte contenait une réponse liée à une réalisation ou si un acquis sélectionné porte cette provenance. Le contenu est masqué à la consultation. Une autre conversation du projet, qui n'a pas reçu cette source, reste visible. Le stockage n'est pas effacé.
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index e9ea867b..39e1b28c 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -1,3 +1,4 @@
+| 2026-12-02 | Correction finale C4 | Identité de lecture Git, dépendance transitive conservée, cartes de bilan sous le nom de l'intervention | Revue Morris du delivery correctif |
 | 2026-12-01 | Ergonomie des espaces projet | Hauteur utile alignée sur l'exécution, registre dépliable, consultation des pièces détenues, dépendance indirecte masquée | Revue Morris de la finalisation UX |
 | 2026-12-01 | Finalisation convergence UX | Masquage d'une reformulation, registre métier, onglets répartis, historique consultable, contexte Nora partagé | Revue Morris de la finalisation C4 |
 | 2026-12-01 | Convergence résultats et preuves | Sept références v0.19, registre par intervention, critères en variante, retour Nora retirable, rectangles stables à 0 CSS px | Revue Morris de C4 |
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 8b1cb78f..bec1c5e0 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -37,6 +37,7 @@ import {
   type BilanTab,
   type HeldPieceFile,
   type HeldPieces,
+  type HeldProductionReading,
 } from "./RealizationBilan";
 import type { D8Rubric } from "@/domains/proofs/cursor-qualify";
[blank-context]
@@ -399,7 +400,7 @@ export function CursorRealizationSurface(props: {
   );
   const [followedAttemptId, setFollowedAttemptId] = useState<string | null>(null);
   const [followPanel, setFollowPanel] = useState<"activity" | "report" | "handoff" | "productions">("activity");
-  const [productionReading, setProductionReading] = useState<string | null>(null);
+  const [productionReading, setProductionReading] = useState<HeldProductionReading | null>(null);
   const dismissedFollowupRef = useRef<string | null>(null);
   const productionReadToken = useRef(0);
   const [contractOpen, setContractOpen] = useState<Record<string, boolean>>({});
@@ -548,36 +549,58 @@ export function CursorRealizationSurface(props: {
     item: HeldPieceFile,
   ) => {
     void (async () => {
-      if (!item.commitSha || item.currentAccess !== "authorized") return;
       const token = productionReadToken.current + 1;
       productionReadToken.current = token;
-      setProductionReading("Lecture du fichier au commit immuable.");
-      const linksResponse = await fetch(`/api/projects/${props.projectId}/git/links`);
-      const linksBody = await linksResponse.json().catch(() => ({})) as {
-        links?: Array<{ repositoryId?: string; fullName?: string }>;
+      const identity = {
+        projectId: props.projectId,
+        attemptId,
+        repository,
+        path: item.path,
+        commitSha: item.commitSha ?? "",
+      };
+      const publish = (status: HeldProductionReading["status"], content: string) => {
+        if (productionReadToken.current !== token || !identity.commitSha) return;
+        setProductionReading({ ...identity, commitSha: identity.commitSha, status, content });
       };
-      if (productionReadToken.current !== token) return;
-      const link = (linksBody.links ?? []).find((candidate) => candidate.fullName === repository);
-      if (!linksResponse.ok || !link?.repositoryId) {
-        setProductionReading(`Référence conservée : ${item.path} @ ${item.commitSha}. Aucun dépôt lié ne permet la lecture.`);
+      if (!item.commitSha || item.currentAccess !== "authorized") {
+        setProductionReading(null);
         return;
       }
-      const query = new URLSearchParams({
-        repositoryId: link.repositoryId,
-        path: item.path,
-        ref: item.commitSha,
-      });
-      const fileResponse = await fetch(`/api/projects/${props.projectId}/git/file?${query.toString()}`);
-      const fileBody = await fileResponse.json().catch(() => ({})) as { content?: string };
-      if (productionReadToken.current !== token) return;
-      setProductionReading(
-        fileResponse.ok && fileBody.content
-          ? fileBody.content
-          : `Lecture refusée pour ${item.path} @ ${item.commitSha}.`,
-      );
+      publish("reading", "Lecture du fichier au commit immuable.");
+      try {
+        const linksResponse = await fetch(`/api/projects/${props.projectId}/git/links`);
+        const linksBody = await linksResponse.json().catch(() => ({})) as {
+          links?: Array<{ repositoryId?: string; fullName?: string }>;
+        };
+        if (productionReadToken.current !== token) return;
+        const link = (linksBody.links ?? []).find((candidate) => candidate.fullName === repository);
+        if (!linksResponse.ok || !link?.repositoryId) {
+          publish("absent", `Référence conservée : ${item.path} @ ${item.commitSha}. Aucun dépôt lié ne permet la lecture.`);
+          return;
+        }
+        const query = new URLSearchParams({
+          repositoryId: link.repositoryId,
+          path: item.path,
+          ref: item.commitSha,
+        });
+        const fileResponse = await fetch(`/api/projects/${props.projectId}/git/file?${query.toString()}`);
+        const fileBody = await fileResponse.json().catch(() => ({})) as { content?: string };
+        if (productionReadToken.current !== token) return;
+        if (fileResponse.ok && fileBody.content) publish("content", fileBody.content);
+        else if (fileResponse.status === 403 || fileResponse.status === 404) {
+          publish("refused", `Lecture refusée pour ${item.path} @ ${item.commitSha}.`);
+        } else publish("error", `Lecture indisponible pour ${item.path} @ ${item.commitSha}.`);
+      } catch {
+        publish("error", `Lecture indisponible pour ${item.path} @ ${item.commitSha}.`);
+      }
     })();
   }, [props.projectId]);
[blank-context]
+  useEffect(() => {
+    productionReadToken.current += 1;
+    setProductionReading(null);
+  }, [props.projectId, selectedAttempt?.attemptId, followedAttemptId]);
+
   /** Consultation only. The server supervisor owns observation. */
   useEffect(() => {
     const open = attempts.some(
@@ -855,7 +878,13 @@ export function CursorRealizationSurface(props: {
       setBilan(
         attempt.attemptId === props.referencePreview.selectedAttemptId
           ? props.referencePreview.bilan
-          : null,
+          : {
+              verdict: "PARTIAL",
+              rubrics: [],
+              limits: [],
+              history: [],
+              heldHandoff: null,
+            },
       );
       return;
     }
@@ -1327,7 +1356,13 @@ export function CursorRealizationSurface(props: {
           }}
           busy={busy}
           panel={followPanel}
-          productionReading={productionReading}
+          productionReading={
+            productionReading &&
+            productionReading.projectId === props.projectId &&
+            productionReading.attemptId === followedAttempt.attemptId
+              ? productionReading.content
+              : null
+          }
           onPanel={setFollowPanel}
           onReadProduction={(item: FollowupProduction) => {
             readHeldProduction(followedAttempt.attemptId, repository, item);
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
index d18aff63..68b80792 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
@@ -45,6 +45,34 @@ export type HeldPiece = {
[blank-context]
 export type HeldPieces = Record<HeldPieceKey, HeldPiece>;
[blank-context]
+export type HeldProductionReading = {
+  projectId: string;
+  attemptId: string;
+  repository: string | null;
+  path: string;
+  commitSha: string;
+  status: "reading" | "content" | "absent" | "refused" | "error";
+  content: string;
+};
+
+/** The memorized body is shown only for the file still authorized on this attempt. */
+export function heldProductionVisible(
+  attemptId: string,
+  piece: {
+    consultable: boolean;
+    files?: Array<{ path: string; commitSha: string | null; currentAccess?: string | null }>;
+  },
+  reading: Pick<HeldProductionReading, "attemptId" | "path" | "commitSha"> | null,
+): boolean {
+  if (!piece.consultable || !reading || reading.attemptId !== attemptId) return false;
+  return (piece.files ?? []).some(
+    (file) =>
+      file.path === reading.path &&
+      file.commitSha === reading.commitSha &&
+      file.currentAccess === "authorized",
+  );
+}
+
 export type BilanDossierStructured = {
   attemptId: string;
   contractId?: string | null;
@@ -237,8 +265,9 @@ function CriteriaAndHistory(props: {
 }
[blank-context]
 function PieceConsultations(props: {
+  attemptId: string;
   pieces: HeldPieces;
-  productionReading?: string | null;
+  productionReading?: HeldProductionReading | null;
   onReadProduction?: (file: HeldPieceFile) => void;
 }) {
   const [open, setOpen] = useState<HeldPieceKey | null>(null);
@@ -267,8 +296,17 @@ function PieceConsultations(props: {
             ))}
           </ul>
         ) : null}
-        {piece.key === "productions" && props.productionReading ? (
-          <pre className="fig-followup-raw" data-testid="bilan-production-reading">{props.productionReading}</pre>
+        {piece.key === "productions" && heldProductionVisible(props.attemptId, piece, props.productionReading ?? null) && props.productionReading ? (
+          <pre
+            className="fig-followup-raw"
+            data-testid="bilan-production-reading"
+            data-reading-status={props.productionReading.status}
+            data-reading-attempt={props.productionReading.attemptId}
+            data-reading-path={props.productionReading.path}
+            data-reading-commit={props.productionReading.commitSha}
+          >
+            {props.productionReading.content}
+          </pre>
         ) : null}
         {!piece.consultable ? <p className="fig-cv-meta">{piece.reason}</p> : null}
         <button type="button" className="fig-cv-link" data-testid="bilan-piece-back" onClick={() => setOpen(null)}>
@@ -359,7 +397,7 @@ export function RealizationBilan(props: {
   history?: HeldHistory[];
   heldHandoff?: string | null;
   pieces?: HeldPieces | null;
-  productionReading?: string | null;
+  productionReading?: HeldProductionReading | null;
   onReadProduction?: (file: HeldPieceFile) => void;
   initialSynthesisVariant?: "bilan" | "criteres";
   identity?: {
@@ -751,7 +789,8 @@ export function RealizationBilan(props: {
             </p>
             {props.pieces ? (
               <PieceConsultations
-                key={props.activeTab}
+                key={`${props.attemptId}-${props.activeTab}`}
+                attemptId={props.attemptId}
                 pieces={props.pieces}
                 productionReading={props.productionReading}
                 onReadProduction={props.onReadProduction}
@@ -783,7 +822,8 @@ export function RealizationBilan(props: {
             />
             {props.pieces ? (
               <PieceConsultations
-                key={props.activeTab}
+                key={`${props.attemptId}-${props.activeTab}`}
+                attemptId={props.attemptId}
                 pieces={props.pieces}
                 productionReading={props.productionReading}
                 onReadProduction={props.onReadProduction}
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 1eadb9dc..458307e0 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -7976,14 +7976,20 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   gap: 6px;
   margin-top: 6px;
 }
-.fig-results-bilans-ul {
-  list-style: none;
-  margin: 4px 0 0;
-  padding: 0 0 0 28px;
-  display: flex;
-  flex-direction: column;
+.fig-cursor-realization ul.fig-results-bilans-ul {
+  margin: 0;
+  /* Figma 1601:2255 paddingLeft 14, measured from an intervention frame whose text starts on the chevron.
+     The runtime name starts after the 22px chevron column: summary padding 8 + column 22 + gap 8. */
+  padding: 0 0 0 38px;
   gap: 6px;
 }
+.fig-cursor-realization ul.fig-results-bilans-ul > li {
+  display: block;
+  width: 100%;
+  margin: 0;
+  padding: 0;
+  gap: 0;
+}
 .fig-results-piece-list {
   list-style: none;
   margin: 14px 0 0;
diff --git a/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts b/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
index a28a5434..3832d7ce 100644
--- a/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
@@ -230,14 +230,27 @@ export function resultsReferencePreview(frame: string, incomplete: boolean): Res
           tripleRestitution: attempt.live.tripleRestitution
             ? {
                 ...attempt.live.tripleRestitution,
+                productions: {
+                  ...attempt.live.tripleRestitution.productions,
+                  repository: "horizon/exemple",
+                  commitSha: attempt.attemptId === "res-006" ? "ab12cd34ef56" : "9a7c2d1e4b80",
+                },
                 handoffMarkdown: "Review Handoff d'exemple, détenu pour la consultation.",
                 productionRefs: [
                   {
-                    path: "horizon/app/validation.ts",
-                    commitSha: "9a7c2d1e4b80",
+                    path: attempt.attemptId === "res-006" ? "horizon/app/legacy.ts" : "horizon/app/validation.ts",
+                    commitSha: attempt.attemptId === "res-006" ? "ab12cd34ef56" : "9a7c2d1e4b80",
                     availability: "publication_observed",
                     currentAccess: "authorized",
                   },
+                  ...(attempt.attemptId === "res-007"
+                    ? [{
+                        path: "horizon/app/second.ts",
+                        commitSha: "9a7c2d1e4b80",
+                        availability: "publication_observed",
+                        currentAccess: "authorized" as const,
+                      }]
+                    : []),
                 ],
               }
             : attempt.live.tripleRestitution,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/provider-simulated-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/provider-simulated-qualification.ts
index 6c9c7699..51a54964 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/provider-simulated-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/provider-simulated-qualification.ts
@@ -59,6 +59,8 @@ export const SIM_PROMPTS = {
   C4I: "Poursuis à partir du constat déjà établi, sans nouvelle pièce.",
   C4K: "Reprends l'acquis dérivé du dossier, sans pièce jointe nouvelle.",
   C4N: "Décris uniquement un sujet indépendant de tout dossier de réalisation.",
+  C4F: "Ajoute une étape neutre de continuité, sans nouvelle pièce.",
+  C4C: "Conclus à partir de la dernière réponse dérivée, sans rattacher de dossier.",
 } as const;
[blank-context]
 const SCENARIOS: Record<string, NoraTurnQualification> = {
@@ -484,6 +486,18 @@ const SCENARIOS: Record<string, NoraTurnQualification> = {
     intents: [],
   }),
[blank-context]
+  [SIM_PROMPTS.C4F]: base({
+    goal: "Poursuivre la chaîne sans nouvelle pièce",
+    replyDraft: "Étape intermédiaire qui s'appuie sur la réponse dérivée déjà présente.",
+    intents: [],
+  }),
+
+  [SIM_PROMPTS.C4C]: base({
+    goal: "Conclure depuis la réponse dérivée",
+    replyDraft: "La conclusion reprend la réponse dérivée après la sortie du dossier d'origine.",
+    intents: [],
+  }),
+
   [SIM_PROMPTS.C3]: base({
     goal: "Préparer une suite corrective à partir du bilan joint",
     replyDraft:
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 51e00493..a3cf1cdc 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -41,7 +41,7 @@ import {
 } from "@/domains/knowledge/service";
 import {
   dependentSelectionRestricted,
-  directAttemptIdFromStoredTurn,
+  attemptIdsIntroducedByStoredTurn,
   maskDependentTurn,
   mergeMobilizedAttemptIds,
   redactRestrictedText,
@@ -1695,7 +1695,7 @@ export async function postUserMessageAndNora(
   const contextAssistantIds = new Set(
     contextMessages.filter((message) => message.role === "assistant").map((message) => message.id),
   );
-  const priorDirectAttemptIds: string[] = [];
+  const priorAttemptIds: string[] = [];
   if (contextAssistantIds.size > 0) {
     const priorTurns = await db
       .select({
@@ -1706,13 +1706,14 @@ export async function postUserMessageAndNora(
       .where(eq(conversationTurnCommands.conversationId, ctx.conversation.id));
     for (const turn of priorTurns) {
       if (!turn.assistantMessageId || !contextAssistantIds.has(turn.assistantMessageId)) continue;
-      const attemptId = directAttemptIdFromStoredTurn(turn.resultJson);
-      if (attemptId) priorDirectAttemptIds.push(attemptId);
+      const visible = contextMessages.find((message) => message.id === turn.assistantMessageId);
+      if (!visible || visible.content === WITHHELD_DERIVED_RESPONSE) continue;
+      priorAttemptIds.push(...attemptIdsIntroducedByStoredTurn(turn.resultJson));
     }
   }
   const mobilizedAttemptIds = mergeMobilizedAttemptIds({
     directSelection: selectionBinding,
-    priorDirectAttemptIds,
+    priorAttemptIds,
     knowledgeAttemptIds: knowledgeForNora.mobilizedRealizationAttemptIds,
   });
   let knowledgeResumeHints: Awaited<ReturnType<typeof selectRelevantKnowledgeContext>> | null =
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts b/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
index 2a7b51ef..67d7c716 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
@@ -143,11 +143,24 @@ function storedMobilizedAttemptIds(resultJson: string | null | undefined): strin
   }
 }
[blank-context]
-/** Direct dossier binding only. Inherited context does not propagate through this read. */
+/** Direct dossier binding of one stored turn. It does not, by itself, read the mobilized list. */
 export function directAttemptIdFromStoredTurn(resultJson: string | null | undefined): string | null {
   return attemptIdFromRealizationSelection(selectionFromResult(resultJson));
 }
[blank-context]
+/**
+ * Dependencies recorded for a turn that was actually introduced into a later context.
+ * A historical turn without mobilizedAttemptIds contributes only its direct binding.
+ * No lineage is reconstructed beyond the stored metadata.
+ */
+export function attemptIdsIntroducedByStoredTurn(resultJson: string | null | undefined): string[] {
+  const ids = new Set<string>();
+  const direct = directAttemptIdFromStoredTurn(resultJson);
+  if (direct) ids.add(direct);
+  for (const id of storedMobilizedAttemptIds(resultJson)) ids.add(id);
+  return [...ids];
+}
+
 export function attemptIdFromAcquisProvenance(provenanceJson: string): string | null {
   return realizationAttemptId(provenanceJson);
 }
@@ -155,13 +168,13 @@ export function attemptIdFromAcquisProvenance(provenanceJson: string): string |
 /** Sources actually introduced into this turn: its attachment, the bound replies in its context, and the acquis it selected. */
 export function mergeMobilizedAttemptIds(input: {
   directSelection: string | null | undefined;
-  priorDirectAttemptIds: string[];
+  priorAttemptIds: string[];
   knowledgeAttemptIds: string[];
 }): string[] {
   const ids = new Set<string>();
   const direct = attemptIdFromRealizationSelection(input.directSelection);
   if (direct) ids.add(direct);
-  for (const id of [...input.priorDirectAttemptIds, ...input.knowledgeAttemptIds]) {
+  for (const id of [...input.priorAttemptIds, ...input.knowledgeAttemptIds]) {
     if (id.startsWith("efx_")) ids.add(id);
   }
   return [...ids];
diff --git a/projects/sfia-studio-next/web/tests/integration/studio-c3-finalization.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/studio-c3-finalization.pg.test.ts
index 115b2587..aeff76b8 100644
--- a/projects/sfia-studio-next/web/tests/integration/studio-c3-finalization.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/studio-c3-finalization.pg.test.ts
@@ -1151,4 +1151,109 @@ describe("C3 finalisation on the product path", () => {
     expect(context.snippets.join("\n")).not.toContain("Acquis dérivé de la réalisation");
     expect(context.snippets.join("\n")).toContain("Connaissance indépendante du pilote");
   }, 120_000);
+
+  it("R02 keeps a transitive dependency after the source turn leaves the window", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation("c4-r02");
+    const direct =
+      "Le constat du dossier joint se confirme par la pièce capturée, sans que je reprenne son libellé.";
+    const derived =
+      "La suite s'appuie sur le constat déjà établi pour le dossier, sans nouvelle pièce jointe.";
+    const filler = "Étape intermédiaire qui s'appuie sur la réponse dérivée déjà présente.";
+    const conclusion =
+      "La conclusion reprend la réponse dérivée après la sortie du dossier d'origine.";
+    const independent =
+      "Ce message traite d'un sujet indépendant et n'utilise aucun dossier de réalisation.";
+    const origin = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: contractBody("Instruction de la source transitive"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const qualified = qualifyCursorRealization({
+      contractFingerprint: origin.fingerprint,
+      acceptanceCriteria: ["critère de la chaîne transitive"],
+      handoffStatus: "RECEIVED",
+      reportMarkdown: "Rapport de la chaîne transitive.",
+      manifest: { filesCreated: ["src/chaine.ts"], testsDeclared: ["chaine"], testsCaptured: ["chaine"] },
+      criterionEvidence: { "critère de la chaîne transitive": { refs: ["proof:chaine"], verified: true } },
+    });
+    const attempt = await executed({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: origin.contractId,
+      contractKey: origin.contractKey,
+      version: origin.version,
+      fingerprint: origin.fingerprint,
+      rubricsJson: JSON.stringify(qualified.rubrics),
+    });
+    const base = {
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+    };
+    expect((await send({
+      ...base,
+      key: `r02-a-${attempt.attemptId}`,
+      attemptId: attempt.attemptId,
+      snapshot: "snap-origin",
+      qualificationId: attempt.qualificationId,
+      content: SIM_PROMPTS.C4S,
+    })).status).toBe(200);
+    expect((await send({ ...base, key: `r02-b-${attempt.attemptId}`, content: SIM_PROMPTS.C4I })).status).toBe(200);
+    expect((await send({ ...base, key: `r02-f1-${attempt.attemptId}`, content: SIM_PROMPTS.C4F })).status).toBe(200);
+    expect((await send({ ...base, key: `r02-f2-${attempt.attemptId}`, content: SIM_PROMPTS.C4F })).status).toBe(200);
+    const acquired = await db
+      .select({ id: knowledgeAcquis.id, provenanceJson: knowledgeAcquis.provenanceJson })
+      .from(knowledgeAcquis)
+      .where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
+    for (const row of acquired) {
+      if (row.provenanceJson.includes(attempt.attemptId)) {
+        await db.delete(knowledgeAcquis).where(eq(knowledgeAcquis.id, row.id));
+      }
+    }
+    const knowledge = await selectRelevantKnowledgeContext(
+      seeded.pilotId,
+      seeded.preparationId,
+      SIM_PROMPTS.C4C,
+      { projectId: seeded.projectId },
+    );
+    expect(knowledge.mobilizedRealizationAttemptIds).not.toContain(attempt.attemptId);
+    expect((await send({ ...base, key: `r02-c-${attempt.attemptId}`, content: SIM_PROMPTS.C4C })).status).toBe(200);
+    const transmitted = (continuityConductorObservation.lines ?? []).join("\n");
+    expect(transmitted).not.toContain(direct);
+    expect(transmitted).toContain(derived);
+    const [stored] = await db
+      .select({ resultJson: conversationTurnCommands.resultJson })
+      .from(conversationTurnCommands)
+      .where(eq(conversationTurnCommands.clientTurnKey, `r02-c-${attempt.attemptId}`));
+    const parsed = JSON.parse(stored?.resultJson ?? "{}") as {
+      mobilizedAttemptIds?: string[];
+      realizationSelection?: string | null;
+    };
+    expect(parsed.mobilizedAttemptIds).toContain(attempt.attemptId);
+    expect(parsed.realizationSelection ?? "").not.toContain(attempt.attemptId);
+    const preserved = await db.select({ content: messages.content }).from(messages);
+    expect(preserved.some((row) => row.content.includes(conclusion))).toBe(true);
+    await db.delete(realizationHandoffs).where(eq(realizationHandoffs.attemptId, attempt.attemptId));
+    const visible = (await listMessages(seeded.pilotId, seeded.preparationId)).map((message) => message.content).join("\n");
+    expect(visible).not.toContain(direct);
+    expect(visible).not.toContain(derived);
+    expect(visible).not.toContain(filler);
+    expect(visible).not.toContain(conclusion);
+    const replay = await lookup(seeded.pilotId, seeded.preparationId, `r02-c-${attempt.attemptId}`);
+    expect(JSON.stringify(await replay.json())).not.toContain(conclusion);
+    const separate = await openOrCreatePreparation(seeded.pilotId);
+    expect((await send({
+      pilotId: seeded.pilotId,
+      preparationId: separate.id,
+      key: `r02-n-${attempt.attemptId}`,
+      content: SIM_PROMPTS.C4N,
+    })).status).toBe(200);
+    const separateVisible = (await listMessages(seeded.pilotId, separate.id)).map((message) => message.content).join("\n");
+    expect(separateVisible).toContain(independent);
+    expect((continuityConductorObservation.lines ?? []).join("\n")).not.toContain(conclusion);
+    expect((continuityConductorObservation.lines ?? []).join("\n")).not.toContain(direct);
+  }, 180_000);
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/derived-consultation-mobilized.test.ts b/projects/sfia-studio-next/web/tests/unit/derived-consultation-mobilized.test.ts
index 0edfcb13..9c4e38b6 100644
--- a/projects/sfia-studio-next/web/tests/unit/derived-consultation-mobilized.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/derived-consultation-mobilized.test.ts
@@ -1,33 +1,58 @@
 import { describe, expect, it } from "vitest";
 import {
+  attemptIdsIntroducedByStoredTurn,
   directAttemptIdFromStoredTurn,
   mergeMobilizedAttemptIds,
 } from "@/domains/knowledge/derived-consultation";
+import { heldProductionVisible as visibleReading } from "@/components/figma/RealizationBilan";
[blank-context]
 describe("mobilized realization dependencies", () => {
-  it("keeps a direct binding and does not inherit a previous turn's mobilized list", () => {
+  it("carries the direct binding and the dependencies already mobilized by that reply", () => {
     const stored = JSON.stringify({
       realizationSelection: "dossier:efx_direct:snap:qual",
       mobilizedAttemptIds: ["efx_direct", "efx_older"],
     });
     expect(directAttemptIdFromStoredTurn(stored)).toBe("efx_direct");
+    expect(attemptIdsIntroducedByStoredTurn(stored)).toEqual(["efx_direct", "efx_older"]);
     expect(
       mergeMobilizedAttemptIds({
         directSelection: null,
-        priorDirectAttemptIds: [directAttemptIdFromStoredTurn(stored) ?? ""],
+        priorAttemptIds: attemptIdsIntroducedByStoredTurn(stored),
         knowledgeAttemptIds: ["efx_acquis"],
       }),
-    ).toEqual(["efx_direct", "efx_acquis"]);
+    ).toEqual(["efx_direct", "efx_older", "efx_acquis"]);
   });
[blank-context]
-  it("leaves a turn independent when nothing from a realization was introduced", () => {
-    expect(directAttemptIdFromStoredTurn(JSON.stringify({ realizationSelection: null }))).toBeNull();
+  it("does not invent a lineage for a historical turn without stored dependencies", () => {
+    const historical = JSON.stringify({ realizationSelection: "dossier:efx_direct:snap:qual" });
+    expect(attemptIdsIntroducedByStoredTurn(historical)).toEqual(["efx_direct"]);
+    expect(attemptIdsIntroducedByStoredTurn(JSON.stringify({}))).toEqual([]);
     expect(
       mergeMobilizedAttemptIds({
         directSelection: "",
-        priorDirectAttemptIds: [],
+        priorAttemptIds: [],
         knowledgeAttemptIds: [],
       }),
     ).toEqual([]);
   });
 });
+
+describe("held production identity", () => {
+  const reading = { attemptId: "efx_a", path: "horizon/app/validation.ts", commitSha: "9a7c2d1e4b80" };
+  const piece = {
+    consultable: true,
+    files: [{ path: reading.path, commitSha: reading.commitSha, currentAccess: "authorized" as const }],
+  };
+
+  it("shows a body only for the authorized file of the same attempt", () => {
+    expect(visibleReading("efx_a", piece, reading)).toBe(true);
+    expect(visibleReading("efx_b", piece, reading)).toBe(false);
+    expect(visibleReading("efx_a", piece, { ...reading, path: "horizon/app/legacy.ts" })).toBe(false);
+    expect(visibleReading("efx_a", { ...piece, consultable: false }, reading)).toBe(false);
+    expect(visibleReading("efx_a", {
+      consultable: true,
+      files: [{ ...piece.files[0]!, currentAccess: "inaccessible" }],
+    }, reading)).toBe(false);
+    expect(visibleReading("efx_a", piece, null)).toBe(false);
+  });
+});

```
