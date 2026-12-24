# Review Pack FULL — ML5 Macro-lot B — finalisation de la réception fonctionnelle

Date : 2026-12-24 12:40 CET (Europe/Paris)
Cycle principal : C08 — Delivery / implémentation
Cycle associé : C09 — QA / validation
Profil : Critical
Typologie : INC / RUN — consolidation corrective
Review Pack : FULL
Review Handoff : required / publish-in-cycle

## Instruction ChatGPT

Avant de répondre à Morris, consulter depuis Git la branche `sfia/review-handoff` et son fichier canonique `sfia-review-handoff/latest-chatgpt-review.md`.

Vérifier le cycle, le profil, le mandat, la branche, les HEAD initial et final, la base main, les sources, les contenus créés et modifiés, les preuves, les réserves, les décisions et les identités distantes du handoff.

Examiner directement le candidat technique publié, son historique, ses diffs, son code, ses tests et la concordance avec le manifeste et le runtime rapporté.

Restituer une synthèse globale, un verdict indépendant et la prochaine décision attendue.

Handoff incomplet : REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING
Canonique distant non actualisé : REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED

Prochaine décision attendue : réception finale RECETTE par Morris. L'intégration reste une décision distincte.

## Verdict Cursor

READY FOR MORRIS FINAL RECETTE ACCEPTANCE — MACRO-LOT B CONSOLIDATED — CANDIDATE PUBLISHED AND DEPLOYED — WITH CARRIED RESERVES.

Ce verdict ne vaut ni réception Morris, ni intégration sur main, ni qualification globale ML5, ni clôture administrative d'ATLAS-005.

## Git Truth

| Objet | Valeur |
| --- | --- |
| Dépôt | mcleland147/sfia-workspace |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-b` |
| Branche | `fix/next-ml5-consolidation-b` |
| HEAD initial | `47b645ec078ea8f341eaacaa2c5692a5a2e07fc3` |
| Base main | `51430bafe96396b793c6362a57f058098d5809cf` |
| SHA de construction | `6e019a53d0b932338e2b0a30af3649ab6a6458c5` |
| HEAD final local et distant | `8e2000e5b05b5b4c7eb97c60ba2273b93ec89798` |
| Arbre web construction et HEAD final | `32dbca97231c2b87a213d93ae5ad38b578599f6b` |
| Handoff précédent | `a8d7cd36728b0d13ef0debe0c02fcc9241dc9449` |
| Blob handoff précédent | `7b9b2e9560f97300c5137ec18cf3486e1698fba7` |
| Avance / retard vs main au début | 4 / 0 |
| Working tree final | propre hors `.tmp-sfia-review/` |

ENV-01 blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`. Versioning blob `8bc93e0fafac0f981c446e978a37f5f93d183875`. Version technique `0.0.0-dev`. NO RELEASE. STABLE NOT AVAILABLE.

## Sources et décisions applicables

Méthode SFIA v2.6 : routing guide, operating model, rules, validation checklist, template d'exécution, CKC C09 `pilots/04-qa-validation.md`, fallback C08 `02-fifteen-cycles-synthetic-map.md`, `scripts/sfia/README.md`.

Next : SEF, roadmap, naming, ENV-01, product-versioning, décisions 12/11, 03/12, 04/12, 05/12, 06/12, 08/12, 09/12, 12/12, 16/12, doctrine v3 documents 30 à 37, contrat d'efficience, conception de conduite cognitive, dossier de qualification intégrée, campagne Atlas, delivery-history, manifeste précédent, handoff précédent.

## Chronologie corrélée S4

Fenêtre RECETTE, lecture seule, base `sfia_next_recette_ml4` :5434, runtime `f5bad9ace` / `hgee7tsvleRsl_yKL1S81`. Aucune mutation Atlas.

| Tour | Heure UTC | turnCommandId | operationId | generationId | Statut | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | 10:23:15 | `tcmd_d7c5a379-0d7a-4b57-8da0-ce03b43181cb` | `op_43b1bb99-67d1-466b-9d2a-6aca1722268c` | `gen_8175879e-0d99-474a-8c8d-1b1732b2da4b` | COMPLETE | Luna medium demandé |
| S2 | 10:25:12 | `tcmd_9144d7fe-9b90-4a10-a9a1-2273d3f4d9a9` | `op_651439ef-a370-422d-af25-48f056289eea` | `gen_5e277751-5240-4ee3-b022-a30eb581a70a` | COMPLETE | 2 lectures D4 |
| S3 | 10:27:28 | `tcmd_0cae8bc3-dc99-46f0-9c91-b2b1ff0858ac` | `op_61f32c59-9132-454e-9729-8d75afd5ff90` | `gen_18fb23ec-4c41-44e0-a988-ddc16a4435d1` | COMPLETE | travail `cgw_7be0bc9f` |
| S4 initial | 10:32:47 | `tcmd_ca78b3d6-3ae8-49dc-af15-6152faa6c45e` | `op_69e95da4-5a04-4e67-8f8f-e1d5de9e5f9b` | `gen_89b89df5-feaf-4a3d-b696-e894840ee067` | UNKNOWN | `cognitive_usage_unknown` |
| S4 reprise | 10:35:48 | `tcmd_e6aa090b-7615-400a-998e-c5c5f0b04f7f` | `op_5dbc010c-8440-4189-808b-81c6d0bfaa60` | `gen_c0c85877-c85f-4818-b0aa-8f69a952ec0c` | COMPLETE | traitement indépendant |

S4 initial :
- accepté 10:32:47, policy_selected 10:33:11, completed 10:34:15
- durée tour 88 s, cohérente avec l'affichage final 01:27 ; la capture 01:35 n'est pas une seconde mesure instrumentée
- tentative `att_cb8cf42f1887001d`, providerContacted YES
- sonde 63 710 ms, usage absent, contact COMMITTED
- HTTP `att_85d6834b95a956d6` et `att_c2421a6824dd89cf`
- aucun outil, aucun travail créé, `cgw_7be0bc9f` inchangé depuis 10:28:21
- choix de reprise présents, dont traitement indépendant

S4 reprise : forceNewCognitiveWork, pas de sonde, COMPLETE 37 s, nouveau travail `cgw_03493af7`.

Les échecs RECETTE du 04/12 étaient `PROVIDER_SCHEMA_OR_OUTPUT`. S4 du 24/12 est un autre chemin.

## Diagnostic causal et limites

CAUSE PARTIALLY ESTABLISHED.

Chaîne observée :
1. La sonde LIVE `attachmentQualificationOnly` contacte le fournisseur.
2. La génération est COMMITTED sans tokens mesurés.
3. La tentative suivante est refusée `COGNITIVE_USAGE_UNKNOWN`.
4. Studio affiche la limite technique de rattachement, sans modifier de travail.

Reproduction déterministe avant correction :
- HTTP 500 puis notes `cognitive_usage_unknown`, contact YES, une seule génération — signature S4
- timeout : `cognitive_usage_unknown`, contact UNCERTAIN — distinct de S4
- schéma : distinct
- relation utilisable sans usage : COMPLETE

Premier maillon produit démontré : une réponse HTTP d'erreur était soldée comme génération sans usage, `unknownUnreconciled` bloquait la relance SDK déjà autorisée par `maxRetries`, et la catégorie d'origine était masquée.

Limite : le code HTTP RECETTE n'est pas conservé. On ne peut pas attester 500 plutôt qu'un autre statut d'erreur. Ce n'est pas un incident externe seul : le masquage et le blocage de relance sont un défaut produit. Ce n'est ni ATLAS-007 ni ATLAS-018.

Correctif :
- erreur HTTP sans usage : réservation incertaine conservée, relance SDK autorisée
- timeout / interruption : signification distincte conservée
- aucun budget, délai ou ressource augmenté
- reprise explicite conservée
- pas de rattachement lexical ni de traitement indépendant silencieux

## Matrice écart / cause / reproduction / correction / test / preuve / résultat / réserve

| Écart | Cause | Reproduction | Correction | Test | Preuve | Résultat | Réserve |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S4 limite technique | génération COMMITTED sans usage puis refus `cognitive_usage_unknown` | HTTP 500 substitué | erreur HTTP ne bloque plus la relance | `ml5-b-attachment-probe-failure.test.ts` | RECETTE + DET | corrigé | code HTTP historique non conservé |
| Timeout masqué | même refus après contact UNCERTAIN | timeout substitué | catégorie d'origine conservée | même suite | DET | distinct | LIVE timeout non rejoué |
| Panneau surchargé | encadré questions cognitives | capture avant | retrait UI | navigateur DEV | avant/après | retiré | API conserve la projection |
| ATLAS-005 | écart 16/12 non causalement établi | S2 Morris | aucune correction D4 | traces S2 | COMPLETE 16030/19737 | rejeu favorable | Morris acceptance required |

## Verdict ATLAS-005

EXIT CRITERIA SATISFIED — MORRIS ACCEPTANCE REQUIRED.

S2 `tcmd_9144d7fe` :
- document `doc_ec206292-ec13-40cd-800e-7517f9cff065`
- V1 `drev_bf950523-6149-45e9-a824-16c50cfb187f`, 16030 caractères, COMPLETE
- V2 `drev_7dbb41b3-2115-4023-b1f3-2bc1df3bbba9`, 19737 caractères, COMPLETE
- Nora cite ces identités, compare, déclare lecture intégrale
- aucune révision créée le 24/12 ; seulement V1/V2 du 16/12
- `documentProposal` absent
- payload fournisseur non conservé : preuve maximale = retour outil Studio
- cause du 16/12 non établie par ce rejeu
- pas de clôture administrative

## Panneau latéral

Contrat visuel Morris 24/12 : conserver contexte, cycle, repères, consultations, Points à clarifier ; retirer « Questions du travail en cours » et le séparateur redondant. Pas de nouvelle maquette. Conformité Figma non revendiquée.

Captures :
- avant : `.tmp-sfia-review/captures/ml5-b-panel-before-questions.png`
- après : `.tmp-sfia-review/captures/ml5-b-panel-after-questions.png`

Après rechargement DEV, le panneau reste sans l'encadré. Les 3 questions du travail ouvert `cgw_4cc4d92f` restent persistées. L'API `cognitiveQuestions` reste transmise ; seul le rendu client est retiré.

## LIVE DEV

Projet isolé `proj_0f86844d-8a56-441e-ad9d-853dbf7415a9`, préparation `prep_a3d91312-305f-4a45-a40a-89badae7ea9a`. Build DEV `Suu_RreBKIgIGJta0f0d0`. Aucun export RECETTE.

| Scénario | Tour | Durée | Résultat |
| --- | --- | --- | --- |
| S1 nom | `tcmd_5915813f` | 5,1 s | COMPLETE, nom restitué |
| S3 manques | `tcmd_5bcce478` | 8,2 s | COMPLETE, travail distinct |
| travail B | `tcmd_997439c6` | 8,0 s | COMPLETE, second travail |
| S4 équivalent | `tcmd_5b9754bb` | 17,0 s | COMPLETE, CONTINUE, reprise `cgw_4cc4d92f` |
| S2 comparaison | `tcmd_6a2bf48a` | 12,9 s | COMPLETE, lectures V1 92 / V2 118 COMPLETE, aucune révision créée |

Sonde S4 DEV : 1682 input / 421 output / 370 reasoning, ATTACHMENT_PROBE succeeded. 9 observations mesurées sur ces tours : 127126 input, 6091 output. Luna medium demandé. Modèle appliqué UNVERIFIED. REAL BOUNDARY PROVEN pour SDK LIVE + PostgreSQL DEV. END-TO-END REAL PROVEN pour le rattachement automatique multi-travaux. Réception Morris RECETTE encore requise.

## Validations

- DETERMINISTIC PROVEN : suite d'échec de sonde 6/6 ; rattachement PG ; allocation ; projection questions
- CI locale :5436 PASS 37/37, schéma 033, build, 2 parcours navigateur
- BROWSER OBSERVED : panneau avant/après et rechargement
- Playwright ATLAS-007 historique non rejoué comme vert
- six échecs d'intégration historiques et quatre échecs de révocation C4 non masqués

## ENV-01

DEV :3100 `sfia_next_dev` :5433 build `Suu_RreBKIgIGJta0f0d0` SHA construction `6e019a53d`.
RECETTE :3200 `sfia_next_recette_ml4` :5434 build `0ViqPa3tojKxc3S6Un-ND` worktree `sfia-wt-recette-6e019a53d`.
`cursor=LIVE github=REAL`.
Sauvegarde `recette-pre-ml5-b-acceptance-20261224T112323Z.dump` sha256 `4221c41eaba0584419c9c722429d9dde29e2bc2d3921af441e85e1f421af7ef7`.
Compteurs 35 / 1251 / 132 / 6 / 619 / 130 inchangés.
Rollback code préparé vers `f5bad9ace` / `hgee7tsvleRsl_yKL1S81`.
Manifeste `exploitation/manifestes/ml5-b-final-acceptance-recette-manifest-20261224.md`.

Un démarrage qualify a d'abord visé :3200 parce que `STUDIO_PORT=3200` était hérité. RECETTE n'a pas été déplacée : le listener `hgee7tsvleRsl_yKL1S81` est resté en place. DEV a ensuite été relancé explicitement sur :3100.

## Réserves classées

Bloquantes levées dans ce cycle : défaut de masquage/relance de la sonde, encadré UI.

Portées :
- ATLAS-018 et ATLAS-011
- inventaire Atlas historique 2/3
- Playwright ATLAS-007 non vert
- six échecs d'intégration historiques
- quatre échecs de révocation C4
- C18 productionInstruction
- statut UNKNOWN du tour `tcmd_28d7af57`
- isolation des cookies
- modèle appliqué UNVERIFIED
- diagnostic de latence partiellement établi
- code HTTP exact de S4 non conservé
- ATLAS-005 non clôturée administrativement

États : N07 CLOSED WITH CARRIED RESERVES. N08 ACCEPTED WITH CARRIED RESERVES. MACRO-LOT B NOT ACCEPTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Git Review Index


```
 ...contrat-efficience-investigations-cognitives.md |   4 +
 .../conception-conduite-cognitive-et-delegation.md |   6 +-
 .../construction/delivery-history.md               |   6 +-
 ...b-final-acceptance-recette-manifest-20261224.md |  70 +++++++++
 projects/sfia-studio-next/governance/roadmap.md    |   6 +-
 .../campagne-atlas/README.md                       |   6 +-
 .../dossier-qualification-integree.md              |   6 +-
 .../web/src/app/projects/[projectId]/page.tsx      |  38 -----
 .../web/src/domains/conversation/nora-adapter.ts   |  33 ++++-
 .../conversation/provider-emission-frontier.ts     |  56 +++++--
 .../unit/ml5-b-attachment-probe-failure.test.ts    | 164 +++++++++++++++++++++
 11 files changed, 336 insertions(+), 59 deletions(-)
```

## Fichier créé — test de sonde

```ts
/**
 * Attachment-probe failures keep distinct meanings.
 * Substituted transport. No billable call.
 */
import { createHash } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { generateNoraReply } from "@/domains/conversation/nora-adapter";
import {
  ensureFrontierOpenAIClientInstalled,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-attach-probe-fail-aaaa";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function completed(text: string, usage: Record<string, number> | null): Record<string, unknown> {
  return {
    id: "resp_attach_probe",
    object: "response",
    status: "completed",
    model: "gpt-6-luna",
    output_text: text,
    output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text }] }],
    ...(usage ? { usage } : {}),
  };
}

describe("attachment probe failure distinctions", () => {
  const prev = { ...process.env };
  let mode: "ok" | "http500" | "http500-then-ok" | "schema" | "nousage" | "timeout" = "ok";
  let responses = 0;

  beforeAll(async () => {
    Object.assign(process.env, {
      STUDIO_LANE: "DEV",
      OPENAI_API_KEY: TEST_KEY,
      SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
      SFIA_COG_PROFILE_TYPE: "OPERATIONAL_PROVISIONAL",
      SFIA_COG_PROVISIONAL_POLICY: "v0.2",
      SFIA_COGNITIVE_ADMISSION_MODE: "operational",
      SFIA_WEB_SEARCH_ENABLED: "0",
      SFIA_WEB_SEARCH_LIVE: "0",
    });
    delete process.env.STUDIO_E2E;
    delete process.env.STUDIO_FORCE_NORA_FIXTURE;
    delete process.env.STUDIO_NORA_SIMULATED_PROVIDER;
    const transport = (async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/input_tokens")) {
        return json({ object: "response.input_tokens", input_tokens: 24 });
      }
      responses += 1;
      if (mode === "http500" || (mode === "http500-then-ok" && responses === 1)) {
        return json({ error: { message: "upstream failed", type: "server_error" } }, 500);
      }
      if (mode === "timeout") {
        const error = new Error("Request timed out.");
        error.name = "APIConnectionTimeoutError";
        throw error;
      }
      if (mode === "schema") {
        return json(
          completed(JSON.stringify({ cognitiveWorkRelation: "INDEPENDENT" }), {
            input_tokens: 24,
            output_tokens: 8,
          }),
        );
      }
      if (mode === "nousage") {
        return json(completed(JSON.stringify({ relation: "INDEPENDENT" }), null));
      }
      return json(
        completed(JSON.stringify({ relation: "INDEPENDENT" }), {
          input_tokens: 24,
          output_tokens: 8,
        }),
      );
    }) as typeof fetch;
    await ensureFrontierOpenAIClientInstalled({
      forceReinstall: true,
      fetch: transport,
      maxRetries: 2,
    });
  });

  afterAll(() => {
    Object.assign(process.env, prev);
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
  });

  async function probe() {
    responses = 0;
    return generateNoraReply({
      userText: "Quels sont les trois sujets à sécuriser ?",
      contextSnippets: [
        "Travaux cognitifs candidats:\n- cgw_one status=OPEN obj=Travail ouvert",
        "attachment=PENDING_SEMANTIC",
      ],
      attachmentQualificationOnly: true,
      workResources: { inputTokens: 0, outputTokens: 0, segmentCalls: 0 },
    });
  }

  it("accepts a usable independent relation", async () => {
    mode = "ok";
    const reply = await probe();
    expect(reply.status).toBe("COMPLETE");
    expect(reply.qualification?.cognitiveWorkRelation).toBe("INDEPENDENT");
    expect(reply.attempts[0]?.notes).toBe("attachment_relation_only");
  });

  it("keeps a schema miss distinct from a usage-unknown refusal", async () => {
    mode = "schema";
    const reply = await probe();
    expect(reply.status).not.toBe("COMPLETE");
    expect(reply.attempts[0]?.notes ?? "").toMatch(
      /PROVIDER_SCHEMA_OR_OUTPUT|attachment_relation_unusable/,
    );
    expect(reply.attempts[0]?.notes ?? "").not.toMatch(/cognitive_usage_unknown/);
  });

  it("retries a transient HTTP error and then qualifies the relation", async () => {
    mode = "http500-then-ok";
    const reply = await probe();
    expect(responses).toBeGreaterThanOrEqual(2);
    expect(reply.status).toBe("COMPLETE");
    expect(reply.qualification?.cognitiveWorkRelation).toBe("INDEPENDENT");
    expect(reply.attempts[0]?.notes).toBe("attachment_relation_only");
  }, 20_000);

  it("keeps a persistent HTTP error distinct from a usage-unknown refusal", async () => {
    mode = "http500";
    const reply = await probe();
    expect(reply.status).not.toBe("COMPLETE");
    expect(reply.attempts[0]?.notes ?? "").not.toMatch(/cognitive_usage_unknown/);
    expect(reply.attempts[0]?.providerContacted).toBe("YES");
    expect(responses).toBeGreaterThanOrEqual(2);
  }, 20_000);

  it("does not fail a usable relation solely because usage is absent", async () => {
    mode = "nousage";
    const reply = await probe();
    expect(reply.status).toBe("COMPLETE");
    expect(reply.qualification?.cognitiveWorkRelation).toBe("INDEPENDENT");
  });

  it("keeps a timeout distinct from a usage-unknown refusal", async () => {
    mode = "timeout";
    const reply = await probe();
    expect(reply.status).not.toBe("COMPLETE");
    expect(reply.attempts[0]?.notes ?? "").not.toMatch(/cognitive_usage_unknown/);
    expect(reply.attempts[0]?.notes ?? "").toMatch(/PROVIDER_INTERRUPTED|PROVIDER_ERROR/);
    expect(reply.attempts[0]?.providerContacted).toBe("UNCERTAIN");
  }, 20_000);
});
```

## Fichier créé — manifeste

```md
# Manifeste ENV-01 — ML5 B réception fonctionnelle — RECETTE — 2026-12-24

`delivery_id`: ML5-B-FINAL-ACCEPTANCE-RECETTE-20261224

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| `source_branch` | `fix/next-ml5-consolidation-b` | idem |
| SHA de construction | `6e019a53d0b932338e2b0a30af3649ab6a6458c5` | idem |
| `web_tree` de construction | `32dbca97231c2b87a213d93ae5ad38b578599f6b` | idem |
| `build_id` observé à cette construction | `Suu_RreBKIgIGJta0f0d0` | `0ViqPa3tojKxc3S6Un-ND` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-b` | `/Users/morris/Projects/sfia-wt-recette-6e019a53d` |
| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 033 | 033 |
| Version | `0.0.0-dev` | `0.0.0-dev` |

`source_repository`: `mcleland147/sfia-workspace`
`base_main_sha`: `51430bafe96396b793c6362a57f058098d5809cf`
NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

Le SHA documentaire qui contient ce manifeste peut être servi ensuite. L'arbre web doit rester `32dbca97231c2b87a213d93ae5ad38b578599f6b`. Le Review Handoff constate le SHA et le `build_id` réellement servis.

## Rollback RECETTE

| Objet | Valeur |
| --- | --- |
| SHA précédent | `f5bad9aceef22a16af841a0abbe5e08db0cfe3e4` |
| BUILD précédent | `hgee7tsvleRsl_yKL1S81` |
| Worktree précédent | `/Users/morris/Projects/sfia-wt-recette-f5bad9ace` |
| Sauvegarde PG | `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-b-acceptance-20261224T112323Z.dump` |
| SHA-256 dump | `4221c41eaba0584419c9c722429d9dde29e2bc2d3921af441e85e1f421af7ef7` |
| Script start sauvegardé | `/Users/morris/Projects/sfia-recette-backups/start-recette-ml5.sh.pre-6e019a53d-20261224T112323Z` |
| Plist sauvegardé | `/Users/morris/Projects/sfia-recette-backups/com.sfia.studio.next.recette.ml4d-ux004.plist.20261224T112323Z.pre-ml5-b-acceptance.bak` |

Un rollback de code ne justifie pas une restauration destructive des données.

## Compteurs RECETTE

Relevé juste avant et juste après le cutover, après les tests Morris.

| Entité | Avant | Après |
| --- | ---: | ---: |
| projects | 35 | 35 |
| messages | 1251 | 1251 |
| documents | 132 | 132 |
| document_publication_refs | 6 | 6 |
| conversation_turn_commands | 619 | 619 |
| cognitive_works | 130 | 130 |

Aucune migration. Aucune mutation métier. Aucun appel Nora LIVE déclenché par Cursor en RECETTE. Les tests LIVE de réception appartiennent à Morris.

## Contrôles

- `/login` RECETTE HTTP 200, build fichier `0ViqPa3tojKxc3S6Un-ND`, commentaire HTML `0ViqPa3tojKxc3S6Un_ND`, SHA `6e019a53d0b932338e2b0a30af3649ab6a6458c5`.
- `cursor=LIVE github=REAL lane=RECETTE`. Aucune configuration SCRIPTED silencieuse observée.
- DEV :3100, build `Suu_RreBKIgIGJta0f0d0`, SHA `6e019a53d0b932338e2b0a30af3649ab6a6458c5`.
- CI locale :5436 PASS, 37/37, schéma 033.
- Dump listé par `pg_restore -l` : 415 entrées, base `sfia_next_recette_ml4`.

## Réserves

- ATLAS-005 : EXIT CRITERIA SATISFIED — MORRIS ACCEPTANCE REQUIRED. Non clôturée administrativement.
- ATLAS-018 non rejouée.
- ATLAS-011 non réconciliée.
- Inventaire Atlas historique 2/3.
- Modèle appliqué UNVERIFIED, sujet C.
- Playwright ATLAS-007 non vert, échec historique conservé.
- Payload fournisseur historique de S4 non conservé : le code HTTP exact n'est pas établi.
- Réception LIVE Morris en attente.
```

## Diff construction

```diff
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 8d02c7f50..9e022fd60 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -323,17 +323,6 @@ export default function ProjectPage() {
   const [messages, setMessages] = useState<Msg[]>([]);
   const [documents, setDocuments] = useState<Doc[]>([]);
   const [knowledge, setKnowledge] = useState<Knowledge | null>(null);
-  const [cognitiveQuestions, setCognitiveQuestions] = useState<
-    Array<{
-      id: string;
-      workId: string;
-      text: string;
-      status: string;
-      importance: string;
-      workStatus: string;
-      interruptCause: string | null;
-    }>
-  >([]);
   const [journalDecisions, setJournalDecisions] = useState<JournalDecision[]>([]);
   const [journalRestrictions, setJournalRestrictions] = useState<JournalRestriction[]>([]);
   const [journalSources, setJournalSources] = useState<JournalSourceLink[]>([]);
@@ -2136,15 +2125,6 @@ export default function ProjectPage() {
           messages?: Msg[];
           documents?: Doc[];
           knowledge?: Knowledge | null;
-          cognitiveQuestions?: Array<{
-            id: string;
-            workId: string;
-            text: string;
-            status: string;
-            importance: string;
-            workStatus: string;
-            interruptCause: string | null;
-          }>;
           activity?: ActivitySnapshot | null;
         };
         if (!stillApplicable()) return;
@@ -2152,7 +2132,6 @@ export default function ProjectPage() {
         if (Array.isArray(pj.messages)) setMessages(pj.messages);
         if (Array.isArray(pj.documents)) setDocuments(pj.documents);
         if (pj.knowledge !== undefined) setKnowledge(pj.knowledge ?? null);
-        if (Array.isArray(pj.cognitiveQuestions)) setCognitiveQuestions(pj.cognitiveQuestions);
         const hasActivity =
           Object.prototype.hasOwnProperty.call(pj, "activity") && pj.activity != null;
         const applied = activityAfterProjectRead({
@@ -2289,7 +2268,6 @@ export default function ProjectPage() {
       if (!still()) return [];
       setDocuments(pj.documents ?? []);
       setKnowledge(pj.knowledge ?? null);
-      if (Array.isArray(pj.cognitiveQuestions)) setCognitiveQuestions(pj.cognitiveQuestions);
       if (pj.activity) {
         projectActivityRef.current = pj.activity;
         setProjectActivity(pj.activity);
@@ -2616,7 +2594,6 @@ export default function ProjectPage() {
         setChoiceFrozen(true);
       }
       setKnowledge(j.knowledge ?? null);
-      if (Array.isArray(j.cognitiveQuestions)) setCognitiveQuestions(j.cognitiveQuestions);
       setPilotageProjection((j.pilotage as PilotageProjection) ?? null);
       setInitialQualification((j.initialQualification as InitialQualificationProjection) ?? null);
       const loadedActivity = j.activity ?? null;
@@ -2891,7 +2868,6 @@ export default function ProjectPage() {
                 setMessages(rj.messages ?? []);
                 setDocuments(rj.documents ?? []);
                 setKnowledge(rj.knowledge ?? null);
-                if (Array.isArray(rj.cognitiveQuestions)) setCognitiveQuestions(rj.cognitiveQuestions);
                 if (rj.activity) {
                   projectActivityRef.current = rj.activity;
                   setProjectActivity(rj.activity);
@@ -2981,7 +2957,6 @@ export default function ProjectPage() {
         setInitialQualification(j.initialQualification as InitialQualificationProjection);
       }
       setMessages((j.messages ?? []) as Msg[]);
-      if (Array.isArray(j.cognitiveQuestions)) setCognitiveQuestions(j.cognitiveQuestions);
       if (j.activity) {
         projectActivityRef.current = j.activity;
         setProjectActivity(j.activity);
@@ -4471,19 +4446,6 @@ export default function ProjectPage() {
                 )}
               </div>
               <div className="fig-inspector-rule" aria-hidden />
-              <p className="fig-inspector-section">Questions du travail en cours</p>
-              <ul className="list-disc pl-4" data-testid="travail-aside-cognitive-questions">
-                {cognitiveQuestions.map((question) => (
-                  <li key={`${question.workId}:${question.id}`} data-testid={`travail-cognitive-question-${question.id}`}>
-                    {question.text}
-                    {question.importance === "DETERMINANT" ? " — déterminante" : ""}
-                  </li>
-                ))}
-              </ul>
-              {cognitiveQuestions.length === 0 ? (
-                <p className="fig-inspector-card-body">Aucune question cognitive ouverte.</p>
-              ) : null}
-              <div className="fig-inspector-rule" aria-hidden />
               <p className="fig-inspector-section">Points à clarifier</p>
               <ul className="list-disc pl-4" data-testid="travail-aside-clarifier">
                 {travailAsideOpenPoints(knowledge?.openPoints ?? [], 5).map((o) => {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 2110e47ee..027b6c6dc 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -408,6 +408,33 @@ export function categorizeProviderError(err: unknown): {
   return { category, interrupted, preContactLikely };
 }

+/** A retry refused for unknown usage must not erase the first transport failure. */
+export function preservePriorGenerationFailure(cat: {
+  category: string;
+  interrupted: boolean;
+  preContactLikely: boolean;
+}): {
+  category: string;
+  interrupted: boolean;
+  preContactLikely: boolean;
+} {
+  if (cat.category !== "cognitive_usage_unknown") return cat;
+  const prior = getFrontierAlsStore()?.lastGenerationFailure;
+  if (!prior) return cat;
+  if (prior.interrupted) {
+    return {
+      category: "PROVIDER_INTERRUPTED",
+      interrupted: true,
+      preContactLikely: false,
+    };
+  }
+  return {
+    category: "PROVIDER_ERROR",
+    interrupted: false,
+    preContactLikely: false,
+  };
+}
+
 export function isTechnicalSegmentBoundaryCategory(
   category: string,
   notes: string,
@@ -2132,7 +2159,7 @@ async function runLiveWithToolsInner(
         }
       }
     } catch (streamErr) {
-      const cat = categorizeProviderError(streamErr);
+      const cat = preservePriorGenerationFailure(categorizeProviderError(streamErr));
       streamingNotes = cat.category;
       if (
         structuredCapture &&
@@ -2607,7 +2634,7 @@ async function runAttachmentQualification(
     });
   } catch (error) {
     clearTimeout(wallTimer);
-    const cat = categorizeProviderError(error);
+    const cat = preservePriorGenerationFailure(categorizeProviderError(error));
     // run() has started. Exception text is not proof that nothing was sent.
     // Only a committed generation attempt is confirmed contact. A count call is not.
     const failedEmission = summarizeFailedEmissionUsage(getHttpAttemptsSnapshot());
@@ -3324,7 +3351,7 @@ export async function generateNoraReply(input: NoraGenerateInput): Promise<NoraG
       true,
     );
   } catch (e) {
-    const cat = categorizeProviderError(e);
+    const cat = preservePriorGenerationFailure(categorizeProviderError(e));
     return stampCkiDelivery({
       generationId,
       mode: "openai-agents-sdk-live",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
index 64d8c1ca0..18e841eab 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
@@ -276,6 +276,14 @@ type FrontierStore = {
   cognitiveGuard: CognitiveResourceGuard | null;
   /** Financial scope of the operation that owns this invocation. Not the branch id. */
   accountingScopeId: string | null;
+  /**
+   * Last generation transport outcome for this ALS turn.
+   * A later usage-unknown refusal must not erase an HTTP error or a timeout.
+   */
+  lastGenerationFailure: {
+    interrupted: boolean;
+    httpStatus: number | null;
+  } | null;
 };

 /**
@@ -553,6 +561,7 @@ function emptyStore(): FrontierStore {
     durableEmission: null,
     cognitiveGuard: null,
     accountingScopeId: null,
+    lastGenerationFailure: null,
   };
 }

@@ -1873,13 +1882,20 @@ function settleCognitiveEmission(
         output: number | null;
       }
     | "released"
-    | "uncertain",
+    | "uncertain"
+    | "http_error",
 ): void {
   const guard = store().cognitiveGuard;
   if (!guard) return;
   const hold = takeHold(guard, attemptId);
   if (!hold) return;
   if (measure === "released") return;
+  if (measure === "http_error") {
+    // The provider answered with an error. Consumption stays reserved as
+    // uncertain, but the SDK retry already authorized by maxRetries may proceed.
+    guard.uncertainTokens += hold.reservedInput + hold.reservedOutput;
+    return;
+  }
   if (measure === "uncertain") {
     // Contact may have consumed tokens. The reservation stays engaged.
     guard.uncertainTokens += hold.reservedInput + hold.reservedOutput;
@@ -2490,6 +2506,8 @@ export function commitProviderEmission(reservation: {
   measuredInputTokens?: number | null;
   measuredOutputTokens?: number | null;
   hostedSearchDelta?: number;
+  /** Provider HTTP error without a completed generation. */
+  httpError?: boolean;
 }): void {
   const s = store();
   const rec = s.attempts.get(reservation.attemptId);
@@ -2508,18 +2526,20 @@ export function commitProviderEmission(reservation: {
   // A token count is not a generation. Settling it would decrement another
   // slot or invent an unknown generation usage.
   if (rec.kind !== "http.input_tokens_count") {
-    settleCognitiveEmission(reservation.attemptId, {
-      input:
-        reservation.measuredInputTokens != null &&
-        Number.isFinite(reservation.measuredInputTokens)
-          ? reservation.measuredInputTokens
-          : null,
-      output:
-        reservation.measuredOutputTokens != null &&
-        Number.isFinite(reservation.measuredOutputTokens)
-          ? reservation.measuredOutputTokens
-          : null,
-    });
+    const inputKnown =
+      reservation.measuredInputTokens != null &&
+      Number.isFinite(reservation.measuredInputTokens);
+    const outputKnown =
+      reservation.measuredOutputTokens != null &&
+      Number.isFinite(reservation.measuredOutputTokens);
+    if (reservation.httpError === true && !inputKnown && !outputKnown) {
+      settleCognitiveEmission(reservation.attemptId, "http_error");
+    } else {
+      settleCognitiveEmission(reservation.attemptId, {
+        input: inputKnown ? reservation.measuredInputTokens ?? null : null,
+        output: outputKnown ? reservation.measuredOutputTokens ?? null : null,
+      });
+    }
   }
   const campaign = s.campaign;
   if (campaign && rec.campaignId === campaign.campaignId) {
@@ -2713,6 +2733,7 @@ function invocationChildStore(
     durableEmission: parent.durableEmission,
     cognitiveGuard: parent.cognitiveGuard,
     accountingScopeId: branch === "child" ? null : parent.accountingScopeId,
+    lastGenerationFailure: parent.lastGenerationFailure,
   };
 }

@@ -3444,6 +3465,9 @@ export function createFrontierAwareFetch(
           : hostedSearchDelta > 0
             ? hostedSearchDelta
             : 0;
+      alsStore.lastGenerationFailure = res.ok
+        ? null
+        : { interrupted: false, httpStatus: res.status };
       commitProviderEmission({
         attemptId: reservation.attemptId,
         reservedSlots: reservation.reservedSlots,
@@ -3452,6 +3476,7 @@ export function createFrontierAwareFetch(
         measuredInputTokens,
         measuredOutputTokens,
         hostedSearchDelta: envelopeHostedDelta,
+        httpError: !res.ok,
       });
       if (durable) {
         const { settleDurableEmissionHold } = await import("./cognitive-work");
@@ -3482,6 +3507,11 @@ export function createFrontierAwareFetch(
       }
       return res;
     } catch (e) {
+      const message = e instanceof Error ? `${e.name} ${e.message}` : String(e);
+      alsStore.lastGenerationFailure = {
+        interrupted: /abort|timeout|timed\s*out|AbortError/i.test(message),
+        httpStatus: null,
+      };
       markProviderEmissionUncertain({ attemptId: reservation.attemptId });
       if (durable) {
         const { settleDurableEmissionHold } = await import("./cognitive-work");
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-b-attachment-probe-failure.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-b-attachment-probe-failure.test.ts
new file mode 100644
index 000000000..954859ec9
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-b-attachment-probe-failure.test.ts
@@ -0,0 +1,164 @@
+/**
+ * Attachment-probe failures keep distinct meanings.
+ * Substituted transport. No billable call.
+ */
+import { createHash } from "node:crypto";
+import { afterAll, beforeAll, describe, expect, it } from "vitest";
+import { generateNoraReply } from "@/domains/conversation/nora-adapter";
+import {
+  ensureFrontierOpenAIClientInstalled,
+  __resetFrontierOpenAIClientInstallForTests,
+  __resetProviderEmissionFrontierForTests,
+} from "@/domains/conversation/provider-emission-frontier";
+
+const TEST_KEY = "sk-test-attach-probe-fail-aaaa";
+const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);
+
+function json(body: unknown, status = 200): Response {
+  return new Response(JSON.stringify(body), {
+    status,
+    headers: { "content-type": "application/json" },
+  });
+}
+
+function completed(text: string, usage: Record<string, number> | null): Record<string, unknown> {
+  return {
+    id: "resp_attach_probe",
+    object: "response",
+    status: "completed",
+    model: "gpt-6-luna",
+    output_text: text,
+    output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text }] }],
+    ...(usage ? { usage } : {}),
+  };
+}
+
+describe("attachment probe failure distinctions", () => {
+  const prev = { ...process.env };
+  let mode: "ok" | "http500" | "http500-then-ok" | "schema" | "nousage" | "timeout" = "ok";
+  let responses = 0;
+
+  beforeAll(async () => {
+    Object.assign(process.env, {
+      STUDIO_LANE: "DEV",
+      OPENAI_API_KEY: TEST_KEY,
+      SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
+      SFIA_COG_PROFILE_TYPE: "OPERATIONAL_PROVISIONAL",
+      SFIA_COG_PROVISIONAL_POLICY: "v0.2",
+      SFIA_COGNITIVE_ADMISSION_MODE: "operational",
+      SFIA_WEB_SEARCH_ENABLED: "0",
+      SFIA_WEB_SEARCH_LIVE: "0",
+    });
+    delete process.env.STUDIO_E2E;
+    delete process.env.STUDIO_FORCE_NORA_FIXTURE;
+    delete process.env.STUDIO_NORA_SIMULATED_PROVIDER;
+    const transport = (async (input: RequestInfo | URL) => {
+      const url = String(input);
+      if (url.includes("/input_tokens")) {
+        return json({ object: "response.input_tokens", input_tokens: 24 });
+      }
+      responses += 1;
+      if (mode === "http500" || (mode === "http500-then-ok" && responses === 1)) {
+        return json({ error: { message: "upstream failed", type: "server_error" } }, 500);
+      }
+      if (mode === "timeout") {
+        const error = new Error("Request timed out.");
+        error.name = "APIConnectionTimeoutError";
+        throw error;
+      }
+      if (mode === "schema") {
+        return json(
+          completed(JSON.stringify({ cognitiveWorkRelation: "INDEPENDENT" }), {
+            input_tokens: 24,
+            output_tokens: 8,
+          }),
+        );
+      }
+      if (mode === "nousage") {
+        return json(completed(JSON.stringify({ relation: "INDEPENDENT" }), null));
+      }
+      return json(
+        completed(JSON.stringify({ relation: "INDEPENDENT" }), {
+          input_tokens: 24,
+          output_tokens: 8,
+        }),
+      );
+    }) as typeof fetch;
+    await ensureFrontierOpenAIClientInstalled({
+      forceReinstall: true,
+      fetch: transport,
+      maxRetries: 2,
+    });
+  });
+
+  afterAll(() => {
+    Object.assign(process.env, prev);
+    __resetProviderEmissionFrontierForTests();
+    __resetFrontierOpenAIClientInstallForTests();
+  });
+
+  async function probe() {
+    responses = 0;
+    return generateNoraReply({
+      userText: "Quels sont les trois sujets à sécuriser ?",
+      contextSnippets: [
+        "Travaux cognitifs candidats:\n- cgw_one status=OPEN obj=Travail ouvert",
+        "attachment=PENDING_SEMANTIC",
+      ],
+      attachmentQualificationOnly: true,
+      workResources: { inputTokens: 0, outputTokens: 0, segmentCalls: 0 },
+    });
+  }
+
+  it("accepts a usable independent relation", async () => {
+    mode = "ok";
+    const reply = await probe();
+    expect(reply.status).toBe("COMPLETE");
+    expect(reply.qualification?.cognitiveWorkRelation).toBe("INDEPENDENT");
+    expect(reply.attempts[0]?.notes).toBe("attachment_relation_only");
+  });
+
+  it("keeps a schema miss distinct from a usage-unknown refusal", async () => {
+    mode = "schema";
+    const reply = await probe();
+    expect(reply.status).not.toBe("COMPLETE");
+    expect(reply.attempts[0]?.notes ?? "").toMatch(
+      /PROVIDER_SCHEMA_OR_OUTPUT|attachment_relation_unusable/,
+    );
+    expect(reply.attempts[0]?.notes ?? "").not.toMatch(/cognitive_usage_unknown/);
+  });
+
+  it("retries a transient HTTP error and then qualifies the relation", async () => {
+    mode = "http500-then-ok";
+    const reply = await probe();
+    expect(responses).toBeGreaterThanOrEqual(2);
+    expect(reply.status).toBe("COMPLETE");
+    expect(reply.qualification?.cognitiveWorkRelation).toBe("INDEPENDENT");
+    expect(reply.attempts[0]?.notes).toBe("attachment_relation_only");
+  }, 20_000);
+
+  it("keeps a persistent HTTP error distinct from a usage-unknown refusal", async () => {
+    mode = "http500";
+    const reply = await probe();
+    expect(reply.status).not.toBe("COMPLETE");
+    expect(reply.attempts[0]?.notes ?? "").not.toMatch(/cognitive_usage_unknown/);
+    expect(reply.attempts[0]?.providerContacted).toBe("YES");
+    expect(responses).toBeGreaterThanOrEqual(2);
+  }, 20_000);
+
+  it("does not fail a usable relation solely because usage is absent", async () => {
+    mode = "nousage";
+    const reply = await probe();
+    expect(reply.status).toBe("COMPLETE");
+    expect(reply.qualification?.cognitiveWorkRelation).toBe("INDEPENDENT");
+  });
+
+  it("keeps a timeout distinct from a usage-unknown refusal", async () => {
+    mode = "timeout";
+    const reply = await probe();
+    expect(reply.status).not.toBe("COMPLETE");
+    expect(reply.attempts[0]?.notes ?? "").not.toMatch(/cognitive_usage_unknown/);
+    expect(reply.attempts[0]?.notes ?? "").toMatch(/PROVIDER_INTERRUPTED|PROVIDER_ERROR/);
+    expect(reply.attempts[0]?.providerContacted).toBe("UNCERTAIN");
+  }, 20_000);
+});
```

## Diff documentaire

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md
index 9b4132a55..382c78e56 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md
@@ -1,3 +1,7 @@
+# Note factuelle — 24/12/2026 — erreur HTTP de sonde et relance déjà autorisée
+
+Une génération Responses en erreur HTTP, sans usage mesuré, ne transforme plus la sonde de rattachement en `cognitive_usage_unknown` avant la relance SDK déjà prévue par `maxRetries`. Les plafonds, délais et ressources ne changent pas. Un timeout reste une interruption distincte.
+
 # Note factuelle — 08/12/2026 — une enveloppe pour les deux Runners

 Nora et le spécialiste partagent les 300 000 caractères, les 100 lectures Git et les 50 lectures internes. L'enfant n'a pas le web et ne dépense pas la réserve de restitution. Les plafonds ne changent pas.
diff --git a/projects/sfia-studio-next/architecture-technique/nora/convergence-openai-studio/conception-conduite-cognitive-et-delegation.md b/projects/sfia-studio-next/architecture-technique/nora/convergence-openai-studio/conception-conduite-cognitive-et-delegation.md
index db1d8269b..ef3aef9e7 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/convergence-openai-studio/conception-conduite-cognitive-et-delegation.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/convergence-openai-studio/conception-conduite-cognitive-et-delegation.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Conception de la conduite cognitive et de la délégation

-## État courant — 24/12/2026 — contexte propriétaire et restitution documentaire
+## État courant — 24/12/2026 — sonde de rattachement et panneau Travail
+
+Une réponse HTTP d’erreur de génération, sans usage mesuré, ne marque plus la consommation comme inconnue au point de bloquer la relance SDK déjà autorisée. La réservation incertaine reste engagée. Un timeout ou une interruption conserve une signification distincte de `cognitive_usage_unknown`. Le panneau Travail n’affiche plus « Questions du travail en cours » ; les questions cognitives internes restent persistées. Candidat de réception B, non réceptionné.
+
+## État précédent — 24/12/2026 — contexte propriétaire et restitution documentaire

 Le contexte transmis à Nora porte l’identité propriétaire du projet créé, ou l’absence de projet et le nom de travail de la préparation. Les identités des révisions documentaires AVAILABLE, y compris les plus anciennes, figurent dans l’index documentaire et dans `search_project_resources`. Une consultation n’émet `documentProposal` que si une production est demandée. Candidat de finalisation B, non réceptionné.

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index affb65333..2b297ff43 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 24/12/2026 — Livraison RECETTE du macro-lot B
+## ÉTAT COURANT — 24/12/2026 — Livraison RECETTE du candidat de réception B
+
+delivery_id ML5-B-FINAL-ACCEPTANCE-RECETTE-20261224. Date 24/12/2026. Macro-lot B. Base `main@51430bafe96396b793c6362a57f058098d5809cf`. SHA de construction `6e019a53d0b932338e2b0a30af3649ab6a6458c5`. Arbre web `32dbca97231c2b87a213d93ae5ad38b578599f6b`. DEV :3100 build `Suu_RreBKIgIGJta0f0d0`. RECETTE :3200 build `0ViqPa3tojKxc3S6Un-ND`, worktree `sfia-wt-recette-6e019a53d`. Schéma 033. CI locale :5436 PASS 37/37. Sauvegarde `recette-pre-ml5-b-acceptance-20261224T112323Z.dump`. Compteurs 35 / 1251 / 132 / 6 / 619 / 130 inchangés au cutover. Manifeste `exploitation/manifestes/ml5-b-final-acceptance-recette-manifest-20261224.md`. S4 corrigé au premier maillon démontré. ATLAS-005 : EXIT CRITERIA SATISFIED — MORRIS ACCEPTANCE REQUIRED. Décision attendue : réception Morris. Statut : livré, non réceptionné. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 24/12/2026 — Livraison RECETTE du macro-lot B

 delivery_id ML5-B-FINALIZATION-RECETTE-20261224. Date 24/12/2026. Macro-lot B. Base `main@51430bafe96396b793c6362a57f058098d5809cf`. HEAD / SHA de construction `f5bad9aceef22a16af841a0abbe5e08db0cfe3e4`. Arbre web `dbe1672aada057e42f14708aab5bbd560c6d8a66`. DEV :3100 build `_4tgF4Z9ImQUzQq458kRd`. RECETTE :3200 build `hgee7tsvleRsl_yKL1S81`, worktree `sfia-wt-recette-f5bad9ace`. Schéma 033. CI locale :5436 PASS 37/37. Sauvegarde `recette-pre-ml5-b-20261224T094304Z.dump`. Compteurs 35 / 1241 / 132 / 6 inchangés. Manifeste `exploitation/manifestes/ml5-b-finalization-recette-manifest-20261224.md`. Réserves : ATLAS-005, ATLAS-018, modèle appliqué UNVERIFIED, Playwright ATLAS-007. Décision attendue : réception Morris. Statut : livré, non réceptionné. NO RELEASE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/exploitation/manifestes/ml5-b-final-acceptance-recette-manifest-20261224.md b/projects/sfia-studio-next/exploitation/manifestes/ml5-b-final-acceptance-recette-manifest-20261224.md
new file mode 100644
index 000000000..c7a59046b
--- /dev/null
+++ b/projects/sfia-studio-next/exploitation/manifestes/ml5-b-final-acceptance-recette-manifest-20261224.md
@@ -0,0 +1,70 @@
+# Manifeste ENV-01 — ML5 B réception fonctionnelle — RECETTE — 2026-12-24
+
+`delivery_id`: ML5-B-FINAL-ACCEPTANCE-RECETTE-20261224
+
+| Champ | DEV | RECETTE |
+| --- | --- | --- |
+| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
+| lane | DEV | RECETTE |
+| `source_branch` | `fix/next-ml5-consolidation-b` | idem |
+| SHA de construction | `6e019a53d0b932338e2b0a30af3649ab6a6458c5` | idem |
+| `web_tree` de construction | `32dbca97231c2b87a213d93ae5ad38b578599f6b` | idem |
+| `build_id` observé à cette construction | `Suu_RreBKIgIGJta0f0d0` | `0ViqPa3tojKxc3S6Un-ND` |
+| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-b` | `/Users/morris/Projects/sfia-wt-recette-6e019a53d` |
+| Base | `sfia_next_dev` :5433 | `sfia_next_recette_ml4` :5434 |
+| Schéma | 033 | 033 |
+| Version | `0.0.0-dev` | `0.0.0-dev` |
+
+`source_repository`: `mcleland147/sfia-workspace`
+`base_main_sha`: `51430bafe96396b793c6362a57f058098d5809cf`
+NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+Le SHA documentaire qui contient ce manifeste peut être servi ensuite. L'arbre web doit rester `32dbca97231c2b87a213d93ae5ad38b578599f6b`. Le Review Handoff constate le SHA et le `build_id` réellement servis.
+
+## Rollback RECETTE
+
+| Objet | Valeur |
+| --- | --- |
+| SHA précédent | `f5bad9aceef22a16af841a0abbe5e08db0cfe3e4` |
+| BUILD précédent | `hgee7tsvleRsl_yKL1S81` |
+| Worktree précédent | `/Users/morris/Projects/sfia-wt-recette-f5bad9ace` |
+| Sauvegarde PG | `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-b-acceptance-20261224T112323Z.dump` |
+| SHA-256 dump | `4221c41eaba0584419c9c722429d9dde29e2bc2d3921af441e85e1f421af7ef7` |
+| Script start sauvegardé | `/Users/morris/Projects/sfia-recette-backups/start-recette-ml5.sh.pre-6e019a53d-20261224T112323Z` |
+| Plist sauvegardé | `/Users/morris/Projects/sfia-recette-backups/com.sfia.studio.next.recette.ml4d-ux004.plist.20261224T112323Z.pre-ml5-b-acceptance.bak` |
+
+Un rollback de code ne justifie pas une restauration destructive des données.
+
+## Compteurs RECETTE
+
+Relevé juste avant et juste après le cutover, après les tests Morris.
+
+| Entité | Avant | Après |
+| --- | ---: | ---: |
+| projects | 35 | 35 |
+| messages | 1251 | 1251 |
+| documents | 132 | 132 |
+| document_publication_refs | 6 | 6 |
+| conversation_turn_commands | 619 | 619 |
+| cognitive_works | 130 | 130 |
+
+Aucune migration. Aucune mutation métier. Aucun appel Nora LIVE déclenché par Cursor en RECETTE. Les tests LIVE de réception appartiennent à Morris.
+
+## Contrôles
+
+- `/login` RECETTE HTTP 200, build fichier `0ViqPa3tojKxc3S6Un-ND`, commentaire HTML `0ViqPa3tojKxc3S6Un_ND`, SHA `6e019a53d0b932338e2b0a30af3649ab6a6458c5`.
+- `cursor=LIVE github=REAL lane=RECETTE`. Aucune configuration SCRIPTED silencieuse observée.
+- DEV :3100, build `Suu_RreBKIgIGJta0f0d0`, SHA `6e019a53d0b932338e2b0a30af3649ab6a6458c5`.
+- CI locale :5436 PASS, 37/37, schéma 033.
+- Dump listé par `pg_restore -l` : 415 entrées, base `sfia_next_recette_ml4`.
+
+## Réserves
+
+- ATLAS-005 : EXIT CRITERIA SATISFIED — MORRIS ACCEPTANCE REQUIRED. Non clôturée administrativement.
+- ATLAS-018 non rejouée.
+- ATLAS-011 non réconciliée.
+- Inventaire Atlas historique 2/3.
+- Modèle appliqué UNVERIFIED, sujet C.
+- Playwright ATLAS-007 non vert, échec historique conservé.
+- Payload fournisseur historique de S4 non conservé : le code HTTP exact n'est pas établi.
+- Réception LIVE Morris en attente.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 4063c4bf2..eb93450a7 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Living Roadmap

-## Checkpoint courant — 24/12/2026 — candidat B livré en RECETTE
+## Checkpoint courant — 24/12/2026 — réception fonctionnelle B, candidat correctif
+
+**MACRO-LOT B — CONSOLIDATED CANDIDATE PUBLISHED AND DEPLOYED / NOT ACCEPTED.** GO Morris du 24/12/2026. SHA de construction `6e019a53d0b932338e2b0a30af3649ab6a6458c5`, arbre web `32dbca97231c2b87a213d93ae5ad38b578599f6b`. DEV :3100 build `Suu_RreBKIgIGJta0f0d0`. RECETTE :3200 build `0ViqPa3tojKxc3S6Un-ND`. Manifeste `exploitation/manifestes/ml5-b-final-acceptance-recette-manifest-20261224.md`. La réception Morris S1–S3 est PASS. S4 a échoué une première fois sur `tcmd_ca78b3d6` : la sonde de rattachement a reçu une génération dont l’usage n’était pas mesuré, puis la relance SDK a été refusée comme `cognitive_usage_unknown`. Le statut HTTP exact n’est pas conservé. Correctif : une erreur HTTP sans usage ne bloque plus la relance déjà autorisée, et un timeout reste distinct. L’encadré « Questions du travail en cours » est retiré du panneau ; les questions internes restent persistées. ATLAS-005 : rejeu Morris S2 favorable, EXIT CRITERIA SATISFIED — MORRIS ACCEPTANCE REQUIRED ; cause du 16/12 non établie. Réception Morris non prononcée. Macro-lot C non ouvert. N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+
+## Checkpoint précédent — 24/12/2026 — candidat B livré en RECETTE

 **MACRO-LOT B — FINAL CANDIDATE PUBLISHED AND DEPLOYED / NOT ACCEPTED.** GO Morris du 24/12/2026. SHA de construction `f5bad9aceef22a16af841a0abbe5e08db0cfe3e4`, arbre web `dbe1672aada057e42f14708aab5bbd560c6d8a66`. DEV :3100 build `_4tgF4Z9ImQUzQq458kRd`. RECETTE :3200 build `hgee7tsvleRsl_yKL1S81`. Manifeste `exploitation/manifestes/ml5-b-finalization-recette-manifest-20261224.md`. Le nom du projet créé est transmis à Nora. Les questions déterminantes restent visibles. LIVE DEV a restitué le nom du projet, comparé deux révisions sans écriture, et déclaré une lecture partielle puis sa continuation. Le modèle appliqué reste UNVERIFIED, sujet C. ATLAS-005 historique non clôturée. Réception Morris non prononcée. Macro-lot C non ouvert. N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
index 8fb60c044..b27090416 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
@@ -1,6 +1,10 @@
 # Atlas — Campagne de qualification intégrée finale

-## Checkpoint courant — 24/12/2026 — macro-lot B, finalisation DEV
+## Checkpoint courant — 24/12/2026 — macro-lot B, réception Morris et ATLAS-005
+
+**MACRO-LOT B — CONSOLIDATED CANDIDATE / NOT ACCEPTED.** Réception Morris S2 RECETTE `tcmd_9144d7fe` : lectures COMPLETE de `drev_bf950523` (16 030 caractères) et `drev_7dbb41b3` (19 737 caractères), comparaison restituée, aucune révision créée. Verdict ATLAS-005 : EXIT CRITERIA SATISFIED — MORRIS ACCEPTANCE REQUIRED. La cause de l’écart du 16/12 n’est pas établie par ce rejeu. Le payload fournisseur historique n’est pas conservé : la preuve maximale est le retour outil Studio. ATLAS-018 non rejouée. S4 `tcmd_ca78b3d6` n’est pas assimilé à ATLAS-007 ni ATLAS-018.
+
+## Checkpoint précédent — 24/12/2026 — macro-lot B, finalisation DEV

 **MACRO-LOT B — FINALIZATION CANDIDATE / NOT ACCEPTED.** ATLAS-005 reste une réserve historique RECETTE, non clôturée. Sur DEV isolé, `tcmd_ce1fd911` a comparé les révisions conservées 1 et 2 d’un document StockTrack de qualification, a restitué RM-02 et REC-03, et n’a créé aucune révision. Une lecture de 75 616 caractères a d’abord été déclarée partielle, puis complétée par continuation. `documentProposal` n’est pas réapparu sur ces consultations. ATLAS-018 non rejouée. RECETTE sert désormais le candidat B `f5bad9ace` ; ATLAS-005 historique n’est pas clôturée.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index af44c60c1..54fd54212 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

-## ÉTAT COURANT — 24/12/2026 — finalisation DEV du macro-lot B
+## ÉTAT COURANT — 24/12/2026 — réception fonctionnelle du macro-lot B
+
+**MACRO-LOT B — CONSOLIDATED CANDIDATE / NOT ACCEPTED.** SHA de construction `6e019a53d0b932338e2b0a30af3649ab6a6458c5`. Réception Morris RECETTE : S1 PASS 35 s, S2 PASS 49 s, S3 PASS 52 s. S4 premier passage FAIL `tcmd_ca78b3d6` : sonde de rattachement, contact fournisseur confirmé, usage non mesuré, notes `cognitive_usage_unknown`, durée de sonde 63,7 s. Reprise indépendante `tcmd_e6aa090b` PASS. Cause produit partiellement établie : une génération HTTP en erreur était soldée sans usage et bloquait la relance SDK. Le code HTTP historique n’est pas conservé. Correctif déterministe reproduit. LIVE DEV isolé `tcmd_5b9754bb` : rattachement automatique CONTINUE sur un projet à plusieurs travaux, 17 s, Luna medium demandé. S2 DEV `tcmd_6a2bf48a` : lectures V1/V2 COMPLETE, aucune révision créée. ATLAS-005 : EXIT CRITERIA SATISFIED — MORRIS ACCEPTANCE REQUIRED. CI locale :5436 PASS, 37/37, schéma 033. Réserves : ATLAS-018, ATLAS-011, inventaire 2/3, Playwright ATLAS-007, modèle appliqué UNVERIFIED, payload fournisseur historique non conservé. N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 24/12/2026 — finalisation DEV du macro-lot B

 **MACRO-LOT B — FINAL CANDIDATE DEPLOYED TO RECETTE / NOT ACCEPTED.** SHA `f5bad9aceef22a16af841a0abbe5e08db0cfe3e4`. RECETTE build `hgee7tsvleRsl_yKL1S81`. Le nom de projet manquant en S1 venait d’une omission de transmission : le nom propriétaire n’était pas dans le contexte Nora. Après correction, LIVE DEV `tcmd_80dbaf3e` a restitué « Atelier Boréal ML5B ». Une préparation sans projet a été reconnue comme telle. Un Pilote distinct n’accède pas au projet. S3 `tcmd_ce1fd911` a comparé les révisions 1 et 2 sans `documentProposal` ni nouvelle révision. Lecture partielle `tcmd_ad1c6100` puis continuation `tcmd_b8490de6`. CI locale :5436 PASS, 37/37, schéma 033. Réserves : ATLAS-018 non rejouée ; modèle appliqué UNVERIFIED, hors C ; ATLAS-005 historique RECETTE non clôturée ; tour `tcmd_28d7af57` au statut UNKNOWN malgré une réponse honnête sur l’absence de dépôt. N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

```
