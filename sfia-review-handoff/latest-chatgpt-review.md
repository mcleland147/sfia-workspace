# Review Pack FULL — LOT 3 / C4

Cycle SFIA STUDIO NEXT — R5 / ML5 / LIVRAISON 2 / LOT 3 — C4 — CONVERGENCE FONCTIONNELLE ET UX FINALE.
Delivery DELIV-2026-12-01-ML5-L3-C4-UX-CONVERGENCE.
Base ce58bbdf506bc22e16f75829ad30d1cb4e705d57.
Produit publié f7b7d5ce02a037be3962e5e0b976f2ac3b9e9ae7.
Parent ce58bbdf506bc22e16f75829ad30d1cb4e705d57.
Arbre 156d4bcd81552cc777b2f5afbca1ce386c59f869.
Arbre web 8f123f4e1214b38f2bf746cce7aeb59538132a24.
Branche sfia/next-ml5-integrated-delivery-20261123, avance rapide vérifiée sur origin.
Message feat(next): converge realization results and continuity UX.
27 fichiers, +1283 / −210. Le diff intégral est en fin de pack.

## Runtime DEV

URL http://127.0.0.1:3100.
Build servi 64Dkn-5GRdiXEMwlr1atx.
Processus démarré après publication, modes effectifs cursor=LIVE github=REAL lane=DEV startupHold=historical.
SFIA_DEV_STARTUP_HOLD=historical. SFIA_BOOT_DEFER_NORA=0. SFIA_AUTONOMOUS_NORA_AVIS=0. SFIA_D8_COGNITIVE_CRITERIA_LIVE=0. STUDIO_NORA_SIMULATED_PROVIDER=1.
SFIA_REALIZATION_ANALYSIS_LIVE non exporté.
GET / répond 307. GET /login répond 200.
Empreinte historique des tentatives inchangée : e59b59171ba373ad06121f4698482c6c, 51 tentatives.
Incident efx_44455488-c152-43ea-899d-039f8e2bff7b toujours AMBIGUOUS, updated_at 2026-12-01T17:07:54.958Z.
RECETTE 127.0.0.1:3200, PID 68594, non touchée.
Rollback du runtime précédent conservé : YYy1MGYLWHtuS_rb5-myr, avec server/pages-manifest.json.
Build visuel isolé .next-e2e : wcAqBmZ3HRN3o4dQJy0ny. Il ne sert pas DEV.

## Protections C3 conservées

CR-C3-05. Les faits de critère viennent du tableau evaluations, ou des observations retenues seulement si ce tableau est absent. Une ligne de présentation tronquée n'est pas une preuve. Une référence consultée sans vérification n'est pas un fait. Un écart Nora avec des références reste une hypothèse ou une limite.
CR-C3-06. derived-consultation.ts filtre à la lecture les acquis dont la provenance est Nora ou une analyse Nora, selon le droit courant. Le stockage n'est pas modifié. Les messages et le rejeu retirent les énoncés retirés.
CR-C3-07. Un snapshotRef divergent refuse le contenu, couverture DENIED, raison SNAPSHOT_DIVERGED. Le tour ne capitalise aucune des deux versions.
Tests T1 à T6 rejoués le 2026-12-01T19:47Z : 8 tests, 2 fichiers, exit 0. studio-c3-finalization.pg.test.ts et studio-c3-project-continuity.pg.test.ts.

## Oracle A

Méthode v1.2, sections 5, 6 et 7. Une extraction native de 12.08, node 1601:2234, session Figma ef71f970-674d-47d7-a917-b59badf7b65d, fichier itgvCulInEnFY6DvgIegvP. Les six autres surfaces déclinent les mêmes composants.
Viewport 1680×970, DPR 1, police calculée Inter. Rail 246×970 à 0,0. Bandeau 1434×70 à 246,0. Liste 437×688 à 284,236. Dossier 903×688 à 739,236. Écart 18. Ces rectangles sont à 0 CSS px des cotes contractées de 12.08. Aucun seuil global de Pixel Diff n'est déclaré.
Captures locales, non publiées sur Git, dossier .tmp-sfia-review/c4-visual, build visuel wcAqBmZ3HRN3o4dQJy0ny :
- 12.08 1680×970 sha256 0d551ea2bde3
- 12.08b 1680×970 sha256 a4de2ee19d53
- 12.11 1680×970 sha256 d9e024cc8531
- 12.12 1680×970 sha256 bfabb79c9af2
- 12.13 1680×970 sha256 fe119fd93c3d
- 12.09 1680×970 sha256 0c70aebe9301
- 12.17 1680×970 sha256 f1716749b459
- 12.08 incomplet 1680×970 sha256 47d90cdff979
Les empreintes complètes sont dans measures.json du même dossier. Les cartes Figma utilisent DM Sans sur certains textes. Le produit conserve Inter 4.1. Cet écart typographique est isolé et n'est pas corrigé par une seconde police.

## Oracle B

Mêmes composants, mêmes projections, mêmes styles. Le harness porte des données Horizon explicitement fictives et ne les écrit pas en base. Le dossier incomplet affiche les absences sans inventer de pièces. Le retour Nora joint un bilan retirable et n'envoie rien.
Lecture du DEV publié, projet proj_31db2993-dbff-47fb-9f8e-0dc02ac64035, surface publication, sans mutation. Un bilan est détenu : contrat rctr_cgw_f6016c5a-f67a-4e5d-8468-e276a97642b6, version V1, titre Note publiée et trois restitutions. Le dossier ouvert affiche BILAN EFX_33074063, l'état Dossier en cours ou absent, l'exécution Réalisation terminée, la conformité Non disponible et l'analyse Nora Non disponible. Aucune pièce, aucun écart et aucun avis ne sont inventés. Le bouton Reprendre avec Nora n'a pas été actionné. Aucun message, aucun dispatch, aucun appel Nora LIVE.
Réserve de présentation : la carte du registre affiche encore le jeton interne SDK_OBSERVED_FINISHED. Les identifiants de contrat et de tentative restent visibles.

## Réserves

- Pas de comparaison pixel globale. La conformité visuelle prouvée porte sur les rectangles stables mesurés.
- Les cartes de preuve Figma sont en DM Sans. Le runtime est en Inter, par décision de conservation.
- Nora LIVE non appelée. La pertinence cognitive n'est pas prouvée.
- Le registre réel affiche le jeton SDK_OBSERVED_FINISHED. Le libellé métier de cet état reste à reprendre en C5.
- Quatre échecs historiques de ml5-c4-triple-restitution.pg.test.ts ne sont pas dans ce diff et restent pour C5.
- CI NOT RUN — BY MANDATE.
- Classe NO RELEASE. Version 0.0.0-dev. Schéma 031 inchangé. STABLE NOT AVAILABLE. NOT ADOPTED. C5 non ouvert.

## Verdict de cycle

LOT 3 / C4 — READY WITH DOCUMENTED RESERVES, pour le périmètre publié et servi ci-dessus.
FIGMA TO RUNTIME ALIGNED sur les rectangles stables mesurés des sept surfaces de résultats. La comparaison n'est pas une conformité pixel globale.

## Diff intégral

```
commit f7b7d5ce02a037be3962e5e0b976f2ac3b9e9ae7
Author:     Morris Cleland <morris@Host-004.lan>
AuthorDate: Tue Dec 1 20:48:14 2026 +0100
Commit:     Morris Cleland <morris@Host-004.lan>
CommitDate: Tue Dec 1 20:48:14 2026 +0100

    feat(next): converge realization results and continuity UX.
[blank-context]
    Co-authored-by: Cursor <cursoragent@cursor.com>

diff --git a/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md b/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md
index 102be06e..42a67ccc 100644
--- a/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md
+++ b/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md
@@ -216,6 +216,15 @@ Manifeste détaillé : [`ml5-recette-cutover-manifest-20261127.md`](./ml5-recett
 Preuves cutover : `…/web/.sfia-evidence/recette-cutover-20261127/` (gitignored).
 Preuves activation : `…-recette-build-e8e6e06961fa/…/web/.sfia-evidence/recette-op-activation-20261127/` (gitignored).
[blank-context]
+## 13. Résultats et preuves — preuves différées, 1er décembre 2026
+
+La convergence du 1er décembre aligne les sept surfaces sur les composants produit. Les rectangles stables du registre et du dossier sont mesurés à 0 CSS px sur le harness isolé, à 1680×970, DPR 1, en Inter. Elle ne qualifie pas un dossier métier réel ni un avis Nora LIVE. Aucun verdict de ce cahier n'est modifié.
+
+| Scénario | Résultat attendu | Preuve obtenue | Motif | Impact | Responsable | Cible | Clôture |
+|---|---|---|---|---|---|---|---|
+| Lecture d'un bilan réel complet et d'un dossier incomplet | Le Pilote distingue déclaration, preuve, écart et absence | Harness Horizon et protections C3 | Le projet réel n'est pas modifié | La qualification intégrée reste C5 | Morris | RECETTE | GO distinct |
+| Retour contextualisé vers Nora | Le bilan est joint, retirable, et aucun message n'est envoyé seul | Composant produit sur le harness | Pas d'appel Nora LIVE | Aucune analyse nouvelle | Morris | RECETTE | GO distinct |
+
 ## 12. Continuité de projet — preuves différées, 1er décembre 2026
[blank-context]
 La continuité construite le 1er décembre raccorde le dossier résolu au tour existant, aux acquis et au contrat correctif. La finalisation du même jour conserve la clé de tour, le snapshot sélectionné, les lecteurs du dossier et la distinction entre fait, déclaration, écart, preuve insuffisante et recommandation. Elle ne qualifie pas la pertinence d'une conversation Nora LIVE ni l'utilité métier d'une capitalisation sur un projet réel. Aucun verdict de ce cahier n'est modifié.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 1a0d0d05..50b5b923 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-12-01-ML5-L3-C4-UX-CONVERGENCE
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV only — convergence fonctionnelle et UX des résultats
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `ce58bbdf506bc22e16f75829ad30d1cb4e705d57`
+- **commit**: `feat(next): converge realization results and continuity UX`. Le SHA résultant est consigné dans le handoff.
+- **schema_revision**: inchangé, `031`. Aucune migration.
+- **scope**: les trois protections résiduelles C3 restent en place. Les sept références v0.19 partagent les composants produit. Le registre des bilans est groupé par intervention. La synthèse, les critères, les livrables, Git, les écarts, le retour Nora et le suivi utilisent les mêmes projections.
+- **mesures**: viewport 1680×970, DPR 1, Inter, rail 246, bandeau 1434×70, liste 437×688, dossier 903×688, écart 18. Écart mesuré 0 CSS px sur ces rectangles. Build visuel isolé `.next-e2e` `wcAqBmZ3HRN3o4dQJy0ny`. Le runtime DEV précédent `YYy1MGYLWHtuS_rb5-myr` est conservé jusqu'à la publication.
+- **reserves**: comparaison pixel régionale non globale, données Horizon limitées au harness, qualification métier des dossiers réels, Nora LIVE non appelée, CI non exécutée. NO RELEASE.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-01-ML5-L3-C3-FINALIZATION
[blank-context]
 - **date_local**: 2026-12-01 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 5662a4ba..515db41a 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -1,4 +1,8 @@
[blank-context]
+## Résultats et preuves — convergence C4, 1er décembre 2026
+
+Les bilans consultables sont regroupés par intervention. Le détail reprend l'identité réelle du contrat, trois états distincts (exécution, conformité, analyse Nora) et quatre onglets. Les critères et l'historique restent une variante de la synthèse. Une déclaration n'est pas présentée comme une preuve. Un dossier incomplet dit ce qui n'est pas établi. Le retour vers Nora joint le bilan et le retire sans envoyer de message. Le suivi conserve l'accès au bilan lorsqu'un résultat existe. Le rail reste à 246 CSS px et la police produit reste Inter. Les protections de provenance, de consultation et de snapshot du cycle précédent ne sont pas reprises.
+
 ## Continuité de projet — finalisation C3, 1er décembre 2026
[blank-context]
 La clé de tour émise par le navigateur n'est plus réécrite. La tentative, le snapshot et la qualification sélectionnés entrent dans l'empreinte d'idempotence et restent dans le résultat du tour. Un retry de la même sélection ne produit pas un nouvel effet. Une sélection différente sous la même clé est refusée. Deux dossiers distincts produisent deux tours lorsqu'ils ont deux clés. Le bilan transmet le snapshot et la qualification affichés. La page ne remplace pas un snapshot déjà choisi par le snapshot devenu courant. Le droit est relu avant les lectures cognitives, avant le contrat correctif et avant la capitalisation. Un dossier indisponible peut être expliqué. Il ne fonde ni un contrat correctif ni un acquis. Un contexte autorisé transmet au conducteur le contrat, la qualification, la passation et, lorsqu'il existe, le rapport Cursor, par les lecteurs existants. Les outils de lecture restent bornés à la tentative sélectionnée. Aucune nouvelle analyse n'est lancée. Un critère satisfait et corroboré de cette tentative peut devenir un fait scopé. Une déclaration non vérifiée reste une hypothèse. Un écart corroboré n'est pas rétrogradé en hypothèse. Une preuve insuffisante, une réserve ou un risque restent une limite. Une recommandation n'est pas une décision. La provenance cite la tentative, le contrat, la qualification et le snapshot. Le retry et une nouvelle consultation du même snapshot ne dupliquent pas ces acquis. Une source retirée avant la mutation n'est pas capitalisée.
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 9d40cdb5..0f04d27c 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -1,3 +1,4 @@
+| 2026-12-01 | Convergence résultats et preuves | Sept références v0.19, registre par intervention, critères en variante, retour Nora retirable, rectangles stables à 0 CSS px | Revue Morris de C4 |
 | 2026-12-01 | Finalisation continuité de projet | Identité de tour stable, snapshot sélectionné relu au point d'effet, lecteurs du dossier sur le tour, acquis étayé sans faux fait | Revue Morris avant C4 |
 | 2026-12-01 | Continuité de projet | Résolution serveur du dossier, tour unique, capitalisation distincte, contrat correctif filié, accès relu avant restitution | Revue Morris avant C4 |
 | 2026-12-01 | Analyse de réalisation | Lecture au commit collecté, conducteur commun, sources exactes, continuité sous droit courant, démarrage DEV sans reprise historique | Revue Morris avant C3 |
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 9186a033..84872ee1 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -392,6 +392,11 @@ export default function ProjectPage() {
   /** D09/H02 — technical contract in Travail 50/50; D6 Oui/Non depuis Travail lorsque READY. */
   const [contractViewer, setContractViewer] = useState<ContractViewerModel | null>(null);
   const [executionContractId, setExecutionContractId] = useState<string | null>(null);
+  useEffect(() => {
+    if (searchParams.get("surface") !== "execution") return;
+    const contractId = searchParams.get("contract");
+    if (contractId) setExecutionContractId(contractId);
+  }, [searchParams]);
   useEffect(() => {
     setExecutionContractId(null);
   }, [params.projectId]);
diff --git a/projects/sfia-studio-next/web/src/app/projects/visual-reference/page.tsx b/projects/sfia-studio-next/web/src/app/projects/visual-reference/page.tsx
index 0c2a361c..a0ed25a2 100644
--- a/projects/sfia-studio-next/web/src/app/projects/visual-reference/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/visual-reference/page.tsx
@@ -2,8 +2,21 @@ import { notFound } from "next/navigation";
 import { VisualReferenceFrame } from "@/components/figma/VisualReferenceFrame";
 import { visualReferenceAllowed } from "@/components/figma/visual-reference-access";
[blank-context]
-export default function VisualReferencePage() {
+export const dynamic = "force-dynamic";
+
+export default async function VisualReferencePage({
+  searchParams,
+}: {
+  searchParams: Promise<{ frame?: string; state?: string; case?: string; volume?: string }>;
+}) {
   const env = process.env;
   if (!visualReferenceAllowed(env)) notFound();
-  return <VisualReferenceFrame />;
+  const params = await searchParams;
+  return (
+    <VisualReferenceFrame
+      initialFrame={params.frame || params.state || "12.17"}
+      initialIncomplete={params.case === "incomplete"}
+      initialVolume={params.volume === "1"}
+    />
+  );
 }
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 8348eb16..2822aeb0 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -28,7 +28,6 @@ import {
   pilotRealizationMessage,
   preEffectResumeOpen,
   resumablePreparedAttempt,
-  terminalLabel,
 } from "./realization-presentation";
 import {
   RealizationBilan,
@@ -42,6 +41,16 @@ function displayedSnapshot(limits: string[] | undefined): string | null {
   const found = (limits ?? []).find((item) => item.startsWith("STUDIO_SNAPSHOT:"));
   return found ? found.slice("STUDIO_SNAPSHOT:".length) : null;
 }
+
+function qualificationHistory(
+  history: Array<{ at?: unknown; verdict?: unknown; requalifyReason?: unknown }> | undefined,
+): Array<{ at?: string | null; verdict?: string | null; requalifyReason?: string | null }> {
+  return (history ?? []).map((entry) => ({
+    at: typeof entry.at === "string" ? entry.at : null,
+    verdict: typeof entry.verdict === "string" ? entry.verdict : null,
+    requalifyReason: typeof entry.requalifyReason === "string" ? entry.requalifyReason : null,
+  }));
+}
 import { assessRealizationDossier, dossierIsListed } from "@/domains/execution/realization-dossier";
[blank-context]
 type AttemptRow = {
@@ -193,6 +202,37 @@ function restitutionAvailabilityLabel(value: string | undefined): string {
   return labels[value ?? ""] ?? "non reçu";
 }
[blank-context]
+export type ResultsReferencePreview = {
+  tab: BilanTab;
+  variant?: "bilan" | "criteres";
+  attempts: AttemptRow[];
+  contracts: ContractRow[];
+  interventions: Array<{ id: string; title: string; status: string }>;
+  selectedAttemptId: string;
+  bilan: {
+    verdict: string;
+    rubrics: D8Rubric[];
+    limits: string[];
+    noraAnalysisMarkdown?: string | null;
+    noraAnalysisKind?: string | null;
+    analysis?: RealizationAnalysisView | null;
+    dossier?: BilanDossierStructured | null;
+    qualificationId?: string | null;
+    snapshotRef?: string | null;
+    history?: Array<{ at?: string | null; verdict?: string | null; requalifyReason?: string | null }>;
+  };
+};
+
+function dossierGroups(attempts: AttemptRow[], contracts: ContractRow[]) {
+  const groups = new Map<string, AttemptRow[]>();
+  for (const attempt of attempts) {
+    const contract = contracts.find((item) => item.id === attempt.plan.contractId);
+    const key = contract?.interventionId || "unattached";
+    groups.set(key, [...(groups.get(key) ?? []), attempt]);
+  }
+  return groups;
+}
+
 function dossierAvailability(attempt: AttemptRow) {
   return assessRealizationDossier({
     attemptId: attempt.attemptId,
@@ -237,16 +277,18 @@ export function CursorRealizationSurface(props: {
     resourceKey?: string | null;
     resultId?: string | null;
   }) => void;
+  /** Isolated visual harness only. The product page never supplies it. */
+  referencePreview?: ResultsReferencePreview;
 }) {
   const mode = props.mode ?? "execution";
   const followupAttemptId = props.followupAttemptId;
   const onSurfaceHero = props.onSurfaceHero;
   const onFollowupNavigation = props.onFollowupNavigation;
-  const [contracts, setContracts] = useState<ContractRow[]>([]);
+  const [contracts, setContracts] = useState<ContractRow[]>(props.referencePreview?.contracts ?? []);
   const [interventions, setInterventions] = useState<
     Array<{ id: string; title: string; objective?: string | null; status: string }>
-  >([]);
-  const [attempts, setAttempts] = useState<AttemptRow[]>([]);
+  >(props.referencePreview?.interventions ?? []);
+  const [attempts, setAttempts] = useState<AttemptRow[]>(props.referencePreview?.attempts ?? []);
   const [selectedContract, setSelectedContract] = useState<ContractRow | null>(null);
   const [inspecting, setInspecting] = useState(false);
   const [instructionExpanded, setInstructionExpanded] = useState(false);
@@ -254,7 +296,11 @@ export function CursorRealizationSurface(props: {
   const [pendingAttemptId, setPendingAttemptId] = useState<string | null>(null);
   const [pendingOrigin, setPendingOrigin] = useState<"fresh" | "resume" | null>(null);
   const [pendingMode, setPendingMode] = useState<string | null>(null);
-  const [selectedAttempt, setSelectedAttempt] = useState<AttemptRow | null>(null);
+  const [selectedAttempt, setSelectedAttempt] = useState<AttemptRow | null>(
+    props.referencePreview?.attempts.find(
+      (attempt) => attempt.attemptId === props.referencePreview?.selectedAttemptId,
+    ) ?? null,
+  );
   const [followedAttemptId, setFollowedAttemptId] = useState<string | null>(null);
   const [followPanel, setFollowPanel] = useState<"activity" | "report" | "handoff" | "productions">("activity");
   const [productionReading, setProductionReading] = useState<string | null>(null);
@@ -284,8 +330,9 @@ export function CursorRealizationSurface(props: {
     dossier?: BilanDossierStructured | null;
     qualificationId?: string | null;
     snapshotRef?: string | null;
-  } | null>(null);
-  const [bilanTab, setBilanTab] = useState<BilanTab>("synthese");
+    history?: Array<{ at?: string | null; verdict?: string | null; requalifyReason?: string | null }>;
+  } | null>(props.referencePreview?.bilan ?? null);
+  const [bilanTab, setBilanTab] = useState<BilanTab>(props.referencePreview?.tab ?? "synthese");
   const [status, setStatus] = useState("");
   const [statusExact, setStatusExact] = useState("");
   function showPilot(raw: string | null | undefined, fallback?: string) {
@@ -323,8 +370,9 @@ export function CursorRealizationSurface(props: {
   }, [props.projectId]);
[blank-context]
   useEffect(() => {
+    if (props.referencePreview) return;
     void reload();
-  }, [reload]);
+  }, [reload, props.referencePreview]);
[blank-context]
   useEffect(() => {
     if (!props.focusContractId) return;
@@ -651,6 +699,15 @@ export function CursorRealizationSurface(props: {
   }
[blank-context]
   async function openBilan(attempt: AttemptRow) {
+    if (props.referencePreview) {
+      setSelectedAttempt(attempt);
+      setBilan(
+        attempt.attemptId === props.referencePreview.selectedAttemptId
+          ? props.referencePreview.bilan
+          : null,
+      );
+      return;
+    }
     setSelectedAttempt(attempt);
     setBusy(true);
     try {
@@ -681,6 +738,7 @@ export function CursorRealizationSurface(props: {
           noraAnalysisMarkdown?: string | null;
           noraAnalysisKind?: string | null;
           analysis?: RealizationAnalysisView | null;
+          history?: Array<{ at?: unknown; verdict?: unknown; requalifyReason?: unknown }>;
           updatedAt?: string | null;
           dossier?: BilanDossierStructured | null;
         };
@@ -749,6 +807,7 @@ export function CursorRealizationSurface(props: {
           dossier: j.qualification.dossier ?? null,
           qualificationId: j.qualification.id ?? null,
           snapshotRef: displayedSnapshot(j.qualification.limits),
+          history: qualificationHistory(j.qualification.history),
         });
         setPendingRequalify({
           attemptId: attempt.attemptId,
@@ -770,6 +829,7 @@ export function CursorRealizationSurface(props: {
         dossier: j.qualification!.dossier ?? null,
         qualificationId: j.qualification!.id ?? null,
         snapshotRef: displayedSnapshot(j.qualification!.limits),
+        history: qualificationHistory(j.qualification!.history),
       });
       props.onPilotConsulted?.({
         kind: mode === "results" ? "bilan" : "result",
@@ -1967,7 +2027,7 @@ export function CursorRealizationSurface(props: {
                         window.location.assign(url.toString());
                       }}
                     >
-                      Ouvrir le bilan D8
+                      Consulter le bilan
                     </button>
                   ) : null}
                   {focusAttempt.status === "DISPATCHED" ||
@@ -2013,52 +2073,65 @@ export function CursorRealizationSurface(props: {
             <div className="fig-results-bilans-head">
               <h3>Bilans disponibles</h3>
               <span className="fig-results-bilans-count" data-testid="bilans-count">
-                {dossierCount} dossier{dossierCount === 1 ? "" : "s"} de réalisation
+                {dossierCount} bilan{dossierCount === 1 ? "" : "s"}
               </span>
             </div>
-            <p className="fig-travail-viewer-meta">
-              Bilans et preuves qualifiées par intervention
+            <p className="fig-results-list-sub">
+              Dossiers disponibles, regroupés par intervention
             </p>
             {listedDossiers.length === 0 ? (
-              <p className="muted">Aucun dossier de réalisation pour ce projet.</p>
+              <p className="muted">Aucun bilan pour ce projet.</p>
             ) : (
-              <ul className="fig-results-bilans-ul">
-                {listedDossiers.map((a) => {
-                  const selected = selectedAttempt?.attemptId === a.attemptId;
-                  return (
-                    <li
-                      key={a.attemptId}
-                      data-testid={`attempt-row-${a.attemptId}`}
-                      data-selected={selected ? "1" : "0"}
-                    >
-                      <button
-                        type="button"
-                        className={
-                          selected
-                            ? "fig-results-bilan-card is-selected"
-                            : "fig-results-bilan-card"
-                        }
-                        data-testid={`attempt-bilan-${a.attemptId}`}
-                        onClick={() => void openBilan(a)}
-                      >
-                        <span className="fig-results-bilan-kicker">
-                          {attemptStatusLabel(a.status)}
-                        </span>
-                        <span className="fig-results-bilan-title">
-                          {attemptActivityLabel(
-                            a.live.lastActivitySummary,
-                            a.plan.contractVersion,
-                          )}
-                        </span>
-                        <span className="fig-results-bilan-meta">
-                          {terminalLabel(a.live.terminalStatus)}
-                          {a.status === "AMBIGUOUS" ? " · à confirmer" : ""}
-                        </span>
-                      </button>
-                    </li>
-                  );
-                })}
-              </ul>
+              [...dossierGroups(listedDossiers, contracts).entries()].map(([interventionId, rows]) => (
+                <section key={interventionId} className="fig-results-intervention" data-testid={`results-intervention-${interventionId}`}>
+                  <p className="fig-results-intervention-title">
+                    {interventionId === "unattached"
+                      ? "Sans intervention identifiée"
+                      : interventionTitle.get(interventionId) || "Intervention"}
+                  </p>
+                  <ul className="fig-results-bilans-ul">
+                    {rows.map((a) => {
+                      const selected = selectedAttempt?.attemptId === a.attemptId;
+                      const contract = contracts.find((item) => item.id === a.plan.contractId);
+                      return (
+                        <li
+                          key={a.attemptId}
+                          data-testid={`attempt-row-${a.attemptId}`}
+                          data-selected={selected ? "1" : "0"}
+                        >
+                          <button
+                            type="button"
+                            className={
+                              selected
+                                ? "fig-results-bilan-card is-selected"
+                                : "fig-results-bilan-card"
+                            }
+                            data-testid={`attempt-bilan-${a.attemptId}`}
+                            onClick={() => void openBilan(a)}
+                          >
+                            <span className="fig-results-bilan-kicker">
+                              {contract?.contractKey ?? "Contrat non identifié"}
+                              {contract?.version != null ? ` · V${contract.version}` : ""}
+                            </span>
+                            <span className="fig-results-bilan-title">
+                              {contract?.body.title ||
+                                attemptActivityLabel(
+                                  a.live.lastActivitySummary,
+                                  a.plan.contractVersion,
+                                )}
+                            </span>
+                            <span className="fig-results-bilan-meta">
+                              {a.live.lastActivitySummary && a.live.lastActivitySummary.length <= 80
+                                ? a.live.lastActivitySummary
+                                : attemptStatusLabel(a.status)}
+                            </span>
+                          </button>
+                        </li>
+                      );
+                    })}
+                  </ul>
+                </section>
+              ))
             )}
             <p className="fig-travail-viewer-meta">
               Lecture seule · aucun arbitrage requis dans cette vue
@@ -2094,6 +2167,32 @@ export function CursorRealizationSurface(props: {
                     qualificationId: bilan.qualificationId ?? null,
                   });
                 }}
+                history={bilan.history}
+                initialSynthesisVariant={props.referencePreview?.variant}
+                identity={{
+                  interventionLabel: focusIntervention,
+                  contractKey: focusContract?.contractKey ?? selectedAttempt.plan.contractKey,
+                  contractVersion: focusContract?.version ?? selectedAttempt.plan.contractVersion,
+                  contractTitle: focusContract?.body.title ?? null,
+                  attemptOrdinal: "1",
+                }}
+                onOpenContract={
+                  focusContract
+                    ? () => {
+                        const url = new URL(window.location.href);
+                        url.searchParams.set("surface", "execution");
+                        url.searchParams.set("contract", focusContract.id);
+                        window.location.assign(url.toString());
+                      }
+                    : undefined
+                }
+                onOpenFollowup={() => {
+                  const url = new URL(window.location.href);
+                  url.searchParams.set("surface", "execution");
+                  url.searchParams.set("attempt", selectedAttempt.attemptId);
+                  url.searchParams.set("suivi", "1");
+                  window.location.assign(url.toString());
+                }}
               />
             ) : selectedAttempt ? (
               <div
@@ -2105,23 +2204,23 @@ export function CursorRealizationSurface(props: {
                 </p>
                 <h3 className="fig-cv-title">Dossier en cours ou absent</h3>
                 <p className="fig-cv-meta">
-                  Aucun dossier D8 consultable pour cette intervention pour le moment.
-                  UNKNOWN ou MISSING ≠ absence d&apos;écart inventorié. Lecture seule — aucun
+                  Aucun bilan consultable pour cette intervention pour le moment.
+                  Une information absente n&apos;est pas une absence d&apos;écart. Lecture seule — aucun
                   arbitrage requis ici.
                 </p>
                 <div className="fig-bilan-appreciations">
                   <article className="fig-bilan-appreciation">
-                    <p className="fig-bilan-appreciation-label">CURSOR</p>
+                    <p className="fig-bilan-appreciation-label">EXÉCUTION</p>
                     <p className="fig-bilan-appreciation-value">
-                      {selectedAttempt.live.terminalStatus ?? selectedAttempt.status}
+                      {attemptStatusLabel(selectedAttempt.status)}
                     </p>
                   </article>
                   <article className="fig-bilan-appreciation">
-                    <p className="fig-bilan-appreciation-label">CONTRÔLE D8 / D9</p>
+                    <p className="fig-bilan-appreciation-label">CONFORMITÉ</p>
                     <p className="fig-bilan-appreciation-value">Non disponible</p>
                   </article>
                   <article className="fig-bilan-appreciation">
-                    <p className="fig-bilan-appreciation-label">ANALYSE FINALE</p>
+                    <p className="fig-bilan-appreciation-label">ANALYSE NORA</p>
                     <p className="fig-bilan-appreciation-value">Non disponible</p>
                   </article>
                 </div>
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
index 1ebe8d50..86c16508 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
@@ -180,7 +180,7 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
       {props.dossierAttachment?.attemptId ? (
         <div className="fig-dossier-attachment" data-testid="dossier-composer-attachment">
           <div className="fig-dossier-attachment-body">
-            <p className="fig-dossier-attachment-label">Dossier D8 joint</p>
+            <p className="fig-dossier-attachment-label">Bilan joint</p>
             <p className="fig-dossier-attachment-meta">
               {props.dossierAttachment.attemptId}
               {props.dossierAttachment.contractVersion != null
@@ -198,7 +198,7 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
             data-testid="dossier-composer-attachment-remove"
             disabled={composerLocked || props.busy}
             onClick={() => props.onRemoveDossierAttachment?.()}
-            aria-label="Retirer la référence du dossier D8"
+            aria-label="Retirer la référence du bilan"
           >
             Retirer
           </button>
diff --git a/projects/sfia-studio-next/web/src/components/figma/ProjectChrome.tsx b/projects/sfia-studio-next/web/src/components/figma/ProjectChrome.tsx
index 6ea4d0ff..291d8261 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ProjectChrome.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ProjectChrome.tsx
@@ -49,7 +49,7 @@ const HERO: Record<
   publication: {
     kicker: "ESPACE PROJET  /  RÉSULTATS & PREUVES",
     title: "Résultats & preuves",
-    sub: "Dossier de réalisation : fichiers, tests, Git, captures, manifeste et avis Nora, sans validation automatique.",
+    sub: "Comprendre les réalisations, consulter les preuves et préparer la suite avec Nora. Le Pilote décide.",
   },
 };
[blank-context]
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
index 1b5af065..92cdfa3c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
@@ -1,9 +1,11 @@
 "use client";
[blank-context]
+import { useState } from "react";
+
 /**
- * ML5 — Bilan D8 (frames 12.08 / 12.11 / 12.12 / 12.13).
- * Composition Figma: 3 états distincts + onglets répartis + cartes thématiques.
- * Verdict D8 ≠ avis Nora ≠ décision D6.
+ * ML5 — Bilan (frames 12.08 / 12.08b / 12.11 / 12.12 / 12.13).
+ * Quatre onglets. Les critères et l'historique sont une variante de la synthèse.
+ * Verdict Studio ≠ avis Nora ≠ décision du Pilote.
  */
[blank-context]
 import type { D8Rubric } from "@/domains/proofs/cursor-qualify";
@@ -94,6 +96,78 @@ function ProofCard(props: {
   );
 }
[blank-context]
+const EVALUATION_LABEL: Record<string, string> = {
+  satisfied: "Satisfait",
+  not_satisfied: "Non satisfait",
+  accessible: "Accessible, non vérifié",
+  declared: "Déclaré",
+  observed: "Observé",
+  verified: "Vérifié",
+  evaluated: "Évalué",
+  partial: "Partiel",
+  unknown: "Non établi",
+};
+
+function CriteriaAndHistory(props: {
+  evaluations: NonNullable<D8Rubric["evaluations"]>;
+  history: Array<{ at?: string | null; verdict?: string | null; requalifyReason?: string | null }>;
+}) {
+  return (
+    <div data-testid="bilan-criteria-history">
+      <h3 className="fig-proof-card-rubrique">CRITÈRES DU CONTRAT</h3>
+      <div className="fig-bilan-table">
+        <div className="fig-bilan-table-head">
+          <span>Critère</span>
+          <span>Évaluation</span>
+          <span>Pièce</span>
+          <span>Justification</span>
+        </div>
+        {props.evaluations.length ? (
+          props.evaluations.map((item) => (
+            <div key={item.criterion} className="fig-bilan-table-row">
+              <span title={item.criterion}>{item.criterion}</span>
+              <span>{EVALUATION_LABEL[item.status] ?? item.status}</span>
+              <span title={item.evidenceRefs.join(", ") || "aucune"}>
+                {item.evidenceRefs.join(", ") || "aucune pièce vérifiée"}
+              </span>
+              <span>{item.note || "non établie"}</span>
+            </div>
+          ))
+        ) : (
+          <div className="fig-bilan-table-row is-empty">
+            <span>Aucun critère structuré</span>
+            <span>non établi</span>
+            <span>—</span>
+            <span>La ligne de présentation n&apos;est pas une preuve.</span>
+          </div>
+        )}
+      </div>
+      <h3 className="fig-proof-card-rubrique" style={{ marginTop: 16 }}>
+        HISTORIQUE DU RÉSULTAT
+      </h3>
+      <div className="fig-bilan-table">
+        {props.history.length ? (
+          props.history.map((entry, index) => (
+            <div key={`${entry.at ?? "historique"}-${index}`} className="fig-bilan-table-row">
+              <span>{entry.at ?? "date non établie"}</span>
+              <span>{entry.verdict ?? "verdict non établi"}</span>
+              <span>{entry.requalifyReason ?? "requalification"}</span>
+              <span>snapshot précédent conservé</span>
+            </div>
+          ))
+        ) : (
+          <div className="fig-bilan-table-row is-empty">
+            <span>Aucun historique de requalification</span>
+            <span>—</span>
+            <span>—</span>
+            <span>le résultat courant reste le seul enregistré</span>
+          </div>
+        )}
+      </div>
+    </div>
+  );
+}
+
 function rubricText(
   byKey: Map<string, D8Rubric>,
   key: D8Rubric["key"],
@@ -150,7 +224,21 @@ export function RealizationBilan(props: {
   activeTab: BilanTab;
   onTabChange: (tab: BilanTab) => void;
   onDiscussWithNora?: () => void;
+  history?: Array<{ at?: string | null; verdict?: string | null; requalifyReason?: string | null }>;
+  initialSynthesisVariant?: "bilan" | "criteres";
+  identity?: {
+    interventionLabel?: string | null;
+    contractKey?: string | null;
+    contractVersion?: number | null;
+    contractTitle?: string | null;
+    attemptOrdinal?: string | null;
+  };
+  onOpenContract?: () => void;
+  onOpenFollowup?: () => void;
 }) {
+  const [synthesisVariant, setSynthesisVariant] = useState<"bilan" | "criteres">(
+    props.initialSynthesisVariant ?? "bilan",
+  );
   const byKey = new Map(props.rubrics.map((r) => [r.key, r]));
   const d = props.dossier;
   const verdictTone =
@@ -160,19 +248,22 @@ export function RealizationBilan(props: {
         ? "warn"
         : "warn";
[blank-context]
-  const cursorLabel = d?.terminalStatus
-    ? `${d.terminalStatus} · déclaré`
-    : byKey.get("realise")?.coverage === "COMPLETE"
-      ? "Terminé · déclaré"
-      : "Résultat déclaré";
+  const cursorLabel =
+    d?.terminalStatus === "finished" || d?.terminalStatus === "completed"
+      ? "Terminée · retour Cursor"
+      : d?.terminalStatus
+        ? d.terminalStatus
+        : byKey.get("realise")?.coverage === "COMPLETE"
+          ? "Terminée · retour Cursor"
+          : "Résultat non établi";
   const d8Label =
     props.verdict === "PASS"
-      ? "Conformité démontrée"
+      ? "Qualification établie"
       : props.verdict === "PARTIAL"
-        ? "Preuves incomplètes"
+        ? "Qualification partielle"
         : props.verdict === "Qualification en attente"
-      ? "Qualification en attente"
-      : props.verdict || "UNKNOWN";
+          ? "Qualification en attente"
+          : props.verdict || "Non établie";
   const analysis = props.analysis;
   const noraLabel = analysis
     ? analysis.provenance === "STUDIO_SYNTHESIS"
@@ -181,7 +272,11 @@ export function RealizationBilan(props: {
         ? "Analyse incomplète"
         : analysis.provenance === "UNAVAILABLE"
           ? "Non produite"
-          : `${OPINION_LABEL[analysis.opinion]}${analysis.provenance === "NORA_SUBSTITUTE" ? " · substitution" : " · consultatif"}`
+          : analysis.opinion === "reserved"
+        ? "Disponible · avec réserves"
+        : analysis.opinion === "favorable"
+          ? "Avis favorable"
+          : `${OPINION_LABEL[analysis.opinion]}${analysis.provenance === "NORA_SUBSTITUTE" ? " · substitution" : ""}`
     : props.noraAnalysisKind === "DETERMINISTIC_SYNTHESIS"
       ? "Synthèse Studio"
       : props.noraAnalysisKind === "NORA_SUBSTITUTE"
@@ -207,16 +302,22 @@ export function RealizationBilan(props: {
     >
       <header className="fig-bilan-head">
         <p className="fig-cv-kicker">
-          BILAN {props.attemptId.slice(0, 14).toUpperCase()}
-          {d?.contractId ? `  /  ${(d.contractId || "").slice(0, 14).toUpperCase()}` : ""}
-          {d?.dossierVersion != null ? `  /  DOSSIER V${d.dossierVersion}` : ""}
+          {[
+            props.identity?.interventionLabel,
+            props.identity?.contractKey
+              ? `${props.identity.contractKey}${props.identity.contractVersion != null ? ` V${props.identity.contractVersion}` : ""}`
+              : null,
+            `TENTATIVE ${props.identity?.attemptOrdinal ?? "1"}`,
+            d?.dossierVersion != null ? `BILAN V${d.dossierVersion}` : null,
+          ]
+            .filter(Boolean)
+            .join("  /  ")}
         </p>
         <h2 className="fig-bilan-title">
-          Bilan global : prévu, réalisé, preuves et impact
+          {props.identity?.contractTitle || "Bilan de la réalisation"}
         </h2>
-        <p className="fig-cv-meta" data-testid="bilan-attempt-id">
+        <p className="sr-only" data-testid="bilan-attempt-id">
           Tentative {props.attemptId}
-          {d?.handoffStatus ? ` · handoff ${d.handoffStatus}` : ""}
         </p>
       </header>
[blank-context]
@@ -225,14 +326,14 @@ export function RealizationBilan(props: {
           className="fig-bilan-appreciation"
           data-testid="bilan-appreciation-cursor"
         >
-          <p className="fig-bilan-appreciation-label">CURSOR</p>
+          <p className="fig-bilan-appreciation-label">EXÉCUTION</p>
           <p className={`fig-bilan-appreciation-status is-ok`}>{cursorLabel}</p>
         </article>
         <article
           className="fig-bilan-appreciation"
           data-testid="bilan-appreciation-d8"
         >
-          <p className="fig-bilan-appreciation-label">CONTRÔLE D8 / D9</p>
+          <p className="fig-bilan-appreciation-label">CONFORMITÉ</p>
           <p className={`fig-bilan-appreciation-status is-${verdictTone}`}>
             {d8Label}
           </p>
@@ -241,7 +342,7 @@ export function RealizationBilan(props: {
           className="fig-bilan-appreciation"
           data-testid="bilan-appreciation-nora"
         >
-          <p className="fig-bilan-appreciation-label">ANALYSE FINALE</p>
+          <p className="fig-bilan-appreciation-label">ANALYSE NORA</p>
           <p className={`fig-bilan-appreciation-status is-warn`}>{noraLabel}</p>
         </article>
       </div>
@@ -265,11 +366,18 @@ export function RealizationBilan(props: {
       </nav>
[blank-context]
       {props.activeTab === "synthese" ? (
-        <div data-testid="bilan-structured" data-tab="synthese">
+        <div data-testid="bilan-structured" data-tab="synthese" data-variant={synthesisVariant}>
+          {synthesisVariant === "criteres" ? (
+            <CriteriaAndHistory
+              evaluations={byKey.get("evaluation")?.evaluations ?? []}
+              history={props.history ?? []}
+            />
+          ) : null}
+          {synthesisVariant === "bilan" ? (
           <div className="fig-proof-grid" data-testid="bilan-structured-synthese">
             <ProofCard
               testId="bilan-rubric-prevu"
-              rubrique="PRÉVU ET RÉALISÉ"
+              rubrique="OBJECTIF ET TRAVAUX RÉALISÉS"
               facts={[
                 analysis?.objective || rubricText(byKey, "prevu", "Attendu : non renseigné"),
                 analysis?.works.length
@@ -290,41 +398,41 @@ export function RealizationBilan(props: {
                   "evaluation",
                   "Évaluation : couverture non démontrée",
                 ),
-                "PASS de commande ≠ conformité du contrat",
+                "Une déclaration de test n'est pas une preuve capturée.",
               ]}
             />
             <ProofCard
               testId="bilan-rubric-sources"
-              rubrique="GIT ET CONTINUITÉ"
+              rubrique="CRITÈRES ET ÉCARTS"
               facts={[
-                `Branche / base : ${d?.git?.branch ?? "N/A"} / ${d?.git?.baseRef ?? "N/A"}`,
-                `SHA de travail : ${d?.workSha ?? d?.git?.tipSha ?? "non établi"}`,
-                `Handoff : ${d?.handoffSha ?? d?.restitutions?.handoff?.commitSha ?? "non établi"}`,
-                `SHA distant vérifié : ${d?.git?.remoteSha ?? "non constaté"}`,
-                "Aucun PR, merge ni promotion induits",
+                analysis?.gaps.length
+                  ? `${analysis.gaps.length} écart${analysis.gaps.length > 1 ? "s" : ""} structuré${analysis.gaps.length > 1 ? "s" : ""}`
+                  : "Aucun écart structuré",
+                analysis?.gaps[0]?.finding || rubricText(byKey, "ecarts", "Constat : non établi"),
+                analysis?.gaps[0]?.impact || "Impact : non établi",
+                "Le détail est dans l'onglet Écarts.",
               ]}
             />
             <ProofCard
               testId="bilan-rubric-resume"
-              rubrique="RAPPORT, MANIFESTE ET CAPTURES"
+              rubrique="RESTITUTIONS DISPONIBLES"
               facts={[
-                rubricText(byKey, "resume", "Résumé : MISSING"),
-                `Handoff : ${d?.handoffId ?? "MISSING"} (${d?.handoffStatus ?? "MISSING"})`,
-                `Intégrité : ${d?.integrityHash ?? "information non établie"}`,
-                analysis?.appreciation || "Appréciation : non établie",
+                `Rapport Cursor : ${d?.restitutions?.sdk?.availability ?? "non établi"}`,
+                `Review Handoff : ${d?.restitutions?.handoff?.availability ?? d?.handoffStatus ?? "non établi"}`,
+                `Productions Git : ${d?.restitutions?.productions?.availability ?? "non établie"}`,
+                d?.restitutions?.sdk?.fingerprint
+                  ? `Empreinte : ${d.restitutions.sdk.fingerprint}`
+                  : "Empreinte : non établie",
               ]}
             />
           </div>
+          ) : null}
           <section className="fig-bilan-nora-band" data-testid="bilan-nora-analysis">
             <p className="fig-bilan-nora-kicker">
-              AVIS DE NORA&nbsp;&nbsp;/&nbsp;&nbsp;
-              {props.noraAnalysisKind === "NORA_COGNITIVE"
-                ? "CONSULTATIF"
-                : props.noraAnalysisKind === "DETERMINISTIC_SYNTHESIS"
-                  ? "SYNTHÈSE DÉTERMINISTE (≠ NORA LIVE)"
-                  : "ABSENT"}
+              ANALYSE ET RECOMMANDATION NORA
             </p>
             <p className="fig-bilan-nora-body">{noraBody}</p>
+            <div className="fig-bilan-nora-actions">
             {props.onDiscussWithNora ? (
               <button
                 type="button"
@@ -335,7 +443,29 @@ export function RealizationBilan(props: {
                 En discuter avec Nora →
               </button>
             ) : null}
+            <button
+              type="button"
+              className="fig-cv-link"
+              data-testid="bilan-variant-criteres"
+              onClick={() =>
+                setSynthesisVariant((current) => (current === "criteres" ? "bilan" : "criteres"))
+              }
+            >
+              {synthesisVariant === "criteres" ? "Retour au bilan" : "Critères et historique"}
+            </button>
+            {props.onOpenContract ? (
+              <button type="button" className="fig-cv-link" data-testid="bilan-open-contract" onClick={props.onOpenContract}>
+                Voir le contrat
+              </button>
+            ) : null}
+            {props.onOpenFollowup ? (
+              <button type="button" className="fig-cv-link" data-testid="bilan-open-followup" onClick={props.onOpenFollowup}>
+                Suivre la réalisation
+              </button>
+            ) : null}
+            </div>
           </section>
+          {synthesisVariant === "bilan" ? (
           <div className="fig-proof-grid">
             <ProofCard
               testId="bilan-rubric-impact"
@@ -348,9 +478,9 @@ export function RealizationBilan(props: {
             />
             <ProofCard
               testId="bilan-rubric-verdict"
-              rubrique="VERDICT D8 ET SUITE"
+              rubrique="CONCLUSION ET SUITE"
               facts={[
-                rubricText(byKey, "verdict", `Verdict : ${props.verdict || "UNKNOWN"}`),
+                rubricText(byKey, "verdict", d8Label),
                 ...(analysis?.recommendations.length
                   ? analysis.recommendations
                   : [
@@ -363,6 +493,7 @@ export function RealizationBilan(props: {
               ]}
             />
           </div>
+          ) : null}
         </div>
       ) : null}
[blank-context]
@@ -477,7 +608,7 @@ export function RealizationBilan(props: {
               ) : null}
             </div>
             <p className="fig-cv-meta" data-testid="bilan-rubric-evaluation">
-              {rubricText(byKey, "evaluation", "Évaluation D8 : non étayée.")}
+              {rubricText(byKey, "evaluation", "Évaluation : non étayée.")}
             </p>
           </section>
         </div>
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index 600cc526..e7f0c347 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -159,6 +159,9 @@ export function RealizationFollowup(props: Props) {
             <div className="fig-followup-actions">
               <button type="button" className="fig-followup-button" onClick={props.onContract}>Voir le contrat</button>
               <button type="button" className="fig-followup-button" onClick={props.onWork}>Retour au travail</button>
+              {view.kind === "finished_available" || view.kind === "finished_partial" || view.kind === "stopped" || view.kind === "failed" ? (
+                <button type="button" className="fig-followup-button" data-testid="followup-bilan" onClick={props.onResults}>Consulter le bilan</button>
+              ) : null}
             </div>
             <button type="button" className="fig-followup-quiet" data-testid="followup-back-registry" onClick={props.onRegistry}>Retour au registre</button>
           </div>
diff --git a/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx b/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx
index c2eae3d0..247bf5f5 100644
--- a/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx
@@ -5,23 +5,37 @@ import { useProjectSpace } from "@/components/shell/ProjectSpaceContext";
 import { ProjectChrome } from "./ProjectChrome";
 import { RealizationFollowup, type FollowupProduction } from "./RealizationFollowup";
 import { projectRealizationFollowup, type FollowupAction } from "./realization-followup";
+import { NoraConversation } from "./NoraConversation";
+import { CursorRealizationSurface } from "./CursorRealizationSurface";
 import {
   finishedReferenceIdentity,
   referenceRestitutions,
   referenceSource,
+  resultsReferencePreview,
 } from "./visual-reference-fixtures";
[blank-context]
 /**
  * Renders the product shell and the product follow-up.
  * Callbacks record nothing and call nothing.
  */
-export function VisualReferenceFrame() {
-  const [state, setState] = useState("finished_available");
-  const [volume, setVolume] = useState(false);
+export function VisualReferenceFrame(props: {
+  initialFrame?: string;
+  initialIncomplete?: boolean;
+  initialVolume?: boolean;
+}) {
+  const [state, setState] = useState(props.initialFrame || "finished_available");
+  const [frame, setFrame] = useState(props.initialFrame || "12.17");
+  const [incomplete, setIncomplete] = useState(Boolean(props.initialIncomplete));
+  const [volume, setVolume] = useState(Boolean(props.initialVolume));
+  const [draft, setDraft] = useState("");
   useEffect(() => {
     const params = new URLSearchParams(window.location.search);
-    const requested = params.get("state");
-    if (requested) setState(requested);
+    const requested = params.get("frame") || params.get("state");
+    if (requested) {
+      setFrame(requested);
+      setState(requested);
+    }
+    if (params.get("case") === "incomplete") setIncomplete(true);
     if (params.get("volume") === "1") setVolume(true);
   }, []);
   const source = referenceSource(state);
@@ -44,6 +58,37 @@ export function VisualReferenceFrame() {
   const ignore = () => undefined;
   const ignoreAction = (_action: FollowupAction) => undefined;
   const ignoreProduction = (_item: FollowupProduction) => undefined;
+  const resultsFrame = ["12.08", "12.08b", "12.11", "12.12", "12.13"].includes(frame);
+  if (frame === "12.09") {
+    return (
+      <ProjectChrome projectId="visual-reference" projectName={identity.projectName} surface="travail" loadState="ready">
+        <NoraConversation
+          messages={[
+            { id: "m1", role: "assistant", content: "Le bilan joint est un exemple. Je ne lance ni analyse ni réalisation.", status: "complete" },
+          ]}
+          draft={draft}
+          busy={false}
+          onDraft={setDraft}
+          onSend={ignore}
+          embeddedInStage
+          dossierAttachment={{ attemptId: "res-007", contractId: "ex-007", dossierVersion: 1, verdictD8: "Qualification partielle" }}
+          onRemoveDossierAttachment={ignore}
+        />
+      </ProjectChrome>
+    );
+  }
+  if (resultsFrame) {
+    return (
+      <ProjectChrome projectId="visual-reference" projectName={identity.projectName} surface="publication" loadState="ready">
+        <CursorRealizationSurface
+          projectId="visual-reference"
+          projectName={identity.projectName}
+          mode="results"
+          referencePreview={resultsReferencePreview(frame, incomplete)}
+        />
+      </ProjectChrome>
+    );
+  }
   return (
     <ProjectChrome
       projectId="visual-reference"
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index f46bf8ad..7fd5b485 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -6963,6 +6963,11 @@
   line-height: 1.4;
   overflow-wrap: anywhere;
 }
+.fig-bilan-nora-actions {
+  display: flex;
+  flex-wrap: wrap;
+  gap: 4px 16px;
+}
 .fig-bilan-table-block { min-width: 0; }
 .fig-bilan-table {
   display: flex;
@@ -7916,17 +7921,18 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   display: grid;
   grid-template-columns: minmax(280px, 437fr) minmax(0, 903fr);
   gap: 18px;
-  align-items: start;
+  align-items: stretch;
   min-width: 0;
 }
 .fig-results-bilans-list,
 .fig-results-dossier {
   min-width: 0;
-  padding: 20px;
   border: 1px solid #2b3850;
   border-radius: 10px;
   background: #151d2c;
 }
+.fig-results-bilans-list { padding: 20px; }
+.fig-results-dossier { padding: 18px 21px 17px; }
 .fig-results-bilans-head {
   display: flex;
   align-items: center;
@@ -7939,21 +7945,39 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   color: #f3f5ff;
 }
 .fig-results-bilans-count {
-  font-size: 11px;
+  font-size: 10px;
+  font-weight: 600;
   padding: 7px;
   border-radius: 15px;
   border: 1px solid #2b3850;
   background: #242c4b;
-  color: #a3b0c7;
+  color: #7477ed;
   white-space: nowrap;
 }
+.fig-results-list-sub {
+  margin: 6px 0 0;
+  font-size: 12px;
+  color: #a3b0c7;
+}
+.fig-results-intervention-title {
+  margin: 0;
+  font-size: 12px;
+  font-weight: 600;
+  color: #f3f5ff;
+}
+.fig-results-intervention {
+  display: flex;
+  flex-direction: column;
+  gap: 6px;
+  margin-top: 6px;
+}
 .fig-results-bilans-ul {
   list-style: none;
-  margin: 12px 0 0;
-  padding: 0;
+  margin: 0;
+  padding: 0 0 0 14px;
   display: flex;
   flex-direction: column;
-  gap: 12px;
+  gap: 6px;
 }
 .fig-results-bilan-card {
   display: flex;
@@ -7962,7 +7986,7 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   gap: 6px;
   width: 100%;
   text-align: left;
-  padding: 13px;
+  padding: 10px 12px;
   border-radius: 10px;
   border: 1px solid #2b3850;
   background: #1b2639;
diff --git a/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts b/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
index a0416e35..a71ca57a 100644
--- a/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
@@ -139,6 +139,198 @@ export function referenceRestitutions(state: string | null | undefined): Followu
   ];
 }
[blank-context]
+import type { ResultsReferencePreview } from "./CursorRealizationSurface";
+import type { BilanTab } from "./RealizationBilan";
+
+const EXAMPLE = "Exemple fictif";
+
+function exampleContract(
+  id: string,
+  key: string,
+  version: number,
+  interventionId: string,
+  title: string,
+): ResultsReferencePreview["contracts"][number] {
+  return {
+    id,
+    contractKey: key,
+    version,
+    fingerprint: `fp-${key}`,
+    status: "READY",
+    interventionId,
+    body: {
+      title,
+      engagements: [],
+      volets: {},
+      instructionText: EXAMPLE,
+      risks: [],
+      exclusions: [],
+    } as unknown as ResultsReferencePreview["contracts"][number]["body"],
+    createdAt: START,
+  };
+}
+
+function exampleAttempt(
+  attemptId: string,
+  contractId: string,
+  contractKey: string,
+  contractVersion: number,
+  summary: string,
+): ResultsReferencePreview["attempts"][number] {
+  return {
+    attemptId,
+    status: "COMPLETED",
+    fingerprint: `fp-${attemptId}`,
+    correlationKey: attemptId,
+    decisionId: null,
+    createdAt: START,
+    updatedAt: END,
+    plan: { contractId, contractKey, contractVersion },
+    live: {
+      terminalStatus: "finished",
+      lastActivitySummary: summary,
+      restitutionHandoffId: "handoff-exemple",
+      tripleRestitution: {
+        collectedAt: END,
+        sdk: { availability: "received", currentAccess: "authorized" },
+        handoff: { availability: "accessible", commitSha: "9a7c2d1e4b80", currentAccess: "authorized" },
+        productions: { availability: "publication_observed", commitSha: "9a7c2d1e4b80", bounded: true, currentAccess: "authorized" },
+      },
+    },
+  };
+}
+
+/** Horizon example for the isolated harness. Never a business fact. */
+export function resultsReferencePreview(frame: string, incomplete: boolean): ResultsReferencePreview {
+  const tab: BilanTab =
+    frame === "12.11" ? "livrables" : frame === "12.12" ? "git" : frame === "12.13" ? "ecarts" : "synthese";
+  const attempts = [
+    exampleAttempt("res-007", "ex-007", "EX-007", 2, "Qualification partielle · avis réservé"),
+    exampleAttempt("res-006", "ex-006", "EX-006", 1, "Avis favorable"),
+    exampleAttempt("res-005", "ex-005", "EX-005", 1, "Résultat partiel"),
+    exampleAttempt("res-003", "ex-003", "EX-003", 1, "Avis favorable"),
+  ];
+  const contracts = [
+    exampleContract("ex-007", "EX-007", 2, "int-01", "Contrôler les erreurs de validation"),
+    exampleContract("ex-006", "EX-006", 1, "int-01", "Compléter les tests de régression"),
+    exampleContract("ex-005", "EX-005", 1, "int-02", "Examiner la migration de données"),
+    exampleContract("ex-003", "EX-003", 1, "int-03", "Actualiser les contrats API"),
+  ];
+  return {
+    tab,
+    variant: frame === "12.08b" ? "criteres" : "bilan",
+    attempts,
+    contracts,
+    interventions: [
+      { id: "int-01", title: "INT-01 · Fiabiliser les validations", status: "active" },
+      { id: "int-02", title: "INT-02 · Sécuriser la migration", status: "active" },
+      { id: "int-03", title: "INT-03 · API et permissions", status: "active" },
+    ],
+    selectedAttemptId: "res-007",
+    bilan: incomplete
+      ? {
+          verdict: "PARTIAL",
+          rubrics: [],
+          limits: ["STUDIO_SNAPSHOT:exemple-incomplet"],
+          noraAnalysisKind: null,
+          analysis: null,
+          dossier: {
+            attemptId: "res-007",
+            contractId: "ex-007",
+            dossierVersion: 1,
+            availability: "partial",
+            qualificationState: "pending",
+            noraAnalysis: "not_produced",
+            terminalStatus: "finished",
+            filesCreatedState: "unknown",
+            filesModifiedState: "unknown",
+            testsDeclaredState: "unknown",
+            testsCapturedState: "unknown",
+          },
+          history: [],
+        }
+      : {
+          verdict: "PARTIAL",
+          rubrics: [
+            {
+              key: "evaluation",
+              title: "Évaluation",
+              content: "Deux contrôles déclarés, traces insuffisantes.",
+              coverage: "PARTIAL",
+              evaluations: [
+                {
+                  criterion: "Les erreurs de validation sont corrigées",
+                  status: "partial",
+                  evidenceRefs: ["proof:rapport"],
+                  note: "Déclaré par Cursor, non recoupé.",
+                },
+              ],
+            },
+          ],
+          limits: ["STUDIO_SNAPSHOT:exemple"],
+          noraAnalysisKind: "NORA_COGNITIVE",
+          analysis: {
+            opinion: "reserved",
+            provenance: "NORA_SUBSTITUTE",
+            objective: "Objectif : corriger les règles de validation",
+            summary: "Les travaux décrits répondent à l'objectif. Les preuves de tests et de publication restent à compléter.",
+            works: ["Cursor déclare les corrections et les tests associés."],
+            appreciation: "Réservé",
+            gaps: [
+              {
+                title: "É-01 · Preuves de test",
+                nature: "preuve absente",
+                criterion: "Les contrôles déclarés sont capturés",
+                finding: "Traces insuffisantes pour confirmer les résultats",
+                refs: [],
+                impact: "La conformité complète n'est pas démontrée.",
+                severity: "réserve",
+                recommendation: "Compléter les preuves avant de poursuivre.",
+                status: "ouvert",
+              },
+            ],
+            impacts: ["Les règles de validation restent à confirmer.", "Aucun jalon franchi automatiquement."],
+            recommendations: ["Compléter les preuves avant de poursuivre.", "Réception : décision du Pilote."],
+            consultedRefs: ["proof:rapport"],
+            accessLimits: [],
+          },
+          dossier: {
+            attemptId: "res-007",
+            contractId: "ex-007",
+            handoffId: "handoff-exemple",
+            handoffStatus: "accessible",
+            dossierVersion: 1,
+            integrityHash: "empreinte-exemple",
+            terminalStatus: "finished",
+            workSha: "9a7c2d1e4b80",
+            handoffSha: "9a7c2d1e4b80",
+            availability: "partial",
+            qualificationState: "present",
+            noraAnalysis: "present",
+            filesCreated: ["src/validation/rules.ts"],
+            filesModified: ["src/validation/form.ts", "src/validation/messages.ts"],
+            filesCreatedState: "listed",
+            filesModifiedState: "listed",
+            testsDeclared: ["validation.unit", "validation.browser"],
+            testsCaptured: ["validation.unit"],
+            testsDeclaredState: "listed",
+            testsCapturedState: "listed",
+            git: { branch: "qual/ex-007-v2", baseRef: "main", tipSha: "9a7c2d1e4b80", remoteSha: null },
+            restitutions: {
+              sdk: { availability: "reçu", fingerprint: "empreinte-exemple" },
+              handoff: { availability: "accessible", commitSha: "9a7c2d1e4b80" },
+              productions: { availability: "publication à confirmer", bounded: true },
+            },
+            facts: [
+              { reference: "src/validation/form.ts", operation: "modified", source: "sdk", observation: "declared", proofLevel: "declared", limit: null },
+              { reference: "src/validation/rules.ts", operation: "created", source: "git", observation: "observed", proofLevel: "held", limit: null },
+            ],
+          },
+          history: [{ at: "2026-12-01T08:40:00.000Z", verdict: "PARTIAL", requalifyReason: "preuves incomplètes" }],
+        },
+  };
+}
+
 export const finishedReferenceIdentity = {
   projectName: "Projet Horizon",
   interventionCode: "INT-01",
diff --git a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
index 6aa219e2..6f7b519e 100644
--- a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
+++ b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
@@ -319,6 +319,7 @@ html.studio-shell-lock body {
   line-height: 16px;
 }
 .studio-shell-main[data-realization-layout="1"] [data-testid="execution-surface-ml5"],
+.studio-shell-main[data-realization-layout="1"] [data-testid="publication-surface-ml5"],
 .studio-shell-main[data-realization-layout="1"] .fig-cursor-realization {
   flex: 1 1 0%;
   min-height: 0;
@@ -333,6 +334,19 @@ html.studio-shell-lock body {
   overflow: hidden;
   grid-template-rows: minmax(0, 1fr);
 }
+.studio-shell-main[data-realization-layout="1"] .fig-results-split {
+  flex: 0 0 688px;
+  height: 688px;
+  min-height: 0;
+  overflow: hidden;
+  grid-template-rows: minmax(0, 1fr);
+}
+.studio-shell-main[data-realization-layout="1"] .fig-results-bilans-list,
+.studio-shell-main[data-realization-layout="1"] .fig-results-dossier {
+  height: 688px;
+  min-height: 0;
+  overflow: auto;
+}
 .studio-shell-main[data-realization-layout="1"] .fig-exec-list-panel,
 .studio-shell-main[data-realization-layout="1"] .fig-exec-detail-panel {
   min-height: 0;
@@ -344,8 +358,12 @@ html.studio-shell-lock body {
   .studio-shell-main[data-realization-layout="1"] .project-ml5-realization-stage {
     overflow: auto;
   }
-  .studio-shell-main[data-realization-layout="1"] .fig-exec-split {
+  .studio-shell-main[data-realization-layout="1"] .fig-exec-split,
+  .studio-shell-main[data-realization-layout="1"] .fig-results-split,
+  .studio-shell-main[data-realization-layout="1"] .fig-results-bilans-list,
+  .studio-shell-main[data-realization-layout="1"] .fig-results-dossier {
     flex: 1 0 auto;
+    height: auto;
     overflow: visible;
     grid-template-rows: auto;
   }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
index 45887094..ffd44e0d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
@@ -13,6 +13,7 @@ import {
   knowledgeSubjects,
 } from "@/db/schema";
 import { getPreparationContext } from "@/domains/preparation/service";
+import { filterAcquisForConsultation } from "@/domains/knowledge/derived-consultation";
 import { emitObs } from "@/lib/observability";
[blank-context]
 import type { ToolSourceJournal } from "./tool-source-journal";
@@ -170,19 +171,23 @@ export async function searchProjectResources(scope: D4ToolScope, input: SearchPr
             )
           : undefined,
       );
-      const rows = await db
-        .select({
-          id: knowledgeAcquis.id,
-          kind: knowledgeAcquis.kind,
-          statement: knowledgeAcquis.statement,
-          status: knowledgeAcquis.status,
-          subjectId: knowledgeAcquis.subjectId,
-        })
-        .from(knowledgeAcquis)
-        .where(where)
-        .orderBy(asc(knowledgeAcquis.id))
-        .offset(localOffset)
-        .limit(take);
+      const rows = await filterAcquisForConsultation(
+        scope.pilotId,
+        await db
+          .select({
+            id: knowledgeAcquis.id,
+            kind: knowledgeAcquis.kind,
+            statement: knowledgeAcquis.statement,
+            status: knowledgeAcquis.status,
+            subjectId: knowledgeAcquis.subjectId,
+            provenanceJson: knowledgeAcquis.provenanceJson,
+          })
+          .from(knowledgeAcquis)
+          .where(where)
+          .orderBy(asc(knowledgeAcquis.id))
+          .offset(localOffset)
+          .limit(take),
+      );
       for (const r of rows) {
         page.push({
           type: "acquis",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index c2d6a957..531c76b8 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -75,6 +75,8 @@ export type NoraGenerateInput = {
     projectId?: string;
     /** C12 — when set, D8 evidence read tools are bound to this attempt. */
     attemptId?: string;
+    /** Selected snapshot. Readers refuse a later qualification of the same attempt. */
+    snapshotRef?: string | null;
     /** When set, each recorded tool source emits OBSERVED activity mid-turn (C01). */
     activityContext?: {
       conversationId: string;
@@ -1179,6 +1181,7 @@ async function runLiveWithToolsInner(
         pilotId: input.toolScope.pilotId,
         projectId: input.toolScope.projectId,
         attemptId: input.toolScope.attemptId,
+        snapshotRef: input.toolScope.snapshotRef,
         budget: sharedToolBudget,
         sourceJournal,
       });
@@ -2053,6 +2056,7 @@ export async function generateNoraReply(input: NoraGenerateInput): Promise<NoraG
       pilotId: input.toolScope.pilotId,
       projectId: input.toolScope.projectId,
       attemptId: input.toolScope.attemptId,
+      snapshotRef: input.toolScope.snapshotRef,
       budget: { remainingCalls: 16, remainingChars: 200_000 },
       sourceJournal,
     });
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
index 4f5f847f..a8014d0b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
@@ -20,14 +20,22 @@ import {
 } from "@/domains/proofs/d8-evidence-read";
 import { resolveStudioRestitutionAccess } from "@/domains/proofs/studio-qualification";
[blank-context]
-export const continuityMutationHook: { beforeEffect: (() => Promise<void>) | null } = {
+export const continuityMutationHook: {
+  beforeEffect: (() => Promise<void>) | null;
+  beforeRead: (() => Promise<void>) | null;
+} = {
   beforeEffect: null,
+  beforeRead: null,
 };
[blank-context]
 /** Lines actually handed to the conductor for the latest resolved turn. Not a store. */
 export const continuityConductorObservation: { lines: string[] | null } = { lines: null };
[blank-context]
-export type ContinuityCriterion = { status: "satisfied" | "not_satisfied"; text: string };
+export type ContinuityCriterion = {
+  status: "satisfied" | "not_satisfied";
+  text: string;
+  evidenceRefs: string[];
+};
 export type ContinuityGap = { nature: string; title: string; finding: string; refs: string[] };
[blank-context]
 export type RealizationContinuityStatus =
@@ -196,6 +204,24 @@ function emptyReading(): {
   return { criteria: [], establishedGaps: [], declarations: [] };
 }
[blank-context]
+type StoredEvaluation = {
+  criterion?: unknown;
+  status?: unknown;
+  evidenceRefs?: unknown;
+};
+
+function corroboratedCriterion(evaluation: StoredEvaluation): ContinuityCriterion | null {
+  const text = typeof evaluation.criterion === "string" ? evaluation.criterion.trim() : "";
+  const refs = Array.isArray(evaluation.evidenceRefs)
+    ? evaluation.evidenceRefs.filter((ref): ref is string => typeof ref === "string" && ref.trim().length > 0)
+    : [];
+  if (!text || refs.length === 0) return null;
+  if (evaluation.status === "satisfied" || evaluation.status === "not_satisfied") {
+    return { status: evaluation.status, text, evidenceRefs: refs };
+  }
+  return null;
+}
+
 async function structuredReading(
   input: { pilotId: string; projectId: string; attemptId: string },
   analysis: RealizationAnalysis | null,
@@ -214,17 +240,56 @@ async function structuredReading(
       .limit(1)
   )[0];
   const criteria: ContinuityCriterion[] = [];
+  let structured = false;
   try {
-    const rubrics = JSON.parse(row?.rubricsJson || "[]") as Array<{ key?: string; content?: string }>;
+    const rubrics = JSON.parse(row?.rubricsJson || "[]") as Array<{
+      key?: string;
+      evaluations?: StoredEvaluation[];
+    }>;
     const evaluation = rubrics.find((rubric) => rubric.key === "evaluation");
-    for (const line of (evaluation?.content ?? "").split("\n")) {
-      if (line.startsWith("satisfied: ")) criteria.push({ status: "satisfied", text: line.slice("satisfied: ".length) });
-      if (line.startsWith("not_satisfied: ")) {
-        criteria.push({ status: "not_satisfied", text: line.slice("not_satisfied: ".length) });
+    if (Array.isArray(evaluation?.evaluations)) {
+      structured = true;
+      for (const item of evaluation.evaluations) {
+        const criterion = corroboratedCriterion(item);
+        if (criterion) criteria.push(criterion);
       }
     }
   } catch {
-    /* a malformed rubric does not become a fact */
+    structured = false;
+  }
+  if (!structured) {
+    const attempt = (
+      await db
+        .select({ resultJson: effectAttempts.resultJson })
+        .from(effectAttempts)
+        .where(
+          and(
+            eq(effectAttempts.id, input.attemptId),
+            eq(effectAttempts.projectId, input.projectId),
+            eq(effectAttempts.pilotId, input.pilotId),
+          ),
+        )
+        .limit(1)
+    )[0];
+    try {
+      const live = JSON.parse(attempt?.resultJson || "{}") as {
+        studioQualificationObservations?: {
+          criterionEvidence?: Record<string, { refs?: unknown; verified?: unknown; contradicted?: unknown }>;
+        };
+      };
+      const evidence = live.studioQualificationObservations?.criterionEvidence ?? {};
+      for (const [criterion, item] of Object.entries(evidence)) {
+        const refs = Array.isArray(item?.refs) ? item.refs.filter((ref): ref is string => typeof ref === "string") : [];
+        if (refs.length === 0) continue;
+        if (item?.contradicted === true) {
+          criteria.push({ status: "not_satisfied", text: criterion, evidenceRefs: refs });
+        } else if (item?.verified === true) {
+          criteria.push({ status: "satisfied", text: criterion, evidenceRefs: refs });
+        }
+      }
+    } catch {
+      /* retained observations that cannot be read stay observations, not facts */
+    }
   }
   const establishedGaps: ContinuityGap[] = (analysis?.gaps ?? []).map((gap) => ({
     nature: gap.nature,
@@ -239,11 +304,13 @@ export async function authorizedReaderLines(input: {
   pilotId: string;
   projectId: string;
   attemptId: string;
+  snapshotRef?: string | null;
 }): Promise<string[]> {
   const scope = () => ({
     pilotId: input.pilotId,
     projectId: input.projectId,
     attemptId: input.attemptId,
+    snapshotRef: input.snapshotRef ?? null,
     budget: { remainingCalls: 4, remainingChars: 8_000 },
   });
   const [contract, qualification, handoff, sdk] = await Promise.all([
@@ -331,10 +398,11 @@ export function continuityContextSnippets(context: RealizationContinuityContext)
     lines.push("Analyse Nora absente. Poursuivre avec les faits accessibles et signaler cette limite. Ne pas inventer d'avis.");
   }
   for (const criterion of context.criteria) {
+    const proofs = criterion.evidenceRefs.join(", ");
     lines.push(
       criterion.status === "satisfied"
-        ? `Critère satisfait, acquis de cette tentative : ${criterion.text}`
-        : `Critère non satisfait, écart établi : ${criterion.text}`,
+        ? `Critère satisfait, acquis de cette tentative : ${criterion.text} (preuves : ${proofs})`
+        : `Critère non satisfait, écart établi : ${criterion.text} (preuves : ${proofs})`,
     );
   }
   for (const gap of context.establishedGaps) {
@@ -375,15 +443,16 @@ export async function capitalizeResolvedRealization(input: {
     });
   }
   for (const criterion of input.context.criteria) {
+    const proofs = criterion.evidenceRefs.join(", ");
     if (criterion.status === "satisfied") {
       items.push({
-        statement: `Acquis étayé de la tentative ${input.context.attemptId} : ${criterion.text}`,
+        statement: `Acquis étayé de la tentative ${input.context.attemptId} : ${criterion.text} (preuves : ${proofs})`,
         kind: "FACT",
         epistemic: "established",
       });
     } else {
       items.push({
-        statement: `Écart établi de la tentative ${input.context.attemptId} : ${criterion.text}`,
+        statement: `Écart établi de la tentative ${input.context.attemptId} : ${criterion.text} (preuves : ${proofs})`,
         kind: "FACT",
         epistemic: "established",
       });
@@ -391,15 +460,12 @@ export async function capitalizeResolvedRealization(input: {
   }
   for (const gap of input.context.establishedGaps) {
     const insufficient = gap.nature === "insufficient_proof" || gap.nature === "reserve" || gap.nature === "risk";
-    const corroborated = !insufficient && gap.refs.length > 0;
     items.push({
       statement: insufficient
         ? `Preuve insuffisante, non une non-conformité avérée : ${gap.title}`
-        : corroborated
-          ? `Écart établi de la tentative ${input.context.attemptId} : ${gap.title}`
-          : `Écart signalé, non corroboré : ${gap.title}`,
-      kind: insufficient ? "LIMIT" : corroborated ? "FACT" : "HYPOTHESIS",
-      epistemic: insufficient ? "limited" : corroborated ? "established" : "hypothesized",
+        : `Écart signalé, non corroboré : ${gap.title}`,
+      kind: insufficient ? "LIMIT" : "HYPOTHESIS",
+      epistemic: insufficient ? "limited" : "hypothesized",
     });
   }
   for (const declaration of input.context.declarations) {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index c8de67e5..99ccd1ac 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -39,6 +39,11 @@ import {
   reconstituteConfirmedD4Effects,
   selectRelevantKnowledgeContext,
 } from "@/domains/knowledge/service";
+import {
+  redactRestrictedText,
+  scrubRestrictedValue,
+  withheldDerivedStatements,
+} from "@/domains/knowledge/derived-consultation";
 import { getDocumentRevision, listDocuments } from "@/domains/document/service";
 import {
   admitDocumentCommand,
@@ -495,14 +500,13 @@ export async function listMessages(pilotId: string, preparationId: string) {
     .where(eq(messages.conversationId, ctx.conversation.id))
     .orderBy(asc(messages.ordinal));
   // E07 — project technical mission dumps as métier text (no DB rewrite).
+  const hidden = await withheldDerivedStatements(pilotId, preparationId);
   return rows.map((m) => {
-    if (
-      m.role === "assistant" &&
-      isTechnicalMissionAssistantContent(m.content, m.generationId)
-    ) {
-      return { ...m, content: projectMetierMissionMessage(m.content) };
-    }
-    return m;
+    const projected =
+      m.role === "assistant" && isTechnicalMissionAssistantContent(m.content, m.generationId)
+        ? projectMetierMissionMessage(m.content)
+        : m.content;
+    return { ...m, content: redactRestrictedText(projected, hidden) };
   });
 }
[blank-context]
@@ -615,20 +619,24 @@ export async function lookupDurableTurnByClientKey(
     fromJsonEffects: fromJsonKnowledgeEffects,
   });
[blank-context]
-  return {
-    found: true,
-    turnCommandId: row.id,
-    status: row.status,
-    generationId: row.generationId,
-    operationId: row.operationId,
-    userMessageId: row.userMessageId,
-    assistantMessageId: row.assistantMessageId,
-    pilotageEffect: resolved.pilotageEffect,
-    pilotageEffects: resolved.pilotageEffects,
-    knowledgeEffects,
-    idempotentReplay: true,
-    noraMode: "durable-lookup",
-  };
+  const hidden = await withheldDerivedStatements(pilotId, preparationId);
+  return scrubRestrictedValue(
+    {
+      found: true,
+      turnCommandId: row.id,
+      status: row.status,
+      generationId: row.generationId,
+      operationId: row.operationId,
+      userMessageId: row.userMessageId,
+      assistantMessageId: row.assistantMessageId,
+      pilotageEffect: resolved.pilotageEffect,
+      pilotageEffects: resolved.pilotageEffects,
+      knowledgeEffects,
+      idempotentReplay: true as const,
+      noraMode: "durable-lookup" as const,
+    },
+    hidden,
+  );
 }
[blank-context]
 /**
@@ -1490,6 +1498,7 @@ export async function postUserMessageAndNora(
   });
[blank-context]
   if (reserved.kind === "replay") {
+    const hiddenDerived = await withheldDerivedStatements(pilotId, preparationId);
     emitObs({
       event_name: "d3.turn.replay",
       component: "d3.conversation",
@@ -1504,15 +1513,18 @@ export async function postUserMessageAndNora(
     if (reserved.resultJson && reserved.status === "COMPLETE") {
       try {
         const parsed = JSON.parse(reserved.resultJson) as TurnResult;
-        return {
-          ...parsed,
-          operationId: reserved.operationId,
-          requestId,
-          idempotentReplay: true,
-          // Preserve factual decision flag from the stored terminal payload.
-          humanDecisionCreated: Boolean(parsed.humanDecisionCreated),
-          reconciled: reserved.reconciled,
-        };
+        return scrubRestrictedValue(
+          {
+            ...parsed,
+            operationId: reserved.operationId,
+            requestId,
+            idempotentReplay: true,
+            // Preserve factual decision flag from the stored terminal payload.
+            humanDecisionCreated: Boolean(parsed.humanDecisionCreated),
+            reconciled: reserved.reconciled,
+          },
+          hiddenDerived,
+        );
       } catch {
         /* fall through */
       }
@@ -1562,7 +1574,30 @@ export async function postUserMessageAndNora(
         resultJson: reserved.resultJson,
         fromJsonEffects: replayKnowledgeEffects,
       });
-      return {
+      return scrubRestrictedValue(
+        {
+          operationId: reserved.operationId,
+          requestId,
+          status: reserved.status,
+          idempotentReplay: true,
+          generationId: reserved.generationId,
+          userMessageId: reserved.userMessageId,
+          assistantMessageId: reserved.assistantMessageId,
+          humanDecisionCreated: resolved.humanDecisionCreated,
+          pilotageEffect: resolved.pilotageEffect,
+          pilotageEffects: resolved.pilotageEffects,
+          reconciled: reserved.reconciled,
+          noraMode: "replay-terminal",
+          capitalisation: reconstituted.capitalisation,
+          capitalisationLimit: reconstituted.capitalisationLimit,
+          documentSave: reconstituted.documentSave,
+          knowledgeEffects,
+        },
+        hiddenDerived,
+      );
+    }
+    return scrubRestrictedValue(
+      {
         operationId: reserved.operationId,
         requestId,
         status: reserved.status,
@@ -1570,30 +1605,13 @@ export async function postUserMessageAndNora(
         generationId: reserved.generationId,
         userMessageId: reserved.userMessageId,
         assistantMessageId: reserved.assistantMessageId,
-        humanDecisionCreated: resolved.humanDecisionCreated,
-        pilotageEffect: resolved.pilotageEffect,
-        pilotageEffects: resolved.pilotageEffects,
+        humanDecisionCreated: false,
+        pilotageEffect: null,
         reconciled: reserved.reconciled,
-        noraMode: "replay-terminal",
-        capitalisation: reconstituted.capitalisation,
-        capitalisationLimit: reconstituted.capitalisationLimit,
-        documentSave: reconstituted.documentSave,
-        knowledgeEffects,
-      };
-    }
-    return {
-      operationId: reserved.operationId,
-      requestId,
-      status: reserved.status,
-      idempotentReplay: true,
-      generationId: reserved.generationId,
-      userMessageId: reserved.userMessageId,
-      assistantMessageId: reserved.assistantMessageId,
-      humanDecisionCreated: false,
-      pilotageEffect: null,
-      reconciled: reserved.reconciled,
-      noraMode: reserved.status === "COMPLETE" ? "deterministic-fixture" : "replay-terminal",
-    };
+        noraMode: reserved.status === "COMPLETE" ? "deterministic-fixture" : "replay-terminal",
+      },
+      hiddenDerived,
+    );
   }
[blank-context]
   emitObs({
@@ -1627,6 +1645,16 @@ export async function postUserMessageAndNora(
       observedSnapshotRef: opts?.realizationAttachment?.observedSnapshotRef ?? null,
       observedQualificationId: opts?.realizationAttachment?.observedQualificationId ?? null,
     });
+    if (continuityMutationHook.beforeRead) {
+      await continuityMutationHook.beforeRead();
+      continuity = await resolveRealizationContinuityContext({
+        pilotId,
+        projectId: ctx.project.id,
+        attemptId: hintedAttempt,
+        observedSnapshotRef: opts?.realizationAttachment?.observedSnapshotRef ?? null,
+        observedQualificationId: opts?.realizationAttachment?.observedQualificationId ?? null,
+      });
+    }
   }
   const readerLines =
     continuity?.status === "authorized" && ctx.project?.id
@@ -1634,6 +1662,7 @@ export async function postUserMessageAndNora(
           pilotId,
           projectId: ctx.project.id,
           attemptId: continuity.attemptId,
+          snapshotRef: continuity.snapshotRef,
         })
       : [];
   const contextSnippets = [
@@ -1821,6 +1850,7 @@ export async function postUserMessageAndNora(
             operationId: reserved.operationId,
             projectId: ctx.project?.id,
             attemptId: continuity?.status === "authorized" ? continuity.attemptId : undefined,
+            snapshotRef: continuity?.status === "authorized" ? continuity.snapshotRef : undefined,
             activityContext: {
               conversationId: reserved.conversationId,
               turnCommandId: reserved.commandId,
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts b/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
new file mode 100644
index 00000000..cd71047e
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
@@ -0,0 +1,122 @@
+/**
+ * Current consultation rights for an acquisition derived from a realization.
+ * The stored row stays. An independent acquisition is unchanged.
+ */
+import { and, eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import { effectAttempts, knowledgeAcquis } from "@/db/schema";
+import { resolveStudioRestitutionAccess } from "@/domains/proofs/studio-qualification";
+
+function realizationAttemptId(provenanceJson: string): string | null {
+  try {
+    const parsed = JSON.parse(provenanceJson) as {
+      sourceKind?: string;
+      sourceId?: string;
+      contributionKind?: string;
+    };
+    if (
+      parsed.sourceKind === "nora" &&
+      parsed.contributionKind === "nora_analysis" &&
+      typeof parsed.sourceId === "string" &&
+      parsed.sourceId.startsWith("efx_")
+    ) {
+      return parsed.sourceId;
+    }
+  } catch {
+    return null;
+  }
+  return null;
+}
+
+async function attemptStillConsultable(pilotId: string, attemptId: string): Promise<boolean> {
+  const attempt = (
+    await db
+      .select({ projectId: effectAttempts.projectId, pilotId: effectAttempts.pilotId })
+      .from(effectAttempts)
+      .where(eq(effectAttempts.id, attemptId))
+      .limit(1)
+  )[0];
+  if (!attempt || attempt.pilotId !== pilotId) return false;
+  const access = await resolveStudioRestitutionAccess({
+    pilotId,
+    projectId: attempt.projectId,
+    attemptId,
+  });
+  return access.contentAuthorized;
+}
+
+export async function filterAcquisForConsultation<T extends { provenanceJson: string }>(
+  pilotId: string,
+  rows: T[],
+): Promise<T[]> {
+  const verdict = new Map<string, boolean>();
+  const visible: T[] = [];
+  for (const row of rows) {
+    const attemptId = realizationAttemptId(row.provenanceJson);
+    if (!attemptId) {
+      visible.push(row);
+      continue;
+    }
+    let allowed = verdict.get(attemptId);
+    if (allowed === undefined) {
+      allowed = await attemptStillConsultable(pilotId, attemptId);
+      verdict.set(attemptId, allowed);
+    }
+    if (allowed) visible.push(row);
+  }
+  return visible;
+}
+
+export async function withheldDerivedStatements(
+  pilotId: string,
+  preparationId: string,
+): Promise<string[]> {
+  const rows = await db
+    .select({
+      statement: knowledgeAcquis.statement,
+      provenanceJson: knowledgeAcquis.provenanceJson,
+    })
+    .from(knowledgeAcquis)
+    .where(
+      and(
+        eq(knowledgeAcquis.preparationId, preparationId),
+        eq(knowledgeAcquis.ownerPilotId, pilotId),
+      ),
+    );
+  const verdict = new Map<string, boolean>();
+  const hidden: string[] = [];
+  for (const row of rows) {
+    const attemptId = realizationAttemptId(row.provenanceJson);
+    if (!attemptId || !row.statement.trim()) continue;
+    let allowed = verdict.get(attemptId);
+    if (allowed === undefined) {
+      allowed = await attemptStillConsultable(pilotId, attemptId);
+      verdict.set(attemptId, allowed);
+    }
+    if (!allowed) hidden.push(row.statement);
+  }
+  return hidden;
+}
+
+export function scrubRestrictedValue<T>(value: T, hidden: string[]): T {
+  if (hidden.length === 0) return value;
+  if (typeof value === "string") return redactRestrictedText(value, hidden) as T;
+  if (Array.isArray(value)) return value.map((item) => scrubRestrictedValue(item, hidden)) as T;
+  if (value && typeof value === "object") {
+    const out: Record<string, unknown> = {};
+    for (const [key, item] of Object.entries(value)) out[key] = scrubRestrictedValue(item, hidden);
+    return out as T;
+  }
+  return value;
+}
+
+export function redactRestrictedText(text: string, hidden: string[]): string {
+  let out = text;
+  for (const statement of hidden) {
+    if (!statement || !out.includes(statement)) continue;
+    out = out.split(statement).join(
+      "Contenu dérivé retiré : l'accès courant à la source ne permet plus de le restituer.",
+    );
+  }
+  return out;
+}
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts b/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
index 66364d76..37a527e9 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
@@ -20,6 +20,7 @@ import {
   projects,
 } from "@/db/schema";
 import type { Provenance } from "@/domains/knowledge/service";
+import { filterAcquisForConsultation } from "@/domains/knowledge/derived-consultation";
 import {
   assertHonestSynthesisInput,
   detectAcquisContradictions,
@@ -141,6 +142,7 @@ export async function listProjectKnowledge(pilotId: string, projectId: string) {
       ),
     )
     .orderBy(desc(knowledgeAcquis.createdAt));
+  const visibleAcquis = await filterAcquisForConsultation(pilotId, acquis);
[blank-context]
   const openPoints = await db
     .select()
@@ -182,7 +184,7 @@ export async function listProjectKnowledge(pilotId: string, projectId: string) {
     }
   }
[blank-context]
-  return { preparationIds: prepIds, subjects, acquis, openPoints, summariesBySubjectId };
+  return { preparationIds: prepIds, subjects, acquis: visibleAcquis, openPoints, summariesBySubjectId };
 }
[blank-context]
 async function loadOwnedSubjectForProject(
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/service.ts b/projects/sfia-studio-next/web/src/domains/knowledge/service.ts
index 7b18ace3..4e0a99d1 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/service.ts
@@ -14,6 +14,7 @@ import {
   assertTurnFenceInTx,
   type TurnOwnershipFence,
 } from "@/domains/conversation/turn-command";
+import { filterAcquisForConsultation } from "@/domains/knowledge/derived-consultation";
 export type Provenance = {
   sourceKind: "message" | "document" | "revision" | "pilot" | "nora";
   sourceId?: string;
@@ -979,6 +980,7 @@ export async function listKnowledge(pilotId: string, preparationId: string) {
       ),
     )
     .orderBy(desc(knowledgeAcquis.createdAt));
+  const visibleAcquis = await filterAcquisForConsultation(pilotId, acquis);
   const openPoints = await db
     .select()
     .from(knowledgeOpenPoints)
@@ -989,7 +991,7 @@ export async function listKnowledge(pilotId: string, preparationId: string) {
       ),
     )
     .orderBy(desc(knowledgeOpenPoints.createdAt));
-  return { subjects, acquis, openPoints };
+  return { subjects, acquis: visibleAcquis, openPoints };
 }
[blank-context]
 /**
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/cursor-qualify.ts b/projects/sfia-studio-next/web/src/domains/proofs/cursor-qualify.ts
index e0c54894..d0c6e381 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/cursor-qualify.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/cursor-qualify.ts
@@ -23,6 +23,8 @@ export type D8Rubric = {
   title: string;
   content: string;
   coverage: "COMPLETE" | "PARTIAL" | "MISSING" | "UNKNOWN";
+  /** Owner evaluations. The presentation line never becomes a fact. */
+  evaluations?: CriterionEvaluation[];
 };
[blank-context]
 export type CriterionEvaluationStatus =
@@ -328,6 +330,7 @@ export function qualifyCursorRealization(
         ),
       ].join("\n"),
       coverage: testsPass && allCriteriaSatisfied ? "COMPLETE" : testsCaptured > 0 ? "PARTIAL" : "MISSING",
+      evaluations: criterionEvals,
     },
     {
       key: "ecarts",
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
index 861bc284..42f8546b 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
@@ -42,6 +42,8 @@ export type D8EvidenceScope = {
   projectId: string;
   attemptId: string;
   budget: { remainingCalls: number; remainingChars: number };
+  /** Selected qualification snapshot. A later snapshot cannot replace it. */
+  snapshotRef?: string | null;
   /** C13 — per-tool provenance journal (not mere toolCallsObserved). */
   sourceJournal?: ToolSourceJournal | null;
 };
@@ -100,6 +102,54 @@ function trimText(text: string, max = MAX_TEXT_CHARS): { text: string; coverage:
   return { text: text.slice(0, max), coverage: "PARTIAL" };
 }
[blank-context]
+function recordedSnapshot(limitsJson: string | null): string {
+  try {
+    const limits = JSON.parse(limitsJson || "[]") as unknown[];
+    const found = Array.isArray(limits)
+      ? limits.find((item) => typeof item === "string" && item.startsWith("STUDIO_SNAPSHOT:"))
+      : null;
+    return typeof found === "string" ? found.slice("STUDIO_SNAPSHOT:".length) : "";
+  } catch {
+    return "";
+  }
+}
+
+/** The selected snapshot is the only readable one. A newer row is not a substitute. */
+async function refuseDivergentSnapshot(
+  scope: D8EvidenceScope,
+  tool: string,
+): Promise<{ coverage: "DENIED"; reason: "SNAPSHOT_DIVERGED"; content: null } | null> {
+  const selected = scope.snapshotRef?.trim() ?? "";
+  if (!selected) return null;
+  const row = (
+    await db
+      .select({ limitsJson: realizationQualifications.limitsJson })
+      .from(realizationQualifications)
+      .where(
+        and(
+          eq(realizationQualifications.attemptId, scope.attemptId),
+          eq(realizationQualifications.projectId, scope.projectId),
+          eq(realizationQualifications.pilotId, scope.pilotId),
+        ),
+      )
+      .limit(1)
+  )[0];
+  if (recordedSnapshot(row?.limitsJson ?? null) === selected) return null;
+  const out = {
+    coverage: "DENIED" as const,
+    reason: "SNAPSHOT_DIVERGED" as const,
+    content: null,
+  };
+  journalD8(scope, {
+    tool,
+    ref: scope.attemptId,
+    coverage: "DENIED",
+    notes: "selected snapshot refused",
+  });
+  charge(scope, out);
+  return out;
+}
+
 async function loadAttempt(scope: D8EvidenceScope) {
   const row = (
     await db
@@ -223,6 +273,8 @@ export async function readRealizationHandoffReport(scope: D8EvidenceScope) {
     };
   }
   scope.budget.remainingCalls -= 1;
+  const handoffSnapshot = await refuseDivergentSnapshot(scope, "read_realization_handoff_report");
+  if (handoffSnapshot) return handoffSnapshot;
   const attempt = await loadAttempt(scope);
   if (!attempt) {
     const out = {
@@ -325,6 +377,8 @@ export async function readAttemptWorkspaceFile(
     };
   }
   scope.budget.remainingCalls -= 1;
+  const workspaceSnapshot = await refuseDivergentSnapshot(scope, "read_attempt_workspace_file");
+  if (workspaceSnapshot) return workspaceSnapshot;
   const attempt = await loadAttempt(scope);
   if (!attempt) {
     const out = {
@@ -642,6 +696,8 @@ export async function readSdkOriginalReport(scope: D8EvidenceScope) {
     return { coverage: "DENIED" as const, reason: "D8_TOOL_BUDGET_EXHAUSTED", content: null };
   }
   scope.budget.remainingCalls -= 1;
+  const sdkSnapshot = await refuseDivergentSnapshot(scope, "read_sdk_original_report");
+  if (sdkSnapshot) return sdkSnapshot;
   const attempt = await loadAttempt(scope);
   if (!attempt) {
     const out = { coverage: "DENIED" as const, reason: "ATTEMPT_NOT_IN_SCOPE", content: null };
@@ -742,6 +798,8 @@ export async function readHeldProduction(scope: D8EvidenceScope, path: string) {
     return { coverage: "DENIED" as const, reason: "D8_TOOL_BUDGET_EXHAUSTED", content: null };
   }
   scope.budget.remainingCalls -= 1;
+  const productionSnapshot = await refuseDivergentSnapshot(scope, "read_held_production");
+  if (productionSnapshot) return productionSnapshot;
   const attempt = await loadAttempt(scope);
   if (!attempt) {
     const out = { coverage: "DENIED" as const, reason: "ATTEMPT_NOT_IN_SCOPE", content: null };
@@ -967,6 +1025,8 @@ export async function readAuthorizedContract(scope: D8EvidenceScope) {
     return { coverage: "DENIED" as const, reason: "D8_TOOL_BUDGET_EXHAUSTED", content: null };
   }
   scope.budget.remainingCalls -= 1;
+  const contractSnapshot = await refuseDivergentSnapshot(scope, "read_authorized_contract");
+  if (contractSnapshot) return contractSnapshot;
   const attempt = await loadAttempt(scope);
   if (!attempt) {
     const out = { coverage: "DENIED" as const, reason: "ATTEMPT_NOT_IN_SCOPE", content: null };
@@ -1058,6 +1118,8 @@ export async function readStudioQualification(scope: D8EvidenceScope) {
     return { coverage: "DENIED" as const, reason: "D8_TOOL_BUDGET_EXHAUSTED", content: null };
   }
   scope.budget.remainingCalls -= 1;
+  const qualificationSnapshot = await refuseDivergentSnapshot(scope, "read_studio_qualification");
+  if (qualificationSnapshot) return qualificationSnapshot;
   const access = await resolveStudioRestitutionAccess(scope);
   if (!access.contentAuthorized) {
     const out = { coverage: "DENIED" as const, reason: access.reason, content: null };
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-tools-sdk.ts b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-tools-sdk.ts
index 60607e52..52988692 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-tools-sdk.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-tools-sdk.ts
@@ -18,6 +18,7 @@ export type D8ToolBuildScope = {
   projectId: string;
   attemptId: string;
   budget: { remainingCalls: number; remainingChars: number };
+  snapshotRef?: string | null;
   /** C13 — shared tool-source journal for per-piece provenance. */
   sourceJournal?: D8EvidenceScope["sourceJournal"];
 };
@@ -30,6 +31,7 @@ export async function buildNoraD8EvidenceTools(scope: D8ToolBuildScope) {
     projectId: scope.projectId,
     attemptId: scope.attemptId,
     budget: scope.budget,
+    snapshotRef: scope.snapshotRef,
     sourceJournal: scope.sourceJournal,
   };
[blank-context]
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts b/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
index d45c72cd..d5a7d6b9 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
@@ -552,9 +552,10 @@ export function presentStoredQualification(input: {
   return {
     contentAccess: "restricted" as const,
     rubrics: rubrics.map((rubric) => ({
-      ...rubric,
+      key: rubric.key,
+      title: rubric.title,
       content: "Contenu non consultable : l'autorisation courante ne couvre plus la pièce source.",
-      coverage: "UNKNOWN",
+      coverage: "UNKNOWN" as const,
     })),
     noraAnalysisMarkdown: null,
     history: history.map((entry) => ({
diff --git a/projects/sfia-studio-next/web/tests/integration/studio-c3-finalization.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/studio-c3-finalization.pg.test.ts
index a94b3f28..16ed352e 100644
--- a/projects/sfia-studio-next/web/tests/integration/studio-c3-finalization.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/studio-c3-finalization.pg.test.ts
@@ -22,8 +22,14 @@ import {
   technicalContracts,
 } from "@/db/schema";
 import { POST as postMessage } from "@/app/api/preparations/[preparationId]/messages/route";
+import { GET as getKnowledge } from "@/app/api/preparations/[preparationId]/knowledge/route";
 import { GET as getTurnByKey } from "@/app/api/preparations/[preparationId]/turns/by-key/[clientTurnKey]/route";
+import { listMessages } from "@/domains/conversation/service";
 import { requireStudioSession } from "@/domains/identity/session";
+import { capitalizeAcquis, selectRelevantKnowledgeContext } from "@/domains/knowledge/service";
+import { listProjectKnowledge } from "@/domains/knowledge/journal";
+import { qualifyCursorRealization } from "@/domains/proofs/cursor-qualify";
+import { readAuthorizedContract } from "@/domains/proofs/d8-evidence-read";
 import { SIM_PROMPTS } from "@/domains/conversation/provider-simulated-qualification";
 import {
   continuityConductorObservation,
@@ -234,6 +240,7 @@ describe("C3 finalisation on the product path", () => {
[blank-context]
   afterEach(() => {
     continuityMutationHook.beforeEffect = null;
+    continuityMutationHook.beforeRead = null;
     continuityConductorObservation.lines = null;
   });
[blank-context]
@@ -637,7 +644,24 @@ describe("C3 finalisation on the product path", () => {
       version: origin.version,
       fingerprint: origin.fingerprint,
       rubricsJson: JSON.stringify([
-        { key: "evaluation", content: "satisfied: le critère de reprise est atteint\nnot_satisfied: le périmètre annoncé n'est pas tenu" },
+        {
+          key: "evaluation",
+          content: "satisfied: le critère de reprise est atteint\nnot_satisfied: le périmètre annoncé n'est pas tenu",
+          evaluations: [
+            {
+              criterion: "le critère de reprise est atteint",
+              status: "satisfied",
+              evidenceRefs: ["proof:reprise"],
+              note: "Preuve indépendante vérifiée",
+            },
+            {
+              criterion: "le périmètre annoncé n'est pas tenu",
+              status: "not_satisfied",
+              evidenceRefs: ["proof:perimetre"],
+              note: "Preuve indépendante contraire",
+            },
+          ],
+        },
       ]),
     });
     const reading = analysisFor({
@@ -661,10 +685,13 @@ describe("C3 finalisation on the product path", () => {
     const knowledge = await db.select().from(knowledgeAcquis).where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
     const fact = knowledge.find((row) => row.kind === "FACT" && row.statement.includes("critère de reprise"));
     expect(fact?.statement).toContain(attempt.attemptId);
+    expect(fact?.statement).toContain("proof:reprise");
     expect(fact?.provenanceJson ?? "").toContain(attempt.qualificationId);
     expect(fact?.provenanceJson ?? "").toContain("snap-origin");
     expect(knowledge.some((row) => row.kind === "HYPOTHESIS" && row.statement.includes("Déclaration non vérifiée"))).toBe(true);
     expect(knowledge.some((row) => row.kind === "FACT" && row.statement.includes("Écart établi"))).toBe(true);
+    expect(knowledge.some((row) => row.kind === "FACT" && row.statement.includes("Écart observé"))).toBe(false);
+    expect(knowledge.some((row) => row.kind === "HYPOTHESIS" && row.statement.includes("Écart observé"))).toBe(true);
     expect(knowledge.some((row) => row.kind === "LIMIT" && row.statement.includes("Preuve insuffisante"))).toBe(true);
     expect(knowledge.some((row) => row.kind === "RECOMMENDATION")).toBe(true);
     expect(knowledge.some((row) => row.kind === "FACT" && row.statement.includes("affirme une couverture"))).toBe(false);
@@ -721,4 +748,194 @@ describe("C3 finalisation on the product path", () => {
     )[0];
     expect(originAfter?.fingerprint).toBe(origin.fingerprint);
   }, 90_000);
+
+  it("T5 keeps the full criterion and exact refs, then hides them after revocation", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation("c3-t5");
+    const criterion =
+      "le critère de reprise intégral reste lisible au-delà de soixante caractères pour prouver l'absence de troncature";
+    const consulted = "une référence seulement consultée ne corrobore pas cet écart de critère";
+    const origin = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: contractBody("Instruction propre à la qualification réelle"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const qualified = qualifyCursorRealization({
+      contractFingerprint: origin.fingerprint,
+      acceptanceCriteria: [criterion, consulted],
+      handoffStatus: "RECEIVED",
+      reportMarkdown: "Rapport qui ne reprend pas les critères.",
+      manifest: { filesCreated: ["src/reprise.ts"], testsDeclared: ["reprise"], testsCaptured: ["reprise"] },
+      criterionEvidence: {
+        [criterion]: { refs: ["proof:capture-exacte"], verified: true },
+        [consulted]: { refs: ["proof:consulted-only"], verified: false },
+      },
+    });
+    const evaluation = qualified.rubrics.find((rubric) => rubric.key === "evaluation");
+    expect(evaluation?.evaluations?.find((item) => item.criterion === criterion)?.evidenceRefs).toEqual([
+      "proof:capture-exacte",
+    ]);
+    expect(evaluation?.content ?? "").not.toContain("absence de troncature");
+    const attempt = await executed({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: origin.contractId,
+      contractKey: origin.contractKey,
+      version: origin.version,
+      fingerprint: origin.fingerprint,
+      rubricsJson: JSON.stringify(qualified.rubrics),
+    });
+    const reading = analysisFor({
+      attemptId: attempt.attemptId,
+      qualificationId: attempt.qualificationId,
+      fingerprint: origin.fingerprint,
+    });
+    await db
+      .update(realizationQualifications)
+      .set({ limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:snap-origin", analysisStorageLine(reading)]) })
+      .where(eq(realizationQualifications.id, attempt.qualificationId));
+    await capitalizeAcquis(seeded.pilotId, seeded.preparationId, {
+      statement: "Connaissance indépendante du pilote, hors dossier.",
+      kind: "HYPOTHESIS",
+      provenance: { sourceKind: "pilot", sourceId: seeded.pilotId, epistemic: "hypothesized" },
+    });
+    const sent = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: `t5-${attempt.attemptId}`,
+      attemptId: attempt.attemptId,
+      snapshot: "snap-origin",
+      qualificationId: attempt.qualificationId,
+    });
+    expect(sent.status).toBe(200);
+    const stored = await db
+      .select()
+      .from(knowledgeAcquis)
+      .where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
+    const fact = stored.find((row) => row.kind === "FACT" && row.statement.includes(criterion));
+    expect(fact?.statement).toContain("proof:capture-exacte");
+    expect(fact?.statement).toContain("absence de troncature");
+    expect(stored.some((row) => row.kind === "FACT" && row.statement.includes(consulted))).toBe(false);
+    expect(stored.some((row) => row.kind === "FACT" && row.statement.includes("proof:consulted-only"))).toBe(false);
+    expect(stored.some((row) => row.kind === "FACT" && row.statement.includes("Écart observé"))).toBe(false);
+
+    await db.delete(realizationHandoffs).where(eq(realizationHandoffs.attemptId, attempt.attemptId));
+    vi.mocked(requireStudioSession).mockResolvedValue({
+      pilotId: seeded.pilotId,
+      sessionId: "c3-final",
+      authMode: "dev",
+    } as never);
+    const listed = await getKnowledge(new Request("http://127.0.0.1/knowledge"), {
+      params: Promise.resolve({ preparationId: seeded.preparationId }),
+    });
+    const listedBody = await listed.json();
+    expect(JSON.stringify(listedBody)).not.toContain(criterion);
+    expect(JSON.stringify(listedBody)).not.toContain("proof:capture-exacte");
+    expect(JSON.stringify(listedBody)).toContain("Connaissance indépendante du pilote");
+    const context = await selectRelevantKnowledgeContext(
+      seeded.pilotId,
+      seeded.preparationId,
+      "que retenir de cette réalisation",
+      { projectId: seeded.projectId },
+    );
+    expect(context.snippets.join("\n")).not.toContain(criterion);
+    const journal = await listProjectKnowledge(seeded.pilotId, seeded.projectId);
+    expect(JSON.stringify(journal.acquis)).not.toContain(criterion);
+    const replay = await lookup(seeded.pilotId, seeded.preparationId, `t5-${attempt.attemptId}`);
+    expect(JSON.stringify(await replay.json())).not.toContain(criterion);
+    const messages = await listMessages(seeded.pilotId, seeded.preparationId);
+    expect(messages.map((message) => message.content).join("\n")).not.toContain(criterion);
+    const stillStored = await db
+      .select()
+      .from(knowledgeAcquis)
+      .where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
+    expect(stillStored.some((row) => row.statement.includes(criterion))).toBe(true);
+  }, 90_000);
+
+  it("T6 refuses a superseded snapshot during the read and does not mix the two dossiers", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation("c3-t6");
+    const origin = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: contractBody("INSTRUCTION_V1_SECRETE"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const attempt = await executed({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: origin.contractId,
+      contractKey: origin.contractKey,
+      version: origin.version,
+      fingerprint: origin.fingerprint,
+      rubricsJson: JSON.stringify([
+        {
+          key: "evaluation",
+          content: "satisfied: critère de la version un",
+          evaluations: [
+            {
+              criterion: "critère de la version un qui ne doit pas être capitalisé après divergence",
+              status: "satisfied",
+              evidenceRefs: ["proof:version-un"],
+              note: "Preuve indépendante vérifiée",
+            },
+          ],
+        },
+      ]),
+    });
+    continuityMutationHook.beforeRead = async () => {
+      await db
+        .update(realizationQualifications)
+        .set({
+          limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:snap-v2"]),
+          rubricsJson: JSON.stringify([
+            {
+              key: "evaluation",
+              evaluations: [
+                {
+                  criterion: "critère de la version deux qui ne doit pas remplacer la sélection",
+                  status: "satisfied",
+                  evidenceRefs: ["proof:version-deux"],
+                  note: "Preuve indépendante vérifiée",
+                },
+              ],
+            },
+          ]),
+        })
+        .where(eq(realizationQualifications.id, attempt.qualificationId));
+    };
+    const sent = await send({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      key: `t6-${attempt.attemptId}`,
+      attemptId: attempt.attemptId,
+      snapshot: "snap-origin",
+      qualificationId: attempt.qualificationId,
+    });
+    expect(sent.status).toBe(200);
+    const lines = continuityConductorObservation.lines?.join("\n") ?? "";
+    expect(lines).not.toContain("INSTRUCTION_V1_SECRETE");
+    expect(lines).not.toContain("version deux");
+    expect(lines).toContain("n'est plus le snapshot courant");
+    const refused = await readAuthorizedContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: attempt.attemptId,
+      snapshotRef: "snap-origin",
+      budget: { remainingCalls: 2, remainingChars: 4_000 },
+    });
+    expect(refused.coverage).toBe("DENIED");
+    expect("reason" in refused ? refused.reason : "").toBe("SNAPSHOT_DIVERGED");
+    expect(refused.content).toBeNull();
+    const after = await db
+      .select()
+      .from(knowledgeAcquis)
+      .where(eq(knowledgeAcquis.preparationId, seeded.preparationId));
+    expect(after.some((row) => row.statement.includes("version un") || row.statement.includes("version deux"))).toBe(false);
+  }, 90_000);
 });

```
