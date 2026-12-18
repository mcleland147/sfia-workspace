# SFIA Studio Next — Diagnostic causal performances bilans de réalisation (ATLAS-020 / ATLAS-021)

| Champ | Valeur |
| --- | --- |
| Date / fuseau | 2026-12-18, Europe/Paris (UTC+1) |
| Cycle | Audit projet — RUN — Critical — R5 / ML5 |
| Mandat | Diagnostic causal read-only ; aucune correction produit |
| Branche analysée | `fix/next-git-native-capabilities` |
| HEAD analysé (runtime) | `343bd8b60facc84e5d35e05eb527b0008c3196a9` (arbre web `ec7729c117f265bce59f58729e56476a2c70c203`) |
| Commit documentaire attendu | `19a055627169f894c1071d72fafa8422692e34ec` — **absent du graphe local** (objet non résolu) ; **pas de fast-forward appliqué** |
| Origin `fix/next-git-native-capabilities` | `343bd8b60` (aligné HEAD) |
| Origin `main` | `2f075779b77af35524445ef643998c69caa745c5` |
| merge-base(HEAD, main) | `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4` |
| Handoff livraison runtime (réf.) | `8f5c9f70895647a20dd43303e732703580e4cce1` |
| Handoff PERF-01 historique (réf.) | `270de503750fb90033c6a16d1aa7362bf646e5fd` |

---

## 1. Objectif et périmètre

Établir un diagnostic causal, mesuré autant que possible, des latences applicatives corrélées à l’accumulation des bilans canoniques Nora, et du lien avec l’absence ou le retard de l’activité progressive (ATLAS-021). Aucune modification de code produit, schéma, RECETTE runtime ou données métier.

**Périmètre respecté :** analyse statique Git, lectures RECETTE strictement read-only (SQL + harness Node isolé sur `DATABASE_URL` RECETTE), observation des runtimes DEV/RECETTE, artefacts sous `.tmp-sfia-review/` uniquement.

---

## 2. Git Truth (initial / final)

**Workspace :** `/Users/morris/Projects/sfia-wt-next-git-native-capabilities`
**Remote :** `origin` → `https://github.com/mcleland147/sfia-workspace.git`
**Branche :** `fix/next-git-native-capabilities`
**HEAD :** `343bd8b60facc84e5d35e05eb527b0008c3196a9`
**État final :** uniquement répertoires non suivis `?? .tmp-sfia-review/` et `?? projects/sfia-studio-next/web/.tmp-sfia-review/` ; **aucun fichier versionné modifié**.

---

## 3. Sources lues (canoniques)

| Domaine | Fichiers |
| --- | --- |
| SFIA v2.6 | `method/sfia-fast-track/core/sfia-cycle-routing-guide.md` (routage Studio Next §4.3.0b) ; `prompts/templates/sfia-cycle-execution-template.md` ; `method/sfia-fast-track/checklists/sfia-validation-checklist.md` |
| Gouvernance | `projects/sfia-studio-next/governance/SEF.md` ; `governance/roadmap.md` ; décisions 2026-12-05 / 12 / 16 citées au mandat |
| Qualification | `validation-qualite/qualification-integree/dossier-qualification-integree.md` ; `campagne-atlas/README.md` |
| Bilan | `construction/chantiers-actifs/fiabilisation-realisation-gouvernee/dossier-architecture-bilan-realisation.md` (§9.4 performance) ; `registre-anomalies-simplification-realisation.md` (PERF-01) ; `suivi-travaux-bilan-realisation.md` |
| Code investigué | `realization-bilan.ts` ; `realization-continuity-context.ts` ; `derived-consultation.ts` ; `conversation/service.ts` ; `project-context.ts` ; `request-resolution-cache.ts` ; `studio-qualification.ts` ; `activity-projection.ts` ; `activity-client.ts` ; routes `api/projects/[projectId]/route.ts` ; `api/preparations/.../messages/route.ts` |
| PERF-01 | commit `53f6b44bb0dbb36623143e549ca088a249ba0c0c` (séparation projection bilan / réponse Nora) |

---

## 4. ENV-01 — Runtimes vérifiés

| Env | URL | PID | BUILD_ID (HTML) | Code tree |
| --- | --- | --- | --- | --- |
| DEV | `http://127.0.0.1:3100` | 23245 | `p02xhHCMyjcqb5ufyTveg` | attendu `343bd8b60` / candidat Cycle E |
| RECETTE | `http://127.0.0.1:3200` | 33204 | `O3TNWOhvwAjpvpjtNyILW` | worktree `sfia-wt-recette-343bd8b60` |

**RECETTE DB :** PostgreSQL docker `sfia-next-recette-pg`, base `sfia_next_recette_ml4` (lectures seules via `docker exec psql`, port hôte 5434 selon historique). **Aucune mutation, redémarrage ni message Nora LIVE.**

---

## 5. D1 — Cartographie AS-IS du bilan canonique

### A1 — Création / persistance

- Admission tour → `writeRealizationBilan` → ligne `realization_qualifications` (`nora_analysis_markdown` format `nora-realization-bilan/v1`).
- Effet conversationnel : `resultJson.realizationBilan` + projection `storedBilanEffect` / `bilanEffect` (depuis PERF-01, `53f6b44`).

### A2 — Lectures directes (explicites Pilote)

- API `GET .../bilan` (`runWithRequestResolutionCache` + `readRealizationBilan`).
- Outils Nora `read_realization_bilan` → `readRealizationBilanPage`.

### A3 — Lectures indirectes (sans demande explicite de lecture du bilan)

| Déclencheur | Mécanisme | Charge bilan typique |
| --- | --- | --- |
| Ouverture projet | `getOwnedProjectContext` → `listMessages` + `listTurnProjections` | Restrictions dérivées sur **chaque tour** |
| GET `/api/preparations/.../messages` | `listMessages` | Idem |
| POST message Nora | `postUserMessageAndNora` → **`listMessages` avant conducteur** (+ `resolveRealizationContinuityContext` si pièce jointe dossier) | **Bloquant T3** |
| POST message (fin) | Route messages → **`listMessages` encore** | Double passage |
| Continuité réalisation | `resolveRealizationContinuityContext` → **`canonicalBilanAvailability` → `readRealizationBilan` complet** | Empreintes seulement mais chemin complet |
| Projections tours | `listTurnProjections` → `dependentSelectionRestricted` par `resultJson` | `recordedBilanRestricted` → `isCanonicalBilanRestricted` → `readRealizationBilan` |
| Masquage fil | `withheldAssistantMessageIds` | Tous les tours : consultations + `recordedBilanRestricted` |
| Analyse réalisation | `realization-analysis` → `resolveRealizationContinuityContext` | Selon parcours qualification |

### A4 — Chaîne coûteuse `readRealizationBilan` (avec bilan présent)

1. `SELECT *` sur `realization_qualifications` (ligne JSON complète).
2. `resolveStudioRestitutionAccess` (plan/result JSON, handoff, `studioRepositoryGate` → peut appeler **`listCurrentInstallationFullNames`** / GitHub).
3. `derivedSourcesRestricted` : pour chaque source `CONSULTED`/`PARTIAL`, `sourceRefRestricted` (récursion bilans liés, contrats, D8, Git, documents, décisions, trajectoires…).

**Sans bilan canonique :** même `SELECT` ; si marqueur absent → `BILAN_ABSENT` **après** lecture/interprétation ligne (coût DB, pas de traversée sources).

### Graphe inverse (amplificateurs)

```
GET /api/projects/:id  [runWithRequestResolutionCache]
  └─ getOwnedProjectContext
       ├─ listMessages → withheldDerivedStatements + withheldAssistantMessageIds
       └─ listTurnProjections → dependentSelectionRestricted (× N tours)

POST /api/preparations/:id/messages  [PAS de cache requête]
  └─ postUserMessageAndNora
       ├─ reserveTurnCommand
       ├─ listMessages  ← avant conducteur (ATLAS-021)
       ├─ run Nora / conductor
       └─ (route) listMessages  ← après réponse
```

---

## 6. D2 — Différentiel sans bilan / avec bilan (mesures)

### Volumétrie RECETTE (2026-12-18, lecture SQL)

| Projet | `project_id` | Tours | Messages | Bilans canoniques | Octets bilans | Événements activité |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| **Atlas** | `proj_c1cb3e41-24d3-4991-8418-2a6942d0863f` | 83 | 168 | 4 | 58 420 | 1 798 |
| **Procura** | `proj_5b3c6334-f42a-44cd-b157-17e50ca04256` | 57 | 115 | 5 | 35 956 | 383 |
| **Intervenio** (C0) | `proj_5144a000-c54d-4d8d-bca0-0ee80178c1b0` | 15 | 31 | 0 | 0 | — |
| **CampusNova** (C0) | `proj_b8fc5a55-c49c-4df7-bd3c-2beef7059f86` | 26 | 52 | 0 | 0 | — |

Tours avec effet bilan matérialisé dans `result_json` (regex `attemptId` efx_) : Atlas **6**, Procura **6**.

### Harness `bench-project-context.mts` (3 échantillons, médiane ms, RECETTE DB, pilote Morris)

**Avec `runWithRequestResolutionCache` (comme GET projet) :**

| Projet | Bilans | `getOwnedProjectContext` | `listMessages` | `listTurnProjections` | Cache loads/reuses (dernier échantillon) |
| --- | ---: | ---: | ---: | ---: | --- |
| Intervenio C0 | 0 | **151** | 47 | 28 | 0 / 0 |
| CampusNova C0 | 0 | **212** | 63 | 34 | 0 / 0 |
| Procura | 5 | **1117** | 988 | 1025 | 16 / 80 |
| Atlas | 4 | **1188** | 1227 | 1076 | 13 / 74 |

**Sans cache (comme chemin interne `postUserMessageAndNora` → `listMessages`) — `bench-list-messages-no-cache.mts` :**

| Projet | `listMessages` médiane (ms) | Échantillons bruts (ms) |
| --- | ---: | --- |
| **Atlas** | **60 064** | 59 669 ; 60 064 ; 64 484 |

**Interprétation :** le cache AsyncLocalStorage sur une **seule** requête HTTP réduit Atlas ~**50×** sur `listMessages` ; hors cache, le coût des **répétitions** de `readRealizationBilan` / résolutions GitHub domine. La corrélation **tours × bilans** est forte : C0 ~150–210 ms ouverture complète ; Atlas/Procura ~1,1 s avec cache.

**Facteurs concurrents non isolés :** Atlas a plus de tours (83 vs 57) **et** plus d’historique d’activité ; CampusNova (26 tours, 0 bilan) reste ~200 ms → l’effet **bilan + restrictions** domine au-delà du seul volume de tours.

---

## 7. D3 — PERF-01 (historique vs Atlas)

| Aspect | PERF-01 (`53f6b44`, handoff `270de503`) | État `343bd8b60` |
| --- | --- | --- |
| Intention | Séparer bilan terminal de la réponse Nora ; corriger projection ; tests associés | Conservé |
| Cache requête | Non introduit dans PERF-01 lui-même | **`runWithRequestResolutionCache`** sur GET projet et GET bilan |
| Chemins couverts | UX projection, `turn-projection`, partie `service.ts` replay | **Non couvert :** POST messages, `listTurnProjections` hors wrapper, continuité hors GET projet |
| Mesures | Revue déclare cache + suppression répétition **sans mesure réelle** | **Mesurées ici** sur RECETTE |
| Régression | Non prouvée comme régression Git | **Insuffisance de couverture** : nouveaux parcours bilans + volume Atlas exposent le coût |

§9.4 dossier architecture bilan : répétition contrôles D8 prévue ; objectif 2 s indicatif — **non SLA** ; pas de cache persistant de droits.

---

## 8. D4 — Diagnostic ATLAS-020 (latence navigation / ouverture)

| ID | Constat | Localisation | Déclenchement | Preuve | Confiance |
| --- | --- | --- | --- | --- | --- |
| **ATLAS-020-C1** | **`listTurnProjections` : O(N tours) × `dependentSelectionRestricted`** → jusqu’à **`readRealizationBilan` complet** par tour portant un effet bilan | `service.ts` ~760–783 ; `derived-consultation.ts` | Chaque ouverture projet | Mesure : ~1076 ms Atlas vs ~34 ms CampusNova (projections seules) | **Élevée** |
| **ATLAS-020-C2** | **`listMessages` : `withheldAssistantMessageIds` parcourt tous les tours** + `recordedBilanRestricted` | `service.ts` ~571–572 ; `derived-consultation.ts` ~244–272 | Ouverture projet, GET/POST messages | Atlas `listMessages` ~1227 ms (avec cache) | **Élevée** |
| **ATLAS-020-C3** | **`canonicalBilanAvailability` appelle `readRealizationBilan` pour 3 champs** | `realization-continuity-context.ts` ~432–450 | `resolveRealizationContinuityContext` (continuité, dossier, certains tours) | STATIC + chaîne code | **Moyenne** (fréquence moindre que C1/C2 sauf parcours dossier) |
| **ATLAS-020-C4** | **`derivedSourcesRestricted` : coût ∝ sources CONSULTED/PARTIAL + récursion bilans + Git** | `realization-bilan.ts` ~733–827 | Chaque `readRealizationBilan` non restreint tôt | STATIC ; tailles bilans Atlas/Procura | **Élevée** |
| **ATLAS-020-C5** | **Résolutions GitHub installations** via `studioRepositoryGate` / refs `git-*` | `studio-qualification.ts` ; `authorization-service.ts` `listCurrentInstallationFullNames` | Bilans riches en sources Git ; **sans cache requête → répétition massive** | Écart 60 s vs 1,2 s sur `listMessages` sans/avec cache | **Élevée** |
| **ATLAS-020-C6** | **Cache `request-resolution-cache` limité** : seulement routes qui appellent `runWithRequestResolutionCache` | `request-resolution-cache.ts` ; routes API | POST messages et nombreux appels internes **hors ALS** | STATIC + bench no-cache | **Élevée** |
| **ATLAS-020-C7** | Croissance **historique conversation** (N tours) multiplie C1/C2 même si nombre de bilans stable | `project-context.ts` | Projets matures Atlas/Procura | SQL + mesures C0 vs C1 | **Moyenne** (facteur conjoint) |

**Cause temporelle dominante établie (ATLAS-020) :** chaîne **restrictions dérivées / lecture canonique du bilan** exécutée **à répétition** sur les projections conversationnelles à l’ouverture, avec **amplification majeure** lorsque le cache par requête est absent.

---

## 9. D5 — Diagnostic ATLAS-021 (activité progressive)

### Chronologie T0–T10 (modèle)

| Étape | Comportement observé (code + mesures) |
| --- | --- |
| T0–T1 | Client envoie POST ; démarre `followTurnActivity` (poll 800 ms) |
| T2 | `reserveTurnCommand` crée le tour (by-key peut résoudre `turnCommandId`) |
| **T3** | **`listMessages` + éventuellement double `resolveRealizationContinuityContext`** **avant** conducteur (`service.ts` ~1860–1878) |
| T4 | Entrée conducteur Nora |
| T5–T6 | `appendActivityEvent` → `nora_activity_events` (transaction par événement) |
| T7–T9 | GET activité (`listActivityEvents`) — **lecture seule, non bloquée par bilan** |
| T10 | Restitution finale message |

### Retard observé / mesuré

- **Lien causal avec bilans : établi partiellement mais fort pour le goulot pré-conducteur.**
- Sur Atlas, **`listMessages` sans cache ≈ 60 s** (médiane, 3 runs) — **compatible** avec un délai utilisateur **~70 s** avant toute activité cognitive réelle, **sans** imputer ce délai au fournisseur cognitif.
- Avec cache (non appliqué au POST interne), le même appel ~**1,2 s** — insuffisant seul pour 70 s sauf si enchaînement **double** `listMessages` + continuité + autre charge (cognition, réseau) — **les observations Morris restent des indices** pour la partie > few seconds post-conducteur.

### Causes non liées aux bilans (résiduel ATLAS-021)

- Durée cognitive Nora **acceptée** par Morris ; non traitée comme anomalie applicative.
- Polling client 800 ms + résolution tour 4 s timeout : peut ajouter jusqu’à ~1 s perception **après** persistance événement.
- Pas de preuve que `listActivityEvents` soit saturé sur Atlas (1798 événements totaux projet — par tour à vérifier au cas par cas).

**Verdict ATLAS-021 :** **cause partiellement établie** — **blocage majeur pré-conducteur** dû aux mêmes lectures bilans/restrictions que ATLAS-020 sur le chemin POST ; **activité non affichée pendant travail long** peut aussi être **cognitivement normale** si peu d’événements persistés avant la fin (à corréler tour par tour — **non fait** sur données LIVE ce cycle).

---

## 10. D6 — Options de correction (sans décision Morris)

| Option | Cause visée | Principe | Gain attendu | Blast radius | Risques |
| --- | --- | --- | --- | --- | --- |
| **O1** | C6, ATLAS-021 | Envelopper **`postUserMessageAndNora`** (et/ou route POST messages) dans **`runWithRequestResolutionCache`** | Réduction drastique répétitions (preuve ~50× sur `listMessages`) | Faible | Doit préserver fail-closed ; pas de cache inter-requêtes |
| **O2** | C1, C2 | **Mémoïsation par requête** des verdicts `dependentSelectionRestricted` / `readRealizationBilan` par `attemptId` (déjà partiellement via clés cache si ALS actif) | Baisser O(N) redondant | Moyen | Invalidation = fin de requête seulement |
| **O3** | C3 | **`canonicalBilanAvailability` léger** : lecture SQL ciblée empreintes + chemin restreint **sans** parser tout le bilan ni `derivedSourcesRestricted` si métadonnées suffisent | Moins de JSON + moins de sources | Moyen | **Ne pas affaiblir** contrôles avant exposition contenu |
| **O4** | C4 | Index / projection matérialisée **non décision** — d’abord prouver requête dominante (EXPLAIN sur RECETTE clone) | Variable | Data | Hors mandat sans preuve |
| **O5** | C1 | Ne pas appeler **`listMessages` complet** avant conducteur ; contexte récent déjà partiellement optimisé (`selectRecentMessagesForContext`) — **retirer ou différer** le passage pré-conducteur | Supprime T3 multi-seconde | **Élevé fonctionnel** | Vérifier masquage dérivé / redaction sur contexte Nora |
| **O6** | C5 | Mutualiser **`listCurrentInstallationFullNames`** sur la durée du tour (déjà inflight map process-level partielle) + garantir une seule résolution par requête | Moins d’appels GitHub | Faible | Échec provider ≠ retrait droits |

**Recommandation de simplicité :** combiner **O1 + O2 explicite** dans un macro-lot unique avant optimisations structurelles (O3).

---

## 11. D7 — Macro-lot correctif proposé (ML5 suite)

**Périmètre indicatif « Bilan — performance conversationnelle »**

1. **Indispensable :** cache de résolution sur **tous** les chemins conversationnels COMMAND (POST message, recovery) ; suppression **double** `listMessages` POST si possible (réutiliser résultat).
2. **Indispensable :** audit N+1 `listTurnProjections` / `withheldAssistantMessageIds` — verdict unique par `attemptId` et par tour bilan par requête.
3. **Indispensable :** projection disponibilité bilan (empreintes) sans `readRealizationBilan` complet lorsque le consommateur n’affiche pas le texte.
4. **Non bloquant :** instrumentation `Server-Timing` sur POST messages (comme GET projet).
5. **Hors lot :** cache persistant droits, réduction budgets cognitifs, refonte activité TRA-01.

---

## 12. D8 — Requalification proposée

Scénarios avant/après sur RECETTE clone ou DEV :

| Id | Scénario | Métriques |
| --- | --- | --- |
| RQ-1 | Intervenio C0 ouverture projet | p50/p95 `getOwnedProjectContext` |
| RQ-2 | Atlas / Procura avec bilans | idem + `listMessages` / `listTurnProjections` séparés |
| RQ-3 | POST message Atlas (tour simple, sans LIVE long) | T2→T4 serveur, `listMessages` pré-conducteur |
| RQ-4 | POST avec pièce dossier / bilan | présence continuité + cache loads/reuses |
| RQ-5 | Activité progressive | T2→T8 sur tour instrumenté (mock fournisseur optionnel) |
| RQ-6 | Sécurité | bilan restreint, source révoquée, non-régression masquage |

Seuils : **à arbitrer Morris** après baseline chiffrée (objectif indicatif dossier §9.4 : lecture nominale ~2 s **non SLA**).

---

## 13. Scripts de mesure (reproductibilité)

Copies sous `.tmp-sfia-review/performance-diagnostic/` :

- `bench-project-context.mts` — avec `runWithRequestResolutionCache`
- `bench-list-messages-no-cache.mts` — simule POST interne

Exécution (RECETTE `DATABASE_URL`, depuis `projects/sfia-studio-next/web`) :

```bash
export BENCH_PILOT_ID='pilot_…'
export BENCH_PROJECT_ID='proj_…'
./node_modules/.bin/tsx .tmp-sfia-review/performance-diagnostic/bench-project-context.mts
./node_modules/.bin/tsx .tmp-sfia-review/performance-diagnostic/bench-list-messages-no-cache.mts
```

---

## 14. Fake / Real qualification

| Frontière | Niveau |
| --- | --- |
| Chemins code bilans / restrictions | **STATIC CODE OBSERVED** |
| Volumétrie RECETTE | **RUNTIME MEASURED** (SQL read-only) |
| Benchmarks Node RECETTE DB | **RUNTIME MEASURED** |
| Observations Morris (1m32 / 3m24 / 70 s activité) | **HISTORICAL LIVE OBSERVED** (indices, non re-jouées ce cycle) |
| END-TO-END LIVE Nora | **NOT RUN** (mandat) |

---

## 15. Validations cycle

- [x] Git produit non modifié (hors untracked `.tmp-sfia-review`)
- [x] RECETTE non mutée, non redémarrée
- [x] DEV/RECETTE identités BUILD vérifiées
- [x] Mesures reproductibles documentées + limites (commit documentaire absent local)
- [x] Distinction cognition vs applicatif explicitée

---

## 16. Verdict Cursor

**CAUSAL DIAGNOSTIC COMPLETE — READY FOR MORRIS ARBITRATION**

| Anomalie | Reproduction | Cause | Preuve |
| --- | --- | --- | --- |
| **ATLAS-020** | Partielle (bench RECETTE, pas navigateur) | **Partiellement établie** (dominante : restrictions + `readRealizationBilan` répété à l’ouverture) | Mesures + cartographie |
| **ATLAS-021** | Partielle | **Partiellement établie** (goulot pré-conducteur `listMessages` sans cache ; reste cognition / événements) | ~60 s `listMessages` Atlas sans cache |

**Réserves :** pas de trace serveur corrélée tour par tour Atlas LIVE ; commit `19a055627` non disponible localement ; mot de passe DB non reproduit dans ce document.

**Décisions Morris attendues :** valider macro-lot O1–O3 ; seuils RQ ; mandat correctif produit distinct.

---

## 17. Instruction ChatGPT (rappel mandat)

Consulter après publication ce fichier sur `sfia/review-handoff` : `sfia-review-handoff/latest-chatgpt-review.md` — vérifier SHA distant, cohérence HEAD `343bd8b60`, mesures et verdicts ci-dessus.