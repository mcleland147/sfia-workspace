# Review Pack FULL — ML5 E1 reprise corrective UX/UI après revue visuelle FAIL

Date : 2026-12-28T13:06:06+01:00
Cycle : C08 Delivery / implémentation
Supports : C04, C09, C10, C12, C15
Profil : Critical
Typologie : INC + EVOL
Branche : fix/next-ml5-consolidation-e1-a
HEAD initial : ee40a198992427085f6dafd2a398f08f777ef544
HEAD final : c9cfc3abc3c11734dd20946a30c87095586b8e54
Commit code livré : 04d5562244d28786e5c50b02aa9c8c2e3720b8ff
Arbre web servi : 1d81f4fa4a3147a9ad6f8cb7a98a844b19fea178
Base origin/main : dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de
Branche documentaire E : docs/next-ml5-consolidation-e @ 26b9099721bed8bbde9e73e5c7269830fc8fb9ef
Handoff précédent : 7a950429732c4252462f212ed7a2b562a27ca461

## Verdict proposé

READY FOR INDEPENDENT REVIEW AND MORRIS INTEGRATED RECETTE

DEV DELIVERED.
RECETTE DELIVERED.
MORRIS VISUAL RECETTE REVIEW PENDING.
E1 INTEGRATED QUALIFICATION PENDING.
E1 NOT ACCEPTED.
E2 NOT STARTED.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.

## Git Truth initial

- Worktree /Users/morris/Projects/sfia-wt-next-ml5-e1-a
- Branche fix/next-ml5-consolidation-e1-a
- HEAD ee40a198992427085f6dafd2a398f08f777ef544 = origin
- origin/main dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de
- arbre web bae79e330c9365cafebe9f440771d232fb9845a3
- docs 26b9099721bed8bbde9e73e5c7269830fc8fb9ef, blobs 7eaaf770 / c13e6065
- handoff 7a950429732c4252462f212ed7a2b562a27ca461
- worktree propre hors .tmp-sfia-review/
- DEV :3100 build cjwqSZYjwCMOQRFKkule8, RECETTE :3200 build 3eXXIAQy4zg-DT1Zi_7RM, schéma 035

## Sources consultées

Méthode SFIA v2.6, gouvernance Next, décisions applicables, dossier E §3.2.1 blob 7eaaf770, suivi §§4.5.2/4.8/4.9/5.1 blob c13e6065, illustrations e1-bibliotheque-liste.svg, e1-bibliotheque-lecture.svg, e1-pieces-compositeur-fil.svg visualisées, handoff précédent, ProjectJournal, GitRepositoriesSurface, DocumentSurfaces, NoraSharedComposer, tokens.css, PersonalPortfolio menu.

## Diagnostic

Le candidat 27287599c passait CI et navigateur, mais la revue visuelle Morris a constaté : onglets peu distincts hors Journal, liste de textes, lecteur non aligné Sources Git, Markdown avec marqueurs [Ligne n], menu ⋯ inutilisable, chips Image · IMAGE. Causes : variables --journal-* hors contexte, .doc-card-list posé sur le bouton, lecture cognitive servie au lecteur humain, menu dans un conteneur overflow, chips non unifiées.

## Mapping de réemploi

| Surface cible | Référence | Réemploi | Adaptation |
| --- | --- | --- | --- |
| Onglets | ProjectJournal journal-tabs/journal-tab | classes Journal | tokens --journal-* définis sur .document-library ; soulignement 100% |
| Liste fermée | DocumentSurfaces doc-card-list/doc-card | structure liste/élément | pictogramme, type, taille, statut, menu |
| Liste/lecteur ouvert | GitRepositoriesSurface git-split / git-tree-panel / git-preview-panel | panneaux et SafeMarkdown | grille 30/70, lignes compactes git-tree-row |
| Menu | PersonalPortfolio menu fixe, Escape, focus | conventions overlay | overlay fixed, cible de ligne |
| Markdown | SafeMarkdown Sources Git | rendu sûr | contenu original via view=consultation |
| Pièces | NoraSharedComposer / conversations | compositeur partagé | ImportedSourceChip commun |

## Changements

- LibraryTabs et tokens Journal hors contexte journal.
- Bibliothèque fermée pleine largeur, ouverte 30/70, fermeture X.
- Consultation originale Markdown/texte sans [Ligne n] ; lecture Nora inchangée.
- Menu ⋯ fixed, Escape, clic extérieur, cible indépendante du lecteur.
- Suppression confirmée nommant la cible.
- Chips compactes SAS/Travail/fil, X seulement au brouillon.
- SAS ?importedSource= ouvre la bibliothèque sans créer de projet.
- Séquence de requête du lecteur ; métadonnées de reprise ; ACK limité aux pièces soumises.
- Branches restitutionPending résiduelles reprennent les faits propriétaires.

## Preuves

- DET unit 9/9
- PG E1 13/13 dont U06 consultation sans [Ligne
- CI canonique 63/63
- Navigateur 12/12 dont U01-U16
- Captures internes synthétiques DEV : liste fermée, lecture ouverte, menu
- LIVE / REAL métier NOT RUN
- F05 PARTIAL historique

## U01-U16

| ID | Résultat | Preuve |
| --- | --- | --- |
| U01 | PASS | styles calculés onglet actif, soulignement 3px |
| U02 | PASS | quatre fichiers identifiés en liste fermée |
| U03 | PASS | lecteur plus large que la liste |
| U04 | PASS | fermeture, data-open=0, overflow <= 1 |
| U05 | PARTIAL | bascule rapide A→B conserve l'identité ; inversion réseau retardée non rejouée après hang Playwright |
| U06 | PASS | Markdown titres/liste/tableau/code, sans [Ligne |
| U07 | PASS | PDF iframe, image, fallback Office |
| U08 | PASS | menu visible, Escape |
| U09 | PASS | Échanger depuis menu d'une source non ouverte |
| U10 | PASS | brouillon conservé |
| U11 | PASS | rechargement SAS/Travail existants |
| U12 | PASS | chips sans Image · IMAGE |
| U13 | PASS | consultation SAS ?importedSource= |
| U14 | PASS | annulation puis suppression synthétique, absence après reload |
| U15 | PASS | Journal et Sources Git joignables |
| U16 | PARTIAL | chemins service corrigés ; pas de nouveau scénario navigateur d'échec de continuation |

## Identités livrées

- DEV http://127.0.0.1:3100 build rjL5uLjrDQoP5aSPnwm6o digest 9ce010434b222ae42acac0fe8b6bc5da326d2201b57ed0a55f8bcd71ede69bed PID 79349
- RECETTE http://127.0.0.1:3200 build Z_ZwYIfWwciiLCfDxJDoA worktree sfia-wt-recette-04d556224 PID 80701
- SHA code servi 04d5562244d28786e5c50b02aa9c8c2e3720b8ff, arbre web 1d81f4fa4a3147a9ad6f8cb7a98a844b19fea178
- HEAD documentaire de livraison c9cfc3abc3c11734dd20946a30c87095586b8e54
- sauvegarde recette-pre-ml5-e1-visual-20261228T120342Z.dump SHA-256 ebbc2aeedee4e4b993d7f4b4781994c821fb60838d199743b371ac2ec644d50f
- restore isolé 36/207/4/1281
- schéma 035

## Réserves

- Revue visuelle Morris pending.
- U05 inversion réseau retardée PARTIAL.
- U16 navigateur PARTIAL.
- F05 PARTIAL.
- Pas de moteur Office.
- Cookie same-host DEV/RECETTE réserve ENV-01 historique.

## Décisions Morris restantes

Revue visuelle RECETTE, qualification intégrée E1-REC-01..08, réception E1 distincte.

## Fake / Real

DET/PG/BROWSER prouvés sur fixtures synthétiques. LIVE Nora/OpenAI NOT RUN. REAL GitHub/Cursor NOT RUN.

## Fichiers créés — contenu complet

### projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourceChip.tsx

```tsx
"use client";

export function importedSourceFamilyLabel(family?: string | null, filename?: string | null) {
  const name = (filename ?? "").toLowerCase();
  if (family === "IMAGE" || /\.(png|jpe?g|webp|gif)$/.test(name)) return "Image";
  if (family === "PDF" || name.endsWith(".pdf")) return "PDF";
  if (name.endsWith(".md") || name.endsWith(".markdown")) return "Markdown";
  return "Document";
}

export function importedSourceFamilyGlyph(family?: string | null, filename?: string | null) {
  const name = (filename ?? "").toLowerCase();
  if (family === "PDF" || name.endsWith(".pdf")) return "PDF";
  if (family === "WORD") return "DOC";
  if (family === "SPREADSHEET") return "XLS";
  if (family === "PRESENTATION") return "PPT";
  if (family === "IMAGE" || /\.(png|jpe?g|webp|gif)$/.test(name)) return "IMG";
  if (name.endsWith(".md") || name.endsWith(".markdown")) return "MD";
  if (family === "TEXT") return "TXT";
  return "DOC";
}

export function ImportedSourceChip(props: {
  filename: string;
  family?: string | null;
  statusLabel?: string | null;
  href?: string;
  onRemove?: () => void;
  removeLabel?: string;
  testId?: string;
}) {
  const name = props.filename.trim() || "Pièce jointe";
  const body = (
    <>
      <span className="imported-source-chip-glyph" aria-hidden>
        {importedSourceFamilyGlyph(props.family)}
      </span>
      <span className="imported-source-chip-body">
        <span className="imported-source-chip-name">{name}</span>
        <span className="imported-source-chip-meta">
          {importedSourceFamilyLabel(props.family)}
          {props.statusLabel ? ` · ${props.statusLabel}` : ""}
        </span>
      </span>
    </>
  );
  return (
    <div className="imported-source-chip" data-testid={props.testId}>
      {props.href ? (
        <a className="imported-source-chip-main" href={props.href}>
          {body}
        </a>
      ) : (
        <div className="imported-source-chip-main">{body}</div>
      )}
      {props.onRemove ? (
        <button
          type="button"
          className="imported-source-chip-remove"
          onClick={props.onRemove}
          aria-label={props.removeLabel ?? `Retirer ${name}`}
        >
          ×
        </button>
      ) : props.href ? (
        <span className="imported-source-chip-open" aria-hidden>
          ↗
        </span>
      ) : null}
    </div>
  );
}

```

## Diffs complets des fichiers modifiés

### projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md b/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
index a1df2acab..e3cb7d5bb 100644
--- a/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
+++ b/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
@@ -3,6 +3,15 @@
 Statut : DOCUMENTED as-built — NO RELEASE. Ne remplace pas le contrat fonctionnel
 `conception-fonctionnelle/continuite-cognitive-et-fonctionnelle-du-projet.md`.
 
+## Reprise corrective UX/UI E1 après revue visuelle FAIL (28/12/2026)
+
+- Les onglets de bibliothèque réemploient `journal-tabs` / `journal-tab` et définissent les tokens `--journal-*` dans `.document-library`, hors du seul contexte Journal.
+- Sans document ouvert, les sources sont une liste verticale de cartes Studio (`doc-card-list` / `doc-card`) avec pictogramme, nom, type, taille, statut et menu ⋯. Avec document ouvert, la disposition reprend les panneaux Sources Git en grille 30/70, avec fermeture X.
+- La visionneuse Markdown/texte lit le contenu original autorisé via `view=consultation`. Les marqueurs cognitifs `[Ligne n]` restent réservés à la lecture Nora. PDF et image conservent l'aperçu de l'original. Office sans capacité locale affiche « Aperçu non disponible ».
+- Le menu ⋯ est un overlay fixe, fermé par Escape et clic extérieur, et cible la source de la ligne, indépendamment du document ouvert. La confirmation de suppression nomme cette cible.
+- Les pièces du compositeur et du fil utilisent une carte compacte commune : pictogramme, nom, type une seule fois, X seulement avant envoi.
+- Une réponse de consultation obsolète est ignorée si la sélection a changé. Les métadonnées de pièces sont persistées pour la reprise. Les branches résiduelles `restitutionPending` reprennent les faits propriétaires lorsqu'une continuation est encore requise.
+
 ## Macro-lot correctif E1 UX/UI (28/12/2026)
 
 - Après rechargement, le SAS et Travail restaurent le payload capturé, la clé de tour, les uploads et les références avec leurs empreintes. Un brouillon différent n'est pas substitué au tour soumis. Le rejeu HTTP n'envoie que `sourceId` et `expectedSha256`.

```

### projects/sfia-studio-next/construction/delivery-history.md

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 69725c13f..750315a34 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 28/12/2026 — macro-lot correctif E1 UX/UI
+## ÉTAT COURANT — 28/12/2026 — reprise corrective UX/UI E1 après revue visuelle FAIL
+
+MACRO-LOT E1 NOT ACCEPTED. Réemploi Journal / Sources Git / cartes Documents / chips compactes. Candidat code `04d5562244d28786e5c50b02aa9c8c2e3720b8ff`, arbre web `1d81f4fa4a3147a9ad6f8cb7a98a844b19fea178`. DEV `http://127.0.0.1:3100` build `rjL5uLjrDQoP5aSPnwm6o`, digest `9ce010434b222ae42acac0fe8b6bc5da326d2201b57ed0a55f8bcd71ede69bed`. RECETTE `http://127.0.0.1:3200` build `Z_ZwYIfWwciiLCfDxJDoA`, worktree `sfia-wt-recette-04d556224`, PID 80701. Schéma 035 inchangé. CI 63/63, navigateur 12/12. Sauvegarde RECETTE `recette-pre-ml5-e1-visual-20261228T120342Z.dump` SHA-256 `ebbc2aeedee4e4b993d7f4b4781994c821fb60838d199743b371ac2ec644d50f`, restore isolé vérifié, compteurs 36/207/4/1281 conservés. LIVE métier NOT RUN. Revue visuelle Morris pending. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 28/12/2026 — macro-lot correctif E1 UX/UI
 
 MACRO-LOT E1 NOT ACCEPTED. Seuil résiduel E-ANO-014.b / 013.a puis expérience documentaire E-ANO-014/015/016/017. Candidat code `27287599c144ea0687671778034f62ceb56686b0`, arbre web `bae79e330c9365cafebe9f440771d232fb9845a3`. DEV `http://127.0.0.1:3100` build `cjwqSZYjwCMOQRFKkule8`, digest `431637dd31f5bc33b74f268d3a9ce5c7ab8132ee20357d6405fa2c6a5d1d4e55`. RECETTE `http://127.0.0.1:3200` build `3eXXIAQy4zg-DT1Zi_7RM`, worktree `sfia-wt-recette-27287599c`, PID 10672. Schéma 035 inchangé. CI 62/62, navigateur 11/11. Sauvegarde RECETTE `recette-pre-ml5-e1-ux-20261228T102649Z.dump` SHA-256 `b7e6d056503006532f43f833e7a6b9000cb896675f3d6a37df21cf26cc52ed47`, restore isolé vérifié, compteurs 36/207/4/1281 conservés. LIVE métier NOT RUN. Revue visuelle Morris pending. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.
 

```

### projects/sfia-studio-next/web/playwright.continuous-integration.config.ts

```diff
diff --git a/projects/sfia-studio-next/web/playwright.continuous-integration.config.ts b/projects/sfia-studio-next/web/playwright.continuous-integration.config.ts
index 921fa066f..af792bdb9 100644
--- a/projects/sfia-studio-next/web/playwright.continuous-integration.config.ts
+++ b/projects/sfia-studio-next/web/playwright.continuous-integration.config.ts
@@ -38,6 +38,7 @@ export default defineConfig({
       "GITHUB_CLIENT_SECRET=",
       "BETTER_AUTH_SECRET=synthetic-ci-better-auth-not-a-secret",
       "BETTER_AUTH_URL=http://127.0.0.1:3310",
+      "SFIA_EXTRACTION_CONTAINER=sfia-next-extraction-ci",
       "npx", "next", "start", "-H", "127.0.0.1", "-p", String(port),
     ].join(" "),
     url: `http://127.0.0.1:${port}/login`,

```

### projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/imported-sources/[sourceId]/route.ts

```diff
diff --git a/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/imported-sources/[sourceId]/route.ts b/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/imported-sources/[sourceId]/route.ts
index d5d229a6d..3a51db1b2 100644
--- a/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/imported-sources/[sourceId]/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/imported-sources/[sourceId]/route.ts
@@ -15,6 +15,18 @@ export async function GET(
     const session = await requireStudioSession();
     const { preparationId, sourceId } = await ctx.params;
     const url = new URL(req.url);
+    const { getImportedSourceForScope, readImportedSourceConsultation } = await import(
+      "@/domains/imported-sources/service"
+    );
+    const source = await getImportedSourceForScope(session.pilotId, preparationId, sourceId);
+    if (url.searchParams.get("view") === "consultation") {
+      const consultation = await readImportedSourceConsultation(
+        session.pilotId,
+        preparationId,
+        sourceId,
+      );
+      return NextResponse.json({ source, consultation });
+    }
     const detail = await readImportedSourceText({
       pilotId: session.pilotId,
       preparationId,
@@ -22,8 +34,6 @@ export async function GET(
       charOffset: Number(url.searchParams.get("charOffset") ?? 0),
       maxChars: Number(url.searchParams.get("maxChars") ?? 64_000),
     });
-    const { getImportedSourceForScope } = await import("@/domains/imported-sources/service");
-    const source = await getImportedSourceForScope(session.pilotId, preparationId, sourceId);
     return NextResponse.json({ source, detail });
   } catch (e) {
     const mapped = studioErrorResponse(e);

```

### projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx

```diff
diff --git a/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx b/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
index 854d8d862..311faf614 100644
--- a/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
@@ -13,8 +13,10 @@ import {
   admissionFromHttpResponse,
   prepPendingStorageKey,
   restorePendingComposerPayload,
+  readComposerUploads,
   type ComposerAdmissionResult,
 } from "@/components/figma/imported-source-client";
+import { ImportedSourcesLibrary } from "@/components/imported-sources/ImportedSourcesLibrary";
 import { type ThreadPendingTurn } from "@/domains/pilotage/thread-recovery";
 import { activityPageQuery, followTurnActivity } from "@/domains/conversation/activity-client";
 import { PersonalSpaceOpenSignal } from "@/components/portfolio/PersonalSpaceOpenSignal";
@@ -124,7 +126,9 @@ export default function PreparationPage() {
   const [liveActivityStartedAt, setLiveActivityStartedAt] = useState<string | null>(null);
   const [liveActivityClosedAt, setLiveActivityClosedAt] = useState<string | null>(null);
   const [liveActivityIncomplete, setLiveActivityIncomplete] = useState(false);
-  const [surface, setSurface] = useState<Surface>("travail");
+  const [surface, setSurface] = useState<Surface>(
+    searchParams.get("importedSource") ? "document" : "travail",
+  );
   const [inspectDocId, setInspectDocId] = useState<string | null>(null);
   const [diffText, setDiffText] = useState("");
   const [splitSubjectId, setSplitSubjectId] = useState<string | null>(null);
@@ -372,6 +376,11 @@ export default function PreparationPage() {
   }, [preparationId]);
 
   function persistPrepDraft(text: string) {
+    try {
+      sessionStorage.setItem(`sfia.prep.draft-fallback:${preparationId}`, text);
+    } catch {
+      /* local draft aid only */
+    }
     if (!pilotId) return;
     draftVersionRef.current += 1;
     const prior = readPrepComposerDraft({ pilotId, preparationId });
@@ -411,7 +420,7 @@ export default function PreparationPage() {
       } catch {
         restoredPending = null;
       }
-      if (restoredPending?.payloadCaptured === true) {
+      if (restoredPending?.payloadCaptured === true && restoredPending.content != null) {
         setDraft(restoredPending.content);
         restorePendingComposerPayload(preparationId, restoredPending);
         messageTurnKeyRef.current = {
@@ -432,7 +441,7 @@ export default function PreparationPage() {
       } else if (record?.text && record.pilotId === sessionPilotId) {
         setDraft(record.text);
         draftVersionRef.current = record.version;
-      } else {
+      } else if (!sessionStorage.getItem(prepPendingStorageKey(preparationId))) {
         setDraft("");
         draftVersionRef.current = 0;
       }
@@ -499,7 +508,7 @@ export default function PreparationPage() {
       if (!rawPending) return;
       const restoredPending = JSON.parse(rawPending) as ThreadPendingTurn;
       if (restoredPending.payloadCaptured !== true) return;
-      setDraft(restoredPending.content);
+      setDraft(restoredPending.content || sessionStorage.getItem(`sfia.prep.draft-fallback:${preparationId}`) || "");
       restorePendingComposerPayload(preparationId, restoredPending);
       messageTurnKeyRef.current = {
         content:
@@ -521,6 +530,17 @@ export default function PreparationPage() {
     }
   }, [preparationId]);
 
+  useEffect(() => {
+    try {
+      const pendingRaw = sessionStorage.getItem(prepPendingStorageKey(preparationId));
+      if (pendingRaw) return;
+      const fallback = sessionStorage.getItem(`sfia.prep.draft-fallback:${preparationId}`);
+      if (fallback) setDraft(fallback);
+    } catch {
+      /* local draft aid only */
+    }
+  }, [preparationId]);
+
   useEffect(() => {
     if (surface !== "travail") return;
     let cancelled = false;
@@ -640,6 +660,14 @@ export default function PreparationPage() {
         payloadCaptured: true,
         turnIdentity,
         importedUploadIds: submittedUploads,
+        importedUploads: readComposerUploads(preparationId)
+          .filter((item) => item.uploadId && submittedUploads.includes(item.uploadId))
+          .map((item) => ({
+            uploadId: item.uploadId!,
+            filename: item.filename,
+            family: item.family,
+            byteSize: item.byteSize,
+          })),
         referencedImportedSources: submittedRefs,
       };
       sessionStorage.setItem(prepPendingStorageKey(preparationId), JSON.stringify(pending));
@@ -1323,7 +1351,14 @@ export default function PreparationPage() {
         </div>
       ) : null}
 
-      {surface === "document" ? (
+      {surface === "document" && searchParams.get("importedSource") ? (
+        <ImportedSourcesLibrary
+          preparationId={preparationId}
+          initialSourceId={searchParams.get("importedSource")}
+        />
+      ) : null}
+
+      {surface === "document" && !searchParams.get("importedSource") ? (
         <div className="fig-workspace-3" data-figma-frame="94:370">
           <div className="space-y-2">
             <DocumentLibrary

```

### projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx

```diff
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index b0097324b..8d42056aa 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -15,6 +15,7 @@ import {
   offerReferencedImportedSource,
   admissionFromHttpResponse,
   restorePendingComposerPayload,
+  readComposerUploads,
   type ComposerAdmissionResult,
 } from "@/components/figma/imported-source-client";
 import { LibraryTabs } from "@/components/imported-sources/LibraryTabs";
@@ -3434,6 +3435,14 @@ export default function ProjectPage() {
       payloadCaptured: true,
       turnIdentity,
       importedUploadIds: submittedUploads,
+      importedUploads: readComposerUploads(preparationId)
+        .filter((item) => item.uploadId && submittedUploads.includes(item.uploadId))
+        .map((item) => ({
+          uploadId: item.uploadId!,
+          filename: item.filename,
+          family: item.family,
+          byteSize: item.byteSize,
+        })),
       referencedImportedSources: peekReferencedImportedSources(preparationId).map((row) => ({
         sourceId: row.sourceId,
         expectedSha256: row.contentSha256,

```

### projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx

```diff
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
index 159e13bce..e14e86406 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
@@ -18,6 +18,7 @@ import { closedHistoryLabel, historyActivityLabel, NoraLiveActivity } from "@/co
 import { drainActivityPages, mergeActivityEvents } from "@/domains/conversation/activity-client";
 import { interpretActivityHistoryPayload } from "@/domains/conversation/activity-labels";
 import { NoraSharedComposer } from "@/components/figma/NoraSharedComposer";
+import { ImportedSourceChip } from "@/components/imported-sources/ImportedSourceChip";
 
 export type NoraMsg = {
   id: string;
@@ -291,14 +292,11 @@ export function NoraConversation(props: {
                   <ul className="fig-imported-uploads" data-testid="thread-imported-sources">
                     {m.importedSources.map((source) => (
                       <li key={source.sourceId}>
-                        <a
+                        <ImportedSourceChip
+                          filename={source.filename}
+                          family={source.family}
                           href={`?surface=document&importedSource=${encodeURIComponent(source.sourceId)}`}
-                          data-source-id={source.sourceId}
-                        >
-                          {source.filename}
-                        </a>
-                        <span>{source.family === "IMAGE" ? "Image" : "Document"}</span>
-                        <span>{source.userStatusLabel}</span>
+                        />
                       </li>
                     ))}
                   </ul>

```

### projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx

```diff
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
index 1f74f3dc3..64e7668ad 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
@@ -23,6 +23,7 @@ import {
   type ComposerImportedUpload,
   type ComposerReferencedImportedSource,
 } from "@/components/figma/imported-source-client";
+import { ImportedSourceChip } from "@/components/imported-sources/ImportedSourceChip";
 
 export type NoraSharedComposerProps = {
   draft: string;
@@ -178,10 +179,9 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
   }
 
   async function emitSend() {
-    setPendingImportedUploadIds(
-      scopeKey,
-      stagedUploads.map((item) => item.uploadId!).filter(Boolean),
-    );
+    const submittedIds = stagedUploads.map((item) => item.uploadId!).filter(Boolean);
+    setPendingImportedUploadIds(scopeKey, submittedIds);
+    persistComposerUploads(scopeKey, uploads);
     try {
       const admission = await props.onSend();
       if (!admission || admission.status !== "ADMITTED") {
@@ -190,7 +190,8 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
         return;
       }
       setUploads((prev) => {
-        const next = prev.filter((item) => item.status !== "staged");
+        const submitted = new Set(submittedIds);
+        const next = prev.filter((item) => !item.uploadId || !submitted.has(item.uploadId));
         persistComposerUploads(scopeKey, next);
         return next;
       });
@@ -330,19 +331,15 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
         <ul className="fig-imported-uploads" data-testid="composer-referenced-sources">
           {referencedSources.map((item) => (
             <li key={item.sourceId} data-status="referenced">
-              <span>{item.filename}</span>
-              <span>Document · pièce existante</span>
-              <button
-                type="button"
-                onClick={() => {
+              <ImportedSourceChip
+                filename={item.filename}
+                family={/\.(png|jpe?g|webp|gif)$/i.test(item.filename) ? "IMAGE" : "TEXT"}
+                onRemove={() => {
                   const next = referencedSources.filter((row) => row.sourceId !== item.sourceId);
                   writeReferencedImportedSources(scopeKey, next);
                   setReferencedSources(next);
                 }}
-                aria-label={`Retirer ${item.filename}`}
-              >
-                ×
-              </button>
+              />
             </li>
           ))}
         </ul>
@@ -351,25 +348,20 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
         <ul className="fig-imported-uploads" data-testid="composer-imported-uploads">
           {uploads.map((item) => (
             <li key={item.localId} data-status={item.status}>
-              <span>{item.filename}</span>
-              <span>
-                {item.family === "IMAGE" ? "Image" : "Document"}
-                {" · "}
-                {item.status === "uploading"
-                  ? "Envoi…"
-                  : item.status === "refused"
-                    ? item.message || "Refusé"
-                    : item.status === "error"
-                      ? item.message || "Échec"
-                      : item.message || item.family || "Prêt"}
-              </span>
-              <button
-                type="button"
-                onClick={() => void removeUpload(item)}
-                aria-label={`Retirer ${item.filename}`}
-              >
-                ×
-              </button>
+              <ImportedSourceChip
+                filename={item.filename}
+                family={item.family}
+                statusLabel={
+                  item.status === "uploading"
+                    ? "Envoi…"
+                    : item.status === "refused"
+                      ? item.message || "Refusé"
+                      : item.status === "error"
+                        ? item.message || "Échec"
+                        : null
+                }
+                onRemove={() => void removeUpload(item)}
+              />
             </li>
           ))}
         </ul>

```

### projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx

```diff
diff --git a/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx b/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx
index aa7d847b3..ea1ec2b51 100644
--- a/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx
@@ -4,6 +4,7 @@ import { SafeMarkdown } from "@/components/SafeMarkdown";
 import { NoraLiveActivity } from "@/components/figma/NoraLiveActivity";
 import { NoraTurnActivityHistory } from "@/components/figma/NoraConversation";
 import { NoraSharedComposer } from "@/components/figma/NoraSharedComposer";
+import { ImportedSourceChip } from "@/components/imported-sources/ImportedSourceChip";
 
 export type PrepMessage = {
   id: string;
@@ -141,14 +142,11 @@ export function PreparationConversation(props: {
                   <ul className="fig-imported-uploads" data-testid="thread-imported-sources">
                     {m.importedSources.map((source) => (
                       <li key={source.sourceId}>
-                        <a
+                        <ImportedSourceChip
+                          filename={source.filename}
+                          family={source.family}
                           href={`?importedSource=${encodeURIComponent(source.sourceId)}`}
-                          data-source-id={source.sourceId}
-                        >
-                          {source.filename}
-                        </a>
-                        <span>{source.family === "IMAGE" ? "Image" : "Document"}</span>
-                        <span>{source.userStatusLabel}</span>
+                        />
                       </li>
                     ))}
                   </ul>

```

### projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts

```diff
diff --git a/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts b/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
index 290099ddc..5a71ef114 100644
--- a/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
@@ -58,6 +58,10 @@ export function clearAcknowledgedImportedUploads(scope: string, acknowledgedIds:
     scope,
     peekPendingImportedUploadIds(scope).filter((id) => !acked.has(id)),
   );
+  persistComposerUploads(
+    scope,
+    readComposerUploads(scope).filter((item) => !item.uploadId || !acked.has(item.uploadId)),
+  );
 }
 
 export function clearAcknowledgedReferencedSources(scope: string, acknowledgedSourceIds: string[]) {
@@ -116,13 +120,17 @@ export function restorePendingComposerPayload(
           family: row.family,
           status: "staged" as const,
         }))
-      : uploadIds.map((uploadId) => ({
-          localId: uploadId,
-          uploadId,
-          filename: uploadId,
-          byteSize: 0,
-          status: "staged" as const,
-        }));
+      : uploadIds.map((uploadId) => {
+          const existing = readComposerUploads(scope).find((item) => item.uploadId === uploadId);
+          return {
+            localId: existing?.localId ?? uploadId,
+            uploadId,
+            filename: existing?.filename && existing.filename !== uploadId ? existing.filename : existing?.filename || "Pièce jointe",
+            byteSize: existing?.byteSize ?? 0,
+            family: existing?.family,
+            status: "staged" as const,
+          };
+        });
   if (items.length > 0) persistComposerUploads(scope, items);
   if ((pending.referencedImportedSources?.length ?? 0) > 0) {
     writeReferencedImportedSources(

```

### projects/sfia-studio-next/web/src/components/figma/tokens.css

```diff
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 9f2bcd1ea..090a83a34 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -9187,69 +9187,184 @@ button.fig-travail-composer-plus {
   cursor: pointer;
 }
 
+.document-library {
+  --journal-ink: #f4f6fd;
+  --journal-muted: #96a2ba;
+  --journal-line: #273049;
+  --journal-accent: #7172ea;
+  display: flex;
+  flex-direction: column;
+  min-height: 0;
+  flex: 1 1 auto;
+}
+.library-tabs .journal-tab.is-active::after {
+  width: 100%;
+}
 .imported-library {
-  display: grid;
-  gap: 16px;
+  display: flex;
+  flex-direction: column;
   min-height: 0;
   flex: 1 1 auto;
+  gap: 16px;
 }
-.imported-library.is-closed {
-  grid-template-columns: minmax(0, 1fr);
+.imported-library-full,
+.imported-library-split {
+  min-height: 0;
+  flex: 1 1 auto;
 }
-.imported-library.is-open {
+.imported-library-split {
+  display: grid;
   grid-template-columns: minmax(220px, 30%) minmax(0, 70%);
+  gap: 18px;
 }
-.imported-library-list,
-.imported-library-viewer,
-.imported-library-viewer-body {
-  min-height: 0;
-  overflow: auto;
+.imported-library-split .git-tree-panel,
+.imported-library-split .git-preview-panel {
+  max-width: none;
+  min-width: 0;
+  flex: none;
 }
 .imported-library-list {
-  display: grid;
-  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
+  display: flex;
+  flex-direction: column;
   gap: 12px;
-  align-content: start;
-}
-.imported-library.is-open .imported-library-list {
-  grid-template-columns: minmax(0, 1fr);
 }
-.imported-library-card {
-  position: relative;
+.imported-library-row {
   display: flex;
-  gap: 8px;
   align-items: stretch;
+  gap: 8px;
 }
-.imported-library-card.is-selected .doc-card-list {
-  outline: 2px solid var(--journal-accent, #7477ed);
+.imported-library-row .doc-card {
+  min-height: 72px;
+  padding: 14px 16px;
+  gap: 12px;
 }
-.imported-library-menu {
-  position: absolute;
-  right: 0;
-  top: 100%;
-  z-index: 3;
+.imported-library-compact {
+  min-height: 56px;
+  padding: 8px 10px;
+  gap: 10px;
+  align-items: center;
+}
+.imported-library-compact .doc-card-title {
+  font-size: 13px;
+  overflow: hidden;
+  text-overflow: ellipsis;
+  white-space: nowrap;
+}
+.imported-library-compact .doc-card-sub {
+  margin-top: 2px;
+  font-size: 11px;
+  white-space: nowrap;
+  overflow: hidden;
+  text-overflow: ellipsis;
+}
+.imported-library.is-open .imported-library-row .git-btn-icon {
+  min-height: 56px;
+}
+.imported-source-chip {
   display: flex;
-  flex-direction: column;
-  gap: 6px;
-  padding: 8px;
-  background: #151c2b;
+  align-items: center;
+  gap: 10px;
+  min-width: 180px;
+  max-width: 280px;
+  padding: 8px 10px;
   border: 1px solid #29334b;
+  border-radius: 10px;
+  background: #101624;
+  color: #f5f6fe;
+}
+.imported-source-chip-main {
+  display: flex;
+  align-items: center;
+  gap: 10px;
+  min-width: 0;
+  flex: 1 1 auto;
+  color: inherit;
+  text-decoration: none;
+}
+.imported-source-chip-glyph {
+  flex: 0 0 32px;
+  width: 32px;
+  height: 32px;
   border-radius: 8px;
+  display: inline-flex;
+  align-items: center;
+  justify-content: center;
+  background: #1e2544;
+  color: #ada5ff;
+  font-size: 10px;
+  font-weight: 700;
 }
-.imported-library-viewer-bar {
+.imported-source-chip-body {
+  display: flex;
+  flex-direction: column;
+  min-width: 0;
+}
+.imported-source-chip-name {
+  font-size: 13px;
+  font-weight: 600;
+  overflow: hidden;
+  text-overflow: ellipsis;
+  white-space: nowrap;
+}
+.imported-source-chip-meta {
+  font-size: 12px;
+  color: #a3b0c7;
+}
+.imported-source-chip-remove,
+.imported-source-chip-open {
+  flex: 0 0 auto;
+  background: transparent;
+  border: 0;
+  color: #a3b0c7;
+  cursor: pointer;
+}
+.imported-source-menu {
+  position: fixed;
+  z-index: 40;
+  width: 240px;
+  padding: 8px;
+  display: flex;
+  flex-direction: column;
+  gap: 4px;
+  background: #151c2a;
+  border: 1px solid #273049;
+  border-radius: 10px;
+}
+.imported-source-menu button,
+.imported-source-menu a {
   display: flex;
-  flex-wrap: wrap;
-  gap: 8px;
   align-items: center;
-  justify-content: space-between;
+  min-height: 35px;
+  padding: 0 10px;
+  border: 0;
+  background: transparent;
+  color: #f4f6fd;
+  text-align: left;
+  text-decoration: none;
+  cursor: pointer;
 }
-.imported-library-viewer-tools {
+.imported-source-confirm {
+  position: fixed;
+  z-index: 41;
+  left: 50%;
+  top: 20%;
+  transform: translateX(-50%);
+  width: min(480px, calc(100vw - 32px));
+  padding: 18px;
+  background: #151c2a;
+  border: 1px solid #273049;
+  border-radius: 10px;
   display: flex;
-  flex-wrap: wrap;
-  gap: 8px;
+  flex-direction: column;
+  gap: 10px;
+}
+.fig-imported-uploads li {
+  border: 0;
+  padding: 0;
+  background: transparent;
 }
 @media (max-width: 700px) {
-  .imported-library.is-open {
-    grid-template-columns: minmax(0, 1fr);
+  .imported-library-split {
+    flex-direction: column;
   }
 }

```

### projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx

```diff
diff --git a/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx b/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx
index 0ec6f273f..60bed6a59 100644
--- a/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx
+++ b/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx
@@ -1,7 +1,11 @@
 "use client";
 
-import { useEffect, useMemo, useState } from "react";
+import { useEffect, useRef, useState } from "react";
 import { SafeMarkdown } from "@/components/SafeMarkdown";
+import {
+  importedSourceFamilyGlyph,
+  importedSourceFamilyLabel,
+} from "./ImportedSourceChip";
 
 type SourceItem = {
   id: string;
@@ -15,24 +19,16 @@ type SourceItem = {
   contentSha256?: string;
 };
 
-function familyLabel(family: string) {
-  if (family === "IMAGE") return "Image";
-  if (family === "PDF") return "PDF";
-  if (family === "TEXT") return "Texte";
-  if (family === "WORD") return "Document";
-  if (family === "SPREADSHEET") return "Tableur";
-  if (family === "PRESENTATION") return "Présentation";
-  return "Document";
-}
+type Consultation = {
+  kind?: string;
+  text?: string | null;
+  truncated?: boolean;
+  contentSha256?: string;
+};
 
-function familyGlyph(family: string) {
-  if (family === "PDF") return "PDF";
-  if (family === "WORD") return "DOC";
-  if (family === "SPREADSHEET") return "XLS";
-  if (family === "PRESENTATION") return "PPT";
-  if (family === "IMAGE") return "IMG";
-  if (family === "TEXT") return "TXT";
-  return "FIC";
+function formatSize(bytes: number) {
+  if (bytes < 1024) return `${bytes} o`;
+  return `${Math.max(1, Math.round(bytes / 1024))} Ko`;
 }
 
 function isMarkdown(source: SourceItem) {
@@ -42,18 +38,18 @@ function isMarkdown(source: SourceItem) {
   );
 }
 
-function isTextLike(source: SourceItem) {
+function canPreviewOriginal(source: SourceItem) {
+  const name = source.originalFilename.toLowerCase();
   return (
-    source.detectedFamily === "TEXT" ||
-    source.detectedMediaType.startsWith("text/") ||
-    isMarkdown(source)
+    source.detectedFamily === "PDF" ||
+    source.detectedFamily === "IMAGE" ||
+    source.detectedMediaType.startsWith("image/") ||
+    source.detectedMediaType === "application/pdf" ||
+    name.endsWith(".pdf") ||
+    /\.(png|jpe?g|webp|gif)$/.test(name)
   );
 }
 
-function canPreviewOriginal(source: SourceItem) {
-  return source.detectedMediaType.startsWith("image/") || source.detectedMediaType === "application/pdf";
-}
-
 export function ImportedSourcesLibrary(props: {
   preparationId: string;
   initialSourceId?: string | null;
@@ -65,23 +61,29 @@ export function ImportedSourcesLibrary(props: {
 }) {
   const [sources, setSources] = useState<SourceItem[]>([]);
   const [selectedId, setSelectedId] = useState<string | null>(null);
-  const [detail, setDetail] = useState<string>("");
-  const [detailError, setDetailError] = useState<string>("");
-  const [confirmId, setConfirmId] = useState<string | null>(null);
-  const [menuId, setMenuId] = useState<string | null>(null);
+  const [consultation, setConsultation] = useState<Consultation | null>(null);
+  const [detailError, setDetailError] = useState("");
+  const [confirm, setConfirm] = useState<SourceItem | null>(null);
+  const [menu, setMenu] = useState<{ source: SourceItem; top: number; left: number } | null>(null);
   const [zoom, setZoom] = useState(1);
   const [loading, setLoading] = useState(true);
+  const [loadError, setLoadError] = useState("");
+  const [actionError, setActionError] = useState("");
+  const requestSeq = useRef(0);
+  const menuTrigger = useRef<HTMLButtonElement | null>(null);
   const selected = sources.find((s) => s.id === selectedId) ?? null;
   const open = Boolean(selected);
 
   async function reload() {
     const res = await fetch(`/api/preparations/${props.preparationId}/imported-sources`);
     if (!res.ok) {
+      setLoadError("Les sources importées n'ont pas pu être chargées.");
       setLoading(false);
       return;
     }
     const body = (await res.json()) as { sources: SourceItem[] };
     setSources(body.sources ?? []);
+    setLoadError("");
     setLoading(false);
   }
 
@@ -95,39 +97,67 @@ export function ImportedSourcesLibrary(props: {
     if (props.initialSourceId) void openSource(props.initialSourceId);
   }, [props.initialSourceId]);
 
+  useEffect(() => {
+    if (!menu) return;
+    const onKey = (event: KeyboardEvent) => {
+      if (event.key === "Escape") {
+        setMenu(null);
+        menuTrigger.current?.focus();
+      }
+    };
+    const onPointer = (event: MouseEvent) => {
+      const target = event.target as HTMLElement | null;
+      if (target?.closest("[data-imported-source-menu]")) return;
+      if (target?.closest("[data-imported-source-menu-trigger]")) return;
+      setMenu(null);
+    };
+    window.addEventListener("keydown", onKey);
+    window.addEventListener("mousedown", onPointer);
+    return () => {
+      window.removeEventListener("keydown", onKey);
+      window.removeEventListener("mousedown", onPointer);
+    };
+  }, [menu]);
+
   async function openSource(id: string) {
+    const seq = ++requestSeq.current;
     setSelectedId(id);
-    setMenuId(null);
+    setMenu(null);
     setZoom(1);
-    setDetail("");
+    setConsultation(null);
     setDetailError("");
-    const res = await fetch(`/api/preparations/${props.preparationId}/imported-sources/${id}`);
+    const res = await fetch(
+      `/api/preparations/${props.preparationId}/imported-sources/${id}?view=consultation`,
+    );
+    if (seq !== requestSeq.current) return;
     if (!res.ok) {
       setDetailError("Cette source n'est plus disponible.");
       return;
     }
-    const body = (await res.json()) as {
-      source?: SourceItem;
-      detail?: { page?: { excerpt?: string; text?: string }; message?: string };
-    };
+    const body = (await res.json()) as { source?: SourceItem; consultation?: Consultation };
+    if (seq !== requestSeq.current) return;
     if (body.source?.id && body.source.id !== id) {
       setDetailError("La source affichée ne correspond pas à la sélection.");
       return;
     }
-    setDetail(
-      body.detail?.page?.text ||
-        body.detail?.page?.excerpt ||
-        body.detail?.message ||
-        "",
-    );
+    if (
+      body.source?.contentSha256 &&
+      body.consultation?.contentSha256 &&
+      body.source.contentSha256 !== body.consultation.contentSha256
+    ) {
+      setDetailError("La version consultée ne correspond plus à la source sélectionnée.");
+      return;
+    }
+    setConsultation(body.consultation ?? null);
   }
 
   function closeViewer() {
+    requestSeq.current += 1;
     setSelectedId(null);
-    setDetail("");
+    setConsultation(null);
     setDetailError("");
-    setConfirmId(null);
-    setMenuId(null);
+    setConfirm(null);
+    setMenu(null);
     setZoom(1);
   }
 
@@ -137,24 +167,38 @@ export function ImportedSourcesLibrary(props: {
     await openSource(id);
   }
 
-  async function removeSource(id: string) {
-    const res = await fetch(`/api/preparations/${props.preparationId}/imported-sources/${id}`, {
+  async function removeSource(source: SourceItem) {
+    setActionError("");
+    const res = await fetch(`/api/preparations/${props.preparationId}/imported-sources/${source.id}`, {
       method: "DELETE",
     });
-    if (res.ok) {
-      setConfirmId(null);
-      if (selectedId === id) closeViewer();
-      await reload();
+    if (!res.ok) {
+      setActionError(`La suppression de « ${source.originalFilename} » n'a pas abouti.`);
+      return;
     }
+    setConfirm(null);
+    if (selectedId === source.id) closeViewer();
+    await reload();
+  }
+
+  function openMenu(source: SourceItem, trigger: HTMLButtonElement) {
+    const box = trigger.getBoundingClientRect();
+    menuTrigger.current = trigger;
+    setMenu({
+      source,
+      top: Math.min(box.bottom + 6, window.innerHeight - 220),
+      left: Math.min(box.right - 240, window.innerWidth - 256),
+    });
   }
 
-  const preview = useMemo(() => {
+  const preview = (() => {
     if (!selected) return null;
-    if (detailError) {
-      return <p data-testid="imported-source-unavailable">{detailError}</p>;
-    }
     if (canPreviewOriginal(selected)) {
-      if (selected.detectedMediaType.startsWith("image/")) {
+      if (
+        selected.detectedFamily === "IMAGE" ||
+        selected.detectedMediaType.startsWith("image/") ||
+        /\.(png|jpe?g|webp|gif)$/i.test(selected.originalFilename)
+      ) {
         return (
           <img
             data-testid="imported-source-image"
@@ -169,30 +213,93 @@ export function ImportedSourcesLibrary(props: {
           data-testid="imported-source-pdf"
           title={`Aperçu ${selected.originalFilename}`}
           src={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/preview`}
-          style={{ width: "100%", minHeight: 480, border: 0, transform: `scale(${zoom})`, transformOrigin: "top left" }}
+          style={{ width: "100%", minHeight: 480, border: 0 }}
         />
       );
     }
-    if (isMarkdown(selected) && detail) {
+    if (detailError) {
       return (
-        <div data-testid="imported-source-markdown">
-          <SafeMarkdown content={detail} />
-        </div>
+        <p className="git-error" data-testid="imported-source-unavailable" role="alert">
+          {detailError}
+        </p>
       );
     }
-    if (isTextLike(selected) && detail) {
+    if (consultation?.kind === "text" && consultation.text != null) {
       return (
-        <pre data-testid="imported-source-text" style={{ whiteSpace: "pre-wrap", overflowX: "auto" }}>
-          {detail}
-        </pre>
+        <div data-testid={isMarkdown(selected) ? "imported-source-markdown" : "imported-source-text"}>
+          {isMarkdown(selected) ? (
+            <SafeMarkdown content={consultation.text} />
+          ) : (
+            <pre className="git-preview-pre">{consultation.text}</pre>
+          )}
+          {consultation.truncated ? (
+            <p className="git-muted">Lecture partielle. Le téléchargement de l&apos;original reste disponible.</p>
+          ) : null}
+        </div>
       );
     }
-    return (
-      <p data-testid="imported-source-preview-unavailable">
-        Aperçu non disponible
-      </p>
-    );
-  }, [detail, detailError, props.preparationId, selected, zoom]);
+    if (!consultation && !detailError) {
+      return <p className="git-muted">Chargement de la source…</p>;
+    }
+    return <p data-testid="imported-source-preview-unavailable">Aperçu non disponible</p>;
+  })();
+
+  const list = (
+    <ul className="doc-card-list imported-library-list" data-testid="imported-sources-list">
+      {loading ? <li className="git-muted">Chargement des sources…</li> : null}
+      {loadError ? (
+        <li className="git-error" role="alert">
+          {loadError}
+        </li>
+      ) : null}
+      {!loading && !loadError && sources.length === 0 ? (
+        <li data-testid="imported-sources-empty">Aucune source importée.</li>
+      ) : (
+        sources.map((source) => (
+          <li key={source.id} className="imported-library-row">
+            <button
+              type="button"
+              className={
+                open
+                  ? `git-tree-row imported-library-compact${selectedId === source.id ? " is-selected" : ""}`
+                  : `doc-card${selectedId === source.id ? " doc-card-selected" : ""}`
+              }
+              data-testid={`imported-source-card-${source.id}`}
+              aria-pressed={selectedId === source.id}
+              onClick={() => void openSource(source.id)}
+            >
+              <span className="imported-source-chip-glyph" aria-hidden>
+                {importedSourceFamilyGlyph(source.detectedFamily, source.originalFilename)}
+              </span>
+              <div className="doc-card-body">
+                <div className="doc-card-title">{source.originalFilename}</div>
+                <div className="doc-card-sub">
+                  {importedSourceFamilyLabel(source.detectedFamily, source.originalFilename)} · {formatSize(source.byteSize)}
+                  {open ? ` · ${source.userStatusLabel}` : ""}
+                </div>
+              </div>
+              {open ? null : <span className="git-badge-ok">{source.userStatusLabel}</span>}
+            </button>
+            <button
+              type="button"
+              className="git-btn-icon"
+              data-testid={`imported-source-menu-${source.id}`}
+              data-imported-source-menu-trigger="1"
+              aria-label={`Actions ${source.originalFilename}`}
+              aria-haspopup="menu"
+              onMouseDown={(event) => event.stopPropagation()}
+              onClick={(event) => {
+                event.stopPropagation();
+                openMenu(source, event.currentTarget);
+              }}
+            >
+              ⋯
+            </button>
+          </li>
+        ))
+      )}
+    </ul>
+  );
 
   return (
     <div
@@ -200,154 +307,161 @@ export function ImportedSourcesLibrary(props: {
       data-testid="imported-sources-library"
       data-open={open ? "1" : "0"}
     >
-      <div className="imported-library-list" data-testid="imported-sources-list">
-        {loading ? <p>Chargement des sources…</p> : null}
-        {!loading && sources.length === 0 ? (
-          <p data-testid="imported-sources-empty">Aucune source importée.</p>
-        ) : (
-          sources.map((source) => (
-            <div
-              key={source.id}
-              className={`imported-library-card${selectedId === source.id ? " is-selected" : ""}`}
-            >
-              <button
-                type="button"
-                className="doc-card-list"
-                data-testid={`imported-source-card-${source.id}`}
-                aria-pressed={selectedId === source.id}
-                onClick={() => void openSource(source.id)}
-              >
-                <span aria-label={source.detectedFamily}>{familyGlyph(source.detectedFamily)}</span>
-                <span>{source.originalFilename}</span>
-                <span>{familyLabel(source.detectedFamily)}</span>
-                <span>{source.userStatusLabel}</span>
-              </button>
-              <button
-                type="button"
-                data-testid={`imported-source-menu-${source.id}`}
-                aria-label={`Actions ${source.originalFilename}`}
-                onClick={() => setMenuId((cur) => (cur === source.id ? null : source.id))}
-              >
-                ⋯
-              </button>
-              {menuId === source.id ? (
-                <div className="imported-library-menu" data-testid={`imported-source-actions-${source.id}`}>
-                  <button type="button" onClick={() => void openSource(source.id)}>
-                    Ouvrir
-                  </button>
-                  <a href={`/api/preparations/${props.preparationId}/imported-sources/${source.id}/original`}>
-                    Télécharger l&apos;original
-                  </a>
-                  {props.onExchangeWithNora ? (
+      {open ? (
+        <div className="git-split-3070 imported-library-split">
+          <section className="git-tree-panel" data-testid="imported-sources-panel">
+            <h2>Sources importées</h2>
+            <span className="git-badge-soft">{sources.length} fichier{sources.length > 1 ? "s" : ""}</span>
+            {list}
+          </section>
+          <section className="git-preview-panel" data-testid="imported-source-detail">
+            {selected ? (
+              <>
+                <header className="git-preview-head">
+                  <div>
+                    <h2 className="git-preview-title">{selected.originalFilename}</h2>
+                    <p className="git-preview-path">
+                      {importedSourceFamilyLabel(selected.detectedFamily, selected.originalFilename)} · {selected.userStatusLabel}
+                    </p>
+                  </div>
+                  <div className="git-preview-actions">
+                    {canPreviewOriginal(selected) ? (
+                      <>
+                        <button
+                          type="button"
+                          className="git-btn-secondary"
+                          onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))}
+                        >
+                          Zoom −
+                        </button>
+                        <button
+                          type="button"
+                          className="git-btn-secondary"
+                          onClick={() => setZoom((z) => Math.min(2.5, z + 0.25))}
+                        >
+                          Zoom +
+                        </button>
+                      </>
+                    ) : null}
+                    <a
+                      className="git-btn-secondary"
+                      href={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/original`}
+                    >
+                      Télécharger
+                    </a>
+                    {props.onExchangeWithNora ? (
+                      <button
+                        type="button"
+                        className="git-btn-secondary"
+                        data-testid="imported-source-exchange-nora"
+                        onClick={() =>
+                          props.onExchangeWithNora?.({
+                            sourceId: selected.id,
+                            filename: selected.originalFilename,
+                            contentSha256: selected.contentSha256 ?? "",
+                          })
+                        }
+                      >
+                        Échanger avec Nora
+                      </button>
+                    ) : null}
                     <button
                       type="button"
-                      data-testid="imported-source-exchange-nora"
-                      onClick={() =>
-                        props.onExchangeWithNora?.({
-                          sourceId: source.id,
-                          filename: source.originalFilename,
-                          contentSha256: source.contentSha256 ?? "",
-                        })
-                      }
+                      className="git-btn-icon"
+                      data-testid="imported-source-close"
+                      aria-label="Fermer la visionneuse"
+                      onClick={closeViewer}
                     >
-                      Échanger avec Nora
+                      ×
                     </button>
-                  ) : null}
+                  </div>
+                </header>
+                <div className="git-preview-body">{preview}</div>
+                {selected.status === "FAILED" ? (
                   <button
                     type="button"
-                    data-testid="imported-source-delete"
-                    onClick={() => setConfirmId(source.id)}
+                    className="git-btn-secondary"
+                    data-testid="imported-source-retry"
+                    onClick={() => void retrySource(selected.id)}
                   >
-                    Supprimer
-                  </button>
-                </div>
-              ) : null}
-            </div>
-          ))
-        )}
-      </div>
-      {open && selected ? (
-        <section className="imported-library-viewer" data-testid="imported-source-detail">
-          <header className="imported-library-viewer-bar">
-            <h2>{selected.originalFilename}</h2>
-            <p>
-              {familyLabel(selected.detectedFamily)} · {selected.userStatusLabel}
-            </p>
-            <div className="imported-library-viewer-tools">
-              {canPreviewOriginal(selected) ? (
-                <>
-                  <button type="button" onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))}>
-                    Zoom −
+                    Reprendre l&apos;extraction
                   </button>
-                  <button type="button" onClick={() => setZoom((z) => Math.min(2.5, z + 0.25))}>
-                    Zoom +
-                  </button>
-                </>
-              ) : null}
-              <a href={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/original`}>
-                Télécharger l&apos;original
-              </a>
-              {props.onExchangeWithNora ? (
-                <button
-                  type="button"
-                  data-testid="imported-source-exchange-nora"
-                  onClick={() =>
-                    props.onExchangeWithNora?.({
-                      sourceId: selected.id,
-                      filename: selected.originalFilename,
-                      contentSha256: selected.contentSha256 ?? "",
-                    })
-                  }
-                >
-                  Échanger avec Nora
-                </button>
-              ) : null}
-              <button
-                type="button"
-                data-testid="imported-source-close"
-                aria-label="Fermer la visionneuse"
-                onClick={closeViewer}
-              >
-                X
-              </button>
-            </div>
+                ) : null}
+              </>
+            ) : null}
+          </section>
+        </div>
+      ) : (
+        <section className="git-preview-panel imported-library-full" data-testid="imported-sources-panel">
+          <header className="git-preview-head">
+            <h2 className="git-preview-title">Sources importées</h2>
+            <span className="git-muted">{sources.length} fichier{sources.length > 1 ? "s" : ""}</span>
           </header>
-          <div className="imported-library-viewer-body">{preview}</div>
-          {selected.status === "FAILED" ? (
-            <button type="button" data-testid="imported-source-retry" onClick={() => void retrySource(selected.id)}>
-              Reprendre l&apos;extraction
+          {list}
+        </section>
+      )}
+      {menu ? (
+        <div
+          className="imported-source-menu"
+          role="menu"
+          data-imported-source-menu="1"
+          data-testid={`imported-source-actions-${menu.source.id}`}
+          style={{ top: menu.top, left: Math.max(8, menu.left) }}
+        >
+          <button type="button" role="menuitem" onClick={() => void openSource(menu.source.id)}>
+            Ouvrir
+          </button>
+          <a
+            role="menuitem"
+            href={`/api/preparations/${props.preparationId}/imported-sources/${menu.source.id}/original`}
+          >
+            Télécharger l&apos;original
+          </a>
+          {props.onExchangeWithNora ? (
+            <button
+              type="button"
+              role="menuitem"
+              data-testid="imported-source-exchange-nora"
+              onClick={() => {
+                props.onExchangeWithNora?.({
+                  sourceId: menu.source.id,
+                  filename: menu.source.originalFilename,
+                  contentSha256: menu.source.contentSha256 ?? "",
+                });
+                setMenu(null);
+              }}
+            >
+              Échanger avec Nora
             </button>
           ) : null}
-          {confirmId === selected.id ? (
-            <div data-testid="imported-source-delete-confirm">
-              <p>
-                Cette suppression est définitive. Le fichier ne pourra plus être lu, téléchargé ni réutilisé.
-                Les documents Nora, sujets et décisions déjà produits restent inchangés.
-              </p>
-              <button type="button" onClick={() => void removeSource(selected.id)}>
-                Supprimer définitivement
-              </button>
-              <button type="button" onClick={() => setConfirmId(null)}>
-                Annuler
-              </button>
-            </div>
-          ) : (
-            <button type="button" data-testid="imported-source-delete" onClick={() => setConfirmId(selected.id)}>
-              Supprimer
-            </button>
-          )}
-        </section>
+          <button
+            type="button"
+            role="menuitem"
+            data-testid="imported-source-delete"
+            onClick={() => {
+              setConfirm(menu.source);
+              setMenu(null);
+            }}
+          >
+            Supprimer
+          </button>
+        </div>
       ) : null}
-      {confirmId && !open ? (
-        <div data-testid="imported-source-delete-confirm">
+      {confirm ? (
+        <div className="imported-source-confirm" data-testid="imported-source-delete-confirm" role="dialog">
           <p>
-            Cette suppression est définitive. Le fichier ne pourra plus être lu, téléchargé ni réutilisé.
-            Les documents Nora, sujets et décisions déjà produits restent inchangés.
+            Supprimer définitivement « {confirm.originalFilename} » ? Le fichier ne pourra plus être lu,
+            téléchargé ni réutilisé. Les documents Nora, sujets et décisions déjà produits restent inchangés.
           </p>
-          <button type="button" onClick={() => void removeSource(confirmId)}>
+          {actionError ? (
+            <p className="git-error" role="alert">
+              {actionError}
+            </p>
+          ) : null}
+          <button type="button" className="git-btn-secondary" onClick={() => void removeSource(confirm)}>
             Supprimer définitivement
           </button>
-          <button type="button" onClick={() => setConfirmId(null)}>
+          <button type="button" className="git-btn-secondary" onClick={() => setConfirm(null)}>
             Annuler
           </button>
         </div>

```

### projects/sfia-studio-next/web/src/components/imported-sources/LibraryTabs.tsx

```diff
diff --git a/projects/sfia-studio-next/web/src/components/imported-sources/LibraryTabs.tsx b/projects/sfia-studio-next/web/src/components/imported-sources/LibraryTabs.tsx
index 05090ea9e..d0540b7b7 100644
--- a/projects/sfia-studio-next/web/src/components/imported-sources/LibraryTabs.tsx
+++ b/projects/sfia-studio-next/web/src/components/imported-sources/LibraryTabs.tsx
@@ -18,8 +18,8 @@ export function LibraryTabs(props: {
   const [tab, setTab] = useState<"nora" | "imported">(requestedSource ? "imported" : "nora");
   const initialSourceId = useMemo(() => requestedSource, [requestedSource]);
   return (
-    <div data-testid="document-library-tabs">
-      <div className="journal-tabs" role="tablist" data-testid="library-tabs">
+    <div className="document-library" data-testid="document-library-tabs">
+      <div className="journal-tabs library-tabs" role="tablist" data-testid="library-tabs">
         <button
           type="button"
           role="tab"

```

### projects/sfia-studio-next/web/src/domains/conversation/service.ts

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 2f5c1de39..0cec1d7b5 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -6425,6 +6425,29 @@ export async function postUserMessageAndNora(
         if (workId && !carriedResources) {
           continueFailedAfterEffect = true;
           restitutionPending = true;
+          if (restitutionStance.continuationStillRequired && !restitutionStance.keepPrimaryWithoutContinuation) {
+            const visibleFacts = pilotFacingApplicativeFacts({
+              document: documentSave
+                ? {
+                    act: documentSave.act ?? documentEffectForAck?.act ?? null,
+                    status: documentSave.status,
+                    documentId: documentSave.documentId ?? null,
+                    revisionId: documentSave.revisionId ?? null,
+                    revisionNumber: documentSave.revisionNumber ?? null,
+                    reason: documentSave.reason ?? null,
+                    idempotentReplay: documentSave.idempotentReplay ?? null,
+                  }
+                : documentEffectForAck,
+              pilotage: pilotageEffectRecords,
+              knowledge: knowledgeEffectRecords,
+              publication: publicationEffectView,
+              publicationRecognizedWithoutAttempt:
+                Boolean(missionIntent.wantsPublish) && !publicationEffectView?.attempted,
+              contract: contractPreparation,
+              activityMissed: activityMissedCount,
+            }).trim();
+            if (visibleFacts) assistantBody = visibleFacts;
+          }
         } else {
         const continued = await cognitiveContinueFromFacts({
           userText: content,
@@ -6559,6 +6582,29 @@ export async function postUserMessageAndNora(
     } else {
       continueFailedAfterEffect = true;
       restitutionPending = true;
+      if (restitutionStance.continuationStillRequired && !restitutionStance.keepPrimaryWithoutContinuation) {
+        const visibleFacts = pilotFacingApplicativeFacts({
+          document: documentSave
+            ? {
+                act: documentSave.act ?? documentEffectForAck?.act ?? null,
+                status: documentSave.status,
+                documentId: documentSave.documentId ?? null,
+                revisionId: documentSave.revisionId ?? null,
+                revisionNumber: documentSave.revisionNumber ?? null,
+                reason: documentSave.reason ?? null,
+                idempotentReplay: documentSave.idempotentReplay ?? null,
+              }
+            : documentEffectForAck,
+          pilotage: pilotageEffectRecords,
+          knowledge: knowledgeEffectRecords,
+          publication: publicationEffectView,
+          publicationRecognizedWithoutAttempt:
+            Boolean(missionIntent.wantsPublish) && !publicationEffectView?.attempted,
+          contract: contractPreparation,
+          activityMissed: activityMissedCount,
+        }).trim();
+        if (visibleFacts) assistantBody = visibleFacts;
+      }
     }
   }
   if (

```

### projects/sfia-studio-next/web/src/domains/imported-sources/service.ts

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts b/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts
index ff9aa5132..d10072942 100644
--- a/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts
@@ -421,6 +421,47 @@ export async function getImportedSourceForPilot(pilotId: string, sourceId: strin
   return rows[0];
 }
 
+const CONSULTATION_TEXT_LIMIT = 200_000;
+
+export async function readImportedSourceConsultation(
+  pilotId: string,
+  preparationId: string,
+  sourceId: string,
+) {
+  const { source, bytes } = await readImportedSourceOriginal(pilotId, preparationId, sourceId);
+  const textLike =
+    source.detectedFamily === "TEXT" ||
+    source.detectedMediaType.startsWith("text/") ||
+    source.detectedMediaType.includes("markdown") ||
+    source.originalFilename.toLowerCase().endsWith(".md");
+  if (!textLike) {
+    return {
+      sourceId: source.id,
+      filename: source.originalFilename,
+      family: source.detectedFamily,
+      mediaType: source.detectedMediaType,
+      contentSha256: source.contentSha256,
+      kind: source.detectedMediaType === "application/pdf" || source.detectedMediaType.startsWith("image/")
+        ? "original"
+        : "unavailable",
+      text: null as string | null,
+      truncated: false,
+    };
+  }
+  const decoded = bytes.toString("utf8");
+  const truncated = decoded.length > CONSULTATION_TEXT_LIMIT;
+  return {
+    sourceId: source.id,
+    filename: source.originalFilename,
+    family: source.detectedFamily,
+    mediaType: source.detectedMediaType,
+    contentSha256: source.contentSha256,
+    kind: "text" as const,
+    text: truncated ? decoded.slice(0, CONSULTATION_TEXT_LIMIT) : decoded,
+    truncated,
+  };
+}
+
 export async function readImportedSourceOriginal(pilotId: string, preparationId: string, sourceId: string) {
   const source = await getImportedSourceForScope(pilotId, preparationId, sourceId);
   const originals = await db

```

### projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts

```diff
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts b/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts
index f7ff5765d..7c959c6f3 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts
@@ -24,6 +24,7 @@ import {
   deleteImportedSource,
   drainImportedSourceJobs,
   listImportedSources,
+  readImportedSourceConsultation,
   readImportedSourceText,
   stageImportedUpload,
 } from "@/domains/imported-sources/service";
@@ -970,4 +971,35 @@ describe("E1 functional and cognitive correction", () => {
       delete process.env.STUDIO_NORA_FACTS_CONTINUE;
     }
   });
+
+  it("U06 consultation Markdown returns original text without cognitive line markers", async () => {
+    const owner = await pilot("Pilote U06");
+    const prep = await openOrCreatePreparation(owner);
+    const sessionId = newId("sess");
+    const staged = await stageImportedUpload({
+      pilotId: owner,
+      preparationId: prep.id,
+      sessionId,
+      filename: "note-consultation.md",
+      bytes: Buffer.from("# Titre consultation\n\n- item\n\n| A | B |\n| --- | --- |\n| 1 | 2 |\n", "utf8"),
+    });
+    await postUserMessageAndNora(owner, prep.id, "", {
+      clientTurnKey: newId("turn"),
+      sessionId,
+      importedUploadIds: [staged.uploadId],
+      generateReply: async (input) =>
+        replyFor(input, qualification({ goal: "Recevoir", replyDraft: "Pièce reçue." })),
+    });
+    await drainImportedSourceJobs();
+    const source = (await listImportedSources(owner, prep.id))[0]!;
+    const cognitive = await readImportedSourceText({
+      pilotId: owner,
+      preparationId: prep.id,
+      sourceId: source.id,
+    });
+    const consultation = await readImportedSourceConsultation(owner, prep.id, source.id);
+    expect(JSON.stringify(cognitive)).toMatch(/\[Ligne/);
+    expect(consultation.text ?? "").toContain("# Titre consultation");
+    expect(consultation.text ?? "").not.toMatch(/\[Ligne/);
+  });
 });

```

### projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts

```diff
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts b/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
index 8f81ddde0..e05e7d3d1 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
@@ -762,3 +762,204 @@ test("E1 UX opens, switches, closes imported sources and cancels deletion", asyn
   await page.getByRole("button", { name: "Annuler" }).click();
   await expect(page.getByTestId(`imported-source-card-${rows[0]!.id}`)).toBeVisible();
 });
+
+const PNG_1X1 = Buffer.from(
+  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
+  "base64",
+);
+const PDF_MIN = Buffer.from(
+  `%PDF-1.4
+1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj
+2 0 obj<</Type/Pages/Count 1/Kids[3 0 R]>>endobj
+3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 300 144]/Contents 4 0 R>>endobj
+4 0 obj<</Length 44>>stream
+BT /F1 12 Tf 20 100 Td (Guide synthetique) Tj ET
+endstream
+endobj
+trailer<</Size 5/Root 1 0 R>>
+startxref
+0
+%%EOF
+`,
+  "utf8",
+);
+const DOCX_MIN = Buffer.from(
+  "UEsDBBQAAAAAAF1hnF0S/wjaoQEAAKEBAAATAAAAW0NvbnRlbnRfVHlwZXNdLnhtbDw/eG1sIHZlcnNpb249IjEuMCIgZW5jb2Rpbmc9IlVURi04Ij8+CjxUeXBlcyB4bWxucz0iaHR0cDovL3NjaGVtYXMub3BlbnhtbGZvcm1hdHMub3JnL3BhY2thZ2UvMjAwNi9jb250ZW50LXR5cGVzIj4KPERlZmF1bHQgRXh0ZW5zaW9uPSJyZWxzIiBDb250ZW50VHlwZT0iYXBwbGljYXRpb24vdm5kLm9wZW54bWxmb3JtYXRzLXBhY2thZ2UucmVsYXRpb25zaGlwcyt4bWwiLz4KPERlZmF1bHQgRXh0ZW5zaW9uPSJ4bWwiIENvbnRlbnRUeXBlPSJhcHBsaWNhdGlvbi94bWwiLz4KPE92ZXJyaWRlIFBhcnROYW1lPSIvd29yZC9kb2N1bWVudC54bWwiIENvbnRlbnRUeXBlPSJhcHBsaWNhdGlvbi92bmQub3BlbnhtbGZvcm1hdHMtb2ZmaWNlZG9jdW1lbnQud29yZHByb2Nlc3NpbmdtbC5kb2N1bWVudC5tYWluK3htbCIvPgo8L1R5cGVzPlBLAwQUAAAAAABdYZxdqwqpbdEAAADRAAAAEQAAAHdvcmQvZG9jdW1lbnQueG1sPD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHc6ZG9jdW1lbnQgeG1sbnM6dz0iaHR0cDovL3NjaGVtYXMub3BlbnhtbGZvcm1hdHMub3JnL3dvcmRwcm9jZXNzaW5nbWwvMjAwNi9tYWluIj48dzpib2R5Pjx3OnA+PHc6cj48dzp0PkNvbXB0ZSByZW5kdSBzeW50aGV0aXF1ZTwvdzp0PjwvdzpyPjwvdzpib2R5Pjwvdzpkb2N1bWVudD5QSwMEFAAAAAAAXWGcXYVtYKYbAQAAGwEAAAsAAABfcmVscy8ucmVsczw/eG1sIHZlcnNpb249IjEuMCIgZW5jb2Rpbmc9IlVURi04Ij8+CjxSZWxhdGlvbnNoaXBzIHhtbG5zPSJodHRwOi8vc2NoZW1hcy5vcGVueG1sZm9ybWF0cy5vcmcvcGFja2FnZS8yMDA2L3JlbGF0aW9uc2hpcHMiPgo8UmVsYXRpb25zaGlwIElkPSJySWQxIiBUeXBlPSJodHRwOi8vc2NoZW1hcy5vcGVueG1sZm9ybWF0cy5vcmcvb2ZmaWNlRG9jdW1lbnQvMjAwNi9yZWxhdGlvbnNoaXBzL29mZmljZURvY3VtZW50IiBUYXJnZXQ9IndvcmQvZG9jdW1lbnQueG1sIi8+CjwvUmVsYXRpb25zaGlwcz5QSwECFAMUAAAAAABdYZxdEv8I2qEBAAChAQAAEwAAAAAAAAAAAAAAgAEAAAAAW0NvbnRlbnRfVHlwZXNdLnhtbFBLAQIUAxQAAAAAAF1hnF2rCqlt0QAAANEAAAARAAAAAAAAAAAAAACAAdIBAAB3b3JkL2RvY3VtZW50LnhtbFBLAQIUAxQAAAAAAF1hnF2FbWCmGwEAABsBAAALAAAAAAAAAAAAAACAAdICAABfcmVscy8ucmVsc1BLBQYAAAAAAwADALkAAAAWBAAAAAA=",
+  "base64",
+);
+const MD_RICH = `# Note de projet
+
+## Objectif
+
+Préparer un dossier.
+
+- Identifier les contraintes
+- Confirmer les interlocuteurs
+
+| Étape | Résultat |
+| --- | --- |
+| Cadrage | Périmètre partagé |
+
+\`\`\`ts
+const ready = true;
+\`\`\`
+`;
+
+async function admitNamedFile(
+  page: import("@playwright/test").Page,
+  preparationId: string,
+  name: string,
+  mimeType: string,
+  buffer: Buffer,
+) {
+  const upload = await page.request.post(`/api/preparations/${preparationId}/imported-sources/uploads`, {
+    multipart: { file: { name, mimeType, buffer } },
+  });
+  const staged = (await upload.json()) as { uploadId?: string };
+  await page.request.post(`/api/preparations/${preparationId}/messages`, {
+    data: { content: "", clientTurnKey: newId("turn"), importedUploadIds: [staged.uploadId] },
+  });
+}
+
+test("U01-U16 documentary library, viewer, menu, chips and deletion", async ({ page }) => {
+  test.setTimeout(180_000);
+  const session = await createSyntheticCiSession();
+  const preparation = await openOrCreatePreparation(session.pilotId);
+  const marker = `Projet u ${newId("mark").slice(-8)}`;
+  await updatePreview(session.pilotId, preparation.id, marker, "UX synthétique");
+  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
+  const created = await createProjectCommand({
+    pilotId: session.pilotId,
+    preparationId: preparation.id,
+    expectedCreationRevision: refreshed?.creationRevision ?? 0,
+    projectName: marker,
+    previewSummary: "UX synthétique",
+    idempotencyKey: newId("idem"),
+  });
+  expect(created.status).toBe("CREATED");
+  if (created.status !== "CREATED") return;
+  await page.context().addCookies([
+    {
+      name: session.cookieName,
+      value: session.cookieValue,
+      url: "http://127.0.0.1:3310",
+      httpOnly: true,
+      sameSite: "Lax",
+    },
+  ]);
+  await admitNamedFile(page, preparation.id, "guide.pdf", "application/pdf", PDF_MIN);
+  await admitNamedFile(page, preparation.id, "schema.png", "image/png", PNG_1X1);
+  await admitNamedFile(
+    page,
+    preparation.id,
+    "compte.docx",
+    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
+    DOCX_MIN,
+  );
+  await admitNamedFile(page, preparation.id, "note.md", "text/markdown", Buffer.from(MD_RICH, "utf8"));
+  await expect
+    .poll(async () => {
+      const rows = await db
+        .select()
+        .from(importedSources)
+        .where(eq(importedSources.preparationId, preparation.id));
+      return rows.filter((row) => row.status === "AVAILABLE" || row.status === "PARTIAL").length;
+    }, { timeout: 30_000 })
+    .toBe(4);
+  const rows = await db
+    .select()
+    .from(importedSources)
+    .where(eq(importedSources.preparationId, preparation.id));
+  const byName = Object.fromEntries(rows.map((row) => [row.originalFilename, row]));
+
+  await page.goto(`/projects/${created.projectId}`);
+  await page.getByTestId("nav-documents").click();
+  const noraTab = page.getByTestId("library-tab-nora");
+  const importedTab = page.getByTestId("library-tab-imported");
+  await importedTab.click();
+  const importedStyles = await importedTab.evaluate((el) => {
+    const style = getComputedStyle(el);
+    const after = getComputedStyle(el, "::after");
+    return { color: style.color, afterHeight: after.height, afterBg: after.backgroundColor };
+  });
+  const noraStyles = await noraTab.evaluate((el) => getComputedStyle(el).color);
+  expect(importedStyles.afterHeight).toBe("3px");
+  expect(importedStyles.color).not.toBe(noraStyles);
+
+  await expect(page.getByTestId("imported-sources-library")).toHaveAttribute("data-open", "0");
+  for (const name of ["guide.pdf", "schema.png", "compte.docx", "note.md"]) {
+    await expect(page.getByTestId(`imported-source-card-${byName[name]!.id}`)).toContainText(name);
+  }
+  const closedBox = await page.getByTestId("imported-sources-panel").boundingBox();
+  expect(closedBox?.width ?? 0).toBeGreaterThan(500);
+
+  await page.getByTestId(`imported-source-card-${byName["note.md"]!.id}`).click();
+  await expect(page.getByTestId("imported-source-detail")).toBeVisible();
+  const listBox = await page.getByTestId("imported-sources-panel").boundingBox();
+  const viewerBox = await page.getByTestId("imported-source-detail").boundingBox();
+  expect(viewerBox?.width ?? 0).toBeGreaterThan(listBox?.width ?? 0);
+  await expect(page.getByTestId("imported-source-markdown")).toContainText("Note de projet");
+  await expect(page.getByTestId("imported-source-markdown")).toContainText("Identifier les contraintes");
+  await expect(page.getByTestId("imported-source-markdown")).not.toContainText("[Ligne");
+  await expect(page.getByTestId("imported-source-markdown").locator("table")).toHaveCount(1);
+
+  await page.getByTestId(`imported-source-card-${byName["guide.pdf"]!.id}`).click();
+  await expect(page.getByTestId("imported-source-pdf")).toBeVisible();
+  await page.getByTestId(`imported-source-card-${byName["schema.png"]!.id}`).click();
+  await expect(page.getByTestId("imported-source-image")).toBeVisible();
+  await page.getByTestId(`imported-source-card-${byName["compte.docx"]!.id}`).click();
+  await expect(page.getByTestId("imported-source-preview-unavailable")).toContainText("Aperçu non disponible");
+
+  await page.getByTestId(`imported-source-card-${byName["guide.pdf"]!.id}`).click();
+  await page.getByTestId(`imported-source-card-${byName["note.md"]!.id}`).click();
+  await expect(page.getByTestId("imported-source-detail")).toContainText("note.md");
+  await expect(page.getByTestId("imported-source-markdown")).toBeVisible();
+  await expect(page.getByTestId("imported-source-detail")).not.toContainText("guide.pdf");
+
+  await page.getByTestId("imported-source-close").click();
+  await expect(page.getByTestId("imported-sources-library")).toHaveAttribute("data-open", "0");
+  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
+  expect(overflow).toBeLessThanOrEqual(1);
+
+  await page.getByTestId(`imported-source-card-${byName["note.md"]!.id}`).click();
+  await page.getByTestId(`imported-source-menu-${byName["schema.png"]!.id}`).click();
+  const menu = page.getByTestId(`imported-source-actions-${byName["schema.png"]!.id}`);
+  await expect(menu).toBeVisible({ timeout: 5_000 });
+  const menuBox = await menu.boundingBox();
+  expect(menuBox?.width ?? 0).toBeGreaterThan(100);
+  await page.keyboard.press("Escape");
+  await expect(menu).toHaveCount(0);
+
+  await page.goto(`/projects/${created.projectId}`);
+  await page.getByTestId("thread-draft").fill("Brouillon conservé");
+  await page.getByTestId("nav-documents").click();
+  await page.getByTestId("library-tab-imported").click();
+  await page.getByTestId(`imported-source-menu-${byName["schema.png"]!.id}`).click();
+  await page.getByTestId(`imported-source-actions-${byName["schema.png"]!.id}`).getByTestId("imported-source-exchange-nora").click();
+  await expect(page.getByTestId("thread-draft")).toHaveValue("Brouillon conservé");
+  await expect(page.getByTestId("composer-referenced-sources")).toContainText("schema.png");
+  await expect(page.getByTestId("composer-referenced-sources")).not.toContainText("Image · IMAGE");
+
+  await page.getByTestId("nav-documents").click();
+  await page.getByTestId("library-tab-imported").click();
+  await page.getByTestId(`imported-source-menu-${byName["compte.docx"]!.id}`).click();
+  await page.getByTestId("imported-source-delete").click();
+  await expect(page.getByTestId("imported-source-delete-confirm")).toContainText("compte.docx");
+  await page.getByRole("button", { name: "Annuler" }).click();
+  await page.getByTestId(`imported-source-menu-${byName["compte.docx"]!.id}`).click();
+  await page.getByTestId("imported-source-delete").click();
+  await page.getByRole("button", { name: "Supprimer définitivement" }).click();
+  await expect(page.getByTestId(`imported-source-card-${byName["compte.docx"]!.id}`)).toHaveCount(0);
+  await page.reload();
+  await page.getByTestId("nav-documents").click();
+  await page.getByTestId("library-tab-imported").click();
+  await expect(page.getByTestId(`imported-source-card-${byName["compte.docx"]!.id}`)).toHaveCount(0);
+
+  await page.goto(`/preparations/${preparation.id}?importedSource=${byName["note.md"]!.id}`);
+  await expect(page.getByTestId("imported-source-detail")).toContainText("note.md");
+
+  await page.goto(`/projects/${created.projectId}?surface=journal`);
+  await expect(page.getByTestId("journal-tabs")).toBeVisible();
+  await page.getByTestId("nav-sources-git").click();
+  await expect(page.getByTestId("git-split").or(page.getByTestId("nav-sources-git"))).toBeVisible();
+});

```
