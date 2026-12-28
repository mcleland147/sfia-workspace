# Review Pack FULL — ML5 E1 finitions ciblées et reprise sûre des pièces

Date : 2026-12-28T15:17:59
Cycle : C08 — Delivery / implémentation
Supports : C04, C09, C10, C12, C15
Profil : Critical
Typologie : INC + EVOL
Branche projet : `fix/next-ml5-consolidation-e1-a`
HEAD initial : `c9cfc3abc3c11734dd20946a30c87095586b8e54`
HEAD final : `52c5b51a40f8291af37c6306588cec33c1067531`
Code servi : `fd53645cc232645358bac8e1ad9d3955e80022e2`
Arbre web : `2e9a961b9fb5ee442090dc1970d39349208993f1`
origin/main : `dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de`
Branche documentaire lue, non fusionnée : `docs/next-ml5-consolidation-e@84bf77be60bbe4a6eaa53a5ac3d808bfc7706964`
Handoff précédent : `ce9945c418231b2184ab29a483b90d555b801930`

## Verdict proposé

READY FOR INDEPENDENT REVIEW AND MORRIS INTEGRATED RECETTE

DEV DELIVERED.
RECETTE DELIVERED.
TARGETED VISUAL REVIEW PENDING.
E1 INTEGRATED QUALIFICATION PENDING.
E1 NOT ACCEPTED.
E2 NOT STARTED.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.

## Git Truth

Worktree `/Users/morris/Projects/sfia-wt-next-ml5-e1-a`. Branche et HEAD initiaux conformes. Worktree propre hors `.tmp-sfia-review/`. Aucun fichier staged au départ. origin/main inchangé. Blobs documentaires `suivi-travaux.md` `f8896d4328b55d664538b3078713515d239d770e` et `dossier-architecture.md` `7eaaf770eab823e664c855628638a97028f8d598` vérifiés. Handoff précédent blob `b7cf22a31fe5cbc473cf2ae23827cd141c1fbfc2`.

## ENV-01

Politique blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`. DEV `:3100`, RECETTE `:3200`, CI `:5436`. Schéma 035. DEV précédent `rjL5uLjrDQoP5aSPnwm6o`. RECETTE précédente `Z_ZwYIfWwciiLCfDxJDoA`. Réserve cookies same-host conservée ; mitigation profils navigateur séparés. Verdict : ENV ROUTING COMPLETE.

## Sources lues

- method/sfia-fast-track/core/sfia-cycle-routing-guide.md
- prompts/templates/sfia-cycle-execution-template.md
- method/sfia-fast-track/core/sfia-rules-and-guardrails.md
- docs/architecture/sfia-delivery-pipeline.md
- docs/architecture/2026-06-27-sfia-decision-engine.md
- projects/sfia-studio-next/governance/* et décisions Nora/RECETTE
- conception-fonctionnelle/continuite-cognitive-et-fonctionnelle-du-projet.md
- architecture-technique/e1-continuite-cognitive-as-built.md
- construction/delivery-history.md
- suivi-travaux.md §4.10, §5.1, §7 depuis `84bf77be`
- dossier-architecture.md §3.2.1
- handoff précédent `ce9945c4`
- composants réellement utilisés : ImportedSourcesLibrary, ImportedSourceChip, NoraSharedComposer, PdfViewer, GitPreviewUnavailable, pages SAS/Travail

## Diagnostic

Le socle 100 % puis 30/70 était favorable. Écarts confirmés :
1. Bouton ⋯ rétrécissable.
2. PDF iframe hauteur minimale ; zoom d'en-tête sans effet sur l'iframe.
3. Fallback Office réduit à une phrase.
4. Glyphes textuels ; référence PDF projetée TEXT.
5. `restorePendingComposerPayload` écrasait les listes courantes.
6. Fallback SAS `content || fallback` et ACK non corrélé.

## Corrections

- Menus 42×42 non rétrécissables.
- PDF via `PdfViewer` existant (pdfjs déjà présent), zoom d'en-tête lié au canvas.
- Image hauteur utile, proportions, Ajuster.
- Fallback Sources Git « Aperçu indisponible » + téléchargement original.
- Pictogrammes SVG ; family de référence conservée.
- Restauration : si des pièces courantes existent, elles sont conservées.
- SAS : brouillon courant distinct conservé ; ACK n'efface que le texte soumis.

Aucun nouveau moteur Office, aucune nouvelle dépendance.

## Fichiers

Créés : aucun module de production.
Modifiés : voir diff ci-dessous, plus as-built et delivery-history.

## Validations

- DET unit E1 10/10, PDF viewer authorization 12/12
- PG E1 14/14 dont U16
- CI canonique 64/64
- Navigateur 13/13 dont U01-U16, U05 délai consultation, E-ANO-014.b pièce ajoutée après rejet
- DEV navigateur réel : liste 100 %, pictogrammes, menus uniformes, PDF zoom 100 % → 125 % canvas 300→375, Markdown sans `[Ligne n]`, référence PDF `data-format=pdf`
- LIVE Nora / REAL GitHub-Cursor : NOT RUN
- F05 PARTIAL historique

CI snapshot `synthetic_commit=be08872e2898c7cef283644683e6c6127464c2f0
synthetic_tree=adcfe59ea00ade7bce42a9ec111b21c3a9672668`

## Livraison

DEV `:3100` build `xmOzjVxzw5dl1qtOYaOmn`, digest `7bb1a9629e68fb6dda863fce85555074ffcb19892e7b3ad5c69bad3484da8c53`, PID 72250, worktree projet.
RECETTE `:3200` build `wCT7irnJvjmJ8orGDcYv-`, worktree `sfia-wt-recette-fd53645cc`, PID 74455.
Même code `fd53645cc` et arbre web `2e9a961b`.
Sauvegarde `recette-pre-ml5-e1-finishing-20261228T141609Z.dump` SHA-256 `f3c636969b0ed51b2532d490f86902e6dc63e9f729d4b7d2209e9a4c60d45542`.
Restore isolé `:5435` : 36/207/3/1281 identiques à RECETTE live.
Compteur imported_sources 3 après suppression Morris de B1 en revue précédente.

## Réserves

- Revue visuelle ciblée Morris pending.
- Qualification cognitive intégrée Morris pending.
- F05 PARTIAL.
- Fallback Office observé en CI ; pas de DOCX synthétique présent sur le projet DEV visuel.
- U16 PG : continuation échouée après un acquis confirmé accompagné d'un effet refusé, afin que la continuation reste requise. Un acquis seul confirmé peut conserver la réponse primaire.
- DETERMINISTIC PROVEN n'est pas BEHAVIOR PROVEN.
- Cookies same-host : réserve historique.

## Fake / Real

Applicable : oui. Fixtures synthétiques et frontières simulées pour reprise, admission, présentation, restitution. LIVE Nora différé RECETTE Morris. REAL GitHub/Cursor hors scope.

## Contenu complet — ImportedSourceChip.tsx

```tsx
"use client";

export function importedSourceFamilyLabel(family?: string | null, filename?: string | null) {
  const name = (filename ?? "").toLowerCase();
  if (family === "IMAGE" || /\.(png|jpe?g|webp|gif)$/.test(name)) return "Image";
  if (family === "PDF" || name.endsWith(".pdf")) return "PDF";
  if (name.endsWith(".md") || name.endsWith(".markdown")) return "Markdown";
  return "Document";
}

export function importedSourceFormatKind(family?: string | null, filename?: string | null) {
  const name = (filename ?? "").toLowerCase();
  if (family === "PDF" || name.endsWith(".pdf")) return "pdf";
  if (family === "IMAGE" || /\.(png|jpe?g|webp|gif)$/.test(name)) return "image";
  if (name.endsWith(".md") || name.endsWith(".markdown")) return "markdown";
  if (family === "WORD" || /\.(docx?|odt)$/.test(name)) return "word";
  if (family === "SPREADSHEET" || /\.(xlsx?|ods|csv)$/.test(name)) return "sheet";
  if (family === "PRESENTATION" || /\.(pptx?|odp)$/.test(name)) return "slides";
  if (family === "TEXT") return "text";
  return "file";
}

export function ImportedSourceGlyph(props: { family?: string | null; filename?: string | null }) {
  const kind = importedSourceFormatKind(props.family, props.filename);
  return (
    <span className="imported-source-chip-glyph" data-format={kind} aria-hidden>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7">
        {kind === "image" ? (
          <>
            <rect x="3.5" y="5" width="17" height="14" rx="2" />
            <circle cx="9" cy="10" r="1.4" />
            <path d="M4 16.5 9 12l3.2 3.2L16 12l4 4.5" />
          </>
        ) : kind === "pdf" ? (
          <>
            <path d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5Z" />
            <path d="M14 3.5V8h4.5" />
            <path d="M8 13h8M8 16.5h5" />
          </>
        ) : kind === "markdown" || kind === "text" ? (
          <>
            <path d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5Z" />
            <path d="M14 3.5V8h4.5" />
            <path d="M8.5 15.5 10.5 12l2 3.5 2-3.5 2 3.5" />
          </>
        ) : (
          <>
            <path d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5Z" />
            <path d="M14 3.5V8h4.5" />
            <path d="M8 12.5h8M8 16h6" />
          </>
        )}
      </svg>
    </span>
  );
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
      <ImportedSourceGlyph family={props.family} filename={name} />
      <span className="imported-source-chip-body">
        <span className="imported-source-chip-name">{name}</span>
        <span className="imported-source-chip-meta">
          {importedSourceFamilyLabel(props.family, name)}
          {props.statusLabel ? ` · ${props.statusLabel}` : ""}
        </span>
      </span>
    </>
  );
  return (
    <div className="imported-source-chip" data-testid={props.testId} data-format={importedSourceFormatKind(props.family, name)}>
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

## Diff utile complet depuis c9cfc3abc

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md b/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
index e3cb7d5bb..3c4d2fb95 100644
--- a/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
+++ b/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
@@ -3,6 +3,14 @@
 Statut : DOCUMENTED as-built — NO RELEASE. Ne remplace pas le contrat fonctionnel
 `conception-fonctionnelle/continuite-cognitive-et-fonctionnelle-du-projet.md`.
 
+## Finitions ciblées E1 après deuxième revue visuelle (28/12/2026)
+
+- La liste reste à 100 % sans document ouvert, puis 30/70 à l'ouverture, avec fermeture X. Les boutons ⋯ ont une largeur et une hauteur fixes ; le nom long reste flexible.
+- Le lecteur PDF réemploie `PdfViewer` (pdfjs déjà présent). Les commandes Zoom − / Zoom + de l'en-tête changent réellement l'échelle du canvas. L'image occupe la hauteur utile, conserve ses proportions, et revient à l'ajustement.
+- Les formats sans aperçu réemploient le panneau « Aperçu indisponible » de Sources Git, avec pictogramme, explication et téléchargement de l'original.
+- Les glyphes textuels sont remplacés par des pictogrammes SVG. Une référence PDF n'est plus projetée en TEXT. Le filename n'est qu'un fallback de présentation.
+- La restauration d'un tour capturé ne remplace plus les pièces déjà présentes dans le compositeur. Le brouillon courant distinct du snapshot soumis est conservé. L'ACK n'efface le brouillon que s'il correspond encore au texte soumis.
+
 ## Reprise corrective UX/UI E1 après revue visuelle FAIL (28/12/2026)
 
 - Les onglets de bibliothèque réemploient `journal-tabs` / `journal-tab` et définissent les tokens `--journal-*` dans `.document-library`, hors du seul contexte Journal.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 750315a34..bca725d99 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 28/12/2026 — reprise corrective UX/UI E1 après revue visuelle FAIL
+## ÉTAT COURANT — 28/12/2026 — finitions ciblées E1 et reprise sûre des pièces
+
+MACRO-LOT E1 NOT ACCEPTED. Finitions menu, lecteur PDF/image, fallback Office, pictogrammes et reprise compositeur. Candidat code `fd53645cc232645358bac8e1ad9d3955e80022e2`, arbre web `2e9a961b9fb5ee442090dc1970d39349208993f1`. DEV `http://127.0.0.1:3100` build `xmOzjVxzw5dl1qtOYaOmn`, digest `7bb1a9629e68fb6dda863fce85555074ffcb19892e7b3ad5c69bad3484da8c53`. RECETTE `http://127.0.0.1:3200` build `wCT7irnJvjmJ8orGDcYv-`, worktree `sfia-wt-recette-fd53645cc`, PID 74455. Schéma 035 inchangé. CI 64/64, navigateur 13/13. Sauvegarde RECETTE `recette-pre-ml5-e1-finishing-20261228T141609Z.dump` SHA-256 `f3c636969b0ed51b2532d490f86902e6dc63e9f729d4b7d2209e9a4c60d45542`, restore isolé vérifié, compteurs 36/207/3/1281 conservés. LIVE métier NOT RUN. Revue visuelle ciblée Morris pending. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 28/12/2026 — reprise corrective UX/UI E1 après revue visuelle FAIL
 
 MACRO-LOT E1 NOT ACCEPTED. Réemploi Journal / Sources Git / cartes Documents / chips compactes. Candidat code `04d5562244d28786e5c50b02aa9c8c2e3720b8ff`, arbre web `1d81f4fa4a3147a9ad6f8cb7a98a844b19fea178`. DEV `http://127.0.0.1:3100` build `rjL5uLjrDQoP5aSPnwm6o`, digest `9ce010434b222ae42acac0fe8b6bc5da326d2201b57ed0a55f8bcd71ede69bed`. RECETTE `http://127.0.0.1:3200` build `Z_ZwYIfWwciiLCfDxJDoA`, worktree `sfia-wt-recette-04d556224`, PID 80701. Schéma 035 inchangé. CI 63/63, navigateur 12/12. Sauvegarde RECETTE `recette-pre-ml5-e1-visual-20261228T120342Z.dump` SHA-256 `ebbc2aeedee4e4b993d7f4b4781994c821fb60838d199743b371ac2ec644d50f`, restore isolé vérifié, compteurs 36/207/4/1281 conservés. LIVE métier NOT RUN. Revue visuelle Morris pending. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.
 
diff --git a/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx b/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
index 311faf614..7cd2de23d 100644
--- a/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
@@ -421,7 +421,14 @@ export default function PreparationPage() {
         restoredPending = null;
       }
       if (restoredPending?.payloadCaptured === true && restoredPending.content != null) {
-        setDraft(restoredPending.content);
+        const currentDraft =
+          sessionStorage.getItem(`sfia.prep.draft-fallback:${preparationId}`) ??
+          (record?.pilotId === sessionPilotId ? record.text : null);
+        setDraft(
+          currentDraft && restoredPending.content && currentDraft !== restoredPending.content
+            ? currentDraft
+            : restoredPending.content || currentDraft || "",
+        );
         restorePendingComposerPayload(preparationId, restoredPending);
         messageTurnKeyRef.current = {
           content:
@@ -442,8 +449,7 @@ export default function PreparationPage() {
         setDraft(record.text);
         draftVersionRef.current = record.version;
       } else if (!sessionStorage.getItem(prepPendingStorageKey(preparationId))) {
-        setDraft("");
-        draftVersionRef.current = 0;
+        setDraft((current) => current);
       }
     } else {
       try {
@@ -508,7 +514,12 @@ export default function PreparationPage() {
       if (!rawPending) return;
       const restoredPending = JSON.parse(rawPending) as ThreadPendingTurn;
       if (restoredPending.payloadCaptured !== true) return;
-      setDraft(restoredPending.content || sessionStorage.getItem(`sfia.prep.draft-fallback:${preparationId}`) || "");
+      const currentDraft = sessionStorage.getItem(`sfia.prep.draft-fallback:${preparationId}`);
+      setDraft(
+        currentDraft && restoredPending.content && currentDraft !== restoredPending.content
+          ? currentDraft
+          : restoredPending.content || currentDraft || "",
+      );
       restorePendingComposerPayload(preparationId, restoredPending);
       messageTurnKeyRef.current = {
         content:
@@ -597,7 +608,8 @@ export default function PreparationPage() {
     setNoraActivity("preparing");
     setLiveActivityEvents([]);
     setLiveActivityHeadline("Nora prépare une réponse…");
-    let text = draft.trim();
+    let text = draft.trim() || sessionStorage.getItem(`sfia.prep.draft-fallback:${preparationId}`) || "";
+    text = text.trim();
     let turnIdentity = composerTurnIdentity({
       text,
       uploadIds: pendingUploads,
@@ -651,6 +663,7 @@ export default function PreparationPage() {
         sourceId: row.sourceId,
         expectedSha256: row.contentSha256,
         filename: row.filename,
+        family: row.family,
       }));
     const rememberPrepPending = () => {
       const pending: ThreadPendingTurn = {
@@ -746,10 +759,14 @@ export default function PreparationPage() {
       }, res.status);
       if (admission.status === "ADMITTED") {
         messageTurnKeyRef.current = null;
-        setDraft("");
-        if (pilotId) {
-          clearPrepComposerDraft({ pilotId, preparationId });
-          draftVersionRef.current = 0;
+        setDraft((current) => (current.trim() === text ? "" : current));
+        const fallback = sessionStorage.getItem(`sfia.prep.draft-fallback:${preparationId}`);
+        if (fallback == null || fallback.trim() === text) {
+          sessionStorage.removeItem(`sfia.prep.draft-fallback:${preparationId}`);
+          if (pilotId) {
+            clearPrepComposerDraft({ pilotId, preparationId });
+            draftVersionRef.current = 0;
+          }
         }
         clearAcknowledgedImportedUploads(preparationId, submittedUploads);
         clearAcknowledgedReferencedSources(
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 8d42056aa..a232a5fb5 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -2599,14 +2599,16 @@ export default function ProjectPage() {
       );
       setMessages(j.messages ?? []);
       setDocuments(docs);
+      let restoredCurrentDraft = false;
       if (sessionPilotId) {
         const record = readComposerDraft({
           pilotId: sessionPilotId,
           projectId: params.projectId,
         });
-        if (record?.text && record.pilotId === sessionPilotId) {
-          setDraft(record.text);
+        if (record && record.pilotId === sessionPilotId) {
+          setDraft(record.text ?? "");
           draftVersionRef.current = record.version;
+          restoredCurrentDraft = true;
         } else {
           setDraft("");
           draftVersionRef.current = 0;
@@ -2838,7 +2840,7 @@ export default function ProjectPage() {
         const pendingPrepId = (j.preparation?.id as string | undefined) ?? null;
         if (pending.payloadCaptured === true && pendingPrepId) {
           restorePendingComposerPayload(pendingPrepId, pending);
-          setDraft(pending.content);
+          if (!restoredCurrentDraft) setDraft(pending.content);
           window.dispatchEvent(new Event("sfia-restore-composer-payload"));
           window.dispatchEvent(new Event("sfia-reference-imported-source"));
         }
@@ -3447,6 +3449,7 @@ export default function ProjectPage() {
         sourceId: row.sourceId,
         expectedSha256: row.contentSha256,
         filename: row.filename,
+        family: row.family,
       })),
       unresolvedPendingClientTurnKey: pendingBefore?.clientTurnKey ?? null,
       forceNewCognitiveWork: opts?.forceNewCognitiveWork === true,
diff --git a/projects/sfia-studio-next/web/src/components/documents/PdfViewer.tsx b/projects/sfia-studio-next/web/src/components/documents/PdfViewer.tsx
index 6df001153..aa7576fcb 100644
--- a/projects/sfia-studio-next/web/src/components/documents/PdfViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/documents/PdfViewer.tsx
@@ -18,10 +18,17 @@ export type PdfViewerProps = {
    * `/api/web/pdf-viewer/*` re-checks session, project habilitation, lane, and work scope.
    */
   viewerToken?: string;
+  /**
+   * Same-origin authorized preview URL. Session cookies apply.
+   * Never use for ad-hoc third-party URLs.
+   */
+  src?: string;
   title?: string;
   /** 1-based initial page when citing. */
   initialPage?: number;
   className?: string;
+  zoom?: number;
+  onZoomChange?: (zoom: number) => void;
 };
 
 async function resolvePdfBytes(props: PdfViewerProps): Promise<Uint8Array> {
@@ -38,6 +45,13 @@ async function resolvePdfBytes(props: PdfViewerProps): Promise<Uint8Array> {
     }
     return new Uint8Array(await res.arrayBuffer());
   }
+  if (props.src?.trim()) {
+    const res = await fetch(props.src.trim(), { credentials: "same-origin", cache: "no-store" });
+    if (!res.ok) {
+      throw new Error(`VIEWER_HTTP_${res.status}`);
+    }
+    return new Uint8Array(await res.arrayBuffer());
+  }
   if (!props.base64?.trim()) {
     throw new Error("PDF_SOURCE_MISSING");
   }
@@ -51,7 +65,7 @@ export function PdfViewer(props: PdfViewerProps) {
   const canvasRef = useRef<HTMLCanvasElement | null>(null);
   const [pageCount, setPageCount] = useState(0);
   const [page, setPage] = useState(Math.max(1, props.initialPage ?? 1));
-  const [zoom, setZoom] = useState(1);
+  const [uncontrolledZoom, setUncontrolledZoom] = useState(1);
   const [error, setError] = useState<string | null>(null);
   const [query, setQuery] = useState("");
   const [hitNote, setHitNote] = useState<string | null>(null);
@@ -63,7 +77,15 @@ export function PdfViewer(props: PdfViewerProps) {
   const renderGen = useRef(0);
   const sourceKey = props.viewerToken
     ? `token:${props.viewerToken}`
-    : `b64:${props.base64?.slice(0, 64) ?? ""}`;
+    : props.src
+      ? `src:${props.src}`
+      : `b64:${props.base64?.slice(0, 64) ?? ""}`;
+  const zoom = props.zoom ?? uncontrolledZoom;
+  const setZoom = (next: number | ((current: number) => number)) => {
+    const value = typeof next === "function" ? next(zoom) : next;
+    if (props.onZoomChange) props.onZoomChange(value);
+    else setUncontrolledZoom(value);
+  };
 
   useEffect(() => {
     let cancelled = false;
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
index 64e7668ad..f51df6576 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
@@ -105,6 +105,7 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
   }, [scopeKey]);
 
   useEffect(() => {
+    if (uploads.length === 0 && readComposerUploads(scopeKey).length > 0) return;
     persistComposerUploads(scopeKey, uploads);
   }, [scopeKey, uploads]);
 
@@ -144,19 +145,21 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
           detectedFamily?: string;
           refusalMessage?: string;
         };
-        setUploads((prev) =>
-          prev.map((item) =>
+        setUploads((prev) => {
+          const next = prev.map((item) =>
             item.localId === localId
               ? {
                   ...item,
                   uploadId: body.uploadId,
                   family: body.detectedFamily,
-                  status: body.status === "STAGED" ? "staged" : "refused",
+                  status: body.status === "STAGED" ? ("staged" as const) : ("refused" as const),
                   message: body.refusalMessage,
                 }
               : item,
-          ),
-        );
+          );
+          persistComposerUploads(scopeKey, next);
+          return next;
+        });
       } catch {
         setUploads((prev) =>
           prev.map((item) =>
@@ -175,7 +178,11 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
         { method: "DELETE" },
       ).catch(() => undefined);
     }
-    setUploads((prev) => prev.filter((row) => row.localId !== item.localId));
+    setUploads((prev) => {
+      const next = prev.filter((row) => row.localId !== item.localId);
+      persistComposerUploads(scopeKey, next);
+      return next;
+    });
   }
 
   async function emitSend() {
@@ -333,7 +340,7 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
             <li key={item.sourceId} data-status="referenced">
               <ImportedSourceChip
                 filename={item.filename}
-                family={/\.(png|jpe?g|webp|gif)$/i.test(item.filename) ? "IMAGE" : "TEXT"}
+                family={item.family}
                 onRemove={() => {
                   const next = referencedSources.filter((row) => row.sourceId !== item.sourceId);
                   writeReferencedImportedSources(scopeKey, next);
diff --git a/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts b/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
index 5a71ef114..c9f9d168d 100644
--- a/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
@@ -105,46 +105,64 @@ export function restorePendingComposerPayload(
   pending: {
     importedUploadIds?: string[];
     importedUploads?: Array<{ uploadId: string; filename: string; family?: string; byteSize?: number }>;
-    referencedImportedSources?: Array<{ sourceId: string; expectedSha256: string; filename?: string }>;
+    referencedImportedSources?: Array<{
+      sourceId: string;
+      expectedSha256: string;
+      filename?: string;
+      family?: string;
+    }>;
   },
 ) {
   const uploadIds = pending.importedUploadIds ?? [];
   if (uploadIds.length > 0) setPendingImportedUploadIds(scope, uploadIds);
-  const items =
-    pending.importedUploads && pending.importedUploads.length > 0
-      ? pending.importedUploads.map((row) => ({
-          localId: row.uploadId,
-          uploadId: row.uploadId,
-          filename: row.filename,
-          byteSize: row.byteSize ?? 0,
-          family: row.family,
-          status: "staged" as const,
-        }))
-      : uploadIds.map((uploadId) => {
-          const existing = readComposerUploads(scope).find((item) => item.uploadId === uploadId);
-          return {
-            localId: existing?.localId ?? uploadId,
+  const currentUploads = readComposerUploads(scope);
+  if (currentUploads.length === 0) {
+    const items =
+      pending.importedUploads && pending.importedUploads.length > 0
+        ? pending.importedUploads.map((row) => ({
+            localId: row.uploadId,
+            uploadId: row.uploadId,
+            filename: row.filename,
+            byteSize: row.byteSize ?? 0,
+            family: row.family,
+            status: "staged" as const,
+          }))
+        : uploadIds.map((uploadId) => ({
+            localId: uploadId,
             uploadId,
-            filename: existing?.filename && existing.filename !== uploadId ? existing.filename : existing?.filename || "Pièce jointe",
-            byteSize: existing?.byteSize ?? 0,
-            family: existing?.family,
+            filename: "Pièce jointe",
+            byteSize: 0,
             status: "staged" as const,
-          };
-        });
-  if (items.length > 0) persistComposerUploads(scope, items);
-  if ((pending.referencedImportedSources?.length ?? 0) > 0) {
-    writeReferencedImportedSources(
+          }));
+    if (items.length > 0) persistComposerUploads(scope, items);
+  } else {
+    persistComposerUploads(
       scope,
-      (pending.referencedImportedSources ?? []).map((row) => {
-        const existing = readReferencedImportedSources(scope).find((item) => item.sourceId === row.sourceId);
+      currentUploads.map((item) => {
+        const captured = pending.importedUploads?.find((row) => row.uploadId === item.uploadId);
         return {
-          sourceId: row.sourceId,
-          filename: row.filename || existing?.filename || row.sourceId,
-          contentSha256: row.expectedSha256,
+          ...item,
+          filename:
+            item.filename && item.filename !== item.uploadId
+              ? item.filename
+              : captured?.filename || item.filename,
+          family: item.family || captured?.family,
         };
       }),
     );
   }
+  const currentRefs = readReferencedImportedSources(scope);
+  if (currentRefs.length === 0 && (pending.referencedImportedSources?.length ?? 0) > 0) {
+    writeReferencedImportedSources(
+      scope,
+      (pending.referencedImportedSources ?? []).map((row) => ({
+        sourceId: row.sourceId,
+        filename: row.filename || row.sourceId,
+        contentSha256: row.expectedSha256,
+        family: row.family,
+      })),
+    );
+  }
 }
 
 export type ComposerAdmissionStatus = "ADMITTED" | "REJECTED" | "UNKNOWN";
@@ -195,6 +213,7 @@ export type ComposerReferencedImportedSource = {
   sourceId: string;
   filename: string;
   contentSha256: string;
+  family?: string;
 };
 
 const referencedByScope = new Map<string, ComposerReferencedImportedSource[]>();
@@ -214,7 +233,12 @@ export function readReferencedImportedSources(scope: string): ComposerReferenced
     if (!Array.isArray(parsed)) return [];
     const kept = parsed.filter(
       (row) => row && typeof row.sourceId === "string" && typeof row.filename === "string",
-    );
+    ).map((row) => ({
+      sourceId: row.sourceId,
+      filename: row.filename,
+      contentSha256: row.contentSha256,
+      family: row.family,
+    }));
     referencedByScope.set(scope, kept);
     return kept;
   } catch {
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 090a83a34..fd31a825c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -9222,6 +9222,8 @@ button.fig-travail-composer-plus {
   max-width: none;
   min-width: 0;
   flex: none;
+  min-height: 0;
+  height: calc(100vh - 240px);
 }
 .imported-library-list {
   display: flex;
@@ -9237,6 +9239,36 @@ button.fig-travail-composer-plus {
   min-height: 72px;
   padding: 14px 16px;
   gap: 12px;
+  min-width: 0;
+  flex: 1 1 auto;
+}
+.imported-library-menu-btn {
+  flex: 0 0 42px;
+  width: 42px;
+  height: 42px;
+  min-width: 42px;
+  min-height: 42px;
+  align-self: center;
+}
+.imported-library-media {
+  height: 100%;
+  min-height: 0;
+  overflow: auto;
+}
+.imported-library-media img {
+  display: block;
+  max-width: none;
+}
+.imported-source-detail .git-preview-body,
+[data-testid="imported-source-detail"] .git-preview-body {
+  display: flex;
+  flex-direction: column;
+  min-height: 0;
+  flex: 1 1 auto;
+}
+[data-testid="imported-source-detail"] {
+  min-height: 0;
+  height: 100%;
 }
 .imported-library-compact {
   min-height: 56px;
@@ -9291,8 +9323,6 @@ button.fig-travail-composer-plus {
   justify-content: center;
   background: #1e2544;
   color: #ada5ff;
-  font-size: 10px;
-  font-weight: 700;
 }
 .imported-source-chip-body {
   display: flex;
diff --git a/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourceChip.tsx b/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourceChip.tsx
index 2ddcd6cfa..391359d59 100644
--- a/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourceChip.tsx
+++ b/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourceChip.tsx
@@ -8,16 +8,51 @@ export function importedSourceFamilyLabel(family?: string | null, filename?: str
   return "Document";
 }
 
-export function importedSourceFamilyGlyph(family?: string | null, filename?: string | null) {
+export function importedSourceFormatKind(family?: string | null, filename?: string | null) {
   const name = (filename ?? "").toLowerCase();
-  if (family === "PDF" || name.endsWith(".pdf")) return "PDF";
-  if (family === "WORD") return "DOC";
-  if (family === "SPREADSHEET") return "XLS";
-  if (family === "PRESENTATION") return "PPT";
-  if (family === "IMAGE" || /\.(png|jpe?g|webp|gif)$/.test(name)) return "IMG";
-  if (name.endsWith(".md") || name.endsWith(".markdown")) return "MD";
-  if (family === "TEXT") return "TXT";
-  return "DOC";
+  if (family === "PDF" || name.endsWith(".pdf")) return "pdf";
+  if (family === "IMAGE" || /\.(png|jpe?g|webp|gif)$/.test(name)) return "image";
+  if (name.endsWith(".md") || name.endsWith(".markdown")) return "markdown";
+  if (family === "WORD" || /\.(docx?|odt)$/.test(name)) return "word";
+  if (family === "SPREADSHEET" || /\.(xlsx?|ods|csv)$/.test(name)) return "sheet";
+  if (family === "PRESENTATION" || /\.(pptx?|odp)$/.test(name)) return "slides";
+  if (family === "TEXT") return "text";
+  return "file";
+}
+
+export function ImportedSourceGlyph(props: { family?: string | null; filename?: string | null }) {
+  const kind = importedSourceFormatKind(props.family, props.filename);
+  return (
+    <span className="imported-source-chip-glyph" data-format={kind} aria-hidden>
+      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7">
+        {kind === "image" ? (
+          <>
+            <rect x="3.5" y="5" width="17" height="14" rx="2" />
+            <circle cx="9" cy="10" r="1.4" />
+            <path d="M4 16.5 9 12l3.2 3.2L16 12l4 4.5" />
+          </>
+        ) : kind === "pdf" ? (
+          <>
+            <path d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5Z" />
+            <path d="M14 3.5V8h4.5" />
+            <path d="M8 13h8M8 16.5h5" />
+          </>
+        ) : kind === "markdown" || kind === "text" ? (
+          <>
+            <path d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5Z" />
+            <path d="M14 3.5V8h4.5" />
+            <path d="M8.5 15.5 10.5 12l2 3.5 2-3.5 2 3.5" />
+          </>
+        ) : (
+          <>
+            <path d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5Z" />
+            <path d="M14 3.5V8h4.5" />
+            <path d="M8 12.5h8M8 16h6" />
+          </>
+        )}
+      </svg>
+    </span>
+  );
 }
 
 export function ImportedSourceChip(props: {
@@ -32,20 +67,18 @@ export function ImportedSourceChip(props: {
   const name = props.filename.trim() || "Pièce jointe";
   const body = (
     <>
-      <span className="imported-source-chip-glyph" aria-hidden>
-        {importedSourceFamilyGlyph(props.family)}
-      </span>
+      <ImportedSourceGlyph family={props.family} filename={name} />
       <span className="imported-source-chip-body">
         <span className="imported-source-chip-name">{name}</span>
         <span className="imported-source-chip-meta">
-          {importedSourceFamilyLabel(props.family)}
+          {importedSourceFamilyLabel(props.family, name)}
           {props.statusLabel ? ` · ${props.statusLabel}` : ""}
         </span>
       </span>
     </>
   );
   return (
-    <div className="imported-source-chip" data-testid={props.testId}>
+    <div className="imported-source-chip" data-testid={props.testId} data-format={importedSourceFormatKind(props.family, name)}>
       {props.href ? (
         <a className="imported-source-chip-main" href={props.href}>
           {body}
diff --git a/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx b/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx
index 60bed6a59..0e0f86403 100644
--- a/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx
+++ b/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx
@@ -2,8 +2,9 @@
 
 import { useEffect, useRef, useState } from "react";
 import { SafeMarkdown } from "@/components/SafeMarkdown";
+import { PdfViewer } from "@/components/documents/PdfViewer";
 import {
-  importedSourceFamilyGlyph,
+  ImportedSourceGlyph,
   importedSourceFamilyLabel,
 } from "./ImportedSourceChip";
 
@@ -57,6 +58,7 @@ export function ImportedSourcesLibrary(props: {
     sourceId: string;
     filename: string;
     contentSha256: string;
+    family?: string;
   }) => void;
 }) {
   const [sources, setSources] = useState<SourceItem[]>([]);
@@ -200,21 +202,25 @@ export function ImportedSourcesLibrary(props: {
         /\.(png|jpe?g|webp|gif)$/i.test(selected.originalFilename)
       ) {
         return (
-          <img
-            data-testid="imported-source-image"
-            alt={selected.originalFilename}
-            src={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/preview`}
-            style={{ maxWidth: "100%", height: "auto", transform: `scale(${zoom})`, transformOrigin: "top left" }}
-          />
+          <div className="imported-library-media" data-testid="imported-source-image-frame">
+            <img
+              data-testid="imported-source-image"
+              alt={selected.originalFilename}
+              src={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/preview`}
+              style={{ width: `${Math.round(zoom * 100)}%`, height: "auto", maxWidth: "none" }}
+            />
+          </div>
         );
       }
       return (
-        <iframe
-          data-testid="imported-source-pdf"
-          title={`Aperçu ${selected.originalFilename}`}
-          src={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/preview`}
-          style={{ width: "100%", minHeight: 480, border: 0 }}
-        />
+        <div className="imported-library-media" data-testid="imported-source-pdf">
+          <PdfViewer
+            src={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/preview`}
+            title={selected.originalFilename}
+            zoom={zoom}
+            onZoomChange={setZoom}
+          />
+        </div>
       );
     }
     if (detailError) {
@@ -241,7 +247,29 @@ export function ImportedSourcesLibrary(props: {
     if (!consultation && !detailError) {
       return <p className="git-muted">Chargement de la source…</p>;
     }
-    return <p data-testid="imported-source-preview-unavailable">Aperçu non disponible</p>;
+    return (
+      <div className="git-preview-unavailable" data-testid="imported-source-preview-unavailable" role="status">
+        <div className="git-preview-unavailable-icon" aria-hidden="true">
+          <ImportedSourceGlyph family={selected.detectedFamily} filename={selected.originalFilename} />
+        </div>
+        <p className="git-preview-unavailable-motif">
+          {importedSourceFamilyLabel(selected.detectedFamily, selected.originalFilename)} · LECTURE SEULE
+        </p>
+        <h3 className="git-preview-unavailable-title">Aperçu indisponible</h3>
+        <p className="git-preview-unavailable-message">
+          Ce format n&apos;a pas d&apos;aperçu fidèle dans Studio.
+        </p>
+        <p className="git-preview-unavailable-hint">
+          Téléchargez l&apos;original pour le consulter hors de cette visionneuse.
+        </p>
+        <a
+          className="git-btn-secondary git-preview-unavailable-cta"
+          href={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/original`}
+        >
+          Télécharger l&apos;original
+        </a>
+      </div>
+    );
   })();
 
   const list = (
@@ -268,9 +296,7 @@ export function ImportedSourcesLibrary(props: {
               aria-pressed={selectedId === source.id}
               onClick={() => void openSource(source.id)}
             >
-              <span className="imported-source-chip-glyph" aria-hidden>
-                {importedSourceFamilyGlyph(source.detectedFamily, source.originalFilename)}
-              </span>
+              <ImportedSourceGlyph family={source.detectedFamily} filename={source.originalFilename} />
               <div className="doc-card-body">
                 <div className="doc-card-title">{source.originalFilename}</div>
                 <div className="doc-card-sub">
@@ -282,7 +308,7 @@ export function ImportedSourcesLibrary(props: {
             </button>
             <button
               type="button"
-              className="git-btn-icon"
+              className="git-btn-icon imported-library-menu-btn"
               data-testid={`imported-source-menu-${source.id}`}
               data-imported-source-menu-trigger="1"
               aria-label={`Actions ${source.originalFilename}`}
@@ -330,17 +356,27 @@ export function ImportedSourcesLibrary(props: {
                         <button
                           type="button"
                           className="git-btn-secondary"
-                          onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))}
+                          data-testid="imported-source-zoom-out"
+                          onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))))}
                         >
                           Zoom −
                         </button>
                         <button
                           type="button"
                           className="git-btn-secondary"
-                          onClick={() => setZoom((z) => Math.min(2.5, z + 0.25))}
+                          data-testid="imported-source-zoom-in"
+                          onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
                         >
                           Zoom +
                         </button>
+                        <button
+                          type="button"
+                          className="git-btn-secondary"
+                          data-testid="imported-source-zoom-fit"
+                          onClick={() => setZoom(1)}
+                        >
+                          Ajuster
+                        </button>
                       </>
                     ) : null}
                     <a
@@ -359,6 +395,7 @@ export function ImportedSourcesLibrary(props: {
                             sourceId: selected.id,
                             filename: selected.originalFilename,
                             contentSha256: selected.contentSha256 ?? "",
+                            family: selected.detectedFamily,
                           })
                         }
                       >
@@ -426,8 +463,9 @@ export function ImportedSourcesLibrary(props: {
                 props.onExchangeWithNora?.({
                   sourceId: menu.source.id,
                   filename: menu.source.originalFilename,
-                  contentSha256: menu.source.contentSha256 ?? "",
-                });
+                      contentSha256: menu.source.contentSha256 ?? "",
+                      family: menu.source.detectedFamily,
+                    });
                 setMenu(null);
               }}
             >
diff --git a/projects/sfia-studio-next/web/src/components/imported-sources/LibraryTabs.tsx b/projects/sfia-studio-next/web/src/components/imported-sources/LibraryTabs.tsx
index d0540b7b7..0cb1ce588 100644
--- a/projects/sfia-studio-next/web/src/components/imported-sources/LibraryTabs.tsx
+++ b/projects/sfia-studio-next/web/src/components/imported-sources/LibraryTabs.tsx
@@ -11,6 +11,7 @@ export function LibraryTabs(props: {
     sourceId: string;
     filename: string;
     contentSha256: string;
+    family?: string;
   }) => void;
 }) {
   const params = useSearchParams();
diff --git a/projects/sfia-studio-next/web/src/domains/pilotage/thread-recovery.ts b/projects/sfia-studio-next/web/src/domains/pilotage/thread-recovery.ts
index 7f848aa8b..5c924a86b 100644
--- a/projects/sfia-studio-next/web/src/domains/pilotage/thread-recovery.ts
+++ b/projects/sfia-studio-next/web/src/domains/pilotage/thread-recovery.ts
@@ -17,6 +17,7 @@ export type ThreadPendingReferencedSource = {
   sourceId: string;
   expectedSha256: string;
   filename?: string;
+  family?: string;
 };
 
 export type ThreadPendingTurn = {
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts b/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts
index 7c959c6f3..e7655b7d5 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts
@@ -972,6 +972,70 @@ describe("E1 functional and cognitive correction", () => {
     }
   });
 
+  it("U16 keeps confirmed owner facts visible when continuation fails after a successful effect", async () => {
+    process.env.STUDIO_NORA_FACTS_CONTINUE = "fail";
+    try {
+      const owner = await pilot("Pilote U16");
+      const { prep, projectId } = await seedProject(owner, "Projet U16");
+      const turn = await postUserMessageAndNora(owner, prep.id, "Consigne cette orientation confirmée.", {
+        clientTurnKey: newId("turn"),
+        generateReply: async (input) =>
+          replyFor(
+            input,
+            qualification({
+              goal: "Capitaliser",
+              replyDraft: "Je consigne les orientations.",
+              intents: [
+                {
+                  id: "acq-ok",
+                  capabilityId: "d4.record_knowledge",
+                  mode: "REQUEST_EFFECT",
+                  summary: "Orientation confirmée",
+                  parameters: {
+                    knowledgeKind: "ACQUIS",
+                    knowledgeStatement: "Les ateliers du projet se tiennent le mardi matin.",
+                    epistemic: "limited",
+                  },
+                  constraints: [],
+                  dependsOn: [],
+                  sourceEvidence: [],
+                },
+                {
+                  id: "acq-refuse",
+                  capabilityId: "d4.record_knowledge",
+                  mode: "REQUEST_EFFECT",
+                  summary: "Remplacement impossible",
+                  parameters: {
+                    knowledgeKind: "ACQUIS",
+                    knowledgeStatement: "Cette orientation ne peut pas remplacer une cible absente.",
+                    epistemic: "limited",
+                    supersedesAcquisId: "acq_missing_target",
+                  },
+                  constraints: [],
+                  dependsOn: [],
+                  sourceEvidence: [],
+                },
+              ],
+            }),
+          ),
+      });
+      const journal = await getJournalProjection(owner, projectId);
+      expect(journal.knowledge.acquis.some((row) => row.statement.includes("mardi matin"))).toBe(true);
+      expect(turn.turnProjection?.restitutionPending).toBe(true);
+      expect(turn.status).not.toBe("COMPLETE");
+      const assistant = (
+        await db.select().from(messages).where(eq(messages.id, turn.assistantMessageId ?? ""))
+      )[0];
+      expect(assistant?.content ?? "").toMatch(/mardi matin|enregistr|acquis|échec|refusé|non exécuté|partiel/i);
+      expect(assistant?.content ?? "").not.toMatch(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
+      expect(`${turn.turnProjection?.applicativeFacts ?? ""} ${assistant?.content ?? ""}`).toMatch(
+        /mardi matin|enregistr|acquis|échec|refusé|non exécuté|partiel/i,
+      );
+    } finally {
+      delete process.env.STUDIO_NORA_FACTS_CONTINUE;
+    }
+  });
+
   it("U06 consultation Markdown returns original text without cognitive line markers", async () => {
     const owner = await pilot("Pilote U06");
     const prep = await openOrCreatePreparation(owner);
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts b/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
index e05e7d3d1..fcfe69541 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
@@ -215,6 +215,82 @@ test("F10 keeps the Travail draft and reference when admission is rejected", asy
   await expect(page.getByTestId("thread-draft")).toHaveValue("Brouillon à conserver");
 });
 
+test("E-ANO-014.b keeps a piece added during a pending Travail turn", async ({ page }) => {
+  test.setTimeout(120_000);
+  const session = await createSyntheticCiSession();
+  const preparation = await openOrCreatePreparation(session.pilotId);
+  const marker = `Projet rec ${newId("mark").slice(-8)}`;
+  await updatePreview(session.pilotId, preparation.id, marker, "Reprise synthétique");
+  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
+  const created = await createProjectCommand({
+    pilotId: session.pilotId,
+    preparationId: preparation.id,
+    expectedCreationRevision: refreshed?.creationRevision ?? 0,
+    projectName: marker,
+    previewSummary: "Reprise synthétique",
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
+  await page.goto(`/projects/${created.projectId}`);
+  await expect(page.getByTestId("nora-composer")).toBeVisible({ timeout: 20_000 });
+  await page.getByTestId("composer-file-input").setInputFiles({
+    name: "piece-a.txt",
+    mimeType: "text/plain",
+    buffer: Buffer.from("Piece A synthetique.", "utf8"),
+  });
+  await expect(page.getByTestId("composer-imported-uploads")).toContainText("piece-a.txt");
+  await page.getByTestId("thread-draft").fill("Tour A");
+  let release: (() => void) | undefined;
+  const held = new Promise<void>((resolve) => {
+    release = resolve;
+  });
+  await page.route(`**/api/preparations/${preparation.id}/messages`, async (route) => {
+    if (route.request().method() === "POST") {
+      await held;
+      await route.fulfill({
+        status: 500,
+        contentType: "application/json",
+        body: JSON.stringify({ error: "ADMISSION_FAILED", errorCategory: "DEPENDENCY_UNAVAILABLE" }),
+      });
+      return;
+    }
+    await route.continue();
+  });
+  await page.getByTestId("thread-send").click();
+  release?.();
+  await expect(page.getByTestId("composer-imported-uploads")).toContainText("piece-a.txt");
+  await expect(page.getByTestId("thread-send")).toBeEnabled({ timeout: 10_000 });
+  await page.getByTestId("composer-file-input").setInputFiles({
+    name: "piece-b.txt",
+    mimeType: "text/plain",
+    buffer: Buffer.from("Piece B synthetique.", "utf8"),
+  });
+  await expect(page.getByTestId("composer-imported-uploads")).toContainText("piece-b.txt", { timeout: 15_000 });
+  await page.getByTestId("thread-draft").fill("Brouillon concurrent");
+  await expect
+    .poll(async () =>
+      page.evaluate(
+        (id) => sessionStorage.getItem(`sfia.composer.imported-upload-items:v1:${id}`) ?? "",
+        preparation.id,
+      ),
+    )
+    .toContain("piece-b.txt");
+  await page.reload();
+  await expect(page.getByTestId("composer-imported-uploads")).toContainText("piece-a.txt", { timeout: 20_000 });
+  await expect(page.getByTestId("composer-imported-uploads")).toContainText("piece-b.txt");
+  await expect(page.getByTestId("thread-draft")).toHaveValue("Brouillon concurrent");
+});
+
 test("F10 sends a SAS reference alone and confirms admission", async ({ page }) => {
   test.setTimeout(120_000);
   const session = await createSyntheticCiSession();
@@ -629,7 +705,9 @@ test("F10 restores the SAS documentary turn after reload and replays the same ke
     },
     { scope: preparation.id, sourceId: source!.id, sha: source!.contentSha256 },
   );
-  await composer.getByTestId("prep-draft").fill("Relis après rechargement");
+  await composer.getByTestId("prep-draft").click();
+  await composer.getByTestId("prep-draft").pressSequentially("Relis après rechargement");
+  await expect(composer.getByTestId("prep-draft")).toHaveValue("Relis après rechargement");
   await page.route(`**/api/preparations/${preparation.id}/messages`, async (route) => {
     if (route.request().method() === "POST") {
       await route.abort("failed");
@@ -822,7 +900,7 @@ async function admitNamedFile(
 }
 
 test("U01-U16 documentary library, viewer, menu, chips and deletion", async ({ page }) => {
-  test.setTimeout(180_000);
+  test.setTimeout(240_000);
   const session = await createSyntheticCiSession();
   const preparation = await openOrCreatePreparation(session.pilotId);
   const marker = `Projet u ${newId("mark").slice(-8)}`;
@@ -857,6 +935,13 @@ test("U01-U16 documentary library, viewer, menu, chips and deletion", async ({ p
     DOCX_MIN,
   );
   await admitNamedFile(page, preparation.id, "note.md", "text/markdown", Buffer.from(MD_RICH, "utf8"));
+  await admitNamedFile(
+    page,
+    preparation.id,
+    "nom-de-fichier-synthetique-volontairement-tres-long-pour-le-menu.pdf",
+    "application/pdf",
+    PDF_MIN,
+  );
   await expect
     .poll(async () => {
       const rows = await db
@@ -865,7 +950,7 @@ test("U01-U16 documentary library, viewer, menu, chips and deletion", async ({ p
         .where(eq(importedSources.preparationId, preparation.id));
       return rows.filter((row) => row.status === "AVAILABLE" || row.status === "PARTIAL").length;
     }, { timeout: 30_000 })
-    .toBe(4);
+    .toBe(5);
   const rows = await db
     .select()
     .from(importedSources)
@@ -890,6 +975,13 @@ test("U01-U16 documentary library, viewer, menu, chips and deletion", async ({ p
   for (const name of ["guide.pdf", "schema.png", "compte.docx", "note.md"]) {
     await expect(page.getByTestId(`imported-source-card-${byName[name]!.id}`)).toContainText(name);
   }
+  const shortMenu = await page.getByTestId(`imported-source-menu-${byName["guide.pdf"]!.id}`).boundingBox();
+  const longMenu = await page
+    .getByTestId(`imported-source-menu-${byName["nom-de-fichier-synthetique-volontairement-tres-long-pour-le-menu.pdf"]!.id}`)
+    .boundingBox();
+  expect(Math.round(shortMenu?.width ?? 0)).toBe(Math.round(longMenu?.width ?? -1));
+  expect(Math.round(shortMenu?.height ?? 0)).toBe(Math.round(longMenu?.height ?? -1));
+  await expect(page.getByTestId(`imported-source-card-${byName["guide.pdf"]!.id}`).locator("[data-format='pdf']")).toHaveCount(1);
   const closedBox = await page.getByTestId("imported-sources-panel").boundingBox();
   expect(closedBox?.width ?? 0).toBeGreaterThan(500);
 
@@ -905,17 +997,45 @@ test("U01-U16 documentary library, viewer, menu, chips and deletion", async ({ p
 
   await page.getByTestId(`imported-source-card-${byName["guide.pdf"]!.id}`).click();
   await expect(page.getByTestId("imported-source-pdf")).toBeVisible();
+  await expect(page.getByTestId("pdf-canvas")).toBeVisible({ timeout: 15_000 });
+  const pdfBefore = await page.getByTestId("pdf-canvas").evaluate((el) => (el as HTMLCanvasElement).width);
+  const viewerBody = await page.getByTestId("imported-source-detail").locator(".git-preview-body").boundingBox();
+  expect(viewerBody?.height ?? 0).toBeGreaterThan(280);
+  await page.getByTestId("imported-source-zoom-in").click();
+  await expect
+    .poll(async () => page.getByTestId("pdf-canvas").evaluate((el) => (el as HTMLCanvasElement).width))
+    .toBeGreaterThan(pdfBefore);
   await page.getByTestId(`imported-source-card-${byName["schema.png"]!.id}`).click();
   await expect(page.getByTestId("imported-source-image")).toBeVisible();
+  const imageBefore = await page.getByTestId("imported-source-image").evaluate((el) => (el as HTMLImageElement).clientWidth);
+  await page.getByTestId("imported-source-zoom-in").click();
+  await expect
+    .poll(async () => page.getByTestId("imported-source-image").evaluate((el) => (el as HTMLImageElement).clientWidth))
+    .toBeGreaterThan(imageBefore);
+  await page.getByTestId("imported-source-zoom-fit").click();
   await page.getByTestId(`imported-source-card-${byName["compte.docx"]!.id}`).click();
-  await expect(page.getByTestId("imported-source-preview-unavailable")).toContainText("Aperçu non disponible");
+  await expect(page.getByTestId("imported-source-preview-unavailable")).toContainText("Aperçu indisponible");
+  await expect(page.getByTestId("imported-source-preview-unavailable").getByRole("link", { name: "Télécharger l'original" })).toBeVisible();
 
+  await page.evaluate((pdfId) => {
+    const original = window.fetch.bind(window);
+    window.fetch = async (input, init) => {
+      const url = typeof input === "string" ? input : input instanceof Request ? input.url : String(input);
+      if (url.includes(pdfId) && url.includes("view=consultation")) {
+        await new Promise((resolve) => setTimeout(resolve, 700));
+      }
+      return original(input, init);
+    };
+  }, byName["guide.pdf"]!.id);
   await page.getByTestId(`imported-source-card-${byName["guide.pdf"]!.id}`).click();
   await page.getByTestId(`imported-source-card-${byName["note.md"]!.id}`).click();
   await expect(page.getByTestId("imported-source-detail")).toContainText("note.md");
   await expect(page.getByTestId("imported-source-markdown")).toBeVisible();
+  await page.waitForTimeout(900);
+  await expect(page.getByTestId("imported-source-detail")).toContainText("note.md");
   await expect(page.getByTestId("imported-source-detail")).not.toContainText("guide.pdf");
-
+  await page.getByTestId("imported-source-close").click();
+  await page.getByTestId(`imported-source-card-${byName["guide.pdf"]!.id}`).click();
   await page.getByTestId("imported-source-close").click();
   await expect(page.getByTestId("imported-sources-library")).toHaveAttribute("data-open", "0");
   const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
@@ -939,6 +1059,14 @@ test("U01-U16 documentary library, viewer, menu, chips and deletion", async ({ p
   await expect(page.getByTestId("thread-draft")).toHaveValue("Brouillon conservé");
   await expect(page.getByTestId("composer-referenced-sources")).toContainText("schema.png");
   await expect(page.getByTestId("composer-referenced-sources")).not.toContainText("Image · IMAGE");
+  await page.getByTestId("nav-documents").click();
+  await page.getByTestId("library-tab-imported").click();
+  await page.getByTestId(`imported-source-menu-${byName["guide.pdf"]!.id}`).click();
+  await page.getByTestId(`imported-source-actions-${byName["guide.pdf"]!.id}`).getByTestId("imported-source-exchange-nora").click();
+  await expect(page.getByTestId("composer-referenced-sources")).toContainText("guide.pdf");
+  await expect(
+    page.getByTestId("composer-referenced-sources").locator(".imported-source-chip[data-format='pdf']"),
+  ).toHaveCount(1);
 
   await page.getByTestId("nav-documents").click();
   await page.getByTestId("library-tab-imported").click();
diff --git a/projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts b/projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts
index f56dd186b..3e91aecd7 100644
--- a/projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts
@@ -4,7 +4,14 @@ import {
   pilotFacingApplicativeFacts,
 } from "@/domains/conversation/mission-continuity";
 import { normalizeReferencedImportedSourceDto } from "@/domains/imported-sources/turn-binding";
-import { admissionFromHttpResponse } from "@/components/figma/imported-source-client";
+import {
+  admissionFromHttpResponse,
+  persistComposerUploads,
+  readComposerUploads,
+  restorePendingComposerPayload,
+  writeReferencedImportedSources,
+  readReferencedImportedSources,
+} from "@/components/figma/imported-source-client";
 import { pendingReplayBody } from "@/domains/pilotage/thread-recovery";
 import { extractKnowledgeProposals } from "@/domains/conversation/semantic-qualification";
 import { asNoraQualification } from "../helpers/semantic-fixture-envelopes";
@@ -178,6 +185,46 @@ describe("E1 functional and cognitive correction (DET)", () => {
     });
   });
 
+  it("does not overwrite current composer pieces when restoring a captured pending payload", () => {
+    if (typeof sessionStorage === "undefined") {
+      const store = new Map<string, string>();
+      Object.defineProperty(globalThis, "sessionStorage", {
+        value: {
+          getItem: (key: string) => store.get(key) ?? null,
+          setItem: (key: string, value: string) => {
+            store.set(key, value);
+          },
+          removeItem: (key: string) => {
+            store.delete(key);
+          },
+        },
+      });
+    }
+    const scope = "prep-restore-merge";
+    persistComposerUploads(scope, [
+      {
+        localId: "keep",
+        uploadId: "upl_keep",
+        filename: "apres-soumission.txt",
+        byteSize: 12,
+        family: "TEXT",
+        status: "staged",
+      },
+    ]);
+    writeReferencedImportedSources(scope, [
+      { sourceId: "src_keep", filename: "note.pdf", contentSha256: "b".repeat(64), family: "PDF" },
+    ]);
+    restorePendingComposerPayload(scope, {
+      importedUploadIds: ["upl_old"],
+      importedUploads: [{ uploadId: "upl_old", filename: "soumis.txt", family: "TEXT" }],
+      referencedImportedSources: [
+        { sourceId: "src_old", expectedSha256: "c".repeat(64), filename: "ancien.pdf", family: "PDF" },
+      ],
+    });
+    expect(readComposerUploads(scope).map((row) => row.uploadId)).toEqual(["upl_keep"]);
+    expect(readReferencedImportedSources(scope).map((row) => row.sourceId)).toEqual(["src_keep"]);
+  });
+
   it("labels an attested imported-source reading by filename", () => {
     const summary = formatSourceActivitySummary({
       kind: "OTHER",

```
