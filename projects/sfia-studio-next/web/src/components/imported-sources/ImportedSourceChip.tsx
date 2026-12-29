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
