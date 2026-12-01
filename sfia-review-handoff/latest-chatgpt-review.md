# Review Pack FULL — C4 finalisation UX et ergonomie des espaces projet

Cycle : 8 — Delivery / implémentation. Profil Critical. Typologie INC.
Delivery : DELIV-2026-12-01-ML5-L3-C4-WORKSPACE-ERGONOMICS.
Dépôt : mcleland147/sfia-workspace. Périmètre : projects/sfia-studio-next/.
Branche produit : sfia/next-ml5-integrated-delivery-20261123.
HEAD initial : 28dbc7b6251936b4bf393667037f2d50746c8ab0.
HEAD publié : c1be74692d3056d666984875edc70210cf8f5acb.
Parent : 28dbc7b6251936b4bf393667037f2d50746c8ab0.
Tree : 41678698869a1635d0a06d1d9c529f933a489e65.
Arbre web : ab41acc855dc36d06390c4fe1408005f3612d061.
origin/main et merge-base : 997897fd7cf914771e7d08e8030dc7123fab7d25.
Push : fast-forward 28dbc7b6..c1be7469. Aucune PR, aucun merge, aucune écriture main.
Classe : NO RELEASE. Version : 0.0.0-dev. Schéma : 031.

## Sources réellement lues

- Méthode v1.2, blob a983889f0e68d7e3e49761b0f7117daa892b8d22, lue intégralement depuis Git. La copie locale de la branche produit est l'ancienne v1.1 et n'a pas servi de référence. Impact : livraison par famille, deux oracles, contrôles proportionnés. La hauteur demandée par Morris est une évolution ergonomique, pas une conformité aux rectangles de 688 px.
- Code propriétaire du candidat 28dbc7b6 : ProjectChrome, NoraConversation, CursorRealizationSurface, RealizationBilan, RealizationContextPanel, RealizationFollowup, tokens.css, studio-shell.css, derived-consultation, knowledge service, conversation service, fixtures visuelles, dossier de réalisation et tests S1.
- Les sections applicables de construction/convergence-realisation-gouvernee-et-resultats.md v0.19 n'ont pas été relues dans ce cycle. La référence ergonomique retenue est le comportement mesuré d'Exécution, explicitement demandé par Morris.

## Arbitrages Morris

Le rendu C4 général est jugé cohérent. Ce cycle ne rouvre pas la convergence graphique. Il livre uniquement UX-05, UX-06, UX-07 et SEC-01. La hauteur utile suit Exécution, marge basse 16 px. Les anciens rectangles Figma de 688 px ne sont plus la contrainte. Aucune modification Figma. Aucun C5, aucun R6.

## UX-05 — hauteur utile

Propriétaire : studio-shell.css, règle .fig-results-split sous .studio-shell-main[data-realization-layout="1"].
Appelant : la page projet, surface publication.
La grille de résultats prend la hauteur restante comme Exécution : flex 1 1 0 %, minmax(0, 1fr), défilement interne des deux panneaux. Aucune hauteur constante, aucun offset compensatoire, aucune hauteur propre à Chantiers360.
Travail conserve sa grille et son compositeur. Exécution n'est pas modifiée.

Mesures CSS px, DPR 1, police calculée inter, ui-sans-serif, system-ui, sans-serif :

- Avant, build S3VsJWX, 1680×970 : dossier x 739, y 236, largeur 903, hauteur 688, marge 46.
- Après, build MQQwPq3w, 1680×970 : liste x 284 largeur 437, dossier x 739 largeur 903, hauteur 718, marge 16. Défilement interne actif. Positions horizontales inchangées.
- Après, 1680×1200 : hauteur 948, marge 16, défilement interne inactif.
- Après, 1280×900 : hauteur 648, marge 16, défilement interne actif. Les largeurs changent avec le viewport.
- Exécution, DEV build 8RD, 1680×970 : liste x 284 largeur 553, détail x 855 largeur 787, hauteur 718, marge 16.
- Résultats, DEV publiée build blJO5cMX, 1680×970 : liste et dossier y 236, hauteur 718, marge 16.
- Travail : marge du compositeur 16 aux trois viewports. Marge de la conversation 166,8 parce que le compositeur occupe le bas.

Le bandeau d'indisponibilité est dans le panneau et ne crée pas une seconde marge.

## UX-06 — registre

Propriétaire : CursorRealizationSurface.tsx. Appelant : RealizationBilan via la même surface.
Le regroupement existant dossierGroups est conservé. Le registre utilise details et summary, les classes fig-exec-intervention, fig-tree-row et fig-tree-chevron, et un séparateur fig-results-list-rule.
En-tête : « Bilans disponibles », compteur réel, « Dossiers disponibles, regroupés par intervention ».
L'intervention du bilan sélectionné s'ouvre une fois. Un repli manuel n'est pas rouvert et ne change pas le bilan sélectionné.
Les dossiers PREPARED non disponibles restent exclus. Les interventions sans rattachement restent sous la clé unattached.
Preuve navigateur : fixture à 5 bilans, deux interventions, versions EX-007 V2 et EX-006 V1, un historique non rattaché, un dossier indisponible absent. res-007 reste sélectionné après fermeture de int-01.
DEV Chantiers360, lecture seule : « 1 bilan », intervention « Note publiée et trois restitutions », enfant « rctr_cgw_f6016c5a-f67a-4e5d-8468-e276a97642b6 · V1 », « Exécution observée comme terminée ». Aucun jeton SDK.

## UX-07 — consultation

Propriétaire : RealizationBilan.tsx, PieceConsultations. Lecteur Git unique : readHeldProduction dans CursorRealizationSurface.tsx.
Appelants : les onglets Livrables et tests et Git & pièces, et le suivi d'exécution qui réutilise le même lecteur.
Rapport consultable seulement si le texte original est détenu et l'accès n'est pas inaccessible, non identifié ou non collecté.
Handoff consultable seulement si le texte est détenu et l'accès courant est authorized.
Productions consultables seulement si le commit est détenu et l'accès est authorized. La lecture demande le dépôt lié puis le fichier au ref du commit, jamais la branche courante.
Preuve navigateur : ouverture du rapport « Rapport SDK d'exemple. Cette synthèse ne vaut pas conformité. », retour au bilan, puis lecture de horizon/app/validation.ts au commit 9a7c2d1e4b80. La phrase transitoire « Lecture du fichier au commit immuable. » est suivie du refus « Aucun dépôt lié ne permet la lecture. » Aucun contenu inventé.
Réserve : un corps de fichier réellement autorisé n'a pas été ouvert sur DEV. Le mandat interdit une lecture métier et un appel GitHub réel pendant ce cycle.

## SEC-01 — confidentialité indirecte

Propriétaires : derived-consultation.ts, knowledge/service.ts, conversation/service.ts.
Appelant produit : le tour conversationnel, puis listMessages, le replay et le contexte de connaissance.
Le tour conserve dans resultJson les identifiants d'exécution réellement mobilisés : rattachement direct, rattachements directs des réponses présentes dans la fenêtre de contexte, et acquis Nora sélectionnés pour le tour. Ce champ est additif. Aucune migration.
La consultation masque la réponse entière si l'un de ces dossiers n'est plus consultable. Un message sans pièce jointe n'est pas traité comme indépendant. L'héritage ne recopie pas la liste mobilisée d'un tour précédent : il relit uniquement le rattachement direct. Une autre préparation qui n'a pas reçu la source reste visible.
Si les droits changent après l'écriture et avant la projection, beforeProjection masque la réponse renvoyée. Le message stocké demeure.
T4 et le scénario S1 passent. « vagues successives » est retenu après révocation parce que cette réponse s'appuyait sur le tour rattaché. L'hypothèse indépendante d'une autre préparation reste visible. Le stockage conserve le texte.
Nora LIVE n'a pas été appelée.

## Acceptation

| AC | Correction | Propriétaire | Appelant | Preuve | Verdict | Réserve |
| --- | --- | --- | --- | --- | --- | --- |
| AC-01 | Hauteur utile | studio-shell.css | page projet | mesures 16 px, trois viewports et DEV | BROWSER PROVEN | écart volontaire aux rectangles 688 px |
| AC-02 | Registre dépliable | CursorRealizationSurface.tsx | surface résultats | fixture et Chantiers360 | BROWSER PROVEN | pas de second dossier réel multi-intervention |
| AC-03 | Consultation | RealizationBilan.tsx et readHeldProduction | livrables et Git | rapport ouvert, refus au SHA exact | BROWSER PROVEN | corps Git autorisé non ouvert sur DEV |
| AC-04 | Confidentialité indirecte | derived-consultation.ts et service.ts | tour, replay, contexte | T4 et S1, 10 tests | DETERMINISTIC PROVEN | Nora LIVE non appelée |
| AC-05 | Non-régression | composants communs | sept compositions | archive c4-workspace-ergonomics | BROWSER PROVEN sur les captures | pas de campagne F2 globale |
| AC-06 | Livraison | candidat c1be7469 | DEV 3100 | SHA distant, build, empreinte | BROWSER PROVEN | CI non exécutée par mandat |

## Tests

- tests/unit/derived-consultation-mobilized.test.ts
- tests/integration/studio-c3-finalization.pg.test.ts
- 10 tests, code 0, durée 4,32 s, début 2026-12-01T22:59:31Z. PostgreSQL isolé du harness. provider_contacted NO.
- tsc : 16 diagnostics historiques, tous hors du diff. Aucun diagnostic nouveau.
- Les quatre échecs de ml5-c4-triple-restitution ne sont pas rouverts. Leurs propriétaires ne sont pas dans le diff. Ils ne sont pas déclarés prouvés.

## Identité DEV

URL : http://127.0.0.1:3100. PID : 5291. Build : blJO5cMXqVEPS3HLDeQkI.
SHA servi : c1be74692d3056d666984875edc70210cf8f5acb.
Lane DEV. cursor=LIVE. github=REAL. startupHold=historical.
SFIA_BOOT_DEFER_NORA=0. SFIA_AUTONOMOUS_NORA_AVIS=0. SFIA_D8_COGNITIVE_CRITERIA_LIVE=0.
SFIA_REALIZATION_ANALYSIS_LIVE non activé. STUDIO_NORA_SIMULATED_PROVIDER=1.
PostgreSQL 5433. Schéma 031. Version 0.0.0-dev.
Empreinte historique : 51 tentatives, e59b59171ba373ad06121f4698482c6c.
Incident efx_44455488-c152-43ea-899d-039f8e2bff7b : AMBIGUOUS, 2026-12-01T17:07:54.958Z.
RECETTE : http://127.0.0.1:3200, PID 68594, non modifiée.
Build visuel isolé : http://127.0.0.1:3110, PID 3584, MQQwPq3wElHqK--m_iqHm.
Smoke : login 200, registre lu, aucun POST métier.

## Rollback

Build précédemment servi : 8RD_x6A59OqI9ERFNbDsa.
Copie : /Users/morris/Projects/sfia-dev-runtime-rollback-8RD_x6A59OqI9ERFNbDsa/.
Rollbacks antérieurs conservés : 64Dkn-5GRdiXEMwlr1atx et YYy1MGYLWHtuS_rb5-myr.

## Archive visuelle

/Users/morris/Projects/sfia-wt-next-ml5-20261123/.tmp-sfia-review/c4-workspace-ergonomics/
Build visuel : MQQwPq3wElHqK--m_iqHm. Capturé le 2026-12-01T23:02:02.250Z. Chromium, DPR 1.
Les documents construction/ ont été ajoutés après la capture et ne changent pas le bundle web.
Les binaires ne sont pas publiés. Aucun overlay pixel régional n'a été produit. La comparaison avant/après repose sur les mesures et sur before-12.08.png.

Empreintes SHA-256 :

- 12.08.png : 72c506e1d69aac649918e33bddcc46ba6b7f85bb1e908d16e882944255c3d98d
- 12.08b.png : d999c5a0fd006ad53afac163211b193368beccd82569de789cc5cc3059cfddb7
- 12.09.png : 5c94322f48ea2cbb2398dbc81b494dceea1ddef2c4bf25870ed33a3c3b96d7ad
- 12.11.png : 39a2088ea335cc071db31c55d9968596f709cedfe70c380193f93c2e30af2c29
- 12.12.png : 46767350cc797f7688186c0bbad7c2eea4a938d691b8a83f49dfb80c435c6b6c
- 12.13.png : d9ab78bd4f343dcf018de6d0ed69e0f000896130a4235c0dd59cb49162ad5a0f
- 12.17.png : f1716749b45972669bee2060b982251b69719884416d09c19b186d5b9e74457c
- 12.08-incomplete.png : a40aaf13c56fc034b1f1d7d5fe10fb11f18eb89c215bc5a6075a531ba5cab247
- 12.08-register-open.png : 96941e690ff268c9abbaec7ceefd1ff9fe709d4057175d6605aad09e65ad510b
- 12.12-report.png : 021cde273bd55fa9c4aaf8533b85aee99f2ed368e6e9a99840ec4aa725186555
- 12.12-production.png : 612b395441cf5f1d0909c71ac9a0fd0ae18de652191cc1fe8c93e49cfabe681e
- before-12.08.png : 24066a3f0e15a6b82a60d16d670abd20ae23b379fa25cd102fca10bcaa51728d

## Réserves

- Corps Git autorisé non ouvert sur DEV.
- Nora LIVE non appelée. DETERMINISTIC PROVEN n'est pas READY FOR REAL.
- Pas de campagne F2 globale. Écart volontaire de hauteur par rapport aux rectangles 688 px.
- Quatre échecs historiques de ml5-c4-triple-restitution laissés à la qualification intégrée.
- CI NOT RUN — BY MANDATE.
- Les sections de conception v0.19 n'ont pas été relues dans ce cycle.

## Verdict

LOT 3 / C4 — READY WITH DOCUMENTED RESERVES

Les quatre corrections sont construites, les preuves ciblées existent, le candidat exact est servi et ce pack est le document à publier. L'acceptation reste à Morris. Aucun GO C5 ou R6.

## Diff exact depuis 28dbc7b6

15 fichiers, 663 insertions, 51 suppressions. Les lignes de contexte vides du diff sont écrites [blank-context] pour passer git diff --check.


```
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 6e97eaed..8c8fa70e 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-12-01-ML5-L3-C4-WORKSPACE-ERGONOMICS
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV only — hauteur utile, registre dépliable, consultation des pièces, dépendances indirectes
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `28dbc7b6251936b4bf393667037f2d50746c8ab0`
+- **commit**: `fix(next): complete workspace ergonomics and evidence access`. Le SHA résultant est consigné dans le handoff.
+- **schema_revision**: inchangé, `031`. Aucune migration.
+- **scope**: les panneaux de résultats prennent la hauteur disponible, avec la même marge basse de 16 CSS px que l'exécution. Le registre des bilans se déplie par intervention. Les pièces détenues se consultent par les lecteurs existants, au commit enregistré. Une réponse qui a reçu une source de réalisation dans son contexte ou dans un acquis sélectionné est masquée après révocation.
+- **mesures**: viewport 1680×970, 1680×1200 et 1280×900. Marge basse des résultats 16 CSS px, hauteur 718 / 948 / 648. Exécution de référence, marge 16, hauteur 718. Build visuel `.next-e2e` `MQQwPq3wElHqK--m_iqHm`.
+- **reserves**: la hauteur 688 px des maquettes n'est plus la cible. Pas de conformité pixel globale. Nora LIVE non appelée. CI NOT RUN — BY MANDATE. NO RELEASE.
+- **classe**: NO RELEASE · `0.0.0-dev` · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-01-ML5-L3-C4-FINALIZATION
[blank-context]
 - **date_local**: 2026-12-01 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 462acac5..a1d30322 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -1,4 +1,8 @@
[blank-context]
+## Espaces projet — ergonomie C4, 1er décembre 2026
+
+Les panneaux de Résultats & preuves occupent la hauteur restante de l'espace, avec la marge basse de 16 CSS px déjà utilisée par Exécution. Un bandeau d'état réduit cette hauteur au lieu d'ajouter une seconde marge. Le registre reprend le dépliage par intervention : le bilan sélectionné ouvre son groupe, le repli ne change pas la sélection, et un dossier non disponible n'est pas listé. Depuis Livrables et Git, le rapport SDK, le handoff et les productions détenus s'ouvrent dans le bilan. Une production est lue au commit enregistré. Une pièce absente ou retirée n'a pas de lien. Un tour sans pièce jointe reste dépendant si son contexte contenait une réponse liée à une réalisation ou si un acquis sélectionné porte cette provenance. Le contenu est masqué à la consultation. Une autre conversation du projet, qui n'a pas reçu cette source, reste visible. Le stockage n'est pas effacé.
+
 ## Résultats et preuves — finalisation C4, 1er décembre 2026
[blank-context]
 Une réponse de Nora liée à une réalisation n'est plus restituée par correspondance littérale. Si le tour est lié à une tentative dont l'accès courant est refusé, la réponse entière est masquée, le stockage reste, et un message ou une connaissance sans ce lien restent visibles. Le registre n'affiche plus un jeton `SDK_OBSERVED_*` : une fin observée n'est pas une conformité. Les quatre onglets se répartissent sur la largeur du dossier. Une version historique n'est consultable que si ses rubriques ont été conservées, et cette lecture ne relance rien. Un handoff absent ne reçoit pas de lien. Le panneau de contexte du retour Nora est le même composant dans la page et dans le harness.
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 5c70469e..e9ea867b 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -1,3 +1,4 @@
+| 2026-12-01 | Ergonomie des espaces projet | Hauteur utile alignée sur l'exécution, registre dépliable, consultation des pièces détenues, dépendance indirecte masquée | Revue Morris de la finalisation UX |
 | 2026-12-01 | Finalisation convergence UX | Masquage d'une reformulation, registre métier, onglets répartis, historique consultable, contexte Nora partagé | Revue Morris de la finalisation C4 |
 | 2026-12-01 | Convergence résultats et preuves | Sept références v0.19, registre par intervention, critères en variante, retour Nora retirable, rectangles stables à 0 CSS px | Revue Morris de C4 |
 | 2026-12-01 | Finalisation continuité de projet | Identité de tour stable, snapshot sélectionné relu au point d'effet, lecteurs du dossier sur le tour, acquis étayé sans faux fait | Revue Morris avant C4 |
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 47894f87..8b1cb78f 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -35,6 +35,8 @@ import {
   type RealizationAnalysisView,
   type BilanDossierStructured,
   type BilanTab,
+  type HeldPieceFile,
+  type HeldPieces,
 } from "./RealizationBilan";
 import type { D8Rubric } from "@/domains/proofs/cursor-qualify";
[blank-context]
@@ -239,6 +241,84 @@ export type ResultsReferencePreview = {
   };
 };
[blank-context]
+function heldPiecesForAttempt(attempt: AttemptRow, heldHandoff: string | null): HeldPieces {
+  const triple = attempt.live.tripleRestitution;
+  const reportText = attempt.live.sdkOriginalReport?.originalText?.trim() || null;
+  const reportAccess = triple?.sdk.currentAccess ?? null;
+  const reportBlocked =
+    reportAccess === "inaccessible" || reportAccess === "unidentified" || reportAccess === "not_collected";
+  const reportConsultable = Boolean(reportText) && !reportBlocked;
+  const handoffText = (triple?.handoffMarkdown ?? heldHandoff)?.trim() || null;
+  const handoffAccess = triple?.handoff.currentAccess ?? null;
+  const handoffConsultable = Boolean(handoffText) && handoffAccess === "authorized";
+  const commitSha = triple?.productions.commitSha ?? null;
+  const productionAccess = triple?.productions.currentAccess ?? null;
+  const productionConsultable = Boolean(commitSha) && productionAccess === "authorized";
+  const files = (triple?.productionRefs ?? []).filter(
+    (item) =>
+      item.reason !== "SDK_NATIVE_REFERENCE" &&
+      item.reason !== "MANIFEST_SELF_REFERENCE" &&
+      item.reason !== "MANIFEST_SELF_REFERENCE_WITHOUT_SHA",
+  );
+  return {
+    report: {
+      key: "report",
+      label: "Rapport SDK original",
+      identity: attempt.live.sdkOriginalReport?.contentFingerprint
+        ? `Empreinte ${attempt.live.sdkOriginalReport.contentFingerprint}`
+        : "Empreinte non établie",
+      availability: restitutionAvailabilityLabel(triple?.sdk.availability),
+      consultable: reportConsultable,
+      reason: reportConsultable
+        ? ""
+        : reportAccess === "inaccessible"
+          ? "Accès retiré. La pièce n'est pas restituée."
+          : "Rapport non détenu. Aucun lien n'est proposé.",
+      text: reportConsultable ? reportText : null,
+    },
+    handoff: {
+      key: "handoff",
+      label: "Review Handoff métier",
+      identity: triple?.handoff.commitSha ? `Commit ${triple.handoff.commitSha}` : "Commit non établi",
+      availability: restitutionAvailabilityLabel(triple?.handoff.availability),
+      consultable: handoffConsultable,
+      reason: handoffConsultable
+        ? ""
+        : handoffAccess === "inaccessible"
+          ? "Accès retiré. La pièce n'est pas restituée."
+          : "Handoff non détenu. Aucun lien n'est proposé.",
+      text: handoffConsultable ? handoffText : null,
+      commitSha: triple?.handoff.commitSha ?? null,
+    },
+    productions: {
+      key: "productions",
+      label: "Productions Git",
+      identity: commitSha ? `Commit ${commitSha}` : "Commit de réalisation non établi",
+      availability: restitutionAvailabilityLabel(triple?.productions.availability),
+      consultable: productionConsultable,
+      reason: productionConsultable
+        ? ""
+        : productionAccess === "inaccessible"
+          ? "Accès retiré. La pièce n'est pas restituée."
+          : "Production non détenue au commit de réalisation. La branche courante n'est pas lue à sa place.",
+      text: null,
+      commitSha,
+      files: files.map((item) => ({
+        path: item.path,
+        commitSha: item.commitSha,
+        availability: restitutionAvailabilityLabel(item.availability),
+        currentAccess:
+          item.currentAccess === "authorized" ||
+          item.currentAccess === "inaccessible" ||
+          item.currentAccess === "unidentified" ||
+          item.currentAccess === "not_collected"
+            ? item.currentAccess
+            : null,
+      })),
+    },
+  };
+}
+
 function dossierGroups(attempts: AttemptRow[], contracts: ContractRow[]) {
   const groups = new Map<string, AttemptRow[]>();
   for (const attempt of attempts) {
@@ -324,6 +404,8 @@ export function CursorRealizationSurface(props: {
   const productionReadToken = useRef(0);
   const [contractOpen, setContractOpen] = useState<Record<string, boolean>>({});
   const [interventionOpen, setInterventionOpen] = useState<Record<string, boolean>>({});
+  const [resultsOpen, setResultsOpen] = useState<Record<string, boolean>>({});
+  const openedResultsIntervention = useRef<string | null>(null);
   const [versionOpen, setVersionOpen] = useState<Record<string, boolean>>({});
   const notifyInspection = props.onInspectionChange;
   const notifyInstruction = props.onInstructionChange;
@@ -450,6 +532,52 @@ export function CursorRealizationSurface(props: {
     }
   }, [mode, attempts]);
[blank-context]
+  useEffect(() => {
+    if (mode !== "results" || !selectedAttempt) return;
+    const contract = contracts.find((item) => item.id === selectedAttempt.plan.contractId);
+    const key = contract?.interventionId || "unattached";
+    const mark = `${selectedAttempt.attemptId}:${key}`;
+    if (openedResultsIntervention.current === mark) return;
+    openedResultsIntervention.current = mark;
+    setResultsOpen((prev) => ({ ...prev, [key]: true }));
+  }, [mode, selectedAttempt, contracts]);
+
+  const readHeldProduction = useCallback((
+    attemptId: string,
+    repository: string | null,
+    item: HeldPieceFile,
+  ) => {
+    void (async () => {
+      if (!item.commitSha || item.currentAccess !== "authorized") return;
+      const token = productionReadToken.current + 1;
+      productionReadToken.current = token;
+      setProductionReading("Lecture du fichier au commit immuable.");
+      const linksResponse = await fetch(`/api/projects/${props.projectId}/git/links`);
+      const linksBody = await linksResponse.json().catch(() => ({})) as {
+        links?: Array<{ repositoryId?: string; fullName?: string }>;
+      };
+      if (productionReadToken.current !== token) return;
+      const link = (linksBody.links ?? []).find((candidate) => candidate.fullName === repository);
+      if (!linksResponse.ok || !link?.repositoryId) {
+        setProductionReading(`Référence conservée : ${item.path} @ ${item.commitSha}. Aucun dépôt lié ne permet la lecture.`);
+        return;
+      }
+      const query = new URLSearchParams({
+        repositoryId: link.repositoryId,
+        path: item.path,
+        ref: item.commitSha,
+      });
+      const fileResponse = await fetch(`/api/projects/${props.projectId}/git/file?${query.toString()}`);
+      const fileBody = await fileResponse.json().catch(() => ({})) as { content?: string };
+      if (productionReadToken.current !== token) return;
+      setProductionReading(
+        fileResponse.ok && fileBody.content
+          ? fileBody.content
+          : `Lecture refusée pour ${item.path} @ ${item.commitSha}.`,
+      );
+    })();
+  }, [props.projectId]);
+
   /** Consultation only. The server supervisor owns observation. */
   useEffect(() => {
     const open = attempts.some(
@@ -1202,27 +1330,7 @@ export function CursorRealizationSurface(props: {
           productionReading={productionReading}
           onPanel={setFollowPanel}
           onReadProduction={(item: FollowupProduction) => {
-            void (async () => {
-              if (!item.commitSha || item.currentAccess !== "authorized") return;
-              const token = productionReadToken.current + 1;
-              productionReadToken.current = token;
-              const attemptId = followedAttempt.attemptId;
-              const projectId = props.projectId;
-              setProductionReading("Lecture du fichier au commit immuable.");
-              const linksResponse = await fetch(`/api/projects/${projectId}/git/links`);
-              const linksBody = await linksResponse.json().catch(() => ({})) as { links?: Array<{ repositoryId?: string; fullName?: string }> };
-              if (productionReadToken.current !== token) return;
-              const link = (linksBody.links ?? []).find((candidate) => candidate.fullName === repository);
-              if (!linksResponse.ok || !link?.repositoryId) {
-                setProductionReading(`Référence conservée : ${item.path} @ ${item.commitSha}. Aucun dépôt lié ne permet la lecture.`);
-                return;
-              }
-              const query = new URLSearchParams({ repositoryId: link.repositoryId, path: item.path, ref: item.commitSha });
-              const fileResponse = await fetch(`/api/projects/${projectId}/git/file?${query.toString()}`);
-              const fileBody = await fileResponse.json().catch(() => ({})) as { content?: string };
-              if (productionReadToken.current !== token || followedAttemptId !== attemptId) return;
-              setProductionReading(fileResponse.ok && fileBody.content ? fileBody.content : `Lecture refusée pour ${item.path} @ ${item.commitSha}.`);
-            })();
+            readHeldProduction(followedAttempt.attemptId, repository, item);
           }}
           onAction={(action: FollowupAction) => {
             if (action === "stop") void requestStop(followedAttempt.attemptId);
@@ -2104,16 +2212,38 @@ export function CursorRealizationSurface(props: {
             <p className="fig-results-list-sub">
               Dossiers disponibles, regroupés par intervention
             </p>
+            <hr className="fig-results-list-rule" />
             {listedDossiers.length === 0 ? (
               <p className="muted">Aucun bilan pour ce projet.</p>
             ) : (
               [...dossierGroups(listedDossiers, contracts).entries()].map(([interventionId, rows]) => (
-                <section key={interventionId} className="fig-results-intervention" data-testid={`results-intervention-${interventionId}`}>
-                  <p className="fig-results-intervention-title">
-                    {interventionId === "unattached"
-                      ? "Sans intervention identifiée"
-                      : interventionTitle.get(interventionId) || "Intervention"}
-                  </p>
+                <details
+                  key={interventionId}
+                  className="fig-exec-intervention fig-results-intervention"
+                  data-testid={`results-intervention-${interventionId}`}
+                  open={resultsOpen[interventionId] === true}
+                  onToggle={(event) => {
+                    const next = event.currentTarget.open;
+                    setResultsOpen((prev) =>
+                      prev[interventionId] === next ? prev : { ...prev, [interventionId]: next },
+                    );
+                  }}
+                >
+                  <summary className="fig-tree-row fig-tree-row-intervention">
+                    <span className="fig-tree-chevron" aria-hidden="true" />
+                    <span className="fig-tree-body">
+                      <span className="fig-tree-meta-line">
+                        <span className="fig-tree-title">
+                          {interventionId === "unattached"
+                            ? "Sans intervention identifiée"
+                            : interventionTitle.get(interventionId) || "Intervention"}
+                        </span>
+                        <span className="fig-tree-count">
+                          {rows.length} bilan{rows.length === 1 ? "" : "s"}
+                        </span>
+                      </span>
+                    </span>
+                  </summary>
                   <ul className="fig-results-bilans-ul">
                     {rows.map((a) => {
                       const selected = selectedAttempt?.attemptId === a.attemptId;
@@ -2153,7 +2283,7 @@ export function CursorRealizationSurface(props: {
                       );
                     })}
                   </ul>
-                </section>
+                </details>
               ))
             )}
             <p className="fig-travail-viewer-meta">
@@ -2192,6 +2322,16 @@ export function CursorRealizationSurface(props: {
                 }}
                 history={bilan.history}
                 heldHandoff={bilan.heldHandoff}
+                pieces={heldPiecesForAttempt(selectedAttempt, bilan.heldHandoff ?? null)}
+                productionReading={productionReading}
+                onReadProduction={(file) => {
+                  const repository =
+                    selectedAttempt.live.tripleRestitution?.productions.repository ??
+                    selectedAttempt.live.tripleRestitution?.handoff.repository ??
+                    focusContract?.body.gitScope?.repositoryFullName ??
+                    null;
+                  readHeldProduction(selectedAttempt.attemptId, repository, file);
+                }}
                 initialSynthesisVariant={props.referencePreview?.variant}
                 identity={{
                   interventionLabel: focusIntervention,
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
index db4d28ab..d18aff63 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
@@ -1,6 +1,7 @@
 "use client";
[blank-context]
 import { useState } from "react";
+import { SafeMarkdown } from "@/components/SafeMarkdown";
[blank-context]
 /**
  * ML5 — Bilan (frames 12.08 / 12.08b / 12.11 / 12.12 / 12.13).
@@ -21,6 +22,29 @@ export const BILAN_TAB_LABELS = {
[blank-context]
 export type BilanTab = keyof typeof BILAN_TAB_LABELS;
[blank-context]
+export type HeldPieceKey = "report" | "handoff" | "productions";
+
+export type HeldPieceFile = {
+  path: string;
+  commitSha: string | null;
+  availability: string;
+  currentAccess?: "authorized" | "inaccessible" | "unidentified" | "not_collected" | null;
+};
+
+export type HeldPiece = {
+  key: HeldPieceKey;
+  label: string;
+  identity: string;
+  availability: string;
+  consultable: boolean;
+  reason: string;
+  text: string | null;
+  commitSha?: string | null;
+  files?: HeldPieceFile[];
+};
+
+export type HeldPieces = Record<HeldPieceKey, HeldPiece>;
+
 export type BilanDossierStructured = {
   attemptId: string;
   contractId?: string | null;
@@ -212,6 +236,70 @@ function CriteriaAndHistory(props: {
   );
 }
[blank-context]
+function PieceConsultations(props: {
+  pieces: HeldPieces;
+  productionReading?: string | null;
+  onReadProduction?: (file: HeldPieceFile) => void;
+}) {
+  const [open, setOpen] = useState<HeldPieceKey | null>(null);
+  const piece = open ? props.pieces[open] : null;
+  if (piece) {
+    const files = (piece.files ?? []).filter((file) => file.currentAccess === "authorized" && file.commitSha);
+    return (
+      <article className="fig-proof-card fig-results-piece-reading" data-testid={`bilan-piece-${piece.key}`}>
+        <p className="fig-proof-card-rubrique">{piece.label}</p>
+        <p className="fig-cv-meta">{piece.identity} · {piece.availability}</p>
+        {piece.consultable && piece.text ? (
+          <div className="fig-followup-reader">
+            <SafeMarkdown content={piece.text} />
+          </div>
+        ) : null}
+        {piece.key === "productions" ? (
+          <ul className="fig-followup-files">
+            {files.length === 0 ? <li>Aucun fichier Git produit identifié à ce commit.</li> : files.map((file) => (
+              <li key={`${file.path}-${file.commitSha}`}>
+                <span>{file.path}</span>
+                <span>{file.commitSha}</span>
+                <button type="button" className="fig-followup-quiet" data-testid={`bilan-read-production-${file.path}`} onClick={() => props.onReadProduction?.(file)}>
+                  Consulter
+                </button>
+              </li>
+            ))}
+          </ul>
+        ) : null}
+        {piece.key === "productions" && props.productionReading ? (
+          <pre className="fig-followup-raw" data-testid="bilan-production-reading">{props.productionReading}</pre>
+        ) : null}
+        {!piece.consultable ? <p className="fig-cv-meta">{piece.reason}</p> : null}
+        <button type="button" className="fig-cv-link" data-testid="bilan-piece-back" onClick={() => setOpen(null)}>
+          Retour au bilan
+        </button>
+      </article>
+    );
+  }
+  return (
+    <ul className="fig-results-piece-list" data-testid="bilan-pieces">
+      {(Object.keys(props.pieces) as HeldPieceKey[]).map((key) => {
+        const item = props.pieces[key];
+        return (
+          <li key={key} className="fig-results-piece" data-testid={`bilan-piece-row-${key}`}>
+            <strong>{item.label}</strong>
+            <span>{item.identity}</span>
+            <span>{item.availability}</span>
+            {item.consultable ? (
+              <button type="button" className="fig-cv-link" data-testid={`bilan-consult-${key}`} onClick={() => setOpen(key)}>
+                Consulter
+              </button>
+            ) : (
+              <span data-testid={`bilan-piece-absent-${key}`}>{item.reason}</span>
+            )}
+          </li>
+        );
+      })}
+    </ul>
+  );
+}
+
 function rubricText(
   byKey: Map<string, D8Rubric>,
   key: D8Rubric["key"],
@@ -270,6 +358,9 @@ export function RealizationBilan(props: {
   onDiscussWithNora?: () => void;
   history?: HeldHistory[];
   heldHandoff?: string | null;
+  pieces?: HeldPieces | null;
+  productionReading?: string | null;
+  onReadProduction?: (file: HeldPieceFile) => void;
   initialSynthesisVariant?: "bilan" | "criteres";
   identity?: {
     interventionLabel?: string | null;
@@ -655,6 +746,17 @@ export function RealizationBilan(props: {
             <p className="fig-cv-meta" data-testid="bilan-rubric-evaluation">
               {rubricText(byKey, "evaluation", "Évaluation : non étayée.")}
             </p>
+            <p className="fig-cv-meta">
+              Une trace n&apos;est consultable que si elle est détenue. Un test seulement déclaré ne reçoit pas de lien.
+            </p>
+            {props.pieces ? (
+              <PieceConsultations
+                key={props.activeTab}
+                pieces={props.pieces}
+                productionReading={props.productionReading}
+                onReadProduction={props.onReadProduction}
+              />
+            ) : null}
           </section>
         </div>
       ) : null}
@@ -679,7 +781,14 @@ export function RealizationBilan(props: {
                 `Intégrité : ${d?.integrityHash ?? "non établie"}`,
               ]}
             />
-            {props.heldHandoff ? (
+            {props.pieces ? (
+              <PieceConsultations
+                key={props.activeTab}
+                pieces={props.pieces}
+                productionReading={props.productionReading}
+                onReadProduction={props.onReadProduction}
+              />
+            ) : props.heldHandoff ? (
               <article className="fig-proof-card" data-testid="bilan-held-handoff">
                 <p className="fig-proof-card-rubrique">HANDOFF DÉTENU</p>
                 <pre className="fig-followup-raw">{props.heldHandoff}</pre>
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 04d88421..1eadb9dc 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -7958,6 +7958,12 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   font-size: 12px;
   color: #a3b0c7;
 }
+.fig-results-list-rule {
+  height: 1px;
+  margin: 14px 0 12px;
+  border: 0;
+  background: #2b3850;
+}
 .fig-results-intervention-title {
   margin: 0;
   font-size: 12px;
@@ -7972,12 +7978,34 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
 }
 .fig-results-bilans-ul {
   list-style: none;
-  margin: 0;
-  padding: 0 0 0 14px;
+  margin: 4px 0 0;
+  padding: 0 0 0 28px;
   display: flex;
   flex-direction: column;
   gap: 6px;
 }
+.fig-results-piece-list {
+  list-style: none;
+  margin: 14px 0 0;
+  padding: 0;
+  display: flex;
+  flex-direction: column;
+  gap: 8px;
+}
+.fig-results-piece {
+  display: flex;
+  flex-wrap: wrap;
+  align-items: baseline;
+  justify-content: space-between;
+  gap: 8px 12px;
+  padding: 10px 12px;
+  border: 1px solid #2b3850;
+  border-radius: 10px;
+  background: #1b2639;
+}
+.fig-results-piece strong { color: #f3f5ff; font-size: 13px; }
+.fig-results-piece span { color: #a3b0c7; font-size: 12px; }
+.fig-results-piece-reading { margin-top: 12px; }
 .fig-results-bilan-card {
   display: flex;
   flex-direction: column;
diff --git a/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts b/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
index ce13701f..a28a5434 100644
--- a/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
@@ -209,17 +209,52 @@ export function resultsReferencePreview(frame: string, incomplete: boolean): Res
     exampleAttempt("res-006", "ex-006", "EX-006", 1, "Exécution terminée · analyse disponible"),
     exampleAttempt("res-005", "ex-005", "EX-005", 1, "Exécution terminée · qualification partielle"),
     exampleAttempt("res-003", "ex-003", "EX-003", 1, "Exécution terminée · analyse disponible"),
+    exampleAttempt("res-hist", "ex-hist", "EX-HIST", 1, "Exécution terminée · rattachement non identifié"),
+    {
+      ...exampleAttempt("res-absent", "ex-absent", "EX-ABS", 1, "Préparation"),
+      status: "PREPARED",
+      live: { lastActivitySummary: "Préparation" },
+    },
   ];
+  const heldAttempts = incomplete
+    ? attempts
+    : attempts.map((attempt) => ({
+        ...attempt,
+        live: {
+          ...attempt.live,
+          sdkOriginalReport: {
+            originalText: "Rapport SDK d'exemple. Cette synthèse ne vaut pas conformité.",
+            contentFingerprint: "fp-sdk-exemple",
+            receivedAt: END,
+          },
+          tripleRestitution: attempt.live.tripleRestitution
+            ? {
+                ...attempt.live.tripleRestitution,
+                handoffMarkdown: "Review Handoff d'exemple, détenu pour la consultation.",
+                productionRefs: [
+                  {
+                    path: "horizon/app/validation.ts",
+                    commitSha: "9a7c2d1e4b80",
+                    availability: "publication_observed",
+                    currentAccess: "authorized",
+                  },
+                ],
+              }
+            : attempt.live.tripleRestitution,
+        },
+      }));
   const contracts = [
     exampleContract("ex-007", "EX-007", 2, "int-01", "Contrôler les erreurs de validation"),
     exampleContract("ex-006", "EX-006", 1, "int-01", "Compléter les tests de régression"),
     exampleContract("ex-005", "EX-005", 1, "int-02", "Examiner la migration de données"),
     exampleContract("ex-003", "EX-003", 1, "int-03", "Actualiser les contrats API"),
+    exampleContract("ex-hist", "EX-HIST", 1, "", "Historique sans intervention"),
+    exampleContract("ex-absent", "EX-ABS", 1, "int-01", "Dossier non disponible"),
   ];
   return {
     tab,
     variant: frame === "12.08b" ? "criteres" : "bilan",
-    attempts,
+    attempts: heldAttempts,
     contracts,
     interventions: [
       { id: "int-01", title: "INT-01 · Fiabiliser les validations", status: "active" },
diff --git a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
index 6f7b519e..9a394b98 100644
--- a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
+++ b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
@@ -335,15 +335,15 @@ html.studio-shell-lock body {
   grid-template-rows: minmax(0, 1fr);
 }
 .studio-shell-main[data-realization-layout="1"] .fig-results-split {
-  flex: 0 0 688px;
-  height: 688px;
+  flex: 1 1 0%;
+  height: auto;
   min-height: 0;
   overflow: hidden;
   grid-template-rows: minmax(0, 1fr);
 }
 .studio-shell-main[data-realization-layout="1"] .fig-results-bilans-list,
 .studio-shell-main[data-realization-layout="1"] .fig-results-dossier {
-  height: 688px;
+  height: auto;
   min-height: 0;
   overflow: auto;
 }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/provider-simulated-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/provider-simulated-qualification.ts
index bc15fc60..6c9c7699 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/provider-simulated-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/provider-simulated-qualification.ts
@@ -56,6 +56,9 @@ export const SIM_PROMPTS = {
   S12: "SIM_INVALID_SCHEMA_PROBE",
   C3: "Prépare la suite pour corriger les écarts identifiés dans le bilan joint.",
   C4S: "Reformule le constat du bilan joint sans recopier son énoncé.",
+  C4I: "Poursuis à partir du constat déjà établi, sans nouvelle pièce.",
+  C4K: "Reprends l'acquis dérivé du dossier, sans pièce jointe nouvelle.",
+  C4N: "Décris uniquement un sujet indépendant de tout dossier de réalisation.",
 } as const;
[blank-context]
 const SCENARIOS: Record<string, NoraTurnQualification> = {
@@ -460,6 +463,27 @@ const SCENARIOS: Record<string, NoraTurnQualification> = {
     intents: [],
   }),
[blank-context]
+  [SIM_PROMPTS.C4I]: base({
+    goal: "Poursuivre sans nouvelle pièce",
+    replyDraft:
+      "La suite s'appuie sur le constat déjà établi pour le dossier, sans nouvelle pièce jointe.",
+    intents: [],
+  }),
+
+  [SIM_PROMPTS.C4K]: base({
+    goal: "Reprendre un acquis dérivé",
+    replyDraft:
+      "Cette reprise sélectionne l'acquis dérivé du dossier, sans pièce jointe nouvelle.",
+    intents: [],
+  }),
+
+  [SIM_PROMPTS.C4N]: base({
+    goal: "Rester indépendant du dossier",
+    replyDraft:
+      "Ce message traite d'un sujet indépendant et n'utilise aucun dossier de réalisation.",
+    intents: [],
+  }),
+
   [SIM_PROMPTS.C3]: base({
     goal: "Préparer une suite corrective à partir du bilan joint",
     replyDraft:
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
index a8014d0b..16f53606 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
@@ -23,9 +23,11 @@ import { resolveStudioRestitutionAccess } from "@/domains/proofs/studio-qualific
 export const continuityMutationHook: {
   beforeEffect: (() => Promise<void>) | null;
   beforeRead: (() => Promise<void>) | null;
+  beforeProjection: (() => Promise<void>) | null;
 } = {
   beforeEffect: null,
   beforeRead: null,
+  beforeProjection: null,
 };
[blank-context]
 /** Lines actually handed to the conductor for the latest resolved turn. Not a store. */
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index d5787ba0..51e00493 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -41,7 +41,9 @@ import {
 } from "@/domains/knowledge/service";
 import {
   dependentSelectionRestricted,
+  directAttemptIdFromStoredTurn,
   maskDependentTurn,
+  mergeMobilizedAttemptIds,
   redactRestrictedText,
   scrubRestrictedValue,
   WITHHELD_DERIVED_RESPONSE,
@@ -910,6 +912,11 @@ export type TurnResult = {
   turnProjection?: TurnProjection | null;
   /** Exact dossier selection of this turn. Replay must not replace it with a later snapshot. */
   realizationSelection?: string | null;
+  /**
+   * Realizations whose content was actually introduced into this turn.
+   * Absence of an attachment does not make the turn independent.
+   */
+  mobilizedAttemptIds?: string[];
 };
[blank-context]
 /**
@@ -1670,11 +1677,11 @@ export async function postUserMessageAndNora(
           snapshotRef: continuity.snapshotRef,
         })
       : [];
+  const contextMessages = existing
+    .filter((m) => m.status === "COMPLETE" && m.id !== reserved.userMessageId)
+    .slice(-6);
   const contextSnippets = [
-    ...existing
-      .filter((m) => m.status === "COMPLETE" && m.id !== reserved.userMessageId)
-      .slice(-6)
-      .map((m) => `${m.role}: ${m.content.slice(0, 200)}`),
+    ...contextMessages.map((m) => `${m.role}: ${m.content.slice(0, 200)}`),
     ...(continuity ? continuityContextSnippets(continuity) : []),
     ...readerLines,
   ];
@@ -1685,6 +1692,29 @@ export async function postUserMessageAndNora(
   const knowledgeForNora = await selectRelevantKnowledgeContext(pilotId, preparationId, content, {
     projectId: ctx.project?.id ?? null,
   });
+  const contextAssistantIds = new Set(
+    contextMessages.filter((message) => message.role === "assistant").map((message) => message.id),
+  );
+  const priorDirectAttemptIds: string[] = [];
+  if (contextAssistantIds.size > 0) {
+    const priorTurns = await db
+      .select({
+        assistantMessageId: conversationTurnCommands.assistantMessageId,
+        resultJson: conversationTurnCommands.resultJson,
+      })
+      .from(conversationTurnCommands)
+      .where(eq(conversationTurnCommands.conversationId, ctx.conversation.id));
+    for (const turn of priorTurns) {
+      if (!turn.assistantMessageId || !contextAssistantIds.has(turn.assistantMessageId)) continue;
+      const attemptId = directAttemptIdFromStoredTurn(turn.resultJson);
+      if (attemptId) priorDirectAttemptIds.push(attemptId);
+    }
+  }
+  const mobilizedAttemptIds = mergeMobilizedAttemptIds({
+    directSelection: selectionBinding,
+    priorDirectAttemptIds,
+    knowledgeAttemptIds: knowledgeForNora.mobilizedRealizationAttemptIds,
+  });
   let knowledgeResumeHints: Awaited<ReturnType<typeof selectRelevantKnowledgeContext>> | null =
     null;
[blank-context]
@@ -5452,6 +5482,7 @@ export async function postUserMessageAndNora(
       visualComposition: qualification.visualComposition,
     }),
     realizationSelection: selectionBinding || null,
+    mobilizedAttemptIds: mobilizedAttemptIds.length > 0 ? mobilizedAttemptIds : undefined,
   };
[blank-context]
   if (preparedContract?.contractId && resultPayload.turnProjection && ctx.project) {
@@ -5690,6 +5721,10 @@ export async function postUserMessageAndNora(
     },
   });
[blank-context]
+  if (continuityMutationHook.beforeProjection) await continuityMutationHook.beforeProjection();
+  if (await dependentSelectionRestricted(pilotId, JSON.stringify(resultPayload))) {
+    return maskDependentTurn(resultPayload);
+  }
   return resultPayload;
 }
[blank-context]
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts b/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
index 46b51817..2a7b51ef 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
@@ -130,14 +130,62 @@ function selectionFromResult(resultJson: string | null | undefined): string | nu
   }
 }
[blank-context]
-/** A bound realization whose current right is refused. Unbound turns stay independent. */
+function storedMobilizedAttemptIds(resultJson: string | null | undefined): string[] {
+  if (!resultJson) return [];
+  try {
+    const parsed = JSON.parse(resultJson) as { mobilizedAttemptIds?: unknown };
+    if (!Array.isArray(parsed.mobilizedAttemptIds)) return [];
+    return parsed.mobilizedAttemptIds.filter(
+      (id): id is string => typeof id === "string" && id.startsWith("efx_"),
+    );
+  } catch {
+    return [];
+  }
+}
+
+/** Direct dossier binding only. Inherited context does not propagate through this read. */
+export function directAttemptIdFromStoredTurn(resultJson: string | null | undefined): string | null {
+  return attemptIdFromRealizationSelection(selectionFromResult(resultJson));
+}
+
+export function attemptIdFromAcquisProvenance(provenanceJson: string): string | null {
+  return realizationAttemptId(provenanceJson);
+}
+
+/** Sources actually introduced into this turn: its attachment, the bound replies in its context, and the acquis it selected. */
+export function mergeMobilizedAttemptIds(input: {
+  directSelection: string | null | undefined;
+  priorDirectAttemptIds: string[];
+  knowledgeAttemptIds: string[];
+}): string[] {
+  const ids = new Set<string>();
+  const direct = attemptIdFromRealizationSelection(input.directSelection);
+  if (direct) ids.add(direct);
+  for (const id of [...input.priorDirectAttemptIds, ...input.knowledgeAttemptIds]) {
+    if (id.startsWith("efx_")) ids.add(id);
+  }
+  return [...ids];
+}
+
+function attemptIdsConsultedByTurn(resultJson: string | null | undefined): string[] {
+  const ids = new Set<string>();
+  const direct = directAttemptIdFromStoredTurn(resultJson);
+  if (direct) ids.add(direct);
+  for (const id of storedMobilizedAttemptIds(resultJson)) ids.add(id);
+  return [...ids];
+}
+
+/** A turn whose own binding or an actually introduced source is no longer consultable. */
 export async function dependentSelectionRestricted(
   pilotId: string,
   resultJson: string | null | undefined,
 ): Promise<boolean> {
-  const attemptId = attemptIdFromRealizationSelection(selectionFromResult(resultJson));
-  if (!attemptId) return false;
-  return !(await attemptStillConsultable(pilotId, attemptId));
+  const attemptIds = attemptIdsConsultedByTurn(resultJson);
+  if (attemptIds.length === 0) return false;
+  for (const attemptId of attemptIds) {
+    if (!(await attemptStillConsultable(pilotId, attemptId))) return true;
+  }
+  return false;
 }
[blank-context]
 /**
@@ -158,14 +206,18 @@ export async function withheldAssistantMessageIds(
   const verdict = new Map<string, boolean>();
   const masked = new Set<string>();
   for (const turn of turns) {
-    const attemptId = attemptIdFromRealizationSelection(selectionFromResult(turn.resultJson));
-    if (!attemptId || !turn.assistantMessageId) continue;
-    let allowed = verdict.get(attemptId);
-    if (allowed === undefined) {
-      allowed = await attemptStillConsultable(pilotId, attemptId);
-      verdict.set(attemptId, allowed);
+    if (!turn.assistantMessageId) continue;
+    const attemptIds = attemptIdsConsultedByTurn(turn.resultJson);
+    let blocked = false;
+    for (const attemptId of attemptIds) {
+      let allowed = verdict.get(attemptId);
+      if (allowed === undefined) {
+        allowed = await attemptStillConsultable(pilotId, attemptId);
+        verdict.set(attemptId, allowed);
+      }
+      if (!allowed) blocked = true;
     }
-    if (!allowed) masked.add(turn.assistantMessageId);
+    if (blocked) masked.add(turn.assistantMessageId);
   }
   return masked;
 }
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/service.ts b/projects/sfia-studio-next/web/src/domains/knowledge/service.ts
index 4e0a99d1..fe5d9a1c 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/service.ts
@@ -14,7 +14,10 @@ import {
   assertTurnFenceInTx,
   type TurnOwnershipFence,
 } from "@/domains/conversation/turn-command";
-import { filterAcquisForConsultation } from "@/domains/knowledge/derived-consultation";
+import {
+  attemptIdFromAcquisProvenance,
+  filterAcquisForConsultation,
+} from "@/domains/knowledge/derived-consultation";
 export type Provenance = {
   sourceKind: "message" | "document" | "revision" | "pilot" | "nora";
   sourceId?: string;
@@ -1106,6 +1109,13 @@ export async function selectRelevantKnowledgeContext(
       reactivatedOpenPoints: reactivatedOpenPointIds.length,
     },
     selectedAcquisIds: pickedAcquis.map((a) => a.id),
+    mobilizedRealizationAttemptIds: [
+      ...new Set(
+        pickedAcquis
+          .map((row) => attemptIdFromAcquisProvenance(row.provenanceJson))
+          .filter((id): id is string => Boolean(id)),
+      ),
+    ],
     selectedOpenPointIds: [
       ...reactivatedOpenPointIds,
       ...pickedOpen.map((a) => a.id).filter((id) => !reactivatedOpenPointIds.includes(id)),
diff --git a/projects/sfia-studio-next/web/tests/integration/studio-c3-finalization.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/studio-c3-finalization.pg.test.ts
index 84fe6cf3..115b2587 100644
--- a/projects/sfia-studio-next/web/tests/integration/studio-c3-finalization.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/studio-c3-finalization.pg.test.ts
@@ -37,6 +37,7 @@ import {
   continuityMutationHook,
 } from "@/domains/conversation/realization-continuity-context";
 import { createTechnicalContract } from "@/domains/execution/technical-contract";
+import { openOrCreatePreparation } from "@/domains/preparation/service";
 import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
 import type { TechnicalContractBody } from "@/domains/execution/types";
 import { analysisStorageLine, type RealizationAnalysis } from "@/domains/proofs/realization-analysis";
@@ -242,6 +243,7 @@ describe("C3 finalisation on the product path", () => {
   afterEach(() => {
     continuityMutationHook.beforeEffect = null;
     continuityMutationHook.beforeRead = null;
+    continuityMutationHook.beforeProjection = null;
     continuityConductorObservation.lines = null;
   });
[blank-context]
@@ -1006,6 +1008,7 @@ describe("C3 finalisation on the product path", () => {
     expect(visible).not.toContain(paraphrase);
     expect(visible).not.toContain(criterion);
     expect(visible).toContain("déploiement progressif");
+    expect(visible).not.toContain("vagues successives");
     const stored = await db.select({ content: messages.content }).from(messages);
     expect(stored.some((row) => row.content.includes(paraphrase))).toBe(true);
     const replay = await lookup(seeded.pilotId, seeded.preparationId, `s1-${attempt.attemptId}`);
@@ -1025,4 +1028,127 @@ describe("C3 finalisation on the product path", () => {
       .where(eq(technicalContracts.projectId, seeded.projectId));
     expect(contractsAfter).toHaveLength(contractsBefore.length);
   }, 90_000);
+
+  it("T4 hides an indirect dependency and keeps an independent turn", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation("c4-t4");
+    const criterion = "critère source qui ne doit pas réapparaître après révocation";
+    const direct =
+      "Le constat du dossier joint se confirme par la pièce capturée, sans que je reprenne son libellé.";
+    const indirect =
+      "La suite s'appuie sur le constat déjà établi pour le dossier, sans nouvelle pièce jointe.";
+    const fromKnowledge =
+      "Cette reprise sélectionne l'acquis dérivé du dossier, sans pièce jointe nouvelle.";
+    const independent =
+      "Ce message traite d'un sujet indépendant et n'utilise aucun dossier de réalisation.";
+    const origin = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: contractBody("Instruction de la source autorisée"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const qualified = qualifyCursorRealization({
+      contractFingerprint: origin.fingerprint,
+      acceptanceCriteria: [criterion],
+      handoffStatus: "RECEIVED",
+      reportMarkdown: "Rapport qui ne contient pas la reformulation.",
+      manifest: { filesCreated: ["src/reprise.ts"], testsDeclared: ["reprise"], testsCaptured: ["reprise"] },
+      criterionEvidence: { [criterion]: { refs: ["proof:capture-exacte"], verified: true } },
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
+    await capitalizeAcquis(seeded.pilotId, seeded.preparationId, {
+      statement: "Connaissance indépendante du pilote, hors dossier.",
+      kind: "HYPOTHESIS",
+      provenance: { sourceKind: "pilot", sourceId: seeded.pilotId, epistemic: "hypothesized" },
+    });
+    const attached = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: `t4-a-${attempt.attemptId}`,
+      attemptId: attempt.attemptId,
+      snapshot: "snap-origin",
+      qualificationId: attempt.qualificationId,
+      content: SIM_PROMPTS.C4S,
+    });
+    expect(attached.status).toBe(200);
+    const continued = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: `t4-b-${attempt.attemptId}`,
+      content: SIM_PROMPTS.C4I,
+    });
+    expect(continued.status).toBe(200);
+    const other = await openOrCreatePreparation(seeded.pilotId);
+    const separate = await send({
+      pilotId: seeded.pilotId,
+      preparationId: other.id,
+      key: `t4-c-${attempt.attemptId}`,
+      content: SIM_PROMPTS.C4N,
+    });
+    expect(separate.status).toBe(200);
+    await capitalizeAcquis(seeded.pilotId, seeded.preparationId, {
+      statement: "Acquis dérivé de la réalisation, distinct de la connaissance du pilote.",
+      kind: "HYPOTHESIS",
+      provenance: {
+        sourceKind: "nora",
+        sourceId: attempt.attemptId,
+        contributionKind: "nora_analysis",
+        epistemic: "limited",
+      },
+    });
+    const throughKnowledge = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: `t4-k-${attempt.attemptId}`,
+      content: SIM_PROMPTS.C4K,
+    });
+    expect(throughKnowledge.status).toBe(200);
+    continuityMutationHook.beforeProjection = async () => {
+      await db.delete(realizationHandoffs).where(eq(realizationHandoffs.attemptId, attempt.attemptId));
+    };
+    const during = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: `t4-during-${attempt.attemptId}`,
+      attemptId: attempt.attemptId,
+      snapshot: "snap-origin",
+      qualificationId: attempt.qualificationId,
+      content: SIM_PROMPTS.C4S,
+    });
+    expect(during.status).toBe(200);
+    expect(JSON.stringify(await during.json())).not.toContain(direct);
+    const storedDuring = await db.select({ content: messages.content }).from(messages);
+    expect(storedDuring.some((row) => row.content.includes(direct))).toBe(true);
+    const listed = await listMessages(seeded.pilotId, seeded.preparationId);
+    const visible = listed.map((message) => message.content).join("\n");
+    expect(visible).not.toContain(direct);
+    expect(visible).not.toContain(indirect);
+    expect(visible).not.toContain(fromKnowledge);
+    expect(visible).not.toContain(criterion);
+    expect(visible).not.toContain(independent);
+    const otherVisible = (await listMessages(seeded.pilotId, other.id))
+      .map((message) => message.content)
+      .join("\n");
+    expect(otherVisible).toContain(independent);
+    const replay = await lookup(seeded.pilotId, seeded.preparationId, `t4-b-${attempt.attemptId}`);
+    expect(JSON.stringify(await replay.json())).not.toContain(indirect);
+    const context = await selectRelevantKnowledgeContext(
+      seeded.pilotId,
+      seeded.preparationId,
+      "que retenir",
+      { projectId: seeded.projectId },
+    );
+    expect(context.snippets.join("\n")).not.toContain("Acquis dérivé de la réalisation");
+    expect(context.snippets.join("\n")).toContain("Connaissance indépendante du pilote");
+  }, 120_000);
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/derived-consultation-mobilized.test.ts b/projects/sfia-studio-next/web/tests/unit/derived-consultation-mobilized.test.ts
new file mode 100644
index 00000000..0edfcb13
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/derived-consultation-mobilized.test.ts
@@ -0,0 +1,33 @@
+import { describe, expect, it } from "vitest";
+import {
+  directAttemptIdFromStoredTurn,
+  mergeMobilizedAttemptIds,
+} from "@/domains/knowledge/derived-consultation";
+
+describe("mobilized realization dependencies", () => {
+  it("keeps a direct binding and does not inherit a previous turn's mobilized list", () => {
+    const stored = JSON.stringify({
+      realizationSelection: "dossier:efx_direct:snap:qual",
+      mobilizedAttemptIds: ["efx_direct", "efx_older"],
+    });
+    expect(directAttemptIdFromStoredTurn(stored)).toBe("efx_direct");
+    expect(
+      mergeMobilizedAttemptIds({
+        directSelection: null,
+        priorDirectAttemptIds: [directAttemptIdFromStoredTurn(stored) ?? ""],
+        knowledgeAttemptIds: ["efx_acquis"],
+      }),
+    ).toEqual(["efx_direct", "efx_acquis"]);
+  });
+
+  it("leaves a turn independent when nothing from a realization was introduced", () => {
+    expect(directAttemptIdFromStoredTurn(JSON.stringify({ realizationSelection: null }))).toBeNull();
+    expect(
+      mergeMobilizedAttemptIds({
+        directSelection: "",
+        priorDirectAttemptIds: [],
+        knowledgeAttemptIds: [],
+      }),
+    ).toEqual([]);
+  });
+});
```
