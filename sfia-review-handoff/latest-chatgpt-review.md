# SFIA Studio Next — Diagnostic causal de l'échec WEB Equipéo

- Date de lecture : 2026-12-03T18:53:07Z
- Cycle : 12 — Observabilité / RUN readiness
- Profil : Standard
- Typologie : RUN / diagnostic INC
- Méthode : SFIA v2.6
- Review pack : full
- Review Handoff Git : required
- Mode : publish-in-cycle
- Push : oui — L3 borné
- CKC détaillé : absent. Guidance seulement, sections 4.12 des sources de repli. Aucune autorité d'exécution.
- Verdict : DIAGNOSTIC COMPLETE WITH RESERVES — READY FOR CHATGPT REVIEW

Instruction : avant de répondre à Morris, ChatGPT lit `sfia/review-handoff`, fichier `sfia-review-handoff/latest-chatgpt-review.md`, et confronte ce diagnostic au candidat `7391b90a` et au rapport Equipéo.

## Conclusion

Nora a bien mené une investigation, puis a écrit une synthèse. Morris ne l'a pas vue, et le travail est resté ouvert.

Le problème fondamental n'est pas une panne OpenAI ni un plafond FinOps. Nora a traité la demande comme une vérification des textes complets. Chaque segment a ajouté des découvertes et des lectures partielles, jamais une source consultée. Studio a pris ce travail restant pour une raison de continuer, tant que la suffisance n'était pas déclarée. Le budget local d'une investigation autorise 40 segments. Le seuil de réévaluation à 1 million de tokens n'a pas été atteint. Au sixième segment, Nora a jugé l'enquête suffisante et le serveur a enregistré une réponse de 14 685 caractères. Les deux tâches « vérifier les passages complets » sont restées dans l'état. Le résolveur terminal a donc laissé le travail OPEN, motif CONTINUE. Pendant ce temps, le navigateur avait déjà perdu la requête longue. L'écran « Interruption / reprise » décrit cette perte de transport, pas un échec de génération.

Les corrections A et B ont séparé des mécanismes. Elles n'ont pas changé le comportement qui compte ici : une lecture partielle ne clôt pas le besoin, une nouvelle URL partielle compte comme un progrès, et une demande approfondie peut enchaîner des segments jusqu'à une restitution tardive que l'interface ne montre pas.

Efficience : NOT VALIDATED. Aucun correctif dans ce cycle.

## 1. Identité

| Élément | Valeur observée |
| --- | --- |
| Dépôt | mcleland147/sfia-workspace |
| Branche locale | `fix/next-cognitive-investigation-efficiency` |
| HEAD local, candidat testé | `7391b90ae93b25e12daae7383029458054b1a7f4` |
| HEAD distant documentaire | `e6c20db25bddeefe8f3bfd7f73e02adc427bb137` |
| Delta distant | 7 fichiers de documentation, aucun fichier sous `web/` |
| Arbre web local, construction `822bead2` et distant | `35d997da9a083c39a8d2fe50eff27a2abb09a1d8` |
| Base main | `d0544f44d8d9676dbe04682948f6daf90ec3a6a7` |
| Build servi | `WbRA397NzCIeK0Hi_0fLt`, répertoire de construction |
| Processus DEV | PID 6952, parent 1, démarré 18:17:47Z, encore en écoute sur 127.0.0.1:3100 à 18:53Z |
| Base DEV | `sfia_next_dev`, PostgreSQL hôte 5433, table `realization_continuity_operations` présente |
| RECETTE | PID 96312, 127.0.0.1:3200, build `AuNZFsWq4nk3_01OOf6mV`, non touchée |
| Lane et WEB du processus | DEV, recherche activée et LIVE |
| Version | 0.0.0-dev, NO RELEASE, NOT ADOPTED |
| Worktree | HEAD non déplacé. Seul non suivi : `.tmp-sfia-review/` |

Le tampon d'observabilité des événements `SFIA_OBS` porte `SFIA_SOURCE_SHA=d265611b19508401df2f53b9808bb6dc04ba4c82` et `SFIA_BUILD_ID=QdA8TtkSPo4b5L2_cuWe3`. Ces deux variables sont héritées par le processus et absentes du fichier DEV autorisé. Elles ne sont pas l'identité du build servi. Le comportement observé, notamment les lignes de durée de génération, correspond au code du candidat, pas à cet ancien tampon.

Aucun traitement n'était encore actif à 18:53Z. Dernière écriture du travail : 18:36:47Z. Bail vide. Aucune observation non attribuée sur le projet dans la fenêtre. Aucune reprise, aucun appel fournisseur, aucune écriture.

## 2. Incident exact

Projet Equipéo `proj_f25869b4-bb22-4e67-aa82-73e3c3de5446`. Conversation `conv_fa0a135d-1bc5-4870-8c70-32c4bf4eb957`.

Deux tours, même demande publique de bonnes pratiques de maintenance multisites.

| Tour | Heure UTC | État | Identité |
| --- | --- | --- | --- |
| Premier | 18:13:21Z | FAILED | `tcmd_195b46bb-d7c1-4bde-9440-289e8644642d`, message assistant 155 caractères |
| Second | 18:22:27Z → 18:36:47Z | tour COMPLETE, travail OPEN | `tcmd_47107594-078f-4f26-8b77-a39c05b1a3c9`, travail `cgw_ebef4510-3bbf-4103-9fbc-b938a7273af3` |

Le message du premier tour est exactement le refus de garde : `NORA_OPENAI_LANE_GUARD (OPENAI_EXPECTED_FP_MISSING)`, aucun appel OpenAI. Ce n'est pas l'essai d'efficience. Il précède la remise en service.

Le second tour a l'opération `op_e6ca46f2-8fc9-47d1-8a4a-c5d68e477dfd`. Le message utilisateur est `msg_f2c5e890-b150-4180-a069-93cf7585a89d`. Le message assistant `msg_af0662ef-4d1b-4190-9f8f-4d22b61a68ea` est COMPLETE, 14 685 caractères, génération `gen_952608ab-534a-4700-8d2d-83e5af0c1f20`, écrit à 18:36:47Z. Son début est une synthèse : qualifier les situations, coordonner les acteurs, mesurer séparément. Mode Nora du résultat : `openai-agents-sdk-live`. Qualification : QUALIFIED, disposition COMPLETE, suffisance SUFFICIENT. Diffusion structurée marquée délivrée côté serveur.

Le travail, révision 8, reste status OPEN, `interrupt_cause=CONTINUE`, production COMPLETE. Suffisance de l'état SUFFICIENT. `contractReady` reste faux, motif « Résultat attendu non spécifié ». Conclusions structurées : 0. Questions : 0. Sources finales : 91 web, dont 77 découvertes et 14 partielles, 0 consultée, 0 vérifiée, 0 refusée. `inventoryExamined` reste 0.

## 3. Chronologie

Horodatages d'écriture, heure UTC. Le mur du tour va de 18:22:27Z à 18:36:47Z, soit 14 min 20 s. Les recherches WEB sont à l'intérieur des générations Nora. Leurs durées ne s'ajoutent pas au mur.

| Heure | Fait |
| --- | --- |
| 18:13:21 | Refus de garde. Aucun appel. |
| 18:17:47 | Processus DEV 6952 démarré, avant l'essai. |
| 18:22:27 | Tour reçu. Activité : orientation du travail. |
| 18:22:51–18:23:12 | Neuf recherches Terra isolées. 35 sources découvertes, aucune page lue. |
| 18:24:00 | Fin du segment 0, Luna medium. Checkpoint révision 2, SEGMENT_CONTINUE. Travail créé. |
| 18:24:47–18:25:21 | Segment 1 : une recherche, sept ouvertures, six lectures. Trois sources deviennent partielles. |
| 18:25:42–18:27:21 | Segment 2, encore Luna. Six recherches, quatre ouvertures. Cinq partielles. Proposition Terra medium enregistrée. |
| 18:27:54–18:30:30 | Segment 3, Terra medium. Trois recherches, cinq ouvertures. Partielles inchangées à 5, découvertes de 53 à 60. |
| 18:30:57–18:33:37 | Segment 4, Terra. Trois recherches, onze ouvertures. Dix partielles. Deux tâches restantes. |
| 18:34:01–18:34:39 | Segment 5, recherches et ouvertures encore en cours. C'est la fenêtre des captures « environ douze minutes » et du cliché FinOps. |
| 18:36:46 | Fin du segment 5. Checkpoint révision 7, SEGMENT_COMPLETE. Suffisance SUFFICIENT. 14 partielles, 77 découvertes, toujours 0 consultée. |
| 18:36:47 | Révision 8, cause CONTINUE, travail OPEN. Message assistant écrit. Activité : orientation terminée. |

La chaîne s'arrête là. Lecture de contrôle à 18:53Z : aucun événement plus récent.

## 4. Segments et motif du suivant

Le profil d'investigation fixe le plafond local à 40 segments (`run-nora-cognitive-turn.ts`). Six segments ne viennent pas de ce plafond. Chaque continuation vient de `semanticContinueWork` : disposition non terminale, suffisance encore insuffisante, ou travail restant non vide. `continueToOpenDiscoveredWeb` n'ouvre un segment que si Nora a déjà dit CONTINUE et qu'aucune lecture n'existe. Il peut expliquer le passage du segment 0 au segment 1. Il n'explique pas les suivants : des lectures partielles existent dès la révision 3.

| Segment | Fin | Modèle demandé | Checkpoint | Suffisance | Découvertes / partielles / consultées | Recherches / ouvertures / lectures | Durée de génération | Motif effectif du suivant |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 18:24:00 | Luna medium | SEGMENT_CONTINUE | INSUFFICIENT | 35 / 0 / 0 | 9 / 0 / 0 | 92,5 s | Aucune page lue. Travail restant : vérifier les passages complets. |
| 1 | 18:25:21 | Luna medium | SEGMENT_CONTINUE | INSUFFICIENT | 38 / 3 / 0 | 1 / 7 / 6 | 80,7 s sur l'agrégat ; ligne de durée seule absente | Trois lectures partielles. La même tâche de vérification reste. |
| 2 | 18:27:21 | Luna medium | SEGMENT_CONTINUE | INSUFFICIENT | 53 / 5 / 0 | 6 / 4 / 2 | 120,6 s | Nora propose Terra medium pour la suite. Suffisance toujours insuffisante. |
| 3 | 18:30:30 | Terra medium | SEGMENT_CONTINUE | INSUFFICIENT | 60 / 5 / 0 | 3 / 5 / 2 | 189,0 s | Le nombre de partielles ne bouge pas. De nouvelles découvertes si. |
| 4 | 18:33:37 | Terra medium | SEGMENT_CONTINUE | INSUFFICIENT | 66 / 10 / 0 | 3 / 11 / 2 | 186,8 s | Deux tâches restantes : Illinois et Cabinet Office, puis DOE et SMRP. |
| 5 | 18:36:47 | Terra medium | SEGMENT_COMPLETE, puis terminal CONTINUE | SUFFICIENT | 77 / 14 / 0 | 4 / 9 / 1 | 189,3 s | Nora restitue. Les deux tâches restent dans l'état, donc le travail reste ouvert. |

Les compteurs d'outils sont le maximum observé par génération, pas une somme de lignes. Les durées de génération seule sont 92,5 + 120,6 + 189,0 + 186,8 + 189,3 s. Le segment 1 n'a pas cette ligne. Leur somme, 589 s une fois le segment 5 exclu, est le chiffre affiché par Morris. Elle n'est pas le mur, et elle oublie le segment 1.

Le passage à Terra est la proposition enregistrée à la fin du segment 2, admise par la continuité. Ce n'est pas la cause des continuations : les trois premiers segments Luna continuaient déjà.

Aucune réévaluation 1M. Compteur d'enveloppe en fin de travail : 630 564 jetons d'entrée + 34 301 de sortie = 664 865, sous 1 000 000. Plafond 2 000 000 et 120 segments non atteints. Réserve de restitution non armée. `contractReady` faux n'a pas bloqué l'écriture du message : la readiness contractuelle est restée distincte, et aucun contrat n'était demandé.

## 5. Consultations et apport

Activité du tour : 96 événements « source découverte », 21 événements « recherche web » vers une URL, 11 URL distinctes après retrait de la requête. Hôtes ouverts : energy.gov 8, oklahoma.gov 4, smrp.org 3, gov.uk 2, et quatre hôtes une fois. Le PDF DOE et la page 2 du guide Oklahoma reviennent plusieurs fois. SMRP est redécouvert dans plusieurs segments.

Vingt-six lignes `public_web.isolated_search` sont rattachées aux segments 0 à 5. Elles correspondent à la somme des marqueurs de recherche. Les ouvertures et lectures d'outils (36 et 13 au maximum par segment) sont plus nombreuses que les 21 lignes d'activité d'ouverture : l'activité ne compte pas chaque appel. `resources.webCalls` vaut 61. Ces trois dénombrements ne sont pas interchangeables.

Apport réel : les quatre axes de la demande apparaissent dans les découvertes dès les premières minutes (priorité, délais, indicateurs, engagements). Aucune source ne passe à CONSULTED. Le travail restant, d'un bout à l'autre, demande de vérifier les passages complets de DOE, SMRP, Illinois et Cabinet Office. La profondeur demandée justifiait plusieurs références. Elle ne justifiait pas de rouvrir les mêmes hôtes sans faire progresser la couverture au-delà de PARTIAL.

Les conclusions structurées restent vides. La synthèse n'est pas dans l'état d'investigation. Elle est seulement dans le message assistant final. Un segment suivant aurait reçu le travail restant et les extraits partiels, pas une conclusion réutilisable.

## 6. Suffisance avant chaque continuation

Jusqu'à la révision 6, la suffisance mergée est INSUFFICIENT, les conclusions sont 0, et le travail restant est non vide. `semanticContinueWork` continue dans ce cas, même sans disposition relue : la disposition brute de chaque segment n'est pas stockée à part du checkpoint. Le motif SEGMENT_CONTINUE prouve que `continueWork` était vrai. Il ne distingue pas, pour les segments 1 à 4, la part exacte de la disposition Nora et celle du travail restant. Les deux vont dans le même sens : Nora a écrit elle-même les tâches de vérification.

À la révision 7, la suffisance devient SUFFICIENT et la qualification du tour est COMPLETE. `semanticContinueWork` s'arrête alors. Le segment ne continue pas. C'est le résolveur terminal qui rouvre le travail : `necessaryRemainingWork` traite un tableau de travail restant non structuré, non vide et non synthétique, comme un motif d'ouverture. Les deux phrases de vérification y sont encore. Disposition COMPLETE et suffisance SUFFICIENT ne ferment donc pas le travail. C'est le chemin `contradictoryComplete` / `keepOpen` de `cognitive-conductor-terminal.ts`.

`inventoryExamined` ignore PARTIAL. Le périmètre n'était pas en mode EXHAUSTIVE, donc ce zéro n'a pas, à lui seul, interdit la clôture. Il a empêché toute ligne de couverture du type « n sources examinées sur N ».

## 7. Cause de l'écran d'interruption

Le bandeau « Interruption / reprise » et le bouton « Vérifier et reprendre » s'affichent quand le navigateur conserve une tentative pendante. Ce souvenir est écrit si la requête POST échoue ou si le réseau se rompt avant la réponse. Il n'est pas écrit pendant une requête encore en vol.

Le serveur a pourtant terminé le tour : statut COMPLETE, message assistant COMPLETE, activité « orientation terminée ». Le journal du processus ne contient ni ECONNRESET, ni timeout, ni identifiant du tour. La rupture n'est donc pas qualifiée par un message serveur.

Le cliché FinOps de Morris coïncide avec l'état d'avant la fin du segment 5 : 25 requêtes fournisseur = 3+8+5+4+5 des cinq premières générations ; 589 s = somme des durées seules alors disponibles, segment 1 manquant et segment 5 pas encore écrit ; entrée maximale 29 761 = maximum du segment 4. Cette fenêtre est environ 19:33–19:34, soit près de douze minutes après 19:22. La réponse n'est écrite qu'à 19:36:47.

Cause démontrée de l'affichage : le client a perdu la requête longue avant d'en recevoir le corps, alors que le serveur a continué et a persisté la synthèse. Cause non observée : le composant exact qui a coupé le socket. Niveau de confiance : élevé sur le décalage client/serveur, moyen sur le mécanisme de coupure.

« Vérifier et reprendre », dans le code actuel, relit le tour durable. Il ne relance pas Nora lorsque le tour est déjà COMPLETE. Ce cycle ne l'a pas actionné. Le travail cognitif, lui, reste OPEN. Une nouvelle demande qui continuerait ce travail rouvrirait les deux tâches de vérification.

Le serveur n'est plus en cours. Le résultat utilisateur était en échec au moment de l'observation. Les deux phrases sont vraies ensemble.

## 8. Latences et ressources

Mur : 860 s. Somme des six durées d'agrégat Nora : environ 859 s. Elles se suivent et incluent les outils appelés pendant la génération. Les 26 recherches isolées sont dedans, pas à côté. Additionner leurs durées reconstruirait un faux chemin critique.

| Poste | Observation |
| --- | --- |
| Entrée cumulée du travail | 630 564 |
| Entrée en cache cumulée | 518 209, non soustraite de l'enveloppe |
| Sortie cumulée | 34 301 |
| Raisonnement cumulé | 6 342 |
| Entrée maximale d'une requête | 29 761, segment 4 |
| Enveloppe utilisée | 664 865, sous le seuil 1M |
| Segments | 6, plafond local 40, plafond administratif 120 |
| Web | 26 recherches isolées ; ouvertures répétées sur trois hôtes |
| Coût | couverture partielle, frais WEB non déterminés. Aucun montant de facture. |

Le 1 066 810 affiché est la somme des six lignes du cliché, pas la fenêtre de contexte et pas le compteur d'enveloppe. Vingt-cinq requêtes ne sont pas vingt-cinq recherches, ni le total final : le segment 5 a encore cinq requêtes fournisseur, écrites après le cliché.

La charge vient d'abord du contexte renvoyé à chaque segment, dont une grande part est en cache, puis des recherches et ouvertures répétées, puis de la durée des générations Terra. L'orchestration a autorisé la suite parce que le travail restant et la suffisance le permettaient. Les protections 1M, 2M et 120 n'ont pas agi.

## 9. Comparaison N02 et T08

| Référence | Durée | Charge | Issue |
| --- | --- | --- | --- |
| N02-06 | 92 s | premier WEB non abouti | pas de restitution |
| N02-07 | 438 s, travail repris | 34 requêtes recensées, 922 798 jetons, 5 segments, 0,23 USD partiel | réponse utile, réserves |
| T08 Git | 814 s | 40 requêtes, 909 844 jetons, 6 segments, 1,05 USD estimé | non rejoué après A/B/C |
| Interne nominal | 68 s | dossier v1 | autre nature |
| Equipéo | 860 s de mur, aucune restitution vue | 6 segments, enveloppe 665 k, cliché 0,61 USD partiel | synthèse persistée mais travail ouvert |

Les demandes ne sont pas appariées. On ne conclut pas à une cause unique WEB et Git.

Causes historiques corrigées dans le mécanisme, et visibles ici : la readiness ne ferme pas la suffisance ; le premier tour de garde n'a pas fabriqué de réponse ; les recherches sont rattachées à un segment ; une durée de génération existe pour cinq segments sur six. Causes qui subsistent : recherches et ouvertures répétées, contexte cumulé, progrès compté par de nouvelles lectures partielles, restitution tardive. Cause nouvelle ou devenue visible : le travail reste OPEN après une réponse COMPLETE, et le client perd la requête avant cette écriture. Hypothèses initiales non rejouées : la frontière SDK `maxTurns` n'est pas le motif des six checkpoints. Aucun checkpoint n'est une frontière technique.

## 10. Disposition A/B/C

Lot A : la séparation suffisance / readiness a tenu (`contractReady` faux, suffisance finalement vraie). La continuation n'a pas été une question synthétique. L'arrêt par stagnation n'a pas pu jouer : de nouvelles sources PARTIAL changent l'empreinte de progrès, et le seuil est trois segments sans nouvel acquis. Le résolveur terminal a contredit la disposition COMPLETE à cause du travail restant. La promesse « une suffisance déclarée termine l'investigation » est vraie pour le segment suivant, fausse pour l'état du travail.

Lot B : les preuves de découverte et d'ouverture sont conservées. Aucune source n'est réutilisée comme consultée. La consigne système autorise un extrait probant. La consigne de continuation, elle, demande d'ouvrir les pages utiles tant qu'aucune n'est lue, puis de ne pas relire seulement les sources CONSULTED ou VERIFIED. PARTIAL n'est pas protégé. Les deux textes coexistent. Leur effet ici est observable : Nora demande les passages complets, et les mêmes hôtes sont rouverts.

Lot C : le cliché FinOps a été assez fidèle pour être replacé dans le temps. Il n'a pas empêché l'échec. La finalisation n'est pas rouverte.

Les tests déterministes ont exercé des règles locales : une clé d'inventaire, un refus après restriction, un rattachement de sonde. Ils n'ont pas exercé une investigation de quarante segments possibles, avec des PARTIAL qui ne deviennent jamais CONSULTED, face à une demande sans quota. Ils prouvent les mécanismes. Ils ne prouvaient pas le comportement utilisateur.

## 11. Registre causal

| Cause | Preuve | Mécanisme | Impact | Confiance | Contredit par | Manque |
| --- | --- | --- | --- | --- | --- | --- |
| Nora poursuit tant que les passages complets ne sont pas vérifiés | Travail restant identique dans les révisions 2 à 8 ; 0 source CONSULTED | Suffisance INSUFFICIENT jusqu'au dernier segment ; `semanticContinueWork` | Six segments, hôtes rouverts | Élevé | La disposition brute de chaque segment n'est pas stockée | Qualification JSON de chaque segment |
| Une nouvelle lecture partielle compte comme un progrès | Partielles 0, 3, 5, 5, 10, 14 ; empreinte de progrès inclut PARTIAL | Stagnation seulement après trois segments sans nouvel acquis utile | L'anti-boucle ne s'arme pas | Élevé | Le segment 3 ne fait pas monter le nombre de partielles | Empreinte calculée à chaud, non persistée |
| Le plafond d'investigation est 40, pas 6 | Code du profil `investigation` | Le conducteur s'est arrêté sur la suffisance, pas sur le plafond | Rien n'empêchait un septième segment si Nora avait encore dit insuffisant | Élevé | — | — |
| Le seuil 1M n'a pas réévalué | 664 865 sous 1 000 000 ; aucune tâche « réévaluation » | `evaluateGlobalResourceEnvelope` | Les protections n'expliquent pas l'arrêt ni la durée | Élevé | Le cliché UI à 1,1 M est une autre somme | — |
| La synthèse existe et n'a pas été montrée | Message COMPLETE 14 685 caractères à 18:36:47Z ; bandeau = tentative pendante | POST perdu avant le corps ; serveur continue | Échec utilisateur malgré un résultat serveur | Élevé sur le décalage ; moyen sur la coupure | Aucune ligne d'abandon dans le journal processus | Cause du socket |
| Le travail reste ouvert après la réponse | Révision 8 CONTINUE ; production COMPLETE ; deux tâches restantes | `necessaryRemainingWork` sur une liste non structurée | FinOps « En cours » ; une reprise rouvrirait la vérification | Élevé | La suffisance finale est SUFFICIENT | — |
| Terra est un choix de Nora, pas la cause | Proposition enregistrée à la révision 4, après deux continuations Luna | Admission de continuité | Durée des trois derniers segments plus longue | Élevé pour le moment du changement ; moyen pour sa part de durée | Pas d'essai apparié Luna seul | — |
| Le tampon d'observabilité n'est pas le build | Variables héritées d265611b / QdA8, BUILD_ID servi WbRA397 | `sourceSha()` lit l'environnement | Risque de faux diagnostic d'identité | Élevé | — | — |

## 12. Orientations, sans décision

1. Rendre une lecture partielle exploitable pour restituer, et ne plus compter une nouvelle URL partielle comme un progrès lorsqu'elle répète un hôte déjà ouvert sans changer de classe de couverture. Problème traité : la boucle de vérification. Valeur : une synthèse plus tôt, moins d'ouvertures répétées. Complexité moyenne, dans le conducteur et l'état. Risque : couper une lecture vraiment utile. Compatible avec le contrat : extrait probant autorisé, pas de quota universel, pas de second agent. Preuve minimale : rejouer cet état, sans appel, et montrer l'arrêt avant un nouvel appel aux mêmes hôtes.

2. Quand une réponse COMPLETE et une production COMPLETE existent, ne pas laisser le travail OPEN à cause de tâches de vérification restantes. Problème traité : l'écran et FinOps contredisent le message déjà écrit. Valeur : Morris voit la synthèse. Complexité faible, résolveur terminal. Risque : présenter comme clos un travail que Nora voulait encore vérifier. Compatible avec la séparation suffisance / readiness. Preuve minimale : cet incident, le message déjà persisté doit devenir l'état visible sans nouvel appel.

3. Ne pas allonger les enveloppes, ne pas changer le modèle par défaut, ne pas ajouter un moteur. Le plafond local de 40 segments et les deux consignes WEB sont les leviers déjà présents. Les baisser arbitrairement serait un autre arbitrage. Preuve minimale manquante avant ce choix : un second essai après l'orientation 1 ou 2, pas un nouveau plafond posé à l'aveugle.

4. Rapprocher le client d'une requête plus longue que l'attente du navigateur : relecture du tour durable, sans bouton qui ressemble à une relance. Le code de réconciliation lit déjà le tour. Il n'a pas empêché l'écran pendant la coupure. Preuve minimale : identifier le timeout réel. Elle manque.

Ces orientations se comparent. Elles ne sont pas un lot D et ne sont pas décidées.

## 13. Limites de preuve

Démontré : identités, six segments, couverture jamais consultée, travail restant, message final persisté, décalage avec le cliché FinOps, protections non armées, RECETTE intacte.

Probable : le navigateur a abandonné le POST autour de la douzième minute.

Hypothétique : la part exacte de chaque consigne dans le choix de Nora. Les sorties structurées et le travail restant sont utilisés. Aucune chaîne de raisonnement privée n'a été lue.

Non observable : la disposition brute intermédiaire, l'empreinte de stagnation à chaque pas, le socket, la facture OpenAI, un rejeu Git.

## 14. Risques, réserves et décisions Morris

Le travail `cgw_ebef4510` est OPEN. Ne pas le reprendre dans ce cycle. Une nouvelle génération relancerait les vérifications de passages complets.

Réserves : coupure client non nommée dans le journal ; tampon d'observabilité périmé ; qualifications intermédiaires non stockées à part ; chiffres FinOps du cliché replacés par coïncidence de sommes, pas par une capture horodatée en base ; frais WEB inconnus ; tests A/B non représentatifs de cet enchaînement.

Décision demandée à Morris, après revue ChatGPT : choisir ou écarter les orientations, sans ouvrir de correctif par ce diagnostic. Lot A/B : réceptions de construction maintenues. Lot C : acquis conservés, finalisation différée. Git LIVE : NOT RUN. N03 ON HOLD. N04–N08 NOT RUN. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. V01–V12 DEFERRED. NO RELEASE. NOT ADOPTED.

## 15. Sources consultées

| Source | Rôle | Usage |
| --- | --- | --- |
| Rapport Equipéo au SHA `e6c20db2` | Récit utilisateur et cliché FinOps | Confronté à la base |
| Contrat d'efficience v1.0, sections 2 à 4 | Responsabilités et lots A/B | Non modifié |
| Décision du 03/12/2026 | Arbitrages Morris | Non modifiée |
| `cognitive-conductor.ts`, `cognitive-conductor-terminal.ts`, `run-nora-cognitive-turn.ts`, `cognitive-work.ts` | Continuation, stagnation, enveloppe, 40 segments | Chemins cités |
| `nora-adapter.ts` consigne WEB ; continuation dans `run-nora-cognitive-turn.ts` | Deux formulations coexistantes | Effet qualifié sur cet incident |
| `page.tsx`, `thread-recovery.ts`, `NoraConversation.tsx` | Bandeau et réconciliation | Aucun clic |
| Base `sfia_next_dev` en lecture seule | Travaux, tours, messages, checkpoints, usages, activité | Aucune mutation |
| Template v2.6 §§7 et 7.10 | Pack et handoff | Publication bornée |

SEF, feuille de route, décision sémantique du 12/11, dossiers N02 et MaintiPlan, handoffs historiques listés au mandat : cadrage, non relus ligne à ligne dans ce cycle. Le dernier handoff `64aebaae` est la remise en service, pas l'ensemble des lots.

## 16. Git Review Index

- base branch : main `d0544f44d8d9676dbe04682948f6daf90ec3a6a7`
- HEAD avant : `7391b90ae93b25e12daae7383029458054b1a7f4`
- HEAD après : `7391b90ae93b25e12daae7383029458054b1a7f4`
- fichiers modifiés : aucun
- fichiers créés : aucun dans Git produit
- commits créés : aucun sur la branche produit
- tests / validations : lectures Git, runtime et SQL READ ONLY
- diff stat : vide
- diff name-status : vide
- décisions Morris requises : suite après revue, pas de correctif automatique
- review pack : full
- réserves : voir section 14

## 17. Garde-fous et couverture

Aucun code, aucune configuration, aucune donnée, aucun checkpoint, aucune migration, aucun redémarrage, aucune reprise, aucune recherche, aucune génération, aucun appel Admin, aucun commit produit.

- review pack réinitialisé : oui
- niveau : full
- stub final : absent
- created files full content : not applicable
- modified sections complete : not applicable
- useful diff included : not applicable
- synthesis only : no
- review pack verdict : complete

## 18. Verdict

DIAGNOSTIC COMPLETE WITH RESERVES — READY FOR CHATGPT REVIEW

L'efficience n'est pas validée. Le serveur a terminé et a gardé une synthèse. L'utilisateur ne l'a pas reçue, et l'état du travail dit encore de continuer. La prochaine étape est un arbitrage, pas un delivery.
