# Review Pack — N07 restitution du bilan et intégration visuelle

Date : 13/12/2026
Cycle : 8 — Delivery
Profil : CRITICAL
Base du pack : 1622a335c90db9504d951fa900bbc3e9ec1e83f4
Candidat : 166cac5466f0bc07aa97f96d12329681d6e2436d
Arbre web : 10f852a36881c974edc6ad3aa9c96d255511f4b4
Remote : origin/feat/next-realization-bilan, fast-forward vérifié
Main : 3532536d2a224611e99ea77f83d17d3880c1f7ca
Handoff initial : 685bd5d1ac6b48400428c466e6a8c37363c79607

Avant de répondre à Morris, ChatGPT doit lire le Review Handoff publié sur sfia/review-handoff, fichier sfia-review-handoff/latest-chatgpt-review.md, au SHA exact de cette intervention. ChatGPT doit aussi consulter le candidat RECETTE réellement livré. La revue vérifie le contrat des références D8, l'absence de contournement, le rétablissement du bilan historique, l'intégration visuelle, les trois onglets, les actions Exécution, le message déterministe, les données et la livraison. Le rapport Cursor ne remplace pas cette lecture.

## Git Truth

Repository mcleland147/sfia-workspace. Branche feat/next-realization-bilan. HEAD local et distant 166cac5466f0bc07aa97f96d12329681d6e2436d. Merge-base avec origin/main : 3532536d. Aucun rebase, amend ou merge. Worktree de construction propre hors .tmp-sfia-review/. Ancien worktree RECETTE 1622a335c conservé. Nouveau worktree détaché à 166cac546.

DEV n'écoutait plus sur 3100 au début de l'intervention. Il n'a pas été redémarré. RECETTE écoutait 26498 sur 3200, SHA 1622a335c, build LZKSksuVNsDKt43udx1gu.

## Correction des références

Cause prouvée au lot précédent : journalD8 écrivait d8:<outil>:<objet>. sourceRefRestricted ne connaissait pas ce préfixe et son repli restreignait le bilan.

Solution : le préfixe n'est pas une autorisation. Chaque famille est résolue vers un objet et un contrôle existant.

- Contrat : identité tctr_, projet, pilote, empreinte de 64 caractères si elle est enregistrée.
- Rapport SDK : tentative efx_, droit SDK propre, empreinte du rapport si elle est enregistrée. Le droit Git ne le remplace pas.
- Review Handoff : identité rhf_, tentative propriétaire, contenu autorisé. INCOMPLETE ne suffit pas à refuser. L'empreinte du texte doit correspondre si elle est enregistrée.
- Production : chemin relatif sans remontée, dépôt et commit enregistrés sur la tentative, un seul dépôt rattaché ACTIVE et CONNECTED, puis gitRepositoryReadAuthorized. Un chemin arbitraire reste refusé.
- Inventaire : métadonnée. Restreint seulement si la tentative n'appartient pas au pilote et au projet.
- Avis Studio historique : restreint si ni le rapport SDK ni le contenu ne sont autorisés.
- Outil inconnu, y compris un fichier d'espace de travail encore journalisé en d8: : le repli restrictif reste.

Les lectures suivantes journalisent technical-contract:, sdk-report:, handoff-report:, ou git-file:<dépôt>:<chemin>@<commit> pour une production consultée. Le titre d'activité reste le nom de l'outil.

Le bilan rqual_e67d971b et le message msg_a38ff5ce n'ont pas été réécrits.

## Tests

Base e2e, port dérivé de 5433. 21 tests passés, dont realization-bilan.pg.test.ts.

Oracle nominal : readAuthorizedContract, readSdkOriginalReport et readRealizationHandoffReport journalisent les identités canoniques, couverture CONSULTED, aucune référence d8: consultée. readHeldProduction sur un chemin absent de la tentative retourne NOT_FOUND.

Oracle historique : un bilan créé avec les quatre formes d8: de l'incident reste lisible. La réponse assistant est visible. Le détachement du lien Git masque la réponse. Le rejeu COMPLETE ne contient pas le texte. Le rattachement le rend à nouveau. Une empreinte de contrat divergente restreint ensuite la lecture.

Le contrôle vivant des installations GitHub RECETTE n'a pas été appelé par l'intégrateur. Le lien local de mcleland147/chantiers360 était ATTACHED, dépôt ACTIVE, autorisation CONNECTED avant la bascule. La lecture authentifiée de Morris exécutera le contrôle vivant. S'il retire le dépôt, le bilan reste masqué. Ce n'est pas un contournement.

## Visuel

Le HTML V0.13 est dans le commit c7b1e76f, entre BEGIN WIREFRAME BILAN N07 et END WIREFRAME BILAN N07. Il n'a pas été recopié comme page produit. Les mesures du mandat sont appliquées au panneau canonique : en-tête 22px 26px 18px, titre 23px, métadonnées 12px, contenu 24px 26px, trois onglets en grille, onglet actif avec bord inférieur de 2px, sections 18px séparées d'environ 24px, synthèse avec bord gauche, tableaux et lignes de pièces avec action. Les couleurs restent celles de Studio, pas la palette isolée du prototype. Les exemples Procura du wireframe ne sont pas des données.

Aucune capture navigateur de ce lot. Playwright n'a pas été relancé. UX VALIDATED n'est pas déclaré.

Le registre d'exécution ne montre plus Consulter le bilan. Les cartes de réalisations affichent Contrat Vn, pas la clé rctr_. Le suivi retire Demander le bilan du panneau gauche et Voir les résultats. Une seule action à droite : Demander si le bilan est absent, Consulter s'il est enregistré ou restreint.

Demander le bilan ou En discuter prépare un brouillon déterministe si le compositeur est vide ou s'il contient encore l'offre précédente. Un texte saisi par le Pilote n'est pas écrasé. Aucun envoi automatique. Le bandeau dit Réalisation jointe, ou Bilan joint si la discussion porte sur un bilan enregistré. Retirer reste disponible. Reprendre avec Nora ne préremplit pas une demande de bilan.

## Critères

AC-01 PASS déterministe. Le format historique d8: est lisible quand les droits de test le permettent. La lecture authentifiée RECETTE reste à Morris.
AC-02 PASS. Préfixe non autorisé. Empreinte divergente restreinte. Chemin hors tentative refusé. Repli conservé. Masque et rejeu COMPLETE exercés.
AC-03 PASS déterministe. Réponse, référence de tour et lecture du bilan portent la même tentative. Non observé dans le navigateur RECETTE.
AC-04 PARTIAL. Structure et mesures appliquées. Pas de capture comparée au HTML rendu.
AC-05 PARTIAL. Trois onglets structurés avec les faits détenus. Pas de capture.
AC-06 PASS structurel. Bouton retiré du registre. Une action à droite. Voir les résultats retiré.
AC-07 PASS tests unitaires du brouillon. Vide, offre précédente, texte utilisateur. Pas de parcours navigateur.
AC-08 PASS. 18 tests de bilan antérieurs toujours verts, plus le nouveau scénario. Aucune migration. Schéma et lockfile inchangés. product-version.ts inchangé, 0.0.0-dev.
AC-09 PASS runtime. RECETTE sert 166cac546. Les lignes de l'incident sont inchangées.

## Livraison RECETTE

URL http://127.0.0.1:3200
SHA 166cac5466f0bc07aa97f96d12329681d6e2436d
BUILD_ID yxDNZ7Om1PUw1GK4o0Rt9
PID 42378
Mode next start
Worktree /Users/morris/Projects/sfia-wt-next-recette-restitution-20261213
Rollback runtime : worktree /Users/morris/Projects/sfia-wt-next-recette-ux-20261213, SHA 1622a335c, build LZKSksuVNsDKt43udx1gu
/login 200. API projet sans session 401.

Sauvegarde, restauration non exécutée :
/Users/morris/.local/share/sfia-studio-next/backups/recette-before-restitution-20261213-151949/sfia_next_recette_ml4.dump
2 837 303 octets
SHA-256 f8c1bb15bee41fa787a106b81c467b3f8baba2475e8ae2cadef458fc374e698a
pg_restore -l : 414 lignes

Avant et après : messages 1031, qualifications 6. msg_a38ff5ce reste à 1615 caractères. rqual_e67d971b reste à 6175 caractères. Projets 34, tentatives 21, contrats 22, handoffs 8, décisions 36, liens Git 23 avant bascule. Aucune écriture métier.

## Guide Morris

Ouvrir http://127.0.0.1:3200, projet Procura, réalisation Document technique sur les refus d'approbation Procura.

1. Travail, sans relancer Nora. La réponse du 13 décembre doit réapparaître si le contrôle Git vivant laisse le dépôt autorisé.
2. Ouvrir la référence du bilan dans la visionneuse.
3. Résultats et preuves : Analyse Nora, Livrables, Sources.
4. Registre Exécution : pas de Consulter le bilan dans le panneau de synthèse.
5. Suivi : une action bilan dans le panneau droit.
6. Une réalisation sans bilan : Demander le bilan à Nora prépare le message. Ne pas l'envoyer seulement pour le voir.

Si la réponse reste retirée, le dépôt Git a été jugé non courant par le contrôle vivant. Ce n'est pas une absence de bilan.

## Réserves

Le contrôle d'installation GitHub n'a pas été exercé ici. Une capture visuelle manque. Le cycle 3 n'est pas reçu. Cycle 4 non ouvert. N08 non lancé. NO RELEASE. NOT ADOPTED.

## Verdict

RECETTE DELIVERED — MORRIS VALIDATION PENDING
READY WITH RESERVES

## Diff complet depuis 1622a335c

Les lignes de contexte du diff qui n'étaient qu'un espace ont été vidées pour le contrôle du publisher.

```
diff --git a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md
index cdfc5bec9..1f888965b 100644
--- a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Contrat technique intégré de réalisation : Travail avec Nora

+> As-built 13/12/2026 : Demander le bilan prépare un brouillon éditable et rattache la réalisation. Aucun envoi automatique. Voir le suivi §51.
+>
 > As-built 13/12/2026 : Travail reste Travail. Le rattachement d'une réalisation est un bandeau retirable, sans panneau d'identifiants. Le suivi distingue demander le bilan et ouvrir les résultats. Voir le suivi §50.
 >
 > As-built DEV 13/12/2026 : Studio relit l'admission durable avant d'écrire. Les sources consultées accompagnent la création, le complément et la rectification. `consultRealizationBilan` résout l'identité, l'analyse enregistrée et les faits du dossier à partir du Pilote, du projet et de la tentative. Voir le suivi §46.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md b/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
index f4be0df77..b45a9f9ea 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Spécification fonctionnelle R2

+> As-built 13/12/2026 : une référence d8 est résolue vers son objet et son droit. Le panneau reprend la hiérarchie du wireframe. Voir le suivi §51.
+>
 > As-built 13/12/2026 : une seule surface de résultats. Les pièces originales restent listées sans bilan. Un handoff incomplet n'est pas une absence. Le masquage d'une réponse dont les sources sont des références `d8:` est diagnostiqué, non corrigé. Voir le suivi §50.
 >
 > As-built DEV 13/12/2026 : Résultats lit le bilan canonique en trois onglets. Une source Git, un document ou un contrat consulté reste soumis à son droit courant. Voir le suivi §47.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index 8d2396c6d..77298f2f4 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -193,6 +193,10 @@ Le GO de construction du cycle 1 ne ferme aucune réserve du §12. La lecture d'

 La régularisation du même cycle relie l'extension à une limite de lecture constatée, fait tenir les métadonnées dans la page, et débite les index. Elle ne ferme pas les réserves ci-dessus.

+## 21. Restitution des références D8 — 13/12/2026
+
+Le repli restrictif reste. Les quatre familles de l'incident sont résolues vers leurs objets et leurs droits. Une production dont le chemin n'est pas celui de la tentative, une empreinte divergente ou un outil inconnu restent restreints. CA07 reste LIVE NOT RUN.
+
 ## 20. Remédiation UX N07 — diagnostic du masquage — 13/12/2026

 L'UX rejetée sur `3592043f2` est reprise dans la composition des écrans. Le masquage de la réponse de `tcmd_8d159254` n'est pas une absence de bilan : la ligne canonique et le texte assistant sont en base. Les références consultées `d8:` tombent dans le repli restrictif. Cette cause n'est pas corrigée dans ce lot. CA07 reste LIVE NOT RUN.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index 6f5df02ef..d7ac0436c 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -919,6 +919,10 @@ As-built de ce cycle : une conversation ordinaire peut lire une réalisation per

 Régularisation du même cycle, sans nouveau chantier : l'extension n'est accordée que sur une limite de lecture constatée, le solde à zéro, l'offset réel et l'empreinte. La page réduit le texte pour garder les métadonnées. Les index débitent le budget. Le journal de sources distingue une tentative listée d'un résultat lu. Les spécialistes ne reçoivent pas ces lecteurs. La limite de huit pages reste un garde-fou transitoire, pas une politique de plafond.

+## 51. N07 restitution des références D8 et intégration visuelle — 13/12/2026
+
+Le masque de `tcmd_8d159254` venait des références `d8:` journalisées par les lecteurs. La lecture résout maintenant l'objet : contrat et empreinte, rapport SDK, handoff exact, production dont le chemin et le commit sont ceux de la tentative, puis le droit Git du dépôt. Les prochains journaux écrivent ces identités directement. Le bilan `rqual_e67d971b` n'est pas réécrit. Le panneau droit, le registre et le brouillon de demande sont ajustés. Cycle 4 non ouvert.
+
 ## 50. N07 remédiation UX et diagnostic — 13/12/2026

 Morris n'a pas validé l'UX du candidat `3592043f2`. Ce lot retire la double surface de résultats, le titre Reprendre avec Nora, les identifiants en premier niveau et les actions dupliquées. Les trois onglets restent. Un handoff INCOMPLETE n'est pas rendu absent. La cause du masquage du tour `tcmd_8d159254` est établie : les quatre sources consultées sont des références `d8:` que le repli de `sourceRefRestricted` traite comme inconnues. Le bilan `rqual_e67d971b` et le message `msg_a38ff5ce` existent. Aucune correction de cette restriction n'est faite. Cycle 4 non ouvert.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 0ed4a20fb..19ac8235c 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 13/12/2026 — N07 restitution du bilan et intégration visuelle
+
+Les références `d8:` déjà enregistrées sont résolues vers le contrat, le rapport SDK, le Review Handoff ou la production détenue, avec les contrôles existants. Le préfixe n'autorise rien. Une référence inconnue reste restreinte. Le panneau de résultats reprend la hiérarchie du wireframe. Le registre n'a plus Consulter le bilan. Le suivi place une seule action bilan à droite. Demander le bilan prépare un brouillon éditable, sans envoi. Version `0.0.0-dev`. NO RELEASE. Cycle 3 non reçu.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 remédiation UX, diagnostic sans correction fonctionnelle

 Résultats n'empile plus l'ancienne lecture sous le bilan canonique. Les pièces originales restent proposées sans bilan enregistré. Travail garde son titre et un rattachement léger. Le suivi ne propose plus deux actions vers le même objet. L'activité traduit les noms d'outils. Le masquage du tour Procura `tcmd_8d159254` est diagnostiqué et non corrigé. Version `0.0.0-dev`. NO RELEASE. Cycle 3 non reçu. Cycle 4 non ouvert.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index acd0efbc6..7cd1f494b 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## ÉTAT COURANT — 13/12/2026 — N07 restitution D8, validation visuelle encore à Morris
+
+Les lecteurs D8 journalisent une identité contrôlable. Un bilan historique au format `d8:` redevient lisible lorsque le contrat, le rapport, le handoff et la production restent autorisés. Le retrait du lien Git masque à nouveau la réponse et son rejeu. La validation visuelle du panneau reste à Morris. Réception du cycle 3 non prononcée.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 remédiation UX, correction fonctionnelle non faite

 La composition des résultats, de Travail, du suivi et de l'activité est reprise. Le tour Procura `tcmd_8d159254` a produit le bilan `rqual_e67d971b` ; la réponse `msg_a38ff5ce` est masquée à la lecture parce que ses sources `d8:` sont inconnues du contrôle. Cette restriction n'est pas modifiée. Réception du cycle 3 non prononcée. UX non validée par Morris.
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 86c84b41e..a63cc5071 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -6,6 +6,7 @@ import { ProjectChrome } from "@/components/figma/ProjectChrome";
 import { PersonalSpaceOpenSignal } from "@/components/portfolio/PersonalSpaceOpenSignal";
 import { NoraConversation } from "@/components/figma/NoraConversation";
 import { CursorRealizationSurface } from "@/components/figma/CursorRealizationSurface";
+import { offerComposerDraft, realizationBilanDraft } from "@/components/figma/bilan-draft";
 import { TravailViewer, type TravailViewerResource } from "@/components/figma/TravailViewer";
 import { ContractViewer, type ContractViewerModel } from "@/components/figma/ContractViewer";
 import { D6ConfirmLaunch } from "@/components/figma/D6ConfirmLaunch";
@@ -500,6 +501,7 @@ export default function ProjectPage() {
   const [readingProvenanceJson, setReadingProvenanceJson] = useState<string | null>(null);
   const [unresolvedPending, setUnresolvedPending] = useState<ThreadPendingTurn | null>(null);
   const draftVersionRef = useRef(0);
+  const offeredDraftRef = useRef<string | null>(null);
   const pilotIdRef = useRef<string | null>(null);
   const preparationIdRef = useRef<string | null>(null);
   const projectIdRef = useRef(params.projectId);
@@ -772,6 +774,54 @@ export default function ProjectPage() {
     setViewerEnlarged(false);
   }, [params.projectId]);

+  function openTravailWithRealization(att: {
+    intent?: "ask-bilan" | "discuss-bilan" | "return";
+    displayTitle?: string | null;
+    contractVersion?: number | null;
+    statusLabel?: string | null;
+    attemptId: string;
+    contractId?: string | null;
+    handoffId?: string | null;
+    dossierVersion?: number | string | null;
+    verdictD8?: string | null;
+    noraKind?: string | null;
+    fingerprint?: string | null;
+    pieces?: string[] | null;
+    snapshotRef?: string | null;
+    qualificationId?: string | null;
+  }) {
+    setDossierAttachment({
+      attemptId: att.attemptId,
+      contractId: att.contractId ?? null,
+      contractVersion: att.contractVersion ?? null,
+      displayTitle: att.displayTitle ?? null,
+      discussionIntent: att.intent ?? null,
+      handoffId: att.handoffId ?? null,
+      dossierVersion: att.dossierVersion ?? null,
+      verdictD8: att.verdictD8 ?? null,
+      noraKind: att.noraKind ?? null,
+      fingerprint: att.fingerprint ?? null,
+      pieces: att.pieces ?? null,
+      snapshotRef: att.snapshotRef ?? null,
+      qualificationId: att.qualificationId ?? null,
+    });
+    if (att.intent === "ask-bilan" || att.intent === "discuss-bilan") {
+      const next = realizationBilanDraft({
+        intent: att.intent,
+        title: att.displayTitle || "cette réalisation",
+        contractVersion: att.contractVersion ?? null,
+        statusLabel: att.statusLabel ?? null,
+      });
+      const offered = offerComposerDraft(draft, offeredDraftRef.current, next);
+      if (offered !== draft) {
+        offeredDraftRef.current = next;
+        setDraft(offered);
+        persistDraft(offered);
+      }
+    }
+    selectSurface("travail");
+  }
+
   function persistDraft(text: string) {
     if (!pilotId) return;
     draftVersionRef.current += 1;
@@ -4596,9 +4646,7 @@ export default function ProjectPage() {
             }}
             onSurfaceHero={setExecutionFollowHero}
             onDiscussWithNora={(att) => {
-              setDossierAttachment(att);
-              // Keep composer free for the Pilote's next ask — dossier is a chip (12.09).
-              selectSurface("travail");
+              openTravailWithRealization(att);
             }}
             onPilotConsulted={(item) => {
               const kind =
@@ -4630,8 +4678,7 @@ export default function ProjectPage() {
             projectName={projectName}
             mode="results"
             onDiscussWithNora={(att) => {
-              setDossierAttachment(att);
-              selectSurface("travail");
+              openTravailWithRealization(att);
             }}
             onPilotConsulted={(item) => {
               const kind =
diff --git a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
index 961c41dea..d85bcdca3 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
@@ -25,6 +25,7 @@ export type CanonicalBilanReadingData = {
     contractVersion?: number | null;
     status?: string | null;
     workSha?: string | null;
+    repository?: string | null;
   };
   analysis?: {
     synthesis: string;
@@ -109,6 +110,7 @@ export function bilanReadMatchesSelection(input: {
 export function CanonicalBilanReading(props: {
   reading: CanonicalBilanReadingData;
   onDiscuss?: () => void;
+  onAsk?: () => void;
   onOpenContract?: () => void;
   onOpenPiece?: (piece: "sdk" | "handoff") => void;
   openedOriginal?: string | null;
@@ -118,7 +120,7 @@ export function CanonicalBilanReading(props: {
   const reading = props.reading;
   const analysis = reading.restricted ? null : reading.analysis;
   return (
-    <div className="fig-realization-bilan" data-testid="canonical-bilan" data-restricted={reading.restricted ? "true" : "false"} data-found={reading.found ? "true" : "false"}>
+    <div className="fig-realization-bilan fig-canonical-reading" data-testid="canonical-bilan" data-restricted={reading.restricted ? "true" : "false"} data-found={reading.found ? "true" : "false"}>
       <header className="fig-bilan-head">
         <p className="fig-cv-kicker">{reading.identity.interventionTitle || "Réalisation"}</p>
         <h2 className="fig-bilan-title">{reading.identity.contractTitle || "Bilan de la réalisation"}</h2>
@@ -132,12 +134,12 @@ export function CanonicalBilanReading(props: {
           {props.onOpenContract ? (
             <button type="button" className="fig-cv-link" data-testid="canonical-open-contract" onClick={props.onOpenContract}>Voir le contrat</button>
           ) : null}
-          {props.onDiscuss ? (
+          {reading.found && !reading.restricted && props.onDiscuss ? (
             <button type="button" className="fig-cv-link" data-testid="canonical-discuss" onClick={props.onDiscuss}>En discuter avec Nora</button>
           ) : null}
         </div>
       </header>
-      <nav className="fig-bilan-tabs" data-testid="canonical-bilan-tabs">
+      <nav className="fig-bilan-tabs fig-canonical-tabs" data-testid="canonical-bilan-tabs">
         {(Object.keys(CANONICAL_BILAN_TABS) as CanonicalBilanTab[]).map((key) => (
           <button key={key} type="button" className={tab === key ? "fig-bilan-tab is-active" : "fig-bilan-tab"} data-testid={`canonical-tab-${key}`} onClick={() => setTab(key)}>
             {CANONICAL_BILAN_TABS[key]}
@@ -150,12 +152,17 @@ export function CanonicalBilanReading(props: {
             <div className="fig-canonical-empty" data-testid="canonical-absent">
               <h3>Aucun bilan produit</h3>
               <p>Les restitutions de cette réalisation restent consultables dans Sources et preuves.</p>
-              {props.onDiscuss ? (
-                <button type="button" className="fig-cv-link" data-testid="canonical-ask" onClick={props.onDiscuss}>Demander le bilan à Nora</button>
+              {props.onAsk || props.onDiscuss ? (
+                <button type="button" className="fig-canonical-primary" data-testid="canonical-ask" onClick={props.onAsk ?? props.onDiscuss}>Demander le bilan à Nora</button>
               ) : null}
             </div>
           ) : null}
-          {reading.found && reading.restricted ? <p data-testid="canonical-restricted">Le bilan est enregistré. Son texte reste inaccessible.</p> : null}
+          {reading.found && reading.restricted ? (
+            <div className="fig-canonical-empty" data-testid="canonical-restricted">
+              <h3>Bilan enregistré, non restituable</h3>
+              <p>Le texte dépend d&apos;une source dont l&apos;accès courant ne permet plus la lecture. Ce n&apos;est pas une absence de bilan.</p>
+            </div>
+          ) : null}
           {analysis ? (
             <>
               <div className="fig-canonical-summary" data-testid="canonical-synthesis">
@@ -202,7 +209,10 @@ export function CanonicalBilanReading(props: {
           <p data-testid="canonical-tests-captured">Capturés : {listCaption(reading.deliverables.testsCaptured, "Non établi")}</p>
           <p>Un test déclaré reste distinct d&apos;un test exécuté.</p>
           <h3>Publication Git</h3>
-          <p>{reading.identity.workSha ? `Commit ${reading.identity.workSha}` : "Publication détaillée non établie."}</p>
+          <div className="fig-canonical-git">
+            <p>{reading.identity.repository ? `Dépôt ${reading.identity.repository}` : "Dépôt non établi dans cette lecture."}</p>
+            <p>{reading.identity.workSha ? `Commit ${reading.identity.workSha}` : "Commit non établi."}</p>
+          </div>
         </div>
       ) : null}
       {tab === "sources" ? (
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 5100bd0cd..26358a65d 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -413,6 +413,10 @@ export function CursorRealizationSurface(props: {
   focusContractId?: string | null;
   /** Figma 12.09 — structured retirable dossier ref (not free-text draft alone). */
   onDiscussWithNora?: (attachment: {
+    intent?: "ask-bilan" | "discuss-bilan" | "return";
+    displayTitle?: string | null;
+    contractVersion?: number | null;
+    statusLabel?: string | null;
     attemptId: string;
     contractId?: string | null;
     handoffId?: string | null;
@@ -463,6 +467,7 @@ export function CursorRealizationSurface(props: {
     ) ?? null,
   );
   const [followedAttemptId, setFollowedAttemptId] = useState<string | null>(null);
+  const [followBilan, setFollowBilan] = useState<"absent" | "recorded" | "restricted" | "unknown">("unknown");
   const [followPanel, setFollowPanel] = useState<"activity" | "report" | "handoff" | "productions">("activity");
   const [productionReading, setProductionReading] = useState<HeldProductionReading | null>(null);
   const dismissedFollowupRef = useRef<string | null>(null);
@@ -554,6 +559,26 @@ export function CursorRealizationSurface(props: {
     void reload();
   }, [reload, props.referencePreview]);

+  useEffect(() => {
+    if (!followedAttemptId) return;
+    let cancel = false;
+    setFollowBilan("unknown");
+    void fetch(`/api/projects/${props.projectId}/realization/attempts/${followedAttemptId}/bilan`)
+      .then((res) => (res.ok ? res.json() : null))
+      .then((body: { found?: boolean; restricted?: boolean } | null) => {
+        if (cancel || !body) return;
+        if (body.found && body.restricted) setFollowBilan("restricted");
+        else if (body.found) setFollowBilan("recorded");
+        else setFollowBilan("absent");
+      })
+      .catch(() => {
+        if (!cancel) setFollowBilan("unknown");
+      });
+    return () => {
+      cancel = true;
+    };
+  }, [followedAttemptId, props.projectId]);
+
   useEffect(() => {
     if (!props.focusContractId) return;
     const hit = contracts.find((c) => c.id === props.focusContractId);
@@ -1371,8 +1396,14 @@ export function CursorRealizationSurface(props: {
               `/projects/${props.projectId}?surface=publication&attempt=${followedAttempt.attemptId}`,
             );
           }}
+          bilanPresence={followBilan}
           onAskNora={() => {
+            const contract = contracts.find((item) => item.id === followedAttempt.plan.contractId);
             props.onDiscussWithNora?.({
+              intent: "ask-bilan",
+              displayTitle: contract?.body.title ?? followedAttempt.plan.contractKey,
+              contractVersion: contract?.version ?? followedAttempt.plan.contractVersion,
+              statusLabel: attemptStatusLabel(followedAttempt.status),
               attemptId: followedAttempt.attemptId,
               contractId: followedAttempt.plan.contractId,
               handoffId: null,
@@ -2013,13 +2044,12 @@ export function CursorRealizationSurface(props: {
               </>
             ) : focusAttempt ? (
               <>
-                <p className="fig-followup-kicker">{focusIntervention ?? "Intervention"} / {focusAttempt.plan.contractKey.slice(0, 12)} / Version {focusAttempt.plan.contractVersion} / {focusAttempt.attemptId.slice(0, 12)}</p>
+                <p className="fig-followup-kicker">{focusIntervention ?? "Intervention"} / Contrat V{focusAttempt.plan.contractVersion} / {attemptStatusLabel(focusAttempt.status)}</p>
                 <h3 className="fig-followup-mission">
                   {contracts.find((item) => item.id === focusAttempt.plan.contractId)?.body.title ?? focusAttempt.plan.contractKey}
                 </h3>
                 <p className="fig-followup-observed">
                   {attemptStatusLabel(focusAttempt.status)}
-                  {focusAttempt.plan.effectProviderMode ? ` · ${focusAttempt.plan.effectProviderMode}` : ""}
                 </p>
                 <section className="fig-exec-situation" data-testid="execution-situation" data-situation="attempt">
                   <p className="fig-cv-kicker">SITUATION ACTUELLE</p>
@@ -2069,7 +2099,12 @@ export function CursorRealizationSurface(props: {
                       className="btn secondary"
                       data-testid={`attempt-reprise-nora-${focusAttempt.attemptId}`}
                       onClick={() => {
+                        const contract = contracts.find((item) => item.id === focusAttempt.plan.contractId);
                         props.onDiscussWithNora?.({
+                          intent: "return",
+                          displayTitle: contract?.body.title ?? null,
+                          contractVersion: contract?.version ?? focusAttempt.plan.contractVersion,
+                          statusLabel: attemptStatusLabel(focusAttempt.status),
                           attemptId: focusAttempt.attemptId,
                           contractId: focusAttempt.plan.contractId,
                           handoffId: null,
@@ -2155,21 +2190,6 @@ export function CursorRealizationSurface(props: {
                   </section>
                 )}
                 <div className="fig-exec-filters" style={{ marginTop: 12 }}>
-                  {focusAttempt.status === "COMPLETED" || focusAttempt.status === "FAILED" ? (
-                    <button
-                      type="button"
-                      className="btn secondary"
-                      data-testid={`attempt-bilan-${focusAttempt.attemptId}`}
-                      onClick={() => {
-                        const url = new URL(window.location.href);
-                        url.searchParams.set("surface", "publication");
-                        url.searchParams.set("attempt", focusAttempt.attemptId);
-                        window.location.assign(url.toString());
-                      }}
-                    >
-                      Consulter le bilan
-                    </button>
-                  ) : null}
                   {focusAttempt.status === "DISPATCHED" ||
                   focusAttempt.status === "AMBIGUOUS" ? (
                     <button
@@ -2271,8 +2291,7 @@ export function CursorRealizationSurface(props: {
                             onClick={() => void openBilan(a)}
                           >
                             <span className="fig-results-bilan-kicker">
-                              {contract?.contractKey ?? "Contrat non identifié"}
-                              {contract?.version != null ? ` · V${contract.version}` : ""}
+                              {contract?.version != null ? `Contrat V${contract.version}` : "Contrat"}
                             </span>
                             <span className="fig-results-bilan-title">
                               {contract?.body.title ||
@@ -2333,8 +2352,30 @@ export function CursorRealizationSurface(props: {
                     })
                     .catch(() => accept("La lecture du Review Handoff a échoué."));
                 }}
+                onAsk={() => {
+                  const contract = contracts.find((item) => item.id === selectedAttempt.plan.contractId);
+                  props.onDiscussWithNora?.({
+                    intent: "ask-bilan",
+                    displayTitle: contract?.body.title ?? null,
+                    contractVersion: contract?.version ?? selectedAttempt.plan.contractVersion,
+                    statusLabel: attemptStatusLabel(selectedAttempt.status),
+                    attemptId: selectedAttempt.attemptId,
+                    contractId: selectedAttempt.plan.contractId,
+                    handoffId: null,
+                    dossierVersion: null,
+                    verdictD8: null,
+                    noraKind: null,
+                    fingerprint: selectedAttempt.fingerprint,
+                    pieces: null,
+                  });
+                }}
                 onDiscuss={() => {
+                  const contract = contracts.find((item) => item.id === selectedAttempt.plan.contractId);
                   props.onDiscussWithNora?.({
+                    intent: "discuss-bilan",
+                    displayTitle: contract?.body.title ?? null,
+                    contractVersion: contract?.version ?? selectedAttempt.plan.contractVersion,
+                    statusLabel: attemptStatusLabel(selectedAttempt.status),
                     attemptId: selectedAttempt.attemptId,
                     contractId: selectedAttempt.plan.contractId,
                     handoffId: null,
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
index d344d795f..3da4332ab 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
@@ -30,6 +30,8 @@ export type NoraSharedComposerProps = {
     contractVersion?: number | string | null;
     dossierVersion?: number | string | null;
     verdictD8?: string | null;
+    displayTitle?: string | null;
+    discussionIntent?: "ask-bilan" | "discuss-bilan" | "return" | null;
   } | null;
   onRemoveDossierAttachment?: () => void;
   status?: string;
@@ -180,11 +182,14 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
       {props.dossierAttachment?.attemptId ? (
         <div className="fig-dossier-attachment" data-testid="dossier-composer-attachment">
           <div className="fig-dossier-attachment-body">
-            <p className="fig-dossier-attachment-label">Réalisation jointe</p>
+            <p className="fig-dossier-attachment-label">
+              {props.dossierAttachment.discussionIntent === "discuss-bilan" ? "Bilan joint" : "Réalisation jointe"}
+            </p>
             <p className="fig-dossier-attachment-meta">
+              {props.dossierAttachment.displayTitle || "Réalisation"}
               {props.dossierAttachment.contractVersion != null
-                ? `Contrat V${props.dossierAttachment.contractVersion}`
-                : "Référence de réalisation"}
+                ? ` · Contrat V${props.dossierAttachment.contractVersion}`
+                : ""}
             </p>
           </div>
           <button
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index 68a347b39..6eff17e3c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -82,6 +82,7 @@ type Props = {
   onRegistry: () => void;
   onResults: () => void;
   onAskNora?: () => void;
+  bilanPresence?: "absent" | "recorded" | "restricted" | "unknown";
 };

 function accessLabel(item: FollowupRestitution): string {
@@ -321,9 +322,6 @@ export function RealizationFollowup(props: Props) {
             <div className="fig-followup-actions">
               <button type="button" className="fig-followup-button" onClick={props.onContract}>Voir le contrat</button>
               <button type="button" className="fig-followup-button" onClick={props.onWork}>Retour au travail</button>
-              {props.onAskNora && (view.kind === "finished_available" || view.kind === "finished_partial" || view.kind === "stopped" || view.kind === "failed") ? (
-                <button type="button" className="fig-followup-button" data-testid="followup-ask-bilan" onClick={props.onAskNora}>Demander le bilan à Nora</button>
-              ) : null}
             </div>
             <button type="button" className="fig-followup-quiet" data-testid="followup-back-registry" onClick={props.onRegistry}>Retour au registre</button>
           </div>
@@ -501,7 +499,12 @@ export function RealizationFollowup(props: Props) {
                 ) : null}
               </div>
               <div className="fig-followup-actions fig-followup-actions-secondary">
-                <button type="button" className="fig-followup-button" data-testid="followup-results" onClick={props.onResults}>Voir les résultats</button>
+                {props.bilanPresence === "absent" && props.onAskNora ? (
+                  <button type="button" className="fig-followup-button" data-testid="followup-ask-bilan" onClick={props.onAskNora}>Demander le bilan à Nora</button>
+                ) : null}
+                {props.bilanPresence === "recorded" || props.bilanPresence === "restricted" ? (
+                  <button type="button" className="fig-followup-button" data-testid="followup-bilan" onClick={props.onResults}>Consulter le bilan</button>
+                ) : null}
               </div>
               {view.reminder && view.kind !== "finished_available" ? <p className="fig-followup-observed">{view.reminder}</p> : null}
               </div>
diff --git a/projects/sfia-studio-next/web/src/components/figma/bilan-draft.ts b/projects/sfia-studio-next/web/src/components/figma/bilan-draft.ts
new file mode 100644
index 000000000..bd2d2fe67
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/components/figma/bilan-draft.ts
@@ -0,0 +1,41 @@
+/** Deterministic composer help. Not a prompt, not a qualification, not an automatic send. */
+
+export function realizationBilanDraft(input: {
+  intent: "ask-bilan" | "discuss-bilan";
+  title: string;
+  contractVersion: number | string | null;
+  statusLabel: string | null;
+}): string {
+  const title = input.title.trim() || "cette réalisation";
+  const version = input.contractVersion != null ? `Contrat : version ${input.contractVersion}.` : "Contrat : version non établie.";
+  const status = input.statusLabel ? `Réalisation : ${input.statusLabel}.` : "Réalisation : état non établi.";
+  if (input.intent === "discuss-bilan") {
+    return [
+      "Bonjour Nora,",
+      "",
+      `Je souhaite discuter du bilan déjà enregistré pour la réalisation « ${title} ».`,
+      "",
+      version,
+      status,
+      "",
+      "Je ne te demande pas de le régénérer.",
+    ].join("\n");
+  }
+  return [
+    "Bonjour Nora,",
+    "",
+    `Peux-tu établir le bilan de la réalisation « ${title} » ?`,
+    "",
+    version,
+    status,
+    "",
+    "Appuie-toi sur le contrat autorisé et les restitutions disponibles pour analyser les résultats de cette réalisation.",
+  ].join("\n");
+}
+
+export function offerComposerDraft(current: string, previousOffer: string | null, next: string): string {
+  const trimmed = current.trim();
+  if (!trimmed) return next;
+  if (previousOffer != null && current === previousOffer) return next;
+  return current;
+}
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 050a1aa7b..c8a245bec 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -8584,3 +8584,120 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   padding: 10px 12px;
   margin: 8px 0;
 }
+
+.fig-canonical-reading {
+  background: #121826;
+  border: 1px solid #2a3148;
+  border-radius: 12px;
+  overflow: hidden;
+}
+.fig-canonical-reading .fig-bilan-head {
+  padding: 22px 26px 18px;
+}
+.fig-canonical-reading .fig-bilan-title {
+  margin-top: 6px;
+  font-size: 23px;
+  line-height: 1.35;
+  letter-spacing: 0;
+}
+.fig-canonical-reading .fig-cv-kicker {
+  font-size: 12px;
+  letter-spacing: 0.04em;
+}
+.fig-canonical-reading .fig-cv-meta {
+  margin-top: 8px;
+  font-size: 12px;
+  color: #a3b0c7;
+}
+.fig-canonical-reading .fig-canonical-tabs {
+  display: grid;
+  grid-template-columns: repeat(3, minmax(0, 1fr));
+  gap: 0;
+  border-bottom: 1px solid #2b3850;
+  padding: 0;
+}
+.fig-canonical-reading .fig-canonical-tabs .fig-bilan-tab {
+  padding: 14px 8px;
+  text-align: center;
+  font-size: 13px;
+  border-bottom: 2px solid transparent;
+}
+.fig-canonical-reading .fig-canonical-tabs .fig-bilan-tab.is-active {
+  background: rgba(116, 119, 237, 0.08);
+  border-bottom-color: #7477ed;
+  color: #f3f5ff;
+}
+.fig-canonical-reading [data-testid="canonical-analyse"],
+.fig-canonical-reading [data-testid="canonical-livrables"],
+.fig-canonical-reading [data-testid="canonical-sources"] {
+  padding: 24px 26px 32px;
+}
+.fig-canonical-reading h3 {
+  margin: 0 0 12px;
+  font-size: 18px;
+  line-height: 1.35;
+  color: #f3f5ff;
+}
+.fig-canonical-reading h4 {
+  margin: 14px 0 6px;
+  font-size: 15px;
+  color: #f3f5ff;
+}
+.fig-canonical-reading .fig-canonical-section {
+  margin-top: 24px;
+  padding-top: 24px;
+}
+.fig-canonical-reading .fig-canonical-summary {
+  margin: 0 0 8px;
+  padding: 16px 18px;
+  border-left: 3px solid #7477ed;
+  background: #1b2436;
+}
+.fig-canonical-reading .fig-canonical-summary p,
+.fig-canonical-reading .fig-canonical-section p {
+  margin: 0 0 10px;
+  line-height: 1.55;
+}
+.fig-canonical-reading .fig-canonical-empty {
+  max-width: 42rem;
+  padding: 28px 8px 12px;
+}
+.fig-canonical-reading .fig-canonical-empty p {
+  margin: 8px 0 16px;
+  color: #c5cedf;
+  line-height: 1.5;
+}
+.fig-canonical-reading .fig-canonical-primary,
+.fig-canonical-reading .fig-canonical-source button,
+.fig-canonical-reading .fig-cv-link {
+  border: 1px solid #7477ed;
+  background: transparent;
+  color: #d7dbff;
+  border-radius: 8px;
+  padding: 8px 12px;
+  font-size: 13px;
+  cursor: pointer;
+}
+.fig-canonical-reading .fig-canonical-primary {
+  background: #7477ed;
+  color: #0f1420;
+  font-weight: 700;
+}
+.fig-canonical-reading .fig-canonical-table th {
+  font-size: 12px;
+  color: #a3b0c7;
+  padding: 10px 12px;
+}
+.fig-canonical-reading .fig-canonical-table td {
+  padding: 12px;
+  line-height: 1.45;
+}
+.fig-canonical-reading .fig-canonical-git {
+  padding: 14px 16px;
+  border: 1px solid #2a3148;
+  border-radius: 8px;
+  background: #171e2e;
+}
+.fig-canonical-reading .fig-canonical-git p {
+  margin: 0 0 6px;
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/dossier-composer-attachment.ts b/projects/sfia-studio-next/web/src/domains/conversation/dossier-composer-attachment.ts
index a574cfd70..14aefaa3c 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/dossier-composer-attachment.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/dossier-composer-attachment.ts
@@ -20,6 +20,9 @@ export type DossierComposerAttachment = {
   noraKind?: string | null;
   fingerprint?: string | null;
   pieces?: string[] | null;
+  /** Display only. Never sent as the admission payload. */
+  displayTitle?: string | null;
+  discussionIntent?: "ask-bilan" | "discuss-bilan" | "return" | null;
 };

 const ATTEMPT_RE = /attemptId:\s*(efx_[A-Za-z0-9-]+)/i;
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
index 1764568a2..7f5333b1b 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
@@ -54,6 +54,15 @@ export type D8EvidenceScope = {
   sourceJournal?: ToolSourceJournal | null;
 };

+function durableD8Ref(scope: D8EvidenceScope, tool: string, ref: string): string {
+  if (tool === "read_authorized_contract" && /^tctr_[A-Za-z0-9-]+$/.test(ref)) return `technical-contract:${ref}`;
+  if (tool === "read_sdk_original_report" && ref === scope.attemptId) return `sdk-report:${scope.attemptId}`;
+  if (tool === "read_realization_handoff_report" && /^rhf_[A-Za-z0-9-]+$/.test(ref)) return `handoff-report:${ref}`;
+  if (tool === "read_studio_qualification") return `studio-qualification:${scope.attemptId}`;
+  if (tool === "list_realization_evidence" && ref === scope.attemptId) return `realization-inventory:${scope.attemptId}`;
+  return `d8:${tool}:${ref}`;
+}
+
 function journalD8(
   scope: D8EvidenceScope,
   entry: {
@@ -63,11 +72,12 @@ function journalD8(
     title?: string;
     versionOrSha?: string | null;
     notes?: string;
+    durableRef?: string | null;
   },
 ): void {
   recordToolSource(scope.sourceJournal, {
     kind: "REPORT",
-    ref: `d8:${entry.tool}:${entry.ref}`,
+    ref: entry.durableRef?.trim() || durableD8Ref(scope, entry.tool, entry.ref),
     coverage: entry.coverage,
     title: entry.title ?? entry.tool,
     versionOrSha: entry.versionOrSha,
@@ -1223,6 +1233,7 @@ export async function readHeldProduction(scope: D8EvidenceScope, path: string, r
     journalD8(scope, {
       tool: "read_held_production",
       ref: relativePath,
+      durableRef: `git-file:${source.repositoryId}:${relativePath}@${commit.sha}`,
       coverage: delivered.value.coverage === "PARTIAL" ? "PARTIAL" : "CONSULTED",
       versionOrSha: commit.sha,
       notes: delivered.value.coverage === "PARTIAL" ? "content partial" : "content consulted at exact commit",
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
index 1aeed3bac..576e32cba 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
@@ -15,6 +15,10 @@ import {
   messages,
   preparationProjectLinks,
   realizationInterventions,
+  projectGitLinks,
+  authorizedRepositories,
+  integrationAuthorizations,
+  realizationHandoffs,
   realizationQualifications,
   technicalContracts,
 } from "@/db/schema";
@@ -421,15 +425,22 @@ async function documentSourceAuthorized(
   return Boolean(revision);
 }

-async function contractSourceAuthorized(
-  pilotId: string,
-  projectId: string,
+function fingerprintMatches(stored: string | null | undefined, observed: string | null | undefined): boolean {
+  if (!observed || !/^[0-9a-f]{64}$/i.test(observed)) return true;
+  if (!stored) return false;
+  return stored.toLowerCase() === observed.toLowerCase();
+}
+
+async function contractRefRestricted(
   contractId: string,
   version: number | null,
+  versionOrSha: string | null | undefined,
+  pilotId: string,
+  projectId: string,
 ): Promise<boolean> {
   const row = (
     await db
-      .select({ version: technicalContracts.version })
+      .select({ version: technicalContracts.version, fingerprint: technicalContracts.fingerprint })
       .from(technicalContracts)
       .where(and(
         eq(technicalContracts.id, contractId),
@@ -438,8 +449,188 @@ async function contractSourceAuthorized(
       ))
       .limit(1)
   )[0];
-  if (!row) return false;
-  return version == null || row.version === version;
+  if (!row) return true;
+  if (version != null && row.version !== version) return true;
+  return !fingerprintMatches(row.fingerprint, versionOrSha);
+}
+
+async function attemptOwned(attemptId: string, pilotId: string, projectId: string) {
+  const row = (
+    await db
+      .select({ planJson: effectAttempts.planJson, resultJson: effectAttempts.resultJson })
+      .from(effectAttempts)
+      .where(and(
+        eq(effectAttempts.id, attemptId),
+        eq(effectAttempts.projectId, projectId),
+        eq(effectAttempts.pilotId, pilotId),
+      ))
+      .limit(1)
+  )[0];
+  return row ?? null;
+}
+
+async function sdkReportRestricted(
+  attemptId: string,
+  versionOrSha: string | null | undefined,
+  pilotId: string,
+  projectId: string,
+): Promise<boolean> {
+  const attempt = await attemptOwned(attemptId, pilotId, projectId);
+  if (!attempt) return true;
+  const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
+  const access = await resolveStudioRestitutionAccess({ pilotId, projectId, attemptId });
+  if (!access.sdkAuthorized) return true;
+  let fingerprint: string | null = null;
+  try {
+    const live = JSON.parse(attempt.resultJson || "{}") as {
+      sdkOriginalReport?: { contentFingerprint?: string | null };
+      tripleRestitution?: { sdk?: { contentFingerprint?: string | null } };
+    };
+    fingerprint = live.sdkOriginalReport?.contentFingerprint ?? live.tripleRestitution?.sdk?.contentFingerprint ?? null;
+  } catch {
+    fingerprint = null;
+  }
+  return !fingerprintMatches(fingerprint, versionOrSha);
+}
+
+async function handoffReportRestricted(
+  handoffId: string,
+  versionOrSha: string | null | undefined,
+  pilotId: string,
+  projectId: string,
+): Promise<boolean> {
+  const row = (
+    await db
+      .select({ id: realizationHandoffs.id, attemptId: realizationHandoffs.attemptId })
+      .from(realizationHandoffs)
+      .where(and(
+        eq(realizationHandoffs.id, handoffId),
+        eq(realizationHandoffs.projectId, projectId),
+        eq(realizationHandoffs.pilotId, pilotId),
+      ))
+      .limit(1)
+  )[0];
+  if (!row) return true;
+  const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
+  const access = await resolveStudioRestitutionAccess({ pilotId, projectId, attemptId: row.attemptId });
+  if (!access.contentAuthorized || access.handoff?.id !== row.id) return true;
+  if (versionOrSha && /^[0-9a-f]{64}$/i.test(versionOrSha)) {
+    const markdown = access.handoff.reportMarkdown ?? "";
+    const sha = createHash("sha256").update(markdown, "utf8").digest("hex");
+    if (sha.toLowerCase() !== versionOrSha.toLowerCase()) return true;
+  }
+  return false;
+}
+
+function safeRelativePath(path: string): string | null {
+  const trimmed = path.trim();
+  if (!trimmed || trimmed.startsWith("/") || trimmed.includes("\\") || trimmed.split("/").includes("..")) return null;
+  return trimmed;
+}
+
+async function heldProductionRestricted(
+  path: string,
+  versionOrSha: string | null | undefined,
+  pilotId: string,
+  projectId: string,
+  targetAttemptId: string,
+): Promise<boolean> {
+  const relative = safeRelativePath(path);
+  const attempt = relative ? await attemptOwned(targetAttemptId, pilotId, projectId) : null;
+  if (!relative || !attempt) return true;
+  let repository = "";
+  let commitSha = "";
+  try {
+    const plan = JSON.parse(attempt.planJson || "{}") as { gitScope?: { repositoryFullName?: string } };
+    const live = JSON.parse(attempt.resultJson || "{}") as {
+      tripleRestitution?: {
+        productions?: { path?: string; repository?: string; commitSha?: string };
+        productionRefs?: Array<{ path?: string; repository?: string; commitSha?: string }>;
+      };
+    };
+    const productions = live.tripleRestitution?.productions;
+    const observed = (versionOrSha ?? "").trim().toLowerCase();
+    if (
+      productions?.path === relative &&
+      productions.repository &&
+      productions.commitSha &&
+      (!observed || productions.commitSha.toLowerCase() === observed)
+    ) {
+      repository = productions.repository;
+      commitSha = productions.commitSha;
+    } else {
+      const hit = (live.tripleRestitution?.productionRefs ?? []).find((item) =>
+        item.path === relative &&
+        item.repository &&
+        item.commitSha &&
+        (!observed || item.commitSha.toLowerCase() === observed),
+      );
+      repository = hit?.repository ?? "";
+      commitSha = hit?.commitSha ?? "";
+    }
+    if (plan.gitScope?.repositoryFullName && repository && plan.gitScope.repositoryFullName !== repository) return true;
+  } catch {
+    return true;
+  }
+  if (!repository || !commitSha) return true;
+  if (versionOrSha && /^[0-9a-f]{40}$/i.test(versionOrSha) && commitSha.toLowerCase() !== versionOrSha.toLowerCase()) return true;
+  const rows = await db
+    .select({ id: authorizedRepositories.id })
+    .from(projectGitLinks)
+    .innerJoin(authorizedRepositories, eq(projectGitLinks.repositoryId, authorizedRepositories.id))
+    .leftJoin(integrationAuthorizations, eq(authorizedRepositories.authorizationId, integrationAuthorizations.id))
+    .where(and(
+      eq(projectGitLinks.projectId, projectId),
+      eq(projectGitLinks.pilotId, pilotId),
+      eq(projectGitLinks.status, "ATTACHED"),
+      eq(authorizedRepositories.fullName, repository),
+      eq(authorizedRepositories.status, "ACTIVE"),
+      eq(integrationAuthorizations.status, "CONNECTED"),
+    ));
+  if (rows.length !== 1) return true;
+  const { gitRepositoryReadAuthorized } = await import("@/domains/integrations/resource-service");
+  return !(await gitRepositoryReadAuthorized({ pilotId, projectId, repositoryId: rows[0]!.id }));
+}
+
+/** Historical D8 tool refs name an operation. The right is resolved on the object, never on the prefix. */
+async function d8SourceRestricted(
+  ref: string,
+  versionOrSha: string | null | undefined,
+  pilotId: string,
+  projectId: string,
+  targetAttemptId: string,
+): Promise<boolean> {
+  const match = /^d8:([a-z0-9_]+):([\s\S]+)$/.exec(ref.trim());
+  if (!match) return true;
+  const tool = match[1]!;
+  const objectRef = match[2]!.trim();
+  if (tool === "read_authorized_contract") {
+    if (!/^tctr_[A-Za-z0-9-]+$/.test(objectRef)) return true;
+    return contractRefRestricted(objectRef, null, versionOrSha, pilotId, projectId);
+  }
+  if (tool === "read_sdk_original_report") {
+    if (!/^efx_[A-Za-z0-9-]+$/.test(objectRef)) return true;
+    return sdkReportRestricted(objectRef, versionOrSha, pilotId, projectId);
+  }
+  if (tool === "read_realization_handoff_report") {
+    if (!/^rhf_[A-Za-z0-9-]+$/.test(objectRef)) return true;
+    return handoffReportRestricted(objectRef, versionOrSha, pilotId, projectId);
+  }
+  if (tool === "read_held_production") {
+    return heldProductionRestricted(objectRef, versionOrSha, pilotId, projectId, targetAttemptId);
+  }
+  if (tool === "list_realization_evidence") {
+    return !(await attemptOwned(objectRef, pilotId, projectId));
+  }
+  if (tool === "read_studio_qualification") {
+    const attemptId = objectRef.startsWith("efx_") ? objectRef : targetAttemptId;
+    const attempt = await attemptOwned(attemptId, pilotId, projectId);
+    if (!attempt) return true;
+    const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
+    const access = await resolveStudioRestitutionAccess({ pilotId, projectId, attemptId });
+    return !(access.sdkAuthorized || access.contentAuthorized);
+  }
+  return true;
 }

 async function sourceRefRestricted(
@@ -448,9 +639,27 @@ async function sourceRefRestricted(
   projectId: string,
   targetAttemptId: string,
   visited: Set<string>,
+  versionOrSha?: string | null,
 ): Promise<boolean> {
   const trimmed = ref.trim();
   if (!trimmed || isPublicSourceRef(trimmed)) return false;
+  if (trimmed.startsWith("d8:")) {
+    return d8SourceRestricted(trimmed, versionOrSha, pilotId, projectId, targetAttemptId);
+  }
+  const sdkReport = /^sdk-report:([^:@]+)$/.exec(trimmed);
+  if (sdkReport?.[1]) return sdkReportRestricted(sdkReport[1], versionOrSha, pilotId, projectId);
+  const handoffReport = /^handoff-report:(rhf_[A-Za-z0-9-]+)$/.exec(trimmed);
+  if (handoffReport?.[1]) return handoffReportRestricted(handoffReport[1], versionOrSha, pilotId, projectId);
+  const qualification = /^studio-qualification:(efx_[A-Za-z0-9-]+)$/.exec(trimmed);
+  if (qualification?.[1]) {
+    const attempt = await attemptOwned(qualification[1], pilotId, projectId);
+    if (!attempt) return true;
+    const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
+    const access = await resolveStudioRestitutionAccess({ pilotId, projectId, attemptId: qualification[1] });
+    return !(access.sdkAuthorized || access.contentAuthorized);
+  }
+  const inventory = /^realization-inventory:(efx_[A-Za-z0-9-]+)$/.exec(trimmed);
+  if (inventory?.[1]) return !(await attemptOwned(inventory[1], pilotId, projectId));
   const attemptId = consultedAttemptId(trimmed);
   if (attemptId) {
     if (attemptId === targetAttemptId) return false;
@@ -487,7 +696,7 @@ async function sourceRefRestricted(
   const contract = /^(?:contract|technical-contract):([^@]+)(?:@(\d+))?$/.exec(trimmed);
   if (contract?.[1]) {
     const version = contract[2] ? Number(contract[2]) : null;
-    return !(await contractSourceAuthorized(pilotId, projectId, contract[1], version));
+    return contractRefRestricted(contract[1], version, versionOrSha, pilotId, projectId);
   }
   return true;
 }
@@ -504,7 +713,7 @@ async function derivedSourcesRestricted(
   visited.add(targetAttemptId);
   for (const source of bilan.consulted) {
     if (source.coverage !== "CONSULTED" && source.coverage !== "PARTIAL") continue;
-    if (await sourceRefRestricted(source.ref, pilotId, projectId, targetAttemptId, visited)) return true;
+    if (await sourceRefRestricted(source.ref, pilotId, projectId, targetAttemptId, visited, source.versionOrSha)) return true;
   }
   return false;
 }
@@ -512,7 +721,10 @@ async function derivedSourcesRestricted(
 export function handoffPieceConsulted(bilan: RealizationBilan | null, attemptId: string): boolean {
   return Boolean(bilan?.consulted?.some((item) => {
     if (item.coverage !== "CONSULTED" && item.coverage !== "PARTIAL") return false;
-    return item.ref === `realization:${attemptId}:handoff` || item.ref.startsWith(`realization:${attemptId}:handoff@`);
+    return item.ref === `realization:${attemptId}:handoff`
+      || item.ref.startsWith(`realization:${attemptId}:handoff@`)
+      || item.ref.startsWith("handoff-report:")
+      || item.ref.startsWith("d8:read_realization_handoff_report:");
   }));
 }

@@ -880,6 +1092,14 @@ export async function consultRealizationBilan(input: { pilotId: string; projectI
       contractFingerprint: plan.contractFingerprint ?? null,
       status: attempt?.status ?? null,
       workSha: dossier?.workSha ?? null,
+      repository: (() => {
+        try {
+          const parsed = JSON.parse(attempt?.planJson || "{}") as { gitScope?: { repositoryFullName?: string } };
+          return parsed.gitScope?.repositoryFullName ?? null;
+        } catch {
+          return null;
+        }
+      })(),
       bilanFingerprint: bilan?.contentFingerprint ?? (read.found ? read.contentFingerprint : null),
     },
     analysis: surfaces?.analysis ?? null,
diff --git a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
index dbdb719d2..904d1b106 100644
--- a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
@@ -2,6 +2,7 @@
  * Canonical bilan persistence on the isolated test database.
  * Not RECETTE and not a live Nora call.
  */
+import { createHash } from "node:crypto";
 import { eq } from "drizzle-orm";
 import { afterEach, describe, expect, it } from "vitest";
 import { db } from "@/db/client";
@@ -40,6 +41,12 @@ import { readRecordedRealization } from "@/domains/conversation/realization-disc
 import { listMessages, listTurnProjections, postUserMessageAndNora } from "@/domains/conversation/service";
 import { registerScriptedRealizationBilan, clearScriptedRealizationBilans, readRealizationBilanPage } from "@/domains/conversation/realization-bilan-tool";
 import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
+import {
+  readAuthorizedContract,
+  readHeldProduction,
+  readRealizationHandoffReport,
+  readSdkOriginalReport,
+} from "@/domains/proofs/d8-evidence-read";
 import { createProjectCommand } from "@/domains/preparation/create-project";
 import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
 import { stashTurnQualification, turnFingerprint, turnRaceHooks, type TurnOwnershipFence } from "@/domains/conversation/turn-command";
@@ -1183,4 +1190,157 @@ describe("canonical realization bilan", () => {
     const readable = await readRealizationBilan(world);
     expect(readable.found && !readable.restricted).toBe(true);
   });
+
+  it("keeps a historical d8 bilan readable and masks it when the production right is withdrawn", async () => {
+    const world = await seed();
+    const authId = newId("iauth");
+    const repositoryId = newId("arepo");
+    const fullName = `studio/procura-${repositoryId.slice(-6)}`;
+    const commitSha = "900750a8175a703578b1013754236b80039f26ac";
+    const sdkFingerprint = "d".repeat(64);
+    const handoffId = newId("rhf");
+    const handoffMarkdown = "Review handoff reçu, incomplet, mais consultable.";
+    const handoffSha = createHash("sha256").update(handoffMarkdown, "utf8").digest("hex");
+    await db.insert(integrationAuthorizations).values({
+      id: authId,
+      pilotId: world.pilotId,
+      provider: "github",
+      status: "CONNECTED",
+      metadataJson: "{}",
+    });
+    await db.insert(authorizedRepositories).values({
+      id: repositoryId,
+      pilotId: world.pilotId,
+      authorizationId: authId,
+      owner: "studio",
+      name: "procura",
+      fullName,
+      status: "ACTIVE",
+    });
+    await db.insert(projectGitLinks).values({
+      id: newId("glink"),
+      projectId: world.projectId,
+      pilotId: world.pilotId,
+      repositoryId,
+      status: "ATTACHED",
+    });
+    await db.update(effectAttempts).set({
+      planJson: JSON.stringify({
+        kind: "CURSOR_EXECUTION",
+        effectProviderMode: "SCRIPTED",
+        contractId: world.contractId,
+        contractVersion: 1,
+        contractFingerprint: "c".repeat(64),
+        gitScope: { repositoryFullName: fullName },
+      }),
+      resultJson: JSON.stringify({
+        sdkOriginalReport: { originalText: "Rapport original de test.", contentFingerprint: sdkFingerprint },
+        tripleRestitution: {
+          sdk: { availability: "accessible", currentAccess: "authorized", contentFingerprint: sdkFingerprint },
+          productions: {
+            path: "procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md",
+            repository: fullName,
+            commitSha,
+            availability: "accessible",
+          },
+        },
+      }),
+    }).where(eq(effectAttempts.id, world.attemptId));
+    await db.insert(realizationHandoffs).values({
+      id: handoffId,
+      attemptId: world.attemptId,
+      projectId: world.projectId,
+      pilotId: world.pilotId,
+      contractId: world.contractId,
+      contractVersion: 1,
+      contractFingerprint: "c".repeat(64),
+      status: "INCOMPLETE",
+      reportMarkdown: handoffMarkdown,
+      integrityHash: "hash-incomplete",
+    });
+    const journal = createToolSourceJournal();
+    const scope = {
+      pilotId: world.pilotId,
+      projectId: world.projectId,
+      attemptId: world.attemptId,
+      budget: { remainingCalls: 8, remainingChars: 200000 },
+      sourceJournal: journal,
+    };
+    const contractRead = await readAuthorizedContract(scope);
+    const sdkRead = await readSdkOriginalReport(scope);
+    const handoffRead = await readRealizationHandoffReport(scope);
+    const missingProduction = await readHeldProduction(scope, "secret/not-a-production.md");
+    expect(contractRead.coverage).toBe("CONSULTED");
+    expect(sdkRead.coverage).toBe("CONSULTED");
+    expect(handoffRead.coverage).toBe("CONSULTED");
+    expect(missingProduction.coverage).toBe("NOT_FOUND");
+    const consultedRefs = journal.entries.filter((item) => item.coverage === "CONSULTED").map((item) => item.ref);
+    expect(consultedRefs).toContain(`technical-contract:${world.contractId}`);
+    expect(consultedRefs).toContain(`sdk-report:${world.attemptId}`);
+    expect(consultedRefs).toContain(`handoff-report:${handoffId}`);
+    expect(consultedRefs.some((ref) => ref.startsWith("d8:"))).toBe(false);
+    const fence = await fenceFor(world);
+    const created = await recordBilan({
+      ...world,
+      write: { operation: "create", ...body },
+      consulted: [
+        { ref: `d8:read_authorized_contract:${world.contractId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: "c".repeat(64) },
+        { ref: `d8:read_sdk_original_report:${world.attemptId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: sdkFingerprint },
+        { ref: `d8:read_realization_handoff_report:${handoffId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: handoffSha },
+        { ref: "d8:read_held_production:procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md", kind: "REPORT", coverage: "CONSULTED", versionOrSha: commitSha },
+      ],
+      turnFence: fence,
+    });
+    expect(created.result).toBe("created");
+    const open = await readRealizationBilan(world);
+    expect(open.found && !open.restricted).toBe(true);
+    const paraphrase = "Le bilan historique reste lisible tant que les pièces le sont.";
+    const messageId = newId("msg");
+    const convs = await db.select().from(conversations).where(eq(conversations.preparationId, world.preparationId));
+    const conv = convs.find((item) => item.id !== world.conversationId) ?? convs[0]!;
+    await db.insert(messages).values({
+      id: messageId,
+      conversationId: conv.id,
+      role: "assistant",
+      content: paraphrase,
+      status: "COMPLETE",
+      ordinal: 2,
+    });
+    const command = (await db.select().from(conversationTurnCommands).where(eq(conversationTurnCommands.id, fence.commandId)))[0]!;
+    const previous = JSON.parse(command.resultJson || "{}") as Record<string, unknown>;
+    await db.update(conversationTurnCommands).set({
+      conversationId: conv.id,
+      status: "COMPLETE",
+      assistantMessageId: messageId,
+      clientTurnKey: "replay-d8-bilan",
+      requestFingerprint: turnFingerprint("Reprendre le bilan"),
+      resultJson: JSON.stringify({
+        ...previous,
+        realizationBilan: { result: "created", attemptId: world.attemptId, contentFingerprint: "b".repeat(64), reason: null },
+      }),
+    }).where(eq(conversationTurnCommands.id, fence.commandId));
+    const visible = await listMessages(world.pilotId, world.preparationId);
+    expect(visible.find((item) => item.id === messageId)?.content).toContain(paraphrase);
+    await db.update(projectGitLinks).set({ status: "DETACHED" }).where(eq(projectGitLinks.repositoryId, repositoryId));
+    const hidden = await listMessages(world.pilotId, world.preparationId);
+    expect(hidden.find((item) => item.id === messageId)?.content ?? "").not.toContain(paraphrase);
+    const replay = await postUserMessageAndNora(world.pilotId, world.preparationId, "Reprendre le bilan", {
+      clientTurnKey: "replay-d8-bilan",
+    });
+    expect(replay.idempotentReplay).toBe(true);
+    expect(JSON.stringify(replay)).not.toContain(paraphrase);
+    await db.update(projectGitLinks).set({ status: "ATTACHED" }).where(eq(projectGitLinks.repositoryId, repositoryId));
+    const restored = await listMessages(world.pilotId, world.preparationId);
+    expect(restored.find((item) => item.id === messageId)?.content).toContain(paraphrase);
+    const wrongFingerprint = await recordBilan({
+      ...world,
+      attemptId: world.attemptId,
+      write: { operation: "complement", title: "Empreinte", content: "Ne doit pas ouvrir un contrat divergent." },
+      consulted: [{ ref: `d8:read_authorized_contract:${world.contractId}`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: "e".repeat(64) }],
+      turnFence: await fenceFor(world),
+    });
+    expect(wrongFingerprint.result).toBe("complemented");
+    const closed = await readRealizationBilan(world);
+    expect(closed.found && closed.restricted).toBe(true);
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts b/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts
new file mode 100644
index 000000000..3109c3845
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts
@@ -0,0 +1,36 @@
+import { describe, expect, it } from "vitest";
+import { offerComposerDraft, realizationBilanDraft } from "@/components/figma/bilan-draft";
+
+describe("realization bilan draft", () => {
+  it("prepares an editable ask without sending it", () => {
+    const text = realizationBilanDraft({
+      intent: "ask-bilan",
+      title: "Document technique sur les refus d'approbation Procura",
+      contractVersion: 2,
+      statusLabel: "Terminée",
+    });
+    expect(text).toContain("Peux-tu établir le bilan");
+    expect(text).toContain("Contrat : version 2.");
+    expect(text).toContain("Terminée");
+    expect(text).not.toContain("tctr_");
+  });
+
+  it("does not ask to regenerate when discussing an existing bilan", () => {
+    const text = realizationBilanDraft({
+      intent: "discuss-bilan",
+      title: "Guide",
+      contractVersion: 2,
+      statusLabel: "Terminée",
+    });
+    expect(text).toContain("déjà enregistré");
+    expect(text).toContain("pas de le régénérer");
+  });
+
+  it("keeps a user draft and replaces only a previous offer", () => {
+    const first = realizationBilanDraft({ intent: "ask-bilan", title: "A", contractVersion: 1, statusLabel: "Terminée" });
+    const second = realizationBilanDraft({ intent: "ask-bilan", title: "B", contractVersion: 2, statusLabel: "Terminée" });
+    expect(offerComposerDraft("", null, first)).toBe(first);
+    expect(offerComposerDraft("Mon texte", first, second)).toBe("Mon texte");
+    expect(offerComposerDraft(first, first, second)).toBe(second);
+  });
+});
```
Lignes de diff réduites à vide pour le contrôle d'espaces : 19.
