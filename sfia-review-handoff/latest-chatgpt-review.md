# Review Pack FULL — E2-A finitions générales UX/UI

- Date : 2026-12-29
- Cycle : 08 Delivery / Implémentation
- Profil : Standard
- Typologie : INC
- Mandat : D3
- Review pack : FULL, mono-cycle, réinitialisé au début du cycle

## Git Truth Check initial

- Repository : `mcleland147/sfia-workspace`
- Worktree dédié : `/Users/morris/Projects/sfia-wt-next-ml5-e2-a`
- Branche créée : `fix/next-ml5-consolidation-e2-a`
- Base `origin/main` : `849d08b26267a615c0f2a285fbb4fd4948cf3dbc`
- PR #718 : MERGED, merge commit `849d08b26267a615c0f2a285fbb4fd4948cf3dbc`
- Contrat documentaire consommé par SHA : `docs/next-ml5-consolidation-e@84bf77be60bbe4a6eaa53a5ac3d808bfc7706964`
- Handoff E1 d'entrée : `sfia/review-handoff@c0c26720789fbd5869a2156916f4b261e405fbc0`
- Worktree E1 opérateur non modifié : `sfia-wt-next-ml5-e1-a`
- Collision de branche E2-A : aucune
- Blobs politiques : ENV-01 `5d5fa3e50b10060bf9161bac5d22e6650819c477` ; versioning `8bc93e0fafac0f981c446e978a37f5f93d183875`

## Git Truth Check final

- HEAD final : `a693b65f738cef66c7f573c8565099ef8b9c3dde`
- SHA de construction servi : `9e2be36a86d96af14731899dde3b5f3555cb91d0` puis HEAD docs `a693b65f738cef66c7f573c8565099ef8b9c3dde` (arbre web inchangé)
- Arbre web : `c0bbdb4f82de7224def6b7c4859bae16bc6618ab`
- Branche distante : `origin/fix/next-ml5-consolidation-e2-a@a693b65f738cef66c7f573c8565099ef8b9c3dde`
- `origin/main` inchangé : `849d08b26267a615c0f2a285fbb4fd4948cf3dbc`
- Aucune PR, aucun merge, aucune écriture sur main

## Sources lues

- method/sfia-fast-track/core/sfia-cycle-routing-guide.md
- prompts/templates/sfia-cycle-execution-template.md
- method/sfia-fast-track/core/sfia-chatgpt-cursor-operating-model.md
- method/sfia-fast-track/core/sfia-rules-and-guardrails.md
- projects/sfia-studio-next/governance/SEF.md
- projects/sfia-studio-next/governance/roadmap.md
- projects/sfia-studio-next/governance/product-naming-conventions.md
- projects/sfia-studio-next/governance/environnements-recette-et-promotions.md
- projects/sfia-studio-next/governance/product-versioning.md
- projects/sfia-studio-next/governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md
- projects/sfia-studio-next/validation-qualite/recettes/recette-e1-d-20261229.md
- Contrat E2-A : dossier-architecture.md §§6.1–6.3, 6.5–6.10, §9 ; suivi-travaux.md E2-A-01..06 ; illustrations/pictogrammes-studio.svg
- Dernier arbitrage Morris du mandat : zoom nominal 75–125 %, 150 % adaptation raisonnable, 200 % accès minimal ; pas de campagne de captures

## Fichiers créés

- `projects/sfia-studio-next/web/src/components/shell/StudioNavIcon.tsx`
- `projects/sfia-studio-next/web/src/components/figma/RecentItemIcon.tsx`
- `projects/sfia-studio-next/web/tests/unit/e2a-ux-finishes.test.ts`
- `projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-delivery-manifest-20261229.md`

## Fichiers modifiés

- `projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx`
- `projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx`
- `projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx`
- `projects/sfia-studio-next/web/src/components/figma/tokens.css`
- `projects/sfia-studio-next/web/src/components/portfolio/PersonalPortfolio.tsx`
- `projects/sfia-studio-next/web/src/components/portfolio/personal-portfolio.css`
- `projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx`
- `projects/sfia-studio-next/web/src/components/shell/studio-rail.ts`
- `projects/sfia-studio-next/web/src/components/shell/studio-shell.css`
- `projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts`
- `projects/sfia-studio-next/web/src/domains/knowledge/journal.ts`
- `projects/sfia-studio-next/web/src/lib/project-recent-consultation.ts`
- `projects/sfia-studio-next/construction/delivery-history.md`

## Résultats E2-A-01 à E2-A-06

### E2-A-01 Portefeuille et menus
Menus non modaux : un seul ouvert, fermeture au clic extérieur et Échap, restitution du focus, surlignage de la ligne/carte d'origine, placement adapté avec ouverture vers le haut et défilement interne, fermeture si le déclencheur sort de la zone visible. Actions, confirmations et droits inchangés. Contrôle navigateur DEV : ouverture du menu du bon objet, Échap, clic extérieur.

### E2-A-02 Navigation et pictogrammes
Rail : pictogrammes de trait distincts selon la sémantique Travail/Projet/Journal/Trajectoire/Documents/Sources Git/Exécution/Résultats. Libellé général `Documents`. Navigation compacte : les quatre accès directs sont présents. Groupes, ordre, destinations et états actifs conservés.

### E2-A-03 Contexte projet et repères
Rail En bref : cycle en cours, état en français, distinction trajectoire retenue / envisagée, orientation complète sans tronquage irréversible, état explicite sans cycle. Consultations récentes : pictogrammes métier à la place de Bil/Doc, titres longs identifiables. Aucun appel Nora.

### E2-A-04 Journal et décisions
Recherche sur titre affiché, résumé, énoncé et explication, insensible à la casse et aux accents. Filtres indépendants Tous les types / Tous les états, réinitialisation, état vide. Collection projet complète déjà chargée côté UI. Historique : une décision qui en remplace une autre n'est plus présentée comme décision initiale. Contrôle navigateur DEV : filtres visibles, recherche `sauvegardes`, reset, carte d'historique `Révision d'une décision antérieure`. Cas Atlas `autorisation` / `socle operationnel` prouvé en test déterministe de projection, pas rejoué sur un projet Morris RECETTE.

### E2-A-05 Shell, scroll, responsive et zoom
Bandeau sticky opaque, z-index relevé, `overflow-x` du contenu principal passé en `auto` pour rendre les commandes atteignables. Outils portefeuille défilables horizontalement. Zoom navigateur réel 75/100/125/150/200 : NOT RUN dans ce cycle ; Morris fera la recette visuelle. Aucune détection artificielle du pourcentage de zoom.

### E2-A-06 Bibliothèque et cohérence documentaire
Navigation `Documents`, onglets existants `Documents Nora` et `Sources importées` conservés. Vue Projet : compteurs distincts Documents Nora / Sources importées / Sources Git, y compris lorsque le compteur Nora vaut 0. Contrôle navigateur DEV : onglets et compteurs `Documents Nora · 0`, `Sources importées · 0`, `Sources Git · 1`.

## Validations

- TypeScript CI : PASS (`tsconfig.continuous-integration.json`)
- CI canonique : 66/66
- Navigateur CI : 13/13
- Tests ciblés E2-A : 4/4
- Build DEV et RECETTE : PASS
- Smoke `/login` DEV et RECETTE : 200
- Zoom réel : NOT RUN
- Campagne Nora LIVE / Git REAL / Cursor LIVE : NOT RUN, hors besoin de finition visuelle
- 14 échecs unitaires historiques hors CI : portés, non réexécutés comme gate de ce cycle

## Identités runtime

| Lane | URL | SHA | Build | Worktree |
| --- | --- | --- | --- | --- |
| DEV | http://127.0.0.1:3100 | `a693b65f738cef66c7f573c8565099ef8b9c3dde` | `xA8-qyNAyAKZhate3A7I_` | `sfia-wt-next-ml5-e2-a` |
| RECETTE | http://127.0.0.1:3200 | `a693b65f738cef66c7f573c8565099ef8b9c3dde` | `v6borD-EgaAavpEGIPNz9` | `sfia-wt-recette-4b4c19b99` |

Schéma 035. Version `0.0.0-dev`. NO RELEASE. STABLE NOT AVAILABLE.

## ENV-01

Sauvegarde `recette-pre-ml5-e2a-20261229T104020Z.dump` SHA-256 `1d8823b95bede40fb45e287c2034d8525d0975e7fef03db890920ca1ce5450e7`. Restore isolé : 39/211/10/1344. Compteurs avant/après cutover inchangés. Rollback : `sfia-wt-recette-9e6a5106a` / `9e6a5106aa95b07b13f30e6e4b5c6977ea455837` / `vL9pdzaXZz1lVERHc_YO2`. LaunchAgent `com.sfia.studio.next.recette.ml4d-ux004`. Aucun tour Nora sur les projets Morris. Aucune migration.

## Réserves

- Recette visuelle Morris 75/100/125/150/200 pending
- Zoom réel non exécuté par Cursor
- Cookies same-host portés
- 14 échecs unitaires historiques portés
- Écarts esthétiques résiduels possibles à 150/200 % si l'accès fonctionnel est assuré
- Cas Atlas de recherche non rejoué sur RECETTE Morris

## Verdict

READY FOR MORRIS RECETTE ACCEPTANCE — E2-A CANDIDATE PUBLISHED AND DEPLOYED. WITH CARRIED RESERVES.

E1 ACCEPTED AND INTEGRATED. E2-A IMPLEMENTED — MORRIS RECETTE PENDING. E2 NOT ACCEPTED. E2-B NOT STARTED. E3 NOT STARTED. E4 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO MERGE FOR E2-A. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

Décision suivante : revue indépendante ChatGPT et recette visuelle Morris.

## Contenu complet des fichiers créés


### `projects/sfia-studio-next/web/src/components/shell/StudioNavIcon.tsx`

```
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
```


### `projects/sfia-studio-next/web/src/components/figma/RecentItemIcon.tsx`

```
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
```


### `projects/sfia-studio-next/web/tests/unit/e2a-ux-finishes.test.ts`

```
import { describe, expect, it } from "vitest";
import {
  decisionDisplayedTitle,
  decisionMatchesJournalSearch,
  foldJournalSearchText,
} from "@/domains/knowledge/journal-editorial";
import { PROJECT_SURFACE_LABELS } from "@/components/shell/studio-rail";
import { recentItemGlyph } from "@/lib/project-recent-consultation";

describe("E2-A UX finishes", () => {
  it("folds accents and case for decision search", () => {
    expect(foldJournalSearchText("Opérationnel")).toBe("operationnel");
    expect(
      decisionMatchesJournalSearch(
        {
          kind: "CURSOR_EXECUTION_MANDATE",
          statement: "Le pilote autorise la réalisation.",
          contractTitle: "Définir le socle opérationnel minimal d’Atlas",
        },
        "autorisation",
      ),
    ).toBe(true);
    expect(
      decisionMatchesJournalSearch(
        {
          kind: "CURSOR_EXECUTION_MANDATE",
          statement: "Le pilote autorise la réalisation.",
          contractTitle: "Définir le socle opérationnel minimal d’Atlas",
        },
        "socle operationnel",
      ),
    ).toBe(true);
  });

  it("uses the displayed mandate title, not only the official statement", () => {
    expect(
      decisionDisplayedTitle({
        kind: "CURSOR_EXECUTION_MANDATE",
        statement: "énoncé officiel distinct",
        contractTitle: "Définir le socle opérationnel minimal d’Atlas",
      }),
    ).toBe("Autorisation de réalisation — Définir le socle opérationnel minimal d’Atlas");
  });

  it("renames the general documents navigation label", () => {
    expect(PROJECT_SURFACE_LABELS.document).toBe("Documents");
  });

  it("replaces ambiguous recent-item abbreviations", () => {
    expect(recentItemGlyph("bilan")).toBe("bilan");
    expect(recentItemGlyph("document_nora")).toBe("document");
    expect(recentItemGlyph("bilan")).not.toBe("Bil");
    expect(recentItemGlyph("document_nora")).not.toBe("Doc");
  });
});
```


### `projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-delivery-manifest-20261229.md`

```
# Manifeste ENV-01 — ML5 E2-A — 2026-12-29

`delivery_id`: ML5-E2A-20261229

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| SHA de construction | `9e2be36a86d96af14731899dde3b5f3555cb91d0` | idem |
| `web_tree` | `c0bbdb4f82de7224def6b7c4859bae16bc6618ab` | idem |
| `build_id` | `xA8-qyNAyAKZhate3A7I_` | `v6borD-EgaAavpEGIPNz9` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e2-a` | `/Users/morris/Projects/sfia-wt-recette-4b4c19b99` |
| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 035 | 035 |
| Modes | Nora LIVE | Nora LIVE / Git REAL / Cursor LIVE selon lane RECETTE |
| Version package | `0.0.0-dev` | `0.0.0-dev` |

Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e2a-20261229T104020Z.dump`
SHA-256 : `1d8823b95bede40fb45e287c2034d8525d0975e7fef03db890920ca1ce5450e7`
Restore isolé `postgres:16` : compteurs 39/211/10/1344. Trois GRANT vers des rôles absents de l'instance isolée, données restaurées.
Rollback runtime : worktree `sfia-wt-recette-9e6a5106a`, SHA `9e6a5106aa95b07b13f30e6e4b5c6977ea455837`, build `vL9pdzaXZz1lVERHc_YO2`.
Compteurs avant/après cutover : 39 projets / 211 préparations / 10 sources / 1344 messages.
Smoke RECETTE : `/login` 200. Aucun tour métier sur les projets Morris.
Réserve cookies same-host portée, non aggravée.
E2-A IMPLEMENTED — MORRIS RECETTE PENDING. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
```


## Diff utile complet origin/main...HEAD

```diff

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 8057434ec..1acb10d6d 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 29/12/2026 — finalisation E1-D R01 intégrité de l'énoncé D6
+## ÉTAT COURANT — 29/12/2026 — finitions générales UX/UI E2-A
+
+E1 ACCEPTED AND INTEGRATED. Candidat E2-A `9e2be36a86d96af14731899dde3b5f3555cb91d0`, arbre web `c0bbdb4f82de7224def6b7c4859bae16bc6618ab`. DEV `http://127.0.0.1:3100` build `xA8-qyNAyAKZhate3A7I_`. RECETTE `http://127.0.0.1:3200` build `v6borD-EgaAavpEGIPNz9`, worktree `sfia-wt-recette-4b4c19b99`. Schéma 035. Compteurs RECETTE 39/211/10/1344 conservés. Sauvegarde `recette-pre-ml5-e2a-20261229T104020Z.dump` SHA-256 `1d8823b95bede40fb45e287c2034d8525d0975e7fef03db890920ca1ce5450e7`, restore isolé vérifié. CI 66/66, navigateur 13/13. Recette visuelle Morris pending. E2-A IMPLEMENTED — MORRIS RECETTE PENDING. E2 NOT ACCEPTED. E2-B NOT STARTED. NO MERGE FOR E2-A. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 29/12/2026 — finalisation E1-D R01 intégrité de l'énoncé D6

 MACRO-LOT E1 NOT ACCEPTED. Candidat E1-D R01 `9e6a5106aa95b07b13f30e6e4b5c6977ea455837`, arbre web `f5c9649a0f5e0d42e756be0870db3e3f6e927b96`. DEV `http://127.0.0.1:3100` build `_N5nSLjJ_T9MSB80WHBDR`. RECETTE `http://127.0.0.1:3200` build `vL9pdzaXZz1lVERHc_YO2`, worktree `sfia-wt-recette-9e6a5106a`. Schéma 035. Compteurs RECETTE 39/210/10/1336 conservés. Sauvegarde `recette-pre-ml5-e1d-r01-20261229T034434Z.dump` SHA-256 `714e07497ffca35186cb496badd04db384d09d9d1a7e04183d1b89252d2a2614`, restore isolé vérifié. CI 66/66, navigateur 13/13. LIVE DEV : refus explicite au-delà de 2 000 caractères, décision 535 et révision 592 conservées intégralement. Recette métier Morris pending. Les décisions historiques Morris coupées n'ont pas été reconstruites. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-delivery-manifest-20261229.md b/projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-delivery-manifest-20261229.md
new file mode 100644
index 000000000..d10b4120a
--- /dev/null
+++ b/projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-delivery-manifest-20261229.md
@@ -0,0 +1,25 @@
+# Manifeste ENV-01 — ML5 E2-A — 2026-12-29
+
+`delivery_id`: ML5-E2A-20261229
+
+| Champ | DEV | RECETTE |
+| --- | --- | --- |
+| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
+| lane | DEV | RECETTE |
+| SHA de construction | `9e2be36a86d96af14731899dde3b5f3555cb91d0` | idem |
+| `web_tree` | `c0bbdb4f82de7224def6b7c4859bae16bc6618ab` | idem |
+| `build_id` | `xA8-qyNAyAKZhate3A7I_` | `v6borD-EgaAavpEGIPNz9` |
+| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e2-a` | `/Users/morris/Projects/sfia-wt-recette-4b4c19b99` |
+| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
+| Schéma | 035 | 035 |
+| Modes | Nora LIVE | Nora LIVE / Git REAL / Cursor LIVE selon lane RECETTE |
+| Version package | `0.0.0-dev` | `0.0.0-dev` |
+
+Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e2a-20261229T104020Z.dump`
+SHA-256 : `1d8823b95bede40fb45e287c2034d8525d0975e7fef03db890920ca1ce5450e7`
+Restore isolé `postgres:16` : compteurs 39/211/10/1344. Trois GRANT vers des rôles absents de l'instance isolée, données restaurées.
+Rollback runtime : worktree `sfia-wt-recette-9e6a5106a`, SHA `9e6a5106aa95b07b13f30e6e4b5c6977ea455837`, build `vL9pdzaXZz1lVERHc_YO2`.
+Compteurs avant/après cutover : 39 projets / 211 préparations / 10 sources / 1344 messages.
+Smoke RECETTE : `/login` 200. Aucun tour métier sur les projets Morris.
+Réserve cookies same-host portée, non aggravée.
+E2-A IMPLEMENTED — MORRIS RECETTE PENDING. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 41b52811d..b5375a899 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -135,9 +135,9 @@ import {
   recentItemFromAttemptConsultation,
   recentItemFromDocumentConsultation,
   recentItemFromTurnReference,
-  recentItemGlyph,
   recentItemMetaLabel,
 } from "@/lib/project-recent-consultation";
+import { RecentItemIcon } from "@/components/figma/RecentItemIcon";
 import {
   openPointShortTitle,
   travailAsideOpenPoints,
@@ -733,6 +733,7 @@ export default function ProjectPage() {
           createdAt: string;
           applicable?: boolean;
           supersededByDecisionId?: string | null;
+          supersedesDecisionId?: string | null;
           sourceKind?: string;
           sourceRef?: string;
           contractId?: string | null;
@@ -770,6 +771,7 @@ export default function ProjectPage() {
               : new Date(d.createdAt as unknown as string).toISOString(),
           applicable: d.applicable,
           supersededByDecisionId: d.supersededByDecisionId ?? null,
+          supersedesDecisionId: d.supersedesDecisionId ?? null,
           sourceKind: d.sourceKind,
           sourceRef: d.sourceRef,
           contractId: d.contractId ?? null,
@@ -1175,6 +1177,15 @@ export default function ProjectPage() {
     return raw.replace(/_/g, " ").toLowerCase();
   }

+  function cycleStatusDisplay(raw: string | null | undefined): string {
+    const status = (raw ?? "").trim().toUpperCase();
+    if (status === "ACTIVE") return "Actif";
+    if (status === "CLOSED" || status === "COMPLETED") return "Clos";
+    if (status === "PAUSED") return "En pause";
+    if (status === "DRAFT") return "Brouillon";
+    return raw?.trim() || "État non précisé";
+  }
+
   /** MP-08 — Pilote consultation only (not Nora self-read). */
   function notePilotConsultation(
     item: Omit<ProjectRecentItem, "consultedAtMs"> & { consultedAtMs?: number },
@@ -4229,6 +4240,7 @@ export default function ProjectPage() {
           initialQualification={initialQualification}
           activity={projectActivity}
           activityFreshness={activityFreshness}
+          noraDocumentCount={documents.length}
           onOpenTravail={() => selectSurface("travail")}
           onOpenTrajectoire={() => selectSurface("pilotage")}
         />
@@ -4427,18 +4439,26 @@ export default function ProjectPage() {
                 <p className="fig-inspector-card-title">Cycle et trajectoire</p>
                 <p className="fig-inspector-card-body">
                   {pilotageProjection?.cycle
-                    ? `Cycle actif : ${cycleTypeDisplay(String(pilotageProjection.cycle.cycleType))} · ${pilotageProjection.cycle.status}`
+                    ? `Cycle en cours : ${cycleTypeDisplay(String(pilotageProjection.cycle.cycleType))}`
                     : "Aucun cycle ouvert pour le moment."}
                 </p>
-                {pilotageProjection?.trajectory?.retained?.orientation?.trim() ? (
+                {pilotageProjection?.cycle ? (
                   <p className="fig-inspector-card-body mt-1">
-                    Parcours retenu :{" "}
-                    {pilotageProjection.trajectory.retained.orientation.slice(0, 180)}
+                    État : {cycleStatusDisplay(pilotageProjection.cycle.status)}
                   </p>
-                ) : pilotageProjection?.trajectory?.proposed?.orientation?.trim() ? (
-                  <p className="fig-inspector-card-body mt-1">
-                    Parcours envisagé :{" "}
-                    {pilotageProjection.trajectory.proposed.orientation.slice(0, 180)}
+                ) : null}
+                {pilotageProjection?.trajectory?.retained?.orientation?.trim() ? (
+                  <p className="fig-inspector-card-body mt-1 fig-inspector-orientation">
+                    Trajectoire retenue :{" "}
+                    {pilotageProjection.trajectory.retained.orientation}
+                  </p>
+                ) : null}
+                {pilotageProjection?.trajectory?.proposed?.orientation?.trim() &&
+                pilotageProjection.trajectory.proposed.orientation.trim() !==
+                  pilotageProjection.trajectory.retained?.orientation?.trim() ? (
+                  <p className="fig-inspector-card-body mt-1 fig-inspector-orientation">
+                    Trajectoire envisagée :{" "}
+                    {pilotageProjection.trajectory.proposed.orientation}
                   </p>
                 ) : null}
               </div>
@@ -4469,7 +4489,6 @@ export default function ProjectPage() {
                                     : item.kind === "proof"
                                       ? "Preuve"
                                       : item.kind;
-                      const kindGlyph = recentItemGlyph(item.kind);
                       const meta = recentItemMetaLabel(item);
                       return (
                       <li key={item.id}>
@@ -4544,10 +4563,10 @@ export default function ProjectPage() {
                           }}
                         >
                           <span className="fig-recent-item-glyph" aria-hidden data-recent-glyph={item.kind}>
-                            {kindGlyph}
+                            <RecentItemIcon kind={item.kind} />
                           </span>
                           <span className="fig-recent-item-text">
-                            <span className="fig-recent-item-title">{item.title}</span>
+                            <span className="fig-recent-item-title" title={item.title}>{item.title}</span>
                             <span className="fig-recent-item-meta">
                               {kindLabel}
                               {meta ? ` · ${meta}` : ""}
diff --git a/projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx b/projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx
index 4a5a3d977..2da1e9234 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx
@@ -5,12 +5,11 @@ import { SafeMarkdown } from "@/components/SafeMarkdown";
 import {
   composeDecisionChoiceText,
   composeDecisionDisplaySummary,
-  composeDecisionDisplayTitle,
   decisionExplanationBody,
-  executionDecisionDisplayTitle,
-  publicationDecisionDisplayTitle,
-  parseDecisionEditorial,
   decisionKindDisplayLabel,
+  decisionDisplayedTitle,
+  decisionMatchesJournalSearch,
+  parseDecisionEditorial,
   decisionListMetaLabel,
   decisionPresentation,
   decisionScopeDisplayLabel,
@@ -57,6 +56,7 @@ export type JournalDecision = {
   createdAt: string;
   applicable?: boolean;
   supersededByDecisionId?: string | null;
+  supersedesDecisionId?: string | null;
   sourceKind?: string;
   sourceRef?: string;
   contractId?: string | null;
@@ -155,7 +155,7 @@ const COPY = {
   emptySubjects: "Aucun thème capitalisé pour l’instant. Les sujets apparaîtront ici lorsqu’ils seront durablement retenus.",
   emptyDecisions: "Aucune décision durable enregistrée pour ce projet.",
   searchEmptySubjects: "Aucun sujet ne correspond à cette recherche.",
-  searchEmptyDecisions: "Aucune décision ne correspond à cette recherche.",
+  searchEmptyDecisions: "Aucune décision ne correspond à cette recherche ou à ces filtres.",
   memoryKicker: "MÉMOIRE DU PROJET   /   SUJET",
   decisionKicker: "DÉCISION",
   synthesis: "LA SYNTHÈSE",
@@ -290,21 +290,13 @@ function subjectBlurb(
 }

 function decisionTitle(d: JournalDecision): string {
-  const fromContract = executionDecisionDisplayTitle({
-    kind: d.kind,
-    contractTitle: d.contractTitle,
-  });
-  if (fromContract) return fromContract;
-  const fromPublication = publicationDecisionDisplayTitle({
+  return decisionDisplayedTitle({
     kind: d.kind,
-    documentTitle: d.publicationDocumentTitle,
-  });
-  if (fromPublication) return fromPublication;
-  const editorial = parseDecisionEditorial(d.explanation?.explanationMarkdown);
-  return composeDecisionDisplayTitle({
     statement: d.statement,
     objectRef: d.objectRef,
-    editorialTitle: editorial?.title,
+    contractTitle: d.contractTitle,
+    publicationDocumentTitle: d.publicationDocumentTitle,
+    explanationMarkdown: d.explanation?.explanationMarkdown,
   });
 }

@@ -372,6 +364,8 @@ export function ProjectJournal(props: {
 }) {
   const [tab, setTab] = useState<Tab>(props.initialNav?.tab ?? "subjects");
   const [search, setSearch] = useState(props.initialNav?.search ?? "");
+  const [decisionTypeFilter, setDecisionTypeFilter] = useState("all");
+  const [decisionStateFilter, setDecisionStateFilter] = useState("all");
   const [openPointsOnly, setOpenPointsOnly] = useState(props.initialNav?.openPointsOnly ?? false);
   const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(
     props.initialNav?.selectedSubjectId ?? null,
@@ -535,16 +529,39 @@ export function ProjectJournal(props: {
     Boolean(selectedDecision?.sourcedMotivationExcerpt) ||
     Boolean(selectedDecision?.sourceRef);

-  /** J-C11 — match statement or explanation; never treat kind/label alone as a hit. */
-  const filteredDecisions = useMemo(() => {
-    const q = search.trim().toLowerCase();
-    if (tab !== "decisions" || !q) return decisions;
-    return decisions.filter(
-      (d) =>
-        d.statement.toLowerCase().includes(q) ||
-        (d.explanation?.explanationMarkdown.toLowerCase().includes(q) ?? false),
+  const decisionTypeOptions = useMemo(() => {
+    const kinds = [...new Set(decisions.map((d) => d.kind))];
+    return kinds.sort((a, b) =>
+      decisionKindDisplayLabel(a).localeCompare(decisionKindDisplayLabel(b), "fr"),
     );
-  }, [decisions, search, tab]);
+  }, [decisions]);
+
+  const decisionStateOptions = useMemo(() => {
+    const badges = [...new Set(decisions.map((d) => presentedDecision(d).badge))];
+    return badges.sort((a, b) => a.localeCompare(b, "fr"));
+  }, [decisions]);
+
+  /** J-C11 — displayed title, summary, statement, explanation; accent/case insensitive. */
+  const filteredDecisions = useMemo(() => {
+    if (tab !== "decisions") return decisions;
+    return decisions.filter((d) => {
+      if (decisionTypeFilter !== "all" && d.kind !== decisionTypeFilter) return false;
+      if (decisionStateFilter !== "all" && presentedDecision(d).badge !== decisionStateFilter) {
+        return false;
+      }
+      return decisionMatchesJournalSearch(
+        {
+          kind: d.kind,
+          statement: d.statement,
+          objectRef: d.objectRef,
+          contractTitle: d.contractTitle,
+          publicationDocumentTitle: d.publicationDocumentTitle,
+          explanationMarkdown: d.explanation?.explanationMarkdown,
+        },
+        search,
+      );
+    });
+  }, [decisions, search, tab, decisionTypeFilter, decisionStateFilter]);

   const layoutMode: LayoutMode =
     layout === "enlarged"
@@ -595,8 +612,11 @@ export function ProjectJournal(props: {
   const showSearchEmpty =
     tab === "subjects" && search.trim().length > 0 && matchBySubject.size === 0;

+  const decisionFiltersActive =
+    search.trim().length > 0 || decisionTypeFilter !== "all" || decisionStateFilter !== "all";
+
   const showDecisionSearchEmpty =
-    tab === "decisions" && search.trim().length > 0 && filteredDecisions.length === 0;
+    tab === "decisions" && decisionFiltersActive && filteredDecisions.length === 0;

   const subtitle =
     tab === "decisions"
@@ -701,6 +721,50 @@ export function ProjectJournal(props: {
         ) : (
           <div className="journal-section-bar">
             <p className="journal-section-label">{COPY.decisionsLabel}</p>
+            <label className="journal-filter-select">
+              <span className="sr-only">Type de décision</span>
+              <select
+                data-testid="journal-filter-decision-type"
+                value={decisionTypeFilter}
+                onChange={(e) => setDecisionTypeFilter(e.target.value)}
+              >
+                <option value="all">Tous les types</option>
+                {decisionTypeOptions.map((kind) => (
+                  <option key={kind} value={kind}>
+                    {decisionKindDisplayLabel(kind)}
+                  </option>
+                ))}
+              </select>
+            </label>
+            <label className="journal-filter-select">
+              <span className="sr-only">État de décision</span>
+              <select
+                data-testid="journal-filter-decision-state"
+                value={decisionStateFilter}
+                onChange={(e) => setDecisionStateFilter(e.target.value)}
+              >
+                <option value="all">Tous les états</option>
+                {decisionStateOptions.map((badge) => (
+                  <option key={badge} value={badge}>
+                    {badge}
+                  </option>
+                ))}
+              </select>
+            </label>
+            {decisionFiltersActive ? (
+              <button
+                type="button"
+                className="journal-filter-open"
+                data-testid="journal-filter-decision-reset"
+                onClick={() => {
+                  setSearch("");
+                  setDecisionTypeFilter("all");
+                  setDecisionStateFilter("all");
+                }}
+              >
+                Réinitialiser
+              </button>
+            ) : null}
           </div>
         )}

@@ -1294,7 +1358,9 @@ export function ProjectJournal(props: {
                             <p className="journal-aside-meta-value">
                               {selectedDecision.supersededByDecisionId
                                 ? "Décision remplacée · historique lié"
-                                : "Décision initiale"}
+                                : selectedDecision.supersedesDecisionId
+                                  ? "Révision d’une décision antérieure"
+                                  : "Décision initiale"}
                             </p>
                             <p className="journal-muted">
                               {new Date(selectedDecision.effectiveAt || selectedDecision.createdAt).toLocaleString(
diff --git a/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx b/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
index ca250c689..af5a11d33 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
@@ -1,5 +1,6 @@
 "use client";

+import { useEffect, useState } from "react";
 import Link from "next/link";
 import type { PilotageProjection } from "@/domains/pilotage/types";
 import type { InitialQualificationProjection } from "@/domains/pilotage/initial-qualification-types";
@@ -57,9 +58,38 @@ export function ProjectOverview(props: {
   initialQualification: InitialQualificationProjection | null;
   activity: ActivityBundle | null;
   activityFreshness?: ActivityFreshness;
+  noraDocumentCount?: number;
   onOpenTravail: () => void;
   onOpenTrajectoire: () => void;
 }) {
+  const [importedCount, setImportedCount] = useState<number | null>(null);
+  const [gitCount, setGitCount] = useState<number | null>(null);
+  useEffect(() => {
+    let cancelled = false;
+    if (props.preparationId) {
+      void fetch(`/api/preparations/${props.preparationId}/imported-sources`)
+        .then((res) => (res.ok ? res.json() : null))
+        .then((body: { sources?: unknown[] } | null) => {
+          if (!cancelled) setImportedCount(body?.sources?.length ?? 0);
+        })
+        .catch(() => {
+          if (!cancelled) setImportedCount(null);
+        });
+    } else {
+      setImportedCount(0);
+    }
+    void fetch(`/api/projects/${props.projectId}/git/sources`)
+      .then((res) => (res.ok ? res.json() : null))
+      .then((body: { sources?: unknown[] } | null) => {
+        if (!cancelled) setGitCount(body?.sources?.length ?? 0);
+      })
+      .catch(() => {
+        if (!cancelled) setGitCount(null);
+      });
+    return () => {
+      cancelled = true;
+    };
+  }, [props.preparationId, props.projectId]);
   const cycle = props.pilotage?.cycle;
   const activity = props.activity;
   const freshness = props.activityFreshness ?? "loading";
@@ -230,17 +260,44 @@ export function ProjectOverview(props: {
             examples={activity?.applicableDecisions.examples.map((e) => e.statement) ?? []}
             href={`/projects/${props.projectId}?surface=journal`}
           />
-          <ActivityCard
-            testId="project-activity-documents"
-            title="Documents du projet"
-            source="Bibliothèque"
-            count={activity?.documentsInProgress.count ?? 0}
-            loaded={showCounts}
-            pendingLabel={freshness === "loading" ? "Compteur non chargé." : "Lecture indisponible."}
-            empty="Aucun document en cours de rédaction."
-            examples={activity?.documentsInProgress.examples.map((e) => e.title) ?? []}
-            href={`/projects/${props.projectId}?surface=document`}
-          />
+          <section
+            className="fig-panel flex flex-col"
+            data-testid="project-activity-documents"
+            style={{
+              width: 438,
+              minHeight: 278,
+              background: "#151D2C",
+              borderColor: "#2B3850",
+              padding: "24px 28px",
+            }}
+          >
+            <div className="flex items-start justify-between gap-2">
+              <div>
+                <p className="text-[32px] font-semibold leading-none text-[#f3f5ff]">
+                  {props.noraDocumentCount ?? "—"}
+                </p>
+                <h4 className="mt-2 text-lg font-semibold text-[#f3f5ff]">Documents</h4>
+              </div>
+              <span className="text-xs font-medium uppercase tracking-wide text-[#a3b0c7]">
+                Bibliothèque
+              </span>
+            </div>
+            <div className="my-4 h-px shrink-0 bg-[#2b3850]" />
+            <ul className="min-h-[72px] flex-1 space-y-1.5 text-sm text-[#f3f5ff]">
+              <li>Documents Nora · {props.noraDocumentCount ?? "—"}</li>
+              <li>
+                Sources importées · {importedCount == null ? "lecture en cours" : importedCount}
+              </li>
+              <li>Sources Git · {gitCount == null ? "lecture en cours" : gitCount}</li>
+            </ul>
+            <div className="my-4 h-px shrink-0 bg-[#2b3850]" />
+            <Link
+              href={`/projects/${props.projectId}?surface=document`}
+              className="inline-block text-sm font-semibold text-[#7477ed] hover:underline"
+            >
+              Consulter ↗
+            </Link>
+          </section>
         </div>
       </section>
     </div>
diff --git a/projects/sfia-studio-next/web/src/components/figma/RecentItemIcon.tsx b/projects/sfia-studio-next/web/src/components/figma/RecentItemIcon.tsx
new file mode 100644
index 000000000..38549dec3
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/components/figma/RecentItemIcon.tsx
@@ -0,0 +1,70 @@
+"use client";
+
+import type { ProjectRecentItemKind } from "@/lib/project-recent-items";
+
+const COMMON = {
+  viewBox: "0 0 24 24",
+  width: 14,
+  height: 14,
+  fill: "none",
+  stroke: "currentColor",
+  strokeWidth: 1.75,
+  strokeLinecap: "round" as const,
+  strokeLinejoin: "round" as const,
+  "aria-hidden": true as const,
+};
+
+export function RecentItemIcon({ kind }: { kind: ProjectRecentItemKind }) {
+  switch (kind) {
+    case "bilan":
+      return (
+        <svg {...COMMON}>
+          <path d="M7 4h10v16H7z" />
+          <path d="M9 8h6M9 12h6M9 16h4" />
+        </svg>
+      );
+    case "document_nora":
+      return (
+        <svg {...COMMON}>
+          <path d="M7 3h7l5 5v13H7z" />
+          <path d="M14 3v5h5" />
+        </svg>
+      );
+    case "document_git":
+    case "file_git":
+      return (
+        <svg {...COMMON}>
+          <circle cx="6" cy="6" r="2" />
+          <circle cx="6" cy="18" r="2" />
+          <circle cx="18" cy="12" r="2" />
+          <path d="M6 8v8M8 6h5a5 5 0 0 1 5 5" />
+        </svg>
+      );
+    case "execution":
+      return (
+        <svg {...COMMON}>
+          <circle cx="12" cy="12" r="8" />
+          <path d="m10 9 6 3-6 3V9Z" />
+        </svg>
+      );
+    case "result":
+      return (
+        <svg {...COMMON}>
+          <path d="M5 19V9M10 19V5M15 19v-7M20 19V8" />
+        </svg>
+      );
+    case "proof":
+      return (
+        <svg {...COMMON}>
+          <path d="M12 3 5 6v6c0 4.2 2.8 7.4 7 8.5 4.2-1.1 7-4.3 7-8.5V6l-7-3Z" />
+          <path d="m9 12 2 2 4-4" />
+        </svg>
+      );
+    default:
+      return (
+        <svg {...COMMON}>
+          <circle cx="12" cy="12" r="3" />
+        </svg>
+      );
+  }
+}
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 9a4b4a2d1..4c0a61cdf 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -1596,6 +1596,10 @@
   color: #94a2bb;
   font-weight: 400;
 }
+.fig-inspector-orientation {
+  white-space: pre-wrap;
+  overflow-wrap: anywhere;
+}

 .fig-inspector-links {
   display: flex;
@@ -1657,9 +1661,7 @@
   font-size: 12.5px;
   font-weight: 500;
   line-height: 1.35;
-  overflow: hidden;
-  text-overflow: ellipsis;
-  white-space: nowrap;
+  overflow-wrap: anywhere;
 }
 .fig-recent-item-meta {
   color: #94a2bb;
@@ -3059,7 +3061,7 @@
   min-height: 70px;
   position: sticky;
   top: 0;
-  z-index: 3;
+  z-index: 6;
   background: #0a0e17;
   padding-bottom: 8px;
 }
@@ -3078,7 +3080,7 @@
   border-bottom: 1px solid #2b3850;
   position: sticky;
   top: 0;
-  z-index: 3;
+  z-index: 6;
 }

 /* Figma 09.* surface heroes — fixed native sizes (no clamp drift). */
@@ -5343,6 +5345,16 @@
   border-color: var(--journal-accent);
   background: #1e2544;
 }
+.journal-filter-select select {
+  appearance: none;
+  height: 34px;
+  padding: 0 12px;
+  border-radius: 9px;
+  border: 1px solid #35415c;
+  background: #131c2d;
+  color: #d7def0;
+  font-size: 12px;
+}
 .journal-hierarchy {
   border: 1px solid var(--journal-line);
   border-radius: 14px;
@@ -8281,7 +8293,7 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   min-width: 0;
   max-width: 100%;
   width: 100%;
-  overflow-x: hidden;
+  overflow-x: auto;
 }

 .fig-cursor-realization header,
diff --git a/projects/sfia-studio-next/web/src/components/portfolio/PersonalPortfolio.tsx b/projects/sfia-studio-next/web/src/components/portfolio/PersonalPortfolio.tsx
index 8580ad291..e9579227a 100644
--- a/projects/sfia-studio-next/web/src/components/portfolio/PersonalPortfolio.tsx
+++ b/projects/sfia-studio-next/web/src/components/portfolio/PersonalPortfolio.tsx
@@ -404,6 +404,54 @@ export function PersonalPortfolio() {
     menuRef.current?.querySelector<HTMLElement>('[role="menuitem"]:not([disabled])')?.focus();
   }, [menu]);

+  useEffect(() => {
+    if (!menu) return;
+    function place() {
+      const button = menuTrigger.current;
+      if (!button) return;
+      const rect = button.getBoundingClientRect();
+      const visible =
+        rect.bottom > 0 &&
+        rect.top < window.innerHeight &&
+        rect.right > 0 &&
+        rect.left < window.innerWidth;
+      if (!visible) {
+        setMenu(null);
+        setMenuBox(null);
+        return;
+      }
+      const width = 298;
+      const height = Math.min(359, window.innerHeight - 16);
+      const left = Math.max(8, Math.min(rect.right - width, window.innerWidth - width - 8));
+      const openUp = rect.bottom + 8 + height > window.innerHeight && rect.top > height + 8;
+      const top = openUp ? Math.max(8, rect.top - height - 8) : Math.min(rect.bottom + 8, window.innerHeight - height - 8);
+      setMenuBox({ top, left });
+    }
+    function onPointer(event: PointerEvent) {
+      const target = event.target as Node | null;
+      if (menuRef.current?.contains(target) || menuTrigger.current?.contains(target)) return;
+      setMenu(null);
+      setMenuBox(null);
+    }
+    function onKey(event: KeyboardEvent) {
+      if (event.key !== "Escape") return;
+      setMenu(null);
+      setMenuBox(null);
+      menuTrigger.current?.focus();
+    }
+    place();
+    window.addEventListener("resize", place);
+    window.addEventListener("scroll", place, true);
+    document.addEventListener("pointerdown", onPointer);
+    document.addEventListener("keydown", onKey);
+    return () => {
+      window.removeEventListener("resize", place);
+      window.removeEventListener("scroll", place, true);
+      document.removeEventListener("pointerdown", onPointer);
+      document.removeEventListener("keydown", onKey);
+    };
+  }, [menu]);
+
   const load = useCallback(async (cursor?: string | null, issuedId?: number) => {
     const requestId = issuedId ?? ++requestSeq.current;
     const params = new URLSearchParams();
@@ -737,7 +785,7 @@ export function PersonalPortfolio() {
     return (
       <article
         key={`${space.spaceType}-${space.id}`}
-        className={board!.preferences.view === "grid" ? "personal-portfolio-card" : "personal-portfolio-row"}
+        className={`${board!.preferences.view === "grid" ? "personal-portfolio-card" : "personal-portfolio-row"}${menu === space.id ? " is-menu-open" : ""}`}
         draggable={canReorder && !locked}
         onDragStart={(event) => {
           const token = `${space.spaceType}:${space.id}`;
diff --git a/projects/sfia-studio-next/web/src/components/portfolio/personal-portfolio.css b/projects/sfia-studio-next/web/src/components/portfolio/personal-portfolio.css
index c4462c0a9..1296a0089 100644
--- a/projects/sfia-studio-next/web/src/components/portfolio/personal-portfolio.css
+++ b/projects/sfia-studio-next/web/src/components/portfolio/personal-portfolio.css
@@ -142,6 +142,8 @@ button.personal-portfolio-stat:disabled { cursor: not-allowed; opacity: 0.55; }
   width: 100%;
   min-height: 40px;
   margin-top: 12px;
+  overflow-x: auto;
+  overflow-y: hidden;
 }
 .personal-portfolio-commands { display: flex; align-items: center; gap: 12px; margin-left: auto; }

@@ -290,10 +292,22 @@ button.personal-portfolio-stat:disabled { cursor: not-allowed; opacity: 0.55; }
 .personal-portfolio-card p { margin: 0; color: var(--pf-muted); font-size: 12px; line-height: 17px; }
 .personal-portfolio-card .personal-portfolio-monogram { width: 32px; height: 32px; flex-basis: 32px; border-radius: 7px; }

+.personal-portfolio-card.is-menu-open,
+.personal-portfolio-row.is-menu-open {
+  background: #1a2236;
+  box-shadow: inset 0 0 0 1px #656fe1;
+}
+.personal-portfolio-card.is-menu-open button[aria-expanded="true"],
+.personal-portfolio-row.is-menu-open button[aria-expanded="true"] {
+  color: var(--pf-kicker);
+}
+
 .personal-portfolio-menu {
   position: fixed;
   z-index: 30;
   width: 298px;
+  max-height: min(359px, calc(100vh - 16px));
+  overflow: auto;
   padding: 14px;
   background: var(--pf-panel);
   border: 1px solid var(--pf-border);
diff --git a/projects/sfia-studio-next/web/src/components/shell/StudioNavIcon.tsx b/projects/sfia-studio-next/web/src/components/shell/StudioNavIcon.tsx
new file mode 100644
index 000000000..178b9a952
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/components/shell/StudioNavIcon.tsx
@@ -0,0 +1,92 @@
+"use client";
+
+const COMMON = {
+  viewBox: "0 0 24 24",
+  width: 16,
+  height: 16,
+  fill: "none",
+  stroke: "currentColor",
+  strokeWidth: 1.75,
+  strokeLinecap: "round" as const,
+  strokeLinejoin: "round" as const,
+  "aria-hidden": true as const,
+};
+
+/** Stroke pictograms aligned with pictogrammes-studio.svg — labels stay visible beside them. */
+export function StudioNavIcon({ name }: { name: string }) {
+  switch (name) {
+    case "travail":
+      return (
+        <svg {...COMMON}>
+          <path d="M5 6h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-4 3v-3H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
+        </svg>
+      );
+    case "projet":
+      return (
+        <svg {...COMMON}>
+          <rect x="4" y="4" width="7" height="7" rx="1.2" />
+          <rect x="13" y="4" width="7" height="7" rx="1.2" />
+          <rect x="4" y="13" width="7" height="7" rx="1.2" />
+          <rect x="13" y="13" width="7" height="7" rx="1.2" />
+        </svg>
+      );
+    case "journal":
+      return (
+        <svg {...COMMON}>
+          <path d="M6 4h11a2 2 0 0 1 2 2v14H8a2 2 0 0 0-2 2V4Z" />
+          <path d="M6 4a2 2 0 0 0-2 2v14" />
+          <path d="M9 8h7M9 12h7" />
+        </svg>
+      );
+    case "pilotage":
+      return (
+        <svg {...COMMON}>
+          <circle cx="6" cy="6" r="2" />
+          <circle cx="18" cy="18" r="2" />
+          <path d="M8 6h5a3 3 0 0 1 3 3v6" />
+        </svg>
+      );
+    case "document":
+      return (
+        <svg {...COMMON}>
+          <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
+          <path d="M14 3v5h5" />
+        </svg>
+      );
+    case "git":
+      return (
+        <svg {...COMMON}>
+          <circle cx="6" cy="6" r="2" />
+          <circle cx="6" cy="18" r="2" />
+          <circle cx="18" cy="12" r="2" />
+          <path d="M6 8v8M8 6h5a5 5 0 0 1 5 5" />
+        </svg>
+      );
+    case "execution":
+      return (
+        <svg {...COMMON}>
+          <circle cx="12" cy="12" r="8" />
+          <path d="m10 9 6 3-6 3V9Z" />
+        </svg>
+      );
+    case "publication":
+      return (
+        <svg {...COMMON}>
+          <path d="M5 19V9M10 19V5M15 19v-7M20 19V8" />
+        </svg>
+      );
+    case "sas":
+      return (
+        <svg {...COMMON}>
+          <circle cx="12" cy="12" r="8" />
+          <path d="M12 8v4l3 2" />
+        </svg>
+      );
+    default:
+      return (
+        <svg {...COMMON}>
+          <circle cx="12" cy="12" r="3" />
+        </svg>
+      );
+  }
+}
diff --git a/projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx b/projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx
index 107eefab5..8b3758bc1 100644
--- a/projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx
+++ b/projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx
@@ -26,24 +26,7 @@ import {
 } from "./PersonalRailSettingsMenu";
 import "./studio-shell.css";
 import { PersonalRailFavorites, PersonalRailSearch } from "@/components/portfolio/PersonalRailFavorites";
-
-/** Figma 652:* rail glyphs — decorative, paired with visible labels. */
-function railNavGlyph(key: string): string {
-  switch (key) {
-    case "travail":
-      return "◉";
-    case "projet":
-      return "▦";
-    case "journal":
-      return "▤";
-    case "pilotage":
-      return "◇";
-    case "sas":
-      return "◇";
-    default:
-      return "·";
-  }
-}
+import { StudioNavIcon } from "./StudioNavIcon";

 export function StudioShell({ children }: { children: React.ReactNode }) {
   return (
@@ -350,7 +333,7 @@ function StudioShellInner({ children }: { children: React.ReactNode }) {
                       </span>
                     ) : (
                       <span aria-hidden className="studio-rail-nav-glyph">
-                        {railNavGlyph(item.key)}
+                        <StudioNavIcon name={item.key} />
                       </span>
                     )}
                     <span>{item.label}</span>
@@ -378,9 +361,9 @@ function StudioShellInner({ children }: { children: React.ReactNode }) {
                   onClick={() => noteProjectSurfaceNavIntent(projectId, "document")}
                 >
                   <span aria-hidden className="studio-rail-nav-glyph">
-                    ▤
+                    <StudioNavIcon name="document" />
                   </span>
-                  <span>Documents Nora</span>
+                  <span>Documents</span>
                 </Link>
                 <Link
                   href={`/projects/${projectId}?surface=git`}
@@ -391,7 +374,7 @@ function StudioShellInner({ children }: { children: React.ReactNode }) {
                   onClick={() => noteProjectSurfaceNavIntent(projectId, "git")}
                 >
                   <span aria-hidden className="studio-rail-nav-glyph">
-                    ◇
+                    <StudioNavIcon name="git" />
                   </span>
                   <span>Sources Git</span>
                 </Link>
@@ -405,7 +388,7 @@ function StudioShellInner({ children }: { children: React.ReactNode }) {
                   title="Exécution Cursor gouvernée — interventions, LIVE, instruction"
                 >
                   <span aria-hidden className="studio-rail-nav-glyph">
-                    ▷
+                    <StudioNavIcon name="execution" />
                   </span>
                   <span>Exécution</span>
                 </Link>
@@ -419,7 +402,7 @@ function StudioShellInner({ children }: { children: React.ReactNode }) {
                   title="Résultats & preuves D8 — SYNTHÈSE / LIVRABLES ET TESTS / GIT & PIÈCES / ÉCARTS"
                 >
                   <span aria-hidden className="studio-rail-nav-glyph">
-                    ▦
+                    <StudioNavIcon name="publication" />
                   </span>
                   <span>Résultats & preuves</span>
                 </Link>
@@ -532,6 +515,27 @@ function StudioShellInner({ children }: { children: React.ReactNode }) {
                 </Link>
               );
             })}
+            {projectId && projectSpaceReady
+              ? (
+                  [
+                    ["document", "Documents", "nav-documents"],
+                    ["git", "Sources Git", "nav-sources-git"],
+                    ["execution", "Exécution", "nav-execution"],
+                    ["publication", "Résultats & preuves", "nav-resultats"],
+                  ] as const
+                ).map(([key, label, testId]) => (
+                  <Link
+                    key={key}
+                    href={`/projects/${projectId}?surface=${key}`}
+                    className={`whitespace-nowrap ${surface === key ? "font-semibold" : ""}`}
+                    aria-current={surface === key ? "page" : undefined}
+                    data-testid={`${testId}-compact`}
+                    onClick={() => noteProjectSurfaceNavIntent(projectId, key)}
+                  >
+                    {label}
+                  </Link>
+                ))
+              : null}
           </nav>
         )}

diff --git a/projects/sfia-studio-next/web/src/components/shell/studio-rail.ts b/projects/sfia-studio-next/web/src/components/shell/studio-rail.ts
index cb284e7c2..8a23f9c23 100644
--- a/projects/sfia-studio-next/web/src/components/shell/studio-rail.ts
+++ b/projects/sfia-studio-next/web/src/components/shell/studio-rail.ts
@@ -106,7 +106,7 @@ export const PROJECT_SURFACE_LABELS: Record<StudioSurface, string> = {
   projet: "Projet",
   pilotage: "Trajectoire",
   journal: "Journal",
-  document: "Documents Nora",
+  document: "Documents",
   git: "Sources Git",
   execution: "Exécution",
   publication: "Résultats & preuves",
diff --git a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
index 0c7354f71..cc8131b87 100644
--- a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
+++ b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
@@ -177,6 +177,9 @@ html.studio-shell-lock body {
   padding: 0 1.6rem 0 2.4rem;
   border-bottom: 1px solid var(--line);
   background: #0b1019;
+  position: sticky;
+  top: 0;
+  z-index: 8;
 }

 .studio-shell-topbar-mobile {
@@ -187,7 +190,7 @@ html.studio-shell-lock body {
 .studio-shell-main {
   flex: 1 1 auto;
   min-height: 0;
-  overflow-x: hidden;
+  overflow-x: auto;
   overflow-y: auto;
   overscroll-behavior: contain;
   padding: 1.35rem 2.4rem 1.75rem;
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts b/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
index a63e99dee..ad4af1915 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
@@ -166,6 +166,62 @@ function wordCount(s: string): number {

 export const HISTORICAL_DECISION_TITLE = "Arbitrage sans titre éditorial";

+/** Accent- and case-insensitive fold for Journal search. */
+export function foldJournalSearchText(value: string): string {
+  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
+}
+
+/** Displayed title used by Journal cards — shared with search. */
+export function decisionDisplayedTitle(input: {
+  kind: string;
+  statement: string;
+  objectRef?: string | null;
+  contractTitle?: string | null;
+  publicationDocumentTitle?: string | null;
+  explanationMarkdown?: string | null;
+}): string {
+  const fromContract = executionDecisionDisplayTitle({
+    kind: input.kind,
+    contractTitle: input.contractTitle,
+  });
+  if (fromContract) return fromContract;
+  const fromPublication = publicationDecisionDisplayTitle({
+    kind: input.kind,
+    documentTitle: input.publicationDocumentTitle,
+  });
+  if (fromPublication) return fromPublication;
+  const editorial = parseDecisionEditorial(input.explanationMarkdown);
+  return composeDecisionDisplayTitle({
+    statement: input.statement,
+    objectRef: input.objectRef,
+    editorialTitle: editorial?.title,
+  });
+}
+
+export function decisionMatchesJournalSearch(
+  input: {
+    kind: string;
+    statement: string;
+    objectRef?: string | null;
+    contractTitle?: string | null;
+    publicationDocumentTitle?: string | null;
+    explanationMarkdown?: string | null;
+  },
+  query: string,
+): boolean {
+  const q = foldJournalSearchText(query.trim());
+  if (!q) return true;
+  const title = decisionDisplayedTitle(input);
+  const summary = composeDecisionDisplaySummary({
+    statement: input.statement,
+    explanationMarkdown: input.explanationMarkdown,
+  });
+  const haystack = [title, summary, input.statement, input.explanationMarkdown ?? ""]
+    .map(foldJournalSearchText)
+    .join("\n");
+  return haystack.includes(q);
+}
+
 function readableLegacyLabel(value: string | null | undefined): string | null {
   const ref = (value ?? "").trim();
   if (!ref || ref.length > 80 || wordCount(ref) > 12) return null;
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts b/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
index 686095a90..2453a1f6f 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
@@ -31,7 +31,11 @@ import {
   qualifyProvenanceSource,
   type ExtendedProvenance,
 } from "@/domains/knowledge/journal-cognition";
-import { linkExecutionContract } from "@/domains/knowledge/journal-editorial";
+import {
+  decisionDisplayedTitle,
+  decisionMatchesJournalSearch,
+  linkExecutionContract,
+} from "@/domains/knowledge/journal-editorial";
 import { buildSupersededDecisionIds } from "@/domains/preparation/project-activity-projection";
 import { StudioError } from "@/lib/http-errors";
 import { newId } from "@/lib/ids";
@@ -1084,7 +1088,7 @@ export async function searchJournalDecisions(
   query: string,
   opts?: { limit?: number },
 ) {
-  const q = query.trim().toLowerCase();
+  const q = query.trim();
   const limit = opts?.limit ?? 24;
   if (!q) {
     return { status: "AVAILABLE" as const, results: [], coverage: "EMPTY_QUERY" as const };
@@ -1097,6 +1101,9 @@ export async function searchJournalDecisions(
     .where(eq(humanDecisions.projectId, projectId))
     .orderBy(desc(humanDecisions.createdAt));

+  const executionContext = await executionDecisionContext(pilotId, projectId, decisions);
+  const publicationTitles = await publicationDocumentTitles(pilotId, projectId, decisions);
+
   type Row = {
     decisionId: string;
     kind: string;
@@ -1109,31 +1116,33 @@ export async function searchJournalDecisions(
   const results: Row[] = [];

   for (const d of decisions) {
-    if (d.statement.toLowerCase().includes(q)) {
-      results.push({
-        decisionId: d.id,
-        kind: d.kind,
-        state: d.state,
-        statement: d.statement,
-        matchKind: "statement",
-        snippet: d.statement.slice(0, 280),
-      });
-    }
     const expl = await getCurrentDecisionExplanation(pilotId, projectId, d.id);
-    if (
-      expl.status === "AVAILABLE" &&
-      expl.explanation?.explanationMarkdown.toLowerCase().includes(q)
-    ) {
-      results.push({
-        decisionId: d.id,
-        kind: d.kind,
-        state: d.state,
-        statement: d.statement,
-        matchKind: "explanation",
-        snippet: expl.explanation.explanationMarkdown.slice(0, 280),
-        explanationStale: expl.explanation.potentiallyStale,
-      });
-    }
+    const explanationMarkdown =
+      expl.status === "AVAILABLE" ? expl.explanation?.explanationMarkdown ?? null : null;
+    const attemptId = (d.sourceRef || d.objectRef || "").trim();
+    const matchInput = {
+      kind: d.kind,
+      statement: d.statement,
+      objectRef: d.objectRef,
+      contractTitle: executionContext.get(attemptId)?.contractTitle ?? null,
+      publicationDocumentTitle: publicationTitles.get(attemptId) ?? null,
+      explanationMarkdown,
+    };
+    if (!decisionMatchesJournalSearch(matchInput, q)) continue;
+    const title = decisionDisplayedTitle(matchInput);
+    const statementHit = decisionMatchesJournalSearch(
+      { ...matchInput, explanationMarkdown: null, contractTitle: null, publicationDocumentTitle: null },
+      q,
+    );
+    results.push({
+      decisionId: d.id,
+      kind: d.kind,
+      state: d.state,
+      statement: d.statement,
+      matchKind: statementHit ? "statement" : "explanation",
+      snippet: (title || d.statement).slice(0, 280),
+      explanationStale: expl.status === "AVAILABLE" ? expl.explanation?.potentiallyStale : undefined,
+    });
     if (results.length >= limit) break;
   }

diff --git a/projects/sfia-studio-next/web/src/lib/project-recent-consultation.ts b/projects/sfia-studio-next/web/src/lib/project-recent-consultation.ts
index 0eba0daae..e402d1ca3 100644
--- a/projects/sfia-studio-next/web/src/lib/project-recent-consultation.ts
+++ b/projects/sfia-studio-next/web/src/lib/project-recent-consultation.ts
@@ -20,19 +20,19 @@ export function displayableRecentRef(refLabel?: string | null): string | null {
 export function recentItemGlyph(kind: ProjectRecentItemKind): string {
   switch (kind) {
     case "document_nora":
-      return "Doc";
+      return "document";
     case "document_git":
-      return "PDF";
+      return "git-document";
     case "file_git":
-      return "Git";
+      return "git-file";
     case "execution":
-      return "Exé";
+      return "execution";
     case "result":
-      return "Rés";
+      return "result";
     case "bilan":
-      return "Bil";
+      return "bilan";
     case "proof":
-      return "Prv";
+      return "proof";
     default:
       return "•";
   }
diff --git a/projects/sfia-studio-next/web/tests/unit/e2a-ux-finishes.test.ts b/projects/sfia-studio-next/web/tests/unit/e2a-ux-finishes.test.ts
new file mode 100644
index 000000000..4e0be363d
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/e2a-ux-finishes.test.ts
@@ -0,0 +1,55 @@
+import { describe, expect, it } from "vitest";
+import {
+  decisionDisplayedTitle,
+  decisionMatchesJournalSearch,
+  foldJournalSearchText,
+} from "@/domains/knowledge/journal-editorial";
+import { PROJECT_SURFACE_LABELS } from "@/components/shell/studio-rail";
+import { recentItemGlyph } from "@/lib/project-recent-consultation";
+
+describe("E2-A UX finishes", () => {
+  it("folds accents and case for decision search", () => {
+    expect(foldJournalSearchText("Opérationnel")).toBe("operationnel");
+    expect(
+      decisionMatchesJournalSearch(
+        {
+          kind: "CURSOR_EXECUTION_MANDATE",
+          statement: "Le pilote autorise la réalisation.",
+          contractTitle: "Définir le socle opérationnel minimal d’Atlas",
+        },
+        "autorisation",
+      ),
+    ).toBe(true);
+    expect(
+      decisionMatchesJournalSearch(
+        {
+          kind: "CURSOR_EXECUTION_MANDATE",
+          statement: "Le pilote autorise la réalisation.",
+          contractTitle: "Définir le socle opérationnel minimal d’Atlas",
+        },
+        "socle operationnel",
+      ),
+    ).toBe(true);
+  });
+
+  it("uses the displayed mandate title, not only the official statement", () => {
+    expect(
+      decisionDisplayedTitle({
+        kind: "CURSOR_EXECUTION_MANDATE",
+        statement: "énoncé officiel distinct",
+        contractTitle: "Définir le socle opérationnel minimal d’Atlas",
+      }),
+    ).toBe("Autorisation de réalisation — Définir le socle opérationnel minimal d’Atlas");
+  });
+
+  it("renames the general documents navigation label", () => {
+    expect(PROJECT_SURFACE_LABELS.document).toBe("Documents");
+  });
+
+  it("replaces ambiguous recent-item abbreviations", () => {
+    expect(recentItemGlyph("bilan")).toBe("bilan");
+    expect(recentItemGlyph("document_nora")).toBe("document");
+    expect(recentItemGlyph("bilan")).not.toBe("Bil");
+    expect(recentItemGlyph("document_nora")).not.toBe("Doc");
+  });
+});

```
