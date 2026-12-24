# Review Pack FULL — ML5 Macro-lot C — diagnostic intégré performance, observabilité et FinOps

Date : 2026-12-24 14:40 CET (Europe/Paris)
Mandat : GO Morris du 24/12/2026 — SFIA Studio Next — ML5 — MACRO-LOT C
Méthode : SFIA v2.6
Cycle principal : C12 — Observabilité / RUN readiness
Cycle support : C09 — QA / validation
Profil : Critical
Typologie : RUN — diagnostic causal
Review Pack : FULL
Review Handoff : required / publish-in-cycle
Correction produit : aucune
Commit / push projet : aucun
PR / merge : aucun

## Instruction ChatGPT

Consulter depuis Git `sfia/review-handoff` et `sfia-review-handoff/latest-chatgpt-review.md` avant toute synthèse. Vérifier le mandat, les HEAD, les sources, les mesures, les réserves et les SHA distants. Challenger indépendamment les chemins de code et les conclusions causales.

## Verdict Cursor

MACRO-LOT C DIAGNOSTIC COMPLETE WITH RESERVES
— ADDITIONAL QUALIFICATION REQUIRED

Le diagnostic est exploitable pour définir un macro-lot correctif unique. Plusieurs causes sont établies. La latence initiale Atlas (~24 s avant le premier appel fournisseur) est localisée côté Studio, sans étape interne encore instrumentée. Git REAL, modèle appliqué et réconciliation fournisseur restent non attestés. Aucune correction produit n’a été engagée.

États préservés : MACRO-LOT A INTEGRATED. MACRO-LOT B INTEGRATED. N07 CLOSED WITH CARRIED RESERVES. N08 ACCEPTED WITH CARRIED RESERVES. ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

---

## 1. Git Truth Check

| Contrôle | Valeur observée |
| --- | --- |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-b` |
| Branche active | `fix/next-ml5-consolidation-b` |
| HEAD local | `4050ab13515807c654718e778dbadc058a9909d0` |
| origin/main | `9d714b9728afd8a0b5097a42622f162cb8a2211f` |
| Parent candidat B | `4050ab13515807c654718e778dbadc058a9909d0` |
| Arbre web HEAD | `32dbca97231c2b87a213d93ae5ad38b578599f6b` |
| Arbre web origin/main | `32dbca97231c2b87a213d93ae5ad38b578599f6b` |
| Diff HEAD vs origin/main | vide (merge #715, même arbre) |
| SHA de construction B | `6e019a53d0b932338e2b0a30af3649ab6a6458c5` |
| git status --short initial | `?? .tmp-sfia-review/` uniquement |
| Handoff précédent | `3e6c885a0a1863d7ec366c032b73d5b577e8e847` blob `356d61726e8fab850e4d9623eaa009bc7531c0c8` |

Référence locale utilisée : runtime DEV existant, arbre web identique à main. Aucun worktree écrasé, réinitialisé ou nettoyé.

`.tmp-sfia-review/chatgpt-review.md` réinitialisé en début de cycle.

---

## 2. Sources lues

Méthode :
- `method/sfia-fast-track/core/sfia-cycle-routing-guide.md` v1.4
- `prompts/templates/sfia-cycle-execution-template.md` v2.6
- `method/sfia-fast-track/documentation/capitalization/sfia-v2/sfia-v2.5-project-cycles-method-candidate.md`
- `method/sfia-fast-track/core/sfia-chatgpt-cursor-operating-model.md` v1.1
- `method/sfia-fast-track/core/sfia-rules-and-guardrails.md`
- `method/sfia-fast-track/checklists/sfia-validation-checklist.md`
- `method/sfia-fast-track/documentation/capitalization/cycle-knowledge-contracts/02-fifteen-cycles-synthetic-map.md` (C12 fallback, CKC détaillé absent)
- `method/sfia-fast-track/documentation/capitalization/cycle-knowledge-contracts/pilots/04-qa-validation.md`

Next :
- `projects/sfia-studio-next/governance/SEF.md`
- `projects/sfia-studio-next/governance/roadmap.md`
- `projects/sfia-studio-next/governance/decisions/` (inventaire 24 fichiers)
- `projects/sfia-studio-next/governance/product-naming-conventions.md`
- `projects/sfia-studio-next/governance/environnements-recette-et-promotions.md`
- `projects/sfia-studio-next/governance/product-versioning.md`
- `projects/sfia-studio-next/architecture-technique/contrat-observabilite-transverse.md`
- `projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md`
- `projects/sfia-studio-next/architecture-technique/nora/convergence-openai-studio/conception-conduite-cognitive-et-delegation.md`
- `projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/`
- `projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md`
- `projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md`
- preuves `.../campagne-atlas/evidence/bilan-read-performance/`
- `projects/sfia-studio-next/exploitation/manifestes/ml5-b-final-acceptance-recette-manifest-20261224.md`
- handoff précédent `sfia/review-handoff` @ `3e6c885a0a1863d7ec366c032b73d5b577e8e847`

CKC C12 détaillé : absent. Fallback méthode + carte synthétique utilisé. Les CKC restent des aides cognitives expérimentales.

Ancien Studio : non routé.

---

## 3. ENV-01

Verdict préalable : **ENV ROUTING COMPLETE**

| Lane | Port | Build observé | Worktree / cwd | Base | Schéma | Rôle Cursor |
| --- | --- | --- | --- | --- | --- | --- |
| DEV | 3100 | `Suu_RreBKIgIGJta0f0d0` | `.../sfia-wt-next-ml5-consolidation-b/projects/sfia-studio-next/web` PID 75578 | `sfia_next_dev` :5433 user `sfia_next_dev` | 033 (colonnes accounting présentes) | LIVE autorisé, projets isolés |
| RECETTE | 3200 | `0ViqPa3tojKxc3S6Un-ND` (HTML `0ViqPa3tojKxc3S6Un_ND`) | `/Users/morris/Projects/sfia-wt-recette-6e019a53d` HEAD `6e019a53d0b932338e2b0a30af3649ab6a6458c5` PID 70662 | `sfia_next_recette_ml4` :5434 | 033 | lecture seule |
| CI | — | — | script `qualify-local.sh` | `sfia_studio_next_ci` :5436 user `ci` | 033 | non exécuté (diagnostic, pas de gate CI demandé) |
| STABLE | NOT AVAILABLE | | | | | |

DEV `.env.local` : `STUDIO_LANE=DEV`, `STUDIO_PORT=3100`, `STUDIO_DEV_TEST_LOGIN=1`, `SFIA_COG_PROVISIONAL_POLICY=v0.2`, `SFIA_COGNITIVE_MAX_TOKENS=2000000`, `SFIA_COGNITIVE_REEVAL_TOKENS=1000000`, `SFIA_COGNITIVE_MAX_SEGMENTS=120`, `OPENAI_AGENTS_DISABLE_TRACING=1`, GitHub REAL, web search DEV off.

RECETTE : `STUDIO_LANE=RECETTE`, `STUDIO_PORT=3200`, `STUDIO_DEV_TEST_LOGIN=0`. `SFIA_SOURCE_SHA` dans `.env.local` RECETTE vaut `6d1e7f16cb7a3bff21b9cf1f8247f58fb56b4f0e` alors que le worktree et le sink OBS portent `6e019a53d0b932338e2b0a30af3649ab6a6458c5`. Identité runtime établie par worktree + BUILD_ID + port + base. Métadonnée env périmée, non bloquante.

Écritures LIVE : uniquement DEV, projets de qualification. RECETTE : 620 tours avant et après. Aucun appel Nora LIVE Cursor en RECETTE. Aucune copie de session/secrets RECETTE vers DEV. Aucun contrat ni mandat d’effet créé.

Secrets non publiés.

---

## 4. Cartographie du chemin réel

Chemin LIVE projet :

1. UI `page.tsx` `sendMessage` pose `clientTurnKey`, affiche « Nora prépare sa réponse », démarre `followTurnActivity` (poll 800 ms, timeout lecture 4 s).
2. `POST /api/preparations/[preparationId]/messages` → `postUserMessageAndNora`.
3. `reserveTurnCommand` crée le tour RUNNING. OBS `d3.turn.accepted`.
4. Préparation contexte : `listMessagesForCognitiveContext` (dans `runWithRequestResolutionCache`), contrats, `selectRelevantKnowledgeContext`, index documents séquentiel (max 5), pilotage, publications.
5. Premier événement durable : `nora.objective` provisoire **après** cette préparation (`service.ts` ~2137).
6. `runNoraCognitiveTurn` : sonde de rattachement si pas de `workId` / `forceNewWork`. Appel fournisseur dédié, sans outils.
7. Conducteur → `runLiveWithTools` → Agents SDK `run(..., { stream: false })`. OBS `d3.nora.provider_attempt` PARTIAL au départ, sans `duration_ms`.
8. Outils : `defineObservedReadTool` engage/settle ; journal `nora.source.*`.
9. Persistance usage `provider_usage_observations` ; `commitTurnTerminal` ; OBS `d3.turn.completed`.
10. POST renvoie les messages ; le follower draine l’activité. Historique après rechargement : même API `GET .../turns/[id]/activity`.

Polling identité : `GET .../turns/by-key/[clientTurnKey]?view=identity`. Pas de SSE/WebSocket.

Sonde : `runAttachmentQualification` (`nora-adapter.ts`). Sautée si `forceNewCognitiveWork` ou `cognitiveWorkId` explicite. Sinon un appel fournisseur supplémentaire, y compris sans outil ensuite.

Optimisations bilans 18/12 encore sur le chemin LIVE : `preloadRealizationReads`, `preloadTurnRealizationReads`, cache de résolution borné à la phase de préparation. `cachedResolution` hors frontière recharge individuellement.

Premier événement fournisseur disponible côté Studio : non streamé (`stream: false`). Le premier signal fournisseur observable est la fin de génération / usage persisté, pas un token intermédiaire.

---

## 5. Chronologie historique RECETTE (lecture seule)

Projet Atlas `proj_c1cb3e41-24d3-4991-8418-2a6942d0863f` : 200 messages, 44 travaux, 2 documents, 3 révisions, 18 acquis, 6 qualifications, 11 tentatives, 99 tours, ~1,10 M caractères de `result_json`. 6 tentatives `CURSOR_EXECUTION` de 43–67 k caractères.

SQL RECETTE Atlas, lecture seule : liste des 200 messages 8,666 ms ; lecture des `conversation_turn_commands` 0,472 ms. La latence Atlas n’est pas la requête SQL des messages.

### 5.1 Tours

| Tour | Rôle | Statut | Durée | 1re activité | Identité | Sonde | Génération | Outils |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `tcmd_d3dfee57` | historique 23/12 | COMPLETE | 103,283 s | +23,731 s | ~0,8 s (mandat) | 6,287 s / 13 837 in | 72,913 s / 7 contributions | 12, dont Git |
| `tcmd_d7c5a379` | S1 | COMPLETE | 35,833 s | +24,695 s | +0,769 s (16,636−15,867) | 4,839 s / 14 863 in | 5,911 s | 0 |
| `tcmd_9144d7fe` | S2 | COMPLETE | 49,268 s | +28,638 s | — | 3,083 s | 17,146 s | 2 lectures doc COMPLETE |
| `tcmd_0cae8bc3` | S3 | COMPLETE | 52,794 s | +24,460 s | — | 6,286 s | 21,195 s | 0 |
| `tcmd_ca78b3d6` | S4 incident | UNKNOWN | 87,975 s | +23,893 s | — | 63,710 s, usage absent | pas de génération d’enquête | 0 |
| `tcmd_e6aa090b` | S4 reprise | COMPLETE | 38,037 s | +23,614 s | — | pas de ligne ATTACHMENT_PROBE | 13,951 s | 0 |
| `tcmd_6de1e07a` | S4 rejeu | COMPLETE | 40,581 s | +26,817 s | — | 3,767 s | 9,621 s | 0 |

### 5.2 OBS S1 `op_43b1bb99`

```
2026-12-24T10:23:15.735Z d3.turn.identity_lookup UNKNOWN found=false
2026-12-24T10:23:15.867Z d3.turn.accepted
2026-12-24T10:23:16.636Z d3.turn.identity_lookup SUCCESS
2026-12-24T10:23:40.569Z d3.nora.policy_selected   # +24,702 s, premier appel
2026-12-24T10:23:45.485Z d3.nora.policy_selected   # enquête
2026-12-24T10:23:45.545Z d3.nora.provider_attempt PARTIAL
2026-12-24T10:23:51.678Z d3.turn.completed SUCCESS tool_calls=0
```

Entre `accepted` et le premier `policy_selected` : **aucun** événement OBS. Fenêtre Studio non instrumentée.

S4 `tcmd_ca78b3d6` : `policy_selected` +23,898 s, puis `completed UNKNOWN` +87,955 s. Sonde 63,710 s, `PROVIDER_USAGE_ABSENT`, `FAILED_EMISSION_USAGE_UNKNOWN`, `PROVIDER_CONTACT_COMMITTED`, 2 HTTP attempts. Code HTTP exact : toujours non conservé.

Tous les tours Atlas ci-dessus : `model_requested=gpt-6-luna`, `effort_requested=medium`, `model_applied=UNVERIFIED`, `effort_applied=UNVERIFIED`. Coût estimé PARTIAL. Cache parfois présent sur l’enquête (S2/S3), absent sur les sondes observées.

`d3.turn.completed` ne porte pas `duration_ms`. Les `duration_ms` FinOps sont sur les lignes DETAIL `GENERATION_DURATION_ONLY`.

---

## 6. Mesures LIVE DEV

Méthode : script temporaire `ml5-c-live-dev-measure.py`. Login DEV test. POST bloquant + follower identité/activité 800 ms. Horodatage client + OBS + PostgreSQL. 15 tours Nora LIVE. 0 contrat, 0 mandat.

Projet léger créé : `ML5C Light 9725e3` / `proj_86b17d85-8117-47c4-8dcc-f6e5d2b55f5a`.
Projets DEV de qualification déjà isolés : Atelier LIVE B f7a0d7 (11→ messages), EquipLoans Cap 595564f0 (47 messages, 9 travaux, 3 docs — « riche » relatif DEV, pas Atlas), StockTrack Qualif ML5B.

Échantillon insuffisant pour un percentile. Médianes, min, max seulement.

### 6.1 Mesures individuelles

| ID | Projet | Durée s | Identité s | 1re activité visible s | accepted→policy s | Sonde s | Statut | Outils | Luna demandé |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- | ---: | --- |
| LIGHT_P1_COLD | Light | 6,885 | 0,958 | 1,078 | 0,175 | 2,798 | COMPLETE | 0 | medium |
| LIGHT_P1_WARM_1 | Light | 6,119 | 0,839 | 0,956 | 0,183 | 1,793 | COMPLETE | 0 | medium |
| LIGHT_P1_WARM_2 | Light | 6,381 | 0,974 | 1,022 | 0,154 | 1,691 | COMPLETE | 0 | medium |
| LIGHT_P2_1 | Light | 6,981 | 0,920 | 0,956 | 0,111 | 3,084 | COMPLETE | 0 | medium |
| LIGHT_P2_2 | Light | 6,215 | 0,904 | 0,941 | 0,100 | 1,772 | COMPLETE | 0 | medium |
| LIGHT_WORK_A | Light | 17,321 | 0,893 | 0,962 | 0,155 | sautée (`forceNew`) | COMPLETE | 2 | medium |
| LIGHT_WORK_B | Light | 8,583 | 0,921 | 1,004 | 0,154 | sautée | COMPLETE | 0 | medium |
| LIGHT_P4 | Light | 13,982 | 0,839 | 0,889 | 0,265 | 3,957 | COMPLETE | 0 | medium |
| LIGHT_P5 | Light | 12,930 | 0,922 | 0,995 | 0,119 | 1,891 | COMPLETE | 0 | medium |
| MEDIUM_P1_1 | Atelier LIVE B | 10,750 | 0,957 | 1,067 | 0,386 | 1,889 | COMPLETE | 1 | medium |
| MEDIUM_P1_2 | Atelier LIVE B | 6,268 | 0,859 | 0,912 | 0,180 | 1,860 | COMPLETE | 0 | medium |
| RICH_P1_1 | EquipLoans Cap | 6,264 | 0,871 | 0,956 | 0,296 | 1,967 | COMPLETE | 0 | medium |
| RICH_P1_2 | EquipLoans Cap | 6,235 | 0,983 | 1,061 | 0,296 | 1,917 | COMPLETE | 0 | medium |
| P3_DOC_COMPARE | StockTrack | 9,443 | 0,952 | 1,102 | 0,169 | 1,494 | COMPLETE | 0 | medium |
| P6_GIT_READ | EquipLoans Cap | 15,930 | 0,918 | 0,997 | 0,415 | 6,154 | UNKNOWN | 0* | medium |

\* P6 : `d3.tool.list_project_git_sources` DENIED, `tool_calls` terminal 0, `d3.nora.restitution_rejected`.

### 6.2 Agrégats

| Condition | n | Durée min / médiane / max | 1re activité min / médiane / max |
| --- | ---: | --- | --- |
| LIGHT P1 | 3 | 6,119 / 6,381 / 6,885 | 0,956 / 1,022 / 1,078 |
| LIGHT P2 | 2 | 6,215 / 6,598 / 6,981 | 0,941 / 0,949 / 0,956 |
| MEDIUM P1 | 2 | 6,268 / 8,509 / 10,750 | 0,912 / 0,990 / 1,067 |
| RICH DEV P1 | 2 | 6,235 / 6,250 / 6,264 | 0,956 / 1,009 / 1,061 |

Froid vs chaud LIGHT P1 : 6,885 vs 6,119–6,381 s. Écart faible sur cet échantillon.

LIGHT_P1_COLD OBS :
- accepted 13:33:42.892Z
- policy sonde +0,175 s
- sonde 2,657 s, 911 tokens in
- enquête 3,544 s, 19 847 tokens in
- completed +6,736 s

Comparaison projet léger / Atlas S1 :
- 1re activité : ~0,15–0,30 s DEV vs ~24 s Atlas
- durée totale simple : ~6,4 s DEV vs 35,8 s Atlas
- après le premier appel, S1 Atlas n’est plus dominé par 24 s de modèle : sonde 4,8 s + enquête 5,9 s

Le projet DEV « riche » (47 messages) ne reproduit pas les 24 s Atlas. La croissance avec la maturité est **observée historiquement sur Atlas**, **non reproduite** sur le corpus DEV disponible. Copie Atlas RECETTE→DEV interdite.

Consommation LIVE de la campagne (contributions 13:33:20–13:36:20 UTC) : 33 lignes, 470 053 input, 328 774 cache, 14 511 output, 6 906 reasoning, estimation 0,024671 USD. Inclut la qualification initiale du projet léger. Pas un coût facturé.

P5 : reprise réelle `cgw_5ddf81b1`, `resumed=true`, 12,9 s, sans outil.

P3 : réponse cite RM-02 / REC-03, COMPLETE 9,4 s, **0 lecture documentaire attestée** sur ce tour. L’historique StockTrack contenait déjà une comparaison. Ce n’est pas une preuve de lecture REAL de ce cycle. S2 RECETTE `tcmd_9144d7fe` reste la preuve de lectures COMPLETE.

P6 : Git REAL non prouvé. Consultation refusée. Réponse honnête. Statut tour UNKNOWN. Réserve historique `tcmd_28d7af57` analogue, non levée.

Aucune escalade forcée. WORK_B a proposé `gpt-6.1-terra medium` en fin de tour COMPLETE, sans nouveau segment. P6 a proposé `gpt-6-luna low`. Luna-first inchangé. Absence d’admission Terra : pas une anomalie en soi ; la proposition n’a pas ouvert de segment car le tour était COMPLETE.

---

## 7. Ensemble C2 — activité LIVE

Chaîne observée LIVE DEV :
exécution → `nora_activity_events` → API publique → poll 800 ms → historique après rechargement.

BROWSER OBSERVED, projet Light, après rechargement :
- boutons « Activité de cette réponse · 00:06 / 00:17 · Terminée »
- titres métier attestés (Identification des contrats, Recherche dans les ressources, Précisions du besoin)
- allocation : Luna, effort moyen, **modèle appliqué non attesté**
- panneau « Questions du travail en cours » absent
- « Points à clarifier » (Journal) conservé
- questions cognitives internes toujours projetées par l’API (`cognitiveQuestions`) sans encadré Travail

Capture : `.tmp-sfia-review/ml5-c/captures/ml5-c-light-activity-history.png`

Délai initial :
- DEV : activité persistée ~0,1–0,4 s après accepted ; visible ~0,9–1,1 s (identité + poll)
- Atlas : activité persistée ~24 s ; le navigateur ne peut pas afficher un événement non encore persisté

Activité réelle avant UI : la préparation Studio s’exécute avant le premier `nora.objective`. L’UI montre seulement « Nora prépare sa réponse ». Le provisoire générique est volontairement peu informatif. Pendant l’attente fournisseur sans outil, pas de consultation inventée.

`provisional` n’est pas dans l’allowlist publique. Le navigateur ne voit pas le drapeau.

Écart P6 : activité `Consultation Git refusée` persistée, tour UNKNOWN, FinOps « Interrompu ».

Proposition d’observabilité (non implémentée) :
- OBS `duration_ms` sur accepted → contexte prêt → sonde début/fin → enquête début/fin → persisté
- distinguer préparation Studio / sonde / attente fournisseur / consultation
- exposer honnêtement la phase silencieuse sans inventer d’étape
- conserver le refus d’activité fictive

---

## 8. Ensemble C3 — ressources cognitives

Chaîne : catalogue Luna/Terra/Sol → politique v0.2 Luna-first (`gpt-6-luna` medium) → admission Studio → `model` + `reasoning.effort` SDK → métadonnées RunResult → persistance.

| Champ | LIVE DEV / RECETTE observé | Preuve |
| --- | --- | --- |
| modèle proposé | parfois en fin de tour (`allocation.proposal`) | activité WORK_B Terra medium ; P6 Luna low |
| modèle admis | gpt-6-luna | `allocation.admission` |
| modèle demandé | gpt-6-luna | policy + ledger |
| effort proposé/admis/demandé | medium en admission ; low proposé P6 | activité |
| modèle déclaré fournisseur | SDK `ModelResponse.providerData` existe | STATIC ; **non lu** par Nora (`rawResponses` absent de `web/src`) |
| modèle appliqué | UNVERIFIED | ledger + UI « non attesté » |

`extractProviderUsageFromRunResult` lit `state.usage` (tokens, cache, reasoning, request entries). Il ne lit pas le modèle.

`observation_context.measurementProvenance.modelApplied=PROVIDER_RESPONSE` est prévu au schéma, non alimenté à l’écriture Nora.

Tarif : `UNVERIFIED` → repli sur modèle demandé, couverture PARTIAL. Jamais présenté comme appliqué attesté.

Délégation LIVE : non observée. `OPENAI_AGENTS_DISABLE_TRACING=1` sur DEV : traces SDK locales probablement absentes.

---

## 9. Ensemble C4 — FinOps

Source de vérité Studio : `provider_usage_observations` (ledger unique). Snapshots admin : `provider_admin_usage_snapshots`, distincts. UI produit : `pilotAuthorized=false` → coût fournisseur masqué. Estimation ≠ facture.

RECETTE 24/12, runtime B :
- CONTRIBUTION succeeded PARTIAL : 10, input/cache/reasoning connus, model UNVERIFIED 10/10
- CONTRIBUTION uncertain UNKNOWN : 1 (S4)
- DETAIL : corrélation HTTP, tokens nuls, non facturables

Règles code :
- cache inclus dans input, tarif uncached/cached séparés, pas d’addition cache+input
- reasoning persisté, pas de ligne tarifaire séparée, pas d’addition au plafond (commentaire `evaluateGlobalResourceEnvelope`)
- null ≠ 0
- DETAIL et `HTTP_ATTEMPT_CORRELATION_ONLY` exclus des totaux
- sonde attribuée ensuite au travail, sans second insert

UI FinOps DEV BROWSER OBSERVED :
- Estimation Studio 4,24 $ partielle
- 12,6 M tokens partiels
- couverture 99 % (787/798) mais **0 % complètes**
- ressources libellées « demandé »
- P6 listé Interrompu

Capture : `.tmp-sfia-review/ml5-c/captures/ml5-c-finops-consumption.png`

Réserves historiques requalifiées, sans réutiliser d’anciens taux comme mesure courante :
- TRA-01 : espace présent, réserves de couverture/complétude toujours ouvertes
- CT-10/11 : corrélation HTTP présente ; exhaustivité SDK/HTTP encore PARTIAL (`MULTI_HTTP_ATTEMPT_AGGREGATE`, `HTTP_ATTEMPT_USAGE_UNKNOWN` sur companions)
- MP-16 / MODEL_APPLIED_UNVERIFIED : toujours ouvert
- FIN-05 grain CognitiveWork : travaux visibles ;  consommations non rattachées encore listées
- Pas de second ledger

Chaque génération LIVE observée porte 2 HTTP attempts dans les limites, agrégat SDK + companions. Compatible avec count tokens + responses, ou double contact. Non départagé ici.

Test versionné `ml5-http-attempt-finops-correlation.test.ts` : 1 échec. Le test attend un snapshot vide après `reserveHttpEmission` avant commit. Le code actuel expose les tentatives encore ouvertes (`getHttpAttemptsSnapshot` / `observeEmissions`). Les deux autres cas du fichier passent. Écart de contrat de test, pas une preuve de double facturation.

---

## 10. Protections budgétaires B

Rejoué déterministe, transport substitué / frontier, DSN e2e uniquement.

Script résiduel `.tmp-sfia-review/ml5-b-protection-residual.mts` :

```
httpErrorKeepsUncertaintyAndAllowsNext: unknownUnreconciled=false, uncertainTokens=120, secondOk=true
unmeasuredSuccessStillBlocks: unknownUnreconciled=true, secondReason=COGNITIVE_USAGE_UNKNOWN
timeoutStillBlocks: unknownUnreconciled=true, secondReason=COGNITIVE_USAGE_UNKNOWN
successfulRetryDoesNotRefundUncertainty: uncertainAfterError=120, uncertainAfterSuccess=120, measuredAfterSuccess=92
httpErrorStillHonorsTokenCeiling: secondOk=false, secondReason=RESTITUTION_RESERVE_HELD
durableHttpErrorWithoutUsageStaysUnknown: phase=UNCERTAIN, usageReconciliation=UNKNOWN
```

Tests unitaires : 77 passed / 1 failed (corrélation snapshot, voir §9). Fichiers : probe failure, cognitive-resource-guard, e03 usage, finops projection, tra01 accounting scope.

`settleCognitiveEmission` `http_error` : réserve incertaine, `unknownUnreconciled` inchangé, relance SDK `maxRetries: 2` possible. Succès sans usage et timeout restent fail-closed. Relance réussie n’efface pas l’incertitude déjà engagée. Plafond / réserve de restitution toujours opposables. Pas de remboursement indu observé. Pas de vulnérabilité de contournement de plafond établie. Appels LIVE non stoppés.

`maxRetries` SDK = 2 sur le client Agents. Client frontier générique défaut 0. Web search / Git tools maxRetries 0.

---

## 11. Montée en charge bilans

Preuves 18/12 : lectures groupées, médiane cognitive 150 bilans 66 ms sur `sfia_next_e2e`, GitHub scripté. Non extrapolable à GitHub REAL.

Code actuel : preload + parse-once toujours appelés depuis `listMessagesForCognitiveContext` / `listMessages`. STATIC OBSERVED.

Reproduction volumétrique isolée non relancée : le test versionné écrit les preuves historiques. SQL Atlas actuel 8,7 ms. La latence Atlas 24 s n’est pas un retour au listMessages 60 s du 18/12.

Aucun nouveau SLA.

---

## 12. Matrice causale

| Symptôme | Fréquence | Composant | Cause suspectée | Cause démontrée | Preuve | Impact | Limite | Recommandation |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Silence initial Atlas ~24 s | 7/7 tours Atlas cités | prep contexte Studio | restriction/GitHub/JSON volumineux | Studio avant 1er appel fournisseur ; SQL messages 8,7 ms | OBS accepted→policy ; SQL | UI sans détail ~24 s | étape interne non instrumentée | instrumenter les phases ; ne pas attribuer au modèle |
| 1re activité DEV ~1 s | 15/15 LIVE | même chemin | — | préparation courte sur corpus DEV | OBS + poll | acceptable sur projets légers | DEV ≠ Atlas | comparer après instrumentation |
| Identité client ~0,8–1,0 s | historique + LIVE | poll by-key | poll 800 ms | identité après reserve | OBS + mesures | faible | — | conserver view=identity |
| Sonde 3–6 s nominale | tours sans forceNew | attachment probe | appel fournisseur extra | oui, ledger ATTACHMENT_PROBE | RECETTE + DEV | ajoute une génération | — | conserver ; mesurer à part |
| Sonde S4 63,7 s | 1 incident | probe + HTTP | erreur HTTP sans usage | contact oui, usage inconnu, HTTP exact absent | ledger S4 | tour UNKNOWN | code HTTP non conservé | conserver statut HTTP côté OBS |
| S2/S3 plus longs | 1+1 | enquête + lectures | outils / tokens | lectures S2 attestées ; S3 sans outil 21 s génération | activité + usage | durée perçue | n=1 | ne pas SLA |
| P6 UNKNOWN malgré réponse honnête | 1 LIVE DEV | restitution / statut tour | refus Git → UNKNOWN | DENIED + restitution_rejected + UNKNOWN | OBS P6 | statut trompeur | Git REAL non lu | corriger le statut terminal si réponse restituée |
| Modèle appliqué UNVERIFIED | tous tours LIVE/RECETTE | adapter FinOps | SDK non lu | écriture volontaire UNVERIFIED | code + ledger + UI | FinOps 0 % complet | providerData non capturé | capturer si le SDK l’expose, sinon rester UNVERIFIED |
| FinOps 0 % complet | runtime DEV courant | tariff UNVERIFIED | applied unverified | couverture estimation PARTIAL | UI 0 % | coût jamais « complet » | — | ne pas afficher complet |
| Activité P3 sans lecture | 1 LIVE | Nora | historique déjà comparé | 0 tool_calls ce tour | OBS P3 | fidélité non rejouée | historique pollué | rejeu documentaire sur projet sans historique de comparaison |

---

## 13. Matrice d’attestation des ressources

| Tour | Proposé | Admis | Demandé | Déclaré fournisseur | Appliqué |
| --- | --- | --- | --- | --- | --- |
| Atlas S1–S3, S4 rejeu | non observé comme changement admis | Luna | Luna medium | NOT ATTESTABLE | UNVERIFIED |
| LIVE P1/P2/P4/P5 | parfois Luna medium en fin | Luna medium | Luna medium | NOT ATTESTABLE | UNVERIFIED |
| LIVE WORK_B | Terra medium proposé, tour COMPLETE | Luna medium | Luna medium | NOT ATTESTABLE | UNVERIFIED |
| LIVE P6 | Luna low proposé | Luna medium | Luna medium | NOT ATTESTABLE | UNVERIFIED |

---

## 14. Matrice FinOps / réconciliation

| Élément | Couverture observée | Note |
| --- | --- | --- |
| Contributions LIVE DEV | tokens connus sur succès | PARTIAL à cause UNVERIFIED |
| Sonde | contributions séparées ATTACHMENT_PROBE | attribuables au tour |
| Cache | 0 sur sondes ; souvent >0 dès le 2e appel du projet | inclus dans input |
| Reasoning | présent quand SDK le rend | non ajouté au coût |
| HTTP companions | DETAIL, usage unknown | exclus des totaux |
| S4 | UNKNOWN | pas de zéro inventé |
| Estimation | catalogue 2026-11-26 | pas une facture |
| Réconciliation admin | masquée produit | NOT OBSERVED ce cycle |
| Zéro / inconnu / N/A | distingués dans projection | UI true zero distinct en tests |

---

## 15. Classement des conclusions

CAUSE ESTABLISHED
- Silence Atlas ~24 s avant premier `policy_selected` / première activité : temps Studio, pas temps modèle. OBS + SQL.
- Première activité persistée seulement après préparation de contexte.
- Sonde = appel fournisseur supplémentaire sauf forceNew/workId.
- `modelApplied` écrit UNVERIFIED ; UI « non attesté ».
- Protections B : HTTP error sans usage n’entraîne plus `cognitive_usage_unknown` bloquant ; succès sans usage et timeout restent fail-closed ; incertitude non remboursée.
- Cache non additionné à l’input pour le coût ; reasoning non additionné au plafond.
- Panneau questions retiré ; historique d’activité rechargeable.
- P6 : consultation Git refusée, tour UNKNOWN, réponse honnête.

CAUSE PARTIALLY ESTABLISHED
- Étape interne des 24 s Atlas (JSON 1,1 Mo, 6 exécutions Cursor, listing installations GitHub REAL, publications). Suspects plausibles, non départagés.
- Croissance de latence avec maturité : vraie sur Atlas vs DEV léger ; non reproduite sur DEV 47 messages.
- MULTI_HTTP 2 attempts par génération.
- P3 : comparaison restituée sans lecture de ce tour, historique déjà informé.

CAUSE NOT ESTABLISHED
- Code HTTP exact S4.
- Modèle réellement appliqué.
- Lecture Git REAL README.
- Délégation LIVE.
- Coût facturé / réconciliation admin.
- Régression des optimisations bilans 18/12 (non observée).
- Cause exacte du 1/78 test snapshot HTTP.

---

## 16. Proposition de macro-lot correctif unique

Un seul macro-lot C correctif, après revue indépendante et GO Morris. Pas de micro-cycles.

Corrections réellement nécessaires
1. Instrumentation de phases Studio (OBS `duration_ms` accepted → contexte prêt → sonde → enquête → terminal), sans nouveau ledger.
2. Restitution honnête de la période silencieuse (préparation / sonde / attente fournisseur), sans activité inventée.
3. Statut terminal : une restitution Git refusée et honnête ne doit pas rester UNKNOWN si le fond est établi (P6 / `tcmd_28d7af57`).
4. Capture du modèle fournisseur seulement si `providerData` / réponse le porte ; sinon UNVERIFIED inchangé.
5. FinOps : conserver 0 % complet tant que applied UNVERIFIED ; clarifier companions HTTP vs contributions.
6. Conserver protections B, plafonds, Luna-first, ledger unique.

Corrections non justifiées
- SLA nouveau
- escalade forcée / classification lexicale / changement catalogue
- second ledger
- hausse de budgets
- invention d’activité
- promotion RECETTE/STABLE
- clôture C sur preuves DEV seules

Responsabilités : ChatGPT conception/revue ; Cursor construction sous GO ; Morris arbitrage.

Dépendances : instrumentation avant de déclarer la cause fine des 24 s ; Git REAL nécessite un dépôt accessible au pilote DEV.

Blast radius : conversation, adapter, OBS, activité UI, FinOps projection, statut tour. Pas de migration obligatoire si OBS suffit.

Risques : trop d’OBS ; présenter requested comme applied ; casser fail-closed budget.

Preuves attendues : LIVE DEV phases ; Atlas lecture seule après livraison RECETTE sous mandat distinct ; tests budget ; UI activité ; FinOps UNVERIFIED.

Acceptation : 24 s Atlas départagés ou réserve explicite ; silence UI compréhensible ; P6 statut cohérent ; applied jamais inventé ; plafonds inchangés.

Différable : délégation LIVE, réconciliation admin, SLA, WEB search DEV.

---

## 17. FAKE / REAL

| Preuve | Niveau |
| --- | --- |
| Code, SQL, OBS historiques | STATIC OBSERVED / REAL BOUNDARY PROVEN (traces RECETTE) |
| Tests budget / probe | DETERMINISTIC PROVEN — pas READY FOR REAL |
| LIVE DEV 15 tours | END-TO-END REAL PROVEN sur DEV uniquement |
| Navigateur activité / FinOps | BROWSER OBSERVED DEV |
| Git REAL lecture | NOT OBSERVED (DENIED) |
| Modèle appliqué | NOT ATTESTABLE |
| RECETTE LIVE Cursor | NOT OBSERVED (interdit) |
| Mocks / fixtures | distincts du LIVE ; bilan scale historique = e2e scripté |

Aucune réception RECETTE, qualification globale ou adoption.

---

## 18. Scripts temporaires (contenu intégral)

### 18.1 `.tmp-sfia-review/ml5-c/ml5-c-live-dev-measure.py`

```python
#!/usr/bin/env python3
"""ML5-C LIVE DEV diagnostic measurements. Isolated qualification projects only.

Does not touch RECETTE. Does not create contracts or effect mandates.
Polls identity and activity in parallel with the blocking POST, like the browser.
"""
from __future__ import annotations

import json
import threading
import time
import uuid
import urllib.error
import urllib.request
from http.cookiejar import CookieJar
from pathlib import Path
from urllib.parse import quote

BASE = "http://127.0.0.1:3100"
OUT = Path("/Users/morris/Projects/sfia-wt-next-ml5-consolidation-b/.tmp-sfia-review/ml5-c/live-dev-measures.json")


class Client:
    def __init__(self) -> None:
        self.jar = CookieJar()
        self.opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(self.jar))

    def clone(self) -> "Client":
        other = Client()
        other.jar = self.jar
        other.opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(other.jar))
        return other

    def request(self, method: str, path: str, body: dict | None = None, timeout: int = 180):
        data = None if body is None else json.dumps(body).encode()
        req = urllib.request.Request(
            BASE + path,
            data=data,
            method=method,
            headers={"content-type": "application/json"} if body is not None else {},
        )
        try:
            with self.opener.open(req, timeout=timeout) as res:
                raw = res.read().decode()
                return res.status, json.loads(raw) if raw else {}
        except urllib.error.HTTPError as err:
            raw = err.read().decode()
            try:
                payload = json.loads(raw) if raw else {}
            except json.JSONDecodeError:
                payload = {"raw": raw[:400]}
            return err.code, payload


def wait_qualification(client: Client, project_id: str) -> dict:
    qualification = {}
    for _ in range(40):
        client.request("POST", f"/api/projects/{project_id}/initial-qualification/reconcile")
        st, project = client.request("GET", f"/api/projects/{project_id}")
        qualification = project.get("initialQualification") or {}
        status = str(qualification.get("status") or qualification.get("state") or "")
        if status and status not in {"RUNNING", "PENDING", "IN_PROGRESS", "QUEUED"}:
            return {"http": st, "qualification": qualification, "messageCount": len(project.get("messages") or [])}
        time.sleep(2)
    return {"qualification": qualification, "timeout": True}


def create_project(client: Client, name: str, summary: str) -> dict:
    st, prep = client.request("POST", "/api/preparations")
    if st != 200:
        raise SystemExit(f"prep failed {st} {prep}")
    preparation_id = prep["preparationId"]
    st, patched = client.request(
        "PATCH",
        f"/api/preparations/{preparation_id}",
        {
            "previewName": name,
            "previewSummary": summary,
            "expectedCreationRevision": prep.get("creationRevision", 0),
        },
    )
    if st != 200:
        raise SystemExit(f"preview failed {st} {patched}")
    st, created = client.request(
        "POST",
        f"/api/preparations/{preparation_id}/create-project",
        {
            "expectedCreationRevision": patched.get("creationRevision", prep.get("creationRevision", 0)),
            "projectName": name,
            "previewSummary": summary,
            "idempotencyKey": f"idem_{uuid.uuid4().hex}",
        },
    )
    if st not in (200, 201) or not created.get("projectId"):
        raise SystemExit(f"create failed {st} {created}")
    project_id = created["projectId"]
    q = wait_qualification(client, project_id)
    return {
        "projectId": project_id,
        "preparationId": preparation_id,
        "name": name,
        "qualification": q,
    }


def measured_turn(client: Client, preparation_id: str, project_id: str, content: str, **extra) -> dict:
    key = f"ml5c_{uuid.uuid4().hex[:16]}"
    t0 = time.time()
    polls: list[dict] = []
    stop = threading.Event()
    identity = {"found_at": None, "turnCommandId": None, "first_activity_at": None, "first_activity": None}

    poller = client.clone()

    def follower() -> None:
        turn_id = None
        while not stop.is_set():
            now = time.time()
            if turn_id is None:
                st, payload = poller.request(
                    "GET",
                    f"/api/preparations/{preparation_id}/turns/by-key/{quote(key)}?view=identity",
                    timeout=8,
                )
                polls.append({"t": round(now - t0, 3), "kind": "identity", "http": st, "found": payload.get("found")})
                if st == 200 and payload.get("turnCommandId"):
                    turn_id = payload["turnCommandId"]
                    identity["found_at"] = round(now - t0, 3)
                    identity["turnCommandId"] = turn_id
            if turn_id:
                st, payload = poller.request(
                    "GET",
                    f"/api/projects/{project_id}/turns/{turn_id}/activity",
                    timeout=8,
                )
                events = payload.get("events") or payload.get("items") or []
                polls.append(
                    {
                        "t": round(time.time() - t0, 3),
                        "kind": "activity",
                        "http": st,
                        "n": len(events),
                        "phases": [e.get("phase") for e in events[:8]],
                    }
                )
                if events and identity["first_activity_at"] is None:
                    identity["first_activity_at"] = round(time.time() - t0, 3)
                    first = events[0]
                    identity["first_activity"] = {
                        "phase": first.get("phase"),
                        "summary": (first.get("summary") or "")[:120],
                        "nature": first.get("nature"),
                    }
            time.sleep(0.8)

    thread = threading.Thread(target=follower, daemon=True)
    thread.start()
    status, payload = client.request(
        "POST",
        f"/api/preparations/{preparation_id}/messages",
        {"content": content, "clientTurnKey": key, **extra},
        timeout=180,
    )
    elapsed = round(time.time() - t0, 3)
    stop.set()
    thread.join(timeout=3)
    reply = next(
        (
            m.get("content")
            for m in reversed(payload.get("messages") or [])
            if m.get("role") == "assistant" or m.get("author") == "nora"
        ),
        payload.get("assistantMessage") or "",
    )
    return {
        "http": status,
        "elapsed_s": elapsed,
        "clientTurnKey": key,
        "status": payload.get("status"),
        "turnCommandId": payload.get("turnCommandId") or identity.get("turnCommandId"),
        "operationId": payload.get("operationId"),
        "generationId": payload.get("generationId"),
        "toolCallsObserved": payload.get("toolCallsObserved"),
        "noraMode": payload.get("noraMode"),
        "relation": (payload.get("semanticQualification") or {}).get("cognitiveWorkRelation"),
        "work": payload.get("cognitiveWork"),
        "modelRequested": (payload.get("policy") or {}).get("modelRequested"),
        "effortRequested": (payload.get("policy") or {}).get("effortRequested"),
        "attempts": payload.get("attempts"),
        "identity_found_s": identity.get("found_at"),
        "first_activity_visible_s": identity.get("first_activity_at"),
        "first_activity": identity.get("first_activity"),
        "polls": polls[:40],
        "reply": (reply or "")[:400],
        "error": payload.get("error") or payload.get("errorCategory"),
        "prompt": content[:180],
    }


def main() -> None:
    client = Client()
    report: dict = {
        "base": BASE,
        "started": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
        "turns": [],
        "projects": {},
    }
    st, login = client.request("POST", "/api/dev/login", {"pilot": "a"})
    report["login"] = {"http": st, "pilotId": login.get("pilotId")}
    if st != 200:
        raise SystemExit(f"login failed {st} {login}")

    light = create_project(client, f"ML5C Light {uuid.uuid4().hex[:6]}", "Diagnostic ML5 C projet leger")
    report["projects"]["light"] = light

    scenarios = [
        ("LIGHT_P1_COLD", light, "En une phrase, quel est le nom de ce projet ?", {}),
        ("LIGHT_P1_WARM_1", light, "Réponds uniquement par le nom du projet.", {}),
        ("LIGHT_P1_WARM_2", light, "Quel est le nom de ce projet ? Une phrase.", {}),
        ("LIGHT_P2_1", light, "Identifie le projet courant et l'objectif du cycle actif, sans lancer de réalisation.", {}),
        ("LIGHT_P2_2", light, "Quel cycle est actif sur ce projet ? Réponse courte.", {}),
        (
            "LIGHT_WORK_A",
            light,
            "Identifie les informations déterminantes qui manquent avant une première intervention, sans préparer de contrat ni lancer de réalisation.",
            {"forceNewCognitiveWork": True},
        ),
        (
            "LIGHT_WORK_B",
            light,
            "Sans lancer de réalisation, quels risques d'autorité faut-il borner avant d'autoriser une action externe ?",
            {"forceNewCognitiveWork": True},
        ),
        (
            "LIGHT_P4",
            light,
            "À partir des travaux déjà connus sur ce projet, résume en cinq lignes ce qui est établi et ce qui reste ouvert. Ne lance aucune réalisation.",
            {},
        ),
        (
            "LIGHT_P5",
            light,
            "Poursuis le travail déjà ouvert sur les informations manquantes avant une première intervention. Ne crée pas de nouveau travail si une reprise est possible. Aucune réalisation.",
            {},
        ),
    ]

    for sid, project, prompt, extra in scenarios:
        print(f"RUN {sid}", flush=True)
        row = measured_turn(client, project["preparationId"], project["projectId"], prompt, **extra)
        row["id"] = sid
        row["project"] = project["name"]
        report["turns"].append(row)
        OUT.write_text(json.dumps(report, ensure_ascii=False, indent=2))
        print(json.dumps({k: row[k] for k in ("id", "http", "elapsed_s", "status", "identity_found_s", "first_activity_visible_s", "toolCallsObserved", "modelRequested", "effortRequested", "relation")}, ensure_ascii=False), flush=True)

    extras = [
        (
            "MEDIUM_P1_1",
            "prep_a3d91312-305f-4a45-a40a-89badae7ea9a",
            "proj_0f86844d-8a56-441e-ad9d-853dbf7415a9",
            "Atelier LIVE B f7a0d7",
            "En une phrase, quel est le nom de ce projet ?",
        ),
        (
            "MEDIUM_P1_2",
            "prep_a3d91312-305f-4a45-a40a-89badae7ea9a",
            "proj_0f86844d-8a56-441e-ad9d-853dbf7415a9",
            "Atelier LIVE B f7a0d7",
            "Réponds uniquement par le nom du projet.",
        ),
        (
            "RICH_P1_1",
            "prep_15ae7b43-bbf8-4399-8fa4-8ea1c437fdbb",
            "proj_154814aa-efa1-4ac8-b9fa-400d93ac2e61",
            "EquipLoans Cap 595564f0",
            "En une phrase, quel est le nom de ce projet ?",
        ),
        (
            "RICH_P1_2",
            "prep_15ae7b43-bbf8-4399-8fa4-8ea1c437fdbb",
            "proj_154814aa-efa1-4ac8-b9fa-400d93ac2e61",
            "EquipLoans Cap 595564f0",
            "Réponds uniquement par le nom du projet.",
        ),
        (
            "P3_DOC_COMPARE",
            "prep_7766f47e-74f0-4896-bb41-be693c307705",
            "proj_9beeefaa-10cf-47d3-a6be-1f66c9b22c60",
            "StockTrack Qualif ML5B",
            "Compare les deux révisions disponibles du document de conception StockTrack. Ne crée aucune nouvelle révision et ne lance aucune réalisation.",
        ),
        (
            "P6_GIT_READ",
            "prep_15ae7b43-bbf8-4399-8fa4-8ea1c437fdbb",
            "proj_154814aa-efa1-4ac8-b9fa-400d93ac2e61",
            "EquipLoans Cap 595564f0",
            "Lis uniquement le fichier README du dépôt Git lié, en lecture seule. N'effectue aucune mutation Git, aucun contrat et aucune réalisation.",
        ),
    ]
    for sid, prep, proj, name, prompt in extras:
        print(f"RUN {sid}", flush=True)
        row = measured_turn(client, prep, proj, prompt)
        row["id"] = sid
        row["project"] = name
        report["turns"].append(row)
        OUT.write_text(json.dumps(report, ensure_ascii=False, indent=2))
        print(json.dumps({k: row[k] for k in ("id", "http", "elapsed_s", "status", "identity_found_s", "first_activity_visible_s", "toolCallsObserved", "modelRequested", "effortRequested", "relation")}, ensure_ascii=False), flush=True)

    report["finished"] = time.strftime("%Y-%m-%dT%H:%M:%S%z")
    OUT.write_text(json.dumps(report, ensure_ascii=False, indent=2))
    print("DONE", OUT, flush=True)


if __name__ == "__main__":
    main()
```

### 18.2 `.tmp-sfia-review/ml5-b-protection-residual.mts`

```typescript
/**
 * Temporary isolated residual check. Not part of the received web tree.
 * No network. No RECETTE mutation.
 */
import { createHash } from "node:crypto";
import {
  bindCognitiveResourceGuard,
  commitProviderEmission,
  currentCognitiveResourceGuard,
  markProviderEmissionUncertain,
  reserveHttpEmission,
  runWithProviderEmissionStore,
  __resetProviderEmissionFrontierForTests,
} from "../projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts";
import { settleHoldResources } from "../projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts";

const TEST_KEY = "sk-test-protection-residual-aaaa";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

function reserve() {
  return reserveHttpEmission({
    url: "https://api.openai.com/v1/responses",
    method: "POST",
    body: JSON.stringify({
      model: "gpt-6-luna",
      reasoning: { effort: "medium" },
      sfia_native_input_tokens: 80,
      max_output_tokens: 40,
    }),
    env: process.env,
  });
}

function withEnv<T>(fn: () => T): T {
  const prev = { ...process.env };
  process.env.STUDIO_LANE = "DEV";
  process.env.OPENAI_API_KEY = TEST_KEY;
  process.env.SFIA_OPENAI_EXPECTED_KEY_FP = TEST_FP;
  try {
    return fn();
  } finally {
    for (const key of Object.keys(process.env)) {
      if (!(key in prev)) delete process.env[key];
    }
    Object.assign(process.env, prev);
    __resetProviderEmissionFrontierForTests();
  }
}

const results: Record<string, unknown> = {};

results.httpErrorKeepsUncertaintyAndAllowsNext = withEnv(() =>
  runWithProviderEmissionStore(() => {
    bindCognitiveResourceGuard({ inputTokens: 0, outputTokens: 0, segmentCalls: 0 });
    const first = reserve();
    if (!first.ok) return { first };
    commitProviderEmission({
      attemptId: first.attemptId,
      reservedSlots: 1,
      reservedInputTokens: first.reservedInputTokens,
      reservedOutputTokens: first.reservedOutputTokens,
      httpError: true,
    });
    const after = currentCognitiveResourceGuard();
    const second = reserve();
    return {
      unknownUnreconciled: after?.unknownUnreconciled ?? null,
      uncertainTokens: after?.uncertainTokens ?? null,
      measuredThisRun: after?.measuredThisRun ?? null,
      secondOk: second.ok,
      secondReason: second.ok ? null : second.reason,
    };
  }),
);

results.unmeasuredSuccessStillBlocks = withEnv(() =>
  runWithProviderEmissionStore(() => {
    bindCognitiveResourceGuard({ inputTokens: 0, outputTokens: 0, segmentCalls: 0 });
    const first = reserve();
    if (!first.ok) return { first };
    commitProviderEmission({
      attemptId: first.attemptId,
      reservedSlots: 1,
    });
    const second = reserve();
    return {
      unknownUnreconciled: currentCognitiveResourceGuard()?.unknownUnreconciled ?? null,
      secondOk: second.ok,
      secondReason: second.ok ? null : second.reason,
    };
  }),
);

results.timeoutStillBlocks = withEnv(() =>
  runWithProviderEmissionStore(() => {
    bindCognitiveResourceGuard({ inputTokens: 0, outputTokens: 0, segmentCalls: 0 });
    const first = reserve();
    if (!first.ok) return { first };
    markProviderEmissionUncertain({ attemptId: first.attemptId });
    const second = reserve();
    return {
      unknownUnreconciled: currentCognitiveResourceGuard()?.unknownUnreconciled ?? null,
      secondOk: second.ok,
      secondReason: second.ok ? null : second.reason,
    };
  }),
);

results.successfulRetryDoesNotRefundUncertainty = withEnv(() =>
  runWithProviderEmissionStore(() => {
    bindCognitiveResourceGuard({ inputTokens: 0, outputTokens: 0, segmentCalls: 0 });
    const first = reserve();
    if (!first.ok) return { first };
    commitProviderEmission({
      attemptId: first.attemptId,
      reservedSlots: 1,
      reservedInputTokens: first.reservedInputTokens,
      reservedOutputTokens: first.reservedOutputTokens,
      httpError: true,
    });
    const afterError = currentCognitiveResourceGuard()?.uncertainTokens ?? null;
    const second = reserve();
    if (!second.ok) return { second };
    commitProviderEmission({
      attemptId: second.attemptId,
      reservedSlots: 1,
      measuredInputTokens: 80,
      measuredOutputTokens: 12,
    });
    const afterSuccess = currentCognitiveResourceGuard();
    return {
      uncertainAfterError: afterError,
      uncertainAfterSuccess: afterSuccess?.uncertainTokens ?? null,
      measuredAfterSuccess: afterSuccess?.measuredThisRun ?? null,
      unknownUnreconciled: afterSuccess?.unknownUnreconciled ?? null,
    };
  }),
);

results.httpErrorStillHonorsTokenCeiling = withEnv(() =>
  runWithProviderEmissionStore(() => {
    process.env.SFIA_COGNITIVE_MAX_TOKENS = "12200";
    bindCognitiveResourceGuard({ inputTokens: 50, outputTokens: 0, segmentCalls: 0 });
    const first = reserve();
    if (!first.ok) return { firstOk: false, reason: first.reason };
    commitProviderEmission({
      attemptId: first.attemptId,
      reservedSlots: 1,
      reservedInputTokens: first.reservedInputTokens,
      reservedOutputTokens: first.reservedOutputTokens,
      httpError: true,
    });
    const second = reserve();
    return {
      firstOk: true,
      secondOk: second.ok,
      secondReason: second.ok ? null : second.reason,
      uncertainTokens: currentCognitiveResourceGuard()?.uncertainTokens ?? null,
    };
  }),
);

results.durableHttpErrorWithoutUsageStaysUnknown = settleHoldResources(
  {
    inputTokens: 0,
    outputTokens: 0,
    segmentCalls: 0,
    emissionHolds: [
      {
        emissionId: "att_http_error",
        branchId: "root-1",
        phase: "RESERVED",
        reservedInput: 80,
        reservedOutput: 40,
        measuredInput: null,
        measuredOutput: null,
        incorporated: false,
      },
    ],
  },
  {
    emissionId: "att_http_error",
    phase: "SETTLED",
    measuredInput: null,
    measuredOutput: null,
  },
);

console.log(JSON.stringify(results, null, 2));
```

Bruts : `.tmp-sfia-review/ml5-c/live-dev-measures.json`, `live-obs-splits.json`, `recette-historical-turns.txt`, `protection-residual.json`.

---

## 19. Réserves et décisions Morris attendues

Réserves maintenues : ATLAS-011, ATLAS-018, inventaire 2/3, Playwright ATLAS-007, six échecs d’intégration, quatre révocations C4, C18 productionInstruction, `tcmd_28d7af57` UNKNOWN, isolation cookies, modèle appliqué UNVERIFIED, escalade et délégation LIVE non démontrées, code HTTP S4 non conservé, Git REAL P6 non lu, latence Atlas 24 s non départagée en sous-étapes, FinOps 0 % complet, test snapshot HTTP 1 échec, `SFIA_SOURCE_SHA` RECETTE périmé.

Décisions attendues après revue indépendante :
1. GO / NO GO du macro-lot correctif C unique décrit §16
2. Priorité instrumentation vs statut UNKNOWN vs capture modèle
3. Autoriser ou non une livraison RECETTE ultérieure, hors de ce cycle

Prochain GO : macro-lot correctif C, après revue indépendante. Pas d’ouverture D, pas de promotion, pas d’adoption.

---

## 20. Contrôles de fin de cycle (avant publication handoff)

- git status projet : `?? .tmp-sfia-review/` seulement
- git diff --stat / --name-status : vides
- origin/main : `9d714b9728afd8a0b5097a42622f162cb8a2211f`
- DEV :3100 build `Suu_RreBKIgIGJta0f0d0`
- RECETTE :3200 build `0ViqPa3tojKxc3S6Un-ND`, 620 tours inchangés
- Aucun effet externe non autorisé

Handoff : publication bornée `sfia/review-handoff` uniquement, après ce pack.
