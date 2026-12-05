# Review pack FULL — intégration des correctifs Procura

Date : 2026-12-05, 06:42 Europe/Paris.
Cycle : 08 Delivery, phase d'intégration. Profil : Standard.
Aucun merge. Aucun redéploiement. Aucun appel fournisseur.

## Git

Branche `fix/next-capability-effect-admission`.
Base `origin/main` `44130ac2236d207ab3f27d2b3f2ebbb3cc0aa372`.
HEAD local avant synchronisation : `131f4eac1fac490b6ecf21d712bbcea7ab475ad5`.
Fast-forward vers le commit documentaire ChatGPT `1434b5f5f3ea774c8b7bb3d5241b249d1c9039a8`.
Parent : `131f4eac`. Message : `docs(next): consolidate Procura corrective deliveries and receptions`.
Sept fichiers, +82 / −6. Arbre dépôt `8afb0ccba433f6380a8aeaf70fc0a77e68d13790`.
Arbre web, identique au runtime reçu : `4826bf91dc18bde15de791fa0e175c213a7820c6`.
Arbre web/src : `1d262263d52eb9b813be06cc328e93f83a59f776`.
`main` est ancêtre. Un merge futur serait un fast-forward et conserverait cet arbre web.
`git diff --check` : propre. 4 commits ahead, 0 behind.
COMMIT ALREADY CURRENT. PUSH ALREADY CURRENT. Distant = `1434b5f5`.
Aucun complément documentaire ajouté dans ce mandat.

## Diff cumulé

25 fichiers, +871 / −75, tous sous `projects/sfia-studio-next/`.
Code : admission dans `service.ts`, `nora-contract-bridge.ts`, `run-nora-cognitive-turn.ts`, `semantic-qualification.ts`, `nora-adapter.ts`, `cursor-contract-production-tool.ts`, `page.tsx`, nouveau `admitted-travail-focus.ts`.
UX depuis `005ae2a5` : uniquement `tokens.css`, +76 / −6.
Tests d'admission nouveaux et intentions D7 ajoutées aux préparations de contrat qui n'en avaient pas.
Documentation de suivi, y compris la consolidation ChatGPT.

## Admission

`wantsPrepare` vaut `contractPreparationAdmitted`. Cette fonction n'est vraie que pour une intention `d7.prepare_cursor_contract` applicable, y compris le brouillon correctif déjà qualifié sur cette capacité. Les champs et l'outil ne sont lus qu'ensuite, comme contenu.

Nouveau module, présentation seulement :

```ts
export function admittedTravailFocus(input: {
  contractAdmitted: boolean;
  documentAdmitted: boolean;
  pilotClosedViewer: boolean;
}): "document" | "contract" | "unchanged" {
  if (input.pilotClosedViewer) return "unchanged";
  if (input.documentAdmitted) return "document";
  if (input.contractAdmitted) return "contract";
  return "unchanged";
}
```

Fichier : `web/src/domains/conversation/admitted-travail-focus.ts`.
Consommateur non modifié dans son principe : `listIntegratedEffectIntents` exige toujours une intention D4, D5 ou D6.

## UX

Mesure avant, viewport 1080 : bibliothèque et lecture à 634 px, bas 814. Lecture plafonnée à 560 px.
Mesure après, même écran : 872 px, bas 1052, `max-height: none`.
Comparaison EquipLoans, deux versions : corps scrollables (2054 et 1944 caractères de défilement contre 144 et 235 px visibles), lignes retirées et ajoutées visibles, bouton de retour et résumé visibles. `overflow: hidden` borne la colonne. Il ne masque pas le différentiel. Pas de régression bloquante.
Figma non relu. Réception visuelle Morris conservée.

## Tests de ce mandat

`vitest run --fileParallelism false` des tests unitaires et PostgreSQL d'admission : 10 passed.
C4 et C5 sur le candidat : 5 failed, 17 passed.

Les cinq échecs, identiques à l'exécution du même jour sur l'arbre web de `main` (`50515578`, worktree d'analyse) :

1. `collects the three objects after Oui without D8, Nora or a second send` — une qualification D8 autonome est présente alors que le test attend son absence.
2. `keeps the acquired report when two collections overlap` — délai de 5 s dépassé.
3. `keeps the SDK report when the repository is detached during collection` — une qualification au lieu de zéro.
4. `reads a previously inaccessible piece on the next collection` — `expected false to be true`.
5. `hides a JSON secret from the stop response after revocation` — HTTP 500 au lieu de 200.

Ils existent sur la baseline et sur le candidat. Ils ne sont pas une régression de ces correctifs. Aucun test n'a été modifié pour les masquer.

## Environnements

ENV ROUTING COMPLETE. Aucune reconstruction.
DEV PID 32175, build `PXCKhpdrWxkWlx10a-oTs`, port 3100, `sfia_next_dev:5433`.
RECETTE PID 33403, build `XMT3gYy4lti5CIgYu3bWO`, port 3200, `sfia_next_recette_ml4:5434`.
Les deux servent l'arbre web `4826bf91`. Le commit documentaire ne change pas cet arbre.
Procura : 2 documents, 2 révisions, 1 intervention, 1 contrat, 0 tentative.

## PR et CI

PR https://github.com/mcleland147/sfia-workspace/pull/697
HEAD `1434b5f5`, base `main`, OPEN, non draft, MERGEABLE, mergeStateStatus CLEAN.
Pas d'auto-merge. Pas de merge effectué.

Next CI run 47484841610, succès, head `1434b5f5` :
https://github.com/mcleland147/sfia-workspace/actions/runs/47484841610
Detect, Functional and data integrity, Browser journey, Technical integrity, SFIA Studio Next Required Gate : success.

Legacy CI run 47484841770, succès :
https://github.com/mcleland147/sfia-workspace/actions/runs/47484841770
Detect success. Build and validate SFIA Studio skipped (le diff ne touche pas l'ancien Studio). SFIA Studio Required Gate success.

Ruleset 19798462 « SFIA Studio Main Required Gate — M1 », actif, n'exige que le contexte historique `SFIA Studio Required Gate`. Il n'exige pas le gate Next. Le gate Next a néanmoins été exécuté et est vert. Ruleset non modifié.

Annotation non bloquante : actions Node 20 forcées vers Node 24.

## Verdict

PR CREATED — CI SUCCESS — READY FOR MORRIS MERGE REVIEW
N02 reste suspendu. Aucun merge, aucune release, aucune adoption.
