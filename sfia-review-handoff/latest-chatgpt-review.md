# Review Pack FULL — consolidation corrective du socle contractuel

Date : 29 novembre 2026
Cycle : 8 — Delivery / implémentation
Typologie : RUN — correction bornée
Profil : Critical
Produit : SFIA Studio Next
Livraison : R5 / ML5 / Livraison 2 / Lot 1 / cycle 1 correctif
Version technique : 0.0.0-dev
Classe : NO RELEASE
Lane : DEV uniquement
Verdict proposé : READY FOR REVIEW
Adoption : NOT ADOPTED
CI : NOT RUN — BY MANDATE
Ce verdict n'est pas READY FOR REAL, ni l'acceptation du lot 1, ni l'acceptation de ML5.

## 1. Mandat

Morris autorise la régularisation de `web/scripts/db-migrate.sh` pour la migration 030, la consolidation des écarts de la revue de `0c2c50a0`, un push DEV fast-forward, puis ce handoff. Le cycle 2 n'est pas engagé. Aucune PR, aucun merge, aucune promotion, aucun tag.

## 2. Git Truth

Dépôt : `mcleland147/sfia-workspace`
Worktree : `/Users/morris/Projects/sfia-wt-next-ml5-20261123`
Branche : `sfia/next-ml5-integrated-delivery-20261123`

Entrée observée, identique au distant :

- HEAD `0c2c50a014c7cdc46a33494f382990a62dab8ea7`
- tree `426920c230c4ecd9dbc4742ca0f0325d5596e1b2`
- parent `61976b98be2dfdfb92e9639e2fb10c51caa3276f`
- `origin/main` et base commune `997897fd7cf914771e7d08e8030dc7123fab7d25`
- statut : seuls `.tmp-sfia-review/` et `projects/sfia-studio-next/web/.tmp-sfia-review/` étaient non suivis

Sortie publiée, fast-forward, deux commits sur cette base :

- `c3f618796ced117008be1d67cb7ec4d6ee07ef2c` — `fix(next): enforce realization contract continuity and authority`
- HEAD final `ebbed5139ef08f80cb187212843044a545a6f40d`
- tree final `0d25925b0f3531595f2e6dc88ac694578e1c827e`
- parent du HEAD `c3f618796ced117008be1d67cb7ec4d6ee07ef2c`
- message du HEAD : `test(next): prove closure races and a second realization refusal`
- distant vérifié : `origin` pointe sur `ebbed5139ef08f80cb187212843044a545a6f40d`
- ahead/behind : 0/0
- PR ouvertes sur la branche : aucune
- runs Actions sur `c3f61879` et `ebbed513` : aucun

Le second commit n'ajoute que les deux preuves qui manquaient après le premier push : clôture contre versionnement, et refus d'une seconde tentative sur la version courante déjà réalisée. Aucun force-push. Aucun rebase.

Handoff d'entrée : branche `sfia/review-handoff`, `a7c92148c141180c167410455dfcd4e768084c0e`, blob `29d4c803ee52bf8834fae71f5168ad5d9fdd5cf4`. Ce pack remplace ce cycle. Il ne lui est pas ajouté.

## 3. Sources lues

Méthode à `main@997897fd` : routage Next, template v2.6, modèle d'exploitation, garde-fous. Conception v0.5 `159ffa76e24bd0573e2f8a7328304bf11a40505b` sur `04c3f579`, notamment la continuité, les nouvelles tentatives et l'autorité d'exécution. Handoff `a7c92148` confronté au code `0c2c50a0`. Code du socle : schéma, migration 030, script de migration, continuité, contrat, empreinte, qualification serveur, mandat, pont Nora, préparation, claim, autorité, routes de réalisation, décisions humaines, tests de continuité et de dispatch.

Le document directeur v0.5 n'est pas modifié. `service.ts` n'est pas modifié : la qualification conversationnelle ne porte pas encore d'identifiant d'origine structuré. Aucune classification lexicale n'a été ajoutée.

## 4. ENV-01 et version

DEV : application `127.0.0.1:3100`, PostgreSQL `127.0.0.1:5433`, bases `sfia_next_dev` et `sfia_next_e2e`, conteneur `sfia-next-dev-pg`. RECETTE : `127.0.0.1:3200`, processus inchangé, PostgreSQL 5434 non migré, non redémarré, non reconfiguré. `/login` répond 200 sur 3100 et 3200 après le build.

Build disque de ce cycle : `JkNZ_DMkhvO11IpyctKvT`. Le processus qui écoute 3100 n'a pas été redémarré. Un build disque ne prouve pas l'identité du processus servi.

`schemaRevision` est la constante déclarative `031_realization_continuity_operations`. Elle n'observe pas PostgreSQL. Le test de dispatch lit en plus `closure_decision_id` et `operation_id` sur la base réellement connectée. Version produit inchangée : `0.0.0-dev`.

## 5. Écarts

### A. READY

Attendu : toute qualification READY réelle refuse une version qui n'est plus la version courante, y compris une requalification, sans modifier son état.

Défaut initial, reproduit avant correction sur `sfia_next_e2e` : `qualifyTechnicalContractReadyServerSide` a promu une V1 DRAFT historique au statut READY alors que V2 existait. La route API appelle cette fonction, pas `markTechnicalContractReady`.

Cause : les deux mises à jour READY ne vérifiaient pas la version maximale, et la vérification qui existait ailleurs n'était pas sous le même verrou que l'écriture.

Correction : `commitContractReady` prend le verrou de réalisation du projet, relit la ligne, et n'écrit rien si la version n'est plus maximale ou si l'empreinte a changé. Les deux chemins propriétaire l'appellent après les contrôles d'investigation, de sources, d'empreinte et de révision cognitive. Le corps client n'est pas la source de la préparation.

Test : le handler POST réel de `contracts/[contractId]/ready`. V1 courante promue. V1 historique DRAFT refusée, statut et readiness inchangés. V1 déjà READY non réécrite. Barrière `beforeReadyLock` : V2 est créée avant la prise du verrou, puis READY est refusé.

Preuve : `realization-continuity-corrective.pg.test.ts`, 7 tests PASS, dont ces quatre comportements. Statut : BEHAVIOR PROVEN sur ce handler et cette base. Réserve : le processus 3100 ne sert pas encore ce code.

### B. Cycle de vie

Attendu : une révision préparatoire reste possible. Un contrat dont une réalisation a réellement commencé ne devient pas le support d'une autre mission. Une nouvelle réalisation exige un nouveau contrat. Un refus avant effet n'est pas une réalisation.

Défaut initial : une clé unique de préparation pouvait être révisée sans distinguer révision et réalisation déjà engagée.

Cause : la posture des tentatives Cursor n'était pas consultée au moment du versionnement.

Correction : les tentatives Cursor de la clé sont classées. `AMBIGUOUS` bloque comme effet incertain. `DISPATCHED` bloque comme effet réservé. `COMPLETED`, `FAILED`, `CONFLICT`, ou une trace d'envoi, bloque comme réalisation exécutée. `AUTHORIZED` peut encore être versionné, ce qui rend l'ancien mandat inapplicable au claim. `PREPARED` bloque une seconde tentative. `CANCELLED` sans envoi ne bloque pas une nouvelle préparation. Le pont Nora, si une clé existe et qu'aucune origine n'est fournie, bloque ces postures au lieu de créer une version. Une opération rejouée dont le résultat n'est plus applicable n'est pas présentée comme le nouveau brouillon.

Test : révision préparatoire toujours couverte par la suite de continuité. Refus humain avant effet sans second dispatch, couvert par la suite précédente rejouée. Nouveau contrat après exécution refusé sur la même clé. Nouvelle `correlationKey` sur la version courante READY, après une tentative exécutée de cette clé, refusée avec le message de seconde réalisation. Demande sans référence : le pont bloque, le service n'invente pas d'origine.

Statut : BEHAVIOR PROVEN pour le versionnement et la préparation. KNOWN GAP : la qualification sémantique qui choisirait elle-même le nouveau contrat reste au cycle 2. `service.ts` n'a pas été modifié.

### C. Idempotence

Attendu : la même opération retrouve son résultat, même s'il n'est plus courant. Un autre contenu, un autre contrat ou une autre cible avec la même identité est un conflit. Aucune version parasite.

Défaut initial, reproduit avant correction : V1 contenu A sans identité d'opération, opération X contenu A renvoyée UNCHANGED sans être mémorisée, opération Y contenu B créant V2, puis rejeu de X créant V3.

Cause : l'identité n'était écrite que sur la ligne de version créée. Une opération sans nouvelle version disparaissait.

Correction : table `realization_continuity_operations`, unique par projet et opération. Elle conserve le contrat résultat, la clé, l'empreinte, le prédécesseur, les références correctives et la nature. Le rejeu compare ces données. L'égalité renvoie `REPLAYED`, avec `applicable` vrai seulement si cette version est encore la version maximale. Une divergence est `CONFLICT`. Les lignes historiques qui portaient déjà `continuity_operation_id` restent honorées si la clé et l'empreinte concordent. Aucun historique incomplet n'est reconstruit.

Test : rejeu tardif de X après V2 renvoie la version 1, `applicable` faux, et les versions restent 1 et 2. Même opération avec un autre contenu, ou une autre clé, en conflit. Rejeu d'une opération déjà portée par une version, et rejeu concurrent, couverts par la suite de continuité rejouée.

Statut : BEHAVIOR PROVEN pour ce scénario. Limite : le registre mémorise l'opération, il ne devient pas une seconde autorité de contrat. Le contrat reste la ligne `technical_contracts`.

### D. Filiation

Attendu : contrat d'origine exact, version exécutée, tentative Cursor de cette version, même projet, même Pilote. Un dossier présent est vérifié. Un dossier absent reste absent. L'origine ne change pas entre les versions.

Défaut initial : l'existence de la tentative dans le projet et pour le Pilote ne prouvait pas qu'elle portait ce contrat.

Cause : le contrôle s'arrêtait à l'existence, au projet et au Pilote.

Correction : la tentative doit être `CURSOR_EXECUTION`, porter l'identifiant, la clé, la version et l'empreinte du contrat d'origine, et avoir la posture exécutée. Une tentative Git, une tentative d'un autre contrat, un autre projet ou un autre Pilote est refusée. Un correctif sans tentative est `AMBIGUOUS`. Les versions suivantes ne peuvent pas changer `correctsContractId` ni `originAttemptId`. `originDossier` vaut `VERIFIED` seulement si une ligne `realization_handoffs` existe pour cette tentative. Aucune ligne n'est inventée.

Test : correctif lié à la tentative terminée, même intervention, dossier `ABSENT`. Après insertion d'un dossier, le second correctif lit `VERIFIED` et le nombre de dossiers reste 1. Changement d'origine refusé. Autre contrat, autre projet, kind Git refusés.

Statut : BEHAVIOR PROVEN pour une tentative `COMPLETED`. Le code place aussi `FAILED` et `CONFLICT` au même rang exécuté. Ce rang n'a pas de test séparé pour `FAILED`.

### E. Concurrence et autorité

Attendu : un ordre unique entre versionnement, clôture, READY, préparation, autorisation, claim et dispatch. La clôture est un acte du Pilote. Elle n'annule pas une réalisation active. Le verrou n'est pas tenu pendant un appel externe.

Correction : `lockRealization` est un verrou transactionnel advisory sur `projet:realization`. Il est pris dans la transaction de chaque mutation et relâché à sa fin. La clôture insère une `HumanDecision` de kind `REALIZATION_INTERVENTION_CLOSURE`, puis écrit `CLOSED` et `closure_decision_id`. Une seconde clôture retrouve la même décision. Une tentative `PREPARED`, `AUTHORIZED`, `DISPATCHED` ou `AMBIGUOUS` empêche la clôture et n'est pas annulée. L'autorisation relit la version maximale avant la décision humaine. Le claim relit version, statut READY et empreinte dans la même transaction que le passage à `DISPATCHED`. L'appel scripté reste après cette transaction. Une version historique renvoie un claim vide, donc pas d'envoi.

Test : clôture pendant `PREPARED` refusée. Deux clôtures concurrentes, une seule décision. Clôture d'un autre Pilote, 404. Barrière `beforeVersionLock` : la clôture est commise pendant que la nouvelle version attend, puis la version est refusée et la version 1 reste seule. Versionnement contre autorisation : le dispatch de l'ancienne tentative échoue et elle reste `AUTHORIZED`. Claim et fencing : suite de dispatch rejouée, 9 tests PASS, y compris réconciliation sans nouvel envoi et ACK perdu sans redispatch.

Statut : BEHAVIOR PROVEN pour ces entrelacements. Le verrou est local à PostgreSQL. Ce n'est pas un orchestrateur distribué.

### F. Nouvelles tentatives

La même `correlationKey` reste la tentative existante. Une nouvelle clé après réservation, autorisation, exécution ou préparation active est refusée. Une préparation seulement annulée peut être suivie d'une nouvelle préparation. Aucune relance automatique n'a été ajoutée.

Statut : BEHAVIOR PROVEN par le refus de seconde réalisation et par la suite de dispatch rejouée.

### G. Schéma

Défaut initial : la constante disait `028_pilot_portfolio_organization` alors que les bases DEV étaient à 030, et le test de dispatch acceptait une expression historique `019|020|022`.

Correction : constante `031_realization_continuity_operations`. Le test exige cette chaîne exacte et l'existence des nouvelles colonnes sur la base connectée. La migration 030 n'est pas réécrite. `db-migrate.sh` applique désormais 001 puis 031. L'écart de périmètre du cycle précédent reste inscrit dans l'historique de livraison.

`git-collaboration.pg.test.ts` attend encore le littéral `018`. Il n'est pas dans le plafond d'écriture de ce cycle et n'a pas été modifié. Il échouait déjà quand la constante valait 028.

## 6. Migration 031 — contenu complet

```sql
-- Operation results for realization continuity, including replays that create no version.
-- Closure of an intervention points at the pilot decision. Historical rows stay untouched.

CREATE TABLE IF NOT EXISTS realization_continuity_operations (
  id text PRIMARY KEY,
  project_id text NOT NULL REFERENCES projects(id),
  pilot_id text NOT NULL REFERENCES pilots(id),
  operation_id text NOT NULL,
  contract_id text NOT NULL REFERENCES technical_contracts(id),
  contract_key text NOT NULL,
  fingerprint text NOT NULL,
  based_on_contract_id text,
  corrects_contract_id text,
  origin_attempt_id text,
  intervention_id text,
  operation_nature text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (project_id, operation_id)
);

ALTER TABLE realization_interventions
  ADD COLUMN IF NOT EXISTS closure_decision_id text REFERENCES human_decisions(id);
```

Preuve sur une copie restaurée de `sfia_next_dev`, base jetée ensuite : 68 contrats avant et après, agrégat d'empreintes `179579406ff611af51f841a28927c77d` inchangé, 68 `intervention_id` nuls, 0 ligne de registre inventée. Rejeu de 031 idempotent. Puis 031 appliquée à `sfia_next_dev` et `sfia_next_e2e` sur le port 5433 seulement. RECETTE non touchée. Aucune donnée historique n'a reçu d'intervention ou de filiation inventée.

## 7. Fichiers du diff

Créés :

- `projects/sfia-studio-next/web/src/db/migrations/031_realization_continuity_operations.sql`
- `projects/sfia-studio-next/web/tests/integration/realization-continuity-corrective.pg.test.ts`

Modifiés :

- `web/scripts/db-migrate.sh` — enregistre 031 et annonce `001→031`
- `web/src/db/schema.ts` — table du registre, `closureDecisionId`, constante 031
- `web/src/domains/execution/realization-continuity.ts` — verrou, registre, posture, filiation, clôture, qualification
- `web/src/domains/execution/technical-contract.ts` — READY délégué au même commit
- `web/src/domains/execution/technical-contract-server-ready.ts` — même commit, contrôles cognitifs conservés
- `web/src/domains/execution/cursor-attempt-service.ts` — posture et version courante dans la transaction
- `web/src/domains/execution/cursor-claim.ts` — version courante dans la transaction du claim
- `web/src/domains/conversation/nora-contract-bridge.ts` — blocage sans origine, rejeu non applicable non présenté comme brouillon
- tests de dispatch et de continuité ajustés
- cinq notes courtes dans les sources propriétaires autorisées, sans réécriture de la conception v0.5

Premier commit : 17 fichiers, +1463 / −206. Second commit : le test correctif, +55 / −2. Le contenu exécutable complet est l'arbre `0d25925b0f3531595f2e6dc88ac694578e1c827e`.

## 8. Tests

Commandes lancées depuis `projects/sfia-studio-next/web`, avec `DATABASE_URL`, `NODE_ENV` et `NPM_CONFIG_PRODUCTION` retirés de l'environnement. PostgreSQL de test : port 5433, base `sfia_next_e2e`. Curseur : `SCRIPTED`. Aucun appel OpenAI LIVE ni Cursor LIVE.

- correctif : 7 PASS
- continuité du cycle 1 : 5 PASS
- dispatch, claim, fencing, réconciliation, ACK perdu : 9 PASS
- unitaires contrat, readiness, pont, invariants de tentative, C19, C9, C10 : PASS
- PostgreSQL C21, C22 conforme, C22 contradiction, C22 restitution, C24 fencing : PASS
- ensemble de ces douze fichiers : 28 PASS
- `tsc --noEmit` : 16 diagnostics, les mêmes fichiers historiques qu'avant ce cycle, aucun dans les fichiers modifiés
- `next build` en environnement nettoyé : PASS, build `JkNZ_DMkhvO11IpyctKvT`
- `git diff --check` : PASS
- recherche de secret dans le diff produit : aucun marqueur

NOT RUN, avec impact :

- `git-collaboration.pg.test.ts` : assertion préexistante figée sur `018`, hors plafond. L'invariant de ce cycle est porté par le test de dispatch, qui lit la base.
- suite conversationnelle complète et `ml5-c24-nora-avis` : `service.ts` inchangé. Le nouveau blocage est dans le pont et n'est pas exercé par un tour Nora complet. Le comportement prouvé est celui du versionnement et de la préparation, pas un tour conversationnel entier.
- qualification visuelle, E2E navigateur, Nora LIVE, Cursor LIVE : hors périmètre. Aucune page n'a été modifiée.

## 9. Réserves

1. Processus DEV non redémarré. Propriétaire : Morris, au prochain redémarrage DEV. Impact : le port 3100 ne sert pas `ebbed513`. Sortie : redémarrage explicite, hors promotion.
2. Cycle 2. Propriétaire : le cycle de qualification sémantique. Impact : sans référence structurée, le pont bloque au lieu de choisir un nouveau contrat. Sortie : ne pas déduire une origine du texte.
3. `git-collaboration.pg.test.ts`. Propriétaire : un cycle autorisé à toucher ce test. Impact : une assertion ancienne reste fausse. Elle ne décrit pas le schéma appliqué.
4. `FAILED` partage le rang exécuté dans le code et n'a pas son propre cas. Le cas prouvé est `COMPLETED`.

## 10. Décisions Morris

Aucune décision n'est ouverte pour publier ce correctif : il est publié. La suite appartient à Morris après revue indépendante. Ce cycle ne demande pas l'acceptation du lot, de ML5, ni le démarrage du cycle 2.

## 11. Instruction obligatoire pour ChatGPT

Avant de répondre à Morris, lire la branche `sfia/review-handoff`, fichier `sfia-review-handoff/latest-chatgpt-review.md`, puis le code DEV complet au SHA `ebbed5139ef08f80cb187212843044a545a6f40d` sur `sfia/next-ml5-integrated-delivery-20261123`.

Vérifier le chemin READY réellement appelé par la route, le refus de réutiliser un contrat exécuté, le rejeu tardif et les conflits de payload, la filiation corrective, le verrou partagé avec le claim, la conservation de la migration 031, la pertinence des tests négatifs, et l'absence de PR, de CI et de merge.

Si ce handoff est incomplet : `REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING`. Si le fichier canonique distant n'est pas celui-ci : `REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED`.

## 12. Anti-stub

Ce pack décrit un cycle exécuté. Les deux écarts déterminants ont été reproduits avant correction. Les tests nommés ont été exécutés après correction. Le code est le tree `0d25925b0f3531595f2e6dc88ac694578e1c827e`. La migration créée est citée intégralement ci-dessus. Les fichiers modifiés sont listés et leur comportement est celui que le SHA doit confirmer. Aucune section n'est un réservoir à compléter.

FIN DU PACK.
