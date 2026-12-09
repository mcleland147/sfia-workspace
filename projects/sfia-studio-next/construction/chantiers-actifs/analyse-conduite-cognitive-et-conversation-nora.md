# SFIA Studio Next — Analyse et diagnostic de la conduite cognitive de Nora

Date : 08/12/2026 — Europe/Paris  
Jalon : R5 / ML5 — chantier transverse conversationnel Nora / Studio, préalable à N06.  
Statut : **Diagnostic historique et arbitrages conservés ; remédiation reçue au périmètre exercé avec réserves, détour C reçu en contenu Morris 09/12 ; sortie de phase N05 validée ; E4 ACCEPTED WITH RESERVES BY MORRIS — macro-lot réceptionné. Aucun GO N06.**  
Objet : conserver l'analyse de fond, instruire les causes et préparer un contrat intégré de correction fonctionnelle et technique. Aucun nouveau choix d'architecture ni calibration n'est validé par ce document.

## État de sortie — 09/12/2026 — N05 reçu avec réserves, préparation N06 sans GO

N05 ACCEPTED WITH RESERVES — SORTIE DE PHASE VALIDÉE PAR MORRIS ; E4-B ACCEPTED WITH RESERVES (arbitrage de contenu du 09/12) ; E4 ACCEPTED WITH RESERVES BY MORRIS — macro-lot délégation parallèle réceptionné ; N05 EXIT VALIDATED WITH RESERVES ; N06 NOT AUTHORIZED / NOT RUN ; N07–N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

[Arbitrage Morris du 09/12](../../governance/decisions/2026-12-09-reception-delegation-parallele-sortie-n05.md). Candidat 8d0b6357, gel e6c42ab7, main historique 48314eb3, base documentaire 82ea4841 ; [PR #701](https://github.com/mcleland147/sfia-workspace/pull/701) mergée sur `main@8bd4c59f` ; [CI post-merge](https://github.com/mcleland147/sfia-workspace/actions/runs/48311453057) SUCCESS. [Handoff E4-B 0b222acc](https://github.com/mcleland147/sfia-workspace/blob/0b222accc9d4b6001143b16fdba83f8a91abcc0e/sfia-review-handoff/latest-chatgpt-review.md), blob 72ed1f1f6e3d18837739d3cfdc116413cb66fd18. E4-A chevauchement déterministe démontré au périmètre exercé ; S1 favorable, spécialiste observé (utilité/chevauchement non attestés) sur pilote test ; S2 séquentiel, 26 fichiers Git + 1 document, 149 s DB, résultat favorable ; S4 V1 préservée/V2 DRAFT et NON corroboré DB, zéro dispatch, comparaison favorable avec mécanisme partiellement attesté. LIVE parallèle NOT OBSERVED/NOT ATTESTABLE ; AC10 NOT RUN non bloquant sur décision Morris, fluidité qualitative favorable sans gain causal ; AC12 pagination longue LIVE non exercée.

Réserves maintenues : proportionnalité S1, preuve parallèle LIVE et consolidation enfant, variantes adverses/reprise/budget mixte/droits, attachment/replay.id historiques, isolation cookies/divergence RECETTE, modèle appliqué UNVERIFIED, lecture longue LIVE, activité contractuelle, activité LIVE et FinOps transverses, pérennisation du démarrage DEV authentifié local. R01–R35 de N05 et réserves N01–N04 restent traçables ; sortie de phase n'est pas résolution exhaustive. Exit selon impact concret N06 ou usage naturel pertinent, sans hardening préventif.

**Suite et gates distincts :** E4 reçu avec réserves, intégration technique/documentaire, livraison RECETTE et réception accomplies ; [PR #701](https://github.com/mcleland147/sfia-workspace/pull/701) mergée sur `main@8bd4c59f` ; [CI post-merge](https://github.com/mcleland147/sfia-workspace/actions/runs/48311453057) SUCCESS. N06/E2E05 reste NOT AUTHORIZED / NOT RUN. Reprendre Procura en RECETTE après contrôles de disponibilité et vérification du contrat/version/empreinte, mandat R32, confinement R35, droits/règles D4 applicables (R24 selon arbitrage de supersession), dépôt fictif dédié autorisé, base/ref/branche/workspace, identité Cursor et GO REAL spécifique. R07/R10 et exactitude de transmission à observer lors de N06/N07 si nécessaire. Aucun GO de réalisation ni de publication métier n'est induit par le merge engineering. N07 restitution/qualification D8/D9, N08 continuité, axe E après N06 et D06 différé selon décisions existantes.

**Chantier transverse différé — traçabilité, observabilité et FinOps.** Morris souhaite l'engager à l'issue de la qualification intégrée (après N06–N08 et réception de la campagne selon arbitrage de trajectoire). Résultat visé : améliorer l'activité LIVE et l'espace Consommation et coûts ; couverture/corrélation des requêtes fournisseur et outils, tours, parent/enfant et missions parallèles ; chronologies/chevauchements, attribution des usages, tokens/cache/raisonnement lorsqu'attestés, modèle demandé/appliqué, coûts estimés et limites, réconciliation sans double comptage et usages incertains. Capitaliser sur CT-10/11, MP-16 et MODEL_APPLIED_UNVERIFIED sans second ledger ni promesse d'exhaustivité fournisseur. Cadrage en macro-lot cohérent après qualification, aucun GO de construction ; pas de préalable supplémentaire à N06. Les preuves utiles à N06/N07 restent collectées dans le parcours nominal.

Remédiation N05 et détour C sortent de la trajectoire immédiate. Les dispositions antérieures (notamment supersession R24), réserves et axes restants sont conservés sans nouvelle décision technique. [Suivi](delegation-cognitive-parallele/suivi-macro-lot.md) et [cahier](delegation-cognitive-parallele/cahier-recette-e4b.md) ; [rapport N05](../../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md). Les diagnostics et contrats historiques ne sont pas un nouveau GO de construction.

## 0. Références, provenance et méthode de travail

| Référence | État au pré-check du 08/12/2026 |
| --- | --- |
| Dépôt | `mcleland147/sfia-workspace` |
| Main | `48314eb3f66ce4df7d1b7736196da12d78991cce` |
| Branche documentaire candidate | `docs/next-n05-qualification-consolidated` @ `d5684df4c72b8ea75f23f1cf2cbe8226bf44f6b9` |
| Branche technique | `fix/next-contract-reliability-experience` @ `5e7a6e1e887d62dd03a1a78ae21b0eb3ddfadf75` |
| Base de comparaison conversationnelle | `db69c4e39a87b8b9f06b7c99bb48d4e849fcb5a6` ; quatre commits depuis cette base |
| Handoff | `f20bdf4eff2def85f371fe1fbe79ece6b4040cc0` ; blob `5e0366081268d11379a9ff94477f25a577b973a7` |
| DEV | SHA technique ci-dessus ; build `0p_v0OuygCeSLxZ9xXx7S`, port 3100, PID 45639, schéma 032, rapportés par Cursor ; processus local NON OBSERVÉ par ChatGPT |
| RECETTE | `d73083369d622f2b01e1cd879d8fe8a784e7c33f`, build `9wEaE4oJwCrvn1ofMhYSS`, port 3200, PID 49313 rapportés ; branche distante vérifiée, runtime non observé localement |

Sources : [candidat complet](https://github.com/mcleland147/sfia-workspace/tree/5e7a6e1e887d62dd03a1a78ae21b0eb3ddfadf75/projects/sfia-studio-next), [comparaison](https://github.com/mcleland147/sfia-workspace/compare/db69c4e39a87b8b9f06b7c99bb48d4e849fcb5a6...5e7a6e1e887d62dd03a1a78ae21b0eb3ddfadf75), [handoff](https://github.com/mcleland147/sfia-workspace/blob/f20bdf4eff2def85f371fe1fbe79ece6b4040cc0/sfia-review-handoff/latest-chatgpt-review.md).

Références Next, lues à la ref documentaire candidate (non mergée) :
- `governance/SEF.md` v0.2 (également sur main, blob `ef85ba1eda6ce5eaddd75eca3ca299a10cd05ad4`) ; Roadmap candidate (blob `35fcb4089d996be3b9ebd6e2060980414b5cf347`), distincte de main ; convention de nommage.
- `governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md` (blob `02b7ad3b67415316f9ea8eb1f0bca62f7f2fbd1d`) ; `2026-12-05-exclusivite-cognitive-nora.md` (blob `8c59a158fae53b40c7e4653b6b82a4a31243fdb8`).
- `architecture-technique/nora/cartographie-et-contrat-neutralite-linguistique-studio.md` (blob `b559b08507045e0887c8e50b1b6096ce509db86a`) ; cadrage du macro-lot de disponibilité et autorité ; vision fondatrice README (schémas non inspectés dans ce passage).
- SFIA v2.6 depuis main : routing `3315bbae4757ad42255d16cba47d9e32be2a7842`, template `f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1`.

La partie I conserve l'analyse de fond fournie par Morris, comme photographie de l'état de connaissance. Les hypothèses et propositions de cette analyse ne sont pas des décisions. La partie II précise les points revérifiés sur Git, l'orientation produit exprimée le 08/12 et la méthode de diagnostic. Les traces locales restent à consulter par Cursor.


# Partie I — Analyse de fond conservée

# **Analyse de fond — Conduite cognitive et conversation Nora**

Je pense que nous devons changer notre manière d'aborder ce problème.

Jusqu'à présent, nous avons surtout corrigé les symptômes : les messages artificiels, les confirmations ajoutées, la restitution après une opération, puis la transmission des ressources. Mais nous n'avons pas suffisamment remis en question **la chaîne de responsabilités qui se trouve derrière une réponse de Nora**.

Après avoir repris les sources Git et les décisions des 4, 5 et 7 décembre, mon premier constat est le suivant :

**La vision produit est cohérente. C'est l'implémentation qui mélange encore plusieurs générations de conception.**

## **1. Est-ce que nous avons réellement tout cassé ?**

Pas nécessairement.

J'ai comparé le candidat actuel `5e7a6e1e` au candidat `db69c4e3`, qui précédait le chantier conversationnel.

Quatre commits ont été réalisés depuis. Ils ont principalement modifié les adaptateurs, les services conversationnels, les restitutions applicatives et les composants d'affichage.

En revanche, ces trois fichiers centraux n'ont pas été modifiés pendant ce chantier :

| Composant                       | Responsabilité actuelle                                                                |
| ------------------------------- | -------------------------------------------------------------------------------------- |
| `cognitive-conductor.ts`        | Conduite, progression, suspension et clôture du travail cognitif.                      |
| `run-nora-cognitive-turn.ts`    | Préparation du contexte, rattachement, orchestration de la génération et finalisation. |
| `investigation-continuation.ts` | Continuité des investigations et composition de restitutions partielles.               |

C'est justement dans ces composants que j'ai retrouvé le comportement observé sur ta capture.

Cela signifie que la dernière livraison n'a pas nécessairement créé le problème. Elle a laissé subsister des mécanismes historiques incompatibles avec ton arbitrage.

Il reste toutefois à établir si l'interruption cognitive elle-même est une régression récente ou un défaut déjà présent.

## **2. Le principe produit est beaucoup plus simple que son implémentation**

Studio fournit les outils, la persistance, les droits et la traçabilité. Nora conduit l'intelligence du travail et répond au Pilote.

Ce modèle ne nécessite pas que Studio comprenne le besoin métier, juge la qualité intellectuelle de la réponse, produise une synthèse ou décide à la place de Nora qu'une investigation est suffisante.

Studio doit en revanche savoir si une opération a réellement été exécutée, si elle est autorisée, si elle a échoué et si les ressources techniques permettent de continuer.

La distinction fondamentale est donc :

**Nora décide de ce qu'il faut comprendre et produire. Studio garantit les conditions techniques dans lesquelles cela peut être réalisé.**

## **3. Ce que nous avons bien construit et qu'il faut conserver**

Il ne faut pas remettre en cause tous les acquis sous prétexte que la conversation fonctionne mal.

| Capacité                                   | Mon analyse                                                                                      |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| Agents SDK OpenAI                          | Cohérent. Il fournit déjà la boucle native entre Nora et ses outils.                             |
| Outils de consultation Git et documentaire | Cohérent. Nora peut mobiliser les sources dont elle a besoin.                                    |
| Persistance PostgreSQL                     | Cohérente. Elle permet de conserver le contexte, les documents, les décisions et les opérations. |
| Production native des contrats Cursor      | Bonne orientation. Nora produit le contrat et Studio le matérialise.                             |
| Autorisation du Pilote                     | Indispensable. Elle matérialise l'autorité humaine.                                              |
| Journal d'activité                         | Utile pour observer les actions réellement effectuées.                                           |
| Intégrité, idempotence et isolation        | Indispensables à la fiabilité du produit.                                                        |
| Retour des résultats applicatifs à Nora    | Bonne orientation, mais son implémentation actuelle reste perfectible.                           |

Je ne vois aucune raison de reconstruire ces capacités.

Le problème se situe principalement dans **la manière dont Studio les assemble autour de Nora**, et dans la répartition des responsabilités entre la couche cognitive native et les mécanismes propriétaires.

## **4. Analyse du fonctionnement actuel**

### **4.1. Une conduite cognitive à deux niveaux**

Aujourd'hui, nous disposons toujours de deux niveaux de conduite.

Niveau 1 — Conduite propriétaire Studio

cognitive-conductor.ts / run-nora-cognitive-turn.ts

Rattachement du travail

Choix des ressources

Gestion des segments

État de progression

Appréciation de suffisance

Suspension et reprise

**Niveau 2 — Agents SDK / Nora**

**Nora**

Raisonnement

**Outils**

Résultats

Production cognitive et qualification structurée

**Finalisation propriétaire Studio**

Peut encore remplacer le résultat par une restitution synthétique.

**Pilote**

L'Agents SDK possède déjà sa propre boucle de raisonnement :

Nora réfléchit, sollicite un outil, reçoit son résultat, poursuit son raisonnement et produit une réponse.

Pourtant, notre conducteur propriétaire conserve des responsabilités issues de l'ancienne architecture multisegment.

Il faut distinguer deux choses :

- Un conducteur **technique**, qui gère les ressources, la persistance, la durée de vie du travail et les interruptions, est légitime.
- Un conducteur **intellectuel**, qui décide de la progression métier, de la suffisance de l'investigation ou qui compose la réponse, est redondant avec Nora.

Notre code contient encore un mélange des deux.

C'est d'autant plus incohérent que ta décision du 4 décembre prévoyait déjà la convergence vers une conduite cognitive native principale.

### **4.2. Un ancien mécanisme de réponse qui reste actif**

La fonction `composeInvestigationPartialRestitution()` est particulièrement révélatrice.

Elle construit elle-même :

- Les conclusions partielles.
- La présentation des sources.
- L'explication des limites rencontrées.
- La synthèse des acquis.
- La proposition de poursuivre le travail.

Ce ne sont pas simplement des informations techniques. C'est un véritable mécanisme de rédaction conversationnelle.

Et dans `run-nora-cognitive-turn.ts`, vers les lignes 2180–2205, Studio peut remplacer le contenu disponible par cette restitution lorsque le conducteur est suspendu.

Cela signifie même qu'une réponse authentique déjà produite par Nora peut être remplacée par une composition de Studio.

**Ce mécanisme n'a plus de raison d'exister sous cette forme.**

Les sources consultées, les extraits et les acquis doivent être conservés. Leur interprétation et leur restitution appartiennent à Nora.

### **4.3. Plusieurs autres réponses artificielles subsistent**

Ma revue élargie a également permis d'identifier d'autres chemins.

| Fichier ou mécanisme                    | Comportement résiduel                                                                                                                 |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `attachmentLimitQualification`          | Construit une réponse lorsque le rattachement à un travail cognitif échoue ou nécessite une clarification.                            |
| `run-nora-cognitive-turn.ts`            | Peut générer une demande prédéfinie de clarification lorsque plusieurs travaux sont candidats.                                        |
| `buildResourceContinuitySuspendMessage` | Rédige une réponse à la première personne lorsqu'une ressource cognitive n'est pas admise.                                            |
| `buildConserveOnlyQualification`        | Produit une qualification et un texte déterministes sans sollicitation du fournisseur, lors de certaines conservations documentaires. |

Ces mécanismes doivent être examinés ensemble.

Le défaut de notre démarche précédente a été de supprimer des composeurs identifiés individuellement, au lieu de vérifier **toutes les origines possibles du contenu conversationnel final**.

## **5. Pourquoi Nora échoue-t-elle sur une demande aussi simple ?**

C'est probablement le point le plus important de cette analyse.

Je ne peux pas établir la cause exacte de ton échec LIVE sans disposer des traces techniques du tour concerné. En revanche, plusieurs éléments du code expliquent pourquoi le fonctionnement actuel est fragile.

### **5.1. Une conversation ordinaire est traitée comme une qualification métier complexe**

Dans `nora-adapter.ts`, Nora doit produire une enveloppe structurée complète, qui peut notamment contenir :

| Catégorie          | Informations attendues                                     |
| ------------------ | ---------------------------------------------------------- |
| Conversation       | Réponse, objectif immédiat, clarifications                 |
| Projet             | Intention durable, résultat attendu, périmètre             |
| Conduite cognitive | Relation avec un travail existant, disposition, suffisance |
| Pilotage           | Intentions, décisions, trajectoire, cycles                 |
| Documentation      | Proposition, révision, conservation                        |
| Connaissance       | Sujets, acquis, points ouverts, contradictions             |
| Publication        | Cibles, références, conditions                             |
| Réalisation        | Mobilisation des capacités et contrats                     |

Le modèle reçoit également un ensemble important d'instructions sur toutes ces responsabilités.

Même si une grande partie de ces champs peut rester vide ou facultative, une simple question conversationnelle reste intégrée dans ce dispositif global.

Pour toi, la demande était :

> Peux-tu me rappeler ce que tu as compris de notre solution de synchronisation Notion ?

Pour le système, cette demande passe par un processus beaucoup plus chargé.

Ce n'est pas forcément la cause directe de l'interruption, mais c'est une source de complexité évitable.

Une qualification structurée est utile lorsqu'il faut matérialiser une opération. Il faut cependant se demander pourquoi la production d'une réponse ordinaire reste aussi fortement couplée à cette qualification globale.

### **5.2. La limite native de l'Agents SDK reste héritée de l'ancienne architecture**

Dans `cognitive-policy.ts`, les limites actuelles sont les suivantes :

| Profil        | TEST_BOUNDARY | OPERATIONAL_PROVISIONAL |
| ------------- | ------------- | ----------------------- |
| Simple        | 4 tours SDK   | 2 tours SDK             |
| Analyse       | 8 tours SDK   | 8 tours SDK             |
| Investigation | 12 tours SDK  | 8 tours SDK             |

Ces valeurs sont utilisées pour déterminer `maxTurns`, hors mécanisme expérimental explicitement admis.

Le problème est que les commentaires du code expliquent encore que ces limites courtes ont été conçues pour permettre au conducteur d'ouvrir de nouveaux segments.

Mais dans `run-nora-cognitive-turn.ts`, vers la ligne 2102, nous avons désormais :

```
const continueWork = false;
```

Cette instruction correspond au retrait de la relance intellectuelle propriétaire au profit de la conduite native.

**Nous avons donc conservé certaines limites d'une architecture multisegment après avoir retiré son fonctionnement nominal de continuation.**

C'est une incohérence structurelle importante.

Je ne dis pas qu'il faut augmenter les limites. Il faut d'abord comprendre leur rôle réel dans l'architecture actuelle et vérifier qu'elles permettent effectivement à Nora de terminer une boucle cognitive normale.

Le plafond global de tokens, le nombre de tours SDK et le nombre de segments propriétaires ne représentent pas la même chose.

### **5.3. Le contexte conversationnel est fortement réduit**

J'ai aussi examiné la constitution du contexte transmis à Nora dans `service.ts`.

Le contexte récent utilise des extraits de **160 caractères par message, sur six messages récents**.

Historique récent injecté

# **6 messages**

Extrait par message

# **160 caractères**

Soit jusqu'à 960 caractères de contenu conversationnel récent, hors connaissances, contrats et autres éléments de contexte ajoutés séparément.

Nora dispose d'outils pour rechercher et relire l'historique complet. C'est positif.

Mais cette réduction du contexte signifie qu'une demande de rappel des échanges précédents peut nécessiter plusieurs appels d'outils avant même de pouvoir formuler une réponse.

Le code injecte par ailleurs des informations contractuelles, des repères de pilotage et des connaissances présélectionnées.

Le choix n'est pas nécessairement optimal pour toutes les demandes.

Il faudrait vérifier que notre stratégie de contexte privilégie suffisamment la continuité naturelle des échanges, et pas seulement la reconstruction technique du contexte projet.

### **5.4. Une étape de rattachement cognitif supplémentaire**

Avant certaines générations, Studio demande à Nora de déterminer si le message du Pilote concerne un travail existant ou un nouveau travail.

Le code prévoit notamment les relations :

`CONTINUE`, `INDEPENDENT`, `CLARIFY`, `MATERIAL_CHANGE`, `UNRELATED`.

Lorsqu'un travail est déjà ouvert, en cours ou suspendu, cette étape peut constituer un appel cognitif distinct, limité au rattachement.

Je comprends l'intérêt fonctionnel : ne pas mélanger deux sujets de travail différents et conserver la continuité d'une investigation.

Mais je questionne le fait que cette responsabilité soit aussi fortement présente dans le parcours conversationnel courant.

Le Pilote doit pouvoir poursuivre naturellement sa discussion sans devoir constamment passer par une qualification préalable du travail auquel sa phrase se rattache.

Le rattachement est une capacité utile. Il ne doit pas devenir un obstacle à la conversation.

## **6. Analyse de notre correction récente : le second appel à Nora**

Nous avons récemment introduit ou généralisé ce fonctionnement :

**Premier appel Nora**

Analyse, lecture des sources, production du contenu et intentions d'opérations.

**Studio**

Clôture du travail cognitif puis matérialisation des opérations applicatives.

**Second appel Nora**

Nouvelle génération à partir des faits applicatifs transmis.

**Réponse finale au Pilote**

Cette solution est compréhensible dans l'architecture actuelle : certaines opérations Studio sont exécutées après la première génération de Nora.

Il faut donc lui rendre leurs résultats.

Mais elle présente trois limites.

| Limite                                                                                              | Conséquence                                                                    |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Le travail cognitif est clôturé avant la restitution                                                | Son cycle de vie ne correspond plus entièrement au travail réellement réalisé. |
| La seconde génération ne reçoit pas systématiquement l'intégralité des résultats cognitifs initiaux | Risque de perte de substance dans la réponse finale.                           |
| Les ressources doivent être rattachées manuellement à cette seconde génération                      | Risque de réinitialisation ou d'incohérence cumulative.                        |

Nous avons commencé à corriger le troisième problème, mais les deux premiers restent à examiner.

### **Ce qui me semble plus naturel**

Dans l'idéal, Nora sollicite une capacité applicative, reçoit son résultat et poursuit naturellement son travail avant de répondre.

C'est le principe natif d'une boucle d'outils.

Il faut cependant vérifier quelles opérations peuvent réellement fonctionner ainsi tout en conservant l'admission durable, les autorisations humaines et les transactions propriétaires.

Je ne propose donc pas encore de déplacer toutes les opérations dans les outils natifs. Ce serait un arbitrage architectural prématuré.

Mais **le second appel systématique de restitution ne doit pas devenir notre architecture cible par défaut** simplement parce qu'il corrige les anciennes compositions Studio.

## **7. Ce qui me paraît manquer de maturité**

Au-delà des anomalies fonctionnelles, je vois un problème dans notre manière de faire évoluer l'implémentation.

| Principe souhaité              | Réalité actuelle                                                                                           |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| Simplifier                     | Certains mécanismes sont supprimés localement, mais subsistent ailleurs.                                   |
| Responsabilités uniques        | Plusieurs couches participent encore à la conduite et à la restitution.                                    |
| Une seule vérité               | Le travail cognitif et les observations d'usage ne sont pas totalement réconciliés.                        |
| Utiliser les capacités natives | Des conventions propriétaires historiques restent superposées.                                             |
| Conversation naturelle         | Qualification, rattachement, progression et production sont fortement couplés.                             |
| Preuve fonctionnelle           | Des tests de composants ou de transports substitués servent parfois à justifier un verdict trop large.     |
| Suppression effective          | Des conditions lexicales historiques subsistent alors que les textes qu'elles détectaient ont été retirés. |

Ce dernier point mérite une attention particulière.

Par exemple, `isTechnicalBoundaryNotice()` reconnaît une interruption en recherchant une phrase précise dans le texte.

Or nous avons récemment supprimé la génération de cette phrase dans l'adaptateur.

Cela laisse des mécanismes qui continuent à dépendre de conventions textuelles devenues obsolètes.

C'est typiquement le genre de dette qu'il faut identifier par une analyse transverse, plutôt que par une succession de correctifs sur les symptômes.

## **8. Les problèmes à traiter, par ordre de priorité**

| Réf. | Sujet                                                                   | Priorité             |
| ---- | ----------------------------------------------------------------------- | -------------------- |
| C01  | Studio compose encore des réponses Nora dans le conducteur              | Bloquant             |
| C02  | Cause réelle de l'interruption LIVE non établie                         | Bloquant             |
| C03  | Articulation entre conduite native et limites historiques               | Structurant          |
| C04  | Charge de la qualification structurée pour les conversations ordinaires | Structurant          |
| C05  | Stratégie de contexte et continuité naturelle                           | Important            |
| C06  | Finalisation après les effets et cycle de vie cognitif                  | Important            |
| C07  | Ressources réinitialisées si leur lecture échoue                        | Correctif nécessaire |
| C08  | Cohérence cumulative de la consommation après restitution               | Réserve technique    |
| C09  | Qualité et représentativité des preuves                                 | Transverse           |

Ces références constituent mon inventaire d'analyse, pas de nouveaux chantiers ni des décisions validées.

Il ne faut surtout pas ouvrir neuf cycles différents.

## **9. Comment je propose de reprendre le contrôle**

Avant toute nouvelle sollicitation technique de construction auprès de Cursor, je recommande **un diagnostic ciblé, sans modification de code**.

Son objectif ne serait pas de découvrir toute l'architecture à notre place. Nous avons désormais une première analyse indépendante suffisamment solide.

Il faudrait lui demander de confronter cette analyse aux traces réelles de ton environnement.

### **Première priorité : reconstituer le tour LIVE de 19h25**

Nous devons retrouver précisément :

- Le travail cognitif mobilisé et son état initial.
- Le modèle et l'effort réellement demandés.
- Le profil de ressources et les limites effectivement appliquées.
- Les appels SDK et les outils sollicités.
- Les résultats retournés à Nora.
- L'exception ou la condition exacte ayant provoqué l'interruption.
- Le contenu réellement produit par le fournisseur.
- Le moment où Studio a remplacé ce contenu.

Cela permettra de distinguer une limite `maxTurns`, une erreur de sortie structurée, une restriction de ressources, un défaut de contexte ou un autre incident.

La phrase « Une limite technique de génération a interrompu l'investigation » ne suffit pas à déterminer cette cause : le code regroupe plusieurs catégories d'erreurs sous cette restitution.

### **Deuxième priorité : vérifier les frontières de responsabilité**

Nous devrons ensuite confirmer quels mécanismes sont réellement nécessaires et lesquels sont devenus redondants depuis la convergence vers l'Agents SDK.

| À conserver               | À challenger                       | À retirer                               |
| ------------------------- | ---------------------------------- | --------------------------------------- |
| Persistance               | Segmentation propriétaire          | Rédaction conversationnelle Studio      |
| Autorité humaine          | Qualification globale systématique | Synthèses artificielles                 |
| Droits natifs             | Rattachement préalable             | Dépendances lexicales obsolètes         |
| Traçabilité               | Stratégie de contexte              | Substitution de la réponse Nora         |
| Idempotence               | Finalisation après effet           | Mécanismes cognitifs concurrents avérés |
| Protection des ressources | Cycle de vie du travail            | Code mort                               |

L'objectif est de parvenir à un seul contrat de correction cohérent, en supprimant ce qui est inutile plutôt qu'en ajoutant des mécanismes supplémentaires.

## **10. Ma conclusion**

Je ne considère pas que SFIA Studio Next soit fondamentalement mal construit.

Je considère que **sa couche de conduite cognitive souffre encore d'une transition architecturale inachevée**.

Nous sommes passés progressivement d'une architecture dans laquelle Studio pilotait fortement le travail intellectuel à une architecture dans laquelle Nora doit être autonome. Mais certains mécanismes de l'ancienne conception sont restés actifs, tandis que d'autres ont été partiellement retirés.

C'est cette accumulation qui explique une partie des incohérences actuelles.

À ce stade, mon orientation serait donc de ne plus chercher à corriger uniquement la réponse de Nora. Il faut retrouver la cohérence du parcours qui produit cette réponse.

Notre objectif reste très simple :

**Le Pilote parle à Nora. Nora travaille avec ses outils. Studio matérialise et protège les opérations. Nora répond au Pilote.**

Tout mécanisme supplémentaire doit pouvoir justifier son utilité par rapport à ce fonctionnement.

**Statut de la présente analyse :** revue statique transverse effectuée sur le candidat Git `5e7a6e1e`, comparé à `db69c4e3`. Les composants cognitifs principaux, les politiques de ressources, la construction du contexte et les chemins de restitution ont été examinés. L'audit de chaque fichier du produit et les traces locales du tour LIVE restent non observés.

Aucune modification Git, aucun prompt Cursor et aucun arbitrage architectural n'ont été engagés.

Je maintiens N06 en attente, ainsi que l'axe E et D06 après N06. Notre prochain sujet doit être la consolidation de cette conduite cognitive, pas l'ouverture d'un chantier supplémentaire.

---

# Partie II — Consolidation du 08/12/2026 et contrat de diagnostic

## 11. Éléments revérifiés sur Git et portée des preuves

Le diff `db69c4e3...5e7a6e1e` confirme quatre commits ; les trois composants centraux cités en §1 n'apparaissent pas parmi les fichiers modifiés. Les sources suivantes sont consultables au SHA candidat.

| Observation | Référence source (sous `web/src/domains/conversation/`) | Portée |
| --- | --- | --- |
| Texte synthétique observé dans la bulle | `investigation-continuation.ts`, lignes 165, 202, 236, 275, 307 ; blob `4b1f12e12d89afa8cb39bfca6b72c70a3c111b07` | Correspondance littérale avec la capture de 19h25 ; cause de rédaction confirmée sur le code candidat, identité du runtime à recouper localement |
| Remplacement possible lors de la suspension | `run-nora-cognitive-turn.ts`, ligne 2192 ; blob `aacce966f5ae55a7bc03e2f0df796107b3b6db0f` | Chemin de code confirmé ; trace exacte du tour non observée |
| Relance propriétaire désactivée | même fichier, ligne 2102 (`continueWork = false`) | Incohérence possible avec le calibrage historique ; effet à mesurer |
| Limites SDK dérivées du budget historique | `cognitive-policy.ts`, lignes 212–273, 613–625 ; blob `5f0dbc1ee0815681084ce945710685eb5f95ec13` | Profil opérationnel nominal 2/8/8 ; test 4/8/12 ; exception expérimentale 32 sous conditions distinctes. Profil réellement appliqué au tour NON OBSERVÉ |
| Contexte récent tronqué | `service.ts`, lignes 1747–1750, 1786–1794 ; blob `1146d1f6b7bca35903c5b88924e86e09d17676c0` | Six messages COMPLETE, 160 caractères maximum chacun, hors contexte supplémentaire et outils de récupération |
| Ressources de restitution | `service.ts`, `mission-continuity.ts`, `intent-conduction.ts`, `nora-adapter.ts`, `provider-emission-frontier.ts`, `cognitive-work.ts`, `usage-accounting.ts` | Correctif nominal rapporté ; relire les replis, le rattachement, l'enregistrement de consommation et les chemins de reprise |

Échec utilisateur observé le 07/12 à 19h25 CET : tour UNKNOWN, un document CONSULTED et un dépôt DISCOVERED, sans réponse de fond à la demande de rappel des échanges. Le texte en bulle correspond au composeur propriétaire. L'exception racine n'est pas connue ; ne pas assimiler cette observation à MaxTurnsExceeded avant lecture des traces. Les essais substitués précédents ne contredisent pas ce FAIL LIVE.

Les quatre échecs documentaires de révision sont rapportés par Cursor comme présents dès `085283aa` ; aucune nouvelle exécution indépendante de ChatGPT. Le Review Pack précédent n'est pas assimilé à une revue exhaustive de la totalité du produit.

## 12. Orientation produit Morris — ressources et contexte (§5.2 / §5.3)

Morris souhaite revoir les restrictions pour obtenir le meilleur comportement applicatif utile en conditions de produit, non calibrer Nora uniquement pour des tests courts. Il demande d'étudier un relèvement des limites de conduite SDK et une meilleure disponibilité du contexte conversationnel. Le diagnostic doit dimensionner cette évolution et justifier les valeurs avant toute modification.

### 12.1 Ne pas confondre les limites

| Limite nominale dans le code (profil opérationnel provisoire) | Simple | Analyse | Investigation |
| --- | ---: | ---: | ---: |
| Budget historique `maxProviderCalls`, dont dérive `maxTurns` SDK hors exception | 2 | 8 | 8 |
| Appels outils documentaires D4 | 2 | 10 | 12 |
| Appels outils Git | 6 | 12 | 14 |
| Durée maximale déclarée | 10 min | 10 min | 30 min |
| Caractères D4 retournés | 100 000 | 64 000 | 48 000 |

Ces chiffres sont des déclarations source ; l'application effective, l'ordre des frontières et leur éventuel chevauchement restent à relever sur le runtime. Un tour SDK n'est ni un appel HTTP fournisseur, ni un appel d'outil, ni un segment propriétaire. L'enveloppe cumulative 1M réévaluation / 2M plafond, la limite historique 120 segments et la réserve de 12 000 tokens ont des responsabilités distinctes. Ne pas les relever automatiquement pour corriger `maxTurns`.

Orientation proposée (à comparer, pas un réglage approuvé) : donner une marge raisonnable à la boucle native, p. ex. évaluer des enveloppes de 8–12 tours pour simple, 16–24 pour analyse et 24–32 pour investigation ; comparer à une approche native plus uniforme si les profils artificiels nuisent à la fluidité. Ces nombres ne sont que des hypothèses de dimensionnement, pas des objectifs de consommation. Nora doit pouvoir conclure bien avant le plafond. La décision du 04/12 n'a pas adopté les 32 tours de l'ancienne campagne ; toute nouvelle calibration produit reste un arbitrage Morris.

### 12.2 Contexte conversationnel

Les six extraits de 160 caractères représentent au maximum 960 caractères de texte récent, pas le contexte complet : connaissances, repères contractuels et outils d'historique sont ajoutés séparément. Évaluer une fenêtre récente réellement exploitable (messages récents complets dans une enveloppe de tokens adaptée, plus récupération ciblée des échanges anciens si nécessaire), plutôt que forcer Nora à relire l'historique à chaque question ordinaire. Ne pas réinjecter aveuglément tout un fil ; éviter doublons, contexte étranger au besoin, troncature silencieuse et coûts inutiles. Privilégier les primitives existantes, la continuité et la fidélité aux décisions du Pilote.

### 12.3 Mesures et décision attendues

Identifier le modèle et la fenêtre de contexte réellement utilisés, le budget d'entrée/sortie, le coût et la latence observables, le nombre de boucles/émissions/outils, la complétude, le motif d'interruption et la qualité du rappel. Produire des alternatives argumentées : maintenir une limite justifiée, l'augmenter, supprimer un doublon de limitation ou reconfigurer la fenêtre de contexte. Rendre explicites les impacts, les risques et les conditions de preuve. Ne pas créer de mécanisme FinOps parallèle ni de campagne de benchmark.

## 13. Processus d'analyse et de préparation du contrat

Un seul macro-lot cohérent, en cinq étapes avec sorties utiles ; aucun découpage C01–C09 en cycles autonomes.

| Étape | Responsable | Sortie |
| --- | --- | --- |
| 1. Analyse indépendante et référentiel | ChatGPT, sous arbitrages Morris | Le présent document, constats sourcés et hypothèses |
| 2. Diagnostic local en lecture seule | Cursor | Trace réelle du tour, inventaire de bout en bout, causes confirmées/non établies, options de dimensionnement et de simplification |
| 3. Confrontation indépendante | ChatGPT | Lecture du handoff, du code source DEV complet (modifié ou non), des preuves et des décisions ; contradiction/écarts et recommandation intégrée |
| 4. Arbitrage et contrat | Morris décide ; ChatGPT prépare | Cible fonctionnelle/technique, valeurs éventuelles, responsabilités, IN/OUT, dette/exit, risques, critères d'acceptation et mandat Git |
| 5. Delivery puis réception | Cursor exécute ; ChatGPT revoit ; Morris qualifie | Candidat publié, preuves déterministes appropriées, retest naturel LIVE, décision Morris de réception |

Le diagnostic n'est pas une correction, et une proposition de correction n'est pas une décision. Les sections C01–C09 de la partie I constituent un inventaire de questions, pas neuf chantiers. Une contrainte de sécurité ou d'intégrité démontrée reste opposable ; ne pas déplacer les arbitrages métier du Pilote vers Studio.

## 14. Contrat de sortie du diagnostic read-only

1. **Identité / incident** : confirmer le SHA, arbre, build, cwd, lane et profil effectif au moment du tour de 19h25. Retrouver projet, conversation, message, travail et émissions par identifiants expurgés si nécessaire. Examiner logs, PostgreSQL en lecture seule et preuves existantes. Reconstituer chronologie des appels, paramètres réellement appliqués, outils/résultats, erreur d'origine, contenu authentique disponible, transformation ou substitution. Si une trace manque, déclarer NON OBSERVÉ et expliquer ce qu'elle empêche d'établir. Ne pas relancer le tour en LIVE.
2. **Chaîne de responsabilité** : inventorier les entrées, branches nominales/dégradées et tous les producteurs du corps conversationnel depuis la requête du Pilote jusqu'au rendu UI. Inclure les services inchangés, le conducteur, l'adaptateur, la qualification, le rattachement, les outils, la continuation, la projection et la persistance. Vérifier les composeurs historiques de §4 et les dépendances lexicales, distinguer code mort, chemin actif et fixture. Pour chaque : KEEP / ADAPT / REMOVE proposé, justification, appelants, risques et tests. Ne retirer rien durant le diagnostic.
3. **Ressources et contexte** : dresser les limites configurées et résolues, leur propriétaire et leur frontière effective ; identifier celles qui causent ou aggravent l'incident. Examiner le couplage maxTurns/budgets historiques, le contexte de 160 caractères, outils de rappel, qualification structurée et rattachement, coût/latence, réserve de restitution, erreurs de relecture et compteurs après clôture/reprise. Proposer une calibration produit et une stratégie de contexte plus naturelle, avec arguments et alternatives.
4. **Résultats applicatifs** : examiner comment les faits sont retournés à Nora, le second appel, la clôture du travail, les usages persistés, l'absence de double effet et les possibilités de simplification par les outils natifs. Comparer les options sans décider un pivot.
5. **Rapport exploitable** : matrice C01–C09 (confirmé / réfuté / non observé, sources exactes, conséquence, priorité, recommandation), chronologie incident, cartographie des appels, tableau des limites effectives, proposition de macro-lot et preuves de sortie, réserves/dettes/exit. Pas de nouveau code, tests produit, migration, changement de config ou effet externe. Les preuves existantes restent intactes.

## 15. Livrables, autorité et trajectoire

- Review Pack FULL mono-cycle et Review Handoff distant selon SFIA v2.6. Rapport sans modifications produit : l'indiquer explicitement ; fournir extraits pertinents avec chemin, SHA et ligne, pas de secrets.
- En complément, **publication/vérification de la source complète du runtime DEV réellement servi** sur Git. Le candidat étant déjà publié, vérifier l'identité de son arbre complet et restituer ses liens immuables ; aucun commit produit artificiel, aucun push supplémentaire si les sources concordent. En cas de divergence ou code non publié, STOP et demande de mandat borné avant publication. Ne pas versionner binaires, `.next`, secrets, cookies, logs bruts, dumps ou données locales.
- DEV et RECETTE intacts ; aucun appel LIVE additionnel, dispatch métier Cursor, mutation Git métier, PR, merge, promotion, modification SEF, décision ou Roadmap.
- Verdict attendu : `COGNITIVE CONVERSATION DIAGNOSTIC COMPLETE — READY FOR MORRIS DESIGN REVIEW` ou `DIAGNOSTIC PARTIAL — EVIDENCE GAPS EXPLICIT`. Aucun verdict de correction ou de réception.
- N05 reçu avec réserves. Chantier conversationnel ouvert. N06 non autorisé ; axe E après N06 ; D06 différé. R24 superseded par décision Morris. R5 IN PROGRESS, ML5 OPEN, R6 NOT STARTED, NO RELEASE, STABLE NOT AVAILABLE, NOT ADOPTED.

Chemin proposé de publication documentaire unique (D1, non normatif) : `projects/sfia-studio-next/construction/chantiers-actifs/analyse-conduite-cognitive-et-conversation-nora.md`, sur la branche documentaire dédiée précitée, sous mandat explicite de création/commit distant. Aucun changement de gouvernance ni de code.

---

# Partie III — Revue croisée, arbitrages Morris et contrat fonctionnel et technique de réalisation

Date : 08/12/2026 — Europe/Paris. **Quatre orientations VALIDATED IN CONTENT BY MORRIS** en conversation : « Ok, pour les quatre arbitrages que tu proposes, ça me va très bien. » Morris demande leur consolidation dans ce document existant et la préparation du contrat technique et fonctionnel. Le présent complément constitue la spécification de travail candidate du macro-lot ; les modalités techniques ci-dessous explicitent les résultats à atteindre, sans déclarer un nouveau choix de persistance ni une doctrine générale. Les parties I–II sont conservées comme historique de l'analyse et du diagnostic ; les résultats et paramètres de la partie III priment pour ce lot. **DOCUMENTED / orientations VALIDATED ; NOT IMPLEMENTED ; NO BUILD GO par la seule publication de ce document.** Le GO technique, le mandat Git de livraison et la réception restent distincts.

## 16. Références de la revue croisée et diagnostic

| Référence | Identité vérifiée à distance |
| --- | --- |
| Dépôt | mcleland147/sfia-workspace |
| Main | 48314eb3f66ce4df7d1b7736196da12d78991cce |
| Candidat technique non mergé | fix/next-contract-reliability-experience @ 5e7a6e1e887d62dd03a1a78ae21b0eb3ddfadf75 |
| Base de comparaison conversationnelle | db69c4e39a87b8b9f06b7c99bb48d4e849fcb5a6 |
| Référence documentaire avant ce complément | docs/next-n05-qualification-consolidated @ eb9d30e5602d184f9e7e4d2b6ad7fa42fc319fca ; blob ed1609c7716bc7861e76d5139c4f1bc95a7059a5 |
| Diagnostic Cursor | sfia/review-handoff @ 568e29e518577a4a8bbdd613e3557e880c14a564 ; blob 4bbeb1acca5e89c956e181fb692c77402deee24c |
| RECETTE protégée | fix/next-recette-operational-authority @ d73083369d622f2b01e1cd879d8fe8a784e7c33f |

[Diagnostic intégral](https://github.com/mcleland147/sfia-workspace/blob/568e29e518577a4a8bbdd613e3557e880c14a564/sfia-review-handoff/latest-chatgpt-review.md) · [Source DEV complète](https://github.com/mcleland147/sfia-workspace/tree/5e7a6e1e887d62dd03a1a78ae21b0eb3ddfadf75/projects/sfia-studio-next) · [Analyse initiale immuable](https://github.com/mcleland147/sfia-workspace/blob/eb9d30e5602d184f9e7e4d2b6ad7fa42fc319fca/projects/sfia-studio-next/construction/chantiers-actifs/analyse-conduite-cognitive-et-conversation-nora.md).

SEF v0.2, Roadmap candidate (checkpoint 06/12 N05 reçu avec réserves), conventions produit, vision README, décisions du 04/12 et 05/12, contrat conducteur et production, contrat efficience v2.0 et neutralité linguistique relus sur la ref documentaire. Routing et template SFIA v2.6 consultés sur main (blobs en §0). Les schémas PNG et le runtime local ne sont pas observés par ChatGPT ; les traces locales sont rapportées par Cursor. Revue indépendante transverse du parcours, pas audit exhaustif de tous les fichiers.

### 16.1 Incident de référence

Le 07/12 à 19:24:21–19:25:25, projet SFIA — Synchronisation Notion, conversation conv_47b572f4, tour tcmd_52634a15, travail cgw_96d45d62. Demande : « Peux-tu me rappeler ce que tu as compris de notre solution de synchronisation Notion, ses principales capacités actuelles et les pistes d'évolution que tu identifies à partir de nos précédents échanges ? »

| Fait rapporté par le diagnostic local | Portée |
| --- | --- |
| Profil OPERATIONAL_PROVISIONAL / analyse ; gpt-6-luna medium demandé | Modèle/effort effectivement appliqués UNVERIFIED |
| Sonde de rattachement : 1 368 entrée / 478 sortie, 1 requête, 7,6 s | Réussie |
| Génération principale : 101 767 entrée / 6 965 sortie, 4 requêtes, 55,6 s | Incertaine |
| 36 097 caractères D4, document CONSULTED et dépôt DISCOVERED | Ne pas transformer découverte en lecture |
| PROVIDER_SCHEMA_OR_OUTPUT puis TECHNICAL_SEGMENT_BOUNDARY | Catégorie d'erreur observée, non MaxTurnsExceeded |
| UNKNOWN / INTERRUPTED, travail SUSPENDED, production IDLE | Aucune réponse utile ni production de Nora observée |
| 719 caractères de réponse synthétique | Composeur Studio confirmé par la capture et le code |

Le plafond SDK de 8, les limites D4 et de durée ainsi que l'enveloppe globale n'ont pas été atteints selon les traces. Une augmentation des tours ne corrige donc pas cet incident en elle-même. La catégorie PROVIDER_SCHEMA_OR_OUTPUT est large : erreur de schéma/format fournisseur, validation SDK ou sortie invalide. Champ fautif, couche exacte du rejet et éventuelle prose intermédiaire : NON OBSERVÉS. Ne pas affirmer qu'un champ Zod précis est causal ni qu'une nouvelle calibration a résolu le rejet.

### 16.2 Confrontation indépendante au candidat

Chemins relatifs à web/src/domains/conversation/ au SHA 5e7a6e1e :

| Constat | Références de code | Qualification et traitement |
| --- | --- | --- |
| C01 | investigation-continuation.ts:180–338 ; cognitive-conductor.ts:380,664 ; run-nora-cognitive-turn.ts:2180–2205 ; cognitive-work-attachment.ts:118–139 | CONFIRMED — compositions sur suspension, clarification/rattachement et replis ; vérifier tous producteurs, retirer leurs responsabilités de rédaction |
| C02 | nora-adapter.ts:323–394,396–465,2016–2057 | Catégorie confirmée par diagnostic ; distinction d'erreur dans le code ; champ/layer NON OBSERVÉ. Fiabiliser format et diagnostic expurgé |
| C03 | cognitive-policy.ts:212–273,613–625 ; run-nora-cognitive-turn.ts:2102 | CONFIRMED — 2/8/8 dérivés de maxProviderCalls malgré conduite native. Recalibration distincte de l'incident |
| C04 | semantic-qualification.ts:352–610 ; nora-adapter.ts:1550–1607,1759–1809 | PARTIALLY CONFIRMED — enveloppe globale obligatoire et dépendance du texte à sa validation. Causalité exacte non démontrée |
| C05 | service.ts:1747–1802 | CONFIRMED — 6 × 160 caractères, historique profond accessible par outils ; injection systématique du contrat unique à challenger |
| C06 | service.ts:5575–5663 ; mission-continuity.ts:332–365 ; intent-conduction.ts ; cognitive-conductor.ts | Structure du second appel/clôture anticipée confirmée ; non exercée dans le tour incident |
| C07 | service.ts:5607–5636 ; intent-conduction.ts ; nora-adapter.ts ; provider-emission-frontier.ts | CONFIRMED — lecture ressources en échec, repli null puis garde initialisé à zéro ; pas déclenché dans l'incident |
| C08 | cognitive-work.ts ; usage-accounting.ts ; cognitive-conductor.ts ; service.ts | PARTIALLY CONFIRMED — JSON opérationnel figé avant restitution, usage séparé, risque de reprise sous-comptée ; pas d'écart prouvé sur le tour incident |
| C09 | preuves substituées antérieures et FAIL LIVE du 07/12 | CONFIRMED — couverture technique ≠ qualité cognitive réelle |

Une lecture de code confirme aussi l'existence de diagnostics expurgés (classifyProviderErrorKind, extractSchemaValidationPath, empreinte d'erreur) dans nora-adapter.ts. Les réutiliser ; ne pas créer un second dispositif d'observabilité. Les quatre échecs documentaires de révision sont rapportés comme préexistants sur 085283aa ; ne pas les déclarer résolus ni les masquer. La source d'architecture existante impose déjà une réserve de restitution utile et une qualification proportionnée ; il faut achever cette convergence et non reconstruire les domaines.

## 17. Arbitrages validés et limites d'autorité

| Arbitrage Morris du 08/12 | Disposition applicable au présent lot |
| --- | --- |
| A1 — Exclusivité conversationnelle | Nora seule rédige ses réponses, y compris les réponses de clarification, de limite ou de restitution partielle. Aucun texte de Studio sous son identité. Informations système à part. |
| A2 — Qualification proportionnée | Réponse naturelle dissociée de la qualification métier globale ; données typées seulement pour les besoins réels. Pas de routeur intellectuel propriétaire. Maintenir les contrats de données et admissions des opérations. |
| A3 — Liberté cognitive | Plafond nominal commun de 32 tours SDK pour la conduite principale, quel que soit le profil simple/analyse/investigation ; distinct des appels HTTP et segments. Terminaison naturelle anticipée. Protections cumulatives inchangées. |
| A4 — Continuité conversationnelle | Jusqu'à 12 000 tokens réservés aux messages récents complets, fenêtre bornée ; outils de recherche/lecture de l'historique pour les échanges anciens ; pas de nouveau moteur mémoire. |

32 tours et 12 000 tokens sont des valeurs initiales **validées pour la construction et qualification du candidat**, non une calibration de production déjà prouvée. Le mode TEST_BOUNDARY reste réservé aux essais explicites. Le plafond de 32 ne s'applique pas par défaut aux probes/spécialistes de mission bornée. Aucun changement de modèle, d'effort par défaut, de seuil de réévaluation 1M, de plafond administratif 2M, de protection 120 segments ni de taille de réserve 12 000. Les deux valeurs de 12 000 (contexte récent et réserve de restitution) ont des rôles et unités de comptabilisation distincts.

Les arbitrages complètent les dispositions actives du 04/12 (conduite native) et 05/12 (neutralité) sans modifier les sources normatives dans ce commit. Les valeurs 2/8/8 des notes historiques/as-built restent des descriptions de l'existant jusqu'à delivery prouvé. Aucune promotion ni modification de RECETTE. Si un choix de réalisation impose une nouvelle frontière d'autorité, une migration, un pivot architectural ou une modification normative non couverte, STOP sur ce point et arbitrage Morris. Aucun rétablissement des restrictions documentaires R24 ni des doubles contrôles de périmètre Git/local de la délégation Cursor. Les droits Git natifs de Nora/Studio, la décision humaine et l'intégrité de la version autorisée restent opposables.

## 18. Macro-lot : Conduite cognitive et conversationnelle de Nora

Jalon R5 / ML5, prérequis conversationnel avant N06. Résultat utilisateur : le Pilote converse naturellement avec Nora ; celle-ci comprend la demande, dispose de son contexte, mobilise les outils utiles, obtient les résultats des opérations et restitue une réponse fiable sous sa seule identité. Le travail s'arrête normalement lorsque Nora a terminé, ou explicitement sur une vraie frontière technique ; aucune réponse de substitution, aucune perte ni répétition d'effet.

**IN** : chaîne d'entrée, contexte, rattachement, Agents SDK, qualification et validation des sorties, ressources, admission des opérations, finalisation, persistance/projection UI du tour, observabilité, tests et as-built impactés. C01–C09 dans un contrat intégré. **OUT** : nouvelle architecture mémoire/FinOps, migration ou réécriture historique, réécriture générale des domaines D1–D9, refonte UX, nouvelle délégation ou moteur cognitif, nouveaux modèles/efforts, hausse des protections globales, nouveau système d'autorité, dispatch métier LIVE par l'intégrateur, N06, axe E, D06, modification RECETTE/main, PR/merge/release/adoption.

Prochaine capacité après réception de ce lot et arbitrage Morris des réserves : préparation de N06, puis axe E ; D06 différé. N05 demeure reçu avec réserves, R24 superseded, R6 non démarré.

### 18.1 Frontières et chemin cible

```mermaid
flowchart TD
  P[Pilote : intention] --> N[Nora : conduite native]
  N -->|lecture / opération typée si nécessaire| S[Studio : outils et services propriétaires]
  S -->|faits, refus, résultats| N
  N --> R[Réponse authentique Nora]
  R --> H[Persistance et affichage]
  S --> J[Journal et états factuels]
  N -->|interruption technique| T[Information système distincte]
  J --> H
  T --> H
```

| Propriétaire | Contrat |
| --- | --- |
| Pilote | Exprime intentions, arbitre, accepte/refuse les réalisations et effets sensibles ; autorité humaine inchangée. |
| Nora | Comprend, sélectionne, raisonne, qualifie, appelle les outils, apprécie la suffisance et formule la réponse. Seule source de texte conversationnel. |
| Agents SDK | Boucle modèle/outils native ; format et exécution des appels, terminaison ; pas de relance intellectuelle propriétaire imposée. |
| Studio / conducteur | Héberge la conduite, contexte factuel, bail/propriété, états, ressources et traçabilité ; ne juge pas la suffisance métier ni ne rédige. |
| Services propriétaires | Identité, scope, droits, validation typée, conditions objectives, transactions, admission durable, idempotence, versions, faits d'effet. |
| Projection UI | Affiche texte authentique, références, activité et informations système distinctes ; ne requalifie ni ne reconstruit la réponse. |

## 19. Contrat fonctionnel et technique intégré

Les exigences FNC ci-dessous décrivent des résultats observables, pas des noms de modules à créer. Réutiliser les propriétaires et noms produit existants. Un intégrateur est responsable du parcours de bout en bout ; aucune juxtaposition de correctifs sans test commun.

### FNC-01 — Source unique du texte conversationnel (C01)

- Pour tous les points d'entrée et états (sas/projet, conversation ordinaire, investigation, lecture, document, connaissance, décision, préparation contractuelle, publication, clarification, refus technique, arrêt et reprise), le corps conversationnel persisté et projeté est uniquement du texte effectivement produit par Nora. Le rendu peut interpréter Markdown ; il ne doit ni ajouter de prose applicative, ni paraphraser, ni fabriquer une réponse.
- Un texte Nora authentique et utilisable déjà disponible peut rester visible avec un état partiel ; ne pas promouvoir un fragment, une qualification invalide ou un flux provisoire comme réponse COMPLETE. En l'absence de texte authentique exploitable, aucune fausse bulle. Le message Pilote, le journal des outils, les faits persistés et les références sont conservés.
- Supprimer les chemins de rédaction de composeInvestigationPartialRestitution, restitutionAfterEmptyInterrupt, attachmentLimitQualification, buildResourceContinuitySuspendMessage, buildConserveOnlyQualification et tout équivalent identifié dans les producteurs, consommateurs, projections et tests. Conserver ou extraire uniquement leurs responsabilités techniques nécessaires vers les structures existantes. Ne pas conserver une composition dormant derrière un flag. Ne pas supprimer à l'aveugle une fonction qui porte une garantie non linguistique.
- Retirer isTechnicalBoundaryNotice et autres décisions fondées sur une phrase de réponse ; utiliser états et raisons techniques typés. Une occurrence textuelle identique dans une vraie réponse de Nora ne doit jamais déclencher une transition technique. Pas de détection lexicale comme preuve de provenance.
- Studio peut afficher un bandeau d'interruption distinct, une information de résultat ou un journal. Les faits d'opération utiles à la réponse sont retournés à Nora ; ils ne sont pas collés dans sa bulle. Une clarification métier est posée par Nora, pas par un générateur de phrases Studio ; si une contrainte technique empêche la génération, utiliser le statut système existant.

### FNC-02 — Sortie proportionnée et indépendance réponse/effet (C02/C04)

**Contrat observable :** une demande sans effet peut aboutir à une réponse naturelle sans dépendre de la validité d'une qualification métier globale. Une erreur affectant un objet secondaire n'annule pas une réponse authentique indépendante ; elle n'autorise jamais un effet non qualifié. En cas d'échec de toute sortie, présenter une interruption vraie et conserver les résultats observés, sans simuler une réussite.

- Dans nora-adapter et semantic-qualification, réduire le contrat LIVE de réponse au minimum utile. Privilégier la sortie finale textuelle native (ou une enveloppe minimale réellement justifiée et compatible SDK) ; produire les opérations/paramètres structurés au moyen des capacités typées existantes ou d'une adaptation bornée de leur interface. Ne pas reconduire le gros schéma obligatoire comme condition de réussite d'une réponse ordinaire. Ne pas ajouter un appel de classification préalable, un routeur lexical, un second agent de décision, une nouvelle extraction sémantique obligatoire après réponse ou une boucle de réparation intellectuelle Studio.
- Nora choisit les capacités en fonction de l'intention. Distinguer réponse, proposition, préparation et demande d'effet ; la présence d'un texte ne constitue aucune admission. L'absence de données métier signifie absence d'effet demandé, pas refus de discuter ni réévaluation arbitraire d'un objet. Préserver la distinction champ absent / liste vide, et les références, dépendances, identités et versions effectives.
- Conserver les types/domaines propriétaires, le modèle canonique REQUEST_EFFECT + opération + paramètres, les contrôles d'ownership, scope, provenance, dépendances objectives, CAS/bail et la qualification durable avant matérialisation. Adapter les consommateurs existants (service, intent-conduction, production D4/D7, D5/D6, publication, projection) pour recevoir les résultats typés indépendamment du corps de réponse. Pas de parsing du texte Nora pour déduire une opération, pas de fabrication de champ manquant, pas de contournement des validations de graphes/dépendances.
- Réutiliser le principe de production native déjà présent pour submit_cursor_contract_production : préparation typée, identité/version, admission et résultat propriétaire, jamais dispatch implicite. Ne pas transférer tous les effets dans des outils mutatifs au cours de ce lot ; conserver l'ordre et les frontières de matérialisation actuels lorsque nécessaires. Un choix de transfert qui change transaction, autorité, admission ou persistance est hors mandat tant qu'il n'est pas arbitré.
- Le format physique exact relève de la réalisation : le présenter avec le mapping des consommateurs et le chemin de compatibilité des qualifications historiques. Si la dissociation ne peut pas être réalisée dans les interfaces et la persistance actuelles sans pivot, STOP et proposer l'alternative, ne pas introduire silencieusement une seconde architecture. Les anciens formats doivent rester lisibles sans migration ni réactivation des contrôles historiques.
- Réduire les instructions globales au rôle pertinent des outils/format réellement disponibles ; ne pas imposer à Nora de remplir des champs de pilotage ou de connaissance sans besoin. Tester le véritable Runner et sa conversion de schéma, pas seulement la validation Zod isolée.
- Distinguer sortie invalide, max_turns, arrêt ressource, timeout, transport et droits dans les états/diagnostics existants. Réutiliser les métadonnées expurgées (catégorie, phase, issue path/règle si observables, empreinte, identités de corrélation) ; aucun secret, contenu brut fournisseur ou trace cognitive privée dans les journaux/handoff. Aucune valeur inventée. L'absence de champ fautif historique n'empêche pas la livraison si la fragilité est corrigée et la qualification suivante le démontre.

### FNC-03 — Conduite native et calibration (C03)

- Fixer 32 comme plafond SDK nominal commun pour la boucle principale des profils OPERATIONAL_PROVISIONAL simple, analyse et investigation. Découpler maxTurnsForPolicy de maxProviderCalls historique ; pas d'activation de l'ancienne campagne expérimentale ni de conversion d'une limite de segments en nombre de requêtes. Préserver les plafonds test explicites et les configurations non nominales distinctes. Identifier les autres limites héritées et montrer qu'aucune limite HTTP historique ne réintroduit de facto 2/8/8 sur la même boucle ; si une limite indépendante réellement opposable doit être modifiée en plus du plafond SDK, demander l'arbitrage correspondant.
- Garder le garde d'émission global et cumulatif, les seuils 1M/2M/120, la réserve 12 000, les limites d'outils et de temps existantes, scope, annulation et admission réelle. Ne pas prolonger volontairement une demande simple jusqu'au maximum. Les refus techniques doivent arrêter correctement sans nouvelle génération artificielle.
- La sonde de rattachement reste uniquement une qualification Nora de relation à un travail existant quand elle est nécessaire. Pas d'appel systématique ajouté, ni décision lexicale Studio. Éviter la répétition lorsque l'identité de reprise est déjà explicite et vérifiée par le parcours existant. Préserver les travaux distincts, reprise authentifiée, propriété, et la possibilité pour Nora de clarifier. Ne pas supprimer aveuglément le mécanisme de rattachement ou changer les contrats de reprise.
- Pas de continuation multisegment imposée par Studio pour atteindre une suffisance évaluée par lui. Maintenir la distinction entre disposition cognitive Nora et readiness/autorité objective des opérations. Délégation adaptative existante inchangée, pas de nouveau spécialiste ou nouvelle orchestration.

### FNC-04 — Contexte récent naturel (C05)

- Sur le chemin commun, transmettre le message courant intégral, hors enveloppe de l'historique récent. Remplacer la sélection des six extraits de 160 caractères par les messages admissibles récents complets, dans une enveloppe maximale de 12 000 tokens d'historique. Respecter l'ordre du fil, les rôles, identités et scope Pilote/projet/conversation ; sélectionner les messages du plus récent au plus ancien puis rétablir l'ordre chronologique, sans dupliquer le message courant. Ne pas tronquer silencieusement un message à 160 caractères.
- Utiliser le comptage de tokens existant s'il convient, avec réserve pour métadonnées et reste du prompt ; si estimation, documenter sa précision/majoration et garder le contrôle réel de fenêtre à l'émission. 12 000 est une enveloppe maximale de l'historique, pas une injection systématique de 12 000 tokens, ni une augmentation de la fenêtre du modèle. La place réellement disponible après les autres composantes et la sortie admissible reste opposable.
- Si un message antérieur isolé ne tient pas dans la fenêtre disponible, ne pas le présenter comme lu intégralement : référence et indication de disponibilité via les outils existants, sans inventer de résumé ; préserver les échanges plus anciens accessibles via search_conversation_history / read_conversation_messages. Conserver les réponses authentiques partielles disponibles selon les statuts actuels, sans réinjecter comme texte Nora un ancien repli Studio connu. Pas de réécriture historique ; ne pas inventer une attribution de provenance impossible à établir.
- Préserver les connaissances, faits contractuels et repères nécessaires. Pour les contrats : privilégier identité/version/état et lecture ciblée via outils existants plutôt que l'injection systématique d'un texte intégral au seul motif qu'un unique contrat existe ; ne pas retirer une information indispensable à une révision ou à l'identification exacte. Nora décide de ce dont elle a besoin. Réduire doublons et contexte technique inutile sans filtrage sémantique propriétaire du besoin. Vérifier la préparation initiale, les projets, les reprises et la restitution post-opération.
- Aucune nouvelle base mémoire, vectorisation, migration, index ou mécanisme de recherche artificiel. Mesurer tokens d'entrée, nombre de consultations et latence observés ; ne pas promettre un gain chiffré sans preuve.

### FNC-05 — Effets, restitution et finalisation (C06/C07/C08)

- Faire parvenir à Nora les faits réels des outils et services : identités, version, succès/refus, motif, preuves et résultat. Si un résultat est déjà rendu par la boucle native, l'exploiter dans la même boucle. Si un effet est nécessairement matérialisé après la génération principale, réutiliser cognitiveContinueFromFacts seulement lorsqu'une restitution est nécessaire. L'appel post-effet reste sans outil mutatif et ne peut pas rejouer l'effet. Il ne doit pas oublier les acquis utiles ni attribuer à Nora une rédaction applicative.
- Conduite d'un même travail : maintenir une continuité de propriété et de ressources jusqu'à la vraie fin de la restitution, par les mécanismes de cycle de vie, checkpoint et admission existants. Le travail ne doit pas être considéré terminé opérationnellement alors que sa restitution reste en cours. Si l'état terminal doit rester compatible avec un consommateur existant, démontrer que l'état persistant reflète l'incomplétude et que toute consommation ultérieure est prise en compte à la reprise. Ne pas créer un registre parallèle ni un nouveau modèle d'état/persistance.
- Corriger tous les chemins où une identité de travail connue et des ressources non récupérables débouchent sur un garde à zéro : échec explicite de la restitution, texte Nora authentique conservé, restitutionPending/information système, faits intacts. Aucun appel fournisseur sur une enveloppe inconnue ou réinitialisée. Une reprise réellement indépendante consécutive à une nouvelle décision du Pilote ne doit pas être artificiellement rattachée à un ancien travail.
- Réconcilier la comptabilisation de la restitution : resourcesJson opérationnel et providerUsageObservations ont des responsabilités différentes ; le cumul admis doit inclure toutes les consommations attribuables au même travail, y compris celles postérieures à la clôture actuelle et lors d'une reprise. Réutiliser les chemins existants de checkpoint/réconciliation, conserver identité de génération/émission, inconnues et corrélations ; ne pas sommer une ligne de corrélation HTTP et son agrégat deux fois. Pas de perte, double comptage, remise à zéro, ni coût présenté comme connu s'il ne l'est pas. Vérifier le garde effectif avant émission, pas seulement les paramètres passés.
- Réserve de restitution : préserver 12 000 tokens et le plafond 2M. La cible existante du contrat conducteur §D et du contrat d'efficience prévoit une réserve utile à la finalisation. Examiner le garde actuel qui refuse aussi une restitution dans cette réserve ; si l'usage de la phase de restitution existante permet de respecter le contrat, le rendre effectivement utilisable uniquement pour la vraie finalisation, sans recherche/effet supplémentaire ni dépassement du plafond. Ne pas créer une nouvelle réserve, ni changer les seuils, ni ouvrir une exception générale. Si aucune voie compatible n'existe dans les mécanismes actuels, conserver la protection et expliciter le KNOWN GAP et l'arbitrage requis, plutôt que contourner l'admission.
- Sur perte de propriété, erreur fournisseur, annulation, refus ou interruption après effet : aucune nouvelle mutation ; garder les faits commis et les preuves, statut précis et restitution disponible ou incomplète. Une actualisation du résultat terminal ne relance pas une génération ni une opération. Pas de relance automatique d'un effet. Les opérations sensibles gardent la décision humaine exacte et l'idempotence.
- R24 et les contrôles de mandat Cursor retirés restent retirés. Ce lot ne change pas la délégation Cursor ni les opérations Git natives. Un contrat préparé n'est jamais exécuté sans décision du Pilote.

### FNC-06 — Cohérence UI, persistance et observabilité (C01/C02/C09)

- Projection du statut à partir des états et raisons structurés existants, pas d'une phrase. Dans Travail/sas et les vues qui restituent le tour, distinguer Nora, références et événements Studio. Sur interruption sans texte authentique : bandeau système lisible, motif technique non sensible et action de reprise existante si disponible, aucune bulle à la première personne. Sur réponse partielle authentique : conserver le texte, indiquer l'incomplétude séparément. Éviter les annonces de succès trompeuses.
- Journal : DISCOVERED, CONSULTED, VERIFIED, DENIED et limites conservent leur sens réel. Une source découverte n'est pas lue. Une opération déjà matérialisée n'est pas annulée par un échec de formulation. La distinction entre génération, effet et preuve reste explicite.
- Observer : génération et tour, catégorie/phase d'erreur, cause d'arrêt, plafond SDK résolu, tours et requêtes distincts lorsqu'observés, profil, consommation connue/partielle/inconnue, nombre et nature de consultations, état de restitution, source du texte. Réutiliser mécanismes et traces existants, sans nouvelle infrastructure. Si modèle/effort appliqué inconnu, UNVERIFIED. Pas de journal de raisonnement privé.
- Ne pas réécrire les anciennes conversations pour faire passer les tests. La correction s'applique aux nouvelles réponses et projections dont la provenance est réellement connue.

## 20. Cartographie de réalisation, responsabilités et blast radius

| Composants existants à inspecter (non exhaustif) | Orientation |
| --- | --- |
| nora-adapter.ts, semantic-qualification.ts, bindings et outils SDK | ADAPT : sortie proportionnée, validation isolée, résultat authentique, diagnostics. |
| run-nora-cognitive-turn.ts, cognitive-conductor.ts | ADAPT : orchestration technique et cycle de vie, suppression substitutions ; garder propriété, admission, continuité et états. |
| investigation-continuation.ts, cognitive-work-attachment.ts et producteurs/consommateurs transitifs | REMOVE rédaction et décisions lexicales ; KEEP données, qualification de relation Nora et protections techniques nécessaires. |
| cognitive-policy.ts, provider-emission-frontier.ts | ADAPT plafond SDK nominal ; KEEP gardes réels et politiques globales, corriger utilisation et continuité existantes. |
| service.ts, mission-continuity.ts, intent-conduction.ts | ADAPT contexte, indépendance du corps/effets, restitution et erreurs de ressources ; KEEP admission durable et effets propriétaires. |
| cognitive-work.ts, usage-accounting.ts, projections et composants UI (dont NoraConversation) | ADAPT cohérence de cycle de vie/usage et rendu si nécessaire ; pas de migration ni nouvelle table. |
| D4, D5, D6, D7, D8/D9, Git, publication, identité, accès, API | KEEP contrats et services propriétaires ; adaptation des interfaces seulement si nécessaire au lot, non-régression de l'autorité. |

Tous les producteurs du corps, chemins d'erreur, consommateurs des types et tests qui imposent un ancien comportement doivent être cartographiés avant modification. Ne pas conclure par recherche des seules phrases déjà connues. Pour chaque changement préciser appelants, dépendances, contrat avant/après, compatibilité, preuve et code retiré. Le lot touche la chaîne centrale D3 et ses interfaces, donc risque de régression transverse (connaissance, documents, décisions, contrats, publication, reprise, UI, ressources et sécurité). Un seul intégrateur, tests communs ; pas de chantiers parallèles à la même interface. Ne pas déplacer des responsabilités hors du périmètre pour satisfaire artificiellement le résultat.

## 21. Critères d'acceptation et preuves de sortie

L'objectif est une réponse utile réellement obtenue, pas seulement un meilleur bandeau d'échec. Les cas ci-dessous sont des obligations de preuve, pas un routeur de phrases ni un mode runtime de qualification.

| ID | Parcours | Oracle minimal | Niveau attendu |
| --- | --- | --- | --- |
| AC01 | Conversation naturelle simple, sans effet | Réponse authentique utile, aucune qualification globale bloquante, aucun effet implicite ; terminaison naturelle | SDK réel/transport substitué + LIVE Morris |
| AC02 | Demande de rappel du 07/12 sur Synchronisation Notion (et variante naturelle) | Nora restitue capacités et pistes cohérentes avec les échanges réels, distingue livré/prévu, cite les sources utilisées si pertinentes, pas de redécouverte inutile ni texte Studio. Une simple bannière = FAIL utilisateur | LIVE Morris sur DEV exact |
| AC03 | Lecture Git et documentaire | Résultats réels retournés à Nora, synthèse utile ; découverte/lecture distinctes ; accès retiré refusé ; pas de fallback jeton d'installation | Tests propriétaire + LIVE lecture Morris |
| AC04 | Création et révision documentaire | Production typée, version/identité et contenu corrects ; restitution Nora après effet ; aucun doublon. Les quatre échecs historiques sont comparés à la base, tout échec nouveau ou blocage du parcours est qualifié ; aucun desserrement aveugle | PG isolé + navigateur + LIVE Morris sur création/révision pertinente |
| AC05 | Préparation et inspection d'un contrat Cursor sans Git puis lecture Git selon demande | Contrat exact, version et instruction, aucune opération Git ajoutée, aucune exécution avant décision ; refus sans dispatch, reprise explicite possible | PG + navigateur, transport Cursor substitué ; LIVE Nora préparation seulement |
| AC06 | Qualification secondaire/objet invalide ou sortie finale invalide | Texte authentique indépendant conservé si disponible ; aucun effet non admis ou dépendant indu ; si sortie inutilisable, information système, journal préservé, aucune fausse bulle ni COMPLETE trompeur | SDK réel/transport substitué + PG/UI selon effet |
| AC07 | Toutes les suspensions, clarifications et interruptions | Inventaire des producteurs et appelants, absence de prose Studio sous Nora sur chaque famille ; texte Nora partiel conservé, statut séparé ; phrases identiques sans effet lexical | Tests de chaque frontière + navigateur |
| AC08 | Calibration SDK et contexte | 32 nominal pour chacun des trois profils, TEST_BOUNDARY distinct ; scénario qui demande plus de 8 tours et termine avant 32 ; arrêt réel au plafond, terminaison précoce ; enveloppe historique 12 000 max, messages complets/ordre/rôles, accès historique, absence de duplication ou fuite inter-projet | SDK réel/transport substitué + tests contexte et admission |
| AC09 | Ressources et finalisation | Cumul avant/après restitution et reprise vérifié à la frontière d'émission et en persistance ; lecture ressources échouée = 0 appel ; garde 1M/2M/120 et réserve préservés ; aucune consommation oubliée/doublée, usage inconnu honnête | PG + garde réel avec transport substitué |
| AC10 | Effet déjà commité puis restitution échouée, perte de propriété, actualisation/reprise | Identité/version inchangée, aucun double effet ou envoi, texte disponible et état incomplétude distinct, reprise selon mécanisme existant | PG isolé + UI |
| AC11 | Effets D4/D5/D6/D7/publication/accès natifs | Admissions, dépendances, droits, HumanDecision, idempotence, refus et versions non régressés ; aucun mandat réintroduit ni effet non autorisé | Suite de non-régression ciblée + intégration |
| AC12 | Source, runtime, réversibilité et traçabilité | SHA et arbre source complet concordants avec build DEV, tests et handoff accessibles, RECETTE intacte, rollback exact, aucune fuite de secrets | Git distant + fumée runtime rapportée |

**Tests techniques** : typecheck, build, diff --check, suites unitaires ciblées et intégration PG, SDK réel sur transport substitué, navigateur isolé pour les chemins affectés. Comparer les échecs à la base 5e7a6e1e (et à 085283aa pour les quatre échecs historiques) dans des conditions comparables. Pas de test rendu vert en supprimant l'oracle, pas de fixture qui injecte la réponse pour masquer un défaut de la conduite. Une preuve substituée qualifie la structure, les contrats et la persistance, pas la pertinence cognitive LIVE. Aucune mutation métier GitHub/Notion ni dispatch réel par Cursor intégrateur.

**Réception fonctionnelle Morris** : sur DEV nominal authentifié, après revue indépendante, échanges naturels (conversation, rappel du projet, lecture ciblée, document et préparation contractuelle) et observation de l'activité/résultat. Choisir les formulations avec Morris, pas de configuration de campagne artificielle. Enregistrer identité du build, demande, résultat, état, sources réellement consultées, limites, usages et durée si observables. Un échec de rappel, une bulle Studio ou un effet non conforme reste FAIL. Une seule réussite ne prouve pas l'absence universelle de défauts ; couvrir les branches techniques en amont. L'exécution LIVE exige mandat applicable ; aucun coût, dispatch ou effet externe implicite par la publication du contrat.

**Critères de sortie du lot** : AC01–AC12 couverts selon le niveau applicable, réserves explicites et acceptées par Morris, aucune anomalie bloquante non traitée. Aucune réponse synthétique Studio résiduelle en chemin actif. Le chemin de rappel réel doit réussir, pas seulement échouer proprement. Les constats C06/C08 ne sont pas reportés sans preuve de continuité ou dette/exit accepté ; C07 corrigé avant N06. Si la réserve de restitution ne peut être rendue utile sans changement structurant, KNOWN GAP explicite et gate Morris. Les quatre échecs documentaires préexistants ne sont pas automatiquement bloquants si les parcours requis réussissent et que leur impact résiduel est qualifié ; pas de clôture si l'utilisateur ne peut pas réviser. C09 implique la réception LIVE avant verdict fonctionnel fort.

## 22. Préparation du mandat de réalisation SFIA v2.6

Ce paragraphe prépare l'instanciation du template Git unique, ne crée pas un nouveau template. Cycle 8 Delivery, RUN correctif / EVOL intégrée, **profil Critical proposé** (chaîne D3 commune, qualification/admission de multiples domaines, intégrité des effets et comptabilité des ressources). Morris valide ce profil et le GO technique dans le mandat de lancement ; pas d'autorisation par le seul commit documentaire. Review Pack FULL, Handoff REQUIRED/publish-in-cycle, Fake/Real Qualification, ENV-01, Product Versioning et blocs Architecture, Observabilité, Performance/FinOps ciblés, Sécurité/autorité, QA. Pas de migration, PR readiness, promotion ou release. L'intégrateur doit lire le SEF/Roadmap et décisions applicables, le routing guide et le template depuis Git, le présent document intégral à sa ref publiée et le diagnostic à sa ref immuable. Refaire le Local Git Truth Check avant tout effet ; comparer refs, worktrees, staged/untracked, HEAD et base. ChatGPT n'observe pas le local.

Périmètre source : projects/sfia-studio-next/web/src/domains/conversation/, dépendances et composants UI/API directement nécessaires, tests correspondants et documentation as-built directement affectée, construction/delivery-history.md. Cartographier précisément les fichiers avant mutation ; aucune modification d'un chemin normatif ou protégé sans mandat adapté. Ordre : cartographie des contrats et producteurs → adaptation du chemin de sortie et neutralité → contexte/calibration → cycle de vie et restitution → tests intégrés et non-régression → as-built synchronisé → publication et build DEV → FULL et handoff → revue ChatGPT puis retest Morris. Les sous-travaux appartiennent à un seul lot et sont validés ensemble. Si un changement est déjà satisfait, le prouver sans modifier pour le principe.

ENV-01 : DEV rapporté 127.0.0.1:3100, SHA 5e7a6e1e, build 0p_v0OuygCeSLxZ9xXx7S, PID 45639, schéma 032, Nora LIVE, GitHub REAL, Cursor LIVE, test login/auto-session désactivés ; vérifier localement. RECETTE 127.0.0.1:3200, SHA d7308336, build 9wEaE4oJwCrvn1ofMhYSS, PID 49313 rapportés, protéger lane, données, processus, secrets et configuration ; aucun arrêt ni redéploiement RECETTE. Tests sur environnement isolé ; préserver authentification DEV nominale et origine canonique. Version 0.0.0-dev rapportée, NO RELEASE, STABLE NOT AVAILABLE ; vérifier politique et version effective.

**Double publication Morris — à intégrer au mandat de lancement** :
1. Publier le code source complet exact du runtime DEV sur la branche technique explicitement autorisée, commit cohérent, push fast-forward, vérification distante ; construire et servir depuis le candidat immuable. Ne pas publier seulement des extraits/diffs. Fournir SHA complet, parent, URL commit, URL arbres Next/web/web-src, SHA arbres, BUILD_ID, PID, cwd, port, schéma, version, modes, protections et rollback. Aucun secret, token, cookie, données, dump, log brut, .next ou node_modules. Pas de copie redondante du code dans le handoff.
2. Réinitialiser .tmp-sfia-review/chatgpt-review.md ; pack FULL mono-cycle conforme v2.6 : sources et refs, décisions, cartographie de tous les producteurs (y compris composants inchangés), contrat avant/après et mapping consommateurs, créations intégrales, modifications par sections/diffs, suppressions, critères AC01–AC12 avec preuve et qualification Fake/Real, échecs et comparaison base, risques/dette/exit, identité source/build, préservation RECETTE et rollback. Publier uniquement le pack sur sfia/review-handoff, sfia-review-handoff/latest-chatgpt-review.md, via publisher existant si disponible, commit mono-fichier, fast-forward L3 borné, SHA/parent/blob/relecture identique ; retour branche technique. Les deux publications sont complémentaires.

**STOP** : divergence non qualifiée, référentiel absent, modification hors mandat, atteinte aux droits/isolation/autorité, admission durable contournée, perte/double effet, incohérence de ressources non résolue, nécessité de nouveau moteur ou migration, nouveau modèle/effort ou hausse de plafond non autorisés, source/build divergents, impossibilité de rollback ou contamination RECETTE. Si le schéma historique exact est indéterminé, le dire ; ne pas bloquer la conception par une trace absente ni prétendre avoir prouvé une cause spécifique. Les garanties impératives priment sur un verdict de livraison.

**Review indépendante ChatGPT** : relire ce contrat à son SHA, le handoff et les sources complètes du candidat (modifiées et inchangées), confronter les traces et les implémentations, vérifier tous les producteurs du corps, les chemins d'erreur et l'admission des effets, les ressources et le contexte, puis qualifier les preuves AC. Préparer la réception Morris ; ne pas assimiler le verdict Cursor à une adoption.

**Verdicts** : IMPLEMENTED / COVERAGE VERIFIED selon preuves techniques ; READY FOR CHATGPT CRITICAL REVIEW puis READY FOR MORRIS DEV RETEST si conditions remplies. BEHAVIOR PROVEN uniquement sur parcours effectivement exercés ; une interruption correctement affichée n'est pas un succès de rappel. NO N06 GO, aucune promotion ni ADOPTED par ce lot. R5 IN PROGRESS ; ML5 OPEN ; N05 ACCEPTED WITH RESERVES ; CONVERSATIONAL WORKSTREAM OPEN ; N06 NOT AUTHORIZED ; AXE E AFTER N06 ; D06 DEFERRED ; R24 SUPERSEDED ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE.

## 23. Traçabilité de la consolidation

Mandat Morris du 08/12 : validation des quatre orientations et demande de consolidation/préparation dans le document de travail déjà publié. Mise à jour mono-fichier sur la branche documentaire existante à partir de eb9d30e5 ; aucun effet normatif global, aucune modification code, SEF, Roadmap, décision séparée ou main. Les choix détaillés de mise en œuvre dans §§19–22 constituent les dispositions proposées du contrat de réalisation, bornées par les quatre arbitrages et les décisions déjà applicables ; profil Critical et autorité d'exécution à consommer avec le mandat technique. Aucun nouveau choix de produit autre que les quatre arbitrages n'est déclaré validé.

---

# Partie IV — Consolidation de la réalisation, réception LIVE et reprise du chantier

Date : 08/12/2026 — Europe/Paris. **DOCUMENTED — bilan de travail et point de reprise, non normatif.** À la demande de Morris, cette partie consolide l'ensemble des travaux conversationnels, leurs résultats et les sujets résiduels. Elle ne modifie ni les quatre arbitrages de la partie III ni les critères FNC/AC ; elle ne prononce aucune réception globale, adoption, modification des budgets ou autorisation N06. Les parties I à III restent la référence historique, diagnostique et contractuelle. La présente partie donne l'état de travail le plus récent ; les anciennes identités de runtime et les verdicts de livraison antérieurs ne décrivent pas nécessairement l'environnement actuel.

## 24. Situation et sources de vérité

Objectif R5/ML5 : rendre Nora réellement autonome dans ses échanges, investigations, capitalisations et préparations de réalisation, avec Studio limité aux responsabilités techniques et applicatives et le Pilote seul décisionnaire. Le projet métier utilisé pour la réception est SFIA — Synchronisation Notion ; il sert de situation d'usage réelle de Studio Next, pas de nouveau chantier de construction du connecteur.

### 24.1 Références Git au moment de la consolidation

| Référence | SHA distant vérifié |
| --- | --- |
| Dépôt | mcleland147/sfia-workspace |
| Main | 48314eb3f66ce4df7d1b7736196da12d78991cce |
| Candidat technique non mergé — fix/next-contract-reliability-experience | 2e488ab046abfb62a178e2fdf1a6bdf7b049bb00 |
| Base de cette consolidation documentaire — docs/next-n05-qualification-consolidated | a8f2ab5a6600707d823fa13ee0e389afc812d5f6 |
| Blob du contrat avant consolidation | a6f1b4c3ca9204af17649f7f7473581bef58bc7e |
| Dernier handoff disponible — sfia/review-handoff | 0c06e33ae46e3c9ae68a3dc0e796d2b833678c64 |
| Blob du dernier handoff | 70b95776ccf4ade3455b595028ed0c9ddb8f1abf |
| Branche Git RECETTE protégée — fix/next-recette-operational-authority | d73083369d622f2b01e1cd879d8fe8a784e7c33f |

[Contrat validé dans ses orientations et mandat de réalisation historique](https://github.com/mcleland147/sfia-workspace/blob/a8f2ab5a6600707d823fa13ee0e389afc812d5f6/projects/sfia-studio-next/construction/chantiers-actifs/analyse-conduite-cognitive-et-conversation-nora.md) · [Arbre source DEV complet](https://github.com/mcleland147/sfia-workspace/tree/2e488ab046abfb62a178e2fdf1a6bdf7b049bb00/projects/sfia-studio-next) · [Handoff dernière livraison](https://github.com/mcleland147/sfia-workspace/blob/0c06e33ae46e3c9ae68a3dc0e796d2b833678c64/sfia-review-handoff/latest-chatgpt-review.md).

SEF v0.2 (blob ef85ba1e), Roadmap candidate (35fcb408), conventions de nommage (9cdd253d), décisions du 04/12 conduite native/délégation (02b7ad3b), du 05/12 exclusivité cognitive (8c59a158), du 06/12 RECETTE/autorité (34363bcb) et contrat d'efficience (53e89672) relus sur la ref documentaire. La Roadmap conserve N05 accepté avec réserves et N06 non autorisé. Les décisions candidates ne sont pas assimilées à une baseline mergée. Le routing guide et le template SFIA v2.6 ont été consultés depuis main lors de la préparation du diagnostic précédent (blobs 3315bbae et f4fdb488) ; les relire à la reprise avant un nouveau prompt. La vision fondatrice et l'architecture existante restent applicables ; les PNG de vision et les runtimes locaux ne sont pas observés directement par ChatGPT.

### 24.2 Identité opérationnelle et protection des données

Dernière livraison DEV rapportée par Cursor, confirmée par le handoff ci-dessus : port 3100, build IXUavwkq4cofn6jXq1Gsg, PID 11079, candidat 2e488ab0 ; version 0.0.0-dev, schéma 032, lane DEV, Nora LIVE selon le mandat et les échanges Morris, Cursor LIVE, GitHub REAL, login 200, /api/portfolio sans session 401, test login et auto-session désactivés. Arbres : dépôt 9fb5d99361b18234a2bda15c2dbd7242c9bd27af ; Next de26da0d196f0d6841f297e1b6386eceaac1fb77 ; web bf93ae971205fd461846d4cde248a49ccd2b2fcb ; web/src b5c3465c92c52d4c1563a30f31aef3dc3d63ac9f. Rollback rapporté : worktree 9961f52f, build Hakt59pGisw3LehKSjw5s. Ne pas exécuter ce rollback par défaut.

RECETTE : port 3200, PID 985, SHA servi 50c4bce3 rapporté, différent de la branche protégée d7308336. Divergence antérieure au dernier lot selon Cursor, non régularisée ; aucune attribution causale à ce lot sans preuve. RECETTE RUNTIME DIVERGENCE — OPEN / SEPARATE MORRIS AUTHORIZATION REQUIRED. Toute nouvelle livraison doit constater l'isolation, sans modifier RECETTE. Aucun reset, effacement ou nettoyage des projets, documents, conversations et droits de Morris. Toutes les valeurs runtime sont à revérifier localement ; Git distant ne prouve pas l'état du processus local.

## 25. Historique de l'incident et construction réalisée

### 25.1 Incident initial du 07/12 — distinguer anomalie et cause racine

Le Pilote demande à Nora un rappel des capacités et des perspectives de son projet de synchronisation Notion, dans la conversation conv_47b572f4. Tour vers 19h25 CET : une sonde de rattachement réussie, document consulté, dépôt découvert, génération principale interrompue ; 4 requêtes fournisseur et 101 767 tokens entrée / 6 965 sortie rapportés. Profil OPERATIONAL_PROVISIONAL analyse, plafond de 8 tours SDK. Catégorie d'arrêt PROVIDER_SCHEMA_OR_OUTPUT, puis TECHNICAL_SEGMENT_BOUNDARY ; tour UNKNOWN, assistant INTERRUPTED, travail cgw_96d45d62 suspendu. Studio remplace le contenu vide par composeInvestigationPartialRestitution.

Deux causes doivent rester distinctes :
- La rédaction de la bulle par Studio a été localisée dans le code ; le défaut de responsabilité est démontré.
- Le rejet de sortie structurée a été catégorisé, mais son champ exact et sa couche précise (fournisseur, validation SDK, sortie inutilisable) ne sont pas observés. Ni manque de tours, ni budget global, ni durée ne sont établis comme cause. **ROOT CAUSE HISTORICAL SCHEMA REJECTION NOT ESTABLISHED.**

Le diagnostic du 08/12 est [conservé au handoff 568e29e5](https://github.com/mcleland147/sfia-workspace/blob/568e29e518577a4a8bbdd613e3557e880c14a564/sfia-review-handoff/latest-chatgpt-review.md). La reprise réussie en LIVE ne démontre pas rétrospectivement la cause racine. Elle démontre une amélioration fonctionnelle sur un parcours représentatif.

### 25.2 Arbitrages validés le 08/12 (partie III)

A1 Nora seule rédige les réponses, y compris les clarifications et limites ; informations système distinctes. A2 réponse conversationnelle et qualification nécessaire aux opérations dissociées, sans supprimer les validations métier et l'autorité. A3 32 tours SDK nominaux communs pour la conduite principale, découplés des anciennes limites d'appels fournisseur, TEST_BOUNDARY distinct. A4 messages récents entiers dans une enveloppe maximale estimée de 12 000 tokens, outils d'historique pour les échanges anciens. Les limites 1M réévaluation / 2M administration / 120 segments / réserve finale 12 000 tokens sont conservées. Pas de nouveau moteur, registre ou persistance. Le format physique de sortie reste soumis au résultat FNC-02, pas à une prescription de technologie supplémentaire.

### 25.3 Lignée de delivery et revues indépendantes

| Candidat / jalon | Handoff immuable | Résultat et suites |
| --- | --- | --- |
| 5e7a6e1e887d62dd03a1a78ae21b0eb3ddfadf75 | f20bdf4eff2def85f371fe1fbe79ece6b4040cc0 puis diagnostic 568e29e518577a4a8bbdd613e3557e880c14a564 | Candidat de départ ; corrections de restitution antérieures insuffisantes ; FAIL LIVE du 07/12, rédaction Studio et rejet de sortie. |
| 9e4bc73dc616cdc23183eed9e54e1752fc5f31fa | 9ee279467b10c2a0b3a8ffa0f9481ab26e318c2e | Sortie allégée, récupération du texte, 32 tours, contexte enrichi, ressources et réserve finale. Revue : B01 clarification Studio encore COMPLETE ; B02 validation métier contournée ; B03 indépendance de la sortie non démontrée ; B04 comptabilisation fragile. |
| 9961f52fdb186803a55151e770630946d8fafd22 | afd68d1c0606bdb0a749dc478ddfa4032e0979bb | Suppression de la clarification synthétique et des anciens composeurs ; réintégration de validateNoraTurnQualification ; CAS, fermeture de la réserve ; 120 tests unitaires et 7 PG rapportés PASS. Revue : signal d'usage non réconcilié non durable sur tous les chemins, idempotence liée aux 40 diagnostics, risque de refus tronqués à 12 ; navigateur timeout. |
| 2e488ab046abfb62a178e2fdf1a6bdf7b049bb00 | 0c06e33ae46e3c9ae68a3dc0e796d2b833678c64 | usageReconciliation persisté et opposable à la reprise concernée ; accountedRestitutionGenerations indépendant des diagnostics ; dropUndiagnosedRefusals élimine les effets dont les refus sont tronqués et leurs dépendances. 14 tests unitaires et 2 PG rapportés PASS. Revue : READY FOR BOUNDED MORRIS DEV RETEST — WITH RESERVES, pas validation technique globale. |

Les commits source sont accessibles sur Git et permettent une revue des fichiers modifiés ET inchangés. Les rapports Cursor des trois deliveries n'ont pas satisfait intégralement le FULL (synthèses sans tous les contenus/diffs requis). Ce défaut de handoff ne doit pas être dissimulé ; la publication source exacte permet de compléter la lecture mais ne remplace pas l'obligation FULL. Aucune preuve de test n'est revendiquée comme exécutée localement par ChatGPT.

### 25.4 Acquis de code et réserves techniques

- Exclusivité conversationnelle : composeurs résiduels identifiés retirés, rattachement ambigu sans réponse Studio COMPLETE ; UI système distincte. Les chemins examinés sont favorables, pas d'audit universel de toutes les entrées.
- Sortie : enveloppe LIVE allégée mais toujours structurée ; acceptConversationalOutput préserve le texte utilisable et réutilise la validation métier ; les opérations invalides/dépendantes restent exclues ; un graphe cyclique de 13 intentions est couvert par le dernier test unitaire rapporté. La compatibilité avec tous les cas de rejet fournisseur n'est pas démontrée.
- Conduite : 32 tours nominaux ; les limites TEST_BOUNDARY et les phases bornées sont distinctes. L'augmentation du plafond SDK ne change pas automatiquement les budgets d'outils Git/D4.
- Contexte : messages entiers, estimation d'un token pour trois caractères ; enveloppe 12 000, message courant distinct ; lecture ancienne via outils. Le compteur fournisseur exact et la couverture exhaustive du contexte ne sont pas démontrés.
- Ressources : refus d'une émission si travail connu mais ressources non récupérables, réserve finale uniquement, cumul restitution sur même travail, usageReconciliation et identités durables de génération. **Réserve ouverte** : au SHA 2e488ab0, recordRestitutionResourceDelta peut considérer l'usage RECONCILED alors qu'un seul compteur entrée/sortie est connu ; l'échec définitif d'écriture du marqueur n'est pas entièrement couvert. Ne pas déclarer AC09 globalement prouvé ni bloquer par principe un usage indépendant.
- Tests documentaires : quatre échecs historiques de révision rapportés depuis 085283aa ; pas de desserrement du sceau de titre. Une V2 LIVE réussie est un acquis de comportement sur ce cas, pas l'effacement des échecs historiques.
- Navigateur : test nora-conversational-ownership non conclu (timeout 120 s, second envoi bloqué pendant le chargement du contexte projet) ; non relancé au dernier cycle. Les enchaînements réels ci-dessous ne reproduisent pas ce blocage, sans valider le scénario automatisé.

## 26. Réception LIVE Morris du 08/12 — observations

Réception réalisée par le Pilote sur DEV nominal rapporté 2e488ab0. Les captures et retours Morris sont des preuves fonctionnelles visibles ; les logs, DB, usages, modèle appliqué, traces SDK et identités exactes des tours ne sont pas directement observés par ChatGPT. Ne pas inventer d'heures ni d'identifiants supplémentaires ; les retrouver dans les traces lors du diagnostic. Le scénario se déroule dans le projet SFIA — Synchronisation Notion. Le dépôt métier est mcleland147/sfia-notion-sync ; Nora indique avoir consulté main au commit 9f2bb48137dbb2af2029ffb880c19767e7a7b7b. Ces assertions de lecture sont corroborées par l'activité affichée pour les fichiers, non par une nouvelle vérification indépendante du dépôt métier.

| Séquence | Demande / action du Pilote | Observation | Verdict fonctionnel borné |
| --- | --- | --- | --- |
| LIVE-01 | Rejouer le rappel des capacités et pistes d'évolution qui avait échoué le 07/12 | Réponse structurée et pertinente, 11 types d'objets, flux JSON/Markdown, risques d'écrasement, versions envisagées distinctes des capacités existantes ; références aux anciens messages #8, #10, #16 ; COMPLETE. | PASS — AC02 sur ce cas |
| LIVE-02 | Approfondir les approches de protection des modifications manuelles | Cinq options comparées, recommandation progressive, pas de nouvelle consultation affichée, pas de décision implicite ; COMPLETE. | PASS — continuité cognitive |
| LIVE-03 | Investiguer les composants du dépôt et challenger la faisabilité | 6 sources, 5 consultées : 4 fichiers Git (syncMarkdownWrite.js, syncMarkdownNotion.js, syncMarkdown.js, syncMarkdownDryRun.js) et un document. Dépôt DISCOVERED. Lectures complémentaires refusées. Analyse de non-atomicité et de divergence ; COMPLETE, activité consultation LIMITÉE. | PASS AVEC RÉSERVE — AC03 partiel |
| LIVE-04 | Reprendre les éléments non consultés, configuration, conversion et tests | 8 sources, 7 consultées (package.json, sync-markdown-guards.test.js, sync-markdown-write.test.js, config.js, sync-markdown.test.js, convertMarkdown.js, notionBlockAdapter.js). Budget Git épuisé selon Nora ; syncMarkdownConfig.js non lu, moteur sfia-method-assets et lanceur global non examinés ; tests lus, non exécutés. Recommandations affinées ; COMPLETE. | PASS AVEC RÉSERVE — approfondissement |
| LIVE-05 | Capitaliser les travaux dans un nouveau document de travail sans décision d'implémentation | « Analyse d'impact — Simulation comparative et protection des modifications Notion » créé, visionneuse COURANTE V1, accès depuis la conversation. Nora restitue l'effet et ses limites ; COMPLETE. | PASS visible — création AC04 |
| LIVE-06a | Enrichir le document : trajectoire, dépendances, risques, critères, préserver l'existant | Proposition non enregistrée sur base V1, comparaison +83 / -2 lignes, bouton Conserver comme nouvelle version ; aucun enregistrement automatique ; COMPLETE. | PASS visible — proposition |
| LIVE-06b | Cliquer Conserver comme nouvelle version | Même titre et identifiant de document, révision 2 / version courante V2, action Pilote visible, ancienne proposition expirée. V1 ultérieurement visible dans les consultations récentes. | PASS visible — conservation ; historique et intégralité du contenu non audités |
| LIVE-07 | Préparer un contrat Cursor à partir de la V2, sans exécuter | Contrat V1 en préparation, inspectable, périmètre et exclusions affichés, aucune tentative déclarée ; tour COMPLETE. Document de référence lu partiellement ; Nora expose les arbitrages restants. | PASS AVEC RÉSERVE — préparation AC05 |
| LIVE-08 | Cliquer Exécuter pour accéder à la confirmation Oui/Non | Morris rapporte aucune réaction, aucune fenêtre de confirmation. Pas de décision Oui/Non exercée. | **FAIL — BLOQUANT DE RÉCEPTION D7 / AC05** |

Sept échanges conversationnels terminés en COMPLETE ont été observés (sans compter l'acte de conservation comme un huitième échange qualifié). Aucune récidive visible du rejet initial ni réponse synthétique Studio identifiée dans ces échanges. L'enchaînement réel des demandes fonctionne. Cela ne prouve pas la provenance technique de chaque caractère, l'exhaustivité du traitement des sources ou la résolution universelle de l'erreur historique. Le dernier échec est un blocage d'accès à la confirmation, pas un échec d'une réalisation Cursor : aucun lancement n'a été autorisé par Morris, et l'absence de dispatch est à vérifier dans les traces, pas déduite de l'absence de popup.

### 26.1 Objets de référence de la réception

Document : Analyse d'impact — Simulation comparative et protection des modifications Notion. Identifiant affiché doc_f40d6dad-c8ac-4423-9abe-a37e07ab1f10 ; V1 drev_f0a2211b-d1dc-4dab-a224-ffcc9b9499e7 ; V2 drev_e9a83010-57e4-4298-b547-05854eafad80. Identités relevées sur captures, à confirmer en lecture seule. La V2 est une base de réflexion, non une décision de mise en œuvre.

Contrat : « Implémenter la simulation comparative et le garde-fou contre les écrasements divergents », V1 DRAFT/en préparation, inspection accessible. La mission affichée porte sur une simulation comparative en lecture seule et une protection par défaut contre les écritures divergentes dans le flux Markdown standard. Hors périmètre visible : écriture Notion réelle pendant qualification, bidirectionnel/fusion automatique, historique de référence, sfia-method-assets, autres flux et commit/push/PR/merge. Les cinq sections détaillées n'ont pas été auditées intégralement. Le contrat comporte encore des arbitrages : simple divergence ou référence persistante, blocage absolu ou dérogation explicite, niveau de revalidation et reprise. Ne pas les décider à la place du Pilote et ne pas exécuter ce contrat métier dans le chantier Studio Next.

### 26.2 Qualification actualisée AC01–AC12

| AC | État au 08/12 après réception bornée |
| --- | --- |
| AC01 | BEHAVIOR PROVEN sur les conversations naturelles exercées ; pas couverture universelle |
| AC02 | PASS LIVE sur le rappel de l'incident ; cause racine historique non établie |
| AC03 | PASS fonctionnel avec réserve sur les limites Git ; révocation d'accès non rejouée pendant cette réception |
| AC04 | Création V1, proposition et conservation V2 PASS visibles ; contenu exhaustif, DB et régressions historiques non clos |
| AC05 | Préparation et inspection PASS avec lecture partielle ; confirmation Exécuter FAIL, refus et dispatch NOT RUN |
| AC06 | Couverture technique favorable (validation et refus tronqués) ; pas de faute LIVE forcée |
| AC07 | Implémentation favorable et aucune fausse bulle visible sur ces tours ; toutes les familles d'interruption non réexercées |
| AC08 | 32 tours et contexte estimé implémentés ; usages effectifs LIVE et profondeur de lecture à instruire |
| AC09 | Partiellement vérifié ; usages partiels et échec final de réconciliation ouverts |
| AC10 | Effet création/révision suivi de restitution observé ; interruption après effet et reprises dégradées non rejouées en LIVE |
| AC11 | Validation technique ciblée ; non-régression transverse non exhaustive, D7 confirmation en échec |
| AC12 | Source et handoff publiés, livraison DEV rapportée ; identité locale à revérifier, réserve FULL et RECETTE |

**Verdict de reprise : CONVERSATIONAL BEHAVIOR IMPROVED — BOUNDED LIVE PATHS OBSERVED / RECEPTION NOT COMPLETE.** Aucun verdict global BEHAVIOR PROVEN ni ADOPTED.

## 27. Réserves actives et diagnostic demandé

Ne pas recommencer la conception des quatre arbitrages, ni rouvrir une campagne artificielle. Les deux anomalies les plus utiles à diagnostiquer maintenant sont les limites de lecture (dont le multi-agent) et l'accès à la confirmation Exécuter. Elles peuvent relever de causes indépendantes ; les traiter dans un diagnostic commun sans imposer une architecture commune.

### 27.1 R-CONSULT — autonomie de consultation Git et documentaire

Faits : LIVE-03 et LIVE-04 ont nécessité une reprise manuelle, avec 4 puis 7 fichiers Git consultés ; un fichier de configuration reste non lu ; LIVE-07 comporte une consultation partielle de la V2. Les fichiers consultés ne sont pas des compteurs d'appels. Le motif d'épuisement du budget Git est indiqué par Nora lors de LIVE-04, sans compteur effectif observé. La limitation de V2 est affichée par l'activité ; sa cause n'est pas établie.

Vérification statique au candidat 2e488ab0 : cognitive-policy.ts, blob 9caa9ae59c1a651615ed497029ab973fc67746d7, lignes 240–269, createSharedToolBudget() et maxTurnsForPolicy().

| Plafond nominal configuré | Simple | Analyse | Investigation |
| --- | ---: | ---: | ---: |
| SDK principal | 32 | 32 | 32 |
| Appels outils Git | 6 | 12 | 14 |
| Appels outils D4 | 2 | 10 | 12 |
| Caractères retournés D4 | 100 000 | 64 000 | 48 000 |
| Durée (secondes) | 600 | 600 | 1 800 |
| Ancien maxProviderCalls encore présent dans la politique | 2 | 8 | 8 |

Ces valeurs sont configurées, **pas observées au runtime pour les tours concernés**. Les compteurs de découverte, pagination, erreurs, retours partiels, historique et Git peuvent avoir des propriétaires et unités différents. Le fait que le budget en caractères D4 baisse avec la complexité mérite un challenge produit ; aucun nouveau chiffre n'est validé. Vérifier également l'enveloppe réelle transmise à Nora et la possibilité de lire intégralement un document avec les outils existants, sans élargir les droits. Ne pas confondre enveloppe d'historique récent, budget D4 en caractères, limite par retour, tours SDK et enveloppe globale du travail.

### 27.2 R-DELEGATION — valeur réelle du multi-agent

La décision du 04/12 prévoit une délégation adaptative facultative, read-only, avec Nora seule interlocutrice et consolidatrice, pas de catalogue systématique d'agents ni de nouvelle autorité. La délégation n'est pas un préalable obligatoire à chaque lecture.

Vérification statique : cognitive-delegation.ts (blob c7a1268978a2dfaebf1afbb06074f1f5c35857cd) implémente buildReadOnlySpecialistTool / consulter_specialiste_lecture / SpecialisteLecture / Agent.asTool. Mission bornée : scope documents, git_read ou analysis ; allowedRefs limitées, outils filtrés, admission modèle/effort, absence de web, mutation et délégation récursive. nora-adapter.ts (blob 6ed61a1c431ab5b688f568e76d1a1055589e3f2b, lignes 1363–1395) construit les outils de lecture avec sharedToolBudget puis les transmet au spécialiste ; les outils directs restent disponibles. La clôture de budget est partagée par ces instances d'outils : la délégation ne crée pas par elle-même un budget de consultation supplémentaire. Vérifier toutes les frontières effectives avant conclusion sur l'efficience.

IMPLEMENTED sur source ; disponibilité effective dans les tours, invocation, émission enfant, résultat retourné/exploité et bénéfice LIVE : NON OBSERVÉS. Le compteur onDelegated seul ne prouve pas une exécution enfant aboutie. Une preuve substituée historique ne vaut pas preuve LIVE. Le spécialiste pourrait apporter une meilleure allocation ou un contexte ciblé sans budget supplémentaire ; ne pas supposer que la mutualisation est une erreur ni prescrire la délégation systématique. Vérifier le véritable fonctionnement et l'intérêt pour le Pilote.

### 27.3 R-EXEC — confirmation Exécuter silencieuse (bloquant)

Dans le contrat LIVE-07, le bouton Exécuter est visible ; au clic, Morris indique qu'aucune popup Oui/Non n'apparaît. Le dernier parcours connu a déjà connu une anomalie similaire liée à une racine workspace indisponible (candidat historique db69c4e3) et des gates READY/C5 retirés par décision. **Ne pas réattribuer automatiquement cette nouvelle anomalie à l'ancienne cause.** Distinguer clic UI, requête, statut serveur, configuration, admission, état du contrat, erreur et affichage de confirmation. Aucun contournement des droits, aucun retour des gates historiques, aucun double contrôle local/Git Studio pour le mandat délégué à Cursor. Le contrat exact, sa version, HumanDecision, intégrité, propriété, STOP et idempotence restent opposables. Une confirmation Oui est le seul acte autorisant la réalisation ; la préparation de confirmation ne doit pas dispatcher.

### 27.4 Autres réserves conservées

| Réserve | Traitement proposé, non arbitrage |
| --- | --- |
| R-USAGE — usage partiel et échec définitif de réconciliation | Qualifier avec les mécanismes existants ; ne pas construire un moteur FinOps, ne pas annoncer un cumul fiable si inconnu. À instruire avant clôture selon impact réel. |
| R-LANGUAGE — restitution trop technique | Nora expose doc_/drev_, DRAFT, NOT_EXECUTED / PROPOSAL_PENDING_CONSERVATION. Améliorer la naturalité par ses instructions et faits utiles, pas par rédaction Studio. |
| R-HISTORY — accès à l'historique ancien | LIVE-05 signale l'absence du message #1 ; vérifier la capacité de récupération lorsque nécessaire, pas injection systématique. |
| R-BROWSER | Timeout historique, non rejoué ; enchaînement conversationnel manuel favorable ; anomalie Exécuter distincte à qualifier. |
| R-SCHEMA | Champ/couche de rejet historique inconnus ; pas de récidive visible sur les sept échanges ; réouvrir le diagnostic causal si récidive, sans correctifs périphériques empiriques. |
| R-FULL | Packs de livraison incomplets malgré sources complètes ; exiger contenu FULL selon template et vérification distante. |
| R-RECETTE | Divergence runtime, mandat séparé ; aucune action RECETTE dans le diagnostic ou correction DEV. |
| R-DOC-HIST | Échecs historiques et conservation intégrale du contenu non démontrés ; ne pas effacer l'historique des réserves par un PASS isolé. |

## 28. Diagnostic Cursor déjà préparé — état et critères de reprise

Morris a demandé un seul prompt de diagnostic sur les consultations Git/D4, la délégation spécialisée et le bouton Exécuter. ChatGPT l'a préparé le 08/12 à partir du candidat 2e488ab0. **À la consolidation, la branche handoff est toujours sur 0c06e33a : aucun nouveau résultat de diagnostic publié n'a été observé.** L'exécution locale éventuelle n'est pas observable. Le prompt déjà remis à Morris relève d'un cycle Architecture technique / diagnostic, profil Standard, RUN, read-only ; aucune correction autorisée. Ne pas relancer ce cycle par défaut : d'abord récupérer et examiner son rapport si disponible.

### 28.1 Contrat de diagnostic à retrouver dans le prochain handoff

A — Consultations : reconstituer les tours LIVE-03/04/07 par identités et traces, profil effectif, outils, ressources, version/ref, unités, budgets initiaux/consommés/restants, motifs exacts, pagination et troncature ; distinguer lecture et découverte. Expliquer le refus Git et la lecture incomplète du document V2, ou préciser NON OBSERVÉ. Évaluer les plafonds hérités en usage nominal produit, sans les augmenter dans le diagnostic.

A bis — Délégation : retrouver l'outil réellement disponible, choix Nora, mission, agent parent/enfant, modèle/effort demandé et appliqué si observables, émission fournisseur, lectures, retour et consolidation, attribution d'usage et scope ; examiner les limites SDK, outils, références, contexte et durée. Distinguer IMPLEMENTED, AVAILABLE AT RUNTIME, INVOKED, PROVIDER EXECUTION OBSERVED, RESULT RETURNED et BEHAVIOR PROVEN. Conclure à partir de faits, pas du nom de la classe ou d'un compteur. Proposer KEEP/ADAPT/REMOVE selon utilité et simplicité, sans imposer un agent par domaine.

B — Exécuter : reconstruire le clic LIVE-08, handler, état, endpoint, code HTTP, contrôle bloquant, message ou erreur silencieuse, condition de rendu de popup, différences avec dernier candidat fonctionnel ; vérifier configuration workspace non secrète et états du contrat. Identifier la cause racine et son propriétaire si démontrable. Pas de clic susceptible d'écrire ni de Oui/dispatch. Si une reproduction isolée ou instrumentation mutative est indispensable, demander un mandat ultérieur. Ne pas inventer un commit fautif.

Délivrable : diagnostic unique, preuves exactes code et traces expurgées, matrice des limites, chemin direct/spécialiste, chronologie confirmation, causes/hypothèses/NON OBSERVÉ, recommandations de correction et calibration argumentées, blast radius, critères de réception et arbitrages Morris. Lecture Git/PG/logs read-only uniquement, pas de nouvelle génération LIVE, mutation DB, configuration, code, migration, relance service ou push projet. Source complète du runtime déjà publiée : vérifier identité distante, signaler toute divergence sans la corriger. Review Pack FULL mono-cycle, .tmp-sfia-review/chatgpt-review.md réinitialisé ; publication L3 bornée sfia/review-handoff/latest-chatgpt-review.md en fast-forward mono-fichier, SHA/parent/blob/relecture, retour branche technique. Rapport attendu DIAGNOSTIC COMPLETE ou DIAGNOSTIC PARTIAL — EVIDENCE GAPS EXPLICIT, READY FOR MORRIS DESIGN REVIEW. ENV-01 / versioning N/A read-only avec vérification d'identité.

### 28.2 Suite recommandée après rapport (aucun GO implicite)

1. Refaire le Next Pre-check Git : refs main et branches candidates, SEF, Roadmap, décisions, code et preuves, puis lire le nouveau handoff intégral. Confronter les constats au code complet, y compris composants inchangés. Si le rapport est absent, reprendre à son attente ou à un diagnostic manquant ; ne pas inventer son résultat.
2. Challenger les causes : budgets réellement opposables, valeur et limites du spécialiste, frontière de la confirmation D7. Distinguer ce qui est un défaut, un calibrage produit, une réserve de preuve ou un simple défaut de test.
3. Proposer à Morris une complétion intégrée orientée résultat, avec arbitrages explicites : autonomie de lecture Git/D4 proportionnée à la taille et la complexité réelles ; agent spécialisé utile et vérifiable, pas obligatoire par principe ; confirmation Oui/Non fonctionnelle avec erreur explicite et sans dispatch avant décision. Intégrer R-USAGE et R-LANGUAGE seulement selon risque, dépendances et valeur, sans ouvrir de micro-lots artificiels.
4. Après GO Morris : instancier le template SFIA v2.6 lu depuis Git, périmètre de réalisation, protections, critères de non-régression et tests proportionnés. Publication source complète du runtime exact ET Review Handoff FULL, livraison effective DEV 3100 nominale authentifiée, données préservées, rollback. Aucun GO RECETTE/PR/merge implicite.
5. Revue indépendante ChatGPT, puis reprise manuelle Morris dans le même projet : vérifier une investigation suffisamment approfondie, lecture de la V2 ou document équivalent complet si nécessaire à la mission, continuité et naturel de restitution, accès à la confirmation version exacte et refus Non sans dispatch. Toute exécution réelle ultérieure nécessite une décision explicite et un périmètre autorisé. Ne pas rejouer toutes les campagnes si les acquis ne sont pas impactés.
6. Consolider les preuves et les réserves avec exit ; Morris seul décide de la réception finale du chantier conversationnel et de la suite N06. Axe E après N06 ; D06 différé.

## 29. Point de reprise synthétique et gouvernance

R24 SUPERSEDED ; N05 ACCEPTED WITH RESERVES ; CONVERSATIONAL WORKSTREAM OPEN — LIVE RECEPTION PARTIAL ; CONSULTATION LIMITS OPEN ; SPECIALIST LIVE BEHAVIOR NOT ESTABLISHED ; EXECUTION CONFIRMATION FAIL ; HISTORICAL SCHEMA ROOT CAUSE NOT ESTABLISHED ; N06 NOT AUTHORIZED ; AXE E DEFERRED AFTER N06 ; D06 DEFERRED ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

Le résultat acquis est le retour d'une conversation cognitive utile, avec approfondissement, production et révision documentaire, puis contrat inspectable. Les prochains travaux ne repartent pas de zéro : ils finalisent le fonctionnement réel des consultations et l'accès à la décision humaine, à partir de preuves causales.

Mandat documentaire de Morris du 08/12 : consolider l'ensemble des travaux sur Git et préparer une reprise dans un nouveau chat. Choix de consolidation ChatGPT : ajouter la partie IV dans ce document existant, sur la branche documentaire dédiée, depuis a8f2ab5a ; mise à jour mono-fichier, D1 de suivi non normatif, aucune modification du contrat validé, de SEF, Roadmap, décisions, code, main, handoff technique ou RECETTE. Pas de décision produit supplémentaire. Le SHA de ce commit et son contrôle distant sont restitués à Morris dans le message de publication.

# Partie V — Réception et arbitrage Morris du 08/12/2026

Morris confirme le 08/12 les trois tests naturels de réception du candidat [7d4e83af](https://github.com/mcleland147/sfia-workspace/commit/7d4e83afb91c42eef13a8162c72d16ac29a07ce1) (investigation Git, documents internes dont une révision longue, Exécuter puis Non). Réception fonctionnelle ciblée avec réserves. [Handoff 92372e8a](https://github.com/mcleland147/sfia-workspace/blob/92372e8aeb906173850fbf1145356de9f97532e8/sfia-review-handoff/latest-chatgpt-review.md), blob 03888ee59fdde6dac0f5a8b8e74b3c7d6253d593, et diff distant vérifiés. Les résultats techniques restent rapportés par Cursor, pas réexécutés par ChatGPT ; aucune preuve de dispatch ni clôture globale N05.

DEV rapporté : SHA 7d4e83afb91c42eef13a8162c72d16ac29a07ce1, port 3100, PID 20837, build aJbITGw3sRmXSx-k3_FQP, schéma 032, 0.0.0-dev, Nora LIVE/GitHub REAL/Cursor LIVE, lane DEV, racine /tmp/sfia-c12-cursor-live-ws rétablie. RECETTE rapportée inchangée : PID 985, port 3200, SHA 50c4bce3 ; divergence avec checkpoint du 06/12 ouverte. Main 48314eb3f66ce4df7d1b7736196da12d78991cce inchangé. État local NON OBSERVÉ.

Acquis à 7d4e83af : 100 appels Git, 50 internes, 300 000 caractères partagés sur chaque profil opérationnel, D4 défaut/max 64 000 caractères avec pagination ; 32 tours SDK, contexte récent 12 000 tokens, seuils 1M/2M/120, réserve 12 000 et TEST_BOUNDARY distinct inchangés. Usage d'un seul côté PARTIAL et incertitude antérieure conservée sur le chemin restitution ; rejeu DUPLICATE testé. Git textuel reste 8 000 caractères sans offset à ce SHA.

Morris valide la solution C bornée : Nora + un seul spécialiste actif simultanément, missions successives possibles, Runners natifs Agents SDK indépendants dans le même tour, registre volatile, lecture seule et droits existants, consolidation par Nora seule, protection et persistance principale communes. Perte du résultat intermédiaire non consolidé au crash acceptée si acquis durables et consommations certaines/incertaines protégés. Pas de nouvelle DB, worker, orchestration générale, UI, mémoire, refonte D7/FinOps ni reprise autonome enfant. Approche A de confirmation inchangée ; pas de nouveau gate humain. STOP si complexité structurante non couverte.

Lecture Git IN C — E2 : défaut et maximum 64 000 caractères par lecture textuelle, demande plus petite respectée, offset/continuation explicites, longueur et couverture exactes, bornage sur volume partagé, SHA commit et blob distincts, continuation sur la même version vérifiée. Vérifier la capacité du service GitHub, préserver permissions et PDF/autres formats. Pas de hausse du budget global ni refonte Git. Tester court, >8k, >64k, dernière page, offset invalide, ref mobile/version, droits et concurrence E3 ; E4 vérifie le parcours réel.

E1 : qualifier et traiter réconciliation nominale, marqueur non écrit après conflits CAS et test réserve finalizationOnly à 1,99 M sans affaiblir les garanties ; E3 : persistance, fencing/heartbeat et continuité. E4 : rejouer ml4c-history-tools.pg.test.ts, ml5-c15-cognitive-work.pg.test.ts, ml5-c22-restitution-cas.pg.test.ts (NOT RUN) et régressions pertinentes. Reproduire les réserves sur baseline avant modification ; distinguer préexistant/régression. Autres réserves N05 et RECETTE ouvertes selon registre ; aucune clôture implicite.

Indépendance cognitive/applicative généralisée et naturalité ne sont pas rouvertes. Cause précise de l'incident historique de sortie structurée non démontrée ; parties I–IV historiques. Un macro-lot Critical, quatre ensembles intégrés : E1 socle concurrent, E2 délégation indépendante et lecture Git, E3 intégration Nora, E4 qualification intégrée (code distant, runtime DEV exact, Review Pack FULL et Handoff publié, revue indépendante et réception Morris). Avant code : revue critique des deux dossiers dans un nouveau chat, contrôle des dépendances inverses locales par Cursor dans le cycle, qualification SFIA v2.6 depuis Git, branche/HEAD/base et mandat explicite. Aucun prompt Cursor ni GO technique consommé ici ; construction NOT STARTED. Après réception C, arbitrage Morris de poursuite N06 sous réserve des autres préalables.

[Décision Morris](../../governance/decisions/2026-12-08-delegation-cognitive-parallele.md) · [Dossier architecture](../../construction/chantiers-actifs/delegation-cognitive-parallele/dossier-architecture.md) · [Suivi macro-lot](../../construction/chantiers-actifs/delegation-cognitive-parallele/suivi-macro-lot.md). R5 IN PROGRESS ; ML5 OPEN ; N05 ACCEPTED WITH RESERVES ; N06–N08 NOT RUN / N06 NOT AUTHORIZED ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
