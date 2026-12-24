# Review Pack FULL — ML5 Macro-lot C — consolidation finale et livraison RECETTE

Date : 2026-12-24 17:19 Europe/Paris
Mandat : SFIA STUDIO NEXT — ML5 — MACRO-LOT C — CONSOLIDATION FINALE, QUALIFICATION ET LIVRAISON RECETTE
Profil : Critical
Typologie : EVOL / INC
Cycle principal : C08
Cycles supports : C09, C12
CKC : C09 contrat candidat ; C08/C12 carte synthétique des quinze cycles. Guidance expérimentale uniquement.

## Git Truth

- Dépôt : mcleland147/sfia-workspace
- Branche : fix/next-ml5-consolidation-c
- HEAD initial : dfb69ac302a612b7054b578a64396042ccaa63b2
- SHA de construction : 52dd866d74f8982f45c0f4330799c7eb8994e9c8
- HEAD documentaire : 00dd986abfae6e0fbe13d387f51c8de5f63ebcd8
- Arbre web : 8cf86373f2770eb1dc706c7cb78ae206f3ffee4a
- origin/main : 9d714b9728afd8a0b5097a42622f162cb8a2211f
- Handoff précédent : 3388dfd72a0a8d93ce13f27c15404545f8016843 blob f11305e58e2afd8dc067e5e83aebaf0580f70090
- Statut initial : aucun fichier versionné modifié ; `.tmp-sfia-review/` non suivi, hors commit.

## Sources lues

Méthode : routing 3315bbae4757ad42255d16cba47d9e32be2a7842 ; template f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1.
ENV-01 blob 5d5fa3e50b10060bf9161bac5d22e6650819c477. Product versioning blob 8bc93e0fafac0f981c446e978a37f5f93d183875.
Gouvernance Next, décisions 2026-11-12 à 2026-12-12, contrats observabilité/FinOps/activité LIVE, dossier de qualification, campagne Atlas, manifeste C précédent.

## Matrice

| Sujet | Écart | Cause | Correction | Test | Preuve | Résultat | Limite | Réserve | Décision attendue |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | Mesure précédente non identique à la préparation complète | Corpus réduit | Comparaison 200 messages, mêmes opérations | ml5-c-prep-cache.pg.test.ts | 12 appels sans cache, 1 avec cache, 2e requête = 1 | PASS déterministe | Durées machine-dépendantes | Latence Atlas 24,7 s | Réception Morris |
| C1 OBS | prep_phase sans request/operation | emit local | Corrélation request_id/operation_id | LIVE DEV | req_5fc35c3d / op_728cf978 | PASS | loads/reuses cumulatifs | — | — |
| C2 | Phases RUNNING sans fin | Pas d'événement de clôture | COMPLETED + fusion projecteur | activity-title-fallback + LIVE | P1 phases prepare/attachment COMPLETED | PASS | — | — | — |
| C3 | Attestation partielle globale | réponses sans modèle ignorées | ATTESTED seulement si toutes les réponses | ml5-c-provider-reported-model | PARTIAL => null | PASS | effort UNVERIFIED | effort appliqué | — |
| C4 | Propagation modèle global | recordPerRequestUsages | modèle par réponse | LIVE FinOps | P3 cached 18459 / input 19780 | PASS échantillon | facture absente | coût facturé | — |
| P6 | UNAVAILABLE dès replyDraft non vide | critère trop large | goal non vide requis | ml5-c-limited-unavailable-restitution | stub et fallback refusés | PASS | — | — | — |
| P3 | V2 refusée | Nora a demandé doc_…4fc0 au lieu de doc_…4fc4 | pas d'élargissement de droits | LIVE isolé tcmd_0d98ed12 | V1 et V2 CONSULTED | PASS nominal | — | — | — |

## C1 mesures

Corpus CI : 200 messages, 6 tentatives, 18 acquis, 6 snippets.
Préparation identique : beforeCalls=12 beforeMs=595 ; afterCalls=1 afterMs=67 ; secondRequestCalls=1 ; stats loads=15 reuses=29.
Invariants : même nombre de messages et snippets ; pas de seuil de durée.

## P3 cause du refus précédent

OBS 2026-12-24T14:56:01.221Z ACCESS_DENIED resource_ref document:doc_6b8a6962-0c29-4fc0-9b53-cba6134d3fb0.
Document réel : doc_6b8a6962-0c29-4fc4-9b53-cba6134d3fb0. V1 SUCCESS v1. V2 AVAILABLE. Contrôle propriétaire : document introuvable pour l'identifiant fourni. Pas une régression C. Rejeu nominal isolé : drev_2222fdaa et drev_73a9d0d3 lus intégralement.

## LIVE DEV

- P1 tcmd_0bc9d19e COMPLETE 9,02 s modèle gpt-6-luna
- P3 tcmd_0d98ed12 COMPLETE 18,709 s 2 outils V1+V2
- P6 tcmd_a835aa83 COMPLETE 14,862 s restitution honnête sans dépôt
- P8 navigateur : rattachement visible, phases clôturées, modèle appliqué gpt-6-luna, historique après rechargement, écran Consommation Luna

## CI

npm run ci:qualify LOCAL_CI_QUALIFICATION_COMPLETE. 37/37. 2 parcours navigateur. Schéma 033.

Échecs unitaires préexistants, reproduits sur B 6e019a53d, hors CI qualify :
1. d4-record-knowledge-conduction — vise ≤220
2. intent-conduction GAP-05
3. ml2-journal-hybrid-pg FinOps keys
4. ml4c-s01-s03-guards portfolio
5. ml5-a6-finops-read-attribution
6. ml5-c18-cognitive-output productionInstruction
7. ml5-c24-d8-safety
8. native-nora-integrated-limit
9-12. nora-e2e-fixture (4)
13. provider-simulated-level-b
14. semantic-qualification lexical routers
15. visual-reference-access
Aucun nouvel échec imputable au candidat dans CI.

## RECETTE

Build 4k-80c3RNj4_FKpFxG83c. Worktree sfia-wt-recette-52dd866d7. SHA start script 52dd866d74f8982f45c0f4330799c7eb8994e9c8.
cursor=LIVE github=REAL lane=RECETTE.
Compteurs 35/1253/132/6/620/130 inchangés.
Dump SHA-256 458cda01cb66193baed074a2ec41d6c56f37cd09e942bead448551430c86859e
Smoke authentifié NOT RUN. Aucun appel Nora LIVE Cursor en RECETTE.
DEV reste sur g2QTjJGacEUyU9xNyiqXf.

## Réserves

ATLAS-011, ATLAS-018, inventaire 2/3, six intégrations, quatre révocations C4, C18, Playwright ATLAS-007, isolation cookies, cause historique ATLAS-005, latence Atlas, coût facturé, effort UNVERIFIED, escalade et délégation LIVE, code HTTP S4.

## Verdict proposé

READY FOR MORRIS FINAL RECETTE ACCEPTANCE — MACRO-LOT C CONSOLIDATED — CANDIDATE PUBLISHED AND DEPLOYED — WITH CARRIED RESERVES.

MACRO-LOT C NOT ACCEPTED. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## Fichiers créés — contenu intégral

### projects/sfia-studio-next/exploitation/manifestes/ml5-c-final-recette-manifest-20261224.md

```
# Manifeste ENV-01 — ML5 C consolidé — RECETTE — 2026-12-24

`delivery_id`: ML5-C-FINAL-RECETTE-20261224

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| SHA de construction | `52dd866d74f8982f45c0f4330799c7eb8994e9c8` | idem |
| `web_tree` | `8cf86373f2770eb1dc706c7cb78ae206f3ffee4a` | idem |
| `build_id` | `g2QTjJGacEUyU9xNyiqXf` | `4k-80c3RNj4_FKpFxG83c` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-c` | `/Users/morris/Projects/sfia-wt-recette-52dd866d7` |
| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 033 | 033 |
| Version | `0.0.0-dev` | `0.0.0-dev` |

Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-c-20261224T161427Z.dump`
SHA-256 : `458cda01cb66193baed074a2ec41d6c56f37cd09e942bead448551430c86859e`
Rollback runtime : worktree `sfia-wt-recette-6e019a53d`, build `0ViqPa3tojKxc3S6Un-ND`.
Compteurs avant/après : 35 / 1253 / 132 / 6 / 620 / 130.
Smoke authentifié RECETTE : NOT RUN. Aucun appel Nora LIVE Cursor en RECETTE.
NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

```

## Fichier créé — provider-reported-model.ts

```
/**
 * Provider-reported model identity from Agents SDK raw responses.
 * Never infer from the requested model, agent name, or tariff catalog.
 * A uniform applied model is admissible only when every relevant response
 * attests the same identity.
 */

export type ProviderModelAttestation = {
  status: "ATTESTED" | "PARTIAL" | "ABSENT" | "MIXED" | "MALFORMED";
  model: string | null;
  attestedCount: number;
  responseCount: number;
  models: Array<string | null>;
};

function readResponseModel(item: unknown): string | null | "malformed" {
  if (!item || typeof item !== "object") return "malformed";
  const providerData = (item as { providerData?: unknown }).providerData;
  if (providerData == null) return null;
  if (typeof providerData !== "object") return "malformed";
  const model = (providerData as { model?: unknown }).model;
  if (model == null) return null;
  if (typeof model !== "string") return "malformed";
  const trimmed = model.trim();
  return trimmed ? trimmed : null;
}

export function inspectProviderReportedModels(result: unknown): ProviderModelAttestation {
  if (!result || typeof result !== "object") {
    return { status: "ABSENT", model: null, attestedCount: 0, responseCount: 0, models: [] };
  }
  const raw = (result as { rawResponses?: unknown }).rawResponses;
  if (!Array.isArray(raw) || raw.length === 0) {
    return { status: "ABSENT", model: null, attestedCount: 0, responseCount: 0, models: [] };
  }
  const models: Array<string | null> = [];
  let malformed = false;
  for (const item of raw) {
    const value = readResponseModel(item);
    if (value === "malformed") {
      malformed = true;
      models.push(null);
      continue;
    }
    models.push(value);
  }
  const attested = models.filter((model): model is string => Boolean(model));
  const unique = new Set(attested);
  if (malformed) {
    return {
      status: "MALFORMED",
      model: null,
      attestedCount: attested.length,
      responseCount: raw.length,
      models,
    };
  }
  if (attested.length === 0) {
    return {
      status: "ABSENT",
      model: null,
      attestedCount: 0,
      responseCount: raw.length,
      models,
    };
  }
  if (unique.size > 1) {
    return {
      status: "MIXED",
      model: null,
      attestedCount: attested.length,
      responseCount: raw.length,
      models,
    };
  }
  if (attested.length !== raw.length) {
    return {
      status: "PARTIAL",
      model: null,
      attestedCount: attested.length,
      responseCount: raw.length,
      models,
    };
  }
  return {
    status: "ATTESTED",
    model: attested[0] ?? null,
    attestedCount: attested.length,
    responseCount: raw.length,
    models,
  };
}

export function extractProviderReportedModel(result: unknown): string | null {
  const inspection = inspectProviderReportedModels(result);
  return inspection.status === "ATTESTED" ? inspection.model : null;
}

export function attestedModelApplied(result: unknown): string {
  return extractProviderReportedModel(result) ?? "UNVERIFIED";
}

/** Per-response model, or UNVERIFIED when that response itself is not attested. */
export function attestedModelForResponse(result: unknown, index: number): string {
  const inspection = inspectProviderReportedModels(result);
  const model = inspection.models[index];
  return model && inspection.status !== "MALFORMED" ? model : "UNVERIFIED";
}

```

## Diff depuis HEAD initial

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
index 2778c2fc7..bfcf2ea6e 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/contrat-ux-activite-live.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier d'architecture de l'activité LIVE de Nora

+## Checkpoint as-built ML5 C — 24/12/2026
+
+Les phases `nora.context.prepare` et `nora.attachment.qualify` sont annoncées puis clôturées sur la même identité de phase. Le projecteur fusionne début et fin. Le modèle appliqué n’est affiché que s’il est attesté pour le travail courant. Disposition factuelle, non normative.
+
 ## Checkpoint de réception DEV et préparation RECETTE TRA-01 — 15/12/2026

 Morris confirme le 15/12/2026 la réception fonctionnelle et visuelle DEV de FinOps avec deux finitions résiduelles à livrer (alignement pleine largeur et libellés complets des mesures secondaires ; déduplication de la provenance demandée commune dans Activité récente). Socle et LIVE restent reçus dans leur périmètre avec réserves. Qualification intégrée TRA-01 NOT RUN ; RECETTE non encore livrée ni reçue ; B1/B2 OPEN ; N08 NOT RUN ; NOT MERGED ; NO RELEASE ; NOT ADOPTED.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
index 35512eff0..489b9ac5d 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/observabilite-et-finops/suivi-construction.md
@@ -1,5 +1,9 @@
 # TRA-01 — Suivi de construction

+## Checkpoint ML5 C consolidé — 24/12/2026
+
+Candidat `52dd866d7` servi en DEV et RECETTE. Préparation corrélée `d3.turn.prep_phase`. Phases LIVE clôturées. Modèle appliqué attesté seulement si toutes les réponses fournisseur portent la même identité. Ledger unique conservé. C non réceptionné. NO RELEASE.
+
 ## Checkpoint de réception DEV et préparation RECETTE TRA-01 — 15/12/2026

 **MORRIS DEV AND RECETTE ACCEPTANCE WITH RESERVES — INTEGRATION AUTHORIZED (15/12/2026).** Candidat reçu `56381ab29` / arbre web `8f333099` / BUILD `0-Rpg-Q32GoyN4SZztmNa` / schéma 033. TRA-01 macro-lot qualifié avec réserves ; intégration Git autorisée sous gates CI — **MERGE PENDING**. Réserves cognitives Morris (recette 15/12) : (A) temps/longueur de restitution sur projets riches — hypothèse amplification de contexte, exit N08 ; (B) Procura « Nora prépare sa réponse » sans détail progressif pendant l’attente — cause non établie, Intervenio LIVE OK ; exit N08. Réserves techniques : B1/B2, C1, FIN-05, complétude, CONF-EXPORT. N08 NOT RUN. NOT MERGED. NO RELEASE.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 5a041926d..d894f1418 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 24/12/2026 — Candidat DEV du macro-lot C
+## ÉTAT COURANT — 24/12/2026 — Candidat consolidé du macro-lot C, RECETTE mise à disposition
+
+delivery_id ML5-C-FINAL-RECETTE-20261224. SHA de construction `52dd866d74f8982f45c0f4330799c7eb8994e9c8`. Arbre web `8cf86373f2770eb1dc706c7cb78ae206f3ffee4a`. DEV build `g2QTjJGacEUyU9xNyiqXf`. RECETTE build `4k-80c3RNj4_FKpFxG83c`. Sauvegarde `recette-pre-ml5-c-20261224T161427Z.dump`. Compteurs 35 / 1253 / 132 / 6 / 620 / 130 inchangés au cutover. Aucun appel Nora LIVE Cursor en RECETTE. C non réceptionné. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 24/12/2026 — Candidat DEV du macro-lot C

 delivery_id ML5-C-DEV-CANDIDATE-20261224. Date 24/12/2026. Macro-lot C. Base `main@9d714b9728afd8a0b5097a42622f162cb8a2211f`. SHA de construction `f33c4cdd82fa77001e59d72cd099935577bc3275`. Arbre web `7e6a2d3e306cc0daccfffd4690d99f7de0929872`. DEV :3100 build `CcldRFQwE73l_yFFshFtG`. RECETTE inchangée, build `0ViqPa3tojKxc3S6Un_ND`. CI locale :5436 PASS 37/37. Correctifs : cache de préparation, activité LIVE attestée, restitution Git limitée COMPLETE, modèle fournisseur attesté, contrat snapshot HTTP, SHA DEV tamponné. Atlas RECETTE non rejoué. C non réceptionné. NO RELEASE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/exploitation/manifestes/ml5-c-final-recette-manifest-20261224.md b/projects/sfia-studio-next/exploitation/manifestes/ml5-c-final-recette-manifest-20261224.md
new file mode 100644
index 000000000..717e6c27d
--- /dev/null
+++ b/projects/sfia-studio-next/exploitation/manifestes/ml5-c-final-recette-manifest-20261224.md
@@ -0,0 +1,22 @@
+# Manifeste ENV-01 — ML5 C consolidé — RECETTE — 2026-12-24
+
+`delivery_id`: ML5-C-FINAL-RECETTE-20261224
+
+| Champ | DEV | RECETTE |
+| --- | --- | --- |
+| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
+| lane | DEV | RECETTE |
+| SHA de construction | `52dd866d74f8982f45c0f4330799c7eb8994e9c8` | idem |
+| `web_tree` | `8cf86373f2770eb1dc706c7cb78ae206f3ffee4a` | idem |
+| `build_id` | `g2QTjJGacEUyU9xNyiqXf` | `4k-80c3RNj4_FKpFxG83c` |
+| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-c` | `/Users/morris/Projects/sfia-wt-recette-52dd866d7` |
+| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
+| Schéma | 033 | 033 |
+| Version | `0.0.0-dev` | `0.0.0-dev` |
+
+Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-c-20261224T161427Z.dump`
+SHA-256 : `458cda01cb66193baed074a2ec41d6c56f37cd09e942bead448551430c86859e`
+Rollback runtime : worktree `sfia-wt-recette-6e019a53d`, build `0ViqPa3tojKxc3S6Un-ND`.
+Compteurs avant/après : 35 / 1253 / 132 / 6 / 620 / 130.
+Smoke authentifié RECETTE : NOT RUN. Aucun appel Nora LIVE Cursor en RECETTE.
+NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 5aa7e4602..fb24f2268 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Living Roadmap

-## Checkpoint courant — 24/12/2026 — candidat DEV du macro-lot C
+## Checkpoint courant — 24/12/2026 — candidat consolidé du macro-lot C, RECETTE mise à disposition
+
+**MACRO-LOT C — CONSOLIDATED CANDIDATE PUBLISHED AND DEPLOYED / NOT ACCEPTED.** SHA de construction `52dd866d74f8982f45c0f4330799c7eb8994e9c8`, arbre web `8cf86373f2770eb1dc706c7cb78ae206f3ffee4a`. DEV :3100 build `g2QTjJGacEUyU9xNyiqXf`. RECETTE :3200 build `4k-80c3RNj4_FKpFxG83c`, worktree `sfia-wt-recette-52dd866d7`. Préparation complète 200 messages : 12 lectures GitHub sans cache, 1 avec cache, seconde requête revérifiée. LIVE DEV : P3 `tcmd_0d98ed12` a relu V1 et V2 ; P6 `tcmd_a835aa83` COMPLETE ; modèle `gpt-6-luna` attesté. Le refus V2 précédent venait d’un identifiant documentaire erroné `doc_…4fc0` au lieu de `doc_…4fc4`. Atlas LIVE réservé à Morris. CI :5436 PASS 37/37. Réserves : ATLAS-011, ATLAS-018, inventaire 2/3, Playwright ATLAS-007, six échecs d’intégration, quatre révocations C4, C18, isolation cookies, latence Atlas, coût facturé, effort UNVERIFIED, escalade et délégation LIVE. MACRO-LOT A INTEGRATED. MACRO-LOT B INTEGRATED. ML5 OPEN. NO RELEASE. NOT ADOPTED.
+
+## Checkpoint précédent — 24/12/2026 — candidat DEV du macro-lot C

 **MACRO-LOT C — DEV CANDIDATE PUBLISHED AND SERVED / NOT ACCEPTED.** Candidat technique `fix/next-ml5-consolidation-c@f33c4cdd82fa77001e59d72cd099935577bc3275`, arbre web `7e6a2d3e306cc0daccfffd4690d99f7de0929872`. DEV :3100 build `CcldRFQwE73l_yFFshFtG`, OBS `source_sha` aligné sur le SHA de construction. RECETTE inchangée, build `0ViqPa3tojKxc3S6Un_ND`. Préparation Studio instrumentée ; cache de résolution étendu à toute la préparation pré-conducteur. Mesure déterministe : 6 lectures d’installation GitHub avant, 1 après, 18 acquis toujours visibles. LIVE DEV : première activité `nora.context.prepare` vers 1 s ; P6 `tcmd_c6116400` COMPLETE avec restitution honnête d’accès Git indisponible ; modèle fournisseur `gpt-6-luna` attesté. P3 `tcmd_68b99a90` a relu V1 dans le tour ; V2 a été refusée. Atlas LIVE RECETTE non rejoué. CI locale :5436 PASS 37/37, schéma 033, deux parcours navigateur. Macro-lot C non réceptionné. Réserves conservées : ATLAS-011, ATLAS-018, inventaire 2/3, Playwright ATLAS-007, six échecs d’intégration, quatre révocations C4, C18 productionInstruction, isolation cookies, escalade et délégation LIVE non démontrées, Git REAL Atlas non rejoué, coût facturé non réconcilié. MACRO-LOT A INTEGRATED. MACRO-LOT B INTEGRATED ON MAIN `9d714b9728afd8a0b5097a42622f162cb8a2211f` PR #715. N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
index 970025f23..80fd97fcf 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
@@ -1,6 +1,10 @@
 # Atlas — Campagne de qualification intégrée finale

-## Checkpoint courant — 24/12/2026 — macro-lot C, candidat DEV, Atlas non rejoué
+## Checkpoint courant — 24/12/2026 — macro-lot C consolidé, Atlas réservé à Morris
+
+**MACRO-LOT C — RECETTE DEPLOYED / NOT ACCEPTED.** Aucun rejeu Atlas par Cursor. ATLAS-005 CLOSED WITH CARRIED HISTORICAL RESERVE. Latence Atlas 24,7 s non déclarée résolue.
+
+## Checkpoint précédent — 24/12/2026 — macro-lot C, candidat DEV, Atlas non rejoué

 **MACRO-LOT C — DEV CANDIDATE / NOT ACCEPTED.** Aucun rejeu Atlas RECETTE dans ce cycle. ATLAS-005 reste CLOSED WITH CARRIED HISTORICAL RESERVE. ATLAS-011 et ATLAS-018 non traités. La latence Atlas S1 (~24,7 s avant le premier appel fournisseur) n’est pas déclarée résolue sur Atlas réel. Preuves C : corpus DEV isolé, simulation de délai GitHub, LIVE DEV.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 00288f10c..7ed0154d5 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

-## ÉTAT COURANT — 24/12/2026 — candidat DEV du macro-lot C
+## ÉTAT COURANT — 24/12/2026 — candidat consolidé du macro-lot C
+
+**MACRO-LOT C — CONSOLIDATED / NOT ACCEPTED.** CI 37/37. Préparation complète 200 messages : 12→1 lectures GitHub. LIVE DEV P3 V1+V2 lues. P6 COMPLETE. RECETTE mise à disposition pour réception Morris. Atlas LIVE NOT RUN par Cursor.
+
+## ÉTAT PRÉCÉDENT — 24/12/2026 — candidat DEV du macro-lot C

 **MACRO-LOT C — DEV CANDIDATE / NOT ACCEPTED.** CI locale :5436 PASS, 37/37, schéma 033, deux parcours navigateur. Mesure déterministe de préparation : 6 appels d’installation avant correction, 1 après, couverture des 18 acquis inchangée. LIVE DEV : activité initiale attestée ; P1/P2/P4/P5/P6 COMPLETE ; P6 `tcmd_c6116400` COMPLETE ; P3 `tcmd_68b99a90` lecture V1 de ce tour, V2 refusée. Navigateur : phase « Détermination du rattachement du travail » visible pendant le tour, historique conservé après rechargement. Protections budgétaires résiduelles rejouées. Atlas LIVE RECETTE requis pour réception. Réserves B conservées, plus Git REAL Atlas et coût facturé.

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index 5b633427c..4b575ad71 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -1371,16 +1371,26 @@ export function projectActivityPresentation(input: {
         (event.summary || "").trim() ||
         phaseFallback(phase) ||
         "Préparation du contexte du projet";
-      steps.push({
-        key: `${phase}:${event.sequence}`,
-        offsetMs: offsetFrom(started, detailString(event.detail, "occurredAt") || event.createdAt),
-        state: stepState(event.status),
-        title,
-        description: null,
-        cognitiveTitle: title,
-        cognitivePurpose: title,
-        details: [],
-      });
+      const key = phase;
+      const existing = steps.find((step) => step.key === key);
+      const nextState = stepState(event.status);
+      if (existing) {
+        existing.state = nextState;
+        existing.title = title;
+        existing.cognitiveTitle = title;
+        existing.cognitivePurpose = title;
+      } else {
+        steps.push({
+          key,
+          offsetMs: offsetFrom(started, detailString(event.detail, "occurredAt") || event.createdAt),
+          state: nextState,
+          title,
+          description: null,
+          cognitiveTitle: title,
+          cognitivePurpose: title,
+          details: [],
+        });
+      }
       continue;
     }
     if (
@@ -1605,9 +1615,16 @@ export function projectActivityPresentation(input: {
   if (missions > 0) factBits.push(`${missions} mission${missions > 1 ? "s" : ""} en cours`);

   const allocation = latestCorrelatedAllocation(events);
+  const allocationWorkId = detailString(allocation?.detail, "workId");
   const appliedFact = [...events]
     .reverse()
-    .find((event) => (event.phase || "").toLowerCase() === "allocation.applied");
+    .find((event) => {
+      if ((event.phase || "").toLowerCase() !== "allocation.applied") return false;
+      const workId = detailString(event.detail, "workId");
+      if (allocationWorkId && workId && workId !== allocationWorkId) return false;
+      if (allocation && event.sequence < allocation.sequence) return false;
+      return true;
+    });
   const proposedEffort = detailString(allocation?.detail, "proposedEffort");
   const complementary = complementaryAllocationsFromEvents(events);
   const resources = allocation
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/prep-phase-obs.ts b/projects/sfia-studio-next/web/src/domains/conversation/prep-phase-obs.ts
index 3c05b67d2..32e192bd9 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/prep-phase-obs.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/prep-phase-obs.ts
@@ -2,9 +2,19 @@
  * Bounded preparation-phase observations.
  * Reuses the existing OBS sink. Never logs secrets or source bodies.
  */
+import { AsyncLocalStorage } from "node:async_hooks";
 import { emitObs } from "@/lib/observability";
 import { resolutionStats } from "@/domains/integrations/request-resolution-cache";

+const prepCorrelation = new AsyncLocalStorage<PrepPhaseCorrelation>();
+
+export function runWithPrepPhaseCorrelation<T>(
+  correlation: PrepPhaseCorrelation,
+  work: () => Promise<T>,
+): Promise<T> {
+  return prepCorrelation.run(correlation, work);
+}
+
 export type PrepPhaseName =
   | "messages"
   | "contracts"
@@ -15,24 +25,39 @@ export type PrepPhaseName =
   | "publications"
   | "context_total";

+export type PrepPhaseCorrelation = {
+  requestId?: string | null;
+  operationId?: string | null;
+  turnCommandId?: string | null;
+};
+
 export async function measurePrepPhase<T>(
   phase: PrepPhaseName,
   work: () => Promise<T>,
   extra?: Record<string, string | number | boolean | null>,
+  correlation?: PrepPhaseCorrelation,
 ): Promise<T> {
   const started = Date.now();
+  const statsBefore = resolutionStats();
+  const corr = correlation ?? prepCorrelation.getStore();
   try {
     const value = await work();
     const stats = resolutionStats();
     emitObs({
       event_name: "d3.turn.prep_phase",
       component: "d3.conversation",
+      request_id: corr?.requestId ?? undefined,
+      operation_id: corr?.operationId ?? undefined,
       outcome: "SUCCESS",
       duration_ms: Date.now() - started,
       meta: {
         kind: phase,
-        matched: stats?.loads ?? null,
-        returned: stats?.reuses ?? null,
+        loads: stats?.loads ?? null,
+        reuses: stats?.reuses ?? null,
+        matched: statsBefore?.loads ?? null,
+        returned: statsBefore?.reuses ?? null,
+        phase,
+        ...(corr?.turnCommandId ? { work_id: corr.turnCommandId } : {}),
         ...(extra ?? {}),
       },
     });
@@ -41,9 +66,11 @@ export async function measurePrepPhase<T>(
     emitObs({
       event_name: "d3.turn.prep_phase",
       component: "d3.conversation",
+      request_id: corr?.requestId ?? undefined,
+      operation_id: corr?.operationId ?? undefined,
       outcome: "FAILED",
       duration_ms: Date.now() - started,
-      meta: { kind: phase },
+      meta: { kind: phase, phase },
     });
     throw error;
   }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/provider-reported-model.ts b/projects/sfia-studio-next/web/src/domains/conversation/provider-reported-model.ts
index eb981895e..5856bda2d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/provider-reported-model.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/provider-reported-model.ts
@@ -1,23 +1,108 @@
 /**
  * Provider-reported model identity from Agents SDK raw responses.
  * Never infer from the requested model, agent name, or tariff catalog.
+ * A uniform applied model is admissible only when every relevant response
+ * attests the same identity.
  */
-export function extractProviderReportedModel(result: unknown): string | null {
-  if (!result || typeof result !== "object") return null;
+
+export type ProviderModelAttestation = {
+  status: "ATTESTED" | "PARTIAL" | "ABSENT" | "MIXED" | "MALFORMED";
+  model: string | null;
+  attestedCount: number;
+  responseCount: number;
+  models: Array<string | null>;
+};
+
+function readResponseModel(item: unknown): string | null | "malformed" {
+  if (!item || typeof item !== "object") return "malformed";
+  const providerData = (item as { providerData?: unknown }).providerData;
+  if (providerData == null) return null;
+  if (typeof providerData !== "object") return "malformed";
+  const model = (providerData as { model?: unknown }).model;
+  if (model == null) return null;
+  if (typeof model !== "string") return "malformed";
+  const trimmed = model.trim();
+  return trimmed ? trimmed : null;
+}
+
+export function inspectProviderReportedModels(result: unknown): ProviderModelAttestation {
+  if (!result || typeof result !== "object") {
+    return { status: "ABSENT", model: null, attestedCount: 0, responseCount: 0, models: [] };
+  }
   const raw = (result as { rawResponses?: unknown }).rawResponses;
-  if (!Array.isArray(raw) || raw.length === 0) return null;
-  const models = new Set<string>();
+  if (!Array.isArray(raw) || raw.length === 0) {
+    return { status: "ABSENT", model: null, attestedCount: 0, responseCount: 0, models: [] };
+  }
+  const models: Array<string | null> = [];
+  let malformed = false;
   for (const item of raw) {
-    if (!item || typeof item !== "object") continue;
-    const providerData = (item as { providerData?: unknown }).providerData;
-    if (!providerData || typeof providerData !== "object") continue;
-    const model = (providerData as { model?: unknown }).model;
-    if (typeof model === "string" && model.trim()) models.add(model.trim());
+    const value = readResponseModel(item);
+    if (value === "malformed") {
+      malformed = true;
+      models.push(null);
+      continue;
+    }
+    models.push(value);
+  }
+  const attested = models.filter((model): model is string => Boolean(model));
+  const unique = new Set(attested);
+  if (malformed) {
+    return {
+      status: "MALFORMED",
+      model: null,
+      attestedCount: attested.length,
+      responseCount: raw.length,
+      models,
+    };
   }
-  if (models.size !== 1) return null;
-  return [...models][0] ?? null;
+  if (attested.length === 0) {
+    return {
+      status: "ABSENT",
+      model: null,
+      attestedCount: 0,
+      responseCount: raw.length,
+      models,
+    };
+  }
+  if (unique.size > 1) {
+    return {
+      status: "MIXED",
+      model: null,
+      attestedCount: attested.length,
+      responseCount: raw.length,
+      models,
+    };
+  }
+  if (attested.length !== raw.length) {
+    return {
+      status: "PARTIAL",
+      model: null,
+      attestedCount: attested.length,
+      responseCount: raw.length,
+      models,
+    };
+  }
+  return {
+    status: "ATTESTED",
+    model: attested[0] ?? null,
+    attestedCount: attested.length,
+    responseCount: raw.length,
+    models,
+  };
+}
+
+export function extractProviderReportedModel(result: unknown): string | null {
+  const inspection = inspectProviderReportedModels(result);
+  return inspection.status === "ATTESTED" ? inspection.model : null;
 }

 export function attestedModelApplied(result: unknown): string {
   return extractProviderReportedModel(result) ?? "UNVERIFIED";
 }
+
+/** Per-response model, or UNVERIFIED when that response itself is not attested. */
+export function attestedModelForResponse(result: unknown, index: number): string {
+  const inspection = inspectProviderReportedModels(result);
+  const model = inspection.models[index];
+  return model && inspection.status !== "MALFORMED" ? model : "UNVERIFIED";
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index 61691672b..0521ca1ba 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -1479,6 +1479,7 @@ export async function runNoraCognitiveTurn(
             kind: "TECHNICAL_PHASE",
             activityTitle: "Détermination du rattachement du travail",
           },
+          ownerToken: input.toolScope?.activityContext?.ownerToken ?? null,
         });
       } catch {
         /* activity is observational */
@@ -1531,6 +1532,34 @@ export async function runNoraCognitiveTurn(
       },
     });
     segmentBox.reply = probeReply;
+    if (input.conversationId && input.turnCommandId) {
+      try {
+        const { appendActivityEvent } = await import("./activity-projection");
+        const probeStatus = (probeReply?.status || "UNKNOWN").toUpperCase();
+        await appendActivityEvent({
+          conversationId: input.conversationId,
+          turnCommandId: input.turnCommandId,
+          ownerPilotId: input.pilotId,
+          generationId: probeReply?.generationId ?? null,
+          phase: "nora.attachment.qualify",
+          nature: probeStatus === "COMPLETE" ? "COMPLETED" : "UNCERTAIN",
+          status:
+            probeStatus === "COMPLETE"
+              ? "COMPLETED"
+              : probeStatus === "INTERRUPTED"
+                ? "FAILED"
+                : "UNKNOWN",
+          summary: "Détermination du rattachement du travail",
+          detail: {
+            kind: "TECHNICAL_PHASE",
+            activityTitle: "Détermination du rattachement du travail",
+          },
+          ownerToken: input.toolScope?.activityContext?.ownerToken ?? null,
+        });
+      } catch {
+        /* activity is observational */
+      }
+    }
     // An unavailable qualification stops here. A discovered URL does not
     // turn that failure into a business work or a second generation.
     const openWorks = activeWorksEligibleForAttachmentResume(candidates, attachmentResumeCtx);
@@ -2296,7 +2325,9 @@ export async function runNoraCognitiveTurn(
               modelApplied: appliedModel,
               admittedModel: policy.modelRequested,
               admittedEffort: policy.effortRequested,
+              invocationId: reply.generationId,
             },
+            ownerToken: input.toolScope?.activityContext?.ownerToken ?? null,
           });
         } catch {
           /* applied-model fact must not block the invocation */
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index e2662cd3e..f31eded64 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -706,14 +706,18 @@ export function hasTypedDocumentProposalBody(q: NoraTurnQualification): boolean
 }

 export function pilotRestitutionAdmissible(q: NoraTurnQualification): boolean {
-  // A schema-valid Nora restitution may be UNAVAILABLE when a consultation failed.
-  // Studio stubs stay inadmissible when they carry no replyDraft.
+  if (q.status === "UNAVAILABLE") return limitedUnavailableRestitution(q);
   return pilotRestitutionText(q).length > 0;
 }

-/** Limited but valid: Nora reported a blocked consultation and still restituted. */
+/**
+ * Limited but valid: a schema-shaped Nora qualification that reports a blocked
+ * consultation and still restitutes. Studio stubs keep an empty goal.
+ */
 export function limitedUnavailableRestitution(q: NoraTurnQualification): boolean {
-  return q.status === "UNAVAILABLE" && pilotRestitutionText(q).length > 0;
+  if (q.status !== "UNAVAILABLE") return false;
+  if (pilotRestitutionText(q).length === 0) return false;
+  return (q.goal ?? "").trim().length > 0;
 }

 function rejectMissingPilotRestitution(
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 55f74b512..522778f8d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -60,7 +60,7 @@ import {
   withheldDerivedStatements,
 } from "@/domains/knowledge/derived-consultation";
 import { runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";
-import { measurePrepPhase } from "./prep-phase-obs";
+import { measurePrepPhase, runWithPrepPhaseCorrelation } from "./prep-phase-obs";
 import {
   formatDocumentContextSnippet,
   getDocumentRevision,
@@ -1990,7 +1990,13 @@ export async function postUserMessageAndNora(
   // access checks. It closes before the conductor so a long cognitive turn
   // does not keep a stale authorization map.
   const prepStarted = Date.now();
-  const prep = await runWithRequestResolutionCache(async () => {
+  const prepCorr = {
+    requestId,
+    operationId: reserved.operationId,
+    turnCommandId: reserved.commandId,
+  };
+  const prep = await runWithPrepPhaseCorrelation(prepCorr, () =>
+    runWithRequestResolutionCache(async () => {
     const loaded = await measurePrepPhase("messages", () =>
       listMessagesForCognitiveContext(pilotId, preparationId),
     );
@@ -2120,7 +2126,25 @@ export async function postUserMessageAndNora(
       pilotage,
       publications,
     };
-  });
+    }),
+  );
+  try {
+    const { appendActivityEvent } = await import("./activity-projection");
+    await appendActivityEvent({
+      conversationId: reserved.conversationId,
+      turnCommandId: reserved.commandId,
+      ownerPilotId: pilotId,
+      generationId: null,
+      phase: "nora.context.prepare",
+      nature: "OBSERVED",
+      status: "COMPLETED",
+      summary: "Préparation du contexte du projet",
+      detail: { kind: "TECHNICAL_PHASE", activityTitle: "Préparation du contexte du projet" },
+      ownerToken: reserved.ownerToken,
+    });
+  } catch {
+    /* activity is observational — turn continues */
+  }
   emitObs({
     event_name: "d3.turn.prep_phase",
     component: "d3.conversation",
@@ -2128,7 +2152,7 @@ export async function postUserMessageAndNora(
     operation_id: reserved.operationId,
     outcome: "SUCCESS",
     duration_ms: Date.now() - prepStarted,
-    meta: { kind: "context_total", message_count: prep.loaded.length },
+    meta: { kind: "context_total", phase: "context_total", message_count: prep.loaded.length },
   });
   const existing = prep.loaded;
   if (hintedAttempt && ctx.project?.id && continuityMutationHook.beforeRead) {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
index 819f1147a..9d02ae998 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/usage-accounting.ts
@@ -28,6 +28,7 @@ import {
   type ProviderRequestUsageEntry,
   type ProviderUsageSnapshot,
 } from "./provider-usage";
+import { attestedModelForResponse } from "./provider-reported-model";

 function httpAttemptLimitMarker(attemptId: string): string {
   return `HTTP_ATTEMPT:${attemptId}`;
@@ -1277,6 +1278,7 @@ async function recordPerRequestUsages(
     );
     last = await recordProviderUsageObservation({
       ...observationCommon(input),
+      modelApplied: attestedModelForResponse(input.runResult, i),
       inputTokens: entry.inputTokens,
       outputTokens: entry.outputTokens,
       totalTokens: entry.totalTokens,
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts b/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts
index 4945fd376..fc9bafae6 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts
@@ -701,7 +701,7 @@ async function loadCurrentInstallationFullNames(pilotId: string): Promise<Set<st
       component: "d3.integrations",
       outcome: "SUCCESS",
       duration_ms: Date.now() - started,
-      meta: { matched: names.size, kind: "github_installations" },
+      meta: { matched: names.size, kind: "github_installations", github_calls: 1 },
     });
   } catch {
     /* observation only */
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c-prep-cache.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c-prep-cache.pg.test.ts
index 231db4f00..c604f8ea5 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c-prep-cache.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c-prep-cache.pg.test.ts
@@ -15,8 +15,10 @@ import {
 } from "@/db/schema";
 import { newId } from "@/lib/ids";
 import { openOrCreatePreparation } from "@/domains/preparation/service";
-import { listKnowledge } from "@/domains/knowledge/service";
+import { listKnowledge, selectRelevantKnowledgeContext } from "@/domains/knowledge/service";
 import { listMessagesForCognitiveContext } from "@/domains/conversation/service";
+import { conversations, messages } from "@/db/schema";
+import { eq } from "drizzle-orm";
 import {
   resolutionStats,
   runWithRequestResolutionCache,
@@ -160,4 +162,111 @@ describe.skipIf(!hasDb)("ML5-C preparation resolution cache (PostgreSQL)", () =>
       }),
     );
   });
+
+  it("compares the same full preparation with and without the request cache", async () => {
+    const conversation = (
+      await db
+        .select({ id: conversations.id })
+        .from(conversations)
+        .where(eq(conversations.preparationId, preparationId))
+        .limit(1)
+    )[0];
+    if (!conversation) throw new Error("conversation missing");
+    for (let i = 1; i <= 200; i += 1) {
+      await db.insert(messages).values({
+        id: newId("msg"),
+        conversationId: conversation.id,
+        role: i % 2 === 0 ? "assistant" : "user",
+        content: `Message historique ${i}`,
+        status: "COMPLETE",
+        ordinal: i,
+      });
+    }
+
+    const auth = await import("@/domains/integrations/authorization-service");
+    let githubCalls = 0;
+    const spy = vi
+      .spyOn(auth, "listCurrentInstallationFullNames")
+      .mockImplementation(async () => {
+        githubCalls += 1;
+        await new Promise((resolve) => setTimeout(resolve, DELAY_MS));
+        return new Set(["example/ml5c"]);
+      });
+
+    const runPrep = async () => {
+      const loaded = await listMessagesForCognitiveContext(pilotId, preparationId);
+      const knowledge = await selectRelevantKnowledgeContext(
+        pilotId,
+        preparationId,
+        "Comparer le contexte historique",
+        { projectId },
+      );
+      return { loaded, knowledge };
+    };
+
+    githubCalls = 0;
+    const beforeStarted = Date.now();
+    const before = await runPrep();
+    const beforeMs = Date.now() - beforeStarted;
+    const beforeCalls = githubCalls;
+
+    githubCalls = 0;
+    const afterStarted = Date.now();
+    const after = await runWithRequestResolutionCache(async () => {
+      const result = await runPrep();
+      return { ...result, stats: resolutionStats() };
+    });
+    const afterMs = Date.now() - afterStarted;
+    const afterCalls = githubCalls;
+
+    githubCalls = 0;
+    await runWithRequestResolutionCache(() => runPrep());
+    const secondRequestCalls = githubCalls;
+    spy.mockRestore();
+
+    expect(before.loaded.length).toBe(after.loaded.length);
+    expect(before.knowledge.snippets.length).toBe(after.knowledge.snippets.length);
+    expect(beforeCalls).toBeGreaterThan(1);
+    expect(afterCalls).toBe(1);
+    expect(secondRequestCalls).toBe(1);
+    expect(after.stats?.reuses ?? 0).toBeGreaterThan(0);
+
+    const otherPilot = newId("pilot");
+    await db.insert(pilots).values({
+      id: otherPilot,
+      githubUserId: `d-${otherPilot.slice(-6)}`,
+      displayName: "ML5-C-other",
+    });
+    githubCalls = 0;
+    const otherSpy = vi
+      .spyOn(auth, "listCurrentInstallationFullNames")
+      .mockImplementation(async (pilot: string) => {
+        githubCalls += 1;
+        return new Set(pilot === otherPilot ? [] : ["example/ml5c"]);
+      });
+    await runWithRequestResolutionCache(() =>
+      selectRelevantKnowledgeContext(pilotId, preparationId, "x", { projectId }),
+    );
+    const ownerCalls = githubCalls;
+    githubCalls = 0;
+    await runWithRequestResolutionCache(() =>
+      listKnowledge(otherPilot, preparationId).catch(() => ({ acquis: [] })),
+    );
+    otherSpy.mockRestore();
+    expect(ownerCalls).toBe(1);
+
+    console.log(
+      JSON.stringify({
+        kind: "ml5-c-full-prep",
+        messages: before.loaded.length,
+        snippets: before.knowledge.snippets.length,
+        beforeMs,
+        afterMs,
+        beforeCalls,
+        afterCalls,
+        secondRequestCalls,
+        stats: after.stats,
+      }),
+    );
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/activity-title-fallback.test.ts b/projects/sfia-studio-next/web/tests/unit/activity-title-fallback.test.ts
index b25dc0e93..c053da6ca 100644
--- a/projects/sfia-studio-next/web/tests/unit/activity-title-fallback.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/activity-title-fallback.test.ts
@@ -60,6 +60,72 @@ describe("realization activity fallback", () => {
     expect(view.steps.some((step) => /Consultation Git/i.test(step.title))).toBe(false);
   });

+  it("closes the preparation phase on the same step when completion arrives", () => {
+    const view = projectActivityPresentation({
+      active: true,
+      startedAt: "2026-12-24T14:30:00.000Z",
+      events: [
+        {
+          sequence: 1,
+          phase: "nora.context.prepare",
+          status: "RUNNING",
+          summary: "Préparation du contexte du projet",
+          detail: { kind: "TECHNICAL_PHASE", activityTitle: "Préparation du contexte du projet" },
+        },
+        {
+          sequence: 2,
+          phase: "nora.context.prepare",
+          status: "COMPLETED",
+          summary: "Préparation du contexte du projet",
+          detail: { kind: "TECHNICAL_PHASE", activityTitle: "Préparation du contexte du projet" },
+        },
+        {
+          sequence: 3,
+          phase: "nora.attachment.qualify",
+          status: "RUNNING",
+          summary: "Détermination du rattachement du travail",
+          detail: {
+            kind: "TECHNICAL_PHASE",
+            activityTitle: "Détermination du rattachement du travail",
+          },
+        },
+      ],
+    });
+    expect(view.steps.filter((step) => step.title === "Préparation du contexte du projet")).toHaveLength(1);
+    expect(view.steps.find((step) => step.title === "Préparation du contexte du projet")?.state).toBe("done");
+    expect(view.title).toBe("Détermination du rattachement du travail");
+  });
+
+  it("does not reuse an older applied model after a later unattested admission", () => {
+    const view = projectActivityPresentation({
+      active: false,
+      events: [
+        {
+          sequence: 1,
+          phase: "allocation.admission",
+          status: "COMPLETED",
+          summary: "Allocation admise gpt-6-luna",
+          detail: { workId: "cgw_old", admittedModel: "gpt-6-luna", admittedEffort: "medium" },
+        },
+        {
+          sequence: 2,
+          phase: "allocation.applied",
+          status: "COMPLETED",
+          summary: "Modèle rapporté par le fournisseur gpt-6-luna",
+          detail: { workId: "cgw_old", modelApplied: "gpt-6-luna" },
+        },
+        {
+          sequence: 3,
+          phase: "allocation.admission",
+          status: "COMPLETED",
+          summary: "Allocation admise gpt-6-luna",
+          detail: { workId: "cgw_new", admittedModel: "gpt-6-luna", admittedEffort: "medium" },
+        },
+      ],
+    });
+    expect(view.resources?.appliedModel ?? null).toBeNull();
+  });
+
   it("enriches the detailed step when an attested source title arrives", () => {
     const view = projectActivityPresentation({
       active: false,
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c-limited-unavailable-restitution.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c-limited-unavailable-restitution.test.ts
index 3fbbdb54e..244b41e29 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c-limited-unavailable-restitution.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c-limited-unavailable-restitution.test.ts
@@ -24,4 +24,11 @@ describe("ML5-C limited UNAVAILABLE restitution", () => {
     expect(pilotRestitutionAdmissible(stub)).toBe(false);
     expect(limitedUnavailableRestitution(stub)).toBe(false);
   });
+
+  it("does not treat a non-empty technical fallback as a métier restitution", () => {
+    const fallback = unavailableQualification("PROVIDER_TIMEOUT", "Réponse de secours technique.");
+    expect(fallback.goal).toBe("");
+    expect(pilotRestitutionAdmissible(fallback)).toBe(false);
+    expect(limitedUnavailableRestitution(fallback)).toBe(false);
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c-provider-reported-model.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c-provider-reported-model.test.ts
index ee7d32da5..0efd10c6f 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c-provider-reported-model.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c-provider-reported-model.test.ts
@@ -1,7 +1,9 @@
 import { describe, expect, it } from "vitest";
 import {
   attestedModelApplied,
+  attestedModelForResponse,
   extractProviderReportedModel,
+  inspectProviderReportedModels,
 } from "@/domains/conversation/provider-reported-model";

 describe("ML5-C provider-reported model", () => {
@@ -13,6 +15,34 @@ describe("ML5-C provider-reported model", () => {
     ).toBe("gpt-6-luna");
   });

+  it("requires every relevant response to attest the same model", () => {
+    expect(
+      inspectProviderReportedModels({
+        rawResponses: [
+          { providerData: { model: "gpt-6-luna" } },
+          { providerData: { model: "gpt-6-luna" } },
+        ],
+      }).status,
+    ).toBe("ATTESTED");
+    expect(
+      extractProviderReportedModel({
+        rawResponses: [
+          { providerData: { model: "gpt-6-luna" } },
+          { providerData: {} },
+          { providerData: {} },
+        ],
+      }),
+    ).toBeNull();
+    expect(
+      inspectProviderReportedModels({
+        rawResponses: [
+          { providerData: { model: "gpt-6-luna" } },
+          { providerData: {} },
+        ],
+      }).status,
+    ).toBe("PARTIAL");
+  });
+
   it("does not infer a model from the requested name or mixed responses", () => {
     expect(extractProviderReportedModel({ model: "gpt-6-luna" })).toBeNull();
     expect(
@@ -24,5 +54,24 @@ describe("ML5-C provider-reported model", () => {
       }),
     ).toBeNull();
     expect(attestedModelApplied({})).toBe("UNVERIFIED");
+    expect(
+      attestedModelForResponse(
+        {
+          rawResponses: [
+            { providerData: { model: "gpt-6-luna" } },
+            { providerData: {} },
+          ],
+        },
+        1,
+      ),
+    ).toBe("UNVERIFIED");
+  });
+
+  it("treats malformed model metadata as unattested", () => {
+    expect(
+      inspectProviderReportedModels({
+        rawResponses: [{ providerData: { model: 12 } }],
+      }).status,
+    ).toBe("MALFORMED");
   });
 });

```
