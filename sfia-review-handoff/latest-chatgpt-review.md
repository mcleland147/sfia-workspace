# SFIA v2.6 — Review Pack FULL — N08 Diagnostic conduite cognitive des bilans Nora

**Date :** 2026-12-17 (Europe/Paris)
**Mandat :** Morris — EVOL / Audit — DIAGNOSTIC READ-ONLY
**Verdict :** COGNITIVE ORCHESTRATION DIAGNOSTIC COMPLETE · CORRECTIVE SCOPE READY FOR MORRIS REVIEW
**État :** R5 IN PROGRESS · ML5 OPEN · N08 IN PROGRESS · N07 BEHAVIOR NOT PROVEN · NO RELEASE · NOT ADOPTED

## 0. Non-mutation
Aucun changement code, tests, config, décisions, DB write, restart service, invocation Nora/Cursor. SELECT RECETTE uniquement. Handoff L3 mono-fichier publié.

## 1. Git Truth
| Objet | Valeur |
|-------|--------|
| origin/main | 2f075779b77af35524445ef643998c69caa745c5 |
| Branche | fix/next-git-native-capabilities |
| HEAD tip | 7fd874987 (doc manifeste ENV-01) |
| App DEV/RECETTE | 6d1e7f16cb7a3bff21b9cf1f8247f58fb56b4f0e |
| Fix autonomie bilan | 57307ce68 |

## 2. RECETTE
PID 96973 · port 3200 · BUILD_ID -PXOFoAFu7NY-GfsuWoxm · HEAD 6d1e7f16c · SFIA_REALIZATION_ANALYSIS_LIVE=1.

## 3. Cartographie bilan canonique (AS-IS)
Demander le bilan → realizationBilanDraft (UI) → turn D3 avec realizationAttachment.attemptId → resolveRealizationContinuityContext → continuityContextSnippets + realizationReferenceLines (explicitement sans ordre de lecture) → runNoraCognitiveTurn → cognitive-policy allowlist (Git + D8 + submit_realization_bilan, sans read_held_production) → nora-adapter assemble outils → fournisseur LIVE → submit_realization_bilan → writeRealizationBilan → activité depuis tool-source journal.

Parcours legacy (hors bouton bilan canonique): analyzePersistedRealization / attachNoraCognitive avec operationId d8-nora-{attemptId} et REALIZATION_ANALYSIS_TOOL_INSTRUCTION dans userText; conductRealizationAnalysis prélit 5 lectures D8 côté Studio; executeRealizationToolPlan si LIVE≠1 (inactif RECETTE).

Extraits code @ 6d1e7f16c:
- executeRealizationToolPlan séquence fixe: realization-analysis.ts L372-376
- Gate substitution: nora-adapter.ts L1692-1697 (LIVE=1 évite)
- Prélecture Studio: realization-analysis.ts L422-426
- referenceLines: realization-continuity-context.ts L405-428

## 4. Traces Atlas
tcmd_8d159254 (2026-12-13): activité seq7 read_held_production = appel outil réel; bilan rqual_e67d971b consulted d8:read_held_production.
tcmd_31b8197a (2026-12-17, efx_7bf027dd publication Git): pas de held; git refus puis git-file/arepo dans bilan rqual_fb41277d.
tcmd_8a2d6b9d (2026-12-17 19:56): summary read_held_production mais detail_json.ref=git-file:arepo_* — investigation complémentaire (bundle vs projection journalD8 title=tool).
tcmd_d84af14c (2026-12-17 14:08): held en activité (avant/après fenêtre deploy à clarifier).

## 5. read_held_production — conclusion G
Retiré du SDK @ 57307ce68. Reste: restriction refs historiques realization-bilan.ts L608; libellés CanonicalBilanReading.tsx.
Pre-13/12: appel réel prouvé. Post-correction efx_7bf027dd: absent. Cas 8a2d6b9d: label Atlas ambigu — ne pas qualifier de simple libellé sans preuve build au timestamp du tour.

## 6. Registre écarts
| ID | Mécanisme | Orientation |
|----|-----------|-------------|
| E-01 | executeRealizationToolPlan | SUPPRIMER ou ISOLER TESTS |
| E-02 | conductRealizationAnalysis prélectures | SUPPRIMER prélectures |
| E-03 | REALIZATION_ANALYSIS_TOOL_INSTRUCTION sur d8-nora | ALIGNER / retirer parcours |
| E-04 | Double branche substitution nora-adapter | SIMPLIFIER |
| E-05 | Label activité read_held sans outil | ALIGNER projection |
| E-07 | read_recorded_realization | CONSERVER |

## 7. Macro-lot correctif
Cible: Nora LIVE seule architecte des lectures sur bilan canonique; plus de substitution ni prélecture Studio sur avis D8; Atlas aligné sur opérations réelles.
IN: E-01–E-05 + tests bilan nominal. OUT: refonte cognitive, nouvelle checklist, promotion auto.
Preuve: tests statiques + bilans LIVE Morris sans held en activité (hors historique).

## 8. Correction 57307ce68
Retrait read_held du catalogue et enrichissement continuité confirmés. Non couvert: MEC-01/02/03, projection activité E-05.

## 9. Liens
https://github.com/mcleland147/sfia-workspace/blob/6d1e7f16cb7a3bff21b9cf1f8247f58fb56b4f0e/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts#L357-L397
https://github.com/mcleland147/sfia-workspace/commit/57307ce68fd1919a5b02d4f0723cb0de90503f8a

Non prononcé: CORRECTION IMPLEMENTED, BEHAVIOR PROVEN, N07 ACCEPTED, ADOPTED.
