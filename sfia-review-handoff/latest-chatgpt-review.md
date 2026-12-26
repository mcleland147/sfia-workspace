# Review Pack FULL — ML5 Macro-lot C — consolidation finale et livraison RECETTE

Date : 2026-12-26 16:25 Europe/Paris
Mandat : SFIA STUDIO NEXT — ML5 — MACRO-LOT C — CONSOLIDATION FINALE ET LIVRAISON CONDITIONNELLE RECETTE
Profil : Critical
Cycle principal : C08
Cycles supports : C09, C12
CKC : carte synthetique candidate. Guidance experimentale uniquement.

## Git Truth

- Depot : mcleland147/sfia-workspace
- Machine : MacBook-Air.local, macOS 27.4, arm64. Machine source, pas l'installation vierge.
- Branche : fix/next-ml5-consolidation-c
- HEAD initial local : a7f1c3a3bd30e519a8466b4b8acd88718d73c3e6
- HEAD distant initial : 00dd986abfae6e0fbe13d387f51c8de5f63ebcd8
- SHA de construction : 8b7e8df73ab151f360fc6c5bdea3836150aeea92
- HEAD documentaire : e6ee2a94c809384433c7160d128464b9ac3e8bf9
- Arbre web : 013ee11ee03ddc4e526f1385e3e594e9bee3f0d3
- origin/main : 9d714b9728afd8a0b5097a42622f162cb8a2211f
- Handoff ML5 immuable relu : 60c2d09a1a937af3c571ce7e02cb1b30f66a7001 blob 5f2c53c4764bbb957be8e3d83b46fda49ffe49f6
- Handoff courant avant publication : 978c729dea53bc4391f6804b7cab9fbd6b673676

## Diagnostic

Correctif local a7f1c3a3 : modele UNVERIFIED si attestation non uniforme. Preserve.

Risque complementaire reproduit avant correction :
- agregat 30 / 6 / 36
- 3 reponses mixtes
- 2 mesures 10/2, 1 entree malformee
- requests absent
- contributions persistees : 20 / 4 / 24
Le ledger presentait 24 tokens comme consommation exhaustive.

Correction : si details incomplets, divergents ou entrees droppees, et si un agregat SDK existe, la contribution billable est l'agregat. Les details restants sont conserves en DETAIL. Si aucun agregat, les mesures observees restent avec PARTIAL_USAGE_COVERAGE. Aucun nombre de requetes invente.

## Matrice

| Sujet | Ecart | Cause | Reproduction | Correction | Test | Preuve | Resultat | Limite | Reserve | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Modele | index usage/reponse | contrat SDK sans identite | cycle precedent | UNVERIFIED si non uniforme | unit + PG | DETERMINISTIC | PASS | effort UNVERIFIED | effort | reception |
| Agregat | 24 au lieu de 36 | details droppes + requests null | PG avant correction | agregat billable | ml5-c-usage-model-correlation | DETERMINISTIC | PASS | scenario non observe LIVE | — | — |
| LIVE DEV | attestation | — | tcmd_854b6150 | — | ledger KNOWN gpt-6-luna | REAL BOUNDARY | PASS | tour leger | — | — |

## Qualification

- CI :5436 PASS 37/37, 2 parcours navigateur
- Tests cibles FinOps PASS
- LIVE DEV tcmd_854b6150 COMPLETE, modele gpt-6-luna, contributions 683/153 et 19501/214
- Acquis Atlas Morris 24/12 preserves, non rejoues

## Livraison

- DEV :3100 build LBbICKS2A3EWwQoDY-mIZ, SHA OBS 8b7e8df73
- RECETTE :3200 build 7Anxz_EngMLVzJUbbUM6Z, worktree sfia-wt-recette-8b7e8df73
- cursor=LIVE github=REAL lane=RECETTE
- Compteurs 35/1257/132/6/622/130 inchanges
- Dump SHA-256 c4f0d23e26551df686849d2cb6975147bf15466b4c7064c1caf46869ab82c549
- Smoke authentifie RECETTE NOT RUN
- Aucun appel Nora LIVE Cursor en RECETTE

## Reserves

ATLAS-011, ATLAS-018, inventaire 2/3, Playwright ATLAS-007, six integrations, quatre revocations C4, C18, isolation cookies, cause historique ATLAS-005, cout facture, effort UNVERIFIED, escalade et delegation LIVE, code HTTP S4.

## Verdict

READY FOR MORRIS FINAL RECETTE ACCEPTANCE —
MACRO-LOT C CONSOLIDATED —
CANDIDATE PUBLISHED AND DEPLOYED —
WITH CARRIED RESERVES.

MACRO-LOT C NOT ACCEPTED. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## Instruction ChatGPT

Relire depuis Git sfia/review-handoff / sfia-review-handoff/latest-chatgpt-review.md. Verifier le diff, les invariants FinOps, la CI, les SHA distants, l'identite RECETTE, les reserves et les conditions du mandat avant de recommander la reception finale a Morris.

## Fichiers crees — contenu integral

### projects/sfia-studio-next/web/tests/integration/ml5-c-usage-model-correlation.pg.test.ts

```
/**
 * ML5-C — persisted FinOps contributions keep attested aggregates when
 * per-request details are incomplete, and never invent a model identity.
 */
import { describe, expect, it, vi } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

vi.hoisted(() => {
  process.env.STUDIO_LANE = "DEV";
});

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { providerUsageObservations } from "@/db/schema";
import { recordNoraProviderUsageFromRunResult } from "@/domains/conversation/usage-accounting";
import { filterBillableFinOpsRows } from "@/domains/finops/usage-projection";

const hasDb = Boolean(process.env.DATABASE_URL);

async function rowsFor(generationId: string) {
  return db
    .select()
    .from(providerUsageObservations)
    .where(eq(providerUsageObservations.generationId, generationId));
}

function billable(rows: Awaited<ReturnType<typeof rowsFor>>) {
  return filterBillableFinOpsRows(rows);
}

function sum(rows: Array<{ inputTokens: number | null; outputTokens: number | null }>) {
  return {
    input: rows.reduce((total, row) => total + (row.inputTokens ?? 0), 0),
    output: rows.reduce((total, row) => total + (row.outputTokens ?? 0), 0),
  };
}

describe.skipIf(!hasDb)("ML5-C usage model and aggregate correlation (PostgreSQL)", () => {
  it("records the uniform attested model on each complete request row", async () => {
    const generationId = `gen_uni_${Date.now()}`;
    await recordNoraProviderUsageFromRunResult({
      runResult: {
        rawResponses: [
          { providerData: { model: "gpt-6-luna" } },
          { providerData: { model: "gpt-6-luna" } },
        ],
        state: {
          usage: {
            requests: 2,
            inputTokens: 20,
            outputTokens: 4,
            requestUsageEntries: [
              { inputTokens: 10, outputTokens: 2 },
              { inputTokens: 10, outputTokens: 2 },
            ],
          },
        },
      },
      status: "succeeded",
      generationId,
      attemptId: `att_uni_${Date.now()}`,
      operation: "test.model_uniform",
      modelRequested: "gpt-6-luna",
      modelApplied: "gpt-6-luna",
      segmentIndex: 0,
    });
    const contributions = billable(await rowsFor(generationId)).filter(
      (row) => (row.inputTokens ?? 0) > 0,
    );
    expect(contributions).toHaveLength(2);
    expect(contributions.every((row) => row.modelApplied === "gpt-6-luna")).toBe(true);
    expect(sum(contributions)).toEqual({ input: 20, output: 4 });
  });

  it("keeps the SDK aggregate when a malformed detail would otherwise persist 24 of 36 tokens", async () => {
    const generationId = `gen_drop_${Date.now()}`;
    const runResult = {
      rawResponses: [
        { providerData: { model: "gpt-6-luna" } },
        { providerData: { model: "gpt-6.1-terra" } },
        { providerData: { model: "gpt-6.2-sol" } },
      ],
      state: {
        usage: {
          inputTokens: 30,
          outputTokens: 6,
          totalTokens: 36,
          requestUsageEntries: [
            { inputTokens: 10, outputTokens: 2 },
            { endpoint: "responses.create" },
            { inputTokens: 10, outputTokens: 2 },
          ],
        },
      },
    };
    const first = await recordNoraProviderUsageFromRunResult({
      runResult,
      status: "succeeded",
      generationId,
      attemptId: `att_drop_${Date.now()}`,
      operation: "test.dropped_aggregate",
      modelRequested: "gpt-6-luna",
      modelApplied: "UNVERIFIED",
      segmentIndex: 0,
    });
    expect(first.inserted).toBe(true);
    const rows = await rowsFor(generationId);
    const contributions = billable(rows);
    expect(sum(contributions)).toEqual({ input: 30, output: 6 });
    expect(contributions.every((row) => row.modelApplied === "UNVERIFIED")).toBe(true);
    expect(contributions.some((row) => row.granularity === "GENERATION_AGGREGATE")).toBe(true);
    const details = rows.filter((row) => row.accountingRole === "DETAIL" && row.inputTokens === 10);
    expect(details).toHaveLength(2);

    const replay = await recordNoraProviderUsageFromRunResult({
      runResult,
      status: "succeeded",
      generationId,
      attemptId: `att_drop_${Date.now()}`,
      operation: "test.dropped_aggregate",
      modelRequested: "gpt-6-luna",
      modelApplied: "UNVERIFIED",
      segmentIndex: 0,
    });
    expect(replay.inserted).toBe(false);
    expect(sum(billable(await rowsFor(generationId)))).toEqual({ input: 30, output: 6 });
  });

  it("prefers the aggregate when request count or detail sums diverge", async () => {
    const generationId = `gen_div_${Date.now()}`;
    await recordNoraProviderUsageFromRunResult({
      runResult: {
        rawResponses: [{ providerData: { model: "gpt-6-luna" } }],
        state: {
          usage: {
            requests: 3,
            inputTokens: 30,
            outputTokens: 6,
            requestUsageEntries: [
              { inputTokens: 10, outputTokens: 2 },
              { inputTokens: 10, outputTokens: 2 },
            ],
          },
        },
      },
      status: "succeeded",
      generationId,
      attemptId: `att_div_${Date.now()}`,
      operation: "test.detail_divergence",
      modelRequested: "gpt-6-luna",
      modelApplied: "gpt-6-luna",
      segmentIndex: 0,
    });
    expect(sum(billable(await rowsFor(generationId)))).toEqual({ input: 30, output: 6 });
  });

  it("keeps partial observed details when no aggregate is available", async () => {
    const generationId = `gen_part_${Date.now()}`;
    await recordNoraProviderUsageFromRunResult({
      runResult: {
        rawResponses: [{ providerData: {} }],
        state: {
          usage: {
            requestUsageEntries: [
              { inputTokens: 10, outputTokens: 2 },
              { endpoint: "responses.create" },
            ],
          },
        },
      },
      status: "succeeded",
      generationId,
      attemptId: `att_part_${Date.now()}`,
      operation: "test.partial_no_aggregate",
      modelRequested: "gpt-6-luna",
      modelApplied: "UNVERIFIED",
      segmentIndex: 0,
    });
    const contributions = billable(await rowsFor(generationId));
    expect(sum(contributions)).toEqual({ input: 10, output: 2 });
    expect(contributions.every((row) => row.modelApplied === "UNVERIFIED")).toBe(true);
    expect(
      contributions.some((row) => (row.limitsJson ?? []).includes("PARTIAL_USAGE_COVERAGE")),
    ).toBe(true);
  });

  it("does not add cache or reasoning tokens on top of input and output", async () => {
    const generationId = `gen_cache_${Date.now()}`;
    await recordNoraProviderUsageFromRunResult({
      runResult: {
        rawResponses: [{ providerData: { model: "gpt-6-luna" } }],
        state: {
          usage: {
            requests: 1,
            inputTokens: 100,
            outputTokens: 20,
            totalTokens: 120,
            inputTokensDetails: [{ cached_tokens: 40 }],
            outputTokensDetails: [{ reasoning_tokens: 8 }],
            requestUsageEntries: [
              {
                inputTokens: 100,
                outputTokens: 20,
                inputTokensDetails: [{ cached_tokens: 40 }],
                outputTokensDetails: [{ reasoning_tokens: 8 }],
              },
            ],
          },
        },
      },
      status: "succeeded",
      generationId,
      attemptId: `att_cache_${Date.now()}`,
      operation: "test.cache_reasoning",
      modelRequested: "gpt-6-luna",
      modelApplied: "gpt-6-luna",
      segmentIndex: 0,
    });
    const contributions = billable(await rowsFor(generationId)).filter(
      (row) => (row.inputTokens ?? 0) > 0,
    );
    expect(contributions).toHaveLength(1);
    expect(contributions[0]!.cachedInputTokens).toBe(40);
    expect(contributions[0]!.reasoningTokens).toBe(8);
    expect(contributions[0]!.totalTokens).toBe(120);
  });

  it("records UNVERIFIED when model attestation is absent or partial", async () => {
    const generationId = `gen_abs_${Date.now()}`;
    await recordNoraProviderUsageFromRunResult({
      runResult: {
        rawResponses: [
          { providerData: { model: "gpt-6-luna" } },
          { providerData: {} },
        ],
        state: {
          usage: {
            requests: 2,
            inputTokens: 20,
            outputTokens: 4,
            requestUsageEntries: [
              { inputTokens: 10, outputTokens: 2 },
              { inputTokens: 10, outputTokens: 2 },
            ],
          },
        },
      },
      status: "succeeded",
      generationId,
      attemptId: `att_abs_${Date.now()}`,
      operation: "test.partial_model",
      modelRequested: "gpt-6-luna",
      modelApplied: "UNVERIFIED",
      segmentIndex: 0,
    });
    const contributions = billable(await rowsFor(generationId)).filter(
      (row) => (row.inputTokens ?? 0) > 0,
    );
    expect(contributions.every((row) => row.modelApplied === "UNVERIFIED")).toBe(true);
    expect(sum(contributions)).toEqual({ input: 20, output: 4 });
  });
});

```

### projects/sfia-studio-next/exploitation/manifestes/ml5-c-final-consolidation-recette-manifest-20261226.md

```
# Manifeste ENV-01 — ML5 C consolidation finale — RECETTE — 2026-12-26

`delivery_id`: ML5-C-FINAL-CONSOLIDATION-RECETTE-20261226

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| SHA de construction | `8b7e8df73ab151f360fc6c5bdea3836150aeea92` | idem |
| `web_tree` | `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3` | idem |
| `build_id` | `LBbICKS2A3EWwQoDY-mIZ` | `7Anxz_EngMLVzJUbbUM6Z` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-c` | `/Users/morris/Projects/sfia-wt-recette-8b7e8df73` |
| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 033 | 033 |
| Version | `0.0.0-dev` | `0.0.0-dev` |

Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-c-final-20261226T151941Z.dump`
SHA-256 : `c4f0d23e26551df686849d2cb6975147bf15466b4c7064c1caf46869ab82c549`
Rollback runtime : worktree `sfia-wt-recette-52dd866d7`, build `4k-80c3RNj4_FKpFxG83c`.
Compteurs avant/après : 35 / 1257 / 132 / 6 / 622 / 130.
Smoke authentifié RECETTE : NOT RUN. Aucun appel Nora LIVE Cursor en RECETTE.
NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

```

## Diff depuis HEAD distant initial

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
index 489b9ac5d..31d987d11 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
@@ -1,5 +1,13 @@
 # TRA-01 — Suivi de construction

+## Checkpoint ML5 C consolidé — 26/12/2026
+
+Candidat `8b7e8df73` servi en DEV et RECETTE. Si les détails de consommation sont incomplets ou divergents, l’agrégat SDK fiable reste la contribution comptable. Les détails restants sont conservés en DETAIL. C non réceptionné. NO RELEASE.
+
+## Checkpoint ML5 C — qualification technique après LIVE RECETTE — 24/12/2026
+
+Les tours Morris `tcmd_41978fea` et `tcmd_23d873e4` sont corrélés. Un modèle par consommation n’est retenu que si toutes les réponses fournisseur attestent la même identité. L’alignement d’index entre `requestUsageEntries` et `rawResponses` n’est pas un contrat SDK. C non réceptionné. NO RELEASE.
+
 ## Checkpoint ML5 C consolidé — 24/12/2026

 Candidat `52dd866d7` servi en DEV et RECETTE. Préparation corrélée `d3.turn.prep_phase`. Phases LIVE clôturées. Modèle appliqué attesté seulement si toutes les réponses fournisseur portent la même identité. Ledger unique conservé. C non réceptionné. NO RELEASE.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index d894f1418..c97238b6c 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,12 @@
-## ÉTAT COURANT — 24/12/2026 — Candidat consolidé du macro-lot C, RECETTE mise à disposition
+## ÉTAT COURANT — 26/12/2026 — candidat C consolidé, RECETTE livrée
+
+delivery_id ML5-C-FINAL-CONSOLIDATION-RECETTE-20261226. SHA de construction `8b7e8df73ab151f360fc6c5bdea3836150aeea92`. Arbre web `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`. DEV build `LBbICKS2A3EWwQoDY-mIZ`. RECETTE build `7Anxz_EngMLVzJUbbUM6Z`. Sauvegarde `recette-pre-ml5-c-final-20261226T151941Z.dump`. Compteurs 35 / 1257 / 132 / 6 / 622 / 130 inchangés au cutover. Aucun appel Nora LIVE Cursor en RECETTE. C non réceptionné. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 24/12/2026 — qualification technique C après LIVE RECETTE Morris
+
+Candidat RECETTE toujours servi : construction `52dd866d74f8982f45c0f4330799c7eb8994e9c8`, build `4k-80c3RNj4_FKpFxG83c`. Tours Morris `tcmd_41978fea` et `tcmd_23d873e4` corrélés. Correctif local d’attestation de modèle par consommation : pas de livraison RECETTE ni de push projet dans ce cycle. C non réceptionné. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 24/12/2026 — Candidat consolidé du macro-lot C, RECETTE mise à disposition

 delivery_id ML5-C-FINAL-RECETTE-20261224. SHA de construction `52dd866d74f8982f45c0f4330799c7eb8994e9c8`. Arbre web `8cf86373f2770eb1dc706c7cb78ae206f3ffee4a`. DEV build `g2QTjJGacEUyU9xNyiqXf`. RECETTE build `4k-80c3RNj4_FKpFxG83c`. Sauvegarde `recette-pre-ml5-c-20261224T161427Z.dump`. Compteurs 35 / 1253 / 132 / 6 / 620 / 130 inchangés au cutover. Aucun appel Nora LIVE Cursor en RECETTE. C non réceptionné. NO RELEASE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/exploitation/manifestes/ml5-c-final-consolidation-recette-manifest-20261226.md b/projects/sfia-studio-next/exploitation/manifestes/ml5-c-final-consolidation-recette-manifest-20261226.md
new file mode 100644
index 000000000..67cc93d6f
--- /dev/null
+++ b/projects/sfia-studio-next/exploitation/manifestes/ml5-c-final-consolidation-recette-manifest-20261226.md
@@ -0,0 +1,22 @@
+# Manifeste ENV-01 — ML5 C consolidation finale — RECETTE — 2026-12-26
+
+`delivery_id`: ML5-C-FINAL-CONSOLIDATION-RECETTE-20261226
+
+| Champ | DEV | RECETTE |
+| --- | --- | --- |
+| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
+| lane | DEV | RECETTE |
+| SHA de construction | `8b7e8df73ab151f360fc6c5bdea3836150aeea92` | idem |
+| `web_tree` | `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3` | idem |
+| `build_id` | `LBbICKS2A3EWwQoDY-mIZ` | `7Anxz_EngMLVzJUbbUM6Z` |
+| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-c` | `/Users/morris/Projects/sfia-wt-recette-8b7e8df73` |
+| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
+| Schéma | 033 | 033 |
+| Version | `0.0.0-dev` | `0.0.0-dev` |
+
+Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-c-final-20261226T151941Z.dump`
+SHA-256 : `c4f0d23e26551df686849d2cb6975147bf15466b4c7064c1caf46869ab82c549`
+Rollback runtime : worktree `sfia-wt-recette-52dd866d7`, build `4k-80c3RNj4_FKpFxG83c`.
+Compteurs avant/après : 35 / 1257 / 132 / 6 / 622 / 130.
+Smoke authentifié RECETTE : NOT RUN. Aucun appel Nora LIVE Cursor en RECETTE.
+NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index fb24f2268..fcbc88fc7 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,14 @@
 # SFIA Studio Next — Living Roadmap

-## Checkpoint courant — 24/12/2026 — candidat consolidé du macro-lot C, RECETTE mise à disposition
+## Checkpoint courant — 26/12/2026 — candidat C consolidé, RECETTE livrée
+
+**MACRO-LOT C — CONSOLIDATED CANDIDATE PUBLISHED AND DEPLOYED / NOT ACCEPTED.** SHA de construction `8b7e8df73ab151f360fc6c5bdea3836150aeea92`, arbre web `013ee11ee03ddc4e526f1385e3e594e9bee3f0d3`. DEV :3100 build `LBbICKS2A3EWwQoDY-mIZ`. RECETTE :3200 build `7Anxz_EngMLVzJUbbUM6Z`, worktree `sfia-wt-recette-8b7e8df73`. Correctif FinOps : un détail incomplet ne remplace plus un agrégat SDK fiable. CI :5436 PASS 37/37. C non réceptionné. ML5 OPEN. NO RELEASE. NOT ADOPTED.
+
+## Checkpoint précédent — 24/12/2026 — qualification technique C après LIVE RECETTE Morris
+
+**MACRO-LOT C — NOT ACCEPTED.** LIVE RECETTE Morris corrélé. RECETTE reste sur `52dd866d7` / build `4k-80c3RNj4_FKpFxG83c`. Un correctif local d’attestation FinOps est qualifié ; push projet et nouvelle livraison RECETTE attendent un GO distinct. ML5 OPEN. NO RELEASE. NOT ADOPTED.
+
+## Checkpoint précédent — 24/12/2026 — candidat consolidé du macro-lot C, RECETTE mise à disposition

 **MACRO-LOT C — CONSOLIDATED CANDIDATE PUBLISHED AND DEPLOYED / NOT ACCEPTED.** SHA de construction `52dd866d74f8982f45c0f4330799c7eb8994e9c8`, arbre web `8cf86373f2770eb1dc706c7cb78ae206f3ffee4a`. DEV :3100 build `g2QTjJGacEUyU9xNyiqXf`. RECETTE :3200 build `4k-80c3RNj4_FKpFxG83c`, worktree `sfia-wt-recette-52dd866d7`. Préparation complète 200 messages : 12 lectures GitHub sans cache, 1 avec cache, seconde requête revérifiée. LIVE DEV : P3 `tcmd_0d98ed12` a relu V1 et V2 ; P6 `tcmd_a835aa83` COMPLETE ; modèle `gpt-6-luna` attesté. Le refus V2 précédent venait d’un identifiant documentaire erroné `doc_…4fc0` au lieu de `doc_…4fc4`. Atlas LIVE réservé à Morris. CI :5436 PASS 37/37. Réserves : ATLAS-011, ATLAS-018, inventaire 2/3, Playwright ATLAS-007, six échecs d’intégration, quatre révocations C4, C18, isolation cookies, latence Atlas, coût facturé, effort UNVERIFIED, escalade et délégation LIVE. MACRO-LOT A INTEGRATED. MACRO-LOT B INTEGRATED. ML5 OPEN. NO RELEASE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
index 80fd97fcf..d761e40cc 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
@@ -1,6 +1,14 @@
 # Atlas — Campagne de qualification intégrée finale

-## Checkpoint courant — 24/12/2026 — macro-lot C consolidé, Atlas réservé à Morris
+## Checkpoint courant — 26/12/2026 — candidat C consolidé, Atlas réservé à Morris
+
+**MACRO-LOT C — RECETTE DEPLOYED / NOT ACCEPTED.** Acquis Atlas Morris du 24/12 préservés. Aucun nouveau rejeu Atlas par Cursor. ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE. ATLAS-011 et ATLAS-018 non clôturés. Latence historique 24,7 s non transformée en SLA.
+
+## Checkpoint précédent — 24/12/2026 — LIVE RECETTE Atlas Morris corrélé
+
+**MACRO-LOT C — NOT ACCEPTED.** Morris a rejoué Atlas en RECETTE. Préparation observée sous 2 s. Premier accès au dossier 03 : `REF_UNRESOLVED` sur SHA incomplet ; seconde lecture réussie. ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE. ATLAS-011 et ATLAS-018 non clôturés. Latence historique 24,7 s non transformée en SLA.
+
+## Checkpoint précédent — 24/12/2026 — macro-lot C consolidé, Atlas réservé à Morris

 **MACRO-LOT C — RECETTE DEPLOYED / NOT ACCEPTED.** Aucun rejeu Atlas par Cursor. ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE. Latence Atlas 24,7 s non déclarée résolue.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 7ed0154d5..69dc54395 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,6 +1,14 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

-## ÉTAT COURANT — 24/12/2026 — candidat consolidé du macro-lot C
+## ÉTAT COURANT — 26/12/2026 — candidat C consolidé
+
+**MACRO-LOT C — CONSOLIDATED / NOT ACCEPTED.** Défaut reproduit : agrégat 36 tokens, détails incomplets, contributions persistées 24. Correction : contribution agrégée 30/6. CI 37/37. LIVE DEV `tcmd_854b6150` COMPLETE, `gpt-6-luna`. RECETTE livrée pour réception Morris.
+
+## ÉTAT PRÉCÉDENT — 24/12/2026 — qualification technique C après LIVE RECETTE Morris
+
+**MACRO-LOT C — NOT ACCEPTED.** Tours RECETTE Morris corrélés. Premier `read_git_file` du dossier 03 : `REF_UNRESOLVED` sur un SHA de 38 caractères ; seconde lecture réussie au commit `928d4eedac33b9bfcb309b48834de6e43af7479a`, blob `adb6b180be44114605624585eeb0af56285841ff`. Défaut d’attribution de modèle par index reproduit et corrigé localement. RECETTE inchangée. Push projet non autorisé dans ce cycle.
+
+## ÉTAT PRÉCÉDENT — 24/12/2026 — candidat consolidé du macro-lot C

 **MACRO-LOT C — CONSOLIDATED / NOT ACCEPTED.** CI 37/37. Préparation complète 200 messages : 12→1 lectures GitHub. LIVE DEV P3 V1+V2 lues. P6 COMPLETE. RECETTE mise à disposition pour réception Morris. Atlas LIVE NOT RUN par Cursor.

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/provider-reported-model.ts b/projects/sfia-studio-next/web/src/domains/conversation/provider-reported-model.ts
index 5856bda2d..4efcbaa6b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/provider-reported-model.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/provider-reported-model.ts
@@ -106,3 +106,14 @@ export function attestedModelForResponse(result: unknown, index: number): string
   const model = inspection.models[index];
   return model && inspection.status !== "MALFORMED" ? model : "UNVERIFIED";
 }
+
+/**
+ * Model identity for a usage observation.
+ * The Agents SDK RequestUsage contract exposes tokens and endpoint only — no
+ * response id and no model. A per-request model is therefore admissible only
+ * when every relevant raw response attests the same identity. Index alignment
+ * between requestUsageEntries and rawResponses is not an SDK-proven correlation.
+ */
+export function attestedModelForUsageObservation(result: unknown): string {
+  return attestedModelApplied(result);
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
index 9d02ae998..ee95a0fdd 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
@@ -28,7 +28,7 @@ import {
   type ProviderRequestUsageEntry,
   type ProviderUsageSnapshot,
 } from "./provider-usage";
-import { attestedModelForResponse } from "./provider-reported-model";
+import { attestedModelForUsageObservation } from "./provider-reported-model";

 function httpAttemptLimitMarker(attemptId: string): string {
   return `HTTP_ATTEMPT:${attemptId}`;
@@ -1278,7 +1278,7 @@ async function recordPerRequestUsages(
     );
     last = await recordProviderUsageObservation({
       ...observationCommon(input),
-      modelApplied: attestedModelForResponse(input.runResult, i),
+      modelApplied: attestedModelForUsageObservation(input.runResult),
       inputTokens: entry.inputTokens,
       outputTokens: entry.outputTokens,
       totalTokens: entry.totalTokens,
@@ -1349,6 +1349,52 @@ async function recordPerRequestUsages(
   return last;
 }

+function sumRequestUsageField(
+  entries: ProviderRequestUsageEntry[],
+  key: "inputTokens" | "outputTokens",
+): number | null {
+  let sum = 0;
+  for (const entry of entries) {
+    if (entry[key] == null) return null;
+    sum += entry[key]!;
+  }
+  return sum;
+}
+
+function requestUsageDetailsIncomplete(snapshot: ProviderUsageSnapshot): boolean {
+  const entries = snapshot.requestUsageEntries;
+  if (!entries || entries.length === 0) return false;
+  if (snapshot.limits.includes("REQUEST_USAGE_ENTRIES_DROPPED")) return true;
+  if (snapshot.providerRequests != null && entries.length !== snapshot.providerRequests) {
+    return true;
+  }
+  const sumIn = sumRequestUsageField(entries, "inputTokens");
+  const sumOut = sumRequestUsageField(entries, "outputTokens");
+  if (snapshot.inputTokens != null && (sumIn == null || sumIn !== snapshot.inputTokens)) {
+    return true;
+  }
+  if (snapshot.outputTokens != null && (sumOut == null || sumOut !== snapshot.outputTokens)) {
+    return true;
+  }
+  return false;
+}
+
+function aggregateUsageAvailable(snapshot: ProviderUsageSnapshot): boolean {
+  return snapshot.inputTokens != null || snapshot.outputTokens != null;
+}
+
+async function recordObservedRequestDetails(
+  input: NoraProviderUsageHookInput,
+  entries: ProviderRequestUsageEntry[],
+  baseLimits: string[],
+): Promise<void> {
+  const detailInput = { ...input, accountingRole: "DETAIL" as const };
+  await recordPerRequestUsages(detailInput, entries, [
+    ...baseLimits,
+    "PER_REQUEST_USAGE_DETAIL_ONLY",
+  ]);
+}
+
 export async function recordNoraProviderUsageFromRunResult(
   input: NoraProviderUsageHookInput,
 ): Promise<RecordProviderUsageObservationResult> {
@@ -1367,11 +1413,8 @@ export async function recordNoraProviderUsageFromRunResult(

   const perRequest = snapshot.requestUsageEntries;
   const requestCount = snapshot.providerRequests;
-  const perRequestIncomplete =
-    perRequest != null &&
-    perRequest.length > 0 &&
-    requestCount != null &&
-    perRequest.length < requestCount;
+  const perRequestIncomplete = requestUsageDetailsIncomplete(snapshot);
+  const aggregateAvailable = aggregateUsageAvailable(snapshot);

   if (
     perRequest &&
@@ -1382,6 +1425,20 @@ export async function recordNoraProviderUsageFromRunResult(
     return recordPerRequestUsages(input, perRequest, baseLimits);
   }

+  if (
+    perRequestIncomplete &&
+    perRequest &&
+    perRequest.length > 0 &&
+    !aggregateAvailable &&
+    forcedGranularity !== "GENERATION_AGGREGATE"
+  ) {
+    return recordPerRequestUsages(input, perRequest, [
+      ...baseLimits,
+      "PER_REQUEST_USAGE_INCOMPLETE",
+      "PARTIAL_USAGE_COVERAGE",
+    ]);
+  }
+
   const multiRequestWithoutBreakdown =
     (requestCount ?? 0) > 1 && (!perRequest || perRequest.length === 0);
   // Unknown request count must not be auto-classified as a single REQUEST.
@@ -1407,6 +1464,10 @@ export async function recordNoraProviderUsageFromRunResult(
     }
   }

+  if (perRequestIncomplete && perRequest && perRequest.length > 0 && aggregateAvailable) {
+    await recordObservedRequestDetails(input, perRequest, aggregateLimits);
+  }
+
   const scope = idempotencyScope(input);
   const keyInput = {
     ...scope,
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c-usage-model-correlation.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c-usage-model-correlation.pg.test.ts
new file mode 100644
index 000000000..eb7ef72ab
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c-usage-model-correlation.pg.test.ts
@@ -0,0 +1,263 @@
+/**
+ * ML5-C — persisted FinOps contributions keep attested aggregates when
+ * per-request details are incomplete, and never invent a model identity.
+ */
+import { describe, expect, it, vi } from "vitest";
+import { config } from "dotenv";
+config({ path: ".env.local" });
+
+vi.hoisted(() => {
+  process.env.STUDIO_LANE = "DEV";
+});
+
+import { eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import { providerUsageObservations } from "@/db/schema";
+import { recordNoraProviderUsageFromRunResult } from "@/domains/conversation/usage-accounting";
+import { filterBillableFinOpsRows } from "@/domains/finops/usage-projection";
+
+const hasDb = Boolean(process.env.DATABASE_URL);
+
+async function rowsFor(generationId: string) {
+  return db
+    .select()
+    .from(providerUsageObservations)
+    .where(eq(providerUsageObservations.generationId, generationId));
+}
+
+function billable(rows: Awaited<ReturnType<typeof rowsFor>>) {
+  return filterBillableFinOpsRows(rows);
+}
+
+function sum(rows: Array<{ inputTokens: number | null; outputTokens: number | null }>) {
+  return {
+    input: rows.reduce((total, row) => total + (row.inputTokens ?? 0), 0),
+    output: rows.reduce((total, row) => total + (row.outputTokens ?? 0), 0),
+  };
+}
+
+describe.skipIf(!hasDb)("ML5-C usage model and aggregate correlation (PostgreSQL)", () => {
+  it("records the uniform attested model on each complete request row", async () => {
+    const generationId = `gen_uni_${Date.now()}`;
+    await recordNoraProviderUsageFromRunResult({
+      runResult: {
+        rawResponses: [
+          { providerData: { model: "gpt-6-luna" } },
+          { providerData: { model: "gpt-6-luna" } },
+        ],
+        state: {
+          usage: {
+            requests: 2,
+            inputTokens: 20,
+            outputTokens: 4,
+            requestUsageEntries: [
+              { inputTokens: 10, outputTokens: 2 },
+              { inputTokens: 10, outputTokens: 2 },
+            ],
+          },
+        },
+      },
+      status: "succeeded",
+      generationId,
+      attemptId: `att_uni_${Date.now()}`,
+      operation: "test.model_uniform",
+      modelRequested: "gpt-6-luna",
+      modelApplied: "gpt-6-luna",
+      segmentIndex: 0,
+    });
+    const contributions = billable(await rowsFor(generationId)).filter(
+      (row) => (row.inputTokens ?? 0) > 0,
+    );
+    expect(contributions).toHaveLength(2);
+    expect(contributions.every((row) => row.modelApplied === "gpt-6-luna")).toBe(true);
+    expect(sum(contributions)).toEqual({ input: 20, output: 4 });
+  });
+
+  it("keeps the SDK aggregate when a malformed detail would otherwise persist 24 of 36 tokens", async () => {
+    const generationId = `gen_drop_${Date.now()}`;
+    const runResult = {
+      rawResponses: [
+        { providerData: { model: "gpt-6-luna" } },
+        { providerData: { model: "gpt-6.1-terra" } },
+        { providerData: { model: "gpt-6.2-sol" } },
+      ],
+      state: {
+        usage: {
+          inputTokens: 30,
+          outputTokens: 6,
+          totalTokens: 36,
+          requestUsageEntries: [
+            { inputTokens: 10, outputTokens: 2 },
+            { endpoint: "responses.create" },
+            { inputTokens: 10, outputTokens: 2 },
+          ],
+        },
+      },
+    };
+    const first = await recordNoraProviderUsageFromRunResult({
+      runResult,
+      status: "succeeded",
+      generationId,
+      attemptId: `att_drop_${Date.now()}`,
+      operation: "test.dropped_aggregate",
+      modelRequested: "gpt-6-luna",
+      modelApplied: "UNVERIFIED",
+      segmentIndex: 0,
+    });
+    expect(first.inserted).toBe(true);
+    const rows = await rowsFor(generationId);
+    const contributions = billable(rows);
+    expect(sum(contributions)).toEqual({ input: 30, output: 6 });
+    expect(contributions.every((row) => row.modelApplied === "UNVERIFIED")).toBe(true);
+    expect(contributions.some((row) => row.granularity === "GENERATION_AGGREGATE")).toBe(true);
+    const details = rows.filter((row) => row.accountingRole === "DETAIL" && row.inputTokens === 10);
+    expect(details).toHaveLength(2);
+
+    const replay = await recordNoraProviderUsageFromRunResult({
+      runResult,
+      status: "succeeded",
+      generationId,
+      attemptId: `att_drop_${Date.now()}`,
+      operation: "test.dropped_aggregate",
+      modelRequested: "gpt-6-luna",
+      modelApplied: "UNVERIFIED",
+      segmentIndex: 0,
+    });
+    expect(replay.inserted).toBe(false);
+    expect(sum(billable(await rowsFor(generationId)))).toEqual({ input: 30, output: 6 });
+  });
+
+  it("prefers the aggregate when request count or detail sums diverge", async () => {
+    const generationId = `gen_div_${Date.now()}`;
+    await recordNoraProviderUsageFromRunResult({
+      runResult: {
+        rawResponses: [{ providerData: { model: "gpt-6-luna" } }],
+        state: {
+          usage: {
+            requests: 3,
+            inputTokens: 30,
+            outputTokens: 6,
+            requestUsageEntries: [
+              { inputTokens: 10, outputTokens: 2 },
+              { inputTokens: 10, outputTokens: 2 },
+            ],
+          },
+        },
+      },
+      status: "succeeded",
+      generationId,
+      attemptId: `att_div_${Date.now()}`,
+      operation: "test.detail_divergence",
+      modelRequested: "gpt-6-luna",
+      modelApplied: "gpt-6-luna",
+      segmentIndex: 0,
+    });
+    expect(sum(billable(await rowsFor(generationId)))).toEqual({ input: 30, output: 6 });
+  });
+
+  it("keeps partial observed details when no aggregate is available", async () => {
+    const generationId = `gen_part_${Date.now()}`;
+    await recordNoraProviderUsageFromRunResult({
+      runResult: {
+        rawResponses: [{ providerData: {} }],
+        state: {
+          usage: {
+            requestUsageEntries: [
+              { inputTokens: 10, outputTokens: 2 },
+              { endpoint: "responses.create" },
+            ],
+          },
+        },
+      },
+      status: "succeeded",
+      generationId,
+      attemptId: `att_part_${Date.now()}`,
+      operation: "test.partial_no_aggregate",
+      modelRequested: "gpt-6-luna",
+      modelApplied: "UNVERIFIED",
+      segmentIndex: 0,
+    });
+    const contributions = billable(await rowsFor(generationId));
+    expect(sum(contributions)).toEqual({ input: 10, output: 2 });
+    expect(contributions.every((row) => row.modelApplied === "UNVERIFIED")).toBe(true);
+    expect(
+      contributions.some((row) => (row.limitsJson ?? []).includes("PARTIAL_USAGE_COVERAGE")),
+    ).toBe(true);
+  });
+
+  it("does not add cache or reasoning tokens on top of input and output", async () => {
+    const generationId = `gen_cache_${Date.now()}`;
+    await recordNoraProviderUsageFromRunResult({
+      runResult: {
+        rawResponses: [{ providerData: { model: "gpt-6-luna" } }],
+        state: {
+          usage: {
+            requests: 1,
+            inputTokens: 100,
+            outputTokens: 20,
+            totalTokens: 120,
+            inputTokensDetails: [{ cached_tokens: 40 }],
+            outputTokensDetails: [{ reasoning_tokens: 8 }],
+            requestUsageEntries: [
+              {
+                inputTokens: 100,
+                outputTokens: 20,
+                inputTokensDetails: [{ cached_tokens: 40 }],
+                outputTokensDetails: [{ reasoning_tokens: 8 }],
+              },
+            ],
+          },
+        },
+      },
+      status: "succeeded",
+      generationId,
+      attemptId: `att_cache_${Date.now()}`,
+      operation: "test.cache_reasoning",
+      modelRequested: "gpt-6-luna",
+      modelApplied: "gpt-6-luna",
+      segmentIndex: 0,
+    });
+    const contributions = billable(await rowsFor(generationId)).filter(
+      (row) => (row.inputTokens ?? 0) > 0,
+    );
+    expect(contributions).toHaveLength(1);
+    expect(contributions[0]!.cachedInputTokens).toBe(40);
+    expect(contributions[0]!.reasoningTokens).toBe(8);
+    expect(contributions[0]!.totalTokens).toBe(120);
+  });
+
+  it("records UNVERIFIED when model attestation is absent or partial", async () => {
+    const generationId = `gen_abs_${Date.now()}`;
+    await recordNoraProviderUsageFromRunResult({
+      runResult: {
+        rawResponses: [
+          { providerData: { model: "gpt-6-luna" } },
+          { providerData: {} },
+        ],
+        state: {
+          usage: {
+            requests: 2,
+            inputTokens: 20,
+            outputTokens: 4,
+            requestUsageEntries: [
+              { inputTokens: 10, outputTokens: 2 },
+              { inputTokens: 10, outputTokens: 2 },
+            ],
+          },
+        },
+      },
+      status: "succeeded",
+      generationId,
+      attemptId: `att_abs_${Date.now()}`,
+      operation: "test.partial_model",
+      modelRequested: "gpt-6-luna",
+      modelApplied: "UNVERIFIED",
+      segmentIndex: 0,
+    });
+    const contributions = billable(await rowsFor(generationId)).filter(
+      (row) => (row.inputTokens ?? 0) > 0,
+    );
+    expect(contributions.every((row) => row.modelApplied === "UNVERIFIED")).toBe(true);
+    expect(sum(contributions)).toEqual({ input: 20, output: 4 });
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c-provider-reported-model.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c-provider-reported-model.test.ts
index 0efd10c6f..cbc44d910 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c-provider-reported-model.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c-provider-reported-model.test.ts
@@ -2,9 +2,15 @@ import { describe, expect, it } from "vitest";
 import {
   attestedModelApplied,
   attestedModelForResponse,
+  attestedModelForUsageObservation,
   extractProviderReportedModel,
   inspectProviderReportedModels,
 } from "@/domains/conversation/provider-reported-model";
+import {
+  countUnparsedRequestUsageEntries,
+  extractProviderUsageFromRunResult,
+  extractRequestUsageEntriesFromRunResult,
+} from "@/domains/conversation/provider-usage";

 describe("ML5-C provider-reported model", () => {
   it("returns the single model attested in rawResponses.providerData", () => {
@@ -74,4 +80,41 @@ describe("ML5-C provider-reported model", () => {
       }).status,
     ).toBe("MALFORMED");
   });
+
+  it("does not assign a per-request model from a filtered usage index", () => {
+    const runResult = {
+      rawResponses: [
+        { providerData: { model: "gpt-6-luna" } },
+        { providerData: { model: "gpt-6.1-terra" } },
+        { providerData: { model: "gpt-6.2-sol" } },
+      ],
+      state: {
+        usage: {
+          inputTokens: 30,
+          outputTokens: 6,
+          requestUsageEntries: [
+            { inputTokens: 10, outputTokens: 2 },
+            { endpoint: "responses.create" },
+            { inputTokens: 10, outputTokens: 2 },
+          ],
+        },
+      },
+    };
+    expect(countUnparsedRequestUsageEntries(runResult.state.usage)).toBe(1);
+    expect(extractRequestUsageEntriesFromRunResult(runResult)).toHaveLength(2);
+    expect(extractProviderUsageFromRunResult(runResult).providerRequests).toBeNull();
+    // Index mapping after the drop would label the second kept entry terra.
+    expect(attestedModelForResponse(runResult, 1)).toBe("gpt-6.1-terra");
+    expect(attestedModelForUsageObservation(runResult)).toBe("UNVERIFIED");
+  });
+
+  it("keeps a uniform attested model without relying on usage-entry order", () => {
+    const runResult = {
+      rawResponses: [
+        { providerData: { model: "gpt-6-luna" } },
+        { providerData: { model: "gpt-6-luna" } },
+      ],
+    };
+    expect(attestedModelForUsageObservation(runResult)).toBe("gpt-6-luna");
+  });
 });

```
