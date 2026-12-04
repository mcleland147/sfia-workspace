# SFIA Studio Next — Diagnostic WEB en projet existant

Cycle 09 — QA / Standard — INC
Date : 2026-12-04 15:05 CET

Verdict proposé : ROOT CAUSE ESTABLISHED — CORRECTION PROPOSED

Aucun fichier produit modifié. Aucun appel WEB ni OpenAI nouveau. RECETTE et DEV non redémarrés.

## Git

Main distant : 28b4c93cca6b9a87440eb236b4bf128d7d0918e7
Branche lue : fix/next-cognitive-investigation-efficiency @ 2611d937231abcf2c19e9da3bc224f63f1e37fcf
Arbre web : a1b08e51fcc01d75c617c96d8337cbf422bed0fe
Le worktree local main divergent n'a pas été utilisé.
Snapshot réutilisé : 31ab4ae0fcc604f52861cac62fb077b2b94a109d, même arbre web.
Handoff d'entrée : 48c3fc3d7ac627d04a7ad454f674b66da5f85fd8

## RECETTE observée

Processus 90760, http://127.0.0.1:3200, build cecoMneqBdD2tIoX1OSpz, SHA 2611d937.
Lane RECETTE. SFIA_WEB_SEARCH_ENABLED=1. SFIA_WEB_SEARCH_LIVE=1. Profil OPERATIONAL_PROVISIONAL. Pas de transport substitué.
Base sfia_next_recette_ml4, port 5434. Lecture seule.
DEV 6952 inchangé.

Le WEB est donc configuré en LIVE. Il n'a pas été appelé.

## Tours

Intervenio, proj_5144a000-c54d-4d8d-bca0-0ee80178c1b0, préparation prep_a6c8a7b2-fa91-4a62-9ebc-faffbe10f41b, conversation conv_c1b3fe4e-1553-4fd7-afdd-c343a6541155.
Tour tcmd_45598bea-9737-4279-bb2e-461bc9835efb, 13:49:07–13:49:34 UTC.
Génération gen_08d95567-ad40-4c20-a00a-5060a7d8fedb. Mode openai-agents-sdk-live.
Un appel nora.generate_reply, gpt-6-luna, modèle appliqué UNVERIFIED, 12839 / 2977 tokens, 0,0028 USD, couverture PARTIAL. Zéro outil. Zéro ligne WEB.
Statut du tour COMPLETE. Qualification réécrite NEEDS_CLARIFICATION, relation CLARIFY, disposition AWAIT_PILOT.
Texte affiché : la phrase fixe « Je n'ai pas pu établir si cette demande poursuit le travail déjà ouvert ».
Le brouillon de qualification conservé dit encore que Nora n'a pas d'accès opérationnel au Web.
Travaux de la préparation : 2 COMPLETE, 1 OPEN (cgw_036ffc8a, sans project_id, inchangé depuis le 03/12). Aucun travail écrit par ce tour.

AtelierFlux, proj_ce565f54-4ea4-487a-81b7-bbb901451e1d, préparation prep_29ae2269-6022-42cf-a36d-753998b567b4, conversation conv_16b93ad9-01f5-48ec-9f21-a7d71b6e558a.
Tour tcmd_b3c035d8-6d3a-4d8b-86bf-7241b7ddcb83, 13:52:57–13:53:04 UTC.
Génération gen_ace94739-8dfa-48fb-96cc-eb9c0c029a24. Même mode.
Un appel nora.generate_reply, gpt-6-luna, UNVERIFIED, 13431 / 925 tokens, 0,0010 USD, couverture PARTIAL. Zéro outil. Zéro ligne WEB.
Statut UNKNOWN. Qualification UNAVAILABLE, relation INDEPENDENT, disposition AWAIT_PILOT.
Texte affiché : Nora dit ne pas avoir d'outil de recherche ou de consultation du Web.
Travaux de la préparation : 14 COMPLETE, 6 OPEN. Aucun n'a été modifié le 04/12.
Choix persisté : « Reprendre avec accès Web », id resume_web_research. Il n'est pas actionnable parce que le statut est UNKNOWN.

## Cause

Les deux tours ont un travail OPEN, RUNNING ou SUSPENDED. Le code lance alors un probe de rattachement sans aucun outil, avec au plus deux appels fournisseur.

```1332:1347:projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
    const attachmentOnly = candidates.some(
      (work) =>
        work.status === "OPEN" ||
        work.status === "RUNNING" ||
        work.status === "SUSPENDED",
    );
    attachmentProbeUsed = attachmentOnly;
    const probePolicyUsed = attachmentOnly
      ? {
          ...probePolicy,
          toolAllowlist: [] as typeof probePolicy.toolAllowlist,
          budgets: { ...probePolicy.budgets, maxProviderCalls: 2 },
        }
      : probePolicy;
```

La liste normale contient public_web_search et public_web_open_page. Le WEB n'est exposé que si cette liste le contient.

```1192:1197:projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
    // B1 — Studio-owned public search frontier (never attach hosted webSearchTool
    // to a private-context agent). Query-only tool; private context not forwarded.
    const { canUsePublicWebFrontier, buildPublicWebFrontierTools } = await import(
      "./public-web-search-frontier"
    );
    if (canUsePublicWebFrontier(policy) && policy.toolAllowlist.includes("public_web_search")) {
```

Le probe reçoit la demande complète. Sans outil, le modèle répond à la recherche en disant que le Web est absent, et la qualification ressort UNAVAILABLE. L'adaptateur transforme alors une qualification indisponible en statut UNKNOWN, même si l'appel fournisseur a réussi.

```2006:2050:projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
  if (!content || qualification.status === "UNAVAILABLE") {
    // ...
    return {
      generationId,
      mode: "openai-agents-sdk-live",
      status: "UNKNOWN",
```

UNKNOWN sans qualification QUALIFIED ni NEEDS_CLARIFICATION est un échec technique de qualification.

```591:607:projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
export function isTechnicalQualificationFailure(reply: {
  status: string;
  qualification?: { status?: string } | null;
}): boolean {
  if (reply.status === "COMPLETE") return false;
  const qualificationStatus = reply.qualification?.status;
  if (
    qualificationStatus === "QUALIFIED" ||
    qualificationStatus === "NEEDS_CLARIFICATION"
  ) {
    return false;
  }
  return (
    reply.status === "UNKNOWN" ||
    reply.status === "INTERRUPTED" ||
    reply.status === "FAILED"
  );
}
```

Cet échec arrête le tour avant le conducteur qui aurait les outils.

Un seul travail ouvert, cas Intervenio : le texte affiché est remplacé par la clarification fixe. Le conducteur ne part pas. Le travail n'est pas modifié. C'est le chemin ATTACHMENT_UNDETERMINED, lignes 1380-1441.

Plusieurs travaux ouverts, cas AtelierFlux : le texte du probe est rendu tel quel. Le conducteur ne part pas. Lignes 1391-1404.

Le Runner principal n'a donc été invoqué dans aucun des deux essais. La déclaration de Nora décrit la liste d'outils du probe, pas la configuration RECETTE.

## UNKNOWN et restitution

Le statut UNKNOWN vient de l'adaptateur, pas d'une panne WEB. La projection dit « État de la réponse encore incertain ». Une activité LIMITED devient « Limité », et l'historique de ce tour reste partiel parce qu'aucun outil n'a été observé. Le choix « Reprendre avec accès Web » est un continueChoice du probe. Le statut UNKNOWN le rend non actionnable : l'interface affiche les propositions expirées. Le bandeau « La dernière réponse n'a pas pu être consolidée entièrement » est celui de l'activité error, lignes 396-400 de NoraConversation.tsx. Le texte saisi est conservé. Aucune relance n'est faite.

La clarification d'Intervenio est un message, pas un bouton. Une réponse du Pilote repasse par le même probe sans outils. Tant que la qualification ressort indisponible, la recherche ne démarre pas.

## Comparaison

Le contrôle HSE du 04/12, build 46jsEaAfwGwF-AyLHP3hc, même arbre web, était une préparation sans projet et sans travail ouvert. Le premier appel avait donc la liste d'outils normale. Deux recherches, une ouverture, 47,5 s, 0,0226 USD, travail COMPLETE. La différence n'est pas le code ni le flag WEB. C'est la présence de travaux ouverts.

La requalification du matin avait déjà montré une réponse « je ne peux pas chercher » lorsque le probe sans outils était rendu au Pilote. Le correctif empêche de rattacher ce probe au seul travail ouvert. Il n'empêche pas ce probe de répondre à la demande, ni d'arrêter le tour avant l'investigation.

## Matrice

| Observation | Cause directe | Cause racine | Preuve | Composant | Impact |
|---|---|---|---|---|---|
| Intervenio : clarification, aucune recherche | Échec technique du probe et exactement un travail OPEN | Probe sans outils, qualification UNAVAILABLE, conducteur non lancé | tcmd_45598bea, cgw_036ffc8a, 0 ligne WEB | run-nora-cognitive-turn.ts | La demande n'est pas traitée |
| AtelierFlux : « pas d'outil Web », UNKNOWN | Même probe, six travaux OPEN, texte du probe rendu | Même cause | tcmd_b3c035d8, choix resume_web_research non actionnable | run-nora-cognitive-turn.ts et nora-adapter.ts | Le Pilote croit le WEB indisponible |
| WEB RECETTE | Configuré LIVE | Non en cause | flags du processus 90760 | public-web-search-frontier.ts | Capacité admise mais non exposée au probe |

Cause commune : démontrée. Hypothèse « service WEB en panne » : réfutée. Hypothèse « le probe répond à la place du conducteur » : démontrée.

## Correction minimale proposée, non faite

Le probe ne doit demander que la relation CONTINUE, INDEPENDENT, CLARIFY, MATERIAL_CHANGE ou UNRELATED, et un identifiant proposé. Il reste sans outils. Sa prose ne doit pas être la réponse au Pilote.

Si la relation est qualifiée, le conducteur suivant reçoit la liste normale, donc le WEB quand la policy et la frontière l'admettent. Si elle ne l'est pas, une clarification courte : un travail ouvert ne doit pas être choisi automatiquement ; plusieurs travaux ouverts demandent lequel continuer ou si la demande est indépendante. Ne pas afficher le refus de recherche produit sans outils.

Ne pas réintroduire d'investigation dans le probe. Ne pas ajouter de routeur lexical.

Tests futurs, transport substitué, sans LIVE : un travail ouvert et une qualification de probe indisponible n'affichent pas un refus WEB et ne modifient pas le travail ; une relation INDEPENDENT qualifiée lance le conducteur avec public_web_search ; six travaux ouverts et une qualification indisponible donnent la clarification, pas le texte du probe ; une préparation sans travail ouvert conserve l'accès WEB du parcours HSE.

Blast radius : le tour conversationnel, le rattachement, la continuité, tous les outils du conducteur, la délégation et l'allocation qui ne partent qu'après ce probe, la terminaison, et la projection des choix. Pas de migration. Pas de changement d'egress ni de quota.

## Réserves

Les réserves de la réception restent ouvertes. N03 reste ON HOLD. Ce diagnostic ne qualifie pas une nouvelle recherche LIVE.

## Instruction ChatGPT

Lire main au commit 28b4c93c, le snapshot 31ab4ae0 et ce handoff. Vérifier les deux tours, le probe sans outils et l'absence d'appel WEB. La correction n'est pas autorisée par ce cycle.
