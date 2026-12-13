# Review Pack — N07 consolidation finale et livraison RECETTE

Date : 13/12/2026, 18:40 Europe/Paris
Profil : CRITICAL
Base : 7aab6522bdfcfccadf0812ab7b030ec2f1fb58e4
Candidat : da02885529c4beb4437dfbf21dc7790a1b949f2a
Arbre web : 3117216376173ee2289dbd8b2ff3a9b3564f764b
Documentation : 539518e0ef443e688666d92b6ed8cc761ed0618f
Dossier V0.14 : f3f97cb6c5bd4bbba132236d8070c032b2f0037e
Cahier : d14a789089dce934f31ae3cd8cbbcf5ec82eb921
Handoff précédent : 3ceb1fa204cc6e04bcc5c62d661e59dffc152ad6

Avant de répondre à Morris, ChatGPT doit lire sfia/review-handoff, fichier sfia-review-handoff/latest-chatgpt-review.md, au SHA de cette publication, et le candidat feat/next-realization-bilan à da02885529c4beb4437dfbf21dc7790a1b949f2a. Le rapport Cursor ne remplace pas le handoff, le diff, ni le code Git.

## Git

feat/next-realization-bilan fast-forward depuis 7aab6522b. origin/main 3532536d. Branche documentaire non modifiée. Aucun rebase, amend ou merge.

## Environnements

RECETTE http://127.0.0.1:3200
SHA da02885529c4beb4437dfbf21dc7790a1b949f2a
BUILD_ID 8vcV0oo16WAcmId1Yp5KD
PID 10496
next start
Worktree /Users/morris/Projects/sfia-wt-next-recette-final-20261213
/login 200
API sans session 401

DEV http://127.0.0.1:3100
PID 95067
next dev
lane DEV
Le processus a été démarré sur le worktree de construction avant ce commit. Il recharge les fichiers de ce worktree, désormais au SHA publié. Pas de BUILD_ID de production sur next dev.

Ancien runtime conservé : /Users/morris/Projects/sfia-wt-next-recette-restitution-20261213, SHA 166cac546, build yxDNZ7Om1PUw1GK4o0Rt9.

Sauvegarde, restauration non exécutée :
/Users/morris/.local/share/sfia-studio-next/backups/recette-before-final-20261213-183417/sfia_next_recette_ml4.dump
2 845 130 octets
SHA-256 df20c39165cb3e6789d1033d0f9a7e959cf1880f88a91ae27042b4202a734aa0
pg_restore -l : 414 lignes

Comptages inchangés par la bascule : messages 1033, qualifications 6. msg_a38ff5ce reste à 1615 caractères. rqual_e67d971b reste à 6175. Projets 34, tentatives 21, contrats 22, handoffs 8, décisions 36, liens Git 23.

Version 0.0.0-dev. NO RELEASE.

## Corrections

ARCH-01a CORRECTED AND VERIFIED. workspace-file:tentative:chemin exige la tentative source, le workspace du plan, et le même contrôle de dépôt que le lecteur. Si le fichier est encore lisible, l'empreinte doit concorder. S'il a disparu, l'empreinte historique ne suffit pas à refuser à elle seule. d8:read_attempt_workspace_file sans tentative source reste refusé. Test PostgreSQL : autre tentative du même projet autorisée, empreinte divergente refusée, chemin .. refusé, référence historique refusée.

ARCH-02 conservé. Le JSON restreint ne contient pas l'analyse. Test déjà vert sur le détachement Git.

PERF-01 PARTIAL. Le cache de requête est celui des services réels : deux fichiers Git du même dépôt produisent loads > 0 et reuses > 0 dans une lecture, et une seconde requête recharge. La route ajoute Server-Timing bilan;dur=… et resolutions;desc="loads=…,reuses=…". Aucune durée murale avant/après n'a été inventée. Morris peut lire cet en-tête sur GET …/bilan.

FCT-01 conservé. L'enveloppe reading distingue absent, enregistré, restreint et inconnu.

FCT-02 IMPLEMENTED — HUMAN VALIDATION PENDING. Résultats ouvre ContractViewer uniquement si l'identifiant et la version sont ceux de la tentative. Sinon la version courante n'est pas substituée.

ARCH-04 IMPLEMENTED — HUMAN VALIDATION PENDING. Travail rend CanonicalBilanReading et peut ouvrir le contrat sans effacer la visionneuse, ainsi que le handoff et le rapport SDK par les routes existantes.

UX-01 à UX-05 IMPLEMENTED — HUMAN UX VALIDATION PENDING. En-tête et onglets partagent un seul bloc collant. Pas de capture comparée au wireframe. UX VALIDATED n'est pas déclaré.

TRA-01 DEFERRED. CA07 / S6 LIVE DEFERRED BY MORRIS — NOT RUN.

## Tests

25 tests passés, base e2e, DATABASE_URL du shell écartée. Typecheck produit sans erreur nouvelle dans src. Build de production du worktree RECETTE réussi.

## Guide Morris

http://127.0.0.1:3200
Candidat da0288552, build 8vcV0oo16WAcmId1Yp5KD.

1. Procura, Document technique sur les refus d'approbation. Suivi : Consulter le bilan. Trois onglets. Contrat exact. Pièces.
2. Travail, En discuter : visionneuse à trois onglets, agrandir, réduire, fermer. Brouillon éditable, rien n'est envoyé.
3. Une réalisation sans bilan : Demander le bilan, texte préchargé, ne pas envoyer.
4. Performance : dans les outils du navigateur, comparer la durée de GET …/bilan et l'en-tête Server-Timing, avec et sans bilan, puis une seconde ouverture.

## Verdict

RECETTE DELIVERED — MORRIS VALIDATION PENDING
READY WITH RESERVES

Cycle 4 NOT OPENED. N08 NOT RUN. N07 non reçu. NO RELEASE. NOT ADOPTED.

## Diff stat

```
 .../resultats-et-preuves.md                        |   2 +
 ...egistre-anomalies-simplification-realisation.md |   4 +
 .../suivi-macro-lot.md                             |   4 +
 .../construction/delivery-history.md               |   4 +
 .../dossier-qualification-integree.md              |   4 +
 .../attempts/[attemptId]/bilan/route.ts            |  25 +++--
 .../web/src/app/projects/[projectId]/page.tsx      |   8 +-
 .../src/components/figma/CanonicalBilanReading.tsx |   3 +
 .../components/figma/CursorRealizationSurface.tsx  |  25 +++--
 .../web/src/components/figma/TravailViewer.tsx     |  35 +++++-
 .../web/src/components/figma/tokens.css            |   3 +-
 .../integrations/request-resolution-cache.ts       |  26 ++++-
 .../web/src/domains/proofs/d8-evidence-read.ts     |   3 +
 .../web/src/domains/proofs/realization-bilan.ts    |  59 +++++++++-
 .../tests/integration/realization-bilan.pg.test.ts | 125 +++++++++++++++++++++
 15 files changed, 297 insertions(+), 33 deletions(-)
```

## Diff complet depuis 7aab6522b

```
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md b/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
index 95cbb03b0..581b2253d 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Spécification fonctionnelle R2

+> As-built 13/12/2026 : un fichier d'espace n'est lisible dans le bilan que par la tentative source et le droit de dépôt. Voir le suivi §53.
+>
 > As-built 13/12/2026 : la lecture restreinte ne contient pas l'analyse. Le suivi et Travail lisent la même enveloppe. Voir le suivi §52.
 >
 > As-built 13/12/2026 : une référence d8 est résolue vers son objet et son droit. Le panneau reprend la hiérarchie du wireframe. Voir le suivi §51.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index c2301fdeb..d1f3a4148 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -193,6 +193,10 @@ Le GO de construction du cycle 1 ne ferme aucune réserve du §12. La lecture d'

 La régularisation du même cycle relie l'extension à une limite de lecture constatée, fait tenir les métadonnées dans la page, et débite les index. Elle ne ferme pas les réserves ci-dessus.

+## 23. Consolidation finale N07 — 13/12/2026
+
+Une référence workspace sans tentative source ne devient pas autorisée parce que le bilan appartient au projet. Le fichier identifié suit le droit de dépôt et l'empreinte s'il est encore présent. CA07 LIVE NOT RUN. TRA-01 reste hors lot.
+
 ## 22. Consolidation N07 — 13/12/2026

 Le suivi confondait une enveloppe `{ reading }` avec une absence. Une lecture restreinte ne renvoie plus l'analyse. Décisions, trajectoires et fichiers d'espace sûrs ont un propriétaire. TRA-01 reste hors de ce lot. CA07 LIVE NOT RUN.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index 40ee6b9c3..2f02cf50e 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -919,6 +919,10 @@ As-built de ce cycle : une conversation ordinaire peut lire une réalisation per

 Régularisation du même cycle, sans nouveau chantier : l'extension n'est accordée que sur une limite de lecture constatée, le solde à zéro, l'offset réel et l'empreinte. La page réduit le texte pour garder les métadonnées. Les index débitent le budget. Le journal de sources distingue une tentative listée d'un résultat lu. Les spécialistes ne reçoivent pas ces lecteurs. La limite de huit pages reste un garde-fou transitoire, pas une politique de plafond.

+## 53. N07 consolidation finale — 13/12/2026
+
+ARCH-01a : `workspace-file:tentative:chemin` reprend les contrôles du lecteur (tentative source, droit de dépôt, workspace, empreinte si le fichier est encore lisible). `d8:read_attempt_workspace_file` sans tentative source reste refusé. Le contrat affiché est celui de la tentative, via ContractViewer. La visionneuse Travail ouvre contrat, SDK et handoff sans quitter le fil. Server-Timing `bilan` et `resolutions` décrivent la requête. TRA-01 et CA07 restent reportés. Cycle 4 non ouvert.
+
 ## 52. N07 consolidation des cycles 1 à 3 — 13/12/2026

 Le suivi lisait `found` à la racine alors que la route renvoie `{ reading }`. Un bilan existant était donc traité comme absent. La projection restreinte ne transporte plus l'analyse. Les décisions `decision:` et `dec_`, les trajectoires `trajectory:id@revision` et les fichiers d'espace de travail sûrs sont résolus par leur propriétaire. L'inventaire GitHub et l'accès de restitution sont réutilisés dans la requête, sans cache durable. La visionneuse Travail rend la lecture canonique. Le contrat ouvert est la version de la tentative. RECETTE non touchée. Cycle 4 non ouvert. TRA-01 reste reporté.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index f183b1e5b..9c06afa5a 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 13/12/2026 — N07 consolidation finale et livraison RECETTE
+
+Un fichier d'espace n'est restitué que si la tentative source, le dépôt courant et l'empreinte encore lisible concordent. Une ancienne référence sans tentative source reste restreinte. Résultats ouvre le contrat exact avec le lecteur existant. Travail consulte les mêmes onglets et les mêmes pièces. Une requête réutilise les résolutions et l'indique dans Server-Timing, sans cache durable. Version `0.0.0-dev`. NO RELEASE. Cycle 4 non ouvert.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 consolidation des cycles 1 à 3

 La lecture d'un bilan ne recalcule plus deux fois les sources dérivées et ne renvoie pas le texte lorsqu'elle est restreinte. Une même requête réutilise la résolution GitHub. Le suivi lit l'enveloppe `{ reading }` : un bilan existant propose Consulter, pas Demander. Travail ouvre la même projection que Résultats. Une décision et une trajectoire consultées ne sont plus des références inconnues. Version `0.0.0-dev`. NO RELEASE. RECETTE non modifiée. Cycle 4 non ouvert.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 4a784b179..5b53490da 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## ÉTAT COURANT — 13/12/2026 — N07 consolidation finale, validation Morris en RECETTE
+
+Les contrôles workspace suivent le lecteur propriétaire. Le JSON restreint ne porte pas l'analyse. Le cache de requête est observé par les compteurs loads/reuses, pas par une durée murale RECETTE antérieure. Les captures visuelles restent à Morris. S6 / CA07 LIVE NOT RUN. Réception N07 non prononcée.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 consolidation, validation visuelle encore ouverte

 Le candidat technique corrige l'enveloppe du suivi, la fuite possible d'un texte restreint, et les références de décision et de trajectoire. La mesure murale RECETTE n'a pas été refaite : RECETTE est protégée. Le gain déterministe est la réutilisation d'une résolution par requête. UX VALIDATED n'est pas déclaré. S6 / CA07 LIVE reste DEFERRED. Réception N07 non prononcée.
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/bilan/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/bilan/route.ts
index 5096f6c20..3eb9405d2 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/bilan/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/bilan/route.ts
@@ -1,5 +1,5 @@
 import { NextResponse } from "next/server";
-import { runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";
+import { resolutionStats, runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";
 import { consultRealizationBilan } from "@/domains/proofs/realization-bilan";
 import { requireStudioSession } from "@/domains/identity/session";
 import { studioErrorResponse } from "@/lib/http-errors";
@@ -12,12 +12,23 @@ export async function GET(
   try {
     const session = await requireStudioSession();
     const { projectId, attemptId } = await ctx.params;
-    const reading = await runWithRequestResolutionCache(() => consultRealizationBilan({
-      pilotId: session.pilotId,
-      projectId,
-      attemptId,
-    }));
-    return NextResponse.json({ reading });
+    const started = performance.now();
+    let stats = { loads: 0, reuses: 0 };
+    const reading = await runWithRequestResolutionCache(async () => {
+      const value = await consultRealizationBilan({
+        pilotId: session.pilotId,
+        projectId,
+        attemptId,
+      });
+      stats = resolutionStats() ?? stats;
+      return value;
+    });
+    const duration = Math.max(0, Math.round(performance.now() - started));
+    return NextResponse.json({ reading }, {
+      headers: {
+        "Server-Timing": `bilan;dur=${duration}, resolutions;dur=0;desc="loads=${stats?.loads ?? 0},reuses=${stats?.reuses ?? 0}"`,
+      },
+    });
   } catch (error) {
     const mapped = studioErrorResponse(error);
     return NextResponse.json(mapped.body, { status: mapped.status });
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index ad1e728eb..5f37bf117 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -1175,7 +1175,7 @@ export default function ProjectPage() {
     }
   }

-  async function openContractViewer(contractId: string) {
+  async function openContractViewer(contractId: string, options?: { keepViewer?: boolean }) {
     try {
       const res = await fetch(`/api/projects/${params.projectId}/realization/contracts`);
       const j = (await res.json().catch(() => ({}))) as {
@@ -1211,7 +1211,7 @@ export default function ProjectPage() {
         setStatus("Contrat introuvable pour la visionneuse Travail");
         return;
       }
-      commitViewer(null);
+      if (!options?.keepViewer) commitViewer(null);
       setViewerEnlarged(false);
       setContractInstructionExpanded(false);
       setReadyContracts(
@@ -4190,6 +4190,10 @@ export default function ProjectPage() {
                       }
                     : undefined
                 }
+                projectId={params.projectId}
+                onOpenBilanContract={(contractId) => {
+                  void openContractViewer(contractId, { keepViewer: true });
+                }}
               />
             ) : (
             <div className="fig-inspector" data-testid="travail-aside-inspector">
diff --git a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
index cf11ab2b5..fa8c88e22 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
@@ -21,6 +21,7 @@ export type CanonicalBilanReadingData = {
     attemptId: string;
     interventionTitle?: string | null;
     contractTitle?: string | null;
+    contractId?: string | null;
     contractKey?: string | null;
     contractVersion?: number | null;
     status?: string | null;
@@ -130,6 +131,7 @@ export function CanonicalBilanReading(props: {
   const analysis = reading.restricted ? null : reading.analysis;
   return (
     <div className="fig-realization-bilan fig-canonical-reading" data-testid="canonical-bilan" data-restricted={reading.restricted ? "true" : "false"} data-found={reading.found ? "true" : "false"}>
+      <div className="fig-canonical-sticky">
       <header className="fig-bilan-head">
         <p className="fig-cv-kicker">{reading.identity.interventionTitle || "Réalisation"}</p>
         <h2 className="fig-bilan-title">{reading.identity.contractTitle || "Bilan de la réalisation"}</h2>
@@ -155,6 +157,7 @@ export function CanonicalBilanReading(props: {
           </button>
         ))}
       </nav>
+      </div>
       {tab === "analyse" ? (
         <div data-testid="canonical-analyse">
           {!reading.found ? (
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index db4da8e5c..fc85a0002 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -2317,18 +2317,19 @@ export function CursorRealizationSurface(props: {
           </section>
           <div className="fig-results-dossier" data-testid="results-dossier">
             {inspecting && selectedAttempt ? (
-              <section className="fig-canonical-git" data-testid="results-contract">
-                <p>Contrat V{selectedAttempt.plan.contractVersion}</p>
-                {selectedContract ? (
-                  <>
-                    <h3>{selectedContract.body.title}</h3>
-                    <p>{selectedContract.body.instructionText}</p>
-                  </>
-                ) : (
-                  <p>La version autorisée de ce contrat n&apos;est pas ouverte. La version courante n&apos;est pas substituée.</p>
-                )}
-                <button type="button" className="fig-cv-link" onClick={() => setInspection(false)}>Fermer le contrat</button>
-              </section>
+              viewerModel && selectedContract?.id === selectedAttempt.plan.contractId && selectedContract.version === selectedAttempt.plan.contractVersion ? (
+                <ContractViewer
+                  contract={viewerModel}
+                  instructionExpanded={false}
+                  onToggleInstruction={() => undefined}
+                  onClose={() => setInspection(false)}
+                />
+              ) : (
+                <section className="fig-canonical-git" data-testid="results-contract-missing">
+                  <p>La version autorisée V{selectedAttempt.plan.contractVersion} n&apos;est pas chargée. La version courante n&apos;est pas substituée.</p>
+                  <button type="button" className="fig-cv-link" onClick={() => setInspection(false)}>Fermer</button>
+                </section>
+              )
             ) : null}
             {canonicalReading && selectedAttempt && canonicalReading.identity.attemptId === selectedAttempt.attemptId ? (
               <CanonicalBilanReading
diff --git a/projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx
index abbb7f318..ec2ee62f0 100644
--- a/projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx
@@ -1,5 +1,6 @@
 "use client";

+import { useState } from "react";
 import { SafeMarkdown } from "@/components/SafeMarkdown";
 import { CanonicalBilanReading, type CanonicalBilanReadingData } from "@/components/figma/CanonicalBilanReading";
 import { PdfViewer } from "@/components/documents/PdfViewer";
@@ -73,8 +74,11 @@ export function TravailViewer(props: {
   onReduce: () => void;
   onClose: () => void;
   onOpenInDocuments?: () => void;
+  projectId?: string | null;
+  onOpenBilanContract?: (contractId: string) => void;
 }) {
   const { resource } = props;
+  const [openedOriginal, setOpenedOriginal] = useState<string | null>(null);
   const title =
     resource.kind === "document" || resource.kind === "bilan"
       ? resource.title
@@ -271,7 +275,36 @@ export function TravailViewer(props: {
             ) : null}
           </div>
         ) : resource.kind === "bilan" && resource.reading ? (
-          <CanonicalBilanReading reading={resource.reading} />
+          <CanonicalBilanReading
+            reading={resource.reading}
+            openedOriginal={openedOriginal}
+            onCloseOriginal={() => setOpenedOriginal(null)}
+            onOpenContract={
+              resource.reading.identity.contractId && props.onOpenBilanContract
+                ? () => props.onOpenBilanContract?.(resource.reading?.identity.contractId || "")
+                : undefined
+            }
+            onOpenPiece={props.projectId ? (piece) => {
+              const attemptId = resource.attemptId;
+              const projectId = props.projectId;
+              if (piece === "handoff") {
+                void fetch(`/api/projects/${projectId}/realization/attempts/${attemptId}/handoff`)
+                  .then((res) => res.json())
+                  .then((body: { handoff?: { reportMarkdown?: string | null } | null }) => {
+                    setOpenedOriginal(body.handoff?.reportMarkdown?.trim() || "Review Handoff non accessible.");
+                  })
+                  .catch(() => setOpenedOriginal("La lecture du Review Handoff a échoué."));
+                return;
+              }
+              void fetch(`/api/projects/${projectId}/realization/attempts/${attemptId}`)
+                .then((res) => res.json())
+                .then((body: { attempt?: { live?: { sdkOriginalReport?: { originalText?: string | null } } } }) => {
+                  const text = body.attempt?.live?.sdkOriginalReport?.originalText?.trim();
+                  setOpenedOriginal(text || "Rapport SDK non accessible.");
+                })
+                .catch(() => setOpenedOriginal("La lecture du rapport SDK a échoué."));
+            } : undefined}
+          />
         ) : resource.kind === "bilan" ? (
           resource.markdown ? (
             <SafeMarkdown content={resource.markdown} />
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 41f67ad94..275676a83 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -8591,8 +8591,7 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   border-radius: 12px;
   overflow: hidden;
 }
-.fig-canonical-reading .fig-bilan-head,
-.fig-canonical-reading .fig-canonical-tabs {
+.fig-canonical-reading .fig-canonical-sticky {
   position: sticky;
   top: 0;
   z-index: 2;
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/request-resolution-cache.ts b/projects/sfia-studio-next/web/src/domains/integrations/request-resolution-cache.ts
index 66dd25705..edc80a509 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/request-resolution-cache.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/request-resolution-cache.ts
@@ -1,21 +1,37 @@
 import { AsyncLocalStorage } from "node:async_hooks";

+type ResolutionStore = {
+  values: Map<string, Promise<unknown>>;
+  loads: number;
+  reuses: number;
+};
+
 /**
  * One map for the current request. A later request starts empty, so a revoked
  * right is seen again. This is not a durable permission cache.
  */
-const store = new AsyncLocalStorage<Map<string, Promise<unknown>>>();
+const store = new AsyncLocalStorage<ResolutionStore>();

 export function runWithRequestResolutionCache<T>(work: () => Promise<T>): Promise<T> {
-  return store.run(new Map(), work);
+  return store.run({ values: new Map(), loads: 0, reuses: 0 }, work);
+}
+
+export function resolutionStats(): { loads: number; reuses: number } | null {
+  const current = store.getStore();
+  if (!current) return null;
+  return { loads: current.loads, reuses: current.reuses };
 }

 export async function cachedResolution<T>(key: string, load: () => Promise<T>): Promise<T> {
   const current = store.getStore();
   if (!current) return load();
-  const hit = current.get(key) as Promise<T> | undefined;
-  if (hit) return hit;
+  const hit = current.values.get(key) as Promise<T> | undefined;
+  if (hit) {
+    current.reuses += 1;
+    return hit;
+  }
+  current.loads += 1;
   const job = load();
-  current.set(key, job);
+  current.values.set(key, job);
   return job;
 }
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
index 7f5333b1b..7e97ba5ca 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
@@ -60,6 +60,9 @@ function durableD8Ref(scope: D8EvidenceScope, tool: string, ref: string): string
   if (tool === "read_realization_handoff_report" && /^rhf_[A-Za-z0-9-]+$/.test(ref)) return `handoff-report:${ref}`;
   if (tool === "read_studio_qualification") return `studio-qualification:${scope.attemptId}`;
   if (tool === "list_realization_evidence" && ref === scope.attemptId) return `realization-inventory:${scope.attemptId}`;
+  if (tool === "read_attempt_workspace_file" && ref && !ref.startsWith("/") && !ref.startsWith("~") && !ref.split("/").includes("..")) {
+    return `workspace-file:${scope.attemptId}:${ref}`;
+  }
   return `d8:${tool}:${ref}`;
 }

diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
index 443bbbc5e..536964b32 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
@@ -626,8 +626,8 @@ async function d8SourceRestricted(
     return !(await attemptOwned(objectRef, pilotId, projectId));
   }
   if (tool === "read_attempt_workspace_file") {
-    if (!safeRelativePath(objectRef)) return true;
-    return !(await attemptOwned(targetAttemptId, pilotId, projectId));
+    // Historical journals omit the source attempt. Ownership of the bilan target is not that identity.
+    return true;
   }
   if (tool === "read_studio_qualification") {
     const attemptId = objectRef.startsWith("efx_") ? objectRef : targetAttemptId;
@@ -640,6 +640,58 @@ async function d8SourceRestricted(
   return true;
 }

+async function workspaceFileRestricted(
+  sourceAttemptId: string,
+  path: string,
+  versionOrSha: string | null | undefined,
+  pilotId: string,
+  projectId: string,
+): Promise<boolean> {
+  const relative = safeRelativePath(path);
+  if (!relative) return true;
+  const attempt = await attemptOwned(sourceAttemptId, pilotId, projectId);
+  if (!attempt) return true;
+  let plan: {
+    workspaceCwd?: string;
+    effectProviderMode?: string;
+    gitScope?: { repositoryFullName?: string };
+  };
+  try {
+    plan = JSON.parse(attempt.planJson || "{}") as typeof plan;
+  } catch {
+    return true;
+  }
+  if (!plan.workspaceCwd?.trim()) return true;
+  const {
+    resolveStudioRestitutionAccess,
+    studioRepositoryGate,
+    localProvenanceEstablished,
+  } = await import("./studio-qualification");
+  const access = await resolveStudioRestitutionAccess({ pilotId, projectId, attemptId: sourceAttemptId });
+  if (access.reason === "ACCESS_NOT_CURRENT" || access.reason === "ORIGIN_UNDETERMINED" || access.reason === "SDK_ONLY") {
+    return true;
+  }
+  if (access.reason === "MISSING") {
+    const repository = plan.gitScope?.repositoryFullName?.trim() || null;
+    const gate = await studioRepositoryGate({ pilotId, projectId, repositoryFullName: repository });
+    const local = localProvenanceEstablished({
+      effectProviderMode: plan.effectProviderMode ?? null,
+      repository,
+      mandatedRepository: repository,
+    });
+    if (gate === "not_current" || (gate !== "authorized" && !local)) return true;
+  }
+  if (versionOrSha && /^[0-9a-f]{64}$/i.test(versionOrSha)) {
+    const { readConfinedWorkspaceFile } = await import("./d8-path-confine");
+    const confined = readConfinedWorkspaceFile(plan.workspaceCwd, relative);
+    if (confined.ok) {
+      const sha = createHash("sha256").update(confined.bytes).digest("hex");
+      if (sha.toLowerCase() !== versionOrSha.toLowerCase()) return true;
+    }
+  }
+  return false;
+}
+
 async function decisionSourceRestricted(
   decisionId: string,
   versionOrSha: string | null | undefined,
@@ -759,8 +811,7 @@ async function sourceRefRestricted(
   }
   const workspace = /^workspace-file:(efx_[A-Za-z0-9-]+):(.+)$/.exec(trimmed);
   if (workspace?.[1] && workspace[2]) {
-    if (workspace[1] !== targetAttemptId || !safeRelativePath(workspace[2])) return true;
-    return !(await attemptOwned(targetAttemptId, pilotId, projectId));
+    return workspaceFileRestricted(workspace[1], workspace[2], versionOrSha, pilotId, projectId);
   }
   const contract = /^(?:contract|technical-contract):([^@]+)(?:@(\d+))?$/.exec(trimmed);
   if (contract?.[1]) {
diff --git a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
index 7e0763460..dc8a4b9fa 100644
--- a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
@@ -3,6 +3,9 @@
  * Not RECETTE and not a live Nora call.
  */
 import { createHash } from "node:crypto";
+import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
+import { tmpdir } from "node:os";
+import path from "node:path";
 import { eq } from "drizzle-orm";
 import { afterEach, describe, expect, it } from "vitest";
 import { db } from "@/db/client";
@@ -41,6 +44,7 @@ import { readRecordedRealization } from "@/domains/conversation/realization-disc
 import { listMessages, listTurnProjections, postUserMessageAndNora } from "@/domains/conversation/service";
 import { registerScriptedRealizationBilan, clearScriptedRealizationBilans, readRealizationBilanPage } from "@/domains/conversation/realization-bilan-tool";
 import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
+import { resolutionStats, runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";
 import {
   readAuthorizedContract,
   readHeldProduction,
@@ -1347,4 +1351,125 @@ describe("canonical realization bilan", () => {
     const closed = await readRealizationBilan(world);
     expect(closed.found && closed.restricted).toBe(true);
   });
+
+  it("reuses the owner workspace controls and does not trust a path-only historical ref", async () => {
+    const world = await seed();
+    const dir = mkdtempSync(path.join(tmpdir(), "sfia-ws-"));
+    try {
+      writeFileSync(path.join(dir, "note.md"), "contenu historique");
+      const sha = createHash("sha256").update(readFileSync(path.join(dir, "note.md"))).digest("hex");
+      const plan = {
+        kind: "CURSOR_EXECUTION",
+        effectProviderMode: "SCRIPTED",
+        contractId: world.contractId,
+        contractVersion: 1,
+        contractFingerprint: "c".repeat(64),
+        workspaceCwd: dir,
+      };
+      await db.update(effectAttempts).set({ planJson: JSON.stringify(plan) }).where(eq(effectAttempts.id, world.attemptId));
+      const otherId = newId("efx");
+      await db.insert(effectAttempts).values({
+        id: otherId,
+        pilotId: world.pilotId,
+        projectId: world.projectId,
+        kind: "CURSOR_EXECUTION",
+        status: "COMPLETED",
+        correlationKey: newId("ck"),
+        fingerprint: "w".repeat(16),
+        planJson: JSON.stringify(plan),
+        resultJson: "{}",
+      });
+      const created = await recordBilan({
+        ...world,
+        write: { operation: "create", ...body },
+        consulted: [{ ref: `workspace-file:${otherId}:note.md`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: sha }],
+        turnFence: await fenceFor(world),
+      });
+      expect(created.result).toBe("created");
+      const open = await readRealizationBilan(world);
+      expect(open.found && !open.restricted).toBe(true);
+      const diverged = await recordBilan({
+        ...world,
+        write: { operation: "complement", title: "Empreinte fichier", content: "Ne doit pas passer." },
+        consulted: [{ ref: `workspace-file:${world.attemptId}:note.md`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: "a".repeat(64) }],
+        turnFence: await fenceFor(world),
+      });
+      expect(diverged.result).toBe("complemented");
+      const closed = await readRealizationBilan(world);
+      expect(closed.found && closed.restricted).toBe(true);
+    } finally {
+      rmSync(dir, { recursive: true, force: true });
+    }
+    const historical = await seed();
+    const historicalCreated = await recordBilan({
+      ...historical,
+      write: { operation: "create", ...body },
+      consulted: [{ ref: "d8:read_attempt_workspace_file:note.md", kind: "REPORT", coverage: "CONSULTED", versionOrSha: "b".repeat(64) }],
+      turnFence: await fenceFor(historical),
+    });
+    expect(historicalCreated.result).toBe("created");
+    const historicalRead = await readRealizationBilan(historical);
+    expect(historicalRead.found && historicalRead.restricted).toBe(true);
+    const invalid = await seed();
+    const invalidCreated = await recordBilan({
+      ...invalid,
+      write: { operation: "create", ...body },
+      consulted: [{ ref: `workspace-file:${invalid.attemptId}:../secret.md`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: null }],
+      turnFence: await fenceFor(invalid),
+    });
+    expect(invalidCreated.result).toBe("created");
+    const invalidRead = await readRealizationBilan(invalid);
+    expect(invalidRead.found && invalidRead.restricted).toBe(true);
+  });
+
+  it("shares one restitution resolution inside a single read", async () => {
+    const world = await seed();
+    const authId = newId("iauth");
+    const repositoryId = newId("arepo");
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
+      name: "shared",
+      fullName: `studio/shared-${repositoryId.slice(-6)}`,
+      status: "ACTIVE",
+    });
+    await db.insert(projectGitLinks).values({
+      id: newId("glink"),
+      projectId: world.projectId,
+      pilotId: world.pilotId,
+      repositoryId,
+      status: "ATTACHED",
+    });
+    const created = await recordBilan({
+      ...world,
+      write: { operation: "create", ...body },
+      consulted: [
+        { ref: `git-file:${repositoryId}:a.md@main`, kind: "GIT", coverage: "CONSULTED", versionOrSha: "main" },
+        { ref: `git-file:${repositoryId}:b.md@main`, kind: "GIT", coverage: "CONSULTED", versionOrSha: "main" },
+      ],
+      turnFence: await fenceFor(world),
+    });
+    expect(created.result).toBe("created");
+    const stats = await runWithRequestResolutionCache(async () => {
+      const view = await readRealizationBilan(world);
+      expect(view.found && !view.restricted).toBe(true);
+      return resolutionStats();
+    });
+    expect(stats?.loads ?? 0).toBeGreaterThan(0);
+    expect(stats?.reuses ?? 0).toBeGreaterThan(0);
+    const again = await runWithRequestResolutionCache(async () => {
+      await readRealizationBilan(world);
+      return resolutionStats();
+    });
+    expect(again?.loads ?? 0).toBeGreaterThan(0);
+  });
 });
```
Lignes de diff réduites à vide pour le contrôle d'espaces : 17.
