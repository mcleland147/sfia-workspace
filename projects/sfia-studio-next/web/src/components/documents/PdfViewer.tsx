"use client";

/**
 * In-app PDF page renderer (pdfjs-dist). No network fetches from the document.
 * Bytes are provided by an already-authorized Studio path (Git/WEB/D4).
 */

import { useEffect, useRef, useState } from "react";

export type PdfViewerProps = {
  /**
   * Base64-encoded PDF bytes from an already-authorized Studio path (Git/D4).
   * Requires an opposable server contract — never use for ad-hoc URLs.
   */
  base64?: string;
  /**
   * Opaque WEB session handle — not authorization.
   * `/api/web/pdf-viewer/*` re-checks session, project habilitation, lane, and work scope.
   */
  viewerToken?: string;
  /**
   * Same-origin authorized preview URL. Session cookies apply.
   * Never use for ad-hoc third-party URLs.
   */
  src?: string;
  title?: string;
  /** 1-based initial page when citing. */
  initialPage?: number;
  className?: string;
  zoom?: number;
  onZoomChange?: (zoom: number) => void;
  fitToken?: number;
};

async function resolvePdfBytes(props: PdfViewerProps): Promise<Uint8Array> {
  if (props.viewerToken?.trim()) {
    const res = await fetch(
      `/api/web/pdf-viewer/${encodeURIComponent(props.viewerToken.trim())}`,
      { credentials: "same-origin", cache: "no-store" },
    );
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(
        typeof err?.error === "string" ? err.error : `VIEWER_HTTP_${res.status}`,
      );
    }
    return new Uint8Array(await res.arrayBuffer());
  }
  if (props.src?.trim()) {
    const res = await fetch(props.src.trim(), { credentials: "same-origin", cache: "no-store" });
    if (!res.ok) {
      throw new Error(`VIEWER_HTTP_${res.status}`);
    }
    return new Uint8Array(await res.arrayBuffer());
  }
  if (!props.base64?.trim()) {
    throw new Error("PDF_SOURCE_MISSING");
  }
  const raw = atob(props.base64);
  const bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  return bytes;
}

type PdfDocHandle = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  doc: any;
  destroy: () => Promise<void>;
};

export function PdfViewer(props: PdfViewerProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const pageRefs = useRef<Array<HTMLDivElement | null>>([]);
  const canvasRefs = useRef<Array<HTMLCanvasElement | null>>([]);
  const renderTasks = useRef<Array<{ cancel: () => void } | null>>([]);
  const [pageCount, setPageCount] = useState(0);
  const [fitScale, setFitScale] = useState(1);
  const [frameTick, setFrameTick] = useState(0);
  const [manualZoom, setManualZoom] = useState(false);
  const [page, setPage] = useState(Math.max(1, props.initialPage ?? 1));
  const [uncontrolledZoom, setUncontrolledZoom] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [hitNote, setHitNote] = useState<string | null>(null);
  const [pageHeights, setPageHeights] = useState<number[]>([]);
  const pdfRef = useRef<PdfDocHandle | null>(null);
  const pageSizeRef = useRef<Array<{ width: number; height: number } | null>>([]);
  const renderGen = useRef(0);
  const sourceKey = props.viewerToken
    ? `token:${props.viewerToken}`
    : props.src
      ? `src:${props.src}`
      : `b64:${props.base64?.slice(0, 64) ?? ""}`;
  const zoom = props.zoom ?? uncontrolledZoom;
  const fitMode = props.fitToken != null && !manualZoom;
  const effectiveZoom = fitMode ? fitScale : zoom;
  const setZoom = (next: number | ((current: number) => number)) => {
    const current = fitMode ? fitScale : zoom;
    const value = typeof next === "function" ? next(current) : next;
    setManualZoom(true);
    if (props.onZoomChange) props.onZoomChange(value);
    else setUncontrolledZoom(value);
  };

  const scrollToPage = (next: number) => {
    const target = Math.max(1, Math.min(pageCount || next, next));
    setPage(target);
    const frame = frameRef.current;
    const node = pageRefs.current[target - 1];
    if (frame && node) {
      frame.scrollTop = Math.max(0, node.offsetTop - frame.offsetTop);
    }
  };

  useEffect(() => {
    let cancelled = false;
    const gen = ++renderGen.current;
    (async () => {
      try {
        setError(null);
        setPageCount(0);
        const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
        if (!pdfjs.GlobalWorkerOptions.workerSrc) {
          pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
        }
        const bytes = await resolvePdfBytes(props);
        if (cancelled || gen !== renderGen.current) return;
        const loadingTask = pdfjs.getDocument({
          data: bytes,
          isEvalSupported: false,
          disableFontFace: false,
          useSystemFonts: true,
          useWorkerFetch: false,
        });
        const doc = await loadingTask.promise;
        if (cancelled || gen !== renderGen.current) {
          await doc.destroy();
          return;
        }
        const prev = pdfRef.current;
        pdfRef.current = { doc, destroy: () => doc.destroy() };
        void prev?.destroy();
        pageSizeRef.current = [];
        setPageCount(doc.numPages);
        const initial = Math.max(1, props.initialPage ?? 1);
        setPage(Math.min(initial, doc.numPages));
      } catch (e) {
        if (!cancelled && gen === renderGen.current) {
          setError(String((e as Error)?.message ?? e).slice(0, 200));
        }
      }
    })();
    return () => {
      cancelled = true;
      const cur = pdfRef.current;
      pdfRef.current = null;
      void cur?.destroy();
    };
    // sourceKey captures token/base64 identity; initialPage applied on load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sourceKey]);

  useEffect(() => {
    if (props.initialPage && pageCount > 0) {
      const target = Math.min(Math.max(1, props.initialPage), pageCount);
      const timer = window.setTimeout(() => scrollToPage(target), 0);
      return () => window.clearTimeout(timer);
    }
    return undefined;
    // scroll after pages exist; citation must land on the requested page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.initialPage, pageCount, pageHeights.length]);

  useEffect(() => {
    setManualZoom(false);
  }, [props.fitToken, sourceKey]);

  useEffect(() => {
    const cur = pdfRef.current;
    if (!cur || pageCount < 1) return;
    let cancelled = false;
    for (const task of renderTasks.current) {
      try {
        task?.cancel();
      } catch {
        /* previous render already finished */
      }
    }
    renderTasks.current = [];
    (async () => {
      try {
        const frame = frameRef.current;
        const available = Math.max(160, (frame?.clientWidth ?? 640) - 24);
        const first = await cur.doc.getPage(1);
        if (cancelled) return;
        const base = first.getViewport({ scale: 1 });
        const nextFit = Math.max(0.5, Math.min(2.5, available / base.width));
        const scale = fitMode ? nextFit : zoom;
        const dpr = Math.min(2, typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1);
        const heights: number[] = [];
        const maxRenderPixels = 8_000_000;
        const fallbackSize = { width: base.width, height: base.height };
        for (let index = 1; index <= pageCount; index++) {
          const nearCurrent = Math.abs(index - page) <= 2;
          const canvas = canvasRefs.current[index - 1];
          if (!nearCurrent) {
            const known = pageSizeRef.current[index - 1] ?? fallbackSize;
            heights.push(Math.floor(known.height * scale));
            if (canvas && (canvas.width > 0 || canvas.height > 0)) {
              canvas.width = 0;
              canvas.height = 0;
            }
            continue;
          }
          const pdfPage = index === 1 ? first : await cur.doc.getPage(index);
          if (cancelled) return;
          const unscaled = pdfPage.getViewport({ scale: 1 });
          pageSizeRef.current[index - 1] = { width: unscaled.width, height: unscaled.height };
          let viewport = pdfPage.getViewport({ scale });
          const product = viewport.width * viewport.height * dpr * dpr;
          if (product > maxRenderPixels) {
            const factor = Math.sqrt(maxRenderPixels / product);
            viewport = pdfPage.getViewport({ scale: scale * factor });
            if (viewport.width * viewport.height * dpr * dpr > maxRenderPixels) {
              setError("RENDER_DIMS_EXCEEDED");
              return;
            }
          }
          heights.push(Math.floor(viewport.height));
          if (!canvas) continue;
          const ctx = canvas.getContext("2d");
          if (!ctx) continue;
          canvas.width = Math.floor(viewport.width * dpr);
          canvas.height = Math.floor(viewport.height * dpr);
          canvas.style.width = `${Math.floor(viewport.width)}px`;
          canvas.style.height = `${Math.floor(viewport.height)}px`;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          const task = pdfPage.render({ canvasContext: ctx, viewport });
          renderTasks.current[index - 1] = task;
          await task.promise;
        }
        if (!cancelled) {
          setPageHeights(heights);
          if (fitMode) setFitScale(nextFit);
        }
      } catch (e) {
        const message = String((e as Error)?.message ?? e);
        if (!cancelled && !/cancel/i.test(message)) setError(message.slice(0, 200));
      }
    })();
    return () => {
      cancelled = true;
      for (const task of renderTasks.current) {
        try {
          task?.cancel();
        } catch {
          /* best effort */
        }
      }
    };
  }, [zoom, page, pageCount, fitMode, frameTick, props.fitToken]);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || typeof ResizeObserver === "undefined") return;
    let timer = 0;
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setFrameTick((n) => n + 1), 50);
    });
    observer.observe(frame);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [pageCount]);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || pageCount < 1) return;
    const onScroll = () => {
      let current = 1;
      for (let index = 0; index < pageCount; index++) {
        const node = pageRefs.current[index];
        if (!node) continue;
        if (node.offsetTop - frame.offsetTop <= frame.scrollTop + 24) current = index + 1;
      }
      setPage(current);
    };
    frame.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => frame.removeEventListener("scroll", onScroll);
  }, [pageCount, pageHeights]);

  async function runSearch() {
    const cur = pdfRef.current;
    const q = query.trim().toLowerCase();
    if (!cur || !q) {
      setHitNote(null);
      return;
    }
    for (let p = 1; p <= pageCount; p++) {
      const pdfPage = await cur.doc.getPage(p);
      const content = await pdfPage.getTextContent();
      const text = content.items
        .map((it: { str?: string }) => it.str || "")
        .join(" ")
        .toLowerCase();
      if (text.includes(q)) {
        scrollToPage(p);
        setHitNote(`Trouvé page ${p}`);
        return;
      }
    }
    setHitNote("Aucune occurrence dans les pages chargées");
  }

  if (error) {
    return (
      <div className="fig-alert" role="alert" data-testid="pdf-viewer-error">
        Aperçu PDF indisponible — {error}
      </div>
    );
  }

  return (
    <div className={props.className} data-testid="pdf-viewer">
      <div className="pdf-viewer-toolbar flex flex-wrap items-center gap-2 mb-2 text-sm">
        <button
          type="button"
          className="git-btn-secondary"
          disabled={page <= 1}
          onClick={() => scrollToPage(page - 1)}
          aria-label="Page précédente"
        >
          Précédente
        </button>
        <span data-testid="pdf-page-indicator" aria-live="polite">
          Page {page} / {pageCount || "…"}
        </span>
        <button
          type="button"
          className="git-btn-secondary"
          disabled={pageCount > 0 && page >= pageCount}
          onClick={() => scrollToPage(page + 1)}
          aria-label="Page suivante"
        >
          Suivante
        </button>
        <button
          type="button"
          className="git-btn-secondary"
          onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))))}
          aria-label="Réduire le zoom"
        >
          −
        </button>
        <span aria-label={`Zoom ${Math.round(effectiveZoom * 100)} pour cent`}>
          {Math.round(effectiveZoom * 100)}%
        </span>
        <button
          type="button"
          className="git-btn-secondary"
          onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
          aria-label="Augmenter le zoom"
        >
          +
        </button>
        <input
          className="border px-2 py-1 rounded"
          placeholder="Rechercher…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          data-testid="pdf-search-input"
          aria-label="Rechercher dans le PDF"
        />
        <button
          type="button"
          className="git-btn-secondary"
          onClick={() => void runSearch()}
          aria-label="Lancer la recherche"
        >
          Chercher
        </button>
        {hitNote ? (
          <span data-testid="pdf-search-hit" role="status">
            {hitNote}
          </span>
        ) : null}
      </div>
      <div
        ref={frameRef}
        className="pdf-viewer-frame overflow-auto border border-neutral-200 bg-neutral-50"
      >
        <div className="pdf-viewer-pages">
          {Array.from({ length: pageCount }, (_, index) => (
            <div
              key={`pdf-page-${index + 1}`}
              ref={(node) => {
                pageRefs.current[index] = node;
              }}
              className="pdf-viewer-page"
              data-testid={`pdf-page-${index + 1}`}
              style={{ minHeight: pageHeights[index] ? `${pageHeights[index]}px` : 240 }}
            >
              <canvas
                ref={(node) => {
                  canvasRefs.current[index] = node;
                }}
                data-testid={index + 1 === page ? "pdf-canvas" : `pdf-canvas-${index + 1}`}
                data-dpr={
                  typeof window !== "undefined"
                    ? String(Math.min(2, window.devicePixelRatio || 1))
                    : "1"
                }
                role="img"
                aria-label={
                  props.title
                    ? `Page ${index + 1} du document ${props.title}`
                    : `Page ${index + 1} du PDF`
                }
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
