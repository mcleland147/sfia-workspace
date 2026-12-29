"use client";

const COMMON = {
  viewBox: "0 0 24 24",
  width: 16,
  height: 16,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
};

/** Stroke pictograms aligned with pictogrammes-studio.svg — labels stay visible beside them. */
export function StudioNavIcon({ name }: { name: string }) {
  switch (name) {
    case "travail":
      return (
        <svg {...COMMON}>
          <path d="M5 6h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-4 3v-3H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
        </svg>
      );
    case "projet":
      return (
        <svg {...COMMON}>
          <rect x="4" y="4" width="7" height="7" rx="1.2" />
          <rect x="13" y="4" width="7" height="7" rx="1.2" />
          <rect x="4" y="13" width="7" height="7" rx="1.2" />
          <rect x="13" y="13" width="7" height="7" rx="1.2" />
        </svg>
      );
    case "journal":
      return (
        <svg {...COMMON}>
          <path d="M6 4h11a2 2 0 0 1 2 2v14H8a2 2 0 0 0-2 2V4Z" />
          <path d="M6 4a2 2 0 0 0-2 2v14" />
          <path d="M9 8h7M9 12h7" />
        </svg>
      );
    case "pilotage":
      return (
        <svg {...COMMON}>
          <circle cx="6" cy="6" r="2" />
          <circle cx="18" cy="18" r="2" />
          <path d="M8 6h5a3 3 0 0 1 3 3v6" />
        </svg>
      );
    case "document":
      return (
        <svg {...COMMON}>
          <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
          <path d="M14 3v5h5" />
        </svg>
      );
    case "git":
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
    case "publication":
      return (
        <svg {...COMMON}>
          <path d="M5 19V9M10 19V5M15 19v-7M20 19V8" />
        </svg>
      );
    case "sas":
      return (
        <svg {...COMMON}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 8v4l3 2" />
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
