# Review Pack FULL — diagnostic des capacités Git natives

**Date/heure (Europe/Paris)** : 2026-12-17 05:32:57 CET
**Cycle** : 9 — QA / validation, diagnostic causal
**Profil** : Critical
**Typologie** : EVOL, investigation seulement
**Produit** : SFIA Studio Next
**Campagne** : N08 Atlas, sous-parcours Git de N04
**Verdict** : READY FOR MORRIS ARBITRATION — DIAGNOSTIC COMPLETE

Ce cycle n'implémente rien. Aucun fichier projet n'est modifié. Aucune mutation GitHub, aucun workflow, aucun redéploiement.

## Instruction ChatGPT obligatoire

> **Instruction ChatGPT obligatoire :**
>
> Avant de répondre à Morris, consulter la branche `sfia/review-handoff`, fichier `sfia-review-handoff/latest-chatgpt-review.md`.
> Vérifier le cycle 9, le profil Critical, le candidat `9e955ecb71700edbde5788e72d1f98bd0a7ae1cb`, le main `2f075779b77af35524445ef643998c69caa745c5`, la source documentaire `1ef7ba4a818a1bfbb495839fe843641e78f591ec`, l'absence de diff projet, et la distinction entre causes CONFIRMED et hypothèses.
> Produire une synthèse d'arbitrage. Ne pas transformer les recommandations en décisions. Ne pas générer de prompt d'implémentation avant le périmètre validé par Morris.
> Handoff absent ou incomplet : **REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING**.
> Distant non à jour : **REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED**.
> Le rapport Cursor seul ne remplace pas le handoff Git.

## Git Truth

| Référence | Valeur |
| --- | --- |
| Worktree analysé | `/Users/morris/Projects/sfia-wt-next-git-native-capabilities` |
| Branche | `fix/next-git-native-capabilities` |
| HEAD local | `9e955ecb71700edbde5788e72d1f98bd0a7ae1cb` |
| Parent | `d55b2aca28a54374dde5f22b5f041e39835e1d2f` |
| Base historique du lot | `bd519c686e979dd443af065a58e191be86b9f1c1` |
| Merge-base avec origin/main | `c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4` |
| origin/main après fetch | `2f075779b77af35524445ef643998c69caa745c5` (merge métier #710) |
| Branche candidate poussée | non |
| docs/next-n08-entry | `1ef7ba4a818a1bfbb495839fe843641e78f591ec` |
| RECETTE servie | SHA `9e955ecb7`, BUILD `NnHPUHrRKpb6kOeLEVHr-`, worktree `sfia-wt-git-native-recette-d55b2aca2`, port 3200 |
| DEV observable | même SHA et même BUILD, port 3100 |
| git status | uniquement `.tmp-sfia-review/` non suivi |

Le candidat des observations Atlas est identifié : RECETTE et le HEAD local sont le même commit `9e955ecb7`. Le correctif de schéma `git_native` (ATLAS-010) est inclus. Il n'est pas rouvert.

## Sources

CKI du cycle 9 : absent des pilotes consultés. Orientation sans autorité : campagne Atlas au commit documentaire `1ef7ba4a`, décision locale `governance/decisions/2026-12-16-git-natif-permissions-github.md` sur le candidat, matrice historique du 22/11 (non preuve de couverture actuelle), code du HEAD `9e955ecb7`.

ENV-01 : N/A, lecture seule. Aucun service démarré, aucune écriture.

Lecture base RECETTE, SELECT seulement : `document_publication_refs` compte 4 lignes, toutes `PR_OPEN`. Aucune ne porte le chemin `dossier-architecture-fonctionnelle/v2.md` ni le SHA `58d66a42`.

## Synthèse

La publication Git de la V2 a réussi sur GitHub. L'onglet Publications Studio est vide pour ce document parce que cet onglet ne lit que `document_publication_refs`, et cette publication n'y a pas été écrite. Le parcours `git_native` ne crée pas cette ligne. Ce n'est pas un filtre d'affichage qui cacherait une référence existante.

Les opérations que Nora a dites indisponibles (suppression de fichier, suppression de branche, modification de titre d'issue) ne figurent pas dans `NATIVE_GIT_OPERATIONS`. Ce n'est pas un refus GitHub observé.

Les logs Actions sont bien une archive ZIP. Le code la reconnaît puis renvoie `logExcerpt=null` et `truncated=true` sans extraire de texte. Il n'existe pas d'opération qui liste les jobs et les étapes.

L'hésitation au merge de la PR #710 n'est pas un blocage applicatif du merge. L'outil de statut renvoie à la fois les check runs et l'ancien combined status. Nora a pondéré un `pending` historique. Le merge a ensuite réussi.

## AXE 1 — ATLAS-011

**Constat.** V2 publiée, PR #710 fusionnée, commit `58d66a42`, merge `2f075779`. Onglet Publications Studio vide.

**Attendu.** Historique du projet : document, révision, dépôt, chemin, commit, PR, statut.

**Code.** `listProjectPublications` dans `publication-projection-service.ts` joint `documentPublicationRefs` au dépôt et à l'effet, filtré par projet et pilote (lignes 46–64). L'insertion se fait dans `effect-service.ts` lors du dispatch documentaire D7 (insert vers la ligne 615), avec `documentId` et `revisionId`. `git_native` / `put_file` écrit le fichier via l'API Contents et ne touche pas `documentPublicationRefs`.

**Preuve base.** 0 ligne pour ce chemin ou ce SHA. Les 4 références existantes sont d'autres publications `PR_OPEN`. L'onglet n'a donc rien à projeter pour la V2.

**Cause.** CONFIRMED. Absence de persistance sur le parcours utilisé, pas une projection qui écarte une ligne existante. PROBABLE : le parcours réel a été `git_native`, qui contourne D7. Le succès GitHub ne crée pas la preuve Studio.

**Ne pas faire dans un correctif.** Republier le fichier. Inventer une provenance. Créer un second index.

**Options.**

1. Correction : si l'effet est la publication d'une révision D4, le faire passer par le dispatch D7 existant, qui écrit déjà la référence. Les fichiers Git sans document interne restent hors de cet onglet.
2. Réconciliation ponctuelle, séparée : rattacher `58d66a42` et la PR #710 à la révision V2 déjà en base, sans nouveau commit, seulement si l'identité document/révision/dépôt est retrouvée sans ambiguïté.
3. Étendre `git_native` pour écrire aussi les références : non recommandé. Cela dupliquerait D7 et mélangerait fichier générique et publication de document.

**Recommandation.** Option 1 pour la suite, option 2 seulement sur GO explicite de réconciliation. Priorité haute pour la traçabilité, pas pour refaire le merge.

**Acceptation.** Une publication de révision D4 crée une ligne visible, avec chemin, SHA et PR. Un `put_file` générique n'apparaît pas comme publication Studio. La V2 déjà mergée n'est réaffichée que si la réconciliation est décidée et non ambiguë.

## AXE 2 — ATLAS-012, 013, 014

**Constat.** Création et modification de fichier réussies. Suppression de fichier, déplacement, suppression de branche et changement de titre d'issue déclarés indisponibles par Nora.

**Code.** `NATIVE_GIT_OPERATIONS` (`native-git-operations.ts`, lignes 4–23) contient `put_file`, pas de suppression de contenu, pas de suppression de ref, pas de `PATCH` d'issue. `createFileContents` crée ou met à jour avec le sha du blob. Il ne déplace pas.

**Cause.** CONFIRMED pour l'absence d'outil. Nora a décrit la surface réelle. Aucun refus GitHub n'est attesté pour ces trois demandes. Le déplacement n'a pas été exécuté : NOT PROVEN, et non implémenté comme opération unique.

**Inventaire court du schéma `git_native`.**

| Opération | État |
| --- | --- |
| create_branch, put_file, create_pull_request, merge_pull_request | Dans le schéma. put_file et merge prouvés LIVE/REAL sur Atlas. |
| comment_pull_request, review_pull_request | Dans le schéma. Commentaire d'issue prouvé. Review de PR déclarée dans la campagne, pas ré-auditée ici. |
| list_issues, create_issue, comment_issue | Dans le schéma. Création et commentaire #711 prouvés. |
| list_workflows, list_workflow_runs, dispatch, rerun, cancel | Dans le schéma. Rerun du run 178 prouvé. Dispatch et cancel déclarés par Nora, pas prouvés en usage réel. |
| read_workflow_logs | Implémenté, résultat inexploitable si ZIP. |
| list_artifacts, list_deployments, read_repository | Dans le schéma. Liste d'artefacts vide observée, ce n'est pas un échec. |
| Suppression de fichier, déplacement, suppression de branche, PATCH issue, fermeture d'issue, labels, jobs/steps | Absents du schéma. |

Les lectures Git historiques (`read_git_file`, refs, commits, compare, statut) restent des outils séparés. Deux chemins d'écriture coexistent : D7 documentaire et `git_native`. Ce n'est pas un second provider. C'est un second contrat d'effet.

**Options.** Ajouter trois opérations au même outil, sans nouveau moteur : suppression de fichier (API Contents DELETE avec sha), suppression de ref de branche (refus GitHub restitué tel quel si la branche est protégée), PATCH du titre d'issue. Le déplacement : un commit Git Data qui ajoute le nouveau chemin et supprime l'ancien, plutôt que deux appels dont le second peut échouer. Priorité moyenne, groupée. Pas d'allowlist nouvelle.

## AXE 3 — ATLAS-015 et ATLAS-016

**Constat.** Workflows et résultats globaux lus. Archive de logs reçue, texte non lu. Jobs et étapes non exploitables. Rerun du run 178 réussi.

**Code.** `readWorkflowRunLogs` (`github-app-auth.ts`, lignes 678–696) suit la redirection puis, si le corps est un ZIP (`PK` ou content-type zip), retourne `format: "zip"`, `logExcerpt: null`, `truncated: true`. Aucune entrée de `NATIVE_GIT_OPERATIONS` n'appelle `/actions/runs/{id}/jobs`.

**Cause.** CONFIRMED. Le ZIP est reconnu et non lu. L'absence de jobs/steps est une opération non implémentée, pas un refus d'accès observé. `truncated=true` avec excerpt null signifie « archive non extraite », pas « log tronqué après lecture ».

**Risque.** Un extrait de log peut contenir des secrets ou des instructions. Le borner et le marquer comme contenu externe non fiable.

**Recommandation.** Dans le même outil : lister les jobs et les steps du run ; pour un job en échec, extraire un extrait borné du fichier correspondant dans le ZIP, ou appeler le log de job s'il est disponible. Pas de plateforme d'observabilité. Priorité haute pour le diagnostic CI, parce que N08 et les réalisations Cursor en dépendent. Ne pas relancer de workflow pour le prouver.

## AXE 4 — ATLAS-017

**Constat.** Nora a hésité devant un combined status `pending`, puis a mergé #710 après GO Morris. Le merge a réussi.

**Code.** `getCommitStatus` renvoie `combinedState`, les statuts legacy et les check runs, avec une note scriptée qui dit déjà que la mergeabilité n'est pas une autorisation. `merge_pull_request` appelle l'API de merge. Il n'y a pas de garde Studio qui interdit le merge quand le combined status est `pending`.

**Cause.** PROBABLE pour l'interprétation : Nora a traité un statut legacy `pending` comme un blocage, alors que les check runs de la PR étaient terminés. CONFIRMED : le contrat d'outil juxtapose ces signaux sans dire lequel est actuel. Ce n'est pas un contrôle applicatif qui a empêché le merge. Le GO Morris n'a pas contourné une protection GitHub : GitHub a accepté la fusion.

**Recommandation.** Préciser la restitution : check runs d'abord, combined status legacy signalé comme historique s'il n'a pas de statuts courants, mergeabilité GitHub séparée de l'autorisation du Pilote. Petit complément de contrat, pas une nouvelle règle de fusion. Priorité moyenne.

## Challenge

Les capacités natives réutilisent le provider et le rattachement projet. Elles ne réutilisent pas le propriétaire d'effet D7 pour une publication de document. C'est l'écart structurant.

Il ne reste pas, dans ce périmètre, d'allowlist documentaire qui expliquerait ces anomalies. Les manques sont des opérations absentes ou des résultats non lus.

Disproportionné maintenant : cloner l'API GitHub, un moteur d'observabilité, une réécriture du conducteur cognitif, une réconciliation automatique non demandée.

Indispensable avant de faire piloter des réalisations Cursor par Nora : publications de documents traçables, lecture d'un échec CI au niveau du job, et une restitution de merge qui ne confond pas les signaux.

## Matrice d'arbitrage

| ID | Cause | Preuve | Options | Recommandation | Priorité | Complexité | Risque | Dépendances | Arbitrage Morris |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ATLAS-011 | CONFIRMED, pas de ligne `document_publication_refs` | SQL lecture seule + code D7 vs git_native | D7 pour les révisions ; réconciliation manuelle ; écrire depuis git_native | D7 pour la suite ; réconciliation seulement sur GO | Haute | Moyenne | Doublon si on republie | Identité révision V2 | Oui |
| ATLAS-012 | CONFIRMED, opération absente | Schéma | DELETE Contents ; commit de déplacement | Ajouter au même outil | Moyenne | Moyenne | Effet partiel si deux appels | sha du blob | Oui |
| ATLAS-013 | CONFIRMED, opération absente | Schéma + ref distante encore là | DELETE ref, refus GitHub restitué | Ajouter, sans suppression automatique | Moyenne | Faible | Branche protégée | Aucune | Oui |
| ATLAS-014 | CONFIRMED, PATCH absent | Schéma + issue #711 | PATCH titre | Ajouter avec fermeture si le droit existe | Moyenne | Faible | Faible | Aucune | Oui |
| ATLAS-015 | CONFIRMED, ZIP non extrait | Lignes 695–696 | Extrait borné du job en échec | Extraire, ne pas stocker l'archive | Haute | Moyenne | Secrets dans les logs | ATLAS-016 | Oui |
| ATLAS-016 | CONFIRMED, pas d'endpoint jobs | Schéma | Lister jobs et steps | Même lot que 015 | Haute | Faible | Pagination | 015 | Oui |
| ATLAS-017 | PROBABLE, lecture cognitive d'un statut legacy | Merge réussi + forme de getCommitStatus | Préciser le contrat d'outil | Restitution, pas une nouvelle garde | Moyenne | Faible | Sur-interdiction si on bloque sur pending | Aucune | Oui |

## Macro-lot proposé

Un seul lot : raccord des publications de documents au propriétaire D7, trois opérations de cycle de vie manquantes, lecture CI au grain job/log. La réconciliation de la V2 déjà mergée est un GO séparé, ou une tâche explicite du même lot si Morris veut la voir dans l'onglet sans republier.

Hors lot : refonte cognitive, second moteur Git, observabilité générale, labels et assignations tant qu'un scénario ne les exige pas, dispatch/cancel tant qu'ils ne sont pas le blocage.

N08 peut continuer sur la lecture et les effets déjà prouvés. G07 reste ouvert tant que l'onglet ne montre pas la publication. Ne pas clôturer N08.

## Non-modification

Aucun fichier sous `projects/` n'est modifié par ce cycle. Aucun test ajouté. Aucune migration. Aucun redémarrage. Aucune mutation GitHub. `git status` ne doit montrer que le review pack non suivi.

Lint, build et tests d'implémentation : non exécutés, hors mandat.

## Gates Morris

Choisir le périmètre du lot. Décider si la V2 déjà publiée doit être rattachée sans nouveau commit. Ne pas traiter ce diagnostic comme une correction livrée.
