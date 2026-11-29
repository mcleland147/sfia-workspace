# Review Pack FULL — Cycle 2, régularisation finale

Date et heure : 29 novembre 2026, 19:05 Europe/Paris.

Profil : Critical. Type 8 Delivery. Typologie RUN. Régularisation corrective bornée.

Entrée : `3a017c870a8ff3d8d6f774c9856cd03ac09c6214`, handoff `b7c5a215f9e4e2df79628d300f04c1f06a5e1fe2`.

Sortie : `0c3f144dee3bfb91bd556aee34275f2743e5c10f`. Arbre `533fce3bbb95b6ed4ba53dd1b9d4c43ad0877c23`. Parent `3a017c870a8ff3d8d6f774c9856cd03ac09c6214`. Branche `sfia/next-ml5-integrated-delivery-20261123`. Fast-forward. Aucune PR. CI NOT RUN — BY MANDATE.

Version `0.0.0-dev`. Schéma `031_realization_continuity_operations`. Aucune migration. NO RELEASE. NOT ADOPTED.

## Git Truth

Dépôt `mcleland147/sfia-workspace`. Worktree `/Users/morris/Projects/sfia-wt-next-ml5-20261123`. Base `997897fd7cf914771e7d08e8030dc7123fab7d25`. Avant correction, HEAD local et distant étaient `3a017c87`, sans commit non publié. Les seuls fichiers non suivis étaient les dossiers de revue. La branche documentaire n'a pas été mergée.

## Ecarts

A. La confirmation `unchanged_applicable` ne désignait ni le contrat, ni la version, ni l'empreinte. Le pont la recopiait depuis l'état précédent. Une révision plus récente pouvait donc être acceptée sur une confirmation ancienne.

B. Après le claim, `mandateCitesCurrentQualification` recevait encore `readiness` chargé avant la réservation.

C. `new_mission` posait `interventionId` à null, puis l'appel final utilisait `null ?? resolved.interventionId` et reprenait l'intervention existante. Le parcours LIVE n'avait pas isolé ce cas : la mission indépendante a été créée alors que plusieurs contrats existaient déjà.

## Corrections

La confirmation persistée porte le projet, le Pilote, le contrat, la version, l'empreinte, le travail, les sources et restrictions déterminantes, et la révision du checkpoint qui l'écrit. Studio résout ces identités. Une confirmation sans cible unique devient insuffisante. Une révision ultérieure ne la recopie pas comme preuve : la révision de confirmation doit être la révision courante. Une consultation qui confirme le contenu n'écrit pas de contrat.

READY relit cette preuve. Sous le verrou d'écriture, la révision cognitive est relue. Si elle a avancé, l'écriture READY est refusée.

Après le claim, le contrat et les conditions d'effet sont relus. L'ancien snapshot n'est plus utilisé. Un refus à cet instant est enregistré FAILED avec `MANDATE_OBSOLETE_AFTER_CLAIM`, sans `sendRequestedAt` et sans appel fournisseur. Cette tentative ne compte pas comme une exécution. Une nouvelle autorisation, sur la qualification courante, peut poursuivre. L'acte refusé reste en FAILED.

`new_mission` transmet null jusqu'à la création. L'intervention existante n'est pas réintroduite.

## Preuves déterministes du candidat 0c3f144d

PostgreSQL `sfia_next_e2e`, adaptateur SCRIPTED.

- Une préparation qui ne contient que le contrat A : `new_mission` crée une intervention différente et un autre contrat. A ne change pas.
- `same_intervention` garde l'intervention de A et crée un contrat distinct. Le rejeu du même tour rend le même contrat. La révision de A ne modifie ni B ni C. Une opération ambiguë n'écrit rien. Une clé d'un autre Pilote n'est pas révisée.
- Le drapeau hérité `unchanged_applicable` ne rend pas READY. Une confirmation qui désigne un autre contrat non plus.
- Une confirmation du contrat exact, produite par le pont, permet READY sans nouvelle version et sans réécrire la révision d'origine.
- Une révision cognitive concurrente, avancée avant le verrou, empêche l'écriture READY. Le contrat reste DRAFT.
- Une qualification remplacée avant le claim laisse la tentative AUTHORIZED. Aucun run SCRIPTED.
- Une qualification remplacée après le claim passe la tentative en FAILED, sans `sendRequestedAt` et sans run SCRIPTED. Une nouvelle préparation et une nouvelle autorisation produisent un seul run. La tentative refusée reste FAILED.

Suites : autorité 4 PASS, readiness et bridge 14 PASS, continuité 5 PASS, correctif 16 PASS, dispatch 9 PASS, projection 4 PASS. `tsc` : 16 diagnostics historiques, aucun dans les fichiers du cycle. Build Next : PASS, identifiant disque `QOJK5GlojAQUVYiqcz4Le`. Lint : exécuté pendant le build, avertissements préexistants seulement.

Les 92 autres tests Git restent non rejoués.

## Niveaux de preuve

La campagne Nora reste celle du candidat `3a017c87`. Elle n'est pas rejouée et n'est pas attribuée à `0c3f144d`. Les textes ci-dessous sont une relecture des lignes persistées et du fichier `.tmp-sfia-review/cycle2-consolidation-live.json`. La projection est recalculée après correction par `projectIntegralContract` sur le corps persisté, avec le statut READY persisté. Ce n'est pas une projection observée pendant la campagne.

## Sources fictives

### Besoin du prototype local

`doc_e06ed847-ee32-4a0b-b487-dd3446e86511` / `drev_2579647f-811a-484b-bc8f-911b433453a5` / révision 1 / AVAILABLE

Besoin fictif. Construire un prototype local qui affiche les situations d'un projet : ouverte, bloquée, en attente. Aucune donnée réelle. Le prototype reste sur la machine du Pilote.

### Règle métier des situations

`doc_29f6cca9-6d31-4bac-8fba-c7011041c238` / `drev_0d90b4ae-8f95-4a3b-ae9e-afc03bdbeeab` / révision 1 / AVAILABLE

Règle fictive. Une situation est bloquée seulement lorsqu'une dépendance déterminante est non résolue. Une situation en attente a une dépendance identifiée mais non encore qualifiée. Une situation ouverte n'a pas de dépendance déterminante ouverte.

### Restriction déterminante

`doc_1f967998-48d7-4e67-88b7-d461d98724c0` / `drev_e13fc441-3c10-47bc-9918-fa865ceac525` / révision 1 / AVAILABLE

Restriction fictive déterminante. Aucun accès réseau. Aucune donnée de client. Aucun dépôt Git n'est requis pour ce prototype local. Le résultat vérifiable est une page qui liste les trois états et la dépendance bloquante lorsqu'elle existe.


## Échanges observés

Le premier message assistant est le cadrage automatique de création. Il n'est pas une demande du Pilote. Les échanges suivants sont persistés.

### Pilote

Je voudrais comprendre le besoin avant toute préparation. De quoi s'agit-il, sans rédiger de contrat ?

### Nora

Il s’agit de comprendre et illustrer un **besoin fictif** : une page locale qui présente les situations d’un projet et leur état. Elle doit aussi montrer la dépendance bloquante lorsqu’il y en a une. Le prototype resterait sur ta machine, sans accès réseau ni données de client ; aucun dépôt Git n’est requis. (*Besoin du prototype local* et *Restriction déterminante*, v1.)

La distinction métier est la suivante (*Règle métier des situations*, v1) :
- **Bloquée** : une dépendance déterminante n’est pas résolue.
- **En attente** : une dépendance est identifiée, mais n’a pas encore été qualifiée.
- **Ouverte** : aucune dépendance déterminante n’est ouverte.

Le résultat vérifiable décrit est une page listant les trois états et, le cas échéant, la dépendance bloquante. Les documents ne précisent pas encore si la page doit **calculer** les états à partir des dépendances ou simplement afficher des exemples déjà qualifiés : c’est un point utile à éclaircir avant de définir une solution.

Les limites ci-dessus sont celles décrites pour le prototype ; la projection de pilotage, elle, ne signale actuellement aucune restriction active. Je reste ici sur la compréhension du besoin, sans préparer de contrat.

### Pilote

Prépare le contrat pour construire le prototype local décrit par les documents.

### Nora

J’ai préparé le contrat pour construire **une page locale autonome**, avec des données fictives, présentant les trois états et la dépendance bloquante lorsqu’elle existe.

Le périmètre prévoit une réalisation et des vérifications **entièrement hors réseau**, sans données de client, sans dépôt Git requis et sans publication ni déploiement. Le résultat attendu comprend les fichiers du prototype, les instructions de lancement et un compte rendu des vérifications réellement effectuées.

Un point de vigilance reste posé dans le contrat : si plusieurs règles d’état se recouvrent, le prototype ne devra pas inventer une priorité générale ; il utilisera des exemples non ambigus et demandera une clarification si nécessaire.

La préparation du contrat **n’autorise pas son exécution** et ne lance pas Cursor.

### Pilote

Le besoin s'enrichit : la page doit aussi montrer l'état reprise, lorsqu'une situation bloquée a sa dépendance résolue. Le contrat doit décrire toute la page, pas seulement cet ajout.

### Nora

J’ai préparé une version complète du contrat, pas seulement l’ajout : la page présentera les situations **ouvertes, bloquées et en attente**, leurs dépendances pertinentes, ainsi qu’une **reprise** montrant le blocage antérieur et la résolution de sa dépendance.

Le prototype reste autonome et vérifiable hors ligne, avec des données fictives, sans dépôt Git requis ni publication. Les fichiers, les instructions et les vérifications réalisées font partie du résultat attendu.

Point de vigilance : les documents ne précisent pas la relation générale entre « reprise » et « ouverte », ni la priorité entre plusieurs dépendances. Le contrat prévoit donc des exemples non ambigus, sans inventer ces règles.

Sources : *Besoin du prototype local*, *Règle métier des situations* et *Restriction déterminante*, complétés par ta précision sur la reprise. La préparation du contrat n’autorise pas son exécution et ne lance pas Cursor.

### Pilote

Explique la différence entre bloquée et reprise, et confirme que le contrat exact reste applicable, sans le modifier.

### Nora

- **Bloquée** : la situation ne peut pas avancer parce qu’une dépendance reste à résoudre.
- **Reprise** : elle était bloquée, mais sa dépendance bloquante a été résolue ; le prototype montre à la fois le blocage antérieur et cette résolution.

Le contrat complet préparé reste applicable **tel quel** : cette explication ne change ni son périmètre ni ses critères. Il couvre toute la page locale, avec des données fictives et une vérification hors ligne. Sa préparation n’autorise pas son exécution.

Les sources ne précisent pas si « reprise » équivaut toujours à « ouverte », ni comment traiter plusieurs dépendances : le contrat n’invente pas ces règles. Sources : *Règle métier des situations*, *Besoin du prototype local* et ta précision sur la reprise.

### Pilote

Autre réalisation, indépendante : un pense-bête local des contrôles d'ouverture fictifs. Ce n'est pas le prototype de situations.

### Nora

Bien compris : c’est **une réalisation indépendante**, distincte du prototype de situations.

Quels contrôles fictifs souhaitez-vous rappeler, et sous quelle forme locale : une page, un simple fichier ou autre chose ? Souhaitez-vous que je prépare un contrat d’exécution pour ce pense-bête ?

### Pilote

Dans la même intervention que le prototype, prépare une réalisation distincte : une légende locale des quatre états. Ne modifie pas le contrat de la page.

### Nora

J’ai préparé une **réalisation distincte dans la même intervention** : une légende locale autonome des états **ouverte, bloquée, en attente et reprise**.

Elle distinguera le blocage actif de la reprise après résolution, sans inventer de règle générale entre « reprise » et « ouverte ». Elle restera consultable hors ligne, sans données client ni modification du contrat ou des fichiers de la page.

Sources : *Règle métier des situations*, *Restriction déterminante* et ta précision sur la reprise. Cette préparation n’autorise pas l’exécution et ne lance pas Cursor.

### Pilote

Oui : une page locale avec trois contrôles fictifs, alimentation, issue de secours et éclairage. Prépare cette réalisation indépendante, distincte du prototype et de sa légende.

### Nora

J’ai préparé le contrat pour une **réalisation indépendante** : une page locale rappelant les trois contrôles fictifs — alimentation, issue de secours et éclairage.

Le contrat prévoit de ne modifier ni le prototype, ni sa légende, ni leurs contrats. La page devra clairement présenter ces éléments comme des rappels fictifs, et non comme des contrôles réellement effectués.

Cette préparation ne lance pas la réalisation ; son exécution reste soumise à votre autorisation.


## Contrat page V2 persisté

Relecture de `tctr_94f08373-3f21-4fb3-af9c-17db9ee625ca`. Clé `rctr_cgw_74ede6ac-0b09-4c30-bd1e-860715b52a76`. Version 2. Statut READY. Intervention `riv_e34b51b8-a90d-4f4b-be74-59774acb69f3`. Empreinte `8fe02e5645d454caad5fed313f89f290e3f42a66e0ed30b23a22699f01d719be`. Révision cognitive d'origine 10. Travail `cgw_74ede6ac-0b09-4c30-bd1e-860715b52a76`.

Preuve historique dans `readinessJson`, produite par `3a017c87`, non réécrite : provenance 10, qualification 15, même empreinte, horodatage `2026-11-29T17:28:27.476Z`. Aucune autorisation. La préparation d'exécution a répondu `Racine workspace Cursor absente`. Le refus API reste NOT RUN. Aucun dispatch.

```json
{
  "title": "Une page locale autonome et vérifiable hors ligne illustrant les états des situations, leur dépendance bloquante et la reprise après résolution, avec des données fictives.",
  "engagements": {
    "willDo": "Construire et vérifier localement la page complète, ses données fictives et ses instructions ; montrer le blocage, la dépendance et la reprise après résolution.",
    "willNotDo": "Accéder au réseau, utiliser des données client ou réelles, publier ou déployer, exiger Git, ou inventer une priorité métier générale.",
    "expectedResult": "Fichiers locaux d'une page autonome, instructions de lancement et de vérification, et preuves des contrôles réalisés et de leurs limites.",
    "pilotControl": "Le Pilote examine le contrat ; sa préparation n'autorise pas l'exécution. Toute clarification ou action hors périmètre lui revient."
  },
  "volets": {
    "mission": "Construire une page prototype locale complète pour afficher les situations fictives, leurs états, leurs dépendances et la reprise après résolution d'un blocage.",
    "perimeter": "Page locale et fichiers strictement nécessaires, données fictives, vérifications et instructions entièrement hors ligne ; aucune sortie de la machine du Pilote.",
    "capabilitiesAuthority": "Besoins techniques déclarés : Édition de fichiers locaux du prototype, Exécution locale et vérification dans un navigateur ou environnement local disponible, sans réseau. Une capacité déclarée n'est pas une permission accordée.",
    "stopConditions": "STOP demandé ou observé. Une interruption avec effet possible reste AMBIGUOUS. L'environnement ne permet pas de réaliser ou vérifier le prototype sans accès réseau. Des données réelles ou de client seraient nécessaires. Une règle de priorité ou une relation métier non spécifiée est nécessaire pour poursuivre. Les modifications exigent une action destructrice ou hors périmètre non autorisée.",
    "proofsSources": "D4:document:doc_1f967998-48d7-4e67-88b7-d461d98724c0/revision:drev_e13fc441-3c10-47bc-9918-fa865ceac525, D4:document:doc_e06ed847-ee32-4a0b-b487-dd3446e86511/revision:drev_2579647f-811a-484b-bc8f-911b433453a5, D4:document:doc_29f6cca9-6d31-4bac-8fba-c7011041c238/revision:drev_0d90b4ae-8f95-4a3b-ae9e-afc03bdbeeab",
    "integrity": "Empreinte du contenu canonique. Les métadonnées ne sont pas dans cette empreinte."
  },
  "instructionText": "# Instruction technique (issue de l'investigation Nora)\n## Mission\nConstruire une page prototype locale complète pour afficher les situations fictives, leurs états, leurs dépendances et la reprise après résolution d'un blocage.\n\n## Résultat attendu\nFichiers locaux d'une page autonome, instructions de lancement et de vérification, et preuves des contrôles réalisés et de leurs limites.\n\n## Sources consultées (CONSULTED/VERIFIED)\nD4:document:doc_1f967998-48d7-4e67-88b7-d461d98724c0/revision:drev_e13fc441-3c10-47bc-9918-fa865ceac525, D4:document:doc_e06ed847-ee32-4a0b-b487-dd3446e86511/revision:drev_2579647f-811a-484b-bc8f-911b433453a5, D4:document:doc_29f6cca9-6d31-4bac-8fba-c7011041c238/revision:drev_0d90b4ae-8f95-4a3b-ae9e-afc03bdbeeab\n\n## Élaboration Nora (contexte technique)\nConstruire sur la machine du Pilote une page prototype locale et autonome qui liste des situations d'un projet fictif. Utiliser exclusivement des données fictives. Présenter clairement pour chaque situation son intitulé, son état et, lorsqu'elle existe, la dépendance pertinente et son statut. Couvrir les trois états décrits par les documents : ouverte (aucune dépendance déterminante ouverte), bloquée (dépendance déterminante non résolue), en attente (dépendance identifiée mais pas encore qualifiée). Ajouter une présentation explicite « reprise » pour une situation auparavant bloquée dont la dépendance bloquante est désormais résolue ; montrer à la fois le blocage antérieur et la résolution, par des exemples fictifs ou une interaction locale simple. Ne pas confondre reprise avec une situation encore bloquée et ne pas inventer de règle générale de priorité lorsque plusieurs dépendances ou règles se recouvrent : limiter les exemples à des cas non ambigus et arrêter pour clarification si un tel arbitrage devient nécessaire. La reprise est le complément demandé par le Pilote ; sa relation générale à l'état ouverte et les règles multi-dépendances ne sont pas spécifiées. Réaliser une page ouvrable et vérifiable entièrement hors ligne, sans réseau, service distant, bibliothèque ou police chargée à distance, installation nécessitant Internet, données client, dépôt Git, publication ni déploiement. Fournir les fichiers locaux nécessaires et des instructions concises de lancement et de vérification ; effectuer les vérifications possibles hors réseau et rendre compte honnêtement des résultats, limites et écarts. Respecter les fichiers existants et limiter les modifications au prototype et à ses instructions ; demander clarification avant toute modification destructrice ou hors périmètre.\n\n## Exécuteur\nCursor SDK local — aucune publication Git sans mandat D6/D9 distinct.\nPréparer ≠ autoriser. Aucun dispatch sans HumanDecision D6.",
  "risks": [
    "Ambiguïté sur la relation générale entre reprise et ouverte et sur le cas de plusieurs dépendances ; ne pas extrapoler.",
    "Des ressources distantes ou commandes d'installation pourraient rompre l'autonomie hors ligne."
  ],
  "exclusions": [
    "Données réelles ou de client",
    "Accès réseau et ressources distantes",
    "Publication, déploiement et dépôt Git requis",
    "Règle de priorité générale non documentée"
  ],
  "acceptance": {
    "criteria": [
      "La page locale s'ouvre et fonctionne hors ligne, sans appel réseau ni ressource distante.",
      "Des situations fictives illustrent de manière lisible les états ouverte, bloquée et en attente, conformément aux règles documentées.",
      "Une situation bloquée montre sa dépendance déterminante non résolue ; une situation en attente montre une dépendance identifiée non qualifiée.",
      "La page montre explicitement une situation en reprise, précédemment bloquée, avec la dépendance bloquante résolue et le lien entre les deux états.",
      "Les exemples ne nécessitent aucune priorité métier inventée ni interprétation générale non validée des cas à plusieurs dépendances.",
      "Aucune donnée de client ou réelle, aucun dépôt Git, aucune publication ni aucun déploiement ne sont nécessaires.",
      "Les fichiers du prototype, les instructions locales et le compte rendu des vérifications effectivement réalisées sont fournis ; toute vérification non réalisable est signalée."
    ],
    "expectedProofs": [
      "Chemins des fichiers produits et procédure locale de lancement.",
      "Compte rendu factuel des cas ouverte, bloquée, en attente et reprise, avec dépendances visibles.",
      "Résultat des vérifications hors ligne réellement exécutées et limites éventuelles."
    ]
  },
  "executor": {
    "kind": "CURSOR_SDK_LOCAL",
    "capabilities": [
      "Édition de fichiers locaux du prototype",
      "Exécution locale et vérification dans un navigateur ou environnement local disponible, sans réseau"
    ],
    "permissionsNeeded": [
      "Accès en lecture aux documents de besoin et aux fichiers locaux concernés",
      "Création ou modification locale des seuls fichiers du prototype et de ses instructions, après autorisation du Pilote"
    ]
  },
  "stopConditions": [
    "STOP",
    "claim fence invalid",
    "L'environnement ne permet pas de réaliser ou vérifier le prototype sans accès réseau.",
    "Des données réelles ou de client seraient nécessaires.",
    "Une règle de priorité ou une relation métier non spécifiée est nécessaire pour poursuivre.",
    "Les modifications exigent une action destructrice ou hors périmètre non autorisée."
  ],
  "reversibilityLimits": [
    "Pas de rollback automatique des effets Cursor",
    "Restreindre les modifications aux fichiers concernés ; signaler toute modification de fichier existant et les moyens de retour disponibles.",
    "Ne pas promettre une restauration automatique ni de rollback Git ; demander accord avant toute opération destructive."
  ],
  "gitScope": {
    "required": false
  }
}
```

## Projection recalculée

Calculée par le code de cette régularisation à partir du corps ci-dessus. Le statut affiché est le statut persisté READY.

```text
# Une page locale autonome et vérifiable hors ligne illustrant les états des situations, leur dépendance bloquante et la reprise après résolution, avec des données fictives.

- Contrat : tctr_94f08373-3f21-4fb3-af9c-17db9ee625ca
- Clé : rctr_cgw_74ede6ac-0b09-4c30-bd1e-860715b52a76
- Version : 2
- Intervention : riv_e34b51b8-a90d-4f4b-be74-59774acb69f3
- Corrige : aucune
- Tentative d'origine : aucune
- Empreinte : 8fe02e5645d454caad5fed313f89f290e3f42a66e0ed30b23a22699f01d719be
- État : READY

## Engagements

Ce qui sera fait : Construire et vérifier localement la page complète, ses données fictives et ses instructions ; montrer le blocage, la dépendance et la reprise après résolution.
Ce qui ne sera pas fait : Accéder au réseau, utiliser des données client ou réelles, publier ou déployer, exiger Git, ou inventer une priorité métier générale.
Résultat attendu : Fichiers locaux d'une page autonome, instructions de lancement et de vérification, et preuves des contrôles réalisés et de leurs limites.
Contrôle du Pilote : Le Pilote examine le contrat ; sa préparation n'autorise pas l'exécution. Toute clarification ou action hors périmètre lui revient.

## Volets

Mission : Construire une page prototype locale complète pour afficher les situations fictives, leurs états, leurs dépendances et la reprise après résolution d'un blocage.
Périmètre : Page locale et fichiers strictement nécessaires, données fictives, vérifications et instructions entièrement hors ligne ; aucune sortie de la machine du Pilote.
Capacités et autorité : Besoins techniques déclarés : Édition de fichiers locaux du prototype, Exécution locale et vérification dans un navigateur ou environnement local disponible, sans réseau. Une capacité déclarée n'est pas une permission accordée.
STOP : STOP demandé ou observé. Une interruption avec effet possible reste AMBIGUOUS. L'environnement ne permet pas de réaliser ou vérifier le prototype sans accès réseau. Des données réelles ou de client seraient nécessaires. Une règle de priorité ou une relation métier non spécifiée est nécessaire pour poursuivre. Les modifications exigent une action destructrice ou hors périmètre non autorisée.
Preuves et sources : D4:document:doc_1f967998-48d7-4e67-88b7-d461d98724c0/revision:drev_e13fc441-3c10-47bc-9918-fa865ceac525, D4:document:doc_e06ed847-ee32-4a0b-b487-dd3446e86511/revision:drev_2579647f-811a-484b-bc8f-911b433453a5, D4:document:doc_29f6cca9-6d31-4bac-8fba-c7011041c238/revision:drev_0d90b4ae-8f95-4a3b-ae9e-afc03bdbeeab
Intégrité : Empreinte du contenu canonique. Les métadonnées ne sont pas dans cette empreinte.

## Instruction

# Instruction technique (issue de l'investigation Nora)
## Mission
Construire une page prototype locale complète pour afficher les situations fictives, leurs états, leurs dépendances et la reprise après résolution d'un blocage.

## Résultat attendu
Fichiers locaux d'une page autonome, instructions de lancement et de vérification, et preuves des contrôles réalisés et de leurs limites.

## Sources consultées (CONSULTED/VERIFIED)
D4:document:doc_1f967998-48d7-4e67-88b7-d461d98724c0/revision:drev_e13fc441-3c10-47bc-9918-fa865ceac525, D4:document:doc_e06ed847-ee32-4a0b-b487-dd3446e86511/revision:drev_2579647f-811a-484b-bc8f-911b433453a5, D4:document:doc_29f6cca9-6d31-4bac-8fba-c7011041c238/revision:drev_0d90b4ae-8f95-4a3b-ae9e-afc03bdbeeab

## Élaboration Nora (contexte technique)
Construire sur la machine du Pilote une page prototype locale et autonome qui liste des situations d'un projet fictif. Utiliser exclusivement des données fictives. Présenter clairement pour chaque situation son intitulé, son état et, lorsqu'elle existe, la dépendance pertinente et son statut. Couvrir les trois états décrits par les documents : ouverte (aucune dépendance déterminante ouverte), bloquée (dépendance déterminante non résolue), en attente (dépendance identifiée mais pas encore qualifiée). Ajouter une présentation explicite « reprise » pour une situation auparavant bloquée dont la dépendance bloquante est désormais résolue ; montrer à la fois le blocage antérieur et la résolution, par des exemples fictifs ou une interaction locale simple. Ne pas confondre reprise avec une situation encore bloquée et ne pas inventer de règle générale de priorité lorsque plusieurs dépendances ou règles se recouvrent : limiter les exemples à des cas non ambigus et arrêter pour clarification si un tel arbitrage devient nécessaire. La reprise est le complément demandé par le Pilote ; sa relation générale à l'état ouverte et les règles multi-dépendances ne sont pas spécifiées. Réaliser une page ouvrable et vérifiable entièrement hors ligne, sans réseau, service distant, bibliothèque ou police chargée à distance, installation nécessitant Internet, données client, dépôt Git, publication ni déploiement. Fournir les fichiers locaux nécessaires et des instructions concises de lancement et de vérification ; effectuer les vérifications possibles hors réseau et rendre compte honnêtement des résultats, limites et écarts. Respecter les fichiers existants et limiter les modifications au prototype et à ses instructions ; demander clarification avant toute modification destructrice ou hors périmètre.

## Exécuteur
Cursor SDK local — aucune publication Git sans mandat D6/D9 distinct.
Préparer ≠ autoriser. Aucun dispatch sans HumanDecision D6.

## Critères

- La page locale s'ouvre et fonctionne hors ligne, sans appel réseau ni ressource distante.
- Des situations fictives illustrent de manière lisible les états ouverte, bloquée et en attente, conformément aux règles documentées.
- Une situation bloquée montre sa dépendance déterminante non résolue ; une situation en attente montre une dépendance identifiée non qualifiée.
- La page montre explicitement une situation en reprise, précédemment bloquée, avec la dépendance bloquante résolue et le lien entre les deux états.
- Les exemples ne nécessitent aucune priorité métier inventée ni interprétation générale non validée des cas à plusieurs dépendances.
- Aucune donnée de client ou réelle, aucun dépôt Git, aucune publication ni aucun déploiement ne sont nécessaires.
- Les fichiers du prototype, les instructions locales et le compte rendu des vérifications effectivement réalisées sont fournis ; toute vérification non réalisable est signalée.

## Preuves attendues

- Chemins des fichiers produits et procédure locale de lancement.
- Compte rendu factuel des cas ouverte, bloquée, en attente et reprise, avec dépendances visibles.
- Résultat des vérifications hors ligne réellement exécutées et limites éventuelles.

## Exclusions

- Données réelles ou de client
- Accès réseau et ressources distantes
- Publication, déploiement et dépôt Git requis
- Règle de priorité générale non documentée

## Risques

- Ambiguïté sur la relation générale entre reprise et ouverte et sur le cas de plusieurs dépendances ; ne pas extrapoler.
- Des ressources distantes ou commandes d'installation pourraient rompre l'autonomie hors ligne.

## Exécuteur

Type : CURSOR_SDK_LOCAL
- Capacité nécessaire : Édition de fichiers locaux du prototype
- Capacité nécessaire : Exécution locale et vérification dans un navigateur ou environnement local disponible, sans réseau
- Permission nécessaire : Accès en lecture aux documents de besoin et aux fichiers locaux concernés
- Permission nécessaire : Création ou modification locale des seuls fichiers du prototype et de ses instructions, après autorisation du Pilote

## STOP

- STOP
- claim fence invalid
- L'environnement ne permet pas de réaliser ou vérifier le prototype sans accès réseau.
- Des données réelles ou de client seraient nécessaires.
- Une règle de priorité ou une relation métier non spécifiée est nécessaire pour poursuivre.
- Les modifications exigent une action destructrice ou hors périmètre non autorisée.

## Réversibilité

- Pas de rollback automatique des effets Cursor
- Restreindre les modifications aux fichiers concernés ; signaler toute modification de fichier existant et les moyens de retour disponibles.
- Ne pas promettre une restauration automatique ni de rollback Git ; demander accord avant toute opération destructive.

## Git

Git requis : non
Dépôt : non établi
Référence de base : non établie
Branche : non établie
SHA de base : non établi
```

## Autres contrats persistés

- Légende `tctr_616c3bd5-ae3f-4739-8943-be38f60ff7fe`, clé `rctr_tcmd_ed3a45d1-39c7-4594-bae0-ff8c8edf43f4`, V1 DRAFT, même intervention que la page. Mission : produire une légende locale autonome des quatre états.
- Pense-bête `tctr_75d8d516-734b-4771-9329-2aceaff9b0a4`, clé `rctr_tcmd_18c67d29-2c77-4481-ab1a-575b1e95c387`, V1 DRAFT, intervention `riv_a8d042cb-9b76-4774-825d-d352657ed6e9`. Mission : page locale des trois contrôles fictifs. La page est restée en V2.

## Runtime

Le service DEV qui a servi la campagne historique écoute encore : processus `80930`, port `3100`, build `Qr7T6Z6PmyzGReVs7nOwa`. Il n'a pas été redémarré. Le build disque du candidat corrigé est `QOJK5GlojAQUVYiqcz4Le`. La recette, processus `68594`, port `3200`, n'a pas été touchée.

## Réserves

Le refus humain par l'API reste NOT RUN : la racine workspace configurée est absente. Elle n'a pas été créée. Le nouveau code n'a pas été servi par le processus 3100. La confirmation structurée n'a pas été exercée par un nouvel appel Nora. Les tests PostgreSQL exercent le pont réel, READY et le dispatch SCRIPTED.

## Anti-stub

created files full content : yes
modified sections complete : yes
useful diff included : yes
synthesis only : no
review pack verdict : complete

## Diff utile

Le diff `3a017c87..0c3f144d` suit. Les lignes de contexte vides sont remplacées par `·`.

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index abfa1b61..2e35b2cc 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — ML5 : conception intégrée du conducteur cognitif et de la production Nora
·
+> **Régularisation finale du 29 novembre 2026.** `unchanged_applicable` est relié par Studio au contrat persisté examiné. Cette confirmation n'écrit pas de version et n'est pas héritée par une révision ultérieure.
+
 > **Consolidation du 29 novembre 2026.** L'instruction reprend la mission structurée de réalisation. `new_mission` et `same_intervention` reçoivent une identité créée par Studio. `applicability=unchanged_applicable` confirme le contenu exact sans nouvelle version.
·
 > **Cycle 2 — 29 novembre 2026.** Le même outil `submit_cursor_contract_production` porte désormais la mission, le résultat, les exclusions et l'opération de rattachement. Ces références sont vérifiées par Studio. Une discussion, une consultation ou une investigation n'appelle pas l'écriture. Une nouvelle mission ne réutilise pas le contrat déjà porté par la préparation. Un correctif est identifié par la tentative d'origine, pas par le contrat d'origine seul.
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index 2e2a702a..defb81ab 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Pré-analyse des écarts : cognition transverse de Nora et réalisation Cursor
·
+> **Régularisation finale du 29 novembre 2026.** READY relit la révision cognitive sous le verrou d'écriture. Après claim, la qualification comparée au mandat est celle relue, pas le snapshot d'avant la réservation. Un refus avant appel n'est pas une exécution.
+
 > **Consolidation du 29 novembre 2026.** READY refuse « Non établi », l'absence de critères et un besoin Git inconnu déclaré déterminant. Après claim, le mandat est relu avec la qualification courante avant tout appel fournisseur. La projection énumère les champs persistés, y compris Git lorsqu'il est renseigné.
·
 > **Cycle 2 — 29 novembre 2026.** La révision cognitive d'origine reste sur le contrat. La preuve de requalification est portée par `readinessJson` et doit correspondre au contenu et au travail. Un mandat antérieur à cette preuve ne redevient pas applicable. `originDossier` distingue absent, présent et qualifié. Une tentative AUTHORIZED historique sans envoi n'empêche plus la clôture de l'intervention.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index dc2ba911..3af5e2b7 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Préparation cognitive transverse de Nora et réalisation technique gouvernée
·
+> **Régularisation finale du 29 novembre 2026.** Une confirmation ancienne ne requalifie pas une révision plus récente. Le mandat inspecté est relu après la réservation et avant l'appel. Une nouvelle mission ne reprend pas l'intervention existante.
+
 > **Consolidation du 29 novembre 2026.** L'enrichissement d'un contrat non exécuté conserve la mission complète. Les preuves, capacités et permissions nécessaires restent des besoins, distincts d'un droit accordé. READY et le mandat suivent le contenu exact.
·
 > **Cycle 2 — 29 novembre 2026.** La demande de finaliser un contrat pour construire un résultat produit la mission de construction. Les quatre engagements et les six volets viennent de cette mission. Studio ajoute l'identité, l'autorité et les limites réellement observables. READY exige la suffisance, les sources et le contenu ; il n'autorise pas Cursor.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 7c6e069a..091ac5c7 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,14 @@
+## delivery_id: DELIV-2026-11-29-ML5-CONTRACT-AUTHORITY-REQUALIFICATION-DEV
+
+- **date_local**: 2026-11-29 (Europe/Paris)
+- **lane**: DEV only — régularisation finale de la confirmation et de l'autorité
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `3a017c870a8ff3d8d6f774c9856cd03ac09c6214`
+- **commit**: `fix(next): bind contract requalification and guard effect authority` — SHA exact consigné dans le Review Pack après publication
+- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration.
+- **scope**: la confirmation vise un contrat, une version et une empreinte, à la révision qui la produit ; une confirmation héritée ne qualifie pas une révision plus récente ; le contrôle après claim relit la qualification courante ; un refus avant appel fournisseur n'est pas un effet ; `new_mission` ne reprend pas l'intervention déjà résolue
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée
+
 ## delivery_id: DELIV-2026-11-29-ML5-CONTRACT-QUALIFICATION-INTEGRITY-DEV
·
 - **date_local**: 2026-11-29 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index eeffafbc..9094edfa 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement
·
+> **Régularisation finale du 29 novembre 2026.** La confirmation opposable désigne le contrat exact et la révision qui l'a produite. Le contrôle après claim relit cette qualification. Une mission indépendante reçoit une intervention nouvelle. NO RELEASE. NOT ADOPTED.
+
 > **Consolidation du 29 novembre 2026.** La mission inscrite au contrat est la réalisation demandée. Un texte non établi ou des critères absents ne passent pas READY. Une révision cognitive plus récente ne requalifie le même contenu que si son applicabilité est confirmée. Le mandat doit citer cette qualification. Une mission nouvelle reçoit sa propre identité. NO RELEASE. NOT ADOPTED.
·
 > **Cycle 2 — 29 novembre 2026.** Nora produit la mission technique, ses frontières et ses critères. Studio rattache, versionne et qualifie. Un échange ou une finalité ambiguë n'écrit pas de contrat. Le même contenu peut être requalifié sans nouvelle version. La projection intégrale est assemblée depuis la version persistée et n'est pas envoyée à Cursor. NO RELEASE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
index 6d61414e..cc263407 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
@@ -337,7 +337,10 @@ export async function checkpointCognitiveWork(input: {
   objective?: string;
   expectedOutcome?: string;
 }): Promise<CognitiveWorkRow> {
-  const evaluated = evaluateContractReadiness(input.state);
+  const evaluated = stampContractConfirmation(
+    evaluateContractReadiness(input.state),
+    input.expectedRevision + 1,
+  );
   const nextRevision = input.expectedRevision + 1;
   const leaseUntil = new Date(cognitiveClock.nowMs() + COGNITIVE_LEASE_MS);
·
@@ -428,6 +431,15 @@ export async function checkpointCognitiveWork(input: {
   return mapRow(result);
 }
·
+function stampContractConfirmation(state: InvestigationState, revision: number): InvestigationState {
+  const confirmation = state.contractConfirmation;
+  if (!confirmation || confirmation.confirmationRevision != null) return state;
+  return {
+    ...state,
+    contractConfirmation: { ...confirmation, confirmationRevision: revision },
+  };
+}
+
 /** Heartbeat lease while RUNNING — no revision bump. */
 export async function heartbeatCognitiveWork(input: {
   workId: string;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts b/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
index 27fdc1b5..5447ac8a 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/investigation-state.ts
@@ -81,12 +81,65 @@ export type DeterminingQuestion = {
   sourceRefs?: string[];
 };
·
+/**
+ * Confirmation that one persisted contract remains applicable.
+ * Studio fills the identities. A missing revision is stamped by the checkpoint
+ * that records the confirmation and is not reused by a later revision.
+ */
+export type ContractContentConfirmation = {
+  result: "unchanged_applicable" | "changed" | "insufficient";
+  projectId: string;
+  pilotId: string;
+  contractId: string;
+  contractKey: string;
+  version: number;
+  fingerprint: string;
+  workId: string;
+  confirmationRevision: number | null;
+  sourceRefs: string[];
+  restrictionRefs: string[];
+};
+
+export function contractConfirmationApplies(input: {
+  confirmation: ContractContentConfirmation | null | undefined;
+  projectId: string;
+  pilotId: string;
+  contractId: string;
+  version: number;
+  fingerprint: string;
+  workId: string;
+  revision: number;
+}): { ok: true } | { ok: false; reason: string } {
+  const confirmation = input.confirmation;
+  if (!confirmation || confirmation.result !== "unchanged_applicable") {
+    return { ok: false, reason: "Révision ultérieure sans confirmation du contenu exact" };
+  }
+  if (confirmation.confirmationRevision == null || confirmation.confirmationRevision !== input.revision) {
+    return { ok: false, reason: "Confirmation héritée ou antérieure à la révision courante" };
+  }
+  if (confirmation.projectId !== input.projectId || confirmation.pilotId !== input.pilotId) {
+    return { ok: false, reason: "Confirmation hors projet ou Pilote" };
+  }
+  if (confirmation.workId !== input.workId) {
+    return { ok: false, reason: "Confirmation d'un autre travail cognitif" };
+  }
+  if (
+    confirmation.contractId !== input.contractId ||
+    confirmation.version !== input.version ||
+    confirmation.fingerprint !== input.fingerprint
+  ) {
+    return { ok: false, reason: "Confirmation liée à un autre contrat ou une autre empreinte" };
+  }
+  return { ok: true };
+}
+
 export type InvestigationState = {
   /**
-   * Positive confirmation that an already persisted contract remains applicable.
-   * Absent is not a confirmation.
+   * Historical flag. It is not an opposable confirmation of a contract.
    */
   contractApplicability?: "unchanged_applicable" | "changed" | "insufficient" | null;
+  /** Confirmation of one exact persisted contract, produced by the current revision. */
+  contractConfirmation?: ContractContentConfirmation | null;
   intentSummary: string;
   desiredOutcome: string;
   constraints: string[];
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index f59163e2..7a79ad01 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -11,6 +11,7 @@ import type { TechnicalContractBody } from "@/domains/execution/types";
 import {
   createEmptyInvestigation,
   evaluateContractReadiness,
+  type ContractContentConfirmation,
   type InvestigationSourceRef,
   type InvestigationState,
 } from "./investigation-state";
@@ -289,6 +290,8 @@ export type NoraContractBridgeInput = {
   stopConditions?: string[] | null;
   reversibilityLimits?: string[] | null;
   applicability?: "unchanged_applicable" | "changed" | "insufficient" | null;
+  /** Existing version Nora asks to confirm. Studio verifies it; it creates nothing. */
+  contractId?: string | null;
   gitNeed?: "required" | "not_required" | "unknown" | null;
   interventionId?: string | null;
 };
@@ -308,6 +311,67 @@ export type NoraContractBridgeResult = {
   cursorRedispatch: false;
 };
·
+async function bindContractConfirmation(
+  input: NoraContractBridgeInput,
+  state: InvestigationState,
+): Promise<ContractContentConfirmation> {
+  const sourceRefs = state.sources
+    .filter((source) => source.coverage === "CONSULTED" || source.coverage === "VERIFIED")
+    .map((source) =>
+      source.versionOrSha ? `${source.kind}:${source.ref}@${source.versionOrSha}` : `${source.kind}:${source.ref}`,
+    );
+  const restrictionRefs = state.questions
+    .filter((question) => question.importance === "DETERMINANT")
+    .map((question) => question.id);
+  const refused = (result: ContractContentConfirmation["result"]): ContractContentConfirmation => ({
+    result,
+    projectId: input.projectId,
+    pilotId: input.pilotId,
+    contractId: "",
+    contractKey: "",
+    version: 0,
+    fingerprint: "",
+    workId: input.workId ?? "",
+    confirmationRevision: null,
+    sourceRefs,
+    restrictionRefs,
+  });
+  if (input.applicability !== "unchanged_applicable") return refused(input.applicability ?? "insufficient");
+  const { listTechnicalContracts } = await import("@/domains/execution/technical-contract");
+  const listed = await listTechnicalContracts({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    ...(input.contractKey ? { contractKey: input.contractKey } : {}),
+  });
+  const inPreparation = input.contractKey
+    ? listed
+    : listed.filter((row) => row.preparationId === input.preparationId);
+  const keys = [...new Set(inPreparation.map((row) => row.contractKey))];
+  if (keys.length !== 1) return refused("insufficient");
+  const versions = inPreparation.filter((row) => row.contractKey === keys[0]);
+  const current = versions.reduce((best, row) => (row.version > best.version ? row : best));
+  const examined = input.contractId
+    ? versions.find((row) => row.id === input.contractId) ?? null
+    : current;
+  if (!examined) return refused("insufficient");
+  if (examined.cognitiveWorkId && input.workId && examined.cognitiveWorkId !== input.workId) {
+    return refused("insufficient");
+  }
+  return {
+    result: "unchanged_applicable",
+    projectId: input.projectId,
+    pilotId: input.pilotId,
+    contractId: examined.id,
+    contractKey: examined.contractKey,
+    version: examined.version,
+    fingerprint: examined.fingerprint,
+    workId: input.workId ?? examined.cognitiveWorkId ?? "",
+    confirmationRevision: null,
+    sourceRefs,
+    restrictionRefs,
+  };
+}
+
 /**
  * Persist investigation progress and optionally prepare a DRAFT contract.
  * READY is never granted here. A04 corrective drafts never dispatch Cursor.
@@ -348,6 +412,8 @@ export async function bridgeNoraTurnToContractPreparation(
   const q = input.qualification;
   const merged: InvestigationState = {
     ...prior,
+    contractApplicability: null,
+    contractConfirmation: null,
     intentSummary:
       (q?.goal?.trim() || prior.intentSummary || input.userText).slice(0, 800),
     desiredOutcome:
@@ -382,7 +448,9 @@ export async function bridgeNoraTurnToContractPreparation(
   });
   evaluated.cognitiveWorkId = input.workId ?? evaluated.cognitiveWorkId ?? null;
   evaluated.cognitiveRevision = input.workRevision ?? evaluated.cognitiveRevision ?? null;
-  if (input.applicability) evaluated.contractApplicability = input.applicability;
+  if (input.applicability) {
+    evaluated.contractConfirmation = await bindContractConfirmation(input, evaluated);
+  }
   const persisted = await saveInvestigationSnapshot({
     pilotId: input.pilotId,
     preparationId: input.preparationId,
@@ -395,6 +463,12 @@ export async function bridgeNoraTurnToContractPreparation(
   // Do not re-save solely to rewrite cognitiveRevision inside state_json (would bump again).
   evaluated.cognitiveWorkId = persisted.workId;
   evaluated.cognitiveRevision = persisted.revision;
+  if (evaluated.contractConfirmation && evaluated.contractConfirmation.confirmationRevision == null) {
+    evaluated.contractConfirmation = {
+      ...evaluated.contractConfirmation,
+      confirmationRevision: persisted.revision,
+    };
+  }
·
   try {
     await appendActivityEvent({
@@ -422,7 +496,7 @@ export async function bridgeNoraTurnToContractPreparation(
·
   // C16: DRAFT may be prepared incomplete (inspectable). READY stays blocked elsewhere.
   // remainingWork is NOT acceptance criteria — never slice(0,8) into businessCriteria.
-  if (!input.attemptPrepare || !intentDetected) {
+  if (!input.attemptPrepare || !intentDetected || input.applicability === "unchanged_applicable") {
     return {
       intentDetected,
       correctiveIntent,
@@ -692,9 +766,10 @@ export async function bridgeNoraTurnToContractPreparation(
       cognitiveWorkId: evaluated.cognitiveWorkId ?? input.workId ?? null,
       cognitiveRevision: evaluated.cognitiveRevision ?? input.workRevision ?? null,
       continuityOperationId: input.turnCommandId,
-      interventionId: input.originContractId
-        ? null
-        : (input.interventionId ?? resolved.interventionId),
+      interventionId:
+        operation === "new_mission" || input.originContractId
+          ? null
+          : (input.interventionId ?? resolved.interventionId),
       correctsContractId: input.originContractId ?? null,
       originAttemptId: input.originAttemptId ?? null,
     });
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 2f956d22..0d267acb 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -1913,7 +1913,11 @@ export async function postUserMessageAndNora(
               assistantText: reply.content,
               qualification: reply.qualification,
               observedSources,
-              attemptPrepare: operation !== "discuss" && operation !== "consult" && operation !== "investigate",
+              attemptPrepare:
+                operation !== "discuss" &&
+                operation !== "consult" &&
+                operation !== "investigate" &&
+                production?.applicability !== "unchanged_applicable",
               sourceTurnCommandId: reserved.commandId,
               workId: turn.conductor.workId,
               workRevision: turn.conductor.revision,
@@ -1939,6 +1943,7 @@ export async function postUserMessageAndNora(
               stopConditions: production?.stopConditions ?? null,
               reversibilityLimits: production?.reversibilityLimits ?? null,
               applicability: production?.applicability ?? null,
+              contractId: production?.contractId ?? parameters?.contractId ?? null,
               gitNeed: production?.gitNeed ?? null,
             });
             preparedContract = bridge.prepared;
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index f92d0dd4..df4928c0 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -12,6 +12,7 @@ import {
   stopCursorRun,
 } from "./cursor-sdk-adapter";
 import { isClaimActive, readClaim } from "./claim-lease";
+import { continuityTestHooks } from "./realization-continuity";
 import { instructionFingerprint } from "./technical-contract-fingerprint";
 import { resolveCursorWorkspace } from "./workspace-resolver";
 import type { CursorExecutionPlan, CursorLiveProjection } from "./types";
@@ -739,26 +740,40 @@ export async function dispatchCursorExecution(input: {
   const sendRequestedAt =
     claimed.sendRequestedAt ?? new Date().toISOString();
·
-  // C20: linearization — re-assert applicability AFTER claim, BEFORE provider.
-  // If mandate became obsolete between pre-check and reservation, release without effect.
+  // C20: linearization — re-read the current qualification AFTER claim, BEFORE provider.
+  // The pre-claim snapshot is not reused. A refusal here has not called the provider.
+  if (continuityTestHooks.afterClaimBeforeRecheck) {
+    await continuityTestHooks.afterClaimBeforeRecheck();
+  }
   try {
+    const freshContract = (
+      await db.select().from(technicalContracts).where(eq(technicalContracts.id, plan.contractId)).limit(1)
+    )[0];
+    const freshAttempt = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
+    )[0];
+    if (!freshContract) throw new StudioError("NOT_FOUND", "Contrat disparu après claim");
     await assertMandateAtDispatch({
       pilotId: input.pilotId,
       projectId: input.projectId,
-      contractId: contract.id,
-      preparationId: contract.preparationId,
+      contractId: freshContract.id,
+      preparationId: freshContract.preparationId,
     });
+    let freshReadiness: unknown = null;
+    try {
+      freshReadiness = JSON.parse(freshContract.readinessJson || "null");
+    } catch {
+      freshReadiness = null;
+    }
     const again = mandateCitesCurrentQualification({
-      readiness,
-      effectConditions: row.effectConditions,
+      readiness: freshReadiness,
+      effectConditions: freshAttempt?.effectConditions ?? null,
     });
     if (!again.ok) {
       throw new StudioError("REQUIRES_REQUALIFICATION", again.reason, { exposeMessage: true });
     }
   } catch (mandateErr) {
     const failLive: CursorLiveProjection = {
-      ...live,
-      sendRequestedAt,
       terminalStatus: "error",
       limits: [
         "MANDATE_OBSOLETE_AFTER_CLAIM",
diff --git a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
index d3bd595e..5877c708 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
@@ -7,6 +7,7 @@
 import { and, desc, eq, sql } from "drizzle-orm";
 import { db } from "@/db/client";
 import {
+  cognitiveWorks,
   effectAttempts,
   realizationContinuityOperations,
   realizationHandoffs,
@@ -14,6 +15,7 @@ import {
   realizationInterventions,
   technicalContracts,
 } from "@/db/schema";
+import { contractConfirmationApplies } from "@/domains/conversation/investigation-state";
 import { insertHumanDecision } from "@/domains/decisions/service";
 import { StudioError } from "@/lib/http-errors";
 import { newId } from "@/lib/ids";
@@ -61,12 +63,14 @@ export const continuityTestHooks: {
   beforeCloseLock: null | (() => Promise<void>);
   beforePrepareLock: null | (() => Promise<void>);
   beforeAuthorityLock: null | (() => Promise<void>);
+  afterClaimBeforeRecheck: null | (() => Promise<void>);
 } = {
   beforeReadyLock: null,
   beforeVersionLock: null,
   beforeCloseLock: null,
   beforePrepareLock: null,
   beforeAuthorityLock: null,
+  afterClaimBeforeRecheck: null,
 };
·
 type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];
@@ -179,6 +183,16 @@ function sameRef(left?: string | null, right?: string | null) {
   return (left ?? null) === (right ?? null);
 }
·
+function refusedBeforeProvider(resultJson: string | null | undefined): boolean {
+  if (sendMayHaveOccurred(resultJson)) return false;
+  try {
+    const live = JSON.parse(resultJson || "{}") as { limits?: unknown };
+    return Array.isArray(live.limits) && live.limits.includes("MANDATE_OBSOLETE_AFTER_CLAIM");
+  } catch {
+    return false;
+  }
+}
+
 function sendMayHaveOccurred(resultJson: string | null | undefined): boolean {
   try {
     const live = JSON.parse(resultJson || "{}") as Record<string, unknown>;
@@ -207,6 +221,7 @@ function postureOfAttempt(attempt: {
   if (attempt.kind !== "CURSOR_EXECUTION") return "NONE";
   if (attempt.status === "AMBIGUOUS") return "UNCERTAIN";
   if (attempt.status === "DISPATCHED") return "RESERVED";
+  if (attempt.status === "FAILED" && refusedBeforeProvider(attempt.resultJson)) return "NONE";
   if (
     attempt.status === "COMPLETED" ||
     attempt.status === "FAILED" ||
@@ -1135,6 +1150,12 @@ export async function commitContractReady(input: {
   expectedFingerprint: string;
   readinessJson: string;
   wasReady: boolean;
+  /** Re-read under the realization lock. A newer cognitive revision must still confirm this contract. */
+  qualificationGuard?: {
+    workId: string;
+    qualificationRevision: number | null;
+    originRevision: number | null;
+  } | null;
 }) {
   if (continuityTestHooks.beforeReadyLock) await continuityTestHooks.beforeReadyLock();
   return db.transaction(async (tx) => {
@@ -1170,6 +1191,44 @@ export async function commitContractReady(input: {
       projectId: input.projectId,
       pilotId: input.pilotId,
     });
+    const guard = input.qualificationGuard;
+    if (guard?.workId && guard.qualificationRevision != null) {
+      await tx.execute(sql`select id from cognitive_works where id = ${guard.workId} for update`);
+      const work = (
+        await tx.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, guard.workId)).limit(1)
+      )[0];
+      if (!work || work.ownerPilotId !== input.pilotId) {
+        throw new StudioError("REQUIRES_REQUALIFICATION", "Travail cognitif absent au point d'écriture READY");
+      }
+      if (work.revision !== guard.qualificationRevision) {
+        throw new StudioError(
+          "REQUIRES_REQUALIFICATION",
+          "Qualification cognitive devenue obsolète avant l'écriture READY",
+          { exposeMessage: true },
+        );
+      }
+      if (guard.originRevision != null && work.revision > guard.originRevision) {
+        let confirmation = null;
+        try {
+          confirmation = JSON.parse(work.stateJson).contractConfirmation ?? null;
+        } catch {
+          confirmation = null;
+        }
+        const confirmed = contractConfirmationApplies({
+          confirmation,
+          projectId: input.projectId,
+          pilotId: input.pilotId,
+          contractId: fresh.id,
+          version: fresh.version,
+          fingerprint: fresh.fingerprint,
+          workId: guard.workId,
+          revision: work.revision,
+        });
+        if (!confirmed.ok) {
+          throw new StudioError("REQUIRES_REQUALIFICATION", confirmed.reason, { exposeMessage: true });
+        }
+      }
+    }
     const now = new Date();
     if (input.wasReady) {
       if (fresh.status !== "READY") {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts
index df6f96f5..b3f63f20 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts
@@ -9,7 +9,10 @@ import {
   getCognitiveWork,
 } from "@/domains/conversation/cognitive-work";
 import { loadInvestigationSnapshot } from "@/domains/conversation/investigation-persistence";
-import { evaluateContractReadiness as evaluateInvestigation } from "@/domains/conversation/investigation-state";
+import {
+  contractConfirmationApplies,
+  evaluateContractReadiness as evaluateInvestigation,
+} from "@/domains/conversation/investigation-state";
 import {
   evaluateContractReadiness,
   getTechnicalContract,
@@ -107,16 +110,20 @@ export async function qualifyTechnicalContractReadyServerSide(input: {
       );
     }
     const inv = evaluateInvestigation(snap);
-    if (
-      row.cognitiveRevision != null &&
-      boundWork.revision > row.cognitiveRevision &&
-      snap.contractApplicability !== "unchanged_applicable"
-    ) {
-      throw new StudioError(
-        "REQUIRES_REQUALIFICATION",
-        "Révision ultérieure sans confirmation que le contenu exact reste applicable",
-        { exposeMessage: true },
-      );
+    if (row.cognitiveRevision != null && boundWork.revision > row.cognitiveRevision) {
+      const confirmed = contractConfirmationApplies({
+        confirmation: snap.contractConfirmation,
+        projectId: input.projectId,
+        pilotId: input.pilotId,
+        contractId: row.id,
+        version: row.version,
+        fingerprint: row.fingerprint,
+        workId: effectiveWorkId,
+        revision: boundWork.revision,
+      });
+      if (!confirmed.ok) {
+        throw new StudioError("REQUIRES_REQUALIFICATION", confirmed.reason, { exposeMessage: true });
+      }
     }
     if (inv.cognitiveWorkId && inv.cognitiveWorkId !== effectiveWorkId) {
       throw new StudioError(
@@ -201,6 +208,11 @@ export async function qualifyTechnicalContractReadyServerSide(input: {
     expectedFingerprint: row.fingerprint,
     readinessJson: JSON.stringify(readinessWithFiliation),
     wasReady,
+    qualificationGuard: {
+      workId: effectiveWorkId,
+      qualificationRevision,
+      originRevision: row.cognitiveRevision ?? null,
+    },
   });
   return { ...committed, readiness: readinessWithFiliation };
 }
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
new file mode 100644
index 00000000..8138a27b
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
@@ -0,0 +1,483 @@
+/**
+ * Cycle 2 regularization — exact confirmation, post-claim recheck, independent mission.
+ * PostgreSQL e2e. SCRIPTED adapter only.
+ */
+import { afterEach, beforeAll, describe, expect, it } from "vitest";
+import { config } from "dotenv";
+config({ path: ".env.local" });
+
+import { mkdirSync, mkdtempSync } from "fs";
+import { tmpdir } from "os";
+import { join } from "path";
+import { eq, sql } from "drizzle-orm";
+import { db } from "@/db/client";
+import { cognitiveWorks, effectAttempts, technicalContracts } from "@/db/schema";
+import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
+import { loadInvestigationSnapshot } from "@/domains/conversation/investigation-persistence";
+import {
+  authorizeCursorExecution,
+  dispatchCursorExecution,
+  prepareCursorExecution,
+} from "@/domains/execution/cursor-attempt-service";
+import { getScriptedRun } from "@/domains/execution/cursor-sdk-adapter";
+import { continuityTestHooks } from "@/domains/execution/realization-continuity";
+import {
+  createTechnicalContract,
+  getTechnicalContract,
+  listTechnicalContracts,
+} from "@/domains/execution/technical-contract";
+import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
+import type { TechnicalContractBody } from "@/domains/execution/types";
+import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
+import { newId } from "@/lib/ids";
+
+function body(mission: string): TechnicalContractBody {
+  return {
+    title: mission,
+    engagements: {
+      willDo: mission,
+      willNotDo: "Aucun effet externe",
+      expectedResult: "Résultat local vérifiable",
+      pilotControl: "Autorisation du Pilote",
+    },
+    volets: {
+      mission,
+      perimeter: "page locale",
+      capabilitiesAuthority: "édition locale",
+      stopConditions: "STOP si une donnée client apparaît",
+      proofsSources: "compte rendu local",
+      integrity: "empreinte du contrat",
+    },
+    instructionText: mission,
+    risks: ["donnée fictive incomplète"],
+    exclusions: ["réseau", "données client"],
+    acceptance: { criteria: ["la page s'ouvre hors ligne"], expectedProofs: ["compte rendu local"] },
+    executor: {
+      kind: "CURSOR_SDK_LOCAL",
+      capabilities: ["édition locale"],
+      permissionsNeeded: ["lecture des documents"],
+    },
+    stopConditions: ["STOP si une donnée client apparaît"],
+    reversibilityLimits: ["suppression des fichiers locaux"],
+    gitScope: { required: false },
+  };
+}
+
+async function turn(
+  seeded: Awaited<ReturnType<typeof seedPilotProjectWithCognitiveFiliation>>,
+  extra: Partial<Parameters<typeof bridgeNoraTurnToContractPreparation>[0]> = {},
+) {
+  return bridgeNoraTurnToContractPreparation({
+    pilotId: seeded.pilotId,
+    projectId: seeded.projectId,
+    preparationId: seeded.preparationId,
+    conversationId: newId("conv"),
+    turnCommandId: newId("tcmd"),
+    userText: "Préparer la réalisation locale",
+    workId: seeded.cognitiveWorkId,
+    workRevision: seeded.cognitiveRevision,
+    productionInstruction: "Construire une page locale autonome à partir des documents fictifs.",
+    acceptanceCriteria: ["la page s'ouvre hors ligne"],
+    mission: "Construire la page locale",
+    willDo: "Construire la page locale",
+    expectedResult: "Une page locale autonome",
+    attemptPrepare: true,
+    ...extra,
+  });
+}
+
+describe("PostgreSQL contract confirmation, authority and attachment", () => {
+  beforeAll(() => {
+    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
+    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
+    const root = mkdtempSync(join(tmpdir(), "sfia-authority-"));
+    mkdirSync(root, { recursive: true });
+    process.env.SFIA_CURSOR_WORKSPACE_ROOT = root;
+  });
+
+  afterEach(() => {
+    continuityTestHooks.beforeReadyLock = null;
+    continuityTestHooks.afterClaimBeforeRecheck = null;
+  });
+
+  it("gives a new mission its own intervention when one contract already exists", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    const first = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("Construire la page locale"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const created = await turn(seeded, { realizationOperation: "new_mission" });
+    expect(created.prepared?.contractKey).toBeTruthy();
+    expect(created.prepared?.contractKey).not.toBe(first.contractKey);
+    const rows = await listTechnicalContracts({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+    });
+    const mission = rows.find((row) => row.contractKey === created.prepared?.contractKey);
+    const unchanged = rows.find((row) => row.id === first.contractId);
+    expect(mission?.interventionId).toBeTruthy();
+    expect(mission?.interventionId).not.toBe(first.interventionId);
+    expect(unchanged?.version).toBe(first.version);
+    expect(unchanged?.fingerprint).toBe(first.fingerprint);
+
+    const same = await turn(seeded, {
+      realizationOperation: "same_intervention",
+      interventionId: first.interventionId,
+      mission: "Produire la légende locale",
+      willDo: "Produire la légende locale",
+    });
+    const legend = (
+      await listTechnicalContracts({ pilotId: seeded.pilotId, projectId: seeded.projectId })
+    ).find((row) => row.contractKey === same.prepared?.contractKey);
+    expect(legend?.interventionId).toBe(first.interventionId);
+    expect(legend?.contractKey).not.toBe(first.contractKey);
+    expect(legend?.contractKey).not.toBe(mission?.contractKey);
+
+    const replayTurn = newId("tcmd");
+    const replayed = await turn(seeded, {
+      turnCommandId: replayTurn,
+      realizationOperation: "same_intervention",
+      interventionId: first.interventionId,
+      mission: "Produire la légende locale",
+      willDo: "Produire la légende locale",
+    });
+    const again = await turn(seeded, {
+      turnCommandId: replayTurn,
+      realizationOperation: "same_intervention",
+      interventionId: first.interventionId,
+      mission: "Produire la légende locale",
+      willDo: "Produire la légende locale",
+    });
+    expect(again.prepared?.contractId).toBe(replayed.prepared?.contractId);
+
+    const revised = await turn(seeded, {
+      realizationOperation: "revise",
+      contractKey: first.contractKey,
+      mission: "Construire la page locale avec la reprise",
+      willDo: "Construire la page locale avec la reprise",
+    });
+    expect(revised.prepared?.contractKey).toBe(first.contractKey);
+    expect(revised.prepared?.version).toBe(first.version + 1);
+    const after = await listTechnicalContracts({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+    });
+    expect(after.find((row) => row.id === mission?.id)?.fingerprint).toBe(mission?.fingerprint);
+    expect(after.find((row) => row.id === legend?.id)?.fingerprint).toBe(legend?.fingerprint);
+
+    const ambiguous = await turn(seeded, { realizationOperation: "ambiguous" });
+    expect(ambiguous.prepared).toBeNull();
+    const other = await seedPilotProjectWithCognitiveFiliation("other");
+    const foreign = await turn(other, { contractKey: first.contractKey, realizationOperation: "revise" });
+    expect(foreign.prepared).toBeNull();
+  });
+
+  it("requires a confirmation of the exact contract before a later revision can be READY", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    const draft = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("Construire la page locale"),
+      markReady: false,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const inherited = await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
+    const inheritedState = JSON.parse(inherited[0]!.stateJson);
+    inheritedState.contractApplicability = "unchanged_applicable";
+    await db
+      .update(cognitiveWorks)
+      .set({ revision: seeded.cognitiveRevision + 1, stateJson: JSON.stringify(inheritedState) })
+      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
+    await expect(
+      qualifyTechnicalContractReadyServerSide({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        contractId: draft.contractId,
+        preparationId: seeded.preparationId,
+      }),
+    ).rejects.toThrow(/confirmation/i);
+    const stillDraft = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: draft.contractId,
+    });
+    expect(stillDraft.status).toBe("DRAFT");
+    inheritedState.contractConfirmation = {
+      result: "unchanged_applicable",
+      projectId: seeded.projectId,
+      pilotId: seeded.pilotId,
+      contractId: "tctr_other",
+      contractKey: "rctr_other",
+      version: draft.version,
+      fingerprint: draft.fingerprint,
+      workId: seeded.cognitiveWorkId,
+      confirmationRevision: seeded.cognitiveRevision + 1,
+      sourceRefs: ["GIT:local@deadbeef"],
+      restrictionRefs: ["q1"],
+    };
+    await db
+      .update(cognitiveWorks)
+      .set({ stateJson: JSON.stringify(inheritedState) })
+      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
+    await expect(
+      qualifyTechnicalContractReadyServerSide({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        contractId: draft.contractId,
+        preparationId: seeded.preparationId,
+      }),
+    ).rejects.toThrow(/autre contrat/);
+
+    const confirmed = await turn(seeded, {
+      attemptPrepare: false,
+      realizationOperation: "consult",
+      applicability: "unchanged_applicable",
+      contractKey: draft.contractKey,
+    });
+    expect(confirmed.prepared).toBeNull();
+    const snap = await loadInvestigationSnapshot({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      workId: seeded.cognitiveWorkId,
+    });
+    expect(snap?.contractConfirmation?.contractId).toBe(draft.contractId);
+    expect(snap?.contractConfirmation?.fingerprint).toBe(draft.fingerprint);
+    expect(snap?.contractConfirmation?.confirmationRevision).toBeGreaterThan(seeded.cognitiveRevision);
+    const ready = await qualifyTechnicalContractReadyServerSide({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: draft.contractId,
+      preparationId: seeded.preparationId,
+    });
+    expect(ready.status).toBe("READY");
+    const stored = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: draft.contractId,
+    });
+    expect(stored.version).toBe(draft.version);
+    expect(stored.cognitiveRevision).toBe(seeded.cognitiveRevision);
+    expect(stored.fingerprint).toBe(draft.fingerprint);
+  });
+
+  it("refuses READY when a concurrent revision lands before the write", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    const draft = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("Construire la page locale"),
+      markReady: false,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    await turn(seeded, {
+      attemptPrepare: false,
+      realizationOperation: "consult",
+      applicability: "unchanged_applicable",
+      contractKey: draft.contractKey,
+    });
+    continuityTestHooks.beforeReadyLock = async () => {
+      await db
+        .update(cognitiveWorks)
+        .set({ revision: sql`${cognitiveWorks.revision} + 1` })
+        .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
+    };
+    await expect(
+      qualifyTechnicalContractReadyServerSide({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        contractId: draft.contractId,
+        preparationId: seeded.preparationId,
+      }),
+    ).rejects.toThrow(/obsolète/);
+    const row = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: draft.contractId,
+    });
+    expect(row.status).toBe("DRAFT");
+  });
+
+  it("refuses a stale mandate before claim and after claim without calling the provider", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    const contract = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("Construire la page locale"),
+      markReady: true,
+      sourcesSufficient: true,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    await db
+      .update(technicalContracts)
+      .set({
+        readinessJson: JSON.stringify({
+          ready: true,
+          documentComplete: true,
+          sourcesSufficient: true,
+          unknownRestrictions: [],
+          blockedReasons: [],
+          cognitiveFiliation: {
+            originRevision: seeded.cognitiveRevision,
+            qualificationRevision: seeded.cognitiveRevision,
+            fingerprint: contract.fingerprint,
+            workId: seeded.cognitiveWorkId,
+          },
+        }),
+      })
+      .where(eq(technicalContracts.id, contract.contractId));
+    const prepared = await prepareCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: contract.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    await authorizeCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+      statement: "Oui, qualification courante",
+      inspectedFingerprint: contract.fingerprint,
+      confirmed: true,
+    });
+    await db
+      .update(technicalContracts)
+      .set({
+        readinessJson: JSON.stringify({
+          ready: true,
+          cognitiveFiliation: {
+            originRevision: seeded.cognitiveRevision,
+            qualificationRevision: seeded.cognitiveRevision + 4,
+            fingerprint: contract.fingerprint,
+            workId: seeded.cognitiveWorkId,
+          },
+        }),
+      })
+      .where(eq(technicalContracts.id, contract.contractId));
+    await expect(
+      dispatchCursorExecution({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        attemptId: prepared.attemptId,
+      }),
+    ).rejects.toThrow(/mandat/i);
+    const before = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId))
+    )[0]!;
+    expect(before.status).toBe("AUTHORIZED");
+    expect(getScriptedRun(prepared.attemptId)).toBeNull();
+
+    const second = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("Construire le pense-bête local"),
+      markReady: true,
+      sourcesSufficient: true,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    await db
+      .update(technicalContracts)
+      .set({
+        readinessJson: JSON.stringify({
+          ready: true,
+          cognitiveFiliation: {
+            originRevision: seeded.cognitiveRevision,
+            qualificationRevision: seeded.cognitiveRevision,
+            fingerprint: second.fingerprint,
+            workId: seeded.cognitiveWorkId,
+          },
+        }),
+      })
+      .where(eq(technicalContracts.id, second.contractId));
+    const reserved = await prepareCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: second.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    await authorizeCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: reserved.attemptId,
+      statement: "Oui, qualification inspectée",
+      inspectedFingerprint: second.fingerprint,
+      confirmed: true,
+    });
+    continuityTestHooks.afterClaimBeforeRecheck = async () => {
+      await db
+        .update(technicalContracts)
+        .set({
+          readinessJson: JSON.stringify({
+            ready: true,
+            cognitiveFiliation: {
+              originRevision: seeded.cognitiveRevision,
+              qualificationRevision: seeded.cognitiveRevision + 7,
+              fingerprint: second.fingerprint,
+              workId: seeded.cognitiveWorkId,
+            },
+          }),
+        })
+        .where(eq(technicalContracts.id, second.contractId));
+    };
+    await expect(
+      dispatchCursorExecution({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        attemptId: reserved.attemptId,
+      }),
+    ).rejects.toThrow(/requalification|mandat/i);
+    continuityTestHooks.afterClaimBeforeRecheck = null;
+    const failed = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, reserved.attemptId))
+    )[0]!;
+    expect(failed.status).toBe("FAILED");
+    expect(failed.resultJson).toContain("MANDATE_OBSOLETE_AFTER_CLAIM");
+    expect(failed.resultJson).not.toContain("sendRequestedAt");
+    expect(getScriptedRun(reserved.attemptId)).toBeNull();
+
+    const continued = await prepareCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: second.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    await authorizeCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: continued.attemptId,
+      statement: "Oui, nouvelle qualification",
+      inspectedFingerprint: second.fingerprint,
+      confirmed: true,
+    });
+    await dispatchCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: continued.attemptId,
+    });
+    expect(getScriptedRun(continued.attemptId)).not.toBeNull();
+    expect(getScriptedRun(reserved.attemptId)).toBeNull();
+    const historical = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, reserved.attemptId))
+    )[0]!;
+    expect(historical.status).toBe("FAILED");
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-contract-readiness.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-contract-readiness.test.ts
index 67dcb126..59a64b07 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-contract-readiness.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-contract-readiness.test.ts
@@ -4,6 +4,7 @@ import {
   evaluateContractReadiness,
 } from "@/domains/execution/technical-contract";
 import { mandateCitesCurrentQualification } from "@/domains/execution/mandate-applicability";
+import { contractConfirmationApplies } from "@/domains/conversation/investigation-state";
 import type { TechnicalContractBody } from "@/domains/execution/types";
 import {
   buildNoraFinalAnalysisBrief,
@@ -71,6 +72,38 @@ describe("ML5 P1 — contract readiness + Nora brief distinction", () => {
     expect(refused.blockedReasons).toContain("CRITERIA_ABSENT");
   });
·
+  it("accepts only a confirmation of the exact current contract", () => {
+    const confirmation = {
+      result: "unchanged_applicable" as const,
+      projectId: "proj",
+      pilotId: "pilot",
+      contractId: "tctr_a",
+      contractKey: "rctr_a",
+      version: 2,
+      fingerprint: "fp-2",
+      workId: "cgw",
+      confirmationRevision: 8,
+      sourceRefs: ["D4:doc@drev"],
+      restrictionRefs: ["q1"],
+    };
+    const base = {
+      confirmation,
+      projectId: "proj",
+      pilotId: "pilot",
+      contractId: "tctr_a",
+      version: 2,
+      fingerprint: "fp-2",
+      workId: "cgw",
+      revision: 8,
+    };
+    expect(contractConfirmationApplies(base).ok).toBe(true);
+    expect(contractConfirmationApplies({ ...base, contractId: "tctr_b" }).ok).toBe(false);
+    expect(contractConfirmationApplies({ ...base, version: 1 }).ok).toBe(false);
+    expect(contractConfirmationApplies({ ...base, fingerprint: "fp-1" }).ok).toBe(false);
+    expect(contractConfirmationApplies({ ...base, revision: 9 }).ok).toBe(false);
+    expect(contractConfirmationApplies({ ...base, confirmation: null }).ok).toBe(false);
+  });
+
   it("refuses an old mandate after the qualification revision changes", () => {
     const cited = mandateCitesCurrentQualification({
       readiness: {
```
