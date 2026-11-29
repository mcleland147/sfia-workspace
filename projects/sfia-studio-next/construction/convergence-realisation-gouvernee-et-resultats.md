# SFIA Studio Next — Convergence fonctionnelle et technique de la réalisation gouvernée

## ML5 — Livraison 2 : Exécution, Résultats & preuves et continuité projet

| Champ | Valeur |
|---|---|
| Date | 29 novembre 2026 |
| Version | v0.4 |
| Nature | Cadrage opérationnel de convergence et trajectoire de construction |
| Statut | DOCUMENTED / CANDIDATE — étapes 1 à 4 de conception du lot 1 validées en contenu par Morris |
| Jalon | R5 — ML5 — Livraison 2 |
| Autorité | Morris |
| Main observé | `997897fd7cf914771e7d08e8030dc7123fab7d25` |
| Candidat produit inspecté | `61976b98be2dfdfb92e9639e2fb10c51caa3276f` |
| Base documentaire initiale | `e2a17b566fd3920ef8b2af75db652bbf3f7e1efe` |
| Base de consolidation v0.2 | `198dfadbd840b24facaa2e2feb0ead044c520c41` — branche `docs/next-openai-studio-convergence-20261126` |
| Base de consolidation v0.3 | `58a7a1903f5bc472ef95fb2d84c7db7e59cf82ff` — même branche documentaire |
| Base de consolidation v0.4 | `bd5420ef65dbc4bf53421f16fa6d9df2a2158dd7` — même branche documentaire |
| Environnement local | NON OBSERVÉ |
| Versioning produit | NO RELEASE — STABLE NOT AVAILABLE — NOT ADOPTED |

Ce document consolide les orientations exprimées par Morris le 29 novembre 2026, les constats de recette Pilotage 360, les travaux ML5 antérieurs et la première analyse du code candidat.

Il constitue une proposition de convergence opérationnelle. Il ne remplace pas les contrats fonctionnels, architecturaux ou d'acceptation existants et ne vaut pas GO de construction.

**Consolidation v0.2 — 29 novembre 2026.** Morris valide explicitement les étapes 1 (modèle fonctionnel et cycle de vie) et 2 (alimentation du contrat), ainsi que le principe de transmission intégrale à Cursor, et autorise leur intégration documentaire directe sur Git. La consolidation est limitée au présent fichier, sur sa branche documentaire candidate ; aucun autre document, code, migration, PR, merge ou gate technique n'est autorisé. À cette date de consolidation v0.2, les étapes 3 à 5 restaient à valider. La simplicité des règles, la fiabilité et la continuité projet priment sur la sophistication.

**Consolidation v0.3 — 29 novembre 2026.** Après présentation de l'étape 3 et publication de v0.2, Morris donne son GO pour la validation et la consolidation documentaire de l'étape 3 (contrat intégral), sous le même mandat borné au présent fichier. À la consolidation v0.3, les étapes 4 et 5 restaient à valider. Le format physique de transmission, le modèle de persistance et les mécanismes détaillés restent à instruire ; aucun GO technique.

---

## 1. Contexte et justification

Les travaux ML5 ont permis de construire un premier socle de réalisation technique gouvernée, comprenant notamment :

- La préparation cognitive de contrats par Nora.
- La persistance des contrats, versions et empreintes.
- L'inspection du contrat par le Pilote.
- Le contrôle d'autorité avant exécution.
- La transmission d'une instruction à Cursor via son SDK.
- La supervision et la réconciliation des tentatives.
- La réception de rapports de réalisation.
- La qualification des résultats et un premier mécanisme d'analyse cognitive finale.
- Les surfaces Exécution et Résultats & preuves.

La recette Pilotage 360 du 24 novembre a démontré une communication LIVE bornée avec Cursor et la réception d'un rapport. Elle n'a cependant pas démontré l'aboutissement du résultat métier attendu.

Plusieurs anomalies ont été observées :

- Multiplication de contrats distincts en V1 pour une même finalité.
- Confusion entre la préparation du contrat et la réalisation technique demandée.
- Insuffisance du contenu de certains champs du contrat.
- Représentation incohérente des contrats, tentatives et bilans.
- Supervision insuffisamment intelligible.
- Collecte et qualification partielles des résultats.
- Rupture de continuité lors de la reprise du dialogue avec Nora.

Les travaux intermédiaires de convergence OpenAI–Studio et la campagne AtelierFlux ont ensuite permis de faire progresser les capacités cognitives, documentaires et contextuelles de Nora.

La campagne AtelierFlux est terminée sur décision Morris, avec réserves. Cette clôture ne constitue pas une acceptation globale de Livraison 1.

La reprise de Livraison 2 doit exploiter ces acquis sans reconstruire systématiquement les composants existants.

## 2. Finalité produit

Permettre au Pilote de conduire une réalisation technique avec Nora et Cursor dans une continuité fonctionnelle unique :

**Expression du besoin → investigation → préparation du contrat → inspection → autorisation → réalisation → supervision → collecte → qualification → analyse Nora → décision de suite.**

À chaque étape :

- Le résultat de l'étape précédente devient exploitable par la suivante.
- L'identité du travail et ses références sont conservées.
- Les responsabilités et les sources de vérité sont explicites.
- Les informations réellement disponibles sont distinguées des déclarations et hypothèses.
- Les changements de statut ne provoquent pas de duplication injustifiée des objets métier.
- Le Pilote conserve la maîtrise des décisions et des effets.

Le résultat recherché n'est pas uniquement une connexion technique fonctionnelle avec Cursor, mais une capacité de réalisation gouvernée utilisable dans un projet réel.

## 3. Principes de convergence

### 3.1. Continuité fonctionnelle

Un contrat s'inscrit dans une finalité de réalisation identifiable. Il évolue selon les besoins du travail, et non en fonction du nombre de messages échangés avec Nora.

Une nouvelle discussion, une modification, une inspection, un changement de statut ou une actualisation de l'activité ne constituent pas automatiquement une nouvelle réalisation.

Les objets suivants restent distincts :

| Objet | Responsabilité |
|---|---|
| Intervention | Objectif métier durable regroupant les réalisations qui y contribuent |
| Travail cognitif | Investigation, préparation ou analyse Nora, avec ses propres révisions |
| Contrat | Engagement de réalisation déterminé, rattaché à une intervention |
| Version | Contenu contractuel identifiable et conservé, distinct d'une révision cognitive |
| Décision humaine | Autorité accordée sur une version et une portée précises |
| Tentative | Exécution technique individualisée |
| Rapport | Déclarations et résultats transmis par l'exécuteur |
| Dossier de résultat | Observations, livrables, preuves et qualification |
| Avis Nora | Analyse cognitive et recommandations |

Cette distinction est fonctionnelle. Elle ne prescrit pas la création de nouvelles tables, classes ou services.

La représentation physique doit être instruite en priorité à partir de la persistance existante.

**Continuité validée en contenu :** projet → intervention → contrats → versions ; les tentatives et dossiers de résultats sont rattachés à la version effectivement exécutée. Une intervention porte l'objectif métier dans la durée ; un contrat porte une réalisation déterminée. La réussite du processus gouverné, la conformité du résultat Cursor et l'atteinte de l'objectif métier sont distinctes. Un cycle contractuel correctement terminé peut donc restituer un résultat partiel ou non conforme sans que l'intervention soit clôturée.

### 3.2. Propriétaire de l'information

Une même information peut être accessible depuis plusieurs surfaces Studio, sans devenir plusieurs vérités concurrentes.

La conversation, la visionneuse, Exécution, Résultats & preuves et le contexte projet doivent restituer des objets propriétaires communs.

### 3.3. Intelligence cognitive et déterminisme applicatif

Nora produit les éléments nécessitant compréhension, analyse, confrontation, rédaction ou interprétation.

Studio fournit et contrôle les éléments dont il possède déjà la vérité applicative.

Cursor réalise les travaux techniques et retourne les informations relatives à leur exécution.

Le Pilote exprime les intentions, tranche les arbitrages et autorise les effets.

Aucun de ces acteurs ne doit se substituer artificiellement à un autre.

### 3.4. Réutilisation de l'existant

Les composants D3, D4, D5, D6, D7, D8 et D9 existants constituent le point de départ.

Un changement d'architecture ou de persistance ne sera proposé que si une responsabilité ou un invariant ne peut être correctement satisfait par l'existant.

Aucun nouveau moteur d'exécution, de cognition ou de publication Git n'est décidé par ce document.

---

## 4. Lot 1 — Contrat et continuité de réalisation

### 4.1. Résultat utilisateur

Le Pilote peut demander à Nora de préparer un contrat de réalisation fiable, l'enrichir au fil des échanges, l'inspecter et autoriser une version précise, sans duplication de contrat ni perte de contexte.

Le contrat devient un véritable objet de travail durable, et non une simple production textuelle de Nora.

### 4.1.1. Progression de la conception du lot 1

Les cinq étapes ci-dessous constituent des axes de conception d'un même lot, non cinq cycles de construction ni cinq gates techniques.

| Étape | Contenu | Statut au 29/11/2026 |
|---|---|---|
| 1 | Modèle fonctionnel, intervention et cycle de vie | VALIDATED IN CONTENT — Morris |
| 2 | Alimentation du contrat et responsabilités | VALIDATED IN CONTENT — Morris |
| 3 | Consolidation et préparation du contrat intégral | VALIDATED IN CONTENT — Morris |
| 4 | Visionneuse et continuité UX | VALIDATED IN CONTENT — Morris ; maquettes page 12 actualisées et acceptées comme cible de conception |
| 5 | Convergence technique et qualification | À instruire |

La transmission intégrale du contrat (quatre engagements, six volets et instruction) est un principe explicitement validé dès l'étape 2 ; les principes de consolidation et de préparation de l'étape 3 sont désormais validés en contenu. Le format physique de transmission et les mécanismes techniques détaillés restent à instruire.

### 4.1.2. Intervention : continuité légère du domaine Exécution

- Un contrat appartient à une seule intervention ; une intervention peut regrouper plusieurs contrats de réalisation successifs, initiaux ou correctifs. Chaque contrat possède ses propres versions, états et résultats éventuels.
- L'intervention est créée au besoin lors de la première préparation contractuelle d'une finalité nouvelle, sans objet parasite lors d'une simple discussion. Le Pilote conserve la maîtrise de sa clôture ; un échec Cursor ou la clôture d'un contrat ne clôture pas automatiquement l'intervention.
- Studio conserve le rattachement déjà établi dans le contexte du travail. Une reprise depuis un contrat ou un dossier de résultats transmet ses identités propriétaires ; Nora ne doit pas reclassifier systématiquement le travail.
- En l'absence de rattachement établi, Nora qualifie sémantiquement la demande à partir du contexte et des références accessibles : intervention existante, nouvelle finalité ou ambiguïté. Studio vérifie les identités, le projet et les droits, puis conserve le rattachement ; en cas d'ambiguïté déterminante, clarification auprès du Pilote. Aucun routage lexical ni rattachement inventé.
- Exécution présente un regroupement dépliable intervention → contrats → historique de versions, avec accès aux tentatives et bilans réellement disponibles. Les versions non exécutées ne créent ni tentative ni bilan fictif. Cette orientation fonctionnelle ne valide pas une nouvelle maquette Figma.
- Le parallèle avec la hiérarchie du Journal porte sur la lisibilité et la continuité, pas sur la fusion des responsabilités : le Journal organise la connaissance, Exécution la réalisation. Les références utiles entre domaines sont privilégiées sans copie ni vérité concurrente.

**Sobriété :** pas de sous-interventions récursives, de moteur d'orchestration ou de classification dédié, de nouvelle autorité, d'administration dédiée, de calcul complexe d'avancement ni de fusion automatique des interventions. L'intervention est une extension fonctionnelle légère d'Exécution. Une structure persistante dédiée et un lien vers les contrats sont une option à instruire, pas une décision de table ou de migration. La continuité cognitive, l'idempotence, l'isolation, la concurrence et les données historiques restent à qualifier.

### 4.2. Préparation cognitive

Nora doit qualifier :

- La finalité métier du travail.
- Le résultat technique réellement attendu.
- Les sources nécessaires à sa compréhension.
- Les acquis et décisions applicables.
- Le périmètre et les exclusions.
- Les contraintes, dépendances et risques.
- Les moyens techniques pertinents.
- Les critères permettant d'évaluer la réalisation.

Elle mobilise le conducteur cognitif transverse existant.

Selon la mission, elle consulte les documents Nora, leurs versions, les décisions, le Journal, la trajectoire, les sources Git, les contrats et résultats antérieurs ainsi que les autres ressources autorisées.

La préparation du contrat peut nécessiter plusieurs séquences cognitives. Les éléments déterminants doivent être conservés et consolidés entre ces séquences.

La consultation doit être pertinente et proportionnée. L'objectif n'est pas d'injecter systématiquement tout le projet dans le contexte du modèle.

Une information déterminante manquante ou contradictoire doit entraîner une réserve explicite ou empêcher l'établissement d'un contrat prêt à être exécuté.

### 4.3. Séparation des deux objectifs

La préparation du contrat comporte deux résultats distincts.

| Niveau | Résultat |
|---|---|
| Travail cognitif Nora | Produire un contrat fiable, complet et inspectable |
| Réalisation Cursor | Livrer le résultat technique décrit dans le contrat |

Une demande de finalisation du contrat ne doit pas transformer la future mission de Cursor en mission de rédaction du contrat.

Cette distinction doit être préservée dans les structures cognitives, la production contractuelle, les critères d'acceptation et la transmission SDK.

### 4.4. Alimentation du contrat

Le contrat conserve les quatre engagements et les six volets d'inspection définis dans les sources fonctionnelles existantes.

L'alimentation hybride, cognitive et applicative, est validée en contenu. Les quatre engagements, les six volets et l'instruction sont des représentations cohérentes d'un seul contrat canonique et versionné, pas des productions indépendantes. Les quatre engagements facilitent la lecture métier du Pilote, mais toutes les sections sont contractuelles et destinées également à Cursor (§5.2).

| Champ | Contribution Nora | Contribution Studio |
|---|---|---|
| Titre | Formulation métier explicite | Identité et rattachement |
| Ce qui sera fait | Description de la réalisation | Contrôles de cohérence |
| Ce qui ne sera pas fait | Exclusions contextualisées | Restrictions et interdictions applicables |
| Résultat attendu | Livrables et comportements attendus | Références aux objets et critères conservés |
| Contrôle du Pilote | Explication des points de décision | Règles d'autorité et état réel du mandat |
| Mission et résultats | Objectif et contenu technique | Projet, contrat et références propriétaires |
| Périmètre et effets | IN/OUT et effets nécessaires proposés | Effets autorisables et limites effectives |
| Exécuteur, capacités et autorité | Besoins techniques et justification | Exécuteur configuré, capacités et droits observables |
| Limites, STOP et réversibilité | Risques spécifiques et conditions métier | Mécanismes applicatifs et limites techniques réelles |
| Vérifications, preuves et sources | Critères, stratégie de vérification et interprétation | Références exactes, provenance et contrôles disponibles |
| Identité, version et intégrité | Explication des évolutions significatives | Identifiants, version, filiation, empreintes et états |
| Instruction technique | Production cognitive structurée et complète | Conservation canonique, validation et transmission exacte |

Studio ne doit pas demander à Nora de régénérer des informations qu'il détient déjà de manière fiable.

Inversement, Studio ne doit pas remplacer une investigation nécessaire par des champs génériques, des valeurs prédéfinies ou des formulations techniques dépourvues de contenu métier.

Les données de configuration ou d'autorité doivent être identifiées comme telles. Une capacité disponible dans la configuration ne constitue pas une autorisation du Pilote.

Les informations projet, cycle, intervention, documents, décisions, dépôt, références Git, état du contrat, droits et capacités doivent provenir de leurs propriétaires applicatifs lorsqu'elles sont disponibles.

**Règles d'alimentation validées :**

- Nora distingue les travaux à réaliser des résultats attendus et produit des exclusions, contraintes, risques, critères d'acceptation et preuves propres à la mission. Studio apporte les identités, références, configuration, limites effectives et contrôles d'autorité ; il ne substitue pas des champs génériques à la compréhension métier.
- La production mobilise le conducteur cognitif transverse existant, sans agent ni appel fournisseur dédié à chaque rubrique. Les contenus sont consolidés ensemble ; les informations déjà détenues par Studio ne sont pas régénérées par Nora.
- La préparation est proportionnée à la complexité réelle : une mission simple peut donner un contrat court. Une rubrique non applicable (par exemple Git) est distinguée d'une information manquante ou inconnue. Une information déterminante absente ou contradictoire empêche READY ; un détail non déterminant peut rester une réserve explicite.
- La qualification métier de Nora et les contrôles opposables de Studio sont complémentaires. La présence de texte dans les champs, une capacité configurée ou une déclaration du modèle ne prouvent ni suffisance, ni permission, ni HumanDecision. READY reste distinct d'une autorisation et relève de la qualification serveur existante.
- La synthèse métier, les volets et l'instruction intégrale ne doivent pas se contredire. Une restriction applicable ne peut être contournée par une consigne de réalisation.

### 4.5. Consolidation et préparation du contrat intégral (étape 3)

Le processus cible réutilise le conducteur cognitif transverse et le domaine Exécution existants, sans nouveau moteur, agent de contrôle systématique ni nombre fixe d'appels fournisseur :

| Étape fonctionnelle | Responsable | Résultat |
|---|---|---|
| Comprendre et investiguer | Nora | Besoin de réalisation et sources déterminantes qualifiés |
| Produire | Nora | Contenu métier et technique spécifique, critères, preuves, instruction |
| Consolider | Studio | Données applicatives fiables, identité et rattachement, contenu canonique versionné |
| Qualifier et soumettre | Studio | Contrat inspectable ; READY uniquement si les préconditions applicables sont satisfaites |

Ces étapes sont des responsabilités fonctionnelles, non des services ou appels distincts obligatoires. La qualification sémantique fait partie du travail Nora ; les contrôles opposables restent chez leurs propriétaires Studio. Trois dimensions complémentaires sont nécessaires : suffisance métier (Nora), cohérence des sections (Nora et contrôles Studio), faisabilité applicative et autorité (Studio, décision D6 du Pilote distincte). Une capacité indispensable indisponible, une restriction inconnue déterminante ou une contradiction bloquante empêche READY ou le lancement selon la précondition concernée. Git et autres outils sont conditionnels à la mission. READY ne vaut jamais autorisation.

#### 4.5.1. Instruction de réalisation

L'instruction constitue la partie opérationnelle du contrat destinée à guider la réalisation de Cursor, sans se substituer aux quatre engagements ni aux six volets. Elle apporte la profondeur opérationnelle nécessaire, sans répéter systématiquement les informations déjà présentes dans le contrat intégral. Nora définit le résultat, les travaux, contraintes et vérifications ; Cursor conserve son jugement d'ingénierie dans les limites autorisées.

Elle doit préciser, lorsque pertinent :

1. Le contexte et la finalité du travail.
2. Le résultat technique attendu.
3. Le périmètre IN/OUT.
4. Les sources et références applicables.
5. Les travaux à réaliser.
6. Les contraintes fonctionnelles et architecturales.
7. Les règles de sécurité et d'autorité.
8. Les dépendances et préconditions.
9. Les vérifications et critères d'acceptation.
10. Les livrables, rapports et preuves attendus.
11. Les conditions de reprise, d'erreur et d'arrêt.

La profondeur de l'instruction est proportionnée à la complexité réelle du travail.

Aucun plafond fonctionnel arbitraire ni troncature silencieuse ne doit dégrader son intégrité. Les limites techniques réelles doivent être gérées et rendues explicites.

Les engagements et volets synthétiques doivent rester cohérents avec l'instruction intégrale.

#### 4.5.2. Intégrité et préparation de la transmission

Studio conserve le contenu exact de la version inspectable et autorisée. La chaîne inspection → HumanDecision → transmission doit conserver la même référence contractuelle ; aucune régénération, reformulation cognitive, troncature silencieuse ou création d'un second contrat au dispatch. La transmission intégrale (§5.2) est préparée par assemblage déterministe à partir de la version persistée. Les métadonnées propres à la tentative peuvent être ajoutées autour du contrat, sans modifier son contenu ni étendre l'autorité. Une contradiction ou une précondition devenue invalide bloque l'envoi jusqu'à requalification.

Les mécanismes existants d'empreinte SHA-256 du contrat et de l'instruction constituent le point de départ ; la correspondance avec le contenu effectivement envoyé doit être vérifiable. Une empreinte locale ne prouve ni réception fournisseur ni conformité de réalisation. Le format textuel structuré (Markdown par exemple), sa sérialisation canonique, les limites SDK et les modalités précises de preuve de transmission restent des choix techniques à instruire. Le lot 1 fixe le contrat et son intégrité ; le lot 2 réalise et qualifie le raccordement SDK complet.

### 4.6. Cycle de vie du contrat

Les mécanismes existants `contractKey`, `version`, `supersedesContractId`, `fingerprint`, `cognitiveWorkId` et `cognitiveRevision` doivent être examinés et exploités.

Comportement fonctionnel attendu :

| Événement | Conséquence attendue |
|---|---|
| Discussion exploratoire | Aucun contrat créé sans intention de préparation applicable |
| Première préparation autorisée | Création du contrat initial en DRAFT |
| Précision de la demande existante | Poursuite de la préparation du même contrat |
| Modification du contenu canonique publié/inspectable avant réalisation | Nouvelle version identifiable et filiée du même contrat |
| Absence de modification matérielle | Aucun doublon de contenu |
| Qualification de suffisance | Passage de l'état du contrat vers READY si conditions satisfaites |
| Inspection | Lecture sans mutation du contrat |
| Refus du Pilote | Aucun dispatch |
| Autorisation | Décision liée à la version et à la portée inspectées |
| Nouvelle modification après autorisation | Réévaluation de l'applicabilité ; nouveau mandat si nécessaire |
| Exécution | Tentative liée à la version autorisée |
| Fin de tentative | Conservation de la tentative et du contrat d'origine |
| Correction après clôture du cycle contractuel | Nouveau contrat correctif dans la même intervention, contextualisé et filié aux résultats antérieurs, sans relance automatique |

Les modalités précises de conservation des brouillons intermédiaires devront préserver la traçabilité sans créer artificiellement une nouvelle version pour chaque génération cognitive.

Le versioning du contrat, son état de préparation, l'état de la décision humaine et l'état d'exécution sont des dimensions distinctes.

Un contrat historique ne doit pas être écrasé par une nouvelle version.

**Frontière validée entre version et contrat :** l'enrichissement d'un contrat en préparation conserve son identité ; une modification du contenu canonique inspectable produit une nouvelle version. Une révision cognitive sans changement de contenu, une inspection ou un passage DRAFT → READY à contenu identique ne créent pas de version supplémentaire. Une version soumise à autorisation reste immuable ; un changement matériel nécessite une nouvelle qualification et une autorité applicable.

Après clôture du cycle de réalisation gouvernée, le contrat reste historique, quel que soit le résultat de Cursor. Le cycle est correctement terminé lorsque la réalisation et sa restitution (dossier, qualification, avis Nora) ont été traitées selon les exigences applicables ; une restitution incomplète doit rester explicite, sans faux succès. Une nouvelle mission corrective, même si elle poursuit exactement le même objectif métier, prend la forme d'un nouveau contrat dans la même intervention. Elle se fonde sur les écarts, preuves et acquis vérifiés, sans rejouer inutilement les travaux conformes. Un nouvel objectif métier indépendant ouvre une nouvelle intervention.

**Réserve à instruire :** reprise et réconciliation d'une tentative existante ne signifient pas nouvelle exécution. La possibilité d'une nouvelle tentative à contenu identique avant clôture doit être réconciliée avec la règle du §21.2 de `conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md` (nouveau contrat et nouvel Exécuter pour une nouvelle tentative). Aucun changement de cette règle ni retry automatique n'est décidé ici. Préserver l'autorité D6 et la réconciliation D7, notamment en cas d'ACK perdu.

### 4.7. Inspection et UX

La visionneuse doit permettre au Pilote de comprendre :

- Ce que Cursor va réellement faire.
- Ce qui est explicitement exclu.
- Le résultat attendu.
- Les conditions d'autorité.
- Les sources et vérifications.
- L'instruction exacte de réalisation.

L'interface doit donner accès à la version courante, aux versions antérieures et aux évolutions significatives.

L'amélioration visuelle est intégrée à la correction fonctionnelle. Morris autorise la reprise directe de la page 12 Figma, puis valide l'étape 4 après restitution des modifications et demande sa consolidation Git (29/11/2026). Cette validation porte sur la cible de conception, non sur la conformité runtime ni sur un audit exhaustif du prototype.

**Principes UX validés :**

- Conserver la visionneuse partagée, l'ouverture 50/50 depuis Travail, les quatre engagements, les six volets dépliables, l'instruction intégrale et la confirmation explicite Oui/Non. Pas de nouvelle surface d'administration.
- Exécution présente une arborescence à profondeur fixe intervention → contrat → version. Compteurs et états correspondent aux objets affichés ; tentatives et bilans réellement disponibles sont accessibles par leur référence exacte, jamais fabriqués pour les versions non exécutées.
- Le sélecteur de versions distingue courante DRAFT, courante READY, historique en lecture seule et version effectivement exécutée. Une inspection ou une autorisation ne change pas silencieusement de version. Les blocages de qualification sont séparés du contenu contractuel, expliqués au Pilote et permettent une reprise avec Nora.
- Travail → Exécution conserve projet, intervention, contrat et version exacts ; Exécution → Résultats conserve la tentative ; Résultats → Travail transmet le dossier et sa version, le contrat d'origine et l'intervention, sans nouveau run ni autorisation implicite. Les résultats restent attachés à la version exécutée, même si d'autres contrats suivent.
- La présentation du contrat dans toutes les surfaces rappelle que les quatre engagements, les six volets et l'instruction sont intégralement destinés à Cursor. La confirmation porte sur cette version du contrat, pas sur la seule instruction.

**Référence visuelle :** [page 12 — ML5 Exécution & Résultats](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1209-2). 13 frames existantes actualisées sur 14, identifiants conservés, deux états complémentaires ajoutés sur la même page ; 12.10 (sas Nora) et autres pages non modifiés. Données Horizon illustratives, aucun effet réel.

| Frames | Cible visuelle |
|---|---|
| [12.01](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1210-233), [12.02](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1211-117), [12.03](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1211-676) | Préparation contextualisée, inspection V2, confirmation du contrat intégral |
| [12.04](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1211-277), [12.05](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1211-424), [12.14](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1250-815) | Arborescence, inspection du contrat et instruction exacte |
| [12.06](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1212-383), [12.07](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1212-510) | Suivi et réconciliation avec références de tentative |
| [12.08](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1212-637), [12.11](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1239-613), [12.12](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1239-680), [12.13](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1245-757) | Liste des seuls dossiers disponibles, regroupés par intervention, quatre onglets préservés |
| [12.09](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1212-774) | Reprise Nora avec contexte exact |
| [12.15](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1517-1173), [12.16](https://www.figma.com/design/itgvCulInEnFY6DvgIegvP?node-id=1517-1255) | Historique V1 non exécutée, brouillon V1 bloqué (état antérieur illustratif) ; aucun bouton Exécuter |

**Réserves et frontières :** captures Figma contrôlées et principaux liens de versions raccordés, sans audit exhaustif des interactions. Le sélecteur complet, les volets dépliables et la navigation exacte restent à implémenter et tester. Les illustrations de suivi LIVE, de restitution et de retour Nora fixent les interfaces des lots 2 à 4, sans transférer toute leur construction au lot 1. Le contrat visuel propriétaire, l'index géométrique applicable et les sources fonctionnelles/architecturales devront être synchronisés dans le lot de construction sous mandat adapté ; aucune modification de ces fichiers ici.

### 4.8. Travaux techniques à instruire

Points d'entrée déjà identifiés :

- `nora-contract-bridge.ts` : génération temporelle de nouvelles clés de contrat.
- `service.ts` : absence de transmission de la clé contractuelle existante sur le chemin inspecté.
- `nora-contract-prepare.ts` : persistance du contrat préparé.
- `technical-contract.ts` : gestion des versions, empreintes et états.
- `mandate-applicability.ts` : validité de la filiation cognitive et des sources.
- `schema.ts` : structures de persistance existantes.
- Visionneuse et projections de contrat.

La correction doit porter sur l'identité, le contenu canonique, la filiation, l'idempotence et la cohérence de l'ensemble.

### 4.9. Critères de sortie

- Un besoin réel est investigué sur plusieurs sources et échanges.
- Nora prépare un contrat dont l'instruction répond à la mission technique réelle.
- Les champs applicatifs sont issus des propriétaires appropriés.
- Les modifications successives de préparation conservent l'identité contractuelle ; une correction après clôture ouvre un nouveau contrat dans la même intervention.
- Le rattachement connu reste stable, les nouvelles finalités sont distinctes et un rattachement ambigu n'est pas inventé.
- Les versions non exécutées ne produisent pas de bilan fictif ; les résultats restent reliés à la tentative et à la version exécutée.
- La version inspectée est celle qui pourra être autorisée.
- Une discussion sans demande de préparation ne crée pas de contrat parasite.
- Les versions antérieures restent consultables en lecture seule ; les états courants DRAFT et READY et leurs diagnostics sont distincts.
- La navigation Travail ↔ Exécution conserve la référence exacte du contrat et de sa version ; les projections de rattachement ne créent pas de bilans fictifs. Les références vers résultats et reprise Nora sont préservées pour les lots suivants.
- Les comportements UX du lot 1 sont vérifiés en navigateur sur les frames applicables de la page 12, dont 12.15 et 12.16, avec captures runtime et non-régression.
- Une information déterminante absente empêche un READY injustifié.
- Les contrôles d'autorité existants ne régressent pas.

Référentiel : CA-01, CA-04, CA-09, CA-10, T-01 à T-03 et exigences associées du registre ML5.

---

## 5. Lot 2 — Exécution et supervision

### 5.1. Résultat utilisateur

Le Pilote peut lancer la réalisation correspondant au contrat inspecté et suivre son déroulement sans perte d'identité, duplication d'exécution ni dépendance à la présence du navigateur.

### 5.2. Transmission contractuelle

Principe fonctionnel explicitement validé par Morris le 29 novembre (étape 2 du lot 1) :

**Cursor doit recevoir l'ensemble du contrat de réalisation ; l'instruction technique définit son périmètre opérationnel, sous les contraintes et autorisations contractuelles applicables.**

Le contrat transmis doit rester cohérent avec celui inspecté et autorisé.

L'enveloppe de transmission doit permettre de retrouver :

- L'identité du projet, du contrat et de sa version.
- L'intervention associée, le titre et les quatre engagements (ce qui sera fait, ce qui ne sera pas fait, résultat attendu, contrôle du Pilote).
- Les six volets contractuels intégraux (mission et résultats ; périmètre et effets ; exécuteur, capacités et autorité ; limites, STOP et réversibilité ; vérifications, preuves et sources ; identité, version et intégrité).
- Le résultat attendu.
- Le périmètre et les exclusions.
- Les conditions et restrictions applicables.
- Les références et critères de vérification.
- L'instruction technique exacte.
- Les informations de corrélation de la tentative et de restitution.

La transmission porte sur le contrat complet, pas uniquement l'instruction ni une sélection des volets. Les engagements orientés métier sont également utiles à Cursor. Les secrets et informations internes étrangères au contrat et inutiles à la réalisation ne sont pas transmis. Les données contractuelles sensibles doivent être qualifiées avant autorisation, sans omission silencieuse du contenu autorisé.

Les métadonnées et les autres sections du contrat apportent le contexte et les garde-fous ; elles ne constituent pas des instructions opérationnelles concurrentes.

En cas de contradiction entre l'instruction et les conditions du contrat, la transmission est bloquée jusqu'à requalification.

### 5.3. Écart actuel identifié

Dans le candidat produit inspecté, `dispatchCursorExecution` transmet notamment `contract.instructionText` à `dispatchCursorRun`.

L'adaptateur SDK appelle ensuite `agent.send(input.instructionText, ...)`.

Le contrat canonique complet n'est donc pas transmis comme tel par ce chemin observé.

La convergence doit instruire un format de transmission complet, fiable, compatible avec le SDK et vérifiable, sans constituer un second contrat divergent. Le principe d'assemblage déterministe du contrat autorisé, sans régénération cognitive au moment du lancement, est validé en contenu (§4.5.2) ; le format concret et le raccordement SDK restent à qualifier.

L'intégrité du contrat, celle de l'instruction et celle du contenu effectivement transmis doivent pouvoir être confrontées.

### 5.4. Répartition des responsabilités

| Acteur | Responsabilité |
|---|---|
| Nora | Prépare et explique la mission ; aucune exécution technique autonome |
| Studio | Vérifie l'autorité, prépare la tentative, transmet le contrat, conserve et réconcilie les observations |
| Cursor | Exécute les travaux autorisés, gère ses actions techniques et produit ses retours |
| Pilote | Autorise la réalisation, demande éventuellement STOP et arbitre les changements de portée |

Une même tentative doit conserver son identité pendant les différentes phases d'exécution.

Un nouvel envoi ne peut pas être déduit d'un rafraîchissement, d'une reconnexion ou d'un changement d'état.

### 5.5. Supervision LIVE

Studio récupère les informations réellement disponibles auprès du SDK Cursor.

Il les rattache à la tentative concernée et les restitue de manière intelligible au Pilote.

Informations à exploiter selon leur disponibilité effective :

| Information | Source propriétaire |
|---|---|
| Lancement demandé | Studio / D7 |
| Mandat et autorisation | D6 |
| Prise en charge confirmée | Observation SDK |
| Agent et run | SDK Cursor |
| Activité récente | Événements ou états Cursor observés |
| Erreur ou attente | Observation SDK et Studio |
| STOP demandé | Acte du Pilote et traitement Studio |
| Arrêt confirmé | Observation terminale Cursor |
| Publication Git | Observation distante D9 |
| Rapport disponible | Réception et contrôle de collecte |

La projection utilisateur privilégie la mission métier, l'état courant, la dernière activité pertinente et les éventuels blocages.

Elle ne doit pas inventer des étapes, pourcentages ou informations que Cursor ne fournit pas.

L'analyse cognitive globale de Nora intervient après la fin ou l'interruption de la tentative, et non à chaque événement LIVE.

### 5.6. Résilience et continuité technique

Qualifier les mécanismes existants de claim, lease, fencing, corrélation et supervision.

Préserver les distinctions :

- Préparation et autorisation.
- Envoi demandé et prise en charge confirmée.
- Activité observée et travail réellement vérifié.
- État inconnu et échec établi.
- STOP demandé et arrêt confirmé.
- Arrêt et rollback.

Une perte d'ACK ne justifie jamais une relance aveugle.

Une tentative déjà terminée ne doit pas être réexécutée par un simple changement de vue.

### 5.7. Git et capacités externes

L'option A validée le 23 novembre demeure la référence :

- Cursor réalise les opérations Git couvertes par son mandat.
- Studio contrôle l'autorité et vérifie indépendamment les faits Git accessibles.
- Aucun publisher de code concurrent n'est créé dans Studio.

Les missions sans Git ne doivent pas être forcées dans un parcours de publication.

Le mandat Git doit être effectivement renseigné et opposable lorsque nécessaire. L'initialisation actuelle de `gitScope` à `null` dans le bridge doit être instruite dans ce contexte.

Les droits techniques, le confinement du workspace et les MCP nécessaires doivent être vérifiés avant les effets concernés.

La réserve AtelierFlux relative aux effets Git non conformes au mandat doit être examinée pour déterminer son impact sur cette capacité. Elle ne permet pas de présumer une cause commune entre publication documentaire Studio et réalisation Cursor.

### 5.8. Critères de sortie

- Transmission exacte du contrat et de l'instruction autorisés.
- Réalisation effective de la mission attendue.
- Tentative unique pour un même acte de lancement.
- Absence d'effet après refus ou mandat obsolète.
- Supervision intelligible et cohérente entre les surfaces.
- Reconnexion et réconciliation sans relance injustifiée.
- STOP qualifié selon les faits observés.
- Git et MCP exercés uniquement selon le périmètre applicable.
- Préparation, exécution et résultat clairement séparés.

Référentiel : CA-04 à CA-06, CA-09, CA-10, T-02 à T-06, T-08 et exigences associées.

---

## 6. Lot 3 — Résultats, preuves et qualification

### 6.1. Résultat utilisateur

À la fin d'une réalisation, le Pilote dispose d'un dossier exploitable lui permettant de comprendre ce qui a été fait, ce qui a été livré, ce qui a été vérifié et ce qui reste incertain ou non conforme.

### 6.2. Alimentation du dossier

| Information | Producteur ou propriétaire |
|---|---|
| Rapport de réalisation | Cursor |
| Fichiers et livrables déclarés | Cursor |
| Tests annoncés et sorties disponibles | Cursor |
| Rapport effectivement collecté | Studio |
| Inventaire des pièces accessibles | Studio / D7-D8 |
| Références Git distantes | D9 |
| Critères initiaux | Contrat canonique autorisé |
| Confrontation critères/preuves | D8 |
| Verdict et limites de qualification | D8 |

Le rapport Cursor constitue une source de travail et non une certification autonome.

Les pièces doivent être rattachées à la tentative et au contrat correspondants.

Le dossier doit rester consultable même si la réalisation est incomplète, arrêtée ou échouée.

### 6.3. Collecte et intégrité

Réutiliser les mécanismes existants de collecte de rapports, lecture confinée, manifestes, empreintes et journal de provenance.

Qualifier :

- La complétude effective des pièces.
- Leur accessibilité réelle.
- Leur rattachement exact à la tentative.
- La stabilité du contenu observé.
- Les risques de remplacement ou d'altération.
- La reprise après interruption de collecte.

Une pièce absente ou inaccessible doit rester identifiée comme telle.

Un fichier déclaré par Cursor n'est pas considéré comme observé sans lecture ou vérification appropriée.

### 6.4. Qualification D8/D9

La qualification confronte le résultat réellement observable aux critères du contrat autorisé.

Elle distingue :

1. Ce qui était attendu.
2. Ce que Cursor déclare avoir réalisé.
3. Ce que Studio a observé.
4. Ce que les preuves permettent effectivement de conclure.
5. Les écarts, contradictions et limites.

La présence d'un rapport, d'un fichier ou d'une sortie de test ne constitue pas automatiquement une preuve de conformité.

Les contrôles indépendants nécessitant l'exécution de code produit par Cursor restent soumis aux garanties de confinement et aux gates de sécurité applicables.

Le défaut d'outillage de vérification indépendante doit conduire à un verdict limité, et non à un faux succès.

La requalification sur pièces complémentaires doit conserver l'historique et ne déclencher aucune nouvelle exécution Cursor.

### 6.5. Restitution UX

Conserver et approfondir les quatre onglets existants :

| Onglet | Finalité |
|---|---|
| Synthèse | Résultat métier, bilan de réalisation, qualification et limites |
| Livrables et tests | Productions accessibles, tests et force probatoire |
| Git et pièces | Références, commits, rapports et preuves consultables |
| Écarts | Attentes non satisfaites, contradictions et manques |

Les bilans disponibles doivent correspondre à de véritables dossiers de résultat et non à la totalité des tentatives préparées.

Les compteurs, listes, statuts et liens sont dérivés des objets propriétaires.

### 6.6. Critères de sortie

- Collecte automatique à partir de la tentative terminale.
- Rapport et pièces rattachés au bon contrat.
- Inventaire exploitable et éléments consultables.
- Critères métier confrontés aux observations.
- Distinction claire entre déclaration, observation et preuve.
- Écarts significatifs identifiés.
- Verdict positif ou négatif étayé selon les éléments disponibles.
- Mission locale sans Git correctement traitée.
- Requalification sans perte d'historique ni redispatch.
- Absence de faux PASS en cas de preuve insuffisante.

Référentiel : CA-07, CA-09, CA-10, T-07, T-08 et exigences associées.

---

## 7. Lot 4 — Retour Nora et continuité projet

### 7.1. Résultat utilisateur

Nora retrouve les résultats de la réalisation, les comprend et accompagne le Pilote dans la définition de la suite, sans lui demander de recopier manuellement les informations déjà détenues par Studio.

### 7.2. Déclenchement de l'analyse finale

À la fin du processus de collecte et de qualification, Nora reçoit un contexte lui permettant de conduire son analyse.

Studio fournit les identités, références, états, verdicts et accès aux pièces réellement disponibles.

Nora mobilise ses capacités cognitives pour consulter et confronter :

- Le contrat et l'instruction autorisés.
- Le rapport Cursor.
- Les livrables et preuves accessibles.
- Les critères initiaux.
- Le dossier de qualification D8.
- Les faits Git D9, si applicables.
- Le contexte projet et les décisions pertinentes.

Une référence ou un résumé ne remplace pas la consultation effective d'une pièce déterminante.

### 7.3. Analyse cognitive attendue

L'analyse doit répondre notamment aux questions suivantes :

- Le résultat métier attendu a-t-il été atteint ?
- Les travaux déclarés sont-ils cohérents avec le contrat ?
- Quelles preuves soutiennent les conclusions ?
- Quels écarts restent à traiter ?
- Quels acquis sont utilisables pour la suite ?
- Existe-t-il un impact sur le projet, les documents ou la trajectoire ?
- Quelle suite Nora recommande-t-elle au Pilote ?

L'avis reste consultatif.

Une synthèse déterministe de Studio doit être distinguée d'une analyse cognitive effectivement produite par Nora.

Le mécanisme existant de restitution autonome doit être consolidé afin d'obtenir un avis rattaché à la version exacte du dossier et une gestion explicite des reprises ou indisponibilités.

### 7.4. Retour dans Travail avec Nora

Le Pilote doit pouvoir revenir dans la conversation depuis le résultat de réalisation.

Le contexte de reprise doit identifier précisément le contrat, la tentative, le dossier et leurs versions applicables.

Nora doit pouvoir poursuivre la discussion sans ambiguïté sur le résultat concerné.

La navigation vers Travail ne constitue ni une nouvelle demande d'exécution ni une autorisation.

### 7.5. Capitalisation et continuité projet

Les résultats significatifs peuvent alimenter, selon leurs propriétaires et les règles existantes :

- Les acquis du projet.
- Les sujets du Journal.
- Les documents et leurs évolutions.
- Les points ouverts.
- Les décisions humaines.
- Les recommandations de trajectoire.
- Les futures préparations de réalisation.

La capitalisation ne doit pas transformer automatiquement une déclaration Cursor en acquis vérifié.

Une correction ou une nouvelle réalisation reste contextualisée par les précédents contrats et résultats. Après clôture du contrat initial, la correction devient un nouveau contrat rattaché à la même intervention, avec un périmètre propre fondé sur les preuves, écarts et acquis vérifiés (§4.6). La clôture de l'intervention reste un arbitrage du Pilote.

La préparation éventuelle d'un brouillon correctif dans un mandat existant conserve les règles déjà définies. Aucun nouveau dispatch n'est déclenché sans autorité applicable.

### 7.6. Critères de sortie

- Avis cognitif Nora effectivement produit et identifiable.
- Consultation réelle des pièces déterminantes.
- Analyse pertinente sur un résultat complet et sur un résultat incomplet.
- Retour depuis le bilan vers la conversation contextualisée.
- Aucun copier-coller manuel nécessaire pour retrouver le rapport disponible.
- Capitalisation fidèle, sans faux acquis.
- Proposition de suite cohérente avec la trajectoire.
- Préparation corrective filiée si nécessaire.
- Aucun effet technique ou décision humaine automatique injustifiés.

Référentiel : CA-08, CA-09, CA-10, T-09, T-10 et exigences associées.

---

## 8. Synthèse du workflow cible

| Étape | Nora | Studio | Cursor | Pilote |
|---|---|---|---|---|
| Qualification du besoin | Analyse et challenge | Fournit le contexte | — | Exprime et précise |
| Investigation | Consulte et confronte | Donne accès aux sources | — | Arbitre si nécessaire |
| Préparation | Produit le contenu métier et technique | Alimente, rattache à l'intervention et conserve le contrat | — | Demande la préparation |
| Révision | Enrichit le contenu | Gère identité et versions | — | Précise le besoin |
| Qualification READY | Évalue la suffisance cognitive | Contrôle les préconditions | — | Inspecte |
| Autorisation | Explique le mandat | Enregistre HumanDecision | — | Autorise ou refuse |
| Dispatch | — | Transmet le contrat exact | Prend en charge | — |
| Réalisation | — | Supervise et conserve les observations | Exécute | Peut demander STOP |
| Restitution | — | Collecte les éléments | Produit le rapport | Consulte |
| Qualification | Peut contribuer selon les capacités prévues | D8/D9 confrontent preuves et critères | Fournit les éléments disponibles | Consulte |
| Analyse finale | Interprète et recommande | Donne accès au dossier exact | — | Arbitre |
| Continuité | Capitalise et prépare la suite | Maintient les objets propriétaires et la filiation des contrats dans l'intervention | — | Décide de la suite ou de la clôture |

Cette chaîne ne doit pas imposer un nombre fixe de tours cognitifs, de requêtes fournisseur ou de cycles techniques.

---

## 9. Stratégie de construction et lotissement

### 9.1. Principe

Les quatre axes constituent un macro-lot produit unique, réalisé au moyen de quatre lots de développement spécialisés et séquentiels.

Chaque lot possède un résultat utilisateur propre, des frontières explicites et un point de revue.

Cursor ne doit pas traiter simultanément l'ensemble des axes dans un contrat d'exécution unique.

Chaque lot intègre les travaux fonctionnels, UX, architecturaux, techniques, documentaires et de qualification nécessaires à son résultat.

### 9.2. Séquencement

| Lot | Dépendance | Résultat de sortie |
|---|---|---|
| 1 — Contrat et continuité | Socle cognitif et sources existantes | Contrat fiable, versionné et inspectable |
| 2 — Exécution et supervision | Lot 1 qualifié | Réalisation effective sous mandat |
| 3 — Résultats et preuves | Lot 2 qualifié | Dossier de résultat exploitable |
| 4 — Retour Nora et continuité | Lot 3 qualifié | Analyse et poursuite contextualisées |
| Qualification intégrée | Quatre lots raccordés | Parcours métier end-to-end |

La fin d'un lot déclenche une revue de ses résultats et de ses impacts avant qualification du lot suivant.

Elle n'entraîne pas automatiquement une publication, une promotion ou un nouveau mandat.

Le nombre exact de cycles Cursor à l'intérieur d'un lot dépend de la capacité, du risque et des résultats de la revue. Aucun découpage artificiel n'est imposé.

### 9.3. Contrat de construction Cursor

Avant chaque réalisation technique :

- Vérifier le repo, les refs, la branche, le HEAD, la base et l'état local.
- Relire les sources applicables et le contrat du lot précédent.
- Qualifier les responsabilités et le blast radius.
- Identifier les composants existants à préserver.
- Définir les fichiers, opérations, restrictions et critères d'acceptation.
- Qualifier le cycle et le profil SFIA v2.6.
- Préparer le prompt à partir du template officiel Git.
- Définir les preuves et le Review Handoff attendus.

Ce document n'est pas un prompt Cursor et ne remplace pas le processus externe SFIA v2.6.

---

## 10. Stratégie UX

Les travaux UX sont associés aux responsabilités de chaque lot.

| Surface | Travaux principaux |
|---|---|
| Travail | Préparation cognitive et accès au contrat |
| Visionneuse contrat | Inspection, contenu intégral, identité et versions |
| Exécution | Intervention, contrat, tentative, état LIVE et contrôle |
| Résultats & preuves | Livrables, qualification et écarts |
| Retour Nora | Contexte du résultat et continuité de discussion |
| Projet / Journal / Trajectoire | Projections et capitalisation cohérentes |

Les écrans ne doivent pas compenser artificiellement une incohérence du modèle métier.

Les changements structurants de présentation sont instruits à partir des maquettes Figma existantes avant implémentation. La page 12 actualisée et validée comme cible de conception est référencée au §4.7 ; les preuves BROWSER et l'audit des interactions restent distincts de cette validation.

Les captures runtime sont nécessaires à une qualification UX forte.

---

## 11. Réserves, dépendances et frontières

| Sujet | Traitement dans la trajectoire |
|---|---|
| Allocation cognitive Luna/Terra/Sol | Réserve transverse à approfondir ; contrôler l'impact sur la qualité et l'efficience des contrats et analyses |
| Activité cognitive | Améliorer l'intelligibilité pour les travaux concernés ; ne pas créer d'activité fictive |
| Continuité des travaux cognitifs | Dépendance directe des lots 1 et 4 |
| Journal et projections | Non-régression et raccordements utiles à la réalisation |
| Autorité Git AtelierFlux | Diagnostic et qualification avant réutilisation d'un chemin mutatif concerné |
| Confinement Cursor | Précondition des effets techniques concernés |
| Vérification indépendante D8 | Ne pas activer sans garanties suffisantes |
| WEB LIVE | Réserve conservée ; aucune activation implicite |
| Dictée et administration | Hors périmètre immédiat de Livraison 2 |
| F2 et qualification UX globale | Exigences conservées selon les gates existants |

Les réserves précédentes ne sont pas automatiquement clôturées par la progression de Livraison 2.

Un défaut transverse empêchant la sécurité, l'intégrité, l'autorité ou la continuité d'un lot doit être traité dans son périmètre avant l'effet concerné.

Les autres réserves conservent leur trajectoire, leur statut et leurs critères de sortie.

---

## 12. Qualification intégrée de Livraison 2

Le scénario directeur doit être un véritable travail métier réalisé avec Nora et Cursor.

Il doit permettre de vérifier :

1. La qualification naturelle d'une demande.
2. La consultation des sources nécessaires.
3. La préparation et l'enrichissement d'un contrat unique.
4. La conservation des versions pertinentes.
5. L'inspection et l'autorisation de la version exacte.
6. La transmission du contrat complet et de l'instruction.
7. La réalisation effective du travail par Cursor.
8. Le suivi LIVE et la continuité de la tentative.
9. La réception des livrables et du rapport.
10. La qualification des résultats et preuves.
11. L'analyse cognitive finale de Nora.
12. La poursuite du travail dans le contexte projet.

Pilotage 360 constitue une source utile pour construire un rejeu discriminant. Le projet historique, ses contrats, tentatives et anomalies doivent être préservés.

Les preuves déterministes, intégration PostgreSQL, API, BROWSER, LIVE et REAL restent distinctes.

Les 99 exigences et les scénarios CA/T/Q/PF existants constituent le référentiel de couverture à réconcilier.

Les scénarios négatifs applicables incluent notamment :

- Discussion sans création de contrat.
- Modification et version obsolète.
- Refus humain.
- Double clic et perte d'ACK.
- Fermeture du navigateur et redémarrage.
- STOP après effets partiels.
- Source indisponible.
- Rapport incomplet ou contradictoire.
- Preuve insuffisante.
- Effet Git hors mandat.
- Requalification sans nouvelle exécution.
- Isolation entre projets et Pilotes.

Une chaîne technique aboutie ne constitue pas à elle seule une réussite métier.

---

## 13. Sources propriétaires

Les références suivantes demeurent applicables selon leur statut et leur version :

- `governance/SEF.md`
- `governance/roadmap.md`
- `governance/product-naming-conventions.md`
- `cadrage/vision-cible/README.md`
- `conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md`
- `architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md`
- `architecture-technique/conducteur-cognitif-et-production-nora.md`
- `construction/contrat-acceptation-cognition-et-realisation-gouvernee.md`
- `construction/ml5-registre-couverture-et-revue-developpement.md`
- `construction/ml5-revue-approfondie-conformite-post-c14.md`
- `construction/ml5-as-built-cursor-realization.md`
- `construction/recette-utilisateur-ml5-pilotage-360-20261124.md`
- `construction/recette-metier-ml5-integree-atelierflux-20261128.md`, notamment §13
- `construction/allocation-cognitive-adaptative-et-finops.md`

Décision du 23 novembre 2026 relative à Git direct Cursor et à la session DEV : référence candidate `b411e3276e987e93627348de266e0b383419eab9`.

Les analyses statiques reposent sur le candidat produit `61976b98be2dfdfb92e9639e2fb10c51caa3276f`.

Les constats de recette historiques conservent leur provenance et leurs limites.

## 14. Statut de sortie du cadrage

Orientations exprimées par Morris :

- Reprendre la réalisation gouvernée et les résultats.
- Construire sur les acquis existants.
- Assurer la continuité fonctionnelle de bout en bout.
- Répartir explicitement les responsabilités d'alimentation et de cycle de vie.
- Transmettre à Cursor le contrat complet, avec l'instruction comme périmètre opérationnel.
- Spécialiser les travaux de réalisation confiés à Cursor.

Le présent lotissement et les modalités détaillées constituent la proposition de convergence. Les étapes 1 à 4 du lot 1 sont validées en contenu par Morris le 29 novembre 2026 et consolidées en v0.2, v0.3 puis v0.4 (§4.1.1 et §4.7) ; l'étape 5, la représentation physique, les mécanismes détaillés de reprise et les preuves restent à instruire. Cette validation fonctionnelle ne vaut ni validation technique globale ni modification des sources propriétaires hors mandat.

Les éventuels changements structurants de modèle de données, d'autorité, de persistance ou d'architecture restent soumis à arbitrage.

Aucun GO technique, nouveau dispatch, PR, merge, changement de doctrine, passage R6, release, STABLE ou ADOPTED n'est prononcé.

**État : R5 IN PROGRESS — ML5 OPEN — LIVRAISON 2 CONVERGENCE CANDIDATE — NOT ADOPTED.**
