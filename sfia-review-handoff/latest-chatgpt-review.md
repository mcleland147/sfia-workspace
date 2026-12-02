# Review Pack — SFIA Studio Next — PR AND PRE-MERGE CI

Date et heure : 2026-12-02 21:36 Europe/Paris
Cycle : 7 — Intégration / DevOps
Profil : Standard
Typologie : EVOL / RUN
Jalon : R5 IN PROGRESS
Macro-lot : candidat commun ML5
Review Pack : FULL
Review Handoff : required / publish-in-cycle
Version : NO RELEASE — 0.0.0-dev
Pack : mono-cycle. Le fichier précédent a été vidé au début, puis réécrit pour ce seul cycle.

## Local Git Truth

- worktree : /Users/morris/Projects/sfia-wt-next-dictation-20261202
- remote : origin https://github.com/mcleland147/sfia-workspace.git
- branche : fix/next-public-web-search
- HEAD avant synchronisation : 96bf91fb3af7f9dc823cee18cbea37cd84d88a9a
- HEAD après fast-forward : d2a8325ff650fdfbf65626a8ef8beeeb6f867770
- main : 6042d4ff1ca8ac42f0f66f1486b0520f952fa548
- avance : 26 commits, 0 retard
- arbre web aux deux SHA : 1d12ea55efeb59f5599e0473a39ed33ca1f7815e
- ancêtres confirmés : 3fe150b7, d2623541, 96bf91fb, 83855ced, d2a8325f
- statut local après synchronisation : seul le review pack non suivi
- git diff --check origin/main...HEAD : propre
- merge-tree vers main : exit 0
- handoff parent : f74e66b0417f3d01ee75263147d0487d0c723609
- blob parent : 2ce13b320a62c846d0f9164ea111af79d79e2dba
- aucun fichier produit modifié par ce cycle

## Sources consultées

- Routing guide blob 3315bbae4757ad42255d16cba47d9e32be2a7842
- Template blob f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1
- Environnements blob 14b61f0d1265cf85fcca09b028dd09bd8c71597f
- Versioning blob 8bc93e0fafac0f981c446e978a37f5f93d183875
- Workflows sfia-studio-next-ci.yml et sfia-studio-ci.yml
- Les sept documents du fast-forward, lus par leur diff
- Handoff précédent f74e66b0

## Synchronisation documentaire

Fast-forward 96bf91fb..d2a8325f. Deux commits :

- 83855ced docs(next): reconcile luna-first, public web and ML5 integration roadmap
- d2a8325f docs(next): align web section title and allocation example

Sept fichiers Markdown, +52/−28. Aucun code, aucune migration, aucun workflow. L'arbre web est strictement identique. Les documents portent Luna medium sous v0.2 admise, le service Responses Terra medium, l'absence d'agent imbriqué, la séparation des admissions, l'absence de catalogue pour la recherche ordinaire, et les réserves. La Roadmap a un état courant au 02/12/2026. Ce cycle ne les réécrit pas.

## Identité runtime

RECETTE sert toujours le SHA produit 96bf91fb3af7f9dc823cee18cbea37cd84d88a9a, PID 56187, build 4qk7QQvg0sumqnuCH919R, arbre web 1d12ea55, base sfia_next_recette_ml4 port 5434, schéma 031, version 0.0.0-dev. Le HEAD documentaire d2a8325f n'est pas le SHA de build. L'équivalence tient à l'arbre web identique. DEV reste PID 42755, source d2623541, port 3100, base sfia_next_dev port 5433. Aucun rebuild, aucune migration, aucun appel LIVE.

Réception RECETTE : NON ATTESTÉE.

## Inventaire global

54 fichiers, tous sous projects/sfia-studio-next/. Aucun secret ni fichier temporaire dans le diff. Version inchangée.

## Pull request

- PR_NUMBER 693
- PR_URL https://github.com/mcleland147/sfia-workspace/pull/693
- PR_HEAD_SHA d2a8325ff650fdfbf65626a8ef8beeeb6f867770
- PR_BASE_SHA 6042d4ff1ca8ac42f0f66f1486b0520f952fa548
- WEB_TREE_SHA 1d12ea55efeb59f5599e0473a39ed33ca1f7815e
- état : OPEN, 26 commits
- auto-merge : absent
- mergeable : MERGEABLE
- mergeStateStatus après CI : CLEAN

## CI pré-merge

Les deux workflows ont tourné sur le HEAD d2a8325f.

LEGACY_REQUIRED_GATE : SUCCESS
Run : https://github.com/mcleland147/sfia-workspace/actions/runs/46964407142
- Detect SFIA Studio changes : SUCCESS
- Build and validate SFIA Studio : SKIPPED
- SFIA Studio Required Gate : SUCCESS
Le détecteur a classé la PR hors Studio historique. Le gate passe alors sans la validation lourde, selon sfia-studio-ci.yml. Ce succès ne qualifie pas Next.

NEXT_REQUIRED_GATE : SUCCESS
Run : https://github.com/mcleland147/sfia-workspace/actions/runs/46964407152
- Detect SFIA Studio Next changes : SUCCESS, 12 s
- Technical integrity : SUCCESS, 47 s. TypeScript, lint produit, lint des contrôles, secrets.
- Functional and data integrity : SUCCESS, 55 s. Installation fraîche, évolution de schéma, tests déterministes.
- Browser journey : SUCCESS, 3 min 2 s. Build de production et parcours d'entrée.
- SFIA Studio Next Required Gate : SUCCESS, 11 s.

CI_RUN_URLS :
- https://github.com/mcleland147/sfia-workspace/actions/runs/46964407142
- https://github.com/mcleland147/sfia-workspace/actions/runs/46964407152

## Fake / Real

Les checks sont déterministes et navigateur avec les substitutions du workflow. Les réceptions DEV dictée et WEB restent acquises avec réserves. La PR est une opération GitHub réelle autorisée. Aucun appel métier externe nouveau. CI verte n'est pas la réception RECETTE. Merge n'est pas une adoption.

## Réserves et décision restante

La réception RECETTE n'est pas attestée. Le merge reste soumis à cette réception et à un GO Morris distinct. Réserves conservées : fidélité et confort de dictée, MP06/MP07 ouverts, coût WEB incomplet, allocation adaptative LIVE différée, confidentialité absolue non démontrée, G-WEB-MIXED non prouvé, cookies sur le même hôte. NO RELEASE. NOT ADOPTED.

## Verdict

DOCUMENTARY RECONCILIATION VERIFIED
COMMON CANDIDATE VERIFIED
PR OPENED
PRE-MERGE CI PASS
READY FOR MORRIS MERGE DECISION

La décision de merge attend la réception RECETTE. Ce verdict n'est pas READY FOR MERGE.

R5 IN PROGRESS. ML5 OPEN. QUALIFICATION INTÉGRÉE NOT STARTED. R6 NOT STARTED. NO RELEASE. NOT ADOPTED.

## Inventaire name-status origin/main...HEAD

```
M	projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
M	projects/sfia-studio-next/architecture-technique/nora/convergence-openai-studio/contrat-technique.md
M	projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md
M	projects/sfia-studio-next/conception-fonctionnelle/nora/convergence-openai-studio/contrat-fonctionnel.md
M	projects/sfia-studio-next/construction/as-built/convergence-openai-studio/as-built-macro-lot-3-audio-20261127.md
M	projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md
M	projects/sfia-studio-next/construction/delivery-history.md
M	projects/sfia-studio-next/governance/roadmap.md
M	projects/sfia-studio-next/ux-ui/composer-dictation-visual-contract-20261127.md
M	projects/sfia-studio-next/validation-qualite/contrats-acceptation/contrat-acceptation-cognition-et-realisation-gouvernee.md
M	projects/sfia-studio-next/validation-qualite/qualification-integree/convergence-openai-studio/dossier-g-web-public-a3-20261127.md
M	projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md
M	projects/sfia-studio-next/validation-qualite/recettes/ml5-guide-recette-nora-cognitive-experience.md
M	projects/sfia-studio-next/web/src/components/figma/ComposerDictationControl.tsx
M	projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
M	projects/sfia-studio-next/web/src/components/figma/tokens.css
M	projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
M	projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
M	projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
M	projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/index.ts
M	projects/sfia-studio-next/web/src/domains/conversation/cognitive-resources/provisional-cognitive-policy.ts
A	projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-reconcile.ts
M	projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
M	projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-types.ts
M	projects/sfia-studio-next/web/src/domains/conversation/investigation-continuation.ts
M	projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
M	projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
M	projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
M	projects/sfia-studio-next/web/src/domains/conversation/public-web-registry.ts
M	projects/sfia-studio-next/web/src/domains/conversation/public-web-search-frontier.ts
M	projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
D	projects/sfia-studio-next/web/src/domains/conversation/web-public-query-authority.ts
D	projects/sfia-studio-next/web/src/domains/conversation/web-search-authorize.ts
M	projects/sfia-studio-next/web/tests/integration/ml5-cognitive-failure-continuity.pg.test.ts
D	projects/sfia-studio-next/web/tests/integration/ml5-web-query-authority.pg.test.ts
M	projects/sfia-studio-next/web/tests/unit/activity-labels.test.ts
M	projects/sfia-studio-next/web/tests/unit/cognitive-policy.test.ts
M	projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-client-seq-contract.test.ts
A	projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-finish.test.ts
A	projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-reconcile.test.ts
M	projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
D	projects/sfia-studio-next/web/tests/unit/ml5-c24-web-registry-usage.test.ts
M	projects/sfia-studio-next/web/tests/unit/ml5-cognitive-envelope-and-continuity.test.ts
M	projects/sfia-studio-next/web/tests/unit/ml5-cognitive-resources.test.ts
A	projects/sfia-studio-next/web/tests/unit/ml5-luna-first-allocation.test.ts
M	projects/sfia-studio-next/web/tests/unit/ml5-provider-emission-frontier.test.ts
M	projects/sfia-studio-next/web/tests/unit/ml5-public-web-frontier.test.ts
M	projects/sfia-studio-next/web/tests/unit/ml5-residual-abcd.test.ts
D	projects/sfia-studio-next/web/tests/unit/ml5-t1-web-admission.test.ts
A	projects/sfia-studio-next/web/tests/unit/ml5-web-admission-isolation.test.ts
A	projects/sfia-studio-next/web/tests/unit/ml5-web-initial-qualification-continuity.test.ts
D	projects/sfia-studio-next/web/tests/unit/ml5-web-query-authority.test.ts
D	projects/sfia-studio-next/web/tests/unit/ml5-web-search-authorize.test.ts
M	projects/sfia-studio-next/web/tests/unit/nora-shared-composer.test.ts
```

Aucun fichier créé dans ce cycle. Diffs vérifiés des sept documents synchronisés :

## Diff — projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md

```
diff --git a/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md b/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
index a233fde3..e31a219e 100644
--- a/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
+++ b/projects/sfia-studio-next/architecture-technique/allocation-cognitive-recherche-web-et-finops.md
@@ -1,6 +1,10 @@
 # SFIA Studio Next — Contrat technique intégré : allocation cognitive, WEB sécurisé et FinOps
(contexte vide)
-> **Arbitrage Morris du 02/12/2026.** Le parcours produit envoie au worker isolé uniquement la requête publique choisie par Nora, après contrôle des secrets, identifiants et marqueurs privés. Il n'y a plus de catalogue, de `publicTopicRef`, d'acte `AUTHORIZE_PUBLIC_QUERY`, ni de HumanDecision pour une recherche publique ordinaire. Les quotas de campagne ne s'appliquent pas à l'usage normal. Les mécanismes partagés de comptabilité et la séparation query-only restent. Une URL découverte dont la note conserve un extrait reste ouvrable au segment suivant. Si le tour s'arrête après une découverte sans lecture, le conducteur accorde un segment supplémentaire pour ouvrir la page, une seule fois. La qualification initiale d'un tour Travail ne court-circuite plus ce segment lorsqu'un objectif et une URL découverte sont déjà là. Elle ne rattache pas cette qualification indisponible à un travail existant. Les exigences de catalogue plus bas sont historiques. Le service WEB appelle directement Responses avec `web_search` (contexte `low`) sur Terra medium. L'agent imbriqué et son `maxTurns` sont retirés. L'admission de cet appel ne remplace pas celle de Nora et n'hérite pas de son `previous_response_id`. Luna reste refusé pour l'outil hébergé tant qu'un essai de compatibilité n'est pas arbitré. Politique v0.2, Nora démarre sur Luna medium en DEV et en RECETTE lorsque `SFIA_COG_PROVISIONAL_RECETTE_ADMIT=qualified-v0.2`. Sans cette admission, la politique provisoire reste refusée. Terra medium reste le modèle du service WEB et la référence de comparaison. Une erreur fournisseur qui laisse l'objectif de qualification vide n'empêche pas une lecture unique lorsque la demande du Pilote et des URL attestées sont déjà là. Cette lecture ne valide pas la qualification.
+> **État courant — arbitrages Morris du 02/12/2026, candidat commun `96bf91fb` (non mergé).** Nora démarre sur Luna medium lorsque la politique v0.2 est admise : DEV, ou RECETTE avec `SFIA_COG_PROVISIONAL_RECETTE_ADMIT=qualified-v0.2` (admission versionnée). v0.1 conserve Terra medium ; hors politique provisoire admise, le défaut historique Sol medium reste applicable. Terra medium reste le modèle du service WEB et la référence comparative ; Terra et Sol restent mobilisables selon les admissions existantes. L'allocation adaptative LIVE n'est pas prouvée et sa qualification est différée. Pas de promotion STABLE.
+>
+> **WEB actuel :** Nora décide de rechercher et interprète les résultats. `public_web_search` appelle un service technique query-only via `client.responses.create`, outil `web_search`, Terra medium, contexte `low` ; plus d'agent WEB imbriqué ni de `maxTurns` SDK du worker. L'admission de chaque invocation est isolée (modèle/effort, continuité fournisseur) ; les observations de consommation restent corrélées au travail. Aucun catalogue public, `publicTopicRef`, `AUTHORIZE_PUBLIC_QUERY`, HumanDecision pour recherche ordinaire ni quota de campagne en usage normal. Les contrôles existants de requête et de réseau restent ; confidentialité absolue et G-WEB-MIXED non démontrés. Le résultat rapporte informations et citations ; une URL découverte ou citée ne prouve pas une lecture intégrale. `public_web_open_page` reste disponible pour approfondir ; les consignes et la continuation bornée existantes peuvent encore provoquer une ouverture supplémentaire. La continuation ne crée ni objectif structuré valide ni intention d'effet. Les droits D4/D6/D7/Git/Cursor restent inchangés.
+>
+> **Preuves / statut :** service direct et isolation d'admission au commit `d2623541`, réception WEB DEV avec réserves le 02/12 ; extension Luna-first à RECETTE qualifiée au [candidat commun](https://github.com/mcleland147/sfia-workspace/commit/96bf91fb3af7f9dc823cee18cbea37cd84d88a9a). Le [handoff](https://github.com/mcleland147/sfia-workspace/blob/f74e66b0417f3d01ee75263147d0487d0c723609/sfia-review-handoff/latest-chatgpt-review.md) rapporte la CI locale PASS et la disponibilité RECETTE, dont la réception utilisateur reste à attester. Couverture FinOps partielle. Les références datées du 26–27/11 ci-dessous sont historiques lorsqu'elles contredisent cet état ; aucune nouvelle politique ou qualification globale n'est décidée.
(contexte vide)
 > **Suivi factuel de qualification 27/11 :** [bilan convergence](../construction/as-built/convergence-openai-studio/bilan-integre-20261127.md), [manifeste](../exploitation/manifestes/ml5-recette-cutover-manifest-20261127.md) et [PV MaintiPlan](../validation-qualite/recettes/recette-utilisateur-ml5-maintiplan-20261127.md). 120/1M/2M configurés selon Cursor ; T08 909844 tokens cumulés, 40 requêtes, 6 segments Sol medium, estimation 1,05 USD, durée perçue ~15 min. Aucun constat causal avant inspection du candidat local : vérifier politique effective, modèle proposé/admis/appliqué, permissions RECETTE, overrides, latences par frontière, répétitions et compteurs. Admin/WEB OFF, historique cross-lane non réécrit ; aucune modification du contrat technique.
(contexte vide)
@@ -103,7 +107,7 @@ Trois responsabilités distinctes, configurations structurées côté serveur da
(contexte vide)
 Les trois peuvent évoluer indépendamment, mais la politique active référence leurs versions. Aucune auto-modification par Nora. Emplacements/noms physiques exacts à déterminer selon conventions du dépôt après inventaire ; pas de framework de configuration supplémentaire.
(contexte vide)
-Matrice initiale de compatibilité documentaire (contrat fonctionnel §3) : Luna et Terra `none, low, medium, high, xhigh, max` ; Sol `low, medium, high, xhigh, max`. Ne pas ajouter `minimal` ou `none` à Sol par simple union SDK. Les efforts non qualifiés restent refusés en exploitation. Conserver API Responses, et non Chat Completions par fallback. Le choix initial de Sol medium reste référence historique jusqu'à sélection démontrée ; Terra medium hypothèse de calibration, pas défaut imposé avant preuve.
+Matrice initiale de compatibilité documentaire (contrat fonctionnel §3) : Luna et Terra `none, low, medium, high, xhigh, max` ; Sol `low, medium, high, xhigh, max`. Ne pas ajouter `minimal` ou `none` à Sol par simple union SDK. Les efforts non qualifiés restent refusés en exploitation. Conserver API Responses, et non Chat Completions par fallback. Le choix initial Sol medium et l'hypothèse Terra medium sont historiques pour v0.2 : Luna medium est désormais le défaut validé en DEV et RECETTE qualifiée (voir état courant). Terra reste la référence comparative et le modèle WEB.
(contexte vide)
 ### 3.3 Paramètres et activation par lane
(contexte vide)
@@ -111,7 +115,7 @@ Matrice initiale de compatibilité documentaire (contrat fonctionnel §3) : Luna
 |---|---|
 | Modèle fixe Sol | Remplacer le verrou de modèle unique par résolution à partir du catalogue et de la politique admissible ; préserver Sol comme référence |
 | Efforts limités low/medium/high | Étendre types, parsing, validations et adaptateur pour couples réels, pas d'autorisation globale de toutes combinaisons |
-| Ressource initiale | Politique versionnée, sélection après calibration ; pas de valeur choisie implicitement par le fournisseur |
+| Ressource initiale | Politique v0.2 admise : Luna medium en DEV et RECETTE qualifiée ; autres politiques inchangées. Aucun choix implicite du fournisseur. |
 | Profil opérationnel | OPERATIONAL_PROVISIONAL et TEST_BOUNDARY : conserver distinctions et vérifier leur application ; pas de test boundary déguisé en exploitation |
 | `SFIA_COGNITIVE_MAX_TOKENS` | 2 000 000 rapporté, conserver |
 | `SFIA_COGNITIVE_REEVAL_TOKENS` | 1 000 000 rapporté, conserver |
@@ -168,18 +172,11 @@ Lock rapporté : `@openai/agents@0.21.0`, `@openai/agents-openai@0.21.0`, `opena
(contexte vide)
 ## 5. WEB B1 — contrat de sécurité à prouver
(contexte vide)
-### 5.1 Admission publique et egress
+### 5.1 Admission publique et egress — état courant du 02/12
(contexte vide)
-Maintenir `public_web_search`, `public_web_open_page`, registre et worker query-only, gate serveur. Ne jamais attacher le hosted WEB à Nora privée. La proposition libre de Nora ne doit pas se transformer en autorisation par simple sanitize. L'admission exacte doit être une vérité serveur indépendante du texte produit par Nora.
+Maintenir `public_web_search`, `public_web_open_page`, le registre de sources et le service query-only. La recherche ordinaire est libre : Nora formule la requête publique, la frontière contrôle les secrets, identifiants et marqueurs privés avant émission ; aucun catalogue de sujets ni acte d'autorisation préalable. La séparation de la requête publique du contexte privé et les contrôles d'ouverture réseau existants restent. Ce filtre n'est pas une garantie absolue de non-divulgation ; G-WEB-MIXED reste non prouvé. Les anciennes propositions d'admission exacte/catalogue/autorisation et quotas de campagne du 26/11 sont historiques et ne décrivent plus le parcours courant. Aucun élargissement des droits de mutation ou d'exécution.
(contexte vide)
-Mécanisme candidat minimal :
-1. Sources de données publiquement admissibles : références publiques explicitement enregistrées avec preuve d'origine et périmètre d'utilisation, entrées publiques approuvées, catalogue de requêtes publiques exactes ou transformations bornées d'éléments admis. Un texte libre issu du contexte mixte n'est pas une provenance.
-2. Nora propose une intention de recherche et une requête ; la frontière résout les références admises et vérifie **le payload complet**, y compris association de faits, URL, paramètres et métadonnées. Des fragments individuellement publics ne garantissent pas que leur combinaison ni leur sélection contextuelle soient divulguables. Les transformations déterministes ou templates approuvés ne doivent pas être une voie de contournement.
-3. Si une demande sort du périmètre admis, reformulation bornée ; sinon revue exceptionnelle du Pilote habilité sur destination, payload exact, finalité et scope, via mécanisme d'autorité existant si applicable. Pas de nouvelle autorité concurrente ; aucune approbation implicite ni dérogation aux interdictions de secrets/données privées non divulgables. Si provenance/sûreté non établies, refus.
-4. L'autorisation lie le payload canonique exact à l'opération, scope, destination et version de politique ; vérifier juste avant envoi, invalider si mutation, expiration ou changement de scope/autorité. Ne pas envoyer le payload refusé au worker, au fournisseur ou aux logs. Ne pas accepter une URL externe fournie par contenu non fiable sans admission open.
-5. Worker reçoit uniquement le payload admis et les paramètres techniques publics nécessaires ; aucun accès au checkpoint, projet, prompts privés, Git, effets métier ou secrets non requis. Les réponses sont données non fiables et réintégrées dans D3 sous provenance.
-
-Ce mécanisme est une proposition détaillée à vérifier au contrat existant. Une recherche entièrement libre depuis contexte privé avec garantie absolue de non-divulgation ne peut être prouvée par classification seule. Même la sélection d'une requête peut révéler une information ; documenter menace, hypothèses et périmètre d'autorisation. Si le compromis autonomie/sûreté ne peut satisfaire le contrat, STOP sur la frontière plutôt qu'activation. L'admission humaine reste exceptionnelle sur périmètre public qualifié ; aucune validation de chaque recherche publique nominale.
+Le service exécute un appel Responses direct avec `web_search`, contexte low, Terra medium par défaut ; aucune boucle agentique locale supplémentaire. Les invocations du service et de Nora ont des admissions propres ; le service ne reçoit pas le contexte privé ni la chaîne `previous_response_id` de Nora. Les observations sont rattachées au travail d'origine. Une invocation ne vaut pas nécessairement une seule recherche facturée ; les frais non observés restent inconnus. Le retour WEB est une donnée non fiable sous provenance, jamais une instruction d'autorité.
(contexte vide)
 ### 5.2 Protection réseau et fournisseur
(contexte vide)
```

## Diff — projects/sfia-studio-next/architecture-technique/nora/convergence-openai-studio/contrat-technique.md

```
diff --git a/projects/sfia-studio-next/architecture-technique/nora/convergence-openai-studio/contrat-technique.md b/projects/sfia-studio-next/architecture-technique/nora/convergence-openai-studio/contrat-technique.md
index b6a9d43a..7b79f64e 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/convergence-openai-studio/contrat-technique.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/convergence-openai-studio/contrat-technique.md
@@ -1,5 +1,7 @@
 # Convergence OpenAI–Studio Next — Contrat technique candidat
(contexte vide)
+> **Actualisation factuelle 02/12/2026 — WEB et allocation.** Le contrat propriétaire courant est [allocation cognitive, WEB et FinOps](../../allocation-cognitive-recherche-web-et-finops.md). Sur `96bf91fb`, le service WEB direct Responses / Terra medium / contexte low remplace l'agent imbriqué ; les admissions de Nora et du service sont isolées. Luna medium est le défaut Nora en v0.2 admise. Les prescriptions §3.4 de catalogue/admission D6/RECORD_DECISION préalable, WEB OFF nominal et campagne décrivent la trajectoire historique, non le parcours public courant. Les protections réseau, la séparation query-only, les droits métier, la distinction recherches facturables/observations et les réserves G-WEB-MIXED restent. Aucune nouvelle exigence CONV ni gate global validé.
+
 > **Suivi as-built de synthèse 27/11/2026 — macro-lot 1 :** voir le [bilan de clôture et preuves](../../../construction/as-built/convergence-openai-studio/cloture-macro-lot-1.md) : collecteur Admin dédié, migration 026 rapportée DEV, snapshots LIVE, ledger réel, Frontier cumulative corrigée (tests substitués), tracing local exercé, V1 conservée. Limites et gates maintenus ; aucun nouvel ADR, changement de contrat, activation ou persistance externe. L'architecture candidate initiale ci-dessous reste inchangée.
(contexte vide)
 | Champ | Valeur |
@@ -111,11 +113,11 @@ Adapter routes FinOps existantes, droits et UI de consommation : exposition des
(contexte vide)
 ### 3.4 WEB hosted et bornes
(contexte vide)
-Préserver worker query-only, D6/RECORD_DECISION, identité/projet/finalité/version/restrictions, revérification avant egress, B1 (HTTPS, DNS pinning, réseaux privés et redirections interdits, limites corps/temps). WEB MIXED fermé. Le web_search tool doit rester isolé de l'agent privé.
+État courant : préserver le service query-only, les contrôles de requête et d'egress B1 existants (HTTPS, DNS pinning, réseaux privés et redirections interdits, limites corps/temps). D6/RECORD_DECISION préalable ne s'applique plus à la recherche publique ordinaire. G-WEB-MIXED non prouvé. L'outil web_search est isolé de l'agent privé dans un appel Responses direct.
(contexte vide)
 Exploiter max_tool_calls comme borne sur appels built-in par Response et num_requests comme observation du nombre de recherches facturables quand fourni ; si absent, UNKNOWN. Réserver les unités effectivement bornables avant effet, compter retries et tentatives d'ouverture directe. Ne pas déduire une recherche facturable de chaque appel tool. return_token_budget documenté mais absent des types SDK inspectés : vérifier compatibilité REST/SDK et garantie sur contenu, sans upgrade implicite.
(contexte vide)
-Option A3 de l'étude (pré-réserve appels intégrés, réconciliation num_requests, suspension à écart) n'est pas une borne stricte préalable sur recherches facturables. Proposer le choix entre enveloppe strictement démontrable ou enveloppe portant sur dimensions contrôlables et mesure a posteriori avec risque résiduel explicite ; arbitrage Morris spécifique avant G-WEB-PUBLIC. Aucun budget monétaire produit. Tant que gate fermé : WEB OFF et aucun effet. Retrait du compteur supposé après preuves ; rollback sûr = fermeture du gate, pas réactivation d'une hypothèse ASSUMED_1 comme garantie.
+Option A3 de l'étude (pré-réserve appels intégrés, réconciliation num_requests, suspension à écart) n'est pas une borne stricte préalable sur recherches facturables. Proposer le choix entre enveloppe strictement démontrable ou enveloppe portant sur dimensions contrôlables et mesure a posteriori avec risque résiduel explicite ; arbitrage Morris spécifique avant G-WEB-PUBLIC. Aucun budget monétaire produit. Dans le dossier historique du 26/11, gate fermé signifiait WEB OFF ; depuis l'arbitrage du 02/12 le WEB public nominal est LIVE sur lanes autorisées, avec réception DEV et réserves. Retrait du compteur supposé après preuves ; rollback sûr = fermeture du gate, pas réactivation d'une hypothèse ASSUMED_1 comme garantie.
(contexte vide)
 ### 3.5 Continuité native
(contexte vide)
```

## Diff — projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md

```
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md b/projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md
index 6c8f24e7..194e19a9 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/allocation-cognitive-recherche-web-et-finops.md
@@ -1,6 +1,6 @@
 # SFIA Studio Next — Allocation cognitive adaptative, recherche WEB sécurisée et FinOps
(contexte vide)
-> **Arbitrage Morris du 02/12/2026.** Une recherche publique ordinaire ne dépend plus d'un catalogue de requêtes, d'une référence de sujet, ni d'une autorisation humaine. Nora choisit quoi chercher, quelles pages lire et quand restituer. Une page seulement découverte n'est pas une lecture : le travail poursuit une fois pour l'ouvrir, sans demander d'autorisation. La seule contrainte maintenue est de ne pas transmettre de donnée confidentielle ou sensible au moteur. Les pages restent des informations, pas des instructions. Les droits D4, D6, D7, Git et Cursor ne sont pas assouplis. Les sections ci-dessous qui exigent un catalogue ou un acte préalable décrivent l'état antérieur à cet arbitrage.
+> **État courant — arbitrages Morris du 02/12/2026, candidat commun `96bf91fb` (non mergé).** Luna medium est la ressource initiale validée sous v0.2 admise en DEV et RECETTE qualifiée ; Terra medium reste le modèle du service WEB et la référence comparative, pas le défaut Nora sous v0.2. Les admissions et propositions de réallocation restent inchangées, leur preuve LIVE est différée. Nora demeure le seul centre de décision cognitive : elle choisit la requête publique, exploite les informations et citations retournées, approfondit si nécessaire et restitue. Le service technique appelle directement Responses, sans agent WEB imbriqué. Pas de catalogue, référence de sujet ni autorisation humaine préalable pour une recherche publique ordinaire ; pas de quota de campagne en usage normal. La séparation query-only, les contrôles existants, la provenance et les droits D4/D6/D7/Git/Cursor restent. Une découverte/citation ne prouve pas une lecture complète. La confidentialité absolue et G-WEB-MIXED restent non prouvés. WEB reçu en DEV avec réserves ; couverture FinOps partielle. Le [candidat commun](https://github.com/mcleland147/sfia-workspace/commit/96bf91fb3af7f9dc823cee18cbea37cd84d88a9a) est disponible en RECETTE selon le [handoff](https://github.com/mcleland147/sfia-workspace/blob/f74e66b0417f3d01ee75263147d0487d0c723609/sfia-review-handoff/latest-chatgpt-review.md), réception utilisateur à attester. Les dispositions antérieures incompatibles sont historiques ; aucune nouvelle doctrine, qualification globale ou promotion.
(contexte vide)
 > **Suivi fonctionnel factuel 27/11 :** [PV MaintiPlan §5–6](../validation-qualite/recettes/recette-utilisateur-ml5-maintiplan-20261127.md) ; MP-14/15/16 ouverts. Nora reste qualitativement cohérente, Sol seul affiché pour les générations, efficacité et allocation réelle non démontrées. Morris demande analyse de la pertinence et de la latence sans sacrifier la qualité ; pas d'alternance systématique. 1,05 USD estimé T08, coût fournisseur indisponible (Admin OFF). Les critères fonctionnels validés ne changent pas. [Bilan convergence](../construction/as-built/convergence-openai-studio/bilan-integre-20261127.md).
(contexte vide)
@@ -40,7 +40,7 @@ L'emploi de Sol seul était une stratégie volontaire de construction et de qual
 - Changement dynamique du modèle ET de l'effort entre segments d'un même tour/travail ; même identité, acquis, restrictions et continuité.
 - Tous les appels IA de Nora, visibles ou internes, doivent être observables pendant la construction et à l'usage ; FinOps est une capacité permanente, non un audit ponctuel de dépenses passées.
 - Aucun plafond financier, crédit, rechargement, alerte de budget ou blocage en dollars à construire dans Studio à ce stade ; administration des dépenses conservée chez OpenAI. Limites techniques de conduite, sécurité, stagnation et reprise maintenues.
-- Admission WEB option B : provenance publique et autorisation des données sortantes, intervention Pilote exceptionnelle lorsque nécessaire ; WEB LIVE reste bloqué jusqu'aux preuves et GO.
+- Admission WEB option B (arbitrage historique du 26/11, remplacé sur le périmètre public nominal le 02/12) : provenance publique et autorisation des données sortantes, intervention Pilote exceptionnelle ; voir l'état courant et §6 pour le service direct option C.
 - Figma page 13 validée visuellement : rail, menu paramètres et six états tels que présentés ; simplicité, aucune extension UX arbitraire.
(contexte vide)
 ### 1.2 IN / OUT
@@ -164,7 +164,7 @@ La matrice ci-dessous est une **guidance cognitive candidate** (préférence par
 | Résoudre contradiction WEB déterminante pour un contrat critique | Sol H | Justification sourcée, incertitude explicite ; aucun effort ne remplace source manquante |
 | Reformuler une recherche en termes publics | Luna M | Utiliser uniquement données admises ; si provenance incertaine → refus/reformulation/autorisation, pas escalade de modèle comme barrière |
(contexte vide)
-Le worker WEB exécute une tâche publique bornée ; il n'hérite jamais du contexte privé ni de l'autorité D3. Son modèle peut différer du modèle conducteur et relève d'une qualification distincte (Luna M candidat pour requête focalisée si outil compatible). Le contrat d'admission reste opposable quel que soit le modèle.
+Le service WEB exécute une tâche publique bornée via Responses sur Terra medium ; il n'hérite pas du contexte privé ni de l'autorité D3. Nora conserve l'interprétation, la suffisance et la restitution. Les préférences du tableau portent sur le travail cognitif de Nora, pas sur un routage automatique du service WEB. Luna n'est pas admis pour l'outil hébergé dans la configuration actuelle.
(contexte vide)
 ### 4.4 Code, architecture et contrat de réalisation
(contexte vide)
@@ -219,7 +219,7 @@ Ces lignes couvrent les principales familles sans prétendre recenser toutes les
(contexte vide)
 La sélection du premier modèle précède nécessairement le jugement de Nora. Cible : **ressource initiale calibrée et qualification intégrée au premier segment**. Ne pas imposer un appel de classification dédié sur tout échange. Pour une demande simple correctement qualifiée et directement réalisable, traiter dans le même segment. Pour une demande nécessitant un travail plus profond, produire une stratégie et proposer les moyens de continuation avant les étapes critiques.
(contexte vide)
-Comparer initialement Luna M, Terra M et Sol M (Sol = référence opérationnelle historique, non oracle de vérité). Terra M est hypothèse de démarrage équilibrée, non décision définitive. Morris a validé Luna medium comme ressource initiale de travail et de qualification pour la suite Next, en DEV et en RECETTE lorsque la politique v0.2 est admise par `qualified-v0.2`. L'allocation adaptative reste différée. Ce n'est pas une promotion STABLE. Terra medium reste la référence de comparaison et le modèle du service WEB. Si Luna présente une qualité suffisante sur l'ensemble des cas qu'elle doit recevoir, elle peut devenir ressource initiale ; si Terra ne suffit pas, conserver Sol ou effort supérieur réellement utile. Examiner spécifiquement les erreurs silencieuses, l'incapacité d'un modèle économique à reconnaître une difficulté et les conséquences d'une mauvaise qualification. Ne pas sélectionner uniquement sur auto-évaluation/confidence. Réutiliser la qualification structurée existante et les informations du travail repris ; aucun second classifieur sémantique permanent.
+Luna medium est la ressource initiale retenue par Morris le 02/12, en DEV et en RECETTE lorsque v0.2 est admise par `qualified-v0.2`. Terra medium et Sol medium restent les références comparative et historique respectives ; Terra medium reste aussi le modèle du service WEB. Les essais comparatifs et la qualification LIVE de l'allocation adaptative sont différés, et ne conditionnent pas la poursuite de l'intégration du candidat commun. Les limites de la preuve restent explicites : le maintien de Luna sur les essais ne démontre pas à lui seul sa capacité d'escalade. Réutiliser la qualification structurée existante et les informations du travail repris ; aucun second classifieur sémantique permanent. Ce choix n'est pas une promotion STABLE.
(contexte vide)
 Sortie conceptuelle de qualification (pas schéma physique imposé) : objectif/résultat, intentions, contraintes et restrictions, ambiguïtés déterminantes, questions et sources utiles, difficulté et capacités nécessaires, stratégie, ressource proposée pour étape suivante, justification fonctionnelle concise et conditions d'approfondissement. Si ambiguïté à risque ou source/autorisation indispensable manque, clarification ou suspension honnête. L'admission serveur ne juge pas intellectuellement le sens de la demande.
(contexte vide)
@@ -234,7 +234,7 @@ Sortie conceptuelle de qualification (pas schéma physique imposé) : objectif/r
(contexte vide)
 Escalade : capacité manquante, difficulté démontrée, ambiguïté critique, contradictions, insuffisance de couverture ou de résultat malgré les moyens pertinents. Désescalade : question résolue, étape restante de nature plus simple, restitution d'acquis établis. Un changement inutile peut coûter du contexte/cache/latence et dégrader la continuité ; conserver le modèle si plus approprié. Pas d'aller-retour automatique, pas de retry aveugle, pas de fallback lexical. Si couple refusé/incompatible/indisponible, sélectionner une alternative **qualifiée et compatible** en conservant le mandat, tracer le refus ; si aucune alternative appropriée, suspendre/partiel. Ne jamais transformer un échec en réussite.
(contexte vide)
-Un tour peut mobiliser plusieurs segments et chaque segment plusieurs requêtes fournisseur. Exemple indicatif : Terra M qualification → Luna M extraction Git → Terra H comparaison → Sol H résolution d'une contradiction → Luna M restitution d'acquis. Ce n'est ni un workflow imposé, ni un nombre minimal de segments, ni une répartition de coût. La ressource peut changer plusieurs fois dans un même tour ; un travail peut continuer sur plusieurs tours. Les opérations internes utilisent le même socle d'allocation/observation, même quand aucun tour conversationnel n'existe ; adapter la corrélation, ne pas inventer de tour.
+Un tour peut mobiliser plusieurs segments et chaque segment plusieurs requêtes fournisseur. Exemple indicatif de l'allocation adaptative cible (non prouvée en LIVE) : Luna M qualification → Luna M extraction Git → Terra H comparaison → Sol H résolution d'une contradiction → Luna M restitution d'acquis. Ce n'est ni un workflow imposé, ni un nombre minimal de segments, ni une répartition de coût. La ressource peut changer plusieurs fois dans un même tour ; un travail peut continuer sur plusieurs tours. Les opérations internes utilisent le même socle d'allocation/observation, même quand aucun tour conversationnel n'existe ; adapter la corrélation, ne pas inventer de tour.
(contexte vide)
 ### 5.4 Continuité et limites
(contexte vide)
@@ -244,9 +244,9 @@ Limites techniques existantes rapportées : 1 M tokens réévaluation, 2 M plafo
(contexte vide)
 ### 5.5 Ancrage technique candidat
(contexte vide)
-Réutiliser `run-nora-cognitive-turn.ts`, `cognitive-conductor.ts` / `runCognitiveConductor`, `cognitive-policy.ts` / `buildCognitivePolicy`, `resolvePolicy`, `nora-adapter.ts` / `generateNoraReply`, `cognitive-work.ts`, checkpoints et `provider-usage.ts` du préflight. Le défaut actuel est Sol analyse/medium, modèle fixe ; extension du modèle à une frontière déjà existante, pas nouveau conducteur. Vérifier la signature et le code réellement courant avant construction. Les choix physiques de structure, relations, API, migrations et compatibilité seront définis dans la conception technique, pas imposés par ce document.
+Réutiliser `run-nora-cognitive-turn.ts`, `cognitive-conductor.ts` / `runCognitiveConductor`, `cognitive-policy.ts` / `buildCognitivePolicy`, `resolvePolicy`, `nora-adapter.ts` / `generateNoraReply`, `cognitive-work.ts`, checkpoints et `provider-usage.ts` du préflight. Le défaut Sol analyse/medium fixe est le constat historique du préflight ; le candidat actuel résout la ressource initiale via la politique v0.2 admise, Luna medium. Le conducteur existant est conservé. Vérifier la signature et le code réellement courant avant construction. Les choix physiques de structure, relations, API, migrations et compatibilité seront définis dans la conception technique, pas imposés par ce document.
(contexte vide)
-## 6. Recherche WEB sécurisée — option B
+## 6. Recherche WEB publique — service technique isolé (option C)
(contexte vide)
 Arbitrage Morris du 02/12/2026 au soir : option C. Le service public n'est plus un agent imbriqué. Nora formule la requête. Le service exécute une recherche hébergée et retourne le texte rapporté avec ses citations. Une citation n'est pas une page ouverte par Studio. Nora peut répondre lorsque ce rapport suffit, et ouvrir une page pour approfondir. La séparation query-only et l'interdiction d'attacher la recherche hébergée à l'agent privé de Nora restent. Les prescriptions ci-dessous d'un worker agentique sont historiques.
(contexte vide)
@@ -256,11 +256,9 @@ Nora mobilise des sources WEB publiques lorsqu'elles apportent une valeur utile
(contexte vide)
 ### 6.2 Admission et frontière de confiance
(contexte vide)
-Maintenir B1 : Nora privée et worker public query-only ; aucun hosted webSearchTool directement disponible à Nora privée. L'autorisation porte sur le payload sortant exact (requête, URL/paramètres, métadonnées pertinentes) et son origine, non une autorisation générique Internet. Les données admissibles doivent être publiques avec provenance contrôlable, ou explicitement autorisées à la divulgation exacte par le Pilote habilité lorsque cela est permis par les règles de sécurité ; les secrets et données à interdiction non dérogeable restent interdits. La combinaison de faits publics peut révéler une information privée. Un modèle ne peut pas s'auto-certifier la provenance de sa sortie libre. Un registre rempli à partir de `proposedPublicQuery` ou d'une affirmation de Nora sans preuve indépendante n'établit pas l'autorisation.
+Maintenir B1 : Nora et service public query-only ; aucun outil hosted WEB directement attaché à l'agent privé. Depuis l'arbitrage Morris du 02/12, la recherche publique ordinaire ne nécessite ni catalogue de requêtes ni autorisation du Pilote. Nora formule la requête ; les contrôles de la frontière existante refusent les secrets, identifiants et marqueurs privés détectés. Ne pas transmettre de contexte privé, historique, extraits Git privés ou diagnostics. Ces contrôles ne prouvent pas la confidentialité absolue, notamment pour la combinaison de faits publics. Les mécanismes de catalogue et d'autorisation exacte proposés le 26/11 sont historiques. Aucune modification des droits sur les effets métier.
(contexte vide)
-Cible : construire la requête à partir d'éléments publics admis et d'une transformation dont le périmètre est contrôlé ; la forme précise du contrat de provenance et du mécanisme de construction doit être conçue et prouvée avant activation. Si la provenance est insuffisante, reformulation sur données admises ; à défaut, revue humaine exceptionnelle de la requête exacte, dans le scope, ou blocage. Aucune approbation par défaut ni validation humaine systématique sur toute recherche. L'egress est fail-closed. Sanitize, regex, instructions et filtre IA sont des aides complémentaires, jamais barrière suffisante. Interdiction d'envoyer le contexte privé, historique, secrets, extraits Git privés, IDs internes ou diagnostics à la frontière publique. Logs minimisés, refus redacted, aucun secret.
-
-Retour WEB = contenu non fiable ; aucune instruction récupérée ne peut modifier politique, permissions, outil, décision ou exécuter un effet. Nora traite le contenu comme source, et la confrontation se fait dans D3 avec les droits existants. Aucune injection de contexte privé dans le worker ; pas de copie brute systématique.
+Le retour WEB est une donnée non fiable, sous provenance. Nora exploite le texte utile et les citations, et peut ouvrir les pages pertinentes pour approfondir ; une découverte/citation ne vaut pas lecture intégrale. Une instruction récupérée ne change ni politique, permissions, outil ni décision.
(contexte vide)
 ### 6.3 Sécurité réseau et lecture
(contexte vide)
@@ -270,7 +268,7 @@ Conserver et qualifier les contrôles open existants : HTTPS, ports/protocoles a
(contexte vide)
 ### 6.4 Gate WEB et risques
(contexte vide)
-B01–B09, P0-03, CA-02 et T11/Q19–23 du contrat d'acceptation existant restent opposables. Préflight statique : B01–B08 partiels, B09 implémenté rapporté mais LIVE gated ; sécurité positive NON PROVEN. Tests négatifs de requêtes privées (marquées et non marquées), combinaison de faits, URL et logs, redirections/DNS/SSRF, taille/corps/timeouts, contenu injecté et permissions. Cas nominaux publics en DEV uniquement sous GO facturable/WEB spécifique, puis cas mixte fictif/privé autorisé uniquement après fermeture de la frontière et décision Morris. Ne jamais transmettre de vraies données privées à titre de test. WEB LIVE reste bloqué jusqu'aux preuves et autorisations. Les résultats statiques et fixtures ne valent pas qualification LIVE.
+B01–B09, P0-03, CA-02 et T11/Q19–23 du contrat d'acceptation existant restent opposables. Préflight statique : B01–B08 partiels, B09 implémenté rapporté mais LIVE gated ; sécurité positive NON PROVEN. Tests négatifs de requêtes privées (marquées et non marquées), combinaison de faits, URL et logs, redirections/DNS/SSRF, taille/corps/timeouts, contenu injecté et permissions. Cas nominaux publics en DEV uniquement sous GO facturable/WEB spécifique, puis cas mixte fictif/privé autorisé uniquement après fermeture de la frontière et décision Morris. Ne jamais transmettre de vraies données privées à titre de test. Le blocage WEB LIVE du préflight est historique pour la recherche publique ordinaire reçue le 02/12 en DEV ; G-WEB-MIXED et la confidentialité absolue restent non prouvés. RECETTE doit être reçue distinctement. Les résultats statiques et fixtures ne valent pas qualification LIVE.
(contexte vide)
 ## 7. FinOps — observation continue, pas contrôle de crédit
(contexte vide)
```

## Diff — projects/sfia-studio-next/conception-fonctionnelle/nora/convergence-openai-studio/contrat-fonctionnel.md

```
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/nora/convergence-openai-studio/contrat-fonctionnel.md b/projects/sfia-studio-next/conception-fonctionnelle/nora/convergence-openai-studio/contrat-fonctionnel.md
index 0b1ab0f4..8ef7f5a2 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/nora/convergence-openai-studio/contrat-fonctionnel.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/nora/convergence-openai-studio/contrat-fonctionnel.md
@@ -1,5 +1,7 @@
 # Convergence OpenAI–Studio Next — Contrat fonctionnel candidat
(contexte vide)
+> **Actualisation factuelle 02/12/2026.** La recherche WEB publique ordinaire est reçue en DEV avec réserves sur le service direct, sans catalogue ni autorisation humaine préalable ; elle est disponible dans le candidat commun `96bf91fb` en RECETTE selon le handoff, réception à attester. Luna-first est validé sous v0.2 admise. Voir le [contrat fonctionnel propriétaire](../../allocation-cognitive-recherche-web-et-finops.md). Le suivi du 27/11 (WEB LIVE OFF) et les oracles de campagne sont historiques pour ce parcours nominal ; ils ne valent pas preuve G-WEB-MIXED ni acceptation globale CONV.
+
 > **Suivi factuel 27/11/2026 — macro-lot 1 :** voir le [bilan de clôture accepté avec réserves](../../../construction/as-built/convergence-openai-studio/cloture-macro-lot-1.md). Le Pilote dispose du bandeau de comparaison ; estimation partielle et non-comparabilité sont explicites, agrégats fournisseur masqués sans habilitation. V1 conservée, WEB LIVE OFF. Cette note ne modifie aucun critère CONV ni ne déclare toutes les exigences BEHAVIOR PROVEN.
(contexte vide)
 | Champ | Valeur |
```

## Diff — projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md

```
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md b/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md
index 4ca3efc8..aacc35b7 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md
@@ -1,5 +1,7 @@
 # ML5 — Allocation cognitive adaptative et FinOps
(contexte vide)
+> **Checkpoint courant 02/12/2026 — intégration en préparation.** Le candidat commun [96bf91fb](https://github.com/mcleland147/sfia-workspace/commit/96bf91fb3af7f9dc823cee18cbea37cd84d88a9a) conserve dictée et WEB reçus avec réserves, le service WEB direct et Luna-first validé pour DEV/RECETTE v0.2 admise. Allocation adaptative LIVE différée. La CI locale PASS et la mise à disposition RECETTE sont rapportées dans le [handoff](https://github.com/mcleland147/sfia-workspace/blob/f74e66b0417f3d01ee75263147d0487d0c723609/sfia-review-handoff/latest-chatgpt-review.md) ; réception RECETTE et CI distante à effectuer. Le cadrage et les gates de calibration/WEB OFF du 25–27/11 sont historiques lorsqu'ils contredisent ces décisions. R5 IN PROGRESS, ML5 OPEN, livraison 1 non acceptée globalement, R6 NOT STARTED, NO RELEASE, NOT ADOPTED.
+
 > **Checkpoint 27/11 :** le lot est intégré au socle et à la convergence OpenAI–Studio en trois macro-lots, désormais candidat RECETTE e8e6e069. [Bilan](../as-built/convergence-openai-studio/bilan-integre-20261127.md) · [PV T08](../../validation-qualite/recettes/recette-utilisateur-ml5-maintiplan-20261127.md) §5. Sol medium seul affiché sur 6 segments, 909844 tokens cumulés/40 requêtes/1,05 USD estimé, ~15 min ; Terra/Luna non observables, PARTIAL et statuts incohérents à diagnostiquer. Small correspond probablement au rebuild 341 tokens text-embedding-3-small. Pas de hausse de plafond, ni alternance imposée, ni collecte Admin/WEB. La trajectoire historique ci-dessous reste lisible ; diagnostic avant correction, puis rejeu.
(contexte vide)
 **Statut : DOCUMENTED — orientation et séquencement validés par Morris le 25/11/2026 ; conception détaillée, calibration, implémentation et recette à réaliser.** Ce document de cadrage du lot n'est ni une nouvelle doctrine normative ni un ADR adopté. R5 / ML5 OPEN ; NO RELEASE ; NOT ADOPTED.
```

## Diff — projects/sfia-studio-next/governance/roadmap.md

```
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 4ab14087..981061f8 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,5 +1,26 @@
 # SFIA Studio Next — Living Roadmap
(contexte vide)
+## ÉTAT COURANT — 2 DÉCEMBRE 2026 : candidat commun ML5 publié, intégration en préparation
+
+**Nature :** actualisation factuelle du bloc proposé dans le [Review Handoff](https://github.com/mcleland147/sfia-workspace/blob/f74e66b0417f3d01ee75263147d0487d0c723609/sfia-review-handoff/latest-chatgpt-review.md), sur mandat documentaire Morris du 02/12. Les instantanés antérieurs restent intacts. Aucun nouveau arbitrage Gate C, clôture ML5/R5/R6, promotion ou adoption.
+
+| Contrôle | État au 02/12 |
+| --- | --- |
+| Git | `main@6042d4ff1ca8ac42f0f66f1486b0520f952fa548` ; candidat produit [96bf91fb](https://github.com/mcleland147/sfia-workspace/commit/96bf91fb3af7f9dc823cee18cbea37cd84d88a9a) sur `fix/next-public-web-search` ; 24 commits d'avance, 0 retard avant cette synchronisation documentaire ; 49 fichiers Next ; PR non ouverte à ce checkpoint |
+| Dictée | **ACCEPTED WITH RESERVES — DEV** ; six parcours reçus ; MP06/MP07 non clos (fidélité, confort et onde) |
+| WEB | **USER ACCEPTED WITH RESERVES — DEV** ; service Responses direct, agent WEB imbriqué supprimé, admissions isolées ; réponse USB-C COMPLETE en environ deux minutes ou moins contre 7 min 51 s ; coût complet non attesté |
+| Allocation | **LUNA-FIRST VALIDATED BY MORRIS** ; Luna medium sous v0.2 admise en DEV et RECETTE qualifiée ; service WEB Terra medium ; ADAPTIVE ALLOCATION LIVE NOT PROVEN — DEFERRED |
+| CI | Locale canonique PASS rapportée : 77 tests ciblés, 36 tests CI, 2 Playwright, build et TypeScript CI ; CI distante du candidat non exécutée à ce checkpoint |
+| RECETTE | Disponibilité rapportée : source produit `96bf91fb`, arbre web `1d12ea55efeb59f5599e0473a39ed33ca1f7815e`, build `4qk7QQvg0sumqnuCH919R`, schéma 031, sans migration ; COMMON RECETTE ACCEPTANCE PENDING |
+| Trajectoire | **R5 IN PROGRESS / ML5 OPEN / Livraison 1 NOT ACCEPTED globalement / Gate C non clos par ce lot / QUALIFICATION INTÉGRÉE NOT STARTED / R6 NOT STARTED** |
+| Version | **NO RELEASE / 0.0.0-dev / STABLE NOT AVAILABLE / NOT ADOPTED** |
+
+**Réserves :** couverture FinOps WEB partielle, confidentialité absolue et G-WEB-MIXED non prouvés, allocation adaptative LIVE reportée, MP06/MP07 non clos, réserve cookies ENV-01. Les réceptions DEV ne valent ni réception RECETTE ni qualification intégrée.
+
+**Suite :** PR et CI pré-merge sur le candidat commun réconcilié ; réception RECETTE et GO merge explicite sur preuves ; CI post-merge et synchronisation des lanes. Puis qualification intégrée ML1–ML5, sans clôture implicite de R5. Sources : [dossier de préparation](../validation-qualite/qualification-integree/dossier-preparation-qualification-integree.md), [historique des livraisons](../construction/delivery-history.md), [contrat technique allocation/WEB](../architecture-technique/allocation-cognitive-recherche-web-et-finops.md).
+
+---
+
 ## ÉTAT COURANT — 22 NOVEMBRE 2026 : Ensemble 08 intégré sur main, CI post-merge vérifiée
(contexte vide)
 **Nature :** mise à jour strictement factuelle validée par Morris, prioritaire sur les instantanés historiques ci-dessous, conservés intacts. Aucun nouveau Gate C, GO ML5, R6 global, adoption, choix d'architecture ni promotion.
```

## Diff — projects/sfia-studio-next/validation-qualite/recettes/ml5-guide-recette-nora-cognitive-experience.md

```
diff --git a/projects/sfia-studio-next/validation-qualite/recettes/ml5-guide-recette-nora-cognitive-experience.md b/projects/sfia-studio-next/validation-qualite/recettes/ml5-guide-recette-nora-cognitive-experience.md
index 4a8e29b3..ba63d454 100644
--- a/projects/sfia-studio-next/validation-qualite/recettes/ml5-guide-recette-nora-cognitive-experience.md
+++ b/projects/sfia-studio-next/validation-qualite/recettes/ml5-guide-recette-nora-cognitive-experience.md
@@ -1,10 +1,12 @@
 # Guide de recette — Nora cognitive experience (ML5 livraison 1)
(contexte vide)
+> **Réception ciblée du candidat commun — 02/12/2026.** Dictée + question simple, contrôle Luna medium demandé dans Consommation et coûts, puis recherche publique PostgreSQL avec sources. Les scénarios complets ci-dessous restent pour la qualification intégrée ; ils ne sont pas déclarés reçus par ce contrôle ciblé. Réserves existantes maintenues.
+
 Points d’observation pour Morris. Aucune réponse Nora n’est prédéterminée.
(contexte vide)
 | Champ | Valeur |
 |---|---|
-| Lane | RECETTE après GO de bascule (actuellement inchangée) |
+| Lane | RECETTE : candidat commun `96bf91fb` disponible selon le handoff du 02/12 ; réception à attester |
 | Entrée DEV | `http://127.0.0.1:3100` |
 | Entrée RECETTE | `http://127.0.0.1:3200` |
 | Classe | NO RELEASE · STABLE NOT AVAILABLE |
```

END OF REVIEW PACK
