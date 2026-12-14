# TRA-01 — Cartographie observabilité et FinOps (AS-IS)

| Champ | Valeur |
| --- | --- |
| Cycle | 1 — Cadrage |
| Typologie | DOC — investigation read-only |
| Date | 2026-12-14 (Europe/Paris) |
| Baseline Git analysée | `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d` (`origin/main`, post PR #707 + #708) |
| Arbre web de référence (intégration fiabilisation) | `4ab502da047d2de160f64f8673f2baa2f43a244e` |
| Merge technique fiabilisation | `eef3c09209eb7c0b9e3ce368d3fa350cb41b5276` |
| Worktree d'analyse | `fix/next-product-reliability` @ `03701003966fcb06e434659c5bd7ca68999112de` (code `projects/sfia-studio-next/` ≡ baseline sauf `governance/roadmap.md` hors périmètre runtime) |
| Niveau de preuve dominant | SOURCE CODE OBSERVED — CONFIGURATION DOCUMENTED — pas de LIVE / REAL / runtime dans ce cycle |
| Verdict investigation | **TRA-01 AS-IS INVESTIGATION COMPLETE — READY FOR CARTOGRAPHY REVIEW** (réserves : configuration effective lane non observée ; preuves historiques Morris citées en HISTORICAL EVIDENCE, non re-jouées) |

---

## A. Synthèse exécutive

SFIA Studio Next intègre déjà **trois familles complémentaires** d'observation, sans middleware FinOps dédié :

1. **Activité fonctionnelle Nora** — événements durables `nora_activity_events` (phases, nature ANNOUNCED/OBSERVED/COMPLETED/UNCERTAIN) projetés vers l'UI « Activité LIVE ».
2. **Comptabilité fournisseur** — table append-only `provider_usage_observations` alimentée par `recordProviderUsageObservation` avec idempotence `finops-obs-v2`, tarifs catalogués, et distinctions corrélation vs facturable (`HTTP_ATTEMPT_CORRELATION_ONLY`).
3. **Diagnostic technique** — logs structurés `SFIA_OBS` (rétention fichier **14 jours** par lane) + tracing Agents SDK local (`provider.agents_trace.local`) sans export distant prouvé.

**Frontières facturables OpenAI observées dans le code** (hors conversation Nora standard via Agents SDK) : dictée Realtime (`audio.composer_dictation`), embeddings `text-embedding-3-small`, recherche WEB isolée (`public_web.isolated_search`), vision ponctuelle (`vision.punctual`), jugements bornés (`bounded_judgment.*`), et le flux Nora principal (`nora.generate_reply`). **GitHub** et **Cursor SDK** n'écrivent pas dans `provider_usage_observations` ; Cursor expose des observations de tentative en JSON de réalisation.

**Angles morts majeurs** : modèle réellement appliqué par le fournisseur souvent **non attesté** (`MODEL_APPLIED_UNVERIFIED`) ; chaîne d'allocation cognitive (B2) partiellement visible via `allocationTrace` injecté dans le contexte Nora mais **non persistée** comme événement structuré ; capitalisation D4 (B1) observable surtout via **intents `d4.record_knowledge`** et tables D4, pas via une trace d'intention refusée ; coûts recherche WEB et dictée en **estimation partielle** ; consommations Cursor **non exposées** par le SDK.

**Principe Morris respecté dans l'existant** : pas de crédit/plafond dollar en produit ; budgets techniques et admissions (`admitModelEffort`, émission frontier) protègent sans bloquer la télémétrie.

---

## B. Méthode d'investigation et couverture

### B.1 Étapes exécutées (SEF §5)

| Étape | Action | Preuve |
| --- | --- | --- |
| 1 | Inventaire `web/src/` : **474 fichiers** à la baseline (confirmé `find … \| wc -l`) | DETERMINISTIC PROVEN |
| 2 | Inventaire **95 routes** `app/api/**/route.ts` | SOURCE CODE OBSERVED |
| 3 | **13 domaines** sous `web/src/domains/` (229 fichiers domaine) | SOURCE CODE OBSERVED |
| 4 | Chaînage capacité → frontière → observation depuis points d'entrée API, `service.ts`, `nora-adapter.ts`, `run-nora-cognitive-turn.ts` | SOURCE CODE OBSERVED |
| 5 | Vérification inverse depuis `recordProviderUsageObservation`, `emitObs`, `appendActivityEvent` | SOURCE CODE OBSERVED |
| 6 | Confrontation contrats `contrat-observabilite-transverse.md`, allocation/FinOps, décisions gouvernance listées au mandat | CONFIGURATION DOCUMENTED |

### B.2 Non exécuté (mandat)

- Aucun build, serveur, appel fournisseur, migration, requête DB live.
- Configuration effective RECETTE/DEV (clés, flags runtime) : **NON OBSERVÉ** sauf lecture de constantes/env names dans le code.

### B.3 Couverture par type de fichier

| Groupe | Traitement |
| --- | --- |
| `domains/conversation/**` | Analysé en profondeur (cognition, frontier, dictée, WEB, usage) |
| `domains/finops/**` | Analysé intégralement |
| `domains/knowledge/**`, `proofs/**`, `execution/**`, `integrations/**`, `pilotage/**`, `documents/**`, `identity/**`, `preparation/**`, `decisions/**` | Analysé par parcours et dépendances |
| `components/figma/**` | Analysé pour restitution observabilité (Activité, FinOps, Dictée, Réalisation) |
| `components/**` (hors figma critique) | Analysé par index et grep ciblé |
| Assets statiques, styles purs, shims ELK | Exclus (sans frontière observable) |
| `web/tests/**` | Lu comme preuve de contrat attendu, **non exécuté** |
| CI workflows | Lecture ponctuelle si référencés par tests ; non exhaustif |

---

## C. Baseline Git et sources

### C.1 Git Truth (2026-12-14)

| Élément | Valeur |
| --- | --- |
| Remote | `https://github.com/mcleland147/sfia-workspace.git` |
| `origin/main` | `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d` ✓ |
| Branche locale | `fix/next-product-reliability` |
| `git status --short` | `?? .tmp-sfia-review/` uniquement |
| Diff `e5fe0de5..HEAD` sur `projects/sfia-studio-next/` | `governance/roadmap.md` seulement (documentaire) |

### C.2 Sources documentaires consultées

- Gouvernance : `SEF.md`, `roadmap.md`, `product-naming-conventions.md`, `cadrage/vision-cible/README.md`
- Décisions : `2026-12-04` conduite cognitive, `2026-12-05` exclusivité Nora, `2026-12-06` recette/autorité, `2026-12-08` délégation parallèle, `2026-12-12` restitutions
- Observabilité / FinOps : `contrat-observabilite-transverse.md`, `allocation-cognitive-recherche-web-et-finops.md` (conception + architecture), `contrat-efficience-investigations-cognitives.md`, `conducteur-cognitif-et-production-nora.md`, chantiers allocation, délégation, fiabilisation pre-N08, registre anomalies réalisation
- Méthode SFIA : routing guide, template exécution, operating model, rules, validation checklist, CKC cycle 1 (guidance)

---

## D. Cartographie fonctionnelle exhaustive (D1–D9 + transverse)

### D.1 Identité, sessions, accès

- **Better Auth** via `/api/auth/[...all]` ; sessions `sessions`, comptes OAuth `accounts`.
- **DEV** : `/api/dev/login`, `auto-session` (non production).
- **Observabilité** : pas de table d'audit auth dédiée ; erreurs classables côté HTTP/obs contractuel (OBS-01 Better Auth) — **implémentation partielle** via logs applicatifs génériques uniquement.
- **Disposition** : EXTEND pour corrélation `operation_id` auth si TRA-01 cible scénarios AUTH (contrat §4.2).

### D.2 Préparation et projets

- CRUD préparations, documents, candidats ; `create-project` avec commandes idempotentes `create_project_commands`.
- **Observabilité** : vérité transactionnelle tables D2 ; pas de flux FinOps.
- Activité préparation : miroir routes `turns/.../activity`, dictée, messages.

### D.3 Conversation et cognition Nora

- Entrée : `service.ts` (tours), `run-nora-cognitive-turn.ts` (segments), `cognitive-conductor.ts`, `nora-adapter.ts` (`generateNoraReply` / Agents SDK).
- **Travaux** : `cognitive_works` + checkpoints ; ressources cumulées dans `resources_json`.
- **Qualification** : `semantic-qualification.ts` → état investigation + intents capacités (D4/D5/D6…).
- **Politique** : `cognitive-policy.ts` + catalogue `cognitive-resources/`.
- **Frontier** : `provider-emission-frontier.ts` (admission émissions, HTTP attempts ALS, hosted search budgets).
- **Usages** : `recordNoraProviderUsageWithHttpCorrelation` après génération.

### D.4 Dictée et transcription (priorité Morris)

| Étape | Implémentation |
| --- | --- |
| UI | `ComposerDictationControl.tsx` |
| Admission | `composer-dictation-admission.ts` — clé lane OpenAI |
| Session | `composer-dictation-session.ts` |
| Transport LIVE | WebSocket `wss://api.openai.com/v1/realtime?intent=transcription` (L1276–1287) |
| Transport test | `SFIA_DICTATION_TRANSPORT=fixture` |
| Modèle déclaré | `gpt-live-transcribe` (`composer-dictation-types.ts`) |
| FinOps | `recordDictationFinops` → `audio.composer_dictation`, coût **$0.017/min** sur PCM 24 kHz, `costCoverage: PARTIAL`, limites `TARIFF_GPT_LIVE_TRANSCRIBE_ESTIMATED` |
| Audio durable | `NO_DURABLE_AUDIO` — pas de persistance audio long terme par défaut |

**Constat** : service **hors Agents SDK** ; consommation **durée audio estimée**, pas tokens ; corrélation projet/préparation via paramètres d'appel FinOps.

### D.5 Documents et contenus

- Import, révisions `document_revisions`, PDF (`pdf-extract-server.ts`, viewer token).
- Vision externe : `document-vision-punctual.ts` → `vision.punctual` en observations.
- Parsing local vs appels OpenAI : vision et certaines consolidations cognitives uniquement.

### D.6 Embeddings et recherche interne

- Modèle : `text-embedding-3-small` (`derived-embedding-index.ts`).
- Backend : PG `derived_embedding_chunks` ou fichier `.sfia-derived/embedding-index/` (`SFIA_DERIVED_EMBEDDING_BACKEND`).
- Ops FinOps : `embeddings.derived_query`, `derived_index_rebuild`, `derived_index_upsert` — `costCoverage: PARTIAL`.
- Recherche : `hybrid-knowledge-search.ts` ; skip embed si `queryVector` fourni.

### D.7 Recherche WEB

- **Hosted search sur agent Nora** : détaché (`nora-adapter.ts` ~L1647).
- **LIVE isolé** : `public-web-search-frontier.ts` — `responses.create` + tool `web_search`, modèle `SFIA_WEB_SEARCH_MODEL` (défaut `gpt-6.1-terra`), `search_context_size: low`.
- FinOps : `public_web.isolated_search` + limite `WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF` → tarif tokens PARTIAL.
- Scraping / fetch : modules `public-web-*` (coût infra, pas ledger fournisseur).

### D.8 Délégation et spécialistes

- `cognitive-delegation.ts` — tool `consulter_specialiste_lecture`, agent enfant frais, admission `admitSpecialistResource`, émission sous `runWithProviderEmissionStoreAsync`.
- **Parallélisme** : missions spécialistes séquentielles dans le Runner parent ; **ne pas confondre** avec multi-runners cognitifs parallèles au sens chantier délégation parallèle (non entièrement exposé comme métrique distincte).
- Usages spécialiste : agrégés dans segment parent via frontier ; attribution segment via `segmentIndex` / `cognitiveWorkId`.

### D.9 Connaissances D4 (B1)

- Écriture durable : `knowledge/service.ts` (`capitalizeAcquis`, sujets, synthèses).
- **Chemin Nora** : qualification → intents `d4.record_knowledge` (`semantic-qualification.ts`, `qualified-effect-conduction.ts`) → conduction effets (`service.ts` SEM-02).
- **Traces** : `knowledge_subject_events`, acquis/open points ; **pas** de journal d'intent refusé exposé Pilote.
- **Lectures observables** : outils `d4-read-tools.ts` (budgets `D4_TOOL_BUDGET_EXHAUSTED`, chars) ; activité Nora sur consultations.

### D.10 Trajectoire / décisions D5–D6

- Tables `trajectory_*`, `human_decisions`, `project_cycles`, pilotage (`pilotage/`).
- Traces ≠ décisions (contrat OBS-02) — code respecte séparation ; restitution Journal via `journal.ts` / editorial.

### D.11 Réalisation D7 (Cursor SDK)

- Contrats `technical_contracts`, tentatives, dispatch `cursor-sdk-adapter.ts`.
- Observations : `attempt-observation.ts` (max 40), fusion dans `cursor-attempt-service.ts`.
- **Pas de tokens/modèles Cursor** dans FinOps ; rapport `sfia.cursor.sdk-report/v1`.

### D.12 Preuves D8

- `proofs/realization-bilan.ts`, qualification, pièces — appels cognitifs via `bounded-judgment` / Nora selon chemins.

### D.13 GitHub D9

- `real-github-provider.ts` / scripted ; OAuth routes ; effets `effect_attempts`, `observed_git_facts`.
- **FinOps** : aucune observation ; latence/erreurs via logs HTTP si instrumentés.

### D.14 Transverse

- API 95 routes ; PostgreSQL (schéma ~50 tables métier/observabilité) ; collecteur admin FinOps isolé (`SFIA_ADMIN_COLLECTOR_DATABASE_URL`).

---

## E. Cartographie des composants et services

```
Pilote UI (figma/*)
  → API routes (app/api)
    → domains/* services
      → db/schema (PostgreSQL)
      → Frontières: OpenAI (SDK, Realtime, Embeddings, Responses+web_search)
                    GitHub REST
                    Cursor SDK (@cursor/sdk)
      → Observations: nora_activity_events | provider_usage_observations | SFIA_OBS jsonl
                    | cognitive_work_checkpoints | realization attempt JSON
```

| Domaine | Fichiers clés | Rôle observabilité |
| --- | --- | --- |
| `conversation` | `service`, `run-nora-cognitive-turn`, `nora-adapter`, `provider-emission-frontier`, `usage-accounting`, `activity-projection`, dictée, WEB | Cœur producteur |
| `finops` | `usage-read-service`, `usage-projection`, `finops-reconciliation`, admin collector | Lecture + rapprochement |
| `knowledge` | `service`, `journal`, embeddings | D4 + embed |
| `execution` | `cursor-*`, `attempt-observation` | D7 |
| `integrations` | `github-provider`, publication | D9 |
| `lib` | `observability`, `agents-sdk-tracing`, `instrumentation-node` | Télémétrie technique |

---

## F. Inventaire des opérations internes et externes

### F.1 Producteurs `provider_usage_observations`

| Opération (`operation`) | Fichier | Granularité typique |
| --- | --- | --- |
| `nora.generate_reply` | `nora-adapter.ts` via `usage-accounting` | GENERATION_AGGREGATE / REQUEST |
| `public_web.isolated_search` | `public-web-search-frontier.ts` | REQUEST |
| `audio.composer_dictation` | `composer-dictation-session.ts` | SESSION |
| `embeddings.derived_*` | `derived-embedding-service.ts` | REQUEST |
| `vision.punctual` | `document-vision-punctual.ts` | REQUEST |
| `bounded_judgment.*` | `bounded-judgment.ts` | REQUEST |

**Compagnons corrélation** : lignes avec `HTTP_ATTEMPT_CORRELATION_ONLY` — **exclues** des totaux billables (`usage-projection.ts` L31–58).

### F.2 Producteurs activité Nora

`appendActivityEvent` appelé depuis `service.ts`, `nora-adapter.ts`, `cognitive-conductor.ts`, `nora-contract-bridge.ts`, routes preparation messages, etc.

### F.3 Collecte admin (hors observations)

`provider-admin-usage-collector.ts` → snapshots `provider_admin_usage_snapshots` pour rapprochement pilote (`usage-read-service.ts`).

---

## G. Inventaire SDK, clients et transports

| Client | Transport | Observabilité native |
| --- | --- | --- |
| `@openai/agents` | HTTPS + streaming | Usage tokens via réponses ; tracing local |
| OpenAI Realtime | WebSocket | Dictée — durée PCM estimée |
| OpenAI Embeddings | HTTPS | Tokens dans réponse |
| OpenAI Responses (WEB) | HTTPS | Tokens + `WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF` |
| `@cursor/sdk` | process/stream | Rapport structuré, observations attempt |
| GitHub REST | HTTPS | Rate limits gérés provider ; pas de ledger |
| PostgreSQL | TCP | Métriques hors app sauf erreurs loguées |
| Better Auth | HTTP/cookies | Hooks/logs selon config |

**Frontier guard** : `createFrontierBoundOpenAIClient` + `assertOpenAiKeyForLane` — toute émission LIVE doit passer par frontier pour admission et corrélation HTTP attempts.

---

## H. Cartographie événements, logs et traces

### H.1 `SFIA_OBS` (`lib/observability.ts`)

- `OBS_RETENTION_DAYS = 14` (fichiers lane `events-YYYY-MM-DD.jsonl`).
- Enveloppe : `event_name`, `component`, `lane`, `source_sha`, `build_id`, `operation_id`, `generation_id`, `attempt_id`, `usage`, meta allowlist.
- **Stdout** : ligne préfixée `SFIA_OBS`.
- **Purge** : `purgeObsOlderThan`.
- **Lecture** : `queryObsByOperationId` (diagnostic local).

**Périmètre exact 14 jours** : fichiers OBS lane uniquement — **pas** les tables PostgreSQL métier/FinOps.

### H.2 Agents SDK tracing (`agents-sdk-tracing.ts`)

- `SFIA_AGENTS_TRACING_MODE`: `off` | `local`.
- Événement : `provider.agents_trace.local` via `emitObs`.
- Export distant bloqué (denylist `api.openai.com/v1/traces`).
- Corrélation ALS : `runWithAgentsTracingCorrelation`.

### H.3 Instrumentation Next

- `instrumentation.ts` / `instrumentation-node.ts` — effets mode `SFIA_EFFECTIVE_MODE` pour cursor/github.

### H.4 Écarts vs contrat OBS

| Contrat | État code |
| --- | --- |
| OTel Next.js full | PARTIEL / non prouvé comme solution de consultation unique |
| Catalogue AUTH/D2/D5… | Couverture inégale — D3/D4/FinOps les plus matures |
| operation_id partout | Présent OBS ; pas universalisé en DB métier |

---

## I. Cartographie consommations et coûts

### I.1 Unités par famille

| Famille | Unité native | Estimation Studio |
| --- | --- | --- |
| Nora génération | tokens (in/out/cache/reasoning) | `estimateCostUsd` + catalogue `TARIFF_CATALOG_VERSION` |
| Dictée | secondes audio PCM | $/min fixe estimé |
| Embeddings | tokens embedding | PARTIAL tariff |
| WEB search | tokens + frais search | PARTIAL (`WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF`) |
| Vision | tokens image/text | selon réponse |
| GitHub | requêtes API | UNKNOWN côté Studio |
| Cursor | inconnu | UNKNOWN (non attribuer) |

### I.2 Champs observation (`provider_usage_observations`)

`modelRequested`, `modelApplied`, `effortRequested`, `effortApplied`, token breakdown, `estimatedCostUsd`, `costCoverage` (KNOWN/PARTIAL/UNKNOWN), `limitsJson`, idempotency, attribution `ownerPilotId`, `preparationId`, `projectId`, `conversationId`, `turnId`, `cognitiveWorkId`, `segmentIndex`, `generationId`.

### I.3 Risques double comptage

- Additionner lignes `HTTP_ATTEMPT_CORRELATION_ONLY` + ligne GENERATION.
- Compter probes non consommés puis segment principal sans `attributeConsumedProbeUsage`.
- Admin snapshots vs observations (périodes/granularités différentes) — `finops-reconciliation.ts` encadre comparabilité.

---

## J. Cartographie persistances et rétentions

| Stockage | Contenu | Rétention |
| --- | --- | --- |
| `nora_activity_events` | Activité tour | Durable (pas de purge code observée dans investigation) |
| `cognitive_works` / checkpoints | État investigation + ressources | Durable |
| `provider_usage_observations` | Ledger usage | Durable |
| `provider_admin_usage_snapshots` | Rapprochement fournisseur | Durable |
| Fichiers `.obs/<lane>/events-*.jsonl` | Diagnostic | **14 jours** |
| Audio dictée | Non durable par politique | Éphémère session |
| Derived embeddings | Vecteurs | Durable projet |

---

## K. Cartographie identités et corrélations

| Identité | Stockage | Propagation | Perte observée |
| --- | --- | --- | --- |
| `lane`, `source_sha`, `build_id` | OBS, env | Boot / requête | Si non logué sur chemin |
| `ownerPilotId` | DB quasi partout | Requêtes API | — |
| `preparationId` / `projectId` | DB, FinOps | Tours, dictée, embed | Observations orphelines possibles si attribution manquante |
| `conversationId` / `turnId` (turn command) | DB | Activité, usage | — |
| `cognitiveWorkId` | works, usage | Segments | — |
| `generationId` | Nora, usage, activité | Frontier | Probes : UPDATE attribution |
| `segmentIndex` | usage (ordinal travail) | `work.resources.segmentCalls` | Confusion avec index local segment |
| `operation_id` | OBS | emitObs | Non en DB FinOps |
| `attempt_id` (D7) | realization JSON | Cursor flow | Pas lié FinOps |
| GitHub refs | `observed_git_facts` | D9 | — |

**Matrice causale** : relations parent/enfant travail (`parent_work_id`) ; spécialiste n'ouvre pas de `cognitive_work` enfant séparé dans le schéma — consommation agrégée côté parent.

---

## L. Chaînes nominales (extraits)

### L.1 Tour Nora complet

```
POST .../messages ou turn
  → service.executeTurn
  → runNoraCognitiveTurn (segments)
    → buildCognitivePolicy (admission modèle/effort)
    → generateNoraReply (Agents SDK)
      → provider-emission-frontier (HTTP attempts)
    → recordNoraProviderUsageWithHttpCorrelation
    → appendActivityEvent (phases)
    → checkpointCognitiveWork (state + resources_json)
  → qualified-effect conduction (d4/d5/d6)
```

### L.2 Dictée

```
UI ComposerDictationControl
  → POST dictation/sessions
  → admitDictationProviderEmission
  → WebSocket Realtime transcription
  → finalize → recordDictationFinops
```

### L.3 FinOps Pilote

```
GET /api/finops/summary | /works
  → usage-read-service (SQL reader role)
  → usage-projection (agrégats, UNKNOWN≠0)
  → FinOpsConsumptionPanel / settings/consumption
```

---

## M. Analyse allocation cognitive (B2)

### M.1 Chaîne code

1. Nora propose `proposedCognitiveModel/Effort` dans qualification (`semantic-qualification.ts`, `investigation-state.ts`).
2. Merge état : `run-nora-cognitive-turn.ts` L425–434 — **si qualification sans champ, proposition effacée** (`q.proposedCognitiveModel ?? null`).
3. Admission segment suivant : `buildCognitivePolicy` / `resolveAdmittedResource` (`cognitive-policy.ts`).
4. Refus sans substitution : `RESOURCE_CONTINUITY_SUSPEND_NO_SILENT_SUBSTITUTION` → pas d'appel fournisseur (`run-nora-cognitive-turn.ts` L1835–1885).
5. Trace **non structurée** : snippet `allocationTrace=prev:…;proposed:…;admitted:…;codes:…` (L1968) — visible modèle Nora, **pas** persisté comme événement ni colonne FinOps.
6. Observations FinOps : `modelRequested` / `modelApplied` par segment ; `MODEL_APPLIED_UNVERIFIED` si SDK ne certifie pas (`usage-accounting.ts` L294–312).

### M.2 Conséquences diagnostic Morris (Luna dominant 11–13 déc)

- Les **661 requêtes Luna demandées** reflètent `modelRequested` (ou défaut opérationnel), **pas** preuve du modèle appliqué par OpenAI.
- Passage Terra/Sol **non reconstituable** uniquement depuis observations sans `allocationTrace` persisté et sans historique de propositions refusées/admises.
- Checkpoints conservent `state_json` avec dernière proposition connue mais **écrasement** si qualification ultérieure omet les champs.

### M.3 Dispositions B2 (investigation)

| Sujet | Disposition |
| --- | --- |
| Persist `allocationTrace` / états admission | EXTEND |
| Corriger effacement proposition | FIX (si confirmé bug métier) |
| Nouvelle frontier invocation | OUT (hors cycle) |
| Forcer Terra/Sol | OUT |

---

## N. Analyse capitalisation cognitive (B1)

### N.1 Chaîne observable

- Lectures : outils D4 + embeddings → activité/OBS partielle.
- Proposition : intents `d4.record_knowledge` dans enveloppe qualification Nora.
- Admission/exécution : `service.ts` SEM-02, `knowledge/service.ts` (`capitalizeAcquis`).
- Effet durable : rows `knowledge_acquis`, `knowledge_subject_summary_revisions`, events sujet.
- **Non observable directement** : proposition Nora non émise, intent QUALIFIED mais effet refusé, synthèse non déclenchée faute de seuil honnêteté (`assertHonestSynthesisInput` dans `journal.ts`).

### N.2 Constats vs observations historiques Morris

- Acquis 13 déc compatibles avec écritures D4.
- Absence nouvelle synthèse sujet après 6 déc : **compatible** avec absence d'intent `SUBJECT` + revision, ou no-op honnêteté — **non prouvable** sans données live.
- Réserve B1 : comportement cognitif d'**entretien sujet** non prouvé par la seule persistance acquis.

### N.3 Dispositions B1

| Sujet | Disposition |
| --- | --- |
| Trace intents d4 (émis/refusé/exécuté) côté Pilote | EXTEND |
| Métriques « synthèse révisée » | NEW CANDIDATE (si besoin) |
| Modifier instructions Nora | OUT |

---

## O. Délégation et parallélisme

- Spécialiste lecture seule : `cognitive-delegation.ts` — pas d'autorité web/mutative.
- Chaque mission : agent frais, tools filtrés par scope/refs.
- Usages : store émission isolé par invocation spécialiste ; FinOps rattaché au travail parent.
- **Délégation parallèle multi-runners** (chantier) : non identifié comme entité observabilité séparée au-delà des segments et activity events.
- **Disposition** : EXTEND pour attribution consommation par mission spécialiste si Morris exige granularité FinOps.

---

## P. Restitution utilisateur

| Surface | Source données | Limites |
| --- | --- | --- |
| `NoraLiveActivity.tsx` | `GET .../activity` → `listActivityEvent` | ANNOUNCED ≠ OBSERVED |
| `FinOpsConsumptionPanel.tsx` | `/api/finops/*` | UNKNOWN affiché honnêtement ; couverture ≠ exhaustivité |
| `FinOpsWorkDetailPanel.tsx` | work detail DTO | Segments peuvent masquer multi-modèles si agrégés |
| Travaux cognitifs UI | `cognitive_works.status` | OPEN/RUNNING/SUSPENDED vs lease |
| Réalisation | attempt routes + observations | Pas coût Cursor |
| Settings consumption | même FinOps API | Filtres période 7/30/90 j |

---

## Q. Performance, volumes et sobriété

| Mécanisme | Risque | Niveau preuve |
| --- | --- | --- |
| `appendActivityEvent` synchrone DB par événement | Latence tour si burst | Statique code |
| Insert usage par segment | I/O PostgreSQL chemin critique | Statique |
| `emitObs` sync file append | Disque ; 14j purge amortit | Statique |
| Polling activité frontend | Charge réseau | UI pattern |
| Admin collector périodique | Process isolé | Architecture |
| Hybrid embed rebuild | Coût batch embeddings | Code path |
| Agents trace sink 500 records | Mémoire test | Test-only |

**SIMPLIFY** candidats : réutiliser `nora_activity_events` pour certains diagnostics vs duplicate OBS ; projection FinOps à la demande déjà partiellement en place (`usage-projection` pur).

**Interdit par Morris** : observabilité déclenchant des appels IA supplémentaires — **non observé** comme pattern existant.

---

## R. Sécurité et confidentialité

- OBS allowlist + `setSensitiveDataLoggingEnabled(false)` Agents SDK.
- DEV diagnostic : `STUDIO_NORA_DIAG_EPHEMERAL=1` réactive logging sensible — **risque lane**.
- FinOps reader DB role séparé (migrations 023–026).
- Dictée : pas d'audio durable ; FinOps sans payload audio.
- Review pack : pas de secrets/prompts bruts.
- Collecteur admin : DSN isolé — réduit surface credentials.

---

## S. Écarts par rapport aux contrats

| Contrat | Écart |
| --- | --- |
| `contrat-observabilite-transverse.md` | Intent validé Morris ; implémentation partielle (OTel consultation, AUTH catalogue) |
| Allocation cognitive FinOps doc | Code aligné sur ledger ; restitution B2 incomplète |
| OBS-08 diagnostic démontré | Oracles partiels — BEHAVIOR PROVEN non revendiqué |
| Exclusivité Nora | Respectée — pas d'autre agent conversationnel produit |

---

## T. Matrice de disposition candidate (extrait — voir aussi section T complète en fin)

| Capacité | Opération | Observation | Corrélation | Conso | Disposition | Preuve |
| --- | --- | --- | --- | --- | --- | --- |
| Nora génération | `nora.generate_reply` | `provider_usage_observations` | generation/work/turn | tokens | KEEP | `usage-accounting.ts` |
| Dictée | `audio.composer_dictation` | oui PARTIAL | session/project | min estimées | EXTEND (attestation fournisseur) | `composer-dictation-session.ts` |
| WEB isolé | `public_web.isolated_search` | oui PARTIAL | turn/work | tokens+fee | EXTEND | `public-web-search-frontier.ts` |
| Embeddings | `embeddings.derived_*` | oui PARTIAL | project | tokens | KEEP | `derived-embedding-service.ts` |
| Activité LIVE | phases Nora | `nora_activity_events` | turn | n/a | KEEP | `activity-projection.ts` |
| Allocation B2 | admission | snippet seulement | partielle | modelRequested | EXTEND/FIX | `run-nora-cognitive-turn.ts` |
| Capitalisation B1 | d4.record_knowledge | tables D4 | intent partiel | n/a | EXTEND | `service.ts`, `semantic-qualification.ts` |
| Cursor D7 | SDK run | attempt JSON | attempt_id | UNKNOWN | NEW CANDIDATE (restitution) | `attempt-observation.ts` |
| GitHub D9 | REST | observed_git_facts | attempt | UNKNOWN | EXTEND (latence/rate limit) | `real-github-provider.ts` |
| HTTP attempts | corrélation | lignes non billables | oui | n/a | KEEP (ne pas additionner) | `usage-projection.ts` |
| OBS fichiers | diagnostic | 14j | operation_id | n/a | KEEP | `observability.ts` |
| Admin collector | snapshots | table admin | période | USD admin | KEEP | `provider-admin-usage-collector.ts` |

---

## U. Risques, dépendances et impacts

1. **Décisions FinOps sur `modelRequested` sans `modelApplied` vérifié** — impact B2, coût, confiance Pilote.
2. **PARTIAL/Web/Dictée** — sous-estimation ou sur-estimation coût réel.
3. **Volume `nora_activity_events`** — croissance DB, perf tours chargés.
4. **Perte corrélation observation ↔ projet** — `effectiveFinOpsProjectId` null en conflit.
5. **Tracing local seul** — incident production sans export central = diagnostic lane-local.
6. **Spécialiste non isolé FinOps** — difficulté audit mission par mission.

---

## V. Questions d'architecture restant à arbitrer

1. Persister l'historique d'allocation (proposition/admission/refus) : checkpoint vs table vs OBS ?
2. Niveau de restitution B2 au Pilote (vs opérateur seulement) ?
3. Export OTel / collecteur : nécessaire pour TRA-01 construction ou lecture Postgres + OBS suffit ?
4. Unité de facturation dictée : aligner sur attestation Realtime API ?
5. Attribution FinOps GitHub/Cursor : restitution qualitative vs silence explicite ?
6. Rétention `provider_usage_observations` et activité : politique DATA-01 vs besoin FinOps long terme ?

---

## W. Registre de couverture final

| Domaine / groupe | Statut |
| --- | --- |
| `web/src/domains/conversation` | Analysé |
| `web/src/domains/finops` | Analysé |
| `web/src/domains/knowledge` | Analysé |
| `web/src/domains/execution` | Analysé |
| `web/src/domains/integrations` | Analysé par parcours |
| `web/src/domains/pilotage`, `preparation`, `decisions` | Analysé par parcours |
| `web/src/domains/documents`, `proofs` | Analysé par parcours |
| `web/src/app/api` (95 routes) | Inventorié + parcours critiques |
| `web/src/components/figma` (observabilité) | Analysé |
| `web/src/db/schema.ts` | Analysé (tables observabilité) |
| `web/tests` | Référence contrats — non exécuté |
| Config déploiement effective | Non analysé (NON OBSERVÉ) |
| Runtime DEV/RECETTE 3100/3200 | Non démarré (interdit) |

**Fichiers `web/src/`** : 474 inventoriés ; **capacités significatives** couvertes ; pas de revue ligne-à-ligne de chaque composant UI cosmétique.

---

## X. Recommandations prochaine étape (post-revue ChatGPT)

1. Consolider ce pack en `cartographie-observabilite-existant.md` canonique après revue.
2. Prioriser **B2 observabilité** : persistance traces admission sans changer politique.
3. Prioriser **B1 observabilité** : journalisation intents `d4.record_knowledge` (émis/admis/refusé) côté restitution.
4. Compléter fiches capacité §7 du mandat pour dictée, WEB, embeddings (déjà amorcées ici) en document canonique.
5. Valider oracles OBS-08 sur 2–3 scénarios critiques (auth refus, tour interrompu, dictée finalize) en cycle qualification ultérieur — **pas en cadrage**.
6. Évaluer charge DB activité/usage avant EXTEND multiplicateurs d'événements.

---

## Fiches capacité (grille §7 — familles prioritaires)

### Fiche — Conversation Nora (segment génération)

1. **Nom** : Génération réponse Nora (Agents SDK)
2. **Responsabilité** : Produire réponse + tool loop dans budgets
3. **Déclencheur** : Message Pilote / continuation travail
4. **Entrées** : `generateNoraReply` (`nora-adapter.ts`)
5. **Frontière** : OpenAI via frontier
6. **Observations** : usage row + activity + checkpoint resources
7. **Mesures** : tokens, coût estimé, `modelRequested/Applied`
8. **Corrélation** : `cognitiveWorkId`, `generationId`, `segmentIndex`
9. **Disposition** : KEEP — EXTEND `modelApplied` attesté
10. **Preuve** : `nora-adapter.ts`, `usage-accounting.ts` L628–716

### Fiche — Dictée Composer

1. **Nom** : Transcription audio temps réel
2. **Transport** : WebSocket Realtime `intent=transcription`
3. **Modèle déclaré** : `gpt-live-transcribe`
4. **Consommation** : PCM duration → $/min estimé
5. **Observation** : `audio.composer_dictation`, PARTIAL
6. **Non** : Agents SDK, tokens classiques
7. **Disposition** : EXTEND mesure fournisseur si disponible
8. **Preuve** : `composer-dictation-session.ts` L942–1003, L1276–1287

### Fiche — Embeddings dérivés

1. **Modèle** : `text-embedding-3-small`
2. **Ops** : query, rebuild index, upsert entry
3. **Stockage** : PG ou fichier local
4. **FinOps** : trois operations `embeddings.derived_*`
5. **Disposition** : KEEP
6. **Preuve** : `derived-embedding-service.ts`, `derived-embedding-index.ts`

### Fiche — Recherche WEB isolée

1. **API** : `responses.create` + `web_search` tool
2. **Coût** : tokens PARTIAL + fee non tarifé token
3. **Disposition** : EXTEND tariff/search fee
4. **Preuve** : `public-web-search-frontier.ts`

---

## Matrice de disposition candidate (consolidée §18)

| Capacité | Opération | Propriétaire | Observation | Corrélation | Conso | Coût | Écart | Impact user | Impact diag | Perf | Risque | Disposition | Dépendances |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tour Nora | generate | D3 conversation | usage+activity | forte | tokens | estimé | model unverified | faible | élevé | moyen | B2 | EXTEND | frontier |
| Qualification | semantic | D3 | checkpoint state | moyenne | n/a | n/a | proposition effacée | n/a | élevé | faible | B2 | FIX? | run-nora-cognitive-turn |
| Dictée | realtime | D3 | usage PARTIAL | session | audio min | estimé | pas attestation API | moyen | moyen | WS | coût | EXTEND | OpenAI |
| Embed | derived | D4 | usage PARTIAL | project | tokens | PARTIAL | — | faible | moyen | batch | — | KEEP | PG index |
| WEB | isolated | D3 | usage PARTIAL | turn | tokens+fee | PARTIAL | fee | moyen | moyen | latence | — | EXTEND | frontier |
| Vision | punctual | documents | usage | turn | tokens | estimé | — | faible | moyen | — | — | KEEP | — |
| Spécialiste | delegate | D3 | agrégé parent | faible | tokens | estimé | pas ligne mission | faible | moyen | — | audit | EXTEND | delegation |
| D4 capitalisation | record_knowledge | D4+knowledge | tables | intent gap | n/a | n/a | B1 | moyen | élevé | — | B1 | EXTEND | service SEM-02 |
| Cursor | SDK | D7 execution | attempt obs | attempt | UNKNOWN | UNKNOWN | — | moyen | moyen | — | — | NEW CANDIDATE | SDK |
| GitHub | REST | D9 | git facts | attempt | UNKNOWN | — | — | faible | moyen | rate limit | — | EXTEND | — |
| FinOps UI | read | finops | SQL | work | agrégats | comparé admin | couverture | Pilote | élevé | requêtes | — | KEEP | roles DB |
| OBS local | emitObs | lib | jsonl 14d | operation_id | n/a | n/a | pas central | n/a | élevé | I/O | — | KEEP/SIMPLIFY | — |
| Admin snap | collect | finops | snapshots | période | USD admin | admin | lag | faible | élevé | job | — | KEEP | DSN isolé |

---

## Vérifications de non-modification projet

Exécuté en fin de cycle (worktree principal) :

```
git diff --stat          → vide (hors untracked)
git diff --name-only     → vide
git status --short       → ?? .tmp-sfia-review/
```

**Fichiers projet créés/modifiés/supprimés par TRA-01** : **aucun**.

---

## Verdict final

**TRA-01 AS-IS INVESTIGATION COMPLETE — READY FOR CARTOGRAPHY REVIEW**

Réserves mineures : configuration effective lane non observée ; pas de qualification LIVE ; handoff à publier sur `sfia/review-handoff`.

---

*Fin du Review Pack FULL — TRA-01 Cycle 1 Cadrage.*