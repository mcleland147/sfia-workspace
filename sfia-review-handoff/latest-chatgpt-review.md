# Review Pack FULL — Git consultation reliability & capitalisation LIVE title

**Date/heure** : 2026-12-16T14:50+01:00 (Europe/Paris)
**Delivery ID** : GIT-CAPITALISATION-ACTIVITY-FINISH-20261216
**Cycle** : 8 — Delivery / implémentation (INC / finition UX)
**Verdict** : **READY FOR CHATGPT TECHNICAL REVIEW** (WITH KNOWN RESERVES — pas de preuve Nora LIVE post-patch)

---

## Instruction ChatGPT obligatoire

Relire les diffs, le diagnostic RECETTE du tour `tcmd_fba7c873` (16/12 ~13:44 Paris), et les tests ajoutés. Confirmer que le raccordement `readBoundaries` / `request_consultation_extension` pour Git est cohérent avec le contrat lecture progressive existant, et que le titre `Capitalisation — {sujet}` n’invente pas de libellé hors `subjectTitle` attesté. Aucune promotion RECETTE ni merge dans ce cycle.

---

## Local Git Truth Check

| Élément | Valeur |
| --- | --- |
| Worktree | `/Users/morris/Projects/sfia-wt-next-cognitive-production-continuity` |
| Branche | `fix/next-cognitive-production-continuity` |
| HEAD (départ + modifications locales non commitées) | `dea88e489d082ebcb68a5d1204a408dcb8af4068` |
| origin/main | `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4` |
| origin/fix/next-cognitive-production-continuity | `70da6d640cef16777e5cbf213da026b785ae75f2` (ahead 4 local inchangé, **non poussé**) |
| Commit produit ce cycle | **aucun** (modifications locales seulement) |
| RECETTE | `dea88e489` / BUILD `tVc2L6H_8zUojuf9J1Diq` — **non mutée** (`/login` 200) |
| DEV qualité locale post-build | BUILD `7x7g0LNWTTv6VzX2bRLLR` (validation uniquement) |

`git diff --check` : PASS. Untracked : `.tmp-sfia-review/`, manifestes locaux historiques, nouveaux tests unitaires.

---

## Diagnostic RECETTE (lecture seule) — tour Atlas comparateur V1/V2

**Tour** : `tcmd_fba7c873-bfe3-4e66-a1b6-465a6e399b59` · `2026-12-16T12:44:27Z` (~13:44 Paris) · statut `COMPLETE`.

**Lectures Git partielles observées** (LIVE activity) :
- `page.tsx` (PARTIAL), `tokens.css` (PARTIAL, répété seq. 62/66).

**Échecs d’opération `read_git_file` (status FAILED, sans reprise visible dans l’activité)** :
- seq. 68 · purpose « Flux de navigation documentaire » — handlers documentaires (`read_git_file:1745222f…`).
- seq. 70 · purpose « Styles de navigation verticale » — suite `tokens.css` (`read_git_file:63e6869c…`).

**Distinction établie** :
| Mécanisme | Observation sur ce tour |
| --- | --- |
| Lecture progressive 64k | PARTIAL réussi sur plusieurs fichiers (p.ex. `page.tsx`, `tokens.css`) |
| Épuisement budget caractères global | **confirmé comme cause plausible** des FAILED : pas de `request_consultation_extension` dans l’activité (0 événement) |
| Raccordement extension ↔ Git | **confirmé manquant sur `dea88e489`** : `noteConsultationBoundary` non appelé par `read_git_file` ; refus générique « budget de lecture insuffisant » sans `sourceRef`/`fingerprint` |
| Budget appels Git | nombreuses lectures COMPLETED — échecs ciblés, pas exhaustion `GIT_TOOL_BUDGET_EXHAUSTED` global |

**Hypothèse ChatGPT (raccordement boundary Git)** : **confirmée statiquement** ; **corrigée** dans ce diff local. Lien causal direct avec les deux FAILED du 16/12 : **probable** (offsets partiels sur gros fichiers + solde chars), sans trace outil exacte persistée en DB.

**Complémentarité analyse** : restitution Nora a annoncé limites ; échecs concernent surtout suites de handlers/CSS — **complémentaires**, pas bloquants pour la thèse principale comparateur.

---

## Sujet A — Correction (résumé technique)

Fichier principal : `git-read-tools.ts`
- Budget scope typé `ConsultationBudget` (partagé avec D4/history/extension).
- `createSharedToolBudget` initialise `readBoundaries: []`.
- Helpers `gitFileConsultationSourceRef`, `gitFileConsultationFingerprint`.
- Sur épuisement chars (`pageGitTextRead` / `fitGitTextReturn`) : `noteConsultationBoundary` + payload `CONSULTATION_BUDGET_EXHAUSTED` avec `sourceRef`, `fingerprint`, `nextCharOffset`, `recoverable: true`, guidance extension.
- Après page PARTIAL et solde < 8k metadata slack : boundary pour continuation progressive.

**Non modifié** : plafond 64k, politique budget globale, retry automatique, conducteur cognitif.

---

## Sujet B — Titre capitalisation LIVE

- `TurnKnowledgeEffect.subjectTitle` + propagation depuis proposition D4 (`attestedSubjectTitleFromProposal` — **pas** prose Nora).
- `nora.effect.knowledge` detail inclut `subjectTitle` quand attesté.
- `activity-labels.ts` : titre / détail `Capitalisation — {subjectTitle}`.
- Rendu statique : test `ActivityChronology` contient le libellé attendu Morris.

**Non modifié** : règles Journal, backfill historique, Figma.

---

## Fichiers modifiés (git diff — stat)

```
delivery-history.md (+6)
activity-labels.ts (+24)
cognitive-policy.ts (+2)
git-read-tools.ts (+94)
knowledge-effect-restitution.ts (+18)
pilotage-effect-aggregate.ts (+4)
service.ts (+12)
activity-labels.test.ts (+5)
```

## Fichiers créés

- `tests/unit/git-consultation-extension.test.ts` (4 tests)
- `tests/unit/knowledge-activity-subject-title.test.ts` (3 tests)

---

## Validations exécutées

| Contrôle | Résultat |
| --- | --- |
| Unit `git-consultation-extension.test.ts` | PASS (4) |
| Unit `git-text-page.test.ts` | PASS |
| Unit `knowledge-activity-subject-title.test.ts` | PASS (3) |
| Unit `activity-labels.test.ts` | PASS (43) |
| Unit `consultation-autonomy.test.ts` | PASS |
| `npm run lint` | PASS (warnings préexistants) |
| `npm run build` (DEV DSN) | PASS → BUILD `7x7g0LNWTTv6VzX2bRLLR` |
| `git diff --check` | PASS |
| Nora LIVE / Git REAL post-patch | **NOT RUN** |
| Parcours Atlas rejoué | **NOT RUN** |
| RECETTE mutation | **aucune** |

---

## Fake / Real

- **DETERMINISTIC PROVEN** : boundary Git + extension admission + titre capitalisation (unit + render statique).
- **BEHAVIOR PROVEN (Atlas Git + capitalisation LIVE)** : NOT RUN — qualification naturelle Morris après GO RECETTE.

---

## Réserves ouvertes

1. Preuve comportementale Nora LIVE/Git REAL sur candidat patché.
2. Rejeu tour Atlas comparateur avec extension manuelle Nora.
3. Événements historiques sans `subjectTitle` restent « Capitalisation » neutre (pas de backfill).
4. Campagne non-régression complète non rejouée.

---

## Programme

ATLAS-007 **OPEN** · N08 **IN PROGRESS** · **NO RELEASE** · **NOT MERGED** · **NOT ADOPTED** · RECETTE inchangée.

ATLAS-004/007 acquis préservés (pas de réouverture conducteur, Journal, ATLAS-004).
