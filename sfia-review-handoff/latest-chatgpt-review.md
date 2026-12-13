# Review Pack — N07 cycle 3, finalisation du parcours

Date : 13/12/2026, 13:25 CET
Base : 37f83c4ec3715b7d886cba02e39382ab2ced3d09
Candidat : 5f23946979a665a5421928d4b66b73c204c3c999
Arbre web : a3d0bc0025bd705eea0c6957473bfdd35e96a948
Pack mono-cycle depuis 37f83c4e. Aucun pack précédent recopié.

## Git Truth

Worktree /Users/morris/Projects/sfia-wt-next-governed-realization
Branche feat/next-realization-bilan, départ propre hors .tmp-sfia-review/
origin/main 3532536d, ancêtre.
Handoff initial 8bd49f2000a6bebb4a03273484dd4e1900611d49, blob b840a2354587a14e7961b1a4e1298500fd8e0f78.
Push fast-forward 37f83c4ec..5f2394697.
Commits : 76b28257f (référence, visionneuse, protection du message, sélection), 5f2394697 (texte du rapport SDK détenu).

## Arbitrage Morris

La preuve navigateur automatisée manquante ne bloque plus à elle seule la livraison DEV. Elle ne vaut pas une conformité visuelle démontrée. Morris peut capturer les surfaces servies. Cursor ne déclare pas le cycle reçu.

## Contrat visuel

Wireframe relu sur c7b1e76f, entre BEGIN WIREFRAME BILAN N07 et END WIREFRAME BILAN N07.
Structure retenue : en-tête métier, Voir le contrat, trois onglets Analyse Nora / Livrables & vérifications / Sources & preuves, synthèse en tête, quatre sections séparées par un filet, inventaire en tableau, pièces avec une action Consulter, Review Handoff hors des livrables métier.
Le HTML n'a pas été rendu dans un navigateur dans ce cycle. Les données Procura du wireframe ne sont pas des données produit.
Aucune capture runtime des trois onglets.

## A — Continuité — PASS

Après enregistrement, le tour annonce « Bilan enregistré. » sans recopier la synthèse.
turnProjection reçoit une référence kind bilan, resourceId = attemptId.
openTravailReference charge GET .../bilan et ouvre TravailViewer.
Le test scripté postUserMessageAndNora vérifie la référence et l'annonce.
Limite : le clic navigateur sur cette référence n'a pas été exécuté.

## B — Sécurité et identité — PASS

redactRestrictedBilanText retire du message les textes du bilan quand la lecture est restreinte. Le test injecte la synthèse et l'analyse dans le message, retire le dépôt, puis listMessages ne les contient plus. « Bilan enregistré. » reste.
Le rejeu COMPLETE ne transporte plus la synthèse collée.
bilanReadMatchesSelection refuse une lecture dont la séquence ou la tentative ne sont plus courantes. Le rendu exige identity.attemptId === selectedAttempt.attemptId.
Une erreur HTTP du lecteur canonique affiche un échec et n'ouvre pas l'ancienne qualification.
Limite : le test de course est le prédicat, pas un navigateur à deux clics.

## C — Contrat UX — PASS avec observation runtime absente

Trois onglets, synthèse, quatre sections, tableau des faits manifest/git, états unknown distincts d'une liste vide, pièces contrat / SDK / handoff.
Le handoff est lu par GET handoff. Le rapport SDK détenu et autorisé est affiché depuis la tentative déjà chargée. Un accès inaccessible ne montre pas le texte.
Voir le contrat ouvre le contrat sans effacer la lecture du bilan.
Limite : Cursor n'a pas vu ces écrans servis. HUMAN UX VALIDATION PENDING.

## D — Qualification — PARTIAL

Commande : npx playwright test tests/e2e/ensemble05-travail-nora.spec.ts --grep "scroll, draft" --reporter=line
Lane : port 3101, base sfia_next_e2e, preflight OK (operator sfia_next_dev, container sfia-next-dev-pg, port 5433).
Résultat : 1 failed. Le serveur de test a affiché la réponse Nora fixture. Le helper attendait le texte deterministic-fixture, absent de cette réponse. Échec dans helpers/g4-chat-first.ts:31, avant tout scénario de bilan.
Catégorie : navigateur lancé, scénario existant en échec, parcours bilan non atteint.
Aucune capture des onglets. Port 3101 arrêté ensuite. DEV 3100 et RECETTE 3200 non utilisés par ce run.
HUMAN FUNCTIONAL VALIDATION PENDING.
HUMAN UX VALIDATION PENDING.

## Tests

realization-bilan.pg.test.ts : 16 PASS, dont la référence et le retrait du texte.
canonical-bilan-selection.test.ts : 1 PASS.
ml5-c24-fencing-lease.pg.test.ts : 1 PASS.
realization-dossier.test.ts : 18 PASS.
studio-qualification-rights.pg.test.ts : 2 PASS.
tsc : 0 erreur src, 119 diagnostics historiques tests.
eslint des fichiers touchés : 0 erreur.
Build isolé : EVHyzGqIm-B0mUG0zqfLV. Distinct du processus next dev.

## Quality DEV

SHA 5f23946979a665a5421928d4b66b73c204c3c999, local = distant.
next-server PID 68446, parent next dev, port 3100, worktree web.
http://127.0.0.1:3100/login : 200. Ce n'est pas une preuve du bilan.
Version 0.0.0-dev. Schéma non migré.
RECETTE PID 43309, port 3200, /login 200.

## Guide de validation humaine

URL : http://127.0.0.1:3100
SHA servi par les sources du worktree : 5f23946979a665a5421928d4b66b73c204c3c999
Connexion : GitHub de l'opérateur. Le bouton Pilote de test n'est pas sur ce port.
Aucun bilan de démonstration n'a été créé dans la base opérateur.

Parcours :
1. Ouvrir un projet qui a déjà une réalisation terminée.
2. Suivi de cette réalisation. Action « Demander le bilan à Nora ». Le compositeur s'ouvre dans Travail, sans envoi automatique et sans Cursor.
3. Demander le bilan dans la conversation. Après enregistrement, le message dit que le bilan est enregistré et propose « Consulter · Bilan de la réalisation ».
4. Ouvrir cette référence. La visionneuse montre la synthèse et l'analyse, ou l'inaccessibilité si un droit manque.
5. Résultats & preuves, même tentative. Trois onglets. Voir le contrat ouvre le contrat exact. Sources permet le Review Handoff détenu et le rapport SDK détenu.
6. Revenir au fil. Discuter ne doit pas relancer une écriture.

Captures utiles : suivi et action, message avec la référence, visionneuse, les trois onglets, une pièce originale, un complément s'il existe.
Ne pas retirer un droit sur un projet réel pour produire l'état restreint. Cet état est couvert par le test PostgreSQL.

Une capture prouve le rendu observé. Elle ne prouve pas l'idempotence, le fencing, ni l'absence de fuite serveur.

## Verdict

A PASS. B PASS. C PASS, observation runtime non faite par Cursor. D PARTIAL.
Aucun défaut de sécurité connu sur les chemins exercés.
READY WITH RESERVES
HUMAN UX VALIDATION PENDING
HUMAN FUNCTIONAL VALIDATION PENDING
Cycle 3 non reçu. Cycle 4 NOT OPENED. NO RELEASE. NOT ADOPTED.

## Diff intégral depuis 37f83c4e

Lignes de contexte vidées : 14

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index b04198f35..cb9d063ec 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -919,6 +919,10 @@ As-built de ce cycle : une conversation ordinaire peut lire une réalisation per

 Régularisation du même cycle, sans nouveau chantier : l'extension n'est accordée que sur une limite de lecture constatée, le solde à zéro, l'offset réel et l'empreinte. La page réduit le texte pour garder les métadonnées. Les index débitent le budget. Le journal de sources distingue une tentative listée d'un résultat lu. Les spécialistes ne reçoivent pas ces lecteurs. La limite de huit pages reste un garde-fou transitoire, pas une politique de plafond.

+## 48. N07 cycle 3 — finalisation du parcours — 13/12/2026
+
+La référence `bilan` est posée sur le tour après enregistrement. Travail l'ouvre par la lecture canonique. Le message ne recopie plus la synthèse. Si le texte devient restreint, la relecture du message le retire. Une lecture tardive ne se rend pas sous une autre tentative. Le contrat visuel V0.13 a été relu : synthèse, quatre sections, inventaire, pièces. La validation visuelle du runtime servi reste à Morris. Cycle 4 non ouvert.
+
 ## 47. N07 cycle 3 — parcours du bilan — 13/12/2026

 Morris reçoit le socle du cycle 2 avec réserves et autorise le cycle 3. Gate A : les familles Git, document et contrat sont relues par leurs contrôles existants ; une admission déjà établie n'est plus remplacée ; le bail échouait parce que la tentative dispatchée restait marquée close. Le parcours nominal lit `consultRealizationBilan` et présente Analyse Nora, Livrables & vérifications, Sources & preuves. Le suivi peut rattacher la tentative à Travail sans produire le bilan à la place de Nora. Cycle 4 non ouvert.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index b6b9249fb..993a980e8 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 13/12/2026 — N07 cycle 3, finalisation du parcours
+
+Le message annonce le bilan et porte une référence stable vers la tentative. La visionneuse de Travail lit cette référence. Un droit retiré retire les textes du bilan du message conservé. Résultats n'affiche pas la lecture d'une autre tentative. Version `0.0.0-dev`. NO RELEASE. Validation visuelle humaine encore attendue. Cycle 4 non ouvert.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 cycle 3, parcours du bilan

 Le socle du cycle 2 est reçu avec réserves. La lecture du bilan protège les sources Git, documents et contrats réellement consultés, y compris à travers un bilan antérieur. Le bail expiré redevient prenable parce que la fixture ne réouvre plus une restitution déjà close. Le Pilote consulte le même bilan depuis Résultats, avec trois onglets, et peut demander à Nora de l'établir depuis le suivi sans lancer Cursor. Version `0.0.0-dev`. NO RELEASE. Réception du cycle 3 non prononcée. Cycle 4 non ouvert.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index d8695acda..2265be2fa 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## ÉTAT COURANT — 13/12/2026 — N07 cycle 3, finalisation, validation visuelle en attente
+
+La référence du bilan, le retrait du texte restreint dans le message, et le refus d'une lecture tardive sont exercés hors navigateur. Playwright 3101 a démarré, puis le scénario Travail existant n'a pas trouvé le texte `deterministic-fixture`. Les écrans du bilan restent à observer sur DEV. Réception non prononcée.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 cycle 3, parcours du bilan, non reçu

 Gate A exercé sur PostgreSQL isolé : droits Git, document et contrat, admission non substituable, bail de restitution. Le parcours nominal lit le bilan canonique. Nora LIVE et la qualification visuelle complète du runtime restent à distinguer de ces preuves. Réception non prononcée. Cycle 4 non ouvert.
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index d6b2f2d21..0743ae93f 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -1347,6 +1347,59 @@ export default function ProjectPage() {
       return;
     }

+    if (ref.kind === "bilan" && ref.resourceId) {
+      try {
+        const res = await fetch(`/api/projects/${params.projectId}/realization/attempts/${ref.resourceId}/bilan`);
+        const body = (await res.json().catch(() => ({}))) as {
+          reading?: {
+            found?: boolean;
+            restricted?: boolean;
+            analysis?: { synthesis?: string; analysis?: string } | null;
+            identity?: { contractTitle?: string | null };
+          };
+        };
+        if (seq !== viewerRequestSeqRef.current || projectIdAtStart !== params.projectId) return;
+        const reading = body.reading;
+        const available = Boolean(res.ok && reading?.found && !reading.restricted && reading.analysis);
+        const markdown = available
+          ? [reading?.analysis?.synthesis, reading?.analysis?.analysis].filter(Boolean).join("\n\n")
+          : null;
+        applyViewerIfCurrent(
+          seq,
+          {
+            kind: "bilan",
+            title: reading?.identity?.contractTitle || ref.label,
+            attemptId: ref.resourceId,
+            markdown,
+            available,
+            unavailableReason: !res.ok
+              ? "La lecture du bilan a échoué."
+              : reading?.restricted
+                ? "Le bilan est enregistré. Son texte reste inaccessible."
+                : reading?.found
+                  ? "Bilan sans texte accessible."
+                  : "Aucun bilan enregistré pour cette réalisation.",
+          },
+          projectIdAtStart,
+        );
+      } catch {
+        if (seq !== viewerRequestSeqRef.current) return;
+        applyViewerIfCurrent(
+          seq,
+          {
+            kind: "bilan",
+            title: ref.label,
+            attemptId: ref.resourceId,
+            markdown: null,
+            available: false,
+            unavailableReason: "La lecture du bilan a échoué.",
+          },
+          projectIdAtStart,
+        );
+      }
+      return;
+    }
+
     if (ref.kind === "document" && ref.resourceId) {
       const match = documents.find((d) => d.document.id === ref.resourceId);
       const title = match?.document.title ?? ref.label;
diff --git a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
index f25444344..b6c30af2d 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
@@ -24,6 +24,7 @@ export type CanonicalBilanReadingData = {
     contractKey?: string | null;
     contractVersion?: number | null;
     status?: string | null;
+    workSha?: string | null;
   };
   analysis?: {
     synthesis: string;
@@ -60,10 +61,20 @@ function listCaption(list: FactList | undefined, emptyLabel: string): string {
   return list.items.join(", ");
 }

+export function bilanReadMatchesSelection(input: {
+  requestAttemptId: string;
+  selectedAttemptId: string | null;
+  requestSeq: number;
+  currentSeq: number;
+}): boolean {
+  return input.requestSeq === input.currentSeq && input.selectedAttemptId === input.requestAttemptId;
+}
+
 export function CanonicalBilanReading(props: {
   reading: CanonicalBilanReadingData;
   onDiscuss?: () => void;
   onOpenContract?: () => void;
+  onOpenPiece?: (piece: "sdk" | "handoff") => void;
 }) {
   const [tab, setTab] = useState<CanonicalBilanTab>("analyse");
   const reading = props.reading;
@@ -97,17 +108,16 @@ export function CanonicalBilanReading(props: {
           {reading.found && reading.restricted ? <p data-testid="canonical-restricted">Le bilan est enregistré. Son texte reste inaccessible.</p> : null}
           {analysis ? (
             <>
-              <p className="fig-bilan-nora-body" data-testid="canonical-synthesis">{analysis.synthesis}</p>
-              <hr />
-              <section data-testid="canonical-section-analysis"><h3>Analyse détaillée</h3><SafeMarkdown content={analysis.analysis} /></section>
-              <hr />
-              <section data-testid="canonical-section-gaps"><h3>Écarts, réserves et limites</h3><SafeMarkdown content={analysis.gaps} /></section>
-              <hr />
-              <section data-testid="canonical-section-impact"><h3>Impact sur le projet</h3><SafeMarkdown content={analysis.impact} /></section>
-              <hr />
-              <section data-testid="canonical-section-recommendation"><h3>Recommandation</h3><SafeMarkdown content={analysis.recommendation} /></section>
+              <div className="fig-canonical-summary" data-testid="canonical-synthesis">
+                <p className="fig-cv-kicker">Synthèse du bilan</p>
+                <SafeMarkdown content={analysis.synthesis} />
+              </div>
+              <section className="fig-canonical-section" data-testid="canonical-section-analysis"><h3>Analyse détaillée</h3><SafeMarkdown content={analysis.analysis} /></section>
+              <section className="fig-canonical-section" data-testid="canonical-section-gaps"><h3>Écarts, réserves et limites</h3><SafeMarkdown content={analysis.gaps} /></section>
+              <section className="fig-canonical-section" data-testid="canonical-section-impact"><h3>Impact sur le projet</h3><SafeMarkdown content={analysis.impact} /></section>
+              <section className="fig-canonical-section" data-testid="canonical-section-recommendation"><h3>Recommandation</h3><SafeMarkdown content={analysis.recommendation} /></section>
               {analysis.complements.length > 0 ? (
-                <section data-testid="canonical-complements">
+                <section className="fig-canonical-section" data-testid="canonical-complements">
                   <h3>Compléments au bilan</h3>
                   {analysis.complements.map((item) => (
                     <article key={item.id}>
@@ -124,30 +134,43 @@ export function CanonicalBilanReading(props: {
       ) : null}
       {tab === "livrables" ? (
         <div data-testid="canonical-livrables">
-          <p>Créés : {listCaption(reading.deliverables.filesCreated, "Aucun fichier créé établi")}</p>
+          <h3>Inventaire des livrables</h3>
+          <p data-testid="canonical-files-created">Créés : {listCaption(reading.deliverables.filesCreated, "Aucun fichier créé établi")}</p>
           <p>Modifiés : {listCaption(reading.deliverables.filesModified, "Aucun fichier modifié établi")}</p>
-          <p>Supprimés : {listCaption(reading.deliverables.filesDeleted, "Aucun fichier supprimé établi")}</p>
-          <p>Déplacés : {listCaption(reading.deliverables.filesMoved, "Aucun déplacement établi")}</p>
-          <p>Tests déclarés : {listCaption(reading.deliverables.testsDeclared, "Aucun test déclaré")}</p>
-          <p>Tests capturés : {listCaption(reading.deliverables.testsCaptured, "Aucun test capturé")}</p>
-          <ul>
-            {reading.deliverables.facts.map((fact) => (
-              <li key={`${fact.reference}-${fact.observation}`}>{fact.reference} · {fact.observation} · {fact.proofLevel}{fact.limit ? ` · ${fact.limit}` : ""}</li>
-            ))}
-          </ul>
+          <table className="fig-canonical-table">
+            <thead><tr><th>Référence</th><th>Observation</th><th>Origine</th><th>Limite</th></tr></thead>
+            <tbody>
+              {reading.deliverables.facts.filter((fact) => fact.source === "manifest" || fact.source === "git").map((fact) => (
+                <tr key={`${fact.reference}-${fact.observation}`}><td>{fact.reference}</td><td>{fact.observation}</td><td>{fact.proofLevel}</td><td>{fact.limit ?? ""}</td></tr>
+              ))}
+            </tbody>
+          </table>
+          <h3>Tests et vérifications</h3>
+          <p data-testid="canonical-tests-declared">Déclarés : {listCaption(reading.deliverables.testsDeclared, "Aucun test déclaré")}</p>
+          <p data-testid="canonical-tests-captured">Capturés : {listCaption(reading.deliverables.testsCaptured, "Aucun test capturé")}</p>
+          <p>Un test déclaré n est pas un test exécuté.</p>
+          <h3>Publication Git</h3>
+          <p>{reading.identity.workSha ? `Commit ${reading.identity.workSha}` : "Commit non établi"}</p>
         </div>
       ) : null}
       {tab === "sources" ? (
         <div data-testid="canonical-sources">
-          <p>Rapport SDK : {reading.sources.sdkAvailable ? "disponible" : "non établi"}</p>
-          <p>Review Handoff : {reading.sources.handoffDetained ? "détenu" : "non détenu"}{reading.sources.handoffConsulted ? " · consulté" : " · non consulté"}</p>
-          <p>{reading.sources.provenanceLimit === "CONSULTED_SOURCES_NOT_RECORDED" ? "La provenance consultée de ce bilan n'est pas établie." : "Provenance enregistrée."}</p>
-          {(reading.sources.declaredByNora ?? []).map((item) => (
-            <p key={item.label}>Déclaration : {item.label} · {item.origin}</p>
-          ))}
-          {reading.restricted ? null : (reading.sources.consulted ?? []).map((item) => (
-            <p key={`${item.ref}-${item.versionOrSha ?? ""}`}>Consulté · {item.coverage}{item.versionOrSha ? ` · ${item.versionOrSha}` : ""}</p>
-          ))}
+          {reading.found ? (
+            <>
+              <h3>Restitutions et pièces</h3>
+              <div className="fig-canonical-source"><strong>Contrat</strong><span>{reading.identity.contractKey ? `${reading.identity.contractKey} · version ${reading.identity.contractVersion ?? "?"}` : "Non établi"}</span>{props.onOpenContract ? <button type="button" onClick={props.onOpenContract}>Consulter</button> : null}</div>
+              <div className="fig-canonical-source"><strong>Rapport SDK</strong><span>{reading.sources.sdkAvailable ? "Disponible" : "Non établi"}</span>{reading.sources.sdkAvailable && props.onOpenPiece ? <button type="button" data-testid="canonical-open-sdk" onClick={() => props.onOpenPiece?.("sdk")}>Consulter</button> : null}</div>
+              <div className="fig-canonical-source" data-testid="canonical-handoff"><strong>Review Handoff</strong><span>{reading.sources.handoffDetained ? "Détenu" : "Non détenu"} · {reading.sources.handoffConsulted ? "consulté" : "non consulté"}</span>{reading.sources.handoffDetained && props.onOpenPiece ? <button type="button" data-testid="canonical-open-handoff" onClick={() => props.onOpenPiece?.("handoff")}>Consulter</button> : null}</div>
+              <h3>Sources complémentaires</h3>
+              {reading.sources.provenanceLimit === "CONSULTED_SOURCES_NOT_RECORDED" ? <p>La provenance consultée de ce bilan n est pas établie.</p> : null}
+              {(reading.sources.declaredByNora ?? []).map((item) => (
+                <p key={item.label}>Déclaration · {item.label} · {item.origin}</p>
+              ))}
+              {reading.restricted ? <p>Les sources devenues inaccessibles ne sont pas détaillées.</p> : (reading.sources.consulted ?? []).map((item) => (
+                <p key={`${item.ref}-${item.versionOrSha ?? ""}`}>{item.ref} · {item.coverage}{item.versionOrSha ? ` · ${item.versionOrSha}` : ""}</p>
+              ))}
+            </>
+          ) : <p>Aucune provenance de bilan : aucun bilan n est enregistré.</p>}
         </div>
       ) : null}
     </div>
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 64f4c35f2..9fa7a7ba5 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -31,7 +31,7 @@ import {
   preEffectResumeOpen,
   resumablePreparedAttempt,
 } from "./realization-presentation";
-import { CanonicalBilanReading, type CanonicalBilanReadingData } from "./CanonicalBilanReading";
+import { CanonicalBilanReading, bilanReadMatchesSelection, type CanonicalBilanReadingData } from "./CanonicalBilanReading";
 import {
   RealizationBilan,
   type RealizationAnalysisView,
@@ -503,6 +503,9 @@ export function CursorRealizationSurface(props: {
     heldHandoff?: string | null;
   } | null>(props.referencePreview?.bilan ?? null);
   const [canonicalReading, setCanonicalReading] = useState<CanonicalBilanReadingData | null>(null);
+  const bilanReadSeq = useRef(0);
+  const bilanSelectionRef = useRef<string | null>(null);
+  const [openedPiece, setOpenedPiece] = useState<string | null>(null);
   const [bilanTab, setBilanTab] = useState<BilanTab>(props.referencePreview?.tab ?? "synthese");
   const [status, setStatus] = useState("");
   const [statusExact, setStatusExact] = useState("");
@@ -921,152 +924,45 @@ export function CursorRealizationSurface(props: {
       );
       return;
     }
+    const requestSeq = ++bilanReadSeq.current;
+    bilanSelectionRef.current = attempt.attemptId;
     setSelectedAttempt(attempt);
     setBusy(true);
     try {
       const bilanRead = await fetch(
         `/api/projects/${props.projectId}/realization/attempts/${attempt.attemptId}/bilan`,
       );
-      if (bilanRead.ok) {
-        const body = (await bilanRead.json()) as { reading?: CanonicalBilanReadingData };
-        if (body.reading) {
-          setCanonicalReading(body.reading);
-          setBilan(null);
-          setStatus(body.reading.found ? "" : "Aucun bilan n'est enregistré pour cette réalisation.");
-          return;
-        }
-      }
-      setCanonicalReading(null);
-      const handoffRes = await fetch(
-        `/api/projects/${props.projectId}/realization/attempts/${attempt.attemptId}/handoff`,
-      );
-      const handoffJ = (await handoffRes.json().catch(() => ({}))) as {
-        handoff?: { id?: string; status?: string; reportMarkdown?: string | null };
-        status?: string;
-      };
-      const handoff = handoffJ.handoff ?? null;
-      const handoffReceived =
-        handoffRes.ok &&
-        handoff?.status === "RECEIVED" &&
-        Boolean(handoff.reportMarkdown && String(handoff.reportMarkdown).trim());
-
-      const res = await fetch(
-        `/api/projects/${props.projectId}/realization/attempts/${attempt.attemptId}/qualification`,
-      );
-      const j = (await res.json().catch(() => ({}))) as {
-        status?: string;
-        dossier?: BilanDossierStructured | null;
-        qualification?: {
-          id?: string;
-          verdict: string;
-          rubrics: D8Rubric[];
-          limits: string[];
-          noraAnalysisMarkdown?: string | null;
-          noraAnalysisKind?: string | null;
-          analysis?: RealizationAnalysisView | null;
-          history?: Array<{ at?: unknown; verdict?: unknown; requalifyReason?: unknown }>;
-          updatedAt?: string | null;
-          dossier?: BilanDossierStructured | null;
-        };
-      };
-
-      // C11/C24 — lecture ≠ qualification silencieuse à l'ouverture.
-      // Le pipeline autonome produit le dossier; l'UI observe l'état en cours
-      // ou disponible. Requalification = acte explicite uniquement.
-      const needsFirstCreate = j.status === "MISSING" || !j.qualification;
-      const needsExplicitRequalify =
-        Boolean(j.qualification) &&
-        handoffReceived &&
-        resumeMissing(j.qualification?.rubrics);
-
-      const readableDossier = j.dossier ?? j.qualification?.dossier ?? null;
-      if (
-        needsFirstCreate &&
-        readableDossier &&
-        (readableDossier.availability === "partial" ||
-          readableDossier.availability === "available" ||
-          readableDossier.availability === "forming")
-      ) {
-        setBilan({
-          verdict: "Qualification en attente",
-          rubrics: [],
-          limits: ["QUALIFICATION_NOT_RUN"],
-          noraAnalysisMarkdown: null,
-          noraAnalysisKind: null,
-          dossier: readableDossier,
-        });
-        setPendingRequalify(null);
-        setStatus("Dossier consultable. La qualification D8 et l'analyse Nora ne sont pas produites dans cette lecture.");
-        return;
-      }
-      if (needsFirstCreate) {
-        // If handoff is already RECEIVED, allow explicit qualify CTA; otherwise
-        // keep selected attempt visible and surface honest in-progress status.
+      if (!bilanReadMatchesSelection({
+        requestAttemptId: attempt.attemptId,
+        selectedAttemptId: bilanSelectionRef.current,
+        requestSeq,
+        currentSeq: bilanReadSeq.current,
+      })) return;
+      if (!bilanRead.ok) {
+        setCanonicalReading(null);
         setBilan(null);
-        setPendingRequalify(
-          handoffReceived
-            ? {
-                attemptId: attempt.attemptId,
-                handoffId: handoff?.id ?? "",
-                expectedUpdatedAt: null,
-              }
-            : null,
-        );
-        setStatus(
-          handoffReceived
-            ? "Dossier D8 absent — qualification explicite requise (pas de POST à l'ouverture)"
-            : "Dossier D8 en cours ou absent — ouverture en lecture seule",
-        );
-        // Trigger observational reload so a concurrent autonomous restitution can appear.
-        await reload();
+        setStatus("La lecture du bilan a échoué.");
         return;
       }
-
-      if (needsExplicitRequalify && j.qualification) {
-        setBilan({
-          verdict: j.qualification.verdict,
-          rubrics: j.qualification.rubrics,
-          limits: j.qualification.limits,
-          noraAnalysisMarkdown: j.qualification.noraAnalysisMarkdown,
-          noraAnalysisKind: j.qualification.noraAnalysisKind,
-          analysis: j.qualification.analysis ?? null,
-          dossier: j.qualification.dossier ?? null,
-          qualificationId: j.qualification.id ?? null,
-          snapshotRef: displayedSnapshot(j.qualification.limits),
-          history: qualificationHistory(j.qualification.history),
-          heldHandoff: handoff?.reportMarkdown ?? null,
-        });
-        setPendingRequalify({
-          attemptId: attempt.attemptId,
-          handoffId: handoff?.id ?? "",
-          expectedUpdatedAt: j.qualification.updatedAt ?? null,
-        });
-        setStatus(
-          "Handoff RECEIVED après qualification initiale — requalification explicite requise (pas de POST silencieux à l'ouverture)",
-        );
-        return;
-      }
-      setBilan({
-        verdict: j.qualification!.verdict,
-        rubrics: j.qualification!.rubrics,
-        limits: j.qualification!.limits,
-        noraAnalysisMarkdown: j.qualification!.noraAnalysisMarkdown,
-        noraAnalysisKind: j.qualification!.noraAnalysisKind,
-        analysis: j.qualification!.analysis ?? null,
-        dossier: j.qualification!.dossier ?? null,
-        qualificationId: j.qualification!.id ?? null,
-        snapshotRef: displayedSnapshot(j.qualification!.limits),
-        history: qualificationHistory(j.qualification!.history),
-        heldHandoff: handoff?.reportMarkdown ?? null,
-      });
+      const body = (await bilanRead.json()) as { reading?: CanonicalBilanReadingData };
+      if (!body.reading || !bilanReadMatchesSelection({
+        requestAttemptId: attempt.attemptId,
+        selectedAttemptId: bilanSelectionRef.current,
+        requestSeq,
+        currentSeq: bilanReadSeq.current,
+      })) return;
+      setCanonicalReading(body.reading);
+      setBilan(null);
+      setStatus(body.reading.found ? "" : "Aucun bilan enregistré pour cette réalisation.");
       props.onPilotConsulted?.({
         kind: mode === "results" ? "bilan" : "result",
         attemptId: attempt.attemptId,
-        title: `Tentative ${attempt.attemptId.slice(0, 12)}`,
-        refLabel: j.qualification!.verdict?.slice(0, 40) ?? attempt.status,
-        resourceKey: mode === "results" ? "bilan" : "result",
-        resultId: j.qualification!.verdict?.slice(0, 64) ?? null,
+        title: body.reading.identity.contractTitle || "Bilan de la réalisation",
+        refLabel: body.reading.identity.contractKey ?? null,
+        resourceKey: "bilan",
+        resultId: body.reading.identity.attemptId,
       });
+      return;
     } finally {
       setBusy(false);
     }
@@ -2398,16 +2294,34 @@ export function CursorRealizationSurface(props: {
             </p>
           </section>
           <div className="fig-results-dossier" data-testid="results-dossier">
-            {canonicalReading && selectedAttempt ? (
+            {canonicalReading && selectedAttempt && canonicalReading.identity.attemptId === selectedAttempt.attemptId ? (
+              <>
+              {openedPiece ? <pre data-testid="canonical-piece">{openedPiece}</pre> : null}
               <CanonicalBilanReading
                 reading={canonicalReading}
                 onOpenContract={() => {
                   const c = contracts.find((item) => item.id === selectedAttempt.plan.contractId);
                   if (c) {
                     setSelectedContract(c);
-                    setCanonicalReading(null);
+                    setInspection(true);
                   }
                 }}
+                onOpenPiece={(piece) => {
+                  if (piece === "sdk") {
+                    const access = selectedAttempt.live.tripleRestitution?.sdk?.currentAccess;
+                    const blocked = access === "inaccessible" || access === "unidentified" || access === "not_collected";
+                    const text = selectedAttempt.live.sdkOriginalReport?.originalText?.trim();
+                    setOpenedPiece(!text || blocked ? "Rapport SDK non accessible." : text);
+                    return;
+                  }
+                  void fetch(`/api/projects/${props.projectId}/realization/attempts/${selectedAttempt.attemptId}/handoff`)
+                    .then((res) => res.json())
+                    .then((body: { handoff?: { reportMarkdown?: string | null } | null; currentAccess?: string }) => {
+                      const text = body.handoff?.reportMarkdown?.trim();
+                      setOpenedPiece(text || "Review Handoff non accessible.");
+                    })
+                    .catch(() => setOpenedPiece("La lecture du Review Handoff a échoué."));
+                }}
                 onDiscuss={() => {
                   props.onDiscussWithNora?.({
                     attemptId: selectedAttempt.attemptId,
@@ -2416,11 +2330,12 @@ export function CursorRealizationSurface(props: {
                     dossierVersion: null,
                     verdictD8: null,
                     noraKind: null,
-                    fingerprint: canonicalReading.identity.contractKey ?? selectedAttempt.fingerprint,
+                    fingerprint: selectedAttempt.fingerprint,
                     pieces: null,
                   });
                 }}
               />
+              </>
             ) : null}
             {bilan && selectedAttempt && !canonicalReading ? (
               <RealizationBilan
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index e0762ba19..050a1aa7b 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -8545,3 +8545,42 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   border-radius: 10px;
   font-size: 12px;
 }
+
+.fig-canonical-summary {
+  margin: 0 0 8px;
+  padding: 12px 14px;
+  border-left: 3px solid #7c8cff;
+  background: #1c2539;
+  border-radius: 6px;
+}
+
+.fig-canonical-section {
+  border-top: 1px solid #2a3148;
+  margin-top: 20px;
+  padding-top: 16px;
+}
+
+.fig-canonical-table {
+  width: 100%;
+  border-collapse: collapse;
+  font-size: 13px;
+}
+
+.fig-canonical-table th,
+.fig-canonical-table td {
+  text-align: left;
+  padding: 8px 10px;
+  border-bottom: 1px solid #2a3148;
+  vertical-align: top;
+}
+
+.fig-canonical-source {
+  display: flex;
+  align-items: center;
+  justify-content: space-between;
+  gap: 12px;
+  border: 1px solid #2a3148;
+  border-radius: 7px;
+  padding: 10px 12px;
+  margin: 8px 0;
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index dd7651bb6..4d5b86aa2 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -529,6 +529,39 @@ export async function listMessages(pilotId: string, preparationId: string) {
   // E07 — project technical mission dumps as métier text (no DB rewrite).
   const hidden = await withheldDerivedStatements(pilotId, preparationId);
   const masked = await withheldAssistantMessageIds(pilotId, ctx.conversation.id);
+  const commands = await db
+    .select({
+      assistantMessageId: conversationTurnCommands.assistantMessageId,
+      resultJson: conversationTurnCommands.resultJson,
+    })
+    .from(conversationTurnCommands)
+    .where(eq(conversationTurnCommands.conversationId, ctx.conversation.id));
+  const bilanAttemptByMessage = new Map<string, string>();
+  for (const command of commands) {
+    if (!command.assistantMessageId || !command.resultJson) continue;
+    try {
+      const parsed = JSON.parse(command.resultJson) as { realizationBilan?: { attemptId?: string } };
+      if (parsed.realizationBilan?.attemptId) {
+        bilanAttemptByMessage.set(command.assistantMessageId, parsed.realizationBilan.attemptId);
+      }
+    } catch {
+      /* ignore */
+    }
+  }
+  const { redactRestrictedBilanText } = await import("@/domains/proofs/realization-bilan");
+  const redacted = new Map<string, string>();
+  if (ctx.project?.id) {
+    for (const [messageId, attemptId] of bilanAttemptByMessage) {
+      const row = rows.find((item) => item.id === messageId);
+      if (!row || row.role !== "assistant") continue;
+      redacted.set(messageId, await redactRestrictedBilanText({
+        pilotId,
+        projectId: ctx.project.id,
+        attemptId,
+        content: row.content,
+      }));
+    }
+  }
   return rows.map((m) => {
     if (masked.has(m.id)) {
       return {
@@ -558,7 +591,8 @@ export async function listMessages(pilotId: string, preparationId: string) {
           "Cette entrée est un suivi de mission. Ce n'est pas une réponse de Nora.",
       };
     }
-    return { ...m, content: redactRestrictedText(m.content, hidden) };
+    const bilanContent = redacted.get(m.id);
+    return { ...m, content: redactRestrictedText(bilanContent ?? m.content, hidden) };
   });
 }

@@ -2559,12 +2593,8 @@ export async function postUserMessageAndNora(
           reason: "reason" in recorded ? recorded.reason ?? null : null,
         };
         const outcome = bilanOutcomeLine(recorded.result, bilanAdmission.operation);
-        const excerpt = recorded.result === "created" || recorded.result === "complemented" || recorded.result === "rectified"
-          ? ("bilan" in recorded ? recorded.bilan?.synthesis.trim().split(/\n\n/)[0]?.slice(0, 400) : "") ?? ""
-          : "";
-        const announced = [outcome, excerpt].filter(Boolean).join("\n\n");
-        if (announced && !reply.content.includes(announced)) {
-          reply = { ...reply, content: `${reply.content.trim()}\n\n${announced}`.trim() };
+        if (outcome && !reply.content.includes(outcome)) {
+          reply = { ...reply, content: `${reply.content.trim()}\n\n${outcome}`.trim() };
         }
         }
       } catch (bilanErr) {
@@ -6057,6 +6087,34 @@ export async function postUserMessageAndNora(
     );
   }

+  if (
+    resultPayload.turnProjection &&
+    realizationBilan &&
+    (realizationBilan.result === "created" ||
+      realizationBilan.result === "already_recorded" ||
+      realizationBilan.result === "complemented" ||
+      realizationBilan.result === "rectified") &&
+    realizationBilan.contentRestricted !== true
+  ) {
+    const already = resultPayload.turnProjection.references.some(
+      (reference) => reference.kind === "bilan" && reference.resourceId === realizationBilan.attemptId,
+    );
+    if (!already) {
+      resultPayload.turnProjection = {
+        ...resultPayload.turnProjection,
+        references: [
+          ...resultPayload.turnProjection.references,
+          {
+            kind: "bilan",
+            label: "Bilan de la réalisation",
+            resourceId: realizationBilan.attemptId,
+            available: true,
+          },
+        ],
+      };
+    }
+  }
+
   if (turnRaceHooks.beforeTerminalCommit) {
     await turnRaceHooks.beforeTerminalCommit();
   }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts b/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
index e24984b51..c8d4b05cb 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
@@ -64,7 +64,7 @@ export type TurnChoice = {
 };

 export type TurnReference = {
-  kind: "document" | "git" | "external" | "contract";
+  kind: "document" | "git" | "external" | "contract" | "bilan";
   label: string;
   resourceId?: string;
   revisionId?: string;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/visual-composition.ts b/projects/sfia-studio-next/web/src/domains/conversation/visual-composition.ts
index 51149270f..995c839d4 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/visual-composition.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/visual-composition.ts
@@ -118,7 +118,7 @@ export type VisualProvenance = {

 /** Structural twin of TurnReference — kept here to avoid import cycles. */
 export type CanonicalReference = {
-  kind: "document" | "git" | "external" | "contract";
+  kind: "document" | "git" | "external" | "contract" | "bilan";
   label: string;
   resourceId?: string;
   revisionId?: string;
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
index b88e66de3..6b516c1a1 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
@@ -269,6 +269,54 @@ export async function readRealizationBilan(input: { pilotId: string; projectId:
   };
 }

+/** Remove a restricted bilan's texts from a stored reply. The row stays. The caller receives only the redacted text. */
+export async function redactRestrictedBilanText(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+  content: string;
+}): Promise<string> {
+  const row = (
+    await db
+      .select()
+      .from(realizationQualifications)
+      .where(and(
+        eq(realizationQualifications.attemptId, input.attemptId),
+        eq(realizationQualifications.projectId, input.projectId),
+        eq(realizationQualifications.pilotId, input.pilotId),
+      ))
+      .limit(1)
+  )[0];
+  const bilan = row ? parseBilan(row.noraAnalysisMarkdown) : null;
+  if (!bilan) return input.content;
+  const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
+  const access = await resolveStudioRestitutionAccess({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    attemptId: input.attemptId,
+  });
+  const derived = await derivedSourcesRestricted(bilan, input.pilotId, input.projectId, input.attemptId);
+  if (access.contentAuthorized && !derived) return input.content;
+  const hidden = [
+    bilan.synthesis,
+    bilan.analysis,
+    bilan.gaps,
+    bilan.impact,
+    bilan.recommendation,
+    ...bilan.complements.flatMap((item) => [item.title, item.content]),
+    ...bilan.rectifications.flatMap((item) => [
+      item.previous.synthesis,
+      item.previous.analysis,
+      item.previous.gaps,
+      item.previous.impact,
+      item.previous.recommendation,
+    ]),
+  ].filter((part) => part.trim().length >= 12);
+  let content = input.content;
+  for (const part of hidden) content = content.split(part).join("");
+  return content.replace(/\n{3,}/g, "\n\n").trim();
+}
+
 function operationWasRecorded(bilan: RealizationBilan, admission: BilanAdmission): boolean {
   const write = admission.write;
   if (write.operation === "create") return bilan.productionCommandId === admission.commandId;
@@ -869,6 +917,7 @@ export async function consultRealizationBilan(input: { pilotId: string; projectI
       contractVersion: contractRow?.version ?? plan.contractVersion ?? null,
       contractFingerprint: plan.contractFingerprint ?? null,
       status: attempt?.status ?? null,
+      workSha: dossier?.workSha ?? null,
       bilanFingerprint: bilan?.contentFingerprint ?? (read.found ? read.contentFingerprint : null),
     },
     analysis: surfaces?.analysis ?? null,
diff --git a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
index 85b50dacf..a38126e30 100644
--- a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
@@ -11,6 +11,7 @@ import {
   conversations,
   documents,
   effectAttempts,
+  messages,
   integrationAuthorizations,
   projectGitLinks,
   realizationHandoffs,
@@ -36,7 +37,7 @@ import {
 } from "@/domains/proofs/realization-bilan";
 import { admitConsultationExtension } from "@/domains/conversation/consultation-budget";
 import { readRecordedRealization } from "@/domains/conversation/realization-discovery-tools";
-import { postUserMessageAndNora } from "@/domains/conversation/service";
+import { listMessages, postUserMessageAndNora } from "@/domains/conversation/service";
 import { registerScriptedRealizationBilan, clearScriptedRealizationBilans, readRealizationBilanPage } from "@/domains/conversation/realization-bilan-tool";
 import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
 import { createProjectCommand } from "@/domains/preparation/create-project";
@@ -441,8 +442,27 @@ describe("canonical realization bilan", () => {
     expect(turn.realizationBilan?.result).toBe("created");
     expect(turn.status).toBe("COMPLETE");
     expect(turn.assistantMessageId).toBeTruthy();
+    expect(turn.turnProjection?.references?.some((reference) => reference.kind === "bilan" && reference.resourceId === spoken.attemptId)).toBe(true);
     const stored = await readRealizationBilan(spoken);
     expect(stored.found && !stored.restricted && stored.bilan.recommendation).toBe("Issue du tour.");
+    await db.update(messages).set({
+      content: `Bilan enregistré.\n\n${body.synthesis}\n${body.analysis}`,
+    }).where(eq(messages.id, turn.assistantMessageId!));
+    await db.update(effectAttempts).set({
+      planJson: JSON.stringify({
+        kind: "CURSOR_EXECUTION",
+        effectProviderMode: "LIVE",
+        contractId: spoken.contractId,
+        contractVersion: 1,
+        contractFingerprint: "c".repeat(64),
+        gitScope: { repositoryFullName: "example/not-linked", required: true },
+      }),
+    }).where(eq(effectAttempts.id, spoken.attemptId));
+    const hidden = await listMessages(spoken.pilotId, spoken.preparationId);
+    const assistant = hidden.find((item) => item.id === turn.assistantMessageId);
+    expect(assistant?.content ?? "").not.toContain(body.synthesis);
+    expect(assistant?.content ?? "").not.toContain(body.analysis);
+    expect(assistant?.content ?? "").toContain("Bilan enregistré.");
   });

   it("does not duplicate two concurrent complements or two rectifications of the same state", async () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/canonical-bilan-selection.test.ts b/projects/sfia-studio-next/web/tests/unit/canonical-bilan-selection.test.ts
new file mode 100644
index 000000000..3bd414dc2
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/canonical-bilan-selection.test.ts
@@ -0,0 +1,25 @@
+import { describe, expect, it } from "vitest";
+import { bilanReadMatchesSelection } from "@/components/figma/CanonicalBilanReading";
+
+describe("canonical bilan selection", () => {
+  it("rejects a late reading once another attempt is current", () => {
+    expect(bilanReadMatchesSelection({
+      requestAttemptId: "attempt-a",
+      selectedAttemptId: "attempt-a",
+      requestSeq: 1,
+      currentSeq: 2,
+    })).toBe(false);
+    expect(bilanReadMatchesSelection({
+      requestAttemptId: "attempt-a",
+      selectedAttemptId: "attempt-b",
+      requestSeq: 2,
+      currentSeq: 2,
+    })).toBe(false);
+    expect(bilanReadMatchesSelection({
+      requestAttemptId: "attempt-b",
+      selectedAttemptId: "attempt-b",
+      requestSeq: 2,
+      currentSeq: 2,
+    })).toBe(true);
+  });
+});
```
