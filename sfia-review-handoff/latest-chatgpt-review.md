# Review Pack — SFIA Studio Next — WEB SEARCH RELIABILITY

Date et heure : 2026-12-02 20:22 Europe/Paris
Cycle : 8 — Delivery / implémentation
Profil : Standard
Typologie : RUN / EVOL
Jalon : R5 IN PROGRESS
Macro-lot : ML5 Livraison 1
Review Pack : FULL
Review Handoff : required / publish-in-cycle
Version : NO RELEASE — 0.0.0-dev
Pack : mono-cycle. Le fichier hérité du cycle Luna-first a été écrasé intégralement avant ce rapport.

## Objectif

Fiabiliser le parcours de recherche WEB publique lorsque Nora a déjà découvert des pages et qu'une erreur fournisseur laisse l'objectif de qualification vide. Ne pas inventer une qualification métier. Ne pas changer Luna-first, le worker, ni l'allocation.

## Local Git Truth

- pwd : /Users/morris/Projects/sfia-wt-next-dictation-20261202
- toplevel : le même dépôt
- remote : origin https://github.com/mcleland147/sfia-workspace.git
- branche : fix/next-public-web-search
- main : 6042d4ff1ca8ac42f0f66f1486b0520f952fa548
- HEAD avant : f141547a49a1ba62d818751edf07d8da611fb82a
- HEAD après : 4cbfaef855ee1c1c00043896d5ca3b126c7ca710
- parent : f141547a49a1ba62d818751edf07d8da611fb82a
- arbre : 997aa20d0cd8cc8152d18776ec9f4b270b7a54ee
- arbre web : 433ecdeb7e7290f8b12eca9e075cd1a6384fe99f
- origin/fix/next-public-web-search : 4cbfaef855ee1c1c00043896d5ca3b126c7ca710 (ls-remote)
- avance sur main : 22 commits, ancêtre confirmé, 0 retard
- handoff parent : 10c6a93477cdbab9bd44ac33e4551e74ad7e6064
- blob parent : 55db93ec5e64b67900132c484eeb169e55be66a5
- worktrees étrangers : non touchés
- opération destructive : aucune

## Git Review Index

- base branch : main 6042d4ff1ca8ac42f0f66f1486b0520f952fa548
- HEAD avant : f141547a49a1ba62d818751edf07d8da611fb82a
- HEAD après : 4cbfaef855ee1c1c00043896d5ca3b126c7ca710
- fichiers modifiés : 7
- fichiers créés : aucun
- commits créés : 4cbfaef855ee1c1c00043896d5ca3b126c7ca710
- tests / validations : vitest 16, lint 0, tsc filtré, next build 0, git diff --check
- diff stat : 7 files changed, 90 insertions(+), 9 deletions(-)
- diff name-status : sept fichiers M, listés plus bas
- décisions Morris requises : réception utilisateur USB-C uniquement
- review pack : full
- Fake/Real applicable : oui
- niveau de preuve déclaré : DETERMINISTIC PROVEN. LIVE NOT YET RECEIVED.
- realism gaps : la lecture LIVE n'est pas rejouée dans ce cycle
- réserves : message fournisseur exact non stocké ; efficience LIVE non déclarée

## Sources consultées

- governance/SEF.md, roadmap.md, product-naming-conventions.md, environnements-recette-et-promotions.md, product-versioning.md : périmètre, ENV-01, NO RELEASE. Roadmap non réécrite.
- decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md : la qualification avant effet reste exigée. Non modifiée.
- cadrage/vision-cible/README.md : rôle de Nora. Non modifié.
- conception et architecture allocation-cognitive-recherche-web-et-finops.md : sections WEB et ressource initiale. Paragraphes concernés mis à jour.
- conducteur-cognitif-et-production-nora.md : le conducteur existant est le lieu du correctif. Non modifié.
- contrat-acceptation-cognition-et-realisation-gouvernee.md : effet gouverné inchangé.
- dossier-preparation-qualification-integree.md : incident ajouté.
- construction/delivery-history.md : livraison ajoutée.
- nora-adapter.ts lignes 1829–1859 et categorizeProviderError : message d'échec et catégorie. Non modifié.
- semantic-qualification.ts unavailableQualification : goal vide. Non modifié.
- run-nora-cognitive-turn.ts continueToOpenDiscoveredWeb : corrigé.
- public-web-search-frontier.ts : worker maxTurns 2, searchContextSize low. Non modifié.
- Journal de boot du runtime f141547a, ligne d3.nora.provider_attempt du tour USB-C.

## Diagnostic du tour USB-C

OBSERVÉ dans sfia_next_dev. Projet Prototype situations fictives, proj_46b9a462-8b62-4f13-820b-2118791f07a0. Ce n'est pas Chantiers360.

- conversation conv_ede8d0f3-705d-4708-8fea-5c430832b285
- message utilisateur msg_2cb4b292, ordinal 10, 2026-12-02T19:01:48.165Z
- demande : obligation USB-C pour smartphones et ordinateurs portables dans l'Union européenne, autres équipements, exceptions, sources officielles
- réponse msg_f7a6fa58, ordinal 11, statut UNKNOWN, 19:02:01.769Z
- texte : « J'ai avancé sur ce travail, mais je n'ai pas pu livrer une restitution complète et fiable sur ce tour. »
- tour tcmd_7683f0e3-554e-4632-8583-be9cb2cf522c, opération op_d314cb11-e563-4c9e-821b-44cd34383762
- durée environ 13,6 s
- une génération Nora gen_3a13c8fa-751a-4560-910b-9ac1d7c41f34, gpt-6-luna, effort medium, error_category PROVIDER_ERROR, input 24834, output 490, reasoning 68, estimation 0,0017419100 USD, couverture PARTIAL
- un appel SDK att_e32917a22ba8a133, deux tentatives HTTP, un tool call observé
- une recherche isolée réussie web-gen-7a0b3fcb-21a8-48e2-9aea-5c50f316a724, gpt-6.1-terra, 9715 ms, input 12884, output 445, reasoning 68, 0,015109 USD
- activité : six WEB DISCOVERED LIMITED, dont single-market-economy.ec.europa.eu et EUR-Lex 32022L2380, 52024XC02997, 52026DC0329. Notes de récolte, pas d'extrait JSON parsé. Aucune ouverture public_web_open_page. Aucun checkpoint. cognitiveWork null.
- journal de boot : error_name ProviderEmissionRefusedError, error_name_stable ProviderEmissionRefusedError, provider_contacted YES, http_status null, error_code null, cause_depth 2, tool_calls_observed 1, msg_fingerprint 8ec9a0b7fe5cde1f

Le texte brut de l'exception n'est pas persisté. L'empreinte ne correspond à aucun message statique de refus de la frontière (ALS, campagne absente, entrée non bornée, modèle ou effort inconnu). Le code de raison dynamique reste NON OBSERVÉ. Aucune campagne WEB n'était armée sur ce processus.

## Findings ChatGPT

- A CONFIRMÉ. Le message utilisateur est celui du traitement d'exception de nora-adapter.ts. La catégorie stockée est PROVIDER_ERROR, le seau par défaut. Ce n'est pas un timeout, un max_turns, un schéma, un 429 ou une configuration pré-contact. La classe observée est ProviderEmissionRefusedError.
- B CONFIRMÉ. unavailableQualification retourne status UNAVAILABLE et goal vide. Ce retour n'a pas été modifié.
- C CONFIRMÉ comme porte causale de l'arrêt après découverte. Le statut UNKNOWN, l'objectif vide et des URL DISCOVERED faisaient retourner false à continueToOpenDiscoveredWeb. Le correctif 73b47b21 exigeait un objectif déjà renseigné. La preuve avant correctif : le test de ce chemin s'arrêtait à 1 génération au lieu de 2.
- D INFIRMÉ comme cause de l'arrêt. La recherche isolée a réussi en 9,7 s avec maxTurns 2 et contexte low. maxTurns n'a pas été réaugmenté. Les extraits sont des notes de récolte : les URL étaient quand même attestées.

L'échec n'est pas attribué à Luna. Le changement de modèle initial et le worker raccourci sont simultanés, mais la recherche a abouti. L'arrêt vient de l'exception, puis de la porte sur l'objectif vide.

## KEEP / SIMPLIFY / REMOVE

- KEEP l'honnêteté de l'exception. Une erreur fournisseur, une restriction ou une limite reste rapportée. Pas de faux COMPLETE.
- KEEP goal vide dans unavailableQualification. Aucun objectif métier inventé.
- KEEP la continuation unique. Un échec, une clarification, une attente explicite, un COMPLETE, une lecture déjà faite ou une découverte déjà connue arrêtent.
- KEEP le worker query-only, le refus de Luna pour l'outil hébergé, maxTurns 2, la qualification avant effet, Luna-first.
- SIMPLIFY la porte sur goal. La demande du Pilote suffit pour une lecture unique des pages attestées. La qualification indisponible ne devient pas valide et ne porte aucune intention d'effet.
- REMOVE aucun mécanisme structurel. Pas de nouveau moteur, routeur, catalogue, quota, HumanDecision ni relance générique.

Question centrale : une demande informationnelle n'a pas besoin d'une qualification métier opposable pour lire une page publique déjà attestée et répondre. La compréhension de Nora et la qualification avant un effet gouverné restent. L'échec d'une qualification non nécessaire à un effet ne bloque plus cette lecture.

## Correction

Fichier propriétaire : projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts

continueToOpenDiscoveredWeb calcule désormais :

    const objective = qualification?.goal?.trim() || input.requestText?.trim() || "";
    if (!objective) return false;

Les deux appels passent requestText: input.userText. Le premier est le probe sans workId, réservé au statut UNKNOWN. Le second est le segment du conducteur. La qualification indisponible n'est pas rattachée à un travail. effectIntents de cette qualification reste vide.

Section modifiée, fonction complète après correctif :

```
export function continueToOpenDiscoveredWeb(input: {
  priorSources: Array<{ kind: string; coverage: string }>;
  requestText?: string | null;
  reply: {
    status: string;
    qualification?: {
      status?: string;
      goal?: string;
      workDisposition?: string;
    } | null;
    observedToolSources?: Array<{ kind: string; coverage: string }> | null;
  };
}): boolean {
  const qualification = input.reply.qualification;
  const objective = qualification?.goal?.trim() || input.requestText?.trim() || "";
  if (!objective) return false;
  if (input.reply.status === "FAILED") return false;
  if (
    qualification?.status === "NEEDS_CLARIFICATION" ||
    qualification?.workDisposition === "AWAIT_PILOT" ||
    qualification?.workDisposition === "COMPLETE"
  ) {
    return false;
  }
  const observed = input.reply.observedToolSources ?? [];
  const read = (source: { kind: string; coverage: string }) =>
    source.kind === "WEB" &&
    (source.coverage === "CONSULTED" ||
      source.coverage === "PARTIAL" ||
      source.coverage === "VERIFIED");
  if (observed.some(read)) return false;
  if (!observed.some((source) => source.kind === "WEB" && source.coverage === "DISCOVERED")) {
    return false;
  }
  return !input.priorSources.some(
    (source) =>
      source.kind === "WEB" &&
      (source.coverage === "DISCOVERED" ||
        source.coverage === "CONSULTED" ||
        source.coverage === "PARTIAL" ||
        source.coverage === "VERIFIED"),
  );
}
```

Appel du probe :

```
const recoverUnreadWeb =
  probeReply.status === "UNKNOWN" &&
  continueToOpenDiscoveredWeb({
    priorSources: [],
    requestText: input.userText,
    reply: probeReply,
  });
```

Appel du segment :

```
const openDiscoveredWeb = continueToOpenDiscoveredWeb({
  priorSources: work.state.sources,
  requestText: input.userText,
  reply,
});
```

nora-adapter.ts, semantic-qualification.ts, public-web-search-frontier.ts et cognitive-conductor.ts ne sont pas modifiés. La politique d'allocation n'est pas modifiée.

## Tests

Nouveau test dans tests/unit/ml5-web-initial-qualification-continuity.test.ts. Avant le correctif : expected 2 generates, received 1. Après : 6 tests du fichier passent. Le test appelle runNoraCognitiveTurn sans workId. La première génération retourne UNKNOWN, qualification UNAVAILABLE, goal vide, clarification PROVIDER_ERROR, une URL WEB DISCOVERED. La seconde reçoit cette URL, appelle public_web_open_page, obtient AVAILABLE et l'extrait FAKE, puis COMPLETE. La qualification indisponible n'a aucune intention d'effet.

```
it("reads attested pages after a provider error left the qualification goal empty", async () => {
  const calls: NoraGenerateInput[] = [];
  const crashed = discoveredReply();
  crashed.qualification = {
    ...crashed.qualification,
    goal: "",
    clarifications: ["PROVIDER_ERROR"],
    intents: [],
  };
  const result = await run(async (input) => {
    calls.push(input);
    if (calls.length === 1) return crashed;
    expect(input.attestedPublicWebUrls).toContain(DISCOVERED_URL);
    const { buildPublicWebFrontierTools } = await import(
      "@/domains/conversation/public-web-search-frontier"
    );
    const tools = await buildPublicWebFrontierTools({
      budget: { remainingCalls: 2, remainingChars: 4000 },
      attestedDiscoveredUrls: input.attestedPublicWebUrls,
    });
    const open = tools.find((tool) => tool.name === "public_web_open_page");
    const opened = await (
      open as unknown as {
        invoke: (
          context: unknown,
          raw: string,
        ) => Promise<{ status: string; excerpt?: string }>;
      }
    ).invoke(undefined, JSON.stringify({ url: DISCOVERED_URL }));
    expect(opened.status).toBe("AVAILABLE");
    return {
      ...discoveredReply(),
      status: "COMPLETE",
      content: `La directive s'applique depuis le 28 décembre 2024. ${opened.excerpt}`,
      qualification: {
        ...discoveredReply().qualification,
        status: "QUALIFIED",
        goal: "Obligation USB-C",
        workDisposition: "COMPLETE",
        investigationSufficiency: "SUFFICIENT",
        intents: [],
      },
    } as unknown as NoraGenerateResult;
  });
  expect(calls).toHaveLength(2);
  expect(result.conductor?.segmentsRun).toBe(2);
  expect(result.status).toBe("COMPLETE");
  expect(result.content).toMatch(/FAKE excerpt, not a LIVE fetch/);
  expect(result.qualification?.status).toBe("QUALIFIED");
  expect(effectIntents(crashed.qualification!)).toHaveLength(0);
});
```

tests/unit/ml5-cognitive-envelope-and-continuity.test.ts : sans requestText, l'objectif vide reste false. Avec la demande « Depuis quand le port USB-C est-il obligatoire ? », le même reply retourne true.

Les tests d'échec FAILED, de non-boucle et de qualification valide initiale du même fichier restent verts.

## Documents modifiés

conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md, paragraphe de la ressource initiale :

Morris a validé Luna medium comme ressource initiale de travail et de qualification pour la suite Next. L'allocation adaptative sera observée plus tard. Ce n'est pas une promotion RECETTE ou STABLE. Terra medium reste la référence de comparaison hors DEV.

architecture-technique/allocation-cognitive-recherche-web-et-finops.md, phrase ajoutée au chapeau :

En DEV, politique v0.2, Nora démarre sur Luna medium, ressource initiale validée par Morris. RECETTE qualifiée conserve Terra medium. Une erreur fournisseur qui laisse l'objectif de qualification vide n'empêche pas une lecture unique lorsque la demande du Pilote et des URL attestées sont déjà là. Cette lecture ne valide pas la qualification.

dossier-preparation-qualification-integree.md, paragraphe ajouté :

Le même soir, vers 20:02 Europe/Paris, sur « Prototype situations fictives » (proj_46b9a462-8b62-4f13-820b-2118791f07a0, tour tcmd_7683f0e3-554e-4632-8583-be9cb2cf522c, génération gen_3a13c8fa-751a-4560-910b-9ac1d7c41f34), la même question USB-C a découvert les pages officielles puis s'est arrêtée en UNKNOWN. Une recherche isolée a réussi. La catégorie enregistrée est PROVIDER_ERROR. La qualification indisponible n'a pas d'objectif, donc la lecture unique ne partait pas. Morris a validé Luna medium comme ressource initiale. L'allocation adaptative n'est plus dans le périmètre du correctif WEB. La réception de la recherche corrigée n'est pas faite.

construction/delivery-history.md, entrée ajoutée en tête :

## delivery_id: DELIV-2026-12-02-STUDIO-NEXT-WEB-EMPTY-GOAL-READ

- date_local : 2026-12-02 (Europe/Paris)
- lane : DEV 127.0.0.1:3100. RECETTE non modifiée.
- branch : fix/next-public-web-search
- HEAD_base : f141547a49a1ba62d818751edf07d8da611fb82a
- schema_revision : inchangé, 031.
- scope : la demande du Pilote suffit à lire une fois les URL attestées. La qualification n'est pas rendue valide. Luna medium reste la ressource initiale. Le worker reste à une recherche puis sa réponse.
- preuves : reproduction déterministe du retour à une génération. Après correctif, le même chemin ouvre la page attestée. Aucune nouvelle émission LIVE.
- reserves : la cause exacte du message fournisseur n'est pas stockée. La réception utilisateur reste à Morris. NO RELEASE. NOT ADOPTED.
- classe : NO RELEASE, 0.0.0-dev, NOT ADOPTED

## Fake / Real

- applicable : oui
- fixture : génération substituée, ouverture scriptée, extrait « FAKE excerpt, not a LIVE fetch »
- frontière REAL : OpenAI Agents SDK, recherche WEB hébergée, lecture publique, qualification et conducteur
- DETERMINISTIC PROVEN : le chemin produit, du probe jusqu'à l'ouverture, poursuit une découverte non lue quand l'objectif structuré est vide et que la demande du Pilote est présente
- LIVE NOT YET RECEIVED : aucune campagne, aucune nouvelle dépense fournisseur
- ne pas présenter DETERMINISTIC PROVEN comme une réception LIVE

## Validations

- avant correctif : le nouveau test échoue, 1 génération au lieu de 2
- après correctif : ml5-web-initial-qualification-continuity 6 tests, ml5-cognitive-envelope-and-continuity 10 tests, exit 0
- plus tôt dans le cycle, sans régression de politique : frontier, luna-first, cognitive-policy et reducer de dictée inclus dans une série de 46 tests, exit 0. Ces fichiers ne sont pas modifiés par ce commit.
- next lint des fichiers du cycle : exit 0. Avertissements préexistants d'imports inutilisés dans le test d'enveloppe.
- tsc --noEmit : aucune erreur dans les fichiers du cycle. Le typecheck global conserve des erreurs préexistantes hors périmètre. Une erreur introduite puis corrigée : qualification possiblement nul, accès remplacé par l'optional chaining.
- next build : exit 0. Avertissements préexistants hors périmètre.
- git diff --check f141547a..HEAD : propre

## Runtime DEV

- URL : http://127.0.0.1:3100
- PID node : 31032
- BUILD_ID : 5B3SwTdfX8CGKk1Ml7VUZ
- cwd : projects/sfia-studio-next/web de ce worktree
- DEV_SOURCE_SHA : 4cbfaef855ee1c1c00043896d5ca3b126c7ca710, égal au HEAD publié. SFIA_SOURCE_SHA n'est pas injecté ; l'identité est le commit construit et le cwd.
- DEV_WEB_TREE_SHA : 433ecdeb7e7290f8b12eca9e075cd1a6384fe99f
- version : 0.0.0-dev
- base : 127.0.0.1:5433 / sfia_next_dev
- schéma de code : 031_realization_continuity_operations. Aucune migration.
- lane DEV, politique v0.2, admission RECETTE absente de ce processus, donc Luna medium initial inchangé
- WEB ENABLED 1, LIVE 1, ISOLATION_PROVEN 0
- SFIA_WEB_SEARCH_MODEL et SFIA_WEB_SEARCH_EFFORT absents : défaut de code Terra medium, maxTurns 2, contexte low
- Cursor SCRIPTED, GitHub scripted
- campagne absente
- OpenAI : clé présente, LIVE
- RECETTE : node 17887 sur 127.0.0.1:3200, non modifié
- surface Travail de Prototype situations fictives chargée. Le nom du projet et l'historique USB-C sont visibles. Le champ Message à Nora est vide. Aucun message envoyé.

## Publication produit

- PRODUCT_BRANCH : fix/next-public-web-search
- PRODUCT_BASE_SHA : f141547a49a1ba62d818751edf07d8da611fb82a
- PRODUCT_FINAL_SHA : 4cbfaef855ee1c1c00043896d5ca3b126c7ca710
- PRODUCT_REMOTE_SHA : 4cbfaef855ee1c1c00043896d5ca3b126c7ca710
- WEB_TREE_SHA : 433ecdeb7e7290f8b12eca9e075cd1a6384fe99f
- PRODUCT_COMMIT_URL : https://github.com/mcleland147/sfia-workspace/commit/4cbfaef855ee1c1c00043896d5ca3b126c7ca710
- PRODUCT_COMPARE_URL : https://github.com/mcleland147/sfia-workspace/compare/f141547a49a1ba62d818751edf07d8da611fb82a...4cbfaef855ee1c1c00043896d5ca3b126c7ca710
- push fast-forward. Aucune PR, aucun merge, aucun push de main.

## Réserves

- le texte exact de ProviderEmissionRefusedError n'est pas stocké
- la réception LIVE de la question USB-C reste à Morris, dans un fil indépendant
- comparaison historique, couverture PARTIAL : le tour USB-C reçu plus tôt a duré 7 min 51 s, avec 32 recherches isolées, 6 générations et environ 0,53 USD estimés. Ce tour-ci s'est arrêté en 13,6 s. L'efficience LIVE du correctif n'est pas déclarée.
- Luna-first validé par Morris n'est pas une promotion RECETTE ou STABLE
- allocation adaptative LIVE non prouvée, reportée

## Verdict

WEB SEARCH RELIABILITY CORRECTED
WEB WORKFLOW SIMPLIFIED
DETERMINISTIC VALIDATION PASS
LUNA-FIRST PRESERVED
DEV SOURCE PUBLISHED — REMOTE VERIFIED
READY FOR MORRIS WEB USER ACCEPTANCE

R5 IN PROGRESS. ML5 OPEN. Livraison 1 NOT ACCEPTED. DICTATION ACCEPTED WITH RESERVES. LUNA-FIRST VALIDATED BY MORRIS. ADAPTIVE ALLOCATION LIVE NOT PROVEN — DEFERRED. WEB USER ACCEPTANCE PENDING. QUALIFICATION INTÉGRÉE NOT STARTED. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

END OF REVIEW PACK
