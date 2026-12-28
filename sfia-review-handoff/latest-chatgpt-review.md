# Review Pack FULL — ML5 E1 correction extraction isolée et finitions

Date : 2026-12-28T16:29:35 Europe/Paris
Cycle : C08 — Delivery / implémentation
Supports : C04, C07, C09, C10, C12
Profil : Critical
Typologie : INC + EVOL
Branche projet : `fix/next-ml5-consolidation-e1-a`
HEAD initial : `52c5b51a40f8291af37c6306588cec33c1067531`
HEAD final : `f21e863e09944e9bd0390b69f537251c3a8df7ff`
Code servi : `258ab786407483a7328cc7d91a160e66c882a511`
Arbre web : `535d0d3563e3e021c5c9d7fc93e957ac2cc820b5`
origin/main : `dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de`
Documentaire lu, non fusionné : `docs/next-ml5-consolidation-e@84bf77be60bbe4a6eaa53a5ac3d808bfc7706964`
Handoff précédent : `ed6bc9b95f288210de3b793b68819dcc6529c3e8`

## Verdict proposé

READY FOR INDEPENDENT REVIEW AND MORRIS INTEGRATED RECETTE

DEV DELIVERED.
RECETTE DELIVERED.
DOCUMENT EXTRACTION TECHNICALLY QUALIFIED.
MORRIS FUNCTIONAL AND COGNITIVE RECETTE PENDING.
TARGETED VISUAL REVIEW PENDING.
E1 NOT ACCEPTED.
E2 NOT STARTED.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.

## Diagnostic causal

Constat RECETTE Orion : TXT/MD/PDF admis, Markdown original lisible, extraction FAILED, famille devenue UNSUPPORTED, mediaType application/octet-stream, error RETRY / Traitement à reprendre.

Preuves :
- Workers `sfia-next-extraction` et `sfia-next-extraction-recette` : image `sfia-studio-next-extraction:e1a`, network none, extract-stdin synthétique AVAILABLE.
- HTTP `127.0.0.1:3410` : ECONNREFUSED.
- `start-recette-ml5.sh` n'exportait pas `SFIA_EXTRACTION_CONTAINER`.
- `postWorkerExtract()` sans conteneur retombe sur HTTP 3410.
- `runExtraction()` catch renvoyait FAILED/UNSUPPORTED/octet-stream.
- `persistExtraction()` réécrivait famille et mediaType.
- CI verte précédente : `SFIA_EXTRACTION_CONTAINER=sfia-next-extraction-ci` était exporté, donc le vrai transport docker exec était exercé en CI seulement.

Les documents Morris n'ont pas été copiés. Métadonnées seulement.

## Corrections

- Conteneur par lane si la variable est absente : DEV `sfia-next-extraction`, RECETTE `sfia-next-extraction-recette`, CI `sfia-next-extraction-ci`.
- Start RECETTE exporte désormais `SFIA_EXTRACTION_CONTAINER=sfia-next-extraction-recette`.
- Indisponibilité worker : FAILED / WORKER_UNAVAILABLE, classification détectée conservée.
- Reprise : relecture de l'original, restauration de famille/mediaType, réextraction.
- Intention projet : plus de bootstrap depuis le goal conversationnel.
- Premier envoi documentaire : acquittement, pas de blocage de rattachement artificiel.
- Compositeur : liste/brouillon volontairement vidés non ressuscités.
- UX : colonne menus fixe, PDF DPR/fit/centré, zoom d'en-tête PDF retiré, image non étirée, barre d'actions sur une ligne.

Pas d'extraction inline DEV/RECETTE. Pas de second pipeline. Pas de reprise massive Orion.

## Validations

- DET unitaires ciblés PASS
- PG imported-sources 15/15 dont EX01-03 et EX05-06
- CI 66/66
- Navigateur 13/13 dont UX menus/PDF/image
- DEV smoke synthétique : note-smoke.txt/md et guide-smoke.pdf AVAILABLE via worker réel
- PDF DEV DPR 2 : canvas 1326×636, CSS 663×318, fit 221 %, page centrée
- LIVE cognitif Morris : pending
- Orion retry : réservé à Morris

## Livraison

DEV `:3100` build `BP1X1405_9WbHl0ZE44CW`, digest `7bc4e880567f72084330292aed8f13bd9807bd77f7c8bc7f576584c160a79cfa`
RECETTE `:3200` build `_m0UfaNETzaPcvhxbF09q`, worktree `sfia-wt-recette-258ab7864`, PID 19217
Sauvegarde `recette-pre-ml5-e1-extraction-20261228T152752Z.dump` SHA-256 `4686d6a23c9d47b866201ae886395759583bb53934e175c8d66a8c486219e477`
Restore isolé 36/208/8/1289. Orion conservé, toujours FAILED jusqu'à reprise Morris.

## Réserves

- Qualification cognitive/fonctionnelle Morris pending
- Reprise manuelle des pièces Orion pending
- F05 PARTIAL
- EX04 Word/tableur/présentation/OCR : non rejoué exhaustivement dans ce cycle ; familles déjà AVAILABLE historiques non invalidées
- Cookies same-host
- DETERMINISTIC PROVEN n'est pas BEHAVIOR PROVEN

## Diff utile complet depuis 52c5b51a

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md b/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
index 3c4d2fb95..f53244786 100644
--- a/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
+++ b/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
@@ -3,6 +3,14 @@
 Statut : DOCUMENTED as-built — NO RELEASE. Ne remplace pas le contrat fonctionnel
 `conception-fonctionnelle/continuite-cognitive-et-fonctionnelle-du-projet.md`.
 
+## Correction extraction isolée et finitions E1 (28/12/2026)
+
+- L'extraction DEV/RECETTE passe par le worker isolé de la lane (`docker exec`), y compris si `SFIA_EXTRACTION_CONTAINER` n'est pas exporté. Le repli HTTP vers `:3410` n'est plus le chemin nominal, car les workers n'ont pas de réseau.
+- Une indisponibilité du worker produit `FAILED` / `WORKER_UNAVAILABLE` sans reclasser un TXT, MD ou PDF reconnu en `UNSUPPORTED`. La reprise relit l'original, restaure la classification et réextrait sans dupliquer la source.
+- L'intention durable du projet n'est plus initialisée à partir du `goal` conversationnel du tour. Un premier envoi de pièces sans message est un acquittement, pas un blocage de rattachement.
+- La restauration du compositeur distingue une liste ou un brouillon volontairement vidés d'une absence d'état courant.
+- Les menus occupent une colonne fixe. Le PDF est rendu avec densité d'affichage, ajustement à la largeur utile et commandes internes. L'image conserve ses proportions dans un cadre qui occupe la hauteur utile.
+
 ## Finitions ciblées E1 après deuxième revue visuelle (28/12/2026)
 
 - La liste reste à 100 % sans document ouvert, puis 30/70 à l'ouverture, avec fermeture X. Les boutons ⋯ ont une largeur et une hauteur fixes ; le nom long reste flexible.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index bca725d99..aab0cdf12 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 28/12/2026 — finitions ciblées E1 et reprise sûre des pièces
+## ÉTAT COURANT — 28/12/2026 — correction extraction isolée et finitions E1
+
+MACRO-LOT E1 NOT ACCEPTED. Cause RECETTE : le worker isolé extrait TXT/MD/PDF, mais la lane retombait sur HTTP `:3410` injoignable ; l'échec était persisté en `UNSUPPORTED`. Candidat code `258ab786407483a7328cc7d91a160e66c882a511`, arbre web `535d0d3563e3e021c5c9d7fc93e957ac2cc820b5`. DEV `http://127.0.0.1:3100` build `BP1X1405_9WbHl0ZE44CW`, digest `7bc4e880567f72084330292aed8f13bd9807bd77f7c8bc7f576584c160a79cfa`. RECETTE `http://127.0.0.1:3200` build `_m0UfaNETzaPcvhxbF09q`, worktree `sfia-wt-recette-258ab7864`, PID 19217. Schéma 035 inchangé. CI 66/66, navigateur 13/13. Smoke DEV synthétique TXT/MD/PDF AVAILABLE. Sauvegarde RECETTE `recette-pre-ml5-e1-extraction-20261228T152752Z.dump` SHA-256 `4686d6a23c9d47b866201ae886395759583bb53934e175c8d66a8c486219e477`, restore isolé vérifié, compteurs 36/208/8/1289 conservés. Pièces Orion non reprises dans ce cycle. LIVE cognitif Morris pending. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 28/12/2026 — finitions ciblées E1 et reprise sûre des pièces
 
 MACRO-LOT E1 NOT ACCEPTED. Finitions menu, lecteur PDF/image, fallback Office, pictogrammes et reprise compositeur. Candidat code `fd53645cc232645358bac8e1ad9d3955e80022e2`, arbre web `2e9a961b9fb5ee442090dc1970d39349208993f1`. DEV `http://127.0.0.1:3100` build `xmOzjVxzw5dl1qtOYaOmn`, digest `7bb1a9629e68fb6dda863fce85555074ffcb19892e7b3ad5c69bad3484da8c53`. RECETTE `http://127.0.0.1:3200` build `wCT7irnJvjmJ8orGDcYv-`, worktree `sfia-wt-recette-fd53645cc`, PID 74455. Schéma 035 inchangé. CI 64/64, navigateur 13/13. Sauvegarde RECETTE `recette-pre-ml5-e1-finishing-20261228T141609Z.dump` SHA-256 `f3c636969b0ed51b2532d490f86902e6dc63e9f729d4b7d2209e9a4c60d45542`, restore isolé vérifié, compteurs 36/207/3/1281 conservés. LIVE métier NOT RUN. Revue visuelle ciblée Morris pending. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.
 
diff --git a/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx b/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
index 7cd2de23d..e0fc4d075 100644
--- a/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
@@ -424,11 +424,7 @@ export default function PreparationPage() {
         const currentDraft =
           sessionStorage.getItem(`sfia.prep.draft-fallback:${preparationId}`) ??
           (record?.pilotId === sessionPilotId ? record.text : null);
-        setDraft(
-          currentDraft && restoredPending.content && currentDraft !== restoredPending.content
-            ? currentDraft
-            : restoredPending.content || currentDraft || "",
-        );
+        setDraft(currentDraft != null ? currentDraft : restoredPending.content);
         restorePendingComposerPayload(preparationId, restoredPending);
         messageTurnKeyRef.current = {
           content:
@@ -515,11 +511,7 @@ export default function PreparationPage() {
       const restoredPending = JSON.parse(rawPending) as ThreadPendingTurn;
       if (restoredPending.payloadCaptured !== true) return;
       const currentDraft = sessionStorage.getItem(`sfia.prep.draft-fallback:${preparationId}`);
-      setDraft(
-        currentDraft && restoredPending.content && currentDraft !== restoredPending.content
-          ? currentDraft
-          : restoredPending.content || currentDraft || "",
-      );
+      setDraft(currentDraft != null ? currentDraft : restoredPending.content);
       restorePendingComposerPayload(preparationId, restoredPending);
       messageTurnKeyRef.current = {
         content:
diff --git a/projects/sfia-studio-next/web/src/components/documents/PdfViewer.tsx b/projects/sfia-studio-next/web/src/components/documents/PdfViewer.tsx
index aa7576fcb..4bd7d04e7 100644
--- a/projects/sfia-studio-next/web/src/components/documents/PdfViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/documents/PdfViewer.tsx
@@ -29,6 +29,7 @@ export type PdfViewerProps = {
   className?: string;
   zoom?: number;
   onZoomChange?: (zoom: number) => void;
+  fitToken?: number;
 };
 
 async function resolvePdfBytes(props: PdfViewerProps): Promise<Uint8Array> {
@@ -63,7 +64,11 @@ async function resolvePdfBytes(props: PdfViewerProps): Promise<Uint8Array> {
 
 export function PdfViewer(props: PdfViewerProps) {
   const canvasRef = useRef<HTMLCanvasElement | null>(null);
+  const frameRef = useRef<HTMLDivElement | null>(null);
   const [pageCount, setPageCount] = useState(0);
+  const [fitScale, setFitScale] = useState(1);
+  const [frameTick, setFrameTick] = useState(0);
+  const [manualZoom, setManualZoom] = useState(false);
   const [page, setPage] = useState(Math.max(1, props.initialPage ?? 1));
   const [uncontrolledZoom, setUncontrolledZoom] = useState(1);
   const [error, setError] = useState<string | null>(null);
@@ -75,14 +80,19 @@ export function PdfViewer(props: PdfViewerProps) {
     destroy: () => Promise<void>;
   } | null>(null);
   const renderGen = useRef(0);
+  const renderTaskRef = useRef<{ cancel: () => void } | null>(null);
   const sourceKey = props.viewerToken
     ? `token:${props.viewerToken}`
     : props.src
       ? `src:${props.src}`
       : `b64:${props.base64?.slice(0, 64) ?? ""}`;
   const zoom = props.zoom ?? uncontrolledZoom;
+  const fitMode = props.fitToken != null && !manualZoom;
+  const effectiveZoom = fitMode ? fitScale : zoom;
   const setZoom = (next: number | ((current: number) => number)) => {
-    const value = typeof next === "function" ? next(zoom) : next;
+    const current = fitMode ? fitScale : zoom;
+    const value = typeof next === "function" ? next(current) : next;
+    setManualZoom(true);
     if (props.onZoomChange) props.onZoomChange(value);
     else setUncontrolledZoom(value);
   };
@@ -142,11 +152,20 @@ export function PdfViewer(props: PdfViewerProps) {
     }
   }, [props.initialPage, pageCount]);
 
+  useEffect(() => {
+    setManualZoom(false);
+  }, [props.fitToken, sourceKey]);
+
   useEffect(() => {
     const cur = pdfRef.current;
     const canvas = canvasRef.current;
     if (!cur || !canvas || pageCount < 1) return;
     let cancelled = false;
+    try {
+      renderTaskRef.current?.cancel();
+    } catch {
+      /* previous render already finished */
+    }
     (async () => {
       try {
         const pdfPage = await cur.doc.getPage(page);
@@ -154,22 +173,33 @@ export function PdfViewer(props: PdfViewerProps) {
         // Client render dim cap — mirrors SFIA_PDF_MAX_RENDER_PIXELS default (8MP).
         // Path cannot be secured unbounded under mandate → refuse explicitly.
         const maxRenderPixels = 8_000_000;
-        let viewport = pdfPage.getViewport({ scale: zoom });
-        const product = viewport.width * viewport.height;
+        const base = pdfPage.getViewport({ scale: 1 });
+        const frame = frameRef.current;
+        const available = Math.max(160, (frame?.clientWidth ?? 640) - 24);
+        const nextFit = Math.max(0.5, Math.min(2.5, available / base.width));
+        const scale = fitMode ? nextFit : zoom;
+        const dpr = Math.min(2, typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1);
+        let viewport = pdfPage.getViewport({ scale });
+        const product = viewport.width * viewport.height * dpr * dpr;
         if (product > maxRenderPixels) {
           const factor = Math.sqrt(maxRenderPixels / product);
-          viewport = pdfPage.getViewport({ scale: zoom * factor });
-          if (viewport.width * viewport.height > maxRenderPixels) {
+          viewport = pdfPage.getViewport({ scale: scale * factor });
+          if (viewport.width * viewport.height * dpr * dpr > maxRenderPixels) {
             setError("RENDER_DIMS_EXCEEDED");
             return;
           }
         }
         const ctx = canvas.getContext("2d");
         if (!ctx) return;
-        canvas.width = viewport.width;
-        canvas.height = viewport.height;
+        canvas.width = Math.floor(viewport.width * dpr);
+        canvas.height = Math.floor(viewport.height * dpr);
+        canvas.style.width = `${Math.floor(viewport.width)}px`;
+        canvas.style.height = `${Math.floor(viewport.height)}px`;
+        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
         const task = pdfPage.render({ canvasContext: ctx, viewport });
+        renderTaskRef.current = task;
         await task.promise;
+        if (!cancelled && fitMode) setFitScale(nextFit);
         if (cancelled) {
           try {
             task.cancel();
@@ -178,13 +208,34 @@ export function PdfViewer(props: PdfViewerProps) {
           }
         }
       } catch (e) {
-        if (!cancelled) setError(String((e as Error)?.message ?? e).slice(0, 200));
+        const message = String((e as Error)?.message ?? e);
+        if (!cancelled && !/cancel/i.test(message)) setError(message.slice(0, 200));
       }
     })();
     return () => {
       cancelled = true;
+      try {
+        renderTaskRef.current?.cancel();
+      } catch {
+        /* best effort */
+      }
+    };
+  }, [page, zoom, pageCount, fitMode, frameTick, props.fitToken]);
+
+  useEffect(() => {
+    const frame = frameRef.current;
+    if (!frame || typeof ResizeObserver === "undefined") return;
+    let timer = 0;
+    const observer = new ResizeObserver(() => {
+      window.clearTimeout(timer);
+      timer = window.setTimeout(() => setFrameTick((n) => n + 1), 50);
+    });
+    observer.observe(frame);
+    return () => {
+      window.clearTimeout(timer);
+      observer.disconnect();
     };
-  }, [page, zoom, pageCount]);
+  }, [pageCount]);
 
   async function runSearch() {
     const cur = pdfRef.current;
@@ -249,8 +300,8 @@ export function PdfViewer(props: PdfViewerProps) {
         >
           −
         </button>
-        <span aria-label={`Zoom ${Math.round(zoom * 100)} pour cent`}>
-          {Math.round(zoom * 100)}%
+        <span aria-label={`Zoom ${Math.round(effectiveZoom * 100)} pour cent`}>
+          {Math.round(effectiveZoom * 100)}%
         </span>
         <button
           type="button"
@@ -282,10 +333,11 @@ export function PdfViewer(props: PdfViewerProps) {
           </span>
         ) : null}
       </div>
-      <div className="overflow-auto border border-neutral-200 bg-neutral-50">
+      <div ref={frameRef} className="pdf-viewer-frame overflow-auto border border-neutral-200 bg-neutral-50">
         <canvas
           ref={canvasRef}
           data-testid="pdf-canvas"
+          data-dpr={typeof window !== "undefined" ? String(Math.min(2, window.devicePixelRatio || 1)) : "1"}
           role="img"
           aria-label={
             props.title
diff --git a/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts b/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
index c9f9d168d..8c1218893 100644
--- a/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
@@ -83,8 +83,17 @@ function composerUploadStorageKey(scope: string) {
 export function persistComposerUploads(scope: string, uploads: ComposerImportedUpload[]) {
   if (typeof sessionStorage === "undefined") return;
   const kept = uploads.filter((item) => item.status === "staged" || item.status === "refused" || item.status === "error");
-  if (kept.length === 0) sessionStorage.removeItem(composerUploadStorageKey(scope));
-  else sessionStorage.setItem(composerUploadStorageKey(scope), JSON.stringify(kept));
+  sessionStorage.setItem(composerUploadStorageKey(scope), JSON.stringify(kept));
+}
+
+export function composerUploadsStatePresent(scope: string) {
+  if (typeof sessionStorage === "undefined") return false;
+  return sessionStorage.getItem(composerUploadStorageKey(scope)) != null;
+}
+
+export function composerRefsStatePresent(scope: string) {
+  if (typeof sessionStorage === "undefined") return false;
+  return sessionStorage.getItem(referencedStorageKey(scope)) != null;
 }
 
 export function readComposerUploads(scope: string): ComposerImportedUpload[] {
@@ -116,7 +125,7 @@ export function restorePendingComposerPayload(
   const uploadIds = pending.importedUploadIds ?? [];
   if (uploadIds.length > 0) setPendingImportedUploadIds(scope, uploadIds);
   const currentUploads = readComposerUploads(scope);
-  if (currentUploads.length === 0) {
+  if (!composerUploadsStatePresent(scope) && currentUploads.length === 0) {
     const items =
       pending.importedUploads && pending.importedUploads.length > 0
         ? pending.importedUploads.map((row) => ({
@@ -152,7 +161,7 @@ export function restorePendingComposerPayload(
     );
   }
   const currentRefs = readReferencedImportedSources(scope);
-  if (currentRefs.length === 0 && (pending.referencedImportedSources?.length ?? 0) > 0) {
+  if (!composerRefsStatePresent(scope) && currentRefs.length === 0 && (pending.referencedImportedSources?.length ?? 0) > 0) {
     writeReferencedImportedSources(
       scope,
       (pending.referencedImportedSources ?? []).map((row) => ({
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index fd31a825c..e1f50a1fd 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -9231,16 +9231,24 @@ button.fig-travail-composer-plus {
   gap: 12px;
 }
 .imported-library-row {
-  display: flex;
+  display: grid;
+  grid-template-columns: minmax(0, 1fr) 42px;
   align-items: stretch;
   gap: 8px;
 }
+.imported-library-row .doc-card,
+.imported-library-row .git-tree-row {
+  min-width: 0;
+  width: 100%;
+}
+.imported-library-row .doc-card-body,
+.imported-library-row .doc-card-title {
+  min-width: 0;
+}
 .imported-library-row .doc-card {
   min-height: 72px;
   padding: 14px 16px;
   gap: 12px;
-  min-width: 0;
-  flex: 1 1 auto;
 }
 .imported-library-menu-btn {
   flex: 0 0 42px;
@@ -9254,10 +9262,40 @@ button.fig-travail-composer-plus {
   height: 100%;
   min-height: 0;
   overflow: auto;
+  display: flex;
+  align-items: flex-start;
+  justify-content: center;
 }
 .imported-library-media img {
   display: block;
-  max-width: none;
+  max-width: 100%;
+  max-height: 100%;
+  object-fit: contain;
+}
+.pdf-viewer-frame {
+  display: flex;
+  justify-content: center;
+  width: 100%;
+  min-height: 0;
+}
+.git-preview-head > div:first-child {
+  min-width: 0;
+  flex: 1 1 auto;
+}
+.git-preview-title {
+  overflow: hidden;
+  text-overflow: ellipsis;
+  white-space: nowrap;
+}
+.git-preview-actions {
+  flex: 0 0 auto;
+  flex-wrap: nowrap;
+  align-items: center;
+}
+@media (max-width: 900px) {
+  .git-preview-actions {
+    flex-wrap: wrap;
+  }
 }
 .imported-source-detail .git-preview-body,
 [data-testid="imported-source-detail"] .git-preview-body {
@@ -9290,7 +9328,7 @@ button.fig-travail-composer-plus {
   text-overflow: ellipsis;
 }
 .imported-library.is-open .imported-library-row .git-btn-icon {
-  min-height: 56px;
+  min-height: 42px;
 }
 .imported-source-chip {
   display: flex;
diff --git a/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx b/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx
index 0e0f86403..45ff035f2 100644
--- a/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx
+++ b/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx
@@ -68,6 +68,7 @@ export function ImportedSourcesLibrary(props: {
   const [confirm, setConfirm] = useState<SourceItem | null>(null);
   const [menu, setMenu] = useState<{ source: SourceItem; top: number; left: number } | null>(null);
   const [zoom, setZoom] = useState(1);
+  const [pdfFitToken, setPdfFitToken] = useState(0);
   const [loading, setLoading] = useState(true);
   const [loadError, setLoadError] = useState("");
   const [actionError, setActionError] = useState("");
@@ -207,7 +208,11 @@ export function ImportedSourcesLibrary(props: {
               data-testid="imported-source-image"
               alt={selected.originalFilename}
               src={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/preview`}
-              style={{ width: `${Math.round(zoom * 100)}%`, height: "auto", maxWidth: "none" }}
+              style={
+                zoom === 1
+                  ? { maxWidth: "100%", maxHeight: "100%", width: "auto", height: "auto", objectFit: "contain" }
+                  : { width: `${Math.round(zoom * 100)}%`, height: "auto", maxWidth: "none" }
+              }
             />
           </div>
         );
@@ -219,6 +224,7 @@ export function ImportedSourcesLibrary(props: {
             title={selected.originalFilename}
             zoom={zoom}
             onZoomChange={setZoom}
+            fitToken={pdfFitToken}
           />
         </div>
       );
@@ -352,32 +358,45 @@ export function ImportedSourcesLibrary(props: {
                   </div>
                   <div className="git-preview-actions">
                     {canPreviewOriginal(selected) ? (
-                      <>
-                        <button
-                          type="button"
-                          className="git-btn-secondary"
-                          data-testid="imported-source-zoom-out"
-                          onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))))}
-                        >
-                          Zoom −
-                        </button>
-                        <button
-                          type="button"
-                          className="git-btn-secondary"
-                          data-testid="imported-source-zoom-in"
-                          onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
-                        >
-                          Zoom +
-                        </button>
+                      selected.detectedFamily === "PDF" ||
+                      selected.detectedMediaType === "application/pdf" ||
+                      selected.originalFilename.toLowerCase().endsWith(".pdf") ? (
                         <button
                           type="button"
                           className="git-btn-secondary"
                           data-testid="imported-source-zoom-fit"
-                          onClick={() => setZoom(1)}
+                          onClick={() => setPdfFitToken((n) => n + 1)}
                         >
                           Ajuster
                         </button>
-                      </>
+                      ) : (
+                        <>
+                          <button
+                            type="button"
+                            className="git-btn-secondary"
+                            data-testid="imported-source-zoom-out"
+                            onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))))}
+                          >
+                            Zoom −
+                          </button>
+                          <button
+                            type="button"
+                            className="git-btn-secondary"
+                            data-testid="imported-source-zoom-in"
+                            onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
+                          >
+                            Zoom +
+                          </button>
+                          <button
+                            type="button"
+                            className="git-btn-secondary"
+                            data-testid="imported-source-zoom-fit"
+                            onClick={() => setZoom(1)}
+                          >
+                            Ajuster
+                          </button>
+                        </>
+                      )
                     ) : null}
                     <a
                       className="git-btn-secondary"
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 6e07eeec9..91b1c1290 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1790,7 +1790,7 @@ async function runLiveWithToolsInner(
     "  • Investigation longue : si des sources restent à examiner ou des conclusions à consolider, workDisposition=CONTINUE + remainingWorkItems. Le Runner poursuit déjà la boucle d'outils dans cette invocation. Un nouveau segment ne s'ouvre que si tu proposes un couple modèle/effort différent et que Studio l'admet. Sinon le travail reste ouvert pour la reprise, avec les acquis compactés — ne pas tout relire.",
     "  • Ne pas recopier intégralement les contenus d'outils dans replyDraft ; citer avec références exactes et synthétiser.",
     "  • Si une question déterminante manque : workDisposition=AWAIT_PILOT (le travail reste ouvert pour la reprise).",
-    "  • cognitiveWorkRelation=CONTINUE|INDEPENDENT|CLARIFY|MATERIAL_CHANGE + proposedCognitiveWorkId si rattachement.",
+    "  • cognitiveWorkRelation=CONTINUE|INDEPENDENT|CLARIFY|MATERIAL_CHANGE + proposedCognitiveWorkId si rattachement. Un premier envoi documentaire dans un SAS sans travail antérieur n'est pas une ambiguïté de rattachement : accueillir les pièces, sans bloquer le tour.",
     "  • Nouvelle production documentaire à partir d'acquis d'un travail antérieur : cognitiveWorkRelation=INDEPENDENT ou MATERIAL_CHANGE (nouvelle enveloppe) — réutiliser conclusions/références, ne pas relancer l'investigation depuis zéro.",
     "  • determiningQuestions[] avec id stable, status OPEN/ANSWERED, importance DETERMINANT|USEFUL|OPTIONAL, answerSummary + sourceRefs si résolu — jamais résoudre une question sans réponse explicite. Une précision facultative reste USEFUL ou OPTIONAL. clarifications[] ne transforme pas à lui seul une précision en blocage.",
     "  • remainingWorkItems[] versionnés (OPEN/RESOLVED/OBSOLETE/…) — ≠ acceptanceCriteria.",
diff --git a/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts b/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts
index d10072942..bcf0fe70f 100644
--- a/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts
@@ -607,6 +607,30 @@ function inlineExtractionAllowed() {
   return (process.env.STUDIO_LANE ?? "") === "RESTORE";
 }
 
+export function extractionContainerName() {
+  const explicit = (process.env.SFIA_EXTRACTION_CONTAINER ?? "").trim();
+  if (explicit) return explicit;
+  const lane = (process.env.STUDIO_LANE ?? "").trim();
+  if (lane === "RECETTE") return "sfia-next-extraction-recette";
+  if (lane === "CI") return "sfia-next-extraction-ci";
+  if (lane === "DEV") return "sfia-next-extraction";
+  return "";
+}
+
+function workerUnavailableResult(bytes: Buffer, filename: string): ExtractionResult {
+  const detected = detectImportedFormat(bytes, filename);
+  return {
+    status: "FAILED",
+    coverage: "NONE",
+    family: detected.family,
+    mediaType: detected.mediaType,
+    fragments: [],
+    errorCode: "WORKER_UNAVAILABLE",
+    errorMessage: "Le traitement des pièces est temporairement indisponible. Vous pouvez reprendre l'extraction.",
+    reader: "worker",
+  };
+}
+
 function multipartBody(filename: string, bytes: Buffer) {
   const boundary = `----sfia${Date.now()}`;
   const safe = filename.replace(/"/g, "");
@@ -623,7 +647,7 @@ function multipartBody(filename: string, bytes: Buffer) {
 }
 
 async function postWorkerExtract(bytes: Buffer, filename: string, timeoutMs: number): Promise<ExtractionResult> {
-  const container = (process.env.SFIA_EXTRACTION_CONTAINER ?? "").trim();
+  const container = extractionContainerName();
   if (container) {
     const { spawn } = await import("node:child_process");
     const stdout = await new Promise<string>((resolve, reject) => {
@@ -651,9 +675,14 @@ async function postWorkerExtract(bytes: Buffer, filename: string, timeoutMs: num
         clearTimeout(timer);
         reject(error);
       });
-      child.on("close", () => {
+      child.on("close", (code) => {
         clearTimeout(timer);
-        resolve(Buffer.concat(chunks).toString("utf8"));
+        const stdout = Buffer.concat(chunks).toString("utf8").trim();
+        if (!stdout) {
+          reject(new Error(code === 0 ? "WORKER_EMPTY" : "WORKER_EXIT"));
+          return;
+        }
+        resolve(stdout);
       });
       child.stdin.end(bytes);
     });
@@ -685,16 +714,7 @@ async function runExtraction(bytes: Buffer, filename: string): Promise<Extractio
   try {
     return await postWorkerExtract(bytes, filename, limits.extractionTimeoutMs);
   } catch {
-    return {
-      status: "FAILED",
-      coverage: "NONE",
-      family: "UNSUPPORTED",
-      mediaType: "application/octet-stream",
-      fragments: [],
-      errorCode: "RETRY",
-      errorMessage: "Traitement à reprendre.",
-      reader: "worker",
-    };
+    return workerUnavailableResult(bytes, filename);
   }
 }
 
@@ -815,6 +835,14 @@ export async function retryImportedSourceExtraction(pilotId: string, preparation
       .for("update")
       .limit(1);
     if (!locked[0]) throw new StudioError("NOT_FOUND", "Source introuvable");
+    const originals = await tx
+      .select()
+      .from(importedSourceOriginals)
+      .where(eq(importedSourceOriginals.sourceId, source.id))
+      .limit(1);
+    const detected = originals[0]
+      ? detectImportedFormat(originals[0].bytes as Buffer, locked[0].originalFilename)
+      : null;
     await tx.delete(importedSourceFragments).where(eq(importedSourceFragments.sourceId, source.id));
     await tx
       .update(importedSourceJobs)
@@ -827,6 +855,10 @@ export async function retryImportedSourceExtraction(pilotId: string, preparation
         coverage: "NONE",
         extractionVersion: locked[0].extractionVersion + 1,
         userStatusLabel: userFacingStatus("ADMITTED", "NONE"),
+        detectedFamily: detected?.family ?? locked[0].detectedFamily,
+        detectedMediaType: detected?.mediaType ?? locked[0].detectedMediaType,
+        errorCode: null,
+        errorMessage: null,
         updatedAt: new Date(),
       })
       .where(eq(importedSources.id, source.id));
diff --git a/projects/sfia-studio-next/web/src/domains/imported-sources/turn-binding.ts b/projects/sfia-studio-next/web/src/domains/imported-sources/turn-binding.ts
index 6d678b214..a18d1a304 100644
--- a/projects/sfia-studio-next/web/src/domains/imported-sources/turn-binding.ts
+++ b/projects/sfia-studio-next/web/src/domains/imported-sources/turn-binding.ts
@@ -124,7 +124,7 @@ export function currentTurnImportedSourcesBlock(input: {
   ];
   if (!input.textualInstruction) {
     lines.push(
-      "Le Pilote n'a joint aucune instruction textuelle. Reconnais les pièces reçues, demande l'usage souhaité si nécessaire, ne relance pas une investigation exhaustive uniquement parce qu'elles sont présentes, et n'affirme pas les avoir lues.",
+      "Le Pilote n'a joint aucune instruction textuelle. Accueille simplement les pièces reçues. S'il n'existe aucun travail antérieur ouvert, ce premier envoi n'exige pas de choisir un rattachement. Ne relance pas une investigation exhaustive uniquement parce qu'elles sont présentes, et n'affirme pas les avoir lues.",
     );
   }
   if (input.referencedExisting) {
diff --git a/projects/sfia-studio-next/web/src/domains/preparation/projection.ts b/projects/sfia-studio-next/web/src/domains/preparation/projection.ts
index a933b1d81..d7bde678a 100644
--- a/projects/sfia-studio-next/web/src/domains/preparation/projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/preparation/projection.ts
@@ -267,9 +267,7 @@ export function draftProjectionFromQualification(input: {
    * Bootstrap: goal may seed intention only when allowGoalIntentionBootstrap is true.
    */
   const durableIntention = (input.projectIntention ?? "").trim();
-  const intentionRaw =
-    durableIntention ||
-    (input.allowGoalIntentionBootstrap === true ? input.goal.trim() : "");
+  const intentionRaw = durableIntention;
   const outcomeRaw = (input.desiredOutcome ?? "").trim();
   const scopeRaw = (input.initialScope ?? "").trim();
   const clarificationsProvided = input.clarifications !== undefined;
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts b/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
index fcfe69541..15642dc08 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
@@ -981,6 +981,15 @@ test("U01-U16 documentary library, viewer, menu, chips and deletion", async ({ p
     .boundingBox();
   expect(Math.round(shortMenu?.width ?? 0)).toBe(Math.round(longMenu?.width ?? -1));
   expect(Math.round(shortMenu?.height ?? 0)).toBe(Math.round(longMenu?.height ?? -1));
+  expect(Math.round(shortMenu?.x ?? 0)).toBe(Math.round(longMenu?.x ?? -1));
+  const menuBoxes = await page.locator("[data-imported-source-menu-trigger]").evaluateAll((nodes) =>
+    nodes.map((node) => {
+      const box = node.getBoundingClientRect();
+      return { x: Math.round(box.x), w: Math.round(box.width), h: Math.round(box.height) };
+    }),
+  );
+  expect(new Set(menuBoxes.map((box) => box.x)).size).toBe(1);
+  expect(new Set(menuBoxes.map((box) => `${box.w}x${box.h}`)).size).toBe(1);
   await expect(page.getByTestId(`imported-source-card-${byName["guide.pdf"]!.id}`).locator("[data-format='pdf']")).toHaveCount(1);
   const closedBox = await page.getByTestId("imported-sources-panel").boundingBox();
   expect(closedBox?.width ?? 0).toBeGreaterThan(500);
@@ -998,15 +1007,35 @@ test("U01-U16 documentary library, viewer, menu, chips and deletion", async ({ p
   await page.getByTestId(`imported-source-card-${byName["guide.pdf"]!.id}`).click();
   await expect(page.getByTestId("imported-source-pdf")).toBeVisible();
   await expect(page.getByTestId("pdf-canvas")).toBeVisible({ timeout: 15_000 });
-  const pdfBefore = await page.getByTestId("pdf-canvas").evaluate((el) => (el as HTMLCanvasElement).width);
+  await expect(page.getByTestId("imported-source-zoom-in")).toHaveCount(0);
+  await expect(page.getByTestId("imported-source-zoom-out")).toHaveCount(0);
+  const pdfMetrics = await page.getByTestId("pdf-canvas").evaluate((el) => {
+    const canvas = el as HTMLCanvasElement;
+    return { width: canvas.width, clientWidth: canvas.clientWidth, dpr: canvas.dataset.dpr };
+  });
+  expect(pdfMetrics.width).toBeGreaterThanOrEqual(pdfMetrics.clientWidth);
+  const pdfBefore = pdfMetrics.clientWidth;
   const viewerBody = await page.getByTestId("imported-source-detail").locator(".git-preview-body").boundingBox();
   expect(viewerBody?.height ?? 0).toBeGreaterThan(280);
-  await page.getByTestId("imported-source-zoom-in").click();
+  await page.getByRole("button", { name: "Augmenter le zoom" }).click();
   await expect
-    .poll(async () => page.getByTestId("pdf-canvas").evaluate((el) => (el as HTMLCanvasElement).width))
+    .poll(async () => page.getByTestId("pdf-canvas").evaluate((el) => (el as HTMLCanvasElement).clientWidth))
     .toBeGreaterThan(pdfBefore);
+  await page.getByTestId("imported-source-zoom-fit").click();
   await page.getByTestId(`imported-source-card-${byName["schema.png"]!.id}`).click();
   await expect(page.getByTestId("imported-source-image")).toBeVisible();
+  const imageFrame = await page.getByTestId("imported-source-image-frame").boundingBox();
+  const imageBody = await page.getByTestId("imported-source-detail").locator(".git-preview-body").boundingBox();
+  expect(imageFrame?.height ?? 0).toBeGreaterThan((imageBody?.height ?? 0) * 0.8);
+  const imageRatio = await page.getByTestId("imported-source-image").evaluate((el) => {
+    const img = el as HTMLImageElement;
+    return { cw: img.clientWidth, ch: img.clientHeight, nw: img.naturalWidth, nh: img.naturalHeight };
+  });
+  expect(Math.abs(imageRatio.cw / imageRatio.ch - imageRatio.nw / imageRatio.nh)).toBeLessThan(0.05);
+  const actionTops = await page.getByTestId("imported-source-detail").locator(".git-preview-actions button, .git-preview-actions a").evaluateAll((nodes) =>
+    nodes.map((node) => Math.round(node.getBoundingClientRect().top)),
+  );
+  expect(Math.max(...actionTops) - Math.min(...actionTops)).toBeLessThanOrEqual(2);
   const imageBefore = await page.getByTestId("imported-source-image").evaluate((el) => (el as HTMLImageElement).clientWidth);
   await page.getByTestId("imported-source-zoom-in").click();
   await expect
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/imported-sources.test.ts b/projects/sfia-studio-next/web/tests/continuous-integration/imported-sources.test.ts
index 901eb0926..738791792 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/imported-sources.test.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/imported-sources.test.ts
@@ -10,8 +10,10 @@ import {
   listImportedSources,
   readImportedSourceText,
   resolveUploadsForTurn,
+  retryImportedSourceExtraction,
   stageImportedUpload,
 } from "@/domains/imported-sources/service";
+import { importedSourceFragments } from "@/db/schema";
 import { detectImportedFormat } from "@/domains/imported-sources/detect-format";
 import { extractImportedBytes } from "@/domains/imported-sources/extract-pipeline";
 import { newId } from "@/lib/ids";
@@ -394,4 +396,101 @@ describe("imported sources", () => {
     expect(again).toHaveLength(0);
     expect(await listImportedSources(owner, preparation.id)).toHaveLength(0);
   });
+
+  it("EX01 EX02 EX03 extract TXT Markdown and textual PDF through the isolated worker", async () => {
+    const owner = await pilot("Pilote EX");
+    const preparation = await openOrCreatePreparation(owner);
+    const pdf = Buffer.from(
+      "%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Count 1/Kids[3 0 R]>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 300 144]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>endobj\n4 0 obj<</Length 68>>stream\nBT /F1 12 Tf 20 100 Td (Guide synthetique Orion) Tj ET\nendstream\nendobj\n5 0 obj<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>endobj\ntrailer<</Size 6/Root 1 0 R>>\nstartxref\n0\n%%EOF\n",
+      "utf8",
+    );
+    const sessionId = newId("sess");
+    const uploads = [];
+    for (const file of [
+      { name: "note-01.txt", bytes: Buffer.from("Alpha distinctif TXT.", "utf8"), mime: "text/plain" },
+      { name: "note-01.md", bytes: Buffer.from("# Titre MD\n\nBeta distinctif Markdown.", "utf8"), mime: "text/markdown" },
+      { name: "guide.pdf", bytes: pdf, mime: "application/pdf" },
+    ]) {
+      const staged = await stageImportedUpload({
+        pilotId: owner,
+        preparationId: preparation.id,
+        sessionId,
+        filename: file.name,
+        bytes: file.bytes,
+      });
+      uploads.push(staged.uploadId);
+    }
+    const resolved = await resolveUploadsForTurn({
+      pilotId: owner,
+      preparationId: preparation.id,
+      sessionId,
+      uploadIds: uploads,
+    });
+    const ctx = await getPreparationContext(owner, preparation.id);
+    const reserved = await reserveTurnCommand({
+      conversationId: ctx.conversation!.id,
+      ownerPilotId: owner,
+      clientTurnKey: newId("turn"),
+      content: "",
+      binding: resolved.binding,
+    });
+    if (reserved.kind !== "fresh") throw new Error("expected fresh turn");
+    await admitImportedSourcesInTurn({
+      pilotId: owner,
+      preparationId: preparation.id,
+      projectId: null,
+      messageId: reserved.userMessageId,
+      uploads: resolved.admitted,
+    });
+    await drainImportedSourceJobs();
+    const inventory = await listImportedSources(owner, preparation.id);
+    expect(inventory.every((row) => row.status === "AVAILABLE" || row.status === "PARTIAL")).toBe(true);
+    expect(inventory.find((row) => row.originalFilename === "note-01.txt")?.detectedFamily).toBe("TEXT");
+    expect(inventory.find((row) => row.originalFilename === "note-01.md")?.detectedFamily).toBe("TEXT");
+    expect(inventory.find((row) => row.originalFilename === "guide.pdf")?.detectedFamily).toBe("PDF");
+    const txt = inventory.find((row) => row.originalFilename === "note-01.txt")!;
+    const md = inventory.find((row) => row.originalFilename === "note-01.md")!;
+    const pdfRow = inventory.find((row) => row.originalFilename === "guide.pdf")!;
+    expect(JSON.stringify(await readImportedSourceText({ pilotId: owner, preparationId: preparation.id, sourceId: txt.id }))).toMatch(/Alpha distinctif TXT/);
+    expect(JSON.stringify(await readImportedSourceText({ pilotId: owner, preparationId: preparation.id, sourceId: md.id }))).toMatch(/Beta distinctif Markdown/);
+    expect(JSON.stringify(await readImportedSourceText({ pilotId: owner, preparationId: preparation.id, sourceId: pdfRow.id }))).toMatch(/Guide synthetique Orion/);
+    const fragments = await db.select().from(importedSourceFragments).where(eq(importedSourceFragments.sourceId, txt.id));
+    expect(fragments.length).toBeGreaterThan(0);
+  });
+
+  it("EX05 EX06 keep classification when the worker is unavailable, then retry the same source", async () => {
+    const owner = await pilot("Pilote EX worker");
+    const preparation = await openOrCreatePreparation(owner);
+    const previous = process.env.SFIA_EXTRACTION_CONTAINER;
+    process.env.SFIA_EXTRACTION_CONTAINER = "sfia-next-extraction-missing";
+    try {
+      const admitted = await admitFiles(owner, preparation.id, [
+        { name: "note-worker.txt", body: "Gamma distinctif reprise." },
+      ]);
+      await drainImportedSourceJobs();
+      const failed = (await listImportedSources(owner, preparation.id))[0]!;
+      expect(failed.status).toBe("FAILED");
+      expect(failed.detectedFamily).toBe("TEXT");
+      expect(failed.detectedMediaType).toMatch(/text\/plain/);
+      process.env.SFIA_EXTRACTION_CONTAINER = previous || "sfia-next-extraction-ci";
+      await retryImportedSourceExtraction(owner, preparation.id, admitted.ids[0]!);
+      await drainImportedSourceJobs();
+      const restored = (await listImportedSources(owner, preparation.id))[0]!;
+      expect(restored.status).toBe("AVAILABLE");
+      expect(restored.detectedFamily).toBe("TEXT");
+      expect(JSON.stringify(await readImportedSourceText({
+        pilotId: owner,
+        preparationId: preparation.id,
+        sourceId: admitted.ids[0]!,
+      }))).toMatch(/Gamma distinctif reprise/);
+      const fragments = await db
+        .select()
+        .from(importedSourceFragments)
+        .where(eq(importedSourceFragments.sourceId, admitted.ids[0]!));
+      expect(fragments.length).toBeGreaterThan(0);
+    } finally {
+      if (previous) process.env.SFIA_EXTRACTION_CONTAINER = previous;
+      else delete process.env.SFIA_EXTRACTION_CONTAINER;
+    }
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts b/projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts
index 3e91aecd7..8ba8b92d2 100644
--- a/projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts
@@ -223,6 +223,17 @@ describe("E1 functional and cognitive correction (DET)", () => {
     });
     expect(readComposerUploads(scope).map((row) => row.uploadId)).toEqual(["upl_keep"]);
     expect(readReferencedImportedSources(scope).map((row) => row.sourceId)).toEqual(["src_keep"]);
+    persistComposerUploads(scope, []);
+    writeReferencedImportedSources(scope, []);
+    restorePendingComposerPayload(scope, {
+      importedUploadIds: ["upl_old"],
+      importedUploads: [{ uploadId: "upl_old", filename: "soumis.txt", family: "TEXT" }],
+      referencedImportedSources: [
+        { sourceId: "src_old", expectedSha256: "c".repeat(64), filename: "ancien.pdf", family: "PDF" },
+      ],
+    });
+    expect(readComposerUploads(scope)).toEqual([]);
+    expect(readReferencedImportedSources(scope)).toEqual([]);
   });
 
   it("labels an attested imported-source reading by filename", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/r1-r2-projection-consolidation.test.ts b/projects/sfia-studio-next/web/tests/unit/r1-r2-projection-consolidation.test.ts
index 15ebab02d..d4f6d5176 100644
--- a/projects/sfia-studio-next/web/tests/unit/r1-r2-projection-consolidation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/r1-r2-projection-consolidation.test.ts
@@ -22,18 +22,18 @@ function asProjection(
 }
 
 describe("R1/R2 consolidation discriminants", () => {
-  it("R1-A — initialise first intention when none prior (goal bootstrap only then)", () => {
+  it("R1-A — does not copy a turn-local goal into the durable project intention", () => {
     const draft = draftProjectionFromQualification({
       preparationId: "prep-1",
       turnKey: "t-init",
       qualificationStatus: "QUALIFIED",
-      goal: "Suivre les décisions de projet",
+      goal: "Expliquer les documents",
       projectIntention: "",
       proposedProjectName: null,
       clarifications: [],
       allowGoalIntentionBootstrap: true,
-    })!;
-    expect(draft.intention?.value).toBe("Suivre les décisions de projet");
+    });
+    expect(draft?.intention?.value ?? "").toBe("");
   });
 
   it("R1-B — ordinary turn with empty projectIntention must not overwrite durable intention", () => {

```
