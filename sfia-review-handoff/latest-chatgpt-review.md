# Review Pack FULL — cause et correction de la recherche WEB

Date : 2 décembre 2026, 18:50 Europe/Paris.
Cycle 8 — Delivery / implémentation. Profil Critical. Typologie RUN / EVOL.
Jalon R5 IN PROGRESS. Macro-lot ML5 Livraison 1. Capacité : recherche WEB publique.
Versioning NO RELEASE. 0.0.0-dev. STABLE NOT AVAILABLE.
GO Morris du 2 décembre 2026 consommé : diagnostic, correctif minimal, publication DEV, handoff.
Branche projet : fix/next-public-web-search.
HEAD initial local après fetch : 188fd1182ddc8671e47de08aab41810da166b17a, puis fast-forward vers le commit documentaire distant.
HEAD de reprise : 05768804c15ec951b3a4b47057a92c8585727b34. Arbre ef46fd7b5d2f3951817d8fd2c15dc8db0d489bc5. Un seul fichier documentaire, aucun runtime.
HEAD final : af66e19d07aaf903c2a3ed1d72b5020da3bdbd28.
Arbre final : 636b7d66c9933e4c571043198c838be0051802fd.
Arbre web : e36c22b81ffab776dd97a4c4920c03afc33345d5.
Parent : 05768804c15ec951b3a4b47057a92c8585727b34.
Base main : 6042d4ff1ca8ac42f0f66f1486b0520f952fa548. Ancêtre confirmé.
Dictée : 3fe150b7a359cc23383809705e520a35b056f24b. Ancêtre confirmé.
Avance sur main : 19 commits, 0 retard.
Parent handoff attendu : 5e05245b1cca11f4a0dcc8b6efd0fc0e87876054.
Ce pack ne contient pas le SHA du handoff qu'il va créer.

## 1. Git Truth

Remote origin : https://github.com/mcleland147/sfia-workspace.git.
origin/main = 6042d4ff1ca8ac42f0f66f1486b0520f952fa548.
origin/fix/next-public-web-search = af66e19d07aaf903c2a3ed1d72b5020da3bdbd28.
Statut après push : propre, hors `.tmp-sfia-review/` non suivi.
Aucun reset, rebase, clean, stash, force push, PR ou modification de main.
Autres worktrees non touchés. RECETTE non touchée.
Identité du commit : mcleland147 / m.cleland@live.fr, posée pour la commande seulement.

Commit de code : af66e19d07aaf903c2a3ed1d72b5020da3bdbd28 — fix(next): open a discovered public page before stopping. 11 fichiers, +295/−19.

Commit documentaire préalable, sans runtime : 05768804c15ec951b3a4b47057a92c8585727b34.

## 2. Sources consultées

Routing, template d'exécution, règles, modèle opératoire. SEF, roadmap, décisions de mobilisation et de convergence, environnements, versioning, nommage, vision. Dossier de préparation v0.3, allocations fonctionnelle et technique, contrat d'acceptation, dossier de campagne historique, delivery-history. Handoff 5e05245b lu comme contexte, pas comme preuve LIVE du candidat simplifié. Code du conducteur, de l'adaptateur, de la frontière WEB et de la projection d'activité. Traces PostgreSQL DEV et journal du processus DEV.

## 3. ENV-01

DEV http://127.0.0.1:3100. node 91590. Build wnZe3I8kOVoku3qCu_GJH. Source af66e19d07aaf903c2a3ed1d72b5020da3bdbd28. Arbre web e36c22b81ffab776dd97a4c4920c03afc33345d5. Version 0.0.0-dev. Next.js 15.5.29.
Boot : web=1 live=1 isolation=0 g=unset campaign=unset cursor=SCRIPTED github=SCRIPTED lane=DEV.
SFIA_EFFECTIVE_MODE cursor=SCRIPTED github=SCRIPTED lane=DEV startupHold=historical.
Base sfia_next_dev, hôte 127.0.0.1, port 5433, schéma 031. Aucun fichier de campagne.
Page Travail du projet concerné chargée : titre « Conversation du projet ». Aucun message envoyé.
RECETTE http://127.0.0.1:3200, node 17887, inchangée.
Concordance : DEV_SOURCE_SHA = PRODUCT_FINAL_SHA. DEV_WEB_TREE_SHA = WEB_TREE_SHA.

## 4. Tour diagnostiqué

Le projectId cité dans le contrat, proj_b95fa995-bd4f-48c1-b9e7-bbc3e8385aa8, est le projet « Assistant de conduite ». Il n'a aucun message ce soir-là.
Le projet nommé « Qualification Cursor — Chantiers360 » est proj_31db2993-dbff-47fb-9f8e-0dc02ac64035.
Conversation conv_8867060b-4a37-4032-8918-b746c04855cf.
Message pilote msg_1f9443f5-a680-4bf6-bc2a-77dbc068f656, ordinal 7, 2026-12-02T17:17:47.606Z. Texte exact de la demande PostgreSQL.
Réponse msg_f5aff173-79e3-49f9-9179-69d845d2be6b, ordinal 8, statut UNKNOWN, 17:18:35.706Z.
Tour tcmd_0fdb7cac-a3bd-4a70-9bbc-5fc19ca80e31. operationId op_1a5f8627-1575-4237-933d-44388b2be9b7. requestId req_202584f4-85fd-4ffc-94a5-ff7f61f5b288.
generationId gen_a1549b1f-3b0f-43ab-a288-b4c0a4fa4fd1. attemptId att_7b42a24337ab058f. outcome SUCCESS, note structured_non_stream_finalOutput.
Politique ml5-cog-policy-v5-provisional-v0.2-20261126, profil analyse, modèle demandé gpt-6.1-terra, effort medium. modelApplied null.
semanticQualificationStatus UNAVAILABLE. humanDecisionCreated false. nextTurnKind INCERTAIN. cognitiveWork du résultat null.
Travail cognitif préexistant cgw_755dfb09-2bc6-4643-8bec-731d26cbd329, statut OPEN, interruption AWAIT_PILOT, updated_at 16:57:27Z, non mis à jour par ce tour. Aucun checkpoint de ce tour.
Qualification conservée : goal présent, workDisposition SUSPEND, cognitiveWorkRelation CONTINUE, investigationSufficiency INSUFFICIENT, remaining work BLOCKED « Consulter la page officielle… ». replyDraft présent, non affiché. Il dit que l'autorisation n'aurait pas dû être demandée et que la consultation a échoué.

## 5. Chronologie observée

1. 17:17:47.620Z tour accepté.
2. 17:17:47.683Z politique analyse / terra / medium.
3. 17:17:47.788Z tentative non stream, maxTurns 8.
4. 17:17:59.515Z première recherche isolée succeeded. Entrée 8584, sortie 278, raisonnement 88. Deux tentatives HTTP corrélées.
5. 17:17:59.563Z à .587Z quatre sources DISCOVERED, notes exactement « public_web_search excerpt:URL discovered from isolated web search output ». URL de versionnement, sa variante avec double barre, et l'annonce de version, avec la même variante.
6. 17:18:16.736Z seconde recherche isolée succeeded. Entrée 12650, sortie 176, raisonnement 60.
7. 17:18:16.777Z à .786Z trois autres découvertes, dont https://postgresql.org/support/versioning/.
8. Aucun événement public_web_open_page. Aucune couverture CONSULTED, PARTIAL ou VERIFIED.
9. 17:18:35.637Z à .682Z observations nora.generate_reply. La plus grande entrée observée est 12892, la plus grande sortie 604. Ces lignes sont des observations successives, pas une somme.
10. 17:18:35.652Z activité « Résultat du tour inconnu », nature UNCERTAIN, statut UNKNOWN.
11. 17:18:35.714Z tour completed, outcome UNKNOWN, tool_calls 5.

Ouverture : A. Elle n'a pas été demandée. Aucun refus URL_NOT_IN_AUTHORIZED_DISCOVERY n'est enregistré. B, C et D non observés sur ce tour.

Le texte du worker isolé n'est pas persisté. NON OBSERVÉ. La note d'activité prouve que l'extracteur est tombé sur la récolte d'URL, pas sur un tableau JSON d'extraits.

## 6. Comparaison avec le parcours Node.js

Le parcours historique op_8ae0bdc5, campagne g-web-public-20261202-convergence, candidat 6e4e2d78, a ouvert trois pages dans la même génération et a rendu COMPLETE. Même famille de modèle, terra, effort medium.
Le tour PostgreSQL a fait deux recherches et zéro ouverture, puis une qualification UNAVAILABLE. Le conducteur ne lui a pas donné de segment suivant.
La corrélation n'est pas reprise comme cause unique. L'ancien catalogue n'est pas réintroduit. La consommation Node.js n'est pas un objectif.

## 7. Findings

A — CONFIRMÉ. Le message exact est produit dans nora-adapter lorsque qualification.status vaut UNAVAILABLE et que des sources existent. isTechnicalQualificationFailure traite alors le statut UNKNOWN comme un échec technique, sauf QUALIFIED ou NEEDS_CLARIFICATION. Le conducteur s'arrête et restaure le dernier état métier. Ici la qualification était structurée, pas absente. La continuation demandée par le travail restant n'a pas eu lieu. Les protections de schéma ne sont pas retirées.

B — DÉFAUT DE CODE CONFIRMÉ, REFUS NON OBSERVÉ SUR CE TOUR. boundedWebNote écrit « public_web_search excerpt:… ». La réadmission exigeait notes === « public_web_search ». Un nouveau segment aurait donc refusé l'URL. Ce tour n'a pas atteint cette branche, parce qu'aucune ouverture n'a été appelée. Le journal d'une nouvelle génération est vide : les URL du checkpoint n'étaient pas réinjectées.

C — CONFIRMÉ PAR COMPARAISON. Le SUFFICIENT forcé reste retiré. Ce tour s'est arrêté par UNAVAILABLE et SUSPEND, pas par une suffisance déclarée. Il n'est pas réintroduit.

D — CONFIRMÉ. Les événements DISCOVERED étaient projetés « current », donc « En cours », y compris après l'événement terminal UNKNOWN. Même chemin d'arrêt.

## 8. Cause confirmée

OBSERVATION : deux recherches isolées ont réussi et ont produit des URL officielles sans lecture. La sortie structurée existait, avec le statut UNAVAILABLE et la disposition SUSPEND. Le message affiché a remplacé le replyDraft. L'activité de découverte est restée en cours.

CAUSE CONFIRMÉE : le conducteur a classé cette sortie comme échec technique et n'a pas ouvert de segment pour lire les pages découvertes. La note d'extrait empêchait, au segment suivant, de reconnaître ces URL comme déjà découvertes.

PREUVE : événements 2 à 8 uniquement en DISCOVERED ; usage public_web.isolated_search aux deux horodatages ; aucun open ; qualification stashée ; aucun checkpoint du tour ; code d'égalité stricte des notes et de l'échec technique.

IMPACT : le Pilote voit une liste de pages non lues et un tour UNKNOWN, sans dates de support. Les parcours documentaires et Git ne sont pas la cible. Une clarification NEEDS_CLARIFICATION ou un AWAIT_PILOT explicite reste terminal.

CORRECTION : continueToOpenDiscoveredWeb accorde un seul segment supplémentaire lorsque la qualification a un objectif, que des pages WEB sont découvertes et qu'aucune n'est lue. Une découverte déjà présente au segment précédent ne relance pas. Les URL attestées du checkpoint sont repassées à la frontière. Une note « public_web_search excerpt:… » reste une découverte admissible. Les barres obliques doubles du chemin sont normalisées. Le résultat de recherche sans extrait porte PAGES_NOT_READ_OPEN_REQUIRED. L'activité DISCOVERED est limitée, pas en cours. Aucun COMPLETE inventé.

## 9. Correction utile

```
export function webSearchDiscoveryNote(notes: string | null | undefined): boolean {
  const note = (notes || "").trim();
  return note === "public_web_search" || note.startsWith("public_web_search ");
}

export function continueToOpenDiscoveredWeb(input: {
  priorSources: Array<{ kind: string; coverage: string }>;
  reply: {
    status: string;
    qualification?: { status?: string; goal?: string; workDisposition?: string } | null;
    observedToolSources?: Array<{ kind: string; coverage: string }> | null;
  };
}): boolean {
  const qualification = input.reply.qualification;
  if (!qualification?.goal?.trim()) return false;
  if (input.reply.status === "FAILED") return false;
  if (
    qualification.status === "NEEDS_CLARIFICATION" ||
    qualification.workDisposition === "AWAIT_PILOT" ||
    qualification.workDisposition === "COMPLETE"
  ) return false;
  const observed = input.reply.observedToolSources ?? [];
  const read = (source: { kind: string; coverage: string }) =>
    source.kind === "WEB" &&
    (source.coverage === "CONSULTED" || source.coverage === "PARTIAL" || source.coverage === "VERIFIED");
  if (observed.some(read)) return false;
  if (!observed.some((source) => source.kind === "WEB" && source.coverage === "DISCOVERED")) return false;
  return !input.priorSources.some(
    (source) => source.kind === "WEB" &&
      (source.coverage === "DISCOVERED" || source.coverage === "CONSULTED" ||
        source.coverage === "PARTIAL" || source.coverage === "VERIFIED"),
  );
}
```

Le segment suivant reçoit la consigne d'ouvrir les URL découvertes, sans autorisation. Le worker reste query-only. Le contexte du projet n'est pas le message du worker.

## 10. Fichiers

Aucun fichier créé.
Modifiés : activity-labels.ts, nora-adapter.ts, public-web-search-frontier.ts, run-nora-cognitive-turn.ts, trois tests, deux allocations, delivery-history, dossier de préparation.

## 11. Tests

7 fichiers, 69 tests, PASS. Couverture ajoutée : ouverture d'une URL dont la note contient un extrait ; ouverture d'une URL attestée au segment précédent ; refus d'une URL non attestée ; normalisation de la double barre ; continuation unique ; absence de boucle ; absence de continuation après lecture, clarification ou qualification sans objectif ; activité de découverte limitée.
Non-régression exécutée : frontière, assainissement, résidu, dictée, échec de sortie structurée, enveloppe cognitive.
Build Next.js réussi. git diff --check propre avant commit.
Aucune nouvelle recherche LIVE. DETERMINISTIC PROVEN n'est pas la réception utilisateur.

## 12. Fake / Real

Frontières : SDK Nora, worker isolé, lecture de page, conducteur, projection.
Preuve d'entrée : campagne Node.js historique positive ; candidat simplifié non reçu ; essai 18:18 FAILED, reconstitué sur traces.
Preuve de ce cycle : cause étayée, correctif, tests substitués, candidat publié, runtime concordant.
Hors scope : campagne LIVE, qualification ML1–ML5, adoption.
Réception LIVE : Morris, dans le DEV normal, sans message envoyé par Cursor.

## 13. Limites

Le segment supplémentaire dépend encore de Nora pour appeler l'ouverture. S'il ne le fait pas, le tour s'arrête sans boucle et sans faux COMPLETE.
Le filtre lexical n'est pas une garantie absolue.
Le texte brut du worker n'est pas conservé.
Le projectId du contrat ne correspondait pas au projet nommé.
Les campagnes historiques restent des preuves, pas la règle.

## 14. Publication

PRODUCT_BRANCH fix/next-public-web-search
PRODUCT_BASE_SHA 05768804c15ec951b3a4b47057a92c8585727b34
PRODUCT_FINAL_SHA af66e19d07aaf903c2a3ed1d72b5020da3bdbd28
PRODUCT_REMOTE_SHA af66e19d07aaf903c2a3ed1d72b5020da3bdbd28
WEB_TREE_SHA e36c22b81ffab776dd97a4c4920c03afc33345d5
PRODUCT_COMMIT_URL https://github.com/mcleland147/sfia-workspace/commit/af66e19d07aaf903c2a3ed1d72b5020da3bdbd28
PRODUCT_COMPARE_URL https://github.com/mcleland147/sfia-workspace/compare/05768804c15ec951b3a4b47057a92c8585727b34...af66e19d07aaf903c2a3ed1d72b5020da3bdbd28

## 15. Verdict

WEB SEARCH CORRECTED
DETERMINISTIC VALIDATION PASS
DEV SOURCE PUBLISHED — REMOTE VERIFIED
DEV RUNTIME SOURCE MATCH VERIFIED
READY FOR MORRIS USER ACCEPTANCE

R5 IN PROGRESS.
ML5 OPEN.
ML5 Livraison 1 NOT ACCEPTED.
DICTATION ACCEPTED WITH RESERVES.
WEB USER ACCEPTANCE PENDING.
QUALIFICATION INTÉGRÉE NOT STARTED.
R6 NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.

Prochaine action Morris : dans le DEV normal, redemander les versions PostgreSQL maintenues et leurs dates de fin de support, avec les sources. Le résultat attendu est une réponse sourcée, sans autorisation supplémentaire.

END OF REVIEW PACK
