# TRA-01 — Ensemble 1 — Socle de traçabilité, observabilité et FinOps

Date : 14/12/2026, 14:10 Europe/Paris.
Cycle : 8 — Delivery. Typologie EVOL. Profil Critical.
Verdict : **READY WITH RESERVES**.

Le socle est construit, publié et servi sur DEV. Il ne termine pas TRA-01. Activité LIVE et la refonte Consommation ne sont pas construites. B1 et B2 restent ouverts. N08 NOT RUN. NO RELEASE. NOT ADOPTED.

## 1. Git Truth

| Élément | Valeur |
| --- | --- |
| Remote | `https://github.com/mcleland147/sfia-workspace.git` |
| Branche | `feat/next-observability-finops` |
| Départ | `14edcfaea282607a03555ce6a3bd49052f2a756e` |
| Baseline main | `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d` |
| Commit technique | `eb6b5c916bdefb3b32ddead6566fd05c85e73d3e` |
| Pointe publiée | `a5f4d3f4d0bb04e8a2573da9a07da3808ff74e36` |
| Arbre web construit | `d5185ecca386564925c44621b2e8b31581dcd162` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-observability-finops` |
| Push | fast-forward `14edcfaea..a5f4d3f4d` |

Le runtime DEV a été construit depuis `eb6b5c916`. Le commit de pointe ne change que `delivery-history.md` et `suivi-construction.md`. L'arbre web servi est celui de `eb6b5c916`.

## 2. Sources

Contrat physique v0.2, blob `f616497e530066c009174ad5eee6ca0362205380`.
Cartographie `a1d8eaf3359e2387956868b501e9b180df75b00d`.
Dossier de conception `8e15adec1d674fc4e745d95b73f0331c41c32cbd`.
P1, P2 et P3 sont appliqués. Aucune décision Morris n'est réécrite.

## 3. Préflight

SDK déclaré : `@openai/agents` `^0.21.0`. Aucun appel fournisseur. Le `RunResult` parent n'est pas traité comme une preuve que les tokens enfant en sont exclus. Les tentatives HTTP reçoivent le `branchId` de l'invocation qui les ouvre. Après fusion, le parent voit les tentatives enfant dans son store. Le writer ne les additionne pas à l'agrégat parent : l'agrégat ambigu devient `DETAIL`, les mesures natives de la branche courante restent `CONTRIBUTION`.

Schéma effectif avant migration : `032_human_expression_anchor`. Quatre colonnes nullables suffisent. Aucune nouvelle table. Aucun advisory lock. L'unicité existante de `idempotency_key` et une transaction d'insert courte portent l'atomicité.

Le préflight ne bloque pas P1–P3.

## 4. Modèle physique

Migration `033_provider_usage_accounting_scope.sql` :

```sql
ALTER TABLE provider_usage_observations
  ADD COLUMN IF NOT EXISTS accounting_scope_id text,
  ADD COLUMN IF NOT EXISTS accounting_role text,
  ADD COLUMN IF NOT EXISTS observed_at timestamptz,
  ADD COLUMN IF NOT EXISTS observation_context jsonb;

ALTER TABLE provider_usage_observations
  DROP CONSTRAINT IF EXISTS provider_usage_observations_accounting_role_chk;

ALTER TABLE provider_usage_observations
  ADD CONSTRAINT provider_usage_observations_accounting_role_chk
  CHECK (accounting_role IS NULL OR accounting_role IN ('CONTRIBUTION', 'DETAIL'));

CREATE INDEX IF NOT EXISTS provider_usage_observations_lane_accounting_scope_idx
  ON provider_usage_observations (lane, accounting_scope_id)
  WHERE accounting_scope_id IS NOT NULL;
```

Index justifié par la lecture par scope. Le plan n'a pas été comparé à une requête de production réelle au-delà de la qualification jetable. Pas de NOT NULL, pas de défaut, pas de backfill.

`observation_context` est la version 1 allowlistée dans `observation-context.ts`. Un secret dans un identifiant est rejeté. Le texte de prompt, l'audio et les documents n'ont pas de champ.

## 5. Comptabilisation

`usage-accounting.ts` :

- clé `finops-obs-v3` : lane, scope, slot, réponse fournisseur. Pas le travail, pas le segment, pas le montant.
- rejeu v2 : si la clé historique existe, pas de seconde ligne.
- `DETAIL` exclu des totaux par `isBillableFinOpsObservationRow`.
- les détails portent aussi `HTTP_ATTEMPT_CORRELATION_ONLY` pour qu'un lecteur ancien ne les additionne pas.
- une couverture producteur `PARTIAL` n'est plus relevée à `KNOWN` par le calculateur.
- `SERVICE_SESSION` pour la dictée.
- `recordSpecialistRunUsage` écrit avant la réduction à `finalOutput`.

Un segment FinOps qui mélange plusieurs modèles affiche « Mixte — ventilation non établie », plus le modèle de la première ligne.

## 6. Producteurs

| Producteur | Scope | Rôle | Mesure |
| --- | --- | --- | --- |
| Nora | `inv:<invocation>` ou `gen:<generation>` | CONTRIBUTION, ou DETAIL si une autre branche est dans le store | usage SDK ou mesure native de branche |
| Spécialiste | `msn:<missionId>` | CONTRIBUTION de son propre run | RunResult enfant, même si le texte n'est pas récupéré |
| Dictée | `dict:<sessionId>` | CONTRIBUTION, DETAIL si substituée | PCM accepté, durée audio dérivée, durée de session |
| WEB | scope du hook | CONTRIBUTION | `webSearchRequests` si attesté, frais hors tarif |
| Embeddings | `emb:<attemptId>` | CONTRIBUTION | tokens ou null, modèle appliqué non recopié |
| Vision | `vision:<attemptId>` | CONTRIBUTION | modèle appliqué seulement si la réponse l'expose |
| Jugement borné | clé existante | CONTRIBUTION | modèle appliqué laissé null |

GitHub et Cursor ne gagnent pas de ligne financière. Le hold durable reçoit `accountingScopeId` en plus de `branchId`. Les phases et les plafonds ne changent pas.

## 7. Allocation et capitalisation

Avant l'invocation, un événement `allocation.admission` enregistre la proposition encore présente, le couple admis et les codes de politique. Après la réponse, `allocation.proposal` enregistre une proposition réellement émise, avant qu'une qualification suivante puisse l'effacer de l'état courant. La politique n'est pas modifiée.

La capitalisation D4 émet `d4.capitalisation` avec le nombre de propositions et d'écritures. Pas le texte. Pas d'obligation nouvelle d'écrire.

## 8. Logs et lecture

`SFIA_OBS` accepte `parent_operation_id`, `work_id`, `invocation_id`, `mission_id`, `accounting_scope_id`. `queryObsByCorrelation` lit une seule de ces identités dans le journal de la lane. Rétention 14 jours inchangée.

`appendActivityEvent` prend la dernière séquence avec `ORDER BY sequence DESC LIMIT 1`. Sur DEV, le plan est un index-only scan backward, coût 0,28..6,30 pour une ligne absente. Aucune latence applicative avant/après n'a été mesurée.

Les routes d'activité et FinOps ne sont pas refondues. Le filtre billable et le libellé de modèle mixte corrigent le contrat de donnée lu par les surfaces actuelles.

## 9. Matrice de disponibilité

| Donnée | Producteur | Stockage | Qualité | LIVE | FinOps |
| --- | --- | --- | --- | --- | --- |
| Scope et rôle | writer | ledger | AVAILABLE pour les nouvelles lignes | NOT APPLICABLE | AVAILABLE |
| Lignes historiques | inchangé | ledger | PARTIAL, rôle null | NOT APPLICABLE | AVAILABLE selon l'ancienne sémantique |
| Mission spécialiste | cognitive-mission | ledger + activité si le tour est connu | PARTIAL, pas de preuve LIVE | PARTIAL | AVAILABLE |
| Proposition / admission | run-nora-cognitive-turn | nora_activity_events | AVAILABLE si le tour a un identifiant | AVAILABLE | PARTIAL |
| Capitalisation | service.ts | activité, comptes seulement | PARTIAL | AVAILABLE | NOT APPLICABLE |
| Dictée audio / session | composer-dictation | contexte v1 | PARTIAL, tarif non revérifié | NOT APPLICABLE | AVAILABLE |
| WEB searches | public-web-search | contexte v1 | PARTIAL si le nombre manque | PARTIAL | AVAILABLE |
| Modèle appliqué | réponses fournisseur | ledger | UNKNOWN sauf attestation | PARTIAL | PARTIAL |
| Cursor / GitHub coût | non exposé | — | UNKNOWN | NOT APPLICABLE | NOT APPLICABLE |
| Agrégat parent ambigu | writer | DETAIL | PARTIAL, non additionné | NOT APPLICABLE | AVAILABLE |

## 10. Preuves

| Contrôle | Résultat |
| --- | --- |
| Postgres jetable 001→033 | PASS. Ligne historique scope/role null. |
| DEV `sfia_next_dev` | 033 appliquée. 2398 observations avant et après. 0 rôle rétroactif. |
| Sauvegarde DEV | `/tmp/tra01-dev-before-033-20261214-140227.dump`, SHA-256 `1839c52be2747640874994040a9cf9b22e6e01e7a34db7ac074cdd69a9493813`, 4002543 octets. Restauration non exécutée. |
| `sfia_next_e2e` | 033 appliquée. Base de test du conteneur DEV, pas RECETTE. |
| RECETTE | colonne absente. Port 3200, pid 39419 inchangé. |
| `tra01-accounting-scope.test.ts` | PASS |
| `ml5-e03-usage-accounting.test.ts` | PASS |
| `ml5-finops-usage-projection.test.ts` | PASS |
| `cognitive-mission.test.ts` | PASS |
| `ml3-composer-dictation-session.test.ts` | PASS |
| `observability.test.ts` | PASS |
| `ml5-e03-usage-idempotence.pg.test.ts` et `finops-probe-attribution.pg.test.ts` | 11 PASS |
| Corrélation HTTP | 2 PASS. 1 échec préexistant : le test attend 0 tentative tant que l'émission est seulement réservée ; le code d'origine de la branche renvoie déjà 1. |
| `next build` | PASS. BUILD_ID `LDE1upXkEsj2fahHtGYI3`. |
| DEV `/login` | HTTP 200. |
| RECETTE `/login` | HTTP 200. |
| Navigateur des surfaces activité et consommation | NOT RUN au-delà de la réponse HTTP. |
| Appel OpenAI, GitHub métier, dispatch Cursor | NOT RUN. |

## 11. AC01–AC12

| Critère | Statut |
| --- | --- |
| AC01 corrélation | PARTIAL. Identités posées à la frontière. Pas de parcours LIVE rejoué. |
| AC02 parent/enfant | PARTIAL. Le code écrit l'enfant avant `finalOutput` et sépare les branches. Pas de double runner LIVE. |
| AC03 non-double comptage | PASS déterministe sur le filtre de branche et le rôle DETAIL. |
| AC04 résilience | PARTIAL. Idempotence PG PASS. Pas de nouveau scénario de crash. |
| AC05 allocation | PARTIAL. Faits d'activité. Politique inchangée. Comportement cognitif non prouvé. |
| AC06 capitalisation | PARTIAL. Comptes d'effet. Pertinence non prouvée. |
| AC07 annexes | PASS sur la structuration dictée, WEB, vision, embeddings, probes inchangés dans leur claim. Cursor et GitHub restent UNKNOWN. |
| AC08 diagnostic | PARTIAL. Lecture bornée par identité. Pas de campagne d'incident. |
| AC09 contrats de lecture | PASS sur le filtre et le modèle mixte. Pas de refonte UI. |
| AC10 compatibilité | PASS sur la migration jetable, DEV, le décompte et le marqueur de rollback. Restauration non exercée. |
| AC11 sécurité | PARTIAL. Refus d'un identifiant secret dans le contexte. Pas de nouveau test inter-projets. |
| AC12 performance | PARTIAL. Plan SQL observé. Pas de latence avant/après. Aucune génération IA ajoutée pour observer. |

## 12. Fichiers

Créés :

- `projects/sfia-studio-next/web/src/db/migrations/033_provider_usage_accounting_scope.sql`
- `projects/sfia-studio-next/web/src/domains/conversation/observation-context.ts`
- `projects/sfia-studio-next/web/tests/unit/tra01-accounting-scope.test.ts`
- `projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md`

Modifiés : 20 fichiers au commit technique, puis 2 documents au commit de pointe. `git diff --stat 14edcfaea..eb6b5c916` : 24 fichiers, +1253 / −93, avant le commit documentaire de BUILD_ID.

Diff stat du commit technique :

```
 delivery-history.md                         |   4 +
 web/scripts/db-migrate.sh                   |   3 +-
 web/src/db/schema.ts                        |  11 +
 activity-projection.ts                      |   7 +-
 bounded-judgment.ts                         |   3 +-
 cognitive-mission.ts                        |  56 ++-
 cognitive-work.ts                           |   2 +
 composer-dictation-session.ts               |  66 +++-
 nora-adapter.ts                             |  12 +
 provider-emission-frontier.ts               |  25 ++
 public-web-search-frontier.ts               |  18 +-
 run-nora-cognitive-turn.ts                  |  51 +++
 service.ts                                  |  25 ++
 usage-accounting.ts                         | 411 +++++++++++++++++++--
 document-vision-punctual.ts                 |  55 ++-
 usage-projection.ts                         |  16 +
 usage-read-service.ts                       |   6 +-
 derived-embedding-service.ts                |  80 ++--
 observability.ts                            |  74 ++++
 ml5-http-attempt-finops-correlation.test.ts |   7 +
```

Les fichiers créés complets sont dans le commit `eb6b5c916` aux chemins ci-dessus. Le suivi et l'historique de livraison de pointe sont dans `a5f4d3f4d`.

## 13. Runtime

| Champ | Valeur |
| --- | --- |
| URL | `http://127.0.0.1:3100` |
| PID | 6738, listener node 6777 |
| Lane | DEV |
| BUILD_ID | `LDE1upXkEsj2fahHtGYI3` |
| Version | `0.0.0-dev` |
| Schéma DEV | 033 |
| Base | `sfia_next_dev` sur `sfia-next-dev-pg`, port hôte 5433 |
| RECETTE | protégée, schéma sans la colonne, pid 39419, port 3200 |

Le mode d'effet Cursor observé au démarrage qualify est celui déjà présent dans l'environnement local DEV. Il n'a pas été modifié par ce cycle. Aucun dispatch n'a été lancé.

## 14. Réserves

1. Pas de mesure de latence avant/après. Seul le plan de la dernière séquence est observé.
2. Le total parent peut être partiel quand l'agrégat SDK est ambigu. C'est voulu : on ne double pas.
3. Le modèle appliqué reste souvent non attesté.
4. Le tarif dictée 0,017 USD/min n'est pas revérifié.
5. B1 et B2 ne sont pas qualifiés sur un comportement LIVE.
6. Restauration de la sauvegarde DEV non exécutée.
7. Le test « 0 tentative tant que réservée » échoue déjà sur le code d'origine.
8. Pas de parcours navigateur des écrans activité et consommation.

## 15. Hors de cet ensemble

Activité LIVE : NOT IMPLEMENTED.
Consommation et coûts : refonte NOT STARTED.
N08 : NOT RUN.
ML5 : OPEN.
R5 : IN PROGRESS.
R6 : NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.

Aucune décision Morris supplémentaire n'est requise pour lire ce socle. La suite est la revue ChatGPT, puis la conception UX d'Activité LIVE. Pas de construction de cette interface dans ce cycle.

## 16. Contenu des fichiers créés

### 033_provider_usage_accounting_scope.sql

```sql
-- TRA-01 P1/P3 — additive ledger extension.
-- Historical rows stay NULL. No backfill, no NOT NULL, no invented defaults.

ALTER TABLE provider_usage_observations
  ADD COLUMN IF NOT EXISTS accounting_scope_id text,
  ADD COLUMN IF NOT EXISTS accounting_role text,
  ADD COLUMN IF NOT EXISTS observed_at timestamptz,
  ADD COLUMN IF NOT EXISTS observation_context jsonb;

ALTER TABLE provider_usage_observations
  DROP CONSTRAINT IF EXISTS provider_usage_observations_accounting_role_chk;

ALTER TABLE provider_usage_observations
  ADD CONSTRAINT provider_usage_observations_accounting_role_chk
  CHECK (accounting_role IS NULL OR accounting_role IN ('CONTRIBUTION', 'DETAIL'));

CREATE INDEX IF NOT EXISTS provider_usage_observations_lane_accounting_scope_idx
  ON provider_usage_observations (lane, accounting_scope_id)
  WHERE accounting_scope_id IS NOT NULL;
```

### observation-context.ts

```ts
/**
 * TRA-01 — versioned observation context stored on the FinOps ledger.
 * Bounded allowlist. Never prompts, audio, documents, or credentials.
 */

export const OBSERVATION_CONTEXT_VERSION = 1 as const;

const ACTORS = new Set(["NORA", "SPECIALIST", "STUDIO", "UNKNOWN"]);
const MODES = new Set(["LIVE", "SUBSTITUTED", "UNKNOWN"]);
const CONTACTS = new Set(["NONE", "CONFIRMED", "UNCERTAIN", "UNKNOWN"]);
const ATTRIBUTIONS = new Set(["EXACT", "PARTIAL", "UNATTRIBUTED", "CONFLICT"]);
const BASES = new Set([
  "NATIVE_REQUEST",
  "SDK_REQUEST_DETAIL",
  "SDK_RUN_AGGREGATE",
  "NATIVE_PARTIAL",
  "SERVICE_SESSION",
  "HOLD_RECONCILIATION",
  "CORRELATION",
  "UNKNOWN",
]);
const COVERAGES = new Set(["COMPLETE", "PARTIAL", "UNKNOWN"]);
const DETAIL_REASONS = new Set([
  "ATTEMPT_CORRELATION",
  "DURATION_ONLY",
  "CONTROL_AGGREGATE",
  "SUPERSEDED_REPRESENTATION",
  "SUBSTITUTED",
  "NO_CONTACT",
  "OVERLAP_UNRESOLVED",
]);

export type ObservationActor = "NORA" | "SPECIALIST" | "STUDIO" | "UNKNOWN";
export type AccountingRole = "CONTRIBUTION" | "DETAIL";

export type ObservationContextV1 = {
  version: typeof OBSERVATION_CONTEXT_VERSION;
  mode: "LIVE" | "SUBSTITUTED" | "UNKNOWN";
  actor: ObservationActor;
  operationId?: string;
  parentOperationId?: string;
  invocationId?: string;
  parentInvocationId?: string;
  branchId?: string;
  missionId?: string;
  sessionId?: string;
  providerRequestId?: string;
  startedAt?: string;
  endedAt?: string;
  runtime?: { sourceSha?: string; buildId?: string };
  contact: "NONE" | "CONFIRMED" | "UNCERTAIN" | "UNKNOWN";
  attribution: "EXACT" | "PARTIAL" | "UNATTRIBUTED" | "CONFLICT";
  basis:
    | "NATIVE_REQUEST"
    | "SDK_REQUEST_DETAIL"
    | "SDK_RUN_AGGREGATE"
    | "NATIVE_PARTIAL"
    | "SERVICE_SESSION"
    | "HOLD_RECONCILIATION"
    | "CORRELATION"
    | "UNKNOWN";
  coverage: "COMPLETE" | "PARTIAL" | "UNKNOWN";
  expectedEmissions?: number | null;
  observedEmissions?: number | null;
  measurementProvenance?: {
    tokens?: "PROVIDER" | "SDK" | "HOLD" | "UNAVAILABLE";
    modelApplied?: "PROVIDER_RESPONSE" | "PROVIDER_SESSION" | "UNAVAILABLE";
    effortApplied?: "PROVIDER_RESPONSE" | "UNAVAILABLE";
  };
  admitted?: { model?: string; effort?: string };
  serviceMeasures?: {
    audioBytes?: number | null;
    audioDurationMs?: number | null;
    audioBasis?: "PCM_ACCEPTED" | "PCM_SENT" | "PROVIDER_REPORTED";
    webSearchRequests?: number | null;
    webSearchBasis?: "PROVIDER_TOOL_USAGE" | "UNAVAILABLE";
    sessionOutcome?: "SUCCEEDED" | "PARTIAL" | "CANCELLED" | "FAILED" | "EXPIRED" | "UNKNOWN";
  };
  detailReason?:
    | "ATTEMPT_CORRELATION"
    | "DURATION_ONLY"
    | "CONTROL_AGGREGATE"
    | "SUPERSEDED_REPRESENTATION"
    | "SUBSTITUTED"
    | "NO_CONTACT"
    | "OVERLAP_UNRESOLVED";
  supersedesObservationId?: string;
};

const SECRET =
  /sk-[a-zA-Z0-9]{8,}|ghp_[A-Za-z0-9]{10,}|github_pat_|bearer\s+|api[_-]?key|password|cookie/i;

function boundId(value: unknown, max = 160): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > max || SECRET.test(trimmed)) return undefined;
  return trimmed;
}

function finiteNonNegative(value: unknown): number | null | undefined {
  if (value == null) return value === null ? null : undefined;
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) return undefined;
  return value;
}

function enumValue<T extends string>(value: unknown, allowed: Set<string>): T | undefined {
  if (typeof value !== "string" || !allowed.has(value)) return undefined;
  return value as T;
}

/** Returns a stored context, or null when the payload is not the v1 allowlist. */
export function parseObservationContext(input: unknown): ObservationContextV1 | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const raw = input as Record<string, unknown>;
  if (raw.version !== 1) return null;
  const mode = enumValue<ObservationContextV1["mode"]>(raw.mode, MODES);
  const actor = enumValue<ObservationActor>(raw.actor, ACTORS);
  const contact = enumValue<ObservationContextV1["contact"]>(raw.contact, CONTACTS);
  const attribution = enumValue<ObservationContextV1["attribution"]>(raw.attribution, ATTRIBUTIONS);
  const basis = enumValue<ObservationContextV1["basis"]>(raw.basis, BASES);
  const coverage = enumValue<ObservationContextV1["coverage"]>(raw.coverage, COVERAGES);
  if (!mode || !actor || !contact || !attribution || !basis || !coverage) return null;

  const context: ObservationContextV1 = {
    version: 1,
    mode,
    actor,
    contact,
    attribution,
    basis,
    coverage,
  };
  const operationId = boundId(raw.operationId);
  const parentOperationId = boundId(raw.parentOperationId);
  const invocationId = boundId(raw.invocationId);
  const parentInvocationId = boundId(raw.parentInvocationId);
  const branchId = boundId(raw.branchId);
  const missionId = boundId(raw.missionId);
  const sessionId = boundId(raw.sessionId);
  const providerRequestId = boundId(raw.providerRequestId);
  if (operationId) context.operationId = operationId;
  if (parentOperationId) context.parentOperationId = parentOperationId;
  if (invocationId) context.invocationId = invocationId;
  if (parentInvocationId) context.parentInvocationId = parentInvocationId;
  if (branchId) context.branchId = branchId;
  if (missionId) context.missionId = missionId;
  if (sessionId) context.sessionId = sessionId;
  if (providerRequestId) context.providerRequestId = providerRequestId;

  const startedAt = boundId(raw.startedAt, 40);
  const endedAt = boundId(raw.endedAt, 40);
  if (startedAt) context.startedAt = startedAt;
  if (endedAt) context.endedAt = endedAt;

  if (raw.runtime && typeof raw.runtime === "object") {
    const runtime = raw.runtime as Record<string, unknown>;
    const sourceSha = boundId(runtime.sourceSha, 80);
    const buildId = boundId(runtime.buildId, 80);
    if (sourceSha || buildId) {
      context.runtime = {};
      if (sourceSha) context.runtime.sourceSha = sourceSha;
      if (buildId) context.runtime.buildId = buildId;
    }
  }

  const expected = finiteNonNegative(raw.expectedEmissions);
  const observed = finiteNonNegative(raw.observedEmissions);
  if (expected !== undefined) context.expectedEmissions = expected;
  if (observed !== undefined) context.observedEmissions = observed;

  const detailReason = enumValue<NonNullable<ObservationContextV1["detailReason"]>>(
    raw.detailReason,
    DETAIL_REASONS,
  );
  if (detailReason) context.detailReason = detailReason;
  const supersedes = boundId(raw.supersedesObservationId);
  if (supersedes) context.supersedesObservationId = supersedes;

  if (raw.admitted && typeof raw.admitted === "object") {
    const admitted = raw.admitted as Record<string, unknown>;
    const model = boundId(admitted.model, 80);
    const effort = boundId(admitted.effort, 40);
    if (model || effort) {
      context.admitted = {};
      if (model) context.admitted.model = model;
      if (effort) context.admitted.effort = effort;
    }
  }

  if (raw.serviceMeasures && typeof raw.serviceMeasures === "object") {
    const measures = raw.serviceMeasures as Record<string, unknown>;
    const audioBytes = finiteNonNegative(measures.audioBytes);
    const audioDurationMs = finiteNonNegative(measures.audioDurationMs);
    const webSearchRequests = finiteNonNegative(measures.webSearchRequests);
    const audioBasis = enumValue<"PCM_ACCEPTED" | "PCM_SENT" | "PROVIDER_REPORTED">(
      measures.audioBasis,
      new Set(["PCM_ACCEPTED", "PCM_SENT", "PROVIDER_REPORTED"]),
    );
    const webSearchBasis = enumValue<"PROVIDER_TOOL_USAGE" | "UNAVAILABLE">(
      measures.webSearchBasis,
      new Set(["PROVIDER_TOOL_USAGE", "UNAVAILABLE"]),
    );
    const sessionOutcome = enumValue<
      NonNullable<NonNullable<ObservationContextV1["serviceMeasures"]>["sessionOutcome"]>
    >(
      measures.sessionOutcome,
      new Set(["SUCCEEDED", "PARTIAL", "CANCELLED", "FAILED", "EXPIRED", "UNKNOWN"]),
    );
    const serviceMeasures: NonNullable<ObservationContextV1["serviceMeasures"]> = {};
    if (audioBytes !== undefined) serviceMeasures.audioBytes = audioBytes;
    if (audioDurationMs !== undefined) serviceMeasures.audioDurationMs = audioDurationMs;
    if (audioBasis) serviceMeasures.audioBasis = audioBasis;
    if (webSearchRequests !== undefined) serviceMeasures.webSearchRequests = webSearchRequests;
    if (webSearchBasis) serviceMeasures.webSearchBasis = webSearchBasis;
    if (sessionOutcome) serviceMeasures.sessionOutcome = sessionOutcome;
    if (Object.keys(serviceMeasures).length > 0) context.serviceMeasures = serviceMeasures;
  }

  return context;
}

export function accountingScopeFromInvocation(invocationId: string | null | undefined): string | null {
  const id = invocationId?.trim();
  if (!id) return null;
  return `inv:${id}`;
}
```

### tra01-accounting-scope.test.ts

```ts
import { describe, expect, it } from "vitest";
import {
  attemptsIncludeForeignBranch,
  buildAccountingIdempotencyKey,
  selectAccountingAttempts,
} from "@/domains/conversation/usage-accounting";
import { parseObservationContext } from "@/domains/conversation/observation-context";
import {
  finOpsSliceModelLabel,
  isBillableFinOpsObservationRow,
} from "@/domains/finops/usage-projection";
import type { HttpAttemptSnapshot } from "@/domains/conversation/provider-emission-frontier";

function attempt(partial: Partial<HttpAttemptSnapshot> & { attemptId: string }): HttpAttemptSnapshot {
  return {
    state: "COMMITTED",
    kind: "http.responses",
    campaignId: null,
    modelHint: null,
    urlHost: "api.openai.com",
    usageState: "MEASURED",
    measuredInputTokens: null,
    measuredOutputTokens: null,
    measuredTotalTokens: null,
    measuredCachedInputTokens: null,
    measuredReasoningTokens: null,
    providerResponseId: null,
    ...partial,
  };
}

describe("TRA-01 accounting scope", () => {
  it("keeps a v3 key stable when work attribution arrives later", () => {
    const first = buildAccountingIdempotencyKey({
      lane: "DEV",
      accountingScopeId: "inv:parent",
      slot: "contribution:aggregate",
    });
    const replay = buildAccountingIdempotencyKey({
      lane: "DEV",
      accountingScopeId: "inv:parent",
      slot: "contribution:aggregate",
    });
    expect(first).toBe(replay);
    expect(first).not.toBe(
      buildAccountingIdempotencyKey({
        lane: "DEV",
        accountingScopeId: "msn:child",
        slot: "contribution:aggregate",
      }),
    );
  });

  it("does not treat another branch as part of the current scope", () => {
    const attempts = [
      attempt({ attemptId: "parent", branchId: "inv-parent" }),
      attempt({ attemptId: "child", branchId: "inv-child" }),
      attempt({ attemptId: "legacy" }),
    ];
    expect(selectAccountingAttempts(attempts, "inv-parent").map((row) => row.attemptId)).toEqual([
      "parent",
      "legacy",
    ]);
    expect(attemptsIncludeForeignBranch(attempts, "inv-parent")).toBe(true);
    expect(attemptsIncludeForeignBranch(attempts, "inv-child")).toBe(true);
  });

  it("keeps historical rows billable and excludes new DETAIL rows", () => {
    expect(isBillableFinOpsObservationRow({ limitsJson: [], accountingRole: null })).toBe(true);
    expect(
      isBillableFinOpsObservationRow({
        limitsJson: ["HTTP_ATTEMPT_CORRELATION_ONLY"],
        accountingRole: null,
      }),
    ).toBe(false);
    expect(
      isBillableFinOpsObservationRow({
        limitsJson: ["HTTP_ATTEMPT_CORRELATION_ONLY"],
        accountingRole: "DETAIL",
      }),
    ).toBe(false);
    expect(
      isBillableFinOpsObservationRow({
        limitsJson: [],
        accountingRole: "CONTRIBUTION",
      }),
    ).toBe(true);
  });

  it("does not attribute a mixed segment to the first model", () => {
    expect(
      finOpsSliceModelLabel([
        { modelRequested: "gpt-6-luna", modelApplied: null },
        { modelRequested: "gpt-6.1-terra", modelApplied: "gpt-6.1-terra" },
      ]),
    ).toBe("Mixte — ventilation non établie");
  });

  it("rejects a context that carries a secret or an unknown version", () => {
    expect(
      parseObservationContext({
        version: 1,
        mode: "LIVE",
        actor: "STUDIO",
        contact: "CONFIRMED",
        attribution: "EXACT",
        basis: "SERVICE_SESSION",
        coverage: "PARTIAL",
        sessionId: "sk-secretvalue123456",
      })?.sessionId,
    ).toBeUndefined();
    expect(parseObservationContext({ version: 2, mode: "LIVE" })).toBeNull();
    const audio = parseObservationContext({
      version: 1,
      mode: "LIVE",
      actor: "STUDIO",
      contact: "CONFIRMED",
      attribution: "EXACT",
      basis: "SERVICE_SESSION",
      coverage: "PARTIAL",
      serviceMeasures: { audioDurationMs: 60000, audioBytes: 1200, audioBasis: "PCM_ACCEPTED" },
    });
    expect(audio?.serviceMeasures?.audioDurationMs).toBe(60000);
    expect(audio?.serviceMeasures?.audioBytes).toBe(1200);
  });
});
```

### suivi-construction.md à la pointe a5f4d3f4d

```md
# TRA-01 — Suivi de construction

| Champ | Valeur |
| --- | --- |
| Ensemble | 1 — Socle de traçabilité, observabilité et logs |
| Date | 14/12/2026 |
| Branche | `feat/next-observability-finops` |
| Baseline | `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d` |
| Décisions | P1, P2, P3 validées. Aucune nouvelle table. |
| Version | `0.0.0-dev`. NO RELEASE. STABLE NOT AVAILABLE. |
| Schéma | `033_provider_usage_accounting_scope` |
| Source construite | `eb6b5c916bdefb3b32ddead6566fd05c85e73d3e` |
| Arbre web | `d5185ecca386564925c44621b2e8b31581dcd162` |
| BUILD_ID | `LDE1upXkEsj2fahHtGYI3` |
| DEV | `http://127.0.0.1:3100` pid 6738 |
| Activité LIVE | NOT IMPLEMENTED dans cet ensemble |
| Consommation et coûts | refonte NOT STARTED |
| B1 / B2 | ouverts. L'instrumentation ne prouve pas le comportement cognitif. |
| N08 | NOT RUN |

## Ce qui est construit

Le ledger `provider_usage_observations` reçoit quatre colonnes nullables : `accounting_scope_id`, `accounting_role`, `observed_at`, `observation_context`. Les lignes historiques restent nulles. Aucun backfill.

Les nouvelles écritures portent un rôle `CONTRIBUTION` ou `DETAIL`. Les détails, les compagnons HTTP et les durées seules ne sont pas additionnés. Une clé `finops-obs-v3` ignore l'attribution tardive au travail. La clé v2 reste le filet de rejeu des émissions déjà écrites.

Le spécialiste écrit son usage dans le même writer, avec le scope `msn:<missionId>`, avant de réduire le résultat à un texte. Si le store du parent contient une autre branche, l'agrégat SDK parent devient un détail non additif. Les mesures natives de sa propre branche restent contributives.

La dictée enregistre une session : octets PCM, durée audio dérivée, durée de connexion, statut. Le tarif 0,017 USD/min reste une estimation partielle. Une session substituée est un détail, pas une consommation LIVE.

Les embeddings et la vision ne recopient plus le modèle demandé dans le modèle appliqué. La recherche WEB porte le nombre de recherches lorsqu'il est attesté.

Une proposition d'allocation et l'admission qui la consomme deviennent des événements d'activité. Une capitalisation D4 aussi, avec des comptes, pas le texte. Les logs `SFIA_OBS` acceptent les identités de corrélation et une lecture bornée.

## Migration

Qualifiée sur un Postgres jetable (`tra01-mig-pg`), puis appliquée à `sfia_next_dev` et à `sfia_next_e2e`. Sauvegarde DEV : `/tmp/tra01-dev-before-033-20261214-140227.dump`, SHA-256 `1839c52be2747640874994040a9cf9b22e6e01e7a34db7ac074cdd69a9493813`, 4 002 543 octets. 2398 observations avant et après. Aucune ligne historique n'a reçu de rôle. RECETTE non migrée.

Le retour de code ancien est sûr pour les nouveaux détails parce qu'ils portent aussi `HTTP_ATTEMPT_CORRELATION_ONLY`. Ne pas supprimer les colonnes pour simuler un rollback.

## Performance

`appendActivityEvent` lit la dernière séquence avec `ORDER BY sequence DESC LIMIT 1`. Sur DEV, le plan est un index-only scan backward, coût annoncé 0,28..6,30 pour une ligne. Aucun temps de bout en bout n'a été mesuré avant la modification. Aucune nouvelle génération IA n'est ajoutée pour observer.

## Réserves

Le modèle appliqué reste non vérifié lorsque le fournisseur ne l'atteste pas. Le chevauchement parent/enfant non résolu exclut l'agrégat ambigu des totaux : le total peut être partiel plutôt que doublé. B1 et B2 ne sont pas qualifiés LIVE. Le test unitaire qui attend zéro tentative HTTP tant que l'émission est seulement réservée échouait déjà sur le code d'origine de la branche.
```

## 17. Diff du commit technique eb6b5c916

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
new file mode 100644
index 000000000..d5911ea8f
--- /dev/null
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
@@ -0,0 +1,43 @@
+# TRA-01 — Suivi de construction
+
+| Champ | Valeur |
+| --- | --- |
+| Ensemble | 1 — Socle de traçabilité, observabilité et logs |
+| Date | 14/12/2026 |
+| Branche | `feat/next-observability-finops` |
+| Baseline | `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d` |
+| Décisions | P1, P2, P3 validées. Aucune nouvelle table. |
+| Version | `0.0.0-dev`. NO RELEASE. STABLE NOT AVAILABLE. |
+| Schéma | `033_provider_usage_accounting_scope` |
+| Activité LIVE | NOT IMPLEMENTED dans cet ensemble |
+| Consommation et coûts | refonte NOT STARTED |
+| B1 / B2 | ouverts. L'instrumentation ne prouve pas le comportement cognitif. |
+| N08 | NOT RUN |
+
+## Ce qui est construit
+
+Le ledger `provider_usage_observations` reçoit quatre colonnes nullables : `accounting_scope_id`, `accounting_role`, `observed_at`, `observation_context`. Les lignes historiques restent nulles. Aucun backfill.
+
+Les nouvelles écritures portent un rôle `CONTRIBUTION` ou `DETAIL`. Les détails, les compagnons HTTP et les durées seules ne sont pas additionnés. Une clé `finops-obs-v3` ignore l'attribution tardive au travail. La clé v2 reste le filet de rejeu des émissions déjà écrites.
+
+Le spécialiste écrit son usage dans le même writer, avec le scope `msn:<missionId>`, avant de réduire le résultat à un texte. Si le store du parent contient une autre branche, l'agrégat SDK parent devient un détail non additif. Les mesures natives de sa propre branche restent contributives.
+
+La dictée enregistre une session : octets PCM, durée audio dérivée, durée de connexion, statut. Le tarif 0,017 USD/min reste une estimation partielle. Une session substituée est un détail, pas une consommation LIVE.
+
+Les embeddings et la vision ne recopient plus le modèle demandé dans le modèle appliqué. La recherche WEB porte le nombre de recherches lorsqu'il est attesté.
+
+Une proposition d'allocation et l'admission qui la consomme deviennent des événements d'activité. Une capitalisation D4 aussi, avec des comptes, pas le texte. Les logs `SFIA_OBS` acceptent les identités de corrélation et une lecture bornée.
+
+## Migration
+
+Qualifiée sur un Postgres jetable (`tra01-mig-pg`), puis appliquée à `sfia_next_dev` et à `sfia_next_e2e`. Sauvegarde DEV : `/tmp/tra01-dev-before-033-20261214-140227.dump`, SHA-256 `1839c52be2747640874994040a9cf9b22e6e01e7a34db7ac074cdd69a9493813`, 4 002 543 octets. 2398 observations avant et après. Aucune ligne historique n'a reçu de rôle. RECETTE non migrée.
+
+Le retour de code ancien est sûr pour les nouveaux détails parce qu'ils portent aussi `HTTP_ATTEMPT_CORRELATION_ONLY`. Ne pas supprimer les colonnes pour simuler un rollback.
+
+## Performance
+
+`appendActivityEvent` lit la dernière séquence avec `ORDER BY sequence DESC LIMIT 1`. Sur DEV, le plan est un index-only scan backward, coût annoncé 0,28..6,30 pour une ligne. Aucun temps de bout en bout n'a été mesuré avant la modification. Aucune nouvelle génération IA n'est ajoutée pour observer.
+
+## Réserves
+
+Le modèle appliqué reste non vérifié lorsque le fournisseur ne l'atteste pas. Le chevauchement parent/enfant non résolu exclut l'agrégat ambigu des totaux : le total peut être partiel plutôt que doublé. B1 et B2 ne sont pas qualifiés LIVE. Le test unitaire qui attend zéro tentative HTTP tant que l'émission est seulement réservée échouait déjà sur le code d'origine de la branche.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index f2bea03e5..9e0dc1e62 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 14/12/2026 — TRA-01 ensemble 1, socle
+
+Socle de traçabilité et de FinOps sur `feat/next-observability-finops`. Migration additive `033_provider_usage_accounting_scope` appliquée à DEV et à la base de test `sfia_next_e2e`. 2398 observations DEV conservées, sans rôle inventé. RECETTE non migrée. Version `0.0.0-dev`. NO RELEASE. Schéma 033. B1 et B2 restent ouverts. Activité LIVE et refonte Consommation non construites. N08 NOT RUN. Le BUILD_ID du runtime DEV est consigné dans le Review Handoff de cet ensemble.
+
 ## ÉTAT COURANT — 14/12/2026 — Réception DEV de la fiabilisation avant N08

 **FIABILISATION PRE-N08 — MORRIS FINAL ACCEPTANCE WITH RESERVES (DEV) — INTEGRATION AUTHORIZED, NOT YET MERGED.** Le 14/12/2026 Morris a contrôlé le candidat DEV et déclaré le résultat satisfaisant sans ajout. A1/A2/A3 reçus fonctionnellement ; aucune capture indépendante ni recette RECETTE nouvelle attestée. GO explicite de consolidation documentaire sur la branche candidate, intégration Git, livraison, PR, CI, merge et post-merge, sous gates techniques SFIA/ENV-01 ; pas de GO STABLE, release, adoption ni construction TRA-01/N08 par anticipation.
diff --git a/projects/sfia-studio-next/web/scripts/db-migrate.sh b/projects/sfia-studio-next/web/scripts/db-migrate.sh
index d174a38e1..223661e69 100755
--- a/projects/sfia-studio-next/web/scripts/db-migrate.sh
+++ b/projects/sfia-studio-next/web/scripts/db-migrate.sh
@@ -50,4 +50,5 @@ apply "029_preparation_title_and_project_name.sql"
 apply "030_realization_interventions.sql"
 apply "031_realization_continuity_operations.sql"
 apply "032_human_expression_anchor.sql"
-echo "db:migrate OK (001→032)"
\ No newline at end of file
+apply "033_provider_usage_accounting_scope.sql"
+echo "db:migrate OK (001→033)"
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/db/migrations/033_provider_usage_accounting_scope.sql b/projects/sfia-studio-next/web/src/db/migrations/033_provider_usage_accounting_scope.sql
new file mode 100644
index 000000000..35bce9b4f
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/db/migrations/033_provider_usage_accounting_scope.sql
@@ -0,0 +1,19 @@
+-- TRA-01 P1/P3 — additive ledger extension.
+-- Historical rows stay NULL. No backfill, no NOT NULL, no invented defaults.
+
+ALTER TABLE provider_usage_observations
+  ADD COLUMN IF NOT EXISTS accounting_scope_id text,
+  ADD COLUMN IF NOT EXISTS accounting_role text,
+  ADD COLUMN IF NOT EXISTS observed_at timestamptz,
+  ADD COLUMN IF NOT EXISTS observation_context jsonb;
+
+ALTER TABLE provider_usage_observations
+  DROP CONSTRAINT IF EXISTS provider_usage_observations_accounting_role_chk;
+
+ALTER TABLE provider_usage_observations
+  ADD CONSTRAINT provider_usage_observations_accounting_role_chk
+  CHECK (accounting_role IS NULL OR accounting_role IN ('CONTRIBUTION', 'DETAIL'));
+
+CREATE INDEX IF NOT EXISTS provider_usage_observations_lane_accounting_scope_idx
+  ON provider_usage_observations (lane, accounting_scope_id)
+  WHERE accounting_scope_id IS NOT NULL;
diff --git a/projects/sfia-studio-next/web/src/db/schema.ts b/projects/sfia-studio-next/web/src/db/schema.ts
index 734cd0f26..515665110 100644
--- a/projects/sfia-studio-next/web/src/db/schema.ts
+++ b/projects/sfia-studio-next/web/src/db/schema.ts
@@ -1226,6 +1226,13 @@ export const providerUsageObservations = pgTable(
     idempotencyKey: text("idempotency_key").notNull(),
     errorCategory: text("error_category"),
     limitsJson: jsonb("limits_json").$type<string[]>().notNull().default([]),
+    /** TRA-01 — stable run/operation scope. Null on historical rows. */
+    accountingScopeId: text("accounting_scope_id"),
+    /** CONTRIBUTION is additive. DETAIL is not. Null keeps historical semantics. */
+    accountingRole: text("accounting_role"),
+    /** Observed consumption instant when known. Never a backfilled createdAt. */
+    observedAt: timestamp("observed_at", { withTimezone: true }),
+    observationContext: jsonb("observation_context").$type<Record<string, unknown> | null>(),
   },
   (t) => [
     uniqueIndex("provider_usage_observations_idempotency_uidx").on(t.idempotencyKey),
@@ -1236,6 +1243,10 @@ export const providerUsageObservations = pgTable(
     ),
     index("provider_usage_observations_cognitive_work_idx").on(t.cognitiveWorkId),
     index("provider_usage_observations_project_created_idx").on(t.projectId, t.createdAt),
+    index("provider_usage_observations_lane_accounting_scope_idx").on(
+      t.lane,
+      t.accountingScopeId,
+    ),
   ],
 );

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
index 4acd9fbd5..434538ae1 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-projection.ts
@@ -1,4 +1,4 @@
-import { and, asc, eq, gt, sql } from "drizzle-orm";
+import { and, asc, desc, eq, gt, sql } from "drizzle-orm";
 import { db } from "@/db/client";
 import { conversationTurnCommands, conversations, noraActivityEvents, projects } from "@/db/schema";
 import { StudioError } from "@/lib/http-errors";
@@ -119,8 +119,9 @@ export async function appendActivityEvent(input: ActivityEventInput) {
         .select({ sequence: noraActivityEvents.sequence })
         .from(noraActivityEvents)
         .where(eq(noraActivityEvents.turnCommandId, input.turnCommandId))
-        .orderBy(asc(noraActivityEvents.sequence))
-    ).at(-1);
+        .orderBy(desc(noraActivityEvents.sequence))
+        .limit(1)
+    )[0];
     const sequence = (last?.sequence ?? 0) + 1;
     const id = newId("nact");
     // Strip obvious secrets from summary/detail before persistence.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/bounded-judgment.ts b/projects/sfia-studio-next/web/src/domains/conversation/bounded-judgment.ts
index f2824c128..e1f433e6c 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/bounded-judgment.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/bounded-judgment.ts
@@ -528,7 +528,7 @@ async function recordBoundedJudgmentFinops(
           ? "bounded_judgment.decisions"
           : "bounded_judgment.responses_fallback",
       modelRequested: result.usage?.model ?? null,
-      modelApplied: result.usage?.model ?? null,
+      modelApplied: null,
       inputTokens: result.usage?.inputTokens ?? null,
       outputTokens: result.usage?.outputTokens ?? null,
       status: "succeeded",
@@ -544,6 +544,7 @@ async function recordBoundedJudgmentFinops(
       limits: [
         "NOT_D6_HUMAN_DECISION",
         "BOUNDED_JUDGMENT",
+        "MODEL_APPLIED_UNVERIFIED",
         result.source,
         `NAME_${result.name.slice(0, 40)}`,
       ],
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
index 7940a635a..5601d7db4 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-mission.ts
@@ -76,7 +76,7 @@ function lookup(turn: MissionTurn): TurnBucket | undefined {
 export function launchSpecialistMission(input: {
   turn: MissionTurn;
   parentSignal?: SignalSource;
-  start: (signal: AbortSignal) => Promise<string>;
+  start: (signal: AbortSignal, missionId: string) => Promise<string>;
 }):
   | { ok: true; missionId: string; state: "RUNNING" }
   | { ok: false; reason: string } {
@@ -114,7 +114,7 @@ export function launchSpecialistMission(input: {
   };
   let started: Promise<string>;
   try {
-    started = Promise.resolve(input.start(controller.signal));
+    started = Promise.resolve(input.start(controller.signal, missionId));
   } catch (error) {
     mission.detach();
     releaseSlot();
@@ -155,6 +155,18 @@ const SPECIALIST_INSTRUCTIONS = [
   "Tu lis seulement le périmètre reçu et tu rends des constats avec leurs références et leurs limites.",
 ].join("\n");

+export type SpecialistAccountingContext = {
+  ownerPilotId?: string | null;
+  projectId?: string | null;
+  preparationId?: string | null;
+  conversationId?: string | null;
+  turnId?: string | null;
+  cognitiveWorkId?: string | null;
+  parentInvocationId?: string | null;
+  parentGenerationId?: string | null;
+  operationId?: string | null;
+};
+
 /** Admitted mission, then an independent child runner. The handle returns before the investigation ends. */
 export function launchPreparedSpecialist(input: {
   turn: MissionTurn;
@@ -167,6 +179,7 @@ export function launchPreparedSpecialist(input: {
   }>;
   parentSignal?: SignalSource;
   maxTurns?: number;
+  accounting?: SpecialistAccountingContext;
 }):
   | { ok: true; missionId: string; state: "RUNNING" }
   | { ok: false; reason: string } {
@@ -188,7 +201,7 @@ export function launchPreparedSpecialist(input: {
   return launchSpecialistMission({
     turn: input.turn,
     parentSignal: input.parentSignal,
-    start: (signal) =>
+    start: (signal, missionId) =>
       runWithCognitiveBranchAsync(async () => {
         const admission = assertSdkInvocationAdmission({
           kind: "nora.generate_reply",
@@ -196,12 +209,35 @@ export function launchPreparedSpecialist(input: {
           effort: prepared.effort,
         });
         if (!admission.ok) throw new Error(admission.reason);
-        const result = await run(agent, prepared.prompt, {
-          signal,
-          maxTurns: input.maxTurns ?? SPECIALIST_MAX_TURNS,
-        });
-        const output = result.finalOutput;
-        return typeof output === "string" ? output : JSON.stringify(output ?? "");
+        let result: { finalOutput?: unknown } | null = null;
+        const record = async (status: "succeeded" | "failed" | "interrupted") => {
+          if (!input.accounting) return;
+          try {
+            const { recordSpecialistRunUsage } = await import("./usage-accounting");
+            await recordSpecialistRunUsage({
+              runResult: result,
+              missionId,
+              status,
+              modelRequested: prepared.modelId,
+              effortRequested: prepared.effort,
+              ...input.accounting,
+            });
+          } catch {
+            /* observation must not hide the mission result */
+          }
+        };
+        try {
+          result = await run(agent, prepared.prompt, {
+            signal,
+            maxTurns: input.maxTurns ?? SPECIALIST_MAX_TURNS,
+          });
+          await record(signal.aborted ? "interrupted" : "succeeded");
+          const output = result.finalOutput;
+          return typeof output === "string" ? output : JSON.stringify(output ?? "");
+        } catch (error) {
+          await record(signal.aborted ? "interrupted" : "failed");
+          throw error;
+        }
       }),
   });
 }
@@ -325,6 +361,7 @@ export function buildIndependentMissionTools(input: {
     invoke?: (runContext: unknown, input: string, details?: unknown) => Promise<unknown>;
   }>;
   parentSignal?: SignalSource;
+  accounting?: SpecialistAccountingContext;
 }) {
   return [
     tool({
@@ -342,6 +379,7 @@ export function buildIndependentMissionTools(input: {
             parentEffort: input.parentEffort,
             readTools: input.readTools,
             parentSignal: input.parentSignal,
+            accounting: input.accounting,
           }),
         ),
     }),
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
index af894a956..692cdc069 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
@@ -55,6 +55,8 @@ export type CognitiveResources = {
 export type DurableEmissionHold = {
   emissionId: string;
   branchId: string;
+  /** Ledger scope of the invocation that reserved the hold. Not a second ledger. */
+  accountingScopeId?: string;
   phase: "RESERVED" | "CONTACTED" | "RELEASED" | "PARTIAL" | "UNCERTAIN" | "SETTLED";
   reservedInput: number;
   reservedOutput: number;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts b/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
index c49522032..3dc2131c6 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
@@ -977,6 +977,22 @@ async function recordDictationFinops(
         ? ["EFFECT_SUBSTITUTED", `LANE_${session.admissionLane}`]
         : ["TARIFF_GPT_LIVE_TRANSCRIBE_ESTIMATED"]),
     ];
+    const { buildAccountingIdempotencyKey } = await import("./usage-accounting");
+    const { parseObservationContext } = await import("./observation-context");
+    const lane = process.env.STUDIO_LANE || "DEV";
+    const accountingScopeId = `dict:${session.sessionId}`;
+    const audioDurationMs = Math.round(
+      (session.pcmBytes / (COMPOSER_DICTATION_PCM_RATE * 2)) * 1000,
+    );
+    const legacyKey = buildIdempotencyKey({
+      granularity: "REQUEST",
+      lane,
+      operation: "audio.composer_dictation",
+      projectId: session.projectId ?? null,
+      preparationId: session.preparationId ?? null,
+      attemptId: session.emissionAttemptId,
+      callOrdinal: 0,
+    });
     await recordProviderUsageObservation({
       operation: "audio.composer_dictation",
       modelRequested: session.modelRequested,
@@ -984,22 +1000,52 @@ async function recordDictationFinops(
       inputTokens: null,
       outputTokens: null,
       status: observationStatus,
-      granularity: "REQUEST",
+      granularity: "SERVICE_SESSION",
       costCoverage,
       projectId: session.projectId ?? null,
       preparationId: session.preparationId ?? null,
       ownerPilotId: session.pilotId,
       estimatedCostUsd: estimatedUsd,
-      idempotencyKey: buildIdempotencyKey({
-        granularity: "REQUEST",
-        lane: process.env.STUDIO_LANE || "DEV",
-        operation: "audio.composer_dictation",
-        projectId: session.projectId ?? null,
-        preparationId: session.preparationId ?? null,
-        attemptId: session.emissionAttemptId,
-        callOrdinal: 0,
+      attemptId: session.emissionAttemptId,
+      durationMs,
+      accountingScopeId,
+      accountingRole: substituted ? "DETAIL" : "CONTRIBUTION",
+      observedAt: new Date(),
+      idempotencyKey: buildAccountingIdempotencyKey({
+        lane,
+        accountingScopeId,
+        slot: "contribution:session",
+      }),
+      legacyIdempotencyKeys: [legacyKey],
+      observationContext: parseObservationContext({
+        version: 1,
+        mode: substituted ? "SUBSTITUTED" : "LIVE",
+        actor: "STUDIO",
+        contact: substituted ? "NONE" : "CONFIRMED",
+        attribution: session.projectId || session.preparationId ? "EXACT" : "PARTIAL",
+        basis: "SERVICE_SESSION",
+        coverage: "PARTIAL",
+        sessionId: session.sessionId,
+        detailReason: substituted ? "SUBSTITUTED" : undefined,
+        serviceMeasures: {
+          audioBytes: session.pcmBytes,
+          audioDurationMs,
+          audioBasis: "PCM_ACCEPTED",
+          sessionOutcome:
+            status === "succeeded"
+              ? "SUCCEEDED"
+              : status === "partial"
+                ? "PARTIAL"
+                : status === "cancelled"
+                  ? "CANCELLED"
+                  : status === "expired"
+                    ? "EXPIRED"
+                    : status === "failed"
+                      ? "FAILED"
+                      : "UNKNOWN",
+        },
       }),
-      limits,
+      limits: substituted ? [...limits, "HTTP_ATTEMPT_CORRELATION_ONLY"] : limits,
     });
     session.finopsRecorded = true;
   } catch (err) {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 5f3ba8b18..29af907fe 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -33,6 +33,7 @@ import {
   bindProviderContinuityContext,
   ensureFrontierOpenAIClientInstalled,
   getActiveCampaignEnvelope,
+  getFrontierAlsStore,
   getHttpAttemptsSnapshot,
   runWithProviderEmissionStoreAsync,
   summarizeFailedEmissionUsage,
@@ -1524,6 +1525,17 @@ async function runLiveWithToolsInner(
         parentEffort: policy.effortRequested,
         readTools,
         parentSignal,
+        accounting: {
+          ownerPilotId: input.toolScope.pilotId,
+          projectId: input.toolScope.projectId ?? null,
+          preparationId: input.toolScope.preparationId ?? null,
+          conversationId: input.toolScope.activityContext?.conversationId ?? null,
+          turnId: input.toolScope.activityContext?.turnCommandId ?? null,
+          cognitiveWorkId: input.cognitiveWorkId ?? null,
+          parentInvocationId: getFrontierAlsStore()?.invocationId ?? null,
+          parentGenerationId: generationId,
+          operationId: input.toolScope.operationId ?? null,
+        },
       }).map((item) => {
         const named = item as { name?: string; invoke?: (...args: never[]) => Promise<unknown> };
         if (named.name !== "lancer_mission_lecture" || typeof named.invoke !== "function") return item;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/observation-context.ts b/projects/sfia-studio-next/web/src/domains/conversation/observation-context.ts
new file mode 100644
index 000000000..8534191b0
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/conversation/observation-context.ts
@@ -0,0 +1,226 @@
+/**
+ * TRA-01 — versioned observation context stored on the FinOps ledger.
+ * Bounded allowlist. Never prompts, audio, documents, or credentials.
+ */
+
+export const OBSERVATION_CONTEXT_VERSION = 1 as const;
+
+const ACTORS = new Set(["NORA", "SPECIALIST", "STUDIO", "UNKNOWN"]);
+const MODES = new Set(["LIVE", "SUBSTITUTED", "UNKNOWN"]);
+const CONTACTS = new Set(["NONE", "CONFIRMED", "UNCERTAIN", "UNKNOWN"]);
+const ATTRIBUTIONS = new Set(["EXACT", "PARTIAL", "UNATTRIBUTED", "CONFLICT"]);
+const BASES = new Set([
+  "NATIVE_REQUEST",
+  "SDK_REQUEST_DETAIL",
+  "SDK_RUN_AGGREGATE",
+  "NATIVE_PARTIAL",
+  "SERVICE_SESSION",
+  "HOLD_RECONCILIATION",
+  "CORRELATION",
+  "UNKNOWN",
+]);
+const COVERAGES = new Set(["COMPLETE", "PARTIAL", "UNKNOWN"]);
+const DETAIL_REASONS = new Set([
+  "ATTEMPT_CORRELATION",
+  "DURATION_ONLY",
+  "CONTROL_AGGREGATE",
+  "SUPERSEDED_REPRESENTATION",
+  "SUBSTITUTED",
+  "NO_CONTACT",
+  "OVERLAP_UNRESOLVED",
+]);
+
+export type ObservationActor = "NORA" | "SPECIALIST" | "STUDIO" | "UNKNOWN";
+export type AccountingRole = "CONTRIBUTION" | "DETAIL";
+
+export type ObservationContextV1 = {
+  version: typeof OBSERVATION_CONTEXT_VERSION;
+  mode: "LIVE" | "SUBSTITUTED" | "UNKNOWN";
+  actor: ObservationActor;
+  operationId?: string;
+  parentOperationId?: string;
+  invocationId?: string;
+  parentInvocationId?: string;
+  branchId?: string;
+  missionId?: string;
+  sessionId?: string;
+  providerRequestId?: string;
+  startedAt?: string;
+  endedAt?: string;
+  runtime?: { sourceSha?: string; buildId?: string };
+  contact: "NONE" | "CONFIRMED" | "UNCERTAIN" | "UNKNOWN";
+  attribution: "EXACT" | "PARTIAL" | "UNATTRIBUTED" | "CONFLICT";
+  basis:
+    | "NATIVE_REQUEST"
+    | "SDK_REQUEST_DETAIL"
+    | "SDK_RUN_AGGREGATE"
+    | "NATIVE_PARTIAL"
+    | "SERVICE_SESSION"
+    | "HOLD_RECONCILIATION"
+    | "CORRELATION"
+    | "UNKNOWN";
+  coverage: "COMPLETE" | "PARTIAL" | "UNKNOWN";
+  expectedEmissions?: number | null;
+  observedEmissions?: number | null;
+  measurementProvenance?: {
+    tokens?: "PROVIDER" | "SDK" | "HOLD" | "UNAVAILABLE";
+    modelApplied?: "PROVIDER_RESPONSE" | "PROVIDER_SESSION" | "UNAVAILABLE";
+    effortApplied?: "PROVIDER_RESPONSE" | "UNAVAILABLE";
+  };
+  admitted?: { model?: string; effort?: string };
+  serviceMeasures?: {
+    audioBytes?: number | null;
+    audioDurationMs?: number | null;
+    audioBasis?: "PCM_ACCEPTED" | "PCM_SENT" | "PROVIDER_REPORTED";
+    webSearchRequests?: number | null;
+    webSearchBasis?: "PROVIDER_TOOL_USAGE" | "UNAVAILABLE";
+    sessionOutcome?: "SUCCEEDED" | "PARTIAL" | "CANCELLED" | "FAILED" | "EXPIRED" | "UNKNOWN";
+  };
+  detailReason?:
+    | "ATTEMPT_CORRELATION"
+    | "DURATION_ONLY"
+    | "CONTROL_AGGREGATE"
+    | "SUPERSEDED_REPRESENTATION"
+    | "SUBSTITUTED"
+    | "NO_CONTACT"
+    | "OVERLAP_UNRESOLVED";
+  supersedesObservationId?: string;
+};
+
+const SECRET =
+  /sk-[a-zA-Z0-9]{8,}|ghp_[A-Za-z0-9]{10,}|github_pat_|bearer\s+|api[_-]?key|password|cookie/i;
+
+function boundId(value: unknown, max = 160): string | undefined {
+  if (typeof value !== "string") return undefined;
+  const trimmed = value.trim();
+  if (!trimmed || trimmed.length > max || SECRET.test(trimmed)) return undefined;
+  return trimmed;
+}
+
+function finiteNonNegative(value: unknown): number | null | undefined {
+  if (value == null) return value === null ? null : undefined;
+  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) return undefined;
+  return value;
+}
+
+function enumValue<T extends string>(value: unknown, allowed: Set<string>): T | undefined {
+  if (typeof value !== "string" || !allowed.has(value)) return undefined;
+  return value as T;
+}
+
+/** Returns a stored context, or null when the payload is not the v1 allowlist. */
+export function parseObservationContext(input: unknown): ObservationContextV1 | null {
+  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
+  const raw = input as Record<string, unknown>;
+  if (raw.version !== 1) return null;
+  const mode = enumValue<ObservationContextV1["mode"]>(raw.mode, MODES);
+  const actor = enumValue<ObservationActor>(raw.actor, ACTORS);
+  const contact = enumValue<ObservationContextV1["contact"]>(raw.contact, CONTACTS);
+  const attribution = enumValue<ObservationContextV1["attribution"]>(raw.attribution, ATTRIBUTIONS);
+  const basis = enumValue<ObservationContextV1["basis"]>(raw.basis, BASES);
+  const coverage = enumValue<ObservationContextV1["coverage"]>(raw.coverage, COVERAGES);
+  if (!mode || !actor || !contact || !attribution || !basis || !coverage) return null;
+
+  const context: ObservationContextV1 = {
+    version: 1,
+    mode,
+    actor,
+    contact,
+    attribution,
+    basis,
+    coverage,
+  };
+  const operationId = boundId(raw.operationId);
+  const parentOperationId = boundId(raw.parentOperationId);
+  const invocationId = boundId(raw.invocationId);
+  const parentInvocationId = boundId(raw.parentInvocationId);
+  const branchId = boundId(raw.branchId);
+  const missionId = boundId(raw.missionId);
+  const sessionId = boundId(raw.sessionId);
+  const providerRequestId = boundId(raw.providerRequestId);
+  if (operationId) context.operationId = operationId;
+  if (parentOperationId) context.parentOperationId = parentOperationId;
+  if (invocationId) context.invocationId = invocationId;
+  if (parentInvocationId) context.parentInvocationId = parentInvocationId;
+  if (branchId) context.branchId = branchId;
+  if (missionId) context.missionId = missionId;
+  if (sessionId) context.sessionId = sessionId;
+  if (providerRequestId) context.providerRequestId = providerRequestId;
+
+  const startedAt = boundId(raw.startedAt, 40);
+  const endedAt = boundId(raw.endedAt, 40);
+  if (startedAt) context.startedAt = startedAt;
+  if (endedAt) context.endedAt = endedAt;
+
+  if (raw.runtime && typeof raw.runtime === "object") {
+    const runtime = raw.runtime as Record<string, unknown>;
+    const sourceSha = boundId(runtime.sourceSha, 80);
+    const buildId = boundId(runtime.buildId, 80);
+    if (sourceSha || buildId) {
+      context.runtime = {};
+      if (sourceSha) context.runtime.sourceSha = sourceSha;
+      if (buildId) context.runtime.buildId = buildId;
+    }
+  }
+
+  const expected = finiteNonNegative(raw.expectedEmissions);
+  const observed = finiteNonNegative(raw.observedEmissions);
+  if (expected !== undefined) context.expectedEmissions = expected;
+  if (observed !== undefined) context.observedEmissions = observed;
+
+  const detailReason = enumValue<NonNullable<ObservationContextV1["detailReason"]>>(
+    raw.detailReason,
+    DETAIL_REASONS,
+  );
+  if (detailReason) context.detailReason = detailReason;
+  const supersedes = boundId(raw.supersedesObservationId);
+  if (supersedes) context.supersedesObservationId = supersedes;
+
+  if (raw.admitted && typeof raw.admitted === "object") {
+    const admitted = raw.admitted as Record<string, unknown>;
+    const model = boundId(admitted.model, 80);
+    const effort = boundId(admitted.effort, 40);
+    if (model || effort) {
+      context.admitted = {};
+      if (model) context.admitted.model = model;
+      if (effort) context.admitted.effort = effort;
+    }
+  }
+
+  if (raw.serviceMeasures && typeof raw.serviceMeasures === "object") {
+    const measures = raw.serviceMeasures as Record<string, unknown>;
+    const audioBytes = finiteNonNegative(measures.audioBytes);
+    const audioDurationMs = finiteNonNegative(measures.audioDurationMs);
+    const webSearchRequests = finiteNonNegative(measures.webSearchRequests);
+    const audioBasis = enumValue<"PCM_ACCEPTED" | "PCM_SENT" | "PROVIDER_REPORTED">(
+      measures.audioBasis,
+      new Set(["PCM_ACCEPTED", "PCM_SENT", "PROVIDER_REPORTED"]),
+    );
+    const webSearchBasis = enumValue<"PROVIDER_TOOL_USAGE" | "UNAVAILABLE">(
+      measures.webSearchBasis,
+      new Set(["PROVIDER_TOOL_USAGE", "UNAVAILABLE"]),
+    );
+    const sessionOutcome = enumValue<
+      NonNullable<NonNullable<ObservationContextV1["serviceMeasures"]>["sessionOutcome"]>
+    >(
+      measures.sessionOutcome,
+      new Set(["SUCCEEDED", "PARTIAL", "CANCELLED", "FAILED", "EXPIRED", "UNKNOWN"]),
+    );
+    const serviceMeasures: NonNullable<ObservationContextV1["serviceMeasures"]> = {};
+    if (audioBytes !== undefined) serviceMeasures.audioBytes = audioBytes;
+    if (audioDurationMs !== undefined) serviceMeasures.audioDurationMs = audioDurationMs;
+    if (audioBasis) serviceMeasures.audioBasis = audioBasis;
+    if (webSearchRequests !== undefined) serviceMeasures.webSearchRequests = webSearchRequests;
+    if (webSearchBasis) serviceMeasures.webSearchBasis = webSearchBasis;
+    if (sessionOutcome) serviceMeasures.sessionOutcome = sessionOutcome;
+    if (Object.keys(serviceMeasures).length > 0) context.serviceMeasures = serviceMeasures;
+  }
+
+  return context;
+}
+
+export function accountingScopeFromInvocation(invocationId: string | null | undefined): string | null {
+  const id = invocationId?.trim();
+  if (!id) return null;
+  return `inv:${id}`;
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
index cc1a5b60f..c6adac197 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
@@ -157,6 +157,8 @@ export type HttpAttemptRecord = {
   measuredCachedInputTokens: number | null;
   measuredReasoningTokens: number | null;
   providerResponseId: string | null;
+  branchId?: string;
+  accountingScopeId?: string;
 };

 function unsetMeasuredUsage(): Pick<
@@ -1270,6 +1272,8 @@ export type HttpAttemptSnapshot = {
   measuredCachedInputTokens: number | null;
   measuredReasoningTokens: number | null;
   providerResponseId: string | null;
+  branchId?: string;
+  accountingScopeId?: string;
 };

 export type FailedEmissionContact = "COMMITTED" | "UNCERTAIN" | "NONE";
@@ -1377,6 +1381,16 @@ function snapshotOf(rec: HttpAttemptRecord): HttpAttemptSnapshot {
     measuredCachedInputTokens: rec.measuredCachedInputTokens,
     measuredReasoningTokens: rec.measuredReasoningTokens,
     providerResponseId: rec.providerResponseId,
+    branchId: rec.branchId,
+    accountingScopeId: rec.accountingScopeId,
+  };
+}
+
+function attemptBranchIdentity(): { branchId: string; accountingScopeId: string } {
+  const invocationId = store().invocationId;
+  return {
+    branchId: invocationId,
+    accountingScopeId: `inv:${invocationId}`,
   };
 }

@@ -1387,6 +1401,13 @@ export type EmissionObservation = {
 };

 /** Attempts visible now, including a child that has not returned yet. */
+/** Attempts owned by the current invocation, excluding the shared parent/child bag. */
+export function observeOwnAttempts(): HttpAttemptSnapshot[] {
+  const current = getFrontierAlsStore();
+  if (!current) return [];
+  return [...current.attempts.values()].map(snapshotOf);
+}
+
 export function observeEmissions(): EmissionObservation {
   const current = getFrontierAlsStore();
   if (!current) return { attempts: [], collectionComplete: true };
@@ -2013,6 +2034,7 @@ export function reserveHttpEmission(input: {
       modelHint: model || null,
       createdAtMs: Date.now(),
       ...unsetMeasuredUsage(),
+      ...attemptBranchIdentity(),
     });
     shareStoredAttempt(attemptId);
     return {
@@ -2074,6 +2096,7 @@ export function reserveHttpEmission(input: {
       modelHint: model || null,
       createdAtMs: Date.now(),
       ...unsetMeasuredUsage(),
+      ...attemptBranchIdentity(),
     });
     shareStoredAttempt(attemptId);
     return {
@@ -2321,6 +2344,7 @@ export function reserveHttpEmission(input: {
     modelHint: model || null,
     createdAtMs: Date.now(),
     ...unsetMeasuredUsage(),
+    ...attemptBranchIdentity(),
   });
   shareStoredAttempt(attemptId);

@@ -3157,6 +3181,7 @@ export function createFrontierAwareFetch(
           hold: {
             emissionId: reservation.attemptId,
             branchId: alsStore.invocationId,
+            accountingScopeId: `inv:${alsStore.invocationId}`,
             phase: "RESERVED",
             reservedInput: reservation.reservedInputTokens,
             reservedOutput: reservation.reservedOutputTokens,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts b/projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts
index 246757f8b..46ff86678 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts
@@ -693,7 +693,7 @@ async function executeDirectPublicWebSearch(
           projectId: finops?.projectId ?? null,
           callOrdinal: 0,
         }),
-        errorCategory: String((e as Error)?.message ?? e).slice(0, 120),
+        errorCategory: "WEB_SEARCH_DIRECT_FAILED",
         limits: [
           "WEB_SEARCH_DIRECT_FAILED",
           "USAGE_UNCERTAIN",
@@ -740,6 +740,22 @@ async function executeDirectPublicWebSearch(
       modelRequested,
       durationMs: Date.now() - started,
       callOrdinal: 0,
+      actor: "STUDIO",
+      parentOperationId: finops?.parentGenerationId ?? null,
+      observationContext: {
+        version: 1,
+        mode: "UNKNOWN",
+        actor: "STUDIO",
+        contact: "CONFIRMED",
+        attribution: finops?.cognitiveWorkId || finops?.projectId ? "EXACT" : "PARTIAL",
+        basis: "NATIVE_REQUEST",
+        coverage: searchRequests == null ? "PARTIAL" : "COMPLETE",
+        parentOperationId: finops?.parentGenerationId ?? undefined,
+        serviceMeasures: {
+          webSearchRequests: searchRequests,
+          webSearchBasis: searchRequests == null ? "UNAVAILABLE" : "PROVIDER_TOOL_USAGE",
+        },
+      },
       correlationLimits: [
         searchRequests == null
           ? "WEB_SEARCH_NUM_REQUESTS_UNVERIFIED"
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index fecb0a3c5..e1b7563ee 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -1947,6 +1947,32 @@ export async function runNoraCognitiveTurn(
           useContinuation,
           hasPriorAcquis,
         });
+        if (input.conversationId && input.turnCommandId) {
+          try {
+            const { appendActivityEvent } = await import("./activity-projection");
+            await appendActivityEvent({
+              conversationId: input.conversationId,
+              turnCommandId: input.turnCommandId,
+              ownerPilotId: input.pilotId,
+              phase: "allocation.admission",
+              nature: "OBSERVED",
+              status: "COMPLETED",
+              summary: `Allocation admise ${policy.modelRequested}`,
+              detail: {
+                version: 1,
+                workId: work.id,
+                actor: "STUDIO",
+                proposedModel: work.state.proposedCognitiveModel ?? null,
+                proposedEffort: work.state.proposedCognitiveEffort ?? null,
+                admittedModel: policy.modelRequested,
+                admittedEffort: policy.effortRequested,
+                reasonCodes: policy.reasonCodes.slice(-8),
+              },
+            });
+          } catch {
+            /* allocation fact must not block the invocation */
+          }
+        }
         reply = await generate({
           priorSourceObservations: work.state.sources,
           userText: !useContinuation
@@ -2035,6 +2061,31 @@ export async function runNoraCognitiveTurn(
         replyUsesDurableIncorporation =
           reply.usage?.provenance !== "substituted-accounting";
       }
+      const observedProposal = reply.qualification?.proposedCognitiveModel ?? null;
+      if (observedProposal && input.conversationId && input.turnCommandId) {
+        try {
+          const { appendActivityEvent } = await import("./activity-projection");
+          await appendActivityEvent({
+            conversationId: input.conversationId,
+            turnCommandId: input.turnCommandId,
+            ownerPilotId: input.pilotId,
+            generationId: reply.generationId,
+            phase: "allocation.proposal",
+            nature: "OBSERVED",
+            status: "COMPLETED",
+            summary: `Proposition d'allocation ${observedProposal}`,
+            detail: {
+              version: 1,
+              workId: work.id,
+              actor: "NORA",
+              proposedModel: observedProposal,
+              proposedEffort: reply.qualification?.proposedCognitiveEffort ?? null,
+            },
+          });
+        } catch {
+          /* a missed proposal fact stays recoverable from this turn's qualification */
+        }
+      }
       const investigation = mergeInvestigationFromReply(
         work.state.intentSummary
           ? work.state
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 07ff1091d..6c3120c34 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -3437,6 +3437,31 @@ export async function postUserMessageAndNora(
                 capitalisation_written: written,
               },
             });
+            try {
+              const { appendActivityEvent } = await import("./activity-projection");
+              await appendActivityEvent({
+                conversationId: reserved.conversationId,
+                turnCommandId: reserved.commandId,
+                ownerPilotId: pilotId,
+                generationId: reply.generationId,
+                phase: "d4.capitalisation",
+                nature: written > 0 ? "COMPLETED" : "OBSERVED",
+                status: written > 0 ? "COMPLETED" : "LIMITED",
+                summary:
+                  written > 0
+                    ? "Capitalisation D4 exécutée"
+                    : "Proposition D4 sans écriture durable",
+                detail: {
+                  version: 1,
+                  operationId: reserved.operationId,
+                  proposals: runnableIds.length,
+                  written,
+                  actor: "NORA",
+                },
+              });
+            } catch {
+              /* activity must not cancel the proprietary effect */
+            }
           }
         } catch {
           capitalisationError = "CAPITALISATION_EXCEPTION";
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
index 54bbb17b2..892c1ff5a 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
@@ -9,7 +9,19 @@ import {
   effectiveTariffRates,
   getTariffEntry,
 } from "./cognitive-resources/tariff-catalog";
-import { getHttpAttemptsSnapshot, observeEmissions } from "./provider-emission-frontier";
+import {
+  accountingScopeFromInvocation,
+  parseObservationContext,
+  type AccountingRole,
+  type ObservationContextV1,
+} from "./observation-context";
+import {
+  getFrontierAlsStore,
+  getHttpAttemptsSnapshot,
+  observeEmissions,
+  observeOwnAttempts,
+  type HttpAttemptSnapshot,
+} from "./provider-emission-frontier";
 import {
   extractProviderUsageFromRunResult,
   type ProviderRequestUsageEntry,
@@ -29,7 +41,7 @@ export type ProviderUsageObservationStatus =
   | "interrupted"
   | "uncertain";

-export type ProviderUsageGranularity = "REQUEST" | "GENERATION_AGGREGATE";
+export type ProviderUsageGranularity = "REQUEST" | "GENERATION_AGGREGATE" | "SERVICE_SESSION";

 export type ProviderUsageObservationInput = {
   lane?: string | null;
@@ -64,6 +76,12 @@ export type ProviderUsageObservationInput = {
   idempotencyKey: string;
   errorCategory?: string | null;
   limits?: string[];
+  accountingScopeId?: string | null;
+  accountingRole?: AccountingRole | null;
+  observedAt?: Date | null;
+  observationContext?: ObservationContextV1 | null;
+  /** Historical v2 keys for the same emission. A hit skips a second insert. */
+  legacyIdempotencyKeys?: string[];
 };

 export type CostEstimate = {
@@ -109,6 +127,49 @@ export function buildIdempotencyKey(input: IdempotencyKeyInput): string {
   return createHash("sha256").update(canonical, "utf8").digest("hex");
 }

+/**
+ * New scopes only. The key ignores late work attribution, segment, amount and status.
+ * Historical rows keep finops-obs-v2.
+ */
+export function buildAccountingIdempotencyKey(input: {
+  lane?: string | null;
+  accountingScopeId: string;
+  slot: string;
+  providerResponseId?: string | null;
+}): string {
+  const canonical = [
+    "finops-obs-v3",
+    input.lane?.trim() ?? "",
+    input.accountingScopeId.trim(),
+    input.slot.trim(),
+    input.providerResponseId?.trim() ?? "",
+  ].join("\0");
+  return createHash("sha256").update(canonical, "utf8").digest("hex");
+}
+
+/**
+ * Parent correlation may see child attempts after merge.
+ * Only the current invocation is in this accounting scope.
+ * Attempts without a branch id stay visible for historical callers.
+ */
+export function selectAccountingAttempts(
+  attempts: readonly HttpAttemptSnapshot[],
+  invocationId: string | null | undefined,
+): HttpAttemptSnapshot[] {
+  const current = invocationId?.trim() || "";
+  if (!current) return [...attempts];
+  return attempts.filter((attempt) => !attempt.branchId || attempt.branchId === current);
+}
+
+export function attemptsIncludeForeignBranch(
+  attempts: readonly HttpAttemptSnapshot[],
+  invocationId: string | null | undefined,
+): boolean {
+  const current = invocationId?.trim() || "";
+  if (!current) return false;
+  return attempts.some((attempt) => Boolean(attempt.branchId) && attempt.branchId !== current);
+}
+
 /**
  * A replay that learns the work or the segment must update the original row.
  * The historical key formula stays unchanged, so an already attributed row is not rewritten.
@@ -639,21 +700,25 @@ export async function recordProviderUsageObservation(
     modelAppliedUnverified,
     applyLongContextTier: input.granularity !== "GENERATION_AGGREGATE",
   };
-  const cost =
-    input.costCoverage != null && input.estimatedCostUsd !== undefined
-      ? {
-          estimatedCostUsd: input.estimatedCostUsd,
-          costCoverage: mergeCostCoverage(
-            input.costCoverage,
-            modelAppliedUnverified ? "PARTIAL" : input.costCoverage,
-          ),
-          tariffVersion: estimateOpts.tariffVersion ?? TARIFF_CATALOG_VERSION,
-          limits: [
-            ...(input.limits ?? []),
-            ...(modelAppliedUnverified ? ["MODEL_APPLIED_UNVERIFIED"] : []),
-          ],
-        }
-      : estimateCostUsd(usageSlice, modelForTariff, estimateOpts);
+  const explicitCost =
+    input.costCoverage != null && input.estimatedCostUsd !== undefined;
+  const cost = explicitCost
+    ? {
+        estimatedCostUsd: input.estimatedCostUsd ?? null,
+        costCoverage: mergeCostCoverage(
+          input.costCoverage!,
+          modelAppliedUnverified ? "PARTIAL" : input.costCoverage!,
+        ),
+        tariffVersion: estimateOpts.tariffVersion ?? TARIFF_CATALOG_VERSION,
+        limits: [
+          ...(input.limits ?? []),
+          ...(modelAppliedUnverified ? ["MODEL_APPLIED_UNVERIFIED"] : []),
+        ],
+      }
+    : estimateCostUsd(usageSlice, modelForTariff, estimateOpts);
+  if (!explicitCost && input.costCoverage) {
+    cost.costCoverage = mergeCostCoverage(cost.costCoverage, input.costCoverage);
+  }

   const mergedLimits = [...new Set([...(input.limits ?? []), ...cost.limits])];
   const costCoverage =
@@ -664,6 +729,22 @@ export async function recordProviderUsageObservation(
   const id = randomUUID();
   const cognitiveWorkId = claimedWorkId(input) ?? input.cognitiveWorkId ?? null;
   const segmentIndex = claimedSegmentIndex(input);
+  const parsedContext = input.observationContext
+    ? parseObservationContext(input.observationContext)
+    : null;
+  if (input.observationContext && !parsedContext) {
+    mergedLimits.push("OBSERVATION_CONTEXT_REJECTED");
+  }
+  if (input.legacyIdempotencyKeys?.length) {
+    const prior = (
+      await db
+        .select({ id: providerUsageObservations.id })
+        .from(providerUsageObservations)
+        .where(inArray(providerUsageObservations.idempotencyKey, input.legacyIdempotencyKeys))
+        .limit(1)
+    )[0];
+    if (prior) return { inserted: false, id: prior.id };
+  }

   const inserted = await db
     .insert(providerUsageObservations)
@@ -704,6 +785,10 @@ export async function recordProviderUsageObservation(
       idempotencyKey: input.idempotencyKey,
       errorCategory: input.errorCategory ?? null,
       limitsJson: mergedLimits,
+      accountingScopeId: input.accountingScopeId ?? null,
+      accountingRole: input.accountingRole ?? null,
+      observedAt: input.observedAt ?? null,
+      observationContext: parsedContext,
       createdAt: new Date(),
     })
     .onConflictDoNothing({ target: providerUsageObservations.idempotencyKey })
@@ -741,8 +826,114 @@ export type NoraProviderUsageHookInput = {
   errorCategory?: string | null;
   /** FinOps limits merged before HTTP attempt correlation. */
   correlationLimits?: string[];
+  accountingScopeId?: string | null;
+  accountingRole?: AccountingRole | null;
+  actor?: ObservationContextV1["actor"];
+  invocationId?: string | null;
+  parentInvocationId?: string | null;
+  missionId?: string | null;
+  operationId?: string | null;
+  parentOperationId?: string | null;
+  overlapUnresolved?: boolean;
+  observationContext?: ObservationContextV1 | null;
 };

+function currentInvocationId(input: NoraProviderUsageHookInput): string | null {
+  return input.invocationId?.trim() || getFrontierAlsStore()?.invocationId || null;
+}
+
+function resolvedAccountingScopeId(input: NoraProviderUsageHookInput): string | null {
+  if (input.accountingScopeId?.trim()) return input.accountingScopeId.trim();
+  return (
+    accountingScopeFromInvocation(currentInvocationId(input)) ??
+    (input.generationId?.trim() ? `gen:${input.generationId.trim()}` : null)
+  );
+}
+
+function accountingWrite(
+  input: NoraProviderUsageHookInput,
+  slot: string,
+  legacyKey: string,
+): Pick<
+  ProviderUsageObservationInput,
+  | "lane"
+  | "accountingScopeId"
+  | "accountingRole"
+  | "observedAt"
+  | "observationContext"
+  | "idempotencyKey"
+  | "legacyIdempotencyKeys"
+  | "limits"
+> {
+  const lane = process.env.STUDIO_LANE?.trim().toUpperCase() || "UNKNOWN";
+  const accountingScopeId = resolvedAccountingScopeId(input);
+  const role: AccountingRole =
+    input.accountingRole ?? (input.overlapUnresolved ? "DETAIL" : "CONTRIBUTION");
+  const invocationId = currentInvocationId(input);
+  const context = parseObservationContext({
+    version: 1,
+    mode: input.observationContext?.mode ?? "UNKNOWN",
+    actor: input.actor ?? input.observationContext?.actor ?? "NORA",
+    contact:
+      input.observationContext?.contact ??
+      (input.status === "succeeded" ? "CONFIRMED" : input.status === "failed" ? "UNCERTAIN" : "UNKNOWN"),
+    attribution:
+      input.observationContext?.attribution ??
+      (input.ownerPilotId && (input.projectId || input.preparationId || input.cognitiveWorkId)
+        ? "EXACT"
+        : input.ownerPilotId
+          ? "PARTIAL"
+          : "UNATTRIBUTED"),
+    basis:
+      input.observationContext?.basis ??
+      (slot.startsWith("contribution:request")
+        ? "SDK_REQUEST_DETAIL"
+        : slot === "contribution:aggregate" || slot === "detail:aggregate"
+          ? "SDK_RUN_AGGREGATE"
+          : slot === "contribution:session"
+            ? "SERVICE_SESSION"
+            : "CORRELATION"),
+    coverage: input.overlapUnresolved ? "PARTIAL" : (input.observationContext?.coverage ?? "UNKNOWN"),
+    invocationId: invocationId ?? undefined,
+    parentInvocationId: input.parentInvocationId ?? undefined,
+    missionId: input.missionId ?? undefined,
+    operationId: input.operationId ?? undefined,
+    parentOperationId: input.parentOperationId ?? undefined,
+    branchId: invocationId ?? undefined,
+    detailReason:
+      input.observationContext?.detailReason ??
+      (input.overlapUnresolved
+        ? "OVERLAP_UNRESOLVED"
+        : slot === "detail:duration"
+          ? "DURATION_ONLY"
+          : slot.startsWith("detail:attempt")
+            ? "ATTEMPT_CORRELATION"
+            : undefined),
+    serviceMeasures: input.observationContext?.serviceMeasures,
+    admitted: input.observationContext?.admitted,
+    sessionId: input.observationContext?.sessionId,
+  });
+  const detailLimits =
+    role === "DETAIL" ? ["HTTP_ATTEMPT_CORRELATION_ONLY"] : [];
+  return {
+    lane,
+    accountingScopeId,
+    accountingRole: accountingScopeId ? role : null,
+    observedAt: accountingScopeId ? new Date() : null,
+    observationContext: context,
+    idempotencyKey: accountingScopeId
+      ? buildAccountingIdempotencyKey({
+          lane,
+          accountingScopeId,
+          slot,
+          providerResponseId: input.providerResponseId,
+        })
+      : legacyKey,
+    legacyIdempotencyKeys: accountingScopeId ? [legacyKey] : [],
+    limits: detailLimits,
+  };
+}
+
 /**
  * E04 wiring entrypoint — map Agents SDK run result → durable FinOps row (idempotent).
  * Safe to call from nora-adapter / run-nora-cognitive-turn once per provider invocation.
@@ -817,6 +1008,12 @@ async function recordPerRequestUsages(
       last = { inserted: false, id: existing.id };
       continue;
     }
+    const legacyKey = buildIdempotencyKey(keyInput);
+    const accounted = accountingWrite(
+      input,
+      `${input.overlapUnresolved ? "detail" : "contribution"}:request:${callOrdinal}`,
+      legacyKey,
+    );
     last = await recordProviderUsageObservation({
       ...observationCommon(input),
       inputTokens: entry.inputTokens,
@@ -824,10 +1021,16 @@ async function recordPerRequestUsages(
       totalTokens: entry.totalTokens,
       cachedInputTokens: entry.cachedInputTokens,
       reasoningTokens: entry.reasoningTokens,
-      providerRequests: 1,
+      providerRequests: accounted.accountingRole === "DETAIL" ? null : 1,
       granularity: "REQUEST",
-      idempotencyKey: buildIdempotencyKey(keyInput),
-      limits: baseLimits,
+      idempotencyKey: accounted.idempotencyKey,
+      legacyIdempotencyKeys: accounted.legacyIdempotencyKeys,
+      accountingScopeId: accounted.accountingScopeId,
+      accountingRole: accounted.accountingRole,
+      observedAt: accounted.observedAt,
+      observationContext: accounted.observationContext,
+      lane: accounted.lane,
+      limits: uniqueLimits([...baseLimits, ...(accounted.limits ?? [])]),
       durationMs: null,
     });
   }
@@ -847,6 +1050,12 @@ async function recordPerRequestUsages(
       segmentIndex: input.segmentIndex,
     });
     if (!existingDuration) {
+      const legacyKey = buildIdempotencyKey(durationKey);
+      const accounted = accountingWrite(
+        { ...input, accountingRole: "DETAIL" },
+        "detail:duration",
+        legacyKey,
+      );
       await recordProviderUsageObservation({
         ...observationCommon(input),
         inputTokens: null,
@@ -858,8 +1067,18 @@ async function recordPerRequestUsages(
         granularity: "GENERATION_AGGREGATE",
         costCoverage: "UNKNOWN",
         estimatedCostUsd: null,
-        idempotencyKey: buildIdempotencyKey(durationKey),
-        limits: uniqueLimits([...baseLimits, "GENERATION_DURATION_ONLY"]),
+        idempotencyKey: accounted.idempotencyKey,
+        legacyIdempotencyKeys: accounted.legacyIdempotencyKeys,
+        accountingScopeId: accounted.accountingScopeId,
+        accountingRole: "DETAIL",
+        observedAt: accounted.observedAt,
+        observationContext: accounted.observationContext,
+        lane: accounted.lane,
+        limits: uniqueLimits([
+          ...baseLimits,
+          "GENERATION_DURATION_ONLY",
+          ...(accounted.limits ?? []),
+        ]),
         durationMs: input.durationMs,
       });
     }
@@ -937,6 +1156,11 @@ export async function recordNoraProviderUsageFromRunResult(
   });
   if (existing) return { inserted: false, id: existing.id };

+  const legacyKey = buildIdempotencyKey(keyInput);
+  const slot = `${input.overlapUnresolved || input.accountingRole === "DETAIL" ? "detail" : "contribution"}:${
+    granularity === "GENERATION_AGGREGATE" ? "aggregate" : "request:0"
+  }`;
+  const accounted = accountingWrite(input, slot, legacyKey);
   return recordProviderUsageObservation({
     ...observationCommon(input),
     inputTokens: snapshot.inputTokens,
@@ -944,11 +1168,69 @@ export async function recordNoraProviderUsageFromRunResult(
     totalTokens: snapshot.totalTokens,
     cachedInputTokens: snapshot.cachedInputTokens,
     reasoningTokens: snapshot.reasoningTokens,
-    providerRequests: snapshot.providerRequests,
+    providerRequests: accounted.accountingRole === "DETAIL" ? null : snapshot.providerRequests,
     granularity,
-    idempotencyKey: buildIdempotencyKey(keyInput),
-    limits: aggregateLimits,
+    idempotencyKey: accounted.idempotencyKey,
+    legacyIdempotencyKeys: accounted.legacyIdempotencyKeys,
+    accountingScopeId: accounted.accountingScopeId,
+    accountingRole: accounted.accountingRole,
+    observedAt: accounted.observedAt,
+    observationContext: accounted.observationContext,
+    lane: accounted.lane,
+    limits: uniqueLimits([...aggregateLimits, ...(accounted.limits ?? [])]),
+  });
+}
+
+async function recordNativeBranchContributions(
+  input: NoraProviderUsageHookInput,
+  attempts: readonly HttpAttemptSnapshot[],
+): Promise<void> {
+  const parentScope = resolvedAccountingScopeId({
+    ...input,
+    accountingRole: "CONTRIBUTION",
+    overlapUnresolved: false,
   });
+  if (!parentScope) return;
+  const lane = process.env.STUDIO_LANE?.trim().toUpperCase() || "UNKNOWN";
+  for (const attempt of attempts) {
+    if (attempt.measuredInputTokens == null && attempt.measuredOutputTokens == null) continue;
+    const slot = `contribution:request:${attempt.attemptId}`;
+    await recordProviderUsageObservation({
+      ...observationCommon(input),
+      attemptId: attempt.attemptId,
+      granularity: "REQUEST",
+      status: input.status,
+      inputTokens: attempt.measuredInputTokens,
+      outputTokens: attempt.measuredOutputTokens,
+      totalTokens: attempt.measuredTotalTokens,
+      cachedInputTokens: attempt.measuredCachedInputTokens,
+      reasoningTokens: attempt.measuredReasoningTokens,
+      providerRequests: 1,
+      providerResponseId: attempt.providerResponseId,
+      lane,
+      accountingScopeId: parentScope,
+      accountingRole: "CONTRIBUTION",
+      observedAt: new Date(),
+      idempotencyKey: buildAccountingIdempotencyKey({
+        lane,
+        accountingScopeId: parentScope,
+        slot,
+        providerResponseId: attempt.providerResponseId,
+      }),
+      limits: ["NATIVE_BRANCH_MEASURE"],
+      observationContext: parseObservationContext({
+        version: 1,
+        mode: "UNKNOWN",
+        actor: input.actor ?? "NORA",
+        contact: "CONFIRMED",
+        attribution: input.ownerPilotId ? "PARTIAL" : "UNATTRIBUTED",
+        basis: "NATIVE_PARTIAL",
+        coverage: "PARTIAL",
+        invocationId: currentInvocationId(input) ?? undefined,
+        missionId: input.missionId ?? undefined,
+      }),
+    });
+  }
 }

 /**
@@ -978,9 +1260,24 @@ async function recordNoraProviderUsageWithHttpCorrelationBody(
   input: NoraProviderUsageHookInput,
 ): Promise<RecordProviderUsageObservationResult> {
   const observation = observeEmissions();
-  const httpAttempts = observation.collectionComplete
-    ? observation.attempts.filter((attempt) => attempt.state === "COMMITTED" || attempt.state === "UNCERTAIN")
-    : getHttpAttemptsSnapshot().filter((attempt) => attempt.state === "COMMITTED" || attempt.state === "UNCERTAIN");
+  const invocationId = currentInvocationId(input);
+  const visible = (
+    observation.collectionComplete ? observeOwnAttempts() : getHttpAttemptsSnapshot()
+  ).filter((attempt) => attempt.state === "COMMITTED" || attempt.state === "UNCERTAIN");
+  const httpAttempts = selectAccountingAttempts(visible, invocationId);
+  const foreignBranch = attemptsIncludeForeignBranch(visible, invocationId);
+  if (foreignBranch) {
+    input = {
+      ...input,
+      invocationId,
+      overlapUnresolved: true,
+      accountingRole: "DETAIL",
+      correlationLimits: [...(input.correlationLimits ?? []), "OVERLAP_UNRESOLVED"],
+    };
+    await recordNativeBranchContributions(input, httpAttempts);
+  } else if (invocationId) {
+    input = { ...input, invocationId };
+  }
   const sdkAttemptId = input.attemptId?.trim() ?? "";
   if (!observation.collectionComplete) {
     input = {
@@ -1041,6 +1338,12 @@ async function recordNoraProviderUsageWithHttpCorrelationBody(
       segmentIndex: input.segmentIndex,
     });
     if (existing) continue;
+    const legacyKey = buildIdempotencyKey(keyInput);
+    const accounted = accountingWrite(
+      { ...input, accountingRole: "DETAIL", attemptId: http.attemptId },
+      `detail:attempt:${http.attemptId}`,
+      legacyKey,
+    );
     await recordProviderUsageObservation({
       ...observationCommon(input),
       attemptId: http.attemptId,
@@ -1054,16 +1357,66 @@ async function recordNoraProviderUsageWithHttpCorrelationBody(
       providerRequests: null,
       costCoverage: "PARTIAL",
       estimatedCostUsd: null,
-      idempotencyKey: buildIdempotencyKey(keyInput),
+      idempotencyKey: accounted.idempotencyKey,
+      legacyIdempotencyKeys: accounted.legacyIdempotencyKeys,
+      accountingScopeId: accounted.accountingScopeId,
+      accountingRole: "DETAIL",
+      observedAt: accounted.observedAt,
+      observationContext: accounted.observationContext,
+      lane: accounted.lane,
       limits: uniqueLimits([
         ...incoming,
         "HTTP_ATTEMPT_CORRELATION_ONLY",
         "HTTP_ATTEMPT_USAGE_UNKNOWN",
         httpAttemptLimitMarker(http.attemptId),
         ...(sdkAttemptId ? [`SDK_ATTEMPT:${sdkAttemptId}`] : []),
+        ...(accounted.limits ?? []),
       ]),
     });
   }

   return primary;
+}
+
+/** Child runner usage, written before the result is reduced to text. */
+export async function recordSpecialistRunUsage(input: {
+  runResult: unknown;
+  missionId: string;
+  status: ProviderUsageObservationStatus;
+  modelRequested: string;
+  effortRequested: string;
+  ownerPilotId?: string | null;
+  projectId?: string | null;
+  preparationId?: string | null;
+  conversationId?: string | null;
+  turnId?: string | null;
+  cognitiveWorkId?: string | null;
+  parentInvocationId?: string | null;
+  parentGenerationId?: string | null;
+  operationId?: string | null;
+}): Promise<void> {
+  const invocationId = getFrontierAlsStore()?.invocationId ?? null;
+  await recordNoraProviderUsageWithHttpCorrelation({
+    runResult: input.runResult,
+    status: input.status,
+    operation: "nora.specialist_read",
+    generationId: `msn:${input.missionId}`,
+    modelRequested: input.modelRequested,
+    effortRequested: input.effortRequested,
+    modelApplied: null,
+    actor: "SPECIALIST",
+    missionId: input.missionId,
+    invocationId,
+    parentInvocationId: input.parentInvocationId,
+    accountingScopeId: `msn:${input.missionId}`,
+    ownerPilotId: input.ownerPilotId,
+    projectId: input.projectId,
+    preparationId: input.preparationId,
+    conversationId: input.conversationId,
+    turnId: input.turnId,
+    cognitiveWorkId: input.cognitiveWorkId,
+    operationId: input.operationId,
+    parentOperationId: input.parentGenerationId,
+    correlationLimits: ["SPECIALIST_SCOPE"],
+  });
 }
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/domains/documents/document-vision-punctual.ts b/projects/sfia-studio-next/web/src/domains/documents/document-vision-punctual.ts
index df5632174..43ab51dbe 100644
--- a/projects/sfia-studio-next/web/src/domains/documents/document-vision-punctual.ts
+++ b/projects/sfia-studio-next/web/src/domains/documents/document-vision-punctual.ts
@@ -81,6 +81,8 @@ export async function runDocumentVisionPunctual(input: {
     });
   }

+  const { randomUUID } = await import("node:crypto");
+  const attemptId = randomUUID();
   try {
     const resp = await input.client.responses.create({
       model: input.model ?? "gpt-6.1-terra",
@@ -97,34 +99,63 @@ export async function runDocumentVisionPunctual(input: {
     } catch {
       parsed = null;
     }
+    const reportedModel = (resp as { model?: unknown }).model;
+    const appliedModel =
+      typeof reportedModel === "string" && reportedModel.trim() ? reportedModel.trim() : null;
     const usage = {
       inputTokens: resp.usage?.input_tokens,
       outputTokens: resp.usage?.output_tokens,
       model: input.model ?? "gpt-6.1-terra",
+      modelApplied: appliedModel,
     };
     try {
-      const { randomUUID } = await import("node:crypto");
-      const { recordProviderUsageObservation, buildIdempotencyKey } =
+      const { recordProviderUsageObservation, buildIdempotencyKey, buildAccountingIdempotencyKey } =
         await import("@/domains/conversation/usage-accounting");
+      const { parseObservationContext } = await import("@/domains/conversation/observation-context");
       const fp = visionBytesFingerprint(req.bytes);
-      const attemptId = randomUUID();
+      const lane = process.env.STUDIO_LANE || "DEV";
+      const accountingScopeId = `vision:${attemptId}`;
       await recordProviderUsageObservation({
         operation: "vision.punctual",
         modelRequested: usage.model,
-        modelApplied: usage.model,
+        modelApplied: appliedModel,
         inputTokens: usage.inputTokens ?? null,
         outputTokens: usage.outputTokens ?? null,
+        attemptId,
+        accountingScopeId,
+        accountingRole: "CONTRIBUTION",
+        observedAt: new Date(),
+        observationContext: parseObservationContext({
+          version: 1,
+          mode: "UNKNOWN",
+          actor: "STUDIO",
+          contact: "CONFIRMED",
+          attribution: "UNATTRIBUTED",
+          basis: "NATIVE_REQUEST",
+          coverage: usage.inputTokens == null ? "PARTIAL" : "COMPLETE",
+        }),
+        idempotencyKey: buildAccountingIdempotencyKey({
+          lane,
+          accountingScopeId,
+          slot: "contribution:request:0",
+        }),
+        legacyIdempotencyKeys: [
+          buildIdempotencyKey({
+            granularity: "REQUEST",
+            lane,
+            operation: "vision.punctual",
+            attemptId,
+            callOrdinal: 0,
+          }),
+        ],
         status: text.trim().length > 0 ? "succeeded" : "failed",
         granularity: "REQUEST",
         costCoverage: "PARTIAL",
-        idempotencyKey: buildIdempotencyKey({
-          granularity: "REQUEST",
-          lane: process.env.STUDIO_LANE || "DEV",
-          operation: "vision.punctual",
-          attemptId,
-          callOrdinal: 0,
-        }),
-        limits: [...limits, `BYTES_FP_${fp}`],
+        limits: [
+          ...limits,
+          `BYTES_FP_${fp}`,
+          ...(appliedModel ? [] : ["MODEL_APPLIED_UNVERIFIED"]),
+        ],
       });
     } catch {
       /* FinOps best-effort */
diff --git a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
index 9e42c86b6..48d9a266c 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-projection.ts
@@ -48,7 +48,9 @@ export function isHttpAttemptCorrelationCompanion(row: {

 export function isBillableFinOpsObservationRow(row: {
   limitsJson?: string[] | null;
+  accountingRole?: string | null;
 }): boolean {
+  if (row.accountingRole === "DETAIL") return false;
   return !limitsJsonMarksHttpAttemptCorrelationOnly(row.limitsJson);
 }

@@ -137,6 +139,20 @@ export function finOpsModelDisplayLabel(input: {
   return null;
 }

+/** A segment that mixes several models is not attributed to the first row. */
+export function finOpsSliceModelLabel(
+  slice: Array<{ modelApplied?: string | null; modelRequested?: string | null }>,
+): string | null {
+  const labels = new Set<string>();
+  for (const row of slice) {
+    const label = finOpsModelDisplayLabel(row);
+    if (label) labels.add(label);
+  }
+  if (labels.size === 0) return null;
+  if (labels.size > 1) return "Mixte — ventilation non établie";
+  return [...labels][0]!;
+}
+
 /** Subtext under « Couverture mesure » — avoids 100 % / 0 % estimation mismatch without lying. */
 export function finOpsMeasureCoverageSubtext(kpis: {
   totalRequests: number;
diff --git a/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts b/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
index 52d87e2ce..fa427167c 100644
--- a/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/finops/usage-read-service.ts
@@ -19,6 +19,7 @@ import {
   projectFinOpsWorkMeasures,
   finOpsConfirmedValueLabel,
   finOpsModelDisplayLabel,
+  finOpsSliceModelLabel,
   isFinOpsWorkAttributionConflict,
   sumBillableProviderRequests,
   mapCognitiveWorkStatusLabel,
@@ -905,10 +906,7 @@ export async function loadFinOpsWorkDetail(
           segmentIndex < 0
             ? "Observation non attribuée à un segment"
             : head?.operation?.trim() || `Segment ${String(segmentIndex + 1).padStart(2, "0")}`,
-        model: finOpsModelDisplayLabel({
-          modelApplied: head?.modelApplied,
-          modelRequested: head?.modelRequested,
-        }),
+        model: finOpsSliceModelLabel(slice),
         effort: finOpsConfirmedValueLabel({
           applied: head?.effortApplied,
           requested: head?.effortRequested,
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/derived-embedding-service.ts b/projects/sfia-studio-next/web/src/domains/knowledge/derived-embedding-service.ts
index 1b522e7b1..df68674c0 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/derived-embedding-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/derived-embedding-service.ts
@@ -79,43 +79,75 @@ export async function embedQueryText(
   });
   const vector = res.data[0]?.embedding;
   if (!vector?.length) return null;
-  const tokens = res.usage?.total_tokens ?? 0;
+  const reportedTokens = res.usage?.total_tokens;
+  const tokens = typeof reportedTokens === "number" ? reportedTokens : null;
   if (opts?.recordUsage === false) {
-    return { vector, tokens };
+    return { vector, tokens: tokens ?? 0 };
   }
   try {
     const { randomUUID } = await import("node:crypto");
-    const { recordProviderUsageObservation, buildIdempotencyKey } = await import(
-      "@/domains/conversation/usage-accounting"
+    const { recordProviderUsageObservation, buildIdempotencyKey, buildAccountingIdempotencyKey } =
+      await import("@/domains/conversation/usage-accounting");
+    const { parseObservationContext } = await import(
+      "@/domains/conversation/observation-context"
     );
     const fp = contentFingerprint(q).slice(0, 12);
-    // Distinct HTTP consumption ⇒ caller attemptId or fresh UUID (not content FP).
     const attemptId = opts?.attemptId?.trim() || randomUUID();
+    const lane = process.env.STUDIO_LANE || "DEV";
+    const accountingScopeId = `emb:${attemptId}`;
+    const legacyKey = buildIdempotencyKey({
+      granularity: "REQUEST",
+      lane,
+      operation: "embeddings.derived_query",
+      projectId: opts?.projectId ?? undefined,
+      attemptId,
+      callOrdinal: 0,
+    });
     await recordProviderUsageObservation({
       operation: "embeddings.derived_query",
       modelRequested: DERIVED_EMBEDDING_MODEL,
-      modelApplied: DERIVED_EMBEDDING_MODEL,
-      inputTokens: tokens || null,
-      outputTokens: 0,
+      modelApplied: null,
+      inputTokens: tokens,
+      outputTokens: null,
       status: "succeeded",
       granularity: "REQUEST",
       costCoverage: "PARTIAL",
       projectId: opts?.projectId ?? null,
       ownerPilotId: opts?.ownerPilotId ?? null,
-      idempotencyKey: buildIdempotencyKey({
-        granularity: "REQUEST",
-        lane: process.env.STUDIO_LANE || "DEV",
-        operation: "embeddings.derived_query",
-        projectId: opts?.projectId ?? undefined,
-        attemptId,
-        callOrdinal: 0,
+      attemptId,
+      accountingScopeId,
+      accountingRole: "CONTRIBUTION",
+      observedAt: new Date(),
+      idempotencyKey: buildAccountingIdempotencyKey({
+        lane,
+        accountingScopeId,
+        slot: "contribution:request:0",
+      }),
+      legacyIdempotencyKeys: [legacyKey],
+      observationContext: parseObservationContext({
+        version: 1,
+        mode: "UNKNOWN",
+        actor: "STUDIO",
+        contact: "CONFIRMED",
+        attribution: opts?.projectId ? "EXACT" : "PARTIAL",
+        basis: "NATIVE_REQUEST",
+        coverage: tokens == null ? "PARTIAL" : "COMPLETE",
+        measurementProvenance: { modelApplied: "UNAVAILABLE", tokens: tokens == null ? "UNAVAILABLE" : "PROVIDER" },
       }),
-      limits: ["DERIVED_QUERY_EMBED", "EMBEDDING_TARIFF_PARTIAL", `FP_${fp}`],
+      limits: [
+        "DERIVED_QUERY_EMBED",
+        "EMBEDDING_TARIFF_PARTIAL",
+        "MODEL_APPLIED_UNVERIFIED",
+        "EMBEDDING_OUTPUT_NOT_APPLICABLE",
+        "MODEL_APPLIED_UNVERIFIED",
+        "EMBEDDING_OUTPUT_NOT_APPLICABLE",
+        `FP_${fp}`,
+      ],
     });
   } catch {
     /* FinOps best-effort */
   }
-  return { vector, tokens };
+  return { vector, tokens: tokens ?? 0 };
 }

 export function collectAdmissibleKnowledgeSources(bundle: Awaited<
@@ -281,9 +313,9 @@ export async function rebuildDerivedIndexFromProjectKnowledge(input: {
     await recordProviderUsageObservation({
       operation: "embeddings.derived_index_rebuild",
       modelRequested: DERIVED_EMBEDDING_MODEL,
-      modelApplied: DERIVED_EMBEDDING_MODEL,
-      inputTokens: emb.usage?.total_tokens ?? null,
-      outputTokens: 0,
+      modelApplied: null,
+      inputTokens: typeof emb.usage?.total_tokens === "number" ? emb.usage.total_tokens : null,
+      outputTokens: null,
       status: "succeeded",
       granularity: "REQUEST",
       costCoverage: "PARTIAL",
@@ -304,6 +336,8 @@ export async function rebuildDerivedIndexFromProjectKnowledge(input: {
         "DERIVED_INDEX_PG",
         "ADMISSIBLE_SOURCES_ONLY",
         "EMBEDDING_TARIFF_PARTIAL",
+        "MODEL_APPLIED_UNVERIFIED",
+        "EMBEDDING_OUTPUT_NOT_APPLICABLE",
         `BACKEND_${derivedEmbeddingBackend().toUpperCase()}`,
       ],
     });
@@ -533,9 +567,9 @@ export async function upsertDerivedAdmissibleSource(input: {
     await recordProviderUsageObservation({
       operation: "embeddings.derived_index_upsert",
       modelRequested: DERIVED_EMBEDDING_MODEL,
-      modelApplied: DERIVED_EMBEDDING_MODEL,
-      inputTokens: emb.usage?.total_tokens ?? null,
-      outputTokens: 0,
+      modelApplied: null,
+      inputTokens: typeof emb.usage?.total_tokens === "number" ? emb.usage.total_tokens : null,
+      outputTokens: null,
       status: "succeeded",
       granularity: "REQUEST",
       costCoverage: "PARTIAL",
diff --git a/projects/sfia-studio-next/web/src/lib/observability.ts b/projects/sfia-studio-next/web/src/lib/observability.ts
index 279835c1b..103b5534f 100644
--- a/projects/sfia-studio-next/web/src/lib/observability.ts
+++ b/projects/sfia-studio-next/web/src/lib/observability.ts
@@ -40,7 +40,12 @@ export type ObsEvent = {
   build_id: string | null;
   request_id?: string;
   operation_id?: string;
+  parent_operation_id?: string;
   generation_id?: string;
+  work_id?: string;
+  invocation_id?: string;
+  mission_id?: string;
+  accounting_scope_id?: string;
   attempt_id?: string;
   provider_request_id?: string | null;
   resource_ref?: string;
@@ -132,6 +137,11 @@ const META_ALLOWLIST = new Set([
   "capitalisation_failed_count",
   "qualification_status",
   "reply_status",
+  "actor",
+  "accounting_scope_id",
+  "mission_id",
+  "invocation_id",
+  "work_id",
 ]);

 const SECRET_VALUE =
@@ -452,6 +462,70 @@ export function queryObsByOperationId(operationId: string): {
   };
 }

+/** Bounded diagnostic read. One identity at a time. Does not scan other lanes. */
+export function queryObsByCorrelation(input: {
+  operationId?: string;
+  workId?: string;
+  invocationId?: string;
+  missionId?: string;
+  accountingScopeId?: string;
+}): {
+  status: "AVAILABLE" | "NOT_FOUND" | "SINK_UNAVAILABLE" | "REFUSED";
+  events: ObsEvent[];
+  sinkDir: string | null;
+} {
+  const wanted = [
+    input.operationId,
+    input.workId,
+    input.invocationId,
+    input.missionId,
+    input.accountingScopeId,
+  ].filter((value) => value?.trim());
+  if (wanted.length !== 1) {
+    return { status: "REFUSED", events: [], sinkDir: null };
+  }
+  const needle = wanted[0]!.trim();
+  const sink = openObsSinkReadOnly();
+  if (!sink.ok) return { status: "SINK_UNAVAILABLE", events: [], sinkDir: null };
+  const events: ObsEvent[] = [];
+  let files: string[] = [];
+  try {
+    files = readdirSync(sink.dir)
+      .filter((f) => f.startsWith("events-") && f.endsWith(".jsonl"))
+      .sort();
+  } catch {
+    return { status: "SINK_UNAVAILABLE", events: [], sinkDir: sink.dir };
+  }
+  for (const f of files) {
+    let raw = "";
+    try {
+      raw = readFileSync(join(sink.dir, f), "utf8");
+    } catch {
+      continue;
+    }
+    for (const line of raw.split("\n")) {
+      if (!line.trim()) continue;
+      try {
+        const ev = JSON.parse(line) as ObsEvent;
+        const hit =
+          ev.operation_id === needle ||
+          ev.work_id === needle ||
+          ev.invocation_id === needle ||
+          ev.mission_id === needle ||
+          ev.accounting_scope_id === needle;
+        if (hit) events.push(ev);
+      } catch {
+        /* skip corrupt line */
+      }
+    }
+  }
+  return {
+    status: events.length ? "AVAILABLE" : "NOT_FOUND",
+    events,
+    sinkDir: sink.dir,
+  };
+}
+
 /**
  * DATA-01 retention: purge technical JSONL older than retentionDays under the lane sink only.
  * Never deletes outside resolved obs dir; never touches métier DB.
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-http-attempt-finops-correlation.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-http-attempt-finops-correlation.test.ts
index 2bff5216a..de0e2d59b 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-http-attempt-finops-correlation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-http-attempt-finops-correlation.test.ts
@@ -25,6 +25,13 @@ const insertCalls: Array<{

 vi.mock("@/db/client", () => ({
   db: {
+    select: () => ({
+      from: () => ({
+        where: () => ({
+          limit: () => Promise.resolve([]),
+        }),
+      }),
+    }),
     insert: () => ({
       values: (row: {
         attemptId?: string | null;
diff --git a/projects/sfia-studio-next/web/tests/unit/tra01-accounting-scope.test.ts b/projects/sfia-studio-next/web/tests/unit/tra01-accounting-scope.test.ts
new file mode 100644
index 000000000..e0afba33b
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/tra01-accounting-scope.test.ts
@@ -0,0 +1,126 @@
+import { describe, expect, it } from "vitest";
+import {
+  attemptsIncludeForeignBranch,
+  buildAccountingIdempotencyKey,
+  selectAccountingAttempts,
+} from "@/domains/conversation/usage-accounting";
+import { parseObservationContext } from "@/domains/conversation/observation-context";
+import {
+  finOpsSliceModelLabel,
+  isBillableFinOpsObservationRow,
+} from "@/domains/finops/usage-projection";
+import type { HttpAttemptSnapshot } from "@/domains/conversation/provider-emission-frontier";
+
+function attempt(partial: Partial<HttpAttemptSnapshot> & { attemptId: string }): HttpAttemptSnapshot {
+  return {
+    state: "COMMITTED",
+    kind: "http.responses",
+    campaignId: null,
+    modelHint: null,
+    urlHost: "api.openai.com",
+    usageState: "MEASURED",
+    measuredInputTokens: null,
+    measuredOutputTokens: null,
+    measuredTotalTokens: null,
+    measuredCachedInputTokens: null,
+    measuredReasoningTokens: null,
+    providerResponseId: null,
+    ...partial,
+  };
+}
+
+describe("TRA-01 accounting scope", () => {
+  it("keeps a v3 key stable when work attribution arrives later", () => {
+    const first = buildAccountingIdempotencyKey({
+      lane: "DEV",
+      accountingScopeId: "inv:parent",
+      slot: "contribution:aggregate",
+    });
+    const replay = buildAccountingIdempotencyKey({
+      lane: "DEV",
+      accountingScopeId: "inv:parent",
+      slot: "contribution:aggregate",
+    });
+    expect(first).toBe(replay);
+    expect(first).not.toBe(
+      buildAccountingIdempotencyKey({
+        lane: "DEV",
+        accountingScopeId: "msn:child",
+        slot: "contribution:aggregate",
+      }),
+    );
+  });
+
+  it("does not treat another branch as part of the current scope", () => {
+    const attempts = [
+      attempt({ attemptId: "parent", branchId: "inv-parent" }),
+      attempt({ attemptId: "child", branchId: "inv-child" }),
+      attempt({ attemptId: "legacy" }),
+    ];
+    expect(selectAccountingAttempts(attempts, "inv-parent").map((row) => row.attemptId)).toEqual([
+      "parent",
+      "legacy",
+    ]);
+    expect(attemptsIncludeForeignBranch(attempts, "inv-parent")).toBe(true);
+    expect(attemptsIncludeForeignBranch(attempts, "inv-child")).toBe(true);
+  });
+
+  it("keeps historical rows billable and excludes new DETAIL rows", () => {
+    expect(isBillableFinOpsObservationRow({ limitsJson: [], accountingRole: null })).toBe(true);
+    expect(
+      isBillableFinOpsObservationRow({
+        limitsJson: ["HTTP_ATTEMPT_CORRELATION_ONLY"],
+        accountingRole: null,
+      }),
+    ).toBe(false);
+    expect(
+      isBillableFinOpsObservationRow({
+        limitsJson: ["HTTP_ATTEMPT_CORRELATION_ONLY"],
+        accountingRole: "DETAIL",
+      }),
+    ).toBe(false);
+    expect(
+      isBillableFinOpsObservationRow({
+        limitsJson: [],
+        accountingRole: "CONTRIBUTION",
+      }),
+    ).toBe(true);
+  });
+
+  it("does not attribute a mixed segment to the first model", () => {
+    expect(
+      finOpsSliceModelLabel([
+        { modelRequested: "gpt-6-luna", modelApplied: null },
+        { modelRequested: "gpt-6.1-terra", modelApplied: "gpt-6.1-terra" },
+      ]),
+    ).toBe("Mixte — ventilation non établie");
+  });
+
+  it("rejects a context that carries a secret or an unknown version", () => {
+    expect(
+      parseObservationContext({
+        version: 1,
+        mode: "LIVE",
+        actor: "STUDIO",
+        contact: "CONFIRMED",
+        attribution: "EXACT",
+        basis: "SERVICE_SESSION",
+        coverage: "PARTIAL",
+        sessionId: "sk-secretvalue123456",
+      })?.sessionId,
+    ).toBeUndefined();
+    expect(parseObservationContext({ version: 2, mode: "LIVE" })).toBeNull();
+    const audio = parseObservationContext({
+      version: 1,
+      mode: "LIVE",
+      actor: "STUDIO",
+      contact: "CONFIRMED",
+      attribution: "EXACT",
+      basis: "SERVICE_SESSION",
+      coverage: "PARTIAL",
+      serviceMeasures: { audioDurationMs: 60000, audioBytes: 1200, audioBasis: "PCM_ACCEPTED" },
+    });
+    expect(audio?.serviceMeasures?.audioDurationMs).toBe(60000);
+    expect(audio?.serviceMeasures?.audioBytes).toBe(1200);
+  });
+});
```
