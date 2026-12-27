"use client";

import { useState, type ReactNode } from "react";
import { ImportedSourcesLibrary } from "./ImportedSourcesLibrary";

export function LibraryTabs(props: { preparationId: string | null; documents: ReactNode }) {
  const [tab, setTab] = useState<"nora" | "imported">("nora");
  return (
    <div data-testid="document-library-tabs">
      <div className="journal-tabs" role="tablist" data-testid="library-tabs">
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
        <ImportedSourcesLibrary preparationId={props.preparationId} />
      ) : null}
    </div>
  );
}
