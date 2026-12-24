# Review Pack FULL — ML5 Macro-lot B — réception finale, consolidation et intégration

Date : 2026-12-24 13:30 CET (Europe/Paris)
Cycles : C09 QA / validation + C13 PR readiness + C14 post-merge
Profil : Critical
Review Pack : FULL
Review Handoff : required / publish-in-cycle

## Instruction ChatGPT

Consulter depuis Git `sfia/review-handoff` et `sfia-review-handoff/latest-chatgpt-review.md` avant toute synthèse. Vérifier le mandat, les HEAD, la PR, le merge, les CI, le runtime réceptionné et les réserves.

## Verdict Cursor

INTEGRATION COMPLETE — MACRO-LOT B MERGED ON MAIN — POST-MERGE CI PASSED — WITH CARRIED RESERVES.

Le merge Git n'est pas une promotion runtime. RECETTE reste sur le runtime réceptionné par Morris. Macro-lot C n'est pas ouvert.

## Mandat

Morris a accepté les résultats fonctionnels du macro-lot B après réception LIVE Atlas en RECETTE et a donné GO pour vérification résiduelle, consolidation documentaire, clôture ATLAS-005 avec réserve historique, commit, push, PR, CI pré-merge, merge, CI post-merge et handoff. Aucune modification du runtime produit n'était autorisée.

## Pré-check

| Objet | Constat |
| --- | --- |
| Branche | `fix/next-ml5-consolidation-b` |
| HEAD initial | `8e2000e5b05b5b4c7eb97c60ba2273b93ec89798` |
| Base main initiale | `51430bafe96396b793c6362a57f058098d5809cf` |
| SHA de construction | `6e019a53d0b932338e2b0a30af3649ab6a6458c5` |
| Arbre web | `32dbca97231c2b87a213d93ae5ad38b578599f6b` |
| DEV | :3100 build `Suu_RreBKIgIGJta0f0d0` |
| RECETTE | :3200 build `0ViqPa3tojKxc3S6Un-ND` |
| Handoff précédent | `f6edf482e0574b02afc9f893119dfb74dd2a02b3` blob `f2f4cac101fd518ad2df69c029cd91bd6f35eddf` |

Sources lues depuis Git : SEF, roadmap, décisions, naming, ENV-01, versioning, routing guide, template d'exécution, CKC C09, carte synthétique C13/C14, handoff précédent, dossier de qualification, campagne Atlas, manifeste RECETTE.

## Réception Morris

S1 PASS. S2 PASS : V1 et V2 consultées, comparaison restituée, aucune nouvelle révision. S3 PASS. S4 : premier passage en limite technique, reprise indépendante réussie, dernier rejeu réussi.

Dernier rejeu RECETTE, lecture seule :
- `tcmd_6de1e07a-b524-404b-af34-1841c19d654a`
- `op_df22940a-8795-4d75-9963-adfdc4da6f2c`
- `gen_b843746f-ad7f-41c1-8a48-02d11183cb8e`
- 11:59:41 → 12:00:22 UTC, 40 s
- COMPLETE, 0 outil, Luna medium demandé, modèle appliqué UNVERIFIED
- relation réelle CONTINUE
- travail repris `cgw_03493af7-9143-43e5-9356-d1f2c269ba82`, revision 10
- sonde ATTACHMENT_PROBE succeeded, 15179 input / 143 output
- `documentProposal` absent
- révisions du dossier inchangées : V1 `drev_bf950523`, V2 `drev_7dbb41b3`
- questions internes toujours persistées, par exemple 6 sur `cgw_7be0bc9f`

Morris confirme le retrait de l'encadré. La projection serveur `cognitiveQuestions` reste en place. L'arbre web réceptionné n'affiche plus l'encadré.

## Protections cognitives résiduelles

Aucune modification de l'arbre web. Tests existants PASS. Contrôle temporaire isolé PASS.

Constats :
- erreur HTTP sans usage : `uncertainTokens=120`, `unknownUnreconciled=false`, émission suivante autorisée si le budget le permet
- le garde ne distingue pas techniquement une relance SDK d'une génération suivante dans le même tour ALS ; `maxRetries` SDK reste 2
- succès sans usage : toujours `COGNITIVE_USAGE_UNKNOWN`
- timeout / contact incertain : toujours bloqué
- après relance réussie : incertitude 120 conservée, mesuré 92 ajouté, aucun remboursement
- plafond / réserve de restitution : première émission admise, seconde refusée `RESTITUTION_RESERVE_HELD` après erreur HTTP
- reprise durable : un SETTLED sans usage devient UNCERTAIN / UNKNOWN
- sonde de rattachement sans `durableEmission` ; le conducteur conserve les holds durables
- aucun rejeu automatique d'effet externe observé sur le rejeu S4

Limite conservée : le code HTTP historique S4 n'est pas conservé. CAUSE PARTIALLY ESTABLISHED.

## ATLAS-005

ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE.

Conservé : écart du 16/12, payload brut historique absent, cause exacte non établie, portée limitée du rejeu nominal. Pas une garantie universelle.

## Validations

- CI locale :5436 PASS 37/37, schéma 033, build, 2 parcours navigateur
- tests ciblés unitaires 60/60 et PG 12/12
- preuve déterministe ≠ observation navigateur ≠ LIVE/REAL ≠ réception Morris
- aucun nouvel appel LIVE RECETTE par Cursor

## Git

Commit documentaire `4050ab13515807c654718e778dbadc058a9909d0`. Arbre web inchangé.
PR https://github.com/mcleland147/sfia-workspace/pull/715
Pré-merge : SFIA Studio Next Required Gate PASS, run `51582579243`. Studio Required Gate PASS ; build Studio skipped, hors chemins.
Merge commit `9d714b9728afd8a0b5097a42622f162cb8a2211f`
Parents : `51430bafe96396b793c6362a57f058098d5809cf` `4050ab13515807c654718e778dbadc058a9909d0`
Post-merge CI PASS, run `51583929683`, head `9d714b9728afd8a0b5097a42622f162cb8a2211f`
Branche candidate conservée.
Blob Atlas V2 `003e94c7f1c32c43dcd7116b915cd0a32345f0ce` inchangé.
Runtime RECETTE inchangé. Compteurs après réception Morris : 35 / 1253 / 132 / 6 / 620 / 130.

## Réserves

ATLAS-011 ; ATLAS-018 ; inventaire 2/3 ; Playwright ATLAS-007 ; six échecs d'intégration ; quatre révocations C4 ; C18 productionInstruction ; `tcmd_28d7af57` UNKNOWN ; isolation cookies ; modèle appliqué UNVERIFIED ; escalade et délégation LIVE non démontrées ; latence partiellement expliquée ; code HTTP S4 non conservé.

N07 CLOSED WITH CARRIED RESERVES. N08 ACCEPTED WITH CARRIED RESERVES. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

Prochaine étape : revue indépendante ChatGPT de l'intégration, puis préparation du macro-lot C pour arbitrage Morris.

## Diff documentaire de ce cycle

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 2b297ff43..185a2423f 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 24/12/2026 — Livraison RECETTE du candidat de réception B
+## ÉTAT COURANT — 24/12/2026 — Réception Morris du macro-lot B, intégration autorisée
+
+delivery_id ML5-B-FINAL-ACCEPTANCE-RECETTE-20261224. Date 24/12/2026. Macro-lot B. Base `main@51430bafe96396b793c6362a57f058098d5809cf`. SHA de construction `6e019a53d0b932338e2b0a30af3649ab6a6458c5`. Arbre web `32dbca97231c2b87a213d93ae5ad38b578599f6b`. DEV :3100 build `Suu_RreBKIgIGJta0f0d0`. RECETTE :3200 build `0ViqPa3tojKxc3S6Un-ND`, worktree `sfia-wt-recette-6e019a53d`. Morris a accepté la réception LIVE Atlas. Dernier rejeu S4 `tcmd_6de1e07a`. ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE. Intégration autorisée, merge non encore exécuté à ce checkpoint. RECETTE non redéployée. Macro-lot C non ouvert. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 24/12/2026 — Livraison RECETTE du candidat de réception B

 delivery_id ML5-B-FINAL-ACCEPTANCE-RECETTE-20261224. Date 24/12/2026. Macro-lot B. Base `main@51430bafe96396b793c6362a57f058098d5809cf`. SHA de construction `6e019a53d0b932338e2b0a30af3649ab6a6458c5`. Arbre web `32dbca97231c2b87a213d93ae5ad38b578599f6b`. DEV :3100 build `Suu_RreBKIgIGJta0f0d0`. RECETTE :3200 build `0ViqPa3tojKxc3S6Un-ND`, worktree `sfia-wt-recette-6e019a53d`. Schéma 033. CI locale :5436 PASS 37/37. Sauvegarde `recette-pre-ml5-b-acceptance-20261224T112323Z.dump`. Compteurs 35 / 1251 / 132 / 6 / 619 / 130 inchangés au cutover. Manifeste `exploitation/manifestes/ml5-b-final-acceptance-recette-manifest-20261224.md`. S4 corrigé au premier maillon démontré. ATLAS-005 : EXIT CRITERIA SATISFIED — MORRIS ACCEPTANCE REQUIRED. Décision attendue : réception Morris. Statut : livré, non réceptionné. NO RELEASE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index eb93450a7..ed60bfa0e 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Living Roadmap

-## Checkpoint courant — 24/12/2026 — réception fonctionnelle B, candidat correctif
+## Checkpoint courant — 24/12/2026 — réception Morris du macro-lot B, intégration autorisée
+
+**MACRO-LOT B — ACCEPTED WITH CARRIED RESERVES BY MORRIS — INTEGRATION AUTHORIZED / NOT YET MERGED.** Réception LIVE Atlas RECETTE le 24/12/2026. S1, S2 et S3 PASS. S4 : premier passage en limite technique `tcmd_ca78b3d6`, reprise indépendante réussie, dernier rejeu `tcmd_6de1e07a` COMPLETE en 40 s, rattachement réel CONTINUE sur `cgw_03493af7`, trois priorités justifiées, aucune réalisation. Morris confirme le retrait de l’encadré « Questions du travail en cours » ; les questions internes restent persistées. ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE. SHA de construction `6e019a53d0b932338e2b0a30af3649ab6a6458c5`, arbre web `32dbca97231c2b87a213d93ae5ad38b578599f6b`. RECETTE reste sur le runtime réceptionné, build `0ViqPa3tojKxc3S6Un-ND`. Le merge n’est pas encore exécuté. Macro-lot C non ouvert. Réserves : ATLAS-011, ATLAS-018, inventaire 2/3, Playwright ATLAS-007, six échecs d’intégration, quatre révocations C4, C18 productionInstruction, `tcmd_28d7af57` UNKNOWN, isolation cookies, modèle appliqué UNVERIFIED, escalade et délégation LIVE non démontrées, latence partiellement expliquée, code HTTP S4 non conservé. N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+
+## Checkpoint précédent — 24/12/2026 — réception fonctionnelle B, candidat correctif

 **MACRO-LOT B — CONSOLIDATED CANDIDATE PUBLISHED AND DEPLOYED / NOT ACCEPTED.** GO Morris du 24/12/2026. SHA de construction `6e019a53d0b932338e2b0a30af3649ab6a6458c5`, arbre web `32dbca97231c2b87a213d93ae5ad38b578599f6b`. DEV :3100 build `Suu_RreBKIgIGJta0f0d0`. RECETTE :3200 build `0ViqPa3tojKxc3S6Un-ND`. Manifeste `exploitation/manifestes/ml5-b-final-acceptance-recette-manifest-20261224.md`. La réception Morris S1–S3 est PASS. S4 a échoué une première fois sur `tcmd_ca78b3d6` : la sonde de rattachement a reçu une génération dont l’usage n’était pas mesuré, puis la relance SDK a été refusée comme `cognitive_usage_unknown`. Le statut HTTP exact n’est pas conservé. Correctif : une erreur HTTP sans usage ne bloque plus la relance déjà autorisée, et un timeout reste distinct. L’encadré « Questions du travail en cours » est retiré du panneau ; les questions internes restent persistées. ATLAS-005 : rejeu Morris S2 favorable, EXIT CRITERIA SATISFIED — MORRIS ACCEPTANCE REQUIRED ; cause du 16/12 non établie. Réception Morris non prononcée. Macro-lot C non ouvert. N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
index b27090416..2cb241d5f 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
@@ -1,6 +1,10 @@
 # Atlas — Campagne de qualification intégrée finale

-## Checkpoint courant — 24/12/2026 — macro-lot B, réception Morris et ATLAS-005
+## Checkpoint courant — 24/12/2026 — ATLAS-005 clôturée avec réserve historique
+
+**ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE.** Morris a accepté les critères de sortie fonctionnels après réception LIVE Atlas. S2 `tcmd_9144d7fe` a consulté intégralement V1 `drev_bf950523` et V2 `drev_7dbb41b3`, restitué la comparaison, et n’a créé aucune révision. Conservé : écart du 16/12, payload brut historique absent, cause exacte non établie rétrospectivement, portée limitée du rejeu nominal. Ce n’est pas une garantie universelle de fidélité documentaire de Nora. ATLAS-018 non rejouée. S4 `tcmd_6de1e07a` a réussi sur le candidat consolidé.
+
+## Checkpoint précédent — 24/12/2026 — macro-lot B, réception Morris et ATLAS-005

 **MACRO-LOT B — CONSOLIDATED CANDIDATE / NOT ACCEPTED.** Réception Morris S2 RECETTE `tcmd_9144d7fe` : lectures COMPLETE de `drev_bf950523` (16 030 caractères) et `drev_7dbb41b3` (19 737 caractères), comparaison restituée, aucune révision créée. Verdict ATLAS-005 : EXIT CRITERIA SATISFIED — MORRIS ACCEPTANCE REQUIRED. La cause de l’écart du 16/12 n’est pas établie par ce rejeu. Le payload fournisseur historique n’est pas conservé : la preuve maximale est le retour outil Studio. ATLAS-018 non rejouée. S4 `tcmd_ca78b3d6` n’est pas assimilé à ATLAS-007 ni ATLAS-018.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 54fd54212..65c91d5ad 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

-## ÉTAT COURANT — 24/12/2026 — réception fonctionnelle du macro-lot B
+## ÉTAT COURANT — 24/12/2026 — réception Morris du macro-lot B
+
+**MACRO-LOT B — ACCEPTED WITH CARRIED RESERVES BY MORRIS — INTEGRATION AUTHORIZED / NOT YET MERGED.** Réception LIVE Atlas RECETTE. S1, S2 et S3 PASS. S4 premier passage FAIL `tcmd_ca78b3d6`. Reprise indépendante `tcmd_e6aa090b` PASS. Dernier rejeu `tcmd_6de1e07a` COMPLETE, 40 s, relation réelle CONTINUE, travail `cgw_03493af7` repris, aucun outil, aucune révision créée. Panneau : encadré des questions retiré ; questions internes toujours persistées. Diagnostic S4 : CAUSE PARTIALLY ESTABLISHED ; code HTTP historique non conservé. Protections résiduelles vérifiées sans modification de l’arbre web. ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE. CI locale :5436 PASS, 37/37, schéma 033. Merge non exécuté à ce checkpoint. Macro-lot C non ouvert. Réserves transférées : ATLAS-011, ATLAS-018, inventaire 2/3, Playwright ATLAS-007, six échecs d’intégration, quatre révocations C4, C18 productionInstruction, `tcmd_28d7af57` UNKNOWN, isolation cookies, modèle appliqué UNVERIFIED, escalade et délégation LIVE non démontrées, latence partiellement expliquée. N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 24/12/2026 — réception fonctionnelle du macro-lot B

 **MACRO-LOT B — CONSOLIDATED CANDIDATE / NOT ACCEPTED.** SHA de construction `6e019a53d0b932338e2b0a30af3649ab6a6458c5`. Réception Morris RECETTE : S1 PASS 35 s, S2 PASS 49 s, S3 PASS 52 s. S4 premier passage FAIL `tcmd_ca78b3d6` : sonde de rattachement, contact fournisseur confirmé, usage non mesuré, notes `cognitive_usage_unknown`, durée de sonde 63,7 s. Reprise indépendante `tcmd_e6aa090b` PASS. Cause produit partiellement établie : une génération HTTP en erreur était soldée sans usage et bloquait la relance SDK. Le code HTTP historique n’est pas conservé. Correctif déterministe reproduit. LIVE DEV isolé `tcmd_5b9754bb` : rattachement automatique CONTINUE sur un projet à plusieurs travaux, 17 s, Luna medium demandé. S2 DEV `tcmd_6a2bf48a` : lectures V1/V2 COMPLETE, aucune révision créée. ATLAS-005 : EXIT CRITERIA SATISFIED — MORRIS ACCEPTANCE REQUIRED. CI locale :5436 PASS, 37/37, schéma 033. Réserves : ATLAS-018, ATLAS-011, inventaire 2/3, Playwright ATLAS-007, modèle appliqué UNVERIFIED, payload fournisseur historique non conservé. N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

```

## Test temporaire résiduel

```ts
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
