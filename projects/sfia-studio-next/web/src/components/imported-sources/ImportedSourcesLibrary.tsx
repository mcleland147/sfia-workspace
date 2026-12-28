"use client";

import { useEffect, useMemo, useState } from "react";
import { SafeMarkdown } from "@/components/SafeMarkdown";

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

function familyLabel(family: string) {
  if (family === "IMAGE") return "Image";
  if (family === "PDF") return "PDF";
  if (family === "TEXT") return "Texte";
  if (family === "WORD") return "Document";
  if (family === "SPREADSHEET") return "Tableur";
  if (family === "PRESENTATION") return "Présentation";
  return "Document";
}

function familyGlyph(family: string) {
  if (family === "PDF") return "PDF";
  if (family === "WORD") return "DOC";
  if (family === "SPREADSHEET") return "XLS";
  if (family === "PRESENTATION") return "PPT";
  if (family === "IMAGE") return "IMG";
  if (family === "TEXT") return "TXT";
  return "FIC";
}

function isMarkdown(source: SourceItem) {
  return (
    source.detectedMediaType.includes("markdown") ||
    source.originalFilename.toLowerCase().endsWith(".md")
  );
}

function isTextLike(source: SourceItem) {
  return (
    source.detectedFamily === "TEXT" ||
    source.detectedMediaType.startsWith("text/") ||
    isMarkdown(source)
  );
}

function canPreviewOriginal(source: SourceItem) {
  return source.detectedMediaType.startsWith("image/") || source.detectedMediaType === "application/pdf";
}

export function ImportedSourcesLibrary(props: {
  preparationId: string;
  initialSourceId?: string | null;
  onExchangeWithNora?: (source: {
    sourceId: string;
    filename: string;
    contentSha256: string;
  }) => void;
}) {
  const [sources, setSources] = useState<SourceItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detail, setDetail] = useState<string>("");
  const [detailError, setDetailError] = useState<string>("");
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [menuId, setMenuId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [loading, setLoading] = useState(true);
  const selected = sources.find((s) => s.id === selectedId) ?? null;
  const open = Boolean(selected);

  async function reload() {
    const res = await fetch(`/api/preparations/${props.preparationId}/imported-sources`);
    if (!res.ok) {
      setLoading(false);
      return;
    }
    const body = (await res.json()) as { sources: SourceItem[] };
    setSources(body.sources ?? []);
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

  async function openSource(id: string) {
    setSelectedId(id);
    setMenuId(null);
    setZoom(1);
    setDetail("");
    setDetailError("");
    const res = await fetch(`/api/preparations/${props.preparationId}/imported-sources/${id}`);
    if (!res.ok) {
      setDetailError("Cette source n'est plus disponible.");
      return;
    }
    const body = (await res.json()) as {
      source?: SourceItem;
      detail?: { page?: { excerpt?: string; text?: string }; message?: string };
    };
    if (body.source?.id && body.source.id !== id) {
      setDetailError("La source affichée ne correspond pas à la sélection.");
      return;
    }
    setDetail(
      body.detail?.page?.text ||
        body.detail?.page?.excerpt ||
        body.detail?.message ||
        "",
    );
  }

  function closeViewer() {
    setSelectedId(null);
    setDetail("");
    setDetailError("");
    setConfirmId(null);
    setMenuId(null);
    setZoom(1);
  }

  async function retrySource(id: string) {
    await fetch(`/api/preparations/${props.preparationId}/imported-sources/${id}`, { method: "POST" });
    await reload();
    await openSource(id);
  }

  async function removeSource(id: string) {
    const res = await fetch(`/api/preparations/${props.preparationId}/imported-sources/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setConfirmId(null);
      if (selectedId === id) closeViewer();
      await reload();
    }
  }

  const preview = useMemo(() => {
    if (!selected) return null;
    if (detailError) {
      return <p data-testid="imported-source-unavailable">{detailError}</p>;
    }
    if (canPreviewOriginal(selected)) {
      if (selected.detectedMediaType.startsWith("image/")) {
        return (
          <img
            data-testid="imported-source-image"
            alt={selected.originalFilename}
            src={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/preview`}
            style={{ maxWidth: "100%", height: "auto", transform: `scale(${zoom})`, transformOrigin: "top left" }}
          />
        );
      }
      return (
        <iframe
          data-testid="imported-source-pdf"
          title={`Aperçu ${selected.originalFilename}`}
          src={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/preview`}
          style={{ width: "100%", minHeight: 480, border: 0, transform: `scale(${zoom})`, transformOrigin: "top left" }}
        />
      );
    }
    if (isMarkdown(selected) && detail) {
      return (
        <div data-testid="imported-source-markdown">
          <SafeMarkdown content={detail} />
        </div>
      );
    }
    if (isTextLike(selected) && detail) {
      return (
        <pre data-testid="imported-source-text" style={{ whiteSpace: "pre-wrap", overflowX: "auto" }}>
          {detail}
        </pre>
      );
    }
    return (
      <p data-testid="imported-source-preview-unavailable">
        Aperçu non disponible
      </p>
    );
  }, [detail, detailError, props.preparationId, selected, zoom]);

  return (
    <div
      className={`imported-library${open ? " is-open" : " is-closed"}`}
      data-testid="imported-sources-library"
      data-open={open ? "1" : "0"}
    >
      <div className="imported-library-list" data-testid="imported-sources-list">
        {loading ? <p>Chargement des sources…</p> : null}
        {!loading && sources.length === 0 ? (
          <p data-testid="imported-sources-empty">Aucune source importée.</p>
        ) : (
          sources.map((source) => (
            <div
              key={source.id}
              className={`imported-library-card${selectedId === source.id ? " is-selected" : ""}`}
            >
              <button
                type="button"
                className="doc-card-list"
                data-testid={`imported-source-card-${source.id}`}
                aria-pressed={selectedId === source.id}
                onClick={() => void openSource(source.id)}
              >
                <span aria-label={source.detectedFamily}>{familyGlyph(source.detectedFamily)}</span>
                <span>{source.originalFilename}</span>
                <span>{familyLabel(source.detectedFamily)}</span>
                <span>{source.userStatusLabel}</span>
              </button>
              <button
                type="button"
                data-testid={`imported-source-menu-${source.id}`}
                aria-label={`Actions ${source.originalFilename}`}
                onClick={() => setMenuId((cur) => (cur === source.id ? null : source.id))}
              >
                ⋯
              </button>
              {menuId === source.id ? (
                <div className="imported-library-menu" data-testid={`imported-source-actions-${source.id}`}>
                  <button type="button" onClick={() => void openSource(source.id)}>
                    Ouvrir
                  </button>
                  <a href={`/api/preparations/${props.preparationId}/imported-sources/${source.id}/original`}>
                    Télécharger l&apos;original
                  </a>
                  {props.onExchangeWithNora ? (
                    <button
                      type="button"
                      data-testid="imported-source-exchange-nora"
                      onClick={() =>
                        props.onExchangeWithNora?.({
                          sourceId: source.id,
                          filename: source.originalFilename,
                          contentSha256: source.contentSha256 ?? "",
                        })
                      }
                    >
                      Échanger avec Nora
                    </button>
                  ) : null}
                  <button
                    type="button"
                    data-testid="imported-source-delete"
                    onClick={() => setConfirmId(source.id)}
                  >
                    Supprimer
                  </button>
                </div>
              ) : null}
            </div>
          ))
        )}
      </div>
      {open && selected ? (
        <section className="imported-library-viewer" data-testid="imported-source-detail">
          <header className="imported-library-viewer-bar">
            <h2>{selected.originalFilename}</h2>
            <p>
              {familyLabel(selected.detectedFamily)} · {selected.userStatusLabel}
            </p>
            <div className="imported-library-viewer-tools">
              {canPreviewOriginal(selected) ? (
                <>
                  <button type="button" onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))}>
                    Zoom −
                  </button>
                  <button type="button" onClick={() => setZoom((z) => Math.min(2.5, z + 0.25))}>
                    Zoom +
                  </button>
                </>
              ) : null}
              <a href={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/original`}>
                Télécharger l&apos;original
              </a>
              {props.onExchangeWithNora ? (
                <button
                  type="button"
                  data-testid="imported-source-exchange-nora"
                  onClick={() =>
                    props.onExchangeWithNora?.({
                      sourceId: selected.id,
                      filename: selected.originalFilename,
                      contentSha256: selected.contentSha256 ?? "",
                    })
                  }
                >
                  Échanger avec Nora
                </button>
              ) : null}
              <button
                type="button"
                data-testid="imported-source-close"
                aria-label="Fermer la visionneuse"
                onClick={closeViewer}
              >
                X
              </button>
            </div>
          </header>
          <div className="imported-library-viewer-body">{preview}</div>
          {selected.status === "FAILED" ? (
            <button type="button" data-testid="imported-source-retry" onClick={() => void retrySource(selected.id)}>
              Reprendre l&apos;extraction
            </button>
          ) : null}
          {confirmId === selected.id ? (
            <div data-testid="imported-source-delete-confirm">
              <p>
                Cette suppression est définitive. Le fichier ne pourra plus être lu, téléchargé ni réutilisé.
                Les documents Nora, sujets et décisions déjà produits restent inchangés.
              </p>
              <button type="button" onClick={() => void removeSource(selected.id)}>
                Supprimer définitivement
              </button>
              <button type="button" onClick={() => setConfirmId(null)}>
                Annuler
              </button>
            </div>
          ) : (
            <button type="button" data-testid="imported-source-delete" onClick={() => setConfirmId(selected.id)}>
              Supprimer
            </button>
          )}
        </section>
      ) : null}
      {confirmId && !open ? (
        <div data-testid="imported-source-delete-confirm">
          <p>
            Cette suppression est définitive. Le fichier ne pourra plus être lu, téléchargé ni réutilisé.
            Les documents Nora, sujets et décisions déjà produits restent inchangés.
          </p>
          <button type="button" onClick={() => void removeSource(confirmId)}>
            Supprimer définitivement
          </button>
          <button type="button" onClick={() => setConfirmId(null)}>
            Annuler
          </button>
        </div>
      ) : null}
    </div>
  );
}
