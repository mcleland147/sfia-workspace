"use client";

import { useEffect, useRef, useState } from "react";
import { SafeMarkdown } from "@/components/SafeMarkdown";
import { PdfViewer } from "@/components/documents/PdfViewer";
import {
  ImportedSourceGlyph,
  importedSourceFamilyLabel,
} from "./ImportedSourceChip";

type SourceItem = {
  id: string;
  originalFilename: string;
  detectedFamily: string;
  detectedMediaType: string;
  byteSize: number;
  userStatusLabel: string;
  status: string;
  createdAt: string;
  contentSha256?: string;
};

type Consultation = {
  kind?: string;
  text?: string | null;
  truncated?: boolean;
  contentSha256?: string;
};

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} o`;
  return `${Math.max(1, Math.round(bytes / 1024))} Ko`;
}

function isMarkdown(source: SourceItem) {
  return (
    source.detectedMediaType.includes("markdown") ||
    source.originalFilename.toLowerCase().endsWith(".md")
  );
}

function canPreviewOriginal(source: SourceItem) {
  const name = source.originalFilename.toLowerCase();
  return (
    source.detectedFamily === "PDF" ||
    source.detectedFamily === "IMAGE" ||
    source.detectedMediaType.startsWith("image/") ||
    source.detectedMediaType === "application/pdf" ||
    name.endsWith(".pdf") ||
    /\.(png|jpe?g|webp|gif)$/.test(name)
  );
}

export function ImportedSourcesLibrary(props: {
  preparationId: string;
  initialSourceId?: string | null;
  onExchangeWithNora?: (source: {
    sourceId: string;
    filename: string;
    contentSha256: string;
    family?: string;
  }) => void;
  onPilotConsulted?: (source: {
    sourceId: string;
    filename: string;
    contentSha256?: string | null;
  }) => void;
}) {
  const [sources, setSources] = useState<SourceItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [consultation, setConsultation] = useState<Consultation | null>(null);
  const [detailError, setDetailError] = useState("");
  const [confirm, setConfirm] = useState<SourceItem | null>(null);
  const [menu, setMenu] = useState<{ source: SourceItem; top: number; left: number } | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pdfFitToken, setPdfFitToken] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");
  const requestSeq = useRef(0);
  const menuTrigger = useRef<HTMLButtonElement | null>(null);
  const selected = sources.find((s) => s.id === selectedId) ?? null;
  const open = Boolean(selected);

  async function reload() {
    const res = await fetch(`/api/preparations/${props.preparationId}/imported-sources`);
    if (!res.ok) {
      setLoadError("Les sources importées n'ont pas pu être chargées.");
      setLoading(false);
      return;
    }
    const body = (await res.json()) as { sources: SourceItem[] };
    setSources(body.sources ?? []);
    setLoadError("");
    setLoading(false);
  }

  useEffect(() => {
    void reload();
    const timer = setInterval(() => void reload(), 4000);
    return () => clearInterval(timer);
  }, [props.preparationId]);

  useEffect(() => {
    if (props.initialSourceId) void openSource(props.initialSourceId);
  }, [props.initialSourceId]);

  useEffect(() => {
    if (!menu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(null);
        menuTrigger.current?.focus();
      }
    };
    const onPointer = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("[data-imported-source-menu]")) return;
      if (target?.closest("[data-imported-source-menu-trigger]")) return;
      setMenu(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onPointer);
    };
  }, [menu]);

  async function openSource(id: string) {
    const seq = ++requestSeq.current;
    setSelectedId(id);
    setMenu(null);
    setZoom(1);
    setConsultation(null);
    setDetailError("");
    const res = await fetch(
      `/api/preparations/${props.preparationId}/imported-sources/${id}?view=consultation`,
    );
    if (seq !== requestSeq.current) return;
    if (!res.ok) {
      setDetailError("Cette source n'est plus disponible.");
      return;
    }
    const body = (await res.json()) as { source?: SourceItem; consultation?: Consultation };
    if (seq !== requestSeq.current) return;
    if (body.source?.id && body.source.id !== id) {
      setDetailError("La source affichée ne correspond pas à la sélection.");
      return;
    }
    if (
      body.source?.contentSha256 &&
      body.consultation?.contentSha256 &&
      body.source.contentSha256 !== body.consultation.contentSha256
    ) {
      setDetailError("La version consultée ne correspond plus à la source sélectionnée.");
      return;
    }
    setConsultation(body.consultation ?? null);
    props.onPilotConsulted?.({
      sourceId: id,
      filename: body.source?.originalFilename || selected?.originalFilename || "Source importée",
      contentSha256: body.source?.contentSha256 ?? body.consultation?.contentSha256 ?? null,
    });
  }

  function closeViewer() {
    requestSeq.current += 1;
    setSelectedId(null);
    setConsultation(null);
    setDetailError("");
    setConfirm(null);
    setMenu(null);
    setZoom(1);
  }

  async function retrySource(id: string) {
    await fetch(`/api/preparations/${props.preparationId}/imported-sources/${id}`, { method: "POST" });
    await reload();
    await openSource(id);
  }

  async function removeSource(source: SourceItem) {
    setActionError("");
    const res = await fetch(`/api/preparations/${props.preparationId}/imported-sources/${source.id}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      setActionError(`La suppression de « ${source.originalFilename} » n'a pas abouti.`);
      return;
    }
    setConfirm(null);
    if (selectedId === source.id) closeViewer();
    await reload();
  }

  function openMenu(source: SourceItem, trigger: HTMLButtonElement) {
    const box = trigger.getBoundingClientRect();
    menuTrigger.current = trigger;
    setMenu({
      source,
      top: Math.min(box.bottom + 6, window.innerHeight - 220),
      left: Math.min(box.right - 240, window.innerWidth - 256),
    });
  }

  const preview = (() => {
    if (!selected) return null;
    if (canPreviewOriginal(selected)) {
      if (
        selected.detectedFamily === "IMAGE" ||
        selected.detectedMediaType.startsWith("image/") ||
        /\.(png|jpe?g|webp|gif)$/i.test(selected.originalFilename)
      ) {
        return (
          <div className="imported-library-media" data-testid="imported-source-image-frame">
            <img
              data-testid="imported-source-image"
              alt={selected.originalFilename}
              src={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/preview`}
              style={
                zoom === 1
                  ? { maxWidth: "100%", maxHeight: "100%", width: "auto", height: "auto", objectFit: "contain" }
                  : { width: `${Math.round(zoom * 100)}%`, height: "auto", maxWidth: "none" }
              }
            />
          </div>
        );
      }
      return (
        <div className="imported-library-media" data-testid="imported-source-pdf">
          <PdfViewer
            src={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/preview`}
            title={selected.originalFilename}
            zoom={zoom}
            onZoomChange={setZoom}
            fitToken={pdfFitToken}
          />
        </div>
      );
    }
    if (detailError) {
      return (
        <p className="git-error" data-testid="imported-source-unavailable" role="alert">
          {detailError}
        </p>
      );
    }
    if (consultation?.kind === "text" && consultation.text != null) {
      return (
        <div data-testid={isMarkdown(selected) ? "imported-source-markdown" : "imported-source-text"}>
          {isMarkdown(selected) ? (
            <SafeMarkdown content={consultation.text} />
          ) : (
            <pre className="git-preview-pre">{consultation.text}</pre>
          )}
          {consultation.truncated ? (
            <p className="git-muted">Lecture partielle. Le téléchargement de l&apos;original reste disponible.</p>
          ) : null}
        </div>
      );
    }
    if (!consultation && !detailError) {
      return <p className="git-muted">Chargement de la source…</p>;
    }
    return (
      <div className="git-preview-unavailable" data-testid="imported-source-preview-unavailable" role="status">
        <div className="git-preview-unavailable-icon" aria-hidden="true">
          <ImportedSourceGlyph family={selected.detectedFamily} filename={selected.originalFilename} />
        </div>
        <p className="git-preview-unavailable-motif">
          {importedSourceFamilyLabel(selected.detectedFamily, selected.originalFilename)} · LECTURE SEULE
        </p>
        <h3 className="git-preview-unavailable-title">Aperçu indisponible</h3>
        <p className="git-preview-unavailable-message">
          Ce format n&apos;a pas d&apos;aperçu fidèle dans Studio.
        </p>
        <p className="git-preview-unavailable-hint">
          Téléchargez l&apos;original pour le consulter hors de cette visionneuse.
        </p>
        <a
          className="git-btn-secondary git-preview-unavailable-cta"
          href={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/original`}
        >
          Télécharger l&apos;original
        </a>
      </div>
    );
  })();

  const list = (
    <ul className="doc-card-list imported-library-list" data-testid="imported-sources-list">
      {loading ? <li className="git-muted">Chargement des sources…</li> : null}
      {loadError ? (
        <li className="git-error" role="alert">
          {loadError}
        </li>
      ) : null}
      {!loading && !loadError && sources.length === 0 ? (
        <li data-testid="imported-sources-empty">Aucune source importée.</li>
      ) : (
        sources.map((source) => (
          <li key={source.id} className="imported-library-row">
            <button
              type="button"
              className={
                open
                  ? `git-tree-row imported-library-compact${selectedId === source.id ? " is-selected" : ""}`
                  : `doc-card${selectedId === source.id ? " doc-card-selected" : ""}`
              }
              data-testid={`imported-source-card-${source.id}`}
              aria-pressed={selectedId === source.id}
              onClick={() => void openSource(source.id)}
            >
              <ImportedSourceGlyph family={source.detectedFamily} filename={source.originalFilename} />
              <div className="doc-card-body">
                <div className="doc-card-title">{source.originalFilename}</div>
                <div className="doc-card-sub">
                  {importedSourceFamilyLabel(source.detectedFamily, source.originalFilename)} · {formatSize(source.byteSize)}
                  {open ? ` · ${source.userStatusLabel}` : ""}
                </div>
              </div>
              {open ? null : <span className="git-badge-ok">{source.userStatusLabel}</span>}
            </button>
            <button
              type="button"
              className="git-btn-icon imported-library-menu-btn"
              data-testid={`imported-source-menu-${source.id}`}
              data-imported-source-menu-trigger="1"
              aria-label={`Actions ${source.originalFilename}`}
              aria-haspopup="menu"
              onMouseDown={(event) => event.stopPropagation()}
              onClick={(event) => {
                event.stopPropagation();
                openMenu(source, event.currentTarget);
              }}
            >
              ⋯
            </button>
          </li>
        ))
      )}
    </ul>
  );

  return (
    <div
      className={`imported-library${open ? " is-open" : " is-closed"}`}
      data-testid="imported-sources-library"
      data-open={open ? "1" : "0"}
    >
      {open ? (
        <div className="git-split-3070 imported-library-split">
          <section className="git-tree-panel" data-testid="imported-sources-panel">
            <h2>Sources importées</h2>
            <span className="git-badge-soft">{sources.length} fichier{sources.length > 1 ? "s" : ""}</span>
            {list}
          </section>
          <section className="git-preview-panel" data-testid="imported-source-detail">
            {selected ? (
              <>
                <header className="git-preview-head">
                  <div>
                    <h2 className="git-preview-title">{selected.originalFilename}</h2>
                    <p className="git-preview-path">
                      {importedSourceFamilyLabel(selected.detectedFamily, selected.originalFilename)} · {selected.userStatusLabel}
                    </p>
                  </div>
                  <div className="git-preview-actions">
                    {canPreviewOriginal(selected) ? (
                      selected.detectedFamily === "PDF" ||
                      selected.detectedMediaType === "application/pdf" ||
                      selected.originalFilename.toLowerCase().endsWith(".pdf") ? (
                        <button
                          type="button"
                          className="git-btn-secondary"
                          data-testid="imported-source-zoom-fit"
                          onClick={() => setPdfFitToken((n) => n + 1)}
                        >
                          Ajuster
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="git-btn-secondary"
                            data-testid="imported-source-zoom-out"
                            onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))))}
                          >
                            Zoom −
                          </button>
                          <button
                            type="button"
                            className="git-btn-secondary"
                            data-testid="imported-source-zoom-in"
                            onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
                          >
                            Zoom +
                          </button>
                          <button
                            type="button"
                            className="git-btn-secondary"
                            data-testid="imported-source-zoom-fit"
                            onClick={() => setZoom(1)}
                          >
                            Ajuster
                          </button>
                        </>
                      )
                    ) : null}
                    <a
                      className="git-btn-secondary"
                      href={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/original`}
                    >
                      Télécharger
                    </a>
                    {props.onExchangeWithNora ? (
                      <button
                        type="button"
                        className="git-btn-secondary"
                        data-testid="imported-source-exchange-nora"
                        onClick={() =>
                          props.onExchangeWithNora?.({
                            sourceId: selected.id,
                            filename: selected.originalFilename,
                            contentSha256: selected.contentSha256 ?? "",
                            family: selected.detectedFamily,
                          })
                        }
                      >
                        Échanger avec Nora
                      </button>
                    ) : null}
                    <button
                      type="button"
                      className="git-btn-icon"
                      data-testid="imported-source-close"
                      aria-label="Fermer la visionneuse"
                      onClick={closeViewer}
                    >
                      ×
                    </button>
                  </div>
                </header>
                <div className="git-preview-body">{preview}</div>
                {selected.status === "FAILED" ? (
                  <button
                    type="button"
                    className="git-btn-secondary"
                    data-testid="imported-source-retry"
                    onClick={() => void retrySource(selected.id)}
                  >
                    Reprendre l&apos;extraction
                  </button>
                ) : null}
              </>
            ) : null}
          </section>
        </div>
      ) : (
        <section className="git-preview-panel imported-library-full" data-testid="imported-sources-panel">
          <header className="git-preview-head">
            <h2 className="git-preview-title">Sources importées</h2>
            <span className="git-muted">{sources.length} fichier{sources.length > 1 ? "s" : ""}</span>
          </header>
          {list}
        </section>
      )}
      {menu ? (
        <div
          className="imported-source-menu"
          role="menu"
          data-imported-source-menu="1"
          data-testid={`imported-source-actions-${menu.source.id}`}
          style={{ top: menu.top, left: Math.max(8, menu.left) }}
        >
          <button type="button" role="menuitem" onClick={() => void openSource(menu.source.id)}>
            Ouvrir
          </button>
          <a
            role="menuitem"
            href={`/api/preparations/${props.preparationId}/imported-sources/${menu.source.id}/original`}
          >
            Télécharger l&apos;original
          </a>
          {props.onExchangeWithNora ? (
            <button
              type="button"
              role="menuitem"
              data-testid="imported-source-exchange-nora"
              onClick={() => {
                props.onExchangeWithNora?.({
                  sourceId: menu.source.id,
                  filename: menu.source.originalFilename,
                      contentSha256: menu.source.contentSha256 ?? "",
                      family: menu.source.detectedFamily,
                    });
                setMenu(null);
              }}
            >
              Échanger avec Nora
            </button>
          ) : null}
          <button
            type="button"
            role="menuitem"
            data-testid="imported-source-delete"
            onClick={() => {
              setConfirm(menu.source);
              setMenu(null);
            }}
          >
            Supprimer
          </button>
        </div>
      ) : null}
      {confirm ? (
        <div className="imported-source-confirm" data-testid="imported-source-delete-confirm" role="dialog">
          <p>
            Supprimer définitivement « {confirm.originalFilename} » ? Le fichier ne pourra plus être lu,
            téléchargé ni réutilisé. Les documents Nora, sujets et décisions déjà produits restent inchangés.
          </p>
          {actionError ? (
            <p className="git-error" role="alert">
              {actionError}
            </p>
          ) : null}
          <button type="button" className="git-btn-secondary" onClick={() => void removeSource(confirm)}>
            Supprimer définitivement
          </button>
          <button type="button" className="git-btn-secondary" onClick={() => setConfirm(null)}>
            Annuler
          </button>
        </div>
      ) : null}
    </div>
  );
}
