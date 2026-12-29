# Review Pack FULL — E2-A finalisation E2A-R04 panneau En bref

- Date : 2026-12-29 13:27 CET
- Cycle : 08 Delivery / Implémentation
- Profil : Standard
- Typologie : INC
- Mandat : D3
- Review pack : FULL, mono-cycle, réinitialisé au début du cycle

## Git Truth Check initial

- Dépôt : `mcleland147/sfia-workspace`
- Worktree : `/Users/morris/Projects/sfia-wt-next-ml5-e2-a`
- Branche : `fix/next-ml5-consolidation-e2-a`
- HEAD initial : `976271503ebe72782d4284fc87ba8d078db22606`
- Base `origin/main` : `849d08b26267a615c0f2a285fbb4fd4948cf3dbc`
- Avance / retard : 5 / 0
- Working tree : propre hors `.tmp-sfia-review/`
- Handoff d'entrée : `6ca88c68870f01d25bc60561adb399a199b919fb` blob `e97c26e67f912c005f69303dc34e957a4cb7c093`
- Runtime d'entrée : DEV build `l8rDhFDLpwV6fxiKXDHiB`, RECETTE build `aKR3RRYetOoYw7nafHfE5`
- SHA documentaire consulté : `a0f5a7a4a261697d302970be2a5880dbfcaed1c4`
- Blobs : complément `39ecd42e7b21462446cf7e74bec9033eeedb5c69`, En bref `e3d3679bacf546465d0324e254baa91be96292d6`, pictogrammes `ca0bb704dbfbbb8d7c6b7d513d8a5c449c30a30e`

## Git Truth Check final

- SHA de construction : `6ef8461d3c9bb0bc0acac5e654f7dc03e8598b30`
- HEAD final : `d2e81d4f3ce843e378ac83f0eaa18b31c46e4343`
- Arbre web : `4eb1458ba480a1b5374addd202360cc282306434` identique au SHA de construction
- Branche distante : `origin/fix/next-ml5-consolidation-e2-a@d2e81d4f3ce843e378ac83f0eaa18b31c46e4343`
- `origin/main` inchangé
- Branche documentaire non mergée, non rebasée, non cherry-pickée

## Sources consultées

- method/sfia-fast-track/core/sfia-cycle-routing-guide.md blob `3315bbae4757ad42255d16cba47d9e32be2a7842`
- prompts/templates/sfia-cycle-execution-template.md blob `f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1`
- method/sfia-fast-track/core/sfia-chatgpt-cursor-operating-model.md
- method/sfia-fast-track/core/sfia-rules-and-guardrails.md
- method/sfia-fast-track/documentation/capitalization/cycle-knowledge-contracts/02-fifteen-cycles-synthetic-map.md
- governance SEF, roadmap, naming, ENV-01 blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`, versioning blob `8bc93e0fafac0f981c446e978a37f5f93d183875`
- décisions UX 2026-11-07, 2026-11-11, 2026-12-05, 2026-12-06
- handoff E2-A précédent, manifeste ML5-E2A-R-20261229, delivery-history.md
- `docs/next-ml5-consolidation-e@a0f5a7a4a261697d302970be2a5880dbfcaed1c4` : dossier-architecture.md §6 et §6.10, e2a-r04-en-bref-complement-visuel.md, illustrations SVG
- SVG visualisés après rastérisation PNG : `e2a-en-bref-cible.svg` (trois états) et `e2a-pictogrammes-cycles.svg` (15 types)

## Diagnostic

- Le panneau En bref affichait encore l'orientation, le dépliage et une suite calculée par `forecast.find(step => step.cycleType !== cycle.cycleType)`, susceptible de retenir une étape antérieure.
- `ProjectOverview` avait une logique plus proche, mais exigeait un cycle ouvert et pouvait aussi chercher le premier type différent.
- `cycleTypeDisplay` restituait les libellés en minuscules.

## Finition réalisée

- Identité projet et badge d'état sur la même ligne.
- Carte Cycle en cours : pictogramme, libellé `cycleTypeSentenceLabel`, badge d'état métier réel.
- Suppression du paragraphe d'orientation et du dépliage dans En bref uniquement.
- Suite envisagée uniquement si un successeur réel est identifiable, avec pictogramme et accent violet.
- Lien `Voir la trajectoire` violet, sans soulignement permanent, avec flèche, navigation interne.
- États A/B/C observés en DEV.
- 15 pictogrammes de cycle + fallback neutre, aria-hidden.

## Projection partagée

`next-envisaged-cycle.ts` :
- trajectoire retenue prioritaire, y compris forecast vide explicite ;
- sinon proposée, puis qualification initiale ;
- sans cycle : première étape future ;
- avec cycle : position unique par type, ou occurrence suivante après cycles clos du même type ;
- position ambiguë ou cycle absent du forecast : aucune suite inventée ;
- Travail et Projet utilisent la même fonction.

## Fichiers créés

- `projects/sfia-studio-next/web/src/components/figma/CycleTypeIcon.tsx`
- `projects/sfia-studio-next/web/src/domains/pilotage/next-envisaged-cycle.ts`
- `projects/sfia-studio-next/web/tests/unit/next-envisaged-cycle.test.ts`
- `projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-r04-delivery-manifest-20261229.md`

## Fichiers modifiés

- `projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx`
- `projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx`
- `projects/sfia-studio-next/web/src/components/figma/tokens.css`
- `projects/sfia-studio-next/web/tests/unit/project-overview-next-envisaged.test.ts`
- `projects/sfia-studio-next/construction/delivery-history.md`

## Contenu complet des fichiers créés

### `projects/sfia-studio-next/web/src/components/figma/CycleTypeIcon.tsx`

```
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
```
### `projects/sfia-studio-next/web/src/domains/pilotage/next-envisaged-cycle.ts`

```
/**
 * Shared next-cycle projection for Travail and Projet.
 * Uses retained forecast when present, then proposed, then initial qualification.
 * An explicitly empty retained forecast is not overwritten.
 */

export type ForecastStepLike = {
  order?: number;
  cycleType: string;
};

export type ClosedCycleLike = {
  cycleType: string;
};

export type NextEnvisagedCycleInput = {
  currentCycleType?: string | null;
  retainedTrajectoryPresent: boolean;
  retainedForecast?: ForecastStepLike[] | null;
  proposedForecast?: ForecastStepLike[] | null;
  initialForecast?: ForecastStepLike[] | null;
  closedCycles?: ClosedCycleLike[] | null;
};

export function selectTrajectoryForecast(
  input: NextEnvisagedCycleInput,
): ForecastStepLike[] | null {
  if (input.retainedTrajectoryPresent && Array.isArray(input.retainedForecast)) {
    return input.retainedForecast;
  }
  if (input.proposedForecast != null) return input.proposedForecast;
  if (input.initialForecast != null) return input.initialForecast;
  return null;
}

function locateCurrentForecastIndex(
  forecast: ForecastStepLike[],
  currentCycleType: string,
  closedCycles: ClosedCycleLike[],
): number | null {
  const indexes = forecast
    .map((step, index) => (step.cycleType === currentCycleType ? index : -1))
    .filter((index) => index >= 0);
  if (indexes.length === 0) return null;
  if (indexes.length === 1) return indexes[0] ?? null;
  const closedSameType = closedCycles.filter((cycle) => cycle.cycleType === currentCycleType).length;
  if (closedSameType < indexes.length) return indexes[closedSameType] ?? null;
  return null;
}

export function resolveNextEnvisagedCycle(
  input: NextEnvisagedCycleInput,
): ForecastStepLike | null {
  const forecast = selectTrajectoryForecast(input);
  if (!forecast?.length) return null;
  const current = input.currentCycleType?.trim() || null;
  if (!current) return forecast[0] ?? null;
  const index = locateCurrentForecastIndex(forecast, current, input.closedCycles ?? []);
  if (index == null) return null;
  return forecast[index + 1] ?? null;
}

export function nextEnvisagedCycleFromPilotage(input: {
  cycleType?: string | null;
  retained: { forecastSteps?: ForecastStepLike[] | null } | null | undefined;
  proposed: { forecastSteps?: ForecastStepLike[] | null } | null | undefined;
  initialForecast?: ForecastStepLike[] | null;
  closedCycles?: ClosedCycleLike[] | null;
}): ForecastStepLike | null {
  return resolveNextEnvisagedCycle({
    currentCycleType: input.cycleType ?? null,
    retainedTrajectoryPresent: Boolean(input.retained),
    retainedForecast: input.retained?.forecastSteps ?? null,
    proposedForecast: input.proposed?.forecastSteps ?? null,
    initialForecast: input.initialForecast ?? null,
    closedCycles: input.closedCycles ?? null,
  });
}
```
### `projects/sfia-studio-next/web/tests/unit/next-envisaged-cycle.test.ts`

```
import { describe, expect, it } from "vitest";
import { cycleTypeSentenceLabel } from "@/domains/pilotage/cycle-type-labels";
import {
  nextEnvisagedCycleFromPilotage,
  resolveNextEnvisagedCycle,
  selectTrajectoryForecast,
} from "@/domains/pilotage/next-envisaged-cycle";
import { cycleTypeIconKind } from "@/components/figma/CycleTypeIcon";

const STEPS = [
  { order: 1, cycleType: "CADRAGE" },
  { order: 2, cycleType: "CONCEPTION_FONCTIONNELLE" },
  { order: 3, cycleType: "ARCHITECTURE_FONCTIONNELLE" },
  { order: 4, cycleType: "UX_UI" },
];

describe("next envisaged cycle projection", () => {
  it("returns the successor at the start of the trajectory", () => {
    expect(
      resolveNextEnvisagedCycle({
        currentCycleType: "CADRAGE",
        retainedTrajectoryPresent: true,
        retainedForecast: STEPS,
      })?.cycleType,
    ).toBe("CONCEPTION_FONCTIONNELLE");
  });

  it("returns the successor in the middle and ignores earlier steps", () => {
    expect(
      resolveNextEnvisagedCycle({
        currentCycleType: "ARCHITECTURE_FONCTIONNELLE",
        retainedTrajectoryPresent: true,
        retainedForecast: STEPS,
      })?.cycleType,
    ).toBe("UX_UI");
  });

  it("returns null on the last cycle", () => {
    expect(
      resolveNextEnvisagedCycle({
        currentCycleType: "UX_UI",
        retainedTrajectoryPresent: true,
        retainedForecast: STEPS,
      }),
    ).toBeNull();
  });

  it("does not pick an earlier different type as the next cycle", () => {
    expect(
      resolveNextEnvisagedCycle({
        currentCycleType: "ARCHITECTURE_FONCTIONNELLE",
        retainedTrajectoryPresent: false,
        proposedForecast: STEPS,
      })?.cycleType,
    ).not.toBe("CADRAGE");
  });

  it("uses closed cycles to locate a repeated type", () => {
    const repeated = [
      { order: 1, cycleType: "CADRAGE" },
      { order: 2, cycleType: "CONCEPTION_FONCTIONNELLE" },
      { order: 3, cycleType: "CADRAGE" },
      { order: 4, cycleType: "UX_UI" },
    ];
    expect(
      resolveNextEnvisagedCycle({
        currentCycleType: "CADRAGE",
        retainedTrajectoryPresent: true,
        retainedForecast: repeated,
        closedCycles: [],
      })?.cycleType,
    ).toBe("CONCEPTION_FONCTIONNELLE");
    expect(
      resolveNextEnvisagedCycle({
        currentCycleType: "CADRAGE",
        retainedTrajectoryPresent: true,
        retainedForecast: repeated,
        closedCycles: [{ cycleType: "CADRAGE" }, { cycleType: "CONCEPTION_FONCTIONNELLE" }],
      })?.cycleType,
    ).toBe("UX_UI");
  });

  it("returns null when a repeated type cannot be located", () => {
    expect(
      resolveNextEnvisagedCycle({
        currentCycleType: "CADRAGE",
        retainedTrajectoryPresent: true,
        retainedForecast: [
          { order: 1, cycleType: "CADRAGE" },
          { order: 2, cycleType: "CADRAGE" },
        ],
        closedCycles: [{ cycleType: "CADRAGE" }, { cycleType: "CADRAGE" }],
      }),
    ).toBeNull();
  });

  it("prefers retained forecast over proposed", () => {
    expect(
      nextEnvisagedCycleFromPilotage({
        cycleType: "CADRAGE",
        retained: { forecastSteps: STEPS },
        proposed: { forecastSteps: [{ order: 1, cycleType: "DELIVERY" }] },
      })?.cycleType,
    ).toBe("CONCEPTION_FONCTIONNELLE");
  });

  it("does not overwrite an explicitly empty retained forecast", () => {
    expect(
      selectTrajectoryForecast({
        retainedTrajectoryPresent: true,
        retainedForecast: [],
        proposedForecast: STEPS,
      }),
    ).toEqual([]);
    expect(
      nextEnvisagedCycleFromPilotage({
        cycleType: "CADRAGE",
        retained: { forecastSteps: [] },
        proposed: { forecastSteps: STEPS },
      }),
    ).toBeNull();
  });

  it("returns the first future step when no cycle is open", () => {
    expect(
      resolveNextEnvisagedCycle({
        currentCycleType: null,
        retainedTrajectoryPresent: false,
        proposedForecast: STEPS,
      })?.cycleType,
    ).toBe("CADRAGE");
  });

  it("returns null when the current cycle is absent from the forecast", () => {
    expect(
      resolveNextEnvisagedCycle({
        currentCycleType: "DELIVERY",
        retainedTrajectoryPresent: true,
        retainedForecast: STEPS,
      }),
    ).toBeNull();
  });

  it("keeps Travail and Projet on the same successor", () => {
    const input = {
      cycleType: "CONCEPTION_FONCTIONNELLE",
      retained: { forecastSteps: STEPS },
      proposed: { forecastSteps: [{ order: 1, cycleType: "CADRAGE" }] },
    };
    expect(nextEnvisagedCycleFromPilotage(input)?.cycleType).toBe("ARCHITECTURE_FONCTIONNELLE");
    expect(nextEnvisagedCycleFromPilotage(input)?.cycleType).toBe(
      resolveNextEnvisagedCycle({
        currentCycleType: input.cycleType,
        retainedTrajectoryPresent: true,
        retainedForecast: STEPS,
        proposedForecast: input.proposed.forecastSteps,
      })?.cycleType,
    );
  });
});

describe("cycle type icons and labels", () => {
  const types = [
    "CADRAGE",
    "CONCEPTION_FONCTIONNELLE",
    "ARCHITECTURE_FONCTIONNELLE",
    "UX_UI",
    "BACKLOG",
    "ARCHITECTURE_TECHNIQUE",
    "INTEGRATION_DEVOPS",
    "DELIVERY",
    "QA_VALIDATION",
    "SECURITE",
    "DEPLOIEMENT_RELEASE",
    "OBSERVABILITE",
    "PR_READINESS",
    "POST_MERGE",
    "CAPITALISATION",
  ];

  it("maps all 15 canonical cycle types and a neutral fallback", () => {
    for (const type of types) {
      expect(cycleTypeIconKind(type)).toBe(type);
      expect(cycleTypeSentenceLabel(type)[0]).toBe(cycleTypeSentenceLabel(type)[0]?.toUpperCase());
    }
    expect(cycleTypeIconKind("UNKNOWN_CYCLE")).toBe("unknown");
    expect(cycleTypeSentenceLabel("CADRAGE")).toBe("Cadrage");
    expect(cycleTypeSentenceLabel("UX_UI")).toBe("Conception UX");
    expect(cycleTypeSentenceLabel("PR_READINESS")).toBe("Préparation PR");
  });
});
```
### `projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-r04-delivery-manifest-20261229.md`

```
# Manifeste ENV-01 — ML5 E2-A finalisation En bref — 2026-12-29

`delivery_id`: ML5-E2A-R04-20261229

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| SHA de construction | `6ef8461d3c9bb0bc0acac5e654f7dc03e8598b30` | idem |
| `web_tree` | `4eb1458ba480a1b5374addd202360cc282306434` | idem |
| `build_id` | `kEL-yJGfLKHu1q_73iZH0` | `ygfg0gaBEIm0VVPf1_qnm` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e2-a` | `/Users/morris/Projects/sfia-wt-recette-6ef8461d3` |
| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 035 | 035 |
| Modes | Nora LIVE | Nora LIVE / Git REAL / Cursor LIVE selon lane RECETTE |
| Version package | `0.0.0-dev` | `0.0.0-dev` |

Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e2a-r04-20261229T122454Z.dump`
SHA-256 : `6b48686eb60ccd950c3193a8b86fa9972c239e7302605d6a2f1d08247ea277c4`
Restore isolé `postgres:16` : compteurs 39/211/10/1344. Trois GRANT vers des rôles absents de l'instance isolée, données restaurées.
Rollback runtime : worktree `sfia-wt-recette-29ceb7e2b`, SHA `976271503ebe72782d4284fc87ba8d078db22606`, build `aKR3RRYetOoYw7nafHfE5`.
Compteurs avant/après cutover : 39 projets / 211 préparations / 10 sources / 1344 messages.
Smoke RECETTE : `/login` 200. Aucun tour métier sur les projets Morris.
Réserve cookies same-host portée, non aggravée.
E2A-R04 FINAL CORRECTION DELIVERED. MORRIS TARGETED RECETTE PENDING. E2-A NOT ACCEPTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
```


## Validations

- TypeScript CI : PASS
- Tests ciblés : 43/43 dont 15 nouveaux/mis à jour pour la projection et les 15 types
- CI canonique : 66/66
- Navigateur CI : 13/13
- DEV nominal : cycle actif + suite, sans cycle + suite, sans cycle ni suite, navigation Trajectoire, cohérence Projet `Suite envisagée : Conception fonctionnelle`, consultations récentes encore visibles, Portefeuille
- RECETTE smoke `/login` 200
- Zoom / responsive / scroll : NOT RUN
- Nora LIVE / Git REAL / Cursor LIVE : NOT RUN

## Comparaison au contrat visuel

Le rendu nominal DEV reprend la hiérarchie de `e2a-en-bref-cible.svg` : identité + badge, Cycle en cours, pictogramme, état réel, suite distincte, lien trajectoire, Repères inchangés. Les données Atlas de l'illustration ne sont pas codées en dur.

## Captures

- `.tmp-sfia-review/e2a-r04-final-captures/e2a-r04-final-cycle-actif-suite.png`
- `.tmp-sfia-review/e2a-r04-final-captures/e2a-r04-final-sans-cycle-avec-suite.png`
- `.tmp-sfia-review/e2a-r04-final-captures/e2a-r04-final-sans-cycle-sans-suite.png`

## Identités runtime

| Lane | URL | SHA | Build | Worktree |
| --- | --- | --- | --- | --- |
| DEV | http://127.0.0.1:3100 | `d2e81d4f3ce843e378ac83f0eaa18b31c46e4343` | `kEL-yJGfLKHu1q_73iZH0` | `sfia-wt-next-ml5-e2-a` |
| RECETTE | http://127.0.0.1:3200 | `d2e81d4f3ce843e378ac83f0eaa18b31c46e4343` | `ygfg0gaBEIm0VVPf1_qnm` | `sfia-wt-recette-6ef8461d3` |

## ENV-01

Sauvegarde `recette-pre-ml5-e2a-r04-20261229T122454Z.dump` SHA-256 `6b48686eb60ccd950c3193a8b86fa9972c239e7302605d6a2f1d08247ea277c4`. Restore isolé 39/211/10/1344. Compteurs avant/après inchangés. Rollback : `sfia-wt-recette-29ceb7e2b` / `976271503ebe72782d4284fc87ba8d078db22606` / `aKR3RRYetOoYw7nafHfE5`.

## Réserves

- Recette ciblée Morris du panneau En bref pending
- Zoom / responsive / défilements différés
- Cookies same-host
- 14 échecs unitaires historiques
- Réserves E1 et ML5

## Décisions Morris

Déjà validées : principe du rendu cible, simplification, statuts sur une même ligne, pictogrammes de cycle, lien trajectoire harmonisé, R01/R02/R03/R05/R06.
Attendues : recette visuelle ciblée du panneau En bref, puis décision distincte pour la campagne zoom.

## Verdict

READY FOR MORRIS TARGETED RECETTE ACCEPTANCE — E2-A FINAL EN BREF CORRECTIVE CANDIDATE PUBLISHED AND DEPLOYED — WITH CARRIED RESERVES.

## Diff utile complet 97627150...HEAD

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 95994a5b4..2f34f65bf 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 29/12/2026 — corrections résiduelles E2-A R01 à R06
+## ÉTAT COURANT — 29/12/2026 — finalisation E2A-R04 panneau En bref
+
+E1 ACCEPTED AND INTEGRATED. E2A-R01/R02/R03/R05/R06 ACCEPTED BY MORRIS ON TARGETED RECETTE. Candidat E2A-R04 `6ef8461d3c9bb0bc0acac5e654f7dc03e8598b30`, arbre web `4eb1458ba480a1b5374addd202360cc282306434`. DEV `http://127.0.0.1:3100` build `kEL-yJGfLKHu1q_73iZH0`. RECETTE `http://127.0.0.1:3200` build `ygfg0gaBEIm0VVPf1_qnm`, worktree `sfia-wt-recette-6ef8461d3`. Schéma 035. Compteurs RECETTE 39/211/10/1344 conservés. Sauvegarde `recette-pre-ml5-e2a-r04-20261229T122454Z.dump` SHA-256 `6b48686eb60ccd950c3193a8b86fa9972c239e7302605d6a2f1d08247ea277c4`, restore isolé vérifié. CI 66/66, navigateur 13/13. Recette ciblée Morris du panneau En bref pending. Zoom / responsive / défilements non traités. E2-A NOT ACCEPTED. E2 NOT ACCEPTED. E2-B NOT STARTED. NO MERGE FOR E2-A. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 29/12/2026 — corrections résiduelles E2-A R01 à R06

 E1 ACCEPTED AND INTEGRATED. Candidat correctif E2-A `29ceb7e2b87f9b1459583112ba5500de76a2adbd`, arbre web `3f0b65ce7a528628b826895ef7600a29fe38eb70`. DEV `http://127.0.0.1:3100` build `l8rDhFDLpwV6fxiKXDHiB`. RECETTE `http://127.0.0.1:3200` build `aKR3RRYetOoYw7nafHfE5`, worktree `sfia-wt-recette-29ceb7e2b`. Schéma 035. Compteurs RECETTE 39/211/10/1344 conservés. Sauvegarde `recette-pre-ml5-e2a-r-20261229T113615Z.dump` SHA-256 `d2538526dc15e3f1f9ed58eb595cf32d0ccdac2d8bf2d496e1dc97e693a5f51d`, restore isolé vérifié. CI 66/66, navigateur 13/13. Arbitrage Morris R03 appliqué : la carte Documents de la vue Projet redevient une synthèse des documents Nora. Recette ciblée Morris pending. Zoom / responsive / défilements non traités. E2-A NOT ACCEPTED. E2 NOT ACCEPTED. E2-B NOT STARTED. NO MERGE FOR E2-A. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-r04-delivery-manifest-20261229.md b/projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-r04-delivery-manifest-20261229.md
new file mode 100644
index 000000000..045e7e922
--- /dev/null
+++ b/projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-r04-delivery-manifest-20261229.md
@@ -0,0 +1,25 @@
+# Manifeste ENV-01 — ML5 E2-A finalisation En bref — 2026-12-29
+
+`delivery_id`: ML5-E2A-R04-20261229
+
+| Champ | DEV | RECETTE |
+| --- | --- | --- |
+| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
+| lane | DEV | RECETTE |
+| SHA de construction | `6ef8461d3c9bb0bc0acac5e654f7dc03e8598b30` | idem |
+| `web_tree` | `4eb1458ba480a1b5374addd202360cc282306434` | idem |
+| `build_id` | `kEL-yJGfLKHu1q_73iZH0` | `ygfg0gaBEIm0VVPf1_qnm` |
+| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e2-a` | `/Users/morris/Projects/sfia-wt-recette-6ef8461d3` |
+| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
+| Schéma | 035 | 035 |
+| Modes | Nora LIVE | Nora LIVE / Git REAL / Cursor LIVE selon lane RECETTE |
+| Version package | `0.0.0-dev` | `0.0.0-dev` |
+
+Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e2a-r04-20261229T122454Z.dump`
+SHA-256 : `6b48686eb60ccd950c3193a8b86fa9972c239e7302605d6a2f1d08247ea277c4`
+Restore isolé `postgres:16` : compteurs 39/211/10/1344. Trois GRANT vers des rôles absents de l'instance isolée, données restaurées.
+Rollback runtime : worktree `sfia-wt-recette-29ceb7e2b`, SHA `976271503ebe72782d4284fc87ba8d078db22606`, build `aKR3RRYetOoYw7nafHfE5`.
+Compteurs avant/après cutover : 39 projets / 211 préparations / 10 sources / 1344 messages.
+Smoke RECETTE : `/login` 200. Aucun tour métier sur les projets Morris.
+Réserve cookies same-host portée, non aggravée.
+E2A-R04 FINAL CORRECTION DELIVERED. MORRIS TARGETED RECETTE PENDING. E2-A NOT ACCEPTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 33aab3502..016e604b2 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -139,14 +139,13 @@ import {
   recentItemMetaLabel,
 } from "@/lib/project-recent-consultation";
 import { RecentItemIcon } from "@/components/figma/RecentItemIcon";
+import { CycleTypeIcon } from "@/components/figma/CycleTypeIcon";
 import {
   openPointShortTitle,
   travailAsideOpenPoints,
 } from "@/domains/preparation/project-activity-projection";
-import {
-  CYCLE_TYPE_LABELS,
-  isCycleTypeLabelKey,
-} from "@/domains/pilotage/cycle-type-labels";
+import { cycleTypeSentenceLabel } from "@/domains/pilotage/cycle-type-labels";
+import { nextEnvisagedCycleFromPilotage } from "@/domains/pilotage/next-envisaged-cycle";

 type Msg = {
   id: string;
@@ -495,7 +494,6 @@ export default function ProjectPage() {
   const [journalContinuity, setJournalContinuity] = useState<"loading" | "ready" | "unavailable">(
     "loading",
   );
-  const [orientationExpanded, setOrientationExpanded] = useState(false);
   const journalReqRef = useRef(0);
   const [inspect, setInspect] = useState<Doc | null>(null);
   const [docUi, setDocUi] = useState<DocUiState>("READING");
@@ -1187,12 +1185,6 @@ export default function ProjectPage() {
     });
   }

-  function cycleTypeDisplay(raw: string | null | undefined): string {
-    if (!raw) return "";
-    if (isCycleTypeLabelKey(raw)) return CYCLE_TYPE_LABELS[raw];
-    return raw.replace(/_/g, " ").toLowerCase();
-  }
-
   function cycleStatusDisplay(raw: string | null | undefined): string {
     const status = (raw ?? "").trim().toUpperCase();
     if (status === "ACTIVE") return "Actif";
@@ -4440,104 +4432,88 @@ export default function ProjectPage() {
               <p className="fig-kicker">Contexte projet</p>
               <h2 className="fig-inspector-title">En bref</h2>
               <div className="fig-inspector-rule" aria-hidden />
-              <p className="fig-inspector-name" data-testid="travail-aside-bref">
-                {projectName ?? "Projet"}
-              </p>
-              <span className="fig-tag fig-tag-ok mt-2 inline-flex">
-                {statusHint && /reprise|conservé|durable/i.test(statusHint)
-                  ? "Contexte conservé"
-                  : "Projet actif"}
-              </span>
+              <div className="fig-inspector-identity">
+                <p className="fig-inspector-name" data-testid="travail-aside-bref">
+                  {projectName ?? "Projet"}
+                </p>
+                <span className="fig-tag fig-tag-ok">
+                  {statusHint && /reprise|conservé|durable/i.test(statusHint)
+                    ? "Contexte conservé"
+                    : "Projet actif"}
+                </span>
+              </div>
               {/* MP-08 / continuity §9 — identity, cycle, trajectory only. */}
               <div
                 className="fig-inspector-card mt-3"
                 data-testid="travail-aside-cycle"
               >
-                {pilotageProjection?.cycle ? (
-                  <>
-                    <p className="fig-inspector-kicker">Cycle en cours</p>
-                    <p className="fig-inspector-card-title">
-                      {cycleTypeDisplay(String(pilotageProjection.cycle.cycleType))}
-                    </p>
-                    <span className="fig-tag fig-tag-ok mt-2 inline-flex" data-testid="travail-aside-cycle-badge">
-                      {cycleStatusDisplay(pilotageProjection.cycle.status)}
-                    </span>
-                    <div className="fig-inspector-rule mt-3" aria-hidden />
-                    {(() => {
-                      const retained = pilotageProjection.trajectory?.retained?.orientation?.trim() || "";
-                      const proposed = pilotageProjection.trajectory?.proposed?.orientation?.trim() || "";
-                      const orientation = retained || proposed;
-                      const kind = retained ? "Trajectoire retenue" : proposed ? "Trajectoire envisagée" : null;
-                      const previewLimit = 180;
-                      const long = orientation.length > previewLimit;
-                      const shown =
-                        !orientation
-                          ? null
-                          : orientationExpanded || !long
-                            ? orientation
-                            : `${orientation.slice(0, previewLimit).trim()}…`;
-                      const forecast =
-                        pilotageProjection.trajectory?.retained?.forecastSteps ??
-                        pilotageProjection.trajectory?.proposed?.forecastSteps ??
-                        null;
-                      const nextStep = forecast?.find(
-                        (step) => step.cycleType !== pilotageProjection.cycle?.cycleType,
-                      );
-                      return (
+                {(() => {
+                  const cycle = pilotageProjection?.cycle ?? null;
+                  const nextStep = nextEnvisagedCycleFromPilotage({
+                    cycleType: cycle?.cycleType ?? null,
+                    retained: pilotageProjection?.trajectory.retained,
+                    proposed: pilotageProjection?.trajectory.proposed,
+                    initialForecast: initialQualification?.forecastSteps ?? null,
+                    closedCycles: pilotageProjection?.closedCycles ?? null,
+                  });
+                  const cycleStatus = (cycle?.status ?? "").trim().toUpperCase();
+                  const cycleBadgeClass =
+                    cycleStatus === "ACTIVE"
+                      ? "fig-tag fig-tag-ok"
+                      : cycleStatus === "PAUSED" || cycleStatus === "DRAFT"
+                        ? "fig-tag fig-tag-warn"
+                        : "fig-tag fig-tag-muted";
+                  return (
+                    <>
+                      <p className="fig-inspector-kicker">Cycle en cours</p>
+                      {cycle ? (
+                        <div className="fig-inspector-cycle-row">
+                          <span className="fig-inspector-cycle-icon">
+                            <CycleTypeIcon type={cycle.cycleType} />
+                          </span>
+                          <span className="fig-inspector-cycle-name">
+                            {cycleTypeSentenceLabel(String(cycle.cycleType))}
+                          </span>
+                          <span className={cycleBadgeClass} data-testid="travail-aside-cycle-badge">
+                            {cycleStatusDisplay(cycle.status)}
+                          </span>
+                        </div>
+                      ) : (
+                        <div className="fig-inspector-cycle-row">
+                          <span className="fig-inspector-cycle-icon fig-inspector-cycle-icon-empty" aria-hidden>
+                            <CycleTypeIcon type={null} />
+                          </span>
+                          <span className="fig-inspector-cycle-empty">Aucun cycle ouvert</span>
+                        </div>
+                      )}
+                      {nextStep ? (
                         <>
-                          {kind && shown ? (
-                            <p className="fig-inspector-card-body fig-inspector-orientation">
-                              {kind} : {shown}
-                            </p>
-                          ) : (
-                            <p className="fig-inspector-card-body">
-                              Aucune orientation de trajectoire n’est encore retenue.
-                            </p>
-                          )}
-                          {retained && proposed && proposed !== retained ? (
-                            <p className="fig-inspector-card-body mt-1 fig-inspector-orientation">
-                              Trajectoire envisagée :{" "}
-                              {orientationExpanded || proposed.length <= previewLimit
-                                ? proposed
-                                : `${proposed.slice(0, previewLimit).trim()}…`}
-                            </p>
-                          ) : null}
-                          {long || (proposed.length > previewLimit && proposed !== retained) ? (
-                            <button
-                              type="button"
-                              className="fig-inspector-link mt-1"
-                              data-testid="travail-aside-orientation-toggle"
-                              onClick={() => setOrientationExpanded((v) => !v)}
-                            >
-                              {orientationExpanded ? "Réduire l’orientation" : "Lire l’orientation complète"}
-                            </button>
-                          ) : null}
-                          {nextStep ? (
-                            <p className="fig-inspector-card-body mt-1">
-                              Suite envisagée : {cycleTypeDisplay(String(nextStep.cycleType))}
-                            </p>
-                          ) : null}
+                          <div className="fig-inspector-rule fig-inspector-rule-compact" aria-hidden />
+                          <p className="fig-inspector-suite-kicker">Suite envisagée</p>
+                          <div className="fig-inspector-cycle-row">
+                            <span className="fig-inspector-cycle-icon">
+                              <CycleTypeIcon type={nextStep.cycleType} />
+                            </span>
+                            <span className="fig-inspector-suite-label">
+                              {cycleTypeSentenceLabel(String(nextStep.cycleType))}
+                            </span>
+                          </div>
                         </>
-                      );
-                    })()}
-                    <button
-                      type="button"
-                      className="fig-inspector-link mt-2"
-                      data-testid="travail-aside-open-trajectory"
-                      onClick={() => selectSurface("pilotage")}
-                    >
-                      Voir la trajectoire
-                    </button>
-                  </>
-                ) : (
-                  <>
-                    <p className="fig-inspector-kicker">Cycle en cours</p>
-                    <p className="fig-inspector-card-title">Aucun cycle ouvert</p>
-                    <p className="fig-inspector-card-body mt-1">
-                      Aucun cycle n’est ouvert pour le moment.
-                    </p>
-                  </>
-                )}
+                      ) : null}
+                      <button
+                        type="button"
+                        className="fig-inspector-trajectory-link"
+                        data-testid="travail-aside-open-trajectory"
+                        onClick={() => selectSurface("pilotage")}
+                      >
+                        Voir la trajectoire
+                        <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
+                          <path d="M2 10 10 2M4 2h6v6" />
+                        </svg>
+                      </button>
+                    </>
+                  );
+                })()}
               </div>
               <div className="fig-inspector-rule" aria-hidden />
               <p className="fig-inspector-section">Repères</p>
diff --git a/projects/sfia-studio-next/web/src/components/figma/CycleTypeIcon.tsx b/projects/sfia-studio-next/web/src/components/figma/CycleTypeIcon.tsx
new file mode 100644
index 000000000..01f3da34a
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/components/figma/CycleTypeIcon.tsx
@@ -0,0 +1,142 @@
+"use client";
+
+import { isCycleTypeLabelKey, type CycleTypeLabelKey } from "@/domains/pilotage/cycle-type-labels";
+
+const COMMON = {
+  viewBox: "0 0 24 24",
+  width: 17,
+  height: 17,
+  fill: "none",
+  stroke: "currentColor",
+  strokeWidth: 1.75,
+  strokeLinecap: "round" as const,
+  strokeLinejoin: "round" as const,
+  "aria-hidden": true as const,
+};
+
+export function cycleTypeIconKind(type: string | null | undefined): CycleTypeLabelKey | "unknown" {
+  const raw = (type ?? "").trim();
+  return isCycleTypeLabelKey(raw) ? raw : "unknown";
+}
+
+export function CycleTypeIcon({ type }: { type: string | null | undefined }) {
+  switch (cycleTypeIconKind(type)) {
+    case "CADRAGE":
+      return (
+        <svg {...COMMON}>
+          <circle cx="12" cy="12" r="8" />
+          <circle cx="12" cy="12" r="4" />
+          <circle cx="12" cy="12" r="1" />
+        </svg>
+      );
+    case "CONCEPTION_FONCTIONNELLE":
+      return (
+        <svg {...COMMON}>
+          <rect x="4" y="4" width="16" height="16" rx="3" />
+          <path d="M4 10h16M10 10v10" />
+        </svg>
+      );
+    case "ARCHITECTURE_FONCTIONNELLE":
+      return (
+        <svg {...COMMON}>
+          <rect x="9" y="3" width="6" height="5" rx="1" />
+          <rect x="3" y="16" width="6" height="5" rx="1" />
+          <rect x="15" y="16" width="6" height="5" rx="1" />
+          <path d="M12 8v4M6 16v-4h12v4" />
+        </svg>
+      );
+    case "UX_UI":
+      return (
+        <svg {...COMMON}>
+          <rect x="3" y="4" width="18" height="16" rx="2" />
+          <path d="M3 9h18M9 9v11M13 13h4M13 16h4" />
+        </svg>
+      );
+    case "BACKLOG":
+      return (
+        <svg {...COMMON}>
+          <path d="M9 5h11M9 12h11M9 19h11" />
+          <rect x="3" y="3" width="3" height="3" rx=".5" />
+          <rect x="3" y="10" width="3" height="3" rx=".5" />
+          <rect x="3" y="17" width="3" height="3" rx=".5" />
+        </svg>
+      );
+    case "ARCHITECTURE_TECHNIQUE":
+      return (
+        <svg {...COMMON}>
+          <rect x="3" y="3" width="18" height="7" rx="2" />
+          <rect x="3" y="14" width="18" height="7" rx="2" />
+          <path d="M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6" />
+        </svg>
+      );
+    case "INTEGRATION_DEVOPS":
+      return (
+        <svg {...COMMON}>
+          <path d="M12 8c-2-3-4-4-6-4a5 5 0 0 0 0 10c3 0 5-3 6-5s3-5 6-5a5 5 0 0 1 0 10c-2 0-4-1-6-4M7 19h10" />
+        </svg>
+      );
+    case "DELIVERY":
+      return (
+        <svg {...COMMON}>
+          <path d="m3 7 9-4 9 4v10l-9 4-9-4V7Zm0 0 9 4 9-4M12 11v10M7.5 5l9 4" />
+        </svg>
+      );
+    case "QA_VALIDATION":
+      return (
+        <svg {...COMMON}>
+          <rect x="5" y="4" width="14" height="17" rx="2" />
+          <path d="M9 4V2h6v2M8 13l3 3 5-6" />
+        </svg>
+      );
+    case "SECURITE":
+      return (
+        <svg {...COMMON}>
+          <path d="M12 3 20 6v6c0 4-3 7-8 9-5-2-8-5-8-9V6l8-3Z" />
+          <path d="m9 12 2 2 4-4" />
+        </svg>
+      );
+    case "DEPLOIEMENT_RELEASE":
+      return (
+        <svg {...COMMON}>
+          <path d="M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5" />
+        </svg>
+      );
+    case "OBSERVABILITE":
+      return (
+        <svg {...COMMON}>
+          <path d="M3 12s3-6 9-6 9 6 9 6-3 6-9 6-9-6-9-6Z" />
+          <circle cx="12" cy="12" r="3" />
+        </svg>
+      );
+    case "PR_READINESS":
+      return (
+        <svg {...COMMON}>
+          <circle cx="6" cy="5" r="2" />
+          <circle cx="6" cy="19" r="2" />
+          <circle cx="18" cy="5" r="2" />
+          <path d="M6 7v10M18 7v3a5 5 0 0 1-5 5H8M13 18l2 2 5-5" />
+        </svg>
+      );
+    case "POST_MERGE":
+      return (
+        <svg {...COMMON}>
+          <circle cx="5" cy="5" r="2" />
+          <circle cx="19" cy="5" r="2" />
+          <circle cx="12" cy="19" r="2" />
+          <path d="M5 7v3a7 7 0 0 0 7 7M19 7v3a7 7 0 0 1-7 7" />
+        </svg>
+      );
+    case "CAPITALISATION":
+      return (
+        <svg {...COMMON}>
+          <path d="M4 5h7a2 2 0 0 1 1 2 2 2 0 0 1 1-2h7v14h-7a2 2 0 0 0-1 2 2 2 0 0 0-1-2H4V5ZM12 7v14M7 9h2M15 9h2" />
+        </svg>
+      );
+    default:
+      return (
+        <svg {...COMMON}>
+          <circle cx="12" cy="12" r="7" strokeDasharray="3 2" />
+        </svg>
+      );
+  }
+}
diff --git a/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx b/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
index 4e469592c..7ed473464 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
@@ -14,6 +14,7 @@ import {
 } from "@/domains/pilotage/cycle-objective-display";
 import type { ActivityFreshness } from "@/lib/project-projection-sync";
 import { cycleTypeSentenceLabel } from "@/domains/pilotage/cycle-type-labels";
+import { nextEnvisagedCycleFromPilotage } from "@/domains/pilotage/next-envisaged-cycle";

 type ActivityBundle = {
   openSubjects: { count: number; examples: Array<{ id: string; title: string }> };
@@ -26,25 +27,18 @@ function cycleLabel(type: string): string {
   return cycleTypeSentenceLabel(type);
 }

-/** Next envisaged cycle label from retained/proposed forecast — never illustrative Figma copy. */
+/** Next envisaged cycle label from the shared trajectory projection. */
 function nextEnvisagedFromTrajectory(
   pilotage: PilotageProjection | null,
   iq: InitialQualificationProjection | null,
 ): string | null {
-  const cycle = pilotage?.cycle;
-  if (!cycle) return null;
-  const forecast =
-    pilotage?.trajectory.retained?.forecastSteps ??
-    pilotage?.trajectory.proposed?.forecastSteps ??
-    iq?.forecastSteps ??
-    null;
-  if (!forecast?.length) return null;
-  const matchIdx = forecast.findIndex((s) => s.cycleType === cycle.cycleType);
-  const next =
-    matchIdx >= 0
-      ? forecast.slice(matchIdx + 1).find((s) => s.cycleType !== cycle.cycleType) ??
-        forecast[matchIdx + 1]
-      : forecast.find((s) => s.cycleType !== cycle.cycleType);
+  const next = nextEnvisagedCycleFromPilotage({
+    cycleType: pilotage?.cycle?.cycleType ?? null,
+    retained: pilotage?.trajectory.retained,
+    proposed: pilotage?.trajectory.proposed,
+    initialForecast: iq?.forecastSteps ?? null,
+    closedCycles: pilotage?.closedCycles ?? null,
+  });
   if (!next) return null;
   return cycleLabel(next.cycleType);
 }
@@ -182,7 +176,9 @@ export function ProjectOverview(props: {
             </p>
             <div className="my-5 h-px shrink-0 bg-[#2b3850]" data-testid="project-overview-state-sep" />
             <p className="text-sm leading-relaxed text-[#a3b0c7]">
-              La trajectoire pourra être précisée avec Nora, sans ouverture automatique.
+              {nextEnvisaged
+                ? `Suite envisagée : ${nextEnvisaged}`
+                : "La trajectoire pourra être précisée avec Nora, sans ouverture automatique."}
             </p>
             <div className="mt-auto flex justify-end pt-4">
               <button
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 7bc80295b..1d6a7fd02 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -1554,9 +1554,77 @@

 .fig-inspector-name {
   margin: 0;
+  min-width: 0;
   font-size: 15px;
   font-weight: 600;
   color: #f4f6fc;
+  overflow-wrap: anywhere;
+}
+.fig-inspector-identity {
+  display: flex;
+  align-items: center;
+  flex-wrap: wrap;
+  gap: 8px;
+}
+.fig-inspector-cycle-row {
+  display: flex;
+  align-items: center;
+  flex-wrap: wrap;
+  gap: 8px;
+  margin-top: 8px;
+}
+.fig-inspector-cycle-icon {
+  display: inline-flex;
+  color: #ada7ed;
+}
+.fig-inspector-cycle-icon-empty {
+  color: #9da9bb;
+}
+.fig-inspector-cycle-name {
+  font-size: 13px;
+  font-weight: 600;
+  color: #f1f3fa;
+}
+.fig-inspector-cycle-empty {
+  font-size: 13px;
+  font-weight: 500;
+  color: #9da9bb;
+}
+.fig-inspector-suite-kicker {
+  margin: 0;
+  font-size: 11px;
+  font-weight: 550;
+  letter-spacing: 0.04em;
+  text-transform: uppercase;
+  color: #9da9bb;
+}
+.fig-inspector-suite-label {
+  font-size: 14px;
+  font-weight: 550;
+  color: #b5aff6;
+}
+.fig-inspector-rule-compact {
+  margin: 12px 0 10px;
+}
+.fig-inspector-trajectory-link {
+  display: inline-flex;
+  align-items: center;
+  gap: 6px;
+  margin-top: 12px;
+  padding: 0;
+  border: 0;
+  background: transparent;
+  color: #a39aef;
+  font: inherit;
+  font-size: 13px;
+  font-weight: 550;
+  cursor: pointer;
+  text-decoration: none;
+}
+.fig-inspector-trajectory-link:hover,
+.fig-inspector-trajectory-link:focus-visible {
+  text-decoration: underline;
+  text-underline-offset: 2px;
 }

 .fig-inspector-section {
diff --git a/projects/sfia-studio-next/web/src/domains/pilotage/next-envisaged-cycle.ts b/projects/sfia-studio-next/web/src/domains/pilotage/next-envisaged-cycle.ts
new file mode 100644
index 000000000..30b726f6a
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/pilotage/next-envisaged-cycle.ts
@@ -0,0 +1,78 @@
+/**
+ * Shared next-cycle projection for Travail and Projet.
+ * Uses retained forecast when present, then proposed, then initial qualification.
+ * An explicitly empty retained forecast is not overwritten.
+ */
+
+export type ForecastStepLike = {
+  order?: number;
+  cycleType: string;
+};
+
+export type ClosedCycleLike = {
+  cycleType: string;
+};
+
+export type NextEnvisagedCycleInput = {
+  currentCycleType?: string | null;
+  retainedTrajectoryPresent: boolean;
+  retainedForecast?: ForecastStepLike[] | null;
+  proposedForecast?: ForecastStepLike[] | null;
+  initialForecast?: ForecastStepLike[] | null;
+  closedCycles?: ClosedCycleLike[] | null;
+};
+
+export function selectTrajectoryForecast(
+  input: NextEnvisagedCycleInput,
+): ForecastStepLike[] | null {
+  if (input.retainedTrajectoryPresent && Array.isArray(input.retainedForecast)) {
+    return input.retainedForecast;
+  }
+  if (input.proposedForecast != null) return input.proposedForecast;
+  if (input.initialForecast != null) return input.initialForecast;
+  return null;
+}
+
+function locateCurrentForecastIndex(
+  forecast: ForecastStepLike[],
+  currentCycleType: string,
+  closedCycles: ClosedCycleLike[],
+): number | null {
+  const indexes = forecast
+    .map((step, index) => (step.cycleType === currentCycleType ? index : -1))
+    .filter((index) => index >= 0);
+  if (indexes.length === 0) return null;
+  if (indexes.length === 1) return indexes[0] ?? null;
+  const closedSameType = closedCycles.filter((cycle) => cycle.cycleType === currentCycleType).length;
+  if (closedSameType < indexes.length) return indexes[closedSameType] ?? null;
+  return null;
+}
+
+export function resolveNextEnvisagedCycle(
+  input: NextEnvisagedCycleInput,
+): ForecastStepLike | null {
+  const forecast = selectTrajectoryForecast(input);
+  if (!forecast?.length) return null;
+  const current = input.currentCycleType?.trim() || null;
+  if (!current) return forecast[0] ?? null;
+  const index = locateCurrentForecastIndex(forecast, current, input.closedCycles ?? []);
+  if (index == null) return null;
+  return forecast[index + 1] ?? null;
+}
+
+export function nextEnvisagedCycleFromPilotage(input: {
+  cycleType?: string | null;
+  retained: { forecastSteps?: ForecastStepLike[] | null } | null | undefined;
+  proposed: { forecastSteps?: ForecastStepLike[] | null } | null | undefined;
+  initialForecast?: ForecastStepLike[] | null;
+  closedCycles?: ClosedCycleLike[] | null;
+}): ForecastStepLike | null {
+  return resolveNextEnvisagedCycle({
+    currentCycleType: input.cycleType ?? null,
+    retainedTrajectoryPresent: Boolean(input.retained),
+    retainedForecast: input.retained?.forecastSteps ?? null,
+    proposedForecast: input.proposed?.forecastSteps ?? null,
+    initialForecast: input.initialForecast ?? null,
+    closedCycles: input.closedCycles ?? null,
+  });
+}
diff --git a/projects/sfia-studio-next/web/tests/unit/next-envisaged-cycle.test.ts b/projects/sfia-studio-next/web/tests/unit/next-envisaged-cycle.test.ts
new file mode 100644
index 000000000..604bac3ac
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/next-envisaged-cycle.test.ts
@@ -0,0 +1,191 @@
+import { describe, expect, it } from "vitest";
+import { cycleTypeSentenceLabel } from "@/domains/pilotage/cycle-type-labels";
+import {
+  nextEnvisagedCycleFromPilotage,
+  resolveNextEnvisagedCycle,
+  selectTrajectoryForecast,
+} from "@/domains/pilotage/next-envisaged-cycle";
+import { cycleTypeIconKind } from "@/components/figma/CycleTypeIcon";
+
+const STEPS = [
+  { order: 1, cycleType: "CADRAGE" },
+  { order: 2, cycleType: "CONCEPTION_FONCTIONNELLE" },
+  { order: 3, cycleType: "ARCHITECTURE_FONCTIONNELLE" },
+  { order: 4, cycleType: "UX_UI" },
+];
+
+describe("next envisaged cycle projection", () => {
+  it("returns the successor at the start of the trajectory", () => {
+    expect(
+      resolveNextEnvisagedCycle({
+        currentCycleType: "CADRAGE",
+        retainedTrajectoryPresent: true,
+        retainedForecast: STEPS,
+      })?.cycleType,
+    ).toBe("CONCEPTION_FONCTIONNELLE");
+  });
+
+  it("returns the successor in the middle and ignores earlier steps", () => {
+    expect(
+      resolveNextEnvisagedCycle({
+        currentCycleType: "ARCHITECTURE_FONCTIONNELLE",
+        retainedTrajectoryPresent: true,
+        retainedForecast: STEPS,
+      })?.cycleType,
+    ).toBe("UX_UI");
+  });
+
+  it("returns null on the last cycle", () => {
+    expect(
+      resolveNextEnvisagedCycle({
+        currentCycleType: "UX_UI",
+        retainedTrajectoryPresent: true,
+        retainedForecast: STEPS,
+      }),
+    ).toBeNull();
+  });
+
+  it("does not pick an earlier different type as the next cycle", () => {
+    expect(
+      resolveNextEnvisagedCycle({
+        currentCycleType: "ARCHITECTURE_FONCTIONNELLE",
+        retainedTrajectoryPresent: false,
+        proposedForecast: STEPS,
+      })?.cycleType,
+    ).not.toBe("CADRAGE");
+  });
+
+  it("uses closed cycles to locate a repeated type", () => {
+    const repeated = [
+      { order: 1, cycleType: "CADRAGE" },
+      { order: 2, cycleType: "CONCEPTION_FONCTIONNELLE" },
+      { order: 3, cycleType: "CADRAGE" },
+      { order: 4, cycleType: "UX_UI" },
+    ];
+    expect(
+      resolveNextEnvisagedCycle({
+        currentCycleType: "CADRAGE",
+        retainedTrajectoryPresent: true,
+        retainedForecast: repeated,
+        closedCycles: [],
+      })?.cycleType,
+    ).toBe("CONCEPTION_FONCTIONNELLE");
+    expect(
+      resolveNextEnvisagedCycle({
+        currentCycleType: "CADRAGE",
+        retainedTrajectoryPresent: true,
+        retainedForecast: repeated,
+        closedCycles: [{ cycleType: "CADRAGE" }, { cycleType: "CONCEPTION_FONCTIONNELLE" }],
+      })?.cycleType,
+    ).toBe("UX_UI");
+  });
+
+  it("returns null when a repeated type cannot be located", () => {
+    expect(
+      resolveNextEnvisagedCycle({
+        currentCycleType: "CADRAGE",
+        retainedTrajectoryPresent: true,
+        retainedForecast: [
+          { order: 1, cycleType: "CADRAGE" },
+          { order: 2, cycleType: "CADRAGE" },
+        ],
+        closedCycles: [{ cycleType: "CADRAGE" }, { cycleType: "CADRAGE" }],
+      }),
+    ).toBeNull();
+  });
+
+  it("prefers retained forecast over proposed", () => {
+    expect(
+      nextEnvisagedCycleFromPilotage({
+        cycleType: "CADRAGE",
+        retained: { forecastSteps: STEPS },
+        proposed: { forecastSteps: [{ order: 1, cycleType: "DELIVERY" }] },
+      })?.cycleType,
+    ).toBe("CONCEPTION_FONCTIONNELLE");
+  });
+
+  it("does not overwrite an explicitly empty retained forecast", () => {
+    expect(
+      selectTrajectoryForecast({
+        retainedTrajectoryPresent: true,
+        retainedForecast: [],
+        proposedForecast: STEPS,
+      }),
+    ).toEqual([]);
+    expect(
+      nextEnvisagedCycleFromPilotage({
+        cycleType: "CADRAGE",
+        retained: { forecastSteps: [] },
+        proposed: { forecastSteps: STEPS },
+      }),
+    ).toBeNull();
+  });
+
+  it("returns the first future step when no cycle is open", () => {
+    expect(
+      resolveNextEnvisagedCycle({
+        currentCycleType: null,
+        retainedTrajectoryPresent: false,
+        proposedForecast: STEPS,
+      })?.cycleType,
+    ).toBe("CADRAGE");
+  });
+
+  it("returns null when the current cycle is absent from the forecast", () => {
+    expect(
+      resolveNextEnvisagedCycle({
+        currentCycleType: "DELIVERY",
+        retainedTrajectoryPresent: true,
+        retainedForecast: STEPS,
+      }),
+    ).toBeNull();
+  });
+
+  it("keeps Travail and Projet on the same successor", () => {
+    const input = {
+      cycleType: "CONCEPTION_FONCTIONNELLE",
+      retained: { forecastSteps: STEPS },
+      proposed: { forecastSteps: [{ order: 1, cycleType: "CADRAGE" }] },
+    };
+    expect(nextEnvisagedCycleFromPilotage(input)?.cycleType).toBe("ARCHITECTURE_FONCTIONNELLE");
+    expect(nextEnvisagedCycleFromPilotage(input)?.cycleType).toBe(
+      resolveNextEnvisagedCycle({
+        currentCycleType: input.cycleType,
+        retainedTrajectoryPresent: true,
+        retainedForecast: STEPS,
+        proposedForecast: input.proposed.forecastSteps,
+      })?.cycleType,
+    );
+  });
+});
+
+describe("cycle type icons and labels", () => {
+  const types = [
+    "CADRAGE",
+    "CONCEPTION_FONCTIONNELLE",
+    "ARCHITECTURE_FONCTIONNELLE",
+    "UX_UI",
+    "BACKLOG",
+    "ARCHITECTURE_TECHNIQUE",
+    "INTEGRATION_DEVOPS",
+    "DELIVERY",
+    "QA_VALIDATION",
+    "SECURITE",
+    "DEPLOIEMENT_RELEASE",
+    "OBSERVABILITE",
+    "PR_READINESS",
+    "POST_MERGE",
+    "CAPITALISATION",
+  ];
+
+  it("maps all 15 canonical cycle types and a neutral fallback", () => {
+    for (const type of types) {
+      expect(cycleTypeIconKind(type)).toBe(type);
+      expect(cycleTypeSentenceLabel(type)[0]).toBe(cycleTypeSentenceLabel(type)[0]?.toUpperCase());
+    }
+    expect(cycleTypeIconKind("UNKNOWN_CYCLE")).toBe("unknown");
+    expect(cycleTypeSentenceLabel("CADRAGE")).toBe("Cadrage");
+    expect(cycleTypeSentenceLabel("UX_UI")).toBe("Conception UX");
+    expect(cycleTypeSentenceLabel("PR_READINESS")).toBe("Préparation PR");
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/project-overview-next-envisaged.test.ts b/projects/sfia-studio-next/web/tests/unit/project-overview-next-envisaged.test.ts
index f8084b278..6cccf2f72 100644
--- a/projects/sfia-studio-next/web/tests/unit/project-overview-next-envisaged.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/project-overview-next-envisaged.test.ts
@@ -1,48 +1,41 @@
 import { describe, expect, it } from "vitest";
-
-/**
- * Mirrors ProjectOverview nextEnvisagedFromTrajectory rule:
- * next forecast step after active cycle — never invent Figma illustrative « Conception UX ».
- */
-function nextEnvisaged(
-  activeType: string | null,
-  forecast: Array<{ order: number; cycleType: string }> | null,
-): string | null {
-  const labels: Record<string, string> = {
-    CADRAGE: "Cadrage",
-    CONCEPTION_FONCTIONNELLE: "Conception fonctionnelle",
-    UX_UI: "Conception UX",
-  };
-  if (!activeType || !forecast?.length) return null;
-  const matchIdx = forecast.findIndex((s) => s.cycleType === activeType);
-  const next =
-    matchIdx >= 0
-      ? forecast.slice(matchIdx + 1).find((s) => s.cycleType !== activeType) ??
-        forecast[matchIdx + 1]
-      : forecast.find((s) => s.cycleType !== activeType);
-  if (!next) return null;
-  return labels[next.cycleType] ?? next.cycleType;
-}
+import { cycleTypeSentenceLabel } from "@/domains/pilotage/cycle-type-labels";
+import { nextEnvisagedCycleFromPilotage } from "@/domains/pilotage/next-envisaged-cycle";

 describe("ProjectOverview suite envisagée from trajectory", () => {
   it("uses next forecast step after CADRAGE — not illustrative UX", () => {
-    const label = nextEnvisaged("CADRAGE", [
-      { order: 1, cycleType: "CADRAGE" },
-      { order: 2, cycleType: "CONCEPTION_FONCTIONNELLE" },
-      { order: 3, cycleType: "UX_UI" },
-    ]);
-    expect(label).toBe("Conception fonctionnelle");
-    expect(label).not.toBe("Conception UX");
+    const next = nextEnvisagedCycleFromPilotage({
+      cycleType: "CADRAGE",
+      retained: {
+        forecastSteps: [
+          { order: 1, cycleType: "CADRAGE" },
+          { order: 2, cycleType: "CONCEPTION_FONCTIONNELLE" },
+          { order: 3, cycleType: "UX_UI" },
+        ],
+      },
+      proposed: null,
+    });
+    expect(cycleTypeSentenceLabel(next?.cycleType ?? "")).toBe("Conception fonctionnelle");
+    expect(cycleTypeSentenceLabel(next?.cycleType ?? "")).not.toBe("Conception UX");
   });

   it("returns null when no future step exists", () => {
     expect(
-      nextEnvisaged("CADRAGE", [{ order: 1, cycleType: "CADRAGE" }]),
+      nextEnvisagedCycleFromPilotage({
+        cycleType: "CADRAGE",
+        retained: { forecastSteps: [{ order: 1, cycleType: "CADRAGE" }] },
+        proposed: null,
+      }),
     ).toBeNull();
   });

-  it("returns null without active cycle or forecast", () => {
-    expect(nextEnvisaged(null, [{ order: 1, cycleType: "CADRAGE" }])).toBeNull();
-    expect(nextEnvisaged("CADRAGE", null)).toBeNull();
+  it("returns the first future step without an active cycle", () => {
+    expect(
+      nextEnvisagedCycleFromPilotage({
+        cycleType: null,
+        retained: null,
+        proposed: { forecastSteps: [{ order: 1, cycleType: "CADRAGE" }] },
+      })?.cycleType,
+    ).toBe("CADRAGE");
   });
 });
```
