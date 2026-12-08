# SFIA Review Pack FULL — E3 integrated parallel cognitive delegation (Cycle 9)

**Generated:** 2026-12-08T15:20:00Z (finalization mandat Morris)
**Delivery ID:** `2026-12-08-next-parallel-qualification-completion`
**Branch:** `feat/next-parallel-cognitive-delegation`
**Candidate HEAD:** `df66767cf7d7ca56cc3b5dcae3bd784fad5cda9d`
**Base complétude:** `a8e31972f41760ce74606fefc38887783536d110`
**origin/main:** `48314eb3f66ce4df7d1b7736196da12d78991cce`
**Docs ref:** `09d15efcd88485588410cdb6a8874a0d550ea837`
**Verdict Cursor:** **READY FOR REVIEW — E3 INTEGRATED COGNITIVE DELEGATION CHECKPOINT — MORRIS E4 GO PENDING** (QA: **PASS WITH RESERVES**)

---

## 1. Git truth

| Item | Value |
|------|--------|
| Worktree | `/Users/morris/Projects/sfia-wt-next-contract-reliability` |
| Branch | `feat/next-parallel-cognitive-delegation` |
| Local HEAD | `df66767cf7d7ca56cc3b5dcae3bd784fad5cda9d` |
| Remote `origin/feat/...` | `df66767c` (FF pushed) |
| Commits cycle | `52d6db52` fix(source P1) + `df66767c` test(finalization) |
| Cumulative diff vs `a8e31972` | 7 files, +260 / −49 lines |
| Untracked | `.tmp-sfia-review/` (pack local only until handoff) |

**Protected files (unchanged vs a8e31972):** `provider-emission-frontier.ts`, `cognitive-conductor.ts`, `cognitive-mission.ts`, `cognitive-work.ts`, `service.ts`.

---

## 2. Cause initiale (126/48)

**Reproduit :** tour sans `workId`, première génération avant ouverture du travail exécutait la délégation ordinaire sans `durableEmission` / `cognitiveWorkId` → enfant sans contexte durable → reliquat parent seul **126/48** au lieu de **156/60** pour les quatre émissions d'investigation.

**Confirmé :** trace comportementale (ALS `durable: false` sur enfant) + test produit `cognitive-path-delegation.pg.test.ts` PASS après correctif.

---

## 3. Correctif source (`52d6db52`)

### `run-nora-cognitive-turn.ts`

- Probe C19 : `attachmentQualificationOnly: true` systématique ; flag `attachmentQualProbeRan`.
- Probe non consommé comme segment 0 quand qual probe actif.
- `qualProbeUsageCarriesIntoWork` : ne pas reporter le probe SDK live (12/4) dans le reliquat travail ; stubs `substituted-accounting` ou sans provenance conservent le comptage conductor.
- `replyUsesDurableIncorporation` après réponse segment : exclut `usage.provenance === "substituted-accounting"` (évite double compte stub vs frontière).

### `nora-adapter.ts`

- `ordinaryDelegation` exige `input.durableEmission != null`.

### Régularisation

Tentatives cycle sur `provider-emission-frontier.ts` / `cognitive-mission.ts` / `cognitive-conductor.ts` **retirées** (identiques `a8e31972`).

---

## 4. Comptabilisation P1 — probe vs investigation

| Périmètre | Input | Output | Où |
|-----------|------:|-------:|-----|
| Cinq émissions HTTP substituées (scénario référence) | **168** | **64** | Transport test : probe 12/4 + parent 40/16 + enfant 30/12 + recover 36/12 + synthèse 50/20 |
| Quatre émissions investigation durable (travail) | **156** | **60** | `cognitiveWorks.resourcesJson` |
| Probe rattachement seul | **12** | **4** | `provider_usage_observations` avec `cognitiveWorkId` null ; **non** ajouté au reliquat 156 |

**Mécanisme :** `qualProbeUsageCarriesIntoWork` retourne `false` pour probe live SDK → pas de carry conductor ; FinOps via `recordNoraProviderUsageWithHttpCorrelation` sur la génération probe (tour / préparation). Investigation : réservation + settlement frontière + incorporation unique sur le travail ouvert.

**Invariants E1 :** un incorporateur ; pas de double compte probe dans `resources` travail ; oracles **1200 / 1500 / 1700** et settlement refusé — `nora-restitution-resource-cas.pg.test.ts` (17 tests PASS).

---

## 5. Preuves exécutées (commandes exactes)

```bash
cd projects/sfia-studio-next/web
source …/sfia-workspace/.../web/.env.local
./node_modules/.bin/vitest run \
  tests/integration/cognitive-path-delegation.pg.test.ts \
  tests/integration/integrated-parallel-cognitive-qualification.pg.test.ts \
  tests/integration/nora-restitution-resource-cas.pg.test.ts \
  tests/integration/independent-cognitive-delegation.integration.test.ts \
  tests/unit/cognitive-final-reception.test.ts
# exit 0 — 35 tests passed

npx tsc -p tsconfig.continuous-integration.json --incremental false  # exit 0
npm run build                                                         # exit 0
```

**P1 nominal** (`cognitive-path-delegation.pg.test.ts`) : 1 travail, `missionId` `^msn_`, enfant contacté, récupération, holds SETTLED ≥4, probe FinOps 12 input sans `cognitiveWorkId`, travail 156/60.

**Variantes P1 déléguées :** oracles settlement / reprise / refus — suite `nora-restitution-resource-cas.pg.test.ts` ; scénarios parent-enfant échec HTTP partiel — non dupliqués (réserve R-E3-B).

**P2 :** suspension bail entre invocations — `integrated…` test existant ; chevauchement parent/enfant effectif — `independent-cognitive-delegation.integration.test.ts` (overlap prouvé). **Réserve :** perte heartbeat *pendant* chevauchement sur chemin produit complet non rejoué (mock conducteur seulement entre invocations).

**P3 :** provenance D4 publiée ; budget serré D4/D4 + reliquat (`integrated…` nouveau test 2800 chars) ; concurrent D4/D4 conservé.

**P4 :** refus production avant récupération (séquentiel) ; **batch SDK** même réponse : `lancer_mission_lecture` + `submit_cursor_contract_production` dans un seul `output[]` — refus production, journal vide.

---

## 6. Non-régressions ciblées

| Suite | Résultat |
|-------|----------|
| `cognitive-final-reception.test.ts` | **11/11 PASS** (aligné probe-only) |
| `nora-restitution-resource-cas.pg.test.ts` | **17/17 PASS** |
| `independent-cognitive-delegation.integration.test.ts` | PASS |
| `cognitive-work-attachment.pg.test.ts` | **5/7 PASS** — 2 échecs **préexistants** (`a8e31972` et `df66767c`) : contenu assistant vide sur scénarios transport live « raison technique » |

**Parcours simple :** pas de génération investigation sur probe (`attachmentQualificationOnly`) ; un contact probe + conducteur nominal (5 HTTP) vs 4 investigation — proportionnel au contrat.

---

## 7. Matrice E3.1–E3.8

| ID | Travail | Statut | Preuve | Limite |
|----|---------|--------|--------|--------|
| E3.1 | Comptabilisation intégrée | **PASS** | P1 156/60 + probe 12 FinOps | Variantes parent/enfant non exhaustives dans un seul fichier |
| E3.2 | Délégation parallèle nominale | **PASS** | `cognitive-path-delegation.pg.test.ts` | — |
| E3.3 | Propriété / bail | **PASS WITH RESERVES** | Conducteur entre invocations + overlap E2 harness | Heartbeat pendant overlap produit complet |
| E3.4 | Consultations D4/Git | **PASS WITH RESERVES** | D4 outils réels intégrés ; budget serré D4/D4 | D4/Git/Git combo edge non rejoué |
| E3.5 | Production gouvernée | **PASS** | P4 séquentiel + batch SDK refus | — |
| E3.6 | Non-régression ciblée | **PASS WITH RESERVES** | 35 tests cœur | 2 attachment PG historiques |
| E3.7 | Fake/Real | **DETERMINISTIC PROVEN** | Substitutions transport documentées | Pas REAL adoption |
| E3.8 | Publication | **PASS** | Git + pack + handoff | DEV PID inchangé, BUILD_ID à jour |

---

## 8. Matrice réserves

| Réserve | Traitement | Risque résiduel | Sortie |
|---------|------------|-----------------|--------|
| R-E3-A Probe FinOps vs rollup préparation | **Traitée** | Enfant SDK peut manquer `cognitiveWorkId` sur observation | Travail 156 fait foi |
| R-E3-B Variantes P1 exhaustives | **Partielle** | E1 couvre settlement | Ajout scénarios dédiés E4 si besoin |
| R-E3-C Attachment PG 2 tests | **Non traitée** | Préexistant | Chantier historique hors E3 |
| R-E2-1…4 | **Conservées** | inchangé | E2 accepted with reserves |

---

## 9. Matrice AC01–AC12 (libellés dossier architecture v0.3)

| AC | Statut | Preuve |
|----|--------|--------|
| AC01 Parallélisme nominal | PASS | P1 + independent overlap |
| AC02 Contexte durable enfant | PASS | 52d6db52 + P1 |
| AC03 Incorporation unique | PASS | restitution + P1 holds |
| AC04 Propriété | PASS WITH RESERVES | P2 partiel |
| AC05 Consultations mission | PASS WITH RESERVES | D4/Git partiel budget edge |
| AC06 Production gouvernée | PASS | P4 |
| AC07 Comptabilité probe | PASS | §4 |
| AC08 Reprise | PASS | restitution resume tests |
| AC09 Annulation fine | NOT RUN (E4) | — |
| AC10 Réception naturelle | **E4** | NOT RUN |
| AC11 Efficience LIVE | **E4** | NOT RUN |
| AC12 Adoption | **NON** | NOT ADOPTED |

---

## 10. ENV-01 / DEV

| | |
|--|--|
| DEV URL | http://127.0.0.1:3100 |
| PID rapporté | 71524 (inchangé) |
| **BUILD_ID** (HTML comment) | `YNapa3CQ5_ltxzi7mW1Ro` (build `df66767c`) |
| Candidat code | `df66767cf7d7ca56cc3b5dcae3bd784fad5cda9d` |
| RECETTE | 3200 **non touchée** |
| PG tests | 5433 isolé ; refus 5434 |
| Rollback E3 | `5b958761` |

---

## 11. Fake/Real

**DETERMINISTIC PROVEN** sur périmètre exercé. Substitutions : transport OpenAI, GitHub, données PG isolées. **Interdit :** READY FOR REAL, ADOPTED.

---

## 12. NOT RUN

- E4 natural / efficience LIVE
- N06 / N07–N08
- R6
- AC09 annulations fines globales
- 2 scénarios `cognitive-work-attachment.pg.test.ts` (préexistants)
- FinOps replay.id réserve historique

---

## 13. Diff utile (production)

Voir `git diff a8e31972..df66767c` — extraits inclus dans mandat Cursor ; fichiers : `run-nora-cognitive-turn.ts`, `nora-adapter.ts`, tests listés §5.

---

## 14. Instruction ChatGPT

Lire ce handoff au SHA publié sur `sfia/review-handoff`. Confronter candidat `df66767c`, suivi v0.11 (`09d15efc`), mandat finalisation 08/12/2026. Vérifier probe 12/4 vs investigation 156/60, invariants E1, réserves attachment, P2/P3 limites, DEV BUILD_ID.

---

## 15. Exit Morris

**E3 checkpoint :** prêt pour revue indépendante avec réserves gouvernées (attachment PG, P2 overlap produit, variantes P1 fichier unique). **E4 / N06 :** non autorisés. **MORRIS E4 GO PENDING.**