# Review Pack — N07 lot UX/UI

Date : 13/12/2026, 21:42 Europe/Paris
Profil : STANDARD
Bloc : UX/UI
Base : 53f6b44bb0dbb36623143e549ca088a249ba0c0c
Candidat DEV : cbcc29dc6c466d5046ec2ae2be64a9509e08e79e
Arbre web : 0afbc2456be583dcca7f7b76c7c1e2f46c7d0db0
origin/main : 3532536d2a224611e99ea77f83d17d3880c1f7ca
Documentation : fc1e90514d82994e29c6556dc4567689d4465f59
Dossier V0.14 : f3f97cb6c5bd4bbba132236d8070c032b2f0037e
Suivi : 28e01cdb9fe233f527a6feab3f20d2ec8c25da42
Handoff d'entrée : 270de503750fb90033c6a16d1aa7362bf646e5fd
Blob d'entrée : 46c4a018b2f01f5159070f4c0f178919561a6235

Avant de répondre à Morris, ChatGPT doit lire sfia/review-handoff au SHA de cette publication et le candidat feat/next-realization-bilan à cbcc29dc6c466d5046ec2ae2be64a9509e08e79e. Le rapport Cursor ne remplace ni le code ni les captures. Aucun résultat ne vaut réception.

## Contrat visuel extrait

Source rendue dans Chromium : HTML autonome du §4.7, trois onglets et la fenêtre simulée du contrat. Données d'exemple, pas des faits N07.

Attendu :

- Un panneau, en-tête compact, trois onglets dans l'ordre Analyse, Livrables, Sources.
- Synthèse en tête, liens de section, séparateurs fins, recommandation distincte, Markdown de Nora non réécrit.
- Inventaire avec nom, chemin, observation, origine et consultation. Review Handoff hors des livrables métier.
- Tests : fait propriétaire distinct d'une référence Nora. Pas de nombre inventé.
- Sources en cartes, bouton séparé, traçabilité secondaire.
- Contrat dans une fenêtre modale, fermeture simple, bilan conservé dessous.
- Travail : titre unique, enveloppe légère, agrandissement conservé à l'ouverture du contrat.

## Comparaison

| Élément | Attendu | Observé avant, code 53f6b44bb | Observé après, rendu du composant | Statut |
|---|---|---|---|---|
| Panneau unique | Un cadre | Double cadre dossier + lecture | Un cadre sur le rendu isolé | Partiellement conforme |
| Onglets persistants | Hors du scroll du contenu | Sticky dans un scroll parent | En-tête hors de la zone de scroll du composant | Partiellement conforme |
| Analyse | Synthèse, sauts, séparateurs | Sections présentes, hiérarchie faible | Synthèse, sauts, listes, séparateurs vus | Conforme sur le rendu isolé |
| Livrables | Tableau et consultation | Libellés techniques, pas d'action | 1 document métier, handoff écarté, Consulter, tests Non établi + référence Nora | Conforme sur le rendu isolé |
| Sources | Cartes identifiées | Lignes brutes | Cartes, bouton séparé, handoff incomplet, SHA court | Conforme sur le rendu isolé |
| Fenêtre contrat | Modale large | Empilement dans le panneau | Code : ConsultationWindow. La maquette de référence montre une petite boîte. La fenêtre produit est plus large. Non ouverte dans Studio | Partiellement conforme |
| Travail | Titre unique, agrandissement conservé | Titre répété, agrandissement remis à zéro | Titre d'enveloppe retiré pour le bilan. L'ouverture fenêtre ne remet plus l'agrandissement à zéro. Non capturé dans Studio | Partiellement conforme |
| Session Procura | Captures réelles | Non recapturées dans ce cycle | Non recapturées | Capture requise |

Le rendu après est celui du composant CanonicalBilanReading, données de démonstration, CSS du produit, navigateur local. Ce n'est pas une session authentifiée de Studio. Les onglets pleine largeur existent dans la feuille déjà en place ; l'aperçu isolé n'a pas rechargé toutes les règles antérieures.

## Corrections

ConsultationWindow est une fenêtre native, Escape, focus et arrière-plan. Résultats l'utilise pour le contrat exact, sans action d'exécution. Travail l'utilise pour le bilan et ne démonte plus la visionneuse. Le contrat de préparation d'exécution reste dans le panneau existant.

Le lot A n'est pas réécrit : pas de changement du contrat cognitif, de la persistance, des droits, du cache, ni de la phrase d'enregistrement.

## Tests

canonical-bilan-presentation et bilan-draft : 9 tests passés. Typecheck produit sans erreur source. Build de production non relancé. RECETTE non reconstruite.

## RECETTE

RECETTE NOT PROMOTED — MORRIS DELIVERY GATE PENDING.

Toujours servie : http://127.0.0.1:3200, PID 61201, SHA 53f6b44bb0dbb36623143e549ca088a249ba0c0c, BUILD_ID LUXgblMC1SCvdF5UC7Dx3.

DEV : http://127.0.0.1:3100, PID 95067, next dev, worktree de construction. Il recharge ce worktree. Pas de BUILD_ID de production.

## Anomalies

UX-01 PARTIELLE. Un contenant de lecture. Session Studio non recapturée.
UX-02 PARTIELLE. Le contenu défile sous l'en-tête dans le composant. Largeur réduite et Travail agrandi non capturés.
UX-03 PARTIELLE. Inventaire et distinction des tests vus sur données de démonstration. Pas de branche inventée. Les 15 et 25 tests réels ne sont pas rejoués.
UX-04 PARTIELLE. Cartes et dédoublonnage d'affichage. Session non recapturée.
UX-05 PARTIELLE. Titre d'enveloppe retiré, agrandissement préservé dans le code. Non vu dans Studio.
UX-06 PARTIELLE. Fenêtre branchée depuis Résultats et Travail. Focus, Escape et largeur non exercés dans l'application.
UX-07 PARTIELLE. Hiérarchie Markdown dans la feuille du bilan. Textes Nora non réécrits.

## Verdict

READY WITH RESERVES

La conformité visuelle de la session Studio authentifiée reste à confirmer par Morris. RECETTE non promue.

LOT A ACCEPTED WITH RESERVES — HQA.
N07 IN PROGRESS. Cycle 3 NOT RECEIVED. Cycle 4 NOT OPENED. N08 NOT RUN. NO RELEASE. NOT ADOPTED.

## Fichier créé

```
"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

/**
 * Reading window for a long document.
 * It covers the application without replacing the page underneath.
 */
export function ConsultationWindow(props: {
  title: string;
  subtitle?: string | null;
  onClose: () => void;
  children: ReactNode;
  testId?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="fig-consultation-window"
      aria-labelledby={titleId}
      data-testid={props.testId ?? "consultation-window"}
      onCancel={(event) => {
        event.preventDefault();
        props.onClose();
      }}
    >
      <header className="fig-consultation-window-head">
        <div>
          {props.subtitle ? <p className="fig-cv-kicker">{props.subtitle}</p> : null}
          <h2 id={titleId}>{props.title}</h2>
        </div>
        <button type="button" className="fig-cv-link" data-testid="consultation-window-close" autoFocus onClick={props.onClose}>
          Fermer
        </button>
      </header>
      <div className="fig-consultation-window-body">{props.children}</div>
    </dialog>
  );
}
```

## Diff stat

```
 ...egistre-anomalies-simplification-realisation.md |   4 +
 .../suivi-macro-lot.md                             |   4 +
 .../construction/delivery-history.md               |   4 +
 .../dossier-qualification-integree.md              |   4 +
 .../web/src/app/projects/[projectId]/page.tsx      |  44 +++-
 .../src/components/figma/CanonicalBilanReading.tsx | 268 ++++++++++++++-------
 .../src/components/figma/ConsultationWindow.tsx    |  54 +++++
 .../components/figma/CursorRealizationSurface.tsx  |  19 +-
 .../web/src/components/figma/TravailViewer.tsx     |   4 +-
 .../web/src/components/figma/tokens.css            | 189 +++++++++++++++
 .../unit/canonical-bilan-presentation.test.ts      |  38 +++
 11 files changed, 536 insertions(+), 96 deletions(-)
```
Lignes de diff réduites à vide pour le contrôle d'espaces : 0.
