# SFIA v2.6 — Review Pack FULL — N08 Diagnostic conduite cognitive des bilans Nora

**Date :** 2026-12-17 (Europe/Paris)
**Mandat :** Morris — cycle **EVOL / Audit projet** — **DIAGNOSTIC STRICTEMENT READ-ONLY**
**Verdict cycle :** COGNITIVE ORCHESTRATION DIAGNOSTIC COMPLETE · CORRECTIVE SCOPE READY FOR MORRIS REVIEW
**État produit :** R5 IN PROGRESS · ML5 OPEN · N08 IN PROGRESS · N07 BEHAVIOR NOT PROVEN · NO RELEASE · NOT ADOPTED

## Contrôles non-mutation
Aucune modification code/config/DB write ; aucun restart service ; SELECT RECETTE uniquement ; handoff L3 seule exception autorisée.

## Git Truth
- main distant: 2f075779b77af35524445ef643998c69caa745c5
- branche: fix/next-git-native-capabilities @ 7fd874987 (tip doc ENV-01)
- **app DEV/RECETTE: 6d1e7f16cb7a3bff21b9cf1f8247f58fb56b4f0e**
- correction N07 bilan: 57307ce68 (ancêtre de 6d1e7f16c)

## RECETTE runtime
- PID 96973, port 3200, BUILD_ID -PXOFoAFu7NY-GfsuWoxm, HEAD 6d1e7f16c
- SFIA_REALIZATION_ANALYSIS_LIVE=1 → executeRealizationToolPlan inactif

## Traces Atlas clés
| tour | date UTC | held dans activité | bilan |
|------|----------|-------------------|-------|
| tcmd_8d159254 | 2026-12-13 | OUI appel réel seq7 | rqual_e67d971b ref d8:read_held_production |
| tcmd_31b8197a | 2026-12-17 17:11 | NON | rqual_fb41277d efx_7bf027dd git-file/arepo |
| tcmd_8a2d6b9d | 2026-12-17 19:56 | summary held MAIS detail ref git-file:arepo | INVESTIGATION COMPLÉMENTAIRE build/projection |

## Cartographie bilan canonique
UI ask-bilan → realizationBilanDraft → service → resolveRealizationContinuityContext → continuityContextSnippets (pas d ordre imposé) → runNoraCognitiveTurn → nora-adapter tools (D4, Git, D8, discovery, submit_realization_bilan) → provider LIVE → writeRealizationBilan.

Parcours legacy parallèle: analyzePersistedRealization (d8-nora-* + REALIZATION_ANALYSIS_TOOL_INSTRUCTION), conductRealizationAnalysis (5 prélectures Studio), executeRealizationToolPlan si LIVE≠1.

## Mécanismes incompatible doctrine (registre)
- E-01 executeRealizationToolPlan: séquence déterministe 5 outils — SUPPRIMER ou ISOLER TESTS
- E-02 conductRealizationAnalysis prélectures: SUPPRIMER prélectures
- E-03 injection liste D8 sur d8-nora: ALIGNER ou retirer parcours
- E-05 label Atlas read_held sans outil catalogue: ALIGNER projection (cas tcmd_8a2d6b9d)

## read_held_production
Historique: outil réel avant 57307ce68 (preuve tcmd_8d159254). Post-correction catalogue sans outil; bilan publication Git sans held. UI CanonicalBilanReading conserve libellé refs historiques. Cas 8a2d6b9d non tranché sans preuve bundle au moment du tour.

## Macro-lot correctif
Cible: Nora seule conduit investigations bilan LIVE; supprimer substitution/prélecture D8; corriger projection activité; tests parcours bilan nominal. OUT: refonte cognitive, nouvelle checklist.

## Liens code 6d1e7f16c
https://github.com/mcleland147/sfia-workspace/blob/6d1e7f16cb7a3bff21b9cf1f8247f58fb56b4f0e/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts#L357-L397

Non prononcé: CORRECTION IMPLEMENTED, BEHAVIOR PROVEN, N07 ACCEPTED, ADOPTED.
