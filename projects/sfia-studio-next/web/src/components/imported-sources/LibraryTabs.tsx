"use client";

import { useMemo, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { ImportedSourcesLibrary } from "./ImportedSourcesLibrary";

export function LibraryTabs(props: {
  preparationId: string | null;
  documents: ReactNode;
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
  const params = useSearchParams();
  const requestedSource = params.get("importedSource");
  const [tab, setTab] = useState<"nora" | "imported">(requestedSource ? "imported" : "nora");
  const initialSourceId = useMemo(() => requestedSource, [requestedSource]);
  return (
    <div className="document-library" data-testid="document-library-tabs">
      <div className="journal-tabs library-tabs" role="tablist" data-testid="library-tabs">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "nora"}
          className={`journal-tab${tab === "nora" ? " is-active" : ""}`}
          data-testid="library-tab-nora"
          onClick={() => setTab("nora")}
        >
          Documents Nora
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "imported"}
          className={`journal-tab${tab === "imported" ? " is-active" : ""}`}
          data-testid="library-tab-imported"
          onClick={() => setTab("imported")}
        >
          Sources importées
        </button>
      </div>
      {tab === "nora" ? props.documents : null}
      {tab === "imported" && props.preparationId ? (
        <ImportedSourcesLibrary
          preparationId={props.preparationId}
          initialSourceId={initialSourceId}
          onExchangeWithNora={props.onExchangeWithNora}
          onPilotConsulted={props.onPilotConsulted}
        />
      ) : null}
    </div>
  );
}
