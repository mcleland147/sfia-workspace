# SFIA Studio Next — Analyse et diagnostic de la conduite cognitive de Nora

Date : 08/12/2026 — Europe/Paris  
Jalon : R5 / ML5 — chantier transverse conversationnel Nora / Studio, préalable à N06.  
Statut : **DOCUMENTED — document de travail candidat, non normatif ; diagnostic à réaliser.**  
Objet : conserver l'analyse de fond, instruire les causes et préparer un contrat intégré de correction fonctionnelle et technique. Aucun nouveau choix d'architecture ni calibration n'est validé par ce document.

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

