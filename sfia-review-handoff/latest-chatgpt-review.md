# SFIA Review Pack FULL — N06 integrated entry qualification — 2026-12-09T17:10:00+01:00

**Verdict Cursor :** N06 ENTRY QUALIFICATION — READY WITH RESERVES FOR MORRIS REVIEW

**N06 REAL EXECUTION — NOT AUTHORIZED / NOT RUN.** N07 NOT RUN. N08 NOT RUN. NO RELEASE. NOT ADOPTED.

**GO consommé :** contrôle read-only des préconditions. Aucun Exécuter, aucune tentative nouvelle, aucun dispatch.

**Profil :** Critical. Cycle 9 QA. CKC `04-qa-validation.md` blob `9d9970d6` — guidance only, no execution authority.

## 1. Git Truth

| Réf | Valeur |
|-----|--------|
| origin/main distant | `c2fd6f0551ae396d07a6e1d108a7b906b1702a43` |
| Arbre web main et RECETTE | `de725dd3f18502516b8e679cdf040cf336e13b1b` |
| Worktree RECETTE | `/Users/morris/Projects/sfia-wt-next-n05-integration` HEAD `c664fdd9` inchangé |
| Worktree engineering de lecture | le même arbre applicatif (pas de checkout) |
| Checkout local `sfia-workspace` | branche `main` à `4b1a0580`, **en retard** sur origin/main. Non modifié, non pull. |
| Handoff worktree | `sfia/review-handoff` à `37e37507` au départ |
| Untracked préexistant | `.tmp-sfia-review/chatgpt-review.md` sur le worktree RECETTE — réinitialisé pour ce cycle, non versionné |

Aucun reset, stash, rebase. DEV et RECETTE non redémarrés.

## 2. B1 — RECETTE observée

| Contrôle | Constat |
|----------|---------|
| Port 3200 | PID **11962**, `/login` 200 |
| Build | `bSNjwhFFCJnGOdOop14uv` |
| SHA servi | `c664fdd9` (pas le SHA documentaire de main) |
| Arbre web | égal à main `de725dd3` |
| Lane | RECETTE |
| Auth | GitHub configuré ; test login false ; auto-session false |
| Providers (fichier de lane, non secrets) | GitHub `real`, user OAuth `real`, Cursor effect `LIVE`, modèle demandé `composer-2.5` |
| App | ID `5677465`, callback `http://127.0.0.1:3200/api/integrations/github/callback` |
| Base | `127.0.0.1:5434/sfia_next_recette_ml4` (rôle non réimprimé) |
| DEV | PID 62883 sur `:3100`, non touché |
| Version | `0.0.0-dev`, NO RELEASE |

`CURSOR_API_KEY` absent du fichier de lane. Le code accepte aussi un FileCredentialStore. **Identité effective du compte Cursor : NOT ATTESTABLE** sans appel SDK, interdit ici.

## 3. B2 — Procura et contrat

Projet `proj_5b3c6334-f42a-44cd-b157-17e50ca04256`, pilote `pilot_98a7a89e-ba00-42c6-84d5-680eff67b73c`.

Contrat d'éligibilité, toujours courant (aucune version 2, pas de supersession) :

- id `tctr_d95e2453-ff21-47a6-82b1-5b9a4ffc7ddf`
- key `rctr_tcmd_6d834822-009b-470d-baf4-58ebdad76df6`
- V1 **DRAFT**
- intervention `riv_f592bd8e-e539-4aea-82ac-68b0b88b842d`
- empreinte stockée = recalcul canonique `86aa7becb7e55989721a08515f39d6b35ae9bac9b203177db59a3de9741b365e`
- empreinte d'instruction `dfa52328b3e5514a82de3cfffcb1f0897d5cee10136e5a9b6cc65c7d0ceec908`
- longueur instruction 3314

Le contrat parasite `tctr_916d77f8` (cadrage) est un autre `contract_key`. Il n'est pas le courant de N06.

Tentatives sur Procura : deux `CURSOR_EXECUTION` **CANCELLED** (`efx_6f9363e5`, `efx_2ba4de64`) liées à des `CURSOR_EXECUTION_REFUSAL`. Zéro handoff. Aucune tentative non terminale. Ces refus ne réautorisent pas N06.

### Instruction intégrale

```
# Instruction technique (issue de l'investigation Nora)
## Mission
Réaliser un contrôle d'éligibilité à une étape explicite de validation d'achat selon les règles Procura documentées comme retenues, en gardant visibles les points non arbitrés.

## Résultat attendu
Module autonome dans procura/approval-eligibility/, tests ciblés, documentation locale et preuves des changements et résultats.

## Contraintes / restrictions
- Un module métier isolé dans un répertoire Procura dédié, avec tests et documentation locale, sur une branche dédiée à partir de main. L’exécution n’est pas autorisée à ce stade.

## Sources consultées (CONSULTED/VERIFIED)
D4:document:doc_25890667-7d89-44e7-a3ae-78f50a5bf871/revision:drev_627981ad-ca60-46d5-bff7-76bb59c9b9f2, D4:subject:subj_bafeeadd-9720-410e-a187-56aaffc7c327, GIT:git-file:arepo_32cca521-35e5-4587-bbd4-688661c311d2:README.md@main, GIT:git-file:arepo_32cca521-35e5-4587-bbd4-688661c311d2:package.json@main

## Élaboration Nora (contexte technique)
Réaliser une première tranche technique autonome Procura dans le dépôt mcleland147/chantiers360, exclusivement sous procura/approval-eligibility/, sur une branche de travail dédiée créée depuis main, après autorisation distincte. Implémenter un composant métier isolé qui évalue l'éligibilité d'une personne à une étape explicite de validation d'une demande d'achat, à partir de données d'entrée explicites et contrôlées. Appliquer les règles présentées comme retenues dans le cadrage : interdiction d'auto-approbation ; pour tout achat informatique, une validation DSI est requise dans le circuit, sans imposer que toutes les étapes soient effectuées par la DSI ; une suppléance n'est admissible que si l'absence, la désignation préalable et l'équivalence des habilitations sont explicites. Consommer les étapes requises en entrée plutôt que déduire ou construire le circuit ; ne pas figer de seuils, d'ordre ni de responsabilités non arbitrés. Le cadrage retient l'intervention DSI pour tout achat informatique, mais une contradiction historique sur les achats inférieurs à 1 000 € reste ouverte dans le Journal : la signaler et ne pas prétendre la résoudre. Concevoir des entrées et des résultats explicites, avec motifs de refus ou d'impossibilité de conclure ; les informations manquantes, incohérentes ou insuffisantes ne doivent jamais produire une autorisation. Ajouter des tests automatisés ciblés et une documentation locale expliquant interface, hypothèses, limites et exécution des tests. Ne pas modifier l'application Chantiers360 ni des fichiers hors du répertoire dédié ; ne pas intégrer le composant à l'application, développer d'interface, de service réseau, de base de données ou de workflow complet. Si le périmètre isolé ne permet pas d'avancer, si une règle nécessaire reste indéterminée ou si des permissions manquent, arrêter et demander un arbitrage plutôt qu'étendre le périmètre. Fournir un compte rendu, les fichiers touchés, les commandes et résultats de tests, ainsi que l'identification de la branche et du commit si un commit est effectivement réalisé. Ne pas créer de PR, publier, fusionner ou déployer sans demande et autorisation distinctes.

## Exécuteur
Cursor SDK local — aucune publication Git sans mandat D6/D9 distinct.
Préparer ≠ autoriser. Aucun dispatch sans HumanDecision D6.
```

Décisions applicables persistées : pas de catalogue prévalidé ; pas d'auto-approbation ; validation DSI pour tout achat informatique ; suppléance si absence, désignation préalable et mêmes habilitations ; cycle ouvert ; trajectoire en huit étapes retenue. **Aucun arbitrage des seuils 1 000 € / 5 000 €.**

## 4. B3 — Matrice métier

| Exigence | Source | Clause | Preuve attendue | Statut |
|----------|--------|--------|-----------------|--------|
| Pas d'auto-approbation | `dec_b0ead18c` | instruction + critère 2 | test de refus | CONFORME |
| DSI pour tout achat informatique, pas toutes les étapes | `dec_604762f3` | instruction + critère 3 | tests présence/absence | CONFORME |
| Suppléance conditionnelle | `dec_f07f472a` | instruction + critère 4 | tests admissible et manques | CONFORME |
| Pas de catalogue prévalidé en V1 | `dec_c60755bb` | exclusion d'intégration large | pas de catalogue dans le module | CONFORME au périmètre |
| Seuils non figés | absence de décision | critère 5 + risque | ne pas coder 1000/5000 comme règle | CONFORME (explicitement ouvert) |
| Contradiction historique < 1 000 € | risque du contrat | instruction | la signaler, ne pas la clore | AMBIGU historique, traitement écrit |
| Répertoire isolé | instruction + critère 6 | `procura/approval-eligibility/` | diff confiné | CONFORME comme exigence |

## 5. B4 — Git et R32

Rattachement actif : `mcleland147/chantiers360` ATTACHED. `sfia-notion-sync` DETACHED (essai du 09/12). HEAD public de `main` relu : `8c398c494dd918272aab5b2653777c6c21d2e76e`. Chemin `procura/approval-eligibility/` : **404** (absent). Pas de collision.

gitScope persisté : dépôt `chantiers360`, `baseRef=main`, **`baseSha` null**, **`workBranch` null**, `publicationOps` = create_branch, commit, push. Les critères et l'instruction interdisent PR, fusion, déploiement et publication sans autorisation distincte.

| Opération | Qualification |
|-----------|----------------|
| Lecture | explicitement prévue |
| Branche dédiée depuis main | prévue, nom non fixé |
| Commit sur cette branche | prévu « si réalisé » |
| Push | **AMBIGU** : présent dans gitScope, contredit par « sans publication non autorisée » |
| PR, merge, main, déploiement | explicitement exclus |
| baseSha | **NON DÉTERMINÉ** dans le contrat ; HEAD observé `8c398c49` à cette lecture |

`claim fence invalid` est encore dans les STOP **persistés** de ce contrat. Le code nouveau ne l'injecte plus et l'UI le masque, mais `technical-contract.ts` réémet les STOP stockés dans le texte intégral. Ce n'est pas une règle métier. Un exécuteur littéral peut s'arrêter. Ne pas le supprimer par SQL.

Proposition candidate, non exécutée : branche dédiée depuis `8c398c49`, écriture seulement sous `procura/approval-eligibility/`, commit, push de cette branche seulement si Morris le dit dans le GO REAL, aucun PR/merge/main.

## 6. B5 — Cursor et R35

SDK `@cursor/sdk` `^1.4.2`. Mode configuré LIVE. Adapter : `local: { cwd }`. Le resolver **refuse** si `SFIA_CURSOR_WORKSPACE_ROOT` n'existe pas (`Racine workspace Cursor absente`) et n'accepte pas un cwd client absolu. Il crée ensuite seulement `root/<pilot>/<project>/<key>`.

Racine configurée : `/tmp/sfia-ml5-recette-cursor-live-ws`. **ABSENTE** au contrôle. Aucun mkdir effectué. Tant qu'elle n'existe pas, un Exécuter échoue avant dispatch. Ce n'est pas un confinement prouvé : le cwd n'est pas une sandbox. Accès hors workspace, secrets et Git hors dépôt : **NOT ATTESTABLE** sans run adversarial, interdit. Le produit borne le chemin serveur ; il ne borne pas le processus Cursor.

## 7. R24

`mandate-applicability.ts` : le gate est la version et l'empreinte. Une révision cognitive ultérieure ne retire pas un contrat inchangé. La fraîcheur documentaire globale n'est pas réintroduite. Protections restantes : projet, empreinte, restrictions d'exécution. R24 non close, non bloquante pour ce contrat si l'empreinte inspectée reste `86aa7bec…`.

## 8. Preuves observables plus tard

Déjà en produit : HumanDecision, tentative, empreintes, mode d'adapter, workspace résolu, rapport SDK, handoff, qualifications D8. Non attestables sans instrumentation nouvelle : confinement OS, identité Cursor si la clé n'est pas dans l'env, coût FinOps fin. Le chantier observabilité n'est pas un préalable de construction.

## 9. Matrice de réserve

| Réf | Impact N06 | Blocage | Sortie |
|-----|------------|---------|--------|
| R32 push / baseSha / branche | Ambiguïté d'effet | Décision Morris avant le clic | GO REAL qui fixe branche dédiée, base `8c398c49`, push oui/non |
| `claim fence invalid` | STOP transmis tel quel | Non si Morris accepte le risque, oui si lecture littérale exigée | révision Nora ou acceptation explicite |
| Racine workspace absente | Dispatch impossible | Oui tant que le répertoire n'existe pas | création opératoire du répertoire vide, hors ce cycle |
| R35 sandbox | Risque résiduel | Non décidé par Cursor | Morris accepte le cwd sans sandbox |
| Identité Cursor | NOT ATTESTABLE | Non prouvé | constat au premier run autorisé |
| R10 seuils | Ouvert et écrit | Non | ne pas figer 1000/5000 |
| R07 / R24 | Observation N07 | Non | pendant la réalisation |
| R01–N05, AC10, AC12, LIVE parallèle | Hors impact immédiat | Non | ne pas rouvrir |

## 10. Validations

Exécutées : Git read-only, HTTP `/login` et `/api/auth/status`, SELECT READ ONLY, `git ls-remote` public, API GitHub contents 404, inspection code.
NOT RUN : tests, build, appel Nora, SDK, mkdir, Exécuter.

Aucune HumanDecision nouvelle. Aucune tentative nouvelle. HEAD RECETTE toujours `c664fdd9`.

## 11. Décision Morris

1. Créer le répertoire vide `/tmp/sfia-ml5-recette-cursor-live-ws` avant tout Exécuter, ou accepter l'échec nominal.
2. Trancher le push de la branche dédiée et le sort de la chaîne `claim fence invalid`.
3. GO REAL distinct, puis acte du Pilote dans Studio. Ce dossier ne l'accorde pas.

---

> **Instruction ChatGPT obligatoire :**
>
> Consulter `sfia/review-handoff` / `sfia-review-handoff/latest-chatgpt-review.md`. Vérifier le contrat `tctr_d95e2453`, l'empreinte `86aa7bec…`, l'arbre `de725dd3`, l'absence de dispatch, la racine workspace absente et l'ambiguïté de push. Ne pas déclarer N06 autorisé. Synthèse Morris : préconditions, trois décisions résiduelles, verdict de préparation.
