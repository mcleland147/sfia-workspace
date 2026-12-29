"use client";

import type { ProjectRecentItemKind } from "@/lib/project-recent-items";

const COMMON = {
  viewBox: "0 0 24 24",
  width: 14,
  height: 14,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
};

export function RecentItemIcon({ kind }: { kind: ProjectRecentItemKind }) {
  switch (kind) {
    case "bilan":
      return (
        <svg {...COMMON}>
          <path d="M7 4h10v16H7z" />
          <path d="M9 8h6M9 12h6M9 16h4" />
        </svg>
      );
    case "document_nora":
    case "imported_source":
      return (
        <svg {...COMMON}>
          <path d="M7 3h7l5 5v13H7z" />
          <path d="M14 3v5h5" />
        </svg>
      );
    case "document_git":
    case "file_git":
      return (
        <svg {...COMMON}>
          <circle cx="6" cy="6" r="2" />
          <circle cx="6" cy="18" r="2" />
          <circle cx="18" cy="12" r="2" />
          <path d="M6 8v8M8 6h5a5 5 0 0 1 5 5" />
        </svg>
      );
    case "execution":
      return (
        <svg {...COMMON}>
          <circle cx="12" cy="12" r="8" />
          <path d="m10 9 6 3-6 3V9Z" />
        </svg>
      );
    case "result":
      return (
        <svg {...COMMON}>
          <path d="M5 19V9M10 19V5M15 19v-7M20 19V8" />
        </svg>
      );
    case "proof":
      return (
        <svg {...COMMON}>
          <path d="M12 3 5 6v6c0 4.2 2.8 7.4 7 8.5 4.2-1.1 7-4.3 7-8.5V6l-7-3Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    default:
      return (
        <svg {...COMMON}>
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
  }
}
