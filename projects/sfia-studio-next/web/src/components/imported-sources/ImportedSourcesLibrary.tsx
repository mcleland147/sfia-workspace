"use client";

import { useEffect, useState } from "react";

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

function familyGlyph(family: string) {
  if (family === "PDF") return "PDF";
  if (family === "WORD") return "DOC";
  if (family === "SPREADSHEET") return "XLS";
  if (family === "PRESENTATION") return "PPT";
  if (family === "IMAGE") return "IMG";
  if (family === "TEXT") return "TXT";
  return "FIC";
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
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const selected = sources.find((s) => s.id === selectedId) ?? null;

  async function reload() {
    const res = await fetch(`/api/preparations/${props.preparationId}/imported-sources`);
    if (!res.ok) return;
    const body = (await res.json()) as { sources: SourceItem[] };
    setSources(body.sources ?? []);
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
    const res = await fetch(`/api/preparations/${props.preparationId}/imported-sources/${id}`);
    if (!res.ok) {
      setDetail("Source introuvable.");
      return;
    }
    const body = (await res.json()) as {
      detail?: { page?: { excerpt?: string; text?: string }; message?: string };
    };
    setDetail(
      body.detail?.page?.excerpt ||
        body.detail?.page?.text ||
        body.detail?.message ||
        "Aucun contenu exploitable pour le moment.",
    );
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
      setSelectedId(null);
      setDetail("");
      await reload();
    }
  }

  return (
    <div className="doc-workspace-7030" data-testid="imported-sources-library">
      <div className="doc-panel-list">
        {sources.length === 0 ? (
          <p data-testid="imported-sources-empty">Aucune source importée.</p>
        ) : (
          sources.map((source) => (
            <button
              key={source.id}
              type="button"
              className="doc-card-list"
              data-testid={`imported-source-card-${source.id}`}
              onClick={() => void openSource(source.id)}
            >
              <span aria-label={source.detectedFamily}>{familyGlyph(source.detectedFamily)}</span>
              <span>{source.originalFilename}</span>
              <span>{source.userStatusLabel}</span>
              <span>{Math.max(1, Math.round(source.byteSize / 1024))} Ko</span>
            </button>
          ))
        )}
      </div>
      <aside>
        {selected ? (
          <div data-testid="imported-source-detail">
            <h2>{selected.originalFilename}</h2>
            <p>{selected.userStatusLabel}</p>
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
            {(selected.detectedMediaType.startsWith("image/") || selected.detectedMediaType === "application/pdf") && (
              <iframe
                title={`Aperçu ${selected.originalFilename}`}
                src={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/preview`}
                style={{ width: "100%", minHeight: 240, border: 0 }}
              />
            )}
            <pre style={{ whiteSpace: "pre-wrap" }} data-testid="imported-source-excerpt">
              {detail}
            </pre>
            <p>
              <a href={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/original`}>
                Télécharger l&apos;original
              </a>
            </p>
            {selected.status === "FAILED" ? (
              <button type="button" data-testid="imported-source-retry" onClick={() => void retrySource(selected.id)}>
                Reprendre l&apos;extraction
              </button>
            ) : null}
            {confirmId === selected.id ? (
              <div data-testid="imported-source-delete-confirm">
                <p>Cette suppression est définitive. Le fichier ne pourra plus être consulté.</p>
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
          </div>
        ) : (
          <p>Sélectionnez une source importée.</p>
        )}
      </aside>
    </div>
  );
}
