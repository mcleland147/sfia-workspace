"use client";

import { isCycleTypeLabelKey, type CycleTypeLabelKey } from "@/domains/pilotage/cycle-type-labels";

const COMMON = {
  viewBox: "0 0 24 24",
  width: 17,
  height: 17,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
};

export function cycleTypeIconKind(type: string | null | undefined): CycleTypeLabelKey | "unknown" {
  const raw = (type ?? "").trim();
  return isCycleTypeLabelKey(raw) ? raw : "unknown";
}

export function CycleTypeIcon({ type }: { type: string | null | undefined }) {
  switch (cycleTypeIconKind(type)) {
    case "CADRAGE":
      return (
        <svg {...COMMON}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="12" cy="12" r="1" />
        </svg>
      );
    case "CONCEPTION_FONCTIONNELLE":
      return (
        <svg {...COMMON}>
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M4 10h16M10 10v10" />
        </svg>
      );
    case "ARCHITECTURE_FONCTIONNELLE":
      return (
        <svg {...COMMON}>
          <rect x="9" y="3" width="6" height="5" rx="1" />
          <rect x="3" y="16" width="6" height="5" rx="1" />
          <rect x="15" y="16" width="6" height="5" rx="1" />
          <path d="M12 8v4M6 16v-4h12v4" />
        </svg>
      );
    case "UX_UI":
      return (
        <svg {...COMMON}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18M9 9v11M13 13h4M13 16h4" />
        </svg>
      );
    case "BACKLOG":
      return (
        <svg {...COMMON}>
          <path d="M9 5h11M9 12h11M9 19h11" />
          <rect x="3" y="3" width="3" height="3" rx=".5" />
          <rect x="3" y="10" width="3" height="3" rx=".5" />
          <rect x="3" y="17" width="3" height="3" rx=".5" />
        </svg>
      );
    case "ARCHITECTURE_TECHNIQUE":
      return (
        <svg {...COMMON}>
          <rect x="3" y="3" width="18" height="7" rx="2" />
          <rect x="3" y="14" width="18" height="7" rx="2" />
          <path d="M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6" />
        </svg>
      );
    case "INTEGRATION_DEVOPS":
      return (
        <svg {...COMMON}>
          <path d="M12 8c-2-3-4-4-6-4a5 5 0 0 0 0 10c3 0 5-3 6-5s3-5 6-5a5 5 0 0 1 0 10c-2 0-4-1-6-4M7 19h10" />
        </svg>
      );
    case "DELIVERY":
      return (
        <svg {...COMMON}>
          <path d="m3 7 9-4 9 4v10l-9 4-9-4V7Zm0 0 9 4 9-4M12 11v10M7.5 5l9 4" />
        </svg>
      );
    case "QA_VALIDATION":
      return (
        <svg {...COMMON}>
          <rect x="5" y="4" width="14" height="17" rx="2" />
          <path d="M9 4V2h6v2M8 13l3 3 5-6" />
        </svg>
      );
    case "SECURITE":
      return (
        <svg {...COMMON}>
          <path d="M12 3 20 6v6c0 4-3 7-8 9-5-2-8-5-8-9V6l8-3Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "DEPLOIEMENT_RELEASE":
      return (
        <svg {...COMMON}>
          <path d="M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5" />
        </svg>
      );
    case "OBSERVABILITE":
      return (
        <svg {...COMMON}>
          <path d="M3 12s3-6 9-6 9 6 9 6-3 6-9 6-9-6-9-6Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "PR_READINESS":
      return (
        <svg {...COMMON}>
          <circle cx="6" cy="5" r="2" />
          <circle cx="6" cy="19" r="2" />
          <circle cx="18" cy="5" r="2" />
          <path d="M6 7v10M18 7v3a5 5 0 0 1-5 5H8M13 18l2 2 5-5" />
        </svg>
      );
    case "POST_MERGE":
      return (
        <svg {...COMMON}>
          <circle cx="5" cy="5" r="2" />
          <circle cx="19" cy="5" r="2" />
          <circle cx="12" cy="19" r="2" />
          <path d="M5 7v3a7 7 0 0 0 7 7M19 7v3a7 7 0 0 1-7 7" />
        </svg>
      );
    case "CAPITALISATION":
      return (
        <svg {...COMMON}>
          <path d="M4 5h7a2 2 0 0 1 1 2 2 2 0 0 1 1-2h7v14h-7a2 2 0 0 0-1 2 2 2 0 0 0-1-2H4V5ZM12 7v14M7 9h2M15 9h2" />
        </svg>
      );
    default:
      return (
        <svg {...COMMON}>
          <circle cx="12" cy="12" r="7" strokeDasharray="3 2" />
        </svg>
      );
  }
}
