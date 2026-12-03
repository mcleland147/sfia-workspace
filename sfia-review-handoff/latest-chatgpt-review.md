# REVIEW PACK — SFIA Studio Next — Diagnostic d'efficience cognitive

Date : 2026-12-03 13:38 CET
Profil : STANDARD
Review pack : FULL
Mono-cycle : oui
Jalon : R5 — Qualification fonctionnelle intégrée
Activité : Cycle 12 — Observabilité / RUN readiness — diagnostic causal uniquement
Version : 0.0.0-dev
Classe : NO RELEASE
STABLE : NOT AVAILABLE
NOT ADOPTED

## 1. Objectif et mandat

Comprendre, sur le fonctionnement réel de Studio Next, pourquoi les investigations WEB et Git de Nora mobilisent un volume disproportionné de requêtes, de tokens et de temps.

Résultat attendu : diagnostic causal exploitable. Aucun correctif. Aucune modification de code, de runtime, de données, de politique ou de secrets. Aucun appel OpenAI, WEB LIVE, Admin API ou Billing API.

GO Morris — 03/12/2026. Typologie INC / RUN / CAPA. Macro-capacité ML5. CKC Cycle 12 détaillé : ABSENT. Fallback : carte des quinze cycles, méthode §4.12, routing guide et template SFIA v2.6. Autorité d'exécution du CKC : aucune.

Priorités : qualité suffisante, durée, efficience, exactitude FinOps. N01 reste ACCEPTED WITH RESERVES. N02 reste ACCEPTED WITH RESERVES BY MORRIS. N03 reste NOT RUN. Ce cycle ne clôture pas le cadrage Intervenio et ne réouvre pas N01.

## 2. Git Truth Check initial

Exécuté dans le worktree DEV, qui est aussi l'espace de lecture du diagnostic.

| Contrôle | Résultat |
|---|---|
| pwd | `/Users/morris/Projects/sfia-wt-next-context-20261203` |
| toplevel | même chemin |
| remote | `mcleland147/sfia-workspace` |
| branche | `fix/next-initial-context-consolidation` |
| HEAD | `50c4bce322f8bdd7879dd504a0dc7873ce88ec4b` |
| `origin/main` local et `ls-remote` | `d0544f44d8d9676dbe04682948f6daf90ec3a6a7` |
| candidat ancêtre de `origin/main` | oui |
| arbre `projects/sfia-studio-next/web` au HEAD et au merge | `bc75374facbe1538386b27f1564b414238e2d02b` |
| `docs/next-integrated-qualification` distant | `2cdf9ddc1491f2e3a3f1b8a7a91b6c30178127c1` |
| `sfia/review-handoff` distant en entrée | `71fb75c259f8159b06a7d591602b00a09599ec5b` |
| diff et index | vides |
| checkout local historique `sfia-workspace` | `4b1a0580` sur `main`, non utilisé comme baseline |

Divergence qualifiée, non bloquante : le clone principal local est un historique shallow, en retard sur `origin/main`. Le code lu est le candidat intégré `50c4bce3`, dont l'arbre web est identique au merge `d0544f44`.

Worktrees non déplacés : les neuf worktrees connus, dont DEV `sfia-wt-next-context-20261203` et RECETTE `sfia-wt-next-recette-50c4bce3`, tous deux détachés ou posés sur `50c4bce3`.

Fichiers préexistants non touchés :

- `projects/sfia-studio-next/web/.tmp-sfia-review/live-context.json`
- `projects/sfia-studio-next/web/.tmp-sfia-review/live-followup.json`
- `projects/sfia-studio-next/web/.tmp-sfia-review/live-reread.json`

Le pack local précédent était le pack LIGHT post-merge déjà publié dans `71fb75c2`. Il a été remplacé par ce cycle, conformément au reset mono-cycle. Il n'est pas commité sur la branche produit.

Le commit documentaire `2cdf9ddc` n'était pas dans le clone shallow. Un `git fetch --depth=1` de cet objet a permis la lecture. Aucun checkout, aucune branche produit déplacée.

## 3. Sources lues

Méthode au HEAD `50c4bce3` :

- template `prompts/templates/sfia-cycle-execution-template.md`, blob `f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1`
- routing guide `method/sfia-fast-track/core/sfia-cycle-routing-guide.md`, blob `3315bbae4757ad42255d16cba47d9e32be2a7842`
- versioning `projects/sfia-studio-next/governance/product-versioning.md`, blob `8bc93e0fafac0f981c446e978a37f5f93d183875`
- ENV-01 blob `14b61f0d1265cf85fcca09b028dd09bd8c71597f`, présent localement
- publisher `scripts/sfia/publish-review-handoff.sh` et `scripts/sfia/README.md`

Code effectivement servi, arbre `bc75374f` :

- `nora-adapter.ts` blob `d2ce9725618b06e5607b3bb1fc72481533cf941d`
- `run-nora-cognitive-turn.ts` blob `60e7b975c9e5ea134e34623d91ec5914590b2e74`
- `cognitive-conductor.ts` blob `8a383c8bd00ff7027393e758d76df6d2b11c7ebd`
- `public-web-search-frontier.ts` blob `b448a6d042bc4e0f26baddcd80bd6d313db46a1e`
- `usage-projection.ts` blob `2d18be8e1e090d5f299d3d7377cc2be56df37da2`
- `cognitive-policy.ts`, `cognitive-work.ts`, `investigation-state.ts`, `semantic-qualification.ts`

Documentaire `2cdf9ddc`, lus par `git show FETCH_HEAD` :

- `validation-qualite/qualification-integree/rapport-qualification-n02-20261203.md`
- `validation-qualite/qualification-integree/rapport-travaux-n01-20261203.md` repéré, non relu intégralement
- `validation-qualite/recettes/recette-utilisateur-ml5-maintiplan-20261127.md` au HEAD produit, section T08

Les décisions de gouvernance et les contrats d'allocation ont été utilisés via le code et les rapports déjà capitalisés. Aucune décision candidate n'est consommée ici.

## 4. Identités d'environnement

Vérifiées sans redémarrage.

| Lane | Processus | Répertoire | Build | Source | Postgres |
|---|---|---|---|---|---|
| DEV | PID 85423, port 3100 | worktree contexte, `web/` | `QdA8TtkSPo4b5L2_cuWe3` | `50c4bce3` | `sfia-next-dev-pg`, 5433, `sfia_next_dev` |
| RECETTE | PID 96312, port 3200 | `sfia-wt-next-recette-50c4bce3/web` | `AuNZFsWq4nk3_01OOf6mV` | `50c4bce3` | `sfia-next-recette-pg`, 5434, `sfia_next_recette_ml4` |

Les quatre conteneurs Postgres sont Up. Schéma applicatif attendu 031, non migré par ce cycle.

Politique cognitive lue dans la configuration RECETTE, clés non secrètes seulement : `STUDIO_LANE=RECETTE`, `SFIA_COGNITIVE_MAX_SEGMENTS=120`, `SFIA_COGNITIVE_MAX_TOKENS=2000000`, `SFIA_COGNITIVE_REEVAL_TOKENS=1000000`, `SFIA_WEB_SEARCH_LIVE=1`, `SFIA_WEB_SEARCH_ENABLED=1`, `SFIA_WEB_SEARCH_ISOLATION_PROVEN=0`. Ces plafonds sont les défauts du code (`cognitive-work.ts` lignes 632-636).

Lectures SQL : `BEGIN READ ONLY`, `transaction_read_only = on`, dans `sfia-next-recette-pg`. Aucune écriture.

Le code T08 du 27/11 n'est pas réputé octet pour octet identique à `50c4bce3`. Les faits T08 viennent du ledger encore présent. Le marqueur `seg-boundary-remaining` persisté le 27/11 est le même identifiant que le code actuel écrit dans `nora-adapter.ts`.

## 5. Disponibilité des preuves

| Cas | Preuve | Limite |
|---|---|---|
| A N02-06 | tour, message, activité, usages, checkpoint | le texte de qualification structurée de chaque appel n'est pas stocké |
| B N02-07 | même travail, 4 checkpoints de continuation, ledger | durée des appels Nora non stockée (`duration_ms` vide) |
| C T08 | travail MaintiPlan, ledger, état final | `turn_id` vide sur les usages ; 3 segments sans ligne d'usage |
| D interne | tours du même fil Intervenio | comparaison observée, pas un benchmark contrôlé |
| Analytics OpenAI 0,84 USD | rapport N02, capture non relue ici | pas d'Admin API ; écart non décomposé côté fournisseur |

Identifiants retrouvés, non inventés.

Projet Intervenio `proj_5144a000-c54d-4d8d-bca0-0ee80178c1b0`. Conversation `conv_c1b3fe4e-1553-4fd7-afdd-c343a6541155`.

N02-06 : tour `tcmd_126ca0e5-39a9-4d76-a09c-c316c9c05163`, messages `msg_4df55da8-b79b-434f-acc9-720f43ed9db1` et `msg_52f05ae9-782e-4d35-8910-8697122f038c`, génération `gen_2aee529a-6be1-4a8d-af47-ebd232831678`.

N02-07 : tour `tcmd_ba1a3c93-58fb-4423-8bfe-a337f091942d`, messages `msg_5f7b2a31-2c5d-4ced-9ea9-a1c1776ac879` et `msg_48130b48-8c92-4576-b7e5-45b54ae6d1b4`, génération finale `gen_987ae4b2-ab92-4418-8aee-df0d2f166cb1`. Générations intermédiaires `gen_0d827e27-ec24-48e6-9e7c-27ed7d7cdbb9`, `gen_26d496e9-49b6-4d7e-8d8e-26c850834d48`, `gen_d626c244-1dac-4241-a312-2144eb82938d`.

Travail WEB des deux tours : `cgw_8180af4c-1653-4bc5-8ef0-eb2799bd9f1b`.

T08 : projet MaintiPlan `proj_ab07878d-d690-4fa4-8530-536f4bb9aca1`, travail `cgw_3074f47d-4b88-404a-b099-91bfe93473d3`. L'objectif persisté est le croisement documentation / code Chantiers360. Les totaux 909844 tokens, 40 requêtes, 1,05 USD et Sol medium coïncident avec le rapport de recette. Le souvenir oral d'environ 20 minutes n'est pas identifié à ce travail. Le mur observé est 13 min 34 s.

## 6. Cartographie as-built

Chaîne active sur `50c4bce3`.

1. Le tour Pilote crée un `conversation_turn_command`.
2. `run-nora-cognitive-turn.ts` attache ou crée un `cognitive_works`, puis appelle `runCognitiveConductor`.
3. Chaque segment est une exécution Agents SDK dans `nora-adapter.ts`. `maxTurnsForPolicy` (`cognitive-policy.ts` 558-560) vaut `max(2, maxProviderCalls)`.
4. Le profil `investigation` du barème opérationnel provisoire autorise 8 appels fournisseur, 14 appels Git, 1 800 000 ms et 48 000 caractères documentaires (`cognitive-policy.ts` 261-267).
5. Les outils WEB sont `public_web_search` puis, si Nora l'appelle, `public_web_open_page`. La recherche est un `responses.create` séparé, modèle Terra, `web_search`, `search_context_size` low, entrée limitée à la requête (`public-web-search-frontier.ts` 574-584). Il n'y a pas d'agent WEB imbriqué sur ce chemin.
6. Le résultat d'outil revient dans le fil SDK. Chaque tour HTTP du fil est une observation `nora.generate_reply`.
7. Si le SDK s'arrête sur `max_turns` ou une sortie structurée invalide alors que des acquis existent, l'adaptateur fabrique une qualification `workDisposition=CONTINUE` et une question déterminante `seg-boundary-remaining` (`nora-adapter.ts` 1790-1839).
8. `semanticContinueWork` (`run-nora-cognitive-turn.ts` 554-618) s'arrête sur COMPLETE, AWAIT_PILOT ou SUSPEND. Sinon il continue si la disposition est CONTINUE, si le périmètre est incomplet, si une question déterminante est ouverte et qu'un outil a été observé, ou si `remainingWork` n'est pas vide.
9. `continueToOpenDiscoveredWeb` (510-551) n'ajoute un segment que si le tour a découvert des pages et n'en a lu aucune, et si la disposition n'est pas déjà terminale. Une découverte antérieure bloque une seconde boucle de ce type.
10. Le conducteur (`cognitive-conductor.ts`) enchaîne les segments. Il suspend après 3 segments sans progression (466-493), passe en restitution si la suffisance est SUFFICIENT (496-510), ou si l'enveloppe globale soft-stop le demande. Le plafond local du profil investigation est 40 segments (1270-1278), puis jusqu'à 12 reprises automatiques (1791-1816). L'enveloppe globale est 120 segments et 2 000 000 tokens cumulés, réévaluation à 1 000 000. Les tokens de cache ne sont pas soustraits (`cognitive-work.ts` 682-687).
11. Les usages sont écrits dans `provider_usage_observations`. La projection somme les lignes qui ne sont pas de simples corrélations HTTP (`usage-projection.ts` 49-58 et 343-363).

Propriétaires : Nora décide de la disposition et des outils dans la limite du tour SDK. Studio impose le plafond d'appels, transforme un dépassement technique en continuation, et peut ajouter une question déterminante. Le service WEB est un appel Responses distinct, pas une décision de Nora sur le modèle Terra.

## 7. Reconstitution des incidents

### Cas A — N02-06

Mur : 11:54:57.459 à 11:56:29.244 CET, soit 92 secondes. Statut du tour COMPLETE.

Activité : 1 document interne COMPLETED, 16 découvertes WEB LIMITED, 0 ouverture de page, 0 tentative d'ouverture enregistrée.

Quatre recherches `public_web.isolated_search`, Terra `gpt-6.1-terra`, sans `cognitive_work_id` : 11:55:29 (27,8 s), 11:55:31 (30,0 s), 11:55:33 (31,8 s), 11:56:06 (20,1 s). Coût token estimé de ces quatre lignes : 0,0878 USD, couverture PARTIAL, `REQUEST_COUNT_UNKNOWN`.

Le fil Nora est flushé à 11:56:29 : 6 requêtes avec tokens et 7 lignes de corrélation sans tokens. Somme des totaux des 6 requêtes : 134102. Dernière fenêtre du fil : 24065 en entrée, 23949 en cache, 2811 en sortie. Modèle demandé Luna medium, modèle appliqué UNVERIFIED.

Checkpoint révision 2, cause SEGMENT_COMPLETE, suffisance INSUFFICIENT, 16 sources, 1 examinée, mode TARGETED. Pas de SEGMENT_CONTINUE. `continueToOpenDiscoveredWeb` ne s'est donc pas traduit par un second segment. La disposition de fin de ce tour était terminale pour le conducteur.

La réponse persistée contient : « Les références ISO consultées le distinguent du temps de réparation active ». L'activité ne contient aucune page ouverte. ISO 14224 n'apparaît que comme titre de découverte. Découverte et consultation sont distinctes dans le code (`PAGE_NOT_OPENED`, `PROVIDER_REPORTED_NOT_PAGE_READ`). L'énoncé « références ISO consultées » n'est pas soutenu par une ouverture. Écart épistémique démontré.

### Cas B — N02-07

Mur : 11:59:15.698 à 12:06:33.834 CET, soit 7 min 18 s. La perception d'environ 10 minutes est du même ordre, pas une horloge serveur.

Le travail `cgw_8180` existait déjà depuis la fin de N02-06. Checkpoints :

| Rév. | Heure CET | Cause | Sources | Examinées | Partielles | Suffisance |
|---|---|---|---|---|---|---|
| 4 | 12:01:15 | CLAIM | 16 | 1 | 0 | INSUFFICIENT |
| 5 | 12:02:49 | SEGMENT_CONTINUE | 22 | 1 | 1 | INSUFFICIENT |
| 6 | 12:04:11 | SEGMENT_CONTINUE | 32 | 1 | 1 | INSUFFICIENT |
| 7 | 12:05:26 | SEGMENT_CONTINUE | 39 | 1 | 3 | INSUFFICIENT |
| 8 | 12:06:33 | SEGMENT_COMPLETE | 45 | 0 | 7 | INSUFFICIENT |

À la révision 7, le motif bloquant devient `Questions déterminantes ouvertes: seg-boundary-remaining`. À la fin, le motif est l'absence de source CONSULTED ou VERIFIED. L'examen passe de 1 à 0 : la source interne auparavant comptée consultée se retrouve PARTIAL.

État final : 38 WEB DISCOVERED, 6 WEB PARTIAL, 1 D4 PARTIAL, 0 WEB CONSULTED. Deux questions déterminantes ouvertes, dont « Travail restant après frontière de segment technique ». Quatre questions utiles ouvertes. `remainingWork` demande encore d'examiner une ou deux références publiques. Le tour et le travail sont pourtant COMPLETE. `resources_json` : 5 `segmentCalls`, 672585 tokens d'entrée cumulés, 48 `webCalls`, coût estimé null, Luna medium, appliqué UNVERIFIED, `durationMs` 318399.

Activité du tour : 68 événements WEB LIMITED, 4 COMPLETED, 1 document COMPLETED, 1 document LIMITED. Les quatre pages marquées consultées incluent une page NASA NODIS et une page Nottinghamshire Fire and Rescue. Cela ne fait pas 21 consultations de pages. Le compteur affiché de 21 consultations mélange des événements d'activité, pas 21 ouvertures réussies.

Les 34 requêtes affichées sont les `PROVIDER_REQUESTS` des cinq segments Nora : 6, 7, 7, 8 et 6. Elles ne comptent pas les recherches Terra.

### Cas C — T08

Travail `cgw_3074f47d`, 27/11 12:14:16 à 12:27:49 CET. Mur 13 min 34 s. Statut COMPLETE. 0 appel WEB. Sol medium. `segmentCalls` 9. Entrée cumulée 884132.

Ledger : six segments facturables, index 0, 2, 3, 5, 7 et 8. Requêtes 6+7+6+7+7+7 = 40. Tokens 128149, 175621, 131015, 154564, 160779, 159716. Somme exacte 909844. Coûts 0,1615 + 0,1909 + 0,1597 + 0,1752 + 0,1808 + 0,1798 = 1,0479 USD, affiché 1,05. Les index 1, 4 et 6 n'ont aucune ligne. Le rapport de recette disait déjà de ne pas les traiter comme des segments perdus sans preuve. Ils restent absents du ledger. `turn_id` est vide sur tout le ledger de ce travail. Le rattachement se fait par `cognitive_work_id`.

État final : suffisance INSUFFICIENT, 24 GIT CONSULTED, 7 GIT PARTIAL, 1 GIT DENIED, 1 GIT DISCOVERED, 1 D4 CONSULTED, 34 sources, `remainingWork` vide, motif bloquant contenant encore `plan-checks`, `plan-trace`, `seg-boundary-remaining` et d'autres questions ouvertes. Le travail est COMPLETE malgré ces questions.

Le segment 0 montre des invites cumulatives, pas cinq contextes indépendants : entrées 13633, 13800, 15699, 22782, 27061, 31259. La dernière fenêtre totale vaut 34182. La somme des six lignes vaut 128149.

### Cas D — interne nominal

Même conversation, même après-midi.

Tour de dossier `tcmd_6204f669`, 11:43:49 à 11:44:57, 68 s, travail `cgw_6f53d87d` COMPLETE, 10 lignes Nora, 119508 tokens sommés, 0,0054 USD. Activité : 3 documents COMPLETED, 4 effets de connaissance.

Tour d'exemples `tcmd_37ee1331`, 11:29:57 à 11:31:00, 63 s, 3 effets de connaissance, 2 documents COMPLETED. Pas de recherche WEB.

L'observation de Morris est compatible avec ces durées. Ce n'est pas un essai apparié : les objectifs et les outils diffèrent.

## 8. Chronologie des requêtes de N02-07

Les recherches Terra et les tours Nora ne sont pas dans le même compteur.

Recherches isolées, toutes `public_web.isolated_search`, Terra, effort non renseigné, couverture PARTIAL, `provider_requests` vide, durée connue :

| Heure | Segment ledger | Entrée | Cache | Sortie | Total | Secondes | USD estimé | Rattaché au travail |
|---|---|---|---|---|---|---|---|---|
| 11:59:38 | — | 12760 | 4435 | 623 | 13383 | 19,8 | 0,0117 | non |
| 11:59:52 | — | 12678 | 4435 | 302 | 12980 | 10,2 | 0,0100 | non |
| 12:00:02 | — | 20832 | 4435 | 571 | 21403 | 19,9 | 0,0195 | non |
| 12:00:31 | — | 20931 | 4435 | 740 | 21671 | 24,1 | 0,0204 | non |
| 12:00:41 | — | 35661 | 4435 | 1057 | 36718 | 34,9 | 0,0367 | non |
| 12:01:39 à 12:02:11 | 1 | trois lignes | | | 63282 | | 0,0589 | oui |
| 12:03:10 à 12:03:43 | 2 | cinq lignes | | | 99634 | | 0,0895 | oui |
| 12:04:40 et 12:05:10 | 3 | deux lignes | | | 43668 | | 0,0410 | oui |
| 12:05:46 et 12:05:56 | 4 | deux lignes | | | 26830 | | 0,0238 | oui |

Sur la fenêtre des deux tours, 21 recherches, 459,6 s de durée fournisseur sommée, 426839 tokens sommés, 0,3992 USD estimés. Neuf recherches, 0,1860 USD, n'ont ni travail ni tour. Le nombre de `web_search` hébergés à l'intérieur de chaque appel Responses est `REQUEST_COUNT_UNKNOWN`. On ne peut pas le déduire du nombre d'appels Responses.

Fils Nora, Luna medium demandé, appliqué UNVERIFIED, durée inconnue. Les lignes de corrélation sans tokens sont exclues des sommes. Les lignes avec tokens sont des tours successifs du même fil, invites croissantes :

| Flush CET | Segment | Requêtes avec tokens | Somme des totaux | Lecture correcte |
|---|---|---|---|---|
| 11:56:29 | N02-06, affiché 01 | 6 | 134102 | dernière fenêtre 26876 |
| 12:01:15 | début N02-07, index vide | 5 | 106116 | non additionné tel quel dans les 922798 |
| 12:02:49 | 1, affiché 02 côté Nora | somme 127274 | 127274 + recherches 63282 = 190556 | correspond au segment affiché 02 |
| 12:04:11 | 2 | 141558 | + 99634 = 241192 | segment affiché 03 |
| 12:05:26 | 3, agrégat unique 153913 pour 8 requêtes | 153913 | + 43668 = 197581 | segment affiché 04 |
| 12:06:33 | 4 | 132537 | + 26830 = 159367 | segment affiché 05 |

134102 + 190556 + 241192 + 197581 + 159367 = 922798. Le total affiché est la somme des invites successives de Nora et des recherches Terra rattachées aux segments 1 à 4. Il n'est pas une fenêtre de contexte. Il n'inclut pas les neuf recherches sans travail, ni le flush Nora de 12:01:15 (106116) comme segment séparé : ce flush est le début du segment ensuite agrégé ou laissé hors des cinq lignes selon le rattachement d'index. Les cinq lignes affichées sont reconstituées exactement par le tableau ci-dessus.

## 9. Décomposition de la latence

N02-07, chemin critique.

Le mur de 438 s n'est pas la somme de toutes les durées. Les recherches d'un même segment se suivent ; les fils Nora les encadrent.

Somme des durées des 21 recherches des deux tours : 460 s, déjà supérieure au mur de N02-07 seul, parce que quatre recherches appartiennent à N02-06 et que les durées ne sont pas toutes sur le chemin critique du second tour. Pour N02-07, les recherches datées vont de 11:59:38 à 12:05:56. C'est l'essentiel du mur. Chaque recherche Terra dure 10 à 35 s. Cinq recherches ont lieu avant le premier flush Nora de 12:01:15, soit environ deux minutes de recherche avant la première qualification persistée.

Les durées des appels Nora sont UNKNOWN. Leur contribution au mur est la différence entre le mur et les recherches qui sont sur le chemin critique, non une somme séparée fiable.

N02-06 : quatre recherches quasi séquentielles d'environ 20 à 32 s expliquent la majeure partie des 92 s. Aucune ouverture de page n'ajoute de latence observable.

T08 : mur 813 s, `durationMs` des ressources 813301. Pas de recherche WEB. La latence est celle des fils Sol et des lectures Git. Les durées par requête Nora ne sont pas dans le ledger de la même façon. Le détail par appel Git n'a pas été rejoué.

Interne : 63 à 68 s, un segment, pas de Terra.

## 10. Analyse du contexte

Les 922798 et les 909844 sont des sommes de prompts successifs. Le cache est élevé : sur N02-06 la dernière entrée est cachée à 23949 / 24065. Le coût Nora reste faible parce que l'entrée non cachée est petite. Additionner les totaux fait croire à une fenêtre de près d'un million de tokens.

Le travail WEB cumule 672585 tokens d'entrée dans `resources_json`. Cette somme alimente l'enveloppe de 2 000 000 et le seuil de réévaluation de 1 000 000. Elle n'a pas atteint le seuil sur N02. T08 cumule 884132 en entrée et reste sous 1 000 000. L'enveloppe n'est pas la cause de l'arrêt de ces deux travaux. Elle est gonflée par la même addition, ce qui rapprocherait un travail plus long du seuil sans que la fenêtre réelle ait cette taille.

Catégories observées dans les invites croissantes : consignes et schémas d'outils, historique, résultats de recherche, puis nouveaux résultats. La part exacte de chaque catégorie dans le prompt n'est pas persistée. UNKNOWN au token près. Le caractère répétitif est démontré par la croissance monotone des entrées et du cache à l'intérieur d'un segment.

Les recherches Terra répètent un socle d'environ 4435 tokens de cache et réinjectent une entrée de 12 000 à 36 000 tokens par requête. Ce n'est pas le contexte privé de Nora, mais ce n'est pas non plus une requête de quelques mots : le service Responses transporte un contexte de travail côté fournisseur. Le contenu exact de cette entrée n'a pas été relu, pour ne pas extraire de corpus.

Des titres reviennent plusieurs fois dans l'activité : guide DOE Operations and Maintenance, SMRP, DOE G 433.1-1A, IBM MTTR. La réutilisation d'une découverte déjà faite n'empêche pas une nouvelle recherche.

## 11. Progression et terminaison

Réponses aux questions du mandat.

A. Nora a-t-elle déclaré l'objectif insuffisant ? La suffisance persistée reste INSUFFICIENT du premier checkpoint au dernier. Le champ de qualification par appel n'est pas stocké. On ne peut pas citer une phrase de Nora disant INSUFFICIENT à chaque segment. L'état serveur, lui, ne passe jamais à SUFFICIENT.

B. Studio a-t-il poursuivi malgré des acquis suffisants ? Il a poursuivi pendant que l'état disait INSUFFICIENT et que les sources WEB restaient DISCOVERED. Il s'est arrêté au dernier segment alors que l'état disait encore INSUFFICIENT, avec des questions ouvertes et un `remainingWork` non vide. L'arrêt n'est donc pas la suffisance. Les checkpoints de fin sont SEGMENT_COMPLETE, pas BUDGET. Le plafond local de 40 segments et l'enveloppe de 2 000 000 tokens ne sont pas atteints (`segmentCalls` 5). La stagnation de trois segments sans nouveauté ne s'applique pas : le nombre de sources passe de 16 à 45. L'explication compatible avec `semanticContinueWork` est une disposition terminale sur le dernier appel. Cette disposition n'est pas stockée. Statut : STRONGLY SUPPORTED.

C. Les découvertes entretiennent-elles un inventaire incomplet ? Oui pour le WEB. Chaque segment ajoute des DISCOVERED. Le code ne traite pas une découverte comme une obligation de lecture, mais `semanticContinueWork` continue tant qu'une question déterminante est ouverte ou que `remainingWork` existe, et le modèle continue d'appeler la recherche. Les sources découvertes ne sont pas toutes lues. À la fin, aucune page WEB n'est CONSULTED dans l'inventaire, six sont PARTIAL.

D. Une question secondaire est-elle devenue déterminante ? Oui, de façon démontrée. `nora-adapter.ts` 1831-1838 fabrique la question `seg-boundary-remaining`, importance DETERMINANT, quand le segment SDK casse sur le plafond de tours ou une sortie invalide. Elle est dans le motif de la révision 7 et dans l'état final T08. Ce n'est pas une question métier d'Intervenio.

E. Continuation et restitution peuvent-elles être en tension ? Oui. Le conducteur n'entre en restitution que si la suffisance vaut SUFFICIENT ou si l'enveloppe soft-stop le demande. Ici la suffisance reste INSUFFICIENT, donc pas de phase de restitution pour cette raison. Le dernier segment s'arrête quand même par disposition terminale. Le Pilote reçoit une réponse COMPLETE pendant que le contrat de travail dit qu'aucune source n'est vraiment lue.

F. Une qualification invalide relance-t-elle une génération complète ? Le chemin `max_turns` / sortie invalide produit un segment COMPLETE côté adaptateur, avec disposition CONTINUE. Ce n'est pas un échec visible. C'est une nouvelle génération au segment suivant, avec contexte réinjecté. Démontré par le code et par la présence du marqueur. Tous les segments ne portent pas le marqueur dans le motif : les révisions 5 et 6 continuent avec le motif « Résultat attendu non spécifié ». Pour ces deux-là, la cause fine est une disposition CONTINUE ou un travail restant, non distinguables dans les traces. Statut : STRONGLY SUPPORTED pour la continuation, NOT OBSERVABLE pour la part exacte du modèle et du plafond sur les révisions 5 et 6.

G. Des acquis sont-ils relus ? Les invites croissent au lieu d'être remplacées. Des recherches retrouvent les mêmes titres. Les ouvertures de la page NASA sont suivies de nouvelles recherches « Recherche web » sur la même URL, en statut LIMITED. La consigne du segment dit de ne pas relire les sources CONSULTED (`run-nora-cognitive-turn.ts` vers 1506). Elle ne bloque pas une nouvelle recherche sur une source seulement DISCOVERED.

H. La restitution coupe-t-elle les investigations ? Seulement si `restitutionPhase` est armée. Elle ne l'est pas par une suffisance INSUFFICIENT. Le dernier segment a encore fait deux recherches Terra à 12:05:46 et 12:05:56, puis le flush de 12:06:33.

I. Les échecs d'ouverture font-ils une boucle ? Sur N02-06, il n'y a aucune activité d'ouverture. Nora a cherché et s'est arrêtée. Sur N02-07, quelques ouvertures aboutissent (COMPLETED) et beaucoup d'événements restent LIMITED. Les échecs réseau précis des ouvertures non abouties ne sont pas dans l'activité résumée. UNKNOWN au motif près (timeout 8 s, DNS, redirection, PDF). La boucle observée est surtout une succession de recherches, pas une répétition du même refus d'ouverture.

J. Les budgets sont-ils cohérents ? Le plafond opérationnel de 8 appels par segment est cohérent avec les comptes 6, 7, 7, 8 et 6. Le plafond global de 120 segments et 2 000 000 tokens ne mord pas. Le budget Git de 14 appels et 48 000 caractères peut couper une lecture et laisser une source PARTIAL, ce qui nourrit un segment suivant. Ce mécanisme est dans le code. Sa part exacte dans les 7 PARTIAL de T08 n'a pas été recomptée appel par appel.

K. Contrôle de stagnation : trois segments sans nouvelle source, conclusion ou question (`cognitive-conductor.ts` 466). Le signal n'est pas la progression métier. Tant que de nouvelles URL apparaissent, le compteur repart. Il n'a pas arrêté N02-07. Il n'est pas la cause principale.

L. Les consignes poussent-elles à l'exhaustivité ? La consigne outil (`nora-adapter.ts` vers 236) dit qu'une source qui établit les faits suffit et qu'il ne faut pas ouvrir toutes les URL. Une consigne de continuation (vers 1517) dit d'ouvrir les URL utiles avant de répondre. Les deux peuvent être vraies. Le comportement observé ne vient pas d'un quota codé « ouvrir toutes les sources ». Il vient du plafond de segment transformé en travail restant, puis de nouvelles recherches.

Répartition : jugement du modèle pour le choix répété de `public_web_search` et pour la formulation « ISO consultées ». Instruction et contrat pour la question déterminante synthétique. Orchestration pour l'enchaînement des segments et l'addition des prompts. Ce n'est pas un défaut spécifique du modèle Luna : T08, en Sol, suit la même couture de segments.

## 12. Analyse WEB

Le contrat technique tient sur le code lu : Nora choisit l'outil, la recherche est un Responses direct query-only, Terra, contexte de recherche low, pas d'agent imbriqué, l'ouverture est un autre outil. Les traces portent l'opération `public_web.isolated_search` et le modèle demandé `gpt-6.1-terra`.

N02-06 n'ouvre aucune page. Quatre recherches produisent 16 découvertes. Le tour s'arrête. La phrase sur les références ISO consultées est une qualification épistémique fausse au sens du contrat découverte / lecture.

N02-07 demande deux ou trois références accessibles. Le travail exécute 21 recherches Terra sur les deux tours de ce travail, et 16 recherches pendant la relance. Quatre événements d'ouverture sont COMPLETED. L'inventaire final ne contient aucune source WEB CONSULTED et six PARTIAL. Les recherches continuent après les premières ouvertures utiles, jusque dans le dernier segment.

`continueToOpenDiscoveredWeb` n'explique pas N02-06 : le tour n'a pas continué. Il n'explique pas à lui seul les quatre segments de N02-07 : le prédicat exige qu'aucune page n'ait été lue, et des ouvertures COMPLETED existent à partir de 12:03. La poursuite après ces ouvertures vient de la disposition CONTINUE, du travail restant et de la question de frontière.

Les frais d'outil hébergé ne sont pas dans le tarif token. Chaque enregistrement porte `WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF`. Le coût estimé des lignes est donc un coût de tokens, couverture PARTIAL, pas le prix du `web_search` hébergé. Le nombre hébergé par appel est inconnu.

## 13. Analyse Git

T08 est une investigation Git, pas WEB. Neuf segments comptés par le conducteur, six segments présents dans le ledger, 40 requêtes Sol, 909844 tokens sommés de la même manière que le WEB. 24 fichiers ou sources Git consultés, 7 partiels, 1 refus, 1 découverte. Le marqueur `seg-boundary-remaining` est dans l'état final du 27/11. Le mécanisme de frontière de segment existait donc déjà.

Pourquoi c'est plus long qu'une lecture interne : chaque segment est un fil SDK jusqu'à 6 à 8 appels, et le conducteur en ouvre un autre. Les lectures Git partielles et le budget de caractères peuvent laisser le périmètre incomplet. Le modèle reste Sol sur tous les segments visibles. Aucune réallocation Terra ou Luna n'est observée. MP-15 reste ouverte sur ce point : l'absence d'alternance est un fait, pas une preuve qu'une alternance aurait été meilleure.

Les segments 1, 4 et 6 sans usage restent une lacune. Hypothèse non tranchée : segment de continuation sans nouvel appel fournisseur, ou écriture d'usage manquante. On ne reconstitue pas leur contenu.

## 14. Comparaison interne

| | Interne dossier | WEB N02-07 | Git T08 |
|---|---|---|---|
| Mur | 68 s | 7 min 18 s | 13 min 34 s |
| Segments facturables | 1 | 5 affichés sur le travail, 4 dans la relance | 6 sur 9 comptés |
| Requêtes Nora | de l'ordre de quelques tours d'un seul fil | 34 | 40 |
| Appels Terra | 0 | 16 dans la relance, 21 avec N02-06 | 0 |
| Tokens affichés | 119508 sommés | 922798 sommés | 909844 sommés |
| Coût estimé ledger | 0,005 USD | 0,23 USD sur le travail, incomplet | 1,05 USD |
| Arrêt | un segment, document produit | disposition terminale, état INSUFFICIENT | idem, questions encore ouvertes |
| Mécanisme commun | fil SDK et somme des tours | oui, plus la frontière de segment | oui, plus la frontière de segment |
| Mécanisme propre | peu d'outils | une recherche Terra de 10 à 35 s par requête, découvertes qui s'accumulent | lectures de fichiers, Sol, sources PARTIAL |

La cause commune démontrable est la couture des segments : un fil SDK borné, une continuation, une réinjection du contexte, une somme des invites. La cause propre au WEB, démontrée, est le nombre de recherches Terra et l'absence de lecture réelle sur N02-06. On ne réduit pas Git à WEB.

## 15. Allocation

N02 : Luna medium demandé sur les segments Nora, appliqué UNVERIFIED, tenu d'un segment à l'autre. Terra est réservé au service de recherche, comme le contrat le décrit. Aucune proposition de réallocation n'est visible dans les colonnes `model_requested` du ledger. Rien ne montre qu'un modèle plus cher aurait été nécessaire pour deux ou trois pages publiques. Rien ne montre non plus qu'un modèle moins cher aurait suffit à mieux s'arrêter : l'arrêt dépend de la disposition et du contrat de continuation.

T08 : Sol medium sur les six segments facturables, appliqué renseigné dans le ledger, sans changement. MP-15 n'est pas fermée. Changer de modèle n'est pas la correction par défaut.

Le profil persisté est `investigation`, ce qui sélectionne le barème à 8 appels et 40 segments locaux. Le mode d'investigation persisté est TARGETED, pas EXHAUSTIVE. Le profil large et le mode ciblé coexistent. Le plafond local de 40 n'a pas été le facteur limitant.

## 16. Analyse FinOps

Le total de 0,23 USD du travail N02-07 se reconstitue à partir des lignes rattachées à `cgw_8180` dont le coût est non nul : recherches des segments 1 à 4 et fils Nora. Il exclut les neuf recherches sans `cognitive_work_id`, soit 0,186 USD de coût token estimé.

Pourquoi ces neuf lignes ne sont pas rattachées : les quatre de N02-06 sont écrites avant la création du travail (11:56:29). Les cinq du début de N02-07 sont écrites alors que le travail existe déjà, entre 11:59:38 et 12:00:41, mais le segment ledger est encore vide. Le rattachement de segment n'est fiable qu'à partir de 12:01:39. Le code passe `finops.cognitiveWorkId` et `segmentIndex` à l'enregistrement (`public-web-search-frontier.ts` 639-651). Quand ces champs sont vides au moment de l'appel, la ligne reste orpheline. Ce n'est pas un filtre d'affichage.

Ledger RECETTE, coûts estimés, pas la facture OpenAI :

| Jour UTC | Lignes | USD estimé | Tokens sommés |
|---|---|---|---|
| 2026-12-02 | 49 | 0,1490 | 449269 |
| 2026-12-03 | 149 | 0,5314 | 1709713 |

La capture citée par le rapport N02 indique 0,84 USD le 03/12 UTC et 1,08 USD sur les 02 et 03. L'écart 0,84 − 0,53 et l'écart 1,08 − 0,68 restent UNKNOWN. Une partie plausible est le frais `web_search` hors tarif, marqué et non chiffré. On ne lui attribue pas 0,61 USD. On ne conclut pas à une erreur de facturation OpenAI. Les lignes orphelines sont déjà dans le 0,53 du jour : les retirer du travail ne les retire pas du jour. Le sous-comptage du travail et le sous-comptage par rapport à OpenAI sont deux trous différents.

`model_applied` UNVERIFIED sur Luna : le coût Nora est calculé sur le modèle demandé. Statut de couverture PARTIAL, pas KNOWN.

Les lignes `HTTP_ATTEMPT_CORRELATION_ONLY` n'entrent pas dans la somme. C'est correct. Les lignes REQUEST successives y entrent chacune avec leur total cumulatif. C'est la source des 922798 et des 909844. Le coût, lui, n'additionne pas le cache comme de l'entrée pleine : d'où un coût Nora très bas à côté d'un total de tokens énorme. Les deux chiffres peuvent être cohérents sans être la même grandeur.

`estimatedCostUsd` dans `resources_json` du travail WEB est null. Le 0,23 vient du ledger, pas de ce champ. Le libellé de travail abouti et le libellé de consultation limitée décrivent deux axes : le tour s'est terminé, la lecture des sources est incomplète. Ils ne se contredisent pas. Ils deviennent trompeurs si « abouti » est lu comme « coût complet connu ». La couverture est PARTIAL.

T08 : `turn_id` vide. Le travail reste trouvable par projet MaintiPlan et par l'objectif. L'absence de tour explique une vue qui filtrerait par tour ou par conversation et ne montrerait pas les requêtes. Ce n'est pas une donnée purgée.

## 17. Matrice de couverture des usages

| Nature | Source de vérité | Observation | Attribution | Estimé affiché | Dans le 0,23 | Limite |
|---|---|---|---|---|---|---|
| Tours Nora Luna | ledger `nora.generate_reply` | oui, PARTIAL | travail et tour | tokens sommés et petit USD | oui | modèle appliqué UNVERIFIED, durées vides |
| Cache Nora | colonnes `cached_input_tokens` | oui | par requête | inclus dans le total, pas dans le coût plein | oui comme token, non comme coût plein | |
| Recherche Terra | `public_web.isolated_search` | oui | segment seulement après le premier flush | USD token PARTIAL | seulement les lignes avec travail | 9 lignes hors travail |
| Frais `web_search` hébergé | limite `WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF` | le marqueur oui, le montant non | — | non | non | UNKNOWN, pas zéro |
| Nombre de recherches hébergées par appel | `readWebSearchRequestCount` | `REQUEST_COUNT_UNKNOWN` sur les lignes lues | — | non | non | UNKNOWN |
| Corrélation HTTP sans usage | lignes sans tokens | oui | tour | exclues de la somme | non | volontaire |
| Git T08 | ledger Sol | oui | travail, pas le tour | 1,05 USD | hors N02 | 3 segments sans ligne |
| Analytics OpenAI 0,84 | capture rapportée | non relue par API | projet / jour | non comparé directement | non | pas d'Admin API |

## 18. Matrice des causes

| Id | Cause | Composant | Cas | Preuve | Contraire | Latence | Tokens | Qualité | Statut |
|---|---|---|---|---|---|---|---|---|---|
| C1 | Un plafond de tours SDK est converti en disposition CONTINUE et en question déterminante synthétique | `nora-adapter.ts` 1790-1839, `semanticContinueWork` | B, C | marqueur persisté rév. 7 et état T08 ; comptes d'appels 6 à 8 | rév. 5 et 6 n'ont pas encore ce motif | un segment de plus, prompts réinjectés | somme d'une nouvelle invite | le travail continue sans question métier nouvelle | DEMONSTRATED pour le marqueur ; STRONGLY SUPPORTED comme contributeur des segments suivants |
| C2 | Les totaux affichés additionnent chaque invite successive du même fil | `usage-projection.ts` 343-363, ledger | A, B, C | 922798 et 909844 reconstitués ; entrées monotones | le coût, lui, tient compte du cache | nulle sur le mur | apparente, majeure | fait croire à un contexte d'un million de tokens et gonfle l'enveloppe | DEMONSTRATED |
| C3 | Chaque recherche publique est un Responses Terra de 10 à 35 s, répété | `public-web-search-frontier.ts` 574-584, activité | A, B | 4 puis 16 recherches datées | | majeure sur le WEB | 426839 sommés sur 21 appels | découvertes présentées comme des lectures | DEMONSTRATED |
| C4 | N02-06 s'arrête sans ouvrir de page et formule une consultation ISO | activité et message `msg_52f05ae9` | A | 0 ouverture, phrase « références ISO consultées » | la réponse métier reste utile et bornée | le tour est court | | écart de preuve | DEMONSTRATED |
| C5 | Les recherches du premier segment ne reçoivent pas l'identifiant de travail | appel frontier avant segment index | A, B | 9 lignes sans travail, 0,186 USD | elles sont dans le total du jour | | | le 0,23 sous-compte le travail | DEMONSTRATED |
| C6 | Le frais hébergé n'est pas tarifé | limite `WEB_SEARCH_FEE_NOT_IN_TOKEN_TARIFF` | B | marqueur dans le code et les limites d'enregistrement | le montant du frais n'est pas dans le ledger | | | écart au 0,84 non chiffré | DEMONSTRATED pour l'absence de tarif ; NOT OBSERVABLE pour le montant |
| C7 | L'arrêt final ignore la suffisance INSUFFICIENT si la disposition est terminale | `semanticContinueWork` 565-572, checkpoints SEGMENT_COMPLETE | B, C | état final INSUFFICIENT et tour COMPLETE, cause différente de BUDGET | la disposition exacte du dernier appel n'est pas stockée | raccourcit le dernier segment | | réponse livrée avec inventaire non lu | STRONGLY SUPPORTED |
| C8 | Le signal de stagnation compte les sources nouvelles, pas l'utilité | `cognitive-conductor.ts` 466 | B | 16 sources puis 45, pas de checkpoint NO_PROGRESS | | laisse continuer | | | DEMONSTRATED comme non-déclenchement |
| C9 | Git et WEB partagent C1 et C2, pas C3 | ledger T08 sans WEB | C | 0 `webCalls`, même marqueur, même forme de tokens | | le mur Git est du Sol et des lectures | 909844 | | DEMONSTRATED |
| C10 | Les segments T08 1, 4 et 6 n'ont pas d'usage | ledger | C | index absents, `segmentCalls` 9 | | UNKNOWN | UNKNOWN | | DEMONSTRATED comme absence ; cause HYPOTHESIS |

Cause principale du temps WEB : C3, alimentée par C1. Cause principale du volume affiché : C2. Cause principale commune WEB/Git du nombre de segments : C1. Ce n'est pas une seule cause unique pour les deux familles. Les symptômes secondaires sont le coût affiché rassurant, la consultation limitée, et la phrase de consultation non ouverte.

## 19. Impacts et risques

Le Pilote attend plusieurs minutes pour une recherche que la demande bornait à deux ou trois textes. Le coût Nora est petit. Le coût Terra estimé du travail est incomplet, et le frais d'outil est inconnu. L'enveloppe de sécurité compte des tokens déjà additionnés, donc un futur travail long peut être coupé par un plafond qui ne mesure pas la fenêtre réelle.

Le risque d'une correction mal placée : couper le contexte, baisser la qualité de lecture, ou monter le plafond d'appels. Monter `maxProviderCalls` allongerait chaque segment et gonflerait la somme. Tronquer les sources contredirait le contrat de lecture. Réintroduire un agent WEB autonome recréerait un second décideur.

N03 ne doit pas repartir sur cette conduite si Morris retient le diagnostic. Aucune réserve N01 n'est fermée par ce cycle.

## 20. Options de résolution

Aucune n'est décidée. Aucune n'est implémentée.

Option 1 — Frontière technique sans question métier. Quand le SDK atteint `max_turns` ou casse sa sortie structurée, checkpoint de segment sans fabriquer la question `seg-boundary-remaining` et sans forcer `workDisposition=CONTINUE`. Le segment suivant ne s'ouvre que si la qualification réelle de Nora, ou un vrai trou métier déjà ouvert, le demande. Propriétaire : adaptateur Nora et conducteur. Bénéfice : arrête la boucle commune WEB/Git. Risque : un travail légitimement long s'arrêterait trop tôt s'il ne restait plus que cette question synthétique pour continuer. Parade : conserver les acquis et permettre une reprise Pilote, ce que le texte d'échec honnête fait déjà plus bas dans le même fichier. Blast radius : tous les profils qui utilisent le barème à 8 appels. Preuve future : un segment qui atteint 8 appels ne doit pas créer cette question, et un travail qui a déjà deux pages utiles doit pouvoir s'arrêter.

Option 2 — Ne pas compter une découverte comme un progrès suffisant pour ignorer la stagnation, et ne pas relancer une recherche dont l'URL est déjà dans l'inventaire du travail. Propriétaire : conducteur et registre WEB. Bénéfice : moins de recherches Terra répétées. Risque : rater une deuxième formulation utile. Ce n'est pas un quota universel de recherches. Les protections query-only, réseau et provenance restent.

Option 3 — Projection en trois grandeurs : dernière fenêtre du segment, somme des invites, entrée non cachée. Ne plus présenter la somme comme « les tokens du travail » sans le qualifier. Rattacher `public_web.isolated_search` au travail dès que le travail est réclamé, y compris avant le premier index de segment. Laisser le frais hébergé en UNKNOWN tant que `num_requests` n'est pas lu, et l'afficher comme inconnu plutôt que comme inclus dans le 0,23. Propriétaire : ledger et projection. Risque : les totaux historiques changent d'apparence. Les lignes passées ne doivent pas être réécrites. Impact FinOps : c'est la correction d'observabilité, pas une baisse de prix réelle.

Option 4 — Ne pas retenir. Augmenter les budgets, imposer une alternance Luna/Terra/Sol, tronquer le contexte, ou coder un nombre fixe de sources. Ces options masquent C1 ou dégradent la lecture.

Séquencement si Morris retient un macro-lot : d'abord l'option 1, parce qu'elle coupe la cause commune de continuation. Ensuite l'option 3, parce que les chiffres actuels empêchent de juger un correctif. L'option 2 est utile pour le WEB mais ne traite pas T08.

## 21. Macro-lot candidat

Nom de chantier, pas d'un composant : efficience des investigations cognitives, progression, terminaison et observabilité.

Périmètre proposé : option 1 et option 3 ensemble, option 2 si le premier lot laisse encore des recherches répétées. Pas de nouveau moteur de conduite. Pas d'agent WEB concurrent. Pas de changement de politique de modèles dans le même lot, pour ne pas mélanger les causes. Pas de migration. Les travaux historiques restent tels quels.

Condition de sortie : les scénarios de la section suivante, sur le même candidat, montrent une recherche ciblée qui s'arrête sans question synthétique, un total de tokens expliqué, et le coût Terra du travail soit rattaché soit explicitement UNKNOWN. Qualité de réponse et provenance inchangées sur un cas interne.

Décision d'architecture : non consommée. Morris arbitre avant tout mandat de delivery.

## 22. Stratégie de qualification future

Aucun de ces scénarios n'a été exécuté ici.

A. Plusieurs documents internes. Référence empirique actuelle : environ une minute, un segment, sur le dossier Intervenio.
B. Git ciblé, peu de fichiers.
C. Git profond, du type T08. Critère : pas de question `seg-boundary-remaining` si le modèle a déjà de quoi répondre ; segments sans usage expliqués.
D. WEB simple, deux ou trois pages. Critère : quelques recherches, ouvertures distinguées des découvertes, pas de formulation « consulté » sur une source seulement découverte.
E. WEB qui exige vraiment un approfondissement.
F. Page refusée ou partielle. Critère : refus visible, pas une nouvelle série de recherches équivalentes.
G. Mélange interne, Git et WEB.
H. Information suffisante mais non exhaustive. Critère : arrêt sans inventaire artificiellement ouvert par le serveur.
I. Investigation longue réellement nécessaire. Critère : la continuation est portée par une question métier, pas par le plafond de tours.
J. Reprise sans perte des acquis.

Pour chaque famille : fidélité, absence d'invention, provenance, mur, nombre d'appels Nora, nombre de recherches, dernière fenêtre et somme, coût avec les inconnus nommés, terminaison, protections réseau et query-only intactes. Pas de SLA chiffré sans arbitrage. Les tests déterministes peuvent couvrir la non-création de la question synthétique et la non-addition naïve. La preuve de durée et de qualité reste LIVE, sous un GO distinct.

## 23. Réserves et données manquantes

- Disposition structurée de chaque appel : non persistée. L'inférence d'arrêt par disposition terminale est STRONGLY SUPPORTED, pas une capture du JSON de sortie.
- Révisions 5 et 6 : continuation démontrée, part du plafond technique non isolée.
- `num_requests` hébergé et montant du frais WEB : UNKNOWN.
- Écart entre 0,53 USD estimés le 03/12 et 0,84 USD OpenAI : UNKNOWN. Pas d'Admin API.
- Durées des appels Nora : UNKNOWN.
- Modèle Luna appliqué : UNVERIFIED.
- Trois segments T08 sans usage : cause non établie.
- Code du 27/11 non relu commit par commit. Le marqueur persisté relie le comportement au mécanisme encore présent dans `50c4bce3`.
- Motifs fins des ouvertures LIMITED de N02-07 : non extraits un par un.
- Le souvenir de 20 minutes n'est pas rapproché d'un second travail.
- Aucune nouvelle preuve LIVE.

## 24. Décisions Morris

1. Retenir ou non C1, C2 et C3 comme causes à corriger avant N03.
2. Autoriser ou non un mandat de delivery pour le macro-lot proposé, options 1 et 3 d'abord.
3. Dire si l'option 2 entre dans le même lot ou dans un suivant.
4. N03 reste en attente. Aucune réserve N01, MP-14, MP-15 ou MP-16 n'est fermée.
5. Aucun changement de modèle, de budget ou de sécurité n'est proposé comme décision par défaut.

## 25. Contrôles finaux

Lecture seule. Aucun fichier produit modifié. Aucune migration. Aucun redémarrage. DEV 85423 et RECETTE 96312 laissés en place. Bases non écrites : transaction READ ONLY. Aucun appel fournisseur facturable. Aucun secret recopié. Le fetch du commit documentaire n'a pas déplacé de worktree. Les trois JSON live préexistants ne sont pas modifiés.

Fake / Real : le diagnostic porte sur des événements RECETTE historiques et sur le code servi. Il n'est pas une nouvelle preuve LIVE. Il n'est pas READY FOR REAL. Il n'est pas une validation de correctif.

## 26. Verdict

DIAGNOSTIC COMPLETE WITH RESERVES — READY FOR CHATGPT REVIEW

Les réserves sont les grandeurs UNKNOWN de la section 23, pas l'absence de cause. Le temps WEB est porté par les recherches Terra répétées et par la continuation de segment. Le volume affiché est une somme d'invites. Git partage la continuation et la somme, pas la recherche Terra. Le 0,23 USD ne contient ni les recherches orphelines ni le frais d'outil, dont le montant reste inconnu.

Ce verdict ne valide aucun correctif, n'autorise aucun delivery et ne reprend pas N03.

## 27. Fichiers

Fichiers produit créés : NONE
Fichiers produit modifiés : NONE
Diff produit : NONE

Artefact de cycle : `.tmp-sfia-review/chatgpt-review.md`, non commité sur la branche produit.

END OF REVIEW PACK
