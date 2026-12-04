# SFIA Studio Next — Suivi de la conduite cognitive autonome et de la délégation adaptative de Nora

**04/12/2026 — v0.1 — DOCUMENTED / suivi vivant D1, non normatif.**

| Champ | Valeur |
|---|---|
| Périmètre | R5 / ML5 — macro-lot unique, deux capacités de construction |
| État | Capacité 1 reçue techniquement avec réserves ; qualification LIVE préparée, non exécutée ; capacité 2 NOT STARTED |
| Mandat Morris | 04/12 : actualisation documentaire directe sur Git et création d'un suivi si utile ; aucun changement normatif ou runtime |
| Branche | `fix/next-cognitive-investigation-efficiency` ; base avant consolidation `72509f5a51315a04254708654a8a5f799d8459c3` |
| Main | `d0544f44d8d9676dbe04682948f6daf90ec3a6a7` ; candidat non mergé |
| Limites | État local, DB et runtime NON OBSERVÉS directement ; résultats d'exécution rapportés par Cursor |
| Gouvernance globale | R5 IN PROGRESS / ML5 OPEN / N01–N02 ACCEPTED WITH RESERVES / N03 ON HOLD / N04–N08 NOT RUN / R6 NOT STARTED / V01–V12 DEFERRED / NO RELEASE / NOT ADOPTED |

## 1. Objet et sources

Point d'entrée de reprise dans un nouveau chat : conserver les acquis, décisions, preuves, écarts, dépendances, travaux à faire et gates. Ce document ne remplace ni la Roadmap, ni la conception, ni les contrats, ni les as-built, ni les preuves. Aucun nouveau macro-lot ni processus parallèle.

- [SEF](../../../governance/SEF.md), [Roadmap](../../../governance/roadmap.md), [nommage](../../../governance/product-naming-conventions.md), [ENV-01](../../../governance/environnements-recette-et-promotions.md), [versioning](../../../governance/product-versioning.md).
- [Décision Morris du 04/12](../../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md), [conception v0.6 et cartographies](../../../architecture-technique/nora/convergence-openai-studio/conception-conduite-cognitive-et-delegation.md), [conducteur](../../../architecture-technique/conducteur-cognitif-et-production-nora.md), [efficience v2.0](../../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md), [SEM](../../../governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md).
- [Suivi ML5](../suivi-realisation-gouvernee-et-resultats-ml5.md), [allocation/FinOps](../allocation-cognitive-adaptative-et-finops.md), [delivery-history](../../delivery-history.md), [dossier de qualification](../../../validation-qualite/qualification-integree/dossier-qualification-integree.md), [registre de couverture](../../../validation-qualite/couverture/ml5-registre-couverture-et-revue-developpement.md).

Git et preuves > décisions > documents > mémoire > hypothèses. Les références immuables des publications permettent une reprise sans l'ancien chat.

## 2. Vision et dispositions acquises

Simplifier les responsabilités pour préserver la qualité cognitive et améliorer l'efficience, non multiplier les agents. Nora comprend, qualifie, organise, raisonne, choisit ses moyens et outils, apprécie la suffisance et restitue. Studio fournit, protège, admet, persiste et garantit les effets propriétaires ; le Pilote décide via HumanDecision.

| Orientation validée le 04/12 | Disposition |
|---|---|
| Conduite native | Runner Agents SDK principal, retrait des reconductions intellectuelles redondantes après preuve |
| Qualification sémantique | SEM-01–08, proportionnalité, pas de routeur lexical ni seconde autorité cognitive |
| Allocation | Nora propose, Studio admet ; Luna Medium au départ ; découplage de la segmentation |
| Délégation | Agents as Tools facultatif, Nora interlocutrice et responsable de consolidation, initialement read-only interne/Git, pas de récursion par défaut |
| Autorités propriétaires | D1–D9 préservés ; compatibilité D3–D7, readiness distincte de suffisance, filiation, mandat, fingerprint, idempotence |
| Continuité | PostgreSQL unique ; primitives natives supplémentaires selon besoin et preuve, sans pivot de stockage |
| Restitution | Résultat durable indépendant du transport ; récupération sans nouvelle génération |
| Ressources | 1M tokens réévaluation / 2M plafond administratif ; 120 segments historique jusqu'à protection équivalente qualifiée ; pas de conversion arbitraire en appels |
| Calibration ultérieure validée | 32 tours SDK communs expérimentaux sous transport substitué seulement ; 2/8/8 hors expérimentation ; pas d'adoption opérationnelle |
| Limites locales | D4/Git/durée/caractères inchangés ; réexaminer selon preuve, pas de hausse arbitraire |
| Revue | Deux publications obligatoires : DEV Review Snapshot complet et Review Handoff FULL |

Arbitrage Morris du 04/12 : « tant que le snapshot de dev suffit a combler la lacune du review handoff incomplet on continue ». Une lacune de contenu peut être compensée pour la revue technique si le snapshot vérifié donne accès à toutes les modifications manquantes. La non-conformité FULL reste signalée ; aucune dispense de produire le FULL, aucun remplacement des preuves d'exécution, aucun amendement du template SFIA v2.6. Pas de cycle documentaire séparé pour une lacune ainsi compensable.

## 3. Origine et capitalisation

Equipéo, 03/12 : échec utilisateur malgré réponse serveur COMPLETE de 14 685 caractères ; 14 min 20 s, 6 segments, 664 865 tokens cumulés d'enveloppe, travail OPEN/CONTINUE malgré SUFFICIENT ; 77 sources découvertes, 14 partielles, aucune consultée. Cause réseau précise et qualité de la réponse non établies ; compteurs FinOps UI antérieurs à la fin, non assimilables aux totaux serveur. [Diagnostic immuable](https://github.com/mcleland147/sfia-workspace/blob/7e4cdd3c742b1ec4f0e18a347f95dc22408498a6/sfia-review-handoff/latest-chatgpt-review.md) ; [rapport LIVE historique](../../../validation-qualite/qualification-integree/rapport-essai-live-web-equipeo-20261203.md).

A/B reçus avec réserves de construction, acquis C préservés, CT-10/11 différés. Ne pas réintroduire l'agent WEB imbriqué : service WEB direct conservé. Pas de reprise Equipéo/N03 ni de clôture historique par ce suivi.

## 4. Historique des travaux et preuves

Tous les passages appartiennent au même macro-lot. Aucun snapshot de revue n'est une livraison produit intégrée. Le code historique servi reste distinct des candidats locaux.

| Passage | Acquis et réserve | Source | Handoff |
|---|---|---|---|
| Conception / D2 | Cartographies, sept orientations, cinq dispositions validées ; faisabilité statique favorable avec conditions | [72509f5a](https://github.com/mcleland147/sfia-workspace/commit/72509f5a51315a04254708654a8a5f799d8459c3) | [Diagnostic](https://github.com/mcleland147/sfia-workspace/blob/7e4cdd3c742b1ec4f0e18a347f95dc22408498a6/sfia-review-handoff/latest-chatgpt-review.md) |
| Premier socle | Suppression des reconductions intellectuelles ; tests unitaires rapportés ; pas de build/DB/navigateur/LIVE | Local | [725148b7](https://github.com/mcleland147/sfia-workspace/blob/725148b7341d3dfd723fe93e490f47d8fcda7ecc/sfia-review-handoff/latest-chatgpt-review.md) |
| Protection et diagnostic SDK | Garde partiel ; limites 2/8/8 trop courtes ; STOP calibration | [f504a8a1](https://github.com/mcleland147/sfia-workspace/tree/f504a8a10a736f5ff93910cc53019aeda61a5023/projects/sfia-studio-next) | [4d329136](https://github.com/mcleland147/sfia-workspace/blob/4d329136f4122d8c439618a2ad5a10287f9d1484/sfia-review-handoff/latest-chatgpt-review.md) |
| Calibration | 32 expérimentaux ; preuve SDK à 9 et 32, garde séparé ; réserve et comptage à régulariser | [d5b38561](https://github.com/mcleland147/sfia-workspace/tree/d5b38561df1361f97c1eac04523d6d0b4e254b35/projects/sfia-studio-next) | [80533909](https://github.com/mcleland147/sfia-workspace/blob/80533909e1aa34e39914d26b63b79c53188213a1/sfia-review-handoff/latest-chatgpt-review.md) |
| Intégration SDK | Adaptateur Nora + SDK + garde en campagne ; build isolé, smoke /login ; écart hors campagne, état de campagne disparu | [722ae755](https://github.com/mcleland147/sfia-workspace/tree/722ae75516721af712f4add1f82469f616c4dbd9/projects/sfia-studio-next) | [293d43aa](https://github.com/mcleland147/sfia-workspace/blob/293d43aa2c785995d73fa50f3698dfdd229844ad/sfia-review-handoff/latest-chatgpt-review.md) |
| Qualification applicative | Nominal hors campagne, isolation, service + PostgreSQL et rejeu même clé rapportés ; revue de réception ouverte | [74900acf](https://github.com/mcleland147/sfia-workspace/tree/74900acf59118eeb43c745a68e38325882cd6e57/projects/sfia-studio-next) | [1007a0ab](https://github.com/mcleland147/sfia-workspace/blob/1007a0ab53e684a1b61f55b823dd2eb01ea13fbe/sfia-review-handoff/latest-chatgpt-review.md) |

Le dernier candidat est apparu pendant la consolidation : les deux refs et chemins modifiés ont été contrôlés, trois nouveaux tests lus ciblément. Il est soumis à revue, non reçu. La présente note n'est pas la Critical Review de ce candidat.

## 5. Identité technique du dernier candidat

| Élément | Valeur / niveau |
|---|---|
| Snapshot | `74900acf59118eeb43c745a68e38325882cd6e57`, parent 722ae755 |
| Arbres rapportés | Racine 64301a68efee8e62498bbe5411f74aeeca2604ad ; web 059463717629005b78f22e1d8a7a57b5dca7bfa0 |
| Diff | 7 fichiers depuis 722ae755, +469/-7 ; cumul 27 fichiers +2287/-206 rapporté, chemins vérifiés |
| Handoff | `1007a0ab53e684a1b61f55b823dd2eb01ea13fbe`, blob 8e76a931ee14540b4e76d234d842b146ba437b76 |
| SDK | @openai/agents 0.21.0 rapporté |
| Build expérimental précédent | 49ZlgurZlXOPS-d-cWuw3, smoke /login 200, processus arrêté |
| Dernier build expérimental | cB_qOojG0IvIyCwGiaJOr, compilation/types réussis rapportés, serveur isolé non laissé en écoute |
| DEV servi (rapporté) | :3100 PID 6952, build WbRA397NzCIeK0Hi_0fLt, ancien code 7391b90a, PG :5433 sfia_next_dev schéma 031 |
| RECETTE (rapportée) | :3200 PID 96312, inchangée |
| DB qualification | sfia_next_e2e, transport substitué hors campagne, test rapporté |
| Version | 0.0.0-dev / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED |

Le HEAD documentaire avance par ce mandat, sans changer l'arbre web de la branche produit. Le prochain contrôle Cursor doit préserver les travaux locaux : FF après contrôle de non-chevauchement, sans reset ni merge de la branche de revue. Les snapshots restent construits depuis la base 72509f5a jusqu'à réalignement explicite.

## 6. Capacité 1 — Socle cognitif natif mono-agent

| Composante | État au checkpoint | Reste à faire / exit |
|---|---|---|
| Conduite native | Implémentée dans le candidat ; SDK et garde intégrés | Qualifier les parcours représentatifs ; pas de second conducteur permanent |
| Qualification / terminaison | QUALIFIED sur scénarios testés ; reste libre obsolète non bloquant, nécessité structurée conservée | Contradictions, couverture exhaustive, production et états durables ; aucune relance artificielle |
| Calibration | 9 réponses et arrêt exact à 32 avec garde en campagne | Investigation >8 hors campagne ; adoption opérationnelle distincte |
| Admission cumulative | Comptage natif et sortie bornée hors campagne, une génération nominale rapportée ; inconnues et créneaux corrigés | Revue de la borne nominale au reliquat d'enveloppe (max_output_tokens), compatibilité fournisseur/familles d'émission, cumul, coût/latence ; pas de nouveau seuil sans GO |
| Réserve | Refus pré-réseau à l'approche des 12k ; restitution technique honnête | Synthèse cognitive sous contrainte non démontrée ; qualifier le niveau utile, éviter la surarchitecture |
| Allocation | Luna Medium initiale ; proposition/admission existantes | Adaptation effective modèle/effort à qualifier dans le nouveau nominal |
| Outils | Services D4/Git/WEB existants, WEB direct | Investigation prolongée hors campagne, non-régression egress/provenance/confidentialité |
| Campagnes | Un chemin non vide ne suffit plus à supprimer un fichier arbitraire ou une enveloppe protégée d'un autre processus | g-live-env-test absente, non reconstruite, non réutilisable |
| Continuité / DB | PostgreSQL e2e rejoué : tour durable, même clé, lease, échec technique sans perte d'acquis, continuité de contrat | Un test D7 historique reste une non-régression de composant, pas à lui seul le parcours Nora intégré |
| Build / navigateur | Build isolé qc93WWKaftHacxsbF9Jbg, port 3198, transport substitué ; perte d'ACK après persistance puis reprise sans nouvelle génération | Les suites historiques à fixture UNKNOWN ne sont pas cette preuve |
| Qualité / efficience | Aucun nouvel essai facturable | LIVE borné sous GO, corpus comparable ; objectifs indicatifs WEB ciblé 120 s/Git approfondi 360 s, pas des quotas |

Nouveaux tests lus ciblément : [nominal hors campagne](https://github.com/mcleland147/sfia-workspace/blob/74900acf59118eeb43c745a68e38325882cd6e57/projects/sfia-studio-next/web/tests/unit/native-nora-nominal.integration.test.ts), [isolation des campagnes](https://github.com/mcleland147/sfia-workspace/blob/74900acf59118eeb43c745a68e38325882cd6e57/projects/sfia-studio-next/web/tests/unit/campaign-state-isolation.test.ts), [service PostgreSQL](https://github.com/mcleland147/sfia-workspace/blob/74900acf59118eeb43c745a68e38325882cd6e57/projects/sfia-studio-next/web/tests/integration/native-application-turn.pg.test.ts). Leur existence et leurs assertions ne constituent pas une réexécution par ChatGPT.

### Gate intermédiaire

1. Revue indépendante 74900acf/1007a0ab, notamment parité hors campagne, borne nominale de sortie et isolation.
2. Qualification résiduelle proportionnée : D3–D7, navigateur, allocation/restitution, continuité ; regrouper les preuves plutôt que multiplier les micro-cycles.
3. Réception technique Morris ; décision sur 32 opérationnels, borne de sortie et disposition de g-live-env-test.
4. GO distinct de bascule DEV et LIVE borné : candidat, build, modèle, données, budget, critères, arrêt et rollback.
5. Réception de la référence mono-agent à qualité comparable, efficience et résultat utilisateur démontrés.

## 7. Capacité 2 — Délégation cognitive adaptative (NOT STARTED)

| Ensemble de développement | Résultat attendu / preuve |
|---|---|
| Agents as Tools | Nora choisit facultativement une mission déléguée ; parent responsable de la synthèse, pas de transfert d'autorité |
| Mission / contexte | Contexte minimal, objectif, résultat attendu, sources et limites ; isolation et droits hérités/admis |
| Spécialisation utile | Premier périmètre interne/Git read-only ; investigation, analyse ou challenge selon valeur réelle, catalogue non imposé |
| Ressources parent/enfants | Admission et comptabilité cumulatives, modèle/effort admis, protection de restitution, concurrence maîtrisée |
| Parallélisme | Investigations indépendantes lorsque profitable, pas de délégation systématique ni récursive par défaut ; consolidation par Nora |
| Échec et continuité | Sources, acquis et incertitudes ; spécialiste indisponible/annulé/incomplet sans perte d'autorité ni effet non autorisé |
| Qualification comparative | Mono-agent vs multi-agent : qualité, profondeur, fiabilité des sources, latence, consommation/coût, résultat utilisateur |
| Simplification / exit | Retirer seulement les mécanismes redondants dont le remplacement est prouvé ; WEB direct, services propriétaires et PostgreSQL conservés |

Agents de production ou d'effet externe non autorisés par la délégation read-only initiale. La topologie détaillée et les limites parent/enfants restent à raccorder aux contrats existants dans le futur mandat.

## 8. Trajectoire et réserves

| Ordre | Étape | État |
|---|---|---|
| 1 | QA de sortie du socle mono-agent | PREUVE EXÉCUTÉE — RÉCEPTION MORRIS EN ATTENTE |
| 2 | Réception technique, calibration opérationnelle, activation DEV et LIVE | GO DISTINCTS REQUIS |
| 3 | Réception de la référence mono-agent | NOT PASSED |
| 4 | Développement et qualification de la délégation read-only | NOT STARTED |
| 5 | Comparaison, qualification intégrée et exit du macro-lot | NOT RUN |
| 6 | Reprise ML5 à partir de N03 sous GO | ON HOLD |
| 7 | N04–N08, variantes et qualification globale R6 | NOT RUN / DEFERRED / NOT STARTED |

N02-A-01/02/03 et MP-14/15/16 ouverts ; Q04 Git LIVE non rejoué, Q05 non apparié, Q06 utilisateur échoué ; Q01–Q14 non validés globalement. CT-10/11 différés. Aucun GO LIVE, délégation, commit produit technique, PR, merge, migration ou promotion déduit de ce document.

## 9. Reprise et maintenance

Relire SEF, Roadmap, décision du 04/12, conception et ce suivi sur la branche réellement courante. Vérifier main, HEAD, dernier Handoff et snapshot avant analyse structurante ; comparer les candidats, lire les fichiers/tests/consommateurs. Distinguer preuves rapportées, code relu, tests réexécutés et décision Morris. Actualiser le checkpoint, l'historique, les états par capacité, les réserves et le prochain gate après chaque revue utile ; synchroniser les pointeurs nécessaires, sans dupliquer les contrats. Pour les prompts Cursor, lire routing guide et template SFIA v2.6 depuis Git. État local inaccessible = NON OBSERVÉ. Pas de mandat permanent D1 ni de modification normative D2 implicite.

## 10. Consolidation documentaire

Allowlist D1 : présent suivi, section factuelle de la Roadmap, renvoi non normatif de la conception, suivi allocation/FinOps, dossier de qualification, registre de couverture. Branche candidate seulement, base 72509f5a. Le conducteur, le suivi général ML5 et delivery-history comportent des modifications dans le snapshot Cursor : préserver ces fichiers sur la branche produit et les réconcilier lors du gate Git technique approprié. Décisions et contrats normatifs intacts. Aucun changement de code, tests, main, branches de revue, DB, CI ou environnement.

**DOCUMENTED — LIVE TRACKING / APPLICATION TECHNICAL CANDIDATE SUBMITTED FOR REVIEW / NO PRODUCT INTEGRATION OR PROMOTION.**

## 11. Poursuite du 04/12 — borne catalogue

Base documentaire locale réalignée sur `9a183b56` par fast-forward. Les travaux techniques locaux sont restés non commités.

La sortie d'une génération nominale est le minimum du reliquat d'enveloppe au-dessus de la réserve, de `outputMaxTokens` du catalogue (128 000) et de la place restante dans `contextMaxTokens`. Une borne explicite plus basse est conservée. Un modèle absent du catalogue est refusé. Les 32 tours ne s'appliquent que si le client fournisseur a été installé avec un transport substitué.

Preuves exécutées dans ce passage : borne effective, demande nominale à 128 000, neuf générations hors campagne, garde, PostgreSQL `sfia_next_e2e` pour une réponse persistée et un rejeu de même clé. Les suites navigateur historiques ne sont pas rejouées : elles injectent un état UNKNOWN et visent un serveur DEV, pas ce candidat sous transport substitué.

`g-live-env-test` reste absente et non réutilisable. Aucune reconstruction. Délégation non commencée. NO RELEASE. NOT ADOPTED.

## 12. QA de sortie — 04/12

GO Morris : qualifier le candidat fe4c7e76, sans rouvrir l'architecture. Base produit `9a183b56`. DEV :3100 et RECETTE :3200 non utilisés.

Exécuté sur `sfia_next_e2e`, port PostgreSQL 5433, schéma 031 :

- tour applicatif persisté et rejeu de la même clé ;
- commande de tour, y compris outil D4 sur le profil analyse ;
- lease expiré ;
- échec technique : acquis antérieurs conservés, travail non RUNNING ;
- continuité de réalisation et de contrat : suites passées ;
- garde de ressources, borne catalogue, frontière WEB, comptage E03, pré-effet Cursor.

Le navigateur a visé le build isolé `qc93WWKaftHacxsbF9Jbg` sur 127.0.0.1:3198. Le fournisseur est substitué dans le processus : les hôtes OpenAI ne sortent pas. Après persistance, la réponse HTTP est abandonnée. Le bandeau de reprise affiche le message assistant. Le brouillon saisi ensuite est conservé. Le compteur de générations ne bouge pas à la réconciliation.

Réserves : la synthèse cognitive sous contrainte n'est pas démontrée (le refus de réserve produit la restitution technique). L'adaptation de modèle au-delà de Luna Medium initiale n'est pas une application effective nouvelle. Les suites navigateur historiques qui forcent la fixture Nora ne constituent pas cette preuve et n'ont pas été rejouées comme substitut. `g-live-env-test` reste perdue. Aucune réception, aucune adoption, aucun LIVE.

## 13. Préparation LIVE — 04/12, non exécutée

Morris a reçu le candidat `9f3dceaa` avec réserves. La campagne `native-mono-agent-live-20261204-01` n'existe pas et n'a pas été créée. `g-live-env-test` est définitivement non réutilisable.

Les 32 tours sur un client réel ne s'activent que si la lane est DEV, la porte de campagne est ouverte, l'autorisation nomme exactement cette campagne, et l'enveloppe requise est active et non suspendue. La variable expérimentale seule ne change rien. Le transport substitué n'est pas une autorisation LIVE. Une qualification LIVE refuse la substitution OpenAI et les fixtures Nora, et n'enchaîne pas les superviseurs historiques.

Le tarif Standard du 04/12 est confirmé : Luna 0,10 / 0,50 USD par million, Terra 1 / 5, recherche WEB 10 USD pour 1 000 appels plus les tokens au tarif du modèle. Au-dessus de 272 000 tokens d'entrée, le tarif long contexte s'applique à toute la requête. Le prix de `POST /responses/input_tokens` n'est pas publié. En le comptant au pire comme une entrée Terra de la borne par requête, quatre scénarios et un plafond de 32 tours dépassent 5 USD. Aucun appel n'a été émis.

PREPARED — NOT RUN. STOP — LIVE BUDGET NOT QUALIFIED.
