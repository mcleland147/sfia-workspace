# Review Pack — N07 cycle 3, parcours du bilan

Date : 13/12/2026, 12:51 CET
Cycle : 8 — Delivery / implémentation
Profil : CRITICAL
Base : d73a2c5eaaa23512e01107cd0f23ab9abe082191
Candidat : 37f83c4ec3715b7d886cba02e39382ab2ced3d09
Arbre web : 117744f0563703960fe086664a20db8c9064bcf3
Périmètre : uniquement ce cycle depuis d73a2c5e. Aucun handoff précédent recopié.

## Git Truth

Worktree /Users/morris/Projects/sfia-wt-next-governed-realization
Branche feat/next-realization-bilan
HEAD initial et origin identiques à d73a2c5e avant modification.
origin/main 3532536d, ancêtre du candidat.
Handoff initial efe0907a023dbc32af6e8c850994c94bd4e5c8e6, blob 161bb2bcf9a4fb6e03dfca671ead9a82fb5a9a6b.
Arbre propre hors .tmp-sfia-review/.
Push fast-forward d73a2c5ea..37f83c4ec.
Commits : daf8d9f3f (code et tests), 37f83c4ec (note as-built). L'arbre web est celui de daf8d9f3f.

## Décision Morris

Socle du cycle 2 reçu avec réserves : ACCEPTED WITH RESERVES — SOCLE, candidat d73a2c5e.
Cycle 3 autorisé, gate A obligatoire avant l'UX. Pas de cycle 4. Pas de migration. Pas de nouveau moteur.

## Gate A — GATE A PASSED — UX IMPLEMENTATION AUTHORIZED

A1 Droits dérivés : PASS. Oracle PostgreSQL : dépôt Git détaché, document dont le propriétaire change, contrat du projet, et bilan antérieur qui dépend du même dépôt. Le texte du lecteur est retiré, la pièce cible src/kept.ts reste listée, le rétablissement du lien rend le texte lisible. Chemin : derivedSourcesRestricted, gitRepositoryReadAuthorized, documents du projet, technicalContracts, resolveStudioRestitutionAccess.
Limite : une référence inconnue qui n'est ni publique ni une famille reconnue est traitée comme non résolue et restreint le texte. Les sources http et web ne sont pas bloquées pour ce seul motif.

A2 Absence de contournement : PASS. readRealizationBilan, consultRealizationBilan et le rejeu UNKNOWN ne rendent pas le corps quand la source est restreinte. Le rejeu COMPLETE retire canonicalBilanOperation du payload présenté. La ligne et l'admission restent en base.
Limite : le payload COMPLETE est nettoyé au moment de la présentation. Les autres champs du tour restent.

A3 Provenance : PASS. Création, complément et rectification conservent des sources distinctes, y compris deux versions de la même référence Git. La déduplication inclut versionOrSha. Un bilan sans consulted garde CONSULTED_SOURCES_NOT_RECORDED.
Limite : le test de rectification ajoute une source contrat. Il ne rejoue pas toutes les plages de lecture.

A4 Bail : PASS. Cause : la fixture reprenait resultJson d'une tentative déjà dispatchée et conservait restitutionCompletedAt. claimRestitutionPipelineAtomic voyait donc une restitution close. La fixture annule ce marqueur pour planter un état intermédiaire. Le test expire le bail, refuse l'écriture de A, laisse B reprendre, et empêche A d'écraser B. Le runtime n'a pas été desserré. Suite ml5-c24-fencing-lease.pg.test.ts : PASS.

A5 Admission : PASS. writeRealizationBilan relit toujours l'admission dans la transaction. Un second stashTurnQualification ne remplace pas canonicalBilanOperation déjà établi. Les 16 tests du bilan, dont création, complément, rectification et rejeu, PASS.

## Ensemble B

La route GET /api/projects/{projectId}/realization/attempts/{attemptId}/bilan appelle consultRealizationBilan. Elle n'écrit pas.
CanonicalBilanReading présente trois onglets : Analyse Nora, Livrables & vérifications, Sources & preuves. L'en-tête porte l'intervention, le contrat et l'état. Les trois encadrés Exécution / Conformité / Analyse Nora ne sont pas repris sur ce chemin. Voir le contrat et En discuter avec Nora restent. Le raccourci Voir les restitutions n'est pas ajouté.
Le suivi ajoute Demander le bilan à Nora. L'action rattache la tentative au travail existant. Elle n'envoie pas de message et ne lance pas Cursor.
Après un enregistrement, la réponse du tour ajoute l'annonce et le premier paragraphe de la synthèse Nora, borné à 400 caractères. Le corps complet n'est pas recollé.
TravailViewer accepte une ressource bilan. La page projet ne l'ouvre pas encore toute seule : le raccordement de la visionneuse depuis une référence de message n'est pas branché dans page.tsx.

## Contrat visuel

V0.13 n'a pas été modifié. Le wireframe n'a pas été extrait ni rendu dans ce cycle avant l'implémentation. La comparaison visuelle runtime des trois onglets n'a pas été faite.
Capture obtenue : http://127.0.0.1:3100/login, lane DEV, processus 68446. L'écran est la connexion GitHub. Le bouton Pilote A (DEV) de la lane Playwright 3101 n'est pas servi ici. Aucune capture des trois onglets, de la synthèse, de l'état absent ou de l'état restreint.

## Matrice

AC3-01 PARTIAL. Bouton de suivi branché sur le rattachement existant. Pas de parcours navigateur.
AC3-02 PARTIAL. Pas de routeur lexical. Le tour scripté existant crée toujours le bilan. Pas de nouvelle preuve compositeur.
AC3-03 PARTIAL. Activité existante conservée. Pas de nouvelle observation navigateur.
AC3-04 PARTIAL. L'annonce et un extrait de la synthèse suivent l'enregistrement. Pas d'assertion dédiée sur l'extrait.
AC3-05 PARTIAL. Résultats lit la projection propriétaire. Exécution partage le même composant. La visionneuse Travail n'est pas ouverte par la page.
AC3-06 PASS. Identité, faits et sources résolus par consultRealizationBilan, sans dossierFacts injecté. Tests PostgreSQL.
AC3-07 PARTIAL. Trois onglets dans le composant. Ancien composant conservé si la route de lecture échoue. Pas de comparaison au wireframe.
AC3-08 PARTIAL. Synthèse et quatre sections séparées dans le composant. Pas de rendu navigateur.
AC3-09 PASS pour les listes du dossier. Une liste inconnue reste unknown.
AC3-10 PASS pour la pièce handoff de la tentative exacte, et pour détenu / consulté / déclaré dans la projection.
AC3-11 PASS. Complément et rectification des tests existants, une ligne, trace conservée.
AC3-12 PARTIAL. Absence et restriction sont des états du composant et de la lecture. Pas de capture.
AC3-13 PASS sur le code : GET sans écriture, demande sans dispatch, discussion sans effet automatique. Pas de nouvelle preuve navigateur.
AC3-14 NOT RUN. Aucune capture runtime des trois onglets.
AC3-15 PASS. 16 tests bilan, 1 test de bail, 18 tests dossier, 2 tests de droits qualification.
AC3-16 PASS. Suivi §47, registre §18, delivery-history, qualification, resultats-et-preuves.
AC3-17 PARTIAL. DEV sert le worktree au SHA 37f83c4ec, port 3100, PID 68446, /login 200. Ce n'est pas une preuve du parcours.
AC3-18 en attente de la publication de ce pack.

## Fake / Real

PostgreSQL isolé pour le gate A. Fournisseur SIM pour le tour scripté déjà couvert. Runner SDK non exercé. Nora LIVE NOT RUN. Navigateur du parcours NOT RUN. DETERMINISTIC PROVEN n'implique pas READY FOR REAL.

## TypeScript, lint, build

tsc : 0 erreur sous src/, 119 diagnostics historiques dans tests/, même nombre qu'au socle. Le différentiel ligne à ligne complet n'a pas été recalculé sur un second worktree.
eslint du composant canonique : 0 erreur après reformulation des apostrophes.
Build isolé du web publié : BUILD_ID V1_wHTgqQfSs7ePaBQXLc. Ce n'est pas le processus next dev.
git diff --check propre sur le candidat.

## Quality DEV

Branche feat/next-realization-bilan.
SHA 37f83c4ec3715b7d886cba02e39382ab2ced3d09, local = distant.
next dev --turbopack -p 3100 -H 127.0.0.1, cwd le web du worktree.
next-server PID 68446. URL http://127.0.0.1:3100. /login 200.
Version 0.0.0-dev. Schéma non migré.
RECETTE PID 43309, port 3200, /login 200, non modifiée.

## Cycle 4

Non ouvert. Il resterait à qualifier en navigateur le parcours complet, le branchement de la visionneuse depuis une référence de message, Nora LIVE et CA07.

## Verdict

Gate A satisfait.
Le parcours est raccordé dans le code, pas démontré dans le navigateur.
AC3-14 NOT RUN. Plusieurs critères d'intégration sont PARTIAL.

NOT READY

Cycle 3 non reçu. Cycle 4 NOT OPENED. N07 IN PROGRESS. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Diff intégral depuis d73a2c5e

Lignes de contexte réduites à vide pour le contrôle d'espaces : 16

```diff
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md b/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
index bd7e3a098..8c9a4d529 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Spécification fonctionnelle R2

+> As-built DEV 13/12/2026 : Résultats lit le bilan canonique en trois onglets. Une source Git, un document ou un contrat consulté reste soumis à son droit courant. Voir le suivi §47.
+>
 > As-built DEV 13/12/2026 : l'écriture du bilan relit l'admission du tour. Un effet enregistré reste identifiable si son texte devient inaccessible. Une source complémentaire perdue protège le texte qui en dépend sans effacer le bilan. La lecture des livrables part des faits détenus. Voir le suivi §46.
 >
 > As-built DEV 13/12/2026 : un bilan Nora unique par tentative est enregistré sans qualification Studio préalable. Il se complète et se rectifie. Le texte courant est le texte corrigé. La trace antérieure reste. Voir le suivi du macro-lot.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index 476ca1ed8..1d5a869df 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -193,6 +193,10 @@ Le GO de construction du cycle 1 ne ferme aucune réserve du §12. La lecture d'

 La régularisation du même cycle relie l'extension à une limite de lecture constatée, fait tenir les métadonnées dans la page, et débite les index. Elle ne ferme pas les réserves ci-dessus.

+## 18. Cycle 3 N07 — parcours du bilan — 13/12/2026
+
+Le bail de restitution échouait parce que l'état planté conservait `restitutionCompletedAt` d'une tentative déjà close. La fixture retire ce marqueur pour un état intermédiaire réel. Le runtime ne rouvre pas une restitution close. Les droits dérivés couvrent Git, les documents du projet et le contrat exact, en plus des autres réalisations. CA07 / S6 reste LIVE NOT RUN.
+
 ## 17. Cycle 2 N07 — finalisation ciblée — 13/12/2026

 La revue de `bcd5b286` laissait quatre écarts. L'admission transmise par l'appelant n'était pas relue. Une restriction de contenu était rendue comme une absence d'effet. Les sources d'un complément ou d'une rectification n'étaient pas ajoutées, et leurs droits n'étaient pas réévalués. Les projections attendaient encore des faits fournis par l'appelant. Ces quatre points sont repris sur les services existants. CA07 / S6 reste LIVE NOT RUN. Le cycle 3 n'est pas ouvert.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index d9ec9a022..b04198f35 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -919,6 +919,10 @@ As-built de ce cycle : une conversation ordinaire peut lire une réalisation per

 Régularisation du même cycle, sans nouveau chantier : l'extension n'est accordée que sur une limite de lecture constatée, le solde à zéro, l'offset réel et l'empreinte. La page réduit le texte pour garder les métadonnées. Les index débitent le budget. Le journal de sources distingue une tentative listée d'un résultat lu. Les spécialistes ne reçoivent pas ces lecteurs. La limite de huit pages reste un garde-fou transitoire, pas une politique de plafond.

+## 47. N07 cycle 3 — parcours du bilan — 13/12/2026
+
+Morris reçoit le socle du cycle 2 avec réserves et autorise le cycle 3. Gate A : les familles Git, document et contrat sont relues par leurs contrôles existants ; une admission déjà établie n'est plus remplacée ; le bail échouait parce que la tentative dispatchée restait marquée close. Le parcours nominal lit `consultRealizationBilan` et présente Analyse Nora, Livrables & vérifications, Sources & preuves. Le suivi peut rattacher la tentative à Travail sans produire le bilan à la place de Nora. Cycle 4 non ouvert.
+
 ## 46. N07 cycle 2 — finalisation ciblée — 13/12/2026

 Quatre écarts de la revue sur `bcd5b286` sont repris sans rouvrir le cycle. L'admission durable est relue dans la transaction d'écriture. La reprise distingue un effet enregistré d'un texte inaccessible. La provenance des trois opérations est conservée, et un droit retiré sur une source complémentaire protège le texte qui en dépend. `consultRealizationBilan` compose l'identité, l'analyse enregistrée et les faits du dossier détenu. Le parcours visuel reste au cycle 3. Réception non prononcée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 0fca2dbab..b6b9249fb 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 13/12/2026 — N07 cycle 3, parcours du bilan
+
+Le socle du cycle 2 est reçu avec réserves. La lecture du bilan protège les sources Git, documents et contrats réellement consultés, y compris à travers un bilan antérieur. Le bail expiré redevient prenable parce que la fixture ne réouvre plus une restitution déjà close. Le Pilote consulte le même bilan depuis Résultats, avec trois onglets, et peut demander à Nora de l'établir depuis le suivi sans lancer Cursor. Version `0.0.0-dev`. NO RELEASE. Réception du cycle 3 non prononcée. Cycle 4 non ouvert.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 cycle 2, finalisation ciblée

 L'écriture relit l'admission stockée sur le tour. Une admission absente, divergente ou hors périmètre ne produit pas de bilan. Un effet déjà enregistré reste identifiable lorsque son texte est retiré. Les sources consultées suivent la création, le complément et la rectification. Une source complémentaire devenue inaccessible retire le texte dérivé sans effacer la ligne. La lecture du bilan et de ses livrables part du Pilote, du projet et de la tentative. Version `0.0.0-dev`. NO RELEASE. Réception non prononcée. Cycle 3 non ouvert.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 1dd9b8085..d8695acda 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## ÉTAT COURANT — 13/12/2026 — N07 cycle 3, parcours du bilan, non reçu
+
+Gate A exercé sur PostgreSQL isolé : droits Git, document et contrat, admission non substituable, bail de restitution. Le parcours nominal lit le bilan canonique. Nora LIVE et la qualification visuelle complète du runtime restent à distinguer de ces preuves. Réception non prononcée. Cycle 4 non ouvert.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 cycle 2, finalisation ciblée, non reçu

 Les oracles PostgreSQL du bilan couvrent l'admission relue, la reprise d'un effet dont le texte est retiré, une source complémentaire devenue inaccessible, et la composition des livrables depuis le dossier détenu. Nora LIVE, le navigateur et CA07 restent NOT RUN. Réception non prononcée. Cycle 3 non ouvert.
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/bilan/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/bilan/route.ts
new file mode 100644
index 000000000..f717cadfc
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/bilan/route.ts
@@ -0,0 +1,24 @@
+import { NextResponse } from "next/server";
+import { consultRealizationBilan } from "@/domains/proofs/realization-bilan";
+import { requireStudioSession } from "@/domains/identity/session";
+import { studioErrorResponse } from "@/lib/http-errors";
+
+/** Read the canonical bilan and its owner projection. Opening this route does not write. */
+export async function GET(
+  _req: Request,
+  ctx: { params: Promise<{ projectId: string; attemptId: string }> },
+) {
+  try {
+    const session = await requireStudioSession();
+    const { projectId, attemptId } = await ctx.params;
+    const reading = await consultRealizationBilan({
+      pilotId: session.pilotId,
+      projectId,
+      attemptId,
+    });
+    return NextResponse.json({ reading });
+  } catch (error) {
+    const mapped = studioErrorResponse(error);
+    return NextResponse.json(mapped.body, { status: mapped.status });
+  }
+}
diff --git a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
new file mode 100644
index 000000000..f25444344
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
@@ -0,0 +1,155 @@
+"use client";
+
+import { useState } from "react";
+import { SafeMarkdown } from "@/components/SafeMarkdown";
+
+export const CANONICAL_BILAN_TABS = {
+  analyse: "Analyse Nora",
+  livrables: "Livrables & vérifications",
+  sources: "Sources & preuves",
+} as const;
+
+export type CanonicalBilanTab = keyof typeof CANONICAL_BILAN_TABS;
+
+type FactList = { state: "listed" | "empty" | "unknown" | "not_applicable"; items: string[] };
+
+export type CanonicalBilanReadingData = {
+  found: boolean;
+  restricted: boolean;
+  reason?: string | null;
+  identity: {
+    attemptId: string;
+    interventionTitle?: string | null;
+    contractTitle?: string | null;
+    contractKey?: string | null;
+    contractVersion?: number | null;
+    status?: string | null;
+  };
+  analysis?: {
+    synthesis: string;
+    analysis: string;
+    gaps: string;
+    impact: string;
+    recommendation: string;
+    complements: Array<{ id: string; at: string; title: string; content: string }>;
+    rectificationCount: number;
+  } | null;
+  deliverables: {
+    filesCreated: FactList;
+    filesModified: FactList;
+    filesDeleted: FactList;
+    filesMoved: FactList;
+    testsDeclared: FactList;
+    testsCaptured: FactList;
+    facts: Array<{ reference: string; source: string; observation: string; proofLevel: string; limit: string | null }>;
+  };
+  sources: {
+    sdkAvailable: boolean;
+    handoffDetained: boolean;
+    handoffConsulted: boolean;
+    consulted: Array<{ ref: string; coverage: string; versionOrSha?: string | null }> | null;
+    declaredByNora: Array<{ label: string; origin: string }> | null;
+    provenanceLimit: string | null;
+  };
+};
+
+function listCaption(list: FactList | undefined, emptyLabel: string): string {
+  if (!list || list.state === "unknown") return "Non établi";
+  if (list.state === "not_applicable") return "Non applicable";
+  if (list.state === "empty" || list.items.length === 0) return emptyLabel;
+  return list.items.join(", ");
+}
+
+export function CanonicalBilanReading(props: {
+  reading: CanonicalBilanReadingData;
+  onDiscuss?: () => void;
+  onOpenContract?: () => void;
+}) {
+  const [tab, setTab] = useState<CanonicalBilanTab>("analyse");
+  const reading = props.reading;
+  const analysis = reading.restricted ? null : reading.analysis;
+  return (
+    <div className="fig-realization-bilan" data-testid="canonical-bilan" data-restricted={reading.restricted ? "true" : "false"} data-found={reading.found ? "true" : "false"}>
+      <header className="fig-bilan-head">
+        <p className="fig-cv-kicker">
+          {[reading.identity.interventionTitle, reading.identity.contractKey && reading.identity.contractVersion != null ? `${reading.identity.contractKey} · version ${reading.identity.contractVersion}` : reading.identity.contractKey, reading.identity.status].filter(Boolean).join("  /  ")}
+        </p>
+        <h2 className="fig-bilan-title">{reading.identity.contractTitle || "Bilan de la réalisation"}</h2>
+        <div className="fig-bilan-nora-actions">
+          {props.onOpenContract ? (
+            <button type="button" className="fig-cv-link" data-testid="canonical-open-contract" onClick={props.onOpenContract}>Voir le contrat</button>
+          ) : null}
+          {props.onDiscuss ? (
+            <button type="button" className="fig-cv-link" data-testid="canonical-discuss" onClick={props.onDiscuss}>En discuter avec Nora</button>
+          ) : null}
+        </div>
+      </header>
+      <nav className="fig-bilan-tabs" data-testid="canonical-bilan-tabs">
+        {(Object.keys(CANONICAL_BILAN_TABS) as CanonicalBilanTab[]).map((key) => (
+          <button key={key} type="button" className={tab === key ? "fig-bilan-tab is-active" : "fig-bilan-tab"} data-testid={`canonical-tab-${key}`} onClick={() => setTab(key)}>
+            {CANONICAL_BILAN_TABS[key]}
+          </button>
+        ))}
+      </nav>
+      {tab === "analyse" ? (
+        <div data-testid="canonical-analyse">
+          {!reading.found ? <p data-testid="canonical-absent">Aucun bilan enregistré pour cette réalisation.</p> : null}
+          {reading.found && reading.restricted ? <p data-testid="canonical-restricted">Le bilan est enregistré. Son texte reste inaccessible.</p> : null}
+          {analysis ? (
+            <>
+              <p className="fig-bilan-nora-body" data-testid="canonical-synthesis">{analysis.synthesis}</p>
+              <hr />
+              <section data-testid="canonical-section-analysis"><h3>Analyse détaillée</h3><SafeMarkdown content={analysis.analysis} /></section>
+              <hr />
+              <section data-testid="canonical-section-gaps"><h3>Écarts, réserves et limites</h3><SafeMarkdown content={analysis.gaps} /></section>
+              <hr />
+              <section data-testid="canonical-section-impact"><h3>Impact sur le projet</h3><SafeMarkdown content={analysis.impact} /></section>
+              <hr />
+              <section data-testid="canonical-section-recommendation"><h3>Recommandation</h3><SafeMarkdown content={analysis.recommendation} /></section>
+              {analysis.complements.length > 0 ? (
+                <section data-testid="canonical-complements">
+                  <h3>Compléments au bilan</h3>
+                  {analysis.complements.map((item) => (
+                    <article key={item.id}>
+                      <p>{item.at}</p>
+                      <h4>{item.title}</h4>
+                      <SafeMarkdown content={item.content} />
+                    </article>
+                  ))}
+                </section>
+              ) : null}
+            </>
+          ) : null}
+        </div>
+      ) : null}
+      {tab === "livrables" ? (
+        <div data-testid="canonical-livrables">
+          <p>Créés : {listCaption(reading.deliverables.filesCreated, "Aucun fichier créé établi")}</p>
+          <p>Modifiés : {listCaption(reading.deliverables.filesModified, "Aucun fichier modifié établi")}</p>
+          <p>Supprimés : {listCaption(reading.deliverables.filesDeleted, "Aucun fichier supprimé établi")}</p>
+          <p>Déplacés : {listCaption(reading.deliverables.filesMoved, "Aucun déplacement établi")}</p>
+          <p>Tests déclarés : {listCaption(reading.deliverables.testsDeclared, "Aucun test déclaré")}</p>
+          <p>Tests capturés : {listCaption(reading.deliverables.testsCaptured, "Aucun test capturé")}</p>
+          <ul>
+            {reading.deliverables.facts.map((fact) => (
+              <li key={`${fact.reference}-${fact.observation}`}>{fact.reference} · {fact.observation} · {fact.proofLevel}{fact.limit ? ` · ${fact.limit}` : ""}</li>
+            ))}
+          </ul>
+        </div>
+      ) : null}
+      {tab === "sources" ? (
+        <div data-testid="canonical-sources">
+          <p>Rapport SDK : {reading.sources.sdkAvailable ? "disponible" : "non établi"}</p>
+          <p>Review Handoff : {reading.sources.handoffDetained ? "détenu" : "non détenu"}{reading.sources.handoffConsulted ? " · consulté" : " · non consulté"}</p>
+          <p>{reading.sources.provenanceLimit === "CONSULTED_SOURCES_NOT_RECORDED" ? "La provenance consultée de ce bilan n'est pas établie." : "Provenance enregistrée."}</p>
+          {(reading.sources.declaredByNora ?? []).map((item) => (
+            <p key={item.label}>Déclaration : {item.label} · {item.origin}</p>
+          ))}
+          {reading.restricted ? null : (reading.sources.consulted ?? []).map((item) => (
+            <p key={`${item.ref}-${item.versionOrSha ?? ""}`}>Consulté · {item.coverage}{item.versionOrSha ? ` · ${item.versionOrSha}` : ""}</p>
+          ))}
+        </div>
+      ) : null}
+    </div>
+  );
+}
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 9ea21728e..64f4c35f2 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -31,6 +31,7 @@ import {
   preEffectResumeOpen,
   resumablePreparedAttempt,
 } from "./realization-presentation";
+import { CanonicalBilanReading, type CanonicalBilanReadingData } from "./CanonicalBilanReading";
 import {
   RealizationBilan,
   type RealizationAnalysisView,
@@ -501,6 +502,7 @@ export function CursorRealizationSurface(props: {
     }>;
     heldHandoff?: string | null;
   } | null>(props.referencePreview?.bilan ?? null);
+  const [canonicalReading, setCanonicalReading] = useState<CanonicalBilanReadingData | null>(null);
   const [bilanTab, setBilanTab] = useState<BilanTab>(props.referencePreview?.tab ?? "synthese");
   const [status, setStatus] = useState("");
   const [statusExact, setStatusExact] = useState("");
@@ -922,6 +924,19 @@ export function CursorRealizationSurface(props: {
     setSelectedAttempt(attempt);
     setBusy(true);
     try {
+      const bilanRead = await fetch(
+        `/api/projects/${props.projectId}/realization/attempts/${attempt.attemptId}/bilan`,
+      );
+      if (bilanRead.ok) {
+        const body = (await bilanRead.json()) as { reading?: CanonicalBilanReadingData };
+        if (body.reading) {
+          setCanonicalReading(body.reading);
+          setBilan(null);
+          setStatus(body.reading.found ? "" : "Aucun bilan n'est enregistré pour cette réalisation.");
+          return;
+        }
+      }
+      setCanonicalReading(null);
       const handoffRes = await fetch(
         `/api/projects/${props.projectId}/realization/attempts/${attempt.attemptId}/handoff`,
       );
@@ -1457,6 +1472,18 @@ export function CursorRealizationSurface(props: {
               `/projects/${props.projectId}?surface=publication&attempt=${followedAttempt.attemptId}`,
             );
           }}
+          onAskNora={() => {
+            props.onDiscussWithNora?.({
+              attemptId: followedAttempt.attemptId,
+              contractId: followedAttempt.plan.contractId,
+              handoffId: null,
+              dossierVersion: null,
+              verdictD8: followedAttempt.live.terminalStatus ?? followedAttempt.status,
+              noraKind: null,
+              fingerprint: followedAttempt.fingerprint,
+              pieces: null,
+            });
+          }}
         />
       </div>
     );
@@ -2371,7 +2398,31 @@ export function CursorRealizationSurface(props: {
             </p>
           </section>
           <div className="fig-results-dossier" data-testid="results-dossier">
-            {bilan && selectedAttempt ? (
+            {canonicalReading && selectedAttempt ? (
+              <CanonicalBilanReading
+                reading={canonicalReading}
+                onOpenContract={() => {
+                  const c = contracts.find((item) => item.id === selectedAttempt.plan.contractId);
+                  if (c) {
+                    setSelectedContract(c);
+                    setCanonicalReading(null);
+                  }
+                }}
+                onDiscuss={() => {
+                  props.onDiscussWithNora?.({
+                    attemptId: selectedAttempt.attemptId,
+                    contractId: selectedAttempt.plan.contractId,
+                    handoffId: null,
+                    dossierVersion: null,
+                    verdictD8: null,
+                    noraKind: null,
+                    fingerprint: canonicalReading.identity.contractKey ?? selectedAttempt.fingerprint,
+                    pieces: null,
+                  });
+                }}
+              />
+            ) : null}
+            {bilan && selectedAttempt && !canonicalReading ? (
               <RealizationBilan
                 attemptId={selectedAttempt.attemptId}
                 verdict={bilan.verdict}
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index 667f3f851..0eb4f8fd6 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -81,6 +81,7 @@ type Props = {
   onWork: () => void;
   onRegistry: () => void;
   onResults: () => void;
+  onAskNora?: () => void;
 };

 function accessLabel(item: FollowupRestitution): string {
@@ -323,6 +324,9 @@ export function RealizationFollowup(props: Props) {
               {view.kind === "finished_available" || view.kind === "finished_partial" || view.kind === "stopped" || view.kind === "failed" ? (
                 <button type="button" className="fig-followup-button" data-testid="followup-bilan" onClick={props.onResults}>Consulter le bilan</button>
               ) : null}
+              {props.onAskNora && (view.kind === "finished_available" || view.kind === "finished_partial" || view.kind === "stopped" || view.kind === "failed") ? (
+                <button type="button" className="fig-followup-button" data-testid="followup-ask-bilan" onClick={props.onAskNora}>Demander le bilan à Nora</button>
+              ) : null}
             </div>
             <button type="button" className="fig-followup-quiet" data-testid="followup-back-registry" onClick={props.onRegistry}>Retour au registre</button>
           </div>
diff --git a/projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx
index 2ae1666b4..584d29dcf 100644
--- a/projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx
@@ -37,6 +37,14 @@ export type TravailViewerResource =
       unavailableReason?: string;
       href?: string | null;
     }
+  | {
+      kind: "bilan";
+      title: string;
+      attemptId: string;
+      markdown: string | null;
+      available: boolean;
+      unavailableReason?: string;
+    }
   | {
       /** UAT-18 — public web page must not render as SOURCE GIT. */
       kind: "web";
@@ -66,7 +74,7 @@ export function TravailViewer(props: {
 }) {
   const { resource } = props;
   const title =
-    resource.kind === "document"
+    resource.kind === "document" || resource.kind === "bilan"
       ? resource.title
       : resource.kind === "web"
         ? resource.title || "Source web"
@@ -75,7 +83,9 @@ export function TravailViewer(props: {
     (resource.kind === "git" || resource.kind === "web") &&
     resource.contentKind === "pdf";
   const kicker =
-    resource.kind === "document"
+    resource.kind === "bilan"
+      ? "BILAN  /  LECTURE SEULE"
+      : resource.kind === "document"
       ? "VISIONNEUSE  /  LECTURE SEULE"
       : resource.kind === "web"
         ? isPdf
@@ -258,6 +268,12 @@ export function TravailViewer(props: {
               </p>
             ) : null}
           </div>
+        ) : resource.kind === "bilan" ? (
+          resource.markdown ? (
+            <SafeMarkdown content={resource.markdown} />
+          ) : (
+            <p className="fig-inspector-card-body">{resource.unavailableReason ?? "Bilan sans texte accessible."}</p>
+          )
         ) : resource.kind === "document" ? (
           resource.markdown ? (
             <SafeMarkdown content={resource.markdown} />
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index b59ef0756..dd7651bb6 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -1618,7 +1618,12 @@ export async function postUserMessageAndNora(
     });
     if (reserved.resultJson && reserved.status === "COMPLETE") {
       try {
-        const parsed = JSON.parse(reserved.resultJson) as TurnResult;
+        const parsed = JSON.parse(reserved.resultJson) as TurnResult & {
+          canonicalBilanOperation?: unknown;
+          canonicalBilanOperationStashedAt?: unknown;
+        };
+        delete parsed.canonicalBilanOperation;
+        delete parsed.canonicalBilanOperationStashedAt;
         return presentReplay({
           ...parsed,
           operationId: reserved.operationId,
@@ -2554,8 +2559,12 @@ export async function postUserMessageAndNora(
           reason: "reason" in recorded ? recorded.reason ?? null : null,
         };
         const outcome = bilanOutcomeLine(recorded.result, bilanAdmission.operation);
-        if (outcome && !reply.content.includes(outcome)) {
-          reply = { ...reply, content: `${reply.content.trim()}\n\n${outcome}`.trim() };
+        const excerpt = recorded.result === "created" || recorded.result === "complemented" || recorded.result === "rectified"
+          ? ("bilan" in recorded ? recorded.bilan?.synthesis.trim().split(/\n\n/)[0]?.slice(0, 400) : "") ?? ""
+          : "";
+        const announced = [outcome, excerpt].filter(Boolean).join("\n\n");
+        if (announced && !reply.content.includes(announced)) {
+          reply = { ...reply, content: `${reply.content.trim()}\n\n${announced}`.trim() };
         }
         }
       } catch (bilanErr) {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts b/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
index deb3c83d5..315f7b9ef 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
@@ -772,6 +772,11 @@ export async function stashTurnQualification(args: {
         const prev = JSON.parse(owned.resultJson) as Record<string, unknown>;
         // Never overwrite a terminal payload shape; only enrich while RUNNING.
         merged = { ...prev, ...merged };
+        preserveDurableAdmission(prev, merged);
+        if (prev.canonicalBilanOperation !== undefined) {
+          merged.canonicalBilanOperation = prev.canonicalBilanOperation;
+          merged.canonicalBilanOperationStashedAt = prev.canonicalBilanOperationStashedAt;
+        }
       } catch {
         // Prior JSON unreadable — refuse rather than risk losing prior durable state.
         return { applied: false };
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts b/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
index 0ffc47aa6..719cce5e6 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
@@ -103,6 +103,20 @@ async function gateRead(pilotId: string, projectId: string, repositoryId: string
   return repo;
 }

+/** Local read right for one attached repository. Does not download file content. */
+export async function gitRepositoryReadAuthorized(input: {
+  pilotId: string;
+  projectId: string;
+  repositoryId: string;
+}): Promise<boolean> {
+  try {
+    await gateRead(input.pilotId, input.projectId, input.repositoryId);
+    return true;
+  } catch {
+    return false;
+  }
+}
+
 export async function listProjectGitSources(
   pilotId: string,
   projectId: string,
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
index 518763026..b88e66de3 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
@@ -9,8 +9,12 @@ import { db } from "@/db/client";
 import {
   conversationTurnCommands,
   conversations,
+  documentRevisions,
+  documents,
   effectAttempts,
   messages,
+  preparationProjectLinks,
+  realizationInterventions,
   realizationQualifications,
   technicalContracts,
 } from "@/db/schema";
@@ -350,11 +354,11 @@ function appendConsulted(
 ): RealizationBilan["consulted"] {
   if (current == null && incoming == null) return null;
   const prior = current ?? [];
-  const seen = new Set(prior.map((item) => `${item.operationAnchor ?? ""}|${item.ref}|${item.coverage}`));
+  const seen = new Set(prior.map((item) => `${item.operationAnchor ?? ""}|${item.ref}|${item.coverage}|${item.versionOrSha ?? ""}`));
   const merged = [...prior];
   for (const item of incoming ?? []) {
     const tagged = { ...item, operationAnchor };
-    const key = `${tagged.operationAnchor ?? ""}|${tagged.ref}|${tagged.coverage}`;
+    const key = `${tagged.operationAnchor ?? ""}|${tagged.ref}|${tagged.coverage}|${tagged.versionOrSha ?? ""}`;
     if (seen.has(key)) continue;
     seen.add(key);
     merged.push(tagged);
@@ -367,24 +371,141 @@ function consultedAttemptId(ref: string): string | null {
   return match?.[1] ?? null;
 }

+function isPublicSourceRef(ref: string): boolean {
+  return /^(?:https?:|web:)/i.test(ref.trim());
+}
+
+async function documentSourceAuthorized(
+  pilotId: string,
+  projectId: string,
+  documentId: string,
+  revisionId: string | null,
+): Promise<boolean> {
+  const link = (
+    await db
+      .select({ preparationId: preparationProjectLinks.preparationId })
+      .from(preparationProjectLinks)
+      .where(eq(preparationProjectLinks.projectId, projectId))
+      .limit(1)
+  )[0];
+  const doc = (
+    await db
+      .select({ id: documents.id })
+      .from(documents)
+      .where(and(
+        eq(documents.id, documentId),
+        eq(documents.ownerPilotId, pilotId),
+        sql`(${documents.projectId} = ${projectId} OR ${documents.preparationId} = ${link?.preparationId ?? ""})`,
+      ))
+      .limit(1)
+  )[0];
+  if (!doc) return false;
+  if (!revisionId) return true;
+  const revision = (
+    await db
+      .select({ id: documentRevisions.id })
+      .from(documentRevisions)
+      .where(and(eq(documentRevisions.id, revisionId), eq(documentRevisions.documentId, doc.id)))
+      .limit(1)
+  )[0];
+  return Boolean(revision);
+}
+
+async function contractSourceAuthorized(
+  pilotId: string,
+  projectId: string,
+  contractId: string,
+  version: number | null,
+): Promise<boolean> {
+  const row = (
+    await db
+      .select({ version: technicalContracts.version })
+      .from(technicalContracts)
+      .where(and(
+        eq(technicalContracts.id, contractId),
+        eq(technicalContracts.projectId, projectId),
+        eq(technicalContracts.pilotId, pilotId),
+      ))
+      .limit(1)
+  )[0];
+  if (!row) return false;
+  return version == null || row.version === version;
+}
+
+async function sourceRefRestricted(
+  ref: string,
+  pilotId: string,
+  projectId: string,
+  targetAttemptId: string,
+  visited: Set<string>,
+): Promise<boolean> {
+  const trimmed = ref.trim();
+  if (!trimmed || isPublicSourceRef(trimmed)) return false;
+  const attemptId = consultedAttemptId(trimmed);
+  if (attemptId) {
+    if (attemptId === targetAttemptId) return false;
+    if (visited.has(attemptId)) return false;
+    const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
+    const access = await resolveStudioRestitutionAccess({ pilotId, projectId, attemptId });
+    const sdkPiece = /:(?:sdk)(?:$|[:@])/.test(trimmed);
+    if (sdkPiece ? !access.sdkAuthorized : !access.contentAuthorized) return true;
+    const other = (
+      await db
+        .select({ markdown: realizationQualifications.noraAnalysisMarkdown })
+        .from(realizationQualifications)
+        .where(and(
+          eq(realizationQualifications.attemptId, attemptId),
+          eq(realizationQualifications.projectId, projectId),
+          eq(realizationQualifications.pilotId, pilotId),
+        ))
+        .limit(1)
+    )[0];
+    const nested = other ? parseBilan(other.markdown) : null;
+    if (nested && await derivedSourcesRestricted(nested, pilotId, projectId, attemptId, visited)) return true;
+    return false;
+  }
+  const git = /^git-(?:file|pdf|pr|pr-files|commit|repo):([^:@]+)/.exec(trimmed);
+  if (git?.[1]) {
+    const { gitRepositoryReadAuthorized } = await import("@/domains/integrations/resource-service");
+    return !(await gitRepositoryReadAuthorized({ pilotId, projectId, repositoryId: git[1] }));
+  }
+  const document = /^document:([^/]+)/.exec(trimmed);
+  if (document?.[1]) {
+    const revision = /\/revision:([^@]+)/.exec(trimmed);
+    return !(await documentSourceAuthorized(pilotId, projectId, document[1], revision?.[1] ?? null));
+  }
+  const contract = /^(?:contract|technical-contract):([^@]+)(?:@(\d+))?$/.exec(trimmed);
+  if (contract?.[1]) {
+    const version = contract[2] ? Number(contract[2]) : null;
+    return !(await contractSourceAuthorized(pilotId, projectId, contract[1], version));
+  }
+  return true;
+}
+
 async function derivedSourcesRestricted(
   bilan: RealizationBilan,
   pilotId: string,
   projectId: string,
   targetAttemptId: string,
+  visited: Set<string> = new Set(),
 ): Promise<boolean> {
   if (bilan.consulted == null) return false;
-  const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
+  if (visited.has(targetAttemptId)) return false;
+  visited.add(targetAttemptId);
   for (const source of bilan.consulted) {
     if (source.coverage !== "CONSULTED" && source.coverage !== "PARTIAL") continue;
-    const attemptId = consultedAttemptId(source.ref);
-    if (!attemptId || attemptId === targetAttemptId) continue;
-    const access = await resolveStudioRestitutionAccess({ pilotId, projectId, attemptId });
-    if (!access.contentAuthorized) return true;
+    if (await sourceRefRestricted(source.ref, pilotId, projectId, targetAttemptId, visited)) return true;
   }
   return false;
 }

+export function handoffPieceConsulted(bilan: RealizationBilan | null, attemptId: string): boolean {
+  return Boolean(bilan?.consulted?.some((item) => {
+    if (item.coverage !== "CONSULTED" && item.coverage !== "PARTIAL") return false;
+    return item.ref === `realization:${attemptId}:handoff` || item.ref.startsWith(`realization:${attemptId}:handoff@`);
+  }));
+}
+
 export function fingerprintBilanAdmission(input: {
   attemptId: string;
   operation: BilanWrite["operation"];
@@ -700,6 +821,33 @@ export async function consultRealizationBilan(input: { pilotId: string; projectI
         live: live as never,
       })
     : null;
+  const contractRow = plan.contractId
+    ? (
+        await db
+          .select({
+            title: technicalContracts.title,
+            contractKey: technicalContracts.contractKey,
+            version: technicalContracts.version,
+            interventionId: technicalContracts.interventionId,
+          })
+          .from(technicalContracts)
+          .where(and(
+            eq(technicalContracts.id, plan.contractId),
+            eq(technicalContracts.projectId, input.projectId),
+            eq(technicalContracts.pilotId, input.pilotId),
+          ))
+          .limit(1)
+      )[0]
+    : null;
+  const intervention = contractRow?.interventionId
+    ? (
+        await db
+          .select({ title: realizationInterventions.title })
+          .from(realizationInterventions)
+          .where(eq(realizationInterventions.id, contractRow.interventionId))
+          .limit(1)
+      )[0]
+    : null;
   const bilan = read.found && !read.restricted && "bilan" in read ? read.bilan : null;
   const surfaces = bilan
     ? projectBilanSurfaces({
@@ -714,8 +862,11 @@ export async function consultRealizationBilan(input: { pilotId: string; projectI
     studioVerdict: read.found ? read.studioVerdict : null,
     identity: {
       attemptId: input.attemptId,
+      interventionTitle: intervention?.title ?? null,
+      contractTitle: contractRow?.title ?? null,
+      contractKey: contractRow?.contractKey ?? null,
       contractId: plan.contractId ?? null,
-      contractVersion: plan.contractVersion ?? null,
+      contractVersion: contractRow?.version ?? plan.contractVersion ?? null,
       contractFingerprint: plan.contractFingerprint ?? null,
       status: attempt?.status ?? null,
       bilanFingerprint: bilan?.contentFingerprint ?? (read.found ? read.contentFingerprint : null),
@@ -724,16 +875,19 @@ export async function consultRealizationBilan(input: { pilotId: string; projectI
     deliverables: dossier
       ? {
           filesCreated: dossier.filesCreated,
+          filesModified: dossier.filesModified,
+          filesDeleted: dossier.filesDeleted,
+          filesMoved: dossier.filesMoved,
           filesObserved: dossier.filesObserved,
           testsDeclared: dossier.testsDeclared,
           testsCaptured: dossier.testsCaptured,
           facts: dossier.facts,
         }
-      : { filesCreated: { state: "unknown" as const, items: [] }, filesObserved: { state: "unknown" as const, items: [] }, testsDeclared: { state: "unknown" as const, items: [] }, testsCaptured: { state: "unknown" as const, items: [] }, facts: [] },
+      : { filesCreated: { state: "unknown" as const, items: [] }, filesModified: { state: "unknown" as const, items: [] }, filesDeleted: { state: "unknown" as const, items: [] }, filesMoved: { state: "unknown" as const, items: [] }, filesObserved: { state: "unknown" as const, items: [] }, testsDeclared: { state: "unknown" as const, items: [] }, testsCaptured: { state: "unknown" as const, items: [] }, facts: [] },
     sources: {
       sdkAvailable: access.sdkAuthorized,
       handoffDetained: Boolean(access.handoff) && access.contentAuthorized,
-      handoffConsulted: Boolean(bilan?.consulted?.some((item) => item.ref.includes(":handoff") && (item.coverage === "CONSULTED" || item.coverage === "PARTIAL"))),
+      handoffConsulted: handoffPieceConsulted(bilan, input.attemptId),
       consulted: bilan?.consulted ?? null,
       declaredByNora: bilan?.references ?? null,
       provenanceLimit: bilan && bilan.consulted == null ? "CONSULTED_SOURCES_NOT_RECORDED" : null,
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c24-fencing-lease.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c24-fencing-lease.pg.test.ts
index 54122ecdf..b75d7c35a 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c24-fencing-lease.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c24-fencing-lease.pg.test.ts
@@ -120,6 +120,7 @@ describe("C24 restitution lease fencing", () => {
     // Plant owner A mid-pipeline with a still-valid lease, then expire.
     const planted = {
       ...base,
+      restitutionCompletedAt: null,
       restitutionPipelineStatus: "COLLECTING",
       restitutionOwnerToken: ownerA,
       restitutionVersion: versionA,
diff --git a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
index 2e770334c..85b50dacf 100644
--- a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
@@ -6,9 +6,13 @@ import { eq } from "drizzle-orm";
 import { afterEach, describe, expect, it } from "vitest";
 import { db } from "@/db/client";
 import {
+  authorizedRepositories,
   conversationTurnCommands,
   conversations,
+  documents,
   effectAttempts,
+  integrationAuthorizations,
+  projectGitLinks,
   realizationHandoffs,
   pilots,
   preparations,
@@ -37,7 +41,7 @@ import { registerScriptedRealizationBilan, clearScriptedRealizationBilans, readR
 import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
 import { createProjectCommand } from "@/domains/preparation/create-project";
 import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
-import { turnFingerprint, turnRaceHooks, type TurnOwnershipFence } from "@/domains/conversation/turn-command";
+import { stashTurnQualification, turnFingerprint, turnRaceHooks, type TurnOwnershipFence } from "@/domains/conversation/turn-command";
 import { newId } from "@/lib/ids";

 async function seed(status: "COMPLETED" | "PREPARED" | "FAILED" = "COMPLETED") {
@@ -843,6 +847,192 @@ describe("canonical realization bilan", () => {
     expect(withoutManifest.identity.attemptId).toBe(plain.attemptId);
   });

+  it("protects git, document and contract sources and keeps an established admission", async () => {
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
+      name: "widget",
+      fullName: `studio/widget-${repositoryId.slice(-6)}`,
+      status: "ACTIVE",
+    });
+    await db.insert(projectGitLinks).values({
+      id: newId("glink"),
+      projectId: world.projectId,
+      pilotId: world.pilotId,
+      repositoryId,
+      status: "ATTACHED",
+    });
+    const documentId = newId("doc");
+    await db.insert(documents).values({
+      id: documentId,
+      preparationId: world.preparationId,
+      projectId: world.projectId,
+      ownerPilotId: world.pilotId,
+      title: "Note de cadrage",
+    });
+    const fence = await fenceFor(world);
+    const created = await recordBilan({
+      ...world,
+      write: { operation: "create", ...body },
+      consulted: [
+        { ref: `git-file:${repositoryId}:src/widget.ts@main`, kind: "GIT", coverage: "CONSULTED", versionOrSha: "main" },
+        { ref: `document:${documentId}`, kind: "D4", coverage: "CONSULTED", versionOrSha: null },
+        { ref: `contract:${world.contractId}`, kind: "OTHER", coverage: "PARTIAL", versionOrSha: "1" },
+      ],
+      turnFence: fence,
+    });
+    expect(created.result).toBe("created");
+    const open = await readRealizationBilan(world);
+    expect(open.found && !open.restricted).toBe(true);
+    await db.update(projectGitLinks).set({ status: "DETACHED" }).where(eq(projectGitLinks.repositoryId, repositoryId));
+    const closed = await readRealizationBilan(world);
+    expect(closed.found && closed.restricted).toBe(true);
+    if (closed.found) expect("bilan" in closed).toBe(false);
+    await db.insert(realizationHandoffs).values({
+      id: newId("rho"),
+      attemptId: world.attemptId,
+      projectId: world.projectId,
+      pilotId: world.pilotId,
+      contractId: world.contractId,
+      contractVersion: 1,
+      contractFingerprint: "c".repeat(64),
+      status: "RECEIVED",
+      reportMarkdown: "Pièce cible indépendante.",
+      manifestJson: JSON.stringify({ filesCreated: ["src/kept.ts"] }),
+      integrityHash: "hash-kept-git",
+    });
+    const view = await consultRealizationBilan(world);
+    expect(view.analysis).toBeNull();
+    expect(view.deliverables.filesCreated.items).toContain("src/kept.ts");
+    await db.update(projectGitLinks).set({ status: "ATTACHED" }).where(eq(projectGitLinks.repositoryId, repositoryId));
+    const restored = await readRealizationBilan(world);
+    expect(restored.found && !restored.restricted).toBe(true);
+    const otherPilot = newId("pilot");
+    await db.insert(pilots).values({ id: otherPilot, displayName: "Autre", githubUserId: `gh-${otherPilot}` });
+    await db.update(documents).set({ ownerPilotId: otherPilot }).where(eq(documents.id, documentId));
+    const documentClosed = await readRealizationBilan(world);
+    expect(documentClosed.found && documentClosed.restricted).toBe(true);
+    await db.update(documents).set({ ownerPilotId: world.pilotId }).where(eq(documents.id, documentId));
+    const documentOpen = await readRealizationBilan(world);
+    expect(documentOpen.found && !documentOpen.restricted).toBe(true);
+    const nestedAttemptId = newId("efx");
+    await db.insert(effectAttempts).values({
+      id: nestedAttemptId,
+      pilotId: world.pilotId,
+      projectId: world.projectId,
+      kind: "CURSOR_EXECUTION",
+      status: "COMPLETED",
+      correlationKey: newId("ck"),
+      fingerprint: "n".repeat(16),
+      planJson: JSON.stringify({
+        kind: "CURSOR_EXECUTION",
+        effectProviderMode: "SCRIPTED",
+        contractId: world.contractId,
+        contractVersion: 1,
+        contractFingerprint: "c".repeat(64),
+      }),
+      resultJson: "{}",
+    });
+    const nestedFence = await fenceFor(world);
+    const nested = await recordBilan({
+      ...world,
+      attemptId: nestedAttemptId,
+      write: { operation: "create", ...body, synthesis: "Bilan antérieur." },
+      consulted: [{ ref: `git-file:${repositoryId}:src/secret.ts@main`, kind: "GIT", coverage: "CONSULTED", versionOrSha: "main" }],
+      turnFence: nestedFence,
+    });
+    expect(nested.result).toBe("created");
+    const readerAttemptId = newId("efx");
+    await db.insert(effectAttempts).values({
+      id: readerAttemptId,
+      pilotId: world.pilotId,
+      projectId: world.projectId,
+      kind: "CURSOR_EXECUTION",
+      status: "COMPLETED",
+      correlationKey: newId("ck"),
+      fingerprint: "r".repeat(16),
+      planJson: JSON.stringify({
+        kind: "CURSOR_EXECUTION",
+        effectProviderMode: "SCRIPTED",
+        contractId: world.contractId,
+        contractVersion: 1,
+        contractFingerprint: "c".repeat(64),
+      }),
+      resultJson: "{}",
+    });
+    const readerFence = await fenceFor(world);
+    const reader = await recordBilan({
+      ...world,
+      attemptId: readerAttemptId,
+      write: { operation: "create", ...body, synthesis: "Lecture du bilan antérieur." },
+      consulted: [{ ref: `realization:${nestedAttemptId}:handoff`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: null }],
+      turnFence: readerFence,
+    });
+    expect(reader.result).toBe("created");
+    const readerOpen = await readRealizationBilan({ ...world, attemptId: readerAttemptId });
+    expect(readerOpen.found && !readerOpen.restricted).toBe(true);
+    await db.update(projectGitLinks).set({ status: "DETACHED" }).where(eq(projectGitLinks.repositoryId, repositoryId));
+    const readerClosed = await readRealizationBilan({ ...world, attemptId: readerAttemptId });
+    expect(readerClosed.found && readerClosed.restricted).toBe(true);
+    await db.update(projectGitLinks).set({ status: "ATTACHED" }).where(eq(projectGitLinks.repositoryId, repositoryId));
+    const stranger = await readRealizationBilan({ ...world, pilotId: otherPilot });
+    expect(stranger.found).toBe(false);
+    const complementFence = await fenceFor(world);
+    const complemented = await recordBilan({
+      ...world,
+      write: { operation: "complement", title: "Source", content: "Document relu." },
+      consulted: [{ ref: `git-file:${repositoryId}:src/widget.ts@main`, kind: "GIT", coverage: "CONSULTED", versionOrSha: "abc123" }],
+      turnFence: complementFence,
+    });
+    expect(complemented.result).toBe("complemented");
+    if (complemented.result !== "complemented") return;
+    expect(complemented.bilan.consulted?.filter((item) => item.ref.includes("widget.ts"))).toHaveLength(2);
+    const rectifyFence = await fenceFor(world);
+    const rectified = await recordBilan({
+      ...world,
+      write: {
+        operation: "rectify",
+        ...body,
+        recommendation: "Autre lecture.",
+        expectedStateFingerprint: complemented.bilan.stateFingerprint,
+      },
+      consulted: [{ ref: `contract:${world.contractId}@1`, kind: "OTHER", coverage: "CONSULTED", versionOrSha: "1" }],
+      turnFence: rectifyFence,
+    });
+    expect(rectified.result).toBe("rectified");
+    if (rectified.result === "rectified") {
+      expect(rectified.bilan.consulted?.some((item) => item.ref === `contract:${world.contractId}@1`)).toBe(true);
+    }
+    const substitute = await stashTurnQualification({
+      commandId: fence.commandId,
+      ownerToken: fence.ownerToken,
+      qualificationJson: JSON.stringify({ status: "QUALIFIED" }),
+      canonicalBilanOperation: {
+        commandId: fence.commandId,
+        fingerprint: "f".repeat(64),
+        attemptId: world.attemptId,
+        operation: "rectify",
+        write: { operation: "rectify" },
+      },
+    });
+    expect(substitute.applied).toBe(true);
+    const stored = (await db.select().from(conversationTurnCommands).where(eq(conversationTurnCommands.id, fence.commandId)))[0];
+    const admission = JSON.parse(stored?.resultJson || "{}") as { canonicalBilanOperation?: { operation?: string } };
+    expect(admission.canonicalBilanOperation?.operation).toBe("create");
+  });
+
   it("records a reference-only rectification and keeps consulted sources on a complement", async () => {
     const world = await seed();
     const fence = await fenceFor(world);
```
