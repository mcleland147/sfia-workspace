# SFIA Studio Next — Analyse et diagnostic de la conduite cognitive de Nora

Date : 08/12/2026 — Europe/Paris  
Jalon : R5 / ML5 — chantier transverse conversationnel Nora / Studio, préalable à N06.  
Statut : **DOCUMENTED — diagnostic réalisé avec limites explicites ; quatre orientations validées par Morris le 08/12/2026 ; contrat de réalisation candidat en partie III. Aucun GO de construction implicite.**  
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
