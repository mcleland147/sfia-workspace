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
